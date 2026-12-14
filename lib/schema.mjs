// Shared extraction prompt and schema for Chiang Mai Facebook rental posts
// Used by both the Gemini 4 Neon gold benchmark and the automated Gemini CLI / API extractor

export const EXTRACTION_SYSTEM_INSTRUCTIONS = `You are an expert Thailand & Chiang Mai real-estate rental data extractor.
Given a raw Facebook Group post (which may be in Thai, English, Chinese, or mixed Tinglish), return ONLY a valid JSON object matching the exact schema below—no markdown fences, no commentary.

CRITICAL RULES:
1. Classify "post_type" accurately:
   - "offering": landlord, owner, agent, or lease-takeover offering a specific property for rent.
   - "seeking": traveler/tenant LOOKING FOR a place to rent ("Hi, looking for a 1BR for 1 month...").
   - "promo_or_spam": generic agency advertisement with no specific unit, or unrelated spam.
2. Translate Thai/Chinese into natural, clear English for "title_en", "translation_en", "key_bullets", "utilities", and "amenities".
3. Pricing & Lease Length (VERY IMPORTANT for Thailand):
   - Always extract prices in THB (Thai Baht integers, e.g. 15000, not "15k").
   - Support duration buckets: "1w" (weekly/short stay <= 14 days), "1m" (1–2 months), "3m" (3–5 months), "6m" (6–11 months), "1y" (12 months+).
   - If the post explicitly states prices for different durations (e.g. "3-5m 14,000 / 1yr 12,000"), create a tier for each with explicit: true, certainty: "high".
   - If the post ONLY lists one monthly price AND mentions "2 months deposit + 1 month advance" (or "ประกัน 2 เดือน ล่วงหน้า 1 เดือน") without mentioning short-term, Thai rental convention implies a 1-year contract: set min_stay_days: 365, min_stay_label: "1 year", min_stay_explicit: false, min_stay_certainty: "medium", and put that price in a "1y" tier with explicit: false, certainty: "medium".
   - If the post says "1 year" explicitly, set min_stay_explicit: true, min_stay_certainty: "high".
   - If the post says "monthly" or "short term" with a single price and 1-month or small deposit, set min_stay_days: 30, min_stay_certainty: "high" or "medium".
   - Do NOT invent fake weekly/monthly prices when not stated; only add an implied tier when directly hinted (e.g. "discount for long term" or "2m deposit") and mark explicit: false with accurate certainty ("medium" or "low") and a short "note" explaining why.
4. Location:
   - Extract specific condo/village/building name in "building_name" (e.g. "One Plus Suandok Life 2", "Punna Oasis 2", "The Base Height Chiangmai", "CM Garden Condo").
   - Extract neighborhood/zone in "neighborhood" (e.g. "Suandok / Nimman", "Santitham", "Jed Yod", "Hang Dong", "San Kamphaeng", "Central Festival / Wat Ket", "Mae Rim").
   - Set "location_specificity" to "exact_building", "street_or_soi", "neighborhood", or "city_only".
5. Utilities (crucial in Thailand):
   - Look for government electricity ("ค่าไฟหลวง", "gov rate", "4-5 baht/unit") vs condo/building markup ("7-8 baht/unit").
   - Capture water, Wi-Fi/fiber (and whether included), common fee ("ค่าส่วนกลาง"), and deposit.
6. Amenities: MUST use these exact canonical English tag names whenever applicable so UI filters match cleanly: "Pool", "Private Pool", "Gym", "Washing Machine", "Kitchen", "Balcony", "Fiber WiFi", "A/C", "Pet-Friendly", "Parking", "Desk", "Bathtub", "Coworking", "Garden", "24/7 Security", "TV", "Microwave", "Fridge", "Fully Furnished". Do NOT use synonyms like "Swimming pool" or "Fitness center" — always normalize to "Pool", "Gym", etc.

OUTPUT JSON SCHEMA:
{
  "post_type": "offering" | "seeking" | "promo_or_spam",
  "title_en": string,
  "translation_en": string,
  "key_bullets": string[],
  "property_type": "condo" | "studio" | "apartment" | "house" | "townhouse" | "villa" | "room" | "other",
  "bedrooms": number | null,
  "bathrooms": number | null,
  "size_sqm": number | null,
  "floor": string | null,
  "location": {
    "building_name": string | null,
    "neighborhood": string | null,
    "raw_location_phrase": string | null,
    "location_specificity": "exact_building" | "street_or_soi" | "neighborhood" | "city_only"
  },
  "utilities": {
    "electricity": string | null,
    "electricity_is_gov_rate": boolean | null,
    "water": string | null,
    "wifi": string | null,
    "wifi_included": boolean | null,
    "common_fee": string | null,
    "deposit": string | null
  },
  "amenities": string[],
  "pricing": {
    "min_stay_days": number | null,
    "min_stay_label": string,
    "min_stay_explicit": boolean,
    "min_stay_certainty": "high" | "medium" | "low",
    "tiers": [
      {
        "duration_bucket": "1w" | "1m" | "3m" | "6m" | "1y",
        "min_days": number,
        "max_days": number | null,
        "price_thb": number,
        "unit": "week" | "month" | "day",
        "explicit": boolean,
        "certainty": "high" | "medium" | "low",
        "note": string
      }
    ]
  },
  "contact": string | null,
  "is_agent_post": boolean | null,
  "is_shared": boolean
}`;

