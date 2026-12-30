import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { useL } from '../i18n/LanguageContext';
import { BitButton, LabFrame, Segmented, StatusPill, Toggle } from '../components/lab/ui';
import { cn } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* TriStateLab — two tri-state buffers sharing one data bus.           */
/* Optional config: { a?: boolean, b?: boolean, enA?: boolean, enB?: boolean } */
/* ------------------------------------------------------------------ */

const INK = '#0c1a26';
const WIRE = '#233746';
const SIGNAL = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const AMBER = '#c98a12';
const AMBER_LINE = '#e8a520';
const RED = '#d22d1e';
const LOW_COLOR = '#3f5d73';
const OFF_WIRE = '#c9c2b3';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

type BusState = 'high' | 'low' | 'float' | 'conflict';
type Scenario = 'a' | 'b' | 'float' | 'same' | 'conflict';

function boolCfg(v: unknown, fallback: boolean): boolean {
  return typeof v === 'boolean' ? v : fallback;
}

function Flow({ d, width = 2.4, color = '#fffdf8' }: { d: string; width?: number; color?: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="4 20"
      className="animate-dash"
      pointerEvents="none"
    />
  );
}

const STATE_STYLE: Record<BusState, { color: string; soft: string; edge: string }> = {
  high: { color: TEAL, soft: '#d9f0ee', edge: 'rgba(11,125,121,0.28)' },
  low: { color: LOW_COLOR, soft: '#e7eef3', edge: 'rgba(63,93,115,0.28)' },
  float: { color: AMBER, soft: '#fcf0cf', edge: 'rgba(201,138,18,0.3)' },
  conflict: { color: RED, soft: '#fde5df', edge: 'rgba(210,45,30,0.32)' },
};

