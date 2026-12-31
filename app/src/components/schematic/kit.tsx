import type { ReactNode } from 'react';

/* ------------------------------------------------------------------ */
/*  Slide-faithful schematic primitives (GB / Chinese textbook style)  */
/*  All coordinates are in a 640×360 viewBox unless noted.             */
/* ------------------------------------------------------------------ */

export const K = {
  ink: '#1d3345',
  acc: '#ee5b2b',
  teal: '#0b7d79',
  muted: '#6d7f8e',
  paper: '#fbfaf6',
  faint: '#d8d3c6',
};

const FONT = "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace";

export type Pt = [number, number];

export function Fig({
  children,
  viewBox = '0 0 640 360',
  className = '',
  label,
}: {
  children: ReactNode;
  viewBox?: string;
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      role="img"
      aria-label={label}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function Wire({
  points,
  color = K.ink,
  width = 2.4,
  flow,
  dashed,
}: {
  points: Pt[] | string;
  color?: string;
  width?: number;
  flow?: boolean;
  dashed?: boolean;
}) {
  const d =
    typeof points === 'string'
      ? points
      : points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]} ${p[1]}`).join(' ');
  return (
    <>
      <path
        d={d}
        stroke={color}
        strokeWidth={width}
        fill="none"
        strokeDasharray={dashed ? '6 6' : undefined}
      />
      {flow ? (
        <path
          d={d}
          stroke={K.acc}
          strokeWidth={3}
          fill="none"
          strokeDasharray="4 14"
          className="animate-dash"
          opacity={0.95}
        />
      ) : null}
    </>
  );
}

export function Dot({ x, y, color = K.ink, r = 3.8 }: { x: number; y: number; color?: string; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={color} />;
}

/** Parse simple `_sub` / `^{sup}` markers into SVG tspans with proper baseline shifts. */
function RichText({ text, size }: { text: string; size: number }) {
  const re = /\^\{([^}]*)\}|_\{([^}]*)\}|\^([A-Za-z0-9+\-]+)|_([A-Za-z0-9+\-]+)/g;
  const parts: { kind: 'n' | 'sub' | 'sup'; text: string }[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ kind: 'n', text: text.slice(last, m.index) });
    if (m[1] !== undefined || m[3] !== undefined) parts.push({ kind: 'sup', text: (m[1] ?? m[3]) as string });
    else parts.push({ kind: 'sub', text: (m[2] ?? m[4]) as string });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ kind: 'n', text: text.slice(last) });
  if (parts.length <= 1) return <>{text}</>;
  let shift = 0;
  const out: ReactNode[] = [];
  parts.forEach((p, i) => {
    const target = p.kind === 'sub' ? size * 0.26 : p.kind === 'sup' ? -size * 0.36 : 0;
    const dy = target - shift;
    shift = target;
    if (p.kind === 'n') out.push(<tspan key={i} dy={dy}>{p.text}</tspan>);
    else out.push(<tspan key={i} dy={dy} fontSize={size * 0.68} fontStyle="normal">{p.text}</tspan>);
  });
  return <>{out}</>;
}

export function Txt({
  x,
  y,
  children,
  anchor = 'middle',
  size = 15,
  color = K.ink,
  bold = false,
  sub = false,
  italic = false,
  mono = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: 'start' | 'middle' | 'end';
  size?: number;
  color?: string;
  bold?: boolean;
  sub?: boolean;
  italic?: boolean;
  mono?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={color}
      fontSize={size}
      fontWeight={bold ? 700 : 500}
      fontFamily={mono ? FONT : "'Noto Sans SC Variable', ui-sans-serif, system-ui, sans-serif"}
      fontStyle={italic ? 'italic' : undefined}
      style={{ paintOrder: 'stroke', stroke: K.paper, strokeWidth: 4, strokeLinejoin: 'round' }}
    >
      {typeof children === 'string' ? <RichText text={children} size={size} /> : children}
    </text>
  );
}

/** Tiny sub/sup labels, e.g. T(0,0,['v','o']). */
export function Sym({
  x,
  y,
  main,
  sub,
  sup,
  size = 15,
  color = K.ink,
  bold = true,
  italic = true,
  after,
}: {
  x: number;
  y: number;
  main: string;
  sub?: string;
  sup?: string;
  size?: number;
  color?: string;
  bold?: boolean;
  italic?: boolean;
  after?: string;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill={color}
      fontSize={size}
      fontWeight={bold ? 700 : 500}
      fontFamily="'Noto Serif', 'Times New Roman', serif"
      fontStyle={italic ? 'italic' : undefined}
      style={{ paintOrder: 'stroke', stroke: K.paper, strokeWidth: 4 }}
    >
      {main}
      {sub ? (
        <tspan fontSize={size * 0.68} dy={size * 0.28} fontStyle="normal">
          {sub}
        </tspan>
      ) : null}
      {sup ? (
        <tspan fontSize={size * 0.68} dy={-size * 0.28} fontStyle="normal">
          {sup}
        </tspan>
      ) : null}
      {after ? (
        <tspan dy={sub ? -size * 0.28 : 0} fontStyle="normal">
          {after}
        </tspan>
      ) : null}
    </text>
  );
}

function polar(cx: number, cy: number, rot: number, x: number, y: number): Pt {
  const r = (rot * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return [cx + x * c - y * s, cy + x * s + y * c];
}

function G({
  x,
  y,
  rot = 0,
  children,
}: {
  x: number;
  y: number;
  rot?: number;
  children: ReactNode;
}) {
  return <g transform={`translate(${x} ${y}) rotate(${rot})`}>{children}</g>;
}

/* ----------------------------- Resistor ----------------------------- */
/** GB rectangular resistor. Horizontal by default, total length 80. */
export function R({
  x = 0,
  y = 0,
  rot = 0,
  label,
  value,
  labelPos = 'top',
  box = true,
}: {
  x?: number;
  y?: number;
  rot?: number;
  label?: string;
  value?: string;
  labelPos?: 'top' | 'bottom' | 'left' | 'right';
  box?: boolean;
}) {
  const lp: Record<string, Pt> = {
    top: [0, -17],
    bottom: [0, 27],
    left: [-26, 4],
    right: [26, 4],
  };
  const [lx, ly] = lp[labelPos];
  const [ax, ay] = [x + lx, y + ly];
  const anchor: 'middle' | 'start' | 'end' =
    labelPos === 'left' ? 'end' : labelPos === 'right' ? 'start' : 'middle';
  return (
    <g>
      <G x={x} y={y} rot={rot}>
        <path d="M-44 0 H-20 M20 0 H44" stroke={K.ink} strokeWidth={2.4} fill="none" />
        {box ? (
          <rect x={-20} y={-8} width={40} height={16} rx={1.5} stroke={K.ink} strokeWidth={2.4} fill={K.paper} />
        ) : (
          <polyline
            points="-20,0 -14,-8 -7,8 0,-8 7,8 14,-8 20,0"
            stroke={K.ink}
            strokeWidth={2.4}
            fill="none"
          />
        )}
      </G>
      {label ? (
        <Txt x={ax} y={ay} anchor={anchor} size={14} bold>
          {label}
        </Txt>
      ) : null}
      {value ? (
        <Txt x={ax} y={ay + 15} anchor={anchor} size={12.5} color={K.teal} bold mono>
          {value}
        </Txt>
      ) : null}
    </g>
  );
}

/** Potentiometer / adjustable resistor. */
export function Pot({
  x = 0,
  y = 0,
  rot = 0,
  label,
  arrow = true,
}: {
  x?: number;
  y?: number;
  rot?: number;
  label?: string;
  arrow?: boolean;
}) {
  return (
    <g>
      <G x={x} y={y} rot={rot}>
        <path d="M-44 0 H-20 M20 0 H44" stroke={K.ink} strokeWidth={2.4} />
        <rect x={-20} y={-8} width={40} height={16} rx={1.5} stroke={K.ink} strokeWidth={2.4} fill={K.paper} />
        {arrow ? (
          <>
            <path d="M-12 20 L14 -15" stroke={K.acc} strokeWidth={2.2} />
            <path d="M13 -15 L6 -13 M13 -15 L11 -22" stroke={K.acc} strokeWidth={2.2} />
          </>
        ) : null}
      </G>
      {label ? (
        <>
          <Txt x={x} y={y - 28} size={14} bold>
            {label}
          </Txt>
        </>
      ) : null}
    </g>
  );
}

/* ----------------------------- Capacitor ---------------------------- */
/** Capacitor. Horizontal axis by default; rot=90 gives horizontal plates. Total span 56. */
export function C({
  x = 0,
  y = 0,
  rot = 0,
  label,
  value,
  labelPos,
  polarized,
}: {
  x?: number;
  y?: number;
  rot?: number;
  label?: string;
  value?: string;
  labelPos?: 'top' | 'bottom' | 'left' | 'right';
  polarized?: boolean;
}) {
  const pos = labelPos ?? (rot === 90 || rot === 270 ? 'right' : 'top');
  const lp: Record<string, Pt> = {
    top: [0, -18],
    bottom: [0, 28],
    left: [-22, 4],
    right: [22, 4],
  };
  const [lx, ly] = lp[pos];
  const [ax, ay] = [x + lx, y + ly];
  const anchor: 'middle' | 'start' | 'end' = pos === 'left' ? 'end' : pos === 'right' ? 'start' : 'middle';
  return (
    <g>
      <G x={x} y={y} rot={rot}>
        <path d="M-28 0 H-4 M4 0 H28" stroke={K.ink} strokeWidth={2.4} />
        <path d="M-4 -16 V16" stroke={K.ink} strokeWidth={2.8} />
        <path d="M4 -16 V16" stroke={K.ink} strokeWidth={2.8} />
        {polarized ? <path d="M-13 -15 H-7 M-10 -18 V-12" stroke={K.ink} strokeWidth={1.8} /> : null}
      </G>
      {label ? (
        <Txt x={ax} y={ay} anchor={anchor} size={14} bold>
          {label}
        </Txt>
      ) : null}
      {value ? (
        <Txt x={ax} y={ay + 15} anchor={anchor} size={12.5} color={K.teal} bold mono>
          {value}
        </Txt>
      ) : null}
    </g>
  );
}

/* ----------------------------- Inductor ----------------------------- */
export function L({
  x = 0,
  y = 0,
  rot = 0,
  label,
}: {
  x?: number;
  y?: number;
  rot?: number;
  label?: string;
}) {
  return (
    <g>
      <G x={x} y={y} rot={rot}>
        <path d="M-36 0 H-28" stroke={K.ink} strokeWidth={2.4} />
        <path
          d="M-28 0 a7 8 0 0 1 14 0 a7 8 0 0 1 14 0 a7 8 0 0 1 14 0 a7 8 0 0 1 14 0"
          stroke={K.ink}
          strokeWidth={2.4}
          fill="none"
        />
        <path d="M28 0 H36" stroke={K.ink} strokeWidth={2.4} />
      </G>
      {label ? (
        <Txt x={x} y={y - 20} size={14} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* ------------------------------ Diode ------------------------------- */
export type DiodeKind = 'diode' | 'zener' | 'led' | 'photodiode' | 'schottky' | 'varactor' | 'laser' | 'solar';

/** Diode; default anode left → cathode right. rot=90 makes anode top, cathode bottom. */
export function D({
  x = 0,
  y = 0,
  rot = 0,
  kind = 'diode',
  label,
  labelPos,
}: {
  x?: number;
  y?: number;
  rot?: number;
  kind?: DiodeKind;
  label?: string;
  labelPos?: 'top' | 'bottom' | 'left' | 'right';
}) {
  const lpDefault: Record<string, Pt> = { top: [0, -20], bottom: [0, 28], left: [-26, 4], right: [26, 4] };
  const pos = labelPos ?? (rot === 90 || rot === 270 ? 'right' : 'top');
  const [lx, ly] = lpDefault[pos];
  const [ax, ay] = [x + lx, y + ly];
  const anchor: 'middle' | 'start' | 'end' = pos === 'left' ? 'end' : pos === 'right' ? 'start' : 'middle';
  return (
    <g>
      <G x={x} y={y} rot={rot}>
        <path d="M-30 0 H-9 M9 0 H30" stroke={K.ink} strokeWidth={2.4} />
        <path d="M-9 -10 L-9 10 L9 0 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        {kind === 'zener' ? (
          <path d="M9 -11 V11 M9 -11 H17 M9 11 H1" stroke={K.ink} strokeWidth={2.4} fill="none" />
        ) : kind === 'schottky' ? (
          <path d="M9 -11 V11 M9 -11 H4 V-5 M9 11 H14 V5" stroke={K.ink} strokeWidth={2.4} fill="none" />
        ) : kind === 'varactor' ? (
          <>
            <path d="M9 -11 V11" stroke={K.ink} strokeWidth={2.4} />
            <path d="M15 -11 V11" stroke={K.ink} strokeWidth={2.4} />
            <path d="M18 -3 H27 M22 -7 V1" stroke={K.acc} strokeWidth={1.8} />
          </>
        ) : (
          <path d="M9 -11 V11" stroke={K.ink} strokeWidth={2.4} />
        )}
        {kind === 'led' || kind === 'laser' ? (
          <>
            <path d="M-2 -13 L-11 -26 M5 -13 L-1 -28" stroke={K.acc} strokeWidth={1.9} />
            <path d="M-11 -26 l5 1 M-11 -26 l1 5 M-1 -28 l5 1 M-1 -28 l1 5" stroke={K.acc} strokeWidth={1.9} />
            {kind === 'laser' ? <path d="M-29 -13 H2" stroke={K.acc} strokeWidth={1.6} /> : null}
          </>
        ) : null}
        {kind === 'photodiode' || kind === 'solar' ? (
          <>
            <path d="M-16 -27 L-6 -15 M-7 -29 L0 -19" stroke={K.acc} strokeWidth={1.9} />
            <path d="M-16 -27 l5 1 M-16 -27 l1 5 M-7 -29 l5 1 M-7 -29 l1 5" stroke={K.acc} strokeWidth={1.9} />
          </>
        ) : null}
      </G>
      {label ? (
        <Txt x={ax} y={ay} anchor={anchor} size={14} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* --------------------------- Sources & rails ------------------------ */
/** Independent source (vertical by default: + on top). */
export function Source({
  x = 0,
  y = 0,
  kind = 'v',
  label,
  value,
  labelSide = 'left',
}: {
  x?: number;
  y?: number;
  kind?: 'v' | 'i' | 'ac' | 'pulse';
  label?: string;
  value?: string;
  labelSide?: 'left' | 'right';
}) {
  const lx = x + (labelSide === 'left' ? -30 : 30);
  const anchor = labelSide === 'left' ? 'end' : 'start';
  return (
    <g>
      <path d={`M${x} ${y - 34} V${y - 18} M${x} ${y + 18} V${y + 34}`} stroke={K.ink} strokeWidth={2.4} />
      <circle cx={x} cy={y} r={18} fill={K.paper} stroke={K.ink} strokeWidth={2.4} />
      {kind === 'ac' ? (
        <path
          d={`M${x - 10} ${y} C${x - 6} ${y - 10}, ${x - 2} ${y - 10}, ${x} ${y} S${x + 6} ${y + 10}, ${x + 10} ${y}`}
          stroke={K.teal}
          strokeWidth={2.2}
          fill="none"
        />
      ) : kind === 'i' ? (
        <>
          <path d={`M${x} ${y + 9} V${y - 9}`} stroke={K.ink} strokeWidth={2.2} />
          <path d={`M${x - 5} ${y - 3} L${x} ${y - 10} L${x + 5} ${y - 3}`} stroke={K.ink} strokeWidth={2.2} />
        </>
      ) : kind === 'pulse' ? (
        <path d={`M${x - 10} ${y + 6} H${x - 4} V${y - 7} H${x + 4} V${y + 6} H${x + 10}`} stroke={K.teal} strokeWidth={2} />
      ) : (
        <>
          <path d={`M${x - 6} ${y - 7} H${x + 6} M${x} ${y - 13} V${y - 1}`} stroke={K.ink} strokeWidth={2.2} />
          <path d={`M${x - 6} ${y + 7} H${x + 6}`} stroke={K.ink} strokeWidth={2.4} />
        </>
      )}
      {label ? (
        <Txt x={lx} y={y + 4} anchor={anchor} size={14.5} bold>
          {label}
        </Txt>
      ) : null}
      {value ? (
        <Txt x={lx} y={y + 19} anchor={anchor} size={12.5} color={K.teal} bold mono>
          {value}
        </Txt>
      ) : null}
    </g>
  );
}

/** DC supply rail (upward arrow with label) at the end of a wire. */
export function Rail({
  x,
  y,
  label,
  down,
  color = K.ink,
}: {
  x: number;
  y: number;
  label?: string;
  down?: boolean;
  color?: string;
}) {
  const d = down ? 1 : -1;
  return (
    <g>
      <path
        d={`M${x} ${y} V${y + d * 16} M${x - 7} ${y + d * 9} L${x} ${y + d * 17} L${x + 7} ${y + d * 9}`}
        stroke={color}
        strokeWidth={2.4}
        fill="none"
      />
      {label ? (
        <Txt x={x} y={y + d * 30} size={14.5} color={color} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

export function Gnd({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <path
        d={`M${x} ${y} V${y + 12} M${x - 15} ${y + 12} H${x + 15} M${x - 9} ${y + 19} H${x + 9} M${x - 4} ${y + 26} H${x + 4}`}
        stroke={K.ink}
        strokeWidth={2.4}
        fill="none"
      />
      {label ? (
        <Txt x={x + 22} y={y + 20} anchor="start" size={12} color={K.muted}>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* ------------------------------ Op-amp ------------------------------ */
/**
 * Op-amp triangle. Default: inverting input top (y-18), non-inverting bottom (y+18),
 * output at (x+40, y). Pins: in- (x-34,y-18), in+ (x-34,y+18), out (x+40,y).
 */
export function OpAmp({
  x = 0,
  y = 0,
  label = 'A',
  flip = false,
  power,
  size = 1,
}: {
  x?: number;
  y?: number;
  label?: string;
  flip?: boolean;
  power?: { plus?: string; minus?: string };
  size?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path
        d="M-36 -34 L-36 34 L38 0 Z"
        fill={K.paper}
        stroke={K.ink}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <Txt x={-25} y={-12} size={17} color={flip ? K.ink : K.ink} bold>
        {flip ? '+' : '−'}
      </Txt>
      <Txt x={-25} y={24} size={16} bold>
        {flip ? '−' : '+'}
      </Txt>
      {label ? (
        <Txt x={-2} y={4} size={13.5} bold>
          {label}
        </Txt>
      ) : null}
      {power?.plus ? (
        <>
          <path d="M-12 -20 V-42" stroke={K.ink} strokeWidth={2.2} />
          <Txt x={-12} y={-48} size={12} bold>
            {power.plus}
          </Txt>
        </>
      ) : null}
      {power?.minus ? (
        <>
          <path d="M-12 20 V42" stroke={K.ink} strokeWidth={2.2} />
          <Txt x={-12} y={56} size={12} bold>
            {power.minus}
          </Txt>
        </>
      ) : null}
    </g>
  );
}

/* ------------------------------- BJT -------------------------------- */
/**
 * BJT. Default: base on the left at (x-28, y); collector at (x+24, y-38);
 * emitter at (x+24, y+38). `rot` rotates the entire symbol around (x,y).
 */
export function BJT({
  x = 0,
  y = 0,
  type = 'npn',
  rot = 0,
  label,
  circle = false,
}: {
  x?: number;
  y?: number;
  type?: 'npn' | 'pnp';
  rot?: number;
  label?: string;
  circle?: boolean;
}) {
  const pnp = type === 'pnp';
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        {circle ? <circle cx={2} cy={0} r={30} stroke={K.ink} strokeWidth={2} fill={K.paper} /> : null}
        <path d="M-30 0 H-8" stroke={K.ink} strokeWidth={2.4} />
        <path d="M-8 -17 V17" stroke={K.ink} strokeWidth={3} />
        <path d="M-8 -8 L24 -30 L24 -40" stroke={K.ink} strokeWidth={2.4} fill="none" />
        <path d="M-8 9 L24 31 L24 40" stroke={K.ink} strokeWidth={2.4} fill="none" />
        {pnp ? (
          <path d="M2 19 L10 6 L16 13 Z" fill={K.ink} stroke={K.ink} strokeWidth={1.6} />
        ) : (
          <path d="M22 36 L8 29 L14 22 Z" fill={K.ink} stroke={K.ink} strokeWidth={1.6} />
        )}
      </g>
      {label ? (
        <Txt x={x + 22} y={y - 22} anchor="start" size={14} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* ------------------------------- MOS -------------------------------- */
/**
 * MOSFET. Default: gate at (x-28,y) (already offset from channel), drain at
 * (x+22,y-40), source at (x+22,y+40). Terminals are at those exact points.
 */
export function MOS({
  x = 0,
  y = 0,
  channel = 'n',
  mode = 'enh',
  rot = 0,
  label,
  circle = false,
}: {
  x?: number;
  y?: number;
  channel?: 'n' | 'p';
  mode?: 'enh' | 'dep';
  rot?: number;
  label?: string;
  circle?: boolean;
}) {
  const p = channel === 'p';
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        {circle ? <circle cx={4} cy={0} r={29} stroke={K.ink} strokeWidth={2} fill={K.paper} /> : null}
        <path d="M-28 0 H-15" stroke={K.ink} strokeWidth={2.4} />
        <path d="M-15 -19 V19" stroke={K.ink} strokeWidth={2.6} />
        <path
          d={
            mode === 'dep'
              ? 'M-3 -19 V19'
              : 'M-3 -19 V-8 M-3 -5 V5 M-3 8 V19'
          }
          stroke={K.ink}
          strokeWidth={2.6}
          fill="none"
        />
        <path d="M-3 -14 H24 V-40 M-3 14 H24 V40" stroke={K.ink} strokeWidth={2.4} fill="none" />
        <path d="M-3 0 H24" stroke={K.ink} strokeWidth={2.2} />
        {p ? (
          <path d="M18 -5 L8 0 L18 5 Z" fill={K.ink} stroke={K.ink} strokeWidth={1.4} />
        ) : (
          <path d="M8 -5 L18 0 L8 5 Z" fill={K.ink} stroke={K.ink} strokeWidth={1.4} />
        )}
      </g>
      {label ? (
        <Txt x={x + 30} y={y - 24} anchor="start" size={14} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/** JFET. Gate at (x-26,y); drain at (x+22,y-40); source at (x+22,y+40). */
export function JFET({
  x = 0,
  y = 0,
  channel = 'n',
  rot = 0,
  label,
}: {
  x?: number;
  y?: number;
  channel?: 'n' | 'p';
  rot?: number;
  label?: string;
}) {
  const p = channel === 'p';
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <path d="M-26 0 H0" stroke={K.ink} strokeWidth={2.4} />
        <path d="M0 -18 V18" stroke={K.ink} strokeWidth={2.8} />
        <path d="M14 -18 V-4 M14 4 V18" stroke={K.ink} strokeWidth={2.6} />
        <path d="M14 -10 H24 V-40 M14 10 H24 V40 M24 -10 V10" stroke={K.ink} strokeWidth={2.4} fill="none" />
        {p ? (
          <path d="M9 0 L-1 6 L9 10 Z" fill={K.ink} />
        ) : (
          <path d="M9 0 L-1 -6 L9 -10 Z" fill={K.ink} />
        )}
      </g>
      {label ? (
        <Txt x={x + 30} y={y - 24} anchor="start" size={14} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* ---------------------------- Transformers -------------------------- */
export function Transformer({
  x = 0,
  y = 0,
  label,
}: {
  x?: number;
  y?: number;
  label?: string;
}) {
  return (
    <g>
      <path d="M-18 -34 V-16 a8 8 0 0 1 0 16 a8 8 0 0 1 0 16 V34" stroke={K.ink} strokeWidth={2.4} fill="none" />
      <path d="M18 -34 V-16 a8 8 0 0 0 0 16 a8 8 0 0 0 0 16 V34" stroke={K.ink} strokeWidth={2.4} fill="none" />
      <path d="M-6 -24 V24 M6 -24 V24" stroke={K.ink} strokeWidth={1.8} />
      <path d="M-36 -20 H-22 M-36 20 H-22 M22 -20 H36 M22 20 H36" stroke={K.ink} strokeWidth={2.4} />
      {label ? (
        <Txt x={x} y={y - 46} size={14} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* ------------------------------ Blocks ------------------------------ */
export function Block({
  x,
  y,
  w = 120,
  h = 64,
  title,
  sub,
  fill = '#eef4f2',
  stroke = K.ink,
  dashed,
  fs = 14,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  title?: string;
  sub?: string;
  fill?: string;
  stroke?: string;
  dashed?: boolean;
  fs?: number;
}) {
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={8}
        fill={fill}
        stroke={stroke}
        strokeWidth={2.2}
        strokeDasharray={dashed ? '6 5' : undefined}
      />
      {title ? (
        <Txt x={x} y={y + (sub ? -3 : 5)} size={fs} bold>
          {title}
        </Txt>
      ) : null}
      {sub ? (
        <Txt x={x} y={y + 14} size={fs - 2} color={K.muted}>
          {sub}
        </Txt>
      ) : null}
    </g>
  );
}

export function Sum({
  x,
  y,
  r = 16,
  signs = ['+', '+'],
}: {
  x: number;
  y: number;
  r?: number;
  signs?: string[];
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
      <path d={`M${x - r * 0.55} ${y} H${x + r * 0.55} M${x} ${y - r * 0.55} V${y + r * 0.55}`} stroke={K.ink} strokeWidth={2} />
      {signs.map((s, i) => (
        <Txt key={i} x={x + (i === 0 ? -r - 9 : r + 9)} y={y + 4} size={11} color={K.muted}>
          {s}
        </Txt>
      ))}
    </g>
  );
}

/* ------------------------------ Arrows ------------------------------ */
export function Arrow({
  from,
  to,
  color = K.ink,
  width = 2,
  dashed,
  label,
  labelOffset = [0, -8],
}: {
  from: Pt;
  to: Pt;
  color?: string;
  width?: number;
  dashed?: boolean;
  label?: string;
  labelOffset?: Pt;
}) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const a = 8;
  const p1: Pt = [x2 - a * Math.cos(ang - 0.45), y2 - a * Math.sin(ang - 0.45)];
  const p2: Pt = [x2 - a * Math.cos(ang + 0.45), y2 - a * Math.sin(ang + 0.45)];
  return (
    <g>
      <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={color} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} />
      <path d={`M${p1[0]} ${p1[1]} L${x2} ${y2} L${p2[0]} ${p2[1]}`} stroke={color} strokeWidth={width} fill="none" />
      {label ? (
        <Txt x={(x1 + x2) / 2 + labelOffset[0]} y={(y1 + y2) / 2 + labelOffset[1]} size={12.5} color={color} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

export function CurrentArrow({
  x,
  y,
  dir = 'right',
  label,
  color = K.acc,
}: {
  x: number;
  y: number;
  dir?: 'right' | 'left' | 'up' | 'down';
  label?: string;
  color?: string;
}) {
  const d: Record<string, string> = {
    right: `M${x - 13} ${y} H${x + 12} M${x + 4} ${y - 6} L${x + 12} ${y} L${x + 4} ${y + 6}`,
    left: `M${x + 13} ${y} H${x - 12} M${x - 4} ${y - 6} L${x - 12} ${y} L${x - 4} ${y + 6}`,
    up: `M${x} ${y + 13} V${y - 12} M${x - 6} ${y - 4} L${x} ${y - 12} L${x + 6} ${y - 4}`,
    down: `M${x} ${y - 13} V${y + 12} M${x - 6} ${y + 4} L${x} ${y + 12} L${x + 6} ${y + 4}`,
  };
  return (
    <g>
      <path d={d[dir]} stroke={color} strokeWidth={2.2} fill="none" />
      {label ? (
        <Txt
          x={x + (dir === 'right' ? 16 : dir === 'left' ? -16 : 0)}
          y={y + (dir === 'up' ? 16 : dir === 'down' ? -10 : 4)}
          anchor={dir === 'left' ? 'end' : dir === 'right' ? 'start' : 'middle'}
          size={12.5}
          color={color}
          bold
        >
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

export function Label({
  x,
  y,
  children,
  size = 14,
  color = K.ink,
  anchor = 'middle',
  bold = true,
  mono = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  color?: string;
  anchor?: 'start' | 'middle' | 'end';
  bold?: boolean;
  mono?: boolean;
}) {
  return (
    <Txt x={x} y={y} size={size} color={color} anchor={anchor} bold={bold} mono={mono}>
      {children}
    </Txt>
  );
}

/* --------------------------- Digital gates -------------------------- */
export type GateKind = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR' | 'BUF';

/**
 * Logic gate symbol. Center at (x,y). Inputs enter at x-40, y-10 / y+10;
 * output leaves at x+40, y. A bubble is added automatically for NAND, NOR, XNOR and NOT.
 */
export function Gate({
  x = 0,
  y = 0,
  kind = 'AND',
  label,
  inputs = 2,
  inv = false,
}: {
  x?: number;
  y?: number;
  kind?: GateKind;
  label?: string;
  inputs?: number;
  inv?: boolean;
}) {
  const k = kind.toUpperCase() as GateKind;
  const outBubble = inv || k === 'NOT' || k === 'NAND' || k === 'NOR' || k === 'XNOR';
  const inY = inputs <= 2 ? [-10, 10] : [-14, 0, 14];
  return (
    <g>
      {k === 'NOT' || k === 'BUF' ? (
        <>
          <path d="M-18 -20 L14 0 L-18 20 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <path d="M-36 0 H-18" stroke={K.ink} strokeWidth={2.4} />
          <path d={`M14 0 H${outBubble ? 22 : 36}`} stroke={K.ink} strokeWidth={2.4} />
          {outBubble ? <circle cx={27} cy={0} r={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} /> : null}
        </>
      ) : k === 'AND' || k === 'NAND' ? (
        <>
          <path
            d="M-30 -22 H-4 A22 22 0 0 1 -4 22 H-30 Z"
            fill={K.paper}
            stroke={K.ink}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          {inY.map((iy, i) => (
            <path key={i} d={`M-42 ${iy} H-30`} stroke={K.ink} strokeWidth={2.4} />
          ))}
          <path d={`M18 0 H${outBubble ? 27 : 42}`} stroke={K.ink} strokeWidth={2.4} />
          {outBubble ? <circle cx={32} cy={0} r={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} /> : null}
        </>
      ) : (
        <>
          <path
            d="M-32 -22 Q-16 0 -32 22 H-2 Q20 22 28 0 Q20 -22 -2 -22 Z"
            fill={K.paper}
            stroke={K.ink}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          {k === 'XOR' || k === 'XNOR' ? (
            <path d="M-40 -22 Q-24 0 -40 22" stroke={K.ink} strokeWidth={2.4} fill="none" />
          ) : null}
          {inY.map((iy, i) => (
            <path key={i} d={`M-42 ${iy} H${k === 'XOR' || k === 'XNOR' ? -31 : -30}`} stroke={K.ink} strokeWidth={2.4} />
          ))}
          <path d={`M28 0 H${outBubble ? 34 : 42}`} stroke={K.ink} strokeWidth={2.4} />
          {outBubble ? <circle cx={39} cy={0} r={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} /> : null}
        </>
      )}
      {label ? (
        <Txt x={x} y={y - 30} size={13} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* ------------------------- Digital waveforms ------------------------ */
/**
 * Draw a two-level timing waveform. `bits` is a string such as "0101" or
 * "0.1?0"; each character occupies one equal time slot.
 */
export function Wave({
  x,
  y,
  w,
  h = 34,
  bits,
  label,
  color = K.ink,
  labelSide = 'left',
  labelOffset = -14,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  bits: string;
  label?: string;
  color?: string;
  labelSide?: 'left' | 'right';
  labelOffset?: number;
}) {
  const n = bits.length;
  const step = w / n;
  const hi = y;
  const lo = y + h;
  let d = '';
  let prev = '';
  for (let i = 0; i < n; i++) {
    const b = bits[i];
    if (b === '.') {
      d += ` M${x + i * step} ${lo}`;
      prev = '';
      continue;
    }
    const level = b === '1' ? hi : lo;
    if (i === 0 || prev === '') d += ` M${x + i * step} ${level}`;
    else if (prev !== b) d += ` V${level}`;
    else d += ` H${x + i * step}`;
    d += ` H${x + (i + 1) * step}`;
    prev = b;
  }
  return (
    <g>
      <path d={d} stroke={color} strokeWidth={2.4} fill="none" strokeLinejoin="round" />
      {label ? (
        <Txt
          x={labelSide === 'left' ? x + labelOffset : x + w + 14}
          y={y + h / 2 + 4}
          anchor={labelSide === 'left' ? 'end' : 'start'}
          size={13.5}
          bold
        >
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* ----------------------------- IC box ------------------------------- */
export interface IcPin {
  y: number;
  label: string;
  side?: 'left' | 'right';
  bubble?: boolean;
}

export function ICBox({
  x,
  y,
  w = 180,
  h = 220,
  title,
  sub,
  pins = [],
  fill = K.paper,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  title?: string;
  sub?: string;
  pins?: IcPin[];
  fill?: string;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill={fill} stroke={K.ink} strokeWidth={2.4} />
      {sub ? (
        <path d={`M${x - w / 2} ${y - h / 2 + 26} H${x + w / 2}`} stroke={K.ink} strokeWidth={1.4} opacity={0.3} />
      ) : null}
      {title ? (
        <Txt x={x} y={y - h / 2 + (sub ? 18 : 22)} size={14.5} bold>
          {title}
        </Txt>
      ) : null}
      {sub ? (
        <Txt x={x} y={y - h / 2 + 43} size={11.5} color={K.muted}>
          {sub}
        </Txt>
      ) : null}
      {pins.map((p, i) => {
        const side = p.side ?? 'left';
        const px = side === 'left' ? x - w / 2 : x + w / 2;
        const dir = side === 'left' ? -1 : 1;
        const end = px + dir * 30;
        return (
          <g key={i}>
            <path d={`M${px} ${p.y} H${end}`} stroke={K.ink} strokeWidth={2.2} />
            <Txt x={px + dir * 8} y={p.y - 5} anchor={side === 'left' ? 'start' : 'end'} size={11.5} color={K.ink}>
              {p.label}
            </Txt>
            {p.bubble ? <circle cx={px + dir * 4} cy={p.y} r={3.8} fill={K.paper} stroke={K.ink} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </g>
  );
}

/** Curly brace / annotation bracket for grouping. */
export function Brace({
  x1,
  x2,
  y,
  label,
  up = true,
}: {
  x1: number;
  x2: number;
  y: number;
  label?: string;
  up?: boolean;
}) {
  const d = up ? -1 : 1;
  return (
    <g>
      <path
        d={`M${x1} ${y} q0 ${d * 8} ${(x2 - x1) * 0.08} ${d * 8} H${x2 - (x2 - x1) * 0.08} q0 ${d * -8} ${(x2 - x1) * 0.08} ${d * -8}`}
        stroke={K.muted}
        strokeWidth={1.6}
        fill="none"
      />
      {label ? (
        <Txt x={(x1 + x2) / 2} y={y + d * 26} size={12} color={K.muted} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}
