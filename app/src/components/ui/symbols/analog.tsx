import type { FC, ReactNode } from 'react';

/**
 * Props shared by every symbol renderer.
 *
 * Each entry in `analogSymbols` renders ONLY inner SVG content (one <g>, no
 * outer <svg>), so it can be dropped into any <svg viewBox="0 0 160 120">.
 * `className` is applied to that <g>, and `title` (when given) becomes a
 * <title> child for tooltips / accessibility.
 */
export interface SymbolInnerProps {
  className?: string;
  title?: string;
}

export const ANALOG_SYMBOL_NAMES = [
  'resistor',
  'capacitor',
  'inductor',
  'transformer',
  'diode',
  'zener',
  'led',
  'photodiode',
  'varactor',
  'schottky',
  'laser',
  'solar',
  'bjt',
  'mosfet',
  'jfet',
  'opamp',
  'comparator',
  'current-source',
  'regulator',
  'crystal',
] as const;

export type AnalogSymbolName = (typeof ANALOG_SYMBOL_NAMES)[number];

/* -------------------------------------------------------------------------- */
/*  Drawing primitives                                                        */
/* -------------------------------------------------------------------------- */

/** Shared stroke weight (allowed range: 2.4 – 2.8). */
const STROKE = 2.6;
/** Slightly lighter stroke for sign glyphs and secondary marks. */
const FINE = 2.4;
/** Footprint accent, reserved for current-flow arrows only. */
const ACCENT = '#ee5b2b';

const LABEL_FONT =
  "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

type Point = readonly [x: number, y: number];

/** Root <g> for every inner symbol: shared paint + stroke styling. */
function SymbolFrame({
  className,
  title,
  children,
}: SymbolInnerProps & { children: ReactNode }) {
  return (
    <g
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title ? <title>{title}</title> : null}
      {children}
    </g>
  );
}

/** Small monospace reference / pin label. */
function Label({
  x,
  y,
  anchor = 'middle',
  size = 12,
  opacity = 0.62,
  spacing = '0.06em',
  children,
}: {
  x: number;
  y: number;
  anchor?: 'start' | 'middle' | 'end';
  size?: number;
  opacity?: number;
  spacing?: string;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill="currentColor"
      fillOpacity={opacity}
      stroke="none"
      fontFamily={LABEL_FONT}
      fontSize={size}
      fontWeight={600}
      letterSpacing={spacing}
    >
      {children}
    </text>
  );
}

/** Rounded, filled arrowhead whose tip sits at `tip`, pointing away from `tail`. */
function ArrowHead({
  tip,
  tail,
  length = 10,
  halfWidth = 4.6,
  color = 'currentColor',
}: {
  tip: Point;
  tail: Point;
  length?: number;
  halfWidth?: number;
  color?: string;
}) {
  const [tx, ty] = tip;
  const dx = tx - tail[0];
  const dy = ty - tail[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const bx = tx - ux * length;
  const by = ty - uy * length;
  const px = -uy * halfWidth;
  const py = ux * halfWidth;
  const d = [
    `M ${tx} ${ty}`,
    `L ${(bx + px).toFixed(2)} ${(by + py).toFixed(2)}`,
    `L ${(bx - px).toFixed(2)} ${(by - py).toFixed(2)}`,
    'Z',
  ].join(' ');
  return (
    <path
      d={d}
      fill={color}
      stroke={color}
      strokeWidth={1.2}
      strokeLinejoin="round"
    />
  );
}

/** Thin arrow made of a shaft plus a filled head (used for light and flow). */
function FlowArrow({
  from,
  to,
  color = 'currentColor',
  length = 8.5,
  halfWidth = 4.2,
}: {
  from: Point;
  to: Point;
  color?: string;
  length?: number;
  halfWidth?: number;
}) {
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={color} />
      <ArrowHead
        tip={to}
        tail={from}
        length={length}
        halfWidth={halfWidth}
        color={color}
      />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*  Passives                                                                  */
/* -------------------------------------------------------------------------- */

/** Resistor — IEC / GB rectangular body. */
function ResistorSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <path d="M18 60 H44 M116 60 H142" />
      <rect x="44" y="43" width="72" height="34" rx="1" />
      <Label x={80} y={28}>
        R
      </Label>
    </SymbolFrame>
  );
}

/** Capacitor — two equal parallel plates. */
function CapacitorSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <path d="M18 60 H72 M88 60 H142" />
      <path d="M72 34 V86 M88 34 V86" />
      <Label x={80} y={25}>
        C
      </Label>
    </SymbolFrame>
  );
}

