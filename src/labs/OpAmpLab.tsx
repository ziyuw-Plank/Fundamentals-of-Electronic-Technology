import { useMemo, useState } from 'react';
import { AlertTriangle, Lightbulb, RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { Plot } from '../components/lab/Plot';
import { Readout, Segmented, Slider, StatusPill } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn, fmt } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* Op-amp playground: inverting / non-inverting / follower / summing  */
/* / integrator. Ideal op-amp model with output clamped to ±Vsat.     */
/* ------------------------------------------------------------------ */

type OpMode = 'inverting' | 'nonInverting' | 'follower' | 'summing' | 'integrator';

const INK = '#233746';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';
const MUTED = '#7c8b96';

const DEFAULTS = {
  mode: 'inverting' as OpMode,
  vin: 1.5,
  r1: 10,
  rf: 47,
  vsat: 12,
  vi1: 1.2,
  vi2: -0.6,
  r2: 20,
  amp: 4,
  freq: 400,
  cap: 1,
};

/* ----------------------------- SVG atoms ----------------------------- */

function Wire({ d, flow = false, color, width }: { d: string; flow?: boolean; color?: string; width?: number }) {
  return (
    <>
      <path
        d={d}
        className="schematic-wire"
        style={{ stroke: color, strokeWidth: width }}
      />
      {flow ? <path d={d} className="schematic-wire-flow" /> : null}
    </>
  );
}

function Dot({ x, y, color = INK, r = 3.6 }: { x: number; y: number; color?: string; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={color} />;
}

function Terminal({ x, y, color = INK }: { x: number; y: number; color?: string }) {
  return <circle cx={x} cy={y} r={5.5} fill="#fbfaf6" stroke={color} strokeWidth={2.2} />;
}

function Ground({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + 9} className="schematic-wire" />
      <line x1={x - 14} y1={y + 9} x2={x + 14} y2={y + 9} className="schematic-wire" />
      <line x1={x - 9} y1={y + 15} x2={x + 9} y2={y + 15} className="schematic-wire" />
      <line x1={x - 4} y1={y + 21} x2={x + 4} y2={y + 21} className="schematic-wire" />
      {label ? (
        <text x={x - 20} y={y + 16} textAnchor="end" className="schematic-label">
          {label}
        </text>
      ) : null}
    </g>
  );
}

function ResistorH({
  x,
  y,
  len,
  label,
  value,
  color = INK,
}: {
  x: number;
  y: number;
  len: number;
  label: string;
  value: string;
  color?: string;
}) {
  const lead = 11;
  const zx0 = x + lead;
  const zx1 = x + len - lead;
  const seg = (zx1 - zx0) / 6;
  const amp = 8;
  let d = `M${x},${y} L${zx0},${y}`;
  for (let i = 0; i < 6; i++) {
    d += ` L${(zx0 + seg * (i + 0.5)).toFixed(1)},${y + (i % 2 === 0 ? -amp : amp)}`;
  }
  d += ` L${zx1},${y} L${x + len},${y}`;
  const cx = x + len / 2;
  return (
    <g>
      <path d={d} className="schematic-wire" style={{ stroke: color }} />
      <text x={cx} y={y - 27} textAnchor="middle" className="schematic-label">
        {label}
      </text>
      <text x={cx} y={y - 14} textAnchor="middle" className="schematic-value">
        {value}
      </text>
    </g>
  );
}

function ResistorV({
  x,
  y,
  len,
  label,
  value,
  color = INK,
}: {
  x: number;
  y: number;
  len: number;
  label: string;
  value: string;
  color?: string;
}) {
  const lead = 11;
  const zy0 = y + lead;
  const zy1 = y + len - lead;
  const seg = (zy1 - zy0) / 6;
  const amp = 8;
  let d = `M${x},${y} L${x},${zy0}`;
  for (let i = 0; i < 6; i++) {
    d += ` L${x + (i % 2 === 0 ? -amp : amp)},${(zy0 + seg * (i + 0.5)).toFixed(1)}`;
  }
  d += ` L${x},${zy1} L${x},${y + len}`;
  const mid = y + len / 2;
  return (
    <g>
      <path d={d} className="schematic-wire" style={{ stroke: color }} />
      <text x={x - 17} y={mid - 3} textAnchor="end" className="schematic-label">
        {label}
      </text>
      <text x={x - 17} y={mid + 11} textAnchor="end" className="schematic-value">
        {value}
      </text>
    </g>
  );
}

function CapacitorH({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <line x1={x - 6} y1={y - 14} x2={x - 6} y2={y + 14} className="schematic-wire" style={{ strokeWidth: 2.8 }} />
      <line x1={x + 6} y1={y - 14} x2={x + 6} y2={y + 14} className="schematic-wire" style={{ strokeWidth: 2.8 }} />
      <text x={x} y={y - 24} textAnchor="middle" className="schematic-value">
        {label}
      </text>
    </g>
  );
}

/* --------------------------- Output meter --------------------------- */

