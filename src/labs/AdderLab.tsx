import { useState } from 'react';
import { RotateCcw, Minus, Plus } from 'lucide-react';
import { cn, clamp, toBits } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import { LabFrame, Segmented, StatusPill } from '../components/lab/ui';
import type { LabProps } from './types';

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";
const ORANGE = '#ee5b2b';
const TEAL = '#0b7d79';
const BLUE = '#3d5bd9';
const IDLE = '#c3ced7';
const GATE = '#233746';
const HALO = '#fcfbf8';

type Bit = 0 | 1;

/* ------------------------------------------------------------------ */
/* Small UI pieces                                                     */
/* ------------------------------------------------------------------ */

function BitToggle({
  label,
  level,
  tone,
  onClick,
}: {
  label: string;
  level: Bit;
  tone: 'logic' | 'teal';
  onClick: () => void;
}) {
  const L = useL();
  const on = level === 1;
  const toneCls = tone === 'teal' ? 'bg-current' : 'bg-logic';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        'flex min-w-[3.6rem] flex-1 flex-col items-center rounded-xl border px-2 py-2.5 transition-all active:scale-95',
        on
          ? cn(toneCls, 'border-transparent text-white shadow-md')
          : 'border-ink/15 bg-white text-ink/55 hover:border-ink/35',
      )}
    >
      <span className="font-mono text-[11.5px] font-bold leading-none">{label}</span>
      <span className="mt-1.5 font-mono text-2xl font-bold leading-none">{level}</span>
      <span className={cn('mt-1.5 text-[9px] font-semibold leading-none', on ? 'text-white/85' : 'text-ink/40')}>
        {on ? L('高电平', 'HIGH', 'High', 'High') : L('低电平', 'LOW', 'Low', 'Low')}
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
        <span
          className={cn('font-mono text-2xl font-bold leading-none', !on && 'text-ink/30')}
          style={on ? { color } : undefined}
        >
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

/* ------------------------------------------------------------------ */
/* SVG gate-level helpers                                              */
/* ------------------------------------------------------------------ */

