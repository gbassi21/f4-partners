'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_SITE_DATA, type SiteData } from '@/lib/defaultData';

const STORAGE_KEY = 'f4_site_data_v2';
const BACKUP_HISTORY_KEY = 'f4_site_backups_v2';
const COOKIE_CONSENT_KEY = 'f4_cookie_consent_v2';

type Ctx = {
  data: SiteData;
  hasDraft: boolean;
  updateData: (next: SiteData) => void;
  resetToDefault: () => void;
  downloadBackupJson: () => void;
  cookieConsent: 'pending' | 'accepted' | 'essential';
  setCookieConsent: (val: 'accepted' | 'essential') => void;
};

const SiteDataCtx = createContext<Ctx>({
  data: DEFAULT_SITE_DATA,
  hasDraft: false,
  updateData: () => {},
  resetToDefault: () => {},
  downloadBackupJson: () => {},
  cookieConsent: 'pending',
  setCookieConsent: () => {}
});

export const useSiteData = () => useContext(SiteDataCtx);

export function buildWhatsAppHref(numero: string, mensagem: string) {
  const clean = (numero || '').replace(/\D/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(mensagem || '')}`;
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [hasDraft, setHasDraft] = useState(false);
  const [cookieConsent, setCookieState] = useState<'pending' | 'accepted' | 'essential'>('pending');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SiteData>;
        setData({
          config: { ...DEFAULT_SITE_DATA.config, ...(parsed.config || {}) },
          home: { ...DEFAULT_SITE_DATA.home, ...(parsed.home || {}) },
          paginas: { ...DEFAULT_SITE_DATA.paginas, ...(parsed.paginas || {}) }
        });
        setHasDraft(true);
      }
      const savedCookie = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (savedCookie === 'accepted' || savedCookie === 'essential') {
        setCookieState(savedCookie);
      }
    } catch {
      // Mantém dados padrão se o armazenamento local falhar
    }
  }, []);

  // Carrega o Google Analytics somente quando configurado e após aceite de cookies
  useEffect(() => {
    const gaId = data.config.googleAnalyticsId?.trim();
    if (!gaId || cookieConsent !== 'accepted') return;
    if (document.getElementById('f4-ga-script')) return;

    const s1 = document.createElement('script');
    s1.id = 'f4-ga-script';
    s1.async = true;
    s1.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(s1);

    const s2 = document.createElement('script');
    s2.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId.replace(/[^a-zA-Z0-9_-]/g, '')}');`;
    document.head.appendChild(s2);
  }, [data.config.googleAnalyticsId, cookieConsent]);

  const updateData = useCallback((next: SiteData) => {
    setData(next);
    setHasDraft(true);
    try {
      const serialized = JSON.stringify(next, null, 2);
      localStorage.setItem(STORAGE_KEY, serialized);

      // Mantém histórico automático das últimas 5 versões para segurança contra perda acidental
      const rawHistory = localStorage.getItem(BACKUP_HISTORY_KEY);
      const history: { savedAt: string; data: SiteData }[] = rawHistory ? JSON.parse(rawHistory) : [];
      history.unshift({ savedAt: new Date().toISOString(), data: next });
      localStorage.setItem(BACKUP_HISTORY_KEY, JSON.stringify(history.slice(0, 5)));
    } catch {
      // Ignora erro de cota
    }
  }, []);

  const resetToDefault = useCallback(() => {
    setData(DEFAULT_SITE_DATA);
    setHasDraft(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignora
    }
  }, []);

  const downloadBackupJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `backup-f4-partners-${stamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const setCookieConsent = useCallback((val: 'accepted' | 'essential') => {
    setCookieState(val);
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, val);
    } catch {
      // Ignora
    }
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      data,
      hasDraft,
      updateData,
      resetToDefault,
      downloadBackupJson,
      cookieConsent,
      setCookieConsent
    }),
    [data, hasDraft, updateData, resetToDefault, downloadBackupJson, cookieConsent, setCookieConsent]
  );

  return <SiteDataCtx.Provider value={value}>{children}</SiteDataCtx.Provider>;
}
