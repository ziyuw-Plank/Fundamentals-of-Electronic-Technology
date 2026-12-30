import { useId, useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { cn, toBits } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import { LabFrame, Readout, Segmented, StatusPill, Toggle } from '../components/lab/ui';
import type { LabProps } from './types';

const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";
const ORANGE = '#ee5b2b';
const LED = '#ff5a36';
const WIRE = '#233746';

type Bit = 0 | 1;
type SegId = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'dp';
type BarId = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g';

const SEG_ORDER: BarId[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
const SEG_ALL: SegId[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'dp'];

/** Standard seven-segment maps (a = top, b = top-right, … g = middle). */
const SEG_PATTERNS: Record<number, string> = {
  0: 'abcdef',
  1: 'bc',
  2: 'abdeg',
  3: 'abcdg',
  4: 'bcfg',
  5: 'acdfg',
  6: 'acdefg',
  7: 'abc',
  8: 'abcdefg',
  9: 'abcdfg',
};

const BIG_LINES: Record<BarId, [number, number, number, number]> = {
  a: [116, 76, 250, 76],
  b: [284, 104, 284, 212],
  c: [284, 268, 284, 376],
  d: [116, 404, 250, 404],
  e: [82, 268, 82, 376],
  f: [82, 104, 82, 212],
  g: [116, 240, 250, 240],
};

const SEG_LABELS: { id: SegId; x: number; y: number }[] = [
  { id: 'a', x: 183, y: 48 },
  { id: 'f', x: 46, y: 164 },
  { id: 'b', x: 322, y: 164 },
  { id: 'g', x: 322, y: 244 },
  { id: 'e', x: 46, y: 324 },
  { id: 'c', x: 322, y: 324 },
  { id: 'd', x: 183, y: 448 },
  { id: 'dp', x: 330, y: 436 },
];

const MINI_LINES: Record<BarId, [number, number, number, number]> = {
  a: [26, 16, 74, 16],
  b: [83, 23, 83, 70],
  c: [83, 90, 83, 137],
  d: [26, 144, 74, 144],
  e: [17, 90, 17, 137],
  f: [17, 23, 17, 70],
  g: [26, 80, 74, 80],
};

function isLit(pattern: string, s: BarId): boolean {
  return pattern.includes(s);
}

/* ------------------------------------------------------------------ */
/* Seven-segment displays                                              */
/* ------------------------------------------------------------------ */

function SevenSegDisplay({ lit }: { lit: Record<SegId, boolean> }) {
  const uid = useId().replace(/:/g, '');
  const glowId = `seg-glow-${uid}`;
  return (
    <svg viewBox="0 0 410 480" className="h-auto w-full" role="img" aria-label="Seven-segment LED display">
      <defs>
        <filter id={glowId} filterUnits="userSpaceOnUse" x="0" y="0" width="410" height="480">
          <feGaussianBlur stdDeviation="6.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* dark display panel */}
      <rect x="8" y="8" width="394" height="464" rx="28" fill="#0f2433" stroke="#1e3b52" strokeWidth="1.5" />
      <rect x="28" y="28" width="354" height="424" rx="22" fill="#0a1b28" stroke="#17324a" strokeWidth="1" />

      {/* unlit ghost segments */}
      {SEG_ORDER.map((s) => {
        const [x1, y1, x2, y2] = BIG_LINES[s];
        return <line key={`off-${s}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1b3347" strokeWidth="26" strokeLinecap="round" />;
      })}
      <circle cx="330" cy="392" r="14" fill="#1b3347" />

      {/* lit segments with LED glow */}
      {SEG_ORDER.map((s) => {
        if (!lit[s]) return null;
        const [x1, y1, x2, y2] = BIG_LINES[s];
        return (
          <g key={`on-${s}`}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={LED}
              strokeWidth="26"
              strokeLinecap="round"
              filter={`url(#${glowId})`}
            />
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffc4ad" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
          </g>
        );
      })}
      {lit.dp ? (
        <g>
          <circle cx="330" cy="392" r="14" fill={LED} filter={`url(#${glowId})`} />
          <circle cx="326.5" cy="388.5" r="4.2" fill="#ffc4ad" opacity="0.6" />
        </g>
      ) : null}

      {/* segment labels */}
      {SEG_LABELS.map((l) => (
        <text
          key={l.id}
          x={l.x}
          y={l.y}
          textAnchor="middle"
          fontSize="12.5"
          fontWeight={700}
          fill={lit[l.id] ? '#ffb59a' : '#6f8ea5'}
          fontFamily={MONO}
        >
          {l.id}
        </text>
      ))}
    </svg>
  );
}

function MiniDigit({ digit, tone }: { digit: number; tone: 'active' | 'idle' }) {
  const pattern = SEG_PATTERNS[digit] ?? '';
  const onColor = tone === 'active' ? ORANGE : '#5d7a91';
  return (
    <svg viewBox="0 0 100 160" className="h-11 w-auto" aria-hidden="true">
      {SEG_ORDER.map((s) => {
        const [x1, y1, x2, y2] = MINI_LINES[s];
        const on = isLit(pattern, s);
        return (
          <line
            key={s}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={on ? onColor : '#e2e8ed'}
            strokeWidth="10"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */

function BcdTile({
  label,
  weight,
  level,
  onClick,
}: {
  label: string;
  weight: string;
  level: Bit;
  onClick: () => void;
}) {
  const on = level === 1;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        'flex min-w-[3.2rem] flex-1 flex-col items-center rounded-xl border px-2 py-2 transition-all active:scale-95',
        on ? 'border-transparent bg-logic text-white shadow-md' : 'border-ink/15 bg-white text-ink/60 hover:border-ink/35',
      )}
    >
      <span className="flex items-baseline gap-1 font-mono text-[11.5px] font-bold leading-none tracking-wide">
        {label}
        <span className={cn('text-[8.5px] font-semibold', on ? 'text-white/70' : 'text-ink/35')}>{weight}</span>
      </span>
      <span className="mt-1.5 font-mono text-xl font-bold leading-none">{level}</span>
      <span className={cn('mt-1.5 text-[9px] font-semibold leading-none', on ? 'text-white/85' : 'text-ink/40')}>
        {on ? 'HIGH' : 'LOW'}
      </span>
    </button>
  );
}

function DriveStrip({ drive, lit, cc }: { drive: Record<SegId, Bit>; lit: Record<SegId, boolean>; cc: boolean }) {
  const L = useL();
  return (
    <div className="mt-3 rounded-xl border border-ink/10 bg-ink/[0.03] p-2.5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <span className="text-[10.5px] font-semibold text-ink/55">
          {L('段驱动引脚电平（a → dp）', 'Segment drive pin levels (a → dp)', 'セグメント駆動ピンのレベル（a → dp）', '세그먼트 구동 핀 레벨 (a → dp)')}
        </span>
        <span className="font-mono text-[10px] font-semibold text-ink/45">
          {cc
            ? L('高电平点亮 · 1 = 亮', 'HIGH lights · 1 = on', 'High で点灯 · 1 = 点灯', 'HIGH 점등 · 1 = 켜짐')
            : L('低电平点亮 · 0 = 亮', 'LOW lights · 0 = on', 'Low で点灯 · 0 = 点灯', 'LOW 점등 · 0 = 켜짐')}
        </span>
      </div>
      <div className="grid grid-cols-8 gap-1.5">
        {SEG_ALL.map((s) => {
          const level = drive[s];
          const on = lit[s];
          return (
            <div
              key={s}
              className={cn(
                'flex flex-col items-center rounded-lg border px-1 py-1.5 transition-colors',
                on ? 'border-signal/40 bg-signal-soft/60' : 'border-ink/10 bg-white/70',
              )}
            >
              <span className="font-mono text-[9.5px] font-bold leading-none text-ink/50">{s}</span>
              <span className={cn('mt-1 font-mono text-base font-bold leading-none', level === 1 ? 'text-ink' : 'text-ink/40')}>
                {level}
              </span>
              <span
                className={cn(
                  'mt-1.5 inline-block h-1.5 w-1.5 rounded-full',
                  on ? 'bg-signal shadow-[0_0_6px_rgba(238,91,43,0.85)]' : 'bg-ink/15',
                )}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DriveTable({ drive, lit, cc }: { drive: Record<SegId, Bit>; lit: Record<SegId, boolean>; cc: boolean }) {
  const L = useL();
  const desc: Record<SegId, string> = {
    a: L('顶部横段', 'top bar', '上側水平', '상단 가로'),
    b: L('右上竖段', 'top-right', '右上縦', '오른쪽 위 세로'),
    c: L('右下竖段', 'bottom-right', '右下縦', '오른쪽 아래 세로'),
    d: L('底部横段', 'bottom bar', '下側水平', '하단 가로'),
    e: L('左下竖段', 'bottom-left', '左下縦', '왼쪽 아래 세로'),
    f: L('左上竖段', 'top-left', '左上縦', '왼쪽 위 세로'),
    g: L('中间横段', 'middle bar', '中央水平', '중간 가로'),
    dp: L('小数点', 'decimal point', '小数点', '소수점'),
  };
  const th = 'px-2 pb-2 font-semibold';
  const td = 'border-t border-ink/[0.07] px-2 py-1.5';
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[340px] border-separate border-spacing-0 text-center font-mono text-[11px]">
        <thead>
          <tr className="text-[10px] uppercase tracking-wider text-ink/45">
            <th className={cn(th, 'pl-2 pr-1 text-left')}>{L('段', 'Seg', 'セグ', '세그')}</th>
            <th className={cn(th, 'text-left')}>{L('位置', 'Position', '位置', '위치')}</th>
            <th className={th}>{L('状态', 'State', '状態', '상태')}</th>
            <th className={th}>{L('驱动电平', 'Drive', '駆動', '구동')}</th>
          </tr>
        </thead>
        <tbody>
          {SEG_ALL.map((s) => {
            const level = drive[s];
            const on = lit[s];
            return (
              <tr key={s} className={cn(on && 'bg-signal-soft/50')}>
                <td className={cn(td, 'pl-2 pr-1 text-left')}>
                  <span
                    className={cn(
                      'inline-flex h-5 w-5 items-center justify-center rounded-md text-[10px] font-bold',
                      on ? 'bg-signal text-white shadow-[0_2px_6px_-1px_rgba(238,91,43,0.6)]' : 'bg-ink/[0.06] text-ink/50',
                    )}
                  >
                    {s}
                  </span>
                </td>
                <td className={cn(td, 'text-left font-sans text-[11px] text-ink/60')}>{desc[s]}</td>
                <td className={td}>
                  <span className="inline-flex items-center gap-1.5">
                    <span className={cn('inline-block h-2 w-2 rounded-full', on ? 'bg-signal' : 'bg-ink/20')} />
                    <span className={on ? 'font-bold text-signal-dark' : 'text-ink/40'}>
                      {on ? L('亮', 'ON', '点灯', '켜짐') : L('灭', 'OFF', '消灯', '꺼짐')}
                    </span>
                  </span>
                </td>
                <td className={td}>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold',
                      level === 1 ? 'bg-ink text-paper-50' : 'border border-ink/15 bg-white text-ink/55',
                    )}
                  >
                    {level} · {level === 1 ? 'H' : 'L'}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-2 text-[10.5px] leading-relaxed text-ink/45">
        {cc
          ? L(
              '共阴极：段引脚为 1（高电平）时该段点亮；0 时熄灭。',
              'Common cathode: a segment is lit when its drive pin is 1 (HIGH) and off when 0.',
              '共陰極：駆動ピンが 1（High）のとき点灯し、0 のとき消灯します。',
              '공음극: 구동 핀이 1(HIGH)일 때 켜지고 0일 때 꺼집니다.',
            )
          : L(
              '共阳极：段引脚为 0（低电平）时该段点亮；1 时熄灭。对比共阴模式可见每一位都取了反。',
              'Common anode: a segment is lit when its drive pin is 0 (LOW) and off when 1 — every drive bit is the inverse of common-cathode mode.',
              '共陽極：駆動ピンが 0（Low）のとき点灯し、1 のとき消灯します。共陰極モードと比べると全ビットが反転しています。',
              '공양극: 구동 핀이 0(LOW)일 때 켜지고 1일 때 꺼집니다. 공음극 모드와 비교하면 모든 비트가 반전됩니다.',
            )}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Explanation cards                                                   */
/* ------------------------------------------------------------------ */

function PolarityCard({ kind, active }: { kind: 'cc' | 'ca'; active: boolean }) {
  const L = useL();
  const cc = kind === 'cc';
  const litFill = active ? '#ffc4ad' : '#ffffff';
  const flow = (d: string) =>
    active ? (
      <path d={d} className="schematic-wire-flow" style={{ stroke: ORANGE, strokeWidth: 2.2 }} strokeLinecap="round" />
    ) : null;
  const bullets = cc
    ? [
        L(
          '公共端：所有 LED 的阴极连在一起接 GND（低电位）。',
          'Common terminal: every LED cathode is tied together to GND (low potential).',
          '共通端：すべての LED のカソードをまとめて GND（低電位）へ接続します。',
          '공통 단자: 모든 LED의 캐소드를 묶어 GND(저전위)에 연결합니다.',
        ),
        L(
          '点亮：段驱动引脚输出高电平（1），电流从引脚经限流电阻和 LED 流入 GND。',
          'To light a segment, its drive pin outputs HIGH (1); current flows from the pin through the resistor and LED into GND.',
          '点灯：セグメント駆動ピンを High（1）にすると、電流がピンから抵抗と LED を通って GND へ流れます。',
          '점등: 세그먼트 구동 핀이 HIGH(1)를 출력하면 전류가 핀에서 저항과 LED를 거쳐 GND로 흐릅니다.',
        ),
        L(
          '熄灭 / 消隐：驱动输出低电平（0）；消隐时 a–g 与 dp 全部为 0。',
          'Off / blank: drive outputs LOW (0); a blank display has a–g and dp all at 0.',
          '消灯・ブランキング：駆動を Low（0）にします。ブランキング時は a–g と dp がすべて 0 です。',
          '소등 / 블랭킹: 구동을 LOW(0)로 출력합니다. 블랭킹 시 a–g와 dp가 모두 0입니다.',
        ),
      ]
    : [
        L(
          '公共端：所有 LED 的阳极连在一起接 VCC（高电位）。',
          'Common terminal: every LED anode is tied together to VCC (high potential).',
          '共通端：すべての LED のアノードをまとめて VCC（高電位）へ接続します。',
          '공통 단자: 모든 LED의 애노드를 묶어 VCC(고전위)에 연결합니다.',
        ),
        L(
          '点亮：段驱动引脚输出低电平（0），电流从 VCC 经 LED 和限流电阻流入引脚（灌电流）。',
          'To light a segment, its drive pin outputs LOW (0); current flows from VCC through the LED and resistor into the pin (current sinking).',
          '点灯：セグメント駆動ピンを Low（0）にすると、電流が VCC から LED と抵抗を通ってピンへ流れ込みます（シンク電流）。',
          '점등: 세그먼트 구동 핀이 LOW(0)를 출력하면 전류가 VCC에서 LED와 저항을 거쳐 핀으로 흘러 들어갑니다(싱크 전류).',
        ),
        L(
          '熄灭 / 消隐：驱动输出高电平（1）；消隐时 a–g 与 dp 全部为 1，段两端没有压差。',
          'Off / blank: drive outputs HIGH (1); a blank display has a–g and dp all at 1, so no voltage appears across any segment.',
          '消灯・ブランキング：駆動を High（1）にします。ブランキング時は a–g と dp がすべて 1 になり、セグメント両端に電位差が生じません。',
          '소등 / 블랭킹: 구동을 HIGH(1)로 출력합니다. 블랭킹 시 a–g와 dp가 모두 1이 되어 세그먼트 양단에 전압차가 없습니다.',
        ),
      ];

  return (
    <div
      className={cn(
        'rounded-xl border p-3.5 transition-all',
        active ? 'border-signal/45 bg-white shadow-sm' : 'border-ink/10 bg-white/55',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[12.5px] font-bold text-ink">
          {cc
            ? L('共阴极 Common Cathode', 'Common cathode (CC)', '共陰極（コモンカソード）', '공음극 (Common Cathode)')
            : L('共阳极 Common Anode', 'Common anode (CA)', '共陽極（コモンアノード）', '공양극 (Common Anode)')}
        </div>
        {active ? (
          <StatusPill tone="good" className="!px-2 !py-0.5 !text-[10px]">
            {L('当前模式', 'ACTIVE', '適用中', '적용 중')}
          </StatusPill>
        ) : null}
      </div>

      <div className="mt-2 rounded-xl border border-ink/10 bg-paper-50/90 p-2">
        <svg
          viewBox="0 0 300 104"
          className="h-auto w-full"
          role="img"
          aria-label={cc ? 'Common cathode current path' : 'Common anode current path'}
        >
          <g opacity={active ? 1 : 0.72}>
            {cc ? (
              <>
                <text x="14" y="18" fontSize="9.5" fontWeight={700} fill={active ? '#c84016' : '#69879d'} fontFamily={MONO}>
                  Pin = 1 (H)
                </text>
                <path d="M 14 44 L 66 44" fill="none" stroke={WIRE} strokeWidth="2.2" strokeLinecap="round" />
                <path
                  d="M 66 44 l 6 -9 l 8 18 l 8 -18 l 8 18 l 8 -18 l 6 9"
                  fill="none"
                  stroke={WIRE}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <text x="88" y="26" textAnchor="middle" fontSize="10" fontWeight={700} fill="#69879d" fontFamily={MONO}>
                  R
                </text>
                <path d="M 110 44 L 138 44" fill="none" stroke={WIRE} strokeWidth="2.2" strokeLinecap="round" />
                <polygon points="138,30 138,58 160,44" fill={litFill} stroke={WIRE} strokeWidth="2" strokeLinejoin="round" />
                <line x1="163" y1="29" x2="163" y2="59" stroke={WIRE} strokeWidth="2.4" strokeLinecap="round" />
                <text x="150" y="23" textAnchor="middle" fontSize="10" fontWeight={700} fill="#69879d" fontFamily={MONO}>
                  LED
                </text>
                <path
                  d="M 166 44 L 250 44 L 250 62"
                  fill="none"
                  stroke={WIRE}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <line x1="234" y1="62" x2="266" y2="62" stroke={WIRE} strokeWidth="2.2" strokeLinecap="round" />
                <line x1="240" y1="68" x2="260" y2="68" stroke={WIRE} strokeWidth="2.2" strokeLinecap="round" />
                <line x1="246" y1="74" x2="254" y2="74" stroke={WIRE} strokeWidth="2.2" strokeLinecap="round" />
                <text x="250" y="91" textAnchor="middle" fontSize="9.5" fontWeight={700} fill="#69879d" fontFamily={MONO}>
                  GND
                </text>
                <text x="208" y="30" textAnchor="middle" fontSize="10" fontWeight={700} fill={active ? '#c84016' : '#8fa4b5'} fontFamily={MONO}>
                  I →
                </text>
                {flow('M 14 44 L 66 44 M 110 44 L 138 44 M 166 44 L 250 44 L 250 62')}
              </>
            ) : (
              <>
                <text x="14" y="18" fontSize="9.5" fontWeight={700} fill={active ? '#075b58' : '#69879d'} fontFamily={MONO}>
                  VCC
                </text>
                <text x="286" y="18" textAnchor="end" fontSize="9.5" fontWeight={700} fill={active ? '#075b58' : '#69879d'} fontFamily={MONO}>
                  Pin = 0 (L)
                </text>
                <path d="M 14 44 L 60 44" fill="none" stroke={WIRE} strokeWidth="2.2" strokeLinecap="round" />
                <polygon points="62,30 62,58 84,44" fill={litFill} stroke={WIRE} strokeWidth="2" strokeLinejoin="round" />
                <line x1="87" y1="29" x2="87" y2="59" stroke={WIRE} strokeWidth="2.4" strokeLinecap="round" />
                <text x="74" y="23" textAnchor="middle" fontSize="10" fontWeight={700} fill="#69879d" fontFamily={MONO}>
                  LED
                </text>
                <path d="M 87 44 L 124 44" fill="none" stroke={WIRE} strokeWidth="2.2" strokeLinecap="round" />
                <path
                  d="M 124 44 l 6 -9 l 8 18 l 8 -18 l 8 18 l 8 -18 l 6 9"
                  fill="none"
                  stroke={WIRE}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <text x="146" y="26" textAnchor="middle" fontSize="10" fontWeight={700} fill="#69879d" fontFamily={MONO}>
                  R
                </text>
                <path d="M 168 44 L 286 44" fill="none" stroke={WIRE} strokeWidth="2.2" strokeLinecap="round" />
                <text x="212" y="30" textAnchor="middle" fontSize="10" fontWeight={700} fill={active ? '#075b58' : '#8fa4b5'} fontFamily={MONO}>
                  I →
                </text>
                {flow('M 14 44 L 60 44 M 87 44 L 124 44 M 168 44 L 286 44')}
              </>
            )}
          </g>
        </svg>
      </div>

      <ul className="mt-2.5 space-y-1.5">
        {bullets.map((b, i) => (
          <li key={i} className={cn('flex gap-1.5 text-[11px] leading-relaxed', active ? 'text-ink/65' : 'text-ink/50')}>
            <span className="mt-[7px] inline-block h-1 w-1 shrink-0 rounded-full" style={{ background: active ? ORANGE : '#9bb1c2' }} />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CurrentLimitCard() {
  const L = useL();
  return (
    <div className="rounded-xl border border-ink/10 bg-white/70 p-3.5">
      <div className="text-[12.5px] font-bold text-ink">
        {L('限流电阻：每段都必须串接', 'Current-limiting resistors: one per segment', '電流制限抵抗：各セグメントに必要', '전류 제한 저항: 세그먼트마다 필요')}
      </div>

      <div className="mt-2 rounded-xl border border-ink/10 bg-ink/[0.03] p-3">
        <div className="font-mono text-[12.5px] font-bold leading-relaxed text-ink">
          R = (V<sub>CC</sub> − V<sub>F</sub> − V<sub>OL</sub>) / I<sub>F</sub>
        </div>
        <div className="mt-1.5 rounded-lg bg-white/85 px-2.5 py-2 font-mono text-[11.5px] leading-relaxed text-ink/70">
          {L(
            '例：VCC = 5 V，红光 VF ≈ 2.0 V，IF = 8 mA，忽略 VOL：',
            'Example: VCC = 5 V, red VF ≈ 2.0 V, IF = 8 mA, ignoring VOL:',
            '例：VCC = 5 V、赤色 VF ≈ 2.0 V、IF = 8 mA、VOL を無視：',
            '예: VCC = 5 V, 적색 VF ≈ 2.0 V, IF = 8 mA, VOL 무시:',
          )}
          <br />
          <span className="text-ink/55">R = (5 − 2.0) / 0.008 = </span>
          <span className="font-bold text-signal-dark">375 Ω</span>
          <span className="text-ink/55">
            {' '}
            → {L('取 390 Ω 或 470 Ω', 'use 390 Ω or 470 Ω', '390 Ω か 470 Ω を選ぶ', '390 Ω 또는 470 Ω 선택')}
          </span>
        </div>
      </div>

      <ul className="mt-2.5 space-y-1.5">
        {[
          L(
            'LED 导通后两端电压近似固定在 VF（红/黄约 1.8–2.2 V，蓝/白约 2.8–3.4 V）。若把 5 V 直接加到 LED 上，电流会远超额定值，烧坏 LED 或驱动芯片。',
            'Once conducting, an LED holds roughly VF across it (about 1.8–2.2 V for red/yellow, 2.8–3.4 V for blue/white). Applying 5 V directly would drive far too much current and destroy the LED or the driver.',
            '導通した LED の両端電圧はほぼ VF（赤・黄で約 1.8–2.2 V、青・白で約 2.8–3.4 V）に固定されます。5 V を直接加えると電流が定格を大きく超え、LED やドライバを破壊します。',
            '도통한 LED 양단 전압은 거의 VF(적/황 약 1.8–2.2 V, 청/백 약 2.8–3.4 V)로 고정됩니다. 5 V를 직접 가하면 전류가 정격을 크게 넘어 LED나 드라이버가 손상됩니다.',
          ),
          L(
            '共阴由驱动脚拉电流（source），共阳由驱动脚灌电流（sink）；电阻按每段目标电流选取，并确认不超过驱动器单脚与总电流上限。',
            'Common cathode is driven by sourcing current and common anode by sinking current. Size each resistor for the target segment current and stay within the driver’s per-pin and total current limits.',
            '共陰は駆動ピンが電流を供給（ソース）し、共陽は吸い込みます（シンク）。抵抗は各セグメントの目標電流で選び、ドライバの 1 ピンあたりおよび合計の電流上限を超えないようにします。',
            '공음극은 구동 핀이 전류를 공급(source)하고 공양극은 흡수(sink)합니다. 저항은 세그먼트 목표 전류로 선정하고 드라이버의 핀당 및 총 전류 한도를 넘지 않도록 합니다.',
          ),
          L(
            '多位一体数码管通常采用动态扫描：按位轮流点亮，用占空比调节平均亮度；电阻按扫描时的峰值电流设计。',
            'Multi-digit displays are usually time-multiplexed: digits are lit in turn, average brightness is set by duty cycle, and resistors are sized for the peak (scan) current.',
            '複数桁の表示器は通常ダイナミック点灯で、桁を順番に点灯し、デューティ比で平均輝度を調整します。抵抗はスキャン時のピーク電流で設計します。',
            '여러 자리 표시기는 보통 동적 스캔을 사용해 자리를 차례로 켜고 듀티비로 평균 밝기를 조절하며, 저항은 스캔 시 피크 전류 기준으로 설계합니다.',
          ),
        ].map((t, i) => (
          <li key={i} className="flex gap-1.5 text-[11px] leading-relaxed text-ink/60">
            <span className="mt-[7px] inline-block h-1 w-1 shrink-0 rounded-full bg-current" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main lab                                                            */
/* ------------------------------------------------------------------ */

export default function SevenSegLab(_props: LabProps) {
  const L = useL();
  const [code, setCode] = useState(5);
  const [cc, setCc] = useState(true);
  const [dpOn, setDpOn] = useState(false);

  const valid = code >= 0 && code <= 9;
  const pattern = valid ? SEG_PATTERNS[code] : '';
  const dBit = ((code >> 3) & 1) as Bit;
  const cBit = ((code >> 2) & 1) as Bit;
  const bBit = ((code >> 1) & 1) as Bit;
  const aBit = (code & 1) as Bit;

  const lit: Record<SegId, boolean> = {
    a: isLit(pattern, 'a'),
    b: isLit(pattern, 'b'),
    c: isLit(pattern, 'c'),
    d: isLit(pattern, 'd'),
    e: isLit(pattern, 'e'),
    f: isLit(pattern, 'f'),
    g: isLit(pattern, 'g'),
    dp: valid && dpOn,
  };
  const drive = Object.fromEntries(
    SEG_ALL.map((s) => [s, (cc ? (lit[s] ? 1 : 0) : (lit[s] ? 0 : 1)) as Bit]),
  ) as Record<SegId, Bit>;

  const litLetters = SEG_ORDER.filter((s) => lit[s]);
  const litValue = valid ? `${litLetters.join('') || '—'}${lit.dp ? '+dp' : ''}` : '—';

  const reset = () => {
    setCode(5);
    setCc(true);
    setDpOn(false);
  };

  const stepBtn =
    'flex h-9 w-9 items-center justify-center rounded-lg border border-ink/12 bg-white text-ink/70 transition-colors hover:border-ink/30 hover:text-ink disabled:cursor-not-allowed disabled:opacity-35';

  return (
    <LabFrame>
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-gradient-to-r from-paper-100 via-paper-50 to-white px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <div className="eyebrow">
            {L('七段数码管 · BCD 译码与显示', 'Seven-segment display · BCD decoding', '7 セグメント表示器 · BCD デコード', '7세그먼트 표시기 · BCD 디코딩')}
          </div>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
            {L('把 4 位 BCD 码译成 a–g 七段点亮图案', 'Decode a 4-bit BCD code into lit segments a–g', '4 ビット BCD コードを a–g の点灯パターンへ変換', '4비트 BCD 코드를 a–g 점등 패턴으로 변환')}
          </h3>
          <p className="mt-1 max-w-3xl text-xs leading-relaxed text-ink/55">
            {L(
              'BCD 码用 4 位二进制 D C B A 表示十进制数字 0–9。共阴与共阳数码管的点亮段图案完全相同，但驱动电平正好相反；10–15 不是合法 BCD 码，译码器会让显示消隐。',
              'BCD represents decimal digits 0–9 with four bits D C B A. Common-cathode and common-anode displays light the same segments but use opposite drive levels; codes 10–15 are not valid BCD, so the display blanks.',
              'BCD は 4 ビット D C B A で 10 進数字 0–9 を表します。共陰と共陽の表示器は同じセグメントが点灯しますが、駆動レベルは正反対です。10–15 は有効な BCD ではないため、表示はブランキングされます。',
              'BCD는 4비트 D C B A로 10진 숫자 0–9를 나타냅니다. 공음극과 공양극 표시기는 같은 세그먼트가 켜지지만 구동 레벨은 정반대입니다. 10–15는 유효한 BCD가 아니므로 표시가 블랭킹됩니다.',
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
        {/* polarity switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-12">
          <Segmented
            value={cc ? 'cc' : 'ca'}
            onChange={(v) => setCc(v === 'cc')}
            options={[
              { value: 'cc', label: L('共阴极 · 高电平点亮', 'Common cathode · HIGH = on', '共陰極 · High で点灯', '공음극 · HIGH 점등') },
              { value: 'ca', label: L('共阳极 · 低电平点亮', 'Common anode · LOW = on', '共陽極 · Low で点灯', '공양극 · LOW 점등') },
            ]}
          />
          <span className="font-mono text-[11px] text-ink/45">
            {cc ? 'COM → GND · 1 = ON' : 'COM → VCC · 0 = ON'}
          </span>
        </div>

        {/* ---------------- left: display + drive table ---------------- */}
        <div className="space-y-4 lg:col-span-5">
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">
                {L('七段数码管实时显示', 'Live seven-segment display', '7 セグメント表示器のリアルタイム表示', '7세그먼트 표시기 실시간 표시')}
              </h4>
              <StatusPill tone={valid ? 'good' : 'warn'}>
                {valid
                  ? L(`有效 BCD：${code}`, `Valid BCD: ${code}`, `有効な BCD：${code}`, `유효한 BCD: ${code}`)
                  : L('无效 BCD：消隐', 'Invalid BCD: blank', '無効な BCD：ブランキング', '유효하지 않은 BCD: 블랭킹')}
              </StatusPill>
            </div>

            <div className="mx-auto mt-3 w-full max-w-[250px]">
              <SevenSegDisplay lit={lit} />
            </div>

            <DriveStrip drive={drive} lit={lit} cc={cc} />

            <div className="mt-3 grid grid-cols-2 gap-2">
              <Readout
                label={L('BCD 输入 D C B A', 'BCD input D C B A', 'BCD 入力 D C B A', 'BCD 입력 D C B A')}
                value={toBits(code, 4)}
                hint={`D=${dBit} · C=${cBit} · B=${bBit} · A=${aBit}`}
                tone="logic"
              />
              <Readout
                label={L('显示数字', 'Displayed digit', '表示数字', '표시 숫자')}
                value={valid ? String(code) : '—'}
                hint={
                  valid
                    ? L('合法 BCD 码（0–9）', 'valid BCD code (0–9)', '有効な BCD コード（0–9）', '유효한 BCD 코드 (0–9)')
                    : L('无效码 10–15 → 消隐', 'invalid code 10–15 → blank', '無効コード 10–15 → ブランキング', '무효 코드 10–15 → 블랭킹')
                }
                tone={valid ? 'signal' : 'warn'}
              />
              <Readout
                label={L('点亮段 a–g（+dp）', 'Lit segments a–g (+dp)', '点灯セグメント a–g（+dp）', '점등 세그먼트 a–g (+dp)')}
                value={litValue}
                hint={
                  valid
                    ? L('标准段码', 'standard segment map', '標準セグメントマップ', '표준 세그먼트 맵')
                    : L('全部熄灭', 'all segments off', 'すべて消灯', '모두 꺼짐')
                }
                tone="ink"
              />
              <Readout
                label={L('公共端与有效电平', 'Common pin & active level', '共通端と有効レベル', '공통 단자와 유효 레벨')}
                value={cc ? 'GND' : 'VCC'}
                hint={
                  cc
                    ? L('共阴：1 = 亮，0 = 灭', 'CC: 1 = on, 0 = off', '共陰：1 = 点灯、0 = 消灯', '공음극: 1 = 켜짐, 0 = 꺼짐')
                    : L('共阳：0 = 亮，1 = 灭', 'CA: 0 = on, 1 = off', '共陽：0 = 点灯、1 = 消灯', '공양극: 0 = 켜짐, 1 = 꺼짐')
                }
                tone="teal"
              />
            </div>

            {!valid ? (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#98600b]/20 bg-[#fdf1d7] px-3 py-2.5 text-[11px] leading-relaxed text-[#7a4d09]">
                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#98600b] font-mono text-[10px] font-bold text-white">
                  !
                </span>
                <span>
                  {L(
                    `无效 BCD 码 ${toBits(code, 4)}₂（十进制 ${code}）：合法 BCD 只有 0000–1001（0–9），译码器输出消隐信号，a–g 与 dp 全部熄灭。`,
                    `Invalid BCD code ${toBits(code, 4)}₂ (decimal ${code}): only 0000–1001 (0–9) are valid, so the decoder blanks the display — a–g and dp are all off.`,
                    `無効な BCD コード ${toBits(code, 4)}₂（10 進 ${code}）：有効な BCD は 0000–1001（0–9）のみです。デコーダがブランキング信号を出力し、a–g と dp はすべて消灯します。`,
                    `유효하지 않은 BCD 코드 ${toBits(code, 4)}₂(10진수 ${code}): 유효한 BCD는 0000–1001(0–9)뿐이므로 디코더가 블랭킹 신호를 출력해 a–g와 dp가 모두 꺼집니다.`,
                  )}
                </span>
              </div>
            ) : null}
          </section>

          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">
                {L('当前数字的段驱动表', 'Segment drive table for the current digit', '現在の数字のセグメント駆動表', '현재 숫자의 세그먼트 구동표')}
              </h4>
              <StatusPill tone={cc ? 'info' : 'neutral'}>
                {cc ? L('共阴极（1 点亮）', 'Common cathode (1 = on)', '共陰極（1 で点灯）', '공음극 (1 = 켜짐)') : L('共阳极（0 点亮）', 'Common anode (0 = on)', '共陽極（0 で点灯）', '공양극 (0 = 켜짐)')}
              </StatusPill>
            </div>
            <DriveTable drive={drive} lit={lit} cc={cc} />
          </section>
        </div>

        {/* ---------------- right: inputs + reference ---------------- */}
        <div className="space-y-4 lg:col-span-7">
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">
                {L('BCD 输入：D C B A（D 为最高位）', 'BCD input: D C B A (D is the MSB)', 'BCD 入力：D C B A（D が最上位）', 'BCD 입력: D C B A (D가 최상위)')}
              </h4>
              <span className="font-mono text-[11px] text-ink/60">
                D C B A = <span className="font-bold text-ink">{dBit} {cBit} {bBit} {aBit}</span>
              </span>
            </div>

            <div className="mt-3 flex items-stretch gap-2">
              <BcdTile label="D" weight="×8" level={dBit} onClick={() => setCode(code ^ 8)} />
              <BcdTile label="C" weight="×4" level={cBit} onClick={() => setCode(code ^ 4)} />
              <BcdTile label="B" weight="×2" level={bBit} onClick={() => setCode(code ^ 2)} />
              <BcdTile label="A" weight="×1" level={aBit} onClick={() => setCode(code ^ 1)} />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-ink/55">
                {L('十进制步进与滑块（0–9）', 'Decimal stepper & slider (0–9)', '10 進ステッパーとスライダー（0–9）', '10진 스테퍼와 슬라이더 (0–9)')}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  className={stepBtn}
                  onClick={() => setCode(code > 9 ? 9 : Math.max(0, code - 1))}
                  disabled={code <= 0}
                  aria-label={L('数字减 1', 'Digit − 1', '数字 − 1', '숫자 − 1')}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className={cn('w-10 text-center font-mono text-xl font-bold leading-none', valid ? 'text-ink' : 'text-[#98600b]')}>
                  {code}
                </span>
                <button
                  type="button"
                  className={stepBtn}
                  onClick={() => setCode(Math.min(9, code + 1))}
                  disabled={code >= 9}
                  aria-label={L('数字加 1', 'Digit + 1', '数字 + 1', '숫자 + 1')}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={9}
              step={1}
              value={Math.min(code, 9)}
              onChange={(e) => setCode(Number(e.target.value))}
              className="mt-2"
              aria-label={L('十进制数字（0–9）', 'Decimal digit (0–9)', '10 進数字（0–9）', '10진 숫자 (0–9)')}
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-ink/40">
              <span>0</span>
              <span>9</span>
            </div>
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-ink/45">
              {L(
                '滑块与 +/− 步进器只在 0–9 内调节；拨动 D 位或点击下方 10–15 可以构造无效 BCD 码，观察消隐效果。',
                'The slider and +/− stepper stay within 0–9; flip the D bit or click 10–15 below to build invalid BCD codes and observe blanking.',
                'スライダーと +/− ステッパーは 0–9 の範囲だけです。D ビットを切り替えるか下の 10–15 を押すと無効な BCD コードを作り、ブランキングを確認できます。',
                '슬라이더와 +/− 스테퍼는 0–9 범위에서만 동작합니다. D 비트를 바꾸거나 아래 10–15를 눌러 유효하지 않은 BCD 코드를 만들어 블랭킹을 확인하세요.',
              )}
            </p>

            <div className="mt-3 border-t border-ink/[0.07] pt-3">
              <Toggle
                label={
                  <span>
                    {L('小数点段 dp', 'Decimal point segment dp', '小数点セグメント dp', '소수점 세그먼트 dp')}
                    <span className="ml-1.5 font-mono text-[10px] text-ink/40">({dpOn ? 'dp = 1' : 'dp = 0'})</span>
                  </span>
                }
                checked={dpOn}
                onChange={setDpOn}
                onLabel={L('点亮', 'ON', '点灯', '켜짐')}
                offLabel={L('熄灭', 'OFF', '消灯', '꺼짐')}
                tone="signal"
              />
              <p className="mt-1.5 text-[10.5px] leading-relaxed text-ink/45">
                {L(
                  'dp 是独立的小数点 LED，与 a–g 共用同一公共端，所以消隐时也会一起熄灭。',
                  'dp is an independent LED that shares the same common pin as a–g, so it blanks together with them.',
                  'dp は a–g と同じ共通端を共有する独立した LED で、ブランキング時は一緒に消灯します。',
                  'dp는 a–g와 같은 공통 단자를 공유하는 독립 LED이므로 블랭킹 시 함께 꺼집니다.',
                )}
              </p>
            </div>

            <div className="mt-4 border-t border-ink/[0.07] pt-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-ink/55">
                  {L('快速选择数字（点击切换）', 'Quick digit picker (click to select)', '数字のクイック選択（クリックで切替）', '빠른 숫자 선택 (클릭하여 전환)')}
                </span>
                <span className="font-mono text-[10px] text-ink/40">0 – 9</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {Array.from({ length: 10 }, (_, d) => {
                  const active = valid && code === d;
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setCode(d)}
                      aria-pressed={active}
                      className={cn(
                        'flex flex-col items-center gap-1 rounded-xl border pb-1.5 pt-2 transition-all active:scale-95',
                        active
                          ? 'border-signal/55 bg-signal-soft/70 shadow-sm'
                          : 'border-ink/10 bg-white/80 hover:border-ink/30',
                      )}
                    >
                      <MiniDigit digit={d} tone={active ? 'active' : 'idle'} />
                      <span className={cn('font-mono text-[10.5px] font-bold leading-none', active ? 'text-signal-dark' : 'text-ink/50')}>
                        {d}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[10.5px] font-semibold text-[#98600b]">
                  {L('无效 BCD 码（消隐）：', 'Invalid BCD codes (blank):', '無効な BCD コード（ブランキング）：', '유효하지 않은 BCD 코드 (블랭킹):')}
                </span>
                {[10, 11, 12, 13, 14, 15].map((n) => {
                  const active = code === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setCode(n)}
                      aria-pressed={active}
                      className={cn(
                        'rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold transition-all active:scale-95',
                        active
                          ? 'border-transparent bg-[#98600b] text-white shadow-sm'
                          : 'border-[#98600b]/20 bg-[#fdf1d7]/70 text-[#7a4d09] hover:border-[#98600b]/45',
                      )}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* standard segment map reference */}
          <section className="rounded-2xl border border-ink/10 bg-white/75 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-[13px] font-bold text-ink">
                {L('标准七段段码对照（0–9，不含 dp）', 'Standard segment maps (0–9, without dp)', '標準セグメントマップ（0–9、dp なし）', '표준 세그먼트 맵 (0–9, dp 제외)')}
              </h4>
              <span className="text-[10.5px] text-ink/45">{L('点击行可切换数字', 'Click a row to select', '行をクリックで選択', '행을 클릭해 선택')}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {Array.from({ length: 10 }, (_, d) => {
                const active = valid && code === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setCode(d)}
                    aria-pressed={active}
                    className={cn(
                      'flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left font-mono text-[11.5px] transition-colors',
                      active
                        ? 'border-signal/50 bg-signal-soft/60'
                        : 'border-ink/10 bg-white/75 hover:border-ink/30',
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={cn(
                          'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold',
                          active ? 'bg-signal text-white' : 'bg-ink/[0.06] text-ink/60',
                        )}
                      >
                        {d}
                      </span>
                      <span className={cn('text-[10.5px] text-ink/40', active && 'text-signal-dark/70')}>→</span>
                    </span>
                    <span className={cn('truncate', active ? 'font-bold text-signal-dark' : 'text-ink/55')}>{SEG_PATTERNS[d]}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-[10.5px] leading-relaxed text-ink/45">
              {L(
                'a 顶、b 右上、c 右下、d 底、e 左下、f 左上、g 中。10–15 不是合法 BCD 码，标准译码器输出消隐（a–g 与 dp 全灭）。',
                'a top, b top-right, c bottom-right, d bottom, e bottom-left, f top-left, g middle. Codes 10–15 are not valid BCD; a standard decoder blanks the display (a–g and dp all off).',
                'a 上、b 右上、c 右下、d 下、e 左下、f 左上、g 中央。10–15 は有効な BCD コードではなく、標準デコーダは表示をブランキングします（a–g と dp がすべて消灯）。',
                'a 상단, b 오른쪽 위, c 오른쪽 아래, d 하단, e 왼쪽 아래, f 왼쪽 위, g 중간. 10–15는 유효한 BCD 코드가 아니며 표준 디코더는 표시를 블랭킹합니다(a–g와 dp 모두 꺼짐).',
              )}
            </p>
          </section>
        </div>

        {/* ---------------- explanation: CC / CA + current limiting ---------------- */}
        <section className="rounded-2xl border border-ink/10 bg-white/75 p-4 lg:col-span-12">
          <div className="mb-3">
            <h4 className="text-[13px] font-bold text-ink">
              {L('共阴 / 共阳与限流电阻：为什么驱动电平相反？', 'Common cathode vs common anode & current limiting: why are the drive levels opposite?', '共陰・共陽と電流制限抵抗：なぜ駆動レベルが逆になる？', '공음극 / 공양극과 전류 제한 저항: 구동 레벨이 반대인 이유')}
            </h4>
            <p className="mt-0.5 max-w-4xl text-[11px] leading-relaxed text-ink/50">
              {L(
                '数码管内部是 8 个 LED（a–g + dp），它们的一端连在一起作为公共端 COM。公共端接 GND 就是共阴，接 VCC 就是共阳——同一组段码在两种接法下驱动电平逐位取反。',
                'A seven-segment display contains eight LEDs (a–g + dp) with one terminal of each tied together as the common pin COM. Tying COM to GND gives common cathode; tying it to VCC gives common anode — the same segment pattern needs the inverted drive level bit by bit.',
                '7 セグメント表示器の中には 8 個の LED（a–g + dp）があり、それぞれの片側をまとめた共通端 COM があります。COM を GND に接続すれば共陰、VCC に接続すれば共陽で、同じセグメントパターンでも駆動レベルはビットごとに反転します。',
                '7세그먼트 표시기 내부에는 8개의 LED(a–g + dp)가 있으며, 각 LED의 한쪽 단자를 묶은 공통 단자 COM이 있습니다. COM을 GND에 연결하면 공음극, VCC에 연결하면 공양극이며, 같은 세그먼트 패턴이라도 구동 레벨은 비트마다 반전됩니다.',
              )}
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            <PolarityCard kind="cc" active={cc} />
            <PolarityCard kind="ca" active={!cc} />
            <div className="md:col-span-2 xl:col-span-1">
              <CurrentLimitCard />
            </div>
          </div>
          <p className="mt-3 text-[10.5px] leading-relaxed text-ink/45">
            {L(
              '提示：把上面切换为共阳极，再对比「段驱动引脚电平」：同一数字的点亮段不变，但所有 0 和 1 都颠倒过来（例如数字 0 的 a 段由 1 变成 0）。',
              'Tip: switch to common anode above and compare the segment drive pin levels — the lit segments stay the same, but every 0 and 1 flips (for example, segment a of digit 0 changes from 1 to 0).',
              'ヒント：上で共陽極に切り替えて「セグメント駆動ピンのレベル」を見比べてください。点灯セグメントは同じですが、0 と 1 がすべて反転します（例：数字 0 の a セグメントは 1 から 0 に）。',
              '팁: 위에서 공양극으로 전환해 세그먼트 구동 핀 레벨을 비교해 보세요. 켜지는 세그먼트는 같지만 모든 0과 1이 뒤집힙니다(예: 숫자 0의 a 세그먼트는 1에서 0으로).',
            )}
          </p>
        </section>
      </div>
    </LabFrame>
  );
}
