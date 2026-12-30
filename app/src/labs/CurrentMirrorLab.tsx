import { useMemo, useState, type ReactNode } from 'react';
import { Plot, type PlotSeries } from '../components/lab/Plot';
import { Readout, Slider, StatusPill } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn } from '../lib/utils';
import type { LabProps } from './types';

/* ================================================================== */
/*  Model & helpers                                                    */
/* ================================================================== */

const VBE = 0.7; // V
const VCE_SAT = 0.2; // V, Q2 saturation / minimum compliance voltage

const C = {
  ink: '#0c1a26',
  signal: '#ee5b2b',
  teal: '#0b7d79',
  faint: 'rgba(12,26,38,0.28)',
};

function fx(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return '∞';
  const a = Math.abs(v);
  if (a === 0) return '0';
  if (a >= 10000) return v.toFixed(0);
  if (a >= 100) return v.toFixed(1);
  if (a >= 1) return v.toFixed(digits);
  if (a >= 0.01) return v.toFixed(Math.max(digits, 2));
  if (a >= 0.0001) return v.toPrecision(3);
  return v.toExponential(2);
}

function niceMax(v: number): number {
  if (!Number.isFinite(v) || v <= 0) return 1;
  const exp = Math.floor(Math.log10(v));
  const base = Math.pow(10, exp);
  const m = v / base;
  const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  return (steps.find((s) => m <= s * 1.0001) ?? 10) * base;
}

function cnum(config: Record<string, unknown> | undefined, key: string, fallback: number): number {
  const v = config?.[key];
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

/**
 * Output characteristic of Q2 (mA):
 *   VCE2 < VCE(sat):  linear rise from 0 to the edge-of-saturation current
 *   VCE2 ≥ VCE(sat):  iC2 = IC2,active·(1 + VCE2/VA)   (Early effect)
 * IC2,active = IREF / (1 + 2/β) already includes the base-current correction.
 */
function mirrorCurrent(vce: number, iNom: number, va: number): number {
  if (vce <= 0) return 0;
  const kneeVal = iNom * (1 + VCE_SAT / va);
  if (vce < VCE_SAT) return (kneeVal * vce) / VCE_SAT;
  return iNom * (1 + vce / va);
}

interface MirrorOp {
  vce2: number; // V
  ic2: number; // mA
  saturated: boolean;
}

/** Operating point: intersection of the mirror curve with the load line (VCC − VCE2)/RL. */
function solveMirror(vcc: number, rlK: number, iNom: number, va: number): MirrorOp {
  let lo = 0;
  let hi = vcc;
  for (let i = 0; i < 64; i++) {
    const mid = (lo + hi) / 2;
    const h = mirrorCurrent(mid, iNom, va) - (vcc - mid) / rlK;
    if (h < 0) lo = mid;
    else hi = mid;
  }
  const vce2 = (lo + hi) / 2;
  const ic2 = mirrorCurrent(vce2, iNom, va);
  return { vce2, ic2, saturated: vce2 < VCE_SAT - 1e-9 };
}

/* ================================================================== */
/*  Small UI atoms                                                     */
/* ================================================================== */

function ResetIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.2 6.2A5.2 5.2 0 1 1 2.8 9" />
      <path d="M3 2.6v3.8h3.8" />
    </svg>
  );
}

function LegendItem({ color, dash, label }: { color: string; dash?: boolean; label: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65">
      <svg width="22" height="8" viewBox="0 0 22 8" aria-hidden="true" className="shrink-0">
        <line x1="1" y1="4" x2="21" y2="4" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeDasharray={dash ? '4 3.5' : undefined} />
      </svg>
      <span>{label}</span>
    </span>
  );
}

function EquationCard({
  title,
  lines,
  note,
}: {
  title: string;
  lines: { text: ReactNode; tone?: 'plain' | 'signal' | 'teal' | 'volt' }[];
  note?: ReactNode;
}) {
  const toneCls: Record<string, string> = {
    plain: 'text-paper-50/90',
    signal: 'text-[#ff9a75]',
    teal: 'text-[#5fd6cf]',
    volt: 'text-[#f6c453]',
  };
  return (
    <div className="relative overflow-hidden rounded-2xl border border-ink/15 bg-ink px-4 py-3.5 text-paper-50 shadow-[0_18px_36px_-24px_rgba(12,26,38,0.8)]">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-signal/25 blur-2xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-current/25 blur-2xl" aria-hidden="true" />
      <div className="relative flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper-50/45">
        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
        {title}
      </div>
      <div className="relative mt-2 space-y-1.5 font-mono text-[11.5px] leading-relaxed sm:text-xs">
        {lines.map((line, i) => (
          <div key={i} className={cn('break-words', toneCls[line.tone ?? 'plain'])}>
            {line.text}
          </div>
        ))}
      </div>
      {note ? (
        <div className="relative mt-2.5 border-t border-white/10 pt-2 text-[10.5px] leading-relaxed text-paper-50/55">{note}</div>
      ) : null}
    </div>
  );
}

