import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildExtractionPrompt } from '../lib/schema.mjs';
import { callGeminiCli, callGeminiApi } from '../lib/extractor.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const RAW_PATH = path.join(ROOT, 'data', 'raw', 'posts.json');
const GOLD_PATH = path.join(ROOT, 'data', 'benchmark', 'gold_neon.json');

function scorePair(gold, cand) {
  const checks = [];

  // 1. post_type exact match
  checks.push({ field: 'post_type', pass: gold.post_type === cand.post_type, gold: gold.post_type, cand: cand.post_type });

  if (gold.post_type !== 'offering') {
    return { score: gold.post_type === cand.post_type ? 1 : 0, checks };
  }

  // 2. bedrooms / bathrooms
  checks.push({ field: 'bedrooms', pass: gold.bedrooms === cand.bedrooms, gold: gold.bedrooms, cand: cand.bedrooms });
  checks.push({ field: 'bathrooms', pass: gold.bathrooms === cand.bathrooms, gold: gold.bathrooms, cand: cand.bathrooms });

  // 3. building / neighborhood fuzzy match
  const gLoc = (gold.location?.building_name || gold.location?.neighborhood || '').toLowerCase();
  const cLoc = (cand.location?.building_name || cand.location?.neighborhood || '').toLowerCase();
  const locPass = !gLoc ? true : (cLoc.includes(gLoc.slice(0, 6)) || gLoc.includes(cLoc.slice(0, 6)));
  checks.push({ field: 'location', pass: locPass, gold: gLoc, cand: cLoc });

  // 4. primary price within 5%
  const gPrices = (gold.pricing?.tiers || []).map((t) => t.price_thb).sort((a, b) => a - b);
  const cPrices = (cand.pricing?.tiers || []).map((t) => t.price_thb).sort((a, b) => a - b);
  let pricePass = false;
  if (gPrices.length === 0 && cPrices.length === 0) pricePass = true;
  else if (gPrices.length > 0 && cPrices.length > 0) {
    pricePass = gPrices.some((gp) => cPrices.some((cp) => Math.abs(gp - cp) / Math.max(gp, 1) <= 0.05));
  }
  checks.push({ field: 'price_thb', pass: pricePass, gold: gPrices, cand: cPrices });

  // 5. min_stay_days match (exact or both null)
  const gMin = gold.pricing?.min_stay_days ?? null;
  const cMin = cand.pricing?.min_stay_days ?? null;
  const minPass = gMin === cMin || (gMin && cMin && Math.abs(gMin - cMin) <= 30);
  checks.push({ field: 'min_stay_days', pass: minPass, gold: gMin, cand: cMin });

  // 6. min_stay_explicit agreement
  checks.push({
    field: 'min_stay_explicit',
    pass: gold.pricing?.min_stay_explicit === cand.pricing?.min_stay_explicit,
    gold: gold.pricing?.min_stay_explicit,
    cand: cand.pricing?.min_stay_explicit
  });

  // 7. gov electric rate
  const gGov = gold.utilities?.electricity_is_gov_rate ?? null;
  const cGov = cand.utilities?.electricity_is_gov_rate ?? null;
  checks.push({ field: 'gov_electric', pass: gGov === cGov, gold: gGov, cand: cGov });

  const passed = checks.filter((c) => c.pass).length;
  return { score: passed / checks.length, checks };
}

async function main() {
  const provider = process.argv.includes('--api') ? 'gemini-api' : 'gemini-cli';
  const modelIdx = process.argv.indexOf('--model');
  const model = modelIdx !== -1 ? process.argv[modelIdx + 1] : (process.env.GEMINI_MODEL || 'gemini-2.5-flash');
  const limitIdx = process.argv.indexOf('--limit');
  const limit = limitIdx !== -1 ? Number(process.argv[limitIdx + 1]) : 999;

  const rawData = JSON.parse(await fs.readFile(RAW_PATH, 'utf8'));
  const rawById = new Map(rawData.posts.map((p) => [p.id, p]));
  const goldData = JSON.parse(await fs.readFile(GOLD_PATH, 'utf8'));
  const goldEntries = Object.entries(goldData.extractions).slice(0, limit);

  console.log(`Evaluating provider=${provider} model=${model} on ${goldEntries.length} Gemini 4 Neon gold posts...\n`);

  const results = [];
  for (let i = 0; i < goldEntries.length; i++) {
    const [id, gold] = goldEntries[i];
    const raw = rawById.get(id);
    if (!raw) continue;
    const prompt = buildExtractionPrompt(raw);
    try {
      const cand = provider === 'gemini-api'
        ? await callGeminiApi(prompt, { model })
        : await callGeminiCli(prompt, { model });
      const { score, checks } = scorePair(gold, cand);
      results.push({ id, score, checks, cand });
      const misses = checks.filter((c) => !c.pass).map((c) => `${c.field}(gold=${JSON.stringify(c.gold)} vs cand=${JSON.stringify(c.cand)})`);
      console.log(`[${i + 1}/${goldEntries.length}] ${(score * 100).toFixed(0).padStart(3)}% | ${id} ${misses.length ? 'MISS: ' + misses.join('; ') : 'PERFECT'}`);
    } catch (err) {
      console.error(`[${i + 1}/${goldEntries.length}] ERR | ${id}: ${err.message}`);
      results.push({ id, score: 0, error: err.message });
    }
  }

  const avg = results.reduce((s, r) => s + r.score, 0) / Math.max(results.length, 1);
  console.log(`\n=== OVERALL ACCURACY vs NEON GOLD: ${(avg * 100).toFixed(1)}% (${results.length} posts) ===`);

  const reportPath = path.join(ROOT, 'data', 'benchmark', `eval_${model.replace(/[^a-z0-9.-]/gi, '_')}.json`);
  await fs.writeFile(reportPath, JSON.stringify({ evaluated_at: new Date().toISOString(), provider, model, accuracy: avg, results }, null, 2));
  console.log(`Saved detailed diff report to ${reportPath}`);
}

main().catch((err) => {
  console.error('Eval failed:', err);
  process.exit(1);
});
