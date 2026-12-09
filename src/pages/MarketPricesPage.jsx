import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  Table as TableIcon,
  RotateCcw,
  TrendingUp,
  Scale,
  Clock,
  Database,
  RefreshCw,
} from 'lucide-react';
import { Card, Button, Badge, DataStatusBadge, DemoBanner, EmptyState, SkeletonCard } from '../components/ui';
import { PriceTrendChart } from '../components/charts/MarketCharts';
import { useLanguage } from '../context/LanguageContext';
import { useMarketData } from '../hooks/useMarketData';
import { marketService, filterPriceRows } from '../services/marketService';
import { COMMODITIES, UNITS } from '../data/commodities';
import { MARKETS, MARKET_PRICES } from '../data/markets';
import {
  formatINR,
  convertPricePerQuintalToUnit,
  convertQuantityToQuintals,
} from '../utils/formatters';

export function MarketPricesPage() {
  const { language, t, getCommodityName } = useLanguage();
  const {
    loading,
    connected,
    error,
    supabaseCrops,
    supabaseMarkets,
    supabasePrices,
    refresh,
  } = useMarketData();

  const [datasetMode, setDatasetMode] = useState('supabase'); // 'supabase' | 'extended'
  const [search, setSearch] = useState('');
  const [commodityId, setCommodityId] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [districtFilter, setDistrictFilter] = useState('');
  const [marketId, setMarketId] = useState('');
  const [variety, setVariety] = useState('');
  const [grade, setGrade] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [quantity, setQuantity] = useState(20);
  const [unit, setUnit] = useState('quintal');
  const [viewMode, setViewMode] = useState('cards');
  const [trendCommodity, setTrendCommodity] = useState('onion');

  const usingSupabaseRows = datasetMode === 'supabase' && connected;
  const activeCommodities = usingSupabaseRows ? supabaseCrops : COMMODITIES;
  const activeMarkets = usingSupabaseRows ? supabaseMarkets : MARKETS;
  const activeRawPrices = usingSupabaseRows ? supabasePrices : MARKET_PRICES;

  const states = useMemo(() => [...new Set(activeMarkets.map((m) => m.state).filter(Boolean))], [activeMarkets]);
  const districts = useMemo(
    () =>
      [
        ...new Set(
          activeMarkets
            .filter((m) => !stateFilter || m.state === stateFilter)
            .map((m) => m.district)
            .filter(Boolean)
        ),
      ],
    [activeMarkets, stateFilter]
  );

  const availableVarieties = useMemo(
    () =>
      [
        ...new Set(
          activeRawPrices
            .filter((p) => !commodityId || p.commodityId === commodityId)
            .map((p) => p.variety)
            .filter(Boolean)
        ),
      ],
    [activeRawPrices, commodityId]
  );

  const availableGrades = useMemo(
    () =>
      [
        ...new Set(
          activeRawPrices
            .filter((p) => !commodityId || p.commodityId === commodityId)
            .map((p) => p.grade)
            .filter(Boolean)
        ),
      ],
    [activeRawPrices, commodityId]
  );

  const availableDates = useMemo(
    () => [...new Set(activeRawPrices.map((p) => p.date).filter(Boolean))],
    [activeRawPrices]
  );

  const rows = useMemo(
    () =>
      filterPriceRows(activeRawPrices, activeCommodities, activeMarkets, {
        search,
        commodityId,
        state: stateFilter,
        district: districtFilter,
        marketId,
        variety,
        grade,
        date: dateFilter,
      }),
    [activeRawPrices, activeCommodities, activeMarkets, search, commodityId, stateFilter, districtFilter, marketId, variety, grade, dateFilter]
  );

  const trendData = useMemo(
    () => marketService.getPriceTrends(commodityId || trendCommodity),
    [commodityId, trendCommodity]
  );

  const unitObj = UNITS.find((u) => u.id === unit) || UNITS[0];
  const qtyInQtl = convertQuantityToQuintals(quantity, unit);

  const resetFilters = () => {
    setSearch('');
    setCommodityId('');
    setStateFilter('');
    setDistrictFilter('');
    setMarketId('');
    setVariety('');
    setGrade('');
    setDateFilter('');
  };

  return (
    <div className="page-section">
      <div className="container">
        <div className="section-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <span className="section-eyebrow">
                <Database size={14} /> {connected ? 'Supabase PostgreSQL Connected' : 'Local Fallback Active'}
              </span>
              <h1 className="section-title">{t('marketPage.title')}</h1>
              <p className="section-subtitle">{t('marketPage.subtitle')}</p>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <Button variant="outline" onClick={refresh} disabled={loading}>
                <RefreshCw size={16} /> Refresh DB
              </Button>
              <Link to="/compare">
                <Button variant="primary">
                  <Scale size={17} /> {t('nav.compare')}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Live Supabase Connection & Data Type Banner */}
        <div style={{ marginBottom: '1.25rem' }}>
          <DemoBanner>
            {connected ? (
              <>
                <strong>SUPABASE LIVE QUERY ACTIVE:</strong> Displaying rows fetched from your Supabase <code>crops</code>, <code>markets</code>, and <code>market_prices</code> tables (currently tagged <code>data_type: demo</code> • <code>MANDISETU Demo Dataset</code>).
              </>
            ) : (
              <>
                <strong>FALLBACK DEMO DATA:</strong> {error ? `Supabase unreachable (${error}). ` : ''}Showing local sample records labelled <code>DEMO DATA</code>.
              </>
            )}
          </DemoBanner>
        </div>

        {/* Source Switcher Strip */}
        <Card style={{ marginBottom: '1rem', padding: '0.9rem 1.2rem', background: 'var(--color-bg-secondary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-forest-950)' }}>
              Dataset View: {usingSupabaseRows ? `Live Supabase DB (${supabasePrices.length} rows across ${supabaseCrops.length} crops)` : `Extended Prototype Catalog (${MARKET_PRICES.length} sample rows across 10 crops)`}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Button
                size="sm"
                variant={usingSupabaseRows ? 'primary' : 'outline'}
                disabled={!connected}
                onClick={() => {
                  setDatasetMode('supabase');
                  resetFilters();
                }}
              >
                Live Supabase DB ({connected ? supabasePrices.length : 0})
              </Button>
              <Button
                size="sm"
                variant={!usingSupabaseRows ? 'primary' : 'outline'}
                onClick={() => {
                  setDatasetMode('extended');
                  resetFilters();
                }}
              >
                Extended Demo Catalog ({MARKET_PRICES.length})
              </Button>
            </div>
          </div>
        </Card>

        {/* Filters Panel */}
        <Card style={{ marginBottom: '1.5rem' }}>
          <div className="grid grid-4" style={{ gap: '0.85rem', marginBottom: '0.85rem' }}>
            <div className="ms-field">
              <label className="ms-label">{t('common.searchPlaceholder')}</label>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input
                  type="text"
                  className="ms-input"
                  style={{ paddingLeft: '2.2rem' }}
                  placeholder={t('common.searchPlaceholder')}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.commodity')}</label>
              <select
                className="ms-select"
                value={commodityId}
                onChange={(e) => {
                  setCommodityId(e.target.value);
                  setVariety('');
                  setGrade('');
                }}
              >
                <option value="">{t('common.all')}</option>
                {activeCommodities.map((c) => (
                  <option key={c.id} value={c.id}>{getCommodityName(c)}</option>
                ))}
              </select>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.state')}</label>
              <select
                className="ms-select"
                value={stateFilter}
                onChange={(e) => {
                  setStateFilter(e.target.value);
                  setDistrictFilter('');
                }}
              >
                <option value="">{t('common.all')}</option>
                {states.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.district')}</label>
              <select className="ms-select" value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)}>
                <option value="">{t('common.all')}</option>
                {districts.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.market')}</label>
              <select className="ms-select" value={marketId} onChange={(e) => setMarketId(e.target.value)}>
                <option value="">{t('common.all')}</option>
                {activeMarkets.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.variety')}</label>
              <select className="ms-select" value={variety} onChange={(e) => setVariety(e.target.value)}>
                <option value="">{t('common.all')}</option>
                {availableVarieties.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.grade')}</label>
              <select className="ms-select" value={grade} onChange={(e) => setGrade(e.target.value)}>
                <option value="">{t('common.all')}</option>
                {availableGrades.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.date')}</label>
              <select className="ms-select" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                <option value="">{t('common.all')}</option>
                {availableDates.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quantity & Unit Converter Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              flexWrap: 'wrap',
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--color-border-subtle)',
            }}
          >
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div className="ms-field" style={{ width: '130px' }}>
                <label className="ms-label">{t('common.quantity')}</label>
                <input
                  type="number"
                  min="1"
                  className="ms-input"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                />
              </div>
              <div className="ms-field" style={{ width: '190px' }}>
                <label className="ms-label">{t('common.unit')}</label>
                <select className="ms-select" value={unit} onChange={(e) => setUnit(e.target.value)}>
                  {UNITS.map((u) => (
                    <option key={u.id} value={u.id}>{u.label[language] || u.label.en}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Button variant="outline" size="sm" onClick={resetFilters}>
                <RotateCcw size={14} /> {t('common.resetFilters')}
              </Button>
              <Button variant={viewMode === 'cards' ? 'primary' : 'outline'} size="sm" onClick={() => setViewMode('cards')}>
                <LayoutGrid size={14} /> {t('common.cardsView')}
              </Button>
              <Button variant={viewMode === 'table' ? 'primary' : 'outline'} size="sm" onClick={() => setViewMode('table')}>
                <TableIcon size={14} /> {t('common.tableView')}
              </Button>
            </div>
          </div>
        </Card>

        {/* Results */}
        {loading ? (
          <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : rows.length === 0 ? (
          <EmptyState
            icon={Search}
            title={t('common.noResults')}
            description={t('common.noResultsHint')}
            action={<Button variant="primary" onClick={resetFilters}>{t('common.resetFilters')}</Button>}
          />
        ) : viewMode === 'cards' ? (
          <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
            {rows.map((row) => {
              const displayMin = convertPricePerQuintalToUnit(row.minPrice, unit);
              const displayMax = convertPricePerQuintalToUnit(row.maxPrice, unit);
              const displayModal = convertPricePerQuintalToUnit(row.modalPrice, unit);
              const estGross = Math.round(row.modalPrice * qtyInQtl);

              return (
                <Card key={row.id} interactive>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.6rem' }}>
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-forest-700)', textTransform: 'uppercase' }}>
                        {getCommodityName(row.commodity)} • {row.variety}
                      </div>
                      <h3 style={{ fontSize: '1.1rem', margin: '0.15rem 0' }}>{row.market?.name}</h3>
                      <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                        {row.market?.district}, {row.market?.state}
                      </div>
                    </div>
                    <DataStatusBadge status={row.dataStatus} />
                  </div>

                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                    <Badge variant="neutral">Grade: {row.grade}</Badge>
                    {row.arrivalTonnes !== null && row.arrivalTonnes !== undefined && (
                      <Badge variant="neutral">{row.arrivalTonnes} t arrival (Demo)</Badge>
                    )}
                    {row.fromSupabase && <Badge variant="success">Supabase DB</Badge>}
                  </div>

                  <div
                    style={{
                      background: 'var(--color-agri-50)',
                      border: '1px solid var(--color-border-subtle)',
                      borderRadius: '12px',
                      padding: '0.85rem',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                      {t('common.modalPrice')} / {unitObj.short[language] || unitObj.short.en}
                    </div>
                    <div className="ms-mono" style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--color-forest-950)' }}>
                      {formatINR(displayModal)}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '0.2rem' }}>
                      {t('common.minPrice')}: <strong className="ms-mono">{formatINR(displayMin)}</strong> • {t('common.maxPrice')}: <strong className="ms-mono">{formatINR(displayMax)}</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
                    <span>Est. Gross ({quantity} {unitObj.short[language] || unitObj.short.en}):</span>
                    <strong className="ms-mono" style={{ color: 'var(--color-forest-900)' }}>{formatINR(estGross)}</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.65rem', borderTop: '1px solid var(--color-border-subtle)', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Clock size={13} /> {row.date}
                    </span>
                    <span>{row.source}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card style={{ padding: 0, overflow: 'hidden', marginBottom: '2rem' }}>
            <div className="ms-table-wrap" style={{ border: 'none' }}>
              <table className="ms-table">
                <thead>
                  <tr>
                    <th>{t('common.commodity')}</th>
                    <th>{t('common.market')}</th>
                    <th>{t('common.variety')} / {t('common.grade')}</th>
                    <th>{t('common.minPrice')}</th>
                    <th>{t('common.modalPrice')}</th>
                    <th>{t('common.maxPrice')}</th>
                    <th>{t('common.date')} & {t('common.source')}</th>
                    <th>{t('common.status')}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td style={{ fontWeight: 700 }}>{getCommodityName(row.commodity)}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{row.market?.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>{row.market?.district}, {row.market?.state}</div>
                      </td>
                      <td>
                        <div>{row.variety}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Grade {row.grade}</div>
                      </td>
                      <td className="ms-mono">{formatINR(convertPricePerQuintalToUnit(row.minPrice, unit))}</td>
                      <td className="ms-mono" style={{ fontWeight: 800, color: 'var(--color-forest-900)' }}>
                        {formatINR(convertPricePerQuintalToUnit(row.modalPrice, unit))}
                      </td>
                      <td className="ms-mono">{formatINR(convertPricePerQuintalToUnit(row.maxPrice, unit))}</td>
                      <td>
                        <div className="ms-mono" style={{ fontSize: '0.82rem' }}>{row.date}</div>
                        <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)' }}>{row.source}</div>
                      </td>
                      <td><DataStatusBadge status={row.dataStatus} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Price Trend Insights Chart */}
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp size={20} color="var(--color-forest-800)" />
                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{t('marketPage.trendTitle')}</h2>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0' }}>
                {t('marketPage.trendSubtitle')}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <select
                aria-label="Trend Commodity"
                className="ms-select"
                style={{ minHeight: '40px', width: '170px' }}
                value={commodityId || trendCommodity}
                onChange={(e) => {
                  setTrendCommodity(e.target.value);
                  if (commodityId) setCommodityId(e.target.value);
                }}
              >
                <option value="onion">Onion (कांदा / प्याज)</option>
                <option value="tomato">Tomato (टोमॅटो / टमाटर)</option>
                <option value="soybean">Soybean (सोयाबीन)</option>
                <option value="pomegranate">Pomegranate (डाळिंब / अनार)</option>
              </select>
              <DataStatusBadge status="DEMO DATA" />
            </div>
          </div>

          <PriceTrendChart data={trendData} />

          <div style={{ marginTop: '0.9rem', padding: '0.8rem 1rem', background: 'var(--color-bg-secondary)', borderRadius: '10px', fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
            <strong>Volatility & Trend Note (Demo):</strong> Sample 14-day series illustrates price spreads across Pune, Nashik hub, and Vashi metro mandis. As historical dates accumulate in Supabase <code>market_prices</code>, this chart can switch directly to time-series DB queries.
          </div>
        </Card>
      </div>
    </div>
  );
}
