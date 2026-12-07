'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { getTranslation } from '@/lib/i18n';

const LanguageContext = createContext({
  language: 'ru',
  setLanguage: () => {},
  t: getTranslation('ru'),
});

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('ru');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bozorstat_lang');
      if (saved && ['ru', 'uz', 'en'].includes(saved)) {
        setLanguageState(saved);
      }
    } catch {}
  }, []);

  const setLanguage = (lang) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('bozorstat_lang', lang);
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: getTranslation(language) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
