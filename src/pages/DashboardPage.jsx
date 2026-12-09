import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserCheck,
  Building2,
  ShoppingBag,
  MapPin,
  TrendingUp,
  Sparkles,
  Users,
  Bell,
  Scale,
  Mic,
  PackageCheck,
  Gavel,
  ShieldCheck,
  LogOut,
  Mail,
  Phone,
} from 'lucide-react';
import { Card, Button, Badge, DataStatusBadge, DemoBanner } from '../components/ui';
import { ReadinessScoreWidget, TransportEstimatorWidget } from '../components/features/FeatureWidgets';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { useToast } from '../context/ToastContext';
import { useMarketData } from '../hooks/useMarketData';
import { COMMODITIES } from '../data/commodities';
import { MARKET_PRICES, MARKETS } from '../data/markets';
import { collectiveSellingService } from '../services/collectiveSellingService';
import { recommendationService } from '../services/recommendationService';
import { formatINR } from '../utils/formatters';

export function DashboardPage() {
  const { role, profile, profileSyncError, isAuthenticated, authLoading, signOut, switchDemoRole } = useAuth();
  const { t, getCommodityName } = useLanguage();
  const { lots, orders, notifications, submitBidToLot } = useAppData();
  const { showToast } = useToast();
  const { connected: dbConnected, supabasePrices } = useMarketData();
  const navigate = useNavigate();

  const [buyerSearch, setBuyerSearch] = useState('');
  const [buyerCommodityFilter, setBuyerCommodityFilter] = useState('');
  const [quickBidRate, setQuickBidRate] = useState(2700);

  const handleLogout = async () => {
    const { error } = await signOut();
    if (error) {
      showToast(error.message || 'Logout failed', 'error');
      return;
    }
    showToast('Logged out successfully.', 'info');
    navigate('/auth');
  };

  return (
    <div className="page-section">
      <div className="container">
        {/* Demo Role Switcher */}
        <Card style={{ marginBottom: '1.5rem', background: 'var(--color-bg-secondary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-forest-800)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {t('dashboard.roleSwitcherTitle')}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)' }}>
                Switch seamlessly between Farmer, FPO Coordinator, and Buyer workspaces.
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Button variant={role === 'farmer' ? 'primary' : 'outline'} size="sm" onClick={() => switchDemoRole('farmer')}>
                <UserCheck size={15} /> {t('dashboard.farmerRole')}
              </Button>
              <Button variant={role === 'fpo' ? 'primary' : 'outline'} size="sm" onClick={() => switchDemoRole('fpo')}>
                <Building2 size={15} /> {t('dashboard.fpoRole')}
              </Button>
              <Button variant={role === 'buyer' ? 'primary' : 'outline'} size="sm" onClick={() => switchDemoRole('buyer')}>
                <ShoppingBag size={15} /> {t('dashboard.buyerRole')}
              </Button>
            </div>
          </div>
        </Card>

        <div style={{ marginBottom: '1.5rem' }}>
          {isAuthenticated && role === 'farmer' ? (
            <DemoBanner>
              <strong>Authenticated Farmer Session Active:</strong> Signed in via Supabase Auth as <strong>{profile.email}</strong>. Market rates, collective pools, and sample orders shown below remain clearly tagged demo datasets.
            </DemoBanner>
          ) : (
            <DemoBanner>
              Logged in with <strong>Demo Role Simulation ({role.toUpperCase()})</strong>. Profile details, market rates, bids, and order entries are sample prototype data.
            </DemoBanner>
          )}
        </div>

        {authLoading ? (
          <Card>
            <p style={{ margin: 0 }}>Loading account session...</p>
          </Card>
        ) : (
          <>
            {/* FARMER DASHBOARD */}
            {role === 'farmer' && (
              <FarmerDashboardView
                profile={profile}
                profileSyncError={profileSyncError}
                lots={lots}
                orders={orders}
                notifications={notifications}
                getCommodityName={getCommodityName}
                t={t}
                dbConnected={dbConnected}
                supabasePrices={supabasePrices}
                onLogout={handleLogout}
              />
            )}

        {/* FPO DASHBOARD */}
        {role === 'fpo' && <FPODashboardView profile={profile} lots={lots} orders={orders} getCommodityName={getCommodityName} />}

        {/* BUYER DASHBOARD */}
        {role === 'buyer' && (
          <BuyerDashboardView
            profile={profile}
            lots={lots}
            orders={orders}
            buyerSearch={buyerSearch}
            setBuyerSearch={setBuyerSearch}
            buyerCommodityFilter={buyerCommodityFilter}
            setBuyerCommodityFilter={setBuyerCommodityFilter}
            quickBidRate={quickBidRate}
            setQuickBidRate={setQuickBidRate}
            submitBidToLot={submitBidToLot}
            showToast={showToast}
            getCommodityName={getCommodityName}
          />
        )}
          </>
        )}
      </div>
    </div>
  );
}

