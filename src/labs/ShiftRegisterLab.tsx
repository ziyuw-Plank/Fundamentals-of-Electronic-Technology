import { useEffect, useId, useState } from 'react';
import { BitButton, Led, Segmented, StatusPill, Toggle } from '../components/lab/ui';
import { cn, toBits } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import type { LabProps } from './types';

type LFn = ReturnType<typeof useL>;
type Mode = '00' | '01' | '10' | '11';
type RecMode = Mode | 'clr';

/* ------------------------------------------------------------------ */
/* 74HC194 state machine                                               */
/* ------------------------------------------------------------------ */

const MAX_HIST = 12;
const DARK = '#0b1824';
const HI = '#ff7a4d';
const TEAL = '#22b8b1';
const AMBER = '#f5a623';
const DIM_WIRE = '#3d586f';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

export interface RegRec {
  kind: 'clk' | 'clr';
  mode: RecMode;
  s1: boolean;
  s0: boolean;
  sr: boolean;
  sl: boolean;
  qBefore: number;
  qAfter: number;
}

export interface RegState {
  s1: boolean;
  s0: boolean;
  sr: boolean;
  sl: boolean;
  clrN: boolean;
  d: number;
  q: number;
  auto: boolean;
  history: RegRec[];
  challengeLoaded: boolean;
  challengeShifts: number;
}

const bitAt = (v: number, i: number) => (v >> i) & 1;
const modeBits = (s1: boolean, s0: boolean): Mode => `${s1 ? '1' : '0'}${s0 ? '1' : '0'}` as Mode;

function modeLabel(m: RecMode, l: LFn): string {
  switch (m) {
    case 'clr':
      return l('清零', 'Clear', 'クリア', '클리어');
    case '00':
      return l('保持', 'Hold', '保持', '유지');
    case '01':
      return l('右移 →', 'Shift right →', '右シフト →', '우시프트 →');
    case '10':
      return l('左移 ←', 'Shift left ←', '左シフト ←', '좌시프트 ←');
    default:
      return l('并行置数', 'Parallel load', '並列ロード', '병렬 로드');
  }
}

/**
 * Rising edge of CP for the 74HC194.
 * Q0..Q3 are stored in bits 0..3 (bit i = Qi).
 *  S1 S0 = 01 : shift right — Q0 -> Q1 -> Q2 -> Q3, SR -> Q0
 *  S1 S0 = 10 : shift left  — Q3 -> Q2 -> Q1 -> Q0, SL -> Q3
 *  S1 S0 = 11 : parallel load — Di -> Qi
 *  S1 S0 = 00 : hold
 * CLR' = 0 is an asynchronous clear and overrides everything.
 */
export function clockReg(s: RegState): RegState {
  const mode = modeBits(s.s1, s.s0);
  let qAfter = s.q;
  let recMode: RecMode = mode;
  let cLoaded = s.challengeLoaded;
  let cShifts = s.challengeShifts;

  if (!s.clrN) {
    qAfter = 0;
    recMode = 'clr';
    cLoaded = false;
    cShifts = 0;
  } else if (mode === '01') {
    qAfter = ((s.q << 1) & 0xf) | (s.sr ? 1 : 0);
    if (cLoaded && !s.sr) cShifts = Math.min(4, cShifts + 1);
  } else if (mode === '10') {
    qAfter = (s.q >> 1) | (s.sl ? 8 : 0);
    cLoaded = false;
    cShifts = 0;
  } else if (mode === '11') {
    qAfter = s.d & 0xf;
    cLoaded = (s.d & 0xf) === 0b1011;
    cShifts = 0;
  }

  const rec: RegRec = {
    kind: 'clk',
    mode: recMode,
    s1: s.s1,
    s0: s.s0,
    sr: s.sr,
    sl: s.sl,
    qBefore: s.q,
    qAfter,
  };
  return {
    ...s,
    q: qAfter,
    history: [...s.history, rec].slice(-MAX_HIST),
    challengeLoaded: cLoaded,
    challengeShifts: cShifts,
  };
}

/* ------------------------------------------------------------------ */
/* Schematic building blocks                                           */
/* ------------------------------------------------------------------ */

function SvgBit({
  x,
  y,
  on,
  w = 42,
  h = 24,
  accent = HI,
  muted = false,
}: {
  x: number;
  y: number;
  on: boolean;
  w?: number;
  h?: number;
  accent?: string;
  muted?: boolean;
}) {
  const fill = on ? (muted ? '#1c3247' : accent) : '#13283b';
  const stroke = on ? accent : '#3f5c74';
  const color = on ? (muted ? accent : '#0b1824') : '#b9cad9';
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + h / 2 + 4.5} textAnchor="middle" fontSize={13} fontWeight={800} fill={color} fontFamily={MONO}>
        {on ? '1' : '0'}
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 74HC194 live schematic                                              */
/* ------------------------------------------------------------------ */

