'use client';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { unsplashImg } from '@/lib/defaultData';
import { buildWhatsAppHref, useSiteData } from './SiteDataProvider';
import { Ambient, ProcessLine, Section, SectionHead } from './blocks';
import {
  Counter,
  Donut,
  Magnetic,
  Marquee,
  ParallaxImage,
  Reveal,
  RotatingBadge,
  Spot,
  WhatsAppIcon,
  WordsLit
} from './ui';

const Scene = dynamic(() => import('./HeroScene'), { ssr: false });

const TICKER_ITEMS = [
  'USD · Diversificação em Dólar',
  '20 Anos de Mercado Financeiro',
  'Orientação Passo a Passo',
  'Contas Sempre no Seu CPF',
  'Clareza Sobre Custos e Riscos',
  'Cartão Internacional',
  'A Decisão é Sempre Sua'
];

export function HomeView() {
  const { data } = useSiteData();
  const h = data.home;
  const cfg = data.config;
  const reduce = !!useReducedMotion();
  const [mountScene, setMountScene] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const o = useTransform(scrollYProgress, [0, 0.9], [1, 0.3]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const waHref = buildWhatsAppHref(cfg.whatsappNumero, cfg.whatsappMensagem);
  const depoimentosAutorizados = h.depoimentos.filter((d) => d.autorizadoPorEscrito);

  useEffect(() => {
    if (reduce) {
      setMountScene(true);
      return;
    }
    const timer = window.setTimeout(() => setMountScene(true), 550);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  return (
    <div>
      {/* =====================================================================
          BLOCOS 1 E 2 — PROBLEMA + SOLUÇÃO (HERO COM GLOBO 3D INTERATIVO)
         ===================================================================== */}
      <div className="p-2">
        <section
          id="home-hero"
          ref={heroRef}
          className="grain relative min-h-[calc(100svh-16px)] overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#090F1D]"
        >
          <Ambient intense />

          {/* Faixas diagonais geométricas na inclinação da marca F4 */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-24 -top-24 h-[140%] w-[36%] rotate-[28deg] bg-gradient-to-b from-gold/[0.06] via-gold/[0.02] to-transparent" />
            <div className="absolute right-[18%] -top-32 h-[140%] w-[16%] rotate-[28deg] border-l border-white/[0.04] bg-gradient-to-b from-white/[0.02] to-transparent" />
          </div>

          {/* Globo 3D interativo com conexões globais */}
          <motion.div
            style={{ y: sceneY }}
            className="pointer-events-none absolute inset-0 top-10 opacity-55 lg:left-[30%] lg:opacity-100"
          >
            {mountScene && <Scene still={reduce} />}
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/50 to-transparent" aria-hidden />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#070B14]/96 via-[#070B14]/70 to-transparent lg:via-[#070B14]/35"
            aria-hidden
          />

          <motion.div
            style={{ y, opacity: o }}
            className="relative mx-auto flex min-h-[calc(100svh-16px)] max-w-[1320px] flex-col justify-end px-6 pb-12 pt-32 sm:px-10 md:pb-16"
          >
            {/* BLOCO 1: PROBLEMA — Cartão em vidro fosco imediatamente visível na primeira dobra */}
            <div className="glass mb-7 max-w-2xl rounded-2xl border-l-4 border-l-gold p-5 sm:p-6">
              <p className="font-heading text-[18px] font-bold text-gold sm:text-[20px]">
                {h.bloco1ProblemaTitulo}
              </p>
              <p className="mt-1.5 text-[17px] leading-relaxed text-ink/90 sm:text-[18px]">
                {h.bloco1ProblemaTexto}
              </p>
            </div>

            <p className="eyebrow mb-4">{h.heroChapeu}</p>

            {/* BLOCO 2: SOLUÇÃO (HERO) — Entendimento em 5 segundos */}
            <h1 className="max-w-4xl font-extrabold text-[clamp(2.25rem,5.4vw,5.25rem)] leading-[1.02] tracking-[-0.035em]">
              {h.heroTitulo.split(' ').map((w, i) => (
                <span
                  key={i}
                  className={`inline-block mr-[.26em] ${
                    ['patrimônio', 'depender', 'real.', 'real'].includes(w.toLowerCase()) ? 'text-gold' : ''
                  }`}
                >
                  {w}
                </span>
              ))}
            </h1>

            <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-muted md:text-[20px]">
              {h.heroSubtitulo}
            </p>

            {/* Botão Principal Único + Alternativa de Agenda + Selo Giratório */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  <WhatsAppIcon />
                  <span>{cfg.textoBotaoWhatsapp}</span>
                </a>
              </Magnetic>
              <Magnetic>
                <Link href="/agendar" className="btn btn-ghost">
                  <span>Agendar horário na agenda</span>
                  <span aria-hidden>→</span>
                </Link>
              </Magnetic>
              <div className="ml-3 hidden lg:block">
                <RotatingBadge className="h-24 w-24" />
              </div>
            </div>

            {/* AVISO FIXO DE RISCOS VISÍVEL NA PRIMEIRA DOBRA (Obrigatório no escopo) */}
            <div className="mt-8 max-w-3xl rounded-2xl border border-gold/25 bg-[#070B14]/85 px-5 py-4 backdrop-blur-md">
              <p className="text-[15.5px] leading-relaxed text-muted">
                <strong className="text-gold">Aviso importante:</strong> {cfg.avisoRiscosFixo}
              </p>
            </div>

            {/* Cartão flutuante ilustrativo de diversificação cambial */}
            <div className="absolute bottom-16 right-8 hidden w-76 animate-float xl:block">
              <div className="glass rounded-2xl p-5 shadow-2xl">
                <div className="mb-3 flex items-center justify-between text-xs text-muted">
                  <span>Diversificação (ilustrativo)</span>
                  <span className="rounded-full bg-emerald/15 px-2.5 py-0.5 font-semibold text-emerald">
                    no seu CPF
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
                      <i className="h-2.5 w-2.5 rounded-full bg-[#C9A86A]" />
                      <span>USD · Moeda forte</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <i className="h-2.5 w-2.5 rounded-full bg-[#3b5bd0]" />
                      <span>BRL · Liquidez local</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <i className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
                      <span>Uso global &amp; reserva</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      {/* FAIXA EM MOVIMENTO (TICKER) + PILARES NUMÉRICOS PERMITIDOS */}
      <div className="mx-2 mt-2 rounded-2xl border border-line bg-surface/45 py-5">
        <Marquee>
          {TICKER_ITEMS.map((x) => (
            <span
              key={x}
              className="mx-8 flex items-center gap-8 whitespace-nowrap font-heading text-sm font-semibold uppercase tracking-[.18em] text-muted"
            >
              {x}
              <i className="h-1.5 w-1.5 rotate-45 bg-gold" />
            </span>
          ))}
        </Marquee>
      </div>

      {/* Pilares institucionais animados (sem número de clientes nem promessas) */}
      <Section className="!py-14">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {[
            [
              <>
                <Counter to={20} /> <span className="text-gold">anos</span>
              </>,
              'De experiência real no mercado financeiro'
            ],
            [
              <>
                <Counter to={3} /> <span className="text-gold">passos</span>
              </>,
              'Simples, guiados e no seu ritmo'
            ],
            [
              <>
                <Counter to={20} /> <span className="text-gold">min</span>
              </>,
              'Conversa inicial gratuita pelo WhatsApp'
            ],
            [
              <>
                <Counter to={100} suffix="%" />
              </>,
              'Contas no seu nome — a decisão é sempre sua'
            ]
          ].map(([numEl, legenda], i) => (
            <Reveal key={String(legenda)} delay={0.08 + i * 0.06} className="bg-[#090F1D] p-7 md:p-9">
              <p className="font-heading text-3xl font-bold md:text-4xl">{numEl}</p>
              <p className="mt-2.5 text-[16px] leading-snug text-muted">{legenda}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Frase manifesto que acende palavra por palavra ao rolar */}
      <Section className="!py-20">
        <Reveal delay={0.05}>
          <p className="eyebrow mb-7">Nossa visão</p>
        </Reveal>
        <WordsLit
          className="max-w-5xl font-heading text-[clamp(1.85rem,3.8vw,3.35rem)] font-bold leading-[1.14] tracking-[-0.02em]"
          text={h.teseFrase}
        />
      </Section>

      {/* =====================================================================
          BLOCO 3 — COMO FUNCIONA, EM 3 PASSOS + "A DECISÃO É SEMPRE SUA."
         ===================================================================== */}
      <Section id="como-funciona" className="bg-[#0A101D] rounded-[28px] mx-2 border border-line">
        <div className="grid gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2 lg:sticky lg:top-32 lg:self-start">
            <SectionHead
              eyebrow="Como funciona, em 3 passos"
              title="Acompanhamento próximo do início ao uso prático"
              gold="próximo"
              sub="Nada é feito no escuro ou às pressas. Você entende cada etapa em português simples e executa tudo em seu próprio nome."
            />
            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-gold/35 bg-obsidian/80 p-6">
                <p className="font-heading text-[22px] font-bold text-gold">{h.fraseApoioPassos}</p>
                <p className="mt-2 text-[17px] leading-relaxed text-muted">
                  A F4 nunca recebe valores seus nem pede senhas. Nosso papel é orientar com clareza sobre o funcionamento e os riscos.
                </p>
                <Link
                  href="/dolarizacao"
                  className="mt-4 inline-flex items-center gap-2 font-heading text-[16px] font-bold text-ink underline decoration-gold underline-offset-4 hover:text-gold"
                >
                  Ler página explicativa completa com os riscos →
                </Link>
              </div>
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
          BLOCO 4 — PARA QUEM É E PARA QUEM NÃO É
         ===================================================================== */}
      <Section>
        <SectionHead
          eyebrow="Alinhamento transparente"
          title="Para quem é — e para quem não é"
          gold="transparente"
          sub="Preferimos a franqueza logo nos primeiros minutos para respeitar o seu tempo e o seu patrimônio."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {/* Para quem é */}
          <Reveal delay={0.08}>
            <Spot className="h-full border-emerald/35 p-8 sm:p-10">
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-emerald/45 bg-emerald/15 text-xl font-bold text-emerald">
                  ✓
                </span>
                <h3 className="text-[25px] font-bold text-ink">{h.paraQuemETitulo}</h3>
              </div>
              <ul className="mt-7 space-y-5 text-[18px] leading-relaxed text-ink/90">
                {h.paraQuemEItens.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-emerald" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Spot>
          </Reveal>

          {/* Para quem não é */}
          <Reveal delay={0.16}>
            <Spot className="h-full p-8 sm:p-10">
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/[0.06] text-lg font-bold text-muted">
                  ✕
                </span>
                <h3 className="text-[25px] font-bold text-ink">{h.paraQuemNaoETitulo}</h3>
              </div>
              <ul className="mt-7 space-y-5 text-[18px] leading-relaxed text-muted">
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
          BLOCO 5 — PROVA (SÓCIOS, VÍDEO CURTO, DEPOIMENTOS AUTORIZADOS, EXNESS)
         ===================================================================== */}
      <Section className="bg-[#0A101D] rounded-[28px] mx-2 border border-line">
        <SectionHead
          eyebrow="Trajetória e credibilidade"
          title={h.provaTitulo}
          gold="lado"
          sub={h.provaSubtitulo}
        />

        {/* Cartões dos Sócios */}
        <div className="grid gap-6 md:grid-cols-2">
          {h.socios.map((s, idx) => (
            <Reveal key={idx} delay={0.08 + idx * 0.08}>
              <Spot className="flex h-full flex-col gap-6 p-7 sm:flex-row sm:p-8">
                {s.fotoUrl ? (
                  <img
                    src={s.fotoUrl}
                    alt={s.nome}
                    className="h-28 w-28 shrink-0 rounded-2xl border border-gold/35 object-cover"
                  />
                ) : (
                  <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-2xl border border-gold/30 bg-[#070B14] p-3 text-center">
                    <span className="font-heading text-2xl font-bold text-gold">F4</span>
                    <span className="mt-1 text-[11px] uppercase tracking-wider text-muted">Foto sócio</span>
                  </div>
                )}
                <div>
                  <span className="eyebrow">{s.cargo}</span>
                  <h3 className="mt-2 text-[23px] font-bold text-ink">{s.nome}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-muted">{s.resumo}</p>
                </div>
              </Spot>
            </Reveal>
          ))}
        </div>

        {/* Vídeo curto falando para a câmera + Imagem institucional */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          <Reveal delay={0.14} className="lg:col-span-7">
            <Spot className="flex h-full flex-col justify-between p-7 sm:p-8">
              <div>
                <span className="eyebrow">Apresentação em vídeo</span>
                <h3 className="mt-2 text-[23px] font-bold text-ink">{h.videoTitulo}</h3>
              </div>

              {h.videoEmbedUrl ? (
                <div className="mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-line bg-black">
                  <iframe
                    src={h.videoEmbedUrl}
                    title={h.videoTitulo}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="mt-6 flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-dashed border-gold/35 bg-[#070B14]/75 p-8 text-center">
                  <div className="mb-3 grid h-14 w-14 place-items-center rounded-full border border-gold/45 bg-gold/10 text-gold">
                    ▶
                  </div>
                  <p className="font-heading text-[19px] font-semibold text-ink">
                    Quadro preparado para o vídeo curto falando para a câmera
                  </p>
                  <p className="mt-2 max-w-md text-[16px] text-muted">
                    Assim que o vídeo estiver gravado, basta colar o link no painel{' '}
                    <Link href="/editar" className="text-gold underline">
                      /editar
                    </Link>{' '}
                    para exibi-lo aqui automaticamente.
                  </p>
                </div>
              )}
            </Spot>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-5">
            <ParallaxImage
              id="photo-1486406146926-c627a92ad1ab"
              alt="Arquitetura corporativa e visão internacional"
              aspect="h-full min-h-[300px]"
              open
            />
          </Reveal>
        </div>

        {/* Reconhecimento Exness Connect '26 — SÓ aparece se ativado COM foto do comprovante */}
        {h.exibirPremioExness && h.premioExnessComprovanteUrl && (
          <Reveal delay={0.22} className="mt-8">
            <Spot className="flex flex-col items-start gap-6 border-gold/40 p-7 sm:flex-row sm:items-center sm:p-8">
              <img
                src={h.premioExnessComprovanteUrl}
                alt={h.premioExnessTitulo}
                className="h-32 w-auto rounded-xl border border-gold/30 object-contain"
              />
              <div>
                <span className="eyebrow">Comprovante verificado</span>
                <h3 className="mt-2 text-[23px] font-bold text-ink">{h.premioExnessTitulo}</h3>
                <p className="mt-2 text-[18px] text-muted">{h.premioExnessTexto}</p>
              </div>
            </Spot>
          </Reveal>
        )}

        {/* Depoimentos — SÓ aparecem os marcados como autorizados por escrito */}
        {depoimentosAutorizados.length > 0 && (
          <div className="mt-10 space-y-6">
            <h3 className="text-[24px] font-bold text-ink">Relatos autorizados por escrito</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {depoimentosAutorizados.map((dep, idx) => (
                <Reveal key={idx} delay={0.1 + idx * 0.07}>
                  <Spot className="h-full p-7 sm:p-8">
                    <p className="text-[18px] italic leading-relaxed text-ink/95">“{dep.texto}”</p>
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="font-heading text-[18px] font-bold text-gold">{dep.nome}</p>
                      <p className="text-[15px] text-muted">{dep.cidadeOuPerfil}</p>
                    </div>
                  </Spot>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* =====================================================================
          BLOCO 6 — CHAMADA PRINCIPAL (COM FEIXE DOURADO) + FAIXA "A F4 TAMBÉM AJUDA COM"
         ===================================================================== */}
      <Section className="!pb-8">
        <Reveal>
          <div className="border-beam grain relative overflow-hidden rounded-[28px] border border-line bg-surface p-9 text-center sm:p-14 md:p-20">
            <Ambient intense />
            <div className="relative">
              <p className="eyebrow mb-5 justify-center">Primeiro passo sem custo</p>
              <h2 className="mx-auto max-w-3xl text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.08]">
                {h.chamadaFinalTitulo}
              </h2>
              <p className="mx-auto mb-9 mt-5 max-w-2xl text-[19px] leading-relaxed text-muted">
                {h.chamadaFinalTexto}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Magnetic>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                    <WhatsAppIcon />
                    <span>{cfg.textoBotaoWhatsapp}</span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <Link href="/agendar" className="btn btn-ghost">
                    <span>Escolher horário na agenda</span>
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* FAIXA "A F4 TAMBÉM AJUDA COM" — Cartões visuais ricos com imagem no hover do estilo F4 */}
      <Section id="outros-servicos">
        <SectionHead
          eyebrow="Frentes complementares"
          title={h.faixaServicosTitulo}
          gold="ajuda"
          sub={h.faixaServicosSubtitulo}
        />

        <div className="grid gap-5 md:grid-cols-2">
          {h.faixaServicos.map((item, i) => (
            <Reveal key={item.slug} delay={0.08 + i * 0.06}>
              <Link
                href={`/${item.slug}`}
                className="group relative block min-h-[275px] overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-colors duration-500 hover:border-gold/45"
              >
                <Image
                  src={unsplashImg(item.imagemId)}
                  alt=""
                  fill
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover opacity-20 brightness-50 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090F1D] via-[#090F1D]/80 to-[#090F1D]/40" />
                <div className="relative flex h-full min-h-[215px] flex-col justify-between">
                  <span className="font-heading text-sm font-bold text-gold">{item.num}</span>
                  <div>
                    <h3 className="mb-2.5 text-2xl font-bold text-ink md:text-[28px]">{item.titulo}</h3>
                    <p className="max-w-md text-[18px] leading-relaxed text-muted">{item.descricao}</p>
                    <span className="mt-5 inline-flex items-center gap-2 font-heading text-[16px] font-semibold text-gold">
                      Entender como funciona{' '}
                      <span className="transition-transform duration-500 group-hover:translate-x-2" aria-hidden>
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
          }
