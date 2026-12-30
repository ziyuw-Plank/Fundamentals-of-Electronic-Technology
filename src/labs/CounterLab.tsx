import { useEffect, useState } from 'react';
import { Led, Slider, StatusPill, Toggle } from '../components/lab/ui';
import { cn, toBits } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import type { LabProps } from './types';

type LFn = ReturnType<typeof useL>;

/* ------------------------------------------------------------------ */
/* 74LS160 state machine                                               */
/* ------------------------------------------------------------------ */

const MAX_HIST = 20;

export type CtrMode = 'clear' | 'load' | 'count' | 'hold';

export interface CtrRec {
  kind: 'clk' | 'clr';
  q: number;
  mode: CtrMode;
  rco: boolean;
}

export interface CtrState {
  crN: boolean;
  ldN: boolean;
  ep: boolean;
  et: boolean;
  d: number;
  q: number;
  mod6: boolean;
  auto: boolean;
  intervalMs: number;
  history: CtrRec[];
}

/** Effective LD' (active-low load). In mod-6 experiment mode it is driven by (Q2·Q0)'. */
export function effLdN(s: Pick<CtrState, 'mod6' | 'ldN' | 'q'>): boolean {
  if (!s.mod6) return s.ldN;
  const q2 = (s.q >> 2) & 1;
  const q0 = s.q & 1;
  return !(q2 === 1 && q0 === 1); // decode state 5 = 0101
}

/** Effective parallel data. Forced to 0000 in mod-6 experiment mode. */
export function effD(s: Pick<CtrState, 'mod6' | 'd'>): number {
  return s.mod6 ? 0 : s.d;
}

function modeOf(s: Pick<CtrState, 'crN' | 'mod6' | 'ldN' | 'q' | 'ep' | 'et'>): CtrMode {
  if (!s.crN) return 'clear';
  if (!effLdN(s)) return 'load';
  if (s.ep && s.et) return 'count';
  return 'hold';
}

export function computeNext(s: CtrState): { q: number; mode: CtrMode; rco: boolean } {
  const mode = modeOf(s);
  let q = s.q;
  if (!s.crN) {
    q = 0;
  } else if (!effLdN(s)) {
    q = effD(s);
  } else if (s.ep && s.et) {
    q = s.q >= 9 ? 0 : s.q + 1; // mod-10 count, 9 → 0
  }
  return { q, mode, rco: s.et && q === 9 };
}

/** Rising edge of CP. */
export function clockCtr(s: CtrState): CtrState {
  const n = computeNext(s);
  const rec: CtrRec = { kind: 'clk', q: n.q, mode: n.mode, rco: n.rco };
  return { ...s, q: n.q, history: [...s.history, rec].slice(-MAX_HIST) };
}

const bitAt = (v: number, i: number) => (v >> i) & 1;

/* ------------------------------------------------------------------ */
/* Timing trace (last 20 clock events)                                 */
/* ------------------------------------------------------------------ */

