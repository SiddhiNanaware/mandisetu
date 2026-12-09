import { describe, it, expect, vi } from 'vitest';

// Mock Supabase so unit tests do not need a database connection.
vi.mock('../services/supabase', () => ({
  supabase: {
    from: vi.fn(),
  },
}));

import { filterPriceRows } from '../services/marketService';

const commodities = [
  { id: 'onion', name: { en: 'Onion', mr: 'Kanda', hi: 'Pyaz' } },
  { id: 'tomato', name: { en: 'Tomato', mr: 'Tomato', hi: 'Tamatar' } },
];

const markets = [
  { id: 'pune', name: 'Pune Market', state: 'Maharashtra', district: 'Pune' },
  { id: 'vashi', name: 'Vashi Market', state: 'Maharashtra', district: 'Mumbai' },
];

const prices = [
  {
    id: 'price-1',
    commodityId: 'onion',
    marketId: 'pune',
    grade: 'Grade A',
    variety: 'Red Onion',
    date: '2026-12-09',
  },
  {
    id: 'price-2',
    commodityId: 'tomato',
    marketId: 'vashi',
    grade: 'FAQ',
    variety: 'Local Tomato',
    date: '2026-12-09',
  },
];

describe('MANDISETU Market Price Filtering', () => {
  it('filters prices by commodity', () => {
    const result = filterPriceRows(
      prices, commodities, markets, { commodityId: 'onion' }
    );

    expect(result).toHaveLength(1);
    expect(result[0].commodityId).toBe('onion');
  });

  it('filters prices by market', () => {
    const result = filterPriceRows(
      prices, commodities, markets, { marketId: 'vashi' }
    );

    expect(result).toHaveLength(1);
    expect(result[0].marketId).toBe('vashi');
  });

  it('filters prices by state', () => {
    const result = filterPriceRows(
      prices, commodities, markets, { state: 'Maharashtra' }
    );

    expect(result).toHaveLength(2);
  });

  it('searches commodity and market names', () => {
    const result = filterPriceRows(
      prices, commodities, markets, { search: 'pune' }
    );

    expect(result).toHaveLength(1);
    expect(result[0].market.name).toBe('Pune Market');
  });

  it('attaches matching market and commodity details', () => {
    const result = filterPriceRows(
      prices, commodities, markets, {}
    );

    expect(result[0].commodity.name.en).toBe('Onion');
    expect(result[0].market.name).toBe('Pune Market');
  });
});