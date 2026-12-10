import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PROFILE_DIR = path.join(ROOT, '.browser-profile');
const DATA_DIR = path.join(ROOT, 'data');
const RAW_DIR = path.join(DATA_DIR, 'raw');
const PHOTOS_DIR = path.join(DATA_DIR, 'photos');

// Top 5 public Chiang Mai short-term rental groups
const DEFAULT_SHORT_TERM_GROUPS = [
  {
    slug: 'toml.chiangmai',
    name: 'Chiang Mai - Take Over My Lease - Short Term Rental - Space Sharing',
    url: 'https://www.facebook.com/groups/toml.chiangmai/'
  },
  {
    slug: '4514309638710056',
    name: 'Chiang Mai Short-Term Rentals | Flexible Stays',
    url: 'https://www.facebook.com/groups/4514309638710056/'
  },
  {
    slug: '1993580234279187',
    name: 'CHIANG MAI short term condo & apartments - คอนโด บ้านเช่า เชียงใหม่',
    url: 'https://www.facebook.com/groups/1993580234279187/'
  },
  {
    slug: '596670275854317',
    name: 'CONDO & HOUSE SHORT term & LONG term RENT in Chiang mai',
    url: 'https://www.facebook.com/groups/596670275854317/'
  },
  {
    slug: '1751471451768032',
    name: 'SHORT term RENT Chiang Mai',
    url: 'https://www.facebook.com/groups/1751471451768032/'
  }
];

function parseArgs(argv) {
  const args = { city: 'chiang-mai', groups: [], maxPosts: 100, maxPhotos: 4, maxScrolls: 110, fresh: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--city' && argv[i + 1]) args.city = argv[++i];
    else if (a === '--group' && argv[i + 1]) args.groups.push(argv[++i]);
    else if (a === '--max-posts' && argv[i + 1]) args.maxPosts = Number(argv[++i]);
    else if (a === '--max-photos' && argv[i + 1]) args.maxPhotos = Number(argv[++i]);
    else if (a === '--scrolls' && argv[i + 1]) args.maxScrolls = Number(argv[++i]);
    else if (a === '--fresh') args.fresh = true;
  }
  return args;
}

function cleanFbUrl(raw) {
  if (!raw) return null;
  try {
    const u = new URL(raw, 'https://www.facebook.com');
    const keepParams = new Set(['id', 'story_fbid', 'set', 'fbid']);
    for (const key of Array.from(u.searchParams.keys())) {
      if (!keepParams.has(key)) u.searchParams.delete(key);
    }
    return u.toString();
  } catch {
    return raw;
  }
}

function extractPosterId(profileUrl, posterName) {
  if (profileUrl) {
    try {
      const u = new URL(profileUrl, 'https://www.facebook.com');
      const groupUser = u.pathname.match(/\/groups\/[^/]+\/user\/(\d+)/);
      if (groupUser) return `fb:${groupUser[1]}`;
      if (u.pathname.includes('profile.php') && u.searchParams.get('id')) {
        return `fb:${u.searchParams.get('id')}`;
      }
      const slug = u.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
      if (slug && !['groups', 'photo', 'posts', 'permalink.php', 'commerce'].includes(slug)) {
        return `fb:${slug}`;
      }
    } catch {}
  }
  return posterName ? `name:${posterName.toLowerCase().trim()}` : 'unknown';
}

function normalizeForDedupe(text) {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sha256(bufOrStr) {
  return crypto.createHash('sha256').update(bufOrStr).digest('hex');
}

function tokenSet(normText) {
  return new Set(normText.split(' ').filter((w) => w.length >= 2));
}

function jaccard(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const x of setA) if (setB.has(x)) inter++;
  return inter / (setA.size + setB.size - inter);
}

