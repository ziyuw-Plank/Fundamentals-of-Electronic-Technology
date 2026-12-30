import { useMemo, useState, type ReactNode } from 'react';
import { Plot, type PlotMarker, type PlotSeries } from '../components/lab/Plot';
import { Readout, Slider, StatusPill } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn } from '../lib/utils';
import type { LabProps } from './types';

/* ================================================================== */
/*  Model & helpers                                                    */
/* ================================================================== */

const VDS_AXIS_MAX = 20; // V
const VGS_SLIDER_MAX = 0.5; // V, upper end (forward-bias extrapolation)
const VGS_OFF_MIN = -8; // V
const VGS_OFF_MAX = -2; // V

const C = {
  ink: '#0c1a26',
  signal: '#ee5b2b',
  teal: '#0b7d79',
  logic: '#3d5bd9',
  grid: 'rgba(11,125,121,0.5)',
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

/* ================================================================== */
/*  N-channel JFET model (depletion mode)                              */
/* ================================================================== */

type JfetRegion = 'cutoff' | 'triode' | 'constant';

/**
 * Vov = VGS − VGS(off) > 0, |VGS(off)| = −VGS(off)
 *   cutoff: VGS ≤ VGS(off)                           → ID = 0
 *   triode: VGS > VGS(off), VDS < Vov                → ID = IDSS·(2·Vov·VDS − VDS²) / VGS(off)²
 *   const.: VGS > VGS(off), VDS ≥ Vov                → ID = IDSS·(1 − VGS/VGS(off))²
 * All currents in mA, voltages in V.
 */
function jfetCurrent(idss: number, vgsOff: number, vgs: number, vds: number): number {
  if (vgs <= vgsOff + 1e-9 || vds <= 0) return 0;
  const vpo = Math.abs(vgsOff);
  const vov = vgs - vgsOff;
  if (vds < vov) return (idss / (vpo * vpo)) * (2 * vov * vds - vds * vds);
  const ratio = vov / vpo; // = 1 − VGS/VGS(off)
  return idss * ratio * ratio;
}

function jfetCurvePoints(idss: number, vgsOff: number, vgsLevel: number, xMax: number): [number, number][] {
  const pts: [number, number][] = [];
  const vov = vgsLevel - vgsOff;
  const base: number[] = [];
  const N = 72;
  for (let i = 0; i <= N; i++) base.push((xMax * i) / N);
  if (vov > 0 && vov < xMax) base.push(vov);
  base.sort((a, b) => a - b);
  let prev = -1;
  for (const x of base) {
    if (x - prev < 1e-9) continue;
    prev = x;
    pts.push([x, jfetCurrent(idss, vgsOff, vgsLevel, x)]);
  }
  return pts;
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
    <circle r="2.6" fill={color}>
      <animateMotion path={path} dur={`${dur.toFixed(2)}s`} repeatCount="indefinite" begin={begin} />
    </circle>
  );
}

/* ================================================================== */
/*  JFET symbol + test schematic                                       */
/* ================================================================== */

/**
 * N-channel JFET: gate terminal (gx, gy), channel at gx+18,
 * drain terminal (gx+34, gy−36), source terminal (gx+34, gy+36).
 */
function JfetSymbol({ gx, gy }: { gx: number; gy: number }) {
  return (
    <g stroke={C.ink} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1={gx + 18} y1={gy - 16} x2={gx + 18} y2={gy + 16} strokeWidth={2.6} />
      <path d={`M${gx + 18} ${gy - 12} H${gx + 34} V${gy - 36}`} />
      <path d={`M${gx + 18} ${gy + 12} H${gx + 34} V${gy + 36}`} />
      <line x1={gx} y1={gy} x2={gx + 13} y2={gy} />
      <polygon points={`${gx + 19},${gy} ${gx + 11},${gy - 4.2} ${gx + 11},${gy + 4.2}`} fill={C.ink} stroke="none" />
    </g>
  );
}

function TestSchematic({ vgs, vds, id }: { vgs: number; vds: number; id: number }) {
  const flowing = id > 0.001;
  const dur = clamp(1.8 / Math.sqrt(Math.max(id, 0.05)), 0.45, 2.6);
  const gateNeg = vgs <= 0; // negative gate: short (negative) plate faces the gate
  return (
    <svg viewBox="0 0 320 230" className="h-auto w-full" role="img" aria-label="N-channel JFET characteristic test circuit">
      {/* drain loop: VDS supply on the right */}
      <path d="M210 96 V42 H268 V118" className="schematic-wire" />
      <line x1="257" y1="118" x2="279" y2="118" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
      <line x1="263" y1="126" x2="273" y2="126" stroke={C.ink} strokeWidth={4.4} strokeLinecap="round" />
      <path d="M268 126 V202" className="schematic-wire" />
      <text x="252" y="112" textAnchor="end" className="schematic-label">VDS</text>
      <text x="252" y="126" textAnchor="end" className="schematic-value">{fx(vds, 2)} V</text>

      {/* ground rail + source */}
      <path d="M74 202 H268" className="schematic-wire" strokeWidth={1.8} />
      <path d="M210 168 V202" className="schematic-wire" />
      <circle cx="210" cy="202" r="2.6" className="schematic-node" />
      <path d="M200 208 H220 M205 213 H215 M208.5 218 H211.5" stroke={C.ink} strokeWidth={2} strokeLinecap="round" fill="none" />

      {/* transistor */}
      <circle cx="192" cy="132" r="27" fill="rgba(255,255,255,0.65)" stroke="rgba(12,26,38,0.10)" />
      <JfetSymbol gx={176} gy={132} />
      <text x="236" y="160" className="schematic-value">J1</text>

      {/* gate loop: VGS supply */}
      <path d="M176 132 H74 V156" className="schematic-wire" />
      <circle cx="74" cy="132" r="2.6" className="schematic-node" />
      {gateNeg ? (
        <>
          <line x1="69" y1="156" x2="79" y2="156" stroke={C.ink} strokeWidth={4.4} strokeLinecap="round" />
          <line x1="63" y1="164" x2="85" y2="164" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        </>
      ) : (
        <>
          <line x1="63" y1="156" x2="85" y2="156" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
          <line x1="69" y1="164" x2="79" y2="164" stroke={C.ink} strokeWidth={4.4} strokeLinecap="round" />
        </>
      )}
      <path d="M74 164 V202" className="schematic-wire" />
      <text x="57" y="147" textAnchor="end" className="schematic-label">VGS</text>
      <text x="57" y="161" textAnchor="end" className="schematic-value">{fx(vgs, 2)} V</text>

      {/* drain current arrow */}
      <polygon points="210,88 205.4,79 214.6,79" fill={C.teal} />
      <text x="222" y="83" fontSize="10.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">ID</text>

      {/* tiny polarity hints */}
      <text x="280" y="114" fontSize="9.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">+</text>
      <text x="280" y="136" fontSize="10" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">−</text>
      <text x="130" y="123" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">IG ≈ 0</text>

      {flowing && (
        <g opacity={0.95}>
          <FlowDot path="M264 42 H210 V92" dur={dur} color={C.teal} />
          <FlowDot path="M264 42 H210 V92" dur={dur} color={C.teal} begin={`-${(dur / 2).toFixed(2)}s`} />
          <FlowDot path="M210 170 V200" dur={dur} color={C.teal} />
          <FlowDot path="M210 170 V200" dur={dur} color={C.teal} begin={`-${(dur / 2).toFixed(2)}s`} />
        </g>
      )}
    </svg>
  );
}

