import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { useL } from '../i18n/LanguageContext';
import { LabFrame, Readout, Segmented, Slider, StatusPill, Toggle } from '../components/lab/ui';
import { Plot, type PlotSeries } from '../components/lab/Plot';
import { cn } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* TransmissionGateLab — CMOS transmission gate as an analog switch.   */
/* Optional config: { vin?: 0..5, vtn?: 0.4..2, vtp?: 0.4..2,          */
/*                    vc?: 0|5, clock?: boolean }                      */
/* ------------------------------------------------------------------ */

const VDD = 5;
const INK = '#0c1a26';
const WIRE = '#233746';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const AMBER = '#c98a12';
const AMBER_LINE = '#e8a520';
const OFF = '#b9b4a7';
const OFF_GATE = '#9a9588';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

function numCfg(v: unknown, min: number, max: number, fallback: number): number {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
}
function snap(v: number, min: number, step: number): number {
  return min + Math.round((v - min) / step) * step;
}

function Flow({ d, width = 2.2 }: { d: string; width?: number }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="#fffdf8"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="4 20"
      className="animate-dash"
      pointerEvents="none"
    />
  );
}

function MiniPassPlot({ kind, vtn, vtp, l }: { kind: 'n' | 'p'; vtn: number; vtp: number; l: (zh: string, en: string, ja?: string, ko?: string) => string }) {
  const W = 200;
  const H = 100;
  const L = 24;
  const R = 186;
  const T = 12;
  const B = 78;
  const sx = (v: number) => L + (v / 5) * (R - L);
  const sy = (v: number) => B - (v / 5) * (B - T);
  const col = kind === 'n' ? SIGNAL : LOGIC;
  const plateau = kind === 'n' ? VDD - vtn : vtp;
  const pts: [number, number][] =
    kind === 'n'
      ? [
          [0, 0],
          [VDD - vtn, VDD - vtn],
          [5, VDD - vtn],
        ]
      : [
          [0, vtp],
          [vtp, vtp],
          [5, 5],
        ];
  const dCurve = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ');
  const labelY = kind === 'n' ? sy(VDD - vtn) - 7 : sy(vtp) + 13;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={kind === 'n' ? 'NMOS-only pass characteristic' : 'PMOS-only pass characteristic'}>
      {/* axes */}
      <line x1={L} y1={T} x2={L} y2={B} stroke="rgba(12,26,38,0.3)" strokeWidth={1.2} />
      <line x1={L} y1={B} x2={R} y2={B} stroke="rgba(12,26,38,0.3)" strokeWidth={1.2} />
      {/* ideal rail-to-rail reference */}
      <line x1={sx(0)} y1={sy(0)} x2={sx(5)} y2={sy(5)} stroke="rgba(12,26,38,0.25)" strokeWidth={1.3} strokeDasharray="3 4" />
      {/* 5 V guide */}
      <line x1={L} y1={sy(5)} x2={R} y2={sy(5)} stroke="rgba(12,26,38,0.1)" strokeWidth={1} strokeDasharray="2 4" />
      <text x={L - 4} y={sy(5) + 3} textAnchor="end" fontSize={7.5} fontFamily={MONO} fill="rgba(12,26,38,0.5)">5V</text>
      <text x={L - 4} y={B + 3} textAnchor="end" fontSize={7.5} fontFamily={MONO} fill="rgba(12,26,38,0.5)">0</text>
      <text x={R} y={B + 13} textAnchor="end" fontSize={7.5} fontFamily={MONO} fill="rgba(12,26,38,0.5)">Vin 5 V</text>
      <text x={L} y={T + 6} fontSize={7.5} fontWeight={600} fill="rgba(12,26,38,0.45)">Vout</text>
      {/* curve */}
      <path d={dCurve} fill="none" stroke={col} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={sx(kind === 'n' ? 5 : 0)} cy={sy(plateau)} r={3.4} fill={col} stroke="#fffdf8" strokeWidth={1.6} />
      <text
        x={kind === 'n' ? sx(5) - 2 : sx(0) + 4}
        y={labelY}
        textAnchor={kind === 'n' ? 'end' : 'start'}
        fontSize={9}
        fontWeight={700}
        fontFamily={MONO}
        fill={col}
      >
        {kind === 'n'
          ? `≤ ${plateau.toFixed(2)} V`
          : `≥ ${plateau.toFixed(2)} V`}
      </text>
      {/* lost region marker */}
      <rect
        x={kind === 'n' ? sx(VDD - vtn) : sx(0)}
        y={kind === 'n' ? sy(5) : sy(vtp)}
        width={kind === 'n' ? sx(5) - sx(VDD - vtn) : sx(vtp) - sx(0)}
        height={kind === 'n' ? sy(VDD - vtn) - sy(5) : sy(0) - sy(vtp)}
        fill={col}
        opacity={0.1}
      />
      {l('', '') /* keep hook referenced for future labels */}
    </svg>
  );
}

