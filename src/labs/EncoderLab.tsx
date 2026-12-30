import { useState } from 'react';
import { RotateCcw, Layers } from 'lucide-react';
import { cn, toBits } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import { LabFrame, StatusPill } from '../components/lab/ui';
import type { LabProps } from './types';

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";
const ORANGE = '#ee5b2b';
const TEAL = '#0b7d79';
const BLUE = '#3d5bd9';
const IDLE = '#c3ced7';
const INK = '#0c1a26';

type Bit = 0 | 1;

/* ------------------------------------------------------------------ */
/* SVG helpers                                                         */
/* ------------------------------------------------------------------ */

function SvgPinLabel({
  x,
  y,
  text,
  over,
  anchor = 'start',
  fill = '#fbf9f4',
  size = 11.5,
}: {
  x: number;
  y: number;
  text: string;
  over?: boolean;
  anchor?: 'start' | 'middle' | 'end';
  fill?: string;
  size?: number;
}) {
  const w = text.length * size * 0.63;
  const x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
  return (
    <>
      <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={700} fill={fill} fontFamily={MONO}>
        {text}
      </text>
      {over ? (
        <line x1={x0} x2={x0 + w} y1={y - size + 0.5} y2={y - size + 0.5} stroke={fill} strokeWidth={1.4} strokeLinecap="round" />
      ) : null}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* 74LS148 block diagram                                               */
/* ------------------------------------------------------------------ */

const IN_ORDER = [7, 6, 5, 4, 3, 2, 1, 0];
const IN_Y = IN_ORDER.map((_, k) => 42 + k * 30);
const EI_Y = 326;

function EncoderChip({
  asserted,
  eiEnabled,
  winner,
  aBits,
  gsN,
  eoN,
}: {
  asserted: boolean[];
  eiEnabled: boolean;
  winner: number;
  aBits: [Bit, Bit, Bit];
  gsN: Bit;
  eoN: Bit;
}) {
  const L = useL();
  const any = winner >= 0;
  const outs = [
    { name: 'A2', level: aBits[0], y: 78 },
    { name: 'A1', level: aBits[1], y: 126 },
    { name: 'A0', level: aBits[2], y: 174 },
    { name: 'GS', level: gsN, y: 248 },
    { name: 'EO', level: eoN, y: 314 },
  ];
  const pillFill = !eiEnabled ? ORANGE : any ? TEAL : BLUE;
  const pillText = !eiEnabled
    ? L('禁止', 'DISABLED', 'ディセーブル', '디스에이블')
    : any
      ? L('编码有效', 'ENCODING', 'エンコード中', '인코딩 중')
      : L('等待输入', 'NO INPUT', '入力待ち', '입력 대기');
  return (
    <svg viewBox="0 0 500 400" className="h-auto w-full" role="img" aria-label="74LS148 priority encoder block diagram">
      {/* chip body */}
      <rect x="160" y="14" width="180" height="372" rx="16" fill="#0f2433" stroke={INK} strokeWidth="1.5" />
      <rect x="169" y="23" width="162" height="354" rx="10" fill="none" stroke="rgba(255,255,255,0.07)" />
      <text x="250" y="148" textAnchor="middle" fontSize="15.5" fontWeight={700} fill="#fbf9f4" fontFamily={MONO}>
        74LS148
      </text>
      <text x="250" y="164" textAnchor="middle" fontSize="8.4" letterSpacing="1.1" fill="#9bb1c2" fontFamily={MONO}>
        8 → 3 PRIORITY
      </text>
      <rect x="206" y="174" width="88" height="21" rx="10.5" fill={pillFill} />
      <text x="250" y="188" textAnchor="middle" fontSize="9.2" fontWeight={700} fill="#ffffff" fontFamily={MONO}>
        {pillText}
      </text>
      <text x="250" y="230" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#c7d5df" fontFamily={MONO}>
        I7 ▸ … ▸ I0
      </text>
      <text x="250" y="245" textAnchor="middle" fontSize="7.4" letterSpacing="1.5" fill="#9bb1c2" fontFamily={MONO}>
        PRIORITY
      </text>
      <text x="250" y="286" textAnchor="middle" fontSize="10.5" fontWeight={700} fill={any ? '#ffb38f' : '#9bb1c2'} fontFamily={MONO}>
        {any
          ? L(`I${winner}' 胜出`, `I${winner}' wins`, `I${winner}' が優先`, `I${winner}' 우선`)
          : eiEnabled
            ? L('无输入', 'no input', '入力なし', '입력 없음')
            : "EI' = 1"}
      </text>

      {/* inputs I7'..I0' */}
      {IN_ORDER.map((i, k) => {
        const yy = IN_Y[k];
        const on = asserted[i];
        const isWin = winner === i;
        const isMasked = on && !isWin;
        const wireColor = on ? ORANGE : IDLE;
        const labelFill = isWin ? '#ffffff' : isMasked ? '#e8a58a' : '#9bb1c2';
        return (
          <g key={i}>
            <rect
              x="84"
              y={yy - 12}
              width="26"
              height="24"
              rx="7"
              fill={on ? ORANGE : '#ffffff'}
              stroke={on ? ORANGE : '#c7d5df'}
              strokeWidth="1.2"
            />
            <text
              x="97"
              y={yy + 4}
              textAnchor="middle"
              fontSize="12"
              fontWeight={700}
              fill={on ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {on ? 0 : 1}
            </text>
            <line
              x1="110"
              y1={yy}
              x2="155"
              y2={yy}
              stroke={wireColor}
              strokeWidth={isWin ? 3 : on ? 2.2 : 1.7}
              strokeLinecap="round"
            />
            {isWin ? (
              <line
                x1="110"
                y1={yy}
                x2="155"
                y2={yy}
                className="schematic-wire-flow"
                style={{ strokeWidth: 2.6 }}
                strokeLinecap="round"
              />
            ) : null}
            <circle cx="160" cy={yy} r="5" fill="#fbf9f4" stroke={INK} strokeWidth="1.8" />
            <SvgPinLabel x={174} y={yy + 4} text={`I${i}`} over fill={labelFill} />
            {isWin ? (
              <text x="137" y={yy - 8} textAnchor="middle" fontSize="7.6" fontWeight={700} fill="#c84016" fontFamily={MONO}>
                WIN
              </text>
            ) : null}
          </g>
        );
      })}

      {/* EI' input */}
      <g>
        <rect
          x="84"
          y={EI_Y - 12}
          width="26"
          height="24"
          rx="7"
          fill={eiEnabled ? TEAL : '#ffffff'}
          stroke={eiEnabled ? TEAL : '#c7d5df'}
          strokeWidth="1.2"
        />
        <text
          x="97"
          y={EI_Y + 4}
          textAnchor="middle"
          fontSize="12"
          fontWeight={700}
          fill={eiEnabled ? '#ffffff' : '#48677d'}
          fontFamily={MONO}
        >
          {eiEnabled ? 0 : 1}
        </text>
        <line
          x1="110"
          y1={EI_Y}
          x2="155"
          y2={EI_Y}
          stroke={eiEnabled ? TEAL : IDLE}
          strokeWidth={eiEnabled ? 2.6 : 1.7}
          strokeLinecap="round"
        />
        <circle cx="160" cy={EI_Y} r="5" fill="#fbf9f4" stroke={INK} strokeWidth="1.8" />
        <SvgPinLabel x={174} y={EI_Y + 4} text="EI" over fill={eiEnabled ? '#ffffff' : '#9bb1c2'} />
      </g>

      {/* outputs A2', A1', A0', GS', EO' */}
      {outs.map((o) => {
        const active = o.level === 0;
        return (
          <g key={o.name}>
            <SvgPinLabel x={326} y={o.y + 4} text={o.name} over anchor="end" fill={active ? '#7fd6d2' : '#9bb1c2'} />
            <circle cx="340" cy={o.y} r="5" fill="#fbf9f4" stroke={INK} strokeWidth="1.8" />
            <line
              x1="345"
              y1={o.y}
              x2="386"
              y2={o.y}
              stroke={active ? TEAL : IDLE}
              strokeWidth={active ? 2.8 : 1.7}
              strokeLinecap="round"
            />
            {active ? <circle cx="396" cy={o.y} r="14" fill={TEAL} opacity="0.2" /> : null}
            <circle
              cx="396"
              cy={o.y}
              r="7.5"
              fill={active ? '#16a39d' : '#d7d3c8'}
              stroke={active ? '#7fd6d2' : '#b9b3a5'}
              strokeWidth="1.5"
            />
            <text
              x="415"
              y={o.y + 4}
              fontSize="11"
              fontWeight={700}
              fill={active ? '#075b58' : '#69879d'}
              fontFamily={MONO}
            >
              {o.level}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Cascade mini diagram                                                */
/* ------------------------------------------------------------------ */

function CascadeMini() {
  const L = useL();
  return (
    <svg viewBox="0 0 320 116" className="h-auto w-full" role="img" aria-label="Cascading two 74LS148 encoders">
      <rect x="8" y="16" width="112" height="60" rx="12" fill="#0f2433" />
      <text x="64" y="42" textAnchor="middle" fontSize="11" fontWeight={700} fill="#fbf9f4" fontFamily={MONO}>
        74LS148 #1
      </text>
      <text x="64" y="59" textAnchor="middle" fontSize="9" fill="#9bb1c2">
        {L('高位 · 优先', 'High bits · priority', '上位・優先', '상위 · 우선')}
      </text>
      <rect x="200" y="16" width="112" height="60" rx="12" fill="#0f2433" />
      <text x="256" y="42" textAnchor="middle" fontSize="11" fontWeight={700} fill="#fbf9f4" fontFamily={MONO}>
        74LS148 #2
      </text>
      <text x="256" y="59" textAnchor="middle" fontSize="9" fill="#9bb1c2">
        {L('低位', 'Low bits', '下位', '하위')}
      </text>
      {/* EO' -> EI' */}
      <circle cx="120" cy="36" r="4.5" fill="#fbf9f4" stroke={INK} strokeWidth="1.7" />
      <line x1="124.5" y1="36" x2="192" y2="36" stroke={TEAL} strokeWidth="2.6" strokeLinecap="round" />
      <polygon points="192,30 200,36 192,42" fill={TEAL} />
      <circle cx="200" cy="36" r="4.5" fill="#fbf9f4" stroke={INK} strokeWidth="1.7" />
      <text x="160" y="26" textAnchor="middle" fontSize="9.5" fontWeight={700} fill="#075b58" fontFamily={MONO}>
        EO' → EI'
      </text>
      <text x="64" y="96" textAnchor="middle" fontSize="8.4" fill="#48677d">
        {L("GS' = 0：本片有输入", "GS' = 0: this chip has input", "GS' = 0：このチップに入力あり", "GS' = 0: 이 칩에 입력 있음")}
      </text>
      <text x="256" y="96" textAnchor="middle" fontSize="8.4" fill="#48677d">
        {L("EO' = 0：允许下级", "EO' = 0: enables the next chip", "EO' = 0：下位チップを許可", "EO' = 0: 하위 칩 허용")}
      </text>
      <text x="160" y="112" textAnchor="middle" fontSize="8.2" fill="#69879d">
        {L('两片级联可扩展为 16 线 - 4 线优先编码器', 'Two chips cascade into a 16-to-4 priority encoder', '2個で16線-4線優先エンコーダに拡張', '2개를 캐스케이드하면 16선-4선 우선 인코더')}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Small UI pieces                                                     */
/* ------------------------------------------------------------------ */

function OutBit({ label, level, sub }: { label: string; level: Bit; sub?: string }) {
  const L = useL();
  const active = level === 0;
  return (
    <div
      className={cn(
        'flex flex-col items-center rounded-xl border px-2 py-2.5 transition-colors',
        active
          ? 'border-transparent bg-current text-white shadow-md'
          : 'border-ink/15 bg-white text-ink/55',
      )}
    >
      <span className="font-mono text-[11.5px] font-bold leading-none overline decoration-[1.5px]">{label}</span>
      <span className="mt-1.5 font-mono text-2xl font-bold leading-none">{level}</span>
      <span className={cn('mt-1.5 text-[9px] font-semibold leading-none', active ? 'text-white/85' : 'text-ink/40')}>
        {active ? L('有效', 'ACTIVE', '有効', '유효') : L('无效', 'IDLE', '無効', '비활성')}
      </span>
      {sub ? (
        <span className={cn('mt-1.5 text-center text-[9px] leading-tight', active ? 'text-white/80' : 'text-ink/40')}>{sub}</span>
      ) : null}
    </div>
  );
}

function InCell({ v }: { v: Bit | 'x' }) {
  if (v === 0) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-signal text-[10px] font-bold text-white">
        0
      </span>
    );
  }
  if (v === 1) return <span className="text-ink/40">1</span>;
  return <span className="text-ink/25">×</span>;
}

function OutBits({ bits }: { bits: string }) {
  return (
    <span className="inline-flex items-center justify-center gap-1">
      {bits.split('').map((b, i) =>
        b === '0' ? (
          <span
            key={i}
            className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-current text-[10px] font-bold text-white"
          >
            0
          </span>
        ) : (
          <span key={i} className="inline-flex h-5 w-5 items-center justify-center text-ink/40">
            1
          </span>
        ),
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Truth table model                                                   */
/* ------------------------------------------------------------------ */

type EncRow = {
  ei: Bit;
  ins: (Bit | 'x')[]; // indexed by input number 0..7
  a: string;
  gs: Bit;
  eo: Bit;
  kind: 'off' | number | 'none';
};

const ENC_ROWS: EncRow[] = (() => {
  const rows: EncRow[] = [
    { ei: 1, ins: ['x', 'x', 'x', 'x', 'x', 'x', 'x', 'x'], a: '111', gs: 1, eo: 1, kind: 'off' },
  ];
  for (let i = 7; i >= 0; i--) {
    const ins = Array.from({ length: 8 }, (_, j) => (j === i ? 0 : j > i ? 1 : 'x')) as (Bit | 'x')[];
    rows.push({ ei: 0, ins, a: toBits((~i) & 7, 3), gs: 0, eo: 1, kind: i });
  }
  rows.push({ ei: 0, ins: [1, 1, 1, 1, 1, 1, 1, 1], a: '111', gs: 1, eo: 0, kind: 'none' });
  return rows;
})();

/* ------------------------------------------------------------------ */
/* Main lab                                                            */
/* ------------------------------------------------------------------ */

export function EncoderLab(_props: LabProps) {
  const L = useL();
  // asserted[i] === true  ⇔  Ii' pin is at 0 (asserted)
  const [asserted, setAsserted] = useState<boolean[]>([false, false, false, true, false, true, false, false]);
  // eiN === false ⇔ EI' pin is at 0 (enabled)
  const [eiN, setEiN] = useState(false);

  const enabled = !eiN;
  let winner = -1;
  if (enabled) {
    for (let i = 7; i >= 0; i--) {
      if (asserted[i]) {
        winner = i;
        break;
      }
    }
  }
  const any = winner >= 0;
  const inv = any ? (~winner) & 7 : 7;
  const aBits: [Bit, Bit, Bit] = [((inv >> 2) & 1) as Bit, ((inv >> 1) & 1) as Bit, (inv & 1) as Bit];
  const gsN: Bit = any ? 0 : 1;
  const eoN: Bit = enabled && !any ? 0 : 1;

  const reset = () => {
    setAsserted([false, false, false, true, false, true, false, false]);
    setEiN(false);
  };

  const toggleInput = (i: number) => {
    setAsserted((prev) => prev.map((v, k) => (k === i ? !v : v)));
  };

  return (
    <LabFrame>
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-paper-50 to-white px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <div className="eyebrow">
            {L('74LS148 · 8 线 - 3 线优先编码器', '74LS148 · 8-to-3 priority encoder', '74LS148 · 8線-3線優先エンコーダ', '74LS148 · 8선-3선 우선순위 인코더')}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
            {L(
              '编号最大的有效输入，优先变成反码输出',
              'The highest-numbered asserted input wins and is encoded inverted',
              '最も番号の大きい有効入力が優先され、反転コードで出力',
              '번호가 가장 큰 유효 입력이 우선하여 반전 코드로 출력',
            )}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink/55">
            {L(
              "输入 I7′…I0′ 与输出 A2′A1′A0′ 全部低有效：按下按钮 = 引脚拉低为 0。I7 优先级最高，I0 最低。",
              "Inputs I7'…I0' and outputs A2'A1'A0' are all active-low: pressing a button pulls the pin to 0. I7 has the highest priority and I0 the lowest.",
              '入力 I7′…I0′ と出力 A2′A1′A0′ はすべてアクティブLow：ボタンを押すとピンが0になります。I7 が最優先、I0 が最低優先です。',
              "입력 I7'…I0'과 출력 A2'A1'A0'은 모두 액티브 로우입니다. 버튼을 누르면 핀이 0이 되며, I7이 가장 높고 I0이 가장 낮은 우선순위입니다.",
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-ink/75 shadow-sm transition-all hover:border-ink/35 hover:text-ink active:scale-95"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {L('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      <div className="grid gap-4 bg-paper-50 p-4 sm:p-5 lg:grid-cols-12">
        {/* ---------------- left: diagram ---------------- */}
        <div className="lg:col-span-7">
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">
                {L('内部框图与引脚电平', 'Block diagram & live pin levels', '内部ブロック図とピンレベル', '내부 블록도와 핀 레벨')}
              </h4>
              <StatusPill tone={!enabled ? 'bad' : any ? 'good' : 'info'}>
                {!enabled
                  ? L('EI′ = 1：芯片禁止', "EI' = 1: disabled", 'EI′ = 1：ディセーブル', "EI' = 1: 디스에이블")
                  : any
                    ? L(`正在编码 I${winner}'`, `Encoding I${winner}'`, `I${winner}' をエンコード中`, `I${winner}' 인코딩 중`)
                    : L('已使能，等待输入', 'Enabled, waiting for input', '有効、入力待ち', '유효, 입력 대기')}
              </StatusPill>
            </div>
            <EncoderChip asserted={asserted} eiEnabled={enabled} winner={winner} aBits={aBits} gsN={gsN} eoN={eoN} />
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-signal" />
                {L('橙色 = 输入被拉低（0，有效）', 'Orange = input pulled low (0, asserted)', 'オレンジ = 入力がLow（0、有効）', '주황 = 입력 로우 (0, 유효)')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-current" />
                {L('青色 LED 亮 = 输出有效（0）', 'Teal LED on = output asserted (0)', '青緑LED点灯 = 出力有効（0）', '청록 LED 점등 = 출력 유효 (0)')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1 w-5 rounded-full bg-signal" />
                {L('流动线 = 优先级胜出的一路', 'Flowing wire = winning priority input', '流れる線 = 優先勝出入力', '흐르는 선 = 우선순위 승리 입력')}
              </span>
            </div>
          </section>
        </div>

        {/* ---------------- right: controls & outputs ---------------- */}
        <div className="space-y-4 lg:col-span-5">
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <h4 className="text-[13px] font-bold text-ink">{L('使能输入与优先级队列', 'Enable input & priority queue', 'イネーブル入力と優先度キュー', '이네이블 입력과 우선순위 큐')}</h4>

            {/* EI' wide toggle */}
            <button
              type="button"
              onClick={() => setEiN(!eiN)}
              aria-pressed={enabled}
              className={cn(
                'mt-3 flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-all active:scale-[0.99]',
                enabled ? 'border-current/30 bg-current-soft/60' : 'border-signal/30 bg-signal-soft/60',
              )}
            >
              <span className="flex items-center gap-2">
                <span className="font-mono text-[13px] font-bold text-ink overline decoration-[1.5px]">EI</span>
                <span className="text-[11px] text-ink/55">
                  {L('使能输入（低有效）', 'Enable input (active low)', 'イネーブル入力（Low有効）', '이네이블 입력 (액티브 로우)')}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-2">
                <span className={cn('text-[10px] font-bold', enabled ? 'text-current-dark' : 'text-signal-dark')}>
                  {enabled
                    ? L('使能', 'ENABLED', 'イネーブル', '인에이블')
                    : L('禁止', 'DISABLED', 'ディセーブル', '디스에이블')}
                </span>
                <span
                  className={cn(
                    'inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[13px] font-bold text-white',
                    enabled ? 'bg-current' : 'bg-signal',
                  )}
                >
                  {enabled ? 0 : 1}
                </span>
              </span>
            </button>

            <div className="mt-3 flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-wider text-ink/40">
              <span>{L('最高优先级 · I7', 'Highest priority · I7', '最優先 · I7', '최우선 · I7')}</span>
              <span>{L('点击拨动电平', 'click to toggle', 'クリックで切替', '클릭하여 전환')}</span>
            </div>
            <div className="mt-1.5 space-y-1.5">
              {[7, 6, 5, 4, 3, 2, 1, 0].map((i) => {
                const on = asserted[i];
                const isWinner = winner === i;
                const isMasked = on && !isWinner && enabled;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleInput(i)}
                    aria-pressed={on}
                    className={cn(
                      'flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-left transition-all active:scale-[0.99]',
                      isWinner
                        ? 'border-signal bg-signal-soft shadow-[0_0_0_1px_rgba(238,91,43,0.35)]'
                        : on
                          ? 'border-signal/25 bg-signal-soft/40'
                          : 'border-ink/10 bg-white/70 hover:border-ink/30',
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          'font-mono text-[13px] font-bold overline decoration-[1.5px]',
                          isWinner ? 'text-signal-dark' : on ? 'text-signal-dark/75' : 'text-ink/50',
                        )}
                      >
                        I{i}
                      </span>
                      <span className={cn('text-[10px]', on ? 'text-ink/60' : 'text-ink/35')}>
                        {on
                          ? L('引脚 = 0（按下）', 'pin = 0 (pressed)', 'ピン = 0（押下）', '핀 = 0 (눌림)')
                          : L('引脚 = 1（松开）', 'pin = 1 (released)', 'ピン = 1（解放）', '핀 = 1 (해제)')}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      {isWinner ? (
                        <span className="rounded-full bg-signal px-2 py-0.5 text-[9px] font-bold text-white">
                          {L('胜出', 'WINS', '優先', '승리')}
                        </span>
                      ) : isMasked ? (
                        <span className="rounded-full border border-ink/15 bg-white/70 px-2 py-0.5 text-[9px] font-semibold text-ink/45">
                          {L('被屏蔽', 'MASKED', 'マスク', '마스킹')}
                        </span>
                      ) : !enabled && on ? (
                        <span className="rounded-full border border-signal/20 bg-white/70 px-2 py-0.5 text-[9px] font-semibold text-signal-dark/70">
                          {L('被忽略', 'IGNORED', '無視', '무시')}
                        </span>
                      ) : null}
                      <span
                        className={cn(
                          'inline-flex h-6 w-6 items-center justify-center rounded-lg font-mono text-[12px] font-bold',
                          on ? 'bg-signal text-white' : 'border border-ink/10 bg-white text-ink/45',
                        )}
                      >
                        {on ? 0 : 1}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-ink/40">
              <span>{L('最低优先级 · I0', 'Lowest priority · I0', '最低優先 · I0', '최저 우선순위 · I0')}</span>
              <span className="font-mono">0 = {L('有效', 'asserted', '有効', '유효')} · 1 = {L('无效', 'idle', '無効', '비활성')}</span>
            </div>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <h4 className="text-[13px] font-bold text-ink">{L('输出引脚与编码结果', 'Output pins & encoded result', '出力ピンとエンコード結果', '출력 핀과 인코딩 결과')}</h4>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <OutBit label="A2" level={aBits[0]} sub={L('反码最高位', 'MSB, inverted', '反転MSB', '반전 MSB')} />
              <OutBit label="A1" level={aBits[1]} sub={L('反码中间位', 'middle bit', '中間ビット', '중간 비트')} />
              <OutBit label="A0" level={aBits[2]} sub={L('反码最低位', 'LSB, inverted', '反転LSB', '반전 LSB')} />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <OutBit label="GS" level={gsN} sub={L('组选通：有输入时为 0', 'Group select: 0 when any input', 'グループ選択：入力ありで0', '그룹 선택: 입력 있으면 0')} />
              <OutBit label="EO" level={eoN} sub={L("使能输出：无输入时为 0", 'Enable out: 0 when no input', 'イネーブル出力：入力なしで0', '이네이블 출력: 입력 없으면 0')} />
            </div>

            {/* decode result */}
            <div
              className={cn(
                'mt-3 rounded-xl border p-3',
                any ? 'border-signal/25 bg-signal-soft/40' : 'border-ink/10 bg-ink/[0.025]',
              )}
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                {L('编码结果解读', 'Reading the result', '結果の読み方', '결과 해석')}
              </div>
              {any ? (
                <>
                  <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-[11px] text-ink/55">{L('胜出输入', 'Winning input', '優先入力', '우선 입력')}</span>
                    <span className="font-mono text-2xl font-bold leading-none text-signal-dark">I{winner}'</span>
                    <span className="font-mono text-[11px] text-ink/50">
                      = ({winner})<sub>10</sub> = ({toBits(winner, 3)})<sub>2</sub>
                    </span>
                  </div>
                  <div className="mt-2 rounded-lg bg-white/85 px-2.5 py-2 font-mono text-[11.5px] leading-relaxed text-ink/75">
                    <div>
                      A2'A1'A0' = <span className="font-bold text-current-dark">{aBits.join('')}</span>
                      <span className="text-ink/45"> （{L('低有效输出', 'active-low outputs', 'アクティブLow出力', '액티브 로우 출력')}）</span>
                    </div>
                    <div>
                      {L('按位取反', 'Invert each bit', '各ビットを反転', '각 비트 반전')} → <span className="font-bold text-ink">{toBits(winner, 3)}</span> ={' '}
                      <span className="font-bold text-signal-dark">{winner}</span> → I{winner}'
                    </div>
                  </div>
                </>
              ) : enabled ? (
                <>
                  <div className="mt-1 font-mono text-base font-bold text-logic-dark">
                    {L('没有输入被拉低', 'No input is asserted', '有効な入力なし', '유효한 입력 없음')}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-ink/60">
                    {L(
                      "A2'A1'A0' = 111，GS' = 1；但 EO' = 0，表示本片已使能、只是没有输入，可以用 EO' = 0 去使能下一片低位芯片。",
                      "A2'A1'A0' = 111 and GS' = 1; however EO' = 0, meaning this chip is enabled but has no input, so it can enable the next lower-priority chip.",
                      'A2\'A1\'A0\' = 111、GS\' = 1。ただし EO\' = 0 で、このチップは有効だが入力がないことを示し、下位チップのイネーブルに使えます。',
                      "A2'A1'A0' = 111, GS' = 1이지만 EO' = 0입니다. 이 칩은 유효하지만 입력이 없다는 뜻이며, 다음 하위 칩을 인에이블하는 데 사용할 수 있습니다.",
                    )}
                  </p>
                </>
              ) : (
                <>
                  <div className="mt-1 font-mono text-base font-bold text-signal-dark">
                    EI' = 1 · {L('芯片禁止', 'Chip disabled', 'ディセーブル', '디스에이블')}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-ink/60">
                    {L(
                      "所有输入被忽略：A2'A1'A0' = 111，GS' = 1，EO' = 1。",
                      "All inputs are ignored: A2'A1'A0' = 111, GS' = 1, EO' = 1.",
                      'すべての入力が無視され、A2\'A1\'A0\' = 111、GS\' = 1、EO\' = 1 になります。',
                      "모든 입력이 무시되어 A2'A1'A0' = 111, GS' = 1, EO' = 1입니다.",
                    )}
                  </p>
                </>
              )}
            </div>

            <div className="mt-3 rounded-xl border border-ink/10 bg-ink/[0.03] px-3 py-2.5 text-[11px] leading-relaxed text-ink/60">
              <span className="font-mono font-bold text-ink">GS' = 0</span> ⇔ EI' = 0 {L('且至少一个输入为 0', 'and at least one input is 0', 'かつ少なくとも1つの入力が0', '그리고 하나 이상의 입력이 0')}
              <br />
              <span className="font-mono font-bold text-ink">EO' = 0</span> ⇔ EI' = 0 {L('且所有输入都为 1（无有效输入）', 'and all inputs are 1 (none asserted)', 'かつすべての入力が1（有効入力なし）', '그리고 모든 입력이 1 (유효 입력 없음)')}
            </div>
          </section>
        </div>

        {/* ---------------- truth table ---------------- */}
        <section className="rounded-2xl border border-ink/10 bg-white/75 p-4 lg:col-span-8">
          <div className="mb-3">
            <h4 className="text-[13px] font-bold text-ink">
              {L('74LS148 功能表（精简）', '74LS148 function table (compact)', '74LS148 機能表（簡略版）', '74LS148 기능표 (간략)')}
            </h4>
            <p className="mt-0.5 text-[11px] text-ink/50">
              {L(
                "× = 任意（被更高优先级输入屏蔽）；高亮行为当前状态。输出 A2'A1'A0' 是胜出编号的反码。",
                "× = don't care (masked by a higher-priority input); the highlighted row is the current state. Outputs A2'A1'A0' are the inverted index of the winner.",
                '× = 任意（上位優先入力によりマスク）。ハイライト行が現在の状態です。出力 A2\'A1\'A0\' は優先入力番号の反転コードです。',
                "× = 무관 (높은 우선순위 입력에 의해 마스킹됨). 강조된 행이 현재 상태입니다. 출력 A2'A1'A0'은 승리 입력 번호의 반전 코드입니다.",
              )}
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-center font-mono text-[11px]">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-ink/45">
                  <th className="px-1.5 pb-2 font-semibold">EI'</th>
                  {IN_ORDER.map((i) => (
                    <th key={i} className="px-1 pb-2 font-semibold">
                      I{i}'
                    </th>
                  ))}
                  <th className="px-2 pb-2 font-semibold text-current-dark/75">A2'A1'A0'</th>
                  <th className="px-1.5 pb-2 font-semibold">GS'</th>
                  <th className="px-1.5 pb-2 font-semibold">EO'</th>
                </tr>
              </thead>
              <tbody>
                {ENC_ROWS.map((row, idx) => {
                  const currentKind: 'off' | number | 'none' = !enabled ? 'off' : any ? winner : 'none';
                  const isCurrent = row.kind === currentKind;
                  return (
                    <tr key={idx} className={cn(isCurrent ? 'bg-current-soft/75' : '')}>
                      <td className="border-t border-ink/[0.07] px-1.5 py-1.5">
                        <InCell v={row.ei} />
                      </td>
                      {IN_ORDER.map((j) => (
                        <td key={j} className="border-t border-ink/[0.07] px-1 py-1.5">
                          <InCell v={row.ins[j]} />
                        </td>
                      ))}
                      <td className="border-t border-ink/[0.07] px-2 py-1.5">
                        <OutBits bits={row.a} />
                      </td>
                      <td className="border-t border-ink/[0.07] px-1.5 py-1.5">
                        <OutBits bits={String(row.gs)} />
                      </td>
                      <td className="border-t border-ink/[0.07] px-1.5 py-1.5">
                        <OutBits bits={String(row.eo)} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[10.5px] text-ink/45">
            {L(
              "注意两种“输出 111”的区别：禁止时 GS' = 1 且 EO' = 1；已使能但无输入时 GS' = 1 且 EO' = 0；而 I0′ 有效时 GS' = 0、EO' = 1。",
              "Note the two kinds of 111 outputs: when disabled GS' = 1 and EO' = 1; when enabled without input GS' = 1 and EO' = 0; when I0' is asserted GS' = 0 and EO' = 1.",
              '2種類の「111」に注意：ディセーブル時は GS\' = 1 かつ EO\' = 1、有効だが入力なしなら GS\' = 1 かつ EO\' = 0、I0′ 有効時は GS\' = 0 かつ EO\' = 1 です。',
              "두 가지 '111' 출력에 주의하세요. 디스에이블 시 GS' = 1, EO' = 1이고, 유효하지만 입력이 없으면 GS' = 1, EO' = 0이며, I0'이 유효하면 GS' = 0, EO' = 1입니다.",
            )}
          </p>
        </section>

        {/* ---------------- cascade note ---------------- */}
        <section className="rounded-2xl border border-ink/10 bg-white/75 p-4 lg:col-span-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-logic-soft text-logic-dark">
              <Layers className="h-4 w-4" />
            </span>
            <h4 className="text-[13px] font-bold text-ink">{L('级联扩展提示', 'Cascade tip', 'カスケード拡張のヒント', '캐스케이드 확장 팁')}</h4>
          </div>
          <CascadeMini />
          <ul className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-ink/60">
            <li>
              {L(
                "把高位芯片的 EO′ 接到低位芯片的 EI′：高位有输入时 EO′ = 1，低位被禁止。",
                "Connect the high chip's EO' to the low chip's EI': when the high chip has input, EO' = 1 disables the low chip.",
                '上位チップの EO′ を下位チップの EI′ へ接続：上位に入力があると EO′ = 1 となり下位は禁止されます。',
                "상위 칩의 EO'을 하위 칩의 EI'에 연결합니다. 상위 칩에 입력이 있으면 EO' = 1이 되어 하위 칩이 비활성화됩니다.",
              )}
            </li>
            <li>
              {L(
                "高位无输入时 EO′ = 0，低位才被允许编码，因此高位天然拥有更高优先级。",
                "When the high chip has no input, EO' = 0 lets the low chip encode, so the high chip naturally owns higher priority.",
                '上位に入力がないときだけ EO′ = 0 となり下位がエンコードできるため、上位が自然に高い優先度を持ちます。',
                "상위 칩에 입력이 없을 때만 EO' = 0이 되어 하위 칩이 인코딩하므로 상위 칩이 자연스럽게 더 높은 우선순위를 가집니다.",
              )}
            </li>
            <li>
              {L(
                "GS′ = 0 表示本片有有效输入；两片级联可把 8 线扩展到 16 线（再用门电路整理成 4 位输出）。",
                "GS' = 0 shows this chip has an active input; two chips extend 8 inputs to 16 (with a little glue logic for the 4th output bit).",
                'GS′ = 0 はこのチップに有効入力があることを示します。2個で8入力を16入力へ拡張できます（4ビット目はゲートで合成）。',
                "GS' = 0은 이 칩에 유효 입력이 있음을 나타냅니다. 2개를 캐스케이드하면 8입력을 16입력으로 확장합니다(4번째 비트는 약간의 글루 논리 필요).",
              )}
            </li>
          </ul>
        </section>
      </div>
    </LabFrame>
  );
}

export default EncoderLab;
