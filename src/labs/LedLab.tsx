import { useId, useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Lightbulb, RotateCcw, Zap } from 'lucide-react';
import { Plot } from '../components/lab/Plot';
import { LabFrame, Readout, Segmented, Slider, StatusPill } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn, fmt } from '../lib/utils';
import type { LabProps } from './types';

/* ------------------------------------------------------------------ */
/* LedLab — series current-limiting resistor design + E12 selection    */
/* ------------------------------------------------------------------ */

const INK = '#233746';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';

type LedColorId = 'red' | 'yellow' | 'green' | 'blue';

interface LedColor {
  id: LedColorId;
  vf: number;
  hex: string;
  dark: string;
  soft: string;
  zh: string;
  en: string;
  ja: string;
  ko: string;
}

const LED_COLORS: LedColor[] = [
  { id: 'red', vf: 2.0, hex: '#e23b2e', dark: '#a8241a', soft: '#fde5df', zh: '红', en: 'Red', ja: '赤', ko: '빨강' },
  { id: 'yellow', vf: 2.1, hex: '#e0a015', dark: '#8f6206', soft: '#fdf1d0', zh: '黄', en: 'Yellow', ja: '黄', ko: '노랑' },
  { id: 'green', vf: 2.2, hex: '#2f9e55', dark: '#1b6b38', soft: '#e0f3e6', zh: '绿', en: 'Green', ja: '緑', ko: '초록' },
  { id: 'blue', vf: 3.2, hex: '#2f6fe0', dark: '#1b4aa6', soft: '#e2ebff', zh: '蓝', en: 'Blue', ja: '青', ko: '파랑' },
];

const E12 = [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];

const DEFAULTS = { vs: 5, color: 0, targetMa: 15, count: 1 };

const FLOW_CSS = `
@keyframes ledlab-flow { to { stroke-dashoffset: -28; } }
@keyframes ledlab-pulse { 0%, 100% { opacity: .35; } 50% { opacity: .8; } }
.ll-flow { animation: ledlab-flow 1s linear infinite; }
.ll-pulse { animation: ledlab-pulse 1.9s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .ll-flow, .ll-pulse { animation: none; } }
`;

/* ----------------------------- helpers ----------------------------- */

function Sub({ children }: { children: ReactNode }) {
  return <sub className="text-[0.72em] font-semibold">{children}</sub>;
}

function fmtR(r: number): { value: string; unit: string } {
  if (!Number.isFinite(r)) return { value: '—', unit: '' };
  if (r >= 1000) return { value: fmt(r / 1000, 2), unit: 'kΩ' };
  return { value: fmt(r, r < 1 ? 2 : r < 10 ? 1 : 0), unit: 'Ω' };
}

function splitI(i: number): [string, string] {
  const a = Math.abs(i);
  if (a >= 1) return [fmt(i, 3), 'A'];
  if (a >= 1e-3) return [fmt(i * 1e3, 2), 'mA'];
  if (a >= 1e-6) return [fmt(i * 1e6, 2), 'µA'];
  return [fmt(i, 2), 'mA'];
}

function splitP(p: number): [string, string] {
  if (p >= 1) return [fmt(p, 2), 'W'];
  if (p >= 1e-3) return [fmt(p * 1e3, 1), 'mW'];
  return [fmt(p * 1e6, 1), 'µW'];
}

/** Nearest E12 value in log (ratio) distance. */
function nearestE12(r: number): number | null {
  if (!(r > 0) || !Number.isFinite(r)) return null;
  const exp = Math.floor(Math.log10(r));
  let best = NaN;
  let bestDist = Infinity;
  for (const e of [exp - 1, exp, exp + 1]) {
    for (const base of E12) {
      const cand = base * 10 ** e;
      const d = Math.abs(Math.log(cand / r));
      if (d < bestDist - 1e-12) {
        bestDist = d;
        best = cand;
      }
    }
  }
  return Number(best.toPrecision(6));
}

function niceCeil(v: number): number {
  if (!(v > 0) || !Number.isFinite(v)) return 1;
  const exp = Math.floor(Math.log10(v));
  const base = 10 ** exp;
  const f = v / base;
  const nice = f <= 1 ? 1 : f <= 1.5 ? 1.5 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 3 ? 3 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 6 ? 6 : f <= 8 ? 8 : 10;
  return nice * base;
}

/** Suggested resistor power rating with ~2× margin. */
function suggestRating(pW: number): string {
  const req = pW * 2;
  if (req <= 0.125) return '1/8 W';
  if (req <= 0.25) return '1/4 W';
  if (req <= 0.5) return '1/2 W';
  if (req <= 1) return '1 W';
  if (req <= 2) return '2 W';
  return '≥ 3 W';
}

