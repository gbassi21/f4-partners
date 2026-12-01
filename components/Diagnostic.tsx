'use client';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { sendLead } from '@/lib/send';
import { Counter, CustomSelect, EASE } from './ui';

const steps = [
  { key: 'Concentração', q: 'Como está distribuído o seu patrimônio financeiro hoje?', o: [['Concentrado em um único banco ou ativo', 0], ['Em 2 a 3 instituições, sem estratégia clara', 1], ['Diversificado, mas sem visão consolidada', 2], ['Diversificado e consolidado em uma visão única', 3]] },
  { key: 'Internacional', q: 'Qual a sua exposição a moedas e jurisdições internacionais?', o: [['Todo o patrimônio em reais, no Brasil', 0], ['Menos de 10% fora do país', 1], ['Entre 10% e 30%, de forma pouco estruturada', 2], ['Estrutura internacional planejada (USD/EUR/CHF)', 3]] },
  { key: 'Sucessão', q: 'Como está o planejamento sucessório da sua família?', o: [['Não há nenhum planejamento', 0], ['Apenas testamento ou seguro de vida', 1], ['Holding em estudo ou parcialmente implementada', 2], ['Holding, acordos e governança familiar definidos', 3]] },
  { key: 'Custos', q: 'Qual o seu nível de clareza sobre custos e conflitos de interesse?', o: [['Não sei quanto pago nem como o assessor é remunerado', 0], ['Sei parcialmente, mas há produtos com comissão ocultos', 1], ['Tenho clareza dos custos, mas há conflitos', 2], ['Consultoria fee-only, custos 100% transparentes', 3]] },
  { key: 'Liquidez', q: 'Seus objetivos e a liquidez estão alinhados ao seu horizonte?', o: [['Não tenho objetivos formalizados', 0], ['Tenho metas, mas sem reserva de liquidez definida', 1], ['Metas e reserva definidas, sem revisão periódica', 2], ['Política de investimentos formal e revisada anualmente', 3]] }
] as const;

const PATRIMONIO_OPTS = [
  'US$ 100K – 500K',
  'US$ 500K – 1M',
  'US$ 1M – 5M',
  'Acima de US$ 5M'
] as const;

function profile(p: number): [string, string, string] {
  if (p < 35) return ['Atenção prioritária', 'Há lacunas relevantes de estrutura, risco e governança. Um plano completo trará ganhos expressivos.', '/solucoes/gestao-patrimonial'];
  if (p < 65) return ['Em evolução', 'Existem boas bases, porém com oportunidades claras de proteção, eficiência e organização.', '/solucoes/internacionalizacao'];
  return ['Estruturado', 'Sua estrutura é sólida. O foco passa a ser otimização, sucessão e governança de longo prazo.', '/solucoes/planejamento-sucessorio'];
}

