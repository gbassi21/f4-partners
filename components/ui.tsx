'use client';
import { Fragment, useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue
} from 'framer-motion';
import { unsplashImg } from '@/lib/defaultData';
import { buildWhatsAppHref, useSiteData } from './SiteDataProvider';

export const EASE = [0.2, 0.7, 0.2, 1] as const;
export const VEIL_EASE = [0.33, 0, 0.2, 1] as const;

/** Símbolo oficial F4 em 3D dobrado (sem caixa ao redor, pronto para casar direto com "Partners") */
export function F4Mark({ idPrefix, className = 'h-[20px] w-auto' }: { idPrefix: string; className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 360 240" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-light`} x1="0" y1="0" x2="220" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E5EC" />
          <stop offset="55%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-ft`} x1="125" y1="12" x2="178" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFDFDF" stopOpacity={0} />
          <stop offset="70%" stopColor="#8F8F8F" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#141414" stopOpacity={0.9} />
        </linearGradient>
        <linearGradient id={`${idPrefix}-fm`} x1="95" y1="108" x2="148" y2="126" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFDFDF" stopOpacity={0} />
          <stop offset="70%" stopColor="#8F8F8F" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#141414" stopOpacity={0.9} />
        </linearGradient>
        <linearGradient id={`${idPrefix}-dark`} x1="335" y1="19" x2="195" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4B5262" />
          <stop offset="55%" stopColor="#737B8C" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-sh`} x1="284" y1="169" x2="316" y2="169" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#000000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0.72} />
        </linearGradient>
      </defs>
      <path d="M0 0 H200 L158 42 H49 V96 H170 L128 138 H49 V240 H0 V0 Z" fill={`url(#${idPrefix}-light)`} />
      <polygon points="118,0 200,0 158,42 118,42" fill={`url(#${idPrefix}-ft)`} />
      <polygon points="88,96 170,96 128,138 88,138" fill={`url(#${idPrefix}-fm)`} />
      <polygon points="164,42 202,4 202,42" fill="#F1F5F9" />
      <polygon points="134,138 172,100 172,138" fill="#F1F5F9" />
      <path d="M296 19 H351 L234 149 H316 V190 H178 V142 L296 19 Z" fill={`url(#${idPrefix}-dark)`} />
      <rect x="284" y="149" width="32" height="41" fill={`url(#${idPrefix}-sh)`} />
      <polygon points="315,99 331,83 359,83 359,240 315,240" fill={`url(#${idPrefix}-light)`} />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'h-5 w-5 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.98.58 3.82 1.58 5.38L2.5 22l4.76-1.06A9.96 9.96 0 0012.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2zm5.82 14.18c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.14.12-1.84-.12-.42-.14-.98-.32-1.68-.62-2.96-1.28-4.88-4.26-5.02-4.46-.14-.2-1.2-1.6-1.2-3.04 0-1.46.76-2.18 1.04-2.48.28-.3.6-.38.8-.38h.58c.18 0 .44-.08.68.52.24.6.84 2.06.92 2.22.08.16.12.34.02.54-.1.2-.14.34-.28.5-.14.16-.3.36-.42.48-.14.14-.3.3-.12.6.18.3.78 1.3 1.68 2.1 1.16 1.04 2.14 1.36 2.44 1.5.3.14.48.12.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.26.68-.16.28.1 1.78.84 2.08 1 .3.14.5.22.58.34.08.12.08.7-.16 1.38z" />
    </svg>
  );
}

/** Caixa de seleção personalizada no padrão escuro e dourado F4 */
export function CustomSelect({
  id,
  value,
  onChange,
  options
}: {
  id: string;
  value: string;
  onChange: (val: string) => void;
  options: readonly string[];
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: globalThis.MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`field flex items-center justify-between text-left cursor-pointer ${
          open ? '!border-gold ring-2 ring-gold/15' : ''
        }`}
      >
        <span>{value}</span>
        <svg
          className={`h-4 w-4 shrink-0 text-gold transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 7.5L10 12l4.5-4.5" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-white/12 bg-[#0D1424]/98 p-1.5 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          >
            {options.map((opt) => {
              const active = value === opt;
              return (
                <li key={opt} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-left text-[16px] transition-colors ${
                      active
                        ? 'bg-gold/15 font-semibold text-gold'
                        : 'text-ink/85 hover:bg-white/[0.05] hover:text-ink'
                    }`}
                  >
                    <span>{opt}</span>
                    {active && <span className="text-sm text-gold">✓</span>}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

const PREFETCH_ROUTES = [
  '/dolarizacao',
  '/planejamento-patrimonial',
  '/consorcio',
  '/seguros',
  '/educacao-financeira',
  '/sobre',
  '/agendar',
  '/privacidade'
];

function decodeImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    if (!src) return resolve();
    const im = new window.Image();
    const done = () => resolve();
    im.onload = () => {
      if (typeof im.decode === 'function') im.decode().catch(() => {}).finally(done);
      else done();
    };
    im.onerror = done;
    im.src = src;
  });
}

