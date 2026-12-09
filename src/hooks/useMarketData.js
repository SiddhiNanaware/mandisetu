import { useState, useEffect, useCallback } from 'react';
import { marketService } from '../services/marketService';
import { COMMODITIES } from '../data/commodities';
import { MARKETS, MARKET_PRICES } from '../data/markets';

export function useMarketData() {
  const [state, setState] = useState({
    loading: true,
    connected: false,
    error: null,
    supabaseCrops: COMMODITIES,
    supabaseMarkets: MARKETS,
    supabasePrices: MARKET_PRICES,
  });

  const refresh = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true }));
    const res = await marketService.fetchLiveMarketBundle();
    setState({
      loading: false,
      connected: res.connected,
      error: res.error,
      supabaseCrops: res.crops,
      supabaseMarkets: res.markets,
      supabasePrices: res.prices,
    });
  }, []);

  useEffect(() => {
    let active = true;
    marketService.fetchLiveMarketBundle().then((res) => {
      if (!active) return;
      setState({
        loading: false,
        connected: res.connected,
        error: res.error,
        supabaseCrops: res.crops,
        supabaseMarkets: res.markets,
        supabasePrices: res.prices,
      });
    });
    return () => {
      active = false;
    };
  }, []);

  return { ...state, refresh };
}