/* ================================================================== */
/*  Depletion cross-section illustration                               */
/* ================================================================== */

function CrossSection({
  vgs,
  vgsOff,
  id,
}: {
  vgs: number;
  vgsOff: number;
  id: number;
}) {
  const L = useL();
  const vpo = Math.abs(vgsOff);
  const depl = clamp(-vgs / vpo, 0, 1);
  const dVis = Math.min(8 + 33 * depl, 40); // channel half-height is 40
  const gap = Math.max(0, 80 - 2 * dVis);
  const pinched = vgs <= vgsOff + 1e-9;
  const showChannelLabel = !pinched && gap > 24;
  return (
    <svg viewBox="0 0 360 200" className="h-auto w-full" role="img" aria-label={L('JFET 栅–沟道耗尽层截面示意', 'JFET gate–channel depletion cross-section', 'JFET ゲート–チャネル空乏層の断面イメージ', 'JFET 게이트–채널 공핍층 단면 개념도')}>
      {/* terminals */}
      <line x1="34" y1="98" x2="10" y2="98" className="schematic-wire" />
      <line x1="326" y1="98" x2="352" y2="98" className="schematic-wire" />
      <text x="8" y="88" textAnchor="middle" className="schematic-value">S</text>
      <text x="353" y="88" textAnchor="middle" className="schematic-value">D</text>

      {/* n-channel bar */}
      <rect x="92" y="58" width="176" height="80" fill="#f8cdbb" />

      {/* depletion regions grown from both gates */}
      <rect x="112" y="58" width="136" height={dVis} fill="#fbf9f4" fillOpacity={0.93} stroke="#0c1a26" strokeOpacity={0.4} strokeWidth={1.1} strokeDasharray="4 3" />
      <rect x="112" y={138 - dVis} width="136" height={dVis} fill="#fbf9f4" fillOpacity={0.93} stroke="#0c1a26" strokeOpacity={0.4} strokeWidth={1.1} strokeDasharray="4 3" />

      {/* channel content */}
      {showChannelLabel && (
        <text x="180" y="102" textAnchor="middle" fontSize="11" fontWeight={700} fill="rgba(12,26,38,0.45)" fontFamily="'JetBrains Mono Variable', monospace">
          n
        </text>
      )}
      {pinched && (
        <text x="180" y="102" textAnchor="middle" fontSize="11.5" fontWeight={700} fill="#c84016" paintOrder="stroke" stroke="#fbf9f4" strokeWidth={4} fontFamily="'Noto Sans SC Variable', sans-serif">
          {L('沟道夹断', 'pinched off', 'ピンチオフ', '핀치오프')}
        </text>
      )}

      {/* p+ gates */}
      <rect x="112" y="36" width="136" height="22" rx="5" fill="#dfe5fb" stroke="#3d5bd9" strokeWidth="1.4" />
      <rect x="112" y="138" width="136" height="22" rx="5" fill="#dfe5fb" stroke="#3d5bd9" strokeWidth="1.4" />
      <text x="180" y="51" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#273b9e">
        {L('p⁺ 栅极 (G)', 'p⁺ gate (G)', 'p⁺ ゲート (G)', 'p⁺ 게이트 (G)')}
      </text>
      <text x="180" y="153" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#273b9e">
        {L('p⁺ 栅极（上下对称）', 'p⁺ gate (symmetric)', 'p⁺ ゲート（上下対称）', 'p⁺ 게이트(상하 대칭)')}
      </text>
      {/* gate lead */}
      <line x1="180" y1="36" x2="180" y2="19" className="schematic-wire" />
      <circle cx="180" cy="19" r="3" fill="#3d5bd9" />
      <text x="168" y="23" textAnchor="end" fontSize="11" fontWeight={700} fill="#273b9e" fontFamily="'JetBrains Mono Variable', monospace">G</text>

      {/* n+ source / drain regions */}
      <rect x="34" y="68" width="58" height="60" rx="9" fill="#f0aa8b" stroke="#c84016" strokeWidth="1.4" />
      <rect x="268" y="68" width="58" height="60" rx="9" fill="#f0aa8b" stroke="#c84016" strokeWidth="1.4" />
      <text x="63" y="103" textAnchor="middle" fontSize="14" fontWeight={700} fill="#8f2d12" fontFamily="'JetBrains Mono Variable', monospace">n⁺</text>
      <text x="297" y="103" textAnchor="middle" fontSize="14" fontWeight={700} fill="#8f2d12" fontFamily="'JetBrains Mono Variable', monospace">n⁺</text>
      <text x="63" y="145" textAnchor="middle" fontSize="10" fill="rgba(12,26,38,0.55)">{L('源区', 'source', 'ソース', '소스')}</text>
      <text x="297" y="145" textAnchor="middle" fontSize="10" fill="rgba(12,26,38,0.55)">{L('漏区', 'drain', 'ドレイン', '드레인')}</text>

      {/* VGS pill */}
      <g>
        <rect x="228" y="8" width="112" height="22" rx="11" fill="#0c1a26" />
        <text x="284" y="23" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#fbf9f4" fontFamily="'JetBrains Mono Variable', monospace">
          VGS = {fx(vgs, 2)} V
        </text>
      </g>
    </svg>
  );
}

