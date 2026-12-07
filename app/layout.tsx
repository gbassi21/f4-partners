import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteDataProvider } from '@/components/SiteDataProvider';
import { LayoutShell } from '@/components/LayoutShell';
import './globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://f4partners.com.br';

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'F4 Partners | Orientação Educacional para Diversificar em Dólar',
    template: '%s'
  },
  description:
    'Orientação educacional, com 20 anos de mercado financeiro, para diversificar parte do patrimônio em dólar com clareza sobre os riscos. A decisão é sempre sua.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'F4 Partners',
    title: 'F4 Partners | Seu patrimônio não precisa depender só do real',
    description:
      'Orientação educacional, com 20 anos de mercado financeiro, para diversificar em dólar com clareza sobre os riscos.'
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
          <LayoutShell>{children}</LayoutShell>
        </SiteDataProvider>
      </body>
    </html>
  );
}
