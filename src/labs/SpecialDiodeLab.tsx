import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { Readout, Slider, StatusPill } from '../components/lab/ui';
import { Plot } from '../components/lab/Plot';
import { useL } from '../i18n/LanguageContext';
import { MathText } from '../components/ui/MathText';

function Header({ title, sub, onReset }: { title: string; sub: string; onReset: () => void }) {
  const L = useL();
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-ink/10 px-4 py-4 sm:px-6">
      <div>
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-signal-dark">{L('交互实验', 'Interactive Bench', 'インタラクティブ実験', '인터랙티브 실험')}</div>
        <h3 className="mt-1 font-display text-xl font-bold text-ink">{title}</h3>
        <p className="mt-1 text-sm text-ink/55">{sub}</p>
      </div>
      <button type="button" onClick={onReset} className="btn-outline btn-sm">
        <RotateCcw className="h-3.5 w-3.5" /> {L('重置', 'Reset', 'リセット', '초기화')}
      </button>
    </div>
  );
}

function fmtCurrent(a: number): string {
  if (!Number.isFinite(a)) return '—';
  const abs = Math.abs(a);
  if (abs >= 1) return `${a.toFixed(2)} A`;
  if (abs >= 1e-3) return `${(a * 1e3).toFixed(2)} mA`;
  if (abs >= 1e-6) return `${(a * 1e6).toFixed(1)} µA`;
  return `${(a * 1e9).toFixed(1)} nA`;
}