function Wire({ d, v }: { d: string; v: number }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={v ? ORANGE : IDLE}
      strokeWidth={v ? 2.7 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function Halo({ d }: { d: string }) {
  return <path d={d} fill="none" stroke={HALO} strokeWidth={7.5} strokeLinecap="round" />;
}

function Dot({ cx, cy, v }: { cx: number; cy: number; v: number }) {
  return <circle cx={cx} cy={cy} r="3.3" fill={v ? ORANGE : '#9fb0bd'} />;
}

function XorGate({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M ${x + 14} ${y} Q ${x + 40} ${y + 24} ${x + 70} ${y + 24} Q ${x + 40} ${y + 48} ${x + 14} ${y + 48} Q ${x + 28} ${y + 24} ${x + 14} ${y} Z`}
        fill="#ffffff"
        stroke={GATE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d={`M ${x + 5} ${y} Q ${x + 23} ${y + 24} ${x + 5} ${y + 48}`}
        fill="none"
        stroke={GATE}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  );
}

function AndGate({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M ${x} ${y} L ${x + 30} ${y} A 24 24 0 0 1 ${x + 30} ${y + 48} L ${x} ${y + 48} Z`}
      fill="#ffffff"
      stroke={GATE}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  );
}

function OrGate({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M ${x} ${y} Q ${x + 34} ${y + 2} ${x + 64} ${y + 24} Q ${x + 34} ${y + 46} ${x} ${y + 48} Q ${x + 14} ${y + 24} ${x} ${y} Z`}
      fill="#ffffff"
      stroke={GATE}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  );
}

function LogicNode({ cx, cy, value, label }: { cx: number; cy: number; value: number; label: string }) {
  const on = value === 1;
  return (
    <g>
      <text x={cx - 20} y={cy + 4} textAnchor="end" fontSize="11.5" fontWeight={700} fill="#2b4152" fontFamily={MONO}>
        {label}
      </text>
      <rect
        x={cx - 13}
        y={cy - 11}
        width="26"
        height="22"
        rx="6"
        fill={on ? ORANGE : '#ffffff'}
        stroke={on ? ORANGE : '#c7d5df'}
        strokeWidth="1.3"
      />
      <text
        x={cx}
        y={cy + 4}
        textAnchor="middle"
        fontSize="12.5"
        fontWeight={700}
        fill={on ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {value}
      </text>
    </g>
  );
}

function OutputBit({
  cx,
  cy,
  value,
  label,
  color,
}: {
  cx: number;
  cy: number;
  value: number;
  label: string;
  color: string;
}) {
  const on = value === 1;
  return (
    <g>
      <text x={cx} y={cy - 20} textAnchor="middle" fontSize="11.5" fontWeight={700} fill="#2b4152" fontFamily={MONO}>
        {label}
      </text>
      <rect
        x={cx - 15}
        y={cy - 13}
        width="30"
        height="26"
        rx="8"
        fill={on ? color : '#ffffff'}
        stroke={on ? color : '#c7d5df'}
        strokeWidth="1.3"
      />
      <text
        x={cx}
        y={cy + 4.5}
        textAnchor="middle"
        fontSize="13"
        fontWeight={700}
        fill={on ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {value}
      </text>
      {on ? <circle cx={cx + 34} cy={cy} r="15" fill={color} opacity="0.2" /> : null}
      <circle
        cx={cx + 34}
        cy={cy}
        r="8"
        fill={on ? '#ff6a3d' : '#d7d3c8'}
        stroke={on ? '#ffb38f' : '#b9b3a5'}
        strokeWidth="1.5"
      />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Half adder schematic                                                */
/* ------------------------------------------------------------------ */

function HalfAdderSchematic({ a, b, s, co }: { a: number; b: number; s: number; co: number }) {
  return (
    <svg viewBox="0 0 600 260" className="h-auto w-full" role="img" aria-label="Half adder logic schematic">
      {/* B */}
      <Wire d="M 65 90 L 132 90" v={b} />
      {/* B branch to AND (upper input) */}
      <Wire d="M 100 90 L 100 174 L 116 174" v={b} />
      {/* A */}
      <Wire d="M 65 66 L 132 66" v={a} />
      {/* A branch crosses B with a small gap */}
      <Halo d="M 84 85 L 84 95" />
      <Wire d="M 84 66 L 84 198 L 116 198" v={a} />
      <Dot cx={84} cy={66} v={a} />
      <Dot cx={100} cy={90} v={b} />

      {/* gates */}
      <XorGate x={130} y={54} />
      <AndGate x={130} y={162} />
      <text x={165} y={118} textAnchor="middle" fontSize="8.6" letterSpacing="1.2" fill="#8ba0b1" fontFamily={MONO}>
        XOR
      </text>
      <text x={158} y={224} textAnchor="middle" fontSize="8.6" letterSpacing="1.2" fill="#8ba0b1" fontFamily={MONO}>
        AND
      </text>

      {/* outputs */}
      <Wire d="M 200 78 L 533 78" v={s} />
      <Wire d="M 170 236 L 533 186 L 533 186" v={co} />
      <OutputBit cx={548} cy={78} value={s} label="S" color={ORANGE} />
      <OutputBit cx={548} cy={186} value={co} label="Co" color={TEAL} />

      {/* input nodes */}
      <LogicNode cx={52} cy={66} value={a} label="A" />
      <LogicNode cx={52} cy={90} value={b} label="B" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Full adder schematic                                                */
/* ------------------------------------------------------------------ */

function FullAdderSchematic({
  a,
  b,
  c,
  s,
  co,
}: {
  a: number;
  b: number;
  c: number;
  s: number;
  co: number;
}) {
  const p = a ^ b;
  const ab = a & b;
  const cp = c & p;
  return (
    <svg viewBox="0 0 600 330" className="h-auto w-full" role="img" aria-label="Full adder logic schematic">
      {/* Cin wire: bottom -> up to XOR2 lower input, taps to AND2 */}
      <Wire d="M 65 286 L 288 286 L 288 90 L 326 90" v={c} />
      <Wire d="M 288 226 L 310 226" v={c} />
      <Dot cx={288} cy={226} v={c} />

      {/* B wires */}
      <Wire d="M 65 90 L 132 90" v={b} />
      <Wire d="M 100 90 L 100 224 L 116 224" v={b} />
      <Dot cx={100} cy={90} v={b} />

      {/* A wires (crosses B with a gap) */}
      <Wire d="M 65 66 L 132 66" v={a} />
      <Halo d="M 78 85 L 78 95" />
      <Wire d="M 78 66 L 78 248 L 116 248" v={a} />
      <Dot cx={78} cy={66} v={a} />

      {/* P = A xor B */}
      <Wire d="M 186 78 L 270 78 L 270 66 L 326 66" v={p} />
      <Halo d="M 281 202 L 295 202" />
      <Wire d="M 246 78 L 246 202 L 310 202" v={p} />
      <Dot cx={246} cy={78} v={p} />

      {/* AND1 output: routed below AND2 to OR lower input (crosses Cin with a gap) */}
      <Halo d="M 281 272 L 295 272" />
      <Wire d="M 170 236 L 200 236 L 200 272 L 426 272 L 426 222 L 447 222" v={ab} />

      {/* AND2 output to OR upper input */}
      <Wire d="M 364 212 L 408 212 L 408 198 L 447 198" v={cp} />

      {/* gates */}
      <XorGate x={116} y={54} />
      <XorGate x={310} y={54} />
      <AndGate x={116} y={212} />
      <AndGate x={310} y={190} />
      <OrGate x={438} y={186} />
      <text x={153} y={118} textAnchor="middle" fontSize="8.6" letterSpacing="1.2" fill="#8ba0b1" fontFamily={MONO}>
        XOR
      </text>
      <text x={347} y={118} textAnchor="middle" fontSize="8.6" letterSpacing="1.2" fill="#8ba0b1" fontFamily={MONO}>
        XOR
      </text>
      <text x={144} y={274} textAnchor="middle" fontSize="8.6" letterSpacing="1.2" fill="#8ba0b1" fontFamily={MONO}>
        AND
      </text>
      <text x={338} y={252} textAnchor="middle" fontSize="8.6" letterSpacing="1.2" fill="#8ba0b1" fontFamily={MONO}>
        AND
      </text>
      <text x={470} y={248} textAnchor="middle" fontSize="8.6" letterSpacing="1.2" fill="#8ba0b1" fontFamily={MONO}>
        OR
      </text>
      <text x={222} y={69} textAnchor="middle" fontSize="8.6" fill="#69879d" fontFamily={MONO}>
        P = A⊕B
      </text>

      {/* outputs */}
      <Wire d="M 380 78 L 533 78" v={s} />
      <Wire d="M 502 210 L 533 210" v={co} />
      <OutputBit cx={548} cy={78} value={s} label="S" color={ORANGE} />
      <OutputBit cx={548} cy={210} value={co} label="Co" color={TEAL} />

      {/* inputs */}
      <LogicNode cx={52} cy={66} value={a} label="A" />
      <LogicNode cx={52} cy={90} value={b} label="B" />
      <LogicNode cx={52} cy={286} value={c} label="Cin" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 4-bit ripple-carry diagram                                          */
/* ------------------------------------------------------------------ */

function NibbleInput({
  name,
  value,
  onChange,
  tone,
}: {
  name: string;
  value: number;
  onChange: (next: number) => void;
  tone: 'logic' | 'teal';
}) {
  const L = useL();
  const toneCls = tone === 'teal' ? 'bg-current' : 'bg-logic';
  const textCls = tone === 'teal' ? 'text-current-dark' : 'text-logic-dark';
  return (
    <div className="rounded-xl border border-ink/10 bg-white/80 p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className={cn('font-mono text-sm font-bold', textCls)}>{name}</span>
          <span className={cn('font-mono text-2xl font-bold leading-none', textCls)}>{value}</span>
          <span className="font-mono text-[10.5px] text-ink/45">= {toBits(value, 4)}₂</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={`${name} - 1`}
            onClick={() => onChange(clamp(value - 1, 0, 15))}
            disabled={value === 0}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-ink/15 bg-white text-ink/70 transition-colors hover:border-ink/35 disabled:opacity-30"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label={`${name} + 1`}
            onClick={() => onChange(clamp(value + 1, 0, 15))}
            disabled={value === 15}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-ink/15 bg-white text-ink/70 transition-colors hover:border-ink/35 disabled:opacity-30"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
        {[3, 2, 1, 0].map((bit) => {
          const on = ((value >> bit) & 1) === 1;
          return (
            <button
              key={bit}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(value ^ (1 << bit))}
              className={cn(
                'flex flex-col items-center rounded-lg border py-1.5 transition-all active:scale-95',
                on
                  ? cn(toneCls, 'border-transparent text-white shadow-sm')
                  : 'border-ink/15 bg-white text-ink/50 hover:border-ink/35',
              )}
            >
              <span className={cn('font-mono text-[9px] font-bold leading-none', on ? 'text-white/75' : 'text-ink/40')}>
                {name}
                {bit}
              </span>
              <span className="mt-1 font-mono text-sm font-bold leading-none">{on ? 1 : 0}</span>
            </button>
          );
        })}
      </div>
      <div className="mt-2 text-[10px] text-ink/40">
        {L('点按位可翻转，或用 − / + 调整 0–15', 'Click a bit to flip, or use − / + for 0–15', 'ビットをクリックで反転、− / + で 0–15 を調整', '비트를 클릭해 반전하거나 − / + 로 0–15 조절')}
      </div>
    </div>
  );
}

function RippleSvg({ a, b, sums, carries }: { a: number; b: number; sums: number[]; carries: number[] }) {
  const L = useL();
  const blockW = 104;
  const xs = [48, 180, 312, 444];
  const top = 72;
  const h = 84;
  const carryY = 128;
  const sumY = 202;
  return (
    <svg viewBox="0 0 600 246" className="h-auto w-full" role="img" aria-label="4-bit ripple-carry adder block diagram">
      {/* initial carry C0 */}
      <text x="24" y="113" textAnchor="middle" fontSize="8.6" fontWeight={700} fill="#69879d" fontFamily={MONO}>
        C0
      </text>
      <rect x="8" y={carryY - 11} width="32" height="22" rx="6" fill="#ffffff" stroke="#c7d5df" strokeWidth="1.3" />
      <text x="24" y={carryY + 4} textAnchor="middle" fontSize="11.5" fontWeight={700} fill="#48677d" fontFamily={MONO}>
        {carries[0]}
      </text>
      <line x1="40" y1={carryY} x2="48" y2={carryY} stroke={carries[0] ? TEAL : IDLE} strokeWidth="2.2" />

      {xs.map((x, i) => {
        const cx = x + blockW / 2;
        const ai = (a >> i) & 1;
        const bi = (b >> i) & 1;
        const si = sums[i];
        const ci = carries[i];
        const co = carries[i + 1];
        return (
          <g key={i}>
            {/* FA block */}
            <rect x={x} y={top} width={blockW} height={h} rx="13" fill={co ? '#f1fbfa' : '#ffffff'} stroke={GATE} strokeWidth="2" />
            <line
              x1={x + 10}
              y1={carryY}
              x2={x + blockW - 10}
              y2={carryY}
              stroke="#d6e0e8"
              strokeWidth="1.6"
              strokeDasharray="3 5"
            />
            <text x={cx} y={top - 28} textAnchor="middle" fontSize="9.5" fontWeight={700} fill="#69879d" fontFamily={MONO}>
              A{i}
            </text>
            <text x={cx + 48} y={top - 28} textAnchor="middle" fontSize="9.5" fontWeight={700} fill="#69879d" fontFamily={MONO}>
              B{i}
            </text>

            {/* A_i and B_i badges + wires down into the block */}
            <rect
              x={cx - 35}
              y={top - 42}
              width="26"
              height="22"
              rx="6"
              fill={ai ? BLUE : '#ffffff'}
              stroke={ai ? BLUE : '#c7d5df'}
              strokeWidth="1.3"
            />
            <text
              x={cx - 22}
              y={top - 27}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={ai ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {ai}
            </text>
            <line
              x1={cx - 22}
              y1={top - 20}
              x2={cx - 22}
              y2={top}
              stroke={ai ? BLUE : IDLE}
              strokeWidth={ai ? 2.6 : 2}
              strokeLinecap="round"
            />
            <rect
              x={cx + 9}
              y={top - 42}
              width="26"
              height="22"
              rx="6"
              fill={bi ? BLUE : '#ffffff'}
              stroke={bi ? BLUE : '#c7d5df'}
              strokeWidth="1.3"
            />
            <text
              x={cx + 22}
              y={top - 27}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={bi ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {bi}
            </text>
            <line
              x1={cx + 22}
              y1={top - 20}
              x2={cx + 22}
              y2={top}
              stroke={bi ? BLUE : IDLE}
              strokeWidth={bi ? 2.6 : 2}
              strokeLinecap="round"
            />

            <text x={cx} y={top + 30} textAnchor="middle" fontSize="13" fontWeight={700} fill={INK_TEXT} fontFamily={MONO}>
              FA{i}
            </text>
            <text x={cx} y={top + 44} textAnchor="middle" fontSize="7.8" fill="#8ba0b1" fontFamily={MONO}>
              Ci={ci} → Co={co}
            </text>

            {/* sum output */}
            <line
              x1={cx}
              y1={top + h}
              x2={cx}
              y2={sumY - 11}
              stroke={si ? ORANGE : IDLE}
              strokeWidth={si ? 2.7 : 2}
              strokeLinecap="round"
            />
            <rect
              x={cx - 14}
              y={sumY - 11}
              width="28"
              height="22"
              rx="6"
              fill={si ? ORANGE : '#ffffff'}
              stroke={si ? ORANGE : '#c7d5df'}
              strokeWidth="1.3"
            />
            <text
              x={cx}
              y={sumY + 4}
              textAnchor="middle"
              fontSize="12"
              fontWeight={700}
              fill={si ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {si}
            </text>
            <text x={cx} y={sumY + 25} textAnchor="middle" fontSize="9" fontWeight={700} fill="#69879d" fontFamily={MONO}>
              S{i}
            </text>

            {/* carry out badge between blocks */}
            {i < 3 ? (
              <>
                <text x={x + blockW + 14} y="111" textAnchor="middle" fontSize="8.6" fontWeight={700} fill="#69879d" fontFamily={MONO}>
                  C{i + 1}
                </text>
                <line
                  x1={x + blockW}
                  y1={carryY}
                  x2={x + blockW + 3}
                  y2={carryY}
                  stroke={co ? TEAL : IDLE}
                  strokeWidth={co ? 2.5 : 2}
                />
                <rect
                  x={x + blockW + 3}
                  y={carryY - 11}
                  width="22"
                  height="22"
                  rx="6"
                  fill={co ? TEAL : '#ffffff'}
                  stroke={co ? TEAL : '#c7d5df'}
                  strokeWidth="1.3"
                />
                <text
                  x={x + blockW + 14}
                  y={carryY + 4}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight={700}
                  fill={co ? '#ffffff' : '#48677d'}
                  fontFamily={MONO}
                >
                  {co}
                </text>
                <line
                  x1={x + blockW + 25}
                  y1={carryY}
                  x2={x + blockW + 28}
                  y2={carryY}
                  stroke={co ? TEAL : IDLE}
                  strokeWidth={co ? 2.5 : 2}
                />
              </>
            ) : (
              <>
                <text x={x + blockW + 25} y="111" textAnchor="middle" fontSize="8.6" fontWeight={700} fill="#69879d" fontFamily={MONO}>
                  C4
                </text>
                <line
                  x1={x + blockW}
                  y1={carryY}
                  x2={x + blockW + 12}
                  y2={carryY}
                  stroke={co ? TEAL : IDLE}
                  strokeWidth={co ? 2.5 : 2}
                />
                {co ? <circle cx={x + blockW + 25} cy={carryY} r="16" fill={TEAL} opacity="0.18" /> : null}
                <rect
                  x={x + blockW + 13}
                  y={carryY - 11}
                  width="24"
                  height="22"
                  rx="6"
                  fill={co ? TEAL : '#ffffff'}
                  stroke={co ? TEAL : '#c7d5df'}
                  strokeWidth="1.3"
                />
                <text
                  x={x + blockW + 25}
                  y={carryY + 4}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight={700}
                  fill={co ? '#ffffff' : '#48677d'}
                  fontFamily={MONO}
                >
                  {co}
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* legend inside drawing */}
      <text x="300" y="238" textAnchor="middle" fontSize="9" fill="#69879d">
        {L('进位从 FA0 向 FA3 逐级传递：Ci+1 = AiBi + Ci(Ai⊕Bi)', 'Carry ripples from FA0 to FA3: Ci+1 = AiBi + Ci(Ai⊕Bi)', 'キャリーは FA0 から FA3 へ順に伝播：Ci+1 = AiBi + Ci(Ai⊕Bi)', '캐리는 FA0에서 FA3으로 전파: Ci+1 = AiBi + Ci(Ai⊕Bi)')}
      </text>
    </svg>
  );
}

const INK_TEXT = '#0c1a26';

/* ------------------------------------------------------------------ */
/* Main lab                                                            */
/* ------------------------------------------------------------------ */

export function AdderLab(_props: LabProps) {
  const L = useL();
  const [tab, setTab] = useState<'bit' | 'ripple'>('bit');
  // 1-bit adder
  const [mode, setMode] = useState<'half' | 'full'>('full');
  const [a1, setA1] = useState(true);
  const [b1, setB1] = useState(true);
  const [c1, setC1] = useState(false);
  // 4-bit ripple adder
  const [a4, setA4] = useState(9);
  const [b4, setB4] = useState(7);

  const aBit: Bit = a1 ? 1 : 0;
  const bBit: Bit = b1 ? 1 : 0;
  const cBit: Bit = mode === 'full' && c1 ? 1 : 0;
  const p1 = aBit ^ bBit;
  const sum1 = (p1 ^ cBit) as Bit;
  const co1 = ((aBit & bBit) | (cBit & p1)) as Bit;

  const sums: number[] = [];
  const carries: number[] = [0];
  let carry = 0;
  for (let i = 0; i < 4; i++) {
    const ai = (a4 >> i) & 1;
    const bi = (b4 >> i) & 1;
    const si = ai ^ bi ^ carry;
    const co = (ai & bi) | (carry & (ai ^ bi));
    sums.push(si);
    carries.push(co);
    carry = co;
  }
  const total = a4 + b4;
  const resultBits = `${carries[4]}${[...sums].reverse().join('')}`;

  const rows =
    mode === 'half'
      ? [0, 1, 2, 3].map((k) => {
          const a = (k >> 1) & 1;
          const b = k & 1;
          return { a, b, c: null as number | null, s: a ^ b, co: a & b, idx: k };
        })
      : Array.from({ length: 8 }, (_, k) => {
          const a = (k >> 2) & 1;
          const b = (k >> 1) & 1;
          const c = k & 1;
          return { a, b, c: c as number | null, s: a ^ b ^ c, co: (a & b) | (c & (a ^ b)), idx: k };
        });
  const currentIdx = mode === 'half' ? aBit * 2 + bBit : aBit * 4 + bBit * 2 + cBit;

  const reset = () => {
    setMode('full');
    setA1(true);
    setB1(true);
    setC1(false);
    setA4(9);
    setB4(7);
  };

  return (
    <LabFrame>
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-paper-50 to-white px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <div className="eyebrow">
            {L('加法器 · 半加器 / 全加器 / 行波进位', 'Adders · half, full & ripple-carry', '加算器 · 半加算器 / 全加算器 / リップルキャリー', '가산기 · 반가산기 / 전가산기 / 리플 캐리')}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
            {L(
              '把二进制加法拆成异或、与、或三个动作',
              'Binary addition, broken down into XOR, AND and OR',
              '2進数の足し算を XOR・AND・OR の3つに分解',
              '2진수 덧셈을 XOR, AND, OR 세 동작으로 분해',
            )}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink/55">
            {L(
              '切换输入，观察门级电路里的连线如何变亮；再切到 4 位行波进位，看进位怎样一位一位传下去。',
              'Flip the inputs and watch the wires light up; then switch to the 4-bit ripple adder to follow each carry down the chain.',
              '入力を切り替えてゲート回路の配線が光る様子を観察し、4ビットのリップルキャリーで桁上がりの伝わり方を見てみましょう。',
              '입력을 바꾸며 게이트 회로의 배선이 켜지는 모습을 보고, 4비트 리플 캐리에서 올림이 전달되는 과정을 따라가 보세요.',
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
        {/* tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-12">
          <Segmented
            value={tab}
            onChange={setTab}
            options={[
              { value: 'bit', label: L('1 位半加器 / 全加器', '1-bit half / full adder', '1ビット半加算器・全加算器', '1비트 반가산기 / 전가산기') },
              { value: 'ripple', label: L('4 位行波进位加法器', '4-bit ripple-carry adder', '4ビットリップルキャリー加算器', '4비트 리플 캐리 가산기') },
            ]}
          />
          <span className="text-[11px] text-ink/45">
            {tab === 'bit'
              ? L('单比特运算 + 门级原理图', 'Single-bit arithmetic + gate-level schematic', '1ビット演算＋ゲート回路図', '1비트 연산 + 게이트 회로도')
              : L('把 4 个全加器串成一条进位链', 'Four full adders chained into one carry path', '4つの全加算器をキャリーで直列接続', '4개의 전가산기를 하나의 캐리 경로로 연결')}
          </span>
        </div>

        {tab === 'bit' ? (
          <>
            {/* ---------------- left: schematic ---------------- */}
            <div className="lg:col-span-7">
              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-[13px] font-bold text-ink">
                    {mode === 'half'
                      ? L('半加器门级原理图', 'Half-adder gate schematic', '半加算器のゲート回路図', '반가산기 게이트 회로도')
                      : L('全加器门级原理图', 'Full-adder gate schematic', '全加算器のゲート回路図', '전가산기 게이트 회로도')}
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    <Segmented
                      size="sm"
                      value={mode}
                      onChange={setMode}
                      options={[
                        { value: 'half', label: L('半加器', 'Half adder', '半加算器', '반가산기') },
                        { value: 'full', label: L('全加器', 'Full adder', '全加算器', '전가산기') },
                      ]}
                    />
                  </div>
                </div>

                {mode === 'half' ? (
                  <HalfAdderSchematic a={aBit} b={bBit} s={sum1} co={co1} />
                ) : (
                  <FullAdderSchematic a={aBit} b={bBit} c={cBit} s={sum1} co={co1} />
                )}

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-1 w-5 rounded-full bg-signal" />
                    {L('橙色亮线 = 逻辑 1', 'Bright orange wire = logic 1', '明るいオレンジ線 = 論理1', '밝은 주황 선 = 논리 1')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-1 w-5 rounded-full bg-[#c3ced7]" />
                    {L('灰色暗线 = 逻辑 0', 'Dim gray wire = logic 0', '薄いグレー線 = 論理0', '흐린 회색 선 = 논리 0')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 rounded-full bg-signal" />
                    {L('圆点 = 导线连接点（交叉无点不相连）', 'Dot = electrical junction (crossing without a dot is not connected)', '丸印 = 接続点（点のない交差は非接続）', '점 = 전기적 접속점 (점 없는 교차는 비접속)')}
                  </span>
                </div>
              </section>
            </div>

            {/* ---------------- right: controls ---------------- */}
            <div className="space-y-4 lg:col-span-5">
              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <h4 className="text-[13px] font-bold text-ink">
                  {mode === 'half'
                    ? L('输入 A、B', 'Inputs A, B', '入力 A、B', '입력 A, B')
                    : L('输入 A、B 与低位进位 Cin', 'Inputs A, B and carry-in Cin', '入力 A、B と下位からのキャリー Cin', '입력 A, B와 하위 올림 Cin')}
                </h4>
                <div className="mt-3 flex gap-2">
                  <BitToggle label="A" level={aBit} tone="logic" onClick={() => setA1(!a1)} />
                  <BitToggle label="B" level={bBit} tone="logic" onClick={() => setB1(!b1)} />
                  {mode === 'full' ? (
                    <BitToggle label="Cin" level={cBit} tone="teal" onClick={() => setC1(!c1)} />
                  ) : null}
                </div>
                {mode === 'half' ? (
                  <div className="mt-2.5">
                    <StatusPill tone="info">
                      {L('半加器只把 A、B 两位相加，没有低位进位输入', 'A half adder adds only A and B — there is no carry-in', '半加算器は A、B のみを加算し、下位からのキャリー入力はありません', '반가산기는 A, B만 더하며 하위 올림 입력이 없습니다')}
                    </StatusPill>
                  </div>
                ) : (
                  <p className="mt-2.5 text-[11px] leading-relaxed text-ink/55">
                    {L(
                      '全加器 = 两个半加器 + 一个或门：第一个异或算 A⊕B，第二个异或再加上 Cin；两路进位用或门合并。',
                      'Full adder = two half adders + an OR gate: the first XOR forms A⊕B, the second adds Cin, and the OR gate merges the two carries.',
                      '全加算器 = 半加算器2つ + ORゲート：1つ目のXORで A⊕B を作り、2つ目のXORで Cin を加え、2つのキャリーをORでまとめます。',
                      '전가산기 = 반가산기 2개 + OR 게이트: 첫 XOR로 A⊕B를 만들고, 둘째 XOR로 Cin을 더하며, OR 게이트가 두 올림을 합칩니다.',
                    )}
                  </p>
                )}
              </section>

              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <h4 className="text-[13px] font-bold text-ink">{L('输出与逻辑表达式', 'Outputs & logic expressions', '出力と論理式', '출력과 논리식')}</h4>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <OutputTile label="S" level={sum1} color={ORANGE} sub={L('本位和', 'Sum bit', '和', '합')} />
                  <OutputTile label="Co" level={co1} color={TEAL} sub={L('向高位的进位', 'Carry to next bit', '上位へのキャリー', '상위 비트로의 올림')} />
                </div>

                <div className="mt-3 rounded-xl border border-ink/10 bg-ink/[0.03] p-3">
                  {mode === 'half' ? (
                    <div className="font-mono text-[12.5px] font-bold leading-relaxed text-ink">
                      <div>
                        S = A ⊕ B = {aBit} ⊕ {bBit} ={' '}
                        <span className="text-signal-dark">{sum1}</span>
                      </div>
                      <div className="mt-1">
                        Co = A · B = {aBit} · {bBit} ={' '}
                        <span className="text-current-dark">{co1}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="font-mono text-[12.5px] font-bold leading-relaxed text-ink">
                      <div>
                        S = A ⊕ B ⊕ Cin = {aBit} ⊕ {bBit} ⊕ {cBit} ={' '}
                        <span className="text-signal-dark">{sum1}</span>
                      </div>
                      <div className="mt-1">
                        Co = AB + Cin(A ⊕ B) = {aBit}·{bBit} + {cBit}·({aBit}⊕{bBit}) ={' '}
                        <span className="text-current-dark">{co1}</span>
                      </div>
                      <div className="mt-1.5 text-[10.5px] font-medium text-ink/50">
                        A ⊕ B = {p1} · AB = {aBit & bBit} · Cin(A ⊕ B) = {cBit & p1}
                      </div>
                    </div>
                  )}
                  <p className="mt-2 text-[11px] leading-relaxed text-ink/55">
                    {mode === 'half'
                      ? L(
                          'S 记录本位相加的结果，Co 表示“两个 1 相加满了 2”，需要向高位进 1。',
                          'S is the sum bit; Co says “two ones make 2”, so a 1 must be carried to the next higher bit.',
                          'S は和のビット、Co は「1が2つで2になった」ため上位へ1を繰り上げることを表します。',
                          'S는 합 비트이고, Co는 1이 둘이라 2가 되어 상위 비트로 1을 올려야 함을 나타냅니다.',
                        )
                      : L(
                          '也可看成两个半加器级联：AB 与 Cin(A⊕B) 不可能同时为 1，最后用或门合并成 Co。',
                          'It is two half adders in cascade: AB and Cin(A⊕B) can never both be 1, and an OR gate merges them into Co.',
                          '半加算器2段と見ることもできます。AB と Cin(A⊕B) が同時に1になることはなく、ORゲートで Co にまとめます。',
                          '반가산기 두 개를 직렬로 본 구조입니다. AB와 Cin(A⊕B)는 동시에 1이 될 수 없고, OR 게이트가 Co로 합칩니다.',
                        )}
                  </p>
                </div>
              </section>
            </div>

            {/* ---------------- truth table ---------------- */}
            <section className="rounded-2xl border border-ink/10 bg-white/75 p-4 lg:col-span-12">
              <div className="mb-3">
                <h4 className="text-[13px] font-bold text-ink">
                  {mode === 'half'
                    ? L('半加器真值表', 'Half-adder truth table', '半加算器の真理値表', '반가산기 진리표')
                    : L('全加器真值表', 'Full-adder truth table', '全加算器の真理値表', '전가산기 진리표')}
                </h4>
                <p className="mt-0.5 text-[11px] text-ink/50">
                  {L(
                    '高亮行为当前输入；S 为奇数个 1 相加的结果（奇偶校验），Co 为两个及以上 1 相加的结果（多数表决）。',
                    'The highlighted row is the current input; S is 1 for an odd number of ones (parity), Co is 1 for two or more ones (majority).',
                    'ハイライト行が現在の入力です。S は1の個数が奇数なら1（パリティ）、Co は1が2個以上なら1（多数決）になります。',
                    '강조된 행이 현재 입력입니다. S는 1의 개수가 홀수이면 1(패리티), Co는 1이 2개 이상이면 1(다수결)입니다.',
                  )}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] border-separate border-spacing-0 text-center font-mono text-[11px]">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wider text-ink/45">
                      <th className="px-2 pb-2 font-semibold">A</th>
                      <th className="px-2 pb-2 font-semibold">B</th>
                      {mode === 'full' ? <th className="px-2 pb-2 font-semibold">Cin</th> : null}
                      <th className="px-2 pb-2 font-semibold text-signal-dark/70">S</th>
                      <th className="px-2 pb-2 font-semibold text-current-dark/70">Co</th>
                      <th className="px-2 pb-2 font-semibold">Co S</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const isCurrent = row.idx === currentIdx;
                      const twoBit = `${row.co}${row.s}`;
                      return (
                        <tr key={row.idx} className={cn(isCurrent ? 'bg-signal-soft/70' : '')}>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">{row.a}</td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">{row.b}</td>
                          {mode === 'full' ? <td className="border-t border-ink/[0.07] px-2 py-1.5">{row.c}</td> : null}
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">
                            {row.s === 1 ? (
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-signal text-[10px] font-bold text-white shadow-[0_2px_6px_-1px_rgba(238,91,43,0.6)]">
                                1
                              </span>
                            ) : (
                              <span className="text-ink/40">0</span>
                            )}
                          </td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">
                            {row.co === 1 ? (
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-current text-[10px] font-bold text-white">
                                1
                              </span>
                            ) : (
                              <span className="text-ink/40">0</span>
                            )}
                          </td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">
                            <span className={cn(isCurrent ? 'font-bold text-ink' : 'text-ink/55')}>{twoBit}</span>
                            <span className="ml-1.5 text-[10px] text-ink/40">= {row.co * 2 + row.s}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* ---------------- ripple: inputs ---------------- */}
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-12">
              <NibbleInput name="A" value={a4} onChange={setA4} tone="logic" />
              <NibbleInput name="B" value={b4} onChange={setB4} tone="teal" />
            </div>

            {/* ---------------- ripple: diagram ---------------- */}
            <div className="lg:col-span-8">
              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-[13px] font-bold text-ink">
                    {L('4 位行波进位加法器（FA0 → FA3）', '4-bit ripple-carry adder (FA0 → FA3)', '4ビットリップルキャリー加算器（FA0 → FA3）', '4비트 리플 캐리 가산기 (FA0 → FA3)')}
                  </h4>
                  <StatusPill tone={carries[4] ? 'warn' : 'good'}>
                    {carries[4]
                      ? L('C4 = 1：产生进位（和 > 15）', 'C4 = 1: carry out (sum > 15)', 'C4 = 1：キャリー発生（和 > 15）', 'C4 = 1: 올림 발생 (합 > 15)')}
                      : L('C4 = 0：无进位', 'C4 = 0: no carry-out', 'C4 = 0：キャリーなし', 'C4 = 0: 올림 없음')}
                  </StatusPill>
                </div>
                <RippleSvg a={a4} b={b4} sums={sums} carries={carries} />
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-sm bg-logic" />
                    {L('蓝色 = 输入位 Ai / Bi 为 1', 'Blue = input bit Ai / Bi is 1', '青 = 入力ビット Ai / Bi が1', '파랑 = 입력 비트 Ai / Bi가 1')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-sm bg-signal" />
                    {L('橙色 = 和位 Si 为 1', 'Orange = sum bit Si is 1', 'オレンジ = 和ビット Si が1', '주황 = 합 비트 Si가 1')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-sm bg-current" />
                    {L('青色 = 进位 Ci 为 1', 'Teal = carry Ci is 1', '青緑 = キャリー Ci が1', '청록 = 캐리 Ci가 1')}
                  </span>
                </div>
              </section>
            </div>

            {/* ---------------- ripple: result ---------------- */}
            <div className="space-y-4 lg:col-span-4">
              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <h4 className="text-[13px] font-bold text-ink">{L('计算结果', 'Result', '計算結果', '계산 결과')}</h4>
                <div className="mt-3 rounded-xl border border-ink/10 bg-ink px-4 py-3 text-paper-50">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-50/45">
                    {L('十进制', 'Decimal', '10進数', '10진수')}
                  </div>
                  <div className="mt-1 font-mono text-3xl font-bold leading-none tracking-tight">
                    {a4} <span className="text-signal-light">+</span> {b4} <span className="text-signal-light">=</span> {total}
                  </div>
                  <div className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[12px] leading-relaxed text-paper-50/80">
                    <div>
                      {toBits(a4, 4)} <span className="text-signal-light">+</span> {toBits(b4, 4)} ={' '}
                      <span className="font-bold text-signal-light">{resultBits}</span>
                    </div>
                    <div className="mt-1 text-[10.5px] text-paper-50/50">
                      C4 S3 S2 S1 S0 = {carries[4]} {[...sums].reverse().join(' ')} = {total}
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-ink/10 bg-white/80 px-2.5 py-2 text-center">
                    <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-ink/40">C4</div>
                    <div className={cn('mt-0.5 font-mono text-xl font-bold', carries[4] ? 'text-current-dark' : 'text-ink/35')}>
                      {carries[4]}
                    </div>
                  </div>
                  <div className="rounded-xl border border-ink/10 bg-white/80 px-2.5 py-2 text-center">
                    <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-ink/40">
                      {L('4 位和', '4-bit sum', '4ビット和', '4비트 합')}
                    </div>
                    <div className="mt-0.5 font-mono text-xl font-bold text-signal-dark">{[...sums].reverse().join('')}</div>
                  </div>
                  <div className="rounded-xl border border-ink/10 bg-white/80 px-2.5 py-2 text-center">
                    <div className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-ink/40">
                      {L('5 位结果', '5-bit result', '5ビット結果', '5비트 결과')}
                    </div>
                    <div className="mt-0.5 font-mono text-xl font-bold text-ink">{resultBits}</div>
                  </div>
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-ink/55">
                  {L(
                    '每一位的进位输出接到左边高一位的进位输入；最右边的 FA0 只等 C0 = 0，所以并行输入后，进位会像波浪一样从右向左稳定下来。C4 = 1 表示 4 位和装不下，需要第 5 位。',
                    'Each carry-out feeds the next higher full adder; FA0 starts with C0 = 0, so after the inputs change the carries settle like a wave from FA0 to FA3. C4 = 1 means the sum does not fit in 4 bits and needs a 5th bit.',
                    '各段のキャリー出力は左隣の上位全加算器のキャリー入力へ入ります。FA0 は C0 = 0 から始まるため、入力変更後はキャリーが波のように FA0 から FA3 へ伝播します。C4 = 1 は4ビットに収まらず5ビット目が必要なことを示します。',
                    '각 단의 올림 출력은 왼쪽 상위 전가산기의 올림 입력으로 들어갑니다. FA0은 C0 = 0에서 시작하므로 입력이 바뀌면 올림이 파도처럼 FA0에서 FA3으로 전파됩니다. C4 = 1은 합이 4비트에 들어가지 않아 5번째 비트가 필요함을 뜻합니다.',
                  )}
                </p>
              </section>

              <section className="rounded-2xl border border-ink/10 bg-white/60 p-3.5">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                  {L('逐位验算', 'Stage-by-stage check', '段ごとの検算', '단별 검산')}
                </div>
                <div className="mt-2 space-y-1 font-mono text-[11px] text-ink/65">
                  {[3, 2, 1, 0].map((i) => (
                    <div key={i} className="flex items-center justify-between gap-2">
                      <span className="text-ink/45">FA{i}</span>
                      <span>
                        {((a4 >> i) & 1)} + {((b4 >> i) & 1)} + {carries[i]} = {carries[i + 1] * 2 + sums[i]}
                      </span>
                      <span className={cn(sums[i] ? 'font-bold text-signal-dark' : 'text-ink/40')}>
                        S{sums[i]} C{carries[i + 1]}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}
      </div>
    </LabFrame>
  );
}

export default AdderLab;
