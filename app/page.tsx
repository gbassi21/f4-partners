import { HomeHero, Ticker, Stats, Thesis, Bento, SolutionsGrid, HowWeWork, BankerTeaser, CtaBand } from '@/components/home';
import { WealthSimulator } from '@/components/WealthSimulator';
import { JsonLd } from '@/components/blocks';
import { meta } from '@/lib/meta';
import { IMGS, SITE, img } from '@/lib/site';

export const metadata = meta('/', 'F4 Partners | Multi Family Office Independente e Fee-Only', 'Multi Family Office independente, 100% fee-only. Gestão patrimonial, internacionalização e sucessão para famílias a partir de US$ 100 mil.');

const org = {
  '@context': 'https://schema.org', '@type': 'FinancialService', name: 'F4 Partners Consultoria',
  description: 'Multi Family Office independente e 100% fee-only para famílias com patrimônio a partir de US$ 100 mil.',
  url: SITE, image: img(IMGS.city), priceRange: 'Fee-only', areaServed: ['BR', 'US', 'EU', 'CH', 'ID'],
  knowsAbout: ['Multi Family Office', 'Gestão patrimonial', 'Planejamento sucessório', 'Internacionalização de patrimônio'],
  availableLanguage: ['Portuguese', 'English', 'Spanish', 'French', 'Indonesian']
};

export default function Home() {
  return (
    <>
      <JsonLd data={org} />
      <HomeHero />
      <Ticker />
      <Stats />
      <Thesis />
      <Bento />
      <WealthSimulator />
      <SolutionsGrid />
      <HowWeWork />
      <BankerTeaser />
      <CtaBand />
    </>
  );
}
