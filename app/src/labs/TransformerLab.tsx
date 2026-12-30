import { useEffect, useId, useState, type ReactNode } from 'react';
import { Lightbulb, RotateCcw, Zap } from 'lucide-react';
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

function splitV(v: number): [string, string] {
  if (v >= 1000) return [sig(v / 1000, 3), 'kV'];
  return [sig(v, 3), 'V'];
}

function splitA(a: number): [string, string] {
  const abs = Math.abs(a);
  if (abs >= 1000) return [sig(a / 1000, 3), 'kA'];
  if (abs >= 1) return [sig(a, 3), 'A'];
  if (abs >= 1e-3) return [sig(a * 1e3, 3), 'mA'];
  return [sig(a * 1e6, 3), 'µA'];
}

function splitS(p: number): [string, string] {
  const abs = Math.abs(p);
  if (abs >= 1e6) return [sig(p / 1e6, 3), 'MW'];
  if (abs >= 1e3) return [sig(p / 1e3, 3), 'kW'];
  if (abs >= 1) return [sig(p, 3), 'W'];
  if (abs >= 1e-3) return [sig(p * 1e3, 3), 'mW'];
  return [sig(p * 1e6, 3), 'µW'];
}

function niceCeil(v: number): number {
  if (!(v > 0) || !Number.isFinite(v)) return 1;
  const exp = Math.floor(Math.log10(v));
  const base = 10 ** exp;
  const f = v / base;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 8 ? 8 : 10;
  return nice * base;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

function wavePath(samples: number, x0: number, width: number, mid: number, amp: number, cycles: number): string {
  return Array.from({ length: samples + 1 }, (_, i) => {
    const f = i / samples;
    const x = x0 + width * f;
    const y = mid - amp * Math.sin(2 * Math.PI * cycles * f);
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
}

const FLUX_WAVE = wavePath(40, 228, 64, 128, 20, 1);
const MINI_WAVE = wavePath(64, 12, 196, 31, 20, 1);

function PanelTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
      <span className="h-px w-3 bg-ink/25" />
      {children}
    </div>
  );
}

function MiniWave({
  title,
  sub,
  color,
  theta,
}: {
  title: string;
  sub: string;
  color: string;
  theta: number;
}) {
  const frac = theta / (2 * Math.PI);
  const s = Math.sin(theta);
  const cx = 12 + 196 * frac;
  const cy = 31 - 20 * s;
  return (
    <div className="rounded-xl border border-ink/10 bg-white/80 p-2.5">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold" style={{ color }}>
          <span className="h-2 w-2 rounded-full" style={{ background: color }} />
          {title}
        </span>
        <span className="font-mono text-[10px] text-ink/45">{sub}</span>
      </div>
      <svg viewBox="0 0 220 62" className="block h-auto w-full" aria-hidden="true">
        <line x1="12" y1="31" x2="208" y2="31" stroke="rgba(12,26,38,0.12)" strokeDasharray="3 4" />
        <path d={MINI_WAVE} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1={cx} y1="6" x2={cx} y2="56" stroke="rgba(12,26,38,0.18)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="4" fill={color} stroke="#fffdf8" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lab                                                                 */
/* ------------------------------------------------------------------ */

export default function TransformerLab(_props: LabProps) {
  const L = useL();
  const uid = useId().replace(/:/g, '');

  const [V1, setV1] = useState(120); // rms volts
  const [N1, setN1] = useState(600);
  const [N2, setN2] = useState(150);
  const [RL, setRL] = useState(10); // Ω

  /* --- animation phase (one AC cycle) --- */
  const [theta, setTheta] = useState(0);
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTheta((prev) => (prev + dt * 2 * Math.PI * 0.4) % (2 * Math.PI));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* --- ideal transformer equations --- */
  const k = N2 / N1; // V2 / V1
  const V2 = V1 * k;
  const I2 = V2 / RL;
  const I1 = (V2 * I2) / V1;
  const S = V1 * I1;

  const stepUp = N2 > N1;
  const equal = N2 === N1;
  const g = gcd(N1, N2);
  const ratioN1 = N1 / g;
  const ratioN2 = N2 / g;

  const vp1 = Math.SQRT2 * V1;
  const vp2 = Math.SQRT2 * V2;
  const s = Math.sin(theta);
  const frac = theta / (2 * Math.PI);

  const [v2v, v2u] = splitV(V2);
  const [i2v, i2u] = splitA(I2);
  const [i1v, i1u] = splitA(I1);
  const [sv, su] = splitS(S);

  /* --- waveform plot --- */
  const yMax = niceCeil(Math.max(vp1, vp2));
  const pts1: [number, number][] = Array.from({ length: 161 }, (_, i) => {
    const x = (i / 160) * 2;
    return [x, vp1 * Math.sin(2 * Math.PI * x)];
  });
  const pts2: [number, number][] = Array.from({ length: 161 }, (_, i) => {
    const x = (i / 160) * 2;
    return [x, vp2 * Math.sin(2 * Math.PI * x)];
  });
  const xNow = frac * 2;
  const nearEqual = Math.abs(k - 1) < 0.02;

  /* --- schematic animation helpers --- */
  const dotOpacity = Math.abs(s) < 0.015 ? 0 : clamp(Math.pow(Math.abs(s), 0.6) * 0.9 + 0.1, 0.1, 1);
  const dotDir = s >= 0 ? 'normal' : 'reverse';
  const arrowOpacity = 0.28 + 0.72 * Math.abs(s);
  const plusAlpha = s >= 0 ? 1 : 0.25;
  const minusAlpha = s >= 0 ? 0.25 : 1;

  const turnsUnit = L('匝', 'turns', '回', '턴');

  const resetAll = () => {
    setV1(120);
    setN1(600);
    setN2(150);
    setRL(10);
  };

  const statusLabel = equal
    ? L('1 : 1 隔离', '1 : 1 isolation', '1 : 1 絶縁', '1 : 1 절연')
    : stepUp
      ? L('升压', 'Step-up', '昇圧', '승압')
      : L('降压', 'Step-down', '降圧', '강압');

  const statusTone = equal ? 'info' : stepUp ? 'warn' : 'good';

  const statusNote = equal
    ? L(
        '1 : 1 隔离：电压不变，仅传递能量并实现输入与输出之间的电气隔离。',
        '1 : 1 isolation: the voltage is unchanged; the transformer transfers energy while isolating input from output.',
        '1 : 1 絶縁：電圧は変わらず、エネルギーを伝達しながら入出力を電気的に絶縁します。',
        '1 : 1 절연: 전압은 그대로이며 에너지를 전달하면서 입력과 출력을 전기적으로 절연합니다.',
      )
    : stepUp
      ? L(
          `升压：次级匝数更多，电压升高为初级的 ${sig(k, 3)} 倍。能量守恒使初级电流 I₁ = ${sig(k, 3)} × I₂，比次级电流更大，导线截面要按初级电流选取。`,
          `Step-up: more secondary turns raise the voltage by k = N₂/N₁ = ${sig(k, 3)}. By energy conservation the primary current I₁ = ${sig(k, 3)} × I₂ is larger than the secondary current.`,
          `昇圧：二次巻数が多いため、電圧は一次の ${sig(k, 3)} 倍になります。エネルギー保存により一次電流 I₁ = ${sig(k, 3)} × I₂ は二次電流より大きくなります。`,
          `승압: 2차 권선 수가 많아 전압이 1차의 ${sig(k, 3)}배로 높아집니다. 에너지 보존에 따라 1차 전류 I₁ = ${sig(k, 3)} × I₂가 2차 전류보다 큽니다.`,
        )
      : L(
          `降压：次级匝数更少，电压降为初级的 ${sig(k, 3)} 倍（即 ${sig(1 / k, 3)} : 1）。次级电流更大，负载侧导线要更粗。`,
          `Step-down: fewer secondary turns lower the voltage to ${sig(k, 3)} × V₁ (a ${sig(1 / k, 3)} : 1 ratio). The secondary current is larger, so the load-side wiring must carry more current.`,
          `降圧：二次巻数が少ないため、電圧は一次の ${sig(k, 3)} 倍（${sig(1 / k, 3)} : 1）に下がります。二次電流が大きくなるため、負荷側の配線は太くする必要があります。`,
          `강압: 2차 권선 수가 적어 전압이 1차의 ${sig(k, 3)}배(${sig(1 / k, 3)} : 1)로 낮아집니다. 2차 전류가 커지므로 부하 측 배선을 더 굵게 해야 합니다.`,
        );

  const yTicks = [-yMax, -yMax / 2, 0, yMax / 2, yMax];

  return (
    <LabFrame className="bg-[#fbfaf6]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal-dark">
            <Zap size={19} />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
              {L('理想变压器实验', 'Ideal Transformer Lab', '理想変圧器ラボ', '이상 변압기 실험')}
            </h3>
            <p className="mt-0.5 text-xs leading-snug text-ink/55">
              {L(
                '调节匝数、初级电压与负载，观察电压、电流和功率如何按匝数比变换。',
                'Adjust turns, primary voltage, and load to see how voltage, current, and power scale with the turns ratio.',
                '巻数・一次電圧・負荷を変えて、電圧・電流・電力が巻数比に従ってどう変わるかを観察します。',
                '권수, 1차 전압, 부하를 조절하며 전압·전류·전력이 권수비에 따라 어떻게 변하는지 확인하세요.',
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
        {/* ---------------- Left: schematic + waveforms ---------------- */}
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
              <StatusPill tone="neutral">
                {L('理想变压器 · 无损耗', 'Ideal transformer · lossless', '理想変圧器・損失なし', '이상 변압기 · 무손실')}
              </StatusPill>
            </div>

            <div className="dot-grid relative mt-2 bg-[#fffdf8]">
              <svg
                viewBox="0 0 520 232"
                className="relative block h-auto w-full"
                role="img"
                aria-label={L('变压器原理图', 'Transformer schematic', '変圧器の回路図', '변압기 회로도')}
              >
                <defs>
                  <linearGradient id={`${uid}-core`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#efe8d8" />
                    <stop offset="50%" stopColor="#d9cfb9" />
                    <stop offset="100%" stopColor="#c2b598" />
                  </linearGradient>
                  <linearGradient id={`${uid}-core-h`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
                    <stop offset="35%" stopColor="#ffffff" stopOpacity="0" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
                  </linearGradient>
                  <style>{`@keyframes xfm-flux { to { stroke-dashoffset: -44; } }`}</style>
                </defs>

                {/* wires */}
                <path
                  d="M 196 86 H 104 V 116 M 104 148 V 166 H 196"
                  fill="none"
                  stroke="#233746"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 324 86 H 414 V 110 M 414 153 V 166 H 324"
                  fill="none"
                  stroke="#233746"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* animated AC current dots (direction flips every half cycle, hidden at zero crossings) */}
                {dotOpacity > 0 && (
                  <>
                    <path
                      d="M 104 86 H 196 V 166 H 104 Z"
                      fill="none"
                      stroke="#0b7d79"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      strokeDasharray="0.1 21.9"
                      opacity={dotOpacity}
                      style={{ animation: 'xfm-flux 1.5s linear infinite', animationDirection: dotDir }}
                    />
                    <path
                      d="M 324 86 H 414 V 166 H 324 Z"
                      fill="none"
                      stroke="#ee5b2b"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                      strokeDasharray="0.1 21.9"
                      opacity={dotOpacity}
                      style={{ animation: 'xfm-flux 1.5s linear infinite', animationDirection: dotDir }}
                    />
                  </>
                )}

                {/* masks behind components */}
                <rect x="82" y="110" width="44" height="44" rx="10" fill="#fffdf8" />
                <rect x="178" y="80" width="24" height="92" rx="8" fill="#fffdf8" />
                <rect x="318" y="80" width="24" height="92" rx="8" fill="#fffdf8" />
                <rect x="398" y="102" width="38" height="60" rx="8" fill="#fffdf8" />

                {/* iron core */}
                <rect x="196" y="46" width="128" height="162" rx="14" fill={`url(#${uid}-core)`} stroke="rgba(12,26,38,0.42)" strokeWidth="1.5" />
                <rect x="196" y="46" width="128" height="162" rx="14" fill={`url(#${uid}-core-h)`} />
                <rect x="216" y="66" width="88" height="122" rx="9" fill="#fffdf8" stroke="rgba(12,26,38,0.24)" strokeWidth="1.2" />

                {/* animated flux around the core */}
                <path
                  d="M 215 56 H 305 A 9 9 0 0 1 314 65 V 189 A 9 9 0 0 1 305 198 H 215 A 9 9 0 0 1 206 189 V 65 A 9 9 0 0 1 215 56 Z"
                  fill="none"
                  stroke="rgba(232,165,32,0.3)"
                  strokeWidth="3.4"
                />
                <path
                  d="M 215 56 H 305 A 9 9 0 0 1 314 65 V 189 A 9 9 0 0 1 305 198 H 215 A 9 9 0 0 1 206 189 V 65 A 9 9 0 0 1 215 56 Z"
                  fill="none"
                  stroke="#e8a520"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeDasharray="7 15"
                  style={{ animation: 'xfm-flux 1.6s linear infinite' }}
                />

                {/* flux waveform inside the core window */}
                <line x1="228" y1="128" x2="292" y2="128" stroke="rgba(12,26,38,0.12)" strokeDasharray="3 4" />
                <path d={FLUX_WAVE} fill="none" stroke="#c58b14" strokeWidth="2" strokeLinecap="round" />
                <line x1={228 + 64 * frac} y1="100" x2={228 + 64 * frac} y2="156" stroke="rgba(12,26,38,0.14)" strokeWidth="1" />
                <circle cx={228 + 64 * frac} cy={128 - 20 * s} r="4" fill="#e8a520" stroke="#fffdf8" strokeWidth="1.5" />
                <text x="260" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#a56f0b" fontFamily="'JetBrains Mono Variable', monospace">
                  Φ
                </text>
                <text x="260" y="178" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="rgba(12,26,38,0.42)">
                  {L('铁芯磁通', 'core flux', '鉄心磁束', '철심 자속')}
                </text>

                {/* windings */}
                <path
                  d="M 196 86 a 10 10 0 0 0 0 20 a 10 10 0 0 0 0 20 a 10 10 0 0 0 0 20 a 10 10 0 0 0 0 20"
                  fill="none"
                  stroke="#0b7d79"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M 324 86 a 10 10 0 0 1 0 20 a 10 10 0 0 1 0 20 a 10 10 0 0 1 0 20 a 10 10 0 0 1 0 20"
                  fill="none"
                  stroke="#ee5b2b"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* polarity dots */}
                <circle cx="186" cy="77" r="3.2" fill="#0c1a26" />
                <circle cx="334" cy="77" r="3.2" fill="#0c1a26" />

                {/* AC source */}
                <circle cx="104" cy="132" r="16" fill="#fffdf8" stroke="#233746" strokeWidth="2.2" />
                <path d="M 94 132 C 98 122 101 122 104 132 S 110 142 114 132" fill="none" stroke="#233746" strokeWidth="2" strokeLinecap="round" />
                <text x="78" y="124" textAnchor="middle" fontSize="13" fontWeight="700" fill="#a56f0b" opacity={plusAlpha}>
                  +
                </text>
                <text x="78" y="152" textAnchor="middle" fontSize="14" fontWeight="700" fill="#4f6272" opacity={minusAlpha}>
                  −
                </text>
                <text x="44" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                  V₁
                </text>
                <text x="44" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#a56f0b" fontFamily="'JetBrains Mono Variable', monospace">
                  {sig(V1, 4)} V
                </text>

                {/* load resistor */}
                <path
                  d="M 414 110 v 3 l -9 4.5 l 18 7 l -18 7 l 18 7 l -18 7 l 9 4.5 v 3"
                  fill="none"
                  stroke="#233746"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x="434" y="104" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                  V₂ = <tspan fill="#c84016">{sig(V2, 4)} V</tspan>
                </text>
                <text x="434" y="142" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                  RL
                </text>
                <text x="434" y="156" fontSize="10.5" fontWeight="700" fill="#2b4152" fontFamily="'JetBrains Mono Variable', monospace">
                  {sig(RL, 4)} Ω
                </text>

                {/* turns labels */}
                <text x="190" y="36" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
                  N₁ = {N1} {turnsUnit}
                </text>
                <text x="330" y="36" textAnchor="start" fontSize="11.5" fontWeight="700" fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
                  N₂ = {N2} {turnsUnit}
                </text>

                {/* instantaneous current arrows */}
                <g opacity={arrowOpacity}>
                  <polygon
                    points="143,79 156,86 143,93"
                    fill="#0b7d79"
                    transform={s >= 0 ? undefined : 'translate(300 0) scale(-1 1)'}
                  />
                  <text x="150" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
                    i₁
                  </text>
                </g>
                <g opacity={arrowOpacity}>
                  <polygon
                    points="361,79 374,86 361,93"
                    fill="#ee5b2b"
                    transform={s >= 0 ? undefined : 'translate(736 0) scale(-1 1)'}
                  />
                  <text x="368" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
                    i₂
                  </text>
                </g>
              </svg>
            </div>

            {/* live one-cycle waveforms */}
            <div className="grid grid-cols-1 gap-2.5 border-t border-ink/10 p-3 min-[430px]:grid-cols-2">
              <MiniWave
                title="v₁(t)"
                sub={`${L('峰值', 'peak', 'ピーク', '피크')} ${sig(vp1, 4)} V`}
                color="#0b7d79"
                theta={theta}
              />
              <MiniWave
                title="v₂(t)"
                sub={`${L('峰值', 'peak', 'ピーク', '피크')} ${sig(vp2, 4)} V`}
                color="#ee5b2b"
                theta={theta}
              />
            </div>

            {/* legend */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-3.5 pb-3 text-[10.5px] text-ink/55">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded bg-current" />
                {L('初级 v₁', 'Primary v₁', '一次側 v₁', '1차측 v₁')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded bg-signal" />
                {L('次级 v₂', 'Secondary v₂', '二次側 v₂', '2차측 v₂')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded bg-volt" />
                {L('铁芯磁通 Φ', 'Core flux Φ', '鉄心磁束 Φ', '철심 자속 Φ')}
              </span>
              <span className="text-ink/40">
                {L(
                  '同名端均在上方：v₁、v₂ 同相；箭头为瞬时电流方向。',
                  'Dots at the top: v₁ and v₂ are in phase; arrows show instantaneous current direction.',
                  '同名端はともに上側：v₁ と v₂ は同相、矢印は瞬時の電流方向です。',
                  '점 표시가 모두 위쪽이라 v₁, v₂는 동상이며 화살표는 순간 전류 방향입니다.',
                )}
              </span>
            </div>
          </div>

          {/* Waveform plot */}
          <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
            <div className="mb-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
              <div>
                <div className="text-xs font-semibold text-ink/70">
                  {L('初、次级电压波形（两个周期）', 'Primary & secondary voltage (2 cycles)', '一次・二次電圧波形（2周期）', '1차·2차 전압 파형(2주기)')}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-ink/45">
                  v₁ = √2·V₁·sin ωt · v₂ = √2·V₂·sin ωt
                </div>
              </div>
              <div className="rounded-full border border-ink/10 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-ink/70">
                V₁ = {sig(V1, 4)} V <span className="text-ink/35">→</span>{' '}
                <span className="text-signal-dark">V₂ = {sig(V2, 4)} V</span>
              </div>
            </div>

            <Plot
              width={520}
              height={252}
              xDomain={[0, 2]}
              yDomain={[-yMax, yMax]}
              xTicks={[0, 0.5, 1, 1.5, 2]}
              yTicks={yTicks}
              series={[
                { points: pts1, color: '#0b7d79', width: 2.6 },
                { points: pts2, color: '#ee5b2b', width: 2.3, dashed: nearEqual },
              ]}
              markers={[
                { x: xNow, y: vp1 * s, color: '#0b7d79', r: 4.5, ring: true },
                { x: xNow, y: vp2 * s, color: '#ee5b2b', r: 4.5, ring: true },
              ]}
              xLabel={L('时间 t / T（周期）', 'Time t / T (cycles)', '時間 t / T（周期）', '시간 t / T(주기)')}
              yLabel={L('电压 v (V)', 'Voltage v (V)', '電圧 v (V)', '전압 v (V)')}
            />

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded bg-current" />
                {L('初级电压 v₁', 'Primary voltage v₁', '一次電圧 v₁', '1차 전압 v₁')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded bg-signal" />
                {L('次级电压 v₂', 'Secondary voltage v₂', '二次電圧 v₂', '2차 전압 v₂')}
              </span>
              <span className="text-ink/45">
                {L(
                  '两条曲线同时过零、同时到峰：理想变压器初、次级电压同相。',
                  'Both curves cross zero and peak together: primary and secondary voltages are in phase.',
                  '2つの曲線は同時にゼロを通過し同時にピークを迎えます：理想変圧器では一次・二次電圧は同相です。',
                  '두 곡선이 동시에 영점을 지나고 동시에 피크에 도달합니다. 이상 변압기에서 1·2차 전압은 동상입니다.',
                )}
              </span>
            </div>
          </div>
        </div>

        {/* ---------------- Right: controls + results ---------------- */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
            <PanelTitle>{L('调节参数', 'Parameters', 'パラメータ', '파라미터')}</PanelTitle>
            <div className="space-y-4">
              <Slider
                label={L('初级电压 V₁（有效值）', 'Primary voltage V₁ (rms)', '一次電圧 V₁（実効値）', '1차 전압 V₁(실효값)')}
                value={V1}
                min={10}
                max={240}
                step={5}
                unit="V"
                digits={0}
                color="volt"
                onChange={setV1}
              />
              <Slider
                label={L('初级匝数 N₁', 'Primary turns N₁', '一次巻数 N₁', '1차 권수 N₁')}
                value={N1}
                min={100}
                max={1000}
                step={10}
                unit={turnsUnit}
                digits={0}
                color="teal"
                onChange={setN1}
              />
              <Slider
                label={L('次级匝数 N₂', 'Secondary turns N₂', '二次巻数 N₂', '2차 권수 N₂')}
                value={N2}
                min={50}
                max={1000}
                step={10}
                unit={turnsUnit}
                digits={0}
                color="signal"
                onChange={setN2}
              />
              <Slider
                label={L('负载电阻 RL', 'Load resistance RL', '負荷抵抗 RL', '부하 저항 RL')}
                value={RL}
                min={1}
                max={200}
                step={0.5}
                unit="Ω"
                digits={1}
                color="logic"
                onChange={setRL}
              />
            </div>
          </div>

          {/* Turns ratio card */}
          <div
            className={cn(
              'rounded-2xl border p-4',
              equal ? 'border-logic/25 bg-logic-soft/50' : stepUp ? 'border-volt/35 bg-volt-soft/50' : 'border-current/25 bg-current-soft/40',
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
                {L('匝数比', 'Turns ratio', '巻数比', '권수비')}
              </span>
              <StatusPill tone={statusTone}>{statusLabel}</StatusPill>
            </div>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono">
              <span className="text-xl font-bold leading-tight text-ink">k = N₂ / N₁ = {sig(k, 4)}</span>
              <span className="text-xs font-semibold text-ink/50">
                N₁ : N₂ = V₁ : V₂ = {ratioN1} : {ratioN2}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink/65">{statusNote}</p>
          </div>

          {/* Readouts */}
          <div className="grid grid-cols-2 gap-2.5">
            <Readout
              label={L('次级电压 V₂', 'Secondary voltage V₂', '二次電圧 V₂', '2차 전압 V₂')}
              value={v2v}
              unit={v2u}
              tone="signal"
              hint="V₂ = V₁ · N₂ / N₁"
            />
            <Readout
              label={L('次级电流 I₂', 'Secondary current I₂', '二次電流 I₂', '2차 전류 I₂')}
              value={i2v}
              unit={i2u}
              tone="volt"
              hint="I₂ = V₂ / RL"
            />
            <Readout
              label={L('初级电流 I₁', 'Primary current I₁', '一次電流 I₁', '1차 전류 I₁')}
              value={i1v}
              unit={i1u}
              tone="teal"
              hint="I₁ = V₂ · I₂ / V₁"
            />
            <Readout
              label={L('视在功率 S', 'Apparent power S', '皮相電力 S', '피상 전력 S')}
              value={sv}
              unit={su}
              tone="ink"
              hint="S = V₁I₁ = V₂I₂"
            />
          </div>

          <div className="flex items-start gap-2 rounded-2xl bg-volt-soft/60 px-3.5 py-3 text-[11px] leading-relaxed text-ink/60">
            <Lightbulb size={14} className="mt-0.5 shrink-0 text-volt-dark" />
            <span>
              {L(
                '理想变压器：无损耗、无漏磁，P₁ = P₂；电压比等于匝数比，电流比等于匝数比的倒数。',
                'Ideal transformer: no losses and no leakage, so P₁ = P₂. The voltage ratio equals the turns ratio, and the current ratio is its inverse.',
                '理想変圧器：損失・漏れ磁束なしで P₁ = P₂。電圧比は巻数比に等しく、電流比は巻数比の逆数です。',
                '이상 변압기: 손실과 누설 자속이 없어 P₁ = P₂입니다. 전압비는 권수비와 같고 전류비는 권수비의 역수입니다.',
              )}
            </span>
          </div>
        </div>
      </div>
    </LabFrame>
  );
}