/* ------------------------------ varactor ------------------------------ */
function Varactor() {
  const L = useL();
  const [cj0, setCj0] = useState(30);
  const [vr, setVr] = useState(4);
  const [m, setM] = useState(0.5);
  const [ind, setInd] = useState(1); // µH
  const vbi = 0.7;
  const cj = cj0 / Math.pow(1 + vr / vbi, m);
  const f0 = 1 / (2 * Math.PI * Math.sqrt(ind * 1e-6 * cj * 1e-12));
  const ratio = cj0 / cj;
  const curve = useMemo(() => {
    const pts: [number, number][] = [];
    for (let v = 0; v <= 20.001; v += 0.1) pts.push([v, cj0 / Math.pow(1 + v / vbi, m)]);
    return pts;
  }, [cj0, m]);
  const reset = () => { setCj0(30); setVr(4); setM(0.5); setInd(1); };
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fbfaf6]">
      <Header
        title={L('变容二极管：用反向电压调电容', 'Varactor diode: voltage-controlled capacitance', 'バラクタダイオード：逆電圧で容量を変える', '버랙터 다이오드: 역전압으로 커패시턴스 조절')}
        sub={L('反向偏压越大，耗尽层越宽，结电容越小；它把电压变化变成频率变化。', 'More reverse bias widens the depletion layer and lowers junction capacitance — turning voltage into frequency.', '逆バイアスが大きいほど空乏層が広がり接合容量が減り、電圧変化を周波数変化に変えます。', '역바이어스가 클수록 공핍층이 넓어져 접합 커패시턴스가 줄고, 전압 변화를 주파수 변화로 바꿉니다.')}
        onReset={reset}
      />
      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">{L('反向偏置下的变容二极管', 'Varactor under reverse bias', '逆バイアス下のバラクタ', '역바이어스 상태의 버랙터')}</div>
            <svg viewBox="0 0 440 190" className="h-auto w-full" aria-label="varactor circuit">
              <rect x="0" y="0" width="440" height="190" fill="#fffdf8" rx="14" />
              <path d="M70 150 V96 H160 M250 96 H350 V150 H250 M206 150 H250 M350 96 V60" fill="none" stroke="#1d3345" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M70 132 H54 M70 132 H86 M64 118 H76 M64 146 H76" stroke="#1d3345" strokeWidth="2.4" strokeLinecap="round" />
              <text x="42" y="108" fill="#ee5b2b" fontSize="14" fontWeight="700" fontFamily="monospace">+</text>
              <text x="42" y="128" fill="#1d3345" fontSize="15" fontWeight="700" fontFamily="monospace">−</text>
              <text x="100" y="116" fill="#1d3345" fontSize="11" fontFamily="monospace" fontWeight="600">V_R</text>
              <rect x="160" y="84" width="48" height="24" rx="6" fill="#fffdf8" stroke="#1d3345" strokeWidth="2.2" />
              <text x="184" y="100" fill="#1d3345" fontSize="11" textAnchor="middle" fontFamily="monospace" fontWeight="600">R</text>
              <circle cx="230" cy="96" r="26" fill="#fffdf8" stroke="#1d3345" strokeWidth="2.2" />
              <path d="M212 82 L238 96 L212 110 Z" fill="#0c1a26" />
              <path d="M238 82 V110 M246 82 V110" stroke="#1d3345" strokeWidth="2.6" strokeLinecap="round" />
              <text x="230" y="150" textAnchor="middle" fill="#0b7d79" fontSize="11" fontFamily="monospace" fontWeight="700">C_j = {cj.toFixed(1)} pF</text>
              <path d="M360 60 V96 M360 122 V150" stroke="#1d3345" strokeWidth="2.2" fill="none" />
              <text x="372" y="80" fill="#1d3345" fontSize="11" fontFamily="monospace">LC 谐振回路</text>
              <text x="372" y="140" fill="#0b7d79" fontSize="11" fontFamily="monospace" fontWeight="700">f₀ = {f0 >= 1e6 ? (f0 / 1e6).toFixed(2) + ' MHz' : (f0 / 1e3).toFixed(1) + ' kHz'}</text>
              <text x="30" y="176" fill="#6d7f8e" fontSize="10" fontFamily="sans-serif">反向偏置 → 耗尽层变宽 → 结电容变小（务必反偏，不能正偏导通）</text>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Readout label={L('结电容 C_j', 'Junction C_j', '接合容量 C_j', '접합 C_j')} value={cj.toFixed(1)} unit="pF" tone="teal" />
            <Readout label={L('容量变化比 C_j0/C_j', 'Tuning ratio', '容量比 C_j0/C_j', '용량비 C_j0/C_j')} value={ratio.toFixed(2)} unit="×" tone="signal" />
            <Readout label={L('${L} 谐振频率', 'Tank frequency f₀', '共振周波数 f₀', '공진 주파수 f₀')} value={f0 >= 1e6 ? (f0 / 1e6).toFixed(2) : (f0 / 1e3).toFixed(1)} unit={f0 >= 1e6 ? 'MHz' : 'kHz'} tone="ink" />
            <Readout label={L('反向电压 V_R', 'Reverse bias V_R', '逆電圧 V_R', '역전압 V_R')} value={vr.toFixed(1)} unit="V" tone="volt" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">C_j – V_R</div>
            <Plot
              height={250}
              xDomain={[0, 20]}
              yDomain={[0, Math.max(40, Math.ceil(cj0 / 5) * 5)]}
              xLabel="V_R (V)"
              yLabel="C_j (pF)"
              series={[{ points: curve, color: '#0b7d79', width: 2.4, fill: 'rgba(11,125,121,0.10)' }]}
              markers={[{ x: vr, y: cj, color: '#ee5b2b', label: `${cj.toFixed(1)} pF`, ring: true }]}
              vLines={[{ value: vr, color: '#ee5b2b', dashed: true }]}
            />
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Slider label={L('零偏结电容 C_j0', 'Zero-bias C_j0', '零バイアス容量 C_j0', '영바이어스 C_j0')} value={cj0} min={10} max={100} step={1} unit="pF" onChange={setCj0} color="teal" digits={0} />
              <Slider label={L('反向电压 V_R', 'Reverse voltage V_R', '逆電圧 V_R', '역전압 V_R')} value={vr} min={0} max={20} step={0.5} unit="V" onChange={setVr} color="signal" digits={1} />
              <Slider label={L('谐振电感 L', 'Tank inductance L', '共振インダクタ L', '공진 인덕터 L')} value={ind} min={0.1} max={10} step={0.1} unit="µH" onChange={setInd} color="volt" digits={1} />
              <div>
                <div className="lab-control-label mb-2"><span>{L('结类型（m）', 'Junction (m)', '接合タイプ (m)', '접합 유형 (m)')}</span></div>
                <div className="flex gap-2">
                  {[0.5, 0.33].map((v) => (
                    <button key={v} type="button" onClick={() => setM(v)} className={`rounded-full px-3 py-1.5 font-mono text-xs font-bold transition-colors ${m === v ? 'bg-ink text-paper-50' : 'border border-ink/15 bg-white text-ink/60'}`}>m = {v}</button>
                  ))}
                </div>
                <p className="mt-1.5 text-[10.5px] leading-snug text-ink/45">{L('缓变结 ≈ 1/3，突变结 ≈ 1/2', 'Graded ≈ 1/3, abrupt ≈ 1/2', 'なだらか ≈ 1/3、急変 ≈ 1/2', '점진 접합 ≈ 1/3, 급변 접합 ≈ 1/2')}</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-signal/15 bg-signal-soft/40 p-3.5 text-xs leading-relaxed text-ink/65">
            <MathText text={L('$C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$，反向偏压升高 → C_j 减小 → 与电感组成的谐振频率 $f_0=1/(2\\pi\\sqrt{LC_j})$ 升高。收音机调台、压控振荡器 VCO、锁相环都靠它。', '$C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$: raising the reverse bias lowers C_j, so the LC tank frequency $f_0=1/(2\\pi\\sqrt{LC_j})$ rises. Radio tuning, VCOs and PLLs rely on it.', '$C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$。逆バイアスを上げると C_j が下がり、LC 共振周波数 $f_0=1/(2\\pi\\sqrt{LC_j})$ が上がります。ラジオの同調、VCO、PLL で使われます。', '$C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$: 역바이어스를 높이면 C_j가 줄어 LC 공진 주파수 $f_0=1/(2\\pi\\sqrt{LC_j})$가 올라갑니다. 라디오 튜닝, VCO, PLL에 쓰입니다.')} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ schottky ------------------------------ */
