import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { buildExtractionPrompt } from './schema.mjs';
import { geocodeCityLocation, computeLandmarkDistances } from './geo.mjs';

const execFileAsync = promisify(execFile);

function extractJsonObject(text) {
  const cleaned = (text || '').trim();
  // Strip markdown code fences if present
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenceMatch ? fenceMatch[1].trim() : cleaned;
  const firstBrace = candidate.indexOf('{');
  const lastBrace = candidate.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1) {
    throw new Error(`No JSON object found in model output: ${cleaned.slice(0, 200)}`);
  }
  return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
}

// Call `gemini` CLI in headless JSON mode (uses user's Google account / Gemini subscription)
export async function callGeminiCli(prompt, { model = process.env.GEMINI_MODEL || 'gemini-2.5-flash' } = {}) {
  const bin = process.env.GEMINI_CLI_BIN || 'gemini';
  const args = ['-p', prompt, '--output-format', 'json'];
  if (model) args.push('-m', model);

  const { stdout } = await execFileAsync(bin, args, {
    maxBuffer: 10 * 1024 * 1024,
    timeout: 90_000
  });

  // gemini CLI --output-format json wraps response in { response: "...", stats: ... }
  try {
    const envelope = JSON.parse(stdout);
    if (typeof envelope.response === 'string') {
      return extractJsonObject(envelope.response);
    }
    if (envelope.post_type) return envelope;
  } catch {
    // Fallback: parse raw stdout directly
  }
  return extractJsonObject(stdout);
}

// Call Google AI Studio REST API directly (if GEMINI_API_KEY is configured)
export async function callGeminiApi(prompt, { model = process.env.GEMINI_MODEL || 'gemini-2.5-flash' } = {}) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY not set');
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json'
      }
    }),
    signal: AbortSignal.timeout(60_000)
  });
  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`Gemini API ${resp.status}: ${errText.slice(0, 300)}`);
  }
  const data = await resp.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return extractJsonObject(text);
}

export async function extractListing(rawPost, opts = {}) {
  const provider = opts.provider || process.env.EXTRACTOR_PROVIDER || (process.env.GEMINI_API_KEY ? 'gemini-api' : 'gemini-cli');
  const prompt = buildExtractionPrompt(rawPost);
  const extracted = provider === 'gemini-api'
    ? await callGeminiApi(prompt, opts)
    : await callGeminiCli(prompt, opts);

  return enrichExtractedListing(rawPost, extracted, { provider, model: opts.model || process.env.GEMINI_MODEL || 'gemini-2.5-flash' });
}

// Enrich any extracted JSON (from Neon benchmark OR Gemini CLI/API) with geocoding + OSRM motorbike routing
export async function enrichExtractedListing(rawPost, extracted, meta = {}) {
  const city = rawPost.city || 'chiang-mai';
  const geo = extracted.post_type === 'offering'
    ? await geocodeCityLocation({
        building: extracted.location?.building_name,
        neighborhood: extracted.location?.neighborhood,
        rawLocation: extracted.location?.raw_location_phrase
      }, city)
    : null;

  const landmark_distances = geo
    ? await computeLandmarkDistances(geo.lat, geo.lng, geo.precision, city)
    : null;

  return {
    id: rawPost.id,
    city: rawPost.city || 'chiang-mai',
    post_url: rawPost.post_url,
    commerce_url: rawPost.commerce_url || null,
    group_slug: rawPost.group_slug,
    group_name: rawPost.group_name,
    poster: rawPost.poster,
    posted_at_iso: rawPost.posted_at_iso || rawPost.scraped_at,
    date_source: rawPost.date_source,
    scraped_at: rawPost.scraped_at,
    dedupe_cluster_id: rawPost.dedupe_cluster_id,
    is_duplicate: rawPost.is_duplicate || false,
    duplicate_reason: rawPost.duplicate_reason || null,
    photos: rawPost.photos || [],
    raw_text: rawPost.raw_text,
    extracted,
    geo,
    landmark_distances,
    extraction_meta: {
      provider: meta.provider || 'unknown',
      model: meta.model || 'unknown',
      extracted_at: new Date().toISOString()
    }
  };
}

