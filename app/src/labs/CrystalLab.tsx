import { useId, useState, type ReactNode } from 'react';
import { Gem, RotateCcw } from 'lucide-react';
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

function niceCeil(v: number): number {
  if (!(v > 0) || !Number.isFinite(v)) return 1;
  const exp = Math.floor(Math.log10(v));
  const base = 10 ** exp;
  const f = v / base;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 8 ? 8 : 10;
  return nice * base;
}

function fmtFreq(f: number): string {
  if (f >= 1e6) return `${sig(f / 1e6, 5)} MHz`;
  if (f >= 1e3) return `${sig(f / 1e3, 4)} kHz`;
  return `${sig(f, 4)} Hz`;
}

function splitFreq(f: number): [string, string] {
  if (f >= 1e6) return [sig(f / 1e6, 5), 'MHz'];
  if (f >= 1e3) return [sig(f / 1e3, 4), 'kHz'];
  return [sig(f, 4), 'Hz'];
}

function splitX(x: number): [string, string] {
  if (!Number.isFinite(x)) return ['∞', 'Ω'];
  const abs = Math.abs(x);
  const sign = x >= 0 ? '+' : '−';
  if (abs >= 1000) return [`${sign}${sig(abs / 1000, 3)}`, 'kΩ'];
  if (abs < 0.0005) return ['0', 'Ω'];
  return [`${sign}${sig(abs, 3)}`, 'Ω'];
}

function fmtX(x: number): string {
  const [n, u] = splitX(x);
  return `${n} ${u}`;
}

function splitQ(q: number): [string, string | undefined] {
  if (q >= 1e6) return [sig(q / 1e6, 3), 'M'];
  if (q >= 1e3) return [sig(q / 1e3, 3), 'k'];
  return [sig(q, 3), undefined];
}

