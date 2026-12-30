import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Power, PowerOff, Repeat, RotateCcw, Waves } from 'lucide-react';
import { Plot } from '../components/lab/Plot';
import { LabFrame, Readout, Slider, StatusPill } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn } from '../lib/utils';
import type { LabProps } from './types';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function sig(v: number, n = 3): string {
  if (!Number.isFinite(v)) return '—';
  if (v === 0) return '0';
  const abs = Math.abs(v);
  if (abs >= 1e5 || abs < 1e-3) return v.toExponential(n - 1);
  return String(Number(v.toPrecision(n)));
}

function timeParts(s: number): [string, string] {
  const a = Math.abs(s);
  if (a >= 1) return [sig(s, 3), 's'];
  if (a >= 1e-3) return [sig(s * 1e3, 3), 'ms'];
  if (a >= 1e-6) return [sig(s * 1e6, 3), 'µs'];
  return [sig(s * 1e9, 3), 'ns'];
}

function fmtTime(s: number): string {
  const [n, u] = timeParts(s);
  return `${n} ${u}`;
}

function splitI(i: number): [string, string] {
  const a = Math.abs(i);
  if (a >= 1) return [sig(i, 3), 'A'];
  if (a >= 1e-3) return [sig(i * 1e3, 3), 'mA'];
  if (a >= 1e-6) return [sig(i * 1e6, 3), 'µA'];
  if (a === 0) return ['0', 'mA'];
  return [sig(i * 1e9, 3), 'nA'];
}

function fmtI(i: number): string {
  const [n, u] = splitI(i);
  return `${n} ${u}`;
}

function splitEnergy(j: number): [string, string] {
  const a = Math.abs(j);
  if (a >= 1) return [sig(j, 3), 'J'];
  if (a >= 1e-3) return [sig(j * 1e3, 3), 'mJ'];
  if (a >= 1e-6) return [sig(j * 1e6, 3), 'µJ'];
  if (a === 0) return ['0', 'mJ'];
  return [sig(j * 1e9, 3), 'nJ'];
}

function splitOhm(r: number): [string, string] {
  if (r >= 1e6) return [sig(r / 1e6, 3), 'MΩ'];
  if (r >= 1e3) return [sig(r / 1e3, 3), 'kΩ'];
  return [sig(r, 3), 'Ω'];
}

function fmtOhm(r: number): string {
  const [n, u] = splitOhm(r);
  return `${n} ${u}`;
}

function niceCeil(v: number): number {
  if (!(v > 0) || !Number.isFinite(v)) return 1;
  const exp = Math.floor(Math.log10(v));
  const base = 10 ** exp;
  const f = v / base;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 8 ? 8 : 10;
  return nice * base;
}

function zigzagH(cx: number, y: number): string {
  const x0 = cx - 43;
  const pts: [number, number][] = [
    [0, 0],
    [8, 0],
    [13, -13],
    [23, 13],
    [33, -13],
    [43, 13],
    [53, -13],
    [63, 13],
    [73, -13],
    [78, 0],
    [86, 0],
  ];
  return pts.map(([dx, dy], i) => `${i === 0 ? 'M' : 'L'} ${x0 + dx} ${y + dy}`).join(' ');
}

/* ------------------------------------------------------------------ */
/* Simulation model                                                    */
/* ------------------------------------------------------------------ */

type Phase = 'apply' | 'release';

interface SimState {
  phase: Phase;
  /** Normalised time since the phase started, in units of τ. */
  u: number;
  /** Current (A) at the instant the current phase began. */
  iStart: number;
  running: boolean;
  auto: boolean;
  hold: number;
}

const WALL_PER_TAU = 1.4;
const U_MAX = 5;
const PULSE_HOLD = 1.1;
const TAU_63 = 0.6321205588;
const TAU_37 = 0.3678794412;

function calcI(s: Pick<SimState, 'phase' | 'u' | 'iStart'>, iInf: number): number {
  return s.phase === 'apply' ? iInf - (iInf - s.iStart) * Math.exp(-s.u) : s.iStart * Math.exp(-s.u);
}

function PanelTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
      <span className="h-px w-3 bg-ink/25" />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lab                                                                 */
/* ------------------------------------------------------------------ */

