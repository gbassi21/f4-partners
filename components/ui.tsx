'use client';
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import Image from 'next/image';
import {
  animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue
} from 'framer-motion';
import { img, WHATSAPP } from '@/lib/site';

/** Curva padrão do guia de animações: cubic-bezier(0.2, 0.7, 0.2, 1) */
export const EASE = [0.2, 0.7, 0.2, 1] as const;
export const SMOOTH_DISSOLVE = [0.22, 1, 0.36, 1] as const;

let introDone = false;

/** Hook para sincronizar a entrada do Hero exatamente quando o dissolve lento começa. */
export function useIntroReady() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(() => introDone);

  useEffect(() => {
    if (reduce || introDone) {
      setReady(true);
      return;
    }
    const onReady = () => setReady(true);
    window.addEventListener('f4:intro-ready', onReady);
    return () => window.removeEventListener('f4:intro-ready', onReady);
  }, [reduce]);

  return !!reduce || ready;
}

/**
 * Tela de abertura (Splash Dissolve Cadenciado + Sincronizado com Load):
 * - F entra pela esquerda (1.25s, delay 0.25s)
 * - 4 desce de cima (1.25s, delay 0.75s)
 * - Aguarda montagem completa (mín. 3000ms) + carregamento completo da janela (window load, teto de segurança 4300ms)
 *   para que fontes, scripts e o globo WebGL já estejam aquecidos antes de liberar a tela
 * - Faz dissolve lento e contínuo de 1.85s da cor sólida (#070B14) para transparente
 */
