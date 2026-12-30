import { useId, useState, type ReactNode } from 'react';
import { CircleDot, Flame, RotateCcw, ShieldCheck, Zap } from 'lucide-react';
import { Plot } from '../components/lab/Plot';
import { LabFrame, Readout, Segmented, Slider, StatusPill, Toggle } from '../components/lab/ui';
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

function splitOhm(r: number): [string, string] {
  if (r >= 1e6) return [sig(r / 1e6, 3), 'MΩ'];
  if (r >= 1e3) return [sig(r / 1e3, 3), 'kΩ'];
  return [sig(r, 3), 'Ω'];
}

function fmtOhm(r: number): string {
  const [n, u] = splitOhm(r);
  return `${n} ${u}`;
}

function splitI(i: number): [string, string] {
  const a = Math.abs(i);
  if (a >= 1) return [sig(i, 3), 'A'];
  if (a >= 1e-3) return [sig(i * 1e3, 3), 'mA'];
  if (a >= 1e-6) return [sig(i * 1e6, 3), 'µA'];
  return ['0', 'mA'];
}

function fmtI(i: number): string {
  const [n, u] = splitI(i);
  return `${n} ${u}`;
}

function splitP(p: number): [string, string] {
  const a = Math.abs(p);
  if (a >= 1) return [sig(p, 3), 'W'];
  if (a >= 1e-3) return [sig(p * 1e3, 3), 'mW'];
  if (a >= 1e-6) return [sig(p * 1e6, 3), 'µW'];
  return ['0', 'mW'];
}

