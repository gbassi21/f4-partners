'use client';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useLang } from './LangProvider';
import { Ambient, CtaBand, FeatureCard, ProcessLine, Section, SectionHead } from './blocks';
import { Bars, Counter, Donut, Magnetic, Marquee, ParallaxImage, Reveal, RotatingBadge, SplitHeading, Sparkline, Spot, WordsLit, EASE } from './ui';
import { solutions } from '@/lib/content';
import { IMGS, img } from '@/lib/site';

const Scene = dynamic(() => import('./HeroScene'), { ssr: false });

export function HomeHero() {
  const { t } = useLang();
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);
  const o = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  return (
    <section ref={ref} className="grain relative min-h-[100svh] overflow-hidden">
      <Ambient intense />
      <motion.div style={{ y: sceneY }} className="pointer-events-none absolute inset-0 opacity-60 lg:left-[28%] lg:opacity-100"><Scene still={reduce} /></motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/60 to-transparent lg:via-obsidian/30" aria-hidden />
      <motion.div style={{ y, opacity: o }} className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-24 pt-32">
        <Reveal><p className="eyebrow mb-7">{t('hero.eyebrow', 'Multi Family Office independente · 100% fee-only')}</p></Reveal>
        <SplitHeading as="h1" text={t('hero.title', 'Patrimônio protegido, decisões independentes.')} gold="protegido, independentes." className="max-w-3xl text-[clamp(2.6rem,7vw,6rem)] leading-[1.02]" />
        <Reveal delay={0.4}><p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{t('hero.subtitle', 'Estruturamos, protegemos e fazemos crescer o patrimônio de famílias empresárias, sem comissões e sem conflitos de interesse.')}</p></Reveal>
        <Reveal delay={0.55} className="mt-10 flex flex-wrap gap-4">
          <Magnetic><Link href="/diagnostico-360" className="btn btn-gold">{t('hero.cta1', 'Faça o Diagnóstico 360°')} <span aria-hidden>→</span></Link></Magnetic>
          <Magnetic><Link href="/solucoes" className="btn btn-ghost">{t('hero.cta2', 'Conheça as soluções')}</Link></Magnetic>
        </Reveal>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1.1, ease: EASE }} className="absolute bottom-24 right-5 hidden w-72 animate-float lg:block">
          <div className="glass rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between text-xs text-muted"><span>Alocação (exemplo ilustrativo)</span><span className="rounded-full bg-emerald/15 px-2 py-0.5 text-emerald">visão única</span></div>
            <div className="flex items-center gap-5">
              <Donut className="h-24 w-24" values={[[38, '#C9A86A'], [27, '#10B981'], [20, '#94A3B8'], [15, '#1d3a8a']]} />
              <ul className="space-y-1.5 text-xs text-muted">
                {[['USD', '#C9A86A'], ['EUR', '#10B981'], ['CHF', '#94A3B8'], ['BRL', '#3b5bd0']].map(([n, c]) => <li key={n} className="flex items-center gap-2"><i className="h-2 w-2 rounded-full" style={{ background: c }} />{n}</li>)}
              </ul>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.4, duration: 1, ease: EASE }} className="absolute bottom-10 left-5 hidden md:block">
          <RotatingBadge className="h-28 w-28" />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"><span className="block h-12 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" /></div>
    </section>
  );
}

const TICKER = ['USD · Dólar americano', 'EUR · Euro', 'CHF · Franco suíço', 'Fee-only', 'Arquitetura aberta', 'Sem comissões', 'Zurique · Nova York · Londres · Singapura', 'Governança fiduciária'];

export function Ticker() {
  return (
    <div className="border-y border-line bg-surface/40 py-5">
      <Marquee>
        {TICKER.map((x) => <span key={x} className="mx-8 flex items-center gap-8 whitespace-nowrap font-heading text-sm uppercase tracking-[.2em] text-muted">{x}<i className="h-1.5 w-1.5 rotate-45 bg-gold" /></span>)}
      </Marquee>
    </div>
  );
}

