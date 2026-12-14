import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PROFILE_DIR = path.join(ROOT, '.browser-profile');
const DATA_DIR = path.join(ROOT, 'data');

const CITY_QUERIES = {
  'chiang-mai': [
    'chiang mai rent condo apartment',
    'chiang mai rentals house condo',
    'เช่าคอนโด เชียงใหม่'
  ],
  'da-nang': [
    'da nang short term rent apartment',
    'da nang apartments houses for rent',
    'danang expats housing rent',
    'cho thuê căn hộ đà nẵng'
  ],
  'bali': [
    'bali short term villa apartment rent',
    'canggu ubud monthly villa room rent',
    'bali housing accommodation rental',
    'sewa villa kamar bulanan bali canggu'
  ],
  'osaka': [
    'osaka apartment rent housing',
    'osaka short term monthly apartment room rent',
    'osaka housing accommodation sharehouse expat',
    '大阪 賃貸 シェアハウス マンスリー'
  ]
};

function parseArgs(argv) {
  const args = { city: 'chiang-mai', queries: [] };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--city' && argv[i + 1]) args.city = argv[++i];
    else if (argv[i] === '--query' && argv[i + 1]) args.queries.push(argv[++i]);
  }
  if (args.queries.length === 0) {
    args.queries = CITY_QUERIES[args.city] || [`${args.city} short term rent apartment`];
  }
  return args;
}

async function extractGroupsFromPage(page, sourceLabel) {
  await page.waitForTimeout(3000);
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

      let card = a;
      for (let d = 0; d < 8 && card.parentElement; d++) {
        card = card.parentElement;
        const txt = card.innerText || '';
        if (/(Public|Private|Công khai|Riêng tư|สาธารณะ|ส่วนตัว)/i.test(txt) && /(member|thành viên|สมาชิก|post|bài viết|โพสต์)/i.test(txt)) {
          break;
        }
      }
      const cardText = (card.innerText || '').replace(/\s+/g, ' ').trim();
      const privacyMatch = cardText.match(/\b(Public|Private|Công khai|Riêng tư|สาธารณะ|ส่วนตัว)\b/i);
      const membersMatch = cardText.match(/([\d.,]+[KkMm]?\s*(?:members?|thành viên|สมาชิก))/i);
      const activityMatch = cardText.match(/([\d,+]+\s*posts?\s*(?:a|per)\s*(?:day|week|month))/i);

      const privacyRaw = privacyMatch ? privacyMatch[1].toLowerCase() : 'unknown';
      const privacy = ['public', 'công khai', 'สาธารณะ'].includes(privacyRaw)
        ? 'public'
        : ['private', 'riêng tư', 'ส่วนตัว'].includes(privacyRaw)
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
  const opts = parseArgs(process.argv);
  await fs.mkdir(DATA_DIR, { recursive: true });

  const context = await chromium.launchPersistentContext(PROFILE_DIR, {
    channel: 'chrome',
    headless: true,
    viewport: { width: 1280, height: 900 }
  });

  try {
    const page = context.pages()[0] || await context.newPage();
    await page.goto('https://www.facebook.com/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2500);
    const hasLoginInput = await page.locator('input[name="email"], input[name="pass"]').count();
    if (page.url().includes('/login') || page.url().includes('/checkpoint') || hasLoginInput > 0) {
      console.error(`NOT_LOGGED_IN: url=${page.url()}`);
      process.exit(2);
    }
    console.log(`Logged in OK! Discovering groups for city=${opts.city}`);

    const merged = new Map();
    const addGroups = (list) => {
      for (const g of list) {
        const prev = merged.get(g.slug);
        if (!prev) merged.set(g.slug, g);
        else {
          if (prev.privacy === 'unknown' && g.privacy !== 'unknown') prev.privacy = g.privacy;
          if (!prev.members && g.members) prev.members = g.members;
          if (!prev.activity && g.activity) prev.activity = g.activity;
        }
      }
    };

    for (const q of opts.queries) {
      const searchUrl = `https://www.facebook.com/search/groups/?q=${encodeURIComponent(q)}`;
      console.log(`Searching: ${q}`);
      await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      const found = await extractGroupsFromPage(page, `search:${q}`);
      console.log(`  -> ${found.length} candidates`);
      addGroups(found);
    }

    const groups = Array.from(merged.values());
    const outFile = opts.city === 'chiang-mai' ? 'groups.json' : `groups_${opts.city}.json`;
    const outPath = path.join(DATA_DIR, outFile);
    await fs.writeFile(outPath, JSON.stringify({ city: opts.city, discoveredAt: new Date().toISOString(), count: groups.length, groups }, null, 2));

    console.log(`\nSaved ${groups.length} unique groups to ${outPath}\n`);
    for (const g of groups.slice(0, 35)) {
      console.log(`[${g.privacy.padEnd(7)}] ${g.name} | ${g.members || '?'} | ${g.activity || '?'} | ${g.url}`);
    }
  } finally {
    await context.close();
  }
}

main().catch((err) => {
  console.error('Discovery failed:', err);
  process.exit(1);
});
