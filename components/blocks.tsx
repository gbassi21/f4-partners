'use client';
import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useLang } from './LangProvider';
import { EASE, Magnetic, Reveal, SplitHeading, Spot } from './ui';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Fundo animado: malha de gradientes, grade e grão. */
export function Ambient({ intense }: { intense?: boolean }) {
  return (
    <div aria-hidden className="mesh">
      <div className="blob -left-24 top-0 h-[480px] w-[480px] bg-gold/25" />
      <div className="blob right-0 top-24 h-[420px] w-[420px] bg-emerald/15" style={{ animationDelay: '-6s' }} />
      {intense && <div className="blob bottom-0 left-1/3 h-[360px] w-[360px] bg-[#1d3a8a]/25" style={{ animationDelay: '-11s' }} />}
      <div className="grid-lines" />
    </div>
  );
}

/** Cabeçalho das páginas internas com a mesma moldura arredondada (28px) e faixas diagonais da página inicial */
export function PageHero({ eyebrow, title, sub, gold, children }: { eyebrow: string; title: string; sub: string; gold?: string; children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const o = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  return (
    <div className="p-2">
      <section ref={ref} className="grain relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#090F1D] pt-20">
        <Ambient />
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-[140%] w-[34%] rotate-[28deg] bg-gradient-to-b from-gold/[0.05] via-gold/[0.02] to-transparent" />
        </div>
        <motion.div style={{ y, opacity: o }} className="relative mx-auto max-w-[1320px] px-6 pb-20 pt-20 sm:px-10 md:pb-28 md:pt-28">
          <Reveal><p className="eyebrow mb-6">{eyebrow}</p></Reveal>
          <SplitHeading as="h1" text={title} gold={gold} className="max-w-5xl font-extrabold text-[clamp(2.3rem,5.8vw,5.2rem)] leading-[1.0] tracking-[-0.035em]" />
          <Reveal delay={0.2}><p className="mt-7 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{sub}</p></Reveal>
          {children && <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-4">{children}</Reveal>}
        </motion.div>
      </section>
    </div>
  );
}

export function Section({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`relative py-[72px] md:py-[112px] ${className}`}><div className="mx-auto max-w-[1320px] px-5 sm:px-8">{children}</div></section>;
}

export function SectionHead({ eyebrow, title, sub, gold }: { eyebrow: string; title: string; sub?: string; gold?: string }) {
  return (
    <div className="mb-14 max-w-3xl">
      <Reveal><p className="eyebrow mb-5">{eyebrow}</p></Reveal>
      <SplitHeading text={title} gold={gold} className="text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.02em]" />
      {sub && <Reveal delay={0.15}><p className="mt-5 leading-relaxed text-muted">{sub}</p></Reveal>}
    </div>
  );
}

export function FeatureCard({ title, text, i = 0, tag }: { title: string; text: string; i?: number; tag?: string }) {
  return (
    <Reveal delay={Math.min(i, 5) * 0.07}>
      <Spot className="h-full p-7">
        {tag && <span className="eyebrow">{tag}</span>}
        <h3 className="mb-3 mt-2 text-xl">{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{text}</p>
      </Spot>
    </Reveal>
  );
}
export function CtaBand({ title = 'Vamos conversar sobre o seu patrimônio?', sub = 'Uma conversa inicial, sem compromisso e sem custo, com um especialista fee-only.' }: { title?: string; sub?: string }) {
  const { t } = useLang();
  return (
    <Section className="!py-12">
      <Reveal>
        <div className="border-beam grain relative overflow-hidden rounded-[28px] border border-line bg-surface p-10 text-center md:p-20">
          <Ambient intense />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-[clamp(1.9rem,4.4vw,3.6rem)] leading-[1.08]">{title}</h2>
            <p className="mx-auto mb-10 mt-5 max-w-xl text-muted">{sub}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Magnetic><Link href="/diagnostico-360" className="btn btn-gold">{t('hero.cta1', 'Faça o Diagnóstico 360°')}</Link></Magnetic>
              <Magnetic><Link href="/contato" className="btn btn-ghost">{t('cta.talk', 'Fale com um especialista')}</Link></Magnetic>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="max-w-3xl divide-y divide-line border-y border-line">
      {items.map(([q, a], i) => (
        <div key={q}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-lg font-semibold transition-colors hover:text-gold">
            {q}
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/40 text-gold transition-transform duration-400 ${open === i ? 'rotate-45' : ''}`}>+</span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden">
                <p className="pb-6 leading-relaxed text-muted">{a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/** Linha do processo que se desenha com o scroll. */
export function ProcessLine({ steps }: { steps: [string, string][] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={ref} className="relative max-w-3xl">
      <div className="absolute left-[21.5px] top-5 bottom-5 w-px bg-line" />
      <motion.div style={{ scaleY }} className="absolute left-[21.5px] top-5 bottom-5 w-px origin-top bg-gradient-to-b from-gold-light to-gold" />
      <ol className="list-none m-0 p-0 relative space-y-12">
        {steps.map(([t, d], i) => (
          <li key={t} className="relative flex items-start gap-6">
            <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-obsidian font-heading text-xs font-semibold leading-none text-gold">
              {String(i + 1).padStart(2, '0')}
            </span>
            <motion.div
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
              className="pt-1.5"
            >
              <h3 className="mb-2 text-xl">{t}</h3>
              <p className="leading-relaxed text-muted">{d}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
                                                                                                                     }
