// Injected on-demand into a Facebook Group tab to capture visible posts + photos
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  async function fetchImageBase64(url) {
    try {
      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) return null;
      const blob = await res.blob();
      if (blob.size < 2000) return null;
      return await blobToDataUrl(blob);
    } catch {
      return null;
    }
  }

  function cleanFbUrl(raw) {
    if (!raw) return null;
    try {
      const u = new URL(raw, 'https://www.facebook.com');
      const keep = new Set(['id', 'story_fbid', 'set', 'fbid']);
      for (const k of Array.from(u.searchParams.keys())) {
        if (!keep.has(k)) u.searchParams.delete(k);
      }
      return u.toString();
    } catch {
      return raw;
    }
  }

  window.__RENT_FINDER_SCRAPE = async ({ scrollSteps = 0, maxPosts = 15, maxPhotos = 4 } = {}) => {
    const feed = document.querySelector('div[role="feed"]');
    if (!feed) {
      return { error: 'No Facebook group feed found on this page. Open a Facebook Group first.' };
    }

    for (let s = 0; s < scrollSteps; s++) {
      for (const el of feed.querySelectorAll('div[role="button"], span[role="button"]')) {
        const t = (el.textContent || '').trim();
        if (/^(See more|ดูเพิ่มเติม)$/i.test(t)) {
          try { el.click(); } catch {}
        }
      }
      await sleep(400);
      window.scrollBy(0, 1400);
      await sleep(1400);
    }

    // Expand visible "See more"
    for (const el of feed.querySelectorAll('div[role="button"], span[role="button"]')) {
      const t = (el.textContent || '').trim();
      if (/^(See more|ดูเพิ่มเติม)$/i.test(t)) {
        try { el.click(); } catch {}
      }
    }
    await sleep(500);

    const groupMatch = location.pathname.match(/\/groups\/([^/?#]+)/);
    const groupSlug = groupMatch ? groupMatch[1] : 'unknown';
    const groupName = document.title.replace(/^\(\d+\)\s*/, '').replace(/\s*\|\s*Facebook$/i, '');
    const groupUrl = `https://www.facebook.com/groups/${groupSlug}/`;

    const cards = Array.from(feed.children);
    const posts = [];
    const seen = new Set();

    for (const card of cards) {
      if (posts.length >= maxPosts) break;
      if ((card.innerText || '').length < 80) continue;

      const links = Array.from(card.querySelectorAll('a[href]'));
      let posterName = null;
      let posterUrl = null;
      let isAnonymous = false;

      for (const a of links) {
        const h = a.getAttribute('href') || '';
        if (!h.includes('/user/') && !h.includes('profile.php')) continue;
        const name = (a.innerText || a.getAttribute('aria-label') || '').trim();
        if (name && name.length >= 2) {
          posterName = name;
          posterUrl = cleanFbUrl(a.href);
          break;
        }
      }
      if (!posterName) {
        const hText = (card.querySelector('h2, h3, h4, strong')?.innerText || '').trim();
        if (/anonymous|ไม่ระบุตัวตน/i.test(hText)) {
          posterName = 'Anonymous participant';
          isAnonymous = true;
        } else if (hText) {
          posterName = hText.split('\n')[0].trim();
        }
      }

      let postId = null;
      let postUrl = null;
      let commerceUrl = null;
      let pcbId = null;
      for (const a of links) {
        const h = a.getAttribute('href') || '';
        let m = h.match(/\/groups\/[^/]+\/(?:posts|permalink)\/(\d+)/) || h.match(/story_fbid=(\d+)/);
        if (m && !postId) { postId = m[1]; postUrl = cleanFbUrl(a.href); }
        m = h.match(/\/commerce\/listing\/(\d+)/);
        if (m && !commerceUrl) commerceUrl = `https://www.facebook.com/marketplace/item/${m[1]}/`;
        m = h.match(/set=pcb\.(\d+)/);
        if (m && !pcbId) pcbId = m[1];
      }

      const msgEls = Array.from(card.querySelectorAll(
        '[data-ad-preview="message"], [data-ad-comet-preview="message"], [data-ad-rendering-role="story_message"]'
      ));
      const chunks = [];
      const seenText = new Set();
      for (const el of msgEls) {
        const t = (el.innerText || '').replace(/\s*See more\s*$/i, '').replace(/\s*ดูเพิ่มเติม\s*$/, '').trim();
        if (t && !seenText.has(t)) { seenText.add(t); chunks.push(t); }
      }
      for (const a of links) {
        const h = a.getAttribute('href') || '';
        if (h.includes('/commerce/listing/') && (a.innerText || '').trim().length > 8) {
          const t = (a.innerText || '').replace(/\s+/g, ' ').trim();
          if (!/^\+\d+$/.test(t) && !seenText.has(t)) { seenText.add(t); chunks.push(`[Listing Card] ${t}`); }
        }
      }
      const rawText = chunks.join('\n').trim();
      if (rawText.length < 25) continue;

      const key = postId || pcbId || `${posterName}::${rawText.slice(0, 70)}`;
      if (seen.has(key)) continue;
      seen.add(key);

      // Grab visible photos as base64 right inside the logged-in browser tab
      const imgs = Array.from(card.querySelectorAll('img[src*="fbcdn.net"]'));
      const photos = [];
      const seenImg = new Set();
      for (const img of imgs) {
        if (photos.length >= maxPhotos) break;
        const src = img.src;
        if (!src || seenImg.has(src) || /emoji\.php|rsrc\.php/.test(src)) continue;
        const w = img.naturalWidth || img.width || 0;
        const h = img.naturalHeight || img.height || 0;
        if (w < 180 || h < 120) continue;
        seenImg.add(src);
        const dataUrl = await fetchImageBase64(src);
        if (dataUrl) photos.push({ dataUrl, width: w, height: h, alt: img.alt || '' });
      }

      const numericGroupId = posterUrl?.match(/\/groups\/(\d+)\/user\//)?.[1] || groupSlug;
      const finalPostId = postId || pcbId || null;
      const finalUrl = postUrl || commerceUrl || (finalPostId ? `https://www.facebook.com/groups/${numericGroupId}/posts/${finalPostId}/` : groupUrl);

      posts.push({
        fb_post_id: finalPostId,
        post_url: finalUrl,
        commerce_url: commerceUrl,
        group_slug: groupSlug,
        group_name: groupName,
        group_url: groupUrl,
        poster_name: posterName || 'Unknown',
        poster_profile_url: posterUrl,
        is_anonymous: isAnonymous,
        raw_text: rawText,
        scraped_at: new Date().toISOString(),
        photos
      });
    }

    return { groupName, groupSlug, count: posts.length, posts };
  };
})();
