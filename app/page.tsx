import { HomeView } from '@/components/HomeView';
import { DEFAULT_SITE_DATA } from '@/lib/defaultData';

export default function HomePage() {
  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'F4 Partners',
    url: 'https://f4partners.com.br',
    description:
      'Orientação educacional e acompanhamento para compreender alternativas de diversificação internacional e organização patrimonial.'
  };

  const faqHome = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: DEFAULT_SITE_DATA.home.perguntasHome.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqHome) }}
      />
      <HomeView />
    </>
  );
}
