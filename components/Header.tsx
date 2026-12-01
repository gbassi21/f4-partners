'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLang } from './LangProvider';
import { LANGS, type Lang } from '@/lib/site';
import { solutions } from '@/lib/content';
import { EASE, F4Mark } from './ui';

const nav: [string, string, string][] = [
  ['/sobre', 'Sobre', 'nav.about'],
  ['/solucoes', 'Soluções', 'nav.solutions'],
  ['/bankers', 'Bankers', 'nav.bankers'],
  ['/educacao', 'Educação', 'nav.education'],
  ['/insights', 'Insights', 'nav.insights'],
  ['/contato', 'Contato', 'nav.contact']
];
const solKeys = ['nav.sol1', 'nav.sol2', 'nav.sol3', 'nav.sol4'];

const LANG_NAMES: Record<Lang, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  id: 'Bahasa'
};

export function Header() {
  const { t, lang, setLang } = useLang();
  const path = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const langWrap = useRef<HTMLDivElement>(null);
  const isActive = (h: string) => path === h || path.startsWith(h + '/');

  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 170, damping: 28, mass: 0.45 });

  const headerPy = useTransform(smoothY, [0, 440], [26, 12]);
  const barMaxWidth = useTransform(smoothY, [0, 480], [1340, 1060]);
  const barHeight = useTransform(smoothY, [0, 440], [58, 50]);
  const barPx = useTransform(smoothY, [0, 440], [12, 22]);
  const navGap = useTransform(smoothY, [0, 440], [34, 20]);
  const navFontSize = useTransform(smoothY, [0, 440], [16.5, 14.5]);
  const logoScale = useTransform(smoothY, [0, 440], [1, 0.91]);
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
    setLangOpen(false);
  }, [path]);

  useEffect(() => {
    const onDocClick = (e: globalThis.MouseEvent) => {
      if (langWrap.current && !langWrap.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
        if (open) {
          setOpen(false);
          btn.current?.focus();
        }
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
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
          {/* Assinatura unificada: Símbolo oficial F4 + Partners */}
          <motion.div style={reduce ? undefined : { scale: logoScale }} className="origin-left shrink-0">
            <Link
              href="/"
              className="group flex items-center gap-2.5 whitespace-nowrap transition-opacity hover:opacity-85"
              aria-label="F4 Partners — Início"
            >
              <F4Mark idPrefix="hdr-f4" className="h-[19px] w-auto sm:h-[20px]" />
              <span className="translate-y-[1px] font-heading text-[20px] font-semibold leading-none tracking-[-0.02em] text-gold sm:text-[21px]">
                Partners
              </span>
            </Link>
          </motion.div>

          {/* Navegação Desktop contínua (>= 1060px) */}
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
                    <div className="rounded-2xl border border-white/12 bg-[#0D1424]/96 p-2 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl">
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

          {/* Ações à direita */}
          <div className="flex shrink-0 items-center gap-2.5">
            {/* Seletor de Idiomas exclusivo no padrão escuro e dourado (sem <select> nativo) */}
            <div ref={langWrap} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                aria-label="Selecionar idioma"
                className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors cursor-pointer ${
                  langOpen
                    ? 'border-gold/55 bg-[#111827] text-ink'
                    : 'border-line bg-surface/75 text-muted hover:border-gold/40 hover:text-ink'
                }`}
              >
                <svg className="h-3.5 w-3.5 text-gold/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path strokeLinecap="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18" />
                </svg>
                <span className="tracking-wider">{lang.toUpperCase()}</span>
                <svg
                  className={`h-3 w-3 text-gold transition-transform duration-300 ${langOpen ? 'rotate-180' : ''}`}
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l4 4 4-4" />
                </svg>
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.ul
                    role="listbox"
                    aria-label="Idiomas disponíveis"
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="absolute right-0 top-full z-50 mt-2.5 w-44 overflow-hidden rounded-2xl border border-white/12 bg-[#0D1424]/98 p-1.5 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.92)] backdrop-blur-xl"
                  >
                    {LANGS.map((l) => {
                      const active = lang === l;
                      return (
                        <li key={l} role="option" aria-selected={active}>
                          <button
                            type="button"
                            onClick={() => {
                              setLang(l);
                              setLangOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                              active
                                ? 'bg-gold/15 font-semibold text-gold'
                                : 'text-ink/85 hover:bg-white/[0.05] hover:text-ink'
                            }`}
                          >
                            <span>{LANG_NAMES[l]}</span>
                            <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase opacity-75">
                              {l}
                              {active && <i className="h-1.5 w-1.5 rounded-full bg-gold" />}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <Link href="/acesso" className="hidden whitespace-nowrap text-xs font-medium text-ink/85 transition-opacity hover:opacity-55 xl:inline">
              {t('nav.access', 'Acesso')}
            </Link>

            <motion.div
              style={reduce ? undefined : { height: ctaHeight, paddingLeft: ctaPx, paddingRight: ctaPx }}
              className="hidden sm:flex rounded-full bg-gradient-to-br from-[#E3CCA0] via-[#C9A86A] to-[#A98B52] shadow-[0_10px_28px_-10px_rgba(201,168,106,0.65)] transition-transform duration-300 hover:scale-105 items-center justify-center"
            >
              <Link
                href="/diagnostico-360"
                className="whitespace-nowrap text-xs font-semibold text-[#070B14] sm:text-[13px]"
              >
                {t('cta.diagnostic', 'Diagnóstico 360°')}
              </Link>
            </motion.div>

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

              {/* Idiomas no menu celular */}
              <div className="mt-6 flex flex-wrap gap-2">
                {LANGS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                      lang === l ? 'border-gold bg-gold/15 text-gold' : 'border-white/12 text-muted hover:text-ink'
                    }`}
                  >
                    {LANG_NAMES[l]}
                  </button>
                ))}
              </div>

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
