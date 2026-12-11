'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import { buildWhatsAppHref, useSiteData } from './SiteDataProvider';
import { EASE, F4Mark, FloatingWhatsApp, IntroCurtain, WhatsAppIcon } from './ui';
import { ScrollProgress, SmoothScroll } from './SmoothScroll';

const OUTRAS_SOLUCOES = [
  ['01', '/planejamento-patrimonial', 'Planejamento patrimonial'],
  ['02', '/consorcio', 'Consórcio'],
  ['03', '/seguros', 'Seguros'],
  ['04', '/educacao-financeira', 'Educação financeira']
] as const;

export function LayoutShell({ children }: { children: ReactNode }) {
  const { data, hasDraft, cookieConsent, setCookieConsent } = useSiteData();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);

  const waHref = buildWhatsAppHref(data.config.whatsappNumero, data.config.whatsappMensagem);
  const isAtivo = (h: string) => (h === '/' ? pathname === '/' : pathname === h || pathname === `${h}/`);

  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 170, damping: 28, mass: 0.45 });

  const headerPy = useTransform(smoothY, [0, 440], [22, 11]);
  const barMaxWidth = useTransform(smoothY, [0, 480], [1340, 1160]);
  const barHeight = useTransform(smoothY, [0, 440], [60, 52]);
  const barPx = useTransform(smoothY, [0, 440], [16, 22]);
  const navGap = useTransform(smoothY, [0, 440], [24, 16]);
  const navFontSize = useTransform(smoothY, [0, 440], [15.5, 14.5]);
  const logoScale = useTransform(smoothY, [0, 440], [1, 0.92]);
  const ctaHeight = useTransform(smoothY, [0, 440], [42, 38]);
  const ctaPx = useTransform(smoothY, [0, 440], [18, 15]);

  const bgAlpha = useTransform(smoothY, [180, 480], [0, 0.94]);
  const borderAlpha = useTransform(smoothY, [180, 480], [0, 0.14]);
  const shadowAlpha = useTransform(smoothY, [220, 480], [0, 0.82]);
  const blurPx = useTransform(smoothY, [180, 480], [0, 20]);

  // Círculo do botão de menu: só existe quando está sozinho (topo sem a barra completa); dissolve suavemente quando a barra completa aparece
  const menuCircleBgAlpha = useTransform(smoothY, [120, 290], [0.88, 0]);
  const menuCircleBorderAlpha = useTransform(smoothY, [120, 290], [0.18, 0]);
  const menuCircleBg = useTransform(menuCircleBgAlpha, (a) => `rgba(17, 24, 39, ${a.toFixed(3)})`);
  const menuCircleBorder = useTransform(menuCircleBorderAlpha, (a) => `rgba(255, 255, 255, ${a.toFixed(3)})`);

  const barBg = useTransform(bgAlpha, (a) => `rgba(17, 24, 39, ${a.toFixed(3)})`);
  const barBorder = useTransform(borderAlpha, (a) => `rgba(255, 255, 255, ${a.toFixed(3)})`);
  const barShadow = useTransform(shadowAlpha, (a) => `0 18px 44px -16px rgba(0, 0, 0, ${a.toFixed(3)})`);
  const barBackdrop = useTransform(blurPx, (b) => `blur(${b.toFixed(1)}px) saturate(140%)`);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <SmoothScroll>
      <IntroCurtain />
      <ScrollProgress />

      {hasDraft && pathname !== '/editar' && pathname !== '/editar/' && (
        <div className="relative z-[55] border-b border-gold/30 bg-[#131B2E] px-4 py-2 text-center text-xs text-gold-light">
          Visualizando edições salvas neste navegador.{' '}
          <Link href="/editar" className="font-semibold text-gold underline">
            Gerenciar rascunho
          </Link>
        </div>
      )}

      {/* Barra Superior com arquitetura recomendada pela auditoria */}
      <motion.header
        style={reduce ? undefined : { paddingTop: headerPy, paddingBottom: headerPy }}
        className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          style={
            open
              ? {
                  maxWidth: 1340,
                  height: 56
                }
              : reduce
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
          className="mx-auto flex items-center justify-between gap-3 rounded-full border border-transparent"
        >
          <motion.div style={reduce ? undefined : { scale: logoScale }} className="origin-left shrink-0">
            <Link
              href="/"
              className="group flex items-center gap-2.5 whitespace-nowrap transition-opacity hover:opacity-85"
              aria-label="F4 Partners — Início"
            >
              <F4Mark idPrefix="hdr-f4" className="h-[20px] w-auto sm:h-[21px]" />
              <span className="translate-y-[1px] font-heading text-[21px] font-semibold leading-none tracking-[-0.02em] text-gold sm:text-[22px]">
                Partners
              </span>
            </Link>
          </motion.div>

          {/* Menu Desktop (>= 1160px): Início · Diversificação internacional · Como funciona · Sobre a F4 · Outras soluções */}
          <motion.nav
            style={reduce ? undefined : { columnGap: navGap, fontSize: navFontSize }}
            className="hidden items-center font-medium min-[1160px]:flex"
            aria-label="Menu principal"
          >
            <Link
              href="/"
              aria-current={isAtivo('/') ? 'page' : undefined}
              className={`whitespace-nowrap py-1.5 transition-colors hover:text-gold ${
                isAtivo('/') ? 'text-gold' : 'text-ink'
              }`}
            >
              Início
            </Link>

            <Link
              href="/dolarizacao"
              aria-current={isAtivo('/dolarizacao') ? 'page' : undefined}
              className={`whitespace-nowrap py-1.5 transition-colors hover:text-gold ${
                isAtivo('/dolarizacao') ? 'text-gold' : 'text-ink'
              }`}
            >
              Diversificação internacional
            </Link>

            <Link
              href="/#como-funciona"
              className="whitespace-nowrap py-1.5 text-ink transition-colors hover:text-gold"
            >
              Como funciona
            </Link>

            <Link
              href="/sobre"
              aria-current={isAtivo('/sobre') ? 'page' : undefined}
              className={`whitespace-nowrap py-1.5 transition-colors hover:text-gold ${
                isAtivo('/sobre') ? 'text-gold' : 'text-ink'
              }`}
            >
              Sobre a F4
            </Link>

            <div className="group relative">
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap py-1.5 text-ink transition-colors group-hover:text-gold"
              >
                <span>Outras soluções</span>
                <svg
                  className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:rotate-180"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l4 4 4-4" />
                </svg>
              </button>
              <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="rounded-2xl border border-white/12 bg-[#0D1424]/98 p-2.5 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.92)] backdrop-blur-xl">
                  <p className="px-3.5 pb-2 pt-1 font-heading text-[11px] font-bold uppercase tracking-widest text-gold/80">
                    Frentes complementares
                  </p>
                  {OUTRAS_SOLUCOES.map(([num, href, label]) => (
                    <Link
                      key={href}
                      href={href}
                      className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-[15px] font-medium text-ink/90 transition hover:bg-white/[0.06] hover:text-gold"
                    >
                      <span className="font-heading text-xs font-bold text-gold/80">{num}</span>
                      <span>{label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.nav>

          {/* Área do cliente (externa) + CTA Principal Consistente */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={data.config.linkAreaCliente}
              target="_blank"
              rel="noopener noreferrer"
              title="Abre ambiente externo da Área do Cliente"
              className="hidden xl:inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-[13px] font-medium text-ink/85 transition hover:border-gold/50 hover:text-gold"
            >
              <span>Área do cliente</span>
              <span aria-hidden="true">↗</span>
            </a>

            <motion.div
              style={reduce ? undefined : { height: ctaHeight }}
              className="hidden sm:inline-flex"
            >
              <Link
                href="/agendar"
                className="inline-flex h-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#E3CCA0] via-[#C9A86A] to-[#A98B52] px-5 font-heading text-[13px] font-bold text-[#070B14] shadow-[0_10px_28px_-10px_rgba(201,168,106,0.65)] transition-transform duration-300 hover:scale-[1.03]"
              >
                <span className="whitespace-nowrap">{data.config.textoBotaoPrincipal}</span>
              </Link>
            </motion.div>

            <motion.button
              ref={btn}
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              style={
                open
                  ? {
                      backgroundColor: 'rgba(17, 24, 39, 0.9)',
                      borderColor: 'rgba(255, 255, 255, 0.18)'
                    }
                  : reduce
                    ? undefined
                    : {
                        backgroundColor: menuCircleBg,
                        borderColor: menuCircleBorder
                      }
              }
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/18 bg-surface/90 transition-transform duration-100 ease-out active:scale-95 min-[1160px]:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 top-0 h-[1.8px] w-full bg-ink transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                    open ? 'translate-y-[6px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[1.8px] w-full bg-ink transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${
                    open ? '-translate-y-[6px] -rotate-45' : ''
                  }`}
                />
              </span>
            </motion.button>
          </div>
        </motion.div>
      </motion.header>

      {/* Menu Mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            key="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#070B14] px-6 pb-14 pt-28 min-[1160px]:hidden"
          >
            <nav className="mx-auto flex max-w-lg flex-col" aria-label="Menu celular">
              {[
                ['/', 'Início'],
                ['/dolarizacao', 'Diversificação internacional'],
                ['/#como-funciona', 'Como funciona'],
                ['/sobre', 'Sobre a F4'],
                ['/planejamento-patrimonial', 'Planejamento patrimonial'],
                ['/consorcio', 'Consórcio'],
                ['/seguros', 'Seguros'],
                ['/educacao-financeira', 'Educação financeira'],
                ['/agendar', 'Agendar conversa inicial']
              ].map(([href, label], i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.03, duration: 0.38, ease: EASE }}
                >
                  <Link
                    href={href}
                    aria-current={isAtivo(href) ? 'page' : undefined}
                    className={`block border-b border-white/10 py-3.5 font-heading text-[19px] font-semibold transition hover:text-gold ${
                      isAtivo(href) ? 'text-gold' : 'text-ink'
                    }`}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.38, ease: EASE }}
              >
                <a
                  href={data.config.linkAreaCliente}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border-b border-white/10 py-3.5 font-heading text-[18px] font-semibold text-gold/90"
                >
                  <span>Área do cliente (ambiente externo)</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </motion.div>

              <div className="mt-8 grid gap-3">
                <Link href="/agendar" className="btn btn-gold w-full">
                  <span>{data.config.textoBotaoPrincipal}</span>
                </Link>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
                  <WhatsAppIcon />
                  <span>{data.config.textoBotaoWhatsapp}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="conteudo">{children}</main>

      {/* Rodapé Institucional */}
      <div className="px-2 pb-2 pt-16">
        <footer className="relative overflow-hidden rounded-[28px] border border-gold/25 bg-[#05080f]">
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-20 -bottom-24 h-[140%] w-[32%] rotate-[28deg] bg-gradient-to-t from-gold/[0.07] via-gold/[0.02] to-transparent" />
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-heading text-[19vw] font-bold leading-none text-white/[0.022]"
          >
            PARTNERS
          </div>

          <div className="relative mx-auto max-w-[1320px] px-6 pt-16 pb-10 sm:px-10">
            <div className="mb-14 rounded-2xl border border-gold/30 bg-[#0B1221]/90 p-6 sm:p-7">
              <p className="eyebrow mb-2.5">Aviso importante sobre escopo e riscos</p>
              <p className="text-[16.5px] leading-relaxed text-ink/95">{data.config.avisoRiscosFixo}</p>
            </div>

            <div className="grid gap-12 pb-12 md:grid-cols-12">
              <div className="md:col-span-5">
                <Link
                  href="/"
                  className="inline-flex items-center gap-3 transition-opacity hover:opacity-85"
                  aria-label="F4 Partners — Início"
                >
                  <F4Mark idPrefix="ftr-f4" className="h-[24px] w-auto" />
                  <span className="translate-y-[1px] font-heading text-[26px] font-semibold leading-none tracking-[-0.02em] text-gold">
                    Partners
                  </span>
                </Link>
                <p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
                  Orientação patrimonial e educação financeira para ajudar pessoas e famílias a compreender alternativas de diversificação internacional, com clareza, autonomia e acompanhamento próximo.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/agendar" className="btn btn-gold">
                    <span>{data.config.textoBotaoPrincipal}</span>
                  </Link>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    <WhatsAppIcon />
                    <span>{data.config.textoBotaoWhatsapp}</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-4">
                <h2 className="mb-5 font-heading text-[15px] font-bold uppercase tracking-wider text-gold">
                  Soluções e orientação
                </h2>
                <ul className="space-y-3.5 text-[17px] text-muted">
                  <li>
                    <Link className="transition hover:text-gold" href="/dolarizacao">
                      Diversificação internacional
                    </Link>
                  </li>
                  {OUTRAS_SOLUCOES.map(([, href, label]) => (
                    <li key={href}>
                      <Link className="transition hover:text-gold" href={href}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3">
                <h2 className="mb-5 font-heading text-[15px] font-bold uppercase tracking-wider text-gold">
                  Institucional
                </h2>
                <ul className="space-y-3.5 text-[17px] text-muted">
                  <li>
                    <Link className="transition hover:text-gold" href="/sobre">
                      Sobre a F4
                    </Link>
                  </li>
                  <li>
                    <Link className="transition hover:text-gold" href="/agendar">
                      Agendar conversa inicial
                    </Link>
                  </li>
                  <li>
                    <Link className="transition hover:text-gold" href="/privacidade">
                      Privacidade, termos e riscos
                    </Link>
                  </li>
                  <li>
                    <a
                      href={data.config.linkAreaCliente}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition hover:text-gold"
                    >
                      <span>Área do cliente (externo)</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="relative border-t border-line">
            <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-3 px-6 py-7 text-[14.5px] text-muted/85 sm:flex-row sm:items-center sm:px-10">
              <p>© {new Date().getFullYear()} F4 Partners. Todos os direitos reservados.</p>
              <Link href="/privacidade" className="text-muted underline transition hover:text-gold">
                LGPD, Termos de Uso e Limites de Atuação
              </Link>
            </div>
          </div>
        </footer>
      </div>

      <FloatingWhatsApp />

      {cookieConsent === 'pending' && (
        <div
          role="region"
          aria-label="Aviso de privacidade e cookies"
          className="fixed inset-x-3 bottom-3 z-[75] mx-auto max-w-5xl rounded-2xl border border-gold/35 bg-[#0B1221]/96 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-6"
        >
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <p className="max-w-2xl text-[15.5px] leading-relaxed text-ink/90">
              Utilizamos armazenamento essencial para o funcionamento técnico do site e, somente mediante sua concordância, métricas anônimas de visitação conforme nossa{' '}
              <Link href="/privacidade" className="font-semibold text-gold underline">
                Política de Privacidade (LGPD)
              </Link>
              .
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setCookieConsent('essential')}
                className="min-h-[46px] cursor-pointer rounded-full border border-white/20 bg-white/[0.04] px-5 py-2 font-heading text-[14.5px] font-semibold text-ink transition hover:border-gold/50"
              >
                Apenas essenciais
              </button>
              <button
                type="button"
                onClick={() => setCookieConsent('accepted')}
                className="min-h-[46px] cursor-pointer rounded-full bg-gradient-to-br from-[#E3CCA0] via-[#C9A86A] to-[#A98B52] px-6 py-2 font-heading text-[14.5px] font-bold text-[#070B14] shadow-lg"
              >
                Aceitar cookies
              </button>
            </div>
          </div>
        </div>
      )}
    </SmoothScroll>
  );
}
