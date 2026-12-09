import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Sparkles, Mic, AlertCircle, Users, HelpCircle, CheckCircle2 } from 'lucide-react';
import { Card, Button, Badge, DataStatusBadge, DemoBanner } from '../components/ui';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { recommendationService } from '../services/recommendationService';
import { PICKUP_HUBS } from '../utils/calculations';
import { formatINR } from '../utils/formatters';

export function SmartAdvisorPage() {
  const { language, t, getCommodityName } = useLanguage();
  const { showToast } = useToast();
  const [query, setQuery] = useState('Where should I sell 20 quintals of onion near Pune?');
  const [pickupHubId, setPickupHubId] = useState(PICKUP_HUBS[0].id);
  const [micActive, setMicActive] = useState(false);

  const [history, setHistory] = useState(() => [
    recommendationService.generateContextualAdvice({
      query: 'Where should I sell 20 quintals of onion near Pune?',
      pickupHubId: PICKUP_HUBS[0].id,
      language: 'en',
    }),
  ]);

  const suggested = t('advisorPage.suggestedQuestions');

  const handleAsk = (textToAsk = query) => {
    if (!textToAsk.trim()) {
      showToast(t('validation.required'), 'error');
      return;
    }
    const response = recommendationService.generateContextualAdvice({
      query: textToAsk,
      pickupHubId,
      language,
    });
    setHistory((prev) => [response, ...prev]);
    setQuery('');
  };

  const handleSimulatedMic = () => {
    setMicActive(true);
    setTimeout(() => {
      setMicActive(false);
      const sample = Array.isArray(suggested) ? suggested[0] : 'Where should I sell 20 quintals of onion near Pune?';
      setQuery(sample);
      showToast('Simulated voice prompt filled (Prototype UI — no real speech recognition active)', 'info');
    }, 1100);
  };

  return (
    <div className="page-section">
      <div className="container">
        <div className="section-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <span className="section-eyebrow">
                <Sparkles size={14} /> Gemini-Ready Contextual Advisor
              </span>
              <h1 className="section-title">{t('advisorPage.title')}</h1>
              <p className="section-subtitle">{t('advisorPage.subtitle')}</p>
            </div>
            <DataStatusBadge status={t('advisorPage.badge')} />
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <DemoBanner>{t('advisorPage.disclaimer')}</DemoBanner>
        </div>

        <div className="grid grid-sidebar">
          {/* Chat & Responses Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Card>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAsk();
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
              >
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <input
                      type="text"
                      className="ms-input"
                      placeholder={t('advisorPage.inputPlaceholder')}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>
                  <select
                    aria-label="Pickup Location"
                    className="ms-select"
                    style={{ width: '230px' }}
                    value={pickupHubId}
                    onChange={(e) => setPickupHubId(e.target.value)}
                  >
                    {PICKUP_HUBS.map((h) => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Button
                    variant={micActive ? 'gold' : 'outline'}
                    onClick={handleSimulatedMic}
                    className={micActive ? 'voice-listening' : ''}
                  >
                    <Mic size={16} />
                    {micActive ? 'Simulating Mic...' : 'Voice Prompt (Simulated UI)'}
                  </Button>
                  <Button type="submit" variant="primary">
                    <Send size={16} /> {t('advisorPage.askBtn')}
                  </Button>
                </div>
              </form>
            </Card>

            {/* Advisor Response Cards */}
            {history.map((item) => (
              <Card key={item.id} style={{ borderLeft: '4px solid var(--color-forest-800)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>Farmer Question</div>
                    <h3 style={{ fontSize: '1.12rem', margin: '0.15rem 0 0' }}>"{item.query}"</h3>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <DataStatusBadge status="DEMO DATA CONTEXT" />
                    <DataStatusBadge status="AI SUGGESTION PREVIEW" />
                  </div>
                </div>

                {/* AI Summary Block */}
                <div
                  style={{
                    background: 'var(--color-info-100)',
                    border: '1px solid rgba(28,91,140,0.2)',
                    borderRadius: '12px',
                    padding: '1rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 700, color: 'var(--color-info-700)', marginBottom: '0.4rem', fontSize: '0.88rem' }}>
                    <Sparkles size={15} /> {t('advisorPage.aiReasoningLabel')}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>
                    {item.summaryText}
                  </p>
                </div>

                {/* Grounded Market Context Table */}
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                    <strong style={{ fontSize: '0.9rem' }}>
                      {t('advisorPage.verifiedContextLabel')}: {getCommodityName(item.commodity)} ({item.quantityQtl} qtl)
                    </strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                      Date: {item.dataDate} • Source: {item.dataSource}
                    </span>
                  </div>
                  <div className="ms-table-wrap">
                    <table className="ms-table">
                      <thead>
                        <tr>
                          <th>Market</th>
                          <th>Rate (Demo)</th>
                          <th>Freight + Handling</th>
                          <th>Est. Net Realization</th>
                        </tr>
                      </thead>
                      <tbody>
                        {item.comparisons.slice(0, 4).map((c, idx) => (
                          <tr key={c.marketId} className={idx === 0 ? 'ms-row-highlight' : ''}>
                            <td>
                              <strong>{c.marketName}</strong>
                              <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)' }}>{c.distanceKm} km • {c.grade}</div>
                            </td>
                            <td className="ms-mono">{formatINR(c.modalPricePerQtl)}/qtl</td>
                            <td className="ms-mono" style={{ color: 'var(--color-danger-700)' }}>-{formatINR(c.totalExpenses)}</td>
                            <td className="ms-mono" style={{ fontWeight: 800, color: 'var(--color-forest-900)' }}>{formatINR(c.netRealization)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Collective Tip + Missing Information */}
                <div className="grid grid-2" style={{ gap: '0.85rem' }}>
                  <div style={{ padding: '0.85rem', background: 'var(--color-agri-50)', borderRadius: '10px', border: '1px solid var(--color-border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.86rem', color: 'var(--color-forest-900)', marginBottom: '0.35rem' }}>
                      <Users size={15} /> {t('advisorPage.collectiveTipLabel')}
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)', margin: '0 0 0.5rem' }}>
                      {item.shouldSuggestCollective
                        ? `Lot size (${item.quantityQtl} qtl) is below typical full-truckload threshold. Exploring FPO Collective Sauda could improve freight efficiency.`
                        : `Lot size (${item.quantityQtl} qtl) supports direct bulk negotiation or FPO lot listing.`}
                    </p>
                    <Link to="/collective-selling">
                      <Badge variant="success">Explore Collective Sauda →</Badge>
                    </Link>
                  </div>

                  <div style={{ padding: '0.85rem', background: 'var(--color-bg-secondary)', borderRadius: '10px', border: '1px solid var(--color-border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.86rem', marginBottom: '0.35rem' }}>
                      <HelpCircle size={15} /> {t('advisorPage.missingInfoLabel')}
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                      {item.missingInfo.map((m, idx) => (
                        <li key={idx}>{m}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Right Sidebar: Suggested Questions & Guardrails */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Card>
              <h3 style={{ fontSize: '1.08rem', marginBottom: '0.75rem' }}>{t('advisorPage.suggestedTitle')}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {Array.isArray(suggested) && suggested.map((sq, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAsk(sq)}
                    style={{
                      textAlign: 'left',
                      padding: '0.75rem 0.9rem',
                      borderRadius: '10px',
                      border: '1px solid var(--color-border-subtle)',
                      background: 'var(--color-bg-primary)',
                      cursor: 'pointer',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      color: 'var(--color-forest-900)',
                    }}
                  >
                    {sq}
                  </button>
                ))}
              </div>
            </Card>

            <Card variant="soft">
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.65rem' }}>Critical AI Guardrails</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                {[
                  'Gemini never invents mandi prices or fabricates sources.',
                  'All net realization math runs strictly in backend application logic.',
                  'Verified market facts are always separated from AI suggestions.',
                  'API keys stay exclusively in future Python Flask backend.',
                ].map((rule, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={16} color="var(--color-agri-600)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '0.85rem', display: 'flex', gap: '0.4rem', alignItems: 'center', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                <AlertCircle size={14} /> Prototype uses deterministic sample engine.
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
