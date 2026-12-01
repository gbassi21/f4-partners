import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LangProvider } from '@/components/LangProvider';
import { ScrollProgress, SmoothScroll } from '@/components/SmoothScroll';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp, IntroCurtain } from '@/components/ui';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'F4 Partners | Multi Family Office Independente e Fee-Only', template: '%s' },
  description: 'Multi Family Office independente, 100% fee-only. Gestão patrimonial, internacionalização e sucessão para famílias a partir de US$ 100 mil.',
  openGraph: { type: 'website', siteName: 'F4 Partners', locale: 'pt_BR' },
  twitter: { card: 'summary_large_image' }
};
export const viewport: Viewport = { themeColor: '#070B14' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <LangProvider>
          <SmoothScroll>
            <IntroCurtain />
            <ScrollProgress />
            <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[70] focus:rounded focus:bg-gold focus:px-3 focus:py-2 focus:text-obsidian">Ir para o conteúdo</a>
            <Header />
            <main id="conteudo">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </SmoothScroll>
        </LangProvider>
      </body>
    </html>
  );
      }
