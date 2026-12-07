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

const OUTROS_SERVICOS = [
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
  const isAtivo = (h: string) => pathname === h || pathname === `${h}/`;

  // Animação contínua da barra superior no computador: começa a diminuir suavemente antes de ganhar fundo sólido
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 170, damping: 28, mass: 0.45 });

  const headerPy = useTransform(smoothY, [0, 440], [24, 12]);
  const barMaxWidth = useTransform(smoothY, [0, 480], [1340, 1120]);
  const barHeight = useTransform(smoothY, [0, 440], [60, 52]);
  const barPx = useTransform(smoothY, [0, 440], [16, 24]);
  const navGap = useTransform(smoothY, [0, 440], [30, 18]);
  const navFontSize = useTransform(smoothY, [0, 440], [16.5, 15]);
  const logoScale = useTransform(smoothY, [0, 440], [1, 0.92]);
  const ctaHeight = useTransform(smoothY, [0, 440], [44, 38]);
  const ctaPx = useTransform(smoothY, [0, 440], [20, 16]);

  const bgAlpha = useTransform(smoothY, [200, 580], [0, 0.93]);
  const borderAlpha = useTransform(smoothY, [200, 580], [0, 0.14]);
  const shadowAlpha = useTransform(smoothY, [240, 580], [0, 0.82]);
  const blurPx = useTransform(smoothY, [200, 580], [0, 18]);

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

      {/* Aviso discreto quando houver edições salvas neste navegador */}
      {hasDraft && pathname !== '/editar' && pathname !== '/editar/' && (
        <div className="relative z-[55] border-b border-gold/30 bg-[#131B2E] px-4 py-2 text-center text-xs text-gold-light">
          Visualizando edições salvas no painel deste navegador.{' '}
          <Link href="/editar" className="font-semibold text-gold underline">
            Abrir painel /editar
          </Link>
        </div>
      )}

      {/* Barra Superior Animada F4 Partners */}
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
          className="mx-auto flex items-center justify-between gap-4 rounded-full border border-transparent"
        >
          {/* Logo oficial F4 + Partners (sem repetir F4 em texto) */}
          <motion.div style={reduce ? undefined : { scale: logoScale }} className="origin-left shrink-0">
            <Link
              href="/"
              className="group flex items-center gap-2.5 whitespace-nowrap transition-opacity hover:opacity-85"
              aria-label="F4 Partners — Página inicial"
            >
              <F4Mark idPrefix="hdr-f4" className="h-[20px] w-auto sm:h-[21px]" />
              <span className="translate-y-[1px] font-heading text-[21px] font-semibold leading-none tracking-[-0.02em] text-gold sm:text-[22px]">
                Partners
              </span>
            </Link>
          </motion.div>

          {/* Menu Desktop (>= 1100px) */}
          <motion.nav
            style={reduce ? undefined : { columnGap: navGap, fontSize: navFontSize }}
            className="hidden items-center font-medium min-[1100px]:flex"
            aria-label="Menu principal"
          >
            <Link
              href="/dolarizacao"
              className={`whitespace-nowrap py-1.5 transition-colors hover:text-gold ${
                isAtivo('/dolarizacao') ? 'text-gold' : 'text-ink'
              }`}
            >
              Dolarização
            </Link>

            {/* Menu suspenso "A F4 também ajuda com" no padrão escuro e dourado */}
            <div className="group relative">
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap py-1.5 text-ink transition-colors group-hover:text-gold"
              >
                <span>Outros serviços</span>
                <svg className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:rotate-180" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6l4 4 4-4" />
                </svg>
              </button>
              <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="rounded-2xl border border-white/12 bg-[#0D1424]/98 p-2.5 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.92)] backdrop-blur-xl">
                  <p className="px-3.5 pb-2 pt-1 font-heading text-[11px] font-bold uppercase tracking-widest text-gold/80">
                    A F4 também ajuda com
                  </p>
                  {OUTROS_SERVICOS.map(([num, href, label]) => (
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

            <Link
              href="/sobre"
              className={`whitespace-nowrap py-1.5 transition-colors hover:text-gold ${
                isAtivo('/sobre') ? 'text-gold' : 'text-ink'
              }`}
            >
              Sobre nós
            </Link>

            <Link
              href="/agendar"
              className={`whitespace-nowrap py-1.5 transition-colors hover:text-gold ${
                isAtivo('/agendar') ? 'text-gold' : 'text-ink'
              }`}
            >
              Agendar conversa
            </Link>

            {/* Área do cliente: link exclusivo no menu e no rodapé */}
            <a
              href={data.config.linkAreaCliente}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-[14px] font-medium text-ink/90 transition hover:border-gold/50 hover:text-gold"
            >
              Área do cliente ↗
            </a>
          </motion.nav>

          {/* Botão principal à direita + Botão menu celular */}
          <div className="flex shrink-0 items-center gap-2.5">
            <motion.a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              style={reduce ? undefined : { height: ctaHeight, paddingLeft: ctaPx, paddingRight: ctaPx }}
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#E3CCA0] via-[#C9A86A] to-[#A98B52] font-heading text-[13px] font-bold text-[#070B14] shadow-[0_10px_28px_-10px_rgba(201,168,106,0.65)] transition-transform duration-300 hover:scale-[1.03]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap">Conversar no WhatsApp</span>
            </motion.a>

            <button
              ref={btn}
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/18 bg-surface/90 backdrop-blur min-[1100px]:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 top-0 h-[1.8px] w-full bg-ink transition-transform duration-500 ${
                    open ? 'translate-y-[6px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[1.8px] w-full bg-ink transition-transform duration-500 ${
                    open ? '-translate-y-[6px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* Menu Celular em tela cheia com abertura animada e letras grandes */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            key="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: EASE }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#070B14] px-6 pb-14 pt-28 min-[1100px]:hidden"
          >
            <nav className="mx-auto flex max-w-lg flex-col" aria-label="Menu celular">
              {[
                ['/', 'Início'],
                ['/dolarizacao', 'Dolarização (como funciona e riscos)'],
                ['/planejamento-patrimonial', 'Planejamento patrimonial'],
                ['/consorcio', 'Consórcio'],
                ['/seguros', 'Seguros'],
                ['/educacao-financeira', 'Educação financeira'],
                ['/sobre', 'Sobre nós'],
                ['/agendar', 'Agendar conversa']
              ].map(([href, label], i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.035, duration: 0.42, ease: EASE }}
                >
                  <Link
                    href={href}
                    className="block border-b border-white/10 py-4 font-heading text-[20px] font-semibold text-ink transition hover:text-gold"
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.42, ease: EASE }}
              >
                <a
                  href={data.config.linkAreaCliente}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border-b border-white/10 py-4 font-heading text-[20px] font-semibold text-gold"
                >
                  Área do cliente (Global Link Capital) ↗
                </a>
              </motion.div>

              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-8 w-full">
                <WhatsAppIcon />
                <span>{data.config.textoBotaoWhatsapp}</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Conteúdo principal */}
      <main id="conteudo">{children}</main>

      {/* Rodapé Institucional F4 Partners com moldura arredondada, marca d'água e Aviso Fixo de Riscos */}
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
            {/* Aviso Fixo Obrigatório de Riscos no Rodapé */}
            <div className="mb-14 rounded-2xl border border-gold/30 bg-[#0B1221]/90 p-6 sm:p-7">
              <p className="eyebrow mb-2.5">Aviso importante sobre riscos e caráter educacional</p>
              <p className="text-[17px] leading-relaxed text-ink/95">{data.config.avisoRiscosFixo}</p>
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
                  Orientação educacional com 20 anos de experiência no mercado financeiro para diversificar em dólar com clareza sobre os riscos. A decisão é sempre sua.
                </p>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-7">
                  <WhatsAppIcon />
                  <span>{data.config.textoBotaoWhatsapp}</span>
                </a>
              </div>

              <div className="md:col-span-4">
                <h2 className="mb-5 font-heading text-[16px] font-bold uppercase tracking-wider text-gold">
                  Como ajudamos
                </h2>
                <ul className="space-y-3.5 text-[17px] text-muted">
                  <li>
                    <Link className="transition hover:text-gold" href="/dolarizacao">
                      Dolarização (como funciona e riscos)
                    </Link>
                  </li>
                  {OUTROS_SERVICOS.map(([, href, label]) => (
                    <li key={href}>
                      <Link className="transition hover:text-gold" href={href}>
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3">
                <h2 className="mb-5 font-heading text-[16px] font-bold uppercase tracking-wider text-gold">
                  Institucional &amp; Legal
                </h2>
                <ul className="space-y-3.5 text-[17px] text-muted">
                  <li>
                    <Link className="transition hover:text-gold" href="/sobre">
                      Sobre nós (sócios e trajetória)
                    </Link>
                  </li>
                  <li>
                    <Link className="transition hover:text-gold" href="/agendar">
                      Agendar conversa
                    </Link>
                  </li>
                  <li>
                    <a
                      href={data.config.linkAreaCliente}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-gold"
                    >
                      Área do cliente ↗
                    </a>
                  </li>
                  <li>
                    <Link className="transition hover:text-gold" href="/privacidade">
                      Política de privacidade, termos e riscos
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="relative border-t border-line">
            <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-6 py-7 text-[15px] text-muted/85 sm:flex-row sm:items-center sm:px-10">
              <p>© {new Date().getFullYear()} F4 Partners. Todos os direitos reservados.</p>
              <Link href="/editar" className="text-gold/85 underline transition hover:text-gold">
                Painel de edição sem código (/editar)
              </Link>
            </div>
          </div>
        </footer>
      </div>

      <FloatingWhatsApp />

      {/* Banner de Cookies Obrigatório (LGPD) no padrão escuro e dourado da F4 */}
      {cookieConsent === 'pending' && (
        <div
          role="region"
          aria-label="Aviso de privacidade e cookies"
          className="fixed inset-x-3 bottom-3 z-[75] mx-auto max-w-5xl rounded-2xl border border-gold/35 bg-[#0B1221]/96 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-6"
        >
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <p className="max-w-2xl text-[16px] leading-relaxed text-ink/90">
              Utilizamos cookies essenciais para o funcionamento do site e, com a sua autorização, métricas anônimas de visitação conforme a nossa{' '}
              <Link href="/privacidade" className="font-semibold text-gold underline">
                Política de Privacidade (LGPD)
              </Link>
              .
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setCookieConsent('essential')}
                className="min-h-[48px] cursor-pointer rounded-full border border-white/20 bg-white/[0.04] px-5 py-2 font-heading text-[15px] font-semibold text-ink transition hover:border-gold/50"
              >
                Apenas essenciais
              </button>
              <button
                type="button"
                onClick={() => setCookieConsent('accepted')}
                className="min-h-[48px] cursor-pointer rounded-full bg-gradient-to-br from-[#E3CCA0] via-[#C9A86A] to-[#A98B52] px-6 py-2 font-heading text-[15px] font-bold text-[#070B14] shadow-lg"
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