function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcPath(cx: number, cy: number, r: number, fromDeg: number, toDeg: number): string {
  const [x0, y0] = polar(cx, cy, r, fromDeg);
  const [x1, y1] = polar(cx, cy, r, toDeg);
  const large = Math.abs(toDeg - fromDeg) > 180 ? 1 : 0;
  const sweep = toDeg > fromDeg ? 1 : 0;
  return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${large} ${sweep} ${x1.toFixed(2)},${y1.toFixed(2)}`;
}

function OutputMeter({
  value,
  vsat,
  clipped,
  statusText,
  idleText,
}: {
  value: number;
  vsat: number;
  clipped: boolean;
  statusText: string;
  idleText: string;
}) {
  const cx = 130;
  const cy = 118;
  const r = 84;
  const maxDeg = 112;
  const frac = clamp(value / vsat, -1, 1);
  const deg = frac * maxDeg;
  const [nx, ny] = polar(cx, cy, r - 18, deg);
  const color = clipped ? SIGNAL : TEAL;
  const ticks = [-112, -56, 0, 56, 112];
  return (
    <svg viewBox="0 0 260 164" className="h-auto w-full" role="img" aria-label={statusText}>
      <text
        x={cx}
        y={14}
        textAnchor="middle"
        fontSize={9.5}
        fontWeight={700}
        letterSpacing="0.08em"
        fill={clipped ? SIGNAL : TEAL}
      >
        {clipped ? statusText : idleText}
      </text>
      <path d={arcPath(cx, cy, r, -maxDeg, maxDeg)} fill="none" stroke="rgba(12,26,38,0.10)" strokeWidth={10} strokeLinecap="round" />
      {Math.abs(deg) > 0.5 ? (
        <path d={arcPath(cx, cy, r, 0, deg)} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
      ) : null}
      {ticks.map((t) => {
        const [x0, y0] = polar(cx, cy, r - 7, t);
        const [x1, y1] = polar(cx, cy, r + 4, t);
        return <line key={t} x1={x0} y1={y0} x2={x1} y2={y1} stroke="rgba(12,26,38,0.35)" strokeWidth={1.4} />;
      })}
      <text x={cx} y={30} textAnchor="middle" fontSize={9} fontWeight={600} fill="rgba(12,26,38,0.45)">
        0
      </text>
      {(() => {
        const [lx, ly] = polar(cx, cy, r + 16, -maxDeg);
        const [rx, ry] = polar(cx, cy, r + 16, maxDeg);
        return (
          <>
            <text x={lx - 2} y={ly + 4} textAnchor="end" fontSize={9.5} fontWeight={700} fill={MUTED}>
              −{fmt(vsat, 1)}V
            </text>
            <text x={rx + 2} y={ry + 4} textAnchor="start" fontSize={9.5} fontWeight={700} fill={MUTED}>
              +{fmt(vsat, 1)}V
            </text>
          </>
        );
      })()}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={8} fill={INK} />
      <circle cx={cx} cy={cy} r={3.2} fill="#fbfaf6" />
      <text
        x={cx}
        y={156}
        textAnchor="middle"
        fontSize={18}
        fontWeight={800}
        fill={color}
        fontFamily="'JetBrains Mono Variable', monospace"
      >
        {value >= 0 ? '+' : '−'}
        {fmt(Math.abs(value), 2)} V
      </text>
    </svg>
  );
}

/* ------------------------------ Schematic ------------------------------ */

interface SchematicProps {
  mode: OpMode;
  vin: number;
  vi1: number;
  vi2: number;
  r1: number;
  r2: number;
  rf: number;
  cap: number;
  amp: number;
  vsat: number;
  vout: number;
  clipped: boolean;
  linearOk: boolean;
  flowIn: boolean;
  flowFb: boolean;
  l: (zh: string, en: string, ja?: string, ko?: string) => string;
}

function Badge({
  x,
  y,
  w,
  text,
  tone,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  tone: 'teal' | 'signal' | 'logic';
}) {
  const palette = {
    teal: { bg: '#d9f0ee', stroke: 'rgba(11,125,121,0.35)', text: '#075b58', dot: TEAL },
    signal: { bg: '#fde6dc', stroke: 'rgba(238,91,43,0.45)', text: '#b23a1b', dot: SIGNAL },
    logic: { bg: '#e3e8fc', stroke: 'rgba(61,91,217,0.35)', text: '#273b9e', dot: '#3d5bd9' },
  }[tone];
  return (
    <g>
      <rect x={x} y={y} width={w} height={26} rx={13} fill={palette.bg} stroke={palette.stroke} />
      <circle cx={x + 14} cy={y + 13} r={3.2} fill={palette.dot} />
      <text x={x + 24} y={y + 17} fontSize={10.5} fontWeight={650} fill={palette.text}>
        {text}
      </text>
    </g>
  );
}

function OpAmpSchematic(props: SchematicProps) {
  const { mode, vin, vi1, vi2, r1, r2, rf, cap, amp, vsat, vout, clipped, linearOk, flowIn, flowFb, l } = props;

  const FB_Y = 46;
  const OUT_JX = 520;
  const OU_Y = 170;
  const OUT_COLOR = clipped ? SIGNAL : TEAL;

  const showVirtShort = linearOk && !clipped;
  const badge1 = showVirtShort
    ? l('虚短：v₊ ≈ v₋', 'Virtual short: v₊ ≈ v₋', '仮想短絡：v₊ ≈ v₋', '가상 단락: v₊ ≈ v₋')
    : l('虚短失效 · 输出饱和', 'Virtual short lost · saturated', '仮想短絡が崩壊 · 出力飽和', '가상 단락 붕괴 · 출력 포화');
  const badge2 = l('虚断：i₊ = i₋ ≈ 0', 'Zero input current: i₊ = i₋ ≈ 0', '入力電流ほぼゼロ：i₊ = i₋ ≈ 0', '입력 전류 ≈ 0: i₊ = i₋ ≈ 0');
  const gndLabel = l('地', 'GND', 'GND', 'GND');

  const vLabel = (x: number, y: number, text: string, color: string = MUTED, anchor: 'start' | 'middle' | 'end' = 'middle') => (
    <text x={x} y={y} textAnchor={anchor} className="schematic-label" style={{ fill: color }}>
      {text}
    </text>
  );

  return (
    <svg
      viewBox="0 0 640 360"
      className="h-auto w-full"
      role="img"
      aria-label={l('运算放大器电路原理图', 'Op-amp circuit schematic', '演算増幅器の回路図', '연산증폭기 회로도')}
    >
      {/* -------- op-amp body -------- */}
      <polygon points="318,108 318,232 446,170" fill="#fffdf8" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <text x="326" y="140" fontSize={18} fontWeight={800} fill={INK}>
        −
      </text>
      <text x="326" y="212" fontSize={17} fontWeight={800} fill={INK}>
        +
      </text>
      <text x="350" y="180" fontSize={16} fontWeight={600} fill="rgba(35,55,70,0.28)">
        ∞
      </text>

      {/* power rails */}
      <Wire d="M360,128 L360,72" />
      <Terminal x={360} y={70} />
      <text x="372" y="73" className="schematic-label" style={{ fill: SIGNAL }}>
        +Vs = +{fmt(vsat, 1)} V
      </text>
      <Wire d="M360,212 L360,270" />
      <Terminal x={360} y={272} />
      <text x="372" y="277" className="schematic-label" style={{ fill: SIGNAL }}>
        −Vs = −{fmt(vsat, 1)} V
      </text>

      {/* output */}
      <Wire d={`M446,170 L${OUT_JX},170 L560,170`} color={OUT_COLOR} width={2.4} />
      <Dot x={OUT_JX} y={OU_Y} />
      <Terminal x={566} y={170} color={OUT_COLOR} />
      {vLabel(568, 148, 'vo', OUT_COLOR)}
      <text x="568" y="198" textAnchor="middle" fontSize={13.5} fontWeight={800} fill={OUT_COLOR} fontFamily="'JetBrains Mono Variable', monospace">
        {vout >= 0 ? '+' : '−'}
        {fmt(Math.abs(vout), 2)} V
      </text>

      {/* input terminals */}
      {mode === 'inverting' && (
        <>
          <Terminal x={56} y={134} color={Math.abs(vin) > 0.01 ? SIGNAL : INK} />
          {vLabel(56, 106, 'Vin', MUTED)}
          <text x="56" y="120" textAnchor="middle" className="schematic-value">
            {vin >= 0 ? '+' : '−'}
            {fmt(Math.abs(vin), 2)} V
          </text>
          <Wire d="M61.5,134 L124,134" flow={flowIn} color={Math.abs(vin) > 0.01 ? SIGNAL : undefined} />
          <ResistorH x={124} y={134} len={84} label="R₁" value={`${fmt(r1, 1)} kΩ`} />
          <Wire d="M208,134 L256,134" flow={flowIn} color={Math.abs(vin) > 0.01 ? SIGNAL : undefined} />
          <Wire d="M256,134 L318,134" />
          <Dot x={256} y={134} />
          {vLabel(288, 123, 'v₋')}
          {/* + input to ground */}
          <Wire d="M318,206 L246,206 L246,222" />
          <Ground x={246} y={222} label={gndLabel} />
          {vLabel(286, 196, 'v₊ = 0')}
          {/* feedback */}
          <Wire d={`M256,134 L256,${FB_Y} L352,${FB_Y}`} flow={flowFb} color={flowFb ? TEAL : undefined} />
          <ResistorH x={352} y={FB_Y} len={90} label="Rf" value={`${fmt(rf, 1)} kΩ`} color={flowFb ? TEAL : INK} />
          <Wire d={`M442,${FB_Y} L${OUT_JX},${FB_Y} L${OUT_JX},170`} flow={flowFb} color={flowFb ? TEAL : undefined} />
        </>
      )}

      {mode === 'nonInverting' && (
        <>
          <Terminal x={56} y={250} color={Math.abs(vin) > 0.01 ? SIGNAL : INK} />
          {vLabel(56, 222, 'Vin', MUTED)}
          <text x="56" y="236" textAnchor="middle" className="schematic-value">
            {vin >= 0 ? '+' : '−'}
            {fmt(Math.abs(vin), 2)} V
          </text>
          <Wire d="M61.5,250 L274,250 L274,206 L318,206" flow={flowIn} color={Math.abs(vin) > 0.01 ? SIGNAL : undefined} />
          {vLabel(296, 224, 'v₊')}
          {/* feedback divider */}
          <Wire d={`M${OUT_JX},170 L${OUT_JX},${FB_Y} L442,${FB_Y}`} flow={flowFb} color={flowFb ? TEAL : undefined} />
          <ResistorH x={352} y={FB_Y} len={90} label="Rf" value={`${fmt(rf, 1)} kΩ`} color={flowFb ? TEAL : INK} />
          <Wire d={`M352,${FB_Y} L230,${FB_Y} L230,134`} flow={flowFb} color={flowFb ? TEAL : undefined} />
          <Wire d="M230,134 L318,134" />
          <Dot x={230} y={134} />
          {vLabel(288, 123, 'v₋')}
          <ResistorV x={230} y={134} len={88} label="R₁" value={`${fmt(r1, 1)} kΩ`} />
          <Ground x={230} y={222} label={gndLabel} />
        </>
      )}

      {mode === 'follower' && (
        <>
          <Terminal x={56} y={206} color={Math.abs(vin) > 0.01 ? SIGNAL : INK} />
          {vLabel(56, 178, 'Vin', MUTED)}
          <text x="56" y="192" textAnchor="middle" className="schematic-value">
            {vin >= 0 ? '+' : '−'}
            {fmt(Math.abs(vin), 2)} V
          </text>
          <Wire d="M61.5,206 L318,206" flow={flowIn} color={Math.abs(vin) > 0.01 ? SIGNAL : undefined} />
          {vLabel(288, 196, 'v₊')}
          <Wire d={`M${OUT_JX},170 L${OUT_JX},${FB_Y} L246,${FB_Y} L246,134 L318,134`} flow={flowFb} color={flowFb ? TEAL : undefined} />
          <Dot x={246} y={134} />
          {vLabel(288, 123, 'v₋')}
          <text x="342" y="34" textAnchor="middle" className="schematic-label" style={{ fill: TEAL }}>
            {l('100% 负反馈 · 直接回接', '100% negative feedback', '100% 負帰還（直接接続）', '100% 부귀환 · 직접 연결')}
          </text>
        </>
      )}

      {mode === 'summing' && (
        <>
          {/* row 1: Vi1 -> R1 */}
          <Terminal x={56} y={72} color={Math.abs(vi1) > 0.01 ? SIGNAL : INK} />
          {vLabel(56, 44, 'Vi1', MUTED)}
          <text x="56" y="58" textAnchor="middle" className="schematic-value">
            {vi1 >= 0 ? '+' : '−'}
            {fmt(Math.abs(vi1), 2)} V
          </text>
          <Wire d="M61.5,72 L118,72" flow={flowIn && Math.abs(vi1) > 0.01} color={Math.abs(vi1) > 0.01 ? SIGNAL : undefined} />
          <ResistorH x={118} y={72} len={84} label="R₁" value={`${fmt(r1, 1)} kΩ`} />
          <Wire d="M202,72 L256,72 L256,134" flow={flowIn && Math.abs(vi1) > 0.01} color={Math.abs(vi1) > 0.01 ? SIGNAL : undefined} />
          {/* row 2: Vi2 -> R2 */}
          <Terminal x={56} y={178} color={Math.abs(vi2) > 0.01 ? SIGNAL : INK} />
          {vLabel(56, 150, 'Vi2', MUTED)}
          <text x="56" y="164" textAnchor="middle" className="schematic-value">
            {vi2 >= 0 ? '+' : '−'}
            {fmt(Math.abs(vi2), 2)} V
          </text>
          <Wire d="M61.5,178 L118,178" flow={flowIn && Math.abs(vi2) > 0.01} color={Math.abs(vi2) > 0.01 ? SIGNAL : undefined} />
          <ResistorH x={118} y={178} len={84} label="R₂" value={`${fmt(r2, 1)} kΩ`} />
          <Wire d="M202,178 L256,178 L256,134" flow={flowIn && Math.abs(vi2) > 0.01} color={Math.abs(vi2) > 0.01 ? SIGNAL : undefined} />
          {/* node */}
          <Wire d="M256,134 L318,134" />
          <Dot x={256} y={134} />
          {vLabel(286, 123, l('v₋ ≈ 0', 'v₋ ≈ 0', 'v₋ ≈ 0', 'v₋ ≈ 0'))}
          {/* + input to ground */}
          <Wire d="M318,206 L246,206 L246,222" />
          <Ground x={246} y={222} label={gndLabel} />
          {vLabel(286, 196, 'v₊ = 0')}
          {/* feedback */}
          <Wire d={`M256,134 L256,${FB_Y} L352,${FB_Y}`} flow={flowFb} color={flowFb ? TEAL : undefined} />
          <ResistorH x={352} y={FB_Y} len={90} label="Rf" value={`${fmt(rf, 1)} kΩ`} color={flowFb ? TEAL : INK} />
          <Wire d={`M442,${FB_Y} L${OUT_JX},${FB_Y} L${OUT_JX},170`} flow={flowFb} color={flowFb ? TEAL : undefined} />
        </>
      )}

      {mode === 'integrator' && (
        <>
          <Terminal x={56} y={134} color={SIGNAL} />
          {vLabel(56, 106, 'vi', MUTED)}
          <text x="56" y="120" textAnchor="middle" className="schematic-value">
            ±{fmt(amp, 1)} V
          </text>
          <Wire d="M61.5,134 L124,134" flow={flowIn} color={SIGNAL} />
          <ResistorH x={124} y={134} len={84} label="R" value={`${fmt(r1, 1)} kΩ`} />
          <Wire d="M208,134 L256,134" flow={flowIn} color={SIGNAL} />
          <Wire d="M256,134 L318,134" />
          <Dot x={256} y={134} />
          {vLabel(288, 123, 'v₋')}
          {/* + input to ground */}
          <Wire d="M318,206 L246,206 L246,222" />
          <Ground x={246} y={222} label={gndLabel} />
          {vLabel(286, 196, 'v₊ = 0')}
          {/* feedback capacitor */}
          <Wire d={`M256,134 L256,${FB_Y} L391,${FB_Y}`} flow={flowFb} color={flowFb ? TEAL : undefined} />
          <CapacitorH x={397} y={FB_Y} label={`C = ${fmt(cap, 1)} µF`} />
          <Wire d={`M403,${FB_Y} L${OUT_JX},${FB_Y} L${OUT_JX},170`} flow={flowFb} color={flowFb ? TEAL : undefined} />
        </>
      )}

      {/* -------- teaching badges -------- */}
      <Badge x={14} y={292} w={244} text={badge1} tone={showVirtShort ? 'teal' : 'signal'} />
      <Badge x={14} y={324} w={252} text={badge2} tone={showVirtShort ? 'teal' : 'logic'} />
      {mode === 'summing' || mode === 'integrator' ? (
        <text x="278" y="310" fontSize={10} fontWeight={600} fill={MUTED}>
          {mode === 'summing'
            ? l('反相端为「虚地」：v₋ ≈ 0 V', 'Inverting node is a virtual ground: v₋ ≈ 0 V', '反転入力は仮想接地：v₋ ≈ 0 V', '반전 입력은 가상 접지: v₋ ≈ 0 V')
            : l('方波经 RC 积分 → 三角波', 'Square wave through RC → triangle wave', '方形波を RC で積分 → 三角波', '구형파를 RC로 적분 → 삼각파')}
        </text>
      ) : null}
    </svg>
  );
}

/* ------------------------ Integrator simulation ------------------------ */

interface IntegratorResult {
  ptsIn: [number, number][];
  ptsOut: [number, number][];
  clipped: boolean;
  vppIdeal: number;
  vppActual: number;
  peak: number;
  final: number;
}

function simulateIntegrator(amp: number, freq: number, rK: number, cU: number, vsat: number): IntegratorResult {
  const T = 1 / freq;
  const tau = rK * 1000 * cU * 1e-6;
  const periods = 2;
  const total = periods * T;
  const N = 900;
  const dt = total / N;

  const ptsIn: [number, number][] = [];
  for (let k = 0; k < periods * 2; k++) {
    const t0 = (k * T) / 2;
    const t1 = ((k + 1) * T) / 2;
    const v = k % 2 === 0 ? amp : -amp;
    ptsIn.push([t0 * 1000, v], [t1 * 1000, v]);
  }

  const ptsOut: [number, number][] = [[0, 0]];
  let vInt = 0;
  let clipped = false;
  let maxV = 0;
  let minV = 0;
  for (let i = 0; i < N; i++) {
    const tm = (i + 0.5) * dt;
    const phase = ((tm % T) + T) % T / T;
    const vi = phase < 0.5 ? amp : -amp;
    vInt += (-vi / tau) * dt;
    const clamped = clamp(vInt, -vsat, vsat);
    if (Math.abs(vInt) > vsat + 1e-9) clipped = true;
    maxV = Math.max(maxV, clamped);
    minV = Math.min(minV, clamped);
    ptsOut.push([((i + 1) * dt) * 1000, clamped]);
  }

  return {
    ptsIn,
    ptsOut,
    clipped,
    vppIdeal: amp / (2 * freq * tau),
    vppActual: maxV - minV,
    peak: Math.max(Math.abs(maxV), Math.abs(minV)),
    final: ptsOut[ptsOut.length - 1][1],
  };
}

function fmtSigned(v: number, digits = 2): string {
  return `${v >= 0 ? '+' : '−'}${fmt(Math.abs(v), digits)}`;
}

/* ------------------------------- Main lab ------------------------------- */

const MODE_ORDER: OpMode[] = ['inverting', 'nonInverting', 'follower', 'summing', 'integrator'];

export function OpAmpLab({ config }: LabProps) {
  const l = useL();
  const cfgMode = typeof config?.mode === 'string' && MODE_ORDER.includes(config.mode as OpMode) ? (config.mode as OpMode) : null;

  const [mode, setMode] = useState<OpMode>(cfgMode ?? DEFAULTS.mode);
  const [vin, setVin] = useState(DEFAULTS.vin);
  const [r1, setR1] = useState(DEFAULTS.r1);
  const [rf, setRf] = useState(DEFAULTS.rf);
  const [vsat, setVsat] = useState(DEFAULTS.vsat);
  const [vi1, setVi1] = useState(DEFAULTS.vi1);
  const [vi2, setVi2] = useState(DEFAULTS.vi2);
  const [r2, setR2] = useState(DEFAULTS.r2);
  const [amp, setAmp] = useState(DEFAULTS.amp);
  const [freq, setFreq] = useState(DEFAULTS.freq);
  const [cap, setCap] = useState(DEFAULTS.cap);

  const reset = () => {
    setVin(DEFAULTS.vin);
    setR1(DEFAULTS.r1);
    setRf(DEFAULTS.rf);
    setVsat(DEFAULTS.vsat);
    setVi1(DEFAULTS.vi1);
    setVi2(DEFAULTS.vi2);
    setR2(DEFAULTS.r2);
    setAmp(DEFAULTS.amp);
    setFreq(DEFAULTS.freq);
    setCap(DEFAULTS.cap);
  };

  const linear = useMemo(() => {
    let gain = 1;
    let voIdeal = 0;
    let gainLabel = 'Av';
    if (mode === 'inverting') {
      gain = -rf / r1;
      voIdeal = gain * vin;
      gainLabel = '−Rf / R1';
    } else if (mode === 'nonInverting') {
      gain = 1 + rf / r1;
      voIdeal = gain * vin;
      gainLabel = '1 + Rf / R1';
    } else if (mode === 'follower') {
      gain = 1;
      voIdeal = vin;
      gainLabel = 'Av = 1';
    } else if (mode === 'summing') {
      voIdeal = -rf * (vi1 / r1 + vi2 / r2);
      gainLabel = '−Rf / R1, −Rf / R2';
    }
    const vout = clamp(voIdeal, -vsat, vsat);
    const clipped = Math.abs(voIdeal) > vsat + 1e-6;
    return { gain, voIdeal, vout, clipped, gainLabel };
  }, [mode, vin, r1, rf, r2, vi1, vi2, vsat]);

  const integ = useMemo(() => simulateIntegrator(amp, freq, r1, cap, vsat), [amp, freq, r1, cap, vsat]);

  const integMeter = -Math.min(integ.vppIdeal, vsat);
  const vout = mode === 'integrator' ? integMeter : linear.vout;
  const clipped = mode === 'integrator' ? integ.clipped : linear.clipped;
  const linearOk = !clipped;

  const flowIn =
    mode === 'integrator'
      ? amp > 0.01
      : mode === 'summing'
        ? Math.max(Math.abs(vi1), Math.abs(vi2)) > 0.02 && linearOk
        : Math.abs(vin) > 0.02 && linearOk;
  const flowFb = mode === 'integrator' ? amp > 0.01 && !integ.clipped : Math.abs(vout) > 0.02 && linearOk;

  const title = {
    inverting: l('反相比例放大器', 'Inverting Amplifier', '反転増幅回路', '반전 증폭기'),
    nonInverting: l('同相比例放大器', 'Non-inverting Amplifier', '非反転増幅回路', '비반전 증폭기'),
    follower: l('电压跟随器', 'Voltage Follower', 'ボルテージフォロワ', '전압 팔로워'),
    summing: l('反相求和放大器', 'Inverting Summing Amplifier', '反転加算回路', '반전 가산 증폭기'),
    integrator: l('反相积分器', 'Inverting Integrator', '反転積分回路', '반전 적분기'),
  }[mode];

  const modeDesc = {
    inverting: l(
      '输入经 R1 接到反相端，Rf 把输出引回反相端构成负反馈；输出与输入反相，增益大小只由 Rf / R1 决定。',
      'The input feeds the inverting node through R1, and Rf closes a negative-feedback loop from the output. The output is inverted, with gain set purely by Rf / R1.',
      '入力は R1 を通って反転入力へ入り、Rf が出力から反転入力へ負帰還をかけます。出力は入力と逆相になり、利得の大きさは Rf / R1 だけで決まります。',
      '입력이 R1을 통해 반전 입력에 들어가고, Rf가 출력에서 반전 입력으로 부귀환을 겁니다. 출력은 입력과 반대 위상이며 이득 크기는 Rf / R1로만 결정됩니다.',
    ),
    nonInverting: l(
      '输入直接加到同相端，Rf 与 R1 分压后把一部分输出送回反相端；输出与输入同相，增益 = 1 + Rf / R1。',
      'The input drives the non-inverting input directly, while Rf and R1 feed a fraction of the output back to the inverting input. The output stays in phase with gain 1 + Rf / R1.',
      '入力は非反転入力に直接加わり、Rf と R1 の分圧で出力の一部が反転入力へ帰還します。出力は入力と同相で、利得は 1 + Rf / R1 です。',
      '입력이 비반전 입력에 직접 가해지고, Rf와 R1의 분압으로 출력의 일부가 반전 입력으로 궤환합니다. 출력은 입력과 동상이며 이득은 1 + Rf / R1입니다.',
    ),
    follower: l(
      '输出直接回接到反相端，构成 100% 负反馈；输出电压紧跟输入电压，输入阻抗极高、输出阻抗极低，常用作缓冲级。',
      'The output is wired straight back to the inverting input for 100% negative feedback. Output voltage simply tracks the input — a high-impedance-in, low-impedance-out buffer.',
      '出力を反転入力へ直接戻し、100% の負帰還をかけます。出力電圧は入力電圧にそのまま追従し、入力インピーダンスが高く出力インピーダンスが低いバッファとして使われます。',
      '출력을 반전 입력에 그대로 되돌려 100% 부귀환을 겁니다. 출력 전압이 입력 전압을 그대로 따라가며, 입력 임피던스가 매우 높고 출력 임피던스가 낮은 버퍼로 쓰입니다.',
    ),
    summing: l(
      '两路输入各自经 R1、R2 汇入反相端（虚地），输出等于两路输入的反相加权之和，各通道权重互不影响。',
      'Two inputs meet at the inverting node (a virtual ground) through R1 and R2. The output is the inverted weighted sum of both inputs, with each channel weighted independently.',
      '2つの入力が R1・R2 を通って反転入力（仮想接地）に集まります。出力は2入力の重み付き和を反転したもので、各チャネルの重みは互いに影響しません。',
      '두 입력이 R1, R2를 통해 반전 입력(가상 접지)으로 모입니다. 출력은 두 입력의 가중 합을 반전한 값이며, 각 채널의 가중치는 서로 영향을 주지 않습니다.',
    ),
    integrator: l(
      '输入经 R 向电容 C 充电，输出电压与输入电压的积分成反比；恒定方波被积分为三角波，RC 越大波形越平缓。',
      'The input drives a current through R into capacitor C, so the output is minus the integral of the input. A square wave integrates into a triangle wave — larger RC gives a gentler slope.',
      '入力が R を通してコンデンサ C を充放電し、出力は入力電圧の積分に反比例します。方形波は三角波に積分され、RC が大きいほど傾きは緩やかになります。',
      '입력이 R을 통해 커패시터 C를 충방전하므로 출력은 입력 전압 적분의 반대값입니다. 구형파는 삼각파로 적분되며 RC가 클수록 기울기가 완만해집니다.',
    ),
  }[mode];

  const formulaMain = {
    inverting: 'vo = −(Rf / R1) · vin',
    nonInverting: 'vo = (1 + Rf / R1) · vin',
    follower: 'vo = vin,   Av = 1',
    summing: 'vo = −Rf · (Vi1 / R1 + Vi2 / R2)',
    integrator: 'vo(t) = −(1/RC) ∫ vi dt + vo(0)',
  }[mode];

  const formulaSub = (() => {
    switch (mode) {
      case 'inverting':
        return `= −(${fmt(rf, 1)} / ${fmt(r1, 1)}) × ${fmt(vin, 2)} V = ${fmtSigned(linear.voIdeal, 2)} V`;
      case 'nonInverting':
        return `= (1 + ${fmt(rf, 1)} / ${fmt(r1, 1)}) × ${fmt(vin, 2)} V = ${fmtSigned(linear.voIdeal, 2)} V`;
      case 'follower':
        return `= ${fmtSigned(vin, 2)} V,   Av = 1`;
      case 'summing':
        return `= −${fmt(rf, 1)} × (${fmt(vi1, 2)}/${fmt(r1, 1)} + ${fmt(vi2, 2)}/${fmt(r2, 1)}) = ${fmtSigned(linear.voIdeal, 2)} V`;
      case 'integrator':
        return `ΔVpp = A / (2 f R C) = ${fmt(amp, 1)} / (2 × ${fmt(freq, 0)} × ${fmt(r1, 1)}k × ${fmt(cap, 1)}µ) = ${fmt(integ.vppIdeal, 2)} V`;
    }
  })();

  const modeOptions: { value: OpMode; label: string }[] = [
    { value: 'inverting', label: l('反相比例', 'Inverting', '反転', '반전') },
    { value: 'nonInverting', label: l('同相比例', 'Non-inverting', '非反転', '비반전') },
    { value: 'follower', label: l('电压跟随器', 'Follower', 'フォロワ', '팔로워') },
    { value: 'summing', label: l('反相求和', 'Summing', '加算', '가산') },
    { value: 'integrator', label: l('积分器', 'Integrator', '積分', '적분') },
  ];

  const resetBtn = (
    <button
      type="button"
      onClick={reset}
      className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink/70 transition-colors hover:border-ink/35 hover:bg-white hover:text-ink"
    >
      <RotateCcw size={13} />
      {l('重置', 'Reset', 'リセット', '초기화')}
    </button>
  );

  const hasResistors = mode === 'inverting' || mode === 'nonInverting' || mode === 'follower';

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fbfaf6] shadow-card">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-[#fbfaf6] to-signal-soft/50 px-4 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="eyebrow text-signal-dark">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
            {l('交互实验 · 运算放大器', 'Interactive Lab · Op-Amp', 'インタラクティブ実験 · 演算増幅器', '인터랙티브 실험 · 연산증폭기')}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{title}</h3>
        </div>
        {resetBtn}
      </div>

      {/* mode selector */}
      <div className="flex flex-wrap items-center gap-3 border-b border-ink/8 bg-white/40 px-4 py-3 sm:px-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
          {l('电路模式', 'Mode', '回路モード', '회로 모드')}
        </span>
        <Segmented options={modeOptions} value={mode} onChange={setMode} size="sm" />
      </div>

      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[290px_minmax(0,1fr)] lg:p-6">
        {/* ---------------- controls ---------------- */}
        <aside className="flex flex-col gap-4">
          <div className="rounded-2xl border border-ink/10 bg-white/60 p-4">
            <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
              {l('参数调节', 'Controls', 'パラメータ調整', '파라미터 조절')}
            </div>
            <div className="space-y-4">
              {mode === 'integrator' ? (
                <>
                  <Slider
                    label={l('方波频率 f', 'Square-wave frequency f', '方形波の周波数 f', '구형파 주파수 f')}
                    value={freq}
                    min={100}
                    max={2000}
                    step={10}
                    unit="Hz"
                    digits={0}
                    onChange={setFreq}
                    color="signal"
                  />
                  <Slider
                    label={l('方波幅值 A', 'Square-wave amplitude A', '方形波の振幅 A', '구형파 진폭 A')}
                    value={amp}
                    min={0.5}
                    max={10}
                    step={0.1}
                    unit="V"
                    digits={1}
                    onChange={setAmp}
                    color="signal"
                  />
                  <Slider
                    label={l('积分电阻 R', 'Integrating resistor R', '積分抵抗 R', '적분 저항 R')}
                    value={r1}
                    min={1}
                    max={100}
                    step={1}
                    unit="kΩ"
                    digits={0}
                    onChange={setR1}
                    color="teal"
                  />
                  <Slider
                    label={l('积分电容 C', 'Integrating capacitor C', '積分コンデンサ C', '적분 커패시터 C')}
                    value={cap}
                    min={0.1}
                    max={10}
                    step={0.1}
                    unit="µF"
                    digits={1}
                    onChange={setCap}
                    color="teal"
                  />
                </>
              ) : mode === 'summing' ? (
                <>
                  <Slider
                    label={l('输入电压 Vi1', 'Input voltage Vi1', '入力電圧 Vi1', '입력 전압 Vi1')}
                    value={vi1}
                    min={-10}
                    max={10}
                    step={0.1}
                    unit="V"
                    digits={1}
                    onChange={setVi1}
                    color="signal"
                  />
                  <Slider
                    label={l('输入电压 Vi2', 'Input voltage Vi2', '入力電圧 Vi2', '입력 전압 Vi2')}
                    value={vi2}
                    min={-10}
                    max={10}
                    step={0.1}
                    unit="V"
                    digits={1}
                    onChange={setVi2}
                    color="teal"
                  />
                  <Slider
                    label={l('电阻 R1（Vi1 支路）', 'Resistor R1 (Vi1 path)', '抵抗 R1（Vi1 経路）', '저항 R1 (Vi1 경로)')}
                    value={r1}
                    min={1}
                    max={100}
                    step={1}
                    unit="kΩ"
                    digits={0}
                    onChange={setR1}
                    color="signal"
                  />
                  <Slider
                    label={l('电阻 R2（Vi2 支路）', 'Resistor R2 (Vi2 path)', '抵抗 R2（Vi2 経路）', '저항 R2 (Vi2 경로)')}
                    value={r2}
                    min={1}
                    max={100}
                    step={1}
                    unit="kΩ"
                    digits={0}
                    onChange={setR2}
                    color="teal"
                  />
                  <Slider
                    label={l('反馈电阻 Rf', 'Feedback resistor Rf', '帰還抵抗 Rf', '피드백 저항 Rf')}
                    value={rf}
                    min={1}
                    max={200}
                    step={1}
                    unit="kΩ"
                    digits={0}
                    onChange={setRf}
                    color="teal"
                  />
                </>
              ) : (
                <>
                  <Slider
                    label={l('输入电压 Vin（直流）', 'Input voltage Vin (DC)', '入力電圧 Vin（直流）', '입력 전압 Vin (DC)')}
                    value={vin}
                    min={-10}
                    max={10}
                    step={0.1}
                    unit="V"
                    digits={1}
                    onChange={setVin}
                    color="signal"
                  />
                  <Slider
                    label={l('电阻 R1', 'Resistor R1', '抵抗 R1', '저항 R1')}
                    value={r1}
                    min={1}
                    max={100}
                    step={1}
                    unit="kΩ"
                    digits={0}
                    onChange={setR1}
                    color="signal"
                    disabled={mode === 'follower'}
                    hint={mode === 'follower' ? l('跟随器不需要', 'not used here', '不要', '불필요') : undefined}
                  />
                  <Slider
                    label={l('反馈电阻 Rf', 'Feedback resistor Rf', '帰還抵抗 Rf', '피드백 저항 Rf')}
                    value={rf}
                    min={1}
                    max={200}
                    step={1}
                    unit="kΩ"
                    digits={0}
                    onChange={setRf}
                    color="teal"
                    disabled={mode === 'follower'}
                    hint={mode === 'follower' ? l('直接短接反馈', 'direct feedback', '直接帰還', '직접 궤환') : undefined}
                  />
                </>
              )}
              <Slider
                label={l('电源轨 ±Vsat', 'Supply rails ±Vsat', '電源レール ±Vsat', '전원 레일 ±Vsat')}
                value={vsat}
                min={5}
                max={15}
                step={0.5}
                unit="V"
                digits={1}
                onChange={setVsat}
                color="teal"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-paper-100/70 p-4">
            <div className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
              {l('电路说明', 'How it works', '回路の説明', '회로 설명')}
            </div>
            <p className="text-[13px] leading-relaxed text-ink/70">{modeDesc}</p>
          </div>
        </aside>

        {/* ---------------- stage ---------------- */}
        <main className="flex min-w-0 flex-col gap-4">
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_230px]">
            {/* schematic */}
            <div className="rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                  {l('实时原理图', 'Live schematic', 'リアルタイム回路図', '실시간 회로도')}
                </span>
                <span className="font-mono text-[10px] text-ink/40">
                  {mode === 'integrator'
                    ? `f = ${fmt(freq, 0)} Hz · RC = ${fmt(r1 * cap, 2)} ms`
                    : `Vsat = ±${fmt(vsat, 1)} V`}
                </span>
              </div>
              <OpAmpSchematic
                mode={mode}
                vin={vin}
                vi1={vi1}
                vi2={vi2}
                r1={r1}
                r2={r2}
                rf={rf}
                cap={cap}
                amp={amp}
                vsat={vsat}
                vout={vout}
                clipped={clipped}
                linearOk={linearOk}
                flowIn={flowIn}
                flowFb={flowFb}
                l={l}
              />
            </div>

            {/* meter card */}
            <div className="flex flex-col gap-3 rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                {mode === 'integrator'
                  ? l('输出电平表 · t = T/2 时刻', 'Output meter · at t = T/2', '出力メーター · t = T/2 時点', '출력 미터 · t = T/2 시점')
                  : l('输出电平表', 'Output meter', '出力メーター', '출력 미터')}
              </span>
              <OutputMeter
                value={vout}
                vsat={vsat}
                clipped={clipped}
                statusText={l('饱和削顶', 'SATURATED', '飽和', '포화')}
                idleText={l('线性工作区', 'LINEAR REGION', '線形領域', '선형 영역')}
              />
              <div className="mt-auto flex flex-col gap-2">
                {clipped ? (
                  <StatusPill tone="bad" className="justify-center">
                    <AlertTriangle size={13} />
                    {mode === 'integrator'
                      ? l('积分饱和：三角波被 ±Vsat 削平', 'Integrator saturated: triangle clipped at ±Vsat', '積分飽和：三角波が ±Vsat で頭打ち', '적분 포화: 삼각파가 ±Vsat에서 잘림')
                      : l('输出饱和：|vo| 被限制在 Vsat', 'Output saturated: |vo| clamped to Vsat', '出力飽和：|vo| が Vsat で制限', '출력 포화: |vo|가 Vsat로 제한')}
                  </StatusPill>
                ) : (
                  <StatusPill tone="good" className="justify-center">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#1e7a43]" />
                    {mode === 'integrator'
                      ? l('线性积分：虚短成立，输出未削顶', 'Linear integration: virtual short holds', '線形積分：仮想短絡が成立', '선형 적분: 가상 단락 성립')
                      : l('线性放大：虚短成立', 'Linear operation: virtual short holds', '線形動作：仮想短絡が成立', '선형 동작: 가상 단락 성립')}
                  </StatusPill>
                )}
                <p className="text-center text-[11px] leading-snug text-ink/45">
                  {clipped
                    ? l('输出已触及电源轨，继续增大增益只会让削顶更严重。', 'The output has hit the rails — more gain only flattens the clip further.', '出力は電源レールに達しています。利得を上げても頭打ちが大きくなるだけです。', '출력이 전원 레일에 닿았습니다. 이득을 더 올리면 잘리는 부분만 커집니다.')
                    : l('尝试继续调大 |增益| 或 |Vin|，观察何时开始削顶。', 'Keep raising |gain| or |Vin| and watch where clipping begins.', '|利得| や |Vin| をさらに上げて、どこから頭打ちになるか見てみましょう。', '|이득|이나 |Vin|을 더 키워 언제 잘리기 시작하는지 관찰해 보세요.')}
                </p>
              </div>
            </div>
          </div>

          {/* readouts */}
          {mode === 'integrator' ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Readout
                label={l('时间常数 τ = RC', 'Time constant τ = RC', '時定数 τ = RC', '시정수 τ = RC')}
                value={fmt(r1 * cap, 1)}
                unit="ms"
                tone="teal"
                hint={`${fmt(r1, 0)} kΩ × ${fmt(cap, 1)} µF`}
              />
              <Readout
                label={l('理想三角波 ΔVpp', 'Ideal triangle ΔVpp', '理想三角波 ΔVpp', '이상 삼각파 ΔVpp')}
                value={fmt(integ.vppIdeal, 2)}
                unit="V"
                tone="signal"
                hint="A / (2 f R C)"
              />
              <Readout
                label={l('实际输出峰峰值', 'Actual output swing', '実際の出力振幅', '실제 출력 진폭')}
                value={fmt(integ.vppActual, 2)}
                unit="V"
                tone={clipped ? 'warn' : 'ink'}
                hint={clipped ? l('已被 ±Vsat 限制', 'limited by ±Vsat', '±Vsat で制限', '±Vsat로 제한됨') : l('2 个周期内的峰峰值', 'peak-to-peak over 2 periods', '2周期内のピークツーピーク', '2주기 내 피크 간 전압')}
              />
              <Readout
                label={l('最大 |vo|', 'Peak |vo|', '最大 |vo|', '최대 |vo|')}
                value={fmt(integ.peak, 2)}
                unit="V"
                tone={clipped ? 'signal' : 'teal'}
                hint={`±Vsat = ±${fmt(vsat, 1)} V`}
              />
            </div>
          ) : mode === 'summing' ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Readout
                label={l('通道增益 Av1', 'Channel gain Av1', 'チャネル利得 Av1', '채널 이득 Av1')}
                value={`${fmt(-rf / r1, 2)}×`}
                tone="signal"
                hint="−Rf / R1"
              />
              <Readout
                label={l('通道增益 Av2', 'Channel gain Av2', 'チャネル利得 Av2', '채널 이득 Av2')}
                value={`${fmt(-rf / r2, 2)}×`}
                tone="teal"
                hint="−Rf / R2"
              />
              <Readout
                label={l('理想输出 vo', 'Ideal output vo', '理想出力 vo', '이상 출력 vo')}
                value={`${fmtSigned(linear.voIdeal, 2)} V`}
                tone="ink"
                hint="−Rf(Vi1/R1 + Vi2/R2)"
              />
              <Readout
                label={l('实际输出 vo', 'Actual output vo', '実際の出力 vo', '실제 출력 vo')}
                value={`${fmtSigned(linear.vout, 2)} V`}
                tone={clipped ? 'signal' : 'teal'}
                hint={clipped ? l('被 ±Vsat 削顶', 'clipped at ±Vsat', '±Vsat で頭打ち', '±Vsat에서 잘림') : l('在线性区内', 'within linear range', '線形領域内', '선형 영역 내')}
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Readout
                label={l('闭环增益 Av', 'Closed-loop gain Av', '閉ループ利得 Av', '폐루프 이득 Av')}
                value={
                  mode === 'follower'
                    ? '1.00×'
                    : `${linear.gain >= 0 ? '+' : '−'}${fmt(Math.abs(linear.gain), 2)}×`
                }
                tone="teal"
                hint={linear.gainLabel}
              />
              <Readout
                label={l('理想输出 vo', 'Ideal output vo', '理想出力 vo', '이상 출력 vo')}
                value={`${fmtSigned(linear.voIdeal, 2)} V`}
                tone="ink"
                hint={l('未受电源轨限制', 'before rail limiting', '電源レール制限前', '전원 레일 제한 전')}
              />
              <Readout
                label={l('实际输出 vo', 'Actual output vo', '実際の出力 vo', '실제 출력 vo')}
                value={`${fmtSigned(linear.vout, 2)} V`}
                tone={clipped ? 'signal' : 'teal'}
                hint={clipped ? l('被 ±Vsat 削顶', 'clipped at ±Vsat', '±Vsat で頭打ち', '±Vsat에서 잘림') : l('在线性区内', 'within linear range', '線形領域内', '선형 영역 내')}
              />
              <Readout
                label={l('饱和余量 Vsat − |vo|', 'Headroom Vsat − |vo|', '飽和余裕 Vsat − |vo|', '포화 여유 Vsat − |vo|')}
                value={`${fmt(vsat - Math.abs(linear.voIdeal), 2)} V`}
                tone={clipped ? 'warn' : 'good'}
                hint={clipped ? l('已超出 Vsat', 'beyond Vsat', 'Vsat を超過', 'Vsat 초과') : l('距离饱和轨还有余量', 'still below the rail', 'まだ飽和まで余裕あり', '아직 포화까지 여유 있음')}
              />
            </div>
          )}

          {/* integrator plot */}
          {mode === 'integrator' && (
            <div className="rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                    {l('双踪波形 · 2 个周期', 'Dual-trace waveform · 2 periods', '2現象波形 · 2周期', '듀얼 트레이스 파형 · 2주기')}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-ink/80">
                    {l('方波输入 → 三角波输出', 'Square-wave input → triangle-wave output', '方形波入力 → 三角波出力', '구형파 입력 → 삼각파 출력')}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-ink/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-[3px] w-4 rounded-full" style={{ background: SIGNAL }} />
                    {l('输入 vi', 'Input vi', '入力 vi', '입력 vi')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-[3px] w-4 rounded-full" style={{ background: TEAL }} />
                    {l('输出 vo', 'Output vo', '出力 vo', '출력 vo')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0 w-4 border-t-2 border-dashed" style={{ borderColor: SIGNAL }} />
                    {l('±Vsat 削顶线', '±Vsat clip rails', '±Vsat 頭打ち線', '±Vsat 클리핑 선')}
                  </span>
                </div>
              </div>
              <Plot
                width={640}
                height={300}
                xDomain={[0, (2 / freq) * 1000]}
                yDomain={[-Math.max(vsat * 1.14, amp * 1.16, 1), Math.max(vsat * 1.14, amp * 1.16, 1)]}
                series={[
                  { points: integ.ptsIn, color: SIGNAL, width: 2, opacity: 0.9 },
                  { points: integ.ptsOut, color: TEAL, width: 2.8 },
                ]}
                hLines={[
                  { value: vsat, color: SIGNAL, label: `+Vsat = +${fmt(vsat, 1)} V`, dashed: true },
                  { value: -vsat, color: SIGNAL, label: `−Vsat = −${fmt(vsat, 1)} V`, dashed: true },
                ]}
                xLabel={l('时间 t (ms)', 'Time t (ms)', '時間 t (ms)', '시간 t (ms)')}
                yLabel={l('电压 (V)', 'Voltage (V)', '電圧 (V)', '전압 (V)')}
              />
              <p className="mt-2 text-[12px] leading-relaxed text-ink/55">
                {l(
                  '输出斜率 dvo/dt = −vi / RC：输入为正时输出线性下降，输入为负时线性上升。若三角形峰峰值超过 2Vsat，顶部与底部会被削平。',
                  'Output slope dvo/dt = −vi / RC: the output ramps down while the input is positive and up while it is negative. If the ideal triangle exceeds the ±Vsat rails, its peaks are flattened.',
                  '出力の傾き dvo/dt = −vi / RC：入力が正の間は出力が直線的に下降し、負の間は上昇します。三角波の振幅が ±Vsat を超えると上下が平らに頭打ちになります。',
                  '출력 기울기 dvo/dt = −vi / RC: 입력이 양수인 동안 출력은 선형으로 내려가고 음수인 동안 올라갑니다. 삼각파 진폭이 ±Vsat를 넘으면 위아래가 평평하게 잘립니다.',
                )}
              </p>
            </div>
          )}

          {/* formula */}
          <div className="overflow-hidden rounded-2xl bg-[#0b1824] text-paper-100 shadow-[0_14px_30px_-20px_rgba(12,26,38,0.7)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper-100/50">
                {l('核心公式', 'Key formula', '基本式', '핵심 공식')}
              </span>
              <span className="ml-auto rounded-full bg-signal/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-signal-light">
                {title}
              </span>
            </div>
            <div className="space-y-2 px-4 py-3.5 sm:px-5">
              <div className="overflow-x-auto whitespace-nowrap font-mono text-[15px] font-semibold tracking-tight text-paper-50 sm:text-base">
                {formulaMain}
              </div>
              <div className="overflow-x-auto whitespace-nowrap font-mono text-[12px] text-[#7fd6d1] sm:text-[13px]">
                {formulaSub}
              </div>
            </div>
          </div>

          {/* insight callout */}
          <div className="flex gap-3 rounded-2xl border border-current/20 bg-current-soft/70 p-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-current/12 text-current-dark">
              <Lightbulb size={17} />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-bold text-current-dark">
                {l('洞察：负反馈与输出摆幅', 'Insight: negative feedback & output swing', 'ポイント：負帰還と出力振幅', '핵심: 부귀환과 출력 스윙')}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-ink/75">
                {l(
                  '深度负反馈让运放两输入端电位相等（虚短 v+ ≈ v−），且输入电流几乎为零（虚断）。但输出不可能超过电源轨：一旦 |vo| 触及 Vsat，虚短失效，输出被削顶为一条水平线。',
                  'Deep negative feedback forces the two inputs to the same potential (virtual short, v+ ≈ v−) while drawing almost no input current. But the output can never exceed the supply rails: once |vo| reaches Vsat, the virtual short breaks down and the waveform clips flat.',
                  '深い負帰還により、演算増幅器の2つの入力端子は同電位（仮想短絡 v+ ≈ v−）になり、入力電流はほぼゼロになります。ただし出力は電源電圧を超えられず、|vo| が Vsat に達すると仮想短絡は崩れ、波形は平らに頭打ちになります。',
                  '깊은 부귀환 덕분에 연산증폭기의 두 입력 단자는 같은 전위가 되고(가상 단락 v+ ≈ v−) 입력 전류는 거의 0입니다. 그러나 출력은 전원 전압을 넘을 수 없어 |vo|가 Vsat에 닿으면 가상 단락이 깨지고 파형이 평평하게 잘립니다.',
                )}
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default OpAmpLab;

