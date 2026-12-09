import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success', duration = 3600) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        style={{
          position: 'fixed',
          bottom: '1.25rem',
          right: '1.25rem',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem',
          maxWidth: 'min(420px, calc(100vw - 2rem))',
        }}
      >
        {toasts.map((toast) => {
          const isError = toast.type === 'error';
          const isInfo = toast.type === 'info';
          const Icon = isError ? AlertCircle : isInfo ? Info : CheckCircle2;
          const bg = isError ? '#fdeaea' : isInfo ? '#e7f2fa' : '#e3f5eb';
          const border = isError ? '#d98282' : isInfo ? '#7eb2d8' : '#7ac29a';
          const color = isError ? '#8b1e1e' : isInfo ? '#164a72' : '#135334';

          return (
            <div
              key={toast.id}
              role="status"
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.65rem',
                padding: '0.85rem 1rem',
                borderRadius: '12px',
                background: bg,
                border: `1.5px solid ${border}`,
                color,
                boxShadow: '0 10px 28px rgba(12, 38, 27, 0.14)',
                fontSize: '0.92rem',
                fontWeight: 600,
              }}
            >
              <Icon size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span style={{ flex: 1 }}>{toast.message}</span>
              <button
                type="button"
                aria-label="Close notification"
                onClick={() => removeToast(toast.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color,
                  cursor: 'pointer',
                  padding: '2px',
                }}
              >
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