export function TriStateLab({ config }: LabProps) {
  const l = useL();

  const [a, setA] = useState(() => boolCfg(config?.a, true));
  const [b, setB] = useState(() => boolCfg(config?.b, false));
  const [enA, setEnA] = useState(() => boolCfg(config?.enA, true));
  const [enB, setEnB] = useState(() => boolCfg(config?.enB, false));

  const drvA: '0' | '1' | 'Z' = enA ? (a ? '1' : '0') : 'Z';
  const drvB: '0' | '1' | 'Z' = enB ? (b ? '1' : '0') : 'Z';

  let state: BusState;
  if (!enA && !enB) state = 'float';
  else if (enA && enB && a !== b) state = 'conflict';
  else if (enA && !enB) state = a ? 'high' : 'low';
  else if (!enA && enB) state = b ? 'high' : 'low';
  else state = a ? 'high' : 'low'; // both enabled, same data

  const bothSame = enA && enB && a === b;
  const st = STATE_STYLE[state];
  const busText = state === 'float' ? 'Hi-Z' : state === 'conflict' ? 'X' : state === 'high' ? '1' : '0';
  const scenario: Scenario = state === 'float' ? 'float' : state === 'conflict' ? 'conflict' : enA && !enB ? 'a' : !enA && enB ? 'b' : 'same';

  const reset = () => {
    setA(true);
    setB(false);
    setEnA(true);
    setEnB(false);
  };

  const applyScenario = (s: Scenario) => {
    switch (s) {
      case 'a':
        setA(true);
        setB(false);
        setEnA(true);
        setEnB(false);
        break;
      case 'b':
        setA(false);
        setB(true);
        setEnA(false);
        setEnB(true);
        break;
      case 'float':
        setEnA(false);
        setEnB(false);
        break;
      case 'same':
        setA(true);
        setB(true);
        setEnA(true);
        setEnB(true);
        break;
      case 'conflict':
        setA(true);
        setB(false);
        setEnA(true);
        setEnB(true);
        break;
    }
  };

  /* ------------------------------ SVG ------------------------------ */

  const busWire = `M280,195 H590`;
  const branchA = `M202,116 H280 V195`;
  const branchB = `M202,270 H280 V195`;
  const aDriving = enA;
  const bDriving = enB;
  const aCol = aDriving ? (state === 'conflict' ? RED : SIGNAL) : OFF_WIRE;
  const bCol = bDriving ? (state === 'conflict' ? RED : LOGIC) : OFF_WIRE;
  const busColor = st.color;

  const ledFill =
    state === 'high'
      ? TEAL
      : state === 'low'
        ? LOW_COLOR
        : state === 'float'
          ? '#fff7e2'
          : '#fff1ee';
  const ledGlyph = state === 'high' ? '1' : state === 'low' ? '0' : state === 'float' ? 'Z' : '✕';
  const ledGlyphColor = state === 'high' || state === 'low' ? '#ffffff' : state === 'float' ? AMBER : RED;

  const busChipText =
    state === 'high'
      ? l('1 · 高电平（有效数据）', '1 · HIGH (valid data)', '1 · HIGH（有効データ）', '1 · HIGH(유효 데이터)')
      : state === 'low'
        ? l('0 · 低电平（有效数据）', '0 · LOW (valid data)', '0 · LOW（有効データ）', '0 · LOW(유효 데이터)')
        : state === 'float'
          ? l('Hi-Z · 高阻悬空', 'Hi-Z · floating', 'Hi-Z · ハイインピーダンス', 'Hi-Z · 부유')
          : l('X · 冲突 / 发热', 'X · contention / burn', 'X · 衝突 / 発熱', 'X · 충돌 / 발열');

  const driverLine =
    state === 'float'
      ? l('没有驱动器，总线悬空', 'No driver — the bus floats', 'ドライバなし（バスは浮遊）', '드라이버 없음 — 버스 부유')
      : state === 'conflict'
        ? l('A 推高、B 拉低（或相反）→ 直通大电流', 'A high + B low (or vice versa) → short-circuit current', 'A が HIGH、B が LOW（または逆）→ 貫通大電流', 'A HIGH + B LOW(또는 반대) → 관통 대전류')
        : bothSame
          ? l('两个缓冲器输出相同电平 · 逻辑正常', 'Both buffers output the same level · logic OK', '両バッファが同じレベルを出力 · 論理は正常', '두 버퍼가 같은 레벨 출력 · 논리 정상')
          : enA
            ? l('Buffer A 驱动总线', 'Buffer A drives the bus', 'バッファ A がバスを駆動', '버퍼 A가 버스 구동')
            : l('Buffer B 驱动总线', 'Buffer B drives the bus', 'バッファ B がバスを駆動', '버퍼 B가 버스 구동');

  const ledValueText = state === 'float' ? 'Y = Z' : state === 'conflict' ? 'Y = X' : `Y = ${state === 'high' ? 1 : 0}`;
  const ledSubText =
    state === 'float'
      ? l('悬空', 'floating', '浮遊', '부유')
      : state === 'conflict'
        ? l('冲突 · 发热', 'burn risk', '発熱', '발열')
        : state === 'high'
          ? l('高电平', 'HIGH', 'HIGH', 'HIGH')
          : l('低电平', 'LOW', 'LOW', 'LOW');

  const schematic = (
    <svg viewBox="0 0 680 420" className="mx-auto h-auto w-full min-w-[600px] max-w-[760px]" role="img" aria-label="Tri-state buffers on a shared bus">
      <defs>
        <filter id="tri-led-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ---------- Buffer A ---------- */}
      <path d={`M22,116 H118`} fill="none" stroke={a ? SIGNAL : '#9aa6b0'} strokeWidth={a ? 2.8 : 2.2} strokeLinecap="round" />
      <circle cx={22} cy={116} r={4.5} fill={a ? SIGNAL : '#fffdf8'} stroke={a ? SIGNAL : '#8f9aa3'} strokeWidth={2} />
      <text x={22} y={98} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>
        A<tspan fill={a ? SIGNAL : '#7b8794'}> = {a ? 1 : 0}</tspan>
      </text>
      <path d="M118,74 L118,158 L202,116 Z" fill={enA ? '#fde6dc' : '#f7f4ed'} stroke={enA ? SIGNAL : '#9aa6b0'} strokeWidth={2.4} strokeLinejoin="round" />
      <text x={138} y={121} textAnchor="middle" fontSize={13} fontWeight={700} fontFamily={MONO} fill={enA ? SIGNAL : '#9aa6b0'}>A</text>
      {/* EN_A (top, active high — no bubble) */}
      <path d={`M150,91 V40`} fill="none" stroke={enA ? SIGNAL : '#b3aca0'} strokeWidth={2.2} strokeLinecap="round" strokeDasharray={enA ? undefined : '3 5'} />
      <circle cx={150} cy={40} r={3.6} fill={enA ? SIGNAL : '#fffdf8'} stroke={enA ? SIGNAL : '#9aa6b0'} strokeWidth={2} />
      <text x={150} y={27} textAnchor="middle" fontSize={11} fontWeight={700} fontFamily={MONO} fill={enA ? SIGNAL : '#7b8794'}>
        EN_A = {enA ? 1 : 0}
      </text>
      <text x={160} y={177} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={enA ? SIGNAL : AMBER}>
        {enA ? l('推挽驱动', 'driving (push-pull)', 'プッシュプル駆動', '푸시풀 구동') : l('高阻 Hi-Z', 'high-Z', 'ハイインピーダンス', '하이 임피던스')}
      </text>

      {/* ---------- Buffer B ---------- */}
      <path d={`M22,270 H118`} fill="none" stroke={b ? LOGIC : '#9aa6b0'} strokeWidth={b ? 2.8 : 2.2} strokeLinecap="round" />
      <circle cx={22} cy={270} r={4.5} fill={b ? LOGIC : '#fffdf8'} stroke={b ? LOGIC : '#8f9aa3'} strokeWidth={2} />
      <text x={22} y={252} fontSize={11.5} fontWeight={700} fontFamily={MONO} fill={INK}>
        B<tspan fill={b ? LOGIC : '#7b8794'}> = {b ? 1 : 0}</tspan>
      </text>
      <path d="M118,228 L118,312 L202,270 Z" fill={enB ? '#e3e8fc' : '#f7f4ed'} stroke={enB ? LOGIC : '#9aa6b0'} strokeWidth={2.4} strokeLinejoin="round" />
      <text x={138} y={275} textAnchor="middle" fontSize={13} fontWeight={700} fontFamily={MONO} fill={enB ? LOGIC : '#9aa6b0'}>B</text>
      {/* EN_B (bottom, active high — no bubble) */}
      <path d={`M150,296 V352`} fill="none" stroke={enB ? LOGIC : '#b3aca0'} strokeWidth={2.2} strokeLinecap="round" strokeDasharray={enB ? undefined : '3 5'} />
      <circle cx={150} cy={352} r={3.6} fill={enB ? LOGIC : '#fffdf8'} stroke={enB ? LOGIC : '#9aa6b0'} strokeWidth={2} />
      <text x={150} y={373} textAnchor="middle" fontSize={11} fontWeight={700} fontFamily={MONO} fill={enB ? LOGIC : '#7b8794'}>
        EN_B = {enB ? 1 : 0}
      </text>
      <text x={160} y={218} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={enB ? LOGIC : AMBER}>
        {enB ? l('推挽驱动', 'driving (push-pull)', 'プッシュプル駆動', '푸시풀 구동') : l('高阻 Hi-Z', 'high-Z', 'ハイインピーダンス', '하이 임피던스')}
      </text>

      {/* ---------- branch wires to the shared bus ---------- */}
      {aDriving && <path d={branchA} fill="none" stroke={aCol} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.16} />}
      <path d={branchA} fill="none" stroke={aCol} strokeWidth={aDriving ? 3.2 : 2.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={aDriving ? undefined : '3 6'} />
      {aDriving && <Flow d={branchA} />}

      {bDriving && <path d={branchB} fill="none" stroke={bCol} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.16} />}
      <path d={branchB} fill="none" stroke={bCol} strokeWidth={bDriving ? 3.2 : 2.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={bDriving ? undefined : '3 6'} />
      {bDriving && <Flow d={branchB} />}

      {/* ---------- shared bus ---------- */}
      {state === 'conflict' && (
        <g>
          <circle cx={280} cy={195} r={22} fill={RED} opacity={0.14} className="animate-pulse-soft" />
          <circle cx={606} cy={195} r={34} fill="none" stroke={RED} strokeWidth={2} opacity={0.4} className="animate-pulse-soft" />
        </g>
      )}
      {state === 'float' ? (
        <path d={busWire} fill="none" stroke={AMBER_LINE} strokeWidth={5} strokeLinecap="round" strokeDasharray="10 9" className="animate-pulse-soft" />
      ) : (
        <>
          <path d={busWire} fill="none" stroke={busColor} strokeWidth={11} strokeLinecap="round" opacity={0.14} />
          <path d={busWire} fill="none" stroke={busColor} strokeWidth={5.5} strokeLinecap="round" />
          {state === 'conflict' ? <Flow d={`M590,195 H280`} width={2.6} /> : <Flow d={busWire} width={2.4} />}
        </>
      )}
      {/* junction */}
      {state === 'conflict' && <circle cx={280} cy={195} r={13} fill={RED} opacity={0.25} className="animate-pulse-soft" />}
      <circle cx={280} cy={195} r={5} fill={state === 'float' ? AMBER_LINE : busColor} stroke="#fffdf8" strokeWidth={1.6} />

      {/* bus state chip */}
      <rect x={332} y={158} width={200} height={26} rx={13} fill={st.soft} stroke={st.edge} strokeWidth={1.2} />
      <text x={432} y={175} textAnchor="middle" fontSize={11} fontWeight={700} fill={st.color}>
        {busChipText}
      </text>
      <text x={432} y={221} textAnchor="middle" fontSize={10} fontWeight={600} fill="#4f6272">
        {driverLine}
      </text>
      <text x={432} y={139} textAnchor="middle" fontSize={9.5} fontWeight={700} fontFamily={MONO} fill="#8a94a0" letterSpacing="0.12em">BUS</text>

      {/* ---------- output LED ---------- */}
      <text x={606} y={160} textAnchor="middle" fontSize={12} fontWeight={700} fontFamily={MONO} fill={INK}>Y</text>
      {(state === 'high' || state === 'conflict') && (
        <circle cx={606} cy={195} r={22} fill={state === 'conflict' ? RED : TEAL} opacity={0.25} filter="url(#tri-led-glow)" className="animate-pulse-soft" />
      )}
      <circle
        cx={606}
        cy={195}
        r={15}
        fill={ledFill}
        stroke={busColor}
        strokeWidth={state === 'float' ? 2.6 : 2.2}
        strokeDasharray={state === 'float' ? '4 4' : undefined}
      />
      <text x={606} y={200} textAnchor="middle" fontSize={state === 'float' ? 13 : 14} fontWeight={700} fontFamily={MONO} fill={ledGlyphColor}>
        {ledGlyph}
      </text>
      <text x={606} y={234} textAnchor="middle" fontSize={12.5} fontWeight={700} fontFamily={MONO} fill={busColor}>
        {ledValueText}
      </text>
      <text x={606} y={251} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={busColor}>
        {ledSubText}
      </text>

      {/* footnote */}
      <text x={22} y={402} fontSize={9.5} fontWeight={600} fill="#7b8794">
        {l(
          '使能端无反相泡 → 高电平有效：EN = 1 时驱动，EN = 0 时高阻 (Hi-Z)',
          'No bubble on EN → active-high: drives when EN = 1, high-Z when EN = 0',
          'EN にバブルなし → ハイアクティブ：EN = 1 で駆動、EN = 0 でハイインピーダンス',
          'EN에 버블 없음 → 액티브 하이: EN = 1이면 구동, EN = 0이면 하이 임피던스',
        )}
      </text>
    </svg>
  );

  /* ---------------------------- timing SVG ---------------------------- */

  const timingSvg = (
    <svg viewBox="0 0 440 276" className="mx-auto h-auto w-full min-w-[360px] max-w-[560px]" role="img" aria-label="Break-before-make dead-time timing diagram">
      {/* ---------------- top: with dead time ---------------- */}
      <text x={10} y={14} fontSize={11} fontWeight={700} fill={TEAL}>
        {l('✓ 先断后通（有死区）', '✓ Break-before-make (with dead time)', '✓ ブレーク・ビフォー・メイク（デッドタイムあり）', '✓ 브레이크-비포-메이크(데드타임 있음)')}
      </text>
      <text x={10} y={42} fontSize={10} fontWeight={700} fontFamily={MONO} fill="#4f6272">EN_A</text>
      <text x={10} y={72} fontSize={10} fontWeight={700} fontFamily={MONO} fill="#4f6272">EN_B</text>
      <text x={10} y={104} fontSize={10} fontWeight={700} fontFamily={MONO} fill="#4f6272">BUS</text>

      {/* guides */}
      <line x1={196} y1={26} x2={196} y2={126} stroke={AMBER_LINE} strokeWidth={1.2} strokeDasharray="3 4" />
      <line x1={222} y1={56} x2={222} y2={126} stroke={AMBER_LINE} strokeWidth={1.2} strokeDasharray="3 4" />

      {/* EN_A: rises at 108, falls at 196 */}
      <path d="M62,50 H108 V34 H196 V50 H428" fill="none" stroke={SIGNAL} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
      {/* EN_B: rises at 222 */}
      <path d="M62,80 H222 V64 H428" fill="none" stroke={LOGIC} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
      {/* BUS */}
      <line x1={108} y1={104} x2={196} y2={104} stroke={TEAL} strokeWidth={4.4} strokeLinecap="round" />
      <line x1={196} y1={104} x2={222} y2={104} stroke={AMBER_LINE} strokeWidth={3.6} strokeLinecap="round" strokeDasharray="4 5" />
      <line x1={222} y1={104} x2={428} y2={104} stroke={LOGIC} strokeWidth={4.4} strokeLinecap="round" />
      <Flow d="M108,104 H196" width={1.8} />
      <Flow d="M222,104 H428" width={1.8} />
      {/* dead-time bracket */}
      <path d="M198,113 H220" stroke={AMBER} strokeWidth={1.6} />
      <path d="M198,113 l4,-3 v6 z M220,113 l-4,-3 v6 z" fill={AMBER} />
      <text x={152} y={124} textAnchor="middle" fontSize={9} fontWeight={700} fill={TEAL}>{l('A 驱动', 'A drives', 'A 駆動', 'A 구동')}</text>
      <text x={209} y={124} textAnchor="middle" fontSize={9} fontWeight={700} fill={AMBER}>t_d</text>
      <text x={330} y={124} textAnchor="middle" fontSize={9} fontWeight={700} fill={LOGIC}>{l('B 驱动', 'B drives', 'B 駆動', 'B 구동')}</text>
      <text x={420} y={124} textAnchor="end" fontSize={8.5} fontWeight={600} fill={AMBER}>{l('高阻', 'Hi-Z', 'Hi-Z', 'Hi-Z')}</text>

      {/* divider */}
      <line x1={10} y1={140} x2={430} y2={140} stroke="rgba(12,26,38,0.1)" strokeWidth={1} strokeDasharray="3 4" />

      {/* ---------------- bottom: without dead time ---------------- */}
      <text x={10} y={160} fontSize={11} fontWeight={700} fill={RED}>
        {l('✗ 无死区（使能重叠 → 冲突）', '✗ No dead time (enable overlap → contention)', '✗ デッドタイムなし（重なり → 衝突）', '✗ 데드타임 없음(중복 → 충돌)')}
      </text>
      <rect x={186} y={170} width={50} height={84} rx={5} fill={RED} opacity={0.08} />
      <line x1={188} y1={170} x2={188} y2={258} stroke={RED} strokeWidth={1.1} strokeDasharray="3 4" opacity={0.6} />
      <line x1={234} y1={170} x2={234} y2={258} stroke={RED} strokeWidth={1.1} strokeDasharray="3 4" opacity={0.6} />

      <text x={10} y={188} fontSize={10} fontWeight={700} fontFamily={MONO} fill="#4f6272">EN_A</text>
      <text x={10} y={218} fontSize={10} fontWeight={700} fontFamily={MONO} fill="#4f6272">EN_B</text>
      <text x={10} y={250} fontSize={10} fontWeight={700} fontFamily={MONO} fill="#4f6272">BUS</text>

      {/* EN_A: rises 108, falls 234 */}
      <path d="M62,196 H108 V180 H234 V196 H428" fill="none" stroke={SIGNAL} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
      {/* EN_B: rises 186, stays high */}
      <path d="M62,226 H186 V210 H428" fill="none" stroke={LOGIC} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
      {/* BUS */}
      <line x1={108} y1={250} x2={188} y2={250} stroke={TEAL} strokeWidth={4.4} strokeLinecap="round" />
      <line x1={188} y1={250} x2={234} y2={250} stroke={RED} strokeWidth={5} strokeLinecap="round" />
      <Flow d="M188,250 H234" width={2} />
      <line x1={234} y1={250} x2={428} y2={250} stroke={LOGIC} strokeWidth={4.4} strokeLinecap="round" />
      <Flow d="M234,250 H428" width={1.8} />
      <text x={148} y={270} textAnchor="middle" fontSize={9} fontWeight={700} fill={TEAL}>{l('A 驱动', 'A drives', 'A 駆動', 'A 구동')}</text>
      <text x={211} y={270} textAnchor="middle" fontSize={9} fontWeight={700} fill={RED}>{l('冲突 X', 'X conflict', '衝突 X', '충돌 X')}</text>
      <text x={330} y={270} textAnchor="middle" fontSize={9} fontWeight={700} fill={LOGIC}>{l('B 驱动', 'B drives', 'B 駆動', 'B 구동')}</text>
    </svg>
  );

  /* ------------------------------ UI ------------------------------ */

  const pillTone: 'good' | 'neutral' | 'warn' | 'bad' = state === 'high' ? 'good' : state === 'low' ? 'neutral' : state === 'float' ? 'warn' : 'bad';
  const pillText =
    state === 'high' || state === 'low'
      ? l('唯一驱动 · 正常', 'Single driver · OK', '単一ドライバ · 正常', '단일 드라이버 · 정상')
      : state === 'float'
        ? l('高阻悬空', 'Floating (Hi-Z)', '浮遊（Hi-Z）', '부유(Hi-Z)')
        : l('冲突 · 危险', 'Contention · DANGER', '衝突 · 危険', '충돌 · 위험');

  const statusHeadline =
    state === 'high'
      ? l('总线为高电平 1', 'Bus is HIGH (1)', 'バスは HIGH (1)', '버스는 HIGH (1)')
      : state === 'low'
        ? l('总线为低电平 0', 'Bus is LOW (0)', 'バスは LOW (0)', '버스는 LOW (0)')
        : state === 'float'
          ? l('总线高阻悬空', 'Bus is floating (Hi-Z)', 'バスはハイインピーダンス（浮遊）', '버스가 하이 임피던스(부유)')
          : l('总线冲突 X', 'Bus contention (X)', 'バス衝突（X）', '버스 충돌(X)');

  const rules: { key: 'float' | 'a' | 'b' | 'both'; enA: string; enB: string; out: string; outColor: string; desc: string; active: boolean }[] = [
    {
      key: 'float',
      enA: '0',
      enB: '0',
      out: 'Hi-Z',
      outColor: AMBER,
      desc: l('无驱动，总线悬空（需上拉/下拉或保持器）', 'No driver, bus floats (needs pull-up/down or keeper)', 'ドライバなしで浮遊（プルアップ/ダウンやキーパーが必要）', '드라이버 없음, 버스 부유(풀업/다운 또는 키퍼 필요)'),
      active: state === 'float',
    },
    {
      key: 'a',
      enA: '1',
      enB: '0',
      out: 'A',
      outColor: SIGNAL,
      desc: l('Buffer A 独占总线：Y = A', 'Buffer A owns the bus: Y = A', 'バッファ A がバスを独占：Y = A', '버퍼 A가 버스 독점: Y = A'),
      active: (state === 'high' || state === 'low') && enA && !enB,
    },
    {
      key: 'b',
      enA: '0',
      enB: '1',
      out: 'B',
      outColor: LOGIC,
      desc: l('Buffer B 独占总线：Y = B', 'Buffer B owns the bus: Y = B', 'バッファ B がバスを独占：Y = B', '버퍼 B가 버스 독점: Y = B'),
      active: (state === 'high' || state === 'low') && !enA && enB,
    },
    {
      key: 'both',
      enA: '1',
      enB: '1',
      out: 'A = B ? A : X',
      outColor: RED,
      desc: l('A = B → 输出相同数据（OK）；A ≠ B → 冲突 X（发热）', 'A = B → same data (OK); A ≠ B → contention X (heats up)', 'A = B → 同じデータ（OK）、A ≠ B → 衝突 X（発熱）', 'A = B → 같은 데이터(OK), A ≠ B → 충돌 X(발열)'),
      active: state === 'conflict' || bothSame,
    },
  ];

  const scenarioOptions: { value: Scenario; label: string }[] = [
    { value: 'a', label: l('A 驱动', 'A drives', 'A 駆動', 'A 구동') },
    { value: 'b', label: l('B 驱动', 'B drives', 'B 駆動', 'B 구동') },
    { value: 'float', label: l('都关闭', 'Both off', '両方 OFF', '둘 다 끔') },
    { value: 'same', label: l('同数据', 'Same data', '同じデータ', '같은 데이터') },
    { value: 'conflict', label: l('冲突', 'Conflict', '衝突', '충돌') },
  ];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="eyebrow">{l('交互实验 · 三态门与总线', 'INTERACTIVE LAB · TRI-STATE & BUS', 'インタラクティブ実験 · トライステートとバス', '인터랙티브 실험 · 3상태와 버스')}</div>
          <h3 className="mt-1.5 font-display text-xl font-bold leading-tight text-ink sm:text-2xl">
            {l('三态门共享总线实验', 'Tri-state buffers sharing one bus', 'トライステートバッファのバス共有実験', '3상태 버퍼 공유 버스 실험')}
          </h3>
        </div>
        <button type="button" onClick={reset} className="btn-outline btn-sm">
          <RotateCcw className="h-3.5 w-3.5" />
          {l('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      {/* Row 1: circuit + console */}
      <div className="grid gap-4 lg:grid-cols-12">
        <LabFrame className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.07] px-4 py-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
              {l('两个三态缓冲器 · 一条共享数据总线', 'TWO TRI-STATE BUFFERS · ONE SHARED BUS', '2 つのトライステートバッファ · 1 本の共有バス', '두 3상태 버퍼 · 하나의 공유 버스')}
            </span>
            <StatusPill tone={pillTone}>{pillText}</StatusPill>
          </div>
          <div className="overflow-x-auto bg-dot-grid px-2 py-4 sm:px-4">{schematic}</div>
        </LabFrame>

        <div className="lab-panel flex flex-col gap-3 p-4 sm:p-5 lg:col-span-5">
          <div className="eyebrow">{l('控制台', 'CONTROL DESK', 'コントロール', '제어판')}</div>

          <div className="grid gap-3 sm:grid-cols-2">
            {/* Buffer A */}
            <div className="rounded-xl border border-signal/20 bg-signal-soft/40 p-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: SIGNAL }} />
                <span className="font-mono text-[11px] font-bold tracking-wide text-ink">BUFFER A</span>
                <span className="ml-auto font-mono text-[11px] font-bold" style={{ color: enA ? SIGNAL : AMBER }}>
                  {drvA === 'Z' ? 'Hi-Z' : `OUT ${drvA}`}
                </span>
              </div>
              <div className="mt-2.5">
                <BitButton value={a} onChange={setA} label={l('数据 A', 'Data A', 'データ A', '데이터 A')} tone="signal" />
              </div>
              <div className="mt-2.5">
                <Toggle checked={enA} onChange={setEnA} label="EN_A" onLabel="EN=1" offLabel="EN=0" tone="signal" />
              </div>
            </div>
            {/* Buffer B */}
            <div className="rounded-xl border border-logic/20 bg-logic-soft/40 p-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: LOGIC }} />
                <span className="font-mono text-[11px] font-bold tracking-wide text-ink">BUFFER B</span>
                <span className="ml-auto font-mono text-[11px] font-bold" style={{ color: enB ? LOGIC : AMBER }}>
                  {drvB === 'Z' ? 'Hi-Z' : `OUT ${drvB}`}
                </span>
              </div>
              <div className="mt-2.5">
                <BitButton value={b} onChange={setB} label={l('数据 B', 'Data B', 'データ B', '데이터 B')} tone="logic" />
              </div>
              <div className="mt-2.5">
                <Toggle checked={enB} onChange={setEnB} label="EN_B" onLabel="EN=1" offLabel="EN=0" tone="logic" />
              </div>
            </div>
          </div>

          <div>
            <div className="lab-control-label mb-1.5">
              <span>{l('快速场景', 'Quick scenarios', 'クイックシナリオ', '빠른 시나리오')}</span>
            </div>
            <Segmented options={scenarioOptions} value={scenario} onChange={applyScenario} size="sm" />
          </div>

          {/* live bus status */}
          <div className="rounded-2xl border px-4 py-3.5" style={{ background: st.soft, borderColor: st.edge }}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: st.color }}>
                  {l('总线 Y 状态', 'BUS Y STATUS', 'バス Y の状態', '버스 Y 상태')}
                </div>
                <div className="mt-1 font-mono text-3xl font-bold leading-none" style={{ color: st.color }}>
                  {busText}
                </div>
                <div className="mt-1.5 text-[12px] font-semibold text-ink/75">{statusHeadline}</div>
              </div>
              <div className="text-right">
                <div className="rounded-lg border border-ink/10 bg-white/65 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink/70">
                  A → <span style={{ color: drvA === 'Z' ? AMBER : SIGNAL }}>{drvA === 'Z' ? 'Z' : drvA}</span>
                </div>
                <div className="mt-1.5 rounded-lg border border-ink/10 bg-white/65 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink/70">
                  B → <span style={{ color: drvB === 'Z' ? AMBER : LOGIC }}>{drvB === 'Z' ? 'Z' : drvB}</span>
                </div>
              </div>
            </div>
          </div>

          {/* contextual message */}
          {state === 'conflict' ? (
            <div className="flex gap-2.5 rounded-xl border border-[#b23a1b]/25 bg-[#fde5df] px-3.5 py-3 text-[12px] leading-relaxed text-[#8f2a12]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <div className="font-bold">{l('总线冲突 / 发热警告', 'Bus contention / burn warning', 'バス衝突 / 発熱警告', '버스 충돌 / 발열 경고')}</div>
                <p className="mt-0.5">
                  {l(
                    'A 与 B 同时使能却输出相反电平：一个上管导通推高，另一个下管导通拉低，VCC → GND 形成低阻直通，电流很大，芯片迅速发热甚至烧毁。',
                    'Both enables are on but the data differ: one high-side transistor pushes HIGH while the other low-side transistor pulls LOW. A low-resistance VCC → GND path draws a huge current and overheats — or destroys — the chips.',
                    '両方の EN が有効なのにデータが異なります。片方の上側トランジスタが HIGH を押し出し、もう片方の下側トランジスタが LOW に引くため、VCC → GND の低抵抗経路に大電流が流れ、発熱から破壊に至ります。',
                    '두 EN이 모두 켜졌는데 데이터가 다릅니다. 한쪽 상단 트랜지스터가 HIGH를 밀고 다른 쪽 하단 트랜지스터가 LOW로 당겨 VCC → GND 저저항 경로에 큰 전류가 흘러 발열·파손 위험이 있습니다.',
                  )}
                </p>
              </div>
            </div>
          ) : state === 'float' ? (
            <div className="flex gap-2.5 rounded-xl border border-[#98600b]/20 bg-[#fdf1d7] px-3.5 py-3 text-[12px] leading-relaxed text-[#7a4d08]">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <div className="font-bold">{l('总线悬空（高阻态）', 'Bus floating (Hi-Z)', 'バス浮遊（Hi-Z）', '버스 부유(Hi-Z)')}</div>
                <p className="mt-0.5">
                  {l(
                    '两个缓冲器都关闭，总线呈高阻态，电平不确定、易受噪声干扰。实际总线需要上拉/下拉电阻或总线保持器来维持确定电平。',
                    'Both buffers are off, so the bus is high-impedance: its level is undefined and noise-sensitive. Real buses add pull-up/pull-down resistors or a bus keeper to hold a valid level.',
                    '両バッファが OFF のためバスはハイインピーダンスとなり、レベルが不定でノイズに弱くなります。実際のバスではプルアップ/プルダウン抵抗やバスキーパーでレベルを保ちます。',
                    '두 버퍼가 모두 꺼져 버스가 하이 임피던스가 되면 레벨이 불확정하고 노이즈에 취약합니다. 실제 버스에는 풀업/풀다운 저항이나 버스 키퍼를 달아 레벨을 유지합니다.',
                  )}
                </p>
              </div>
            </div>
          ) : bothSame ? (
            <div className="flex gap-2.5 rounded-xl border border-[#1e6b39]/20 bg-[#e4f3e8] px-3.5 py-3 text-[12px] leading-relaxed text-[#1e5b33]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <div className="font-bold">{l('同数据同时使能：逻辑 OK', 'Both enabled with the same data: logic OK', '同じデータで両方有効：論理は OK', '같은 데이터로 둘 다 활성: 논리 OK')}</div>
                <p className="mt-0.5">
                  {l(
                    '两个缓冲器恰好输出相同电平，总线上不会出现 VCC→GND 直通电流，读到的是正确数据；但工程上仍应保证同一时刻只有一个设备使能，以免切换瞬间发生冲突。',
                    'Both buffers output the same level, so there is no VCC→GND short current and the data is valid. Still, good design enables only one device at a time to avoid contention during switching.',
                    '両バッファが同じレベルを出力しているため VCC→GND の貫通電流は流れず、データは正しく読めます。ただし切替瞬間の衝突を避けるため、通常は同時に 1 台だけを有効にします。',
                    '두 버퍼가 같은 레벨을 출력해 VCC→GND 관통 전류는 없고 데이터도 정상입니다. 다만 전환 순간의 충돌을 막기 위해 보통은 한 번에 하나만 활성화합니다.',
                  )}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex gap-2.5 rounded-xl border border-current/20 bg-current-soft/60 px-3.5 py-3 text-[12px] leading-relaxed text-current-dark">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <div className="font-bold">
                  {enA
                    ? l('Buffer A 正在唯一驱动总线', 'Buffer A is the only driver', 'バッファ A だけがバスを駆動中', '버퍼 A만 버스를 구동 중')
                    : l('Buffer B 正在唯一驱动总线', 'Buffer B is the only driver', 'バッファ B だけがバスを駆動中', '버퍼 B만 버스를 구동 중')}
                </div>
                <p className="mt-0.5">
                  {l(
                    '接收端看到稳定的数据。若要把发送权交给另一个设备，必须先关断当前驱动器，等总线进入高阻（死区）后再使能新驱动器。',
                    'Receivers see stable data. To hand the bus over to the other device, turn this driver off first and wait for the dead-time (Hi-Z) before enabling the new driver.',
                    '受信側は安定したデータを受け取ります。送信権を別のデバイスへ渡すときは、現在のドライバを先に切り、バスがハイインピーダンスになるデッドタイムを待ってから新しいドライバを有効にします。',
                    '수신측은 안정된 데이터를 봅니다. 송신권을 다른 장치로 넘길 때는 현재 드라이버를 먼저 끄고, 버스가 하이 임피던스가 되는 데드타임을 기다린 뒤 새 드라이버를 켜야 합니다.',
                  )}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Row 2: bus rules + timing / dead-time note */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lab-panel p-4 sm:p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="eyebrow">{l('总线逻辑表', 'BUS LOGIC TABLE', 'バス論理表', '버스 논리표')}</div>
            <span className="font-mono text-[10px] font-semibold text-ink/45">
              {l('高亮行 = 当前使能组合', 'highlighted row = current enables', 'ハイライト行＝現在の EN 組合せ', '강조 행 = 현재 EN 조합')}
            </span>
          </div>
          <div className="mt-3 overflow-hidden rounded-xl border border-ink/[0.08] bg-white/70">
            <table className="w-full border-collapse text-center font-mono text-sm">
              <thead>
                <tr className="bg-ink/[0.045] text-[10px] uppercase tracking-[0.12em] text-ink/50">
                  <th className="px-2 py-2.5 font-bold">EN_A</th>
                  <th className="px-2 py-2.5 font-bold">EN_B</th>
                  <th className="px-2 py-2.5 font-bold">{l('总线 Y', 'Bus Y', 'バス Y', '버스 Y')}</th>
                  <th className="px-3 py-2.5 text-left font-bold">{l('状态说明', 'What happens', '状態の説明', '상태 설명')}</th>
                </tr>
              </thead>
              <tbody>
                {rules.map((r) => (
                  <tr key={r.key} className={cn('border-t border-ink/[0.07] transition-colors', r.active ? 'bg-signal-soft' : 'text-ink/55')}>
                    <td className="relative px-2 py-2.5 font-bold">
                      {r.active && <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-signal" />}
                      <span className={r.active ? 'text-ink' : ''}>{r.enA}</span>
                    </td>
                    <td className={cn('px-2 py-2.5 font-bold', r.active && 'text-ink')}>{r.enB}</td>
                    <td className="px-2 py-2.5 font-bold" style={{ color: r.active ? r.outColor : undefined }}>
                      {r.key === 'a' && r.active
                        ? `${r.out} = ${a ? 1 : 0}`
                        : r.key === 'b' && r.active
                          ? `${r.out} = ${b ? 1 : 0}`
                          : r.key === 'both' && r.active
                            ? bothSame
                              ? `OK · ${a ? 1 : 0}`
                              : 'X'
                            : r.out}
                    </td>
                    <td className={cn('px-3 py-2.5 text-left text-[11px] leading-snug', r.active ? 'font-semibold text-ink/80' : 'text-ink/45')}>
                      {r.desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-ink/60">
            {l(
              '要点：同一时刻最多只能有一个三态门使能（EN=1），它决定总线电平；其余三态门必须处于高阻态（EN=0），相当于从总线上“断开”。',
              'Rule: at most one tri-state buffer may be enabled (EN=1) at any time — it alone sets the bus level. Every other buffer must stay in high-Z (EN=0), effectively disconnected from the bus.',
              'ポイント：同時に有効（EN=1）にできるトライステートバッファは最大 1 個で、その 1 個がバスのレベルを決めます。他のバッファはハイインピーダンス（EN=0）でバスから切り離しておきます。',
              '핵심: 동시에 활성(EN=1)할 수 있는 3상태 버퍼는 최대 하나이며, 그 버퍼가 버스 레벨을 결정합니다. 나머지 버퍼는 하이 임피던스(EN=0)로 버스에서 분리되어야 합니다.',
            )}
          </p>
        </div>

        <div className="lab-panel p-4 sm:p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="eyebrow">{l('时序要点 · 死区时间', 'TIMING NOTE · DEAD TIME', 'タイミングの要点 · デッドタイム', '타이밍 핵심 · 데드타임')}</div>
            <span className="rounded-full border border-[#98600b]/15 bg-[#fdf1d7] px-2.5 py-1 font-mono text-[11px] font-bold text-[#98600b]">t_d · break-before-make</span>
          </div>
          <div className="mt-3 overflow-x-auto rounded-xl border border-ink/[0.07] bg-white/60 px-2 py-3">
            {timingSvg}
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-ink/65">
            {l(
              '切换总线的主人时，必须先让原驱动器关断、等待一段“死区时间 t_d”（此时总线高阻），再使能新的驱动器——这叫“先断后通”(break-before-make)。若两个 EN 有哪怕几纳秒的重叠，也会出现瞬间冲突：工程上会用互斥逻辑或带死区的时序电路来保证安全换向。',
              'When the bus changes owner, turn the old driver off first, wait for a short dead time t_d (bus in Hi-Z), then enable the new driver — “break-before-make”. Even a few nanoseconds of enable overlap causes a brief contention pulse, so real designs use mutex logic or dead-time timing to guarantee a safe handover.',
              'バスの送信権を切り替えるときは、まず旧ドライバを OFF にしてデッドタイム t_d（バスは Hi-Z）を待ち、その後で新しいドライバを有効にします。これが「ブレーク・ビフォー・メイク」です。EN が数ナノ秒でも重なると瞬間的な衝突が起きるため、実際には相互排他論理やデッドタイム付きのタイミング回路で安全な切替を保証します。',
              '버스의 송신권을 바꿀 때는 기존 드라이버를 먼저 끄고, 데드타임 t_d(버스는 Hi-Z)를 기다린 뒤 새 드라이버를 켜야 합니다. 이를 ‘브레이크-비포-메이크’라 합니다. EN이 몇 나노초만 겹쳐도 순간 충돌이 생기므로 실제 설계에서는 상호 배타 논리나 데드타임 회로로 안전한 전환을 보장합니다.',
            )}
          </p>
        </div>
      </div>

      {/* Row 3: why tri-state buses */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="lab-panel p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: RED }} />
            <h4 className="font-display text-[15px] font-bold text-ink">{l('为什么不能直接并联输出？', 'Why not tie push-pull outputs together?', 'なぜプッシュプル出力を直結できない？', '왜 푸시풀 출력을 바로 연결하면 안 될까?')}</h4>
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-ink/65">
            {l(
              '普通推挽输出（上管 + 下管）始终在驱动高电平或低电平。若两个输出直接相连且电平相反，VCC 经一个上管、再经另一个下管直通 GND，大电流会烧毁芯片。三态门多了一个“高阻态 (Hi-Z)”：使能关闭时上、下管同时截止，输出相当于悬空，才能真正“让出”总线。',
              'A normal push-pull output (high-side + low-side transistor) always drives HIGH or LOW. Tie two such outputs together with opposite levels and VCC shorts to GND through one high-side and the other low-side transistor — a large current that can destroy the chips. A tri-state buffer adds a third, high-impedance state (Hi-Z): when disabled, both transistors are cut off and the output truly lets go of the bus.',
              '通常のプッシュプル出力（上側＋下側トランジスタ）は常に HIGH か LOW を駆動します。レベルが異なる 2 つの出力を直結すると、VCC から片方の上側トランジスタ、もう片方の下側トランジスタを通って GND へ大電流が流れ、素子を破壊します。トライステートバッファは「ハイインピーダンス (Hi-Z)」という第 3 の状態を持ち、無効時は上下とも遮断してバスから完全に切り離されます。',
              '일반 푸시풀 출력(상단 + 하단 트랜지스터)은 항상 HIGH 또는 LOW를 구동합니다. 레벨이 반대인 두 출력을 직접 연결하면 VCC에서 한쪽 상단 트랜지스터와 다른 쪽 하단 트랜지스터를 거쳐 GND로 큰 전류가 흘러 칩이 파괴될 수 있습니다. 3상태 버퍼는 ‘하이 임피던스(Hi-Z)’라는 세 번째 상태를 추가해, 비활성 시 상·하단을 모두 차단하여 버스에서 완전히 물러나게 합니다.',
            )}
          </p>
        </div>
        <div className="lab-panel p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: TEAL }} />
            <h4 className="font-display text-[15px] font-bold text-ink">{l('分时复用一条总线', 'Time-sharing one bus', '1 本のバスを時分割で共有', '하나의 버스를 시분할 공유')}</h4>
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-ink/65">
            {l(
              '多个设备共享同一组数据线时，控制器用片选 / 使能信号保证同一时刻只有一个三态门驱动总线，其余全部高阻。CPU 数据总线、存储器数据接口、MCU 的双向 GPIO 都靠这个原理工作：谁被使能，谁就“说话”。',
              'When several devices share the same data lines, the controller uses chip-select / enable signals so that exactly one tri-state driver is active at a time while all others stay in Hi-Z. CPU data buses, memory interfaces and bidirectional MCU GPIOs all work this way: whoever is enabled gets to talk.',
              '複数のデバイスが同じデータ線を共有する場合、コントローラはチップセレクト／イネーブル信号で、同時に 1 個のトライステートドライバだけを有効にし、他はすべて Hi-Z にします。CPU のデータバス、メモリインタフェース、MCU の双方向 GPIO はすべてこの原理で動作します。',
              '여러 장치가 같은 데이터선을 공유할 때 컨트롤러는 칩 선택/인에이블 신호로 동시에 하나의 3상태 드라이버만 활성화하고 나머지는 모두 Hi-Z로 둡니다. CPU 데이터 버스, 메모리 인터페이스, MCU 양방향 GPIO가 모두 이 원리로 동작합니다.',
            )}
          </p>
        </div>
        <div className="lab-panel p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: LOGIC }} />
            <h4 className="font-display text-[15px] font-bold text-ink">{l('读图提示：使能极性', 'Reading tip: enable polarity', '読み方のヒント：EN の極性', '읽기 팁: 인에이블 극성')}</h4>
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-ink/65">
            {l(
              '本图使能端没有反相泡，所以 EN=1 时缓冲器导通、EN=0 时高阻（高有效）。若符号的 EN 端带小圆圈或标注 EN̄ / ~EN，则表示低有效：EN=0 时才驱动总线。读芯片数据手册时务必先确认使能极性。',
              'The enable inputs here have no bubble, so EN=1 turns the buffer on and EN=0 puts it in Hi-Z (active-high). If the EN pin carries a small bubble or is labelled EN̄ / ~EN, it is active-low: the buffer drives only when EN=0. Always check enable polarity in a datasheet.',
              'この図の EN 端子にはバブルがないため、EN=1 でバッファが導通し、EN=0 でハイインピーダンスになります（ハイアクティブ）。EN 端子に小さな丸がある、または EN̄ / ~EN と表記されている場合はロウアクティブで、EN=0 のときだけバスを駆動します。データシートでは必ず極性を確認しましょう。',
              '이 그림의 EN 단자에는 버블이 없으므로 EN=1이면 버퍼가 켜지고 EN=0이면 하이 임피던스가 됩니다(액티브 하이). EN 핀에 작은 원이 있거나 EN̄ / ~EN으로 표시되면 액티브 로우로, EN=0일 때만 버스를 구동합니다. 데이터시트에서 극성을 꼭 확인하세요.',
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default TriStateLab;
