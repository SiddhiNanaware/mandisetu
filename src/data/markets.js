// Sample market price records & distance matrix for MANDISETU frontend prototype.
// IMPORTANT: All figures below are clearly tagged DEMO DATA for prototyping only.
// Future phase will ingest verified Agmarknet / e-NAM datasets via Flask + Supabase.

export const MARKETS = [
  { id: 'pune-gultekdi', name: 'Pune (Gultekdi APMC)', district: 'Pune', state: 'Maharashtra', distanceFromPuneKm: 12, transportRatePerKmPerQtl: 0.85, mandiFeePct: 1.0, reliabilityNote: 'High daily arrival liquidity; active interstate buyers.' },
  { id: 'lasalgaon', name: 'Lasalgaon APMC', district: 'Nashik', state: 'Maharashtra', distanceFromPuneKm: 208, transportRatePerKmPerQtl: 0.72, mandiFeePct: 0.85, reliabilityNote: 'Asia’s major onion hub; strict grading at auction.' },
  { id: 'pimpalgaon', name: 'Pimpalgaon Baswant APMC', district: 'Nashik', state: 'Maharashtra', distanceFromPuneKm: 226, transportRatePerKmPerQtl: 0.72, mandiFeePct: 0.85, reliabilityNote: 'Strong export demand for Grade A onion & grapes.' },
  { id: 'vashi-apmc', name: 'Mumbai (Vashi APMC)', district: 'Thane', state: 'Maharashtra', distanceFromPuneKm: 148, transportRatePerKmPerQtl: 0.78, mandiFeePct: 1.0, reliabilityNote: 'Metro wholesale demand; higher toll & unloading charges.' },
  { id: 'solapur-apmc', name: 'Solapur APMC', district: 'Solapur', state: 'Maharashtra', distanceFromPuneKm: 252, transportRatePerKmPerQtl: 0.7, mandiFeePct: 0.9, reliabilityNote: 'Key pomegranate & onion trading center.' },
  { id: 'latur-apmc', name: 'Latur APMC', district: 'Latur', state: 'Maharashtra', distanceFromPuneKm: 332, transportRatePerKmPerQtl: 0.68, mandiFeePct: 0.8, reliabilityNote: 'Leading soybean & pulses terminal market.' },
  { id: 'nagpur-apmc', name: 'Nagpur (Kalamna APMC)', district: 'Nagpur', state: 'Maharashtra', distanceFromPuneKm: 710, transportRatePerKmPerQtl: 0.65, mandiFeePct: 1.0, reliabilityNote: 'Central India cotton & soybean trading hub.' },
  { id: 'indore-apmc', name: 'Indore (Devi Ahilya APMC)', district: 'Indore', state: 'Madhya Pradesh', distanceFromPuneKm: 590, transportRatePerKmPerQtl: 0.66, mandiFeePct: 1.0, reliabilityNote: 'Major wheat, soybean, and potato market.' },
  { id: 'azadpur-delhi', name: 'Delhi (Azadpur Mandi)', district: 'North Delhi', state: 'Delhi', distanceFromPuneKm: 1410, transportRatePerKmPerQtl: 0.62, mandiFeePct: 1.0, reliabilityNote: 'National terminal market; suitable mainly for FPO bulk truckloads.' },
  { id: 'kolhapur-apmc', name: 'Kolhapur (Shahu APMC)', district: 'Kolhapur', state: 'Maharashtra', distanceFromPuneKm: 235, transportRatePerKmPerQtl: 0.74, mandiFeePct: 0.85, reliabilityNote: 'Strong jaggery, rice, and vegetable arrivals.' },
];

