'use client';
import Link from 'next/link';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { DEFAULT_SITE_DATA, type SiteData } from '@/lib/defaultData';
import { buildWhatsAppHref, useSiteData } from './SiteDataProvider';
import { Ambient, Faq, FeatureCard, PageHero, ProcessLine, Section, SectionHead } from './blocks';
import { CustomSelect, Magnetic, ParallaxImage, Reveal, Spot, WhatsAppIcon } from './ui';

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

/** Modelo rico e animado no padrão F4 Partners para todas as páginas explicativas e institucionais */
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
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            <WhatsAppIcon />
            <span>{cfg.textoBotaoWhatsapp}</span>
          </a>
        </Magnetic>
        <Magnetic>
          <Link href="/agendar" className="btn btn-ghost">
            <span>Escolher horário na agenda</span>
            <span aria-hidden>→</span>
          </Link>
        </Magnetic>
      </PageHero>

      {/* Pilares e Pontos Principais */}
      <Section>
        <SectionHead
          eyebrow="Clareza em cada detalhe"
          title="O que torna este caminho mais seguro de entender"
          gold="seguro"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pg.pontosPrincipais.map(([titulo, texto], idx) => (
            <FeatureCard key={idx} title={titulo} text={texto} i={idx} tag={`0${idx + 1}`} />
          ))}
        </div>
      </Section>

      {/* Se for a página Sobre nós, exibe os sócios e imagem parallax */}
      {slug === 'sobre' && (
        <Section className="bg-[#0A101D] rounded-[28px] mx-2 border border-line">
          <SectionHead
            eyebrow="Liderança e vivência real"
            title="Sócios e trajetória de 20 anos"
            gold="20"
            sub="Atendimento direto por quem construiu carreira acompanhando famílias brasileiras com seriedade e respeito às normas."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {data.home.socios.map((s, idx) => (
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
        </Section>
      )}

      {/* Como funciona na prática + Imagem Parallax */}
      {pg.comoAjudamos.length > 0 && (
        <Section>
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ParallaxImage id={pg.imagemId} alt={pg.tituloMenu} aspect="aspect-[4/4]" open />
            </div>
            <div className="lg:col-span-7">
              <SectionHead
                eyebrow="Passo a passo"
                title="Como caminhamos com você"
                gold="você"
                sub="Tudo explicado em português claro, respeitando seu tempo e sua autonomia."
              />
              <ProcessLine steps={pg.comoAjudamos} />
            </div>
          </div>
        </Section>
      )}

      {/* Quadro de Riscos e Cuidados Obrigatórios */}
      {pg.riscosECuidados.length > 0 && (
        <Section className="!py-8">
          <Reveal>
            <div className="rounded-[28px] border border-gold/40 bg-[#0D1526] p-8 sm:p-11">
              <p className="eyebrow mb-3">Transparência e atenção aos riscos</p>
              <h2 className="text-[clamp(1.6rem,3vw,2.35rem)] font-bold text-ink">
                Pontos essenciais antes de tomar qualquer decisão
              </h2>
              <ul className="mt-6 space-y-4 text-[18px] leading-relaxed text-ink/90">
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

      {/* Perguntas Frequentes com Acordeão Animado */}
      {pg.perguntas.length > 0 && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead
                eyebrow="Dúvidas frequentes"
                title="Perguntas respondidas sem letras miúdas"
                gold="clareza"
              />
            </div>
            <div className="lg:col-span-8">
              <Faq items={pg.perguntas} />
            </div>
          </div>
        </Section>
      )}

      {/* Chamada Final com Borda Animada */}
      <Section className="!pt-4">
        <Reveal>
          <div className="border-beam grain relative overflow-hidden rounded-[28px] border border-line bg-surface p-10 text-center md:p-16">
            <Ambient intense />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-[clamp(1.85rem,3.8vw,3.1rem)] leading-[1.1]">
                Prefere tirar suas dúvidas conversando ao vivo?
              </h2>
              <p className="mx-auto mb-8 mt-4 max-w-xl text-[18px] text-muted">
                Nossa conversa inicial de 20 minutos é gratuita, sem pressão e focada em esclarecer o seu cenário. A decisão é sempre sua.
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
                    <span>Agendar horário pela agenda</span>
                  </Link>
                </Magnetic>
              </div>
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

/** Página /agendar — WhatsApp + Agenda Integrada + Formulário Mínimo (sem dados financeiros) + Protocolo */
export function AgendarView() {
  const { data } = useSiteData();
  const cfg = data.config;
  const waHref = buildWhatsAppHref(cfg.whatsappNumero, cfg.whatsappMensagem);

  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [melhorHorario, setMelhorHorario] = useState<string>(OPCOES_HORARIO[0]);
  const [aceiteLgpd, setAceiteLgpd] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [protocolo, setProtocolo] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro('');
    if (!nome.trim() || !whatsapp.trim() || !email.trim()) {
      setErro('Por favor, preencha seu nome, WhatsApp e e-mail para enviarmos a confirmação.');
      return;
    }
    if (!aceiteLgpd) {
      setErro('Para concluir, marque a caixinha concordando com a Política de Privacidade (LGPD).');
      return;
    }

    setEnviando(true);
    const codigo = `F4-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      const chaveWeb3 = cfg.emailRecebimentoWeb3Forms?.trim();
      if (chaveWeb3) {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: chaveWeb3,
            subject: `[F4 Partners] Agendamento (${codigo}) — ${nome}`,
            from_name: 'Site F4 Partners',
            protocolo: codigo,
            nome,
            whatsapp,
            email,
            melhor_horario: melhorHorario,
            consentimento_lgpd: 'Aceito na página /agendar'
          })
        });
      }
      setProtocolo(codigo);
    } catch {
      setProtocolo(codigo);
    } finally {
      setEnviando(false);
    }
  }

  const waComProtocolo = buildWhatsAppHref(
    cfg.whatsappNumero,
    `Olá! Solicitei o agendamento da conversa de 20 minutos pelo site.\nProtocolo: ${protocolo}\nNome: ${nome}\nMelhor período: ${melhorHorario}`
  );

  return (
    <div>
      <PageHero
        eyebrow="ATENDIMENTO DIRETO E SEM COMPROMISSO"
        title="Agendar conversa gratuita de 20 minutos"
        gold="gratuita"
        sub="Escolha entre chamar agora pelo WhatsApp ou reservar um período na nossa agenda para conversarmos por vídeo (Google Meet) com confirmação e protocolo."
      >
        <Magnetic>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            <WhatsAppIcon />
            <span>{cfg.textoBotaoWhatsapp}</span>
          </a>
        </Magnetic>
      </PageHero>

      <Section>
        <div className="space-y-12">
          {/* Agenda externa (Google Calendar / Calendly) quando configurada no painel /editar */}
          {cfg.linkAgendaExterna?.trim() && (
            <Spot className="p-7 sm:p-9">
              <span className="eyebrow">Agenda automática</span>
              <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                Escolha o dia e horário direto no calendário
              </h2>
              <p className="mt-2 text-[17px] text-muted">
                O horário escolhido é travado imediatamente, gerando sala do Google Meet e confirmação no seu e-mail.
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
            {/* Coluna explicativa */}
            <div className="lg:col-span-5 space-y-6">
              <Spot className="p-7 sm:p-8">
                <span className="eyebrow">Como será nossa conversa</span>
                <h2 className="mt-2 text-2xl font-bold text-ink">20 minutos tranquilos para ouvir você</h2>
                <ul className="mt-5 space-y-4 text-[17px] leading-relaxed text-muted">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                    <span>Sem custo e sem pressão para contratar qualquer serviço.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                    <span>
                      <strong className="text-ink">Privacidade respeitada:</strong> não pedimos valores de patrimônio nem dados financeiros neste formulário.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" />
                    <span>Você recebe número de protocolo na hora e link da reunião por e-mail.</span>
                  </li>
                </ul>
                <div className="mt-7 border-t border-line pt-6">
                  <p className="mb-4 text-[16px] text-muted">Prefere resolver direto pelo celular?</p>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full">
                    <WhatsAppIcon />
                    <span>{cfg.textoBotaoWhatsapp}</span>
                  </a>
                </div>
              </Spot>
            </div>

            {/* Coluna do formulário mínimo */}
            <div className="lg:col-span-7">
              <div className="glass rounded-3xl p-7 sm:p-10">
                <span className="eyebrow">Solicitar horário por e-mail</span>
                <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                  Informe apenas seus dados básicos de contato
                </h2>

                {protocolo ? (
                  <div className="mt-8 rounded-2xl border border-emerald/45 bg-emerald/10 p-7">
                    <p className="font-heading text-xs font-bold uppercase tracking-widest text-emerald">
                      Solicitação confirmada
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-ink">
                      Protocolo gerado: <span className="text-gold">{protocolo}</span>
                    </h3>
                    <p className="mt-3 text-[18px] leading-relaxed text-ink/90">
                      Obrigado, <strong>{nome}</strong>! Registramos sua preferência pelo período da{' '}
                      <strong>{melhorHorario}</strong> e enviaremos o convite com link do Google Meet para{' '}
                      <strong>{email}</strong>.
                    </p>
                    <div className="mt-7 flex flex-wrap gap-4">
                      <a href={waComProtocolo} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                        <WhatsAppIcon />
                        <span>Confirmar protocolo no WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setProtocolo('');
                          setNome('');
                          setWhatsapp('');
                          setEmail('');
                          setAceiteLgpd(false);
                        }}
                        className="btn btn-ghost"
                      >
                        Novo agendamento
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                    <div>
                      <label htmlFor="ag-nome" className="lbl">
                        Nome completo *
                      </label>
                      <input
                        id="ag-nome"
                        type="text"
                        required
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Seu nome completo"
                        className="field"
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ag-wa" className="lbl">
                          WhatsApp com DDD *
                        </label>
                        <input
                          id="ag-wa"
                          type="tel"
                          required
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder="(11) 99999-9999"
                          className="field"
                        />
                      </div>
                      <div>
                        <label htmlFor="ag-email" className="lbl">
                          E-mail *
                        </label>
                        <input
                          id="ag-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="voce@exemplo.com.br"
                          className="field"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ag-horario" className="lbl">
                        Melhor horário para conversarmos *
                      </label>
                      <CustomSelect
                        id="ag-horario"
                        value={melhorHorario}
                        onChange={setMelhorHorario}
                        options={OPCOES_HORARIO}
                      />
                    </div>

                    <div className="rounded-2xl border border-line bg-[#070B14]/70 p-4">
                      <label className="flex cursor-pointer items-start gap-3.5 text-[16px] leading-relaxed text-muted">
                        <input
                          type="checkbox"
                          checked={aceiteLgpd}
                          onChange={(e) => setAceiteLgpd(e.target.checked)}
                          className="check-f4 mt-1"
                        />
                        <span>
                          Concordo com o uso dos meus dados de contato exclusivamente para o agendamento desta conversa inicial, nos termos da{' '}
                          <Link href="/privacidade" className="font-semibold text-gold underline">
                            Política de Privacidade (LGPD)
                          </Link>
                          .
                        </span>
                      </label>
                    </div>

                    {erro && (
                      <div
                        role="alert"
                        className="rounded-xl border border-red-400/40 bg-red-950/50 p-4 text-[16px] text-red-200"
                      >
                        {erro}
                      </div>
                    )}

                    <button type="submit" disabled={enviando} className="btn btn-gold w-full sm:w-auto">
                      <span>{enviando ? 'Gerando protocolo...' : 'Solicitar agendamento (20 min, sem custo)'}</span>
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

/** Página /privacidade — Política de Privacidade (LGPD), Termos e Aviso de Riscos */
export function PrivacidadeView() {
  const { data } = useSiteData();
  return (
    <div>
      <PageHero
        eyebrow="TRANSPARÊNCIA JURÍDICA E LGPD"
        title="Política de Privacidade, Termos de Uso e Aviso de Riscos"
        gold="Privacidade,"
        sub="Compromisso com a proteção dos seus dados pessoais (Lei nº 13.709/2018) e clareza absoluta sobre o caráter educacional da F4 Partners."
      />

      <Section>
        <div className="mx-auto max-w-4xl space-y-8">
          <Spot className="p-8 sm:p-10 space-y-4">
            <span className="eyebrow">01 · Aviso de riscos</span>
            <h2 className="text-2xl font-bold text-ink">Caráter Educacional e Riscos de Mercado</h2>
            <p className="text-[18px] leading-relaxed text-ink/95">{data.config.avisoRiscosFixo}</p>
            <p className="text-[17px] leading-relaxed text-muted">
              Todo o conteúdo disponibilizado neste site tem finalidade estritamente educativa e informativa. Nenhuma informação aqui publicada constitui oferta, promessa de retorno ou recomendação individualizada de valores mobiliários, câmbio ou ativos digitais. Toda conta aberta pelo cliente permanece sob sua exclusiva titularidade e responsabilidade.
            </p>
          </Spot>

          <Spot className="p-8 sm:p-10 space-y-4">
            <span className="eyebrow">02 · Lei Geral de Proteção de Dados</span>
            <h2 className="text-2xl font-bold text-ink">Política de Privacidade (LGPD)</h2>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Coleta mínima:</strong> Coletamos em nosso formulário de agendamento unicamente nome, telefone com WhatsApp, e-mail e período preferido de contato. Não solicitamos nem armazenamos dados patrimoniais, valores financeiros, números de contas ou senhas neste site.
            </p>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Finalidade e segurança:</strong> Seus dados de contato são utilizados exclusivamente para agendar a conversa solicitada por você. Não comercializamos nem cedemos seus dados a terceiros.
            </p>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Cookies e Google Analytics:</strong> Utilizamos armazenamento técnico essencial para registrar sua escolha de privacidade. Métricas anônimas de navegação (Google Analytics) só são carregadas mediante seu clique expresso em &ldquo;Aceitar cookies&rdquo;.
            </p>
            <p className="text-[17px] leading-relaxed text-muted">
              <strong className="text-ink">Direitos do titular (Art. 18 da LGPD):</strong> Você pode solicitar acesso, retificação ou exclusão definitiva do seu contato a qualquer momento pelos nossos canais oficiais de atendimento.
            </p>
          </Spot>

          <Spot className="p-8 sm:p-10 space-y-4">
            <span className="eyebrow">03 · Condições gerais</span>
            <h2 className="text-2xl font-bold text-ink">Termos de Uso</h2>
            <p className="text-[17px] leading-relaxed text-muted">
              Ao utilizar este site, o visitante declara ciência da natureza educativa das informações. Atalhos externos, como o link para a Área do Cliente (Global Link Capital), conduzem a plataformas independentes regidas por políticas e termos próprios.
            </p>
          </Spot>
        </div>
      </Section>
    </div>
  );
}

/** Painel /editar — Edição visual sem código no padrão escuro/dourado F4 + Cópia de segurança automática (.json) */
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
    setAvisoSalvo('Alterações salvas com sucesso! Uma cópia de segurança automática também foi guardada.');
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
          setAvisoSalvo('Arquivo de cópia de segurança (.json) carregado e aplicado!');
        }
      } catch {
        setAvisoSalvo('Arquivo inválido. Escolha um arquivo .json baixado neste painel.');
      }
    };
    reader.readAsText(file);
  }

  return (
    <div>
      <PageHero
        eyebrow="PAINEL DE GESTÃO SEM CÓDIGO"
        title="Editar textos, contatos, fotos e vídeo"
        gold="Editar"
        sub="Altere qualquer informação abaixo, salve para testar na hora e baixe sua cópia de segurança (.json) com um clique."
      />

      <Section className="!pt-8">
        <div className="space-y-8">
          <Spot className="p-7 sm:p-8">
            <div className="flex flex-wrap items-center gap-3.5">
              <button type="button" onClick={salvarTudo} className="btn btn-gold">
                Salvar alterações agora
              </button>
              <button type="button" onClick={downloadBackupJson} className="btn btn-ghost">
                Baixar cópia de segurança (.json)
              </button>
              <label className="btn btn-ghost cursor-pointer">
                <span>Restaurar arquivo (.json)</span>
                <input type="file" accept="application/json" onChange={handleImportarJson} className="hidden" />
              </label>
              <button
                type="button"
                onClick={() => {
                  resetToDefault();
                  setForm(DEFAULT_SITE_DATA);
                  setAvisoSalvo('Textos originais restaurados.');
                }}
                className="cursor-pointer px-4 py-2 text-[15px] font-semibold text-red-300 underline hover:text-red-200"
              >
                Restaurar textos originais
              </button>
            </div>

            {avisoSalvo && (
              <div className="mt-5 rounded-xl border border-emerald/45 bg-emerald/15 p-4 text-[16px] font-semibold text-emerald">
                {avisoSalvo}
              </div>
            )}
          </Spot>

          {/* Abas do painel */}
          <div className="flex flex-wrap gap-3">
            {[
              ['contatos', '1. WhatsApp, Agenda e Avisos'],
              ['home', '2. Textos da Página Inicial'],
              ['prova', '3. Sócios, Vídeo, Prêmio e Depoimentos'],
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

          {/* ABA 1: CONTATOS */}
          {aba === 'contatos' && (
            <Spot className="p-7 sm:p-9 space-y-6">
              <h2 className="text-2xl font-bold text-ink">Contatos, Agenda, Analytics e Aviso Jurídico</h2>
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
                  <label className="lbl">Texto do botão principal</label>
                  <input
                    type="text"
                    value={form.config.textoBotaoWhatsapp}
                    onChange={(e) =>
                      setForm({ ...form, config: { ...form.config, textoBotaoWhatsapp: e.target.value } })
                    }
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label className="lbl">Mensagem pré-preenchida no WhatsApp</label>
                <textarea
                  rows={2}
                  value={form.config.whatsappMensagem}
                  onChange={(e) => setForm({ ...form, config: { ...form.config, whatsappMensagem: e.target.value } })}
                  className="field"
                />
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
                  <label className="lbl">Link da Área do Cliente (Menu e Rodapé)</label>
                  <input
                    type="url"
                    value={form.config.linkAreaCliente}
                    onChange={(e) => setForm({ ...form, config: { ...form.config, linkAreaCliente: e.target.value } })}
                    className="field"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="lbl">Código Google Analytics (ex.: G-XXXXXXXXXX)</label>
                  <input
                    type="text"
                    value={form.config.googleAnalyticsId}
                    onChange={(e) =>
                      setForm({ ...form, config: { ...form.config, googleAnalyticsId: e.target.value } })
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
                <label className="lbl">Aviso fixo de riscos (primeira dobra e rodapé)</label>
                <textarea
                  rows={3}
                  value={form.config.avisoRiscosFixo}
                  onChange={(e) => setForm({ ...form, config: { ...form.config, avisoRiscosFixo: e.target.value } })}
                  className="field"
                />
              </div>
            </Spot>
          )}

          {/* ABA 2: HOME */}
          {aba === 'home' && (
            <Spot className="p-7 sm:p-9 space-y-6">
              <h2 className="text-2xl font-bold text-ink">Textos dos 6 Blocos da Página Inicial</h2>

              <div>
                <label className="lbl">Bloco 1 (Problema) — Pergunta em destaque</label>
                <input
                  type="text"
                  value={form.home.bloco1ProblemaTitulo}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, bloco1ProblemaTitulo: e.target.value } })}
                  className="field"
                />
              </div>
              <div>
                <label className="lbl">Bloco 1 (Problema) — Texto de apoio</label>
                <textarea
                  rows={2}
                  value={form.home.bloco1ProblemaTexto}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, bloco1ProblemaTexto: e.target.value } })}
                  className="field"
                />
              </div>

              <div>
                <label className="lbl">Bloco 2 (Destaque Principal) — Título principal</label>
                <input
                  type="text"
                  value={form.home.heroTitulo}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, heroTitulo: e.target.value } })}
                  className="field"
                />
              </div>
              <div>
                <label className="lbl">Bloco 2 (Destaque Principal) — Subtítulo</label>
                <textarea
                  rows={2}
                  value={form.home.heroSubtitulo}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, heroSubtitulo: e.target.value } })}
                  className="field"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                <div>
                  <label className="lbl">Passo 1</label>
                  <input
                    type="text"
                    value={form.home.passo1Titulo}
                    onChange={(e) => setForm({ ...form, home: { ...form.home, passo1Titulo: e.target.value } })}
                    className="field"
                  />
                  <textarea
                    rows={3}
                    value={form.home.passo1Texto}
                    onChange={(e) => setForm({ ...form, home: { ...form.home, passo1Texto: e.target.value } })}
                    className="field mt-2"
                  />
                </div>
                <div>
                  <label className="lbl">Passo 2</label>
                  <input
                    type="text"
                    value={form.home.passo2Titulo}
                    onChange={(e) => setForm({ ...form, home: { ...form.home, passo2Titulo: e.target.value } })}
                    className="field"
                  />
                  <textarea
                    rows={3}
                    value={form.home.passo2Texto}
                    onChange={(e) => setForm({ ...form, home: { ...form.home, passo2Texto: e.target.value } })}
                    className="field mt-2"
                  />
                </div>
                <div>
                  <label className="lbl">Passo 3</label>
                  <input
                    type="text"
                    value={form.home.passo3Titulo}
                    onChange={(e) => setForm({ ...form, home: { ...form.home, passo3Titulo: e.target.value } })}
                    className="field"
                  />
                  <textarea
                    rows={3}
                    value={form.home.passo3Texto}
                    onChange={(e) => setForm({ ...form, home: { ...form.home, passo3Texto: e.target.value } })}
                    className="field mt-2"
                  />
                </div>
              </div>
            </Spot>
          )}

          {/* ABA 3: PROVA */}
          {aba === 'prova' && (
            <Spot className="p-7 sm:p-9 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-ink">Vídeo curto falando para a câmera</h2>
                <label className="lbl mt-3">Link do vídeo no YouTube ou Vimeo</label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={form.home.videoEmbedUrl}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, videoEmbedUrl: e.target.value } })}
                  className="field"
                />
              </div>

              <div className="space-y-4 border-t border-line pt-6">
                <h2 className="text-2xl font-bold text-ink">Sócios e Fotos</h2>
                {form.home.socios.map((s, idx) => (
                  <div key={idx} className="rounded-2xl border border-line bg-[#070B14]/75 p-5 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="lbl">Nome</label>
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
                        <label className="lbl">Cargo / Tempo de experiência</label>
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
                    <div>
                      <label className="lbl">Endereço da foto do sócio (URL)</label>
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
                      <label className="lbl">Resumo da trajetória</label>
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

              <div className="space-y-4 border-t border-line pt-6">
                <h2 className="text-2xl font-bold text-ink">Prêmio Exness Connect &apos;26 (só com comprovante)</h2>
                <label className="flex cursor-pointer items-center gap-3 text-[17px] text-ink">
                  <input
                    type="checkbox"
                    checked={form.home.exibirPremioExness}
                    onChange={(e) => setForm({ ...form, home: { ...form.home, exibirPremioExness: e.target.checked } })}
                    className="check-f4"
                  />
                  <span>Ativar exibição na página inicial (exige imagem do comprovante preenchida abaixo)</span>
                </label>
                <input
                  type="url"
                  placeholder="Endereço da foto do comprovante (https://...)"
                  value={form.home.premioExnessComprovanteUrl}
                  onChange={(e) =>
                    setForm({ ...form, home: { ...form.home, premioExnessComprovanteUrl: e.target.value } })
                  }
                  className="field"
                />
              </div>

              <div className="space-y-4 border-t border-line pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold text-ink">Depoimentos Autorizados por Escrito</h2>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        home: {
                          ...form.home,
                          depoimentos: [
                            ...form.home.depoimentos,
                            { nome: '', cidadeOuPerfil: '', texto: '', autorizadoPorEscrito: false }
                          ]
                        }
                      })
                    }
                    className="btn btn-ghost !min-h-11 !px-5 !py-2 !text-sm"
                  >
                    + Adicionar depoimento
                  </button>
                </div>

                {form.home.depoimentos.map((dep, idx) => (
                  <div key={idx} className="rounded-2xl border border-line bg-[#070B14]/75 p-5 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Nome ou iniciais do cliente"
                        value={dep.nome}
                        onChange={(e) => {
                          const next = [...form.home.depoimentos];
                          next[idx] = { ...dep, nome: e.target.value };
                          setForm({ ...form, home: { ...form.home, depoimentos: next } });
                        }}
                        className="field"
                      />
                      <input
                        type="text"
                        placeholder="Perfil / Cidade (ex.: Empresário, 62 anos)"
                        value={dep.cidadeOuPerfil}
                        onChange={(e) => {
                          const next = [...form.home.depoimentos];
                          next[idx] = { ...dep, cidadeOuPerfil: e.target.value };
                          setForm({ ...form, home: { ...form.home, depoimentos: next } });
                        }}
                        className="field"
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Texto do depoimento"
                      value={dep.texto}
                      onChange={(e) => {
                        const next = [...form.home.depoimentos];
                        next[idx] = { ...dep, texto: e.target.value };
                        setForm({ ...form, home: { ...form.home, depoimentos: next } });
                      }}
                      className="field"
                    />
                    <label className="flex cursor-pointer items-center gap-3 text-[16px] font-semibold text-emerald">
                      <input
                        type="checkbox"
                        checked={dep.autorizadoPorEscrito}
                        onChange={(e) => {
                          const next = [...form.home.depoimentos];
                          next[idx] = { ...dep, autorizadoPorEscrito: e.target.checked };
                          setForm({ ...form, home: { ...form.home, depoimentos: next } });
                        }}
                        className="check-f4"
                      />
                      <span>Confirmo que possuo autorização assinada por escrito deste cliente</span>
                    </label>
                  </div>
                ))}
              </div>
            </Spot>
          )}

          {/* ABA 4: PÁGINAS INTERNAS */}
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
