import type { Metadata } from 'next';
import { IMGS, LANGS, SITE, img } from './site';

export function meta(path: string, title: string, description: string, noindex = false): Metadata {
  const languages: Record<string, string> = Object.fromEntries(LANGS.map((l) => [l, `${path}?lang=${l}`]));
  languages['x-default'] = path;
  return {
    title, description,
    alternates: { canonical: path, languages },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: { title, description, url: SITE + path, type: 'website', siteName: 'F4 Partners', locale: 'pt_BR', images: [{ url: img(IMGS.city), width: 1600, height: 1067 }] },
    twitter: { card: 'summary_large_image', title, description }
  };
}
