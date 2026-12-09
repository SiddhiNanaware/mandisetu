import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Scale,
  Sparkles,
  Mic,
  Users,
  ShieldCheck,
  ChevronDown,
  Truck,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { Button, Card, Badge, DataStatusBadge, DemoBanner } from '../components/ui';
import { IndianAgricultureIllustration } from '../assets/illustrations';
import { useLanguage } from '../context/LanguageContext';
import { calculateNetRealization } from '../utils/calculations';
import { formatINR } from '../utils/formatters';
import { TransparentDataCenterWidget } from '../components/features/FeatureWidgets';

export function LandingPage() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);

  // Deterministic preview calculation for 20 quintals Onion near Pune
  const punePreview = calculateNetRealization({
    commodityId: 'onion',
    marketId: 'pune-gultekdi',
    modalPricePerQtl: 2450,
    quantityQtl: 20,
    pickupHubId: 'pune-rural',
  });
  const lasalgaonPreview = calculateNetRealization({
    commodityId: 'onion',
    marketId: 'lasalgaon',
    modalPricePerQtl: 2640,
    quantityQtl: 20,
    pickupHubId: 'pune-rural',
  });

  const features = [
    { icon: BarChart3, title: t('nav.marketPrices'), desc: 'Search 10 key crops across major APMCs by variety, grade, unit, and 14-day sample trends.', to: '/market-prices' },
    { icon: Scale, title: t('nav.compare'), desc: 'Deterministic Net Realization engine subtracting transport, handling, and mandi deductions.', to: '/compare' },
    { icon: Sparkles, title: t('nav.smartAdvisor'), desc: 'Gemini-ready contextual selling advisor grounded strictly in backend market facts.', to: '/smart-advisor' },
    { icon: Mic, title: t('nav.krishiMitra'), desc: 'Multilingual voice-first assistant interface supporting Marathi, Hindi, and English.', to: '/krishi-mitra' },
    { icon: Users, title: t('nav.collectiveSelling'), desc: 'Smart Collective Sauda for FPO pooling, bulk buyer bids, and transparent payout splits.', to: '/collective-selling' },
    { icon: ShieldCheck, title: t('nav.buyers'), desc: 'Buyer discovery with clear verification labels, grade needs, and order milestone tracking.', to: '/buyers' },
  ];

  const faqs = t('landing.faqs');
  const trustCards = t('landing.trustCards');
  const farmerPts = t('landing.farmerBenefitPoints');
  const fpoPts = t('landing.fpoBenefitPoints');
  const buyerPts = t('landing.buyerBenefitPoints');

  return (
    <div>
      {/* Hero Section */}
      <section
        style={{
          padding: '3rem 0 3.5rem',
          background: 'linear-gradient(180deg, #F5F0E3 0%, #FAF8F3 100%)',
          borderBottom: '1px solid var(--color-border-subtle)',
        }}
      >
        <div className="container">
          <div style={{ marginBottom: '1.5rem' }}>
            <DemoBanner>{t('common.demoDisclaimer')}</DemoBanner>
          </div>

          <div className="grid grid-sidebar" style={{ alignItems: 'center', gap: '2.5rem' }}>
            <div>
              <span className="section-eyebrow">
                <Sparkles size={14} /> {t('hero.eyebrow')}
              </span>
              <h1
                style={{
                  fontSize: 'clamp(2.2rem, 4.4vw, 3.35rem)',
                  lineHeight: 1.12,
                  color: 'var(--color-forest-950)',
                  marginBottom: '1rem',
                }}
              >
                {t('hero.headline')}
              </h1>
              <p
                style={{
                  fontSize: '1.12rem',
                  color: 'var(--color-text-secondary)',
                  marginBottom: '1.75rem',
                  maxWidth: '58ch',
                }}
              >
                {t('hero.subtitle')}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.5rem' }}>
                <Link to="/market-prices">
                  <Button variant="primary" size="lg">
                    {t('hero.primaryCta')} <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link to="/collective-selling">
                  <Button variant="gold" size="lg">
                    <Users size={18} /> {t('hero.secondaryCta')}
                  </Button>
                </Link>
                <Link to="/krishi-mitra">
                  <Button variant="outline" size="lg">
                    <Mic size={18} /> {t('hero.voiceCta')}
                  </Button>
                </Link>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
                <Badge variant="success">English • मराठी • हिंदी</Badge>
                <Badge variant="demo">Deterministic Math + Future Gemini</Badge>
                <Badge variant="neutral">Farmer • FPO • Buyer Views</Badge>
              </div>
            </div>

            {/* Hero Illustration + Sample Net Realization Card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Card style={{ padding: '0.75rem', background: 'var(--color-bg-elevated)' }}>
                <IndianAgricultureIllustration />
              </Card>

              <Card variant="forest" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '0.96rem', color: 'var(--color-gold-400)' }}>
                    {t('hero.previewTitle')}
                  </strong>
                  <DataStatusBadge status="DEMO DATA" />
                </div>

                <div className="grid grid-2" style={{ gap: '0.75rem', marginBottom: '0.7rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.08)', padding: '0.75rem', borderRadius: '10px' }}>
                    <div style={{ fontSize: '0.78rem', opacity: 0.8 }}>Pune APMC ({punePreview.distanceKm} km)</div>
                    <div className="ms-mono" style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                      {formatINR(punePreview.netRealization)}
                    </div>
                    <div style={{ fontSize: '0.74rem', opacity: 0.78 }}>
                      Rate ₹{punePreview.modalPricePerQtl}/qtl • Est. costs -{formatINR(punePreview.totalExpenses)}
                    </div>
                  </div>
                  <div style={{ background: 'rgba(212, 155, 26, 0.16)', border: '1px solid rgba(232,184,75,0.4)', padding: '0.75rem', borderRadius: '10px' }}>
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-gold-400)' }}>Lasalgaon APMC ({lasalgaonPreview.distanceKm} km)</div>
                    <div className="ms-mono" style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                      {formatINR(lasalgaonPreview.netRealization)}
                    </div>
                    <div style={{ fontSize: '0.74rem', opacity: 0.85 }}>
                      Rate ₹{lasalgaonPreview.modalPricePerQtl}/qtl • Est. costs -{formatINR(lasalgaonPreview.totalExpenses)}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '0.76rem', opacity: 0.8 }}>
                  {t('hero.previewNote')}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Problem Section */}
      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <AlertTriangle size={14} /> {t('landing.problemEyebrow')}
            </span>
            <h2 className="section-title">{t('landing.problemTitle')}</h2>
            <p className="section-subtitle">{t('landing.problemSubtitle')}</p>
          </div>

          <div className="grid grid-4">
            {[
              { icon: Truck, title: 'Hidden Freight & Deductions', desc: 'A ₹200/qtl higher rate in a distant mandi can disappear after truck hire, unloading, and mandi fees.' },
              { icon: Users, title: 'Small Lot Bargaining Gap', desc: 'Individual 15–20 quintal lots often lack volume to attract direct processors or exporters.' },
              { icon: ShieldCheck, title: 'Unclear Buyer Reliability', desc: 'Farmers rarely have structured visibility into buyer grade tolerances and payment terms.' },
              { icon: Mic, title: 'Complex Market Data', desc: 'Spreadsheets and English-only portals leave many rural growers without actionable clarity.' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Card key={i} variant="soft">
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'var(--color-bg-card)', border: '1px solid var(--color-border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem', color: 'var(--color-forest-900)' }}>
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', margin: 0 }}>{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Platform Features */}
      <section className="page-section" style={{ background: 'var(--color-bg-secondary)', borderTop: '1px solid var(--color-border-subtle)', borderBottom: '1px solid var(--color-border-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t('landing.featuresEyebrow')}</span>
            <h2 className="section-title">{t('landing.featuresTitle')}</h2>
          </div>

          <div className="grid grid-3">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Link key={idx} to={feat.to}>
                  <Card interactive style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ width: '46px', height: '46px', borderRadius: '12px', background: 'var(--color-agri-100)', color: 'var(--color-forest-900)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.9rem' }}>
                        <Icon size={22} />
                      </div>
                      <h3 style={{ fontSize: '1.12rem', marginBottom: '0.45rem' }}>{feat.title}</h3>
                      <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>{feat.desc}</p>
                    </div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-forest-800)', marginTop: '0.5rem' }}>
                      Open module <ArrowRight size={15} />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How MANDISETU Works in 4 Steps */}
      <section className="page-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('landing.howTitle')}</h2>
          </div>
          <div className="grid grid-4">
            {[
              { title: t('landing.step1Title'), desc: t('landing.step1Desc') },
              { title: t('landing.step2Title'), desc: t('landing.step2Desc') },
              { title: t('landing.step3Title'), desc: t('landing.step3Desc') },
              { title: t('landing.step4Title'), desc: t('landing.step4Desc') },
            ].map((s, i) => (
              <Card key={i} style={{ borderTop: '4px solid var(--color-forest-800)' }}>
                <h3 style={{ fontSize: '1.08rem', color: 'var(--color-forest-950)' }}>{s.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', margin: 0 }}>{s.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Role Benefits */}
      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('landing.rolesTitle')}</h2>
          </div>
          <div className="grid grid-3">
            {[
              { title: t('landing.farmerBenefitTitle'), points: farmerPts, cta: '/dashboard', roleLabel: t('dashboard.farmerRole') },
              { title: t('landing.fpoBenefitTitle'), points: fpoPts, cta: '/collective-selling', roleLabel: t('nav.collectiveSelling') },
              { title: t('landing.buyerBenefitTitle'), points: buyerPts, cta: '/buyers', roleLabel: t('nav.buyers') },
            ].map((card, i) => (
              <Card key={i}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.85rem', color: 'var(--color-forest-900)' }}>{card.title}</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {Array.isArray(card.points) && card.points.map((pt, j) => (
                    <li key={j} style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start', fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>
                      <CheckCircle2 size={18} color="var(--color-agri-600)" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <Link to={card.cta}>
                  <Button variant="secondary" size="sm">{card.roleLabel} <ArrowRight size={14} /></Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Transparency */}
      <section className="page-section" style={{ background: 'var(--color-bg-secondary)', borderTop: '1px solid var(--color-border-subtle)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t('landing.trustEyebrow')}</span>
            <h2 className="section-title">{t('landing.trustTitle')}</h2>
          </div>

          <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
            {Array.isArray(trustCards) && trustCards.map((tc, idx) => (
              <Card key={idx}>
                <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>{tc.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', margin: 0 }}>{tc.desc}</p>
              </Card>
            ))}
          </div>

          <TransparentDataCenterWidget />
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section">
        <div className="container" style={{ maxWidth: '900px' }}>
          <div className="section-header" style={{ textAlign: 'center' }}>
            <h2 className="section-title">{t('landing.faqTitle')}</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {Array.isArray(faqs) && faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Card key={idx} style={{ padding: '1rem 1.25rem' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontWeight: 700,
                      fontSize: '1.02rem',
                      color: 'var(--color-forest-950)',
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 200ms ease',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <p style={{ marginTop: '0.75rem', marginBottom: 0, fontSize: '0.94rem', color: 'var(--color-text-secondary)' }}>
                      {faq.a}
                    </p>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
