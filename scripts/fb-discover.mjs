import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PROFILE_DIR = path.join(ROOT, '.browser-profile');
const DATA_DIR = path.join(ROOT, 'data');

const QUERIES = [
  'chiang mai rent condo apartment',
  'chiang mai rentals house condo',
  'เช่าคอนโด เชียงใหม่'
];

async function extractGroupsFromPage(page, sourceLabel) {
  // Wait a bit for React feed to hydrate
  await page.waitForTimeout(3000);
  // Scroll twice to load more results
  for (let i = 0; i < 2; i++) {
    await page.evaluate(() => window.scrollBy(0, 1200));
    await page.waitForTimeout(1500);
  }

  return page.evaluate((src) => {
    const results = new Map();
    const links = Array.from(document.querySelectorAll('a[href*="/groups/"]'));
    for (const a of links) {
      const href = a.getAttribute('href') || '';
      const match = href.match(/\/groups\/([^/?#]+)/);
      if (!match) continue;
      const slug = match[1];
      if (['feed', 'discover', 'joins', 'create', 'notifications', 'search'].includes(slug)) continue;

      const url = `https://www.facebook.com/groups/${slug}/`;
      const name = (a.textContent || '').trim();
      if (!name || name.length < 3 || /^visit$/i.test(name) || /^join$/i.test(name)) continue;

      // Climb up to find card text (privacy, member count, posts/day)
      let card = a;
      for (let d = 0; d < 8 && card.parentElement; d++) {
        card = card.parentElement;
        const txt = card.innerText || '';
        if (/(Public|Private|สาธารณะ|ส่วนตัว)/i.test(txt) && /(member|สมาชิก|post|โพสต์)/i.test(txt)) {
          break;
        }
      }
      const cardText = (card.innerText || '').replace(/\s+/g, ' ').trim();
      const privacyMatch = cardText.match(/\b(Public|Private|สาธารณะ|ส่วนตัว)\b/i);
      const membersMatch = cardText.match(/([\d.,]+[KkMm]?\s*(?:members?|สมาชิก))/i);
      const activityMatch = cardText.match(/([\d,+]+\s*posts?\s*(?:a|per)\s*(?:day|week|month)|[\d,+]+\s*โพสต์ต่อ(?:วัน|สัปดาห์|เดือน))/i);

      const privacyRaw = privacyMatch ? privacyMatch[1].toLowerCase() : 'unknown';
      const privacy = (privacyRaw === 'public' || privacyRaw === 'สาธารณะ')
        ? 'public'
        : (privacyRaw === 'private' || privacyRaw === 'ส่วนตัว')
          ? 'private'
          : 'unknown';

      const existing = results.get(slug);
      if (!existing || (existing.privacy === 'unknown' && privacy !== 'unknown') || name.length > existing.name.length) {
        results.set(slug, {
          slug,
          url,
          name: name.slice(0, 120),
          privacy,
          members: membersMatch ? membersMatch[1] : null,
          activity: activityMatch ? activityMatch[1] : null,
          source: src,
          snippet: cardText.slice(0, 260)
        });
      }
    }
    return Array.from(results.values());
  }, sourceLabel);
}

async function main() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  const context = await chromium.launchPersistentContext(PROFILE_DIR, {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1280, height: 900 }
  });

  try {
    const page = context.pages()[0] || await context.newPage();

    // 1. Verify session is logged in
    await page.goto('https://www.facebook.com/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2500);
    const currentUrl = page.url();
    const title = await page.title();
    const hasLoginInput = await page.locator('input[name="email"], input[name="pass"]').count();

    if (currentUrl.includes('/login') || currentUrl.includes('/checkpoint') || hasLoginInput > 0) {
      console.error(`NOT_LOGGED_IN: url=${currentUrl} title=${title}`);
      process.exit(2);
    }
    console.log(`Logged in OK! Page title: ${title}`);

    const merged = new Map();
    const addGroups = (list) => {
      for (const g of list) {
        const prev = merged.get(g.slug);
        if (!prev) {
          merged.set(g.slug, g);
        } else {
          if (prev.privacy === 'unknown' && g.privacy !== 'unknown') prev.privacy = g.privacy;
          if (!prev.members && g.members) prev.members = g.members;
          if (!prev.activity && g.activity) prev.activity = g.activity;
          if (g.source === 'joined') prev.joined = true;
        }
      }
    };

    // 2. Check already-joined groups
    await page.goto('https://www.facebook.com/groups/joins/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    const joined = await extractGroupsFromPage(page, 'joined');
    for (const g of joined) g.joined = true;
    addGroups(joined);
    console.log(`Found ${joined.length} joined groups`);

    // 3. Search Facebook Groups for Chiang Mai rentals
    for (const q of QUERIES) {
      const searchUrl = `https://www.facebook.com/search/groups/?q=${encodeURIComponent(q)}`;
      console.log(`Searching: ${q}`);
      await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      const found = await extractGroupsFromPage(page, `search:${q}`);
      console.log(`  -> ${found.length} candidates`);
      addGroups(found);
    }

    const groups = Array.from(merged.values());
    const outPath = path.join(DATA_DIR, 'groups.json');
    await fs.writeFile(outPath, JSON.stringify({ discoveredAt: new Date().toISOString(), count: groups.length, groups }, null, 2));

    console.log(`\nSaved ${groups.length} unique groups to ${outPath}\n`);
    for (const g of groups.slice(0, 30)) {
      console.log(`[${g.privacy.padEnd(7)}] ${g.joined ? '(JOINED) ' : ''}${g.name} | ${g.members || '?'} | ${g.activity || '?'} | ${g.url}`);
    }
  } finally {
    await context.close();
  }
}

main().catch((err) => {
  console.error('Discovery failed:', err);
  process.exit(1);
});
