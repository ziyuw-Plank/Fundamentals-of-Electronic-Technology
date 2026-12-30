import { useId, useState, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import { Plot } from '../components/lab/Plot';
import { Readout, Segmented, Slider, StatusPill } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn, fmt } from '../lib/utils';
import type { LabProps } from './types';

/* ------------------------------------------------------------------ */
/* ZenerLab — Zener diode shunt regulator with load-line analysis      */
/* ------------------------------------------------------------------ */

const ZENER_CSS = `
@keyframes zenerlab-flow { to { stroke-dashoffset: -36; } }
@keyframes zenerlab-pulse { 0%, 100% { opacity: .3; } 50% { opacity: .82; } }
.zl-flow { animation: zenerlab-flow 1.2s linear infinite; }
.zl-pulse { animation: zenerlab-pulse 2.2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .zl-flow, .zl-pulse { animation: none; } }
`;

const IZ_MIN_MA = 5;
const IZ_MAX_MA = 40;
const RZ = 4; // Zener dynamic resistance in breakdown (Ω)
const VZ_OPTIONS = [3.3, 4.7, 5.1, 6.2, 9.1, 12];

type ZenerStatus = 'reg' | 'off' | 'heavy' | 'danger';

function splitCurrent(a: number): { value: string; unit: string } {
  const abs = Math.abs(a);
  if (abs === 0) return { value: '0', unit: 'mA' };
  if (abs >= 1) return { value: fmt(a, 2), unit: 'A' };
  if (abs >= 1e-3) return { value: fmt(a * 1e3, 2), unit: 'mA' };
  return { value: fmt(a * 1e6, 1), unit: 'µA' };
}

function fmtOhms(v: number): string {
  if (v >= 1000) return `${fmt(v / 1000, 2)} kΩ`;
  return `${fmt(v, 0)} Ω`;
}

interface ZenerSolution {
  status: ZenerStatus;
  vout: number;
  ir: number; // A
  il: number; // A
  iz: number; // A
  pz: number; // W
  vth: number;
  rth: number;
}

function solveZener(vin: number, r: number, rl: number, vz: number): ZenerSolution {
  const vth = (vin * rl) / (r + rl);
  const rth = (r * rl) / (r + rl);
  if (vth <= vz) {
    const vout = vth;
    const ir = vin / (r + rl);
    const il = vout / rl;
    return { status: 'off', vout, ir, il, iz: 0, pz: 0, vth, rth };
  }
  // Breakdown: vout = vz + rz * iz, iz = (vin - vout)/r - vout/rl
  const vout = (vz + (RZ * vin) / r) / (1 + RZ / r + RZ / rl);
  const ir = (vin - vout) / r;
  const il = vout / rl;
  const iz = ir - il;
  if (iz <= 0) {
    const vo = vth;
    const i = vin / (r + rl);
    return { status: 'off', vout: vo, ir: i, il: vo / rl, iz: 0, pz: 0, vth, rth };
  }
  const izMA = iz * 1e3;
  const status: ZenerStatus = izMA > IZ_MAX_MA ? 'danger' : izMA >= IZ_MIN_MA ? 'reg' : 'heavy';
  return { status, vout, ir, il, iz, pz: vout * iz, vth, rth };
}

/* ------------------------- schematic ------------------------------- */

function FlowDots({ d, color = '#ee5b2b', duration = 1.2, opacity = 1, width = 3.2 }: { d: string; color?: string; duration?: number; opacity?: number; width?: number }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray="0.5 17.5"
      className="zl-flow"
      style={{ animationDuration: `${duration}s`, opacity }}
    />
  );
}

