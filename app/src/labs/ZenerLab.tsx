import { useId, useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Flame, PowerOff, RotateCcw, ShieldCheck, Zap } from 'lucide-react';
import { Plot } from '../components/lab/Plot';
import { LabFrame, Readout, Segmented, Slider, StatusPill } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn, fmt } from '../lib/utils';
import type { LabProps } from './types';

/* ------------------------------------------------------------------ */
/* ZenerLab — reverse-breakdown shunt regulator operating point       */
/* ------------------------------------------------------------------ */

const INK = '#233746';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';

const RZ = 6; // zener dynamic resistance (Ω)
const PZ_MAX = 0.5; // rated zener dissipation (W)
const IZ_MIN = 1e-3; // minimum current for stiff regulation (A)

const VZ_OPTIONS = [3.3, 4.7, 5.1, 6.2, 7.5, 9.1, 12];

const DEFAULTS = { vin: 15, r: 470, rl: 1000, vz: 5.1 };

const FLOW_CSS = `
@keyframes zenerlab-flow { to { stroke-dashoffset: -28; } }
@keyframes zenerlab-glow { 0%, 100% { opacity: .28; } 50% { opacity: .7; } }
.zl-flow { animation: zenerlab-flow 1s linear infinite; }
.zl-glow { animation: zenerlab-glow 1.8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .zl-flow, .zl-glow { animation: none; } }
`;

/* ----------------------------- helpers ----------------------------- */

function Sub({ children }: { children: ReactNode }) {
  return <sub className="text-[0.72em] font-semibold">{children}</sub>;
}

function splitI(i: number): [string, string] {
  const a = Math.abs(i);
  if (a >= 1) return [fmt(i, 3), 'A'];
  if (a >= 1e-3) return [fmt(i * 1e3, 2), 'mA'];
  if (a >= 1e-6) return [fmt(i * 1e6, 2), 'µA'];
  return [fmt(i * 1e9, 2), 'nA'];
}

function splitP(p: number): [string, string] {
  const a = Math.abs(p);
  if (a >= 1) return [fmt(p, 2), 'W'];
  if (a >= 1e-3) return [fmt(p * 1e3, 1), 'mW'];
  return [fmt(p * 1e6, 1), 'µW'];
}

function fmtOhm(r: number): string {
  if (r >= 1000) return `${fmt(r / 1000, 2)} kΩ`;
  return `${fmt(r, 0)} Ω`;
}

function niceCeil(v: number): number {
  if (!(v > 0) || !Number.isFinite(v)) return 1;
  const exp = Math.floor(Math.log10(v));
  const base = 10 ** exp;
  const f = v / base;
  const nice = f <= 1 ? 1 : f <= 1.5 ? 1.5 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 3 ? 3 : f <= 4 ? 4 : f <= 5 ? 5 : f <= 6 ? 6 : f <= 8 ? 8 : 10;
  return nice * base;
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

function FlowDots({ d, color, duration, opacity, width = 3.2 }: { d: string; color: string; duration: number; opacity: number; width?: number }) {
  if (opacity <= 0.01) return null;
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray="0.5 13.5"
      opacity={opacity}
      className="zl-flow"
      style={{ animationDuration: `${duration}s` }}
    />
  );
}

type ZStatus = 'regulating' | 'cutoff' | 'overload' | 'overcurrent';

/* ------------------------------------------------------------------ */
/* Schematic                                                           */
/* ------------------------------------------------------------------ */

