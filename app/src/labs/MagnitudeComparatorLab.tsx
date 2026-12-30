import { useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { cn, toBits } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import { LabFrame, StatusPill } from '../components/lab/ui';
import type { LabProps } from './types';

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";
const INK = '#0c1a26';
const A_COL = '#3d5bd9';
const B_COL = '#0b7d79';
const COL = { gt: '#ee5b2b', eq: '#1e8a52', lt: '#7a4dd8' } as const;
const FLOW = { gt: '#ffc29e', eq: '#9be7bd', lt: '#d3c4ff' } as const;
const RESULT_SVG = { gt: '#ff7a4d', eq: '#3ecf8e', lt: '#a78bfa' } as const;

type Bit = 0 | 1;
type Rel = 'gt' | 'eq' | 'lt' | 'none';

/* ------------------------------------------------------------------ */
/* Local controls                                                      */
/* ------------------------------------------------------------------ */

function BitTile({
  label,
  value,
  tone,
  onClick,
}: {
  label: string;
  value: Bit;
  tone: 'logic' | 'current';
  onClick: () => void;
}) {
  const on = value === 1;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      aria-label={label}
      className={cn(
        'flex flex-col items-center rounded-lg border px-1 py-1.5 transition-all active:scale-95',
        on
          ? tone === 'logic'
            ? 'border-transparent bg-logic text-white shadow-sm'
            : 'border-transparent bg-current text-white shadow-sm'
          : 'border-ink/15 bg-white text-ink/55 hover:border-ink/35',
      )}
    >
      <span className="font-mono text-[9.5px] font-bold leading-none opacity-85">{label}</span>
      <span className="mt-1 font-mono text-base font-bold leading-none">{value}</span>
    </button>
  );
}

function NumberControl({
  name,
  value,
  onChange,
  tone,
}: {
  name: string;
  value: number;
  onChange: (v: number) => void;
  tone: 'logic' | 'current';
}) {
  const L = useL();
  const accent = tone === 'logic' ? 'text-logic' : 'text-current';
  const stepBtn =
    'flex h-8 w-8 items-center justify-center rounded-lg border border-ink/12 bg-white text-ink/70 transition-colors hover:border-ink/30 hover:text-ink disabled:cursor-not-allowed disabled:opacity-35';
  return (
    <div className="rounded-xl border border-ink/10 bg-white/85 p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className={cn('font-mono text-sm font-extrabold', accent)}>{name}</span>
          <span className="font-mono text-[11px] text-ink/50">{toBits(value, 4)}₂</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className={stepBtn}
            onClick={() => onChange(Math.max(0, value - 1))}
            disabled={value <= 0}
            aria-label={`${name} − 1`}
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-7 text-center font-mono text-lg font-bold leading-none text-ink">{value}</span>
          <button
            type="button"
            className={stepBtn}
            onClick={() => onChange(Math.min(15, value + 1))}
            disabled={value >= 15}
            aria-label={`${name} + 1`}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
        {[3, 2, 1, 0].map((bit) => (
          <BitTile
            key={bit}
            label={`${name}${bit}`}
            value={(((value >> bit) & 1) as Bit)}
            tone={tone}
            onClick={() => onChange(value ^ (1 << bit))}
          />
        ))}
      </div>
      <input
        type="range"
        min={0}
        max={15}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn('mt-2.5', tone === 'logic' && 'range-logic', tone === 'current' && 'range-teal')}
        aria-label={L(`${name} 的数值（0–15）`, `${name} value (0–15)`, `${name} の値（0–15）`, `${name} 값 (0–15)`)}
      />
    </div>
  );
}

function CascadeButton({
  label,
  level,
  color,
  ignored,
  onClick,
}: {
  label: string;
  level: Bit;
  color: string;
  ignored: boolean;
  onClick: () => void;
}) {
  const L = useL();
  const on = level === 1;
  const solid = on && !ignored;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        'flex min-w-[4.5rem] flex-1 flex-col items-center rounded-xl border px-1.5 py-2 transition-all active:scale-95',
        solid
          ? 'border-transparent text-white shadow-md'
          : ignored
            ? 'border-dashed border-ink/20 bg-white/50 text-ink/45'
            : 'border-ink/15 bg-white text-ink/60 hover:border-ink/35',
      )}
      style={solid ? { background: color } : undefined}
    >
      <span
        className={cn('font-mono text-[10.5px] font-bold leading-none tracking-tight', solid && 'text-white/90')}
        style={!on && !ignored ? { color } : undefined}
      >
        {label}
      </span>
      <span className="mt-1.5 font-mono text-xl font-bold leading-none">{level}</span>
      <span className={cn('mt-1.5 text-[9px] font-semibold leading-none', solid ? 'text-white/85' : 'text-ink/40')}>
        {ignored
          ? L('被忽略', 'IGNORED', '無視', '무시됨')
          : on
            ? L('高电平', 'HIGH', 'HIGH', 'HIGH')
            : L('低电平', 'LOW', 'LOW', 'LOW')}
      </span>
    </button>
  );
}

