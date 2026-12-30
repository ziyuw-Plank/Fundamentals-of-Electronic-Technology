import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Lightbulb, Pause, Play, RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { Plot, type PlotMarker } from '../components/lab/Plot';
import { Readout, Segmented, Slider, StatusPill } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { cn, fmt } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* Comparator lab: single threshold (open loop) vs inverting          */
/* hysteresis (positive feedback), with noise + transfer loop.        */
/* ------------------------------------------------------------------ */

type CompMode = 'single' | 'hyst';
type Shape = 'triangle' | 'sine';

const INK = '#233746';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const VOLT_DARK = '#a56f0b';
const MUTED = '#7c8b96';

const F = 1000; // signal frequency, Hz
const PERIODS = 2;
const TOTAL = PERIODS / F;
const N = 720;

const DEFAULTS = {
  mode: 'single' as CompMode,
  shape: 'triangle' as Shape,
  vref: 2.0,
  vom: 10,
  r1: 10,
  r2: 30,
  amp: 6,
  noise: 0,
};

function fmtSigned(v: number, digits = 2): string {
  return `${v >= 0 ? '+' : '−'}${fmt(Math.abs(v), digits)}`;
}

/* ----------------------------- waveform model ----------------------------- */

function carrier(shape: Shape, phase: number): number {
  const p = ((phase % 1) + 1) % 1;
  if (shape === 'sine') return Math.sin(2 * Math.PI * p);
  if (p < 0.25) return p * 4;
  if (p < 0.75) return 2 - p * 4;
  return p * 4 - 4;
}

/** Deterministic high-frequency noise, bounded to ±noise. */
function noiseAt(t: number, noise: number): number {
  if (noise <= 0) return 0;
  const base = 2 * Math.PI * F * t;
  return noise * (0.65 * Math.sin(13 * base + 0.4) + 0.35 * Math.sin(29 * base + 1.7));
}

interface CompSim {
  ptsIdeal: [number, number][];
  ptsNoisy: [number, number][];
  ptsOut: [number, number][];
  voSamples: number[];
  transitions: number;
  vtu: number;
  vtl: number;
  vt0: number;
}

function simulateComparator(
  mode: CompMode,
  shape: Shape,
  amp: number,
  noise: number,
  vref: number,
  vom: number,
  r1: number,
  r2: number,
): CompSim {
  const vt0 = (r2 * vref) / (r1 + r2);
  const offset = (r1 * vom) / (r1 + r2);
  const vtu = vt0 + offset;
  const vtl = vt0 - offset;

  const ptsIdeal: [number, number][] = [];
  const ptsNoisy: [number, number][] = [];
  const ptsOut: [number, number][] = [];
  const voSamples: number[] = [];

  let state: 1 | -1 = 1; // start at +Vom
  let prev = 0;
  let transitions = 0;

  for (let i = 0; i <= N; i++) {
    const t = (TOTAL * i) / N;
    const tMs = t * 1000;
    const ideal = amp * carrier(shape, t * F);
    const noisy = ideal + noiseAt(t, noise);

    let out: number;
    if (mode === 'single') {
      out = noisy > vref ? -vom : vom;
    } else {
      const vp = (r2 * vref + r1 * state * vom) / (r1 + r2);
      if (state > 0) {
        if (noisy > vp) state = -1;
      } else if (noisy < vp) {
        state = 1;
      }
      out = state * vom;
    }

    if (i > 0 && out !== prev) transitions++;
    prev = out;

    ptsIdeal.push([tMs, ideal]);
    ptsNoisy.push([tMs, noisy]);
    ptsOut.push([tMs, out]);
    voSamples.push(out);
  }

  return { ptsIdeal, ptsNoisy, ptsOut, voSamples, transitions, vtu, vtl, vt0 };
}

/* ----------------------------- SVG atoms ----------------------------- */

