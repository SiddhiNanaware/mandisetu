import React, { useState } from 'react';
import {
  Gauge,
  Truck,
  Scale,
  BarChart3,
  Calculator,
  Users,
  ShieldCheck,
  Database,
  Info,
} from 'lucide-react';
import { Card, Badge, DataStatusBadge } from '../ui';
import { useLanguage } from '../../context/LanguageContext';
import { COMMODITIES } from '../../data/commodities';
import { MARKETS, MARKET_PRICES } from '../../data/markets';
import { DEMO_BUYERS } from '../../data/buyers';
import { KNOWLEDGE_ARTICLES } from '../../data/knowledge';
import {
  calculateNetRealization,
  calculateReadinessScore,
  PICKUP_HUBS,
} from '../../utils/calculations';
import { formatINR } from '../../utils/formatters';

export function ReadinessScoreWidget({ commodityId = 'onion', quantityQtl = 20 }) {
  const { t } = useLanguage();
  const matchingBuyers = DEMO_BUYERS.filter((b) => b.interestedCommodities.includes(commodityId)).length;
  const priceRow = MARKET_PRICES.find((p) => p.commodityId === commodityId);
  const result = calculateReadinessScore({
    quantityQtl,
    hasClearGrade: true,
    matchingBuyersCount: matchingBuyers,
    arrivalTonnes: priceRow?.arrivalTonnes || 400,
    nearestDistanceKm: 72,
  });

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.85rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.25rem' }}>
            <Gauge size={18} color="var(--color-forest-800)" />
            <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{t('dashboard.readinessTitle')}</h3>
          </div>
          <p style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)', margin: 0 }}>
            Explanatory factor score based on sample lot inputs — not a guaranteed probability of sale.
          </p>
        </div>
        <DataStatusBadge status="ESTIMATED (DEMO)" />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
          padding: '0.9rem 1rem',
          background: 'var(--color-agri-50)',
          border: '1px solid var(--color-border-subtle)',
          borderRadius: '12px',
          marginBottom: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'var(--color-forest-900)',
            color: 'var(--color-text-inverse)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: '1.35rem', fontWeight: 800, lineHeight: 1 }}>{result.totalScore}</span>
          <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>/ 100</span>
        </div>
        <div>
          <Badge variant="success">{result.band}</Badge>
          <div style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)', marginTop: '0.35rem' }}>
            Calculated transparently from 5 weighted preparation factors below.
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {result.factors.map((f) => (
          <div key={f.id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.2rem' }}>
              <span style={{ fontWeight: 600 }}>{f.label}</span>
              <span className="ms-mono" style={{ fontWeight: 700, color: 'var(--color-forest-800)' }}>
                {f.score}/{f.max}
              </span>
            </div>
            <div style={{ height: '7px', background: 'var(--color-bg-secondary)', borderRadius: '999px', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${(f.score / f.max) * 100}%`,
                  background: 'var(--color-agri-600)',
                  borderRadius: '999px',
                }}
              />
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', marginTop: '0.15rem' }}>
              {f.detail}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function TransportEstimatorWidget() {
  const { t, getCommodityName } = useLanguage();
  const [pickupHubId, setPickupHubId] = useState(PICKUP_HUBS[0].id);
  const [marketId, setMarketId] = useState('lasalgaon');
  const [commodityId, setCommodityId] = useState('onion');
  const [quantityQtl, setQuantityQtl] = useState(20);

  const samplePrice =
    MARKET_PRICES.find((p) => p.commodityId === commodityId && p.marketId === marketId)?.modalPrice ||
    MARKET_PRICES.find((p) => p.commodityId === commodityId)?.modalPrice ||
    2400;

  const calc = calculateNetRealization({
    commodityId,
    marketId,
    modalPricePerQtl: samplePrice,
    quantityQtl,
    pickupHubId,
  });

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.9rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Truck size={18} color="var(--color-forest-800)" />
          <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{t('dashboard.transportTitle')}</h3>
        </div>
        <DataStatusBadge status="DEMO ASSUMPTIONS" />
      </div>

      <div className="grid grid-2" style={{ gap: '0.75rem', marginBottom: '1rem' }}>
        <div className="ms-field">
          <label className="ms-label">{t('comparePage.pickupHub')}</label>
          <select className="ms-select" value={pickupHubId} onChange={(e) => setPickupHubId(e.target.value)}>
            {PICKUP_HUBS.map((h) => (
              <option key={h.id} value={h.id}>{h.name}</option>
            ))}
          </select>
        </div>

        <div className="ms-field">
          <label className="ms-label">{t('common.market')}</label>
          <select className="ms-select" value={marketId} onChange={(e) => setMarketId(e.target.value)}>
            {MARKETS.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </div>

        <div className="ms-field">
          <label className="ms-label">{t('common.commodity')}</label>
          <select className="ms-select" value={commodityId} onChange={(e) => setCommodityId(e.target.value)}>
            {COMMODITIES.map((c) => (
              <option key={c.id} value={c.id}>{getCommodityName(c)}</option>
            ))}
          </select>
        </div>

        <div className="ms-field">
          <label className="ms-label">{t('common.quantity')} (qtl)</label>
          <input
            type="number"
            min="1"
            max="1000"
            className="ms-input"
            value={quantityQtl}
            onChange={(e) => setQuantityQtl(Math.max(1, Number(e.target.value) || 1))}
          />
        </div>
      </div>

      <div className="grid grid-3" style={{ gap: '0.65rem', marginBottom: '0.85rem' }}>
        <div style={{ padding: '0.75rem', background: 'var(--color-bg-secondary)', borderRadius: '10px' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Est. Freight ({calc.distanceKm} km)</div>
          <div className="ms-mono" style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--color-danger-700)' }}>
            -{formatINR(calc.transportCost)}
          </div>
        </div>
        <div style={{ padding: '0.75rem', background: 'var(--color-bg-secondary)', borderRadius: '10px' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Handling & Mandi Fees</div>
          <div className="ms-mono" style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--color-warning-700)' }}>
            -{formatINR(calc.handlingCost + calc.otherCosts)}
          </div>
        </div>
        <div style={{ padding: '0.75rem', background: 'var(--color-agri-100)', borderRadius: '10px' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-forest-800)' }}>Est. Net Impact</div>
          <div className="ms-mono" style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--color-forest-950)' }}>
            {formatINR(calc.netRealization)}
          </div>
        </div>
      </div>

      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
        Demo freight formula: {calc.assumptions[1]}. Actual transporter quotes may vary by season and road access.
      </div>
    </Card>
  );
}

const ICONS = { Scale, BarChart3, Calculator, Users, ShieldCheck };

export function KnowledgeCenterSection() {
  const { t } = useLanguage();

  return (
    <section style={{ marginTop: '2.5rem' }}>
      <div className="section-header" style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '1.5rem' }}>{t('knowledge.title')}</h2>
        <p style={{ color: 'var(--color-text-secondary)', margin: 0 }}>{t('knowledge.subtitle')}</p>
      </div>
      <div className="grid grid-3">
        {KNOWLEDGE_ARTICLES.map((art) => {
          const Icon = ICONS[art.icon] || Scale;
          const points = t(art.pointsKey);
          return (
            <Card key={art.id} interactive>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'var(--color-agri-100)',
                    color: 'var(--color-forest-900)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={20} />
                </div>
                <Badge variant="neutral">{art.readTime}</Badge>
              </div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>{t(art.titleKey)}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
                {t(art.summaryKey)}
              </p>
              {Array.isArray(points) && (
                <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.84rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              )}
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export function TransparentDataCenterWidget() {
  const { t, getCommodityName } = useLanguage();
  const sampleRows = MARKET_PRICES.slice(0, 5);

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Database size={18} color="var(--color-forest-800)" />
            <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{t('dataCenter.title')}</h3>
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0' }}>
            {t('dataCenter.subtitle')}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          <DataStatusBadge status={t('dataCenter.statusDemo')} />
          <DataStatusBadge status={t('dataCenter.statusEstimated')} />
          <DataStatusBadge status={t('dataCenter.statusAi')} />
        </div>
      </div>

      <div className="ms-table-wrap">
        <table className="ms-table">
          <thead>
            <tr>
              <th>{t('common.source')}</th>
              <th>{t('common.date')}</th>
              <th>{t('common.commodity')}</th>
              <th>{t('common.market')}</th>
              <th>{t('common.grade')}</th>
              <th>{t('common.unit')}</th>
              <th>{t('common.status')}</th>
            </tr>
          </thead>
          <tbody>
            {sampleRows.map((row) => {
              const commodity = COMMODITIES.find((c) => c.id === row.commodityId);
              const market = MARKETS.find((m) => m.id === row.marketId);
              return (
                <tr key={row.id}>
                  <td style={{ fontWeight: 600 }}>{row.source}</td>
                  <td className="ms-mono">{row.date}</td>
                  <td>{getCommodityName(commodity)}</td>
                  <td>{market?.name}</td>
                  <td>{row.grade}</td>
                  <td>{row.unit}</td>
                  <td><DataStatusBadge status={row.dataStatus} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.85rem', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
        <Info size={15} />
        <span>Future integration will display live Agmarknet / e-NAM sync timestamps alongside verified KYC records.</span>
      </div>
    </Card>
  );
}
