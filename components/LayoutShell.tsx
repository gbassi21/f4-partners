'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { buildWhatsAppHref, useSiteData } from './SiteDataProvider';

/** Marca oficial F4 adaptada para fundo claro (azul-marinho) ou escuro (prata/branco), casada com "Partners" sem repetir "F4" */
export function F4BrandLockup({
  theme = 'light',
  idPrefix = 'f4'
}: {
  theme?: 'light' | 'dark';
  idPrefix?: string;
}) {
  const isLight = theme === 'light';
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <svg className="h-[22px] w-auto shrink-0 sm:h-[24px]" viewBox="0 0 360 240" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${idPrefix}-main`} x1="0" y1="0" x2="220" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#0B192C' : '#E2E8F0'} />
            <stop offset="60%" stopColor={isLight ? '#162942' : '#FFFFFF'} />
            <stop offset="100%" stopColor={isLight ? '#0B192C' : '#CBD5E1'} />
          </linearGradient>
          <linearGradient id={`${idPrefix}-ft`} x1="125" y1="12" x2="178" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#000000" stopOpacity={0} />
            <stop offset="100%" stopColor="#000000" stopOpacity={isLight ? 0.35 : 0.75} />
          </linearGradient>
          <linearGradient id={`${idPrefix}-fm`} x1="95" y1="108" x2="148" y2="126" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#000000" stopOpacity={0} />
            <stop offset="100%" stopColor="#000000" stopOpacity={isLight ? 0.35 : 0.75} />
          </linearGradient>
          <linearGradient id={`${idPrefix}-diag`} x1="335" y1="19" x2="195" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={isLight ? '#475569' : '#64748B'} />
            <stop offset="100%" stopColor={isLight ? '#64748B' : '#94A3B8'} />
          </linearGradient>
          <linearGradient id={`${idPrefix}-sh`} x1="284" y1="169" x2="316" y2="169" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#000000" stopOpacity={0} />
            <stop offset="100%" stopColor="#000000" stopOpacity={0.5} />
          </linearGradient>
        </defs>
        <path d="M0 0 H200 L158 42 H49 V96 H170 L128 138 H49 V240 H0 V0 Z" fill={`url(#${idPrefix}-main)`} />
        <polygon points="118,0 200,0 158,42 118,42" fill={`url(#${idPrefix}-ft)`} />
        <polygon points="88,96 170,96 128,138 88,138" fill={`url(#${idPrefix}-fm)`} />
        <polygon points="164,42 202,4 202,42" fill={isLight ? '#1E3A5F' : '#F8FAFC'} />
        <polygon points="134,138 172,100 172,138" fill={isLight ? '#1E3A5F' : '#F8FAFC'} />
        <path d="M296 19 H351 L234 149 H316 V190 H178 V142 L296 19 Z" fill={`url(#${idPrefix}-diag)`} />
        <rect x="284" y="149" width="32" height="41" fill={`url(#${idPrefix}-sh)`} />
        <polygon points="315,99 331,83 359,83 359,240 315,240" fill={`url(#${idPrefix}-main)`} />
      </svg>
      <span
        className={`translate-y-[1px] font-heading text-[23px] font-bold leading-none tracking-[-0.02em] sm:text-[25px] ${
          isLight ? 'text-[#8A6829]' : 'text-[#D4AF6A]'
        }`}
      >
        Partners
      </span>
    </span>
  );
}

export function WhatsAppIcon({ className = 'h-6 w-6 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.98.58 3.82 1.58 5.38L2.5 22l4.76-1.06A9.96 9.96 0 0012.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2zm5.82 14.18c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.14.12-1.84-.12-.42-.14-.98-.32-1.68-.62-2.96-1.28-4.88-4.26-5.02-4.46-.14-.2-1.2-1.6-1.2-3.04 0-1.46.76-2.18 1.04-2.48.28-.3.6-.38.8-.38h.58c.18 0 .44-.08.68.52.24.6.84 2.06.92 2.22.08.16.12.34.02.54-.1.2-.14.34-.28.5-.14.16-.3.36-.42.48-.14.14-.3.3-.12.6.18.3.78 1.3 1.68 2.1 1.16 1.04 2.14 1.36 2.44 1.5.3.14.48.12.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.26.68-.16.28.1 1.78.84 2.08 1 .3.14.5.22.58.34.08.12.08.7-.16 1.38z" />
    </svg>
  );
}

const OUTROS_SERVICOS = [
  ['/planejamento-patrimonial', 'Planejamento patrimonial'],
  ['/consorcio', 'Consórcio'],
  ['/seguros', 'Seguros'],
  ['/educacao-financeira', 'Educação financeira']
] as const;