function ZenerSchematic({ s, vin, r, rl, vz }: { s: ZenerSolution; vin: number; r: number; rl: number; vz: number }) {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const zenerOn = s.iz > 1e-9;
  const zColor = s.status === 'danger' ? '#b23a1b' : s.status === 'heavy' ? '#e8a520' : '#ee5b2b';
  const zStroke = s.status === 'danger' ? '#8f2c13' : s.status === 'heavy' ? '#a56f0b' : '#c84016';
  const izMA = s.iz * 1e3;
  const iR = splitCurrent(s.ir);
  const iZ = splitCurrent(s.iz);
  const iL = splitCurrent(s.il);
  const zFlowDuration = clamp(2.2 - izMA / 25, 0.65, 2.2);
  const mainFlowDuration = clamp(2.2 - (s.ir * 1e3) / 40, 0.7, 2.2);
  const dim = !zenerOn;

  return (
    <svg viewBox="0 0 492 248" className="h-auto w-full" role="img" aria-label={L('稳压管稳压电路', 'Zener regulator circuit', 'ツェナー安定化回路', '제너 안정화 회로')}>
      {/* wires */}
      <g className="schematic-wire">
        <path d="M52,106 V54 H122" />
        <path d="M178,54 H376 V204 H52 V150" />
        <path d="M262,54 V100 M262,132 V204" />
        <path d="M376,54 V94 M376,150 V204" />
        <path d="M158,204 V214" />
      </g>
      {/* ground */}
      <g stroke="#233746" strokeLinecap="round">
        <line x1={146} y1={214} x2={170} y2={214} strokeWidth={2} />
        <line x1={151} y1={220} x2={165} y2={220} strokeWidth={2} />
        <line x1={155.5} y1={226} x2={160.5} y2={226} strokeWidth={2} />
      </g>

      {/* animated currents */}
      <FlowDots d="M52,54 H376 V204 H52 V150" duration={mainFlowDuration} opacity={0.95} />
      {zenerOn && <FlowDots d="M262,54 V204" duration={zFlowDuration} opacity={izMA >= IZ_MIN_MA ? 1 : 0.5} />}

      {/* source */}
      <circle cx={52} cy={128} r={22} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
      <text x={42} y={124} fontSize={13} fontWeight={800} fill="#c84016">+</text>
      <text x={42} y={142} fontSize={13} fontWeight={800} fill="#2b4152">−</text>
      <text x={52} y={132} dx={9} fontSize={9.5} fontWeight={700} fill="rgba(12,26,38,0.5)" fontFamily="'JetBrains Mono Variable', monospace">V</text>
      <text x={22} y={192} fontSize={11} fontWeight={700} fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
        V_in = {fmt(vin, 1)} V
      </text>

      {/* series resistor R */}
      <rect x={122} y={42} width={56} height={24} rx={2.5} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
      <line x1={130} y1={54} x2={170} y2={54} stroke="rgba(35,55,70,0.25)" strokeWidth={5} />
      <text x={150} y={59} textAnchor="middle" fontSize={11} fontWeight={800} fill="#233746" fontFamily="'JetBrains Mono Variable', monospace" paintOrder="stroke" stroke="#fffdf8" strokeWidth={4}>R</text>
      <text x={150} y={84} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
        {fmtOhms(r)}
      </text>
      <text x={218} y={38} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
        I_R = {iR.value} {iR.unit}
      </text>
      {/* arrow heads on top rail */}
      {[196, 210, 224].map((x) => (
        <path key={x} d={`M${x},48 l7,6 l-7,6`} fill="none" stroke="#ee5b2b" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
      ))}

      {/* node */}
      <circle cx={262} cy={54} r={3.6} className="schematic-node" />
      <circle cx={262} cy={54} r={8} fill="#ee5b2b" opacity={0.14} />

      {/* Zener diode */}
      {zenerOn && <circle cx={262} cy={118} r={22} fill={zColor} opacity={0.17} className="zl-pulse" />}
      <line x1={262} y1={100} x2={262} y2={106} stroke="#233746" strokeWidth={2} />
      <polygon
        points="250,131 274,131 262,107"
        fill={zenerOn ? zColor : '#fffdf8'}
        stroke={zenerOn ? zStroke : '#233746'}
        strokeWidth={2}
        strokeLinejoin="round"
        opacity={dim ? 0.55 : 1}
      />
      {/* Zener cathode bar with bent ends */}
      <polyline
        points="246,100 250,104 274,104 278,100"
        fill="none"
        stroke={zenerOn ? zStroke : '#233746'}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={dim ? 0.6 : 1}
      />
      <line x1={262} y1={131} x2={262} y2={132} stroke="#233746" strokeWidth={2} />
      <text x={288} y={100} fontSize={10.5} fontWeight={700} fill={zenerOn ? zStroke : 'rgba(12,26,38,0.45)'} fontFamily="'JetBrains Mono Variable', monospace">
        D_Z
      </text>
      <text x={288} y={114} fontSize={10} fontWeight={600} fill="rgba(12,26,38,0.6)" fontFamily="'JetBrains Mono Variable', monospace">
        V_Z = {fmt(vz, 1)} V
      </text>
      <text x={288} y={128} fontSize={9} fontWeight={600} fill={zenerOn ? zStroke : 'rgba(12,26,38,0.45)'}>
        {zenerOn ? L('反向击穿 · 稳压', 'in breakdown', '降伏・安定', '항복·안정') : L('未击穿 · 截止', 'off', '未降伏', '차단')}
      </text>
      <text x={288} y={164} fontSize={10.5} fontWeight={700} fill={zenerOn ? '#c84016' : 'rgba(12,26,38,0.42)'} fontFamily="'JetBrains Mono Variable', monospace">
        I_Z = {iZ.value} {iZ.unit}
      </text>

      {/* load resistor RL */}
      <rect x={364} y={94} width={24} height={56} rx={2.5} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
      <line x1={376} y1={102} x2={376} y2={142} stroke="rgba(35,55,70,0.25)" strokeWidth={5} />
      <text x={400} y={116} fontSize={10.5} fontWeight={700} fill="#233746" fontFamily="'JetBrains Mono Variable', monospace">R_L</text>
      <text x={400} y={130} fontSize={10.5} fontWeight={700} fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
        {fmtOhms(rl)}
      </text>
      <text x={400} y={146} fontSize={10.5} fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
        I_L = {iL.value} {iL.unit}
      </text>

      {/* output voltage tag */}
      <text x={446} y={24} textAnchor="end" fontSize={11.5} fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
        V_o = {fmt(s.vout, 2)} V
      </text>
      <text x={396} y={72} fontSize={12} fontWeight={800} fill="#c84016">+</text>
      <text x={396} y={198} fontSize={12} fontWeight={800} fill="#2b4152">−</text>

    </svg>
  );
}

