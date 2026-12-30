import { useId, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Flame, Lightbulb, RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { Plot } from '../components/lab/Plot';
import { Readout, Segmented, Slider, StatusPill, Toggle } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn, fmt } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* Linear regulator bench: 78xx fixed family vs LM317 adjustable.     */
/* Dropout 2.5 V, ideal 1.25 V reference, simple θJA thermal model.   */
/* ------------------------------------------------------------------ */

type RegKind = 'fixed' | 'lm317';
type FixedPart = 7805 | 7809 | 7812;

const INK = '#233746';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const MUTED = '#6f8190';

const DROPOUT = 2.5;
const T_AMB = 25;
const T_MAX = 125;
const THETA_BARE = 50; // °C/W, TO-220 standing in free air (rough estimate)
const THETA_SINK = 5; // °C/W, with a modest heatsink (rough estimate)
const VIN_MIN = 7;
const VIN_MAX = 30;

const DEFAULTS = {
  kind: 'fixed' as RegKind,
  part: 7805 as FixedPart,
  vin: 12,
  il: 0.25,
  r1: 240,
  r2: 1200,
  heatsink: false,
};

type LFn = (zh: string, en: string, ja?: string, ko?: string) => string;

/* ----------------------------- SVG atoms ----------------------------- */

function Ground({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + 8} className="schematic-wire" />
      <line x1={x - 13} y1={y + 8} x2={x + 13} y2={y + 8} className="schematic-wire" />
      <line x1={x - 8} y1={y + 14} x2={x + 8} y2={y + 14} className="schematic-wire" />
      <line x1={x - 3} y1={y + 20} x2={x + 3} y2={y + 20} className="schematic-wire" />
    </g>
  );
}

function Terminal({ x, y, color = INK }: { x: number; y: number; color?: string }) {
  return <circle cx={x} cy={y} r={5.5} fill="#fbfaf6" stroke={color} strokeWidth={2.2} />;
}

function zigzagH(x: number, y: number, len: number): string {
  const lead = 10;
  const zx0 = x + lead;
  const zx1 = x + len - lead;
  const seg = (zx1 - zx0) / 6;
  const amp = 8;
  let d = `M${x},${y} L${zx0},${y}`;
  for (let i = 0; i < 6; i++) {
    d += ` L${(zx0 + seg * (i + 0.5)).toFixed(1)},${y + (i % 2 === 0 ? -amp : amp)}`;
  }
  return d + ` L${zx1},${y} L${x + len},${y}`;
}

function zigzagV(x: number, y0: number, y1: number): string {
  const seg = (y1 - y0) / 6;
  const amp = 8;
  let d = `M${x},${y0}`;
  for (let i = 0; i < 6; i++) {
    d += ` L${x + (i % 2 === 0 ? -amp : amp)},${(y0 + seg * (i + 0.5)).toFixed(1)}`;
  }
  return d + ` L${x},${y1}`;
}

/* ---------------------------- Block diagram ---------------------------- */

function diodeTri(p1: [number, number], p2: [number, number], flip: number): string {
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy * flip;
  const py = ux * flip;
  const b = 4.4;
  const h = 3.6;
  return `M${(mx - ux * b).toFixed(1)},${(my - uy * b).toFixed(1)} L${(mx + ux * b).toFixed(1)},${(my + uy * b).toFixed(1)} L${(mx + px * h).toFixed(1)},${(my + py * h).toFixed(1)} Z`;
}