export function IntroCurtain() {
  const reduce = useReducedMotion();
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (reduce) {
      introDone = true;
      window.dispatchEvent(new Event('f4:intro-ready'));
      setGone(true);
      return;
    }

    let minTimeReached = false;
    let pageLoaded = document.readyState === 'complete';
    let started = false;
    let unmountTimer: number | undefined;

    const startDissolve = () => {
      if (started) return;
      started = true;
      // Duplo rAF garante que qualquer pintura pesada nos bastidores já estabilizou antes do fade
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          introDone = true;
          setFading(true);
          window.dispatchEvent(new Event('f4:intro-ready'));
          unmountTimer = window.setTimeout(() => setGone(true), 1950);
        });
      });
    };

    const tryStart = () => {
      if (minTimeReached && pageLoaded) startDissolve();
    };

    const onLoad = () => {
      pageLoaded = true;
      tryStart();
    };

    if (!pageLoaded) {
      window.addEventListener('load', onLoad, { once: true });
    }

    const minTimer = window.setTimeout(() => {
      minTimeReached = true;
      tryStart();
    }, 3000);

    // Teto de segurança caso alguma conexão externa demore demais
    const maxTimer = window.setTimeout(() => {
      pageLoaded = true;
      minTimeReached = true;
      startDissolve();
    }, 4300);

    return () => {
      window.removeEventListener('load', onLoad);
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
    };
  }, [reduce]);

  if (gone) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: fading ? 0 : 1 }}
      transition={{ duration: 1.85, ease: SMOOTH_DISSOLVE }}
      className={`fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#070B14] will-change-[opacity] ${
        fading ? 'pointer-events-none' : ''
      }`}
    >
      {/* Geometria diagonal sutil na inclinação do 4 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 -top-24 h-[140%] w-[36%] rotate-[28deg] bg-gradient-to-b from-gold/[0.08] via-gold/[0.03] to-transparent" />
        <div className="absolute left-[12%] -bottom-24 h-[120%] w-[20%] rotate-[28deg] border-r border-gold/10 bg-gradient-to-t from-white/[0.025] to-transparent" />
      </div>

      <div className="relative flex flex-col items-center gap-6">
        <svg className="h-20 w-auto sm:h-24" viewBox="0 0 360 240" fill="none">
          <defs>
            <linearGradient id="sp-f4-light" x1="0" y1="0" x2="220" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D9D9D9" />
              <stop offset="55%" stopColor="#ECECEC" />
              <stop offset="100%" stopColor="#CFCFCF" />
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
              <stop offset="0%" stopColor="#8F7340" />
              <stop offset="55%" stopColor="#C9A86A" />
              <stop offset="100%" stopColor="#DEC48F" />
            </linearGradient>
            <linearGradient id="sp-f4-sh" x1="284" y1="169" x2="316" y2="169" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#000000" stopOpacity={0} />
              <stop offset="100%" stopColor="#000000" stopOpacity={0.72} />
            </linearGradient>
          </defs>

          {/* Parte 1: F entra pela esquerda (-60px, 1.25s, delay 0.25s) */}
          <motion.g
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.25, delay: 0.25, ease: EASE }}
          >
            <path d="M0 0 H200 L158 42 H49 V96 H170 L128 138 H49 V240 H0 V0 Z" fill="url(#sp-f4-light)" />
            <polygon points="118,0 200,0 158,42 118,42" fill="url(#sp-f4-ft)" />
            <polygon points="88,96 170,96 128,138 88,138" fill="url(#sp-f4-fm)" />
            <polygon points="164,42 202,4 202,42" fill="#E8E8E8" />
            <polygon points="134,138 172,100 172,138" fill="#E8E8E8" />
          </motion.g>

          {/* Parte 2: Haste diagonal e vertical do 4 descem de cima (-70px, 1.25s, delay 0.75s) */}
          <motion.g
            initial={{ opacity: 0, y: -70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.25, delay: 0.75, ease: EASE }}
          >
            <path d="M296 19 H351 L234 149 H316 V190 H178 V142 L296 19 Z" fill="url(#sp-f4-dark)" />
            <rect x="284" y="149" width="32" height="41" fill="url(#sp-f4-sh)" />
            <polygon points="315,99 331,83 359,83 359,240 315,240" fill="url(#sp-f4-light)" />
          </motion.g>
        </svg>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 1.35, ease: EASE }}
          className="font-heading text-xs font-semibold uppercase tracking-[0.28em] text-gold/90"
        >
          F4 Partners &bull; Multi Family Office
        </motion.span>

        {/* Fio de progresso sutil indicando preparo completo da cena */}
        <div className="h-px w-36 overflow-hidden bg-white/10">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.6, delay: 0.3, ease: EASE }}
            className="h-full w-full origin-left bg-gradient-to-r from-gold/40 via-gold to-gold-light"
          />
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Botão Flutuante WhatsApp (#25D366):
 * - Aparece após rolar metade da altura da tela
 * - Repouso: círculo verde só com o ícone
 * - Hover ou foco: expande em 0.45s revelando "Fale no WhatsApp"
 */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/${WHATSAPP}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale no WhatsApp"
      className={`group fixed bottom-6 right-6 z-40 flex h-[52px] items-center rounded-full bg-[#25D366] px-[14px] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.55)] transition-all duration-[450ms] [transition-timing-function:cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-0.5 focus-visible:outline-white ${
        visible ? 'translate-y-0 scale-100 opacity-100' : 'pointer-events-none translate-y-6 scale-90 opacity-0'
      }`}
    >
      <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.98.58 3.82 1.58 5.38L2.5 22l4.76-1.06A9.96 9.96 0 0012.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2zm5.82 14.18c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.14.12-1.84-.12-.42-.14-.98-.32-1.68-.62-2.96-1.28-4.88-4.26-5.02-4.46-.14-.2-1.2-1.6-1.2-3.04 0-1.46.76-2.18 1.04-2.48.28-.3.6-.38.8-.38h.58c.18 0 .44-.08.68.52.24.6.84 2.06.92 2.22.08.16.12.34.02.54-.1.2-.14.34-.28.5-.14.16-.3.36-.42.48-.14.14-.3.3-.12.6.18.3.78 1.3 1.68 2.1 1.16 1.04 2.14 1.36 2.44 1.5.3.14.48.12.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.26.68-.16.28.1 1.78.84 2.08 1 .3.14.5.22.58.34.08.12.08.7-.16 1.38z" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-[450ms] [transition-timing-function:cubic-bezier(0.2,0.7,0.2,1)] group-hover:ml-2.5 group-hover:mr-1.5 group-hover:max-w-[160px] group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:mr-1.5 group-focus-visible:max-w-[160px] group-focus-visible:opacity-100">
        Fale no WhatsApp
      </span>
    </a>
  );
}

/** Fade-up ao rolar: gatilho 12% do elemento visível, executa uma vez. */
export function Reveal({
  children,
  delay = 0,
  y = 72,
  active = true,
  className = ''
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  active?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const show = !!reduce || (active && inView);
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.55, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Título com palavras subindo e ênfase em palavra-chave dourada. */
export function SplitHeading({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  gold,
  active = true
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  gold?: string;
  active?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const show = !!reduce || (active && inView);
  const Tag = as;
  const words = text.split(' ');
  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[.14em] -mb-[.14em] mr-[.26em]">
          <motion.span
            className={`inline-block ${gold && gold.split(' ').includes(w) ? 'text-gold' : ''}`}
            initial={reduce ? false : { y: '105%' }}
            animate={show ? { y: 0 } : { y: '105%' }}
            transition={{ duration: 0.7, ease: EASE, delay: delay + Math.min(i, 12) * 0.045 }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Palavras que acendem conforme o scroll. */
export function WordsLit({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const words = text.split(' ');
  return (
    <h2 ref={ref} className={className}>
      {words.map((w, i) => <LitWord key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</LitWord>)}
    </h2>
  );
}
function LitWord({ children, progress, range }: { children: ReactNode; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }} className="inline-block mr-[.26em]">{children}</motion.span>;
}

/** Botão/elemento magnético (só com mouse). */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 });
  const move = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect(); if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength); y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  return <motion.div ref={ref} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} className="inline-block">{children}</motion.div>;
}

