// Curated city intelligence overlays, historical timelines, macro statistics,
// and quantified micromort / microlife risk profiles for Chiang Mai, Da Nang, and Bali.

export const CITY_INTEL = {
  'da-nang': {
    tagline: 'Coastal Tech & Surf Hub',
    subtitle: 'Han River bridges, My Khe beachfront, and An Thuong coworking alleys',
    accent: '#06b6d4',
    messengerDefault: 'Zalo / WhatsApp',
    pois: [
      { id: 'ace-coworking', name: 'ACE Coworking', category: 'coworking', lat: 16.0404, lng: 108.2429, note: '12 Tran Van Du · Primary community coworking hub in My An' },
      { id: 'enouvo-space', name: 'Enouvo Space', category: 'coworking', lat: 16.0717, lng: 108.2345, note: 'Son Tra coworking & coliving near Han River' },
      { id: 'seahorse-tropical', name: 'Seahorse Tropical', category: 'coworking', lat: 16.0685, lng: 108.2218, note: 'Hai Chau riverside coworking & cafe' },
      { id: 'dnc-coworking', name: 'DNC Da Nang Coworking', category: 'coworking', lat: 16.0694, lng: 108.2239, note: 'Tech & startup hub near Dragon Bridge' },
      { id: 'my-khe-beach', name: 'My Khe Beach', category: 'beach', lat: 16.0598, lng: 108.2478, note: 'Main promenade beach, surf & morning swims' },
      { id: 'an-thuong-beach', name: 'An Thuong Beach', category: 'beach', lat: 16.0525, lng: 108.2485, note: 'Nomad surf break & beachfront bars' },
      { id: 'bac-my-an-beach', name: 'Bac My An Beach', category: 'beach', lat: 16.0408, lng: 108.2498, note: 'Quieter south beach stretch near ACE Coworking' },
      { id: 'man-thai-beach', name: 'Man Thai Beach', category: 'beach', lat: 16.0885, lng: 108.2490, note: 'Fishing boats, paddleboarding & Son Tra foothills' },
      { id: 'hd-fitness', name: 'HD Fitness Center My An', category: 'gym', lat: 16.0492, lng: 108.2442, note: 'Popular modern gym in An Thuong / My An' },
      { id: 'lotte-mart', name: 'Lotte Mart Da Nang', category: 'market', lat: 16.0342, lng: 108.2292, note: 'Full hypermarket, groceries & cinema' },
      { id: 'bac-my-an-market', name: 'Bac My An Market', category: 'market', lat: 16.0461, lng: 108.2412, note: 'Local street food, produce & budget eats' },
      { id: 'an-thuong-night-market', name: 'An Thuong Night Market', category: 'market', lat: 16.0526, lng: 108.2455, note: 'Evening street stalls & walkable cafe quarter' },
      { id: 'han-market', name: 'Han Market', category: 'market', lat: 16.0682, lng: 108.2244, note: 'Historic central covered market in Hai Chau' },
      { id: 'vinmec-danang', name: 'Vinmec International Hospital', category: 'hospital', lat: 16.0285, lng: 108.2155, note: 'International-standard JCI hospital' },
      { id: 'family-hospital', name: 'Family Hospital', category: 'hospital', lat: 16.0562, lng: 108.2128, note: '24/7 private clinic popular with expats' },
      { id: 'dad-airport', name: 'Da Nang Airport (DAD)', category: 'airport', lat: 16.0539, lng: 108.1994, note: '10–15 min scooter/Grab from beach & city center' }
    ],
    zones: [
      { id: 'an-thuong', name: 'An Thuong', lat: 16.0522, lng: 108.2452, radiusM: 700, color: '#06b6d4', vibe: 'Walkable nomad core · cafes & studios', tags: ['Walkable', 'Nomad Hub', 'Surf'], matchKeys: ['an thuong', 'an thượng', 'phan tu', 'do ba', 'mai thuc lan', 'le quang dao'] },
      { id: 'my-an', name: 'My An / Bac My An', lat: 16.0435, lng: 108.2430, radiusM: 950, color: '#3b82f6', vibe: 'ACE Coworking · balanced residential', tags: ['ACE Hub', 'Value', 'Quiet Alleys'], matchKeys: ['my an', 'mỹ an', 'tran van du', 'ba huyen thanh quan', 'che lan vien', 'ngu hanh son', 'le van huu', 'chau thi vinh te', 'my da dong'] },
      { id: 'phuoc-my', name: 'Phuoc My / My Khe', lat: 16.0665, lng: 108.2435, radiusM: 950, color: '#10b981', vibe: 'High-rise sea views · wide boulevards', tags: ['Ocean View', 'Modern Towers'], matchKeys: ['phuoc my', 'phước mỹ', 'my khe', 'mỹ khê', 'pham van dong', 'ho nghinh', 'ha bong', 'duong dinh nghe', 'le thuoc', 'vo nguyen giap'] },
      { id: 'son-tra', name: 'Son Tra Riverside', lat: 16.0775, lng: 108.2345, radiusM: 1200, color: '#8b5cf6', vibe: 'Bridge access · local seafood & villas', tags: ['Han River', 'Peninsula', 'Local'], matchKeys: ['son tra', 'sơn trà', 'an hai', 'man thai', 'tho quang', 'monarchy', 'hiyori', 'azura'] },
      { id: 'hai-chau', name: 'Hai Chau (Downtown)', lat: 16.0645, lng: 108.2210, radiusM: 1250, color: '#f59e0b', vibe: 'Business CBD · local coffee & riverfront', tags: ['CBD', 'Local Prices', 'Han River'], matchKeys: ['hai chau', 'hải châu', 'dragon bridge', 'bach dang', 'binh minh', 'dong da', 'trung nu vuong', 'filmore', 'f-home', 'indochina'] },
      { id: 'khue-my', name: 'Khue My / Hoa Xuan', lat: 16.0285, lng: 108.2410, radiusM: 1350, color: '#ec4899', vibe: 'Newer apartments & spacious family houses', tags: ['New Builds', 'Quiet', 'Spacious'], matchKeys: ['khue my', 'khuê mỹ', 'nam viet a', 'doan khue', 'nghiem xuan yem', 'hoa xuan', 'hòa xuân', 'cam le', 'the sang'] }
    ],
    densityNodes: [
      { lat: 16.0522, lng: 108.2452, popWeight: 0.72, expatWeight: 1.00, label: 'An Thuong Expat Core' },
      { lat: 16.0404, lng: 108.2429, popWeight: 0.68, expatWeight: 0.92, label: 'My An / ACE Corridor' },
      { lat: 16.0665, lng: 108.2435, popWeight: 0.78, expatWeight: 0.85, label: 'Phuoc My Beachfront' },
      { lat: 16.0678, lng: 108.2195, popWeight: 1.00, expatWeight: 0.52, label: 'Hai Chau Urban Center' },
      { lat: 16.0615, lng: 108.2345, popWeight: 0.88, expatWeight: 0.72, label: 'An Hai / Monarchy-Hiyori' },
      { lat: 16.0655, lng: 108.1945, popWeight: 0.90, expatWeight: 0.18, label: 'Thanh Khe Dense District' },
      { lat: 16.0365, lng: 108.2450, popWeight: 0.55, expatWeight: 0.62, label: 'Khue My / Nam Viet A' }
    ],
    history: [
      {
        year: '2nd–15th c.',
        era: 'Champa Maritime Gateway',
        title: 'Cham Ports & Amaravati Coast',
        summary: 'Before modern Da Nang, the Marble Mountains (Ngu Hanh Son) and Han River estuary anchored Champa trade routes linking Thu Bon river ports with the South China Sea.',
        neighborhoodImpact: 'Shaped the coastal corridor between Non Nuoc and Hoi An, still dotted with Cham-era spiritual sites.'
      },
      {
        year: '1858–1954',
        era: 'Colonial Port of Tourane',
        title: 'French Concession & Riverfront Grid',
        summary: 'Known as Tourane under French rule, Da Nang grew along the western Han River bank as central Vietnam’s deep-water port and administrative hub.',
        neighborhoodImpact: 'Hai Chau’s walkable French-era grid, Bach Dang promenade, and central Han Market remain the city’s civic core.'
      },
      {
        year: '1997',
        era: 'Independent Municipality',
        title: 'Split from Quang Nam & Master-Planned Coast',
        summary: 'Elevated to a centrally governed city in 1997, Da Nang rebuilt its riverfront, cleared slums along the east bank, and laid out wide coastal boulevards.',
        neighborhoodImpact: 'Created Phuoc My and My An’s clean rectangular street grids—why scooter commutes feel effortless compared to Hanoi or HCMC.'
      },
      {
        year: '2000–2013',
        era: 'City of Bridges',
        title: 'Han River Swing Bridge & Dragon Bridge',
        summary: 'Crossing the Han River transformed the sleepy fishing peninsula of Son Tra and empty My Khe dunes into Da Nang’s fastest-growing beachfront districts.',
        neighborhoodImpact: 'Unlocked Monarchy, Hiyori, and the entire Vo Nguyen Giap beachfront corridor within 8 minutes of downtown.'
      },
      {
        year: '2018–2026',
        era: 'Digital Nomad & Tech Coast',
        title: 'An Thuong Pedestrian Zone & Coworking Boom',
        summary: 'Post-pandemic visa extensions and high-speed fiber turned An Thuong and My An into Southeast Asia’s top coastal remote-work hub, anchored by spots like ACE Coworking.',
        neighborhoodImpact: 'High concentration of modern 1BR elevator apartments with balconies and flexible monthly leases south of Nguyen Van Thoai.'
      }
    ],
    macroStats: {
      population: 1250000,
      populationLabel: '1.25M metro',
      densityPerKm2: 970,
      medianFiberMbps: 165,
      avgTempC: 26.2,
      bestMonths: 'Feb – Aug (dry, calm surf)',
      rainyMonths: 'Sep – Dec (NE monsoon & swells)',
      costIndex1BrUsd: 420,
      monthlyClimate: [
        { m: 'Jan', tempC: 22, rainMm: 85, aqi: 38 },
        { m: 'Feb', tempC: 23, rainMm: 32, aqi: 42 },
        { m: 'Mar', tempC: 25, rainMm: 22, aqi: 44 },
        { m: 'Apr', tempC: 27, rainMm: 30, aqi: 39 },
        { m: 'May', tempC: 29, rainMm: 68, aqi: 34 },
        { m: 'Jun', tempC: 30, rainMm: 62, aqi: 31 },
        { m: 'Jul', tempC: 30, rainMm: 78, aqi: 29 },
        { m: 'Aug', tempC: 29, rainMm: 118, aqi: 30 },
        { m: 'Sep', tempC: 28, rainMm: 310, aqi: 28 },
        { m: 'Oct', tempC: 26, rainMm: 560, aqi: 27 },
        { m: 'Nov', tempC: 24, rainMm: 370, aqi: 30 },
        { m: 'Dec', tempC: 22, rainMm: 210, aqi: 35 }
      ]
    },
    micromorts: {
      summaryTier: 'Moderate Road · Very Clean Air',
      roadFatalityPer100k: 17.7,
      scooterPer10kmHelmet: 1.5,
      scooterPer10kmNoHelmet: 2.6,
      aqiAnnualPm25: 19,
      aqiPeakPm25: 32,
      peakSeasonLabel: 'Feb–Mar (mild haze)',
      aqiPeakMicrolivesDay: 0.9,
      oceanRiskNote: 'Strong rip currents & storm surf Oct–Dec; swim near lifeguards.',
      dengueRiskNote: 'Low-moderate seasonal spike Oct–Dec after heavy monsoon rain.',
      factors: [
        { id: 'scooter-helmet', label: '10 km Scooter Ride (Helmet)', value: 1.5, unit: 'mm / 10km', kind: 'local', detail: 'Scaled from OECD motorcycle baseline using WHO Vietnam road mortality (17.7/100k). Wide coastal grids reduce intersection density vs. HCMC.', mitigation: 'Wear a DOT/ECE full-face helmet and avoid rainy-night highway merges.' },
        { id: 'scooter-nohelmet', label: '10 km Scooter Ride (No Helmet)', value: 2.6, unit: 'mm / 10km', kind: 'local', detail: 'Unhelmeted riders face ~1.7x higher fatal head-trauma odds in low-to-mid speed urban crashes.', mitigation: 'Always buckle a certified helmet—GrabBike riders should bring or inspect straps.' },
        { id: 'pm25-peak', label: 'Peak-Season Air Quality (PM2.5)', value: 0.9, unit: 'microlives / day', kind: 'local', detail: 'Sea breezes keep Da Nang coastal PM2.5 around 15–32 µg/m³ year-round (<1 microlife/day impact).', mitigation: 'Coastal My An / Phuoc My stays cleanest year-round.' },
        { id: 'ocean-monsoon', label: 'Unpatrolled Monsoon Surf Swim', value: 2.2, unit: 'mm / swim', kind: 'local', detail: 'Oct–Dec northeast swells create sudden rip channels along My Khe and Non Nuoc.', mitigation: 'Swim only between red/yellow lifeguard flags or stick to calmer summer months.' },
        { id: 'base-day', label: 'Baseline Adult Day (Age ~30)', value: 1.5, unit: 'mm / day', kind: 'baseline', detail: 'Background daily all-cause mortality risk for a healthy 30-year-old adult.', mitigation: 'Reference baseline.' },
        { id: 'base-flight', label: '1,000-Mile Commercial Flight', value: 1.0, unit: 'mm / flight', kind: 'baseline', detail: 'Standard Ronald Howard aviation calibration benchmark.', mitigation: 'Reference baseline.' },
        { id: 'base-scuba', label: '1 Recreational Scuba Dive', value: 5.0, unit: 'mm / dive', kind: 'baseline', detail: 'Standard PADI/DAN recreational open-water dive risk calibration.', mitigation: 'Reference baseline.' },
        { id: 'base-skydive', label: '1 Tandem/Sport Skydive', value: 8.0, unit: 'mm / jump', kind: 'baseline', detail: 'USPA calibrated fatality rate (~1 in 125,000 jumps).', mitigation: 'Reference baseline.' }
      ],
      sources: 'WHO Global Status Report on Road Safety (2023), OpenAQ/IQAir coastal stations, Howard (1980) Micromorts, Spiegelhalter (2012) Microlives.'
    }
  },

  'chiang-mai': {
    tagline: 'Lanna Creative Capital',
    subtitle: '700-year-old moat, Nimman espresso lanes, and Doi Suthep mountain air',
    accent: '#8b5cf6',
    messengerDefault: 'Line / WhatsApp',
    pois: [
      { id: '4seas', name: '4Seas Nimman', category: 'coworking', lat: 18.7988, lng: 98.9672, note: 'Default nomad hub in Nimman Soi 9' },
      { id: 'punspace-nimman', name: 'Punspace Nimman', category: 'coworking', lat: 18.7975, lng: 98.9688, note: 'Classic quiet coworking villa' },
      { id: 'punspace-wiang-kaew', name: 'Punspace Wiang Kaew', category: 'coworking', lat: 18.7932, lng: 98.9854, note: 'Old City north moat workspace' },
      { id: 'yellow-coworking', name: 'Yellow Coworking', category: 'coworking', lat: 18.7972, lng: 98.9669, note: '24/7 Web3 & startup coworking hub' },
      { id: 'camp-maya', name: 'CAMP at Maya Mall', category: 'coworking', lat: 18.8025, lng: 98.9675, note: 'Top-floor library cafe with fiber Wi-Fi' },
      { id: 'jetts-nimman', name: 'Jetts 24h One Nimman', category: 'gym', lat: 18.8001, lng: 98.9678, note: '24-hour AC gym in One Nimman' },
      { id: 'go-gym', name: 'Go Gym Chiang Mai', category: 'gym', lat: 18.8115, lng: 98.9728, note: 'Heavy lifting gym in Jed Yod' },
      { id: 'maya-mall', name: 'Maya Lifestyle Mall', category: 'market', lat: 18.8025, lng: 98.9675, note: 'Rimping supermarket, cinema & food court' },
      { id: 'central-festival', name: 'Central Festival', category: 'market', lat: 18.8070, lng: 99.0180, note: 'Largest mall in Northern Thailand' },
      { id: 'siriwattana-market', name: 'Siriwattana (Thanin) Market', category: 'market', lat: 18.8038, lng: 98.9815, note: 'Best local fresh & cooked food market in Santitham' },
      { id: 'sunday-walking', name: 'Tha Phae / Sunday Market', category: 'market', lat: 18.7883, lng: 98.9853, note: 'Historic Old City gate & weekend bazaar' },
      { id: 'cm-ram', name: 'Chiang Mai Ram Hospital', category: 'hospital', lat: 18.7932, lng: 98.9765, note: 'Leading international hospital near moat' },
      { id: 'bangkok-hosp-cm', name: 'Bangkok Hospital Chiang Mai', category: 'hospital', lat: 18.8012, lng: 99.0205, note: 'Modern tertiary private hospital' },
      { id: 'cnx-airport', name: 'Chiang Mai Airport (CNX)', category: 'airport', lat: 18.7668, lng: 98.9626, note: '10 min from Nimman & Old City' }
    ],
    zones: [
      { id: 'nimman', name: 'Nimman', lat: 18.7980, lng: 98.9685, radiusM: 750, color: '#8b5cf6', vibe: 'Walkable cafes · modern low-rise condos', tags: ['4Seas', 'Walkable', 'Cafes'], matchKeys: ['nimman', 'nimmanhaemin', 'sirimangkalajarn', 'suandok', 'hillside', 'liv@nimman', 'unique', 'play condo'] },
      { id: 'santitham', name: 'Santitham & Jed Yod', lat: 18.8075, lng: 98.9765, radiusM: 1100, color: '#06b6d4', vibe: 'Local prices · 5 min scooter to Nimman', tags: ['Value', 'Local Eats', 'Gyms'], matchKeys: ['santitham', 'jed yod', 'jedyod', 'chang phueak', 'nakorn ping', 'viang ping'] },
      { id: 'old-city', name: 'Old City & Suandok', lat: 18.7883, lng: 98.9853, radiusM: 1050, color: '#f59e0b', vibe: 'Temple lanes · guesthouses & heritage', tags: ['Historic', 'Moat', 'Walkable'], matchKeys: ['old city', 'old town', 'tha phae', 'wat phra singh', 'hai ya', 'wua lai'] },
      { id: 'suthep', name: 'Suthep / Behind CMU', lat: 18.7905, lng: 98.9545, radiusM: 1200, color: '#10b981', vibe: 'Foothills greenery · quiet student vibe', tags: ['Foothills', 'Quiet', 'Nature'], matchKeys: ['suthep', 'wat umong', 'cmu', 'pt residence', 'chomdoi'] },
      { id: 'chang-klan', name: 'Chang Klan / Riverside', lat: 18.7855, lng: 99.0020, radiusM: 1250, color: '#ec4899', vibe: 'High-rise towers · Ping River cafes', tags: ['High-Rise', 'River', 'Astra'], matchKeys: ['chang klan', 'night bazaar', 'wat ket', 'riverside', 'astra', 'base height'] },
      { id: 'central-fest', name: 'Central Festival / Fa Ham', lat: 18.8065, lng: 99.0180, radiusM: 1200, color: '#3b82f6', vibe: 'Resort condos (dCondo/Escent) · mall access', tags: ['Pools', 'Modern', 'Mall'], matchKeys: ['central festival', 'fa ham', 'dcondo', 'escent', 'supalai', 'punna', 'my hip'] }
    ],
    densityNodes: [
      { lat: 18.7980, lng: 98.9685, popWeight: 0.85, expatWeight: 1.00, label: 'Nimman Nomad Core' },
      { lat: 18.8035, lng: 98.9795, popWeight: 0.95, expatWeight: 0.78, label: 'Santitham Dense Hub' },
      { lat: 18.7883, lng: 98.9853, popWeight: 0.90, expatWeight: 0.72, label: 'Old City Moat' },
      { lat: 18.7825, lng: 98.9995, popWeight: 0.88, expatWeight: 0.62, label: 'Chang Klan / Astra' },
      { lat: 18.8070, lng: 99.0180, popWeight: 0.75, expatWeight: 0.65, label: 'Central Festival Condo Belt' },
      { lat: 18.8125, lng: 98.9725, popWeight: 0.78, expatWeight: 0.58, label: 'Jed Yod' },
      { lat: 18.7910, lng: 98.9545, popWeight: 0.70, expatWeight: 0.55, label: 'Suthep / CMU Foothills' }
    ],
    history: [
      {
        year: '1296',
        era: 'Lanna Kingdom Founding',
        title: 'King Mangrai’s Walled Square & Moat',
        summary: 'Founded as the capital of the Lanna Kingdom, Chiang Mai was laid out in a sacred square enclosed by brick ramparts and a spring-fed moat.',
        neighborhoodImpact: 'The Old City moat still anchors city orientation, traffic loops, and low-rise heritage zoning.'
      },
      {
        year: '1899–1921',
        era: 'Siam Integration & Railway',
        title: 'Northern Line Connects to Bangkok',
        summary: 'After joining Siam, the 1921 arrival of the Bangkok–Chiang Mai railway across the Ping River spurred timber, teak, and merchant shophouse trade.',
        neighborhoodImpact: 'Wat Ket and Chang Klan became cosmopolitan riverfront trading districts—now home to Chiang Mai’s tallest condos.'
      },
      {
        year: '1964',
        era: 'University & Western Expansion',
        title: 'Chiang Mai University & Nimmanhaemin Road',
        summary: 'Opening Thailand’s first regional university at the foot of Doi Suthep turned western rice fields into leafy academic and design quarters.',
        neighborhoodImpact: 'Birthed Nimman’s coffee culture, Suthep’s affordable student studios, and Santitham’s dense apartment lanes.'
      },
      {
        year: '2012–2019',
        era: 'Original Digital Nomad Capital',
        title: 'Punspace, Maya & Monthly Condo Boom',
        summary: 'Low living costs, fast fiber, and walkable cafes made Nimman the world’s original digital nomad capital, fueling dozens of condo developments.',
        neighborhoodImpact: 'Explains why 1-month to 1-year condo tiers are uniquely transparent here—and why many towers target remote workers.'
      },
      {
        year: '2020–2026',
        era: 'Outer Ring & Air-Aware Living',
        title: 'Central Festival Belt & Seasonal Escape',
        summary: 'New Superhighway complexes (dCondo, Escent) added resort pools, while many nomads pair Chiang Mai (May–Jan) with coastal Da Nang during Feb–Apr burning season.',
        neighborhoodImpact: 'Strong price split between walkable Nimman and newer resort-pool condos east of the Ping River.'
      }
    ],
    macroStats: {
      population: 1198000,
      populationLabel: '1.20M metro',
      densityPerKm2: 1450,
      medianFiberMbps: 220,
      avgTempC: 25.8,
      bestMonths: 'Nov – Jan (cool & crisp)',
      rainyMonths: 'Jun – Oct (green monsoon)',
      costIndex1BrUsd: 390,
      monthlyClimate: [
        { m: 'Jan', tempC: 21, rainMm: 8, aqi: 92 },
        { m: 'Feb', tempC: 24, rainMm: 10, aqi: 138 },
        { m: 'Mar', tempC: 27, rainMm: 22, aqi: 185 },
        { m: 'Apr', tempC: 30, rainMm: 58, aqi: 155 },
        { m: 'May', tempC: 28, rainMm: 165, aqi: 68 },
        { m: 'Jun', tempC: 28, rainMm: 145, aqi: 42 },
        { m: 'Jul', tempC: 27, rainMm: 170, aqi: 36 },
        { m: 'Aug', tempC: 27, rainMm: 225, aqi: 35 },
        { m: 'Sep', tempC: 27, rainMm: 215, aqi: 40 },
        { m: 'Oct', tempC: 26, rainMm: 120, aqi: 48 },
        { m: 'Nov', tempC: 24, rainMm: 45, aqi: 62 },
        { m: 'Dec', tempC: 21, rainMm: 18, aqi: 78 }
      ]
    },
    micromorts: {
      summaryTier: 'High Road & Seasonal Smoke',
      roadFatalityPer100k: 25.4,
      scooterPer10kmHelmet: 2.1,
      scooterPer10kmNoHelmet: 3.7,
      aqiAnnualPm25: 38,
      aqiPeakPm25: 135,
      peakSeasonLabel: 'Feb–Apr (burning season)',
      aqiPeakMicrolivesDay: 5.8,
      oceanRiskNote: 'Landlocked valley—zero coastal drowning risk; flash floods possible in mountain canyons.',
      dengueRiskNote: 'Seasonal uptick Jun–Oct; use repellent around greenery at dusk.',
      factors: [
        { id: 'scooter-helmet', label: '10 km Scooter Ride (Helmet)', value: 2.1, unit: 'mm / 10km', kind: 'local', detail: 'Thailand carries one of Asia’s highest road fatality rates (25.4/100k per WHO 2023), driven by two-wheeler collisions and high-speed ring roads.', mitigation: 'Stick to Nimman/Old City backstreets, wear a full-face helmet, or use GrabCar.' },
        { id: 'scooter-nohelmet', label: '10 km Scooter Ride (No Helmet)', value: 3.7, unit: 'mm / 10km', kind: 'local', detail: 'Thailand motorcycle fatality studies show non-helmeted riders carry ~1.75x higher death odds.', mitigation: 'Never ride without a strapped helmet; watch wet canal-road intersections.' },
        { id: 'pm25-peak', label: 'Burning Season Air (Feb–Apr)', value: 5.8, unit: 'microlives / day', kind: 'local', detail: 'Basin inversion traps agricultural & forest smoke (100–160+ µg/m³ PM2.5), equivalent to ~5–6 microlives lost per unprotected day.', mitigation: 'Run HEPA purifiers indoors, wear N95 outside, or rotate to Da Nang Feb–Apr.' },
        { id: 'pm25-green', label: 'Green Season Air (Jun–Oct)', value: 0.7, unit: 'microlives / day', kind: 'local', detail: 'Monsoon rains scrub the valley down to 10–18 µg/m³ PM2.5—clean mountain air.', mitigation: 'Best air-quality window is June–November.' },
        { id: 'base-day', label: 'Baseline Adult Day (Age ~30)', value: 1.5, unit: 'mm / day', kind: 'baseline', detail: 'Background daily all-cause mortality risk for a healthy 30-year-old adult.', mitigation: 'Reference baseline.' },
        { id: 'base-flight', label: '1,000-Mile Commercial Flight', value: 1.0, unit: 'mm / flight', kind: 'baseline', detail: 'Standard Ronald Howard aviation calibration benchmark.', mitigation: 'Reference baseline.' },
        { id: 'base-scuba', label: '1 Recreational Scuba Dive', value: 5.0, unit: 'mm / dive', kind: 'baseline', detail: 'Standard PADI/DAN recreational open-water dive risk calibration.', mitigation: 'Reference baseline.' },
        { id: 'base-skydive', label: '1 Tandem/Sport Skydive', value: 8.0, unit: 'mm / jump', kind: 'baseline', detail: 'USPA calibrated fatality rate (~1 in 125,000 jumps).', mitigation: 'Reference baseline.' }
      ],
      sources: 'WHO Global Status Report on Road Safety (2023), PCD/IQAir Chiang Mai basin monitors, Howard (1980) Micromorts, Spiegelhalter (2012) Microlives.'
    }
  },

  'bali': {
    tagline: 'Island Villa & Surf Ecosystem',
    subtitle: 'Canggu beach clubs, Ubud jungle studios, and Bukit limestone cliffs',
    accent: '#10b981',
    messengerDefault: 'WhatsApp',
    pois: [
      { id: 'outpost-canggu', name: 'Outpost Canggu', category: 'coworking', lat: -8.6592, lng: 115.1386, note: 'Berawa coworking & coliving hub' },
      { id: 'tropical-nomad', name: 'Tropical Nomad', category: 'coworking', lat: -8.6525, lng: 115.1342, note: 'Iconic Canggu shortcut coworking hub' },
      { id: 'bwork-bali', name: 'BWork Bali', category: 'coworking', lat: -8.6562, lng: 115.1408, note: 'Large rooftop-pool coworking in Berawa' },
      { id: 'outpost-ubud', name: 'Outpost Ubud', category: 'coworking', lat: -8.5210, lng: 115.2615, note: 'Nyuh Kuning garden coworking in Ubud' },
      { id: 'batu-bolong-beach', name: 'Batu Bolong Beach', category: 'beach', lat: -8.6594, lng: 115.1301, note: 'Longboard waves & sunset warungs' },
      { id: 'echo-beach', name: 'Echo Beach', category: 'beach', lat: -8.6548, lng: 115.1251, note: 'Reef surf breaks & black-sand shore' },
      { id: 'berawa-beach', name: 'Berawa Beach', category: 'beach', lat: -8.6648, lng: 115.1388, note: 'Finns / Atlas strip & beachfront' },
      { id: 'bingin-beach', name: 'Bingin Beach (Uluwatu)', category: 'beach', lat: -8.8062, lng: 115.1128, note: 'Cliffside surf village in the Bukit' },
      { id: 'sanur-beach', name: 'Sanur Beach', category: 'beach', lat: -8.6935, lng: 115.2632, note: 'Calm reef-protected lagoon & bike path' },
      { id: 'body-factory', name: 'Body Factory Bali', category: 'gym', lat: -8.6548, lng: 115.1362, note: 'Premier fitness, sauna & ice-bath club' },
      { id: 'wrong-gym', name: 'Wrong Gym Pererenan', category: 'gym', lat: -8.6455, lng: 115.1282, note: 'Modern strength & recovery facility' },
      { id: 'pepito-canggu', name: 'Pepito Market Canggu', category: 'market', lat: -8.6512, lng: 115.1368, note: 'Imported groceries & daily essentials' },
      { id: 'bintang-ubud', name: 'Bintang Supermarket Ubud', category: 'market', lat: -8.5008, lng: 115.2528, note: 'Central Ubud grocery anchor' },
      { id: 'bimc-kuta', name: 'BIMC Hospital Kuta', category: 'hospital', lat: -8.7224, lng: 115.1812, note: '24/7 international trauma & expat hospital' },
      { id: 'kenak-medika', name: 'Kenak Medika Ubud', category: 'hospital', lat: -8.5262, lng: 115.2665, note: '24/7 modern clinic in South Ubud' },
      { id: 'dps-airport', name: 'Ngurah Rai Airport (DPS)', category: 'airport', lat: -8.7482, lng: 115.1672, note: '35–60 min from Canggu/Uluwatu depending on traffic' }
    ],
    zones: [
      { id: 'canggu', name: 'Canggu & Berawa', lat: -8.6545, lng: 115.1375, radiusM: 1700, color: '#10b981', vibe: 'Surf, coworking & villas · busy scooter lanes', tags: ['Surf', 'Coworking', 'Villas'], matchKeys: ['canggu', 'batu bolong', 'berawa', 'echo beach', 'tibubeneng', 'nelayan', 'umalas'] },
      { id: 'pererenan', name: 'Pererenan & Seseh', lat: -8.6380, lng: 115.1200, radiusM: 1500, color: '#06b6d4', vibe: 'Boutique cafes · calmer north-of-Canggu coast', tags: ['Boutique', 'Quieter', 'New Villas'], matchKeys: ['pererenan', 'seseh', 'cemagi', 'kedungu', 'nyanyi', 'babakan'] },
      { id: 'seminyak', name: 'Seminyak & Kerobokan', lat: -8.6850, lng: 115.1635, radiusM: 1650, color: '#f59e0b', vibe: 'Established dining, shopping & walkable lanes', tags: ['Dining', 'Central', 'Established'], matchKeys: ['seminyak', 'petitenget', 'kerobokan', 'legian', 'oberoi'] },
      { id: 'ubud', name: 'Ubud & Sayan', lat: -8.5095, lng: 115.2600, radiusM: 2400, color: '#8b5cf6', vibe: 'Rice terraces, yoga & jungle compounds', tags: ['Jungle', 'Wellness', 'Quiet'], matchKeys: ['ubud', 'penestanan', 'sayan', 'nyuh kuning', 'pengosekan', 'mas ubud', 'tegallalang'] },
      { id: 'uluwatu', name: 'Uluwatu / Bingin', lat: -8.8125, lng: 115.1220, radiusM: 2500, color: '#ec4899', vibe: 'Limestone cliffs, world-class surf & sunsets', tags: ['Cliffs', 'World Surf', 'Dry Climate'], matchKeys: ['uluwatu', 'bingin', 'pecatu', 'ungasan', 'balangan', 'padang padang', 'bukit', 'jimbaran'] },
      { id: 'sanur', name: 'Sanur & Denpasar', lat: -8.6880, lng: 115.2480, radiusM: 2200, color: '#3b82f6', vibe: 'Calm beach promenade · family-friendly & easy traffic', tags: ['Calm Lagoon', 'Family', 'Long-Term'], matchKeys: ['sanur', 'renon', 'denpasar', 'sindhu'] }
    ],
    densityNodes: [
      { lat: -8.6536, lng: 115.1333, popWeight: 0.72, expatWeight: 1.00, label: 'Batu Bolong / Canggu' },
      { lat: -8.6585, lng: 115.1415, popWeight: 0.70, expatWeight: 0.95, label: 'Berawa / Umalas' },
      { lat: -8.6852, lng: 115.1585, popWeight: 0.85, expatWeight: 0.82, label: 'Seminyak' },
      { lat: -8.6705, lng: 115.2126, popWeight: 1.00, expatWeight: 0.25, label: 'Denpasar Metro Core' },
      { lat: -8.5069, lng: 115.2625, popWeight: 0.58, expatWeight: 0.85, label: 'Ubud Cultural Hub' },
      { lat: -8.8115, lng: 115.1155, popWeight: 0.35, expatWeight: 0.78, label: 'Uluwatu / Bingin' },
      { lat: -8.6935, lng: 115.2585, popWeight: 0.65, expatWeight: 0.60, label: 'Sanur Coast' }
    ],
    history: [
      {
        year: '1343–1908',
        era: 'Majapahit Kingdoms & Subak',
        title: 'Water Temples & Communal Rice Terraces',
        summary: 'Balinese Hindu culture and the UNESCO-listed Subak irrigation cooperative organized villages into tight-knit banjars built around temples and terraced rice fields.',
        neighborhoodImpact: 'Explains the narrow gang (alley) layouts and sacred compound walls still shaping Ubud and Canggu villa plots.'
      },
      {
        year: '1920s–1930s',
        era: 'Artists’ & Surfers’ Discovery',
        title: 'Ubud Painters Guild & Kuta Coast',
        summary: 'Expat painters Walter Spies and Rudolf Bonnet helped spark Ubud’s artistic renaissance, while early travelers found empty surf along Kuta.',
        neighborhoodImpact: 'Established Ubud’s enduring reputation as a creative, wellness, and handicraft sanctuary.'
      },
      {
        year: '1970s–1990s',
        era: 'Nusa Dua & Seminyak Resort Era',
        title: 'Airport Runway & Boutique Villa Shift',
        summary: 'Jet travel through Ngurah Rai Airport launched southern resort zones in Sanur and Nusa Dua, followed by Seminyak’s boutique private-pool villa boom.',
        neighborhoodImpact: 'Created Bali’s unique private-pool villa rental model with daily housekeeping included.'
      },
      {
        year: '2014–2019',
        era: 'Canggu & Pererenan Wave',
        title: 'From Rice Paddies to Nomad Coast',
        summary: 'Surfers and remote founders spilled north from Seminyak across the Berawa shortcut, building beach clubs, specialty cafes, and coworking villas.',
        neighborhoodImpact: 'Canggu’s rapid conversion of narrow agricultural lanes explains why bike times depend heavily on crossing the Canggu Shortcut.'
      },
      {
        year: '2022–2026',
        era: 'Pererenan, Seseh & Bukit Expansion',
        title: 'Northward & Cliffside Decentralization',
        summary: 'Traffic in central Canggu pushed new villa developments north into Pererenan/Seseh and south onto Uluwatu’s Bingin and Ungasan limestone cliffs.',
        neighborhoodImpact: 'Wider price and commute spread—making neighborhood choice and scooter vs. car trade-offs critical.'
      }
    ],
    macroStats: {
      population: 4400000,
      populationLabel: '4.40M island',
      densityPerKm2: 760,
      medianFiberMbps: 95,
      avgTempC: 27.4,
      bestMonths: 'May – Oct (dry trade winds)',
      rainyMonths: 'Nov – Mar (humid west monsoon)',
      costIndex1BrUsd: 680,
      monthlyClimate: [
        { m: 'Jan', tempC: 27, rainMm: 345, aqi: 24 },
        { m: 'Feb', tempC: 27, rainMm: 290, aqi: 24 },
        { m: 'Mar', tempC: 27, rainMm: 215, aqi: 26 },
        { m: 'Apr', tempC: 28, rainMm: 105, aqi: 28 },
        { m: 'May', tempC: 27, rainMm: 75, aqi: 30 },
        { m: 'Jun', tempC: 27, rainMm: 60, aqi: 32 },
        { m: 'Jul', tempC: 26, rainMm: 45, aqi: 31 },
        { m: 'Aug', tempC: 26, rainMm: 35, aqi: 32 },
        { m: 'Sep', tempC: 27, rainMm: 50, aqi: 33 },
        { m: 'Oct', tempC: 28, rainMm: 95, aqi: 34 },
        { m: 'Nov', tempC: 28, rainMm: 165, aqi: 30 },
        { m: 'Dec', tempC: 27, rainMm: 285, aqi: 26 }
      ]
    },
    micromorts: {
      summaryTier: 'Clean Air · Narrow Lanes & Surf',
      roadFatalityPer100k: 11.3,
      scooterPer10kmHelmet: 1.4,
      scooterPer10kmNoHelmet: 2.4,
      aqiAnnualPm25: 17,
      aqiPeakPm25: 28,
      peakSeasonLabel: 'Aug–Oct (dry dust)',
      aqiPeakMicrolivesDay: 0.7,
      oceanRiskNote: 'Powerful Indian Ocean reef breaks & shorebreak at Canggu/Uluwatu.',
      dengueRiskNote: 'Year-round endemic risk with peaks in Nov–Mar wet season.',
      factors: [
        { id: 'scooter-helmet', label: '10 km Scooter Ride (Helmet)', value: 1.4, unit: 'mm / 10km', kind: 'local', detail: 'National Indonesia WHO road mortality is lower (11.3/100k), but narrow Canggu shortcuts, dogs, and tourist congestion raise non-fatal crash rates ("Bali tattoo").', mitigation: 'Wear a full-face helmet, closed shoes, and avoid riding after dark or rain.' },
        { id: 'scooter-nohelmet', label: '10 km Scooter Ride (No Helmet)', value: 2.4, unit: 'mm / 10km', kind: 'local', detail: 'Riding shirtless/unhelmeted on uneven concrete gangs dramatically increases traumatic brain injury odds.', mitigation: 'Always wear a strapped helmet and carry an International Driving Permit.' },
        { id: 'pm25-peak', label: 'Peak-Season Air Quality (PM2.5)', value: 0.7, unit: 'microlives / day', kind: 'local', detail: 'Oceanic trade winds keep island PM2.5 low (14–28 µg/m³), though Denpasar arterial congestion is locally dusty.', mitigation: 'Coastal Canggu, Uluwatu, and hillside Ubud enjoy clean air.' },
        { id: 'ocean-reef', label: 'Reef Surf / Heavy Swell Session', value: 2.8, unit: 'mm / session', kind: 'local', detail: 'Uluwatu, Padang Padang, and Echo Beach pack heavy Indian Ocean swells over shallow coral reefs.', mitigation: 'Match breaks to skill level and respect rip currents on big-swell days.' },
        { id: 'base-day', label: 'Baseline Adult Day (Age ~30)', value: 1.5, unit: 'mm / day', kind: 'baseline', detail: 'Background daily all-cause mortality risk for a healthy 30-year-old adult.', mitigation: 'Reference baseline.' },
        { id: 'base-flight', label: '1,000-Mile Commercial Flight', value: 1.0, unit: 'mm / flight', kind: 'baseline', detail: 'Standard Ronald Howard aviation calibration benchmark.', mitigation: 'Reference baseline.' },
        { id: 'base-scuba', label: '1 Recreational Scuba Dive', value: 5.0, unit: 'mm / dive', kind: 'baseline', detail: 'Standard PADI/DAN recreational open-water dive risk calibration.', mitigation: 'Reference baseline.' },
        { id: 'base-skydive', label: '1 Tandem/Sport Skydive', value: 8.0, unit: 'mm / jump', kind: 'baseline', detail: 'USPA calibrated fatality rate (~1 in 125,000 jumps).', mitigation: 'Reference baseline.' }
      ],
      sources: 'WHO Global Status Report on Road Safety (2023), IQAir/BMKG Bali monitors, Howard (1980) Micromorts, Spiegelhalter (2012) Microlives.'
    }
  }
};
