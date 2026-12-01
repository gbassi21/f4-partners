'use client';
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import Image from 'next/image';
import {
  animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue
} from 'framer-motion';
import { img } from '@/lib/site';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Entrada com subida suave quando o bloco aparece. */
export function Reveal({ children, delay = 0, y = 28, className = '' }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, ease: EASE, delay }}>
      {children}
    </motion.div>
  );
}

/** Título com palavras subindo por trás de uma máscara. */
export function SplitHeading({ text, as = 'h2', className = '', delay = 0, gold }: { text: string; as?: 'h1' | 'h2' | 'h3'; className?: string; delay?: number; gold?: string }) {
  const reduce = useReducedMotion();
  const Tag = as;
  const words = text.split(' ');
  return (
    <Tag aria-label={text} className={className}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom pb-[.14em] -mb-[.14em] mr-[.26em]">
          <motion.span className={`inline-block ${gold && gold.split(' ').includes(w) ? 'shine-text' : ''}`}
            initial={reduce ? false : { y: '115%', rotate: 5 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.1, ease: EASE, delay: delay + Math.min(i, 12) * 0.06 }}>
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
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }} className="inline-block mr-[.26em]">{children}</motion.span>;
}

/** Botão/elemento magnético (só com mouse). */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 }), sy = useSpring(y, { stiffness: 220, damping: 16 });
  const move = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect(); if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength); y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  return <motion.div ref={ref} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} className="inline-block">{children}</motion.div>;
}

/** Card com holofote dourado que segue o mouse. */
export function Spot({ children, className = '', as: _as }: { children: ReactNode; className?: string; as?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect(); if (!r) return;
    ref.current!.style.setProperty('--x', `${e.clientX - r.left}px`);
    ref.current!.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return <div ref={ref} onMouseMove={move} className={`spot ${className}`}>{children}</div>;
}

export function Counter({ to, prefix = '', suffix = '', duration = 2.2 }: { to: number; prefix?: string; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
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
      <span className="font-heading text-lg font-bold text-gold">F4</span>
    </div>
  );
}

/** Linha de gráfico que se desenha. */
export function Sparkline({ className = '' }: { className?: string }) {
  const d = 'M0,52 C16,50 22,36 38,38 S62,18 80,22 S104,30 120,10 S150,14 170,4';
  return (
    <svg viewBox="0 0 170 60" className={className} fill="none" aria-hidden>
      <defs><linearGradient id="spk" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#10B981" stopOpacity=".35" /><stop offset="1" stopColor="#10B981" stopOpacity="0" /></linearGradient></defs>
      <motion.path d={`${d} L170,60 L0,60 Z`} fill="url(#spk)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1, duration: 1 }} />
      <motion.path d={d} stroke="#10B981" strokeWidth="2" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: EASE }} />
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
          viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE, delay: i * 0.15 }} />;
      })}
    </svg>
  );
}

export function Bars({ className = '' }: { className?: string }) {
  const h = [38, 62, 46, 78, 58, 92, 70];
  return (
    <div className={`flex items-end gap-2 ${className}`} aria-hidden>
      {h.map((v, i) => <motion.span key={i} className="w-full rounded-t-md bg-gradient-to-t from-gold-dark/30 to-gold" initial={{ height: 0 }} whileInView={{ height: `${v}%` }}
        viewport={{ once: true }} transition={{ duration: 1.1, ease: EASE, delay: i * 0.08 }} />)}
    </div>
  );
}