function zigzagH(x0: number, y: number, len: number, amp = 9): string {
  const lead = 11;
  const zx0 = x0 + lead;
  const zx1 = x0 + len - lead;
  const seg = (zx1 - zx0) / 6;
  let d = `M${x0},${y} L${zx0},${y}`;
  for (let i = 0; i < 6; i++) {
    d += ` L${(zx0 + seg * (i + 0.5)).toFixed(1)},${y + (i % 2 === 0 ? -amp : amp)}`;
  }
  d += ` L${zx1},${y} L${x0 + len},${y}`;
  return d;
}

/* ------------------------------------------------------------------ */
/* Schematic                                                           */
/* ------------------------------------------------------------------ */

function LedSchematic({
  vs,
  count,
  led,
  rLabel,
  rSub,
  currentMa,
  feasible,
}: {
  vs: number;
  count: number;
  led: LedColor;
  rLabel: string;
  rSub: string;
  currentMa: number;
  feasible: boolean;
}) {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const centers: number[] = [];
  for (let i = 0; i < count; i++) {
    centers.push(count === 1 ? 350 : 228 + (i * 244) / (count - 1));
  }
  const lit = feasible && currentMa > 0.05;
  const glowAmt = lit ? clamp(0.3 + 0.7 * Math.sqrt(currentMa / 20), 0, 1) : 0;
  const flowOn = feasible && currentMa > 0.05;
  const flowDur = clamp(0.42 / Math.sqrt(clamp(currentMa / 20, 0, 1.5) + 0.04), 0.38, 2.4);
  const flowOp = flowOn ? clamp(0.4 + 0.6 * Math.sqrt(clamp(currentMa / 20, 0, 1)), 0.4, 1) : 0;
  const [iV, iU] = splitI(currentMa / 1000);

  return (
    <svg
      viewBox="0 0 560 262"
      className="h-auto w-full"
      role="img"
      aria-label={L('LED 串联限流电路', 'LED series current-limiting circuit', 'LED 直列電流制限回路', 'LED 직렬 전류 제한 회로')}
    >
      <defs>
        <filter id={`${uid}-glow`} x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
      </defs>

      {/* wires */}
      <g className="schematic-wire">
        <path d="M62,118 V74 H110" />
        <path d={zigzagH(110, 74, 80)} />
        <path d="M190,74 H508 V212 H62 V168" />
      </g>

      {/* animated current dots (clockwise) */}
      {flowOp > 0 && (
        <path
          d="M62,74 H508 V212 H62 V168"
          fill="none"
          stroke={SIGNAL}
          strokeWidth={3.4}
          strokeLinecap="round"
          strokeDasharray="0.5 17.5"
          opacity={flowOp}
          className="ll-flow"
          style={{ animationDuration: `${flowDur}s` }}
        />
      )}

      {/* LED glows (behind symbols) */}
      {centers.map((cx, i) => (
        <g key={`glow-${i}`}>
          {glowAmt > 0 && (
            <>
              <circle cx={cx} cy={74} r={27} fill={led.hex} filter={`url(#${uid}-glow)`} opacity={0.55 * glowAmt} />
              <circle cx={cx} cy={74} r={18} fill={led.hex} opacity={0.18 * glowAmt} />
            </>
          )}
        </g>
      ))}

      {/* source */}
      <circle cx={62} cy={143} r={25} fill="#fffdf8" stroke={INK} strokeWidth={2} />
      <text x={51} y={139} fontSize={14} fontWeight={800} fill="#c84016">+</text>
      <text x={51} y={157} fontSize={15} fontWeight={800} fill="#2b4152">−</text>
      <text x={62} y={104} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
        Vs
      </text>
      <text x={62} y={246} textAnchor="middle" fontSize={11} fontWeight={700} fill="#a56f0b" fontFamily="'JetBrains Mono Variable', monospace">
        Vs = {fmt(vs, 1)} V
      </text>
      {!feasible && (
        <text
          x={62}
          y={192}
          textAnchor="middle"
          fontSize={9.5}
          fontWeight={700}
          fill="#c84016"
          fontFamily="'JetBrains Mono Variable', monospace"
          paintOrder="stroke"
          stroke="#fbfaf6"
          strokeWidth={4}
        >
          {L('电压不足', 'Under-voltage', '電圧不足', '전압 부족')}
        </text>
      )}

      {/* series resistor */}
      <text x={150} y={38} textAnchor="middle" fontSize={11} fontWeight={700} fill={INK} fontFamily="'JetBrains Mono Variable', monospace">
        {rLabel}
      </text>
      <text x={150} y={52} textAnchor="middle" fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.5)" fontFamily="'JetBrains Mono Variable', monospace">
        {rSub}
      </text>

      {/* LEDs in series: anode left, cathode bar right */}
      {centers.map((cx, i) => (
        <g key={`led-${i}`}>
          <polygon
            points={`${cx - 13},63 ${cx - 13},85 ${cx + 9},74`}
            fill={lit ? led.hex : '#fffdf8'}
            stroke={lit ? led.dark : '#8a97a3'}
            strokeWidth={2.1}
            strokeLinejoin="round"
            opacity={lit && glowAmt < 0.55 ? 0.72 : 1}
          />
          <line
            x1={cx + 9}
            y1={63}
            x2={cx + 9}
            y2={85}
            stroke={lit ? led.dark : '#8a97a3'}
            strokeWidth={2.8}
            strokeLinecap="round"
          />
          {/* small light rays when emitting */}
          {lit && glowAmt > 0.45 && (
            <g stroke={led.hex} strokeWidth={1.6} strokeLinecap="round" opacity={0.75 * glowAmt}>
              <line x1={cx - 3} y1={54} x2={cx - 7} y2={46} />
              <line x1={cx + 4} y1={54} x2={cx + 6} y2={44} />
              <line x1={cx + 10} y1={56} x2={cx + 16} y2={49} />
            </g>
          )}
          <text x={cx} y={105} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={lit ? led.dark : 'rgba(12,26,38,0.45)'} fontFamily="'JetBrains Mono Variable', monospace">
            D{i + 1} · {fmt(led.vf, 1)} V
          </text>
        </g>
      ))}

      {/* string total label */}
      <text x={350} y={32} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
        {count} × V_F = {fmt(count * led.vf, 1)} V
      </text>

      {/* current arrow + label on bottom rail */}
      <g opacity={flowOn ? 1 : 0.3}>
        <polygon points="292,212 305,206 305,218" fill={SIGNAL} />
        <text x={312} y={232} fontSize={11} fontWeight={700} fill={flowOn ? '#c84016' : 'rgba(12,26,38,0.45)'} fontFamily="'JetBrains Mono Variable', monospace">
          I = {feasible ? `${iV} ${iU}` : '0 mA'}
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Lab                                                                 */
/* ------------------------------------------------------------------ */

export default function LedLab(_props: LabProps) {
  const L = useL();
  const [vs, setVs] = useState(DEFAULTS.vs);
  const [colorIdx, setColorIdx] = useState(DEFAULTS.color);
  const [targetMa, setTargetMa] = useState(DEFAULTS.targetMa);
  const [count, setCount] = useState(DEFAULTS.count);

  const led = LED_COLORS[colorIdx];
  const colorName = (c: LedColor) => L(c.zh, c.en, c.ja, c.ko);

  /* --- design calculation --- */
  const vfTotal = count * led.vf;
  const headroom = vs - vfTotal;
  const feasible = headroom > 1e-9;
  const rIdeal = feasible ? headroom / (targetMa / 1000) : NaN;
  const rE12 = feasible ? nearestE12(rIdeal) : null;
  const actualI = rE12 ? headroom / rE12 : 0; // A
  const actualMa = actualI * 1000;
  const pR = rE12 ? actualI * actualI * rE12 : 0; // W
  const pLed = feasible ? vfTotal * actualI : 0; // W
  const errPct = feasible && rE12 ? ((actualMa - targetMa) / targetMa) * 100 : 0;
  const lowHeadroom = feasible && headroom < 0.5;
  const rIdealV = fmtR(rIdeal);
  const rE12V = fmtR(rE12 ?? NaN);
  const [actV, actU] = splitI(actualI);
  const [prV, prU] = splitP(pR);
  const [plV, plU] = splitP(pLed);

  const status: 'ok' | 'low' | 'under' = !feasible ? 'under' : lowHeadroom ? 'low' : 'ok';

  const reset = () => {
    setVs(DEFAULTS.vs);
    setColorIdx(DEFAULTS.color);
    setTargetMa(DEFAULTS.targetMa);
    setCount(DEFAULTS.count);
  };

  /* --- I–V plot --- */
  const nVtTot = Math.max(count * 0.055, 0.055);
  const xMax = niceCeil(Math.max(vs, vfTotal + 0.6, 4));
  const yMax = feasible && rE12
    ? niceCeil(Math.max((vs / rE12) * 1000, actualMa * 1.2, targetMa * 1.2, 5))
    : niceCeil(Math.max(targetMa * 1.3, 25));
  const ledCurve: [number, number][] = [];
  const iRef = feasible && rE12 ? actualMa * Math.exp(-vfTotal / nVtTot) : NaN;
  for (let k = 0; k <= 260; k++) {
    const v = (xMax * k) / 260;
    const iMa = feasible && rE12 ? iRef * Math.exp(v / nVtTot) : 20 * Math.exp((v - vfTotal) / nVtTot);
    ledCurve.push([v, Math.min(iMa, yMax * 1.2)]);
  }
  const loadLinePts: [number, number][] = feasible && rE12 ? [[0, (vs / rE12) * 1000], [vs, 0]] : [];
  const markers = feasible && rE12 ? [{ x: vfTotal, y: actualMa, color: TEAL, r: 5.5, ring: true, label: 'Q' }] : [];

  const e12Label = rE12 ? `${fmtR(rE12).value} ${fmtR(rE12).unit}` : '—';
  const e12Delta = feasible && rE12 ? ((rE12 - rIdeal) / rIdeal) * 100 : 0;

  return (
    <div className="space-y-4">
      <style>{FLOW_CSS}</style>
      <LabFrame>
        {/* header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-volt/15 text-volt-dark">
              <Lightbulb size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
                {L('LED 限流电阻设计台', 'LED Current-Limiting Resistor Bench', 'LED 電流制限抵抗ラボ', 'LED 전류 제한 저항 실험대')}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-ink/55">
                {L(
                  '选择颜色与串联数量，设定目标电流，自动算出理想电阻、最近 E12 标称值与实际工作点。',
                  'Pick a colour and series count, set a target current, and get the ideal resistor, nearest E12 value and real operating point.',
                  '色と直列数を選び目標電流を決めると、理想抵抗・最も近い E12 値・実際の動作点を自動計算します。',
                  '색상과 직렬 개수를 고르고 목표 전류를 정하면 이상 저항, 최근접 E12 값, 실제 동작점을 자동으로 계산합니다.',
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {status === 'ok' && (
              <StatusPill tone="good">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {L('设计可行', 'Design OK', '設計 OK', '설계 가능')}
              </StatusPill>
            )}
            {status === 'low' && (
              <StatusPill tone="warn">
                <AlertTriangle className="h-3.5 w-3.5" />
                {L('电压裕量偏小', 'Low headroom', '電圧余裕が小さい', '전압 여유 부족')}
              </StatusPill>
            )}
            {status === 'under' && (
              <StatusPill tone="bad">
                <AlertTriangle className="h-3.5 w-3.5" />
                {L('电压不足', 'Under-voltage', '電圧不足', '전압 부족')}
              </StatusPill>
            )}
            <button
              type="button"
              onClick={reset}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink/70 transition hover:border-ink/35 hover:text-ink"
            >
              <RotateCcw size={13} />
              {L('重置', 'Reset', 'リセット', '초기화')}
            </button>
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-12">
          {/* ------------------------- controls ------------------------- */}
          <div className="space-y-4 lg:col-span-4">
            <div className="lab-panel space-y-5 p-4 sm:p-5">
              <div>
                <div className="eyebrow text-[10px]">{L('实验参数', 'Controls', '実験パラメータ', '실험 파라미터')}</div>
                <h4 className="mt-1 font-display text-base font-bold">{L('设计输入', 'Design inputs', '設計入力', '설계 입력')}</h4>
              </div>

              <Slider
                label={L('电源电压 Vs', 'Supply voltage Vs', '電源電圧 Vs', '전원 전압 Vs')}
                value={vs}
                min={3}
                max={12}
                step={0.1}
                unit="V"
                digits={1}
                color="volt"
                onChange={setVs}
                hint={`N·V_F = ${fmt(vfTotal, 1)} V`}
              />

              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink/65">
                  <span>{L('LED 颜色', 'LED colour', 'LED の色', 'LED 색상')}</span>
                  <span className="font-mono text-[11px] text-ink/45">V_F</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {LED_COLORS.map((c, i) => {
                    const active = i === colorIdx;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setColorIdx(i)}
                        aria-pressed={active}
                        className={cn(
                          'flex flex-col items-center gap-1 rounded-xl border px-1.5 py-2 transition-all',
                          active
                            ? 'border-ink/70 bg-white shadow-sm ring-2 ring-ink/70'
                            : 'border-ink/10 bg-white/60 hover:border-ink/30',
                        )}
                      >
                        <span
                          className="inline-block h-5 w-5 rounded-full ring-2 ring-white"
                          style={{
                            background: c.hex,
                            boxShadow: active ? `0 0 10px ${c.hex}cc, 0 1px 3px rgba(12,26,38,.25)` : 'inset 0 -2px 4px rgba(0,0,0,.18)',
                          }}
                        />
                        <span className="text-[11px] font-semibold leading-none text-ink/80">{colorName(c)}</span>
                        <span className="font-mono text-[10px] font-bold leading-none" style={{ color: c.dark }}>
                          {c.vf.toFixed(1)} V
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Slider
                label={L('目标正向电流 If', 'Target forward current If', '目標順方向電流 If', '목표 순방향 전류 If')}
                value={targetMa}
                min={2}
                max={25}
                step={1}
                unit="mA"
                digits={0}
                onChange={setTargetMa}
                hint={L('常用 10–20 mA', 'typical 10–20 mA', '一般的に 10–20 mA', '일반적으로 10–20 mA')}
              />

              <div>
                <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink/65">
                  <span>{L('串联 LED 数量 N', 'LEDs in series N', '直列 LED 数 N', '직렬 LED 개수 N')}</span>
                  <span className="font-mono text-[11px] text-ink/45">{vfTotal.toFixed(1)} V</span>
                </div>
                <Segmented<number>
                  value={count}
                  onChange={setCount}
                  options={[1, 2, 3, 4].map((n) => ({ value: n, label: `${n}` }))}
                />
              </div>

              {/* warning box */}
              {status === 'under' && (
                <div className="flex items-start gap-2 rounded-xl border border-[#b23a1b]/25 bg-[#fde5df]/70 px-3 py-2.5 text-[11.5px] leading-relaxed text-ink/75">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b23a1b]" />
                  <span>
                    <strong className="font-semibold text-[#b23a1b]">{L('电压不足：', 'Under-voltage: ', '電圧不足：', '전압 부족: ')}</strong>
                    {L(
                      `Vs = ${fmt(vs, 1)} V ≤ N·V_F = ${fmt(vfTotal, 1)} V，LED 串无法导通，没有电阻能点亮它。请提高 Vs、减少串联数量，或换用 V_F 更低的颜色。`,
                      `Vs = ${fmt(vs, 1)} V ≤ N·V_F = ${fmt(vfTotal, 1)} V, so the LED string cannot conduct and no resistor value can light it. Raise Vs, use fewer LEDs in series, or pick a colour with lower V_F.`,
                      `Vs = ${fmt(vs, 1)} V ≤ N·V_F = ${fmt(vfTotal, 1)} V のため LED 直列は導通せず、どの抵抗値でも点灯できません。Vs を上げるか、直列数を減らすか、V_F の低い色を選びましょう。`,
                      `Vs = ${fmt(vs, 1)} V ≤ N·V_F = ${fmt(vfTotal, 1)} V이므로 LED 직렬이 도통하지 않아 어떤 저항값으로도 켤 수 없습니다. Vs를 높이거나 직렬 개수를 줄이거나 V_F가 낮은 색을 고르세요.`,
                    )}
                  </span>
                </div>
              )}
              {status === 'low' && (
                <div className="flex items-start gap-2 rounded-xl border border-[#98600b]/25 bg-[#fdf1d7]/70 px-3 py-2.5 text-[11.5px] leading-relaxed text-ink/75">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#98600b]" />
                  <span>
                    <strong className="font-semibold text-[#98600b]">{L('电压裕量偏小：', 'Low headroom: ', '電圧余裕が小さい：', '전압 여유 부족: ')}</strong>
                    {L(
                      `电阻上只剩 ${fmt(headroom, 1)} V。V_F 的批次差异与温度漂移会让实际电流明显偏离目标，建议留 ≥ 1 V 裕量，或减少串联数量。`,
                      `only ${fmt(headroom, 1)} V is left across the resistor. Part-to-part V_F spread and temperature drift will push the actual current well away from target — leave ≥ 1 V of headroom or use fewer LEDs.`,
                      `抵抗にかかる電圧は ${fmt(headroom, 1)} V しかありません。V_F のばらつきや温度変化で実際の電流が目標から大きくずれるため、1 V 以上の余裕を取るか直列数を減らしましょう。`,
                      `저항에 걸리는 전압이 ${fmt(headroom, 1)} V밖에 되지 않습니다. V_F의 개체 차이와 온도 드리프트로 실제 전류가 목표에서 크게 벗어나므로 1 V 이상의 여유를 두거나 직렬 개수를 줄이세요.`,
                    )}
                  </span>
                </div>
              )}
              {status === 'ok' && (
                <div className="rounded-xl border border-ink/10 bg-white/65 px-3 py-2.5 text-[11.5px] leading-relaxed text-ink/65">
                  <span className="font-semibold text-ink/80">{L('提示：', 'Tip: ', 'ヒント：', '팁: ')}</span>
                  {L(
                    'E12 系列相邻值约差 10%，是 ±10% 电阻最常用的标称值；选最近标称值后实际电流会略偏离目标。',
                    'E12 values are spaced about 10% apart — the standard choices for ±10% resistors. Rounding to the nearest value shifts the actual current slightly from target.',
                    'E12 系列は隣り合う値が約 10% 間隔で、±10% 抵抗の標準的な公称値です。最も近い値に丸めると実際の電流は目標から少しずれます。',
                    'E12 계열은 인접한 값의 간격이 약 10%로 ±10% 저항의 대표적인 공칭값입니다. 가장 가까운 값으로 반올림하면 실제 전류가 목표에서 조금 벗어납니다.',
                  )}
                </div>
              )}
            </div>

            {/* formula card */}
            <div className="lab-panel space-y-2 p-4 sm:p-5">
              <h4 className="font-display text-sm font-bold">{L('设计公式', 'Design equations', '設計式', '설계 공식')}</h4>
              <div className="flex flex-wrap gap-2">
                <span className="chip font-mono">R_ideal = (Vs − N·V_F) / If</span>
                <span className="chip font-mono">I_actual = (Vs − N·V_F) / R_E12</span>
                <span className="chip font-mono">P_R = I²·R_E12</span>
              </div>
              <p className="text-[11px] leading-relaxed text-ink/55">
                {L(
                  '电阻承受全部多余电压 Vs − N·V_F，同时把电流设定在目标值附近。',
                  'The resistor absorbs all the excess voltage Vs − N·V_F and sets the current near the target.',
                  '抵抗が余剰電圧 Vs − N·V_F をすべて受け持ち、電流を目標付近に設定します。',
                  '저항이 남는 전압 Vs − N·V_F를 모두 떠안고 전류를 목표 근처로 설정합니다.',
                )}
              </p>
            </div>
          </div>

          {/* ---------------------- schematic + results ---------------------- */}
          <div className="space-y-4 lg:col-span-8">
            <div className="lab-panel p-4 sm:p-5">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="eyebrow text-[10px]">{L('实时电路', 'Live circuit', 'ライブ回路', '실시간 회로')}</div>
                  <h4 className="mt-0.5 font-display text-base font-bold">{L('串联限流电路', 'Series current-limiting circuit', '直列電流制限回路', '직렬 전류 제한 회로')}</h4>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-1 w-4 rounded-full bg-signal" />
                    {L('电流方向（顺时针）', 'Conventional current (clockwise)', '電流方向（時計回り）', '전류 방향(시계 방향)')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 rounded-full" style={{ background: led.hex }} />
                    {L('LED 发光（亮度随电流）', 'LED glow (tracks current)', 'LED 発光（電流に応じて変化）', 'LED 발광(전류에 비례)')}
                  </span>
                </div>
              </div>
              <LedSchematic
                vs={vs}
                count={count}
                led={led}
                rLabel={feasible ? `R = ${e12Label}${rE12 ? ` (${suggestRating(pR)})` : ''}` : 'R = —'}
                rSub={feasible && rE12 ? `E12 · I = ${actV} ${actU}` : L('电压不足 · 无法选值', 'under-voltage · no value', '電圧不足・選定不可', '전압 부족 · 값 없음')}
                currentMa={actualMa}
                feasible={feasible}
              />

              {/* voltage budget bar */}
              <div className="mt-3 rounded-xl border border-ink/10 bg-white/60 px-3 py-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-semibold text-ink/55">
                  <span>{L('电压预算', 'Voltage budget', '電圧配分', '전압 배분')}</span>
                  <span className="font-mono">{L('总电压', 'total', '合計', '합계')} Vs = {fmt(vs, 1)} V</span>
                </div>
                <div className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-ink/10">
                  {feasible && (
                    <div
                      className="h-full transition-[width] duration-300"
                      style={{ width: `${clamp((headroom / vs) * 100, 0, 100)}%`, background: 'linear-gradient(90deg,#0b7d79,#3aa6a1)' }}
                    />
                  )}
                  <div
                    className="h-full transition-[width] duration-300"
                    style={{ width: `${clamp((vfTotal / vs) * 100, 0, 100)}%`, background: led.hex }}
                  />
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px] text-ink/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 rounded-full" style={{ background: led.hex }} />
                    {L('LED 串 N·V_F', 'LED string N·V_F', 'LED 直列 N·V_F', 'LED 직렬 N·V_F')} = {fmt(vfTotal, 1)} V
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 rounded-full bg-current" />
                    {feasible
                      ? `${L('电阻压降', 'Resistor drop', '抵抗の電圧降下', '저항 전압강하')} = ${fmt(headroom, 2)} V`
                      : `${L('超出电源', 'Exceeds supply by', '電源を超過', '전원 초과')} ${fmt(-headroom, 1)} V`}
                  </span>
                </div>
              </div>
            </div>

            {/* readouts */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
              <Readout
                label={L('理想电阻', 'Ideal resistor', '理想抵抗', '이상 저항')}
                value={feasible ? rIdealV.value : '—'}
                unit={feasible ? rIdealV.unit : undefined}
                tone="ink"
                hint={feasible ? '(Vs − N·V_F) / If' : L('电压不足', 'under-voltage', '電圧不足', '전압 부족')}
              />
              <Readout
                label={L('最近 E12 值', 'Nearest E12', '最も近い E12 値', '최근접 E12 값')}
                value={feasible ? rE12V.value : '—'}
                unit={feasible ? rE12V.unit : undefined}
                tone="signal"
                hint={
                  feasible && rE12
                    ? L(
                        `比理想值${e12Delta >= 0 ? '大' : '小'} ${fmt(Math.abs(e12Delta), 1)}%`,
                        `${fmt(Math.abs(e12Delta), 1)}% ${e12Delta >= 0 ? 'above' : 'below'} ideal`,
                        `理想値より ${fmt(Math.abs(e12Delta), 1)}% ${e12Delta >= 0 ? '大きい' : '小さい'}`,
                        `이상값보다 ${fmt(Math.abs(e12Delta), 1)}% ${e12Delta >= 0 ? '큼' : '작음'}`,
                      )
                    : L('无可用标称值', 'no standard value', '該当する公称値なし', '해당 공칭값 없음')
                }
              />
              <Readout
                label={L('实际电流', 'Actual current', '実際の電流', '실제 전류')}
                value={feasible ? actV : '0'}
                unit={feasible ? actU : 'mA'}
                tone={feasible && Math.abs(errPct) > 15 ? 'warn' : 'teal'}
                hint={
                  feasible
                    ? L(
                        `偏差 ${errPct >= 0 ? '+' : '−'}${fmt(Math.abs(errPct), 1)}% · 目标 ${targetMa} mA`,
                        `${errPct >= 0 ? '+' : '−'}${fmt(Math.abs(errPct), 1)}% vs target ${targetMa} mA`,
                        `目標 ${targetMa} mA に対し ${errPct >= 0 ? '+' : '−'}${fmt(Math.abs(errPct), 1)}%`,
                        `목표 ${targetMa} mA 대비 ${errPct >= 0 ? '+' : '−'}${fmt(Math.abs(errPct), 1)}%`,
                      )
                    : L('LED 无法导通', 'LED string is off', 'LED は導通しない', 'LED 도통 불가')
                }
              />
              <Readout
                label={L('电阻功耗', 'Resistor power', '抵抗消費電力', '저항 소비전력')}
                value={feasible ? prV : '0'}
                unit={feasible ? prU : 'mW'}
                tone="volt"
                hint={feasible ? `${L('建议额定', 'use rating', '推奨定格', '권장 정격')} ≥ ${suggestRating(pR)}` : '—'}
              />
              <Readout
                label={L('LED 总功耗', 'Total LED power', 'LED 合計電力', 'LED 총 소비전력')}
                value={feasible ? plV : '0'}
                unit={feasible ? plU : 'mW'}
                tone="ink"
                hint={feasible ? `N·V_F·I = ${fmt(vfTotal, 1)} V × ${fmt(actualMa, 1)} mA` : '—'}
                className="col-span-2 sm:col-span-1"
              />
            </div>

            {/* I–V plot */}
            <div className="lab-panel p-4 sm:p-5">
              <div className="mb-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                <div>
                  <div className="eyebrow text-[10px]">{L('图解法', 'Graphical solution', '図式解法', '도해 해법')}</div>
                  <h4 className="mt-0.5 font-display text-base font-bold">{L('LED 串伏安特性与负载线', 'LED string I–V curve & load line', 'LED 直列の V–I 特性と負荷線', 'LED 직렬 V–I 특성과 부하선')}</h4>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-full" style={{ background: led.hex }} />
                    {L('LED 指数特性', 'LED exponential I–V', 'LED の指数特性', 'LED 지수 특성')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-full bg-current" />
                    {L('电阻负载线', 'Resistor load line', '抵抗の負荷線', '저항 부하선')}
                  </span>
                  {markers.length > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-current ring-2 ring-current/25" />
                      {L('工作点 Q', 'Operating point Q', '動作点 Q', '동작점 Q')}
                    </span>
                  )}
                </div>
              </div>
              <Plot
                width={540}
                height={268}
                xDomain={[0, xMax]}
                yDomain={[0, yMax]}
                series={[
                  { points: ledCurve, color: led.hex, width: 2.8 },
                  ...(loadLinePts.length ? [{ points: loadLinePts, color: TEAL, width: 2.2, dashed: true }] : []),
                ]}
                markers={markers}
                vLines={[{ value: vfTotal, color: '#7c8b96', label: `N·V_F = ${fmt(vfTotal, 1)} V` }]}
                xLabel={L('LED 串总电压 v (V)', 'Total LED string voltage v (V)', 'LED 直列の合計電圧 v (V)', 'LED 직렬 총전압 v (V)')}
                yLabel={L('电流 I (mA)', 'Current I (mA)', '電流 I (mA)', '전류 I (mA)')}
              />
              <p className="mt-2 text-[11.5px] leading-relaxed text-ink/60">
                {feasible
                  ? L(
                      '彩色曲线是 LED 串的正向特性（以工作点标定，每只 nV_T ≈ 55 mV）：电压略高于 N·V_F，电流就指数上升。青色虚线是电阻负载线 I = (Vs − v)/R_E12，交点 Q 就是实际工作点。',
                      'The coloured curve is the string I–V characteristic (calibrated at the operating point, nV_T ≈ 55 mV per LED): a little more than N·V_F makes the current rise exponentially. The teal dashed line is the resistor load line I = (Vs − v)/R_E12; their intersection Q is the actual operating point.',
                      '色付きの曲線は LED 直列の順方向特性です（動作点で較正、1 個あたり nV_T ≈ 55 mV）。N·V_F を少し超えるだけで電流が指数関数的に増えます。青い破線は抵抗の負荷線 I = (Vs − v)/R_E12 で、交点 Q が実際の動作点です。',
                      '색 곡선은 LED 직렬의 순방향 특성입니다(동작점으로 보정, LED당 nV_T ≈ 55 mV). N·V_F보다 조금만 높아도 전류가 지수적으로 증가합니다. 청록 점선은 저항 부하선 I = (Vs − v)/R_E12이며 교점 Q가 실제 동작점입니다.',
                    )
                  : L(
                      'V_s 低于 N·V_F，负载线 I = (Vs − v)/R 与 LED 曲线没有交点（在 v ≥ 0 范围内始终在曲线下方），因此无论选什么电阻 LED 都不会导通。',
                      'Vs is below N·V_F, so the load line I = (Vs − v)/R never intersects the LED curve for v ≥ 0 — no resistor value can make the string conduct.',
                      'Vs が N·V_F より低いため、負荷線 I = (Vs − v)/R は v ≥ 0 の範囲で LED 曲線と交わりません。どの抵抗値でも導通しません。',
                      'Vs가 N·V_F보다 낮아 부하선 I = (Vs − v)/R이 v ≥ 0 범위에서 LED 곡선과 만나지 않습니다. 어떤 저항값으로도 도통하지 않습니다.',
                    )}
              </p>
            </div>

            {/* why series resistor */}
            <div className="rounded-2xl border border-ink/10 bg-white/65 px-4 py-3.5">
              <div className="mb-1.5 flex items-center gap-2 font-display text-sm font-bold text-ink">
                <Zap className="h-4 w-4 text-signal" />
                {L('为什么 LED 必须串联限流电阻？', 'Why does an LED need a series resistor?', 'LED に直列抵抗が必須な理由', 'LED에 직렬 저항이 반드시 필요한 이유')}
              </div>
              <p className="text-[11.5px] leading-relaxed text-ink/65">
                {L(
                  'LED 的 I–V 曲线在导通后几乎垂直：正向电压只需再高 0.1–0.2 V，电流就会翻好几倍。若把 LED 直接接到电源上，电流只受极小的动态电阻限制，会瞬间超过 20 mA 额定值而烧毁。串联电阻吸收多余电压 Vs − N·V_F，把电流稳定在 I = (Vs − N·V_F)/R；同时 LED 的 V_F 随温度和批次变化，电阻越大，这种变化对电流的影响越小。',
                  'Once conducting, an LED’s I–V curve is almost vertical: 0.1–0.2 V more forward voltage can multiply the current several times. Connected directly to a supply, the current is limited only by a tiny dynamic resistance and quickly exceeds the 20 mA rating, destroying the LED. A series resistor absorbs the excess voltage Vs − N·V_F and fixes the current at I = (Vs − N·V_F)/R. Because V_F also drifts with temperature and part-to-part spread, a larger resistor drop makes the current more stable.',
                  'LED の V–I 曲線は導通後ほぼ垂直で、順方向電圧が 0.1〜0.2 V 上がるだけで電流が数倍になります。電源に直接つなぐと電流は微小な動抵抗だけで制限され、瞬時に 20 mA の定格を超えて破壊します。直列抵抗が余剰電圧 Vs − N·V_F を吸収し、I = (Vs − N·V_F)/R に電流を安定させます。V_F は温度やロットで変動するため、抵抗での電圧降下が大きいほど電流は安定します。',
                  'LED의 V–I 곡선은 도통 후 거의 수직이어서 순방향 전압이 0.1~0.2 V만 높아져도 전류가 몇 배로 커집니다. 전원에 직접 연결하면 전류가 아주 작은 동적 저항으로만 제한되어 순식간에 20 mA 정격을 넘어 소손됩니다. 직렬 저항이 남는 전압 Vs − N·V_F를 흡수해 전류를 I = (Vs − N·V_F)/R로 안정시킵니다. V_F는 온도와 개체 차이로 변하므로 저항 전압강하가 클수록 전류가 더 안정적입니다.',
                )}
              </p>
              <div className="mt-2.5 rounded-xl border border-ink/[0.08] bg-[#fbfaf6] px-3 py-2 font-mono text-[10.5px] leading-relaxed text-ink/55">
                {L('E12 系列（±10%）', 'E12 series (±10%)', 'E12 系列（±10%）', 'E12 계열(±10%)')}: 1.0 · 1.2 · 1.5 · 1.8 · 2.2 · 2.7 · 3.3 · 3.9 · 4.7 · 5.6 · 6.8 · 8.2 × 10ⁿ Ω
              </div>
            </div>
          </div>
        </div>
      </LabFrame>
    </div>
  );
}
