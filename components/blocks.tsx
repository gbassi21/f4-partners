'use client';
import { useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { EASE, Reveal, SplitHeading, Spot } from './ui';

export function Ambient({ intense }: { intense?: boolean }) {
  return (
    <div aria-hidden className="mesh">
      <div className="blob -left-24 top-0 h-[480px] w-[480px] bg-gold/25" />
      <div className="blob right-0 top-24 h-[420px] w-[420px] bg-emerald/15" style={{ animationDelay: '-6s' }} />
      {intense && (
        <div
          className="blob bottom-0 left-1/3 h-[360px] w-[360px] bg-[#1d3a8a]/25"
          style={{ animationDelay: '-11s' }}
        />
      )}
      <div className="grid-lines" />
    </div>
  );
}

/** Cabeçalho das páginas internas com moldura arredondada (28px), faixas diagonais F4 e animação de rolagem */
export function PageHero({
  eyebrow,
  title,
  sub,
  gold,
  children
}: {
  eyebrow: string;
  title: string;
  sub: string;
  gold?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const o = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  return (
    <div className="p-2">
      <section
        ref={ref}
        className="grain relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#090F1D] pt-24"
      >
        <Ambient />
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-[140%] w-[34%] rotate-[28deg] bg-gradient-to-b from-gold/[0.06] via-gold/[0.02] to-transparent" />
        </div>
        <motion.div
          style={{ y, opacity: o }}
          className="relative mx-auto max-w-[1320px] px-6 pb-16 pt-14 sm:px-10 md:pb-24 md:pt-20"
        >
          <Reveal>
            <p className="eyebrow mb-6">{eyebrow}</p>
          </Reveal>
          <SplitHeading
            as="h1"
            text={title}
            gold={gold}
            className="max-w-5xl font-extrabold text-[clamp(2.05rem,4.8vw,4.35rem)] leading-[1.05] tracking-[-0.03em]"
          />
          <Reveal delay={0.18}>
            <p className="mt-6 max-w-3xl text-[18px] leading-relaxed text-muted md:text-[20px]">{sub}</p>
          </Reveal>
          {children && (
            <Reveal delay={0.28} className="mt-9 flex flex-wrap items-center gap-4">
              {children}
            </Reveal>
          )}
        </motion.div>
      </section>
    </div>
  );
}

export function Section({
  children,
  className = '',
  id
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative py-[68px] md:py-[104px] ${className}`}>
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  gold
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  gold?: string;
}) {
  return (
    <div className="mb-14 max-w-3xl">
      <Reveal>
        <p className="eyebrow mb-5">{eyebrow}</p>
      </Reveal>
      <SplitHeading
        text={title}
        gold={gold}
        className="text-[clamp(1.85rem,3.9vw,3.3rem)] leading-[1.08] tracking-[-0.02em]"
      />
      {sub && (
        <Reveal delay={0.15}>
          <p className="mt-5 text-[18px] leading-relaxed text-muted md:text-[19px]">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

export function FeatureCard({
  title,
  text,
  i = 0,
  tag
}: {
  title: string;
  text: string;
  i?: number;
  tag?: string;
}) {
  return (
    <Reveal delay={Math.min(i, 5) * 0.07}>
      <Spot className="h-full p-7 sm:p-8">
        {tag && <span className="eyebrow">{tag}</span>}
        <h3 className="mb-3 mt-3 text-[21px] font-bold text-ink">{title}</h3>
        <p className="text-[17px] leading-relaxed text-muted">{text}</p>
      </Spot>
    </Reveal>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="max-w-4xl divide-y divide-line border-y border-line">
      {items.map(([q, a], i) => (
        <div key={q}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-[19px] font-semibold text-ink transition-colors hover:text-gold"
          >
            <span>{q}</span>
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/45 text-gold transition-transform duration-300 ${
                open === i ? 'rotate-45' : ''
              }`}
            >
              +
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.38, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="pb-6 text-[18px] leading-relaxed text-muted">{a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/** Linha vertical dourada que se desenha conforme o visitante desce a página */
export function ProcessLine({ steps }: { steps: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative max-w-3xl">
      <div className="absolute left-[23px] top-6 bottom-6 w-px bg-line" />
      <motion.div
        style={{ scaleY }}
        className="absolute left-[23px] top-6 bottom-6 w-px origin-top bg-gradient-to-b from-gold-light to-gold"
      />
      <ol className="relative m-0 list-none space-y-11 p-0">
        {steps.map(([t, d], i) => (
          <li key={i} className="relative flex items-start gap-6">
            <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/55 bg-obsidian font-heading text-sm font-bold leading-none text-gold shadow-[0_0_20px_rgba(201,168,106,0.18)]">
              {String(i + 1).padStart(2, '0')}
            </span>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: EASE }}
              className="pt-1.5"
            >
              <h3 className="mb-2 text-[22px] font-bold text-ink">{t}</h3>
              <p className="text-[18px] leading-relaxed text-muted">{d}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
