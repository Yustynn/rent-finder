import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const GEO_CACHE_PATH = path.join(ROOT, 'data', 'geo_cache.json');

// Default Chiang Mai landmarks (extensible to other cities later)
export const CITY_LANDMARKS = {
  'chiang-mai': [
    { id: '4seas', name: '4Seas (Nimman)', lat: 18.7988, lng: 98.9672, default: true },
    { id: 'maya', name: 'Maya Mall', lat: 18.8025, lng: 98.9675 },
    { id: 'oldcity', name: 'Old City (Tha Phae / Center)', lat: 18.7883, lng: 98.9853 },
    { id: 'cmu', name: 'CMU Front Gate', lat: 18.8074, lng: 98.9548 }
  ]
};

// Curated Chiang Mai condo, neighborhood & area dictionary for fast, accurate geocoding
// (Facebook rental posts often use informal Thai/English condo or neighborhood names)
const KNOWN_PLACES_CM = [
  // Exact condos / buildings
  { keys: ['one plus suandok', 'one plus suan dok', 'วันพลัส สวนดอก'], lat: 18.7907, lng: 98.9722, precision: 'exact', area: 'Suandok / Nimman South' },
  { keys: ['the canale condo', 'canale condo', 'คาแนล คอนโด'], lat: 18.8260, lng: 99.0108, precision: 'exact', area: 'Ruamchok / Meechok' },
  { keys: ['thanawal village', 'thanawan village', 'ธนาวัลย์'], lat: 18.8228, lng: 99.0132, precision: 'exact', area: 'Meechok Intersection' },
  { keys: ['sinvatin', 'tonpao', 'ต้นเปา'], lat: 18.7795, lng: 99.0645, precision: 'approx', radiusM: 1200, area: 'Ton Pao / San Kamphaeng' },
  { keys: ['cm garden condo', 'ซีเอ็ม การ์เด้น'], lat: 18.7545, lng: 98.9585, precision: 'exact', area: 'Mae Hia / Hang Dong' },
  { keys: ['the nimmana', 'นิมมานา'], lat: 18.7985, lng: 98.9668, precision: 'exact', area: 'Nimman' },
  { keys: ['nakorn ping condo', 'nakornping condo', 'นครพิงค์ คอนโด'], lat: 18.8035, lng: 98.9735, precision: 'exact', area: 'Huay Kaew / Santitham' },
  { keys: ['the base height', 'base height chiangmai', 'เดอะ เบส ไฮท์'], lat: 18.7964, lng: 99.0085, precision: 'exact', area: 'Kaew Nawarat / Wat Ket' },
  { keys: ['punna oasis 2', 'punna oasis', 'ปันนา โอเอซิส'], lat: 18.8002, lng: 99.0205, precision: 'exact', area: 'Nong Pa Khrang / Central Festival' },
  { keys: ['cm garden condo', 'ซีเอ็ม การ์เด้น'], lat: 18.8148, lng: 98.9674, precision: 'exact', area: 'Jed Yod / Chang Phueak' },
  { keys: ['the astra sky river', 'astra sky river', 'ดิ แอสตร้า สกาย ริเวอร์'], lat: 18.7805, lng: 99.0005, precision: 'exact', area: 'Chang Klan / Night Bazaar' },
  { keys: ['the astra', 'astra condo', 'ดิ แอสตร้า'], lat: 18.7825, lng: 99.0001, precision: 'exact', area: 'Chang Klan / Night Bazaar' },
  { keys: ['dcondo ping', 'ดีคอนโด ปิง'], lat: 18.8087, lng: 99.0185, precision: 'exact', area: 'Fa Ham / Central Festival' },
  { keys: ['dcondo sign', 'ดีคอนโด ซายน์'], lat: 18.8077, lng: 99.0180, precision: 'exact', area: 'Fa Ham / Central Festival' },
  { keys: ['dcondo nim', 'ดีคอนโด นิม'], lat: 18.8065, lng: 99.0176, precision: 'exact', area: 'Fa Ham / Central Festival' },
  { keys: ['play condo', 'play condominium', 'เพลย์ คอนโด'], lat: 18.8034, lng: 98.9679, precision: 'exact', area: 'Huay Kaew / Maya' },
  { keys: ['hillside 4', 'hillside condo 4', 'ฮิลล์ไซด์ 4'], lat: 18.8012, lng: 98.9702, precision: 'exact', area: 'Huay Kaew / Nimman' },
  { keys: ['hillside 3', 'hillside condo 3'], lat: 18.7982, lng: 98.9676, precision: 'exact', area: 'Nimman' },
  { keys: ['the unique nimman', 'unique condo'], lat: 18.7966, lng: 98.9685, precision: 'exact', area: 'Nimman' },
  { keys: ['liv@nimman', 'liv at nimman'], lat: 18.7979, lng: 98.9688, precision: 'exact', area: 'Nimman' },
  { keys: ['pt residence', 'พีที เรสซิเดนซ์'], lat: 18.7896, lng: 98.9571, precision: 'exact', area: 'Suthep / CMU' },
  { keys: ['golden town ruamchok', 'โกลเด้น ทาวน์ รวมโชค'], lat: 18.8245, lng: 99.0125, precision: 'exact', area: 'Ruamchok / Meechok' },
  { keys: ['the celio', 'เดอะ ซีลิโอ'], lat: 18.7225, lng: 98.9625, precision: 'exact', area: 'Hang Dong / San Phak Wan' },
  { keys: ['the furesto', 'ฟูเรสโต้'], lat: 18.7652, lng: 99.0785, precision: 'exact', area: 'San Kamphaeng' },
  { keys: ['don kaew village', 'ดอนแก้ว', 'mae sa, mae rim'], lat: 18.8755, lng: 98.9655, precision: 'exact', area: 'Mae Rim / Don Kaew' },
  { keys: ['supalai monte', 'ศุภาลัย มอนเต้'], lat: 18.8030, lng: 99.0155, precision: 'exact', area: 'Wat Ket / Central Festival' },
  { keys: ['escents', 'escent ville', 'escent chiangmai'], lat: 18.8058, lng: 99.0195, precision: 'exact', area: 'Central Festival' },
  { keys: ['the spring condo', 'สปริง คอนโด'], lat: 18.8020, lng: 99.0170, precision: 'exact', area: 'Central Festival' },
  { keys: ['my hip condo', 'มายฮิป คอนโด'], lat: 18.8038, lng: 99.0202, precision: 'exact', area: 'Chiang Mai Business Park' },
  { keys: ['artit', 'artis', 'chiang mai business park', 'cbp'], lat: 18.8045, lng: 99.0215, precision: 'approx', radiusM: 700, area: 'Chiang Mai Business Park' },

  // Approximate neighborhoods / zones (with realistic radius in meters)
  { keys: ['nimman', 'nimmanhaemin', 'นิมมาน'], lat: 18.7980, lng: 98.9685, precision: 'approx', radiusM: 650, area: 'Nimman' },
  { keys: ['santitham', 'สันติธรรม'], lat: 18.8035, lng: 98.9795, precision: 'approx', radiusM: 750, area: 'Santitham' },
  { keys: ['jed yod', 'jedyod', 'เจ็ดยอด'], lat: 18.8125, lng: 98.9725, precision: 'approx', radiusM: 900, area: 'Jed Yod' },
  { keys: ['suandok', 'suan dok', 'สวนดอก'], lat: 18.7895, lng: 98.9735, precision: 'approx', radiusM: 650, area: 'Suandok' },
  { keys: ['suthep', 'wat umong', 'หลังมช', 'cmu', 'สุเทพ'], lat: 18.7910, lng: 98.9545, precision: 'approx', radiusM: 1100, area: 'Suthep / Behind CMU' },
  { keys: ['old city', 'คูเมือง', 'tha phae', 'wat phra singh'], lat: 18.7883, lng: 98.9853, precision: 'approx', radiusM: 900, area: 'Old City' },
  { keys: ['chang phueak', 'ช้างเผือก'], lat: 18.8145, lng: 98.9835, precision: 'approx', radiusM: 1200, area: 'Chang Phueak' },
  { keys: ['chang klan', 'night bazaar', 'ช้างคลาน'], lat: 18.7825, lng: 98.9995, precision: 'approx', radiusM: 900, area: 'Chang Klan' },
  { keys: ['wat ket', 'วัดเกต', 'riverside'], lat: 18.7935, lng: 99.0055, precision: 'approx', radiusM: 950, area: 'Wat Ket / Riverside' },
  { keys: ['central festival', 'fa ham', 'ฟ้าฮ่าม', 'เซ็นทรัลเฟส'], lat: 18.8070, lng: 99.0180, precision: 'approx', radiusM: 1000, area: 'Central Festival / Fa Ham' },
  { keys: ['ruamchok', 'meechok', 'รวมโชค', 'มีโชค'], lat: 18.8235, lng: 99.0115, precision: 'approx', radiusM: 1200, area: 'Ruamchok / Meechok' },
  { keys: ['hang dong', 'หางดง', 'san phak wan', 'สันผักหวาน'], lat: 18.7185, lng: 98.9565, precision: 'approx', radiusM: 2200, area: 'Hang Dong' },
  { keys: ['san kamphaeng', 'sankhumpang', 'สันกำแพง'], lat: 18.7650, lng: 99.0750, precision: 'approx', radiusM: 2500, area: 'San Kamphaeng' },
  { keys: ['mae rim', 'แม่ริม'], lat: 18.9050, lng: 98.9480, precision: 'approx', radiusM: 2800, area: 'Mae Rim' },
  { keys: ['sansai', 'san sai', 'สันทราย'], lat: 18.8420, lng: 99.0420, precision: 'approx', radiusM: 2500, area: 'San Sai' },
  { keys: ['saraphi', 'สารภี'], lat: 18.7250, lng: 99.0350, precision: 'approx', radiusM: 2200, area: 'Saraphi' },
  { keys: ['nong hoi', 'หนองหอย'], lat: 18.7600, lng: 99.0050, precision: 'approx', radiusM: 1200, area: 'Nong Hoi' },
  { keys: ['hai ya', 'หายยา', 'wua lai'], lat: 18.7770, lng: 98.9830, precision: 'approx', radiusM: 800, area: 'Hai Ya' },
  { keys: ['pa daet', 'ป่าแดด'], lat: 18.7580, lng: 98.9780, precision: 'approx', radiusM: 1300, area: 'Pa Daet' },
  { keys: ['mae hia', 'แม่เหียะ'], lat: 18.7540, lng: 98.9480, precision: 'approx', radiusM: 1500, area: 'Mae Hia' }
];

