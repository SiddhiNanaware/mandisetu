// Deterministic agricultural market & net realization calculations.
// CRITICAL: All financial and numerical calculations live in application logic,
// never delegated to or invented by generative AI.

import { COMMODITIES } from '../data/commodities';
import { MARKETS } from '../data/markets';

export const PICKUP_HUBS = [
  { id: 'pune-rural', name: 'Junnar / Narayangaon (Pune)', distanceModifiers: { 'pune-gultekdi': 72, lasalgaon: 145, pimpalgaon: 162, 'vashi-apmc': 168, 'solapur-apmc': 280, 'latur-apmc': 360, 'nagpur-apmc': 720, 'indore-apmc': 560, 'azadpur-delhi': 1380, 'kolhapur-apmc': 295 } },
  { id: 'baramati', name: 'Baramati / Indapur (Pune)', distanceModifiers: { 'pune-gultekdi': 105, lasalgaon: 265, pimpalgaon: 282, 'vashi-apmc': 245, 'solapur-apmc': 160, 'latur-apmc': 250, 'nagpur-apmc': 670, 'indore-apmc': 640, 'azadpur-delhi': 1460, 'kolhapur-apmc': 225 } },
  { id: 'nashik-rural', name: 'Niphad / Sinnar (Nashik)', distanceModifiers: { 'pune-gultekdi': 195, lasalgaon: 32, pimpalgaon: 28, 'vashi-apmc': 185, 'solapur-apmc': 365, 'latur-apmc': 410, 'nagpur-apmc': 655, 'indore-apmc': 420, 'azadpur-delhi': 1230, 'kolhapur-apmc': 415 } },
  { id: 'latur-rural', name: 'Ausa / Nilanga (Latur)', distanceModifiers: { 'pune-gultekdi': 332, lasalgaon: 415, pimpalgaon: 430, 'vashi-apmc': 470, 'solapur-apmc': 135, 'latur-apmc': 24, 'nagpur-apmc': 475, 'indore-apmc': 690, 'azadpur-delhi': 1480, 'kolhapur-apmc': 360 } },
  { id: 'sangola', name: 'Sangola / Pandharpur (Solapur)', distanceModifiers: { 'pune-gultekdi': 220, lasalgaon: 390, pimpalgaon: 405, 'vashi-apmc': 350, 'solapur-apmc': 85, 'latur-apmc': 205, 'nagpur-apmc': 640, 'indore-apmc': 760, 'azadpur-delhi': 1540, 'kolhapur-apmc': 175 } },
];

export function getDistanceKm(pickupHubId, marketId) {
  const hub = PICKUP_HUBS.find((h) => h.id === pickupHubId);
  if (hub && hub.distanceModifiers[marketId] !== undefined) {
    return hub.distanceModifiers[marketId];
  }
  const market = MARKETS.find((m) => m.id === marketId);
  return market ? market.distanceFromPuneKm : 150;
}

