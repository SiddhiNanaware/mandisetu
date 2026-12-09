import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Layers, Cpu, Users, ArrowRight } from 'lucide-react';
import { Card, Button, Badge, DemoBanner } from '../components/ui';
import { useLanguage } from '../context/LanguageContext';
import { KnowledgeCenterSection, TransparentDataCenterWidget } from '../components/features/FeatureWidgets';

export function AboutPage() {
  const { t } = useLanguage();
  const roadmapItems = t('about.roadmapItems');

  return (
    <div className="page-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About & Impact Architecture</span>
          <h1 className="section-title">{t('about.title')}</h1>
          <p className="section-subtitle">{t('about.subtitle')}</p>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <DemoBanner>
            MANDISETU avoids inflated or fabricated impact claims. No unverified farmer income percentages or artificial transaction volumes are displayed. All current workflows operate on clearly tagged sample data.
          </DemoBanner>
        </div>

        <div className="grid grid-3" style={{ marginBottom: '2.5rem' }}>
          <Card>
            <Layers size={22} color="var(--color-forest-800)" style={{ marginBottom: '0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem' }}>The Agricultural Gap</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', margin: 0 }}>
              Price dispersion across APMCs, non-transparent transport and handling expenses, and small fragmented lots limit bargaining power for smallholders.
            </p>
          </Card>
          <Card>
            <Users size={22} color="var(--color-forest-800)" style={{ marginBottom: '0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem' }}>Why Collective Sauda Matters</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', margin: 0 }}>
              Pooling graded produce through FPOs turns individual 15–30 quintal harvests into 100+ quintal institutional lots with shared freight and transparent payout records.
            </p>
          </Card>
          <Card>
            <Cpu size={22} color="var(--color-forest-800)" style={{ marginBottom: '0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem' }}>Responsible AI Design</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', margin: 0 }}>
              Application code handles every rupee calculation. Future Gemini integration explains options using grounded backend context without inventing prices or guarantees.
            </p>
          </Card>
        </div>

        <Card style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1.35rem', margin: 0 }}>{t('about.roadmapTitle')}</h2>
            <Badge variant="info">Modular Service Layer Ready</Badge>
          </div>
          <div className="grid grid-2">
            {Array.isArray(roadmapItems) && roadmapItems.map((item, i) => (
              <div
                key={i}
                style={{
                  padding: '0.95rem 1rem',
                  borderRadius: '12px',
                  background: i === 0 ? 'var(--color-agri-50)' : 'var(--color-bg-secondary)',
                  border: '1px solid var(--color-border-subtle)',
                  fontSize: '0.92rem',
                }}
              >
                <ShieldCheck size={16} color="var(--color-forest-800)" style={{ verticalAlign: 'text-bottom', marginRight: '0.45rem' }} />
                {item}
              </div>
            ))}
          </div>
        </Card>

        <TransparentDataCenterWidget />
        <KnowledgeCenterSection />

        <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
          <Link to="/dashboard">
            <Button variant="primary" size="lg">
              Explore Role Dashboards <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
