import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  Globe,
  LogOut,
  AlertCircle,
  CheckCircle2,
  Building2,
  ShoppingBag,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

const LANG_CODE_TO_LABEL = {
  en: 'English',
  mr: 'Marathi',
  hi: 'Hindi',
};

export function AuthPage() {
  const [params] = useSearchParams();
  const modeFromQuery = params.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState(modeFromQuery);

  const { language, t } = useLanguage();

  // Form fields
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [village, setVillage] = useState('');
  const [district, setDistrict] = useState('');
  const [stateName, setStateName] = useState('Maharashtra');
  const [preferredLanguage, setPreferredLanguage] = useState(LANG_CODE_TO_LABEL[language] || 'English');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // UI & validation state
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [confirmationEmail, setConfirmationEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { isAuthenticated, user, profile, authLoading, signUpFarmer, signInFarmer, signOut, switchDemoRole } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setMode(modeFromQuery);
    setFieldErrors({});
    setServerError('');

    // Surface Supabase Auth redirect errors (e.g. expired/invalid confirmation link)
    const queryErrDesc = params.get('error_description');
    const hashParams =
      typeof window !== 'undefined' && window.location.hash
        ? new URLSearchParams(window.location.hash.replace(/^#/, ''))
        : null;
    const hashErrDesc = hashParams?.get('error_description');

    if (queryErrDesc || hashErrDesc) {
      setServerError(queryErrDesc || hashErrDesc);
    }
  }, [modeFromQuery, params]);

  const validate = () => {
    const errs = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (mode === 'register') {
      if (!fullName.trim() || fullName.trim().length < 2) {
        errs.fullName = 'Please enter your full name (at least 2 characters).';
      }
      const digitsOnly = mobileNumber.replace(/\D/g, '');
      if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 13) {
        errs.mobileNumber = 'Please enter a valid 10-digit mobile number.';
      }
      if (!village.trim()) {
        errs.village = 'Please enter your village or town.';
      }
      if (!district.trim()) {
        errs.district = 'Please enter your district.';
      }
      if (!stateName.trim()) {
        errs.stateName = 'Please enter your state.';
      }
    }

    if (!email.trim() || !emailRegex.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!password || password.length < 6) {
      errs.password = 'Password must be at least 6 characters long.';
    }

    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setConfirmationEmail('');

    if (!validate()) return;

    setSubmitting(true);
    try {
      if (mode === 'register') {
        const res = await signUpFarmer({
          fullName,
          mobileNumber,
          village,
          district,
          state: stateName,
          preferredLanguage,
          email,
          password,
        });
        if (res.error) {
          setServerError(res.error.message || 'Registration failed. Please check your details.');
          return;
        }
        if (res.session) {
          if (res.profileResult?.error) {
            showToast(`Account created, but profile table sync returned: ${res.profileResult.error.message}`, 'info');
          } else {
            showToast('Farmer account & profile created! Redirecting to Farmer Dashboard.', 'success');
          }
          navigate('/dashboard');
        } else if (res.needsEmailConfirmation) {
          setConfirmationEmail(email.trim());
          showToast('Account created. Please confirm your email before logging in.', 'info');
        }
      } else {
        const res = await signInFarmer({ email, password });
        if (res.error) {
          setServerError(res.error.message || 'Invalid email or password.');
          return;
        }
        showToast('Logged in successfully! Welcome to Farmer Dashboard.', 'success');
        navigate('/dashboard');
      }
    } catch (err) {
      setServerError(err?.message || 'Unexpected error during authentication.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await signOut();
    if (error) {
      showToast(error.message || 'Logout failed', 'error');
      return;
    }
    showToast('Logged out successfully.', 'info');
  };

  // Redirect to Farmer Dashboard if user just returned from an email confirmation link and session became active
  useEffect(() => {
    if (!authLoading && isAuthenticated && (params.get('code') || params.get('mode') === 'login')) {
      showToast('Email verified! Welcome to your Farmer Dashboard.', 'success');
      navigate('/dashboard', { replace: true });
    }
  }, [authLoading, isAuthenticated, params, navigate, showToast]);

  return (
    <div className="page-section">
      <div className="container" style={{ maxWidth: '620px' }}>
        {authLoading ? (
          <Card>
            <p style={{ margin: 0, textAlign: 'center', color: 'var(--color-text-secondary)' }}>
              Checking active Supabase session...
            </p>
          </Card>
        ) : isAuthenticated ? (
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h1 style={{ fontSize: '1.45rem', margin: 0 }}>Active Farmer Session</h1>
              <Badge variant="success">
                <ShieldCheck size={14} /> Supabase Auth Verified
              </Badge>
            </div>
            <div style={{ padding: '1rem', borderRadius: '12px', background: 'var(--color-agri-50)', border: '1px solid var(--color-border-subtle)', marginBottom: '1.25rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--color-forest-950)' }}>
                {profile.name}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', marginTop: '0.2rem' }}>
                Email: {user?.email}
              </div>
              {profile.mobileNumber && (
                <div style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', marginTop: '0.15rem' }}>
                  Phone: {profile.mobileNumber}
                </div>
              )}
              {(profile.village || profile.district || profile.state) && (
                <div style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', marginTop: '0.15rem' }}>
                  Location: {[profile.village, profile.district, profile.state].filter(Boolean).join(', ')}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Button variant="primary" onClick={() => navigate('/dashboard')} style={{ flex: 1 }}>
                Go to Farmer Dashboard
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut size={16} /> {t('nav.logout')}
              </Button>
            </div>
          </Card>
        ) : (
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '0.5rem', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '1.55rem', margin: 0 }}>
                {mode === 'register' ? 'Farmer Sign Up' : 'Farmer Login'}
              </h1>
              <Badge variant="success">
                <ShieldCheck size={13} /> Supabase Auth
              </Badge>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1.25rem' }}>
              {mode === 'register'
                ? 'Create your MANDISETU farmer account and profile to access market intelligence and your Farmer Dashboard.'
                : 'Sign in with your registered email and password to continue to your Farmer Dashboard.'}
            </p>

            {/* Login / Register Toggle */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <Button
                variant={mode === 'login' ? 'primary' : 'outline'}
                onClick={() => {
                  setMode('login');
                  setFieldErrors({});
                  setServerError('');
                  setConfirmationEmail('');
                }}
                style={{ flex: 1 }}
              >
                {t('nav.login')}
              </Button>
              <Button
                variant={mode === 'register' ? 'primary' : 'outline'}
                onClick={() => {
                  setMode('register');
                  setFieldErrors({});
                  setServerError('');
                  setConfirmationEmail('');
                }}
                style={{ flex: 1 }}
              >
                {t('nav.register')}
              </Button>
            </div>

            {confirmationEmail && (
              <div
                role="status"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                  padding: '0.9rem 1rem',
                  borderRadius: '12px',
                  background: 'var(--color-success-100)',
                  color: 'var(--color-success-700)',
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  Registration successful! A confirmation link was sent to <strong>{confirmationEmail}</strong>. Please verify your email, then sign in so your farmer profile is saved securely.
                </div>
              </div>
            )}

            {serverError && (
              <div
                role="alert"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                  padding: '0.85rem 1rem',
                  borderRadius: '12px',
                  background: 'var(--color-danger-100)',
                  color: 'var(--color-danger-700)',
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                }}
              >
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {mode === 'register' && (
                <>
                  <div className="grid grid-2" style={{ gap: '0.85rem' }}>
                    <div className="ms-field">
                      <label htmlFor="farmer-fullname" className="ms-label">
                        <User size={15} /> Full Name *
                      </label>
                      <input
                        id="farmer-fullname"
                        type="text"
                        autoComplete="name"
                        className={`ms-input ${fieldErrors.fullName ? 'ms-input-error' : ''}`}
                        placeholder="e.g. Ramesh Pawar"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                      {fieldErrors.fullName && <span className="ms-error-text">{fieldErrors.fullName}</span>}
                    </div>

                    <div className="ms-field">
                      <label htmlFor="farmer-mobile" className="ms-label">
                        <Phone size={15} /> Mobile Number *
                      </label>
                      <input
                        id="farmer-mobile"
                        type="tel"
                        autoComplete="tel"
                        className={`ms-input ${fieldErrors.mobileNumber ? 'ms-input-error' : ''}`}
                        placeholder="e.g. 9876543210"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                      />
                      {fieldErrors.mobileNumber && <span className="ms-error-text">{fieldErrors.mobileNumber}</span>}
                    </div>
                  </div>

                  <div className="grid grid-2" style={{ gap: '0.85rem' }}>
                    <div className="ms-field">
                      <label htmlFor="farmer-village" className="ms-label">
                        <MapPin size={15} /> Village / Town *
                      </label>
                      <input
                        id="farmer-village"
                        type="text"
                        className={`ms-input ${fieldErrors.village ? 'ms-input-error' : ''}`}
                        placeholder="e.g. Narayangaon"
                        value={village}
                        onChange={(e) => setVillage(e.target.value)}
                      />
                      {fieldErrors.village && <span className="ms-error-text">{fieldErrors.village}</span>}
                    </div>

                    <div className="ms-field">
                      <label htmlFor="farmer-district" className="ms-label">
                        District *
                      </label>
                      <input
                        id="farmer-district"
                        type="text"
                        className={`ms-input ${fieldErrors.district ? 'ms-input-error' : ''}`}
                        placeholder="e.g. Pune"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                      />
                      {fieldErrors.district && <span className="ms-error-text">{fieldErrors.district}</span>}
                    </div>
                  </div>

                  <div className="grid grid-2" style={{ gap: '0.85rem' }}>
                    <div className="ms-field">
                      <label htmlFor="farmer-state" className="ms-label">
                        State *
                      </label>
                      <input
                        id="farmer-state"
                        type="text"
                        className={`ms-input ${fieldErrors.stateName ? 'ms-input-error' : ''}`}
                        placeholder="e.g. Maharashtra"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                      />
                      {fieldErrors.stateName && <span className="ms-error-text">{fieldErrors.stateName}</span>}
                    </div>

                    <div className="ms-field">
                      <label htmlFor="farmer-language" className="ms-label">
                        <Globe size={15} /> Preferred Language *
                      </label>
                      <select
                        id="farmer-language"
                        className="ms-select"
                        value={preferredLanguage}
                        onChange={(e) => setPreferredLanguage(e.target.value)}
                      >
                        <option value="English">English</option>
                        <option value="Marathi">Marathi (मराठी)</option>
                        <option value="Hindi">Hindi (हिंदी)</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              <div className="ms-field">
                <label htmlFor="farmer-email" className="ms-label">
                  <Mail size={15} /> Email Address *
                </label>
                <input
                  id="farmer-email"
                  type="email"
                  autoComplete="email"
                  className={`ms-input ${fieldErrors.email ? 'ms-input-error' : ''}`}
                  placeholder="farmer@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {fieldErrors.email && <span className="ms-error-text">{fieldErrors.email}</span>}
              </div>

              <div className="ms-field">
                <label htmlFor="farmer-password" className="ms-label">
                  <Lock size={15} /> Password *
                </label>
                <input
                  id="farmer-password"
                  type="password"
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  className={`ms-input ${fieldErrors.password ? 'ms-input-error' : ''}`}
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                {fieldErrors.password && <span className="ms-error-text">{fieldErrors.password}</span>}
              </div>

              <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                {submitting
                  ? mode === 'register'
                    ? 'Creating Account...'
                    : 'Signing In...'
                  : mode === 'register'
                    ? 'Create Farmer Account'
                    : 'Login to Farmer Dashboard'}
              </Button>
            </form>

            {/* Secondary Demo Role Exploration (Preserved for FPO / Buyer evaluation) */}
            <div style={{ marginTop: '1.5rem', paddingTop: '1.15rem', borderTop: '1px solid var(--color-border-subtle)' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-text-muted)', marginBottom: '0.6rem', textTransform: 'uppercase' }}>
                Or Explore Prototype Demo Views (No Login Required)
              </div>
              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    switchDemoRole('fpo');
                    navigate('/dashboard');
                  }}
                >
                  <Building2 size={14} /> {t('dashboard.fpoRole')}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    switchDemoRole('buyer');
                    navigate('/dashboard');
                  }}
                >
                  <ShoppingBag size={14} /> {t('dashboard.buyerRole')}
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
