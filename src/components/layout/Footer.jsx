import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Database, Cpu } from 'lucide-react';
import { MandiSetuLogo } from '../../assets/illustrations';
import { useLanguage } from '../../context/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      style={{
        background: 'var(--color-forest-950)',
        color: 'var(--color-text-inverse)',
        padding: '3.5rem 0 2rem',
        marginTop: '3rem',
      }}
    >
      <div className="container">
        <div className="grid grid-4" style={{ gap: '2rem', marginBottom: '2.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.9rem' }}>
              <MandiSetuLogo size={38} light />
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{t('brand.name')}</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>{t('brand.tagline')}</div>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'rgba(250,248,243,0.78)', lineHeight: 1.6 }}>
              Frontend prototype demonstrating transparent market comparison, deterministic net realization math, Krishi Mitra multilingual guidance, and FPO Collective Sauda.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--color-gold-400)', fontSize: '0.9rem', marginBottom: '0.85rem' }}>
              Platform Modules
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
              <li><Link to="/market-prices">{t('nav.marketPrices')}</Link></li>
              <li><Link to="/compare">{t('nav.compare')}</Link></li>
              <li><Link to="/smart-advisor">{t('nav.smartAdvisor')}</Link></li>
              <li><Link to="/krishi-mitra">{t('nav.krishiMitra')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--color-gold-400)', fontSize: '0.9rem', marginBottom: '0.85rem' }}>
              Collective & Trade
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
              <li><Link to="/collective-selling">{t('nav.collectiveSelling')}</Link></li>
              <li><Link to="/buyers">{t('nav.buyers')}</Link></li>
              <li><Link to="/orders">{t('nav.orders')}</Link></li>
              <li><Link to="/dashboard">{t('nav.dashboard')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--color-gold-400)', fontSize: '0.9rem', marginBottom: '0.85rem' }}>
              Future Architecture Ready
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem', color: 'rgba(250,248,243,0.82)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Database size={15} color="#7DD3A8" />
                <span>Supabase PostgreSQL + Auth (Planned)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Cpu size={15} color="#7DD3A8" />
                <span>Python Flask + Gemini API (Planned)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={15} color="#7DD3A8" />
                <span>Agmarknet & e-NAM Feeds (Planned)</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(250,248,243,0.16)',
            paddingTop: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
            fontSize: '0.82rem',
            color: 'rgba(250,248,243,0.72)',
          }}
        >
          <span>© 2026 MANDISETU Prototype • Built for National AgriTech Innovation</span>
          <span>All prices, buyers & orders shown are DEMO DATA for evaluation only.</span>
        </div>
      </div>
    </footer>
  );
}
