import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractListing, enrichExtractedListing, applySemanticDedupe } from '../lib/extractor.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const RAW_PATH = path.join(ROOT, 'data', 'raw', 'posts.json');
const PROCESSED_DIR = path.join(ROOT, 'data', 'processed');
const PROCESSED_PATH = path.join(PROCESSED_DIR, 'listings.json');

function parseArgs(argv) {
  const args = { limit: 0, force: false, provider: null, model: null, fromGold: null };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--limit' && argv[i + 1]) args.limit = Number(argv[++i]);
    else if (a === '--force') args.force = true;
    else if (a === '--provider' && argv[i + 1]) args.provider = argv[++i];
    else if (a === '--model' && argv[i + 1]) args.model = argv[++i];
    else if (a === '--from-gold' && argv[i + 1]) args.fromGold = argv[++i];
  }
  return args;
}

async function main() {
  const opts = parseArgs(process.argv);
  await fs.mkdir(PROCESSED_DIR, { recursive: true });

  const rawData = JSON.parse(await fs.readFile(RAW_PATH, 'utf8'));
  const rawPosts = rawData.posts || [];
  const rawById = new Map(rawPosts.map((p) => [p.id, p]));

  let existing = [];
  if (!opts.force) {
    try {
      const prev = JSON.parse(await fs.readFile(PROCESSED_PATH, 'utf8'));
      existing = prev.listings || [];
    } catch {
      // first run
    }
  }
  const processedById = new Map(existing.map((l) => [l.id, l]));

  // Mode 1: Hydrate directly from a Gemini 4 Neon gold benchmark JSON file (adds geocoding + OSRM routing)
  if (opts.fromGold) {
    const goldData = JSON.parse(await fs.readFile(path.resolve(ROOT, opts.fromGold), 'utf8'));
    const entries = goldData.extractions || goldData;
    let count = 0;
    for (const [id, extracted] of Object.entries(entries)) {
      const rawPost = rawById.get(id);
      if (!rawPost) continue;
      const enriched = await enrichExtractedListing(rawPost, extracted, {
        provider: 'antigravity-neon',
        model: 'gemini-4-neon'
      });
      processedById.set(id, enriched);
      count++;
      process.stdout.write(`  Geocoded & routed ${count}/${Object.keys(entries).length}: ${extracted.title_en?.slice(0, 50)}\n`);
    }
  } else {
    // Mode 2: Live extraction via gemini CLI or Gemini API
    const pending = rawPosts.filter((p) => opts.force || !processedById.has(p.id));
    const batch = opts.limit > 0 ? pending.slice(0, opts.limit) : pending;
    console.log(`Extracting ${batch.length} posts (${pending.length} pending of ${rawPosts.length} raw)...`);

    for (let i = 0; i < batch.length; i++) {
      const p = batch[i];
      try {
        const res = await extractListing(p, {
          provider: opts.provider || undefined,
          model: opts.model || undefined
        });
        processedById.set(p.id, res);
        console.log(`  [${i + 1}/${batch.length}] OK (${res.extracted.post_type}): ${res.extracted.title_en}`);
      } catch (err) {
        console.error(`  [${i + 1}/${batch.length}] ERR on ${p.id}: ${err.message}`);
      }
    }
  }

  // Sync raw deduplication flags onto processed entries before semantic dedupe
  for (const entry of processedById.values()) {
    const rawPost = rawById.get(entry.id);
    if (rawPost?.is_duplicate && !entry.is_duplicate) {
      entry.is_duplicate = true;
      entry.dedupe_cluster_id = rawPost.dedupe_cluster_id || entry.dedupe_cluster_id;
      entry.duplicate_reason = rawPost.duplicate_reason || entry.duplicate_reason;
    }
  }

  const allListings = applySemanticDedupe(Array.from(processedById.values()));
  const offerings = allListings.filter((l) => l.extracted?.post_type === 'offering');
  const uniqueOfferings = offerings.filter((l) => !l.is_duplicate);

  await fs.writeFile(PROCESSED_PATH, JSON.stringify({
    updated_at: new Date().toISOString(),
    stats: {
      total_processed: allListings.length,
      offerings: offerings.length,
      unique_offerings: uniqueOfferings.length,
      seeking_filtered: allListings.filter((l) => l.extracted?.post_type === 'seeking').length,
      promo_filtered: allListings.filter((l) => l.extracted?.post_type === 'promo_or_spam').length,
      duplicates: offerings.length - uniqueOfferings.length
    },
    listings: allListings
  }, null, 2));

  console.log(`\nSaved ${allListings.length} processed listings to ${PROCESSED_PATH}`);
  console.log(`  Offerings: ${offerings.length} (${uniqueOfferings.length} unique, ${offerings.length - uniqueOfferings.length} dupes)`);
}

main().catch((err) => {
  console.error('Extraction failed:', err);
  process.exit(1);
});
