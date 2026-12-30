import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { useL } from '../i18n/LanguageContext';
import { LabFrame, Readout, Segmented, Slider, StatusPill, Toggle } from '../components/lab/ui';
import { Plot, type PlotSeries } from '../components/lab/Plot';
import { polylinePath } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* SchmittLab — 74HC14-style Schmitt trigger pulse shaper.             */
/* Optional config: { waveform?: 'sine'|'triangle'|'ramp'|'noisy',     */
/*   amp?: 0.5..5, noise?: 0..1.5, vtPlus?: 1.4..4, vtMinus?: 0.6..3.2,*/
/*   inverting?: boolean }                                             */
/* ------------------------------------------------------------------ */

type Wave = 'sine' | 'triangle' | 'ramp' | 'noisy';
const WAVES: Wave[] = ['sine', 'triangle', 'ramp', 'noisy'];

const VDD = 5;
const MID = 2.5;
const T_MS = 20; // 20 ms window (2 cycles at 100 Hz, or one slow ramp)
const N = 720;

const INK = '#0c1a26';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const RED = '#d22d1e';
const MUTED = '#9aa6b0';

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}
function numCfg(v: unknown, lo: number, hi: number, fallback: number): number {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? clamp(n, lo, hi) : fallback;
}
function snap(v: number, lo: number, step: number): number {
  return lo + Math.round((v - lo) / step) * step;
}
function normWave(v: unknown): Wave {
  const s = String(v ?? 'noisy');
  return (WAVES as string[]).includes(s) ? (s as Wave) : 'noisy';
}

/** Base waveform s(u) ∈ [-1, 1], u ∈ [0, 1). */
function waveBase(wave: Wave, u: number): number {
  if (wave === 'triangle') {
    const p = (u * 2) % 1;
    return p < 0.25 ? 4 * p : p < 0.75 ? 2 - 4 * p : 4 * p - 4;
  }
  if (wave === 'ramp') {
    return u < 0.82 ? -1 + 2 * (u / 0.82) : 1 - 2 * ((u - 0.82) / 0.18);
  }
  // 'sine' and 'noisy' share the 2-cycle sine base; the noise slider adds the fuzz.
  return Math.sin(2 * Math.PI * 2 * u);
}

/** Deterministic band-limited pseudo-noise n(u) ∈ [-1, 1]. */
function noiseAt(u: number): number {
  return (
    Math.sin(2 * Math.PI * 41 * u + 0.2) +
    0.62 * Math.sin(2 * Math.PI * 67 * u + 1.3) +
    0.46 * Math.sin(2 * Math.PI * 103 * u + 2.4) +
    0.32 * Math.sin(2 * Math.PI * 151 * u + 0.7)
  ) / 2.4;
}

interface SimResult {
  vins: number[];
  outs: number[];
  plains: number[];
  time: number[];
  edges: { t: number; v: number }[];
  plainEdges: number;
  minV: number;
  maxV: number;
}

function simulate(wave: Wave, amp: number, noise: number, vtPlus: number, vtMinus: number, inverting: boolean): SimResult {
  const vins: number[] = new Array(N + 1);
  const outs: number[] = new Array(N + 1);
  const plains: number[] = new Array(N + 1);
  const time: number[] = new Array(N + 1);
  const edges: { t: number; v: number }[] = [];
  // Vin is centred on VDD/2 and clamped to the 0..VDD rails (input clamp diodes).
  const vinAt = (u: number) => clamp(MID + amp * waveBase(wave, u) + noise * noiseAt(u), 0, VDD);
  // Inverting gate (74HC14): HIGH in → LOW out. Derive the initial state from v(0):
  //   inverting     → LOW only if v(0) > VT+, otherwise idle HIGH;
  //   non-inverting → HIGH only if v(0) > VT+, otherwise idle LOW.
  let outHigh = inverting ? vinAt(0) <= vtPlus : vinAt(0) > vtPlus;
  let prevPlain = false;
  let plainEdges = 0;
  let minV = Infinity;
  let maxV = -Infinity;

  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const v = vinAt(u);
    vins[i] = v;
    time[i] = u * T_MS;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;

    const prev = outHigh;
    if (inverting) {
      // Digital inverting Schmitt: rising above VT+ → LOW; falling below VT− → HIGH; hold in between.
      if (outHigh && v > vtPlus) outHigh = false;
      else if (!outHigh && v < vtMinus) outHigh = true;
    } else {
      if (!outHigh && v > vtPlus) outHigh = true;
      else if (outHigh && v < vtMinus) outHigh = false;
    }
    if (i > 0 && outHigh !== prev) edges.push({ t: time[i], v: outHigh ? VDD : 0 });
    outs[i] = outHigh ? VDD : 0;

    const ph = inverting ? v < MID : v >= MID;
    if (i > 0 && ph !== prevPlain) plainEdges++;
    prevPlain = ph;
    plains[i] = ph ? VDD : 0;
  }

  return { vins, outs, plains, time, edges, plainEdges, minV, maxV };
}