function OutputRow({ label, desc, value, color }: { label: string; desc: string; value: Bit; color: string }) {
  const on = value === 1;
  return (
    <div
      className="flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-white/85 px-3 py-2.5 transition-colors"
      style={on ? { borderColor: `${color}55`, background: `${color}0a` } : undefined}
    >
      <div className="min-w-0">
        <div className="font-mono text-[13px] font-bold leading-none text-ink">{label}</div>
        <div className="mt-1.5 text-[10px] leading-snug text-ink/45">{desc}</div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className={cn('font-mono text-2xl font-bold leading-none', !on && 'text-ink/30')} style={on ? { color } : undefined}>
          {value}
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
/* 74HC85-style block diagram                                          */
/* ------------------------------------------------------------------ */

function ComparatorBlock({
  a,
  b,
  iGT,
  iEQ,
  iLT,
  gt,
  eq,
  lt,
  ignored,
  result,
}: {
  a: number;
  b: number;
  iGT: boolean;
  iEQ: boolean;
  iLT: boolean;
  gt: boolean;
  eq: boolean;
  lt: boolean;
  ignored: boolean;
  result: Rel;
}) {
  const L = useL();
  const outputs: { label: string; value: boolean; color: string; y: number; desc: string }[] = [
    { label: 'QA>B', value: gt, color: COL.gt, y: 112, desc: L('A 大于 B', 'A greater than B', 'A が B より大きい', 'A가 B보다 큼') },
    { label: 'QA=B', value: eq, color: COL.eq, y: 170, desc: L('A 等于 B', 'A equal to B', 'A と B が等しい', 'A와 B가 같음') },
    { label: 'QA<B', value: lt, color: COL.lt, y: 228, desc: L('A 小于 B', 'A less than B', 'A が B より小さい', 'A가 B보다 작음') },
  ];
  const cascade: { label: string; value: boolean; color: string; y: number }[] = [
    { label: 'I(A>B)', value: iGT, color: COL.gt, y: 222 },
    { label: 'I(A=B)', value: iEQ, color: COL.eq, y: 256 },
    { label: 'I(A<B)', value: iLT, color: COL.lt, y: 290 },
  ];
  const resultText = result === 'gt' ? 'A > B' : result === 'lt' ? 'A < B' : result === 'eq' ? 'A = B' : 'A ? B';
  const resultColor = result === 'gt' ? RESULT_SVG.gt : result === 'lt' ? RESULT_SVG.lt : result === 'eq' ? RESULT_SVG.eq : '#9bb1c2';
  const resultNote =
    result === 'none'
      ? L('级联输入无效 → 输出全为 0', 'Invalid cascade → all outputs 0', 'カスケード入力無効 → 出力はすべて 0', '캐스케이드 입력 무효 → 출력 모두 0')
      : ignored
        ? L('A ≠ B：级联输入被忽略', 'A ≠ B: cascade inputs ignored', 'A ≠ B：カスケード入力は無視', 'A ≠ B: 캐스케이드 입력 무시')
        : L('A = B：输出由级联输入决定', 'A = B: cascade inputs decide', 'A = B：出力はカスケード入力で決定', 'A = B: 캐스케이드 입력이 결정');

  return (
    <svg viewBox="0 0 660 352" className="h-auto w-full" role="img" aria-label="74HC85 4-bit magnitude comparator block diagram">
      {/* A input row */}
      <text x="8" y="96" fontSize="14" fontWeight={700} fill={A_COL} fontFamily={MONO}>
        A
      </text>
      {[0, 1, 2, 3].map((j) => {
        const bit = 3 - j;
        const v = (a >> bit) & 1;
        const x = 24 + j * 30;
        return (
          <g key={`a${bit}`}>
            <text x={x + 12} y="68" textAnchor="middle" fontSize="8.5" fontWeight={600} fill="#8fa4b5" fontFamily={MONO}>
              A{bit}
            </text>
            <rect
              x={x}
              y="80"
              width="24"
              height="24"
              rx="6"
              fill={v ? A_COL : '#ffffff'}
              stroke={v ? A_COL : '#c7d5df'}
              strokeWidth="1.2"
            />
            <text
              x={x + 12}
              y="96"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={v ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {v}
            </text>
          </g>
        );
      })}
      <line x1="138" y1="92" x2="197" y2="92" stroke={A_COL} strokeWidth="3" strokeLinecap="round" />
      <polygon points="191,87 191,97 200,92" fill={A_COL} />

      {/* B input row */}
      <text x="8" y="141" fontSize="14" fontWeight={700} fill={B_COL} fontFamily={MONO}>
        B
      </text>
      {[0, 1, 2, 3].map((j) => {
        const bit = 3 - j;
        const v = (b >> bit) & 1;
        const x = 24 + j * 30;
        return (
          <g key={`b${bit}`}>
            <text x={x + 12} y="115" textAnchor="middle" fontSize="8.5" fontWeight={600} fill="#8fa4b5" fontFamily={MONO}>
              B{bit}
            </text>
            <rect
              x={x}
              y="125"
              width="24"
              height="24"
              rx="6"
              fill={v ? B_COL : '#ffffff'}
              stroke={v ? B_COL : '#c7d5df'}
              strokeWidth="1.2"
            />
            <text
              x={x + 12}
              y="141"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={v ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {v}
            </text>
          </g>
        );
      })}
      <line x1="138" y1="137" x2="197" y2="137" stroke={B_COL} strokeWidth="3" strokeLinecap="round" />
      <polygon points="191,132 191,142 200,137" fill={B_COL} />

      {/* cascade inputs */}
      <text x="8" y="194" fontSize="9" fontWeight={600} fill="#8fa4b5">
        {L('级联输入', 'CASCADE IN', 'カスケード入力', '캐스케이드 입력')}
      </text>
      {cascade.map((c) => {
        const lit = c.value && !ignored;
        return (
          <g key={c.label}>
            <text
              x="8"
              y={c.y + 4}
              fontSize="10.5"
              fontWeight={700}
              fill={ignored ? '#9bb1c2' : c.color}
              fontFamily={MONO}
            >
              {c.label}
            </text>
            <rect
              x="72"
              y={c.y - 11}
              width="26"
              height="22"
              rx="6"
              fill={lit ? c.color : '#ffffff'}
              stroke={lit ? c.color : c.value ? '#c3ced7' : '#d5dde4'}
              strokeWidth="1.2"
            />
            <text
              x="85"
              y={c.y + 4}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight={700}
              fill={lit ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {c.value ? 1 : 0}
            </text>
            <line
              x1="98"
              y1={c.y}
              x2="200"
              y2={c.y}
              stroke={lit ? c.color : c.value ? '#c3ced7' : '#c7d5df'}
              strokeWidth={lit ? 2.8 : 1.8}
              strokeDasharray={ignored ? '5 5' : undefined}
              strokeLinecap="round"
            />
            {lit ? (
              <line
                x1="98"
                y1={c.y}
                x2="200"
                y2={c.y}
                className="schematic-wire-flow"
                style={{ stroke: c.color, strokeWidth: 2, opacity: 0.9 }}
                strokeLinecap="round"
              />
            ) : null}
          </g>
        );
      })}

      {/* chip body */}
      <rect x="200" y="52" width="260" height="272" rx="20" fill="#0f2433" stroke={INK} strokeWidth="1.4" />
      <text x="330" y="83" textAnchor="middle" fontSize="15" fontWeight={700} fill="#fbf9f4" fontFamily={MONO}>
        74HC85
      </text>
      <text x="330" y="98" textAnchor="middle" fontSize="7.2" letterSpacing="1" fontWeight={600} fill="#9bb1c2" fontFamily={MONO}>
        4-BIT MAGNITUDE COMPARATOR
      </text>
      <line x1="220" y1="110" x2="440" y2="110" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" />

      <text x="330" y="178" textAnchor="middle" fontSize="26" fontWeight={800} fill={resultColor} fontFamily={MONO}>
        {resultText}
      </text>
      <text x="330" y="200" textAnchor="middle" fontSize="8.6" fontWeight={600} fill="#9bb1c2">
        {resultNote}
      </text>

      {/* live values inside the chip */}
      <rect x="222" y="258" width="104" height="26" rx="8" fill="#17324a" stroke="#2c4a61" strokeWidth="1" />
      <text x="274" y="275" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#a9c0ff" fontFamily={MONO}>
        A = {a}
      </text>
      <rect x="334" y="258" width="104" height="26" rx="8" fill="#17324a" stroke="#2c4a61" strokeWidth="1" />
      <text x="386" y="275" textAnchor="middle" fontSize="10.5" fontWeight={700} fill="#8fe0dc" fontFamily={MONO}>
        B = {b}
      </text>

      {/* chip pins */}
      {[92, 137, 222, 256, 290].map((y) => (
        <circle key={`lp${y}`} cx="200" cy={y} r="3.6" fill="#1c3a52" stroke="#7fa0b8" strokeWidth="1.2" />
      ))}
      {[112, 170, 228].map((y) => (
        <circle key={`rp${y}`} cx="460" cy={y} r="3.6" fill="#1c3a52" stroke="#7fa0b8" strokeWidth="1.2" />
      ))}

      {/* outputs */}
      {outputs.map((o) => {
        const on = o.value;
        return (
          <g key={o.label}>
            <line
              x1="460"
              y1={o.y}
              x2="536"
              y2={o.y}
              stroke={on ? o.color : '#b8c4ce'}
              strokeWidth={on ? 2.8 : 1.8}
              strokeLinecap="round"
            />
            {on ? (
              <line
                x1="460"
                y1={o.y}
                x2="536"
                y2={o.y}
                className="schematic-wire-flow"
                style={{ stroke: FLOW[o.label === 'QA>B' ? 'gt' : o.label === 'QA=B' ? 'eq' : 'lt'], strokeWidth: 2.1 }}
                strokeLinecap="round"
              />
            ) : null}
            <rect
              x="486"
              y={o.y - 12}
              width="26"
              height="24"
              rx="7"
              fill={on ? o.color : '#ffffff'}
              stroke={on ? o.color : '#c7d5df'}
              strokeWidth="1.3"
            />
            <text
              x="499"
              y={o.y + 4}
              textAnchor="middle"
              fontSize="12"
              fontWeight={700}
              fill={on ? '#ffffff' : '#48677d'}
              fontFamily={MONO}
            >
              {on ? 1 : 0}
            </text>
            {on ? <circle cx="544" cy={o.y} r="15" fill={o.color} opacity="0.2" /> : null}
            <circle
              cx="544"
              cy={o.y}
              r="8"
              fill={on ? o.color : '#d7d3c8'}
              stroke={on ? '#ffffff' : '#b9b3a5'}
              strokeOpacity={on ? 0.5 : 1}
              strokeWidth="1.5"
            />
            {on ? <circle cx="541.2" cy={o.y - 2.8} r="2.2" fill="#ffffff" opacity="0.55" /> : null}
            <text x="560" y={o.y - 1} fontSize="12.5" fontWeight={700} fill={INK} fontFamily={MONO}>
              {o.label}
            </text>
            <text x="560" y={o.y + 12} fontSize="9" fontWeight={500} fill="#69879d">
              {o.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Main lab                                                            */
/* ------------------------------------------------------------------ */

export default function MagnitudeComparatorLab(_props: LabProps) {
  const L = useL();
  const [a, setA] = useState(10);
  const [b, setB] = useState(10);
  const [iGT, setIGT] = useState(false);
  const [iEQ, setIEQ] = useState(true);
  const [iLT, setILT] = useState(false);

  const cmp = a > b ? 1 : a < b ? -1 : 0;
  const ignored = cmp !== 0;
  const gt = cmp > 0 || (cmp === 0 && iGT);
  const eq = cmp === 0 && iEQ;
  const lt = cmp < 0 || (cmp === 0 && iLT);
  const gtBit: Bit = gt ? 1 : 0;
  const eqBit: Bit = eq ? 1 : 0;
  const ltBit: Bit = lt ? 1 : 0;
  const cascadeCount = (iGT ? 1 : 0) + (iEQ ? 1 : 0) + (iLT ? 1 : 0);
  const cascadeWarn = cmp === 0 && cascadeCount !== 1;
  const result: Rel = gt ? 'gt' : lt ? 'lt' : eq ? 'eq' : 'none';

  let decisiveBit: number | null = null;
  for (let bit = 3; bit >= 0; bit--) {
    if (((a >> bit) & 1) !== ((b >> bit) & 1)) {
      decisiveBit = bit;
      break;
    }
  }

  const resultColor = result === 'gt' ? COL.gt : result === 'lt' ? COL.lt : result === 'eq' ? COL.eq : '#69879d';
  const resultSymbol = result === 'gt' ? '>' : result === 'lt' ? '<' : result === 'eq' ? '=' : '?';
  const activeRule: 'gt' | 'lt' | 'eq' = cmp > 0 ? 'gt' : cmp < 0 ? 'lt' : 'eq';

  const reset = () => {
    setA(10);
    setB(10);
    setIGT(false);
    setIEQ(true);
    setILT(false);
  };

  const rules: {
    key: 'gt' | 'lt' | 'eq';
    num: string;
    title: string;
    formula: string;
    color: string;
    desc: string;
  }[] = [
    {
      key: 'gt',
      num: '1',
      title: 'A > B',
      formula: 'QA>B = 1, QA=B = 0, QA<B = 0',
      color: COL.gt,
      desc: L(
        '从最高位 A3 与 B3 开始逐位向下比较，遇到第一个不同的位就立即判定。若该位 A 为 1、B 为 0，则 A > B：低位不再影响结果，级联输入也被忽略。',
        'Compare from the most significant bits A3 and B3 downward; the first bit that differs decides immediately. If A has 1 and B has 0 there, then A > B: lower bits do not matter and the cascade inputs are ignored.',
        '最上位 A3 と B3 から順に比較し、最初に異なるビットで即座に決まります。そのビットで A が 1、B が 0 なら A > B となり、下位ビットやカスケード入力は影響しません。',
        '최상위 A3와 B3부터 차례로 비교하며, 처음으로 다른 비트에서 바로 결정됩니다. 그 비트에서 A가 1, B가 0이면 A > B이고, 하위 비트와 캐스케이드 입력은 영향을 주지 않습니다.',
      ),
    },
    {
      key: 'lt',
      num: '2',
      title: 'A < B',
      formula: 'QA>B = 0, QA=B = 0, QA<B = 1',
      color: COL.lt,
      desc: L(
        '同样从最高位开始比较。若第一个不同的位上 A 为 0、B 为 1，则 A < B：QA<B 输出 1，其余两个输出为 0，级联输入被忽略。',
        'Again compare from the most significant bit. If at the first differing bit A has 0 and B has 1, then A < B: QA<B outputs 1, the other two outputs are 0, and the cascade inputs are ignored.',
        '同じく最上位から比較します。最初に異なるビットで A が 0、B が 1 なら A < B となり、QA<B が 1、残り 2 つは 0 で、カスケード入力は無視されます。',
        '마찬가지로 최상위부터 비교합니다. 처음으로 다른 비트에서 A가 0, B가 1이면 A < B이며 QA<B가 1, 나머지 두 출력은 0이고 캐스케이드 입력은 무시됩니다.',
      ),
    },
    {
      key: 'eq',
      num: '3',
      title: 'A = B',
      formula: 'QA>B = I(A>B), QA=B = I(A=B), QA<B = I(A<B)',
      color: COL.eq,
      desc: L(
        'A、B 的 4 个对应位全部相同。此时输出直接复制级联输入。单片使用时通常令 I(A=B) = 1；多片级联时，由高位片的输出驱动低位片的级联输入，高位片相等时才轮到低位片决定。',
        'All four bit pairs of A and B are equal. The outputs then copy the cascade inputs directly. A single chip usually ties I(A=B) = 1; in multi-chip expansion the higher-order chip drives the lower-order cascade inputs, and the lower chip only decides when the higher one is equal.',
        'A と B の 4 ビットがすべて等しい場合、出力はカスケード入力をそのままコピーします。単体では通常 I(A=B) = 1 に固定し、多段拡張では上位チップの出力を下位チップのカスケード入力へ接続し、上位が等しいときだけ下位が決定します。',
        'A와 B의 4비트가 모두 같으면 출력은 캐스케이드 입력을 그대로 복사합니다. 단독 사용 시 보통 I(A=B) = 1로 고정하고, 여러 칩을 확장할 때는 상위 칩의 출력을 하위 칩의 캐스케이드 입력에 연결해 상위가 같을 때만 하위가 결정합니다.',
      ),
    },
  ];

  return (
    <LabFrame>
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-paper-50 to-white px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <div className="eyebrow">
            {L('74HC85 · 4 位数值比较器', '74HC85 · 4-bit magnitude comparator', '74HC85 · 4ビット数値比較器', '74HC85 · 4비트 크기 비교기')}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
            {L('比较两个 4 位二进制数 A 与 B 的大小', 'Compare two 4-bit binary numbers A and B', '2 つの 4 ビット 2 進数 A と B の大小を比較', '두 4비트 2진수 A와 B의 크기를 비교')}
          </h3>
          <p className="mt-1 max-w-3xl text-xs leading-relaxed text-ink/55">
            {L(
              '从最高位开始逐位比较，结果由第一个不同的位决定；若 4 位全部相等，输出就由级联输入 I(A>B)、I(A=B)、I(A<B) 决定。级联输入让多片 74HC85 可以串接成 8 位、12 位等更宽的比较器。',
              'Bits are compared from the most significant down, and the first difference decides the result. If all four bits are equal, the outputs follow the cascade inputs I(A>B), I(A=B), I(A<B), which let multiple 74HC85 chips be chained into 8-bit, 12-bit or wider comparators.',
              '最上位から順に比較し、最初に異なるビットで結果が決まります。4 ビットすべてが等しい場合は、カスケード入力 I(A>B)、I(A=B)、I(A<B) が出力を決めます。この入力により複数の 74HC85 を連結し、8 ビットや 12 ビットの比較器へ拡張できます。',
              '최상위부터 차례로 비교해 처음으로 다른 비트가 결과를 결정합니다. 4비트가 모두 같으면 캐스케이드 입력 I(A>B), I(A=B), I(A<B)가 출력을 결정하며, 이를 통해 여러 74HC85를 연결해 8비트, 12비트 등 더 넓은 비교기를 만들 수 있습니다.',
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
        {/* ---------------- left: block diagram ---------------- */}
        <div className="space-y-4 lg:col-span-7">
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">
                {L('74HC85 功能框图：A、B 总线、级联输入与三路输出', '74HC85 block diagram: A/B buses, cascade inputs and three outputs', '74HC85 機能ブロック図：A・B バス、カスケード入力、3 出力', '74HC85 기능 블록도: A/B 버스, 캐스케이드 입력, 3개 출력')}
              </h4>
              <StatusPill tone={result === 'none' ? 'warn' : ignored ? 'info' : 'good'}>
                {result === 'none'
                  ? L('输出无效', 'Invalid outputs', '出力無効', '출력 무효')
                  : ignored
                    ? L('由 A、B 直接决定', 'Decided by A and B', 'A・B で直接決定', 'A, B가 직접 결정')
                    : L('由级联输入决定', 'Decided by cascade inputs', 'カスケード入力で決定', '캐스케이드 입력이 결정')}
              </StatusPill>
            </div>
            <ComparatorBlock
              a={a}
              b={b}
              iGT={iGT}
              iEQ={iEQ}
              iLT={iLT}
              gt={gt}
              eq={eq}
              lt={lt}
              ignored={ignored}
              result={result}
            />
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10.5px] text-ink/55">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: A_COL }} />
                {L('蓝色 = A 的位为 1', 'Blue = bit of A is 1', '青 = A のビットが 1', '파랑 = A의 비트가 1')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: B_COL }} />
                {L('青色 = B 的位为 1', 'Teal = bit of B is 1', '青緑 = B のビットが 1', '청록 = B의 비트가 1')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COL.gt }} />
                QA&gt;B
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COL.eq }} />
                QA=B
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: COL.lt }} />
                QA&lt;B
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0 w-5 border-t-2 border-dashed border-ink/35" />
                {L('虚线 = 级联输入被忽略', 'Dashed = cascade input ignored', '破線 = カスケード入力は無視', '점선 = 캐스케이드 입력 무시')}
              </span>
            </div>
          </section>

          {/* rules */}
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-[13px] font-bold text-ink">
                  {L('比较规则：从最高位开始，先看谁大', 'Comparison rules: the most significant difference wins', '比較ルール：最上位から見て、最初の違いが勝つ', '비교 규칙: 최상위부터 보고 처음 다른 비트가 결정')}
                </h4>
                <p className="mt-0.5 text-[11px] text-ink/50">
                  {L('高亮卡片 = 当前 A、B 正在使用的规则。', 'The highlighted card is the rule currently used by A and B.', 'ハイライトされたカードが、現在の A、B に適用されているルールです。', '강조된 카드가 현재 A, B에 적용되는 규칙입니다.')}
                </p>
              </div>
              <span className="font-mono text-[11px] text-ink/45">
                A={toBits(a, 4)}₂ · B={toBits(b, 4)}₂
              </span>
            </div>

            <div className="grid gap-2.5">
              {rules.map((rule) => {
                const active = activeRule === rule.key;
                return (
                  <div
                    key={rule.key}
                    className={cn('rounded-xl border p-3 transition-colors', active ? 'bg-white shadow-sm' : 'border-ink/10 bg-white/55')}
                    style={
                      active
                        ? { borderColor: `${rule.color}77`, boxShadow: `inset 3px 0 0 ${rule.color}` }
                        : undefined
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-bold text-white"
                          style={{ background: rule.color }}
                        >
                          {rule.num}
                        </span>
                        <span className="font-mono text-[12.5px] font-bold text-ink">{rule.title}</span>
                      </div>
                      {active ? (
                        <StatusPill tone="neutral" className="!px-2 !py-0.5 !text-[10px]">
                          {L('当前规则', 'ACTIVE', '適用中', '적용 중')}
                        </StatusPill>
                      ) : null}
                    </div>
                    <div
                      className="mt-2 rounded-lg px-2.5 py-1.5 font-mono text-[11.5px] font-semibold leading-relaxed"
                      style={{
                        background: active ? `${rule.color}12` : 'rgba(12,26,38,0.035)',
                        color: active ? rule.color : 'rgba(12,26,38,0.58)',
                      }}
                    >
                      {rule.formula}
                    </div>
                    <p className={cn('mt-2 text-[11px] leading-relaxed', active ? 'text-ink/65' : 'text-ink/45')}>{rule.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 rounded-xl border border-current/20 bg-current-soft/40 p-3">
              <p className="text-[11px] leading-relaxed text-ink/65">
                {L(
                  '多片扩展：把高位芯片（负责高 4 位）的 QA>B、QA=B、QA<B 分别接到低位芯片的 I(A>B)、I(A=B)、I(A<B)。只要高位片不相等，高位片的输出就决定最终结果；只有高位片相等时，低位片的结果才会通过级联输入传出来。',
                  'Multi-chip expansion: connect QA>B, QA=B and QA<B of the higher-order chip to I(A>B), I(A=B) and I(A<B) of the lower-order chip. Whenever the high-order nibbles differ, the high chip decides the final outputs; only when they are equal does the low chip decide through the cascade inputs.',
                  '多段拡張：上位チップ（上位 4 ビット担当）の QA>B、QA=B、QA<B を下位チップの I(A>B)、I(A=B)、I(A<B) へそれぞれ接続します。上位チップが等しくない場合は上位チップの出力が最終結果を決め、上位が等しいときだけ下位チップの結果がカスケード入力を通って現れます。',
                  '다중 칩 확장: 상위 칩(상위 4비트 담당)의 QA>B, QA=B, QA<B를 하위 칩의 I(A>B), I(A=B), I(A<B)에 각각 연결합니다. 상위 칩이 다르면 상위 칩의 출력이 최종 결과를 결정하고, 상위가 같을 때만 하위 칩의 결과가 캐스케이드 입력을 통해 전달됩니다.',
                )}
              </p>
            </div>
          </section>
        </div>

        {/* ---------------- right: controls ---------------- */}
        <div className="space-y-4 lg:col-span-5">
          {/* number inputs */}
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">{L('输入两个 4 位二进制数 A、B', 'Enter two 4-bit binary numbers A and B', '2 つの 4 ビット 2 進数 A、B を入力', '두 4비트 2진수 A, B 입력')}</h4>
              <span className="font-mono text-[11px] text-ink/45">0 – 15</span>
            </div>
            <div className="mt-3 space-y-3">
              <NumberControl name="A" value={a} onChange={setA} tone="logic" />
              <NumberControl name="B" value={b} onChange={setB} tone="current" />
            </div>

            <div className="mt-3">
              <div className="mb-1.5 text-[11px] font-semibold text-ink/55">
                {L('逐位比较（A3、B3 为最高位）', 'Bit-by-bit comparison (A3, B3 are the MSBs)', 'ビットごとの比較（A3、B3 が最上位）', '비트별 비교 (A3, B3가 최상위)')}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[3, 2, 1, 0].map((bit) => {
                  const ab = (a >> bit) & 1;
                  const bb = (b >> bit) & 1;
                  const sym = ab === bb ? '=' : ab > bb ? '>' : '<';
                  const decisive = decisiveBit === bit;
                  return (
                    <div
                      key={bit}
                      className={cn(
                        'rounded-lg border px-1.5 py-1.5 text-center transition-colors',
                        decisive ? 'border-signal/50 bg-signal-soft/60' : 'border-ink/10 bg-white/80',
                      )}
                    >
                      <div className="font-mono text-[9px] font-semibold uppercase tracking-wide text-ink/45">
                        bit {bit}
                        {bit === 3 ? ' · MSB' : bit === 0 ? ' · LSB' : ''}
                      </div>
                      <div className="mt-1 font-mono text-[13px] font-bold leading-none">
                        <span style={{ color: A_COL }}>{ab}</span>
                        <span className={cn('mx-1', decisive ? 'text-signal-dark' : 'text-ink/40')}>{sym}</span>
                        <span style={{ color: B_COL }}>{bb}</span>
                      </div>
                      <div className={cn('mt-1 h-3 text-[8.5px] font-bold leading-none', decisive ? 'text-signal-dark' : 'text-transparent')}>
                        {L('决定位', 'DECIDES', '決定', '결정')}
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-2 text-[10.5px] leading-relaxed text-ink/50">
                {decisiveBit !== null
                  ? L(
                      `最高位侧第一个不同的位是 bit ${decisiveBit}：A${decisiveBit} = ${(a >> decisiveBit) & 1}，B${decisiveBit} = ${(b >> decisiveBit) & 1}，因此 A ${cmp > 0 ? '>' : '<'} B；更低位不需要再比较。`,
                      `The first differing bit from the MSB is bit ${decisiveBit}: A${decisiveBit} = ${(a >> decisiveBit) & 1}, B${decisiveBit} = ${(b >> decisiveBit) & 1}, so A ${cmp > 0 ? '>' : '<'} B; lower bits need not be compared.`,
                      `最上位から見て最初に異なるのは bit ${decisiveBit}：A${decisiveBit} = ${(a >> decisiveBit) & 1}、B${decisiveBit} = ${(b >> decisiveBit) & 1} なので A ${cmp > 0 ? '>' : '<'} B です。下位ビットを比べる必要はありません。`,
                      `최상위부터 처음 다른 비트는 bit ${decisiveBit}: A${decisiveBit} = ${(a >> decisiveBit) & 1}, B${decisiveBit} = ${(b >> decisiveBit) & 1}이므로 A ${cmp > 0 ? '>' : '<'} B입니다. 하위 비트는 비교할 필요가 없습니다.`,
                    )
                  : L(
                      'A 与 B 的 4 个位全部相等 → 进入规则 3，输出由级联输入决定。',
                      'All four bits of A and B are equal → rule 3 applies and the cascade inputs decide the outputs.',
                      'A と B の 4 ビットがすべて等しい → ルール 3 が適用され、出力はカスケード入力で決まります。',
                      'A와 B의 4비트가 모두 같음 → 규칙 3이 적용되어 캐스케이드 입력이 출력을 결정합니다.',
                    )}
              </p>
            </div>
          </section>

          {/* cascade inputs */}
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">
                {L('级联输入（仅当 A = B 时生效）', 'Cascade inputs (used only when A = B)', 'カスケード入力（A = B のときのみ有効）', '캐스케이드 입력 (A = B일 때만 유효)')}
              </h4>
            </div>
            <div className="mt-3 flex items-stretch gap-2">
              <CascadeButton label="I(A>B)" level={iGT ? 1 : 0} color={COL.gt} ignored={ignored} onClick={() => setIGT(!iGT)} />
              <CascadeButton label="I(A=B)" level={iEQ ? 1 : 0} color={COL.eq} ignored={ignored} onClick={() => setIEQ(!iEQ)} />
              <CascadeButton label="I(A<B)" level={iLT ? 1 : 0} color={COL.lt} ignored={ignored} onClick={() => setILT(!iLT)} />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10.5px] text-ink/45">{L('快速设置：', 'Presets:', 'プリセット：', '빠른 설정:')}</span>
                {(
                  [
                    { key: 'gt', label: 'I(A>B)=1', g: true, e: false, l: false },
                    { key: 'eq', label: 'I(A=B)=1', g: false, e: true, l: false },
                    { key: 'lt', label: 'I(A<B)=1', g: false, e: false, l: true },
                  ] as const
                ).map((p) => {
                  const active = iGT === p.g && iEQ === p.e && iLT === p.l;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => {
                        setIGT(p.g);
                        setIEQ(p.e);
                        setILT(p.l);
                      }}
                      className={cn(
                        'rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold transition-colors',
                        active
                          ? 'border-transparent bg-ink text-paper-50'
                          : 'border-ink/12 bg-white text-ink/55 hover:border-ink/30 hover:text-ink',
                      )}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-2.5">
              {ignored ? (
                <StatusPill tone="neutral">
                  {L('A ≠ B：级联输入被忽略，输出由 A、B 直接决定', 'A ≠ B: cascade inputs are ignored; A and B decide the outputs', 'A ≠ B：カスケード入力は無視され、A・B が出力を直接決定', 'A ≠ B: 캐스케이드 입력은 무시되고 A, B가 출력을 직접 결정')}
                </StatusPill>
              ) : cascadeWarn ? (
                <StatusPill tone="warn">
                  {cascadeCount === 0
                    ? L('A = B，但三个级联输入全为 0 → 三个输出全部为 0', 'A = B, but all three cascade inputs are 0 → all three outputs are 0', 'A = B ですが 3 つのカスケード入力がすべて 0 → 3 出力すべて 0', 'A = B이지만 세 캐스케이드 입력이 모두 0 → 세 출력 모두 0')
                    : L('A = B，但多个级联输入同时为 1 → 会出现多个输出为 1', 'A = B, but several cascade inputs are 1 → multiple outputs will be 1', 'A = B ですが複数のカスケード入力が 1 → 複数の出力が 1 になります', 'A = B이지만 여러 캐스케이드 입력이 1 → 여러 출력이 1이 됩니다')}
                </StatusPill>
              ) : (
                <StatusPill tone="good">
                  {L('A = B：输出直接复制级联输入', 'A = B: outputs copy the cascade inputs', 'A = B：出力はカスケード入力をそのままコピー', 'A = B: 출력이 캐스케이드 입력을 그대로 복사')}
                </StatusPill>
              )}
            </div>

            <p className="mt-2 text-[10.5px] leading-relaxed text-ink/50">
              {L(
                '实际使用单片 74HC85 时，通常把 I(A=B) 接高电平、I(A>B) 与 I(A<B) 接低电平（即 0 / 1 / 0）。如果把三个输入全接地，A = B 时三个输出都会是 0，这是无效的级联组合。',
                'When using a single 74HC85, I(A=B) is normally tied high while I(A>B) and I(A<B) are tied low (0 / 1 / 0). If all three inputs are grounded, all three outputs go to 0 when A = B, which is an invalid cascade combination.',
                '単体の 74HC85 では、通常 I(A=B) を High、I(A>B) と I(A<B) を Low（0 / 1 / 0）に固定します。3 つすべてを接地すると、A = B のとき 3 出力とも 0 になり、無効なカスケード組合せになります。',
                '단일 74HC85를 사용할 때는 보통 I(A=B)를 High, I(A>B)와 I(A<B)를 Low(0 / 1 / 0)에 연결합니다. 세 입력을 모두 접지하면 A = B일 때 세 출력이 모두 0이 되는 유효하지 않은 캐스케이드 조합이 됩니다.',
              )}
            </p>
          </section>

          {/* outputs */}
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <h4 className="text-[13px] font-bold text-ink">{L('比较结果与输出', 'Comparison result & outputs', '比較結果と出力', '비교 결과와 출력')}</h4>

            {/* big result */}
            <div
              className="mt-3 rounded-2xl border p-4 text-center"
              style={{
                borderColor: `${resultColor}55`,
                background: `linear-gradient(135deg, ${resultColor}16, rgba(255,255,255,0.6))`,
              }}
            >
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                {L('比较结果', 'Comparison result', '比較結果', '비교 결과')}
              </div>
              <div className="mt-1 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl" style={{ color: resultColor }}>
                A {resultSymbol} B
              </div>
              <div className="mt-1.5 font-mono text-[12px] font-semibold text-ink/65">
                {a} {resultSymbol} {b} &nbsp;·&nbsp; {toBits(a, 4)}₂ {resultSymbol} {toBits(b, 4)}₂
              </div>
              <div className="mt-1.5 text-[11px] leading-relaxed text-ink/55">
                {result === 'none'
                  ? L(
                      'A 与 B 相等，但级联输入没有恰好一个为 1，输出全部为 0 —— 结果无效。',
                      'A equals B, but exactly one cascade input is not high, so every output is 0 — the result is invalid.',
                      'A と B は等しいものの、カスケード入力のうち 1 つだけが 1 になっていないため、出力はすべて 0 で結果は無効です。',
                      'A와 B는 같지만 캐스케이드 입력 중 정확히 하나만 1이 아니어서 출력이 모두 0이므로 결과가 유효하지 않습니다.',
                    )
                  : ignored
                    ? decisiveBit !== null
                      ? L(
                          `最高不同位 bit ${decisiveBit} 决定了 A ${resultSymbol} B，级联输入被忽略。`,
                          `Decisive bit ${decisiveBit} makes A ${resultSymbol} B; the cascade inputs are ignored.`,
                          `最上位側で最初に異なる bit ${decisiveBit} が A ${resultSymbol} B を決定し、カスケード入力は無視されます。`,
                          `최상위부터 처음 다른 bit ${decisiveBit}가 A ${resultSymbol} B를 결정하며 캐스케이드 입력은 무시됩니다.`,
                        )
                      : ''
                    : L(
                        `A = B，输出直接跟随级联输入：I(A>B)=${iGT ? 1 : 0}、I(A=B)=${iEQ ? 1 : 0}、I(A<B)=${iLT ? 1 : 0}。`,
                        `A = B, so the outputs follow the cascade inputs: I(A>B)=${iGT ? 1 : 0}, I(A=B)=${iEQ ? 1 : 0}, I(A<B)=${iLT ? 1 : 0}.`,
                        `A = B なので、出力はカスケード入力に従います：I(A>B)=${iGT ? 1 : 0}、I(A=B)=${iEQ ? 1 : 0}、I(A<B)=${iLT ? 1 : 0}。`,
                        `A = B이므로 출력은 캐스케이드 입력을 따릅니다: I(A>B)=${iGT ? 1 : 0}, I(A=B)=${iEQ ? 1 : 0}, I(A<B)=${iLT ? 1 : 0}.`,
                      )}
              </div>
              {cascadeWarn && result !== 'none' ? (
                <div className="mt-2 flex justify-center">
                  <StatusPill tone="warn">
                    {L('级联输入组合无效：不应有多个输入同时为 1', 'Invalid cascade combination: more than one input is high', 'カスケード入力の組合せが無効：複数が同時に 1 です', '캐스케이드 입력 조합 무효: 여러 입력이 동시에 1입니다')}
                  </StatusPill>
                </div>
              ) : null}
            </div>

            {/* decimal / binary display */}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-logic/20 bg-logic-soft/40 px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold" style={{ color: A_COL }}>
                    A
                  </span>
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-ink/40">A3 A2 A1 A0</span>
                </div>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <span className="font-mono text-2xl font-bold leading-none text-ink">
                    {a}
                    <span className="ml-1 text-[10px] font-semibold text-ink/40">{L('十进制', 'dec', '10進', '10진')}</span>
                  </span>
                  <span className="font-mono text-[12.5px] font-bold" style={{ color: A_COL }}>
                    {toBits(a, 4)}
                    <span className="text-ink/35">₂</span>
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-current/20 bg-current-soft/40 px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold" style={{ color: B_COL }}>
                    B
                  </span>
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-ink/40">B3 B2 B1 B0</span>
                </div>
                <div className="mt-1 flex items-baseline justify-between gap-1">
                  <span className="font-mono text-2xl font-bold leading-none text-ink">
                    {b}
                    <span className="ml-1 text-[10px] font-semibold text-ink/40">{L('十进制', 'dec', '10進', '10진')}</span>
                  </span>
                  <span className="font-mono text-[12.5px] font-bold" style={{ color: B_COL }}>
                    {toBits(b, 4)}
                    <span className="text-ink/35">₂</span>
                  </span>
                </div>
              </div>
            </div>

            {/* three outputs */}
            <div className="mt-3 grid grid-cols-1 gap-2">
              <OutputRow
                label="QA>B"
                desc={L('A 大于 B 时为 1', '1 when A is greater than B', 'A が B より大きいとき 1', 'A가 B보다 클 때 1')}
                value={gtBit}
                color={COL.gt}
              />
              <OutputRow
                label="QA=B"
                desc={L('A 等于 B 时为 1（A = B 时跟随 I(A=B)）', '1 when A equals B (follows I(A=B) when A = B)', 'A と B が等しいとき 1（A = B では I(A=B) に従う）', 'A와 B가 같을 때 1 (A = B이면 I(A=B)를 따름)')}
                value={eqBit}
                color={COL.eq}
              />
              <OutputRow
                label="QA<B"
                desc={L('A 小于 B 时为 1', '1 when A is less than B', 'A が B より小さいとき 1', 'A가 B보다 작을 때 1')}
                value={ltBit}
                color={COL.lt}
              />
            </div>

            <p className="mt-3 text-[10.5px] leading-relaxed text-ink/50">
              {L(
                '三个输出在任何正常输入下应当只有一个为 1（互斥）：要么由 A 与 B 的大小直接决定，要么在 A = B 时由级联输入给出。',
                'Under normal inputs only one of the three outputs is 1 (one-hot): either A and B decide directly, or the cascade inputs decide when A = B.',
                '通常の入力では 3 つの出力のうち 1 つだけが 1 になります（排他）。A と B の大小で直接決まるか、A = B のときにカスケード入力が決めます。',
                '정상 입력에서는 세 출력 중 하나만 1이 됩니다(상호 배타). A와 B의 크기로 직접 결정되거나, A = B일 때 캐스케이드 입력이 결정합니다.',
              )}
            </p>
          </section>
        </div>
      </div>
    </LabFrame>
  );
}
