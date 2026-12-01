'use client';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Section, SectionHead } from './blocks';
import { EASE, Reveal, Spot } from './ui';

const PRESETS = [
  { label: 'US$ 250K', val: 250_000 },
  { label: 'US$ 1M', val: 1_000_000 },
  { label: 'US$ 5M', val: 5_000_000 },
  { label: 'US$ 15M', val: 15_000_000 }
];

function fmtUSD(n: number) {
  if (n >= 1_000_000) return `US$ ${(n / 1_000_000).toFixed(2).replace('.', ',')}M`;
  return `US$ ${Math.round(n / 1_000).toLocaleString('pt-BR')}K`;
}

export function WealthSimulator() {
  const [capital, setCapital] = useState(1_000_000);
  const [years, setYears] = useState(15);

  // Simulação ilustrativa: retorno bruto de referência 8.5% a.a. em moeda forte
  // Modelo Fee-Only eficiente (~0.75% custo total) vs Modelo Comissionado tradicional (~2.35% entre rebates, spreads e fundos caros)
  const data = useMemo(() => {
    const rFeeOnly = 0.085 - 0.0075;
    const rComm = 0.085 - 0.0235;
    const ptsFee: number[] = [];
    const ptsComm: number[] = [];
    for (let y = 0; y <= years; y++) {
      ptsFee.push(capital * Math.pow(1 + rFeeOnly, y));
      ptsComm.push(capital * Math.pow(1 + rComm, y));
    }
    const endFee = ptsFee[ptsFee.length - 1];
    const endComm = ptsComm[ptsComm.length - 1];
    const saved = endFee - endComm;
    return { ptsFee, ptsComm, endFee, endComm, saved };
  }, [capital, years]);

  const W = 640, H = 260, PAD = 24;
  const maxVal = data.endFee * 1.05;
  const minVal = capital * 0.92;
  const toXY = (arr: number[]) =>
    arr.map((v, i) => {
      const x = PAD + (i / years) * (W - PAD * 2);
      const y = H - PAD - ((v - minVal) / (maxVal - minVal)) * (H - PAD * 2);
      return [x, y] as const;
    });

  const xyFee = toXY(data.ptsFee);
  const xyComm = toXY(data.ptsComm);
  const pathOf = (pts: readonly (readonly [number, number])[]) =>
    pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

  const dFee = pathOf(xyFee);
  const dComm = pathOf(xyComm);
  const areaGap = `${dFee} ${[...xyComm].reverse().map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(' ')} Z`;

  return (
    <Section className="overflow-hidden">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead
            eyebrow="Impacto no Longo Prazo"
            title="O custo invisível do conflito de interesses"
            gold="invisível"
            sub="Pequenas diferenças anuais em rebates, spreads cambiais e taxas embutidas drenam uma fração expressiva do patrimônio ao longo das gerações."
          />

          <Reveal delay={0.15} className="space-y-7">
            <div>
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-muted">Patrimônio inicial</span>
                <span className="font-heading text-lg font-bold text-gold">{fmtUSD(capital)}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.val}
                    type="button"
                    onClick={() => setCapital(p.val)}
                    className={`min-h-11 rounded-xl border text-xs font-semibold transition ${
                      capital === p.val
                        ? 'border-gold bg-gold/15 text-gold'
                        : 'border-line bg-surface/60 text-muted hover:border-gold/40 hover:text-ink'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-muted">Horizonte de planejamento</span>
                <span className="font-heading text-lg font-bold text-ink">{years} anos</span>
              </div>
              <input
                type="range"
                min={5}
                max={25}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                aria-label="Horizonte em anos"
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-surface accent-[#C9A86A]"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-muted">
                <span>5 anos</span>
                <span>15 anos</span>
                <span>25 anos</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-7">
          <Spot className="p-6 md:p-9">
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-line bg-obsidian/60 p-4">
                <span className="flex items-center gap-2 text-xs text-muted">
                  <i className="h-2 w-2 rounded-full bg-emerald" /> Modelo Fee-Only
                </span>
                <p className="mt-2 font-heading text-2xl font-bold text-ink">{fmtUSD(data.endFee)}</p>
              </div>
              <div className="rounded-2xl border border-line bg-obsidian/60 p-4">
                <span className="flex items-center gap-2 text-xs text-muted">
                  <i className="h-2 w-2 rounded-full bg-muted/60" /> Modelo Comissionado
                </span>
                <p className="mt-2 font-heading text-2xl font-bold text-muted">{fmtUSD(data.endComm)}</p>
              </div>
              <div className="rounded-2xl border border-gold/40 bg-gold/10 p-4">
                <span className="text-xs font-medium text-gold">Capital preservado</span>
                <p className="mt-2 font-heading text-2xl font-bold text-gold">+{fmtUSD(data.saved)}</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-line bg-[#080d19] p-3">
              <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full overflow-visible" role="img" aria-label="Gráfico comparativo de evolução patrimonial">
                <defs>
                  <linearGradient id="gapGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C9A86A" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.04" />
                  </linearGradient>
                  <filter id="glowLine">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {[0.25, 0.5, 0.75].map((g) => (
                  <line
                    key={g}
                    x1={PAD}
                    x2={W - PAD}
                    y1={PAD + g * (H - PAD * 2)}
                    y2={PAD + g * (H - PAD * 2)}
                    stroke="rgba(255,255,255,0.05)"
                    strokeDasharray="4 6"
                  />
                ))}

                <motion.path
                  d={areaGap}
                  fill="url(#gapGrad)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />

                <motion.path
                  d={dComm}
                  fill="none"
                  stroke="#64748B"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  animate={{ d: dComm }}
                  transition={{ duration: 0.55, ease: EASE }}
                />

                <motion.path
                  d={dFee}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="3"
                  strokeLinecap="round"
                  filter="url(#glowLine)"
                  animate={{ d: dFee }}
                  transition={{ duration: 0.55, ease: EASE }}
                />

                {/* Ponto final pulsante */}
                <motion.circle
                  r="5.5"
                  fill="#10B981"
                  animate={{ cx: xyFee[xyFee.length - 1][0], cy: xyFee[xyFee.length - 1][1] }}
                  transition={{ duration: 0.55, ease: EASE }}
                />
                <motion.circle
                  r="4"
                  fill="#94A3B8"
                  animate={{ cx: xyComm[xyComm.length - 1][0], cy: xyComm[xyComm.length - 1][1] }}
                  transition={{ duration: 0.55, ease: EASE }}
                />
              </svg>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-muted/75">
              *Simulação matemática meramente ilustrativa (referência hipotética de 8,5% a.a. brutos em USD, comparando estrutura eficiente fee-only vs. custos médios embutidos de distribuição tradicional). Não constitui promessa ou garantia de rentabilidade.
            </p>
          </Spot>
        </Reveal>
      </div>
    </Section>
  );
}