function Schottky() {
  const L = useL();
  const [vf, setVf] = useState(0.35);
  const vt = 0.02585;
  const isSi = 1e-9, nSi = 1.7;
  const isSk = 1e-5, nSk = 1.1;
  const iSi = isSi * (Math.exp(vf / (nSi * vt)) - 1);
  const iSk = isSk * (Math.exp(vf / (nSk * vt)) - 1);
  const curveSi = useMemo(() => { const p: [number, number][] = []; for (let v = 0; v <= 0.8001; v += 0.005) p.push([v, Math.log10(Math.max(1e-12, isSi * (Math.exp(v / (nSi * vt)) - 1)))]); return p; }, []);
  const curveSk = useMemo(() => { const p: [number, number][] = []; for (let v = 0; v <= 0.8001; v += 0.005) p.push([v, Math.log10(Math.max(1e-12, isSk * (Math.exp(v / (nSk * vt)) - 1)))]); return p; }, []);
  const reset = () => setVf(0.35);
  const ySi = Math.log10(Math.max(1e-12, iSi));
  const ySk = Math.log10(Math.max(1e-12, iSk));
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fbfaf6]">
      <Header
        title={L('肖特基二极管：低正向压降 + 快开关', 'Schottky diode: low forward drop, fast switching', 'ショットキーダイオード：低い順方向電圧と高速スイッチング', '쇼트키 다이오드: 낮은 순방향 전압과 빠른 스위칭')}
        sub={L('金属–半导体结，多数载流子导电，没有少子存储；正向压降约 0.2–0.4 V，常用于高频整流与钳位。', 'A metal–semiconductor junction conducts by majority carriers with no minority-carrier storage; V_F ≈ 0.2–0.4 V, ideal for high-frequency rectification and clamping.', '金属–半導体接合で多数キャリアが導通し、少数キャリア蓄積がありません。V_F は約 0.2〜0.4 V で、高周波整流やクランプに使われます。', '금속–반도체 접합으로 다수 캐리어가 전도하며 소수 캐리어 저장이 없습니다. V_F ≈ 0.2~0.4 V로 고주파 정류와 클램핑에 쓰입니다.')}
        onReset={reset}
      />
      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 flex items-center justify-between"><span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">V_F comparison</span><StatusPill tone={iSk > iSi ? 'good' : 'neutral'}>{iSk > iSi ? L('肖特基电流更大', 'Schottky conducts more', 'ショットキーの方が大電流', '쇼트키 전류가 더 큼') : L('两者都很小', 'Both still small', '両方まだ小さい', '둘 다 아직 작음')}</StatusPill></div>
            <Plot height={250} xDomain={[0, 0.8]} yDomain={[-11, 2]} xLabel="v_F (V)" yLabel="log₁₀ i_F (A)" series={[{ points: curveSi, color: '#1d3345', width: 2.2 }, { points: curveSk, color: '#ee5b2b', width: 2.4 }]} markers={[{ x: vf, y: ySk, color: '#ee5b2b', label: 'Schottky', ring: true }, { x: vf, y: ySi, color: '#1d3345', label: 'Si PN', ring: true }]} vLines={[{ value: vf, color: '#ee5b2b', dashed: true }]} />
            <div className="mt-2 flex items-center justify-center gap-5 text-[11px] text-ink/55"><span className="inline-flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-[#1d3345]" /> Si PN 结</span><span className="inline-flex items-center gap-1.5"><span className="h-2 w-4 rounded-full bg-signal" /> 肖特基</span></div>
          </div>
          <div className="rounded-2xl border border-signal/15 bg-signal-soft/35 p-4 text-xs leading-relaxed text-ink/70">
            <b>{L('典型应用：', 'Typical uses: ', '主な用途：', '대표 용도: ')}</b>
            {L('低压大电流整流（开关电源次级）、高频检波、数字信号钳位、防反接。反向漏电流较大、反向耐压较低，不能随便替代普通整流管。', 'Low-voltage high-current rectification (SMPS secondary), RF detection, signal clamping and reverse-polarity protection. It has larger reverse leakage and lower reverse voltage ratings, so it is not a drop-in replacement for every rectifier.', '低電圧大電流整流（スイッチング電源の二次側）、高周波検波、信号クランプ、逆接続保護。逆方向漏れ電流が大きく逆耐圧も低いので、どの整流管とも置き換えられるわけではありません。', '저전압 대전류 정류(스위칭 전원 2차측), 고주파 검파, 신호 클램핑, 역극성 보호. 역방향 누설이 크고 역내압이 낮아 아무 정류기나 대체할 수는 없습니다.')}
          </div>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Readout label={L('Si PN 正向电流', 'Si PN forward current', 'Si PN 順電流', 'Si PN 순방향 전류')} value={fmtCurrent(iSi)} tone="ink" />
            <Readout label={L('肖特基正向电流', 'Schottky forward current', 'ショットキー順電流', '쇼트키 순방향 전류')} value={fmtCurrent(iSk)} tone="signal" />
            <Readout label={L('正向压降 V_F', 'Forward drop V_F', '順方向電圧 V_F', '순방향 전압 V_F')} value={vf.toFixed(2)} unit="V" tone="volt" />
            <Readout label={L('电流比（肖特基/Si）', 'Current ratio (Schottky/Si)', '電流比（ショットキー/Si）', '전류비(쇼트키/Si)')} value={iSi > 0 && iSk / iSi < 1e6 ? (iSk / iSi).toFixed(iSk / iSi >= 10 ? 0 : 1) : '> 10⁶'} unit="×" tone="teal" />
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <Slider label={L('外加正向电压 v_F', 'Applied forward voltage v_F', '印加順方向電圧 v_F', '인가 순방향 전압 v_F')} value={vf} min={0} max={0.8} step={0.01} unit="V" onChange={setVf} digits={2} hint={L('拖动看两条曲线差多少', 'Drag to compare the two curves', 'ドラッグして 2 曲線を比較', '드래그해 두 곡선 비교')} />
          </div>
          <div className="rounded-xl border border-ink/10 bg-paper-100/70 p-4 text-xs leading-relaxed text-ink/65">
            <MathText text={L('肖特基：$i_F=I_S(e^{v_F/(nV_T)}-1)$，$I_S$ 较大、$n$ 较小，所以同样电流下 $V_F$ 只有硅 PN 结的一半左右（约 0.3 V 对 0.7 V）。多数载流子器件没有少子复合存储，反向恢复几乎为零 → 开关速度极快。', 'Schottky: $i_F=I_S(e^{v_F/(nV_T)}-1)$ with a much larger $I_S$ and smaller $n$, so at the same current $V_F$ is about half that of a silicon PN junction (≈0.3 V vs 0.7 V). Majority-carrier operation has no minority-carrier storage, so reverse recovery is almost absent and switching is extremely fast.', 'ショットキー：$i_F=I_S(e^{v_F/(nV_T)}-1)$。$I_S$ が大きく $n$ が小さいため、同じ電流での $V_F$ はシリコン PN 接合の約半分（約 0.3 V 対 0.7 V）です。多数キャリア素子で少数キャリアの蓄積がないため逆回復がほとんどなく、非常に高速に切り替わります。', '쇼트키: $i_F=I_S(e^{v_F/(nV_T)}-1)$에서 $I_S$가 크고 $n$이 작아 같은 전류에서 $V_F$가 실리콘 PN 접합의 약 절반(약 0.3 V 대 0.7 V)입니다. 다수 캐리어 소자라 소수 캐리어 저장이 없어 역회복이 거의 없고 스위칭이 매우 빠릅니다.')} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ laser diode ------------------------------ */
