import { meta } from '@/lib/meta';
import { PageHero, Section } from '@/components/blocks';
import { ContactForm } from '@/components/ContactForm';

export const metadata = meta('/contato', 'Contato | Fale com a F4 Partners', 'Entre em contato com a F4 Partners como cliente ou banker. Formulário direto e atendimento via WhatsApp.');

export default function Contato() {
  return (
    <>
      <PageHero eyebrow="Contato" title="Fale com a F4 Partners" sub="Uma conversa inicial, sem compromisso, com um especialista fee-only." />
      <Section className="!pt-0"><ContactForm /></Section>
    </>
  );
}
