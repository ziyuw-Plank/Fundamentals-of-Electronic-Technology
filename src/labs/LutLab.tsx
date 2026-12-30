import { useState } from 'react';
import { Cpu, RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { BitButton, LabFrame, Led, Segmented } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { cn } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* LutLab — interactive 2/3-input LUT + FPGA fabric + PLD family       */
/* ------------------------------------------------------------------ */

type Tab = 'lut' | 'pld';
type NIn = 2 | 3;
type FnName = 'and' | 'or' | 'xor' | 'nand' | 'maj' | 'custom';
type PldKind = 'pla' | 'pal' | 'gal' | 'cpld' | 'fpga';

const INK = '#0c1a26';
const WIRE = '#233746';
const SIG = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const PAPER = '#fffdf8';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

function evalFn(n: NIn, fn: Exclude<FnName, 'custom'>, inputs: boolean[]): boolean {
  const ones = inputs.slice(0, n).filter(Boolean).length;
  switch (fn) {
    case 'and':
      return ones === n;
    case 'or':
      return ones >= 1;
    case 'xor':
      return ones % 2 === 1;
    case 'nand':
      return ones !== n;
    case 'maj':
      return ones >= 2;
  }
}

function lutFor(n: NIn, fn: Exclude<FnName, 'custom'>): boolean[] {
  return Array.from({ length: 1 << n }, (_, i) => {
    const inputs = [0, 1, 2].slice(0, n).map((k) => Boolean((i >> (n - 1 - k)) & 1));
    return evalFn(n, fn, inputs);
  });
}

function rowInputs(n: NIn, i: number): boolean[] {
  return [0, 1, 2].slice(0, n).map((k) => Boolean((i >> (n - 1 - k)) & 1));
}

/* ----------------------------- LUT SVG ----------------------------- */

function LutSvg({ nIn, tt, addr, out }: { nIn: NIn; tt: boolean[]; addr: number; out: boolean }) {
  const L = useL();
  const N = 1 << nIn;
  const top = 42;
  const rowH = 246 / N;
  const cellH = Math.min(40, rowH - 8);
  const muxTop = 38;
  const muxBot = 282;
  const inY = (i: number) => muxTop + ((i + 0.5) * (muxBot - muxTop)) / N;
  const selX = nIn === 3 ? [342, 372, 402] : [354, 384];
  const names = ['A', 'B', 'C'].slice(0, nIn);
  const vals = [0, 1, 2].slice(0, nIn).map((k) => Boolean((addr >> (nIn - 1 - k)) & 1));

  return (
    <svg viewBox="0 0 620 344" className="h-auto w-full" role="img" aria-label="LUT memory and multiplexer">
      <rect x="0" y="0" width="620" height="344" rx="16" fill={PAPER} />
      <text x="28" y="22" fontSize="8" fontWeight={700} fill="#48677d" fontFamily={MONO}>
        {L('LUT 存储器 · 真值表（SRAM）', 'LUT memory · truth table (SRAM)', 'LUT メモリ · 真理値表（SRAM）', 'LUT 메모리 · 진리표 (SRAM)')}
      </text>

      {/* memory box */}
      <rect x="28" y="32" width="176" height="268" rx="12" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
      {tt.map((v, i) => {
        const cy = top + (i + 0.5) * rowH;
        const active = i === addr;
        return (
          <g key={i}>
            {active && (
              <rect x="34" y={top + i * rowH + 2} width="164" height={rowH - 4} rx="7" fill="rgba(238,91,43,0.10)" />
            )}
            <text x="42" y={cy + 2.5} fontSize="7" fill="#9bb1c2" fontFamily={MONO}>
              D{i}
            </text>
            <text
              x="100"
              y={cy + 2.5}
              textAnchor="end"
              fontSize="8"
              fontWeight={active ? 700 : 600}
              fill={active ? '#c84016' : '#69879d'}
              fontFamily={MONO}
            >
              {i.toString(2).padStart(nIn, '0')}
            </text>
            <rect
              x="110"
              y={cy - cellH / 2}
              width="86"
              height={cellH}
              rx="6"
              fill={v ? LOGIC : '#ffffff'}
              stroke={active ? SIG : v ? LOGIC : 'rgba(12,26,38,0.2)'}
              strokeWidth={active ? 2.6 : 1.4}
            />
            <text
              x="153"
              y={cy + 0.5}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="11"
              fontWeight={700}
              fill={v ? '#ffffff' : '#9bb1c2'}
              fontFamily={MONO}
            >
              {v ? '1' : '0'}
            </text>
          </g>
        );
      })}

      {/* wires from cells to mux */}
      {tt.map((_, i) => {
        const cy = top + (i + 0.5) * rowH;
        const iy = inY(i);
        const active = i === addr;
        return (
          <path
            key={`w${i}`}
            d={`M196,${cy} C252,${cy} 252,${iy} 308,${iy}`}
            fill="none"
            stroke={active ? SIG : 'rgba(12,26,38,0.22)'}
            strokeWidth={active ? 2.4 : 1.2}
          />
        );
      })}

      {/* mux */}
      <path
        d="M308,38 L448,104 L448,216 L308,282 Z"
        fill="#eef2fd"
        stroke={LOGIC}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <text x="380" y="154" textAnchor="middle" fontSize="13" fontWeight={700} fill="#273b9e" fontFamily="'Space Grotesk Variable', sans-serif">
        MUX
      </text>
      <text x="380" y="169" textAnchor="middle" fontSize="8" fill="#48677d" fontFamily={MONO}>
        {N} : 1
      </text>

      {/* select lines */}
      {selX.map((x, k) => {
        const yb = 282 - ((x - 308) * 66) / 140;
        const on = vals[k];
        return (
          <g key={k}>
            <line x1={x} y1="316" x2={x} y2={yb} stroke={on ? LOGIC : '#9bb1c2'} strokeWidth="1.8" />
            <circle cx={x} cy={yb} r="2.4" fill={on ? LOGIC : '#9bb1c2'} />
            <text
              x={x}
              y="331"
              textAnchor="middle"
              fontSize="8"
              fontWeight={700}
              fill={on ? '#273b9e' : '#69879d'}
              fontFamily={MONO}
            >
              {names[k]}={on ? '1' : '0'}
            </text>
          </g>
        );
      })}
      <text x="292" y="331" textAnchor="end" fontSize="7" fill="#69879d" fontFamily={MONO}>
        {nIn === 3 ? 'S2 S1 S0' : 'S1 S0'}
      </text>

      {/* output + LED */}
      <line x1="448" y1="160" x2="509" y2="160" stroke={out ? SIG : WIRE} strokeWidth={out ? 2.6 : 1.8} strokeLinecap="round" />
      {out && <path className="schematic-wire-flow" d="M448,160 H508" style={{ stroke: SIG }} />}
      <circle cx="520" cy="160" r="19" fill={SIG} opacity={out ? 0.16 : 0} />
      <circle cx="520" cy="160" r="11" fill={out ? SIG : '#d7d3c8'} stroke={out ? '#c84016' : '#b9b3a5'} strokeWidth="1.8" />
      <text x="520" y="139" textAnchor="middle" fontSize="10" fontWeight={700} fill={INK} fontFamily={MONO}>
        Y
      </text>
      <text x="520" y="190" textAnchor="middle" fontSize="11" fontWeight={700} fill={out ? '#c84016' : '#69879d'} fontFamily={MONO}>
        Y = {out ? 1 : 0}
      </text>
    </svg>
  );
}

/* ----------------------------- FPGA fabric SVG ----------------------------- */

function SwitchBox({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 6.5} y={y - 6.5} width="13" height="13" rx="3" fill="#fffdf8" stroke="#c98a12" strokeWidth="1.4" />
      <path
        d={`M${x - 3.4},${y - 3.4} L${x + 3.4},${y + 3.4} M${x - 3.4},${y + 3.4} L${x + 3.4},${y - 3.4}`}
        stroke="#c98a12"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </g>
  );
}

