import React, { useState, useMemo } from 'react';
import { Search, MapPin, PhoneCall, Gavel, ShieldAlert } from 'lucide-react';
import { Card, Button, Badge, DataStatusBadge, DemoBanner, Modal, EmptyState } from '../components/ui';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { buyerService } from '../services/buyerService';
import { COMMODITIES } from '../data/commodities';

export function BuyersPage() {
  const { t, getCommodityName } = useLanguage();
  const { createBuyerContactRequest } = useAppData();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [commodityId, setCommodityId] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [contactBuyer, setContactBuyer] = useState(null);
  const [reqForm, setReqForm] = useState({ sellerName: 'Ramesh Pawar', commodityId: 'onion', quantityQtl: 25, message: '' });

  const buyers = useMemo(
    () => buyerService.getBuyers({ search, commodityId, status: statusFilter }),
    [search, commodityId, statusFilter]
  );

  const handleSendRequest = (e) => {
    e.preventDefault();
    if (!reqForm.sellerName.trim() || Number(reqForm.quantityQtl) <= 0) {
      showToast(t('validation.positiveNumber'), 'error');
      return;
    }
    createBuyerContactRequest({
      buyerName: contactBuyer.businessName,
      ...reqForm,
    });
    setContactBuyer(null);
    showToast(`Demo contact inquiry logged for ${contactBuyer.businessName}`, 'success');
  };

  return (
    <div className="page-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Transparent Buyer Discovery</span>
          <h1 className="section-title">{t('buyersPage.title')}</h1>
          <p className="section-subtitle">{t('buyersPage.subtitle')}</p>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <DemoBanner>
            <ShieldAlert size={16} style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }} />
            {t('buyersPage.verificationNote')}
          </DemoBanner>
        </div>

        {/* Filters */}
        <Card style={{ marginBottom: '1.5rem' }}>
          <div className="grid grid-3" style={{ gap: '0.85rem' }}>
            <div className="ms-field">
              <label className="ms-label">Search Buyer / City</label>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input
                  type="text"
                  className="ms-input"
                  style={{ paddingLeft: '2.2rem' }}
                  placeholder="Business name, location..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="ms-field">
              <label className="ms-label">{t('common.commodity')}</label>
              <select className="ms-select" value={commodityId} onChange={(e) => setCommodityId(e.target.value)}>
                <option value="">{t('common.all')}</option>
                {COMMODITIES.map((c) => (
                  <option key={c.id} value={c.id}>{getCommodityName(c)}</option>
                ))}
              </select>
            </div>

            <div className="ms-field">
              <label className="ms-label">Verification Label</label>
              <select className="ms-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="">{t('common.all')}</option>
                <option value="Demo Buyer">Demo Buyer</option>
                <option value="Verification Pending">Verification Pending</option>
              </select>
            </div>
          </div>
        </Card>

        {buyers.length === 0 ? (
          <EmptyState
            icon={Search}
            title={t('common.noResults')}
            description={t('common.noResultsHint')}
          />
        ) : (
          <div className="grid grid-2">
            {buyers.map((buyer) => (
              <Card key={buyer.id} interactive>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: '0.2rem' }}>{buyer.businessName}</h3>
                    <div style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)' }}>
                      {buyer.buyerType} • Contact: {buyer.contactPerson}
                    </div>
                  </div>
                  <DataStatusBadge status={buyer.verificationStatus} />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '0.85rem' }}>
                  <MapPin size={15} /> {buyer.location}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.85rem' }}>
                  {buyer.interestedCommodities.map((cid) => {
                    const comm = COMMODITIES.find((c) => c.id === cid);
                    return <Badge key={cid} variant="success">{getCommodityName(comm)}</Badge>;
                  })}
                </div>

                <div style={{ background: 'var(--color-bg-secondary)', borderRadius: '10px', padding: '0.85rem', fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', marginBottom: '1rem' }}>
                  <div><strong>Required Qty:</strong> {buyer.requiredQuantityRange}</div>
                  <div><strong>Grade Needs:</strong> {buyer.gradeRequirements}</div>
                  <div><strong>Terms:</strong> {buyer.paymentTermNote}</div>
                  <div style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>{buyer.demoActivityPlaceholder}</div>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <Button variant="primary" size="sm" onClick={() => setContactBuyer(buyer)}>
                    <PhoneCall size={15} /> {t('buyersPage.contactBtn')}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => showToast(`Invite sent to ${buyer.businessName} (Demo Collective Sauda)`, 'info')}
                  >
                    <Gavel size={15} /> {t('buyersPage.bidBtn')}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        <Modal
          isOpen={Boolean(contactBuyer)}
          onClose={() => setContactBuyer(null)}
          title={contactBuyer ? `Contact Request: ${contactBuyer.businessName}` : ''}
        >
          <form onSubmit={handleSendRequest} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div className="ms-field">
              <label className="ms-label">Farmer / FPO Name *</label>
              <input className="ms-input" value={reqForm.sellerName} onChange={(e) => setReqForm({ ...reqForm, sellerName: e.target.value })} />
            </div>
            <div className="grid grid-2" style={{ gap: '0.75rem' }}>
              <div className="ms-field">
                <label className="ms-label">{t('common.commodity')}</label>
                <select className="ms-select" value={reqForm.commodityId} onChange={(e) => setReqForm({ ...reqForm, commodityId: e.target.value })}>
                  {COMMODITIES.map((c) => (
                    <option key={c.id} value={c.id}>{getCommodityName(c)}</option>
                  ))}
                </select>
              </div>
              <div className="ms-field">
                <label className="ms-label">Available Qty (qtl) *</label>
                <input type="number" min="1" className="ms-input" value={reqForm.quantityQtl} onChange={(e) => setReqForm({ ...reqForm, quantityQtl: e.target.value })} />
              </div>
            </div>
            <div className="ms-field">
              <label className="ms-label">Note on Grade / Pickup Date</label>
              <textarea className="ms-textarea" rows={3} value={reqForm.message} onChange={(e) => setReqForm({ ...reqForm, message: e.target.value })} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
              <Button variant="outline" onClick={() => setContactBuyer(null)}>{t('common.cancel')}</Button>
              <Button type="submit" variant="primary">{t('common.submit')}</Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
