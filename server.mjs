import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CITY_LANDMARKS, CITY_META } from './lib/geo.mjs';
import { CITY_INTEL } from './lib/city-intel.mjs';
import { extractListing, applySemanticDedupe } from './lib/extractor.mjs';
import { buildDedupeAndPosterStats } from './scripts/fb-scrape.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3456);

const DATA_DIR = path.join(ROOT, 'data');
const RAW_PATH = path.join(DATA_DIR, 'raw', 'posts.json');
const POSTERS_PATH = path.join(DATA_DIR, 'raw', 'posters.json');
const PROCESSED_PATH = path.join(DATA_DIR, 'processed', 'listings.json');
const USER_STATE_PATH = path.join(DATA_DIR, 'user_state.json');
const PHOTOS_DIR = path.join(DATA_DIR, 'photos');
const PUBLIC_DIR = path.join(ROOT, 'public');

// Multi-currency FX rates (base: 1 USD -> target currency)
let fxCache = {
  base: 'USD',
  updated_at: null,
  source: 'fallback',
  rates: { USD: 1, THB: 34.0, VND: 25400, IDR: 16200, JPY: 152, SGD: 1.34, EUR: 0.92, GBP: 0.78, AUD: 1.52 }
};

let extractInFlight = false;

async function getFxRates() {
  const ageMs = fxCache.updated_at ? Date.now() - Date.parse(fxCache.updated_at) : Infinity;
  if (ageMs < 12 * 3600 * 1000) return fxCache;
  try {
    const resp = await fetch('https://open.er-api.com/v6/latest/USD', { signal: AbortSignal.timeout(5000) });
    if (resp.ok) {
      const json = await resp.json();
      if (json?.rates?.THB && json?.rates?.VND) {
        fxCache = {
          base: 'USD',
          updated_at: new Date().toISOString(),
          source: 'open.er-api.com',
          rates: {
            USD: 1,
            THB: json.rates.THB,
            VND: json.rates.VND,
            IDR: json.rates.IDR || 16200,
            JPY: json.rates.JPY || 152,
            SGD: json.rates.SGD || 1.34,
            EUR: json.rates.EUR || 0.92,
            GBP: json.rates.GBP || 0.78,
            AUD: json.rates.AUD || 1.52
          }
        };
      }
    }
  } catch {
    // keep cached/fallback rates
  }
  return fxCache;
}

async function readJsonSafe(filePath, fallback) {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

async function readBodyJson(req) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 60 * 1024 * 1024) throw new Error('Payload too large');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(body);
}

function sha256(bufOrStr) {
  return crypto.createHash('sha256').update(bufOrStr).digest('hex');
}

function normalizeForDedupe(text) {
  return (text || '').toLowerCase().replace(/https?:\/\/\S+/g, ' ').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}

function extractPosterId(profileUrl, name) {
  if (profileUrl) {
    try {
      const u = new URL(profileUrl, 'https://www.facebook.com');
      const m = u.pathname.match(/\/groups\/[^/]+\/user\/(\d+)/);
      if (m) return `fb:${m[1]}`;
      if (u.pathname.includes('profile.php') && u.searchParams.get('id')) return `fb:${u.searchParams.get('id')}`;
      const slug = u.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
      if (slug && !['groups', 'photo', 'posts'].includes(slug)) return `fb:${slug}`;
    } catch {}
  }
  return name ? `name:${name.toLowerCase().trim()}` : 'unknown';
}

