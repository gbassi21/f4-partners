import type { MetadataRoute } from 'next';
import { solutions } from '@/lib/content';
import { LANGS, SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [['/', 1], ['/sobre', 0.8], ['/solucoes', 0.9], ...solutions.map((s) => [`/solucoes/${s.slug}`, 0.9] as [string, number]),
    ['/diagnostico-360', 0.9], ['/bankers', 0.8], ['/educacao', 0.6], ['/insights', 0.7], ['/contato', 0.8], ['/privacidade', 0.3]];
  return pages.map(([p, priority]) => ({
    url: SITE + p, lastModified: new Date(), priority,
    alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE}${p}?lang=${l}`])) }
  }));
}
