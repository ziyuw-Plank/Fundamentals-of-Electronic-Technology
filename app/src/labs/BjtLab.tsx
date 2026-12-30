import { useEffect, useId, useMemo, useState, type ReactNode } from 'react';
import { Plot, type PlotMarker, type PlotSeries } from '../components/lab/Plot';
import { Readout, Segmented, Slider, StatusPill, Toggle } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn } from '../lib/utils';
import type { LabProps } from './types';

/* ================================================================== */
/*  Model constants & helpers                                          */
/* ================================================================== */

const VBE = 0.7; // V, base-emitter turn-on voltage
const VCE_SAT = 0.2; // V, collector-emitter saturation voltage
const VA = 100; // V, Early voltage (kept fixed for the curve family)
const VT_THERMAL = 26; // mV, thermal voltage at room temperature
const VCC_MAX = 20; // V, fixed x-axis for output characteristics

const C = {
  ink: '#0c1a26',
  signal: '#ee5b2b',
  teal: '#0b7d79',
  faint: 'rgba(12,26,38,0.28)',
  grid: 'rgba(11,125,121,0.5)',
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

function ohmParts(ohm: number): { value: string; unit: string } {
  if (!Number.isFinite(ohm)) return { value: '∞', unit: 'Ω' };
  if (ohm >= 1000) return { value: fx(ohm / 1000, 2), unit: 'kΩ' };
  return { value: fx(ohm, 0), unit: 'Ω' };
}

function cnum(config: Record<string, unknown> | undefined, key: string, fallback: number): number {
  const v = config?.[key];
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

/* ================================================================== */
/*  Large-signal bias solution                                         */
/* ================================================================== */

type Region = 'cutoff' | 'active' | 'saturation';

interface BiasSolution {
  region: Region;
  ib: number; // mA
  ic: number; // mA
  vce: number; // V
  betaIb: number; // mA
}

/**
 * Fixed-bias NPN solution with a small, consistent Early effect:
 *   IB = (VBB - VBE)/RB                (if VBB > VBE, else 0)
 *   forward-active: iC = β·IB·(1 + VCE/VA), VCE = VCC - IC·RC
 *   saturation:     VCE = 0.2 V, IC = (VCC - 0.2 V)/RC
 */
function solveBias(vcc: number, vbb: number, rbK: number, rcK: number, beta: number): BiasSolution {
  const ib = vbb > VBE ? (vbb - VBE) / rbK : 0;
  const betaIb = beta * ib;
  if (ib <= 1e-12) {
    return { region: 'cutoff', ib: 0, ic: 0, vce: vcc, betaIb: 0 };
  }
  // Forward-active with Early effect:
  // IC(1 + β·IB·RC/VA) = β·IB·(1 + VCC/VA)
  const icActive = (betaIb * (1 + vcc / VA)) / (1 + (betaIb * rcK) / VA);
  const vceActive = vcc - icActive * rcK;
  if (vceActive <= VCE_SAT) {
    return {
      region: 'saturation',
      ib,
      ic: (vcc - VCE_SAT) / rcK,
      vce: VCE_SAT,
      betaIb,
    };
  }
  return { region: 'active', ib, ic: icActive, vce: vceActive, betaIb };
}

/** Output-characteristic curve iC(vCE) for one base current (mA in, mA out). */
function icCurve(ibLevel: number, vce: number, beta: number): number {
  if (ibLevel <= 0 || vce <= 0) return 0;
  const knee = beta * ibLevel * (1 + VCE_SAT / VA);
  if (vce < VCE_SAT) return (knee * vce) / VCE_SAT;
  return beta * ibLevel * (1 + vce / VA);
}

function sampleIcCurve(ibLevel: number, beta: number, xMax: number): [number, number][] {
  const pts: [number, number][] = [];
  const kneePts = 5;
  for (let k = 0; k <= kneePts; k++) {
    const x = (VCE_SAT * k) / kneePts;
    pts.push([x, icCurve(ibLevel, x, beta)]);
  }
  const body = 60;
  for (let k = 1; k <= body; k++) {
    const x = VCE_SAT + ((xMax - VCE_SAT) * k) / body;
    pts.push([x, icCurve(ibLevel, x, beta)]);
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

/* ================================================================== */
/*  Schematic: fixed-bias common-emitter stage (curves tab)            */
/* ================================================================== */

function NpnSymbol({ bx, by }: { bx: number; by: number }) {
  // NPN with base bar at x=bx, y=by; collector terminal (bx+18, by-18), emitter (bx+18, by+18)
  return (
    <g>
      <line x1={bx} y1={by - 13} x2={bx} y2={by + 13} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
      <line x1={bx + 2} y1={by - 6} x2={bx + 18} y2={by - 18} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={bx + 2} y1={by + 6} x2={bx + 18} y2={by + 18} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <polygon points={`${bx + 18},${by + 18} ${bx + 8.6},${by + 15.8} ${bx + 12.4},${by + 10.2}`} fill={C.ink} />
    </g>
  );
}

function FlowDot({ path, dur, color, begin = '0s' }: { path: string; dur: number; color: string; begin?: string }) {
  return (
    <circle r="2.6" fill={color}>
      <animateMotion path={path} dur={`${dur.toFixed(2)}s`} repeatCount="indefinite" begin={begin} />
    </circle>
  );
}

function BiasSchematic({
  vcc,
  vbb,
  rb,
  rc,
  ib,
  ic,
}: {
  vcc: number;
  vbb: number;
  rb: number;
  rc: number;
  ib: number; // mA
  ic: number; // mA
}) {
  const ibUa = ib * 1000;
  const hasBase = ibUa > 0.01;
  const hasCollector = ic > 0.001;
  const durBase = clamp(7 / Math.sqrt(Math.max(ibUa, 0.5)), 0.7, 3.2);
  const durColl = clamp(1.5 / Math.sqrt(Math.max(ic, 0.02)), 0.45, 2.6);
  return (
    <svg viewBox="0 0 320 226" className="h-auto w-full" role="img" aria-label="NPN common-emitter fixed-bias schematic">
      {/* VCC rail */}
      <path d="M150 30 H294" className="schematic-wire" />
      <text x="294" y="17" textAnchor="end" className="schematic-value" fill="#c84016">
        VCC = {fx(vcc, 1)} V
      </text>

      {/* RC */}
      <path d="M224 30 V44 L231 47.2 L217 53.5 L231 59.8 L217 66.2 L231 72.5 L217 78.8 L224 82 V122" className="schematic-wire" />
      <text x="238" y="55" className="schematic-label">RC</text>
      <text x="238" y="69" className="schematic-value">{fx(rc, 1)} kΩ</text>

      {/* Transistor */}
      <circle cx="214" cy="140" r="26" fill="rgba(255,255,255,0.65)" stroke="rgba(12,26,38,0.10)" />
      <NpnSymbol bx={196} by={140} />
      {/* collector diagonal is part of NpnSymbol: from (198,134) to (214,122); vertical stub to RC */}
      <path d="M214 122 V82" className="schematic-wire" />
      <path d="M214 158 V198" className="schematic-wire" />
      <text x="238" y="140" className="schematic-value">Q1</text>

      {/* base lead + RB + VBB */}
      <path d="M176 140 H196" className="schematic-wire" />
      <path d="M122 140 H176" className="schematic-wire" />
      <path d="M52 140 H64 L72 132 L82 148 L92 132 L102 148 L112 132 L122 140" className="schematic-wire" />
      <text x="86" y="116" textAnchor="middle" className="schematic-label">RB</text>
      <text x="86" y="163" textAnchor="middle" className="schematic-value">{fx(rb, 0)} kΩ</text>

      {/* VBB branch */}
      <path d="M52 140 V167" className="schematic-wire" />
      <line x1="42" y1="167" x2="62" y2="167" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
      <line x1="47" y1="175" x2="57" y2="175" stroke={C.ink} strokeWidth={4.4} strokeLinecap="round" />
      <path d="M52 175 V198" className="schematic-wire" />
      <text x="39" y="154" textAnchor="end" className="schematic-label">VBB</text>
      <text x="39" y="178" textAnchor="end" className="schematic-value">{fx(vbb, 2)} V</text>

      {/* ground rail */}
      <path d="M52 198 H214" className="schematic-wire" strokeWidth={1.8} />
      <circle cx="52" cy="140" r="2.6" className="schematic-node" />
      <circle cx="214" cy="198" r="2.6" className="schematic-node" />
      <path d="M204 204 H224 M209 209 H219 M212.5 214 H215.5" stroke={C.ink} strokeWidth={2} strokeLinecap="round" fill="none" />

      {/* current arrows + labels */}
      <polygon points="160,140 150,135.4 150,144.6" fill={C.signal} />
      <text x="143" y="131" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
        IB
      </text>
      <path d="M232 86 V98" stroke={C.teal} strokeWidth={2} strokeLinecap="round" />
      <polygon points="232,104 227.4,95 236.6,95" fill={C.teal} />
      <text x="240" y="98" fontSize="10.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
        IC
      </text>

      {/* animated charge flow */}
      {hasBase && (
        <g opacity={0.95}>
          <FlowDot path="M124 140 H172" dur={durBase} color={C.signal} />
          <FlowDot path="M124 140 H172" dur={durBase} color={C.signal} begin={`-${(durBase / 2).toFixed(2)}s`} />
        </g>
      )}
      {hasCollector && (
        <g opacity={0.95}>
          <FlowDot path="M214 84 V118" dur={durColl} color={C.teal} />
          <FlowDot path="M214 84 V118" dur={durColl} color={C.teal} begin={`-${(durColl / 2).toFixed(2)}s`} />
          <FlowDot path="M214 162 V196" dur={durColl} color={C.teal} />
          <FlowDot path="M214 162 V196" dur={durColl} color={C.teal} begin={`-${(durColl / 2).toFixed(2)}s`} />
        </g>
      )}
    </svg>
  );
}

/* ================================================================== */
/*  Schematic: RC-coupled common-emitter amplifier (amp tab)           */
/* ================================================================== */

function AmpSchematic({
  vcc,
  rb,
  rc,
  rl,
  vin,
  gain,
}: {
  vcc: number;
  rb: number;
  rc: number;
  rl: number;
  vin: number; // mV peak
  gain: number;
}) {
  const flowing = Math.abs(gain) > 0.01;
  return (
    <svg viewBox="0 0 340 226" className="h-auto w-full" role="img" aria-label="RC-coupled common-emitter amplifier schematic">
      {/* VCC rail */}
      <path d="M104 28 H306" className="schematic-wire" />
      <text x="306" y="16" textAnchor="end" className="schematic-value" fill="#c84016">VCC = {fx(vcc, 1)} V</text>

      {/* RB */}
      <path d="M104 28 V42 L111 45.2 L97 51.5 L111 57.8 L97 64.2 L111 70.5 L97 76.8 L104 80 V140" className="schematic-wire" />
      <text x="118" y="55" className="schematic-label">RB</text>
      <text x="118" y="69" className="schematic-value">{fx(rb, 0)} kΩ</text>

      {/* input source + C1 */}
      <circle cx="46" cy="140" r="2.6" className="schematic-node" />
      <path d="M46 140 V159" className="schematic-wire" />
      <circle cx="46" cy="172" r="13" fill="#fffdf8" stroke={C.ink} strokeWidth={2} />
      <path d="M38 172 Q42 163.5 46 172 T54 172" fill="none" stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
      <path d="M46 185 V198" className="schematic-wire" />
      <text x="1" y="162" className="schematic-label">vin</text>
      <text x="1" y="176" className="schematic-value">{fx(vin, 1)} mV</text>

      <path d="M46 140 H78 M85 140 H104" className="schematic-wire" />
      <path d="M78 131 V149 M85 131 V149" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <text x="81.5" y="122" textAnchor="middle" className="schematic-label">C1</text>

      {/* base wire */}
      <path d="M104 140 H176" className="schematic-wire" />
      <circle cx="104" cy="140" r="2.6" className="schematic-node" />

      {/* transistor */}
      <circle cx="200" cy="140" r="26" fill="rgba(255,255,255,0.65)" stroke="rgba(12,26,38,0.10)" />
      <NpnSymbol bx={190} by={140} />
      <path d="M208 122 V80" className="schematic-wire" />
      <path d="M208 158 V198" className="schematic-wire" />
      <text x="228" y="142" className="schematic-value">Q1</text>

      {/* RC */}
      <path d="M208 28 V42 L215 45.2 L201 51.5 L215 57.8 L201 64.2 L215 70.5 L201 76.8 L208 80" className="schematic-wire" />
      <path d="M208 28 V42" className="schematic-wire" />
      <text x="220" y="55" className="schematic-label">RC</text>
      <text x="220" y="69" className="schematic-value">{fx(rc, 1)} kΩ</text>

      {/* C2 + RL */}
      <circle cx="208" cy="122" r="2.6" className="schematic-node" />
      <path d="M208 122 H252 M259 122 H282" className="schematic-wire" />
      <path d="M252 113 V131 M259 113 V131" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <text x="255.5" y="104" textAnchor="middle" className="schematic-label">C2</text>
      <text x="243" y="139" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">vo</text>

      <circle cx="282" cy="122" r="2.6" className="schematic-node" />
      <path d="M282 122 V134 L289 137.2 L275 143.5 L289 149.8 L275 156.2 L289 162.5 L275 168.8 L282 172 V198" className="schematic-wire" />
      <text x="294" y="146" className="schematic-label">RL</text>
      <text x="294" y="160" className="schematic-value">{fx(rl, 1)} kΩ</text>

      {/* ground rail */}
      <path d="M46 198 H282" className="schematic-wire" strokeWidth={1.8} />
      <circle cx="208" cy="198" r="2.6" className="schematic-node" />
      <circle cx="46" cy="198" r="2.6" className="schematic-node" />
      <circle cx="282" cy="198" r="2.6" className="schematic-node" />
      <path d="M150 204 H174 M155 209 H169 M159 214 H165" stroke={C.ink} strokeWidth={2} strokeLinecap="round" fill="none" />

      {/* animated signal flow */}
      {flowing && (
        <g opacity={0.95}>
          <FlowDot path="M87 140 H172" dur={1.5} color={C.signal} />
          <FlowDot path="M87 140 H172" dur={1.5} color={C.signal} begin="-0.75s" />
          <FlowDot path="M208 84 V118" dur={1.5} color={C.teal} begin="-0.35s" />
          <FlowDot path="M261 122 H279" dur={1.5} color={C.teal} />
        </g>
      )}
    </svg>
  );
}

/* ================================================================== */
/*  Oscilloscope                                                       */
/* ================================================================== */

function useScopePhase(active: boolean): number {
  const [phase, setPhase] = useState(0.65);
  useEffect(() => {
    if (!active) return;
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduce) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.06, Math.max(0, (now - last) / 1000));
      last = now;
      setPhase((p) => (p + dt * 1.75) % (Math.PI * 2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return phase;
}

function BjtScope({
  vinMv,
  gain,
  vceq,
  vcc,
}: {
  vinMv: number;
  gain: number;
  vceq: number;
  vcc: number;
}) {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const phase = useScopePhase(true);

  const W = 560;
  const H = 238;
  const bx = 18;
  const by = 34;
  const bw = 524;
  const bh = 178;
  const cy = by + bh / 2;
  const midX = bx + bw / 2;

  const vpV = vinMv / 1000;
  const peakOut = Math.abs(gain) * vpV;
  const down = Math.max(vceq - VCE_SAT, 0.001);
  const up = Math.max(vcc - vceq, 0.001);
  // Auto-range: unclipped signals fill the screen; clipping is shown against the rails.
  const pxPerVolt = Math.min(76 / Math.max(down, up), (76 * 0.72) / Math.max(peakOut, 1e-6));
  const yOut = (v: number) => cy - (v - vceq) * pxPerVolt;
  const yIn = (v: number) => cy - v * 46;

  const N = 200;
  const CYCLES = 2;
  const inPts: string[] = [];
  const outPts: string[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const th = 2 * Math.PI * CYCLES * u + phase;
    const s = Math.sin(th);
    inPts.push(`${(bx + u * bw).toFixed(1)},${yIn(s).toFixed(1)}`);
    const vce = clamp(vceq + gain * vpV * s, VCE_SAT, vcc);
    outPts.push(`${(bx + u * bw).toFixed(1)},${yOut(vce).toFixed(1)}`);
  }
  const inPath = `M${inPts.join(' L')}`;
  const outPath = `M${outPts.join(' L')}`;
  const lastIn = inPts[N].split(',');
  const lastOut = outPts[N].split(',');

  const railTop = yOut(vcc);
  const railBot = yOut(VCE_SAT);
  const railVisible = (y: number) => y > by - 4 && y < by + bh + 4;
  const railLabelY = (y: number) => clamp(y - 5, by + 11, by + bh - 6);

  const gridX = Array.from({ length: 11 }, (_, i) => bx + (bw * i) / 10);
  const gridY = Array.from({ length: 7 }, (_, i) => by + (bh * i) / 6);
  const clipId = `${uid}-clip`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={L('双踪示波器：输入与输出波形', 'Dual-trace oscilloscope: input and output waveforms', '2CH オシロスコープ：入力と出力の波形', '2채널 오실로스코프: 입력과 출력 파형')}>
      <defs>
        <clipPath id={clipId}>
          <rect x={bx} y={by} width={bw} height={bh} rx={10} />
        </clipPath>
      </defs>
      <rect x="0" y="0" width={W} height={H} rx="16" fill="#0a1622" />
      <rect x={bx} y={by} width={bw} height={bh} rx="10" fill="#0c1b28" stroke="rgba(160,200,220,0.18)" />
      {gridX.map((x, i) => (
        <line key={`gx${i}`} x1={x} x2={x} y1={by} y2={by + bh} stroke={i === 5 ? 'rgba(160,200,220,0.22)' : 'rgba(160,200,220,0.08)'} strokeWidth={i === 5 ? 1.2 : 1} />
      ))}
      {gridY.map((y, i) => (
        <line key={`gy${i}`} x1={bx} x2={bx + bw} y1={y} y2={y} stroke={i === 3 ? 'rgba(160,200,220,0.22)' : 'rgba(160,200,220,0.08)'} strokeWidth={i === 3 ? 1.2 : 1} />
      ))}
      <line x1={midX} x2={midX} y1={by} y2={by + bh} stroke="rgba(160,200,220,0.10)" strokeDasharray="3 5" />

      <g clipPath={`url(#${clipId})`}>
        {/* supply rails */}
        {railVisible(railTop) && (
          <>
            <line x1={bx} x2={bx + bw} y1={railTop} y2={railTop} stroke="rgba(255,180,140,0.45)" strokeDasharray="5 5" strokeWidth={1.2} />
            <text x={bx + bw - 8} y={railLabelY(railTop)} textAnchor="end" fontSize="9.5" fontFamily="'JetBrains Mono Variable', monospace" fill="rgba(255,180,140,0.75)">
              VCC = {fx(vcc, 1)} V
            </text>
          </>
        )}
        {railVisible(railBot) && (
          <>
            <line x1={bx} x2={bx + bw} y1={railBot} y2={railBot} stroke="rgba(255,180,140,0.45)" strokeDasharray="5 5" strokeWidth={1.2} />
            <text x={bx + bw - 8} y={railLabelY(railBot)} textAnchor="end" fontSize="9.5" fontFamily="'JetBrains Mono Variable', monospace" fill="rgba(255,180,140,0.75)">
              0.2 V
            </text>
          </>
        )}

        {/* traces: glow + core */}
        <path d={inPath} fill="none" stroke="#ff7a4d" strokeWidth={7} opacity={0.16} strokeLinecap="round" strokeLinejoin="round" />
        <path d={outPath} fill="none" stroke="#2fd4c8" strokeWidth={8} opacity={0.14} strokeLinecap="round" strokeLinejoin="round" />
        <path d={inPath} fill="none" stroke="#ff8a60" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" />
        <path d={outPath} fill="none" stroke="#3fe0d3" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={lastIn[0]} cy={lastIn[1]} r={3.2} fill="#ffb08f" />
        <circle cx={lastOut[0]} cy={lastOut[1]} r={3.8} fill="#c9fff8" />
      </g>

      {/* channel tags */}
      <g fontFamily="'JetBrains Mono Variable', ui-monospace, monospace" fontSize="11" fontWeight={700}>
        <circle cx={bx + 12} cy={21} r={3.2} fill="#ff8a60" />
        <text x={bx + 21} y={25} fill="#ffb08f">CH1 · vin</text>
        <circle cx={bx + bw - 104} cy={21} r={3.2} fill="#3fe0d3" />
        <text x={bx + bw - 95} y={25} fill="#9ff2ea">CH2 · vCE</text>
      </g>
      <text x={bx + bw - 8} y={25} textAnchor="end" fontSize="9.5" fill="rgba(200,225,238,0.5)" fontFamily="'JetBrains Mono Variable', monospace">
        {L('自动量程 · 2 周期', 'auto range · 2 cycles', '自動レンジ · 2 周期', '자동 범위 · 2주기')}
      </text>
    </svg>
  );
}

/* ================================================================== */
/*  Main lab                                                           */
/* ================================================================== */

type Mode = 'curves' | 'amp';

const CURVE_PRESETS = [
  { key: 'active', vcc: 12, vbb: 2.5, rb: 100, rc: 2, beta: 150 },
  { key: 'sat', vcc: 12, vbb: 5, rb: 50, rc: 2, beta: 150 },
  { key: 'cutoff', vcc: 12, vbb: 0.5, rb: 100, rc: 2, beta: 150 },
] as const;

const AMP_PRESETS = [
  { key: 'small', vcc: 12, rc: 2, beta: 150, rl: 2, ieq: 1, vin: 10 },
  { key: 'clip', vcc: 12, rc: 2, beta: 300, rl: 2, ieq: 5, vin: 30 },
] as const;

export function BjtLab({ config }: LabProps = {}) {
  const L = useL();

  const [mode, setMode] = useState<Mode>(() => (config?.mode === 'amp' ? 'amp' : 'curves'));
  const [vcc, setVcc] = useState(() => clamp(cnum(config, 'vcc', 12), 5, 20));
  const [vbb, setVbb] = useState(() => clamp(cnum(config, 'vbb', 2.5), 0, 5));
  const [rb, setRb] = useState(() => clamp(cnum(config, 'rb', 100), 10, 1000));
  const [rc, setRc] = useState(() => clamp(cnum(config, 'rc', 2), 0.5, 10));
  const [beta, setBeta] = useState(() => clamp(cnum(config, 'beta', 150), 50, 300));

  const [rl, setRl] = useState(() => clamp(cnum(config, 'rl', 2), 0.5, 10));
  const [ieq, setIeq] = useState(() => clamp(cnum(config, 'ieq', 1), 0.2, 8));
  const [vin, setVin] = useState(() => clamp(cnum(config, 'vin', 10), 1, 30));
  const [useQ, setUseQ] = useState(() => config?.useQ === true);

  const reset = () => {
    setVcc(12);
    setVbb(2.5);
    setRb(100);
    setRc(2);
    setBeta(150);
    setRl(2);
    setIeq(1);
    setVin(10);
    setUseQ(false);
  };

  /* ---------------- curves tab model ---------------- */
  const q = useMemo(() => solveBias(vcc, vbb, rb, rc, beta), [vcc, vbb, rb, rc, beta]);

  const regionLabel = L(
    q.region === 'active' ? '放大区' : q.region === 'saturation' ? '饱和区' : '截止区',
    q.region === 'active' ? 'Forward-active' : q.region === 'saturation' ? 'Saturation' : 'Cutoff',
    q.region === 'active' ? '増幅領域' : q.region === 'saturation' ? '飽和領域' : '遮断領域',
    q.region === 'active' ? '활성 영역' : q.region === 'saturation' ? '포화 영역' : '차단 영역',
  );

  const curveData = useMemo(() => {
    const icSatLimit = (vcc - VCE_SAT) / rc;
    const maxIb = Math.max(q.ib, icSatLimit / beta, 0.02);
    const levels = [1, 2, 3, 4, 5].map((k) => (maxIb * k) / 5);
    const yMax = niceMax(Math.max(vcc / rc, q.betaIb, q.ic, 0.1) * 1.12);
    const familySeries: PlotSeries[] = levels.map((lv) => ({
      points: sampleIcCurve(lv, beta, VCC_MAX),
      color: C.grid,
      width: 1.7,
      opacity: 0.85,
    }));
    return { levels, yMax, familySeries, icSatLimit };
  }, [vcc, rc, beta, q.ib, q.betaIb, q.ic]);

  const curveSeries: PlotSeries[] = useMemo(() => {
    const out: PlotSeries[] = [
      ...curveData.familySeries,
      // saturation edge at VCE(sat)
      { points: [[VCE_SAT, 0], [VCE_SAT, curveData.yMax]], color: C.faint, width: 1.3, dashed: true },
      // DC load line: (VCC, 0) -> (0, VCC/RC)
      { points: [[vcc, 0], [0, vcc / rc]], color: C.ink, width: 2.1, dashed: true },
    ];
    if (q.ib > 1e-7) {
      out.push({ points: sampleIcCurve(q.ib, beta, VCC_MAX), color: C.signal, width: 2.7 });
    }
    return out;
  }, [curveData, vcc, rc, q.ib, beta]);

  const curveMarkers: PlotMarker[] = [
    { x: q.vce, y: q.ic, color: C.signal, label: 'Q', ring: true, r: 5 },
  ];

  /* ---------------- amp tab model ---------------- */
  const alpha = beta / (1 + beta);
  const qIeq = q.ic + q.ib; // mA, emitter current of the tab-1 Q point
  const ieqUsed = useQ ? qIeq : ieq;
  const icq = alpha * ieqUsed;
  const vceqRaw = vcc - icq * rc;
  const vceq = clamp(vceqRaw, VCE_SAT, vcc);
  const rbe = ieqUsed > 1e-9 ? 200 + ((1 + beta) * VT_THERMAL) / ieqUsed : Infinity;
  const rlEff = (rc * rl) / (rc + rl); // kΩ
  const av = ieqUsed > 1e-9 ? -(beta * rlEff * 1000) / rbe : 0;
  const avMag = Math.abs(av);
  const rbeParts = ohmParts(rbe);
  const riOhm = Number.isFinite(rbe) ? (rb * 1000 * rbe) / (rb * 1000 + rbe) : rb * 1000;
  const riParts = ohmParts(riOhm);
  const db = avMag > 1e-9 ? 20 * Math.log10(avMag) : null;
  const vpV = vin / 1000;
  const peakIdeal = avMag * vpV;
  const headroom = Math.max(0, Math.min(vceq - VCE_SAT, vcc - vceq));
  const qBad = useQ && q.region !== 'active';
  const manualBad = !useQ && vceqRaw < VCE_SAT - 1e-9;
  const biasBad = qBad || manualBad;
  const clippedReal = peakIdeal > headroom + 1e-9;
  const clipped = biasBad || clippedReal;

  const peakActual = useMemo(() => {
    let m = 0;
    for (let i = 0; i < 360; i++) {
      const s = Math.sin((i / 360) * Math.PI * 2);
      const v = clamp(vceq + av * vpV * s, VCE_SAT, vcc) - vceq;
      if (Math.abs(v) > m) m = Math.abs(v);
    }
    return m;
  }, [vceq, av, vpV, vcc]);

  /* ---------------- header status ---------------- */
  const pillTone: 'good' | 'warn' | 'bad' =
    mode === 'curves'
      ? q.region === 'active'
        ? 'good'
        : q.region === 'saturation'
          ? 'warn'
          : 'bad'
      : biasBad
        ? 'bad'
        : clipped
          ? 'warn'
          : 'good';
  const pillText =
    mode === 'curves'
      ? regionLabel
      : biasBad
        ? L('静态点不在放大区', 'Bias not in active region', '静動作点が増幅領域外', '정적 동작점이 활성 영역 밖')
        : clipped
          ? L('输出削波', 'Output clipping', '出力クリッピング', '출력 클리핑')
          : L('线性放大', 'Linear amplification', 'リニア増幅', '선형 증폭');

  const toggleOn = L('开', 'ON', 'オン', '켬');
  const toggleOff = L('关', 'OFF', 'オフ', '끔');

  return (
    <div className="lab-panel overflow-hidden">
      {/* ============ header ============ */}
      <div className="relative border-b border-ink/10 bg-[#fbf9f4] px-4 pb-4 pt-5 sm:px-6 sm:pb-5">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-signal/[0.07] via-paper-100/40 to-transparent" aria-hidden="true" />
        <div className="relative flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 max-w-3xl">
            <div className="eyebrow">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
              {L('模拟电子 · 交互实验', 'Analog · Interactive lab', 'アナログ · インタラクティブ実験', '아날로그 · 인터랙티브 실험')}
            </div>
            <h3 className="mt-1.5 font-display text-[1.35rem] font-bold leading-tight text-ink sm:text-[1.65rem]">
              {L('NPN 三极管共射实验台', 'NPN BJT Common-Emitter Bench', 'NPN トランジスタ エミッタ接地実験台', 'NPN BJT 이미터 접지 실험대')}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink/60 sm:text-[13px]">
              {L(
                '拖动滑块改变偏置与负载，观察三极管在截止、放大、饱和三个工作区之间切换；再切到共射放大器，用双踪示波器观察反相放大的正弦波与削波。',
                'Turn the sliders to move the transistor between cutoff, forward-active, and saturation, then switch to the common-emitter amplifier and watch an anti-phase sine wave grow and clip on the dual-trace scope.',
                'スライダーでバイアスと負荷を変え、遮断・増幅・飽和の各領域での挙動を観察します。エミッタ接地増幅器に切り替えると、逆相に増幅される正弦波とクリッピングをオシロスコープで確認できます。',
                '슬라이더로 바이어스와 부하를 바꾸며 차단·활성·포화 영역의 변화를 관찰하고, 이미터 접지 증폭기 탭에서는 역상으로 증폭되는 정현파와 클리핑을 오실로스코프로 확인하세요.',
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
          <Segmented<Mode>
            value={mode}
            onChange={setMode}
            options={[
              {
                value: 'curves',
                label: (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono text-[10px] opacity-55">A</span>
                    {L('输出特性与工作区', 'Output curves & regions', '出力特性と動作領域', '출력 특성과 동작 영역')}
                  </span>
                ),
              },
              {
                value: 'amp',
                label: (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono text-[10px] opacity-55">B</span>
                    {L('共射放大器', 'CE amplifier', 'エミッタ接地増幅器', '이미터 접지 증폭기')}
                  </span>
                ),
              },
            ]}
          />
          <StatusPill tone={pillTone}>
            <span className={cn('h-1.5 w-1.5 rounded-full', pillTone === 'good' ? 'bg-[#1e6b39]' : pillTone === 'warn' ? 'bg-[#98600b]' : 'bg-[#b23a1b]')} />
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
              <span className="font-mono text-[10px] text-ink/35">{mode === 'curves' ? 'A' : 'B'}</span>
            </div>

            {mode === 'curves' ? (
              <div className="space-y-4">
                <Slider label="VCC" value={vcc} min={5} max={20} step={0.5} unit="V" digits={1} onChange={setVcc} hint={L('电源电压', 'supply', '電源電圧', '전원 전압')} />
                <Slider label="VBB" value={vbb} min={0} max={5} step={0.05} unit="V" digits={2} onChange={setVbb} color="teal" hint={L('基极偏置', 'base bias', 'ベースバイアス', '베이스 바이어스')} />
                <Slider
                  label={L('基极电阻 RB', 'Base resistor RB', 'ベース抵抗 RB', '베이스 저항 RB')}
                  value={rb}
                  min={10}
                  max={1000}
                  step={5}
                  unit="kΩ"
                  digits={0}
                  onChange={setRb}
                />
                <Slider
                  label={L('集电极电阻 RC', 'Collector resistor RC', 'コレクタ抵抗 RC', '컬렉터 저항 RC')}
                  value={rc}
                  min={0.5}
                  max={10}
                  step={0.1}
                  unit="kΩ"
                  digits={1}
                  onChange={setRc}
                  color="teal"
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
              </div>
            ) : (
              <div className="space-y-4">
                <Slider label="VCC" value={vcc} min={5} max={20} step={0.5} unit="V" digits={1} onChange={setVcc} />
                <Slider
                  label={L('基极电阻 RB', 'Base resistor RB', 'ベース抵抗 RB', '베이스 저항 RB')}
                  value={rb}
                  min={10}
                  max={1000}
                  step={5}
                  unit="kΩ"
                  digits={0}
                  onChange={setRb}
                  color="teal"
                />
                <Slider
                  label={L('集电极电阻 RC', 'Collector resistor RC', 'コレクタ抵抗 RC', '컬렉터 저항 RC')}
                  value={rc}
                  min={0.5}
                  max={10}
                  step={0.1}
                  unit="kΩ"
                  digits={1}
                  onChange={setRc}
                />
                <Slider
                  label={L('负载电阻 RL', 'Load resistor RL', '負荷抵抗 RL', '부하 저항 RL')}
                  value={rl}
                  min={0.5}
                  max={10}
                  step={0.1}
                  unit="kΩ"
                  digits={1}
                  onChange={setRl}
                  color="teal"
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
                  label={L('输入幅度 vin (峰值)', 'Input amplitude vin (peak)', '入力振幅 vin（ピーク）', '입력 진폭 vin(피크)')}
                  value={vin}
                  min={1}
                  max={30}
                  step={0.5}
                  unit="mV"
                  digits={1}
                  onChange={setVin}
                  hint={L('正弦波', 'sine', '正弦波', '정현파')}
                />
                <Toggle
                  label={L('取用第一页 Q 点（IEQ = IC + IB）', 'Use Q-point from tab A (IEQ = IC + IB)', 'タブAのQ点を使用（IEQ = IC + IB）', '탭 A의 Q점 사용(IEQ = IC + IB)')}
                  checked={useQ}
                  onChange={setUseQ}
                  onLabel={toggleOn}
                  offLabel={toggleOff}
                  tone="teal"
                />
                {useQ ? (
                  <div className="rounded-xl border border-dashed border-ink/20 bg-white/60 px-3 py-2.5">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                      {L('IEQ（取自 Q 点）', 'IEQ (from Q-point)', 'IEQ（Q点から）', 'IEQ(Q점에서)')}
                    </div>
                    <div className="mt-0.5 font-mono text-base font-bold text-ink">
                      {fx(qIeq, 3)}
                      <span className="ml-1 text-[11px] font-semibold text-ink/50">mA</span>
                    </div>
                  </div>
                ) : (
                  <Slider
                    label={L('静态发射极电流 IEQ', 'Quiescent emitter current IEQ', '静電エミッタ電流 IEQ', '정적 이미터 전류 IEQ')}
                    value={ieq}
                    min={0.2}
                    max={8}
                    step={0.05}
                    unit="mA"
                    digits={2}
                    onChange={setIeq}
                    hint={L('≈ ICQ', '≈ ICQ', '≈ ICQ', '≈ ICQ')}
                  />
                )}
              </div>
            )}

            <div className="mt-4 border-t border-ink/10 pt-3">
              <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                {L('快速场景', 'Quick scenes', 'クイックシーン', '빠른 장면')}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {mode === 'curves'
                  ? CURVE_PRESETS.map((p) => (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => {
                          setVcc(p.vcc);
                          setVbb(p.vbb);
                          setRb(p.rb);
                          setRc(p.rc);
                          setBeta(p.beta);
                        }}
                        className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink/70 transition-all hover:border-signal/50 hover:bg-signal-soft hover:text-signal-dark active:scale-95"
                      >
                        {p.key === 'active'
                          ? L('放大区', 'Forward-active', '増幅領域', '활성 영역')
                          : p.key === 'sat'
                            ? L('饱和区', 'Saturation', '飽和領域', '포화 영역')
                            : L('截止区', 'Cutoff', '遮断領域', '차단 영역')}
                      </button>
                    ))
                  : AMP_PRESETS.map((p) => (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => {
                          setVcc(p.vcc);
                          setRc(p.rc);
                          setBeta(p.beta);
                          setRl(p.rl);
                          setIeq(p.ieq);
                          setVin(p.vin);
                          setUseQ(false);
                        }}
                        className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink/70 transition-all hover:border-signal/50 hover:bg-signal-soft hover:text-signal-dark active:scale-95"
                      >
                        {p.key === 'small'
                          ? L('小信号', 'Small signal', '小信号', '소신호')
                          : L('大信号削波', 'Large-signal clipping', '大振幅クリッピング', '대신호 클리핑')}
                      </button>
                    ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-ink/15 bg-white/45 px-4 py-3 text-[11px] leading-relaxed text-ink/55">
            <span className="font-semibold text-ink/70">{L('模型约定', 'Model notes', 'モデルの前提', '모델 전제')}</span>
            <span className="mx-1.5 text-ink/25">/</span>
            {mode === 'curves'
              ? L(
                  'VBE(on) = 0.7 V，VCE(sat) = 0.2 V，Early 电压 VA = 100 V（放大区曲线略微上翘）；RB 与 VBB 串联设定基极电流。',
                  'VBE(on) = 0.7 V, VCE(sat) = 0.2 V, Early voltage VA = 100 V (slight upward slope in forward-active); RB in series with VBB sets the base current.',
                  'VBE(on) = 0.7 V、VCE(sat) = 0.2 V、アーリー電圧 VA = 100 V（増幅領域でわずかに傾く）。RB と VBB の直列でベース電流を決めます。',
                  'VBE(on) = 0.7 V, VCE(sat) = 0.2 V, 얼리 전압 VA = 100 V(활성 영역에서 약간 기울어짐). RB와 VBB가 직렬로 베이스 전류를 정합니다.',
                )
              : L(
                  '常温热电压 26 mV；rbe = 200 Ω + (1+β)·26 mV/IEQ；信号源内阻为零；输出以 Q 点为中心，受 0.2 V 与 VCC 限制而削波。',
                  'Thermal voltage 26 mV at room temperature; rbe = 200 Ω + (1+β)·26 mV/IEQ; zero source resistance; output swings about its Q-point and clips at 0.2 V / VCC.',
                  '常温の熱電圧 26 mV、rbe = 200 Ω + (1+β)·26 mV/IEQ。信号源内部抵抗は無視し、出力は Q 点を中心に 0.2 V と VCC でクリップします。',
                  '상온 열전압 26 mV, rbe = 200 Ω + (1+β)·26 mV/IEQ. 신호원 내부 저항은 0이며, 출력은 Q점을 중심으로 0.2 V와 VCC에서 클리핑됩니다.',
                )}
          </div>
        </aside>

        {/* ---------- curves tab ---------- */}
        {mode === 'curves' && (
          <main className="min-w-0 space-y-4">
            <div className="grid gap-4 xl:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
              <div className="flex flex-col rounded-2xl border border-ink/10 bg-[#fffdf8] p-3.5">
                <div className="mb-1 flex items-center justify-between gap-2 px-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                    {L('电路原理图', 'Schematic', '回路図', '회로도')}
                  </span>
                  <span className="rounded-full border border-ink/10 bg-white/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink/50">
                    {L('固定偏置', 'Fixed bias', '固定バイアス', '고정 바이어스')}
                  </span>
                </div>
                <div className="flex flex-1 items-center">
                  <BiasSchematic vcc={vcc} vbb={vbb} rb={rb} rc={rc} ib={q.ib} ic={q.ic} />
                </div>
                <p className="px-1 text-[10.5px] leading-relaxed text-ink/50">
                  {L(
                    'VBB 经 RB 提供基极电流 IB，VCC 经 RC 把集电极电流的变化转换为电压变化。',
                    'VBB feeds base current IB through RB; RC converts changes in collector current into a collector voltage.',
                    'VBB が RB を通してベース電流 IB を供給し、RC がコレクタ電流の変化を電圧に変換します。',
                    'VBB가 RB를 통해 베이스 전류 IB를 공급하고, RC가 컬렉터 전류 변화를 전압으로 바꿉니다.',
                  )}
                </p>
              </div>

              <div className="flex min-w-0 flex-col gap-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <Readout
                    label={L('基极电流 IB', 'Base current IB', 'ベース電流 IB', '베이스 전류 IB')}
                    value={fx(q.ib * 1000, 1)}
                    unit="µA"
                    tone="signal"
                    hint={q.region === 'cutoff' ? L('VBB ≤ 0.7 V → IB = 0', 'VBB ≤ 0.7 V → IB = 0', 'VBB ≤ 0.7 V → IB = 0', 'VBB ≤ 0.7 V → IB = 0') : 'IB = (VBB − 0.7 V) / RB'}
                  />
                  <Readout
                    label={L('集电极电流 IC', 'Collector current IC', 'コレクタ電流 IC', '컬렉터 전류 IC')}
                    value={fx(q.ic, 2)}
                    unit="mA"
                    tone="teal"
                    hint={
                      q.region === 'saturation'
                        ? 'IC = (VCC − 0.2 V) / RC'
                        : q.region === 'cutoff'
                          ? L('发射结未导通 → IC = 0', 'Base–emitter junction off → IC = 0', 'ベース–エミッタ接合オフ → IC = 0', '베이스–이미터 접합 꺼짐 → IC = 0')
                          : 'IC = β·IB·(1 + VCE/VA)'
                    }
                  />
                  <Readout
                    label={L('管压降 VCE', 'Collector–emitter VCE', 'コレクタ–エミッタ間電圧 VCE', '컬렉터–이미터 전압 VCE')}
                    value={fx(q.vce, 2)}
                    unit="V"
                    hint={
                      q.region === 'saturation'
                        ? 'VCE = VCE(sat) = 0.2 V'
                        : q.region === 'cutoff'
                          ? L('VCE = VCC（IC = 0，RC 上无压降）', 'VCE = VCC (IC = 0, no drop across RC)', 'VCE = VCC（IC = 0 で RC に電圧降下なし）', 'VCE = VCC(IC = 0, RC에 전압 강하 없음)')
                          : 'VCE = VCC − IC·RC'
                    }
                  />
                  <Readout
                    label={L('β·IB（按放大区）', 'β·IB (active-region value)', 'β·IB（増幅領域の値）', 'β·IB(활성 영역 값)')}
                    value={fx(q.betaIb, 2)}
                    unit="mA"
                    tone="signal"
                    hint={
                      q.region === 'saturation'
                        ? L('饱和时 IC 由外电路 RC 限制', 'In saturation, RC limits IC', '飽和時は外回路 RC が IC を制限', '포화 시 외부 RC가 IC를 제한')
                        : L('放大区中 IC ≈ β·IB', 'In forward-active, IC ≈ β·IB', '増幅領域では IC ≈ β·IB', '활성 영역에서 IC ≈ β·IB')
                    }
                  />
                </div>

                <EquationCard
                  title={L('当前工作点方程', 'Operating-point equations', '現在の動作点の式', '현재 동작점 수식')}
                  lines={
                    q.region === 'cutoff'
                      ? [
                          { text: `VBB = ${fx(vbb, 2)} V ≤ VBE(on) = ${fx(VBE, 2)} V` },
                          { text: `IB = 0  →  IC = 0`, tone: 'teal' },
                          { text: `VCE = VCC = ${fx(vcc, 1)} V`, tone: 'signal' },
                        ]
                      : q.region === 'active'
                        ? [
                            { text: `IB = (${fx(vbb, 2)} V − 0.70 V) / ${fx(rb, 0)} kΩ = ${fx(q.ib * 1000, 1)} µA` },
                            { text: `IC = β·IB·(1 + VCE/VA) = ${fx(q.ic, 2)} mA`, tone: 'teal' },
                            { text: `VCE = VCC − IC·RC = ${fx(q.vce, 2)} V`, tone: 'signal' },
                          ]
                        : [
                            { text: `IB = (${fx(vbb, 2)} V − 0.70 V) / ${fx(rb, 0)} kΩ = ${fx(q.ib * 1000, 1)} µA,  β·IB = ${fx(q.betaIb, 2)} mA` },
                            { text: `VCE = VCE(sat) = 0.20 V`, tone: 'signal' },
                            { text: `IC = (VCC − 0.20 V) / RC = ${fx(q.ic, 2)} mA`, tone: 'teal' },
                            { text: `βforced = IC / IB = ${fx(q.ic / q.ib, 1)}  <  β = ${fx(beta, 0)}` },
                          ]
                  }
                  note={
                    q.region === 'saturation'
                      ? L('集电结也已正偏：IB 继续增大，IC 几乎不再增加。', 'The base–collector junction is also forward-biased: more IB barely raises IC.', 'ベース–コレクタ接合も順バイアス：IB を増やしても IC はほとんど増えません。', '베이스–컬렉터 접합도 순방향 바이어스: IB를 늘려도 IC는 거의 늘지 않습니다.')
                      : q.region === 'cutoff'
                        ? L('发射结未导通：IB = 0，集电极电流几乎为零。', 'The base–emitter junction is off: IB = 0 and collector current is essentially zero.', 'ベース–エミッタ接合がオフ：IB = 0 でコレクタ電流はほぼゼロです。', '베이스–이미터 접합이 꺼짐: IB = 0이고 컬렉터 전류는 거의 0입니다.')
                        : L('Early 效应让 IC 随 VCE 略微增大，因此曲线族有轻微斜率。', 'The Early effect makes IC rise slightly with VCE, giving each curve a gentle slope.', 'アーリー効果により IC は VCE とともにわずかに増え、曲線はゆるやかに傾きます。', '얼리 효과로 IC가 VCE에 따라 조금씩 커져 곡선이 완만하게 기울어집니다.')
                  }
                />
              </div>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-1 flex flex-wrap items-start justify-between gap-2 px-1">
                <div>
                  <div className="font-display text-sm font-bold text-ink sm:text-base">
                    {L('输出特性曲线与直流负载线', 'Output characteristics & DC load line', '出力特性曲線と直流負荷線', '출력 특성 곡선과 직류 부하선')}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-ink/50">
                    {L(
                      '曲线族：不同 IB 下 iC 随 vCE 的变化。调节偏置，Q 点沿负载线移动。',
                      'Family of iC–vCE curves for several IB values. Adjust the bias and Q slides along the load line.',
                      '複数の IB に対する iC–vCE 曲線族。バイアスを変えると Q 点が負荷線上を移動します。',
                      '여러 IB 값에 대한 iC–vCE 곡선군. 바이어스를 바꾸면 Q점이 부하선 위를 이동합니다.',
                    )}
                  </div>
                </div>
                <span className="rounded-full border border-ink/10 bg-paper-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-ink/55">
                  IB: {curveData.levels.map((lv) => fx(lv * 1000, 0)).join(' / ')} µA
                </span>
              </div>

              <Plot
                width={560}
                height={312}
                xDomain={[0, VCC_MAX]}
                yDomain={[0, curveData.yMax]}
                xLabel="vCE (V)"
                yLabel="iC (mA)"
                series={curveSeries}
                markers={curveMarkers}
                vLines={[{ value: q.vce, color: 'rgba(240,138,60,0.45)' }]}
                hLines={[{ value: q.ic, color: 'rgba(240,138,60,0.45)' }]}
                footer={
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
                    <LegendItem color={C.grid} label={L('不同 IB 的曲线族', 'Curves for other IB', '各 IB の曲線', '다른 IB의 곡선')} />
                    <LegendItem color={C.signal} label={L('当前 IB 曲线', 'Current IB curve', '現在の IB 曲線', '현재 IB 곡선')} />
                    <LegendItem color={C.ink} dash label={L('直流负载线', 'DC load line', '直流負荷線', '직류 부하선')} />
                    <LegendItem color={C.faint} dash label={L('饱和边界 VCE(sat) = 0.2 V', 'Saturation edge VCE(sat) = 0.2 V', '飽和境界 VCE(sat) = 0.2 V', '포화 경계 VCE(sat) = 0.2 V')} />
                  </div>
                }
              />
            </div>
          </main>
        )}

        {/* ---------- amp tab ---------- */}
        {mode === 'amp' && (
          <main className="min-w-0 space-y-4">
            <div className="grid gap-4 xl:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
              <div className="flex flex-col rounded-2xl border border-ink/10 bg-[#fffdf8] p-3.5">
                <div className="mb-1 flex items-center justify-between gap-2 px-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                    {L('电路原理图', 'Schematic', '回路図', '회로도')}
                  </span>
                  <span className="rounded-full border border-ink/10 bg-white/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink/50">
                    {L('阻容耦合', 'RC-coupled', 'RC結合', 'RC 결합')}
                  </span>
                </div>
                <div className="flex flex-1 items-center">
                  <AmpSchematic vcc={vcc} rb={rb} rc={rc} rl={rl} vin={vin} gain={av} />
                </div>
                <p className="px-1 text-[10.5px] leading-relaxed text-ink/50">
                  {L(
                    'RB 提供基极直流通路，C1、C2 隔直通交；放大后的信号从集电极经 C2 送到负载 RL，与输入反相。',
                    'RB sets the DC base path; C1 and C2 block DC while passing AC. The amplified collector signal drives RL through C2, 180° out of phase with the input.',
                    'RB がベースの直流通路を作り、C1・C2 は直流を遮断して交流を通過させます。増幅された信号は C2 を通って負荷 RL へ送られ、入力と逆相になります。',
                    'RB가 베이스 직류 경로를 만들고 C1·C2는 직류를 막고 교류를 통과시킵니다. 증폭된 신호는 C2를 통해 부하 RL로 전달되며 입력과 역상입니다.',
                  )}
                </p>
              </div>

              <div className="flex min-w-0 flex-col gap-3">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  <Readout
                    label={L('电压增益 Av', 'Voltage gain Av', '電圧利得 Av', '전압 이득 Av')}
                    value={av === 0 ? '0' : fx(av, 2)}
                    unit="V/V"
                    tone="signal"
                    hint={db === null ? L('无放大', 'no gain', '増幅なし', '이득 없음') : `20·log₁₀|Av| = ${db.toFixed(1)} dB`}
                  />
                  <Readout
                    label={L('输入电阻 Ri', 'Input resistance Ri', '入力抵抗 Ri', '입력 저항 Ri')}
                    value={riParts.value}
                    unit={riParts.unit}
                    tone="teal"
                    hint="Ri = RB ∥ rbe"
                  />
                  <Readout label={L('输出电阻 Ro', 'Output resistance Ro', '出力抵抗 Ro', '출력 저항 Ro')} value={fx(rc, 2)} unit="kΩ" hint="Ro ≈ RC" />
                  <Readout
                    label={L('动态电阻 rbe', 'Dynamic resistance rbe', '動的抵抗 rbe', '동적 저항 rbe')}
                    value={rbeParts.value}
                    unit={rbeParts.unit}
                    tone="teal"
                    hint="rbe = 200 Ω + (1+β)·26 mV/IEQ"
                  />
                  <Readout
                    label={L('静态管压降 VCEQ', 'Quiescent VCEQ', '静電 VCEQ', '정적 VCEQ')}
                    value={fx(vceq, 2)}
                    unit="V"
                    tone={biasBad ? 'warn' : 'ink'}
                    hint="VCEQ = VCC − ICQ·RC"
                  />
                  <Readout
                    label={L('输出峰值（削波后）', 'Output peak (after clipping)', '出力ピーク（クリップ後）', '출력 피크(클리핑 후)')}
                    value={fx(peakActual, 3)}
                    unit="V"
                    tone={clippedReal ? 'warn' : 'teal'}
                    hint={`${L('理想值', 'ideal', '理想値', '이상값')} ${fx(peakIdeal, 3)} V`}
                  />
                </div>

                <EquationCard
                  title={L('小信号模型方程', 'Small-signal model', '小信号モデル式', '소신호 모델 수식')}
                  lines={[
                    { text: `rbe = 200 Ω + (1 + ${fx(beta, 0)})·26 mV / ${fx(ieqUsed, 2)} mA = ${fx(rbe / 1000, 2)} kΩ` },
                    { text: `Av = −β(RC∥RL) / rbe = −${fx(beta, 0)} × ${fx(rlEff, 2)} kΩ / ${fx(rbe / 1000, 2)} kΩ = ${fx(av, 1)}`, tone: 'signal' },
                    { text: `Ri = RB ∥ rbe = ${riParts.value} ${riParts.unit}   ·   Ro ≈ RC = ${fx(rc, 2)} kΩ`, tone: 'teal' },
                  ]}
                  note={L(
                    'IEQ 可手动设定，也可直接取用第一页 Q 点的发射极电流；小信号模型只在一定幅度内成立。',
                    'IEQ can be set manually or taken from the Q-point on tab A; the small-signal model holds only for modest amplitudes.',
                    'IEQ は手動設定のほか、タブAの Q 点のエミッタ電流をそのまま使えます。小信号モデルは振幅が小さい範囲でのみ成立します。',
                    'IEQ는 직접 설정하거나 탭 A Q점의 이미터 전류를 그대로 쓸 수 있습니다. 소신호 모델은 일정한 진폭 범위에서만 성립합니다.',
                  )}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2 px-1">
                <div>
                  <div className="font-display text-sm font-bold text-ink sm:text-base">
                    {L('双踪示波器 · 共射放大器波形', 'Dual-trace scope · CE amplifier', '2CH オシロ · エミッタ接地増幅器', '2채널 오실로스코프 · 이미터 접지 증폭기')}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-ink/50">
                    {L(
                      '输入 vin（橙）与集电极电压 vCE（青）自动反相；波形随相位连续滚动，CH2 自动量程。',
                      'Input vin (orange) and collector voltage vCE (teal) move in anti-phase; traces scroll with phase and CH2 auto-ranges.',
                      '入力 vin（橙）とコレクタ電圧 vCE（青）は逆相で振れ、波形は位相に沿って流れ、CH2 は自動レンジです。',
                      '입력 vin(주황)과 컬렉터 전압 vCE(청록)는 역상으로 움직이며, 파형은 위상에 따라 흐르고 CH2는 자동 범위입니다.',
                    )}
                  </div>
                </div>
                <span
                  className={cn(
                    'rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold',
                    biasBad || clippedReal
                      ? 'border-[#98600b]/25 bg-[#fdf1d7] text-[#98600b]'
                      : 'border-current/20 bg-current-soft text-current-dark',
                  )}
                >
                  {biasBad
                    ? L('偏置异常', 'Bias invalid', 'バイアス異常', '바이어스 이상')
                    : clippedReal
                      ? L('削波', 'Clipped', 'クリップ', '클리핑')
                      : L('反相 180°', 'Anti-phase 180°', '逆相 180°', '역상 180°')}
                </span>
              </div>

              <BjtScope vinMv={vin} gain={av} vceq={vceq} vcc={vcc} />

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
                <LegendItem color="#ff8a60" label={`CH1 · vin = ${fx(vin, 1)} mVpk`} />
                <LegendItem color="#2fd4c8" label={`CH2 · vCE = ${fx(vceq, 2)} V + vo`} />
                <LegendItem color={C.signal} label={`vo,pk ≈ ${fx(peakActual, 3)} V`} />
              </div>

              <div className="mt-3">
                {biasBad ? (
                  <div className="rounded-xl border border-[#b23a1b]/20 bg-[#fde5df] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#8f2d12]">
                    <span className="font-semibold">{L('偏置警告：', 'Bias warning: ', 'バイアス警告：', '바이어스 경고: ')}</span>
                    {manualBad
                      ? L(
                          `按当前 IEQ 与 RC 算出的 VCEQ 低于 0.20 V，晶体管已进入饱和，输出无法线性放大。请减小 IEQ 或 RC。`,
                          `The VCEQ implied by IEQ and RC is below 0.20 V, so the transistor is saturated and cannot amplify linearly. Reduce IEQ or RC.`,
                          `現在の IEQ と RC から求まる VCEQ が 0.20 V を下回り、トランジスタは飽和しています。IEQ または RC を小さくしてください。`,
                          `현재 IEQ와 RC로 계산한 VCEQ가 0.20 V보다 낮아 트랜지스터가 포화 상태이므로 선형 증폭을 할 수 없습니다. IEQ나 RC를 줄이세요.`,
                        )
                      : L(
                          `第一页 Q 点当前位于「${regionLabel}」，不能作为线性放大的静态点；请调整第一页偏置，或关闭“取用第一页 Q 点”。`,
                          `The Q-point on tab A is currently in “${regionLabel}” and cannot bias a linear amplifier. Adjust the bias on tab A or turn off “Use Q-point”.`,
                          `タブAの Q 点は現在「${regionLabel}」にあり、線形増幅の静動作点には使えません。タブAのバイアスを調整するか、「タブAのQ点を使用」をオフにしてください。`,
                          `탭 A의 Q점이 현재 "${regionLabel}"에 있어 선형 증폭의 정적 동작점으로 쓸 수 없습니다. 탭 A의 바이어스를 조정하거나 "탭 A의 Q점 사용"을 끄세요.`,
                        )}
                  </div>
                ) : clipped ? (
                  <div className="rounded-xl border border-[#98600b]/20 bg-[#fdf1d7] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#7a4c08]">
                    <span className="font-semibold">{L('削波提示：', 'Clipping note: ', 'クリッピング：', '클리핑 안내: ')}</span>
                    {L(
                      `理想峰值 |Av|·vin,pk = ${fx(peakIdeal, 2)} V，超过 Q 点的最小电源裕量 ${fx(headroom, 2)} V。波形在 vCE = 0.20 V（饱和）或 VCC = ${fx(vcc, 1)} V（截止）处被削平。`,
                      `The ideal peak |Av|·vin,pk = ${fx(peakIdeal, 2)} V exceeds the smaller supply headroom ${fx(headroom, 2)} V around Q. The waveform flattens at vCE = 0.20 V (saturation) or VCC = ${fx(vcc, 1)} V (cutoff).`,
                      `理想ピーク |Av|·vin,pk = ${fx(peakIdeal, 2)} V が Q 点からの電源余裕の小さい側 ${fx(headroom, 2)} V を超えています。波形は vCE = 0.20 V（飽和）または VCC = ${fx(vcc, 1)} V（遮断）で頭打ちになります。`,
                      `이상 피크 |Av|·vin,pk = ${fx(peakIdeal, 2)} V가 Q점 기준 더 작은 전원 여유 ${fx(headroom, 2)} V를 넘습니다. 파형은 vCE = 0.20 V(포화) 또는 VCC = ${fx(vcc, 1)} V(차단)에서 평평하게 잘립니다.`,
                    )}
                  </div>
                ) : (
                  <div className="rounded-xl border border-current/15 bg-current-soft/70 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-current-dark">
                    <span className="font-semibold">{L('线性放大：', 'Linear operation: ', 'リニア増幅：', '선형 증폭: ')}</span>
                    {L(
                      `理想峰值 |Av|·vin,pk = ${fx(peakIdeal, 2)} V，小于 Q 点至电源轨的最小裕量 ${fx(headroom, 2)} V，波形无削波。`,
                      `The ideal peak |Av|·vin,pk = ${fx(peakIdeal, 2)} V is below the smaller rail headroom ${fx(headroom, 2)} V, so the output is unclipped.`,
                      `理想ピーク |Av|·vin,pk = ${fx(peakIdeal, 2)} V は Q 点から電源レールまでの小さい側の余裕 ${fx(headroom, 2)} V 未満で、クリッピングはありません。`,
                      `이상 피크 |Av|·vin,pk = ${fx(peakIdeal, 2)} V가 Q점에서 전원 레일까지의 더 작은 여유 ${fx(headroom, 2)} V보다 작아 클리핑이 없습니다.`,
                    )}
                  </div>
                )}
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}

export default BjtLab;
