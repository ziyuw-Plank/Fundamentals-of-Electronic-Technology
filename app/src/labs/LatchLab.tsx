import { useState } from 'react';
import { Led, StatusPill } from '../components/lab/ui';
import { cn } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import type { LabProps } from './types';

type LFn = ReturnType<typeof useL>;
type LatchType = 'sr' | 'd';

/* ------------------------------------------------------------------ */
/* Shared visual vocabulary for the dark "blueprint" schematics        */
/* ------------------------------------------------------------------ */

const DARK = '#0b1824';
const FILL = '#122a3e';
const HI = '#ff7a4d';
const LO = '#3b5368';
const AMBER = '#f5a623';
const TEAL = '#22b8b1';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

function Wire({
  d,
  on,
  tone = HI,
  width = 2.4,
  flow = false,
}: {
  d: string;
  on: boolean;
  tone?: string;
  width?: number;
  flow?: boolean;
}) {
  return (
    <g>
      {on ? (
        <path d={d} fill="none" stroke={tone} strokeWidth={width + 6} strokeLinecap="round" strokeLinejoin="round" opacity={0.15} />
      ) : null}
      <path
        d={d}
        fill="none"
        stroke={on ? tone : LO}
        strokeWidth={on ? width : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={flow && on ? '5 9' : undefined}
        className={flow && on ? 'animate-dash' : undefined}
      />
    </g>
  );
}

function Dot({ x, y, on, tone = HI }: { x: number; y: number; on: boolean; tone?: string }) {
  return <circle cx={x} cy={y} r={4.2} fill={on ? tone : LO} stroke={DARK} strokeWidth={1.5} />;
}

function BitPill({
  x,
  y,
  on,
  warn = false,
  w = 42,
  h = 24,
  label,
}: {
  x: number;
  y: number;
  on: boolean;
  warn?: boolean;
  w?: number;
  h?: number;
  label?: string;
}) {
  const fill = warn ? '#4a3410' : on ? HI : '#14293c';
  const stroke = warn ? AMBER : on ? HI : '#3f5c74';
  const color = warn ? '#ffd27a' : on ? '#1b0c06' : '#b9cad9';
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 4.5}
        textAnchor="middle"
        fontSize={13}
        fontWeight={800}
        fill={color}
        fontFamily={MONO}
      >
        {label ?? (on ? '1' : '0')}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* SR latch: iterative NOR solver                                      */
/* ------------------------------------------------------------------ */

export function solveNor(s: boolean, r: boolean, prevQ: boolean) {
  let q = prevQ;
  let qn = !prevQ;
  for (let i = 0; i < 12; i++) {
    const nq = !(r || qn);
    const nqn = !(s || q);
    if (nq === q && nqn === qn) break;
    q = nq;
    qn = nqn;
  }
  return { q, qn };
}

export interface SrState {
  s: boolean;
  r: boolean;
  q: boolean;
  racy: boolean;
  raceSeq: number;
}

export function nextSr(prev: SrState, s: boolean, r: boolean): SrState {
  // Forbidden: both NOR gates are forced low (Q = Q' = 0).
  if (s && r) return { s, r, q: false, racy: false, raceSeq: prev.raceSeq };
  const wasForbidden = prev.s && prev.r;
  if (wasForbidden && !s && !r) {
    // Both gates released simultaneously: race. Alternate the winner deterministically
    // so repeated experiments reveal that the outcome is unpredictable on real hardware.
    const winnerOne = prev.raceSeq % 2 === 0;
    return { s, r, q: winnerOne, racy: true, raceSeq: prev.raceSeq + 1 };
  }
  const sol = solveNor(s, r, prev.q);
  return { s, r, q: sol.q, racy: false, raceSeq: prev.raceSeq };
}

/* ------------------------------------------------------------------ */
/* SR latch schematic                                                  */
/* ------------------------------------------------------------------ */

function NorGate({ x, y, high, warn }: { x: number; y: number; high: boolean; warn?: boolean }) {
  const stroke = warn ? AMBER : high ? HI : '#5d7890';
  return (
    <g>
      <path
        d={`M ${x} ${y - 24} Q ${x + 40} ${y - 24} ${x + 58} ${y} Q ${x + 40} ${y + 24} ${x} ${y + 24} Z`}
        fill={FILL}
        stroke={stroke}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <circle cx={x + 64} cy={y} r={6} fill={DARK} stroke={stroke} strokeWidth={2.2} />
      <text x={x + 26} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={stroke} fontFamily={MONO}>
        ≥1
      </text>
    </g>
  );
}

export function SrDiagram({ s, r, q, qn, invalid }: { s: boolean; r: boolean; q: boolean; qn: boolean; invalid: boolean }) {
  const inTone = invalid ? AMBER : HI;
  return (
    <svg viewBox="0 0 560 344" className="h-auto w-full" role="img" aria-label="Cross-coupled NOR SR latch">
      <defs>
        <radialGradient id="sr-dot-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={HI} stopOpacity="0.45" />
          <stop offset="100%" stopColor={HI} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* subtle labels */}
      <text x={330} y={80} textAnchor="middle" fontSize={10} fill="#6f8ba3" fontFamily={MONO} letterSpacing="0.08em">
        G1 · NOR
      </text>
      <text x={330} y={292} textAnchor="middle" fontSize={10} fill="#6f8ba3" fontFamily={MONO} letterSpacing="0.08em">
        G2 · NOR
      </text>

      {/* cross-coupling feedback loops */}
      <Wire d="M 420 110 V 44 H 70 V 239 H 300" on={q} />
      <Wire d="M 396 250 V 322 H 90 V 121 H 300" on={qn} />

      {/* input wires */}
      <Wire d="M 160 99 H 300" on={s} tone={inTone} />
      <Wire d="M 160 261 H 300" on={r} tone={inTone} />

      {/* output wires */}
      <Wire d="M 370 110 H 506" on={q} />
      <Wire d="M 370 250 H 506" on={qn} />

      {/* gates */}
      <NorGate x={300} y={110} high={q} warn={invalid} />
      <NorGate x={300} y={250} high={qn} warn={invalid} />

      {/* junctions */}
      <Dot x={420} y={110} on={q} />
      <Dot x={396} y={250} on={qn} />

      {/* input badges */}
      <text x={138} y={81} textAnchor="middle" fontSize={11} fontWeight={700} fill="#cfe0ee" fontFamily={MONO}>
        R
      </text>
      <BitPill x={116} y={87} on={r} warn={invalid} />
      <text x={138} y={243} textAnchor="middle" fontSize={11} fontWeight={700} fill="#cfe0ee" fontFamily={MONO}>
        S
      </text>
      <BitPill x={116} y={249} on={s} warn={invalid} />

      {/* output badges */}
      <text x={526} y={90} textAnchor="middle" fontSize={11} fontWeight={700} fill="#cfe0ee" fontFamily={MONO}>
        Q
      </text>
      <BitPill x={506} y={97} w={40} h={26} on={q} warn={invalid} />
      <text x={526} y={230} textAnchor="middle" fontSize={11} fontWeight={700} fill="#cfe0ee" fontFamily={MONO}>
        Q&apos;
      </text>
      <BitPill x={506} y={237} w={40} h={26} on={qn} warn={invalid} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* D latch schematic (gated D latch = two ANDs + NOR latch)            */
/* ------------------------------------------------------------------ */

function AndGate({ x, y, high }: { x: number; y: number; high: boolean }) {
  const stroke = high ? HI : '#4d6a82';
  return (
    <g>
      <path
        d={`M ${x} ${y - 22} H ${x + 24} A 22 22 0 0 1 ${x + 24} ${y + 22} H ${x} Z`}
        fill={FILL}
        stroke={stroke}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <text x={x + 16} y={y + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={stroke} fontFamily={MONO}>
        &amp;
      </text>
    </g>
  );
}

export function DDiagram({
  d,
  en,
  q,
  l,
}: {
  d: boolean;
  en: boolean;
  q: boolean;
  l: LFn;
}) {
  const qn = !q;
  const dBar = !d;
  const sAnd = en && d;
  const rAnd = en && !d;
  return (
    <svg viewBox="0 0 620 312" className="h-auto w-full" role="img" aria-label="Gated D latch schematic">
      {/* EN distribution (drawn first so the D' hop reads clearly) */}
      <Wire d="M 66 280 H 172 V 120 H 204" on={en} tone={TEAL} />
      <Wire d="M 172 210 H 204" on={en} tone={TEAL} />
      <Dot x={172} y={210} on={en} tone={TEAL} />

      {/* D and D' paths */}
      <Wire d="M 66 100 H 204" on={d} />
      <Wire d="M 100 100 V 170 H 104" on={d} />
      <Dot x={100} y={100} on={d} />
      <path d="M 104 154 L 104 186 L 128 170 Z" fill={FILL} stroke={dBar ? HI : '#4d6a82'} strokeWidth={2.2} strokeLinejoin="round" />
      <circle cx={134} cy={170} r={6} fill={DARK} stroke={dBar ? HI : '#4d6a82'} strokeWidth={2.2} />
      <text x={116} y={175} textAnchor="middle" fontSize={10} fontWeight={700} fill={dBar ? HI : '#7b95ab'} fontFamily={MONO}>
        1
      </text>
      <Wire d="M 140 170 H 164 A 8 8 0 0 0 180 170 H 188 V 190 H 204" on={dBar} />

      {/* AND gates */}
      <AndGate x={204} y={110} high={sAnd} />
      <AndGate x={204} y={200} high={rAnd} />

      {/* S / R into latch */}
      <Wire d="M 250 110 H 392" on={sAnd} />
      <Wire d="M 250 200 H 392" on={rAnd} />

      {/* latch core */}
      <rect
        x={392}
        y={68}
        width={112}
        height={172}
        rx={16}
        fill={FILL}
        stroke={q ? HI : '#3f5d75'}
        strokeWidth={2.2}
      />
      <text x={448} y={142} textAnchor="middle" fontSize={18} fontWeight={800} fill={q ? '#ffd0bd' : '#dbe7f1'} fontFamily={MONO}>
        SR
      </text>
      <text x={448} y={161} textAnchor="middle" fontSize={10.5} fill="#93aec3">
        {l('锁存器', 'Latch', 'ラッチ', '래치')}
      </text>
      <circle cx={436} cy={180} r={4} fill={q ? HI : '#3b5368'} />
      <text x={446} y={184} fontSize={11} fontWeight={700} fill={q ? HI : '#8aa3b8'} fontFamily={MONO}>
        Q={q ? '1' : '0'}
      </text>

      {/* outputs */}
      <Wire d="M 504 110 H 574" on={q} />
      <Wire d="M 504 200 H 574" on={qn} />
      <text x={562} y={101} textAnchor="end" fontSize={11} fontWeight={700} fill="#cfe0ee" fontFamily={MONO}>
        Q
      </text>
      <text x={562} y={191} textAnchor="end" fontSize={11} fontWeight={700} fill="#cfe0ee" fontFamily={MONO}>
        Q&apos;
      </text>
      <BitPill x={574} y={97} w={40} h={26} on={q} />
      <BitPill x={574} y={187} w={40} h={26} on={qn} />

      {/* small pin labels */}
      <text x={384} y={102} textAnchor="end" fontSize={10} fontWeight={700} fill={sAnd ? HI : '#7b95ab'} fontFamily={MONO}>
        S
      </text>
      <text x={384} y={192} textAnchor="end" fontSize={10} fontWeight={700} fill={rAnd ? HI : '#7b95ab'} fontFamily={MONO}>
        R
      </text>

      {/* input badges & labels */}
      <text x={44} y={80} textAnchor="middle" fontSize={11} fontWeight={700} fill="#cfe0ee" fontFamily={MONO}>
        D
      </text>
      <BitPill x={22} y={87} w={44} h={26} on={d} />
      <text x={44} y={261} textAnchor="middle" fontSize={11} fontWeight={700} fill="#cfe0ee" fontFamily={MONO}>
        EN
      </text>
      <BitPill x={22} y={267} w={44} h={26} on={en} />
      <text x={100} y={191} textAnchor="middle" fontSize={10} fill="#7b95ab" fontFamily={MONO}>
        D&apos; = {dBar ? '1' : '0'}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Static illustrative timing diagram for the D latch                  */
/* ------------------------------------------------------------------ */

function buildHighSegments(segments: [number, number][], yHigh: number, yLow: number, x0: number, x1: number) {
  let d = `M ${x0} ${yLow}`;
  for (const [a, b] of segments) {
    const xa = x0 + (a / 10) * (x1 - x0);
    const xb = x0 + (b / 10) * (x1 - x0);
    d += ` L ${xa} ${yLow} L ${xa} ${yHigh} L ${xb} ${yHigh} L ${xb} ${yLow}`;
  }
  d += ` L ${x1} ${yLow}`;
  return d;
}

export function DLatchTiming({ l }: { l: LFn }) {
  const x0 = 48;
  const x1 = 548;
  const rows = [26, 72, 118];
  const xp = (t: number) => x0 + (t / 10) * (x1 - x0);
  const en: [number, number][] = [
    [1.0, 3.0],
    [5.2, 6.4],
  ];
  const dSeg: [number, number][] = [
    [0.4, 1.8],
    [4.0, 7.2],
    [8.4, 10],
  ];
  const qSeg: [number, number][] = [
    [1.0, 1.8],
    [5.2, 10],
  ];
  const transparent: [number, number][] = [
    [1.0, 3.0],
    [5.2, 6.4],
  ];
  const labels: { t: number; text: string; color: string }[] = [
    { t: 2.0, text: l('透明', 'Transparent', '透明', '투명'), color: '#0b7d79' },
    { t: 4.1, text: l('锁存', 'Hold', '保持', '유지'), color: '#7a8a97' },
    { t: 5.8, text: l('透明', 'Transparent', '透明', '투명'), color: '#0b7d79' },
    { t: 8.2, text: l('锁存', 'Hold', '保持', '유지'), color: '#7a8a97' },
  ];
  return (
    <svg viewBox="0 0 560 178" className="h-auto w-full" role="img" aria-label="D latch timing illustration">
      {transparent.map(([a, b], i) => (
        <rect
          key={i}
          x={xp(a)}
          y={16}
          width={xp(b) - xp(a)}
          height={148}
          fill="rgba(11,125,121,0.08)"
          stroke="rgba(11,125,121,0.25)"
          strokeDasharray="3 4"
          rx={4}
        />
      ))}
      {labels.map((lb, i) => (
        <text key={i} x={xp(lb.t)} y={11} textAnchor="middle" fontSize={10} fontWeight={700} fill={lb.color}>
          {lb.text}
        </text>
      ))}
      {(
        [
          ['EN', en, '#0b7d79'],
          ['D', dSeg, '#3d5bd9'],
          ['Q', qSeg, '#ee5b2b'],
        ] as [string, [number, number][], string][]
      ).map(([name, seg, color], i) => (
        <g key={name}>
          <text x={x0 - 10} y={rows[i] + 24} textAnchor="end" fontSize={11} fontWeight={800} fill="#0c1a26" fontFamily={MONO}>
            {name}
          </text>
          <line x1={x0} x2={x1} y1={rows[i] + 32} y2={rows[i] + 32} stroke="rgba(12,26,38,0.08)" />
          <path
            d={buildHighSegments(seg, rows[i] + 6, rows[i] + 32, x0, x1)}
            fill="none"
            stroke={color}
            strokeWidth={2.4}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Shared table primitives                                             */
/* ------------------------------------------------------------------ */

const thCls =
  'px-2.5 py-2 text-left text-[10px] font-bold uppercase tracking-wider text-ink/45 whitespace-nowrap';
const tdCls = 'px-2.5 py-2 font-mono text-[13px] font-semibold text-ink/80 whitespace-nowrap';

/* ------------------------------------------------------------------ */
/* SR latch view                                                       */
/* ------------------------------------------------------------------ */

function SrLatchView({ l }: { l: LFn }) {
  const [st, setSt] = useState<SrState>({ s: false, r: false, q: false, racy: false, raceSeq: 0 });
  const invalid = st.s && st.r;
  const q = st.q;
  const qn = invalid ? false : !st.q;
  const mode: 'hold' | 'reset' | 'set' | 'forbidden' | 'race' = invalid
    ? 'forbidden'
    : st.racy
      ? 'race'
      : st.s
        ? 'set'
        : st.r
          ? 'reset'
          : 'hold';
  const modeLabel = {
    hold: l('保持 · 记忆状态', 'Hold · memory', '保持 · 記憶', '유지 · 기억'),
    set: l('置位 · Q=1', 'Set · Q=1', 'セット · Q=1', '세트 · Q=1'),
    reset: l('复位 · Q=0', 'Reset · Q=0', 'リセット · Q=0', '리셋 · Q=0'),
    forbidden: l('禁止状态 S=R=1', 'Forbidden S=R=1', '禁止状態 S=R=1', '금지 상태 S=R=1'),
    race: l('竞态释放', 'Race on release', '競合 (レース)', '경합 (레이스)'),
  }[mode];
  const modeTone: 'neutral' | 'good' | 'warn' | 'info' = invalid || st.racy ? 'warn' : mode === 'set' ? 'good' : mode === 'reset' ? 'info' : 'neutral';
  const currentRow = invalid ? 3 : st.s ? 2 : st.r ? 1 : 0;

  const apply = (s: boolean, r: boolean) => setSt((p) => nextSr(p, s, r));

  const rows: { s: string; r: string; qp: string; qnp: string; fn: string; danger?: boolean }[] = [
    { s: '0', r: '0', qp: "Q₀", qnp: "Q'₀", fn: l('保持（记忆）', 'Hold (memory)', '保持（記憶）', '유지(기억)') },
    { s: '0', r: '1', qp: '0', qnp: '1', fn: l('复位 Reset', 'Reset', 'リセット', '리셋') },
    { s: '1', r: '0', qp: '1', qnp: '0', fn: l('置位 Set', 'Set', 'セット', '세트') },
    { s: '1', r: '1', qp: '0', qnp: '0', fn: l('禁止（竞态）', 'Forbidden (race)', '禁止（競合）', '금지(경합)'), danger: true },
  ];

  const bigBtn = (active: boolean) =>
    cn(
      'group rounded-2xl border p-4 text-left transition-all active:scale-[0.98]',
      active
        ? 'border-signal bg-signal text-white shadow-[0_12px_26px_-14px_rgba(238,91,43,0.9)]'
        : 'border-ink/12 bg-white text-ink hover:border-ink/30',
    );

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">
            {l('时序逻辑 · 交互实验 01', 'Sequential Logic · Interactive Lab 01', '順序回路 · 実験 01', '순차 논리 · 실험 01')}
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {l('SR 锁存器', 'SR Latch', 'SR ラッチ', 'SR 래치')}
          </h2>
          <p className="mt-1 text-sm text-ink/60">
            {l(
              '两个 NOR 门交叉耦合，构成 1 位双稳态记忆单元。',
              'Two cross-coupled NOR gates form a 1-bit bistable memory cell.',
              '2 つの NOR ゲートを交差結合した 1 ビット双安定メモリ。',
              '두 NOR 게이트를 교차 결합한 1비트 쌍안정 메모리.',
            )}
          </p>
        </div>
        <StatusPill tone={modeTone}>{modeLabel}</StatusPill>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: schematic */}
        <div className="space-y-4">
          <div className="blueprint-fine overflow-hidden rounded-2xl border border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/60">
                  {l('交叉耦合 NOR · 实时', 'Cross-coupled NOR · live', '交差結合 NOR · リアルタイム', '교차 결합 NOR · 실시간')}
                </span>
              </div>
              <span className="font-mono text-[10px] text-paper/40">LATCH · SR</span>
            </div>
            <div className="px-3 pb-2 pt-3 sm:px-5">
              <SrDiagram s={st.s} r={st.r} q={q} qn={qn} invalid={invalid} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 font-mono text-[11px] text-paper/60">
              <span>
                Q = <span className="text-[#ff9c7c]">(R + Q&apos;)</span>&apos;
              </span>
              <span>
                Q&apos; = <span className="text-[#ff9c7c]">(S + Q)</span>&apos;
              </span>
              <span className="text-paper/35">{l('高电平 = 橙色', 'HIGH = orange', 'H = オレンジ', 'HIGH = 주황')}</span>
            </div>
          </div>

          {invalid ? (
            <div className="rounded-2xl border border-[#b23a1b]/25 bg-[#fde5df] p-4 text-xs leading-relaxed text-[#7f2810]">
              <div className="mb-1 flex items-center gap-2 text-[13px] font-bold">
                <span className="inline-block h-2 w-2 rounded-full bg-[#b23a1b]" />
                {l('禁止状态：S = R = 1', 'Forbidden state: S = R = 1', '禁止状態：S = R = 1', '금지 상태: S = R = 1')}
              </div>
              {l(
                '两个 NOR 门输出都被强制为 0（Q = Q\u2032 = 0），破坏互补关系。此时若同时把 S、R 释放回 0，两门会争相翻转，最终停在 Q=0 还是 Q=1 取决于门延迟失配 —— 这就是竞态（race）。',
                'Both NOR outputs are forced to 0 (Q = Q\u2032 = 0), breaking complementarity. If S and R are then released to 0 together, both gates race to flip; whether Q ends at 0 or 1 depends on gate-delay mismatch — a race condition.',
                '両方の NOR 出力が 0 に固定され（Q = Q\u2032 = 0）、相補関係が崩れます。そのまま S=R=0 に戻すと 2 つのゲートが競合して反転し、Q が 0 か 1 かは遅延のばらつき次第です（レース）。',
                '두 NOR 출력이 모두 0으로 강제되어(Q = Q\u2032 = 0) 상보 관계가 깨집니다. 이 상태에서 S=R=0으로 동시에 풀면 두 게이트가 경쟁하며, Q가 0인지 1인지는 지연 편차에 따라 달라집니다(레이스).',
              )}
            </div>
          ) : st.racy ? (
            <div className="rounded-2xl border border-[#b45309]/25 bg-[#fdf1d7] p-4 text-xs leading-relaxed text-[#7c4a06]">
              <div className="mb-1 flex items-center gap-2 text-[13px] font-bold">
                <span className="inline-block h-2 w-2 rounded-full bg-[#b45309]" />
                {l('竞态释放：S=R=1 → S=R=0', 'Race on release: S=R=1 → S=R=0', '競合解放：S=R=1 → S=R=0', '경합 해제: S=R=1 → S=R=0')}
              </div>
              {l(
                `本次仿真随机（交替）停在 Q=${st.q ? '1' : '0'}；真实芯片的结果不可预测，可能为 0，也可能为 1。再试一次“释放 S=R=0”，结果会翻转。`,
                `This simulation settled at Q=${st.q ? '1' : '0'} (deterministic alternation); on real hardware the result is unpredictable — it could be 0 or 1. Press “Release S=R=0” again and the outcome flips.`,
                `このシミュレーションでは Q=${st.q ? '1' : '0'} に落ち着きました（交互に切替）。実物では 0 か 1 か予測できません。「S=R=0 に解放」をもう一度押すと結果が反転します。`,
                `이 시뮬레이션은 Q=${st.q ? '1' : '0'}로 정해졌습니다(교대로 전환). 실제 칩에서는 0 또는 1로 예측할 수 없습니다. “S=R=0 해제”를 다시 누르면 결과가 뒤집힙니다.`,
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-ink/10 bg-white/60 p-4 text-xs leading-relaxed text-ink/65">
              {mode === 'hold'
                ? l(
                    'S=R=0：两个输入都不起作用，交叉反馈把当前状态锁住 —— 这就是“记忆”。',
                    'S=R=0: neither input acts; the cross-coupled feedback locks the current state — this is memory.',
                    'S=R=0：どちらの入力も作用せず、交差帰還が現在の状態を保持します — これが「記憶」です。',
                    'S=R=0: 두 입력 모두 작동하지 않고 교차 궤환이 현재 상태를 붙잡습니다 — 이것이 기억입니다.',
                  )
                : mode === 'set'
                  ? l(
                      'S=1, R=0：G2 输出 Q\u2032 被拉低到 0，G1 两个输入都为 0 → Q=1。即使 S 回到 0，Q 仍保持 1。',
                      'S=1, R=0: G2 forces Q\u2032 to 0, so both inputs of G1 are 0 → Q=1. Q keeps 1 after S returns to 0.',
                      'S=1, R=0：G2 の出力 Q\u2032 が 0 になり、G1 の入力が両方 0 → Q=1。S を 0 に戻しても Q=1 を保持します。',
                      'S=1, R=0: G2가 Q\u2032를 0으로 만들어 G1의 두 입력이 모두 0 → Q=1. S가 0으로 돌아가도 Q=1을 유지합니다.',
                    )
                  : l(
                      'S=0, R=1：G1 输出 Q 被拉低到 0，G2 两个输入都为 0 → Q\u2032=1。即使 R 回到 0，Q 仍保持 0。',
                      'S=0, R=1: G1 forces Q to 0, so both inputs of G2 are 0 → Q\u2032=1. Q keeps 0 after R returns to 0.',
                      'S=0, R=1：G1 の出力 Q が 0 になり、G2 の入力が両方 0 → Q\u2032=1。R を 0 に戻しても Q=0 を保持します。',
                      'S=0, R=1: G1이 Q를 0으로 만들어 G2의 두 입력이 모두 0 → Q\u2032=1. R이 0으로 돌아가도 Q=0을 유지합니다.',
                    )}
            </div>
          )}

          <div className="card p-5">
            <div className="eyebrow mb-2">{l('状态记忆', 'State memory', '状態記憶', '상태 기억')}</div>
            <h3 className="font-display text-lg font-bold text-ink">
              {l('为什么能记住 1 位？', 'Why can it remember one bit?', 'なぜ 1 ビットを記憶できる？', '왜 1비트를 기억할까?')}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              {l(
                '每个门的输出都接到另一个门的输入，形成正反馈环路。环路有两个稳定平衡点：Q=1、Q\u2032=0（置位态）和 Q=0、Q\u2032=1（复位态）。S=R=0 时环路自锁，电路停在上一次写入的状态，直到 S 或 R 再次把它“推”到另一个平衡点。',
                'Each gate feeds its output back to the other gate, forming a positive-feedback loop with two stable equilibria: Q=1, Q\u2032=0 (set) and Q=0, Q\u2032=1 (reset). With S=R=0 the loop latches and holds whichever state was written last, until S or R pushes it to the other equilibrium.',
                '各ゲートの出力が相手の入力に戻る正帰還ループを形成し、Q=1・Q\u2032=0（セット）と Q=0・Q\u2032=1（リセット）の 2 つの安定点を持ちます。S=R=0 ではループが自己保持し、最後に書き込まれた状態を保ちます。',
                '각 게이트의 출력이 다른 게이트의 입력으로 되돌아가는 정궤환 루프를 이루어 Q=1, Q\u2032=0(세트)과 Q=0, Q\u2032=1(리셋)의 두 안정 상태가 있습니다. S=R=0이면 루프가 스스로를 잠가 마지막으로 기록된 상태를 유지합니다.',
              )}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-signal/20 bg-signal/[0.06] px-3 py-2">
                <div className="font-mono text-[11px] font-bold text-signal-dark">Q=1 · Q&apos;=0</div>
                <div className="text-[11px] text-ink/55">{l('置位态：S 曾为 1', 'Set state: S was 1', 'セット状態：S が 1 だった', '세트 상태: S가 1이었음')}</div>
              </div>
              <div className="rounded-xl border border-logic/20 bg-logic/[0.05] px-3 py-2">
                <div className="font-mono text-[11px] font-bold text-logic-dark">Q=0 · Q&apos;=1</div>
                <div className="text-[11px] text-ink/55">{l('复位态：R 曾为 1', 'Reset state: R was 1', 'リセット状態：R が 1 だった', '리셋 상태: R이 1이었음')}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: controls + truth table */}
        <div className="space-y-5">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="eyebrow">{l('输入控制', 'Inputs', '入力', '입력')}</div>
              <span className="font-mono text-[10px] text-ink/40">S · R → Q · Q&apos;</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => apply(!st.s, st.r)}
                aria-pressed={st.s}
                className={bigBtn(st.s)}
              >
                <div className="flex items-center justify-between">
                  <span className={cn('font-mono text-2xl font-extrabold leading-none', st.s ? 'text-white' : 'text-ink')}>S</span>
                  <span className={cn('rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold', st.s ? 'bg-white/20 text-white' : 'bg-ink/[0.06] text-ink/45')}>
                    {st.s ? '1' : '0'}
                  </span>
                </div>
                <div className={cn('mt-2 text-xs font-semibold', st.s ? 'text-white/95' : 'text-ink/75')}>
                  {l('置位 Set', 'Set', 'セット', '세트')}
                </div>
                <div className={cn('mt-0.5 text-[11px] leading-snug', st.s ? 'text-white/75' : 'text-ink/45')}>
                  {l('S=1 令 Q=1', 'S=1 forces Q=1', 'S=1 で Q=1', 'S=1이면 Q=1')}
                </div>
              </button>
              <button
                type="button"
                onClick={() => apply(st.s, !st.r)}
                aria-pressed={st.r}
                className={bigBtn(st.r)}
              >
                <div className="flex items-center justify-between">
                  <span className={cn('font-mono text-2xl font-extrabold leading-none', st.r ? 'text-white' : 'text-ink')}>R</span>
                  <span className={cn('rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold', st.r ? 'bg-white/20 text-white' : 'bg-ink/[0.06] text-ink/45')}>
                    {st.r ? '1' : '0'}
                  </span>
                </div>
                <div className={cn('mt-2 text-xs font-semibold', st.r ? 'text-white/95' : 'text-ink/75')}>
                  {l('复位 Reset', 'Reset', 'リセット', '리셋')}
                </div>
                <div className={cn('mt-0.5 text-[11px] leading-snug', st.r ? 'text-white/75' : 'text-ink/45')}>
                  {l('R=1 令 Q=0', 'R=1 forces Q=0', 'R=1 で Q=0', 'R=1이면 Q=0')}
                </div>
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => apply(false, false)} className="btn-outline btn-sm">
                {invalid
                  ? l('释放 S=R=0（观察竞态）', 'Release S=R=0 (watch the race)', 'S=R=0 に解放（競合を観察）', 'S=R=0 해제(경합 관찰)')
                  : l('S=R=0（保持）', 'S=R=0 (hold)', 'S=R=0（保持）', 'S=R=0(유지)')}
              </button>
              <button
                type="button"
                onClick={() => setSt({ s: false, r: false, q: false, racy: false, raceSeq: 0 })}
                className="btn-ghost btn-sm"
              >
                {l('初始复位 Q=0', 'Reset state Q=0', '初期リセット Q=0', '초기 리셋 Q=0')}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className={cn('rounded-xl border px-3 py-3 transition-colors', invalid ? 'border-[#b23a1b]/30 bg-[#fde5df]' : 'border-ink/10 bg-white/75')}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">Q</span>
                  <Led on={q} color="#ee5b2b" size={13} />
                </div>
                <div className={cn('mt-1 font-mono text-4xl font-extrabold leading-none', q ? 'text-signal-dark' : 'text-ink/35')}>
                  {q ? '1' : '0'}
                </div>
              </div>
              <div className={cn('rounded-xl border px-3 py-3 transition-colors', invalid ? 'border-[#b23a1b]/30 bg-[#fde5df]' : 'border-ink/10 bg-white/75')}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">Q&apos;</span>
                  <Led on={qn} color="#0b7d79" size={13} />
                </div>
                <div className={cn('mt-1 font-mono text-4xl font-extrabold leading-none', qn ? 'text-current-dark' : 'text-ink/35')}>
                  {qn ? '1' : '0'}
                </div>
              </div>
            </div>
            {invalid ? (
              <div className="mt-2 flex items-center gap-2 rounded-lg bg-[#fde5df] px-3 py-2 text-[11px] font-semibold text-[#8a2c12]">
                <span className="font-mono">Q = Q&apos; = 0</span>
                <span className="opacity-70">{l('互补关系被破坏', 'complementarity broken', '相補関係が崩壊', '상보 관계 붕괴')}</span>
              </div>
            ) : null}
          </div>

          <div className="card overflow-hidden">
            <div className="flex items-center justify-between px-5 pb-3 pt-5">
              <div>
                <div className="eyebrow">{l('特性表', 'Function table', '機能表', '기능표')}</div>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{l('NOR 锁存器真值表', 'NOR latch truth table', 'NOR ラッチの真理値表', 'NOR 래치 진리표')}</h3>
              </div>
              <span className="font-mono text-[10px] text-ink/40">Q₀ = {l('原状态', 'previous Q', '前の状態', '이전 상태')}</span>
            </div>
            <div className="overflow-x-auto px-3 pb-3">
              <table className="w-full border-separate border-spacing-0 text-sm">
                <thead>
                  <tr>
                    <th className={cn(thCls, 'rounded-l-lg bg-ink/[0.04]')}>S</th>
                    <th className={cn(thCls, 'bg-ink/[0.04]')}>R</th>
                    <th className={cn(thCls, 'bg-ink/[0.04]')}>Q⁺</th>
                    <th className={cn(thCls, 'bg-ink/[0.04]')}>Q&apos;⁺</th>
                    <th className={cn(thCls, 'rounded-r-lg bg-ink/[0.04]')}>{l('功能', 'Action', '機能', '동작')}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => {
                    const active = i === currentRow;
                    return (
                      <tr key={i} className={cn('transition-colors', active && (row.danger ? 'bg-[#fde5df]' : 'bg-signal/[0.08]'))}>
                        <td className={cn(tdCls, 'border-t border-ink/[0.06]', active && 'text-signal-dark')}>{row.s}</td>
                        <td className={cn(tdCls, 'border-t border-ink/[0.06]', active && 'text-signal-dark')}>{row.r}</td>
                        <td className={cn(tdCls, 'border-t border-ink/[0.06]', active && 'text-signal-dark')}>{row.qp}</td>
                        <td className={cn(tdCls, 'border-t border-ink/[0.06]', active && 'text-signal-dark')}>{row.qnp}</td>
                        <td
                          className={cn(
                            'whitespace-nowrap border-t border-ink/[0.06] px-2.5 py-2 text-xs font-semibold',
                            row.danger ? 'text-[#b23a1b]' : active ? 'text-signal-dark' : 'text-ink/65',
                          )}
                        >
                          {row.fn}
                          {active ? <span className="ml-1.5 font-mono text-[10px] opacity-70">◀</span> : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="border-t border-ink/[0.07] px-5 py-3 text-[11px] leading-relaxed text-ink/50">
              {l(
                'S=R=0 时 Q⁺ 取决于原状态 Q₀：这正是“记忆”的来源。S=R=1 时两输出同为 0，释放时发生竞态。',
                'For S=R=0, Q⁺ depends on the previous state Q₀ — that is memory. For S=R=1 both outputs are 0 and releasing causes a race.',
                'S=R=0 のとき Q⁺ は前の状態 Q₀ に依存します（記憶）。S=R=1 では両出力が 0 になり、解放時に競合します。',
                'S=R=0일 때 Q⁺는 이전 상태 Q₀에 따라 달라집니다(기억). S=R=1이면 두 출력이 0이 되고 해제 시 경합이 발생합니다.',
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* D latch view                                                        */
/* ------------------------------------------------------------------ */

interface DState {
  d: boolean;
  en: boolean;
  q: boolean;
}

function DLatchView({ l }: { l: LFn }) {
  const [st, setSt] = useState<DState>({ d: false, en: false, q: false });
  const qn = !st.q;

  const toggleD = () =>
    setSt((p) => {
      const d = !p.d;
      return { d, en: p.en, q: p.en ? d : p.q };
    });
  const toggleEn = () =>
    setSt((p) => {
      const en = !p.en;
      return { d: p.d, en, q: en ? p.d : p.q };
    });

  // rows: 0 = hold (EN=0), 1 = transparent D=0, 2 = transparent D=1
  const currentRow = st.en ? (st.d ? 2 : 1) : 0;
  const rows: { en: string; d: string; qp: string; fn: string }[] = [
    { en: '0', d: '×', qp: 'Q₀', fn: l('保持 Hold（锁存）', 'Hold (latched)', '保持（ラッチ）', '유지(래치)') },
    { en: '1', d: '0', qp: '0', fn: l('透明：Q 跟随 D', 'Transparent: Q follows D', '透明：Q は D に追従', '투명: Q가 D를 따름') },
    { en: '1', d: '1', qp: '1', fn: l('透明：Q 跟随 D', 'Transparent: Q follows D', '透明：Q は D に追従', '투명: Q가 D를 따름') },
  ];

  const bigBtn = (active: boolean, tone: 'signal' | 'current') =>
    cn(
      'group rounded-2xl border p-4 text-left transition-all active:scale-[0.98]',
      active
        ? tone === 'signal'
          ? 'border-signal bg-signal text-white shadow-[0_12px_26px_-14px_rgba(238,91,43,0.9)]'
          : 'border-current bg-current text-white shadow-[0_12px_26px_-14px_rgba(11,125,121,0.9)]'
        : 'border-ink/12 bg-white text-ink hover:border-ink/30',
    );

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">
            {l('时序逻辑 · 交互实验 02', 'Sequential Logic · Interactive Lab 02', '順序回路 · 実験 02', '순차 논리 · 실험 02')}
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {l('门控 D 锁存器', 'Gated D Latch', 'ゲート付き D ラッチ', '게이트형 D 래치')}
          </h2>
          <p className="mt-1 text-sm text-ink/60">
            {l(
              '在 SR 锁存器前加两个与门和一个反相器：单根 D 线，再也不会出现 S=R=1。',
              'An SR latch preceded by two AND gates and an inverter: a single D line, and S=R=1 can never happen.',
              'SR ラッチの前に AND 2 個とインバータを付けると、入力は D 1 本だけになり S=R=1 は起こりません。',
              'SR 래치 앞에 AND 게이트 2개와 인버터를 두면 입력이 D 하나뿐이라 S=R=1이 절대 생기지 않습니다.',
            )}
          </p>
        </div>
        <StatusPill tone={st.en ? 'info' : 'neutral'}>
          {st.en
            ? l('透明 Transparent · EN=1', 'Transparent · EN=1', '透明 · EN=1', '투명 · EN=1')
            : l('锁存 Latched · EN=0', 'Latched · EN=0', 'ラッチ · EN=0', '래치 · EN=0')}
        </StatusPill>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: schematic + timing */}
        <div className="space-y-4">
          <div className="blueprint-fine overflow-hidden rounded-2xl border border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/60">
                  {l('门控 D 锁存器 · 实时', 'Gated D latch · live', 'ゲート付き D ラッチ · リアルタイム', '게이트형 D 래치 · 실시간')}
                </span>
              </div>
              <span className="font-mono text-[10px] text-paper/40">LATCH · D</span>
            </div>
            <div className="px-3 pb-2 pt-3 sm:px-5">
              <DDiagram d={st.d} en={st.en} q={st.q} l={l} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 font-mono text-[11px] text-paper/60">
              <span>
                S = <span className="text-[#ff9c7c]">EN·D</span>
              </span>
              <span>
                R = <span className="text-[#ff9c7c]">EN·D&apos;</span>
              </span>
              <span className="text-paper/35">
                {l('橙色 = 信号 1 · 青色 = 使能', 'Orange = logic 1 · teal = enable', 'オレンジ = 1 · シアン = イネーブル', '주황 = 논리 1 · 청록 = 인에이블')}
              </span>
            </div>
          </div>

          <div className="card p-5">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="eyebrow">{l('电平敏感', 'Level-sensitive', 'レベル感知', '레벨 감지')}</div>
                <h3 className="mt-1 font-display text-base font-bold text-ink">
                  {l('典型时序：EN 高电平透明，低电平锁存', 'Typical timing: transparent while EN=1, latched while EN=0', '典型的な波形：EN=1 で透明、EN=0 でラッチ', '전형적 타이밍: EN=1이면 투명, EN=0이면 래치')}
                </h3>
              </div>
              <span className="chip">{l('示意波形', 'Illustrative', '模式図', '예시 파형')}</span>
            </div>
            <DLatchTiming l={l} />
            <p className="mt-1 text-xs leading-relaxed text-ink/55">
              {l(
                'EN=1 的整段时间里 Q 一直“透明”地跟随 D；EN 变 0 后，D 再怎么跳变也被忽略，Q 保持锁存前的值。因此 D 锁存器是电平敏感器件，不是边沿触发器。',
                'While EN=1, Q transparently follows D the whole time. Once EN goes low, any further D transitions are ignored and Q holds the value present at the latch instant. A D latch is therefore level-sensitive, not edge-triggered.',
                'EN=1 の間、Q は D にそのまま追従します。EN が 0 になると D の変化は無視され、Q はラッチした瞬間の値を保持します。D ラッチはレベル感知であり、エッジトリガではありません。',
                'EN=1인 동안 Q는 D를 계속 따라갑니다. EN이 0이 되면 이후 D의 변화는 무시되고 Q는 래치된 값을 유지합니다. 따라서 D 래치는 레벨 감지 소자이며 에지 트리거가 아닙니다.',
              )}
            </p>
          </div>
        </div>

        {/* Right: controls + table + notes */}
        <div className="space-y-5">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="eyebrow">{l('输入控制', 'Inputs', '入力', '입력')}</div>
              <span className="font-mono text-[10px] text-ink/40">D · EN → Q</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={toggleD} aria-pressed={st.d} className={bigBtn(st.d, 'signal')}>
                <div className="flex items-center justify-between">
                  <span className={cn('font-mono text-2xl font-extrabold leading-none', st.d ? 'text-white' : 'text-ink')}>D</span>
                  <span className={cn('rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold', st.d ? 'bg-white/20 text-white' : 'bg-ink/[0.06] text-ink/45')}>
                    {st.d ? '1' : '0'}
                  </span>
                </div>
                <div className={cn('mt-2 text-xs font-semibold', st.d ? 'text-white/95' : 'text-ink/75')}>
                  {l('数据 D', 'Data D', 'データ D', '데이터 D')}
                </div>
                <div className={cn('mt-0.5 text-[11px] leading-snug', st.d ? 'text-white/75' : 'text-ink/45')}>
                  {l('EN=1 时 Q=D', 'Q=D when EN=1', 'EN=1 で Q=D', 'EN=1이면 Q=D')}
                </div>
              </button>
              <button type="button" onClick={toggleEn} aria-pressed={st.en} className={bigBtn(st.en, 'current')}>
                <div className="flex items-center justify-between">
                  <span className={cn('font-mono text-2xl font-extrabold leading-none', st.en ? 'text-white' : 'text-ink')}>EN</span>
                  <span className={cn('rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold', st.en ? 'bg-white/20 text-white' : 'bg-ink/[0.06] text-ink/45')}>
                    {st.en ? '1' : '0'}
                  </span>
                </div>
                <div className={cn('mt-2 text-xs font-semibold', st.en ? 'text-white/95' : 'text-ink/75')}>
                  {l('使能 Enable', 'Enable', 'イネーブル', '인에이블')}
                </div>
                <div className={cn('mt-0.5 text-[11px] leading-snug', st.en ? 'text-white/75' : 'text-ink/45')}>
                  {st.en ? l('1 = 透明，Q 跟随 D', '1 = transparent, Q follows D', '1 = 透明、Q は D に追従', '1 = 투명, Q가 D를 따름') : l('0 = 锁存，Q 保持', '0 = latched, Q holds', '0 = ラッチ、Q を保持', '0 = 래치, Q 유지')}
                </div>
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSt((p) => ({ d: p.d, en: false, q: p.q }))}
                className="btn-outline btn-sm"
              >
                {l('EN=0：锁存当前 Q', 'EN=0: latch Q now', 'EN=0：現在の Q をラッチ', 'EN=0: 현재 Q 래치')}
              </button>
              <button type="button" onClick={() => setSt({ d: false, en: false, q: false })} className="btn-ghost btn-sm">
                {l('初始复位 Q=0', 'Reset Q=0', '初期リセット Q=0', '초기 리셋 Q=0')}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-ink/10 bg-white/75 px-3 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">Q</span>
                  <Led on={st.q} color="#ee5b2b" size={13} />
                </div>
                <div className={cn('mt-1 font-mono text-4xl font-extrabold leading-none', st.q ? 'text-signal-dark' : 'text-ink/35')}>
                  {st.q ? '1' : '0'}
                </div>
              </div>
              <div className="rounded-xl border border-ink/10 bg-white/75 px-3 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">Q&apos;</span>
                  <Led on={qn} color="#0b7d79" size={13} />
                </div>
                <div className={cn('mt-1 font-mono text-4xl font-extrabold leading-none', qn ? 'text-current-dark' : 'text-ink/35')}>
                  {qn ? '1' : '0'}
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-ink/[0.035] px-3 py-2 text-[11px] leading-snug text-ink/60">
              <span className={cn('inline-block h-2 w-2 shrink-0 rounded-full', st.en ? 'bg-current' : 'bg-ink/30')} />
              {st.en
                ? l('EN=1：两个与门打开，S=D、R=D\u2032，SR 锁存器被 D 驱动 → Q=D。', 'EN=1: both AND gates are open, S=D and R=D\u2032, so the SR latch is driven by D → Q=D.', 'EN=1：AND が開き S=D、R=D\u2032 となり SR ラッチが D で駆動 → Q=D。', 'EN=1: 두 AND가 열려 S=D, R=D\u2032가 되고 SR 래치가 D로 구동 → Q=D.')
                : l('EN=0：两个与门输出恒为 0（S=R=0），SR 锁存器保持 Q 不变。', 'EN=0: both AND outputs are 0 (S=R=0), so the SR latch holds Q unchanged.', 'EN=0：AND の出力は常に 0（S=R=0）なので、SR ラッチは Q を保持します。', 'EN=0: 두 AND 출력이 항상 0(S=R=0)이므로 SR 래치가 Q를 유지합니다.')}
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="flex items-center justify-between px-5 pb-3 pt-5">
              <div>
                <div className="eyebrow">{l('功能表', 'Function table', '機能表', '기능표')}</div>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{l('D 锁存器状态表', 'D latch state table', 'D ラッチの状態表', 'D 래치 상태표')}</h3>
              </div>
              <span className="font-mono text-[10px] text-ink/40">Q₀ = {l('原状态', 'previous Q', '前の状態', '이전 상태')}</span>
            </div>
            <div className="overflow-x-auto px-3 pb-3">
              <table className="w-full border-separate border-spacing-0 text-sm">
                <thead>
                  <tr>
                    <th className={cn(thCls, 'rounded-l-lg bg-ink/[0.04]')}>EN</th>
                    <th className={cn(thCls, 'bg-ink/[0.04]')}>D</th>
                    <th className={cn(thCls, 'bg-ink/[0.04]')}>Q⁺</th>
                    <th className={cn(thCls, 'rounded-r-lg bg-ink/[0.04]')}>{l('工作模式', 'Mode', '動作', '모드')}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => {
                    const active = i === currentRow;
                    return (
                      <tr key={i} className={cn(active && 'bg-signal/[0.08]')}>
                        <td className={cn(tdCls, 'border-t border-ink/[0.06]', active && 'text-signal-dark')}>{row.en}</td>
                        <td className={cn(tdCls, 'border-t border-ink/[0.06]', active && 'text-signal-dark')}>{row.d}</td>
                        <td className={cn(tdCls, 'border-t border-ink/[0.06]', active && 'text-signal-dark')}>{row.qp}</td>
                        <td className={cn('whitespace-nowrap border-t border-ink/[0.06] px-2.5 py-2 text-xs font-semibold', active ? 'text-signal-dark' : 'text-ink/65')}>
                          {row.fn}
                          {active ? <span className="ml-1.5 font-mono text-[10px] opacity-70">◀</span> : null}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card p-5">
            <div className="eyebrow mb-2">{l('设计要点', 'Design notes', '設計のポイント', '설계 포인트')}</div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-ink/70">
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                <span>
                  <strong className="font-semibold text-ink">{l('D\u2032 反相支路', 'The D\u2032 inverter branch', 'D\u2032 の反相支路', 'D\u2032 반전 가지')}</strong>
                  {' — '}
                  {l('保证 S 与 R 永远互补，从根本上消除 S=R=1 的禁止状态。', 'keeps S and R complementary, eliminating the forbidden S=R=1 state entirely.', 'により S と R が常に相補となり、S=R=1 の禁止状態を根本から排除します。', '덕분에 S와 R이 항상 상보 관계가 되어 S=R=1 금지 상태가 원천적으로 사라집니다.')}
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                <span>
                  <strong className="font-semibold text-ink">{l('电平敏感（透明）', 'Level-sensitive (transparent)', 'レベル感知（透明）', '레벨 감지(투명)')}</strong>
                  {' — '}
                  {l('EN 为高期间 Q 随 D 变化，EN 下降沿时刻锁存；与只在时钟沿采样的触发器不同。', 'while EN is high, Q tracks D; the value is held from the moment EN falls. This differs from an edge-triggered flip-flop that samples only on a clock edge.', 'EN が High の間 Q は D に追従し、EN の立ち下がりで値を保持します。クロックエッジだけでサンプルするフリップフロップとは異なります。', 'EN이 높은 동안 Q는 D를 따라가고 EN이 낮아지는 순간 값을 붙잡습니다. 클록 에지에서만 샘플링하는 플립플롭과 다릅니다.')}
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-logic" />
                <span>
                  <strong className="font-semibold text-ink">{l('典型用途', 'Typical uses', '主な用途', '주요 용도')}</strong>
                  {' — '}
                  {l('接口数据锁存、I/O 端口暂存，以及构成主从触发器 / 边沿触发器。', 'latching bus or I/O data, and building master–slave / edge-triggered flip-flops.', 'バスや I/O データのラッチ、マスタ・スレーブ型／エッジトリガ型フリップフロップの構成。', '버스·I/O 데이터 래치, 마스터-슬레이브/에지 트리거 플립플롭 구성.')}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Entry                                                               */
/* ------------------------------------------------------------------ */

export function LatchLab({ config }: LabProps) {
  const l = useL();
  const type: LatchType = config?.type === 'd' ? 'd' : 'sr';
  return type === 'd' ? <DLatchView l={l} /> : <SrLatchView l={l} />;
}

export default LatchLab;
