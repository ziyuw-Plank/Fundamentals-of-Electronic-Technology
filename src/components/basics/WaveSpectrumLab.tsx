import { useMemo, useState } from 'react';
import { Activity, Waves } from 'lucide-react';
import { useL } from '../../i18n/LanguageContext';
import { cn, fmt } from '../../lib/utils';
import { Plot } from '../lab/Plot';
import { Readout, Segmented, Slider } from '../lab/ui';
import { ExamTip, PanelLabel, ToolHeading } from './labKit';

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";
const SAMPLE_COUNT = 480;

interface Harmonic {
  n: number;
  /** Single-sided harmonic amplitude (2A / nπ)·|sin(nπD)|. */
  mag: number;
  /** Cosine coefficient a_n = (2A / nπ)·sin(nπD)·cos(nπD). */
  an: number;
  /** Sine coefficient b_n = (2A / nπ)·sin²(nπD). */
  bn: number;
}

function niceScale(maxVal: number): { max: number; ticks: number[] } {
  const target = Math.max(maxVal * 1.18, 0.1);
  const rough = target / 4;
  const mag = Math.pow(10, Math.floor(Math.log10(rough)));
  const norm = rough / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  const max = Math.ceil(target / step - 1e-9) * step;
  const ticks: number[] = [];
  const count = Math.round(max / step);
  for (let i = 0; i <= count; i++) ticks.push(Number((i * step).toFixed(10)));
  return { max, ticks };
}

function SpectrumChart({
  dc,
  harmonics,
  activeTerms,
}: {
  dc: number;
  harmonics: Harmonic[];
  activeTerms: number;
}) {
  const L = useL();
  const W = 500;
  const H = 244;
  const M = { l: 42, r: 12, t: 26, b: 44 };
  const plotW = W - M.l - M.r;
  const plotH = H - M.t - M.b;

  const bars = [
    { key: 'dc', label: 'DC', value: dc, kind: 'dc' as const, active: true },
    ...harmonics.map((h) => ({
      key: `h${h.n}`,
      label: String(h.n),
      value: h.mag,
      kind: 'h' as const,
      active: h.n <= activeTerms,
    })),
  ];

  const maxVal = Math.max(...bars.map((b) => b.value), 0.001);
  const { max, ticks } = niceScale(maxVal);
  const slot = plotW / bars.length;
  const barW = Math.min(20, slot * 0.56);
  const sy = (v: number) => M.t + plotH - (v / max) * plotH;
  const baseY = sy(0);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label={L(
        '方波各次谐波幅度柱状图，包含直流分量与 1 到 12 次谐波',
        'Bar chart of square-wave harmonic amplitudes, including the DC component and harmonics 1 through 12',
        '直流成分と 1〜12 次高調波の振幅を示す棒グラフ',
        '직류 성분과 1~12차 고조파 크기를 나타내는 막대그래프',
      )}
    >
      {/* grid + y ticks */}
      {ticks.map((t) => (
        <g key={t}>
          <line
            x1={M.l}
            x2={W - M.r}
            y1={sy(t)}
            y2={sy(t)}
            stroke={t === 0 ? 'rgba(12,26,38,0.28)' : 'rgba(12,26,38,0.08)'}
            strokeDasharray={t === 0 ? undefined : '2 4'}
          />
          <text
            x={M.l - 7}
            y={sy(t) + 3}
            textAnchor="end"
            fontSize={9.5}
            fill="rgba(12,26,38,0.5)"
            fontFamily={MONO}
          >
            {fmt(t, 2)}
          </text>
        </g>
      ))}

      <text x={M.l} y={12} fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.5)">
        {L('幅度 (V)', 'Magnitude (V)', '振幅 (V)', '크기 (V)')}
      </text>

      {/* bars */}
      {bars.map((b, i) => {
        const cx = M.l + slot * (i + 0.5);
        const x = cx - barW / 2;
        const y = sy(b.value);
        const h = Math.max(baseY - y, 0);
        const color = b.kind === 'dc' ? '#0b7d79' : b.active ? '#ee5b2b' : '#f2b49d';
        const emphasize = b.kind === 'dc' || b.label === '1';
        return (
          <g key={b.key} className="transition-opacity hover:opacity-80">
            <title>
              {b.kind === 'dc'
                ? `DC = A·D = ${fmt(b.value, 3)} V`
                : `n = ${b.label}: c${b.label} = ${fmt(b.value, 3)} V`}
            </title>
            {h > 0.6 ? (
              <rect x={x} y={y} width={barW} height={h} rx={2.5} fill={color} />
            ) : (
              <rect x={x} y={baseY - 1.5} width={barW} height={1.5} rx={0.75} fill="rgba(12,26,38,0.2)" />
            )}
            <text
              x={cx}
              y={b.value > 0 ? y - 5 : baseY - 6}
              textAnchor="middle"
              fontSize={8.5}
              fontFamily={MONO}
              fontWeight={emphasize ? 700 : 500}
              fill={b.value > 0 ? 'rgba(12,26,38,0.62)' : 'rgba(12,26,38,0.3)'}
            >
              {b.value > 0 ? fmt(b.value, 2) : '0'}
            </text>
            <text
              x={cx}
              y={H - 24}
              textAnchor="middle"
              fontSize={b.kind === 'dc' ? 9.5 : 10}
              fontFamily={MONO}
              fontWeight={emphasize ? 700 : 600}
              fill={b.kind === 'dc' ? '#075b58' : b.active ? 'rgba(12,26,38,0.72)' : 'rgba(12,26,38,0.35)'}
            >
              {b.label}
            </text>
          </g>
        );
      })}

      <text x={W - M.r} y={H - 7} textAnchor="end" fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.5)">
        {L('谐波次数 n（DC 为直流分量）', 'Harmonic order n (DC = average)', '高調波次数 n（DC は直流成分）', '고조파 차수 n (DC는 직류 성분)')}
      </text>
    </svg>
  );
}