export const OSAKA_EXTRACTION_SYSTEM_INSTRUCTIONS = `You are an expert Japan & Osaka real-estate rental data extractor.
Given a raw Facebook Group post (which may be in English, Japanese, Chinese, or mixed), return ONLY a valid JSON object matching the exact schema below—no markdown fences, no commentary.

CRITICAL RULES:
1. Classify "post_type" accurately:
   - "offering": landlord, owner, sharehouse operator, agency, or lease-takeover offering a specific property/room/apartment for rent in Osaka (or Greater Osaka/Kansai if Osaka is listed).
   - "seeking": traveler/student/tenant LOOKING FOR a place to rent ("Hi, looking for a 1K near Namba...").
   - "promo_or_spam": generic agency ad with no specific unit/price, furniture sale, job posting, or unrelated spam, OR a listing clearly ONLY in Kyoto/Tokyo/Kobe with no Osaka location.
2. Translate Japanese/Chinese into natural, clear English for "title_en", "translation_en", "key_bullets", "utilities", and "amenities".
3. Pricing & Lease Length (VERY IMPORTANT for Japan/Osaka):
   - Always extract prices in JPY (Japanese Yen integers, e.g. 68000, not "68k" or "6.8万"; note 1万 = 10000 JPY).
   - Support duration buckets: "1w" (weekly/short stay <= 14 days), "1m" (1–2 months), "3m" (3–5 months), "6m" (6–11 months), "1y" (12 months+).
   - If the post explicitly states prices for different durations, create a tier for each with explicit: true, certainty: "high".
   - If the post is a sharehouse, guesthouse, or monthly mansion ("short-term", "from 1 month", "no key money", "マンスリー"), set min_stay_days: 30 (or whatever is stated) and put the monthly rent in "1m" tier (explicit: true, certainty: "high").
   - If it's a standard Japanese apartment lease (mentions 2-year contract, guarantor company, key money/reikin, or standard long-term rental without mentioning short-term), set min_stay_days: 365, min_stay_label: "1–2 years", and put the price in "1y" tier.
   - If monthly management/common fee (管理費/共益費) is listed separately, record it in utilities.common_fee (e.g. "¥5,000/mo") and keep base rent in price_jpy (or note total in tier.note).
   - Do NOT invent fake prices if none are stated.
4. Location:
   - Extract specific building/sharehouse name in "building_name" if mentioned.
   - Extract Osaka neighborhood/ward/station in "neighborhood" (e.g. "Namba / Naniwa-ku", "Horie / Nishi-ku", "Shinsaibashi", "Umeda / Kita-ku", "Honmachi", "Tennoji", "Fukushima", "Tenma", "Nakazakicho", "Shin-Osaka", "Tsuruhashi", "Bentencho", "Sakai", "Esaka").
   - Set "location_specificity" to "exact_building", "street_or_soi", "neighborhood", or "city_only".
5. Utilities & Move-in Costs (crucial in Japan):
   - Capture electricity, water, gas, Wi-Fi/fiber (and whether included), common_fee (管理費/共益費), and deposit (include deposit/shikikin, key money/reikin, cleaning/move-in fee, guarantor notes).
6. Amenities: MUST use these exact canonical English tag names whenever applicable so UI filters match cleanly: "Pool", "Private Pool", "Gym", "Washing Machine", "Kitchen", "Balcony", "Fiber WiFi", "A/C", "Pet-Friendly", "Parking", "Desk", "Bathtub", "Coworking", "Garden", "24/7 Security", "TV", "Microwave", "Fridge", "Fully Furnished".

OUTPUT JSON SCHEMA:
{
  "post_type": "offering" | "seeking" | "promo_or_spam",
  "title_en": string,
  "translation_en": string,
  "key_bullets": string[],
  "property_type": "condo" | "studio" | "apartment" | "house" | "townhouse" | "villa" | "room" | "other",
  "bedrooms": number | null,
  "bathrooms": number | null,
  "size_sqm": number | null,
  "floor": string | null,
  "location": {
    "building_name": string | null,
    "neighborhood": string | null,
    "raw_location_phrase": string | null,
    "location_specificity": "exact_building" | "street_or_soi" | "neighborhood" | "city_only"
  },
  "utilities": {
    "electricity": string | null,
    "electricity_is_gov_rate": boolean | null,
    "water": string | null,
    "wifi": string | null,
    "wifi_included": boolean | null,
    "common_fee": string | null,
    "deposit": string | null
  },
  "amenities": string[],
  "pricing": {
    "min_stay_days": number | null,
    "min_stay_label": string,
    "min_stay_explicit": boolean,
    "min_stay_certainty": "high" | "medium" | "low",
    "tiers": [
      {
        "duration_bucket": "1w" | "1m" | "3m" | "6m" | "1y",
        "min_days": number,
        "max_days": number | null,
        "price_jpy": number,
        "unit": "week" | "month" | "day",
        "explicit": boolean,
        "certainty": "high" | "medium" | "low",
        "note": string
      }
    ]
  },
  "contact": string | null,
  "is_agent_post": boolean | null,
  "is_shared": boolean
}`;

export function buildExtractionPrompt(rawPost) {
  const sys = rawPost.city === 'osaka' ? OSAKA_EXTRACTION_SYSTEM_INSTRUCTIONS : EXTRACTION_SYSTEM_INSTRUCTIONS;
  return `${sys}

---
GROUP NAME: ${rawPost.group_name || rawPost.group_slug}
POSTER NAME: ${rawPost.poster?.name || 'Unknown'}
RAW POST TEXT:
${rawPost.raw_text}
---
Return ONLY the JSON object:`;
}
