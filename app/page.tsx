import { HomeView } from '@/components/HomeView';

export default function HomePage() {
  const schemaOrg = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'F4 Partners',
    url: 'https://f4partners.com.br',
    description:
      'Orientação educacional, com 20 anos de mercado financeiro, para diversificar parte do patrimônio em dólar com clareza sobre os riscos.'
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />
      <HomeView />
    </>
  );
}
