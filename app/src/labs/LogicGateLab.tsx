import { useState, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { useL } from '../i18n/LanguageContext';
import { BitButton, LabFrame, Led, Readout, StatusPill } from '../components/lab/ui';
import { cn } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* LogicGateLab — config-driven bench for the 7 basic logic gates.     */
/* config.gate: 'and' | 'or' | 'not' | 'nand' | 'nor' | 'xor' | 'xnor'  */
/* ------------------------------------------------------------------ */

type Gate = 'and' | 'or' | 'not' | 'nand' | 'nor' | 'xor' | 'xnor';

const INK = '#0c1a26';
const WIRE = '#233746';
const OFF_WIRE = '#9aa6b0';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

const GATES: Gate[] = ['and', 'or', 'not', 'nand', 'nor', 'xor', 'xnor'];

function normalizeGate(raw: unknown): Gate {
  const g = String(raw ?? 'and').toLowerCase();
  return (GATES as string[]).includes(g) ? (g as Gate) : 'and';
}

interface GateMeta {
  iec: string;
  expr: string;
  bubble: boolean;
  inputs: 1 | 2;
  shape: 'and' | 'or' | 'not' | 'xor';
  /** x where the output wire starts (after the inversion bubble, if any) */
  outStart: number;
  /** x of the body's left reference edge */
  bodyStart: number;
}

const META: Record<Gate, GateMeta> = {
  and: { iec: '&', expr: 'A·B', bubble: false, inputs: 2, shape: 'and', outStart: 148, bodyStart: 74 },
  or: { iec: '≥1', expr: 'A+B', bubble: false, inputs: 2, shape: 'or', outStart: 162, bodyStart: 72 },
  not: { iec: '1', expr: "A'", bubble: true, inputs: 1, shape: 'not', outStart: 162, bodyStart: 84 },
  nand: { iec: '&', expr: "(A·B)'", bubble: true, inputs: 2, shape: 'and', outStart: 160, bodyStart: 74 },
  nor: { iec: '≥1', expr: "(A+B)'", bubble: true, inputs: 2, shape: 'or', outStart: 174, bodyStart: 72 },
  xor: { iec: '=1', expr: 'A⊕B', bubble: false, inputs: 2, shape: 'xor', outStart: 172, bodyStart: 82 },
  xnor: { iec: '=1', expr: 'A⊙B', bubble: true, inputs: 2, shape: 'xor', outStart: 184, bodyStart: 82 },
};

function gateOut(g: Gate, a: boolean, b: boolean): boolean {
  switch (g) {
    case 'and':
      return a && b;
    case 'or':
      return a || b;
    case 'not':
      return !a;
    case 'nand':
      return !(a && b);
    case 'nor':
      return !(a || b);
    case 'xor':
      return a !== b;
    case 'xnor':
      return a === b;
  }
}

/* ----------------------------- SVG atoms ----------------------------- */

/** Animated white dashes flowing along an active wire (uses Tailwind `dash` keyframes). */
function Flow({ d }: { d: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="#fffdf8"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeDasharray="4 20"
      className="animate-dash"
      pointerEvents="none"
    />
  );
}

function logicWire(v: boolean, width = 2.4) {
  return {
    stroke: v ? SIGNAL : OFF_WIRE,
    strokeWidth: v ? width + 0.4 : width,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };
}

/**
 * Distinctive-shape gate body in a local 0..200 × 0..140 box (signal axis y = 70).
 * Draws the body, the inversion bubble (if any) and a short output stub that ends at x = 196.
 */
function GateCore({ gate, fill = '#fffdf8', stroke = INK }: { gate: Gate; fill?: string; stroke?: string }) {
  const m = META[gate];
  const bodyProps = { fill, stroke, strokeWidth: 2.4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  let body: ReactNode;
  let bubbleCx = 0;

  if (m.shape === 'and') {
    body = <path d="M74,34 H112 A36,36 0 0 1 112,106 H74 Z" {...bodyProps} />;
    bubbleCx = 154.5;
  } else if (m.shape === 'or') {
    body = <path d="M72,32 Q98,32 122,38 Q148,46 162,70 Q148,94 122,102 Q98,108 72,108 Q92,70 72,32 Z" {...bodyProps} />;
    bubbleCx = 168.5;
  } else if (m.shape === 'xor') {
    body = (
      <>
        <path d="M60,32 Q80,70 60,108" fill="none" stroke={stroke} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M82,32 Q108,32 132,38 Q158,46 172,70 Q158,94 132,102 Q108,108 82,108 Q102,70 82,32 Z" {...bodyProps} />
      </>
    );
    bubbleCx = 178.5;
  } else {
    body = <path d="M84,36 L150,70 L84,104 Z" {...bodyProps} />;
    bubbleCx = 156.5;
  }

  return (
    <g>
      {body}
      {m.bubble && <circle cx={bubbleCx} cy={70} r={5.5} fill="#fffdf8" stroke={stroke} strokeWidth={2.4} />}
      <line x1={m.bodyStart + 4} y1={m.inputs === 1 ? 70 : 48} x2={m.bodyStart + 12} y2={m.inputs === 1 ? 70 : 48} stroke={stroke} strokeWidth={2} opacity={0.001} />
      <line x1={m.outStart} y1={70} x2={196} y2={70} stroke={stroke} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/** Small static IEC / GB rectangular qualifying symbol. */
function IecSymbol({ gate, accent = INK }: { gate: Gate; accent?: string }) {
  const m = META[gate];
  const in2 = m.inputs === 2;
  const bubbleX = 116;
  return (
    <svg viewBox="0 0 178 120" className="h-auto w-full" role="img" aria-label={`IEC ${gate}`}>
      {/* input wires */}
      {in2 ? (
        <>
          <line x1={14} y1={46} x2={46} y2={46} stroke={accent} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={14} y1={78} x2={46} y2={78} stroke={accent} strokeWidth={2.2} strokeLinecap="round" />
          <text x={14} y={38} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>A</text>
          <text x={14} y={70} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>B</text>
        </>
      ) : (
        <>
          <line x1={14} y1={62} x2={46} y2={62} stroke={accent} strokeWidth={2.2} strokeLinecap="round" />
          <text x={14} y={54} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>A</text>
        </>
      )}
      {/* rectangle */}
      <rect x={46} y={28} width={64} height={68} rx={4} fill="#fffdf8" stroke={INK} strokeWidth={2.4} />
      <text x={78} y={69} textAnchor="middle" fontSize={m.iec.length > 1 ? 21 : 25} fontWeight={700} fontFamily={MONO} fill={INK}>
        {m.iec}
      </text>
      {/* output bubble + wire */}
      {m.bubble && <circle cx={bubbleX} cy={62} r={5.5} fill="#fffdf8" stroke={INK} strokeWidth={2.4} />}
      <line x1={m.bubble ? bubbleX + 5.5 : 110} y1={62} x2={144} y2={62} stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <text x={152} y={66} fontSize={12} fontWeight={700} fontFamily={MONO} fill={INK}>Y</text>
    </svg>
  );
}

/** Static distinctive-shape symbol used in the "symbols" card. */
function StaticShape({ gate }: { gate: Gate }) {
  const m = META[gate];
  const inYs = m.inputs === 1 ? [70] : [48, 92];
  return (
    <svg viewBox="0 0 250 140" className="h-auto w-full" role="img" aria-label={`ANSI ${gate}`}>
      <g transform="translate(18 0)">
        <GateCore gate={gate} />
        {inYs.map((y, i) => (
          <line key={i} x1={8} y1={y} x2={m.bodyStart + 10} y2={y} stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
        ))}
      </g>
      {inYs.map((y, i) => (
        <text key={i} x={4} y={y - 8} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>
          {i === 0 ? 'A' : 'B'}
        </text>
      ))}
      <text x={232} y={64} fontSize={12} fontWeight={700} fontFamily={MONO} fill={INK}>Y</text>
    </svg>
  );
}

/** Live distinctive-shape schematic with coloured wires, flow animation and output chip. */
function LiveGateSvg({ gate, a, b, y }: { gate: Gate; a: boolean; b: boolean; y: boolean }) {
  const m = META[gate];
  const tx = 44;
  const inYs = m.inputs === 1 ? [70] : [48, 92];
  const inVals = m.inputs === 1 ? [a] : [a, b];
  const wireEnd = tx + m.bodyStart + 12;
  const outX0 = tx + m.outStart;
  const chipX = 262;
  const outD = `M${outX0},70 H${chipX}`;

  return (
    <svg viewBox="0 0 322 140" className="mx-auto h-auto w-full min-w-[360px] max-w-[560px]" role="img" aria-label={`${gate} logic gate`}>
      {/* input wires */}
      {inYs.map((wy, i) => {
        const on = inVals[i];
        const d = `M14,${wy} H${wireEnd}`;
        return (
          <g key={i}>
            <path d={d} {...logicWire(on)} />
            {on && <Flow d={d} />}
            <text x={14} y={wy - 10} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>
              {i === 0 ? 'A' : 'B'}
              <tspan fill={on ? SIGNAL : '#7b8794'}> = {on ? 1 : 0}</tspan>
            </text>
          </g>
        );
      })}

      {/* gate body */}
      <g transform={`translate(${tx} 0)`}>
        <GateCore gate={gate} />
      </g>

      {/* output wire */}
      <path d={outD} {...logicWire(y, 2.6)} />
      {y && <Flow d={outD} />}

      {/* output chip */}
      <g>
        {y && <rect x={chipX - 4} y={49} width={60} height={42} rx={21} fill={SIGNAL} opacity={0.16} className="animate-pulse-soft" />}
        <rect x={chipX} y={54} width={52} height={32} rx={16} fill={y ? SIGNAL : '#fffdf8'} stroke={y ? SIGNAL : INK} strokeWidth={2.2} />
        <text x={chipX + 26} y={75} textAnchor="middle" fontSize={14} fontWeight={700} fontFamily={MONO} fill={y ? '#ffffff' : INK}>
          Y={y ? 1 : 0}
        </text>
      </g>
    </svg>
  );
}

/* --------------------------- CMOS mini diagram --------------------------- */

function Mosfet({
  x,
  y,
  kind,
  on,
  label,
}: {
  x: number;
  y: number;
  kind: 'p' | 'n';
  on: boolean;
  label: string;
}) {
  const ch = on ? TEAL : '#b9b4a7';
  const gateCol = on ? TEAL : '#9a9588';
  const gx = x - 8;
  return (
    <g>
      {on && <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke={TEAL} strokeWidth={11} strokeLinecap="round" opacity={0.18} />}
      {/* drain / source leads */}
      <line x1={x} y1={y - 19} x2={x} y2={y - 11.5} stroke={ch} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={x} y1={y + 11.5} x2={x} y2={y + 19} stroke={ch} strokeWidth={2.4} strokeLinecap="round" />
      {/* channel */}
      <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke={ch} strokeWidth={4.4} strokeLinecap="round" />
      {/* gate plate */}
      <line x1={gx} y1={y - 9} x2={gx} y2={y + 9} stroke={gateCol} strokeWidth={2.2} strokeLinecap="round" />
      {/* gate lead (+ bubble for PMOS) */}
      {kind === 'p' ? (
        <>
          <circle cx={gx - 4.2} cy={y} r={3.8} fill="#fffdf8" stroke={gateCol} strokeWidth={2} />
          <line x1={gx - 8} y1={y} x2={x - 24} y2={y} stroke={gateCol} strokeWidth={2} strokeLinecap="round" />
        </>
      ) : (
        <line x1={gx} y1={y} x2={x - 24} y2={y} stroke={gateCol} strokeWidth={2} strokeLinecap="round" />
      )}
      <text x={x - 28} y={y + 3.5} textAnchor="end" fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>
        {label}
      </text>
    </g>
  );
}

function CurrentPath({ d, show }: { d: string; show: boolean }) {
  if (!show) return null;
  return (
    <g>
      <path d={d} fill="none" stroke={TEAL} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#ffffff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 20" className="animate-dash" />
    </g>
  );
}

function CmosMini({ gate, a, b, y, l }: { gate: 'not' | 'nand' | 'nor'; a: boolean; b: boolean; y: boolean; l: (zh: string, en: string, ja?: string, ko?: string) => string }) {
  const vddY = 26;
  const gndY = 222;
  const chipX = 336;
  const showA = a;
  const showB = b;

  const legend = (
    <g>
      <rect x={48} y={38} width={10} height={10} rx={2} fill={TEAL} />
      <text x={63} y={47} fontSize={9.5} fill="#4f6272" fontWeight={600}>{l('导通', 'ON', '導通', '도통')}</text>
      <rect x={100} y={38} width={10} height={10} rx={2} fill="#d5d0c3" />
      <text x={115} y={47} fontSize={9.5} fill="#4f6272" fontWeight={600}>{l('截止', 'OFF', '遮断', '차단')}</text>
    </g>
  );

  const rails = (
    <g>
      <line x1={48} y1={vddY} x2={344} y2={vddY} stroke={WIRE} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={48} y1={gndY} x2={344} y2={gndY} stroke={WIRE} strokeWidth={2.2} strokeLinecap="round" />
      <text x={48} y={vddY - 8} fontSize={10.5} fontWeight={700} fontFamily={MONO} fill={TEAL}>VDD</text>
      <text x={344} y={gndY + 16} textAnchor="end" fontSize={10.5} fontWeight={700} fontFamily={MONO} fill="#4f6272">GND</text>
    </g>
  );

  const outChip = (cy: number) => (
    <g>
      {y && <rect x={chipX - 2} y={cy - 17} width={56} height={34} rx={17} fill={SIGNAL} opacity={0.16} />}
      <rect x={chipX} y={cy - 15} width={52} height={30} rx={15} fill={y ? SIGNAL : '#fffdf8'} stroke={y ? SIGNAL : INK} strokeWidth={2.2} />
      <text x={chipX + 26} y={cy + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} fontFamily={MONO} fill={y ? '#fff' : INK}>
        Y={y ? 1 : 0}
      </text>
    </g>
  );

  if (gate === 'not') {
    const railY = 122;
    const pOn = !showA;
    const nOn = showA;
    return (
      <svg viewBox="0 0 400 250" className="mx-auto h-auto w-full min-w-[360px] max-w-[560px]" role="img" aria-label="CMOS inverter">
        {rails}
        {legend}
        <text x={394} y={46} textAnchor="end" fontSize={9.5} fontWeight={600} fill="#4f6272">
          {l('上拉：PMOS ×1', 'Pull-up: 1×PMOS', 'プルアップ：PMOS ×1', '풀업: PMOS ×1')}
        </text>
        <text x={394} y={208} textAnchor="end" fontSize={9.5} fontWeight={600} fill="#4f6272">
          {l('下拉：NMOS ×1', 'Pull-down: 1×NMOS', 'プルダウン：NMOS ×1', '풀다운: NMOS ×1')}
        </text>
        {/* wires */}
        <path d={`M182,${vddY} V59 M182,97 V${railY} H${chipX}`} fill="none" stroke={WIRE} strokeWidth={2.2} />
        <path d={`M182,${railY} V145 M182,183 V${gndY}`} fill="none" stroke={WIRE} strokeWidth={2.2} />
        <CurrentPath d={`M182,${vddY} V${railY} H${chipX}`} show={pOn && y} />
        <CurrentPath d={`M${chipX},${railY} H182 V${gndY}`} show={nOn && !y} />
        <Mosfet x={182} y={78} kind="p" on={pOn} label="A" />
        <Mosfet x={182} y={164} kind="n" on={nOn} label="A" />
        <circle cx={182} cy={vddY} r={3} fill={WIRE} />
        <circle cx={182} cy={railY} r={3} fill={WIRE} />
        <circle cx={182} cy={gndY} r={3} fill={WIRE} />
        {outChip(railY)}
      </svg>
    );
  }

  if (gate === 'nand') {
    const railY = 118;
    const pA = !showA;
    const pB = !showB;
    const nOn = showA && showB;
    const paths: string[] = [];
    if (y) {
      if (pA) paths.push(`M136,${vddY} V${railY} H${chipX}`);
      if (pB) paths.push(`M228,${vddY} V${railY} H${chipX}`);
    } else {
      paths.push(`M${chipX},${railY} H182 V${gndY}`);
    }
    return (
      <svg viewBox="0 0 400 250" className="mx-auto h-auto w-full min-w-[360px] max-w-[560px]" role="img" aria-label="CMOS NAND">
        {rails}
        {legend}
        <text x={394} y={46} textAnchor="end" fontSize={9.5} fontWeight={600} fill="#4f6272">
          {l('上拉：PMOS 并联', 'Pull-up: PMOS ∥', 'プルアップ：PMOS 並列', '풀업: PMOS 병렬')}
        </text>
        <text x={394} y={208} textAnchor="end" fontSize={9.5} fontWeight={600} fill="#4f6272">
          {l('下拉：NMOS 串联', 'Pull-down: NMOS series', 'プルダウン：NMOS 直列', '풀다운: NMOS 직렬')}
        </text>
        {/* wires */}
        <path d={`M136,${vddY} V58 M136,96 V${railY} M228,${vddY} V58 M228,96 V${railY}`} fill="none" stroke={WIRE} strokeWidth={2.2} />
        <path d={`M136,${railY} H${chipX}`} fill="none" stroke={WIRE} strokeWidth={2.2} />
        <path d={`M182,${railY} V121 M182,159 V161 M182,199 V${gndY}`} fill="none" stroke={WIRE} strokeWidth={2.2} />
        {paths.map((d, i) => (
          <CurrentPath key={i} d={d} show />
        ))}
        <Mosfet x={136} y={77} kind="p" on={pA} label="A" />
        <Mosfet x={228} y={77} kind="p" on={pB} label="B" />
        <Mosfet x={182} y={140} kind="n" on={showA} label="A" />
        <Mosfet x={182} y={180} kind="n" on={showB} label="B" />
        {[[136, vddY], [228, vddY], [182, vddY], [182, railY], [182, gndY]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={3} fill={WIRE} />
        ))}
        {nOn && <text x={226} y={168} fontSize={9} fontWeight={700} fill={TEAL}>ON</text>}
        {outChip(railY)}
      </svg>
    );
  }

  // NOR
  const railY = 128;
  const pOn = !showA && !showB;
  const nA = showA;
  const nB = showB;
  const paths: string[] = [];
  if (y) {
    paths.push(`M182,${vddY} V${railY} H${chipX}`);
  } else {
    if (nA) paths.push(`M${chipX},${railY} H136 V${gndY}`);
    if (nB) paths.push(`M${chipX},${railY} H228 V${gndY}`);
  }
  return (
    <svg viewBox="0 0 400 250" className="mx-auto h-auto w-full min-w-[360px] max-w-[560px]" role="img" aria-label="CMOS NOR">
      {rails}
      {legend}
      <text x={394} y={46} textAnchor="end" fontSize={9.5} fontWeight={600} fill="#4f6272">
        {l('上拉：PMOS 串联', 'Pull-up: PMOS series', 'プルアップ：PMOS 直列', '풀업: PMOS 직렬')}
      </text>
      <text x={394} y={208} textAnchor="end" fontSize={9.5} fontWeight={600} fill="#4f6272">
        {l('下拉：NMOS 并联', 'Pull-down: NMOS ∥', 'プルダウン：NMOS 並列', '풀다운: NMOS 병렬')}
      </text>
      {/* wires */}
      <path d={`M182,${vddY} V51 M182,89 V89 M182,127 V${railY} H${chipX}`} fill="none" stroke={WIRE} strokeWidth={2.2} />
      <path d={`M136,${railY} V149 M136,187 V${gndY} M228,${railY} V149 M228,187 V${gndY}`} fill="none" stroke={WIRE} strokeWidth={2.2} />
      {paths.map((d, i) => (
        <CurrentPath key={i} d={d} show />
      ))}
      <Mosfet x={182} y={70} kind="p" on={!showA} label="A" />
      <Mosfet x={182} y={108} kind="p" on={!showB} label="B" />
      <Mosfet x={136} y={168} kind="n" on={nA} label="A" />
      <Mosfet x={228} y={168} kind="n" on={nB} label="B" />
      {[[182, vddY], [182, railY], [228, railY], [136, gndY], [228, gndY]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={3} fill={WIRE} />
      ))}
      {pOn && <text x={190} y={94} fontSize={9} fontWeight={700} fill={TEAL}>ON</text>}
      {outChip(railY)}
    </svg>
  );
}

/* ------------------------ Gate-level XOR / XNOR ------------------------ */

function BasicComposition({ gate, a, b, y, l }: { gate: 'and' | 'or'; a: boolean; b: boolean; y: boolean; l: (zh: string, en: string, ja?: string, ko?: string) => string }) {
  const isAnd = gate === 'and';
  const base = isAnd ? 'NAND' : 'NOR';
  const outX = 402;
  return (
    <svg viewBox="0 0 480 156" className="h-auto w-full" role="img" aria-label={isAnd ? 'AND built from NAND and NOT' : 'OR built from NOR and NOT'}>
      <rect x="0" y="0" width="480" height="156" rx="14" fill="#fffdf8" />
      {[a, b].map((val, i) => (
        <g key={i}>
          <rect x="16" y={44 + i * 42} width="38" height="28" rx="8" fill={val ? '#0c1a26' : '#e8e3d7'} />
          <text x="35" y={63 + i * 42} textAnchor="middle" fontFamily="'JetBrains Mono Variable', monospace" fontSize="12" fontWeight="700" fill={val ? '#f4f0e6' : '#0c1a26'}>{String.fromCharCode(65 + i)}={val ? 1 : 0}</text>
          <line x1="54" y1={58 + i * 42} x2="112" y2={58 + i * 42} stroke={val ? '#0b7d79' : '#94a3b0'} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ))}
      <rect x="112" y="34" width="92" height="66" rx="12" fill="#0c1a26" />
      <text x="158" y="62" textAnchor="middle" fill="#f4f0e6" fontFamily="'JetBrains Mono Variable', monospace" fontSize="13" fontWeight="700">{base}</text>
      <text x="158" y="80" textAnchor="middle" fill="#f4f0e6" fontFamily="'JetBrains Mono Variable', monospace" fontSize="10" opacity="0.65">{isAnd ? "(A·B)′" : "(A+B)′"}</text>
      <line x1="204" y1="67" x2="254" y2="67" stroke="#1d3345" strokeWidth="2.4" />
      <circle cx="210" cy="67" r="6" fill="#fffdf8" stroke="#1d3345" strokeWidth="2.2" />
      <path d="M254 48 L254 86 L292 67 Z" fill="#fffdf8" stroke="#1d3345" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="299" cy="67" r="6" fill="#fffdf8" stroke="#1d3345" strokeWidth="2.2" />
      <line x1="305" y1="67" x2="356" y2="67" stroke={y ? '#ee5b2b' : '#1d3345'} strokeWidth="2.6" />
      <circle cx={outX} cy="67" r="13" fill={y ? '#ee5b2b' : '#d9d4c8'} stroke={y ? '#ee5b2b' : '#a9a294'} strokeWidth="2" />
      <text x={outX} y="72" textAnchor="middle" fill={y ? '#fff' : '#0c1a26'} fontFamily="'JetBrains Mono Variable', monospace" fontSize="12" fontWeight="700">Y={y ? 1 : 0}</text>
      <text x="158" y="122" textAnchor="middle" fill="#6d7f8e" fontFamily="sans-serif" fontSize="11">{l(`${base} 门`, `${base} gate`, `${base} ゲート`, `${base} 게이트`)}</text>
      <text x="342" y="122" textAnchor="middle" fill="#6d7f8e" fontFamily="sans-serif" fontSize="11">{l('非门（反相器）', 'NOT (inverter)', 'NOT（インバータ）', 'NOT(인버터)')}</text>
      <text x="240" y="146" textAnchor="middle" fill="#0b7d79" fontFamily="'JetBrains Mono Variable', monospace" fontSize="10.5" fontWeight="700">{isAnd ? 'Y = ((A·B)′)′ = A·B' : 'Y = ((A+B)′)′ = A+B'}</text>
    </svg>
  );
}

function XorComposition({ gate, a, b, y, l }: { gate: 'xor' | 'xnor'; a: boolean; b: boolean; y: boolean; l: (zh: string, en: string, ja?: string, ko?: string) => string }) {
  const isXnor = gate === 'xnor';
  const aNot = !a;
  const bNot = !b;
  const topTerm = a && bNot; // A · B'
  const botTerm = aNot && b; // A' · B
  const xor = topTerm || botTerm;

  const sw = (on: boolean, active = SIGNAL, w = 2.2) => ({
    stroke: on ? active : OFF_WIRE,
    strokeWidth: on ? w + 0.5 : w,
    fill: 'none',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  });

  const body = { fill: '#fffdf8', stroke: INK, strokeWidth: 2.2, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

  // Active term path (highlighted with flow animation)
  const flowPaths: string[] = [];
  if (topTerm) flowPaths.push('M194,70 H226 V111 H262');
  if (botTerm) flowPaths.push('M194,176 H238 V135 H252');
  if (!isXnor && y) flowPaths.push('M320,123 H396');
  if (isXnor) flowPaths.push('M320,123 H356', 'M389.5,123 H396');

  return (
    <div>
      <div className="overflow-x-auto">
        <svg viewBox="0 0 440 236" className="mx-auto h-auto w-full min-w-[420px] max-w-[600px]" role="img" aria-label={`${gate} gate-level composition`}>
          {/* A rail */}
          <path d="M14,60 H150" {...sw(a)} />
          <path d="M32,60 V97 H46" {...sw(a)} />
          <text x={16} y={50} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>
            A<tspan fill={a ? SIGNAL : '#7b8794'}> = {a ? 1 : 0}</tspan>
          </text>

          {/* B rail */}
          <path d="M14,186 H150" {...sw(b)} />
          <path d="M32,186 V148 H46" {...sw(b)} />
          <text x={16} y={206} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>
            B<tspan fill={b ? SIGNAL : '#7b8794'}> = {b ? 1 : 0}</tspan>
          </text>

          {/* NOT A */}
          <path d="M46,97 H50" {...sw(a)} />
          <path d="M50,82 L78,97 L50,112 Z" {...body} />
          <circle cx={83.5} cy={97} r={4.5} fill="#fffdf8" stroke={INK} strokeWidth={2.2} />
          <text x={60} y={101} fontSize={9} fontWeight={700} fontFamily={MONO} fill="#4f6272">1</text>
          <path d="M88,97 H120 V166 H150" {...sw(aNot)} />
          <text x={98} y={90} fontSize={9.5} fontWeight={700} fontFamily={MONO} fill={aNot ? SIGNAL : '#7b8794'}>A’</text>

          {/* NOT B with hop over A' wire */}
          <path d="M46,148 H50" {...sw(b)} />
          <path d="M50,133 L78,148 L50,163 Z" {...body} />
          <circle cx={83.5} cy={148} r={4.5} fill="#fffdf8" stroke={INK} strokeWidth={2.2} />
          <text x={60} y={152} fontSize={9} fontWeight={700} fontFamily={MONO} fill="#4f6272">1</text>
          <path d="M88,148 H106 V103 A6,6 0 0 0 106,91 V80 H150" {...sw(bNot)} />
          <text x={110} y={146} fontSize={9.5} fontWeight={700} fontFamily={MONO} fill={bNot ? SIGNAL : '#7b8794'}>B’</text>

          {/* AND 1 : A · B' */}
          <path d="M150,48 H172 A22,22 0 0 1 172,92 H150 Z" {...body} />
          <text x={166} y={74} textAnchor="middle" fontSize={8} fontWeight={700} fontFamily={MONO} fill="#4f6272">AND</text>
          <path d="M194,70 H226 V111 H262" {...sw(topTerm, SIGNAL, 2.4)} />

          {/* AND 2 : A' · B */}
          <path d="M150,154 H172 A22,22 0 0 1 172,198 H150 Z" {...body} />
          <text x={166} y={180} textAnchor="middle" fontSize={8} fontWeight={700} fontFamily={MONO} fill="#4f6272">AND</text>
          <path d="M194,176 H238 V135 H252" {...sw(botTerm, SIGNAL, 2.4)} />

          {/* OR */}
          <path d="M256,96 Q276,96 292,101 Q312,107 320,123 Q312,139 292,145 Q276,150 256,150 Q272,123 256,96 Z" {...body} />
          <text x={282} y={127} textAnchor="middle" fontSize={10} fontWeight={700} fontFamily={MONO} fill="#4f6272">≥1</text>
          <text x={263} y={176} fontSize={9} fontWeight={600} fill="#7b8794">{l('或', 'OR', 'OR', 'OR')}</text>

          {/* optional output inverter */}
          {isXnor && (
            <>
              <path d="M320,123 H356" {...sw(xor, SIGNAL, 2.4)} />
              <path d="M356,109 L380,123 L356,137 Z" {...body} />
              <circle cx={385} cy={123} r={4.5} fill="#fffdf8" stroke={INK} strokeWidth={2.2} />
              <text x={364} y={127} fontSize={9} fontWeight={700} fontFamily={MONO} fill="#4f6272">1</text>
            </>
          )}
          <path d={isXnor ? 'M389.5,123 H396' : 'M320,123 H396'} {...sw(y, SIGNAL, 2.6)} />

          {/* flow highlights */}
          {flowPaths.map((d, i) => (
            <Flow key={i} d={d} />
          ))}

          {/* output chip */}
          <g>
            {y && <rect x={392} y={104} width={46} height={38} rx={19} fill={SIGNAL} opacity={0.16} />}
            <rect x={396} y={108} width={38} height={30} rx={15} fill={y ? SIGNAL : '#fffdf8'} stroke={y ? SIGNAL : INK} strokeWidth={2.2} />
            <text x={415} y={128} textAnchor="middle" fontSize={12.5} fontWeight={700} fontFamily={MONO} fill={y ? '#fff' : INK}>Y={y ? 1 : 0}</text>
          </g>

          {/* term indicators */}
          <g fontFamily={MONO} fontSize={9.5} fontWeight={700}>
            <circle cx={188} cy={36} r={3.5} fill={topTerm ? SIGNAL : '#d5d0c3'} />
            <text x={196} y={39.5} fill={topTerm ? '#c84016' : '#7b8794'}>A·B’ = {topTerm ? 1 : 0}</text>
            <circle cx={336} cy={194} r={3.5} fill={botTerm ? SIGNAL : '#d5d0c3'} />
            <text x={344} y={197.5} fill={botTerm ? '#c84016' : '#7b8794'}>A’·B = {botTerm ? 1 : 0}</text>
          </g>
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] font-semibold">
        <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-ink/70">A’ = {aNot ? 1 : 0}</span>
        <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-ink/70">B’ = {bNot ? 1 : 0}</span>
        <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-ink/70">A·B’ = {topTerm ? 1 : 0}</span>
        <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-ink/70">A’·B = {botTerm ? 1 : 0}</span>
        {isXnor && <span className="rounded-full border border-logic/20 bg-logic-soft px-2.5 py-1 text-logic-dark">Y = (A·B’ + A’·B)’</span>}
      </div>
    </div>
  );
}

/* --------------------------- De Morgan mini --------------------------- */

function DeMorganMini({ gate }: { gate: 'nand' | 'nor' }) {
  const left: 'and' | 'or' = gate === 'nand' ? 'and' : 'or';
  const right: 'and' | 'or' = gate === 'nand' ? 'or' : 'and';
  const eq = gate === 'nand' ? "A' + B'" : "A'·B'";

  const gateSvg = (kind: 'and' | 'or', x: number, stroke: string, withInputBubbles: boolean) => (
    <g>
      {kind === 'and' ? (
        <path d={`M${x},38 H${x + 20} A22,22 0 0 1 ${x + 20},82 H${x} Z`} fill="#fffdf8" stroke={stroke} strokeWidth={2.4} strokeLinejoin="round" />
      ) : (
        <path d={`M${x},38 Q${x + 14},38 ${x + 26},42 Q${x + 40},47 ${x + 48},60 Q${x + 40},73 ${x + 26},78 Q${x + 14},82 ${x},82 Q${x + 8},60 ${x},38 Z`} fill="#fffdf8" stroke={stroke} strokeWidth={2.4} strokeLinejoin="round" />
      )}
      <text x={x + 16} y={64} textAnchor="middle" fontSize={11} fontWeight={700} fontFamily={MONO} fill="#4f6272">
        {kind === 'and' ? '&' : '≥1'}
      </text>
      {withInputBubbles && (
        <>
          <circle cx={x - 9} cy={48} r={4.6} fill="#fffdf8" stroke={stroke} strokeWidth={2.2} />
          <circle cx={x - 9} cy={72} r={4.6} fill="#fffdf8" stroke={stroke} strokeWidth={2.2} />
          <line x1={x - 4.4} y1={48} x2={x + 10} y2={48} stroke={stroke} strokeWidth={2.2} />
          <line x1={x - 4.4} y1={72} x2={x + 10} y2={72} stroke={stroke} strokeWidth={2.2} />
        </>
      )}
    </g>
  );

  const leftX = 56;
  const rightX = 208;
  const leftTip = left === 'and' ? leftX + 42 : leftX + 48;
  const rightTip = right === 'and' ? rightX + 42 : rightX + 48;
  const inX = 20;
  const rightInX = 168;

  return (
    <svg viewBox="0 0 344 116" className="mx-auto h-auto w-full min-w-[320px] max-w-[520px]" role="img" aria-label="De Morgan equivalent">
      {/* left gate inputs */}
      <line x1={inX} y1={48} x2={leftX + 2} y2={48} stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={inX} y1={72} x2={leftX + 2} y2={72} stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <text x={inX} y={40} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>A</text>
      <text x={inX} y={90} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>B</text>
      {gateSvg(left, leftX, INK, false)}
      {/* left output bubble (NAND / NOR) */}
      <circle cx={leftTip + 5.5} cy={60} r={5} fill="#fffdf8" stroke={INK} strokeWidth={2.4} />
      <line x1={leftTip + 10.5} y1={60} x2={leftTip + 34} y2={60} stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <text x={leftTip + 38} y={64} fontSize={12} fontWeight={700} fontFamily={MONO} fill={INK}>Y</text>

      {/* equals */}
      <text x={168} y={67} textAnchor="middle" fontSize={22} fontWeight={700} fill="#9aa6b0">=</text>

      {/* right gate inputs + bubbles */}
      <line x1={rightInX} y1={48} x2={rightX - 13.6} y2={48} stroke={LOGIC} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={rightInX} y1={72} x2={rightX - 13.6} y2={72} stroke={LOGIC} strokeWidth={2.2} strokeLinecap="round" />
      <text x={rightInX} y={40} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>A</text>
      <text x={rightInX} y={90} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>B</text>
      {gateSvg(right, rightX, LOGIC, true)}
      <line x1={rightTip} y1={60} x2={rightTip + 22} y2={60} stroke={LOGIC} strokeWidth={2.2} strokeLinecap="round" />
      <text x={rightTip + 26} y={64} fontSize={12} fontWeight={700} fontFamily={MONO} fill={LOGIC}>Y</text>

      {/* tiny truth note */}
      <text x={172} y={110} textAnchor="middle" fontSize={10} fontWeight={600} fill="#7b8794" fontFamily={MONO}>{eq}</text>
    </svg>
  );
}

/* ------------------------------- main lab ------------------------------- */

export function LogicGateLab({ config }: LabProps) {
  const l = useL();
  const gate = normalizeGate(config?.gate);
  const meta = META[gate];

  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const y = gateOut(gate, a, b);

  const reset = () => {
    setA(false);
    setB(false);
  };

  const names: Record<Gate, string> = {
    and: l('与门', 'AND gate', 'ANDゲート', 'AND 게이트'),
    or: l('或门', 'OR gate', 'ORゲート', 'OR 게이트'),
    not: l('非门 / 反相器', 'NOT gate / inverter', 'NOTゲート / インバータ', 'NOT 게이트 / 인버터'),
    nand: l('与非门', 'NAND gate', 'NANDゲート', 'NAND 게이트'),
    nor: l('或非门', 'NOR gate', 'NORゲート', 'NOR 게이트'),
    xor: l('异或门', 'XOR gate', 'XORゲート', 'XOR 게이트'),
    xnor: l('同或门', 'XNOR gate', 'XNORゲート', 'XNOR 게이트'),
  };

  const descriptions: Record<Gate, string> = {
    and: l(
      '全 1 才出 1：只有 A、B 同时为高电平，输出 Y 才为高。常用于使能控制、地址译码。',
      'All 1s for a 1: Y is HIGH only when both A and B are HIGH. Used for enable gating and address decoding.',
      'すべて 1 のときだけ 1：A と B が両方 HIGH のときだけ Y が HIGH。イネーブル制御やアドレスデコードに使われます。',
      '모두 1일 때만 1: A와 B가 모두 HIGH일 때만 Y가 HIGH입니다. 인에이블 제어와 주소 디코딩에 사용됩니다.',
    ),
    or: l(
      '有 1 就出 1：A、B 中只要有一个为高电平，输出 Y 就为高。常用于中断合并、报警汇总。',
      'Any 1 gives a 1: Y is HIGH when at least one of A or B is HIGH. Used for merging interrupts and alarm signals.',
      'どれか 1 なら 1：A か B の少なくとも一方が HIGH なら Y が HIGH。割り込みの統合やアラームの集約に使われます。',
      '하나라도 1이면 1: A 또는 B 중 하나 이상이 HIGH이면 Y가 HIGH입니다. 인터럽트 합치기, 알람 모음에 사용됩니다.',
    ),
    not: l(
      '输入取反：A=1 时输出 0，A=0 时输出 1。它是能产 1 的最简单门电路，也是构成其他门的基础。',
      'Inverts the input: Y is 0 when A=1 and 1 when A=0. The simplest gate that produces a 1, and the building block of all others.',
      '入力を反転：A=1 で Y=0、A=0 で Y=1。1 を生み出す最も単純なゲートで、他のゲートの基本構成要素です。',
      '입력을 반전: A=1이면 Y=0, A=0이면 Y=1. 1을 만들어 내는 가장 단순한 게이트이며 다른 게이트의 기본 구성 요소입니다.',
    ),
    nand: l(
      '先与后非：A、B 全为 1 时输出 0，其余情况输出 1。NAND 是“通用门”，只用它就能搭出任何逻辑函数。',
      'AND then invert: Y is 0 only when A and B are both 1. NAND is a universal gate — any logic function can be built from NANDs alone.',
      'AND の後で反転：A・B がともに 1 のときだけ Y=0。NAND は万能ゲートで、これだけで任意の論理関数を構成できます。',
      'AND 후 반전: A와 B가 모두 1일 때만 Y=0. NAND는 만능 게이트로, 이것만으로 어떤 논리 함수도 만들 수 있습니다.',
    ),
    nor: l(
      '先或后非：A、B 全为 0 时输出 1，其余情况输出 0。NOR 同样是“通用门”，可搭出任意逻辑函数。',
      'OR then invert: Y is 1 only when A and B are both 0. NOR is also a universal gate — any logic function can be built from NORs alone.',
      'OR の後で反転：A・B がともに 0 のときだけ Y=1。NOR も万能ゲートで、任意の論理関数を構成できます。',
      'OR 후 반전: A와 B가 모두 0일 때만 Y=1. NOR 역시 만능 게이트로 어떤 논리 함수도 만들 수 있습니다.',
    ),
    xor: l(
      '相异出 1：A、B 不同时 Y=1，相同时 Y=0。常用于奇偶校验、半加器求和与二进制比较。',
      'Different gives 1: Y=1 when A and B differ, Y=0 when they match. Used for parity checks, half-adder sums and comparisons.',
      '異なれば 1：A と B が異なるとき Y=1、同じとき Y=0。パリティ検査や半加算器の和、比較に使われます。',
      '다르면 1: A와 B가 다르면 Y=1, 같으면 Y=0. 패리티 검사, 반가산기 합, 비교에 사용됩니다.',
    ),
    xnor: l(
      '相同出 1：A、B 相同时 Y=1，又叫同或门 / 等价门，常用于数值相等比较。',
      'Same gives 1: Y=1 when A and B match. Also called the equivalence gate; used for equality comparison.',
      '同じなら 1：A と B が同じとき Y=1。同値ゲートとも呼ばれ、値の一致比較に使われます。',
      '같으면 1: A와 B가 같으면 Y=1. 동치 게이트라고도 하며 값의 일치 비교에 쓰입니다.',
    ),
  };

  // truth table rows
  const rows: { a: boolean; b?: boolean; y: boolean }[] =
    meta.inputs === 1
      ? [
          { a: false, y: gateOut(gate, false, false) },
          { a: true, y: gateOut(gate, true, false) },
        ]
      : [
          { a: false, b: false, y: gateOut(gate, false, false) },
          { a: false, b: true, y: gateOut(gate, false, true) },
          { a: true, b: false, y: gateOut(gate, true, false) },
          { a: true, b: true, y: gateOut(gate, true, true) },
        ];

  const hasCmos = gate === 'not' || gate === 'nand' || gate === 'nor';
  const isXor = gate === 'xor' || gate === 'xnor';
  const isBasicAndOr = gate === 'and' || gate === 'or';
  const isDeMorgan = gate === 'nand' || gate === 'nor';

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="eyebrow">{l('交互实验 · 逻辑门', 'INTERACTIVE LAB · LOGIC GATE', 'インタラクティブ実験 · 論理ゲート', '인터랙티브 실험 · 논리 게이트')}</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-xl font-bold leading-tight text-ink sm:text-2xl">
              {l('基本逻辑门实验台', 'Basic logic gate bench', '基本論理ゲート実験台', '기본 논리 게이트 실험대')}
            </h3>
            <span className="rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper-50">
              {names[gate]}
            </span>
          </div>
        </div>
        <button type="button" onClick={reset} className="btn-outline btn-sm">
          <RotateCcw className="h-3.5 w-3.5" />
          {l('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      {/* Row 1: live schematic + controls */}
      <div className="grid gap-4 lg:grid-cols-12">
        <LabFrame className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.07] px-4 py-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
              {l('实时逻辑电平', 'LIVE LOGIC LEVELS', 'リアルタイム論理レベル', '실시간 논리 레벨')}
            </span>
            <StatusPill tone={y ? 'good' : 'neutral'}>
              <span className={cn('h-1.5 w-1.5 rounded-full', y ? 'bg-current' : 'bg-ink/30')} />
              {y
                ? l('输出高电平 1', 'Output HIGH (1)', '出力 HIGH (1)', '출력 HIGH (1)')
                : l('输出低电平 0', 'Output LOW (0)', '出力 LOW (0)', '출력 LOW (0)')}
            </StatusPill>
          </div>
          <div className="overflow-x-auto bg-dot-grid px-2 py-4 sm:px-5">
            <LiveGateSvg gate={gate} a={a} b={b} y={y} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.07] bg-white/45 px-4 py-3">
            <div className="flex items-center gap-3">
              <Led on={y} size={24} color={SIGNAL} />
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                  {l('输出指示灯', 'Output LED', '出力インジケータ', '출력 표시등')}
                </div>
                <div className="font-mono text-sm font-bold text-ink">
                  Y = {y ? 1 : 0}
                  <span className="ml-2 text-[11px] font-semibold text-ink/50">{y ? 'HIGH · 5 V' : 'LOW · 0 V'}</span>
                </div>
              </div>
            </div>
            <div className="font-mono text-sm font-bold text-ink/75">Y = {meta.expr}</div>
          </div>
        </LabFrame>

        <div className="lab-panel flex flex-col gap-3 p-4 sm:p-5 lg:col-span-5">
          <div>
            <div className="lab-control-label mb-2">
              <span>{l('输入（点击切换）', 'Inputs (click to toggle)', '入力（クリックで切替）', '입력(클릭하여 전환)')}</span>
              <span className="font-mono text-[10px] text-ink/40">1 = HIGH · 0 = LOW</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <BitButton value={a} onChange={setA} label="A" tone="signal" />
              {meta.inputs === 2 ? (
                <BitButton value={b} onChange={setB} label="B" tone="signal" />
              ) : (
                <span className="rounded-xl border border-dashed border-ink/15 px-3 py-2 text-[11px] text-ink/45">
                  {l('非门只有一个输入 A', 'NOT has a single input A', 'NOT の入力は A のみ', 'NOT는 입력 A 하나만')}
                </span>
              )}
              <div className="ml-auto flex items-center gap-2 rounded-xl border border-ink/10 bg-white/70 px-3 py-2">
                <Led on={y} size={14} color={SIGNAL} />
                <span className="font-mono text-sm font-bold text-ink">Y = {y ? 1 : 0}</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-ink px-4 py-3 text-paper-50 shadow-sm">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper-50/45">
              {l('逻辑表达式', 'Boolean expression', '論理式', '논리식')}
            </div>
            <div className="mt-1 font-mono text-[26px] font-bold leading-tight text-white">Y = {meta.expr}</div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Readout
              label={l('输出 Y', 'Output Y', '出力 Y', '출력 Y')}
              value={y ? '1' : '0'}
              tone={y ? 'signal' : 'ink'}
              hint={y ? l('高电平 · LED 亮', 'HIGH · LED on', 'HIGH · LED 点灯', 'HIGH · LED 켜짐') : l('低电平 · LED 灭', 'LOW · LED off', 'LOW · LED 消灯', 'LOW · LED 꺼짐')}
            />
            <Readout
              label={l('电平状态', 'Logic level', 'レベル状態', '레벨 상태')}
              value={y ? 'HIGH' : 'LOW'}
              tone={y ? 'good' : 'ink'}
              hint={
                meta.inputs === 1
                  ? `A = ${a ? 1 : 0} → Y = ${y ? 1 : 0}`
                  : `A = ${a ? 1 : 0}, B = ${b ? 1 : 0} → Y = ${y ? 1 : 0}`
              }
            />
          </div>

          <div className="rounded-xl border border-ink/[0.08] bg-white/60 px-3.5 py-3 text-[12px] leading-relaxed text-ink/70">
            {descriptions[gate]}
          </div>
        </div>
      </div>

      {/* Row 2: symbols + transistor / gate-level implementation */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lab-panel p-4 sm:p-5 lg:col-span-5">
          <div className="eyebrow">{l('符号对照', 'SYMBOL COMPARISON', '記号の比較', '기호 비교')}</div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-ink/[0.08] bg-white/65 p-3">
              <div className="text-center text-[11px] font-semibold text-ink/60">
                {l('IEC / GB 矩形符号', 'IEC / GB rectangular symbol', 'IEC / GB 矩形記号', 'IEC / GB 사각 기호')}
              </div>
              <div className="mt-1 flex h-[104px] items-center">
                <IecSymbol gate={gate} />
              </div>
              <div className="mt-1 text-center font-mono text-[10px] text-ink/45">
                {l('限定符号', 'qualifying symbol', '限定記号', '한정 기호')}: {meta.iec}
              </div>
            </div>
            <div className="rounded-xl border border-ink/[0.08] bg-white/65 p-3">
              <div className="text-center text-[11px] font-semibold text-ink/60">
                {l('特有形符号', 'Distinctive shape', '特有形記号', '고유 모양 기호')}
              </div>
              <div className="mt-1 flex h-[104px] items-center">
                <StaticShape gate={gate} />
              </div>
              <div className="mt-1 text-center font-mono text-[10px] text-ink/45">ANSI / IEEE · 教材常用</div>
            </div>
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-ink/60">
            {l(
              '输出端的小圆圈叫“反相泡”（bubble），表示取反。把反相泡加到与门、或门、异或门的输出端，就分别得到与非门、或非门、同或门。',
              'The small circle at the output is an inversion bubble. Adding it to AND, OR or XOR gives NAND, NOR or XNOR respectively.',
              '出力端の小さな丸は「反転バブル」で、否定を表します。AND・OR・XOR の出力にバブルを付けると、それぞれ NAND・NOR・XNOR になります。',
              '출력단의 작은 원은 ‘반전 버블’로 부정을 뜻합니다. AND·OR·XOR 출력에 버블을 붙이면 각각 NAND·NOR·XNOR가 됩니다.',
            )}
          </p>
        </div>

        <div className="lab-panel p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="eyebrow">
              {hasCmos
                ? l('CMOS 晶体管级', 'CMOS TRANSISTOR LEVEL', 'CMOS トランジスタレベル', 'CMOS 트랜지스터 레벨')
                : l('门级构成', 'GATE-LEVEL COMPOSITION', 'ゲートレベル構成', '게이트 레벨 구성')}
            </div>
            {hasCmos && (
              <span className="font-mono text-[10px] font-semibold text-ink/45">
                {l('高亮 = 当前输入下导通', 'highlighted = conducting for current inputs', 'ハイライト＝現在の入力で導通', '강조 = 현재 입력에서 도통')}
              </span>
            )}
          </div>
          <div className="mt-3 overflow-x-auto bg-white/50 px-1 py-2">
            {hasCmos ? (
              <CmosMini gate={gate as 'not' | 'nand' | 'nor'} a={a} b={b} y={y} l={l} />
            ) : isXor ? (
              <XorComposition gate={gate as 'xor' | 'xnor'} a={a} b={b} y={y} l={l} />
            ) : (
              <BasicComposition gate={gate as 'and' | 'or'} a={a} b={b} y={y} l={l} />
            )}
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-ink/60">
            {hasCmos
              ? gate === 'not'
                ? l(
                    '反相器 = 1 个 PMOS + 1 个 NMOS：A=0 时 PMOS 导通把 Y 拉到 VDD；A=1 时 NMOS 导通把 Y 拉到 GND。稳态时上、下拉不会同时导通。',
                    'Inverter = 1 PMOS + 1 NMOS: A=0 turns the PMOS on and pulls Y to VDD; A=1 turns the NMOS on and pulls Y to GND. In steady state the pull-up and pull-down never conduct together.',
                    'インバータ＝PMOS 1 個＋NMOS 1 個：A=0 で PMOS が導通し Y を VDD に、A=1 で NMOS が導通し Y を GND に引き込みます。定常状態では上下が同時に導通することはありません。',
                    '인버터 = PMOS 1개 + NMOS 1개: A=0이면 PMOS가 도통해 Y를 VDD로, A=1이면 NMOS가 도통해 Y를 GND로 당깁니다. 정상 상태에서는 풀업과 풀다운이 동시에 도통하지 않습니다.',
                  )
                : gate === 'nand'
                  ? l(
                      'NAND：PMOS 并联上拉、NMOS 串联下拉。只有 A=B=1 时两个 NMOS 同时导通，把 Y 拉低；只要有一个输入为 0，对应的 PMOS 就导通，把 Y 拉高。',
                      'NAND: PMOS in parallel pull up, NMOS in series pull down. Only when A=B=1 do both NMOS conduct and pull Y low; if either input is 0, its PMOS conducts and pulls Y high.',
                      'NAND：PMOS 並列でプルアップ、NMOS 直列でプルダウン。A=B=1 のときだけ 2 つの NMOS が同時に導通して Y を LOW にし、どちらかの入力が 0 なら対応する PMOS が導通して Y を HIGH にします。',
                      'NAND: PMOS 병렬 풀업, NMOS 직렬 풀다운. A=B=1일 때만 두 NMOS가 동시에 도통해 Y를 LOW로 당기고, 입력 중 하나라도 0이면 해당 PMOS가 도통해 Y를 HIGH로 올립니다.',
                    )
                  : l(
                      'NOR：PMOS 串联上拉、NMOS 并联下拉。只有 A=B=0 时两个 PMOS 同时导通，把 Y 拉高；只要有一个输入为 1，对应的 NMOS 就导通，把 Y 拉低。',
                      'NOR: PMOS in series pull up, NMOS in parallel pull down. Only when A=B=0 do both PMOS conduct and pull Y high; if either input is 1, its NMOS conducts and pulls Y low.',
                      'NOR：PMOS 直列でプルアップ、NMOS 並列でプルダウン。A=B=0 のときだけ 2 つの PMOS が同時に導通して Y を HIGH にし、どちらかの入力が 1 なら対応する NMOS が導通して Y を LOW にします。',
                      'NOR: PMOS 직렬 풀업, NMOS 병렬 풀다운. A=B=0일 때만 두 PMOS가 동시에 도통해 Y를 HIGH로 올리고, 입력 중 하나라도 1이면 해당 NMOS가 도통해 Y를 LOW로 당깁니다.',
                    )
              : isBasicAndOr
                ? l(
                    `${gate === 'and' ? '与门' : '或门'}可以由万能门搭出来：${gate === 'and' ? '与非门' : '或非门'}输出再经过一级非门，双重取反抵消，得到 ${gate === 'and' ? 'Y = A·B' : 'Y = A+B'}。数字集成电路里常这样做，因为同一封装里的多余门可以被利用。`,
                    `An ${gate === 'and' ? 'AND' : 'OR'} gate can be built from a universal gate: a ${gate === 'and' ? 'NAND' : 'NOR'} followed by a NOT gate cancels the double inversion and gives ${gate === 'and' ? 'Y = A·B' : 'Y = A+B'}. Real designs often reuse spare gates inside the same package this way.`,
                    `${gate === 'and' ? 'AND' : 'OR'} ゲートは万能ゲートから作れます。${gate === 'and' ? 'NAND' : 'NOR'} の出力に NOT を入れると二重反転が打ち消され、${gate === 'and' ? 'Y = A·B' : 'Y = A+B'} になります。`,
                    `${gate === 'and' ? 'AND' : 'OR'} 게이트는 만능 게이트로 만들 수 있습니다. ${gate === 'and' ? 'NAND' : 'NOR'} 출력에 NOT을 붙이면 이중 반전이 상쇄되어 ${gate === 'and' ? 'Y = A·B' : 'Y = A+B'}가 됩니다.`,
                  )
              : l(
                  `${gate === 'xor' ? '异或' : '同或'}可以拆成与、或、非门：先用非门得到 A'、B'，再用两个与门分别求出 A·B' 与 A'·B，最后用或门合并。${gate === 'xnor' ? '在异或输出后再加一级非门，就得到同或。' : '这就是积之和（SOP）标准形式。'}`,
                  `${gate === 'xor' ? 'XOR' : 'XNOR'} can be built from AND, OR and NOT: inverters form A' and B', two AND gates produce A·B' and A'·B, and an OR gate combines them.${gate === 'xnor' ? ' Invert the XOR result once more to get XNOR.' : ' This is the canonical sum-of-products form.'}`,
                  `${gate === 'xor' ? 'XOR' : 'XNOR'} は AND・OR・NOT で構成できます。NOT で A'、B' を作り、2 つの AND で A·B' と A'·B を求め、OR でまとめます。${gate === 'xnor' ? 'XOR の出力にもう一段 NOT を入れると XNOR になります。' : 'これが積和標準形です。'}`,
                  `${gate === 'xor' ? 'XOR' : 'XNOR'}는 AND·OR·NOT로 만들 수 있습니다. NOT으로 A', B'를 만들고, 두 AND로 A·B'와 A'·B를 구한 뒤 OR로 합칩니다.${gate === 'xnor' ? ' XOR 출력에 NOT을 한 번 더 넣으면 XNOR가 됩니다.' : ' 이것이 곱의 합 표준형입니다.'}`,
                )}
          </p>
        </div>
      </div>

      {/* Row 3: truth table + De Morgan / key note */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lab-panel p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="eyebrow">{l('真值表', 'TRUTH TABLE', '真理値表', '진리표')}</div>
            <span className="font-mono text-[10px] font-semibold text-ink/45">
              {l('高亮行 = 当前输入', 'highlighted row = current input', 'ハイライト行＝現在の入力', '강조 행 = 현재 입력')}
            </span>
          </div>
          <div className="mt-3 overflow-hidden rounded-xl border border-ink/[0.08] bg-white/70">
            <table className="w-full border-collapse text-center font-mono text-sm">
              <thead>
                <tr className="bg-ink/[0.045] text-[10px] uppercase tracking-[0.14em] text-ink/50">
                  <th className="px-2 py-2.5 font-bold">A</th>
                  {meta.inputs === 2 && <th className="px-2 py-2.5 font-bold">B</th>}
                  <th className="px-2 py-2.5 font-bold">Y</th>
                  <th className="px-2 py-2.5 text-left font-bold">{l('说明', 'Note', '説明', '설명')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => {
                  const active = r.a === a && (meta.inputs === 1 || r.b === b);
                  return (
                    <tr
                      key={i}
                      className={cn(
                        'border-t border-ink/[0.07] transition-colors',
                        active ? 'bg-signal-soft' : 'text-ink/55',
                      )}
                    >
                      <td className="relative px-2 py-2.5 font-bold">
                        {active && <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-signal" />}
                        <span className={active ? 'text-ink' : ''}>{r.a ? 1 : 0}</span>
                      </td>
                      {meta.inputs === 2 && <td className={cn('px-2 py-2.5 font-bold', active && 'text-ink')}>{r.b ? 1 : 0}</td>}
                      <td className={cn('px-2 py-2.5 font-bold', r.y ? 'text-signal-dark' : active ? 'text-ink' : 'text-ink/55', active && 'text-base')}>
                        {r.y ? 1 : 0}
                      </td>
                      <td className={cn('px-3 py-2.5 text-left text-[11px]', active ? 'font-semibold text-ink/80' : 'text-ink/45')}>
                        {active
                          ? l('← 当前状态', '← current state', '← 現在の状態', '← 현재 상태')
                          : r.y
                            ? l('输出为 1（高）', 'output is 1 (HIGH)', '出力 1（HIGH）', '출력 1(HIGH)')
                            : l('输出为 0（低）', 'output is 0 (LOW)', '出力 0（LOW）', '출력 0(LOW)')}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lab-panel p-4 sm:p-5 lg:col-span-7">
          {isDeMorgan ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="eyebrow">{l('德·摩根定律', 'DE MORGAN’S LAW', 'ド・モルガンの定理', '드모르간 법칙')}</div>
                <span className="rounded-full border border-logic/15 bg-logic-soft px-2.5 py-1 font-mono text-[11px] font-bold text-logic-dark">
                  {gate === 'nand' ? "(A·B)' = A' + B'" : "(A+B)' = A'·B'"}
                </span>
              </div>
              <div className="mt-2 grid items-center gap-3 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                <div className="overflow-x-auto rounded-xl border border-ink/[0.07] bg-white/60 px-2 py-2">
                  <DeMorganMini gate={gate as 'nand' | 'nor'} />
                </div>
                <div className="space-y-2 text-[12px] leading-relaxed text-ink/70">
                  <p>
                    {gate === 'nand'
                      ? l(
                          '与非门 = 输入取反的或门（负或门）。把输出端的反相泡“推”过门电路到达输入端，同时把“与”换成“或”。',
                          'NAND = OR with inverted inputs (negative-OR). Push the output bubble through the gate to the inputs and swap AND for OR.',
                          'NAND＝入力反転付きの OR（負論理 OR）。出力のバブルをゲートの向こう側の入力へ押し出すと同時に、AND を OR に置き換えます。',
                          'NAND = 입력이 반전된 OR(부논리 OR). 출력 버블을 게이트 반대편 입력으로 밀어내면서 AND를 OR로 바꿉니다.',
                        )
                      : l(
                          '或非门 = 输入取反的与门（负与门）。把输出端的反相泡“推”过门电路到达输入端，同时把“或”换成“与”。',
                          'NOR = AND with inverted inputs (negative-AND). Push the output bubble through the gate to the inputs and swap OR for AND.',
                          'NOR＝入力反転付きの AND（負論理 AND）。出力のバブルをゲートの向こう側の入力へ押し出すと同時に、OR を AND に置き換えます。',
                          'NOR = 입력이 반전된 AND(부논리 AND). 출력 버블을 게이트 반대편 입력으로 밀어내면서 OR를 AND로 바꿉니다.',
                        )}
                  </p>
                  <div className="rounded-lg border border-ink/[0.08] bg-white/70 px-3 py-2 font-mono text-[11px] leading-relaxed text-ink/70">
                    <div className="text-ink/40">{l('口诀', 'Rule of thumb', '覚え方', '암기법')}</div>
                    {l('“断开横线，改变符号”：', '“Break the bar, change the sign”: ', '「バーを切り、記号を変える」：', '“선을 끊고, 기호를 바꾼다”: ')}
                    {gate === 'nand' ? " (A·B)' = A' + B'" : " (A+B)' = A'·B'"}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="eyebrow">{l('要点与提示', 'KEY IDEA & TIPS', 'ポイントとヒント', '핵심과 팁')}</div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-ink/[0.08] bg-white/65 p-3.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-signal" />
                    <span className="text-[12px] font-bold text-ink">{l('怎么记', 'How to remember', '覚え方', '암기법')}</span>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink/65">{descriptions[gate]}</p>
                </div>
                <div className="rounded-xl border border-ink/[0.08] bg-white/65 p-3.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-logic" />
                    <span className="text-[12px] font-bold text-ink">{l('反相泡', 'The inversion bubble', '反転バブル', '반전 버블')}</span>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink/65">
                    {l(
                      '输出端的小圆圈表示取反：AND ↔ NAND、OR ↔ NOR、XOR ↔ XNOR 都只差一个反相泡。',
                      'A small circle at the output means inversion: AND ↔ NAND, OR ↔ NOR and XOR ↔ XNOR differ by exactly one bubble.',
                      '出力端の小さな丸は否定を表します。AND ↔ NAND、OR ↔ NOR、XOR ↔ XNOR はバブル 1 個の違いだけです。',
                      '출력단의 작은 원은 반전을 뜻합니다. AND ↔ NAND, OR ↔ NOR, XOR ↔ XNOR는 버블 하나만 다릅니다.',
                    )}
                  </p>
                </div>
                {isXor && (
                  <div className="rounded-xl border border-ink/[0.08] bg-white/65 p-3.5 sm:col-span-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-block h-2.5 w-2.5 rounded-full bg-current" />
                      <span className="text-[12px] font-bold text-ink">{l('典型用途', 'Typical uses', '主な用途', '대표 용도')}</span>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-ink/65">
                      {gate === 'xor'
                        ? l(
                            '半加器的“和”位 S = A⊕B；奇偶校验位；判断两位是否不同（不等比较器）。',
                            'Sum bit of a half adder S = A⊕B; parity generation/checking; detecting when two bits differ (inequality comparator).',
                            '半加算器の和 S = A⊕B、パリティ生成・検査、2 ビットが異なるかの判定（不一致比較器）。',
                            '반가산기의 합 S = A⊕B, 패리티 생성·검사, 두 비트가 다른지 판별(불일치 비교기).',
                          )
                        : l(
                            '数值相等比较器：两个多位二进制数逐位同或后再相与，结果为 1 表示两数相等。',
                            'Equality comparator: XNOR corresponding bits of two binary numbers, then AND all results — output 1 means the numbers are equal.',
                            '一致比較器：2 つの 2 進数の各ビットを XNOR してから AND し、1 なら両者が等しいと判定します。',
                            '일치 비교기: 두 이진수의 각 비트를 XNOR한 뒤 모두 AND하여 1이면 두 수가 같다고 판정합니다.',
                          )}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default LogicGateLab;
