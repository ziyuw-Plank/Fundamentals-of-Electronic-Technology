import { useEffect, useId, useMemo, useState, type ReactNode } from 'react';
import { Plot, type PlotMarker, type PlotSeries } from '../components/lab/Plot';
import { Readout, Segmented, Slider, StatusPill, Toggle } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn } from '../lib/utils';
import type { LabProps } from './types';

/* ================================================================== */
/*  Model & helpers                                                    */
/* ================================================================== */

const VDS_AXIS_MAX = 15; // V, fixed x-axis of the output plot
const VGS_AXIS_MAX = 5; // V, fixed x-axis of the transfer plot
const VGS_OFFSETS = [0.4, 0.8, 1.2, 1.6, 2.0];
const RG1 = 200; // kΩ, sample divider resistor
const RG2 = 100; // kΩ, sample divider resistor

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
/*  Device model                                                       */
/* ================================================================== */

type MosRegion = 'cutoff' | 'triode' | 'saturation';

/**
 * N-channel enhancement MOSFET with Kn = ½·µn·Cox·(W/L):
 *   cutoff:  VGS ≤ VT                         → ID = 0
 *   triode:  VDS < VGS − VT                   → ID = Kn[2·Vov·VDS − VDS²]·(1 + λ·VDS)
 *   sat.:    VDS ≥ VGS − VT                   → ID = Kn·Vov²·(1 + λ·VDS)
 * All currents in mA, voltages in V, Kn in mA/V², λ in V⁻¹.
 */
function mosCurrent(kn: number, vt: number, vgs: number, vds: number, lambda: number): number {
  const vov = vgs - vt;
  if (vov <= 0 || vds <= 0) return 0;
  const early = 1 + lambda * vds;
  if (vds < vov) return kn * (2 * vov * vds - vds * vds) * early;
  return kn * vov * vov * early;
}

interface MosSolution {
  region: MosRegion;
  id: number; // mA
  vds: number; // V
  vov: number; // V
}

/** Solve the drain loop VDS = VDD − ID(VDS)·RD by bisection (ID is monotone in VDS). */
function solveMos(vdd: number, vgs: number, rdK: number, kn: number, vt: number, lambda: number): MosSolution {
  const vov = vgs - vt;
  if (vov <= 0) return { region: 'cutoff', id: 0, vds: vdd, vov };
  let lo = 0;
  let hi = vdd;
  for (let i = 0; i < 64; i++) {
    const mid = (lo + hi) / 2;
    const g = vdd - mosCurrent(kn, vt, vgs, mid, lambda) * rdK - mid;
    if (g > 0) lo = mid;
    else hi = mid;
  }
  const vds = (lo + hi) / 2;
  const id = mosCurrent(kn, vt, vgs, vds, lambda);
  const region: MosRegion = vds < vov - 1e-7 ? 'triode' : 'saturation';
  return { region, id, vds, vov };
}

