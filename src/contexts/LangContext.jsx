import { createContext, useContext, useState } from 'react';
import { translations } from '../translations';

const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('ss-lang') || 'en');
  const toggle = () => {
    const next = lang === 'en' ? 'hi' : 'en';
    setLang(next);
    localStorage.setItem('ss-lang', next);
  };
  const t = (key) => translations[lang][key] || translations['en'][key] || key;
  return <LangContext.Provider value={{ lang, toggle, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