function extractStoryFields(storyObj) {
  let creation_time = null;
  let url = null;
  let post_id = storyObj.post_id ? String(storyObj.post_id) : null;
  let actor_name = null;
  let actor_id = null;
  const texts = [];
  const seen = new Set();

  function walk(node, depth = 0) {
    if (!node || typeof node !== 'object' || depth > 14 || seen.has(node)) return;
    seen.add(node);
    if (Array.isArray(node)) {
      for (const item of node) walk(item, depth + 1);
      return;
    }
    if (!creation_time && typeof node.creation_time === 'number' && node.creation_time > 1_600_000_000) {
      creation_time = node.creation_time;
    }
    if (!post_id && node.post_id && /^\d+$/.test(String(node.post_id))) {
      post_id = String(node.post_id);
    }
    if (!url) {
      const c = node.wwwURL || node.permalink_url || node.url;
      if (typeof c === 'string' && c.includes('/groups/') && (c.includes('/posts/') || c.includes('/permalink/'))) {
        url = cleanFbUrl(c);
      }
    }
    if (!actor_name && Array.isArray(node.actors) && node.actors[0]?.name) {
      actor_name = node.actors[0].name;
      if (node.actors[0].id) actor_id = String(node.actors[0].id);
    }
    if (node.message && typeof node.message.text === 'string' && node.message.text.trim().length > 10) {
      texts.push(node.message.text.trim());
    }
    for (const [k, v] of Object.entries(node)) {
      if (k === 'feedback' || k === 'comments' || k === 'interesting_top_level_comments') continue;
      if (v && typeof v === 'object') walk(v, depth + 1);
    }
  }
  walk(storyObj);
  const longestText = texts.sort((a, b) => b.length - a.length)[0] || null;
  return { post_id, url, creation_time, text: longestText, actor_name, actor_id };
}

function collectGraphqlStories(obj, out, depth = 0) {
  if (!obj || typeof obj !== 'object' || depth > 22) return;
  if (Array.isArray(obj)) {
    for (const item of obj) collectGraphqlStories(item, out, depth + 1);
    return;
  }
  if (obj.comet_sections && (obj.post_id || obj.__typename === 'Story' || obj.comet_sections.content)) {
    const f = extractStoryFields(obj);
    if (f.post_id || f.url || (f.creation_time && f.text)) out.push(f);
    return;
  }
  for (const val of Object.values(obj)) {
    if (val && typeof val === 'object') collectGraphqlStories(val, out, depth + 1);
  }
}

async function downloadPhotosConcurrent(context, canonicalId, candidates) {
  if (!candidates || candidates.length === 0) return [];
  const postPhotoDir = path.join(PHOTOS_DIR, canonicalId);
  await fs.mkdir(postPhotoDir, { recursive: true });

  const results = await Promise.all(
    candidates.map(async (ph, idx) => {
      try {
        const resp = await context.request.get(ph.url, { timeout: 12000 });
        if (!resp.ok()) return null;
        const buf = await resp.body();
        if (buf.length < 2000) return null;
        const ct = resp.headers()['content-type'] || 'image/jpeg';
        const ext = ct.includes('png') ? 'png' : ct.includes('webp') ? 'webp' : 'jpg';
        const relPath = path.join('data', 'photos', canonicalId, `${idx}.${ext}`);
        await fs.writeFile(path.join(ROOT, relPath), buf);
        return {
          local_path: relPath,
          sha256: sha256(buf),
          width: ph.width,
          height: ph.height,
          alt: ph.alt,
          bytes: buf.length
        };
      } catch {
        return null;
      }
    })
  );
  return results.filter(Boolean);
}

