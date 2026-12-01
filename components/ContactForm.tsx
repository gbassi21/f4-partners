'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { useLang } from './LangProvider';
import { sendLead } from '@/lib/send';
import { WHATSAPP } from '@/lib/site';
import { Magnetic } from './ui';

const PERFIS: [string, string][] = [
  ['cliente', 'Família / Investidor'],
  ['banker', 'Banker / Parceiro']
];

export function ContactForm() {
  const { t } = useLang();
  const [tipo, setTipo] = useState('cliente');
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('tipo') === 'banker') setTipo('banker');
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    if (d.botcheck) return;
    setState('sending');
    try {
      await sendLead({ subject: 'Novo contato — site F4 Partners', tipo, nome: d.nome, email: d.email, whatsapp: d.whatsapp || '', mensagem: d.mensagem, pagina: '/contato' });
      form.reset();
      setState('ok');
    } catch { setState('err'); }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <p className="mb-8 leading-relaxed text-muted">Conte-nos sobre o seu momento. Respondemos em até 1 dia útil, com total confidencialidade.</p>
        <Magnetic><a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá! Gostaria de conversar com a F4 Partners.')}`} target="_blank" rel="noopener noreferrer" className="btn btn-gold">Conversar no WhatsApp</a></Magnetic>
      </div>
      <form onSubmit={onSubmit} className="glass grid gap-5 rounded-3xl p-8 lg:col-span-3">
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
        <fieldset>
          <legend className="lbl">Perfil de atendimento</legend>
          <div className="flex flex-wrap gap-3">
            {PERFIS.map(([v, label]) => (
              <button
                type="button"
                key={v}
                onClick={() => setTipo(v)}
                aria-pressed={tipo === v}
                className={`min-h-11 cursor-pointer rounded-full border px-5 text-sm font-medium transition ${
                  tipo === v
                    ? 'border-gold bg-gold/15 text-gold'
                    : 'border-line bg-[#0b1220]/70 text-muted hover:border-gold/40 hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <div><label className="lbl" htmlFor="c-nome">{t('form.name', 'Nome completo')}</label><input className="field" id="c-nome" name="nome" required autoComplete="name" placeholder="Seu nome completo" /></div>
        <div className="grid gap-5 md:grid-cols-2">
          <div><label className="lbl" htmlFor="c-email">{t('form.email', 'E-mail')}</label><input className="field" type="email" id="c-email" name="email" required autoComplete="email" placeholder="voce@exemplo.com" /></div>
          <div><label className="lbl" htmlFor="c-tel">WhatsApp</label><input className="field" type="tel" id="c-tel" name="whatsapp" autoComplete="tel" placeholder="(11) 99999-9999" /></div>
        </div>
        <div><label className="lbl" htmlFor="c-msg">{t('form.message', 'Como podemos ajudar?')}</label><textarea className="field" id="c-msg" name="mensagem" rows={5} required placeholder="Descreva brevemente o momento da sua família ou carteira..." /></div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input type="checkbox" required className="check-f4 mt-0.5" />
          <span>Concordo com o tratamento dos meus dados conforme a Política de Privacidade (LGPD).</span>
        </label>
        <button type="submit" disabled={state === 'sending'} className="btn btn-gold disabled:opacity-60">{state === 'sending' ? '…' : t('form.send', 'Enviar mensagem')}</button>
        <p role="status" aria-live="polite" className={`text-sm ${state === 'ok' ? 'text-emerald' : 'text-red-400'}`}>
          {state === 'ok' && t('form.success', 'Mensagem enviada. Retornaremos em até 1 dia útil.')}
          {state === 'err' && t('form.error', 'Não foi possível enviar agora. Tente pelo WhatsApp.')}
        </p>
      </form>
    </div>
  );
        }