function FlowDot({ path, dur, color, begin = '0s' }: { path: string; dur: number; color: string; begin?: string }) {
  return (
    <circle r="2.5" fill={color}>
      <animateMotion path={path} dur={`${dur.toFixed(2)}s`} repeatCount="indefinite" begin={begin} />
    </circle>
  );
}

/* ================================================================== */
/*  Schematic: matched NPN current mirror                              */
/* ================================================================== */

function Npn({ bx, by }: { bx: number; by: number }) {
  return (
    <g>
      <line x1={bx} y1={by - 13} x2={bx} y2={by + 13} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
      <line x1={bx + 2} y1={by - 6} x2={bx + 18} y2={by - 18} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={bx + 2} y1={by + 6} x2={bx + 18} y2={by + 18} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <polygon points={`${bx + 18},${by + 18} ${bx + 8.6},${by + 15.8} ${bx + 12.4},${by + 10.2}`} fill={C.ink} />
    </g>
  );
}

function MirrorSchematic({
  vcc,
  rref,
  rl,
  iRef,
  ic2,
}: {
  vcc: number;
  rref: number;
  rl: number;
  iRef: number; // mA
  ic2: number; // mA
}) {
  const durRef = clamp(1.5 / Math.sqrt(Math.max(iRef, 0.08)), 0.5, 2.4);
  const durOut = clamp(1.5 / Math.sqrt(Math.max(ic2, 0.05)), 0.5, 2.8);
  const durBase = durOut * 1.6;
  return (
    <svg viewBox="0 0 360 196" className="h-auto w-full" role="img" aria-label="BJT current mirror schematic with two matched NPN transistors">
      {/* VCC rail */}
      <path d="M72 28 H330" className="schematic-wire" />
      <text x="330" y="16" textAnchor="end" className="schematic-value" fill="#c84016">VCC = {fx(vcc, 1)} V</text>
      <circle cx="114" cy="28" r="2.4" className="schematic-node" />
      <circle cx="230" cy="28" r="2.4" className="schematic-node" />

      {/* reference branch: Rref */}
      <path d="M114 28 V40 L121 43.2 L107 49.5 L121 55.8 L107 62.2 L121 68.5 L107 74.8 L114 78 V92" className="schematic-wire" />
      <text x="128" y="54" className="schematic-label">Rref</text>
      <text x="128" y="68" className="schematic-value">{fx(rref, 2)} kΩ</text>
      <text x="128" y="83" fontSize="10" fontWeight={700} fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">IREF</text>

      {/* output branch: RL */}
      <path d="M230 28 V40 L237 43.2 L223 49.5 L237 55.8 L223 62.2 L237 68.5 L223 74.8 L230 78 V92" className="schematic-wire" />
      <text x="246" y="54" className="schematic-label">RL</text>
      <text x="246" y="68" className="schematic-value">{fx(rl, 2)} kΩ</text>

      {/* Q1 */}
      <circle cx="100" cy="128" r="26" fill="rgba(255,255,255,0.65)" stroke="rgba(12,26,38,0.10)" />
      <Npn bx={96} by={128} />
      <path d="M114 92 V110" className="schematic-wire" />
      <path d="M114 146 V170" className="schematic-wire" />
      <path d="M80 128 H96" className="schematic-wire" />
      {/* diode connection: collector node -> base */}
      <path d="M114 92 H72 V128 H80" className="schematic-wire" />
      <text x="80" y="160" textAnchor="end" className="schematic-value">Q1</text>
      <text x="128" y="140" fontSize="10" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">IC1</text>

      {/* Q2 */}
      <circle cx="214" cy="128" r="26" fill="rgba(255,255,255,0.65)" stroke="rgba(12,26,38,0.10)" />
      <Npn bx={212} by={128} />
      <path d="M230 92 V110" className="schematic-wire" />
      <path d="M230 146 V170" className="schematic-wire" />
      <path d="M196 128 H212" className="schematic-wire" />
      {/* base tie */}
      <path d="M114 92 H188 V128 H196" className="schematic-wire" />
      <text x="246" y="90" fontSize="10.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">VCE2</text>
      <text x="246" y="104" fontSize="10.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">IC2</text>
      <text x="246" y="132" className="schematic-value">Q2</text>

      {/* nodes */}
      <circle cx="114" cy="92" r="2.8" className="schematic-node" />
      <circle cx="230" cy="92" r="2.8" className="schematic-node" />
      <circle cx="72" cy="128" r="2.2" className="schematic-node" opacity={0.5} />
      <circle cx="188" cy="128" r="2.2" className="schematic-node" opacity={0.5} />

      {/* base current note */}
      <text x="150" y="108" textAnchor="middle" fontSize="9.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">IB1+IB2</text>

      {/* ground rail */}
      <path d="M90 170 H256" className="schematic-wire" strokeWidth={1.8} />
      <circle cx="114" cy="170" r="2.6" className="schematic-node" />
      <circle cx="230" cy="170" r="2.6" className="schematic-node" />
      <path d="M162 176 H182 M167 181 H177 M170.5 186 H173.5" stroke={C.ink} strokeWidth={2} strokeLinecap="round" fill="none" />

      {/* animated currents */}
      <g opacity={0.95}>
        <FlowDot path="M114 30 V90" dur={durRef} color={C.signal} />
        <FlowDot path="M114 30 V90" dur={durRef} color={C.signal} begin={`-${(durRef / 2).toFixed(2)}s`} />
        <FlowDot path="M230 30 V90" dur={durOut} color={C.teal} />
        <FlowDot path="M230 30 V90" dur={durOut} color={C.teal} begin={`-${(durOut / 2).toFixed(2)}s`} />
        <FlowDot path="M120 92 H184" dur={durBase} color={C.teal} />
        <FlowDot path="M114 150 V168" dur={durOut} color={C.teal} begin="-0.3s" />
      </g>
    </svg>
  );
}