// Harvest currently mounted DOM feed cards (called on EVERY scroll step to beat FB DOM virtualization)
async function harvestVisibleCards(page, groupSlug, maxPhotos) {
  return page.evaluate(({ groupSlug, maxPhotos }) => {
    const feed = document.querySelector('div[role="feed"]');
    if (!feed) return [];

    // Expand visible "See more" (EN / TH / VN / ID) first
    for (const el of feed.querySelectorAll('div[role="button"], span[role="button"]')) {
      const t = (el.textContent || '').trim();
      if (/^(See more|ดูเพิ่มเติม|Xem thêm|Lihat selengkapnya)$/i.test(t)) {
        try { el.click(); } catch {}
      }
    }

    const out = [];
    for (const card of Array.from(feed.children)) {
      if ((card.innerText || '').length < 70) continue;

      const links = Array.from(card.querySelectorAll('a[href]'));
      let posterName = null;
      let posterUrl = null;
      let originalPosterName = null;
      let originalPosterUrl = null;
      let isAnonymous = false;

      for (const a of links) {
        const h = a.getAttribute('href') || '';
        if (!h.includes('/user/') && !h.includes('profile.php')) continue;
        const name = (a.innerText || a.getAttribute('aria-label') || '').trim();
        if (!name || name.length < 2) continue;
        if (!posterName) { posterName = name; posterUrl = a.href; }
        else if (name !== posterName && !originalPosterName) { originalPosterName = name; originalPosterUrl = a.href; }
      }
      if (!posterName) {
        const hText = (card.querySelector('h2, h3, h4, strong')?.innerText || '').trim();
        if (/anonymous|ไม่ระบุตัวตน/i.test(hText)) { posterName = 'Anonymous participant'; isAnonymous = true; }
        else if (hText) posterName = hText.split('\n')[0].trim();
      }

      let postId = null;
      let postUrl = null;
      let commerceUrl = null;
      let pcbId = null;

      for (const a of links) {
        const h = a.getAttribute('href') || '';
        let m = h.match(/\/groups\/[^/]+\/(?:posts|permalink)\/(\d+)/) || h.match(/story_fbid=(\d+)/);
        if (m && !postId) { postId = m[1]; postUrl = a.href; }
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
        const t = (el.innerText || '').replace(/\s*(See more|ดูเพิ่มเติม|Xem thêm|Lihat selengkapnya)\s*$/i, '').trim();
        if (t && !seenText.has(t)) { seenText.add(t); chunks.push(t); }
      }
      for (const a of links) {
        const h = a.getAttribute('href') || '';
        if (h.includes('/commerce/listing/') && (a.innerText || '').trim().length > 8) {
          const t = (a.innerText || '').replace(/\s+/g, ' ').trim();
          if (!/^\+\d+$/.test(t) && !seenText.has(t)) { seenText.add(t); chunks.push(`[Listing Card] ${t}`); }
        }
      }
      if (chunks.length === 0) {
        for (const el of Array.from(card.querySelectorAll('div[dir="auto"]'))) {
          if (el.closest('form') || el.closest('ul')) continue;
          const t = (el.innerText || '').trim();
          if (t.length < 25 || /[\u034f\u200b]/.test(t) || /^(Facebook\s*)+$/i.test(t)) continue;
          if (!seenText.has(t)) { seenText.add(t); chunks.push(t); }
        }
      }

      const rawText = chunks.join('\n').trim();
      if (rawText.length < 25) continue;

      const imgs = Array.from(card.querySelectorAll('img[src*="fbcdn.net"]'));
      const photoUrls = [];
      const seenImgs = new Set();
      for (const img of imgs) {
        if (photoUrls.length >= maxPhotos) break;
        const src = img.src;
        if (!src || seenImgs.has(src) || /emoji\.php|rsrc\.php|static\.xx\.fbcdn/.test(src)) continue;
        const w = img.naturalWidth || img.width || 0;
        const h = img.naturalHeight || img.height || 0;
        if (w < 180 || h < 120) continue;
        seenImgs.add(src);
        photoUrls.push({ url: src, width: w, height: h, alt: img.alt || '' });
      }

      out.push({
        post_id: postId,
        pcb_id: pcbId,
        post_url: postUrl,
        commerce_url: commerceUrl,
        group_slug: groupSlug,
        poster_name: posterName || 'Unknown',
        poster_profile_url: posterUrl,
        original_poster_name: originalPosterName,
        original_poster_url: originalPosterUrl,
        is_anonymous: isAnonymous,
        raw_text: rawText,
        photo_candidates: photoUrls
      });
    }
    return out;
  }, { groupSlug, maxPhotos });
}

