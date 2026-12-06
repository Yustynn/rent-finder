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

// Post-extraction semantic deduplication (catches cross-language dupes like Thai + English posts for the same condo)
export function applySemanticDedupe(processedListings) {
  const offerings = processedListings.filter((l) => l.extracted?.post_type === 'offering');

  for (let i = 0; i < offerings.length; i++) {
    const a = offerings[i];
    if (a.is_duplicate) continue;
    const bldgA = (a.extracted?.location?.building_name || '').toLowerCase().trim();
    if (!bldgA || bldgA.length < 4) continue;

    const priceA = a.extracted?.pricing?.tiers?.[0]?.price_local ?? a.extracted?.pricing?.tiers?.[0]?.price_thb ?? null;
    const sqmA = a.extracted?.size_sqm || null;
    const bedsA = a.extracted?.bedrooms;

    for (let j = i + 1; j < offerings.length; j++) {
      const b = offerings[j];
      if (b.is_duplicate) continue;
      if ((a.city || 'chiang-mai') !== (b.city || 'chiang-mai')) continue;
      const bldgB = (b.extracted?.location?.building_name || '').toLowerCase().trim();
      if (!bldgB) continue;

      const sameBldg = bldgA === bldgB || bldgA.includes(bldgB) || bldgB.includes(bldgA);
      if (!sameBldg) continue;

      const priceB = b.extracted?.pricing?.tiers?.[0]?.price_local ?? b.extracted?.pricing?.tiers?.[0]?.price_thb ?? null;
      const sqmB = b.extracted?.size_sqm || null;
      const bedsB = b.extracted?.bedrooms;

      const sameBeds = bedsA === bedsB || bedsA === null || bedsB === null;
      const closePrice = priceA && priceB && Math.abs(priceA - priceB) / Math.max(priceA, priceB) <= 0.06;
      const closeSqm = sqmA && sqmB && Math.abs(sqmA - sqmB) <= 3;

      if (sameBeds && (closePrice && closeSqm)) {
        b.is_duplicate = true;
        b.duplicate_reason = `semantic_same_unit:${a.id}`;
        b.dedupe_cluster_id = a.dedupe_cluster_id;
      }
    }
  }

  return processedListings;
}