function Laser() {
  const L = useL();
  const [ith, setIth] = useState(35);
  const [slope, setSlope] = useState(0.6);
  const [iop, setIop] = useState(60);
  const pout = iop > ith ? slope * (iop - ith) : 0.012 * iop;
  const lasing = iop > ith;
  const curve = useMemo(() => {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 120; i += 1) pts.push([i, i > ith ? slope * (i - ith) : 0.012 * i]);
    return pts;
  }, [ith, slope]);
  const reset = () => { setIth(35); setSlope(0.6); setIop(60); };
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fbfaf6]">
      <Header
        title={L('激光二极管：超过阈值才“起振”', 'Laser diode: lasing starts above threshold', 'レーザーダイオード：しきい値を超えると発振', '레이저 다이오드: 문턱값을 넘어야 발진')}
        sub={L('受激辐射需要粒子数反转；驱动电流超过阈值 I_th 后，光功率才随电流线性上升，输出相干光。', 'Stimulated emission needs population inversion; only above the threshold current I_th does optical power rise linearly with current as coherent light.', '誘導放出には反転分布が必要で、しきい値電流 I_th を超えて初めて光出力が電流に比例して増え、コヒーレント光が出ます。', '유도 방출에는 반전 분포가 필요하며, 문턱 전류 I_th를 넘어야 광 출력이 전류에 비례해 커지고 간섭성 빛이 나옵니다.')}
        onReset={reset}
      />
      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">{L('驱动电路：必须恒流 + 限流', 'Drive circuit: constant current + limiting', '駆動回路：定電流と電流制限が必須', '구동 회로: 정전류 + 전류 제한 필수')}</div>
            <svg viewBox="0 0 440 190" className="h-auto w-full" aria-label="laser driver circuit">
              <rect x="0" y="0" width="440" height="190" fill="#fffdf8" rx="14" />
              <path d="M60 50 H380 V84 M60 50 V150 H170 M250 150 H380 V130" fill="none" stroke="#1d3345" strokeWidth="2.4" strokeLinecap="round" />
              <rect x="170" y="136" width="80" height="28" rx="8" fill="#fffdf8" stroke="#1d3345" strokeWidth="2.2" />
              <text x="210" y="155" textAnchor="middle" fill="#1d3345" fontSize="11" fontFamily="monospace" fontWeight="600">I_drive</text>
              <circle cx="320" cy="104" r="25" fill="#fffdf8" stroke="#1d3345" strokeWidth="2.2" />
              <path d="M302 90 L344 104 L302 118 Z" fill="#0c1a26" />
              <path d="M344 88 V120 M352 88 V120" stroke="#1d3345" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M356 82 L382 58 M366 96 L392 72" stroke="#ee5b2b" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M378 56 L386 56 L382 64 Z M388 70 L396 70 L392 78 Z" fill="#ee5b2b" />
              <text x="320" y="152" textAnchor="middle" fill="#ee5b2b" fontSize="11" fontFamily="monospace" fontWeight="700">{lasing ? 'LASER ON' : 'LED-like (自发辐射)'}</text>
              <path d="M60 158 V150 M60 158 H380 M380 158 V130" stroke="#1d3345" strokeWidth="2.2" fill="none" opacity="0.45" />
              <text x="30" y="176" fill="#6d7f8e" fontSize="10" fontFamily="sans-serif">激光管对电流冲击和静电非常敏感 → 恒流驱动、慢启动、ESD 保护</text>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Readout label={L('输出光功率 P_out', 'Optical power P_out', '光出力 P_out', '광 출력 P_out')} value={pout.toFixed(2)} unit="mW" tone={lasing ? 'signal' : 'ink'} />
            <Readout label={L('工作状态', 'State', '動作状態', '동작 상태')} value={lasing ? L('激光振荡', 'Lasing', 'レーザー発振', '레이저 발진') : L('自发辐射', 'Spontaneous', '自然放出', '자발 방출')} tone={lasing ? 'signal' : 'good'} />
            <Readout label={L('阈值电流 I_th', 'Threshold I_th', 'しきい値電流 I_th', '문턱 전류 I_th')} value={ith.toFixed(0)} unit="mA" tone="volt" />
            <Readout label={L('斜率效率 η', 'Slope efficiency η', 'スロープ効率 η', '기울기 효율 η')} value={slope.toFixed(2)} unit="W/A" tone="teal" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">P_out – I_drive (L–I 曲线)</div>
            <Plot height={250} xDomain={[0, 120]} yDomain={[0, Math.max(50, Math.ceil((slope * (120 - ith)) / 10) * 10)]} xLabel="I_drive (mA)" yLabel="P_out (mW)" series={[{ points: curve, color: '#ee5b2b', width: 2.4, fill: 'rgba(238,91,43,0.10)' }]} markers={[{ x: iop, y: pout, color: '#0b7d79', label: `${pout.toFixed(1)} mW`, ring: true }]} vLines={[{ value: ith, color: '#1d3345', label: `I_th = ${ith} mA`, dashed: true }, { value: iop, color: '#0b7d79', dashed: true }]} />
            <p className="mt-2 text-center text-[11px] text-ink/50">{L('拐点左侧：荧光/自发辐射；右侧：受激辐射，光功率线性增长', 'Left of the knee: spontaneous emission; right: stimulated emission with linear power growth', '折れ点の左：自然放出、右：誘導放出で光出力が線形増加', '꺾임점 왼쪽: 자발 방출, 오른쪽: 유도 방출로 광 출력이 선형 증가')}</p>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <Slider label="I_th" value={ith} min={10} max={80} step={1} unit="mA" onChange={setIth} digits={0} color="signal" />
              <Slider label="η" value={slope} min={0.2} max={1.2} step={0.05} unit="W/A" onChange={setSlope} digits={2} color="teal" />
              <Slider label="I_drive" value={iop} min={0} max={120} step={1} unit="mA" onChange={setIop} digits={0} color="logic" />
            </div>
          </div>
          <div className="rounded-xl border border-ink/10 bg-paper-100/70 p-4 text-xs leading-relaxed text-ink/65">
            <MathText text={L('线性区：$P_{out}\\approx\\eta(I-I_{th})$。激光二极管发出相干光（单色性、方向性好、亮度高），但阈值和斜率随温度漂移，实际模块里通常带监测光电二极管和 APC 自动功率控制。', 'Above threshold: $P_{out}\\approx\\eta(I-I_{th})$. A laser diode emits coherent light (narrow spectrum, directional beam, high brightness), but threshold and slope drift with temperature, so real modules add a monitor photodiode and APC loop.', 'しきい値以上では $P_{out}\\approx\\eta(I-I_{th})$。レーザーダイオードはコヒーレント光（単色性・指向性・高輝度）を出しますが、しきい値と傾きは温度で変わるため、実モジュールには監視フォトダイオードと APC 回路が入ります。', '문턱값 이상에서 $P_{out}\\approx\\eta(I-I_{th})$입니다. 레이저 다이오드는 간섭성 빛(단색성, 지향성, 고휘도)을 내지만 문턱값과 기울기가 온도에 따라 변하므로 실제 모듈에는 모니터 포토다이오드와 APC 회로가 들어갑니다.')} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ solar cell ------------------------------ */