function FpgaFabricSvg() {
  const L = useL();
  const clbX = [64, 226, 388];
  const topJ = [84, 104, 118, 196, 246, 266, 280, 358, 406, 426, 442];
  const botJ = [118, 144, 196, 280, 306, 358, 442, 468];
  const pads = [118, 280, 442];
  const y0 = 108;

  return (
    <svg viewBox="0 0 560 300" className="h-auto w-full" role="img" aria-label="FPGA fabric">
      <rect x="0" y="0" width="560" height="300" rx="16" fill={PAPER} />
      <rect x="14" y="12" width="532" height="266" rx="18" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <text x="30" y="34" fontSize="12" fontWeight={700} fill={INK} fontFamily="'Space Grotesk Variable', sans-serif">
        FPGA
      </text>

      {/* IO pads */}
      {pads.map((cx) => (
        <g key={cx}>
          <rect x={cx - 18} y="4" width="36" height="14" rx="4" fill="#f1ece0" stroke="#69879d" strokeWidth="1.4" />
          <text x={cx} y="14" textAnchor="middle" fontSize="6.5" fontWeight={700} fill="#48677d" fontFamily={MONO}>
            IO
          </text>
          <rect x={cx - 18} y="274" width="36" height="14" rx="4" fill="#f1ece0" stroke="#69879d" strokeWidth="1.4" />
          <text x={cx} y="284" textAnchor="middle" fontSize="6.5" fontWeight={700} fill="#48677d" fontFamily={MONO}>
            IO
          </text>
          <line x1={cx} y1="18" x2={cx} y2="64" stroke="#e8a520" strokeWidth="1.8" />
          <line x1={cx} y1="226" x2={cx} y2="274" stroke="#e8a520" strokeWidth="1.8" />
        </g>
      ))}

      {/* routing channels */}
      <line x1="48" y1="64" x2="512" y2="64" stroke="#e8a520" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="48" y1="226" x2="512" y2="226" stroke="#e8a520" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="196" y1="64" x2="196" y2="226" stroke="#e8a520" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="358" y1="64" x2="358" y2="226" stroke="#e8a520" strokeWidth="2.2" strokeLinecap="round" />

      {/* CLB bodies */}
      {clbX.map((x, idx) => {
        const active = idx === 1;
        return (
          <g key={x}>
            <rect
              x={x}
              y={y0}
              width="108"
              height="76"
              rx="12"
              fill="#fffdf8"
              stroke={active ? SIG : 'rgba(12,26,38,0.28)'}
              strokeWidth={active ? 2.2 : 1.6}
            />
            <text x={x + 60} y={y0 + 15} fontSize="7" fontWeight={700} fill={active ? '#c84016' : '#48677d'} fontFamily={MONO}>
              CLB
            </text>
            <rect x={x + 10} y={y0 + 24} width="42" height="36" rx="7" fill={active ? '#e3e8fc' : '#eef2fd'} stroke={LOGIC} strokeWidth="1.6" />
            <text x={x + 31} y={y0 + 40} textAnchor="middle" fontSize="8.5" fontWeight={700} fill="#273b9e" fontFamily={MONO}>
              LUT
            </text>
            <text x={x + 31} y={y0 + 51} textAnchor="middle" fontSize="5.8" fill="#48677d" fontFamily={MONO}>
              SRAM
            </text>
            <rect x={x + 64} y={y0 + 28} width="34" height="28" rx="6" fill="#fde6dc" stroke={SIG} strokeWidth="1.6" />
            <text
              x={x + 81}
              y={y0 + 42.5}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="8.5"
              fontWeight={700}
              fill="#c84016"
              fontFamily={MONO}
            >
              FF
            </text>
            <line x1={x + 52} y1={y0 + 42} x2={x + 64} y2={y0 + 42} stroke={WIRE} strokeWidth="1.6" />
          </g>
        );
      })}

      {/* pin wires (drawn over the CLB outline so they visibly reach LUT / FF) */}
      {clbX.map((x, idx) => {
        const active = idx === 1;
        return (
          <g key={`pins${x}`}>
            <line x1={x + 20} y1="64" x2={x + 20} y2={y0 + 24} stroke={active ? SIG : WIRE} strokeWidth={active ? 2 : 1.5} />
            <line x1={x + 40} y1="64" x2={x + 40} y2={y0 + 24} stroke={active ? SIG : WIRE} strokeWidth={active ? 2 : 1.5} />
            <line x1={x + 81} y1={y0 + 56} x2={x + 81} y2="226" stroke={active ? SIG : WIRE} strokeWidth={active ? 2 : 1.5} />
          </g>
        );
      })}

      {/* highlighted signal path: IO pad → routing → CLB2 LUT → FF → routing → IO pad */}
      <path className="schematic-wire-flow" d="M280,20 V64 H266 V132" style={{ stroke: SIG }} />
      <path className="schematic-wire-flow" d="M307,164 V226 H280 V274" style={{ stroke: SIG }} />

      {/* switch boxes */}
      {topJ.map((x) => (
        <SwitchBox key={`t${x}`} x={x} y={64} />
      ))}
      {botJ.map((x) => (
        <SwitchBox key={`b${x}`} x={x} y={226} />
      ))}

      <text x="544" y="256" textAnchor="end" fontSize="6.5" fontWeight={700} fill="#98600b" fontFamily={MONO}>
        {L('IO · CLB · 可编程互连', 'IO · CLB · programmable interconnect', 'IO · CLB · プログラマブル配線', 'IO · CLB · 프로그래머블 배선')}
      </text>
    </svg>
  );
}

/* ----------------------------- PLD icons ----------------------------- */

function CrossGrid({
  x,
  y,
  cols,
  rows,
  color,
  dx = 9,
  dy = 12,
}: {
  x: number;
  y: number;
  cols: number;
  rows: number;
  color: string;
  dx?: number;
  dy?: number;
}) {
  return (
    <g>
      {Array.from({ length: cols }, (_, c) => (
        <line key={`c${c}`} x1={x + c * dx} y1={y} x2={x + c * dx} y2={y + (rows - 1) * dy} stroke={color} strokeWidth="1.2" />
      ))}
      {Array.from({ length: rows }, (_, r) => (
        <line key={`r${r}`} x1={x} y1={y + r * dy} x2={x + (cols - 1) * dx} y2={y + r * dy} stroke={color} strokeWidth="1.2" />
      ))}
      {Array.from({ length: cols }).flatMap((_, c) =>
        Array.from({ length: rows }).map((_, r) => {
          const cx = x + c * dx;
          const cy = y + r * dy;
          if ((c + r * 2 + c * r) % 3 === 0) {
            return (
              <g key={`m${c}-${r}`} stroke={color} strokeWidth="1.35" strokeLinecap="round">
                <line x1={cx - 2.3} y1={cy - 2.3} x2={cx + 2.3} y2={cy + 2.3} />
                <line x1={cx - 2.3} y1={cy + 2.3} x2={cx + 2.3} y2={cy - 2.3} />
              </g>
            );
          }
          return <circle key={`d${c}-${r}`} cx={cx} cy={cy} r={1.15} fill={color} opacity={0.38} />;
        }),
      )}
    </g>
  );
}

