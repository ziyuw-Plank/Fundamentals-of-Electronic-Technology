import { useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { useL } from '../i18n/LanguageContext';
import { BitButton, LabFrame, Readout, Segmented, Slider, StatusPill } from '../components/lab/ui';
import { cn } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* OdGateLab — open-drain NAND gates on a wired-AND line with pull-up. */
/* Optional config: { vcc?: 3.3|5, rp?: number (Ω), n?: 1..8,          */
/*                    cl?: number (pF), f?: 1e5|4e5|1e6, a,b,c,d?: bool } */
/* ------------------------------------------------------------------ */

const INK = '#0c1a26';
const WIRE = '#233746';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const AMBER = '#c98a12';
const RED = '#d22d1e';
const OFF_WIRE = '#9aa6b0';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

const IIH = 1e-6; // A per load input
const IOLMAX = 8e-3; // A
const VOLMAX = 0.4; // V
const VOHMIN = 2.4; // V

function numCfg(v: unknown, min: number, max: number, fallback: number): number {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}
function boolCfg(v: unknown, fallback: boolean): boolean {
  return typeof v === 'boolean' ? v : fallback;
}

function fmtOhm(v: number): string {
  if (v >= 1000) return `${Number((v / 1000).toFixed(v >= 10000 ? 1 : 2))} kΩ`;
  return `${Math.round(v)} Ω`;
}
function fmtAmp(a: number): string {
  if (a >= 1e-3) return `${(a * 1e3).toFixed(2)} mA`;
  if (a >= 1e-6) return `${(a * 1e6).toFixed(1)} µA`;
  return `${(a * 1e9).toFixed(1)} nA`;
}
function fmtAmpParts(a: number): { value: string; unit: string } {
  if (a >= 1e-3) return { value: (a * 1e3).toFixed(2), unit: 'mA' };
  if (a >= 1e-6) return { value: (a * 1e6).toFixed(1), unit: 'µA' };
  return { value: (a * 1e9).toFixed(1), unit: 'nA' };
}
function fmtWatt(w: number): string {
  if (w >= 1e-3) return `${(w * 1e3).toFixed(2)} mW`;
  if (w >= 1e-6) return `${(w * 1e6).toFixed(2)} µW`;
  return `${(w * 1e9).toFixed(2)} nW`;
}
function fmtWattParts(w: number): { value: string; unit: string } {
  if (w >= 1e-3) return { value: (w * 1e3).toFixed(2), unit: 'mW' };
  if (w >= 1e-6) return { value: (w * 1e3).toFixed(2), unit: 'µW' };
  return { value: (w * 1e9).toFixed(2), unit: 'nW' };
}
function fmtTime(s: number): string {
  if (s >= 1e-6) return `${(s * 1e6).toFixed(2)} µs`;
  return `${(s * 1e9).toFixed(0)} ns`;
}
function fmtFreq(f: number): string {
  if (f >= 1e6) return `${f / 1e6} MHz`;
  return `${f / 1e3} kHz`;
}

function Flow({ d }: { d: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="#fffdf8"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="4 20"
      className="animate-dash"
      pointerEvents="none"
    />
  );
}

function CurrentPath({ d, show }: { d: string; show: boolean }) {
  if (!show) return null;
  return (
    <g>
      <path d={d} fill="none" stroke={TEAL} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round" />
      <Flow d={d} />
    </g>
  );
}

export function OdGateLab({ config }: LabProps) {
  const l = useL();

  const vccInit = Number(config?.vcc) === 3.3 ? 3.3 : 5;
  const rpInitRaw = numCfg(config?.rp, 200, 20000, 4700);
  const rpInit = Math.round((rpInitRaw - 200) / 25) * 25 + 200;
  const nInit = Math.round(numCfg(config?.n, 1, 8, 4));
  const clInitRaw = numCfg(config?.cl, 10, 200, 100);
  const clInit = Math.round((clInitRaw - 10) / 5) * 5 + 10;
  const fRaw = Number(config?.f);
  const fInit = fRaw === 400000 || fRaw === 1000000 ? fRaw : 100000;

  const [vcc, setVcc] = useState<number>(vccInit);
  const [rp, setRp] = useState<number>(Math.min(20000, Math.max(200, rpInit)));
  const [n, setN] = useState<number>(nInit);
  const [cl, setCl] = useState<number>(Math.min(200, Math.max(10, clInit)));
  const [f, setF] = useState<number>(fInit);
  const [a, setA] = useState(() => boolCfg(config?.a, true));
  const [b, setB] = useState(() => boolCfg(config?.b, true));
  const [c, setC] = useState(() => boolCfg(config?.c, false));
  const [d, setD] = useState(() => boolCfg(config?.d, true));

  const reset = () => {
    setVcc(vccInit);
    setRp(Math.min(20000, Math.max(200, rpInit)));
    setN(nInit);
    setCl(Math.min(200, Math.max(10, clInit)));
    setF(fInit);
    setA(true);
    setB(true);
    setC(false);
    setD(true);
  };

  /* ------------------------------ logic ------------------------------ */

  const g1Low = a && b; // OD NAND #1 output 0 → internal NMOS on → pulls the line low
  const g2Low = c && d;
  const anyLow = g1Low || g2Low;

  const rpMin = (vcc - VOLMAX) / IOLMAX;
  const rpMaxStatic = (vcc - VOHMIN) / (n * IIH);
  const trBudget = 0.3 / f;
  const rpMaxSpeed = trBudget / (2.2 * cl * 1e-12);
  const rpMaxEff = Math.min(rpMaxStatic, rpMaxSpeed);
  const speedLimits = rpMaxSpeed <= rpMaxStatic;

  const vol = VOLMAX;
  const voh = vcc - n * IIH * rp;
  const iLow = (vcc - vol) / rp;
  const iHigh = n * IIH;
  const pRpLow = iLow * iLow * rp;
  const pRpHigh = iHigh * iHigh * rp;
  const pVccLow = vcc * iLow;
  const pVccHigh = vcc * iHigh;
  const tr = 2.2 * rp * cl * 1e-12;

  const busV = anyLow ? vol : voh;
  const iRp = anyLow ? iLow : iHigh;
  const pRp = anyLow ? pRpLow : pRpHigh;
  const pSupply = anyLow ? pVccLow : pVccHigh;

  const overCurrent = iLow > IOLMAX + 1e-9;
  const vohFail = voh < VOHMIN - 1e-9;
  const slowRise = tr > trBudget * (1 + 1e-9);
  const verdict: 'good' | 'warn' | 'bad' = overCurrent || vohFail ? 'bad' : slowRise ? 'warn' : 'good';

  const setScenario = (s: 'release' | 'g1' | 'g2' | 'both') => {
    if (s === 'release') {
      setA(false);
      setB(false);
      setC(false);
      setD(false);
    } else if (s === 'g1') {
      setA(true);
      setB(true);
      setC(true);
      setD(false);
    } else if (s === 'g2') {
      setA(true);
      setB(false);
      setC(true);
      setD(true);
    } else {
      setA(true);
      setB(true);
      setC(true);
      setD(true);
    }
  };
  const scenario: 'release' | 'g1' | 'g2' | 'both' | 'custom' = g1Low && g2Low ? 'both' : g1Low && !g2Low ? 'g1' : !g1Low && g2Low ? 'g2' : !g1Low && !g2Low ? 'release' : 'custom';

  /* ------------------------------ texts ------------------------------ */

  const verdictTitle =
    verdict === 'good'
      ? l('设计合格 · Rp 在允许范围内', 'Valid design · Rp is within range', '設計合格 · Rp は許容範囲内', '설계 적합 · Rp가 허용 범위 내')
      : overCurrent
        ? l('Rp 过小 → 灌电流超过 IOLmax', 'Rp too small → sink current exceeds IOLmax', 'Rp が小さすぎる → 灌電流が IOLmax 超過', 'Rp가 너무 작음 → 싱크 전류가 IOLmax 초과')
        : vohFail
          ? l('Rp 过大 → 高电平 VOH 不足', 'Rp too large → VOH too low', 'Rp が大きすぎる → HIGH レベル VOH 不足', 'Rp가 너무 큼 → HIGH 레벨 VOH 부족')
          : l('Rp 过大 → 上升沿过慢（t_r 超时）', 'Rp too large → rising edge too slow (t_r over budget)', 'Rp が大きすぎる → 立上りが遅い（t_r 超過）', 'Rp가 너무 큼 → 상승 에지 느림(t_r 초과)');

  const verdictBody =
    verdict === 'good'
      ? l(
          `Rp = ${fmtOhm(rp)} 位于 Rp(min) = ${fmtOhm(rpMin)} 与 Rp(max) = ${fmtOhm(rpMaxEff)} 之间。拉低时灌电流 ${fmtAmp(iLow)} ≤ 8 mA，释放时高电平 ${voh.toFixed(2)} V ≥ 2.4 V，上升时间 ${fmtTime(tr)} ≤ ${fmtTime(trBudget)}。`,
          `Rp = ${fmtOhm(rp)} sits between Rp(min) = ${fmtOhm(rpMin)} and Rp(max) = ${fmtOhm(rpMaxEff)}. When pulled low the sink current is ${fmtAmp(iLow)} ≤ 8 mA; when released VOH = ${voh.toFixed(2)} V ≥ 2.4 V and the rise time ${fmtTime(tr)} ≤ ${fmtTime(trBudget)}.`,
          `Rp = ${fmtOhm(rp)} は Rp(min) = ${fmtOhm(rpMin)} と Rp(max) = ${fmtOhm(rpMaxEff)} の間にあります。LOW 時は灌電流 ${fmtAmp(iLow)} ≤ 8 mA、解放時は VOH = ${voh.toFixed(2)} V ≥ 2.4 V、立上り時間 ${fmtTime(tr)} ≤ ${fmtTime(trBudget)} です。`,
          `Rp = ${fmtOhm(rp)}는 Rp(min) = ${fmtOhm(rpMin)}와 Rp(max) = ${fmtOhm(rpMaxEff)} 사이에 있습니다. LOW일 때 싱크 전류 ${fmtAmp(iLow)} ≤ 8 mA, 릴리스 시 VOH = ${voh.toFixed(2)} V ≥ 2.4 V, 상승 시간 ${fmtTime(tr)} ≤ ${fmtTime(trBudget)}입니다.`,
        )
      : overCurrent
        ? l(
            `Rp = ${fmtOhm(rp)} 小于 Rp(min) = ${fmtOhm(rpMin)}。只要有一个 OD 门输出低电平，灌电流就达到 (VCC − 0.4 V)/Rp = ${fmtAmp(iLow)}，超过 IOLmax = 8 mA${anyLow ? '，当前总线正被拉低，OD 管过热甚至损坏的风险很高' : '，一旦总线被拉低就会过流'}。请增大 Rp 或减小 VCC。`,
            `Rp = ${fmtOhm(rp)} is below Rp(min) = ${fmtOhm(rpMin)}. Whenever an OD output pulls low, the sink current reaches (VCC − 0.4 V)/Rp = ${fmtAmp(iLow)}, above IOLmax = 8 mA${anyLow ? ' — and the line is being pulled low right now, so the OD transistor may overheat or fail' : ' — as soon as the line is pulled low it will be overstressed'}. Increase Rp or lower VCC.`,
            `Rp = ${fmtOhm(rp)} は Rp(min) = ${fmtOhm(rpMin)} より小さい値です。いずれかの OD 出力が LOW になると、灌電流は (VCC − 0.4 V)/Rp = ${fmtAmp(iLow)} に達し、IOLmax = 8 mA を超えます${anyLow ? '。現在バスは LOW に引かれており、OD トランジスタの過熱・破損リスクが高い状態です' : '。バスが LOW になった瞬間に過電流となります'}。Rp を大きくするか VCC を下げてください。`,
            `Rp = ${fmtOhm(rp)}는 Rp(min) = ${fmtOhm(rpMin)}보다 작습니다. OD 출력이 LOW를 당기면 싱크 전류가 (VCC − 0.4 V)/Rp = ${fmtAmp(iLow)}에 달해 IOLmax = 8 mA를 넘습니다${anyLow ? '. 지금 버스가 LOW로 당겨지고 있어 OD 트랜지스터의 과열·손상 위험이 큽니다' : '. 버스가 LOW가 되는 순간 과전류가 됩니다'}. Rp를 키우거나 VCC를 낮추세요.`,
          )
        : vohFail
          ? l(
              `Rp = ${fmtOhm(rp)} 过大，负载漏电流 n·IIH = ${fmtAmp(iHigh)} 在 Rp 上产生 ${(vcc - voh).toFixed(2)} V 压降，高电平仅 ${voh.toFixed(2)} V，低于 VOHmin = 2.4 V，接收端可能无法识别为高电平。`,
              `Rp = ${fmtOhm(rp)} is too large: the load leakage n·IIH = ${fmtAmp(iHigh)} drops ${(vcc - voh).toFixed(2)} V across Rp, leaving only ${voh.toFixed(2)} V — below VOHmin = 2.4 V, so receivers may not recognise a HIGH.`,
              `Rp = ${fmtOhm(rp)} が大きすぎます。負荷リーク n·IIH = ${fmtAmp(iHigh)} により Rp で ${(vcc - voh).toFixed(2)} V 降下し、HIGH レベルは ${voh.toFixed(2)} V しか残らず、VOHmin = 2.4 V を下回るため受け側が HIGH と認識できない可能性があります。`,
              `Rp = ${fmtOhm(rp)}가 너무 큽니다. 부하 누설 n·IIH = ${fmtAmp(iHigh)} 때문에 Rp에서 ${(vcc - voh).toFixed(2)} V가 떨어져 HIGH 레벨이 ${voh.toFixed(2)} V밖에 남지 않아 VOHmin = 2.4 V 미만이므로 수신측이 HIGH로 인식하지 못할 수 있습니다.`,
            )
          : l(
              `Rp = ${fmtOhm(rp)} 大于 Rp(max) = ${fmtOhm(rpMaxEff)}。上升时间 t_r = 2.2·Rp·CL = ${fmtTime(tr)}，超过 ${fmtFreq(f)} 通信下的时间预算 0.3/f = ${fmtTime(trBudget)}。总线释放后电压爬升太慢，高速采样会出错；请减小 Rp、减小负载电容 CL 或降低通信速率。`,
              `Rp = ${fmtOhm(rp)} exceeds Rp(max) = ${fmtOhm(rpMaxEff)}. The rise time t_r = 2.2·Rp·CL = ${fmtTime(tr)} is longer than the 0.3/f = ${fmtTime(trBudget)} budget at ${fmtFreq(f)}. After the line is released the voltage climbs too slowly and fast sampling fails — reduce Rp, reduce the load capacitance CL, or lower the bus speed.`,
              `Rp = ${fmtOhm(rp)} は Rp(max) = ${fmtOhm(rpMaxEff)} を超えています。立上り時間 t_r = 2.2·Rp·CL = ${fmtTime(tr)} は ${fmtFreq(f)} 通信の時間予算 0.3/f = ${fmtTime(trBudget)} を上回ります。バス解放後の電圧上昇が遅く、高速サンプリングで誤りが生じます。Rp を小さくするか、負荷容量 CL を減らすか、通信速度を下げてください。`,
              `Rp = ${fmtOhm(rp)}가 Rp(max) = ${fmtOhm(rpMaxEff)}보다 큽니다. 상승 시간 t_r = 2.2·Rp·CL = ${fmtTime(tr)}로 ${fmtFreq(f)} 통신의 시간 예산 0.3/f = ${fmtTime(trBudget)}을 넘습니다. 버스 릴리스 후 전압이 너무 느리게 올라가 고속 샘플링에서 오류가 납니다. Rp를 줄이거나 부하 커패시턴스 CL을 줄이거나 통신 속도를 낮추세요.`,
            );

  const warnShort = overCurrent
    ? l('⚠ 过流风险', '⚠ overcurrent risk', '⚠ 過電流リスク', '⚠ 과전류 위험')
    : vohFail
      ? l('⚠ VOH 不足', '⚠ VOH too low', '⚠ VOH 不足', '⚠ VOH 부족')
      : slowRise
        ? l('⚠ 上升沿过慢', '⚠ slow rising edge', '⚠ 立上りが遅い', '⚠ 상승 에지 느림')
        : null;
  const warnColor = overCurrent || vohFail ? RED : AMBER;

  /* ------------------------------ schematic ------------------------------ */

  const gate1Label = g1Low ? l('下拉（导通）', 'sinking (ON)', 'LOW へ引出し（ON）', 'LOW로 당김(ON)') : l('释放（截止）', 'released (OFF)', '解放（OFF）', '릴리스(OFF)');
  const gate2Label = g2Low ? gate1Label : l('释放（截止）', 'released (OFF)', '解放（OFF）', '릴리스(OFF)');
  const busChipText = `W = ${busV.toFixed(2)} V · ${anyLow ? 'LOW' : 'HIGH'}`;

  const currentPaths: string[] = [];
  if (g1Low) currentPaths.push('M330,170 H214 V286');
  if (g2Low) currentPaths.push('M330,170 H434 V286');
  const rpFlow = anyLow ? (
    <g>
      <CurrentPath d="M330,42 V62" show />
      <CurrentPath d="M330,122 V170" show />
      <CurrentPath d="M330,170 H330" show={false} />
    </g>
  ) : null;

  const schematic = (
    <svg viewBox="0 0 680 420" className="mx-auto h-auto w-full min-w-[600px] max-w-[780px]" role="img" aria-label="Open-drain wired-AND circuit with pull-up resistor">
      <defs>
        <marker id="od-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,1 L9,5 L0,9 Z" fill={SIGNAL} />
        </marker>
        <filter id="od-led-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* VCC rail */}
      <line x1={64} y1={42} x2={560} y2={42} stroke={WIRE} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={64} cy={42} r={4.5} fill="#fffdf8" stroke={WIRE} strokeWidth={2.2} />
      <text x={64} y={28} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>
        VCC = {vcc.toFixed(1)} V
      </text>

      {/* pull-up resistor */}
      <line x1={330} y1={42} x2={330} y2={62} stroke={WIRE} strokeWidth={2.4} />
      <line x1={330} y1={122} x2={330} y2={170} stroke={WIRE} strokeWidth={2.4} />
      {verdict !== 'good' && (
        <rect x={310} y={54} width={40} height={76} rx={9} fill="none" stroke={verdict === 'bad' ? RED : AMBER} strokeWidth={2} opacity={0.5} className="animate-pulse-soft" />
      )}
      <rect x={318} y={62} width={24} height={60} rx={3} fill="#fffdf8" stroke={verdict === 'bad' ? RED : verdict === 'warn' ? AMBER : INK} strokeWidth={2.4} />
      {rpFlow}
      <text x={352} y={86} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>Rp</text>
      <text x={352} y={102} fontSize={12} fontWeight={700} fontFamily={MONO} fill={verdict === 'bad' ? RED : verdict === 'warn' ? '#9a6408' : '#4f6272'}>
        {fmtOhm(rp)}
      </text>
      {warnShort && (
        <text x={352} y={118} fontSize={9.5} fontWeight={700} fill={warnColor}>
          {warnShort}
        </text>
      )}

      {/* current arrow + label while low */}
      {anyLow && (
        <g>
          <line x1={292} y1={54} x2={292} y2={156} stroke={SIGNAL} strokeWidth={2.2} markerEnd="url(#od-arrow)" />
          <text x={282} y={96} textAnchor="end" fontSize={11} fontWeight={700} fontFamily={MONO} fill={SIGNAL}>I_Rp</text>
          <text x={282} y={112} textAnchor="end" fontSize={10.5} fontWeight={700} fontFamily={MONO} fill={SIGNAL}>{fmtAmp(iLow)}</text>
        </g>
      )}

      {/* wired-AND bus */}
      <line x1={110} y1={170} x2={628} y2={170} stroke={anyLow ? '#8c9aa5' : TEAL} strokeWidth={4.6} strokeLinecap="round" opacity={anyLow ? 0.55 : 1} />
      <text x={112} y={160} fontSize={10} fontWeight={700} fontFamily={MONO} fill="#4f6272">W</text>
      {anyLow && <CurrentPath d="M330,42 V62" show />}
      {anyLow && <CurrentPath d="M330,122 V170" show />}
      {currentPaths.map((p, i) => (
        <CurrentPath key={i} d={p} show />
      ))}
      {!anyLow && <Flow d="M330,122 V170 H560" />}

      {/* bus state chip */}
      <rect x={356} y={126} width={196} height={26} rx={13} fill={anyLow ? '#fde5df' : '#d9f0ee'} stroke={anyLow ? 'rgba(210,45,30,0.25)' : 'rgba(11,125,121,0.25)'} />
      <text x={454} y={143} textAnchor="middle" fontSize={11} fontWeight={700} fontFamily={MONO} fill={anyLow ? RED : TEAL}>
        {busChipText}
      </text>

      {/* junctions */}
      {[[330, 42], [330, 170], [214, 170], [434, 170], [560, 170]] .map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={3.4} fill={WIRE} />
      ))}

      {/* ---------- OD NAND gate 1 ---------- */}
      <line x1={40} y1={268} x2={96} y2={268} stroke={a ? SIGNAL : OFF_WIRE} strokeWidth={a ? 2.8 : 2.2} strokeLinecap="round" />
      <line x1={40} y1={304} x2={96} y2={304} stroke={b ? SIGNAL : OFF_WIRE} strokeWidth={b ? 2.8 : 2.2} strokeLinecap="round" />
      <text x={40} y={258} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>
        A<tspan fill={a ? SIGNAL : '#7b8794'}> = {a ? 1 : 0}</tspan>
      </text>
      <text x={40} y={294} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>
        B<tspan fill={b ? SIGNAL : '#7b8794'}> = {b ? 1 : 0}</tspan>
      </text>
      <path d="M96,250 H128 A36,36 0 0 1 128,322 H96 Z" fill="#fffdf8" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <text x={122} y={266} fontSize={8.5} fontWeight={700} fontFamily={MONO} fill="#4f6272">OD</text>
      <text x={128} y={293} textAnchor="middle" fontSize={17} fontWeight={700} fontFamily={MONO} fill={INK}>&amp;</text>
      <circle cx={169.5} cy={286} r={5.5} fill="#fffdf8" stroke={INK} strokeWidth={2.4} />
      <path d="M175,286 H214 V170" fill="none" stroke={g1Low ? RED : WIRE} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      {/* IEEE open-drain marker: diamond with underline */}
      <path d="M204,295 L210,301 L204,307 L198,301 Z" fill="#fffdf8" stroke={INK} strokeWidth={1.7} strokeLinejoin="round" />
      <line x1={195} y1={313} x2={213} y2={313} stroke={INK} strokeWidth={1.7} strokeLinecap="round" />
      <text x={206} y={232} textAnchor="end" fontSize={9.5} fontWeight={700} fill={g1Low ? RED : TEAL}>
        {gate1Label}
      </text>

      {/* ---------- OD NAND gate 2 ---------- */}
      <line x1={260} y1={268} x2={316} y2={268} stroke={c ? LOGIC : OFF_WIRE} strokeWidth={c ? 2.8 : 2.2} strokeLinecap="round" />
      <line x1={260} y1={304} x2={316} y2={304} stroke={d ? LOGIC : OFF_WIRE} strokeWidth={d ? 2.8 : 2.2} strokeLinecap="round" />
      <text x={260} y={258} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>
        C<tspan fill={c ? LOGIC : '#7b8794'}> = {c ? 1 : 0}</tspan>
      </text>
      <text x={260} y={294} fontSize={11} fontWeight={700} fontFamily={MONO} fill={INK}>
        D<tspan fill={d ? LOGIC : '#7b8794'}> = {d ? 1 : 0}</tspan>
      </text>
      <path d="M316,250 H348 A36,36 0 0 1 348,322 H316 Z" fill="#fffdf8" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <text x={342} y={266} fontSize={8.5} fontWeight={700} fontFamily={MONO} fill="#4f6272">OD</text>
      <text x={348} y={293} textAnchor="middle" fontSize={17} fontWeight={700} fontFamily={MONO} fill={INK}>&amp;</text>
      <circle cx={389.5} cy={286} r={5.5} fill="#fffdf8" stroke={INK} strokeWidth={2.4} />
      <path d="M395,286 H434 V170" fill="none" stroke={g2Low ? RED : WIRE} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M424,295 L430,301 L424,307 L418,301 Z" fill="#fffdf8" stroke={INK} strokeWidth={1.7} strokeLinejoin="round" />
      <line x1={415} y1={313} x2={433} y2={313} stroke={INK} strokeWidth={1.7} strokeLinecap="round" />
      <text x={426} y={232} textAnchor="end" fontSize={9.5} fontWeight={700} fill={g2Low ? RED : TEAL}>
        {gate2Label}
      </text>

      {/* ---------- load box ---------- */}
      <line x1={560} y1={170} x2={560} y2={238} stroke={WIRE} strokeWidth={2.2} />
      {!anyLow && (
        <text x={568} y={208} fontSize={9.5} fontWeight={700} fontFamily={MONO} fill={TEAL}>
          n·IIH = {(n * 1).toFixed(0)} µA
        </text>
      )}
      <rect x={492} y={238} width={152} height={92} rx={12} fill="#fffdf8" stroke="rgba(12,26,38,0.2)" strokeWidth={1.8} />
      <text x={568} y={258} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INK}>
        {l('负载输入', 'Load inputs', '負荷入力', '부하 입력')} × {n}
      </text>
      <text x={568} y={275} textAnchor="middle" fontSize={9.5} fontWeight={600} fontFamily={MONO} fill="#4f6272">
        IIH = 1 µA / {l('个', 'input', '入力', '개')}
      </text>
      <text x={568} y={292} textAnchor="middle" fontSize={9.5} fontWeight={700} fontFamily={MONO} fill={anyLow ? '#7b8794' : TEAL}>
        n·IIH = {(n * 1).toFixed(0)} µA
      </text>
      <text x={568} y={309} textAnchor="middle" fontSize={9.5} fontWeight={600} fontFamily={MONO} fill="#4f6272">
        CL = {cl} pF
      </text>

      {/* ---------- output LED ---------- */}
      <text x={648} y={148} textAnchor="middle" fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>W</text>
      {!anyLow && <circle cx={644} cy={170} r={20} fill={TEAL} opacity={0.24} filter="url(#od-led-glow)" />}
      <circle cx={644} cy={170} r={13} fill={anyLow ? '#fffdf8' : TEAL} stroke={anyLow ? '#8c9aa5' : TEAL} strokeWidth={2.2} />
      <text x={644} y={175} textAnchor="middle" fontSize={13} fontWeight={700} fontFamily={MONO} fill={anyLow ? '#5c7385' : '#ffffff'}>
        {anyLow ? 0 : 1}
      </text>
      <text x={644} y={204} textAnchor="middle" fontSize={11} fontWeight={700} fontFamily={MONO} fill={anyLow ? '#5c7385' : TEAL}>
        W = {anyLow ? 0 : 1}
      </text>

      {/* footnote */}
      <text x={28} y={402} fontSize={9.5} fontWeight={600} fill="#7b8794">
        {l(
          '开漏输出 (OD)：内部只有下拉 NMOS、没有上拉 PMOS；高电平必须依靠外部上拉电阻 Rp。',
          'Open-drain (OD): only a pull-down NMOS inside — no pull-up PMOS; the HIGH level must come from the external pull-up Rp.',
          'オープンドレイン (OD)：内部はプルダウン NMOS のみでプルアップ PMOS はなく、HIGH レベルは外部のプルアップ抵抗 Rp に依存します。',
          '오픈 드레인(OD): 내부에 풀다운 NMOS만 있고 풀업 PMOS는 없으므로 HIGH 레벨은 외부 풀업 저항 Rp에 의존합니다.',
        )}
      </text>
    </svg>
  );

  /* ------------------------------ range bar ------------------------------ */

  const LO = 200;
  const HI = 20000;
  const px = (v: number) => {
    const clamped = Math.min(HI, Math.max(LO, v));
    return 24 + (Math.log10(clamped / LO) / Math.log10(HI / LO)) * 512;
  };
  const validL = px(Math.max(rpMin, LO));
  const validR = px(Math.min(rpMaxEff, HI));
  const knobX = px(rp);
  const knobColor = verdict === 'good' ? SIGNAL : verdict === 'warn' ? AMBER : RED;
  const minLblX = Math.min(505, Math.max(58, px(rpMin)));
  const maxLblX = Math.min(500, Math.max(64, px(rpMaxEff)));
  const staticInRange = rpMaxStatic <= HI;

  const rangeBar = (
    <svg viewBox="0 0 560 104" className="mx-auto h-auto w-full min-w-[420px] max-w-[680px]" role="img" aria-label="Valid pull-up resistor range">
      {/* track */}
      <line x1={24} y1={42} x2={536} y2={42} stroke="#e9e3d6" strokeWidth={10} strokeLinecap="round" />
      {/* invalid tint */}
      {validL > 24 && <line x1={24} y1={42} x2={Math.max(24, validL)} y2={42} stroke="#f3c9bf" strokeWidth={8} strokeLinecap="round" />}
      {validR < 536 && <line x1={Math.min(536, validR)} y1={42} x2={536} y2={42} stroke="#f0dcae" strokeWidth={8} strokeLinecap="round" />}
      {/* valid window */}
      {validR > validL && <line x1={validL} y1={42} x2={validR} y2={42} stroke={TEAL} strokeWidth={9} strokeLinecap="round" />}
      {/* log ticks */}
      {[500, 1000, 2000, 5000, 10000].map((t) => (
        <line key={t} x1={px(t)} y1={49} x2={px(t)} y2={54} stroke="rgba(12,26,38,0.28)" strokeWidth={1.2} />
      ))}
      {/* rp(min) marker */}
      <line x1={px(rpMin)} y1={27} x2={px(rpMin)} y2={58} stroke={TEAL} strokeWidth={2.4} />
      <text x={minLblX} y={20} textAnchor="middle" fontSize={10} fontWeight={700} fontFamily={MONO} fill={TEAL}>
        Rp(min) {fmtOhm(rpMin)}
      </text>
      {/* rp(max, eff) marker */}
      <line x1={px(rpMaxEff)} y1={27} x2={px(rpMaxEff)} y2={58} stroke={TEAL} strokeWidth={2.4} strokeDasharray="4 3" />
      <text x={maxLblX} y={74} textAnchor="middle" fontSize={10} fontWeight={700} fontFamily={MONO} fill={TEAL}>
        Rp(max) {fmtOhm(rpMaxEff)}
      </text>
      {/* static limit if inside the slider range */}
      {staticInRange && (
        <>
          <line x1={px(rpMaxStatic)} y1={30} x2={px(rpMaxStatic)} y2={54} stroke={LOGIC} strokeWidth={2} strokeDasharray="3 3" />
          <text x={Math.min(500, Math.max(60, px(rpMaxStatic)))} y={93} textAnchor="middle" fontSize={9} fontWeight={700} fontFamily={MONO} fill={LOGIC}>
            static {fmtOhm(rpMaxStatic)}
          </text>
        </>
      )}
      {/* current Rp knob */}
      <line x1={knobX} y1={26} x2={knobX} y2={58} stroke={knobColor} strokeWidth={2} opacity={0.55} />
      <circle cx={knobX} cy={42} r={8.5} fill={knobColor} stroke="#fffdf8" strokeWidth={2.6} />
      <text x={knobX} y={knobX < 110 ? 20 : knobX > 450 ? 74 : 93} textAnchor="middle" fontSize={10.5} fontWeight={700} fontFamily={MONO} fill={knobColor}>
        Rp {fmtOhm(rp)}
      </text>
      {/* bounds */}
      <text x={24} y={95} fontSize={9} fontWeight={600} fontFamily={MONO} fill="rgba(12,26,38,0.42)">200 Ω</text>
      <text x={536} y={95} textAnchor="end" fontSize={9} fontWeight={600} fontFamily={MONO} fill="rgba(12,26,38,0.42)">20 kΩ</text>
    </svg>
  );

  /* ------------------------------ UI ------------------------------ */

  const iPart = fmtAmpParts(iRp);
  const pPart = fmtWattParts(pRp);
  const rpValid = verdict === 'good';

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="eyebrow">{l('交互实验 · 开漏输出与线与', 'INTERACTIVE LAB · OPEN-DRAIN & WIRED-AND', 'インタラクティブ実験 · オープンドレインとワイヤード AND', '인터랙티브 실험 · 오픈 드레인과 유선 AND')}</div>
          <h3 className="mt-1.5 font-display text-xl font-bold leading-tight text-ink sm:text-2xl">
            {l('开漏门线与总线 · 上拉电阻设计', 'Open-drain wired-AND line · pull-up design', 'オープンドレインのワイヤード AND · プルアップ抵抗設計', '오픈 드레인 유선 AND · 풀업 저항 설계')}
          </h3>
        </div>
        <button type="button" onClick={reset} className="btn-outline btn-sm">
          <RotateCcw className="h-3.5 w-3.5" />
          {l('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      {/* Row 1: schematic + readouts | controls */}
      <div className="grid gap-4 lg:grid-cols-12">
        <LabFrame className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.07] px-4 py-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
              {l('两个开漏与非门 · 输出直接相连', 'TWO OD NAND GATES · OUTPUTS TIED TOGETHER', '2 つの OD NAND · 出力を直結', '두 OD NAND · 출력 직결')}
            </span>
            <StatusPill tone={verdict === 'good' ? 'good' : verdict === 'warn' ? 'warn' : 'bad'}>
              {verdict === 'good'
                ? l('合格', 'VALID', '合格', '적합')
                : verdict === 'warn'
                  ? l('上升过慢', 'SLOW RISE', '立上り遅延', '상승 지연')
                  : l('超限', 'OUT OF SPEC', '規格外', '규격 초과')}
            </StatusPill>
          </div>
          <div className="overflow-x-auto bg-dot-grid px-2 py-4 sm:px-4">{schematic}</div>
          <div className="grid grid-cols-2 gap-2 border-t border-ink/[0.07] bg-white/45 p-3 sm:grid-cols-4">
            <Readout
              label={l('总线电平 W', 'Bus level W', 'バスレベル W', '버스 레벨 W')}
              value={busV.toFixed(2)}
              unit="V"
              tone={anyLow ? 'ink' : 'teal'}
              hint={anyLow ? l('LOW · 被 OD 门拉低', 'LOW · pulled down by OD', 'LOW · OD が引き下げ', 'LOW · OD가 당김') : l('HIGH · 由上拉建立', 'HIGH · set by pull-up', 'HIGH · プルアップで生成', 'HIGH · 풀업으로 형성')}
            />
            <Readout
              label={l('上拉电流 I_Rp', 'Pull-up current I_Rp', 'プルアップ電流 I_Rp', '풀업 전류 I_Rp')}
              value={iPart.value}
              unit={iPart.unit}
              tone={overCurrent && anyLow ? 'warn' : anyLow ? 'signal' : 'teal'}
              hint={anyLow ? l('经 Rp 灌入导通的 OD 门', 'through Rp into the sinking OD gate', 'Rp を通り導通した OD へ', 'Rp를 거쳐 도통한 OD로') : l('仅为负载输入漏电流 n·IIH', 'only load leakage n·IIH', '負荷リーク n·IIH のみ', '부하 누설 n·IIH만')}
            />
            <Readout
              label={l('Rp 功耗 P_Rp', 'Power in Rp', 'Rp の消費電力', 'Rp 소비 전력')}
              value={pPart.value}
              unit={pPart.unit}
              tone={anyLow ? 'signal' : 'ink'}
              hint={anyLow ? `VCC ${l('供出', 'supplies', 'からの供給', '공급')} ${fmtWatt(pSupply)}` : `VCC ${l('供出', 'supplies', 'からの供給', '공급')} ${fmtWatt(pSupply)}`}
            />
            <Readout
              label={l('上升时间 t_r', 'Rise time t_r', '立上り時間 t_r', '상승 시간 t_r')}
              value={(tr * 1e6).toFixed(2)}
              unit="µs"
              tone={slowRise ? 'warn' : 'good'}
              hint={`${l('预算', 'budget', '予算', '예산')} 0.3/f = ${fmtTime(trBudget)}`}
            />
          </div>
        </LabFrame>

        <div className="lab-panel flex flex-col gap-3.5 p-4 sm:p-5 lg:col-span-5">
          <div className="eyebrow">{l('参数与输入', 'PARAMETERS & INPUTS', 'パラメータと入力', '파라미터와 입력')}</div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="lab-control-label mb-1.5">
                <span>{l('电源电压 VCC', 'Supply VCC', '電源電圧 VCC', '전원 전압 VCC')}</span>
              </div>
              <Segmented
                options={[
                  { value: 3.3, label: '3.3 V' },
                  { value: 5, label: '5 V' },
                ]}
                value={vcc}
                onChange={setVcc}
                size="sm"
              />
            </div>
            <div>
              <div className="lab-control-label mb-1.5">
                <span>{l('通信速率 f', 'Bus speed f', '通信速度 f', '통신 속도 f')}</span>
              </div>
              <Segmented
                options={[
                  { value: 100000, label: '100 kHz' },
                  { value: 400000, label: '400 kHz' },
                  { value: 1000000, label: '1 MHz' },
                ]}
                value={f}
                onChange={setF}
                size="sm"
              />
            </div>
          </div>

          <Slider
            label={l('上拉电阻 Rp', 'Pull-up resistor Rp', 'プルアップ抵抗 Rp', '풀업 저항 Rp')}
            value={rp}
            min={200}
            max={20000}
            step={25}
            unit="Ω"
            digits={0}
            color="signal"
            onChange={setRp}
            hint={`Rp(min) ${fmtOhm(rpMin)} · Rp(max) ${fmtOhm(rpMaxEff)}`}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <Slider
              label={l('负载输入数 n', 'Load inputs n', '負荷入力数 n', '부하 입력 수 n')}
              value={n}
              min={1}
              max={8}
              step={1}
              digits={0}
              color="logic"
              onChange={(v) => setN(Math.round(v))}
              hint={l('每个 IIH = 1 µA', 'IIH = 1 µA each', '各 IIH = 1 µA', '각 IIH = 1 µA')}
            />
            <Slider
              label={l('负载电容 CL', 'Load capacitance CL', '負荷容量 CL', '부하 커패시턴스 CL')}
              value={cl}
              min={10}
              max={200}
              step={5}
              unit="pF"
              digits={0}
              color="teal"
              onChange={setCl}
              hint={l('含走线与引脚电容', 'wiring + pin capacitance', '配線・ピン容量込み', '배선·핀 커패시턴스 포함')}
            />
          </div>

          <div className="rounded-xl border border-ink/[0.08] bg-white/60 p-3">
            <div className="lab-control-label mb-2">
              <span>{l('门电路输入（点击切换）', 'Gate inputs (click to toggle)', 'ゲート入力（クリックで切替）', '게이트 입력(클릭하여 전환)')}</span>
              <span className="font-mono text-[10px] text-ink/40">1 = HIGH · 0 = LOW</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-ink/[0.07] bg-paper-50/80 p-2.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-ink/60">OD NAND ①</span>
                  <span className={cn('font-mono text-[10px] font-bold', g1Low ? 'text-[#b23a1b]' : 'text-current-dark')}>
                    {g1Low ? l('下拉', 'LOW', 'LOW', 'LOW') : 'Hi-Z'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BitButton value={a} onChange={setA} label="A" tone="signal" />
                  <BitButton value={b} onChange={setB} label="B" tone="signal" />
                  <span className="ml-1 font-mono text-[10px] leading-tight text-ink/50">
                    (A·B)'
                    <br />= {g1Low ? 0 : 1}
                  </span>
                </div>
              </div>
              <div className="rounded-lg border border-ink/[0.07] bg-paper-50/80 p-2.5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-ink/60">OD NAND ②</span>
                  <span className={cn('font-mono text-[10px] font-bold', g2Low ? 'text-[#b23a1b]' : 'text-current-dark')}>
                    {g2Low ? l('下拉', 'LOW', 'LOW', 'LOW') : 'Hi-Z'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BitButton value={c} onChange={setC} label="C" tone="logic" />
                  <BitButton value={d} onChange={setD} label="D" tone="logic" />
                  <span className="ml-1 font-mono text-[10px] leading-tight text-ink/50">
                    (C·D)'
                    <br />= {g2Low ? 0 : 1}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-2.5">
              <Segmented
                options={[
                  { value: 'release', label: l('全部释放', 'All released', 'すべて解放', '모두 릴리스') },
                  { value: 'g1', label: l('① 下拉', '① sinks', '① 引下げ', '① 당김') },
                  { value: 'g2', label: l('② 下拉', '② sinks', '② 引下げ', '② 당김') },
                  { value: 'both', label: l('都下拉', 'Both sink', '両方引下げ', '둘 다 당김') },
                ]}
                value={scenario === 'custom' ? ('' as 'release') : scenario}
                onChange={(v) => setScenario(v)}
                size="sm"
              />
            </div>
          </div>

          {/* verdict */}
          <div
            className={cn(
              'flex gap-2.5 rounded-xl border px-3.5 py-3 text-[12px] leading-relaxed',
              verdict === 'good'
                ? 'border-[#1e6b39]/20 bg-[#e4f3e8] text-[#1e5b33]'
                : verdict === 'warn'
                  ? 'border-[#98600b]/20 bg-[#fdf1d7] text-[#7a4d08]'
                  : 'border-[#b23a1b]/25 bg-[#fde5df] text-[#8f2a12]',
            )}
          >
            {verdict === 'good' ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />}
            <div>
              <div className="font-bold">{verdictTitle}</div>
              <p className="mt-0.5">{verdictBody}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: design window + formulas */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lab-panel p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="eyebrow">{l('上拉电阻设计窗口', 'PULL-UP RESISTOR DESIGN WINDOW', 'プルアップ抵抗の設計ウィンドウ', '풀업 저항 설계 윈도우')}</div>
            <span className="font-mono text-[10px] font-semibold text-ink/45">
              {l('对数刻度 200 Ω – 20 kΩ', 'log scale 200 Ω – 20 kΩ', '対数目盛 200 Ω – 20 kΩ', '로그 눈금 200 Ω – 20 kΩ')}
            </span>
          </div>
          <div className="mt-3 overflow-x-auto rounded-xl border border-ink/[0.07] bg-white/65 px-2 py-3">{rangeBar}</div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <StatusPill tone={rpValid ? 'good' : verdict === 'warn' ? 'warn' : 'bad'}>
              Rp = {fmtOhm(rp)}
            </StatusPill>
            <span className="font-mono text-ink/65">
              {l('允许范围', 'valid window', '許容範囲', '허용 범위')}: {fmtOhm(rpMin)} ≤ Rp ≤ {fmtOhm(rpMaxEff)}
            </span>
            <span className={cn('font-mono', rpValid ? 'text-current-dark' : 'text-[#b23a1b]')}>
              {rpValid ? '✓ Rp(min) ≤ Rp ≤ Rp(max)' : rp < rpMin ? '✗ Rp < Rp(min)' : '✗ Rp > Rp(max)'}
            </span>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <div className="rounded-xl border border-[#1e6b39]/15 bg-[#e4f3e8]/60 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#1e5b33]">Rp(min) · {l('灌电流限制', 'sink-current limit', '灌電流制限', '싱크 전류 제한')}</div>
              <div className="mt-1 font-mono text-[11px] leading-relaxed text-ink/75">
                (VCC − VOLmax) / IOLmax
                <br />
                = ({vcc.toFixed(1)} − 0.4) / 0.008
                <br />
                <span className="font-bold text-[#1e5b33]">= {fmtOhm(rpMin)}</span>
              </div>
            </div>
            <div className="rounded-xl border border-logic/15 bg-logic-soft/60 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-logic-dark">Rp(max) · {l('高电平限制', 'HIGH-level limit', 'HIGH レベル制限', 'HIGH 레벨 제한')}</div>
              <div className="mt-1 font-mono text-[11px] leading-relaxed text-ink/75">
                (VCC − VOHmin) / (n·IIH)
                <br />
                = ({vcc.toFixed(1)} − 2.4) / ({n} × 1 µA)
                <br />
                <span className="font-bold text-logic-dark">= {fmtOhm(rpMaxStatic)}</span>
              </div>
            </div>
            <div className="rounded-xl border border-current/15 bg-current-soft/60 p-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-current-dark">Rp(max) · {l('上升时间限制', 'rise-time limit', '立上り時間制限', '상승 시간 제한')}</div>
              <div className="mt-1 font-mono text-[11px] leading-relaxed text-ink/75">
                0.3 / (f · 2.2 · CL)
                <br />
                = 0.3 / ({fmtFreq(f)} × 2.2 × {cl} pF)
                <br />
                <span className="font-bold text-current-dark">= {fmtOhm(rpMaxSpeed)}</span>
              </div>
            </div>
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-ink/60">
            {l(
              `取两者中更严格的一个：Rp(max) = min(${fmtOhm(rpMaxStatic)}, ${fmtOhm(rpMaxSpeed)}) = ${fmtOhm(rpMaxEff)}${speedLimits ? '（由上升时间决定）' : '（由高电平决定）'}。Rp 太小 → 拉低时灌电流过大；Rp 太大 → 高电平被漏电流拉低，而且总线释放后的上升沿变慢。`,
              `Take the tighter of the two: Rp(max) = min(${fmtOhm(rpMaxStatic)}, ${fmtOhm(rpMaxSpeed)}) = ${fmtOhm(rpMaxEff)}${speedLimits ? ' (set by rise time)' : ' (set by HIGH level)'}. Too small → excessive sink current when low; too large → leakage drags VOH down and the released bus rises too slowly.`,
              `厳しい方の値を採用します：Rp(max) = min(${fmtOhm(rpMaxStatic)}, ${fmtOhm(rpMaxSpeed)}) = ${fmtOhm(rpMaxEff)}${speedLimits ? '（立上り時間で決定）' : '（HIGH レベルで決定）'}。Rp が小さすぎると LOW 時の灌電流が過大になり、大きすぎると漏電流で VOH が下がり、解放後の立上りも遅くなります。`,
              `둘 중 더 엄격한 값을 택합니다: Rp(max) = min(${fmtOhm(rpMaxStatic)}, ${fmtOhm(rpMaxSpeed)}) = ${fmtOhm(rpMaxEff)}${speedLimits ? ' (상승 시간이 결정)' : ' (HIGH 레벨이 결정)'}. Rp가 너무 작으면 LOW일 때 싱크 전류가 과대해지고, 너무 크면 누설로 VOH가 내려가며 릴리스 후 상승도 느려집니다.`,
            )}
          </p>
        </div>

        <div className="lab-panel p-4 sm:p-5 lg:col-span-5">
          <div className="eyebrow">{l('线与逻辑与设计要点', 'WIRED-AND LOGIC & DESIGN NOTES', 'ワイヤード AND と設計の要点', '유선 AND 논리와 설계 포인트')}</div>
          <div className="mt-3 rounded-xl bg-ink px-4 py-3.5 text-paper-50">
            <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper-50/45">
              {l('线与 (wired-AND)', 'Wired-AND', 'ワイヤード AND', '유선 AND')}
            </div>
            <div className="mt-1 font-mono text-[17px] font-bold leading-snug text-white sm:text-lg">
              W = Y1 · Y2 = (A·B)' · (C·D)'
            </div>
            <div className="mt-1 font-mono text-[13px] font-semibold text-paper-50/70">
              = (A·B + C·D)'
            </div>
          </div>
          <ul className="mt-3 space-y-2 text-[12px] leading-relaxed text-ink/70">
            <li className="flex gap-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
              <span>
                {l(
                  '开漏 / 开集 (OD / OC) 输出只有下拉管：输出“1”时管子截止（高阻），靠 Rp 把总线拉高；输出“0”时管子导通，把总线拉到低电平。',
                  'An open-drain / open-collector output has only a pull-down transistor: for a logic “1” it turns off (high-Z) and Rp pulls the line high; for a logic “0” it conducts and pulls the line low.',
                  'オープンドレイン／オープンコレクタ出力はプルダウン用トランジスタだけを持ちます。論理「1」では OFF（ハイインピーダンス）で Rp が線を HIGH にし、論理「0」では ON になって線を LOW に引きます。',
                  '오픈 드레인/오픈 컬렉터 출력은 풀다운 트랜지스터만 있습니다. 논리 “1”이면 꺼져(하이 임피던스) Rp가 선을 HIGH로 올리고, 논리 “0”이면 켜져 선을 LOW로 당깁니다.',
                )}
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
              <span>
                {l(
                  '多个开漏输出可以直接连在一起而不会短路：只要有一个输出为 0，总线就被拉低；全部释放时总线才为高——这正是“线与”。',
                  'Several open-drain outputs can be tied together without a short: if any one output is 0 the line is low; the line is high only when all are released — that is a wired-AND.',
                  '複数のオープンドレイン出力は短絡せずに直結できます。どれか 1 つでも 0 なら線は LOW、すべて解放されたときだけ HIGH になります。これがワイヤード AND です。',
                  '여러 오픈 드레인 출력은 단락 없이 직접 연결할 수 있습니다. 하나라도 0이면 선은 LOW, 모두 릴리스되어야 HIGH가 됩니다. 이것이 유선 AND입니다.',
                )}
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-logic" />
              <span>
                {l(
                  '典型应用：I²C / SMBus 的 SDA、SCL 总线，共享中断请求线，复位线，以及不同电压域之间的电平转换。',
                  'Typical uses: I²C / SMBus SDA and SCL, shared interrupt-request lines, reset lines, and level shifting between different voltage domains.',
                  '主な用途：I²C / SMBus の SDA・SCL、共有割り込み要求線、リセット線、異なる電圧ドメイン間のレベル変換。',
                  '대표 용도: I²C / SMBus의 SDA·SCL, 공유 인터럽트 요청선, 리셋선, 서로 다른 전압 도메인 간 레벨 변환.',
                )}
              </span>
            </li>
          </ul>
          <div className="mt-3 rounded-xl border border-ink/[0.08] bg-white/65 px-3.5 py-3 font-mono text-[11px] leading-relaxed text-ink/65">
            <div className="mb-1 font-sans text-[11px] font-bold text-ink/75">{l('给定规格', 'Given specs', '与えられた仕様', '주어진 사양')}</div>
            <div>IIH = 1 µA / {l('输入', 'input', '入力', '입력')} · n = 1…8</div>
            <div>IOLmax = 8 mA · VOLmax = 0.4 V · VOHmin = 2.4 V</div>
            <div>t_r ≈ 2.2·Rp·CL ≤ 0.3 / f</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OdGateLab;
