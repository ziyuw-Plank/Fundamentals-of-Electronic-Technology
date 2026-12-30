import { useState, type ReactNode } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { cn, toBits } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import { LabFrame, Readout, Segmented, StatusPill } from '../components/lab/ui';
import type { LabProps } from './types';

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";
const ORANGE = '#ee5b2b';
const BLUE = '#3d5bd9';
const INK = '#0c1a26';
const WIRE_OFF = '#b8c4ce';
const PAPER = '#fbfaf6';

type Bit = 0 | 1;
type AdderMode = 'half' | 'full';
type Tone = 'signal' | 'logic' | 'current';

function halfAdd(a: number, b: number): { s: Bit; c: Bit } {
  return { s: (a ^ b) as Bit, c: (a & b) as Bit };
}

function fullAdd(a: number, b: number, cin: number): { p: Bit; s: Bit; c: Bit } {
  const p = (a ^ b) as Bit;
  return { p, s: (p ^ cin) as Bit, c: ((a & b) | (cin & p)) as Bit };
}

/* ------------------------------------------------------------------ */
/* Local controls                                                      */
/* ------------------------------------------------------------------ */

function PinTile({
  label,
  over,
  level,
  tone,
  onClick,
}: {
  label: string;
  over?: boolean;
  level: Bit;
  tone: Tone;
  onClick: () => void;
}) {
  const L = useL();
  const on = level === 1;
  const toneCls = tone === 'signal' ? 'bg-signal' : tone === 'logic' ? 'bg-logic' : 'bg-current';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        'flex min-w-[3.2rem] flex-1 flex-col items-center rounded-xl border px-2 py-2 transition-all active:scale-95',
        on ? cn(toneCls, 'border-transparent text-white shadow-md') : 'border-ink/15 bg-white text-ink/60 hover:border-ink/35',
      )}
    >
      <span className={cn('font-mono text-[11px] font-bold leading-none tracking-wide', over && 'overline decoration-[1.5px]')}>
        {label}
      </span>
      <span className="mt-1.5 font-mono text-xl font-bold leading-none">{level}</span>
      <span className={cn('mt-1.5 text-[9px] font-semibold leading-none', on ? 'text-white/85' : 'text-ink/40')}>
        {on ? L('高电平', 'HIGH', 'HIGH', 'HIGH') : L('低电平', 'LOW', 'LOW', 'LOW')}
      </span>
    </button>
  );
}

function OutputTile({
  label,
  level,
  color,
  sub,
}: {
  label: string;
  level: Bit;
  color: string;
  sub: string;
}) {
  const on = level === 1;
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-white/85 px-3 py-2.5">
      <div className="min-w-0">
        <div className="font-mono text-[13px] font-bold leading-none text-ink">{label}</div>
        <div className="mt-1.5 text-[10px] leading-snug text-ink/45">{sub}</div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className={cn('font-mono text-2xl font-bold leading-none', !on && 'text-ink/30')} style={on ? { color } : undefined}>
          {level}
        </span>
        <span className="relative inline-flex h-6 w-6 items-center justify-center">
          {on ? <span className="absolute inset-0 rounded-full opacity-25" style={{ background: color }} /> : null}
          <span
            className="relative inline-block h-4 w-4 rounded-full border transition-all"
            style={{
              background: on ? color : '#d7d3c8',
              borderColor: on ? color : '#b9b3a5',
              boxShadow: on ? `0 0 11px ${color}aa, inset 0 0 3px #fff8` : 'inset 0 1px 2px #0002',
            }}
          />
        </span>
      </div>
    </div>
  );
}

