import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { BatteryCharging, BatteryLow, Layers, Repeat, RotateCcw } from 'lucide-react';
import { Plot } from '../components/lab/Plot';
import { LabFrame, Readout, Segmented, Slider, StatusPill } from '../components/lab/ui';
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

type Phase = 'charge' | 'discharge';

interface SimState {
  phase: Phase;
  /** Normalised time since the phase started, in units of τ. */
  u: number;
  /** Voltage at the instant the current phase began. */
  vStart: number;
  running: boolean;
  auto: boolean;
  /** Remaining wall-clock pause (s) before the next phase starts. */
  hold: number;
}

const WALL_PER_TAU = 1.4; // seconds of wall time per τ
const U_MAX = 5; // 5τ ≈ 99.3 % settled
const PULSE_HOLD = 1.1; // wall-clock pause between auto-pulse half-cycles
const TAU_63 = 0.6321205588;
const TAU_37 = 0.3678794412;

function calcV(s: Pick<SimState, 'phase' | 'u' | 'vStart'>, v0: number): number {
  return s.phase === 'charge' ? v0 - (v0 - s.vStart) * Math.exp(-s.u) : s.vStart * Math.exp(-s.u);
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

export default function CapacitorLab(_props: LabProps) {
  const L = useL();
  const uid = useId().replace(/:/g, '');

  /* --- circuit parameters --- */
  const [V0, setV0] = useState(6); // V
  const [Rk, setRk] = useState(10); // kΩ
  const [C, setC] = useState(100); // µF
  const R = Rk * 1000;
  const Cfarad = C * 1e-6;
  const tau = R * Cfarad;

  /* --- simulation --- */
  const [sim, setSim] = useState<SimState>({
    phase: 'charge',
    u: 0,
    vStart: 0,
    running: true,
    auto: false,
    hold: 0,
  });
  const v0Ref = useRef(V0);
  useEffect(() => {
    v0Ref.current = V0;
  }, [V0]);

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
          const vNow = calcV({ ...prev, u: U_MAX }, v0Ref.current);
          const nextPhase: Phase = prev.phase === 'charge' ? 'discharge' : 'charge';
          return { ...prev, phase: nextPhase, u: 0, vStart: vNow, hold: PULSE_HOLD };
        }
        return { ...prev, u: U_MAX, running: false };
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sim.running]);

  /* --- live electrical quantities --- */
  const vC = calcV(sim, V0);
  const current = sim.phase === 'charge' ? (V0 - vC) / R : -vC / R;
  const energy = 0.5 * Cfarad * vC * vC;
  const eMax = 0.5 * Cfarad * V0 * V0;
  const eRatio = eMax > 0 ? energy / eMax : 0;
  const elapsed = sim.u * tau;
  const pct = clamp(vC / V0, 0, 1);

  const [iv, iu] = splitI(current);
  const [tv, tu] = timeParts(tau);
  const [ev, eu] = splitEnergy(energy);

  /* --- actions --- */
  const actCharge = () =>
    setSim((prev) => ({
      phase: 'charge',
      u: 0,
      vStart: calcV(prev, V0),
      running: true,
      auto: false,
      hold: 0,
    }));

  const actDischarge = () =>
    setSim((prev) => ({
      phase: 'discharge',
      u: 0,
      vStart: calcV(prev, V0),
      running: true,
      auto: false,
      hold: 0,
    }));

  const togglePulse = () =>
    setSim((prev) => {
      if (prev.auto) return { ...prev, auto: false };
      if (!prev.running && prev.u >= U_MAX) {
        const vNow = calcV(prev, V0);
        const nextPhase: Phase = prev.phase === 'charge' ? 'discharge' : 'charge';
        return { ...prev, auto: true, running: true, phase: nextPhase, u: 0, vStart: vNow, hold: 0 };
      }
      return { ...prev, auto: true, running: true, hold: 0 };
    });

  const resetAll = () => {
    setV0(6);
    setRk(10);
    setC(100);
    setSim({ phase: 'charge', u: 0, vStart: 0, running: true, auto: false, hold: 0 });
  };

  const activeCharge = sim.phase === 'charge' && sim.running && !sim.auto;
  const activeDischarge = sim.phase === 'discharge' && sim.running && !sim.auto;

  /* --- schematic animation --- */
  const strength = V0 > 0 ? Math.abs(current) / (V0 / R) : 0;
  const dotOpacity = Math.abs(current) < 1e-10 || strength < 0.004 ? 0 : clamp(0.14 + 0.86 * strength, 0, 1);
  const flowDur = clamp(0.42 / Math.sqrt(clamp(strength, 0, 1) + 0.06), 0.2, 2.4);
  const discharging = current < 0;

  /* --- plot --- */
  const curve: [number, number][] = Array.from({ length: 81 }, (_, k) => {
    const u = (k / 80) * U_MAX;
    return [u, calcV({ ...sim, u }, V0)];
  });
  const refY = sim.phase === 'charge' ? sim.vStart + TAU_63 * (V0 - sim.vStart) : sim.vStart * TAU_37;
  const charging = sim.phase === 'charge';
  const curveColor = '#ee5b2b';
  const refColor = '#e8a520';

  /* --- status pill --- */
  const statusTone = sim.auto ? 'info' : sim.running ? (charging ? 'warn' : 'info') : 'neutral';
  const statusText = sim.auto
    ? L('自动脉冲循环', 'Auto pulse loop', '自動パルス循環', '자동 펄스 반복')
    : sim.running
      ? charging
        ? L('正在充电', 'Charging', '充電中', '충전 중')
        : L('正在放电', 'Discharging', '放電中', '방전 중')
      : L('已稳定', 'Steady state', '定常状態', '정상 상태');

  /* --- series / parallel calculator --- */
  const [C1, setC1] = useState(100);
  const [C2, setC2] = useState(220);
  const [combo, setCombo] = useState<'series' | 'parallel'>('series');
  const cSeries = (C1 * C2) / (C1 + C2);
  const cParallel = C1 + C2;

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
      {/* RC charge / discharge                                        */}
      {/* ============================================================ */}
      <LabFrame className="bg-[#fbfaf6]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal-dark">
              <BatteryCharging size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
                {L('RC 充放电实验', 'RC Charge & Discharge', 'RC 充放電ラボ', 'RC 충·방전 실험')}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-ink/55">
                {L(
                  '调整 V₀、R、C，观察电容电压按指数规律上升与下降，理解时间常数 τ = RC。',
                  'Tune V₀, R, and C to watch the capacitor voltage rise and fall exponentially — and build intuition for τ = RC.',
                  'V₀・R・C を変えながら、コンデンサ電圧の指数的な立ち上がり・立ち下がりと時定数 τ = RC を確かめます。',
                  'V₀, R, C를 조절하며 커패시터 전압의 지수적 상승·하강과 시정수 τ = RC를 확인하세요.',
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
                  aria-label={L('RC 充放电电路图', 'RC charge/discharge circuit', 'RC 充放電回路図', 'RC 충·방전 회로도')}
                >
                  <defs>
                    <filter id={`${uid}-blur`} x="-60%" y="-80%" width="220%" height="260%">
                      <feGaussianBlur stdDeviation="10" />
                    </filter>
                    <linearGradient id={`${uid}-field`} x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#f6c453" />
                      <stop offset="100%" stopColor="#ee5b2b" />
                    </linearGradient>
                    <linearGradient id={`${uid}-gauge`} x1="0" y1="1" x2="0" y2="0">
                      <stop offset="0%" stopColor="#e8a520" />
                      <stop offset="100%" stopColor="#ee5b2b" />
                    </linearGradient>
                    <style>{`@keyframes cap-flow { to { stroke-dashoffset: -60; } }
                      @keyframes cap-pulse { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }`}</style>
                  </defs>

                  {/* base wires */}
                  <path
                    d="M 78 130 V 78 Q 78 64 92 64 H 374 Q 388 64 388 78 V 126 M 388 150 V 214 Q 388 228 374 228 H 92 Q 78 228 78 214 V 146"
                    fill="none"
                    stroke="#233746"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* animated current dots */}
                  {dotOpacity > 0 && (
                    <path
                      d="M 92 64 H 374 Q 388 64 388 78 V 214 Q 388 228 374 228 H 92 Q 78 228 78 214 V 78 Q 78 64 92 64 Z"
                      fill="none"
                      stroke="#0b7d79"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeDasharray="0.1 29.9"
                      opacity={dotOpacity}
                      style={{
                        animation: `cap-flow ${flowDur}s linear infinite`,
                        animationDirection: discharging ? 'reverse' : 'normal',
                      }}
                    />
                  )}

                  {/* masks */}
                  <rect x="50" y="120" width="56" height="34" rx="8" fill="#fffdf8" />
                  <rect x="178" y="42" width="104" height="48" rx="10" fill="#fffdf8" />
                  <rect x="348" y="116" width="84" height="40" rx="8" fill="#fffdf8" />

                  {/* capacitor glow */}
                  {pct > 0.01 && (
                    <ellipse
                      cx="388"
                      cy="138"
                      rx="42"
                      ry="22"
                      fill="#ee5b2b"
                      filter={`url(#${uid}-blur)`}
                      opacity={pct * 0.5}
                      style={pct >= 0.99 ? { animation: 'cap-pulse 1.6s ease-in-out infinite' } : undefined}
                    />
                  )}

                  {/* source */}
                  <line x1="56" y1="130" x2="100" y2="130" stroke="#0c1a26" strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="66" y1="146" x2="90" y2="146" stroke="#0c1a26" strokeWidth="5.5" strokeLinecap="round" />
                  <text x="48" y="127" textAnchor="end" fontSize="13" fontWeight="700" fill="#a56f0b">
                    +
                  </text>
                  <text x="49" y="152" textAnchor="end" fontSize="14" fontWeight="700" fill="#4f6272">
                    −
                  </text>
                  <text x="94" y="122" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    V₀ = <tspan fill="#a56f0b">{sig(V0, 3)} V</tspan>
                  </text>

                  {/* resistor */}
                  <path d={zigzagH(230, 64)} fill="none" stroke="#233746" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="230" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    R = {Rk} kΩ
                  </text>

                  {/* capacitor plates */}
                  <line x1="352" y1="126" x2="424" y2="126" stroke={pct > 0.02 ? '#c84016' : '#0c1a26'} strokeWidth="5.5" strokeLinecap="round" />
                  <line x1="352" y1="150" x2="424" y2="150" stroke={pct > 0.02 ? '#075b58' : '#0c1a26'} strokeWidth="5.5" strokeLinecap="round" />
                  {/* dielectric field fill */}
                  <rect x="362" y="132" width="52" height="12" rx="6" fill="#0c1a26" opacity="0.06" />
                  <rect x="362" y="132" width="52" height="12" rx="6" fill={`url(#${uid}-field)`} opacity={pct} />
                  {/* labels */}
                  <text x="340" y="112" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    C = {C} µF
                  </text>
                  <text x="340" y="180" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
                    vC = {sig(vC, 3)} V
                  </text>

                  {/* current arrow + label */}
                  <g opacity={dotOpacity > 0 ? 1 : 0.25}>
                    {discharging ? (
                      <polygon points="230,220 245,228 230,236" fill="#0b7d79" />
                    ) : (
                      <polygon points="230,220 215,228 230,236" fill="#0b7d79" />
                    )}
                    <text x="255" y="224" fontSize="11.5" fontWeight="700" fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
                      i = {fmtI(Math.abs(current))}
                    </text>
                  </g>

                  {/* charge gauge */}
                  <text x="439" y="84" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">
                    q
                  </text>
                  <rect x="433" y="92" width="12" height="106" rx="6" fill="#0c1a26" opacity="0.08" />
                  <rect
                    x="435"
                    y={96 + (1 - pct) * 98}
                    width="8"
                    height={Math.max(0.001, pct * 98)}
                    rx="4"
                    fill={`url(#${uid}-gauge)`}
                    style={{ transition: 'y 80ms linear, height 80ms linear' }}
                  />
                  <text x="439" y="214" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
                    {Math.round(pct * 100)}%
                  </text>

                  {/* corner nodes */}
                  <circle cx="78" cy="64" r="3.2" fill="#233746" />
                  <circle cx="388" cy="64" r="3.2" fill="#233746" />
                  <circle cx="388" cy="228" r="3.2" fill="#233746" />
                  <circle cx="78" cy="228" r="3.2" fill="#233746" />
                </svg>
              </div>
            </div>

            {/* Curve */}
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                <div>
                  <div className="text-xs font-semibold text-ink/70">
                    {charging
                      ? L('充电曲线 vC(t)', 'Charging curve vC(t)', '充電曲線 vC(t)', '충전 곡선 vC(t)')
                      : L('放电曲线 vC(t)', 'Discharging curve vC(t)', '放電曲線 vC(t)', '방전 곡선 vC(t)')}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-ink/45">
                    {charging ? 'vC(t) = V₀ (1 − e^(−t/τ))' : 'vC(t) = V₀ · e^(−t/τ)'}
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
                yDomain={[0, 12.5]}
                xTicks={[0, 1, 2, 3, 4, 5]}
                yTicks={[0, 3, 6, 9, 12]}
                series={[{ points: curve, color: curveColor, width: 2.8, fill: 'rgba(238,91,43,0.07)' }]}
                hLines={charging ? [{ value: V0, color: refColor }] : []}
                vLines={[{ value: 1, color: refColor, label: '1τ' }]}
                markers={[
                  { x: 1, y: refY, color: refColor, r: 4, ring: true },
                  { x: sim.u, y: vC, color: curveColor, r: 5, ring: true },
                ]}
                xLabel={L('时间 t（× τ）', 'Time t (× τ)', '時間 t（× τ）', '시간 t (× τ)')}
                yLabel={L('电容电压 vC (V)', 'Capacitor voltage vC (V)', 'コンデンサ電圧 vC (V)', '커패시터 전압 vC (V)')}
              />

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-signal" />
                  {L('当前工作点', 'Operating point', '現在の動作点', '현재 동작점')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full border-2 border-volt bg-white" />
                  {charging
                    ? L('1τ 时完成 63.2% 的电压变化', '63.2% of the step done at 1τ', '1τ で変化の 63.2% に到達', '1τ에서 변화의 63.2% 도달')
                    : L('1τ 时释放 63.2%（剩 36.8%）', '63.2% released at 1τ (36.8% left)', '1τ で 63.2% を放出（残り 36.8%）', '1τ에서 63.2% 방출(36.8% 남음)')}
                </span>
                {charging && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded bg-volt" />
                    {L('目标电压 V₀', 'Target V₀', '目標電圧 V₀', '목표 전압 V₀')}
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
                  label={L('电源电压 V₀', 'Source voltage V₀', '電源電圧 V₀', '전원 전압 V₀')}
                  value={V0}
                  min={1}
                  max={12}
                  step={0.5}
                  unit="V"
                  digits={1}
                  color="volt"
                  onChange={setV0}
                />
                <Slider
                  label={L('电阻 R', 'Resistance R', '抵抗 R', '저항 R')}
                  value={Rk}
                  min={1}
                  max={100}
                  step={1}
                  unit="kΩ"
                  digits={0}
                  color="signal"
                  onChange={setRk}
                />
                <Slider
                  label={L('电容 C', 'Capacitance C', '静電容量 C', '커패시턴스 C')}
                  value={C}
                  min={1}
                  max={1000}
                  step={1}
                  unit="µF"
                  digits={0}
                  color="teal"
                  onChange={setC}
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                <button type="button" onClick={actCharge} className={stepBtn(activeCharge, 'signal')} aria-pressed={activeCharge}>
                  <BatteryCharging size={16} />
                  {L('充电', 'Charge', '充電', '충전')}
                </button>
                <button type="button" onClick={actDischarge} className={stepBtn(activeDischarge, 'teal')} aria-pressed={activeDischarge}>
                  <BatteryLow size={16} />
                  {L('放电', 'Discharge', '放電', '방전')}
                </button>
                <button type="button" onClick={togglePulse} className={stepBtn(sim.auto, 'ink')} aria-pressed={sim.auto}>
                  <Repeat size={16} className={sim.auto ? 'animate-pulse' : undefined} />
                  {L('自动脉冲', 'Auto pulse', '自動パルス', '자동 펄스')}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Readout
                label={L('电容电压 vC', 'Capacitor voltage vC', 'コンデンサ電圧 vC', '커패시터 전압 vC')}
                value={sig(vC, 3)}
                unit="V"
                tone="signal"
                hint={charging ? L('目标：V₀', 'Target: V₀', '目標：V₀', '목표: V₀') : L('目标：0 V', 'Target: 0 V', '目標：0 V', '목표: 0 V')}
              />
              <Readout
                label={L('电流 i', 'Current i', '電流 i', '전류 i')}
                value={iv}
                unit={iu}
                tone="teal"
                hint={L('充电为正，放电为负', 'Positive charging, negative discharging', '充電が正・放電が負', '충전 +, 방전 −')}
              />
              <Readout
                label={L('时间常数 τ', 'Time constant τ', '時定数 τ', '시정수 τ')}
                value={tv}
                unit={tu}
                tone="ink"
                hint="τ = R · C"
              />
              <Readout
                label={L('储能 E', 'Stored energy E', '蓄積エネルギー E', '저장 에너지 E')}
                value={ev}
                unit={eu}
                tone="volt"
                hint="E = ½ C vC²"
              />
            </div>

            {/* Energy bar */}
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-ink/70">
                  {L('储能进度 E / Emax', 'Stored energy E / Emax', '蓄積エネルギー E / Emax', '저장 에너지 E / Emax')}
                </span>
                <span className="font-mono text-xs font-bold text-ink">{Math.min(100, Math.max(0, Math.round(eRatio * 100)))}%</span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full transition-[width] duration-150"
                  style={{
                    width: `${clamp(eRatio, 0, 1) * 100}%`,
                    background: 'linear-gradient(90deg,#e8a520,#ee5b2b)',
                  }}
                />
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-ink/55">
                {L(
                  '电容储能与电压的平方成正比：E = ½ C vC²。电压充到 63.2% 时，能量只到约 40%。',
                  'Stored energy grows with the square of voltage: E = ½ C vC². At 63.2% voltage, the capacitor holds only about 40% of its final energy.',
                  'コンデンサのエネルギーは電圧の2乗に比例します（E = ½ C vC²）。電圧が 63.2% のとき、エネルギーは約 40% にとどまります。',
                  '저장 에너지는 전압의 제곱에 비례합니다(E = ½ C vC²). 전압이 63.2%일 때 에너지는 약 40%에 불과합니다.',
                )}
              </p>
            </div>
          </div>
        </div>
      </LabFrame>

      {/* ============================================================ */}
      {/* Series / parallel calculator                                 */}
      {/* ============================================================ */}
      <LabFrame className="bg-[#fbfaf6]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-current/10 text-current-dark">
              <Layers size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
                {L('电容串并联计算', 'Series & Parallel Capacitors', 'コンデンサの直列・並列', '커패시터 직렬·병렬 계산')}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-ink/55">
                {L(
                  '两个电容 C₁、C₂ 的等效电容一目了然。',
                  'See the equivalent capacitance of two capacitors C₁ and C₂ at a glance.',
                  '2つのコンデンサ C₁・C₂ の合成容量がひと目でわかります。',
                  '두 커패시터 C₁, C₂의 합성 커패시턴스를 한눈에 확인하세요.',
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12">
          {/* illustration + results */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fffdf8] px-2 pb-2 pt-3 sm:px-4">
              <svg
                viewBox="0 0 260 116"
                className="mx-auto block h-auto w-full max-w-[440px]"
                role="img"
                aria-label={L('电容串并联示意图', 'Series and parallel capacitor diagram', 'コンデンサの直列・並列図', '커패시터 직렬·병렬 그림')}
              >
                {combo === 'series' ? (
                  <g>
                    <line x1="18" y1="58" x2="86" y2="58" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="94" y1="58" x2="154" y2="58" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="162" y1="58" x2="242" y2="58" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="86" y1="30" x2="86" y2="86" stroke="#ee5b2b" strokeWidth="4" strokeLinecap="round" />
                    <line x1="94" y1="30" x2="94" y2="86" stroke="#ee5b2b" strokeWidth="4" strokeLinecap="round" />
                    <line x1="154" y1="30" x2="154" y2="86" stroke="#0b7d79" strokeWidth="4" strokeLinecap="round" />
                    <line x1="162" y1="30" x2="162" y2="86" stroke="#0b7d79" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="18" cy="58" r="4" fill="#0c1a26" />
                    <circle cx="242" cy="58" r="4" fill="#0c1a26" />
                    <text x="90" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
                      C₁
                    </text>
                    <text x="158" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
                      C₂
                    </text>
                    <text x="90" y="104" textAnchor="middle" fontSize="11" fontWeight="600" fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">
                      {C1} µF
                    </text>
                    <text x="158" y="104" textAnchor="middle" fontSize="11" fontWeight="600" fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">
                      {C2} µF
                    </text>
                  </g>
                ) : (
                  <g>
                    <line x1="18" y1="58" x2="46" y2="58" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="214" y1="58" x2="242" y2="58" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="46" y1="34" x2="214" y2="34" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="46" y1="82" x2="214" y2="82" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="46" y1="34" x2="46" y2="82" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="214" y1="34" x2="214" y2="82" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    {/* branch C1 */}
                    <line x1="110" y1="34" x2="110" y2="52" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="110" y1="64" x2="110" y2="82" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="86" y1="52" x2="134" y2="52" stroke="#ee5b2b" strokeWidth="4" strokeLinecap="round" />
                    <line x1="86" y1="64" x2="134" y2="64" stroke="#ee5b2b" strokeWidth="4" strokeLinecap="round" />
                    {/* branch C2 */}
                    <line x1="170" y1="34" x2="170" y2="52" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="170" y1="64" x2="170" y2="82" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="146" y1="52" x2="194" y2="52" stroke="#0b7d79" strokeWidth="4" strokeLinecap="round" />
                    <line x1="146" y1="64" x2="194" y2="64" stroke="#0b7d79" strokeWidth="4" strokeLinecap="round" />
                    <circle cx="18" cy="58" r="4" fill="#0c1a26" />
                    <circle cx="242" cy="58" r="4" fill="#0c1a26" />
                    <circle cx="46" cy="58" r="3.4" fill="#233746" />
                    <circle cx="214" cy="58" r="3.4" fill="#233746" />
                    <text x="110" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
                      C₁
                    </text>
                    <text x="170" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
                      C₂
                    </text>
                    <text x="110" y="104" textAnchor="middle" fontSize="11" fontWeight="600" fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">
                      {C1} µF
                    </text>
                    <text x="170" y="104" textAnchor="middle" fontSize="11" fontWeight="600" fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">
                      {C2} µF
                    </text>
                  </g>
                )}
              </svg>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setCombo('series')}
                aria-pressed={combo === 'series'}
                className={cn(
                  'rounded-2xl border p-3.5 text-left transition-all',
                  combo === 'series'
                    ? 'border-ink bg-white shadow-sm ring-1 ring-ink'
                    : 'border-ink/10 bg-white/50 hover:border-ink/25 hover:bg-white/80',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink/65">
                    {L('串联 C_s', 'Series C_s', '直列 C_s', '직렬 C_s')}
                  </span>
                  <span className={cn('h-2 w-2 rounded-full', combo === 'series' ? 'bg-signal' : 'bg-ink/15')} />
                </div>
                <div className="mt-1 font-mono text-xl font-bold leading-tight text-ink sm:text-2xl">
                  {sig(cSeries, 4)} <span className="text-xs font-semibold text-ink/50">µF</span>
                </div>
                <div className="mt-1 font-mono text-[10px] text-ink/45">C₁C₂ / (C₁ + C₂)</div>
              </button>
              <button
                type="button"
                onClick={() => setCombo('parallel')}
                aria-pressed={combo === 'parallel'}
                className={cn(
                  'rounded-2xl border p-3.5 text-left transition-all',
                  combo === 'parallel'
                    ? 'border-ink bg-white shadow-sm ring-1 ring-ink'
                    : 'border-ink/10 bg-white/50 hover:border-ink/25 hover:bg-white/80',
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink/65">
                    {L('并联 C_p', 'Parallel C_p', '並列 C_p', '병렬 C_p')}
                  </span>
                  <span className={cn('h-2 w-2 rounded-full', combo === 'parallel' ? 'bg-current' : 'bg-ink/15')} />
                </div>
                <div className="mt-1 font-mono text-xl font-bold leading-tight text-ink sm:text-2xl">
                  {sig(cParallel, 4)} <span className="text-xs font-semibold text-ink/50">µF</span>
                </div>
                <div className="mt-1 font-mono text-[10px] text-ink/45">C₁ + C₂</div>
              </button>
            </div>
          </div>

          {/* controls */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                  <span className="h-px w-3 bg-ink/25" />
                  {L('连接方式', 'Connection', '接続方式', '연결 방식')}
                </span>
                <Segmented
                  size="sm"
                  value={combo}
                  onChange={setCombo}
                  options={[
                    { value: 'series', label: L('串联', 'Series', '直列', '직렬') },
                    { value: 'parallel', label: L('并联', 'Parallel', '並列', '병렬') },
                  ]}
                />
              </div>
              <div className="space-y-4">
                <Slider
                  label={L('电容 C₁', 'Capacitance C₁', '静電容量 C₁', '커패시턴스 C₁')}
                  value={C1}
                  min={1}
                  max={1000}
                  step={1}
                  unit="µF"
                  digits={0}
                  color="signal"
                  onChange={setC1}
                />
                <Slider
                  label={L('电容 C₂', 'Capacitance C₂', '静電容量 C₂', '커패시턴스 C₂')}
                  value={C2}
                  min={1}
                  max={1000}
                  step={1}
                  unit="µF"
                  digits={0}
                  color="teal"
                  onChange={setC2}
                />
              </div>
              <div
                className={cn(
                  'mt-4 rounded-xl border px-3.5 py-3 text-xs leading-relaxed',
                  combo === 'series'
                    ? 'border-signal/20 bg-signal/[0.06] text-ink/70'
                    : 'border-current/20 bg-current/[0.06] text-ink/70',
                )}
              >
                {combo === 'series'
                  ? L(
                      '串联：等效电容比其中任意一个都小，C_eq = C₁C₂/(C₁+C₂)。两电容储存的电荷量相同，电压按容量反比分配——容量小的分得更高的电压。',
                      'Series: the equivalent capacitance is smaller than either capacitor, C_eq = C₁C₂/(C₁+C₂). Both capacitors carry the same charge, and voltage divides inversely with capacitance — the smaller capacitor takes the larger share of voltage.',
                      '直列：合成容量はどちらよりも小さく、C_eq = C₁C₂/(C₁+C₂)。両方に同じ電荷が蓄えられ、電圧は容量に反比例して分圧されます（容量が小さいほど高電圧）。',
                      '직렬: 합성 커패시턴스는 각각보다 작으며 C_eq = C₁C₂/(C₁+C₂)입니다. 두 커패시터에 같은 전하가 저장되고, 전압은 커패시턴스에 반비례해 분배됩니다(작은 쪽에 더 높은 전압).',
                    )
                  : L(
                      '并联：等效电容等于各电容之和，C_eq = C₁ + C₂。各电容两端电压相同，储存的电荷量按容量正比分配——容量越大，储存的电荷越多。',
                      'Parallel: the equivalent capacitance is the sum, C_eq = C₁ + C₂. Both capacitors share the same voltage, and charge divides in proportion to capacitance — the larger capacitor stores more charge.',
                      '並列：合成容量は各容量の和で、C_eq = C₁ + C₂。各コンデンサの電圧は同じで、電荷は容量に比例して分配されます（容量が大きいほど多くの電荷）。',
                      '병렬: 합성 커패시턴스는 각 커패시턴스의 합 C_eq = C₁ + C₂입니다. 두 커패시터의 전압은 같고 전하는 커패시턴스에 비례해 분배됩니다(큰 쪽에 더 많은 전하).',
                    )}
              </div>
            </div>
          </div>
        </div>
      </LabFrame>
    </div>
  );
}
