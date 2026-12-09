import React, { useState, useMemo } from 'react';
import { Award, AlertCircle, CheckCircle2, Database } from 'lucide-react';
import { Card, Badge, DataStatusBadge, DemoBanner, SkeletonCard } from '../components/ui';
import { NetRealizationBarChart } from '../components/charts/MarketCharts';
import { useLanguage } from '../context/LanguageContext';
import { useMarketData } from '../hooks/useMarketData';
import { COMMODITIES } from '../data/commodities';
import { MARKET_PRICES } from '../data/markets';
import { calculateNetRealization, PICKUP_HUBS } from '../utils/calculations';
import { formatINR } from '../utils/formatters';

export function MarketComparisonPage() {
  const { t, getCommodityName } = useLanguage();
  const { loading, connected, supabasePrices } = useMarketData();

  const [commodityId, setCommodityId] = useState('onion');
  const [quantityQtl, setQuantityQtl] = useState(20);
  const [grade, setGrade] = useState('Grade A (Export)');
  const [pickupHubId, setPickupHubId] = useState(PICKUP_HUBS[0].id);
  const [customDistance, setCustomDistance] = useState('');

  const selectedCommodity = COMMODITIES.find((c) => c.id === commodityId) || COMMODITIES[0];

  // Prefer live Supabase rows for the selected commodity when present; otherwise use extended local sample rows.
  const { priceRows, usingSupabaseForCommodity } = useMemo(() => {
    const sbMatches = connected ? supabasePrices.filter((p) => p.commodityId === commodityId) : [];
    if (sbMatches.length > 0) {
      return { priceRows: sbMatches, usingSupabaseForCommodity: true };
    }
    return {
      priceRows: MARKET_PRICES.filter((p) => p.commodityId === commodityId),
      usingSupabaseForCommodity: false,
    };
  }, [connected, supabasePrices, commodityId]);

  const comparisons = useMemo(() => {
    return priceRows
      .map((row) => {
        const calc = calculateNetRealization({
          commodityId,
          marketId: row.marketId,
          modalPricePerQtl: row.modalPrice,
          quantityQtl,
          grade,
          pickupHubId,
          customDistanceKm: customDistance,
        });
        return {
          ...calc,
          marketName: row.market?.name || calc.marketName,
          date: row.date,
          source: row.source,
          dataStatus: row.dataStatus,
          completeness: row.completeness ?? 92,
          rowGrade: row.grade,
          fromSupabase: Boolean(row.fromSupabase),
        };
      })
      .sort((a, b) => b.netRealization - a.netRealization);
  }, [priceRows, commodityId, quantityQtl, grade, pickupHubId, customDistance]);

  const topMarket = comparisons[0];

  return (
    <div className="page-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Database size={14} /> Deterministic Application Logic • {usingSupabaseForCommodity ? 'Live Supabase Rates' : 'Extended Sample Rates'}
          </span>
          <h1 className="section-title">{t('comparePage.title')}</h1>
          <p className="section-subtitle">{t('comparePage.subtitle')}</p>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <DemoBanner>
            {usingSupabaseForCommodity ? (
              <>
                <strong>SUPABASE DATA CONNECTED:</strong> Market prices for <strong>{getCommodityName(selectedCommodity)}</strong> are loaded from your live Supabase <code>market_prices</code> table (<code>data_type: demo</code>). Transport & handling costs are calculated by deterministic application logic.
              </>
            ) : (
              <>
                <strong>EXTENDED LOCAL SAMPLE:</strong> No rows in Supabase <code>market_prices</code> yet for {getCommodityName(selectedCommodity)}, so local prototype <strong>DEMO DATA</strong> is displayed.
              </>
            )}
          </DemoBanner>
        </div>

        {/* Input Controls */}
        <Card style={{ marginBottom: '1.5rem' }}>
          <div className="grid grid-4" style={{ gap: '0.9rem' }}>
            <div className="ms-field">
              <label className="ms-label">{t('common.commodity')}</label>
              <select
                className="ms-select"
                value={commodityId}
                onChange={(e) => {
                  const nextId = e.target.value;
                  setCommodityId(nextId);
                  const comm = COMMODITIES.find((c) => c.id === nextId);
                  if (comm) setGrade(comm.grades[0]);
                }}
              >
                {COMMODITIES.map((c) => (
                  <option key={c.id} value={c.id}>{getCommodityName(c)}</option>
                ))}
              </select>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.quantity')} (Quintals)</label>
              <input
                type="number"
                min="1"
                max="2000"
                className="ms-input"
                value={quantityQtl}
                onChange={(e) => setQuantityQtl(Math.max(1, Number(e.target.value) || 1))}
              />
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.grade')}</label>
              <select className="ms-select" value={grade} onChange={(e) => setGrade(e.target.value)}>
                {selectedCommodity.grades.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('comparePage.pickupHub')}</label>
              <select className="ms-select" value={pickupHubId} onChange={(e) => setPickupHubId(e.target.value)}>
                {PICKUP_HUBS.map((h) => (
                  <option key={h.id} value={h.id}>{h.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ marginTop: '0.85rem', maxWidth: '300px' }}>
            <div className="ms-field">
              <label className="ms-label">{t('comparePage.customDistance')}</label>
              <input
                type="number"
                min="1"
                className="ms-input"
                placeholder="Leave blank for hub estimate"
                value={customDistance}
                onChange={(e) => setCustomDistance(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {loading ? (
          <SkeletonCard />
        ) : (
          <>
            {/* Highlight Banner */}
            {topMarket && (
              <Card variant="forest" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                      <Badge variant="demo">
                        <Award size={13} /> {t('comparePage.highestBadge')}
                      </Badge>
                      {topMarket.fromSupabase && <Badge variant="success">Supabase DB</Badge>}
                    </div>
                    <h2 style={{ fontSize: '1.45rem', marginTop: '0.6rem', marginBottom: '0.3rem' }}>
                      {topMarket.marketName} — <span className="ms-mono" style={{ color: 'var(--color-gold-400)' }}>{formatINR(topMarket.netRealization)}</span>
                    </h2>
                    <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.88, maxWidth: '68ch' }}>
                      {t('comparePage.cautionNote')}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.78rem', opacity: 0.78 }}>Net Rate / Quintal (Est.)</div>
                    <div className="ms-mono" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-gold-400)' }}>
                      {formatINR(topMarket.netPerQtl)}/qtl
                    </div>
                    <div style={{ fontSize: '0.78rem', opacity: 0.78 }}>{topMarket.date} • {topMarket.source}</div>
                  </div>
                </div>
              </Card>
            )}

            {/* Comparison Table */}
            <Card style={{ padding: 0, overflow: 'hidden', marginBottom: '1.5rem' }}>
              <div className="ms-table-wrap" style={{ border: 'none' }}>
                <table className="ms-table">
                  <thead>
                    <tr>
                      <th>{t('comparePage.table.market')}</th>
                      <th>{t('comparePage.table.marketPrice')}</th>
                      <th>{t('comparePage.table.grossValue')}</th>
                      <th>{t('comparePage.table.transportCost')}</th>
                      <th>{t('comparePage.table.handlingCost')}</th>
                      <th>{t('comparePage.table.otherCosts')}</th>
                      <th>{t('comparePage.table.netRealization')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisons.map((row, idx) => {
                      const isTop = idx === 0;
                      return (
                        <tr key={`${row.marketId}-${idx}`} className={isTop ? 'ms-row-highlight' : ''}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                              <strong>{row.marketName}</strong>
                              {isTop && <Badge variant="success">Highest Est. Net</Badge>}
                              {row.fromSupabase && <Badge variant="demo">Supabase</Badge>}
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                              {row.distanceKm} km • Grade {row.rowGrade} • {row.date}
                            </div>
                          </td>
                          <td className="ms-mono">{formatINR(row.modalPricePerQtl)}/qtl</td>
                          <td className="ms-mono">{formatINR(row.grossValue)}</td>
                          <td className="ms-mono" style={{ color: 'var(--color-danger-700)' }}>-{formatINR(row.transportCost)}</td>
                          <td className="ms-mono" style={{ color: 'var(--color-warning-700)' }}>-{formatINR(row.handlingCost)}</td>
                          <td className="ms-mono" style={{ color: 'var(--color-warning-700)' }}>-{formatINR(row.otherCosts)}</td>
                          <td>
                            <div className="ms-mono" style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--color-forest-950)' }}>
                              {formatINR(row.netRealization)}
                            </div>
                            <div className="ms-mono" style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)' }}>
                              {formatINR(row.netPerQtl)}/qtl
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Chart + Breakdown & Assumptions */}
            <div className="grid grid-sidebar">
              <Card>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.12rem' }}>Gross vs Net Realization Visualized</h3>
                  <DataStatusBadge status={topMarket?.dataStatus || 'DEMO DATA'} />
                </div>
                <NetRealizationBarChart comparisons={comparisons} />
              </Card>

              {topMarket && (
                <Card>
                  <h3 style={{ fontSize: '1.12rem', marginBottom: '0.75rem' }}>{t('comparePage.breakdownTitle')}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1rem' }}>
                    {topMarket.assumptions.map((a, i) => (
                      <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
                        <CheckCircle2 size={16} color="var(--color-agri-600)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{a}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ padding: '0.85rem', background: 'var(--color-bg-secondary)', borderRadius: '10px', marginBottom: '0.85rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.35rem' }}>
                      <strong>{t('comparePage.completenessLabel')}</strong>
                      <span className="ms-mono" style={{ fontWeight: 700 }}>{topMarket.completeness}%</span>
                    </div>
                    <div style={{ height: '8px', background: '#dfd8c8', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${topMarket.completeness}%`, background: 'var(--color-agri-600)' }} />
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', marginTop: '0.4rem' }}>
                      Source: {topMarket.source} • Date: {topMarket.date}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>
                      Smaller loads (&lt;25 qtl) use a higher per-quintal freight factor. Pooling with an FPO reduces per-quintal transport overhead.
                    </span>
                  </div>
                </Card>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