export function TransmissionGateLab({ config }: LabProps) {
  const l = useL();

  const vinInit = snap(numCfg(config?.vin, 0, 5, 2.5), 0, 0.05);
  const vtnInit = snap(numCfg(config?.vtn, 0.4, 2, 1), 0.4, 0.05);
  const vtpInit = snap(numCfg(config?.vtp, 0.4, 2, 1), 0.4, 0.05);
  const vcInit: 0 | 5 = Number(config?.vc) === 0 ? 0 : 5;
  const clockInit = typeof config?.clock === 'boolean' ? config.clock : false;

  const [vin, setVin] = useState(vinInit);
  const [vtn, setVtn] = useState(vtnInit);
  const [vtp, setVtp] = useState(vtpInit);
  const [vcManual, setVcManual] = useState<0 | 5>(vcInit);
  const [clockOn, setClockOn] = useState(clockInit);
  const [phase, setPhase] = useState(true);
  const [heldVin, setHeldVin] = useState(vinInit);

  useEffect(() => {
    if (!clockOn) {
      setPhase(true);
      return;
    }
    const id = window.setInterval(() => setPhase((p) => !p), 950);
    return () => window.clearInterval(id);
  }, [clockOn]);

  const cHigh = clockOn ? phase : vcManual === 5;
  const cPrimeHigh = !cHigh;

  useEffect(() => {
    if (cHigh) setHeldVin(vin);
  }, [cHigh, vin]);

  const reset = () => {
    setVin(vinInit);
    setVtn(vtnInit);
    setVtp(vtpInit);
    setVcManual(vcInit);
    setClockOn(clockInit);
    setPhase(true);
    setHeldVin(vinInit);
  };

  /* ------------------------------ physics ------------------------------ */

  const vgN = cHigh ? VDD : 0; // NMOS gate is driven by C
  const vgP = cHigh ? 0 : VDD; // PMOS gate is driven by C' (inverter output)
  const vgsN = vgN - vin;
  const vsgP = vin - vgP;
  const nOn = vgsN > vtn + 1e-9;
  const pOn = vsgP > vtp + 1e-9;
  const nLimit = VDD - vtn; // highest Vin the NMOS alone can pass
  const pLimit = vtp; // lowest Vin the PMOS alone can pass
  const out = cHigh ? vin : heldVin;

  const stateText = (on: boolean) =>
    on ? l('导通 · 线性区', 'ON · triode', '導通 · 線形領域', '도통 · 선형 영역') : l('截止', 'cut-off', '遮断', '차단');

  /* ------------------------------ schematic ------------------------------ */

  const nCol = nOn ? TEAL : OFF;
  const pCol = pOn ? TEAL : OFF;
  const nGateCol = nOn ? TEAL : OFF_GATE;
  const pGateCol = pOn ? TEAL : OFF_GATE;
  const cCol = cHigh ? SIGNAL : '#b3aca0';
  const cpCol = cPrimeHigh ? SIGNAL : '#b3aca0';
  const outLabelColor = cHigh ? TEAL : '#9a6408';

  const chipText = cHigh
    ? l('导通 · 轨到轨跟随', 'ON · rail-to-rail track', 'ON · レールツー・レール追随', 'ON · 레일 투 레일 추종')
    : l('Hi-Z · 保持 ', 'Hi-Z · held ', 'Hi-Z · 保持 ', 'Hi-Z · 홀드 ') + `${heldVin.toFixed(2)} V`;

  const pathN = 'M34,160 H120 V105 H260 V160 H608';
  const pathP = 'M34,160 H120 V215 H260 V160 H608';

  const schematic = (
    <svg viewBox="0 0 680 330" className="mx-auto h-auto w-full min-w-[600px] max-w-[780px]" role="img" aria-label="CMOS transmission gate schematic">
      <defs>
        <filter id="tg-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ---------- control C ---------- */}
      <circle cx={34} cy={44} r={4.5} fill={cHigh ? SIGNAL : '#fffdf8'} stroke={cHigh ? SIGNAL : '#8f9aa3'} strokeWidth={2} />
      <text x={34} y={26} fontSize={11} fontWeight={700} fontFamily={MONO} fill={cHigh ? SIGNAL : '#6c7a86'}>
        C = {cHigh ? '5 V (1)' : '0 V (0)'}
      </text>
      <path d="M34,44 H300" fill="none" stroke={cCol} strokeWidth={cHigh ? 2.8 : 2.2} strokeLinecap="round" />
      <path d={`M190,44 V93`} fill="none" stroke={nGateCol} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={190} cy={44} r={3.4} fill={cHigh ? SIGNAL : '#9aa6b0'} />
      {/* inverter */}
      <rect x={304} y={26} width={42} height={36} rx={4} fill="#fffdf8" stroke={INK} strokeWidth={2.3} />
      <text x={325} y={50} textAnchor="middle" fontSize={15} fontWeight={700} fontFamily={MONO} fill="#4f6272">1</text>
      <circle cx={350.5} cy={44} r={4.5} fill="#fffdf8" stroke={INK} strokeWidth={2.2} />
      {/* C' wire wraps around to the PMOS gate */}
      <path d="M355,44 H646 V286 H190 V236.5" fill="none" stroke={cpCol} strokeWidth={cPrimeHigh ? 2.8 : 2.2} strokeLinecap="round" strokeLinejoin="round" />
      <text x={392} y={33} fontSize={11} fontWeight={700} fontFamily={MONO} fill={cPrimeHigh ? SIGNAL : '#6c7a86'}>
        C′ = {cPrimeHigh ? '5 V (1)' : '0 V (0)'}
      </text>
      <text x={430} y={280} textAnchor="middle" fontSize={9} fontWeight={600} fill="#8a94a0">
        {l('反相器输出 C′ 驱动 PMOS 栅极', 'inverter output C′ drives the PMOS gate', 'インバータ出力 C′ が PMOS ゲートを駆動', '인버터 출력 C′가 PMOS 게이트 구동')}
      </text>

      {/* ---------- IN / OUT buses ---------- */}
      <circle cx={34} cy={160} r={4.5} fill={SIGNAL} stroke={SIGNAL} strokeWidth={2} />
      <text x={34} y={142} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>IN</text>
      <text x={34} y={186} fontSize={12} fontWeight={700} fontFamily={MONO} fill={INK}>
        {vin.toFixed(2)} V
      </text>
      <path d="M34,160 H120 M120,105 V215" fill="none" stroke={WIRE} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={120} cy={160} r={3.4} fill={WIRE} />

      <path d={`M260,105 V215`} fill="none" stroke={WIRE} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M260,160 H608" fill="none" stroke={cHigh ? WIRE : AMBER_LINE} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={260} cy={160} r={3.4} fill={cHigh ? WIRE : AMBER_LINE} />
      <circle cx={608} cy={160} r={4.5} fill={cHigh ? TEAL : '#fff7e2'} stroke={cHigh ? TEAL : AMBER_LINE} strokeWidth={2.2} />
      <text x={566} y={140} textAnchor="middle" fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>OUT</text>
      <text x={566} y={186} textAnchor="middle" fontSize={12.5} fontWeight={700} fontFamily={MONO} fill={outLabelColor}>
        {out.toFixed(2)} V
      </text>

      {/* ---------- NMOS pass transistor (top) ---------- */}
      {nOn && <line x1={190} y1={105} x2={190} y2={105} stroke={TEAL} />}
      <path d="M120,105 H260" fill="none" stroke={nCol} strokeWidth={2.4} strokeLinecap="round" opacity={0.001} />
      <line x1={120} y1={105} x2={166} y2={105} stroke={nCol} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={214} y1={105} x2={260} y2={105} stroke={nCol} strokeWidth={2.4} strokeLinecap="round" />
      {nOn && <line x1={166} y1={105} x2={214} y2={105} stroke={TEAL} strokeWidth={12} strokeLinecap="round" opacity={0.18} />}
      <line x1={166} y1={105} x2={214} y2={105} stroke={nCol} strokeWidth={4.8} strokeLinecap="round" />
      <line x1={176} y1={93} x2={204} y2={93} stroke={nGateCol} strokeWidth={2.6} strokeLinecap="round" />

      {/* ---------- PMOS pass transistor (bottom) ---------- */}
      <line x1={120} y1={215} x2={166} y2={215} stroke={pCol} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={214} y1={215} x2={260} y2={215} stroke={pCol} strokeWidth={2.4} strokeLinecap="round" />
      {pOn && <line x1={166} y1={215} x2={214} y2={215} stroke={TEAL} strokeWidth={12} strokeLinecap="round" opacity={0.18} />}
      <line x1={166} y1={215} x2={214} y2={215} stroke={pCol} strokeWidth={4.8} strokeLinecap="round" />
      <line x1={176} y1={227} x2={204} y2={227} stroke={pGateCol} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={190} cy={232} r={4.5} fill="#fffdf8" stroke={pGateCol} strokeWidth={2.2} />

      {/* ---------- conduction highlight ---------- */}
      {cHigh && nOn && (
        <g>
          <path d={pathN} fill="none" stroke={TEAL} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <Flow d={pathN} />
        </g>
      )}
      {cHigh && pOn && (
        <g>
          <path d={pathP} fill="none" stroke={TEAL} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <Flow d={pathP} />
        </g>
      )}
      {cHigh && !pOn && !nOn && null}

      {/* ---------- load capacitor ---------- */}
      <line x1={470} y1={160} x2={470} y2={200} stroke={cHigh ? WIRE : AMBER_LINE} strokeWidth={2.2} />
      <line x1={454} y1={200} x2={486} y2={200} stroke={cHigh ? WIRE : AMBER} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={458} y1={209} x2={482} y2={209} stroke={cHigh ? WIRE : AMBER} strokeWidth={2.8} strokeLinecap="round" />
      <line x1={470} y1={209} x2={470} y2={220} stroke={cHigh ? WIRE : AMBER} strokeWidth={2.2} />
      <line x1={456} y1={220} x2={484} y2={220} stroke={cHigh ? WIRE : AMBER} strokeWidth={2} strokeLinecap="round" />
      <line x1={462} y1={225} x2={478} y2={225} stroke={cHigh ? WIRE : AMBER} strokeWidth={2} strokeLinecap="round" />
      <line x1={467} y1={230} x2={473} y2={230} stroke={cHigh ? WIRE : AMBER} strokeWidth={2} strokeLinecap="round" />
      <text x={494} y={205} fontSize={10.5} fontWeight={700} fontFamily={MONO} fill={cHigh ? '#4f6272' : '#9a6408'}>C_L</text>
      {!cHigh && (
        <g>
          <ellipse cx={470} cy={204} rx={38} ry={40} fill="none" stroke={AMBER_LINE} strokeWidth={2} strokeDasharray="5 5" className="animate-pulse-soft" />
          <circle cx={470} cy={200} r={30} fill={AMBER_LINE} opacity={0.1} filter="url(#tg-glow)" />
        </g>
      )}
      {cHigh && (
        <circle cx={608} cy={160} r={11} fill={TEAL} opacity={0.25} filter="url(#tg-glow)" className="animate-pulse-soft" />
      )}

      {/* ---------- status chip ---------- */}
      <rect x={452} y={84} width={184} height={28} rx={14} fill={cHigh ? '#d9f0ee' : '#fcf0cf'} stroke={cHigh ? 'rgba(11,125,121,0.28)' : 'rgba(201,138,18,0.3)'} />
      <text x={544} y={102} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={cHigh ? TEAL : '#9a6408'}>
        {chipText}
      </text>

      {/* ---------- device state cards ---------- */}
      <g>
        <rect x={286} y={52} width={166} height={52} rx={10} fill={nOn ? 'rgba(11,125,121,0.08)' : '#fffdf8'} stroke={nOn ? 'rgba(11,125,121,0.45)' : 'rgba(12,26,38,0.16)'} strokeWidth={1.5} />
        <text x={296} y={70} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>NMOS</text>
        <text x={444} y={70} textAnchor="end" fontSize={9.5} fontWeight={700} fill={nOn ? TEAL : '#8a94a0'}>
          {stateText(nOn)}
        </text>
        <text x={296} y={89} fontSize={9} fontWeight={600} fontFamily={MONO} fill="#4f6272">
          VGS = {vgsN.toFixed(2)} V · VTN = {vtn.toFixed(2)} V
        </text>
      </g>
      <g>
        <rect x={286} y={218} width={166} height={52} rx={10} fill={pOn ? 'rgba(11,125,121,0.08)' : '#fffdf8'} stroke={pOn ? 'rgba(11,125,121,0.45)' : 'rgba(12,26,38,0.16)'} strokeWidth={1.5} />
        <text x={296} y={236} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>PMOS</text>
        <text x={444} y={236} textAnchor="end" fontSize={9.5} fontWeight={700} fill={pOn ? TEAL : '#8a94a0'}>
          {stateText(pOn)}
        </text>
        <text x={296} y={255} fontSize={9} fontWeight={600} fontFamily={MONO} fill="#4f6272">
          VSG = {vsgP.toFixed(2)} V · |VTP| = {vtp.toFixed(2)} V
        </text>
      </g>

      {/* footnote */}
      <text x={34} y={316} fontSize={9.5} fontWeight={600} fill="#7b8794">
        {l(
          '栅极驱动：NMOS 栅 = C，PMOS 栅 = C′；源漏并联在 IN 与 OUT 之间，可双向导通。',
          'Gate drive: NMOS gate = C, PMOS gate = C′; source-drain paths sit in parallel between IN and OUT, conducting in either direction.',
          'ゲート駆動：NMOS ゲート = C、PMOS ゲート = C′。ソース・ドレインは IN と OUT の間に並列接続され、双方向に導通します。',
          '게이트 구동: NMOS 게이트 = C, PMOS 게이트 = C′. 소스·드레인은 IN과 OUT 사이에 병렬로 연결되어 양방향으로 도통합니다.',
        )}
      </text>
    </svg>
  );

  /* ------------------------------ plot ------------------------------ */

  const closedSeries: PlotSeries[] = [
    { points: [[0, 0], [5, 5]], color: TEAL, width: 3.4 },
    { points: [[0, 0], [nLimit, nLimit], [5, nLimit]], color: SIGNAL, width: 1.8, dashed: true, opacity: 0.85 },
    { points: [[0, pLimit], [pLimit, pLimit], [5, 5]], color: LOGIC, width: 1.8, dashed: true, opacity: 0.85 },
  ];
  const openSeries: PlotSeries[] = [
    { points: [[0, heldVin], [5, heldVin]], color: AMBER_LINE, width: 2.8, dashed: true },
    { points: [[0, vin], [5, vin]], color: '#b9c2ca', width: 1.6, dashed: true, opacity: 0.9 },
  ];
  const plotSeries = cHigh ? closedSeries : openSeries;
  const plotMarkers = cHigh
    ? [
        { x: nLimit, y: nLimit, color: SIGNAL, r: 4.2 },
        { x: pLimit, y: pLimit, color: LOGIC, r: 4.2 },
        { x: vin, y: vin, color: TEAL, r: 5.5, ring: true, label: 'Q' },
      ]
    : [
        { x: vin, y: vin, color: '#b9c2ca', r: 3.6 },
        { x: vin, y: heldVin, color: AMBER_LINE, r: 5.5, ring: true, label: 'Q' },
      ];

  const legendItems = cHigh
    ? [
        { color: TEAL, label: l('CMOS 传输门：Vout = Vin（轨到轨）', 'CMOS TG: Vout = Vin (rail-to-rail)', 'CMOS TG：Vout = Vin（レールツー・レール）', 'CMOS TG: Vout = Vin(레일 투 레일)'), dashed: false },
        { color: SIGNAL, label: l(`仅 NMOS：最高 ${nLimit.toFixed(2)} V（丢失 VTN）`, `NMOS only: max ${nLimit.toFixed(2)} V (loses VTN)`, `NMOS のみ：最大 ${nLimit.toFixed(2)} V（VTN 損失）`, `NMOS만: 최대 ${nLimit.toFixed(2)} V(VTN 손실)`), dashed: true },
        { color: LOGIC, label: l(`仅 PMOS：最低 ${pLimit.toFixed(2)} V（丢失 |VTP|）`, `PMOS only: min ${pLimit.toFixed(2)} V (loses |VTP|)`, `PMOS のみ：最小 ${pLimit.toFixed(2)} V（|VTP| 損失）`, `PMOS만: 최소 ${pLimit.toFixed(2)} V(|VTP| 손실)`), dashed: true },
      ]
    : [
        { color: AMBER_LINE, label: l(`高阻保持：Vout = ${heldVin.toFixed(2)} V（C_L 记忆）`, `High-Z hold: Vout = ${heldVin.toFixed(2)} V (stored on C_L)`, `ハイインピーダンス保持：Vout = ${heldVin.toFixed(2)} V（C_L に記憶）`, `하이 임피던스 홀드: Vout = ${heldVin.toFixed(2)} V(C_L에 저장)`), dashed: true },
        { color: '#b9c2ca', label: l('Vin：输入在变，输出不跟随', 'Vin: input moves, output holds', 'Vin：入力は変化しても出力は追随しない', 'Vin: 입력은 변해도 출력은 유지'), dashed: true },
      ];

  /* ------------------------------ UI ------------------------------ */

  const nPct = (vin / VDD) * 100;
  const nmosRange = ((VDD - vtn) / VDD) * 100;
  const pmosLeft = (vtp / VDD) * 100;
  const pmosRange = ((VDD - vtp) / VDD) * 100;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="eyebrow">{l('交互实验 · 模拟开关', 'INTERACTIVE LAB · ANALOG SWITCH', 'インタラクティブ実験 · アナログスイッチ', '인터랙티브 실험 · 아날로그 스위치')}</div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-xl font-bold leading-tight text-ink sm:text-2xl">
              {l('CMOS 传输门实验', 'CMOS transmission gate lab', 'CMOS トランスミッションゲート実験', 'CMOS 전송 게이트 실험')}
            </h3>
            <span className="rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-paper-50">CMOS TG</span>
            <span className="rounded-full border border-ink/10 bg-white/70 px-3 py-1 font-mono text-[11px] font-bold text-ink/65">VDD = 5.0 V</span>
          </div>
        </div>
        <button type="button" onClick={reset} className="btn-outline btn-sm">
          <RotateCcw className="h-3.5 w-3.5" />
          {l('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      {/* Row 1: schematic | controls */}
      <div className="grid gap-4 lg:grid-cols-12">
        <LabFrame className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.07] px-4 py-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
              {l('NMOS 与 PMOS 并联 · 互补栅极驱动', 'NMOS ∥ PMOS · COMPLEMENTARY GATE DRIVE', 'NMOS と PMOS を並列 · 相補ゲート駆動', 'NMOS와 PMOS 병렬 · 상보 게이트 구동')}
            </span>
            <StatusPill tone={cHigh ? 'good' : 'warn'}>
              {cHigh
                ? l('开关闭合 · 轨到轨', 'Switch ON · rail-to-rail', 'スイッチ ON · レールツー・レール', '스위치 ON · 레일 투 레일')
                : l('开关断开 · 高阻', 'Switch OFF · high-Z', 'スイッチ OFF · ハイインピーダンス', '스위치 OFF · 하이 임피던스')}
            </StatusPill>
          </div>
          <div className="overflow-x-auto bg-dot-grid px-2 py-4 sm:px-4">{schematic}</div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/[0.07] bg-white/45 px-4 py-3">
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-4 w-4 rounded-full border transition-all"
                style={{
                  background: cHigh ? TEAL : '#fff7e2',
                  borderColor: cHigh ? TEAL : AMBER_LINE,
                  boxShadow: cHigh ? `0 0 12px ${TEAL}88` : 'none',
                }}
              />
              <div className="font-mono text-sm font-bold text-ink">
                Vout = {out.toFixed(2)} V
                <span className="ml-2 text-[11px] font-semibold text-ink/50">
                  {cHigh
                    ? l('跟随 Vin · 无阈值损失', 'tracks Vin · no threshold loss', 'Vin に追随 · しきい値損失なし', 'Vin 추종 · 문턱 손실 없음')
                    : l('C_L 保持 · 输入变化不影响输出', 'held on C_L · input changes ignored', 'C_L で保持 · 入力変化の影響なし', 'C_L 유지 · 입력 변화 무시')}
                </span>
              </div>
            </div>
            <div className="font-mono text-[11px] font-semibold text-ink/55">
              C = {cHigh ? '1' : '0'} · C′ = {cPrimeHigh ? '1' : '0'}
            </div>
          </div>
          <div className="flex items-center gap-3 border-t border-ink/[0.07] bg-white/45 px-4 py-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">Vout</span>
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-ink/10">
              <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(out / VDD) * 100}%`, background: cHigh ? TEAL : AMBER_LINE }} />
            </div>
            <span className="w-16 text-right font-mono text-[11px] font-bold" style={{ color: outLabelColor }}>{out.toFixed(2)} V</span>
          </div>
        </LabFrame>

        <div className="lab-panel flex flex-col gap-3.5 p-4 sm:p-5 lg:col-span-5">
          <div className="eyebrow">{l('控制与阈值', 'CONTROLS & THRESHOLDS', '制御としきい値', '제어와 문턱 전압')}</div>

          <div>
            <div className="lab-control-label mb-1.5">
              <span>{l('控制电压 C（驱动 NMOS 栅极）', 'Control voltage C (NMOS gate)', '制御電圧 C（NMOS ゲート駆動）', '제어 전압 C(NMOS 게이트 구동)')}</span>
            </div>
            <div className={cn(clockOn && 'pointer-events-none opacity-45')}>
              <Segmented
                options={[
                  { value: 0, label: l('C = 0 V · 断开', 'C = 0 V · OFF', 'C = 0 V · OFF', 'C = 0 V · OFF') },
                  { value: 5, label: l('C = 5 V · 闭合', 'C = 5 V · ON', 'C = 5 V · ON', 'C = 5 V · ON') },
                ]}
                value={vcManual}
                onChange={(v) => setVcManual(v === 5 ? 5 : 0)}
                size="sm"
              />
            </div>
          </div>

          <Toggle
            checked={clockOn}
            onChange={setClockOn}
            label={l('互补时钟：C 自动交替，C′ = C̄', 'Complementary clocks: C alternates, C′ = C̄', '相補クロック：C が自動交替、C′ = C̄', '상보 클럭: C 자동 교대, C′ = C̄')}
            onLabel="CLK"
            offLabel="MAN"
            tone="teal"
          />

          {clockOn ? (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-current/20 bg-current-soft/60 px-3 py-2.5 text-[11.5px] leading-relaxed text-current-dark">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-2.5 py-1 font-mono text-[11px] font-bold">
                <span className={cn('h-2 w-2 rounded-full', cHigh ? 'bg-current' : 'bg-ink/20')} />
                C = {cHigh ? '5 V' : '0 V'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-2.5 py-1 font-mono text-[11px] font-bold">
                <span className={cn('h-2 w-2 rounded-full', cPrimeHigh ? 'bg-signal' : 'bg-ink/20')} />
                C′ = {cPrimeHigh ? '5 V' : '0 V'}
              </span>
              <span>
                {l(
                  '时钟自动切换采样（跟随）与保持（高阻）——这就是采样保持 / 模拟开关的基本工作方式。',
                  'The clock alternates between track (ON) and hold (high-Z) — the basic action of a sample-and-hold / analog switch.',
                  'クロックがサンプル（追随）とホールド（ハイインピーダンス）を交互に切り替えます。これがサンプル＆ホールド／アナログスイッチの基本動作です。',
                  '클럭이 샘플(추종)과 홀드(하이 임피던스)를 번갈아 전환합니다. 이것이 샘플 앤 홀드/아날로그 스위치의 기본 동작입니다.',
                )}
              </span>
            </div>
          ) : (
            <div className="rounded-xl border border-ink/[0.08] bg-white/60 px-3 py-2.5 text-[11.5px] leading-relaxed text-ink/60">
              {l(
                '打开“互补时钟”可让 C 与 C′ 自动反相交替，观察输出在“跟随 Vin”与“高阻保持”之间切换。',
                'Turn on “complementary clocks” to let C and C′ alternate automatically and watch the output switch between tracking Vin and holding in high-Z.',
                '「相補クロック」をオンにすると C と C′ が自動的に反相交替し、出力が Vin への追随とハイインピーダンス保持の間で切り替わる様子を観察できます。',
                '‘상보 클럭’을 켜면 C와 C′가 자동으로 반대로 교대하며 출력이 Vin 추종과 하이 임피던스 홀드 사이를 오가는 모습을 볼 수 있습니다.',
              )}
            </div>
          )}

          <Slider
            label={l('输入电压 Vin', 'Input voltage Vin', '入力電圧 Vin', '입력 전압 Vin')}
            value={vin}
            min={0}
            max={5}
            step={0.05}
            unit="V"
            digits={2}
            color="signal"
            onChange={setVin}
            hint={`NMOS ${l('导通上限', 'limit', '上限', '상한')} ${nLimit.toFixed(2)} V`}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <Slider
              label="VTN"
              value={vtn}
              min={0.4}
              max={2}
              step={0.05}
              unit="V"
              digits={2}
              color="teal"
              onChange={setVtn}
              hint="NMOS"
            />
            <Slider
              label="|VTP|"
              value={vtp}
              min={0.4}
              max={2}
              step={0.05}
              unit="V"
              digits={2}
              color="logic"
              onChange={setVtp}
              hint="PMOS"
            />
          </div>

          {/* conduction ranges */}
          <div className="rounded-xl border border-ink/[0.08] bg-white/65 p-3.5">
            <div className="lab-control-label mb-2.5">
              <span>{l('导通范围（C = 1 时各管能通过的范围）', 'Conduction ranges (what each FET passes with C = 1)', '導通範囲（C = 1 で各 FET が通せる範囲）', '도통 범위(C = 1일 때 각 FET가 통과시키는 범위)')}</span>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="w-11 shrink-0 font-mono text-[10.5px] font-bold text-ink/70">NMOS</span>
                <div className="relative h-5 flex-1 rounded-full bg-ink/[0.07]">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full transition-all"
                    style={{ width: `${nmosRange}%`, background: cHigh && nOn ? TEAL : '#c3ccd4' }}
                  />
                  <span
                    className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                    style={{ left: `${nPct}%`, background: SIGNAL }}
                  />
                </div>
                <span className="w-[92px] shrink-0 text-right font-mono text-[10px] font-semibold text-ink/60">0 … {nLimit.toFixed(2)} V</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-11 shrink-0 font-mono text-[10.5px] font-bold text-ink/70">PMOS</span>
                <div className="relative h-5 flex-1 rounded-full bg-ink/[0.07]">
                  <div
                    className="absolute inset-y-0 rounded-full transition-all"
                    style={{ left: `${pmosLeft}%`, width: `${pmosRange}%`, background: cHigh && pOn ? TEAL : '#c3ccd4' }}
                  />
                  <span
                    className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                    style={{ left: `${nPct}%`, background: SIGNAL }}
                  />
                </div>
                <span className="w-[92px] shrink-0 text-right font-mono text-[10px] font-semibold text-ink/60">{pLimit.toFixed(2)} … 5.00 V</span>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[9px] text-ink/40">
              <span>0 V</span>
              <span>{l('● = 当前 Vin', '● = current Vin', '● = 現在の Vin', '● = 현재 Vin')}</span>
              <span>5 V</span>
            </div>
          </div>

          {/* live device states */}
          <div className="grid grid-cols-2 gap-2">
            <div
              className={cn(
                'rounded-xl border px-3 py-2.5 transition-colors',
                nOn ? 'border-current/25 bg-current-soft/70' : 'border-ink/10 bg-white/60',
              )}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[11px] font-bold text-ink">NMOS</span>
                <StatusPill tone={nOn ? 'good' : 'neutral'} className="px-2 py-0.5 text-[10px]">
                  {nOn ? l('导通', 'ON', '導通', '도통') : l('截止', 'OFF', '遮断', '차단')}
                </StatusPill>
              </div>
              <div className="mt-1.5 font-mono text-[10.5px] text-ink/60">VGS = {vgsN.toFixed(2)} V</div>
              <div className="font-mono text-[10px] text-ink/45">{nOn ? l('VGS > VTN → 线性区（开关）', 'VGS > VTN → triode switch', 'VGS > VTN → 線形領域（スイッチ）', 'VGS > VTN → 선형 영역(스위치)') : `VGS ≤ VTN = ${vtn.toFixed(2)} V`}</div>
            </div>
            <div
              className={cn(
                'rounded-xl border px-3 py-2.5 transition-colors',
                pOn ? 'border-current/25 bg-current-soft/70' : 'border-ink/10 bg-white/60',
              )}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[11px] font-bold text-ink">PMOS</span>
                <StatusPill tone={pOn ? 'good' : 'neutral'} className="px-2 py-0.5 text-[10px]">
                  {pOn ? l('导通', 'ON', '導通', '도통') : l('截止', 'OFF', '遮断', '차단')}
                </StatusPill>
              </div>
              <div className="mt-1.5 font-mono text-[10.5px] text-ink/60">VSG = {vsgP.toFixed(2)} V</div>
              <div className="font-mono text-[10px] text-ink/45">{pOn ? l('VSG > |VTP| → 线性区（开关）', 'VSG > |VTP| → triode switch', 'VSG > |VTP| → 線形領域（スイッチ）', 'VSG > |VTP| → 선형 영역(스위치)') : `VSG ≤ |VTP| = ${vtp.toFixed(2)} V`}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: transfer plot | why single FET fails */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lab-panel p-4 sm:p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="eyebrow">{l('电压传输特性 Vout–Vin', 'VOLTAGE TRANSFER Vout vs Vin', '電圧伝達特性 Vout–Vin', '전압 전달 특성 Vout–Vin')}</div>
            <StatusPill tone={cHigh ? 'good' : 'warn'}>
              {cHigh ? l('C = 1 · 开关闭合', 'C = 1 · closed', 'C = 1 · 閉', 'C = 1 · 닫힘') : l('C = 0 · 开关断开', 'C = 0 · open', 'C = 0 · 開', 'C = 0 · 열림')}
            </StatusPill>
          </div>
          <div className="mt-2">
            <Plot
              xDomain={[-0.25, 5.25]}
              yDomain={[-0.25, 5.25]}
              xTicks={[0, 1, 2, 3, 4, 5]}
              yTicks={[0, 1, 2, 3, 4, 5]}
              xLabel="Vin (V)"
              yLabel="Vout (V)"
              series={plotSeries}
              markers={plotMarkers}
              height={280}
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
            {legendItems.map((it, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65">
                <svg width="22" height="8" viewBox="0 0 22 8" aria-hidden="true">
                  <line x1="1" y1="4" x2="21" y2="4" stroke={it.color} strokeWidth="2.6" strokeLinecap="round" strokeDasharray={it.dashed ? '4 3' : undefined} />
                </svg>
                {it.label}
              </span>
            ))}
          </div>
          <p className="mt-2.5 text-[12px] leading-relaxed text-ink/60">
            {cHigh
              ? l(
                  'C = 1 时 NMOS 与 PMOS 并联导通，两条单管曲线“拼接”成一条完整的 45° 直线：无论 Vin 在 0–5 V 的哪个位置，总有一只管子强导通，Vout 精确跟随 Vin，没有阈值电压损失。',
                  'With C = 1 the NMOS and PMOS conduct in parallel, stitching the two single-FET curves into one full 45° line: for any Vin between 0 and 5 V at least one device is strongly on, so Vout tracks Vin exactly with no threshold loss.',
                  'C = 1 では NMOS と PMOS が並列に導通し、2 本の単管カーブがつながって完全な 45° の直線になります。Vin が 0–5 V のどこにあっても必ずどちらかが強く導通するため、Vout はしきい値損失なしで Vin に正確に追随します。',
                  'C = 1이면 NMOS와 PMOS가 병렬로 도통해 두 단일 소자 곡선이 이어져 완전한 45° 직선이 됩니다. Vin이 0–5 V 어디에 있든 항상 한 소자는 강하게 도통하므로 Vout은 문턱 손실 없이 Vin을 정확히 따라갑니다.',
                )
              : l(
                  'C = 0 时两只管子全部截止，输出与输入之间断开，呈高阻态 (Hi-Z)。负载电容 CL 把断开瞬间的电压记忆下来（琥珀色虚线），所以此时改变 Vin，Vout 仍保持在 V_hold。',
                  'With C = 0 both transistors are cut off: the output is disconnected from the input and sits in high-Z. The load capacitor CL remembers the voltage at the moment of opening (amber dashed line), so Vout stays at V_hold even while Vin moves.',
                  'C = 0 では 2 つのトランジスタがともに遮断され、出力は入力から切り離されてハイインピーダンスになります。負荷容量 CL が開放瞬間の電圧を記憶するため（アンバーの破線）、Vin を変えても Vout は V_hold のままです。',
                  'C = 0이면 두 트랜지스터가 모두 차단되어 출력이 입력에서 분리되고 하이 임피던스가 됩니다. 부하 커패시터 CL이 개방 순간의 전압을 기억하므로(호박색 점선) Vin을 바꿔도 Vout은 V_hold를 유지합니다.',
                )}
          </p>
        </div>

        <div className="lab-panel p-4 sm:p-5 lg:col-span-6">
          <div className="eyebrow">{l('为什么单管不行？', 'WHY A SINGLE FET FAILS', 'なぜ 1 個の FET ではだめか？', '왜 단일 FET로는 안 될까?')}</div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-signal/20 bg-signal-soft/35 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11.5px] font-bold text-ink">{l('只用 NMOS：传 1 变差', 'NMOS only: poor “1”', 'NMOS のみ：1 の伝達が劣化', 'NMOS만: “1” 전달 불량')}</span>
                <span className="rounded-full bg-white/70 px-2 py-0.5 font-mono text-[10px] font-bold text-signal-dark">VDD − VTN</span>
              </div>
              <div className="mt-1.5">
                <MiniPassPlot kind="n" vtn={vtn} vtp={vtp} l={l} />
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/65">
                {l(
                  `NMOS 传 0 很好（Vout = 0 V），但传 1 时源极电位升高使 VGS 减小：当 Vin 升到 VDD − VTN = ${nLimit.toFixed(2)} V 时 VGS = VTN，沟道夹断，输出最高只能到 ${nLimit.toFixed(2)} V，造成高电平阈值损失。`,
                  `An NMOS passes 0 well (Vout = 0 V), but when passing 1 its source rises and VGS shrinks. At Vin = VDD − VTN = ${nLimit.toFixed(2)} V, VGS reaches VTN and the channel pinches off, so the output tops out at ${nLimit.toFixed(2)} V — a HIGH-level threshold loss.`,
                  `NMOS は 0 の伝達は良好（Vout = 0 V）ですが、1 を伝えるときはソース电位が上がって VGS が減ります。Vin が VDD − VTN = ${nLimit.toFixed(2)} V に達すると VGS = VTN となってチャネルがピンチオフし、出力は ${nLimit.toFixed(2)} V 止まりとなり、HIGH レベルのしきい値損失が生じます。`,
                  `NMOS는 0 전달은 좋지만(Vout = 0 V), 1을 전달할 때 소스 전위가 올라가 VGS가 줄어듭니다. Vin이 VDD − VTN = ${nLimit.toFixed(2)} V가 되면 VGS = VTN이 되어 채널이 핀치오프되고 출력은 ${nLimit.toFixed(2)} V까지만 올라가 HIGH 레벨 문턱 손실이 생깁니다.`,
                )}
              </p>
            </div>
            <div className="rounded-xl border border-logic/20 bg-logic-soft/35 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11.5px] font-bold text-ink">{l('只用 PMOS：传 0 变差', 'PMOS only: poor “0”', 'PMOS のみ：0 の伝達が劣化', 'PMOS만: “0” 전달 불량')}</span>
                <span className="rounded-full bg-white/70 px-2 py-0.5 font-mono text-[10px] font-bold text-logic-dark">|VTP|</span>
              </div>
              <div className="mt-1.5">
                <MiniPassPlot kind="p" vtn={vtn} vtp={vtp} l={l} />
              </div>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink/65">
                {l(
                  `PMOS 传 1 很好（可达 VDD），但传 0 时源极电位降低使 VSG 减小：当 Vin 降到 |VTP| = ${pLimit.toFixed(2)} V 时 VSG = |VTP|，沟道夹断，输出最低只能到 ${pLimit.toFixed(2)} V，造成低电平阈值损失。`,
                  `A PMOS passes 1 well (all the way to VDD), but when passing 0 its source falls and VSG shrinks. At Vin = |VTP| = ${pLimit.toFixed(2)} V, VSG reaches |VTP| and the channel pinches off, so the output stops at ${pLimit.toFixed(2)} V — a LOW-level threshold loss.`,
                  `PMOS は 1 の伝達は良好（VDD まで到達）ですが、0 を伝えるときはソース電位が下がって VSG が減ります。Vin が |VTP| = ${pLimit.toFixed(2)} V まで下がると VSG = |VTP| となってチャネルがピンチオフし、出力は ${pLimit.toFixed(2)} V 止まりとなり、LOW レベルのしきい値損失が生じます。`,
                  `PMOS는 1 전달은 좋지만(VDD까지 도달), 0을 전달할 때 소스 전위가 내려가 VSG가 줄어듭니다. Vin이 |VTP| = ${pLimit.toFixed(2)} V까지 내려가면 VSG = |VTP|가 되어 채널이 핀치오프되고 출력은 ${pLimit.toFixed(2)} V에서 멈춰 LOW 레벨 문턱 손실이 생깁니다.`,
                )}
              </p>
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-current/20 bg-current-soft/55 px-3.5 py-3 text-[12px] leading-relaxed text-current-dark">
            <span className="font-bold">{l('合起来就完美：', 'Together they are ideal: ', '組み合わせれば完璧：', '합치면 완벽: ')}</span>
            {l(
              `NMOS 负责把低电平一直传到 0 V（Vin < ${nLimit.toFixed(2)} V 时导通），PMOS 负责把高电平一直传到 5 V（Vin > ${pLimit.toFixed(2)} V 时导通）。在重叠区 ${pLimit.toFixed(2)}–${nLimit.toFixed(2)} V 两管同时导通，导通电阻更低、更平坦，因此 CMOS 传输门可以轨到轨 (rail-to-rail) 传输。`,
              `the NMOS carries the low side all the way to 0 V (on for Vin < ${nLimit.toFixed(2)} V) while the PMOS carries the high side to 5 V (on for Vin > ${pLimit.toFixed(2)} V). In the overlap ${pLimit.toFixed(2)}–${nLimit.toFixed(2)} V both conduct, giving lower, flatter on-resistance — so the CMOS transmission gate is rail-to-rail.`,
              `NMOS が低電位側を 0 V まで伝え（Vin < ${nLimit.toFixed(2)} V で導通）、PMOS が高電位側を 5 V まで伝えます（Vin > ${pLimit.toFixed(2)} V で導通）。重なり領域 ${pLimit.toFixed(2)}–${nLimit.toFixed(2)} V では両方が導通し、オン抵抗がより低く平坦になるため、CMOS トランスミッションゲートはレールツー・レール伝送ができます。`,
              `NMOS가 저전압 쪽을 0 V까지 전달하고(Vin < ${nLimit.toFixed(2)} V에서 도통), PMOS가 고전압 쪽을 5 V까지 전달합니다(Vin > ${pLimit.toFixed(2)} V에서 도통). 겹치는 영역 ${pLimit.toFixed(2)}–${nLimit.toFixed(2)} V에서는 둘 다 도통해 온 저항이 더 낮고 평탄해지므로 CMOS 전송 게이트는 레일 투 레일 전송이 가능합니다.`,
            )}
          </div>
        </div>
      </div>

      {/* Row 3: notes */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="lab-panel p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: TEAL }} />
            <h4 className="font-display text-[15px] font-bold text-ink">{l('截止 / 线性区 / 饱和区', 'Cut-off / triode / saturation', '遮断 / 線形領域 / 飽和領域', '차단 / 선형 영역 / 포화 영역')}</h4>
          </div>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-ink/65">
            <li>
              <span className="font-semibold text-ink/80">{l('截止：', 'Cut-off: ', '遮断：', '차단: ')}</span>
              {l('NMOS 的 VGS ≤ VTN，或 PMOS 的 VSG ≤ |VTP|，没有导电沟道，相当于开关断开。', 'VGS ≤ VTN for the NMOS, or VSG ≤ |VTP| for the PMOS — no channel, the switch is open.', 'NMOS では VGS ≤ VTN、PMOS では VSG ≤ |VTP| で導電チャネルがなく、スイッチは開いた状態です。', 'NMOS는 VGS ≤ VTN, PMOS는 VSG ≤ |VTP|로 전도 채널이 없어 스위치가 열린 상태입니다.')}
            </li>
            <li>
              <span className="font-semibold text-ink/80">{l('线性区（可变电阻区）：', 'Triode (linear) region: ', '線形領域（可変抵抗領域）：', '선형(가변 저항) 영역: ')}</span>
              {l('VGS > VTN 且 VDS < VGS − VTN。传输门稳态导通时 VDS ≈ 0，所以两管都工作在线性区，像一只低阻值电阻。', 'VGS > VTN and VDS < VGS − VTN. A conducting TG settles with VDS ≈ 0, so both FETs act as small resistors.', 'VGS > VTN かつ VDS < VGS − VTN。導通した TG は VDS ≈ 0 に落ち着くため、両 FET は小さな抵抗として働きます。', 'VGS > VTN이고 VDS < VGS − VTN. 도통한 TG는 VDS ≈ 0으로 안정되므로 두 FET가 작은 저항처럼 동작합니다.')}
            </li>
            <li>
              <span className="font-semibold text-ink/80">{l('饱和区：', 'Saturation: ', '飽和領域：', '포화 영역: ')}</span>
              {l('VDS ≥ VGS − VTN。只在开关瞬间对电容充放电、VDS 较大时短暂出现；稳态后 VDS 变小，回到线性区。', 'VDS ≥ VGS − VTN. It only appears briefly at the switching instant while a capacitor charges and VDS is large; once settled, the device returns to triode.', 'VDS ≥ VGS − VTN。スイッチ切替直後に容量を充電している VDS が大きい間だけ一時的に現れ、定常状態では VDS が小さくなり線形領域に戻ります。', 'VDS ≥ VGS − VTN. 스위칭 순간 커패시터를 충전하며 VDS가 클 때만 잠깐 나타나고, 안정되면 VDS가 작아져 선형 영역으로 돌아갑니다.')}
            </li>
          </ul>
        </div>
        <div className="lab-panel p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: SIGNAL }} />
            <h4 className="font-display text-[15px] font-bold text-ink">{l('典型应用', 'Typical applications', '主な応用', '대표 응용')}</h4>
          </div>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-ink/65">
            <li>• {l('模拟多路选择器 (Analog MUX)：多路模拟信号分时切换到同一个 ADC。', 'Analog multiplexers: route several analog signals to one ADC one at a time.', 'アナログマルチプレクサ：複数のアナログ信号を 1 つの ADC へ時分割で切り替えます。', '아날로그 멀티플렉서: 여러 아날로그 신호를 하나의 ADC로 시분할 전환합니다.')}</li>
            <li>• {l('采样保持电路 (S/H)：C = 1 采样、C = 0 保持，是 ADC 的前级。', 'Sample-and-hold: sample with C = 1, hold with C = 0 — the front end of an ADC.', 'サンプル＆ホールド：C = 1 でサンプル、C = 0 でホールド。ADC の前段です。', '샘플 앤 홀드: C = 1에서 샘플, C = 0에서 홀드 — ADC의 전단입니다.')}</li>
            <li>• {l('开关电容电路、斩波放大器、D 触发器的主从锁存通路（传输门逻辑）。', 'Switched-capacitor circuits, chopper amplifiers and the master–slave paths inside D flip-flops (pass-transistor logic).', 'スイッチトキャパシタ回路、チョッパアンプ、D フリップフロップ内部のマスター・スレーブ経路（パストランジスタ論理）。', '스위치드 커패시터 회로, 쵸퍼 증폭기, D 플립플롭 내부의 마스터-슬레이브 경로(패스 트랜지스터 논리).')}</li>
            <li>• {l('模拟开关芯片（如 74HC4066、CD4051）内部的核心单元。', 'The core cell inside analog switch ICs such as 74HC4066 and CD4051.', '74HC4066 や CD4051 などのアナログスイッチ IC の中核セルです。', '74HC4066, CD4051 같은 아날로그 스위치 IC의 핵심 셀입니다.')}</li>
          </ul>
        </div>
        <div className="lab-panel p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: LOGIC }} />
            <h4 className="font-display text-[15px] font-bold text-ink">{l('互补时钟与工程注意', 'Clock details & practical notes', '相補クロックと実務上の注意', '상보 클럭과 실무 주의')}</h4>
          </div>
          <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-ink/65">
            <li>• {l('C 与 C′ 必须严格互补：若两管同时截止，输出浮空；若同时导通且驱动冲突，则失去开关意义。', 'C and C′ must be truly complementary: both off leaves the output floating; both on with conflicting drives defeats the switch.', 'C と C′ は厳密に相補である必要があります。両方 OFF なら出力は浮遊し、両方 ON で駆動が衝突するとスイッチの意味をなしません。', 'C와 C′는 엄격히 상보여야 합니다. 둘 다 꺼지면 출력이 부유하고, 둘 다 켜져 구동이 충돌하면 스위치 의미가 없습니다.')}</li>
            <li>• {l('高阻态并非“输出 0 V”：断开后输出电压由 CL 保持，若 CL 漏电则会慢慢漂移。', 'High-Z is not “0 V”: after opening, the output voltage is held by CL and slowly drifts if CL leaks.', 'ハイインピーダンスは「0 V 出力」ではありません。開放後の出力電圧は CL に保持され、CL が漏れれば徐々にドリフトします。', '하이 임피던스는 “0 V 출력”이 아닙니다. 개방 후 출력 전압은 CL이 유지하며, CL에 누설이 있으면 서서히 드리프트합니다.')}</li>
            <li>• {l('实际电路还要考虑导通电阻 Ron 随 Vin 变化、电荷注入与时钟馈通；精密采样常用互补开关加虚设管 (dummy) 抵消。', 'Real designs also watch Ron variation with Vin, charge injection and clock feedthrough; precision samplers add dummy switches to cancel them.', '実回路では Vin による Ron の変動、電荷注入、クロックフィードスルーも考慮します。高精度サンプラではダミースイッチで打ち消します。', '실제 회로에서는 Vin에 따른 Ron 변화, 전하 주입, 클럭 피드스루도 고려해야 하며, 정밀 샘플러는 더미 스위치로 상쇄합니다.')}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TransmissionGateLab;