function FarmerDashboardView({ profile, profileSyncError, lots, orders, notifications, getCommodityName, t, dbConnected, supabasePrices, onLogout }) {
  const sampleAdvice = recommendationService.generateContextualAdvice({
    query: 'Where should I sell 20 quintals of onion near Pune?',
    commodityId: 'onion',
    quantityQtl: 20,
    pickupHubId: 'pune-rural',
    language: 'en',
  });

  const recentPrices = (dbConnected && supabasePrices?.length ? supabasePrices : MARKET_PRICES).slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {profileSyncError && profile.isAuthenticatedFarmer && (
        <Card variant="soft" style={{ borderColor: 'rgba(154, 91, 8, 0.35)', background: 'var(--color-warning-100)', color: 'var(--color-warning-700)' }}>
          <strong>Profile Sync Pending (`public.farmer_profiles`):</strong> {profileSyncError}. Your Supabase Auth session is active, and your registration details are preserved in auth metadata until `farmer_profiles` RLS policies for `authenticated` are enabled.
        </Card>
      )}

      {/* Welcome & Profile Card */}
      <Card variant="forest">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              {profile.isAuthenticatedFarmer ? (
                <Badge variant="success">
                  <ShieldCheck size={13} /> Supabase Auth Session
                </Badge>
              ) : (
                <Badge variant="demo">Demo Farmer Workspace</Badge>
              )}
              {profile.hasDbProfile && <Badge variant="success">farmer_profiles Synced</Badge>}
            </div>
            <h1 style={{ fontSize: '1.7rem', marginTop: '0.5rem', marginBottom: '0.3rem', color: 'var(--color-text-inverse)' }}>
              Namaste, {profile.name}
            </h1>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.88rem', opacity: 0.88 }}>
              {profile.email && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Mail size={15} /> {profile.email}
                </span>
              )}
              {profile.mobileNumber && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Phone size={15} /> {profile.mobileNumber}
                </span>
              )}
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <MapPin size={15} /> {profile.location}
              </span>
              {profile.preferredLanguage && <span>• Language: {profile.preferredLanguage}</span>}
              <span>• FPO: {profile.fpoAffiliation}</span>
            </div>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.8rem' }}>
              {profile.preferredCrops.map((cid) => {
                const c = COMMODITIES.find((x) => x.id === cid);
                return <Badge key={cid} variant="success">{getCommodityName(c)}</Badge>;
              })}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
            <Link to="/compare"><Button variant="gold" size="sm"><Scale size={15} /> {t('nav.compare')}</Button></Link>
            <Link to="/krishi-mitra"><Button variant="secondary" size="sm"><Mic size={15} /> {t('nav.krishiMitra')}</Button></Link>
            <Link to="/collective-selling"><Button variant="outline" size="sm"><Users size={15} /> {t('nav.collectiveSelling')}</Button></Link>
            {profile.isAuthenticatedFarmer ? (
              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut size={15} /> {t('nav.logout')}
              </Button>
            ) : (
              <Link to="/auth"><Button variant="outline" size="sm">{t('nav.login')}</Button></Link>
            )}
          </div>
        </div>
      </Card>

      {/* Overview Stats */}
      <div className="grid grid-4">
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Sample Earnings Recorded (Demo)</div>
          <div className="ms-mono" style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--color-forest-900)', margin: '0.2rem 0' }}>
            ₹1,20,600
          </div>
          <DataStatusBadge status="DEMO DATA" />
        </Card>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Active Collective Lots</div>
          <div className="ms-mono" style={{ fontSize: '1.55rem', fontWeight: 800, margin: '0.2rem 0' }}>{lots.length}</div>
          <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>Pooling via FPOs</span>
        </Card>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Open Buyer Offers (Demo)</div>
          <div className="ms-mono" style={{ fontSize: '1.55rem', fontWeight: 800, margin: '0.2rem 0' }}>
            {lots.reduce((sum, l) => sum + l.bids.length, 0)}
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>Across collective pools</span>
        </Card>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Recent Demo Orders</div>
          <div className="ms-mono" style={{ fontSize: '1.55rem', fontWeight: 800, margin: '0.2rem 0' }}>{orders.length}</div>
          <Link to="/orders" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-forest-800)' }}>Track orders →</Link>
        </Card>
      </div>

      {/* Market Overview & Smart Selling Recommendation */}
      <div className="grid grid-sidebar">
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', gap: '0.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.12rem' }}><TrendingUp size={17} style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }} />Recent Market Prices</h3>
              {dbConnected && <Badge variant="success">Supabase DB</Badge>}
            </div>
            <Link to="/market-prices" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--color-forest-800)' }}>View all →</Link>
          </div>
          <div className="ms-table-wrap">
            <table className="ms-table">
              <thead>
                <tr>
                  <th>Commodity</th>
                  <th>Market</th>
                  <th>Modal Rate (Demo)</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentPrices.map((row) => {
                  const comm = row.commodity || COMMODITIES.find((c) => c.id === row.commodityId);
                  const mkt = row.market || MARKETS.find((m) => m.id === row.marketId);
                  return (
                    <tr key={row.id}>
                      <td><strong>{getCommodityName(comm)}</strong><div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{row.variety}</div></td>
                      <td>{mkt?.name}</td>
                      <td className="ms-mono" style={{ fontWeight: 700 }}>{formatINR(row.modalPrice)}/qtl</td>
                      <td className="ms-mono" style={{ fontSize: '0.8rem' }}>{row.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.7rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.12rem' }}><Sparkles size={17} style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }} />Smart Recommendation</h3>
            <DataStatusBadge status="AI PREVIEW" />
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '0.85rem' }}>
            {sampleAdvice.summaryText}
          </p>
          <Link to="/smart-advisor"><Button variant="secondary" size="sm">Open Smart Advisor →</Button></Link>
        </Card>
      </div>

      {/* Readiness Score + Transport Estimator */}
      <div className="grid grid-2">
        <ReadinessScoreWidget commodityId="onion" quantityQtl={20} />
        <TransportEstimatorWidget />
      </div>

      {/* Notifications + Recent Orders */}
      <div className="grid grid-2">
        <Card>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}><Bell size={17} style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }} />Notifications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {notifications.slice(0, 4).map((n) => (
              <div key={n.id} style={{ padding: '0.7rem', borderRadius: '10px', background: 'var(--color-bg-secondary)', fontSize: '0.86rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <strong>{n.title}</strong>
                  <Badge variant="demo">{n.tag}</Badge>
                </div>
                <div style={{ color: 'var(--color-text-secondary)', marginTop: '0.2rem' }}>{n.message}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}><PackageCheck size={17} style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }} />Recent Orders (Demo)</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {orders.map((o) => {
              const comm = COMMODITIES.find((c) => c.id === o.commodityId);
              return (
                <div key={o.id} style={{ padding: '0.8rem', borderRadius: '10px', border: '1px solid var(--color-border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <span className="ms-mono" style={{ fontWeight: 700 }}>{o.id}</span>
                    <DataStatusBadge status={o.dataStatus} />
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{getCommodityName(comm)} — {o.quantityQtl} qtl @ {formatINR(o.agreedPricePerQtl)}/qtl</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Buyer: {o.buyerName}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

function FPODashboardView({ profile, lots, orders, getCommodityName }) {
  const totalPooledQtl = lots.reduce(
    (sum, lot) => sum + lot.contributions.reduce((s, c) => s + Number(c.quantityQtl || 0), 0),
    0
  );
  const totalParticipants = lots.reduce((sum, l) => sum + l.contributions.length, 0);
  const totalBids = lots.reduce((sum, l) => sum + l.bids.length, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Card variant="forest">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <Badge variant="demo">Demo FPO Workspace</Badge>
            <h1 style={{ fontSize: '1.65rem', marginTop: '0.5rem', marginBottom: '0.25rem', color: 'var(--color-text-inverse)' }}>
              {profile.name}
            </h1>
            <div style={{ fontSize: '0.9rem', opacity: 0.88 }}>
              {profile.coordinator} • {profile.location} • {profile.memberCount} Registered Members (Demo)
            </div>
          </div>
          <Link to="/collective-selling">
            <Button variant="gold">Manage Collective Sauda Lots →</Button>
          </Link>
        </div>
      </Card>

      <div className="grid grid-4">
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Total Available Produce (Demo)</div>
          <div className="ms-mono" style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-forest-900)' }}>{totalPooledQtl} qtl</div>
          <DataStatusBadge status="DEMO POOL" />
        </Card>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Member Participation</div>
          <div className="ms-mono" style={{ fontSize: '1.6rem', fontWeight: 800 }}>{totalParticipants} Farmers</div>
          <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>Across {lots.length} active lots</span>
        </Card>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Buyer Bids Received</div>
          <div className="ms-mono" style={{ fontSize: '1.6rem', fontWeight: 800 }}>{totalBids} Bids</div>
          <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>Ready for FPO review</span>
        </Card>
        <Card>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Tracked FPO Orders</div>
          <div className="ms-mono" style={{ fontSize: '1.6rem', fontWeight: 800 }}>{orders.length}</div>
          <Link to="/orders" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-forest-800)' }}>Open tracker →</Link>
        </Card>
      </div>

      {/* Crop-wise Farmer Contributions & Payout Summaries */}
      <Card>
        <h3 style={{ fontSize: '1.15rem', marginBottom: '0.85rem' }}>Collective Lots & Transparent Payout Summary (Demo)</h3>
        <div className="ms-table-wrap">
          <table className="ms-table">
            <thead>
              <tr>
                <th>Lot ID</th>
                <th>Commodity & Grade</th>
                <th>Pooled / Target</th>
                <th>Top Demo Bid</th>
                <th>Est. Gross Pool Value</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {lots.map((lot) => {
                const m = collectiveSellingService.computeLotMetrics(lot);
                const comm = COMMODITIES.find((c) => c.id === lot.commodityId);
                return (
                  <tr key={lot.id}>
                    <td className="ms-mono" style={{ fontWeight: 700 }}>{lot.id}</td>
                    <td>
                      <strong>{getCommodityName(comm)} ({lot.variety})</strong>
                      <div style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)' }}>{lot.grade}</div>
                    </td>
                    <td className="ms-mono">{m.totalContributedQtl} / {lot.targetQuantityQtl} qtl ({m.fillPercent}%)</td>
                    <td className="ms-mono">{m.highestBid ? `${formatINR(m.highestBid.pricePerQtl)}/qtl` : 'No bids yet'}</td>
                    <td className="ms-mono" style={{ fontWeight: 700, color: 'var(--color-forest-900)' }}>
                      {m.estimatedGrossPoolValue ? formatINR(m.estimatedGrossPoolValue) : '—'}
                    </td>
                    <td>
                      <Link to="/collective-selling">
                        <Button variant="secondary" size="sm">Review</Button>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function BuyerDashboardView({
  profile,
  lots,
  orders,
  buyerSearch,
  setBuyerSearch,
  buyerCommodityFilter,
  setBuyerCommodityFilter,
  quickBidRate,
  setQuickBidRate,
  submitBidToLot,
  showToast,
  getCommodityName,
}) {
  const filteredLots = lots.filter((l) => {
    if (buyerCommodityFilter && l.commodityId !== buyerCommodityFilter) return false;
    if (buyerSearch.trim()) {
      const q = buyerSearch.trim().toLowerCase();
      if (!`${l.fpoName} ${l.variety} ${l.pickupLocation}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const activeBids = lots.flatMap((l) => l.bids.map((b) => ({ ...b, lotId: l.id, commodityId: l.commodityId })));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Card variant="forest">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <DataStatusBadge status={profile.verificationStatus} />
            <h1 style={{ fontSize: '1.65rem', marginTop: '0.5rem', marginBottom: '0.25rem', color: 'var(--color-text-inverse)' }}>
              {profile.name}
            </h1>
            <div style={{ fontSize: '0.9rem', opacity: 0.88 }}>
              Contact: {profile.contactPerson} • {profile.location}
            </div>
          </div>
          <Link to="/orders">
            <Button variant="gold">Manage Demo Orders ({orders.length})</Button>
          </Link>
        </div>
      </Card>

      {/* Search & Filter Available Produce / Collective Lots */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', flex: 1 }}>
            <div className="ms-field" style={{ flex: 1, minWidth: '200px' }}>
              <label className="ms-label">Search Collective Lots</label>
              <input className="ms-input" placeholder="FPO, location, variety..." value={buyerSearch} onChange={(e) => setBuyerSearch(e.target.value)} />
            </div>
            <div className="ms-field" style={{ width: '190px' }}>
              <label className="ms-label">Commodity</label>
              <select className="ms-select" value={buyerCommodityFilter} onChange={(e) => setBuyerCommodityFilter(e.target.value)}>
                <option value="">All</option>
                {COMMODITIES.map((c) => (
                  <option key={c.id} value={c.id}>{getCommodityName(c)}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="ms-field" style={{ width: '170px' }}>
            <label className="ms-label">Quick Bid Rate (₹/qtl)</label>
            <input type="number" min="100" className="ms-input" value={quickBidRate} onChange={(e) => setQuickBidRate(Number(e.target.value) || 0)} />
          </div>
        </div>

        <div className="grid grid-2">
          {filteredLots.map((lot) => {
            const m = collectiveSellingService.computeLotMetrics(lot);
            const comm = COMMODITIES.find((c) => c.id === lot.commodityId);
            return (
              <Card key={lot.id} variant="soft">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span className="ms-mono" style={{ fontWeight: 700, fontSize: '0.82rem' }}>{lot.id}</span>
                  <Badge variant="neutral">{lot.grade}</Badge>
                </div>
                <h4 style={{ fontSize: '1.08rem', marginBottom: '0.25rem' }}>{getCommodityName(comm)} — {lot.variety}</h4>
                <div style={{ fontSize: '0.84rem', color: 'var(--color-text-secondary)', marginBottom: '0.6rem' }}>
                  {lot.fpoName} • {lot.pickupLocation}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <span className="ms-mono" style={{ fontWeight: 700 }}>Available: {m.totalContributedQtl} qtl</span>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      submitBidToLot(lot.id, {
                        buyerName: profile.name,
                        buyerStatus: profile.verificationStatus,
                        pricePerQtl: quickBidRate,
                        pickupIncluded: true,
                        notes: 'Submitted from Demo Buyer Dashboard',
                      });
                      showToast(`Submitted ₹${quickBidRate}/qtl demo bid on ${lot.id}`, 'success');
                    }}
                  >
                    <Gavel size={14} /> Submit Bid ({formatINR(quickBidRate)}/qtl)
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </Card>

      {/* Active Bids */}
      <Card>
        <h3 style={{ fontSize: '1.12rem', marginBottom: '0.75rem' }}>Active Bids Overview (Demo)</h3>
        <div className="ms-table-wrap">
          <table className="ms-table">
            <thead>
              <tr>
                <th>Lot ID</th>
                <th>Buyer</th>
                <th>Bid Price</th>
                <th>Status</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {activeBids.map((b) => (
                <tr key={b.id}>
                  <td className="ms-mono" style={{ fontWeight: 700 }}>{b.lotId}</td>
                  <td>{b.buyerName}</td>
                  <td className="ms-mono" style={{ fontWeight: 700 }}>{formatINR(b.pricePerQtl)}/qtl</td>
                  <td><DataStatusBadge status={b.buyerStatus} /></td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>{b.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