export const MARKET_PRICES = [
  // Onion
  { id: 'mp-1', commodityId: 'onion', variety: 'Red Nashik', grade: 'Grade A (Export)', marketId: 'pune-gultekdi', minPrice: 2150, maxPrice: 2680, modalPrice: 2450, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 420, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 92 },
  { id: 'mp-2', commodityId: 'onion', variety: 'Red Nashik', grade: 'Grade A (Export)', marketId: 'lasalgaon', minPrice: 2300, maxPrice: 2890, modalPrice: 2640, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 1180, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 96 },
  { id: 'mp-3', commodityId: 'onion', variety: 'Garwa', grade: 'FAQ (Fair Average)', marketId: 'vashi-apmc', minPrice: 2380, maxPrice: 2940, modalPrice: 2710, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 690, dataStatus: 'DEMO DATA', source: 'Demo e-NAM Sample Feed', completeness: 90 },
  { id: 'mp-4', commodityId: 'onion', variety: 'Red Nashik', grade: 'FAQ (Fair Average)', marketId: 'pimpalgaon', minPrice: 2240, maxPrice: 2790, modalPrice: 2560, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 910, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 94 },
  { id: 'mp-5', commodityId: 'onion', variety: 'Rangda', grade: 'Medium', marketId: 'solapur-apmc', minPrice: 1890, maxPrice: 2410, modalPrice: 2190, unit: 'quintal', date: '2026-12-08', arrivalTonnes: 510, dataStatus: 'DEMO DATA', source: 'Demo Mandi Board Sample', completeness: 85 },

  // Tomato
  { id: 'mp-6', commodityId: 'tomato', variety: 'Hybrid Vaishali', grade: 'Grade A (Firm Red)', marketId: 'pune-gultekdi', minPrice: 1650, maxPrice: 2250, modalPrice: 1980, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 310, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 91 },
  { id: 'mp-7', commodityId: 'tomato', variety: 'Abhinav', grade: 'Grade A (Firm Red)', marketId: 'vashi-apmc', minPrice: 1920, maxPrice: 2580, modalPrice: 2290, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 480, dataStatus: 'DEMO DATA', source: 'Demo e-NAM Sample Feed', completeness: 89 },
  { id: 'mp-8', commodityId: 'tomato', variety: 'Desi', grade: 'FAQ (Fair Average)', marketId: 'pimpalgaon', minPrice: 1520, maxPrice: 2050, modalPrice: 1840, unit: 'quintal', date: '2026-12-08', arrivalTonnes: 540, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 88 },

  // Potato
  { id: 'mp-9', commodityId: 'potato', variety: 'Kufri Jyoti', grade: 'Grade A (Large)', marketId: 'pune-gultekdi', minPrice: 1750, maxPrice: 2180, modalPrice: 1960, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 390, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 93 },
  { id: 'mp-10', commodityId: 'potato', variety: 'Indore Special', grade: 'Grade A (Large)', marketId: 'indore-apmc', minPrice: 1620, maxPrice: 2080, modalPrice: 1890, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 840, dataStatus: 'DEMO DATA', source: 'Demo e-NAM Sample Feed', completeness: 95 },
  { id: 'mp-11', commodityId: 'potato', variety: 'Kufri Pukhraj', grade: 'FAQ (Fair Average)', marketId: 'vashi-apmc', minPrice: 1880, maxPrice: 2350, modalPrice: 2140, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 520, dataStatus: 'DEMO DATA', source: 'Demo Mandi Board Sample', completeness: 90 },

  // Soybean
  { id: 'mp-12', commodityId: 'soybean', variety: 'JS-335', grade: 'Grade A (Low Moisture <12%)', marketId: 'latur-apmc', minPrice: 4480, maxPrice: 4920, modalPrice: 4740, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 1450, dataStatus: 'DEMO DATA', source: 'Demo e-NAM Sample Feed', completeness: 97 },
  { id: 'mp-13', commodityId: 'soybean', variety: 'KDS-726 (Phule Sangam)', grade: 'Grade A (Low Moisture <12%)', marketId: 'indore-apmc', minPrice: 4520, maxPrice: 4980, modalPrice: 4790, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 1620, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 94 },
  { id: 'mp-14', commodityId: 'soybean', variety: 'MAUS-158', grade: 'FAQ (Fair Average)', marketId: 'nagpur-apmc', minPrice: 4320, maxPrice: 4760, modalPrice: 4590, unit: 'quintal', date: '2026-12-08', arrivalTonnes: 890, dataStatus: 'DEMO DATA', source: 'Demo Mandi Board Sample', completeness: 88 },

  // Wheat
  { id: 'mp-15', commodityId: 'wheat', variety: 'Lokwan', grade: 'Grade A (Bold)', marketId: 'pune-gultekdi', minPrice: 2680, maxPrice: 3150, modalPrice: 2940, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 280, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 91 },
  { id: 'mp-16', commodityId: 'wheat', variety: 'Sharbati', grade: 'Grade A (Bold)', marketId: 'indore-apmc', minPrice: 2890, maxPrice: 3480, modalPrice: 3210, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 1120, dataStatus: 'DEMO DATA', source: 'Demo e-NAM Sample Feed', completeness: 95 },
  { id: 'mp-17', commodityId: 'wheat', variety: 'HD-2189', grade: 'FAQ (Fair Average)', marketId: 'latur-apmc', minPrice: 2540, maxPrice: 2920, modalPrice: 2760, unit: 'quintal', date: '2026-12-08', arrivalTonnes: 340, dataStatus: 'DEMO DATA', source: 'Demo Mandi Board Sample', completeness: 87 },

  // Rice
  { id: 'mp-18', commodityId: 'rice', variety: 'Indrayani', grade: 'Grade A (Sorted)', marketId: 'pune-gultekdi', minPrice: 4100, maxPrice: 4850, modalPrice: 4520, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 210, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 90 },
  { id: 'mp-19', commodityId: 'rice', variety: 'Kolam', grade: 'FAQ (Fair Average)', marketId: 'kolhapur-apmc', minPrice: 3780, maxPrice: 4320, modalPrice: 4080, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 330, dataStatus: 'DEMO DATA', source: 'Demo Mandi Board Sample', completeness: 88 },
  { id: 'mp-20', commodityId: 'rice', variety: 'Basmati 1121', grade: 'Grade A (Sorted)', marketId: 'azadpur-delhi', minPrice: 5400, maxPrice: 6450, modalPrice: 5980, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 760, dataStatus: 'DEMO DATA', source: 'Demo e-NAM Sample Feed', completeness: 92 },

  // Cotton
  { id: 'mp-21', commodityId: 'cotton', variety: 'Long Staple Bt', grade: 'Grade A (Clean White)', marketId: 'nagpur-apmc', minPrice: 7100, maxPrice: 7680, modalPrice: 7420, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 980, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 94 },
  { id: 'mp-22', commodityId: 'cotton', variety: 'H-4 Medium', grade: 'FAQ (Fair Average)', marketId: 'latur-apmc', minPrice: 6850, maxPrice: 7340, modalPrice: 7120, unit: 'quintal', date: '2026-12-08', arrivalTonnes: 490, dataStatus: 'DEMO DATA', source: 'Demo Mandi Board Sample', completeness: 86 },

  // Maize
  { id: 'mp-23', commodityId: 'maize', variety: 'Yellow Hybrid', grade: 'Grade A (<13% Moisture)', marketId: 'solapur-apmc', minPrice: 2050, maxPrice: 2380, modalPrice: 2240, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 410, dataStatus: 'DEMO DATA', source: 'Demo e-NAM Sample Feed', completeness: 90 },
  { id: 'mp-24', commodityId: 'maize', variety: 'Yellow Hybrid', grade: 'FAQ (Fair Average)', marketId: 'lasalgaon', minPrice: 2010, maxPrice: 2310, modalPrice: 2180, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 375, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 89 },

  // Grapes
  { id: 'mp-25', commodityId: 'grapes', variety: 'Thompson Seedless', grade: 'Grade A (Export)', marketId: 'pimpalgaon', minPrice: 5200, maxPrice: 7100, modalPrice: 6250, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 195, dataStatus: 'DEMO DATA', source: 'Demo Horticulture Board', completeness: 91 },
  { id: 'mp-26', commodityId: 'grapes', variety: 'Sonaka', grade: 'FAQ (Domestic Table)', marketId: 'vashi-apmc', minPrice: 4600, maxPrice: 6200, modalPrice: 5450, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 240, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 87 },

  // Pomegranate
  { id: 'mp-27', commodityId: 'pomegranate', variety: 'Bhagwa', grade: 'Grade A (250g+ Glossy)', marketId: 'solapur-apmc', minPrice: 6800, maxPrice: 9400, modalPrice: 8250, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 270, dataStatus: 'DEMO DATA', source: 'Demo Horticulture Board', completeness: 93 },
  { id: 'mp-28', commodityId: 'pomegranate', variety: 'Bhagwa', grade: 'Grade A (250g+ Glossy)', marketId: 'pune-gultekdi', minPrice: 6500, maxPrice: 8950, modalPrice: 7900, unit: 'quintal', date: '2026-12-09', arrivalTonnes: 165, dataStatus: 'DEMO DATA', source: 'Demo Agmarknet Snapshot', completeness: 90 },
];