/** Card com spotlight sutil. */
export function Spot({ children, className = '', as: _as }: { children: ReactNode; className?: string; as?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect(); if (!r) return;
    ref.current!.style.setProperty('--x', `${e.clientX - r.left}px`);
    ref.current!.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return <div ref={ref} onMouseMove={move} className={`spot ${className}`}>{children}</div>;
}

export function Counter({ to, prefix = '', suffix = '', duration = 2.0 }: { to: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.12 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (l) => setV(Math.round(l)) });
    return () => c.stop();
  }, [inView, to, duration]);
  return <span ref={ref}>{prefix}{v}{suffix}</span>;
}

export function Marquee({ children, reverse }: { children: ReactNode; reverse?: boolean }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee" style={reverse ? { animationDirection: 'reverse' } : undefined}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>{children}</div>
      </div>
    </div>
  );
}

/** Foto com parallax e abertura por clip-path conforme o scroll. */
export function ParallaxImage({ id, alt, className = '', priority, aspect = 'aspect-[4/5]', open }: { id: string; alt: string; className?: string; priority?: boolean; aspect?: string; open?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%']);
  const clip = useTransform(scrollYProgress, [0, 0.4], ['inset(14% 14% round 24px)', 'inset(0% 0% round 24px)']);
  return (
    <motion.div ref={ref} style={open ? { clipPath: clip } : undefined} className={`relative overflow-hidden rounded-3xl border border-line ${aspect} ${className}`}>
      <motion.div style={{ y, scale: 1.2 }} className="absolute inset-0">
        <Image src={img(id)} alt={alt} fill sizes="(min-width:1024px) 50vw, 100vw" priority={priority} className="object-cover brightness-[.75] saturate-[.85]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/20" />
    </motion.div>
  );
}

/** Selo giratório com texto em círculo. */
export function RotatingBadge({ text = 'FEE-ONLY • INDEPENDENTE • SEM COMISSÕES •', className = '' }: { text?: string; className?: string }) {
  return (
    <div className={`relative grid place-items-center ${className}`}>
      <svg viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow text-gold/85" aria-hidden>
        <defs><path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <text fontSize="8.2" fill="currentColor" fontWeight="600"><textPath href="#circ" textLength="282">{text}</textPath></text>
      </svg>
      <span className="font-heading text-base font-bold text-gold">F4</span>
    </div>
  );
}

/** Linha de gráfico que se desenha. */
export function Sparkline({ className = '' }: { className?: string }) {
  const d = 'M0,52 C16,50 22,36 38,38 S62,18 80,22 S104,30 120,10 S150,14 170,4';
  return (
    <svg viewBox="0 0 170 60" className={className} fill="none" aria-hidden>
      <defs><linearGradient id="spk" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#10B981" stopOpacity=".35" /><stop offset="1" stopColor="#10B981" stopOpacity="0" /></linearGradient></defs>
      <motion.path d={`${d} L170,60 L0,60 Z`} fill="url(#spk)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.8 }} />
      <motion.path d={d} stroke="#10B981" strokeWidth="2" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE }} />
    </svg>
  );
}

export function Donut({ values, className = '' }: { values: [number, string][]; className?: string }) {
  const R = 38, C = 2 * Math.PI * R; let acc = 0;
  return (
    <svg viewBox="0 0 100 100" className={`-rotate-90 ${className}`} aria-hidden>
      <circle cx="50" cy="50" r={R} stroke="rgba(255,255,255,.06)" strokeWidth="9" fill="none" />
      {values.map(([v, c], i) => {
        const len = (v / 100) * C - 3; const off = -(acc / 100) * C; acc += v;
        return <motion.circle key={i} cx="50" cy="50" r={R} stroke={c} strokeWidth="9" fill="none" strokeLinecap="round"
          strokeDashoffset={off} initial={{ strokeDasharray: `0 ${C}` }} whileInView={{ strokeDasharray: `${len} ${C}` }}
          viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE, delay: i * 0.12 }} />;
      })}
    </svg>
  );
}

export function Bars({ className = '' }: { className?: string }) {
  const h = [38, 62, 46, 78, 58, 92, 70];
  return (
    <div className={`flex items-end gap-2 ${className}`} aria-hidden>
      {h.map((v, i) => <motion.span key={i} className="w-full rounded-t-md bg-gradient-to-t from-gold-dark/30 to-gold" initial={{ height: 0 }} whileInView={{ height: `${v}%` }}
        viewport={{ once: true }} transition={{ duration: 0.9, ease: EASE, delay: i * 0.07 }} />)}
    </div>
  );
                }