export default function WaveSpectrumLab() {
  const L = useL();
  const [amp, setAmp] = useState(5);
  const [freq, setFreq] = useState(1000);
  const [dutyPct, setDutyPct] = useState(50);
  const [terms, setTerms] = useState(8);

  const duty = dutyPct / 100;
  const T = 1000 / freq; // period in ms
  const dc = amp * duty;

  const harmonics = useMemo<Harmonic[]>(() => {
    const out: Harmonic[] = [];
    for (let n = 1; n <= 12; n++) {
      const s = Math.sin(Math.PI * n * duty);
      const c = Math.cos(Math.PI * n * duty);
      const k = (2 * amp) / (n * Math.PI);
      const vanishing = Math.abs(s) < 1e-10;
      out.push({
        n,
        mag: vanishing ? 0 : Math.abs(k * s),
        an: vanishing ? 0 : k * s * c,
        bn: vanishing ? 0 : k * s * s,
      });
    }
    return out;
  }, [amp, duty]);

  const fundamental = harmonics[0];
  const second = harmonics[1];
  const zeroHarmonics = harmonics.filter((h) => h.mag === 0).map((h) => h.n);
  const isHalf = dutyPct === 50;

  const idealPoints = useMemo<[number, number][]>(() => {
    const pts: [number, number][] = [[0, 0]];
    for (let k = 0; k < 2; k++) {
      const t0 = k * T;
      const t1 = (k + duty) * T;
      const t2 = (k + 1) * T;
      pts.push([t0, amp], [t1, amp], [t1, 0], [t2, 0]);
      if (k === 0) pts.push([t2, amp]);
    }
    return pts;
  }, [T, duty, amp]);

  const reconstructed = useMemo<[number, number][]>(() => {
    const active = harmonics.filter((h) => h.n <= terms);
    const pts: [number, number][] = [];
    for (let i = 0; i <= SAMPLE_COUNT; i++) {
      const t = (2 * T * i) / SAMPLE_COUNT;
      const theta = (2 * Math.PI * t) / T;
      let y = dc;
      for (const h of active) {
        y += h.an * Math.cos(h.n * theta) + h.bn * Math.sin(h.n * theta);
      }
      pts.push([t, y]);
    }
    return pts;
  }, [T, dc, harmonics, terms]);

  const togglePreset = (p: number) => setDutyPct(p);
  const tickValues = [0, 0.5 * T, T, 1.5 * T, 2 * T];

  return (
    <div className="space-y-5">
      <ToolHeading
        index="04"
        icon={<Waves className="h-6 w-6" aria-hidden="true" />}
        title={L('方波与频谱', 'Square Waves & Spectrum', '方形波とスペクトル', '구형파와 스펙트럼')}
        desc={L(
          '拖动幅度、频率与占空比：左边看两个周期的理想方波和“前 N 次谐波合成”的逼近效果，右边看直流 A·D 与 1–12 次谐波幅度怎样随占空比变化。',
          'Drag amplitude, frequency, and duty cycle: on the left, compare two periods of an ideal square wave with its first N harmonics; on the right, watch DC = A·D and the 1st–12th harmonic magnitudes respond to duty cycle.',
          '振幅・周波数・デューティ比を動かすと、左に 2 周期の理想方形波と「最初の N 次高調波による合成」が並び、右に直流 A·D と 1〜12 次高調波の振幅がデューティ比に応じて表示されます。',
          '진폭, 주파수, 듀티비를 움직여 보세요. 왼쪽에는 두 주기의 이상적 구형파와 “처음 N개 고조파 합성”을, 오른쪽에는 직류 A·D와 1–12차 고조파 크기가 듀티비에 따라 어떻게 변하는지 보여 줍니다.',
        )}
      />

      {/* Sliders */}
      <section className="rounded-2xl border border-ink/10 bg-paper-50 p-4 shadow-card sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <PanelLabel>{L('波形参数', 'Waveform controls', '波形パラメータ', '파형 매개변수')}</PanelLabel>
          <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-ink/55">
            {L('单极性方波 0 ↔ A', 'Unipolar square wave 0 ↔ A', '単極性方形波 0 ↔ A', '단극성 구형파 0 ↔ A')}
          </span>
        </div>
        <div className="mt-4 grid gap-x-7 gap-y-5 md:grid-cols-3">
          <Slider
            label={L('幅度 A', 'Amplitude A', '振幅 A', '진폭 A')}
            value={amp}
            min={1}
            max={10}
            step={0.5}
            unit="V"
            digits={1}
            color="signal"
            onChange={setAmp}
          />
          <Slider
            label={L('基频 f₀', 'Fundamental f₀', '基本周波数 f₀', '기본 주파수 f₀')}
            value={freq}
            min={200}
            max={2000}
            step={50}
            unit="Hz"
            digits={0}
            color="teal"
            onChange={setFreq}
          />
          <div>
            <Slider
              label={L('占空比 D', 'Duty cycle D', 'デューティ比 D', '듀티비 D')}
              value={dutyPct}
              min={5}
              max={95}
              step={1}
              unit="%"
              digits={0}
              color="logic"
              onChange={setDutyPct}
            />
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {[25, 50, 75].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => togglePreset(p)}
                  aria-pressed={dutyPct === p}
                  className={cn(
                    'rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold transition-all',
                    dutyPct === p
                      ? 'border-ink bg-ink text-paper-50 shadow-sm'
                      : 'border-ink/15 bg-white/70 text-ink/60 hover:border-ink/35 hover:text-ink',
                  )}
                >
                  D = {p}%
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Time domain + spectrum */}
      <div className="grid gap-4 lg:grid-cols-12">
        <section className="flex flex-col rounded-2xl border border-ink/10 bg-[#fbfaf6] p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <div>
              <PanelLabel>{L('时域波形 · 2 个周期', 'Time domain · 2 periods', '時間領域・2 周期', '시간 영역 · 2주기')}</PanelLabel>
              <div className="mt-1 font-mono text-[11px] text-ink/45">
                T = {fmt(T, 3)} ms · D·T = {fmt(duty * T, 3)} ms
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/45">
                {L('合成项数', 'Terms', '合成項数', '합성 항 수')}
              </span>
              <Segmented<number>
                size="sm"
                value={terms}
                onChange={setTerms}
                options={[1, 3, 8, 12].map((n) => ({ value: n, label: `N=${n}` }))}
              />
            </div>
          </div>

          <div className="mt-2">
            <Plot
              width={560}
              height={282}
              xDomain={[0, 2 * T]}
              yDomain={[-0.2 * amp, 1.22 * amp]}
              xTicks={tickValues}
              yTicks={[0, amp / 2, amp]}
              series={[
                { points: idealPoints, color: 'rgba(12,26,38,0.55)', width: 2, dashed: true },
                { points: reconstructed, color: '#ee5b2b', width: 2.6 },
              ]}
              hLines={[{ value: dc, color: '#0b7d79', label: 'A·D', dashed: true }]}
              vLines={[
                { value: duty * T, color: '#3d5bd9', label: 'D·T' },
                { value: T, color: '#0b7d79', label: 'T' },
              ]}
              xLabel={L('时间 t (ms)', 'Time t (ms)', '時間 t (ms)', '시간 t (ms)')}
              yLabel={L('电压 (V)', 'Voltage (V)', '電圧 (V)', '전압 (V)')}
            />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-ink/55">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0 w-5 border-t-2 border-dashed border-ink/55" aria-hidden="true" />
              {L('理想方波', 'Ideal square wave', '理想方形波', '이상적 구형파')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-5 rounded bg-signal" aria-hidden="true" />
              {L(`前 ${terms} 次谐波合成`, `First ${terms} harmonics`, `最初の ${terms} 次高調波合成`, `처음 ${terms}개 고조파 합성`)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0 w-5 border-t-2 border-dashed border-current" aria-hidden="true" />
              {L('直流分量 A·D', 'DC level A·D', '直流成分 A·D', '직류 성분 A·D')}
            </span>
          </div>

          <p className="mt-3 border-t border-ink/10 pt-3 text-[11.5px] leading-relaxed text-ink/50">
            {L(
              '理想方波在跳变沿瞬间切换；合成曲线只取有限项，在跳变处出现尖峰过冲与振铃（吉布斯现象）。把 N 从 1 调到 12，观察边沿怎样变陡、过冲却不会消失。',
              'The ideal wave switches instantly at each edge. A partial sum with finitely many terms overshoots and rings near the jumps (Gibbs phenomenon). Step N from 1 to 12: the edges sharpen, yet the overshoot never fully disappears.',
              '理想方形波はエッジで瞬時に切り替わります。有限項の合成曲線は跳びでオーバーシュートとリンギングを示します（ギブス現象）。N を 1 から 12 へ動かすと、エッジは急峻になりますがオーバーシュートは消えません。',
              '이상적 구형파는 변환점에서 즉시 바뀝니다. 유한 항 합성 곡선은 도약 부근에서 오버슈트와 링잉을 보입니다(깁스 현상). N을 1에서 12로 올리면 변환점은 더 날카로워지지만 오버슈트는 완전히 사라지지 않습니다.',
            )}
          </p>
        </section>

        <section className="flex flex-col rounded-2xl border border-ink/10 bg-[#fbfaf6] p-4 sm:p-5 lg:col-span-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <PanelLabel>{L('频谱 · 直流与 1–12 次谐波', 'Spectrum · DC and harmonics 1–12', 'スペクトル・直流と 1〜12 次高調波', '스펙트럼 · 직류와 1–12차 고조파')}</PanelLabel>
              <div className="mt-1 font-mono text-[11px] text-ink/45">
                c<sub>n</sub> = (2A / nπ)·|sin(nπD)|
              </div>
            </div>
            <Activity className="mt-0.5 h-4 w-4 shrink-0 text-current" aria-hidden="true" />
          </div>

          <div className="mt-3">
            <SpectrumChart dc={dc} harmonics={harmonics} activeTerms={terms} />
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-current" aria-hidden="true" />
              {L('直流 DC = A·D', 'DC = A·D', '直流 DC = A·D', '직류 DC = A·D')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-signal" aria-hidden="true" />
              {L(`参与合成 (n ≤ ${terms})`, `In the sum (n ≤ ${terms})`, `合成に使用 (n ≤ ${terms})`, `합성에 포함 (n ≤ ${terms})`)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#f2b49d]" aria-hidden="true" />
              {L(`仅显示 (n > ${terms})`, `Shown only (n > ${terms})`, `表示のみ (n > ${terms})`, `표시만 (n > ${terms})`)}
            </span>
          </div>

          <p className="mt-3 border-t border-ink/10 pt-3 text-[11.5px] leading-relaxed text-ink/50">
            {L(
              '方波不是正弦波：它由直流和无穷多条谐波叠加而成。占空比决定各次谐波的强弱，也决定哪些谐波恰好为零。',
              'A square wave is not a single sine: it is DC plus infinitely many harmonics. Duty cycle sets how strong each harmonic is, and which ones vanish exactly.',
              '方形波は単一の正弦波ではなく、直流と無数の高調波の重ね合わせです。デューティ比が各高調波の強さと、どの次数がちょうど 0 になるかを決めます。',
              '구형파는 하나의 사인이 아니라 직류와 무한히 많은 고조파의 합입니다. 듀티비가 각 고조파의 세기와 어떤 고조파가 정확히 0이 되는지를 결정합니다.',
            )}
          </p>
        </section>
      </div>

      {/* Readouts */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Readout
          label={L('直流分量 DC', 'DC component', '直流成分 DC', '직류 성분 DC')}
          value={fmt(dc, 2)}
          unit="V"
          tone="teal"
          hint={`A·D = ${fmt(amp, 1)} × ${fmt(duty, 2)}`}
        />
        <Readout
          label={L('基波幅度 c₁', 'Fundamental c₁', '基本波振幅 c₁', '기본파 크기 c₁')}
          value={fmt(fundamental.mag, 3)}
          unit="V"
          tone="signal"
          hint={isHalf ? '2A/π ≈ 0.637A' : 'n = 1'}
        />
        <Readout
          label={L('二次谐波 c₂', 'Second harmonic c₂', '第 2 高調波 c₂', '2차 고조파 c₂')}
          value={fmt(second.mag, 3)}
          unit="V"
          tone="logic"
          hint={
            second.mag === 0
              ? L('n·D = 1，恰好为 0', 'n·D = 1, exactly zero', 'n·D = 1 でちょうど 0', 'n·D = 1이라 정확히 0')
              : L('偶次项，一般不为 0', 'Even order, generally nonzero', '偶数次なので通常は非ゼロ', '짝수 차수라 보통 0이 아님')
          }
        />
        <Readout
          label={L('周期 T', 'Period T', '周期 T', '주기 T')}
          value={fmt(T, 3)}
          unit="ms"
          tone="ink"
          hint={`f₀ = ${fmt(freq, 0)} Hz`}
        />
      </div>

      {/* Dynamic insight */}
      {isHalf ? (
        <section className="relative overflow-hidden rounded-2xl border border-current/25 bg-gradient-to-br from-current-soft/80 via-paper-50 to-paper-50 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-current/25 bg-white/70 text-current-dark">
              <Waves className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-bold text-current-dark sm:text-lg">
                  {L('50% 占空比：偶次谐波全部消失，只剩奇次谐波', 'At 50% duty: every even harmonic vanishes, leaving only odd harmonics', 'デューティ比 50%：偶数次高調波がすべて消え、奇数次だけが残る', '듀티비 50%: 모든 짝수 고조파가 사라지고 홀수만 남습니다')}
                </h3>
                <span className="rounded-full border border-current/25 bg-white/70 px-2.5 py-0.5 font-mono text-[10px] font-bold text-current-dark">
                  c₁ = 2A/π ≈ {fmt(fundamental.mag, 3)} V
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink/70">
                {L(
                  '当 D = 50% 时，c_n 中的 |sin(nπD)| = |sin(nπ/2)|：n 为偶数时 sin(nπ/2) = 0，所以 c₂ = c₄ = c₆ … = 0；只有 n = 1, 3, 5, 7 … 的奇次谐波非零，并按 1/n 衰减。这就是“半波对称”方波的频谱特征，也是偶次谐波抑制度的重要考点。',
                  'With D = 50%, the factor |sin(nπD)| becomes |sin(nπ/2)|: for even n, sin(nπ/2) = 0, so c₂ = c₄ = c₆ … = 0. Only odd harmonics n = 1, 3, 5, 7 … survive, falling off as 1/n. This half-wave symmetry is why a 50% square wave has no even harmonics — a favorite exam point.',
                  'D = 50% のとき |sin(nπD)| = |sin(nπ/2)| となり、n が偶数なら sin(nπ/2) = 0 です。したがって c₂ = c₄ = c₆ … = 0 で、n = 1, 3, 5, 7 … の奇数次だけが 1/n で減衰しながら残ります。これが半波対称な方形波に偶数次高調波がない理由です。',
                  'D = 50%이면 |sin(nπD)| = |sin(nπ/2)|가 되어 n이 짝수일 때 sin(nπ/2) = 0입니다. 따라서 c₂ = c₄ = c₆ … = 0이고 n = 1, 3, 5, 7 … 홀수 차수만 1/n로 줄어들며 남습니다. 반파 대칭 구형파에 짝수 고조파가 없는 이유입니다.',
                )}
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-ink/55">
                {L(
                  `此时直流为 A/2 = ${fmt(dc, 2)} V，基波为 2A/π ≈ ${fmt(fundamental.mag, 3)} V，约为幅度 A 的 63.7%。`,
                  `Here DC is A/2 = ${fmt(dc, 2)} V and the fundamental is 2A/π ≈ ${fmt(fundamental.mag, 3)} V, about 63.7% of amplitude A.`,
                  `このとき直流は A/2 = ${fmt(dc, 2)} V、基本波は 2A/π ≈ ${fmt(fundamental.mag, 3)} V で、振幅 A の約 63.7% です。`,
                  `이때 직류는 A/2 = ${fmt(dc, 2)} V이고 기본파는 2A/π ≈ ${fmt(fundamental.mag, 3)} V로 진폭 A의 약 63.7%입니다.`,
                )}
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-logic/20 bg-gradient-to-br from-logic-soft/70 via-paper-50 to-paper-50 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-logic/25 bg-white/70 text-logic-dark">
              <Waves className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-logic-dark sm:text-lg">
                  {zeroHarmonics.length > 0
                    ? L(
                        `当前 D = ${dutyPct}%：第 ${zeroHarmonics.join('、')} 次谐波恰好为 0`,
                        `At D = ${dutyPct}%: harmonic${zeroHarmonics.length > 1 ? 's' : ''} ${zeroHarmonics.join(', ')} vanish exactly`,
                        `現在 D = ${dutyPct}%：第 ${zeroHarmonics.join('・')} 次高調波がちょうど 0`,
                        `현재 D = ${dutyPct}%: ${zeroHarmonics.join(', ')}차 고조파가 정확히 0`,
                      )
                    : L(
                        `当前 D = ${dutyPct}%：1–12 次谐波都不为零`,
                        `At D = ${dutyPct}%: none of harmonics 1–12 is zero`,
                        `現在 D = ${dutyPct}%：1〜12 次高調波はどれも 0 ではない`,
                        `현재 D = ${dutyPct}%: 1–12차 고조파 중 0인 것이 없습니다`,
                      )}
                </h3>
                <button
                  type="button"
                  onClick={() => setDutyPct(50)}
                  className="rounded-full border border-ink/15 bg-white/80 px-3 py-1.5 text-[11.5px] font-semibold text-ink/70 transition-colors hover:border-ink/35 hover:text-ink"
                >
                  {L('切到 D = 50% 看偶次消失', 'Jump to D = 50% and kill the evens', 'D = 50% にして偶数次を消す', 'D = 50%로 이동해 짝수 차수 없애기')}
                </button>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink/70">
                {L(
                  '通式 c_n = (2A/(nπ))·|sin(nπD)|：只要 n·D 是整数，sin(nπD) = 0，第 n 次谐波就消失。D = 50% 时所有偶数 n 都满足 n·D 为整数，所以偶次谐波全部归零；D = 25% 时 n = 4, 8, 12 归零；D = 20% 时 n = 5, 10 归零。',
                  'General rule: c_n = (2A/(nπ))·|sin(nπD)|. Whenever n·D is an integer, sin(nπD) = 0 and harmonic n disappears. At D = 50% every even n makes n·D an integer, so all even harmonics vanish; at D = 25%, n = 4, 8, 12 vanish; at D = 20%, n = 5, 10 vanish.',
                  '一般式 c_n = (2A/(nπ))·|sin(nπD)|。n·D が整数なら sin(nπD) = 0 となり、第 n 次高調波は消えます。D = 50% ではすべての偶数 n で n·D が整数になるため偶数次が全滅。D = 25% なら n = 4, 8, 12、D = 20% なら n = 5, 10 が 0 になります。',
                  '일반식 c_n = (2A/(nπ))·|sin(nπD)|에서 n·D가 정수이면 sin(nπD) = 0이 되어 n차 고조파가 사라집니다. D = 50%에서는 모든 짝수 n이 정수 조건을 만족해 짝수 고조파가 모두 0이 되고, D = 25%에서는 n = 4, 8, 12, D = 20%에서는 n = 5, 10이 0이 됩니다.',
                )}
              </p>
            </div>
          </div>
        </section>
      )}

      <ExamTip>
        {L(
          '① 记牢两件事：直流 DC = A·D，第 n 次谐波幅度 c_n = (2A/(nπ))·|sin(nπD)|（n ≥ 1）。② D = 50% 时偶次谐波全为 0，只剩奇次谐波：c₁ = 2A/π ≈ 0.637A，c₃ = c₁/3，c₅ = c₁/5 …；千万别把 c₁ 记成 A/2。③ 某次谐波为零的条件是 n·D 为整数，而不只是“偶次”。④ 用有限项合成方波时，跳变沿会出现约 9% 的过冲（吉布斯现象），增加项数只能让边沿更陡、过冲更窄，不能彻底消除。',
          '① Memorize two facts: DC = A·D and harmonic n has magnitude c_n = (2A/(nπ))·|sin(nπD)| for n ≥ 1. ② At D = 50% all even harmonics are zero and only odd ones remain: c₁ = 2A/π ≈ 0.637A, c₃ = c₁/3, c₅ = c₁/5 …; do not mistake c₁ for A/2. ③ A harmonic vanishes when n·D is an integer, not merely when it is even. ④ A partial-sum square wave overshoots by roughly 9% at each edge (Gibbs phenomenon); adding more terms sharpens the edge and narrows the ringing but never removes it.',
          '① 覚えるのは 2 つ：直流 DC = A·D、第 n 次高調波の振幅 c_n = (2A/(nπ))·|sin(nπD)|（n ≥ 1）。② D = 50% では偶数次がすべて 0 で奇数次だけが残り、c₁ = 2A/π ≈ 0.637A、c₃ = c₁/3、c₅ = c₁/5 … となります。c₁ を A/2 と覚えないこと。③ 高調波が 0 になる条件は n·D が整数であることで、偶数次に限りません。④ 有限項で合成した方形波はエッジで約 9% のオーバーシュートを示します（ギブス現象）。項数を増やしてもエッジは急になりリングは狭くなりますが、消えはしません。',
          '① 두 가지를 외우세요: 직류 DC = A·D, n차 고조파 크기 c_n = (2A/(nπ))·|sin(nπD)| (n ≥ 1). ② D = 50%이면 짝수 고조파는 모두 0이고 홀수만 남으며 c₁ = 2A/π ≈ 0.637A, c₃ = c₁/3, c₅ = c₁/5 …입니다. c₁을 A/2로 착각하지 마세요. ③ 고조파가 0이 되는 조건은 짝수 차수가 아니라 n·D가 정수인 것입니다. ④ 유한 항으로 합성한 구형파는 변환점에서 약 9%의 오버슈트를 보입니다(깁스 현상). 항을 늘리면 변환점이 날카로워지고 링잉이 좁아질 뿐 완전히 사라지지는 않습니다.',
        )}
      </ExamTip>
    </div>
  );
}
