'use client';
import Link from 'next/link';
import { buildWhatsAppHref, useSiteData } from '@/components/SiteDataProvider';
import { WhatsAppIcon } from '@/components/LayoutShell';

export default function NotFound() {
  const { data } = useSiteData();
  const waHref = buildWhatsAppHref(data.config.whatsappNumero, data.config.whatsappMensagem);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="font-heading text-sm font-bold uppercase tracking-widest text-[#8A6829]">
          Erro 404 — Endereço não encontrado
        </p>
        <h1 className="mt-3 text-[2.1rem] font-extrabold text-[#0B192C] sm:text-[2.6rem]">
          Esta página não existe ou mudou de endereço
        </h1>
        <p className="mt-4 text-[19px] leading-relaxed text-[#334155]">
          Não se preocupe: você pode voltar para a página inicial da F4 Partners ou falar direto conosco pelo WhatsApp.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/" className="btn-secondary">
            Voltar para a página inicial
          </Link>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <WhatsAppIcon />
            <span>{data.config.textoBotaoWhatsapp}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