async function runBackgroundExtraction(limit = 10) {
  if (extractInFlight) return { started: false, reason: 'already_running' };
  extractInFlight = true;
  (async () => {
    try {
      const rawData = await readJsonSafe(RAW_PATH, { posts: [] });
      const procData = await readJsonSafe(PROCESSED_PATH, { listings: [] });
      const procById = new Map((procData.listings || []).map((l) => [l.id, l]));
      const pending = (rawData.posts || []).filter((p) => !procById.has(p.id)).slice(0, limit);
      for (const p of pending) {
        try {
          const res = await extractListing(p);
          procById.set(p.id, res);
        } catch (err) {
          console.error(`[extract] failed for ${p.id}:`, err.message);
        }
      }
      const all = applySemanticDedupe(Array.from(procById.values()));
      const offerings = all.filter((l) => l.extracted?.post_type === 'offering');
      const uniqueOfferings = offerings.filter((l) => !l.is_duplicate);
      await fs.mkdir(path.dirname(PROCESSED_PATH), { recursive: true });
      await fs.writeFile(PROCESSED_PATH, JSON.stringify({
        updated_at: new Date().toISOString(),
        stats: {
          total_processed: all.length,
          offerings: offerings.length,
          unique_offerings: uniqueOfferings.length,
          seeking_filtered: all.filter((l) => l.extracted?.post_type === 'seeking').length,
          promo_filtered: all.filter((l) => l.extracted?.post_type === 'promo_or_spam').length,
          duplicates: offerings.length - uniqueOfferings.length
        },
        listings: all
      }, null, 2));
    } finally {
      extractInFlight = false;
    }
  })();
  return { started: true };
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
      res.end();
      return;
    }

    const url = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = url.pathname;

    // 1. Health endpoint
    if (pathname === '/api/health' && req.method === 'GET') {
      const raw = await readJsonSafe(RAW_PATH, { posts: [] });
      const proc = await readJsonSafe(PROCESSED_PATH, { listings: [], stats: {} });
      sendJson(res, 200, {
        ok: true,
        raw_count: (raw.posts || []).length,
        processed_count: (proc.listings || []).length,
        extracting: extractInFlight,
        stats: proc.stats || {}
      });
      return;
    }

    // 2. Main listings + metadata endpoint
    if (pathname === '/api/listings' && req.method === 'GET') {
      const [raw, proc, posters, userState, fx] = await Promise.all([
        readJsonSafe(RAW_PATH, { posts: [], stats: {} }),
        readJsonSafe(PROCESSED_PATH, { listings: [], stats: {} }),
        readJsonSafe(POSTERS_PATH, { posters: [] }),
        readJsonSafe(USER_STATE_PATH, { saved: {}, hidden: {}, notes: {} }),
        getFxRates()
      ]);

      sendJson(res, 200, {
        updated_at: proc.updated_at || raw.updated_at || null,
        extracting: extractInFlight,
        raw_count: (raw.posts || []).length,
        processed_count: (proc.listings || []).length,
        stats: proc.stats || {},
        raw_stats: raw.stats || {},
        cities: CITY_META,
        landmarks: CITY_LANDMARKS,
        city_intel: CITY_INTEL,
        fx,
        user_state: userState,
        posters: (posters.posters || []).slice(0, 50),
        listings: proc.listings || []
      });
      return;
    }

    // 3. Raw data endpoint
    if (pathname === '/api/raw' && req.method === 'GET') {
      const raw = await readJsonSafe(RAW_PATH, { posts: [] });
      sendJson(res, 200, raw);
      return;
    }

    // 4. User state (save / hide / notes)
    if (pathname === '/api/user-state' && req.method === 'POST') {
      const body = await readBodyJson(req);
      const state = await readJsonSafe(USER_STATE_PATH, { saved: {}, hidden: {}, notes: {} });
      if (body.action === 'toggle_save' && body.id) {
        if (state.saved[body.id]) delete state.saved[body.id];
        else state.saved[body.id] = new Date().toISOString();
      } else if (body.action === 'hide' && body.id) {
        state.hidden[body.id] = new Date().toISOString();
      } else if (body.action === 'unhide' && body.id) {
        delete state.hidden[body.id];
      } else if (body.action === 'restore_hidden') {
        state.hidden = {};
      } else if (body.action === 'note' && body.id) {
        state.notes[body.id] = String(body.note || '');
      }
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(USER_STATE_PATH, JSON.stringify(state, null, 2));
      sendJson(res, 200, { ok: true, user_state: state });
      return;
    }

    // 5. Chrome Extension & Bookmarklet Ingest endpoint
    if (pathname === '/api/ingest' && req.method === 'POST') {
      const body = await readBodyJson(req);
      const incoming = Array.isArray(body.posts) ? body.posts : [];
      await fs.mkdir(path.dirname(RAW_PATH), { recursive: true });
      await fs.mkdir(PHOTOS_DIR, { recursive: true });

      const existingData = await readJsonSafe(RAW_PATH, { posts: [] });
      const mergedById = new Map((existingData.posts || []).map((p) => [p.id, p]));

      let added = 0;
      let updated = 0;
      let photosSaved = 0;

      for (const item of incoming) {
        if (!item.raw_text || item.raw_text.length < 20) continue;
        const textHash = sha256(normalizeForDedupe(item.raw_text));
        const canonicalId = item.fb_post_id ? `fb_${item.fb_post_id}` : `hash_${textHash.slice(0, 14)}`;

        const savedPhotos = [];
        if (Array.isArray(item.photos) && item.photos.length > 0) {
          const dir = path.join(PHOTOS_DIR, canonicalId);
          await fs.mkdir(dir, { recursive: true });
          for (let i = 0; i < item.photos.length; i++) {
            const ph = item.photos[i];
            if (typeof ph.dataUrl === 'string' && ph.dataUrl.startsWith('data:image/')) {
              const m = ph.dataUrl.match(/^data:image\/([a-z0-9+.-]+);base64,(.+)$/i);
              if (m) {
                const ext = m[1].includes('png') ? 'png' : m[1].includes('webp') ? 'webp' : 'jpg';
                const buf = Buffer.from(m[2], 'base64');
                const relPath = path.join('data', 'photos', canonicalId, `${i}.${ext}`);
                await fs.writeFile(path.join(ROOT, relPath), buf);
                savedPhotos.push({
                  local_path: relPath,
                  sha256: sha256(buf),
                  width: ph.width || 0,
                  height: ph.height || 0,
                  alt: ph.alt || '',
                  bytes: buf.length
                });
                photosSaved++;
              }
            }
          }
        }

        const existed = mergedById.has(canonicalId);
        const prev = mergedById.get(canonicalId);
        mergedById.set(canonicalId, {
          id: canonicalId,
          fb_post_id: item.fb_post_id || prev?.fb_post_id || null,
          post_url: item.post_url || prev?.post_url || item.group_url,
          commerce_url: item.commerce_url || prev?.commerce_url || null,
          city: item.city || 'chiang-mai',
          group_slug: item.group_slug || 'chrome-ext',
          group_name: item.group_name || 'Chrome Extension Capture',
          group_url: item.group_url || null,
          poster: {
            id: extractPosterId(item.poster_profile_url, item.poster_name),
            name: item.poster_name || 'Unknown',
            profile_url: item.poster_profile_url || null,
            is_anonymous: Boolean(item.is_anonymous)
          },
          posted_at_iso: item.posted_at_iso || prev?.posted_at_iso || null,
          date_source: item.posted_at_iso ? 'extension' : (prev?.date_source || 'scraped_at_fallback'),
          scraped_at: item.scraped_at || new Date().toISOString(),
          raw_text: item.raw_text,
          text_hash: textHash,
          photos: savedPhotos.length > 0 ? savedPhotos : (prev?.photos || [])
        });
        if (existed) updated++; else added++;
      }

      const allPosts = Array.from(mergedById.values());
      const stats = buildDedupeAndPosterStats(allPosts);

      await fs.writeFile(RAW_PATH, JSON.stringify({
        updated_at: new Date().toISOString(),
        stats: {
          total_posts: stats.total_posts,
          unique_clusters: stats.unique_clusters,
          duplicate_count: stats.duplicate_count,
          cross_posted_clusters: stats.cross_posted_clusters
        },
        posts: allPosts
      }, null, 2));

      await fs.writeFile(POSTERS_PATH, JSON.stringify({
        updated_at: new Date().toISOString(),
        count: stats.posters.length,
        posters: stats.posters
      }, null, 2));

      let extracting = false;
      if (body.auto_extract && added > 0) {
        const bg = await runBackgroundExtraction(added);
        extracting = bg.started;
      }

      sendJson(res, 200, { ok: true, added, updated, photos_saved: photosSaved, total_raw: allPosts.length, extracting });
      return;
    }

    // 6. Trigger background extraction
    if (pathname === '/api/extract' && req.method === 'POST') {
      const bg = await runBackgroundExtraction(15);
      sendJson(res, 200, { ok: true, ...bg });
      return;
    }

    // 7. Serve locally cached photos (/photos/<id>/<file>)
    if (pathname.startsWith('/photos/') && req.method === 'GET') {
      const rel = decodeURIComponent(pathname.slice('/photos/'.length));
      const fullPath = path.resolve(PHOTOS_DIR, rel);
      if (!fullPath.startsWith(PHOTOS_DIR)) {
        res.writeHead(403); res.end('Forbidden'); return;
      }
      try {
        const buf = await fs.readFile(fullPath);
        const ext = path.extname(fullPath).toLowerCase();
        const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
        res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'public, max-age=86400' });
        res.end(buf);
      } catch {
        res.writeHead(404); res.end('Not found');
      }
      return;
    }

    // 8. Static web UI
    if (pathname === '/' || pathname === '/index.html') {
      const html = await fs.readFile(path.join(PUBLIC_DIR, 'index.html'), 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(html);
      return;
    }

    res.writeHead(404);
    res.end('Not found');
  } catch (err) {
    console.error('Server error:', err);
    sendJson(res, 500, { ok: false, error: err.message });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Rent Finder running at http://localhost:${PORT}`);
});