function wavePath(samples: number, x0: number, width: number, mid: number, amp: number, cycles: number): string {
  return Array.from({ length: samples + 1 }, (_, i) => {
    const f = i / samples;
    const x = x0 + width * f;
    const y = mid - amp * Math.sin(2 * Math.PI * cycles * f);
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
}

const DECO_WAVE = wavePath(64, 6, 248, 84, 7, 2.5);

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

export default function CrystalLab(_props: LabProps) {
  const L = useL();
  const uid = useId().replace(/:/g, '');

  /* --- equivalent-circuit parameters --- */
  const [Lm, setLm] = useState(10); // mH
  const [Cm, setCm] = useState(20); // fF
  const [C0, setC0] = useState(5); // pF
  const [Rm, setRm] = useState(20); // Ω

  /** Normalised operating offset from fs, in units of (fp − fs). */
  const [u, setU] = useState(0.55);

  const LmH = Lm * 1e-3;
  const CmF = Cm * 1e-15;
  const C0F = C0 * 1e-12;
  const ws = 1 / Math.sqrt(LmH * CmF);
  const fs = ws / (2 * Math.PI);
  const fp = fs * Math.sqrt(1 + CmF / C0F);
  const gap = fp - fs;
  const gapKHz = gap / 1000;
  const Q = (ws * LmH) / Rm;
  const A = 1 / (ws * C0F); // reactance of C0 at fs, in Ω

  /** Exact reactance of (Rm + jXm) in parallel with C0. */
  const reactance = (freq: number): number => {
    const w = 2 * Math.PI * freq;
    const Xm = w * LmH - 1 / (w * CmF);
    const Ac = 1 / (w * C0F);
    const den = Rm * Rm + (Xm - Ac) * (Xm - Ac);
    if (den === 0) return 0;
    return (Ac * (-Rm * Rm - Xm * Xm + Xm * Ac)) / den;
  };

  /* --- plot geometry --- */
  const xMin = -0.6 * gapKHz;
  const xMax = 1.8 * gapKHz;
  const yMaxK = niceCeil((2.6 * A) / 1000);
  const curvePts: [number, number][] = Array.from({ length: 321 }, (_, k) => {
    const xk = xMin + ((xMax - xMin) * k) / 320;
    const f = fs + xk * 1000;
    const xK = reactance(f) / 1000;
    const clamped = Math.max(-6 * yMaxK, Math.min(6 * yMaxK, xK));
    return [xk, clamped];
  });

  const fOp = fs + u * gap;
  const xOp = reactance(fOp);
  const xOpK = xOp / 1000;
  const markerY = clamp(xOpK, -yMaxK * 0.96, yMaxK * 0.96);
  const xTicks = [-0.5, 0, 0.5, 1, 1.5].map((m) => m * gapKHz);
  const yTicks = [-yMaxK, -yMaxK / 2, 0, yMaxK / 2, yMaxK];

  /* --- operating region --- */
  const mode: 'series' | 'parallel' | 'inductive' | 'capacitive' =
    Math.abs(u) < 0.035 ? 'series' : Math.abs(u - 1) < 0.035 ? 'parallel' : xOp > 0 ? 'inductive' : 'capacitive';

  const modeLabel =
    mode === 'series'
      ? L('串联谐振 fs', 'Series resonance fs', '直列共振 fs', '직렬 공진 fs')
      : mode === 'parallel'
        ? L('并联谐振 fp', 'Parallel resonance fp', '並列共振 fp', '병렬 공진 fp')
        : mode === 'inductive'
          ? L('感性（X > 0）', 'Inductive (X > 0)', '誘導性（X > 0）', '유도성 (X > 0)')
          : L('容性（X < 0）', 'Capacitive (X < 0)', '容量性（X < 0）', '용량성 (X < 0)');

  const modeTone = mode === 'series' ? 'warn' : mode === 'parallel' ? 'info' : mode === 'inductive' ? 'good' : 'neutral';

  /* --- readouts --- */
  const [fsv, fsu] = splitFreq(fs);
  const [fpv, fpu] = splitFreq(fp);
  const [qv, qu] = splitQ(Q);
  const [xv, xu] = splitX(xOp);

  const resetAll = () => {
    setLm(10);
    setCm(20);
    setC0(5);
    setRm(20);
    setU(0.55);
  };

  const fPresets: { u: number; label: string }[] = [
    { u: 0, label: L('fs 点', 'at fs', 'fs 点', 'fs 지점') },
    { u: 0.5, label: L('中点', 'midpoint', '中点', '중간점') },
    { u: 0.92, label: L('近 fp', 'near fp', 'fp 近傍', 'fp 근처') },
  ];

  return (
    <div className="space-y-5">
      <LabFrame className="bg-[#fbfaf6]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-current/10 text-current-dark">
              <Gem size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
                {L('石英晶体谐振器', 'Quartz Crystal Resonator', '水晶振動子', '수정 크리스털 공진기')}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-ink/55">
                {L(
                  '调节等效电路参数，观察串联谐振 fs、并联谐振 fp 与超高的品质因数 Q。',
                  "Tune the equivalent circuit to explore series resonance fs, parallel resonance fp, and the crystal's extremely high Q.",
                  '等価回路の定数を変えて、直列共振 fs・並列共振 fp・非常に高い Q 値を観察します。',
                  '등가 회로 파라미터를 조절하며 직렬 공진 fs, 병렬 공진 fp, 매우 높은 Q 값을 확인하세요.',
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
          {/* ---------------- Left: circuit + curve ---------------- */}
          <div className="space-y-4 lg:col-span-7">
            {/* Equivalent circuit */}
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fffdf8]">
              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 pt-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
                  </span>
                  {L('等效电路', 'Equivalent circuit', '等価回路', '등가 회로')}
                </span>
                <StatusPill tone="neutral">
                  {L('石英晶体模型', 'Quartz crystal model', '水晶振動子モデル', '수정 크리스털 모델')}
                </StatusPill>
              </div>

              <div className="dot-grid relative mt-2 bg-[#fffdf8]">
                <svg
                  viewBox="0 0 460 296"
                  className="relative block h-auto w-full"
                  role="img"
                  aria-label={L('石英晶体等效电路图', 'Quartz crystal equivalent circuit', '水晶振動子の等価回路図', '수정 크리스털 등가 회로도')}
                >
                  <defs>
                    <filter id={`${uid}-blur`} x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="9" />
                    </filter>
                    <style>{`@keyframes xtal-pulse { 0%, 100% { opacity: 0.08; } 50% { opacity: 0.24; } }`}</style>
                  </defs>

                  {/* quartz badge glow */}
                  <rect
                    x="196"
                    y="102"
                    width="72"
                    height="108"
                    rx="18"
                    fill="#0b7d79"
                    filter={`url(#${uid}-blur)`}
                    style={{ animation: 'xtal-pulse 3.4s ease-in-out infinite' }}
                  />

                  {/* rails + terminals */}
                  <g fill="none" stroke="#233746" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M 88 74 H 372" />
                    <path d="M 88 238 H 372" />
                    <path d="M 88 74 V 238" />
                    <path d="M 372 74 V 238" />
                    <path d="M 30 156 H 88" />
                    <path d="M 372 156 H 430" />
                  </g>
                  <circle cx="30" cy="156" r="5" fill="#0c1a26" />
                  <circle cx="430" cy="156" r="5" fill="#0c1a26" />
                  <text x="30" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="rgba(12,26,38,0.45)" fontFamily="'JetBrains Mono Variable', monospace">
                    1
                  </text>
                  <text x="430" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="rgba(12,26,38,0.45)" fontFamily="'JetBrains Mono Variable', monospace">
                    2
                  </text>

                  {/* branch captions */}
                  <text x="176" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#c84016">
                    {L('动态支路', 'Motional', '動的支路', '모션 가지')}
                  </text>
                  <text x="296" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#075b58">
                    {L('静态支路', 'Static C0', '静的支路', '정적 가지')}
                  </text>

                  {/* ---------- motional branch (x = 176) ---------- */}
                  <g fill="none" stroke="#ee5b2b" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M 176 74 V 86" />
                    {/* Lm coil */}
                    <path d="M 176 86 a 5 5 0 0 1 0 10 a 5 5 0 0 1 0 10 a 5 5 0 0 1 0 10 a 5 5 0 0 1 0 10" />
                    <path d="M 176 126 V 136" />
                    {/* Rm zigzag */}
                    <path d="M 176 136 v 2 l -8 4 l 16 5.5 l -16 5.5 l 16 5.5 l -16 5.5 l 8 4 v 2" />
                    <path d="M 176 170 V 188" />
                    {/* Cm plates */}
                    <path d="M 160 188 H 192" strokeWidth="3.4" />
                    <path d="M 160 204 H 192" strokeWidth="3.4" />
                    <path d="M 176 204 V 238" />
                  </g>
                  <text x="156" y="102" textAnchor="end" fontSize="11" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    Lm
                  </text>
                  <text x="156" y="116" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">
                    {Lm} mH
                  </text>
                  <text x="156" y="148" textAnchor="end" fontSize="11" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    Rm
                  </text>
                  <text x="156" y="162" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">
                    {Rm} Ω
                  </text>
                  <text x="156" y="194" textAnchor="end" fontSize="11" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    Cm
                  </text>
                  <text x="156" y="208" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">
                    {Cm} fF
                  </text>

                  {/* ---------- static branch C0 (x = 296) ---------- */}
                  <g fill="none" stroke="#0b7d79" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M 296 74 V 140" />
                    <path d="M 276 142 H 316" strokeWidth="3.4" />
                    <path d="M 276 158 H 316" strokeWidth="3.4" />
                    <path d="M 296 158 V 238" />
                  </g>
                  <text x="322" y="145" textAnchor="start" fontSize="11" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    C0
                  </text>
                  <text x="322" y="160" textAnchor="start" fontSize="10.5" fontWeight="600" fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">
                    {C0} pF
                  </text>

                  {/* ---------- decorative quartz glyph ---------- */}
                  <g opacity="0.92">
                    <rect x="204" y="114" width="56" height="86" rx="13" fill="rgba(11,125,121,0.07)" stroke="rgba(11,125,121,0.22)" />
                    <line x1="212" y1="157" x2="218" y2="157" stroke="#0b7d79" strokeWidth="2" strokeLinecap="round" />
                    <line x1="246" y1="157" x2="252" y2="157" stroke="#0b7d79" strokeWidth="2" strokeLinecap="round" />
                    <line x1="218" y1="132" x2="218" y2="182" stroke="#0b7d79" strokeWidth="2.6" strokeLinecap="round" />
                    <line x1="246" y1="132" x2="246" y2="182" stroke="#0b7d79" strokeWidth="2.6" strokeLinecap="round" />
                    <rect x="225" y="124" width="14" height="66" rx="3.5" fill="#e3f4f2" stroke="#0b7d79" strokeWidth="2" />
                    <text x="232" y="216" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="rgba(12,26,38,0.45)">
                      {L('石英晶片', 'quartz', '水晶片', '수정편')}
                    </text>
                  </g>
                </svg>
              </div>

              <div className="px-3 pb-3">
                <div className="rounded-xl border border-ink/10 bg-white/75 px-3.5 py-2.5 text-center font-mono text-[11px] leading-relaxed text-ink/70">
                  Z(ω) = [ R<sub>m</sub> + jωL<sub>m</sub> + 1/(jωC<sub>m</sub>) ] ∥ 1/(jωC<sub>0</sub>)
                </div>
              </div>
            </div>

            {/* Reactance plot */}
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                <div>
                  <div className="text-xs font-semibold text-ink/70">
                    {L('电抗–频率特性 X(f)', 'Reactance vs. Frequency X(f)', 'リアクタンス–周波数特性 X(f)', '리액턴스-주파수 특성 X(f)')}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-ink/45">
                    fs = 1/(2π√(LmCm)) · fp ≈ fs√(1 + Cm/C0)
                  </div>
                </div>
                <div className="rounded-full border border-ink/10 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-ink/70">
                  f_op = {fmtFreq(fOp)} <span className="text-ink/35">·</span>{' '}
                  <span className={xOp >= 0 ? 'text-signal-dark' : 'text-current-dark'}>X = {fmtX(xOp)}</span>
                </div>
              </div>

              <Plot
                width={520}
                height={268}
                xDomain={[xMin, xMax]}
                yDomain={[-yMaxK, yMaxK]}
                xTicks={xTicks}
                yTicks={yTicks}
                series={[{ points: curvePts, color: '#ee5b2b', width: 2.6 }]}
                vLines={[
                  { value: 0, color: '#ee5b2b', label: 'fs' },
                  { value: gapKHz, color: '#0b7d79', label: 'fp' },
                ]}
                markers={[{ x: u * gapKHz, y: markerY, color: '#0c1a26', r: 5, ring: true }]}
                xLabel={L('频率偏移 f − fs (kHz)', 'Frequency offset f − fs (kHz)', '周波数偏移 f − fs (kHz)', '주파수 오프셋 f − fs (kHz)')}
                yLabel={L('电抗 X (kΩ)', 'Reactance X (kΩ)', 'リアクタンス X (kΩ)', '리액턴스 X (kΩ)')}
              />

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 rounded bg-signal" />
                  {L('X(f) 曲线', 'X(f) curve', 'X(f) 曲線', 'X(f) 곡선')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-signal" />
                  {L('fs 串联谐振', 'fs series resonance', 'fs 直列共振', 'fs 직렬 공진')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-current" />
                  {L('fp 并联谐振', 'fp parallel resonance', 'fp 並列共振', 'fp 병렬 공진')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-ink" />
                  {L('工作点', 'Operating point', '動作点', '동작점')}
                </span>
              </div>

              {/* Operating-frequency control */}
              <div className="mt-3 rounded-xl border border-ink/10 bg-[#fbfaf6] px-3.5 pb-3 pt-3.5">
                <Slider
                  label={L('工作频率偏移 f − fs', 'Operating frequency offset f − fs', '動作周波数のずれ f − fs', '동작 주파수 오프셋 f − fs')}
                  value={u * gapKHz}
                  min={-0.5 * gapKHz}
                  max={1.5 * gapKHz}
                  step={gapKHz / 200}
                  unit="kHz"
                  digits={2}
                  color="volt"
                  onChange={(v) => setU(clamp(v / gapKHz, -0.5, 1.5))}
                />
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                    {L('快速定位', 'Jump to', 'クイック移動', '빠른 이동')}
                  </span>
                  {fPresets.map((p) => (
                    <button
                      key={p.u}
                      type="button"
                      onClick={() => setU(p.u)}
                      className={cn(
                        'rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold transition',
                        Math.abs(u - p.u) < 0.02
                          ? 'border-ink bg-ink text-paper-50'
                          : 'border-ink/12 bg-white text-ink/60 hover:border-ink/30 hover:text-ink',
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-ink/45">
                  {L(
                    `滑杆范围 fs − 0.5(fp−fs) ～ fs + 1.5(fp−fs)；当前 f_op = ${fmtFreq(fOp)}，${modeLabel}。`,
                    `Slider spans fs − 0.5(fp−fs) to fs + 1.5(fp−fs); current f_op = ${fmtFreq(fOp)}, ${modeLabel}.`,
                    `スライダー範囲は fs − 0.5(fp−fs) ～ fs + 1.5(fp−fs)。現在の f_op = ${fmtFreq(fOp)}（${modeLabel}）。`,
                    `슬라이더 범위는 fs − 0.5(fp−fs) ~ fs + 1.5(fp−fs), 현재 f_op = ${fmtFreq(fOp)} (${modeLabel}).`,
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* ---------------- Right: parameters + readouts ---------------- */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
              <PanelTitle>{L('等效电路参数', 'Equivalent-circuit parameters', '等価回路定数', '등가 회로 파라미터')}</PanelTitle>
              <div className="space-y-4">
                <Slider
                  label={L('动态电感 Lm', 'Motional inductance Lm', '動的インダクタンス Lm', '모션 인덕턴스 Lm')}
                  value={Lm}
                  min={1}
                  max={100}
                  step={0.5}
                  unit="mH"
                  digits={1}
                  color="signal"
                  onChange={setLm}
                />
                <Slider
                  label={L('动态电容 Cm', 'Motional capacitance Cm', '動的容量 Cm', '모션 커패시턴스 Cm')}
                  value={Cm}
                  min={5}
                  max={100}
                  step={1}
                  unit="fF"
                  digits={0}
                  color="signal"
                  onChange={setCm}
                />
                <Slider
                  label={L('静态电容 C0', 'Static capacitance C0', '並列容量 C0', '정적 커패시턴스 C0')}
                  value={C0}
                  min={1}
                  max={10}
                  step={0.5}
                  unit="pF"
                  digits={1}
                  color="teal"
                  onChange={setC0}
                />
                <Slider
                  label={L('动态电阻 Rm', 'Motional resistance Rm', '動的抵抗 Rm', '모션 저항 Rm')}
                  value={Rm}
                  min={10}
                  max={200}
                  step={1}
                  unit="Ω"
                  digits={0}
                  color="logic"
                  onChange={setRm}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Readout
                label={L('串联谐振 fs', 'Series resonance fs', '直列共振 fs', '직렬 공진 fs')}
                value={fsv}
                unit={fsu}
                tone="signal"
                hint="fs = 1/(2π√(LmCm))"
              />
              <Readout
                label={L('并联谐振 fp', 'Parallel resonance fp', '並列共振 fp', '병렬 공진 fp')}
                value={fpv}
                unit={fpu}
                tone="teal"
                hint="fp ≈ fs√(1 + Cm/C0)"
              />
              <Readout
                label={L('品质因数 Q', 'Quality factor Q', '品質因数 Q', '품질 계수 Q')}
                value={qv}
                unit={qu}
                tone="ink"
                hint="Q = ωsLm / Rm"
              />
              <Readout
                label={L('工作点电抗 X', 'Reactance at f_op', '動作点のリアクタンス X', '동작점 리액턴스 X')}
                value={xv}
                unit={xu}
                tone={xOp >= 0 ? 'signal' : 'teal'}
                hint={modeLabel}
              />
            </div>

            <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-ink/70">
                  {L('两个谐振频率的间隔', 'Spacing of the two resonances', '2つの共振周波数の間隔', '두 공진 주파수의 간격')}
                </span>
                <StatusPill tone={modeTone}>{modeLabel}</StatusPill>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-xl border border-ink/10 bg-[#fbfaf6] px-3 py-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                    {L('fp − fs', 'fp − fs', 'fp − fs', 'fp − fs')}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-ink">{sig(gap / 1000, 4)} kHz</div>
                </div>
                <div className="rounded-xl border border-ink/10 bg-[#fbfaf6] px-3 py-2">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                    {L('相对间隔', 'Relative spacing', '相対間隔', '상대 간격')}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-bold text-ink">
                    {((gap / fs) * 1e6).toLocaleString(undefined, { maximumFractionDigits: 0 })} ppm
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-ink/55">
                {L(
                  'fs 与 fp 只相差约万分之几到千分之几。fs 处电抗过零（串联谐振）；fp 处电抗趋于无穷（并联谐振）；两者之间晶体呈感性，是并联型振荡器的工作区。',
                  'fs and fp differ by only a fraction of a percent. X crosses zero at fs (series resonance) and blows up at fp (parallel resonance); between them the crystal is inductive — the region where parallel-mode oscillators operate.',
                  'fs と fp の差は 0.0数％～0.1％程度しかありません。fs でリアクタンスがゼロ（直列共振）、fp で無限大（並列共振）になり、その間では誘導性を示します。ここが並列発振回路の動作領域です。',
                  'fs와 fp의 차이는 0.0몇 %~0.1% 수준에 불과합니다. fs에서 리액턴스가 0(직렬 공진), fp에서 무한대(병렬 공진)가 되며 그 사이에서 수정은 유도성을 띱니다. 이 구간이 병렬형 발진기의 동작 영역입니다.',
                )}
              </p>
            </div>
          </div>
        </div>
      </LabFrame>

      {/* ============================================================ */}
      {/* Explanation panel                                            */}
      {/* ============================================================ */}
      <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fbfaf6] shadow-card">
        <div className="grid lg:grid-cols-12">
          {/* dark intro */}
          <div className="blueprint relative overflow-hidden p-5 sm:p-6 lg:col-span-5">
            <span className="eyebrow-light">
              <Gem size={13} />
              {L('为什么是石英？', 'Why quartz?', 'なぜ水晶なのか？', '왜 수정일까요?')}
            </span>
            <h3 className="mt-2.5 font-display text-2xl font-bold leading-tight text-paper-50">
              {L(
                '一块会振动的石头，定义了现代时间。',
                'A tiny vibrating stone that keeps modern time.',
                '小さな振動する石が、現代の時刻を刻む。',
                '작은 진동하는 돌이 현대의 시간을 만듭니다.',
              )}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/70">
              {L(
                '石英晶体（SiO₂）具有压电效应：加电压会机械形变，形变又会产生电压。把电场与机械振动耦合起来，就得到了品质因数极高的谐振器。',
                'Quartz (SiO₂) is piezoelectric: apply a voltage and it flexes; flex it and it generates a voltage. Coupling the electric field to a mechanical vibration yields a resonator with an extraordinarily high quality factor.',
                '水晶（SiO₂）は圧電効果を持ちます。電圧をかけるとひずみ、ひずませると電圧が生じます。電界と機械振動を結びつけることで、非常に高い品質因数をもつ共振器になります。',
                '수정(SiO₂)은 압전 효과가 있어 전압을 가하면 변형되고, 변형시키면 전압이 발생합니다. 전기장과 기계적 진동을 결합하면 품질 계수가 매우 높은 공진기가 됩니다.',
              )}
            </p>

            <svg viewBox="0 0 260 96" className="mt-5 h-auto w-full" aria-hidden="true">
              <defs>
                <linearGradient id={`${uid}-quartz`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f6c453" />
                  <stop offset="50%" stopColor="#16a39d" />
                  <stop offset="100%" stopColor="#3d5bd9" />
                </linearGradient>
              </defs>
              <path d={DECO_WAVE} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="12" y1="40" x2="86" y2="40" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="174" y1="40" x2="248" y2="40" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="86" y1="12" x2="86" y2="68" stroke="#16a39d" strokeWidth="4" strokeLinecap="round" />
              <line x1="174" y1="12" x2="174" y2="68" stroke="#16a39d" strokeWidth="4" strokeLinecap="round" />
              <rect x="104" y="16" width="52" height="48" rx="7" fill={`url(#${uid}-quartz)`} fillOpacity="0.22" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
              <path d="M 116 56 L 130 24 L 144 56 M 130 24 V 62" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="198" cy="18" r="2" fill="#f6c453" />
              <circle cx="64" cy="20" r="1.6" fill="#f6c453" opacity="0.8" />
              <circle cx="214" cy="62" r="1.5" fill="#16a39d" />
              <text x="130" y="12" textAnchor="middle" fontSize="10" fontWeight="600" fill="rgba(255,255,255,0.45)" fontFamily="'JetBrains Mono Variable', monospace">
                32.768 kHz
              </text>
            </svg>
          </div>

          {/* facts */}
          <div className="space-y-3 p-5 sm:p-6 lg:col-span-7">
            {[
              {
                title: L(
                  '机械谐振，而不是普通 LC 振荡',
                  'A mechanical resonator, not an LC tank',
                  'LC 発振器ではなく、機械共振',
                  '일반 LC 탱크가 아닌 기계 공진',
                ),
                text: L(
                  '动态支路 Lm–Cm–Rm 描述的是石英晶片的机械振动：质量对应 Lm，弹性对应 Cm，摩擦损耗对应 Rm。它本质上是「声学」谐振器，因此频率极其稳定。',
                  'The motional branch Lm–Cm–Rm models the mechanical vibration of the quartz blank: mass ↔ Lm, stiffness ↔ Cm, friction ↔ Rm. It is fundamentally an acoustic resonator, which is why its frequency is so stable.',
                  '動的支路 Lm–Cm–Rm は水晶片の機械振動を表します。質量が Lm、ばね性が Cm、摩擦損失が Rm に対応します。本質的に「音響」共振器であるため、周波数が極めて安定します。',
                  '모션 가지 Lm–Cm–Rm은 수정편의 기계적 진동을 나타냅니다. 질량은 Lm, 강성은 Cm, 마찰 손실은 Rm에 해당합니다. 본질적으로 음향 공진기이므로 주파수가 매우 안정적입니다.',
                ),
              },
              {
                title: L(
                  '极高的品质因数 Q',
                  'An extraordinarily high Q',
                  'きわめて高い品質因数 Q',
                  '매우 높은 품질 계수 Q',
                ),
                text: L(
                  'Lm 很大（mH 级）、Cm 极小（fF 级）、Rm 很小，使 Q = ωsLm/Rm 轻松达到 10⁴～10⁶，远高于普通 LC 回路的 10² 量级——频率选择性极强，振荡频率几乎只由晶片决定。',
                  'Huge Lm (mH), tiny Cm (fF), and small Rm push Q = ωsLm/Rm to 10⁴–10⁶ — orders of magnitude above a typical LC tank (≈10²). The resonance is razor sharp, so the oscillation frequency is set almost entirely by the crystal.',
                  '大きな Lm（mH 級）、極小の Cm（fF 級）、小さな Rm により、Q = ωsLm/Rm は 10⁴～10⁶ に達し、通常の LC 回路（10² 程度）をはるかに超えます。共振が非常に鋭く、発振周波数はほぼ水晶だけで決まります。',
                  '큰 Lm(mH급), 극히 작은 Cm(fF급), 작은 Rm 덕분에 Q = ωsLm/Rm은 10⁴~10⁶에 이르러 일반 LC 회로(약 10²)보다 훨씬 큽니다. 공진이 매우 날카로워 발진 주파수가 거의 수정에 의해 결정됩니다.',
                ),
              },
              {
                title: L(
                  '两个谐振点，两种用法',
                  'Two resonances, two ways to use it',
                  '2つの共振点と2つの使い方',
                  '두 공진점, 두 가지 활용',
                ),
                text: L(
                  'fs 为串联谐振（X ≈ 0，阻抗最小），常用于串联型振荡器；fs 与 fp 之间晶体呈感性，可等效为电感，配合负载电容构成并联谐振振荡器；fp 以上呈容性。',
                  'At fs the crystal is in series resonance (X ≈ 0, minimum impedance), used in series-mode oscillators. Between fs and fp it behaves inductively, so it can replace an inductor together with load capacitors in a parallel-mode oscillator. Above fp it is capacitive.',
                  'fs は直列共振（X ≈ 0、インピーダンス最小）で、直列発振回路に使われます。fs と fp の間では誘導性を示し、負荷容量と組み合わせて並列発振回路のインダクタとして働きます。fp より上では容量性になります。',
                  'fs는 직렬 공진(X ≈ 0, 임피던스 최소)으로 직렬형 발진기에 쓰입니다. fs와 fp 사이에서 수정은 유도성을 띠어 부하 커패시터와 함께 병렬형 발진기의 인덕터 역할을 합니다. fp 이상에서는 용량성입니다.',
                ),
              },
            ].map((fact, i) => (
              <div key={i} className="flex gap-3 rounded-2xl border border-ink/10 bg-white/70 p-3.5 sm:p-4">
                <span
                  className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold',
                    i === 0 && 'bg-signal/10 text-signal-dark',
                    i === 1 && 'bg-volt/20 text-volt-dark',
                    i === 2 && 'bg-current/10 text-current-dark',
                  )}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold leading-snug text-ink">{fact.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-ink/60">{fact.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