export function Stats() {
  const items: [ReactNodeLike, string][] = [
    [<><span className="text-gold">US$</span> <Counter to={100} suffix="K" /></>, 'Ticket mínimo de entrada'],
    [<Counter to={100} suffix="%" />, 'Modelo fee-only'],
    [<Counter to={5} />, 'Idiomas de atendimento'],
    [<Counter to={0} />, 'Comissões recebidas de produtos']
  ];
  return (
    <Section className="!py-16">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
        {items.map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.08} className="bg-obsidian p-8 md:p-10">
            <p className="font-heading text-4xl font-bold md:text-5xl">{n}</p>
            <p className="mt-3 text-sm text-muted">{l}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
type ReactNodeLike = React.ReactNode;

export function Thesis() {
  return (
    <Section className="!py-32">
      <Reveal><p className="eyebrow mb-8">Nossa tese</p></Reveal>
      <WordsLit className="max-w-5xl font-heading text-[clamp(1.8rem,4.4vw,3.8rem)] font-bold leading-[1.15] tracking-tight" text="Quem aconselha não deve ser pago para vender. Por isso a F4 não recebe comissões: apenas honorários, definidos em contrato com a sua família." />
    </Section>
  );
}

export function Bento() {
  return (
    <Section>
      <SectionHead eyebrow="Por que a F4" title="Alinhamento total com a sua família" sub="Em um mercado cheio de incentivos cruzados, a independência é o ativo mais valioso." />
      <div className="grid gap-5 md:grid-cols-6">
        <Reveal className="md:col-span-4"><Spot className="h-full p-8">
          <span className="eyebrow">100% fee-only</span>
          <h3 className="mb-3 mt-3 max-w-md text-2xl">Remunerados somente pelo cliente</h3>
          <p className="max-w-md text-sm leading-relaxed text-muted">Sem comissões, rebates ou retrocessões. O que recomendamos nunca depende do que paga melhor para nós.</p>
          <Bars className="mt-8 h-32" />
        </Spot></Reveal>
        <Reveal delay={0.1} className="md:col-span-2"><Spot className="h-full p-8">
          <span className="eyebrow">Visão consolidada</span>
          <h3 className="mb-3 mt-3 text-xl">Um só retrato</h3>
          <p className="text-sm leading-relaxed text-muted">Local e internacional, líquido e ilíquido, em uma leitura única.</p>
          <Sparkline className="mt-6 w-full" />
        </Spot></Reveal>
        <Reveal delay={0.1} className="md:col-span-2"><Spot className="h-full p-8 flex flex-col justify-between">
          <div>
            <span className="eyebrow">Arquitetura aberta</span>
            <h3 className="mb-3 mt-3 text-xl">Mérito, não acordo</h3>
            <p className="text-sm leading-relaxed text-muted">Custodiantes, gestores e produtos escolhidos por comparação objetiva.</p>
          </div>
          <div className="relative mx-auto mt-6 grid h-28 w-28 place-items-center" aria-hidden>
            <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-gold/40" />
            <span className="absolute inset-3 animate-spin-slow rounded-full border border-emerald/30" style={{ animationDirection: 'reverse' }} />
            <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 bg-obsidian font-heading text-xs font-bold text-gold">F4</span>
          </div>
        </Spot></Reveal>
        <Reveal delay={0.2} className="md:col-span-4"><Spot className="h-full p-8">
          <span className="eyebrow">Governança fiduciária</span>
          <h3 className="mb-3 mt-3 max-w-md text-2xl">Lealdade documentada</h3>
          <p className="max-w-lg text-sm leading-relaxed text-muted">Política de investimentos, política de conflitos, atas de comitê e relatórios independentes. Tudo registrado e auditável pela família.</p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs">
            {['Política de investimentos', 'Comitê', 'Relatório independente', 'LGPD'].map((c) => <span key={c} className="rounded-full border border-gold/30 px-3 py-1 text-gold">{c}</span>)}
          </div>
        </Spot></Reveal>
      </div>
    </Section>
  );
}

export function SolutionsGrid() {
  const { t } = useLang();
  const keys = ['nav.sol1', 'nav.sol2', 'nav.sol3', 'nav.sol4'];
  return (
    <Section className="bg-[#0a101c]">
      <SectionHead eyebrow="Soluções" title="Uma estrutura completa em torno de você" />
      <div className="grid gap-5 md:grid-cols-2">
        {solutions.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 2) * 0.1}>
            <Link href={`/solucoes/${s.slug}`} className="group relative block min-h-[300px] overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-colors duration-500 hover:border-gold/40">
              <Image src={img(s.image)} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover opacity-0 brightness-50 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-transparent" />
              <div className="relative flex h-full min-h-[236px] flex-col justify-between">
                <span className="font-heading text-sm text-gold">{s.num}</span>
                <div>
                  <h3 className="mb-3 text-2xl md:text-3xl">{t(keys[i], s.title)}</h3>
                  <p className="max-w-sm text-sm leading-relaxed text-muted">{s.short}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm text-gold">Saiba mais <span className="transition-transform duration-500 group-hover:translate-x-2" aria-hidden>→</span></span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function HowWeWork() {
  return (
    <Section>
      <div className="grid gap-16 lg:grid-cols-5">
        <div className="lg:col-span-2 lg:sticky lg:top-32 lg:self-start">
          <SectionHead eyebrow="Como trabalhamos" title="Do diagnóstico ao acompanhamento contínuo" sub="Um processo claro, com entregas e prazos definidos em contrato." />
        </div>
        <div className="lg:col-span-3">
          <ProcessLine steps={[['Diagnóstico', 'Mapeamos ativos, passivos, estruturas, riscos e objetivos da família.'], ['Plano', 'Desenhamos a estratégia: alocação, proteção, sucessão e eficiência.'], ['Implementação', 'Coordenamos bancos, advogados e contadores para executar o plano.'], ['Acompanhamento', 'Relatórios consolidados e revisões periódicas, com total transparência.']]} />
        </div>
      </div>
    </Section>
  );
}

export function BankerTeaser() {
  return (
    <Section>
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <ParallaxImage id={IMGS.tower} alt="Arquitetura de centro financeiro" aspect="aspect-[4/5]" open />
        <div>
          <SectionHead eyebrow="Para bankers e parceiros" title="Banker Portal: payout de 50% a 70%" sub="Bankers independentes e de instituições internacionais conectam clientes à F4 e contam com o Método MOC-F4 de acompanhamento. Você mantém o relacionamento; nós cuidamos da complexidade patrimonial." />
          <Reveal><Magnetic><Link href="/bankers" className="btn btn-ghost">Conhecer o Banker Portal</Link></Magnetic></Reveal>
        </div>
      </div>
    </Section>
  );
}

export { FeatureCard, CtaBand };
