import { meta } from '@/lib/meta';
import { CtaBand, FeatureCard, PageHero, Section, SectionHead } from '@/components/blocks';

export const metadata = meta('/educacao', 'F4 Educação | EQMI, Método Aliança e Aliança 360 — F4 Partners', 'Conheça os programas F4 Educação: EQMI, Método Aliança e Aliança 360, para famílias, herdeiros e profissionais.');

export default function Educacao() {
  return (
    <>
      <PageHero eyebrow="F4 Educação" title="Conhecimento financeiro para famílias e profissionais" gold="famílias" sub="Programas que elevam o nível de decisão: do investidor individual ao banker e ao herdeiro." />
      <Section>
        <SectionHead eyebrow="Programas" title="Trilhas de formação" />
        <div className="grid gap-5 md:grid-cols-3">
          {[['EQMI', 'Programa de formação executiva para compreender estruturas e mercados internacionais.', 'Programa'], ['Método Aliança', 'Metodologia de alinhamento familiar para decisões patrimoniais e preparação de herdeiros.', 'Método'], ['Aliança 360', 'Jornada completa que integra educação, governança e planejamento patrimonial.', 'Jornada']].map(([t, d, g], i) => <FeatureCard key={t} title={t} text={d} i={i} tag={g} />)}
        </div>
      </Section>
      <Section className="bg-[#0a101c]">
        <SectionHead eyebrow="Formato" title="Como aprender com a F4" />
        <div className="grid gap-5 md:grid-cols-3">
          {[['Turmas fechadas', 'Grupos reduzidos para troca de experiências qualificada.'], ['Conteúdo aplicado', 'Casos reais e ferramentas práticas, não teoria genérica.'], ['Acompanhamento', 'Mentoria e materiais de apoio após o programa.']].map(([t, d], i) => <FeatureCard key={t} title={t} text={d} i={i} />)}
        </div>
      </Section>
      <CtaBand title="Quer saber das próximas turmas?" sub="Fale com nossa equipe e receba o calendário e as condições." />
    </>
  );
}