function BitCell({
  on,
  tone,
  children,
}: {
  on: boolean;
  tone: 'signal' | 'logic' | 'current';
  children: ReactNode;
}) {
  if (!on) return <span className="text-ink/35">{children}</span>;
  const cls =
    tone === 'signal'
      ? 'bg-signal shadow-[0_2px_6px_-1px_rgba(238,91,43,0.6)]'
      : tone === 'logic'
        ? 'bg-logic shadow-[0_2px_6px_-1px_rgba(61,91,217,0.55)]'
        : 'bg-current shadow-[0_2px_6px_-1px_rgba(11,125,121,0.55)]';
  return (
    <span className={cn('inline-flex h-5 w-5 items-center justify-center rounded-md text-[10px] font-bold text-white', cls)}>
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Gate-level schematics with live wire colours                        */
/* ------------------------------------------------------------------ */

type GateKind = 'xor' | 'and' | 'or';

function Wire({ d, on, halo = false, flow = false }: { d: string; on: boolean; halo?: boolean; flow?: boolean }) {
  return (
    <g>
      {halo ? (
        <path d={d} fill="none" stroke={PAPER} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
      <path
        d={d}
        fill="none"
        stroke={on ? ORANGE : WIRE_OFF}
        strokeWidth={on ? 2.8 : 1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {on && flow ? (
        <path
          d={d}
          className="schematic-wire-flow"
          style={{ stroke: '#ffd0b5', strokeWidth: 2.1 }}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
    </g>
  );
}

function Gate({ kind, x, y }: { kind: GateKind; x: number; y: number }) {
  const stroke = '#233746';
  const shape =
    kind === 'and'
      ? 'M 0 0 L 32 0 A 24 24 0 0 1 32 48 L 0 48 Z'
      : kind === 'or'
        ? 'M 0 0 Q 36 4 64 24 Q 36 44 0 48 Q 14 24 0 0 Z'
        : 'M 8 0 Q 44 4 72 24 Q 44 44 8 48 Q 22 24 8 0 Z';
  const icon = kind === 'and' ? '&' : kind === 'or' ? '≥1' : '=1';
  const iconX = kind === 'and' ? 23 : kind === 'or' ? 28 : 41;
  return (
    <g transform={`translate(${x} ${y})`}>
      {kind === 'xor' ? (
        <path d="M 0 0 Q 14 24 0 48" fill="none" stroke={stroke} strokeWidth={2.2} strokeLinecap="round" />
      ) : null}
      <path d={shape} fill="#ffffff" stroke={stroke} strokeWidth={2.2} strokeLinejoin="round" />
      <text x={iconX} y={28.5} textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#69879d" fontFamily={MONO}>
        {icon}
      </text>
    </g>
  );
}

function JunctionDot({ x, y, on }: { x: number; y: number; on: boolean }) {
  return <circle cx={x} cy={y} r={3.5} fill={on ? '#c84016' : '#7b91a3'} stroke={PAPER} strokeWidth={1.2} />;
}

function InputPin({ label, y, value }: { label: string; y: number; value: boolean }) {
  return (
    <g>
      <text x="6" y={y + 4.5} fontSize="12.5" fontWeight={700} fill={INK} fontFamily={MONO}>
        {label}
      </text>
      <rect
        x="24"
        y={y - 11}
        width="26"
        height="22"
        rx="6"
        fill={value ? ORANGE : '#ffffff'}
        stroke={value ? ORANGE : '#c7d5df'}
        strokeWidth="1.3"
      />
      <text
        x="37"
        y={y + 4}
        textAnchor="middle"
        fontSize="12"
        fontWeight={700}
        fill={value ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {value ? 1 : 0}
      </text>
    </g>
  );
}

function OutputProbe({ y, label, value, color }: { y: number; label: string; value: Bit; color: string }) {
  const on = value === 1;
  return (
    <g>
      <text x="577" y={y - 19} textAnchor="middle" fontSize="12.5" fontWeight={700} fill={INK} fontFamily={MONO}>
        {label}
      </text>
      <rect
        x="564"
        y={y - 12}
        width="26"
        height="24"
        rx="7"
        fill={on ? color : '#ffffff'}
        stroke={on ? color : '#c7d5df'}
        strokeWidth="1.3"
      />
      <text
        x="577"
        y={y + 4}
        textAnchor="middle"
        fontSize="12"
        fontWeight={700}
        fill={on ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {value}
      </text>
      {on ? <circle cx="616" cy={y} r="14" fill={color} opacity="0.2" /> : null}
      <circle
        cx="616"
        cy={y}
        r="7.5"
        fill={on ? color : '#d7d3c8'}
        stroke={on ? '#ffffff' : '#b9b3a5'}
        strokeOpacity={on ? 0.5 : 1}
        strokeWidth="1.5"
      />
      {on ? <circle cx="613.4" cy={y - 2.6} r="2.1" fill="#ffffff" opacity="0.55" /> : null}
    </g>
  );
}

function HalfAdderSchematic({ a, b }: { a: boolean; b: boolean }) {
  const sum = a !== b;
  const carry = a && b;
  return (
    <svg viewBox="0 0 660 300" className="h-auto w-full" role="img" aria-label="Half adder gate-level schematic">
      {/* wires */}
      <Wire d="M 50 94 L 192 94" on={a} />
      <Wire d="M 50 122 L 192 122" on={b} />
      <Wire d="M 112 122 L 112 234 L 180 234" on={b} />
      <Wire d="M 88 94 L 88 206 L 180 206" on={a} halo />
      <Wire d="M 252 108 L 564 108" on={sum} flow />
      <Wire d="M 238 220 L 564 220" on={carry} flow />

      {/* gates */}
      <Gate kind="xor" x={180} y={84} />
      <Gate kind="and" x={180} y={196} />

      {/* labels */}
      <text x="216" y="148" textAnchor="middle" fontSize="9.5" fontWeight={600} fill="#69879d" fontFamily={MONO}>
        XOR1
      </text>
      <text x="209" y="260" textAnchor="middle" fontSize="9.5" fontWeight={600} fill="#69879d" fontFamily={MONO}>
        AND1
      </text>

      {/* junctions */}
      <JunctionDot x={88} y={94} on={a} />
      <JunctionDot x={112} y={122} on={b} />

      {/* pins & probes */}
      <InputPin label="A" y={94} value={a} />
      <InputPin label="B" y={122} value={b} />
      <OutputProbe y={108} label="S" value={sum ? 1 : 0} color={ORANGE} />
      <OutputProbe y={220} label="Co" value={carry ? 1 : 0} color={BLUE} />
    </svg>
  );
}

function FullAdderSchematic({ a, b, cin }: { a: boolean; b: boolean; cin: boolean }) {
  const p = a !== b;
  const sum = p !== cin;
  const ab = a && b;
  const pc = p && cin;
  const cout = ab || pc;
  return (
    <svg viewBox="0 0 660 350" className="h-auto w-full" role="img" aria-label="Full adder gate-level schematic">
      {/* wires: rails and intermediate nets */}
      <Wire d="M 50 88 L 162 88" on={a} />
      <Wire d="M 50 116 L 162 116" on={b} />
      <Wire d="M 50 300 L 296 300 L 296 116 L 342 116" on={cin} />
      <Wire d="M 222 102 L 262 102 L 262 88 L 342 88" on={p} />
      <Wire d="M 118 116 L 118 214 L 172 214" on={b} />
      <Wire d="M 92 88 L 92 186 L 172 186" on={a} halo />
      <Wire d="M 296 214 L 332 214" on={cin} />
      <Wire d="M 242 102 L 242 186 L 332 186" on={p} />
      <Wire d="M 388 200 L 410 200 L 410 186 L 464 186" on={pc} />
      <Wire d="M 218 200 L 240 200 L 240 254 L 420 254 L 420 214 L 464 214" on={ab} halo />
      <Wire d="M 402 102 L 564 102" on={sum} flow />
      <Wire d="M 524 200 L 564 200" on={cout} flow />

      {/* gates */}
      <Gate kind="xor" x={150} y={78} />
      <Gate kind="xor" x={330} y={78} />
      <Gate kind="and" x={160} y={176} />
      <Gate kind="and" x={330} y={176} />
      <Gate kind="or" x={460} y={176} />

      {/* labels */}
      <text x="186" y="144" textAnchor="middle" fontSize="9.5" fontWeight={600} fill="#69879d" fontFamily={MONO}>
        XOR1
      </text>
      <text x="366" y="144" textAnchor="middle" fontSize="9.5" fontWeight={600} fill="#69879d" fontFamily={MONO}>
        XOR2
      </text>
      <text x="189" y="240" textAnchor="middle" fontSize="9.5" fontWeight={600} fill="#69879d" fontFamily={MONO}>
        AND1
      </text>
      <text x="359" y="240" textAnchor="middle" fontSize="9.5" fontWeight={600} fill="#69879d" fontFamily={MONO}>
        AND2
      </text>
      <text x="492" y="240" textAnchor="middle" fontSize="9.5" fontWeight={600} fill="#69879d" fontFamily={MONO}>
        OR1
      </text>

      {/* junctions */}
      <JunctionDot x={92} y={88} on={a} />
      <JunctionDot x={118} y={116} on={b} />
      <JunctionDot x={242} y={102} on={p} />
      <JunctionDot x={296} y={214} on={cin} />

      {/* pins & probes */}
      <InputPin label="A" y={88} value={a} />
      <InputPin label="B" y={116} value={b} />
      <InputPin label="Cin" y={300} value={cin} />
      <OutputProbe y={102} label="S" value={sum ? 1 : 0} color={ORANGE} />
      <OutputProbe y={200} label="Co" value={cout ? 1 : 0} color={BLUE} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 4-bit ripple-carry adder                                            */
/* ------------------------------------------------------------------ */

interface Stage {
  i: number;
  a: Bit;
  b: Bit;
  cin: Bit;
  sum: Bit;
  cout: Bit;
}

function rippleStages(a: number, b: number): Stage[] {
  const stages: Stage[] = [];
  let c: Bit = 0;
  for (let i = 0; i < 4; i++) {
    const ai = ((a >> i) & 1) as Bit;
    const bi = ((b >> i) & 1) as Bit;
    const r = fullAdd(ai, bi, c);
    stages.push({ i, a: ai, b: bi, cin: c, sum: r.s, cout: r.c });
    c = r.c;
  }
  return stages;
}

function RippleAdderSvg({ a, b }: { a: number; b: number }) {
  const L = useL();
  const stages = rippleStages(a, b);
  const finalCarry = stages[3].cout;
  return (
    <svg viewBox="0 0 806 230" className="h-auto w-full" role="img" aria-label="4-bit ripple-carry adder block diagram">
      {stages.map((st) => {
        const X = 56 + st.i * 182;
        return (
          <g key={st.i}>
            {/* A input badge */}
            <text x={X + 34} y="14" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#48677d" fontFamily={MONO}>
              A{st.i}
            </text>
            <rect
              x={X + 20}
              y="20"
              width="28"
              height="22"
              rx="6"
              fill={st.a ? ORANGE : '#ffffff'}
              stroke={st.a ? ORANGE : '#c7d5df'}
              strokeWidth="1.2"
            />
            <text
              x={X + 34}
              y="35.5"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={st.a ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {st.a}
            </text>
            <line
              x1={X + 34}
              y1="42"
              x2={X + 34}
              y2="62"
              stroke={st.a ? ORANGE : WIRE_OFF}
              strokeWidth={st.a ? 2.4 : 1.6}
            />

            {/* B input badge */}
            <text x={X + 102} y="14" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#48677d" fontFamily={MONO}>
              B{st.i}
            </text>
            <rect
              x={X + 88}
              y="20"
              width="28"
              height="22"
              rx="6"
              fill={st.b ? ORANGE : '#ffffff'}
              stroke={st.b ? ORANGE : '#c7d5df'}
              strokeWidth="1.2"
            />
            <text
              x={X + 102}
              y="35.5"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={st.b ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {st.b}
            </text>
            <line
              x1={X + 102}
              y1="42"
              x2={X + 102}
              y2="62"
              stroke={st.b ? ORANGE : WIRE_OFF}
              strokeWidth={st.b ? 2.4 : 1.6}
            />

            {/* full-adder stage block */}
            <rect
              x={X}
              y="62"
              width="136"
              height="96"
              rx="12"
              fill={st.cout ? '#fff4ee' : '#ffffff'}
              stroke={st.cout ? ORANGE : '#c7d1da'}
              strokeWidth={st.cout ? 2 : 1.5}
            />
            <text x={X + 68} y="88" textAnchor="middle" fontSize="15" fontWeight={700} fill={INK} fontFamily={MONO}>
              FA{st.i}
            </text>
            <text x={X + 68} y="104" textAnchor="middle" fontSize="9" fontWeight={600} fill="#69879d" fontFamily={MONO}>
              A{st.i} + B{st.i} + C{st.i}
            </text>
            <text
              x={X + 68}
              y="132"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight={700}
              fill={st.cout ? '#c84016' : '#8fa4b5'}
              fontFamily={MONO}
            >
              Co = {st.cout}
            </text>

            {/* sum output */}
            <line
              x1={X + 68}
              y1="158"
              x2={X + 68}
              y2="182"
              stroke={st.sum ? ORANGE : WIRE_OFF}
              strokeWidth={st.sum ? 2.4 : 1.6}
            />
            <text x={X + 48} y="198" textAnchor="end" fontSize="10.5" fontWeight={700} fill="#48677d" fontFamily={MONO}>
              S{st.i}
            </text>
            <rect
              x={X + 54}
              y="182"
              width="28"
              height="24"
              rx="7"
              fill={st.sum ? ORANGE : '#ffffff'}
              stroke={st.sum ? ORANGE : '#c7d5df'}
              strokeWidth="1.3"
            />
            <text
              x={X + 68}
              y="198.5"
              textAnchor="middle"
              fontSize="12"
              fontWeight={700}
              fill={st.sum ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {st.sum}
            </text>

            {/* carry-in wire (from previous stage or C0 = 0) */}
            {st.i === 0 ? (
              <>
                <line x1="8" y1="110" x2="56" y2="110" stroke={WIRE_OFF} strokeWidth="1.8" />
                <text x="30" y="98" textAnchor="middle" fontSize="9.5" fontWeight={700} fill="#69879d" fontFamily={MONO}>
                  C0 = 0
                </text>
              </>
            ) : (
              <>
                <line
                  x1={X - 46}
                  y1="110"
                  x2={X - 6}
                  y2="110"
                  stroke={st.cin ? ORANGE : '#9bb1c2'}
                  strokeWidth={st.cin ? 3.2 : 1.8}
                />
                <polygon
                  points={`${X - 10},104 ${X - 10},116 ${X - 1},110`}
                  fill={st.cin ? ORANGE : '#9bb1c2'}
                />
                <text
                  x={X - 23}
                  y="99"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight={700}
                  fill={st.cin ? '#c84016' : '#69879d'}
                  fontFamily={MONO}
                >
                  C{st.i} = {st.cin}
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* final carry out */}
      <line
        x1="738"
        y1="110"
        x2="764"
        y2="110"
        stroke={finalCarry ? ORANGE : '#9bb1c2'}
        strokeWidth={finalCarry ? 3.2 : 1.8}
      />
      <polygon points="760,104 760,116 769,110" fill={finalCarry ? ORANGE : '#9bb1c2'} />
      <text x="777" y="88" textAnchor="middle" fontSize="11" fontWeight={700} fill={INK} fontFamily={MONO}>
        C4
      </text>
      <rect
        x="764"
        y="98"
        width="26"
        height="24"
        rx="7"
        fill={finalCarry ? ORANGE : '#ffffff'}
        stroke={finalCarry ? ORANGE : '#c7d5df'}
        strokeWidth="1.3"
      />
      <text
        x="777"
        y="114.5"
        textAnchor="middle"
        fontSize="12"
        fontWeight={700}
        fill={finalCarry ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {finalCarry}
      </text>
      <text x="6" y="224" fontSize="9.5" fontWeight={600} fill="#8fa4b5" fontFamily={MONO}>
        LSB
      </text>
      <text x="794" y="224" textAnchor="end" fontSize="9.5" fontWeight={600} fill="#8fa4b5" fontFamily={MONO}>
        MSB
      </text>
      <title>{L('4 位行波进位加法器', '4-bit ripple-carry adder', '4ビットリップルキャリー加算器', '4비트 리플 캐리 가산기')}</title>
    </svg>
  );
}

function BitTile({
  label,
  value,
  tone,
  onClick,
}: {
  label: string;
  value: Bit;
  tone: 'logic' | 'current';
  onClick: () => void;
}) {
  const on = value === 1;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      aria-label={label}
      className={cn(
        'flex flex-col items-center rounded-lg border px-1 py-1.5 transition-all active:scale-95',
        on
          ? tone === 'logic'
            ? 'border-transparent bg-logic text-white shadow-sm'
            : 'border-transparent bg-current text-white shadow-sm'
          : 'border-ink/15 bg-white text-ink/55 hover:border-ink/35',
      )}
    >
      <span className="font-mono text-[9.5px] font-bold leading-none opacity-85">{label}</span>
      <span className="mt-1 font-mono text-base font-bold leading-none">{value}</span>
    </button>
  );
}

function NumberControl({
  name,
  value,
  onChange,
  tone,
}: {
  name: string;
  value: number;
  onChange: (v: number) => void;
  tone: 'logic' | 'current';
}) {
  const L = useL();
  const accent = tone === 'logic' ? 'text-logic' : 'text-current';
  const stepBtn =
    'flex h-8 w-8 items-center justify-center rounded-lg border border-ink/12 bg-white text-ink/70 transition-colors hover:border-ink/30 hover:text-ink disabled:cursor-not-allowed disabled:opacity-35';
  return (
    <div className="rounded-xl border border-ink/10 bg-white/85 p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className={cn('font-mono text-sm font-extrabold', accent)}>{name}</span>
          <span className="font-mono text-[11px] text-ink/50">{toBits(value, 4)}₂</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className={stepBtn}
            onClick={() => onChange(Math.max(0, value - 1))}
            disabled={value <= 0}
            aria-label={`${name} − 1`}
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-7 text-center font-mono text-lg font-bold leading-none text-ink">{value}</span>
          <button
            type="button"
            className={stepBtn}
            onClick={() => onChange(Math.min(15, value + 1))}
            disabled={value >= 15}
            aria-label={`${name} + 1`}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
        {[3, 2, 1, 0].map((bit) => (
          <BitTile
            key={bit}
            label={`${name}${bit}`}
            value={(((value >> bit) & 1) as Bit)}
            tone={tone}
            onClick={() => onChange(value ^ (1 << bit))}
          />
        ))}
      </div>
      <input
        type="range"
        min={0}
        max={15}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn('mt-2.5', tone === 'logic' && 'range-logic', tone === 'current' && 'range-teal')}
        aria-label={L(`${name} 的数值（0–15）`, `${name} value (0–15)`, `${name} の値（0–15）`, `${name} 값 (0–15)`)}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Truth table                                                         */
/* ------------------------------------------------------------------ */

function TruthTable({ mode, a, b, cin }: { mode: AdderMode; a: Bit; b: Bit; cin: Bit }) {
  const L = useL();
  const full = mode === 'full';
  const rows = Array.from({ length: full ? 8 : 4 }, (_, k) => {
    const ra = full ? ((k >> 2) & 1) : ((k >> 1) & 1);
    const rb = full ? ((k >> 1) & 1) : (k & 1);
    const rc = full ? (k & 1) : 0;
    const res = full ? fullAdd(ra, rb, rc) : { p: 0 as Bit, ...halfAdd(ra, rb) };
    const current = ra === a && rb === b && (!full || rc === cin);
    return { ra, rb, rc, ...res, current };
  });

  const th = 'px-2 pb-2 font-semibold';
  const td = 'border-t border-ink/[0.07] px-2 py-1.5';

  return (
    <div className="overflow-x-auto">
      <table className={cn('w-full border-separate border-spacing-0 text-center font-mono text-[11px]', full ? 'min-w-[480px]' : 'min-w-[320px]')}>
        <thead>
          <tr className="text-[10px] uppercase tracking-wider text-ink/45">
            <th className={th}>A</th>
            <th className={th}>B</th>
            {full ? <th className={th}>Cin</th> : null}
            {full ? <th className={cn(th, 'text-logic-dark/70')}>P = A⊕B</th> : null}
            <th className={cn(th, 'text-signal-dark/70')}>S</th>
            <th className={cn(th, 'text-logic-dark/70')}>Co</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, k) => (
            <tr key={k} className={cn(r.current && 'bg-signal-soft/70')}>
              <td className={cn(td, 'relative font-semibold', r.current ? 'text-signal-dark' : 'text-ink/65')}>
                {r.current ? <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[9px]">●</span> : null}
                {r.ra}
              </td>
              <td className={cn(td, r.current ? 'font-bold text-ink' : 'text-ink/65')}>{r.rb}</td>
              {full ? <td className={cn(td, r.current ? 'font-bold text-ink' : 'text-ink/65')}>{r.rc}</td> : null}
              {full ? (
                <td className={td}>
                  <BitCell on={r.p === 1} tone="logic">
                    {r.p}
                  </BitCell>
                </td>
              ) : null}
              <td className={td}>
                <BitCell on={r.s === 1} tone="signal">
                  {r.s}
                </BitCell>
              </td>
              <td className={td}>
                <BitCell on={r.c === 1} tone="logic">
                  {r.c}
                </BitCell>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-[10.5px] leading-relaxed text-ink/45">
        {full
          ? L(
              '高亮行 = 当前 A、B、Cin 组合；P 列是中间节点 A⊕B，S = P⊕Cin，Co = AB + Cin·P。',
              'Highlighted row = current A, B, Cin; P is the intermediate node A⊕B, S = P⊕Cin and Co = AB + Cin·P.',
              'ハイライト行 = 現在の A、B、Cin。P 列は中間ノード A⊕B で、S = P⊕Cin、Co = AB + Cin·P です。',
              '강조된 행 = 현재 A, B, Cin. P 열은 중간 노드 A⊕B이며 S = P⊕Cin, Co = AB + Cin·P입니다.',
            )
          : L(
              '高亮行 = 当前 A、B 组合：S 只在 A、B 不同时为 1，Co 只在 A、B 同时为 1 时为 1。',
              'Highlighted row = current A, B: S is 1 only when A and B differ, Co is 1 only when both are 1.',
              'ハイライト行 = 現在の A、B。S は A と B が異なるときだけ 1、Co は両方が 1 のときだけ 1 になります。',
              '강조된 행 = 현재 A, B. S는 A와 B가 다를 때만 1이고, Co는 둘 다 1일 때만 1입니다.',
            )}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main lab                                                            */
/* ------------------------------------------------------------------ */

const PRESETS: { a: number; b: number }[] = [
  { a: 9, b: 7 },
  { a: 15, b: 1 },
  { a: 8, b: 8 },
  { a: 6, b: 3 },
];

export default function AdderLab(_props: LabProps) {
  const L = useL();
  const [mode, setMode] = useState<AdderMode>('half');
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  const [cin, setCin] = useState(true);
  const [a4, setA4] = useState(9);
  const [b4, setB4] = useState(7);

  const full = mode === 'full';
  const aBit: Bit = a ? 1 : 0;
  const bBit: Bit = b ? 1 : 0;
  const cinBit: Bit = full ? (cin ? 1 : 0) : 0;
  const res = full ? fullAdd(aBit, bBit, cinBit) : { p: 0 as Bit, ...halfAdd(aBit, bBit) };
  const sum = res.s;
  const cout = res.c;
  const p = res.p;

  const stages = rippleStages(a4, b4);
  const carry4 = stages[3].cout;
  const sum4 = (a4 + b4) & 15;
  const total = a4 + b4;
  const totalBits = toBits(total, 5);

  const reset = () => {
    setMode('half');
    setA(true);
    setB(false);
    setCin(true);
    setA4(9);
    setB4(7);
  };

  return (
    <LabFrame>
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-paper-50 to-white px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <div className="eyebrow">{L('半加器 / 全加器 · 组合逻辑加法', 'Half & full adders · combinational addition', '半加算器・全加算器 · 組合せ論理の加算', '반가산기 / 전가산기 · 조합 논리 덧셈')}</div>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
            {L('把二进制位相加：求和 S 与进位 Co', 'Add binary bits: sum S and carry Co', '2進ビットを加算し、和 S と桁上げ Co を生成', '2진 비트를 더해 합 S와 캐리 Co 생성')}
          </h3>
          <p className="mt-1 max-w-3xl text-xs leading-relaxed text-ink/55">
            {L(
              'S 是本位和（输入中 1 的个数为奇数时 S = 1），Co 是向高位的进位（至少两个输入为 1 时 Co = 1）。全加器多了一个进位输入 Cin，因此可以把多个全加器串联起来做多位加法。',
              'S is the sum bit (1 when an odd number of inputs are 1) and Co is the carry to the next bit (1 when at least two inputs are 1). A full adder adds a carry-in Cin, so full adders can be chained into multi-bit adders.',
              'S は本位の和（入力の 1 が奇数個のとき 1）、Co は上位への桁上げ（2 つ以上の入力が 1 のとき 1）です。全加算器は桁上げ入力 Cin を持つため、多ビット加算器へ連結できます。',
              'S는 본위 합(입력 중 1의 개수가 홀수일 때 1)이고 Co는 윗자리로의 캐리(입력 중 두 개 이상이 1일 때 1)입니다. 전가산기는 캐리 입력 Cin이 있어 여러 개를 연결해 다비트 가산기를 만들 수 있습니다.',
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-ink/75 shadow-sm transition-all hover:border-ink/35 hover:text-ink active:scale-95"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {L('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      <div className="grid gap-4 bg-paper-50 p-4 sm:p-5 lg:grid-cols-12">
        {/* mode switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-12">
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { value: 'half', label: L('半加器 · 2 输入', 'Half adder · 2 inputs', '半加算器 · 2入力', '반가산기 · 2입력') },
              { value: 'full', label: L('全加器 · 含 Cin', 'Full adder · with Cin', '全加算器 · Cin 付き', '전가산기 · Cin 포함') },
            ]}
          />
          <span className="font-mono text-[11px] text-ink/45">
            {full ? 'A + B + Cin → S, Co' : 'A + B → S, Co'}
          </span>
        </div>

        {/* ---------------- left: schematic ---------------- */}
        <div className="space-y-4 lg:col-span-7">
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">
                {full
                  ? L('门级原理图：两个异或门 + 两个与门 + 一个或门', 'Gate-level schematic: 2 XOR + 2 AND + 1 OR', 'ゲート回路図：XOR 2 個 + AND 2 個 + OR 1 個', '게이트 회로도: XOR 2개 + AND 2개 + OR 1개')
                  : L('门级原理图：一个异或门 + 一个与门', 'Gate-level schematic: 1 XOR + 1 AND', 'ゲート回路図：XOR 1 個 + AND 1 個', '게이트 회로도: XOR 1개 + AND 1개')}
              </h4>
              <StatusPill tone={sum || cout ? 'good' : 'neutral'}>
                S = {sum} · Co = {cout}
              </StatusPill>
            </div>
            {full ? <FullAdderSchematic a={a} b={b} cin={cin} /> : <HalfAdderSchematic a={a} b={b} />}
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1 w-5 rounded-full" style={{ background: ORANGE }} />
                {L('橙色线 = 逻辑 1', 'Orange wire = logic 1', 'オレンジ線 = 論理 1', '주황 선 = 논리 1')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1 w-5 rounded-full" style={{ background: WIRE_OFF }} />
                {L('灰色线 = 逻辑 0', 'Grey wire = logic 0', '灰色線 = 論理 0', '회색 선 = 논리 0')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-ink/40" />
                {L('圆点 = 导线相连', 'Dot = connected junction', '点 = 接続された分岐', '점 = 연결된 분기')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1 w-5 rounded-full bg-current" />
                {L('白隙 = 跨线不相连', 'White gap = wire crossing, not connected', '白い隙間 = 交差（非接続）', '흰 간격 = 교차(비연결)')}
              </span>
            </div>
          </section>

          {/* truth table */}
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-[13px] font-bold text-ink">
                  {L('真值表（高亮行 = 当前输入）', 'Truth table (highlighted row = current inputs)', '真理値表（ハイライト行 = 現在の入力）', '진리표 (강조된 행 = 현재 입력)')}
                </h4>
                <p className="mt-0.5 text-[11px] text-ink/50">
                  {full
                    ? L('全加器共 8 种输入组合；改变 A、B、Cin 观察 S 与 Co 如何跟随。', 'A full adder has 8 input combinations; change A, B, Cin and watch S and Co follow.', '全加算器には 8 通りの入力組合せがあります。A、B、Cin を変えて S と Co の変化を観察しましょう。', '전가산기는 8가지 입력 조합이 있습니다. A, B, Cin을 바꾸며 S와 Co의 변화를 관찰하세요.')
                    : L('半加器共 4 种输入组合；改变 A、B 观察 S 与 Co 如何跟随。', 'A half adder has 4 input combinations; change A and B and watch S and Co follow.', '半加算器には 4 通りの入力組合せがあります。A、B を変えて S と Co の変化を観察しましょう。', '반가산기는 4가지 입력 조합이 있습니다. A, B를 바꾸며 S와 Co의 변화를 관찰하세요.')}
                </p>
              </div>
              <StatusPill tone="neutral">
                A={aBit} · B={bBit}
                {full ? ` · Cin=${cinBit}` : ''}
              </StatusPill>
            </div>
            <TruthTable mode={mode} a={aBit} b={bBit} cin={cinBit} />
          </section>
        </div>

        {/* ---------------- right: controls & expressions ---------------- */}
        <div className="space-y-4 lg:col-span-5">
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <h4 className="text-[13px] font-bold text-ink">{L('输入电平与输出指示', 'Inputs & output indicators', '入力レベルと出力表示', '입력 레벨과 출력 표시')}</h4>

            <div className="mt-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-ink/55">
                  {L('输入位（点击翻转 0 / 1）', 'Input bits (click to flip 0 / 1)', '入力ビット（クリックで 0 / 1 反転）', '입력 비트 (클릭하여 0 / 1 반전)')}
                </span>
                <span className="font-mono text-[10.5px] text-ink/60">
                  {full ? `A=${aBit} B=${bBit} Cin=${cinBit}` : `A=${aBit} B=${bBit}`}
                </span>
              </div>
              <div className="flex items-stretch gap-2">
                <PinTile label="A" level={aBit} tone="signal" onClick={() => setA(!a)} />
                <PinTile label="B" level={bBit} tone="logic" onClick={() => setB(!b)} />
                {full ? <PinTile label="Cin" level={cin ? 1 : 0} tone="current" onClick={() => setCin(!cin)} /> : null}
              </div>
              {!full ? (
                <p className="mt-2 text-[10.5px] leading-relaxed text-ink/45">
                  {L(
                    '半加器没有进位输入，只处理两个位的相加；需要接收低位进位时切换到全加器。',
                    'A half adder has no carry-in and adds only two bits; switch to the full adder when a carry from a lower bit must be accepted.',
                    '半加算器には桁上げ入力がなく 2 ビットだけを加算します。下位からの桁上げを受ける場合は全加算器に切り替えます。',
                    '반가산기에는 캐리 입력이 없어 두 비트만 더합니다. 아랫자리 캐리를 받아야 하면 전가산기로 전환하세요.',
                  )}
                </p>
              ) : null}
            </div>

            <div className="mt-4 border-t border-ink/[0.07] pt-3">
              <div className="mb-2 text-[11px] font-semibold text-ink/55">
                {L('输出（LED 亮 = 逻辑 1）', 'Outputs (LED on = logic 1)', '出力（LED 点灯 = 論理 1）', '출력 (LED 점등 = 논리 1)')}
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <OutputTile
                  label="S"
                  level={sum}
                  color={ORANGE}
                  sub={L('本位和（Sum）', 'Sum bit', '本位の和（Sum）', '본위 합 (Sum)')}
                />
                <OutputTile
                  label="Co"
                  level={cout}
                  color={BLUE}
                  sub={L('向高位的进位（Carry out）', 'Carry out', '上位への桁上げ（Carry out）', '윗자리 캐리 (Carry out)')}
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <h4 className="text-[13px] font-bold text-ink">{L('逻辑表达式与实时代入', 'Boolean expressions & live substitution', '論理式とリアルタイム代入', '논리식과 실시간 대입')}</h4>

            <div className="mt-3 space-y-2.5">
              <div className="rounded-xl border border-ink/10 bg-ink/[0.03] p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[12.5px] font-bold text-ink">
                    {full ? 'S = A ⊕ B ⊕ Cin' : 'S = A ⊕ B'}
                  </span>
                  <span className={cn('font-mono text-lg font-bold leading-none', sum ? 'text-signal-dark' : 'text-ink/35')}>S = {sum}</span>
                </div>
                <div className="mt-1.5 rounded-lg bg-white/85 px-2.5 py-1.5 font-mono text-[11.5px] leading-relaxed text-ink/70">
                  {full
                    ? `= ${aBit} ⊕ ${bBit} ⊕ ${cinBit} = ${p} ⊕ ${cinBit} = ${sum}`
                    : `= ${aBit} ⊕ ${bBit} = ${sum}`}
                </div>
              </div>

              <div className="rounded-xl border border-ink/10 bg-ink/[0.03] p-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[12.5px] font-bold text-ink">
                    {full ? 'Co = AB + Cin·(A ⊕ B)' : 'Co = A·B'}
                  </span>
                  <span className={cn('font-mono text-lg font-bold leading-none', cout ? 'text-logic' : 'text-ink/35')}>Co = {cout}</span>
                </div>
                <div className="mt-1.5 rounded-lg bg-white/85 px-2.5 py-1.5 font-mono text-[11.5px] leading-relaxed text-ink/70">
                  {full
                    ? `= ${aBit}·${bBit} + ${cinBit}·(${aBit}⊕${bBit}) = ${aBit & bBit} + ${cinBit}·${p} = ${cout}`
                    : `= ${aBit}·${bBit} = ${cout}`}
                </div>
              </div>
            </div>

            {full ? (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { k: 'P = A⊕B', v: p, tone: 'text-logic' },
                  { k: 'AB', v: aBit & bBit, tone: 'text-ink' },
                  { k: 'Cin·P', v: cinBit & p, tone: 'text-current-dark' },
                ].map((item) => (
                  <div key={item.k} className="rounded-lg border border-ink/10 bg-white/80 px-2 py-1.5 text-center">
                    <div className="font-mono text-[9.5px] font-semibold text-ink/45">{item.k}</div>
                    <div className={cn('mt-0.5 font-mono text-base font-bold leading-none', item.v ? item.tone : 'text-ink/30')}>{item.v}</div>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="mt-3 rounded-xl border border-current/20 bg-current-soft/40 p-3">
              <p className="text-[11px] leading-relaxed text-ink/65">
                {full
                  ? L(
                      '为什么是全加器：S 是两个异或门级联得到的“奇偶校验”结果；Co 的或门把两种进位情况合并——A、B 本身都为 1（AB），或 A、B 恰有一个为 1 且来了低位进位（Cin·(A⊕B)）。',
                      'Why it works: cascading two XOR gates makes S an odd-parity function, while the OR gate merges the two ways a carry is produced — both A and B are 1 (AB), or exactly one of A, B is 1 and a carry-in arrives (Cin·(A⊕B)).',
                      '原理：XOR を 2 段にすると S は奇数パリティになり、OR ゲートは桁上げが生じる 2 通り（A、B がともに 1 の AB、または A、B の片方だけが 1 で下位からの桁上げが来た Cin·(A⊕B)）をまとめます。',
                      '원리: XOR 두 개를 직렬로 연결하면 S는 홀수 패리티가 되고, OR 게이트는 캐리가 발생하는 두 경우(A, B가 모두 1인 AB, 또는 A, B 중 하나만 1이고 캐리 입력이 들어온 Cin·(A⊕B))를 합칩니다.',
                    )
                  : L(
                      '为什么叫半加器：它只能算 A + B，不能接收低位送来的进位，因此无法单独级联成多位加法器；加上 Cin 与第二级异或、与门和或门后就成为全加器。',
                      'Why "half": it adds A + B only and cannot accept a carry from a lower bit, so it cannot be chained alone into a multi-bit adder; adding Cin plus a second XOR, AND, and OR turns it into a full adder.',
                      '「半」加算器と呼ばれる理由：A + B のみを計算し、下位からの桁上げを受け取れないため、単独では多ビット加算器に連結できません。Cin と 2 段目の XOR・AND・OR を加えると全加算器になります。',
                      '"반"가산기인 이유: A + B만 계산하고 아랫자리에서 오는 캐리를 받을 수 없어 단독으로 다비트 가산기를 만들 수 없습니다. Cin과 두 번째 XOR, AND, OR를 추가하면 전가산기가 됩니다.',
                    )}
              </p>
            </div>
          </section>
        </div>

        {/* ---------------- 4-bit ripple-carry adder ---------------- */}
        <section className="rounded-2xl border border-ink/10 bg-white/75 p-4 lg:col-span-12">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-[13px] font-bold text-ink">
                {L('4 位行波进位加法器：把 4 个全加器首尾串联', '4-bit ripple-carry adder: four full adders in a chain', '4ビットリップルキャリー加算器：全加算器 4 個を連結', '4비트 리플 캐리 가산기: 전가산기 4개 연결')}
              </h4>
              <p className="mt-0.5 max-w-3xl text-[11px] leading-relaxed text-ink/50">
                {L(
                  '低位全加器的进位输出接到相邻高位的进位输入，进位像波浪一样从最低位逐级传到最高位（C0 → C1 → C2 → C3 → C4）。',
                  'Each stage feeds its carry-out into the next higher stage, so the carry ripples from the least significant bit up to the most significant bit (C0 → C1 → C2 → C3 → C4).',
                  '下位の全加算器の桁上げ出力を隣の上位の桁上げ入力へ接続し、桁上げが最下位から最上位へ波のように伝わります（C0 → C1 → C2 → C3 → C4）。',
                  '아랫단 전가산기의 캐리 출력을 바로 위 단의 캐리 입력에 연결해, 캐리가 최하위 비트에서 최상위 비트로 차례로 전파됩니다(C0 → C1 → C2 → C3 → C4).',
                )}
              </p>
            </div>
            <StatusPill tone={carry4 ? 'good' : 'neutral'}>
              {carry4
                ? L(`产生进位 C4 = 1：${a4} + ${b4} = ${total}`, `Carry out C4 = 1: ${a4} + ${b4} = ${total}`, `桁上げ C4 = 1：${a4} + ${b4} = ${total}`, `캐리 C4 = 1: ${a4} + ${b4} = ${total}`)
                : L(`无进位 C4 = 0：${a4} + ${b4} = ${total}`, `No carry C4 = 0: ${a4} + ${b4} = ${total}`, `桁上げなし C4 = 0：${a4} + ${b4} = ${total}`, `캐리 없음 C4 = 0: ${a4} + ${b4} = ${total}`)}
            </StatusPill>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* diagram + readouts */}
            <div className="lg:col-span-8">
              <div className="rounded-xl border border-ink/10 bg-paper-50/80 p-2 sm:p-3">
                <RippleAdderSvg a={a4} b={b4} />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <Readout
                  label="A"
                  value={toBits(a4, 4)}
                  tone="logic"
                  hint={L(`十进制 ${a4}`, `decimal ${a4}`, `10進 ${a4}`, `10진수 ${a4}`)}
                />
                <Readout
                  label="B"
                  value={toBits(b4, 4)}
                  tone="teal"
                  hint={L(`十进制 ${b4}`, `decimal ${b4}`, `10進 ${b4}`, `10진수 ${b4}`)}
                />
                <Readout
                  label={L('和 S3–S0', 'Sum S3–S0', '和 S3–S0', '합 S3–S0')}
                  value={toBits(sum4, 4)}
                  tone="signal"
                  hint={L(`十进制 ${sum4}（4 位）`, `decimal ${sum4} (4 bits)`, `10進 ${sum4}（4ビット）`, `10진수 ${sum4} (4비트)`)}
                />
                <Readout
                  label={L('进位 C4', 'Carry C4', '桁上げ C4', '캐리 C4')}
                  value={String(carry4)}
                  tone="ink"
                  hint={carry4 ? L('进位输出有效', 'carry out active', '桁上げ出力有効', '캐리 출력 유효') : L('进位输出无效', 'carry out inactive', '桁上げ出力なし', '캐리 출력 없음')}
                />
              </div>

              {/* live addition equation */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ink/10 bg-ink/[0.03] px-3 py-2.5">
                <div className="font-mono text-[12px] leading-relaxed text-ink/60">
                  {toBits(a4, 4)}₂ + {toBits(b4, 4)}₂ ={' '}
                  <span className="font-bold text-ink">
                    {totalBits[0] === '1' ? <span className="text-signal-dark">1 </span> : null}
                    {totalBits.slice(1)}
                  </span>
                  <span className="text-ink/40">₂</span>
                </div>
                <div className="font-mono text-[12px] font-bold text-ink">
                  {a4} + {b4} = <span className="text-signal-dark">{total}</span>
                  <span className="ml-1.5 text-[10.5px] font-semibold text-ink/45">
                    ({carry4 ? `C4·16 + S = ${carry4 * 16} + ${sum4}` : `C4·16 + S = 0 + ${sum4}`})
                  </span>
                </div>
              </div>
            </div>

            {/* number inputs */}
            <div className="space-y-3 lg:col-span-4">
              <NumberControl name="A" value={a4} onChange={setA4} tone="logic" />
              <NumberControl name="B" value={b4} onChange={setB4} tone="current" />

              <div className="rounded-xl border border-ink/10 bg-white/85 p-3">
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                  {L('快速示例（观察进位链）', 'Quick presets (watch the carry chain)', 'クイック例（桁上げの連鎖を観察）', '빠른 예시 (캐리 체인 관찰)')}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {PRESETS.map((pr) => {
                    const active = pr.a === a4 && pr.b === b4;
                    return (
                      <button
                        key={`${pr.a}-${pr.b}`}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setA4(pr.a);
                          setB4(pr.b);
                        }}
                        className={cn(
                          'rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold transition-all active:scale-95',
                          active
                            ? 'border-transparent bg-ink text-paper-50 shadow-sm'
                            : 'border-ink/12 bg-white text-ink/60 hover:border-ink/30 hover:text-ink',
                        )}
                      >
                        {pr.a} + {pr.b}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-ink/50">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-1 w-4 rounded-full" style={{ background: ORANGE }} />
                    {L('橙色 = 该位或进位为 1', 'Orange = bit or carry is 1', 'オレンジ = ビットまたは桁上げが 1', '주황 = 비트 또는 캐리가 1')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-1 w-4 rounded-full" style={{ background: '#9bb1c2' }} />
                    {L('灰色 = 进位为 0', 'Grey = carry is 0', '灰色 = 桁上げが 0', '회색 = 캐리가 0')}
                  </span>
                </div>
                <p className="mt-2 text-[10.5px] leading-relaxed text-ink/50">
                  {L(
                    '最低位 FA0 的 C0 固定为 0；每一级算出本位和 S 与进位 Co，并把 Co 送到左边标记的下一级进位输入 C1、C2、C3，最后一级输出 C4。',
                    'The LSB stage FA0 has C0 tied to 0; every stage computes its sum bit S and carry Co, passes Co to the next stage as C1, C2 or C3, and the last stage produces C4.',
                    '最下位 FA0 の C0 は 0 に固定されます。各段は和 S と桁上げ Co を計算し、Co を次の段の C1、C2、C3 へ渡し、最後の段が C4 を出力します。',
                    '최하위 FA0의 C0는 0으로 고정됩니다. 각 단은 합 S와 캐리 Co를 계산해 Co를 다음 단의 C1, C2, C3로 넘기고, 마지막 단이 C4를 출력합니다.',
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LabFrame>
  );
}