/* ================================================================== */
/*  Main lab                                                           */
/* ================================================================== */

const PRESETS = [
  { key: 'active', vcc: 12, rref: 5, beta: 150, rl: 2, va: 60 },
  { key: 'sat', vcc: 12, rref: 5, beta: 150, rl: 8, va: 60 },
] as const;

export function CurrentMirrorLab({ config }: LabProps = {}) {
  const L = useL();

  const [vcc, setVcc] = useState(() => clamp(cnum(config, 'vcc', 12), 5, 15));
  const [rref, setRref] = useState(() => clamp(cnum(config, 'rref', 5), 1, 20));
  const [beta, setBeta] = useState(() => clamp(cnum(config, 'beta', 150), 50, 300));
  const [rl, setRl] = useState(() => clamp(cnum(config, 'rl', 2), 0.2, 10));
  const [va, setVa] = useState(() => clamp(cnum(config, 'va', 60), 20, 150));

  const reset = () => {
    setVcc(12);
    setRref(5);
    setBeta(150);
    setRl(2);
    setVa(60);
  };

  /* ---------------- model ---------------- */
  const iRef = (vcc - VBE) / rref; // mA
  const baseCorrection = 1 + 2 / beta;
  const iNom = iRef / baseCorrection; // mA, active-region mirror current without Early
  const op = useMemo(() => solveMirror(vcc, rl, iNom, va), [vcc, rl, iNom, va]);
  const { vce2, ic2, saturated } = op;
  const ro = saturated ? null : va / ic2; // kΩ
  const rlMax = (vcc - VCE_SAT) / iNom; // kΩ
  const ratio = 1 / baseCorrection;
  const yMax = useMemo(() => niceMax(Math.max(iNom * (1 + vcc / va), iNom * 1.2) * 1.22), [iNom, vcc, va]);

  const curvePoints = useMemo<[number, number][]>(() => {
    const pts: [number, number][] = [];
    const knee: number[] = [0, 0.04, 0.08, 0.12, 0.16, 0.2];
    for (const x of knee) pts.push([x, mirrorCurrent(x, iNom, va)]);
    const body = 90;
    for (let k = 1; k <= body; k++) {
      const x = VCE_SAT + ((vcc - VCE_SAT) * k) / body;
      pts.push([x, mirrorCurrent(x, iNom, va)]);
    }
    return pts;
  }, [vcc, iNom, va]);

  const series: PlotSeries[] = useMemo(
    () => [
      { points: curvePoints, color: C.teal, width: 2.7, fill: 'rgba(11,125,121,0.09)' },
      { points: [[vcc, 0], [0, vcc / rl]], color: C.ink, width: 2.1, dashed: true },
    ],
    [curvePoints, vcc, rl],
  );

  const hLines = [
    { value: iNom, color: 'rgba(11,125,121,0.55)', dashed: true },
    { value: ic2, color: 'rgba(240,138,60,0.45)' },
  ];
  const vLines = [
    { value: VCE_SAT, color: 'rgba(12,26,38,0.32)', dashed: true, label: 'VCE(sat)' },
    { value: vce2, color: 'rgba(240,138,60,0.45)' },
  ];

  /* ---------------- header ---------------- */
  const pillTone: 'good' | 'warn' = saturated ? 'warn' : 'good';
  const pillText = saturated
    ? L('饱和区 · 输出电流跌落', 'Saturation · output current droops', '飽和領域 · 出力電流が低下', '포화 영역 · 출력 전류 감소')
    : L('恒流区 · Q2 放大', 'Constant-current · Q2 active', '定電流領域 · Q2 増幅動作', '정전류 영역 · Q2 활성');

  /* ---------------- explanation cards ---------------- */
  const notes: { title: string; body: string }[] = [
    {
      title: L('恒流源 · 平坦的输出特性', 'Current source · a flat output curve', '定電流源 · 平坦な出力特性', '정전류원 · 평탄한 출력 특성'),
      body: L(
        'Q2 在放大区时，IC2 几乎只由 IREF 决定；VCE2 变化只通过 Early 效应引起很小的电流变化，因此曲线近乎水平，小信号输出电阻 ro = VA/IC2 很大（数十 kΩ 以上）。',
        'With Q2 forward-active, IC2 is set almost entirely by IREF; VCE2 only causes a small current change through the Early effect, so the curve is nearly flat and the small-signal output resistance ro = VA/IC2 is large (tens of kΩ or more).',
        'Q2 が増幅領域にあるとき、IC2 はほぼ IREF だけで決まります。VCE2 の変化はアーリー効果によるわずかな電流変化しか生まないため、曲線はほぼ水平で、小信号出力抵抗 ro = VA/IC2 は非常に大きくなります（数十 kΩ 以上）。',
        'Q2가 활성 영역에 있으면 IC2는 거의 IREF로만 정해집니다. VCE2 변화는 얼리 효과로 인한 작은 전류 변화만 일으키므로 곡선은 거의 수평이고, 소신호 출력 저항 ro = VA/IC2는 매우 큽니다(수십 kΩ 이상).',
      ),
    },
    {
      title: L('有源负载 · 用小芯片换大电阻', 'Active load · a big resistance in a tiny device', '能動負荷 · 小さな素子で大きな抵抗', '능동 부하 · 작은 소자로 큰 저항'),
      body: L(
        '集成电路里大电阻既占面积又吃电压裕量。用电流镜做放大器的有源负载：直流压降只需约 VCE(sat) ≈ 0.2 V，而交流等效电阻 ro 很大，单级就能获得很高的电压增益。',
        'Large resistors waste chip area and voltage headroom in ICs. Using a current mirror as an active load needs only about VCE(sat) ≈ 0.2 V of DC drop while presenting a large AC resistance ro, so a single stage can achieve very high voltage gain.',
        '集積回路では大きな抵抗は面積を取り、電圧余裕も消費します。カレントミラーを能動負荷に使えば、直流電圧降下は VCE(sat) ≈ 0.2 V 程度で済み、交流的な等価抵抗 ro は非常に大きいため、1 段でも高い電圧利得が得られます。',
        '집적회로에서 큰 저항은 면적을 차지하고 전압 여유도 소모합니다. 전류 거울을 능동 부하로 쓰면 직류 전압 강하는 VCE(sat) ≈ 0.2 V 정도만 필요하고 교류 등가 저항 ro는 매우 커서 한 단으로도 높은 전압 이득을 얻습니다.',
      ),
    },
    {
      title: L('基极电流修正 · 为什么不是 1:1', 'Base-current correction · why not 1:1', 'ベース電流補正 · なぜ 1:1 にならないか', '베이스 전류 보정 · 왜 1:1이 아닐까'),
      body: L(
        '参考支路的 IREF 要同时提供 Q1、Q2 的基极电流：IREF = IC1 + IB1 + IB2。两管匹配时 IC2 ≈ IREF/(1 + 2/β)，β 越大越接近 1:1。',
        'IREF must supply the base currents of both Q1 and Q2: IREF = IC1 + IB1 + IB2. With matched devices, IC2 ≈ IREF/(1 + 2/β); the larger β is, the closer the mirror is to 1:1.',
        '基準電流 IREF は Q1 と Q2 の両方のベース電流を供給します：IREF = IC1 + IB1 + IB2。両素子が整合していれば IC2 ≈ IREF/(1 + 2/β) となり、β が大きいほど 1:1 に近づきます。',
        '기준 전류 IREF는 Q1과 Q2의 베이스 전류를 모두 공급해야 합니다: IREF = IC1 + IB1 + IB2. 두 소자가 매칭되면 IC2 ≈ IREF/(1 + 2/β)이며, β가 클수록 1:1에 가까워집니다.',
      ),
    },
    {
      title: L('顺从范围 · RL 不能太大', 'Compliance · RL cannot be too large', 'コンプライアンス · RL は大きくできない', '컴플라이언스 · RL은 너무 크면 안 됨'),
      body: L(
        'Q2 保持放大区需要 VCE2 ≥ VCE(sat) ≈ 0.2 V，即 RL ≤ (VCC − 0.2 V)/IC2。RL 过大时 Q2 饱和，输出电流跌落到 (VCC − VCE2)/RL，恒流源失效。',
        'Keeping Q2 forward-active requires VCE2 ≥ VCE(sat) ≈ 0.2 V, i.e. RL ≤ (VCC − 0.2 V)/IC2. If RL is too large, Q2 saturates, the output current droops to (VCC − VCE2)/RL, and the mirror stops regulating.',
        'Q2 を増幅領域に保つには VCE2 ≥ VCE(sat) ≈ 0.2 V、すなわち RL ≤ (VCC − 0.2 V)/IC2 が必要です。RL が大きすぎると Q2 は飽和し、出力電流は (VCC − VCE2)/RL まで落ちて定電流源として働かなくなります。',
        'Q2를 활성 영역에 유지하려면 VCE2 ≥ VCE(sat) ≈ 0.2 V, 즉 RL ≤ (VCC − 0.2 V)/IC2가 필요합니다. RL이 너무 크면 Q2가 포화되어 출력 전류가 (VCC − VCE2)/RL로 떨어지고 정전류원 역할을 못 합니다.',
      ),
    },
  ];

  return (
    <div className="lab-panel overflow-hidden">
      {/* ============ header ============ */}
      <div className="relative border-b border-ink/10 bg-[#fbf9f4] px-4 pb-4 pt-5 sm:px-6 sm:pb-5">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-current/[0.08] via-paper-100/40 to-transparent" aria-hidden="true" />
        <div className="relative flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 max-w-3xl">
            <div className="eyebrow">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
              {L('模拟电子 · 交互实验', 'Analog · Interactive lab', 'アナログ · インタラクティブ実験', '아날로그 · 인터랙티브 실험')}
            </div>
            <h3 className="mt-1.5 font-display text-[1.35rem] font-bold leading-tight text-ink sm:text-[1.65rem]">
              {L('BJT 电流镜与电流源', 'BJT Current Mirror & Current Source', 'BJT カレントミラーと定電流源', 'BJT 전류 거울과 정전류원')}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink/60 sm:text-[13px]">
              {L(
                '调节 VCC、Rref、β、RL 与 Early 电压 VA，观察双管电流镜如何把参考电流 IREF 复制成输出电流 IC2，并用负载线理解 Q2 何时饱和、恒流区有多“硬”。',
                'Adjust VCC, Rref, β, RL, and the Early voltage VA to see a two-transistor current mirror copy IREF to the output as IC2, and use the load line to understand when Q2 saturates and how stiff the constant-current region is.',
                'VCC・Rref・β・RL・アーリー電圧 VA を変えて、2 石カレントミラーが基準電流 IREF を出力電流 IC2 にコピーする様子を観察し、負荷線から Q2 がいつ飽和するか、定電流特性がどれほど硬いかを理解しましょう。',
                'VCC, Rref, β, RL, 얼리 전압 VA를 조절해 2소자 전류 거울이 기준 전류 IREF를 출력 전류 IC2로 복사하는 모습을 보고, 부하선으로 Q2가 언제 포화되는지와 정전류 특성이 얼마나 단단한지 이해하세요.',
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-ink/70 shadow-sm transition-all hover:border-ink/35 hover:text-ink active:scale-95"
          >
            <ResetIcon />
            {L('复位', 'Reset', 'リセット', '초기화')}
          </button>
        </div>
        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-ink/55">
              {L('匹配 NPN 对 · Q1 二极管接法', 'Matched NPN pair · diode-connected Q1', 'マッチド NPN ペア · ダイオード接続 Q1', '매칭 NPN 쌍 · 다이오드 연결 Q1')}
            </span>
          </div>
          <StatusPill tone={pillTone}>
            <span className={cn('h-1.5 w-1.5 rounded-full', pillTone === 'good' ? 'bg-[#1e6b39]' : 'bg-[#98600b]')} />
            {pillText}
          </StatusPill>
        </div>
      </div>

      {/* ============ body ============ */}
      <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(250px,286px)_minmax(0,1fr)]">
        {/* ---------- controls ---------- */}
        <aside className="min-w-0 space-y-4">
          <div className="rounded-2xl border border-ink/10 bg-paper-50/80 p-4">
            <div className="mb-3.5 flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                {L('参数调节', 'Parameters', 'パラメータ調整', '파라미터 조절')}
              </span>
              <span className="font-mono text-[10px] text-ink/35">MIRROR</span>
            </div>
            <div className="space-y-4">
              <Slider label="VCC" value={vcc} min={5} max={15} step={0.5} unit="V" digits={1} onChange={setVcc} hint={L('电源电压', 'supply', '電源電圧', '전원 전압')} />
              <Slider
                label={L('参考电阻 Rref', 'Reference resistor Rref', '基準抵抗 Rref', '기준 저항 Rref')}
                value={rref}
                min={1}
                max={20}
                step={0.25}
                unit="kΩ"
                digits={2}
                onChange={setRref}
                color="teal"
                hint="IREF = (VCC − 0.7 V)/Rref"
              />
              <Slider
                label={L('电流放大倍数 β', 'Current gain β', '電流増幅率 β', '전류 증폭률 β')}
                value={beta}
                min={50}
                max={300}
                step={5}
                digits={0}
                onChange={setBeta}
              />
              <Slider
                label={L('负载电阻 RL', 'Load resistor RL', '負荷抵抗 RL', '부하 저항 RL')}
                value={rl}
                min={0.2}
                max={10}
                step={0.1}
                unit="kΩ"
                digits={2}
                onChange={setRl}
                color="teal"
                hint={L('接在 VCC 与 Q2 集电极之间', 'from VCC to Q2 collector', 'VCC と Q2 コレクタ間', 'VCC와 Q2 컬렉터 사이')}
              />
              <Slider
                label={L('Early 电压 VA', 'Early voltage VA', 'アーリー電圧 VA', '얼리 전압 VA')}
                value={va}
                min={20}
                max={150}
                step={5}
                unit="V"
                digits={0}
                onChange={setVa}
                hint={L('ro = VA / IC2', 'ro = VA / IC2', 'ro = VA / IC2', 'ro = VA / IC2')}
              />
            </div>

            <div className="mt-4 border-t border-ink/10 pt-3">
              <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                {L('快速场景', 'Quick scenes', 'クイックシーン', '빠른 장면')}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => {
                      setVcc(p.vcc);
                      setRref(p.rref);
                      setBeta(p.beta);
                      setRl(p.rl);
                      setVa(p.va);
                    }}
                    className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink/70 transition-all hover:border-signal/50 hover:bg-signal-soft hover:text-signal-dark active:scale-95"
                  >
                    {p.key === 'active'
                      ? L('恒流区（RL 合适）', 'Active (RL ok)', '定電流領域（RL 適正）', '정전류 영역(RL 적정)')
                      : L('重载饱和（RL 过大）', 'Saturated (RL too large)', '飽和（RL 過大）', '포화(RL 과대)')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-ink/15 bg-white/45 px-4 py-3 text-[11px] leading-relaxed text-ink/55">
            <span className="font-semibold text-ink/70">{L('模型约定', 'Model notes', 'モデルの前提', '모델 전제')}</span>
            <span className="mx-1.5 text-ink/25">/</span>
            {L(
              'VBE = 0.70 V，VCE(sat) = 0.20 V；Q1、Q2 匹配且基极电流相等；偏置按 IC2 = IREF/(1+2/β) 计算，输出特性与工作点再计入 Early 效应（iC2 = IC2(1 + VCE2/VA)）。',
              'VBE = 0.70 V, VCE(sat) = 0.20 V; Q1 and Q2 are matched with equal base currents; the bias uses IC2 = IREF/(1+2/β), while the output curve and operating point add the Early effect (iC2 = IC2(1 + VCE2/VA)).',
              'VBE = 0.70 V、VCE(sat) = 0.20 V。Q1・Q2 は整合しベース電流も等しいとします。バイアスは IC2 = IREF/(1+2/β) で計算し、出力特性と動作点にはアーリー効果（iC2 = IC2(1 + VCE2/VA)）を加えます。',
              'VBE = 0.70 V, VCE(sat) = 0.20 V. Q1과 Q2는 매칭되고 베이스 전류도 같다고 가정합니다. 바이어스는 IC2 = IREF/(1+2/β)로 계산하고, 출력 특성과 동작점에는 얼리 효과(iC2 = IC2(1 + VCE2/VA))를 더합니다.',
            )}
          </div>
        </aside>

        {/* ---------- main ---------- */}
        <main className="min-w-0 space-y-4">
          {/* top: schematic + readouts/equations */}
          <div className="grid gap-4 xl:grid-cols-[minmax(0,330px)_minmax(0,1fr)]">
            <div className="flex flex-col rounded-2xl border border-ink/10 bg-[#fffdf8] p-3.5">
              <div className="mb-1 flex items-center justify-between gap-2 px-1">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                  {L('电路原理图', 'Schematic', '回路図', '회로도')}
                </span>
                <span className="rounded-full border border-ink/10 bg-white/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink/50">
                  {L('双管电流镜', 'Two-transistor mirror', '2 石ミラー', '2소자 거울')}
                </span>
              </div>
              <div className="flex flex-1 items-center">
                <MirrorSchematic vcc={vcc} rref={rref} rl={rl} iRef={iRef} ic2={ic2} />
              </div>
              <p className="px-1 text-[10.5px] leading-relaxed text-ink/50">
                {L(
                  '参考支路：Rref 与二极管接法的 Q1 设定 IREF。输出支路：Q2 复制电流，RL 接在 VCC 与 Q2 集电极之间，VCE2 = VCC − IC2·RL。',
                  'Reference branch: Rref and diode-connected Q1 set IREF. Output branch: Q2 mirrors the current; RL connects from VCC to Q2’s collector, so VCE2 = VCC − IC2·RL.',
                  '基準枝：Rref とダイオード接続の Q1 が IREF を設定。出力枝：Q2 が電流をコピーし、RL は VCC と Q2 コレクタ間に接続されるため VCE2 = VCC − IC2·RL です。',
                  '기준 가지: Rref와 다이오드 연결 Q1이 IREF를 정합니다. 출력 가지: Q2가 전류를 복사하며, RL은 VCC와 Q2 컬렉터 사이에 있어 VCE2 = VCC − IC2·RL입니다.',
                )}
              </p>
            </div>

            <div className="flex min-w-0 flex-col gap-3">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                <Readout
                  label={L('参考电流 IREF', 'Reference current IREF', '基準電流 IREF', '기준 전류 IREF')}
                  value={fx(iRef, 3)}
                  unit="mA"
                  tone="signal"
                  hint="IREF = (VCC − 0.7 V) / Rref"
                />
                <Readout
                  label={L('输出电流 IC2', 'Output current IC2', '出力電流 IC2', '출력 전류 IC2')}
                  value={fx(ic2, 3)}
                  unit="mA"
                  tone="teal"
                  hint={`IREF/(1+2/β) = ${fx(iNom, 3)} mA`}
                />
                <Readout
                  label={L('输出端电压 VCE2', 'Output voltage VCE2', '出力端電圧 VCE2', '출력단 전압 VCE2')}
                  value={fx(vce2, 3)}
                  unit="V"
                  tone={saturated ? 'warn' : 'ink'}
                  hint="VCE2 = VCC − IC2·RL"
                />
                <Readout
                  label={L('输出电阻 ro', 'Output resistance ro', '出力抵抗 ro', '출력 저항 ro')}
                  value={ro === null ? '—' : fx(ro, 2)}
                  unit={ro === null ? undefined : 'kΩ'}
                  tone={ro === null ? 'warn' : 'teal'}
                  hint={
                    ro === null
                      ? L('Q2 已饱和，恒流区 ro = VA/IC2 不再适用', 'Q2 is saturated; ro = VA/IC2 no longer applies', 'Q2 が飽和しているため ro = VA/IC2 は適用できません', 'Q2가 포화되어 ro = VA/IC2를 적용할 수 없습니다')
                      : L('ro = VA / IC2（恒流区）', 'ro = VA / IC2 (constant-current region)', 'ro = VA / IC2（定電流領域）', 'ro = VA / IC2(정전류 영역)')
                  }
                />
                <Readout
                  label={L('顺从电压范围', 'Compliance range', 'コンプライアンス電圧範囲', '컴플라이언스 전압 범위')}
                  value={`${fx(VCE_SAT, 2)} – ${fx(vcc, 1)}`}
                  unit="V"
                  hint={`${L('恒流条件', 'Regulation needs', '定電流条件', '정전류 조건')} RL ≤ ${fx(rlMax, 2)} kΩ`}
                />
                <Readout
                  label={L('电流比（恒流区）', 'Current ratio (active)', '電流比（定電流領域）', '전류비(정전류 영역)')}
                  value={fx(ratio * 100, 1)}
                  unit="%"
                  hint="IC2 / IREF = 1 / (1 + 2/β)"
                />
              </div>

              <EquationCard
                title={L('当前工作点方程', 'Operating-point equations', '現在の動作点の式', '현재 동작점 수식')}
                lines={
                  saturated
                    ? [
                        { text: `IREF = (${fx(vcc, 1)} V − 0.70 V) / ${fx(rref, 2)} kΩ = ${fx(iRef, 3)} mA` },
                        { text: `IC2|active = IREF / (1 + 2/β) = ${fx(iRef, 3)} / ${fx(baseCorrection, 4)} = ${fx(iNom, 3)} mA`, tone: 'teal' },
                        {
                          text: `RL = ${fx(rl, 2)} kΩ > RL,max = ${fx(rlMax, 2)} kΩ  →  ${L('Q2 进入饱和', 'Q2 saturates', 'Q2 が飽和', 'Q2 포화')}`,
                          tone: 'volt',
                        },
                        { text: `VCE2 ≈ ${fx(vce2, 3)} V < 0.20 V,  IC2 = (VCC − VCE2)/RL = ${fx(ic2, 3)} mA`, tone: 'signal' },
                      ]
                    : [
                        { text: `IREF = (${fx(vcc, 1)} V − 0.70 V) / ${fx(rref, 2)} kΩ = ${fx(iRef, 3)} mA` },
                        { text: `IC2|active = IREF / (1 + 2/β) = ${fx(iRef, 3)} / ${fx(baseCorrection, 4)} = ${fx(iNom, 3)} mA`, tone: 'teal' },
                        {
                          text: `VCE2 = ${fx(vce2, 2)} V  →  IC2 = ${fx(iNom, 3)} × (1 + ${fx(vce2, 2)}/${fx(va, 0)}) = ${fx(ic2, 3)} mA`,
                          tone: 'signal',
                        },
                        { text: `ro = VA / IC2 = ${fx(va, 0)} / ${fx(ic2, 3)} = ${fx(va / ic2, 2)} kΩ`, tone: 'teal' },
                      ]
                }
                note={
                  saturated
                    ? L(
                        'RL 超过恒流上限，Q2 集电结正偏进入饱和：电流由负载线而非 IREF 决定，输出电流随 RL 增大而跌落。',
                        'RL exceeds the regulation limit, so Q2’s base–collector junction becomes forward-biased: the load line, not IREF, sets the current, which droops as RL grows.',
                        'RL が定電流の上限を超え、Q2 のベース–コレクタ接合が順バイアスされて飽和します。電流は IREF ではなく負荷線で決まり、RL の増加とともに低下します。',
                        'RL이 정전류 한계를 넘어 Q2의 베이스–컬렉터 접합이 순방향 바이어스되어 포화됩니다. 전류는 IREF가 아니라 부하선이 정하며 RL이 커질수록 감소합니다.',
                      )
                    : L(
                        '两管匹配且 Q2 在放大区：镜像电流只随 VCE2 因 Early 效应略微上升，VA 越大曲线越平、恒流特性越硬。',
                        'With matched devices and Q2 forward-active, the mirrored current rises only slightly with VCE2 through the Early effect; a larger VA gives a flatter curve and stiffer current regulation.',
                        '両素子が整合し Q2 が増幅領域にあるとき、ミラー電流はアーリー効果により VCE2 とともにわずかに増えるだけです。VA が大きいほど曲線は平坦になり、定電流特性が硬くなります。',
                        '두 소자가 매칭되고 Q2가 활성 영역이면 미러 전류는 얼리 효과로 VCE2에 따라 조금씩만 증가합니다. VA가 클수록 곡선이 평탄해져 정전류 특성이 단단해집니다.',
                      )
                }
              />
            </div>
          </div>

          {/* plot */}
          <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
            <div className="mb-1 flex flex-wrap items-start justify-between gap-2 px-1">
              <div>
                <div className="font-display text-sm font-bold text-ink sm:text-base">
                  {L('电流镜输出特性与负载线', 'Mirror output characteristic & load line', 'カレントミラーの出力特性と負荷線', '전류 거울 출력 특성과 부하선')}
                </div>
                <div className="mt-0.5 text-[11px] leading-relaxed text-ink/50">
                  {L(
                    '输出特性 IC2–VCE2：Q2 在放大区时曲线近乎水平（斜率来自 Early 效应，ro = VA/IC2），低于约 0.2 V 后迅速跌落；负载线与曲线的交点就是工作点 Q2。',
                    'Output characteristic IC2–VCE2: Q2 in forward-active gives a nearly flat curve (slope from the Early effect, ro = VA/IC2) that falls steeply below about 0.2 V; the intersection with the load line is the operating point Q2.',
                    '出力特性 IC2–VCE2：Q2 が増幅領域では曲線はほぼ水平（傾きはアーリー効果、ro = VA/IC2）で、約 0.2 V を下回ると急に落ちます。負荷線との交点が動作点 Q2 です。',
                    '출력 특성 IC2–VCE2: Q2가 활성 영역이면 곡선이 거의 수평(기울기는 얼리 효과, ro = VA/IC2)이고 약 0.2 V 아래에서는 급격히 떨어집니다. 부하선과의 교점이 동작점 Q2입니다.',
                  )}
                </div>
              </div>
              <span className="rounded-full border border-ink/10 bg-paper-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-ink/55">
                RL,max = {fx(rlMax, 2)} kΩ
              </span>
            </div>

            <Plot
              width={560}
              height={312}
              xDomain={[0, vcc]}
              yDomain={[0, yMax]}
              xLabel="vCE2 (V)"
              yLabel="iC2 (mA)"
              series={series}
              markers={[{ x: vce2, y: ic2, color: C.signal, label: 'Q2', ring: true, r: 5 }]}
              hLines={hLines}
              vLines={vLines}
              footer={
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
                  <LegendItem color={C.teal} label={L('输出特性 IC2–VCE2', 'Output characteristic IC2–VCE2', '出力特性 IC2–VCE2', '출력 특성 IC2–VCE2')} />
                  <LegendItem color={C.ink} dash label={L('负载线（斜率 −1/RL）', 'Load line (slope −1/RL)', '負荷線（傾き −1/RL）', '부하선(기울기 −1/RL)')} />
                  <LegendItem color="rgba(11,125,121,0.55)" dash label={L('恒流区理想值 IREF/(1+2/β)', 'Ideal active current IREF/(1+2/β)', '定電流領域の理想値 IREF/(1+2/β)', '정전류 영역 이상값 IREF/(1+2/β)')} />
                  <LegendItem color={C.signal} label={L('工作点 Q2', 'Operating point Q2', '動作点 Q2', '동작점 Q2')} />
                </div>
              }
            />
          </div>

          {/* explanation */}
          <div className="rounded-2xl border border-ink/10 bg-paper-50/80 p-4 sm:p-5">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
              {L('原理小结', 'Key ideas', '原理のまとめ', '원리 요약')}
            </div>
            <h4 className="mt-1.5 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
              {L('为什么电流镜既是恒流源，又是理想的有源负载？', 'Why is a current mirror both a current source and an ideal active load?', 'なぜカレントミラーは定電流源であり、理想的な能動負荷でもあるのか？', '왜 전류 거울은 정전류원이자 이상적인 능동 부하일까요?')}
            </h4>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {['IREF = (VCC − VBE) / Rref', 'IC2 ≈ IREF / (1 + 2/β)', 'ro ≈ VA / IC2', 'VCE2 ≥ VCE(sat)'].map((f) => (
                <span key={f} className="rounded-lg border border-ink/10 bg-white/80 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-ink/65">
                  {f}
                </span>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {notes.map((n, i) => (
                <div key={i} className="rounded-xl border border-ink/10 bg-white/70 p-3.5">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        'mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold',
                        i % 2 === 0 ? 'bg-current-soft text-current-dark' : 'bg-signal-soft text-signal-dark',
                      )}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-bold leading-snug text-ink">{n.title}</div>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-ink/60">{n.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default CurrentMirrorLab;
