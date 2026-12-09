import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  Globe,
  Menu,
  X,
  LayoutDashboard,
  Mic,
  Scale,
  PackageCheck,
  Check,
  LogOut,
} from 'lucide-react';
import { MandiSetuLogo } from '../../assets/illustrations';
import { useLanguage, LANGUAGES } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useAppData } from '../../context/AppDataContext';
import { useToast } from '../../context/ToastContext';
import { Badge, Button } from '../ui';

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const { role, isAuthenticated, signOut, profile } = useAuth();
  const { notifications, markAllNotificationsRead } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const handleLogout = async () => {
    const { error } = await signOut();
    if (error) {
      showToast(error.message || 'Logout failed', 'error');
      return;
    }
    setMobileOpen(false);
    showToast('Logged out successfully.', 'info');
    navigate('/auth');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const primaryLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/market-prices', label: t('nav.marketPrices') },
    { to: '/smart-advisor', label: t('nav.smartAdvisor') },
    { to: '/collective-selling', label: t('nav.collectiveSelling') },
    { to: '/buyers', label: t('nav.buyers') },
    { to: '/about', label: t('nav.about') },
  ];

  const utilityLinks = [
    { to: '/compare', label: t('nav.compare'), icon: Scale },
    { to: '/krishi-mitra', label: t('nav.krishiMitra'), icon: Mic },
    { to: '/orders', label: t('nav.orders'), icon: PackageCheck },
    { to: '/dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 500,
        background: 'rgba(250, 248, 243, 0.94)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}
    >
      {/* Top slim utility bar for quick tools + demo status */}
      <div
        style={{
          background: 'var(--color-forest-950)',
          color: 'var(--color-text-inverse)',
          fontSize: '0.8rem',
          padding: '0.35rem 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span
              style={{
                background: 'var(--color-gold-500)',
                color: '#1a1302',
                fontWeight: 800,
                padding: '0.1rem 0.5rem',
                borderRadius: '999px',
                fontSize: '0.7rem',
              }}
            >
              {t('brand.demoBadge')}
            </span>
            <span style={{ opacity: 0.9 }}>{t('brand.tagline')}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            {utilityLinks.map((u) => {
              const Icon = u.icon;
              return (
                <NavLink
                  key={u.to}
                  to={u.to}
                  style={({ isActive }) => ({
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? 'var(--color-gold-400)' : 'rgba(250,248,243,0.88)',
                  })}
                >
                  <Icon size={13} />
                  {u.label}
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="container">
        <div
          className="ms-navbar-row"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 'var(--navbar-height)',
            gap: '0.75rem',
          }}
        >
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0, flexShrink: 0 }}>
            <MandiSetuLogo size={36} />
            <div style={{ minWidth: 0 }}>
              <div className="ms-brand-title" style={{ fontWeight: 800, fontSize: '1.08rem', letterSpacing: '0.02em', color: 'var(--color-forest-950)', lineHeight: 1.1, whiteSpace: 'nowrap' }}>
                {t('brand.name')}
              </div>
              <div className="ms-brand-sub" style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                AgriTech Market Bridge
              </div>
            </div>
          </Link>

          {/* Desktop Primary Links */}
          <nav aria-label="Primary navigation" className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            {primaryLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                style={({ isActive }) => ({
                  padding: '0.45rem 0.65rem',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  whiteSpace: 'nowrap',
                  fontWeight: isActive ? 700 : 600,
                  color: isActive ? 'var(--color-forest-950)' : 'var(--color-text-secondary)',
                  background: isActive ? 'var(--color-agri-100)' : 'transparent',
                  transition: 'all 150ms ease',
                })}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls: Language, Notifications, Auth */}
          <div className="ms-nav-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
            {/* Global Language Selector */}
            <div
              className="ms-lang-box"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                background: 'var(--color-bg-card)',
                border: '1.5px solid var(--color-border-strong)',
                borderRadius: '10px',
                padding: '0.2rem 0.45rem',
                minHeight: '40px',
              }}
            >
              <Globe size={15} color="var(--color-forest-800)" style={{ flexShrink: 0 }} />
              <select
                aria-label="Select Language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontWeight: 700,
                  fontSize: '0.84rem',
                  color: 'var(--color-forest-950)',
                  cursor: 'pointer',
                  outline: 'none',
                  maxWidth: '88px',
                }}
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* Notification Bell */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                aria-label={t('nav.notifications')}
                onClick={() => setNotifOpen((prev) => !prev)}
                className="ms-btn ms-btn-outline"
                style={{ minHeight: '42px', padding: '0.45rem 0.65rem', position: 'relative' }}
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '-5px',
                      right: '-5px',
                      background: 'var(--color-gold-500)',
                      color: '#1a1302',
                      fontWeight: 800,
                      fontSize: '0.7rem',
                      width: '20px',
                      height: '20px',
                      borderRadius: '999px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '2px solid var(--color-bg-primary)',
                    }}
                  >
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div
                  className="ms-card"
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 'calc(100% + 8px)',
                    width: 'min(360px, 90vw)',
                    zIndex: 800,
                    boxShadow: 'var(--shadow-lg)',
                    padding: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <strong style={{ fontSize: '0.95rem' }}>{t('nav.notifications')}</strong>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="ms-btn ms-btn-ghost ms-btn-sm"
                    >
                      <Check size={14} /> Mark read
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '300px', overflowY: 'auto' }}>
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        style={{
                          padding: '0.65rem 0.75rem',
                          borderRadius: '10px',
                          background: n.read ? 'var(--color-bg-primary)' : 'var(--color-agri-50)',
                          border: '1px solid var(--color-border-subtle)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.2rem' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.84rem' }}>{n.title}</span>
                          <Badge variant="demo">{n.tag}</Badge>
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>{n.message}</div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>{n.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Auth Actions */}
            <div className="desktop-auth" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard">
                    <Button variant="secondary" size="sm" style={{ minHeight: '42px' }}>
                      <LayoutDashboard size={15} />
                      <span style={{ maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {profile.name}
                      </span>
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" style={{ minHeight: '42px' }} onClick={handleLogout}>
                    <LogOut size={15} />
                    <span>{t('nav.logout')}</span>
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/dashboard">
                    <Button variant="secondary" size="sm" style={{ minHeight: '42px' }}>
                      <LayoutDashboard size={15} />
                      <span>{role.toUpperCase()}</span>
                    </Button>
                  </Link>
                  <Link to="/auth">
                    <Button variant="outline" size="sm" style={{ minHeight: '42px' }}>
                      {t('nav.login')}
                    </Button>
                  </Link>
                  <Link to="/auth?mode=register">
                    <Button variant="primary" size="sm" style={{ minHeight: '42px' }}>
                      {t('nav.register')}
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="ms-btn ms-btn-outline mobile-menu-btn"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((p) => !p)}
              style={{ minHeight: '42px', padding: '0.45rem 0.65rem', display: 'none' }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive CSS hooks inline for clean single-file nav behavior */}
      <style>{`
        @media (max-width: 1180px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
        @media (max-width: 640px) {
          .desktop-auth { display: none !important; }
        }
        @media (max-width: 440px) {
          .ms-brand-sub { display: none !important; }
          .ms-brand-title { font-size: 0.92rem !important; }
          .ms-navbar-row { gap: 0.25rem !important; }
          .ms-nav-actions { gap: 0.25rem !important; }
          .ms-lang-box { padding: 0.15rem 0.25rem !important; }
          .ms-lang-box select { max-width: 68px !important; font-size: 0.78rem !important; }
        }
      `}</style>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            background: 'var(--color-bg-card)',
            borderTop: '1px solid var(--color-border-subtle)',
            padding: '1rem 1.25rem 1.5rem',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.5rem', marginBottom: '1rem' }}>
            {[...primaryLinks, ...utilityLinks].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                style={({ isActive }) => ({
                  padding: '0.75rem 0.85rem',
                  borderRadius: '10px',
                  fontWeight: isActive ? 700 : 600,
                  fontSize: '0.92rem',
                  background: isActive ? 'var(--color-agri-100)' : 'var(--color-bg-secondary)',
                  color: 'var(--color-forest-950)',
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setMobileOpen(false)} style={{ flex: 1 }}>
                  <Button variant="secondary" style={{ width: '100%' }}>
                    {t('nav.dashboard')} ({profile.name})
                  </Button>
                </Link>
                <Button variant="outline" onClick={handleLogout} style={{ flex: 1 }}>
                  <LogOut size={16} /> {t('nav.logout')}
                </Button>
              </>
            ) : (
              <>
                <Link to="/auth" onClick={() => setMobileOpen(false)} style={{ flex: 1 }}>
                  <Button variant="outline" style={{ width: '100%' }}>
                    {t('nav.login')}
                  </Button>
                </Link>
                <Link to="/auth?mode=register" onClick={() => setMobileOpen(false)} style={{ flex: 1 }}>
                  <Button variant="primary" style={{ width: '100%' }}>
                    {t('nav.register')}
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
