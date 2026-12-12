import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations, type Language, type TranslationKey } from '../data/translations';
import type { Localised } from '../data/wedding';

const STORAGE_KEY = 'abb-language';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const BN_MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const BN_DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];

export interface DateParts {
  day: string;
  month: string;
  year: string;
  weekday: string;
  /** "29 January 2027" / "২৯ জানুয়ারি ২০২৭" */
  long: string;
}

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggle: () => void;
  /** Translate a key, filling {placeholders}. */
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  /** Pick the Bengali value when it exists, otherwise the official English text. */
  loc: (value: Localised) => string;
  /** Digits in the active script. */
  num: (value: number | string) => string;
  /** Format an ISO date (YYYY-MM-DD) without timezone surprises. */
  date: (iso: string) => DateParts;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'bn') return stored;
  } catch {
    /* storage unavailable — fall through to default */
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(readStoredLanguage);

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
    document.documentElement.dataset.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => setLangState(next), []);
  const toggle = useCallback(() => setLangState((l) => (l === 'en' ? 'bn' : 'en')), []);

  const value = useMemo<LanguageContextValue>(() => {
    const num = (value: number | string) =>
      lang === 'bn' ? String(value).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]) : String(value);

    const t = (key: TranslationKey, vars?: Record<string, string | number>) => {
      let text = translations[lang][key] ?? translations.en[key] ?? key;
      if (vars) {
        for (const [name, v] of Object.entries(vars)) {
          text = text.split(`{${name}}`).join(typeof v === 'number' ? num(v) : v);
        }
      }
      return text;
    };

    const loc = (value: Localised) => (lang === 'bn' && value.bn.trim() ? value.bn : value.en);

    const date = (iso: string): DateParts => {
      const [y, m, d] = iso.split('-').map(Number);
      const weekdayIndex = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
      const months = lang === 'bn' ? BN_MONTHS : EN_MONTHS;
      const days = lang === 'bn' ? BN_DAYS : EN_DAYS;
      const parts = {
        day: num(d),
        month: months[m - 1],
        year: num(y),
        weekday: days[weekdayIndex],
      };
      return { ...parts, long: `${parts.day} ${parts.month} ${parts.year}` };
    };

    return { lang, setLang, toggle, t, loc, num, date };
  }, [lang, setLang, toggle]);

  return createElement(LanguageContext.Provider, { value }, children);
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