function PldIcon({ kind }: { kind: PldKind }) {
  return (
    <svg viewBox="0 0 260 130" className="h-auto w-full" role="img" aria-label={`${kind} icon`}>
      <rect width="260" height="130" rx="12" fill={PAPER} />

      {kind === 'pla' && (
        <>
          <text x="14" y="17" fontSize="9" fontWeight={700} fill={INK} fontFamily={MONO}>
            PLA
          </text>
          <path d="M14,44 H34 M14,58 H34 M14,72 H34" fill="none" stroke={TEAL} strokeWidth="1.6" strokeLinecap="round" />
          <CrossGrid x={40} y={38} cols={4} rows={4} color={LOGIC} />
          <path d="M67,38 H142 M67,50 H142 M67,62 H142 M67,74 H142" fill="none" stroke="#69879d" strokeWidth="1.2" />
          <CrossGrid x={142} y={38} cols={4} rows={4} color={SIG} />
          <path d="M169,38 V28 H234 M142,74 V88 H234" fill="none" stroke={WIRE} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="234" cy="28" r="3" fill={INK} />
          <circle cx="234" cy="88" r="3" fill={INK} />
          <text x="53" y="104" textAnchor="middle" fontSize="6.5" fill="#48677d" fontFamily={MONO}>
            AND ×
          </text>
          <text x="158" y="104" textAnchor="middle" fontSize="6.5" fill="#c84016" fontFamily={MONO}>
            OR ×
          </text>
        </>
      )}

      {kind === 'pal' && (
        <>
          <text x="14" y="17" fontSize="9" fontWeight={700} fill={INK} fontFamily={MONO}>
            PAL
          </text>
          <path d="M14,44 H34 M14,58 H34 M14,72 H34" fill="none" stroke={TEAL} strokeWidth="1.6" strokeLinecap="round" />
          <CrossGrid x={40} y={38} cols={4} rows={4} color={LOGIC} />
          <path d="M67,38 H146 M67,50 H146 M67,62 H146 M67,74 H146" fill="none" stroke="#69879d" strokeWidth="1.2" />
          <path
            d="M148,32 Q170,32 184,56 Q170,80 148,80 Q159,56 148,32 Z"
            fill="#eef2fd"
            stroke={LOGIC}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M184,56 H234" fill="none" stroke={WIRE} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="234" cy="56" r="3" fill={INK} />
          <text x="53" y="104" textAnchor="middle" fontSize="6.5" fill="#48677d" fontFamily={MONO}>
            AND ×
          </text>
          <text x="166" y="104" textAnchor="middle" fontSize="6.5" fill="#48677d" fontFamily={MONO}>
            OR fixed
          </text>
        </>
      )}

      {kind === 'gal' && (
        <>
          <text x="14" y="17" fontSize="9" fontWeight={700} fill={INK} fontFamily={MONO}>
            GAL
          </text>
          <path d="M14,44 H34 M14,58 H34 M14,72 H34" fill="none" stroke={TEAL} strokeWidth="1.6" strokeLinecap="round" />
          <CrossGrid x={40} y={38} cols={4} rows={4} color={LOGIC} />
          <path d="M67,38 H116 M67,50 H116 M67,62 H116 M67,74 H116" fill="none" stroke="#69879d" strokeWidth="1.2" />
          <path
            d="M118,32 Q138,32 150,56 Q138,80 118,80 Q128,56 118,32 Z"
            fill="#eef2fd"
            stroke={LOGIC}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M150,56 H168" fill="none" stroke={WIRE} strokeWidth="1.8" />
          <rect x="168" y="36" width="58" height="40" rx="8" fill="#fde6dc" stroke={SIG} strokeWidth="1.7" />
          <text x="197" y="56.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight={700} fill="#c84016" fontFamily={MONO}>
            OLMC
          </text>
          <path d="M226,50 H250" fill="none" stroke={WIRE} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="250" cy="50" r="2.8" fill={INK} />
          <path d="M197,76 V110 H44 V24 H49 V38" fill="none" stroke="#69879d" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M46,31 L49,38 L52,31 Z" fill="#69879d" />
          <text x="118" y="105" textAnchor="middle" fontSize="6" fill="#69879d" fontFamily={MONO}>
            feedback
          </text>
          <text x="53" y="93" textAnchor="middle" fontSize="6.5" fill="#48677d" fontFamily={MONO}>
            AND ×
          </text>
        </>
      )}

      {kind === 'cpld' && (
        <>
          <rect x="6" y="10" width="248" height="110" rx="10" fill="none" stroke="rgba(12,26,38,0.2)" strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="16" y="25" fontSize="8.5" fontWeight={700} fill={INK} fontFamily={MONO}>
            CPLD
          </text>
          {[
            [26, 34],
            [26, 74],
            [182, 34],
            [182, 74],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width="52" height="26" rx="6" fill="#eef2fd" stroke={LOGIC} strokeWidth="1.5" />
              <text x={x + 26} y={y + 13.5} textAnchor="middle" dominantBaseline="central" fontSize="6.5" fontWeight={700} fill="#273b9e" fontFamily={MONO}>
                PAL
              </text>
            </g>
          ))}
          <path
            d="M78,47 H96 M78,87 H96 M164,47 H182 M164,87 H182"
            fill="none"
            stroke="#69879d"
            strokeWidth="1.6"
          />
          <rect x="96" y="42" width="68" height="50" rx="8" fill="#fcf0cf" stroke="#c98a12" strokeWidth="1.5" />
          {[
            [110, 54],
            [130, 54],
            [150, 54],
            [110, 67],
            [130, 67],
            [150, 67],
            [110, 80],
            [130, 80],
            [150, 80],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="2.2" fill="#98600b" opacity={i % 2 === 0 ? 0.85 : 0.25} />
              {(i === 0 || i === 4 || i === 8 || i === 2 || i === 6) && (
                <g stroke="#98600b" strokeWidth="1.1" strokeLinecap="round">
                  <line x1={x - 2.6} y1={y - 2.6} x2={x + 2.6} y2={y + 2.6} />
                  <line x1={x - 2.6} y1={y + 2.6} x2={x + 2.6} y2={y - 2.6} />
                </g>
              )}
            </g>
          ))}
          <text x="130" y="104" textAnchor="middle" fontSize="6" fontWeight={700} fill="#98600b" fontFamily={MONO}>
            SWITCH MATRIX
          </text>
        </>
      )}

      {kind === 'fpga' && (
        <>
          <rect x="6" y="10" width="248" height="110" rx="10" fill="none" stroke="rgba(12,26,38,0.2)" strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="16" y="25" fontSize="8.5" fontWeight={700} fill={INK} fontFamily={MONO}>
            FPGA
          </text>
          <path d="M30,64 H230 M130,22 V106" fill="none" stroke="#e8a520" strokeWidth="2" strokeLinecap="round" />
          {[
            [24, 28],
            [160, 28],
            [24, 84],
            [160, 84],
          ].map(([x, y], i) => (
            <g key={i}>
              <rect x={x} y={y} width="76" height="28" rx="6" fill="#fffdf8" stroke={i === 1 ? SIG : 'rgba(12,26,38,0.3)'} strokeWidth="1.5" />
              <text x={x + 20} y={y + 15.5} textAnchor="middle" dominantBaseline="central" fontSize="6.5" fontWeight={700} fill="#273b9e" fontFamily={MONO}>
                LUT
              </text>
              <line x1={x + 38} y1={y + 5} x2={x + 38} y2={y + 23} stroke="rgba(12,26,38,0.15)" strokeWidth="1" />
              <text x={x + 57} y={y + 15.5} textAnchor="middle" dominantBaseline="central" fontSize="6.5" fontWeight={700} fill="#c84016" fontFamily={MONO}>
                FF
              </text>
            </g>
          ))}
          <path
            d="M100,42 H130 M160,42 H130 M100,98 H130 M160,98 H130 M62,56 V64 M62,64 V84 M198,56 V64 M198,64 V84"
            fill="none"
            stroke={WIRE}
            strokeWidth="1.3"
          />
          {[
            [130, 42],
            [130, 98],
            [62, 64],
            [198, 64],
            [130, 64],
          ].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 4.5} y={y - 4.5} width="9" height="9" rx="2" fill="#fffdf8" stroke="#c98a12" strokeWidth="1.2" />
              <path d={`M${x - 2.2},${y - 2.2} L${x + 2.2},${y + 2.2} M${x - 2.2},${y + 2.2} L${x + 2.2},${y - 2.2}`} stroke="#c98a12" strokeWidth="1" />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

/* ----------------------------- main lab ----------------------------- */

export function LutLab(_props: LabProps) {
  const L = useL();
  const [tab, setTab] = useState<Tab>('lut');

  // LUT state
  const [nIn, setNIn] = useState<NIn>(2);
  const [fn, setFn] = useState<FnName>('xor');
  const [tt, setTt] = useState<boolean[]>(() => lutFor(2, 'xor'));
  const [inputs, setInputs] = useState<boolean[]>([true, false, false]); // A, B, C

  const N = 1 << nIn;
  const addr = [0, 1, 2]
    .slice(0, nIn)
    .reduce((acc, k) => acc * 2 + (inputs[k] ? 1 : 0), 0);
  const out = tt[addr];
  const minterms = tt.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
  const names = ['A', 'B', 'C'].slice(0, nIn);

  const fnOptions: { value: FnName; label: string }[] = (nIn === 3
    ? (['and', 'or', 'xor', 'nand', 'maj'] as const)
    : (['and', 'or', 'xor', 'nand'] as const)
  ).map((f) => ({
    value: f as FnName,
    label: f === 'maj' ? L('多数表决 MAJ', 'MAJORITY', '多数決 MAJ', '다수결 MAJ') : f.toUpperCase(),
  }));

  const expr =
    fn === 'custom'
      ? minterms.length
        ? `Y = Σm(${minterms.join(',')})`
        : 'Y = 0'
      : nIn === 2
        ? {
            and: 'Y = A · B',
            or: 'Y = A + B',
            xor: 'Y = A ⊕ B',
            nand: "Y = (A · B)'",
            maj: 'Y = A · B',
            custom: '',
          }[fn]
        : {
            and: 'Y = A · B · C',
            or: 'Y = A + B + C',
            xor: 'Y = A ⊕ B ⊕ C',
            nand: "Y = (A · B · C)'",
            maj: 'Y = AB + BC + AC',
            custom: '',
          }[fn];

  /* ---------- LUT actions ---------- */
  const toggleInput = (i: number) => setInputs((prev) => prev.map((v, j) => (j === i ? !v : v)));

  const pickFn = (f: FnName) => {
    if (f === 'custom') return;
    if (f === 'maj' && nIn === 2) return;
    setFn(f);
    setTt(lutFor(nIn, f));
  };

  const toggleRow = (i: number) => {
    setTt((prev) => prev.map((v, j) => (j === i ? !v : v)));
    setFn('custom');
  };

  const changeN = (next: NIn) => {
    if (next === nIn) return;
    const nextFn: FnName = next === 2 && fn === 'maj' ? 'and' : fn;
    setNIn(next);
    setFn(nextFn);
    if (nextFn === 'custom') {
      setTt((prev) =>
        next === 3
          ? [prev[0], prev[0], prev[1], prev[1], prev[2], prev[2], prev[3], prev[3]]
          : prev.slice(0, 4),
      );
    } else {
      setTt(lutFor(next, nextFn));
    }
  };

  const reset = () => {
    setTab('lut');
    setNIn(2);
    setFn('xor');
    setTt(lutFor(2, 'xor'));
    setInputs([true, false, false]);
  };

  /* ---------- PLD copy ---------- */
  const pldCards: {
    key: PldKind | 'how';
    name: string;
    full: string;
    tag: string;
    tagCls: string;
    icon?: React.ReactNode;
    desc?: string;
    bullets: string[];
  }[] = [
    {
      key: 'pla',
      name: 'PLA',
      full: L('可编程逻辑阵列', 'Programmable Logic Array', 'プログラマブル・ロジック・アレイ', '프로그래머블 논리 배열'),
      tag: L('与阵列 × · 或阵列 ×', 'AND × · OR ×', 'AND × · OR ×', 'AND × · OR ×'),
      tagCls: 'bg-logic-soft text-logic-dark',
      icon: <PldIcon kind="pla" />,
      desc: L(
        '输入先经可编程与阵列产生乘积项，再经可编程或阵列求和。两个阵列都能编程，乘积项还可以共享，是 PLD 家族中最灵活的结构。',
        'Inputs form product terms in a programmable AND array, then sum them in a programmable OR array. Both planes are programmable and product terms can be shared — the most flexible PLD structure.',
        '入力をプログラマブル AND 面で積項にし、プログラマブル OR 面で和をとる。両面がプログラマブルで積項を共有できる、PLD の中で最も柔軟な構造。',
        '입력을 프로그래머블 AND 평면에서 곱항으로 만들고 프로그래머블 OR 평면에서 합합니다. 두 평면 모두 프로그래머블이고 곱항을 공유할 수 있어 PLD 중 가장 유연한 구조입니다.',
      ),
      bullets: [
        L('两个阵列都可编程 → 多输出可共享乘积项', 'Both planes programmable → product terms shared across outputs', '両面プログラマブル → 複数出力で積項を共有可能', '두 평면 모두 프로그래머블 → 여러 출력이 곱항 공유 가능'),
        L('两级可编程阵列带来更大延迟与面积，成本较高', 'Two programmable planes mean more delay and area at higher cost', '2 段のプログラマブル面により遅延・面積・コストが増える', '2단 프로그래머블 평면으로 지연·면적·비용이 증가'),
        L('早期用于自定义逻辑与小批量替代，现多被 CPLD / FPGA 取代', 'Used early on for custom logic and small-volume replacements; now largely superseded by CPLD / FPGA', '初期のカスタムロジックや小ロット向けに使われ、現在は CPLD / FPGA に置換された', '초기 맞춤형 논리와 소량 대체용으로 쓰였고 지금은 대부분 CPLD/FPGA로 대체'),
      ],
    },
    {
      key: 'pal',
      name: 'PAL',
      full: L('可编程阵列逻辑', 'Programmable Array Logic', 'プログラマブル・アレイ・ロジック', '프로그래머블 어레이 논리'),
      tag: L('与阵列 × · 或阵列固定', 'AND × · OR fixed', 'AND × · OR 固定', 'AND × · OR 고정'),
      tagCls: 'bg-signal-soft text-signal-dark',
      icon: <PldIcon kind="pal" />,
      desc: L(
        '只有与阵列可编程，或阵列是固定连线的或门。牺牲了乘积项共享能力，却换来更简单的结构和更快的速度。',
        'Only the AND array is programmable; the OR array is fixed wiring into OR gates. Giving up product-term sharing buys a simpler structure and faster speed.',
        'AND 面だけがプログラマブルで、OR 面は固定配線の OR ゲート。積項の共有は犠牲になるが、構造が簡単で高速。',
        'AND 평면만 프로그래머블하고 OR 평면은 고정 배선 OR 게이트입니다. 곱항 공유를 포기하는 대신 구조가 단순하고 빠릅니다.',
      ),
      bullets: [
        L('乘积项不能在不同输出间共享，灵活性略低', 'Product terms cannot be shared between outputs — slightly less flexible', '積項を出力間で共有できず、柔軟性はやや低い', '곱항을 출력 간에 공유할 수 없어 유연성이 다소 낮음'),
        L('结构简单 → 延迟小、成本低', 'Simpler structure → lower delay and cost', '構造が簡単 → 遅延小・低コスト', '단순한 구조 → 지연과 비용 절감'),
        L('常采用熔丝工艺：一次性编程（OTP），写完不可改', 'Usually fuse-based: one-time programmable (OTP), not changeable once written', 'ヒューズ方式が多く、一回限りの書込み（OTP）で変更不可', '보통 퓨즈 방식: 1회 프로그래밍(OTP)으로 기록 후 변경 불가'),
      ],
    },
    {
      key: 'gal',
      name: 'GAL',
      full: L('通用阵列逻辑', 'Generic Array Logic', 'ジェネリック・アレイ・ロジック', '범용 어레이 논리'),
      tag: L('可电擦除 · OLMC 宏单元', 'electrically erasable · OLMC', '電気的消去 · OLMC', '전기적 소거 · OLMC'),
      tagCls: 'bg-[#d9f0ee] text-[#075b58]',
      icon: <PldIcon kind="gal" />,
      desc: L(
        '在 PAL 结构上改用可擦写的 EEPROM 工艺，并加入输出逻辑宏单元（OLMC）。OLMC 可配置成组合或时序输出、选择极性并引入反馈，让同一颗芯片能反复改写、适配多种逻辑。',
        'PAL structure upgraded with erasable EEPROM technology and an Output Logic Macrocell (OLMC). The OLMC can be configured for combinational or registered outputs, polarity, and feedback, so one chip can be reprogrammed for many functions.',
        'PAL 構造に消去可能な EEPROM プロセスと出力ロジックマクロセル（OLMC）を追加。OLMC は組合せ／レジスタ出力、極性、フィードバックを設定でき、1 チップを何度も書換えて多用途に使える。',
        'PAL 구조에 지울 수 있는 EEPROM 공정과 출력 논리 매크로셀(OLMC)을 더했습니다. OLMC는 조합/레지스터 출력, 극성, 궤환을 설정할 수 있어 한 칩을 여러 번 고쳐 써 다양한 기능에 맞출 수 있습니다.',
      ),
      bullets: [
        L('EEPROM 浮栅工艺：可反复擦写（约百次量级）', 'EEPROM floating-gate process: rewritable many times', 'EEPROM 浮遊ゲート：繰返し書換え可能', 'EEPROM 부유 게이트: 여러 번 재기록 가능'),
        L('OLMC 可配置输出极性、组合/时序方式与反馈路径', 'OLMC configures polarity, combinational/registered mode and feedback', 'OLMC で極性・組合せ／レジスタ・フィードバックを設定', 'OLMC로 극성, 조합/레지스터, 궤환 경로 설정'),
        L('是 PAL 的直接替代品（如 22V10 系列），适合小板级胶合逻辑', 'A drop-in PAL replacement (e.g. 22V10 family) for board-level glue logic', 'PAL の直接代替（22V10 など）で、ボード上のグルー論理に好適', 'PAL의 직접 대체품(22V10 계열)으로 보드 수준 글루 논리에 적합'),
      ],
    },
    {
      key: 'cpld',
      name: 'CPLD',
      full: L('复杂可编程逻辑器件', 'Complex Programmable Logic Device', 'コンプレックス PLD', '복합 프로그래머블 논리 소자'),
      tag: L('多个 PAL 块 + 互连矩阵 · 非易失', 'multiple PAL blocks + matrix · non-volatile', '複数 PAL ブロック + マトリクス · 不揮発', '다수 PAL 블록 + 매트릭스 · 비휘발'),
      tagCls: 'bg-[#fcf0cf] text-[#98600b]',
      icon: <PldIcon kind="cpld" />,
      desc: L(
        '把多个类似 PAL 的功能块（每个含若干宏单元）通过中央可编程互连矩阵连接起来。它延续了“与-或阵列 + 宏单元”的粗粒度结构，宏单元数量从几十到上千。',
        'Several PAL-like function blocks (each with macrocells) are linked by a central programmable interconnect matrix. It keeps the coarse-grained AND-OR array + macrocell style, scaling from tens to thousands of macrocells.',
        'PAL に似た機能ブロック（各々マクロセルを含む）を中央のプログラマブル相互接続マトリクスで結ぶ。AND-OR アレイ + マクロセルという粗粒度構造を保ち、マクロセル数は数十〜数千。',
        'PAL과 비슷한 기능 블록(각각 매크로셀 포함)들을 중앙 프로그래머블 상호 연결 매트릭스로 연결합니다. AND-OR 어레이 + 매크로셀의 굵은 입자 구조를 유지하며 매크로셀 수는 수십~수천 개입니다.',
      ),
      bullets: [
        L('采用 EEPROM / Flash 配置：非易失，断电不丢配置，上电立刻工作', 'Configured by EEPROM / Flash: non-volatile, keeps its config without power and works immediately at power-up', 'EEPROM / Flash 構成：不揮発で電源を切っても設定を保持し、電源投入直後に動作', 'EEPROM/Flash 구성: 비휘발로 전원을 꺼도 설정이 유지되고 전원 투입 즉시 동작'),
        L('引脚到引脚延迟可预测，时序容易收敛', 'Predictable pin-to-pin delays make timing easy to close', 'ピン間遅延が予測しやすく、タイミング収束が容易', '핀 간 지연을 예측하기 쉬워 타이밍 수렴이 용이'),
        L('适合胶合逻辑、状态机、总线控制、上电时序与接口扩展', 'Suits glue logic, state machines, bus control, power-up sequencing and interface expansion', 'グルー論理、状態機械、バス制御、電源シーケンス、インターフェース拡張に好適', '글루 논리, 상태 머신, 버스 제어, 전원 시�ကွင스, 인터페이스 확장에 적합'),
      ],
    },
    {
      key: 'fpga',
      name: 'FPGA',
      full: L('现场可编程门阵列', 'Field-Programmable Gate Array', 'フィールド・プログラマブル・ゲート・アレイ', '현장 프로그래머블 게이트 어레이'),
      tag: L('LUT + FF 阵列 · 细粒度互连', 'LUT + FF array · fine-grained routing', 'LUT + FF アレイ · 細粒度配線', 'LUT + FF 어레이 · 세밀한 배선'),
      tagCls: 'bg-logic-soft text-logic-dark',
      icon: <PldIcon kind="fpga" />,
      desc: L(
        '不再使用庞大的与-或阵列，而是把大量小查找表（LUT）和触发器（FF）排成阵列，用丰富的可编程互连连接。容量从数千到数百万逻辑单元，还集成 DSP、块 RAM、高速收发器等硬核。',
        'Instead of huge AND-OR arrays, FPGA fabric is an array of small look-up tables (LUTs) and flip-flops (FFs) linked by rich programmable interconnect. Capacity ranges from thousands to millions of logic elements, often with DSP blocks, block RAM and high-speed transceivers.',
        '巨大な AND-OR アレイの代わりに、小さな LUT とフリップフロップ（FF）を多数並べ、豊富なプログラマブル配線で結ぶ。規模は数千〜数百万論理素子に及び、DSP・ブロック RAM・高速トランシーバーなどのハードコアも統合する。',
        '거대한 AND-OR 어레이 대신 작은 LUT와 플립플롭(FF)을 배열하고 풍부한 프로그래머블 배선으로 연결합니다. 규모는 수천~수백만 논리 요소에 이르며 DSP, 블록 RAM, 고속 트랜시버 등의 하드 코어도 통합합니다.',
      ),
      bullets: [
        L('细粒度、可重构：同一芯片可实现 CPU、DSP 流水线、接口桥、AI 加速器', 'Fine-grained and reconfigurable: one chip can become a CPU, DSP pipeline, interface bridge or AI accelerator', '細粒度で再構成可能：同じチップで CPU、DSP パイプライン、インターフェースブリッジ、AI アクセラレータを実現', '세밀하고 재구성 가능: 한 칩으로 CPU, DSP 파이프라인, 인터페이스 브리지, AI 가속기를 구현'),
        L('主流是 SRAM 配置：断电丢失配置，每次上电需从外部 Flash 加载比特流', 'Mainstream FPGAs use SRAM configuration: volatile, so the bitstream is reloaded from external Flash at every power-up', '主流は SRAM 構成：揮発性のため、電源投入のたびに外部 Flash からビットストリームを再ロード', '주류는 SRAM 구성: 휘발성이므로 전원을 켤 때마다 외부 Flash에서 비트스트림을 다시 로드'),
        L('也有 Flash / 反熔丝型非易失 FPGA，适合要求瞬时启动的场合', 'Flash-based and antifuse FPGAs are non-volatile alternatives for instant-on requirements', 'Flash／アンチヒューズ型の不揮発 FPGA もあり、即時起動が求められる用途に適する', 'Flash/안티퓨즈 방식의 비휘발 FPGA도 있어 즉시 부팅이 필요한 곳에 적합'),
      ],
    },
    {
      key: 'how',
      name: L('怎么选？', 'Which one?', 'どれを選ぶ？', '무엇을 고를까?'),
      full: L('工程选型速查', 'Quick selection guide', '選定クイックガイド', '빠른 선택 가이드'),
      tag: L('选型提示', 'selection tips', '選定のヒント', '선택 팁'),
      tagCls: 'bg-ink/[0.06] text-ink/65',
      bullets: [
        L('几十个乘积项的小规模胶合逻辑：GAL 就够用，简单便宜', 'A few dozen product terms of glue logic: a GAL is simple and cheap enough', '数十積項程度のグルー論理なら GAL で十分、安価で簡単', '수십 개 곱항 수준의 글루 논리: GAL이면 충분하고 간단·저렴'),
        L('板级控制、上电即工作、延迟要可预测：选 CPLD（EEPROM/Flash 非易失）', 'Board control, instant-on, predictable timing: choose a CPLD (EEPROM/Flash, non-volatile)', 'ボード制御、即時起動、予測可能な遅延：CPLD（EEPROM/Flash 不揮発）を選ぶ', '보드 제어, 즉시 동작, 예측 가능한 지연: CPLD(EEPROM/Flash 비휘발) 선택'),
        L('复杂数据通路、大容量、算法加速与原型验证：选 FPGA；SRAM 型需配配置 Flash，并要求上电即用则考虑 Flash/反熔丝型', 'Complex datapaths, high capacity, acceleration and prototyping: choose an FPGA; SRAM-based parts need a configuration Flash, or pick Flash/antifuse for instant-on', '複雑なデータパス、大容量、アルゴリズム高速化、プロトタイピング：FPGA を選ぶ。SRAM 型は構成用 Flash が必要で、即時起動が必要なら Flash／アンチヒューズ型を検討', '복잡한 데이터 경로, 고용량, 알고리즘 가속, 프로토타이핑: FPGA 선택. SRAM형은 구성용 Flash가 필요하고 즉시 동작이 필요하면 Flash/안티퓨즈형 고려'),
      ],
    },
  ];

  return (
    <LabFrame className="p-4 sm:p-6">
      {/* header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fcf0cf] text-[#98600b]">
            <Cpu size={20} />
          </span>
          <div>
            <div className="eyebrow">
              {L('数字 · 可编程逻辑', 'Digital · Programmable Logic', 'ディジタル · プログラマブル論理', '디지털 · 프로그래머블 논리')}
            </div>
            <h3 className="mt-0.5 text-lg font-bold text-ink">
              {L('查找表 LUT 与 PLD / FPGA 探索', 'Look-Up Table & PLD / FPGA Explorer', 'LUT と PLD / FPGA 探索ラボ', '룩업 테이블 LUT와 PLD / FPGA 탐험')}
            </h3>
          </div>
        </div>
        <button type="button" className="btn-outline btn-sm" onClick={reset}>
          <RotateCcw size={13} />
          {L('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      <Segmented
        className="mt-4"
        value={tab}
        onChange={setTab}
        options={[
          { value: 'lut', label: L('LUT 查找表实验', 'LUT lab', 'LUT 実験', 'LUT 실험') },
          { value: 'pld', label: L('PLD 家族', 'PLD family', 'PLD ファミリ', 'PLD 패밀리') },
        ]}
      />

      {/* ============================ LUT TAB ============================ */}
      {tab === 'lut' && (
        <>
          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            {/* left: controls + truth table + output */}
            <div className="space-y-4 lg:col-span-4">
              <div className="lab-panel space-y-4 p-4">
                <div>
                  <span className="lab-control-label mb-2">
                    <span>{L('输入个数', 'Number of inputs', '入力数', '입력 수')}</span>
                  </span>
                  <Segmented
                    size="sm"
                    value={nIn}
                    onChange={(v) => changeN(v as NIn)}
                    options={[
                      { value: 2, label: L('2 输入 · 4 位', '2 inputs · 4 bits', '2 入力 · 4 ビット', '2입력 · 4비트') },
                      { value: 3, label: L('3 输入 · 8 位', '3 inputs · 8 bits', '3 入力 · 8 ビット', '3입력 · 8비트') },
                    ]}
                  />
                </div>
                <div>
                  <span className="lab-control-label mb-2">
                    <span>{L('输入电平（点击翻转）', 'Input levels (click to toggle)', '入力レベル（クリックで反転）', '입력 레벨(클릭하여 반전)')}</span>
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {names.map((name, i) => (
                      <BitButton
                        key={name}
                        value={inputs[i]}
                        onChange={() => toggleInput(i)}
                        label={name}
                        tone={i === 0 ? 'signal' : i === 1 ? 'teal' : 'logic'}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <span className="lab-control-label mb-2">
                    <span>{L('预设函数（可再逐行改写）', 'Preset function (then edit any row)', 'プリセット関数（後から行ごとに変更可）', '프리셋 함수(행별로 수정 가능)')}</span>
                    {fn === 'custom' && (
                      <span className="rounded-full bg-[#fdf1d7] px-2 py-0.5 text-[10px] font-semibold text-[#98600b]">
                        {L('自定义', 'custom', 'カスタム', '사용자 정의')}
                      </span>
                    )}
                  </span>
                  <Segmented size="sm" value={fn} onChange={(v) => pickFn(v as FnName)} options={fnOptions} />
                </div>
              </div>

              {/* truth table */}
              <div className="lab-panel p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="eyebrow">
                      {L('真值表 = 存储内容', 'Truth table = stored contents', '真理値表 = 記憶内容', '진리표 = 저장 내용')}
                    </div>
                    <div className="mt-0.5 text-[11px] text-ink/50">
                      {L('点击“存储位”列的 0/1 即可改写该行', 'Click a 0/1 in the “bit” column to edit that row', '「記憶ビット」列の 0/1 をクリックして行を書換え', '"저장 비트" 열의 0/1을 클릭해 해당 행 수정')}
                    </div>
                  </div>
                  <span className="rounded-md bg-ink/[0.05] px-2 py-1 font-mono text-[10px] text-ink/55">
                    {N} × 1 bit
                  </span>
                </div>
                <div className="overflow-hidden rounded-xl border border-ink/10 bg-white/70">
                  <div className="grid grid-cols-[2rem_minmax(0,1fr)_4.2rem_1.4rem] items-center gap-1.5 bg-ink/[0.04] px-2.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-wider text-ink/45">
                    <span>{L('行', 'row', '行', '행')}</span>
                    <span>{names.join(' ')}</span>
                    <span className="text-center">{L('存储位', 'bit', 'ビット', '비트')}</span>
                    <span className="text-center">Y</span>
                  </div>
                  <div className="space-y-0.5 p-1">
                    {tt.map((v, i) => {
                      const active = i === addr;
                      const bits = rowInputs(nIn, i);
                      return (
                        <div
                          key={i}
                          className={cn(
                            'grid grid-cols-[2rem_minmax(0,1fr)_4.2rem_1.4rem] items-center gap-1.5 rounded-lg px-1.5 py-1 transition-colors',
                            active ? 'bg-signal-soft/70 ring-1 ring-signal/30' : 'hover:bg-ink/[0.025]',
                          )}
                        >
                          <span className={cn('font-mono text-[11px] font-bold', active ? 'text-signal-dark' : 'text-ink/40')}>
                            {i}
                          </span>
                          <span className="flex gap-1">
                            {bits.map((b, j) => (
                              <span
                                key={j}
                                className={cn(
                                  'flex h-5 w-5 items-center justify-center rounded font-mono text-[10px] font-bold',
                                  b
                                    ? active
                                      ? 'bg-signal text-white'
                                      : 'bg-ink text-paper-50'
                                    : 'bg-ink/[0.05] text-ink/35',
                                )}
                              >
                                {b ? '1' : '0'}
                              </span>
                            ))}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleRow(i)}
                            aria-pressed={v}
                            aria-label={`D${i}`}
                            className={cn(
                              'h-8 w-full rounded-lg border font-mono text-sm font-bold transition-all active:scale-95',
                              v
                                ? 'border-transparent bg-logic text-white shadow-sm hover:bg-logic-dark'
                                : 'border-ink/12 bg-white text-ink/40 hover:border-logic/50 hover:text-logic-dark',
                            )}
                          >
                            {v ? '1' : '0'}
                          </button>
                          <span className="flex justify-center">
                            <span className={cn('h-2 w-2 rounded-full transition-colors', active ? 'bg-signal' : 'bg-transparent')} />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* output card */}
              <div
                className={cn(
                  'rounded-2xl border p-4 transition-colors',
                  out ? 'border-signal/30 bg-signal-soft/60' : 'border-ink/10 bg-white/70',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                      {L('当前输出', 'Current output', '現在の出力', '현재 출력')}
                    </div>
                    <div className="mt-1 break-words font-mono text-[15px] font-bold text-ink">{expr}</div>
                    <div className="mt-1.5 font-mono text-[11px] leading-relaxed text-ink/55">
                      {names.map((nm, i) => `${nm}=${inputs[i] ? 1 : 0}`).join(' ')} → {L('地址', 'address', 'アドレス', '주소')} {addr.toString(2).padStart(nIn, '0')}₂ = {addr}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-ink/55">
                      D{addr} = {tt[addr] ? 1 : 0}
                      {minterms.length > 0 && fn !== 'custom' && (
                        <span className="ml-2 text-ink/40">Σm({minterms.join(', ')})</span>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-center gap-1.5">
                    <Led on={out} color="#ee5b2b" size={24} />
                    <span className={cn('font-mono text-2xl font-bold leading-none', out ? 'text-signal-dark' : 'text-ink/35')}>
                      {out ? '1' : '0'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* right: LUT schematic */}
            <div className="space-y-4 lg:col-span-8">
              <div className="lab-panel p-3 sm:p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
                  <div>
                    <div className="eyebrow">
                      {L('LUT 结构：真值表存储器 + 多路选择器', 'LUT structure: truth-table memory + multiplexer', 'LUT 構造：真理値表メモリ + マルチプレクサ', 'LUT 구조: 진리표 메모리 + 멀티플렉서')}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-ink">
                      {L(
                        `${nIn} 个输入作为地址选中 2^${nIn} = ${N} 个存储位中的一个`,
                        `${nIn} inputs address one of 2^${nIn} = ${N} stored bits`,
                        `${nIn} 本の入力が 2^${nIn} = ${N} 個の記憶ビットから 1 つを選ぶ`,
                        `${nIn}개 입력이 2^${nIn} = ${N}개 저장 비트 중 하나를 주소로 선택`,
                      )}
                    </div>
                  </div>
                  <span className="rounded-full bg-logic-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-logic-dark">
                    {nIn} → {N} → 1
                  </span>
                </div>
                <LutSvg nIn={nIn} tt={tt} addr={addr} out={out} />
                <p className="mt-2 px-1 text-[11px] leading-relaxed text-ink/50">
                  {L(
                    '橙色高亮的是当前输入选中的一行：地址 110 选中存储位 D6，它的值直接送到输出 Y。把这一列 2ⁿ 个存储位换成别的 0/1 组合，就得到另一个逻辑函数——不需要改动任何连线。',
                    'The orange highlight marks the row selected by the current inputs: address 110 picks stored bit D6, whose value goes straight to output Y. Rewrite those 2ⁿ stored bits and you get another logic function — with no wiring changes.',
                    'オレンジのハイライトは現在の入力が選んだ行：アドレス 110 が記憶ビット D6 を選び、その値がそのまま出力 Y へ届く。この 2ⁿ ビットの 0/1 を書換えれば、配線を変えずに別の論理関数になる。',
                    '주황색 강조는 현재 입력이 선택한 행입니다. 주소 110이 저장 비트 D6을 고르고 그 값이 그대로 출력 Y로 전달됩니다. 이 2ⁿ개 저장 비트의 0/1을 바꾸면 배선을 건드리지 않고도 다른 논리 함수가 됩니다.',
                  )}
                </p>
              </div>

              {/* mini facts */}
              <div className="grid gap-2.5 sm:grid-cols-3">
                {[
                  {
                    k: L('2 输入 LUT', '2-input LUT', '2 入力 LUT', '2입력 LUT'),
                    v: '4 bit',
                    s: L('2⁴ = 16 种函数', '2⁴ = 16 functions', '2⁴ = 16 通りの関数', '2⁴ = 16가지 함수'),
                  },
                  {
                    k: L('3 输入 LUT', '3-input LUT', '3 入力 LUT', '3입력 LUT'),
                    v: '8 bit',
                    s: L('2⁸ = 256 种函数', '2⁸ = 256 functions', '2⁸ = 256 通りの関数', '2⁸ = 256가지 함수'),
                  },
                  {
                    k: L('4 输入 LUT', '4-input LUT', '4 入力 LUT', '4입력 LUT'),
                    v: '16 bit',
                    s: L('2¹⁶ = 65 536 种函数', '2¹⁶ = 65,536 functions', '2¹⁶ = 65,536 通りの関数', '2¹⁶ = 65,536가지 함수'),
                  },
                ].map((c) => (
                  <div key={c.k} className="rounded-xl border border-ink/10 bg-white/70 px-3 py-2.5">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">{c.k}</div>
                    <div className="mt-0.5 flex items-baseline gap-2">
                      <span className="font-mono text-base font-bold text-logic-dark">{c.v}</span>
                      <span className="text-[11px] text-ink/55">{c.s}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FPGA fabric */}
          <div className="lab-panel mt-5 p-3 sm:p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
              <div>
                <div className="eyebrow">
                  {L('FPGA 基本结构', 'Inside an FPGA', 'FPGA の基本構造', 'FPGA 기본 구조')}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink">
                  {L(
                    '可配置逻辑块（LUT + 触发器）阵列 + 可编程互连 + I/O 单元',
                    'Array of configurable logic blocks (LUT + flip-flop) + programmable interconnect + I/O blocks',
                    '構成可能ロジックブロック（LUT + FF）アレイ + プログラマブル配線 + I/O ブロック',
                    '구성 가능 논리 블록(LUT + FF) 어레이 + 프로그래머블 배선 + I/O 블록',
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-ink/55">
                <span className="rounded-md border border-ink/10 bg-white/70 px-1.5 py-0.5">CLB = LUT + FF</span>
                <span className="rounded-md border border-ink/10 bg-white/70 px-1.5 py-0.5">IO</span>
                <span className="rounded-md border border-[#c98a12]/25 bg-[#fcf0cf]/70 px-1.5 py-0.5">× = switch</span>
              </div>
            </div>
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <FpgaFabricSvg />
              </div>
              <div className="space-y-2.5 lg:col-span-5">
                <ul className="space-y-2.5 text-[13px] leading-relaxed text-ink/75">
                  <li className="flex gap-2.5">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-logic" />
                    <span>
                      {L(
                        'CLB（可配置逻辑块）：每个 CLB 含若干 LUT 和触发器。LUT 完成组合逻辑（如 6 输入 LUT = 64 bit），触发器负责寄存与时序逻辑；输出可选组合直接输出或经 FF 打一拍。',
                        'CLB (configurable logic block): each contains LUTs and flip-flops. The LUT does combinational logic (a 6-input LUT holds 64 bits); the FF registers it for sequential logic. The output can be combinational or registered.',
                        'CLB（構成可能ロジックブロック）：LUT と FF を含む。LUT が組合せ論理（6 入力 LUT なら 64 ビット）を担い、FF がレジスタと順序論理を担う。出力は組合せのままか FF 経由かを選べる。',
                        'CLB(구성 가능 논리 블록): LUT와 FF를 포함합니다. LUT는 조합 논리(6입력 LUT는 64비트)를, FF는 레지스터와 순차 논리를 담당하며 출력은 조합 또는 FF 경유를 선택할 수 있습니다.',
                      )}
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#e8a520]" />
                    <span>
                      {L(
                        '可编程互连：水平和垂直布线通道 + 开关矩阵（图中 × 小方块）。配置 SRAM 决定哪个开关导通，从而把任意 CLB 的输入/输出和 IO 连在一起；橙色虚线是一条示例信号路径。',
                        'Programmable interconnect: horizontal and vertical routing channels plus switch boxes (the little × squares). Configuration SRAM decides which switches conduct, wiring any CLB input/output to any other; the orange dashes trace one example path.',
                        'プログラマブル配線：水平・垂直の配線チャネルとスイッチボックス（× の小四角）。構成用 SRAM がどのスイッチを導通させるかを決め、任意の CLB 入出力や IO を結ぶ。オレンジの破線は一例の信号経路。',
                        '프로그래머블 배선: 수평·수직 배선 채널과 스위치 박스(× 작은 사각형). 구성 SRAM이 어떤 스위치를 켤지 정해 임의의 CLB 입출력과 IO를 연결하며, 주황 점선은 한 예시 경로입니다.',
                      )}
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                    <span>
                      {L(
                        '配置存储：CLB 里的 LUT 真值表和互连开关的通断都保存在 SRAM 配置单元中 → 断电丢失，每次上电都要重新加载比特流（通常来自外部 Flash）。也有用 Flash / 反熔丝的 FPGA。',
                        'Configuration memory: the LUT truth tables and switch settings live in SRAM cells → volatile, so the bitstream must be reloaded at every power-up (usually from external Flash). Flash-based and antifuse FPGAs exist too.',
                        '構成メモリ：LUT の真理値表と配線スイッチの設定は SRAM セルに保存される → 揮発性のため、電源投入のたびにビットストリーム（通常は外部 Flash）を再ロードする。Flash／アンチヒューズ型の FPGA もある。',
                        '구성 메모리: LUT 진리표와 배선 스위치 설정은 SRAM 셀에 저장됩니다 → 휘발성이므로 전원을 켤 때마다 비트스트림(보통 외부 Flash)을 다시 로드해야 합니다. Flash/안티퓨즈 FPGA도 있습니다.',
                      )}
                    </span>
                  </li>
                </ul>
                <div className="rounded-xl border border-ink/10 bg-paper-50 px-3 py-2.5 font-mono text-[11px] leading-relaxed text-ink/70">
                  <div>LUT bits = 2ⁿ &nbsp;→&nbsp; 3-input: 8 bit, 4-input: 16 bit, 6-input: 64 bit</div>
                  <div>functions = 2^(2ⁿ) &nbsp;→&nbsp; 3-input: 256, 4-input: 65 536</div>
                  <div>Y = D[addr] &nbsp;←&nbsp; addr = {'{'}A, B, C{'}'}</div>
                </div>
              </div>
            </div>
          </div>

          {/* LUT notes */}
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              {
                title: L('LUT 就是“会查表”的组合逻辑', 'A LUT is combinational logic that looks up a table', 'LUT は「表を引く」組合せ論理', 'LUT는 표를 찾는 조합 논리'),
                text: L(
                  'n 个输入拼成地址，从 2ⁿ 个 SRAM 单元中选出 1 位作为输出。它不靠门电路搭出函数，而是把函数的真值表直接存起来。任何 n 输入布尔函数都能装进同一个 LUT——只要改写这 2ⁿ 位内容。',
                  'The n inputs form an address that selects one of 2ⁿ SRAM bits as the output. Instead of building gates, it simply stores the function’s truth table. Any n-input Boolean function fits in the same LUT — just rewrite its 2ⁿ bits.',
                  'n 本の入力がアドレスを作り、2ⁿ 個の SRAM セルから 1 ビットを選んで出力する。ゲートで関数を作るのではなく、真理値表をそのまま記憶する。任意の n 入力論理関数が同じ LUT に入る——2ⁿ ビットを書き換えるだけ。',
                  'n개 입력이 주소를 이루어 2ⁿ개 SRAM 셀 중 1비트를 출력으로 고릅니다. 게이트로 함수를 만드는 대신 진리표를 그대로 저장합니다. 어떤 n입력 불 함수든 같은 LUT에 들어가며, 2ⁿ비트만 고쳐 쓰면 됩니다.',
                ),
              },
              {
                title: L('LUT + 触发器 = 基本逻辑单元', 'LUT + flip-flop = a basic logic element', 'LUT + FF = 基本論理素子', 'LUT + 플립플롭 = 기본 논리 요소'),
                text: L(
                  'LUT 负责组合逻辑，D 触发器负责记住状态。把若干 LUT 与 FF 级联，就能搭出加法器、计数器、状态机乃至 CPU 数据通路；触发器让同步时序设计成为可能。',
                  'The LUT handles combinational logic and the D flip-flop stores state. Cascading LUTs and FFs builds adders, counters, state machines and even CPU datapaths; the flip-flops make synchronous design possible.',
                  'LUT が組合せ論理を、D フリップフロップが状態を担当する。LUT と FF を縦続すれば加算器、カウンタ、状態機械、さらには CPU のデータパスまで作れる。',
                  'LUT는 조합 논리를, D 플립플롭은 상태를 담당합니다. LUT와 FF를 이어 붙이면 가산기, 카운터, 상태 머신乃至 CPU 데이터 경로까지 만들 수 있습니다.',
                ),
              },
              {
                title: L('可编程互连决定了“现场可编程”', 'Programmable interconnect makes it field-programmable', 'プログラマブル配線が「現場で書換え可能」を実現', '프로그래머블 배선이 현장 재구성을 가능하게'),
                text: L(
                  '光有 LUT 还不够：芯片里成千上万个 LUT 之间必须能任意连接。由配置 SRAM 控制的开关矩阵把布线通道接通或断开，于是同一块芯片可以被重新“布线”成完全不同的电路。',
                  'LUTs alone are not enough: thousands of them must be connectable at will. Switch boxes controlled by configuration SRAM open or close routing tracks, so the same chip can be re-wired into a completely different circuit.',
                  'LUT だけでは不十分で、数千個の LUT を自在に結ぶ必要がある。構成 SRAM で制御されるスイッチマトリクスが配線チャネルを開閉するため、同じチップを全く別の回路に「再配線」できる。',
                  'LUT만으로는 부족하며 수천 개의 LUT를 자유롭게 연결해야 합니다. 구성 SRAM이 제어하는 스위치 매트릭스가 배선 채널을 열고 닫으므로 같은 칩을 전혀 다른 회로로 다시 "배선"할 수 있습니다.',
                ),
              },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-ink/10 bg-white/70 p-4">
                <div className="text-[13px] font-bold text-ink">{c.title}</div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-ink/65">{c.text}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ============================ PLD TAB ============================ */}
      {tab === 'pld' && (
        <>
          <div className="mt-5">
            <p className="max-w-3xl text-[13px] leading-relaxed text-ink/70">
              {L(
                '可编程逻辑器件（PLD）让硬件像软件一样被“编程”：芯片出厂时功能未定，用户通过烧录或加载配置来定义它实现的数字电路。从两级“与-或”阵列到 LUT + 触发器阵列，集成度与灵活性一路演进。',
                'Programmable logic devices (PLDs) let hardware be “programmed” like software: the chip ships uncommitted, and the user defines its digital function by burning fuses or loading a configuration. From two-level AND-OR arrays to LUT + flip-flop fabrics, integration and flexibility keep growing.',
                'PLD はハードウェアをソフトウェアのように「プログラム」できる素子。出荷時は機能が未定で、書込みや構成データのロードによって実現するディジタル回路を定義する。2 段の AND-OR アレイから LUT + FF アレイへ、集積度と柔軟性が進化してきた。',
                'PLD는 하드웨어를 소프트웨어처럼 "프로그래밍"할 수 있게 합니다. 출하 시 기능이 정해지지 않았고, 사용자가 굽거나 구성을 로드해 디지털 회로를 정의합니다. 2단 AND-OR 어레이에서 LUT + FF 어레이로 집적도와 유연성이 계속 발전했습니다.',
              )}
            </p>
          </div>

          {/* evolution strip */}
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-ink/10 bg-white/60 px-4 py-3">
            {['PLA', 'PAL', 'GAL', 'CPLD', 'FPGA'].map((name, i, arr) => (
              <span key={name} className="inline-flex items-center gap-2">
                <span
                  className={cn(
                    'rounded-full px-3 py-1 font-mono text-xs font-bold',
                    i === 0
                      ? 'bg-logic-soft text-logic-dark'
                      : i === 1
                        ? 'bg-signal-soft text-signal-dark'
                        : i === 2
                          ? 'bg-[#d9f0ee] text-[#075b58]'
                          : i === 3
                            ? 'bg-[#fcf0cf] text-[#98600b]'
                            : 'bg-ink text-paper-50',
                  )}
                >
                  {name}
                </span>
                {i < arr.length - 1 && <span className="text-ink/30">→</span>}
              </span>
            ))}
            <span className="ml-auto text-[11px] text-ink/50">
              {L('两级与-或阵列 → 宏单元 + 互连矩阵 → LUT + FF + 细粒度互连', 'two-level AND-OR → macrocells + matrix → LUT + FF + fine-grained routing', '2 段 AND-OR → マクロセル + マトリクス → LUT + FF + 細粒度配線', '2단 AND-OR → 매크로셀 + 매트릭스 → LUT + FF + 세밀한 배선')}
            </span>
          </div>

          {/* non-volatile vs volatile callout */}
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-[#98600b]/20 bg-[#fdf1d7]/60 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#98600b]">
                <span className="h-2 w-2 rounded-full bg-[#e8a520]" />
                {L('CPLD：EEPROM / Flash 配置 → 非易失', 'CPLD: EEPROM / Flash configuration → non-volatile', 'CPLD：EEPROM / Flash 構成 → 不揮発', 'CPLD: EEPROM / Flash 구성 → 비휘발')}
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink/70">
                {L(
                  '配置位保存在浮栅存储单元里，断电后依然保留。上电瞬间逻辑就生效，不需要外部配置芯片——很适合做板级“上电即用”的胶合逻辑、复位与电源时序控制。',
                  'Configuration bits sit in floating-gate cells and survive power-off. Logic is alive the instant power comes up, with no external configuration chip — ideal for instant-on board glue logic, reset and power sequencing.',
                  '構成ビットは浮遊ゲート素子に保存され、電源を切っても保持される。電源投入の瞬間に論理が有効になり、外部構成チップも不要——基板上の即時動作グルー論理やリセット・電源シーケンス制御に最適。',
                  '구성 비트가 부유 게이트 셀에 저장되어 전원을 꺼도 유지됩니다. 전원이 들어오는 순간 논리가 살아나며 외부 구성 칩도 필요 없어, 보드의 즉시 동작 글루 논리와 리셋·전원 시퀀스 제어에 알맞습니다.',
                )}
              </p>
            </div>
            <div className="rounded-2xl border border-signal/20 bg-signal-soft/50 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-signal-dark">
                <span className="h-2 w-2 rounded-full bg-signal" />
                {L('SRAM 型 FPGA：配置位存在 SRAM 中 → 易失', 'SRAM-based FPGA: configuration lives in SRAM → volatile', 'SRAM 型 FPGA：構成ビットは SRAM に保存 → 揮発性', 'SRAM형 FPGA: 구성 비트를 SRAM에 저장 → 휘발성')}
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink/70">
                {L(
                  '查找表内容与互连开关状态都在 SRAM 单元里，断电即消失。所以每次上电都要把比特流从外部 Flash（或由处理器）重新加载，通常需要几毫秒到上百毫秒；配置期间 I/O 处于高阻或已知状态。',
                  'LUT contents and switch states live in SRAM cells and vanish when power is removed. Every power-up must reload the bitstream from external Flash (or a host processor), typically taking milliseconds to ~100 ms; I/Os stay high-Z or in a known state during configuration.',
                  'LUT の内容と配線スイッチの状態は SRAM セルにあり、電源を切ると消える。そのため電源投入のたびに外部 Flash（またはホスト）からビットストリームを再ロードする必要があり、通常数 ms〜100 ms 程度かかる。構成中 I/O はハイインピーダンスまたは既知の状態。',
                  'LUT 내용과 배선 스위치 상태가 SRAM 셀에 있어 전원을 끄면 사라집니다. 그래서 전원을 켤 때마다 외부 Flash(또는 호스트 프로세서)에서 비트스트림을 다시 로드해야 하며 보통 수 ms~100 ms가 걸립니다. 구성 중에는 I/O가 하이임피던스 또는 알려진 상태를 유지합니다.',
                )}
              </p>
            </div>
          </div>

          {/* PLD cards */}
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {pldCards.map((c) => (
              <div key={c.key} className="lab-panel flex flex-col p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-base font-bold text-ink">{c.name}</div>
                    <div className="text-[11px] font-semibold text-ink/45">{c.full}</div>
                  </div>
                  <span className={cn('rounded-full px-2.5 py-1 text-[10px] font-bold', c.tagCls)}>{c.tag}</span>
                </div>
                {c.icon && <div className="mt-3 overflow-hidden rounded-xl border border-ink/[0.07] bg-white/60 p-2">{c.icon}</div>}
                {c.desc && <p className="mt-3 text-[12px] leading-relaxed text-ink/70">{c.desc}</p>}
                <ul className={cn('space-y-2 text-[12px] leading-relaxed text-ink/65', c.desc ? 'mt-3' : 'mt-3')}>
                  {c.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span
                        className={cn(
                          'mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full',
                          c.key === 'pla'
                            ? 'bg-logic'
                            : c.key === 'pal'
                              ? 'bg-signal'
                              : c.key === 'gal'
                                ? 'bg-[#0b7d79]'
                                : c.key === 'cpld'
                                  ? 'bg-[#e8a520]'
                                  : c.key === 'fpga'
                                    ? 'bg-logic'
                                    : 'bg-ink/40',
                        )}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* summary table */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-ink/10 bg-white/70">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-[12px]">
                <thead>
                  <tr className="border-b border-ink/10 bg-ink/[0.035]">
                    <th className="px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-ink/45">
                      {L('特性', 'Feature', '特性', '특성')}
                    </th>
                    {['PLA', 'PAL', 'GAL', 'CPLD', 'FPGA'].map((n) => (
                      <th key={n} className="px-4 py-2.5 font-mono text-xs font-bold text-ink/80">
                        {n}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      k: L('可编程部分', 'Programmable part', 'プログラマブル部分', '프로그래머블 부분'),
                      v: [
                        L('与阵列 + 或阵列', 'AND + OR planes', 'AND 面 + OR 面', 'AND + OR 평면'),
                        L('仅与阵列', 'AND plane only', 'AND 面のみ', 'AND 평면만'),
                        L('仅与阵列 + OLMC', 'AND plane + OLMC', 'AND 面 + OLMC', 'AND 평면 + OLMC'),
                        L('PAL 块 + 互连矩阵', 'PAL blocks + matrix', 'PAL ブロック + マトリクス', 'PAL 블록 + 매트릭스'),
                        L('LUT + FF + 互连', 'LUT + FF + routing', 'LUT + FF + 配線', 'LUT + FF + 배선'),
                      ],
                    },
                    {
                      k: L('擦除 / 编程', 'Erase / program', '消去・書込み', '소거/프로그래밍'),
                      v: [
                        L('通常 OTP（熔丝）', 'usually OTP (fuse)', '通常 OTP（ヒューズ）', '보통 OTP(퓨즈)'),
                        L('OTP（熔丝）', 'OTP (fuse)', 'OTP（ヒューズ）', 'OTP(퓨즈)'),
                        L('电擦除 EEPROM', 'electrical EEPROM', '電気的消去 EEPROM', '전기적 EEPROM'),
                        L('电擦除 EEPROM/Flash', 'electrical EEPROM/Flash', '電気的消去 EEPROM/Flash', '전기적 EEPROM/Flash'),
                        L('SRAM 为主（也有 Flash / 反熔丝）', 'mostly SRAM (also Flash / antifuse)', '主に SRAM（Flash／アンチヒューズも）', '주로 SRAM (Flash/안티퓨즈도 있음)'),
                      ],
                    },
                    {
                      k: L('配置易失性', 'Config volatility', '構成の揮発性', '구성 휘발성'),
                      v: [
                        L('非易失', 'non-volatile', '不揮発', '비휘발'),
                        L('非易失', 'non-volatile', '不揮発', '비휘발'),
                        L('非易失', 'non-volatile', '不揮発', '비휘발'),
                        L('非易失（上电即用）', 'non-volatile (instant-on)', '不揮発（即時起動）', '비휘발(즉시 동작)'),
                        L('SRAM 型易失（需加载）', 'SRAM type volatile (needs loading)', 'SRAM 型は揮発（ロード要）', 'SRAM형 휘발(로드 필요)'),
                      ],
                    },
                    {
                      k: L('相对规模与特点', 'Scale & character', '規模・特徴', '규모·특징'),
                      v: [
                        L('小规模，灵活但慢', 'small; flexible but slow', '小規模、柔軟だが低速', '소규모, 유연하지만 느림'),
                        L('小规模，快而便宜', 'small; fast and cheap', '小規模、高速・安価', '소규모, 빠르고 저렴'),
                        L('小规模，可反复改写', 'small; rewritable', '小規模、繰返し書換え可', '소규모, 재기록 가능'),
                        L('中等规模，延迟可预测', 'medium; predictable timing', '中規模、遅延予測可能', '중규모, 예측 가능한 지연'),
                        L('大规模，高密度可重构', 'large; dense and reconfigurable', '大規模、高密度・再構成可能', '대규모, 고밀도·재구성 가능'),
                      ],
                    },
                  ].map((row) => (
                    <tr key={row.k} className="border-b border-ink/[0.06] last:border-0">
                      <td className="whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold text-ink/55">{row.k}</td>
                      {row.v.map((cell, i) => (
                        <td key={i} className="px-4 py-2.5 text-ink/75">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </LabFrame>
  );
}

export default LutLab;