let geoCache = null;

async function loadCache() {
  if (geoCache) return geoCache;
  try {
    geoCache = JSON.parse(await fs.readFile(GEO_CACHE_PATH, 'utf8'));
  } catch {
    geoCache = { geocode: {}, routes: {} };
  }
  return geoCache;
}

async function saveCache() {
  if (!geoCache) return;
  await fs.mkdir(path.dirname(GEO_CACHE_PATH), { recursive: true });
  await fs.writeFile(GEO_CACHE_PATH, JSON.stringify(geoCache, null, 2));
}

export function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// Match building/neighborhood against local dictionary, then fall back to OSM Nominatim
export async function geocodeChiangMai({ building, neighborhood, rawLocation }) {
  const cache = await loadCache();
  const haystacks = [building, neighborhood, rawLocation].filter(Boolean).map((s) => s.toLowerCase().trim());

  // 1. Check curated Chiang Mai dictionary (building exact matches first, then neighborhoods)
  for (const text of haystacks) {
    for (const entry of KNOWN_PLACES_CM) {
      if (entry.precision !== 'exact') continue;
      if (entry.keys.some((k) => text.includes(k))) {
        return {
          lat: entry.lat,
          lng: entry.lng,
          precision: 'exact',
          radius_m: 120,
          matched_area: entry.area,
          source: 'curated_building'
        };
      }
    }
  }

  // 2. Try OSM Nominatim for specific building name if present
  if (building && building.length >= 3) {
    const query = `${building}, Chiang Mai, Thailand`;
    if (cache.geocode[query]) return cache.geocode[query];
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
      const resp = await fetch(url, {
        headers: { 'User-Agent': 'ChiangMaiRentFinder/0.1 (local personal tool)' },
        signal: AbortSignal.timeout(8000)
      });
      if (resp.ok) {
        const arr = await resp.json();
        if (arr[0]) {
          const lat = Number(arr[0].lat);
          const lng = Number(arr[0].lon);
          // Sanity check inside Chiang Mai province bounding box
          if (lat >= 18.55 && lat <= 19.05 && lng >= 98.80 && lng <= 99.20) {
            const res = {
              lat,
              lng,
              precision: 'exact',
              radius_m: 150,
              matched_area: neighborhood || building,
              source: 'nominatim'
            };
            cache.geocode[query] = res;
            await saveCache();
            return res;
          }
        }
      }
    } catch {
      // fall through to neighborhood match
    }
  }

  // 3. Check curated neighborhood dictionary (approximate area)
  const combined = haystacks.join(' | ');
  for (const entry of KNOWN_PLACES_CM) {
    if (entry.precision !== 'approx') continue;
    if (entry.keys.some((k) => combined.includes(k))) {
      return {
        lat: entry.lat,
        lng: entry.lng,
        precision: 'approx',
        radius_m: entry.radiusM || 1000,
        matched_area: entry.area,
        source: 'curated_neighborhood'
      };
    }
  }

  // 4. City-level fallback (center of Chiang Mai, huge approx radius)
  return {
    lat: 18.7883,
    lng: 98.9853,
    precision: 'city_only',
    radius_m: 3500,
    matched_area: neighborhood || 'Chiang Mai (Unspecified)',
    source: 'city_fallback'
  };
}

