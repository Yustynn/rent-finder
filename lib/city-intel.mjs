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
    },
    livingCosts: {
      summaryNote: 'Very high value coastal base: modern 1BRs near My Khe average $350–$550/mo, with cheap local food and fast fiber.',
      tiersUsd: { budget: 780, comfort: 1280, plus: 2100 },
      items: [
        { category: '1BR Apartment (Central/Beach)', monthlyUsd: 420, rangeUsd: '320–620', note: 'Furnished elevator studio/1BR in An Thuong or My An' },
        { category: 'Groceries & Local Markets', monthlyUsd: 170, rangeUsd: 130 + '–240', note: 'Bac My An market produce + Lotte Mart staples' },
        { category: 'Dining Out & Cafes', monthlyUsd: 240, rangeUsd: '150–380', note: 'Local pho/mi quang $2, specialty coffee $2.50, western dinner $9–14' },
        { category: 'Scooter Rental + Fuel / Grab', monthlyUsd: 75, rangeUsd: '55–110', note: '125cc scooter ~$55/mo + gas; Grab rides $1.50–3' },
        { category: 'Utilities & Fiber WiFi', monthlyUsd: 65, rangeUsd: '45–95', note: 'Electricity (~4k VND/kWh), water, fiber often included in rent' },
        { category: 'Gym & Coworking', monthlyUsd: 95, rangeUsd: '35–160', note: 'HD Fitness ~$25/mo; ACE Coworking ~$85–120/mo' },
        { category: 'SIM & Healthcare / Insurance', monthlyUsd: 70, rangeUsd: '45–120', note: 'Viettel 5G SIM ~$8/mo + travel/expat health coverage' }
      ],
      practical: [
        { label: 'Upfront Lease Costs', value: 'Usually 1 month deposit + 1 month rent; short-term 1–3m leases common.' },
        { label: 'Payments & Cash', value: 'QR bank transfer (VietQR) & cash dominate; cards accepted at cafes/malls.' },
        { label: 'Power & Internet', value: '220V Type A/C; 150–300 Mbps fiber standard in newer buildings.' },
        { label: 'Visa / Stay', value: '90-day e-visa (single or multi-entry) widely used; quick border runs to Laos/Thailand.' }
      ]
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
    },
    livingCosts: {
      summaryNote: 'One of Asia’s most affordable nomad hubs: great condos in Nimman/Santitham, $2 street food, and abundant cafes.',
      tiersUsd: { budget: 720, comfort: 1180, plus: 1950 },
      items: [
        { category: '1BR Condo (Nimman / Santitham)', monthlyUsd: 380, rangeUsd: '280–580', note: 'Pool + gym condo; 1-year leases ~20% cheaper than monthly' },
        { category: 'Groceries & Fresh Markets', monthlyUsd: 160, rangeUsd: '120–230', note: 'Rimping/Tops supermarkets + local markets' },
        { category: 'Dining Out & Specialty Coffee', monthlyUsd: 220, rangeUsd: '140–340', note: 'Khao soi $2, third-wave espresso $2.50, western meal $8–12' },
        { category: 'Scooter / Grab / Songthaew', monthlyUsd: 80, rangeUsd: '60–115', note: 'Scooter rental ~$75/mo + cheap gas; GrabCar $2–4 across town' },
        { category: 'Utilities (Gov vs Condo Rate)', monthlyUsd: 60, rangeUsd: '40–90', note: 'Gov electricity ~4.5 THB/unit vs condo markup 7–8 THB/unit' },
        { category: 'Gym & Coworking', monthlyUsd: 90, rangeUsd: '35–150', note: 'Condo gym free or GoGym ~$30/mo; Punspace/Yellow ~$95/mo' },
        { category: 'SIM & Healthcare / Insurance', monthlyUsd: 70, rangeUsd: '45–120', note: 'AIS/True 5G SIM ~$10/mo; world-class private hospitals (Bangkok Hospital)' }
      ],
      practical: [
        { label: 'Upfront Lease Costs', value: '1–2 months deposit + 1 month advance (2m deposit standard on 1-year leases).' },
        { label: 'Payments & Cash', value: 'PromptPay QR & cash everywhere; cards accepted in Nimman/malls.' },
        { label: 'Power & Internet', value: '220V Type A/B/C; 300–500 Mbps AIS/3BB fiber widely available.' },
        { label: 'Visa / Stay', value: '60-day visa exemption (+30d extension) or 5-year DTV (Destination Thailand Visa).' }
      ]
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
    },
    livingCosts: {
      summaryNote: 'Wide spread from $450/mo guesthouses to $2,500+/mo private-pool villas; cafes and coworking skew Western-priced in Canggu.',
      tiersUsd: { budget: 1050, comfort: 1750, plus: 3200 },
      items: [
        { category: '1BR Villa / Modern Guesthouse', monthlyUsd: 680, rangeUsd: '450–1,400', note: 'Often includes pool maintenance, WiFi & housekeeping' },
        { category: 'Groceries & Health Stores', monthlyUsd: 220, rangeUsd: '160–340', note: 'Pepito/Frestive imported goods cost more; local markets cheap' },
        { category: 'Dining Out & Cafes', monthlyUsd: 340, rangeUsd: '200–550', note: 'Warung meal $3, Canggu brunch/cafe $10–16' },
        { category: 'Scooter Rental + Fuel / Gojek', monthlyUsd: 95, rangeUsd: '70–140', note: 'NMAX/PCX ~$85–110/mo; Gojek/Grab widely available' },
        { category: 'Utilities & Electricity Tokens', monthlyUsd: 80, rangeUsd: '50–130', note: 'Prepaid PLN electricity tokens; WiFi usually bundled' },
        { category: 'Gym, Recovery & Coworking', monthlyUsd: 185, rangeUsd: '90–300', note: 'Body Factory/Wrong Gym ~$90–140/mo; Outpost/BWork ~$120–180/mo' },
        { category: 'SIM & Healthcare / Insurance', monthlyUsd: 85, rangeUsd: '55–140', note: 'Telkomsel eSIM ~$12/mo; strong trauma/expat insurance essential' }
      ],
      practical: [
        { label: 'Upfront Lease Costs', value: 'Monthly villas paid upfront (1 month); yearly leases often require full year upfront.' },
        { label: 'Payments & Cash', value: 'QRIS & cards widely accepted in Canggu/Ubud/Uluwatu; cash for small warungs.' },
        { label: 'Power & Internet', value: '230V Type C/F; 50–150 Mbps fiber (Biznet/GlobalXtreme) in main hubs.' },
        { label: 'Visa / Stay', value: '30-day VOA (+30d), 60-day C1/211A extendable up to 180d, or E33G Remote Worker KITAS.' }
      ]
    }
  },

  'osaka': {
    tagline: 'Kansai Food, Rail & Culture Metropolis',
    subtitle: 'Neon canals of Namba, Horie design lanes, Umeda towers, and 30-min trains to Kyoto & Kobe',
    accent: '#f43f5e',
    messengerDefault: 'LINE / WhatsApp',
    pois: [
      { id: 'wework-namba', name: 'WeWork Namba SkyO', category: 'coworking', lat: 34.6644, lng: 135.5011, note: 'High-rise coworking directly above Nankai Namba Station' },
      { id: 'the-deck-honmachi', name: 'The DECK (Sakaisuji-Honmachi)', category: 'coworking', lat: 34.6824, lng: 135.5067, note: 'Popular English-friendly community coworking & maker hub' },
      { id: 'billage-osaka', name: 'billage OSAKA (Honmachi)', category: 'coworking', lat: 34.6833, lng: 135.5005, note: 'Central startup & remote-work coworking in Chuo-ku' },
      { id: 'grand-front-knowledge', name: 'Knowledge Salon (Umeda)', category: 'coworking', lat: 34.7058, lng: 135.4945, note: 'Grand Front Osaka innovation & work lounge' },
      { id: 'namba-station', name: 'Namba Hub (Midosuji / Nankai)', category: 'transit', lat: 34.6669, lng: 135.5013, note: 'Direct 38-min Rapi:t express to KIX Airport & Minami core' },
      { id: 'osaka-umeda-station', name: 'Osaka / Umeda Station', category: 'transit', lat: 34.7025, lng: 135.4959, note: 'JR/Hankyu/Hanshin mega-hub: 29 min to Kyoto, 21 min to Kobe' },
      { id: 'shin-osaka-station', name: 'Shin-Osaka Shinkansen', category: 'transit', lat: 34.7335, lng: 135.5003, note: 'Bullet train hub: 2h25m to Tokyo, 14m to Kyoto' },
      { id: 'tennoji-station', name: 'Tennoji / Abeno Station', category: 'transit', lat: 34.6475, lng: 135.5133, note: 'JR Loop Line, Haruka airport express & Harukas 300 tower' },
      { id: 'kuromon-market', name: 'Kuromon Ichiba Market', category: 'market', lat: 34.6656, lng: 135.5066, note: 'Historic covered seafood, produce & street food arcade' },
      { id: 'tenjinbashi-shotengai', name: 'Tenjinbashisuji Shotengai', category: 'market', lat: 34.7048, lng: 135.5112, note: 'Japan’s longest covered shopping street (2.6 km) & cheap eats' },
      { id: 'life-supermarket-nishi', name: 'LIFE Central Square (Nishi-ku)', category: 'market', lat: 34.6775, lng: 135.4890, note: 'Large modern grocery supermarket popular with Horie/Nishi residents' },
      { id: 'anytime-shinsaibashi', name: 'Anytime Fitness Shinsaibashi', category: 'gym', lat: 34.6745, lng: 135.4978, note: '24/7 international gym chain with dense Osaka coverage' },
      { id: 'golds-gym-umeda', name: 'Gold’s Gym Umeda Osaka', category: 'gym', lat: 34.7032, lng: 135.5018, note: 'Full-scale strength & conditioning club in Kita-ku' },
      { id: 'osaka-city-general', name: 'Osaka City General Hospital', category: 'hospital', lat: 34.7082, lng: 135.5292, note: 'Major tertiary municipal hospital with multilingual support' },
      { id: 'kitano-hospital', name: 'Kitano Hospital (Kita-ku)', category: 'hospital', lat: 34.7041, lng: 135.5082, note: 'Central Umeda/Ogimachi general hospital' },
      { id: 'kix-airport', name: 'Kansai Intl Airport (KIX)', category: 'airport', lat: 34.4347, lng: 135.2441, note: '38 min Nankai Rapi:t to Namba · 45 min JR Haruka to Tennoji/Umeda' },
      { id: 'itm-airport', name: 'Osaka Itami Airport (ITM)', category: 'airport', lat: 34.7855, lng: 135.4382, note: '25 min limo bus to Umeda/Namba · domestic Japan hub' }
    ],
    zones: [
      { id: 'namba-minami', name: 'Namba / Naniwa-ku', lat: 34.6645, lng: 135.5010, radiusM: 950, color: '#f43f5e', vibe: '24/7 neon energy · Dotonbori food & airport express', tags: ['Nightlife', 'KIX Direct', 'Walkable'], matchKeys: ['namba', 'nanba', 'dotonbori', 'nippombashi', 'nipponbashi', 'daikokucho', 'sakuragawa', 'naniwa', 'kuromon', 'ebisucho'] },
      { id: 'horie-shinsaibashi', name: 'Horie / Shinsaibashi', lat: 34.6742, lng: 135.4972, radiusM: 900, color: '#ec4899', vibe: 'Boutique cafes, design shops & expat-favorite apartments', tags: ['Design Quarter', 'Cafes', 'Expat Hub'], matchKeys: ['horie', 'minamihorie', 'kitahorie', 'shinsaibashi', 'amemura', 'yotsubashi', 'nagahoribashi', 'minamisenba', 'nishi-ku'] },
      { id: 'honmachi-nakanoshima', name: 'Honmachi / Nakanoshima', lat: 34.6865, lng: 135.5015, radiusM: 1050, color: '#06b6d4', vibe: 'Riverfront parks, Utsubo greenery & quiet central towers', tags: ['Central', 'Utsubo Park', 'Quiet'], matchKeys: ['honmachi', 'utsubo', 'awaza', 'nakanoshima', 'kitahama', 'yodoyabashi', 'sakaisuji', 'tanimachi', 'temmabashi', 'chuo-ku'] },
      { id: 'umeda-kita', name: 'Umeda / Nakazakicho', lat: 34.7035, lng: 135.4995, radiusM: 1050, color: '#3b82f6', vibe: 'Skyscrapers, retro cafe alleys & Kansai rail nexus', tags: ['Rail Hub', 'Modern', 'Kyoto 29m'], matchKeys: ['umeda', 'kita-ku', 'nakazakicho', 'nakatsu', 'chayamachi', 'kitashinchi', 'osaka station'] },
      { id: 'fukushima-tenma', name: 'Fukushima & Tenma', lat: 34.7005, lng: 135.4990, radiusM: 1300, color: '#f59e0b', vibe: 'Gourmet izakaya alleys · local neighborhood charm & value', tags: ['Foodie', 'Local Vibe', 'Loop Line'], matchKeys: ['fukushima', 'noda', 'tamagawa', 'tenma', 'tenjinbashi', 'minamimorimachi', 'ogimachi', 'kyobashi', 'miyakojima'] },
      { id: 'tennoji-abeno', name: 'Tennoji / Abeno / South', lat: 34.6485, lng: 135.5120, radiusM: 1350, color: '#10b981', vibe: 'Spacious parks, great rent value & southern rail gateway', tags: ['Value', 'Parks', 'Sharehouses'], matchKeys: ['tennoji', 'abeno', 'shin-imamiya', 'tengachaya', 'nishinari', 'tsuruhashi', 'uehonmachi', 'teradacho', 'showacho', 'sumiyoshi', 'sakai'] }
    ],
    densityNodes: [
      { lat: 34.6669, lng: 135.5013, popWeight: 0.92, expatWeight: 0.95, label: 'Namba / Minami Core' },
      { lat: 34.6735, lng: 135.4955, popWeight: 0.80, expatWeight: 1.00, label: 'Horie / Shinsaibashi' },
      { lat: 34.7025, lng: 135.4959, popWeight: 1.00, expatWeight: 0.85, label: 'Umeda / Kita Metro Hub' },
      { lat: 34.6845, lng: 135.5010, popWeight: 0.84, expatWeight: 0.78, label: 'Honmachi / Utsubo' },
      { lat: 34.7055, lng: 135.5105, popWeight: 0.88, expatWeight: 0.65, label: 'Tenma / Nakazakicho' },
      { lat: 34.6962, lng: 135.4855, popWeight: 0.78, expatWeight: 0.62, label: 'Fukushima Dining Ward' },
      { lat: 34.6475, lng: 135.5133, popWeight: 0.85, expatWeight: 0.58, label: 'Tennoji / Abeno' }
    ],
    history: [
      {
        year: '645–794',
        era: 'Naniwa-kyō Imperial Capital',
        title: 'Japan’s First Planned Port Capital',
        summary: 'Before Kyoto and Tokyo, Naniwa (modern Osaka) served as Japan’s imperial capital and maritime gateway to mainland Asia, anchored by Naniwa Palace and Shitennoji Temple (founded 593).',
        neighborhoodImpact: 'The Uemachi Plateau around Tennoji, Tanimachi, and Osaka Castle still sits on higher, firmer ground than the reclaimed western bay.'
      },
      {
        year: '1583–1615',
        era: 'Toyotomi Hideyoshi’s Castle Town',
        title: 'Osaka Castle & Canal Merchant Grid',
        summary: 'Unifier Toyotomi Hideyoshi built Osaka Castle and invited merchants from Sakai, digging a lattice of canals (including Dotonbori and Higashi-Yokobori) to move timber, rice, and silk.',
        neighborhoodImpact: 'Created the enduring Kita (North) vs. Minami (South) geography and the bridge-named districts like Shinsaibashi, Yodoyabashi, and Nippombashi.'
      },
      {
        year: '1603–1868',
        era: 'Tenka no Daidokoro',
        title: '“The Nation’s Kitchen” & Rice Exchange',
        summary: 'During the Edo period, Osaka’s Dojima Rice Exchange invented the world’s first organized futures market while warehouses along Nakanoshima fed all of Japan.',
        neighborhoodImpact: 'Cemented Osaka’s famously warm, down-to-earth merchant culture and its obsession with kuidaore (“eat till you drop”) street food.'
      },
      {
        year: '1920s–1970',
        era: 'Greater Osaka & Expo ’70',
        title: 'Midosuji Boulevard, Subway & Modern Rail',
        summary: 'In 1933 Osaka opened the Midosuji Line—connecting Umeda, Honmachi, Shinsaibashi, Namba, and Tennoji—and later hosted Asia’s first World Expo in 1970.',
        neighborhoodImpact: 'Living anywhere near the red Midosuji Line puts nearly all of Osaka’s work, food, and Shinkansen hubs within a 10–15 minute single-seat ride.'
      },
      {
        year: '2015–2026',
        era: 'Global Kansai Hub & Expo 2025 Legacy',
        title: 'Umekita Park, Yumeshima & Remote-Work Boom',
        summary: 'A weak yen, direct KIX flights, the new Umekita green redevelopment at Osaka Station, and Expo 2025 infrastructure turned Osaka into Japan’s most livable, lower-cost alternative to Tokyo.',
        neighborhoodImpact: 'Surge in foreigner-friendly monthly mansions, modern sharehouses, and no-key-money furnished studios across Nishi-ku, Naniwa-ku, and Kita-ku.'
      }
    ],
    macroStats: {
      population: 2770000,
      populationLabel: '2.77M city (19M Kansai)',
      densityPerKm2: 12300,
      medianFiberMbps: 320,
      avgTempC: 17.1,
      bestMonths: 'Mar – May (sakura) & Oct – Nov (autumn)',
      rainyMonths: 'Jun – Jul (tsuyu) & Sep (typhoon season)',
      costIndex1BrUsd: 620,
      monthlyClimate: [
        { m: 'Jan', tempC: 6, rainMm: 47, aqi: 38 },
        { m: 'Feb', tempC: 7, rainMm: 61, aqi: 42 },
        { m: 'Mar', tempC: 10, rainMm: 105, aqi: 45 },
        { m: 'Apr', tempC: 16, rainMm: 104, aqi: 46 },
        { m: 'May', tempC: 20, rainMm: 146, aqi: 44 },
        { m: 'Jun', tempC: 24, rainMm: 185, aqi: 40 },
        { m: 'Jul', tempC: 28, rainMm: 174, aqi: 36 },
        { m: 'Aug', tempC: 29, rainMm: 113, aqi: 35 },
        { m: 'Sep', tempC: 25, rainMm: 152, aqi: 34 },
        { m: 'Oct', tempC: 19, rainMm: 136, aqi: 35 },
        { m: 'Nov', tempC: 14, rainMm: 73, aqi: 37 },
        { m: 'Dec', tempC: 8, rainMm: 52, aqi: 36 }
      ]
    },
    micromorts: {
      summaryTier: 'Ultra-Safe Roads & Crime · Clean Air',
      roadFatalityPer100k: 2.6,
      scooterPer10kmHelmet: 0.4,
      scooterPer10kmNoHelmet: 0.9,
      aqiAnnualPm25: 11,
      aqiPeakPm25: 20,
      peakSeasonLabel: 'Mar–May (mild spring dust)',
      aqiPeakMicrolivesDay: 0.4,
      oceanRiskNote: 'Rail & walking city; primary natural hazards are summer heatwaves (Jul–Aug), Sep typhoons, and seismic preparedness.',
      dengueRiskNote: 'No endemic dengue; extremely low infectious disease and street-crime risk.',
      factors: [
        { id: 'rail-commute', label: 'Daily Metro / JR Rail Commute', value: 0.05, unit: 'mm / 100km', kind: 'local', detail: 'Japan’s urban rail and Shinkansen network is among the safest transport systems on Earth—virtually zero passenger fatalities.', mitigation: 'Rely on ICOCA/Suica rail + walking instead of motorbikes.' },
        { id: 'scooter-helmet', label: '10 km Scooter / E-Bike Ride (Helmet)', value: 0.4, unit: 'mm / 10km', kind: 'local', detail: 'Japan’s WHO road mortality is just 2.6/100k (~6–10x safer than SEA hubs) thanks to strict traffic enforcement and low urban speeds.', mitigation: 'Use bike lanes, lights at night, and carry mandatory bicycle liability insurance in Osaka Prefecture.' },
        { id: 'pm25-peak', label: 'Peak-Season Air Quality (PM2.5)', value: 0.4, unit: 'microlives / day', kind: 'local', detail: 'Annual PM2.5 averages ~10–12 µg/m³ (WHO clean tier), with only brief spring kosa dust / cedar pollen episodes.', mitigation: 'Wear a mask during Mar–Apr sugi pollen season if allergy-prone.' },
        { id: 'summer-heat', label: 'Peak Aug Heatwave Exposure', value: 0.6, unit: 'mm / hot week', kind: 'local', detail: 'July–August highs hit 35–37°C with high humidity; heatstroke accounts for more ER visits than traffic.', mitigation: 'Hydrate with Pocari Sweat/electrolytes, use underground Namba/Umeda walkways.' },
        { id: 'base-day', label: 'Baseline Adult Day (Age ~30)', value: 1.5, unit: 'mm / day', kind: 'baseline', detail: 'Background daily all-cause mortality risk for a healthy 30-year-old adult.', mitigation: 'Reference baseline.' },
        { id: 'base-flight', label: '1,000-Mile Commercial Flight', value: 1.0, unit: 'mm / flight', kind: 'baseline', detail: 'Standard Ronald Howard aviation calibration benchmark.', mitigation: 'Reference baseline.' },
        { id: 'base-scuba', label: '1 Recreational Scuba Dive', value: 5.0, unit: 'mm / dive', kind: 'baseline', detail: 'Standard PADI/DAN recreational open-water dive risk calibration.', mitigation: 'Reference baseline.' },
        { id: 'base-skydive', label: '1 Tandem/Sport Skydive', value: 8.0, unit: 'mm / jump', kind: 'baseline', detail: 'USPA calibrated fatality rate (~1 in 125,000 jumps).', mitigation: 'Reference baseline.' }
      ],
      sources: 'WHO Global Status Report on Road Safety (2023), Japan Ministry of the Environment PM2.5 stations, JMA Osaka climate normals, Howard (1980) Micromorts, Spiegelhalter (2012) Microlives.'
    },
    livingCosts: {
      summaryNote: 'Remarkably affordable for a G7 mega-city: ~30–40% cheaper rent than Tokyo, $6–9 everyday meals, and world-class transit.',
      tiersUsd: { budget: 1150, comfort: 1850, plus: 3100 },
      items: [
        { category: '1K / 1LDK Apartment (Central)', monthlyUsd: 620, rangeUsd: '430–980', note: '¥65k–¥145k/mo; sharehouses ¥45k–¥68k, furnished monthly mansions ¥95k–¥160k' },
        { category: 'Groceries (LIFE / Tamade / Gyomu)', monthlyUsd: 260, rangeUsd: '190–360', note: 'Supermarket bentos ¥400–600; Gyomu Super & Tamade are ultra-budget' },
        { category: 'Dining Out & Cafes', monthlyUsd: 320, rangeUsd: '200–520', note: 'Ramen/udon/teishoku ¥800–1,200 ($5–8), specialty coffee ¥550, izakaya ¥3,000' },
        { category: 'Metro / JR Transit (ICOCA)', monthlyUsd: 85, rangeUsd: '55–130', note: 'Base subway fare ¥190–290; commuter pass or bicycle saves even more' },
        { category: 'Utilities (Elec, Gas, Water) + Fiber', monthlyUsd: 115, rangeUsd: '85–165', note: '¥12k–¥20k utilities (higher in peak Jul–Aug A/C & Jan–Feb heat) + ¥4.5k 1Gbps fiber' },
        { category: 'Gym & Coworking', monthlyUsd: 110, rangeUsd: '45–210', note: 'Anytime/ChocoZAP ¥3k–¥8k/mo; coworking drop-in ¥1.5k or monthly ¥15k–¥35k' },
        { category: 'SIM & Health Insurance (NHI)', monthlyUsd: 95, rangeUsd: '45–190', note: 'eSIM/MVNO (IIJmio/Rakuten) ¥1.5k–¥3.3k/mo; National Health Insurance covers 70% of care' }
      ],
      practical: [
        { label: 'Upfront Lease Costs', value: 'Standard 2-yr leases often charge 2.5–4x monthly rent upfront (deposit/shikikin, key money/reikin, guarantor & agency fee). Sharehouses & monthly mansions usually need only ¥30k–¥50k move-in.' },
        { label: 'Payments & IC Cards', value: 'ICOCA (add to Apple Wallet!) works on all trains, buses, konbini & vending machines; cards widely accepted, keep ¥10k cash for ramen/local shops.' },
        { label: 'Power & Internet', value: '100V / 60Hz (western Japan) Type A plugs; 1–10 Gbps fiber (NURO / Hikari) is cheap and rock-solid.' },
        { label: 'Visa / Stay', value: '90-day tourist waiver for many passports; 6-month Japan Digital Nomad Visa (¥10M+ income req) or Working Holiday / Student / Engineer visas.' }
      ]
    }
  }
};
