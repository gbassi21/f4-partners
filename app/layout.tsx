import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteDataProvider } from '@/components/SiteDataProvider';
import { LayoutShell } from '@/components/LayoutShell';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://f4partners.com.br';

export const viewport: Viewport = {
  themeColor: '#070B14',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'F4 Partners | Diversificação Internacional e Orientação Patrimonial',
    template: '%s'
  },
  description:
    'Conheça a F4 Partners. Orientação educacional e acompanhamento para compreender alternativas de diversificação internacional e organização patrimonial.',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'F4 Partners',
    title: 'F4 Partners | Diversificação Internacional e Orientação Patrimonial',
    description:
      'Conheça a F4 Partners. Orientação educacional e acompanhamento para compreender alternativas de diversificação internacional e organização patrimonial.'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'F4 Partners | Diversificação Internacional e Orientação Patrimonial',
    description:
      'Conheça a F4 Partners. Orientação educacional e acompanhamento para compreender alternativas de diversificação internacional e organização patrimonial.'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteDataProvider>
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[95] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:font-bold focus:text-obsidian"
          >
            Ir para o conteúdo
          </a>
          <LayoutShell>{children}</LayoutShell>
        </SiteDataProvider>
      </body>
    </html>
  );
}
