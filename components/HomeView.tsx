'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { buildWhatsAppHref, useSiteData } from './SiteDataProvider';
import { Ambient, Faq, FeatureCard, ProcessLine, Section, SectionHead } from './blocks';
import {
  Donut,
  F4Mark,
  Magnetic,
  Reveal,
  RotatingBadge,
  ServiceDiagram,
  Spot,
  WhatsAppIcon,
  WordsLit
} from './ui';

const Scene = dynamic(() => import('./HeroScene'), { ssr: false });

export function HomeView() {
  const { data } = useSiteData();
  const h = data.home;
  const cfg = data.config;
  const reduce = !!useReducedMotion();
  const [mountScene, setMountScene] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const o = useTransform(scrollYProgress, [0, 0.9], [1, 0.35]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const waHref = buildWhatsAppHref(cfg.whatsappNumero, cfg.whatsappMensagem);
  const depoimentosAutorizados = h.depoimentos.filter((d) => d.autorizadoPorEscrito);

  useEffect(() => {
    if (reduce) {
      setMountScene(true);
      return;
    }
    const timer = window.setTimeout(() => setMountScene(true), 350);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  return (
    <div>
      {/* =====================================================================
          1. HERO — PROPOSTA DE VALOR CLARA E SOFISTICADA
         ===================================================================== */}
      <div className="p-2">
        <section
          id="home-hero"
          ref={heroRef}
          className="grain relative min-h-[calc(100svh-16px)] overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#090F1D]"
        >
          <Ambient intense />

          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-24 -top-24 h-[140%] w-[36%] rotate-[28deg] bg-gradient-to-b from-gold/[0.06] via-gold/[0.02] to-transparent" />
            <div className="absolute right-[18%] -top-32 h-[140%] w-[16%] rotate-[28deg] border-l border-white/[0.04] bg-gradient-to-b from-white/[0.02] to-transparent" />
          </div>

          <motion.div
            style={{ y: sceneY }}
            className="pointer-events-none absolute inset-0 top-10 opacity-55 lg:left-[30%] lg:opacity-100"
          >
            {mountScene && <Scene still={reduce} />}
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/50 to-transparent" aria-hidden />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#070B14]/96 via-[#070B14]/72 to-transparent lg:via-[#070B14]/40"
            aria-hidden
          />

          <motion.div
            style={{ y, opacity: o }}
            className="relative mx-auto flex min-h-[calc(100svh-16px)] max-w-[1320px] flex-col justify-center px-6 pb-14 pt-32 sm:px-10 md:pb-20"
          >
            <p className="eyebrow mb-5">{h.heroChapeu}</p>

            <h1 className="max-w-4xl font-extrabold text-[clamp(2.3rem,5.3vw,5.1rem)] leading-[1.03] tracking-[-0.035em]">
              {h.heroTitulo.split(' ').map((w, i) => (
                <span
                  key={i}
                  className={`inline-block mr-[.26em] ${
                    ['visão', 'além', 'fronteiras.'].includes(w.toLowerCase()) ? 'text-gold' : ''
                  }`}
                >
                  {w}
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-2xl text-[19px] font-medium leading-relaxed text-ink/95 md:text-[21px]">
              {h.heroSubtitulo}
            </p>

            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted md:text-[18px]">
              {h.heroApoio}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link href="/agendar" className="btn btn-gold">
                  <span>{h.heroCtaPrincipal}</span>
                  <span aria-hidden>→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <a href="#como-funciona" className="btn btn-ghost">
                  <span>{h.heroCtaSecundario}</span>
                </a>
              </Magnetic>
              <div className="ml-3 hidden lg:block">
                <RotatingBadge text="CLAREZA • VISÃO DE LONGO PRAZO • AUTONOMIA •" className="h-24 w-24" />
              </div>
            </div>

            <p className="mt-4 text-[15px] font-medium text-gold/90">{h.heroMicrocopy}</p>

            {/* Cartão flutuante ilustrativo de organização multimoeda */}
            <div className="absolute bottom-16 right-8 hidden w-[340px] animate-float xl:block">
              <div className="glass rounded-[24px] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_48px_-16px_rgba(0,0,0,0.8)]">
                <div className="mb-4 flex items-center justify-between gap-3 text-xs text-muted">
                  <span>Organização patrimonial (ilustrativo)</span>
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald/25 bg-emerald/12 px-3 py-1 font-semibold text-emerald">
                    visão global
                  </span>
                </div>
                <div className="flex items-center gap-5">
                  <Donut
                    className="h-24 w-24 shrink-0"
                    values={[
                      [45, '#C9A86A'],
                      [35, '#3b5bd0'],
                      [20, '#10B981']
                    ]}
                  />
                  <ul className="space-y-2 text-xs text-ink/90">
                    <li className="flex items-center gap-2">
                      <i className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#C9A86A]" />
                      <span>Moeda estrangeira (USD)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <i className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#3b5bd0]" />
                      <span>Liquidez e ativos locais</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <i className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#10B981]" />
                      <span>Proteção e objetivos</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      {/* Ideia central da marca (manifesto iluminado no scroll) */}
      <Section className="!py-20">
        <Reveal delay={0.05}>
          <p className="eyebrow mb-6">Princípio orientador</p>
        </Reveal>
        <WordsLit
          className="max-w-5xl font-heading text-[clamp(1.85rem,3.8vw,3.35rem)] font-bold leading-[1.15] tracking-[-0.02em]"
          text={h.ideiaCentralMarca}
        />
      </Section>

      {/* =====================================================================
          2. CONTEXTO E NECESSIDADE DO PÚBLICO
         ===================================================================== */}
      <Section className="bg-[#0A101D] rounded-[28px] mx-2 border border-line">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead eyebrow={h.contextoChapeu} title={h.contextoTitulo} gold="compreendidas." />
            <div className="space-y-4 text-[18px] leading-relaxed text-muted">
              {h.contextoParagrafos.map((par, idx) => (
                <Reveal key={idx} delay={0.06 * idx}>
                  <p className={idx === 2 ? 'font-semibold text-ink' : ''}>{par}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.22} className="mt-8">
              <a href="#o-que-fazemos" className="btn btn-ghost">
                <span>{h.contextoCta}</span>
                <span aria-hidden>↓</span>
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="lg:col-span-5">
            <ServiceDiagram type="internacional" />
          </Reveal>
        </div>
      </Section>

      {/* =====================================================================
          3. O QUE A F4 FAZ + CLAREZA OPERACIONAL NA PRÁTICA
         ===================================================================== */}
      <Section id="o-que-fazemos">
        <SectionHead
          eyebrow={h.oQueFazChapeu}
          title={h.oQueFazTitulo}
          gold="entender."
          sub={h.oQueFazTexto}
        />

        <div className="grid gap-5 md:grid-cols-3">
          {h.beneficios.map(([titulo, texto], idx) => (
            <FeatureCard key={titulo} title={titulo} text={texto} i={idx} tag={`0${idx + 1}`} />
          ))}
        </div>

        {/* Quadro concreto: o que acontece na prática (elimina abstração) */}
        <Reveal delay={0.15} className="mt-10">
          <div className="rounded-[26px] border border-gold/30 bg-[#0B1221] p-7 sm:p-10">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-2">Transparência prática</p>
                <h3 className="text-2xl font-bold text-ink sm:text-[28px]">
                  O que esperar do nosso atendimento, na prática
                </h3>
              </div>
              <Link
                href="/dolarizacao"
                className="font-heading text-[15px] font-bold text-gold underline underline-offset-4 hover:text-gold-light"
              >
                Ver detalhes de diversificação internacional →
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {h.naPraticaItens.map(([titulo, texto]) => (
                <div key={titulo} className="rounded-2xl border border-line bg-[#070B14]/80 p-6">
                  <h4 className="text-[19px] font-bold text-gold">{titulo}</h4>
                  <p className="mt-2 text-[16.5px] leading-relaxed text-muted">{texto}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* =====================================================================
          4. COMO FUNCIONA EM TRÊS ETAPAS
         ===================================================================== */}
      <Section id="como-funciona" className="bg-[#0A101D] rounded-[28px] mx-2 border border-line">
        <div className="grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2 lg:sticky lg:top-32 lg:self-start">
            <SectionHead
              eyebrow={h.comoFuncionaChapeu}
              title={h.comoFuncionaTitulo}
              gold="claro,"
            />
            <Reveal delay={0.15}>
              <Link href="/dolarizacao" className="btn btn-ghost">
                <span>{h.comoFuncionaCta}</span>
                <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            <ProcessLine
              steps={[
                [h.passo1Titulo, h.passo1Texto],
                [h.passo2Titulo, h.passo2Texto],
                [h.passo3Titulo, h.passo3Texto]
              ]}
            />
          </div>
        </div>
      </Section>

      {/* =====================================================================
          5. DIFERENCIAIS CONCRETOS (SEM REPETIÇÃO E SEM CONTADORES ZERADOS)
         ===================================================================== */}
      <Section>
        <SectionHead eyebrow={h.diferenciaisChapeu} title={h.diferenciaisTitulo} gold="respeita." />

        <div className="grid gap-5 md:grid-cols-6">
          {h.diferenciais.map(([titulo, texto], idx) => (
            <Reveal
              key={titulo}
              delay={0.06 * idx}
              className={idx < 2 ? 'md:col-span-3' : 'md:col-span-2'}
            >
              <Spot className="h-full p-7 sm:p-8">
                <span className="eyebrow">0{idx + 1}</span>
                <h3 className="mt-3 mb-2.5 text-[22px] font-bold text-ink">{titulo}</h3>
                <p className="text-[17px] leading-relaxed text-muted">{texto}</p>
              </Spot>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* =====================================================================
          6. PARA QUEM É E PARA QUEM NÃO É
         ===================================================================== */}
      <Section className="bg-[#0A101D] rounded-[28px] mx-2 border border-line">
        <SectionHead eyebrow={h.perfilChapeu} title={h.perfilSecaoTitulo} gold="longo" />

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal delay={0.08}>
            <Spot className="h-full border-emerald/35 p-8 sm:p-10">
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-emerald/45 bg-emerald/15 text-xl font-bold text-emerald">
                  ✓
                </span>
                <h3 className="text-[24px] font-bold text-ink">{h.paraQuemETitulo}</h3>
              </div>
              <ul className="mt-7 space-y-4 text-[17.5px] leading-relaxed text-ink/90">
                {h.paraQuemEItens.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-emerald" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Spot>
          </Reveal>

          <Reveal delay={0.14}>
            <Spot className="h-full p-8 sm:p-10">
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/[0.06] text-lg font-bold text-muted">
                  ✕
                </span>
                <h3 className="text-[24px] font-bold text-ink">{h.paraQuemNaoETitulo}</h3>
              </div>
              <ul className="mt-7 space-y-4 text-[17.5px] leading-relaxed text-muted">
                {h.paraQuemNaoEItens.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold/60" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Spot>
          </Reveal>
        </div>
      </Section>

      {/* =====================================================================
          7. SÓCIOS E TRAJETÓRIA (SEM PLACEHOLDER DE VÍDEO NEM "FOTO SÓCIO")
         ===================================================================== */}
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead eyebrow={h.sobreChapeu} title={h.sobreTitulo} gold="humana" />
            <div className="space-y-4 text-[18px] leading-relaxed text-muted">
              {h.sobreParagrafos.map((par, idx) => (
                <Reveal key={idx} delay={0.06 * idx}>
                  <p>{par}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-8">
              <Link href="/sobre" className="btn btn-ghost">
                <span>{h.sobreCta}</span>
                <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-6 space-y-6">
            {h.socios.map((s, idx) => (
              <Reveal key={idx} delay={0.1 + idx * 0.08}>
                <Spot className="flex flex-col gap-6 p-7 sm:flex-row sm:items-start sm:p-8">
                  {s.fotoUrl ? (
                    <img
                      src={s.fotoUrl}
                      alt={s.nome}
                      className="h-24 w-24 shrink-0 rounded-2xl border border-gold/40 object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-gold/35 bg-[#070B14]"
                    >
                      <F4Mark idPrefix={`home-socio-${idx}`} className="h-6 w-auto" />
                    </div>
                  )}
                  <div>
                    <span className="eyebrow">{s.cargo}</span>
                    <h3 className="mt-2 text-[23px] font-bold text-ink">{s.nome}</h3>
                    <p className="mt-2.5 text-[17px] leading-relaxed text-muted">{s.resumo}</p>
                    {s.formacaoOuRegistro && (
                      <p className="mt-3 text-sm font-medium text-gold/90">{s.formacaoOuRegistro}</p>
                    )}
                  </div>
                </Spot>
              </Reveal>
            ))}

            {/* Quadro institucional de trajetória verificável e escopo */}
            <Reveal delay={0.18}>
              <div className="rounded-2xl border border-line bg-[#0A101D] p-6 sm:p-7">
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                  <div>
                    <p className="font-heading text-2xl font-bold text-gold">20 anos</p>
                    <p className="mt-1 text-sm text-muted">Vivência em ciclos econômicos no mercado financeiro</p>
                  </div>
                  <div>
                    <p className="font-heading text-2xl font-bold text-ink">20 min</p>
                    <p className="mt-1 text-sm text-muted">Conversa inicial gratuita e sem compromisso</p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="font-heading text-2xl font-bold text-emerald">100%</p>
                    <p className="mt-1 text-sm text-muted">Titularidade e decisões nas mãos do cliente</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Vídeo institucional: SÓ renderiza quando existir URL real gravada */}
        {h.videoEmbedUrl && (
          <Reveal delay={0.16} className="mt-10">
            <Spot className="p-7 sm:p-9">
              <span className="eyebrow">Apresentação em vídeo</span>
              <h3 className="mt-2 text-2xl font-bold text-ink">{h.videoTitulo}</h3>
              <div className="mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-line bg-black">
                <iframe
                  src={h.videoEmbedUrl}
                  title={h.videoTitulo}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </Spot>
          </Reveal>
        )}

        {h.exibirPremioExness && h.premioExnessComprovanteUrl && (
          <Reveal delay={0.2} className="mt-8">
            <Spot className="flex flex-col items-start gap-6 border-gold/40 p-7 sm:flex-row sm:items-center sm:p-8">
              <img
                src={h.premioExnessComprovanteUrl}
                alt={h.premioExnessTitulo}
                className="h-32 w-auto rounded-xl border border-gold/30 object-contain"
              />
              <div>
                <span className="eyebrow">Registro institucional</span>
                <h3 className="mt-2 text-[22px] font-bold text-ink">{h.premioExnessTitulo}</h3>
                <p className="mt-2 text-[17px] text-muted">{h.premioExnessTexto}</p>
              </div>
            </Spot>
          </Reveal>
        )}

        {depoimentosAutorizados.length > 0 && (
          <div className="mt-10 space-y-6">
            <h3 className="text-[24px] font-bold text-ink">Relatos autorizados de clientes</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {depoimentosAutorizados.map((dep, idx) => (
                <Reveal key={idx} delay={0.08 + idx * 0.06}>
                  <Spot className="h-full p-7 sm:p-8">
                    <p className="text-[17.5px] italic leading-relaxed text-ink/95">“{dep.texto}”</p>
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="font-heading text-[17px] font-bold text-gold">{dep.nome}</p>
                      <p className="text-[14.5px] text-muted">{dep.cidadeOuPerfil}</p>
                    </div>
                  </Spot>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* =====================================================================
          8. SERVIÇOS COMPLEMENTARES (COM CTAs ESPECÍFICOS E SEM FOTO CLICHÊ)
         ===================================================================== */}
      <Section id="outros-servicos" className="bg-[#0A101D] rounded-[28px] mx-2 border border-line">
        <SectionHead
          eyebrow={h.faixaServicosChapeu}
          title={h.faixaServicosTitulo}
          gold="patrimônio"
          sub={h.faixaServicosSubtitulo}
        />

        <div className="grid gap-5 md:grid-cols-2">
          {h.faixaServicos.map((item, i) => (
            <Reveal key={item.slug} delay={0.06 * i}>
              <Link
                href={`/${item.slug}`}
                className="spot group flex h-full flex-col justify-between p-8 transition-colors duration-300 hover:border-gold/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold text-gold">{item.num}</span>
                    <span className="rounded-full border border-line bg-obsidian/70 px-3 py-1 text-xs text-muted">
                      Solução complementar
                    </span>
                  </div>
                  <h3 className="mt-4 mb-3 text-2xl font-bold text-ink md:text-[26px]">{item.titulo}</h3>
                  <p className="max-w-lg text-[17.5px] leading-relaxed text-muted">{item.descricao}</p>
                </div>

                <span className="mt-7 inline-flex items-center gap-2 font-heading text-[15.5px] font-bold text-gold">
                  <span>{item.cta}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden>
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* =====================================================================
          9. PERGUNTAS FREQUENTES NA HOME
         ===================================================================== */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead
              eyebrow="Perguntas frequentes"
              title="Dúvidas iniciais antes de conversar conosco"
              gold="Dúvidas"
            />
          </div>
          <div className="lg:col-span-8">
            <Faq items={h.perguntasHome} />
          </div>
        </div>
      </Section>

      {/* =====================================================================
          10. CTA FINAL CONSISTENTE
         ===================================================================== */}
      <Section className="!pt-2 !pb-10">
        <Reveal>
          <div className="border-beam grain relative overflow-hidden rounded-[28px] border border-line bg-surface p-9 text-center sm:p-14 md:p-20">
            <Ambient intense />
            <div className="relative">
              <p className="eyebrow mb-5 justify-center">Próximo passo</p>
              <h2 className="mx-auto max-w-3xl text-[clamp(1.95rem,4.2vw,3.4rem)] leading-[1.08]">
                {h.chamadaFinalTitulo}
              </h2>
              <p className="mx-auto mb-9 mt-5 max-w-2xl text-[18.5px] leading-relaxed text-muted">
                {h.chamadaFinalTexto}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Magnetic>
                  <Link href="/agendar" className="btn btn-gold">
                    <span>{cfg.textoBotaoPrincipal}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </Magnetic>
                <Magnetic>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    <WhatsAppIcon />
                    <span>{cfg.textoBotaoWhatsapp}</span>
                  </a>
                </Magnetic>
              </div>
              <p className="mt-5 text-sm font-medium text-gold/90">{h.chamadaFinalMicrocopy}</p>
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}