function stripDiacritics(s) {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

function normText(text) {
  return stripDiacritics(text)
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sha256Hex(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}

function tokenSet(norm) {
  return new Set(norm.split(' ').filter((w) => w.length >= 2));
}

function jaccard(setA, setB) {
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const x of setA) if (setB.has(x)) inter++;
  return inter / (setA.size + setB.size - inter);
}

const GENERIC_LOC_WORDS = [
  'street', 'st', 'duong', 'road', 'rd', 'alley', 'hem', 'lane', 'soi',
  'district', 'dist', 'quan', 'ward', 'phuong', 'area', 'zone', 'near',
  'close to', 'next to', 'center', 'central', 'downtown', 'beach', 'beachfront',
  'da nang', 'danang', 'vietnam', 'viet nam', 'chiang mai', 'thailand', 'bali', 'indonesia',
  'ngu hanh son', 'son tra', 'hai chau', 'thanh khe', 'cam le', 'lien chieu',
  'my an', 'my khe', 'khue my', 'phuoc my', 'an thuong', 'hoa hai', 'hoa xuan', 'an hai bac', 'an hai tay', 'an hai dong'
];

function extractStreetKey(rawLoc, neighborhood) {
  let s = stripDiacritics(rawLoc || neighborhood || '');
  if (!s) return '';
  s = s.replace(/[^\p{L}\p{N}\s]/gu, ' ');
  for (const w of GENERIC_LOC_WORDS) {
    s = s.replace(new RegExp(`\\b${w.replace(/\s+/g, '\\s+')}\\b`, 'g'), ' ');
  }
  return s.replace(/\s+/g, ' ').trim();
}

function normFloor(floor) {
  if (floor == null) return null;
  const m = String(floor).match(/\d+/);
  return m ? Number(m[0]) : null;
}

function getPrimaryPriceAndCurrency(listing) {
  const t = listing.extracted?.pricing?.tiers?.[0];
  if (!t) return { price: null, currency: null };
  const city = listing.city || 'chiang-mai';
  if (t.price_local != null) return { price: t.price_local, currency: t.currency || (city === 'da-nang' ? 'VND' : city === 'bali' ? 'IDR' : 'THB') };
  if (t.price_idr != null) return { price: t.price_idr, currency: 'IDR' };
  if (t.price_vnd != null) return { price: t.price_vnd, currency: 'VND' };
  if (t.price_usd != null) return { price: t.price_usd, currency: 'USD' };
  if (t.price_thb != null) return { price: t.price_thb, currency: 'THB' };
  return { price: null, currency: null };
}

function getFbPostId(listing) {
  if (listing.fb_post_id) return String(listing.fb_post_id);
  const m = String(listing.id || '').match(/^fb_(\d+)$/);
  return m ? m[1] : null;
}

// Post-extraction comprehensive deduplication (exact/media + cross-language + cross-agent semantic dedupe)
export function applySemanticDedupe(processedListings) {
  const offerings = processedListings.filter((l) => l.extracted?.post_type === 'offering');

  // Reset previous semantic/post dedupe flags so re-running is idempotent
  for (const l of offerings) {
    if (l.duplicate_reason?.startsWith('semantic_') || l.duplicate_reason?.startsWith('post_')) {
      l.is_duplicate = false;
      l.duplicate_reason = null;
    }
  }

  // Pass 1: Exact / Media / Raw-text dedupe across same-city offerings
  const p1Clusters = [];
  const rawTokenCache = new Map();

  for (const l of offerings) {
    if (l.is_duplicate) continue;
    const city = l.city || 'chiang-mai';
    const fbId = getFbPostId(l);
    const commUrl = l.commerce_url || null;
    const normRaw = normText(l.raw_text);
    const rawHash = sha256Hex(normRaw);
    const rawTokens = tokenSet(normRaw);
    rawTokenCache.set(l.id, rawTokens);
    const photoHashes = new Set((l.photos || []).map((p) => p.sha256).filter(Boolean));

    let matched = null;
    let reason = null;

    for (const c of p1Clusters) {
      if (c.city !== city) continue;
      if (fbId && c.fbIds.has(fbId)) {
        matched = c; reason = `post_same_fb_post_id:${c.primaryId}`; break;
      }
      if (commUrl && c.commUrls.has(commUrl)) {
        matched = c; reason = `post_same_commerce_url:${c.primaryId}`; break;
      }
      if (c.rawHashes.has(rawHash)) {
        matched = c; reason = `post_exact_text:${c.primaryId}`; break;
      }
      let sharedPhoto = false;
      for (const h of photoHashes) {
        if (c.photoHashes.has(h)) { sharedPhoto = true; break; }
      }
      if (sharedPhoto) {
        matched = c; reason = `post_shared_photo:${c.primaryId}`; break;
      }
      const sim = jaccard(rawTokens, rawTokenCache.get(c.primaryId));
      if (sim >= 0.72) {
        matched = c; reason = `post_text_similarity:${sim.toFixed(2)}:${c.primaryId}`; break;
      }
    }

    if (matched) {
      if (fbId) matched.fbIds.add(fbId);
      if (commUrl) matched.commUrls.add(commUrl);
      matched.rawHashes.add(rawHash);
      for (const h of photoHashes) matched.photoHashes.add(h);
      l.is_duplicate = true;
      l.duplicate_reason = reason;
      l.dedupe_cluster_id = matched.clusterId;
    } else {
      p1Clusters.push({
        clusterId: l.dedupe_cluster_id || `post_cluster_${p1Clusters.length + 1}`,
        city,
        primaryId: l.id,
        fbIds: new Set(fbId ? [fbId] : []),
        commUrls: new Set(commUrl ? [commUrl] : []),
        rawHashes: new Set([rawHash]),
        photoHashes: new Set(photoHashes)
      });
    }
  }

  // Pass 2: Semantic dedupe across remaining unique same-city offerings
  const metaCache = new Map();
  for (const l of offerings) {
    if (l.is_duplicate) continue;
    const { price, currency } = getPrimaryPriceAndCurrency(l);
    metaCache.set(l.id, {
      city: l.city || 'chiang-mai',
      bldg: stripDiacritics(l.extracted?.location?.building_name || ''),
      street: extractStreetKey(l.extracted?.location?.raw_location_phrase, l.extracted?.location?.neighborhood),
      price,
      currency,
      sqm: l.extracted?.size_sqm ?? null,
      beds: l.extracted?.bedrooms ?? null,
      floor: normFloor(l.extracted?.floor),
      enTokens: tokenSet(normText(`${l.extracted?.title_en || ''} ${l.extracted?.translation_en || ''}`))
    });
  }

  for (let i = 0; i < offerings.length; i++) {
    const a = offerings[i];
    if (a.is_duplicate) continue;
    const mA = metaCache.get(a.id);

    for (let j = i + 1; j < offerings.length; j++) {
      const b = offerings[j];
      if (b.is_duplicate) continue;
      const mB = metaCache.get(b.id);
      if (mA.city !== mB.city) continue;

      const sameBeds = mA.beds === mB.beds || mA.beds == null || mB.beds == null;
      const compatibleFloor = mA.floor == null || mB.floor == null || mA.floor === mB.floor;
      if (!sameBeds || !compatibleFloor) continue;

      const sameCur = mA.price && mB.price && mA.currency === mB.currency;
      const pctDiff = sameCur ? Math.abs(mA.price - mB.price) / Math.max(mA.price, mB.price) : 1;
      const closePrice6 = sameCur && pctDiff <= 0.06;
      const closePrice5 = sameCur && pctDiff <= 0.05;
      const closePrice3 = sameCur && pctDiff <= 0.03;
      const neitherPrice = !mA.price && !mB.price;

      const closeSqm = mA.sqm != null && mB.sqm != null && Math.abs(mA.sqm - mB.sqm) <= 3;
      const compatibleSqm = mA.sqm == null || mB.sqm == null || Math.abs(mA.sqm - mB.sqm) <= 5;
      const sameExactFloor = mA.floor != null && mB.floor != null && mA.floor === mB.floor;
      const enSim = jaccard(mA.enTokens, mB.enTokens);

      const sameBldg = mA.bldg.length >= 4 && mB.bldg.length >= 4 &&
        (mA.bldg === mB.bldg || mA.bldg.includes(mB.bldg) || mB.bldg.includes(mA.bldg));
      const sameStreet = mA.street.length >= 5 && mB.street.length >= 5 &&
        (mA.street === mB.street || mA.street.includes(mB.street) || mB.street.includes(mA.street));

      let reason = null;
      if (sameBldg && closePrice6 && (closeSqm || sameExactFloor)) {
        reason = `semantic_same_building_unit:${a.id}`;
      } else if (sameStreet && ((closePrice5 && closeSqm) || (closePrice5 && enSim >= 0.55) || (neitherPrice && enSim >= 0.58))) {
        reason = `semantic_same_street_unit:${a.id}`;
      } else if ((closePrice5 || neitherPrice) && compatibleSqm && enSim >= 0.72) {
        reason = `semantic_en_similarity:${a.id}`;
      } else if (
        a.poster?.id &&
        a.poster.id === b.poster?.id &&
        !a.poster.is_anonymous &&
        a.poster.id !== 'unknown' &&
        closePrice3 &&
        compatibleSqm &&
        (sameBldg || sameStreet)
      ) {
        reason = `semantic_same_poster_unit:${a.id}`;
      }

      if (reason) {
        b.is_duplicate = true;
        b.duplicate_reason = reason;
        b.dedupe_cluster_id = a.dedupe_cluster_id;
      }
    }
  }

  return processedListings;
}
