import { useMemo, useState } from 'react';
import { Binary, RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { BitButton, LabFrame, Readout, Segmented, Slider } from '../components/lab/ui';
import { Plot } from '../components/lab/Plot';
import { useL } from '../i18n/LanguageContext';
import { cn } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* DacLab — 4-bit R-2R ladder DAC with op-amp output stage.            */
/* N = Σ bi·2^i,  |vo| = VREF · (Rf/R) · N / 16,  LSB = VREF / 16      */
/* ------------------------------------------------------------------ */

const INK = '#0c1a26';
const WIRE = '#233746';
const MUTED = '#9aa6b0';
const SIG = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const PAPER = '#fffdf8';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

type Bit4 = [boolean, boolean, boolean, boolean];

function fmtV(v: number, digits = 3): string {
  return String(Number(v.toFixed(digits)));
}

/* ----------------------------- schematic ---------------------------- */

interface LadderProps {
  /** index 0 = MSB b3 … index 3 = LSB b0 */
  bits: Bit4;
  vref: number;
  rf2: boolean;
  n: number;
  absVo: number;
  vout: number;
}

function LadderSchematic({ bits, vref, rf2, n, absVo, vout }: LadderProps) {
  const L = useL();
  const anyOn = n > 0;
  const nodeY = 246;
  const xs = [130, 240, 350, 460]; // b0 (LSB) → b3 (MSB)
  const bitOf = (k: number) => bits[3 - k];

  // series resistor between node j and j+1 carries current if any lower/equal bit is 1
  const seriesActive = (j: number) => {
    for (let i = 0; i <= j; i++) if (bitOf(i)) return true;
    return false;
  };

  const ladderColor = anyOn ? TEAL : WIRE;
  const outColor = anyOn ? SIG : WIRE;
  const inColor = anyOn ? TEAL : WIRE;

  return (
    <svg viewBox="0 0 760 400" className="h-auto w-full" role="img" aria-label="R-2R ladder DAC schematic">
      <rect x="0" y="0" width="760" height="400" rx="16" fill={PAPER} />

      {/* supply rails */}
      <line x1="74" y1="34" x2="444" y2="34" stroke={SIG} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="64" y1="352" x2="716" y2="352" stroke={WIRE} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M712,356 v4 M704,360 h16 M707,364 h10 M710,368 h4" fill="none" stroke={WIRE} strokeWidth="1.6" strokeLinecap="round" />
      <text x="74" y="22" fontSize="10.5" fontWeight={700} fill="#c84016" fontFamily={MONO}>
        VREF = {vref.toFixed(2)} V
      </text>
      <text x="60" y="338" fontSize="8.5" fontWeight={700} fill="#48677d" fontFamily={MONO}>
        GND
      </text>

      {/* ---------------- bit branches b0 … b3 ---------------- */}
      {xs.map((xb, k) => {
        const on = bitOf(k);
        const armCol = on ? SIG : '#7b8794';
        const resStroke = on ? SIG : WIRE;
        const contactL = { x: xb - 18, y: 122 };
        const contactR = { x: xb + 18, y: 122 };
        const pole = { x: xb, y: 152 };
        const activeContact = on ? contactL : contactR;
        return (
          <g key={k}>
            {/* VREF throw */}
            <line x1={contactL.x} y1="34" x2={contactL.x} y2="119" stroke={on ? SIG : '#69879d'} strokeWidth={on ? 2.1 : 1.6} />
            <circle cx={contactL.x} cy="34" r="3" fill={on ? SIG : '#69879d'} />
            <circle cx={contactL.x} cy={contactL.y} r="3.2" fill={on ? SIG : PAPER} stroke={on ? SIG : '#69879d'} strokeWidth="1.5" />
            <text x={contactL.x + 4} y="114" fontSize="6.5" fill={on ? '#c84016' : '#7b8794'} fontFamily={MONO} fontWeight={700}>
              1
            </text>

            {/* GND throw */}
            <circle cx={contactR.x} cy={contactR.y} r="3.2" fill={!on ? WIRE : PAPER} stroke="#69879d" strokeWidth="1.5" />
            <line x1={contactR.x} y1={contactR.y} x2={contactR.x + 12} y2={contactR.y} stroke="#69879d" strokeWidth="1.6" />
            <line x1={contactR.x + 12} y1={contactR.y} x2={contactR.x + 12} y2={contactR.y + 8} stroke="#69879d" strokeWidth="1.6" />
            <line x1={contactR.x + 4} y1={contactR.y + 8} x2={contactR.x + 20} y2={contactR.y + 8} stroke="#69879d" strokeWidth="1.6" />
            <line x1={contactR.x + 7} y1={contactR.y + 12} x2={contactR.x + 17} y2={contactR.y + 12} stroke="#69879d" strokeWidth="1.6" />
            <line x1={contactR.x + 10} y1={contactR.y + 16} x2={contactR.x + 14} y2={contactR.y + 16} stroke="#69879d" strokeWidth="1.6" />
            <text x={contactR.x - 5} y="114" textAnchor="end" fontSize="6.5" fill="#7b8794" fontFamily={MONO} fontWeight={700}>
              0
            </text>

            {/* bit label */}
            <text
              x={xb}
              y="92"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight={700}
              fill={on ? '#c84016' : '#48677d'}
              fontFamily={MONO}
            >
              b{k}={on ? 1 : 0}
            </text>

            {/* switch arm */}
            <line
              x1={pole.x}
              y1={pole.y}
              x2={activeContact.x}
              y2={activeContact.y + 1.5}
              stroke={armCol}
              strokeWidth={on ? 2.8 : 2.2}
              strokeLinecap="round"
            />
            <circle cx={pole.x} cy={pole.y} r="3.4" fill={on ? SIG : WIRE} />
            <line x1={pole.x} y1={pole.y} x2={pole.x} y2="162" stroke={resStroke} strokeWidth={on ? 2.4 : 2} />

            {/* 2R input resistor */}
            <rect
              x={xb - 8}
              y="162"
              width="16"
              height="42"
              rx="3"
              fill={on ? '#fde6dc' : '#ffffff'}
              stroke={resStroke}
              strokeWidth={on ? 2.2 : 1.8}
            />
            <text x={xb + 13} y="188" fontSize="8" fontWeight={700} fill={on ? '#c84016' : '#48677d'} fontFamily={MONO}>
              2R
            </text>
            <line x1={xb} y1="204" x2={xb} y2={nodeY} stroke={resStroke} strokeWidth={on ? 2.4 : 2} />
            {on && (
              <line x1={xb} y1="154" x2={xb} y2={nodeY} stroke="#ffffff" strokeWidth="1.6" strokeDasharray="4 14" className="animate-dash" opacity="0.8" />
            )}
            <circle cx={xb} cy={nodeY} r="3.6" fill={on ? SIG : WIRE} />
          </g>
        );
      })}

      {/* ---------------- termination 2R to GND at n0 ---------------- */}
      <line x1={xs[0]} y1={nodeY} x2={xs[0]} y2="278" stroke={ladderColor} strokeWidth="2.2" />
      <rect
        x={xs[0] - 8}
        y="278"
        width="16"
        height="40"
        rx="3"
        fill={anyOn ? '#d9f0ee' : '#ffffff'}
        stroke={ladderColor}
        strokeWidth={anyOn ? 2.2 : 1.8}
      />
      <text x={xs[0] + 13} y="303" fontSize="8" fontWeight={700} fill={anyOn ? '#075b58' : '#48677d'} fontFamily={MONO}>
        2R
      </text>
      <line x1={xs[0]} y1="318" x2={xs[0]} y2="352" stroke={ladderColor} strokeWidth="2.2" />
      <circle cx={xs[0]} cy="352" r="3.4" fill={ladderColor} />

      {/* ---------------- series R resistors ---------------- */}
      {[0, 1, 2].map((j) => {
        const x1 = xs[j];
        const x2 = xs[j + 1];
        const cx = (x1 + x2) / 2;
        const active = seriesActive(j);
        const col = active ? TEAL : WIRE;
        return (
          <g key={j}>
            <line x1={x1} y1={nodeY} x2={cx - 19} y2={nodeY} stroke={col} strokeWidth={active ? 2.5 : 2} />
            <rect
              x={cx - 19}
              y={nodeY - 7}
              width="38"
              height="14"
              rx="3"
              fill={active ? '#d9f0ee' : '#ffffff'}
              stroke={col}
              strokeWidth={active ? 2.2 : 1.8}
            />
            <text x={cx} y={nodeY - 15} textAnchor="middle" fontSize="8.5" fontWeight={700} fill={active ? '#075b58' : '#48677d'} fontFamily={MONO}>
              R
            </text>
            <line x1={cx + 19} y1={nodeY} x2={x2} y2={nodeY} stroke={col} strokeWidth={active ? 2.5 : 2} />
          </g>
        );
      })}

      {/* ---------------- summing node n3 → op-amp inverting input ---------------- */}
      <path
        d={`M${xs[3]},${nodeY} H508 V208 H560`}
        fill="none"
        stroke={inColor}
        strokeWidth={anyOn ? 2.6 : 2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {anyOn && <path d={`M${xs[3]},${nodeY} H508 V208 H560`} fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 16" className="animate-dash" opacity="0.8" />}
      <circle cx="508" cy={nodeY} r="3" fill={inColor} />
      <text x="486" y="264" textAnchor="middle" fontSize="7.5" fill="#48677d" fontFamily={MONO}>
        n3
      </text>

      {/* ---------------- op-amp ---------------- */}
      <path d="M560,178 L560,282 L620,230 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <text x="571" y="212" fontSize="13" fontWeight={700} fill="#48677d" fontFamily={MONO}>
        −
      </text>
      <text x="570" y="257" fontSize="12" fontWeight={700} fill="#48677d" fontFamily={MONO}>
        +
      </text>
      <text x="590" y="302" textAnchor="middle" fontSize="7.5" fill="#69879d" fontFamily={MONO} letterSpacing="0.08em">
        OP-AMP
      </text>

      {/* non-inverting input to GND */}
      <path d="M560,252 H544 V352" fill="none" stroke={WIRE} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="544" cy="352" r="3.4" fill={WIRE} />
      <text x="536" y="274" textAnchor="end" fontSize="7.5" fill="#48677d" fontFamily={MONO}>
        0 V
      </text>

      {/* feedback path with Rf */}
      <path
        d="M676,230 V138 H602 M554,138 H530 V208"
        fill="none"
        stroke={outColor}
        strokeWidth={anyOn ? 2.5 : 2}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {anyOn && (
        <path d="M676,230 V138 H602 M554,138 H530 V208" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 16" className="animate-dash" opacity="0.8" />
      )}
      <circle cx="530" cy="208" r="3.4" fill={inColor} />
      <rect
        x="554"
        y="131"
        width="48"
        height="14"
        rx="3"
        fill={anyOn ? '#fde6dc' : '#ffffff'}
        stroke={rf2 ? SIG : outColor}
        strokeWidth="2"
      />
      <text x="578" y="122" textAnchor="middle" fontSize="8.5" fontWeight={700} fill={rf2 ? '#c84016' : '#48677d'} fontFamily={MONO}>
        Rf = {rf2 ? '2R' : 'R'}
      </text>

      {/* output */}
      <path d="M620,230 H702" fill="none" stroke={outColor} strokeWidth={anyOn ? 2.8 : 2.2} strokeLinecap="round" />
      {anyOn && <path d="M620,230 H702" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeDasharray="4 16" className="animate-dash" opacity="0.8" />}
      <circle cx="676" cy="230" r="4.2" fill={outColor} />
      <circle cx="706" cy="230" r="4.6" fill={PAPER} stroke={outColor} strokeWidth="2.2" />
      <text x="704" y="206" textAnchor="middle" fontSize="10" fontWeight={700} fill={anyOn ? '#c84016' : '#48677d'} fontFamily={MONO}>
        vo
      </text>
      <text x="700" y="256" textAnchor="middle" fontSize="9.5" fontWeight={700} fill={anyOn ? '#c84016' : '#48677d'} fontFamily={MONO}>
        {vout === 0 ? '0 V' : `${vout < 0 ? '−' : ''}${fmtV(absVo, 3)} V`}
      </text>

      {/* footer caption inside svg */}
      <text x="74" y="384" fontSize="8" fill="#69879d" fontFamily={MONO}>
        {L(
          '每位经 2R 接到 b=1 时的 VREF 或 b=0 时的 GND；n3 为虚地求和点',
          'Each bit feeds node via 2R from VREF (b=1) or GND (b=0); n3 is the virtual-ground summing node',
          '各ビットは 2R を介して b=1 なら VREF、b=0 なら GND へ。n3 が仮想接地の加算点',
          '각 비트는 2R을 통해 b=1이면 VREF, b=0이면 GND로 연결; n3는 가상 접지 합산점',
        )}
      </text>
    </svg>
  );
}

/* ----------------------------- main lab ----------------------------- */

export function DacLab(_props: LabProps) {
  const L = useL();
  const [bits, setBits] = useState<Bit4>([true, false, true, false]); // 1010₂ = 10
  const [vref, setVref] = useState(5);
  const [rf2, setRf2] = useState(false);

  const toggleBit = (i: number) => {
    setBits((prev) => prev.map((b, j) => (j === i ? !b : b)) as Bit4);
  };

  const n = useMemo(
    () => bits.reduce((acc, b) => (acc << 1) | (b ? 1 : 0), 0),
    [bits],
  );
  const gain = rf2 ? 2 : 1;
  const lsbBase = vref / 16;
  const step = lsbBase * gain;
  const absVo = step * n;
  const vout = n === 0 ? 0 : -absVo;
  const vfs = step * 15;
  const pct = (absVo / vfs) * 100;

  const trace = useMemo<[number, number][]>(() => {
    const pts: [number, number][] = [];
    for (let k = 0; k < 16; k++) {
      pts.push([k, step * k], [k + 1, step * k]);
    }
    return pts;
  }, [step]);

  const reset = () => {
    setBits([true, false, true, false]);
    setVref(5);
    setRf2(false);
  };

  const rfOptions = [
    { value: 'R', label: L('Rf = R（增益 1）', 'Rf = R (gain 1)', 'Rf = R（利得 1）', 'Rf = R (이득 1)') },
    { value: '2R', label: L('Rf = 2R（增益 2）', 'Rf = 2R (gain 2)', 'Rf = 2R（利得 2）', 'Rf = 2R (이득 2)') },
  ];

  const formulas: [string, string][] = [
    ['N', 'b3·2³ + b2·2² + b1·2¹ + b0·2⁰'],
    ['|vo|', 'VREF · (Rf / R) · N / 16'],
    ['LSB', 'VREF / 16  (Rf = R)'],
    ['FS', '15/16 · VREF  (N = 15, Rf = R)'],
    ['Rf = 2R', '|vo| × 2  →  FS = 30/16 · VREF'],
  ];

  const notes: string[] = [
    L(
      'R-2R 梯形网络只用 R 和 2R 两种阻值，避免了二进制加权电阻（R、2R、4R、8R…）在大动态范围下难以精确匹配的问题，非常适合集成制造。',
      'An R-2R ladder needs only two resistor values, R and 2R. That avoids the precision-matching nightmare of binary-weighted resistors (R, 2R, 4R, 8R…) over a wide range, which makes it ideal for IC fabrication.',
      'R-2R は R と 2R の 2 種類だけで構成でき、バイナリ重み抵抗（R, 2R, 4R, 8R…）を広い範囲で高精度に整合させる困難を避けられるため、集積化に適する。',
      'R-2R 사다리는 R과 2R 두 가지 저항값만 사용하므로 R, 2R, 4R, 8R… 같은 2진 가중 저항을 넓은 범위에서 정밀 정합해야 하는 어려움을 피할 수 있어 IC 제작에 적합합니다.',
    ),
    L(
      '每个位开关把 2R 支路接到 VREF（b=1）或地（b=0）。越靠近运放的位权重越大：b3 位于最右端，贡献满量程的 1/2；每向左一位权重减半。',
      'Each bit switch connects its 2R branch to VREF (b=1) or ground (b=0). Bits closer to the op-amp carry more weight: b3 sits at the right end and contributes half of full scale; each step left halves the weight.',
      '各ビットのスイッチは 2R 支路を VREF（b=1）または GND（b=0）へ接続する。演算増幅器に近いビットほど重みが大きく、右端の b3 はフルスケールの 1/2 を担い、左へ 1 ビット移るごとに重みが半減する。',
      '각 비트 스위치는 2R 가지를 VREF(b=1) 또는 접지(b=0)에 연결합니다. 연산증폭기에 가까운 비트일수록 가중치가 커서 오른쪽 끝의 b3가 풀스케일의 1/2을 담당하고, 왼쪽으로 한 비트마다 가중치가 절반이 됩니다.',
    ),
    L(
      '运放的反相输入端是虚地，把梯形网络送来的电流全部送到反馈电阻 Rf，因此 vo = −(Rf/R)·VREF·N/16。VREF 为正时输出为负（反相输出）。',
      'The op-amp’s inverting input is a virtual ground, so all current from the ladder flows through the feedback resistor Rf, giving vo = −(Rf/R)·VREF·N/16. With a positive VREF the output is negative (inverting).',
      '演算増幅器の反転入力は仮想接地なので、ラダーからの電流はすべて帰還抵抗 Rf に流れ、vo = −(Rf/R)·VREF·N/16 となる。VREF が正なら出力は負（反転出力）。',
      '연산증폭기의 반전 입력은 가상 접지이므로 사다리에서 오는 전류가 모두 피드백 저항 Rf로 흘러 vo = −(Rf/R)·VREF·N/16이 됩니다. VREF가 양수이면 출력은 음수(반전 출력)입니다.',
    ),
    L(
      '最小步进 LSB = VREF/16（Rf=R）；满量程为 15/16 VREF，比 VREF 少一个 LSB——因为 4 位最大码是 1111₂ = 15 而不是 16。',
      'The smallest step is LSB = VREF/16 (Rf=R); full scale is 15/16 VREF, one LSB below VREF — because the largest 4-bit code is 1111₂ = 15, not 16.',
      '最小ステップは LSB = VREF/16（Rf=R）、フルスケールは 15/16 VREF で VREF より 1 LSB 小さい。4 ビット最大コードが 16 ではなく 1111₂ = 15 だから。',
      '최소 스텝은 LSB = VREF/16(Rf=R)이고 풀스케일은 VREF보다 1 LSB 작은 15/16 VREF입니다. 4비트 최대 코드가 16이 아닌 1111₂ = 15이기 때문입니다.',
    ),
    L(
      '数字码依次增加时输出呈阶梯波；位数越多，台阶越细，阶梯越接近理想斜线。若把 Rf 从 R 换成 2R，所有输出与满量程都加倍。',
      'Stepping the code produces a staircase output; more bits mean finer steps and a closer approach to an ideal ramp. Changing Rf from R to 2R doubles every output level and the full scale.',
      'コードを順に増やすと出力は階段状になる。ビット数が多いほど段差が細かく理想の直線に近づく。Rf を R から 2R に変えると全出力とフルスケールが 2 倍になる。',
      '코드를 차례로 증가시키면 출력이 계단 모양이 됩니다. 비트 수가 많을수록 계단이 세밀해져 이상적인 직선에 가까워집니다. Rf를 R에서 2R로 바꾸면 모든 출력과 풀스케일이 2배가 됩니다.',
    ),
  ];

  const bitLabels = ['b3', 'b2', 'b1', 'b0'];
  const weights = [8, 4, 2, 1];
  const nBitsStr = bits.map((b) => (b ? '1' : '0')).join('');

  return (
    <LabFrame className="p-4 sm:p-6">
      {/* header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal-dark">
            <Binary size={20} />
          </span>
          <div>
            <div className="eyebrow">
              {L('混合信号 · 数模转换', 'Mixed-signal · D/A conversion', '混合信号 · D/A 変換', '혼합 신호 · D/A 변환')}
            </div>
            <h3 className="mt-0.5 text-lg font-bold text-ink">
              {L('R-2R 梯形网络 DAC 实验', 'R-2R Ladder DAC Lab', 'R-2R ラダー DAC 実験', 'R-2R 래더 DAC 실험')}
            </h3>
          </div>
        </div>
        <button type="button" className="btn-outline btn-sm" onClick={reset}>
          <RotateCcw size={13} />
          {L('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* ---------------- controls ---------------- */}
        <div className="space-y-3 lg:col-span-4">
          <div className="lab-panel space-y-4 p-4">
            <div>
              <span className="lab-control-label mb-2">
                <span>{L('数字输入 b3–b0', 'Digital input b3–b0', 'ディジタル入力 b3–b0', '디지털 입력 b3–b0')}</span>
                <span className="rounded-md bg-logic-soft px-2 py-0.5 font-mono text-[11px] font-bold text-logic-dark">
                  N = {n}
                </span>
              </span>
              <div className="flex flex-wrap items-start gap-2">
                {bits.map((b, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <BitButton value={b} onChange={() => toggleBit(i)} label={bitLabels[i]} tone="logic" />
                    <span className="font-mono text-[9px] text-ink/45">×{weights[i]}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 rounded-lg bg-ink/[0.04] px-2.5 py-1.5 font-mono text-[11px] text-ink/65">
                N = {bits.map((b, i) => `${b ? 1 : 0}×${weights[i]}`).join(' + ')} = <b className="text-logic-dark">{n}</b>
                <span className="ml-2 text-ink/40">({nBitsStr}₂)</span>
              </div>
            </div>

            <Slider
              label={L('参考电压 VREF', 'Reference voltage VREF', '基準電圧 VREF', '기준 전압 VREF')}
              value={vref}
              min={1}
              max={10}
              step={0.5}
              unit="V"
              color="signal"
              digits={1}
              onChange={setVref}
            />

            <div>
              <span className="lab-control-label mb-2">
                <span>{L('反馈电阻 Rf', 'Feedback resistor Rf', '帰還抵抗 Rf', '피드백 저항 Rf')}</span>
              </span>
              <Segmented
                size="sm"
                value={rf2 ? '2R' : 'R'}
                onChange={(v) => setRf2(v === '2R')}
                options={rfOptions}
              />
              <p className="mt-2 text-[11px] leading-relaxed text-ink/50">
                {rf2
                  ? L(
                      'Rf = 2R：增益 (Rf/R) 变为 2，同样的码输出加倍，但台阶（1 LSB）也加倍。',
                      'Rf = 2R: the gain (Rf/R) becomes 2, so every code outputs twice the voltage — and so does each step (1 LSB).',
                      'Rf = 2R：利得 (Rf/R) が 2 になり、同じコードで出力が 2 倍、段差（1 LSB）も 2 倍になる。',
                      'Rf = 2R: 이득 (Rf/R)이 2가 되어 같은 코드에서 출력이 2배, 스텝(1 LSB)도 2배가 됩니다.',
                    )
                  : L(
                      'Rf = R：标准接法，满量程 = 15/16 VREF，1 LSB = VREF/16。',
                      'Rf = R: the standard setup — full scale = 15/16 VREF, 1 LSB = VREF/16.',
                      'Rf = R：標準構成。フルスケール = 15/16 VREF、1 LSB = VREF/16。',
                      'Rf = R: 표준 구성으로 풀스케일 = 15/16 VREF, 1 LSB = VREF/16입니다.',
                    )}
              </p>
            </div>

            {/* weights legend */}
            <div className="rounded-xl border border-ink/[0.07] bg-white/60 px-3 py-2 text-[11px] leading-relaxed text-ink/60">
              {L(
                'b3 最靠近运放（权重 8/16），b0 离运放最远（权重 1/16）。每一位都把 2R 支路切换到 VREF 或 GND。',
                'b3 sits closest to the op-amp (weight 8/16) and b0 farthest (weight 1/16). Each bit steers its 2R branch to VREF or GND.',
                'b3 が演算増幅器に最も近く（重み 8/16）、b0 が最も遠い（重み 1/16）。各ビットは 2R 支路を VREF か GND へ切り替える。',
                'b3가 연산증폭기에 가장 가깝고(가중치 8/16), b0가 가장 멉니다(가중치 1/16). 각 비트는 2R 가지를 VREF 또는 GND로 전환합니다.',
              )}
            </div>
          </div>

          {/* readouts */}
          <div className="grid grid-cols-2 gap-2.5">
            <Readout
              label={L('输入码 N', 'Input code N', '入力コード N', '입력 코드 N')}
              value={n}
              tone="logic"
              hint={`${nBitsStr}₂ = ${n} / 15`}
            />
            <Readout
              label="vo"
              value={`${vout === 0 ? '0' : vout < 0 ? '−' : ''}${fmtV(Math.abs(vout), 3)} V`}
              tone="signal"
              hint={L('反相输出（VREF 为正时）', 'inverting output (VREF > 0)', '反転出力（VREF > 0）', '반전 출력 (VREF > 0)')}
            />
            <Readout
              label={L('1 LSB 步进', '1 LSB step', '1 LSB の段差', '1 LSB 스텝')}
              value={`${fmtV(step, 4)} V`}
              tone="teal"
              hint={rf2 ? `2 × VREF/16 = ${fmtV(step, 4)} V` : `VREF/16 = ${fmtV(lsbBase, 4)} V`}
            />
            <Readout
              label={L('满量程百分比', '% of full scale', 'フルスケール比', '풀스케일 비율')}
              value={`${pct.toFixed(1)} %`}
              tone="volt"
              hint={`FS = ${fmtV(vfs, 3)} V (N = 15)`}
            />
          </div>
        </div>

        {/* ---------------- plot ---------------- */}
        <div className="lab-panel flex flex-col p-4 lg:col-span-8">
          <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="eyebrow">
                {L('传输特性 · 阶梯波', 'Transfer characteristic · staircase', '伝達特性 · 階段波', '전달 특성 · 계단파')}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-ink">
                {L('16 个码的 |vo| 输出电平', '|vo| output level for all 16 codes', '16 コードの |vo| 出力レベル', '16개 코드의 |vo| 출력 레벨')}
              </div>
            </div>
            <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[11px] text-ink/70">
              |vo| = {fmtV(absVo, 3)} V
            </span>
          </div>

          <Plot
            width={480}
            height={292}
            xDomain={[-0.3, 16.2]}
            yDomain={[0, Math.max(vfs * 1.12, 0.1)]}
            series={[
              { points: trace, color: TEAL, width: 2.4 },
              {
                points: [
                  [0, 0],
                  [15, vfs],
                ],
                color: '#e8a520',
                width: 1.6,
                dashed: true,
              },
            ]}
            markers={[
              {
                x: n + 0.5,
                y: absVo,
                color: SIG,
                ring: true,
                r: 4.5,
                label: `N=${n} · ${fmtV(absVo, 2)} V`,
              },
            ]}
            vLines={[{ value: n + 0.5, color: SIG, dashed: true }]}
            xTicks={[0, 3, 6, 9, 12, 15]}
            yTicks={[
              0,
              Number((vfs / 2).toFixed(3)),
              Number(vfs.toFixed(3)),
            ]}
            xLabel={L('输入码 N（b3 b2 b1 b0）', 'Input code N (b3 b2 b1 b0)', '入力コード N（b3 b2 b1 b0）', '입력 코드 N (b3 b2 b1 b0)')}
            yLabel={L('|vo| (V)', '|vo| (V)', '|vo| (V)', '|vo| (V)')}
            footer={
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[11px] text-ink/60">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 rounded-full" style={{ background: TEAL }} />
                  {L('实际阶梯输出（保持一个码宽）', 'actual staircase (held one code wide)', '実際の階段出力（1 コード幅で保持）', '실제 계단 출력(1코드 폭 유지)')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 rounded-full" style={{ background: SIG }} />
                  {L(`当前码 N = ${n}`, `current code N = ${n}`, `現在のコード N = ${n}`, `현재 코드 N = ${n}`)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 rounded-full" style={{ background: '#e8a520' }} />
                  {L('理想直线（斜率 = 1 LSB / 码）', 'ideal line (slope = 1 LSB / code)', '理想直線（傾き = 1 LSB / コード）', '이상 직선(기울기 = 1 LSB / 코드)')}
                </span>
              </div>
            }
          />
        </div>
      </div>

      {/* ---------------- schematic ---------------- */}
      <div className="lab-panel mt-5 p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <div className="eyebrow">
              {L('电路原理图 · R-2R 梯形网络 + 反相运放', 'Schematic · R-2R ladder + inverting op-amp', '回路図 · R-2R ラダー + 反転演算増幅器', '회로도 · R-2R 래더 + 반전 연산증폭기')}
            </div>
            <div className="mt-0.5 text-sm font-semibold text-ink">
              {L('橙色 = 接到 VREF 的 1 支路，青色 = 流向求和点的电流路径', 'Orange = 1-branches tied to VREF, teal = current path into the summing node', '橙 = VREF に接続された 1 の支路、青緑 = 加算点へ流れる電流経路', '주황 = VREF에 연결된 1 가지, 청록 = 합산점으로 흐르는 전류 경로')}
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-ink/55">
            <span className="rounded-md border border-ink/10 bg-white/70 px-1.5 py-0.5">Rf = {rf2 ? '2R' : 'R'}</span>
            <span className="rounded-md border border-ink/10 bg-white/70 px-1.5 py-0.5">VREF = {vref.toFixed(2)} V</span>
            <span className="rounded-md border border-ink/10 bg-white/70 px-1.5 py-0.5">N = {n}</span>
          </div>
        </div>
        <LadderSchematic bits={bits} vref={vref} rf2={rf2} n={n} absVo={absVo} vout={vout} />
        <p className="mt-2 px-1 text-[11px] leading-relaxed text-ink/50">
          {L(
            '整个网络只有 R 与 2R 两种电阻（2R = 2 × R）。运放同相端接地，反相端为虚地；反馈电阻 Rf 把总电流转换为输出电压。',
            'The whole network uses just two resistor values, R and 2R (2R = 2 × R). The op-amp’s non-inverting input is grounded, its inverting input is a virtual ground, and Rf converts the summed current into the output voltage.',
            'ネットワークの抵抗は R と 2R の 2 種類のみ（2R = 2 × R）。演算増幅器の非反転入力は接地され、反転入力は仮想接地。帰還抵抗 Rf が合計電流を出力電圧に変換する。',
            '네트워크 전체가 R과 2R 두 종류의 저항만 사용합니다(2R = 2 × R). 연산증폭기 비반전 입력은 접지, 반전 입력은 가상 접지이며 피드백 저항 Rf가 합산 전류를 출력 전압으로 바꿉니다.',
          )}
        </p>
      </div>

      {/* ---------------- formulas & notes ---------------- */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
          <div className="eyebrow mb-3">
            {L('关键公式', 'Key formulas', '主要公式', '핵심 공식')}
          </div>
          <div className="space-y-2">
            {formulas.map(([name, expr]) => (
              <div
                key={name}
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-ink/[0.07] bg-paper-50 px-3 py-2"
              >
                <span className="shrink-0 text-[11px] font-semibold text-ink/50">{name}</span>
                <code className="text-right font-mono text-[12px] font-semibold text-ink">{expr}</code>
              </div>
            ))}
            <div className="rounded-xl border border-signal/15 bg-signal-soft/50 px-3 py-2 text-[11px] leading-relaxed text-ink/70">
              {L(
                '提示：R-2R 网络只使用 R 和 2R 两种阻值 —— 这是它比权电阻 DAC 更适合集成的关键。',
                'Tip: an R-2R network uses only two resistor values, R and 2R — the key reason it integrates far better than a binary-weighted DAC.',
                'ヒント：R-2R ネットワークは R と 2R の 2 種類のみ —— 重み抵抗 DAC より集積化に適する理由はここにある。',
                '팁: R-2R 네트워크는 R과 2R 두 가지 저항값만 사용합니다 — 가중 저항 DAC보다 집적화에 유리한 핵심 이유입니다.',
              )}
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
          <div className="eyebrow mb-3">
            {L('实验要点', 'What to notice', '実験のポイント', '실험 포인트')}
          </div>
          <ul className="space-y-2.5 text-[13px] leading-relaxed text-ink/75">
            {notes.map((note, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </LabFrame>
  );
}

export default DacLab;