async function scrapeGroup(context, group, opts, existingIds) {
  const page = await context.newPage();
  const baseUrl = group.url.replace(/\/+$/, '') + '/';
  const targetUrl = `${baseUrl}?sorting_setting=CHRONOLOGICAL`;
  console.log(`\n=== Scraping group: ${group.name || group.slug} (target=${opts.maxPosts}) ===`);

  const gqlStories = [];
  page.on('response', async (resp) => {
    const rUrl = resp.url();
    if (!rUrl.includes('/api/graphql') && !rUrl.includes('/groups/')) return;
    const ct = resp.headers()['content-type'] || '';
    if (!ct.includes('json') && !ct.includes('text/javascript') && !ct.includes('text/html')) return;
    try {
      const body = await resp.text();
      if (!body.includes('creation_time') && !body.includes('post_id')) return;
      if (ct.includes('text/html')) {
        for (const m of body.matchAll(/<script[^>]*type="application\/json"[^>]*>([\s\S]*?)<\/script>/g)) {
          if (!m[1].includes('creation_time') && !m[1].includes('comet_sections')) continue;
          try { collectGraphqlStories(JSON.parse(m[1]), gqlStories); } catch {}
        }
      } else {
        for (const line of body.split('\n')) {
          const t = line.trim();
          if (!t.startsWith('{')) continue;
          try { collectGraphqlStories(JSON.parse(t), gqlStories); } catch {}
        }
      }
    } catch {}
  });

  try {
    await page.goto(targetUrl, { waitUntil: 'domcontentloaded', timeout: 35000 });
    await page.waitForTimeout(3500);

    const pageTitle = await page.title();
    if (!(await page.locator('div[role="feed"]').count())) {
      console.log(`  No feed found: ${pageTitle}`);
      return [];
    }

    // Incrementally harvest posts across scrolls (beats FB DOM virtualization!)
    const harvested = new Map();
    let staleScrolls = 0;

    for (let s = 0; s < opts.maxScrolls && harvested.size < opts.maxPosts; s++) {
      const batch = await harvestVisibleCards(page, group.slug, opts.maxPhotos);
      let addedThisStep = 0;

      for (const item of batch) {
        const key = item.post_id || item.pcb_id || `${item.poster_name}::${normalizeForDedupe(item.raw_text).slice(0, 75)}`;
        const prev = harvested.get(key);
        if (!prev) {
          harvested.set(key, item);
          addedThisStep++;
        } else {
          // Keep richer version (expanded "See more" text or more photos or resolved post_id)
          if (item.raw_text.length > prev.raw_text.length) prev.raw_text = item.raw_text;
          if (item.photo_candidates.length > prev.photo_candidates.length) prev.photo_candidates = item.photo_candidates;
          if (!prev.post_id && item.post_id) { prev.post_id = item.post_id; prev.post_url = item.post_url; }
          if (!prev.commerce_url && item.commerce_url) prev.commerce_url = item.commerce_url;
        }
      }

      if (addedThisStep === 0) staleScrolls++;
      else staleScrolls = 0;

      if ((s + 1) % 8 === 0 || harvested.size >= opts.maxPosts) {
        console.log(`  [scroll ${s + 1}] harvested ${harvested.size}/${opts.maxPosts} posts | gql=${gqlStories.length}`);
      }
      if (staleScrolls >= 6) {
        console.log(`  Reached end/stall at ${harvested.size} posts after ${s + 1} scrolls`);
        break;
      }

      await page.evaluate(() => window.scrollBy(0, 2200));
      await page.waitForTimeout(1400);
    }

    // Build GraphQL metadata index
    const gqlById = new Map();
    const gqlWithText = [];
    for (const s of gqlStories) {
      if (s.post_id) {
        const prev = gqlById.get(s.post_id);
        gqlById.set(s.post_id, {
          post_id: s.post_id,
          url: s.url || prev?.url || null,
          creation_time: s.creation_time || prev?.creation_time || null,
          text: (s.text && (!prev?.text || s.text.length > prev.text.length)) ? s.text : prev?.text || null
        });
      }
      if (s.text && s.text.length > 20) gqlWithText.push({ ...s, norm: normalizeForDedupe(s.text) });
    }

    const items = Array.from(harvested.values()).slice(0, opts.maxPosts);
    const scrapedAt = new Date();
    const enriched = [];

    // Process & download photos in small concurrent batches of 5 posts
    for (let i = 0; i < items.length; i += 5) {
      const slice = items.slice(i, i + 5);
      const batchRes = await Promise.all(slice.map(async (item) => {
        let gqlMatch = (item.post_id && gqlById.get(item.post_id)) || (item.pcb_id && gqlById.get(item.pcb_id)) || null;
        if (!gqlMatch) {
          const itemNorm = normalizeForDedupe(item.raw_text);
          const prefix = itemNorm.slice(0, 42);
          if (prefix.length >= 16) {
            gqlMatch = gqlWithText.find((g) => g.norm.includes(prefix) || itemNorm.includes(g.norm.slice(0, 42))) || null;
            if (gqlMatch?.post_id && gqlById.has(gqlMatch.post_id)) gqlMatch = gqlById.get(gqlMatch.post_id);
          }
        }

        const fullText = (gqlMatch?.text && gqlMatch.text.length > item.raw_text.length) ? gqlMatch.text : item.raw_text;
        const resolvedPostId = gqlMatch?.post_id || item.post_id || item.pcb_id || null;
        const numericGroupId = item.poster_profile_url?.match(/\/groups\/(\d+)\/user\//)?.[1] || group.slug;
        const resolvedPostUrl = cleanFbUrl(
          gqlMatch?.url ||
          item.post_url ||
          item.commerce_url ||
          (resolvedPostId && /^\d+$/.test(resolvedPostId) ? `https://www.facebook.com/groups/${numericGroupId}/posts/${resolvedPostId}/` : null)
        ) || baseUrl;

        const postedAtIso = gqlMatch?.creation_time ? new Date(gqlMatch.creation_time * 1000).toISOString() : null;
        const normText = normalizeForDedupe(fullText);
        const textHash = sha256(normText);
        const canonicalId = resolvedPostId ? `fb_${resolvedPostId}` : `hash_${textHash.slice(0, 14)}`;
        const cleanedPosterUrl = cleanFbUrl(item.poster_profile_url);

        // Reuse already-cached photos if we already have this post on disk
        let savedPhotos = [];
        if (existingIds.has(canonicalId) && existingIds.get(canonicalId).photos?.length > 0) {
          savedPhotos = existingIds.get(canonicalId).photos;
        } else {
          savedPhotos = await downloadPhotosConcurrent(context, canonicalId, item.photo_candidates);
        }

        return {
          id: canonicalId,
          fb_post_id: resolvedPostId,
          post_url: resolvedPostUrl,
          commerce_url: item.commerce_url || null,
          city: opts.city || 'chiang-mai',
          group_slug: group.slug,
          group_name: group.name || pageTitle.replace(/^\(\d+\)\s*/, '').replace(/\s*\|\s*Facebook$/i, ''),
          group_url: baseUrl,
          poster: {
            id: extractPosterId(cleanedPosterUrl, item.poster_name),
            name: item.poster_name,
            profile_url: cleanedPosterUrl,
            is_anonymous: item.is_anonymous,
            original_poster_name: item.original_poster_name || null,
            original_poster_url: cleanFbUrl(item.original_poster_url)
          },
          posted_at_iso: postedAtIso,
          date_source: postedAtIso ? 'graphql_creation_time' : 'scraped_at_fallback',
          scraped_at: scrapedAt.toISOString(),
          raw_text: fullText,
          text_hash: textHash,
          photos: savedPhotos
        };
      }));
      enriched.push(...batchRes);
    }

    console.log(`  Finished ${group.slug}: ${enriched.length} posts, ${enriched.reduce((a, p) => a + p.photos.length, 0)} photos`);
    return enriched;
  } finally {
    await page.close();
  }
}

export function buildDedupeAndPosterStats(posts) {
  const clusters = [];
  const tokenCache = new Map();

  for (const post of posts) {
    const postCity = post.city || 'chiang-mai';
    const norm = normalizeForDedupe(post.raw_text);
    const tokens = tokenSet(norm);
    tokenCache.set(post.id, tokens);
    const photoHashes = new Set((post.photos || []).map((p) => p.sha256).filter(Boolean));

    let matchedCluster = null;
    let matchReason = null;

    for (const c of clusters) {
      if (c.city !== postCity) continue;
      if (post.fb_post_id && c.fb_post_ids.has(post.fb_post_id)) {
        matchedCluster = c; matchReason = 'same_fb_post_id'; break;
      }
      if (post.commerce_url && c.commerce_urls.has(post.commerce_url)) {
        matchedCluster = c; matchReason = 'same_commerce_url'; break;
      }
      if (c.text_hashes.has(post.text_hash)) {
        matchedCluster = c; matchReason = 'exact_text'; break;
      }
      let sharedPhoto = false;
      for (const h of photoHashes) {
        if (c.photo_hashes.has(h)) { sharedPhoto = true; break; }
      }
      if (sharedPhoto) {
        matchedCluster = c; matchReason = 'shared_photo'; break;
      }
      const sim = jaccard(tokens, tokenCache.get(c.primary_id));
      if (sim >= 0.72) {
        matchedCluster = c; matchReason = `text_similarity:${sim.toFixed(2)}`; break;
      }
    }

    if (matchedCluster) {
      matchedCluster.member_ids.push(post.id);
      if (post.fb_post_id) matchedCluster.fb_post_ids.add(post.fb_post_id);
      if (post.commerce_url) matchedCluster.commerce_urls.add(post.commerce_url);
      matchedCluster.text_hashes.add(post.text_hash);
      for (const h of photoHashes) matchedCluster.photo_hashes.add(h);
      matchedCluster.groups.add(post.group_slug);
      post.dedupe_cluster_id = matchedCluster.cluster_id;
      post.is_duplicate = true;
      post.duplicate_reason = matchReason;
    } else {
      const clusterId = `cluster_${clusters.length + 1}`;
      const c = {
        cluster_id: clusterId,
        city: postCity,
        primary_id: post.id,
        member_ids: [post.id],
        fb_post_ids: new Set(post.fb_post_id ? [post.fb_post_id] : []),
        commerce_urls: new Set(post.commerce_url ? [post.commerce_url] : []),
        text_hashes: new Set([post.text_hash]),
        photo_hashes: new Set(photoHashes),
        groups: new Set([post.group_slug])
      };
      clusters.push(c);
      post.dedupe_cluster_id = clusterId;
      post.is_duplicate = false;
      post.duplicate_reason = null;
    }
  }

  const posterMap = new Map();
  for (const p of posts) {
    const pid = p.poster.id;
    let entry = posterMap.get(pid);
    if (!entry) {
      entry = {
        poster_id: pid,
        name: p.poster.name,
        profile_url: p.poster.profile_url,
        is_anonymous: p.poster.is_anonymous,
        post_count: 0,
        unique_clusters: new Set(),
        groups: new Set()
      };
      posterMap.set(pid, entry);
    }
    entry.post_count++;
    entry.unique_clusters.add(p.dedupe_cluster_id);
    entry.groups.add(p.group_slug);
  }

  const posters = Array.from(posterMap.values())
    .map((e) => ({
      poster_id: e.poster_id,
      name: e.name,
      profile_url: e.profile_url,
      is_anonymous: e.is_anonymous,
      post_count: e.post_count,
      unique_listing_count: e.unique_clusters.size,
      groups: Array.from(e.groups),
      cross_group_poster: e.groups.size > 1
    }))
    .sort((a, b) => b.post_count - a.post_count);

  return {
    total_posts: posts.length,
    unique_clusters: clusters.length,
    duplicate_count: posts.length - clusters.length,
    cross_posted_clusters: clusters.filter((c) => c.groups.size > 1).length,
    posters
  };
}

async function saveCheckpoint(mergedById) {
  const allPosts = Array.from(mergedById.values());
  const stats = buildDedupeAndPosterStats(allPosts);
  await fs.writeFile(path.join(RAW_DIR, 'posts.json'), JSON.stringify({
    updated_at: new Date().toISOString(),
    stats: {
      total_posts: stats.total_posts,
      unique_clusters: stats.unique_clusters,
      duplicate_count: stats.duplicate_count,
      cross_posted_clusters: stats.cross_posted_clusters
    },
    posts: allPosts
  }, null, 2));
  await fs.writeFile(path.join(RAW_DIR, 'posters.json'), JSON.stringify({
    updated_at: new Date().toISOString(),
    count: stats.posters.length,
    posters: stats.posters
  }, null, 2));
  return stats;
}

async function main() {
  const opts = parseArgs(process.argv);
  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(PHOTOS_DIR, { recursive: true });

  let targetGroups = [];
  if (opts.groups.length > 0) {
    targetGroups = opts.groups.map((u) => {
      const m = u.match(/\/groups\/([^/?#]+)/);
      return { slug: m ? m[1] : u, url: u.startsWith('http') ? u : `https://www.facebook.com/groups/${u}/`, name: '' };
    });
  } else {
    targetGroups = DEFAULT_SHORT_TERM_GROUPS;
  }

  const postsPath = path.join(RAW_DIR, 'posts.json');
  const mergedById = new Map();
  if (!opts.fresh) {
    try {
      const prev = JSON.parse(await fs.readFile(postsPath, 'utf8'));
      for (const p of prev.posts || []) mergedById.set(p.id, p);
    } catch {}
  }

  const context = await chromium.launchPersistentContext(PROFILE_DIR, {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1280, height: 900 }
  });

  let totalNew = 0;
  try {
    for (const g of targetGroups) {
      const posts = await scrapeGroup(context, g, opts, mergedById);
      for (const p of posts) {
        const prev = mergedById.get(p.id);
        if (!prev) totalNew++;
        if (prev && !p.posted_at_iso && prev.posted_at_iso) {
          p.posted_at_iso = prev.posted_at_iso;
          p.date_source = prev.date_source;
        }
        mergedById.set(p.id, p);
      }
      const ckpt = await saveCheckpoint(mergedById);
      console.log(`  [checkpoint saved] total_raw=${ckpt.total_posts} unique_clusters=${ckpt.unique_clusters} dupes=${ckpt.duplicate_count}`);
    }
  } finally {
    await context.close();
  }

  const stats = await saveCheckpoint(mergedById);
  const allPosts = Array.from(mergedById.values());
  console.log('\n=== DEEP SCRAPE COMPLETE ===');
  console.log(`New unique posts added     : ${totalNew}`);
  console.log(`Total raw posts stored     : ${stats.total_posts}`);
  console.log(`Unique listing clusters    : ${stats.unique_clusters}`);
  console.log(`Duplicates detected        : ${stats.duplicate_count} (${stats.cross_posted_clusters} cross-group)`);
  console.log(`Unique posters tracked     : ${stats.posters.length}`);
  console.log(`Local photos cached        : ${allPosts.reduce((a, p) => a + (p.photos?.length || 0), 0)}`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((err) => {
    console.error('Scrape failed:', err);
    process.exit(1);
  });
}