export function CounterTrace({ history, l }: { history: CtrRec[]; l: LFn }) {
  const W = 920;
  const G = 58;
  const R = 14;
  const TOP = 34;
  const slotW = (W - G - R) / MAX_HIST;
  const eo = 7;

  const cpY = 34;
  const cpH = 22;
  const bitH = 18;
  const bitGap = 5;
  const bitTop0 = cpY + cpH + 12;
  const bitTop = (i: number) => bitTop0 + i * (bitH + bitGap);
  const rcoTop = bitTop(3) + bitH + 12;
  const rcoH = 18;
  const digTop = rcoTop + rcoH + 9;
  const digH = 20;
  const H = digTop + digH + 13;

  const cpHigh = cpY + 3;
  const cpLow = cpY + cpH - 3;
  const n = history.length;

  const bitVals = (bitIdx: number) => history.map((rec) => Boolean((rec.q >> bitIdx) & 1));
  const rcoVals = history.map((rec) => rec.kind === 'clk' && rec.rco);

  const stepPath = (vals: boolean[], yH: number, yL: number) => {
    if (!vals.length) return '';
    let d = `M ${G} ${yL}`; // state before first recorded event assumed 0
    vals.forEach((v, i) => {
      const xe = G + i * slotW + eo;
      d += ` H ${xe.toFixed(2)} V ${v ? yH : yL}`;
    });
    d += ` H ${(G + vals.length * slotW).toFixed(2)}`;
    return d;
  };

  const rowBaseline = (y: number) => (
    <line x1={G} x2={W - R} y1={y} y2={y} stroke="rgba(12,26,38,0.09)" strokeDasharray="2 4" />
  );

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[700px]" role="img" aria-label="74LS160 timing trace">
        {/* column separators */}
        {Array.from({ length: MAX_HIST + 1 }, (_, i) => (
          <line key={i} x1={G + i * slotW} x2={G + i * slotW} y1={TOP - 10} y2={H - 10} stroke="rgba(12,26,38,0.055)" />
        ))}

        {/* event tints */}
        {history.map((rec, i) => {
          const tint =
            rec.kind === 'clr' || rec.mode === 'clear'
              ? 'rgba(238,91,43,0.12)'
              : rec.mode === 'load'
                ? 'rgba(232,165,32,0.16)'
                : rec.mode === 'hold'
                  ? 'rgba(12,26,38,0.045)'
                  : 'rgba(11,125,121,0.055)';
          return (
            <rect
              key={`bg${i}`}
              x={G + i * slotW + 1}
              y={TOP - 9}
              width={slotW - 2}
              height={H - TOP - 2}
              rx={4}
              fill={tint}
            />
          );
        })}

        {/* row labels */}
        <text x={G - 10} y={cpY + cpH / 2 + 4} textAnchor="end" fontFamily="'JetBrains Mono Variable', monospace" fontSize={11} fontWeight={800} fill="#0b7d79">
          CP
        </text>
        {[3, 2, 1, 0].map((b, i) => (
          <text
            key={b}
            x={G - 10}
            y={bitTop(i) + bitH / 2 + 3.5}
            textAnchor="end"
            fontFamily="'JetBrains Mono Variable', monospace"
            fontSize={11}
            fontWeight={800}
            fill="#ee5b2b"
          >
            Q{b}
          </text>
        ))}
        <text x={G - 10} y={rcoTop + rcoH / 2 + 3.5} textAnchor="end" fontFamily="'JetBrains Mono Variable', monospace" fontSize={10.5} fontWeight={800} fill="#075b58">
          RCO
        </text>
        <text x={G - 10} y={digTop + digH / 2 + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill="rgba(12,26,38,0.55)">
          {l('十进制', 'Dec', '10進', '십진')}
        </text>

        {/* baselines */}
        {rowBaseline(cpLow)}
        {[3, 2, 1, 0].map((_, i) => (
          <g key={i}>{rowBaseline(bitTop(i) + bitH - 3)}</g>
        ))}
        {rowBaseline(rcoTop + rcoH - 3)}

        {/* async-clear tags */}
        {history.map((rec, i) =>
          rec.kind === 'clr' ? (
            <text
              key={`tag${i}`}
              x={G + i * slotW + slotW / 2}
              y={15}
              textAnchor="middle"
              fontFamily="'JetBrains Mono Variable', monospace"
              fontSize={9}
              fontWeight={800}
              fill="#c84016"
            >
              CR&apos;↓
            </text>
          ) : null,
        )}

        {/* edge guides */}
        {history.map((rec, i) => {
          const xe = G + i * slotW + eo;
          return (
            <line
              key={`eg${i}`}
              x1={xe}
              x2={xe}
              y1={cpY - 4}
              y2={digTop + digH}
              stroke={rec.kind === 'clr' || rec.mode === 'clear' ? '#ee5b2b' : '#0b7d79'}
              strokeWidth={1}
              strokeDasharray="3 4"
              opacity={0.32}
            />
          );
        })}

        {/* CP pulses */}
        {history.map((rec, i) => {
          const x0 = G + i * slotW;
          const xe = x0 + eo;
          const xf = xe + slotW * 0.5;
          if (rec.kind !== 'clk') return null;
          return (
            <path
              key={`cp${i}`}
              d={`M ${x0.toFixed(2)} ${cpLow} H ${xe.toFixed(2)} V ${cpHigh} H ${xf.toFixed(2)} V ${cpLow} H ${(x0 + slotW).toFixed(2)}`}
              fill="none"
              stroke="#0b7d79"
              strokeWidth={2.1}
              strokeLinejoin="round"
            />
          );
        })}

        {/* Q3..Q0 buses */}
        {[3, 2, 1, 0].map((b, i) => (
          <path
            key={b}
            d={stepPath(bitVals(b), bitTop(i) + 3, bitTop(i) + bitH - 3)}
            fill="none"
            stroke="#ee5b2b"
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
        ))}

        {/* RCO */}
        <path
          d={stepPath(rcoVals, rcoTop + 3, rcoTop + rcoH - 3)}
          fill="none"
          stroke="#075b58"
          strokeWidth={2.1}
          strokeLinejoin="round"
        />

        {/* decimal digit pills */}
        {history.map((rec, i) => {
          const cx = G + i * slotW + slotW / 2;
          const w = slotW - 12;
          const nine = rec.q === 9;
          return (
            <g key={`d${i}`}>
              <rect x={cx - w / 2} y={digTop} width={w} height={digH} rx={6} fill={nine ? '#ee5b2b' : 'rgba(12,26,38,0.07)'} />
              <text
                x={cx}
                y={digTop + digH / 2 + 4}
                textAnchor="middle"
                fontFamily="'JetBrains Mono Variable', monospace"
                fontSize={11.5}
                fontWeight={800}
                fill={nine ? '#ffffff' : 'rgba(12,26,38,0.72)'}
              >
                {rec.q}
              </text>
            </g>
          );
        })}

        {n === 0 ? (
          <text
            x={G + (W - G - R) / 2}
            y={H / 2 + 10}
            textAnchor="middle"
            fontSize={12}
            fontWeight={600}
            fill="rgba(12,26,38,0.42)"
          >
            {l(
              '点击「CP ↑ 来一个上升沿」记录第一段时序',
              'Press “CP ↑ Send a rising edge” to record the first event',
              '「CP ↑ 立ち上がりエッジ」を押して最初の波形を記録',
              '“CP ↑ 상승 에지”를 눌러 첫 파형을 기록하세요',
            )}
          </text>
        ) : null}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small display helpers                                               */
/* ------------------------------------------------------------------ */

function QBitTile({ name, on }: { name: string; on: boolean }) {
  return (
    <div
      className={cn(
        'flex w-[3.35rem] flex-col items-center gap-1 rounded-xl border px-1.5 py-2 transition-colors',
        on ? 'border-signal/45 bg-signal/[0.09]' : 'border-ink/10 bg-white',
      )}
    >
      <span className="font-mono text-[10px] font-bold text-ink/45">{name}</span>
      <Led on={on} color="#ee5b2b" size={15} />
      <span className={cn('font-mono text-base font-extrabold leading-none', on ? 'text-signal-dark' : 'text-ink/35')}>
        {on ? '1' : '0'}
      </span>
    </div>
  );
}

function DBitButton({
  name,
  on,
  disabled,
  onClick,
}: {
  name: string;
  on: boolean;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={on}
      onClick={onClick}
      title={disabled ? undefined : name}
      className={cn(
        'inline-flex min-w-[3.1rem] flex-col items-center justify-center gap-0.5 rounded-xl border px-3 py-2 font-mono transition-all active:scale-95',
        on
          ? 'border-transparent bg-signal text-white shadow-md'
          : 'border-ink/15 bg-white text-ink/60 hover:border-ink/35',
        disabled && 'cursor-not-allowed opacity-40 active:scale-100',
      )}
    >
      <span className="text-[9px] font-bold uppercase tracking-widest opacity-70">{name}</span>
      <span className="text-base font-bold leading-none">{on ? '1' : '0'}</span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Main lab                                                            */
/* ------------------------------------------------------------------ */

export function CounterLab(_props: LabProps) {
  const l = useL();
  const [st, setSt] = useState<CtrState>({
    crN: true,
    ldN: true,
    ep: true,
    et: true,
    d: 0,
    q: 0,
    mod6: false,
    auto: false,
    intervalMs: 700,
    history: [],
  });

  useEffect(() => {
    if (!st.auto) return;
    const id = window.setInterval(() => setSt((s) => clockCtr(s)), st.intervalMs);
    return () => window.clearInterval(id);
  }, [st.auto, st.intervalMs]);

  const eLdN = effLdN(st);
  const eD = effD(st);
  const mode = modeOf(st);
  const next = computeNext(st);
  const rco = st.et && st.q === 9;
  const qBits = [3, 2, 1, 0].map((b) => ({ name: `Q${b}`, on: bitAt(st.q, b) === 1 }));

  const modeLabels: Record<CtrMode, string> = {
    clear: l('异步清零', 'Async clear', '非同期クリア', '비동기 클리어'),
    load: l('同步置数', 'Sync load', '同期ロード', '동기 로드'),
    count: l('计数', 'Count', 'カウント', '카운트'),
    hold: l('保持', 'Hold', 'ホールド', '유지'),
  };
  const modeTone: Record<CtrMode, 'bad' | 'warn' | 'good' | 'neutral'> = {
    clear: 'bad',
    load: 'warn',
    count: 'good',
    hold: 'neutral',
  };
  const modeDesc: Record<CtrMode, string> = {
    clear: l(
      "CR'=0：与时钟无关，Q 立即清零并保持 0000",
      "CR'=0: cleared immediately, independent of the clock",
      "CR'=0：クロックと無関係に即クリアされ 0000 を保持",
      "CR'=0: 클록과 무관하게 즉시 0000으로 클리어",
    ),
    load: st.mod6
      ? l("反馈令 LD'=0：下一个 CP↑ 同步装入 0000", "Feedback forces LD'=0: next CP↑ loads 0000", "帰還で LD'=0：次の CP↑ で 0000 を同期ロード", "궤환으로 LD'=0: 다음 CP↑에서 0000 동기 로드")
      : l("CR'=1, LD'=0：等待 CP↑ 把 D3..D0 装入", "CR'=1, LD'=0: next CP↑ loads D3..D0", "CR'=1, LD'=0：次の CP↑ で D3..D0 をロード", "CR'=1, LD'=0: 다음 CP↑에서 D3..D0 로드"),
    count: l("CR'=LD'=EP=ET=1：每个 CP↑ 加 1，9→0 回零", "CR'=LD'=EP=ET=1: +1 every CP↑, 9→0 wraps", "CR'=LD'=EP=ET=1：CP↑ ごとに +1、9→0 で巡回", "CR'=LD'=EP=ET=1: CP↑마다 +1, 9→0 순환"),
    hold: l('EP·ET=0：时钟沿被忽略，保持当前值', 'EP·ET=0: clock edges ignored, value holds', 'EP·ET=0：クロックを無視して保持', 'EP·ET=0: 클록 무시, 현재 값 유지'),
  };

  const setCrN = (nextVal: boolean) =>
    setSt((s) => {
      if (s.crN && !nextVal) {
        // Falling edge of CR': asynchronous clear takes effect immediately.
        const rec: CtrRec = { kind: 'clr', q: 0, mode: 'clear', rco: false };
        return { ...s, crN: false, q: 0, history: [...s.history, rec].slice(-MAX_HIST) };
      }
      return { ...s, crN: nextVal };
    });

  const setMod6 = (on: boolean) =>
    setSt((s) => {
      if (on) return { ...s, mod6: true, crN: true, ep: true, et: true, q: 0 };
      return { ...s, mod6: false };
    });

  const toggleD = (bit: number) =>
    setSt((s) => {
      if (s.mod6) return s;
      const candidate = s.d ^ (1 << bit);
      if (candidate > 9) return s; // keep D within BCD 0000..1001
      return { ...s, d: candidate };
    });

  const enableCount = () =>
    setSt((s) => ({ ...s, crN: true, ep: true, et: true, ldN: s.mod6 ? s.ldN : true }));

  const resetAll = () =>
    setSt((s) => ({
      crN: true,
      ldN: true,
      ep: true,
      et: true,
      d: 0,
      q: 0,
      mod6: false,
      auto: false,
      intervalMs: s.intervalMs,
      history: [],
    }));

  const pins: { name: string; on: boolean; active: boolean }[] = [
    { name: "CR'", on: st.crN, active: !st.crN },
    { name: "LD'", on: eLdN, active: !eLdN },
    { name: 'EP', on: st.ep, active: st.ep },
    { name: 'ET', on: st.et, active: st.et },
  ];

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">{l('时序逻辑 · 交互实验 04', 'Sequential Logic · Interactive Lab 04', '順序回路 · 実験 04', '순차 논리 · 실험 04')}</div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {l('74LS160 同步十进制计数器', '74LS160 Synchronous Decade Counter', '74LS160 同期デカードカウンタ', '74LS160 동기 십진 카운터')}
          </h2>
          <p className="mt-1 max-w-3xl text-sm text-ink/60">
            {l(
              "异步清零 CR'、同步置数 LD'、双使能 EP/ET 与进位输出 RCO —— 逐拍驱动时钟，观察 BCD 计数与模 6 反馈实验。",
              "Async clear CR', sync load LD', dual enables EP/ET and ripple carry output RCO — step the clock and watch BCD counting plus a mod-6 feedback experiment.",
              "非同期クリア CR'、同期ロード LD'、2 つのイネーブル EP/ET、桁上げ出力 RCO。クロックを 1 拍ずつ進めて BCD カウントと mod 6 帰還実験を観察します。",
              "비동기 클리어 CR', 동기 로드 LD', 이중 인에이블 EP/ET, 캐리 출력 RCO — 클록을 한 단계씩 진행하며 BCD 카운트와 mod 6 궤환 실험을 관찰합니다.",
            )}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill tone="info">74LS160 · BCD · ↑</StatusPill>
          <StatusPill tone={modeTone[mode]}>{modeLabels[mode]}</StatusPill>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[1.06fr_0.94fr]">
        {/* ---------------- Controls ---------------- */}
        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="eyebrow">{l('控制台', 'Control desk', '操作パネル', '제어판')}</div>
            <button type="button" onClick={resetAll} className="btn-ghost btn-sm">
              {l('重置实验', 'Reset lab', '実験をリセット', '실험 초기화')}
            </button>
          </div>

          {/* Clock */}
          <button
            type="button"
            onClick={() => setSt((s) => clockCtr(s))}
            className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-ink bg-ink px-5 py-4 text-left text-paper-50 shadow-lift transition-all hover:bg-ink-800 active:scale-[0.99]"
          >
            <div>
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/50">CLOCK · CP</div>
              <div className="mt-0.5 font-display text-lg font-bold leading-tight">
                CP ↑ {l('来一个上升沿', 'Send a rising edge', '立ち上がりエッジを 1 つ', '상승 에지 하나')}
              </div>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-xl font-bold ring-1 ring-white/15 transition-transform group-hover:-translate-y-0.5">
              ↑
            </div>
          </button>

          <div className="mt-3 grid gap-3 sm:grid-cols-2 sm:items-start">
            <Toggle
              label={
                <span className="inline-flex items-center gap-1.5">
                  <span className={cn('h-1.5 w-1.5 rounded-full', st.auto ? 'animate-pulse bg-current' : 'bg-ink/25')} />
                  {l('自动时钟', 'Auto clock', '自動クロック', '자동 클록')}
                </span>
              }
              checked={st.auto}
              onChange={(v) => setSt((s) => ({ ...s, auto: v }))}
              onLabel="RUN"
              offLabel="STOP"
              tone="teal"
            />
            <div className="rounded-xl border border-ink/10 bg-white/70 px-3 pb-2 pt-2.5">
              <Slider
                label={l('时钟周期', 'Clock period', 'クロック周期', '클록 주기')}
                value={st.intervalMs}
                min={200}
                max={1500}
                step={50}
                unit="ms"
                color="teal"
                onChange={(v) => setSt((s) => ({ ...s, intervalMs: v }))}
              />
            </div>
          </div>

          {/* Control pins */}
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            <Toggle
              label={
                <span className="inline-flex items-center gap-1.5">
                  <span className="font-mono text-[13px] font-extrabold text-ink">CR&apos;</span>
                  <span className="text-[11px] text-ink/50">{l('异步清零 · 低有效', 'Async clear · active-low', '非同期クリア · 負論理', '비동기 클리어 · 저활성')}</span>
                </span>
              }
              checked={st.crN}
              onChange={setCrN}
              onLabel="1"
              offLabel="0"
              tone="signal"
            />
            <div className={cn(st.mod6 && 'pointer-events-none opacity-45')} aria-disabled={st.mod6}>
              <Toggle
                label={
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono text-[13px] font-extrabold text-ink">LD&apos;</span>
                    <span className="text-[11px] text-ink/50">
                      {st.mod6 ? l('由反馈线驱动', 'driven by feedback', '帰還線で駆動', '궤환선이 구동') : l('同步置数 · 低有效', 'Sync load · active-low', '同期ロード · 負論理', '동기 로드 · 저활성')}
                    </span>
                  </span>
                }
                checked={eLdN}
                onChange={(v) => setSt((s) => (s.mod6 ? s : { ...s, ldN: v }))}
                onLabel="1"
                offLabel="0"
                tone="volt"
              />
            </div>
            <div className={cn(st.mod6 && 'pointer-events-none opacity-45')} aria-disabled={st.mod6}>
              <Toggle
                label={
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono text-[13px] font-extrabold text-ink">EP</span>
                    <span className="text-[11px] text-ink/50">{l('计数使能 P', 'Count enable P', 'カウントイネーブル P', '카운트 인에이블 P')}</span>
                  </span>
                }
                checked={st.ep}
                onChange={(v) => setSt((s) => (s.mod6 ? s : { ...s, ep: v }))}
                onLabel="1"
                offLabel="0"
                tone="teal"
              />
            </div>
            <div className={cn(st.mod6 && 'pointer-events-none opacity-45')} aria-disabled={st.mod6}>
              <Toggle
                label={
                  <span className="inline-flex items-center gap-1.5">
                    <span className="font-mono text-[13px] font-extrabold text-ink">ET</span>
                    <span className="text-[11px] text-ink/50">{l('计数使能 T · 控制 RCO', 'Count enable T · gates RCO', 'カウントイネーブル T · RCO 制御', '카운트 인에이블 T · RCO 제어')}</span>
                  </span>
                }
                checked={st.et}
                onChange={(v) => setSt((s) => (s.mod6 ? s : { ...s, et: v }))}
                onLabel="1"
                offLabel="0"
                tone="logic"
              />
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <button type="button" onClick={enableCount} className="btn-outline btn-sm">
              {l('一键使能计数', 'Enable counting', 'カウント有効化', '카운트 활성화')}
              <span className="font-mono text-[10px] opacity-60">CR&apos;=LD&apos;=EP=ET=1</span>
            </button>
          </div>

          {!st.crN ? (
            <div className="mt-3 rounded-xl border border-[#b23a1b]/25 bg-[#fde5df] px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-[#8a2c12]">
              CR&apos;=0 · {l('异步清零生效：Q3..Q0 立即变为 0000，无需等待时钟；清零期间 CP↑ 被忽略。', 'async clear active: Q3..Q0 are 0000 immediately, no clock needed; CP↑ is ignored while held low.', '非同期クリア有効：クロックを待たず Q3..Q0 が直ちに 0000 になります。CR\'=0 の間 CP↑ は無視されます。', '비동기 클리어 활성: 클록 없이 Q3..Q0가 즉시 0000이 되고, CR\'=0인 동안 CP↑는 무시됩니다.')}
            </div>
          ) : null}

          {/* Parallel data */}
          <div className="mt-4 rounded-2xl border border-ink/10 bg-white/55 p-3.5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold text-ink/70">
                {l('并行数据输入 D3..D0', 'Parallel data D3..D0', '並列データ D3..D0', '병렬 데이터 D3..D0')}
              </div>
              <span className="font-mono text-[11px] text-ink/45">
                D = {toBits(eD, 4)} <span className="text-ink/30">({eD})</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[3, 2, 1, 0].map((i) => {
                const shown = st.mod6 ? false : bitAt(st.d, i) === 1;
                const candidate = st.d ^ (1 << i);
                const invalid = !st.mod6 && candidate > 9;
                const disabled = st.mod6 || invalid;
                return (
                  <DBitButton
                    key={i}
                    name={`D${i}`}
                    on={shown}
                    disabled={disabled}
                    onClick={() => toggleD(i)}
                  />
                );
              })}
            </div>
            <div className="mt-2 text-[11px] leading-relaxed text-ink/45">
              {st.mod6
                ? l('模 6 实验进行中：D 被反馈强制为 0000，LD\' 由 (Q2·Q0)\' 驱动。', "Mod-6 experiment running: D is forced to 0000 and LD' is driven by (Q2·Q0)'.", "mod 6 実験中：D は 0000 に固定され、LD' は (Q2·Q0)' で駆動されます。", "mod 6 실험 중: D는 0000으로 고정되고 LD'는 (Q2·Q0)'로 구동됩니다.")
                : l('仅支持 BCD 码 0000–1001（0–9）；会越界的位已禁用。置数需 CR\'=1、LD\'=0 再按 CP↑。', 'BCD only, 0000–1001 (0–9); bits that would exceed 9 are disabled. To load: CR\'=1, LD\'=0, then CP↑.', 'BCD コード 0000–1001（0–9）のみ対応。範囲を超えるビットは無効化されます。ロードは CR\'=1、LD\'=0 で CP↑。', 'BCD 0000–1001(0–9)만 지원하며 범위를 넘는 비트는 비활성화됩니다. 로드는 CR\'=1, LD\'=0 후 CP↑.')
              }
            </div>
          </div>

          {/* Mod-6 experiment */}
          <div
            className={cn(
              'mt-3 rounded-2xl border p-3.5 transition-colors',
              st.mod6 ? 'border-current/30 bg-current/[0.06]' : 'border-ink/10 bg-white/55',
            )}
          >
            <Toggle
              label={
                <span className="inline-flex items-center gap-2 text-xs font-bold text-ink">
                  <span className="rounded-md bg-current/10 px-1.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-current-dark">LAB</span>
                  {l('实验：模 6 计数（外接反馈）', 'Experiment: mod-6 counter (feedback)', '実験：mod 6 カウンタ（外部帰還）', '실험: mod 6 카운터(외부 궤환)')}
                </span>
              }
              checked={st.mod6}
              onChange={setMod6}
              onLabel="ON"
              offLabel="OFF"
              tone="teal"
            />
            <p className="mt-2 text-[11px] leading-relaxed text-ink/60">
              {l(
                "打开后自动接上反馈线：LD' = (Q2·Q0)'、D3..D0 = 0000，并强制 EP=ET=1。计到 5（0101）时 Q2·Q0=1 → LD'=0，下一个 CP↑ 同步装入 0000，状态在 0→1→2→3→4→5→0 之间循环，共 6 个状态（模 6）。",
                "Enabling this wires the feedback for you: LD' = (Q2·Q0)', D3..D0 = 0000, with EP=ET=1 forced. At count 5 (0101), Q2·Q0 = 1 → LD' = 0, so the next CP↑ synchronously loads 0000. The states cycle 0→1→2→3→4→5→0 — six states (mod 6).",
                "オンにすると帰還配線を自動接続：LD' = (Q2·Q0)'、D3..D0 = 0000、EP=ET=1 固定。カウント 5（0101）で Q2·Q0=1 → LD'=0 となり、次の CP↑ で 0000 を同期ロード。0→1→2→3→4→5→0 の 6 状態を循環します（mod 6）。",
                "켜면 궤환 배선이 자동 연결됩니다: LD' = (Q2·Q0)', D3..D0 = 0000, EP=ET=1 강제. 카운트 5(0101)에서 Q2·Q0=1 → LD'=0이 되어 다음 CP↑에서 0000을 동기 로드합니다. 0→1→2→3→4→5→0의 6개 상태를 순환합니다(mod 6).",
              )}
            </p>
            {st.mod6 ? (
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-bold">
                <span className="rounded-md bg-white px-2 py-1 text-ink/65 ring-1 ring-ink/10">Q2 = {bitAt(st.q, 2)}</span>
                <span className="text-ink/35">·</span>
                <span className="rounded-md bg-white px-2 py-1 text-ink/65 ring-1 ring-ink/10">Q0 = {bitAt(st.q, 0)}</span>
                <span className="text-ink/35">→</span>
                <span className={cn('rounded-md px-2 py-1 ring-1', eLdN ? 'bg-white text-ink/65 ring-ink/10' : 'bg-signal text-white ring-signal')}>
                  LD&apos; = {eLdN ? '1' : '0'}
                </span>
                <span className="font-sans font-semibold text-ink/45">
                  {eLdN
                    ? l('尚未到 5，继续计数', 'not at 5 yet — keep counting', 'まだ 5 ではない → カウント継続', '아직 5가 아님 → 계속 카운트')
                    : l('检测到 5！下一 CP↑ 装入 0000', '5 detected! next CP↑ loads 0000', '5 を検出！次の CP↑ で 0000 をロード', '5 감지! 다음 CP↑에서 0000 로드')}
                </span>
              </div>
            ) : null}
          </div>
        </div>

        {/* ---------------- Readouts ---------------- */}
        <div className="space-y-5">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="eyebrow">{l('当前状态', 'Current state', '現在の状態', '현재 상태')}</div>
              <span className="font-mono text-[10px] text-ink/40">Q3 Q2 Q1 Q0</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white/75 p-4">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                  {l('BCD 十进制', 'BCD decimal', 'BCD 10 進', 'BCD 십진')}
                </div>
                <div className="flex items-end gap-2">
                  <span className="font-mono text-7xl font-extrabold leading-none tracking-tight text-ink">{st.q}</span>
                  <span className="pb-1.5 font-mono text-xs text-ink/40">/ 9</span>
                </div>
                <div className="mt-1.5 font-mono text-xs text-ink/50">
                  {toBits(st.q, 4)} · {l('模 10 计数', 'mod-10 count', 'mod 10 カウント', 'mod-10 카운트')}
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {qBits.map((b) => (
                  <QBitTile key={b.name} name={b.name} on={b.on} />
                ))}
              </div>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div
                className={cn(
                  'rounded-xl border px-4 py-3 transition-colors',
                  rco ? 'border-current/40 bg-current/[0.08]' : 'border-ink/10 bg-white/70',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                    RCO · {l('进位输出', 'Carry out', '桁上げ出力', '캐리 출력')}
                  </span>
                  <Led on={rco} color="#0b7d79" size={13} />
                </div>
                <div className={cn('mt-1 font-mono text-3xl font-extrabold leading-none', rco ? 'text-current-dark' : 'text-ink/30')}>
                  {rco ? '1' : '0'}
                </div>
                <div className="mt-1 font-mono text-[10px] text-ink/45">RCO = ET · Q3 · Q0</div>
              </div>
              <div className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                  {l('下一个 CP↑ 之后', 'After next CP↑', '次の CP↑ の後', '다음 CP↑ 이후')}
                </div>
                <div className="mt-1 flex items-baseline gap-2 font-mono text-3xl font-extrabold leading-none">
                  <span className="text-ink">{st.q}</span>
                  <span className="text-lg text-ink/30">→</span>
                  <span className={next.q !== st.q ? 'text-signal-dark' : 'text-ink/55'}>{next.q}</span>
                </div>
                <div className="mt-1 text-[11px] text-ink/50">
                  {modeLabels[next.mode]} · {modeDesc[next.mode]}
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2">
              {pins.map((p) => (
                <div
                  key={p.name}
                  className={cn(
                    'rounded-xl border px-2 py-2 text-center transition-colors',
                    p.active ? 'border-signal/35 bg-signal/[0.07]' : 'border-ink/10 bg-white/60',
                  )}
                >
                  <div className="font-mono text-[10px] font-bold text-ink/45">{p.name}</div>
                  <div className="mt-0.5 flex items-center justify-center gap-1.5 font-mono text-sm font-extrabold text-ink">
                    <span className={cn('h-1.5 w-1.5 rounded-full', p.active ? 'bg-signal' : 'bg-ink/20')} />
                    {p.on ? '1' : '0'}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2 text-[10.5px] leading-relaxed text-ink/45">
              {l(
                "点亮 = 该引脚正在发挥作用：CR'=0 清零、LD'=0 置数、EP=ET=1 允许计数。ET=1 且 Q=9 时 RCO 才输出 1。",
                "Lit = that pin is active: CR'=0 clears, LD'=0 loads, EP=ET=1 enables counting. RCO is 1 only when Q=9 with ET=1.",
                "点灯 = そのピンが効いている状態：CR'=0 でクリア、LD'=0 でロード、EP=ET=1 でカウント許可。RCO は Q=9 かつ ET=1 のときだけ 1。",
                "점등 = 해당 핀이 작동 중: CR'=0 클리어, LD'=0 로드, EP=ET=1 카운트 허용. RCO는 Q=9이고 ET=1일 때만 1입니다.",
              )}
            </div>
          </div>

          <div className="card p-5">
            <div className="eyebrow mb-2">{l('模式说明', 'Mode guide', 'モードの見方', '모드 안내')}</div>
            <div className="space-y-2">
              {(
                [
                  ['bad', 'clear', l('异步清零', 'Async clear', '非同期クリア', '비동기 클리어'), l("CR'=0：立即清零，优先于一切操作。", "CR'=0: clears at once, above everything else.", "CR'=0：即クリア。最優先。", "CR'=0: 즉시 클리어, 최우선.")],
                  ['warn', 'load', l('同步置数', 'Sync load', '同期ロード', '동기 로드'), l("CR'=1 且 LD'=0：等待 CP↑ 装入 D3..D0。", "CR'=1 and LD'=0: loads D3..D0 on CP↑.", "CR'=1 かつ LD'=0：CP↑ で D3..D0 をロード。", "CR'=1, LD'=0: CP↑에서 D3..D0 로드.")],
                  ['good', 'count', l('计数', 'Count', 'カウント', '카운트'), l("CR'=LD'=EP=ET=1：每个 CP↑ 加 1，9→0。", "CR'=LD'=EP=ET=1: +1 on each CP↑, 9→0.", "CR'=LD'=EP=ET=1：CP↑ ごとに +1、9→0。", "CR'=LD'=EP=ET=1: CP↑마다 +1, 9→0.")],
                  ['neutral', 'hold', l('保持', 'Hold', 'ホールド', '유지'), l('上述条件都不满足：CP↑ 不改变 Q。', 'None of the above: CP↑ leaves Q unchanged.', 'いずれも満たさない：CP↑ でも Q は不変。', '해당 없음: CP↑에도 Q 유지.')],
                ] as ['bad' | 'warn' | 'good' | 'neutral', CtrMode, string, string][]
              ).map(([tone, key, label, text]) => (
                <div
                  key={key}
                  className={cn(
                    'flex items-start gap-2.5 rounded-xl border px-3 py-2 transition-colors',
                    mode === key ? 'border-ink/15 bg-white shadow-sm' : 'border-transparent bg-transparent',
                  )}
                >
                  <div className="pt-0.5">
                    <StatusPill tone={tone} className={cn(mode !== key && 'opacity-55')}>
                      {label}
                    </StatusPill>
                  </div>
                  <p className={cn('pt-1 text-[11px] leading-snug', mode === key ? 'text-ink/70' : 'text-ink/45')}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- Timing trace ---------------- */}
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-3 pt-5">
          <div>
            <div className="eyebrow">{l('累计时序', 'Accumulated timing', '累積タイミング', '누적 타이밍')}</div>
            <h3 className="mt-1 font-display text-lg font-bold text-ink">
              {l('最近 20 个时钟事件的 CP · Q3..Q0 · RCO', 'Last 20 clock events: CP · Q3..Q0 · RCO', '直近 20 クロックイベント：CP · Q3..Q0 · RCO', '최근 20개 클록 이벤트: CP · Q3..Q0 · RCO')}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-ink/55">
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-current" /> CP</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-signal" /> Q3..Q0</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-current-dark" /> RCO</span>
            <span className="inline-flex items-center gap-1.5"><span className="rounded px-1.5 py-0.5 font-mono text-[9px] text-white" style={{ background: '#c84016' }}>CR&apos;↓</span> {l('异步清零', 'async clear', '非同期クリア', '비동기 클리어')}</span>
            <button
              type="button"
              onClick={() => setSt((s) => ({ ...s, history: [] }))}
              className="btn-ghost btn-sm"
            >
              {l('清除波形', 'Clear trace', '波形をクリア', '파형 지우기')}
            </button>
          </div>
        </div>
        <div className="px-4 pb-2 sm:px-5">
          <CounterTrace history={st.history} l={l} />
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-ink/[0.07] px-5 py-3 text-[11px] leading-relaxed text-ink/50">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-4 rounded-sm" style={{ background: 'rgba(11,125,121,0.12)' }} /> {l('计数', 'count', 'カウント', '카운트')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-4 rounded-sm" style={{ background: 'rgba(232,165,32,0.25)' }} /> {l('同步置数', 'sync load', '同期ロード', '동기 로드')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-4 rounded-sm" style={{ background: 'rgba(238,91,43,0.18)' }} /> {l('异步清零 / 清零中', 'async clear / held clear', '非同期クリア／クリア中', '비동기 클리어/클리어 중')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-4 rounded-sm" style={{ background: 'rgba(12,26,38,0.07)' }} /> {l('保持', 'hold', 'ホールド', '유지')}
          </span>
          <span>
            {l(
              '每列 = 一次事件；CP 上升沿与 CR\'↓ 均用虚线标出。Q 波形在边沿处更新，与上方 Q 读数一致。',
              "One column = one event; CP rising edges and CR'↓ are marked by dashed lines. Q updates on the edge and matches the live Q readout above.",
              "1 列 = 1 イベント。CP 立ち上がりと CR'↓ は点線で表示。Q 波形はエッジで更新され、上の Q 表示と一致します。",
              "한 칸 = 이벤트 하나. CP 상승 에지와 CR'↓는 점선으로 표시되며, Q 파형은 에지에서 갱신되어 위 Q 표시와 일치합니다.",
            )}
          </span>
        </div>
      </div>

      {/* ---------------- Explainer cards ---------------- */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-center gap-2.5">
            <span className="rounded-lg bg-[#fde5df] px-2 py-1 font-mono text-[11px] font-extrabold text-[#b23a1b]">CR&apos; → Q</span>
            <h3 className="font-display text-lg font-bold text-ink">
              {l('异步清零：不等时钟，立即生效', 'Asynchronous clear: immediate, no clock needed', '非同期クリア：クロックを待たず即座に', '비동기 클리어: 클록 없이 즉시')}
            </h3>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-ink/70">
            {l(
              "CR'（Clear）低电平有效，并且是异步的：只要它变为 0，内部四个触发器被直接复位，Q3..Q0 立即变为 0000 —— 下降沿生效，不需要 CP 参与；CR'=0 期间即使来时钟沿也保持清零。它的优先级最高，会压过 LD'、EP、ET 的任何设置。",
              "CR' (Clear) is active-low and asynchronous: the moment it falls to 0 the four internal flip-flops are reset directly and Q3..Q0 become 0000 without any clock edge. While CR'=0, clock edges are ignored. It has the highest priority and overrides LD', EP and ET.",
              "CR'（Clear）は負論理の非同期入力です。0 に下がった瞬間に内部の 4 つのフリップフロップが直接リセットされ、CP なしで Q3..Q0 が 0000 になります。CR'=0 の間はクロックエッジも無視され、LD'・EP・ET より優先されます。",
              "CR'(Clear)는 저활성 비동기 입력입니다. 0으로 떨어지는 순간 내부 4개 플립플롭이 직접 리셋되어 클록 없이 Q3..Q0가 0000이 됩니다. CR'=0인 동안에는 클록 에지도 무시되며 LD', EP, ET보다 우선합니다.",
            )}
          </p>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2.5">
            <span className="rounded-lg bg-[#fdf1d7] px-2 py-1 font-mono text-[11px] font-extrabold text-[#98600b]">LD&apos; → Q</span>
            <h3 className="font-display text-lg font-bold text-ink">
              {l('同步置数：等上升沿才装入', 'Synchronous load: waits for the rising edge', '同期ロード：立ち上がりを待って取り込む', '동기 로드: 상승 에지를 기다려 적재')}
            </h3>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-ink/70">
            {l(
              "LD'（Load）同样低电平有效，但它是同步的：CR'=1 时，仅当 LD'=0 且 CP 上升沿到来，才把 D3..D0 装入 Q3..Q0。若上升沿时 LD'=1，即使之后拉低也要等下一个上升沿。模 6 实验正是利用这一点：把 LD' 接到 (Q2·Q0)'、D 接 0000，计到 5（0101）时 Q2·Q0=1 使 LD'=0，下一个 CP↑ 同步装入 0000，于是 0–5 六个状态循环。",
              "LD' (Load) is also active-low but synchronous: with CR'=1, D3..D0 are loaded into Q3..Q0 only when LD'=0 at a rising CP edge. If LD'=1 at the edge, pulling it low afterwards has to wait for the next edge. The mod-6 experiment uses exactly this: LD' = (Q2·Q0)' and D = 0000; at count 5 (0101) Q2·Q0=1 forces LD'=0, so the next CP↑ synchronously loads 0000 and the counter cycles through six states 0–5.",
              "LD'（Load）も負論理ですが同期入力です。CR'=1 のとき、LD'=0 かつ CP の立ち上がりが来た瞬間にだけ D3..D0 を Q3..Q0 に取り込みます。立ち上がり時に LD'=1 なら、後から 0 にしても次の立ち上がりを待つ必要があります。mod 6 実験はこれを利用し、LD'=(Q2·Q0)'、D=0000 とすると、カウント 5（0101）で Q2·Q0=1 → LD'=0、次の CP↑ で 0000 を同期ロードし、0–5 の 6 状態を循環します。",
              "LD'(Load) 역시 저활성이지만 동기 입력입니다. CR'=1일 때 LD'=0이고 CP 상승 에지가 와야 D3..D0가 Q3..Q0에 적재됩니다. 상승 에지에서 LD'=1이면 이후에 0으로 내려도 다음 상승 에지를 기다려야 합니다. mod 6 실험은 이를 이용합니다. LD'=(Q2·Q0)', D=0000으로 두면 카운트 5(0101)에서 Q2·Q0=1 → LD'=0이 되어 다음 CP↑에서 0000을 동기 로드하고 0–5의 6개 상태를 순환합니다.",
            )}
          </p>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2.5">
            <span className="rounded-lg bg-current/10 px-2 py-1 font-mono text-[11px] font-extrabold text-current-dark">RCO</span>
            <h3 className="font-display text-lg font-bold text-ink">
              {l('EP、ET 与进位输出 RCO', 'EP, ET and the ripple carry output RCO', 'EP・ET と桁上げ出力 RCO', 'EP, ET와 캐리 출력 RCO')}
            </h3>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-ink/70">
            {l(
              "只有在 CR'=LD'=1 且 EP=ET=1 时计数器才计数：每个 CP 上升沿加 1，到 9（1001）后回到 0，共 10 个状态。RCO = ET·Q3·Q0，仅当计数值为 9 且 ET=1 时输出高电平 —— 它就是“进位”。把低位片的 RCO 接到高位片的 ET（或 EP、ET 并接），多片 74LS160 就能级联成两位、四位十进制计数器。",
              "The counter advances only when CR'=LD'=1 and EP=ET=1: each rising CP adds 1, wrapping 9 (1001) → 0 for ten states. RCO = ET·Q3·Q0 is high only at count 9 with ET=1 — that is the carry. Feed the lower stage's RCO into the upper stage's ET (or tie EP and ET together) to cascade 74LS160s into 2- or 4-digit decimal counters.",
              "CR'=LD'=1 かつ EP=ET=1 のときだけカウントし、CP の立ち上がりごとに +1、9（1001）の次で 0 に戻る 10 状態です。RCO = ET·Q3·Q0 はカウント 9 かつ ET=1 のときだけ High になる桁上げ出力です。下位の RCO を上位の ET に接続すれば、複数個で 2 桁・4 桁の 10 進カウンタを構成できます。",
              "CR'=LD'=1이고 EP=ET=1일 때만 카운트하며, CP 상승 에지마다 +1, 9(1001) 다음에 0으로 돌아가는 10개 상태입니다. RCO = ET·Q3·Q0는 카운트 9이고 ET=1일 때만 하이인 캐리 출력입니다. 하위 소자의 RCO를 상위 소자의 ET에 연결하면 여러 개를 2자리·4자리 십진 카운터로 연결할 수 있습니다.",
            )}
          </p>
        </div>

        <div className="card p-5">
          <div className="flex items-center gap-2.5">
            <span className="rounded-lg bg-logic/10 px-2 py-1 font-mono text-[11px] font-extrabold text-logic-dark">TIP</span>
            <h3 className="font-display text-lg font-bold text-ink">
              {l('74LS160 使用小贴士', '74LS160 quick tips', '74LS160 のヒント', '74LS160 활용 팁')}
            </h3>
          </div>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-ink/70">
            <li className="flex gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
              <span>
                {l(
                  '上升沿触发：这里用「上升沿」按钮模拟一个干净的 CP↑；实际芯片要求时钟边沿足够陡峭。',
                  'Rising-edge triggered: the “rising edge” button simulates one clean CP↑; real chips require a reasonably sharp clock edge.',
                  '立ち上がりトリガ：この「立ち上がり」ボタンで理想的な CP↑ を 1 つ与えます。実物ではエッジが十分急峻である必要があります。',
                  '상승 에지 트리거: “상승 에지” 버튼은 깨끗한 CP↑ 하나를 모사합니다. 실제 칩은 클록 에지가 충분히 가팔라야 합니다.',
                )}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
              <span>
                {l(
                  'EP 与 ET 是“与”的关系，缺一不可；只把 ET 拉低，计数停止且 RCO 立即变 0。',
                  'Both EP and ET must be 1 to count; pulling just ET low stops counting and forces RCO to 0 immediately.',
                  'EP と ET は AND 条件で、両方 1 が必要です。ET だけを 0 にするとカウント停止かつ RCO も直ちに 0 になります。',
                  'EP와 ET는 AND 조건이라 둘 다 1이어야 합니다. ET만 0으로 내리면 카운트가 멈추고 RCO도 즉시 0이 됩니다.',
                )}
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-logic" />
              <span>
                {l(
                  '74LS160 是十进制（BCD）计数器；引脚兼容的 74LS161 是四位二进制（模 16）计数器，注意别混用。',
                  'The 74LS160 is a decade (BCD) counter; the pin-compatible 74LS161 is a 4-bit binary (mod-16) counter — do not confuse them.',
                  '74LS160 は 10 進（BCD）カウンタ、ピン互換の 74LS161 は 4 ビットバイナリ（mod 16）カウンタです。混同に注意。',
                  '74LS160은 십진(BCD) 카운터이고, 핀 호환인 74LS161은 4비트 이진(mod 16) 카운터입니다. 혼동하지 마세요.',
                )}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default CounterLab;