function fmtP(p: number): string {
  const [n, u] = splitP(p);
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
/* Colour-code data                                                    */
/* ------------------------------------------------------------------ */

const COLORS = {
  black: { hex: '#1b1e23', zh: '黑', en: 'Black', ja: '黒', ko: '검정' },
  brown: { hex: '#7b4a22', zh: '棕', en: 'Brown', ja: '茶', ko: '갈색' },
  red: { hex: '#d63a2c', zh: '红', en: 'Red', ja: '赤', ko: '빨강' },
  orange: { hex: '#ee8620', zh: '橙', en: 'Orange', ja: '橙', ko: '주황' },
  yellow: { hex: '#f1c62d', zh: '黄', en: 'Yellow', ja: '黄', ko: '노랑' },
  green: { hex: '#2f8f4f', zh: '绿', en: 'Green', ja: '緑', ko: '초록' },
  blue: { hex: '#2f5fc4', zh: '蓝', en: 'Blue', ja: '青', ko: '파랑' },
  violet: { hex: '#7c4bb8', zh: '紫', en: 'Violet', ja: '紫', ko: '보라' },
  gray: { hex: '#8a8e95', zh: '灰', en: 'Gray', ja: '灰', ko: '회색' },
  white: { hex: '#f7f3ea', zh: '白', en: 'White', ja: '白', ko: '흰색' },
  gold: { hex: '#c9a03a', zh: '金', en: 'Gold', ja: '金', ko: '금색' },
  silver: { hex: '#b3b8be', zh: '银', en: 'Silver', ja: '銀', ko: '은색' },
} as const;

type ColorId = keyof typeof COLORS;

/** Index = digit value (black = 0 … white = 9). */
const DIGIT_IDS: ColorId[] = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white'];
const DIGIT1_IDS: ColorId[] = DIGIT_IDS.slice(1);

const MULTIPLIERS: { id: ColorId; exp: number }[] = [
  { id: 'gold', exp: -1 },
  { id: 'silver', exp: -2 },
  { id: 'black', exp: 0 },
  { id: 'brown', exp: 1 },
  { id: 'red', exp: 2 },
  { id: 'orange', exp: 3 },
  { id: 'yellow', exp: 4 },
  { id: 'green', exp: 5 },
  { id: 'blue', exp: 6 },
  { id: 'violet', exp: 7 },
];

const MULT_TEXT: Record<number, string> = {
  [-2]: '×0.01',
  [-1]: '×0.1',
  0: '×1',
  1: '×10',
  2: '×100',
  3: '×1k',
  4: '×10k',
  5: '×100k',
  6: '×1M',
  7: '×10M',
};

const E24 = [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91];
const E24_DECADES = [-1, 0, 1, 2, 3, 4, 5, 6];

const R_PRESETS = [100, 470, 1000, 4700, 10000];
const RATINGS = [0.25, 0.5, 1, 2];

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

export default function ResistorLab(_props: LabProps) {
  const L = useL();
  const uid = useId().replace(/:/g, '');

  /* --- Ohm's law bench --- */
  const [V, setV] = useState(12);
  const [R1, setR1] = useState(1000);
  const [series, setSeries] = useState(false);
  const [R2, setR2] = useState(470);
  const [rating, setRating] = useState(0.25);

  /* --- colour code explorer --- */
  const [c1, setC1] = useState<ColorId>('yellow');
  const [c2, setC2] = useState<ColorId>('violet');
  const [mIdx, setMIdx] = useState(4); // red ×100
  const [codeMode, setCodeMode] = useState<'pick' | 'value'>('pick');

  /* --- derived electrical values --- */
  const Rtot = series ? R1 + R2 : R1;
  const I = V / Rtot;
  const P = V * I;
  const UR1 = I * R1;
  const pR1 = I * I * R1;
  const pR2 = series ? I * I * R2 : 0;
  const heatPower = Math.max(pR1, pR2);
  const hotName = pR1 >= pR2 ? 'R₁' : 'R₂';
  const load = heatPower / rating;
  const over = load > 1.00001;
  const rTotName = L('R总', 'Rtotal', 'R総', 'R_total');

  const [iv, iu] = splitI(I);
  const [pv, pu] = splitP(P);
  const [rv, ru] = splitOhm(Rtot);
  const [urv, uru] = splitOhm(UR1);

  /* --- I–V plot --- */
  const iUnitIsMa = 24 / Rtot < 1;
  const iScale = iUnitIsMa ? 1000 : 1;
  const iAxisUnit = iUnitIsMa ? 'mA' : 'A';
  const yMax = niceCeil((24 / Rtot) * iScale);
  const ivLine: [number, number][] = [
    [0, 0],
    [24, (24 / Rtot) * iScale],
  ];
  const ivMarker: [number, number] = [V, I * iScale];

  /* --- schematic animation --- */
  const flowBasis = clamp(I / 0.15, 0, 1);
  const flowDur = clamp(0.42 / Math.sqrt(flowBasis + 0.06), 0.2, 2.4);
  const dotOpacity = I < 1e-7 ? 0 : clamp(0.35 + 0.65 * Math.sqrt(flowBasis), 0.35, 1);
  const r1Cx = series ? 158 : 220;
  const r2Cx = 296;

  /* --- colour code derived --- */
  const d1 = DIGIT_IDS.indexOf(c1);
  const d2 = DIGIT_IDS.indexOf(c2);
  const mult = MULTIPLIERS[mIdx];
  const multColor = mult.id;
  const codedR = (d1 * 10 + d2) * 10 ** mult.exp;
  const e24Key =
    E24.includes(d1 * 10 + d2) && mult.exp >= -1 && mult.exp <= 6 ? `${d1 * 10 + d2}-${mult.exp}` : '';

  const colorName = (id: ColorId) => {
    const c = COLORS[id];
    return L(c.zh, c.en, c.ja, c.ko);
  };
  const colorWord = (id: ColorId) => {
    const c = COLORS[id];
    return L(`${c.zh}色`, c.en, c.ja, c.ko);
  };

  const resetCode = () => {
    setC1('yellow');
    setC2('violet');
    setMIdx(4);
    setCodeMode('pick');
  };

  const resetAll = () => {
    setV(12);
    setR1(1000);
    setSeries(false);
    setR2(470);
    setRating(0.25);
    resetCode();
  };

  const ratingLabel = (w: number) => (w === 0.25 ? '¼ W' : w === 0.5 ? '½ W' : `${w} W`);

  const pickE24 = (key: string) => {
    if (!key) return;
    const [baseStr, expStr] = key.split('-');
    const base = Number(baseStr);
    const exp = Number(expStr);
    const nd1 = Math.floor(base / 10);
    const nd2 = base % 10;
    const found = MULTIPLIERS.findIndex((m) => m.exp === exp);
    if (nd1 < 1 || nd1 > 9 || nd2 < 0 || nd2 > 9 || found < 0) return;
    setC1(DIGIT_IDS[nd1]);
    setC2(DIGIT_IDS[nd2]);
    setMIdx(found);
  };

  /* --- resistor illustration data --- */
  const bandFill = (id: ColorId) =>
    id === 'gold' ? `url(#${uid}-gold)` : id === 'silver' ? `url(#${uid}-silver)` : COLORS[id].hex;

  const bands: { x: number; id: ColorId; fill: string; label: string }[] = [
    { x: 166, id: c1, fill: bandFill(c1), label: String(d1) },
    { x: 200, id: c2, fill: bandFill(c2), label: String(d2) },
    { x: 238, id: multColor, fill: bandFill(multColor), label: MULT_TEXT[mult.exp] },
    { x: 288, id: 'gold', fill: bandFill('gold'), label: '±5%' },
  ];

  const factorText = mult.exp >= 0 ? (10 ** mult.exp).toLocaleString('en-US') : String(10 ** mult.exp);

  const swatchButton = (id: ColorId, selected: boolean, onPick: () => void) => (
    <button
      key={id}
      type="button"
      onClick={onPick}
      aria-pressed={selected}
      aria-label={colorWord(id)}
      title={`${colorName(id)}${DIGIT_IDS.includes(id) ? ` · ${DIGIT_IDS.indexOf(id)}` : ''}`}
      className={cn(
        'h-7 w-7 rounded-full shadow-sm ring-1 ring-ink/20 transition-all duration-150',
        selected
          ? 'scale-110 ring-2 ring-ink ring-offset-2 ring-offset-[#fbfaf6]'
          : 'hover:scale-110 hover:ring-ink/45',
      )}
      style={{
        background:
          id === 'gold'
            ? 'linear-gradient(145deg,#f1d37a,#c9a03a 55%,#8f6b1d)'
            : id === 'silver'
              ? 'linear-gradient(145deg,#e7eaee,#b3b8be 55%,#7f858c)'
              : COLORS[id].hex,
      }}
    />
  );

  return (
    <div className="space-y-5">
      {/* ============================================================ */}
      {/* Ohm's law bench                                              */}
      {/* ============================================================ */}
      <LabFrame className="bg-[#fbfaf6]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal-dark">
              <Zap size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
                {L('欧姆定律实验台', "Ohm's Law Bench", 'オームの法則ラボ', '옴의 법칙 실험대')}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-ink/55">
                {L(
                  '拖动电压与电阻，实时观察电流、功率与发热。',
                  'Drag voltage and resistance to watch current, power, and heat respond live.',
                  '電圧と抵抗を動かし、電流・電力・発熱の変化をリアルタイムで観察。',
                  '전압과 저항을 움직이며 전류·전력·발열 변화를 실시간으로 확인하세요.',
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
          {/* ---------------- Left: schematic + plot ---------------- */}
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
                {over ? (
                  <StatusPill tone="bad">
                    <Flame size={12} />
                    {L('超过额定功率', 'Over rated power', '定格電力超過', '정격 전력 초과')}
                  </StatusPill>
                ) : (
                  <StatusPill tone="good">
                    <ShieldCheck size={12} />
                    {L('工作安全', 'Safe', '安全', '안전')}
                  </StatusPill>
                )}
              </div>

              <div className="dot-grid relative mt-2 bg-[#fffdf8]">
                <svg viewBox="0 0 460 276" className="relative block h-auto w-full" role="img" aria-label={L('欧姆定律电路图', "Ohm's law circuit", 'オームの法則の回路図', '옴의 법칙 회로도')}>
                  <defs>
                    <filter id={`${uid}-blur`} x="-60%" y="-80%" width="220%" height="260%">
                      <feGaussianBlur stdDeviation="10" />
                    </filter>
                    <style>{`@keyframes res-flow { to { stroke-dashoffset: -60; } }
                      @keyframes res-halo { 0%, 100% { opacity: 0.45; } 50% { opacity: 0.85; } }`}</style>
                  </defs>

                  {/* base wires (battery gap on the left branch) */}
                  <path
                    d="M 74 130 V 78 Q 74 64 88 64 H 386 Q 400 64 400 78 V 210 Q 400 224 386 224 H 88 Q 74 224 74 210 V 146"
                    fill="none"
                    stroke="#233746"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* animated current dots */}
                  {dotOpacity > 0 && (
                    <path
                      d="M 88 64 H 386 Q 400 64 400 78 V 210 Q 400 224 386 224 H 88 Q 74 224 74 210 V 78 Q 74 64 88 64 Z"
                      fill="none"
                      stroke="#ee5b2b"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeDasharray="0.1 29.9"
                      opacity={dotOpacity}
                      style={{ animation: `res-flow ${flowDur}s linear infinite` }}
                    />
                  )}

                  {/* battery mask + symbols */}
                  <rect x="46" y="120" width="58" height="34" rx="8" fill="#fffdf8" />
                  <line x1="50" y1="130" x2="98" y2="130" stroke="#0c1a26" strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="60" y1="146" x2="88" y2="146" stroke="#0c1a26" strokeWidth="5.5" strokeLinecap="round" />
                  <text x="42" y="127" textAnchor="end" fontSize="13" fontWeight="700" fill="#a56f0b">
                    +
                  </text>
                  <text x="43" y="152" textAnchor="end" fontSize="14" fontWeight="700" fill="#4f6272">
                    −
                  </text>
                  <text x="92" y="120" fontSize="11.5" fontWeight="700" fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
                    V = <tspan fill="#a56f0b">{sig(V, 3)} V</tspan>
                  </text>

                  {/* resistor masks */}
                  <rect x={r1Cx - 52} y="42" width="104" height="48" rx="10" fill="#fffdf8" />
                  {series && <rect x={r2Cx - 52} y="42" width="104" height="48" rx="10" fill="#fffdf8" />}

                  {/* heat halos */}
                  {pR1 > 0 && (
                    <ellipse
                      cx={r1Cx}
                      cy="64"
                      rx="56"
                      ry="24"
                      fill="#ee5b2b"
                      filter={`url(#${uid}-blur)`}
                      opacity={clamp(pR1 / rating, 0, 1.35) * 0.55}
                      style={pR1 > rating ? { animation: 'res-halo 1.1s ease-in-out infinite' } : undefined}
                    />
                  )}
                  {series && pR2 > 0 && (
                    <ellipse
                      cx={r2Cx}
                      cy="64"
                      rx="56"
                      ry="24"
                      fill="#ee5b2b"
                      filter={`url(#${uid}-blur)`}
                      opacity={clamp(pR2 / rating, 0, 1.35) * 0.55}
                      style={pR2 > rating ? { animation: 'res-halo 1.1s ease-in-out infinite' } : undefined}
                    />
                  )}

                  {/* resistors */}
                  <path d={zigzagH(r1Cx, 64)} fill="none" stroke={pR1 > rating ? '#c84016' : '#233746'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                  <text x={r1Cx} y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={pR1 > rating ? '#c84016' : '#0c1a26'} fontFamily="'JetBrains Mono Variable', monospace">
                    R₁ = {fmtOhm(R1)}
                  </text>
                  {series && (
                    <>
                      <path d={zigzagH(r2Cx, 64)} fill="none" stroke={pR2 > rating ? '#c84016' : '#0b7d79'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                      <text x={r2Cx} y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={pR2 > rating ? '#c84016' : '#075b58'} fontFamily="'JetBrains Mono Variable', monospace">
                        R₂ = {fmtOhm(R2)}
                      </text>
                    </>
                  )}

                  {/* current arrow + label on bottom wire */}
                  <g opacity={I > 1e-7 ? 1 : 0.25}>
                    <polygon points="230,217 216,224 230,231" fill="#ee5b2b" />
                    <text x="240" y="219" fontSize="11.5" fontWeight="700" fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
                      I = {fmtI(I)}
                    </text>
                  </g>

                  {/* nodes */}
                  <circle cx="74" cy="64" r="3.4" fill="#233746" />
                  <circle cx="400" cy="64" r="3.4" fill="#233746" />
                  <circle cx="400" cy="224" r="3.4" fill="#233746" />
                  <circle cx="74" cy="224" r="3.4" fill="#233746" />
                </svg>
              </div>
            </div>

            {/* I–V plot */}
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-3 sm:p-4">
              <div className="mb-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                <div>
                  <div className="text-xs font-semibold text-ink/70">
                    {L('伏安特性曲线 I–V', 'I–V Characteristic', '電圧電流特性 I–V', '전압-전류 특성 I–V')}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-ink/45">
                    {rTotName} = {fmtOhm(Rtot)} · {iAxisUnit === 'mA' ? 'mA' : 'A'}
                  </div>
                </div>
                <div className="rounded-full border border-signal/20 bg-signal/[0.07] px-2.5 py-1 font-mono text-[11px] font-semibold text-ink/75">
                  <span className="text-signal-dark">●</span> V = {sig(V, 3)} V · I = {fmtI(I)}
                </div>
              </div>
              <Plot
                width={520}
                height={258}
                xDomain={[0, 24]}
                yDomain={[0, yMax]}
                xTicks={[0, 4, 8, 12, 16, 20, 24]}
                series={[{ points: ivLine, color: '#ee5b2b', width: 2.6, fill: 'rgba(238,91,43,0.08)' }]}
                markers={[{ x: ivMarker[0], y: ivMarker[1], color: '#0b7d79', r: 5, ring: true }]}
                xLabel={L('电压 V (V)', 'Voltage V (V)', '電圧 V (V)', '전압 V (V)')}
                yLabel={L(`电流 I (${iAxisUnit})`, `Current I (${iAxisUnit})`, `電流 I (${iAxisUnit})`, `전류 I (${iAxisUnit})`)}
              />
              <p className="mt-1 text-[11px] leading-relaxed text-ink/50">
                {L(
                  'I–V 是一条过原点的直线，斜率 = 1/R总；电阻越大，直线越平。',
                  'The I–V line passes through the origin with slope 1/Rtotal — larger resistance gives a flatter line.',
                  'I–V は原点を通る直線で、傾きは 1/R総。抵抗が大きいほど直線は緩やかになります。',
                  'I–V 그래프는 원점을 지나는 직선이며 기울기는 1/R_total입니다. 저항이 클수록 직선이 완만해집니다.',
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
                  label={L('电阻 R₁', 'Resistance R₁', '抵抗 R₁', '저항 R₁')}
                  value={R1}
                  min={10}
                  max={10000}
                  step={10}
                  unit="Ω"
                  digits={0}
                  color="signal"
                  onChange={setR1}
                />
                <div className="-mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                    {L('常用阻值', 'Quick values', 'よく使う値', '자주 쓰는 값')}
                  </span>
                  {R_PRESETS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setR1(p)}
                      className={cn(
                        'rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold transition',
                        R1 === p
                          ? 'border-signal bg-signal text-white'
                          : 'border-ink/12 bg-white text-ink/60 hover:border-ink/30 hover:text-ink',
                      )}
                    >
                      {fmtOhm(p)}
                    </button>
                  ))}
                </div>
                <Toggle
                  label={L('串联第二个电阻 R₂', 'Add series resistor R₂', '直列に抵抗 R₂ を追加', '직렬 저항 R₂ 추가')}
                  checked={series}
                  onChange={setSeries}
                  tone="teal"
                  onLabel={L('串联', 'Series', '直列', '직렬')}
                  offLabel={L('关闭', 'Off', 'オフ', '끔')}
                />
                {series && (
                  <Slider
                    label="R₂"
                    value={R2}
                    min={10}
                    max={10000}
                    step={10}
                    unit="Ω"
                    digits={0}
                    color="teal"
                    onChange={setR2}
                  />
                )}
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink/65">
                    <span>{L('电阻额定功率', 'Resistor power rating', '抵抗の定格電力', '저항 정격 전력')}</span>
                    <span className="font-mono text-[11px] font-semibold text-ink/50">{ratingLabel(rating)}</span>
                  </div>
                  <Segmented
                    size="sm"
                    value={rating}
                    onChange={setRating}
                    options={RATINGS.map((w) => ({ value: w, label: ratingLabel(w) }))}
                  />
                </div>
              </div>
            </div>

            {/* Readouts */}
            <div className="grid grid-cols-2 gap-2.5">
              <Readout
                label={L('电流 I', 'Current I', '電流 I', '전류 I')}
                value={iv}
                unit={iu}
                tone="signal"
                hint={`I = V ÷ ${rTotName}`}
              />
              <Readout
                label={L('总电阻', 'Total resistance', '合成抵抗', '합성 저항')}
                value={rv}
                unit={ru}
                tone="teal"
                hint={series ? 'R₁ + R₂' : 'R₁'}
              />
              <Readout
                label={L('总功率 P', 'Total power P', '全電力 P', '전체 전력 P')}
                value={pv}
                unit={pu}
                tone={over ? 'warn' : 'ink'}
                hint="P = V · I"
              />
              <Readout
                label={L('R₁ 两端电压', 'Voltage across R₁', 'R₁ の両端電圧', 'R₁ 양단 전압')}
                value={urv}
                unit={uru}
                tone="volt"
                hint="U₁ = I · R₁"
              />
            </div>

            {/* Heat bar */}
            <div
              className={cn(
                'rounded-2xl border p-4 transition-colors',
                over ? 'border-signal/40 bg-signal/[0.07]' : 'border-ink/10 bg-white/70',
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-xs font-semibold text-ink/70">
                  <Flame size={14} className={over ? 'text-signal' : 'text-volt-dark'} />
                  {L('发热与额定功率', 'Heat vs. power rating', '発熱と定格電力', '발열과 정격 전력')}
                  {series && <span className="font-mono text-[10px] font-semibold text-ink/45">· {hotName}</span>}
                </span>
                <span className="font-mono text-xs font-bold text-ink">
                  {fmtP(heatPower)} <span className="font-semibold text-ink/40">/ {ratingLabel(rating)}</span>
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full rounded-full transition-[width] duration-300"
                  style={{
                    width: `${Math.min(100, load * 100)}%`,
                    background: over
                      ? 'linear-gradient(90deg,#ee5b2b,#c84016)'
                      : 'linear-gradient(90deg,#0b7d79,#e8a520,#ee5b2b)',
                  }}
                />
              </div>
              <div className="mt-2 flex items-start justify-between gap-3 text-[11px] leading-snug text-ink/55">
                <span className={over ? 'font-medium text-signal-dark' : undefined}>
                  {over
                    ? L(
                        '实际功率超过额定值，电阻会过热损坏！',
                        'Actual power exceeds the rating — the resistor will overheat!',
                        '実際の電力が定格を超えています。抵抗は過熱して損傷します！',
                        '실제 전력이 정격을 초과합니다. 저항이 과열되어 손상됩니다!',
                      )
                    : L(
                        '功率余量充足，电阻工作安全。',
                        'Plenty of margin — the resistor is safe.',
                        '余裕あり。抵抗は安全に動作しています。',
                        '여유가 충분합니다. 저항이 안전하게 동작합니다.',
                      )}
                </span>
                <span className="shrink-0 font-mono font-bold text-ink/70">{Math.round(load * 100)}%</span>
              </div>
            </div>
          </div>
        </div>
      </LabFrame>

      {/* ============================================================ */}
      {/* Colour code explorer                                         */}
      {/* ============================================================ */}
      <LabFrame className="bg-[#fbfaf6]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-volt/15 text-volt-dark">
              <CircleDot size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
                {L('色环电阻解码器', 'Resistor Color Code', 'カラーコード抵抗デコーダ', '컬러 코드 저항 해독기')}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-ink/55">
                {L(
                  '四色环电阻：前两环为有效数字，第三环为倍率，金色环为 ±5% 误差。',
                  '4-band resistor: the first two bands are significant digits, the third is the multiplier, and the gold band is ±5% tolerance.',
                  '4本カラーコード抵抗：最初の2本が有効数字、3本目が倍率、金は ±5% の許容差。',
                  '4색 저항: 앞의 두 색은 유효 숫자, 세 번째는 배수, 금색은 ±5% 허용 오차입니다.',
                )}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetCode}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink/70 transition hover:border-ink/35 hover:text-ink"
          >
            <RotateCcw size={13} />
            {L('重置色环', 'Reset colors', '色コードをリセット', '색상 초기화')}
          </button>
        </div>

        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12">
          {/* Illustration + result */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fffdf8] px-2 pb-3 pt-1 sm:px-4">
              <svg viewBox="0 0 440 168" className="block h-auto w-full" role="img" aria-label={L('四色环电阻示意图', 'Four-band resistor illustration', '4本カラーコード抵抗のイラスト', '4색 저항 그림')}>
                <defs>
                  <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f3e6c9" />
                    <stop offset="44%" stopColor="#dcc59c" />
                    <stop offset="100%" stopColor="#b08c58" />
                  </linearGradient>
                  <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
                    <stop offset="30%" stopColor="#ffffff" stopOpacity="0.05" />
                    <stop offset="62%" stopColor="#000000" stopOpacity="0" />
                    <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
                  </linearGradient>
                  <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f3d780" />
                    <stop offset="50%" stopColor="#c9a03a" />
                    <stop offset="100%" stopColor="#8c671b" />
                  </linearGradient>
                  <linearGradient id={`${uid}-silver`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e9ecef" />
                    <stop offset="50%" stopColor="#b3b8be" />
                    <stop offset="100%" stopColor="#7c8289" />
                  </linearGradient>
                  <clipPath id={`${uid}-clip`}>
                    <rect x="104" y="40" width="232" height="88" rx="44" />
                  </clipPath>
                </defs>

                {/* leads */}
                <line x1="14" y1="84" x2="112" y2="84" stroke="#233746" strokeWidth="3.4" strokeLinecap="round" />
                <line x1="328" y1="84" x2="426" y2="84" stroke="#233746" strokeWidth="3.4" strokeLinecap="round" />
                {/* contact shadow */}
                <ellipse cx="220" cy="136" rx="110" ry="6" fill="#0c1a26" opacity="0.1" />
                {/* body */}
                <rect x="104" y="40" width="232" height="88" rx="44" fill={`url(#${uid}-body)`} stroke="rgba(12,26,38,0.3)" strokeWidth="1.5" />
                {/* bands */}
                <g clipPath={`url(#${uid}-clip)`}>
                  {bands.map((b, i) => (
                    <rect
                      key={i}
                      x={b.x - 10}
                      y="40"
                      width="20"
                      height="88"
                      fill={b.fill}
                      stroke={b.id === 'white' ? 'rgba(12,26,38,0.18)' : 'rgba(12,26,38,0.1)'}
                      strokeWidth={b.id === 'white' ? 0.9 : 0.5}
                      style={{ transition: 'fill 250ms ease' }}
                    />
                  ))}
                  <rect x="104" y="40" width="232" height="88" fill={`url(#${uid}-shade)`} />
                  <rect x="134" y="50" width="172" height="7" rx="3.5" fill="#ffffff" opacity="0.3" />
                </g>
                {/* band labels */}
                {bands.map((b, i) => (
                  <text
                    key={i}
                    x={b.x}
                    y="151"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill={i === 3 ? '#96701f' : '#4f6272'}
                    fontFamily="'JetBrains Mono Variable', monospace"
                  >
                    {b.label}
                  </text>
                ))}
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-1">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
                  {L('标称阻值', 'Nominal value', '公称抵抗値', '공칭 저항값')}
                </div>
                <div className="mt-0.5 font-mono text-3xl font-bold leading-none tracking-tight text-ink sm:text-4xl">
                  {fmtOhm(codedR)}
                </div>
              </div>
              <div className="sm:text-right">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c9a03a]/45 bg-[#f7ecc9] px-2.5 py-1 font-mono text-xs font-bold text-[#765411]">
                  ±5% · {colorWord('gold')}
                </span>
                <div className="mt-1.5 font-mono text-[11px] text-ink/55">
                  {fmtOhm(codedR * 0.95)} – {fmtOhm(codedR * 1.05)}
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-ink/10 bg-white/70 px-3.5 py-2.5 text-[11px] leading-relaxed text-ink/60">
              <span className="font-semibold text-ink/50">{L('读数：', 'Decode: ', '読み取り：', '판독: ')}</span>
              <span className="font-mono font-semibold text-ink/80">
                {colorName(c1)}({d1}) · {colorName(c2)}({d2}) · {colorName(multColor)}
                {MULT_TEXT[mult.exp]}
              </span>
              <span className="mx-2 text-ink/30">→</span>
              <span className="font-mono font-semibold text-ink/80">
                {d1 * 10 + d2} × {factorText} Ω = {fmtOhm(codedR)}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                  <span className="h-px w-3 bg-ink/25" />
                  {L('色环选择', 'Band selector', 'カラー選択', '색띠 선택')}
                </span>
                <Segmented
                  size="sm"
                  value={codeMode}
                  onChange={setCodeMode}
                  options={[
                    { value: 'pick', label: L('按色环选阻值', 'Pick bands', '色から選ぶ', '색으로 선택') },
                    { value: 'value', label: L('按阻值反查', 'Value → bands', '値から逆引き', '값으로 찾기') },
                  ]}
                />
              </div>

              {codeMode === 'pick' ? (
                <div className="space-y-4">
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink/70">
                        {L('第一色环 · 十位数字', 'Band 1 · tens digit', '1本目・10の位', '첫 번째 색띠 · 십의 자리')}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-ink/55">
                        {colorName(c1)} = {d1}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">{DIGIT1_IDS.map((id) => swatchButton(id, c1 === id, () => setC1(id)))}</div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink/70">
                        {L('第二色环 · 个位数字', 'Band 2 · units digit', '2本目・1の位', '두 번째 색띠 · 일의 자리')}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-ink/55">
                        {colorName(c2)} = {d2}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">{DIGIT_IDS.map((id) => swatchButton(id, c2 === id, () => setC2(id)))}</div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink/70">
                        {L('第三色环 · 倍率', 'Band 3 · multiplier', '3本目・倍率', '세 번째 색띠 · 배수')}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-ink/55">
                        {colorName(multColor)} {MULT_TEXT[mult.exp]}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {MULTIPLIERS.map((m, i) => swatchButton(m.id, mIdx === i, () => setMIdx(i)))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-ink/70">
                      {L('选择 E24 标准阻值', 'Choose an E24 standard value', 'E24 標準値を選択', 'E24 표준값 선택')}
                    </span>
                    <select
                      value={e24Key}
                      onChange={(e) => pickE24(e.target.value)}
                      className="w-full rounded-xl border border-ink/15 bg-white px-3 py-2.5 font-mono text-sm font-semibold text-ink transition hover:border-ink/30"
                    >
                      {e24Key === '' && (
                        <option value="">
                          {L('自定义色环（非 E24）', 'Custom bands (not E24)', 'カスタム色（E24 以外）', '사용자 지정 색띠(E24 외)')}
                        </option>
                      )}
                      {E24_DECADES.map((k) => (
                        <optgroup key={k} label={`${fmtOhm(10 * 10 ** k)} – ${fmtOhm(91 * 10 ** k)}`}>
                          {E24.map((base) => (
                            <option key={base} value={`${base}-${k}`}>
                              {fmtOhm(base * 10 ** k)} (±5%)
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </label>
                  <p className="text-xs leading-relaxed text-ink/55">
                    {L(
                      'E24 系列相邻阻值间隔约 10%，是 ±5% 精度电阻最常用的标称值。选定阻值后，左侧色环会自动反推出来。',
                      'E24 values are spaced roughly 10% apart — the standard choices for ±5% resistors. Pick one and the bands on the left update automatically.',
                      'E24 系列は隣り合う値が約 10% 間隔で、±5% 抵抗の標準的な公称値です。選ぶと左のカラーコードが自動で切り替わります。',
                      'E24 계열은 인접한 값의 간격이 약 10%로 ±5% 저항의 대표적인 공칭값입니다. 값을 고르면 왼쪽 색띠가 자동으로 바뀝니다.',
                    )}
                  </p>
                  <div className="rounded-xl border border-ink/10 bg-[#fbfaf6] px-3.5 py-3">
                    <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
                      {L('对应色环', 'Resulting bands', '対応するカラー', '해당 색띠')}
                    </div>
                    <div className="mt-1.5 font-mono text-xs font-semibold text-ink/75">
                      {colorName(c1)} {d1} · {colorName(c2)} {d2} · {colorName(multColor)} {MULT_TEXT[mult.exp]} · {colorName('gold')} ±5%
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-volt-soft/60 px-3 py-2.5 text-[11px] leading-relaxed text-ink/60">
                <CircleDot size={14} className="mt-0.5 shrink-0 text-volt-dark" />
                <span>
                  {L(
                    '记忆口诀：棕1 红2 橙3 黄4 绿5 蓝6 紫7 灰8 白9，黑0；金色倍率 ×0.1 兼作 ±5% 误差环。',
                    'Memory aid: brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, gray 8, white 9, black 0. Gold at the end means ±5% tolerance.',
                    '覚え方：茶1 赤2 橙3 黄4 緑5 青6 紫7 灰8 白9、黒0。金は ×0.1 の倍率と ±5% の誤差を表します。',
                    '암기법: 갈1 빨2 주3 노4 초5 파6 보7 회8 흰9, 검0. 금색은 ±5% 허용 오차를 뜻합니다.',
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </LabFrame>
    </div>
  );
}
