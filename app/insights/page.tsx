import { meta } from '@/lib/meta';
import { insightsList } from '@/lib/content';
import { CtaBand, PageHero, Section, SectionHead } from '@/components/blocks';
import { Reveal, Spot } from '@/components/ui';

export const metadata = meta('/insights', 'Insights | Artigos sobre Patrimônio, Sucessão e Investimentos — F4 Partners', 'Hub de artigos da F4 Partners sobre gestão patrimonial, planejamento sucessório, tributação e internacionalização.');

export default function Insights() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Análises independentes para decisões patrimoniais" gold="independentes" sub="Artigos e guias práticos sobre gestão, sucessão e internacionalização de patrimônio." />
      <Section className="!pt-4">
        <SectionHead eyebrow="Em breve" title="Artigos em preparação" sub="Estamos finalizando os primeiros conteúdos do hub." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {insightsList.map(([t, c], i) => (
            <Reveal key={t} delay={(i % 3) * 0.08}><Spot className="h-full p-7"><article><span className="eyebrow">{c}</span><h3 className="mb-6 mt-3 text-lg leading-snug">{t}</h3><span className="rounded-full border border-line px-3 py-1 text-xs text-muted">Em breve</span></article></Spot></Reveal>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
