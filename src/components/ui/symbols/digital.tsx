import type { ComponentType, ReactNode } from 'react';

/* ------------------------------------------------------------------ */
/*  Digital electronics symbols — gates, latches, flip-flops, blocks   */
/*  ViewBox 0 0 160 120 · stroke currentColor · accent #ee5b2b        */
/* ------------------------------------------------------------------ */

const ACCENT = '#ee5b2b';

export interface SymbolInnerProps {
  /** Reserved for per-symbol styling hooks; inner renderers need no props. */
  className?: string;
}

export interface DigitalSymbolProps {
  name: string;
  className?: string;
  title?: string;
}

/* ----------------------------- helpers ----------------------------- */

interface LabelProps {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  fill?: string;
  opacity?: number;
  spacing?: number;
}

function T({
  x,
  y,
  children,
  size = 11.5,
  anchor = 'middle',
  weight = 600,
  fill = 'currentColor',
  opacity,
  spacing,
}: LabelProps) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      textAnchor={anchor}
      fill={fill}
      stroke="none"
      opacity={opacity}
      letterSpacing={spacing !== undefined ? `${spacing}px` : undefined}
    >
      {children}
    </text>
  );
}

/** Inversion bubble (outlined, inherits currentColor stroke). */
function Bubble({ cx, cy, r = 6.5 }: { cx: number; cy: number; r?: number }) {
  return <circle cx={cx} cy={cy} r={r} strokeWidth={2.4} />;
}