// Compute motorbike road time & distance to every landmark using OSRM (with haversine fallback)
export async function computeLandmarkDistances(lat, lng, precision, city = 'chiang-mai') {
  const cache = await loadCache();
  const landmarks = CITY_LANDMARKS[city] || CITY_LANDMARKS['chiang-mai'];
  const distances = {};
  let cacheDirty = false;

  await Promise.all(landmarks.map(async (lm) => {
    const straightKm = haversineKm(lat, lng, lm.lat, lm.lng);
    const cacheKey = `${lat.toFixed(4)},${lng.toFixed(4)}->${lm.id}`;
    let roadKm = null;
    let bikeMin = null;
    let source = 'osrm';

    if (cache.routes[cacheKey]) {
      ({ roadKm, bikeMin, source } = cache.routes[cacheKey]);
    } else {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${lng},${lat};${lm.lng},${lm.lat}?overview=false`;
        const resp = await fetch(url, { signal: AbortSignal.timeout(4500) });
        if (resp.ok) {
          const json = await resp.json();
          const route = json.routes?.[0];
          if (route) {
            roadKm = Number((route.distance / 1000).toFixed(2));
            const osrmMin = route.duration / 60;
            const scooterEst = (roadKm / 27) * 60 + 1.5;
            bikeMin = Math.max(2, Math.round(Math.max(osrmMin * 0.9, scooterEst)));
            cache.routes[cacheKey] = { roadKm, bikeMin, source: 'osrm' };
            cacheDirty = true;
          }
        }
      } catch {
        // fallback below
      }
    }

    if (roadKm === null) {
      roadKm = Number((straightKm * 1.28).toFixed(2));
      bikeMin = Math.max(2, Math.round((roadKm / 26) * 60 + 1.5));
      source = 'haversine_est';
    }

    const pad = precision === 'exact' ? 0 : precision === 'approx' ? 3 : 7;
    distances[lm.id] = {
      landmark_name: lm.name,
      straight_km: Number(straightKm.toFixed(2)),
      road_km: roadKm,
      bike_min: bikeMin,
      bike_min_low: Math.max(1, bikeMin - pad),
      bike_min_high: bikeMin + pad,
      is_approx: precision !== 'exact',
      source
    };
  }));

  if (cacheDirty) await saveCache();
  return distances;
}