/* ------------------------------ root ------------------------------- */

export function ZenerLab({ config }: LabProps) {
  const L = useL();
  const num = (v: unknown, fb: number, lo: number, hi: number) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, lo, hi) : fb);

  const [vin, setVin] = useState(() => num(config?.vin, 12, 8, 24));
  const [r, setR] = useState(() => num(config?.r, 470, 100, 2000));
  const [rl, setRl] = useState(() => num(config?.rl, 1000, 200, 10000));
  const [vz, setVz] = useState(() => {
    const c = num(config?.vz, 5.1, 3.3, 12);
    return VZ_OPTIONS.reduce((best, opt) => (Math.abs(opt - c) < Math.abs(best - c) ? opt : best), VZ_OPTIONS[0]);
  });

  const s = solveZener(vin, r, rl, vz);
  const izMA = s.iz * 1e3;
  const pzMW = s.pz * 1000;
  const iR = splitCurrent(s.ir);
  const iL = splitCurrent(s.il);
  const iZ = splitCurrent(s.iz);

  const statusView: Record<ZenerStatus, { label: string; tone: 'good' | 'neutral' | 'warn' | 'bad' }> = {
    reg: { label: L('稳压正常', 'Regulation OK', '安定化 OK', '안정화 정상'), tone: 'good' },
    off: { label: L('稳压管截止', 'Zener off', 'ツェナーオフ', '제너 차단'), tone: 'neutral' },
    heavy: { label: L('负载过重 · 失去稳压', 'Load too heavy · no regulation', '負荷過大・安定化不能', '부하 과다 · 안정화 불가'), tone: 'warn' },
    danger: { label: L('电流过大 · 危险', 'Overcurrent · danger', '過電流・危険', '과전류 · 위험'), tone: 'bad' },
  };

  const hint =
    s.status === 'reg'
      ? L(
          `I_Z = ${fmt(izMA, 2)} mA，位于 5–40 mA 安全区。稳压管工作于反向击穿区，输出被钳位在 V_Z 附近（V_o = V_Z + r_z·I_Z）。`,
          `I_Z = ${fmt(izMA, 2)} mA, safely inside 5–40 mA. The Zener is in reverse breakdown and clamps the output near V_Z (V_o = V_Z + r_z·I_Z).`,
          `I_Z = ${fmt(izMA, 2)} mA で 5–40 mA の安全領域内です。ツェナーは逆降伏領域にあり、出力は V_Z 付近にクランプされます（V_o = V_Z + r_z·I_Z）。`,
          `I_Z = ${fmt(izMA, 2)} mA로 5–40 mA 안전 범위 안입니다. 제너가 역방향 항복 영역에서 출력을 V_Z 근처로 고정합니다(V_o = V_Z + r_z·I_Z).`,
        )
      : s.status === 'off'
        ? vin <= vz
          ? L(
              `输入电压 ${fmt(vin, 1)} V 不高于稳压值 ${fmt(vz, 1)} V，稳压管无法击穿。输出由 R 与 R_L 分压得到 ${fmt(s.vout, 2)} V。`,
              `The input ${fmt(vin, 1)} V is not above V_Z = ${fmt(vz, 1)} V, so the Zener cannot break down. Output is set by the R–R_L divider: ${fmt(s.vout, 2)} V.`,
              `入力 ${fmt(vin, 1)} V が V_Z = ${fmt(vz, 1)} V を超えないため、ツェナーは降伏しません。出力は R と R_L の分圧で ${fmt(s.vout, 2)} V です。`,
              `입력 ${fmt(vin, 1)} V가 V_Z = ${fmt(vz, 1)} V보다 높지 않아 제너가 항복하지 못합니다. 출력은 R–R_L 분압으로 ${fmt(s.vout, 2)} V입니다.`,
            )
          : L(
              `开路分压 V_th = V_in·R_L/(R+R_L) = ${fmt(s.vth, 2)} V，低于 V_Z = ${fmt(vz, 1)} V，稳压管未击穿。此时输出仅 ${fmt(s.vout, 2)} V——减小 R、提高 V_in 或减轻负载（增大 R_L）才能稳压。`,
              `The open-circuit divider voltage V_th = V_in·R_L/(R+R_L) = ${fmt(s.vth, 2)} V sits below V_Z = ${fmt(vz, 1)} V, so the Zener stays off. The output is only ${fmt(s.vout, 2)} V — reduce R, raise V_in or lighten the load (larger R_L) to restore regulation.`,
              `無負荷時の分圧 V_th = V_in·R_L/(R+R_L) = ${fmt(s.vth, 2)} V が V_Z = ${fmt(vz, 1)} V より低いため、ツェナーはオフのままです。出力は ${fmt(s.vout, 2)} V しかありません。R を小さく、V_in を高く、または負荷を軽く（R_L を大きく）すると安定化します。`,
              `개방 분압 V_th = V_in·R_L/(R+R_L) = ${fmt(s.vth, 2)} V가 V_Z = ${fmt(vz, 1)} V보다 낮아 제너가 꺼져 있습니다. 출력은 ${fmt(s.vout, 2)} V뿐입니다. R을 줄이거나 V_in을 높이거나 부하를 가볍게(R_L 증가) 해야 안정화됩니다.`,
            )
        : s.status === 'heavy'
          ? L(
              `稳压管已击穿，但 I_Z 仅 ${fmt(izMA, 2)} mA，低于 5 mA 拐点电流：负载过重（或 R 偏大），稳压管接近截止，实际电压将明显跌落。请减小 R、提高 V_in 或增大 R_L。`,
              `The Zener conducts, but I_Z is only ${fmt(izMA, 2)} mA — below the 5 mA knee current. The load is too heavy (or R too large); in practice the output will sag below V_Z. Reduce R, raise V_in or increase R_L.`,
              `ツェナーは導通していますが、I_Z は ${fmt(izMA, 2)} mA と 5 mA のニー電流を下回ります。負荷過大（または R が大きすぎ）で、実際の出力は V_Z より大きく低下します。R を小さく、V_in を高く、または R_L を大きくしてください。`,
              `제너가 도통하지만 I_Z가 ${fmt(izMA, 2)} mA로 5 mA 니 전류보다 낮습니다. 부하가 너무 무겁거나 R이 큽니다. 실제 출력은 V_Z 아래로 떨어집니다. R을 줄이거나 V_in을 높이거나 R_L을 키우세요.`,
            )
          : L(
              `I_Z = ${fmt(izMA, 1)} mA，超过 40 mA 安全上限；稳压管功耗达 ${fmt(pzMW, 0)} mW，可能过热损坏。请增大 R 或降低 V_in。`,
              `I_Z = ${fmt(izMA, 1)} mA exceeds the 40 mA safe limit; the Zener dissipates ${fmt(pzMW, 0)} mW and may overheat. Increase R or lower V_in.`,
              `I_Z = ${fmt(izMA, 1)} mA は 40 mA の安全上限を超え、ツェナーの消費電力は ${fmt(pzMW, 0)} mW に達します。過熱破損の恐れがあるため、R を大きくするか V_in を下げてください。`,
              `I_Z = ${fmt(izMA, 1)} mA가 40 mA 안전 한도를 초과합니다. 제너 소비전력이 ${fmt(pzMW, 0)} mW에 달해 과열로 손상될 수 있습니다. R을 키우거나 V_in을 낮추세요.`,
            );

  // plot scaling
  const xMax = vz <= 6.2 ? 10 : 14;
  const xTicks = xMax === 10 ? [0, 2, 4, 6, 8, 10] : [0, 2, 4, 6, 8, 10, 12, 14];
  const yMax = izMA > 110 ? 240 : izMA > 50 ? 120 : 60;
  const yMin = -yMax * 0.035;
  const yTicks = yMax === 60 ? [0, 10, 20, 30, 40, 50, 60] : yMax === 120 ? [0, 20, 40, 60, 80, 100, 120] : [0, 40, 80, 120, 160, 200, 240];

  const zenerPts: [number, number][] = [[0, 0], [vz, 0]];
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const iMa = (yMax * 1.05 * i) / steps;
    zenerPts.push([vz + (RZ * iMa) / 1000, iMa]);
  }
  const loadLineY0 = (s.vth / s.rth) * 1000;
  const loadLinePts: [number, number][] = [
    [0, loadLineY0],
    [s.vth, 0],
  ];
  const markerY = clamp(izMA, 0, yMax * 0.98);
  const markerX = clamp(s.vout, 0, xMax);

  const reset = () => {
    setVin(12);
    setR(470);
    setRl(1000);
    setVz(5.1);
  };

  const toneForIz = s.status === 'reg' ? 'good' : s.status === 'off' ? 'ink' : s.status === 'heavy' ? 'warn' : 'warn';

  return (
    <div className="space-y-4">
      <style>{ZENER_CSS}</style>
      <div className="grid gap-4 lg:grid-cols-12">
        {/* controls */}
        <div className="space-y-4 lg:col-span-4">
          <div className="lab-panel space-y-5 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="eyebrow text-[10px]">{L('实验参数', 'Controls', '実験パラメータ', '실험 파라미터')}</div>
                <h3 className="mt-1 font-display text-base font-bold leading-tight">{L('稳压管并联稳压器', 'Zener shunt regulator', 'ツェナーシャントレギュレータ', '제너 션트 레귤레이터')}</h3>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-ink/60 transition-colors hover:border-ink/30 hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" />
                {L('重置', 'Reset', 'リセット', '초기화')}
              </button>
            </div>

            <Slider
              label={L('输入电压 V_in', 'Input voltage V_in', '入力電圧 V_in', '입력 전압 V_in')}
              value={vin}
              min={8}
              max={24}
              step={0.5}
              unit="V"
              digits={1}
              onChange={setVin}
              hint={L('未稳压的直流输入', 'unregulated DC input', '未安定の直流入力', '비안정 DC 입력')}
            />

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-ink/65">{L('稳压值 V_Z', 'Zener voltage V_Z', 'ツェナー電圧 V_Z', '제너 전압 V_Z')}</span>
                <span className="lab-value">{fmt(vz, 1)} V</span>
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
              color="volt"
              onChange={setR}
              hint={L('决定 I_R = (V_in − V_o)/R', 'sets I_R = (V_in − V_o)/R', 'I_R = (V_in − V_o)/R を決める', 'I_R = (V_in − V_o)/R 결정')}
            />

            <Slider
              label={L('负载电阻 R_L', 'Load resistance R_L', '負荷抵抗 R_L', '부하 저항 R_L')}
              value={rl}
              min={200}
              max={10000}
              step={100}
              unit="Ω"
              digits={0}
              color="teal"
              onChange={setRl}
              hint={L('重载 ← → 轻载', 'heavy ← → light', '重負荷 ← → 軽負荷', '무거움 ← → 가벼움')}
            />

            <div className="rounded-xl border border-ink/10 bg-white/65 px-3 py-3 text-[11.5px] leading-relaxed text-ink/70">
                <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink/40">{L('稳压条件', 'Design check', '安定化の条件', '안정화 조건')}</div>
                <div className="space-y-1 font-mono text-[11.5px]">
                  <div>V_in &gt; V_Z　<span className="text-ink/45">({fmt(vin, 1)} V {vin > vz ? '✓' : '✗'})</span></div>
                  <div>I_Z = (V_in − V_o)/R − V_o/R_L ∈ [5, 40] mA</div>
                  <div>P_Z = V_o · I_Z　<span className="text-ink/45">({fmt(pzMW, 0)} mW)</span></div>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-ink/55">
                  {L(
                    '模型：击穿后 V_o = V_Z + r_z·I_Z，取动态电阻 r_z = 4 Ω；未击穿时稳压管相当于开路。实际安全电流随功率等级而变（40 mA 对应约 0.5 W 级）。',
                    'Model: in breakdown V_o = V_Z + r_z·I_Z with r_z = 4 Ω; below breakdown the Zener is an open circuit. Real safe current depends on power rating (40 mA ≈ 0.5 W class).',
                    'モデル：降伏後は V_o = V_Z + r_z·I_Z（r_z = 4 Ω）、未降伏では開放とみなします。実際の安全電流は電力定格により異なります（40 mA は約 0.5 W クラス）。',
                    '모델: 항복 후 V_o = V_Z + r_z·I_Z(r_z = 4 Ω), 항복 전에는 개방으로 간주합니다. 실제 안전 전류는 정격 전력에 따라 다릅니다(40 mA는 약 0.5 W급).',
                  )}
                </p>
            </div>
          </div>
        </div>

        {/* right side */}
        <div className="space-y-4 lg:col-span-8">
          <div className="lab-panel p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="eyebrow text-[10px]">{L('电路原理图', 'Schematic', '回路図', '회로도')}</div>
                <h4 className="mt-0.5 font-display text-base font-bold">{L('输入 — R — 输出节点 — 稳压管 / 负载', 'Input — R — output node — Zener / load', '入力 — R — 出力ノード — ツェナー / 負荷', '입력 — R — 출력 노드 — 제너 / 부하')}</h4>
              </div>
              <StatusPill tone={statusView[s.status].tone}>
                <span className={cn('h-1.5 w-1.5 rounded-full', s.status === 'reg' ? 'bg-[#1e6b39]' : s.status === 'danger' ? 'bg-[#b23a1b]' : s.status === 'heavy' ? 'bg-[#98600b]' : 'bg-ink/40')} />
                {statusView[s.status].label}
              </StatusPill>
            </div>
            <ZenerSchematic s={s} vin={vin} r={r} rl={rl} vz={vz} />
            <div
              className={cn(
                'mt-2 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed',
                s.status === 'reg'
                  ? 'border-[#1e6b39]/15 bg-[#e4f3e8]/60 text-[#1c5d34]'
                  : s.status === 'off'
                    ? 'border-ink/10 bg-white/65 text-ink/65'
                    : s.status === 'heavy'
                      ? 'border-[#98600b]/20 bg-[#fdf1d7]/70 text-[#7c4d08]'
                      : 'border-[#b23a1b]/20 bg-[#fde5df]/70 text-[#8f2c13]',
              )}
            >
              {hint}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-5">
            <Readout label={L('输出电压 V_o', 'Output V_o', '出力電圧 V_o', '출력 전압 V_o')} value={fmt(s.vout, 2)} unit="V" tone="teal" hint={s.status === 'off' ? L('分压值', 'divider voltage', '分圧値', '분압값') : `≈ V_Z + ${RZ} Ω·I_Z`} />
            <Readout label={L('总电流 I_R', 'Supply current I_R', '全電流 I_R', '전체 전류 I_R')} value={iR.value} unit={iR.unit} tone="signal" hint="(V_in − V_o) / R" />
            <Readout label={L('负载电流 I_L', 'Load current I_L', '負荷電流 I_L', '부하 전류 I_L')} value={iL.value} unit={iL.unit} tone="ink" hint="V_o / R_L" />
            <Readout
              label={L('稳压管电流 I_Z', 'Zener current I_Z', 'ツェナー電流 I_Z', '제너 전류 I_Z')}
              value={iZ.value}
              unit={iZ.unit}
              tone={toneForIz === 'good' ? 'good' : toneForIz === 'warn' ? 'warn' : 'ink'}
              hint={L('安全范围 5–40 mA', 'safe range 5–40 mA', '安全範囲 5–40 mA', '안전 범위 5–40 mA')}
            />
            <Readout
              label={L('稳压管功耗 P_Z', 'Zener power P_Z', 'ツェナー電力 P_Z', '제너 전력 P_Z')}
              value={fmt(pzMW, pzMW < 100 ? 1 : 0)}
              unit="mW"
              tone={s.status === 'danger' ? 'warn' : 'volt'}
              hint={s.status === 'danger' ? L('超过 40 mA 上限', 'above the 40 mA limit', '40 mA 上限超え', '40 mA 한도 초과') : 'P_Z = V_o · I_Z'}
            />
          </div>

          <div className="lab-panel p-4 sm:p-5">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="eyebrow text-[10px]">{L('图解法', 'Graphical analysis', '図式解析', '도식 해석')}</div>
                <h4 className="mt-0.5 font-display text-base font-bold">{L('稳压管反向特性与负载线', 'Zener characteristic & load line', 'ツェナー特性と負荷線', '제너 특성과 부하선')}</h4>
              </div>
              {izMA > yMax * 0.98 && (
                <StatusPill tone="bad">{L('工作点超出量程', 'Operating point off-scale', '動作点が範囲外', '동작점 범위 초과')}</StatusPill>
              )}
            </div>
            <Plot
              width={560}
              height={320}
              xDomain={[0, xMax]}
              yDomain={[yMin, yMax]}
              xTicks={xTicks}
              yTicks={yTicks}
              xLabel={L('稳压管反向电压 V_Z (V)', 'Reverse voltage across the Zener, V_Z (V)', 'ツェナーの逆電圧 V_Z (V)', '제너 역전압 V_Z (V)')}
              yLabel="I_Z (mA)"
              series={[
                { points: zenerPts, color: '#ee5b2b', width: 2.8 },
                { points: loadLinePts, color: '#0b7d79', width: 2.1, dashed: true },
              ]}
              vLines={[{ value: vz, color: '#c84016', label: `V_Z = ${fmt(vz, 1)} V` }]}
              hLines={[
                { value: IZ_MAX_MA, color: '#b23a1b', label: `I_Z(max) 40 mA` },
                { value: IZ_MIN_MA, color: '#1e6b39', label: `I_Z(min) 5 mA` },
              ]}
              markers={[{ x: markerX, y: markerY, color: '#ee5b2b', ring: true, r: 5, label: 'Q' }]}
            />
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-ink/60">
              <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-signal" />{L('稳压管反向特性', 'Zener reverse characteristic', 'ツェナーの逆方向特性', '제너 역방향 특성')}</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 border-t-2 border-dashed border-current" />{L('负载线：斜率为 −1/(R∥R_L)', 'Load line: slope −1/(R∥R_L)', '負荷線：傾き −1/(R∥R_L)', '부하선: 기울기 −1/(R∥R_L)')}</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-signal ring-2 ring-signal/25" />{L('工作点 Q', 'Operating point Q', '動作点 Q', '동작점 Q')}</span>
            </div>
            <p className="mt-3 text-[11.5px] leading-relaxed text-ink/60">
              {L(
                '把稳压管以外的电路用戴维南等效替代：V_th = V_in·R_L/(R+R_L)，R_th = R∥R_L。负载线 I_Z = (V_th − V)/R_th 与稳压管特性的交点 Q 就是工作点；Q 落在 5–40 mA 之间时稳压正常。',
                'Replace everything except the Zener by its Thévenin equivalent: V_th = V_in·R_L/(R+R_L), R_th = R∥R_L. The intersection Q of the load line I_Z = (V_th − V)/R_th with the Zener curve is the operating point; regulation holds when Q sits between 5 and 40 mA.',
                'ツェナー以外の回路をテブナン等価に置き換えます：V_th = V_in·R_L/(R+R_L)、R_th = R∥R_L。負荷線 I_Z = (V_th − V)/R_th とツェナー特性の交点 Q が動作点です。Q が 5–40 mA にあれば安定化できます。',
                '제너를 제외한 회로를 테브난 등가로 바꿉니다: V_th = V_in·R_L/(R+R_L), R_th = R∥R_L. 부하선 I_Z = (V_th − V)/R_th와 제너 특성의 교점 Q가 동작점이며, Q가 5–40 mA 사이일 때 안정화가 유지됩니다.',
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ZenerLab;
