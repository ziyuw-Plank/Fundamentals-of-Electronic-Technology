import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { cn, toBits } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import { LabFrame, Segmented, StatusPill } from '../components/lab/ui';
import type { LabProps } from './types';

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";
const ORANGE = '#ee5b2b';
const TEAL = '#0b7d79';
const BLUE = '#3d5bd9';
const IDLE = '#c3ced7';
const INK = '#0c1a26';

/* ------------------------------------------------------------------ */
/* Local controls                                                      */
/* ------------------------------------------------------------------ */

function PinTile({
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
  tone: 'logic' | 'signal';
  onText?: string;
  offText?: string;
  onClick: () => void;
}) {
  const L = useL();
  const asserted = activeLow ? level === 0 : level === 1;
  const toneCls = tone === 'signal' ? 'bg-signal' : 'bg-logic';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={asserted}
      className={cn(
        'flex min-w-[3.2rem] flex-1 flex-col items-center rounded-xl border px-2 py-2 transition-all active:scale-95',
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

function DataTile({
  label,
  value,
  selected,
  onClick,
}: {
  label: string;
  value: boolean;
  selected?: boolean;
  onClick: () => void;
}) {
  const L = useL();
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={value}
      className={cn(
        'relative flex flex-col items-center rounded-xl border px-2 pb-1.5 pt-2 transition-all active:scale-95',
        value
          ? 'border-transparent bg-signal text-white shadow-sm'
          : 'border-ink/15 bg-white text-ink/60 hover:border-ink/35',
        selected && 'ring-2 ring-current ring-offset-2 ring-offset-white',
      )}
    >
      <span className={cn('font-mono text-[10.5px] font-bold leading-none', selected && !value && 'text-current-dark')}>
        {label}
      </span>
      <span className="mt-1.5 font-mono text-lg font-bold leading-none">{value ? 1 : 0}</span>
      <span
        className={cn(
          'mt-1 text-[8.5px] font-bold leading-none',
          selected ? (value ? 'text-white/90' : 'text-current-dark') : 'opacity-0',
        )}
      >
        {L('选中', 'SEL', '選択', '선택')}
      </span>
    </button>
  );
}

function OutputTile({
  label,
  over,
  level,
  color,
  sub,
}: {
  label: string;
  over?: boolean;
  level: 0 | 1;
  color: string;
  sub: string;
}) {
  const on = level === 1;
  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-white/85 px-3 py-2.5">
      <div className="min-w-0">
        <div
          className={cn(
            'font-mono text-[13px] font-bold leading-none text-ink',
            over && 'overline decoration-[1.5px]',
          )}
        >
          {label}
        </div>
        <div className="mt-1.5 text-[10px] leading-snug text-ink/45">{sub}</div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span
          className={cn('font-mono text-2xl font-bold leading-none', !on && 'text-ink/30')}
          style={on ? { color } : undefined}
        >
          {level}
        </span>
        <span className="relative inline-flex h-6 w-6 items-center justify-center">
          {on ? <span className="absolute inset-0 rounded-full opacity-25" style={{ background: color }} /> : null}
          <span
            className="relative inline-block h-4 w-4 rounded-full border transition-all"
            style={{
              background: on ? color : '#d7d3c8',
              borderColor: on ? color : '#b9b3a5',
              boxShadow: on ? `0 0 11px ${color}aa, inset 0 0 3px #fff8` : 'inset 0 1px 2px #0002',
            }}
          />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 8-to-1 mux SVG with animated conducting channel                     */
/* ------------------------------------------------------------------ */

const DATA_Y = Array.from({ length: 8 }, (_, i) => 34 + i * 29);
const POLE = { x: 318, y: 136 };

function MuxChip({
  sel,
  data,
  enN,
  y,
  yn,
  enabled,
}: {
  sel: number;
  data: boolean[];
  enN: boolean;
  y: 0 | 1;
  yn: 0 | 1;
  enabled: boolean;
}) {
  const L = useL();
  const selY = DATA_Y[sel];
  const selPath = `M 62 ${selY} L 196 ${selY} L ${POLE.x} ${POLE.y}`;
  const yOn = y === 1;
  const ynOn = yn === 1;
  return (
    <svg viewBox="0 0 520 372" className="h-auto w-full" role="img" aria-label="74HC151 8-to-1 multiplexer switch diagram">
      {/* non-selected channels */}
      {DATA_Y.map((yy, i) => {
        if (i === sel) return null;
        const v = data[i];
        return (
          <g key={i}>
            <text x="10" y={yy + 4} fontSize="11" fontWeight={700} fill="#69879d" fontFamily={MONO}>
              D{i}
            </text>
            <rect
              x="38"
              y={yy - 11}
              width="24"
              height="22"
              rx="6"
              fill={v ? ORANGE : '#ffffff'}
              stroke={v ? ORANGE : '#c7d5df'}
              strokeWidth="1.2"
            />
            <text
              x="50"
              y={yy + 4}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={v ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {v ? 1 : 0}
            </text>
            <path
              d={`M 62 ${yy} L 196 ${yy} L ${POLE.x} ${POLE.y}`}
              fill="none"
              stroke="#e2e8ed"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="196" cy={yy} r="3" fill="#fbf9f4" stroke="#b9c4cd" strokeWidth="1.5" />
          </g>
        );
      })}

      {/* selected channel */}
      {enabled ? (
        <path d={selPath} fill="none" stroke={TEAL} strokeWidth="9" opacity="0.14" strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
      <path
        d={selPath}
        fill="none"
        stroke={enabled ? TEAL : '#9bb1c2'}
        strokeWidth={enabled ? 2.8 : 2}
        strokeDasharray={enabled ? undefined : '5 5'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {enabled ? (
        <path
          d={selPath}
          className="schematic-wire-flow"
          style={{ stroke: '#22bdb4', strokeWidth: 2.4 }}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
      <text x="10" y={selY + 4} fontSize="11.5" fontWeight={700} fill={enabled ? '#075b58' : '#48677d'} fontFamily={MONO}>
        D{sel}
      </text>
      <rect
        x="38"
        y={selY - 11}
        width="24"
        height="22"
        rx="6"
        fill={data[sel] ? ORANGE : '#ffffff'}
        stroke={data[sel] ? ORANGE : enabled ? TEAL : '#c7d5df'}
        strokeWidth={data[sel] ? 1.2 : 1.8}
      />
      <text
        x="50"
        y={selY + 4}
        textAnchor="middle"
        fontSize="11.5"
        fontWeight={700}
        fill={data[sel] ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {data[sel] ? 1 : 0}
      </text>
      <circle
        cx="196"
        cy={selY}
        r="4.4"
        fill={enabled ? TEAL : '#9bb1c2'}
        stroke="#ffffff"
        strokeWidth="1.6"
      />

      {/* convergence node */}
      <circle cx={POLE.x} cy={POLE.y} r="4.6" fill={yOn ? ORANGE : IDLE} stroke="#ffffff" strokeWidth="1.4" />

      {/* Y output */}
      <line
        x1={POLE.x}
        y1={POLE.y}
        x2="412"
        y2={POLE.y}
        stroke={yOn ? ORANGE : IDLE}
        strokeWidth={yOn ? 2.8 : 1.8}
        strokeLinecap="round"
      />
      <text x="424" y="113" textAnchor="middle" fontSize="12.5" fontWeight={700} fill={INK} fontFamily={MONO}>
        Y
      </text>
      <rect
        x="412"
        y={POLE.y - 12}
        width="24"
        height="24"
        rx="7"
        fill={yOn ? ORANGE : '#ffffff'}
        stroke={yOn ? ORANGE : '#c7d5df'}
        strokeWidth="1.2"
      />
      <text
        x="424"
        y={POLE.y + 4}
        textAnchor="middle"
        fontSize="12"
        fontWeight={700}
        fill={yOn ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {y}
      </text>
      <line x1="436" y1={POLE.y} x2="447.5" y2={POLE.y} stroke={yOn ? ORANGE : IDLE} strokeWidth={yOn ? 2.8 : 1.8} />
      {yOn ? <circle cx="456" cy={POLE.y} r="14" fill={ORANGE} opacity="0.2" /> : null}
      <circle
        cx="456"
        cy={POLE.y}
        r="7.5"
        fill={yOn ? '#ff6a3d' : '#d7d3c8'}
        stroke={yOn ? '#ffb38f' : '#b9b3a5'}
        strokeWidth="1.5"
      />

      {/* Y' branch with inverter */}
      <path
        d={`M ${POLE.x} ${POLE.y} L ${POLE.x} 236 L 350 236`}
        fill="none"
        stroke={yOn ? ORANGE : IDLE}
        strokeWidth={yOn ? 2.6 : 1.7}
        strokeLinejoin="round"
      />
      <polygon points="352,226 352,246 372,236" fill="#ffffff" stroke="#233746" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="377.5" cy="236" r="5.5" fill="#fbf9f4" stroke={INK} strokeWidth="2" />
      <line
        x1="383"
        y1="236"
        x2="412"
        y2="236"
        stroke={ynOn ? TEAL : IDLE}
        strokeWidth={ynOn ? 2.8 : 1.8}
        strokeLinecap="round"
      />
      <text x="424" y="213" textAnchor="middle" fontSize="12.5" fontWeight={700} fill={INK} fontFamily={MONO}>
        Y'
      </text>
      <rect
        x="412"
        y="224"
        width="24"
        height="24"
        rx="7"
        fill={ynOn ? TEAL : '#ffffff'}
        stroke={ynOn ? TEAL : '#c7d5df'}
        strokeWidth="1.2"
      />
      <text
        x="424"
        y="240"
        textAnchor="middle"
        fontSize="12"
        fontWeight={700}
        fill={ynOn ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {yn}
      </text>
      <line x1="436" y1="236" x2="447.5" y2="236" stroke={ynOn ? TEAL : IDLE} strokeWidth={ynOn ? 2.8 : 1.8} />
      {ynOn ? <circle cx="456" cy="236" r="14" fill={TEAL} opacity="0.2" /> : null}
      <circle
        cx="456"
        cy="236"
        r="7.5"
        fill={ynOn ? '#0b7d79' : '#d7d3c8'}
        stroke={ynOn ? '#7fd6d2' : '#b9b3a5'}
        strokeWidth="1.5"
      />

      {/* selector box */}
      <rect x="96" y="282" width="224" height="74" rx="14" fill="#0f2433" stroke={INK} strokeWidth="1.4" />
      <text x="110" y="302" fontSize="8.8" letterSpacing="1.1" fontWeight={600} fill="#9bb1c2" fontFamily={MONO}>
        SELECT S2 S1 S0
      </text>
      {[2, 1, 0].map((bit, k) => {
        const v = (sel >> bit) & 1;
        const bx = 160 + k * 28;
        return (
          <g key={bit}>
            <rect
              x={bx}
              y="310"
              width="22"
              height="22"
              rx="6"
              fill={v ? BLUE : '#1b3244'}
              stroke={v ? BLUE : '#3a5366'}
              strokeWidth="1.2"
            />
            <text
              x={bx + 11}
              y="325.5"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={v ? '#ffffff' : '#9bb1c2'}
              fontFamily={MONO}
            >
              {v}
            </text>
          </g>
        );
      })}
      <text x="248" y="326" fontSize="12" fontWeight={700} fill="#fbf9f4" fontFamily={MONO}>
        = {sel}
      </text>
      <text x="110" y="347" fontSize="10" fontWeight={600} fill={enabled ? '#6fd3cd' : '#ff9a70'} fontFamily={MONO}>
        {enN ? `E' = 1 · ${L('禁止', 'DISABLED', 'ディセーブル', '디스에이블')}` : `E' = 0 · ${L('使能', 'ENABLED', 'イネーブル', '인에이블')}`}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 4-to-1 mux example: L = AB + A'C                                    */
/* ------------------------------------------------------------------ */

const EX_Y = [64, 124, 184, 244];
const EX_POLE = { x: 318, y: 154 };

function Mux4Example({ a, b, c, idx, l }: { a: number; b: number; c: number; idx: number; l: 0 | 1 }) {
  const L = useL();
  const rows = [
    { name: 'D0', src: 'C', value: c === 1 },
    { name: 'D1', src: 'C', value: c === 1 },
    { name: 'D2', src: '0', value: false },
    { name: 'D3', src: '1', value: true },
  ];
  const selY = EX_Y[idx];
  const selPath = `M 120 ${selY} L 222 ${selY} L ${EX_POLE.x} ${EX_POLE.y}`;
  const lOn = l === 1;
  return (
    <svg viewBox="0 0 520 372" className="h-auto w-full" role="img" aria-label="4-to-1 multiplexer example">
      {rows.map((r, i) => {
        if (i === idx) return null;
        const yy = EX_Y[i];
        return (
          <g key={r.name}>
            <text x="10" y={yy + 4} fontSize="12" fontWeight={700} fill="#69879d" fontFamily={MONO}>
              {r.name} = {r.src}
            </text>
            <rect
              x="96"
              y={yy - 12}
              width="24"
              height="24"
              rx="6"
              fill={r.value ? ORANGE : '#ffffff'}
              stroke={r.value ? ORANGE : '#c7d5df'}
              strokeWidth="1.2"
            />
            <text
              x="108"
              y={yy + 4}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={r.value ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {r.value ? 1 : 0}
            </text>
            <path d={`M 120 ${yy} L 222 ${yy} L ${EX_POLE.x} ${EX_POLE.y}`} fill="none" stroke="#e2e8ed" strokeWidth="1.7" strokeLinejoin="round" />
            <circle cx="222" cy={yy} r="3.2" fill="#fbf9f4" stroke="#b9c4cd" strokeWidth="1.5" />
          </g>
        );
      })}

      {/* selected channel */}
      <path d={selPath} fill="none" stroke={TEAL} strokeWidth="9" opacity="0.14" strokeLinecap="round" strokeLinejoin="round" />
      <path d={selPath} fill="none" stroke={TEAL} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d={selPath}
        className="schematic-wire-flow"
        style={{ stroke: '#22bdb4', strokeWidth: 2.4 }}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="10" y={selY + 4} fontSize="12" fontWeight={700} fill="#075b58" fontFamily={MONO}>
        {rows[idx].name} = {rows[idx].src}
      </text>
      <rect
        x="96"
        y={selY - 12}
        width="24"
        height="24"
        rx="6"
        fill={rows[idx].value ? ORANGE : '#ffffff'}
        stroke={rows[idx].value ? ORANGE : TEAL}
        strokeWidth={rows[idx].value ? 1.2 : 1.8}
      />
      <text
        x="108"
        y={selY + 4}
        textAnchor="middle"
        fontSize="11.5"
        fontWeight={700}
        fill={rows[idx].value ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {rows[idx].value ? 1 : 0}
      </text>
      <circle cx="222" cy={selY} r="4.6" fill={TEAL} stroke="#ffffff" strokeWidth="1.6" />
      <text x="238" y={selY + 4} fontSize="10.5" fontWeight={700} fill="#075b58" fontFamily={MONO}>
        {L('当前导通', 'conducting', '導通中', '도통 중')}
      </text>

      {/* convergence node and L output */}
      <circle cx={EX_POLE.x} cy={EX_POLE.y} r="4.8" fill={lOn ? ORANGE : IDLE} stroke="#ffffff" strokeWidth="1.4" />
      <line
        x1={EX_POLE.x}
        y1={EX_POLE.y}
        x2="412"
        y2={EX_POLE.y}
        stroke={lOn ? ORANGE : IDLE}
        strokeWidth={lOn ? 2.8 : 1.8}
        strokeLinecap="round"
      />
      <text x="424" y="131" textAnchor="middle" fontSize="12.5" fontWeight={700} fill={INK} fontFamily={MONO}>
        L
      </text>
      <rect
        x="412"
        y={EX_POLE.y - 12}
        width="24"
        height="24"
        rx="7"
        fill={lOn ? ORANGE : '#ffffff'}
        stroke={lOn ? ORANGE : '#c7d5df'}
        strokeWidth="1.2"
      />
      <text
        x="424"
        y={EX_POLE.y + 4}
        textAnchor="middle"
        fontSize="12"
        fontWeight={700}
        fill={lOn ? '#ffffff' : '#48677d'}
        fontFamily={MONO}
      >
        {l}
      </text>
      <line x1="436" y1={EX_POLE.y} x2="447.5" y2={EX_POLE.y} stroke={lOn ? ORANGE : IDLE} strokeWidth={lOn ? 2.8 : 1.8} />
      {lOn ? <circle cx="456" cy={EX_POLE.y} r="14" fill={ORANGE} opacity="0.2" /> : null}
      <circle
        cx="456"
        cy={EX_POLE.y}
        r="7.5"
        fill={lOn ? '#ff6a3d' : '#d7d3c8'}
        stroke={lOn ? '#ffb38f' : '#b9b3a5'}
        strokeWidth="1.5"
      />

      {/* selector box */}
      <rect x="96" y="282" width="224" height="74" rx="14" fill="#0f2433" stroke={INK} strokeWidth="1.4" />
      <text x="110" y="302" fontSize="8.8" letterSpacing="1" fontWeight={600} fill="#9bb1c2" fontFamily={MONO}>
        SELECT S1 = A , S0 = B
      </text>
      {[a, b].map((v, k) => {
        const bx = 122 + k * 28;
        return (
          <g key={k}>
            <rect
              x={bx}
              y="310"
              width="22"
              height="22"
              rx="6"
              fill={v ? BLUE : '#1b3244'}
              stroke={v ? BLUE : '#3a5366'}
              strokeWidth="1.2"
            />
            <text
              x={bx + 11}
              y="325.5"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={v ? '#ffffff' : '#9bb1c2'}
              fontFamily={MONO}
            >
              {v}
            </text>
          </g>
        );
      })}
      <text x="186" y="326" fontSize="11.5" fontWeight={700} fill="#fbf9f4" fontFamily={MONO}>
        = {abBits(a, b)} → D{idx}
      </text>
      <text x="110" y="347" fontSize="10" fontWeight={600} fill="#6fd3cd" fontFamily={MONO}>
        {`E' = 0 · ${L('固定使能', 'TIED ENABLED', '常時有効', '항상 인에이블')}`}
      </text>
    </svg>
  );
}

function abBits(a: number, b: number) {
  return `${a}${b}`;
}

/* ------------------------------------------------------------------ */
/* Main lab                                                            */
/* ------------------------------------------------------------------ */

const DEFAULT_DATA = [true, false, true, true, false, true, false, true];

export function MuxLab(_props: LabProps) {
  const L = useL();
  const [mode, setMode] = useState<'free' | 'example'>('free');
  // 74HC151 state
  const [sel, setSel] = useState(5);
  const [data, setData] = useState<boolean[]>(DEFAULT_DATA);
  const [enN, setEnN] = useState(false);
  // 4:1 example state
  const [ea, setEa] = useState(false);
  const [eb, setEb] = useState(true);
  const [ec, setEc] = useState(true);

  const enabled = !enN;
  const y = (enabled && data[sel] ? 1 : 0) as 0 | 1;
  const yn = (y ? 0 : 1) as 0 | 1;

  const exD = [ec, ec, false, true];
  const exIdx = (ea ? 2 : 0) | (eb ? 1 : 0);
  const exY = (exD[exIdx] ? 1 : 0) as 0 | 1;
  const exExpr = (ea && eb) || (!ea && ec) ? 1 : 0;

  const reset = () => {
    setMode('free');
    setSel(5);
    setData(DEFAULT_DATA);
    setEnN(false);
    setEa(false);
    setEb(true);
    setEc(true);
  };

  return (
    <LabFrame>
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-paper-50 to-white px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <div className="eyebrow">
            {L('74HC151 · 8 选 1 数据选择器', '74HC151 · 8-to-1 multiplexer', '74HC151 · 8入力1出力マルチプレクサ', '74HC151 · 8대1 멀티플렉서')}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
            {L(
              '用地址选通一路数据，送到输出 Y',
              'Route one of eight data inputs to output Y',
              'アドレスで8本のデータから1本を選び、Yへ出力',
              '주소로 8개 데이터 중 하나를 선택해 출력 Y로 전달',
            )}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-ink/55">
            {L(
              "E' = 0 时 Y 等于被选中的 Dk；E' = 1 时输出被禁止：Y = 0、Y' = 1。",
              "With E' = 0, Y follows the selected Dk; with E' = 1 the output is disabled: Y = 0 and Y' = 1.",
              'E\' = 0 のとき Y は選択された Dk に等しく、E\' = 1 では出力が禁止され Y = 0、Y\' = 1 になります。',
              "E' = 0이면 Y는 선택된 Dk를 따르고, E' = 1이면 출력이 금지되어 Y = 0, Y' = 1이 됩니다.",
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
        {/* mode switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-12">
          <Segmented
            value={mode}
            onChange={setMode}
            options={[
              { value: 'free', label: L('自由探索 74HC151', 'Explore 74HC151', '74HC151 を自由に操作', '74HC151 자유 탐색') },
              { value: 'example', label: L("4 选 1 实现 L(A,B,C) = AB + A'C", "4-to-1 mux example: L = AB + A'C", "4入力1出力で L = AB + A'C を実現", "4대1로 L = AB + A'C 구현") },
            ]}
          />
          <span className="text-[11px] text-ink/45">
            {mode === 'free'
              ? L('数据选择器 / 多路开关', 'Data selector / multiplexer', 'データセレクタ / マルチプレクサ', '데이터 선택기 / 멀티플렉서')
              : L('用数据选择器实现组合逻辑函数', 'Combinational logic with a multiplexer', 'マルチプレクサによる組合せ論理の実現', '멀티플렉서로 조합 논리 구현')}
          </span>
        </div>

        {mode === 'free' ? (
          <>
            {/* ---------------- left: diagram ---------------- */}
            <div className="space-y-4 lg:col-span-7">
              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-[13px] font-bold text-ink">
                    {L('动态开关示意：8 路数据汇入输出', 'Live switch: eight inputs funnel to the output', '動的スイッチ：8入力を出力へ', '동적 스위치: 8개 입력이 출력으로')}
                  </h4>
                  <StatusPill tone={enabled ? 'good' : 'bad'}>
                    {enabled
                      ? L(`使能有效：Y = D${sel}`, `Enabled: Y = D${sel}`, `イネーブル有効：Y = D${sel}`, `인에이블 유효: Y = D${sel}`)
                      : L("禁止：Y = 0, Y' = 1", "Disabled: Y = 0, Y' = 1", "ディセーブル：Y = 0, Y' = 1", "디스에이블: Y = 0, Y' = 1")}
                  </StatusPill>
                </div>
                <MuxChip sel={sel} data={data} enN={enN} y={y} yn={yn} enabled={enabled} />
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-1 w-5 rounded-full bg-current" />
                    {L('青色流动线 = 当前导通的通道', 'Teal flowing line = conducting channel', '青緑の流れる線 = 現在導通しているチャネル', '청록 흐르는 선 = 현재 도통 채널')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-signal" />
                    {L('橙色 = 逻辑 1（LED 亮）', 'Orange = logic 1 (LED on)', 'オレンジ = 論理1（LED点灯）', '주황 = 논리 1 (LED 점등)')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-current" />
                    {L("青色 = Y' 为 1", "Teal = Y' is 1", '青緑 = Y\' が1', "청록 = Y'가 1")}
                  </span>
                </div>
              </section>
            </div>

            {/* ---------------- right: controls ---------------- */}
            <div className="space-y-4 lg:col-span-5">
              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <h4 className="text-[13px] font-bold text-ink">{L('选择端、使能端与数据输入', 'Select, enable & data inputs', '選択入力・イネーブル・データ入力', '선택, 인에이블 및 데이터 입력')}</h4>

                <div className="mt-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-ink/55">
                      {L('选择输入 S2 S1 S0 与使能 E′', "Select S2 S1 S0 & enable E'", '選択入力 S2 S1 S0 と E′', "선택 입력 S2 S1 S0와 이네이블 E'")}
                    </span>
                    <span className="font-mono text-[10px] text-ink/40">S2 = MSB</span>
                  </div>
                  <div className="flex items-stretch gap-2">
                    <PinTile
                      label="S2"
                      level={((sel >> 2) & 1) as 0 | 1}
                      tone="logic"
                      onText="HIGH"
                      offText="LOW"
                      onClick={() => setSel(sel ^ 4)}
                    />
                    <PinTile
                      label="S1"
                      level={((sel >> 1) & 1) as 0 | 1}
                      tone="logic"
                      onText="HIGH"
                      offText="LOW"
                      onClick={() => setSel(sel ^ 2)}
                    />
                    <PinTile
                      label="S0"
                      level={(sel & 1) as 0 | 1}
                      tone="logic"
                      onText="HIGH"
                      offText="LOW"
                      onClick={() => setSel(sel ^ 1)}
                    />
                    <div className="w-px shrink-0 bg-ink/10" />
                    <PinTile label="E" over level={enN ? 1 : 0} activeLow tone="signal" onClick={() => setEnN(!enN)} />
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 8 }, (_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setSel(i)}
                          className={cn(
                            'h-6 w-7 rounded-md border font-mono text-[10px] font-bold transition-colors',
                            sel === i
                              ? 'border-transparent bg-current text-white'
                              : 'border-ink/10 bg-white text-ink/55 hover:border-ink/30',
                          )}
                        >
                          {i}
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-ink/60">
                      S2S1S0 = <span className="font-bold text-ink">{toBits(sel, 3)}</span> = {sel}
                    </span>
                  </div>
                </div>

                <div className="mt-4 border-t border-ink/[0.07] pt-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-ink/55">
                      {L('数据输入 D0 – D7（点击翻转电平）', 'Data inputs D0 – D7 (click to flip)', 'データ入力 D0 – D7（クリックで反転）', '데이터 입력 D0 – D7 (클릭하여 반전)')}
                    </span>
                    <span className="rounded-full bg-current-soft px-2 py-0.5 font-mono text-[9.5px] font-bold text-current-dark">
                      {L('青框 = 选中通道', 'teal ring = selected', '青緑枠 = 選択中', '청록 테두리 = 선택됨')}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {data.map((v, i) => (
                      <DataTile
                        key={i}
                        label={`D${i}`}
                        value={v}
                        selected={sel === i}
                        onClick={() => setData(data.map((d, k) => (k === i ? !d : d)))}
                      />
                    ))}
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <h4 className="text-[13px] font-bold text-ink">{L('输出与表达式', 'Outputs & expression', '出力と式', '출력과 수식')}</h4>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <OutputTile label="Y" level={y} color={ORANGE} sub={L('原码输出', 'True output', '正相出力', '정상 출력')} />
                  <OutputTile label="Y'" over level={yn} color={TEAL} sub={L('反码输出', 'Complement output', '反転出力', '보수 출력')} />
                </div>
                {!enabled ? (
                  <div className="mt-2.5">
                    <StatusPill tone="warn">
                      {L("E' = 1：输出被禁止，Y 强制为 0、Y' 强制为 1", "E' = 1: outputs disabled, Y forced to 0 and Y' forced to 1", "E' = 1：出力禁止により Y は 0、Y' は 1 に固定", "E' = 1: 출력 금지로 Y는 0, Y'는 1로 고정")}
                    </StatusPill>
                  </div>
                ) : null}

                <div className="mt-3 rounded-xl border border-ink/10 bg-ink/[0.03] p-3">
                  <div className="font-mono text-[12.5px] font-bold leading-relaxed text-ink">
                    Y = Σ m<sub>i</sub>·D<sub>i</sub> = m<sub>0</sub>D<sub>0</sub> + m<sub>1</sub>D<sub>1</sub> + … + m<sub>7</sub>D<sub>7</sub>
                  </div>
                  <div className="mt-2 rounded-lg bg-white/85 px-2.5 py-2 font-mono text-[12px] leading-relaxed text-ink/75">
                    {enabled ? (
                      <>
                        <span className="text-ink/50">Y = m{sel}·D{sel} = </span>
                        <span className={cn('font-bold', y ? 'text-signal-dark' : 'text-ink/60')}>
                          1 · {data[sel] ? 1 : 0} = {y}
                        </span>
                        <span className="ml-1.5 text-[10.5px] text-ink/45">
                          {L('（只有 m5 = 1，其余 m 为 0）'.replace('m5', `m${sel}`), `(only m${sel} = 1, all other m = 0)`, `（m${sel} のみ 1、他の m は 0）`, `(m${sel}만 1, 나머지 m은 0)`)}
                        </span>
                      </>
                    ) : (
                      <span className="font-bold text-signal-dark">
                        E' = 1 → Y = 0 , Y' = 1
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-ink/55">
                    {L(
                      'mi 是选择端的最小项：只有 S2S1S0 等于 i 时 mi = 1，相当于把第 i 路数据接通到输出。',
                      'mi is the select minterm: mi = 1 only when S2S1S0 equals i, which connects data input i to the output.',
                      'mi は選択入力の最小項で、S2S1S0 が i に等しいときだけ mi = 1 となり、入力 i を出力へ接続します。',
                      'mi는 선택 입력의 최소항으로, S2S1S0가 i와 같을 때만 mi = 1이 되어 i번 데이터 입력을 출력에 연결합니다.',
                    )}
                  </p>
                </div>
              </section>
            </div>

            {/* ---------------- channel table ---------------- */}
            <section className="rounded-2xl border border-ink/10 bg-white/75 p-4 lg:col-span-12">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="text-[13px] font-bold text-ink">
                    {L('通道选择表（当前数据与使能下的输出）', 'Channel table (output with current data & enable)', 'チャネル選択表（現在のデータとイネーブルでの出力）', '채널 선택표 (현재 데이터와 인에이블 기준 출력)')}
                  </h4>
                  <p className="mt-0.5 text-[11px] text-ink/50">
                    {L(
                      "每一行表示“如果把 S2S1S0 拨到该通道”，Y 会输出什么；青框行是当前选中的通道。",
                      "Each row shows what Y would output if S2S1S0 were set to that channel; the teal row is the current selection.",
                      '各行は「S2S1S0 をそのチャネルにした場合」の Y 出力を示します。青緑の行が現在の選択です。',
                      "각 행은 S2S1S0를 해당 채널로 했을 때 Y 출력을 나타냅니다. 청록 행이 현재 선택된 채널입니다.",
                    )}
                  </p>
                </div>
                {!enabled ? (
                  <StatusPill tone="warn">
                    {L("E' = 1：整张表 Y 全为 0、Y' 全为 1", "E' = 1: every Y is 0 and every Y' is 1", "E' = 1：表中の Y はすべて 0、Y' はすべて 1", "E' = 1: 표의 모든 Y는 0, Y'는 1")}
                  </StatusPill>
                ) : null}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[660px] border-separate border-spacing-0 text-center font-mono text-[11px]">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wider text-ink/45">
                      <th className="pb-2 pl-2 pr-1 text-left font-semibold">{L('通道 i', 'Channel i', 'チャネル i', '채널 i')}</th>
                      <th className="px-2 pb-2 font-semibold">S2</th>
                      <th className="px-2 pb-2 font-semibold">S1</th>
                      <th className="px-2 pb-2 font-semibold">S0</th>
                      <th className="px-2 pb-2 font-semibold">mi</th>
                      <th className="px-2 pb-2 font-semibold">Di</th>
                      <th className="px-2 pb-2 font-semibold">mi · Di</th>
                      <th className="px-2 pb-2 font-semibold text-signal-dark/70">Y</th>
                      <th className="px-2 pb-2 font-semibold text-current-dark/70">Y'</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: 8 }, (_, i) => {
                      const isSel = enabled && sel === i;
                      const rowY = isSel && data[i] ? 1 : 0;
                      const rowYn = rowY ? 0 : 1;
                      const miDi = isSel && data[i] ? 1 : 0;
                      return (
                        <tr key={i} className={cn(isSel ? 'bg-current-soft/70' : '')}>
                          <td className={cn('border-t border-ink/[0.07] py-1.5 pl-2 pr-1 text-left font-semibold', isSel ? 'text-current-dark' : 'text-ink/45')}>
                            {isSel ? '● ' : ''}D{i}
                          </td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">{(i >> 2) & 1}</td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">{(i >> 1) & 1}</td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">{i & 1}</td>
                          <td className={cn('border-t border-ink/[0.07] px-2 py-1.5 font-semibold', isSel ? 'text-current-dark' : 'text-ink/35')}>
                            {isSel ? 1 : 0}
                          </td>
                          <td className={cn('border-t border-ink/[0.07] px-2 py-1.5', isSel ? 'font-bold text-ink' : 'text-ink/50')}>
                            {data[i] ? 1 : 0}
                          </td>
                          <td className={cn('border-t border-ink/[0.07] px-2 py-1.5', miDi ? 'font-bold text-signal-dark' : 'text-ink/35')}>{miDi}</td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">
                            {rowY === 1 ? (
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-signal text-[10px] font-bold text-white shadow-[0_2px_6px_-1px_rgba(238,91,43,0.6)]">
                                1
                              </span>
                            ) : (
                              <span className="text-ink/35">0</span>
                            )}
                          </td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">
                            {rowYn === 1 ? (
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-current text-[10px] font-bold text-white">
                                1
                              </span>
                            ) : (
                              <span className="text-ink/35">0</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[10.5px] text-ink/45">
                {L(
                  "Y' 是 Y 经过反相器后的输出，所以任何情况下 Y 与 Y' 总是相反；表中 Y' 列已按反码计算。",
                  "Y' is Y after an inverter, so Y and Y' are always complements; the Y' column is already inverted.",
                  'Y\' は Y をインバータで反転した出力なので、常に Y と Y\' は相補関係にあります。',
                  "Y'는 Y를 인버터로 반전한 출력이므로 항상 Y와 Y'는 서로 보수입니다.",
                )}
              </p>
            </section>
          </>
        ) : (
          <>
            {/* ---------------- example mode: left ---------------- */}
            <div className="space-y-4 lg:col-span-7">
              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-[13px] font-bold text-ink">
                    {L('4 选 1 数据选择器实现三变量函数', 'Implementing a 3-variable function with a 4-to-1 mux', '4入力1出力マルチプレクサで3変数関数を実現', '4대1 멀티플렉서로 3변수 함수 구현')}
                  </h4>
                  <StatusPill tone={exY ? 'good' : 'neutral'}>L = {exY}</StatusPill>
                </div>
                <Mux4Example a={ea ? 1 : 0} b={eb ? 1 : 0} c={ec ? 1 : 0} idx={exIdx} l={exY} />
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-1 w-5 rounded-full bg-current" />
                    {L('青色流动线 = 当前导通的通道', 'Teal flowing line = conducting channel', '青緑の流れる線 = 現在導通しているチャネル', '청록 흐르는 선 = 현재 도통 채널')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-signal" />
                    {L('橙色 = 逻辑 1（LED 亮）', 'Orange = logic 1 (LED on)', 'オレンジ = 論理1（LED点灯）', '주황 = 논리 1 (LED 점등)')}
                  </span>
                </div>
              </section>
            </div>

            {/* ---------------- example mode: right ---------------- */}
            <div className="space-y-4 lg:col-span-5">
              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <h4 className="text-[13px] font-bold text-ink">{L('输入变量 A、B、C', 'Input variables A, B, C', '入力変数 A、B、C', '입력 변수 A, B, C')}</h4>
                <div className="mt-3 flex gap-2">
                  <PinTile
                    label="A"
                    level={ea ? 1 : 0}
                    tone="logic"
                    onText="HIGH"
                    offText="LOW"
                    onClick={() => setEa(!ea)}
                  />
                  <PinTile
                    label="B"
                    level={eb ? 1 : 0}
                    tone="logic"
                    onText="HIGH"
                    offText="LOW"
                    onClick={() => setEb(!eb)}
                  />
                  <PinTile
                    label="C"
                    level={ec ? 1 : 0}
                    tone="logic"
                    onText="HIGH"
                    offText="LOW"
                    onClick={() => setEc(!ec)}
                  />
                </div>
                <p className="mt-2.5 text-[11px] leading-relaxed text-ink/55">
                  {L(
                    "把 A、B 接到选择端 S1、S0（A 为高位），数据端按 D0 = D1 = C、D2 = 0、D3 = 1 接线，输出就是 L = AB + A'C。",
                    "Wire A and B to selects S1 and S0 (A is the high bit) and set D0 = D1 = C, D2 = 0, D3 = 1; the output is then L = AB + A'C.",
                    "A、B を選択端 S1、S0（A が上位）へ、データ端を D0 = D1 = C、D2 = 0、D3 = 1 と配線すると、出力は L = AB + A'C になります。",
                    "A, B를 선택 단자 S1, S0(A가 상위 비트)에 연결하고 데이터 단자를 D0 = D1 = C, D2 = 0, D3 = 1로 배선하면 출력은 L = AB + A'C가 됩니다.",
                  )}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    { k: 'D0', term: "A'B'·C", val: ec ? 1 : 0, on: exIdx === 0 },
                    { k: 'D1', term: "A'B·C", val: ec ? 1 : 0, on: exIdx === 1 },
                    { k: 'D2', term: "AB'·0", val: 0, on: exIdx === 2 },
                    { k: 'D3', term: 'AB·1', val: 1, on: exIdx === 3 },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className={cn(
                        'flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 font-mono text-[11px] transition-colors',
                        row.on ? 'border-current/40 bg-current-soft/70' : 'border-ink/10 bg-white/70',
                      )}
                    >
                      <span className={cn('font-bold', row.on ? 'text-current-dark' : 'text-ink/55')}>{row.k}</span>
                      <span className="text-ink/55">{row.term}</span>
                      <span
                        className={cn(
                          'inline-flex h-5 w-5 items-center justify-center rounded-md text-[10px] font-bold',
                          row.val ? 'bg-signal text-white' : 'bg-ink/[0.06] text-ink/45',
                        )}
                      >
                        {row.val}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
                <h4 className="text-[13px] font-bold text-ink">{L('映射关系与验证', 'Mapping & verification', 'マッピングと検証', '매핑과 검증')}</h4>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white/85 px-3 py-2.5">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                      {L('当前输出 L（LED）', 'Current output L (LED)', '現在の出力 L（LED）', '현재 출력 L (LED)')}
                    </div>
                    <div className="mt-0.5 font-mono text-[12px] text-ink/60">
                      A={ea ? 1 : 0} · B={eb ? 1 : 0} · C={ec ? 1 : 0} → 选择 D{exIdx} = {exD[exIdx] ? 'C' : '0'} = {exY}
                    </div>
                  </div>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className={cn('font-mono text-2xl font-bold', exY ? 'text-signal-dark' : 'text-ink/30')}>{exY}</span>
                    <span className="relative inline-flex h-6 w-6 items-center justify-center">
                      {exY ? <span className="absolute inset-0 rounded-full bg-signal opacity-25" /> : null}
                      <span
                        className="relative inline-block h-4 w-4 rounded-full border"
                        style={{
                          background: exY ? '#ee5b2b' : '#d7d3c8',
                          borderColor: exY ? '#ee5b2b' : '#b9b3a5',
                          boxShadow: exY ? '0 0 11px #ee5b2baa, inset 0 0 3px #fff8' : 'inset 0 1px 2px #0002',
                        }}
                      />
                    </span>
                  </span>
                </div>

                <div className="mt-3 rounded-xl border border-current/25 bg-current-soft/40 p-3">
                  <div className="font-mono text-[12px] font-bold leading-relaxed text-ink">
                    L = A'B'·D<sub>0</sub> + A'B·D<sub>1</sub> + AB'·D<sub>2</sub> + AB·D<sub>3</sub>
                  </div>
                  <div className="mt-1.5 font-mono text-[12px] leading-relaxed text-ink/75">
                    = A'B'·C + A'B·C + AB'·0 + AB·1 = A'C + AB
                  </div>
                  <div className="mt-2 rounded-lg bg-white/85 px-2.5 py-2 font-mono text-[12px] leading-relaxed">
                    <span className="text-ink/55">AB + A'C = ({ea ? 1 : 0}·{eb ? 1 : 0}) + ({ea ? 0 : 1}·{ec ? 1 : 0}) = {exExpr}</span>
                    <span className={cn('ml-2 font-bold', exExpr === exY ? 'text-current-dark' : 'text-signal-dark')}>
                      {exExpr === exY ? '✓ 与数据选择器输出一致' : '✗ 不一致'}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-ink/55">
                  {L(
                    "原理：2 位选择端把 4 路数据压缩成 1 路输出，正好对应 3 变量函数的 4 个最小项分组；把 C 或它的反变量接到数据端，就能省掉外加门电路。",
                    "Why it works: the 2-bit select folds four data inputs into one output, matching the four minterm pairs of a 3-variable function; feeding C or its complement into the data pins saves extra gates.",
                    '原理：2ビット選択で4入力を1出力にまとめると、3変数関数の4組の最小項ペアに対応します。データ端に C やその反転を入れることで追加のゲートを減らせます。',
                    '원리: 2비트 선택으로 4개 데이터를 1개 출력으로 묶으면 3변수 함수의 최소항 쌍 4개에 대응합니다. 데이터 단자에 C 또는 그 반전을 넣으면 추가 게이트를 줄일 수 있습니다.',
                  )}
                </p>
              </section>
            </div>

            {/* ---------------- example table ---------------- */}
            <section className="rounded-2xl border border-ink/10 bg-white/75 p-4 lg:col-span-12">
              <div className="mb-3">
                <h4 className="text-[13px] font-bold text-ink">
                  {L('4 选 1 推导表：每个 AB 组合选通哪一路？', '4-to-1 derivation table: which channel does each AB pick?', '4入力1出力の導出表：各 AB でどのチャネルが選ばれる？', '4대1 유도표: 각 AB 조합에서 어떤 채널이 선택될까?')}
                </h4>
                <p className="mt-0.5 text-[11px] text-ink/50">
                  {L(
                    "青框行为当前 A、B 对应的通道；D 列的电平随 C 实时变化。",
                    "The teal row is the channel selected by the current A and B; the D value follows C in real time.",
                    '青緑の行が現在の A、B で選ばれるチャネルです。D 列のレベルは C に連動して変化します。',
                    '청록 행이 현재 A, B가 선택한 채널이며, D 열의 값은 C에 따라 실시간으로 변합니다.',
                  )}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-separate border-spacing-0 text-center font-mono text-[11px]">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-wider text-ink/45">
                      <th className="px-2 pb-2 font-semibold">A</th>
                      <th className="px-2 pb-2 font-semibold">B</th>
                      <th className="px-2 pb-2 font-semibold">{L('选通通道', 'Channel', 'チャネル', '채널')}</th>
                      <th className="px-2 pb-2 font-semibold">{L('数据接线', 'Data wiring', 'データ配線', '데이터 배선')}</th>
                      <th className="px-2 pb-2 font-semibold">{L('当前电平', 'Live value', '現在のレベル', '현재 값')}</th>
                      <th className="px-2 pb-2 font-semibold text-signal-dark/70">L</th>
                      <th className="px-2 pb-2 font-semibold">{L('对应乘积项', 'Product term', '積項', '곱항')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { a: 0, b: 0, k: 0, wire: 'D0 = C', val: ec ? 1 : 0, term: "A'B'·C" },
                      { a: 0, b: 1, k: 1, wire: 'D1 = C', val: ec ? 1 : 0, term: "A'B·C" },
                      { a: 1, b: 0, k: 2, wire: 'D2 = 0', val: 0, term: '0' },
                      { a: 1, b: 1, k: 3, wire: 'D3 = 1', val: 1, term: 'AB' },
                    ].map((r) => {
                      const isSel = exIdx === r.k;
                      return (
                        <tr key={r.k} className={cn(isSel ? 'bg-current-soft/70' : '')}>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">{r.a}</td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">{r.b}</td>
                          <td className={cn('border-t border-ink/[0.07] px-2 py-1.5 font-bold', isSel ? 'text-current-dark' : 'text-ink/45')}>
                            {isSel ? '● ' : ''}D{r.k}
                          </td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">{r.wire}</td>
                          <td className={cn('border-t border-ink/[0.07] px-2 py-1.5', isSel ? 'font-bold text-ink' : 'text-ink/50')}>
                            {r.val}
                          </td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5">
                            {r.val === 1 ? (
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-signal text-[10px] font-bold text-white shadow-[0_2px_6px_-1px_rgba(238,91,43,0.6)]">
                                1
                              </span>
                            ) : (
                              <span className="text-ink/35">0</span>
                            )}
                          </td>
                          <td className="border-t border-ink/[0.07] px-2 py-1.5 text-ink/60">{r.term}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </div>
    </LabFrame>
  );
}

export default MuxLab;