function Wire({ d, flow = false, color }: { d: string; flow?: boolean; color?: string }) {
  return (
    <>
      <path d={d} className="schematic-wire" style={{ stroke: color }} />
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
    logic: { bg: '#e3e8fc', stroke: 'rgba(61,91,217,0.35)', text: '#273b9e', dot: LOGIC },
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

/* ------------------------------ Schematic ------------------------------ */

function ComparatorSchematic({
  mode,
  vref,
  vom,
  r1,
  r2,
  viNow,
  voNow,
  l,
}: {
  mode: CompMode;
  vref: number;
  vom: number;
  r1: number;
  r2: number;
  viNow: number;
  voNow: number;
  l: (zh: string, en: string, ja?: string, ko?: string) => string;
}) {
  const OUT_Y = 170;
  const FB_Y = 46;
  const JX = 520;
  const outColor = voNow >= 0 ? TEAL : LOGIC;

  return (
    <svg
      viewBox="0 0 640 360"
      className="h-auto w-full"
      role="img"
      aria-label={l('电压比较器电路原理图', 'Comparator circuit schematic', '電圧比較器の回路図', '전압 비교기 회로도')}
    >
      {/* comparator body */}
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

      {/* output swing rails */}
      <Wire d="M360,128 L360,72" />
      <Terminal x={360} y={70} />
      <text x="372" y="73" className="schematic-label" style={{ fill: SIGNAL }}>
        +Vom = +{fmt(vom, 1)} V
      </text>
      <Wire d="M360,212 L360,270" />
      <Terminal x={360} y={272} />
      <text x="372" y="277" className="schematic-label" style={{ fill: SIGNAL }}>
        −Vom = −{fmt(vom, 1)} V
      </text>

      {/* output */}
      <Wire d={`M446,170 L${JX},170 L560,170`} color={outColor} />
      <Terminal x={566} y={170} color={outColor} />
      <text x="568" y="148" textAnchor="middle" className="schematic-label">
        vo
      </text>
      <text
        x="568"
        y="198"
        textAnchor="middle"
        fontSize={13.5}
        fontWeight={800}
        fill={outColor}
        fontFamily="'JetBrains Mono Variable', monospace"
      >
        {fmtSigned(voNow, 2)} V
      </text>

      {/* inverting input: vi */}
      <Terminal x={56} y={134} color={SIGNAL} />
      <text x="56" y="106" textAnchor="middle" className="schematic-label">
        vi
      </text>
      <text x="56" y="120" textAnchor="middle" className="schematic-value">
        {fmtSigned(viNow, 2)} V
      </text>
      <Wire d="M61.5,134 L318,134" flow color={SIGNAL} />
      <text x="288" y="123" textAnchor="middle" className="schematic-label">
        v₋
      </text>

      {mode === 'single' ? (
        <>
          {/* reference on + input */}
          <Terminal x={56} y={206} color={LOGIC} />
          <text x="56" y="178" textAnchor="middle" className="schematic-label">
            Vref
          </text>
          <text x="56" y="192" textAnchor="middle" className="schematic-value">
            {fmt(vref, 2)} V
          </text>
          <Wire d="M61.5,206 L318,206" color={LOGIC} />
          <text x="288" y="196" textAnchor="middle" className="schematic-label" style={{ fill: LOGIC }}>
            v₊ = Vref
          </text>
          <Badge
            x={14}
            y={292}
            w={214}
            text={l('开环比较 · 无反馈', 'Open loop · no feedback', '開ループ比較 · 帰還なし', '개루프 비교 · 궤환 없음')}
            tone="logic"
          />
          <Badge
            x={14}
            y={324}
            w={288}
            text={l('vi 超过 Vref 即翻转输出', 'Output flips when vi passes Vref', 'vi が Vref を超えると出力反転', 'vi가 Vref를 넘으면 출력 전환')}
            tone="signal"
          />
        </>
      ) : (
        <>
          {/* Vref -> R2 -> summing node */}
          <Terminal x={56} y={206} color={LOGIC} />
          <text x="56" y="178" textAnchor="middle" className="schematic-label">
            Vref
          </text>
          <text x="56" y="192" textAnchor="middle" className="schematic-value">
            {fmt(vref, 2)} V
          </text>
          <Wire d="M61.5,206 L120,206" color={LOGIC} />
          <ResistorH x={120} y={206} len={84} label="R₂" value={`${fmt(r2, 1)} kΩ`} />
          <Wire d="M204,206 L240,206" color={LOGIC} />
          <Dot x={240} y={206} color={LOGIC} />
          <Wire d="M240,206 L318,206" />
          <text x="296" y="196" textAnchor="middle" className="schematic-label">
            v₊
          </text>
          {/* positive feedback: output -> R1 -> node */}
          <Wire d={`M${JX},170 L${JX},${FB_Y} L414,${FB_Y}`} flow={Math.abs(voNow) > 0.02} color={SIGNAL} />
          <ResistorH x={330} y={FB_Y} len={84} label="R₁" value={`${fmt(r1, 1)} kΩ`} color={SIGNAL} />
          <Wire d={`M330,${FB_Y} L240,${FB_Y} L240,125`} flow={Math.abs(voNow) > 0.02} color={SIGNAL} />
          {/* hop over the inverting input wire: crossing without connection */}
          <path d="M240,125 A9,9 0 0 1 240,143" className="schematic-wire" style={{ stroke: SIGNAL }} />
          <Wire d="M240,143 L240,206" flow={Math.abs(voNow) > 0.02} color={SIGNAL} />
          <Dot x={JX} y={OUT_Y} color={SIGNAL} />
          <text x="286" y="32" textAnchor="middle" className="schematic-label" style={{ fill: SIGNAL }}>
            {l('正反馈', 'positive feedback', '正帰還', '정귀환')}
          </text>
          <Badge
            x={14}
            y={292}
            w={212}
            text={l('正反馈 → 双阈值', 'Positive feedback → 2 thresholds', '正帰還 → 2つのしきい値', '정귀환 → 두 임계값')}
            tone="signal"
          />
          <Badge
            x={14}
            y={324}
            w={318}
            text={l('回差 ΔVT = 2R₁·Vom / (R₁+R₂)', 'Hysteresis ΔVT = 2R₁·Vom / (R₁+R₂)', 'ヒステリシス幅 ΔVT = 2R₁·Vom / (R₁+R₂)', '히스테리시스 폭 ΔVT = 2R₁·Vom / (R₁+R₂)')}
            tone="teal"
          />
        </>
      )}
    </svg>
  );
}

/* ------------------------------- Main lab ------------------------------- */

export function ComparatorLab({ config }: LabProps) {
  const l = useL();
  const cfgMode = config?.mode === 'hyst' || config?.mode === 'single' ? (config.mode as CompMode) : null;

  const [mode, setMode] = useState<CompMode>(cfgMode ?? DEFAULTS.mode);
  const [shape, setShape] = useState<Shape>(DEFAULTS.shape);
  const [vref, setVref] = useState(DEFAULTS.vref);
  const [vom, setVom] = useState(DEFAULTS.vom);
  const [r1, setR1] = useState(DEFAULTS.r1);
  const [r2, setR2] = useState(DEFAULTS.r2);
  const [amp, setAmp] = useState(DEFAULTS.amp);
  const [noise, setNoise] = useState(DEFAULTS.noise);

  const [tNow, setTNow] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (now: number) => {
      const dt = Math.min(80, now - last);
      last = now;
      acc += dt;
      if (acc >= 32) {
        const step = acc;
        acc = 0;
        setTNow((t) => (t + step / 2800) % 1);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const reset = () => {
    setShape(DEFAULTS.shape);
    setVref(DEFAULTS.vref);
    setVom(DEFAULTS.vom);
    setR1(DEFAULTS.r1);
    setR2(DEFAULTS.r2);
    setAmp(DEFAULTS.amp);
    setNoise(DEFAULTS.noise);
  };

  const sim = useMemo(
    () => simulateComparator(mode, shape, amp, noise, vref, vom, r1, r2),
    [mode, shape, amp, noise, vref, vom, r1, r2],
  );

  const t = tNow * TOTAL;
  const idx = Math.min(N, Math.floor(tNow * N));
  const viNow = amp * carrier(shape, t * F) + noiseAt(t, noise);
  const voNow = sim.voSamples[idx];
  const tMsNow = t * 1000;

  const transferMx = useMemo(() => {
    if (mode === 'single') {
      return Math.max(2, amp + noise, Math.abs(vref) + 0.5) * 1.08;
    }
    return Math.max(2, amp + noise, Math.abs(sim.vtu) + 0.5, Math.abs(sim.vtl) + 0.5) * 1.08;
  }, [mode, amp, noise, vref, sim.vtu, sim.vtl]);

  const yMaxT = useMemo(() => {
    const extra = mode === 'single' ? Math.max(Math.abs(vref), 0) : Math.max(Math.abs(sim.vtu), Math.abs(sim.vtl));
    return Math.max(vom, amp + noise, extra, 1) * 1.16;
  }, [mode, vom, amp, noise, vref, sim.vtu, sim.vtl]);

  const width = Math.abs(sim.vtu - sim.vtl);
  const switched = sim.transitions > 0;
  const chatter = sim.transitions > 4;

  const transferSeries = useMemo(() => {
    if (mode === 'single') {
      return [
        {
          points: [
            [-transferMx, vom],
            [vref, vom],
            [vref, -vom],
            [transferMx, -vom],
          ] as [number, number][],
          color: INK,
          width: 2.6,
        },
      ];
    }
    return [
      {
        points: [
          [-transferMx, vom],
          [sim.vtu, vom],
          [sim.vtu, -vom],
          [transferMx, -vom],
        ] as [number, number][],
        color: INK,
        width: 2.6,
      },
      {
        points: [
          [transferMx, -vom],
          [sim.vtl, -vom],
          [sim.vtl, vom],
          [-transferMx, vom],
        ] as [number, number][],
        color: INK,
        width: 2.6,
      },
    ];
  }, [mode, transferMx, vom, vref, sim.vtu, sim.vtl]);

  const transferMarkers = useMemo<PlotMarker[]>(() => {
    const list: PlotMarker[] = [];
    if (mode === 'hyst') {
      list.push(
        { x: sim.vtu, y: vom, color: VOLT_DARK, r: 3.2 },
        { x: sim.vtu, y: -vom, color: VOLT_DARK, r: 3.2 },
        { x: sim.vtl, y: -vom, color: LOGIC, r: 3.2 },
        { x: sim.vtl, y: vom, color: LOGIC, r: 3.2 },
      );
    }
    list.push({ x: viNow, y: voNow, color: SIGNAL, r: 4.6, ring: true });
    return list;
  }, [mode, sim.vtu, sim.vtl, vom, viNow, voNow]);

  const timeSeries = useMemo(() => {
    const arr = [];
    if (noise > 0) {
      arr.push({ points: sim.ptsIdeal, color: SIGNAL, width: 1.3, dashed: true, opacity: 0.45 });
      arr.push({ points: sim.ptsNoisy, color: SIGNAL, width: 1.9 });
    } else {
      arr.push({ points: sim.ptsIdeal, color: SIGNAL, width: 2.1 });
    }
    arr.push({ points: sim.ptsOut, color: TEAL, width: 2.6 });
    return arr;
  }, [sim, noise]);

  const timeThresholds = useMemo(() => {
    if (mode === 'single') {
      return [{ value: vref, color: LOGIC, label: `Vref = ${fmt(vref, 2)} V` }];
    }
    return [
      { value: sim.vtu, color: VOLT_DARK, label: `VTU = ${fmt(sim.vtu, 2)} V` },
      { value: sim.vtl, color: LOGIC, label: `VTL = ${fmt(sim.vtl, 2)} V` },
    ];
  }, [mode, vref, sim.vtu, sim.vtl]);

  const transferThresholds = useMemo(() => {
    if (mode === 'single') {
      return [{ value: vref, color: LOGIC, label: 'Vref' }];
    }
    return [
      { value: sim.vtu, color: VOLT_DARK, label: 'VTU' },
      { value: sim.vtl, color: LOGIC, label: 'VTL' },
    ];
  }, [mode, vref, sim.vtu, sim.vtl]);

  const pill = (() => {
    if (!switched) {
      return {
        tone: 'warn' as const,
        text: l(
          '输入未跨越阈值：输出不翻转',
          'Input never crosses a threshold — output stays put',
          '入力がしきい値に達せず、出力は反転しません',
          '입력이 임계값에 도달하지 않아 출력이 전환되지 않습니다',
        ),
      };
    }
    if (chatter) {
      return {
        tone: 'bad' as const,
        text:
          mode === 'single'
            ? l(
                '阈值附近抖动：噪声让输出反复翻转',
                'Chatter near threshold: noise flips the output repeatedly',
                'しきい値付近でチャタリング：ノイズで出力が何度も反転',
                '임계값 근처 채터링: 노이즈로 출력이 반복 전환',
              )
            : l(
                '回差不足：噪声仍引起额外翻转',
                'Hysteresis too small: noise still causes extra flips',
                'ヒステリシス不足：ノイズで余分な反転が発生',
                '히스테리시스 부족: 노이즈로 추가 전환이 발생',
              ),
      };
    }
    return {
      tone: 'good' as const,
      text:
        mode === 'single'
          ? l('翻转干净：每个周期翻转两次', 'Clean switching: twice per cycle', 'きれいに反転：1周期に2回', '깔끔한 전환: 주기당 2회')
          : l(
              '回差抑制噪声：翻转干净利落',
              'Hysteresis rejects noise: clean switching',
              'ヒステリシスがノイズを抑え、きれいに反転',
              '히스테리시스가 노이즈를 억제하여 깔끔하게 전환',
            ),
    };
  })();

  const title = l('电压比较器与回差', 'Voltage Comparator & Hysteresis', '電圧比較器とヒステリシス', '전압 비교기와 히스테리시스');

  const formulaMain =
    mode === 'single'
      ? 'vi > Vref → vo = −Vom ;   vi < Vref → vo = +Vom'
      : 'v+ = (R2·Vref + R1·vo) / (R1 + R2)';

  const formulaSubs =
    mode === 'single'
      ? [
          `Vref = ${fmt(vref, 2)} V,  ±Vom = ±${fmt(vom, 1)} V`,
          `vo = +${fmt(vom, 1)} V  (vi < ${fmt(vref, 2)} V)   /   vo = −${fmt(vom, 1)} V  (vi > ${fmt(vref, 2)} V)`,
        ]
      : [
          `VTU = (R2·Vref + R1·Vom) / (R1+R2) = ${fmt(sim.vtu, 2)} V`,
          `VTL = (R2·Vref − R1·Vom) / (R1+R2) = ${fmt(sim.vtl, 2)} V`,
          `ΔVT = VTU − VTL = 2R1·Vom / (R1+R2) = ${fmt(width, 2)} V`,
        ];

  const modeOptions: { value: CompMode; label: string }[] = [
    { value: 'single', label: l('单限比较器', 'Single threshold', '単一しきい値', '단일 임계값') },
    { value: 'hyst', label: l('反相迟滞比较器', 'Inverting hysteresis', '反転ヒステリシス', '반전 히스테리시스') },
  ];

  const shapeOptions: { value: Shape; label: string }[] = [
    { value: 'triangle', label: l('三角波', 'Triangle', '三角波', '삼각파') },
    { value: 'sine', label: l('正弦波', 'Sine', '正弦波', '사인파') },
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

  const swatch = (color: string, label: string, dashed = false) => (
    <span className="inline-flex items-center gap-1.5">
      {dashed ? (
        <span className="inline-block h-0 w-4 border-t-2 border-dashed" style={{ borderColor: color }} />
      ) : (
        <span className="inline-block h-[3px] w-4 rounded-full" style={{ background: color }} />
      )}
      {label}
    </span>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fbfaf6] shadow-card">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-[#fbfaf6] to-logic-soft/50 px-4 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="eyebrow text-logic-dark">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-logic" />
            {l('交互实验 · 比较器', 'Interactive Lab · Comparator', 'インタラクティブ実験 · 比較器', '인터랙티브 실험 · 비교기')}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">{title}</h3>
        </div>
        {resetBtn}
      </div>

      {/* mode selector */}
      <div className="flex flex-wrap items-center gap-3 border-b border-ink/8 bg-white/40 px-4 py-3 sm:px-6">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
          {l('比较器类型', 'Comparator', '比較器の種類', '비교기 유형')}
        </span>
        <Segmented options={modeOptions} value={mode} onChange={setMode} size="sm" />
        <span className="ml-auto hidden font-mono text-[10px] text-ink/40 sm:inline">
          vi(t) = {amp > 0 ? `${fmt(amp, 1)} V · ` : '0 V · '}
          {shape === 'triangle' ? l('三角波', 'triangle', '三角波', '삼각파') : l('正弦波', 'sine', '正弦波', '사인파')} · f = 1 kHz
        </span>
      </div>

      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[290px_minmax(0,1fr)] lg:p-6">
        {/* ---------------- controls ---------------- */}
        <aside className="flex flex-col gap-4">
          <div className="rounded-2xl border border-ink/10 bg-white/60 p-4">
            <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
              {l('输入信号', 'Input signal', '入力信号', '입력 신호')}
            </div>
            <div className="mb-3">
              <div className="lab-control-label mb-2">
                <span>{l('波形', 'Waveform', '波形', '파형')}</span>
              </div>
              <Segmented options={shapeOptions} value={shape} onChange={setShape} size="sm" />
            </div>
            <div className="space-y-4">
              <Slider
                label={l('输入幅值（峰值）', 'Input amplitude (peak)', '入力振幅（ピーク値）', '입력 진폭(피크값)')}
                value={amp}
                min={0}
                max={12}
                step={0.1}
                unit="V"
                digits={1}
                onChange={setAmp}
                color="signal"
              />
              <Slider
                label={l('叠加噪声（峰值）', 'Added noise (peak)', '付加ノイズ（ピーク値）', '추가 노이즈(피크값)')}
                value={noise}
                min={0}
                max={1.5}
                step={0.05}
                unit="V"
                digits={2}
                onChange={setNoise}
                color="volt"
                hint={l('试试 0.5 V', 'try 0.5 V', '0.5 V を試す', '0.5 V 시도')}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-white/60 p-4">
            <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
              {l('比较器参数', 'Comparator settings', '比較器パラメータ', '비교기 파라미터')}
            </div>
            <div className="space-y-4">
              <Slider
                label={l('参考电压 Vref', 'Reference voltage Vref', '基準電圧 Vref', '기준 전압 Vref')}
                value={vref}
                min={-6}
                max={6}
                step={0.1}
                unit="V"
                digits={1}
                onChange={setVref}
                color="logic"
              />
              <Slider
                label={l('输出限幅 ±Vom', 'Output swing ±Vom', '出力振幅 ±Vom', '출력 스윙 ±Vom')}
                value={vom}
                min={5}
                max={15}
                step={0.5}
                unit="V"
                digits={1}
                onChange={setVom}
                color="teal"
              />
              <Slider
                label={l('正反馈电阻 R1', 'Positive-feedback resistor R1', '正帰還抵抗 R1', '정귀환 저항 R1')}
                value={r1}
                min={1}
                max={100}
                step={1}
                unit="kΩ"
                digits={0}
                onChange={setR1}
                color="signal"
                disabled={mode === 'single'}
                hint={mode === 'single' ? l('单限不需要', 'not used here', '不要', '불필요') : undefined}
              />
              <Slider
                label={l('分压电阻 R2', 'Divider resistor R2', '分圧抵抗 R2', '분압 저항 R2')}
                value={r2}
                min={1}
                max={200}
                step={1}
                unit="kΩ"
                digits={0}
                onChange={setR2}
                color="teal"
                disabled={mode === 'single'}
                hint={mode === 'single' ? l('单限不需要', 'not used here', '不要', '불필요') : undefined}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-paper-100/70 p-4">
            <div className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
              {l('实验建议', 'Try this', '実験のヒント', '실험 팁')}
            </div>
            <p className="text-[13px] leading-relaxed text-ink/70">
              {mode === 'single'
                ? l(
                    '先确认噪声为 0、输出干净翻转；再把噪声调到 0.4–0.8 V，观察输入穿过 Vref 时输出如何反复抖动。',
                    'First keep noise at 0 and watch clean switching. Then raise noise to 0.4–0.8 V and watch the output chatter as the input lingers near Vref.',
                    'まずノイズ 0 できれいに反転することを確認し、次にノイズを 0.4〜0.8 V に上げて、入力が Vref 付近を通過するとき出力が細かく振動する様子を見ましょう。',
                    '먼저 노이즈 0에서 깔끔하게 전환되는지 확인한 뒤, 노이즈를 0.4–0.8 V로 올려 입력이 Vref 근처를 지날 때 출력이 떨리는 모습을 관찰하세요.',
                  )
                : l(
                    '保持同样的噪声，切换到「反相迟滞比较器」：只要回差 ΔVT 大于噪声峰峰值，输出就只在阈值处翻转一次，干净利落。',
                    'Keep the same noise and switch to “Inverting hysteresis”: as long as ΔVT exceeds the noise peak-to-peak, the output flips only once at each threshold — clean and crisp.',
                    '同じノイズのまま「反転ヒステリシス」に切り替えましょう。ヒステリシス幅 ΔVT がノイズのピークツーピークより大きければ、出力はしきい値で一度だけきれいに反転します。',
                    '같은 노이즈 상태에서 ‘반전 히스테리시스’로 전환해 보세요. 히스테리시스 폭 ΔVT가 노이즈의 피크 간 전압보다 크면 출력은 임계값에서 한 번만 깔끔하게 전환됩니다.',
                  )}
            </p>
          </div>
        </aside>

        {/* ---------------- stage ---------------- */}
        <main className="flex min-w-0 flex-col gap-4">
          {/* schematic */}
          <div className="rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                {l('实时原理图', 'Live schematic', 'リアルタイム回路図', '실시간 회로도')}
              </span>
              <StatusPill tone={pill.tone}>
                {pill.tone === 'bad' || pill.tone === 'warn' ? <AlertTriangle size={12} /> : <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#1e7a43]" />}
                {pill.text}
              </StatusPill>
            </div>
            <ComparatorSchematic mode={mode} vref={vref} vom={vom} r1={r1} r2={r2} viNow={viNow} voNow={voNow} l={l} />
          </div>

          {/* readouts */}
          {mode === 'single' ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Readout
                label={l('参考阈值 Vref', 'Reference threshold Vref', '基準しきい値 Vref', '기준 임계값 Vref')}
                value={`${fmt(vref, 2)} V`}
                tone="logic"
                hint={l('加在同相端 (+)', 'applied to (+) input', '非反転入力 (+) に印加', '비반전 입력 (+)에 인가')}
              />
              <Readout
                label={l('输出高 / 低电平', 'Output high / low', '出力ハイ / ロー', '출력 하이 / 로우')}
                value={`±${fmt(vom, 1)} V`}
                tone="teal"
                hint="+Vom / −Vom"
              />
              <Readout
                label={l('回差电压 ΔVT', 'Hysteresis ΔVT', 'ヒステリシス幅 ΔVT', '히스테리시스 폭 ΔVT')}
                value="0.00 V"
                tone="ink"
                hint={l('单限比较器没有回差', 'none in single-threshold mode', '単一しきい値ではゼロ', '단일 임계값은 0')}
              />
              <Readout
                label={l('噪声峰峰值', 'Noise peak-to-peak', 'ノイズのピークツーピーク', '노이즈 피크 간 전압')}
                value={`${fmt(noise * 2, 2)} V`}
                tone={noise > 0 ? 'warn' : 'ink'}
                hint={noise > 0 ? l('阈值附近易反复翻转', 'causes flips near Vref', 'Vref 付近で反転を繰り返す', 'Vref 근처에서 반복 전환') : l('无噪声', 'no noise added', 'ノイズなし', '노이즈 없음')}
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Readout
                label={l('上限阈值 VTU', 'Upper threshold VTU', '上限しきい値 VTU', '상한 임계값 VTU')}
                value={`${fmt(sim.vtu, 2)} V`}
                tone="volt"
                hint={l('vi 上升穿过时 → −Vom', 'vi rising through it → −Vom', 'vi が上昇で通過 → −Vom', 'vi 상승 중 통과 → −Vom')}
              />
              <Readout
                label={l('下限阈值 VTL', 'Lower threshold VTL', '下限しきい値 VTL', '하한 임계값 VTL')}
                value={`${fmt(sim.vtl, 2)} V`}
                tone="logic"
                hint={l('vi 下降穿过时 → +Vom', 'vi falling through it → +Vom', 'vi が下降で通過 → +Vom', 'vi 하강 중 통과 → +Vom')}
              />
              <Readout
                label={l('回差电压 ΔVT', 'Hysteresis ΔVT', 'ヒステリシス幅 ΔVT', '히스테리시스 폭 ΔVT')}
                value={`${fmt(width, 2)} V`}
                tone="signal"
                hint="2R1·Vom / (R1+R2)"
              />
              <Readout
                label={l('噪声峰峰值', 'Noise peak-to-peak', 'ノイズのピークツーピーク', '노이즈 피크 간 전압')}
                value={`${fmt(noise * 2, 2)} V`}
                tone={noise * 2 < width ? 'good' : 'warn'}
                hint={
                  noise * 2 < width
                    ? l('ΔVT 大于噪声，翻转干净', 'ΔVT exceeds noise → clean', 'ΔVT > ノイズで清潔', 'ΔVT > 노이즈로 깔끔')
                    : l('噪声已不小于回差，可能抖动', 'noise ≥ ΔVT → may chatter', 'ノイズ ≥ ΔVT でチャタリングの恐れ', '노이즈 ≥ ΔVT → 채터링 가능')
                }
              />
            </div>
          )}

          {/* plots */}
          <div className="grid gap-4 xl:grid-cols-2">
            {/* transfer characteristic */}
            <div className="rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                    {l('传输特性', 'Transfer characteristic', '伝達特性', '전달 특성')}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-ink/80">
                    {mode === 'single'
                      ? l('vo 随 vi 跳变（单阈值）', 'vo jumps as vi crosses one threshold', 'vi が単一しきい値を越えると vo が跳ぶ', 'vi가 단일 임계값을 넘으면 vo가 점프')
                      : l('回环宽度 = VTU − VTL', 'Loop width = VTU − VTL', 'ループ幅 = VTU − VTL', '루프 폭 = VTU − VTL')}
                  </div>
                </div>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold',
                    mode === 'single' ? 'bg-logic-soft text-logic-dark' : 'bg-signal-soft text-signal-dark',
                  )}
                >
                  {mode === 'single' ? `Vref = ${fmt(vref, 2)} V` : `ΔVT = ${fmt(width, 2)} V`}
                </span>
              </div>
              <Plot
                width={460}
                height={300}
                xDomain={[-transferMx, transferMx]}
                yDomain={[-vom * 1.25, vom * 1.25]}
                series={transferSeries}
                markers={transferMarkers}
                vLines={transferThresholds}
                xLabel={l('输入电压 vi (V)', 'Input voltage vi (V)', '入力電圧 vi (V)', '입력 전압 vi (V)')}
                yLabel={l('输出电压 vo (V)', 'Output voltage vo (V)', '出力電圧 vo (V)', '출력 전압 vo (V)')}
              />
              <p className="mt-2 text-[12px] leading-relaxed text-ink/55">
                {mode === 'single'
                  ? l(
                      'vi 接反相端、Vref 接同相端：vi > Vref 时 vo = −Vom；vi < Vref 时 vo = +Vom。橙色圆点是当前工作点。',
                      'vi drives the inverting input while Vref biases the non-inverting input: vo = −Vom when vi > Vref, +Vom when vi < Vref. The orange dot is the current operating point.',
                      'vi を反転入力、Vref を非反転入力に加えます：vi > Vref で vo = −Vom、vi < Vref で vo = +Vom。オレンジの点が現在の動作点です。',
                      'vi를 반전 입력에, Vref를 비반전 입력에 인가합니다. vi > Vref이면 vo = −Vom, vi < Vref이면 vo = +Vom입니다. 주황색 점이 현재 동작점입니다.',
                    )
                  : l(
                      '反相端输入 vi：vi 上升穿过 VTU 时 vo 由 +Vom 跳到 −Vom；vi 下降穿过 VTL 时再由 −Vom 跳回 +Vom。',
                      'With vi on the inverting input: vo falls from +Vom to −Vom as vi rises through VTU, and rises back as vi falls through VTL.',
                      '反転入力に vi を加えると、vi が上昇して VTU を越えた瞬間に vo が +Vom から −Vom へ、下降して VTL を越えると −Vom から +Vom へ戻ります。',
                      'vi를 반전 입력에 넣으면 vi가 상승해 VTU를 지날 때 vo가 +Vom에서 −Vom으로 떨어지고, 하강해 VTL을 지날 때 다시 +Vom으로 올라갑니다.',
                    )}
              </p>
            </div>

            {/* time domain */}
            <div className="rounded-2xl border border-ink/10 bg-white/65 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                    {l('时域波形 · 2 个周期', 'Time domain · 2 periods', '時間波形 · 2周期', '시간 영역 · 2주기')}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-ink/80">
                    {l('输入 vi 与输出 vo（单位：V）', 'Input vi and output vo in volts', '入力 vi と出力 vo（単位 V）', '입력 vi와 출력 vo (단위 V)')}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-ink/65 transition-colors hover:border-ink/35 hover:text-ink"
                >
                  {playing ? <Pause size={12} /> : <Play size={12} />}
                  {playing ? l('暂停游标', 'Pause cursor', 'カーソル停止', '커서 일시정지') : l('播放游标', 'Play cursor', 'カーソル再生', '커서 재생')}
                </button>
              </div>
              <Plot
                width={460}
                height={300}
                xDomain={[0, 2]}
                xTicks={[0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]}
                yDomain={[-yMaxT, yMaxT]}
                series={timeSeries}
                hLines={timeThresholds}
                vLines={[{ value: tMsNow, color: SIGNAL, dashed: true }]}
                markers={[
                  { x: tMsNow, y: viNow, color: SIGNAL, r: 4 },
                  { x: tMsNow, y: voNow, color: TEAL, r: 4 },
                ]}
                xLabel={l('时间 t (ms)', 'Time t (ms)', '時間 t (ms)', '시간 t (ms)')}
                yLabel={l('电压 (V)', 'Voltage (V)', '電圧 (V)', '전압 (V)')}
              />
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-ink/60">
                {swatch(SIGNAL, noise > 0 ? l('输入 vi + 噪声', 'Input vi + noise', '入力 vi + ノイズ', '입력 vi + 노이즈') : l('输入 vi', 'Input vi', '入力 vi', '입력 vi'))}
                {swatch(TEAL, l('输出 vo', 'Output vo', '出力 vo', '출력 vo'))}
                {swatch(mode === 'single' ? LOGIC : VOLT_DARK, mode === 'single' ? 'Vref' : 'VTU', true)}
                {mode === 'hyst' ? swatch(LOGIC, 'VTL', true) : null}
                <span className="ml-auto font-mono text-[10px] text-ink/40">
                  t = {fmt(tMsNow, 2)} ms
                </span>
              </div>
            </div>
          </div>

          {/* formula */}
          <div className="overflow-hidden rounded-2xl bg-[#0b1824] text-paper-100 shadow-[0_14px_30px_-20px_rgba(12,26,38,0.7)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper-100/50">
                {l('核心公式', 'Key formulas', '基本式', '핵심 공식')}
              </span>
              <span className="ml-auto rounded-full bg-signal/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-signal-light">
                {mode === 'single' ? l('单限比较器', 'Single threshold', '単一しきい値', '단일 임계값') : l('反相迟滞比较器', 'Inverting hysteresis', '反転ヒステリシス', '반전 히스테리시스')}
              </span>
            </div>
            <div className="space-y-2 px-4 py-3.5 sm:px-5">
              <div className="overflow-x-auto whitespace-nowrap font-mono text-[14px] font-semibold tracking-tight text-paper-50 sm:text-[15px]">
                {formulaMain}
              </div>
              {formulaSubs.map((line, i) => (
                <div key={i} className="overflow-x-auto whitespace-nowrap font-mono text-[12px] text-[#7fd6d1] sm:text-[13px]">
                  {line}
                </div>
              ))}
              {mode === 'hyst' ? (
                <div className="pt-1 font-mono text-[11.5px] text-paper-100/55">
                  {l(
                    'vi 接反相端 (−)，v+ 为阈值：vo = +Vom 时阈值为 VTU，vo = −Vom 时阈值为 VTL。',
                    'vi is on the inverting input (−) and v+ sets the threshold: VTU applies while vo = +Vom, VTL while vo = −Vom.',
                    'vi は反転入力 (−)、v+ がしきい値です。vo = +Vom のとき VTU、vo = −Vom のとき VTL が適用されます。',
                    'vi는 반전 입력(−), v+가 임계값입니다. vo = +Vom일 때 VTU, vo = −Vom일 때 VTL이 적용됩니다.',
                  )}
                </div>
              ) : null}
            </div>
          </div>

          {/* insight */}
          <div className="flex gap-3 rounded-2xl border border-current/20 bg-current-soft/70 p-4">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-current/12 text-current-dark">
              <Lightbulb size={17} />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-bold text-current-dark">
                {l('洞察：一点点正反馈，换来干净利落的翻转', 'Insight: a pinch of positive feedback buys clean switching', 'ポイント：わずかな正帰還がきれいな反転を生む', '핵심: 작은 정귀환이 깔끔한 전환을 만든다')}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-ink/75">
                {l(
                  '单限比较器在阈值附近只要叠加一点噪声，输出就会来回抖动（chatter）。引入 R1、R2 正反馈后，输出翻转的瞬间会把阈值从 VTU 拉到 VTL（或反过来），形成回差；只要噪声峰峰值小于 ΔVT，输出就能干净利落地翻转。',
                  'Near the threshold, even a little noise makes a single-threshold comparator chatter. Adding positive feedback through R1 and R2 instantly shifts the threshold from VTU to VTL (or back) when the output flips, creating hysteresis. As long as the noise peak-to-peak stays below ΔVT, the output switches cleanly.',
                  '単一しきい値の比較器は、しきい値付近で少しでもノイズが重なると出力がチャタリングします。R1・R2 による正帰還を加えると、出力反転の瞬間にしきい値が VTU から VTL へ（またはその逆へ）移り、ヒステリシスが生まれます。ノイズのピークツーピークが ΔVT より小さければ、出力はきれいに反転します。',
                  '단일 임계값 비교기는 임계값 근처에서 약간의 노이즈만 있어도 출력이 채터링합니다. R1, R2로 정귀환을 걸면 출력이 반전되는 순간 임계값이 VTU에서 VTL로(또는 그 반대로) 즉시 이동하여 히스테리시스가 생깁니다. 노이즈의 피크 간 전압이 ΔVT보다 작으면 출력은 깔끔하게 전환됩니다.',
                )}
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default ComparatorLab;