function curvePoints(kn: number, vt: number, vgs: number, lambda: number, xMax: number): [number, number][] {
  const pts: [number, number][] = [];
  const vov = vgs - vt;
  const base: number[] = [];
  const N = 72;
  for (let i = 0; i <= N; i++) base.push((xMax * i) / N);
  if (vov > 0 && vov < xMax) base.push(vov);
  base.sort((a, b) => a - b);
  let prev = -1;
  for (const x of base) {
    if (x - prev < 1e-9) continue;
    prev = x;
    pts.push([x, mosCurrent(kn, vt, vgs, x, lambda)]);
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
/*  NMOS enhancement symbol                                            */
/* ================================================================== */

/**
 * Enhancement NMOS: gate terminal (gx, gy), channel at gx+18,
 * drain terminal (gx+34, gy−36), source terminal (gx+34, gy+36).
 */
function NmosSymbol({ gx, gy }: { gx: number; gy: number }) {
  return (
    <g stroke={C.ink} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* gate lead + insulated gate plate */}
      <line x1={gx} y1={gy} x2={gx + 9} y2={gy} />
      <line x1={gx + 9} y1={gy - 14} x2={gx + 9} y2={gy + 14} strokeWidth={2.2} />
      {/* broken channel (enhancement mode) */}
      <line x1={gx + 18} y1={gy - 16} x2={gx + 18} y2={gy - 7} strokeWidth={2.6} />
      <line x1={gx + 18} y1={gy - 4.5} x2={gx + 18} y2={gy + 4.5} strokeWidth={2.6} />
      <line x1={gx + 18} y1={gy + 7} x2={gx + 18} y2={gy + 16} strokeWidth={2.6} />
      {/* drain */}
      <path d={`M${gx + 18} ${gy - 12} H${gx + 34} V${gy - 36}`} />
      {/* source */}
      <path d={`M${gx + 18} ${gy + 12} H${gx + 34} V${gy + 36}`} />
      {/* substrate (body) tied to source, arrow pointing into channel */}
      <path d={`M${gx + 34} ${gy} H${gx + 22}`} />
      <path d={`M${gx + 34} ${gy} V${gy + 12}`} />
      <polygon points={`${gx + 18},${gy} ${gx + 25},${gy - 3.6} ${gx + 25},${gy + 3.6}`} fill={C.ink} stroke="none" />
    </g>
  );
}

/* ================================================================== */
/*  Schematics                                                         */
/* ================================================================== */

function BiasSchematic({
  vdd,
  vgs,
  rd,
  kn,
  vt,
  id,
  vov,
}: {
  vdd: number;
  vgs: number;
  rd: number;
  kn: number;
  vt: number;
  id: number;
  vov: number;
}) {
  const flowing = id > 0.001;
  const dur = clamp(1.7 / Math.sqrt(Math.max(id, 0.02)), 0.4, 2.8);
  return (
    <svg viewBox="0 0 320 226" className="h-auto w-full" role="img" aria-label="N-channel enhancement MOSFET circuit schematic">
      {/* VDD rail */}
      <path d="M150 28 H294" className="schematic-wire" />
      <text x="294" y="16" textAnchor="end" className="schematic-value" fill="#c84016">VDD = {fx(vdd, 1)} V</text>

      {/* RD */}
      <path d="M230 28 V40 L237 43.2 L223 49.5 L237 55.8 L223 62.2 L237 68.5 L223 74.8 L230 78 V104" className="schematic-wire" />
      <text x="243" y="51" className="schematic-label">RD</text>
      <text x="243" y="65" className="schematic-value">{fx(rd, 1)} kΩ</text>
      <path d="M247 80 V94" stroke={C.teal} strokeWidth={2} strokeLinecap="round" />
      <polygon points="247,101 242.4,92 251.6,92" fill={C.teal} />
      <text x="255" y="95" fontSize="10.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">ID</text>

      {/* transistor */}
      <circle cx="217" cy="140" r="27" fill="rgba(255,255,255,0.65)" stroke="rgba(12,26,38,0.10)" />
      <NmosSymbol gx={196} gy={140} />
      <text x="254" y="150" className="schematic-value">Q1</text>

      {/* source to ground */}
      <path d="M230 176 V200 H60" className="schematic-wire" />
      <circle cx="230" cy="200" r="2.6" className="schematic-node" />
      <path d="M220 206 H240 M225 211 H235 M228.5 216 H231.5" stroke={C.ink} strokeWidth={2} strokeLinecap="round" fill="none" />

      {/* gate branch + VGS source */}
      <path d="M60 140 H196" className="schematic-wire" />
      <circle cx="60" cy="140" r="2.6" className="schematic-node" />
      <path d="M60 140 V166" className="schematic-wire" />
      <line x1="50" y1="166" x2="70" y2="166" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
      <line x1="55" y1="174" x2="65" y2="174" stroke={C.ink} strokeWidth={4.4} strokeLinecap="round" />
      <path d="M60 174 V200" className="schematic-wire" />
      <text x="46" y="157" textAnchor="end" className="schematic-label">VGS</text>
      <text x="46" y="173" textAnchor="end" className="schematic-value">{fx(vgs, 2)} V</text>

      {/* gate current ≈ 0 */}
      <g fontFamily="'JetBrains Mono Variable', monospace" fontWeight={700} fontSize="10.5" fill="#075b58">
        <text x="132" y="131" textAnchor="middle">IG ≈ 0</text>
      </g>

      {/* floating notes for clarity */}
      <text x="14" y="215" fontSize="9.5" fill="rgba(12,26,38,0.5)" fontFamily="'JetBrains Mono Variable', monospace">
        Kn = {fx(kn, 2)} mA/V² · VT = {fx(vt, 2)} V · Vov = {fx(Math.max(vov, 0), 2)} V
      </text>

      {flowing && (
        <g opacity={0.95}>
          <FlowDot path="M230 80 V102" dur={dur} color={C.teal} />
          <FlowDot path="M230 80 V102" dur={dur} color={C.teal} begin={`-${(dur / 2).toFixed(2)}s`} />
          <FlowDot path="M230 178 V198" dur={dur} color={C.teal} />
          <FlowDot path="M230 178 V198" dur={dur} color={C.teal} begin={`-${(dur / 2).toFixed(2)}s`} />
        </g>
      )}
    </svg>
  );
}

function AmpSchematic({
  vdd,
  rd,
  rl,
  vin,
  flowing,
}: {
  vdd: number;
  rd: number;
  rl: number;
  vin: number;
  flowing: boolean;
}) {
  return (
    <svg viewBox="0 0 372 236" className="h-auto w-full" role="img" aria-label="Common-source MOSFET amplifier schematic">
      {/* VDD rail */}
      <path d="M100 26 H356" className="schematic-wire" />
      <text x="356" y="15" textAnchor="end" className="schematic-value" fill="#c84016">VDD = {fx(vdd, 1)} V</text>

      {/* Rg1 */}
      <path d="M100 26 V40 L107 43.2 L93 49.5 L107 55.8 L93 62.2 L107 68.5 L93 74.8 L100 78 V142" className="schematic-wire" />
      <text x="112" y="52" className="schematic-label">Rg1</text>
      <text x="112" y="66" className="schematic-value">{fx(RG1, 0)} kΩ</text>
      {/* Rg2 */}
      <path d="M100 142 V156 L107 159.2 L93 165.5 L107 171.8 L93 178.2 L107 184.5 L93 190.8 L100 194 V206" className="schematic-wire" />
      <text x="112" y="168" className="schematic-label">Rg2</text>
      <text x="112" y="182" className="schematic-value">{fx(RG2, 0)} kΩ</text>
      <circle cx="100" cy="142" r="2.6" className="schematic-node" />

      {/* input source + C1 */}
      <circle cx="46" cy="142" r="2.6" className="schematic-node" />
      <path d="M46 142 V162" className="schematic-wire" />
      <circle cx="46" cy="175" r="13" fill="#fffdf8" stroke={C.ink} strokeWidth={2} />
      <path d="M38 175 Q42 166.5 46 175 T54 175" fill="none" stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
      <path d="M46 188 V206" className="schematic-wire" />
      <text x="1" y="169" className="schematic-label">vin</text>
      <text x="1" y="182" className="schematic-value">{fx(vin, 0)} mV</text>
      <path d="M46 142 H72 M79 142 H100" className="schematic-wire" />
      <path d="M72 133 V151 M79 133 V151" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <text x="75.5" y="124" textAnchor="middle" className="schematic-label">C1</text>

      {/* gate wire */}
      <path d="M100 142 H210" className="schematic-wire" />

      {/* transistor */}
      <circle cx="231" cy="142" r="27" fill="rgba(255,255,255,0.65)" stroke="rgba(12,26,38,0.10)" />
      <NmosSymbol gx={210} gy={142} />
      <text x="262" y="176" className="schematic-value">Q1</text>

      {/* RD */}
      <path d="M244 26 V40 L251 43.2 L237 49.5 L251 55.8 L237 62.2 L251 68.5 L237 74.8 L244 78 V106" className="schematic-wire" />
      <text x="257" y="51" className="schematic-label">RD</text>
      <text x="257" y="65" className="schematic-value">{fx(rd, 1)} kΩ</text>

      {/* source to ground */}
      <path d="M244 178 V206 H40" className="schematic-wire" />
      <circle cx="244" cy="206" r="2.6" className="schematic-node" />
      <path d="M156 212 H180 M161 217 H175 M165 222 H171" stroke={C.ink} strokeWidth={2} strokeLinecap="round" fill="none" />

      {/* output coupling C2 + RL */}
      <circle cx="244" cy="106" r="2.6" className="schematic-node" />
      <path d="M244 106 H278 M285 106 H304" className="schematic-wire" />
      <path d="M278 97 V115 M285 97 V115" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <text x="281.5" y="130" textAnchor="middle" className="schematic-label">C2</text>
      <text x="294" y="92" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">vo</text>
      <circle cx="304" cy="106" r="2.6" className="schematic-node" />
      <path d="M304 106 V118 L311 121.2 L297 127.5 L311 133.8 L297 140.2 L311 146.5 L297 152.8 L304 156 V206" className="schematic-wire" />
      <text x="316" y="136" className="schematic-label">RL</text>
      <text x="316" y="150" className="schematic-value">{fx(rl, 1)} kΩ</text>
      <circle cx="304" cy="206" r="2.6" className="schematic-node" />
      <circle cx="46" cy="206" r="2.6" className="schematic-node" />

      {flowing && (
        <g opacity={0.95}>
          <FlowDot path="M81 142 H206" dur={1.6} color={C.signal} />
          <FlowDot path="M81 142 H206" dur={1.6} color={C.signal} begin="-0.8s" />
          <FlowDot path="M244 80 V102" dur={1.6} color={C.teal} begin="-0.4s" />
          <FlowDot path="M287 106 H301" dur={1.6} color={C.teal} />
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

function MosScope({
  vinMv,
  gain,
  vdsq,
  vdd,
}: {
  vinMv: number;
  gain: number;
  vdsq: number;
  vdd: number;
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
  const down = Math.max(vdsq, 0.001);
  const up = Math.max(vdd - vdsq, 0.001);
  const pxPerVolt = Math.min(76 / Math.max(down, up), (76 * 0.72) / Math.max(peakOut, 1e-6));
  const yOut = (v: number) => cy - (v - vdsq) * pxPerVolt;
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
    const vds = clamp(vdsq + gain * vpV * s, 0, vdd);
    outPts.push(`${(bx + u * bw).toFixed(1)},${yOut(vds).toFixed(1)}`);
  }
  const inPath = `M${inPts.join(' L')}`;
  const outPath = `M${outPts.join(' L')}`;
  const lastIn = inPts[N].split(',');
  const lastOut = outPts[N].split(',');

  const railTop = yOut(vdd);
  const railBot = yOut(0);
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
        {railVisible(railTop) && (
          <>
            <line x1={bx} x2={bx + bw} y1={railTop} y2={railTop} stroke="rgba(255,180,140,0.45)" strokeDasharray="5 5" strokeWidth={1.2} />
            <text x={bx + bw - 8} y={railLabelY(railTop)} textAnchor="end" fontSize="9.5" fontFamily="'JetBrains Mono Variable', monospace" fill="rgba(255,180,140,0.75)">
              VDD = {fx(vdd, 1)} V
            </text>
          </>
        )}
        {railVisible(railBot) && (
          <>
            <line x1={bx} x2={bx + bw} y1={railBot} y2={railBot} stroke="rgba(255,180,140,0.45)" strokeDasharray="5 5" strokeWidth={1.2} />
            <text x={bx + bw - 8} y={railLabelY(railBot)} textAnchor="end" fontSize="9.5" fontFamily="'JetBrains Mono Variable', monospace" fill="rgba(255,180,140,0.75)">
              0 V
            </text>
          </>
        )}

        <path d={inPath} fill="none" stroke="#ff7a4d" strokeWidth={7} opacity={0.16} strokeLinecap="round" strokeLinejoin="round" />
        <path d={outPath} fill="none" stroke="#2fd4c8" strokeWidth={8} opacity={0.14} strokeLinecap="round" strokeLinejoin="round" />
        <path d={inPath} fill="none" stroke="#ff8a60" strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" />
        <path d={outPath} fill="none" stroke="#3fe0d3" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={lastIn[0]} cy={lastIn[1]} r={3.2} fill="#ffb08f" />
        <circle cx={lastOut[0]} cy={lastOut[1]} r={3.8} fill="#c9fff8" />
      </g>

      <g fontFamily="'JetBrains Mono Variable', ui-monospace, monospace" fontSize="11" fontWeight={700}>
        <circle cx={bx + 12} cy={21} r={3.2} fill="#ff8a60" />
        <text x={bx + 21} y={25} fill="#ffb08f">CH1 · vin</text>
        <circle cx={bx + bw - 106} cy={21} r={3.2} fill="#3fe0d3" />
        <text x={bx + bw - 97} y={25} fill="#9ff2ea">CH2 · vDS</text>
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
  { key: 'sat', vdd: 12, vgs: 3, rd: 2, kn: 0.6, vt: 1, lambda: 0.02 },
  { key: 'triode', vdd: 12, vgs: 3, rd: 10, kn: 0.6, vt: 1, lambda: 0.02 },
  { key: 'cutoff', vdd: 12, vgs: 0.5, rd: 2, kn: 0.6, vt: 1, lambda: 0.02 },
] as const;

const AMP_PRESETS = [
  { key: 'linear', vdd: 12, vgs: 3, rd: 2, rl: 5, kn: 0.6, vt: 1, lambda: 0.02, vin: 50, rds: false },
  { key: 'clip', vdd: 12, vgs: 2.5, rd: 2.2, rl: 10, kn: 2, vt: 1, lambda: 0.02, vin: 200, rds: false },
] as const;

export function MosfetLab({ config }: LabProps = {}) {
  const L = useL();

  const [mode, setMode] = useState<Mode>(() => (config?.mode === 'amp' ? 'amp' : 'curves'));
  const [vdd, setVdd] = useState(() => clamp(cnum(config, 'vdd', 12), 5, 15));
  const [vgs, setVgs] = useState(() => clamp(cnum(config, 'vgs', 3), 0, 5));
  const [rd, setRd] = useState(() => clamp(cnum(config, 'rd', 2), 0.5, 10));
  const [kn, setKn] = useState(() => clamp(cnum(config, 'kn', 0.6), 0.2, 2));
  const [vt, setVt] = useState(() => clamp(cnum(config, 'vt', 1), 0.5, 2.5));
  const [lambda, setLambda] = useState(() => clamp(cnum(config, 'lambda', 0.02), 0, 0.08));

  const [rl, setRl] = useState(() => clamp(cnum(config, 'rl', 5), 0.5, 20));
  const [vin, setVin] = useState(() => clamp(cnum(config, 'vin', 50), 5, 200));
  const [includeRds, setIncludeRds] = useState(() => config?.includeRds === true);

  const reset = () => {
    setVdd(12);
    setVgs(3);
    setRd(2);
    setKn(0.6);
    setVt(1);
    setLambda(0.02);
    setRl(5);
    setVin(50);
    setIncludeRds(false);
  };

  /* ---------------- curves tab model ---------------- */
  const q = useMemo(() => solveMos(vdd, vgs, rd, kn, vt, lambda), [vdd, vgs, rd, kn, vt, lambda]);

  const regionLabelCurve = L(
    q.region === 'saturation' ? '饱和区（恒流区）' : q.region === 'triode' ? '可变电阻区' : '截止区',
    q.region === 'saturation' ? 'Saturation (constant-current)' : q.region === 'triode' ? 'Triode (ohmic) region' : 'Cutoff region',
    q.region === 'saturation' ? '飽和領域（定電流領域）' : q.region === 'triode' ? '可変抵抗領域' : '遮断領域',
    q.region === 'saturation' ? '포화 영역(정전류)' : q.region === 'triode' ? '가변 저항 영역' : '차단 영역',
  );

  const gmReadout = q.vov <= 0 ? 0 : q.region === 'triode' ? 2 * kn * q.vds : 2 * kn * q.vov;
  const gmSatFormula = q.vov > 0 ? 2 * kn * q.vov : 0;
  const ro = lambda > 0 && q.id > 1e-9 ? 1 / (lambda * q.id) : Infinity;

  const curveData = useMemo(() => {
    const yMax = niceMax(Math.max(vdd / rd, q.id, 0.1) * 1.15);
    const vgsLevels = VGS_OFFSETS.map((d) => vt + d).filter((v) => v <= VGS_AXIS_MAX + 0.2);
    const familySeries: PlotSeries[] = vgsLevels.map((lv) => ({
      points: curvePoints(kn, vt, lv, lambda, VDS_AXIS_MAX),
      color: C.grid,
      width: 1.7,
      opacity: 0.85,
    }));
    // pinch-off boundary: VDS = Vov, ID = Kn·Vov²·(1 + λ·Vov)
    const boundary: [number, number][] = [];
    const maxVov = Math.max(0.05, VGS_AXIS_MAX - vt);
    for (let i = 0; i <= 60; i++) {
      const vovx = (maxVov * i) / 60;
      boundary.push([vovx, kn * vovx * vovx * (1 + lambda * vovx)]);
    }
    return { yMax, vgsLevels, familySeries, boundary };
  }, [vdd, rd, q.id, kn, vt, lambda]);

  const curveSeries: PlotSeries[] = useMemo(() => {
    const out: PlotSeries[] = [
      ...curveData.familySeries,
      { points: curveData.boundary, color: C.logic, width: 1.8, dashed: true, opacity: 0.85 },
      { points: [[vdd, 0], [0, vdd / rd]], color: C.ink, width: 2.1, dashed: true },
    ];
    if (q.vov > 0) {
      out.push({ points: curvePoints(kn, vt, vgs, lambda, VDS_AXIS_MAX), color: C.signal, width: 2.7 });
    }
    return out;
  }, [curveData, vdd, rd, kn, vt, lambda, vgs, q.vov]);

  const curveMarkers: PlotMarker[] = [{ x: q.vds, y: q.id, color: C.signal, label: 'Q', ring: true, r: 5 }];

  // Transfer curve at the present VDS
  const transferSeries: PlotSeries[] = useMemo(() => {
    const pts: [number, number][] = [];
    const N = 140;
    for (let i = 0; i <= N; i++) {
      const x = (VGS_AXIS_MAX * i) / N;
      pts.push([x, mosCurrent(kn, vt, x, q.vds, lambda)]);
    }
    return [{ points: pts, color: C.teal, width: 2.6 }];
  }, [kn, vt, q.vds, lambda]);

  /* ---------------- amp tab model ---------------- */
  const qAmp = q; // same DC bias with RD; RL is AC-coupled
  const vov = q.vov;
  const gm = vov <= 0 ? 0 : qAmp.region === 'triode' ? 2 * kn * qAmp.vds : 2 * kn * vov;
  const roAmp = lambda > 0 && qAmp.id > 1e-9 ? 1 / (lambda * qAmp.id) : Infinity;
  const rdsFinite = Number.isFinite(roAmp);
  const rdRl = (rd * rl) / (rd + rl); // kΩ
  const rlEff = includeRds && rdsFinite ? (rdRl * roAmp) / (rdRl + roAmp) : rdRl;
  const av = -gm * rlEff;
  const avMag = Math.abs(av);
  const ri = (RG1 * RG2) / (RG1 + RG2);
  const roOut = includeRds && rdsFinite ? (rd * roAmp) / (rd + roAmp) : rd;
  const vdsq = clamp(qAmp.vds, 0, vdd);
  const vpV = vin / 1000;
  const peakIdeal = avMag * vpV;
  const headroom = Math.max(0, Math.min(vdsq, vdd - vdsq));
  const biasBad = qAmp.region !== 'saturation';
  const clipped = !biasBad && peakIdeal > headroom + 1e-9;
  const db = avMag > 1e-9 ? 20 * Math.log10(avMag) : null;

  const peakActual = useMemo(() => {
    let m = 0;
    for (let i = 0; i < 360; i++) {
      const s = Math.sin((i / 360) * Math.PI * 2);
      const v = clamp(vdsq + av * vpV * s, 0, vdd) - vdsq;
      if (Math.abs(v) > m) m = Math.abs(v);
    }
    return m;
  }, [vdsq, av, vpV, vdd]);

  /* ---------------- header status ---------------- */
  const pillToneCurve: 'good' | 'warn' | 'bad' = q.region === 'saturation' ? 'good' : q.region === 'triode' ? 'warn' : 'bad';
  const pillToneAmp: 'good' | 'warn' | 'bad' = biasBad ? 'bad' : clipped ? 'warn' : 'good';
  const pillTone = mode === 'curves' ? pillToneCurve : pillToneAmp;
  const pillText =
    mode === 'curves'
      ? regionLabelCurve
      : biasBad
        ? qAmp.region === 'cutoff'
          ? L('截止区 · 无放大', 'Cutoff · no gain', '遮断領域 · 増幅なし', '차단 영역 · 이득 없음')
          : L('可变电阻区 · 将失真', 'Triode · distortion', '可変抵抗領域 · 歪み', '가변 저항 영역 · 왜곡')
        : clipped
          ? L('输出削波', 'Output clipping', '出力クリッピング', '출력 클리핑')
          : L('线性放大', 'Linear amplification', 'リニア増幅', '선형 증폭');

  const toggleOn = L('开', 'ON', 'オン', '켬');
  const toggleOff = L('关', 'OFF', 'オフ', '끔');

  const regionRows: { key: MosRegion; name: string; cond: string; formula: string; dot: string }[] = [
    {
      key: 'cutoff',
      name: L('截止区', 'Cutoff', '遮断領域', '차단 영역'),
      cond: 'VGS ≤ VT',
      formula: 'ID = 0',
      dot: '#9bb1c2',
    },
    {
      key: 'triode',
      name: L('可变电阻区', 'Triode (ohmic)', '可変抵抗領域', '가변 저항 영역'),
      cond: 'VGS > VT,  VDS < Vov',
      formula: 'ID = Kn[2·Vov·VDS − VDS²](1 + λVDS)',
      dot: '#e8a520',
    },
    {
      key: 'saturation',
      name: L('饱和区（恒流区）', 'Saturation (constant-current)', '飽和領域（定電流領域）', '포화 영역(정전류)'),
      cond: 'VGS > VT,  VDS ≥ Vov',
      formula: 'ID = Kn·Vov²·(1 + λVDS)',
      dot: '#0b7d79',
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
              {L('N 沟道增强型 MOSFET 实验台', 'N-Channel Enhancement MOSFET Lab', 'N チャネルエンハンスメント MOSFET 実験台', 'N채널 증가형 MOSFET 실험대')}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink/60 sm:text-[13px]">
              {L(
                '调节 VGS、VDD 与 RD，观察增强型 MOSFET 如何在截止、可变电阻与饱和（恒流）区之间切换；再切到共源放大器，看跨导 gm 如何把栅极小信号变成反相的漏极电压。',
                'Adjust VGS, VDD, and RD to move the enhancement MOSFET between cutoff, triode (ohmic), and saturation (constant-current) regions, then switch to the common-source amplifier and see gm turn a small gate signal into an anti-phase drain voltage.',
                'VGS・VDD・RD を変えて、エンハンスメント型 MOSFET が遮断・可変抵抗・飽和（定電流）領域の間をどう移るか観察します。ソース接地増幅器に切り替えると、相互コンダクタンス gm が小さなゲート信号を逆相のドレイン電圧へ増幅する様子が見えます。',
                'VGS, VDD, RD를 조절해 증가형 MOSFET이 차단·가변 저항·포화(정전류) 영역 사이를 오가는 모습을 보고, 소스 접지 증폭기 탭에서는 gm이 작은 게이트 신호를 역상 드레인 전압으로 증폭하는 과정을 확인하세요.',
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
                    {L('特性曲线与工作区', 'Curves & operating regions', '特性曲線と動作領域', '특성 곡선과 동작 영역')}
                  </span>
                ),
              },
              {
                value: 'amp',
                label: (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono text-[10px] opacity-55">B</span>
                    {L('共源放大器', 'Common-source amplifier', 'ソース接地増幅器', '소스 접지 증폭기')}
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

            <div className="space-y-4">
              <Slider label="VDD" value={vdd} min={5} max={15} step={0.5} unit="V" digits={1} onChange={setVdd} hint={L('电源电压', 'supply', '電源電圧', '전원 전압')} />
              <Slider
                label={
                  mode === 'curves'
                    ? L('栅源电压 VGS', 'Gate–source voltage VGS', 'ゲート–ソース間電圧 VGS', '게이트–소스 전압 VGS')
                    : L('静态栅源电压 VGSQ', 'Quiescent gate bias VGSQ', '静電ゲート電圧 VGSQ', '정적 게이트 전압 VGSQ')
                }
                value={vgs}
                min={0}
                max={5}
                step={0.05}
                unit="V"
                digits={2}
                onChange={setVgs}
                color="teal"
                hint={`VT = ${fx(vt, 2)} V`}
              />
              <Slider
                label={L('漏极电阻 RD', 'Drain resistor RD', 'ドレイン抵抗 RD', '드레인 저항 RD')}
                value={rd}
                min={0.5}
                max={10}
                step={0.1}
                unit="kΩ"
                digits={1}
                onChange={setRd}
              />
              {mode === 'amp' && (
                <Slider
                  label={L('负载电阻 RL', 'Load resistor RL', '負荷抵抗 RL', '부하 저항 RL')}
                  value={rl}
                  min={0.5}
                  max={20}
                  step={0.5}
                  unit="kΩ"
                  digits={1}
                  onChange={setRl}
                  color="teal"
                />
              )}
              <Slider
                label={L('导通参数 Kn', 'Conduction parameter Kn', '伝導パラメータ Kn', '전도 파라미터 Kn')}
                value={kn}
                min={0.2}
                max={2}
                step={0.05}
                unit="mA/V²"
                digits={2}
                onChange={setKn}
                hint="Kn = ½·µnCox·W/L"
              />
              <Slider
                label={L('阈值电压 VT', 'Threshold voltage VT', 'しきい値電圧 VT', '문턱 전압 VT')}
                value={vt}
                min={0.5}
                max={2.5}
                step={0.05}
                unit="V"
                digits={2}
                onChange={setVt}
                color="teal"
              />
              <Slider
                label={L('沟道长度调制 λ', 'Channel-length modulation λ', 'チャネル長変調 λ', '채널 길이 변조 λ')}
                value={lambda}
                min={0}
                max={0.08}
                step={0.005}
                unit="V⁻¹"
                digits={3}
                onChange={setLambda}
              />
              {mode === 'amp' && (
                <>
                  <Slider
                    label={L('输入幅度 vin (峰值)', 'Input amplitude vin (peak)', '入力振幅 vin（ピーク）', '입력 진폭 vin(피크)')}
                    value={vin}
                    min={5}
                    max={200}
                    step={5}
                    unit="mV"
                    digits={0}
                    onChange={setVin}
                    color="teal"
                    hint={L('正弦波', 'sine', '正弦波', '정현파')}
                  />
                  <Toggle
                    label={L('计入 rds = 1/(λ·IDQ)', 'Include rds = 1/(λ·IDQ)', 'rds = 1/(λ·IDQ) を考慮', 'rds = 1/(λ·IDQ) 포함')}
                    checked={includeRds}
                    onChange={setIncludeRds}
                    onLabel={toggleOn}
                    offLabel={toggleOff}
                    tone="teal"
                  />
                </>
              )}
            </div>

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
                          setVdd(p.vdd);
                          setVgs(p.vgs);
                          setRd(p.rd);
                          setKn(p.kn);
                          setVt(p.vt);
                          setLambda(p.lambda);
                        }}
                        className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink/70 transition-all hover:border-signal/50 hover:bg-signal-soft hover:text-signal-dark active:scale-95"
                      >
                        {p.key === 'sat'
                          ? L('饱和区', 'Saturation', '飽和領域', '포화 영역')
                          : p.key === 'triode'
                            ? L('可变电阻区', 'Triode', '可変抵抗領域', '가변 저항 영역')
                            : L('截止区', 'Cutoff', '遮断領域', '차단 영역')}
                      </button>
                    ))
                  : AMP_PRESETS.map((p) => (
                      <button
                        key={p.key}
                        type="button"
                        onClick={() => {
                          setVdd(p.vdd);
                          setVgs(p.vgs);
                          setRd(p.rd);
                          setRl(p.rl);
                          setKn(p.kn);
                          setVt(p.vt);
                          setLambda(p.lambda);
                          setVin(p.vin);
                          setIncludeRds(p.rds);
                        }}
                        className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-ink/70 transition-all hover:border-signal/50 hover:bg-signal-soft hover:text-signal-dark active:scale-95"
                      >
                        {p.key === 'linear'
                          ? L('线性放大', 'Linear', 'リニア増幅', '선형 증폭')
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
                  '饱和区 ID = Kn(VGS − VT)²·(1 + λVDS)，可变电阻区 ID = Kn[2VovVDS − VDS²]·(1 + λVDS)；VDS 与 ID 由负载线联立并数值求解。',
                  'Saturation: ID = Kn(VGS − VT)²·(1 + λVDS). Triode: ID = Kn[2VovVDS − VDS²]·(1 + λVDS). VDS and ID are solved together with the load line numerically.',
                  '飽和領域：ID = Kn(VGS − VT)²·(1 + λVDS)、可変抵抗領域：ID = Kn[2VovVDS − VDS²]·(1 + λVDS)。VDS と ID は負荷線と連立して数値的に求めます。',
                  '포화 영역: ID = Kn(VGS − VT)²·(1 + λVDS), 가변 저항 영역: ID = Kn[2VovVDS − VDS²]·(1 + λVDS). VDS와 ID는 부하선과 연립해 수치적으로 풉니다.',
                )
              : L(
                  '饱和区小信号模型：gm = 2Kn(VGS − VT)，rds = 1/(λ·IDQ)；忽略体效应与寄生电容；输出以 Q 点为中心，受 0 V 与 VDD 限制削波。',
                  'Saturation-region small-signal model: gm = 2Kn(VGS − VT), rds = 1/(λ·IDQ); body effect and parasitics ignored; output swings around Q and clips at 0 V / VDD.',
                  '飽和領域の小信号モデル：gm = 2Kn(VGS − VT)、rds = 1/(λ·IDQ)。基板バイアス効果と寄生容量は無視し、出力は Q 点を中心に 0 V と VDD でクリップします。',
                  '포화 영역 소신호 모델: gm = 2Kn(VGS − VT), rds = 1/(λ·IDQ). 기판 바이어스 효과와 기생 커패시턴스는 무시하며, 출력은 Q점을 중심으로 0 V와 VDD에서 클리핑됩니다.',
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
                    {L('增强型 NMOS', 'Enhancement NMOS', 'エンハンスメント NMOS', '증가형 NMOS')}
                  </span>
                </div>
                <div className="flex flex-1 items-center">
                  <BiasSchematic vdd={vdd} vgs={vgs} rd={rd} kn={kn} vt={vt} id={q.id} vov={q.vov} />
                </div>
                <p className="px-1 text-[10.5px] leading-relaxed text-ink/50">
                  {L(
                    '只有当 VGS 超过阈值电压 VT 时才形成反型层沟道；栅极绝缘，所以直流栅极电流 IG ≈ 0。',
                    'An inversion channel forms only when VGS exceeds VT; the insulated gate draws essentially zero DC current (IG ≈ 0).',
                    'VGS がしきい値電圧 VT を超えたときだけ反転層チャネルが形成されます。ゲートは絶縁されているため、直流ゲート電流は IG ≈ 0 です。',
                    'VGS가 문턱 전압 VT를 넘을 때만 반전층 채널이 형성되며, 게이트가 절연되어 있어 직류 게이트 전류는 IG ≈ 0입니다.',
                  )}
                </p>
              </div>

              <div className="flex min-w-0 flex-col gap-3">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  <Readout
                    label={L('漏极电流 ID', 'Drain current ID', 'ドレイン電流 ID', '드레인 전류 ID')}
                    value={fx(q.id, 2)}
                    unit="mA"
                    tone="teal"
                    hint={
                      q.region === 'cutoff'
                        ? L('VGS ≤ VT → ID = 0', 'VGS ≤ VT → ID = 0', 'VGS ≤ VT → ID = 0', 'VGS ≤ VT → ID = 0')
                        : q.region === 'triode'
                          ? 'ID = Kn[2VovVDS − VDS²](1 + λVDS)'
                          : 'ID = Kn·Vov²·(1 + λVDS)'
                    }
                  />
                  <Readout
                    label={L('漏源电压 VDS', 'Drain–source voltage VDS', 'ドレイン–ソース間電圧 VDS', '드레인–소스 전압 VDS')}
                    value={fx(q.vds, 2)}
                    unit="V"
                    hint="VDS = VDD − ID·RD"
                  />
                  <Readout
                    label={L('过驱动电压 Vov', 'Overdrive voltage Vov', 'オーバードライブ電圧 Vov', '오버드라이브 전압 Vov')}
                    value={fx(q.vov, 2)}
                    unit="V"
                    tone={q.vov > 0 ? 'signal' : 'ink'}
                    hint="Vov = VGS − VT"
                  />
                  <Readout
                    label={L('跨导 gm', 'Transconductance gm', '相互コンダクタンス gm', '상호 컨덕턴스 gm')}
                    value={fx(gmReadout, 2)}
                    unit="mS"
                    tone="teal"
                    hint={
                      q.region === 'saturation'
                        ? 'gm = 2·Kn·Vov'
                        : q.region === 'triode'
                          ? L(
                              `可变电阻区实际值；饱和区公式 2·Kn·Vov = ${fx(gmSatFormula, 2)} mS`,
                              `Actual value in triode; saturation formula 2·Kn·Vov = ${fx(gmSatFormula, 2)} mS`,
                              `可変抵抗領域の実値。飽和領域の式 2·Kn·Vov = ${fx(gmSatFormula, 2)} mS`,
                              `가변 저항 영역 실제값. 포화 영역 공식 2·Kn·Vov = ${fx(gmSatFormula, 2)} mS`,
                            )
                          : L('VGS ≤ VT，沟道未形成', 'VGS ≤ VT, no channel', 'VGS ≤ VT でチャネルなし', 'VGS ≤ VT로 채널 없음')
                    }
                  />
                  <Readout
                    label={L('输出电阻 ro', 'Output resistance ro', '出力抵抗 ro', '출력 저항 ro')}
                    value={Number.isFinite(ro) ? fx(ro, 2) : '∞'}
                    unit={Number.isFinite(ro) ? 'kΩ' : undefined}
                    hint={L('ro = 1/(λ·ID)（饱和区小信号值）', 'ro = 1/(λ·ID) (saturation small-signal)', 'ro = 1/(λ·ID)（飽和領域の小信号値）', 'ro = 1/(λ·ID)(포화 영역 소신호 값)')}
                  />
                  <div className="flex flex-col justify-center rounded-xl border border-dashed border-ink/12 bg-white/50 px-3 py-2">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                      {L('当前区域', 'Region', '現在の領域', '현재 영역')}
                    </div>
                    <div
                      className={cn(
                        'mt-1 inline-flex items-center gap-1.5 text-[13px] font-bold leading-tight',
                        q.region === 'saturation' ? 'text-current-dark' : q.region === 'triode' ? 'text-[#98600b]' : 'text-ink/55',
                      )}
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ background: q.region === 'saturation' ? C.teal : q.region === 'triode' ? '#e8a520' : '#9bb1c2' }}
                      />
                      {regionLabelCurve}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-ink/45">
                      {q.region === 'saturation' ? 'VDS ≥ Vov' : q.region === 'triode' ? 'VDS < Vov' : 'VGS ≤ VT'}
                    </div>
                  </div>
                </div>

                <EquationCard
                  title={L('当前工作点方程', 'Operating-point equations', '現在の動作点の式', '현재 동작점 수식')}
                  lines={
                    q.region === 'cutoff'
                      ? [
                          { text: `VGS = ${fx(vgs, 2)} V ≤ VT = ${fx(vt, 2)} V  →  Vov = ${fx(q.vov, 2)} V` },
                          { text: `ID = 0,  VDS = VDD = ${fx(vdd, 1)} V`, tone: 'signal' },
                        ]
                      : q.region === 'saturation'
                        ? [
                            { text: `Vov = VGS − VT = ${fx(vgs, 2)} − ${fx(vt, 2)} = ${fx(q.vov, 2)} V` },
                            { text: `VDS = ${fx(q.vds, 2)} V ≥ Vov  →  ${L('饱和（恒流）区', 'saturation', '飽和（定電流）領域', '포화(정전류) 영역')}`, tone: 'teal' },
                            { text: `ID = Kn·Vov²·(1 + λVDS) = ${fx(q.id, 2)} mA` },
                            { text: `gm = 2·Kn·Vov = ${fx(2 * kn * q.vov, 2)} mS`, tone: 'signal' },
                          ]
                        : [
                            { text: `Vov = VGS − VT = ${fx(q.vov, 2)} V` },
                            { text: `VDS = ${fx(q.vds, 2)} V < Vov  →  ${L('可变电阻（三极）区', 'triode region', '可変抵抗（三極）領域', '가변 저항(트라이오드) 영역')}`, tone: 'volt' },
                            { text: `ID = Kn[2·Vov·VDS − VDS²](1 + λVDS) = ${fx(q.id, 2)} mA` },
                            { text: `∂ID/∂VGS = 2·Kn·VDS = ${fx(2 * kn * q.vds, 2)} mS`, tone: 'signal' },
                          ]
                  }
                  note={
                    q.region === 'cutoff'
                      ? L('VGS 尚未达到 VT：表面没有反型层，漏源之间相当于开路。', 'VGS has not reached VT: no inversion layer exists, so the drain–source path is open.', 'VGS が VT に達しておらず反転層がないため、ドレイン–ソース間は開放状態です。', 'VGS가 VT에 이르지 못해 반전층이 없으므로 드레인–소스 사이는 열린 상태입니다.')
                      : q.region === 'triode'
                        ? L('VDS 小于过驱动电压 Vov，沟道未被夹断：ID 同时受 VGS 与 VDS 控制，器件像一个压控电阻。', 'VDS is below Vov so the channel is not pinched off: ID depends on both VGS and VDS, and the device acts like a voltage-controlled resistor.', 'VDS が Vov より小さくチャネルはピンチオフしていません。ID は VGS と VDS の両方に依存し、電圧制御抵抗のように振る舞います。', 'VDS가 Vov보다 작아 채널이 핀치오프되지 않았습니다. ID가 VGS와 VDS 모두에 의존해 전압 제어 저항처럼 동작합니다.')
                        : L('VDS 已达到或超过 Vov：漏端沟道预夹断，ID 近似只由 VGS 决定，这就是恒流特性。', 'VDS has reached or exceeded Vov: the channel is pinched off at the drain and ID is set mainly by VGS — the constant-current behavior.', 'VDS が Vov 以上になり、ドレイン側のチャネルがピンチオフして ID はほぼ VGS だけで決まります。これが定電流特性です。', 'VDS가 Vov 이상이 되어 드레인 쪽 채널이 핀치오프되었고, ID는 거의 VGS로만 정해집니다. 이것이 정전류 특성입니다.')
                  }
                />
              </div>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-1 flex flex-wrap items-start justify-between gap-2 px-1">
                <div>
                  <div className="font-display text-sm font-bold text-ink sm:text-base">
                    {L('输出特性曲线、预夹断边界与直流负载线', 'Output curves, pinch-off boundary & DC load line', '出力特性曲線・ピンチオフ境界・直流負荷線', '출력 특성 곡선, 핀치오프 경계, 직류 부하선')}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-ink/50">
                    {L(
                      '曲线族为不同 VGS 下 ID 随 VDS 的变化；蓝色虚线抛物线是 VDS = Vov 的预夹断边界，深色虚线是 RD 决定的直流负载线。',
                      'Curves show ID versus VDS for several VGS values; the blue dashed parabola is the pinch-off boundary VDS = Vov, and the dark dashed line is the DC load line set by RD.',
                      '曲線族は各 VGS における ID–VDS 特性。青の破線放物線は VDS = Vov のピンチオフ境界、濃色の破線は RD で決まる直流負荷線です。',
                      '곡선군은 여러 VGS에서의 ID–VDS 특성입니다. 파란 점선 포물선은 VDS = Vov 핀치오프 경계이고, 짙은 점선은 RD가 정하는 직류 부하선입니다.',
                    )}
                  </div>
                </div>
                <span className="rounded-full border border-ink/10 bg-paper-50 px-2.5 py-1 font-mono text-[10px] font-semibold text-ink/55">
                  VGS: {curveData.vgsLevels.map((v) => fx(v, 1)).join(' / ')} V
                </span>
              </div>

              <Plot
                width={560}
                height={312}
                xDomain={[0, VDS_AXIS_MAX]}
                yDomain={[0, curveData.yMax]}
                xLabel="vDS (V)"
                yLabel="iD (mA)"
                series={curveSeries}
                markers={curveMarkers}
                vLines={[{ value: q.vds, color: 'rgba(240,138,60,0.45)' }]}
                hLines={[{ value: q.id, color: 'rgba(240,138,60,0.45)' }]}
                footer={
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
                    <LegendItem color={C.grid} label={L('不同 VGS 的曲线族', 'Curves for other VGS', '各 VGS の曲線', '다른 VGS의 곡선')} />
                    <LegendItem color={C.signal} label={L('当前 VGS 曲线', 'Current VGS curve', '現在の VGS 曲線', '현재 VGS 곡선')} />
                    <LegendItem color={C.logic} dash label={L('预夹断边界 VDS = Vov', 'Pinch-off boundary VDS = Vov', 'ピンチオフ境界 VDS = Vov', '핀치오프 경계 VDS = Vov')} />
                    <LegendItem color={C.ink} dash label={L('直流负载线（RD）', 'DC load line (RD)', '直流負荷線（RD）', '직류 부하선(RD)')} />
                  </div>
                }
              />
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
                <div className="mb-1 px-1">
                  <div className="font-display text-sm font-bold text-ink sm:text-base">
                    {L('转移特性 ID–VGS（固定 VDS）', 'Transfer curve ID–VGS (fixed VDS)', '伝達特性 ID–VGS（VDS 固定）', '전달 특성 ID–VGS(VDS 고정)')}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-ink/50">
                    {L(
                      `在 Q 点漏源电压 VDS = ${fx(q.vds, 2)} V 下，ID 随 VGS 按平方律上升；橙点为当前工作点。`,
                      `At the Q-point drain voltage VDS = ${fx(q.vds, 2)} V, ID rises with the square law in VGS; the orange dot is the operating point.`,
                      `Q 点の VDS = ${fx(q.vds, 2)} V の下で、ID は VGS とともに二乗則で増加します。橙点が現在の動作点です。`,
                      `Q점의 VDS = ${fx(q.vds, 2)} V에서 ID는 VGS에 따라 제곱 법칙으로 증가하며, 주황 점이 현재 동작점입니다.`,
                    )}
                  </div>
                </div>
                <div className="mx-auto w-full max-w-[560px]">
                  <Plot
                    width={480}
                    height={292}
                    xDomain={[0, VGS_AXIS_MAX]}
                    yDomain={[0, curveData.yMax]}
                    xLabel="vGS (V)"
                    yLabel="iD (mA)"
                    series={transferSeries}
                    markers={[{ x: vgs, y: q.id, color: C.signal, label: 'Q', ring: true, r: 4.5 }]}
                    vLines={[{ value: vt, color: C.logic, label: `VT = ${fx(vt, 2)} V`, dashed: true }]}
                    footer={
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
                        <LegendItem color={C.teal} label={L('转移特性曲线', 'Transfer curve', '伝達特性曲線', '전달 특성 곡선')} />
                        <LegendItem color={C.logic} dash label={`VGS = VT = ${fx(vt, 2)} V`} />
                        <LegendItem color={C.signal} label={L('当前工作点 Q', 'Operating point Q', '現在の動作点 Q', '현재 동작점 Q')} />
                      </div>
                    }
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-paper-50/80 p-4">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                  {L('工作区判据', 'Region rules', '動作領域の判定', '동작 영역 판별')}
                </div>
                <div className="mt-3 space-y-2.5">
                  {regionRows.map((r) => {
                    const active = r.key === q.region;
                    return (
                      <div
                        key={r.key}
                        className={cn(
                          'rounded-xl border px-3 py-2.5 transition-all',
                          active ? 'border-ink/25 bg-white shadow-[0_10px_24px_-18px_rgba(12,26,38,0.55)]' : 'border-ink/8 bg-white/45 opacity-75',
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-[12.5px] font-bold text-ink">
                            <span className="h-2 w-2 rounded-full" style={{ background: r.dot }} />
                            {r.name}
                          </span>
                          {active && (
                            <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-paper-50">
                              {L('当前', 'now', '現在', '현재')}
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10.5px]">
                          <span className={cn('rounded-md px-1.5 py-0.5', active ? 'bg-signal-soft text-signal-dark' : 'bg-ink/[0.05] text-ink/55')}>{r.cond}</span>
                        </div>
                        <div className="mt-1.5 font-mono text-[10.5px] leading-relaxed text-ink/65">{r.formula}</div>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-3 text-[10.5px] leading-relaxed text-ink/50">
                  {L(
                    '记忆要点：先看 VGS 是否大于 VT，再看 VDS 是否达到 Vov = VGS − VT。达到 Vov 后沟道预夹断，电流进入恒流（饱和）区。',
                    'Rule of thumb: first check VGS > VT, then compare VDS with Vov = VGS − VT. Once VDS reaches Vov the channel pinches off and the current saturates.',
                    '覚え方：まず VGS > VT かを確認し、次に VDS が Vov = VGS − VT に達しているかを見ます。Vov に達するとチャネルがピンチオフし、電流は飽和（定電流）します。',
                    '요령: 먼저 VGS > VT인지 확인한 뒤 VDS가 Vov = VGS − VT에 도달했는지 봅니다. Vov에 도달하면 채널이 핀치오프되어 전류가 포화(정전류)합니다.',
                  )}
                </p>
              </div>
            </div>
          </main>
        )}

        {/* ---------- amp tab ---------- */}
        {mode === 'amp' && (
          <main className="min-w-0 space-y-4">
            <div className="grid gap-4 xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
              <div className="flex flex-col rounded-2xl border border-ink/10 bg-[#fffdf8] p-3.5">
                <div className="mb-1 flex items-center justify-between gap-2 px-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                    {L('电路原理图', 'Schematic', '回路図', '회로도')}
                  </span>
                  <span className="rounded-full border border-ink/10 bg-white/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink/50">
                    {L('分压偏置共源', 'Divider-biased CS', '分圧バイアス CS', '분압 바이어스 CS')}
                  </span>
                </div>
                <div className="flex flex-1 items-center">
                  <AmpSchematic vdd={vdd} rd={rd} rl={rl} vin={vin} flowing={Math.abs(av) > 0.01} />
                </div>
                <p className="px-1 text-[10.5px] leading-relaxed text-ink/50">
                  {L(
                    'Rg1、Rg2 分压设定栅极直流电压（样例 200 kΩ / 100 kΩ，故 Ri = Rg1∥Rg2 ≈ 66.7 kΩ）；C1、C2 隔直通交，信号从栅极输入、漏极反相输出。',
                    'Rg1 and Rg2 set the DC gate voltage (sample values 200 kΩ / 100 kΩ, so Ri = Rg1∥Rg2 ≈ 66.7 kΩ); C1 and C2 block DC and pass AC; the signal enters at the gate and leaves inverted at the drain.',
                    'Rg1・Rg2 の分圧でゲート直流電圧を設定します（例：200 kΩ / 100 kΩ、Ri = Rg1∥Rg2 ≈ 66.7 kΩ）。C1・C2 は直流を遮断して交流を通し、信号はゲートから入りドレインから逆相で出力されます。',
                    'Rg1·Rg2 분압으로 게이트 직류 전압을 정합니다(예: 200 kΩ / 100 kΩ, 따라서 Ri = Rg1∥Rg2 ≈ 66.7 kΩ). C1·C2는 직류를 막고 교류를 통과시키며, 신호는 게이트로 들어가 드레인에서 역상으로 출력됩니다.',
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
                    label={L('跨导 gm', 'Transconductance gm', '相互コンダクタンス gm', '상호 컨덕턴스 gm')}
                    value={fx(gm, 2)}
                    unit="mS"
                    tone="teal"
                    hint={
                      qAmp.region === 'saturation'
                        ? 'gm = 2·Kn·(VGS − VT)'
                        : qAmp.region === 'triode'
                          ? L('gm = 2·Kn·VDS（可变电阻区）', 'gm = 2·Kn·VDS (triode region)', 'gm = 2·Kn·VDS（可変抵抗領域）', 'gm = 2·Kn·VDS(가변 저항 영역)')
                          : L('VGS ≤ VT → gm = 0', 'VGS ≤ VT → gm = 0', 'VGS ≤ VT → gm = 0', 'VGS ≤ VT → gm = 0')
                    }
                  />
                  <Readout
                    label={L('输入电阻 Ri', 'Input resistance Ri', '入力抵抗 Ri', '입력 저항 Ri')}
                    value={fx(ri, 1)}
                    unit="kΩ"
                    tone="teal"
                    hint="Ri = Rg1 ∥ Rg2 = 200k ∥ 100k"
                  />
                  <Readout
                    label={L('输出电阻 Ro', 'Output resistance Ro', '出力抵抗 Ro', '출력 저항 Ro')}
                    value={fx(roOut, 2)}
                    unit="kΩ"
                    hint={includeRds ? 'Ro ≈ RD ∥ rds' : 'Ro ≈ RD'}
                  />
                  <Readout
                    label={L('静态漏源电压 VDSQ', 'Quiescent VDSQ', '静電 VDSQ', '정적 VDSQ')}
                    value={fx(vdsq, 2)}
                    unit="V"
                    tone={biasBad ? 'warn' : 'ink'}
                    hint="VDSQ = VDD − IDQ·RD"
                  />
                  <Readout
                    label={L('输出峰值（削波后）', 'Output peak (after clipping)', '出力ピーク（クリップ後）', '출력 피크(클리핑 후)')}
                    value={fx(peakActual, 3)}
                    unit="V"
                    tone={clipped ? 'warn' : 'teal'}
                    hint={`${L('理想值', 'ideal', '理想値', '이상값')} ${fx(peakIdeal, 3)} V`}
                  />
                </div>

                <EquationCard
                  title={L('小信号模型方程', 'Small-signal model', '小信号モデル式', '소신호 모델 수식')}
                  lines={[
                    {
                      text:
                        qAmp.region === 'cutoff'
                          ? `gm = 0   (VGS = ${fx(vgs, 2)} V ≤ VT = ${fx(vt, 2)} V)`
                          : qAmp.region === 'triode'
                            ? `gm = 2·Kn·VDS = 2 × ${fx(kn, 2)} × ${fx(qAmp.vds, 2)} = ${fx(gm, 2)} mS`
                            : `gm = 2·Kn·(VGS − VT) = 2 × ${fx(kn, 2)} × ${fx(vov, 2)} = ${fx(gm, 2)} mS`,
                    },
                    {
                      text: `rds = 1/(λ·IDQ) = ${rdsFinite ? `${fx(roAmp, 2)} kΩ` : '∞'} · ${
                        includeRds ? L('已计入 Av', 'included in Av', 'Av に考慮', 'Av에 포함') : L('未计入 Av', 'not included in Av', 'Av には未考慮', 'Av에 미포함')
                      }`,
                      tone: 'teal',
                    },
                    {
                      text: `Av = −gm·(RD∥RL${includeRds ? '∥rds' : ''}) = −${fx(gm, 2)} × ${fx(rlEff, 2)} kΩ = ${fx(av, 1)}`,
                      tone: 'signal',
                    },
                    { text: `Ri = Rg1 ∥ Rg2 = ${fx(ri, 1)} kΩ   ·   Ro ≈ ${includeRds ? 'RD ∥ rds' : 'RD'} = ${fx(roOut, 2)} kΩ` },
                  ]}
                  note={L(
                    'VGS 由 Rg1、Rg2 分压设定（样例 200 kΩ / 100 kΩ）；小信号模型只在 Q 点位于饱和区且输入幅度足够小时成立。',
                    'VGS is set by the Rg1–Rg2 divider (sample 200 kΩ / 100 kΩ); the small-signal model holds only when Q is in saturation and the input is small enough.',
                    'VGS は Rg1・Rg2 の分圧で設定します（例：200 kΩ / 100 kΩ）。小信号モデルは Q 点が飽和領域にあり、入力振幅が十分小さいときだけ成立します。',
                    'VGS는 Rg1–Rg2 분압으로 정합니다(예: 200 kΩ / 100 kΩ). 소신호 모델은 Q점이 포화 영역에 있고 입력 진폭이 충분히 작을 때만 성립합니다.',
                  )}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2 px-1">
                <div>
                  <div className="font-display text-sm font-bold text-ink sm:text-base">
                    {L('双踪示波器 · 共源放大器波形', 'Dual-trace scope · Common-source amplifier', '2CH オシロ · ソース接地増幅器', '2채널 오실로스코프 · 소스 접지 증폭기')}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-relaxed text-ink/50">
                    {L(
                      '输入 vin（橙）与漏源电压 vDS（青）反相 180°；波形随相位连续滚动，CH2 自动量程。',
                      'Input vin (orange) and drain–source voltage vDS (teal) are 180° out of phase; traces scroll with phase and CH2 auto-ranges.',
                      '入力 vin（橙）とドレイン–ソース間電圧 vDS（青）は 180° 逆相。波形は位相に沿って流れ、CH2 は自動レンジです。',
                      '입력 vin(주황)과 드레인–소스 전압 vDS(청록)는 180° 역상입니다. 파형은 위상에 따라 흐르고 CH2는 자동 범위입니다.',
                    )}
                  </div>
                </div>
                <span
                  className={cn(
                    'rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold',
                    clipped || biasBad ? 'border-[#98600b]/25 bg-[#fdf1d7] text-[#98600b]' : 'border-current/20 bg-current-soft text-current-dark',
                  )}
                >
                  {biasBad ? L('偏置异常', 'Bias invalid', 'バイアス異常', '바이어스 이상') : clipped ? L('削波', 'Clipped', 'クリップ', '클리핑') : L('反相 180°', 'Anti-phase 180°', '逆相 180°', '역상 180°')}
                </span>
              </div>

              <MosScope vinMv={vin} gain={av} vdsq={vdsq} vdd={vdd} />

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 px-1">
                <LegendItem color="#ff8a60" label={`CH1 · vin = ${fx(vin, 0)} mVpk`} />
                <LegendItem color="#2fd4c8" label={`CH2 · vDS = ${fx(vdsq, 2)} V + vo`} />
                <LegendItem color={C.signal} label={`vo,pk ≈ ${fx(peakActual, 3)} V`} />
              </div>

              <div className="mt-3">
                {biasBad ? (
                  <div className="rounded-xl border border-[#b23a1b]/20 bg-[#fde5df] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#8f2d12]">
                    <span className="font-semibold">{L('偏置警告：', 'Bias warning: ', 'バイアス警告：', '바이어스 경고: ')}</span>
                    {qAmp.region === 'cutoff'
                      ? L(
                          `VGS = ${fx(vgs, 2)} V ≤ VT = ${fx(vt, 2)} V，沟道尚未形成，ID = 0、gm = 0，没有放大作用。请增大 VGS。`,
                          `VGS = ${fx(vgs, 2)} V ≤ VT = ${fx(vt, 2)} V: no channel has formed, so ID = 0 and gm = 0. Increase VGS to bias the device on.`,
                          `VGS = ${fx(vgs, 2)} V ≤ VT = ${fx(vt, 2)} V でチャネルが形成されず、ID = 0、gm = 0 のため増幅できません。VGS を大きくしてください。`,
                          `VGS = ${fx(vgs, 2)} V ≤ VT = ${fx(vt, 2)} V로 채널이 형성되지 않아 ID = 0, gm = 0이며 증폭이 없습니다. VGS를 높이세요.`,
                        )
                      : L(
                          `Q 点不在饱和区：VDS = ${fx(qAmp.vds, 2)} V < Vov = ${fx(vov, 2)} V。恒流源特性不成立，输出会明显失真；可增大 VDD、减小 RD 或降低 VGS。`,
                          `Q is not in saturation: VDS = ${fx(qAmp.vds, 2)} V < Vov = ${fx(vov, 2)} V. The constant-current behavior is lost and the output distorts heavily; raise VDD, lower RD, or lower VGS.`,
                          `Q 点が飽和領域にありません：VDS = ${fx(qAmp.vds, 2)} V < Vov = ${fx(vov, 2)} V。定電流特性が失われ、出力は大きく歪みます。VDD を上げる、RD を下げる、または VGS を下げてください。`,
                          `Q점이 포화 영역에 없습니다: VDS = ${fx(qAmp.vds, 2)} V < Vov = ${fx(vov, 2)} V. 정전류 특성이 깨져 출력이 크게 왜곡됩니다. VDD를 높이거나 RD를 줄이거나 VGS를 낮추세요.`,
                        )}
                  </div>
                ) : clipped ? (
                  <div className="rounded-xl border border-[#98600b]/20 bg-[#fdf1d7] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[#7a4c08]">
                    <span className="font-semibold">{L('削波提示：', 'Clipping note: ', 'クリッピング：', '클리핑 안내: ')}</span>
                    {L(
                      `理想峰值 |Av|·vin,pk = ${fx(peakIdeal, 2)} V，超过 Q 点至 0 V / VDD 的较小裕量 ${fx(headroom, 2)} V。波形在 vDS = 0 V（进入可变电阻区）或 VDD = ${fx(vdd, 1)} V（截止）处被削平；实际在 vDS 接近 Vov 时已开始失真。`,
                      `The ideal peak |Av|·vin,pk = ${fx(peakIdeal, 2)} V exceeds the smaller headroom ${fx(headroom, 2)} V between Q and 0 V / VDD. The waveform flattens at vDS = 0 V (into the ohmic region) or VDD = ${fx(vdd, 1)} V (cutoff); real distortion starts as vDS approaches Vov.`,
                      `理想ピーク |Av|·vin,pk = ${fx(peakIdeal, 2)} V が、Q 点から 0 V / VDD までの小さい側の余裕 ${fx(headroom, 2)} V を超えています。波形は vDS = 0 V（可変抵抗領域へ）または VDD = ${fx(vdd, 1)} V（遮断）で頭打ちになります。実際は vDS が Vov に近づくころから歪み始めます。`,
                      `이상 피크 |Av|·vin,pk = ${fx(peakIdeal, 2)} V가 Q점에서 0 V / VDD까지의 더 작은 여유 ${fx(headroom, 2)} V를 넘습니다. 파형은 vDS = 0 V(가변 저항 영역 진입) 또는 VDD = ${fx(vdd, 1)} V(차단)에서 평평하게 잘립니다. 실제로는 vDS가 Vov에 가까워질 때부터 왜곡되기 시작합니다.`,
                    )}
                  </div>
                ) : (
                  <div className="rounded-xl border border-current/15 bg-current-soft/70 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-current-dark">
                    <span className="font-semibold">{L('线性放大：', 'Linear operation: ', 'リニア増幅：', '선형 증폭: ')}</span>
                    {L(
                      `理想峰值 |Av|·vin,pk = ${fx(peakIdeal, 3)} V，小于 Q 点至 0 V / VDD 的最小裕量 ${fx(headroom, 2)} V，波形无削波。`,
                      `The ideal peak |Av|·vin,pk = ${fx(peakIdeal, 3)} V is below the smaller headroom ${fx(headroom, 2)} V between Q and 0 V / VDD, so the output is unclipped.`,
                      `理想ピーク |Av|·vin,pk = ${fx(peakIdeal, 3)} V は Q 点から 0 V / VDD までの小さい側の余裕 ${fx(headroom, 2)} V 未満で、クリッピングはありません。`,
                      `이상 피크 |Av|·vin,pk = ${fx(peakIdeal, 3)} V가 Q점에서 0 V / VDD까지의 더 작은 여유 ${fx(headroom, 2)} V보다 작아 클리핑이 없습니다.`,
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

export default MosfetLab;
