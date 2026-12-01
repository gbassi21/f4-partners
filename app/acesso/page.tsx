import Link from 'next/link';
import { meta } from '@/lib/meta';
import { PageHero, Section } from '@/components/blocks';
import { Reveal, Spot } from '@/components/ui';

export const metadata = meta('/acesso', 'Acesso | Portal do Cliente e Banker Portal — F4 Partners', 'Acesso seguro ao Portal do Cliente e ao Banker Portal da F4 Partners.', true);

const portals = [
  ['Portal do Cliente', 'Relatórios consolidados e documentos.', 'https://app.f4partners.com.br/cliente'],
  ['Banker Portal', 'Indicações, status e payout.', 'https://app.f4partners.com.br/banker']
];

export default function Acesso() {
  return (
    <>
      <PageHero eyebrow="Acesso seguro" title="Escolha seu portal" sub="Você será redirecionado para um ambiente seguro (HTTPS). Nunca compartilhe sua senha." />
      <Section className="!pt-0">
        <div className="grid max-w-4xl gap-5 md:grid-cols-2">
          {portals.map(([t, d, h], i) => (
            <Reveal key={t} delay={i * 0.1}><a href={h} rel="noopener noreferrer"><Spot className="h-full p-8"><h2 className="mb-2 text-2xl">{t}</h2><p className="text-sm text-muted">{d}</p><span className="mt-6 inline-block text-gold">Acessar →</span></Spot></a></Reveal>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted/70">Ainda sem acesso? <Link className="text-gold underline" href="/contato">Fale conosco</Link>.</p>
      </Section>
    </>
  );
}
