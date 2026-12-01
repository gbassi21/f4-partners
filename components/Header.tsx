'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLang } from './LangProvider';
import { LANGS, type Lang } from '@/lib/site';
import { solutions } from '@/lib/content';
import { EASE, Magnetic } from './ui';

const nav: [string, string, string][] = [
  ['/sobre', 'Sobre', 'nav.about'], ['/solucoes', 'Soluções', 'nav.solutions'], ['/bankers', 'Bankers', 'nav.bankers'],
  ['/educacao', 'Educação', 'nav.education'], ['/insights', 'Insights', 'nav.insights'], ['/contato', 'Contato', 'nav.contact']
];
const solKeys = ['nav.sol1', 'nav.sol2', 'nav.sol3', 'nav.sol4'];

export function Header() {
  const { t, lang, setLang } = useLang();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const isActive = (h: string) => path === h || path.startsWith(h + '/');

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) { setOpen(false); btn.current?.focus(); } };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${scrolled || open ? 'glass shadow-[0_10px_40px_-20px_#000]' : 'border-b border-transparent'}`}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5">
          <Link href="/" className="flex items-center gap-3" aria-label="F4 Partners — Início">
            <span className="flex h-9 items-center justify-center rounded-lg border border-gold/35 bg-[#050810] px-2.5">
              <svg className="h-5 w-auto shrink-0" viewBox="0 0 360 240" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="hdr-f4-light" x1="0" y1="0" x2="220" y2="240" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#D9D9D9" />
                    <stop offset="55%" stopColor="#ECECEC" />
                    <stop offset="100%" stopColor="#CFCFCF" />
                  </linearGradient>
                  <linearGradient id="hdr-f4-ft" x1="125" y1="12" x2="178" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#DFDFDF" stopOpacity={0} />
                    <stop offset="70%" stopColor="#8F8F8F" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="#141414" stopOpacity={0.9} />
                  </linearGradient>
                  <linearGradient id="hdr-f4-fm" x1="95" y1="108" x2="148" y2="126" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#DFDFDF" stopOpacity={0} />
                    <stop offset="70%" stopColor="#8F8F8F" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="#141414" stopOpacity={0.9} />
                  </linearGradient>
                  <linearGradient id="hdr-f4-dark" x1="335" y1="19" x2="195" y2="190" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#454545" />
                    <stop offset="55%" stopColor="#6E6E6E" />
                    <stop offset="100%" stopColor="#858585" />
                  </linearGradient>
                  <linearGradient id="hdr-f4-sh" x1="284" y1="169" x2="316" y2="169" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#000000" stopOpacity={0} />
                    <stop offset="100%" stopColor="#000000" stopOpacity={0.72} />
                  </linearGradient>
                </defs>
                <path d="M0 0 H200 L158 42 H49 V96 H170 L128 138 H49 V240 H0 V0 Z" fill="url(#hdr-f4-light)" />
                <polygon points="118,0 200,0 158,42 118,42" fill="url(#hdr-f4-ft)" />
                <polygon points="88,96 170,96 128,138 88,138" fill="url(#hdr-f4-fm)" />
                <polygon points="164,42 202,4 202,42" fill="#E8E8E8" />
                <polygon points="134,138 172,100 172,138" fill="#E8E8E8" />
                <path d="M296 19 H351 L234 149 H316 V190 H178 V142 L296 19 Z" fill="url(#hdr-f4-dark)" />
                <rect x="284" y="149" width="32" height="41" fill="url(#hdr-f4-sh)" />
                <polygon points="315,99 331,83 359,83 359,240 315,240" fill="url(#hdr-f4-light)" />
              </svg>
            </span>
            <span className="font-heading text-lg font-bold tracking-tight">F4 <span className="text-gold">Partners</span></span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
            {nav.map(([h, label, k]) => h !== '/solucoes' ? (
              <Link key={h} href={h} className={`group relative py-2 text-sm transition-colors hover:text-gold ${isActive(h) ? 'text-gold' : 'text-ink/80'}`}>
                {t(k, label)}<span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            ) : (
              <div key={h} className="group relative">
                <Link href={h} className={`py-2 text-sm transition-colors hover:text-gold ${isActive(h) ? 'text-gold' : 'text-ink/80'}`}>{t(k, label)}</Link>
                <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="glass rounded-2xl p-2 shadow-2xl">
                    {solutions.map((s, i) => (
                      <Link key={s.slug} href={`/solucoes/${s.slug}`} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-ink/85 transition hover:bg-white/5 hover:text-gold">
                        <span className="font-heading text-xs text-gold/70">{s.num}</span>{t(solKeys[i], s.title)}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <label className="sr-only" htmlFor="lang">Idioma</label>
            <div className="relative inline-flex h-9 items-center rounded-full border border-line bg-surface/70 px-3 text-xs font-medium text-muted transition hover:border-gold/40 hover:text-ink">
              <select id="lang" value={lang} onChange={(e) => setLang(e.target.value as Lang)}
                className="cursor-pointer appearance-none bg-transparent pr-3.5 text-xs font-medium text-inherit focus:outline-none">
                {LANGS.map((l) => <option key={l} value={l} className="bg-obsidian text-ink">{l.toUpperCase()}</option>)}
              </select>
              <span aria-hidden className="pointer-events-none absolute right-2.5 text-[10px] text-gold">▾</span>
            </div>
            <Link href="/acesso" className="hidden text-sm text-ink/80 hover:text-gold md:inline">{t('nav.access', 'Acesso')}</Link>
            <div className="hidden sm:block"><Magnetic strength={0.2}><Link href="/diagnostico-360" className="btn btn-gold !min-h-11 !px-5 !text-sm">{t('cta.diagnostic', 'Diagnóstico 360°')}</Link></Magnetic></div>
            <button ref={btn} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="grid h-11 w-11 place-items-center lg:hidden">
              <span className="relative block h-3.5 w-6">
                <span className={`absolute left-0 top-0 h-px w-full bg-ink transition-transform duration-500 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
                <span className={`absolute bottom-0 left-0 h-px w-full bg-ink transition-transform duration-500 ${open ? '-translate-y-[6px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div id="menu-mobile" key="menu" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }} className="fixed inset-0 z-40 overflow-y-auto bg-obsidian px-6 pb-10 pt-28 lg:hidden">
            <nav className="flex flex-col" aria-label="Menu mobile">
              {[...nav.slice(0, 1), ...solutions.map((s, i) => [`/solucoes/${s.slug}`, s.title, solKeys[i]] as [string, string, string]), ...nav.slice(2), ['/acesso', 'Acesso', 'nav.access'] as [string, string, string]].map(([h, label, k], i) => (
                <motion.div key={h} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.7, ease: EASE }}>
                  <Link href={h} className="block border-b border-line py-4 font-heading text-2xl">{t(k, label)}</Link>
                </motion.div>
              ))}
            </nav>
            <Link href="/diagnostico-360" className="btn btn-gold mt-8 w-full">{t('cta.diagnostic', 'Diagnóstico 360°')}</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
