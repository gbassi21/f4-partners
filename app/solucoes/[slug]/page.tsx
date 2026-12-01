import { notFound } from 'next/navigation';
import Link from 'next/link';
import { solutions } from '@/lib/content';
import { meta } from '@/lib/meta';
import { IMGS } from '@/lib/site';
import { CtaBand, Faq, FeatureCard, JsonLd, PageHero, ProcessLine, Section, SectionHead } from '@/components/blocks';
import { Magnetic, ParallaxImage, Reveal } from '@/components/ui';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return solutions.map((s) => ({ slug: s.slug })); }

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  return s ? meta(`/solucoes/${s.slug}`, s.seoTitle, s.seoDesc) : {};
}

export default async function Solution({ params }: P) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  const others = solutions.filter((x) => x.slug !== s.slug);
  return (
    <>
      <JsonLd data={faq} />
      <PageHero eyebrow={s.eyebrow} title={s.h1} sub={s.sub}>
        <Magnetic><Link href="/diagnostico-360" className="btn btn-gold">Faça o Diagnóstico 360°</Link></Magnetic>
        <Magnetic><Link href="/contato" className="btn btn-ghost">Fale com um especialista</Link></Magnetic>
      </PageHero>
      <Section className="!pt-0"><ParallaxImage id={s.image} alt={`${s.title} — F4 Partners`} aspect="aspect-[21/9]" open priority /></Section>
      <Section>
        <SectionHead eyebrow="Benefícios" title="O que você ganha" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{s.benefits.map(([t, d], i) => <FeatureCard key={t} title={t} text={d} i={i} tag={`0${i + 1}`} />)}</div>
      </Section>
      <Section className="bg-[#0a101c]">
        <div className="grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-2 lg:sticky lg:top-32 lg:self-start"><SectionHead eyebrow="Processo" title="Como funciona" /></div>
          <div className="lg:col-span-3"><ProcessLine steps={s.process} /></div>
        </div>
      </Section>
      <Section>
        <SectionHead eyebrow="Perguntas frequentes" title="Dúvidas comuns" />
        <Faq items={s.faqs} />
        <Reveal><p className="mt-10 max-w-3xl border-l-2 border-gold/50 pl-4 text-xs leading-relaxed text-muted/80">{s.note}</p></Reveal>
      </Section>
      <Section className="!pt-0">
        <SectionHead eyebrow="Continue explorando" title="Outras soluções" />
        <div className="grid gap-5 md:grid-cols-3">
          {others.map((o, i) => <Reveal key={o.slug} delay={i * 0.08}><Link href={`/solucoes/${o.slug}`} className="spot block p-7"><span className="eyebrow">{o.num}</span><h3 className="mb-3 mt-2 text-xl">{o.title}</h3><p className="text-sm text-muted">{o.short}</p></Link></Reveal>)}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