/** Inductor — four semicircular turns. */
function InductorSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <path d="M12 64 H28 A13 13 0 0 1 54 64 A13 13 0 0 1 80 64 A13 13 0 0 1 106 64 A13 13 0 0 1 132 64 H148" />
      <Label x={80} y={30}>
        L
      </Label>
    </SymbolFrame>
  );
}

/** Transformer — two facing windings with a twin-line core and polarity dots. */
function TransformerSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      {/* primary winding, humps facing the core */}
      <path d="M48 12 V24 A9 9 0 0 1 48 42 A9 9 0 0 1 48 60 A9 9 0 0 1 48 78 A9 9 0 0 1 48 96 V108" />
      {/* secondary winding, mirrored */}
      <path d="M112 12 V24 A9 9 0 0 0 112 42 A9 9 0 0 0 112 60 A9 9 0 0 0 112 78 A9 9 0 0 0 112 96 V108" />
      {/* core */}
      <path d="M75 34 V86 M85 34 V86" />
      {/* polarity dots */}
      <circle cx="35" cy="31" r="3.2" fill="currentColor" stroke="none" />
      <circle cx="125" cy="31" r="3.2" fill="currentColor" stroke="none" />
      <Label x={80} y={23}>
        T
      </Label>
    </SymbolFrame>
  );
}

/** Quartz crystal — plates flanking a piezoelectric slab. */
function CrystalSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <path d="M12 60 H56 M104 60 H148" />
      <path d="M56 34 V86 M104 34 V86" />
      <rect x="66" y="40" width="28" height="40" rx="1" />
      <Label x={80} y={24} size={11.5}>
        XTAL
      </Label>
    </SymbolFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  Diodes                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Common diode body: anode on the left, filled triangle whose apex touches the
 * cathode bar on the right (conventional current flows left -> right).
 */
function DiodeBody({ bar = 'straight' }: { bar?: 'straight' | 'zener' }) {
  return (
    <>
      <path d="M18 60 H56 M100 60 H142" />
      <path d="M56 40 V80 L100 60 Z" fill="currentColor" />
      {bar === 'zener' ? (
        /* bent cathode bar: top tail right, bottom tail left */
        <path d="M110 38 H100 V82 H90" />
      ) : (
        <path d="M100 38 V82" />
      )}
    </>
  );
}

/** Subtle anode / cathode markers below the leads. */
function DiodePins() {
  return (
    <>
      <Label x={38} y={86} size={10} opacity={0.5}>
        A
      </Label>
      <Label x={122} y={86} size={10} opacity={0.5}>
        K
      </Label>
    </>
  );
}

/** Diode — anode → cathode (filled triangle pointing into the cathode bar). */
function DiodeSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <DiodeBody />
      <Label x={78} y={27}>
        D
      </Label>
      <DiodePins />
    </SymbolFrame>
  );
}

/** Zener diode — diode with a bent (Z-shaped) cathode bar. */
function ZenerSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <DiodeBody bar="zener" />
      <Label x={78} y={27}>
        DZ
      </Label>
      <DiodePins />
    </SymbolFrame>
  );
}

/** Light-emitting diode — diode with two outgoing light arrows. */
function LedSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <DiodeBody />
      <FlowArrow from={[83, 32]} to={[96, 11]} />
      <FlowArrow from={[101, 32]} to={[114, 11]} />
      <Label x={22} y={27} anchor="start">
        LED
      </Label>
      <DiodePins />
    </SymbolFrame>
  );
}

/** Photodiode — diode with two incoming light arrows. */
function PhotodiodeSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <DiodeBody />
      <FlowArrow from={[44, 10]} to={[61, 34]} length={9} halfWidth={4.3} />
      <FlowArrow from={[67, 6]} to={[84, 30]} length={9} halfWidth={4.3} />
      <Label x={142} y={27} anchor="end">
        PD
      </Label>
      <DiodePins />
    </SymbolFrame>
  );
}


/** Varactor diode — diode with a capacitor plate as the cathode (voltage-variable capacitance). */
function VaractorSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <path d="M18 60 H56 M112 60 H142" />
      <path d="M56 40 V80 L100 60 Z" fill="currentColor" />
      <path d="M104 36 V84 M116 36 V84" />
      <Label x={80} y={26}>VD</Label>
      <DiodePins />
    </SymbolFrame>
  );
}

/** Schottky diode — diode with an S-shaped cathode bar (metal–semiconductor junction). */
function SchottkySymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <path d="M18 60 H56 M110 60 H142" />
      <path d="M56 40 V80 L100 60 Z" fill="currentColor" />
      <path d="M110 38 H100 V49 H110 V71 H100 V82 H90" />
      <Label x={78} y={26}>DS</Label>
      <DiodePins />
    </SymbolFrame>
  );
}

