import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw, Scale, StepForward } from 'lucide-react';
import type { LabProps } from './types';
import { LabFrame, Readout, Segmented, Slider } from '../components/lab/ui';
import { Plot, type PlotMarker } from '../components/lab/Plot';
import { useL } from '../i18n/LanguageContext';
import { cn } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* AdcLab — SAR ADC step-through + Flash / SAR / Dual-slope compare    */
/* ------------------------------------------------------------------ */

type Tab = 'sar' | 'compare';
type Trial = {
  trialBits: boolean[];
  trialValue: number;
  vDac: number;
  keep: boolean;
};

const INK = '#0c1a26';
const WIRE = '#233746';
const SIG = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const AMBER = '#e8a520';
const PAPER = '#fffdf8';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

function bitsStr(bs: boolean[]): string {
  return bs.map((b) => (b ? '1' : '0')).join('');
}

/* ----------------------------- mini SVG icons ----------------------------- */

function FlashIcon() {
  const xs = [48, 88, 128];
  return (
    <svg viewBox="0 0 240 120" className="h-auto w-full" role="img" aria-label="Flash ADC">
      <rect width="240" height="120" rx="12" fill={PAPER} />
      <text x="34" y="13" fontSize="7" fontWeight={700} fill="#48677d" fontFamily={MONO}>
        VREF
      </text>
      <line x1="34" y1="22" x2="146" y2="22" stroke="#48677d" strokeWidth="1.6" strokeLinecap="round" />
      {xs.map((x) => (
        <g key={x}>
          <circle cx={x - 5} cy="22" r="2.2" fill="#48677d" />
          <line x1={x - 5} y1="22" x2={x - 5} y2="46" stroke="#48677d" strokeWidth="1.5" />
          <line x1={x - 5} y1="46" x2={x} y2="46" stroke="#48677d" strokeWidth="1.5" />
          <line x1={x - 5} y1="60" x2={x - 5} y2="96" stroke={TEAL} strokeWidth="1.5" />
          <line x1={x - 5} y1="60" x2={x} y2="60" stroke={TEAL} strokeWidth="1.5" />
          <path
            d={`M${x},36 L${x},70 L${x + 22},53 Z`}
            fill="#eef2fd"
            stroke={LOGIC}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <text x={x + 3.5} y="50" fontSize="6.5" fill="#48677d" fontFamily={MONO}>
            +
          </text>
          <text x={x + 3.5} y="65" fontSize="6.5" fill="#48677d" fontFamily={MONO}>
            −
          </text>
        </g>
      ))}
      {xs.map((x, i) => (
        <line
          key={`o${x}`}
          x1={x + 22}
          y1="53"
          x2="164"
          y2={40 + i * 13}
          stroke={LOGIC}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}
      <line x1="30" y1="96" x2="132" y2="96" stroke={TEAL} strokeWidth="2" strokeLinecap="round" />
      {xs.map((x) => (
        <circle key={`v${x}`} cx={x - 5} cy="96" r="2.2" fill={TEAL} />
      ))}
      <text x="30" y="109" fontSize="7" fontWeight={700} fill="#075b58" fontFamily={MONO}>
        Vin
      </text>
      <rect x="164" y="30" width="66" height="48" rx="8" fill="#eef2fd" stroke={LOGIC} strokeWidth="1.6" />
      <text x="197" y="50" textAnchor="middle" fontSize="7.5" fontWeight={700} fill="#273b9e" fontFamily={MONO}>
        ENC
      </text>
      <text x="197" y="63" textAnchor="middle" fontSize="6.5" fill="#48677d" fontFamily={MONO}>
        2ⁿ−1 → n
      </text>
    </svg>
  );
}

function SarIcon() {
  return (
    <svg viewBox="0 0 240 120" className="h-auto w-full" role="img" aria-label="SAR ADC">
      <rect width="240" height="120" rx="12" fill={PAPER} />
      <text x="12" y="17" fontSize="7" fontWeight={700} fill="#69879d" fontFamily={MONO}>
        n steps
      </text>
      <path d="M120,58 V100 M102,102 H138" fill="none" stroke="#48677d" strokeWidth="2" strokeLinecap="round" />
      <path d="M120,42 L109,58 H131 Z" fill="#9bb1c2" stroke="#48677d" strokeWidth="1.2" strokeLinejoin="round" />
      <line x1="48" y1="55" x2="192" y2="35" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="120" cy="45" r="3.2" fill={INK} />
      {/* left pan: VDAC */}
      <path d="M48,55 L34,80 M48,55 L62,80" fill="none" stroke="#48677d" strokeWidth="1.5" />
      <path d="M27,80 Q48,95 69,80 Z" fill="#eef2fd" stroke={LOGIC} strokeWidth="1.6" strokeLinejoin="round" />
      <text x="48" y="110" textAnchor="middle" fontSize="8" fontWeight={700} fill="#273b9e" fontFamily={MONO}>
        VDAC
      </text>
      {/* right pan: Vin */}
      <path d="M192,35 L178,60 M192,35 L206,60" fill="none" stroke="#48677d" strokeWidth="1.5" />
      <path d="M171,60 Q192,75 213,60 Z" fill="#d9f0ee" stroke={TEAL} strokeWidth="1.6" strokeLinejoin="round" />
      <text x="192" y="90" textAnchor="middle" fontSize="8" fontWeight={700} fill="#075b58" fontFamily={MONO}>
        Vin
      </text>
    </svg>
  );
}

function DualSlopeIcon() {
  return (
    <svg viewBox="0 0 240 120" className="h-auto w-full" role="img" aria-label="Dual-slope ADC">
      <rect width="240" height="120" rx="12" fill={PAPER} />
      <path d="M26,14 V90 H226" fill="none" stroke="#48677d" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M120,22 V90" fill="none" stroke="#9bb1c2" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M120,22 H36" fill="none" stroke="#9bb1c2" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M186,90 V22" fill="none" stroke="#9bb1c2" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M36,90 L120,22" fill="none" stroke={TEAL} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M120,22 L186,90" fill="none" stroke={SIG} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="120" cy="22" r="3.2" fill={INK} />
      <circle cx="186" cy="90" r="3.2" fill={SIG} />
      <text x="66" y="50" textAnchor="middle" fontSize="7.5" fontWeight={700} fill="#075b58" fontFamily={MONO}>
        T1
      </text>
      <text x="160" y="54" textAnchor="middle" fontSize="7.5" fontWeight={700} fill="#c84016" fontFamily={MONO}>
        T2 ∝ Vin
      </text>
      <text x="30" y="104" fontSize="6.5" fill="#69879d" fontFamily={MONO}>
        0
      </text>
    </svg>
  );
}

/* ----------------------------- main lab ----------------------------- */

export function AdcLab(_props: LabProps) {
  const L = useL();
  const [tab, setTab] = useState<Tab>('sar');

  // SAR state
  const [vin, setVin] = useState(3.3);
  const [vref, setVref] = useState(5);
  const [n, setN] = useState(4);
  const [step, setStep] = useState(0);
  const [autoRun, setAutoRun] = useState(false);

  // compare state
  const [cmpN, setCmpN] = useState(8);

  /* ---------- SAR computation ---------- */
  const sar = useMemo(() => {
    const steps: Trial[] = [];
    const prefix: boolean[] = Array.from({ length: n }, () => false);
    let cur = 0;
    for (let k = 0; k < n; k++) {
      const weight = 1 << (n - 1 - k);
      const trialBits = prefix.map((b, i) => (i === k ? true : b));
      const trialValue = cur + weight;
      const vDac = (vref * trialValue) / 2 ** n;
      const keep = vin + 1e-12 >= vDac;
      steps.push({ trialBits, trialValue, vDac, keep });
      prefix[k] = keep;
      if (keep) cur = trialValue;
    }
    const finalBits = [...prefix];
    const finalVq = (vref * cur) / 2 ** n;
    return { steps, finalValue: cur, finalBits, finalVq };
  }, [vin, vref, n]);

  const lsb = vref / 2 ** n;
  const done = step >= n;
  const curTrial = done ? null : sar.steps[step];
  const err = sar.finalVq - vin;
  const errLsb = err / lsb;
  const saturated = vin > vref + 1e-9;
  const codeStr = bitsStr(sar.finalBits);
  const hexCode = sar.finalValue.toString(16).toUpperCase();
  const maxScale = Math.max(vref, vin, 0.001);

  // auto-run timer
  useEffect(() => {
    if (!autoRun || step >= n) return;
    const id = window.setTimeout(() => setStep((s) => Math.min(n, s + 1)), 850);
    return () => window.clearTimeout(id);
  }, [autoRun, step, n]);
  useEffect(() => {
    if (step >= n && autoRun) setAutoRun(false);
  }, [step, n, autoRun]);

  const restart = () => {
    setStep(0);
    setAutoRun(false);
  };

  const onNext = () => {
    if (step < n) setStep((s) => Math.min(n, s + 1));
  };

  const onAuto = () => {
    if (autoRun) {
      setAutoRun(false);
    } else {
      if (done) setStep(0);
      setAutoRun(true);
    }
  };

  const resetAll = () => {
    setTab('sar');
    setVin(3.3);
    setVref(5);
    setN(4);
    setStep(0);
    setAutoRun(false);
    setCmpN(8);
  };

  /* ---------- plot data ---------- */
  const revealed = done ? n : step + 1;
  const trialPts: [number, number][] = sar.steps.slice(0, revealed).map((s, k) => [k + 1, s.vDac]);
  const markers: PlotMarker[] = sar.steps.slice(0, revealed).map((s, k) => {
    const finished = k < step;
    const pending = !finished;
    return {
      x: k + 1,
      y: s.vDac,
      color: finished ? (s.keep ? LOGIC : '#9bb1c2') : SIG,
      ring: pending || (finished && s.keep),
      r: pending ? 4.5 : 3.8,
    };
  });
  if (done) {
    markers.push({ x: n + 0.28, y: sar.finalVq, color: SIG, ring: true, r: 4.6, label: 'Vq' });
  }

  const yMax = Math.max(vref, vin, 0.5) * 1.12;
  const trialStr = curTrial ? bitsStr(curTrial.trialBits) : codeStr;

  const hLines = [{ value: vin, color: TEAL, label: `Vin = ${vin.toFixed(2)} V` }];
  if (saturated) {
    hLines.push({ value: vref, color: '#b45309', label: `VREF = ${vref.toFixed(1)} V` });
  }

  /* ---------- compare copy ---------- */
  const cards = [
    {
      key: 'flash',
      name: 'Flash',
      title: L('Flash · 并行比较型 ADC', 'Flash · parallel comparator ADC', 'フラッシュ形 · 並列比較 ADC', '플래시 · 병렬 비교 ADC'),
      tag: L('最快', 'Fastest', '最速', '가장 빠름'),
      tagCls: 'bg-signal-soft text-signal-dark',
      icon: <FlashIcon />,
      bullets: [
        L(
          '比较器数量：2ⁿ − 1（n 位还需要 2ⁿ 个分压电阻）',
          'Comparators: 2ⁿ − 1 (plus 2ⁿ reference resistors for n bits)',
          '比較器数：2ⁿ − 1（n ビットでは 2ⁿ 本の分圧抵抗も必要）',
          '비교기 수: 2ⁿ − 1 (n비트에는 2ⁿ개 분압 저항도 필요)',
        ),
        L(
          '转换时间：所有比较器同时比较，约 1 个比较周期 + 编码延迟 —— 最快',
          'Conversion time: every comparator decides in parallel — about one comparator delay plus encoding; the fastest',
          '変換時間：全比較器が並列に比較し、約 1 比較周期 + エンコード遅延 —— 最速',
          '변환 시간: 모든 비교기가 병렬로 비교해 약 1 비교 주기 + 인코딩 지연 — 가장 빠름',
        ),
        L(
          '分辨率受面积与功耗限制：每加 1 位比较器数量翻倍，通常 3–8 位',
          'Resolution is limited by area and power: each extra bit doubles the comparators, so typically 3–8 bits',
          '分解能は面積と消費電力で制限：1 ビット増えるごとに比較器が 2 倍、通常 3〜8 ビット',
          '분해능은 면적과 전력에 제한: 1비트 늘 때마다 비교기가 두 배, 보통 3~8비트',
        ),
        L(
          '典型应用：数字示波器、雷达、光通信、超高速视频链路',
          'Typical uses: digital oscilloscopes, radar, optical links, ultra-fast video',
          '主な用途：デジタルオシロ、レーダー、光通信、超高速ビデオ',
          '주요 용도: 디지털 오실로스코프, 레이더, 광통신, 초고속 비디오',
        ),
      ],
    },
    {
      key: 'sar',
      name: 'SAR',
      title: L('SAR · 逐次逼近型 ADC', 'SAR · successive-approximation ADC', 'SAR · 逐次比較型 ADC', 'SAR · 축차 비교형 ADC'),
      tag: L('最常用', 'Most common', '最も一般的', '가장 보편적'),
      tagCls: 'bg-logic-soft text-logic-dark',
      icon: <SarIcon />,
      bullets: [
        L(
          '硬件：1 个比较器 + n 位 DAC + 逐次逼近寄存器，规模随位数线性增长',
          'Hardware: 1 comparator + n-bit DAC + SAR register; cost grows linearly with n',
          'ハードウェア：比較器 1 個 + n ビット DAC + SAR レジスタ。規模はビット数に比例',
          '하드웨어: 비교기 1개 + n비트 DAC + SAR 레지스터. 규모는 비트 수에 비례',
        ),
        L(
          '转换时间：n 次比较（二分查找），中高速，几百 kSPS 到数十 MSPS',
          'Conversion time: n comparisons (binary search); medium-to-high speed, hundreds of kSPS to tens of MSPS',
          '変換時間：n 回の比較（二分探索）。中高速で数百 kSPS〜数十 MSPS',
          '변환 시간: n회 비교(이진 탐색). 중고속으로 수백 kSPS~수십 MSPS',
        ),
        L(
          '分辨率 8–18 位，功耗低、面积小，兼顾精度与速度',
          'Resolution 8–18 bits with low power and small area — a balance of accuracy and speed',
          '分解能 8〜18 ビット、低消費電力・小面積で精度と速度を両立',
          '분해능 8~18비트, 저전력·소면적으로 정확도와 속도를 모두 확보',
        ),
        L(
          '典型应用：MCU 内置 ADC、数据采集卡、传感器与仪器仪表',
          'Typical uses: on-chip MCU ADCs, data-acquisition cards, sensors and instruments',
          '主な用途：MCU 内蔵 ADC、データ収集カード、センサー、計測器',
          '주요 용도: MCU 내장 ADC, 데이터 수집 카드, 센서, 계측기',
        ),
      ],
    },
    {
      key: 'dual',
      name: 'Dual-slope',
      title: L('Dual-slope · 双积分型 ADC', 'Dual-slope · integrating ADC', 'デュアルスロープ · 二重積分型 ADC', '듀얼 슬로프 · 이중 적분형 ADC'),
      tag: L('慢，但精准', 'Slow but precise', '低速・高精度', '느리지만 정밀'),
      tagCls: 'bg-[#d9f0ee] text-[#075b58]',
      icon: <DualSlopeIcon />,
      bullets: [
        L(
          '原理：先对 Vin 固定时间 T1 积分，再用 −VREF 反向积分回 0；反向时间 T2 ∝ Vin',
          'Principle: integrate Vin for a fixed T1, then integrate −VREF back to zero; the de-integrate time T2 ∝ Vin',
          '原理：Vin を固定時間 T1 積分し、次に −VREF で 0 まで逆積分。逆積分時間 T2 ∝ Vin',
          '원리: Vin을 고정 시간 T1 동안 적분한 뒤 −VREF로 0까지 역적분. 역적분 시간 T2 ∝ Vin',
        ),
        L(
          '速度慢：一次转换通常几十毫秒（每秒几次到几十次读数）',
          'Slow: one conversion usually takes tens of milliseconds (a few to tens of readings per second)',
          '低速：1 回の変換に通常数十 ms（毎秒数回〜数十回）',
          '저속: 1회 변환에 보통 수십 ms(초당 수 회~수십 회)',
        ),
        L(
          '精度高、线性好；积分平均噪声，T1 取 20 ms 的整数倍可抑制 50/60 Hz 工频干扰',
          'High accuracy and linearity; integration averages noise, and T1 = integer multiples of 20 ms rejects 50/60 Hz mains interference',
          '高精度・高直線性。積分でノイズを平均化し、T1 を 20 ms の整数倍にすると 50/60 Hz の電源妨害を除去',
          '고정밀·고선형. 적분이 노이즈를 평균화하며, T1을 20 ms의 정수배로 잡으면 50/60 Hz 전원 간섭을 억제',
        ),
        L(
          '典型应用：数字万用表、电子秤、面板表等慢速精密测量',
          'Typical uses: digital multimeters, electronic scales, panel meters — slow precision measurement',
          '主な用途：デジタルマルチメータ、電子秤、パネルメータなどの低速精密測定',
          '주요 용도: 디지털 멀티미터, 전자저울, 패널 미터 등 저속 정밀 측정',
        ),
      ],
    },
  ];

  const tableRows: { label: string; flash: string; sar: string; dual: string }[] = [
    {
      label: L('比较器数量', 'Comparators', '比較器数', '비교기 수'),
      flash: '2ⁿ − 1',
      sar: '1',
      dual: '1',
    },
    {
      label: L('转换时间', 'Conversion time', '変換時間', '변환 시간'),
      flash: L('≈ 1 个比较周期（最快）', '≈ 1 comparator delay (fastest)', '約 1 比較周期（最速）', '≈ 1 비교 주기 (가장 빠름)'),
      sar: L('n 次比较', 'n comparisons', 'n 回の比較', 'n회 비교'),
      dual: L('很慢，≈ 2·T1（数十 ms）', 'very slow, ≈ 2·T1 (tens of ms)', '非常に低速、約 2·T1（数十 ms）', '매우 느림, ≈ 2·T1 (수십 ms)'),
    },
    {
      label: L('典型分辨率', 'Typical resolution', '一般的な分解能', '일반적 분해능'),
      flash: L('3–8 位', '3–8 bits', '3〜8 ビット', '3~8비트'),
      sar: L('8–18 位', '8–18 bits', '8〜18 ビット', '8~18비트'),
      dual: L('高：16–24 位', 'high: 16–24 bits', '高分解能：16〜24 ビット', '높음: 16~24비트'),
    },
    {
      label: L('抗噪与精度', 'Noise & accuracy', '耐ノイズ性・精度', '노이즈·정확도'),
      flash: L('一般；比较器失调影响大', 'moderate; comparator offsets matter', '普通；比較器オフセットの影響大', '보통; 비교기 오프셋 영향 큼'),
      sar: L('较好；依赖 DAC 与比较器精度', 'good; depends on DAC & comparator accuracy', '良好；DAC と比較器の精度に依存', '양호; DAC·비교기 정확도에 의존'),
      dual: L('最高；积分平均噪声，抑制 50/60 Hz', 'best; integration averages noise, rejects 50/60 Hz', '最高；積分でノイズ平均化、50/60 Hz 抑圧', '최고; 적분이 노이즈 평균화, 50/60 Hz 억제'),
    },
    {
      label: L('典型应用', 'Typical use', '主な用途', '주요 용도'),
      flash: L('示波器、雷达、光通信', 'scopes, radar, optical links', 'オシロ、レーダー、光通信', '오실로스코프, 레이더, 광통신'),
      sar: L('MCU 内置 ADC、数据采集', 'MCU on-chip ADC, data acquisition', 'MCU 内蔵 ADC、データ収集', 'MCU 내장 ADC, 데이터 수집'),
      dual: L('万用表、电子秤、面板表', 'multimeters, scales, panel meters', 'マルチメータ、電子秤、パネルメータ', '멀티미터, 전자저울, 패널 미터'),
    },
  ];

  const flashCount = 2 ** cmpN - 1;
  const sarBarW = Math.max(1.5, (1 / flashCount) * 100);

  return (
    <LabFrame className="p-4 sm:p-6">
      {/* header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-logic-soft text-logic-dark">
            <Scale size={20} />
          </span>
          <div>
            <div className="eyebrow">
              {L('模拟 · 模数转换 ADC', 'Analog · Analog-to-Digital Conversion', 'アナログ · A/D 変換', '아날로그 · A/D 변환')}
            </div>
            <h3 className="mt-0.5 text-lg font-bold text-ink">
              {L('SAR ADC 逐次逼近演示 · 三种 ADC 对比', 'SAR ADC step-by-step · ADC architectures compared', 'SAR ADC 逐次比較デモ · 3 種の ADC 比較', 'SAR ADC 축차 비교 시연 · ADC 3종 비교')}
            </h3>
          </div>
        </div>
        <button type="button" className="btn-outline btn-sm" onClick={resetAll}>
          <RotateCcw size={13} />
          {L('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      <Segmented
        className="mt-4"
        value={tab}
        onChange={setTab}
        options={[
          { value: 'sar', label: L('逐次逼近 SAR 演示', 'SAR step-by-step', '逐次比較 SAR デモ', '축차 비교 SAR 시연') },
          { value: 'compare', label: L('三种 ADC 对比', 'Compare 3 ADCs', '3 種の ADC 比較', 'ADC 3종 비교') },
        ]}
      />

      {/* ============================ SAR TAB ============================ */}
      {tab === 'sar' && (
        <>
          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            {/* controls + readouts */}
            <div className="space-y-3 lg:col-span-4">
              <div className="lab-panel space-y-4 p-4">
                <Slider
                  label={L('输入电压 Vin', 'Input voltage Vin', '入力電圧 Vin', '입력 전압 Vin')}
                  value={Math.min(vin, vref)}
                  min={0}
                  max={vref}
                  step={0.05}
                  unit="V"
                  color="teal"
                  digits={2}
                  onChange={(v) => {
                    setVin(v);
                    restart();
                  }}
                />
                <Slider
                  label={L('参考电压 VREF', 'Reference voltage VREF', '基準電圧 VREF', '기준 전압 VREF')}
                  value={vref}
                  min={2.5}
                  max={5}
                  step={0.1}
                  unit="V"
                  color="signal"
                  digits={1}
                  onChange={(v) => {
                    setVref(v);
                    setVin((prev) => Math.min(prev, v));
                    restart();
                  }}
                />
                <Slider
                  label={L('分辨率 n', 'Resolution n', '分解能 n', '분해능 n')}
                  value={n}
                  min={3}
                  max={8}
                  step={1}
                  unit="bit"
                  color="logic"
                  digits={0}
                  onChange={(v) => {
                    setN(v);
                    restart();
                  }}
                />

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onNext}
                    disabled={done}
                    className={cn('btn flex-1', done ? 'bg-ink/10 text-ink/40' : 'btn-primary')}
                  >
                    <StepForward size={15} />
                    {done
                      ? L('转换完成', 'Done', '変換完了', '변환 완료')
                      : L('下一位 / Next bit', 'Next bit', '次のビットへ', '다음 비트')}
                  </button>
                  <button
                    type="button"
                    onClick={onAuto}
                    className={cn('btn btn-outline px-4', autoRun && 'border-signal/40 bg-signal-soft text-signal-dark')}
                  >
                    {autoRun ? <Pause size={15} /> : <Play size={15} />}
                    {autoRun ? L('暂停', 'Pause', '一時停止', '일시정지') : L('自动', 'Auto', '自動', '자동')}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={restart}
                  className="w-full text-center text-[11px] font-semibold text-ink/45 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink"
                >
                  {L('重新开始本次转换', 'Restart this conversion', 'この変換をやり直す', '이 변환 다시 시작')}
                </button>
                <p className="text-[11px] leading-relaxed text-ink/50">
                  {L(
                    '像用砝码称重：从最重的砝码（MSB）开始试放，不超过物体就留下（1），超过就拿走（0），再试下一个一半重的砝码。',
                    'Like weighing with balance weights: try the heaviest weight (MSB) first; if it does not exceed the object, keep it (1), otherwise remove it (0), then try the next half-weight.',
                    '分銅で重さを量るのと同じ：最も重い分銅（MSB）から試し、物体を超えなければ残し（1）、超えれば外し（0）、次に半分の重さの分銅を試す。',
                    '분동으로 무게를 다는 것과 같습니다. 가장 무거운 분동(MSB)부터 올려 보고 물체를 넘지 않으면 남기고(1), 넘으면 내린 뒤(0) 다음 절반 무게의 분동을 시도합니다.',
                  )}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <Readout label="1 LSB" value={`${Number(lsb.toFixed(4))} V`} tone="teal" hint="VREF / 2ⁿ" />
                <Readout
                  label={L('比较进度', 'Comparisons', '比較の進捗', '비교 진행')}
                  value={`${step} / ${n}`}
                  tone="logic"
                  hint={L('从 MSB 到 LSB', 'MSB → LSB', 'MSB → LSB', 'MSB → LSB')}
                />
                <Readout
                  label={L('转换时间 t_conv', 'Conversion time t_conv', '変換時間 t_conv', '변환 시간 t_conv')}
                  value={`${n} µs`}
                  tone="ink"
                  hint={L('n 次比较 × 1 µs（设 f_CLK = 1 MHz）', 'n comparisons × 1 µs (f_CLK = 1 MHz)', 'n 回比較 × 1 µs（f_CLK = 1 MHz と仮定）', 'n회 비교 × 1 µs (f_CLK = 1 MHz 가정)')}
                />
                <Readout
                  label={L('量化误差', 'Quantization error', '量子化誤差', '양자화 오차')}
                  value={done ? `${err < 0 ? '−' : '+'}${Math.abs(err).toFixed(4)} V` : '—'}
                  tone={done ? (Math.abs(errLsb) > 1 + 1e-9 ? 'warn' : 'good') : 'ink'}
                  hint={
                    done
                      ? `${errLsb.toFixed(2)} LSB · Vq − Vin`
                      : L('完成 n 次比较后显示', 'shown after n comparisons', 'n 回比較後に表示', 'n회 비교 후 표시')
                  }
                />
              </div>
            </div>

            {/* register + weighing */}
            <div className="space-y-4 lg:col-span-8">
              <div className="lab-panel p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="eyebrow">
                      {L('逐次逼近寄存器 · 天平称重', 'Successive-approximation register · balance weighing', '逐次比較レジスタ · 天秤量り', '축차 비교 레지스터 · 천칭 무게달기')}
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-ink">
                      {done
                        ? L(`转换完成：${n} 次比较得到 ${n} 位结果`, `Done: ${n} comparisons produced ${n} bits`, `変換完了：${n} 回の比較で ${n} ビットを得た`, `완료: ${n}회 비교로 ${n}비트 결과를 얻었습니다`)
                        : L(
                            `当前试探码 ${trialStr}₂ → VDAC = ${curTrial ? curTrial.vDac.toFixed(3) : '—'} V`,
                            `Trial code ${trialStr}₂ → VDAC = ${curTrial ? curTrial.vDac.toFixed(3) : '—'} V`,
                            `試行コード ${trialStr}₂ → VDAC = ${curTrial ? curTrial.vDac.toFixed(3) : '—'} V`,
                            `시도 코드 ${trialStr}₂ → VDAC = ${curTrial ? curTrial.vDac.toFixed(3) : '—'} V`,
                          )}
                    </div>
                  </div>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold',
                      done ? 'bg-[#e4f3e8] text-[#1e6b39]' : 'bg-signal-soft text-signal-dark',
                    )}
                  >
                    {done ? L('完成 ✓', 'done ✓', '完了 ✓', '완료 ✓') : `${step} / ${n} ${L('次比较', 'steps', '回', '회')}`}
                  </span>
                </div>

                {/* register cells */}
                <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
                  {Array.from({ length: n }, (_, i) => {
                    const isDone = i < step;
                    const isTrial = i === step && !done;
                    const isIdle = i > step;
                    const bit = isDone ? sar.steps[i].keep : isTrial ? true : false;
                    const stateLabel = isDone
                      ? sar.steps[i].keep
                        ? L('保留', 'keep', '採用', '유지')
                        : L('清零', 'clear', 'クリア', '초기화')
                      : isTrial
                        ? L('试探', 'trial', '試行', '시도')
                        : isIdle
                          ? '·'
                          : '';
                    return (
                      <div
                        key={i}
                        className={cn(
                          'flex flex-col items-center justify-center rounded-xl border py-1.5 transition-all',
                          isDone && sar.steps[i].keep && 'border-transparent bg-logic text-white shadow-sm',
                          isDone && !sar.steps[i].keep && 'border-ink/12 bg-white text-ink/45',
                          isTrial && 'border-signal bg-signal-soft text-signal-dark ring-2 ring-signal/30',
                          isIdle && 'border-ink/10 bg-ink/[0.03] text-ink/25',
                        )}
                      >
                        <span className="font-mono text-[9px] font-bold uppercase tracking-wider opacity-70">
                          b{n - 1 - i}
                        </span>
                        <span className="font-mono text-lg font-bold leading-tight">{bit ? '1' : '0'}</span>
                        <span className="text-[8px] font-semibold leading-none opacity-75">{stateLabel}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/[0.07]">
                    <div
                      className="h-full rounded-full bg-signal transition-[width] duration-500"
                      style={{ width: `${(step / n) * 100}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-ink/45">
                    {step} / {n}
                  </span>
                </div>

                {/* live comparison OR final result */}
                {!done && curTrial && (
                  <div className="mt-3 rounded-xl border border-ink/10 bg-white/70 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink/75">
                        {L(
                          `第 ${step + 1} 次比较：试探 b${n - 1 - step}（权重 ${1 << (n - 1 - step)}）`,
                          `Comparison ${step + 1}: trial b${n - 1 - step} (weight ${1 << (n - 1 - step)})`,
                          `第 ${step + 1} 回の比較：b${n - 1 - step} を試行（重み ${1 << (n - 1 - step)}）`,
                          `${step + 1}번째 비교: b${n - 1 - step} 시도(가중치 ${1 << (n - 1 - step)})`,
                        )}
                      </span>
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-1 text-[11px] font-bold',
                          curTrial.keep ? 'bg-logic-soft text-logic-dark' : 'bg-ink/[0.06] text-ink/55',
                        )}
                      >
                        {curTrial.keep
                          ? L('Vin ≥ VDAC → 保留 1 ✓', 'Vin ≥ VDAC → keep 1 ✓', 'Vin ≥ VDAC → 1 を採用 ✓', 'Vin ≥ VDAC → 1 유지 ✓')
                          : L('Vin < VDAC → 清零 0 ✗', 'Vin < VDAC → clear to 0 ✗', 'Vin < VDAC → 0 にクリア ✗', 'Vin < VDAC → 0으로 초기화 ✗')}
                      </span>
                    </div>
                    <div className="mt-3 space-y-2.5">
                      <div>
                        <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                          <span className="text-ink/60">
                            VDAC = VREF × {curTrial.trialValue} / 2^{n}
                          </span>
                          <span className="font-bold text-logic-dark">{curTrial.vDac.toFixed(3)} V</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-ink/[0.06]">
                          <div
                            className="h-full rounded-full bg-logic transition-[width] duration-300"
                            style={{ width: `${Math.min(100, (curTrial.vDac / maxScale) * 100)}%` }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                          <span className="text-ink/60">Vin</span>
                          <span className="font-bold text-[#075b58]">{vin.toFixed(2)} V</span>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-ink/[0.06]">
                          <div
                            className="h-full rounded-full bg-[#0b7d79] transition-[width] duration-300"
                            style={{ width: `${Math.min(100, (vin / maxScale) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <p className="mt-2.5 text-[11px] leading-relaxed text-ink/50">
                      {L(
                        '比较器判断 Vin 是否不小于这次试探的 VDAC：是 → 这一位保留为 1；否 → 清回 0。然后权重减半，试下一位。',
                        'The comparator checks whether Vin is at least this trial VDAC: yes → keep the bit as 1; no → clear it to 0. Then halve the weight and try the next bit.',
                        'コンパレータが Vin ≥ 試行 VDAC を判定：はい → このビットを 1 に保持、いいえ → 0 にクリア。その後、重みを半分にして次のビットへ。',
                        '비교기가 Vin이 이번 시도 VDAC 이상인지 판정합니다. 예 → 이 비트를 1로 유지, 아니오 → 0으로 초기화. 그런 다음 가중치를 절반으로 줄여 다음 비트를 시도합니다.',
                      )}
                    </p>
                  </div>
                )}

                {done && (
                  <div
                    className={cn(
                      'mt-3 rounded-xl border p-3.5',
                      saturated ? 'border-[#98600b]/25 bg-[#fdf1d7]/60' : 'border-logic/20 bg-logic-soft/50',
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-ink">
                        {L(`最终数字码 · ${n} 次比较完成`, `Final digital code · ${n} comparisons done`, `最終ディジタルコード · ${n} 回の比較完了`, `최종 디지털 코드 · ${n}회 비교 완료`)}
                      </span>
                      {saturated && (
                        <span className="rounded-full bg-[#fdf1d7] px-2.5 py-1 text-[10px] font-bold text-[#98600b]">
                          {L('输入超过 VREF · 输出饱和', 'Vin > VREF · saturated', 'Vin > VREF · 飽和', 'Vin > VREF · 포화')}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-1">
                      <div className="font-mono text-2xl font-bold tracking-wider text-ink">
                        {codeStr}
                        <sub className="ml-0.5 text-xs text-ink/50">2</sub>
                      </div>
                      <div className="font-mono text-sm font-bold text-ink/65">
                        = {sar.finalValue}
                        <sub className="text-[10px]">10</sub> = 0x{hexCode}
                      </div>
                      <div className="ml-auto grid grid-cols-3 gap-2 text-right">
                        <div>
                          <div className="text-[9px] font-semibold uppercase tracking-wider text-ink/40">Vq</div>
                          <div className="font-mono text-xs font-bold text-ink">{sar.finalVq.toFixed(4)} V</div>
                        </div>
                        <div>
                          <div className="text-[9px] font-semibold uppercase tracking-wider text-ink/40">
                            {L('误差', 'error', '誤差', '오차')}
                          </div>
                          <div className="font-mono text-xs font-bold text-signal-dark">
                            {err < 0 ? '−' : '+'}
                            {Math.abs(err).toFixed(4)} V
                          </div>
                        </div>
                        <div>
                          <div className="text-[9px] font-semibold uppercase tracking-wider text-ink/40">LSB</div>
                          <div className="font-mono text-xs font-bold text-ink/70">{errLsb.toFixed(2)}</div>
                        </div>
                      </div>
                    </div>
                    <p className="mt-2.5 text-[11px] leading-relaxed text-ink/60">
                      {saturated
                        ? L(
                            `Vin = ${vin.toFixed(2)} V 已经超过 VREF = ${vref.toFixed(1)} V：每一位试探的 DAC 电压都 ≤ Vin，因此全部保留，输出停在最大码 ${'1'.repeat(n)}₂。此时 Vq 只到 VREF·(1 − 2⁻ⁿ) = ${sar.finalVq.toFixed(4)} V，误差超过 1 LSB —— 这就是饱和。`,
                            `Vin = ${vin.toFixed(2)} V exceeds VREF = ${vref.toFixed(1)} V: every trial DAC voltage is ≤ Vin, so all bits stay 1 and the output pins at the top code ${'1'.repeat(n)}₂. Vq only reaches VREF·(1 − 2⁻ⁿ) = ${sar.finalVq.toFixed(4)} V and the error exceeds 1 LSB — that is saturation.`,
                            `Vin = ${vin.toFixed(2)} V は VREF = ${vref.toFixed(1)} V を超えている。どの試行 DAC 電圧も Vin 以下なので全ビットが 1 のままとなり、最大コード ${'1'.repeat(n)}₂ で飽和。Vq は VREF·(1 − 2⁻ⁿ) = ${sar.finalVq.toFixed(4)} V までしか届かず、誤差は 1 LSB を超える。`,
                            `Vin = ${vin.toFixed(2)} V가 VREF = ${vref.toFixed(1)} V를 초과합니다. 모든 시도 DAC 전압이 Vin 이하이므로 모든 비트가 1로 남아 최대 코드 ${'1'.repeat(n)}₂에서 포화됩니다. Vq는 VREF·(1 − 2⁻ⁿ) = ${sar.finalVq.toFixed(4)} V까지만 도달하며 오차는 1 LSB를 넘습니다.`,
                          )
                        : L(
                            `量化值 Vq = ${sar.finalValue} × ${vref.toFixed(1)} V / 2^${n} = ${sar.finalVq.toFixed(4)} V，误差 Vq − Vin = ${err.toFixed(4)} V = ${errLsb.toFixed(2)} LSB。因为 SAR 总是“向下取整”到不超过 Vin 的最大码，未饱和时误差落在 (−1 LSB, 0] 内。`,
                            `Quantized value Vq = ${sar.finalValue} × ${vref.toFixed(1)} V / 2^${n} = ${sar.finalVq.toFixed(4)} V; error Vq − Vin = ${err.toFixed(4)} V = ${errLsb.toFixed(2)} LSB. SAR always rounds down to the largest code not exceeding Vin, so without saturation the error lies in (−1 LSB, 0].`,
                            `量子化値 Vq = ${sar.finalValue} × ${vref.toFixed(1)} V / 2^${n} = ${sar.finalVq.toFixed(4)} V、誤差 Vq − Vin = ${err.toFixed(4)} V = ${errLsb.toFixed(2)} LSB。SAR は Vin を超えない最大コードへ切り捨てるため、飽和しない限り誤差は (−1 LSB, 0] に収まる。`,
                            `양자화 값 Vq = ${sar.finalValue} × ${vref.toFixed(1)} V / 2^${n} = ${sar.finalVq.toFixed(4)} V, 오차 Vq − Vin = ${err.toFixed(4)} V = ${errLsb.toFixed(2)} LSB입니다. SAR은 Vin을 넘지 않는 최대 코드로 내림하므로 포화되지 않으면 오차는 (−1 LSB, 0] 안에 있습니다.`,
                          )}
                    </p>
                  </div>
                )}
              </div>

              {/* trial vs Vin plot */}
              <div className="lab-panel p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="eyebrow">
                    {L('试探电压 vs 输入电压', 'Trial voltage vs input voltage', '試行電圧 vs 入力電圧', '시도 전압 vs 입력 전압')}
                  </div>
                  <span className="font-mono text-[10px] text-ink/45">
                    {L('二分查找：n 步逼近', 'binary search in n steps', '二分探索：n ステップで収束', '이진 탐색: n단계 수렴')}
                  </span>
                </div>
                <Plot
                  width={480}
                  height={265}
                  xDomain={[0.5, n + 0.5]}
                  yDomain={[0, yMax]}
                  series={[{ points: trialPts, color: LOGIC, width: 2, dashed: true }]}
                  hLines={hLines}
                  markers={markers}
                  xTicks={Array.from({ length: n }, (_, i) => i + 1)}
                  xLabel={L('比较步（第 k 次，MSB → LSB）', 'Comparison step k (MSB → LSB)', '比較ステップ k（MSB → LSB）', '비교 단계 k (MSB → LSB)')}
                  yLabel="V (V)"
                  clip={false}
                  footer={
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[11px] text-ink/60">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-0.5 w-4 rounded-full" style={{ background: TEAL }} />
                        Vin {L('输入（目标）', 'input (target)', '入力（目標）', '입력(목표)')}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full" style={{ background: LOGIC }} />
                        VDAC {L('保留 1', 'kept 1', '1 を採用', '1 유지')}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full" style={{ background: '#9bb1c2' }} />
                        VDAC {L('清零 0', 'cleared 0', '0 にクリア', '0 초기화')}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full ring-2 ring-signal/30" style={{ background: SIG }} />
                        {L('当前试探 / 最终 Vq', 'current trial / final Vq', '現在の試行 / 最終 Vq', '현재 시도 / 최종 Vq')}
                      </span>
                    </div>
                  }
                />
              </div>
            </div>
          </div>

          {/* SAR explainer + formulas */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
              <div className="eyebrow mb-3">
                {L('逐次逼近 = 二分查找（天平称重）', 'Successive approximation = binary search (balance weighing)', '逐次比較 = 二分探索（天秤量り）', '축차 비교 = 이진 탐색 (천칭 무게달기)')}
              </div>
              <ol className="space-y-3">
                {[
                  {
                    title: L('全部清零，从最高位开始', 'Clear all bits, start at the MSB', '全ビットを 0 にし、最上位から開始', '모든 비트를 0으로, 최상위부터 시작'),
                    text: L(
                      'SAR 寄存器先输出 000…0。把最高位试探置 1，相当于在天平上放上最重的砝码（VREF/2）。',
                      'The SAR register starts at 000…0. Setting the MSB as a trial is like placing the heaviest weight (VREF/2) on the balance.',
                      'SAR レジスタは 000…0 から開始。最上位を試しに 1 にすることは、最も重い分銅（VREF/2）を天秤に載せることに相当する。',
                      'SAR 레지스터는 000…0에서 시작합니다. 최상위 비트를 시험적으로 1로 두는 것은 천칭에 가장 무거운 분동(VREF/2)을 올리는 것과 같습니다.',
                    ),
                  },
                  {
                    title: L('内部 DAC 把试探码变成电压', 'The internal DAC turns the trial code into a voltage', '内部 DAC が試行コードを電圧に変換', '내부 DAC가 시도 코드를 전압으로 변환'),
                    text: L(
                      'DAC 输出 VDAC = VREF × D_trial / 2ⁿ，它总是“当前已确定位 + 这一位”对应的电压。',
                      'The DAC outputs VDAC = VREF × D_trial / 2ⁿ — the voltage of the bits already decided plus this trial bit.',
                      'DAC は VDAC = VREF × D_trial / 2ⁿ を出力する。これは「確定済みのビット + 今回の試行ビット」に対応する電圧。',
                      'DAC는 VDAC = VREF × D_trial / 2ⁿ을 출력합니다. 이는 "이미 확정된 비트 + 이번 시도 비트"에 해당하는 전압입니다.',
                    ),
                  },
                  {
                    title: L('比较器决定这一位的去留', 'The comparator decides keep or clear', 'コンパレータがビットの採否を決める', '비교기가 비트 유지 여부 결정'),
                    text: L(
                      'VDAC ≤ Vin → 砝码不够重（或刚好），保留 1；VDAC > Vin → 超重，清回 0。',
                      'VDAC ≤ Vin → the weight does not exceed the object, keep 1; VDAC > Vin → too heavy, clear back to 0.',
                      'VDAC ≤ Vin → 分銅が重すぎないので 1 を採用。VDAC > Vin → 重すぎるので 0 に戻す。',
                      'VDAC ≤ Vin → 분동이 무겁지 않으므로 1 유지. VDAC > Vin → 너무 무거우므로 0으로 되돌립니다.',
                    ),
                  },
                  {
                    title: L('权重减半，重复 n 次', 'Halve the weight, repeat n times', '重みを半分にして n 回繰り返す', '가중치를 절반으로 줄여 n회 반복'),
                    text: L(
                      '下一位的权重是上一位的一半。n 次比较后，寄存器里的 n 位码就是不超过 Vin 的最大码，只用了 n 步而不是 2ⁿ 步。',
                      'Each next weight is half the previous one. After n comparisons the register holds the largest code not exceeding Vin — in n steps instead of 2ⁿ.',
                      '次の重みは前の半分。n 回の比較後、レジスタには Vin を超えない最大のコードが入る。2ⁿ 歩ではなく n 歩で済む。',
                      '다음 가중치는 이전의 절반입니다. n회 비교 후 레지스터에는 Vin을 넘지 않는 최대 코드가 들어 있습니다. 2ⁿ단계가 아닌 n단계면 충분합니다.',
                    ),
                  },
                ].map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[10px] font-bold text-paper-50">
                      {i + 1}
                    </span>
                    <div>
                      <div className="text-[13px] font-semibold text-ink">{s.title}</div>
                      <div className="mt-0.5 text-[12px] leading-relaxed text-ink/65">{s.text}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
                <div className="eyebrow mb-3">{L('关键公式', 'Key formulas', '主要公式', '핵심 공식')}</div>
                <div className="space-y-2">
                  {[
                    ['LSB', 'VREF / 2ⁿ'],
                    ['VDAC', 'VREF × D_trial / 2ⁿ'],
                    ['bit', '1 if Vin ≥ VDAC, else 0'],
                    ['Vq', 'D_out × VREF / 2ⁿ'],
                    ['error', 'Vq − Vin ∈ (−1 LSB, 0]  (unsaturated)'],
                    ['t_conv', 'n × t_CLK'],
                  ].map(([name, expr]) => (
                    <div
                      key={name}
                      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-ink/[0.07] bg-paper-50 px-3 py-2"
                    >
                      <span className="shrink-0 text-[11px] font-semibold text-ink/50">{name}</span>
                      <code className="text-right font-mono text-[12px] font-semibold text-ink">{expr}</code>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
                <div className="eyebrow mb-2">
                  {L('为什么只要 n 次比较？', 'Why only n comparisons?', 'なぜ n 回の比較で済む？', '왜 n회 비교만 필요할까요?')}
                </div>
                <p className="text-[13px] leading-relaxed text-ink/75">
                  {L(
                    'n 位 ADC 有 2ⁿ 个可能码。SAR 每次比较把候选范围缩小一半：第 1 次决定最高位（范围减半），第 2 次决定次高位……n 次之后只剩唯一一个码，正好是二分查找。所以 n 位分辨率只需要 n 个时钟周期的比较（外加采样/保持与 DAC 建立时间）；分辨率每增加 1 位只多 1 次比较。',
                    'An n-bit ADC has 2ⁿ possible codes. Every SAR comparison halves the candidate range: the first decides the MSB (halving the range), the second decides the next bit, and after n comparisons only one code remains — exactly binary search. So n-bit resolution needs just n comparison clock cycles (plus sample/hold and DAC settling); each extra bit costs one more comparison.',
                    'n ビット ADC には 2ⁿ 通りのコードがある。SAR は 1 回の比較ごとに候補範囲を半分に絞る。1 回目で最上位、2 回目で次のビットが決まり、n 回後にはただ 1 つのコードが残る——まさに二分探索。よって n ビット分解能は n 比較クロック（+ サンプルホールドと DAC 整定時間）で済み、1 ビット増えても比較は 1 回増えるだけ。',
                    'n비트 ADC에는 2ⁿ개의 코드가 있습니다. SAR은 비교할 때마다 후보 범위를 절반으로 줄입니다. 첫 비교가 최상위 비트를 정하고(범위 절반), 두 번째가 다음 비트를 정하며, n회 후에는 코드 하나만 남습니다 — 바로 이진 탐색입니다. 따라서 n비트 분해능은 n번의 비교 클럭(샘플/홀드와 DAC 정착 시간 제외)만 필요하고, 비트가 1개 늘 때 비교는 1회만 늘어납니다.',
                  )}
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ============================ COMPARE TAB ============================ */}
      {tab === 'compare' && (
        <>
          <div className="mt-5">
            <p className="max-w-3xl text-[13px] leading-relaxed text-ink/70">
              {L(
                '没有万能的 ADC：速度、分辨率、精度、功耗和成本之间总要取舍。下面三种架构分别代表了“用硬件换速度”“用时间换硬件”“用时间换精度”三条路线。',
                'No ADC does everything: speed, resolution, accuracy, power and cost always trade off. These three architectures represent “hardware for speed”, “time for hardware” and “time for accuracy”.',
                '万能な ADC は存在しない。速度・分解能・精度・消費電力・コストは常にトレードオフの関係にある。以下の 3 方式は「ハードウェアで速度を買う」「時間でハードウェアを節約する」「時間で精度を買う」という 3 つの路線を表す。',
                '만능 ADC는 없습니다. 속도, 분해능, 정확도, 전력, 비용은 항상 상충합니다. 아래 세 구조는 "하드웨어로 속도를 얻기", "시간으로 하드웨어를 절약하기", "시간으로 정확도를 얻기"라는 세 가지 노선을 보여 줍니다.',
              )}
            </p>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {cards.map((c) => (
              <div key={c.key} className="lab-panel flex flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[15px] font-bold text-ink">{c.title}</div>
                  </div>
                  <span className={cn('shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold', c.tagCls)}>{c.tag}</span>
                </div>
                <div className="mt-3 overflow-hidden rounded-xl border border-ink/[0.07] bg-white/60 p-2">{c.icon}</div>
                <ul className="mt-3 space-y-2 text-[12px] leading-relaxed text-ink/72">
                  {c.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span
                        className={cn(
                          'mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full',
                          c.key === 'flash' ? 'bg-signal' : c.key === 'sar' ? 'bg-logic' : 'bg-[#0b7d79]',
                        )}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* dynamic hardware cost */}
          <div className="lab-panel mt-4 p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="eyebrow">
                  {L('硬件规模：位数 n 增加时', 'Hardware cost as resolution n grows', 'ハードウェア規模：ビット数 n を増やすと', '하드웨어 규모: 비트 수 n이 커질 때')}
                </div>
                <div className="mt-1 text-sm text-ink/65">
                  {L(
                    'Flash 的比较器数量按 2ⁿ 指数爆炸；SAR 只需要 1 个比较器和 n 次比较。',
                    'Flash comparator count explodes as 2ⁿ; SAR needs just one comparator and n comparison steps.',
                    'フラッシュ形の比較器数は 2ⁿ で爆発的に増えるが、SAR は比較器 1 個と n 回の比較だけで済む。',
                    '플래시 비교기 수는 2ⁿ로 폭발하지만, SAR은 비교기 1개와 n회 비교만 필요합니다.',
                  )}
                </div>
              </div>
              <div className="w-full max-w-xs">
                <Slider
                  label={L('对比用分辨率 n', 'Resolution n (for comparison)', '比較用の分解能 n', '비교용 분해능 n')}
                  value={cmpN}
                  min={3}
                  max={12}
                  step={1}
                  unit="bit"
                  color="logic"
                  digits={0}
                  onChange={setCmpN}
                />
              </div>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold text-signal-dark">Flash · 2^{cmpN} − 1 = {flashCount.toLocaleString()}</span>
                  <span className="text-ink/50">{L('比较器', 'comparators', '個の比較器', '개 비교기')}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-ink/[0.06]">
                  <div className="h-full w-full rounded-full bg-signal transition-[width] duration-300" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold text-logic-dark">SAR · 1 {L('个比较器', 'comparator', '個の比較器', '개 비교기')} + {cmpN} {L('次比较', 'comparisons', '回の比較', '회 비교')}</span>
                  <span className="text-ink/50">≈ {sarBarW.toFixed(2)}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-ink/[0.06]">
                  <div
                    className="h-full rounded-full bg-logic transition-[width] duration-300"
                    style={{ width: `${sarBarW}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold text-[#075b58]">Dual-slope · 1 {L('个比较器', 'comparator', '個の比較器', '개 비교기')} + {L('积分器（2 个阶段）', 'integrator (2 phases)', '積分器（2 段階）', '적분기(2단계)')}</span>
                  <span className="text-ink/50">{L('时间换精度', 'time for accuracy', '時間で精度', '시간으로 정확도')}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-ink/[0.06]">
                  <div className="h-full rounded-full bg-[#0b7d79] transition-[width] duration-300" style={{ width: `${Math.max(1.5, (1 / flashCount) * 100)}%` }} />
                </div>
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-ink/50">
              {L(
                `条长按比较器数量归一化。n = ${cmpN} 时，Flash 需要 ${flashCount.toLocaleString()} 个比较器（以及 ${(2 ** cmpN).toLocaleString()} 个分压电阻）；SAR 始终 1 个比较器，只是比较次数增加到 ${cmpN} 次；双积分型也只要 1 个比较器，但每次转换要经历 T1 积分 + T2 反积分两个阶段。`,
                `Bar lengths are normalized to the comparator count. At n = ${cmpN}, Flash needs ${flashCount.toLocaleString()} comparators (and ${(2 ** cmpN).toLocaleString()} divider resistors); SAR always uses one comparator and simply takes ${cmpN} comparison steps; dual-slope also uses one comparator but spends two phases (T1 integrate + T2 de-integrate) per conversion.`,
                `バーの長さは比較器数で正規化。n = ${cmpN} のとき、フラッシュ形は ${flashCount.toLocaleString()} 個の比較器（と ${(2 ** cmpN).toLocaleString()} 本の分圧抵抗）が必要。SAR は常に比較器 1 個で、比較回数が ${cmpN} 回に増えるだけ。二重積分型も比較器は 1 個だが、1 回の変換に T1 積分 + T2 逆積分の 2 段階を要する。`,
                `막대 길이는 비교기 수로 정규화했습니다. n = ${cmpN}일 때 플래시는 비교기 ${flashCount.toLocaleString()}개(및 분압 저항 ${(2 ** cmpN).toLocaleString()}개)가 필요하고, SAR은 항상 비교기 1개로 비교 횟수만 ${cmpN}회로 늘어나며, 이중 적분형도 비교기는 1개지만 변환마다 T1 적분 + T2 역적분 두 단계를 거칩니다.`,
              )}
            </p>
          </div>

          {/* comparison table */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-ink/10 bg-white/70">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-[12px]">
                <thead>
                  <tr className="border-b border-ink/10 bg-ink/[0.035]">
                    <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-ink/45">
                      {L('对比项', 'Aspect', '比較項目', '비교 항목')}
                    </th>
                    <th className="px-4 py-3">
                      <span className="font-mono text-xs font-bold text-signal-dark">Flash</span>
                      <span className="ml-2 text-[10px] font-semibold text-ink/45">{L('并行比较型', 'parallel', '並列比較形', '병렬 비교형')}</span>
                    </th>
                    <th className="px-4 py-3">
                      <span className="font-mono text-xs font-bold text-logic-dark">SAR</span>
                      <span className="ml-2 text-[10px] font-semibold text-ink/45">{L('逐次逼近型', 'successive approximation', '逐次比較形', '축차 비교형')}</span>
                    </th>
                    <th className="px-4 py-3">
                      <span className="font-mono text-xs font-bold text-[#075b58]">Dual-slope</span>
                      <span className="ml-2 text-[10px] font-semibold text-ink/45">{L('双积分型', 'integrating', '二重積分形', '이중 적분형')}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((r, i) => (
                    <tr key={r.label} className={cn('border-b border-ink/[0.06] last:border-0', i % 2 === 1 && 'bg-paper-50/60')}>
                      <td className="whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold text-ink/55">{r.label}</td>
                      <td className="px-4 py-2.5 text-ink/75">{r.flash}</td>
                      <td className="px-4 py-2.5 text-ink/75">{r.sar}</td>
                      <td className="px-4 py-2.5 text-ink/75">{r.dual}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-ink/10 bg-white/70 p-4">
            <div className="eyebrow mb-2">
              {L('一句话记住', 'Remember in one line', 'ひとことで覚える', '한 줄 요약')}
            </div>
            <div className="grid gap-2.5 text-[12px] leading-relaxed text-ink/75 sm:grid-cols-3">
              <div className="rounded-xl border border-signal/15 bg-signal-soft/50 p-3">
                <b className="text-signal-dark">Flash</b> — {L('用 2ⁿ−1 个比较器同时比较，换來最快速度，但位数一高硬件就爆炸。', '2ⁿ−1 comparators compare all at once for the ultimate speed, but hardware explodes as bits grow.', '2ⁿ−1 個の比較器で一斉に比較し最速を得るが、ビット数が増えるとハードウェアが爆発する。', '2ⁿ−1개 비교기가 동시에 비교해 최고 속도를 얻지만 비트가 늘면 하드웨어가 폭발합니다.')}
              </div>
              <div className="rounded-xl border border-logic/15 bg-logic-soft/50 p-3">
                <b className="text-logic-dark">SAR</b> — {L('1 个比较器做 n 次二分查找，硬件省、速度中上，是应用最广的“万能选手”。', 'One comparator runs an n-step binary search: lean hardware, solid speed — the most widely used all-rounder.', '比較器 1 個で n 回の二分探索。省ハードウェアで中高速、最も広く使われる万能型。', '비교기 1개로 n회 이진 탐색. 하드웨어가 절약되고 속도도 준수해 가장 널리 쓰이는 만능형입니다.')}
              </div>
              <div className="rounded-xl border border-[#0b7d79]/15 bg-[#f2faf9] p-3">
                <b className="text-[#075b58]">Dual-slope</b> — {L('先积分、再反积分，用几十毫秒换高精度与强抗工频干扰，万用表最爱。', 'Integrate, then de-integrate: tens of milliseconds buy high accuracy and mains-noise rejection — the multimeter favourite.', 'まず積分、次に逆積分。数十 ms と引き換えに高精度と電源妨害への強さを得る、テスターの定番。', '먼저 적분하고 역적분합니다. 수십 ms를 대가로 고정밀과 전원 노이즈 억제를 얻어 멀티미터가 즐겨 씁니다.')}
              </div>
            </div>
          </div>
        </>
      )}
    </LabFrame>
  );
}

export default AdcLab;
