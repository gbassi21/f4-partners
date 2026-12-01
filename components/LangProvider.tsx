'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANGS, type Lang } from '@/lib/site';
import pt from '@/locales/pt.json';
import en from '@/locales/en.json';
import es from '@/locales/es.json';
import fr from '@/locales/fr.json';
import id from '@/locales/id.json';

const dicts: Record<Lang, Record<string, string>> = { pt, en, es, fr, id };
const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr', id: 'id' };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (key: string, fallback: string) => string };
const LangCtx = createContext<Ctx>({ lang: 'pt', setLang: () => {}, t: (_k, fb) => fb });
export const useLang = () => useContext(LangCtx);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('lang');
    const saved = localStorage.getItem('f4_lang');
    const pick = [q, saved].find((x): x is Lang => !!x && (LANGS as readonly string[]).includes(x));
    if (pick) setLangState(pick);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem('f4_lang', l);
  }, []);

  useEffect(() => { document.documentElement.lang = HTML_LANG[lang]; }, [lang]);

  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (k, fb) => dicts[lang][k] ?? fb }), [lang, setLang]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}