/** Laser diode — diode with two coherent-light arrows. */
function LaserSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <DiodeBody />
      <FlowArrow from={[81, 33]} to={[97, 9]} color={ACCENT} />
      <FlowArrow from={[99, 35]} to={[115, 11]} color={ACCENT} />
      <Label x={22} y={27} anchor="start">LD</Label>
      <DiodePins />
    </SymbolFrame>
  );
}

/** Solar cell — illuminated junction that generates a voltage (photovoltaic). */
function SolarSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <DiodeBody />
      <FlowArrow from={[42, 8]} to={[60, 33]} length={9} halfWidth={4.2} />
      <FlowArrow from={[64, 4]} to={[82, 29]} length={9} halfWidth={4.2} />
      <text x={30} y={36} textAnchor="middle" fill={ACCENT} stroke="none" fontFamily={LABEL_FONT} fontSize={19} fontWeight={700}>+</text>
      <text x={124} y={34} textAnchor="middle" fill="currentColor" stroke="none" fontFamily={LABEL_FONT} fontSize={19} fontWeight={700} opacity={0.7}>−</text>
      <Label x={142} y={86} anchor="end">PV</Label>
    </SymbolFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  Transistors                                                               */
/* -------------------------------------------------------------------------- */

/** NPN bipolar junction transistor in a circle; emitter arrow points out. */
function BjtSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <circle cx="80" cy="60" r="30" />
      {/* base lead and base bar */}
      <path d="M18 60 H67" />
      <path d="M67 46 V74" />
      {/* collector */}
      <path d="M67 53 L98 37 V12" />
      {/* emitter with outward arrow */}
      <path d="M67 67 L98 83 V108" />
      <ArrowHead tip={[93.7, 80.8]} tail={[67, 67]} length={11} halfWidth={4.8} />
      <Label x={36} y={50}>
        B
      </Label>
      <Label x={108} y={23} anchor="start">
        C
      </Label>
      <Label x={108} y={104} anchor="start">
        E
      </Label>
    </SymbolFrame>
  );
}

/**
 * N-channel enhancement-mode MOSFET — insulated gate plate, broken channel,
 * substrate arrow pointing into the channel and tied to the source.
 */
function MosfetSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      {/* gate lead + gate plate */}
      <path d="M16 60 H48" />
      <path d="M48 40 V80" />
      {/* broken channel: three dashes */}
      <path d="M64 39 V50 M64 54.5 V65.5 M64 70 V81" />
      {/* drain */}
      <path d="M64 44.5 H102 V12" />
      {/* source */}
      <path d="M64 75.5 H102 V108" />
      {/* substrate / body tie to source, arrow points toward channel (N) */}
      <path d="M64 60 H102 V75.5" />
      <ArrowHead tip={[67.2, 60]} tail={[102, 60]} length={11} halfWidth={4.8} />
      <circle cx="102" cy="75.5" r="2.7" fill="currentColor" stroke="none" />
      <Label x={32} y={50}>
        G
      </Label>
      <Label x={112} y={23} anchor="start">
        D
      </Label>
      <Label x={112} y={104} anchor="start">
        S
      </Label>
    </SymbolFrame>
  );
}

/**
 * N-channel JFET — solid channel bar, gate arrow pointing into the channel,
 * gate and source leads meeting the channel at the same level.
 */
function JfetSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      {/* channel bar */}
      <path d="M68 38 V82" strokeWidth={2.8} />
      {/* drain (upper tap) */}
      <path d="M68 46 H98 V12" />
      {/* source + gate tap (lower) */}
      <path d="M68 68 H98 V108" />
      {/* gate lead with inward arrow */}
      <path d="M18 68 H70" />
      <ArrowHead tip={[66.2, 68]} tail={[18, 68]} length={12} halfWidth={4.8} />
      <Label x={34} y={56}>
        G
      </Label>
      <Label x={108} y={23} anchor="start">
        D
      </Label>
      <Label x={108} y={104} anchor="start">
        S
      </Label>
    </SymbolFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  Amplifiers                                                                */
/* -------------------------------------------------------------------------- */

/** Shared op-amp style triangle: inverting (−) input on top, non-inverting (+) below. */
function AmplifierTriangle() {
  return (
    <>
      <path d="M40 24 V96 L126 60 Z" />
      <path d="M14 41 H40 M14 79 H40 M126 60 H148" />
      {/* − at the inverting input */}
      <path d="M51 41 H61" strokeWidth={FINE} />
      {/* + at the non-inverting input */}
      <path d="M51 79 H61 M56 74 V84" strokeWidth={FINE} />
    </>
  );
}

