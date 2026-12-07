import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://f4partners.com.br';

export default function sitemap(): MetadataRoute.Sitemap {
  const rotasPublicas = [
    '',
    '/dolarizacao',
    '/planejamento-patrimonial',
    '/consorcio',
    '/seguros',
    '/educacao-financeira',
    '/sobre',
    '/agendar',
    '/privacidade'
  ];

  const agora = new Date();

  return rotasPublicas.map((rota) => ({
    url: `${SITE_URL}${rota}/`,
    lastModified: agora,
    changeFrequency: rota === '' ? 'weekly' : 'monthly',
    priority: rota === '' ? 1 : rota === '/dolarizacao' || rota === '/agendar' ? 0.9 : 0.7
  }));
}