export default function InductorLab(_props: LabProps) {
  const L = useL();
  const uid = useId().replace(/:/g, '');

  /* --- circuit parameters --- */
  const [V, setV] = useState(12); // V
  const [R, setR] = useState(100); // Ω
  const [Lmh, setLmh] = useState(100); // mH
  const Lh = Lmh * 1e-3;
  const iInf = V / R;
  const tau = Lh / R;

  /* --- simulation --- */
  const [sim, setSim] = useState<SimState>({
    phase: 'apply',
    u: 0,
    iStart: 0,
    running: true,
    auto: false,
    hold: 0,
  });
  const paramsRef = useRef({ iInf });
  useEffect(() => {
    paramsRef.current = { iInf };
  }, [iInf]);

  useEffect(() => {
    if (!sim.running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setSim((prev) => {
        if (!prev.running) return prev;
        if (prev.hold > 0) {
          const hold = prev.hold - dt;
          return hold > 0 ? { ...prev, hold } : { ...prev, hold: 0 };
        }
        const nextU = prev.u + dt / WALL_PER_TAU;
        if (nextU < U_MAX) return { ...prev, u: nextU };
        if (prev.auto) {
          const iNow = calcI({ ...prev, u: U_MAX }, paramsRef.current.iInf);
          const nextPhase: Phase = prev.phase === 'apply' ? 'release' : 'apply';
          return { ...prev, phase: nextPhase, u: 0, iStart: iNow, hold: PULSE_HOLD };
        }
        return { ...prev, u: U_MAX, running: false };
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sim.running]);

  /* --- live quantities --- */
  const iL = calcI(sim, iInf);
  const vL = sim.phase === 'apply' ? V - iL * R : -iL * R;
  const energy = 0.5 * Lh * iL * iL;
  const eInf = 0.5 * Lh * iInf * iInf;
  const eRatio = eInf > 0 ? energy / eInf : 0;
  const elapsed = sim.u * tau;

  const [iv, iu] = splitI(iL);
  const [tv, tu] = timeParts(tau);
  const [ev, eu] = splitEnergy(energy);
  const vLText = Math.abs(vL) < 0.0005 ? '0' : `${vL > 0 ? '+' : '−'}${sig(Math.abs(vL), 3)}`;

  /* --- actions --- */
  const actApply = () =>
    setSim((prev) => ({
      phase: 'apply',
      u: 0,
      iStart: calcI(prev, iInf),
      running: true,
      auto: false,
      hold: 0,
    }));

  const actRelease = () =>
    setSim((prev) => ({
      phase: 'release',
      u: 0,
      iStart: calcI(prev, iInf),
      running: true,
      auto: false,
      hold: 0,
    }));

  const togglePulse = () =>
    setSim((prev) => {
      if (prev.auto) return { ...prev, auto: false };
      if (!prev.running && prev.u >= U_MAX) {
        const iNow = calcI(prev, iInf);
        const nextPhase: Phase = prev.phase === 'apply' ? 'release' : 'apply';
        return { ...prev, auto: true, running: true, phase: nextPhase, u: 0, iStart: iNow, hold: 0 };
      }
      return { ...prev, auto: true, running: true, hold: 0 };
    });

  const resetAll = () => {
    setV(12);
    setR(100);
    setLmh(100);
    setSim({ phase: 'apply', u: 0, iStart: 0, running: true, auto: false, hold: 0 });
  };

  const activeApply = sim.phase === 'apply' && sim.running && !sim.auto;
  const activeRelease = sim.phase === 'release' && sim.running && !sim.auto;

  /* --- schematic animation --- */
  const applying = sim.phase === 'apply';
  const iRef = Math.max(iInf, sim.iStart);
  const basis = iRef > 0 ? clamp(iL / iRef, 0, 1) : 0;
  const dotOpacity = iL < 1e-9 || basis < 0.004 ? 0 : clamp(0.14 + 0.86 * basis, 0, 1);
  const flowDur = clamp(0.42 / Math.sqrt(basis + 0.06), 0.2, 2.4);
  const flowPath = applying
    ? 'M 88 64 H 378 Q 392 64 392 78 V 214 Q 392 228 378 228 H 88 Q 74 228 74 214 V 78 Q 74 64 88 64 Z'
    : 'M 40 64 H 378 Q 392 64 392 78 V 214 Q 392 228 378 228 H 40 Q 26 228 26 214 V 78 Q 26 64 40 64 Z';

  /* --- plot --- */
  const topI = Math.max(iInf, sim.iStart, iL, 0);
  const iIsMa = topI < 1;
  const iScale = iIsMa ? 1000 : 1;
  const iAxisUnit = iIsMa ? 'mA' : 'A';
  const yMax = niceCeil(topI * iScale);
  const curve: [number, number][] = Array.from({ length: 81 }, (_, k) => {
    const u = (k / 80) * U_MAX;
    return [u, calcI({ ...sim, u }, iInf) * iScale];
  });
  const refI = applying ? sim.iStart + TAU_63 * (iInf - sim.iStart) : sim.iStart * TAU_37;

  const statusTone = sim.auto ? 'info' : sim.running ? (applying ? 'warn' : 'info') : 'neutral';
  const statusText = sim.auto
    ? L('自动脉冲循环', 'Auto pulse loop', '自動パルス循環', '자동 펄스 반복')
    : sim.running
      ? applying
        ? L('电源接通', 'Source applied', '電源投入中', '전원 인가 중')
        : L('断电续流', 'Freewheeling', '遮断・還流中', '전원 차단·환류 중')
      : L('稳态', 'Steady state', '定常状態', '정상 상태');

  /* --- AC reactance mini tool --- */
  const [fKHz, setFKHz] = useState(1);
  const fHz = fKHz * 1000;
  const omega = 2 * Math.PI * fHz;
  const xL = omega * Lh;
  const [xlv, xlu] = splitOhm(xL);
  const omegaParts: [string, string] = omega >= 1000 ? [sig(omega / 1000, 3), 'krad/s'] : [sig(omega, 3), 'rad/s'];
  const freqPresets = [
    { hz: 50, label: '50 Hz' },
    { hz: 500, label: '500 Hz' },
    { hz: 1000, label: '1 kHz' },
    { hz: 10000, label: '10 kHz' },
  ];

  const stepBtn = (active: boolean, tone: 'signal' | 'teal' | 'ink') =>
    cn(
      'inline-flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-xs font-semibold transition active:scale-[0.98]',
      active
        ? tone === 'signal'
          ? 'border-transparent bg-signal text-white shadow-[0_6px_16px_-8px_rgba(238,91,43,0.85)]'
          : tone === 'teal'
            ? 'border-transparent bg-current text-white shadow-[0_6px_16px_-8px_rgba(11,125,121,0.85)]'
            : 'border-transparent bg-ink text-paper-50 shadow-md'
        : 'border-ink/12 bg-white text-ink/70 hover:border-ink/30 hover:text-ink',
    );

  return (
    <div className="space-y-5">
      {/* ============================================================ */}
      {/* RL step response                                             */}
      {/* ============================================================ */}
      <LabFrame className="bg-[#fbfaf6]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-current/10 text-current-dark">
              <Waves size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
                {L('电感 RL 阶跃响应', 'RL Step Response', 'RL ステップ応答ラボ', 'RL 스텝 응답 실험')}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-ink/55">
                {L(
                  '接通与断开电源，观察电感如何「阻碍电流突变」，并读出感应电动势与磁场储能。',
                  'Switch the source on and off to see how an inductor opposes sudden current changes — and read its back-EMF and stored magnetic energy.',
                  '電源の投入・遮断で、コイルが電流の急変を妨げる様子、誘導起電力、磁気エネルギーを観察します。',
                  '전원을 넣고 끊으며 인덕터가 전류의 급격한 변화를 막는 모습과 유도 기전력, 저장 에너지를 확인하세요.',
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink/70 transition hover:border-ink/35 hover:text-ink"
          >
            <RotateCcw size={13} />
            {L('重置', 'Reset', 'リセット', '초기화')}
          </button>
        </div>

        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12">
          {/* ---------------- Left: schematic + curve ---------------- */}
          <div className="space-y-4 lg:col-span-7">
            {/* Schematic */}
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fffdf8]">
              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 pt-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                  </span>
                  {L('实时电路', 'Live circuit', 'ライブ回路', '실시간 회로')}
                </span>
                <StatusPill tone={statusTone}>{statusText}</StatusPill>
              </div>

              <div className="dot-grid relative mt-2 bg-[#fffdf8]">
                <svg
                  viewBox="0 0 460 280"
                  className="relative block h-auto w-full"
                  role="img"
                  aria-label={L('RL 阶跃响应电路图', 'RL step response circuit', 'RL ステップ応答回路図', 'RL 스텝 응답 회로도')}
                >
                  <defs>
                    <filter id={`${uid}-blur`} x="-80%" y="-50%" width="260%" height="200%">
                      <feGaussianBlur stdDeviation="10" />
                    </filter>
                    <style>{`@keyframes ind-flow { to { stroke-dashoffset: -60; } }
                      @keyframes ind-pulse { 0%, 100% { opacity: 0.55; } 50% { opacity: 1; } }`}</style>
                  </defs>

                  {/* main loop wires (source branch drawn separately) */}
                  <path
                    d="M 74 64 H 378 Q 392 64 392 78 V 112 M 392 176 V 214 Q 392 228 378 228 H 74"
                    fill="none"
                    stroke="#233746"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* freewheel bypass when the source is removed */}
                  {!applying && (
                    <path
                      d="M 74 64 H 40 Q 26 64 26 78 V 214 Q 26 228 40 228 H 74"
                      fill="none"
                      stroke="#0b7d79"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}

                  {/* animated current dots */}
                  {dotOpacity > 0 && (
                    <path
                      d={flowPath}
                      fill="none"
                      stroke="#0b7d79"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeDasharray="0.1 29.9"
                      opacity={dotOpacity}
                      style={{ animation: `ind-flow ${flowDur}s linear infinite` }}
                    />
                  )}

                  {/* masks */}
                  <rect x="48" y="120" width="56" height="34" rx="8" fill="#fffdf8" />
                  <rect x="162" y="42" width="104" height="48" rx="10" fill="#fffdf8" />
                  <rect x="380" y="106" width="32" height="76" rx="8" fill="#fffdf8" />

                  {/* magnetic field halo + arcs */}
                  {eRatio > 0.005 && (
                    <ellipse
                      cx="398"
                      cy="144"
                      rx="22"
                      ry="42"
                      fill="#e8a520"
                      filter={`url(#${uid}-blur)`}
                      opacity={clamp(eRatio, 0, 1.2) * 0.5}
                      style={eRatio > 0.97 ? { animation: 'ind-pulse 1.8s ease-in-out infinite' } : undefined}
                    />
                  )}
                  <path
                    d="M 408 120 Q 419 144 408 168"
                    fill="none"
                    stroke="#e8a520"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity={clamp(eRatio, 0, 1) * 0.9}
                  />
                  <path
                    d="M 417 112 Q 431 144 417 176"
                    fill="none"
                    stroke="#e8a520"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity={clamp(eRatio, 0, 1) * 0.75}
                  />

                  {/* resistor */}
                  <path d={zigzagH(214, 64)} fill="none" stroke="#233746" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="214" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    R = {R} Ω
                  </text>

                  {/* inductor coil */}
                  <path
                    d="M 392 112 a 8 8 0 0 1 0 16 a 8 8 0 0 1 0 16 a 8 8 0 0 1 0 16 a 8 8 0 0 1 0 16"
                    fill="none"
                    stroke="#233746"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <text x="368" y="136" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    L = {Lmh} mH
                  </text>
                  <text
                    x="368"
                    y="156"
                    textAnchor="end"
                    fontSize="11.5"
                    fontWeight="700"
                    fill={vL >= 0 ? '#a56f0b' : '#c84016'}
                    fontFamily="'JetBrains Mono Variable', monospace"
                  >
                    vL = {vLText} V
                  </text>

                  {/* source branch (dimmed and dashed while freewheeling) */}
                  <g opacity={applying ? 1 : 0.26}>
                    <path
                      d="M 74 64 V 130 M 74 146 V 228"
                      fill="none"
                      stroke="#233746"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeDasharray={applying ? undefined : '4 5'}
                    />
                    <line x1="52" y1="130" x2="96" y2="130" stroke="#0c1a26" strokeWidth="3.2" strokeLinecap="round" />
                    <line x1="62" y1="146" x2="86" y2="146" stroke="#0c1a26" strokeWidth="5.5" strokeLinecap="round" />
                    <text x="44" y="127" textAnchor="end" fontSize="13" fontWeight="700" fill="#a56f0b">
                      +
                    </text>
                    <text x="45" y="152" textAnchor="end" fontSize="14" fontWeight="700" fill="#4f6272">
                      −
                    </text>
                    <text x="94" y="122" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                      V = <tspan fill="#a56f0b">{sig(V, 3)} V</tspan>
                    </text>
                  </g>

                  {/* freewheel label */}
                  {!applying && (
                    <text
                      transform="translate(14 146) rotate(-90)"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill="#075b58"
                    >
                      {L('续流回路', 'Freewheel path', '還流ループ', '환류 회로')}
                    </text>
                  )}

                  {/* current arrow + label on bottom wire */}
                  <g opacity={dotOpacity > 0 ? 1 : 0.25}>
                    <polygon points="230,220 215,228 230,236" fill="#0b7d79" />
                    <text x="250" y="219" fontSize="11.5" fontWeight="700" fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
                      iL = {fmtI(iL)}
                    </text>
                  </g>

                  {/* corner nodes */}
                  <circle cx="74" cy="64" r="3.2" fill="#233746" />
                  <circle cx="392" cy="64" r="3.2" fill="#233746" />
                  <circle cx="392" cy="228" r="3.2" fill="#233746" />
                  <circle cx="74" cy="228" r="3.2" fill="#233746" />
                </svg>
              </div>
            </div>

            {/* Curve */}
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                <div>
                  <div className="text-xs font-semibold text-ink/70">
                    {applying
                      ? L('RL 通电曲线 iL(t)', 'Switch-on curve iL(t)', '投入曲線 iL(t)', '투입 곡선 iL(t)')
                      : L('RL 断电续流曲线 iL(t)', 'Freewheel decay iL(t)', '遮断・還流曲線 iL(t)', '차단·환류 곡선 iL(t)')}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-ink/45">
                    {applying ? 'iL(t) = (V/R)(1 − e^(−t/τ))' : 'iL(t) = I₀ · e^(−t/τ)'}
                  </div>
                </div>
                <div className="rounded-full border border-ink/10 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-ink/70">
                  t = {fmtTime(elapsed)} <span className="text-ink/35">·</span> {sig(sim.u, 3)} τ
                </div>
              </div>

              <Plot
                width={520}
                height={252}
                xDomain={[0, U_MAX]}
                yDomain={[0, yMax]}
                xTicks={[0, 1, 2, 3, 4, 5]}
                series={[{ points: curve, color: '#0b7d79', width: 2.8, fill: 'rgba(11,125,121,0.07)' }]}
                hLines={applying && iInf > 0 ? [{ value: iInf * iScale, color: '#e8a520' }] : []}
                vLines={[{ value: 1, color: '#e8a520', label: '1τ' }]}
                markers={[
                  { x: 1, y: refI * iScale, color: '#e8a520', r: 4, ring: true },
                  { x: sim.u, y: iL * iScale, color: '#0b7d79', r: 5, ring: true },
                ]}
                xLabel={L('时间 t（× τ）', 'Time t (× τ)', '時間 t（× τ）', '시간 t (× τ)')}
                yLabel={L(`电流 iL (${iAxisUnit})`, `Current iL (${iAxisUnit})`, `電流 iL (${iAxisUnit})`, `전류 iL (${iAxisUnit})`)}
              />

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-current" />
                  {L('当前工作点', 'Operating point', '現在の動作点', '현재 동작점')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full border-2 border-volt bg-white" />
                  {applying
                    ? L('1τ 时完成稳态值的 63.2%', '63.2% of the final current reached at 1τ', '1τ で最終値の 63.2% に到達', '1τ에서 최종값의 63.2% 도달')
                    : L('1τ 时电流剩 36.8%（已释放 63.2%）', '36.8% of current left at 1τ (63.2% released)', '1τ で電流は 36.8%（63.2% を放出）', '1τ에서 전류 36.8% 남음(63.2% 방출)')}
                </span>
                {applying && iInf > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded bg-volt" />
                    {L('稳态电流 I∞ = V/R', 'Steady current I∞ = V/R', '定常電流 I∞ = V/R', '정상 전류 I∞ = V/R')}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-[10px] leading-relaxed text-ink/40">
                {L(
                  `演示节拍：1τ ≈ ${WALL_PER_TAU} s（真实时间常数 τ = ${fmtTime(tau)}）`,
                  `Demo pacing: 1τ ≈ ${WALL_PER_TAU} s (real time constant τ = ${fmtTime(tau)})`,
                  `デモのテンポ：1τ ≈ ${WALL_PER_TAU} 秒（実際の時定数 τ = ${fmtTime(tau)}）`,
                  `데모 진행: 1τ ≈ ${WALL_PER_TAU}초 (실제 시정수 τ = ${fmtTime(tau)})`,
                )}
              </p>
            </div>
          </div>

          {/* ---------------- Right: controls + readouts ---------------- */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
              <PanelTitle>{L('调节参数', 'Parameters', 'パラメータ', '파라미터')}</PanelTitle>
              <div className="space-y-4">
                <Slider
                  label={L('电源电压 V', 'Source voltage V', '電源電圧 V', '전원 전압 V')}
                  value={V}
                  min={0}
                  max={24}
                  step={0.5}
                  unit="V"
                  digits={1}
                  color="volt"
                  onChange={setV}
                />
                <Slider
                  label={L('电阻 R', 'Resistance R', '抵抗 R', '저항 R')}
                  value={R}
                  min={10}
                  max={1000}
                  step={10}
                  unit="Ω"
                  digits={0}
                  color="signal"
                  onChange={setR}
                />
                <Slider
                  label={L('电感 L', 'Inductance L', 'インダクタンス L', '인덕턴스 L')}
                  value={Lmh}
                  min={1}
                  max={500}
                  step={1}
                  unit="mH"
                  digits={0}
                  color="teal"
                  onChange={setLmh}
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <button type="button" onClick={actApply} className={stepBtn(activeApply, 'signal')} aria-pressed={activeApply}>
                  <Power size={16} />
                  {L('通电', 'Apply', '電源投入', '전원 인가')}
                </button>
                <button type="button" onClick={actRelease} className={stepBtn(activeRelease, 'teal')} aria-pressed={activeRelease}>
                  <PowerOff size={16} />
                  {L('断电续流', 'Freewheel', '遮断・還流', '차단·환류')}
                </button>
                <button type="button" onClick={togglePulse} className={stepBtn(sim.auto, 'ink')} aria-pressed={sim.auto}>
                  <Repeat size={16} className={sim.auto ? 'animate-pulse' : undefined} />
                  {L('自动脉冲', 'Auto pulse', '自動パルス', '자동 펄스')}
                </button>
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-ink/50">
                {L(
                  '断电时电源被旁路，电感电流经续流回路继续流动，不会瞬间断流。',
                  'When the source is removed it is bypassed, so the inductor current keeps flowing through the closed freewheel loop instead of stopping instantly.',
                  '遮断時は電源をバイパスし、コイル電流は還流ループを流れ続けます（瞬時にゼロにはなりません）。',
                  '전원을 끊으면 전원이 우회되어 인덕터 전류가 환류 회로를 통해 계속 흐릅니다(순간적으로 0이 되지 않음).',
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Readout
                label={L('电流 iL', 'Inductor current iL', 'コイル電流 iL', '인덕터 전류 iL')}
                value={iv}
                unit={iu}
                tone="teal"
                hint={`${L('稳态', 'Steady', '定常', '정상')} I∞ = ${fmtI(iInf)}`}
              />
              <Readout
                label={L('感应电动势 vL', 'Back-EMF vL', '誘導起電力 vL', '유도 기전력 vL')}
                value={vLText}
                unit="V"
                tone={vL >= 0 ? 'volt' : 'signal'}
                hint="vL = L · di/dt"
              />
              <Readout
                label={L('时间常数 τ', 'Time constant τ', '時定数 τ', '시정수 τ')}
                value={tv}
                unit={tu}
                tone="ink"
                hint="τ = L / R"
              />
              <Readout
                label={L('储能 E', 'Stored energy E', '磁気エネルギー E', '저장 에너지 E')}
                value={ev}
                unit={eu}
                tone="volt"
                hint="E = ½ L iL²"
              />
            </div>

            {/* Energy bar */}
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-ink/70">
                  {L('磁场储能 E / E∞', 'Magnetic energy E / E∞', '磁気エネルギー E / E∞', '자기 에너지 E / E∞')}
                </span>
                <span className="font-mono text-xs font-bold text-ink">{Math.round(eRatio * 100)}%</span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full transition-[width] duration-150"
                  style={{
                    width: `${clamp(eRatio, 0, 1) * 100}%`,
                    background: 'linear-gradient(90deg,#0b7d79,#e8a520)',
                  }}
                />
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-ink/55">
                {L(
                  '磁场储能与电流的平方成正比：E = ½ L iL²。断电后，这些能量通过续流回路在电阻上转化为热。',
                  'Stored magnetic energy grows with the square of current: E = ½ L iL². After the source is removed, it is dissipated as heat in the resistor through the freewheel loop.',
                  '磁気エネルギーは電流の2乗に比例します（E = ½ L iL²）。遮断後は還流ループを通り、抵抗で熱として放出されます。',
                  '자기 에너지는 전류의 제곱에 비례합니다(E = ½ L iL²). 전원을 끊으면 환류 회로를 통해 저항에서 열로 방출됩니다.',
                )}
              </p>
            </div>
          </div>
        </div>
      </LabFrame>

      {/* ============================================================ */}
      {/* AC reactance mini tool                                       */}
      {/* ============================================================ */}
      <LabFrame className="bg-[#fbfaf6]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-logic/10 text-logic-dark">
              <Waves size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
                {L('交流感抗 XL = 2πfL', 'AC Reactance XL = 2πfL', '交流リアクタンス XL = 2πfL', '교류 리액턴스 XL = 2πfL')}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-ink/55">
                {L(
                  '同一只电感，在 50 Hz 市电与 10 kHz 高频下表现完全不同。',
                  'The same inductor behaves very differently at 50 Hz mains and at 10 kHz.',
                  '同じコイルでも、50 Hz の商用電源と 10 kHz の高周波では全く違う振る舞いをします。',
                  '같은 인덕터도 50Hz 전원과 10kHz 고주파에서 전혀 다르게 동작합니다.',
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
              <Slider
                label={L('频率 f', 'Frequency f', '周波数 f', '주파수 f')}
                value={fKHz}
                min={0.05}
                max={10}
                step={0.05}
                unit="kHz"
                digits={2}
                color="logic"
                onChange={setFKHz}
              />
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                  {L('常用频率', 'Quick picks', 'よく使う周波数', '자주 쓰는 주파수')}
                </span>
                {freqPresets.map((p) => {
                  const active = Math.abs(fKHz * 1000 - p.hz) < 0.01;
                  return (
                    <button
                      key={p.hz}
                      type="button"
                      onClick={() => setFKHz(p.hz / 1000)}
                      className={cn(
                        'rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold transition',
                        active
                          ? 'border-logic bg-logic text-white'
                          : 'border-ink/12 bg-white text-ink/60 hover:border-ink/30 hover:text-ink',
                      )}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 rounded-xl border border-ink/10 bg-[#fbfaf6] px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-ink/70">
                XL = 2π × {Math.round(fHz).toLocaleString()} Hz × {sig(Lh, 3)} H ={' '}
                <span className="font-bold text-ink">{fmtOhm(xL)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-6">
            <div className="grid grid-cols-2 gap-2.5">
              <Readout
                label={L('感抗 XL', 'Inductive reactance XL', '誘導リアクタンス XL', '유도 리액턴스 XL')}
                value={xlv}
                unit={xlu}
                tone="logic"
                hint="XL = 2πfL"
              />
              <Readout
                label={L('角频率 ω', 'Angular frequency ω', '角周波数 ω', '각주파수 ω')}
                value={omegaParts[0]}
                unit={omegaParts[1]}
                tone="ink"
                hint="ω = 2πf"
              />
            </div>
            <p className="text-xs leading-relaxed text-ink/55">
              {L(
                '频率越高、电感越大，感抗越大；直流（f = 0）时 XL = 0，电感对直流相当于短路，但电流仍不能突变。XL 只适用于正弦稳态交流。',
                'Higher frequency or larger inductance means larger reactance. At DC (f = 0) XL = 0, so an inductor acts like a short circuit — yet its current still cannot jump instantly. XL applies to sinusoidal steady state.',
                '周波数が高いほど、またインダクタンスが大きいほど誘導リアクタンスは大きくなります。直流（f = 0）では XL = 0 で短絡と等価ですが、電流は急変できません。XL は正弦波定常状態で成り立ちます。',
                '주파수가 높을수록, 인덕턴스가 클수록 리액턴스가 커집니다. 직류(f = 0)에서 XL = 0으로 단락과 같지만 전류는 급격히 변할 수 없습니다. XL은 정현파 정상 상태에 적용됩니다.',
              )}
            </p>
          </div>
        </div>
      </LabFrame>
    </div>
  );
}
