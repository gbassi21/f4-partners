import { meta } from '@/lib/meta';
import { IMGS } from '@/lib/site';
import { CtaBand, FeatureCard, PageHero, Section, SectionHead } from '@/components/blocks';
import { ParallaxImage, Reveal } from '@/components/ui';

export const metadata = meta('/sobre', 'Sobre | F4 Partners — Tese Fiduciária e Governança', 'Conheça a tese fiduciária, a governança e o modelo 100% fee-only da F4 Partners, Multi Family Office independente.');

export default function Sobre() {
  return (
    <>
      <PageHero eyebrow="Sobre a F4 Partners" title="Uma consultoria construída sobre a tese fiduciária" gold="fiduciária" sub="Acreditamos que aconselhar patrimônio exige uma só lealdade: a do cliente. Por isso, abrimos mão de qualquer comissão." />
      <Section>
        <SectionHead eyebrow="Tese fiduciária" title="Princípios que orientam cada decisão" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[['Lealdade ao cliente', 'Recomendamos apenas o que faria sentido para a nossa própria família, com a justificativa documentada.'], ['Transparência de custos', 'Um único fee, claro e contratado. Sem rebates, sem remuneração oculta e sem produtos de prateleira.'], ['Arquitetura aberta', 'Selecionamos custodiantes e gestores no mundo todo, comparando alternativas de forma objetiva.'], ['Confidencialidade', 'Dados tratados conforme a LGPD, com acesso restrito e acordos de confidencialidade.']].map(([t, d], i) => <FeatureCard key={t} title={t} text={d} i={i} tag={`0${i + 1}`} />)}
        </div>
      </Section>
      <Section className="bg-[#0a101c]">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <ParallaxImage id={IMGS.glass} alt="Edifícios corporativos" open />
          <div>
            <SectionHead eyebrow="Governança" title="Como garantimos independência na prática" />
            <ul className="space-y-4">
              {['Política de conflitos de interesse formal e revisada periodicamente.', 'Segregação entre consultoria e custódia: nunca custodiamos recursos de clientes.', 'Comitê de investimentos com atas e registros de decisão.', 'Relatórios consolidados independentes das instituições financeiras.', 'Cobrança por fee fixo ou percentual sobre patrimônio, sempre contratual.'].map((x, i) => (
                <Reveal key={x} delay={i * 0.07}><li className="flex gap-4 text-muted"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{x}</li></Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
