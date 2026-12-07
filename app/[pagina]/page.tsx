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
    return {
      title: 'Agendar Conversa Gratuita (20 min) | F4 Partners',
      description:
        'Converse no WhatsApp ou escolha o melhor horário para uma conversa educativa de 20 minutos, sem custo, com a F4 Partners.'
    };
  }

  if (pagina === 'privacidade') {
    return {
      title: 'Política de Privacidade (LGPD), Termos e Riscos | F4 Partners',
      description:
        'Consulte a Política de Privacidade (LGPD), os Termos de Uso e o Aviso Importante de Riscos da F4 Partners.'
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

  return <ContentPageView slug={pagina} />;
}
