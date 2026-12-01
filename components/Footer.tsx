'use client';
import Link from 'next/link';
import { useLang } from './LangProvider';
import { solutions } from '@/lib/content';
import { WHATSAPP } from '@/lib/site';
import { F4Mark } from './ui';

const solKeys = ['nav.sol1', 'nav.sol2', 'nav.sol3', 'nav.sol4'];

export function Footer() {
  const { t } = useLang();
  return (
    <div className="px-2 pb-2 pt-20">
      <footer className="relative overflow-hidden rounded-[28px] border border-gold/20 bg-[#05080f]">
        {/* Faixa diagonal geométrica sutil de encerramento */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -bottom-24 h-[140%] w-[32%] rotate-[28deg] bg-gradient-to-t from-gold/[0.06] via-gold/[0.02] to-transparent" />
        </div>

        <div aria-hidden className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-heading text-[20vw] font-bold leading-none text-white/[0.02]">
          PARTNERS
        </div>

        <div className="relative mx-auto grid max-w-[1320px] gap-12 px-6 py-20 sm:px-10 md:grid-cols-4">
          <div className="md:col-span-2">
            {/* Assinatura unificada no rodapé: Símbolo oficial F4 (sem caixa, sem repetir texto F4) + Partners */}
            <Link
              href="/"
              className="inline-flex items-center gap-3 transition-opacity hover:opacity-85"
              aria-label="F4 Partners — Início"
            >
              <F4Mark idPrefix="ftr-f4" className="h-[24px] w-auto" />
              <span className="translate-y-[1px] font-heading text-[26px] font-semibold leading-none tracking-[-0.02em] text-gold">
                Partners
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              {t('footer.tagline', 'Multi Family Office independente e 100% fee-only. Sem comissões, sem conflitos de interesse: apenas o interesse da sua família.')}
            </p>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-7 !min-h-11 !text-sm">
              Fale no WhatsApp
            </a>
          </div>
          <div>
            <h2 className="mb-5 text-sm text-gold">{t('footer.solutions', 'Soluções')}</h2>
            <ul className="space-y-3 text-sm text-muted">
              {solutions.map((s, i) => (
                <li key={s.slug}>
                  <Link className="transition-opacity hover:opacity-65 hover:text-gold" href={`/solucoes/${s.slug}`}>
                    {t(solKeys[i], s.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-sm text-gold">{t('footer.company', 'Institucional')}</h2>
            <ul className="space-y-3 text-sm text-muted">
              {([
                ['/sobre', 'nav.about', 'Sobre'],
                ['/diagnostico-360', 'cta.diagnostic', 'Diagnóstico 360°'],
                ['/educacao', 'nav.education', 'Educação'],
                ['/insights', 'nav.insights', 'Insights'],
                ['/contato', 'nav.contact', 'Contato'],
                ['/privacidade', 'footer.privacy', 'Privacidade e Termos']
              ] as const).map(([h, k, l]) => (
                <li key={h}>
                  <Link className="transition-opacity hover:opacity-65 hover:text-gold" href={h}>
                    {t(k, l)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative border-t border-line">
          <div className="mx-auto max-w-[1320px] px-6 py-8 text-xs leading-relaxed text-muted/80 sm:px-10">
            <p>{t('footer.disclaimer', 'Este site possui caráter exclusivamente informativo e não constitui oferta, recomendação ou promessa de rentabilidade. Rentabilidade passada não garante resultados futuros. Investimentos envolvem riscos, inclusive de perda do capital.')}</p>
            <p className="mt-3">© {new Date().getFullYear()} F4 Partners Consultoria. {t('footer.rights', 'Todos os direitos reservados.')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
            }
