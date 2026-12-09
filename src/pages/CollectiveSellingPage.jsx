import React, { useState } from 'react';
import {
  Users,
  PlusCircle,
  Gavel,
  CheckCircle2,
  MapPin,
  Package,
  UserPlus,
} from 'lucide-react';
import { Card, Button, Badge, DataStatusBadge, DemoBanner, Modal } from '../components/ui';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { collectiveSellingService } from '../services/collectiveSellingService';
import { COMMODITIES } from '../data/commodities';
import { formatINR } from '../utils/formatters';

export function CollectiveSellingPage() {
  const { t, getCommodityName } = useLanguage();
  const { lots, createCollectiveLot, addContributionToLot, submitBidToLot, selectOfferForLot } = useAppData();
  const { showToast } = useToast();

  const stages = collectiveSellingService.getStages();
  const [selectedLotId, setSelectedLotId] = useState(lots[0]?.id || '');

  // Modals
  const [createOpen, setCreateOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);
  const [bidOpen, setBidOpen] = useState(false);

  // Create Lot Form
  const [lotForm, setLotForm] = useState({
    fpoName: 'Shivneri Farmer Producer Co. Ltd.',
    fpoLocation: 'Junnar Cluster, Pune',
    commodityId: 'onion',
    variety: 'Red Nashik',
    grade: 'Grade A (Export)',
    pickupLocation: 'Narayangaon Collection Center',
    targetQuantityQtl: 100,
    initialFarmerName: '',
    initialVillage: '',
    initialQtyQtl: 20,
  });

  // Contribution Form
  const [contribForm, setContribForm] = useState({ farmerName: '', village: '', quantityQtl: 15, note: '' });

  // Bid Form
  const [bidForm, setBidForm] = useState({
    buyerName: 'Sahyadri Fresh Exports Pvt. Ltd.',
    pricePerQtl: 2720,
    pickupIncluded: true,
    notes: 'Farm-gate weighbridge & 48-hr digital settlement (Demo)',
  });

  const activeLot = lots.find((l) => l.id === selectedLotId) || lots[0];
  const metrics = activeLot ? collectiveSellingService.computeLotMetrics(activeLot) : null;
  const activeCommodity = activeLot ? COMMODITIES.find((c) => c.id === activeLot.commodityId) : null;

  const handleCreateLot = (e) => {
    e.preventDefault();
    if (!lotForm.fpoName.trim() || !lotForm.pickupLocation.trim() || Number(lotForm.targetQuantityQtl) <= 0) {
      showToast(t('validation.required'), 'error');
      return;
    }
    const created = createCollectiveLot(lotForm);
    setSelectedLotId(created.id);
    setCreateOpen(false);
    showToast(`Created demo collective lot ${created.id}`, 'success');
  };

  const handleAddContribution = (e) => {
    e.preventDefault();
    if (!contribForm.farmerName.trim() || Number(contribForm.quantityQtl) <= 0) {
      showToast(t('validation.positiveNumber'), 'error');
      return;
    }
    addContributionToLot(activeLot.id, contribForm);
    setContribForm({ farmerName: '', village: '', quantityQtl: 15, note: '' });
    setJoinOpen(false);
    showToast('Added farmer contribution to collective lot (Demo)', 'success');
  };

  const handleSubmitBid = (e) => {
    e.preventDefault();
    if (!bidForm.buyerName.trim() || Number(bidForm.pricePerQtl) <= 0) {
      showToast(t('validation.positiveNumber'), 'error');
      return;
    }
    submitBidToLot(activeLot.id, { ...bidForm, buyerStatus: 'Demo Buyer' });
    setBidOpen(false);
    showToast('Demo buyer bid submitted to collective lot', 'success');
  };

  return (
    <div className="page-section">
      <div className="container">
        <div className="section-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <span className="section-eyebrow">
                <Users size={14} /> FPO Pooling & Bulk Bargaining
              </span>
              <h1 className="section-title">{t('collectivePage.title')}</h1>
              <p className="section-subtitle">{t('collectivePage.subtitle')}</p>
            </div>
            <Button variant="primary" onClick={() => setCreateOpen(true)}>
              <PlusCircle size={18} /> {t('collectivePage.createLotBtn')}
            </Button>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <DemoBanner>{t('collectivePage.demoWarning')}</DemoBanner>
        </div>

        {/* Lot Selector Cards */}
        <div className="grid grid-3" style={{ marginBottom: '1.5rem' }}>
          {lots.map((lot) => {
            const m = collectiveSellingService.computeLotMetrics(lot);
            const comm = COMMODITIES.find((c) => c.id === lot.commodityId);
            const isSelected = activeLot?.id === lot.id;
            return (
              <Card
                key={lot.id}
                interactive
                onClick={() => setSelectedLotId(lot.id)}
                style={{
                  cursor: 'pointer',
                  border: isSelected ? '2px solid var(--color-forest-800)' : '1px solid var(--color-border-subtle)',
                  background: isSelected ? 'var(--color-agri-50)' : 'var(--color-bg-card)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span className="ms-mono" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-forest-700)' }}>{lot.id}</span>
                  <DataStatusBadge status={lot.dataStatus} />
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>
                  {getCommodityName(comm)} — {lot.variety}
                </h3>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: '0.65rem' }}>
                  {lot.fpoName}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.3rem' }}>
                  <span>Pooled: <strong>{m.totalContributedQtl} / {lot.targetQuantityQtl} qtl</strong></span>
                  <span className="ms-mono" style={{ fontWeight: 700 }}>{m.fillPercent}%</span>
                </div>
                <div style={{ height: '7px', background: '#dfd8c8', borderRadius: '999px', overflow: 'hidden', marginBottom: '0.65rem' }}>
                  <div style={{ height: '100%', width: `${m.fillPercent}%`, background: 'var(--color-agri-600)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  <span>{lot.contributions.length} farmers</span>
                  <span>{lot.bids.length} demo bids</span>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Active Lot Detail Workspace */}
        {activeLot && metrics && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Header & Actions */}
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                    <Badge variant="neutral">{activeLot.grade}</Badge>
                    <DataStatusBadge status="DEMO SIMULATION" />
                  </div>
                  <h2 style={{ fontSize: '1.45rem', marginBottom: '0.25rem' }}>
                    {getCommodityName(activeCommodity)} ({activeLot.variety}) — {activeLot.fpoName}
                  </h2>
                  <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MapPin size={15} /> {activeLot.pickupLocation}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Package size={15} /> Combined Pool: <strong>{metrics.totalContributedQtl} qtl</strong>
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <Button variant="secondary" onClick={() => setJoinOpen(true)}>
                    <UserPlus size={16} /> {t('collectivePage.joinLotBtn')}
                  </Button>
                  <Button variant="gold" onClick={() => setBidOpen(true)}>
                    <Gavel size={16} /> {t('collectivePage.placeBidBtn')}
                  </Button>
                </div>
              </div>

              {/* 7-Step Visual Progress Tracker */}
              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--color-border-subtle)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.85rem' }}>
                  {t('collectivePage.stagesTitle')}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))', gap: '0.6rem' }}>
                  {stages.map((st, idx) => {
                    const done = idx <= activeLot.stageIndex;
                    const current = idx === activeLot.stageIndex;
                    return (
                      <div
                        key={st}
                        style={{
                          padding: '0.65rem 0.7rem',
                          borderRadius: '10px',
                          background: current ? 'var(--color-forest-900)' : done ? 'var(--color-agri-100)' : 'var(--color-bg-secondary)',
                          color: current ? 'var(--color-text-inverse)' : done ? 'var(--color-forest-950)' : 'var(--color-text-muted)',
                          border: current ? '1.5px solid var(--color-gold-400)' : '1px solid var(--color-border-subtle)',
                          fontSize: '0.8rem',
                          fontWeight: done ? 700 : 500,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                        }}
                      >
                        <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
                        <span>{st}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>

            {/* Member Contributions & Payout Breakdown + Buyer Bids */}
            <div className="grid grid-sidebar">
              <Card>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.12rem' }}>{t('collectivePage.contributionsTitle')}</h3>
                  {metrics.activeBid && (
                    <Badge variant="success">
                      Est. Pool Rate: {formatINR(metrics.activeBid.pricePerQtl)}/qtl (Demo)
                    </Badge>
                  )}
                </div>

                <div className="ms-table-wrap">
                  <table className="ms-table">
                    <thead>
                      <tr>
                        <th>Farmer</th>
                        <th>Quantity</th>
                        <th>Lot Share</th>
                        <th>Est. Gross</th>
                        <th>Est. Net Payout (-1.5% FPO fee)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {metrics.memberPayouts.map((m) => (
                        <tr key={m.id}>
                          <td>
                            <strong>{m.farmerName}</strong>
                            <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)' }}>
                              {m.village} • {m.moistureOrQualityNote}
                            </div>
                          </td>
                          <td className="ms-mono">{m.quantityQtl} qtl</td>
                          <td className="ms-mono">{m.sharePct}%</td>
                          <td className="ms-mono">{metrics.activeBid ? formatINR(m.estimatedMemberGross) : 'Awaiting bid'}</td>
                          <td className="ms-mono" style={{ fontWeight: 700, color: 'var(--color-forest-900)' }}>
                            {metrics.activeBid ? formatINR(m.estimatedNetPayout) : '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{ marginTop: '0.75rem', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                  Transparent payout split calculated in application logic. No real payouts occur in demo mode.
                </div>
              </Card>

              {/* Buyer Bids Comparison */}
              <Card>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.85rem' }}>{t('collectivePage.bidsTitle')}</h3>
                {activeLot.bids.length === 0 ? (
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
                    {t('collectivePage.noBids')}
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {[...activeLot.bids]
                      .sort((a, b) => b.pricePerQtl - a.pricePerQtl)
                      .map((bid) => {
                        const isSelected = activeLot.selectedBidId === bid.id;
                        return (
                          <div
                            key={bid.id}
                            style={{
                              padding: '0.9rem',
                              borderRadius: '12px',
                              border: isSelected ? '2px solid var(--color-forest-800)' : '1px solid var(--color-border-subtle)',
                              background: isSelected ? 'var(--color-agri-50)' : 'var(--color-bg-primary)',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.4rem' }}>
                              <div>
                                <strong>{bid.buyerName}</strong>
                                <div style={{ marginTop: '0.2rem' }}>
                                  <DataStatusBadge status={bid.buyerStatus} />
                                </div>
                              </div>
                              <div className="ms-mono" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-forest-900)' }}>
                                {formatINR(bid.pricePerQtl)}/qtl
                              </div>
                            </div>
                            <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', margin: '0.35rem 0 0.65rem' }}>
                              {bid.notes} • {bid.pickupIncluded ? 'Pickup included' : 'Ex-farm'}
                            </p>
                            {isSelected ? (
                              <Badge variant="success">Selected by FPO Coordinator (Demo)</Badge>
                            ) : (
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                  selectOfferForLot(activeLot.id, bid.id);
                                  showToast('Offer selected in demo FPO workflow', 'success');
                                }}
                              >
                                {t('collectivePage.acceptBidBtn')}
                              </Button>
                            )}
                          </div>
                        );
                      })}
                  </div>
                )}
              </Card>
            </div>
          </div>
        )}

        {/* Create Collective Lot Modal */}
        <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title={t('collectivePage.createLotBtn')}>
          <form onSubmit={handleCreateLot} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="ms-field">
              <label className="ms-label">FPO Name *</label>
              <input className="ms-input" value={lotForm.fpoName} onChange={(e) => setLotForm({ ...lotForm, fpoName: e.target.value })} />
            </div>
            <div className="grid grid-2" style={{ gap: '0.75rem' }}>
              <div className="ms-field">
                <label className="ms-label">{t('common.commodity')}</label>
                <select
                  className="ms-select"
                  value={lotForm.commodityId}
                  onChange={(e) => {
                    const c = COMMODITIES.find((item) => item.id === e.target.value);
                    setLotForm({ ...lotForm, commodityId: e.target.value, variety: c?.varieties[0] || '', grade: c?.grades[0] || '' });
                  }}
                >
                  {COMMODITIES.map((c) => (
                    <option key={c.id} value={c.id}>{getCommodityName(c)}</option>
                  ))}
                </select>
              </div>
              <div className="ms-field">
                <label className="ms-label">Target Lot Size (qtl) *</label>
                <input type="number" min="10" className="ms-input" value={lotForm.targetQuantityQtl} onChange={(e) => setLotForm({ ...lotForm, targetQuantityQtl: e.target.value })} />
              </div>
            </div>
            <div className="ms-field">
              <label className="ms-label">Pickup Collection Center *</label>
              <input className="ms-input" value={lotForm.pickupLocation} onChange={(e) => setLotForm({ ...lotForm, pickupLocation: e.target.value })} />
            </div>
            <div className="grid grid-2" style={{ gap: '0.75rem' }}>
              <div className="ms-field">
                <label className="ms-label">First Farmer Name (Optional)</label>
                <input className="ms-input" placeholder="e.g. Suresh More" value={lotForm.initialFarmerName} onChange={(e) => setLotForm({ ...lotForm, initialFarmerName: e.target.value })} />
              </div>
              <div className="ms-field">
                <label className="ms-label">Initial Qty (qtl)</label>
                <input type="number" min="1" className="ms-input" value={lotForm.initialQtyQtl} onChange={(e) => setLotForm({ ...lotForm, initialQtyQtl: e.target.value })} />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>{t('common.cancel')}</Button>
              <Button type="submit" variant="primary">{t('common.submit')}</Button>
            </div>
          </form>
        </Modal>

        {/* Add Contribution Modal */}
        <Modal isOpen={joinOpen} onClose={() => setJoinOpen(false)} title={t('collectivePage.joinLotBtn')}>
          <form onSubmit={handleAddContribution} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="ms-field">
              <label className="ms-label">Farmer Name *</label>
              <input className="ms-input" placeholder="e.g. Ganesh Kale" value={contribForm.farmerName} onChange={(e) => setContribForm({ ...contribForm, farmerName: e.target.value })} />
            </div>
            <div className="grid grid-2" style={{ gap: '0.75rem' }}>
              <div className="ms-field">
                <label className="ms-label">Village</label>
                <input className="ms-input" placeholder="e.g. Otur" value={contribForm.village} onChange={(e) => setContribForm({ ...contribForm, village: e.target.value })} />
              </div>
              <div className="ms-field">
                <label className="ms-label">Quantity (qtl) *</label>
                <input type="number" min="1" className="ms-input" value={contribForm.quantityQtl} onChange={(e) => setContribForm({ ...contribForm, quantityQtl: e.target.value })} />
              </div>
            </div>
            <div className="ms-field">
              <label className="ms-label">Quality / Moisture Note</label>
              <input className="ms-input" placeholder="e.g. Dry cured, sorted" value={contribForm.note} onChange={(e) => setContribForm({ ...contribForm, note: e.target.value })} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
              <Button variant="outline" onClick={() => setJoinOpen(false)}>{t('common.cancel')}</Button>
              <Button type="submit" variant="primary">{t('common.submit')}</Button>
            </div>
          </form>
        </Modal>

        {/* Submit Buyer Bid Modal */}
        <Modal isOpen={bidOpen} onClose={() => setBidOpen(false)} title={t('collectivePage.placeBidBtn')}>
          <form onSubmit={handleSubmitBid} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="ms-field">
              <label className="ms-label">Buyer Business Name *</label>
              <input className="ms-input" value={bidForm.buyerName} onChange={(e) => setBidForm({ ...bidForm, buyerName: e.target.value })} />
            </div>
            <div className="ms-field">
              <label className="ms-label">Bid Rate (₹ per Quintal) *</label>
              <input type="number" min="100" className="ms-input" value={bidForm.pricePerQtl} onChange={(e) => setBidForm({ ...bidForm, pricePerQtl: e.target.value })} />
            </div>
            <div className="ms-field">
              <label className="ms-label">Terms & Notes</label>
              <textarea className="ms-textarea" rows={3} value={bidForm.notes} onChange={(e) => setBidForm({ ...bidForm, notes: e.target.value })} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem', marginTop: '0.5rem' }}>
              <Button variant="outline" onClick={() => setBidOpen(false)}>{t('common.cancel')}</Button>
              <Button type="submit" variant="gold">{t('common.submit')}</Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