export function calculateNetRealization({
  commodityId,
  marketId,
  modalPricePerQtl,
  quantityQtl,
  grade = 'Grade A',
  pickupHubId = 'pune-rural',
  customDistanceKm = null,
}) {
  const commodity = COMMODITIES.find((c) => c.id === commodityId) || COMMODITIES[0];
  const market = MARKETS.find((m) => m.id === marketId) || MARKETS[0];
  const qty = Math.max(0, Number(quantityQtl) || 0);
  const price = Math.max(0, Number(modalPricePerQtl) || 0);

  // Apply transparent grade adjustment factor only if comparing generic modal price
  const distanceKm =
    customDistanceKm !== null && customDistanceKm !== '' && Number(customDistanceKm) > 0
      ? Number(customDistanceKm)
      : getDistanceKm(pickupHubId, market.id);

  // Small-load freight efficiency factor: loads below 15 qtl incur higher per-qtl shared tempo cost
  const loadEfficiencyFactor = qty < 10 ? 1.35 : qty < 25 ? 1.15 : qty >= 80 ? 0.88 : 1.0;

  const grossValue = Math.round(price * qty);
  const transportCost = Math.round(
    distanceKm * market.transportRatePerKmPerQtl * qty * loadEfficiencyFactor
  );
  const handlingCost = Math.round(commodity.baseHandlingPerQuintal * qty);
  const mandiFeeAndWeighing = Math.round(
    grossValue * (market.mandiFeePct / 100) + commodity.baseOtherPerQuintal * qty
  );
  const totalExpenses = transportCost + handlingCost + mandiFeeAndWeighing;
  const netRealization = grossValue - totalExpenses;
  const netPerQtl = qty > 0 ? Math.round(netRealization / qty) : 0;

  return {
    marketId: market.id,
    marketName: market.name,
    district: market.district,
    state: market.state,
    distanceKm,
    loadEfficiencyFactor,
    modalPricePerQtl: price,
    quantityQtl: qty,
    grade,
    grossValue,
    transportCost,
    handlingCost,
    otherCosts: mandiFeeAndWeighing,
    totalExpenses,
    netRealization,
    netPerQtl,
    assumptions: [
      `Distance estimated at ${distanceKm} km (Demo road estimate)`,
      `Transport rate ₹${market.transportRatePerKmPerQtl}/km/qtl × ${loadEfficiencyFactor}x load factor`,
      `Handling (loading/unloading/bagging) at ₹${commodity.baseHandlingPerQuintal}/qtl`,
      `Mandi fee (${market.mandiFeePct}%) + weighing/hammali ₹${commodity.baseOtherPerQuintal}/qtl`,
    ],
  };
}

export function calculateReadinessScore({
  quantityQtl = 20,
  hasClearGrade = true,
  matchingBuyersCount = 2,
  arrivalTonnes = 450,
  nearestDistanceKm = 75,
}) {
  const qty = Number(quantityQtl) || 0;

  // 1. Quantity Sufficiency (0-25)
  const quantityScore = qty >= 50 ? 25 : qty >= 20 ? 20 : qty >= 10 ? 14 : qty > 0 ? 8 : 0;

  // 2. Grade Clarity (0-20)
  const gradeScore = hasClearGrade ? 20 : 10;

  // 3. Market Demand & Liquidity (0-20)
  const demandScore = arrivalTonnes >= 600 ? 20 : arrivalTonnes >= 300 ? 16 : 11;

  // 4. Buyer Availability (0-20)
  const buyerScore = matchingBuyersCount >= 3 ? 20 : matchingBuyersCount === 2 ? 16 : matchingBuyersCount === 1 ? 11 : 5;

  // 5. Transport Feasibility (0-15)
  const transportScore = nearestDistanceKm <= 80 ? 15 : nearestDistanceKm <= 200 ? 12 : nearestDistanceKm <= 400 ? 9 : 6;

  const totalScore = quantityScore + gradeScore + demandScore + buyerScore + transportScore;

  return {
    totalScore,
    band: totalScore >= 80 ? 'Strong Preparation' : totalScore >= 60 ? 'Moderate Readiness' : 'Needs Pooling / Grading',
    factors: [
      { id: 'quantity', label: 'Lot Quantity & Truck Fit', score: quantityScore, max: 25, detail: `${qty} qtl (${qty < 25 ? 'Collective pooling can reduce freight/qtl' : 'Good bulk efficiency'})` },
      { id: 'grade', label: 'Grade & Variety Clarity', score: gradeScore, max: 20, detail: hasClearGrade ? 'Sorted grade declared' : 'Grade not specified yet' },
      { id: 'demand', label: 'Sample Market Liquidity', score: demandScore, max: 20, detail: `${arrivalTonnes} tonnes sample arrival` },
      { id: 'buyers', label: 'Active Demo Buyer Matches', score: buyerScore, max: 20, detail: `${matchingBuyersCount} demo buyer profiles match commodity` },
      { id: 'transport', label: 'Transport Distance Feasibility', score: transportScore, max: 15, detail: `${nearestDistanceKm} km to nearest active hub` },
    ],
  };
}