export function SchmittLab({ config }: LabProps) {
  const l = useL();

  const waveInit = normWave(config?.waveform);
  const ampInit = snap(numCfg(config?.amp, 0.5, 5, 2.2), 0.5, 0.05);
  const noiseInit = snap(numCfg(config?.noise, 0, 1.5, 0.6), 0, 0.05);
  const invInit = typeof config?.inverting === 'boolean' ? config.inverting : true;
  const plusRaw = snap(numCfg(config?.vtPlus, 1.4, 4.0, 3.0), 1.4, 0.05);
  let minusRaw = snap(numCfg(config?.vtMinus, 0.6, 3.2, 2.0), 0.6, 0.05);
  let plusInit = plusRaw;
  if (plusInit - minusRaw < 0.2) {
    if (plusInit - 0.2 >= 0.6) minusRaw = plusInit - 0.2;
    else plusInit = Math.min(4.0, minusRaw + 0.2);
  }

  const [wave, setWave] = useState<Wave>(waveInit);
  const [amp, setAmp] = useState(ampInit);
  const [noise, setNoise] = useState(noiseInit);
  const [vtPlus, setVtPlus] = useState(plusInit);
  const [vtMinus, setVtMinus] = useState(minusRaw);
  const [inverting, setInverting] = useState(invInit);

  const handleVtPlus = (next: number) => {
    const vp = Math.round(clamp(next, 1.4, 4.0) * 20) / 20;
    setVtPlus(vp);
    if (vp - vtMinus < 0.2 - 1e-9) setVtMinus(Math.max(0.6, Math.round((vp - 0.2) * 20) / 20));
  };
  const handleVtMinus = (next: number) => {
    const vm = Math.round(clamp(next, 0.6, 3.2) * 20) / 20;
    setVtMinus(vm);
    if (vtPlus - vm < 0.2 - 1e-9) setVtPlus(Math.min(4.0, Math.round((vm + 0.2) * 20) / 20));
  };

  const reset = () => {
    setWave(waveInit);
    setAmp(ampInit);
    setNoise(noiseInit);
    setVtPlus(plusInit);
    setVtMinus(minusRaw);
    setInverting(invInit);
  };

  const sim = useMemo(() => simulate(wave, amp, noise, vtPlus, vtMinus, inverting), [wave, amp, noise, vtPlus, vtMinus, inverting]);

  const hyst = vtPlus - vtMinus;
  const crossedHigh = sim.maxV > vtPlus;
  const crossedLow = sim.minV < vtMinus;
  const bothCrossed = crossedHigh && crossedLow;
  const schmittEdges = sim.edges.length;
  const ok = bothCrossed && schmittEdges >= 2;
  const glitchesAvoided = Math.max(0, sim.plainEdges - schmittEdges);

  /* ------------------------------ time plot ------------------------------ */

  const inputPts: [number, number][] = sim.vins.map((v, i) => [sim.time[i], v]);
  const outPts: [number, number][] = sim.outs.map((v, i) => [sim.time[i], v]);
  const plainPts: [number, number][] = sim.plains.map((v, i) => [sim.time[i], v]);

  const timeSeries: PlotSeries[] = [
    { points: plainPts, color: RED, width: 1.3, dashed: true, opacity: 0.62 },
    { points: inputPts, color: INK, width: 1.7, opacity: 0.9 },
    { points: outPts, color: TEAL, width: 3.1 },
  ];
  const timeMarkers = sim.edges.map((e) => ({ x: e.t, y: e.v, color: TEAL, r: 3.2 }));

  /* --------------------------- transfer curve --------------------------- */

  const rising: [number, number][] = inverting
    ? [
        [0, 5],
        [vtPlus, 5],
        [vtPlus, 0],
        [5, 0],
      ]
    : [
        [0, 0],
        [vtPlus, 0],
        [vtPlus, 5],
        [5, 5],
      ];
  const falling: [number, number][] = inverting
    ? [
        [5, 0],
        [vtMinus, 0],
        [vtMinus, 5],
        [0, 5],
      ]
    : [
        [5, 5],
        [vtMinus, 5],
        [vtMinus, 0],
        [0, 0],
      ];
  const switchRise = inverting ? { x: vtPlus, y: 0 } : { x: vtPlus, y: 5 };
  const switchFall = inverting ? { x: vtMinus, y: 5 } : { x: vtMinus, y: 0 };

  const transferSeries: PlotSeries[] = [
    { points: [[MID, 0], [MID, 5]], color: MUTED, width: 1.6, dashed: true, opacity: 0.75 },
    { points: rising, color: SIGNAL, width: 2.9 },
    { points: falling, color: LOGIC, width: 2.9 },
  ];
  const transferMarkers = [
    { x: switchRise.x, y: switchRise.y, color: SIGNAL, r: 4.6, ring: true, label: 'VT+' },
    { x: switchFall.x, y: switchFall.y, color: LOGIC, r: 4.6, ring: true, label: 'VT−' },
  ];
  const transferLines = [
    { value: vtPlus, color: SIGNAL, dashed: true },
    { value: vtMinus, color: LOGIC, dashed: true },
    { value: MID, color: MUTED, dashed: true },
  ];

  /* ------------------------------ texts ------------------------------ */

  const waveLabels: Record<Wave, string> = {
    sine: l('正弦波', 'Sine', '正弦波', '정현파'),
    triangle: l('三角波', 'Triangle', '三角波', '삼각파'),
    ramp: l('慢斜坡', 'Slow ramp', '緩やかなランプ', '느린 램프'),
    noisy: l('噪声正弦', 'Noisy sine', 'ノイズ付き正弦', '노이즈 정현파'),
  };

  const statusHeadline = !ok
    ? !crossedHigh && !crossedLow
      ? l('输入幅度不足：输出不翻转', 'Amplitude too small: output never switches', '入力振幅不足：出力は反転しない', '입력 진폭 부족: 출력이 전환되지 않음')
      : !crossedHigh
        ? l('输入未达到 VT+：输出保持初始电平', 'Input never reaches VT+: output stays at its initial level', '入力が VT+ に届かず：出力は初期レベルのまま', '입력이 VT+에 못 미침: 출력이 초기 레벨 유지')
        : l('输入未低于 VT−：输出翻不回（锁死）', 'Input never drops below VT−: output cannot switch back (stuck)', '入力が VT− を下回らず：出力が戻れない（張り付き）', '입력이 VT− 아래로 안 내려감: 출력이 되돌아오지 못함(고착)')
    : glitchesAvoided >= 2
      ? l(`干净翻转 ${schmittEdges} 次 · 滤除 ${glitchesAvoided} 次噪声抖动`, `Clean switching ×${schmittEdges} · rejected ${glitchesAvoided} noise glitches`, `きれいに ${schmittEdges} 回反転 · ノイズによるチャタリング ${glitchesAvoided} 回を除去`, `깨끗하게 ${schmittEdges}회 전환 · 노이즈 글리치 ${glitchesAvoided}회 제거`)
      : l(`正常翻转 ${schmittEdges} 次 · 输出干净方波`, `Switching cleanly ×${schmittEdges} · clean square wave`, `正常に ${schmittEdges} 回反転 · きれいな方形波`, `정상적으로 ${schmittEdges}회 전환 · 깨끗한 구형파`);

  const statusDetail = !ok
    ? l(
        `窗口内输入范围为 ${sim.minV.toFixed(2)} V – ${sim.maxV.toFixed(2)} V。要输出完整方波，输入必须高于 VT+ (${vtPlus.toFixed(2)} V) 且低于 VT− (${vtMinus.toFixed(2)} V)。请增大幅度、减小阈值回差，或降低阈值。`,
        `The input swings from ${sim.minV.toFixed(2)} V to ${sim.maxV.toFixed(2)} V inside the window. For a full square wave it must rise above VT+ (${vtPlus.toFixed(2)} V) and fall below VT− (${vtMinus.toFixed(2)} V). Increase the amplitude, narrow the hysteresis, or lower the thresholds.`,
        `ウィンドウ内の入力範囲は ${sim.minV.toFixed(2)} V – ${sim.maxV.toFixed(2)} V です。完全な方形波を得るには、入力が VT+（${vtPlus.toFixed(2)} V）を上回り、かつ VT−（${vtMinus.toFixed(2)} V）を下回る必要があります。振幅を大きくするか、しきい値の回差を狭めるか、しきい値を下げてください。`,
        `윈도 내 입력 범위는 ${sim.minV.toFixed(2)} V – ${sim.maxV.toFixed(2)} V입니다. 완전한 구형파를 얻으려면 입력이 VT+(${vtPlus.toFixed(2)} V)보다 높고 VT−(${vtMinus.toFixed(2)} V)보다 낮아야 합니다. 진폭을 키우거나 히스테리시스 폭을 줄이거나 문턱 전압을 낮추세요.`,
      )
    : glitchesAvoided >= 2
      ? l(
          `输入在阈值附近来回穿越，普通反相器（单阈值 2.5 V）跟着抖动，输出翻转了 ${sim.plainEdges} 次；施密特触发器靠 ${hyst.toFixed(2)} V 的回差“记住”状态，只在 ${vtPlus.toFixed(2)} V / ${vtMinus.toFixed(2)} V 处各翻转一次，输出干净方波。`,
          `The input keeps crossing the threshold region, so a plain inverter (single 2.5 V threshold) chatters and switches ${sim.plainEdges} times. The Schmitt trigger uses its ${hyst.toFixed(2)} V hysteresis to remember its state and switches only at ${vtPlus.toFixed(2)} V / ${vtMinus.toFixed(2)} V — a clean square wave.`,
          `入力がしきい値付近を行き来するため、通常のインバータ（単一しきい値 2.5 V）はチャタリングして ${sim.plainEdges} 回も反転します。施密特トリガは ${hyst.toFixed(2)} V のヒステリシスで状態を記憶し、${vtPlus.toFixed(2)} V と ${vtMinus.toFixed(2)} V でだけ反転するため、出力はきれいな方形波になります。`,
          `입력이 문턱 부근을 계속 오가서 일반 인버터(단일 문턱 2.5 V)는 떨리며 ${sim.plainEdges}번이나 전환됩니다. 슈미트 트리거는 ${hyst.toFixed(2)} V 히스테리시스로 상태를 기억해 ${vtPlus.toFixed(2)} V / ${vtMinus.toFixed(2)} V에서만 전환하므로 출력이 깨끗한 구형파가 됩니다.`,
        )
      : l(
          `输入摆幅 ${sim.minV.toFixed(2)}–${sim.maxV.toFixed(2)} V 顺利越过两个阈值；回差 ΔVT = ${hyst.toFixed(2)} V。即使叠加少量噪声，只要噪声幅度不超过回差窗口的一半左右，输出就不会在阈值附近反复翻转。`,
          `The input swing ${sim.minV.toFixed(2)}–${sim.maxV.toFixed(2)} V clears both thresholds; hysteresis ΔVT = ${hyst.toFixed(2)} V. Even with some noise, the output will not re-trigger near the threshold as long as the noise stays roughly below half the hysteresis window.`,
          `入力振幅 ${sim.minV.toFixed(2)}–${sim.maxV.toFixed(2)} V は 2 つのしきい値を確実に越えています。回差 ΔVT = ${hyst.toFixed(2)} V。ノイズが回差ウィンドウのおよそ半分以下なら、しきい値付近で出力が再反転することはありません。`,
          `입력 스윙 ${sim.minV.toFixed(2)}–${sim.maxV.toFixed(2)} V가 두 문턱을 모두 넘습니다. 히스테리시스 ΔVT = ${hyst.toFixed(2)} V. 노이즈가 히스테리시스 폭의 절반 정도 이하라면 문턱 부근에서 출력이 다시 전환되지 않습니다.`,
        );

  /* ------------------------------ signal chain ------------------------------ */

  const noisyPts: [number, number][] = Array.from({ length: 48 }, (_, i) => {
    const x = 10 + (66 * i) / 47;
    const y = 48 - 17 * Math.sin((i / 47) * Math.PI * 4) - 4.2 * Math.sin(i * 2.1);
    return [x, y];
  });
  const chainIn = polylinePath(noisyPts);

  const signalChain = (
    <svg viewBox="0 0 320 104" className="h-auto w-full" role="img" aria-label="Schmitt trigger signal chain">
      <defs>
        <marker id="sch-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 Z" fill={TEAL} />
        </marker>
      </defs>
      {/* noisy input squiggle */}
      <path d={chainIn} fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <line x1={76} y1={48} x2={112} y2={48} stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
      <path d="M60,22 q4,-5 8,0 M64,26 q3,-4 6,0" fill="none" stroke={SIGNAL} strokeWidth={1.6} strokeLinecap="round" opacity={0.8} />
      {/* Schmitt gate triangle */}
      <path d="M112,26 L112,70 L176,48 Z" fill="#fffdf8" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      {/* hysteresis glyph inside */}
      <path d="M131,55 H149 M131,41 H149 M131,41 V48 M149,48 V55" fill="none" stroke={SIGNAL} strokeWidth={2} strokeLinecap="round" />
      {inverting && <circle cx={181} cy={48} r={5} fill="#fffdf8" stroke={INK} strokeWidth={2.3} />}
      <line x1={inverting ? 186 : 176} y1={48} x2={246} y2={48} stroke={TEAL} strokeWidth={2.6} strokeLinecap="round" markerEnd="url(#sch-arrow)" />
      {/* clean output square wave */}
      <path d="M250,58 H264 V38 H285 V58 H306 V38 H317" fill="none" stroke={TEAL} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      {/* labels */}
      <text x={42} y={96} textAnchor="middle" fontSize={10} fontWeight={700} fill="#4f6272">Vin</text>
      <text x={144} y={96} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#4f6272">
        {inverting ? l('施密特反相', 'Schmitt inv.', 'シュミット反転', '슈미트 반전') : l('施密特同相', 'Schmitt non-inv.', 'シュミット非反転', '슈미트 비반전')}
      </text>
      <text x={282} y={96} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>Vout</text>
    </svg>
  );

  /* ------------------------------ UI ------------------------------ */

  const pillTone: 'good' | 'warn' = ok ? 'good' : 'warn';

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="eyebrow">{l('交互实验 · 施密特触发器', 'INTERACTIVE LAB · SCHMITT TRIGGER', 'インタラクティブ実験 · シュミットトリガ', '인터랙티브 실험 · 슈미트 트리거')}</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-xl font-bold leading-tight text-ink sm:text-2xl">
              {l('施密特触发器 · 脉冲整形实验', 'Schmitt trigger · pulse shaper lab', 'シュミットトリガ · パルス整形実験', '슈미트 트리거 · 펄스 정형 실험')}
            </h3>
            <span className="rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper-50">74HC14</span>
            <span className="rounded-full border border-ink/10 bg-white/70 px-3 py-1 font-mono text-[11px] font-bold text-ink/65">VDD = 5.0 V</span>
          </div>
        </div>
        <button type="button" onClick={reset} className="btn-outline btn-sm">
          <RotateCcw className="h-3.5 w-3.5" />
          {l('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      {/* Row 1: time-domain plot | controls */}
      <div className="grid gap-4 lg:grid-cols-12">
        <LabFrame className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.07] px-4 py-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
              {l('时域波形 · 输入 vs 输出', 'TIME DOMAIN · INPUT vs OUTPUT', '時間領域 · 入力 vs 出力', '시간 영역 · 입력 vs 출력')}
            </span>
            <StatusPill tone={pillTone}>
              <span className={`h-1.5 w-1.5 rounded-full ${ok ? 'bg-current' : 'bg-[#c98a12]'}`} />
              {ok
                ? l('输出干净方波', 'Clean square wave', 'きれいな方形波', '깨끗한 구형파')
                : l('未正常翻转', 'Not switching', '反転しない', '전환 안 됨')}
            </StatusPill>
          </div>
          <div className="bg-white/40 px-2 pb-1 pt-3 sm:px-3">
            <Plot
              height={300}
              xDomain={[0, T_MS]}
              yDomain={[-0.8, 5.8]}
              xTicks={[0, 5, 10, 15, 20]}
              yTicks={[0, 1, 2, 3, 4, 5]}
              xLabel="t (ms)"
              yLabel="V (V)"
              series={timeSeries}
              markers={timeMarkers}
              hLines={[
                { value: vtPlus, color: SIGNAL, label: `VT+ ${vtPlus.toFixed(2)} V` },
                { value: vtMinus, color: LOGIC, label: `VT− ${vtMinus.toFixed(2)} V` },
              ]}
            />
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 px-4 pb-3 pt-1">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65">
              <svg width="22" height="8" viewBox="0 0 22 8" aria-hidden="true"><line x1="1" y1="4" x2="21" y2="4" stroke={INK} strokeWidth="2" strokeLinecap="round" /></svg>
              {l('输入波形 Vin', 'Input Vin', '入力 Vin', '입력 Vin')}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65">
              <svg width="22" height="8" viewBox="0 0 22 8" aria-hidden="true"><line x1="1" y1="4" x2="21" y2="4" stroke={TEAL} strokeWidth="3" strokeLinecap="round" /></svg>
              {l('施密特输出 Vout', 'Schmitt output Vout', 'シュミット出力 Vout', '슈미트 출력 Vout')}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65">
              <svg width="22" height="8" viewBox="0 0 22 8" aria-hidden="true"><line x1="1" y1="4" x2="21" y2="4" stroke={RED} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="4 3" /></svg>
              {l('普通反相器输出（对比）', 'Plain inverter output (compare)', '通常インバータ出力（比較）', '일반 인버터 출력(비교)')}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: TEAL }} />
              {l('施密特翻转时刻', 'Schmitt switching instant', 'シュミット反転時刻', '슈미트 전환 시점')}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 border-t border-ink/[0.07] bg-white/45 p-3">
            <Readout
              label={l('迟滞宽度 ΔVT', 'Hysteresis ΔVT', 'ヒステリシス幅 ΔVT', '히스테리시스 폭 ΔVT')}
              value={hyst.toFixed(2)}
              unit="V"
              tone="teal"
              hint={`VT+ ${vtPlus.toFixed(2)} V · VT− ${vtMinus.toFixed(2)} V`}
            />
            <Readout
              label={l('施密特翻转次数', 'Schmitt transitions', 'シュミット反転回数', '슈미트 전환 횟수')}
              value={String(schmittEdges)}
              tone={ok ? 'good' : 'warn'}
              hint={ok ? l('干净、无抖动', 'clean, chatter-free', 'きれいでチャタリングなし', '깨끗하고 떨림 없음') : l('未能形成方波', 'no square wave', '方形波にならない', '구형파 형성 실패')}
            />
            <Readout
              label={l('普通反相器翻转', 'Plain inverter transitions', '通常インバータの反転回数', '일반 인버터 전환 횟수')}
              value={String(sim.plainEdges)}
              tone={glitchesAvoided >= 2 ? 'warn' : 'ink'}
              hint={glitchesAvoided >= 2 ? l(`多出 ${glitchesAvoided} 次毛刺抖动`, `${glitchesAvoided} noise glitches`, `ノイズによる余分な反転 ${glitchesAvoided} 回`, `노이즈 글리치 ${glitchesAvoided}회 추가`) : l('与施密特一致', 'matches Schmitt', 'シュミットと同じ', '슈미트와 동일')}
            />
          </div>
        </LabFrame>

        <div className="lab-panel flex flex-col gap-3.5 p-4 sm:p-5 lg:col-span-5">
          <div className="eyebrow">{l('信号源与阈值', 'SIGNAL SOURCE & THRESHOLDS', '信号源としきい値', '신호원과 문턱 전압')}</div>

          <div>
            <div className="lab-control-label mb-1.5">
              <span>{l('输入波形', 'Input waveform', '入力波形', '입력 파형')}</span>
            </div>
            <Segmented
              options={(Object.keys(waveLabels) as Wave[]).map((w) => ({ value: w, label: waveLabels[w] }))}
              value={wave}
              onChange={(next) => {
                setWave(next);
                // Picking "noisy sine" should visibly show noise even if the noise slider was at 0.
                if (next === 'noisy' && noise < 0.5) setNoise(0.6);
              }}
              size="sm"
            />
          </div>

          <Slider
            label={l('输入幅度 A（峰值）', 'Input amplitude A (peak)', '入力振幅 A（ピーク値）', '입력 진폭 A(피크)')}
            value={amp}
            min={0.5}
            max={5}
            step={0.05}
            unit="V"
            digits={2}
            color="signal"
            onChange={setAmp}
            hint={`Vin = 2.5 V ± A`}
          />
          <Slider
            label={l('噪声幅度', 'Noise amplitude', 'ノイズ振幅', '노이즈 진폭')}
            value={noise}
            min={0}
            max={1.5}
            step={0.05}
            unit="V"
            digits={2}
            color="teal"
            onChange={setNoise}
            hint={l('叠加在输入上的高频干扰', 'HF interference added to Vin', '入力に重畳する高周波妨害', '입력에 더해지는 고주파 간섭')}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <Slider
              label="VT+"
              value={vtPlus}
              min={1.4}
              max={4}
              step={0.05}
              unit="V"
              digits={2}
              color="signal"
              onChange={handleVtPlus}
              hint={l('上升翻转阈值', 'rising threshold', '立上りしきい値', '상승 문턱')}
            />
            <Slider
              label="VT−"
              value={vtMinus}
              min={0.6}
              max={3.2}
              step={0.05}
              unit="V"
              digits={2}
              color="logic"
              onChange={handleVtMinus}
              hint={l('下降翻转阈值', 'falling threshold', '立下りしきい値', '하강 문턱')}
            />
          </div>

          <Toggle
            checked={inverting}
            onChange={setInverting}
            label={l('反相输出（74HC14 为反相施密特）', 'Inverting output (74HC14 is an inverting Schmitt)', '反転出力（74HC14 は反転タイプ）', '반전 출력(74HC14는 반전형 슈미트)')}
            onLabel={l('反相 INV', 'INV', '反転 INV', '반전 INV')}
            offLabel={l('同相 NON-INV', 'NON-INV', '非反転', '비반전')}
            tone="signal"
          />

          <div className="rounded-xl border border-ink/[0.08] bg-white/60 px-3.5 py-3 text-[11.5px] leading-relaxed text-ink/60">
            {inverting
              ? l(
                  '反相施密特：输入升过 VT+ → 输出变低；输入降到 VT− 以下 → 输出变高。VT+ 必须大于 VT−，滑块会自动保持至少 0.20 V 的回差。',
                  'Inverting Schmitt: output goes LOW when Vin rises above VT+; output goes HIGH when Vin falls below VT−. VT+ must stay above VT− — the sliders keep at least 0.20 V of hysteresis.',
                  '反転シュミット：入力が VT+ を超えると出力は LOW、入力が VT− を下回ると出力は HIGH。VT+ は VT− より大きい必要があり、スライダーは最小 0.20 V の回差を自動で保ちます。',
                  '반전 슈미트: 입력이 VT+를 넘으면 출력 LOW, 입력이 VT− 아래로 내려가면 출력 HIGH. VT+는 VT−보다 커야 하며, 슬라이더는 최소 0.20 V의 히스테리시스를 자동 유지합니다.',
                )
              : l(
                  '同相施密特：输入升过 VT+ → 输出变高；输入降到 VT− 以下 → 输出变低。阈值仍保持 VT+ > VT−，迟滞特性不变，只是输出极性相反。',
                  'Non-inverting Schmitt: output goes HIGH when Vin rises above VT+; output goes LOW when Vin falls below VT−. VT+ still exceeds VT−; only the output polarity is flipped.',
                  '非反転シュミット：入力が VT+ を超えると出力は HIGH、入力が VT− を下回ると出力は LOW。VT+ > VT− の関係は変わらず、出力の極性だけが反対になります。',
                  '비반전 슈미트: 입력이 VT+를 넘으면 출력 HIGH, 입력이 VT− 아래로 내려가면 출력 LOW. VT+ > VT− 관계는 그대로이고 출력 극성만 반대입니다.',
                )}
          </div>
        </div>
      </div>

      {/* Row 2: hysteresis loop | status + comparison */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lab-panel p-4 sm:p-5 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="eyebrow">{l('迟滞传输特性', 'HYSTERESIS TRANSFER CURVE', 'ヒステリシス伝達特性', '히스테리시스 전달 특성')}</div>
            <span className="rounded-full border border-current/20 bg-current-soft px-2.5 py-1 font-mono text-[11px] font-bold text-current-dark">
              ΔVT = {hyst.toFixed(2)} V
            </span>
          </div>
          <div className="mt-1">
            <Plot
              height={286}
              xDomain={[-0.25, 5.25]}
              yDomain={[-0.25, 5.25]}
              xTicks={[0, 1, 2, 3, 4, 5]}
              yTicks={[0, 1, 2, 3, 4, 5]}
              xLabel="Vi (V)"
              yLabel="Vo (V)"
              series={transferSeries}
              markers={transferMarkers}
              vLines={transferLines}
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65">
              <svg width="22" height="8" viewBox="0 0 22 8" aria-hidden="true"><line x1="1" y1="4" x2="21" y2="4" stroke={SIGNAL} strokeWidth="2.8" strokeLinecap="round" /></svg>
              {l('输入上升（经 VT+ 翻转）', 'Vin rising (switches at VT+)', '入力上昇（VT+ で反転）', '입력 상승(VT+에서 전환)')}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65">
              <svg width="22" height="8" viewBox="0 0 22 8" aria-hidden="true"><line x1="1" y1="4" x2="21" y2="4" stroke={LOGIC} strokeWidth="2.8" strokeLinecap="round" /></svg>
              {l('输入下降（经 VT− 翻回）', 'Vin falling (switches at VT−)', '入力下降（VT− で反転）', '입력 하강(VT−에서 전환)')}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65">
              <svg width="22" height="8" viewBox="0 0 22 8" aria-hidden="true"><line x1="1" y1="4" x2="21" y2="4" stroke={MUTED} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="4 3" /></svg>
              {l('普通反相器（单阈值 2.5 V）', 'Plain inverter (single 2.5 V threshold)', '通常インバータ（単一 2.5 V しきい値）', '일반 인버터(단일 2.5 V 문턱)')}
            </span>
          </div>
          <p className="mt-2.5 text-[12px] leading-relaxed text-ink/60">
            {l(
              `闭合回线就是“记忆”：输入在 ${vtMinus.toFixed(2)}–${vtPlus.toFixed(2)} V 之间时，输出取决于上一次翻转的结果${inverting ? '（从低往高走时保持高，从高往低走时保持低）' : '（从低往高走时保持低，从高往低走时保持高）'}。回差 ΔVT 越大，抗噪能力越强，但阈值偏移与翻转延迟也越大。普通反相器只有一条竖线，输入在阈值附近抖动时输出就会跟着抖动。`,
              `The loop is the memory: for inputs between ${vtMinus.toFixed(2)} and ${vtPlus.toFixed(2)} V the output depends on which way it last switched${inverting ? ' (HIGH while moving up, LOW while moving down)' : ' (LOW while moving up, HIGH while moving down)'}. A wider ΔVT rejects more noise but adds threshold offset and delay. A plain inverter is just one vertical line, so output chatter follows any input noise near the threshold.`,
              `閉じたループが「記憶」そのものです。入力が ${vtMinus.toFixed(2)}–${vtPlus.toFixed(2)} V にある間、出力は直前の反転方向で決まります${inverting ? '（上昇中は HIGH を保持、下降中は LOW を保持）' : '（上昇中は LOW を保持、下降中は HIGH を保持）'}。ΔVT が広いほど耐ノイズ性は上がりますが、しきい値のずれと遅延も大きくなります。通常のインバータは 1 本の縦線しかなく、しきい値付近のノイズがそのまま出力のチャタリングになります。`,
              `닫힌 루프가 곧 ‘기억’입니다. 입력이 ${vtMinus.toFixed(2)}–${vtPlus.toFixed(2)} V 사이에 있으면 출력은 마지막 전환 방향에 따라 결정됩니다${inverting ? '(상승 중에는 HIGH 유지, 하강 중에는 LOW 유지)' : '(상승 중에는 LOW 유지, 하강 중에는 HIGH 유지)'}. ΔVT가 넓을수록 노이즈 내성은 좋아지지만 문턱 오프셋과 지연도 커집니다. 일반 인버터는 수직선 하나뿐이라 문턱 부근의 입력 노이즈가 그대로 출력 떨림으로 나타납니다.`,
            )}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          {/* status card */}
          <div className="lab-panel p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="eyebrow">{l('实时整形结果', 'SHAPING RESULT', '整形結果', '정형 결과')}</div>
              <StatusPill tone={pillTone}>
                {ok
                  ? l('正常整形', 'Shaping OK', '整形 OK', '정형 정상')
                  : l('需要调整参数', 'Needs tuning', 'パラメータ調整が必要', '파라미터 조정 필요')}
              </StatusPill>
            </div>
            <div className="mt-2 grid items-center gap-3 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="rounded-xl border border-ink/[0.07] bg-white/65 px-2 py-2">{signalChain}</div>
              <div>
                <div className="flex items-start gap-2">
                  {ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e7a43]" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b45309]" />
                  )}
                  <div>
                    <div className={`text-[13px] font-bold leading-snug ${ok ? 'text-[#1e5b33]' : 'text-[#8a5a0b]'}`}>{statusHeadline}</div>
                    <p className="mt-1 text-[12px] leading-relaxed text-ink/65">{statusDetail}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] font-semibold">
              <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-ink/65">
                {waveLabels[wave]} · A = {amp.toFixed(2)} V · {l('噪声', 'noise', 'ノイズ', '노이즈')} {noise.toFixed(2)} V
              </span>
              <span className="rounded-full border border-signal/20 bg-signal-soft px-2.5 py-1 text-signal-dark">VT+ = {vtPlus.toFixed(2)} V</span>
              <span className="rounded-full border border-logic/20 bg-logic-soft px-2.5 py-1 text-logic-dark">VT− = {vtMinus.toFixed(2)} V</span>
              <span className="rounded-full border border-current/20 bg-current-soft px-2.5 py-1 text-current-dark">ΔVT = {hyst.toFixed(2)} V</span>
            </div>
          </div>

          {/* comparison card */}
          <div className="lab-panel p-4 sm:p-5">
            <div className="eyebrow">{l('迟滞如何滤除噪声？', 'HOW HYSTERESIS REJECTS NOISE', 'ヒステリシスがノイズを除く仕組み', '히스테리시스가 노이즈를 걸러내는 원리')}</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#b23a1b]/20 bg-[#fde5df]/45 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-bold text-ink">{l('普通反相器：单阈值 2.5 V', 'Plain inverter: one threshold at 2.5 V', '通常インバータ：単一しきい値 2.5 V', '일반 인버터: 단일 문턱 2.5 V')}</span>
                  <span className="rounded-full bg-white/75 px-2 py-0.5 font-mono text-[10.5px] font-bold" style={{ color: RED }}>
                    {sim.plainEdges} {l('次翻转', 'edges', '回反転', '회 전환')}
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-ink/65">
                  {l(
                    '输入缓慢经过 2.5 V 时，叠加的噪声让输入在阈值两侧来回穿越，输出跟着在 0 和 1 之间反复跳变（毛刺）。后级计数器会误计数，CMOS 还会因短暂直通而多耗电。',
                    'As the input crawls through 2.5 V, noise pushes it back and forth across the threshold and the output chatters between 0 and 1. Downstream counters miscount, and the CMOS gate burns extra shoot-through current.',
                    '入力が 2.5 V をゆっくり通過するとき、重畳したノイズで入力がしきい値の両側を行き来し、出力は 0 と 1 の間で何度も跳ねます（チャタリング）。後段のカウンタは誤カウントし、CMOS は短時間の貫通電流で余分な電力を消費します。',
                    '입력이 2.5 V를 천천히 지날 때 노이즈 때문에 입력이 문턱 양쪽을 오가면 출력이 0과 1 사이에서 계속 튑니다(채터링). 후단 카운터는 잘못 세고, CMOS는 순간 관통 전류로 전력을 더 씁니다.',
                  )}
                </p>
              </div>
              <div className="rounded-xl border border-current/20 bg-current-soft/55 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-bold text-ink">{l('施密特触发器：双阈值 + 回差', 'Schmitt trigger: two thresholds + hysteresis', 'シュミットトリガ：2 つのしきい値＋回差', '슈미트 트리거: 두 문턱 + 히스테리시스')}</span>
                  <span className="rounded-full bg-white/75 px-2 py-0.5 font-mono text-[10.5px] font-bold text-current-dark">
                    {schmittEdges} {l('次翻转', 'edges', '回反転', '회 전환')}
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-ink/65">
                  {l(
                    `一旦输出在 VT+ 处翻转，再次翻回就必须等输入降到 VT−，中间的 ΔVT = ${hyst.toFixed(2)} V 成了“噪声保护区”。小噪声根本无法触发第二次翻转，所以输出是边沿陡峭、干净的单次方波；代价是阈值不对称和额外的传输延迟。`,
                    `Once the output flips at VT+, it cannot flip back until the input drops to VT−, so the ${hyst.toFixed(2)} V gap acts as a noise guard band. Small noise can never trigger a second transition, giving one clean, sharp-edged square wave — at the cost of threshold offset and extra propagation delay.`,
                    `出力が VT+ で反転した後、戻るには入力が VT− まで下がる必要があります。この ΔVT = ${hyst.toFixed(2)} V の幅が「ノイズ保護帯」となり、小さなノイズでは 2 度目の反転は起こりません。そのため出力はエッジの立ったきれいな方形波になります。代わりにしきい値の非対称性と伝搬遅延が増えます。`,
                    `출력이 VT+에서 한 번 전환되면 다시 되돌아오려면 입력이 VT−까지 내려가야 하므로, ΔVT = ${hyst.toFixed(2)} V의 간격이 ‘노이즈 보호대’ 역할을 합니다. 작은 노이즈로는 두 번째 전환이 일어나지 않아 출력이 날카롭고 깨끗한 단일 구형파가 됩니다. 대신 문턱 비대칭과 전파 지연이 늘어납니다.`,
                  )}
                </p>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-ink/[0.08] bg-white/60 px-3.5 py-2.5 text-[12px] leading-relaxed text-ink/65">
              <span className="font-semibold text-ink/80">{l('经验法则：', 'Rule of thumb: ', '経験則：', '경험 법칙: ')}</span>
              {l(
                '回差 ΔVT 应明显大于叠加在输入上的噪声峰峰值（通常取 2 倍以上），否则噪声仍可能跨过两个阈值造成误翻转；同时输入摆幅必须同时越过 VT+ 和 VT−，否则输出不会翻转。',
                'Make ΔVT clearly larger than the peak-to-peak noise on the input (typically 2× or more), otherwise noise can still cross both thresholds and cause false edges. And the input swing must clear both VT+ and VT−, or the output will not switch at all.',
                '回差 ΔVT は入力に重畳するノイズのピークツーピークより十分大きく（通常 2 倍以上）取ります。そうでないとノイズが 2 つのしきい値をまたいで誤反転を起こすことがあります。また入力振幅は VT+ と VT− の両方を越える必要があり、越えなければ出力は反転しません。',
                '히스테리시스 ΔVT는 입력에 더해지는 노이즈의 피크 투 피크보다 충분히 커야 합니다(보통 2배 이상). 그렇지 않으면 노이즈가 두 문턱을 모두 넘어 오작동할 수 있습니다. 또한 입력 스윙이 VT+와 VT−를 모두 넘어야 출력이 전환됩니다.',
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: applications & notes */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="lab-panel p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: SIGNAL }} />
            <h4 className="font-display text-[15px] font-bold text-ink">{l('脉冲整形：模拟 → 数字', 'Pulse shaping: analog → digital', 'パルス整形：アナログ → ディジタル', '펄스 정형: 아날로그 → 디지털')}</h4>
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-ink/65">
            {l(
              '正弦波、三角波、缓慢的 RC 充电斜坡或长线反射后的畸变边沿，只要摆幅足够大，经过施密特触发器都能变成边沿陡峭、电平标准的方波，供计数器、单片机和数字逻辑直接读取。74HC14 内部有 6 路独立的施密特反相器，是实验台上最常用的整形芯片。',
              'Sine waves, triangle waves, slow RC ramps or edges degraded by long cables all become sharp, standard-level square waves after a Schmitt trigger — ready for counters, MCUs and logic. The 74HC14 packs six independent Schmitt inverters and is the classic breadboard shaper.',
              '正弦波、三角波、RC 充電の緩やかなランプ、長いケーブルで劣化したエッジも、振幅が十分あればシュミットトリガを通すだけで立ち上がりの急な標準レベルの方形波になり、カウンタやマイコン、ディジタル論理で直接読めます。74HC14 は独立したシュミットインバータを 6 回路内蔵し、実験で最もよく使われる整形 IC です。',
              '정현파, 삼각파, 느린 RC 충전 램프, 긴 케이블로 무뎌진 에지도 진폭만 충분하면 슈미트 트리거를 거쳐 날카롭고 표준 레벨인 구형파가 되어 카운터·MCU·디지털 논리가 바로 읽을 수 있습니다. 74HC14는 독립 슈미트 인버터 6개를 내장한 대표적인 실험용 정형 IC입니다.',
            )}
          </p>
        </div>
        <div className="lab-panel p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: TEAL }} />
            <h4 className="font-display text-[15px] font-bold text-ink">{l('典型应用', 'Typical applications', '主な応用', '대표 응용')}</h4>
          </div>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-ink/65">
            <li>• {l('机械按键消抖：缓慢且抖动的按键电压经施密特反相后得到干净的电平跳变。', 'Push-button debouncing: slow, bouncy contact voltages become clean logic transitions.', 'メカニカルスイッチのチャタリング除去：緩く揺れる接点電圧をきれいな論理遷移に変えます。', '기계식 버튼 채터링 제거: 느리고 튀는 접점 전압을 깨끗한 논리 전이로 바꿉니다.')}</li>
            <li>• {l('慢边沿时钟缓冲、长线接收与复位输入整形，防止噪声引起多次触发。', 'Buffering slow clock edges, receiving long-cable signals and conditioning reset inputs against noise re-triggering.', '立上りの遅いクロックのバッファ、長い配線の受信、リセット入力の整形により、ノイズによる多重トリガを防ぎます。', '느린 클럭 에지 버퍼링, 긴 케이블 수신, 리셋 입력 정형으로 노이즈에 의한 재트리거를 방지합니다.')}</li>
            <li>• {l('配合 RC 构成弛张振荡器（如 74HC14 多谐振荡器）产生方波时钟。', 'Relaxation oscillators with an RC network (e.g. a 74HC14 astable) to generate a square-wave clock.', 'RC と組み合わせた弛張発振器（74HC14 無安定マルチバイブレータなど）で方形波クロックを生成します。', 'RC와 결합한 완화 발진기(74HC14 무안정 멀티바이브레이터 등)로 구형파 클럭을 만듭니다.')}</li>
          </ul>
        </div>
        <div className="lab-panel p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: LOGIC }} />
            <h4 className="font-display text-[15px] font-bold text-ink">{l('74HC14 小档案', '74HC14 quick facts', '74HC14 ミニ資料', '74HC14 간단 정보')}</h4>
          </div>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-ink/65">
            <li>• {l('6 路反相施密特触发器，CMOS 工艺，宽电源 2–6 V（常用 5 V）。', 'Six inverting Schmitt triggers, CMOS, 2–6 V supply (5 V typical).', '反転シュミットトリガ 6 回路、CMOS、電源 2–6 V（通常 5 V）。', '반전 슈미트 트리거 6개, CMOS, 전원 2–6 V(보통 5 V).')}</li>
            <li>• {l('5 V 供电时典型 VT+ ≈ 2.7–3.0 V、VT− ≈ 1.8–2.0 V，回差约 0.9–1.1 V，且随温度与电源略有漂移。', 'At 5 V, typical VT+ ≈ 2.7–3.0 V and VT− ≈ 1.8–2.0 V, giving about 0.9–1.1 V of hysteresis (it drifts slightly with temperature and supply).', '5 V 動作時の典型値は VT+ ≈ 2.7–3.0 V、VT− ≈ 1.8–2.0 V、回差は約 0.9–1.1 V で、温度や電源電圧でわずかに変動します。', '5 V에서 일반적인 VT+ ≈ 2.7–3.0 V, VT− ≈ 1.8–2.0 V로 히스테리시스는 약 0.9–1.1 V이며 온도와 전원에 따라 조금 변합니다.')}</li>
            <li>• {l('输入不能悬空；未用输入端应接固定电平。74HC14 是反相型，需要同相整形时可用两级串联。', 'Never leave inputs floating; tie unused inputs to a fixed level. The 74HC14 inverts — cascade two stages when you need a non-inverting shaper.', '入力は浮遊させず、未使用入力は固定レベルに接続します。74HC14 は反転型なので、非反転整形には 2 段を直列にします。', '입력은 부유시키지 말고 사용하지 않는 입력은 고정 레벨에 연결하세요. 74HC14는 반전형이므로 비반전 정형이 필요하면 2단을 직렬로 쓰면 됩니다.')}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SchmittLab;
