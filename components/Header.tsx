'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLang } from './LangProvider';
import { LANGS, type Lang } from '@/lib/site';
import { solutions } from '@/lib/content';
import { EASE } from './ui';

const nav: [string, string, string][] = [
  ['/sobre', 'Sobre', 'nav.about'],
  ['/solucoes', 'Soluções', 'nav.solutions'],
  ['/bankers', 'Bankers', 'nav.bankers'],
  ['/educacao', 'Educação', 'nav.education'],
  ['/insights', 'Insights', 'nav.insights'],
  ['/contato', 'Contato', 'nav.contact']
];
const solKeys = ['nav.sol1', 'nav.sol2', 'nav.sol3', 'nav.sol4'];

export function Header() {
  const { t, lang, setLang } = useLang();
  const path = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const isActive = (h: string) => path === h || path.startsWith(h + '/');

  // Interpolação contínua ligada ao scroll (com mola macia sem salto brusco):
  // Fase 1 (0px -> 420px): começa a encolher suavemente ANTES de perder a transparência
  // Fase 2 (240px -> 620px): ganha gradualmente o fundo, borda e blur de pílula
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 170, damping: 28, mass: 0.45 });

  const headerPy = useTransform(smoothY, [0, 440], [26, 12]);
  const barMaxWidth = useTransform(smoothY, [0, 480], [1340, 1060]);
  const barHeight = useTransform(smoothY, [0, 440], [58, 50]);
  const barPx = useTransform(smoothY, [0, 440], [12, 20]);
  const navGap = useTransform(smoothY, [0, 440], [34, 20]);
  const navFontSize = useTransform(smoothY, [0, 440], [16.5, 14.5]);
  const logoScale = useTransform(smoothY, [0, 440], [1, 0.92]);
  const ctaHeight = useTransform(smoothY, [0, 440], [42, 36]);
  const ctaPx = useTransform(smoothY, [0, 440], [20, 16]);

  const bgAlpha = useTransform(smoothY, [240, 620], [0, 0.92]);
  const borderAlpha = useTransform(smoothY, [240, 620], [0, 0.14]);
  const shadowAlpha = useTransform(smoothY, [280, 620], [0, 0.8]);
  const blurPx = useTransform(smoothY, [240, 620], [0, 18]);

  const barBg = useTransform(bgAlpha, (a) => `rgba(17, 24, 39, ${a.toFixed(3)})`);
  const barBorder = useTransform(borderAlpha, (a) => `rgba(255, 255, 255, ${a.toFixed(3)})`);
  const barShadow = useTransform(shadowAlpha, (a) => `0 18px 44px -16px rgba(0, 0, 0, ${a.toFixed(3)})`);
  const barBackdrop = useTransform(blurPx, (b) => `blur(${b.toFixed(1)}px) saturate(140%)`);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  return (
    <>
      <motion.header
        style={reduce ? undefined : { paddingTop: headerPy, paddingBottom: headerPy }}
        className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 lg:px-9"
      >
        
        <motion.div
          style={
            reduce
              ? undefined
              : {
                  maxWidth: barMaxWidth,
                  height: barHeight,
                  paddingLeft: barPx,
                  paddingRight: barPx,
                  backgroundColor: barBg,
                  borderColor: barBorder,
                  boxShadow: barShadow,
                  backdropFilter: barBackdrop,
                  WebkitBackdropFilter: barBackdrop
                }
          }
          className="mx-auto flex items-center justify-between gap-5 rounded-full border border-transparent"
        >
          {/* Marca oficial F4 Partners */}
          <motion.div style={reduce ? undefined : { scale: logoScale }} className="origin-left shrink-0">
            <Link href="/" className="flex items-center gap-3 whitespace-nowrap" aria-label="F4 Partners — Início">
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
              <span className="font-heading text-base font-bold tracking-tight sm:text-lg">
                F4 <span className="text-gold">Partners</span>
              </span>
            </Link>
          </motion.div>

          {/* Navegação Desktop contínua (>= 1060px para nunca espremer os itens) */}
          <motion.nav
            style={reduce ? undefined : { columnGap: navGap, fontSize: navFontSize }}
            className="hidden items-center font-medium min-[1060px]:flex"
            aria-label="Principal"
          >
            {nav.map(([h, label, k]) =>
              h !== '/solucoes' ? (
                <Link
                  key={h}
                  href={h}
                  className={`whitespace-nowrap py-1.5 transition-opacity duration-300 hover:opacity-55 ${isActive(h) ? 'text-gold' : 'text-ink'}`}
                >
                  {t(k, label)}
                </Link>
              ) : (
                <div key={h} className="group relative">
                  <Link
                    href={h}
                    className={`whitespace-nowrap py-1.5 transition-opacity duration-300 group-hover:opacity-55 ${isActive(h) ? 'text-gold' : 'text-ink'}`}
                  >
                    {t(k, label)}
                  </Link>
                  <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="glass rounded-2xl p-2 shadow-2xl">
                      {solutions.map((s, i) => (
                        <Link
                          key={s.slug}
                          href={`/solucoes/${s.slug}`}

                  
                          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-normal text-ink/90 transition hover:bg-white/5 hover:text-gold"
                        >
                          <span className="font-heading text-xs text-gold/75">{s.num}</span>
                          {t(solKeys[i], s.title)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )
            )}
          </motion.nav>

          {/* Ações à direita (sem desmontar elementos durante o scroll e sem quebrar linha) */}
          <div className="flex shrink-0 items-center gap-2.5">
            <label className="sr-only" htmlFor="lang">Idioma</label>
            <div className="relative inline-flex h-9 shrink-0 items-center rounded-full border border-line bg-surface/75 px-3 text-xs font-medium text-muted transition hover:border-gold/40 hover:text-ink">
              <select
                id="lang"
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="cursor-pointer appearance-none bg-transparent pr-3.5 text-xs font-medium text-inherit focus:outline-none"
              >
                {LANGS.map((l) => (
                  <option key={l} value={l} className="bg-obsidian text-ink">
                    {l.toUpperCase()}
                  </option>
                ))}
              </select>
              <span aria-hidden className="pointer-events-none absolute right-2.5 text-[10px] text-gold">▾</span>
            </div>

            <Link href="/acesso" className="hidden whitespace-nowrap text-xs font-medium text-ink/85 transition-opacity hover:opacity-55 xl:inline">
              {t('nav.access', 'Acesso')}
            </Link>

            <motion.div style={reduce ? undefined : { height: ctaHeight, paddingLeft: ctaPx, paddingRight: ctaPx }} className="hidden sm:flex rounded-full bg-gradient-to-br from-[#E3CCA0] via-[#C9A86A] to-[#A98B52] shadow-[0_10px_28px_-10px_rgba(201,168,106,0.65)] transition-transform duration-300 hover:scale-105 items-center justify-center">
              <Link
                href="/diagnostico-360"
                className="whitespace-nowrap text-xs font-semibold text-[#070B14] sm:text-[13px]"
              >
                {t('cta.diagnostic', 'Diagnóstico 360°')}
              </Link>
            </motion.div>

            {/* Hambúrguer redondo (< 1060px) que vira X */}
            <button
              ref={btn}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-surface/85 backdrop-blur min-[1060px]:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span className={`absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-transform duration-500 ${open ? 'translate-y-[6px] rotate-45' : ''}`} />
                <span className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-ink transition-transform duration-500 ${open ? '-translate-y-[6px] -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* Painel mobile tela cheia que desce do topo em 0.6s */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            key="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#070B14] px-6 pb-12 pt-28 min-[1060px]:hidden"
          >
            <nav className="mx-auto flex max-w-lg flex-col" aria-label="Menu mobile">
              {[
                ...nav.slice(0, 1),
                ...solutions.map((s, i) => [`/solucoes/${s.slug}`, s.title, solKeys[i]] as [string, string, string]),
                ...nav.slice(2),
                ['/acesso', 'Acesso', 'nav.access'] as [string, string, string]
              ].map(([h, label, k], i) => (
                <motion.div
                  key={h}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.04, duration: 0.45, ease: EASE }}
                >
                  <Link href={h} className="block border-b border-white/10 py-4 font-heading text-xl text-ink transition hover:text-gold">
                    {t(k, label)}
                  </Link>
                </motion.div>
              ))}
              <Link href="/diagnostico-360" className="btn btn-gold mt-8 w-full">
                {t('cta.diagnostic', 'Diagnóstico 360°')}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
