// Formatting utilities for INR currency, units, and dates

export function formatINR(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return '₹0';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(Number(amount)));
}

export function formatNumber(num) {
  if (num === null || num === undefined || Number.isNaN(Number(num))) {
    return '0';
  }
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(Number(num));
}

export function convertQuantityToQuintals(quantity, unit) {
  const q = Number(quantity) || 0;
  if (unit === 'kg') return q * 0.01;
  if (unit === 'tonne') return q * 10;
  return q;
}

export function convertPricePerQuintalToUnit(pricePerQuintal, unit) {
  const p = Number(pricePerQuintal) || 0;
  if (unit === 'kg') return p / 100;
  if (unit === 'tonne') return p * 10;
  return p;
}
