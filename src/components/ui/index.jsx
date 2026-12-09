import React from 'react';
import { Info, Sparkles, ShieldAlert, CheckCircle2, X } from 'lucide-react';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const sizeClass = size === 'lg' ? 'ms-btn-lg' : size === 'sm' ? 'ms-btn-sm' : '';
  return (
    <button
      type={type}
      className={`ms-btn ms-btn-${variant} ${sizeClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ children, variant = 'default', interactive = false, className = '', style = {}, ...props }) {
  const baseClass =
    variant === 'soft' ? 'ms-card-soft' : variant === 'forest' ? 'ms-card-forest' : 'ms-card';
  const interClass = interactive ? 'ms-card-interactive' : '';
  return (
    <div className={`${baseClass} ${interClass} ${className}`.trim()} style={style} {...props}>
      {children}
    </div>
  );
}

export function Badge({ children, variant = 'neutral', className = '' }) {
  return <span className={`ms-badge ms-badge-${variant} ${className}`.trim()}>{children}</span>;
}

export function DataStatusBadge({ status = 'DEMO DATA' }) {
  const normalized = String(status).toUpperCase();
  if (normalized.includes('AI')) {
    return (
      <Badge variant="ai">
        <Sparkles size={12} /> {status}
      </Badge>
    );
  }
  if (normalized.includes('VERIFIED') && !normalized.includes('PENDING')) {
    return (
      <Badge variant="success">
        <CheckCircle2 size={12} /> {status}
      </Badge>
    );
  }
  if (normalized.includes('PENDING')) {
    return (
      <Badge variant="warning">
        <ShieldAlert size={12} /> {status}
      </Badge>
    );
  }
  return (
    <Badge variant="demo">
      <Info size={12} /> {status}
    </Badge>
  );
}

export function DemoBanner({ children }) {
  return (
    <div className="demo-banner" role="note">
      <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
      <div>{children}</div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <Card variant="soft" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
      {Icon && (
        <div
          style={{
            width: '54px',
            height: '54px',
            borderRadius: '14px',
            background: 'var(--color-agri-100)',
            color: 'var(--color-forest-900)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '0.85rem',
          }}
        >
          <Icon size={26} />
        </div>
      )}
      <h3 style={{ fontSize: '1.15rem', marginBottom: '0.35rem' }}>{title}</h3>
      <p style={{ color: 'var(--color-text-secondary)', maxWidth: '46ch', margin: '0 auto 1rem' }}>
        {description}
      </p>
      {action}
    </Card>
  );
}

export function SkeletonCard() {
  return (
    <Card>
      <div className="ms-skeleton" style={{ height: '16px', width: '40%', marginBottom: '0.8rem' }} />
      <div className="ms-skeleton" style={{ height: '28px', width: '65%', marginBottom: '0.75rem' }} />
      <div className="ms-skeleton" style={{ height: '14px', width: '90%', marginBottom: '0.45rem' }} />
      <div className="ms-skeleton" style={{ height: '14px', width: '75%' }} />
    </Card>
  );
}

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(12, 38, 27, 0.55)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        zIndex: 1000,
      }}
    >
      <div
        className="ms-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '580px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', gap: '1rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{title}</h3>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="ms-btn ms-btn-ghost ms-btn-sm"
            style={{ minHeight: '36px', padding: '0.35rem' }}
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
