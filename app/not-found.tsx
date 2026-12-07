'use client';
import Link from 'next/link';
import { buildWhatsAppHref, useSiteData } from '@/components/SiteDataProvider';
import { PageHero } from '@/components/blocks';
import { Magnetic, WhatsAppIcon } from '@/components/ui';

export default function NotFound() {
  const { data } = useSiteData();
  const waHref = buildWhatsAppHref(data.config.whatsappNumero, data.config.whatsappMensagem);

  return (
    <PageHero
      eyebrow="ERRO 404 · PÁGINA NÃO ENCONTRADA"
      title="Este endereço não existe ou mudou de lugar"
      gold="endereço"
      sub="Você pode voltar para a página inicial da F4 Partners ou falar direto conosco pelo WhatsApp."
    >
      <Magnetic>
        <Link href="/" className="btn btn-ghost">
          Voltar para a página inicial
        </Link>
      </Magnetic>
      <Magnetic>
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
          <WhatsAppIcon />
          <span>{data.config.textoBotaoWhatsapp}</span>
        </a>
      </Magnetic>
    </PageHero>
  );
}
