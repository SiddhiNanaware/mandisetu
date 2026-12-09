import React from 'react';
import { PackageCheck, Download, ArrowRightCircle, CheckCircle2 } from 'lucide-react';
import { Card, Button, Badge, DataStatusBadge, DemoBanner } from '../components/ui';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { orderService } from '../services/orderService';
import { COMMODITIES } from '../data/commodities';
import { formatINR } from '../utils/formatters';

export function OrdersPage() {
  const { t, getCommodityName } = useLanguage();
  const { orders, advanceOrderStep } = useAppData();
  const { showToast } = useToast();
  const steps = orderService.getOrderSteps();

  const handleDownloadReceipt = (order, commodityName) => {
    const content = orderService.generateDemoReceiptText(order, commodityName);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${order.id}-DEMO-RECEIPT.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Downloaded demo receipt for ${order.id}`, 'success');
  };

  return (
    <div className="page-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <PackageCheck size={14} /> 8-Stage Trade Lifecycle
          </span>
          <h1 className="section-title">{t('ordersPage.title')}</h1>
          <p className="section-subtitle">{t('ordersPage.subtitle')}</p>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <DemoBanner>
            All orders and receipts below are clearly labelled <strong>DEMO</strong>. No real financial settlements or logistics dispatches are triggered.
          </DemoBanner>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {orders.map((order) => {
            const comm = COMMODITIES.find((c) => c.id === order.commodityId);
            const commName = getCommodityName(comm);
            const estTotal = order.quantityQtl * order.agreedPricePerQtl;
            const currentStage = steps[order.currentStepIndex];

            return (
              <Card key={order.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                      <span className="ms-mono" style={{ fontWeight: 800, color: 'var(--color-forest-900)' }}>{order.id}</span>
                      <DataStatusBadge status={order.dataStatus} />
                      <Badge variant={order.currentStepIndex === steps.length - 1 ? 'success' : 'info'}>
                        {currentStage}
                      </Badge>
                    </div>
                    <h2 style={{ fontSize: '1.3rem', marginBottom: '0.2rem' }}>
                      {commName} ({order.variety}) — {order.quantityQtl} Quintals
                    </h2>
                    <div style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
                      Seller: {order.sellerName} → Buyer: <strong>{order.buyerName}</strong> ({order.buyerStatus})
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                    {order.currentStepIndex < steps.length - 1 && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          advanceOrderStep(order.id);
                          showToast(`Advanced ${order.id} to next demo milestone`, 'info');
                        }}
                      >
                        <ArrowRightCircle size={15} /> {t('ordersPage.advanceStep')}
                      </Button>
                    )}
                    <Button variant="primary" size="sm" onClick={() => handleDownloadReceipt(order, commName)}>
                      <Download size={15} /> {t('ordersPage.downloadReceipt')}
                    </Button>
                  </div>
                </div>

                {/* Summary Strip */}
                <div className="grid grid-4" style={{ gap: '0.75rem', marginBottom: '1.2rem' }}>
                  <div style={{ padding: '0.75rem', background: 'var(--color-bg-secondary)', borderRadius: '10px' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Agreed Rate (Demo)</div>
                    <div className="ms-mono" style={{ fontWeight: 800 }}>{formatINR(order.agreedPricePerQtl)}/qtl</div>
                  </div>
                  <div style={{ padding: '0.75rem', background: 'var(--color-agri-50)', borderRadius: '10px' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Est. Gross Total</div>
                    <div className="ms-mono" style={{ fontWeight: 800, color: 'var(--color-forest-900)' }}>{formatINR(estTotal)}</div>
                  </div>
                  <div style={{ padding: '0.75rem', background: 'var(--color-bg-secondary)', borderRadius: '10px' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Pickup</div>
                    <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{order.pickupLocation}</div>
                  </div>
                  <div style={{ padding: '0.75rem', background: 'var(--color-bg-secondary)', borderRadius: '10px' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Destination</div>
                    <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{order.destinationMarket}</div>
                  </div>
                </div>

                {/* 8-Step Progress Bar */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))', gap: '0.5rem', marginBottom: '1.25rem' }}>
                  {steps.map((step, idx) => {
                    const completed = idx <= order.currentStepIndex;
                    const current = idx === order.currentStepIndex;
                    return (
                      <div
                        key={step}
                        style={{
                          padding: '0.55rem 0.65rem',
                          borderRadius: '8px',
                          background: current ? 'var(--color-forest-900)' : completed ? 'var(--color-agri-100)' : 'var(--color-bg-secondary)',
                          color: current ? 'var(--color-text-inverse)' : completed ? 'var(--color-forest-950)' : 'var(--color-text-muted)',
                          fontSize: '0.77rem',
                          fontWeight: completed ? 700 : 500,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        <CheckCircle2 size={13} style={{ flexShrink: 0 }} />
                        <span>{idx + 1}. {step}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Order Event Timeline */}
                <div style={{ borderTop: '1px solid var(--color-border-subtle)', paddingTop: '0.9rem' }}>
                  <strong style={{ fontSize: '0.9rem', display: 'block', marginBottom: '0.6rem' }}>Order Timeline (Demo)</strong>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {order.timeline.map((ev, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', fontSize: '0.84rem', flexWrap: 'wrap' }}>
                        <div>
                          <strong style={{ color: 'var(--color-forest-900)' }}>{ev.step}:</strong>{' '}
                          <span style={{ color: 'var(--color-text-secondary)' }}>{ev.note}</span>
                        </div>
                        <span className="ms-mono" style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)' }}>{ev.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