/* ================================================================== */
/*  Main lab                                                           */
/* ================================================================== */

type PresetKey = 'constant' | 'triode' | 'cutoff';

const PRESETS: { key: PresetKey; vgsOff: number; vgs: number; idss: number; vds: number }[] = [
  { key: 'constant', vgsOff: -4, vgs: -1.5, idss: 10, vds: 8 },
  { key: 'triode', vgsOff: -4, vgs: -1.0, idss: 10, vds: 1 },
  { key: 'cutoff', vgsOff: -4, vgs: -4.0, idss: 10, vds: 8 },
];

export function JfetLab({ config }: LabProps = {}) {
  const L = useL();

  const initVgsOff = clamp(cnum(config, 'vgsOff', -4), VGS_OFF_MIN, VGS_OFF_MAX);
  const [vgsOff, setVgsOff] = useState(initVgsOff);
  const [vgs, setVgs] = useState(() => clamp(cnum(config, 'vgs', -1.5), initVgsOff, VGS_SLIDER_MAX));
  const [idss, setIdss] = useState(() => clamp(cnum(config, 'idss', 10), 1, 16));
  const [vds, setVds] = useState(() => clamp(cnum(config, 'vds', 8), 0, 20));

  const changeVgsOff = (next: number) => {
    setVgsOff(next);
    setVgs((cur) => clamp(cur, next, VGS_SLIDER_MAX));
  };

  const reset = () => {
    setVgsOff(-4);
    setVgs(-1.5);
    setIdss(10);
    setVds(8);
  };

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setVgsOff(p.vgsOff);
    setVgs(p.vgs);
    setIdss(p.idss);
    setVds(p.vds);
  };

  /* ---------------- operating point ---------------- */
  const vpo = Math.abs(vgsOff);
  const vov = vgs - vgsOff;
  const region: JfetRegion = vgs <= vgsOff + 1e-9 ? 'cutoff' : vds < vov ? 'triode' : 'constant';
  const id = jfetCurrent(idss, vgsOff, vgs, vds);
  const gm0 = 2 * idss / vpo; // mS
  const gm = region === 'cutoff' ? 0 : gm0 * (1 - vgs / vgsOff); // constant-current formula (saturation)
  const gmTriodeActual = (2 * idss * vds) / (vpo * vpo);
  const yMax = useMemo(() => niceMax(Math.max(idss * 1.3, id * 1.15, 1)), [idss, id]);

  const regionLabel = L(
    region === 'constant' ? '恒流区（饱和区）' : region === 'triode' ? '可变电阻区' : '截止区（夹断）',
    region === 'constant' ? 'Constant-current (saturation)' : region === 'triode' ? 'Triode (ohmic) region' : 'Cutoff (pinched off)',
    region === 'constant' ? '定電流領域（飽和領域）' : region === 'triode' ? '可変抵抗領域' : '遮断領域（ピンチオフ）',
    region === 'constant' ? '정전류 영역(포화 영역)' : region === 'triode' ? '가변 저항 영역' : '차단 영역(핀치오프)',
  );

  /* ---------------- output family ---------------- */
  const vgsLevels = useMemo(() => [0.8, 0.6, 0.4, 0.2, 0].map((f) => vgsOff * f), [vgsOff]);

  const outputSeries: PlotSeries[] = useMemo(() => {
    const family: PlotSeries[] = vgsLevels.map((lv) => ({
      points: jfetCurvePoints(idss, vgsOff, lv, VDS_AXIS_MAX),
      color: C.grid,
      width: 1.7,
      opacity: 0.85,
    }));
    // pinch-off boundary: VDS = Vov, ID = IDSS·(Vov / |VGS(off)|)²
    const boundary: [number, number][] = [];
    const maxVov = VGS_SLIDER_MAX - vgsOff;
    for (let i = 0; i <= 60; i++) {
      const vx = (maxVov * i) / 60;
      boundary.push([vx, idss * (vx / vpo) * (vx / vpo)]);
    }
    const out: PlotSeries[] = [
      ...family,
      { points: boundary, color: C.logic, width: 1.8, dashed: true, opacity: 0.85 },
    ];
    if (region !== 'cutoff') {
      out.push({ points: jfetCurvePoints(idss, vgsOff, vgs, VDS_AXIS_MAX), color: C.signal, width: 2.7 });
    }
    return out;
  }, [vgsLevels, idss, vgsOff, vpo, region, vgs]);

  /* ---------------- transfer curve ---------------- */
  const transferSeries: PlotSeries[] = useMemo(() => {
    const pts: [number, number][] = [];
    const N = 140;
    for (let i = 0; i <= N; i++) {
      const x = vgsOff + ((VGS_SLIDER_MAX - vgsOff) * i) / N;
      pts.push([x, jfetCurrent(idss, vgsOff, x, VDS_AXIS_MAX)]);
    }
    return [{ points: pts, color: C.teal, width: 2.7 }];
  }, [idss, vgsOff]);

  const qMarker: PlotMarker = { x: vds, y: id, color: C.signal, label: 'Q', ring: true, r: 5 };
  const tMarker: PlotMarker = { x: vgs, y: id, color: C.signal, label: 'Q', ring: true, r: 4.5 };

  /* ---------------- cross-section stats ---------------- */
  const deplFrac = clamp(-vgs / vpo, 0, 1);
  const dVis = Math.min(8 + 33 * deplFrac, 40);
  const deplPct = Math.round((dVis / 40) * 100);
  const pinched = vgs <= vgsOff + 1e-9;
  const crossState = pinched
    ? L('夹断 · ID = 0', 'Pinched off · ID = 0', 'ピンチオフ · ID = 0', '핀치오프 · ID = 0')
    : vgs > 0
      ? L('栅结正偏 · 沟道增强（模型外推）', 'Gate forward-biased · channel enhanced (extrapolated)', 'ゲート順バイアス · チャネル増強（モデル外挿）', '게이트 순방향 · 채널 강화(모델 외삽)')
      : L('导通 · 耗尽层展宽、沟道变窄', 'Conducting · depletion widens, channel narrows', '導通 · 空乏層が広がりチャネルが細る', '도통 · 공핍층 확장, 채널 축소');

  const pillTone: 'good' | 'warn' | 'neutral' = region === 'constant' ? 'good' : region === 'triode' ? 'warn' : 'neutral';

  const gmHint =
    region === 'constant'
      ? 'gm = gm0·(1 − VGS/VGS(off))'
      : region === 'triode'
        ? L(
            `恒流区公式；本区实际 ∂ID/∂VGS = ${fx(gmTriodeActual, 2)} mS`,
            `Constant-region formula; actual ∂ID/∂VGS here = ${fx(gmTriodeActual, 2)} mS`,
            `定電流領域の式。この領域の実際の ∂ID/∂VGS = ${fx(gmTriodeActual, 2)} mS`,
            `정전류 영역 공식. 이 영역의 실제 ∂ID/∂VGS = ${fx(gmTriodeActual, 2)} mS`,
          )
        : L('VGS ≤ VGS(off)，沟道夹断', 'VGS ≤ VGS(off), channel pinched off', 'VGS ≤ VGS(off) でチャネルはピンチオフ', 'VGS ≤ VGS(off)로 채널 핀치오프');

  const regionRule =
    region === 'constant' ? 'VGS > VGS(off),  VDS ≥ Vov' : region === 'triode' ? 'VGS > VGS(off),  VDS < Vov' : 'VGS ≤ VGS(off)';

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
              {L('N 沟道耗尽型 JFET 实验台', 'N-Channel Depletion JFET Lab', 'N チャネルディプレッション型 JFET 実験台', 'N채널 공핍형 JFET 실험대')}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink/60 sm:text-[13px]">
              {L(
                '拖动 VGS、IDSS 与 VDS，观察 N 沟道耗尽型（常开型）JFET 的 Shockley 平方律转移特性、输出特性曲线族，以及栅极反偏时耗尽层如何“挤窄”导电沟道。',
                'Adjust VGS, IDSS, and VDS to explore the Shockley square-law transfer curve and output family of an N-channel depletion-mode (normally-on) JFET, and watch the reverse-biased gate depletion layer squeeze the conducting channel.',
                'VGS・IDSS・VDS を動かして、N チャネルディプレッション型（ノーマリオン）JFET の Shockley 二乗則伝達特性と出力特性曲線族を観察し、逆バイアスされたゲートの空乏層がチャネルを狭める様子を見ましょう。',
                'VGS, IDSS, VDS를 조절해 N채널 공핍형(노멀리 온) JFET의 Shockley 제곱 법칙 전달 특성과 출력 특성 곡선군을 살펴보고, 역바이어스된 게이트 공핍층이 채널을 좁히는 모습을 확인하세요.',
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
            <span className="rounded-full border border-current/20 bg-current-soft px-2.5 py-1 font-mono text-[10.5px] font-bold text-current-dark">
              {L('N 沟道 · 耗尽型（常开）', 'N-channel · depletion (normally-on)', 'N チャネル · ディプレッション型（ノーマリオン）', 'N채널 · 공핍형(노멀리 온)')}
            </span>
            <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-ink/50">
              ID = IDSS(1 − VGS/VGS(off))²
            </span>
          </div>
          <StatusPill tone={pillTone}>
            <span className={cn('h-1.5 w-1.5 rounded-full', pillTone === 'good' ? 'bg-[#1e6b39]' : pillTone === 'warn' ? 'bg-[#98600b]' : 'bg-ink/40')} />
            {regionLabel}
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
              <span className="font-mono text-[10px] text-ink/35">JFET</span>
            </div>
            <div className="space-y-4">
              <Slider
                label={L('夹断电压 VGS(off)', 'Pinch-off voltage VGS(off)', 'ピンチオフ電圧 VGS(off)', '핀치오프 전압 VGS(off)')}
                value={vgsOff}
                min={VGS_OFF_MIN}
                max={VGS_OFF_MAX}
                step={0.1}
                unit="V"
                digits={2}
                onChange={changeVgsOff}
                color="teal"
                hint={L('负值', 'negative', '負の値', '음수')}
              />
              <Slider
                label={L('栅源电压 VGS', 'Gate–source voltage VGS', 'ゲート–ソース間電圧 VGS', '게이트–소스 전압 VGS')}
                value={vgs}
                min={vgsOff}
                max={VGS_SLIDER_MAX}
                step={0.05}
                unit="V"
                digits={2}
                onChange={setVgs}
                hint={`VGS(off) = ${fx(vgsOff, 1)} V`}
              />
              <Slider
                label="IDSS"
                value={idss}
                min={1}
                max={16}
                step={0.5}
                unit="mA"
                digits={1}
                onChange={setIdss}
                color="teal"
                hint={L('VGS = 0 时的饱和电流', 'saturation current at VGS = 0', 'VGS = 0 の飽和電流', 'VGS = 0일 때의 포화 전류')}
              />
              <Slider
                label={L('漏源电压 VDS', 'Drain–source voltage VDS', 'ドレイン–ソース間電圧 VDS', '드레인–소스 전압 VDS')}
                value={vds}
                min={0}
                max={20}
                step={0.25}
                unit="V"
                digits={2}
                onChange={setVds}
                hint={L('0 → 20 V', '0 → 20 V', '0 → 20 V', '0 → 20 V')}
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
                    onClick={() => applyPreset(p)}
                    className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink/70 transition-all hover:border-signal/50 hover:bg-signal-soft hover:text-signal-dark active:scale-95"
                  >
                    {p.key === 'constant'
                      ? L('恒流区', 'Constant-current', '定電流領域', '정전류 영역')
                      : p.key === 'triode'
                        ? L('可变电阻区', 'Triode', '可変抵抗領域', '가변 저항 영역')
                        : L('夹断', 'Pinched off', 'ピンチオフ', '핀치오프')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-ink/15 bg-white/45 px-4 py-3 text-[11px] leading-relaxed text-ink/55">
            <span className="font-semibold text-ink/70">{L('模型约定', 'Model notes', 'モデルの前提', '모델 전제')}</span>
            <span className="mx-1.5 text-ink/25">/</span>
            {L(
              '恒流区用 Shockley 方程 ID = IDSS(1 − VGS/VGS(off))²；可变电阻区 ID = IDSS(2·Vov·VDS − VDS²)/VGS(off)²，其中 Vov = VGS − VGS(off)。',
              'Constant-current region: Shockley’s ID = IDSS(1 − VGS/VGS(off))². Triode region: ID = IDSS(2·Vov·VDS − VDS²)/VGS(off)², with Vov = VGS − VGS(off).',
              '定電流領域は Shockley の式 ID = IDSS(1 − VGS/VGS(off))²。可変抵抗領域は ID = IDSS(2·Vov·VDS − VDS²)/VGS(off)²（Vov = VGS − VGS(off)）。',
              '정전류 영역은 Shockley 식 ID = IDSS(1 − VGS/VGS(off))², 가변 저항 영역은 ID = IDSS(2·Vov·VDS − VDS²)/VGS(off)²(Vov = VGS − VGS(off))입니다.',
            )}
          </div>
        </aside>

        {/* ---------- main ---------- */}
        <main className="min-w-0 space-y-4">
          {/* top: schematic + readouts/equations */}
          <div className="grid gap-4 xl:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
            <div className="flex flex-col rounded-2xl border border-ink/10 bg-[#fffdf8] p-3.5">
              <div className="mb-1 flex items-center justify-between gap-2 px-1">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                  {L('特性测试电路', 'Characteristic test circuit', '特性測定回路', '특성 측정 회로')}
                </span>
                <span className="rounded-full border border-ink/10 bg-white/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink/50">
                  {L('共源接法', 'Common source', 'ソース接地', '소스 접지')}
                </span>
              </div>
              <div className="flex flex-1 items-center">
                <TestSchematic vgs={vgs} vds={vds} id={id} />
              </div>
              <p className="px-1 text-[10.5px] leading-relaxed text-ink/50">
                {L(
                  'VGS 反向偏置栅–沟道结，VDS 提供漏源电压；栅极几乎没有直流电流，ID 由 VGS 与 VDS 共同决定。',
                  'VGS reverse-biases the gate–channel junction while VDS sets the drain–source voltage; the gate draws virtually no DC current, and VGS and VDS together set ID.',
                  'VGS がゲート–チャネル接合を逆バイアスし、VDS がドレイン–ソース電圧を与えます。ゲートにはほとんど直流電流が流れず、ID は VGS と VDS で決まります。',
                  'VGS는 게이트–채널 접합을 역바이어스하고 VDS는 드레인–소스 전압을 줍니다. 게이트에는 거의 직류 전류가 흐르지 않으며 ID는 VGS와 VDS로 정해집니다.',
                )}
              </p>
            </div>

            <div className="flex min-w-0 flex-col gap-3">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                <Readout
                  label={L('漏极电流 ID', 'Drain current ID', 'ドレイン電流 ID', '드레인 전류 ID')}
                  value={fx(id, 2)}
                  unit="mA"
                  tone="teal"
                  hint={
                    region === 'cutoff'
                      ? L('VGS ≤ VGS(off) → ID = 0', 'VGS ≤ VGS(off) → ID = 0', 'VGS ≤ VGS(off) → ID = 0', 'VGS ≤ VGS(off) → ID = 0')
                      : region === 'triode'
                        ? 'ID = IDSS(2·Vov·VDS − VDS²)/VGS(off)²'
                        : 'ID = IDSS(1 − VGS/VGS(off))²'
                  }
                />
                <Readout
                  label={L('漏源电压 VDS', 'Drain–source voltage VDS', 'ドレイン–ソース間電圧 VDS', '드레인–소스 전압 VDS')}
                  value={fx(vds, 2)}
                  unit="V"
                  hint={L('由右侧电源设定', 'set by the VDS supply', '右側の電源で設定', '오른쪽 전원으로 설정')}
                />
                <Readout
                  label={L('有效电压 Vov', 'Pinch-off margin Vov', 'ピンチオフ余裕 Vov', '핀치오프 여유 Vov')}
                  value={fx(vov, 2)}
                  unit="V"
                  tone={vov > 0 ? 'signal' : 'ink'}
                  hint="Vov = VGS − VGS(off)"
                />
                <Readout
                  label={L('跨导 gm', 'Transconductance gm', '相互コンダクタンス gm', '상호 컨덕턴스 gm')}
                  value={fx(gm, 2)}
                  unit="mS"
                  tone="teal"
                  hint={gmHint}
                />
                <Readout
                  label={L('零偏跨导 gm0', 'Zero-bias transconductance gm0', '零バイアス相互コンダクタンス gm0', '영바이어스 상호 컨덕턴스 gm0')}
                  value={fx(gm0, 2)}
                  unit="mS"
                  hint="gm0 = 2·IDSS / |VGS(off)|"
                />
                <div className="flex flex-col justify-center rounded-xl border border-dashed border-ink/12 bg-white/50 px-3 py-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                    {L('当前区域', 'Region', '現在の領域', '현재 영역')}
                  </div>
                  <div
                    className={cn(
                      'mt-1 inline-flex items-center gap-1.5 text-[13px] font-bold leading-tight',
                      region === 'constant' ? 'text-current-dark' : region === 'triode' ? 'text-[#98600b]' : 'text-ink/60',
                    )}
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ background: region === 'constant' ? C.teal : region === 'triode' ? '#e8a520' : '#9bb1c2' }}
                    />
                    {regionLabel}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] leading-snug text-ink/45">{regionRule}</div>
                </div>
              </div>

              <EquationCard
                title={L('当前工作点方程', 'Operating-point equations', '現在の動作点の式', '현재 동작점 수식')}
                lines={
                  region === 'cutoff'
                    ? [
                        { text: `VGS = ${fx(vgs, 2)} V ≤ VGS(off) = ${fx(vgsOff, 2)} V` },
                        { text: `ID = 0,  gm = 0,  VDS = ${fx(vds, 2)} V`, tone: 'signal' },
                        { text: `gm0 = 2·IDSS / |VGS(off)| = 2 × ${fx(idss, 1)} / ${fx(vpo, 2)} = ${fx(gm0, 2)} mS`, tone: 'teal' },
                      ]
                    : region === 'triode'
                      ? [
                          { text: `Vov = VGS − VGS(off) = ${fx(vgs, 2)} − (${fx(vgsOff, 2)}) = ${fx(vov, 2)} V` },
                          { text: `VDS = ${fx(vds, 2)} V < Vov  →  ${L('可变电阻区', 'triode region', '可変抵抗領域', '가변 저항 영역')}`, tone: 'volt' },
                          { text: `ID = ${fx(idss, 1)} × (2×${fx(vov, 2)}×${fx(vds, 2)} − ${fx(vds, 2)}²) / ${fx(vpo, 2)}² = ${fx(id, 2)} mA` },
                          {
                            text: `${L('gm（恒流公式）', 'gm (constant-region formula)', 'gm（定電流領域の式）', 'gm(정전류 영역 공식)')} = gm0·(1 − VGS/VGSoff) = ${fx(gm, 2)} mS`,
                            tone: 'signal',
                          },
                        ]
                      : [
                          { text: `VGS = ${fx(vgs, 2)} V,  VGS(off) = ${fx(vgsOff, 2)} V,  Vov = ${fx(vov, 2)} V` },
                          { text: `VDS = ${fx(vds, 2)} V ≥ Vov  →  ${L('恒流区（饱和区）', 'constant-current (saturation)', '定電流領域（飽和領域）', '정전류 영역(포화 영역)')}`, tone: 'teal' },
                          { text: `ID = IDSS·(1 − VGS/VGSoff)² = ${fx(idss, 1)} × (1 − ${fx(vgs, 2)}/${fx(vgsOff, 2)})² = ${fx(id, 2)} mA` },
                          { text: `gm = gm0·(1 − VGS/VGSoff) = ${fx(gm0, 2)} × (1 − ${fx(vgs, 2)}/${fx(vgsOff, 2)}) = ${fx(gm, 2)} mS`, tone: 'signal' },
                        ]
                }
                note={L(
                  '转移特性满足 Shockley 平方律；输出特性在 VDS = Vov 处由可变电阻区转入恒流区。VGS > 0 V 时栅结开始正偏，本实验按 Shockley 方程外推。',
                  'The transfer characteristic follows Shockley’s square law; the output curves leave the ohmic region and enter constant-current operation at VDS = Vov. Above VGS = 0 V the gate junction starts to forward-bias, so the lab extrapolates Shockley’s equation.',
                  '伝達特性は Shockley の二乗則に従い、出力特性は VDS = Vov で可変抵抗領域から定電流領域へ移ります。VGS > 0 V ではゲート接合が順バイアスされ始めるため、Shockley の式を外挿しています。',
                  '전달 특성은 Shockley 제곱 법칙을 따르며, 출력 특성은 VDS = Vov에서 가변 저항 영역에서 정전류 영역으로 넘어갑니다. VGS > 0 V에서는 게이트 접합이 순방향 바이어스되기 시작하므로 Shockley 식을 외삽합니다.',
                )}
              />
            </div>
          </div>

          {/* plots: output family + transfer curve */}
          <div className="grid gap-4 xl:grid-cols-2">
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-1 flex flex-wrap items-start justify-between gap-2 px-1">
                <div>
                  <div className="font-display text-sm font-bold text-ink sm:text-base">
                    {L('输出特性曲线族与预夹断边界', 'Output characteristics & pinch-off boundary', '出力特性曲線族とピンチオフ境界', '출력 특성 곡선군과 핀치오프 경계')}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-ink/50">
                    {L(
                      '不同 VGS 下 ID 随 VDS 的变化：先上升（可变电阻区），越过 VDS = Vov 后进入平坦的恒流区；橙线为当前 VGS。',
                      'ID versus VDS for several VGS values: ID rises in the ohmic region, then levels off in the constant-current region once VDS passes Vov; orange is the present VGS.',
                      '各 VGS における ID–VDS 特性。可変抵抗領域で上昇し、VDS = Vov を越えると平坦な定電流領域に入ります。橙線が現在の VGS です。',
                      '여러 VGS에서의 ID–VDS 특성입니다. 가변 저항 영역에서 상승하고 VDS = Vov를 넘으면 평탄한 정전류 영역에 들어갑니다. 주황색 선이 현재 VGS입니다.',
                    )}
                  </div>
                </div>
              </div>
              <div className="mx-auto w-full max-w-[560px] xl:max-w-none">
                <Plot
                  width={460}
                  height={304}
                  xDomain={[0, VDS_AXIS_MAX]}
                  yDomain={[0, yMax]}
                  xLabel="vDS (V)"
                  yLabel="iD (mA)"
                  series={outputSeries}
                  markers={[qMarker]}
                  vLines={[{ value: vds, color: 'rgba(240,138,60,0.45)' }]}
                  hLines={[{ value: id, color: 'rgba(240,138,60,0.45)' }]}
                  footer={
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
                      <LegendItem color={C.grid} label={L('不同 VGS 的曲线族', 'Curves for other VGS', '各 VGS の曲線', '다른 VGS의 곡선')} />
                      <LegendItem color={C.signal} label={L('当前 VGS 曲线', 'Current VGS curve', '現在の VGS 曲線', '현재 VGS 곡선')} />
                      <LegendItem color={C.logic} dash label={L('预夹断边界 VDS = VGS − VGS(off)', 'Pinch-off boundary VDS = VGS − VGS(off)', 'ピンチオフ境界 VDS = VGS − VGS(off)', '핀치오프 경계 VDS = VGS − VGS(off)')} />
                    </div>
                  }
                />
              </div>
              <div className="mt-1.5 px-1 font-mono text-[10px] text-ink/45">
                {L('曲线族 VGS', 'Family VGS', '曲線族 VGS', '곡선군 VGS')}: {vgsLevels.map((v) => fx(v, 1)).join(' / ')} V
              </div>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-1 px-1">
                <div className="font-display text-sm font-bold text-ink sm:text-base">
                  {L('转移特性曲线（Shockley 方程）', 'Transfer curve (Shockley equation)', '伝達特性曲線（Shockley の式）', '전달 특성 곡선(Shockley 식)')}
                </div>
                <div className="mt-0.5 text-[11px] leading-relaxed text-ink/50">
                  {L(
                    'ID = IDSS(1 − VGS/VGS(off))²：VGS = 0 时 ID = IDSS，VGS = VGS(off) 时 ID = 0；橙点为当前工作点。',
                    'ID = IDSS(1 − VGS/VGS(off))²: ID = IDSS at VGS = 0 and ID = 0 at VGS = VGS(off); the orange dot is the present operating point.',
                    'ID = IDSS(1 − VGS/VGS(off))²：VGS = 0 で ID = IDSS、VGS = VGS(off) で ID = 0。橙点が現在の動作点です。',
                    'ID = IDSS(1 − VGS/VGS(off))²: VGS = 0일 때 ID = IDSS, VGS = VGS(off)일 때 ID = 0입니다. 주황 점이 현재 동작점입니다.',
                  )}
                </div>
              </div>
              <div className="mx-auto w-full max-w-[560px] xl:max-w-none">
                <Plot
                  width={460}
                  height={304}
                  xDomain={[vgsOff, 0.6]}
                  yDomain={[0, yMax]}
                  xLabel="vGS (V)"
                  yLabel="iD (mA)"
                  series={transferSeries}
                  markers={[tMarker]}
                  hLines={[{ value: idss, color: 'rgba(11,125,121,0.6)', label: 'IDSS', dashed: true }]}
                  vLines={[{ value: 0, color: 'rgba(12,26,38,0.4)', label: 'VGS = 0', dashed: true }]}
                  footer={
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
                      <LegendItem color={C.teal} label={L('转移特性（Shockley 方程）', 'Transfer curve (Shockley)', '伝達特性（Shockley）', '전달 특성(Shockley)')} />
                      <LegendItem color={C.signal} label={L('当前工作点 Q', 'Operating point Q', '現在の動作点 Q', '현재 동작점 Q')} />
                      <LegendItem color="rgba(11,125,121,0.6)" dash label="IDSS" />
                      <LegendItem color="rgba(12,26,38,0.4)" dash label="VGS = 0" />
                    </div>
                  }
                />
              </div>
              <div className="mt-1.5 px-1 font-mono text-[10px] text-ink/45">
                VGS(off) = {fx(vgsOff, 2)} V · IDSS = {fx(idss, 1)} mA
              </div>
            </div>
          </div>

          {/* depletion illustration + explanation */}
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
            <div className="rounded-2xl border border-ink/10 bg-[#fffdf8] p-3.5 sm:p-4">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <div className="font-display text-sm font-bold text-ink sm:text-base">
                    {L('栅–沟道耗尽层截面示意', 'Gate–channel depletion cross-section', 'ゲート–チャネル空乏層の断面イメージ', '게이트–채널 공핍층 단면 개념도')}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-ink/50">
                    {L(
                      'VGS 越负，反偏越强，耗尽层越宽，n 沟道越窄；达到 VGS(off) 时沟道被夹断。',
                      'The more negative VGS is, the stronger the reverse bias, the wider the depletion layer, and the narrower the n-channel; at VGS(off) the channel is pinched off.',
                      'VGS が負であるほど逆バイアスが強まり、空乏層が広がって n チャネルが細くなります。VGS(off) でチャネルはピンチオフします。',
                      'VGS가 음수일수록 역바이어스가 강해져 공핍층이 넓어지고 n채널이 좁아집니다. VGS(off)에서 채널이 핀치오프됩니다.',
                    )}
                  </div>
                </div>
              </div>

              <CrossSection vgs={vgs} vgsOff={vgsOff} id={id} />

              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-ink/10 bg-white/70 px-3 py-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                    {L('耗尽层侵占沟道', 'Depletion width', '空乏層の広がり', '공핍층 폭')}
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                      <div className="h-full rounded-full bg-current transition-all" style={{ width: `${deplPct}%` }} />
                    </div>
                    <span className="font-mono text-[11px] font-bold text-current-dark">{deplPct}%</span>
                  </div>
                </div>
                <div className="rounded-xl border border-ink/10 bg-white/70 px-3 py-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                    {L('沟道状态', 'Channel state', 'チャネル状態', '채널 상태')}
                  </div>
                  <div className={cn('mt-1 text-[11.5px] font-bold leading-snug', pinched ? 'text-[#b23a1b]' : 'text-current-dark')}>{crossState}</div>
                </div>
              </div>
              <p className="mt-2 px-1 text-[10px] leading-relaxed text-ink/40">
                {L(
                  '示意图按 VDS 较小的情形绘制，省略了 VDS 增大时漏端耗尽层加宽的不对称性。',
                  'The sketch assumes a small VDS and omits the extra widening of the depletion layer near the drain as VDS rises.',
                  '図は VDS が小さい場合を描いており、VDS の増加に伴いドレイン側の空乏層が広がる非対称性は省略しています。',
                  '그림은 VDS가 작은 경우를 그린 것으로, VDS가 커질 때 드레인 쪽 공핍층이 더 넓어지는 비대칭은 생략했습니다.',
                )}
              </p>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-paper-50/80 p-4 sm:p-5">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                {L('概念解读', 'Concept', '概念', '개념')}
              </div>
              <h4 className="mt-1.5 font-display text-lg font-bold leading-snug text-ink">
                {L('为什么叫“常开型 / 耗尽型”？', 'Why “normally-on” and “depletion mode”?', 'なぜ「ノーマリオン／ディプレッション型」なのか？', '왜 "노멀리 온 / 공핍형"일까요?')}
              </h4>
              <ul className="mt-3 space-y-2.5">
                <li className="flex gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-current-soft font-mono text-[10px] font-bold text-current-dark">1</span>
                  <p className="text-[12px] leading-relaxed text-ink/70">
                    <span className="font-bold text-ink">{L('常开（normally-on）：', 'Normally-on: ', 'ノーマリオン：', '노멀리 온: ')}</span>
                    {L(
                      'VGS = 0 时 n 沟道已经存在，ID = IDSS ≠ 0，不加栅压就能导电。',
                      'at VGS = 0 the n-channel already exists and ID = IDSS ≠ 0, so the device conducts without any gate voltage.',
                      'VGS = 0 でも n チャネルが存在し、ID = IDSS ≠ 0。ゲート電圧なしで導通します。',
                      'VGS = 0일 때도 n채널이 존재해 ID = IDSS ≠ 0이므로 게이트 전압 없이도 전류가 흐릅니다.',
                    )}
                  </p>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-current-soft font-mono text-[10px] font-bold text-current-dark">2</span>
                  <p className="text-[12px] leading-relaxed text-ink/70">
                    <span className="font-bold text-ink">{L('耗尽（depletion）：', 'Depletion: ', 'ディプレッション：', '공핍: ')}</span>
                    {L(
                      '加负的 VGS 使栅–沟道 PN 结反偏，耗尽层展宽、载流子被耗尽，ID 逐渐减小；VGS = VGS(off) 时沟道夹断，ID = 0。',
                      'a negative VGS reverse-biases the gate–channel PN junction, widening the depletion layer and depleting carriers, so ID falls; at VGS = VGS(off) the channel is pinched off and ID = 0.',
                      '負の VGS でゲート–チャネル PN 接合を逆バイアスすると空乏層が広がりキャリアが枯渇して ID が減少し、VGS = VGS(off) でチャネルがピンチオフして ID = 0 になります。',
                      '음의 VGS로 게이트–채널 PN 접합을 역바이어스하면 공핍층이 넓어져 캐리어가 고갈되고 ID가 줄어듭니다. VGS = VGS(off)이면 채널이 핀치오프되어 ID = 0이 됩니다.',
                    )}
                  </p>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal-soft font-mono text-[10px] font-bold text-signal-dark">3</span>
                  <p className="text-[12px] leading-relaxed text-ink/70">
                    <span className="font-bold text-ink">{L('有什么用：', 'Why it matters: ', '用途：', '쓰임새: ')}</span>
                    {L(
                      '反偏栅极带来极高的输入电阻；恒流区中 ID 只由 VGS 决定，因此 JFET 常做高输入阻抗放大器的输入级、恒流源或压控电阻。',
                      'the reverse-biased gate gives an extremely high input resistance, and in the constant-current region ID depends only on VGS — ideal for high-impedance amplifier inputs, current sources, or voltage-controlled resistors.',
                      '逆バイアスされたゲートは非常に高い入力抵抗を与え、定電流領域では ID が VGS だけで決まるため、高入力インピーダンス増幅器の入力段・定電流源・電圧制御抵抗として使われます。',
                      '역바이어스된 게이트는 입력 저항이 매우 크고, 정전류 영역에서 ID가 VGS로만 정해지므로 고입력 임피던스 증폭기 입력단, 정전류원, 전압 제어 저항으로 쓰입니다.',
                    )}
                  </p>
                </li>
              </ul>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-ink/10 bg-white/75 px-2.5 py-2 text-center">
                  <div className="text-[9.5px] font-semibold uppercase tracking-wider text-ink/40">IDSS</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-current-dark">{fx(idss, 1)} <span className="text-[10px] font-semibold text-ink/45">mA</span></div>
                </div>
                <div className="rounded-xl border border-ink/10 bg-white/75 px-2.5 py-2 text-center">
                  <div className="text-[9.5px] font-semibold uppercase tracking-wider text-ink/40">VGS(off)</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-signal-dark">{fx(vgsOff, 1)} <span className="text-[10px] font-semibold text-ink/45">V</span></div>
                </div>
                <div className="rounded-xl border border-ink/10 bg-white/75 px-2.5 py-2 text-center">
                  <div className="text-[9.5px] font-semibold uppercase tracking-wider text-ink/40">gm0</div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-ink">{fx(gm0, 2)} <span className="text-[10px] font-semibold text-ink/45">mS</span></div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default JfetLab;
