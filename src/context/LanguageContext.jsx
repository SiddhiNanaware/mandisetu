import React, { createContext, useContext, useState, useMemo } from 'react';
import en from '../i18n/en.json';
import mr from '../i18n/mr.json';
import hi from '../i18n/hi.json';

const TRANSLATIONS = { en, mr, hi };

export const LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी' },
];

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  const value = useMemo(() => {
    const dict = TRANSLATIONS[language] || en;

    const t = (path, fallback = '') => {
      const parts = path.split('.');
      let cur = dict;
      for (const p of parts) {
        if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
          cur = cur[p];
        } else {
          cur = undefined;
          break;
        }
      }
      if (cur !== undefined) return cur;

      // Fallback to English if key missing
      let enCur = en;
      for (const p of parts) {
        if (enCur && Object.prototype.hasOwnProperty.call(enCur, p)) {
          enCur = enCur[p];
        } else {
          enCur = undefined;
          break;
        }
      }
      return enCur !== undefined ? enCur : fallback || path;
    };

    const getCommodityName = (commodity) => {
      if (!commodity) return '';
      return commodity.name?.[language] || commodity.name?.en || '';
    };

    return { language, setLanguage, t, getCommodityName, languages: LANGUAGES };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
