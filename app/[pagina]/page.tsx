import type { Metadata } from 'next';
import { DEFAULT_SITE_DATA } from '@/lib/defaultData';
import {
  AgendarView,
  ContentPageView,
  EditarPainelView,
  PrivacidadeView
} from '@/components/InternalViews';

const SLUGS_ESTATICOS = [
  'dolarizacao',
  'planejamento-patrimonial',
  'consorcio',
  'seguros',
  'educacao-financeira',
  'sobre',
  'agendar',
  'banker',
  'metodo-alianca',
  'cursos',
  'privacidade',
  'editar'
] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS_ESTATICOS.map((pagina) => ({ pagina }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ pagina: string }>;
}): Promise<Metadata> {
  const { pagina } = await params;

  if (pagina === 'agendar') {
    const title = 'Agendar Conversa Inicial (20 min) | F4 Partners';
    const description =
      'Agende uma conversa inicial de 20 minutos, sem custo e sem compromisso, para apresentar suas dúvidas e conhecer a abordagem da F4 Partners.';
    return {
      title,
      description,
      alternates: { canonical: '/agendar/' },
      openGraph: { title, description }
    };
  }

  if (pagina === 'privacidade') {
    const title = 'Política de Privacidade (LGPD), Termos e Riscos | F4 Partners';
    const description =
      'Consulte a Política de Privacidade (LGPD), os Termos de Uso, os limites de escopo e os avisos de risco da F4 Partners.';
    return {
      title,
      description,
      alternates: { canonical: '/privacidade/' },
      openGraph: { title, description }
    };
  }

  if (pagina === 'editar') {
    return {
      title: 'Painel de Edição | F4 Partners',
      robots: { index: false, follow: false }
    };
  }

  const pg = DEFAULT_SITE_DATA.paginas[pagina];
  if (pg) {
    return {
      title: pg.seoTitulo,
      description: pg.seoDescricao,
      alternates: { canonical: `/${pagina}/` },
      openGraph: { title: pg.seoTitulo, description: pg.seoDescricao },
      robots: pg.foraDoMenu ? { index: false, follow: false } : undefined
    };
  }

  return {
    title: 'F4 Partners'
  };
}

export default async function PaginaDinamica({
  params
}: {
  params: Promise<{ pagina: string }>;
}) {
  const { pagina } = await params;

  if (pagina === 'agendar') {
    return <AgendarView />;
  }

  if (pagina === 'privacidade') {
    return <PrivacidadeView />;
  }

  if (pagina === 'editar') {
    return <EditarPainelView />;
  }

  const pg = DEFAULT_SITE_DATA.paginas[pagina];
  const faqSchema =
    pg && pg.perguntas.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: pg.perguntas.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a }
          }))
        }
      : null;

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ContentPageView slug={pagina} />
    </>
  );
}
