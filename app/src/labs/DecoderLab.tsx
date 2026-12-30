import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { cn, toBits } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import { LabFrame, Segmented, StatusPill } from '../components/lab/ui';
import type { LabProps } from './types';

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";
const C = {
  blue: '#3d5bd9',
  teal: '#0b7d79',
  orange: '#ee5b2b',
  idle: '#c3ced7',
  dimText: '#9bb1c2',
};

/* ------------------------------------------------------------------ */
/* Small local helpers                                                 */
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

function PinSwitch({
  label,
  over,
  level,
  activeLow,
  tone,
  onText,
  offText,
  onClick,
}: {
  label: string;
  over?: boolean;
  level: 0 | 1;
  activeLow?: boolean;
  tone: 'logic' | 'teal' | 'signal';
  onText?: string;
  offText?: string;
  onClick: () => void;
}) {
  const L = useL();
  const asserted = activeLow ? level === 0 : level === 1;
  const toneCls = tone === 'signal' ? 'bg-signal' : tone === 'teal' ? 'bg-current' : 'bg-logic';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={asserted}
      className={cn(
        'flex min-w-[3.4rem] flex-1 flex-col items-center rounded-xl border px-2 py-2 transition-all active:scale-95',
        asserted
          ? cn(toneCls, 'border-transparent text-white shadow-md')
          : 'border-ink/15 bg-white text-ink/60 hover:border-ink/35',
      )}
    >
      <span className={cn('font-mono text-[11px] font-bold leading-none tracking-wide', over && 'overline decoration-[1.5px]')}>
        {label}
      </span>
      <span className="mt-1.5 font-mono text-xl font-bold leading-none">{level}</span>
      <span className={cn('mt-1.5 text-[9px] font-semibold leading-none', asserted ? 'text-white/85' : 'text-ink/40')}>
        {asserted
          ? onText ?? L('有效', 'ACTIVE', '有効', '유효')
          : offText ?? L('无效', 'IDLE', '無効', '비활성')}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* SVG block diagram of the 74HC138                                    */
/* ------------------------------------------------------------------ */

const IN_Y = [54, 86, 118, 180, 212, 244];
const OUT_Y = Array.from({ length: 8 }, (_, i) => 42 + i * 37);

function DecoderChip({
  addr,
  e3,
  e1n,
  e2n,
  y,
  enabled,
  nandMode,
}: {
  addr: number;
  e3: boolean;
  e1n: boolean;
  e2n: boolean;
  y: number[];
  enabled: boolean;
  nandMode: boolean;
}) {
  const L = useL();
  const bits = [(addr >> 2) & 1, (addr >> 1) & 1, addr & 1];
  const ins = [
    { name: 'A2', over: false, level: bits[0], activeLow: false, color: C.blue },
    { name: 'A1', over: false, level: bits[1], activeLow: false, color: C.blue },
    { name: 'A0', over: false, level: bits[2], activeLow: false, color: C.blue },
    { name: 'E3', over: false, level: e3 ? 1 : 0, activeLow: false, color: C.teal },
    { name: 'E2', over: true, level: e2n ? 1 : 0, activeLow: true, color: C.orange },
    { name: 'E1', over: true, level: e1n ? 1 : 0, activeLow: true, color: C.orange },
  ];
  return (
    <svg viewBox="0 0 500 356" className="h-auto w-full" role="img" aria-label="74HC138 block diagram">
      {/* chip body */}
      <rect x="160" y="14" width="180" height="328" rx="16" fill="#0f2433" stroke="#0c1a26" strokeWidth="1.5" />
      <rect x="169" y="23" width="162" height="310" rx="10" fill="none" stroke="rgba(255,255,255,0.07)" />
      <text x="250" y="148" textAnchor="middle" fontSize="16" fontWeight={700} fill="#fbf9f4" fontFamily={MONO}>
        74HC138
      </text>
      <text x="250" y="166" textAnchor="middle" fontSize="9" letterSpacing="1.4" fill={C.dimText} fontFamily={MONO}>
        3 → 8 DECODER
      </text>
      <rect x="206" y="182" width="88" height="21" rx="10.5" fill={enabled ? C.teal : C.orange} />
      <text x="250" y="196" textAnchor="middle" fontSize="9.5" fontWeight={700} fill="#ffffff" fontFamily={MONO}>
        {enabled
          ? L('使能有效', 'ENABLED', 'イネーブル', '인에이블')
          : L('禁止输出', 'DISABLED', 'ディセーブル', '디스에이블')}
      </text>
      <text x="250" y="244" textAnchor="middle" fontSize="11.5" fontWeight={700} fill="#c7d5df" fontFamily={MONO}>
        Yi' = mi'
      </text>
      <text x="250" y="261" textAnchor="middle" fontSize="9" fill={C.dimText} fontFamily={MONO}>
        {enabled ? `i = ${addr}` : "all Yi' = 1"}
      </text>

      {/* input pins */}
      {ins.map((p, i) => {
        const yy = IN_Y[i];
        const asserted = p.activeLow ? p.level === 0 : p.level === 1;
        const wireColor = asserted ? p.color : C.idle;
        return (
          <g key={p.name}>
            <rect
              x="82"
              y={yy - 12}
              width="26"
              height="24"
              rx="7"
              fill={asserted ? p.color : '#ffffff'}
              stroke={asserted ? p.color : '#c7d5df'}
              strokeWidth="1.2"
            />
            <text
              x="95"
              y={yy + 4}
              textAnchor="middle"
              fontSize="12"
              fontWeight={700}
              fill={asserted ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {p.level}
            </text>
            <line
              x1="108"
              y1={yy}
              x2={p.activeLow ? 155 : 160}
              y2={yy}
              stroke={wireColor}
              strokeWidth={asserted ? 2.6 : 1.7}
              strokeLinecap="round"
            />
            {p.activeLow ? <circle cx="160" cy={yy} r="5" fill="#fbf9f4" stroke="#0c1a26" strokeWidth="1.8" /> : null}
            <SvgPinLabel x={174} y={yy + 4} text={p.name} over={p.over} fill={asserted ? '#ffffff' : '#c7d5df'} />
          </g>
        );
      })}

      {/* output pins, bubbles and LEDs */}
      {OUT_Y.map((yy, i) => {
        const active = y[i] === 0;
        const tap = nandMode && (i === 3 || i === 5 || i === 6);
        const labelFill = active ? '#ffb38f' : tap ? '#6fd3cd' : C.dimText;
        const wireColor = active ? C.orange : C.idle;
        return (
          <g key={i}>
            <SvgPinLabel x={326} y={yy + 4} text={`Y${i}`} over anchor="end" fill={labelFill} />
            <circle cx="340" cy={yy} r="5" fill="#fbf9f4" stroke="#0c1a26" strokeWidth="1.8" />
            <line
              x1="345"
              y1={yy}
              x2="386"
              y2={yy}
              stroke={wireColor}
              strokeWidth={active ? 2.8 : 1.7}
              strokeLinecap="round"
            />
            {active ? <circle cx="396" cy={yy} r="14" fill={C.orange} opacity="0.2" /> : null}
            <circle
              cx="396"
              cy={yy}
              r="7.5"
              fill={active ? '#ff6a3d' : '#d7d3c8'}
              stroke={active ? '#ffb38f' : '#b9b3a5'}
              strokeWidth="1.5"
            />
            <text
              x="415"
              y={yy + 4}
              fontSize="11"
              fontWeight={700}
              fill={active ? '#c84016' : '#69879d'}
              fontFamily={MONO}
            >
              {y[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* NAND combination diagram (preset mode)                              */
/* ------------------------------------------------------------------ */

function NandCombine({ y, l }: { y: number[]; l: number }) {
  const L = useL();
  const rows = [
    { name: "Y3'", level: y[3], yy: 52 },
    { name: "Y5'", level: y[5], yy: 82 },
    { name: "Y6'", level: y[6], yy: 112 },
  ];
  return (
    <svg viewBox="0 0 500 160" className="h-auto w-full" role="img" aria-label="3-input NAND combining Y3, Y5 and Y6">
      {rows.map((r) => {
        const on = r.level === 0;
        return (
          <g key={r.name}>
            <text
              x="42"
              y={r.yy + 4}
              textAnchor="end"
              fontSize="12"
              fontWeight={700}
              fill={on ? '#c84016' : '#48677d'}
              fontFamily={MONO}
            >
              {r.name}
            </text>
            <rect
              x="52"
              y={r.yy - 11}
              width="26"
              height="22"
              rx="6"
              fill={on ? C.orange : '#ffffff'}
              stroke={on ? C.orange : '#c7d5df'}
              strokeWidth="1.2"
            />
            <text
              x="65"
              y={r.yy + 4}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={on ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {r.level}
            </text>
            <line
              x1="78"
              y1={r.yy}
              x2="238"
              y2={r.yy}
              stroke={on ? C.orange : C.idle}
              strokeWidth={on ? 2.8 : 1.7}
              strokeLinecap="round"
            />
          </g>
        );
      })}
      <text x="278" y="24" textAnchor="middle" fontSize="10.5" fontWeight={600} fill="#48677d">
        {L('3 输入与非门', '3-input NAND gate', '3入力NANDゲート', '3입력 NAND 게이트')}
      </text>
      {/* NAND body */}
      <path
        d="M 238 34 L 274 34 A 48 48 0 0 1 274 130 L 238 130 Z"
        fill={l ? '#fff1ea' : '#ffffff'}
        stroke={l ? C.orange : '#233746'}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="327" cy="82" r="5.5" fill="#fbf9f4" stroke="#0c1a26" strokeWidth="2" />
      <line
        x1="332.5"
        y1="82"
        x2="396"
        y2="82"
        stroke={l ? C.orange : C.idle}
        strokeWidth={l ? 3 : 1.8}
        strokeLinecap="round"
      />
      <rect
        x="396"
        y="69"
        width="30"
        height="26"
        rx="7"
        fill={l ? C.orange : '#ffffff'}
        stroke={l ? C.orange : '#c7d5df'}
        strokeWidth="1.2"
      />
      <text
        x="411"
        y="87"
        textAnchor="middle"
        fontSize="13"
        fontWeight={700}
        fill={l ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {l}
      </text>
      {l ? <circle cx="450" cy="82" r="15" fill={C.orange} opacity="0.2" /> : null}
      <circle
        cx="450"
        cy="82"
        r="8.5"
        fill={l ? '#ff6a3d' : '#d7d3c8'}
        stroke={l ? '#ffb38f' : '#b9b3a5'}
        strokeWidth="1.5"
      />
      <text x="411" y="55" textAnchor="middle" fontSize="12" fontWeight={700} fill="#0c1a26" fontFamily={MONO}>
        L
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Main lab                                                            */
/* ------------------------------------------------------------------ */

export function DecoderLab(_props: LabProps) {
  const L = useL();
  const [addr, setAddr] = useState(3);
  const [e3, setE3] = useState(true);
  const [e1n, setE1n] = useState(false);
  const [e2n, setE2n] = useState(false);
  const [mode, setMode] = useState<'manual' | 'nand'>('manual');

  const enabled = e3 && !e1n && !e2n;
  const Y = Array.from({ length: 8 }, (_, i) => (enabled && i === addr ? 0 : 1));
  const active = enabled ? addr : -1;
  const NAND_SET = [3, 5, 6];
  const lOut = enabled && NAND_SET.includes(addr) ? 1 : 0;
  const bits = toBits(addr, 3);
  const disabledReasons = [!e3 ? 'E3 = 0' : null, e1n ? "E1' = 1" : null, e2n ? "E2' = 1" : null].filter(
    Boolean,
  ) as string[];

  const reset = () => {
    setAddr(3);
    setE3(true);
    setE1n(false);
    setE2n(false);
    setMode('manual');
  };

  const pickMinterm = (m: number) => {
    setAddr(m);
    setE3(true);
    setE1n(false);
    setE2n(false);
  };

  return (
    <LabFrame>
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-paper-50 to-white px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <div className="eyebrow">
            {L('74HC138 · 3 线 - 8 线译码器', '74HC138 · 3-to-8 line decoder', '74HC138 · 3線-8線デコーダ', '74HC138 · 3선-8선 디코더')}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
            {L(
              '把 3 位地址译成 8 路低有效选通',
              'Turn a 3-bit address into 8 active-low strobes',
              '3ビットアドレスを8本のアクティブLowストローブへ',
              '3비트 주소를 8개의 액티브 로우 스트로브로',
            )}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink/55">
            {L(
              '只有使能有效时，被选中的一路输出 0，其余全为 1；使能无效时 8 路全部为 1。',
              'Only when enabled does the selected output go to 0; the rest stay at 1. When disabled, all eight outputs are 1.',
              'イネーブル有効時のみ選択された出力が0、他はすべて1。無効時は8本すべて1になります。',
              '인에이블이 유효할 때만 선택된 출력이 0이고 나머지는 1입니다. 무효이면 8개 출력 모두 1입니다.',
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
        {/* ---------------- left column: diagram ---------------- */}
        <div className="space-y-4 lg:col-span-7">
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">
                {L('内部框图与引脚电平', 'Block diagram & live pin levels', '内部ブロック図とピンレベル', '내부 블록도와 핀 레벨')}
              </h4>
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill tone={enabled ? 'good' : 'bad'}>
                  {enabled
                    ? L('使能有效', 'Enabled', 'イネーブル有効', '인에이블 유효')
                    : L('禁止：输出全 1', 'Disabled: all outputs 1', 'ディセーブル：全出力1', '디스에이블: 출력 전부 1')}
                </StatusPill>
              </div>
            </div>
            <DecoderChip addr={addr} e3={e3} e1n={e1n} e2n={e2n} y={Y} enabled={enabled} nandMode={mode === 'nand'} />
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-signal shadow-[0_0_7px_#ee5b2b]" />
                {L("LED 亮 ⇔ Yn' = 0（被选中）", "LED on ⇔ Yn' = 0 (selected)", 'LED点灯 ⇔ Yn\' = 0（選択中）', "LED 점등 ⇔ Yn' = 0 (선택됨)")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-md bg-logic" />
                {L('实心引脚 = 有效电平', 'Filled pin = asserted level', '塗りつぶしピン = 有効レベル', '채워진 핀 = 유효 레벨')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="0 0 16 12" className="h-3 w-4">
                  <line x1="0" y1="6" x2="10" y2="6" stroke="#0c1a26" strokeWidth="1.6" />
                  <circle cx="10.5" cy="6" r="3.5" fill="#fbf9f4" stroke="#0c1a26" strokeWidth="1.6" />
                </svg>
                {L('小圆圈 = 低电平有效', 'Bubble = active-low pin', 'バブル = アクティブLow', '버블 = 액티브 로우')}
              </span>
              {mode === 'nand' ? (
                <span className="inline-flex items-center gap-1.5 text-current-dark">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-current" />
                  {L('青色标签 = 送入与非门', 'Teal labels = tapped into NAND', '青緑ラベル = NANDへ入力', '청록 라벨 = NAND 입력')}
                </span>
              ) : null}
            </div>
          </section>

          {mode === 'nand' ? (
            <section className="rounded-2xl border border-current/25 bg-current-soft/40 p-4">
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-[13px] font-bold text-ink">
                  {L('与非门组合：把三个最小项“或”起来', 'NAND combination: OR-ing three minterms', 'NAND組み合わせ：3つの最小項のOR', 'NAND 조합: 세 최소항의 OR')}
                </h4>
                <span className="font-mono text-[11px] font-bold text-current-dark">
                  L = ({Y[3]}·{Y[5]}·{Y[6]})' = {lOut}
                </span>
              </div>
              <p className="mb-2 text-[11px] leading-relaxed text-ink/55">
                {L(
                  "Y3'、Y5'、Y6' 中任意一路被选中即为 0；与非门只要有一个输入为 0，输出 L 就为 1。",
                  "Any selected line among Y3', Y5', Y6' goes to 0, and the NAND output L becomes 1 whenever at least one input is 0.",
                  'Y3\'、Y5\'、Y6\' のいずれかが選択されると0。NANDゲートは入力のどれかが0なら出力Lが1になります。',
                  "Y3', Y5', Y6' 중 하나라도 선택되면 0이 되고, NAND 게이트는 입력 중 하나만 0이어도 출력 L이 1이 됩니다.",
                )}
              </p>
              <NandCombine y={Y} l={lOut} />
              <div className="mt-2 rounded-xl border border-current/20 bg-white/75 px-3 py-2 font-mono text-[11.5px] leading-relaxed text-ink/75">
                L = (Y3'·Y5'·Y6')' = (m3'·m5'·m6')' = m3 + m5 + m6 = <span className="font-bold text-current-dark">Σm(3,5,6)</span>
              </div>
            </section>
          ) : null}
        </div>

        {/* ---------------- right column: controls ---------------- */}
        <div className="space-y-4 lg:col-span-5">
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <h4 className="text-[13px] font-bold text-ink">{L('输入控制', 'Input controls', '入力コントロール', '입력 제어')}</h4>

            {/* address */}
            <div className="mt-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-ink/55">
                  {L('地址输入 A2 A1 A0', 'Address A2 A1 A0', 'アドレス入力 A2 A1 A0', '주소 입력 A2 A1 A0')}
                </span>
                <span className="font-mono text-[10px] text-ink/40">A2 = MSB · A0 = LSB</span>
              </div>
              <div className="flex gap-2">
                <PinSwitch
                  label="A2"
                  level={((addr >> 2) & 1) as 0 | 1}
                  tone="logic"
                  onText={L('高电平', 'HIGH', 'High', 'High')}
                  offText={L('低电平', 'LOW', 'Low', 'Low')}
                  onClick={() => setAddr(addr ^ 4)}
                />
                <PinSwitch
                  label="A1"
                  level={((addr >> 1) & 1) as 0 | 1}
                  tone="logic"
                  onText={L('高电平', 'HIGH', 'High', 'High')}
                  offText={L('低电平', 'LOW', 'Low', 'Low')}
                  onClick={() => setAddr(addr ^ 2)}
                />
                <PinSwitch
                  label="A0"
                  level={(addr & 1) as 0 | 1}
                  tone="logic"
                  onText={L('高电平', 'HIGH', 'High', 'High')}
                  offText={L('低电平', 'LOW', 'Low', 'Low')}
                  onClick={() => setAddr(addr ^ 1)}
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 8 }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setAddr(i)}
                      className={cn(
                        'h-6 w-7 rounded-md border font-mono text-[10px] font-bold transition-colors',
                        addr === i
                          ? 'border-transparent bg-ink text-paper-50'
                          : mode === 'nand' && NAND_SET.includes(i)
                            ? 'border-current/30 bg-current-soft text-current-dark hover:border-current'
                            : 'border-ink/10 bg-white text-ink/55 hover:border-ink/30',
                      )}
                    >
                      {i}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-ink/60">
                  A2A1A0 = <span className="font-bold text-ink">{bits}</span> = {addr}
                </span>
              </div>
            </div>

            {/* enables */}
            <div className="mt-4 border-t border-ink/[0.07] pt-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-ink/55">
                  {L('使能端（E3 高有效，E1′ / E2′ 低有效）', "Enable pins (E3 active high, E1' / E2' active low)", 'イネーブル端子（E3 High有効、E1′ / E2′ Low有効）', "인에이블 핀 (E3 액티브 하이, E1' / E2' 액티브 로우)")}
                </span>
              </div>
              <div className="flex gap-2">
                <PinSwitch label="E3" level={e3 ? 1 : 0} tone="teal" onClick={() => setE3(!e3)} />
                <PinSwitch label="E2" over level={e2n ? 1 : 0} tone="signal" activeLow onClick={() => setE2n(!e2n)} />
                <PinSwitch label="E1" over level={e1n ? 1 : 0} tone="signal" activeLow onClick={() => setE1n(!e1n)} />
              </div>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {enabled ? (
                  <StatusPill tone="good">
                    {L('三个使能条件同时满足', 'All three enable conditions met', '3つのイネーブル条件を満たしています', '세 이네이블 조건 모두 충족')}
                  </StatusPill>
                ) : (
                  <>
                    <StatusPill tone="bad">{L('芯片被禁止', 'Chip disabled', 'チップはディセーブル', '칩 디스에이블')}</StatusPill>
                    <span className="font-mono text-[10.5px] text-ink/50">
                      {L('未满足：', 'Failing: ', '未充足：', '미충족: ')}
                      {disabledReasons.join(' · ')}
                    </span>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* mode + equation */}
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">{L('演示模式', 'Demo mode', 'デモモード', '데모 모드')}</h4>
              <Segmented
                size="sm"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'manual', label: L('手动模式', 'Manual', '手動モード', '수동 모드') },
                  { value: 'nand', label: L('用与非门实现 Σm(3,5,6)', 'NAND: Σm(3,5,6)', 'NANDで Σm(3,5,6)', 'NAND로 Σm(3,5,6)') },
                ]}
              />
            </div>

            <div className="mt-3 rounded-xl border border-ink/10 bg-ink/[0.03] p-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[15px] font-bold text-ink">Yi' = mi'</span>
                <span className="font-mono text-[10px] text-ink/45">i = 0 … 7</span>
              </div>
              <div className="mt-2 rounded-lg bg-white/85 px-2.5 py-2 font-mono text-[11.5px] leading-relaxed text-ink/75">
                {enabled ? (
                  <>
                    <span className="font-bold text-signal-dark">
                      Y{addr}' = m{addr}' = 0
                    </span>
                    <span className="text-ink/45">
                      {'  ·  '}
                      {L("其余 Yi' = 1", "all other Yi' = 1", '他の Yi\' = 1', "나머지 Yi' = 1")}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-bold text-signal-dark">Y0' … Y7' = 1</span>
                    <span className="ml-1.5 font-sans text-[10.5px] text-ink/50">
                      ({L('芯片禁止，无有效输出', 'disabled, no active output', 'ディセーブル、有効出力なし', '디스에이블, 유효 출력 없음')})
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-ink/55">
                {L(
                  'mi 是由 A2A1A0 决定的最小项。译码器相当于把地址“翻译”成一根拉低的选通线，输出带撇号表示低电平才是“有效”。',
                  "mi is the minterm chosen by A2A1A0. The decoder translates the address into one strobe pulled low; the prime marks an active-low output.",
                  'mi は A2A1A0 で決まる最小項。デコーダはアドレスを1本のLowストローブに変換します。プライム記号はアクティブLow出力を表します。',
                  'mi는 A2A1A0로 정해지는 최소항입니다. 디코더는 주소를 하나의 로우 스트로브로 변환하며, 프라임은 액티브 로우 출력을 뜻합니다.',
                )}
              </p>
            </div>

            {mode === 'manual' ? (
              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white/80 px-3 py-2.5">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                    {L('有效输出指示', 'Active output indicator', '有効出力インジケータ', '유효 출력 표시')}
                  </div>
                  <div className={cn('mt-0.5 font-mono text-base font-bold', enabled ? 'text-signal-dark' : 'text-ink/40')}>
                    {enabled ? `Y${addr}' = 0` : L('无（全部为 1）', 'None (all 1)', 'なし（すべて1）', '없음 (모두 1)')}
                  </div>
                </div>
                <span className="inline-flex items-center gap-2">
                  <span
                    className="inline-block h-4 w-4 rounded-full border transition-all"
                    style={{
                      background: enabled ? '#ee5b2b' : '#d7d3c8',
                      borderColor: enabled ? '#ee5b2b' : '#b9b3a5',
                      boxShadow: enabled ? '0 0 12px #ee5b2b99, inset 0 0 3px #fff8' : 'inset 0 1px 2px #0002',
                    }}
                  />
                  <span className={cn('font-mono text-xs font-bold', enabled ? 'text-signal-dark' : 'text-ink/40')}>
                    {enabled ? `Y${addr}'` : 'OFF'}
                  </span>
                </span>
              </div>
            ) : (
              <div className="mt-3 rounded-xl border border-current/25 bg-current-soft/50 p-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-current-dark/70">
                  {L('预设地址（点击切换并自动使能）', 'Preset addresses (click to jump & enable)', 'プリセットアドレス（クリックで移動＋有効化）', '프리셋 주소 (클릭 시 이동 및 인에이블)')}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {NAND_SET.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => pickMinterm(m)}
                      className={cn(
                        'rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold transition-all active:scale-95',
                        enabled && addr === m
                          ? 'border-transparent bg-current text-white shadow-sm'
                          : 'border-current/25 bg-white text-current-dark hover:border-current',
                      )}
                    >
                      m{m} · {toBits(m, 3)}
                    </button>
                  ))}
                </div>
                <div className="mt-2.5 rounded-lg bg-white/85 px-2.5 py-2 font-mono text-[11.5px] leading-relaxed text-ink/75">
                  L = (Y3'·Y5'·Y6')' = ({Y[3]}·{Y[5]}·{Y[6]})' ={' '}
                  <span className={cn('text-[13px] font-bold', lOut ? 'text-current-dark' : 'text-ink/50')}>{lOut}</span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-[11px] leading-relaxed text-ink/55">
                    {enabled
                      ? L(
                          '选中 m3 / m5 / m6 任意一行时，对应 Y′ 变 0，与非门输出 L = 1。',
                          "Selecting m3, m5 or m6 pulls the matching Y' to 0, so the NAND output L = 1.",
                          'm3 / m5 / m6 のいずれかを選ぶと対応するY′が0になり、NAND出力L = 1。',
                          "m3 / m5 / m6 중 하나를 선택하면 해당 Y'가 0이 되어 NAND 출력 L = 1.",
                        )
                      : L(
                          '芯片当前被禁止：Y3′ = Y5′ = Y6′ = 1，所以 L = (1·1·1)′ = 0。',
                          "The chip is disabled: Y3' = Y5' = Y6' = 1, hence L = (1·1·1)' = 0.",
                          'チップはディセーブル中：Y3′ = Y5′ = Y6′ = 1 なので L = (1·1·1)′ = 0。',
                          "칩이 디스에이블 상태: Y3' = Y5' = Y6' = 1이므로 L = (1·1·1)' = 0.",
                        )}
                  </p>
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/10 bg-white px-2.5 py-1 font-mono text-xs font-bold"
                    aria-live="polite"
                  >
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{
                        background: lOut ? '#0b7d79' : '#d7d3c8',
                        boxShadow: lOut ? '0 0 10px #0b7d7999' : 'none',
                      }}
                    />
                    <span className={lOut ? 'text-current-dark' : 'text-ink/45'}>L = {lOut}</span>
                  </span>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* ---------------- truth table ---------------- */}
        <section className="rounded-2xl border border-ink/10 bg-white/75 p-4 lg:col-span-12">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-[13px] font-bold text-ink">
                {L('功能表（真值表）', 'Function table (truth table)', '機能表（真理値表）', '기능표 (진리표)')}
              </h4>
              <p className="mt-0.5 text-[11px] text-ink/50">
                {L(
                  "每条地址行中只有被选中的 Y′ 为 0；使能无效时整张表全为 1，当前行不高亮。",
                  "In each address row only the selected Y' is 0; when disabled every output is 1 and no row is highlighted.",
                  '各アドレス行では選択された Y′ のみ 0。ディセーブル時はすべて 1 で、行はハイライトされません。',
                  "각 주소 행에서는 선택된 Y'만 0입니다. 디스에이블 시에는 모두 1이고 현재 행은 강조되지 않습니다.",
                )}
              </p>
            </div>
            {mode === 'nand' ? (
              <StatusPill tone="info">
                {L('高亮列 Y3′ / Y5′ / Y6′ 送入与非门', "Highlighted columns Y3' / Y5' / Y6' feed the NAND", 'ハイライト列 Y3′ / Y5′ / Y6′ をNANDへ', "강조 열 Y3' / Y5' / Y6'을 NAND로")}
              </StatusPill>
            ) : null}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-separate border-spacing-0 text-center font-mono text-[11px]">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-ink/45">
                  <th className="pb-2 pl-2 pr-1 text-left font-semibold">mi</th>
                  <th className="px-1.5 pb-2 font-semibold">E3</th>
                  <th className="px-1.5 pb-2 font-semibold">E2'</th>
                  <th className="px-1.5 pb-2 font-semibold">E1'</th>
                  <th className="px-1.5 pb-2 font-semibold">A2</th>
                  <th className="px-1.5 pb-2 font-semibold">A1</th>
                  <th className="px-1.5 pb-2 font-semibold">A0</th>
                  {Array.from({ length: 8 }, (_, i) => {
                    const tap = mode === 'nand' && NAND_SET.includes(i);
                    return (
                      <th
                        key={i}
                        className={cn(
                          'px-1.5 pb-2 font-semibold',
                          tap && '-mx-0.5 rounded-t-md bg-current-soft pb-2 pt-1 text-current-dark',
                        )}
                      >
                        Y{i}'
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 8 }, (_, row) => {
                  const isActiveRow = row === active;
                  const tapRow = mode === 'nand' && enabled && NAND_SET.includes(row);
                  const rowBg = isActiveRow ? 'bg-signal-soft' : tapRow ? 'bg-current-soft/60' : '';
                  const rowVals = Array.from({ length: 8 }, (_, i) => (enabled && i === row ? 0 : 1));
                  return (
                    <tr key={row} className={cn('transition-colors', rowBg)}>
                      <td className={cn('border-t border-ink/[0.07] py-1.5 pl-2 pr-1 text-left text-[10px] font-semibold', isActiveRow ? 'text-signal-dark' : 'text-ink/40')}>
                        {tapRow ? '● ' : ''}m{row}
                      </td>
                      <td className="border-t border-ink/[0.07] px-1.5 py-1.5">{e3 ? 1 : 0}</td>
                      <td className="border-t border-ink/[0.07] px-1.5 py-1.5">{e2n ? 1 : 0}</td>
                      <td className="border-t border-ink/[0.07] px-1.5 py-1.5">{e1n ? 1 : 0}</td>
                      <td className="border-t border-ink/[0.07] px-1.5 py-1.5">{(row >> 2) & 1}</td>
                      <td className="border-t border-ink/[0.07] px-1.5 py-1.5">{(row >> 1) & 1}</td>
                      <td className="border-t border-ink/[0.07] px-1.5 py-1.5">{row & 1}</td>
                      {rowVals.map((v, i) => {
                        const tap = mode === 'nand' && NAND_SET.includes(i);
                        return (
                          <td
                            key={i}
                            className={cn(
                              'border-t border-ink/[0.07] px-1.5 py-1.5',
                              tap && !isActiveRow && 'bg-current-soft/40',
                            )}
                          >
                            {v === 0 ? (
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-signal text-[10px] font-bold text-white shadow-[0_2px_6px_-1px_rgba(238,91,43,0.6)]">
                                0
                              </span>
                            ) : (
                              <span className="text-ink/35">1</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[10.5px] text-ink/45">
            {L(
              '注：表中使能列显示当前引脚电平；E2′ / E1′ 仅当为 0 时有效，E3 仅当为 1 时有效。',
              "Note: enable columns show the current pin levels; E2' / E1' are active only at 0, E3 only at 1.",
              '注：イネーブル列は現在のピンレベルを表示。E2′ / E1′ は0のとき、E3は1のときのみ有効です。',
              "참고: 이네이블 열은 현재 핀 레벨을 나타냅니다. E2' / E1'은 0일 때, E3는 1일 때만 유효합니다.",
            )}
          </p>
        </section>
      </div>
    </LabFrame>
  );
}

export default DecoderLab;