function BlockDiagram({
  kind,
  part,
  vin,
  vout,
  il,
  hot,
  dropout,
  l,
}: {
  kind: RegKind;
  part: FixedPart;
  vin: number;
  vout: number;
  il: number;
  hot: boolean;
  dropout: boolean;
  l: LFn;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `reg-arrow-${uid}`;
  const Y = 105;
  const wireFlow = il > 0.003 && vout > 0.05;
  const wires: [number, number][] = [
    [100, 142],
    [244, 286],
    [386, 452],
    [602, 644],
  ];
  const boxStroke = 'rgba(12,26,38,0.14)';
  const partName = kind === 'fixed' ? String(part) : 'LM317';
  const regSub = l('线性稳压器', 'Linear regulator', 'リニアレギュレータ', '선형 레귤레이터');
  const capLabel = l('交流输入', 'AC input', '交流入力', 'AC 입력');
  const bridgeLabel = l('桥式整流', 'Bridge rectifier', 'ブリッジ整流', '브리지 정류');
  const filterLabel = l('滤波电容', 'Filter capacitor', '平滑コンデンサ', '평활 커패시터');
  const loadLabel = l('负载', 'Load', '負荷', '부하');

  const diamond: [number, number][] = [
    [193, 80],
    [207, 94],
    [193, 108],
    [179, 94],
  ];

  return (
    <svg
      viewBox="0 0 760 168"
      className="h-auto w-full"
      role="img"
      aria-label={l(
        '线性稳压电源框图：交流输入、桥式整流、滤波电容、稳压器与负载',
        'Linear supply block diagram: AC input, bridge rectifier, filter capacitor, regulator and load',
        'リニア電源のブロック図：交流入力、ブリッジ整流、平滑コンデンサ、レギュレータ、負荷',
        '선형 전원 블록도: AC 입력, 브리지 정류, 평활 커패시터, 레귤레이터, 부하',
      )}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0,0.6 L10,5 L0,9.4 Z" fill={INK} />
        </marker>
      </defs>

      {/* connecting wires */}
      {wires.map(([x1, x2]) => {
        const d = `M${x1},${Y} L${x2},${Y}`;
        return (
          <g key={x1}>
            <path d={d} className="schematic-wire" markerEnd={`url(#${arrowId})`} />
            {wireFlow ? <path d={d} className="schematic-wire-flow" /> : null}
          </g>
        );
      })}

      {/* block 1: AC source */}
      <rect x={14} y={64} width={86} height={82} rx={14} fill="#fffdf8" stroke={boxStroke} strokeWidth={1.6} />
      <circle cx={57} cy={94} r={15} fill="#fffdf8" stroke={INK} strokeWidth={1.8} />
      <path d="M47,94 C50.5,84 53.5,84 57,94 C60.5,104 63.5,104 67,94" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <text x={57} y={133} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#3c5266">
        {capLabel}
      </text>

      {/* block 2: bridge rectifier */}
      <rect x={142} y={64} width={102} height={82} rx={14} fill="#fffdf8" stroke={boxStroke} strokeWidth={1.6} />
      <polygon points={diamond.map((p) => p.join(',')).join(' ')} fill="none" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <path d={diodeTri(diamond[0], diamond[1], 1)} fill={INK} opacity={0.82} />
      <path d={diodeTri(diamond[1], diamond[2], -1)} fill={INK} opacity={0.82} />
      <path d={diodeTri(diamond[2], diamond[3], 1)} fill={INK} opacity={0.82} />
      <path d={diodeTri(diamond[3], diamond[0], -1)} fill={INK} opacity={0.82} />
      <text x={193} y={133} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#3c5266">
        {bridgeLabel}
      </text>

      {/* block 3: filter capacitor */}
      <rect x={286} y={64} width={100} height={82} rx={14} fill="#fffdf8" stroke={boxStroke} strokeWidth={1.6} />
      <line x1={318} y1={94} x2={330} y2={94} className="schematic-wire" />
      <line x1={342} y1={94} x2={354} y2={94} className="schematic-wire" />
      <line x1={330} y1={80} x2={330} y2={106} className="schematic-wire" style={{ strokeWidth: 2.8 }} />
      <line x1={342} y1={80} x2={342} y2={106} className="schematic-wire" style={{ strokeWidth: 2.8 }} />
      <path d="M321,115 l4,-3 l5,6 l5,-6 l5,6 l5,-6 l4,3" fill="none" stroke={SIGNAL} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
      <text x={336} y={133} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#3c5266">
        {filterLabel}
      </text>

      {/* block 4: regulator (highlighted) */}
      <rect x={445} y={57} width={164} height={96} rx={19} fill={SIGNAL} opacity={hot ? 0.16 : 0.08} />
      <rect
        x={452}
        y={64}
        width={150}
        height={82}
        rx={14}
        fill="#fff8f4"
        stroke={dropout ? SIGNAL : hot ? SIGNAL : '#e8805a'}
        strokeWidth={2.4}
      />
      {/* 3-terminal regulator glyph */}
      <rect x={466} y={85} width={22} height={28} rx={4} fill="#fffdf8" stroke={INK} strokeWidth={1.8} />
      <line x1={466} y1={94} x2={458} y2={94} className="schematic-wire" />
      <line x1={488} y1={94} x2={496} y2={94} className="schematic-wire" />
      <line x1={477} y1={113} x2={477} y2={122} className="schematic-wire" />
      <line x1={469} y1={122} x2={485} y2={122} className="schematic-wire" style={{ strokeWidth: 1.6 }} />
      <line x1={473} y1={126} x2={481} y2={126} className="schematic-wire" style={{ strokeWidth: 1.6 }} />
      <text x={505} y={98} fontSize={15.5} fontWeight={800} fill={SIGNAL} fontFamily="'JetBrains Mono Variable', monospace">
        {partName}
      </text>
      <text x={505} y={113} fontSize={9.5} fontWeight={600} fill={MUTED}>
        {regSub}
      </text>
      <text x={505} y={132} fontSize={10.5} fontWeight={800} fill={TEAL} fontFamily="'JetBrains Mono Variable', monospace">
        vo {fmt(vout, 2)} V
      </text>
      {/* heat waves when thermally hot */}
      {hot
        ? [468, 478, 488].map((x) => (
            <path
              key={x}
              d={`M${x},60 q -4,-4.5 0,-9 t 0,-9`}
              fill="none"
              stroke={SIGNAL}
              strokeWidth={1.9}
              strokeLinecap="round"
              opacity={0.9}
            />
          ))
        : null}

      {/* block 5: load */}
      <rect x={644} y={64} width={100} height={82} rx={14} fill="#fffdf8" stroke={boxStroke} strokeWidth={1.6} />
      <path d="M694,76 L694,79 L688,82 L700,86 L688,90 L700,94 L688,98 L694,101 L694,104" fill="none" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
      <line x1={684} y1={107} x2={704} y2={107} className="schematic-wire" />
      <line x1={688} y1={112} x2={700} y2={112} className="schematic-wire" />
      <line x1={691} y1={117} x2={697} y2={117} className="schematic-wire" />
      <text x={694} y={133} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#3c5266">
        {loadLabel} · {fmt(il, 2)} A
      </text>

      {/* node voltage labels */}
      <text
        x={419}
        y={50}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={800}
        fill={dropout ? SIGNAL : '#075b58'}
        fontFamily="'JetBrains Mono Variable', monospace"
      >
        Vin {fmt(vin, 2)} V
      </text>
      <text
        x={625}
        y={50}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={800}
        fill={dropout ? SIGNAL : TEAL}
        fontFamily="'JetBrains Mono Variable', monospace"
      >
        Vout {fmt(vout, 2)} V
      </text>
    </svg>
  );
}

/* --------------------------- Typical wiring --------------------------- */

function WiringDiagram({
  kind,
  part,
  r1,
  r2,
  l,
}: {
  kind: RegKind;
  part: FixedPart;
  r1: number;
  r2: number;
  l: LFn;
}) {
  const partName = kind === 'fixed' ? String(part) : 'LM317';
  const regCaption = l('稳压器', 'regulator', 'レギュレータ', '레귤레이터');

  const capBranch = (x: number, label: string, anchor: 'start' | 'end') => (
    <g key={x}>
      <line x1={x} y1={88} x2={x} y2={128} className="schematic-wire" />
      <circle cx={x} cy={88} r={3.4} fill={INK} />
      <line x1={x - 12} y1={128} x2={x + 12} y2={128} className="schematic-wire" style={{ strokeWidth: 2.8 }} />
      <line x1={x - 12} y1={136} x2={x + 12} y2={136} className="schematic-wire" style={{ strokeWidth: 2.8 }} />
      <line x1={x} y1={136} x2={x} y2={150} className="schematic-wire" />
      <Ground x={x} y={150} />
      <text
        x={anchor === 'end' ? x - 18 : x + 18}
        y={134}
        textAnchor={anchor}
        className="schematic-value"
        style={{ fontSize: 10 }}
      >
        {label}
      </text>
    </g>
  );

  return (
    <svg
      viewBox="0 0 456 240"
      className="h-auto w-full"
      role="img"
      aria-label={l(
        '稳压器典型接线图：输入电容 C1、输出电容 C2 与反馈电阻',
        'Typical regulator hookup with input capacitor C1, output capacitor C2 and feedback resistors',
        'レギュレータの標準接続図：入力コンデンサ C1、出力コンデンサ C2、帰還抵抗',
        '레귤레이터 표준 결선도: 입력 커패시터 C1, 출력 커패시터 C2, 궤환 저항',
      )}
    >
      {/* input / output wires */}
      <Terminal x={28} y={88} />
      <line x1={33.5} y1={88} x2={176} y2={88} className="schematic-wire" />
      <text x={28} y={68} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={INK} fontFamily="'JetBrains Mono Variable', monospace">
        Vin
      </text>
      <line x1={276} y1={88} x2={418.5} y2={88} className="schematic-wire" />
      <Terminal x={424} y={88} />
      <text x={424} y={68} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={INK} fontFamily="'JetBrains Mono Variable', monospace">
        Vout
      </text>

      {/* regulator body */}
      <rect x={176} y={64} width={100} height={62} rx={9} fill="#fff8f4" stroke={SIGNAL} strokeWidth={2.2} />
      <text x={226} y={92} textAnchor="middle" fontSize={14} fontWeight={800} fill={SIGNAL} fontFamily="'JetBrains Mono Variable', monospace">
        {partName}
      </text>
      <text x={226} y={108} textAnchor="middle" fontSize={8.5} fontWeight={600} fill={MUTED}>
        {regCaption}
      </text>
      <text x={160} y={80} textAnchor="end" fontSize={9.5} fontWeight={700} fill={MUTED} fontFamily="'JetBrains Mono Variable', monospace">
        IN
      </text>
      <text x={290} y={80} textAnchor="start" fontSize={9.5} fontWeight={700} fill={MUTED} fontFamily="'JetBrains Mono Variable', monospace">
        OUT
      </text>

      {/* capacitors */}
      {capBranch(100, 'C₁ = 0.33 µF', 'end')}
      {capBranch(360, 'C₂ = 0.1 µF', 'start')}

      {kind === 'fixed' ? (
        <>
          <line x1={226} y1={126} x2={226} y2={150} className="schematic-wire" />
          <Ground x={226} y={150} />
          <text x={242} y={152} fontSize={10} fontWeight={700} fill={MUTED} fontFamily="'JetBrains Mono Variable', monospace">
            GND
          </text>
        </>
      ) : (
        <>
          {/* ADJ pin down to node */}
          <line x1={226} y1={126} x2={226} y2={150} className="schematic-wire" />
          <circle cx={226} cy={150} r={3.6} fill={INK} />
          <text x={240} y={144} fontSize={9.5} fontWeight={700} fill={MUTED} fontFamily="'JetBrains Mono Variable', monospace">
            ADJ
          </text>
          {/* R1 between OUT and ADJ */}
          <circle cx={324} cy={88} r={3.6} fill={INK} />
          <line x1={324} y1={88} x2={324} y2={96} className="schematic-wire" />
          <path d={zigzagV(324, 96, 142)} className="schematic-wire" style={{ stroke: SIGNAL }} />
          <line x1={324} y1={142} x2={324} y2={150} className="schematic-wire" />
          <line x1={324} y1={150} x2={226} y2={150} className="schematic-wire" />
          <text x={310} y={114} textAnchor="end" className="schematic-label">
            R₁
          </text>
          <text x={310} y={128} textAnchor="end" className="schematic-value" style={{ fontSize: 10 }}>
            {fmt(r1, 0)} Ω
          </text>
          {/* R2 from ADJ to ground */}
          <line x1={226} y1={150} x2={226} y2={158} className="schematic-wire" />
          <path d={zigzagV(226, 158, 204)} className="schematic-wire" />
          <line x1={226} y1={204} x2={226} y2={214} className="schematic-wire" />
          <Ground x={226} y={214} />
          <text x={210} y={176} textAnchor="end" className="schematic-label">
            R₂
          </text>
          <text x={210} y={190} textAnchor="end" className="schematic-value" style={{ fontSize: 10 }}>
            {fmt(r2, 0)} Ω
          </text>
        </>
      )}
    </svg>
  );
}

/* ---------------------------- TO-220 pinout ---------------------------- */

function To220Diagram({ name, pins, active }: { name: string; pins: [string, string, string]; active: boolean }) {
  const xs = [48, 90, 132];
  return (
    <svg
      viewBox="0 0 180 168"
      className="mx-auto h-auto w-full max-w-[190px]"
      role="img"
      aria-label={`${name}: ${pins.join(' / ')}`}
    >
      {/* metal tab */}
      <rect x={56} y={8} width={68} height={40} rx={5} fill="#d6dadd" stroke="#7b8b96" strokeWidth={1.5} />
      <circle cx={90} cy={22} r={7.5} fill="#fbfaf6" stroke="#7b8b96" strokeWidth={1.5} />
      {/* epoxy body */}
      <rect
        x={50}
        y={42}
        width={80}
        height={68}
        rx={6}
        fill={active ? '#1c2e3d' : '#3a5063'}
        stroke={active ? '#0c1a26' : '#566d80'}
        strokeWidth={1.8}
      />
      <rect x={50} y={42} width={80} height={9} rx={4.5} fill={active ? SIGNAL : '#7890a3'} />
      <text
        x={90}
        y={89}
        textAnchor="middle"
        fontSize={13}
        fontWeight={800}
        fill="#f8f5ee"
        fontFamily="'JetBrains Mono Variable', monospace"
      >
        {name}
      </text>
      {/* leads + pin numbers */}
      {xs.map((x, i) => (
        <g key={x}>
          <rect x={x - 4} y={110} width={8} height={16} rx={1.5} fill="#bdc7ce" stroke="#566d80" strokeWidth={1.4} />
          <circle cx={x} cy={133} r={7.6} fill={active ? SIGNAL : '#566d80'} />
          <text x={x} y={136.6} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#fffdf8">
            {i + 1}
          </text>
        </g>
      ))}
      {xs.map((x, i) => (
        <text
          key={`label-${x}`}
          x={x}
          y={158}
          textAnchor="middle"
          fontSize={10.5}
          fontWeight={800}
          fill={active ? '#0c1a26' : '#48677d'}
          fontFamily="'JetBrains Mono Variable', monospace"
        >
          {pins[i]}
        </text>
      ))}
    </svg>
  );
}

/* ----------------------------- Thermal bar ----------------------------- */

function ThermalBar({ label, sub, tj, active }: { label: string; sub: string; tj: number; active: boolean }) {
  const pct = clamp((tj / 150) * 100, 0, 100);
  const over = tj > T_MAX;
  const warm = tj > 95;
  const color = over ? SIGNAL : warm ? '#e8a520' : TEAL;
  return (
    <div className={cn('rounded-xl border p-3 transition-colors', active ? 'border-ink/25 bg-white shadow-sm' : 'border-ink/8 bg-white/45')}>
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <div className="text-xs font-bold text-ink/80">{label}</div>
          <div className="font-mono text-[10px] text-ink/45">{sub}</div>
        </div>
        <div className="font-mono text-lg font-bold leading-none" style={{ color: over ? SIGNAL : '#0c1a26' }}>
          {fmt(tj, 0)} °C
        </div>
      </div>
      <div className="relative mb-1 mt-3 h-2.5 rounded-full bg-ink/[0.08]">
        <div className="h-full rounded-full transition-all duration-300" style={{ width: `${pct}%`, background: color }} />
        <div className="absolute -top-1 bottom-[-4px] w-[2px] rounded bg-ink/45" style={{ left: `${(T_MAX / 150) * 100}%` }} />
      </div>
      <div className="relative h-3.5 font-mono text-[9px] text-ink/40">
        <span className="absolute left-0">25 °C</span>
        <span className="absolute -translate-x-1/2 font-semibold text-ink/55" style={{ left: `${(T_MAX / 150) * 100}%` }}>
          125 °C
        </span>
        <span className="absolute right-0">150 °C</span>
      </div>
    </div>
  );
}

/* ------------------------------- Main lab ------------------------------- */

const PARTS: FixedPart[] = [7805, 7809, 7812];

export function RegulatorLab({ config }: LabProps) {
  const l = useL();
  const cfgKind = config?.kind === 'lm317' || config?.kind === 'fixed' ? (config.kind as RegKind) : null;
  const rawPart = Number(config?.part);
  const cfgPart: FixedPart | null = rawPart === 7805 || rawPart === 7809 || rawPart === 7812 ? (rawPart as FixedPart) : null;

  const [kind, setKind] = useState<RegKind>(cfgKind ?? DEFAULTS.kind);
  const [part, setPart] = useState<FixedPart>(cfgPart ?? DEFAULTS.part);
  const [vin, setVin] = useState(DEFAULTS.vin);
  const [il, setIl] = useState(DEFAULTS.il);
  const [r1, setR1] = useState(DEFAULTS.r1);
  const [r2, setR2] = useState(DEFAULTS.r2);
  const [heatsink, setHeatsink] = useState(DEFAULTS.heatsink);

  const reset = () => {
    setVin(DEFAULTS.vin);
    setIl(DEFAULTS.il);
    setR1(DEFAULTS.r1);
    setR2(DEFAULTS.r2);
    setHeatsink(DEFAULTS.heatsink);
  };

  /* --------------------------- regulator model --------------------------- */
  const vnom = kind === 'fixed' ? part : 1.25 * (1 + r2 / r1);
  const dropout = vin < vnom + DROPOUT - 1e-9;
  const vout = dropout ? clamp(vin - DROPOUT, 0, vnom) : vnom;
  const headroom = vin - vout;
  const pdiss = Math.max(0, vin - vout) * il;
  const eff = il > 0.005 ? (vout / vin) * 100 : null;
  const tjBare = T_AMB + THETA_BARE * pdiss;
  const tjSink = T_AMB + THETA_SINK * pdiss;
  const tj = heatsink ? tjSink : tjBare;
  const theta = heatsink ? THETA_SINK : THETA_BARE;
  const thermalHot = tj > T_MAX;

  const effText = eff === null ? '—' : `${fmt(eff, 1)} %`;
  const partName = kind === 'fixed' ? String(part) : 'LM317';

  /* --------------------------- plot data (Vout vs Vin) --------------------------- */
  const yTop = Math.max(vnom * 1.12, 12);
  const curvePts: [number, number][] = [];
  for (let i = 0; i <= 160; i++) {
    const x = (VIN_MAX * i) / 160;
    curvePts.push([x, Math.min(vnom, Math.max(0, x - DROPOUT))]);
  }

  /* --------------------------- copy --------------------------- */
  const title = l('线性稳压器实验台', 'Linear Regulator Bench', 'リニアレギュレータ実験台', '선형 레귤레이터 벤치');
  const tabOptions: { value: RegKind; label: string }[] = [
    { value: 'fixed', label: l('78xx 固定', '78xx fixed', '78xx 固定', '78xx 고정') },
    { value: 'lm317', label: l('LM317 可调', 'LM317 adjustable', 'LM317 可変', 'LM317 가변') },
  ];

  const formulaMain = kind === 'fixed' ? `Vout(nom) = ${part} V` : 'Vout = 1.25 × (1 + R2 / R1)';
  const formulaSubs: string[] = [
    ...(kind === 'lm317' ? [`Vout = 1.25 × (1 + ${fmt(r2, 0)} / ${fmt(r1, 0)}) = ${fmt(vnom, 2)} V`] : []),
    `Pdiss = (Vin − Vout) · IL = (${fmt(vin, 2)} − ${fmt(vout, 2)}) × ${fmt(il, 2)} = ${fmt(pdiss, 2)} W`,
    `η = Vout·IL / (Vin·IL) = Vout / Vin = ${effText}`,
    `稳压条件：Vin ≥ Vout + 2.5 V = ${fmt(vnom + DROPOUT, 2)} V`,
    ...(dropout ? [`压差不足：Vout ≈ Vin − 2.5 V = ${fmt(vout, 2)} V`] : []),
  ];

  const chainSteps = [
    l('交流输入', 'AC input', '交流入力', 'AC 입력'),
    l('脉动直流', 'Pulsating DC', '脈流', '맥동 직류'),
    l('平滑直流（含纹波）', 'Smoothed DC (with ripple)', '平滑直流（リップル含む）', '평활 직류(리플 포함)'),
    l('稳定直流 Vout', 'Regulated DC Vout', '安定化直流 Vout', '안정 직류 Vout'),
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

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fbfaf6] shadow-card">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-[#fbfaf6] to-current-soft/50 px-4 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="eyebrow text-current-dark">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
            {l('交互实验 · 线性稳压器', 'Interactive Lab · Linear Regulator', 'インタラクティブ実験 · リニアレギュレータ', '인터랙티브 실험 · 선형 레귤레이터')}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{title}</h3>
        </div>
        {resetBtn}
      </div>

      {/* device tabs */}
      <div className="flex flex-wrap items-center gap-3 border-b border-ink/8 bg-white/40 px-4 py-3 sm:px-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
          {l('器件类型', 'Device', 'デバイス', '소자 유형')}
        </span>
        <Segmented options={tabOptions} value={kind} onChange={setKind} size="sm" />
        {kind === 'fixed' ? (
          <div className="flex items-center gap-1.5">
            {PARTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPart(p)}
                className={cn(
                  'rounded-lg border px-2.5 py-1 font-mono text-[11px] font-bold transition-all',
                  part === p
                    ? 'border-signal bg-signal text-white shadow-sm'
                    : 'border-ink/12 bg-white/70 text-ink/60 hover:border-ink/30 hover:text-ink',
                )}
              >
                {p}
              </button>
            ))}
          </div>
        ) : (
          <span className="ml-auto hidden rounded-full bg-current-soft px-2.5 py-1 font-mono text-[10px] font-semibold text-current-dark sm:inline">
            Vout = 1.25 × (1 + R2 / R1)
          </span>
        )}
      </div>

      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[290px_minmax(0,1fr)] lg:p-6">
        {/* ---------------- controls ---------------- */}
        <aside className="flex flex-col gap-4">
          <div className="rounded-2xl border border-ink/10 bg-white/60 p-4">
            <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
              {l('输入与负载', 'Input & load', '入力と負荷', '입력과 부하')}
            </div>
            <div className="space-y-4">
              <Slider
                label={l('输入电压 Vin', 'Input voltage Vin', '入力電圧 Vin', '입력 전압 Vin')}
                value={vin}
                min={VIN_MIN}
                max={VIN_MAX}
                step={0.5}
                unit="V"
                digits={1}
                onChange={setVin}
                color="signal"
              />
              <Slider
                label={l('负载电流 IL', 'Load current IL', '負荷電流 IL', '부하 전류 IL')}
                value={il}
                min={0}
                max={1.5}
                step={0.05}
                unit="A"
                digits={2}
                onChange={setIl}
                color="teal"
              />
            </div>
          </div>

          {kind === 'lm317' ? (
            <div className="rounded-2xl border border-ink/10 bg-white/60 p-4">
              <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                {l('反馈分压电阻', 'Feedback divider', '帰還分圧抵抗', '궤환 분압 저항')}
              </div>
              <div className="space-y-4">
                <Slider
                  label={l('设定电阻 R1', 'Set resistor R1', '設定抵抗 R1', '설정 저항 R1')}
                  value={r1}
                  min={120}
                  max={240}
                  step={5}
                  unit="Ω"
                  digits={0}
                  onChange={setR1}
                  color="signal"
                  hint={l('典型 240 Ω', 'typ. 240 Ω', '標準 240 Ω', '표준 240 Ω')}
                />
                <Slider
                  label={l('调整电阻 R2', 'Adjust resistor R2', '調整抵抗 R2', '조절 저항 R2')}
                  value={r2}
                  min={0}
                  max={5000}
                  step={50}
                  unit="Ω"
                  digits={0}
                  onChange={setR2}
                  color="teal"
                />
              </div>
              <p className="mt-3 text-[11.5px] leading-relaxed text-ink/55">
                {l(
                  'LM317 在 OUT 与 ADJ 之间维持 1.25 V 基准：Vout = 1.25 × (1 + R2 / R1)。R2 越大，输出越高。',
                  'The LM317 holds a 1.25 V reference between OUT and ADJ: Vout = 1.25 × (1 + R2 / R1). Larger R2 gives a higher output.',
                  'LM317 は OUT と ADJ の間に 1.25 V の基準電圧を保ちます：Vout = 1.25 × (1 + R2 / R1)。R2 が大きいほど出力は高くなります。',
                  'LM317은 OUT과 ADJ 사이에 1.25 V 기준 전압을 유지합니다: Vout = 1.25 × (1 + R2 / R1). R2가 클수록 출력이 높아집니다.',
                )}
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-ink/10 bg-white/60 p-4">
              <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                {l('固定输出型号', 'Fixed-output family', '固定出力ファミリ', '고정 출력 제품군')}
              </div>
              <p className="text-[12.5px] leading-relaxed text-ink/65">
                {l(
                  '78xx 内部集成了固定分压网络，输出电压由型号决定（7805 → 5 V、7809 → 9 V、7812 → 12 V），无需外接调整电阻。',
                  'The 78xx family integrates a fixed divider: the part number sets the output (7805 → 5 V, 7809 → 9 V, 7812 → 12 V). No external adjustment resistors are needed.',
                  '78xx は固定分圧回路を内蔵し、型番で出力電圧が決まります（7805 → 5 V、7809 → 9 V、7812 → 12 V）。外部の調整抵抗は不要です。',
                  '78xx는 고정 분압 회로를 내장하여 모델명이 출력 전압을 정합니다(7805 → 5 V, 7809 → 9 V, 7812 → 12 V). 외부 조절 저항은 필요 없습니다.',
                )}
              </p>
            </div>
          )}

          <div className="rounded-xl bg-ink px-3.5 py-3 text-paper-50">
            <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-paper-100/50">
              {l('设定输出', 'Target output', '設定出力', '설정 출력')}
            </div>
            <div className="mt-0.5 font-mono text-xl font-bold" style={{ color: '#7fd6d1' }}>
              {fmt(vnom, 2)} V
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10.5px] text-paper-100/65">
              <span>
                {l('需要 Vin ≥', 'needs Vin ≥', '必要 Vin ≥', '필요 Vin ≥')} {fmt(vnom + DROPOUT, 2)} V
              </span>
              {dropout ? (
                <span className="rounded-full bg-signal/25 px-1.5 py-0.5 font-semibold text-signal-light">
                  {l('当前 Vin 不足', 'Vin too low', 'Vin 不足', 'Vin 부족')}
                </span>
              ) : null}
            </div>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-paper-100/70 p-4">
            <div className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
              {l('实验建议', 'Try this', '実験のヒント', '실험 팁')}
            </div>
            <p className="text-[13px] leading-relaxed text-ink/70">
              {l(
                '先把 Vin 拉低到「所需最小 Vin」以下，观察输出怎样跟着跌落；再把 IL 调大，观察功耗、效率与结温的变化，并切换散热片对比。',
                'First lower Vin below the minimum and watch the output fall out of regulation. Then raise IL and watch power, efficiency and junction temperature — compare with and without the heatsink.',
                'まず Vin を「必要最小 Vin」より下げて、出力が定電圧を失う様子を見ましょう。次に IL を上げて消費電力・効率・接合温度の変化を観察し、ヒートシンクの有無で比較します。',
                '먼저 Vin을 최소 필요 전압 아래로 낮추어 출력이 정전압을 잃는 모습을 보세요. 그다음 IL을 올려 전력 손실, 효율, 접합 온도 변화를 관찰하고 방열판 유무를 비교해 보세요.',
              )}
            </p>
          </div>
        </aside>

        {/* ---------------- stage ---------------- */}
        <main className="flex min-w-0 flex-col gap-4">
          {/* block diagram */}
          <div className="rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                  {l('系统框图', 'System block diagram', 'システムブロック図', '시스템 블록도')}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink/80">
                  {l('从交流输入到稳定直流输出', 'From AC mains to a regulated DC output', '交流入力から安定化直流出力まで', 'AC 입력에서 안정화 직류 출력까지')}
                </div>
              </div>
              <span className="rounded-full bg-signal-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-signal-dark">
                {partName} · {l('稳压器高亮', 'regulator highlighted', 'レギュレータを強調', '레귤레이터 강조')}
              </span>
            </div>
            <BlockDiagram kind={kind} part={part} vin={vin} vout={vout} il={il} hot={thermalHot} dropout={dropout} l={l} />
            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5 border-t border-ink/8 pt-3 text-[11px] font-semibold text-ink/60">
              {chainSteps.map((step, i) => (
                <span key={step} className="inline-flex items-center gap-1.5">
                  <span
                    className={cn(
                      'rounded-full border px-2.5 py-0.5',
                      i === chainSteps.length - 1
                        ? 'border-current/25 bg-current-soft text-current-dark'
                        : 'border-ink/10 bg-white/70',
                    )}
                  >
                    {step}
                  </span>
                  {i < chainSteps.length - 1 ? <span className="text-ink/30">→</span> : null}
                </span>
              ))}
            </div>
          </div>

          {/* status pills */}
          <div className="flex flex-wrap items-center gap-2">
            {!dropout && !thermalHot ? (
              <StatusPill tone="good">
                <CheckCircle2 size={13} />
                {l('正常稳压', 'Regulating normally', '正常に定電圧動作', '정상 정전압 동작')}
              </StatusPill>
            ) : null}
            {dropout ? (
              <StatusPill tone="warn">
                <AlertTriangle size={13} />
                {l('压差不足，失去稳压', 'Dropout: regulation lost', 'ドロップアウト：定電圧不可', '드롭아웃: 정전압 불가')}
              </StatusPill>
            ) : null}
            {thermalHot ? (
              <StatusPill tone="bad">
                <Flame size={13} />
                {l('功耗过大需散热', 'Excessive power — heatsink needed', '消費電力過大・放熱が必要', '전력 손실 과대: 방열 필요')}
              </StatusPill>
            ) : null}
            {dropout ? (
              <span className="font-mono text-[11px] text-ink/50">
                Vout ≈ Vin − 2.5 V = {fmt(vout, 2)} V
              </span>
            ) : null}
          </div>

          {/* readouts */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            <Readout
              label={l('输出电压 Vout', 'Output voltage Vout', '出力電圧 Vout', '출력 전압 Vout')}
              value={fmt(vout, 2)}
              unit="V"
              tone={dropout ? 'warn' : 'teal'}
              hint={
                dropout
                  ? l(`设定 ${fmt(vnom, 2)} V · 已跌落`, `target ${fmt(vnom, 2)} V · dropped`, `設定 ${fmt(vnom, 2)} V · 低下中`, `설정 ${fmt(vnom, 2)} V · 하강`)
                  : l(`设定值 ${fmt(vnom, 2)} V`, `target ${fmt(vnom, 2)} V`, `設定値 ${fmt(vnom, 2)} V`, `설정값 ${fmt(vnom, 2)} V`)
              }
            />
            <Readout
              label={l('压差余量 Vin − Vout', 'Headroom Vin − Vout', 'ドロップアウト余裕 Vin − Vout', '드롭아웃 여유 Vin − Vout')}
              value={fmt(headroom, 2)}
              unit="V"
              tone={headroom >= DROPOUT - 1e-6 ? 'good' : 'warn'}
              hint={l('需要 ≥ 2.5 V', 'needs ≥ 2.5 V', '2.5 V 以上が必要', '2.5 V 이상 필요')}
            />
            <Readout
              label={l('功耗 Pdiss', 'Power dissipation Pdiss', '消費電力 Pdiss', '전력 손실 Pdiss')}
              value={fmt(pdiss, 2)}
              unit="W"
              tone={thermalHot ? 'signal' : 'ink'}
              hint="(Vin − Vout) · IL"
            />
            <Readout
              label={l('效率 η', 'Efficiency η', '効率 η', '효율 η')}
              value={eff === null ? '—' : fmt(eff, 1)}
              unit={eff === null ? undefined : '%'}
              tone={eff === null ? 'ink' : eff > 60 ? 'teal' : 'ink'}
              hint={eff === null ? l('IL = 0：无功率输出', 'IL = 0: no output power', 'IL = 0：出力電力なし', 'IL = 0: 출력 전력 없음') : 'Vout·IL / (Vin·IL) = Vout / Vin'}
            />
            <Readout
              className="col-span-2 sm:col-span-1"
              label={l('结温估算 Tj', 'Estimated junction Tj', '接合温度の推定 Tj', '접합 온도 추정 Tj')}
              value={fmt(tj, 0)}
              unit="°C"
              tone={thermalHot ? 'signal' : tj > 100 ? 'warn' : 'good'}
              hint={
                heatsink
                  ? l('加装散热片 θJA ≈ 5 °C/W', 'with heatsink θJA ≈ 5 °C/W', '放熱あり θJA ≈ 5 °C/W', '방열판 장착 θJA ≈ 5 °C/W')
                  : l('无散热片 θJA ≈ 50 °C/W', 'bare package θJA ≈ 50 °C/W', '放熱なし θJA ≈ 50 °C/W', '방열판 없음 θJA ≈ 50 °C/W')
              }
            />
          </div>

          {/* plot + thermal */}
          <div className="grid gap-4 xl:grid-cols-2">
            <div className="rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                    {l('输出能力曲线', 'Output capability', '出力特性カーブ', '출력 능력 곡선')}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-ink/80">
                    {l('可获得的 Vout 随 Vin 的变化', 'Available Vout versus Vin', 'Vin に対する得られる Vout', 'Vin에 따른 가용 Vout')}
                  </div>
                </div>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold',
                    dropout ? 'bg-[#fdf1d7] text-[#98600b]' : 'bg-current-soft text-current-dark',
                  )}
                >
                  {dropout ? l('压差不足区', 'Dropout region', 'ドロップアウト領域', '드롭아웃 영역') : l('正常稳压区', 'Regulation region', '定電圧領域', '정전압 영역')}
                </span>
              </div>
              <Plot
                width={460}
                height={300}
                xDomain={[0, VIN_MAX]}
                xTicks={[0, 5, 10, 15, 20, 25, 30]}
                yDomain={[0, yTop]}
                series={[{ points: curvePts, color: TEAL, width: 2.8 }]}
                markers={[{ x: vin, y: vout, color: dropout ? SIGNAL : TEAL, r: 5.2, ring: true }]}
                hLines={[{ value: vnom, color: '#48677d', label: `Vout(set) = ${fmt(vnom, 2)} V`, dashed: true }]}
                vLines={[{ value: vnom + DROPOUT, color: SIGNAL, label: `Vin(min) = ${fmt(vnom + DROPOUT, 2)} V` }]}
                xLabel={l('输入电压 Vin (V)', 'Input voltage Vin (V)', '入力電圧 Vin (V)', '입력 전압 Vin (V)')}
                yLabel={l('可获得的 Vout (V)', 'Available Vout (V)', '得られる Vout (V)', '가용 Vout (V)')}
              />
              <p className="mt-2 text-[12px] leading-relaxed text-ink/55">
                {l(
                  '左侧斜坡是压差不足区：Vout ≈ Vin − 2.5 V，随输入一起跌落；右侧平台是正常稳压区。圆点为当前工作点，橙色竖线为所需最小输入电压。',
                  'The left ramp is the dropout region (Vout ≈ Vin − 2.5 V), where the output follows the input down. The plateau is normal regulation. The dot is the current operating point; the orange line marks the minimum input voltage.',
                  '左側の斜面がドロップアウト領域（Vout ≈ Vin − 2.5 V）で、出力は入力とともに下がります。右側の平坦部が定電圧領域です。点が現在の動作点、オレンジの縦線が必要最小入力電圧を示します。',
                  '왼쪽 경사면은 드롭아웃 영역(Vout ≈ Vin − 2.5 V)으로 출력이 입력을 따라 내려갑니다. 오른쪽 평탄부는 정상 정전압 영역입니다. 점은 현재 동작점, 주황색 세로선은 최소 입력 전압을 나타냅니다.',
                )}
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                    {l('结温与散热', 'Junction temperature & cooling', '接合温度と放熱', '접합 온도와 방열')}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-ink/80">
                    {l('温升 ΔT = Pdiss × θJA（估算）', 'Rise ΔT = Pdiss × θJA (estimate)', '温度上昇 ΔT = Pdiss × θJA（推定）', '온도 상승 ΔT = Pdiss × θJA (추정)')}
                  </div>
                </div>
                <StatusPill tone={thermalHot ? 'bad' : 'good'}>
                  {thermalHot ? <Flame size={12} /> : <CheckCircle2 size={12} />}
                  {thermalHot
                    ? l('结温超限：需要散热', 'Over limit: cool it down', '上限超過：放熱が必要', '한계 초과: 방열 필요')
                    : l('结温在安全范围内', 'Within safe limit', '安全範囲内', '안전 범위 내')}
                </StatusPill>
              </div>
              <Toggle
                label={l('加装散热片（θJA ≈ 5 °C/W）', 'Fit a heatsink (θJA ≈ 5 °C/W)', 'ヒートシンクを付ける（θJA ≈ 5 °C/W）', '방열판 장착 (θJA ≈ 5 °C/W)')}
                checked={heatsink}
                onChange={setHeatsink}
                tone="signal"
                onLabel={l('已装', 'ON', '装着', '장착')}
                offLabel={l('未装', 'OFF', 'なし', '미장착')}
              />
              <ThermalBar
                label={l('无散热片', 'No heatsink', 'ヒートシンクなし', '방열판 없음')}
                sub="θJA ≈ 50 °C/W"
                tj={tjBare}
                active={!heatsink}
              />
              <ThermalBar
                label={l('加装散热片', 'With heatsink', 'ヒートシンクあり', '방열판 장착')}
                sub="θJA ≈ 5 °C/W"
                tj={tjSink}
                active={heatsink}
              />
              <p className="mt-auto text-[12px] leading-relaxed text-ink/55">
                {l(
                  `环境温度按 25 °C、最高结温按 125 °C 估算：当前 ${heatsink ? '加装散热片' : '无散热片'}（θJA ≈ ${theta} °C/W），Pdiss = ${fmt(pdiss, 2)} W → Tj ≈ ${fmt(tj, 0)} °C。实际值取决于封装、铜箔面积与通风条件。`,
                  `Assuming 25 °C ambient and a 125 °C limit: currently ${heatsink ? 'with heatsink' : 'bare package'} (θJA ≈ ${theta} °C/W), Pdiss = ${fmt(pdiss, 2)} W → Tj ≈ ${fmt(tj, 0)} °C. Real values depend on package, copper area and airflow.`,
                  `周囲温度 25 °C、最高接合温度 125 °C として推定：現在は${heatsink ? 'ヒートシンクあり' : 'ヒートシンクなし'}（θJA ≈ ${theta} °C/W）、Pdiss = ${fmt(pdiss, 2)} W → Tj ≈ ${fmt(tj, 0)} °C。実際の値はパッケージ・銅箔面積・風通しに依存します。`,
                  `주위 온도 25 °C, 최고 접합 온도 125 °C 기준 추정: 현재 ${heatsink ? '방열판 장착' : '방열판 없음'}(θJA ≈ ${theta} °C/W), Pdiss = ${fmt(pdiss, 2)} W → Tj ≈ ${fmt(tj, 0)} °C. 실제 값은 패키지, 구리 면적, 통풍 조건에 따라 다릅니다.`,
                )}
              </p>
            </div>
          </div>

          {/* formula */}
          <div className="overflow-hidden rounded-2xl bg-[#0b1824] text-paper-100 shadow-[0_14px_30px_-20px_rgba(12,26,38,0.7)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper-100/50">
                {l('核心公式', 'Key formulas', '基本式', '핵심 공식')}
              </span>
              <span className="ml-auto rounded-full bg-signal/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-signal-light">
                {partName}
              </span>
            </div>
            <div className="space-y-2 px-4 py-3.5 sm:px-5">
              <div className="overflow-x-auto whitespace-nowrap font-mono text-[15px] font-semibold tracking-tight text-paper-50 sm:text-base">
                {formulaMain}
              </div>
              {formulaSubs.map((line, i) => (
                <div
                  key={i}
                  className={cn(
                    'overflow-x-auto whitespace-nowrap font-mono text-[12px] sm:text-[13px]',
                    i === formulaSubs.length - 1 && dropout ? 'font-semibold text-signal-light' : 'text-[#7fd6d1]',
                  )}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>

          {/* insight */}
          <div className="flex gap-3 rounded-2xl border border-current/20 bg-current-soft/70 p-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-current/12 text-current-dark">
              <Lightbulb size={17} />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-bold text-current-dark">
                {l('洞察：线性稳压的代价是压差与发热', 'Insight: the price of linear regulation is headroom and heat', 'ポイント：リニア定電圧の代償はドロップアウトと発熱', '핵심: 선형 정전압의 대가는 드롭아웃과 발열')}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-ink/75">
                {l(
                  '线性稳压器像一个「智能可变电阻」：调整管始终串联在输入与输出之间，把多余的电压 (Vin − Vout) 以热量形式耗散掉。因此压差至少要有 2.5 V 才能稳住输出；而负载电流越大、压差越大，发热 (Vin − Vout)·IL 就越严重，超过封装散热能力时必须加散热片或降低输入电压。',
                  'A linear regulator behaves like a smart variable resistor: its pass transistor sits in series between input and output and burns the excess voltage (Vin − Vout) as heat. That is why you need at least 2.5 V of headroom to stay in regulation — and the larger the load current and voltage drop, the worse the heating (Vin − Vout)·IL becomes. Add a heatsink or lower Vin when it exceeds what the package can dissipate.',
                  'リニアレギュレータは「賢い可変抵抗」のようなものです。調整トランジスタが入力と出力の間に直列に入り、余分な電圧 (Vin − Vout) を熱として捨てます。だから定電圧を保つには 2.5 V 以上のドロップアウト余裕が必要で、負荷電流と電圧差が大きいほど発熱 (Vin − Vout)·IL が増え、パッケージの放熱能力を超えたらヒートシンクを付けるか Vin を下げる必要があります。',
                  '선형 레귤레이터는 ‘똑똑한 가변 저항’과 같습니다. 조정 트랜지스터가 입력과 출력 사이에 직렬로 놓여 남는 전압 (Vin − Vout)을 열로 소비합니다. 그래서 정전압을 유지하려면 최소 2.5 V의 드롭아웃 여유가 필요하고, 부하 전류와 전압차가 클수록 발열 (Vin − Vout)·IL이 심해져 패키지의 방열 한계를 넘으면 방열판을 달거나 Vin을 낮춰야 합니다.',
                )}
              </p>
            </div>
          </div>

          {/* reference: pinout + capacitors */}
          <div className="grid gap-4 xl:grid-cols-2">
            {/* pinout */}
            <div className="rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
              <div className="mb-3">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                  {l('器件参考 · 引脚', 'Reference · Pinout', 'デバイス参考 · ピン配置', '소자 참고 · 핀 배열')}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink/80">
                  {l('TO-220 正面视图（标记面朝自己、引脚朝下）', 'TO-220 front view (marked face toward you, leads down)', 'TO-220 正面図（マーク面を手前、ピンを下に）', 'TO-220 정면도(표시면을 앞, 핀을 아래로)')}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className={cn('rounded-xl border p-2.5 text-center', kind === 'fixed' ? 'border-signal/45 bg-signal-soft/40' : 'border-ink/10 bg-white/45')}>
                  <To220Diagram name="78xx" pins={['IN', 'GND', 'OUT']} active={kind === 'fixed'} />
                  <div className="mt-1.5 font-mono text-[11px] font-bold text-ink/80">78xx · ① IN ② GND ③ OUT</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-ink/50">IN → GND → OUT</div>
                </div>
                <div className={cn('rounded-xl border p-2.5 text-center', kind === 'lm317' ? 'border-signal/45 bg-signal-soft/40' : 'border-ink/10 bg-white/45')}>
                  <To220Diagram name="LM317" pins={['ADJ', 'OUT', 'IN']} active={kind === 'lm317'} />
                  <div className="mt-1.5 font-mono text-[11px] font-bold text-ink/80">LM317 · ① ADJ ② OUT ③ IN</div>
                  <div className="mt-0.5 text-[11px] leading-snug text-ink/50">ADJ → OUT → IN</div>
                </div>
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-ink/60">
                {l(
                  '78xx 的三个引脚依次是 IN、GND、OUT，GND 直接接地；LM317 依次是 ADJ、OUT、IN，引脚排列完全不同，不能直接互换。不同封装与厂商可能略有差异，实际接线请以数据手册为准。',
                  'The 78xx pins are IN, GND, OUT from left to right with GND tied to ground; the LM317 is ADJ, OUT, IN — a completely different order, so the two are not drop-in replacements. Packages and vendors vary slightly, so always check the datasheet.',
                  '78xx のピンは左から IN、GND、OUT で、GND は直接グランドへ。LM317 は ADJ、OUT、IN と並びが全く異なり、そのまま差し替えることはできません。パッケージやメーカーで多少異なる場合があるため、実際の配線はデータシートで確認してください。',
                  '78xx의 핀은 왼쪽부터 IN, GND, OUT이며 GND를 접지에 직접 연결합니다. LM317은 ADJ, OUT, IN으로 배열이 완전히 달라 그대로 바꿔 끼울 수 없습니다. 패키지와 제조사에 따라 조금씩 다를 수 있으므로 실제 결선은 데이터시트를 확인하세요.',
                )}
              </p>
            </div>

            {/* capacitors + typical hookup */}
            <div className="rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
              <div className="mb-3">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                  {l('典型接法 · 电容', 'Typical hookup · Capacitors', '標準接続 · コンデンサ', '표준 결선 · 커패시터')}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink/80">
                  {l('输入端 0.33 µF 与输出端 0.1 µF', '0.33 µF at the input and 0.1 µF at the output', '入力側 0.33 µF と出力側 0.1 µF', '입력 측 0.33 µF와 출력 측 0.1 µF')}
                </div>
              </div>
              <WiringDiagram kind={kind} part={part} r1={r1} r2={r2} l={l} />
              <ul className="mt-3 space-y-2 text-[12px] leading-relaxed text-ink/65">
                <li className="flex gap-2">
                  <span className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                  <span>
                    {l(
                      '输入端 C1 = 0.33 µF：紧靠 IN 引脚，抵消输入长线的电感，防止高频自激。',
                      'Input capacitor C1 = 0.33 µF: place it right at the IN pin to cancel input-lead inductance and prevent high-frequency oscillation.',
                      '入力側 C1 = 0.33 µF：IN ピンのすぐ近くに置き、入力配線のインダクタンスを打ち消して高周波発振を防ぎます。',
                      '입력 측 C1 = 0.33 µF: IN 핀 바로 옆에 두어 입력 배선의 인덕턴스를 상쇄하고 고주파 발진을 방지합니다.',
                    )}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                  <span>
                    {l(
                      '输出端 C2 = 0.1 µF：紧靠 OUT 引脚，改善负载瞬态响应并防止振荡。',
                      'Output capacitor C2 = 0.1 µF: keep it right at the OUT pin to improve load-transient response and prevent oscillation.',
                      '出力側 C2 = 0.1 µF：OUT ピンのすぐ近くに置き、負荷の過渡応答を改善し発振を防ぎます。',
                      '출력 측 C2 = 0.1 µF: OUT 핀 바로 옆에 두어 부하 과도 응답을 개선하고 발진을 방지합니다.',
                    )}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-ink/30" />
                  <span>
                    {l(
                      'LM317：R1 跨接在 OUT 与 ADJ 之间（典型 240 Ω），R2 由 ADJ 接地；R2 越大，输出电压越高。',
                      'LM317: R1 goes between OUT and ADJ (typically 240 Ω), R2 from ADJ to ground; a larger R2 raises the output voltage.',
                      'LM317：R1 を OUT と ADJ の間に（標準 240 Ω）、R2 を ADJ からグランドへ接続します。R2 が大きいほど出力電圧は高くなります。',
                      'LM317: R1을 OUT과 ADJ 사이에(표준 240 Ω), R2를 ADJ에서 접지로 연결합니다. R2가 클수록 출력 전압이 높아집니다.',
                    )}
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-ink/30" />
                  <span>
                    {l(
                      '78xx：GND 引脚直接接地；无论固定还是可调，都要保证 Vin 至少比 Vout 高 2.5 V。',
                      '78xx: tie the GND pin straight to ground. Whether fixed or adjustable, keep Vin at least 2.5 V above Vout.',
                      '78xx：GND ピンを直接グランドへ。固定・可変を問わず、Vin は Vout より最低 2.5 V 高く保ちます。',
                      '78xx: GND 핀을 접지에 직접 연결합니다. 고정이든 가변이든 Vin을 Vout보다 최소 2.5 V 높게 유지하세요.',
                    )}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default RegulatorLab;