function ZenerSchematic({
  vin,
  r,
  rl,
  vz,
  vout,
  iR,
  iZ,
  iL,
  on,
  status,
}: {
  vin: number;
  r: number;
  rl: number;
  vz: number;
  vout: number;
  iR: number;
  iZ: number;
  iL: number;
  on: boolean;
  status: ZStatus;
}) {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const [irV, irU] = splitI(iR);
  const [izV, izU] = splitI(iZ);
  const [ilV, ilU] = splitI(iL);

  const zenerColor = on ? (status === 'overcurrent' ? '#b23a1b' : '#c84016') : '#7c8b96';
  const zenerFill = on ? (status === 'overcurrent' ? '#f6b8a6' : '#f9c9b5') : '#fffdf8';

  const zFlow = clamp(Math.abs(iZ) / 0.025, 0, 1);
  const lFlow = clamp(Math.abs(iL) / 0.025, 0, 1);
  const zDur = clamp(0.42 / Math.sqrt(zFlow + 0.05), 0.42, 2.6);
  const lDur = clamp(0.42 / Math.sqrt(lFlow + 0.05), 0.42, 2.6);
  const zOp = on && iZ > 5e-6 ? clamp(0.45 + 0.55 * Math.sqrt(zFlow), 0.45, 1) : 0;
  const lOp = iL > 5e-6 ? clamp(0.4 + 0.6 * Math.sqrt(lFlow), 0.4, 1) : 0;

  return (
    <svg
      viewBox="0 0 460 268"
      className="h-auto w-full"
      role="img"
      aria-label={L('齐纳稳压电路', 'Zener regulator circuit', 'ツェナー定電圧回路', '제너 정전압 회로')}
    >
      <defs>
        <filter id={`${uid}-glow`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      {/* wires */}
      <g className="schematic-wire">
        <path d="M62,119 V74 H146" />
        <path d={zigzagH(146, 74, 78)} />
        <path d="M224,74 H306" />
        <path d="M306,74 V128" />
        <path d="M306,152 V214" />
        <path d="M306,74 H392 V126" />
        <path d="M392,170 V214" />
        <path d="M62,169 V214 H392" />
      </g>

      {/* ground */}
      <g stroke={INK} strokeWidth={2} strokeLinecap="round">
        <line x1={230} y1={214} x2={230} y2={224} />
        <line x1={214} y1={224} x2={246} y2={224} />
        <line x1={220} y1={230} x2={240} y2={230} />
        <line x1={226} y1={236} x2={234} y2={236} />
      </g>

      {/* zener glow */}
      {on && (
        <circle
          cx={306}
          cy={140}
          r={30}
          fill={status === 'overcurrent' ? '#e0522b' : SIGNAL}
          filter={`url(#${uid}-glow)`}
          opacity={status === 'overcurrent' ? 0.6 : 0.34}
          className={status === 'overcurrent' ? 'zl-glow' : undefined}
        />
      )}

      {/* animated currents */}
      <FlowDots d="M226,74 H306 V128" color={SIGNAL} duration={zDur} opacity={zOp} />
      <FlowDots d="M306,74 H392 V126" color={TEAL} duration={lDur} opacity={lOp} />
      <FlowDots d="M392,214 H62 V169" color={TEAL} duration={lDur} opacity={lOp * 0.8} />
      <FlowDots d="M62,74 H146" color={SIGNAL} duration={zDur} opacity={lOp > 0 || zOp > 0 ? 1 : 0} />

      {/* source */}
      <circle cx={62} cy={144} r={25} fill="#fffdf8" stroke={INK} strokeWidth={2} />
      <text x={51} y={140} fontSize={14} fontWeight={800} fill="#c84016">+</text>
      <text x={51} y={158} fontSize={15} fontWeight={800} fill="#2b4152">−</text>
      <text x={76} y={108} fontSize={10.5} fontWeight={700} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
        Vin
      </text>
      <text x={76} y={196} fontSize={11} fontWeight={700} fill="#a56f0b" fontFamily="'JetBrains Mono Variable', monospace">
        Vin = {fmt(vin, 1)} V
      </text>

      {/* series resistor R */}
      <text x={185} y={38} textAnchor="middle" fontSize={11} fontWeight={700} fill={INK} fontFamily="'JetBrains Mono Variable', monospace">
        R = {fmtOhm(r)}
      </text>
      <text x={185} y={52} textAnchor="middle" fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.5)" fontFamily="'JetBrains Mono Variable', monospace">
        I_R = {irV} {irU}
      </text>

      {/* zener diode: cathode at top node, anode at ground */}
      <polygon
        points="306,128 291,152 321,152"
        fill={zenerFill}
        stroke={zenerColor}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <polyline
        points="291,133 296,128 316,128 321,123"
        fill="none"
        stroke={zenerColor}
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x={292} y={114} textAnchor="end" fontSize={11} fontWeight={700} fill={on ? '#c84016' : '#7c8b96'} fontFamily="'JetBrains Mono Variable', monospace">
        I_Z = {izV} {izU}
      </text>
      <text x={292} y={172} textAnchor="end" fontSize={10.5} fontWeight={700} fill="rgba(12,26,38,0.6)" fontFamily="'JetBrains Mono Variable', monospace">
        V_Z = {fmt(vz, 1)} V
      </text>

      {/* load resistor RL */}
      <rect x={380} y={126} width={24} height={44} rx={3} fill="#fffdf8" stroke={TEAL} strokeWidth={2.2} />
      <line x1={392} y1={126} x2={392} y2={170} stroke={TEAL} strokeWidth={2} strokeDasharray="2 6" opacity={0.55} />
      <text x={412} y={142} fontSize={11} fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">R_L</text>
      <text x={412} y={157} fontSize={10} fontWeight={600} fill="rgba(12,26,38,0.6)" fontFamily="'JetBrains Mono Variable', monospace">{fmtOhm(rl)}</text>
      <text x={402} y={190} textAnchor="start" fontSize={10} fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
        {ilV} {ilU}
      </text>

      {/* output node + label */}
      <circle cx={306} cy={74} r={4} fill={INK} />
      <circle cx={392} cy={74} r={3.4} fill={INK} />
      <circle cx={306} cy={214} r={3.4} fill={INK} />
      <circle cx={392} cy={214} r={3.4} fill={INK} />
      <text x={306} y={62} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={on ? '#075b58' : '#a56f0b'} fontFamily="'JetBrains Mono Variable', monospace">
        Vout = {fmt(vout, 2)} V
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Lab                                                                 */
/* ------------------------------------------------------------------ */

export default function ZenerLab(_props: LabProps) {
  const L = useL();
  const [vin, setVin] = useState(DEFAULTS.vin);
  const [r, setR] = useState(DEFAULTS.r);
  const [rl, setRl] = useState(DEFAULTS.rl);
  const [vz, setVz] = useState(DEFAULTS.vz);

  /* --- piecewise-linear zener operating point --- */
  const offV = (vin * rl) / (r + rl);
  let on = false;
  let iz = 0;
  let vout = offV;
  if (vin > vz) {
    const num = vin - vz - (r * vz) / rl;
    const den = r + RZ * (1 + r / rl);
    const izSolve = num / den;
    if (izSolve > 0) {
      on = true;
      iz = izSolve;
      vout = vz + iz * RZ;
    }
  }
  const il = vout / rl;
  const iR = (vin - vout) / r;
  const pz = vout * iz;
  const pr = iR * iR * r;

  const status: ZStatus = on
    ? pz > PZ_MAX
      ? 'overcurrent'
      : iz < IZ_MIN
        ? 'overload'
        : 'regulating'
    : vin <= vz
      ? 'cutoff'
      : 'overload';

  const reset = () => {
    setVin(DEFAULTS.vin);
    setR(DEFAULTS.r);
    setRl(DEFAULTS.rl);
    setVz(DEFAULTS.vz);
  };

  const [irV, irU] = splitI(iR);
  const [izV, izU] = splitI(iz);
  const [ilV, ilU] = splitI(il);
  const [pzV, pzU] = splitP(pz);

  const statusView = {
    regulating: {
      label: L('稳压中', 'Regulating', '定電圧動作', '정전압 동작'),
      tone: 'good' as const,
      icon: <ShieldCheck className="h-3.5 w-3.5" />,
      hint: L(
        '齐纳管反向击穿，电流在 1 mA 与额定功耗之间，输出电压被钳位在 V_Z 附近，负载变化时基本不变。',
        'The zener is in reverse breakdown with current between 1 mA and its power limit, so the output stays clamped near V_Z even as the load changes.',
        'ツェナーが逆降伏し、電流が 1 mA から定格電力の範囲にあれば、出力は V_Z 付近に固定され、負荷が変わってもほぼ一定です。',
        '제너가 역방향 항복 상태에서 전류가 1 mA와 정격 전력 사이에 있으면 출력이 V_Z 근처로 고정되어 부하가 변해도 거의 일정합니다.',
      ),
    },
    cutoff: {
      label: L('截止（未击穿）', 'Cutoff (not broken down)', 'カットオフ（未降伏）', '차단(항복 전)'),
      tone: 'neutral' as const,
      icon: <PowerOff className="h-3.5 w-3.5" />,
      hint: L(
        '输入电压 Vin 低于齐纳电压 V_Z，齐纳管无法反向击穿，相当于开路；输出只是 R 与 R_L 的分压，随负载明显变化。',
        'Vin is below V_Z, so the zener never breaks down and behaves as an open circuit. The output is merely the R–R_L divider voltage and varies strongly with load.',
        '入力電圧 Vin がツェナー電圧 V_Z より低いためツェナーは降伏せず、開放と等価です。出力は R と R_L の分圧電圧で、負荷により大きく変動します。',
        '입력 전압 Vin이 제너 전압 V_Z보다 낮아 제너가 항복하지 않고 개방과 같습니다. 출력은 R과 R_L의 분압 전압이며 부하에 따라 크게 변합니다.',
      ),
    },
    overload: {
      label: L('过载（稳压失效）', 'Overload (regulation lost)', '過負荷（定電圧不能）', '과부하(정전압 불가)'),
      tone: 'warn' as const,
      icon: <AlertTriangle className="h-3.5 w-3.5" />,
      hint: on
        ? L(
            '齐纳电流不足 1 mA，接近击穿拐点，动态电阻变大，输出电压开始随负载明显下降，稳压效果变差。',
            'Zener current is below 1 mA near the breakdown knee, so dynamic resistance rises, the output sags with load, and regulation becomes poor.',
            'ツェナー電流が 1 mA を下回り降伏の膝付近にあるため動抵抗が増え、負荷とともに出力が下がって定電圧性能が悪化します。',
            '제너 전류가 1 mA 미만으로 항복 무릎 근처에 있어 동저항이 커지고 부하에 따라 출력이 떨어져 정전압 성능이 나빠집니다.',
          )
        : L(
            'Vin 高于 V_Z，但 R 过大或 R_L 过小（负载过重），齐纳管分不到电流而截止，输出跌出稳压区。应减小 R 或减轻负载。',
            'Vin exceeds V_Z, but R is too large or R_L too small (load too heavy): the zener is starved and turns off, so the output falls out of regulation. Reduce R or lighten the load.',
            'Vin は V_Z より高いものの、R が大きすぎるか R_L が小さすぎる（過負荷）ため、ツェナーに電流が回らずオフになり出力が定電圧範囲を外れます。R を小さくするか負荷を軽くします。',
            'Vin은 V_Z보다 높지만 R이 너무 크거나 R_L이 너무 작아(과부하) 제너에 전류가 부족해 꺼지고 출력이 정전압 범위를 벗어납니다. R을 줄이거나 부하를 가볍게 하세요.',
          ),
    },
    overcurrent: {
      label: L('过流（超额定功耗）', 'Overcurrent (over rated power)', '過電流（定格電力超過）', '과전류(정격 전력 초과)'),
      tone: 'bad' as const,
      icon: <Flame className="h-3.5 w-3.5" />,
      hint: L(
        '齐纳功耗 P_Z 超过 0.5 W 额定值，结温升高，管子可能过热损坏；应增大限流电阻 R、降低 Vin 或减轻负载。',
        'Zener dissipation exceeds the 0.5 W rating, junction temperature rises and the device may fail from overheating. Increase R, lower Vin, or lighten the load.',
        'ツェナー消費電力が定格 0.5 W を超えており、接合温度が上昇して熱破壊の恐れがあります。R を大きくするか Vin を下げるか負荷を軽くします。',
        '제너 소비전력이 정격 0.5 W를 넘어 접합 온도가 상승하고 과열로 파손될 수 있습니다. R을 키우거나 Vin을 낮추거나 부하를 가볍게 하세요.',
      ),
    },
  }[status];

  /* --- I–V plot: zener characteristic + source/load line --- */
  const yMax = niceCeil(Math.max((vin / r) * 1000, iz * 1000 * 1.35, 8));
  const zenerPts: [number, number][] = [
    [0, 0],
    [vz, 0],
  ];
  const vTop = Math.min(25, vz + (yMax / 1000) * RZ * 1.1);
  for (let k = 1; k <= 24; k++) {
    const v = vz + ((vTop - vz) * k) / 24;
    zenerPts.push([v, ((v - vz) / RZ) * 1000]);
  }
  const loadLine: [number, number][] = [
    [0, (vin / r) * 1000],
    [offV, 0],
  ];
  const qMarker = { x: vout, y: iz * 1000, color: TEAL, r: 5.5, ring: true, label: 'Q' };
  const vocOk = offV > vz + 1e-6;
  const izOk = iz >= IZ_MIN;
  const pzOk = pz <= PZ_MAX;

  const checkRow = (ok: boolean, label: ReactNode, value: ReactNode) => (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-ink/[0.08] bg-white/65 px-2.5 py-2">
      <span className="flex min-w-0 items-center gap-2">
        {ok ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1e7a43]" />
        ) : (
          <AlertTriangle className="h-4 w-4 shrink-0 text-signal" />
        )}
        <span className="text-[11.5px] leading-snug text-ink/70">{label}</span>
      </span>
      <span className={cn('shrink-0 font-mono text-[11px] font-bold', ok ? 'text-[#1e6b39]' : 'text-signal-dark')}>{value}</span>
    </div>
  );

  return (
    <div className="space-y-4">
      <style>{FLOW_CSS}</style>
      <LabFrame>
        {/* header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white/50 px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal-dark">
              <Zap size={19} />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold leading-tight text-ink sm:text-lg">
                {L('齐纳稳压二极管实验台', 'Zener Regulator Bench', 'ツェナー定電圧ラボ', '제너 정전압 실험대')}
              </h3>
              <p className="mt-0.5 text-xs leading-snug text-ink/55">
                {L(
                  '调节输入电压、限流电阻与负载，观察反向击穿如何把输出钳位在 V_Z 附近。',
                  'Adjust input voltage, series resistance and load to see reverse breakdown clamp the output near V_Z.',
                  '入力電圧・直列抵抗・負荷を変え、逆降伏が出力を V_Z 付近に固定する様子を観察します。',
                  '입력 전압, 직렬 저항, 부하를 조절하며 역방향 항복이 출력을 V_Z 근처로 고정하는 모습을 관찰하세요.',
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill tone={statusView.tone}>
              {statusView.icon}
              {statusView.label}
            </StatusPill>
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
                <h4 className="mt-1 font-display text-base font-bold">{L('调节参数', 'Operating conditions', '動作条件', '동작 조건')}</h4>
              </div>

              <Slider
                label={L('输入电压 Vin', 'Input voltage Vin', '入力電圧 Vin', '입력 전압 Vin')}
                value={vin}
                min={8}
                max={24}
                step={0.5}
                unit="V"
                digits={1}
                color="volt"
                onChange={setVin}
                hint={`V_Z = ${fmt(vz, 1)} V`}
              />

              <div>
                <div className="mb-2 text-xs font-medium text-ink/65">
                  {L('齐纳稳压值 V_Z', 'Zener voltage V_Z', 'ツェナー電圧 V_Z', '제너 전압 V_Z')}
                </div>
                <Segmented<number>
                  size="sm"
                  value={vz}
                  onChange={setVz}
                  options={VZ_OPTIONS.map((v) => ({ value: v, label: `${v} V` }))}
                />
              </div>

              <Slider
                label={L('限流电阻 R', 'Series resistor R', '直列抵抗 R', '직렬 저항 R')}
                value={r}
                min={100}
                max={2000}
                step={10}
                unit="Ω"
                digits={0}
                onChange={setR}
                hint={L('小 → 大电流', 'small → more current', '小 → 電流大', '작음 → 전류 큼')}
              />

              <Slider
                label={L('负载电阻 R_L', 'Load resistance R_L', '負荷抵抗 R_L', '부하 저항 R_L')}
                value={rl}
                min={200}
                max={10000}
                step={50}
                unit="Ω"
                digits={0}
                color="teal"
                onChange={setRl}
                hint={`${fmtOhm(rl)} · ${L('重载 ← → 轻载', 'heavy ← → light', '重負荷 ← → 軽負荷', '무거움 ← → 가벼움')}`}
              />

              <div className="rounded-xl border border-ink/10 bg-white/65 px-3 py-2.5 text-[11.5px] leading-relaxed text-ink/65">
                <span className="font-semibold text-ink/80">{L('模型：', 'Model: ', 'モデル：', '모델: ')}</span>
                {L(
                  `反向击穿后 V_out = V_Z + I_Z·r_z，r_z = ${RZ} Ω；未击穿时齐纳等效为开路。额定功耗 0.5 W。`,
                  `once broken down, V_out = V_Z + I_Z·r_z with r_z = ${RZ} Ω; below breakdown the zener is an open circuit. Rated dissipation 0.5 W.`,
                  `逆降伏後は V_out = V_Z + I_Z·r_z（r_z = ${RZ} Ω）、未降伏時は開放と等価です。定格電力 0.5 W。`,
                  `역방향 항복 후 V_out = V_Z + I_Z·r_z(r_z = ${RZ} Ω), 항복 전에는 개방과 같습니다. 정격 전력 0.5 W.`,
                )}
              </div>
            </div>

            {/* design check */}
            <div className="lab-panel space-y-2 p-4 sm:p-5">
              <h4 className="font-display text-sm font-bold">{L('设计检查', 'Design check', '設計チェック', '설계 점검')}</h4>
              {checkRow(
                vocOk,
                L('空载分压 Voc > V_Z（能否击穿）', 'Open-circuit divider Voc > V_Z (can it break down?)', '無負荷分圧 Voc > V_Z（降伏できるか）', '무부하 분압 Voc > V_Z(항복 가능?)'),
                `${fmt(offV, 2)} V ${vocOk ? '>' : '≤'} ${fmt(vz, 1)} V`,
              )}
              {checkRow(
                izOk,
                L('齐纳电流 I_Z ≥ 1 mA（稳压刚度）', 'Zener current I_Z ≥ 1 mA (stiff regulation)', 'ツェナー電流 I_Z ≥ 1 mA（定電圧の硬さ）', '제너 전류 I_Z ≥ 1 mA(정전압 강도)'),
                `${izV} ${izU}`,
              )}
              {checkRow(
                pzOk,
                L('齐纳功耗 P_Z ≤ 0.5 W（热限制）', 'Zener power P_Z ≤ 0.5 W (thermal limit)', 'ツェナー電力 P_Z ≤ 0.5 W（熱制限）', '제너 전력 P_Z ≤ 0.5 W(열 제한)'),
                `${pzV} ${pzU}`,
              )}
              <div className="pt-1 text-[10.5px] leading-relaxed text-ink/50">
                {L(
                  '限流电阻还承担 (Vin − Vout)²/R 的功耗，实际应选 0.25 W 以上并留余量。',
                  'R also dissipates (Vin − Vout)²/R; in practice pick a 0.25 W (or larger) part with margin.',
                  'R は (Vin − Vout)²/R も消費するため、実際は 0.25 W 以上の抵抗を余裕をもって選びます。',
                  'R은 (Vin − Vout)²/R의 전력도 소비하므로 실제로는 0.25 W 이상 저항을 여유 있게 선택합니다.',
                )}
              </div>
            </div>
          </div>

          {/* ---------------------- schematic + plot ---------------------- */}
          <div className="space-y-4 lg:col-span-8">
            <div className="lab-panel p-4 sm:p-5">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="eyebrow text-[10px]">{L('实时电路', 'Live circuit', 'ライブ回路', '실시간 회로')}</div>
                  <h4 className="mt-0.5 font-display text-base font-bold">{L('并联型齐纳稳压电路', 'Shunt zener regulator', 'シャント型ツェナー定電圧回路', '션트 제너 정전압 회로')}</h4>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink/60">
                  <span className="inline-flex items-center gap-1.5"><span className="inline-block h-1 w-4 rounded-full bg-signal" />{L('齐纳支路电流', 'Zener branch', 'ツェナー支路', '제너 가지')}</span>
                  <span className="inline-flex items-center gap-1.5"><span className="inline-block h-1 w-4 rounded-full bg-current" />{L('负载电流', 'Load current', '負荷電流', '부하 전류')}</span>
                </div>
              </div>
              <ZenerSchematic vin={vin} r={r} rl={rl} vz={vz} vout={vout} iR={iR} iZ={iz} iL={il} on={on} status={status} />
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] text-ink/50">
                <span>KVL: Vin = I_R·R + Vout</span>
                <span>KCL: I_R = I_Z + I_L</span>
                <span>P_R = {fmt(pr * 1000, pr * 1000 < 100 ? 1 : 0)} mW</span>
              </div>
            </div>

            {/* status strip + readouts */}
            <div
              className={cn(
                'rounded-2xl border px-4 py-3 text-[11.5px] leading-relaxed',
                status === 'regulating' && 'border-[#1e6b39]/20 bg-[#e4f3e8]/70 text-ink/70',
                status === 'cutoff' && 'border-ink/10 bg-white/65 text-ink/65',
                status === 'overload' && 'border-[#98600b]/25 bg-[#fdf1d7]/70 text-ink/70',
                status === 'overcurrent' && 'border-[#b23a1b]/25 bg-[#fde5df]/70 text-ink/70',
              )}
            >
              <span className="font-semibold text-ink/85">{statusView.label}{L('：', ': ', '：', ': ')}</span>
              {statusView.hint}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
              <Readout
                label={<>V<Sub>out</Sub></>}
                value={fmt(vout, 2)}
                unit="V"
                tone={on ? 'teal' : 'warn'}
                hint={on ? `V_Z + I_Z·r_z` : L('R 与 R_L 分压', 'R–R_L divider', 'R と R_L の分圧', 'R–R_L 분압')}
              />
              <Readout
                label={<>I<Sub>R</Sub></>}
                value={irV}
                unit={irU}
                tone="ink"
                hint="(Vin − Vout) / R"
              />
              <Readout
                label={<>I<Sub>Z</Sub></>}
                value={izV}
                unit={izU}
                tone={on ? 'signal' : 'ink'}
                hint={on ? `I_R − I_L` : L('齐纳截止：0', 'zener off: 0', 'ツェナーオフ：0', '제너 오프: 0')}
              />
              <Readout
                label={<>I<Sub>L</Sub></>}
                value={ilV}
                unit={ilU}
                tone="teal"
                hint="Vout / R_L"
              />
              <Readout
                label={<>P<Sub>Z</Sub></>}
                value={pzV}
                unit={pzU}
                tone={pzOk ? 'volt' : 'signal'}
                hint={`${L('上限', 'limit', '上限', '상한')} 0.5 W · ${Math.round((pz / PZ_MAX) * 100)}%`}
                className="col-span-2 sm:col-span-1"
              />
            </div>

            {/* reverse I–V + load line */}
            <div className="lab-panel p-4 sm:p-5">
              <div className="mb-2 flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
                <div>
                  <div className="eyebrow text-[10px]">{L('图解法', 'Graphical solution', '図式解法', '도해 해법')}</div>
                  <h4 className="mt-0.5 font-display text-base font-bold">{L('反向伏安特性与负载线', 'Reverse I–V characteristic & load line', '逆方向 V–I 特性と負荷線', '역방향 V–I 특성과 부하선')}</h4>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink/60">
                  <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-signal" />{L('齐纳反向特性', 'Zener reverse I–V', 'ツェナー逆特性', '제너 역특성')}</span>
                  <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-current" />{L('电源可提供电流', 'Available source current', '電源が供給できる電流', '전원 공급 가능 전류')}</span>
                  <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-current ring-2 ring-current/25" />{L('工作点 Q', 'Operating point Q', '動作点 Q', '동작점 Q')}</span>
                </div>
              </div>
              <Plot
                width={520}
                height={272}
                xDomain={[0, 25]}
                yDomain={[0, yMax]}
                xTicks={[0, 5, 10, 15, 20, 25]}
                series={[
                  { points: zenerPts, color: SIGNAL, width: 2.8 },
                  { points: loadLine, color: TEAL, width: 2.2, dashed: true },
                ]}
                markers={[qMarker]}
                vLines={[{ value: vz, color: '#7c8b96', label: `V_Z = ${fmt(vz, 1)} V` }]}
                xLabel={L('齐纳两端电压 v (V)', 'Voltage across zener v (V)', 'ツェナー両端電圧 v (V)', '제너 양단 전압 v (V)')}
                yLabel={L('齐纳电流 I_Z (mA)', 'Zener current I_Z (mA)', 'ツェナー電流 I_Z (mA)', '제너 전류 I_Z (mA)')}
              />
              <p className="mt-2 text-[11.5px] leading-relaxed text-ink/60">
                {L(
                  '虚线是电源经 R 扣除负载电流后“多余”的电流 I_Z(v) = (Vin − v)/R − v/R_L；它与齐纳反向曲线的交点就是工作点 Q。击穿后曲线几乎竖直：电流大幅变化，电压只移动 I_Z·r_z。',
                  'The dashed line is the surplus current the source can deliver through R after feeding the load: I_Z(v) = (Vin − v)/R − v/R_L. Its intersection with the zener curve is the operating point Q. Past breakdown the curve is nearly vertical: current swings widely while the voltage moves only I_Z·r_z.',
                  '破線は電源が R を通して負荷へ流した後に残る余剰電流 I_Z(v) = (Vin − v)/R − v/R_L です。ツェナー逆特性との交点が動作点 Q です。降伏後は曲線がほぼ垂直で、電流が大きく変わっても電圧は I_Z·r_z しか動きません。',
                  '점선은 전원이 R을 통해 부하에 공급한 뒤 남는 잉여 전류 I_Z(v) = (Vin − v)/R − v/R_L입니다. 제너 역특성 곡선과의 교점이 동작점 Q입니다. 항복 후 곡선은 거의 수직이라 전류가 크게 변해도 전압은 I_Z·r_z만큼만 움직입니다.',
                )}
              </p>
            </div>
          </div>
        </div>
      </LabFrame>
    </div>
  );
}
