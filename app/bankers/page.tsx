import Link from 'next/link';
import { meta } from '@/lib/meta';
import { IMGS } from '@/lib/site';
import { CtaBand, FeatureCard, PageHero, Section, SectionHead } from '@/components/blocks';
import { Magnetic, ParallaxImage, Reveal, Spot, Counter } from '@/components/ui';

export const metadata = meta('/bankers', 'Banker Portal | Payout de 50% a 70% — Método MOC-F4 | F4 Partners', 'Banker Portal da F4 Partners: parceria com payout de 50% a 70%, Método MOC-F4 e acompanhamento estruturado de clientes.');

export default function Bankers() {
  return (
    <>
      <PageHero eyebrow="Banker Portal" title="Conecte seus clientes a um MFO independente" gold="independente" sub="Payout de 50% a 70% do fee e acompanhamento estruturado pelo Método MOC-F4. Você mantém o relacionamento; nós cuidamos da complexidade patrimonial.">
        <Magnetic><Link href="/contato?tipo=banker" className="btn btn-gold">Quero ser parceiro</Link></Magnetic>
        <Magnetic><Link href="/acesso" className="btn btn-ghost">Acessar portal</Link></Magnetic>
      </PageHero>
      <Section>
        <SectionHead eyebrow="Modelo de parceria" title="Remuneração transparente e escalonada" sub="O payout varia conforme o volume e o tipo de serviço indicado, definido em contrato." />
        <div className="grid gap-5 md:grid-cols-3">
          {[[50, 'Payout inicial sobre o fee de clientes indicados, desde o primeiro cliente.'], [60, 'Faixa intermediária conforme volume de clientes e patrimônio sob consultoria.'], [70, 'Faixa máxima para parceiros de alto volume e relacionamento ativo.']].map(([n, d], i) => (
            <Reveal key={n} delay={i * 0.1}><Spot className="h-full p-8"><p className="font-heading text-6xl font-bold text-gold"><Counter to={n as number} suffix="%" /></p><p className="mt-5 text-sm leading-relaxed text-muted">{d}</p></Spot></Reveal>
          ))}
        </div>
      </Section>
      <Section className="bg-[#0a101c]">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Método MOC-F4" title="Acompanhamento estruturado do primeiro contato ao pós-venda" />
            <div className="grid gap-4">
              {[['Onboarding', 'Reunião conjunta, diagnóstico e documentação padronizados.'], ['Coordenação', 'Planejamento com jurídico, tributário e instituições.'], ['Acompanhamento', 'Relatórios e revisões periódicas, com o banker informado.']].map(([t, d], i) => <FeatureCard key={t} title={t} text={d} i={i} tag={`0${i + 1}`} />)}
            </div>
          </div>
          <ParallaxImage id={IMGS.sky} alt="Skyline de centro financeiro" open />
        </div>
      </Section>
      <Section>
        <SectionHead eyebrow="Por que a F4" title="Vantagens para o banker" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[['Retenção do cliente', 'Você mantém o vínculo; complementamos com serviços que você não oferece.'], ['Sem conflito', 'Não competimos pela custódia dos ativos.'], ['Conformidade', 'Processos documentados e alinhados à regulação aplicável.'], ['Atendimento multilíngue', 'PT, EN, ES, FR e ID para clientes internacionais.']].map(([t, d], i) => <FeatureCard key={t} title={t} text={d} i={i} />)}
        </div>
      </Section>
      <CtaBand title="Seja um banker parceiro da F4" sub="Conheça o contrato, as faixas de payout e o fluxo de indicação." />
    </>
  );
}
