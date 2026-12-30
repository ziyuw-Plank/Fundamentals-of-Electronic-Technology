import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang, Localized, LocalizedList } from '../types';
import { translate } from './translations';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  pick: (value: Localized | undefined) => string;
  pickList: (value: LocalizedList | undefined) => string[];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'circuit-atlas-lang';
const SUPPORTED: Lang[] = ['zh', 'en', 'ja', 'ko'];

function detectInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = navigator.language.toLowerCase();
    if (nav.startsWith('zh')) return 'zh';
    if (nav.startsWith('ja')) return 'ja';
    if (nav.startsWith('ko')) return 'ko';
    if (nav.startsWith('en')) return 'en';
  } catch {
    /* storage may be unavailable */
  }
  return 'zh';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'ja' ? 'ja' : lang === 'ko' ? 'ko' : 'en';
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const value = useMemo<LanguageContextValue>(() => {
    const pick = (value: Localized | undefined) => {
      if (!value) return '';
      return value[lang] || value.en || value.zh || '';
    };
    const pickList = (value: LocalizedList | undefined) => {
      if (!value) return [];
      return value[lang] || value.en || value.zh || [];
    };
    return {
      lang,
      setLang,
      t: (key, vars) => translate(key, lang, vars),
      pick,
      pickList,
    };
  }, [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}

/** Shorthand for inline localized strings inside self-contained lab components. */
export function useL() {
  const { lang } = useLang();
  return useCallback((zh: string, en: string, ja?: string, ko?: string) => {
    if (lang === 'zh') return zh;
    if (lang === 'en') return en;
    if (lang === 'ja') return ja || en;
    return ko || en;
  }, [lang]);
}