function Solar() {
  const L = useL();
  const [g, setG] = useState(1000);
  const [ns, setNs] = useState(1);
  const [rload, setRload] = useState(10);
  const vt = 0.02585, n = 1.5, i0 = 1e-9, isc1000 = 0.35;
  const iph = isc1000 * (g / 1000);
  const data = useMemo(() => {
    const iv: [number, number][] = [];
    const pv: [number, number][] = [];
    for (let vc = 0; vc <= 0.62; vc += 0.004) {
      const i = Math.max(0, iph - i0 * (Math.exp(vc / (n * vt)) - 1));
      iv.push([vc * ns, i]);
      pv.push([vc * ns, vc * ns * i]);
    }
    return { iv, pv };
  }, [g, ns, iph]);
  const mpp = useMemo(() => {
    let best = { v: 0, i: 0, p: 0 };
    for (let vc = 0; vc <= 0.62; vc += 0.002) {
      const i = Math.max(0, iph - i0 * (Math.exp(vc / (n * vt)) - 1));
      const p = vc * ns * i;
      if (p > best.p) best = { v: vc * ns, i, p };
    }
    return best;
  }, [iph, ns]);
  const op = useMemo(() => {
    // find load intersection on the generated curve (V = I * R)
    const pts = data.iv;
    for (let k = 1; k < pts.length; k++) {
      const f0 = pts[k - 1][0] - pts[k - 1][1] * rload;
      const f1 = pts[k][0] - pts[k][1] * rload;
      if (f0 === 0) return { v: pts[k - 1][0], i: pts[k - 1][1] };
      if (f0 * f1 <= 0) {
        const t = f0 / (f0 - f1 || 1);
        return { v: pts[k - 1][0] + t * (pts[k][0] - pts[k - 1][0]), i: pts[k - 1][1] + t * (pts[k][1] - pts[k - 1][1]) };
      }
    }
    return { v: pts[pts.length - 1][0], i: 0 };
  }, [data, rload]);
  const voc = ns * n * vt * Math.log(iph / i0 + 1);
  const reset = () => { setG(1000); setNs(1); setRload(10); };
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#fbfaf6]">
      <Header
        title={L('太阳能电池：光照直接发电', 'Solar cell: turning light directly into power', '太陽電池：光から直接発電', '태양전지: 빛으로 직접 발전')}
        sub={L('大面积的 PN 结在光照下产生电动势和光电流；不接电源，接上负载就能输出功率。', 'A large-area PN junction generates a photovoltage and photocurrent under light; with no supply, it delivers power straight to a load.', '大面積の PN 接合が光で起電力と光電流を生み、電源なしで負荷へ電力を供給します。', '대면적 PN 접합이 빛을 받아 기전력과 광전류를 만들며, 전원 없이 부하에 전력을 공급합니다.')}
        onReset={reset}
      />
      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">{L('光伏电池接负载', 'Photovoltaic cell driving a load', '太陽電池と負荷', '태양전지와 부하')}</div>
            <svg viewBox="0 0 440 190" className="h-auto w-full" aria-label="solar cell circuit">
              <rect x="0" y="0" width="440" height="190" fill="#fffdf8" rx="14" />
              <circle cx="76" cy="46" r="20" fill="#fcf0cf" stroke="#e8a520" strokeWidth="2" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={76 + Math.cos(a) * 25} y1={46 + Math.sin(a) * 25} x2={76 + Math.cos(a) * 33} y2={46 + Math.sin(a) * 33} stroke="#e8a520" strokeWidth="2.2" strokeLinecap="round" />; })}
              <path d="M76 80 V112 M120 78 L150 112 M170 72 L190 104" stroke="#e8a520" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
              <rect x="160" y="118" width="110" height="50" rx="6" fill="#dff0f8" stroke="#1d3345" strokeWidth="2.4" />
              <path d="M190 118 V168 M215 118 V168 M240 118 V168 M160 143 H270" stroke="#1d3345" strokeWidth="1.4" opacity="0.45" />
              <text x="215" y="185" textAnchor="middle" fill="#0b7d79" fontSize="11" fontFamily="monospace" fontWeight="700">{ns}S · {g} W/m²</text>
              <path d="M270 132 H350 V110 M350 160 V132 M270 154 H350 V160" fill="none" stroke="#1d3345" strokeWidth="2.2" strokeLinecap="round" />
              <rect x="350" y="112" width="46" height="36" rx="8" fill="#fffdf8" stroke="#1d3345" strokeWidth="2.2" />
              <text x="373" y="134" textAnchor="middle" fill="#1d3345" fontSize="11" fontFamily="monospace" fontWeight="600">R_L</text>
              <text x="300" y="92" fill="#ee5b2b" fontSize="11" fontFamily="monospace" fontWeight="700">P = { (op.v * op.i).toFixed(2) } W</text>
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Readout label={L('工作点电压 V', 'Operating V', '動作電圧 V', '동작 전압 V')} value={op.v.toFixed(2)} unit="V" tone="teal" />
            <Readout label={L('工作点电流 I', 'Operating I', '動作電流 I', '동작 전류 I')} value={(op.i * 1000).toFixed(0)} unit="mA" tone="teal" />
            <Readout label={L('最大功率点 P_max', 'Max power P_max', '最大電力 P_max', '최대 전력 P_max')} value={mpp.p.toFixed(2)} unit="W" tone="signal" />
            <Readout label={L('开路电压 V_oc', 'Open-circuit V_oc', '開放電圧 V_oc', '개방 전압 V_oc')} value={voc.toFixed(2)} unit="V" tone="ink" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 flex items-center justify-between"><span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">I–V / P–V</span><StatusPill tone={Math.abs(op.v * op.i - mpp.p) / Math.max(mpp.p, 1e-6) < 0.08 ? 'good' : 'warn'}>{Math.abs(op.v * op.i - mpp.p) / Math.max(mpp.p, 1e-6) < 0.08 ? L('接近最大功率点', 'Near MPP', '最大電力点付近', 'MPP 근처') : L('偏离最大功率点', 'Away from MPP', '最大電力点から離れている', 'MPP에서 벗어남')}</StatusPill></div>
            <Plot height={250} xDomain={[0, Math.max(0.65, ns * 0.64)]} yDomain={[0, Math.ceil(isc1000 * 1.1 * 100) / 100]} xLabel="V (V)" yLabel="I (A)" series={[{ points: data.iv, color: '#0b7d79', width: 2.4, fill: 'rgba(11,125,121,0.08)' }]} markers={[{ x: op.v, y: op.i, color: '#ee5b2b', label: '工作点', ring: true }, { x: mpp.v, y: mpp.i, color: '#3d5bd9', label: 'MPP', r: 3.5 }]} vLines={[{ value: mpp.v, color: '#3d5bd9', dashed: true }]} />
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-ink/10"><div className="h-full rounded-full bg-gradient-to-r from-current to-signal transition-all" style={{ width: `${Math.min(100, (op.v * op.i / Math.max(mpp.p, 1e-6)) * 100)}%` }} /></div>
            <p className="mt-1.5 text-[11px] text-ink/50">{L('负载 R_L 取 $R_{mp}=V_{mp}/I_{mp}$ 时输出功率最大（MPPT 最大功率点跟踪）。', 'Output power peaks when the load resistance equals $R_{mp}=V_{mp}/I_{mp}$ (maximum power point tracking).', '負荷 $R_L$ が $R_{mp}=V_{mp}/I_{mp}$ のとき出力電力が最大になります（MPPT）。', '부하 $R_L$이 $R_{mp}=V_{mp}/I_{mp}$일 때 출력 전력이 최대가 됩니다(MPPT).')}</p>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <Slider label={L('光照强度 G', 'Irradiance G', '日射強度 G', '일사량 G')} value={g} min={200} max={1000} step={50} unit="W/m²" onChange={setG} digits={0} color="volt" />
              <Slider label={L('串联电池数', 'Cells in series', '直列セル数', '직렬 셀 수')} value={ns} min={1} max={6} step={1} unit="节" onChange={setNs} digits={0} color="teal" />
              <Slider label={L('负载电阻 R_L', 'Load R_L', '負荷抵抗 R_L', '부하 R_L')} value={rload} min={1} max={100} step={1} unit="Ω" onChange={setRload} digits={0} color="signal" />
            </div>
          </div>
          <div className="rounded-xl border border-ink/10 bg-paper-100/70 p-4 text-xs leading-relaxed text-ink/65">
            <MathText text={L('单片硅电池 $V_{oc}\\approx0.5\\text{–}0.6$ V、$I_{sc}$ 正比于光照，所以组件要串联升压、并联升流。提醒：太阳能电池是“发电器件”（光生电动势使 PN 结正向输出），而光电二极管通常反向偏置做“传感器”（测光电流）。', 'A single silicon cell has $V_{oc}\\approx0.5\\text{–}0.6$ V and $I_{sc}$ proportional to light, so panels connect cells in series for voltage and in parallel for current. Note: a solar cell is a power generator (photovoltage drives the junction forward into a load), while a photodiode is normally reverse-biased as a sensor (measuring photocurrent).', 'シリコン単セルは $V_{oc}\\approx0.5\\text{–}0.6$ V、$I_{sc}$ は光量に比例するため、モジュールでは直列で電圧を上げ並列で電流を増やします。太陽電池は「発電素子」（光起電力で PN 接合を順方向に使い負荷へ出力）で、フォトダイオードは通常逆バイアスで「センサ」として光電流を測る点が違います。', '실리콘 단일 셀은 $V_{oc}\\approx0.5\\text{–}0.6$ V이고 $I_{sc}$는 빛에 비례하므로 모듈은 직렬로 전압을, 병렬로 전류를 높입니다. 태양전지는 “발전 소자”(광기전력으로 PN 접합을 순방향으로 써서 부하에 출력)이고, 포토다이오드는 보통 역바이어스로 “센서”처럼 광전류를 측정합니다.')} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SpecialDiodeLab({ config }: LabProps) {
  const kind = String(config?.kind || 'varactor');
  if (kind === 'schottky') return <Schottky />;
  if (kind === 'laser') return <Laser />;
  if (kind === 'solar') return <Solar />;
  return <Varactor />;
}
