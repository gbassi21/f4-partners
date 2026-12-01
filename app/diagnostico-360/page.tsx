import { meta } from '@/lib/meta';
import { PageHero, Section } from '@/components/blocks';
import { Diagnostic } from '@/components/Diagnostic';

export const metadata = meta('/diagnostico-360', 'Diagnóstico 360° | Avalie a Estrutura do seu Patrimônio — F4 Partners', 'Quiz interativo de 5 etapas para avaliar concentração, exposição internacional, sucessão, custos e liquidez do seu patrimônio.');

export default function Diagnostico() {
  return (
    <>
      <PageHero eyebrow="Diagnóstico 360°" title="Descubra o nível de estrutura do seu patrimônio" gold="estrutura" sub="5 etapas rápidas (cerca de 2 minutos). Receba sua pontuação e recomendações iniciais. Gratuito e sem compromisso." />
      <Section className="!pt-0"><div className="mx-auto max-w-3xl"><Diagnostic /></div></Section>
    </>
  );
}
