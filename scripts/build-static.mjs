import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { CITY_LANDMARKS, CITY_META } from '../lib/geo.mjs';
import { CITY_INTEL } from '../lib/city-intel.mjs';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const DIST_PHOTOS = path.join(DIST, 'photos');

async function readJsonSafe(p, fb) {
  try { return JSON.parse(await fs.readFile(p, 'utf8')); } catch { return fb; }
}

async function compressPhoto(srcAbs, dstAbs) {
  await fs.mkdir(path.dirname(dstAbs), { recursive: true });
  try {
    await fs.access(dstAbs);
    return true; // already compressed in previous build
  } catch {}
  try {
    await execFileAsync('cwebp', ['-quiet', '-q', '74', '-resize', '960', '0', srcAbs, '-o', dstAbs], { timeout: 15000 });
    return true;
  } catch {
    // Fallback: copy original if cwebp fails on unusual format
    try {
      await fs.copyFile(srcAbs, dstAbs);
      return true;
    } catch {
      return false;
    }
  }
}

async function main() {
  await fs.mkdir(DIST_PHOTOS, { recursive: true });

  const [raw, proc, posters, userState] = await Promise.all([
    readJsonSafe(path.join(ROOT, 'data', 'raw', 'posts.json'), { posts: [], stats: {} }),
    readJsonSafe(path.join(ROOT, 'data', 'processed', 'listings.json'), { listings: [], stats: {} }),
    readJsonSafe(path.join(ROOT, 'data', 'raw', 'posters.json'), { posters: [] }),
    readJsonSafe(path.join(ROOT, 'data', 'user_state.json'), { saved: {}, hidden: {}, notes: {} })
  ]);

  // Keep only unique rental offerings for static deploy
  const offerings = (proc.listings || []).filter((l) => l.extracted?.post_type === 'offering' && !l.is_duplicate);

  // Collect photo compression jobs
  const jobs = [];
  const staticListings = offerings.map((l) => {
    const photos = (l.photos || []).map((ph, idx) => {
      const srcAbs = path.join(ROOT, ph.local_path);
      const dstRel = `${l.id}/${idx}.webp`;
      const dstAbs = path.join(DIST_PHOTOS, dstRel);
      jobs.push({ srcAbs, dstAbs });
      return {
        local_path: ph.local_path,
        web_path: `photos/${dstRel}`,
        width: ph.width,
        height: ph.height
      };
    });
    return { ...l, photos };
  });

  console.log(`Compressing ${jobs.length} photos for ${staticListings.length} unique rental offerings...`);
  const CONCURRENCY = 8;
  let okCount = 0;
  for (let i = 0; i < jobs.length; i += CONCURRENCY) {
    const slice = jobs.slice(i, i + CONCURRENCY);
    const res = await Promise.all(slice.map((j) => compressPhoto(j.srcAbs, j.dstAbs)));
    okCount += res.filter(Boolean).length;
    if ((i + CONCURRENCY) % 120 === 0 || i + CONCURRENCY >= jobs.length) {
      console.log(`  Compressed ${Math.min(i + CONCURRENCY, jobs.length)}/${jobs.length} (${okCount} ok)`);
    }
  }

  // Fetch current USD-based multi-currency FX rates (THB, VND, IDR, USD, SGD, EUR, GBP, AUD)
  let fx = {
    base: 'USD',
    updated_at: new Date().toISOString(),
    source: 'fallback',
    rates: { USD: 1, THB: 34.0, VND: 25400, IDR: 16200, JPY: 152, SGD: 1.34, EUR: 0.92, GBP: 0.78, AUD: 1.52 }
  };
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/USD', { signal: AbortSignal.timeout(5000) });
    if (r.ok) {
      const j = await r.json();
      if (j?.rates?.THB && j?.rates?.VND) {
        fx = {
          base: 'USD',
          updated_at: new Date().toISOString(),
          source: 'open.er-api.com',
          rates: { USD: 1, THB: j.rates.THB, VND: j.rates.VND, IDR: j.rates.IDR || 16200, JPY: j.rates.JPY || 152, SGD: j.rates.SGD, EUR: j.rates.EUR, GBP: j.rates.GBP, AUD: j.rates.AUD }
        };
      }
    }
  } catch {}

  const payload = {
    updated_at: proc.updated_at || new Date().toISOString(),
    raw_count: (raw.posts || []).length,
    processed_count: (proc.listings || []).length,
    stats: proc.stats || {},
    raw_stats: raw.stats || {},
    cities: CITY_META,
    landmarks: CITY_LANDMARKS,
    city_intel: CITY_INTEL,
    fx,
    user_state: userState,
    posters: (posters.posters || []).slice(0, 100),
    listings: staticListings
  };

  await fs.writeFile(path.join(DIST, 'data.json'), JSON.stringify(payload));
  await fs.copyFile(path.join(ROOT, 'public', 'index.html'), path.join(DIST, 'index.html'));

  // Emit Cloudflare Build Output Specification v1 (.cloudflare/output/v1/) for `cf deploy --prebuilt`
  const cfOutV1 = path.join(ROOT, '.cloudflare', 'output', 'v1');
  const cfWorkerDir = path.join(cfOutV1, 'workers', 'default');
  const cfBundleDir = path.join(cfWorkerDir, 'bundle');
  await fs.mkdir(cfBundleDir, { recursive: true });
  await fs.copyFile(path.join(ROOT, 'worker', 'index.js'), path.join(cfBundleDir, 'index.js'));

  const assetsLink = path.join(cfWorkerDir, 'assets');
  await fs.rm(assetsLink, { recursive: true, force: true });
  await fs.cp(DIST, assetsLink, { recursive: true });

  await fs.writeFile(path.join(cfOutV1, 'config.json'), JSON.stringify({
    producer: { name: 'cf', version: '1.0.0-rc.7' },
    settings: { accountId: '09b4c4d6e3f81f6201099891f5060717' },
    buildContext: { isPreview: false }
  }));

  await fs.writeFile(path.join(cfWorkerDir, 'worker.config.json'), JSON.stringify({
    name: 'rent-finder',
    compatibilityDate: '2026-12-06',
    domains: ['rent.yustynn.xyz'],
    env: {
      ASSETS: { type: 'assets' }
    },
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: 'single-page-application',
      runWorkerFirst: true
    },
    observability: {
      enabled: true,
      traces: { enabled: true }
    },
    manifest: {
      type: 'complete',
      mainModule: 'index.js',
      modules: {
        'index.js': { type: 'esm' }
      }
    }
  }, null, 2));

  console.log(`\nStatic bundle built in dist/ & .cloudflare/output/v1/: ${staticListings.length} offerings, ${okCount} WebP photos.`);
}

main().catch((err) => {
  console.error('Build failed:', err);
  process.exit(1);
});
