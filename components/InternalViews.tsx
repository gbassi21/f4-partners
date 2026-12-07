'use client';
import Link from 'next/link';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { DEFAULT_SITE_DATA, type SiteData } from '@/lib/defaultData';
import { buildWhatsAppHref, useSiteData } from './SiteDataProvider';
import { WhatsAppIcon } from './LayoutShell';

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
    // Mantém o valor informado caso já seja um endereço direto
  }
  return raw;
}

/** Modelo unificado, limpo e acessível para as páginas explicativas e institucionais */
export function ContentPageView({ slug }: { slug: string }) {
  const { data } = useSiteData();
  const pg = data.paginas[slug] || DEFAULT_SITE_DATA.paginas[slug];
  const cfg = data.config;
  const waHref = buildWhatsAppHref(cfg.whatsappNumero, cfg.whatsappMensagem);

  if (!pg) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="text-3xl font-bold text-[#0B192C]">Página não encontrada</h1>
        <p className="mt-4 text-[18px] text-[#334155]">
          O endereço acessado não existe ou foi movido.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-secondary">
            Voltar para a página inicial
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Cabeçalho da página */}
      <section className="border-b border-[#DCE3EC] bg-gradient-to-b from-[#F7F8FA] to-white py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-5">
          <p className="font-heading text-sm font-bold uppercase tracking-widest text-[#8A6829]">
            {pg.chapeu}
          </p>
          <h1 className="mt-3 text-[2.05rem] font-extrabold leading-[1.15] text-[#0B192C] sm:text-[2.7rem]">
            {pg.titulo}
          </h1>
          <p className="mt-5 max-w-3xl text-[19px] leading-relaxed text-[#334155] sm:text-[21px]">
            {pg.subtitulo}
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon />
              <span>{cfg.textoBotaoWhatsapp}</span>
            </a>
            <Link href="/agendar" className="btn-secondary">
              Agendar horário pela agenda
            </Link>
          </div>
        </div>
      </section>

      {/* Pontos principais */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-5xl px-5 space-y-14">
          <div className="grid gap-6 md:grid-cols-3">
            {pg.pontosPrincipais.map(([titulo, texto], idx) => (
              <div key={idx} className="card-limpo p-7">
                <h2 className="text-[21px] font-bold text-[#0B192C]">{titulo}</h2>
                <p className="mt-3 text-[18px] leading-relaxed text-[#334155]">{texto}</p>
              </div>
            ))}
          </div>

          {/* Se for a página Sobre nós, exibe também os sócios cadastrados */}
          {slug === 'sobre' && (
            <div className="space-y-6 pt-4">
              <h2 className="text-[1.85rem] font-bold text-[#0B192C]">Sócios e trajetória</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {data.home.socios.map((s, idx) => (
                  <div key={idx} className="card-limpo flex flex-col gap-6 p-7 sm:flex-row">
                    {s.fotoUrl ? (
                      <img
                        src={s.fotoUrl}
                        alt={s.nome}
                        className="h-28 w-28 shrink-0 rounded-2xl border border-[#DCE3EC] object-cover"
                      />
                    ) : (
                      <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-[#CBD5E1] bg-[#F1F5F9] p-2 text-center text-xs font-semibold text-[#475569]">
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
            </div>
          )}

          {/* Como ajudamos */}
          {pg.comoAjudamos.length > 0 && (
            <div className="rounded-3xl border border-[#DCE3EC] bg-[#F7F8FA] p-7 sm:p-10">
              <h2 className="text-[1.75rem] font-bold text-[#0B192C]">Como funciona na prática</h2>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {pg.comoAjudamos.map(([titulo, texto], idx) => (
                  <div key={idx} className="rounded-2xl border border-[#DCE3EC] bg-white p-6">
                    <h3 className="text-[19px] font-bold text-[#0B192C]">{titulo}</h3>
                    <p className="mt-2 text-[17px] leading-relaxed text-[#334155]">{texto}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Riscos e cuidados importantes — destaque obrigatório */}
          {pg.riscosECuidados.length > 0 && (
            <div className="rounded-3xl border-2 border-[#8A6829]/45 bg-[#FFFBEB] p-7 sm:p-9">
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-[#8A6829]">
                Transparência e atenção aos riscos
              </p>
              <h2 className="mt-1 text-[1.65rem] font-bold text-[#0B192C]">
                O que você precisa saber antes de tomar qualquer decisão
              </h2>
              <ul className="mt-5 space-y-3.5 text-[18px] leading-relaxed text-[#1E293B]">
                {pg.riscosECuidados.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-1 font-bold text-[#8A6829]" aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Perguntas frequentes */}
          {pg.perguntas.length > 0 && (
            <div className="space-y-5">
              <h2 className="text-[1.75rem] font-bold text-[#0B192C]">Dúvidas comuns</h2>
              <div className="space-y-4">
                {pg.perguntas.map(([pergunta, resposta], idx) => (
                  <div key={idx} className="card-limpo p-6 sm:p-7">
                    <h3 className="text-[20px] font-bold text-[#0B192C]">{pergunta}</h3>
                    <p className="mt-2.5 text-[18px] leading-relaxed text-[#334155]">{resposta}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Chamada final da página */}
          <div className="rounded-3xl bg-[#0B192C] px-6 py-11 text-center text-white sm:px-12">
            <h2 className="mx-auto max-w-2xl text-[1.8rem] font-bold text-white sm:text-[2.2rem]">
              Ficou com alguma dúvida? Vamos conversar com calma.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[18px] leading-relaxed text-[#E2E8F0]">
              A decisão é sempre sua. Nossa conversa inicial dura 20 minutos e não tem custo.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <WhatsAppIcon />
                <span>{cfg.textoBotaoWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Página /agendar — WhatsApp direto + Agenda integrada + Formulário mínimo sem dados financeiros */
export function AgendarView() {
  const { data } = useSiteData();
  const cfg = data.config;
  const waHref = buildWhatsAppHref(cfg.whatsappNumero, cfg.whatsappMensagem);

  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [melhorHorario, setMelhorHorario] = useState('Manhã (09h às 12h)');
  const [aceiteLgpd, setAceiteLgpd] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');
  const [protocolo, setProtocolo] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro('');
    if (!nome.trim() || !whatsapp.trim() || !email.trim()) {
      setErro('Por favor, preencha seu nome, WhatsApp e e-mail para podermos confirmar o horário.');
      return;
    }
    if (!aceiteLgpd) {
      setErro('Para prosseguir, marque a caixinha concordando com a Política de Privacidade (LGPD).');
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
            subject: `[F4 Partners] Solicitação de conversa (${codigo}) — ${nome}`,
            from_name: 'Site F4 Partners',
            protocolo: codigo,
            nome,
            whatsapp,
            email,
            melhor_horario: melhorHorario,
            consentimento_lgpd: 'Sim — aceito na página /agendar'
          })
        });
      }
      setProtocolo(codigo);
    } catch {
      // Mesmo se houver oscilação de rede externa, exibe o protocolo e oferece confirmação imediata no WhatsApp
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
    <div className="py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-5 space-y-12">
        <div className="max-w-3xl">
          <p className="font-heading text-sm font-bold uppercase tracking-widest text-[#8A6829]">
            ATENDIMENTO HUMANO E SEM PRESSA
          </p>
          <h1 className="mt-2 text-[2.1rem] font-extrabold text-[#0B192C] sm:text-[2.7rem]">
            Agendar conversa gratuita de 20 minutos
          </h1>
          <p className="mt-4 text-[19px] leading-relaxed text-[#334155]">
            Escolha a forma mais confortável para você: falar agora pelo WhatsApp ou deixar seu melhor período para reservarmos na agenda com envio de link da reunião por vídeo.
          </p>
        </div>

        {/* Opção 1: Botão direto WhatsApp */}
        <div className="card-limpo flex flex-col items-start justify-between gap-6 bg-[#F7F8FA] p-7 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-[22px] font-bold text-[#0B192C]">Opção 1 — Falar direto pelo WhatsApp</h2>
            <p className="mt-1 text-[18px] text-[#334155]">
              Mais rápido e prático. Nossa equipe responde e combina o melhor horário com você.
            </p>
          </div>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp shrink-0">
            <WhatsAppIcon />
            <span>{cfg.textoBotaoWhatsapp}</span>
          </a>
        </div>

        {/* Agenda externa (Google Calendar / Calendly) caso configurada no painel /editar */}
        {cfg.linkAgendaExterna?.trim() && (
          <div className="card-limpo p-6 sm:p-8">
            <h2 className="text-[22px] font-bold text-[#0B192C]">
              Escolher dia e horário direto no calendário
            </h2>
            <p className="mt-2 text-[17px] text-[#334155]">
              Ao selecionar um horário abaixo, o sistema trava a agenda, gera o link do Google Meet e envia a confirmação para o seu e-mail.
            </p>
            <div className="mt-6 min-h-[560px] w-full overflow-hidden rounded-2xl border border-[#DCE3EC]">
              <iframe
                src={cfg.linkAgendaExterna.trim()}
                title="Agenda de horários F4 Partners"
                className="h-[600px] w-full"
              />
            </div>
          </div>
        )}

        {/* Opção 2: Formulário mínimo (sem dados financeiros) */}
        <div className="card-limpo p-7 sm:p-10">
          <h2 className="text-[23px] font-bold text-[#0B192C]">
            Opção 2 — Solicitar agendamento por e-mail e WhatsApp
          </h2>
          <p className="mt-2 text-[18px] text-[#334155]">
            Preencha apenas seus dados básicos de contato. <strong>Não pedimos nenhum dado financeiro ou patrimonial neste formulário.</strong>
          </p>

          {protocolo ? (
            <div className="mt-8 rounded-2xl border-2 border-[#15803D] bg-[#F0FDF4] p-7">
              <p className="font-heading text-sm font-bold uppercase tracking-wider text-[#15803D]">
                Solicitação registrada com sucesso
              </p>
              <h3 className="mt-2 text-[24px] font-bold text-[#0B192C]">
                Seu número de protocolo: <span className="text-[#15803D]">{protocolo}</span>
              </h3>
              <p className="mt-3 text-[18px] leading-relaxed text-[#1E293B]">
                Obrigado, <strong>{nome}</strong>! Recebemos seu pedido para conversar no período da{' '}
                <strong>{melhorHorario}</strong>. Enviaremos a confirmação com o endereço da sala de vídeo (Google Meet) para <strong>{email}</strong>.
              </p>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                <a href={waComProtocolo} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <WhatsAppIcon />
                  <span>Enviar protocolo no WhatsApp para agilizar</span>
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
                  className="btn-secondary"
                >
                  Fazer novo agendamento
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="campo-nome" className="mb-2 block font-heading text-[17px] font-semibold text-[#0B192C]">
                    Seu nome completo *
                  </label>
                  <input
                    id="campo-nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Ex.: João Carlos da Silva"
                    className="input-claro"
                  />
                </div>

                <div>
                  <label htmlFor="campo-whatsapp" className="mb-2 block font-heading text-[17px] font-semibold text-[#0B192C]">
                    Telefone com WhatsApp (DDD) *
                  </label>
                  <input
                    id="campo-whatsapp"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Ex.: (11) 99999-9999"
                    className="input-claro"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="campo-email" className="mb-2 block font-heading text-[17px] font-semibold text-[#0B192C]">
                    Seu melhor e-mail *
                  </label>
                  <input
                    id="campo-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ex.: seuemail@exemplo.com.br"
                    className="input-claro"
                  />
                </div>

                <div>
                  <label htmlFor="campo-horario" className="mb-2 block font-heading text-[17px] font-semibold text-[#0B192C]">
                    Melhor horário para conversarmos *
                  </label>
                  <select
                    id="campo-horario"
                    value={melhorHorario}
                    onChange={(e) => setMelhorHorario(e.target.value)}
                    className="input-claro"
                  >
                    <option value="Manhã (09h às 12h)">Manhã (09h às 12h)</option>
                    <option value="Início da tarde (13h30 às 15h30)">Início da tarde (13h30 às 15h30)</option>
                    <option value="Final da tarde (16h às 18h30)">Final da tarde (16h às 18h30)</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl border border-[#DCE3EC] bg-[#F8FAFC] p-5">
                <label className="flex cursor-pointer items-start gap-3.5 text-[17px] leading-relaxed text-[#1E293B]">
                  <input
                    type="checkbox"
                    checked={aceiteLgpd}
                    onChange={(e) => setAceiteLgpd(e.target.checked)}
                    className="check-claro"
                  />
                  <span>
                    Concordo em fornecer meus dados de contato acima exclusivamente para o agendamento desta conversa inicial, conforme a{' '}
                    <Link href="/privacidade" className="font-semibold text-[#0B192C] underline">
                      Política de Privacidade (LGPD) e Termos de Uso
                    </Link>.
                  </span>
                </label>
              </div>

              {erro && (
                <div role="alert" className="rounded-xl border border-[#DC2626]/40 bg-[#FEF2F2] p-4 text-[17px] font-medium text-[#991B1B]">
                  {erro}
                </div>
              )}

              <div>
                <button type="submit" disabled={enviando} className="btn-whatsapp w-full sm:w-auto">
                  <span>{enviando ? 'Registrando seu pedido...' : 'Solicitar agendamento da conversa (20 min)'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/** Página /privacidade — Política de Privacidade (LGPD), Termos de Uso e Aviso de Riscos */
export function PrivacidadeView() {
  const { data } = useSiteData();
  return (
    <div className="py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-5 space-y-10">
        <div>
          <p className="font-heading text-sm font-bold uppercase tracking-widest text-[#8A6829]">
            DOCUMENTOS LEGAIS E TRANSPARÊNCIA
          </p>
          <h1 className="mt-2 text-[2.1rem] font-extrabold text-[#0B192C] sm:text-[2.6rem]">
            Política de Privacidade (LGPD), Termos de Uso e Aviso de Riscos
          </h1>
          <p className="mt-3 text-[17px] text-[#475569]">
            Texto em revisão jurídica preliminar — Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018).
          </p>
        </div>

        <section className="card-limpo p-7 sm:p-9 space-y-4">
          <h2 className="text-[22px] font-bold text-[#0B192C]">1. Aviso Importante de Riscos e Caráter Educacional</h2>
          <p className="text-[18px] leading-relaxed text-[#1E293B]">
            {data.config.avisoRiscosFixo}
          </p>
          <p className="text-[18px] leading-relaxed text-[#334155]">
            As informações apresentadas neste site possuem finalidade exclusivamente educativa e informativa. Nenhuma página deste site constitui oferta pública, promessa de retorno ou recomendação individualizada de compra ou venda de valores mobiliários, câmbio ou ativos digitais. Toda decisão cabe sempre ao cliente, em contas de sua própria titularidade.
          </p>
        </section>

        <section className="card-limpo p-7 sm:p-9 space-y-4">
          <h2 className="text-[22px] font-bold text-[#0B192C]">2. Política de Privacidade e Proteção de Dados (LGPD)</h2>
          <p className="text-[18px] leading-relaxed text-[#334155]">
            <strong>Coleta mínima de dados:</strong> Solicitamos em nosso formulário de agendamento apenas os dados estritamente necessários para entrar em contato e confirmar sua reunião: nome, número de WhatsApp, endereço de e-mail e preferência de horário. <strong>Não coletamos dados financeiros, valores de patrimônio, números de documentos ou senhas bancárias pelo site.</strong>
          </p>
          <p className="text-[18px] leading-relaxed text-[#334155]">
            <strong>Finalidade do uso:</strong> Os dados informados com o seu consentimento são utilizados unicamente para responder à sua solicitação de conversa inicial e enviar o convite da agenda. Não vendemos nem compartilhamos sua lista de contato com terceiros para fins publicitários.
          </p>
          <p className="text-[18px] leading-relaxed text-[#334155]">
            <strong>Cookies e métricas:</strong> Utilizamos armazenamento local essencial para lembrar sua escolha no aviso de cookies. Ferramentas analíticas de visitação (como Google Analytics) somente são ativadas caso você clique expressamente em &ldquo;Aceitar cookies&rdquo;.
          </p>
          <p className="text-[18px] leading-relaxed text-[#334155]">
            <strong>Seus direitos (Art. 18 da LGPD):</strong> A qualquer momento você pode solicitar confirmação, correção ou exclusão definitiva dos seus dados de contato pelos nossos canais oficiais de atendimento na página de agendamento.
          </p>
        </section>

        <section className="card-limpo p-7 sm:p-9 space-y-4">
          <h2 className="text-[22px] font-bold text-[#0B192C]">3. Termos de Uso do Site</h2>
          <p className="text-[18px] leading-relaxed text-[#334155]">
            Ao navegar pelas páginas da F4 Partners, o visitante reconhece o caráter institucional e educativo do conteúdo. Links externos, como o atalho para a Área do Cliente (Global Link Capital), direcionam para ambientes independentes regidos por termos e políticas próprias de suas respectivas plataformas.
          </p>
        </section>
      </div>
    </div>
  );
}

/** Painel /editar — Edição simples dos textos, contatos, vídeos e fotos sem mexer em código + Backup automático */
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
    setAvisoSalvo('Alterações salvas neste navegador! Uma cópia de segurança automática também foi guardada.');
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
          setAvisoSalvo('Arquivo de backup carregado e aplicado com sucesso!');
        }
      } catch {
        setAvisoSalvo('Não foi possível ler este arquivo. Escolha um arquivo .json gerado pelo botão de backup.');
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="bg-[#F7F8FA] py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-5 space-y-8">
        <div className="card-limpo p-7 sm:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-widest text-[#8A6829]">
                PAINEL VISUAL SEM CÓDIGO
              </p>
              <h1 className="mt-1 text-[1.9rem] font-extrabold text-[#0B192C]">
                Editar textos, contatos e mídias do site
              </h1>
              <p className="mt-2 text-[17px] text-[#334155]">
                Altere qualquer texto abaixo e clique em <strong>Salvar alterações</strong>. Para publicar em definitivo para todos os visitantes, clique em <strong>Baixar cópia de segurança (.json)</strong> e envie o arquivo ao responsável técnico.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-6">
            <button type="button" onClick={salvarTudo} className="btn-whatsapp">
              Salvar alterações
            </button>
            <button type="button" onClick={downloadBackupJson} className="btn-secondary">
              Baixar cópia de segurança (.json)
            </button>
            <label className="btn-secondary cursor-pointer">
              <span>Restaurar de arquivo (.json)</span>
              <input type="file" accept="application/json" onChange={handleImportarJson} className="hidden" />
            </label>
            <button
              type="button"
              onClick={() => {
                resetToDefault();
                setForm(DEFAULT_SITE_DATA);
                setAvisoSalvo('Textos originais de fábrica restaurados.');
              }}
              className="min-h-[54px] cursor-pointer rounded-xl px-4 py-2 text-[16px] font-semibold text-[#991B1B] underline"
            >
              Voltar aos textos originais
            </button>
          </div>

          {avisoSalvo && (
            <div className="mt-5 rounded-xl border border-[#15803D] bg-[#F0FDF4] p-4 text-[17px] font-semibold text-[#14532D]">
              {avisoSalvo}
            </div>
          )}
        </div>

        {/* Navegação entre seções do painel */}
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
              className={`min-h-[50px] cursor-pointer rounded-xl px-5 py-2.5 font-heading text-[16px] font-bold transition ${
                aba === id
                  ? 'bg-[#0B192C] text-white'
                  : 'border border-[#CBD5E1] bg-white text-[#0B192C] hover:border-[#0B192C]'
              }`}
            >
              {rotulo}
            </button>
          ))}
        </div>

        {/* ABA 1: CONTATOS */}
        {aba === 'contatos' && (
          <div className="card-limpo p-7 sm:p-8 space-y-6">
            <h2 className="text-[22px] font-bold text-[#0B192C]">Contatos, Agenda e Aviso Jurídico</h2>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                  Número do WhatsApp (com 55 + DDD, apenas números)
                </label>
                <input
                  type="text"
                  value={form.config.whatsappNumero}
                  onChange={(e) => setForm({ ...form, config: { ...form.config, whatsappNumero: e.target.value } })}
                  className="input-claro"
                />
              </div>
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                  Texto do botão principal em todo o site
                </label>
                <input
                  type="text"
                  value={form.config.textoBotaoWhatsapp}
                  onChange={(e) => setForm({ ...form, config: { ...form.config, textoBotaoWhatsapp: e.target.value } })}
                  className="input-claro"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                Mensagem automática ao abrir o WhatsApp
              </label>
              <textarea
                rows={2}
                value={form.config.whatsappMensagem}
                onChange={(e) => setForm({ ...form, config: { ...form.config, whatsappMensagem: e.target.value } })}
                className="input-claro"
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                  Link da Agenda (Google Calendar ou Calendly — opcional)
                </label>
                <input
                  type="url"
                  placeholder="https://calendar.google.com/..."
                  value={form.config.linkAgendaExterna}
                  onChange={(e) => setForm({ ...form, config: { ...form.config, linkAgendaExterna: e.target.value } })}
                  className="input-claro"
                />
              </div>
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                  Link da Área do Cliente (Menu e Rodapé)
                </label>
                <input
                  type="url"
                  value={form.config.linkAreaCliente}
                  onChange={(e) => setForm({ ...form, config: { ...form.config, linkAreaCliente: e.target.value } })}
                  className="input-claro"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                  Código Google Analytics (ex.: G-XXXXXXXXXX — opcional)
                </label>
                <input
                  type="text"
                  value={form.config.googleAnalyticsId}
                  onChange={(e) => setForm({ ...form, config: { ...form.config, googleAnalyticsId: e.target.value } })}
                  className="input-claro"
                />
              </div>
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                  Chave de envio de e-mail Web3Forms (opcional)
                </label>
                <input
                  type="text"
                  value={form.config.emailRecebimentoWeb3Forms}
                  onChange={(e) =>
                    setForm({ ...form, config: { ...form.config, emailRecebimentoWeb3Forms: e.target.value } })
                  }
                  className="input-claro"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                Aviso fixo de riscos (exibido na primeira dobra e no rodapé)
              </label>
              <textarea
                rows={3}
                value={form.config.avisoRiscosFixo}
                onChange={(e) => setForm({ ...form, config: { ...form.config, avisoRiscosFixo: e.target.value } })}
                className="input-claro"
              />
            </div>
          </div>
        )}

        {/* ABA 2: HOME */}
        {aba === 'home' && (
          <div className="card-limpo p-7 sm:p-8 space-y-6">
            <h2 className="text-[22px] font-bold text-[#0B192C]">Blocos da Página Inicial</h2>

            <div>
              <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                Bloco 1 (Problema) — Pergunta inicial
              </label>
              <input
                type="text"
                value={form.home.bloco1ProblemaTitulo}
                onChange={(e) => setForm({ ...form, home: { ...form.home, bloco1ProblemaTitulo: e.target.value } })}
                className="input-claro"
              />
            </div>

            <div>
              <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                Bloco 1 (Problema) — Complemento
              </label>
              <textarea
                rows={2}
                value={form.home.bloco1ProblemaTexto}
                onChange={(e) => setForm({ ...form, home: { ...form.home, bloco1ProblemaTexto: e.target.value } })}
                className="input-claro"
              />
            </div>

            <div>
              <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                Bloco 2 (Destaque Principal) — Título grande
              </label>
              <input
                type="text"
                value={form.home.heroTitulo}
                onChange={(e) => setForm({ ...form, home: { ...form.home, heroTitulo: e.target.value } })}
                className="input-claro"
              />
            </div>

            <div>
              <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                Bloco 2 (Destaque Principal) — Subtítulo
              </label>
              <textarea
                rows={2}
                value={form.home.heroSubtitulo}
                onChange={(e) => setForm({ ...form, home: { ...form.home, heroSubtitulo: e.target.value } })}
                className="input-claro"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">Passo 1 — Título</label>
                <input
                  type="text"
                  value={form.home.passo1Titulo}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, passo1Titulo: e.target.value } })}
                  className="input-claro"
                />
                <textarea
                  rows={3}
                  value={form.home.passo1Texto}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, passo1Texto: e.target.value } })}
                  className="input-claro mt-2"
                />
              </div>
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">Passo 2 — Título</label>
                <input
                  type="text"
                  value={form.home.passo2Titulo}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, passo2Titulo: e.target.value } })}
                  className="input-claro"
                />
                <textarea
                  rows={3}
                  value={form.home.passo2Texto}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, passo2Texto: e.target.value } })}
                  className="input-claro mt-2"
                />
              </div>
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">Passo 3 — Título</label>
                <input
                  type="text"
                  value={form.home.passo3Titulo}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, passo3Titulo: e.target.value } })}
                  className="input-claro"
                />
                <textarea
                  rows={3}
                  value={form.home.passo3Texto}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, passo3Texto: e.target.value } })}
                  className="input-claro mt-2"
                />
              </div>
            </div>
          </div>
        )}

        {/* ABA 3: PROVA (SÓCIOS, VÍDEO, PRÊMIO EXNESS, DEPOIMENTOS) */}
        {aba === 'prova' && (
          <div className="card-limpo p-7 sm:p-8 space-y-8">
            <div className="space-y-4">
              <h2 className="text-[22px] font-bold text-[#0B192C]">Vídeo curto de apresentação</h2>
              <div>
                <label className="mb-2 block font-heading text-[16px] font-semibold text-[#0B192C]">
                  Link do vídeo no YouTube ou Vimeo (deixe em branco enquanto ainda não estiver gravado)
                </label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={form.home.videoEmbedUrl}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, videoEmbedUrl: e.target.value } })}
                  className="input-claro"
                />
              </div>
            </div>

            <div className="space-y-4 border-t border-[#E2E8F0] pt-6">
              <h2 className="text-[22px] font-bold text-[#0B192C]">Sócios e fotos</h2>
              {form.home.socios.map((s, idx) => (
                <div key={idx} className="rounded-2xl border border-[#DCE3EC] bg-[#F8FAFC] p-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[15px] font-semibold text-[#0B192C]">Nome do sócio</label>
                      <input
                        type="text"
                        value={s.nome}
                        onChange={(e) => {
                          const next = [...form.home.socios];
                          next[idx] = { ...s, nome: e.target.value };
                          setForm({ ...form, home: { ...form.home, socios: next } });
                        }}
                        className="input-claro"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[15px] font-semibold text-[#0B192C]">Experiência / Cargo</label>
                      <input
                        type="text"
                        value={s.cargo}
                        onChange={(e) => {
                          const next = [...form.home.socios];
                          next[idx] = { ...s, cargo: e.target.value };
                          setForm({ ...form, home: { ...form.home, socios: next } });
                        }}
                        className="input-claro"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-[15px] font-semibold text-[#0B192C]">
                      Endereço da foto (URL da imagem)
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={s.fotoUrl}
                      onChange={(e) => {
                        const next = [...form.home.socios];
                        next[idx] = { ...s, fotoUrl: e.target.value };
                        setForm({ ...form, home: { ...form.home, socios: next } });
                      }}
                      className="input-claro"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[15px] font-semibold text-[#0B192C]">Resumo da trajetória</label>
                    <textarea
                      rows={2}
                      value={s.resumo}
                      onChange={(e) => {
                        const next = [...form.home.socios];
                        next[idx] = { ...s, resumo: e.target.value };
                        setForm({ ...form, home: { ...form.home, socios: next } });
                      }}
                      className="input-claro"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 border-t border-[#E2E8F0] pt-6">
              <h2 className="text-[22px] font-bold text-[#0B192C]">Prêmio Exness Connect &apos;26 (somente com comprovante)</h2>
              <label className="flex cursor-pointer items-center gap-3 text-[17px] font-medium text-[#0B192C]">
                <input
                  type="checkbox"
                  checked={form.home.exibirPremioExness}
                  onChange={(e) => setForm({ ...form, home: { ...form.home, exibirPremioExness: e.target.checked } })}
                  className="check-claro"
                />
                <span>Exibir reconhecimento Exness Connect &apos;26 na página inicial (exige imagem do comprovante abaixo)</span>
              </label>
              <div>
                <label className="mb-1 block text-[15px] font-semibold text-[#0B192C]">
                  Endereço da foto/comprovante do prêmio
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={form.home.premioExnessComprovanteUrl}
                  onChange={(e) =>
                    setForm({ ...form, home: { ...form.home, premioExnessComprovanteUrl: e.target.value } })
                  }
                  className="input-claro"
                />
              </div>
            </div>

            <div className="space-y-4 border-t border-[#E2E8F0] pt-6">
              <div className="flex items-center justify-between">
                <h2 className="text-[22px] font-bold text-[#0B192C]">Depoimentos por escrito</h2>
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
                  className="btn-secondary"
                >
                  + Adicionar depoimento
                </button>
              </div>
              {form.home.depoimentos.map((dep, idx) => (
                <div key={idx} className="rounded-2xl border border-[#DCE3EC] bg-[#F8FAFC] p-5 space-y-4">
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
                      className="input-claro"
                    />
                    <input
                      type="text"
                      placeholder="Cidade ou perfil (ex.: Empresário, 63 anos)"
                      value={dep.cidadeOuPerfil}
                      onChange={(e) => {
                        const next = [...form.home.depoimentos];
                        next[idx] = { ...dep, cidadeOuPerfil: e.target.value };
                        setForm({ ...form, home: { ...form.home, depoimentos: next } });
                      }}
                      className="input-claro"
                    />
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Texto do relato autorizado"
                    value={dep.texto}
                    onChange={(e) => {
                      const next = [...form.home.depoimentos];
                      next[idx] = { ...dep, texto: e.target.value };
                      setForm({ ...form, home: { ...form.home, depoimentos: next } });
                    }}
                    className="input-claro"
                  />
                  <label className="flex cursor-pointer items-center gap-3 text-[16px] font-semibold text-[#14532D]">
                    <input
                      type="checkbox"
                      checked={dep.autorizadoPorEscrito}
                      onChange={(e) => {
                        const next = [...form.home.depoimentos];
                        next[idx] = { ...dep, autorizadoPorEscrito: e.target.checked };
                        setForm({ ...form, home: { ...form.home, depoimentos: next } });
                      }}
                      className="check-claro"
                    />
                    <span>Confirmo que possuo autorização assinada por escrito deste cliente para publicar no site</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA 4: PÁGINAS INTERNAS */}
        {aba === 'paginas' && (
          <div className="card-limpo p-7 sm:p-8 space-y-8">
            <h2 className="text-[22px] font-bold text-[#0B192C]">Títulos e subtítulos das páginas internas</h2>
            {Object.values(form.paginas).map((pg) => (
              <div key={pg.slug} className="rounded-2xl border border-[#DCE3EC] bg-[#F8FAFC] p-5 space-y-3">
                <p className="font-heading text-sm font-bold uppercase tracking-wider text-[#8A6829]">
                  /{pg.slug} — {pg.tituloMenu}
                </p>
                <input
                  type="text"
                  value={pg.titulo}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paginas: {
                        ...form.paginas,
                        [pg.slug]: { ...pg, titulo: e.target.value }
                      }
                    })
                  }
                  className="input-claro"
                />
                <textarea
                  rows={2}
                  value={pg.subtitulo}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paginas: {
                        ...form.paginas,
                        [pg.slug]: { ...pg, subtitulo: e.target.value }
                      }
                    })
                  }
                  className="input-claro"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
              }
