'use client';
import Link from 'next/link';
import { buildWhatsAppHref, useSiteData } from './SiteDataProvider';
import { WhatsAppIcon } from './LayoutShell';

export function HomeView() {
  const { data } = useSiteData();
  const h = data.home;
  const cfg = data.config;
  const waHref = buildWhatsAppHref(cfg.whatsappNumero, cfg.whatsappMensagem);
  const depoimentosAutorizados = h.depoimentos.filter((d) => d.autorizadoPorEscrito);

  return (
    <div>
      {/* BLOCO 1 (PROBLEMA) + BLOCO 2 (SOLUÇÃO / HERO) — Teste dos 5 segundos */}
      <section className="border-b border-[#DCE3EC] bg-gradient-to-b from-[#F7F8FA] to-white py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-5">
          {/* Bloco 1: Problema */}
          <div className="mb-8 rounded-2xl border border-[#DCE3EC] bg-white p-6 shadow-sm sm:p-7">
            <p className="font-heading text-[19px] font-bold text-[#8A6829] sm:text-[21px]">
              {h.bloco1ProblemaTitulo}
            </p>
            <p className="mt-2 text-[18px] leading-relaxed text-[#1E293B] sm:text-[19px]">
              {h.bloco1ProblemaTexto}
            </p>
          </div>

          {/* Bloco 2: Solução (Hero) */}
          <h1 className="text-[2.15rem] font-extrabold leading-[1.12] text-[#0B192C] sm:text-[2.85rem] md:text-[3.25rem]">
            {h.heroTitulo}
          </h1>

          <p className="mt-6 max-w-3xl text-[19px] leading-relaxed text-[#334155] sm:text-[21px]">
            {h.heroSubtitulo}
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon />
              <span>{cfg.textoBotaoWhatsapp}</span>
            </a>
            <Link href="/agendar" className="btn-secondary">
              Prefiro escolher horário na agenda
            </Link>
          </div>

          {/* Aviso fixo obrigatório perto do Hero */}
          <div className="mt-9 rounded-2xl border-l-4 border-[#8A6829] bg-[#F8FAFC] p-5">
            <p className="text-[16px] leading-relaxed text-[#334155]">
              <strong className="text-[#0B192C]">Aviso importante:</strong> {cfg.avisoRiscosFixo}
            </p>
          </div>
        </div>
      </section>

      {/* BLOCO 3 — COMO FUNCIONA, EM 3 PASSOS */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <p className="font-heading text-sm font-bold uppercase tracking-widest text-[#8A6829]">
            Passo a passo simples
          </p>
          <h2 className="mt-2 text-[1.9rem] font-bold text-[#0B192C] sm:text-[2.35rem]">
            Como funciona, em 3 passos
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ['1', h.passo1Titulo, h.passo1Texto],
              ['2', h.passo2Titulo, h.passo2Texto],
              ['3', h.passo3Titulo, h.passo3Texto]
            ].map(([num, titulo, texto]) => (
              <div key={num} className="card-limpo flex flex-col justify-between p-7">
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0B192C] font-heading text-[20px] font-bold text-white">
                    {num}
                  </span>
                  <h3 className="mt-5 text-[21px] font-bold text-[#0B192C]">{titulo}</h3>
                  <p className="mt-3 text-[18px] leading-relaxed text-[#334155]">{texto}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[#F7F8FA] border border-[#DCE3EC] px-6 py-5 text-center">
            <p className="font-heading text-[20px] font-bold text-[#0B192C]">
              {h.fraseApoioPassos}{' '}
              <Link href="/dolarizacao" className="font-semibold text-[#8A6829] underline ml-1">
                Entenda em detalhes como funciona e os riscos →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* BLOCO 4 — PARA QUEM É E PARA QUEM NÃO É */}
      <section className="border-y border-[#DCE3EC] bg-[#F7F8FA] py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5">
          <h2 className="text-[1.9rem] font-bold text-[#0B192C] sm:text-[2.35rem]">
            Transparência antes mesmo da primeira conversa
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {/* Para quem é */}
            <div className="rounded-2xl border-2 border-[#15803D]/30 bg-white p-7 sm:p-8">
              <h3 className="flex items-center gap-3 text-[22px] font-bold text-[#14532D]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#DCFCE7] text-[#15803D]" aria-hidden="true">
                  ✓
                </span>
                {h.paraQuemETitulo}
              </h3>
              <ul className="mt-6 space-y-4 text-[18px] leading-relaxed text-[#1E293B]">
                {h.paraQuemEItens.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1 font-bold text-[#15803D]" aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Para quem não é */}
            <div className="rounded-2xl border-2 border-[#CBD5E1] bg-white p-7 sm:p-8">
              <h3 className="flex items-center gap-3 text-[22px] font-bold text-[#0B192C]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#475569]" aria-hidden="true">
                  ✕
                </span>
                {h.paraQuemNaoETitulo}
              </h3>
              <ul className="mt-6 space-y-4 text-[18px] leading-relaxed text-[#334155]">
                {h.paraQuemNaoEItens.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1 font-bold text-[#64748B]" aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BLOCO 5 — PROVA (SÓCIOS, VÍDEO, DEPOIMENTOS AUTORIZADOS E PRÊMIO COM COMPROVANTE) */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 space-y-14">
          <div className="max-w-3xl">
            <p className="font-heading text-sm font-bold uppercase tracking-widest text-[#8A6829]">
              Experiência e seriedade
            </p>
            <h2 className="mt-2 text-[1.9rem] font-bold text-[#0B192C] sm:text-[2.35rem]">
              {h.provaTitulo}
            </h2>
            <p className="mt-3 text-[19px] leading-relaxed text-[#334155]">
              {h.provaSubtitulo}
            </p>
          </div>

          {/* Sócios */}
          <div className="grid gap-6 md:grid-cols-2">
            {h.socios.map((s, idx) => (
              <div key={idx} className="card-limpo flex flex-col sm:flex-row gap-6 p-7">
                {s.fotoUrl ? (
                  <img
                    src={s.fotoUrl}
                    alt={s.nome}
                    className="h-28 w-28 shrink-0 rounded-2xl object-cover border border-[#DCE3EC]"
                  />
                ) : (
                  <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-[#F1F5F9] border border-[#CBD5E1] text-center p-2 text-xs font-semibold text-[#475569]">
                    Foto do sócio
                  </div>
                )}
                <div>
                  <h3 className="text-[21px] font-bold text-[#0B192C]">{s.nome}</h3>
                  <p className="mt-1 text-[16px] font-semibold text-[#8A6829]">{s.cargo}</p>
                  <p className="mt-3 text-[17px] leading-relaxed text-[#334155]">{s.resumo}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Vídeo curto falando para a câmera */}
          <div className="card-limpo p-7 sm:p-8">
            <h3 className="text-[21px] font-bold text-[#0B192C]">{h.videoTitulo}</h3>
            {h.videoEmbedUrl ? (
              <div className="mt-5 aspect-video w-full overflow-hidden rounded-2xl border border-[#DCE3EC] bg-black">
                <iframe
                  src={h.videoEmbedUrl}
                  title={h.videoTitulo}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="mt-5 flex min-h-[240px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center">
                <p className="font-heading text-[19px] font-semibold text-[#0B192C]">
                  Espaço preparado para o vídeo curto de apresentação
                </p>
                <p className="mt-2 max-w-lg text-[16px] text-[#475569]">
                  Assim que o vídeo for gravado, basta colar o endereço dele no painel <strong>/editar</strong> para aparecer aqui automaticamente.
                </p>
              </div>
            )}
          </div>

          {/* Prêmio Exness Connect '26 — só aparece quando ativado com comprovante */}
          {h.exibirPremioExness && h.premioExnessComprovanteUrl && (
            <div className="card-limpo flex flex-col items-start gap-6 p-7 sm:flex-row sm:items-center">
              <img
                src={h.premioExnessComprovanteUrl}
                alt={h.premioExnessTitulo}
                className="h-32 w-auto rounded-xl border border-[#DCE3EC] object-contain"
              />
              <div>
                <p className="font-heading text-xs font-bold uppercase tracking-widest text-[#8A6829]">
                  Registro verificado
                </p>
                <h3 className="mt-1 text-[21px] font-bold text-[#0B192C]">{h.premioExnessTitulo}</h3>
                <p className="mt-2 text-[18px] text-[#334155]">{h.premioExnessTexto}</p>
              </div>
            </div>
          )}

          {/* Depoimentos — exibidos somente quando marcados com autorização por escrito */}
          {depoimentosAutorizados.length > 0 && (
            <div className="space-y-5">
              <h3 className="text-[22px] font-bold text-[#0B192C]">Relatos autorizados de clientes</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {depoimentosAutorizados.map((dep, idx) => (
                  <blockquote key={idx} className="card-limpo p-7">
                    <p className="text-[18px] italic leading-relaxed text-[#1E293B]">“{dep.texto}”</p>
                    <footer className="mt-4 border-t border-[#E2E8F0] pt-3">
                      <p className="font-heading text-[17px] font-bold text-[#0B192C]">{dep.nome}</p>
                      <p className="text-[15px] text-[#475569]">{dep.cidadeOuPerfil}</p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* BLOCO 6 — CHAMADA PRINCIPAL + FAIXA "A F4 TAMBÉM AJUDA COM" */}
      <section className="border-t border-[#DCE3EC] bg-[#F7F8FA] py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 space-y-16">
          {/* Chamada Principal */}
          <div className="rounded-3xl bg-[#0B192C] px-6 py-12 text-center text-white sm:px-12">
            <h2 className="mx-auto max-w-2xl text-[1.95rem] font-bold text-white sm:text-[2.4rem]">
              {h.chamadaFinalTitulo}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[19px] leading-relaxed text-[#E2E8F0]">
              {h.chamadaFinalTexto}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon />
                <span>{cfg.textoBotaoWhatsapp}</span>
              </a>
              <Link
                href="/agendar"
                className="inline-flex min-h-[58px] items-center justify-center rounded-[14px] border-2 border-white/35 px-6 py-3 font-heading text-[18px] font-semibold text-white hover:border-white hover:bg-white/10"
              >
                Agendar horário pela agenda
              </Link>
            </div>
          </div>

          {/* Faixa "A F4 também ajuda com" */}
          <div>
            <h2 className="text-[1.75rem] font-bold text-[#0B192C] sm:text-[2.1rem]">
              {h.faixaServicosTitulo}
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {h.faixaServicos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}`}
                  className="card-limpo group block p-7 transition hover:border-[#0B192C]"
                >
                  <h3 className="text-[21px] font-bold text-[#0B192C] group-hover:text-[#8A6829]">
                    {item.titulo} →
                  </h3>
                  <p className="mt-2 text-[18px] leading-relaxed text-[#334155]">
                    {item.descricao}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
              }