/** Operational amplifier — − input on top, + input on bottom. */
function OpampSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <AmplifierTriangle />
      <Label x={136} y={24} anchor="end" size={10.5} opacity={0.55} spacing="0.1em">
        OP-AMP
      </Label>
    </SymbolFrame>
  );
}

/** Comparator — same input polarity layout, with a step glyph inside to mark threshold action. */
function ComparatorSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <AmplifierTriangle />
      <path d="M65 68 H77 V52 H91" strokeWidth={FINE} />
      <Label x={136} y={24} anchor="end" size={10.5} opacity={0.55} spacing="0.1em">
        COMP
      </Label>
    </SymbolFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sources and blocks                                                        */
/* -------------------------------------------------------------------------- */

/** Ideal current source — circle with an upward flow arrow (accent). */
function CurrentSourceSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <circle cx="80" cy="60" r="26" />
      <path d="M80 10 V34 M80 86 V110" />
      <line x1="80" y1="74" x2="80" y2="54" stroke={ACCENT} />
      <ArrowHead tip={[80, 45]} tail={[80, 74]} length={12} halfWidth={5.6} color={ACCENT} />
      <Label x={114} y={64} anchor="start" spacing="0.02em">
        I
        <tspan dy="3.5" fontSize="9">
          S
        </tspan>
      </Label>
    </SymbolFrame>
  );
}

/** Three-terminal linear voltage regulator block. */
function RegulatorSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <rect x="42" y="36" width="76" height="48" rx="2" />
      <path d="M12 60 H42 M118 60 H148 M80 84 V108" />
      <Label x={12} y={51} anchor="start" size={11.5} opacity={0.7}>
        IN
      </Label>
      <Label x={148} y={51} anchor="end" size={11.5} opacity={0.7}>
        OUT
      </Label>
      <Label x={92} y={101} anchor="start" size={11.5} opacity={0.7}>
        GND
      </Label>
      <Label x={80} y={65} size={14} opacity={0.85} spacing="0.14em">
        REG
      </Label>
    </SymbolFrame>
  );
}

/* -------------------------------------------------------------------------- */
/*  Public map + wrapper                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Symbol table. Keys are stable, kebab-case names; values are inner renderers.
 * Typed both for key autocomplete and for plain string lookup.
 */
export const analogSymbols: Record<AnalogSymbolName, FC<SymbolInnerProps>> &
  Record<string, FC<SymbolInnerProps>> = {
  resistor: ResistorSymbol,
  capacitor: CapacitorSymbol,
  inductor: InductorSymbol,
  transformer: TransformerSymbol,
  diode: DiodeSymbol,
  zener: ZenerSymbol,
  led: LedSymbol,
  photodiode: PhotodiodeSymbol,
  varactor: VaractorSymbol,
  schottky: SchottkySymbol,
  laser: LaserSymbol,
  solar: SolarSymbol,
  bjt: BjtSymbol,
  mosfet: MosfetSymbol,
  jfet: JfetSymbol,
  opamp: OpampSymbol,
  comparator: ComparatorSymbol,
  'current-source': CurrentSourceSymbol,
  regulator: RegulatorSymbol,
  crystal: CrystalSymbol,
};

/** Neutral placeholder if an unknown name is passed to <AnalogSymbol />. */
function MissingSymbol(props: SymbolInnerProps) {
  return (
    <SymbolFrame {...props}>
      <rect
        x="44"
        y="34"
        width="72"
        height="52"
        rx="8"
        strokeDasharray="7 7"
        opacity={0.45}
      />
      <Label x={80} y={66} size={18} opacity={0.55}>
        ?
      </Label>
    </SymbolFrame>
  );
}

export interface AnalogSymbolProps extends SymbolInnerProps {
  /** One of the keys of `analogSymbols`. Unknown names render a dashed placeholder. */
  name: AnalogSymbolName | (string & {});
}

/**
 * Full standalone symbol: an <svg> with viewBox "0 0 160 120" and no fixed
 * width/height, so size it with `className` (e.g. "w-40 h-auto").
 */
export function AnalogSymbol({ name, className, title }: AnalogSymbolProps) {
  const Inner = analogSymbols[name] ?? MissingSymbol;
  return (
    <svg
      viewBox="0 0 160 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <Inner />
    </svg>
  );
}

export default AnalogSymbol;