export function Diagnostic() {
  const [cur, setCur] = useState(0);
  const [ans, setAns] = useState<(number | null)[]>(Array(steps.length).fill(null));
  const [phase, setPhase] = useState<'quiz' | 'gate' | 'result'>('quiz');
  const [sending, setSending] = useState(false);

  const total = ans.reduce<number>((a, b) => a + (b ?? 0), 0);
  const pct = Math.round((total / (steps.length * 3)) * 100);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    if (d.botcheck) return;
    setSending(true);
    try {
      await sendLead({ subject: 'Novo lead — Diagnóstico 360°', nome: d.nome, email: d.email, whatsapp: d.whatsapp, patrimonio: d.patrimonio, score: `${pct}%`, respostas: steps.map((s, i) => `${s.key}: ${ans[i]}/3`).join(' | ') });
    } catch { /* não bloqueia o resultado */ }
    setSending(false);
    setPhase('result');
  }

  const [pname, ptext, plink] = profile(pct);
  const R = 70, C = 2 * Math.PI * R;

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6 md:p-12">
      <div className="mb-8 h-1 overflow-hidden rounded-full bg-line"><motion.div className="h-full bg-gradient-to-r from-gold-dark to-gold-light" animate={{ width: phase === 'quiz' ? `${(cur / steps.length) * 100}%` : '100%' }} transition={{ duration: 0.7, ease: EASE }} /></div>
      <AnimatePresence mode="wait">
        {phase === 'quiz' && (
          <motion.div key={`q${cur}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.45, ease: EASE }}>
            <p className="mb-3 text-sm text-gold">Etapa {cur + 1} de {steps.length} · {steps[cur].key}</p>
            <h2 className="mb-8 text-2xl leading-tight md:text-4xl">{steps[cur].q}</h2>
            <div className="space-y-3" role="radiogroup" aria-label={steps[cur].q}>
              {steps[cur].o.map(([text, v]) => (
                <button key={text} role="radio" aria-checked={ans[cur] === v} onClick={() => setAns(ans.map((a, i) => (i === cur ? v : a)))} className={`group flex min-h-14 w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition active:scale-[.98] cursor-pointer ${ans[cur] === v ? 'border-gold bg-gold/10' : 'border-line bg-[#0b1220] hover:border-gold/50'}`}>
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs transition ${ans[cur] === v ? 'border-gold bg-gold text-obsidian' : 'border-line text-transparent'}`}>✓</span>{text}
                </button>
              ))}
            </div>
            <div className="mt-10 flex justify-between">
              <button onClick={() => setCur(cur - 1)} className={`btn btn-ghost ${cur === 0 ? 'invisible' : ''}`}>Voltar</button>
              <button disabled={ans[cur] === null} onClick={() => (cur < steps.length - 1 ? setCur(cur + 1) : setPhase('gate'))} className="btn btn-gold disabled:pointer-events-none disabled:opacity-40">{cur === steps.length - 1 ? 'Concluir' : 'Continuar'}</button>
            </div>
          </motion.div>
        )}

        {phase === 'gate' && (
          <motion.div key="gate" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <p className="eyebrow mb-3">Quase lá</p>
            <h2 className="mb-3 text-3xl">Para liberar seu resultado completo</h2>
            <p className="mb-8 text-sm text-muted">Informe seus dados. Um especialista poderá comentar o resultado com você. Tratamento conforme a <Link className="text-gold underline" href="/privacidade">Política de Privacidade (LGPD)</Link>.</p>
            <form onSubmit={submit} className="grid gap-5">
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              <div><label className="lbl" htmlFor="g-nome">Nome completo</label><input className="field" id="g-nome" name="nome" required autoComplete="name" placeholder="Seu nome completo" /></div>
              <div className="grid gap-5 md:grid-cols-2">
                <div><label className="lbl" htmlFor="g-email">E-mail</label><input className="field" type="email" id="g-email" name="email" required autoComplete="email" placeholder="voce@exemplo.com" /></div>
                <div><label className="lbl" htmlFor="g-wa">WhatsApp</label><input className="field" type="tel" id="g-wa" name="whatsapp" required autoComplete="tel" placeholder="(11) 99999-9999" /></div>
              </div>
              <div>
                <label className="lbl" htmlFor="g-pat">Faixa de patrimônio financeiro</label>
                <CustomSelect id="g-pat" name="patrimonio" options={PATRIMONIO_OPTS} placeholder="Selecione a sua faixa" required />
              </div>
              <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                <input type="checkbox" required className="check-f4 mt-0.5" />
                <span>Concordo com o tratamento dos meus dados para contato, conforme a LGPD.</span>
              </label>
              <button className="btn btn-gold" disabled={sending}>{sending ? '…' : 'Ver meu resultado'}</button>
            </form>
          </motion.div>
        )}

        {phase === 'result' && (
          <motion.div key="res" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <p className="eyebrow mb-6">Seu resultado</p>
            <div className="mb-10 flex flex-col items-center gap-8 md:flex-row">
              <div className="relative h-48 w-48 shrink-0">
                <svg viewBox="0 0 160 160" className="-rotate-90"><circle cx="80" cy="80" r={R} stroke="rgba(255,255,255,.07)" strokeWidth="10" fill="none" />
                  <motion.circle cx="80" cy="80" r={R} stroke="#C9A86A" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - pct / 100) }} transition={{ duration: 1.8, ease: EASE }} /></svg>
                <div className="absolute inset-0 grid place-items-center font-heading text-5xl font-bold text-gold"><span><Counter to={pct} suffix="%" /></span></div>
              </div>
              <div><h2 className="mb-3 text-3xl md:text-4xl">{pname}</h2><p className="max-w-lg text-muted">{ptext}</p></div>
            </div>
            <div className="mb-10 space-y-4">
              {steps.map((s, i) => { const p = Math.round(((ans[i] ?? 0) / 3) * 100); const c = p >= 66 ? '#10B981' : p >= 33 ? '#C9A86A' : '#EF4444'; return (
                <div key={s.key}><div className="mb-1 flex justify-between text-sm"><span>{s.key}</span><span className="text-muted">{p}%</span></div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-line"><motion.div className="h-full rounded-full" style={{ background: c }} initial={{ width: 0 }} animate={{ width: `${p}%` }} transition={{ duration: 1.2, ease: EASE, delay: 0.3 + i * 0.1 }} /></div></div>); })}
            </div>
            <div className="flex flex-wrap gap-4"><Link href={plink} className="btn btn-gold">Ver solução recomendada</Link><Link href="/contato" className="btn btn-ghost">Falar com um especialista</Link></div>
            <p className="mt-6 text-xs text-muted/80">Resultado indicativo e educacional, não constitui recomendação de investimento.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
            }