/** Filled junction dot inside a schematic. */
function Junction({ x, y, r = 2.8 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill="currentColor" stroke="none" />;
}

/** Filled accent dot marking an output terminal. */
function Terminal({ x, y, r = 2.9 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={ACCENT} stroke="none" />;
}

/** Edge-trigger dynamic indicator drawn inside a block at a clock pin. */
function ClockWedge({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y - 6.5} L${x + 10.5} ${y} L${x} ${y + 6.5}`} strokeWidth={2.4} />;
}

/* --------------------------- logic gates --------------------------- */
/* Common frame: inputs at x=14 (rows 42 / 78), output wire to x=146.  */

function AndGate() {
  return (
    <>
      <path d="M48 28 H82 A32 32 0 0 1 82 92 H48 Z" />
      <line x1={14} y1={42} x2={48} y2={42} />
      <line x1={14} y1={78} x2={48} y2={78} />
      <line x1={114} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      <T x={23} y={35}>A</T>
      <T x={23} y={71}>B</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function OrGate() {
  return (
    <>
      <path d="M42 26 C86 26 114 38 126 60 C114 82 86 94 42 94 Q66 60 42 26 Z" />
      <line x1={14} y1={42} x2={50.6} y2={42} />
      <line x1={14} y1={78} x2={50.6} y2={78} />
      <line x1={126} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      <T x={23} y={35}>A</T>
      <T x={23} y={71}>B</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function NotGate() {
  return (
    <>
      <path d="M46 28 L106 60 L46 92 Z" />
      <Bubble cx={112.5} cy={60} />
      <line x1={14} y1={60} x2={46} y2={60} />
      <line x1={119} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      <T x={28} y={52}>A</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function NandGate() {
  return (
    <>
      <path d="M44 28 H76 A32 32 0 0 1 76 92 H44 Z" />
      <Bubble cx={114.5} cy={60} />
      <line x1={14} y1={42} x2={44} y2={42} />
      <line x1={14} y1={78} x2={44} y2={78} />
      <line x1={121} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      <T x={22} y={35}>A</T>
      <T x={22} y={71}>B</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function NorGate() {
  return (
    <>
      <path d="M38 26 C81 26 106 38 118 60 C106 82 81 94 38 94 Q60 60 38 26 Z" />
      <Bubble cx={124.5} cy={60} />
      <line x1={14} y1={42} x2={45.9} y2={42} />
      <line x1={14} y1={78} x2={45.9} y2={78} />
      <line x1={131} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      <T x={22} y={35}>A</T>
      <T x={22} y={71}>B</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function XorGate() {
  return (
    <>
      <path d="M42 26 C86 26 114 38 126 60 C114 82 86 94 42 94 Q66 60 42 26 Z" />
      <path d="M34 26 Q56 60 34 94" />
      <line x1={14} y1={42} x2={50.6} y2={42} />
      <line x1={14} y1={78} x2={50.6} y2={78} />
      <line x1={126} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      <T x={23} y={35}>A</T>
      <T x={23} y={71}>B</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function XnorGate() {
  return (
    <>
      <path d="M38 26 C81 26 106 38 118 60 C106 82 81 94 38 94 Q60 60 38 26 Z" />
      <path d="M29 26 Q51 60 29 94" />
      <Bubble cx={124.5} cy={60} />
      <line x1={14} y1={42} x2={45.9} y2={42} />
      <line x1={14} y1={78} x2={45.9} y2={78} />
      <line x1={131} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      <T x={22} y={35}>A</T>
      <T x={22} y={71}>B</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function TriState() {
  return (
    <>
      <path d="M42 26 L108 60 L42 94 Z" />
      <line x1={14} y1={60} x2={42} y2={60} />
      <line x1={108} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      {/* enable entering the lower edge */}
      <line x1={76} y1={108} x2={76} y2={76.5} />
      {/* high-impedance (third-state) marker hanging under the output */}
      <g stroke={ACCENT} strokeWidth={2.4}>
        <line x1={127} y1={60} x2={127} y2={66} />
        <path d="M119 66 H135 L127 77 Z" />
      </g>
      <T x={28} y={52}>A</T>
      <T x={84} y={104} anchor="start" size={10.5}>
        EN
      </T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function OdGate() {
  return (
    <>
      <path d="M44 28 H76 A32 32 0 0 1 76 92 H44 Z" />
      <Bubble cx={114.5} cy={60} />
      <line x1={14} y1={42} x2={44} y2={42} />
      <line x1={14} y1={78} x2={44} y2={78} />
      <line x1={121} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      {/* open-drain: diamond over a bar, hanging from the output */}
      <g stroke={ACCENT} strokeWidth={2.4}>
        <line x1={131} y1={60} x2={131} y2={65} />
        <path d="M131 65 L138 71.5 L131 78 L124 71.5 Z" />
        <line x1={123} y1={83.5} x2={139} y2={83.5} />
      </g>
      <T x={22} y={35}>A</T>
      <T x={22} y={71}>B</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function TransmissionGate() {
  return (
    <>
      {/* bow-tie: two opposing triangles meeting at the centre */}
      <path d="M34 34 L80 60 L34 86 Z" />
      <path d="M126 34 L80 60 L126 86 Z" />
      <line x1={14} y1={60} x2={34} y2={60} />
      <line x1={126} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      {/* C' (PMOS, active-low) control on top with bubble */}
      <line x1={80} y1={14} x2={80} y2={40.5} />
      <Bubble cx={80} cy={47} />
      {/* C (NMOS, active-high) control below */}
      <line x1={80} y1={60} x2={80} y2={106} />
      <T x={88} y={26} anchor="start">
        C'
      </T>
      <T x={88} y={102} anchor="start">
        C
      </T>
      <T x={24} y={52}>A</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

function SchmittTrigger() {
  return (
    <>
      <path d="M42 28 L104 60 L42 92 Z" />
      <line x1={14} y1={60} x2={42} y2={60} />
      <line x1={104} y1={60} x2={146} y2={60} />
      <Terminal x={146} y={60} />
      {/* hysteresis loop: lower level with left arrow, step, upper level with right arrow */}
      <g strokeWidth={2.4}>
        <path d="M55 69 H67 V54 H79" />
        <path d="M55 69 L60.5 65.2 M55 69 L60.5 72.8" />
        <path d="M79 54 L73.5 50.2 M79 54 L73.5 57.8" />
      </g>
      <T x={28} y={52}>A</T>
      <T x={137.5} y={52.5}>Y</T>
    </>
  );
}

/* ---------------------- latches & flip-flops ----------------------- */

function SrLatch() {
  return (
    <>
      {/* G1 — top NOR, pointing right; output Q */}
      <path d="M48 22 C68 22 84 28 92 38 C84 48 68 54 48 54 Q66 38 48 22 Z" />
      <Bubble cx={97.5} cy={38} r={5.5} />
      <line x1={14} y1={30} x2={54.8} y2={30} />
      <line x1={103} y1={38} x2={140} y2={38} />
      <Terminal x={140} y={38} r={2.6} />
      {/* G2 — bottom NOR, pointing left; output Q' */}
      <path d="M112 70 C92 70 76 76 68 86 C76 96 92 102 112 102 Q94 86 112 70 Z" />
      <Bubble cx={62.5} cy={86} r={5.5} />
      <line x1={146} y1={94} x2={105.2} y2={94} />
      <line x1={57} y1={86} x2={20} y2={86} />
      <Terminal x={20} y={86} r={2.6} />
      {/* cross-coupled feedback: Q -> G2 upper input, Q' -> G1 lower input */}
      <path d="M124 38 V78 H105.2" />
      <Junction x={124} y={38} />
      <path d="M34 86 V46 H54.8" />
      <Junction x={34} y={86} />
      <T x={22} y={23}>
        S
      </T>
      <T x={138} y={87}>
        R
      </T>
      <T x={133} y={31}>
        Q
      </T>
      <T x={27} y={79}>
        Q'
      </T>
    </>
  );
}

function DLatch() {
  return (
    <>
      <rect x={46} y={22} width={68} height={76} rx={6} />
      <line x1={18} y1={42} x2={46} y2={42} />
      <line x1={18} y1={78} x2={46} y2={78} />
      <T x={32} y={35}>
        D
      </T>
      <T x={32} y={71}>
        EN
      </T>
      <line x1={114} y1={42} x2={142} y2={42} />
      <Terminal x={142} y={42} r={2.7} />
      <T x={130.5} y={35}>
        Q
      </T>
      <Bubble cx={119.2} cy={78} r={5.2} />
      <line x1={124.4} y1={78} x2={142} y2={78} />
      <Terminal x={142} y={78} r={2.7} />
      <T x={129.5} y={71}>
        Q'
      </T>
      <T x={80} y={61} size={22} weight={700}>
        D
      </T>
      <T x={80} y={77} size={8.5} spacing={1.6} opacity={0.55}>
        LATCH
      </T>
    </>
  );
}

function JkFlipFlop() {
  return (
    <>
      <rect x={50} y={20} width={64} height={80} rx={6} />
      <line x1={20} y1={34} x2={50} y2={34} />
      <T x={33} y={27}>
        J
      </T>
      {/* negative-edge clock C */}
      <line x1={20} y1={60} x2={39.6} y2={60} />
      <Bubble cx={44.8} cy={60} r={5.2} />
      <T x={31} y={53}>
        C
      </T>
      <ClockWedge x={50} y={60} />
      <line x1={20} y1={86} x2={50} y2={86} />
      <T x={33} y={79}>
        K
      </T>
      <line x1={114} y1={40} x2={142} y2={40} />
      <Terminal x={142} y={40} r={2.7} />
      <T x={130} y={33}>
        Q
      </T>
      <Bubble cx={119.2} cy={80} r={5.2} />
      <line x1={124.4} y1={80} x2={142} y2={80} />
      <Terminal x={142} y={80} r={2.7} />
      <T x={129.5} y={73}>
        Q'
      </T>
      <T x={84} y={61} size={17} weight={700}>
        JK
      </T>
      <T x={84} y={76} size={8.5} spacing={1.6} opacity={0.55}>
        FF
      </T>
    </>
  );
}

function DFlipFlop() {
  return (
    <>
      <rect x={50} y={20} width={64} height={80} rx={6} />
      <line x1={20} y1={34} x2={50} y2={34} />
      <T x={33} y={27}>
        D
      </T>
      {/* positive-edge clock C */}
      <line x1={20} y1={60} x2={50} y2={60} />
      <ClockWedge x={50} y={60} />
      <T x={31} y={53}>
        C
      </T>
      <line x1={114} y1={40} x2={142} y2={40} />
      <Terminal x={142} y={40} r={2.7} />
      <T x={130} y={33}>
        Q
      </T>
      <Bubble cx={119.2} cy={80} r={5.2} />
      <line x1={124.4} y1={80} x2={142} y2={80} />
      <Terminal x={142} y={80} r={2.7} />
      <T x={129.5} y={73}>
        Q'
      </T>
      <T x={84} y={62} size={22} weight={700}>
        D
      </T>
      <T x={84} y={77} size={8.5} spacing={1.6} opacity={0.55}>
        FF
      </T>
    </>
  );
}

function TFlipFlop() {
  return (
    <>
      <rect x={50} y={20} width={64} height={80} rx={6} />
      <line x1={20} y1={34} x2={50} y2={34} />
      <T x={33} y={27}>
        T
      </T>
      {/* negative-edge clock C */}
      <line x1={20} y1={60} x2={39.6} y2={60} />
      <Bubble cx={44.8} cy={60} r={5.2} />
      <T x={31} y={53}>
        C
      </T>
      <ClockWedge x={50} y={60} />
      <line x1={114} y1={40} x2={142} y2={40} />
      <Terminal x={142} y={40} r={2.7} />
      <T x={130} y={33}>
        Q
      </T>
      <Bubble cx={119.2} cy={80} r={5.2} />
      <line x1={124.4} y1={80} x2={142} y2={80} />
      <Terminal x={142} y={80} r={2.7} />
      <T x={129.5} y={73}>
        Q'
      </T>
      <T x={84} y={62} size={22} weight={700}>
        T
      </T>
      <T x={84} y={77} size={8.5} spacing={1.6} opacity={0.55}>
        FF
      </T>
    </>
  );
}

/* ------------------------ combinational blocks --------------------- */

const DECODER_OUTS = [22, 32.9, 43.7, 54.6, 65.4, 76.3, 87.1, 98];

function Decoder() {
  return (
    <>
      <rect x={46} y={14} width={64} height={92} rx={6} />
      <line x1={20} y1={38} x2={46} y2={38} />
      <line x1={20} y1={60} x2={46} y2={60} />
      <line x1={20} y1={82} x2={46} y2={82} />
      <T x={32} y={31}>
        A2
      </T>
      <T x={32} y={53}>
        A1
      </T>
      <T x={32} y={75}>
        A0
      </T>
      <T x={78} y={55} size={15} weight={700} spacing={0.5}>
        3→8
      </T>
      <T x={78} y={73} size={8.5} spacing={1.8} opacity={0.55}>
        DEC
      </T>
      {DECODER_OUTS.map((y, i) => (
        <g key={i}>
          <line x1={110} y1={y} x2={128} y2={y} />
          <Terminal x={128} y={y} r={2.4} />
          <T x={133} y={y + 3.6} anchor="start" size={10.5}>
            {`Y${i}`}
          </T>
        </g>
      ))}
    </>
  );
}

const ENCODER_OUTS: [string, number][] = [
  ['A2', 36],
  ['A1', 60],
  ['A0', 84],
];

function Encoder() {
  return (
    <>
      <rect x={46} y={14} width={64} height={92} rx={6} />
      <T x={78} y={55} size={15} weight={700} spacing={0.5}>
        8→3
      </T>
      <T x={78} y={73} size={8.5} spacing={1.8} opacity={0.55}>
        ENC
      </T>
      {DECODER_OUTS.map((y, i) => (
        <g key={i}>
          <line x1={20} y1={y} x2={46} y2={y} />
          <T x={31} y={y - 3.4} size={10}>
            {`D${i}`}
          </T>
        </g>
      ))}
      {ENCODER_OUTS.map(([label, y]) => (
        <g key={label}>
          <line x1={110} y1={y} x2={134} y2={y} />
          <Terminal x={134} y={y} r={2.5} />
          <T x={139} y={y + 3.6} anchor="start">
            {label}
          </T>
        </g>
      ))}
    </>
  );
}

const MUX_INPUTS: [string, number][] = [
  ['D0', 30],
  ['D1', 47],
  ['D2', 64],
  ['D3', 81],
];

function Mux() {
  return (
    <>
      <rect x={46} y={20} width={66} height={74} rx={6} />
      <T x={79} y={54} size={14} weight={700} spacing={1}>
        MUX
      </T>
      <T x={79} y={70} size={10} spacing={0.5} opacity={0.65}>
        4:1
      </T>
      {MUX_INPUTS.map(([label, y]) => (
        <g key={label}>
          <line x1={20} y1={y} x2={46} y2={y} />
          <T x={32} y={y - 6.5} size={10.5}>
            {label}
          </T>
        </g>
      ))}
      <line x1={112} y1={57} x2={142} y2={57} />
      <Terminal x={142} y={57} r={2.8} />
      <T x={131} y={50}>
        Y
      </T>
      {/* select inputs entering from below */}
      <line x1={66} y1={94} x2={66} y2={110} />
      <line x1={90} y1={94} x2={90} y2={110} />
      <T x={72} y={107} anchor="start" size={10.5}>
        S1
      </T>
      <T x={96} y={107} anchor="start" size={10.5}>
        S0
      </T>
    </>
  );
}

function Adder() {
  return (
    <>
      <rect x={44} y={22} width={68} height={76} rx={6} />
      <line x1={18} y1={40} x2={44} y2={40} />
      <line x1={18} y1={60} x2={44} y2={60} />
      <line x1={18} y1={80} x2={44} y2={80} />
      <T x={31} y={33}>
        A
      </T>
      <T x={31} y={53}>
        B
      </T>
      <T x={31} y={73}>
        Ci
      </T>
      <line x1={112} y1={44} x2={142} y2={44} />
      <Terminal x={142} y={44} r={2.8} />
      <T x={130} y={37}>
        S
      </T>
      <line x1={112} y1={76} x2={142} y2={76} />
      <Terminal x={142} y={76} r={2.8} />
      <T x={130} y={69}>
        Co
      </T>
      <T x={78} y={61} size={25} weight={700}>
        Σ
      </T>
      <T x={78} y={80} size={8.5} spacing={1.8} opacity={0.55}>
        FA
      </T>
    </>
  );
}

const COMPARE_OUTS: [string, number][] = [
  ['A>B', 34],
  ['A=B', 60],
  ['A<B', 86],
];

function MagnitudeComparator() {
  return (
    <>
      <rect x={38} y={22} width={70} height={76} rx={6} />
      <line x1={18} y1={42} x2={38} y2={42} />
      <line x1={18} y1={78} x2={38} y2={78} />
      <T x={28} y={35}>
        A
      </T>
      <T x={28} y={71}>
        B
      </T>
      <T x={73} y={55} size={14} weight={700} spacing={1}>
        CMP
      </T>
      <T x={73} y={72} size={8.5} spacing={1.6} opacity={0.55}>
        MAG
      </T>
      {COMPARE_OUTS.map(([label, y]) => (
        <g key={label}>
          <line x1={108} y1={y} x2={130} y2={y} />
          <Terminal x={130} y={y} r={2.4} />
          <T x={134} y={y + 3.5} anchor="start" size={10}>
            {label}
          </T>
        </g>
      ))}
    </>
  );
}

function SevenSeg() {
  return (
    <>
      {/* six outer segments of an italicised "8" */}
      <g strokeWidth={7.4}>
        <line x1={48.8} y1={20} x2={84.8} y2={20} />
        <line x1={93.44} y1={28} x2={95.36} y2={52} />
        <line x1={96.64} y1={68} x2={98.56} y2={92} />
        <line x1={91.2} y1={100} x2={55.2} y2={100} />
        <line x1={46.56} y1={92} x2={44.64} y2={68} />
        <line x1={41.44} y1={28} x2={43.36} y2={52} />
      </g>
      {/* centre segment + decimal point in accent */}
      <line x1={52} y1={60} x2={88} y2={60} stroke={ACCENT} strokeWidth={7.4} />
      <circle cx={118} cy={100} r={4.6} fill={ACCENT} stroke="none" />
    </>
  );
}

/* --------------------------- sequential blocks --------------------- */

const COUNTER_OUTS: [string, number][] = [
  ['Q3', 34],
  ['Q2', 52],
  ['Q1', 70],
  ['Q0', 88],
];

function Counter() {
  return (
    <>
      <rect x={48} y={20} width={64} height={80} rx={6} />
      <line x1={20} y1={78} x2={48} y2={78} />
      <T x={31} y={71}>
        CP
      </T>
      <ClockWedge x={48} y={78} />
      <T x={80} y={55} size={13} weight={700} spacing={1.2}>
        CTR
      </T>
      <T x={80} y={72} size={9} spacing={0.3} opacity={0.65}>
        4-bit
      </T>
      {COUNTER_OUTS.map(([label, y]) => (
        <g key={label}>
          <line x1={112} y1={y} x2={142} y2={y} />
          <Terminal x={142} y={y} r={2.6} />
          <T x={130} y={y - 6.5} size={10.5}>
            {label}
          </T>
        </g>
      ))}
    </>
  );
}

const SHIFT_OUTS: [string, number][] = [
  ['Q0', 34],
  ['Q1', 52],
  ['Q2', 70],
  ['Q3', 88],
];

function ShiftRegister() {
  return (
    <>
      <rect x={48} y={20} width={64} height={80} rx={6} />
      <line x1={20} y1={38} x2={48} y2={38} />
      <T x={31} y={31}>
        SI
      </T>
      <line x1={20} y1={78} x2={48} y2={78} />
      <T x={31} y={71}>
        CP
      </T>
      <ClockWedge x={48} y={78} />
      <T x={80} y={55} size={12} weight={700} spacing={0.8}>
        SHIFT
      </T>
      <T x={80} y={72} size={9} spacing={0.3} opacity={0.65}>
        4-bit
      </T>
      {SHIFT_OUTS.map(([label, y]) => (
        <g key={label}>
          <line x1={112} y1={y} x2={142} y2={y} />
          <Terminal x={142} y={y} r={2.6} />
          <T x={130} y={y - 6.5} size={10.5}>
            {label}
          </T>
        </g>
      ))}
    </>
  );
}

/* ------------------------------ ICs -------------------------------- */

function Timer555() {
  return (
    <>
      {/* DIP-8 body with left-hand notch */}
      <path d="M48 34 H112 Q120 34 120 42 V78 Q120 86 112 86 H48 Q40 86 40 78 V68 A8 8 0 0 0 40 52 V42 Q40 34 48 34 Z" />
      {[54, 72, 90, 108].map((x) => (
        <g key={x}>
          <line x1={x} y1={22} x2={x} y2={34} />
          <line x1={x} y1={86} x2={x} y2={98} />
        </g>
      ))}
      <T x={84} y={63} size={25} weight={700} spacing={1}>
        555
      </T>
      <T x={84} y={77} size={8} spacing={2} opacity={0.6}>
        TIMER
      </T>
      <circle cx={52} cy={79} r={2.6} fill={ACCENT} stroke="none" />
    </>
  );
}

function Memory() {
  return (
    <>
      <rect x={40} y={20} width={80} height={80} rx={6} />
      {/* 4 × 4 storage array */}
      <g strokeWidth={2.2} opacity={0.65}>
        <path d="M55 35 V85 M67.5 35 V85 M80 35 V85 M92.5 35 V85 M105 35 V85" />
        <path d="M55 35 H105 M55 47.5 H105 M55 60 H105 M55 72.5 H105 M55 85 H105" />
      </g>
      <g fill={ACCENT} stroke="none">
        <circle cx={61.25} cy={41.25} r={2.8} />
        <circle cx={86.25} cy={53.75} r={2.8} />
        <circle cx={98.75} cy={66.25} r={2.8} />
        <circle cx={73.75} cy={78.75} r={2.8} />
      </g>
      {/* address pins */}
      <line x1={18} y1={36} x2={40} y2={36} />
      <line x1={18} y1={60} x2={40} y2={60} />
      <line x1={18} y1={84} x2={40} y2={84} />
      <T x={29} y={29.5} size={10.5}>
        A0
      </T>
      <T x={29} y={53.5} size={10.5}>
        A1
      </T>
      <T x={29} y={77.5} size={10.5}>
        A2
      </T>
      {/* data in / data out */}
      <line x1={120} y1={48} x2={142} y2={48} />
      <Terminal x={142} y={48} r={2.6} />
      <T x={131} y={41.5}>
        D
      </T>
      <line x1={120} y1={72} x2={142} y2={72} />
      <Terminal x={142} y={72} r={2.6} />
      <T x={131} y={65.5}>
        Q
      </T>
    </>
  );
}

function Dac() {
  return (
    <>
      <rect x={40} y={24} width={64} height={72} rx={6} />
      {/* digital bus in */}
      <line x1={16} y1={60} x2={40} y2={60} />
      <path d="M25 67 L31 55" strokeWidth={2.4} />
      <T x={27} y={48}>
        D
      </T>
      {/* analog output */}
      <line x1={104} y1={60} x2={140} y2={60} />
      <Terminal x={140} y={60} />
      <T x={120} y={52}>
        A
      </T>
      <path d="M110 73 C113 64 117 64 120 73 S127 82 130 73" strokeWidth={2.4} />
      <T x={72} y={53} size={15} weight={700} spacing={1.2}>
        DAC
      </T>
      {/* quantised staircase */}
      <path d="M54 80 H63 V75 H72 V70 H81 V65 H90" strokeWidth={2.4} />
    </>
  );
}

function Adc() {
  return (
    <>
      <rect x={56} y={24} width={64} height={72} rx={6} />
      {/* analog input */}
      <line x1={16} y1={60} x2={56} y2={60} />
      <T x={34} y={52}>
        A
      </T>
      <path d="M24 73 C27 64 31 64 34 73 S41 82 44 73" strokeWidth={2.4} />
      {/* digital bus out */}
      <line x1={120} y1={60} x2={144} y2={60} />
      <path d="M129 67 L135 55" strokeWidth={2.4} />
      <Terminal x={144} y={60} />
      <T x={132} y={48}>
        D
      </T>
      <T x={88} y={53} size={15} weight={700} spacing={1.2}>
        ADC
      </T>
      <path d="M70 80 H79 V75 H88 V70 H97 V65 H106" strokeWidth={2.4} />
    </>
  );
}

function Pld() {
  return (
    <>
      <rect x={34} y={22} width={92} height={76} rx={6} />
      <T x={80} y={41} size={13} weight={700} spacing={2.5}>
        PLD
      </T>
      {/* three logic rows running right through the array */}
      <path d="M14 55 H146 M14 69 H146 M14 83 H146" />
      {/* vertical product-term lines */}
      <g strokeWidth={2.4} opacity={0.7}>
        <path d="M52 48 V90 M66 48 V90 M80 48 V90 M94 48 V90 M108 48 V90" />
      </g>
      {/* programmed cross-points */}
      <g fill={ACCENT} stroke="none">
        <circle cx={52} cy={55} r={2.8} />
        <circle cx={66} cy={83} r={2.8} />
        <circle cx={80} cy={69} r={2.8} />
        <circle cx={94} cy={55} r={2.8} />
        <circle cx={108} cy={83} r={2.8} />
      </g>
      <Terminal x={146} y={55} r={2.6} />
      <Terminal x={146} y={69} r={2.6} />
      <Terminal x={146} y={83} r={2.6} />
    </>
  );
}

/* ----------------------------- registry ---------------------------- */

const registry = {
  'and-gate': AndGate,
  'or-gate': OrGate,
  'not-gate': NotGate,
  'nand-gate': NandGate,
  'nor-gate': NorGate,
  'xor-gate': XorGate,
  'xnor-gate': XnorGate,
  'tri-state': TriState,
  'od-gate': OdGate,
  'transmission-gate': TransmissionGate,
  'schmitt-trigger': SchmittTrigger,
  'sr-latch': SrLatch,
  'd-latch': DLatch,
  'jk-flipflop': JkFlipFlop,
  'd-flipflop': DFlipFlop,
  't-flipflop': TFlipFlop,
  decoder: Decoder,
  mux: Mux,
  encoder: Encoder,
  adder: Adder,
  'magnitude-comparator': MagnitudeComparator,
  'seven-seg': SevenSeg,
  counter: Counter,
  'shift-register': ShiftRegister,
  timer555: Timer555,
  memory: Memory,
  dac: Dac,
  adc: Adc,
  pld: Pld,
} satisfies Record<string, ComponentType<SymbolInnerProps>>;

export type DigitalSymbolName = keyof typeof registry;

/** Ordered list of every key supported by `digitalSymbols`. */
export const DIGITAL_SYMBOL_NAMES = Object.keys(registry) as readonly DigitalSymbolName[];

/** Inner renderers (no `<svg>` wrapper) keyed by symbol name. */
export const digitalSymbols: Record<string, ComponentType<SymbolInnerProps>> = registry;

/* --------------------------- public wrapper ------------------------ */

export function DigitalSymbol({ name, className, title }: DigitalSymbolProps) {
  const Inner = Object.prototype.hasOwnProperty.call(digitalSymbols, name) ? digitalSymbols[name] : undefined;
  const fallbackLabel = name.length > 16 ? `${name.slice(0, 15)}…` : name;
  return (
    <svg
      viewBox="0 0 160 120"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-hidden={title ? undefined : true}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      fontFamily="'JetBrains Mono Variable', monospace"
    >
      {title ? <title>{title}</title> : null}
      {Inner ? (
        <Inner />
      ) : (
        <g>
          <rect x={32} y={32} width={96} height={56} rx={8} strokeDasharray="5 6" opacity={0.65} />
          <T x={80} y={64} size={10.5}>
            {fallbackLabel}
          </T>
        </g>
      )}
    </svg>
  );
}