// 14-day sample price trend curves per commodity (DEMO DATA)
export const PRICE_TRENDS = {
  onion: [
    { day: '26 Nov', pune: 2210, lasalgaon: 2340, vashi: 2420 },
    { day: '28 Nov', pune: 2240, lasalgaon: 2390, vashi: 2460 },
    { day: '30 Nov', pune: 2290, lasalgaon: 2440, vashi: 2510 },
    { day: '02 Dec', pune: 2320, lasalgaon: 2490, vashi: 2550 },
    { day: '04 Dec', pune: 2360, lasalgaon: 2550, vashi: 2610 },
    { day: '06 Dec', pune: 2410, lasalgaon: 2590, vashi: 2660 },
    { day: '09 Dec', pune: 2450, lasalgaon: 2640, vashi: 2710 },
  ],
  tomato: [
    { day: '26 Nov', pune: 2150, lasalgaon: 2040, vashi: 2410 },
    { day: '28 Nov', pune: 2090, lasalgaon: 1990, vashi: 2360 },
    { day: '30 Nov', pune: 2040, lasalgaon: 1950, vashi: 2310 },
    { day: '02 Dec', pune: 1990, lasalgaon: 1910, vashi: 2280 },
    { day: '04 Dec', pune: 1940, lasalgaon: 1870, vashi: 2240 },
    { day: '06 Dec', pune: 1960, lasalgaon: 1850, vashi: 2260 },
    { day: '09 Dec', pune: 1980, lasalgaon: 1840, vashi: 2290 },
  ],
  soybean: [
    { day: '26 Nov', pune: 4520, lasalgaon: 4580, vashi: 4610 },
    { day: '28 Nov', pune: 4540, lasalgaon: 4600, vashi: 4640 },
    { day: '30 Nov', pune: 4570, lasalgaon: 4630, vashi: 4680 },
    { day: '02 Dec', pune: 4600, lasalgaon: 4670, vashi: 4710 },
    { day: '04 Dec', pune: 4640, lasalgaon: 4700, vashi: 4730 },
    { day: '06 Dec', pune: 4690, lasalgaon: 4720, vashi: 4760 },
    { day: '09 Dec', pune: 4710, lasalgaon: 4740, vashi: 4790 },
  ],
  pomegranate: [
    { day: '26 Nov', pune: 7650, lasalgaon: 7800, vashi: 7950 },
    { day: '28 Nov', pune: 7700, lasalgaon: 7880, vashi: 8010 },
    { day: '30 Nov', pune: 7740, lasalgaon: 7960, vashi: 8060 },
    { day: '02 Dec', pune: 7790, lasalgaon: 8050, vashi: 8120 },
    { day: '04 Dec', pune: 7840, lasalgaon: 8140, vashi: 8170 },
    { day: '06 Dec', pune: 7870, lasalgaon: 8190, vashi: 8210 },
    { day: '09 Dec', pune: 7900, lasalgaon: 8250, vashi: 8290 },
  ],
};
