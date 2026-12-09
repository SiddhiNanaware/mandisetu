// Market Intelligence Service
// Connects to Supabase PostgreSQL (crops, markets, market_prices) with safe fallback to local demo data.

import { supabase } from './supabase';
import { COMMODITIES } from '../data/commodities';
import { MARKETS, MARKET_PRICES, PRICE_TRENDS } from '../data/markets';

const CROP_NAME_TO_SLUG = {
  onion: 'onion',
  tomato: 'tomato',
  potato: 'potato',
  soybean: 'soybean',
  wheat: 'wheat',
  rice: 'rice',
  cotton: 'cotton',
  maize: 'maize',
  grapes: 'grapes',
  pomegranate: 'pomegranate',
};

function mapMarketToSlug(marketName = '', district = '') {
  const hay = `${marketName} ${district}`.toLowerCase();
  if (hay.includes('vashi') || hay.includes('mumbai')) return 'vashi-apmc';
  if (hay.includes('pune')) return 'pune-gultekdi';
  if (hay.includes('lasalgaon')) return 'lasalgaon';
  if (hay.includes('pimpalgaon')) return 'pimpalgaon';
  if (hay.includes('solapur')) return 'solapur-apmc';
  if (hay.includes('latur')) return 'latur-apmc';
  if (hay.includes('nagpur')) return 'nagpur-apmc';
  if (hay.includes('indore')) return 'indore-apmc';
  if (hay.includes('azadpur') || hay.includes('delhi')) return 'azadpur-delhi';
  if (hay.includes('kolhapur')) return 'kolhapur-apmc';
  return `sb-market-${marketName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

function mapCropRow(dbCrop) {
  const slug = CROP_NAME_TO_SLUG[String(dbCrop.crop_name || '').trim().toLowerCase()] ||
    String(dbCrop.crop_name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const localMeta = COMMODITIES.find((c) => c.id === slug);

  return {
    id: slug,
    dbId: dbCrop.id,
    name: localMeta?.name || { en: dbCrop.crop_name, mr: dbCrop.crop_name, hi: dbCrop.crop_name },
    category: dbCrop.category || localMeta?.category || 'Produce',
    varieties: localMeta?.varieties || [],
    grades: localMeta?.grades || ['Grade A', 'FAQ'],
    defaultUnit: localMeta?.defaultUnit || 'quintal',
    baseHandlingPerQuintal: localMeta?.baseHandlingPerQuintal ?? 35,
    baseOtherPerQuintal: localMeta?.baseOtherPerQuintal ?? 22,
  };
}

function mapMarketRow(dbMarket) {
  const slug = mapMarketToSlug(dbMarket.market_name, dbMarket.district);
  const localMeta = MARKETS.find((m) => m.id === slug);

  return {
    id: slug,
    dbId: dbMarket.id,
    name: dbMarket.market_name || localMeta?.name,
    district: dbMarket.district || localMeta?.district || '',
    state: dbMarket.state || localMeta?.state || '',
    location: dbMarket.location || '',
    distanceFromPuneKm: localMeta?.distanceFromPuneKm ?? 150,
    transportRatePerKmPerQtl: localMeta?.transportRatePerKmPerQtl ?? 0.75,
    mandiFeePct: localMeta?.mandiFeePct ?? 1.0,
    reliabilityNote: localMeta?.reliabilityNote || 'Supabase market record',
  };
}

export function filterPriceRows(priceRows, commoditiesList, marketsList, filters = {}) {
  const {
    search = '',
    commodityId = '',
    state = '',
    district = '',
    marketId = '',
    grade = '',
    variety = '',
    date = '',
  } = filters;

  return priceRows
    .filter((row) => {
      const market = row.market || marketsList.find((m) => m.id === row.marketId);
      const commodity = row.commodity || commoditiesList.find((c) => c.id === row.commodityId);

      if (commodityId && row.commodityId !== commodityId) return false;
      if (marketId && row.marketId !== marketId) return false;
      if (state && market?.state !== state) return false;
      if (district && market?.district !== district) return false;
      if (grade && row.grade !== grade) return false;
      if (variety && row.variety !== variety) return false;
      if (date && row.date !== date) return false;

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const text = [
          commodity?.name?.en,
          commodity?.name?.mr,
          commodity?.name?.hi,
          row.variety,
          row.grade,
          market?.name,
          market?.district,
          market?.state,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    })
    .map((row) => ({
      ...row,
      market: row.market || marketsList.find((m) => m.id === row.marketId),
      commodity: row.commodity || commoditiesList.find((c) => c.id === row.commodityId),
    }));
}

export const marketService = {
  getCommodities() {
    return COMMODITIES;
  },

  getMarkets() {
    return MARKETS;
  },

  getMarketPrices(filters = {}) {
    return filterPriceRows(MARKET_PRICES, COMMODITIES, MARKETS, filters);
  },

  getPriceTrends(commodityId = 'onion') {
    return PRICE_TRENDS[commodityId] || PRICE_TRENDS.onion;
  },

  async fetchLiveMarketBundle() {
    try {
      const [cropsRes, marketsRes, pricesRes] = await Promise.all([
        supabase.from('crops').select('id, crop_name, category').order('id'),
        supabase.from('markets').select('id, market_name, district, state, location').order('id'),
        supabase
          .from('market_prices')
          .select('id, crop_id, market_id, variety, grade, min_price, max_price, modal_price, unit, price_date, source, data_type, created_at')
          .order('price_date', { ascending: false }),
      ]);

      const firstError = cropsRes.error || marketsRes.error || pricesRes.error;
      if (firstError) {
        throw new Error(firstError.message);
      }

      const mappedCrops = (cropsRes.data || []).map(mapCropRow);
      const mappedMarkets = (marketsRes.data || []).map(mapMarketRow);

      const cropByDbId = new Map(mappedCrops.map((c) => [c.dbId, c]));
      const marketByDbId = new Map(mappedMarkets.map((m) => [m.dbId, m]));

      const mappedPrices = (pricesRes.data || []).map((row) => {
        const commodity = cropByDbId.get(row.crop_id);
        const market = marketByDbId.get(row.market_id);
        const isLive = String(row.data_type || '').toLowerCase() === 'live';

        return {
          id: `sb-${row.id}`,
          dbId: row.id,
          commodityId: commodity?.id || `crop-${row.crop_id}`,
          marketId: market?.id || `market-${row.market_id}`,
          variety: row.variety || 'Standard',
          grade: row.grade || 'FAQ',
          minPrice: Number(row.min_price) || 0,
          maxPrice: Number(row.max_price) || 0,
          modalPrice: Number(row.modal_price) || 0,
          unit: row.unit || 'quintal',
          date: row.price_date || '',
          arrivalTonnes: null,
          dataType: row.data_type || 'demo',
          dataStatus: isLive ? 'VERIFIED LIVE' : 'DEMO DATA (SUPABASE)',
          source: row.source || 'Supabase Database',
          completeness: 92,
          fromSupabase: true,
          commodity,
          market,
        };
      });

      return {
        connected: true,
        error: null,
        crops: mappedCrops,
        markets: mappedMarkets,
        prices: mappedPrices,
      };
    } catch (err) {
      return {
        connected: false,
        error: err?.message || 'Unable to fetch from Supabase; using local demo fallback.',
        crops: COMMODITIES,
        markets: MARKETS,
        prices: MARKET_PRICES,
      };
    }
  },
};
