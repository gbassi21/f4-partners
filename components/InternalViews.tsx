'use client';
import Link from 'next/link';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { DEFAULT_SITE_DATA, type SiteData } from '@/lib/defaultData';
import { buildWhatsAppHref, useSiteData } from './SiteDataProvider';
import { Ambient, Faq, FeatureCard, PageHero, ProcessLine, Section, SectionHead } from './blocks';
import { CustomSelect, F4Mark, Magnetic, Reveal, ServiceDiagram, Spot, WhatsAppIcon } from './ui';

function normalizeYouTubeEmbed(url: string): string {
  const raw = (url || '').trim();
  if (!raw) return '';
  try {
    const parsed = new URL(raw);
    if (parsed.hostname.includes('youtube.com') && parsed.searchParams.get('v')) {
      return `https://www.youtube.com/embed/${parsed.searchParams.get('v')}`;
    }
    if (parsed.hostname === 'youtu.be' && parsed.pathname.length > 1) {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    }
  } catch {
    // Mantém o endereço original
  }
  return raw;
}

/** Páginas internas diferenciadas com abertura conceitual, diagrama próprio, limites de escopo e FAQ */
export function ContentPageView({ slug }: { slug: string }) {
  const { data } = useSiteData();
  const pg = data.paginas[slug] || DEFAULT_SITE_DATA.paginas[slug];
  const cfg = data.config;
  const waHref = buildWhatsAppHref(cfg.whatsappNumero, cfg.whatsappMensagem);

  if (!pg) {
    return (
      <Section className="!pt-36 text-center">
        <p className="eyebrow justify-center">Página não encontrada</p>
        <h1 className="mt-4 text-4xl font-bold">O endereço acessado não existe</h1>
        <div className="mt-8">
          <Link href="/" className="btn btn-gold">
            Voltar para a página inicial
          </Link>
        </div>
      </Section>
    );
  }

  return (
    <div>
      <PageHero eyebrow={pg.chapeu} title={pg.titulo} gold={pg.palavraDourada} sub={pg.subtitulo}>
        <Magnetic>
          <Link href="/agendar" className="btn btn-gold">
            <span>{cfg.textoBotaoPrincipal}</span>
            <span aria-hidden>→</span>
          </Link>
        </Magnetic>
      </PageHero>

      {/* Abertura conceitual + Diagrama próprio da solução (substitui fotos genéricas) */}
      {pg.aberturaParagrafos && pg.aberturaParagrafos.length > 0 && (
        <Section className="!pb-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4 text-[18.5px] leading-relaxed text-muted">
              <p className="eyebrow mb-3">Visão geral</p>
              {pg.aberturaParagrafos.map((par, idx) => (
                <Reveal key={idx} delay={0.05 * idx}>
                  <p className={idx === 0 ? 'text-[21px] font-semibold text-ink' : ''}>{par}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.14} className="lg:col-span-5">
              <ServiceDiagram type={pg.diagramType || 'educacao'} />
            </Reveal>
          </div>
        </Section>
      )}

      {/* Se for Sobre a F4: Liderança, trajetória e estrutura de remuneração/vínculos */}
      {slug === 'sobre' && (
        <Section className="bg-[#0A101D] rounded-[28px] mx-2 border border-line">
          <SectionHead
            eyebrow="Sócios e trajetória"
            title="Quem conduz a orientação na F4 Partners"
            gold="F4"
            sub="Relações construídas sobre trajetória profissional real, clareza sobre o escopo de atuação e respeito ao ritmo de cada família."
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              {data.home.socios.map((s, idx) => (
                <Reveal key={idx} delay={0.08 + idx * 0.08}>
                  <Spot className="flex h-full flex-col gap-6 p-7 sm:flex-row sm:items-start sm:p-8">
                    {s.fotoUrl ? (
                      <img
                        src={s.fotoUrl}
                        alt={s.nome}
                        className="h-28 w-28 shrink-0 rounded-2xl border border-gold/40 object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl border border-gold/35 bg-[#070B14]"
                      >
                        <F4Mark idPrefix={`sobre-socio-${idx}`} className="h-7 w-auto" />
                      </div>
                    )}
                    <div>
                      <span className="eyebrow">{s.cargo}</span>
                      <h3 className="mt-2 text-[24px] font-bold text-ink">{s.nome}</h3>
                      <p className="mt-3 text-[17.5px] leading-relaxed text-muted">{s.resumo}</p>
                      {s.formacaoOuRegistro && (
                        <p className="mt-3 text-sm font-medium text-gold/90">{s.formacaoOuRegistro}</p>
                      )}
                    </div>
                  </Spot>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.16} className="lg:col-span-5">
              <Spot className="h-full border-gold/30 p-7 sm:p-8 space-y-4">
                <span className="eyebrow">Transparência institucional</span>
                <h3 className="text-[22px] font-bold text-ink">Escopo, vínculos e remuneração</h3>
                <p className="text-[16.5px] leading-relaxed text-muted">
                  A F4 Partners atua como empresa de orientação patrimonial e educação financeira. Nosso foco é explicar mecanismos, custos e riscos para que você tome decisões com autonomia.
                </p>
                <p className="text-[16.5px] leading-relaxed text-muted">
                  Antes de qualquer contratação, apresentamos por escrito o escopo exato do atendimento, as condições de remuneração aplicáveis e, quando uma solução envolver parceiros ou corretores regulados, todos os vínculos comerciais correspondentes.
                </p>
              </Spot>
            </Reveal>
          </div>
        </Section>
      )}

      {/* Pontos Principais / Benefícios */}
      <Section>
        <SectionHead
          eyebrow={pg.secaoPontosChapeu || 'Aspectos essenciais'}
          title={pg.secaoPontosTitulo || 'Pontos fundamentais para avaliar com clareza'}
        />
        <div
          className={`grid gap-5 ${
            pg.pontosPrincipais.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {pg.pontosPrincipais.map(([titulo, texto], idx) => (
            <FeatureCard key={idx} title={titulo} text={texto} i={idx} tag={`0${idx + 1}`} />
          ))}
        </div>
      </Section>

      {/* Como a F4 atua + O que não faz parte do serviço */}
      {(pg.comoAjudamos.length > 0 || (pg.oQueNaoFazemos && pg.oQueNaoFazemos.length > 0)) && (
        <Section className="bg-[#0A101D] rounded-[28px] mx-2 border border-line">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className={pg.oQueNaoFazemos && pg.oQueNaoFazemos.length > 0 ? 'lg:col-span-7' : 'lg:col-span-10'}>
              <SectionHead
                eyebrow="Etapas de atuação"
                title={pg.secaoProcessoTitulo || 'Como a F4 atua nesta frente'}
              />
              <ProcessLine steps={pg.comoAjudamos} />
            </div>

            {pg.oQueNaoFazemos && pg.oQueNaoFazemos.length > 0 && (
              <Reveal delay={0.15} className="lg:col-span-5">
                <div className="rounded-3xl border border-white/15 bg-[#070B14]/90 p-7 sm:p-8">
                  <p className="eyebrow mb-3">Limites claros de escopo</p>
                  <h3 className="text-[22px] font-bold text-ink">O que não faz parte deste serviço</h3>
                  <ul className="mt-5 space-y-4 text-[16.5px] leading-relaxed text-muted">
                    {pg.oQueNaoFazemos.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold/70" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </Section>
      )}

      {/* Quadro de Riscos e Cuidados */}
      {pg.riscosECuidados.length > 0 && (
        <Section className="!py-10">
          <Reveal>
            <div className="rounded-[28px] border border-gold/40 bg-[#0D1526] p-8 sm:p-11">
              <p className="eyebrow mb-3">Riscos e pontos de atenção</p>
              <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] font-bold text-ink">
                Aspectos que precisam ser considerados antes de decidir
              </h2>
              <ul className="mt-6 space-y-4 text-[17.5px] leading-relaxed text-ink/90">
                {pg.riscosECuidados.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>
      )}

      {/* Perguntas Frequentes */}
      {pg.perguntas.length > 0 && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead
                eyebrow="Perguntas frequentes"
                title="Dúvidas comuns sobre esta frente"
                gold="Dúvidas"
              />
            </div>
            <div className="lg:col-span-8">
              <Faq items={pg.perguntas} />
            </div>
          </div>
        </Section>
      )}

      {/* CTA Final consistente */}
      <Section className="!pt-4">
        <Reveal>
          <div className="border-beam grain relative overflow-hidden rounded-[28px] border border-line bg-surface p-10 text-center md:p-16">
            <Ambient intense />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-[clamp(1.85rem,3.8vw,3.1rem)] leading-[1.1]">
                Uma boa decisão começa com uma boa conversa.
              </h2>
              <p className="mx-auto mb-8 mt-4 max-w-xl text-[18px] text-muted">
                Em 20 minutos, você apresenta suas dúvidas, conhece nossa abordagem e avalia se faz sentido continuar.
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
              <p className="mt-5 text-sm font-medium text-gold/90">
                Sem custo. Sem compromisso. Sem pressão para contratar.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}

const OPCOES_HORARIO = [
  'Manhã (09h às 12h)',
  'Início da tarde (13h30 às 15h30)',
  'Final da tarde (16h às 18h30)'
] as const;

/** Página /agendar — Revisada integralmente conforme Seção 6.7 e 8.2 da Auditoria */
export function AgendarView() {
  const { data } = useSiteData();
  const cfg = data.config;
  const waHref = buildWhatsAppHref(cfg.whatsappNumero, cfg.whatsappMensagem);

  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [melhorHorario, setMelhorHorario] = useState<string>(OPCOES_HORARIO[0]);
  const [duvidaOpcional, setDuvidaOpcional] = useState('');
  const [aceiteLgpd, setAceiteLgpd] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [falhaEnvio, setFalhaEnvio] = useState(false);
  const [protocolo, setProtocolo] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro('');
    setFalhaEnvio(false);
    if (!nome.trim() || !whatsapp.trim() || !email.trim()) {
      setErro('Por favor, preencha os campos obrigatórios (nome, WhatsApp e e-mail) para enviarmos a confirmação.');
      return;
    }
    if (!aceiteLgpd) {
      setErro('Para concluir, marque a caixa de concordância com a Política de Privacidade (LGPD).');
      return;
    }

    setEnviando(true);
    const codigo = `F4-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      const chaveWeb3 = cfg.emailRecebimentoWeb3Forms?.trim();
      if (!chaveWeb3) throw new Error('Envio por e-mail não configurado');
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: chaveWeb3,
          subject: `[F4 Partners] Conversa inicial (${codigo}) — ${nome}`,
          from_name: 'Site F4 Partners',
          protocolo: codigo,
          nome,
          whatsapp,
          email,
          melhor_horario: melhorHorario,
          tema_inicial: duvidaOpcional || 'Não informado',
          consentimento_lgpd: 'Aceito na página /agendar'
        })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error('Falha no envio');
      setProtocolo(codigo);
    } catch (falha) {
      console.error('[Agendar] Solicitação não enviada:', falha);
      setFalhaEnvio(true);
      setErro(
        'Não conseguimos enviar sua solicitação agora. Seus dados continuam preenchidos: tente de novo em instantes ou fale com a equipe pelo WhatsApp.'
      );
    } finally {
      setEnviando(false);
    }
  }

  const waComProtocolo = buildWhatsAppHref(
    cfg.whatsappNumero,
    `Olá! Solicitei uma conversa inicial de 20 minutos pelo site da F4 Partners.\nProtocolo: ${protocolo}\nNome: ${nome}\nPeríodo preferido: ${melhorHorario}`
  );

  return (
    <div>
      <PageHero
        eyebrow="CONVERSA INICIAL DE 20 MINUTOS"
        title="Vamos conversar sobre suas dúvidas patrimoniais?"
        gold="conversar"
        sub="Agende uma conversa inicial de 20 minutos para conhecer a abordagem da F4 e entender se ela faz sentido para o seu momento."
      />

      <Section className="!pt-8">
        <div className="space-y-12">
          {cfg.linkAgendaExterna?.trim() && (
            <Spot className="p-7 sm:p-9">
              <span className="eyebrow">Agenda on-line</span>
              <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                Escolha o dia e horário diretamente no calendário
              </h2>
              <p className="mt-2 text-[17px] text-muted">
                O horário escolhido envia confirmação imediata com link da reunião para o seu e-mail.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
                <iframe
                  src={cfg.linkAgendaExterna.trim()}
                  title="Agenda de horários F4 Partners"
                  className="h-[620px] w-full"
                />
              </div>
            </Spot>
          )}

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Valor concreto da conversa inicial (Seção 6.7 e 8.2) */}
            <div className="lg:col-span-5 space-y-6">
              <Spot className="p-7 sm:p-8 space-y-5">
                <span className="eyebrow">O que esperar deste encontro</span>
                <h2 className="text-2xl font-bold text-ink">O valor prático dos primeiros 20 minutos</h2>
                <p className="text-[17px] leading-relaxed text-muted">
                  A primeira conversa é um espaço para você apresentar suas dúvidas, conhecer nosso trabalho e compreender os próximos passos possíveis. Não é necessário compartilhar valores patrimoniais ou informações financeiras sensíveis.
                </p>

                <ul className="space-y-3.5 text-[16.5px] leading-relaxed text-ink/90">
                  {[
                    'Conhece a abordagem educativa e prudente da F4.',
                    'Esclarece dúvidas iniciais sobre diversificação e organização.',
                    'Entende os próximos passos, limites de escopo e custos.',
                    'Avalia com calma se existe aderência ao seu momento.',
                    'Decide livremente depois — sem obrigação de contratar.'
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-emerald" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl border border-line bg-[#070B14]/75 p-4 text-sm text-muted space-y-1.5">
                  <p>
                    <strong className="text-gold">Prazo de retorno:</strong> respondemos em até <strong>1 dia útil</strong>.
                  </p>
                  <p>
                    <strong className="text-gold">Confirmação:</strong> enviada por e-mail e WhatsApp com opções de horário e link da videochamada.
                  </p>
                </div>

                <div className="border-t border-line pt-5">
                  <p className="mb-3 text-[15.5px] text-muted">Prefere falar diretamente pelo WhatsApp?</p>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
                    <WhatsAppIcon />
                    <span>{cfg.textoBotaoWhatsapp}</span>
                  </a>
                </div>
              </Spot>
            </div>

            {/* Formulário enxuto e transparente */}
            <div className="lg:col-span-7">
              <div className="glass rounded-3xl p-7 sm:p-10">
                <span className="eyebrow">Agendamento por formulário</span>
                <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                  Solicite sua conversa inicial
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Campos marcados com <span className="text-gold">*</span> são obrigatórios. Coletamos apenas o essencial para retorno.
                </p>

                {protocolo ? (
                  <div className="mt-8 rounded-2xl border border-emerald/45 bg-emerald/10 p-7" role="status">
                    <p className="font-heading text-xs font-bold uppercase tracking-widest text-emerald">
                      Solicitação registrada
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-ink">
                      Protocolo: <span className="text-gold">{protocolo}</span>
                    </h3>
                    <p className="mt-3 text-[17.5px] leading-relaxed text-ink/90">
                      Obrigado, <strong>{nome}</strong>. Recebemos sua preferência pelo período da{' '}
                      <strong>{melhorHorario}</strong>. Nossa equipe entrará em contato em até{' '}
                      <strong>1 dia útil</strong> pelo e-mail <strong>{email}</strong> ou WhatsApp informado para confirmar o horário.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-4">
                      <a href={waComProtocolo} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                        <WhatsAppIcon />
                        <span>Agilizar confirmação pelo WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setProtocolo('');
                          setNome('');
                          setWhatsapp('');
                          setEmail('');
                          setDuvidaOpcional('');
                          setAceiteLgpd(false);
                        }}
                        className="btn btn-ghost"
                      >
                        Nova solicitação
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                    <div>
                      <label htmlFor="ag-nome" className="lbl">
                        Nome completo <span className="text-gold">*</span>
                      </label>
                      <input
                        id="ag-nome"
                        type="text"
                        required
                        autoComplete="name"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Seu nome completo"
                        className="field"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ag-wa" className="lbl">
                          WhatsApp com DDD <span className="text-gold">*</span>
                        </label>
                        <input
                          id="ag-wa"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="(11) 99999-9999"
                          className="field"
                        />
                      </div>
                      <div>
                        <label htmlFor="ag-email" className="lbl">
                          E-mail para confirmação <span className="text-gold">*</span>
                        </label>
                        <input
                          id="ag-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="voce@exemplo.com.br"
                          className="field"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ag-horario" className="lbl">
                        Melhor período para conversarmos <span className="text-gold">*</span>
                      </label>
                      <CustomSelect
                        id="ag-horario"
                        value={melhorHorario}
                        onChange={setMelhorHorario}
                        options={OPCOES_HORARIO}
                      />
                    </div>

                    <div>
                      <label htmlFor="ag-tema" className="lbl">
                        Assunto principal que deseja compreender (opcional)
                      </label>
                      <input
                        id="ag-tema"
                        type="text"
                        value={duvidaOpcional}
                        onChange={(e) => setDuvidaOpcional(e.target.value)}
                        placeholder="Ex.: diversificação internacional, planejamento familiar, consórcio..."
                        className="field"
                      />
                    </div>

                    <div className="rounded-2xl border border-line bg-[#070B14]/70 p-4">
                      <label className="flex cursor-pointer items-start gap-3.5 text-[15.5px] leading-relaxed text-muted">
                        <input
                          type="checkbox"
                          checked={aceiteLgpd}
                          onChange={(e) => setAceiteLgpd(e.target.checked)}
                          className="check-f4 mt-1"
                        />
                        <span>
                          Concordo com o tratamento dos meus dados de contato exclusivamente para agendamento e confirmação desta conversa inicial, conforme a{' '}
                          <Link href="/privacidade" className="font-semibold text-gold underline">
                            Política de Privacidade (LGPD)
                          </Link>
                          . <span className="text-gold">*</span>
                        </span>
                      </label>
                    </div>

                    {erro && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-400/40 bg-red-950/50 p-4 text-[15.5px] text-red-200"
                      >
                        <p>{erro}</p>
                        {falhaEnvio && (
                          <a
                            href={buildWhatsAppHref(cfg.whatsappNumero, cfg.whatsappMensagem)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex min-h-[44px] items-center gap-2 font-semibold text-white underline underline-offset-4"
                          >
                            <WhatsAppIcon />
                            <span>Falar pelo WhatsApp</span>
                          </a>
                        )}
                      </div>
                    )}

                    <button type="submit" disabled={enviando} className="btn btn-gold w-full sm:w-auto">
                      <span>{enviando ? 'Enviando solicitação...' : 'Solicitar minha conversa'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}

/** Página /privacidade — Ampliada com os 10 pontos exigidos na Seção 6.8 da Auditoria */
export function PrivacidadeView() {
  const { data } = useSiteData();
  const cfg = data.config;

  return (
    <div>
      <PageHero
        eyebrow="GOVERNANÇA, PRIVACIDADE E RISCOS"
        title="Política de Privacidade, Termos de Uso e Avisos de Risco"
        gold="Privacidade,"
        sub="Transparência sobre o tratamento de dados pessoais (Lei nº 13.709/2018 — LGPD), os limites de atuação da F4 Partners e os riscos inerentes a cada frente."
      />

      <Section>
        <div className="mx-auto max-w-4xl space-y-7">
          <Spot className="p-8 sm:p-10 space-y-4">
            <span className="eyebrow">01 · Identificação e canais de contato</span>
            <h2 className="text-2xl font-bold text-ink">Controlador de Dados e Atendimento</h2>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Responsável:</strong> {cfg.razaoSocialOuIdentificacao}.
            </p>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Canal para privacidade e direitos do titular:</strong>{' '}
              <span className="text-gold">{cfg.canalPrivacidadeEmail}</span>, além do canal oficial de atendimento via WhatsApp disponibilizado neste site.
            </p>
          </Spot>

          <Spot className="p-8 sm:p-10 space-y-4">
            <span className="eyebrow">02 · Dados tratados, finalidades e bases legais</span>
            <h2 className="text-2xl font-bold text-ink">Tratamento de Dados Pessoais (LGPD)</h2>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Coleta mínima necessária:</strong> Coletamos no formulário de agendamento apenas nome, telefone/WhatsApp, e-mail, período preferido de retorno e, opcionalmente, o tema geral da dúvida. Não solicitamos valores patrimoniais, CPF, extratos nem senhas neste site.
            </p>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Finalidades e bases legais (Art. 7º da LGPD):</strong> Os dados são utilizados para responder à solicitação de conversa inicial e enviar confirmação de horário (consentimento do titular e procedimentos preliminares relacionados a eventual atendimento solicitado pelo próprio titular), bem como para cumprimento de obrigações legais ou regulatórias aplicáveis.
            </p>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Compartilhamento com operadores técnicos:</strong> O envio técnico do formulário pode utilizar infraestrutura de mensageria (Web3Forms) e provedores de e-mail/agenda (como Google Workspace), restritos à execução do contato solicitado. Não comercializamos dados pessoais.
            </p>
          </Spot>

          <Spot className="p-8 sm:p-10 space-y-4">
            <span className="eyebrow">03 · Política de cookies e direitos dos titulares</span>
            <h2 className="text-2xl font-bold text-ink">Cookies e Exercício de Direitos (Art. 18 da LGPD)</h2>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Armazenamento técnico e analítico:</strong> Utilizamos armazenamento local estritamente necessário para registrar sua preferência no aviso de cookies. Ferramentas analíticas anônimas (Google Analytics, quando configuradas) somente são ativadas após clique expresso em &ldquo;Aceitar cookies&rdquo;.
            </p>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Direitos e procedimento de solicitação:</strong> A qualquer momento, o titular pode solicitar confirmação de tratamento, acesso, correção, anonimização, eliminação ou revogação do consentimento enviando mensagem para{' '}
              <span className="text-gold">{cfg.canalPrivacidadeEmail}</span>, com identificação básica para segurança do atendimento.
            </p>
          </Spot>

          <Spot className="p-8 sm:p-10 space-y-4">
            <span className="eyebrow">04 · Limites de escopo e avisos de risco por serviço</span>
            <h2 className="text-2xl font-bold text-ink">Escopo de Atuação e Riscos Específicos</h2>
            <p className="text-[17px] leading-relaxed text-ink/95">{cfg.avisoRiscosFixo}</p>
            <ul className="mt-4 space-y-3.5 text-[16.5px] leading-relaxed text-muted">
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                <span>
                  <strong className="text-ink">Educação e diversificação internacional:</strong> A F4 não custodia recursos, não recebe valores de clientes e não movimenta contas. Operações cambiais estão sujeitas a oscilações de moeda, spreads, tributos e obrigações declaratórias (IRPF e CBE/Banco Central conforme critérios legais aplicáveis).
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                <span>
                  <strong className="text-ink">Planejamento patrimonial:</strong> Atuação organizacional e educativa que não substitui serviços privativos de advogados, contadores ou consultores de valores mobiliários registrados na CVM.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                <span>
                  <strong className="text-ink">Consórcios e seguros:</strong> Consórcios possuem taxas de administração, reajustes periódicos e não oferecem garantia de data de contemplação. Apólices de seguro possuem carências, limites e exclusões, sendo a intermediação privativa de corretores habilitados perante a SUSEP.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                <span>
                  <strong className="text-ink">Ambientes externos:</strong> Links identificados com ícone externo (como a Área do Cliente) direcionam a plataformas de terceiros regidas por contratos, termos e políticas de privacidade próprios.
                </span>
              </li>
            </ul>
          </Spot>
        </div>
      </Section>
    </div>
  );
}

/** Painel /editar — Compatível com toda a nova estrutura da auditoria */
export function EditarPainelView() {
  const { data, updateData, resetToDefault, downloadBackupJson } = useSiteData();
  const [form, setForm] = useState<SiteData>(data);
  const [aba, setAba] = useState<'contatos' | 'home' | 'prova' | 'paginas'>('contatos');
  const [avisoSalvo, setAvisoSalvo] = useState('');

  function salvarTudo() {
    const ajustado: SiteData = {
      ...form,
      home: {
        ...form.home,
        videoEmbedUrl: normalizeYouTubeEmbed(form.home.videoEmbedUrl)
      }
    };
    setForm(ajustado);
    updateData(ajustado);
    setAvisoSalvo('Alterações salvas neste navegador com cópia de segurança automática.');
    setTimeout(() => setAvisoSalvo(''), 5000);
  }

  function handleImportarJson(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const lido = JSON.parse(String(reader.result)) as SiteData;
        if (lido && lido.config && lido.home) {
          setForm(lido);
          updateData(lido);
          setAvisoSalvo('Arquivo .json carregado e aplicado com sucesso!');
        }
      } catch {
        setAvisoSalvo('Arquivo inválido. Selecione um backup .json exportado por este painel.');
      }
    };
    reader.readAsText(file);
  }

  return (
    <div>
      <PageHero
        eyebrow="GESTÃO INTERNA DE CONTEÚDO"
        title="Editar contatos, sócios, vídeo e textos"
        gold="Editar"
        sub="Painel administrativo local (não indexado pelos buscadores) para testar ajustes, cadastrar fotos/vídeos reais e exportar backup (.json)."
      />

      <Section className="!pt-8">
        <div className="space-y-8">
          <Spot className="p-7 sm:p-8">
            <div className="flex flex-wrap items-center gap-3.5">
              <button type="button" onClick={salvarTudo} className="btn btn-gold">
                Salvar alterações
              </button>
              <button type="button" onClick={downloadBackupJson} className="btn btn-ghost">
                Baixar backup (.json)
              </button>
              <label className="btn btn-ghost cursor-pointer">
                <span>Importar backup (.json)</span>
                <input type="file" accept="application/json" onChange={handleImportarJson} className="hidden" />
              </label>
              <button
                type="button"
                onClick={() => {
                  resetToDefault();
                  setForm(DEFAULT_SITE_DATA);
                  setAvisoSalvo('Textos padrão da auditoria restaurados.');
                }}
                className="cursor-pointer px-4 py-2 text-[15px] font-semibold text-red-300 underline hover:text-red-200"
              >
                Restaurar padrão oficial
              </button>
            </div>

            {avisoSalvo && (
              <div className="mt-5 rounded-xl border border-emerald/45 bg-emerald/15 p-4 text-[16px] font-semibold text-emerald">
                {avisoSalvo}
              </div>
            )}
          </Spot>

          <div className="flex flex-wrap gap-3">
            {[
              ['contatos', '1. Contatos, Identificação e Avisos'],
              ['home', '2. Textos da Página Inicial'],
              ['prova', '3. Sócios, Vídeo e Depoimentos'],
              ['paginas', '4. Páginas Internas']
            ].map(([id, rotulo]) => (
              <button
                key={id}
                type="button"
                onClick={() => setAba(id as typeof aba)}
                className={`min-h-[48px] cursor-pointer rounded-full border px-5 py-2.5 font-heading text-[15px] font-bold transition ${
                  aba === id
                    ? 'border-gold bg-gold/20 text-gold'
                    : 'border-line bg-surface text-muted hover:border-gold/40 hover:text-ink'
                }`}
              >
                {rotulo}
              </button>
            ))}
          </div>

          {aba === 'contatos' && (
            <Spot className="p-7 sm:p-9 space-y-6">
              <h2 className="text-2xl font-bold text-ink">Contatos, Identificação Jurídica e Integrações</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="lbl">Razão social / Identificação jurídica (exibida em /privacidade)</label>
                  <input
                    type="text"
                    value={form.config.razaoSocialOuIdentificacao}
                    onChange={(e) =>
                      setForm({ ...form, config: { ...form.config, razaoSocialOuIdentificacao: e.target.value } })
                    }
                    className="field"
                  />
                </div>
                <div>
                  <label className="lbl">E-mail de privacidade / atendimento</label>
                  <input
                    type="email"
                    value={form.config.canalPrivacidadeEmail}
                    onChange={(e) =>
                      setForm({ ...form, config: { ...form.config, canalPrivacidadeEmail: e.target.value } })
                    }
                    className="field"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="lbl">Número do WhatsApp (com 55 + DDD, apenas números)</label>
                  <input
                    type="text"
                    value={form.config.whatsappNumero}
                    onChange={(e) => setForm({ ...form, config: { ...form.config, whatsappNumero: e.target.value } })}
                    className="field"
                  />
                </div>
                <div>
                  <label className="lbl">CTA Principal do site</label>
                  <input
                    type="text"
                    value={form.config.textoBotaoPrincipal}
                    onChange={(e) =>
                      setForm({ ...form, config: { ...form.config, textoBotaoPrincipal: e.target.value } })
                    }
                    className="field"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="lbl">Link da Agenda (Google Calendar ou Calendly — opcional)</label>
                  <input
                    type="url"
                    placeholder="https://calendar.google.com/..."
                    value={form.config.linkAgendaExterna}
                    onChange={(e) =>
                      setForm({ ...form, config: { ...form.config, linkAgendaExterna: e.target.value } })
                    }
                    className="field"
                  />
                </div>
                <div>
                  <label className="lbl">Chave Web3Forms para receber agendamentos por e-mail</label>
                  <input
                    type="text"
                    value={form.config.emailRecebimentoWeb3Forms}
                    onChange={(e) =>
                      setForm({ ...form, config: { ...form.config, emailRecebimentoWeb3Forms: e.target.value } })
                    }
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label className="lbl">Aviso institucional de escopo e riscos (rodapé e /privacidade)</label>
                <textarea
                  rows={3}
                  value={form.config.avisoRiscosFixo}
                  onChange={(e) => setForm({ ...form, config: { ...form.config, avisoRiscosFixo: e.target.value } })}
                  className="field"
                />
              </div>
            </Spot>
          )}

          {aba === 'home' && (
            <Spot className="p-7 sm:p-9 space-y-6">
              <h2 className="text-2xl font-bold text-ink">Textos Principais da Home</h2>
              <div>
                <label className="lbl">Headline do Hero</label>
                <input
                  type="text"
                  value={form.home.heroTitulo}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, heroTitulo: e.target.value } })}
                  className="field"
                />
              </div>
              <div>
                <label className="lbl">Subheadline do Hero</label>
                <textarea
                  rows={2}
                  value={form.home.heroSubtitulo}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, heroSubtitulo: e.target.value } })}
                  className="field"
                />
              </div>
              <div>
                <label className="lbl">Texto de apoio do Hero</label>
                <textarea
                  rows={2}
                  value={form.home.heroApoio}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, heroApoio: e.target.value } })}
                  className="field"
                />
              </div>
              <div>
                <label className="lbl">Ideia central da marca</label>
                <textarea
                  rows={2}
                  value={form.home.ideiaCentralMarca}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, ideiaCentralMarca: e.target.value } })}
                  className="field"
                />
              </div>
            </Spot>
          )}

          {aba === 'prova' && (
            <Spot className="p-7 sm:p-9 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-ink">Vídeo institucional (só aparece quando preenchido)</h2>
                <label className="lbl mt-3">Link do YouTube ou Vimeo (45 a 90s recomendados)</label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={form.home.videoEmbedUrl}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, videoEmbedUrl: e.target.value } })}
                  className="field"
                />
              </div>

              <div className="space-y-4 border-t border-line pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold text-ink">Sócios e Equipe</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        home: {
                          ...form.home,
                          socios: [
                            ...form.home.socios,
                            { nome: '', cargo: '', fotoUrl: '', resumo: '', formacaoOuRegistro: '' }
                          ]
                        }
                      })
                    }
                    className="btn btn-ghost !min-h-11 !px-5 !py-2 !text-sm"
                  >
                    + Adicionar sócio
                  </button>
                </div>

                {form.home.socios.map((s, idx) => (
                  <div key={idx} className="rounded-2xl border border-line bg-[#070B14]/75 p-5 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="lbl">Nome completo</label>
                        <input
                          type="text"
                          value={s.nome}
                          onChange={(e) => {
                            const next = [...form.home.socios];
                            next[idx] = { ...s, nome: e.target.value };
                            setForm({ ...form, home: { ...form.home, socios: next } });
                          }}
                          className="field"
                        />
                      </div>
                      <div>
                        <label className="lbl">Cargo e tempo de trajetória</label>
                        <input
                          type="text"
                          value={s.cargo}
                          onChange={(e) => {
                            const next = [...form.home.socios];
                            next[idx] = { ...s, cargo: e.target.value };
                            setForm({ ...form, home: { ...form.home, socios: next } });
                          }}
                          className="field"
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="lbl">URL da foto profissional</label>
                        <input
                          type="url"
                          placeholder="https://..."
                          value={s.fotoUrl}
                          onChange={(e) => {
                            const next = [...form.home.socios];
                            next[idx] = { ...s, fotoUrl: e.target.value };
                            setForm({ ...form, home: { ...form.home, socios: next } });
                          }}
                          className="field"
                        />
                      </div>
                      <div>
                        <label className="lbl">Formação / Certificações / Trajetória verificável</label>
                        <input
                          type="text"
                          value={s.formacaoOuRegistro || ''}
                          onChange={(e) => {
                            const next = [...form.home.socios];
                            next[idx] = { ...s, formacaoOuRegistro: e.target.value };
                            setForm({ ...form, home: { ...form.home, socios: next } });
                          }}
                          className="field"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="lbl">Biografia específica</label>
                      <textarea
                        rows={2}
                        value={s.resumo}
                        onChange={(e) => {
                          const next = [...form.home.socios];
                          next[idx] = { ...s, resumo: e.target.value };
                          setForm({ ...form, home: { ...form.home, socios: next } });
                        }}
                        className="field"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Spot>
          )}

          {aba === 'paginas' && (
            <Spot className="p-7 sm:p-9 space-y-6">
              <h2 className="text-2xl font-bold text-ink">Títulos e Subtítulos das Páginas Internas</h2>
              {Object.values(form.paginas).map((pg) => (
                <div key={pg.slug} className="rounded-2xl border border-line bg-[#070B14]/75 p-5 space-y-3">
                  <p className="eyebrow">
                    /{pg.slug} — {pg.tituloMenu}
                  </p>
                  <input
                    type="text"
                    value={pg.titulo}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        paginas: { ...form.paginas, [pg.slug]: { ...pg, titulo: e.target.value } }
                      })
                    }
                    className="field"
                  />
                  <textarea
                    rows={2}
                    value={pg.subtitulo}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        paginas: { ...form.paginas, [pg.slug]: { ...pg, subtitulo: e.target.value } }
                      })
                    }
                    className="field"
                  />
                </div>
              ))}
            </Spot>
          )}
        </div>
      </Section>
    </div>
  );
}
