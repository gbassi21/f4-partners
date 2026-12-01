import Link from 'next/link';
import Image from 'next/image';
import { solutions } from '@/lib/content';
import { meta } from '@/lib/meta';
import { img } from '@/lib/site';
import { CtaBand, PageHero, Section } from '@/components/blocks';
import { Reveal } from '@/components/ui';

export const metadata = meta('/solucoes', 'Soluções | F4 Partners — Gestão, Internacionalização e Sucessão', 'Hub de soluções da F4 Partners: gestão patrimonial, internacionalização, planejamento sucessório e consórcios estratégicos.');

export default function Solucoes() {
  return (
    <>
      <PageHero eyebrow="Soluções" title="Soluções patrimoniais independentes" gold="independentes" sub="Quatro frentes integradas para proteger, estruturar e fazer crescer o patrimônio da sua família." />
      <Section className="!pt-4">
        <div className="space-y-5">
          {solutions.map((s, i) => (
            <Reveal key={s.slug} delay={0.05}>
              <Link href={`/solucoes/${s.slug}`} className="group relative grid overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-500 hover:border-gold/40 md:grid-cols-5">
                <div className="relative z-10 p-8 md:col-span-3 md:p-12">
                  <span className="font-heading text-sm text-gold">{s.num}</span>
                  <h2 className="mb-4 mt-3 text-3xl md:text-4xl">{s.title}</h2>
                  <p className="max-w-lg text-muted">{s.short}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-gold">Explorar <span className="transition-transform duration-500 group-hover:translate-x-2" aria-hidden>→</span></span>
                </div>
                <div className={`relative min-h-56 md:col-span-2 ${i % 2 ? 'md:order-first' : ''}`}>
                  <Image src={img(s.image)} alt="" fill sizes="40vw" className="object-cover brightness-[.6] saturate-[.8] transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-r from-surface via-transparent to-transparent" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
