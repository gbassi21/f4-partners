'use client';
import Link from 'next/link';
import { useLang } from './LangProvider';
import { solutions } from '@/lib/content';
import { WHATSAPP } from '@/lib/site';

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

        <div aria-hidden className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-heading text-[20vw] font-bold leading-none text-white/[0.025]">
          F4 PARTNERS
        </div>

        <div className="relative mx-auto grid max-w-[1320px] gap-12 px-6 py-20 sm:px-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3.5" aria-label="F4 Partners — Início">
              <span className="flex h-10 items-center justify-center rounded-lg border border-gold/35 bg-[#070B14] px-2.5">
                <svg className="h-5 w-auto shrink-0" viewBox="0 0 360 240" fill="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="ftr-f4-light" x1="0" y1="0" x2="220" y2="240" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#D9D9D9" />
                      <stop offset="55%" stopColor="#ECECEC" />
                      <stop offset="100%" stopColor="#CFCFCF" />
                    </linearGradient>
                    <linearGradient id="ftr-f4-ft" x1="125" y1="12" x2="178" y2="30" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#DFDFDF" stopOpacity={0} />
                      <stop offset="70%" stopColor="#8F8F8F" stopOpacity={0.55} />
                      <stop offset="100%" stopColor="#141414" stopOpacity={0.9} />
                    </linearGradient>
                    <linearGradient id="ftr-f4-fm" x1="95" y1="108" x2="148" y2="126" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#DFDFDF" stopOpacity={0} />
                      <stop offset="70%" stopColor="#8F8F8F" stopOpacity={0.55} />
                      <stop offset="100%" stopColor="#141414" stopOpacity={0.9} />
                    </linearGradient>
                    <linearGradient id="ftr-f4-dark" x1="335" y1="19" x2="195" y2="190" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#454545" />
                      <stop offset="55%" stopColor="#6E6E6E" />
                      <stop offset="100%" stopColor="#858585" />
                    </linearGradient>
                    <linearGradient id="ftr-f4-sh" x1="284" y1="169" x2="316" y2="169" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#000000" stopOpacity={0} />
                      <stop offset="100%" stopColor="#000000" stopOpacity={0.72} />
                    </linearGradient>
                  </defs>
                  <path d="M0 0 H200 L158 42 H49 V96 H170 L128 138 H49 V240 H0 V0 Z" fill="url(#ftr-f4-light)" />
                  <polygon points="118,0 200,0 158,42 118,42" fill="url(#ftr-f4-ft)" />
                  <polygon points="88,96 170,96 128,138 88,138" fill="url(#ftr-f4-fm)" />
                  <polygon points="164,42 202,4 202,42" fill="#E8E8E8" />
                  <polygon points="134,138 172,100 172,138" fill="#E8E8E8" />
                  <path d="M296 19 H351 L234 149 H316 V190 H178 V142 L296 19 Z" fill="url(#ftr-f4-dark)" />
                  <rect x="284" y="149" width="32" height="41" fill="url(#ftr-f4-sh)" />
                  <polygon points="315,99 331,83 359,83 359,240 315,240" fill="url(#ftr-f4-light)" />
                </svg>
              </span>
              <span className="font-heading text-2xl font-bold">
                F4 <span className="text-gold">Partners</span>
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
