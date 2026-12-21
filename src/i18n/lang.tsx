/* Bangla/English switching. Bangla is the default; the choice is kept in localStorage.
   Text in both languages is written <T en="English">বাংলা</T>, or t('বাংলা', 'English') where a
   plain string is needed (attributes, <option>). */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'bn' | 'en';
const STORE = 'pc-lang';

interface LangValue {
  lang: Lang;
  en: boolean;
  setLang: (l: Lang) => void;
  t: <B, E>(bn: B, en: E) => B | E;
}

const LangContext = createContext<LangValue | null>(null);

function stored(): Lang {
  try { return localStorage.getItem(STORE) === 'en' ? 'en' : 'bn'; } catch { return 'bn'; }
}

/** `fixed` renders in one language without touching the page (used to index pages for search). */
export function LangProvider({ children, fixed }: { children: ReactNode; fixed?: Lang }) {
  const [lang, setState] = useState<Lang>(() => fixed ?? stored());
  const setLang = useCallback((l: Lang) => {
    setState(l);
    try { localStorage.setItem(STORE, l); } catch { /* not kept */ }
  }, []);
  useEffect(() => { if (!fixed) document.documentElement.lang = lang; }, [lang, fixed]);
  const value = useMemo<LangValue>(() => ({
    lang: fixed ?? lang,
    en: (fixed ?? lang) === 'en',
    setLang,
    t: (bn, en) => ((fixed ?? lang) === 'en' ? en : bn),
  }), [lang, fixed, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangValue {
  const v = useContext(LangContext);
  if (!v) throw new Error('useLang needs a LangProvider');
  return v;
}

/** Bangla children, English in `en`. */
export function T({ en, children }: { en: ReactNode; children?: ReactNode }) {
  return <>{useLang().en ? en : children}</>;
}

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
/** Latin digits to Bangla digits */
export function bnNum(s: string | number): string {
  return String(s).replace(/\d/g, (d) => BN_DIGITS[+d]);
}
/** Bangla digits to Latin digits */
export function latinNum(s: string): string {
  return s.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

/** A number in the reader's digits. */
export function Num({ children }: { children: string | number }) {
  return <T en={String(children)}>{bnNum(children)}</T>;
}