function waitForGlobeCanvas(maxWaitMs = 2000): Promise<void> {
  return new Promise((resolve) => {
    const hero = document.getElementById('home-hero');
    if (!hero) return resolve();
    const start = performance.now();
    const check = () => {
      const canvas = hero.querySelector('canvas');
      if (canvas || performance.now() - start >= maxWaitMs) {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      } else {
        requestAnimationFrame(check);
      }
    };
    check();
  });
}

/** Tela de abertura cinematográfica com pré-carregamento real (0% -> 100%) e revelação suave sobre a primeira dobra */
export function IntroCurtain() {
  const reduce = useReducedMotion();
  const router = useRouter();
  const [pct, setPct] = useState(0);
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setGone(true);
      return;
    }

    // Se o visitante já viu a abertura nesta sessão, passa direto sem repetir a espera em cada troca de aba
    try {
      if (sessionStorage.getItem('f4_intro_seen_v3') === '1') {
        setGone(true);
        return;
      }
    } catch {
      // Continua normalmente
    }

    let cancelled = false;
    let targetPct = 8;
    let currentPct = 0;
    let tasksFinished = false;
    let minTimeReached = false;
    let dissolveStarted = false;
    let unmountTimer: number | undefined;
    let holdTimer: number | undefined;

    const bump = (val: number) => {
      if (val > targetPct) targetPct = val;
    };

    const triggerFade = () => {
      if (dissolveStarted || cancelled) return;
      dissolveStarted = true;
      setPct(100);
      try {
        sessionStorage.setItem('f4_intro_seen_v3', '1');
      } catch {
        // Ignora
      }
      holdTimer = window.setTimeout(() => {
        if (cancelled) return;
        setFading(true);
        unmountTimer = window.setTimeout(() => {
          if (!cancelled) setGone(true);
        }, 2350);
      }, 220);
    };

    const ticker = window.setInterval(() => {
      if (cancelled || dissolveStarted) return;
      const cap = tasksFinished && minTimeReached ? 100 : Math.min(96, targetPct);
      if (currentPct < cap) {
        const step = Math.max(1, Math.ceil((cap - currentPct) * 0.18));
        currentPct = Math.min(cap, currentPct + step);
        setPct(currentPct);
      }
      if (currentPct >= 100 && tasksFinished && minTimeReached) {
        window.clearInterval(ticker);
        triggerFade();
      }
    }, 40);

    const minTimer = window.setTimeout(() => {
      minTimeReached = true;
      if (tasksFinished) bump(100);
    }, 1500);

    const safetyTimer = window.setTimeout(() => {
      tasksFinished = true;
      minTimeReached = true;
      bump(100);
      triggerFade();
    }, 3400);

    (async () => {
      if (document.readyState !== 'complete') {
        await new Promise<void>((res) => window.addEventListener('load', () => res(), { once: true }));
      }
      if (cancelled) return;
      bump(28);

      if (document.fonts?.ready) {
        await document.fonts.ready.catch(() => {});
      }
      if (cancelled) return;
      bump(48);

      await import('./HeroScene').catch(() => {});
      await waitForGlobeCanvas(1800);
      if (cancelled) return;
      bump(74);

      PREFETCH_ROUTES.forEach((route) => {
        try {
          router.prefetch(route);
        } catch {
          // Ignora
        }
      });
      bump(86);

      await Promise.allSettled(
        [
          unsplashImg('photo-1486406146926-c627a92ad1ab'),
          unsplashImg('photo-1477959858617-67f85cf4f1df')
        ].map((u) => decodeImage(u))
      );
      if (cancelled) return;

      tasksFinished = true;
      if (minTimeReached) bump(100);
    })();

    return () => {
      cancelled = true;
      window.clearInterval(ticker);
      window.clearTimeout(minTimer);
      window.clearTimeout(safetyTimer);
      if (holdTimer) window.clearTimeout(holdTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
    };
  }, [reduce, router]);

  if (gone) return null;

  return (
    <motion.div
      aria-hidden="true"
      onWheel={(e) => {
        if (!fading) e.preventDefault();
      }}
      initial={{ opacity: 1 }}
      animate={{ opacity: fading ? 0 : 1 }}
      transition={{ duration: 2.25, ease: VEIL_EASE }}
      className={`fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#070B14] will-change-[opacity] ${
        fading ? 'pointer-events-none' : 'touch-none'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-[140%] w-[36%] rotate-[28deg] bg-gradient-to-b from-gold/[0.08] via-gold/[0.03] to-transparent" />
        <div className="absolute left-[12%] -bottom-24 h-[120%] w-[20%] rotate-[28deg] border-r border-gold/10 bg-gradient-to-t from-white/[0.025] to-transparent" />
      </div>

      <motion.div
        animate={{ opacity: fading ? 0 : 1 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="relative flex flex-col items-center gap-5"
      >
        <div className="flex items-center gap-3.5 sm:gap-4">
          <svg className="h-12 w-auto sm:h-14" viewBox="0 0 360 240" fill="none">
            <defs>
              <linearGradient id="sp-f4-light" x1="0" y1="0" x2="220" y2="240" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E2E5EC" />
                <stop offset="55%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>
              <linearGradient id="sp-f4-ft" x1="125" y1="12" x2="178" y2="30" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DFDFDF" stopOpacity={0} />
                <stop offset="70%" stopColor="#8F8F8F" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#141414" stopOpacity={0.9} />
              </linearGradient>
              <linearGradient id="sp-f4-fm" x1="95" y1="108" x2="148" y2="126" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#DFDFDF" stopOpacity={0} />
                <stop offset="70%" stopColor="#8F8F8F" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#141414" stopOpacity={0.9} />
              </linearGradient>
              <linearGradient id="sp-f4-dark" x1="335" y1="19" x2="195" y2="190" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4B5262" />
                <stop offset="55%" stopColor="#737B8C" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
              <linearGradient id="sp-f4-sh" x1="284" y1="169" x2="316" y2="169" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#000000" stopOpacity={0} />
                <stop offset="100%" stopColor="#000000" stopOpacity={0.72} />
              </linearGradient>
            </defs>

            <motion.g
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
            >
              <path d="M0 0 H200 L158 42 H49 V96 H170 L128 138 H49 V240 H0 V0 Z" fill="url(#sp-f4-light)" />
              <polygon points="118,0 200,0 158,42 118,42" fill="url(#sp-f4-ft)" />
              <polygon points="88,96 170,96 128,138 88,138" fill="url(#sp-f4-fm)" />
              <polygon points="164,42 202,4 202,42" fill="#F1F5F9" />
              <polygon points="134,138 172,100 172,138" fill="#F1F5F9" />
            </motion.g>

            <motion.g
              initial={{ opacity: 0, y: -55 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.55, ease: EASE }}
            >
              <path d="M296 19 H351 L234 149 H316 V190 H178 V142 L296 19 Z" fill="url(#sp-f4-dark)" />
              <rect x="284" y="149" width="32" height="41" fill="url(#sp-f4-sh)" />
              <polygon points="315,99 331,83 359,83 359,240 315,240" fill="url(#sp-f4-light)" />
            </motion.g>
          </svg>

          <motion.span
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            className="translate-y-[2px] font-heading text-4xl font-semibold leading-none tracking-[-0.025em] text-gold sm:text-5xl"
          >
            Partners
          </motion.span>
        </div>

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: EASE }}
          className="font-heading text-[11px] font-semibold uppercase tracking-[0.28em] text-muted"
        >
          Orientação Patrimonial &amp; Visão Internacional
        </motion.span>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex w-44 flex-col items-center gap-2 pt-1"
        >
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-light transition-[width] duration-150 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="font-mono text-[11px] tabular-nums tracking-widest text-muted">{pct}%</span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Botão Flutuante WhatsApp (#25D366) conectado ao número editável do painel /editar */
export function FloatingWhatsApp() {
  const { data } = useSiteData();
  const [visible, setVisible] = useState(false);
  const waHref = buildWhatsAppHref(data.config.whatsappNumero, data.config.whatsappMensagem);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.45);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={data.config.textoBotaoWhatsapp}
      className={`group fixed bottom-6 right-6 z-40 flex h-[58px] items-center rounded-full border border-gold/45 bg-[#0B1221]/95 px-[15px] text-ink shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md transition-all duration-[450ms] [transition-timing-function:cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-0.5 ${
        visible ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-6 scale-90 opacity-0'
      }`}
    >
      <F4Mark idPrefix="fab-f4" className="h-[26px] w-auto" />
      <span
        aria-hidden="true"
        className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-[#070B14] bg-[#25D366] text-white"
      >
        <WhatsAppIcon className="h-3.5 w-3.5" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold opacity-0 transition-all duration-[450ms] [transition-timing-function:cubic-bezier(0.2,0.7,0.2,1)] group-hover:ml-2.5 group-hover:mr-1.5 group-hover:max-w-[260px] group-hover:opacity-100">
        {data.config.textoBotaoWhatsapp}
      </span>
    </a>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 54,
  className = ''
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SplitHeading({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  gold
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  gold?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const Tag = as;
  const words = text.split(' ');
  const goldWords = gold ? gold.split(' ') : [];

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
        <span aria-hidden className="inline-block overflow-hidden align-bottom pb-[.14em] -mb-[.14em]">
          <motion.span
            className={`inline-block ${goldWords.some((gw) => w.toLowerCase().includes(gw.toLowerCase())) ? 'text-gold' : ''}`}
            initial={reduce ? false : { y: '105%' }}
            animate={reduce || inView ? { y: 0 } : { y: '105%' }}
            transition={{ duration: 0.65, ease: EASE, delay: delay + Math.min(i, 12) * 0.04 }}
          >
            {w}
          </motion.span>
        </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}

export function WordsLit({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <h2 ref={ref} className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <LitWord progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </LitWord>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </h2>
  );
}

function LitWord({
  children,
  progress,
  range
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
{children}
    </motion.span>
  );
}

export function Magnetic({ children, strength = 0.2 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  const move = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={move}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

export function Spot({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    ref.current!.style.setProperty('--x', `${e.clientX - r.left}px`);
    ref.current!.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={move} className={`spot ${className}`}>
      {children}
    </div>
  );
}

export function Counter({
  to,
  prefix = '',
  suffix = ''
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  // Exibe sempre o valor real desde a renderização estática (evita exibir "0" em mobile, SSR ou conexões rápidas)
  return (
    <span>
      {prefix}
      {to}
      {suffix}
    </span>
  );
}

export function ServiceDiagram({
  type,
  className = ''
}: {
  type: 'internacional' | 'patrimonio' | 'consorcio' | 'seguros' | 'educacao' | 'sobre' | 'institucional';
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-br from-[#0D1527] via-[#090F1D] to-[#060A13] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_48px_-20px_rgba(0,0,0,0.75)] sm:p-8 ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(circle at 85% 15%, rgba(201,168,106,0.16), transparent 55%), radial-gradient(circle at 15% 88%, rgba(16,185,129,0.1), transparent 50%)'
        }}
      />

      {type === 'internacional' && (
        <div className="relative space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="eyebrow">Arquitetura da Diversificação</span>
            <span className="rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-[12px] font-semibold tracking-[0.02em] text-gold">
              Visão Multimoeda
            </span>
          </div>

          <div className="space-y-3.5">
            {/* Nó de origem: Patrimônio Local (raio concêntrico 16px dentro do container de 28px, respiro amplo 20x18px) */}
            <div className="rounded-2xl border border-white/[0.09] bg-[#070B14]/90 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[12.5px] font-medium tracking-[0.03em] text-muted">Patrimônio Local</p>
                  <p className="mt-1 font-heading text-[19px] font-bold tracking-[-0.015em] text-ink">
                    BRL · Brasil
                  </p>
                </div>
                <span className="rounded-full border border-emerald/25 bg-emerald/10 px-3.5 py-1.5 text-[12px] font-semibold text-emerald">
                  Liquidez e cotidiano
                </span>
              </div>
            </div>

            {/* Conector de câmbio com amplo respiro horizontal e vertical (nunca espreme o rótulo) */}
            <div className="flex items-center gap-3 px-2 py-0.5" aria-hidden="true">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/45 to-gold/45" />
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-[#0B1221] px-4 py-1.5 font-heading text-[12px] font-semibold tracking-[0.03em] text-gold shadow-sm">
                <span>Câmbio regulado</span>
                <span className="text-gold/70">↓</span>
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/45 to-gold/45" />
            </div>

            {/* Nós de destino e avaliação com padding generoso (px-5 py-4) */}
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-gold/35 bg-[#070B14]/90 px-5 py-4 shadow-[inset_0_1px_0_rgba(201,168,106,0.12)]">
                <p className="text-[12px] font-medium tracking-[0.03em] text-gold/85">Parcela Internacional</p>
                <p className="mt-1 font-heading text-[17.5px] font-bold tracking-[-0.015em] text-gold">
                  USD · Moeda Forte
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                  Titularidade própria
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.09] bg-[#070B14]/90 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                <p className="text-[12px] font-medium tracking-[0.03em] text-muted">Leitura Prévia</p>
                <p className="mt-1 font-heading text-[17.5px] font-bold tracking-[-0.015em] text-ink">
                  Custos &amp; Riscos
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                  Spread · IOF · Oscilação
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {['Compreensão prévia', 'Canais regulados', 'Autonomia total'].map((pill) => (
              <div
                key={pill}
                className="rounded-xl border border-white/[0.07] bg-[#070B14]/70 px-4 py-2.5 text-center text-[12.5px] font-medium tracking-[0.01em] text-muted"
              >
                {pill}
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'patrimonio' && (
        <div className="relative space-y-5">
          <span className="eyebrow">Mapa Patrimonial Consolidado</span>

          <div className="rounded-2xl border border-gold/35 bg-[#070B14]/90 px-5 py-4 text-center shadow-[inset_0_1px_0_rgba(201,168,106,0.12)]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">Núcleo de Decisão</p>
            <p className="mt-1 font-heading text-[18px] font-bold tracking-[-0.015em] text-ink">
              Família &amp; Objetivos de Longo Prazo
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {[
              ['Imóveis & Bens', 'Visão organizada do patrimônio'],
              ['Reservas & Liquidez', 'Disponibilidade e tranquilidade'],
              ['Compromissos', 'Prazos e fluxo familiar'],
              ['Diálogo Técnico', 'Pauta clara para jurídico e contábil']
            ].map(([titulo, sub]) => (
              <div
                key={titulo}
                className="rounded-2xl border border-white/[0.09] bg-[#070B14]/85 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <p className="font-heading text-[16px] font-bold tracking-[-0.01em] text-ink">{titulo}</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'consorcio' && (
        <div className="relative space-y-5">
          <span className="eyebrow">Leitura de Regras e Custos</span>
          <div className="space-y-3.5">
            {[
              ['Taxa de administração diluída', 'Avaliada no custo total', '72%'],
              ['Reajuste anual (INCC / IPCA)', 'Simulado no orçamento', '54%'],
              ['Assembleias: sorteio ou lance', 'Sem promessa de data fixa', '88%']
            ].map(([t, s, w]) => (
              <div
                key={t}
                className="rounded-2xl border border-white/[0.09] bg-[#070B14]/85 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
                  <span className="font-semibold text-ink">{t}</span>
                  <span className="text-[12.5px] font-medium text-gold">{s}</span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold-light" style={{ width: w }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {type === 'seguros' && (
        <div className="relative space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span className="eyebrow">Camadas de Proteção Familiar</span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-gold/35 bg-gold/10 text-gold">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5.5c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3z" />
              </svg>
            </span>
          </div>

          <div className="space-y-3.5">
            {[
              ['Necessidade real da família', 'Dimensionamento de despesas, dependentes e reserva'],
              ['Coberturas e liquidez', 'Compreensão de indenizações em vida e amparo sucessório'],
              ['Carências, limites e exclusões', 'Leitura atenta das condições gerais antes da contratação']
            ].map(([titulo, desc]) => (
              <div
                key={titulo}
                className="rounded-2xl border border-white/[0.09] bg-[#070B14]/85 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <p className="font-heading text-[16px] font-bold tracking-[-0.01em] text-ink">{titulo}</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {(type === 'educacao' || type === 'sobre' || type === 'institucional') && (
        <div className="relative space-y-5">
          <span className="eyebrow">
            {type === 'sobre' ? 'Princípios de Atuação F4' : 'Método de Decisão Consciente'}
          </span>
          <div className="grid gap-3.5 sm:grid-cols-3">
            {[
              ['01', 'Compreender', 'Conceitos, mecanismos e alternativas sem jargões.'],
              ['02', 'Avaliar', 'Custos totais, liquidez, obrigações e riscos reais.'],
              ['03', 'Decidir', 'Escolha autônoma e consciente no ritmo da família.']
            ].map(([n, t, d]) => (
              <div
                key={n}
                className="rounded-2xl border border-white/[0.09] bg-[#070B14]/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <span className="font-heading text-xs font-bold tracking-[0.06em] text-gold">{n}</span>
                <p className="mt-2 font-heading text-[17px] font-bold tracking-[-0.01em] text-ink">{t}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Marquee({ children, reverse }: { children: ReactNode; reverse?: boolean }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee" style={reverse ? { animationDirection: 'reverse' } : undefined}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

export function ParallaxImage({
  id,
  alt,
  className = '',
  priority,
  aspect = 'aspect-[4/3]',
  open
}: {
  id: string;
  alt: string;
  className?: string;
  priority?: boolean;
  aspect?: string;
  open?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const clip = useTransform(scrollYProgress, [0, 0.4], ['inset(12% 12% round 24px)', 'inset(0% 0% round 24px)']);
  return (
    <motion.div
      ref={ref}
      style={open ? { clipPath: clip } : undefined}
      className={`relative overflow-hidden rounded-3xl border border-line ${aspect} ${className}`}
    >
      <motion.div style={{ y, scale: 1.18 }} className="absolute inset-0">
        <Image
          src={unsplashImg(id)}
          alt={alt}
          fill
          sizes="(min-width:1024px) 50vw, 100vw"
          priority={priority}
          className="object-cover brightness-[.72] saturate-[.85]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/20" />
    </motion.div>
  );
}

/** Selo giratório F4 com frase 100% em conformidade jurídica */
export function RotatingBadge({
  text = '20 ANOS DE MERCADO • A DECISÃO É SEMPRE SUA •',
  className = ''
}: {
  text?: string;
  className?: string;
}) {
  return (
    <div className={`relative grid place-items-center ${className}`}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow text-gold/85" aria-hidden>
        <defs>
          <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fontSize="7.8" fill="currentColor" fontWeight="600">
          <textPath href="#circ" textLength="282">
            {text}
          </textPath>
        </text>
      </svg>
      <F4Mark idPrefix="rot-f4" className="h-3.5 w-auto" />
    </div>
  );
}

export function Donut({ values, className = '' }: { values: [number, string][]; className?: string }) {
  const R = 38;
  const C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <svg viewBox="0 0 100 100" className={`-rotate-90 ${className}`} aria-hidden>
      <circle cx="50" cy="50" r={R} stroke="rgba(255,255,255,.07)" strokeWidth="9" fill="none" />
      {values.map(([v, c], i) => {
        const len = (v / 100) * C - 3;
        const off = -(acc / 100) * C;
        acc += v;
        return (
          <motion.circle
            key={i}
            cx="50"
            cy="50"
            r={R}
            stroke={c}
            strokeWidth="9"
            fill="none"
            strokeLinecap="round"
            strokeDashoffset={off}
            initial={{ strokeDasharray: `0 ${C}` }}
            whileInView={{ strokeDasharray: `${len} ${C}` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE, delay: i * 0.12 }}
          />
        );
      })}
    </svg>
  );
                }