export function RegDiagram({
  q,
  d,
  s1,
  s0,
  sr,
  sl,
  clrN,
  l,
}: {
  q: number;
  d: number;
  s1: boolean;
  s0: boolean;
  sr: boolean;
  sl: boolean;
  clrN: boolean;
  l: LFn;
}) {
  const uid = useId().replace(/:/g, '');
  const mk = (name: string) => `${name}-${uid}`;
  const mode: RecMode = !clrN ? 'clr' : modeBits(s1, s0);
  const right = mode === '01';
  const left = mode === '10';
  const load = mode === '11';

  const cxs = [108, 248, 388, 528];
  const gaps: [number, number][] = [
    [152, 204],
    [292, 344],
    [432, 484],
  ];

  const banner = (() => {
    switch (mode) {
      case 'clr':
        return { text: `CLR' = 0 · ${l('异步清零', 'Async clear', '非同期クリア', '비동기 클리어')}`, color: '#ffd27a' };
      case '00':
        return { text: l('S1 S0 = 00 · 保持', 'S1 S0 = 00 · Hold', 'S1 S0 = 00 · 保持', 'S1 S0 = 00 · 유지'), color: '#9fb6c9' };
      case '01':
        return { text: l('S1 S0 = 01 · 右移 →  Q0→Q1→Q2→Q3，SR→Q0', 'S1 S0 = 01 · Shift right → Q0→Q1→Q2→Q3, SR→Q0', 'S1 S0 = 01 · 右シフト → Q0→Q1→Q2→Q3、SR→Q0', 'S1 S0 = 01 · 우시프트 → Q0→Q1→Q2→Q3, SR→Q0'), color: '#ffb39a' };
      case '10':
        return { text: l('S1 S0 = 10 · 左移 ←  Q3→Q2→Q1→Q0，SL→Q3', 'S1 S0 = 10 · Shift left ← Q3→Q2→Q1→Q0, SL→Q3', 'S1 S0 = 10 · 左シフト ← Q3→Q2→Q1→Q0、SL→Q3', 'S1 S0 = 10 · 좌시프트 ← Q3→Q2→Q1→Q0, SL→Q3'), color: '#7fe0da' };
      default:
        return { text: l('S1 S0 = 11 · 并行置数  D0..D3 → Q0..Q3', 'S1 S0 = 11 · Parallel load D0..D3 → Q0..Q3', 'S1 S0 = 11 · 並列ロード D0..D3 → Q0..Q3', 'S1 S0 = 11 · 병렬 로드 D0..D3 → Q0..Q3'), color: '#ffd27a' };
    }
  })();

  return (
    <svg viewBox="0 0 680 330" className="h-auto w-full" role="img" aria-label="74HC194 universal shift register schematic">
      <defs>
        <marker id={mk('r-hi')} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={HI} />
        </marker>
        <marker id={mk('r-dim')} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#4a647c" />
        </marker>
        <marker id={mk('l-hi')} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill={TEAL} />
        </marker>
        <marker id={mk('l-dim')} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="#4a647c" />
        </marker>
      </defs>

      {/* mode banner */}
      <text x={14} y={21} fontSize={11.5} fontWeight={800} fill={banner.color} fontFamily={MONO}>
        {banner.text}
      </text>

      {/* parallel data inputs */}
      {cxs.map((cx, i) => {
        const bit = bitAt(d, i) === 1;
        return (
          <g key={`d${i}`}>
            <text x={cx} y={40} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={load ? '#ffd0bd' : '#86a0b5'} fontFamily={MONO}>
              D{i}
            </text>
            <SvgBit x={cx - 21} y={46} w={42} h={22} on={bit} accent={HI} muted={!load} />
            <line
              x1={cx}
              y1={68}
              x2={cx}
              y2={108}
              stroke={load ? (bit ? HI : '#6e8ba1') : '#33495e'}
              strokeWidth={load ? 2.2 : 1.6}
              strokeDasharray={load ? undefined : '3 4'}
            />
            <polygon
              points={`${cx - 4},101 ${cx + 4},101 ${cx},109`}
              fill={load ? (bit ? HI : '#6e8ba1') : '#33495e'}
            />
          </g>
        );
      })}

      {/* serial inputs SR (left) and SL (right) */}
      <text x={28} y={140} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={right ? '#ffb39a' : '#86a0b5'} fontFamily={MONO}>
        SR
      </text>
      <SvgBit x={8} y={146} w={40} h={24} on={sr} accent={HI} muted={!right} />
      <line
        x1={48}
        y1={158}
        x2={64}
        y2={158}
        stroke={right ? (sr ? HI : '#6e8ba1') : '#33495e'}
        strokeWidth={right ? 2.6 : 1.8}
        strokeDasharray={right && sr ? '4 5' : undefined}
        className={right && sr ? 'animate-dash' : undefined}
      />
      <polygon points={`58,153 58,163 65,158`} fill={right ? (sr ? HI : '#6e8ba1') : '#33495e'} />

      <text x={652} y={140} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={left ? '#7fe0da' : '#86a0b5'} fontFamily={MONO}>
        SL
      </text>
      <SvgBit x={632} y={146} w={40} h={24} on={sl} accent={TEAL} muted={!left} />
      <line
        x1={632}
        y1={158}
        x2={572}
        y2={158}
        stroke={left ? (sl ? TEAL : '#6e8ba1') : '#33495e'}
        strokeWidth={left ? 2.6 : 1.8}
        strokeDasharray={left && sl ? '4 5' : undefined}
        className={left && sl ? 'animate-dash' : undefined}
      />
      <polygon points={`622,153 622,163 615,158`} fill={left ? (sl ? TEAL : '#6e8ba1') : '#33495e'} />

      {/* shift direction arrows between stages */}
      {gaps.map(([xL, xR], gi) => (
        <g key={`gap${gi}`}>
          {/* right shift arrow */}
          <line
            x1={xL + 5}
            y1={139}
            x2={xR - 9}
            y2={139}
            stroke={right ? HI : DIM_WIRE}
            strokeWidth={right ? 2.4 : 1.6}
            strokeDasharray={right ? '5 7' : undefined}
            className={right ? 'animate-dash' : undefined}
            markerEnd={`url(#${mk(right ? 'r-hi' : 'r-dim')})`}
          />
          {/* left shift arrow */}
          <line
            x1={xR - 5}
            y1={165}
            x2={xL + 9}
            y2={165}
            stroke={left ? TEAL : DIM_WIRE}
            strokeWidth={left ? 2.4 : 1.6}
            strokeDasharray={left ? '5 7' : undefined}
            className={left ? 'animate-dash' : undefined}
            markerEnd={`url(#${mk(left ? 'l-hi' : 'l-dim')})`}
          />
        </g>
      ))}

      {/* four storage stages */}
      {cxs.map((cx, i) => {
        const on = bitAt(q, i) === 1;
        return (
          <g key={`ff${i}`}>
            <rect
              x={cx - 44}
              y={108}
              width={88}
              height={84}
              rx={14}
              fill={on ? 'rgba(238,91,43,0.16)' : '#10263a'}
              stroke={on ? HI : '#3d586f'}
              strokeWidth={on ? 2.3 : 1.8}
            />
            <circle cx={cx + 30} cy={122} r={4} fill={on ? HI : '#2a4358'} />
            <text x={cx} y={131} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={on ? '#ffc4ad' : '#8aa3b7'} fontFamily={MONO} letterSpacing="0.12em">
              Q{i}
            </text>
            <text x={cx} y={173} textAnchor="middle" fontSize={29} fontWeight={800} fill={on ? '#ff9a74' : '#5f7c94'} fontFamily={MONO}>
              {on ? '1' : '0'}
            </text>
          </g>
        );
      })}

      {/* clock rail */}
      {cxs.map((cx, i) => (
        <g key={`ck${i}`}>
          <polygon points={`${cx - 5},196 ${cx + 5},196 ${cx},204`} fill={TEAL} opacity={0.92} />
          <line x1={cx} y1={204} x2={cx} y2={236} stroke={TEAL} strokeWidth={1.8} opacity={0.8} />
          <circle cx={cx} cy={236} r={3} fill={TEAL} />
        </g>
      ))}
      <line x1={44} y1={236} x2={572} y2={236} stroke={TEAL} strokeWidth={2} opacity={0.85} />
      <text x={38} y={240} textAnchor="end" fontSize={11} fontWeight={800} fill={TEAL} fontFamily={MONO}>
        CP ↑
      </text>

      {/* clear badge */}
      <text x={32} y={281} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={!clrN ? '#ffd27a' : '#86a0b5'} fontFamily={MONO}>
        CLR&apos;
      </text>
      <SvgBit x={10} y={287} w={44} h={24} on={clrN} accent={AMBER} muted={!clrN} />
      <text x={64} y={303} fontSize={10.5} fontWeight={!clrN ? 700 : 500} fill={!clrN ? '#ffd27a' : '#8aa3b7'}>
        {!clrN
          ? l('CLR\' = 0：异步清零生效，Q0..Q3 立即为 0000，CP↑ 被忽略', "CLR' = 0: async clear active, Q0..Q3 = 0000 at once, CP↑ ignored", "CLR' = 0：非同期クリア有効。Q0..Q3 は直ちに 0000、CP↑ は無視", "CLR' = 0: 비동기 클리어 활성, Q0..Q3 즉시 0000, CP↑ 무시")
          : l('异步清零 · 低电平有效（0 = 清零，1 = 正常工作）', 'Async clear · active-low (0 = clear, 1 = normal operation)', '非同期クリア · 負論理（0 = クリア、1 = 通常動作）', '비동기 클리어 · 저활성(0 = 클리어, 1 = 정상 동작)')}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* State history trace (last 12 clock events)                          */
/* ------------------------------------------------------------------ */

export function RegTrace({ history, l }: { history: RegRec[]; l: LFn }) {
  const W = 900;
  const G = 58;
  const R = 14;
  const TOP = 34;
  const slotW = (W - G - R) / MAX_HIST;
  const eo = 8;

  const cpY = 34;
  const cpH = 22;
  const bitH = 18;
  const bitGap = 5;
  const bitTop0 = cpY + cpH + 12;
  const bitTop = (i: number) => bitTop0 + i * (bitH + bitGap);
  const modeTop = bitTop(3) + bitH + 12;
  const modeH = 18;
  const H = modeTop + modeH + 12;

  const cpHigh = cpY + 3;
  const cpLow = cpY + cpH - 3;
  const n = history.length;

  const stepPath = (vals: boolean[], yH: number, yL: number) => {
    if (!vals.length) return '';
    let d = `M ${G} ${yL}`;
    vals.forEach((v, i) => {
      const xe = G + i * slotW + eo;
      d += ` H ${xe.toFixed(2)} V ${v ? yH : yL}`;
    });
    d += ` H ${(G + vals.length * slotW).toFixed(2)}`;
    return d;
  };

  const tintOf = (m: RecMode) => {
    switch (m) {
      case 'clr':
        return 'rgba(238,91,43,0.12)';
      case '01':
        return 'rgba(238,91,43,0.055)';
      case '10':
        return 'rgba(11,125,121,0.09)';
      case '11':
        return 'rgba(232,165,32,0.16)';
      default:
        return 'rgba(12,26,38,0.05)';
    }
  };

  const pillOf = (m: RecMode): { bg: string; fg: string; label: string } => {
    switch (m) {
      case 'clr':
        return { bg: 'rgba(238,91,43,0.2)', fg: '#b23a1b', label: 'CLR' };
      case '01':
        return { bg: 'rgba(238,91,43,0.14)', fg: '#c84016', label: '01 →' };
      case '10':
        return { bg: 'rgba(11,125,121,0.16)', fg: '#075b58', label: '← 10' };
      case '11':
        return { bg: 'rgba(232,165,32,0.26)', fg: '#8a5a08', label: '11' };
      default:
        return { bg: 'rgba(12,26,38,0.08)', fg: 'rgba(12,26,38,0.62)', label: '00' };
    }
  };

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[680px]" role="img" aria-label="74HC194 state history waveform">
        {/* column separators */}
        {Array.from({ length: MAX_HIST + 1 }, (_, i) => (
          <line key={i} x1={G + i * slotW} x2={G + i * slotW} y1={TOP - 10} y2={H - 10} stroke="rgba(12,26,38,0.055)" />
        ))}

        {/* event tints */}
        {history.map((rec, i) => (
          <rect
            key={`bg${i}`}
            x={G + i * slotW + 1}
            y={TOP - 9}
            width={slotW - 2}
            height={H - TOP - 2}
            rx={4}
            fill={tintOf(rec.mode)}
          />
        ))}

        {/* labels */}
        <text x={G - 10} y={cpY + cpH / 2 + 4} textAnchor="end" fontSize={11} fontWeight={800} fill="#0b7d79" fontFamily={MONO}>
          CP
        </text>
        {[0, 1, 2, 3].map((b, i) => (
          <text key={b} x={G - 10} y={bitTop(i) + bitH / 2 + 3.5} textAnchor="end" fontSize={11} fontWeight={800} fill="#ee5b2b" fontFamily={MONO}>
            Q{b}
          </text>
        ))}
        <text x={G - 10} y={modeTop + modeH / 2 + 4} textAnchor="end" fontSize={10} fontWeight={700} fill="rgba(12,26,38,0.55)">
          S1 S0
        </text>

        {/* baselines */}
        <line x1={G} x2={W - R} y1={cpLow} y2={cpLow} stroke="rgba(12,26,38,0.09)" strokeDasharray="2 4" />
        {[0, 1, 2, 3].map((b, i) => (
          <line key={b} x1={G} x2={W - R} y1={bitTop(i) + bitH - 3} y2={bitTop(i) + bitH - 3} stroke="rgba(12,26,38,0.09)" strokeDasharray="2 4" />
        ))}

        {/* top tags */}
        {history.map((rec, i) => {
          if (rec.mode !== 'clr') return null;
          return (
            <text key={`tag${i}`} x={G + i * slotW + slotW / 2} y={15} textAnchor="middle" fontSize={9} fontWeight={800} fill="#c84016" fontFamily={MONO}>
              {rec.kind === 'clr' ? "CR'↓" : 'CLR'}
            </text>
          );
        })}

        {/* rising-edge guides */}
        {history.map((rec, i) => {
          const xe = G + i * slotW + eo;
          return (
            <line
              key={`eg${i}`}
              x1={xe}
              x2={xe}
              y1={cpY - 4}
              y2={modeTop + modeH}
              stroke={rec.mode === 'clr' ? '#ee5b2b' : rec.mode === '10' ? '#0b7d79' : '#0b7d79'}
              strokeWidth={1}
              strokeDasharray="3 4"
              opacity={0.28}
            />
          );
        })}

        {/* CP pulses */}
        {history.map((rec, i) => {
          if (rec.kind !== 'clk') return null;
          const x0 = G + i * slotW;
          const xe = x0 + eo;
          const xf = xe + slotW * 0.5;
          return (
            <path
              key={`cp${i}`}
              d={`M ${x0.toFixed(2)} ${cpLow} H ${xe.toFixed(2)} V ${cpHigh} H ${xf.toFixed(2)} V ${cpLow} H ${(x0 + slotW).toFixed(2)}`}
              fill="none"
              stroke="#0b7d79"
              strokeWidth={2.1}
              strokeLinejoin="round"
            />
          );
        })}

        {/* Q0..Q3 waveforms */}
        {[0, 1, 2, 3].map((b, i) => (
          <path
            key={b}
            d={stepPath(
              history.map((rec) => Boolean(bitAt(rec.qAfter, b))),
              bitTop(i) + 3,
              bitTop(i) + bitH - 3,
            )}
            fill="none"
            stroke="#ee5b2b"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        ))}

        {/* mode pills */}
        {history.map((rec, i) => {
          const p = pillOf(rec.mode);
          const cx = G + i * slotW + slotW / 2;
          const w = Math.min(slotW - 12, 42);
          return (
            <g key={`m${i}`}>
              <rect x={cx - w / 2} y={modeTop} width={w} height={modeH} rx={6} fill={p.bg} />
              <text x={cx} y={modeTop + modeH / 2 + 3.5} textAnchor="middle" fontSize={9.5} fontWeight={800} fill={p.fg} fontFamily={MONO}>
                {p.label}
              </text>
            </g>
          );
        })}

        {n === 0 ? (
          <text x={G + (W - G - R) / 2} y={H / 2 + 12} textAnchor="middle" fontSize={12} fontWeight={600} fill="rgba(12,26,38,0.42)">
            {l(
              '点击「CP ↑ 来一个上升沿」记录第一拍',
              'Press “CP ↑ Send a rising edge” to record the first clock',
              '「CP ↑ 立ち上がりエッジ」を押して最初のクロックを記録',
              '“CP ↑ 상승 에지”를 눌러 첫 클록을 기록하세요',
            )}
          </text>
        ) : null}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main lab                                                            */
/* ------------------------------------------------------------------ */

export function ShiftRegisterLab(_props: LabProps) {
  const l = useL();
  const [st, setSt] = useState<RegState>({
    s1: false,
    s0: false,
    sr: false,
    sl: false,
    clrN: true,
    d: 0,
    q: 0,
    auto: false,
    history: [],
    challengeLoaded: false,
    challengeShifts: 0,
  });

  useEffect(() => {
    if (!st.auto) return;
    const id = window.setInterval(() => setSt((s) => clockReg(s)), 850);
    return () => window.clearInterval(id);
  }, [st.auto]);

  const sMode = modeBits(st.s1, st.s0);
  const mode: RecMode = !st.clrN ? 'clr' : sMode;
  const qBits = [0, 1, 2, 3].map((i) => ({ name: `Q${i}`, on: bitAt(st.q, i) === 1 }));
  const qStr = toBits(st.q, 4);
  const challengeDone = st.challengeLoaded && st.challengeShifts >= 4;

  const fire = () => setSt((s) => clockReg(s));

  const setClrN = (next: boolean) =>
    setSt((s) => {
      if (s.clrN && !next) {
        const rec: RegRec = { kind: 'clr', mode: 'clr', s1: s.s1, s0: s.s0, sr: s.sr, sl: s.sl, qBefore: s.q, qAfter: 0 };
        return {
          ...s,
          clrN: false,
          q: 0,
          history: [...s.history, rec].slice(-MAX_HIST),
          challengeLoaded: false,
          challengeShifts: 0,
        };
      }
      return { ...s, clrN: next };
    });

  const setMode = (m: Mode) => setSt((s) => ({ ...s, s1: m[0] === '1', s0: m[1] === '1' }));

  const applyPreset = () =>
    setSt((s) => ({
      ...s,
      s1: true,
      s0: true,
      sr: false,
      sl: false,
      clrN: true,
      d: 0b1011,
      challengeLoaded: false,
      challengeShifts: 0,
    }));

  const resetAll = () =>
    setSt({
      s1: false,
      s0: false,
      sr: false,
      sl: false,
      clrN: true,
      d: 0,
      q: 0,
      auto: false,
      history: [],
      challengeLoaded: false,
      challengeShifts: 0,
    });

  const modeDesc: Record<RecMode, string> = {
    clr: l(
      "CLR' = 0：异步清零，Q0..Q3 立即变为 0000（无需等待时钟），清零期间 CP↑ 被忽略。",
      "CLR' = 0: asynchronous clear — Q0..Q3 become 0000 immediately without a clock; CP↑ is ignored while held low.",
      "CLR' = 0：非同期クリア。クロックなしで Q0..Q3 が直ちに 0000 になり、CR'=0 の間 CP↑ は無視されます。",
      "CLR' = 0: 비동기 클리어 — 클록 없이 Q0..Q3가 즉시 0000이 되고, CLR'=0인 동안 CP↑는 무시됩니다.",
    ),
    '00': l(
      '保持（00）：时钟上升沿到来时四个触发器都不动作，Q0..Q3 保持不变。',
      'Hold (00): no flip-flop changes on the rising clock edge; Q0..Q3 keep their values.',
      '保持（00）：クロックの立ち上がりでどのフリップフロップも動作せず、Q0..Q3 は不変です。',
      '유지(00): 클록 상승 에지에서 어떤 플립플롭도 변하지 않고 Q0..Q3가 유지됩니다.',
    ),
    '01': l(
      '右移（01）：每个 CP↑，Q0→Q1→Q2→Q3 依次右移，串行输入 SR 进入 Q0，原 Q3 被移出丢失。',
      'Shift right (01): on each CP↑, Q0→Q1→Q2→Q3 move one stage right, serial input SR enters Q0, and the old Q3 is shifted out.',
      '右シフト（01）：CP↑ ごとに Q0→Q1→Q2→Q3 と右へ 1 段移動し、シリアル入力 SR が Q0 に入り、元の Q3 は押し出されます。',
      '우시프트(01): CP↑마다 Q0→Q1→Q2→Q3로 한 단씩 오른쪽 이동하고, 직렬 입력 SR이 Q0로 들어오며 이전 Q3는 밀려납니다.',
    ),
    '10': l(
      '左移（10）：每个 CP↑，Q3→Q2→Q1→Q0 依次左移，串行输入 SL 进入 Q3，原 Q0 被移出丢失。',
      'Shift left (10): on each CP↑, Q3→Q2→Q1→Q0 move one stage left, serial input SL enters Q3, and the old Q0 is shifted out.',
      '左シフト（10）：CP↑ ごとに Q3→Q2→Q1→Q0 と左へ 1 段移動し、シリアル入力 SL が Q3 に入り、元の Q0 は押し出されます。',
      '좌시프트(10): CP↑마다 Q3→Q2→Q1→Q0로 한 단씩 왼쪽 이동하고, 직렬 입력 SL이 Q3로 들어오며 이전 Q0는 밀려납니다.',
    ),
    '11': l(
      '并行置数（11）：CP↑ 到来时，D0..D3 同时装入 Q0..Q3（D0→Q0、D1→Q1、D2→Q2、D3→Q3）。',
      'Parallel load (11): on CP↑, D0..D3 are loaded into Q0..Q3 simultaneously (D0→Q0, D1→Q1, D2→Q2, D3→Q3).',
      '並列ロード（11）：CP↑ で D0..D3 が Q0..Q3 に同時に取り込まれます（D0→Q0、D1→Q1、D2→Q2、D3→Q3）。',
      '병렬 로드(11): CP↑에서 D0..D3가 Q0..Q3에 동시에 적재됩니다(D0→Q0, D1→Q1, D2→Q2, D3→Q3).',
    ),
  };

  const modeTone: Record<RecMode, 'bad' | 'neutral' | 'good' | 'info' | 'warn'> = {
    clr: 'bad',
    '00': 'neutral',
    '01': 'good',
    '10': 'info',
    '11': 'warn',
  };

  const tableRows: { key: RecMode; clrN: string; s1: string; s0: string; cp: string; fn: string; active: boolean }[] = [
    { key: 'clr', clrN: '0', s1: '×', s0: '×', cp: '×', fn: l('异步清零 Q0..Q3 = 0000', 'Async clear Q0..Q3 = 0000', '非同期クリア Q0..Q3 = 0000', '비동기 클리어 Q0..Q3 = 0000'), active: mode === 'clr' },
    { key: '00', clrN: '1', s1: '0', s0: '0', cp: '↑', fn: l('保持 Q0..Q3 不变', 'Hold Q0..Q3 unchanged', '保持 Q0..Q3 不変', '유지 Q0..Q3 변화 없음'), active: mode === '00' },
    { key: '01', clrN: '1', s1: '0', s0: '1', cp: '↑', fn: l('右移：Q0→Q1→Q2→Q3，SR→Q0', 'Shift right: Q0→Q1→Q2→Q3, SR→Q0', '右シフト：Q0→Q1→Q2→Q3、SR→Q0', '우시프트: Q0→Q1→Q2→Q3, SR→Q0'), active: mode === '01' },
    { key: '10', clrN: '1', s1: '1', s0: '0', cp: '↑', fn: l('左移：Q3→Q2→Q1→Q0，SL→Q3', 'Shift left: Q3→Q2→Q1→Q0, SL→Q3', '左シフト：Q3→Q2→Q1→Q0、SL→Q3', '좌시프트: Q3→Q2→Q1→Q0, SL→Q3'), active: mode === '10' },
    { key: '11', clrN: '1', s1: '1', s0: '1', cp: '↑', fn: l('置数：D0..D3 → Q0..Q3', 'Load: D0..D3 → Q0..Q3', 'ロード：D0..D3 → Q0..Q3', '로드: D0..D3 → Q0..Q3'), active: mode === '11' },
  ];

  const thCls = 'px-2.5 py-2 text-left text-[10px] font-bold uppercase tracking-wider text-ink/45 whitespace-nowrap';
  const tdCls = 'px-2.5 py-2 font-mono text-[12.5px] font-semibold text-ink/80 whitespace-nowrap';

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">{l('时序逻辑 · 交互实验 05', 'Sequential Logic · Interactive Lab 05', '順序回路 · 実験 05', '순차 논리 · 실험 05')}</div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {l('74HC194 四位双向通用移位寄存器', '74HC194 4-Bit Bidirectional Universal Shift Register', '74HC194 4 ビット双方向ユニバーサルシフトレジスタ', '74HC194 4비트 양방향 범용 시프트 레지스터')}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-ink/60">
            {l(
              'S1、S0 两位模式选择：保持 / 右移 / 左移 / 并行置数；CLR\' 异步清零。一个上升沿完成一拍操作。',
              "Two mode pins S1, S0 select hold / shift right / shift left / parallel load; CLR' clears asynchronously. Each rising edge performs one operation.",
              "S1・S0 の 2 ビットで保持／右シフト／左シフト／並列ロードを選択。CLR' は非同期クリア。立ち上がり 1 回で 1 ステップ実行します。",
              "S1, S0 두 핀으로 유지 / 우시프트 / 좌시프트 / 병렬 로드를 선택하고 CLR'는 비동기 클리어입니다. 상승 에지 하나마다 한 단계씩 동작합니다.",
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill tone="info">74HC194 · 4-BIT · ↑</StatusPill>
          <StatusPill tone={modeTone[mode]}>
            {mode === 'clr' ? "CLR' · " : `S1 S0 = ${mode} · `}
            {modeLabel(mode, l)}
          </StatusPill>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1.06fr_0.94fr]">
        {/* Left: schematic + controls */}
        <div className="space-y-5">
          <div className="blueprint-fine overflow-hidden rounded-2xl border border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/60">
                  {l('通用移位寄存器 · 实时', 'Universal shift register · live', 'ユニバーサルシフトレジスタ · リアルタイム', '범용 시프트 레지스터 · 실시간')}
                </span>
              </div>
              <span className="font-mono text-[10px] text-paper/40">74HC194</span>
            </div>
            <div className="px-3 pb-3 pt-3 sm:px-5">
              <RegDiagram q={st.q} d={st.d} s1={st.s1} s0={st.s0} sr={st.sr} sl={st.sl} clrN={st.clrN} l={l} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 font-mono text-[11px] text-paper/55">
              <span>
                <span className="text-[#ff9c7c]">01</span> {l('右移 →', 'right →', '右 →', '우 →')}
              </span>
              <span>
                <span className="text-[#7fe0da]">10</span> {l('左移 ←', 'left ←', '左 ←', '좌 ←')}
              </span>
              <span>
                <span className="text-[#ffd27a]">11</span> {l('置数 D→Q', 'load D→Q', 'ロード D→Q', '로드 D→Q')}
              </span>
              <span className="text-paper/35">{l('级序 Q0 → Q3（左→右）', 'stage order Q0 → Q3 (left→right)', '段順 Q0 → Q3（左→右）', '단 순서 Q0 → Q3(왼→오)')}</span>
            </div>
          </div>

          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="eyebrow">{l('控制台', 'Control desk', '操作パネル', '제어판')}</div>
              <button type="button" onClick={resetAll} className="btn-ghost btn-sm">
                {l('重置实验', 'Reset lab', '実験をリセット', '실험 초기화')}
              </button>
            </div>

            {/* mode selection */}
            <div className="rounded-2xl border border-ink/10 bg-white/55 p-3.5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-ink/70">
                  {l('模式选择 S1、S0', 'Mode select S1, S0', 'モード選択 S1・S0', '모드 선택 S1, S0')}
                </div>
                <div className="flex items-center gap-2">
                  <BitButton value={st.s1} onChange={(v) => setSt((s) => ({ ...s, s1: v }))} label="S1" tone="logic" />
                  <BitButton value={st.s0} onChange={(v) => setSt((s) => ({ ...s, s0: v }))} label="S0" tone="logic" />
                </div>
              </div>
              <Segmented
                size="sm"
                value={sMode}
                onChange={(v) => setMode(v)}
                options={[
                  { value: '00', label: l('00 保持', '00 Hold', '00 保持', '00 유지') },
                  { value: '01', label: l('01 右移 →', '01 Shift right →', '01 右移 →', '01 우시프트 →') },
                  { value: '10', label: l('10 左移 ←', '10 Shift left ←', '10 左移 ←', '10 좌시프트 ←') },
                  { value: '11', label: l('11 置数', '11 Load', '11 ロード', '11 로드') },
                ]}
              />
            </div>

            {/* clock */}
            <button
              type="button"
              onClick={fire}
              className="group mt-3.5 flex w-full items-center justify-between gap-3 rounded-2xl border border-ink bg-ink px-5 py-4 text-left text-paper-50 shadow-lift transition-all hover:bg-ink-800 active:scale-[0.99]"
            >
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/50">CLOCK · CP</div>
                <div className="mt-0.5 font-display text-lg font-bold leading-tight">
                  CP ↑ {l('来一个上升沿', 'Send a rising edge', '立ち上がりエッジを 1 つ', '상승 에지 하나')}
                </div>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-xl font-bold ring-1 ring-white/15 transition-transform group-hover:-translate-y-0.5">
                ↑
              </div>
            </button>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <Toggle
                label={
                  <span className="inline-flex items-center gap-1.5">
                    <span className={cn('h-1.5 w-1.5 rounded-full', st.auto ? 'animate-pulse bg-current' : 'bg-ink/25')} />
                    {l('自动时钟', 'Auto clock', '自動クロック', '자동 클록')}
                  </span>
                }
                checked={st.auto}
                onChange={(v) => setSt((s) => ({ ...s, auto: v }))}
                onLabel="RUN"
                offLabel="STOP"
                tone="teal"
              />
              <Toggle
                label={
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono text-[13px] font-extrabold text-ink">CLR&apos;</span>
                    <span className="text-[11px] text-ink/50">{l('异步清零 · 低有效', 'Async clear · active-low', '非同期クリア · 負論理', '비동기 클리어 · 저활성')}</span>
                  </span>
                }
                checked={st.clrN}
                onChange={setClrN}
                onLabel="1"
                offLabel="0"
                tone="signal"
              />
            </div>

            {!st.clrN ? (
              <div className="mt-3 rounded-xl border border-[#b23a1b]/25 bg-[#fde5df] px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-[#8a2c12]">
                CLR&apos;=0 · {l('异步清零生效：Q0..Q3 立即变为 0000，无需时钟；此时按 CP↑ 也保持清零。', 'async clear active: Q0..Q3 become 0000 immediately, no clock needed; CP↑ keeps it cleared.', '非同期クリア有効：クロックなしで Q0..Q3 が直ちに 0000 になります。この間 CP↑ を押してもクリアのままです。', '비동기 클리어 활성: 클록 없이 Q0..Q3가 즉시 0000이 되며, 이 동안 CP↑를 눌러도 클리어 상태가 유지됩니다.')}
              </div>
            ) : null}

            {/* serial inputs */}
            <div className="mt-3.5 grid grid-cols-2 gap-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-white/60 p-3">
                <div>
                  <div className="font-mono text-sm font-extrabold text-ink">SR</div>
                  <div className="text-[11px] leading-snug text-ink/50">
                    {l('右移串行输入 → Q0', 'Right-shift serial in → Q0', '右シフト用シリアル入力 → Q0', '우시프트 직렬 입력 → Q0')}
                  </div>
                </div>
                <BitButton value={st.sr} onChange={(v) => setSt((s) => ({ ...s, sr: v }))} tone="signal" />
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-white/60 p-3">
                <div>
                  <div className="font-mono text-sm font-extrabold text-ink">SL</div>
                  <div className="text-[11px] leading-snug text-ink/50">
                    {l('左移串行输入 → Q3', 'Left-shift serial in → Q3', '左シフト用シリアル入力 → Q3', '좌시프트 직렬 입력 → Q3')}
                  </div>
                </div>
                <BitButton value={st.sl} onChange={(v) => setSt((s) => ({ ...s, sl: v }))} tone="teal" />
              </div>
            </div>

            {/* parallel data */}
            <div className="mt-3.5 rounded-2xl border border-ink/10 bg-white/55 p-3.5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-ink/70">
                  {l('并行数据 D3..D0', 'Parallel data D3..D0', '並列データ D3..D0', '병렬 데이터 D3..D0')}
                </div>
                <span className="font-mono text-[11px] text-ink/45">
                  D3..D0 = {toBits(st.d, 4)}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[3, 2, 1, 0].map((i) => (
                  <BitButton
                    key={i}
                    value={bitAt(st.d, i) === 1}
                    onChange={(v) => setSt((s) => ({ ...s, d: v ? s.d | (1 << i) : s.d & ~(1 << i) }))}
                    label={`D${i}`}
                    tone="signal"
                  />
                ))}
              </div>
              <div className="mt-2 text-[11px] leading-relaxed text-ink/45">
                {l('按位对应：D0→Q0、D1→Q1、D2→Q2、D3→Q3。选择 11（并行置数）后按 CP↑ 才把 D 装入 Q。', 'Bit mapping: D0→Q0, D1→Q1, D2→Q2, D3→Q3. Select 11 (parallel load), then press CP↑ to transfer D into Q.', 'ビット対応：D0→Q0、D1→Q1、D2→Q2、D3→Q3。11（並列ロード）を選んで CP↑ を押すと D が Q に取り込まれます。', '비트 대응: D0→Q0, D1→Q1, D2→Q2, D3→Q3. 11(병렬 로드)을 선택한 뒤 CP↑를 눌러야 D가 Q에 적재됩니다.')}
              </div>
            </div>
          </div>
        </div>

        {/* Right: readouts + table + challenge */}
        <div className="space-y-5">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="eyebrow">{l('输出状态', 'Output state', '出力状態', '출력 상태')}</div>
              <span className="font-mono text-[10px] text-ink/40">Q0 → Q3 · {l('级序', 'stage order', '段順', '단 순서')}</span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {qBits.map((b) => (
                <div
                  key={b.name}
                  className={cn(
                    'flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 transition-colors',
                    b.on ? 'border-signal/45 bg-signal/[0.08]' : 'border-ink/10 bg-white/70',
                  )}
                >
                  <div className="flex w-full items-center justify-between px-0.5">
                    <span className="font-mono text-[10px] font-bold text-ink/45">{b.name}</span>
                    <Led on={b.on} color="#ee5b2b" size={11} />
                  </div>
                  <span className={cn('font-mono text-4xl font-extrabold leading-none', b.on ? 'text-signal-dark' : 'text-ink/30')}>
                    {b.on ? '1' : '0'}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ink/10 bg-white/65 px-3.5 py-2.5">
              <div className="font-mono text-sm font-bold text-ink">
                Q3..Q0 = <span className="text-signal-dark">{qStr}</span>
              </div>
              <div className="font-mono text-[11px] text-ink/45">
                D3..D0 = {toBits(st.d, 4)}
              </div>
            </div>

            <div
              className={cn(
                'mt-3 flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed',
                mode === 'clr'
                  ? 'border-[#b23a1b]/25 bg-[#fde5df] text-[#8a2c12]'
                  : mode === '01'
                    ? 'border-signal/25 bg-signal/[0.06] text-ink/75'
                    : mode === '10'
                      ? 'border-current/25 bg-current/[0.06] text-ink/75'
                      : mode === '11'
                        ? 'border-[#b45309]/20 bg-[#fdf1d7] text-ink/75'
                        : 'border-ink/10 bg-ink/[0.035] text-ink/70',
              )}
            >
              <span className={cn('mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full', mode === 'clr' ? 'bg-[#b23a1b]' : mode === '10' ? 'bg-current' : mode === '00' ? 'bg-ink/35' : 'bg-signal')} />
              <span>{modeDesc[mode]}</span>
            </div>

            <p className="mt-2.5 text-[11px] leading-relaxed text-ink/45">
              {l(
                '上面的四个大数字按芯片级序 Q0→Q3 从左到右排列，所以“右移”时亮点真的向右移动；而 Q3..Q0 字符串是数值写法，二者位序相反，注意不要混淆。',
                'The four tiles are in chip stage order Q0→Q3 (left to right), so “shift right” visibly moves bits to the right. The Q3..Q0 string is the conventional numeric order — the two orders are reversed.',
                '4 つのタイルはチップの段順 Q0→Q3（左から右）に並んでいるため、「右シフト」でビットが右へ動くのが見えます。Q3..Q0 の文字列は数値表記の順で、ビット順が逆になっている点に注意してください。',
                '4개 타일은 칩의 단 순서 Q0→Q3(왼쪽→오른쪽)로 배열되어 “우시프트” 시 비트가 실제로 오른쪽으로 이동합니다. Q3..Q0 문자열은 일반적인 수치 표기 순서로, 두 순서가 반대임에 주의하세요.',
              )}
            </p>
          </div>

          <div className="card overflow-hidden">
            <div className="flex items-center justify-between px-5 pb-3 pt-5">
              <div>
                <div className="eyebrow">{l('功能表', 'Function table', '機能表', '기능표')}</div>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">{l('74HC194 工作模式', '74HC194 operating modes', '74HC194 の動作モード', '74HC194 동작 모드')}</h3>
              </div>
              <span className="font-mono text-[10px] text-ink/40">{l('高亮 = 当前模式', 'highlight = active mode', 'ハイライト = 現在のモード', '강조 = 현재 모드')}</span>
            </div>
            <div className="overflow-x-auto px-3 pb-3">
              <table className="w-full border-separate border-spacing-0 text-sm">
                <thead>
                  <tr>
                    <th className={`${thCls} rounded-l-lg bg-ink/[0.04]`}>CLR&apos;</th>
                    <th className={`${thCls} bg-ink/[0.04]`}>S1</th>
                    <th className={`${thCls} bg-ink/[0.04]`}>S0</th>
                    <th className={`${thCls} bg-ink/[0.04]`}>CP</th>
                    <th className={`${thCls} rounded-r-lg bg-ink/[0.04]`}>{l('工作模式', 'Mode', '動作モード', '모드')}</th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((row) => (
                    <tr key={row.key} className={cn(row.active && (row.key === 'clr' ? 'bg-[#fde5df]' : 'bg-signal/[0.08]'))}>
                      <td className={cn(tdCls, 'border-t border-ink/[0.06]', row.active && 'text-signal-dark')}>{row.clrN}</td>
                      <td className={cn(tdCls, 'border-t border-ink/[0.06]', row.active && 'text-signal-dark')}>{row.s1}</td>
                      <td className={cn(tdCls, 'border-t border-ink/[0.06]', row.active && 'text-signal-dark')}>{row.s0}</td>
                      <td className={cn(tdCls, 'border-t border-ink/[0.06]', row.active && 'text-signal-dark')}>{row.cp}</td>
                      <td
                        className={cn(
                          'border-t border-ink/[0.06] px-2.5 py-2 text-xs font-semibold',
                          row.active ? (row.key === 'clr' ? 'text-[#b23a1b]' : 'text-signal-dark') : 'text-ink/65',
                        )}
                      >
                        <span className="whitespace-nowrap">
                          {row.fn}
                          {row.active ? <span className="ml-1.5 font-mono text-[10px] opacity-70">◀</span> : null}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-ink/[0.07] px-5 py-3 text-[11px] leading-relaxed text-ink/50">
              {l(
                "CLR' 是异步清零，优先级最高；其余三种模式都在 CP 上升沿执行。右移 / 左移时移出的那一位会丢失，不会循环回绕（那是“循环移位”接法）。",
                "CLR' is an asynchronous clear with top priority; the other modes act on the rising CP edge. Bits shifted out are lost — they do not wrap around (that would be a rotate wiring).",
                "CLR' は最優先の非同期クリアで、それ以外のモードは CP の立ち上がりで実行されます。シフトで押し出されたビットは失われ、循環はしません（循環シフトは別配線）。",
                "CLR'는 최우선 비동기 클리어이고, 나머지 모드는 CP 상승 에지에서 실행됩니다. 시프트로 밀려난 비트는 사라지며 순환하지 않습니다(순환 시프트는 별도 배선).",
              )}
            </div>
          </div>

          {/* Challenge */}
          <div
            className={cn(
              'card p-5 transition-colors',
              challengeDone ? 'border-current/35 bg-current/[0.04]' : st.challengeLoaded ? 'border-current/25' : '',
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-current/10 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-current-dark">LAB</span>
                <h3 className="font-display text-lg font-bold text-ink">
                  {l('小挑战：装入 1011，再右移', 'Mini lab: load 1011, then shift right', 'ミニ課題：1011 をロードして右シフト', '미니 챌린지: 1011 로드 후 우시프트')}
                </h3>
              </div>
              {challengeDone ? <StatusPill tone="good">{l('完成', 'Done', '完了', '완료')}</StatusPill> : null}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink/65">
              {l(
                '先并行装入 1011（D3 D2 D1 D0 = 1 0 1 1），再切到右移（S1S0 = 01，SR = 0）并连续给 4 个 CP↑，观察数据从 Q0 一路移到 Q3，最后全部移出变成 0000。',
                'First load 1011 in parallel (D3 D2 D1 D0 = 1 0 1 1), then switch to shift right (S1S0 = 01, SR = 0) and apply four CP↑ pulses. Watch the bits march from Q0 to Q3 and finally shift out to 0000.',
                'まず 1011 を並列ロード（D3 D2 D1 D0 = 1 0 1 1）し、右シフト（S1S0 = 01、SR = 0）に切り替えて CP↑ を 4 回与えます。データが Q0 から Q3 へ順に移動し、最後にはすべて押し出されて 0000 になる様子を観察しましょう。',
                '먼저 1011을 병렬 로드(D3 D2 D1 D0 = 1 0 1 1)한 뒤, 우시프트(S1S0 = 01, SR = 0)로 바꾸고 CP↑를 4번 주세요. 데이터가 Q0에서 Q3까지 이동한 뒤 모두 밀려나 0000이 되는 과정을 관찰하세요.',
              )}
            </p>

            <div className="mt-3 space-y-2">
              <div
                className={cn(
                  'flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors',
                  st.challengeLoaded ? 'border-current/30 bg-current/[0.07] text-current-dark' : 'border-ink/10 bg-white/60 text-ink/65',
                )}
              >
                <span>
                  <span className="mr-1.5 font-mono text-[10px] opacity-60">01</span>
                  {l('置 S1S0=11、D3..D0=1011，按一次 CP↑ 置数', 'Set S1S0=11 and D3..D0=1011, then press CP↑ once to load', 'S1S0=11、D3..D0=1011 にして CP↑ を 1 回押してロード', 'S1S0=11, D3..D0=1011로 두고 CP↑를 한 번 눌러 로드')}
                </span>
                <span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-bold', st.challengeLoaded ? 'border-current bg-current text-white' : 'border-ink/20 text-ink/30')}>
                  ✓
                </span>
              </div>
              <div
                className={cn(
                  'flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors',
                  challengeDone ? 'border-current/30 bg-current/[0.07] text-current-dark' : 'border-ink/10 bg-white/60 text-ink/65',
                )}
              >
                <span>
                  <span className="mr-1.5 font-mono text-[10px] opacity-60">02</span>
                  {l('置 S1S0=01、SR=0，连按 4 次 CP↑ 右移', 'Set S1S0=01 and SR=0, then press CP↑ four times to shift right', 'S1S0=01、SR=0 にして CP↑ を 4 回押して右シフト', 'S1S0=01, SR=0으로 두고 CP↑를 4번 눌러 우시프트')}
                </span>
                <span className="flex shrink-0 items-center gap-1">
                  {[0, 1, 2, 3].map((k) => (
                    <span
                      key={k}
                      className={cn(
                        'h-2 w-2 rounded-full transition-colors',
                        st.challengeLoaded && st.challengeShifts > k ? 'bg-current' : 'bg-ink/15',
                      )}
                    />
                  ))}
                  <span className="ml-1 font-mono text-[11px] font-bold">
                    {st.challengeLoaded ? Math.min(4, st.challengeShifts) : 0}/4
                  </span>
                </span>
              </div>
            </div>

            {challengeDone ? (
              <div className="mt-3 rounded-xl border border-current/25 bg-current/[0.08] px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-current-dark">
                {l(
                  '完成！Q3..Q0 的变化：1011 → 0110 → 1100 → 1000 → 0000。右移等价于把 Q0 端逐位送入 Q3 端，4 拍后 4 位全部从 Q3 移出。',
                  'Done! Q3..Q0 goes 1011 → 0110 → 1100 → 1000 → 0000. Shifting right walks each bit from Q0 toward Q3; after four clocks all four bits have left through Q3.',
                  '完了！Q3..Q0 は 1011 → 0110 → 1100 → 1000 → 0000 と変化します。右シフトでは各ビットが Q0 から Q3 へ進み、4 クロックですべて Q3 から押し出されます。',
                  '완료! Q3..Q0는 1011 → 0110 → 1100 → 1000 → 0000으로 변합니다. 우시프트는 각 비트를 Q0에서 Q3 쪽으로 이동시키며, 4클록 후 네 비트 모두 Q3 밖으로 밀려납니다.',
                )}
              </div>
            ) : null}

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" onClick={applyPreset} className="btn-outline btn-sm">
                {l('填入 1011 并选择置数 (11)', 'Fill 1011 and select load (11)', '1011 を入力してロード (11) を選択', '1011 입력 후 로드(11) 선택')}
              </button>
              <span className="text-[11px] text-ink/45">
                {l('按钮只填写输入，不会自动打时钟。', 'The button only fills the inputs; it does not clock the register.', 'ボタンは入力を埋めるだけで、クロックは与えません。', '버튼은 입력만 채우며 클록을 주지 않습니다.')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* History trace */}
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-3 pt-5">
          <div>
            <div className="eyebrow">{l('状态历史', 'State history', '状態履歴', '상태 이력')}</div>
            <h3 className="mt-1 font-display text-lg font-bold text-ink">
              {l('最近 12 拍：CP · Q0..Q3 · 模式', 'Last 12 clocks: CP · Q0..Q3 · mode', '直近 12 クロック：CP · Q0..Q3 · モード', '최근 12클록: CP · Q0..Q3 · 모드')}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-ink/55">
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-current" /> CP</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-signal" /> Q0..Q3</span>
            <span className="inline-flex items-center gap-1.5"><span className="inline-block h-3 w-4 rounded-sm" style={{ background: 'rgba(11,125,121,0.18)' }} /> {l('左移', 'left', '左シフト', '좌시프트')}</span>
            <span className="inline-flex items-center gap-1.5"><span className="inline-block h-3 w-4 rounded-sm" style={{ background: 'rgba(232,165,32,0.28)' }} /> {l('置数', 'load', 'ロード', '로드')}</span>
            <span className="inline-flex items-center gap-1.5"><span className="inline-block h-3 w-4 rounded-sm" style={{ background: 'rgba(238,91,43,0.2)' }} /> {l('右移 / 清零', 'right / clear', '右シフト／クリア', '우시프트/클리어')}</span>
            <button
              type="button"
              onClick={() => setSt((s) => ({ ...s, history: [], challengeLoaded: false, challengeShifts: 0 }))}
              className="btn-ghost btn-sm"
            >
              {l('清除波形', 'Clear trace', '波形をクリア', '파형 지우기')}
            </button>
          </div>
        </div>
        <div className="px-4 pb-2 sm:px-5">
          <RegTrace history={st.history} l={l} />
        </div>
        <div className="border-t border-ink/[0.07] px-5 py-3 text-[11px] leading-relaxed text-ink/50">
          {l(
            '每列对应一次 CP↑（或一次 CLR\'↓ 异步清零）。Q0..Q3 的波形与上方“输出状态”实时一致；最下面一行是当时执行的操作模式。',
            "Each column is one CP↑ (or one CLR'↓ asynchronous clear). The Q0..Q3 waveforms match the live output tiles above; the bottom row shows the mode executed at that clock.",
            '各列は CP↑ 1 回（または CLR\'↓ による非同期クリア 1 回）に対応します。Q0..Q3 の波形は上の「出力状態」と一致し、最下行はそのとき実行されたモードです。',
            '각 열은 CP↑ 하나(또는 CLR\'↓ 비동기 클리어 하나)에 해당합니다. Q0..Q3 파형은 위 “출력 상태”와 일치하며, 맨 아래 줄은 그때 실행된 모드입니다.',
          )}
        </div>
      </div>
    </section>
  );
}

export default ShiftRegisterLab;