export function LayoutShell({ children }: { children: ReactNode }) {
  const { data, hasDraft, cookieConsent, setCookieConsent } = useSiteData();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicosOpen, setServicosOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    setServicosOpen(false);
  }, [pathname]);

  const waHref = buildWhatsAppHref(data.config.whatsappNumero, data.config.whatsappMensagem);
  const isAtivo = (rota: string) => pathname === rota || pathname === `${rota}/`;

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1E293B]">
      {/* Faixa superior discreta caso haja edições locais ativas no navegador */}
      {hasDraft && pathname !== '/editar' && pathname !== '/editar/' && (
        <div className="bg-[#FEF3C7] border-b border-[#F59E0B]/40 px-4 py-2 text-center text-sm text-[#78350F]">
          Você está visualizando rascunhos salvos no painel de edição deste navegador.{' '}
          <Link href="/editar" className="font-semibold underline">
            Abrir painel /editar
          </Link>
        </div>
      )}

      {/* Cabeçalho Claro, Limpo e com Fonte Grande */}
      <header className="sticky top-0 z-40 border-b border-[#DCE3EC] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/" aria-label="F4 Partners — Página inicial" className="py-1">
            <F4BrandLockup theme="light" idPrefix="hdr" />
          </Link>

          {/* Menu Desktop (>= 1080px) */}
          <nav className="hidden items-center gap-6 min-[1080px]:flex" aria-label="Menu principal">
            <Link
              href="/dolarizacao"
              className={`py-2 text-[17px] font-semibold transition-colors ${
                isAtivo('/dolarizacao') ? 'text-[#8A6829] underline underline-offset-8' : 'text-[#0B192C] hover:text-[#8A6829]'
              }`}
            >
              Dolarização
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setServicosOpen(true)}
              onMouseLeave={() => setServicosOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicosOpen}
                onClick={() => setServicosOpen((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 py-2 text-[17px] font-semibold text-[#0B192C] hover:text-[#8A6829]"
              >
                <span>Outros serviços</span>
                <span aria-hidden="true" className="text-sm text-[#8A6829]">▾</span>
              </button>

              {servicosOpen && (
                <div className="absolute left-0 top-full w-72 pt-2">
                  <div className="rounded-2xl border border-[#DCE3EC] bg-white p-2 shadow-xl">
                    {OUTROS_SERVICOS.map(([href, label]) => (
                      <Link
                        key={href}
                        href={href}
                        className="block rounded-xl px-4 py-3 text-[16px] font-medium text-[#0F172A] hover:bg-[#F7F8FA] hover:text-[#8A6829]"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/sobre"
              className={`py-2 text-[17px] font-semibold transition-colors ${
                isAtivo('/sobre') ? 'text-[#8A6829] underline underline-offset-8' : 'text-[#0B192C] hover:text-[#8A6829]'
              }`}
            >
              Sobre nós
            </Link>

            <Link
              href="/agendar"
              className={`py-2 text-[17px] font-semibold transition-colors ${
                isAtivo('/agendar') ? 'text-[#8A6829] underline underline-offset-8' : 'text-[#0B192C] hover:text-[#8A6829]'
              }`}
            >
              Agendar conversa
            </Link>

            {/* Área do cliente: link externo exclusivo no menu e no rodapé */}
            <a
              href={data.config.linkAreaCliente}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#CBD5E1] px-4 py-2 text-[16px] font-semibold text-[#0B192C] hover:border-[#0B192C] hover:bg-[#F7F8FA]"
            >
              Área do cliente ↗
            </a>
          </nav>

          {/* Botão Menu Celular / Tablet */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="menu-celular"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border-2 border-[#0B192C] px-4 py-2 font-heading text-[16px] font-bold text-[#0B192C] min-[1080px]:hidden"
          >
            <span>{menuOpen ? 'Fechar' : 'Menu'}</span>
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>

        {/* Painel de Menu Celular com botões grandes e fáceis de tocar */}
        {menuOpen && (
          <div id="menu-celular" className="border-t border-[#DCE3EC] bg-white px-5 pb-8 pt-4 min-[1080px]:hidden">
            <nav className="mx-auto flex max-w-xl flex-col divide-y divide-[#E2E8F0]" aria-label="Menu celular">
              <Link href="/" className="py-4 text-[19px] font-semibold text-[#0B192C]">
                Início
              </Link>
              <Link href="/dolarizacao" className="py-4 text-[19px] font-semibold text-[#0B192C]">
                Dolarização (como funciona e riscos)
              </Link>
              {OUTROS_SERVICOS.map(([href, label]) => (
                <Link key={href} href={href} className="py-4 text-[18px] font-medium text-[#1E293B]">
                  {label}
                </Link>
              ))}
              <Link href="/sobre" className="py-4 text-[19px] font-semibold text-[#0B192C]">
                Sobre nós
              </Link>
              <Link href="/agendar" className="py-4 text-[19px] font-semibold text-[#0B192C]">
                Agendar conversa
              </Link>
              <a
                href={data.config.linkAreaCliente}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 text-[19px] font-semibold text-[#8A6829]"
              >
                Área do cliente (Global Link Capital) ↗
              </a>
            </nav>
            <div className="mx-auto mt-6 max-w-xl">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full text-center">
                <WhatsAppIcon />
                <span>{data.config.textoBotaoWhatsapp}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Conteúdo Principal */}
      <main id="conteudo" className="flex-1">
        {children}
      </main>

      {/* Rodapé Legal de Alto Contraste */}
      <footer className="mt-20 bg-[#0B192C] text-[#F8FAFC]">
        <div className="mx-auto max-w-6xl px-5 py-16">
          {/* Aviso de Riscos Fixo no Rodapé (Obrigatório no escopo) */}
          <div className="mb-12 rounded-2xl border border-[#D4AF6A]/35 bg-[#122640] p-6 sm:p-7">
            <p className="font-heading text-sm font-bold uppercase tracking-wider text-[#D4AF6A] mb-2">
              Aviso importante sobre riscos
            </p>
            <p className="text-[17px] leading-relaxed text-[#F1F5F9]">
              {data.config.avisoRiscosFixo}
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5 space-y-4">
              <Link href="/" aria-label="F4 Partners — Início">
                <F4BrandLockup theme="dark" idPrefix="ftr" />
              </Link>
              <p className="text-[17px] leading-relaxed text-[#CBD5E1] max-w-md pt-2">
                Orientação educacional com 20 anos de experiência no mercado financeiro. Clareza sobre caminhos, custos e riscos — a decisão é sempre sua.
              </p>
              <div className="pt-2">
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <WhatsAppIcon />
                  <span>{data.config.textoBotaoWhatsapp}</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-4">
              <h2 className="font-heading text-[18px] font-bold text-[#D4AF6A] mb-4">Como ajudamos</h2>
              <ul className="space-y-3 text-[17px] text-[#E2E8F0]">
                <li><Link href="/dolarizacao" className="hover:underline">Dolarização</Link></li>
                <li><Link href="/planejamento-patrimonial" className="hover:underline">Planejamento patrimonial</Link></li>
                <li><Link href="/consorcio" className="hover:underline">Consórcio</Link></li>
                <li><Link href="/seguros" className="hover:underline">Seguros</Link></li>
                <li><Link href="/educacao-financeira" className="hover:underline">Educação financeira</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-heading text-[18px] font-bold text-[#D4AF6A] mb-4">Institucional</h2>
              <ul className="space-y-3 text-[17px] text-[#E2E8F0]">
                <li><Link href="/sobre" className="hover:underline">Sobre nós</Link></li>
                <li><Link href="/agendar" className="hover:underline">Agendar conversa</Link></li>
                <li>
                  <a href={data.config.linkAreaCliente} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    Área do cliente ↗
                  </a>
                </li>
                <li><Link href="/privacidade" className="hover:underline">Política de privacidade, termos e riscos</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/15 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[15px] text-[#94A3B8]">
            <p>© {new Date().getFullYear()} F4 Partners. Todos os direitos reservados.</p>
            <Link href="/editar" className="text-[#CBD5E1] hover:text-white underline">
              Painel de edição de textos (/editar)
            </Link>
          </div>
        </div>
      </footer>

      {/* Banner de Cookies Obrigatório (LGPD) com letras legíveis e botões grandes */}
      {cookieConsent === 'pending' && (
        <div
          role="region"
          aria-label="Aviso de privacidade e cookies"
          className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[#0B192C] bg-white p-5 shadow-[0_-12px_32px_rgba(15,23,42,0.14)]"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <p className="text-[16px] leading-relaxed text-[#1E293B] max-w-3xl">
              Utilizamos cookies essenciais para o funcionamento do site e, com a sua permissão, métricas anônimas de visitação conforme a nossa{' '}
              <Link href="/privacidade" className="font-semibold text-[#0B192C] underline">
                Política de Privacidade (LGPD)
              </Link>.
            </p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setCookieConsent('essential')}
                className="min-h-[48px] cursor-pointer rounded-xl border-2 border-[#CBD5E1] bg-white px-5 py-2.5 font-heading text-[16px] font-semibold text-[#0F172A] hover:border-[#0B192C]"
              >
                Apenas essenciais
              </button>
              <button
                type="button"
                onClick={() => setCookieConsent('accepted')}
                className="min-h-[48px] cursor-pointer rounded-xl bg-[#0B192C] px-6 py-2.5 font-heading text-[16px] font-semibold text-white hover:bg-[#162942]"
              >
                Aceitar cookies
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
      }
