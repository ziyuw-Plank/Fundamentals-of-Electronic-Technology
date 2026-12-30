import { useCallback, useEffect, useId, useState, type ReactNode } from 'react';
import { Led, StatusPill, Toggle } from '../components/lab/ui';
import { cn } from '../lib/utils';
import { useL } from '../i18n/LanguageContext';
import type { LabProps } from './types';

type LFn = ReturnType<typeof useL>;
export type FFType = 'jk' | 'd' | 't';
type Action = 'hold' | 'reset' | 'set' | 'toggle';

interface FFInputs {
  j: boolean;
  k: boolean;
  d: boolean;
  t: boolean;
}

export interface EdgeRec extends FFInputs {
  qBefore: boolean;
  qAfter: boolean;
}

export interface FFState extends FFInputs {
  q: boolean;
  edges: EdgeRec[];
  auto: boolean;
  edgeCount: number;
}

const MAX_EDGES = 16;
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

export function nextQ(type: FFType, s: FFInputs, q: boolean): boolean {
  if (type === 'jk') {
    if (!s.j && !s.k) return q;
    if (!s.j && s.k) return false;
    if (s.j && !s.k) return true;
    return !q;
  }
  if (type === 'd') return s.d;
  return s.t ? !q : q;
}

function actionOf(type: FFType, s: FFInputs, q: boolean): Action {
  if (type === 'jk') {
    if (!s.j && !s.k) return 'hold';
    if (!s.j && s.k) return 'reset';
    if (s.j && !s.k) return 'set';
    return 'toggle';
  }
  if (type === 'd') return s.d ? 'set' : 'reset';
  if (!s.t) return 'hold';
  void q;
  return 'toggle';
}

export function clockFF(type: FFType, p: FFState): FFState {
  const qAfter = nextQ(type, p, p.q);
  const rec: EdgeRec = { j: p.j, k: p.k, d: p.d, t: p.t, qBefore: p.q, qAfter };
  return {
    ...p,
    q: qAfter,
    edgeCount: p.edgeCount + 1,
    edges: [...p.edges, rec].slice(-MAX_EDGES),
  };
}

function Over({ children }: { children: ReactNode }) {
  return <span className="overline decoration-2">{children}</span>;
}

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function SignalButton({
  sym,
  sub,
  desc,
  on,
  onClick,
  wide = false,
}: {
  sym: string;
  sub: string;
  desc: string;
  on: boolean;
  onClick: () => void;
  wide?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        'rounded-2xl border p-4 text-left transition-all active:scale-[0.98]',
        on
          ? 'border-signal bg-signal text-white shadow-[0_12px_26px_-14px_rgba(238,91,43,0.9)]'
          : 'border-ink/12 bg-white text-ink hover:border-ink/30',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span className={cn('font-mono text-2xl font-extrabold leading-none', on ? 'text-white' : 'text-ink')}>{sym}</span>
          <span className={cn('text-xs font-semibold', on ? 'text-white/80' : 'text-ink/50')}>{sub}</span>
        </div>
        <span
          className={cn(
            'rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold',
            on ? 'bg-white/20 text-white' : 'bg-ink/[0.06] text-ink/45',
          )}
        >
          {on ? '1' : '0'}
        </span>
      </div>
      <div className={cn('mt-2 text-[11px] leading-snug', on ? 'text-white/80' : 'text-ink/50', wide && 'sm:text-xs')}>{desc}</div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* State transition mini-diagram                                       */
/* ------------------------------------------------------------------ */

export function TransitionDiagram({
  type,
  q,
  j,
  k,
  d,
  t,
  l,
}: {
  type: FFType;
  q: boolean;
  j: boolean;
  k: boolean;
  d: boolean;
  t: boolean;
  l: LFn;
}) {
  const uid = useId().replace(/:/g, '');
  const dimId = `ff-dim-${uid}`;
  const hiId = `ff-hi-${uid}`;

  let topActive = false;
  let bottomActive = false;
  let self0 = false;
  let self1 = false;
  let topLines: { text: string; active: boolean }[] = [];
  let bottomLines: { text: string; active: boolean }[] = [];
  let loop0Label = '';
  let loop1Label = '';

  if (type === 'jk') {
    topActive = !q && j;
    bottomActive = q && k;
    self0 = !q && !j && !k;
    self1 = q && !j && !k;
    topLines = [
      { text: 'J=1, K=0', active: !q && j && !k },
      { text: 'J=1, K=1', active: !q && j && k },
    ];
    bottomLines = [
      { text: 'J=0, K=1', active: q && !j && k },
      { text: 'J=1, K=1', active: q && j && k },
    ];
    loop0Label = 'J=0, K=0';
    loop1Label = 'J=0, K=0';
  } else if (type === 'd') {
    topActive = !q && d;
    bottomActive = q && !d;
    self0 = !q && !d;
    self1 = q && d;
    topLines = [{ text: 'D=1', active: topActive }];
    bottomLines = [{ text: 'D=0', active: bottomActive }];
    loop0Label = 'D=0';
    loop1Label = 'D=1';
  } else {
    topActive = !q && t;
    bottomActive = q && t;
    self0 = !q && !t;
    self1 = q && !t;
    topLines = [{ text: 'T=1', active: topActive }];
    bottomLines = [{ text: 'T=1', active: bottomActive }];
    loop0Label = 'T=0';
    loop1Label = 'T=0';
  }

  const HI = '#ee5b2b';
  const DIM = '#9bb1c2';
  const labelColor = (active: boolean) => (active ? '#c84016' : '#8fa4b5');

  return (
    <svg viewBox="0 0 420 230" className="h-auto w-full" role="img" aria-label="State transition diagram">
      <defs>
        <marker id={dimId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 Z" fill={DIM} />
        </marker>
        <marker id={hiId} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 Z" fill={HI} />
        </marker>
      </defs>

      {/* self loops */}
      <path
        d="M 119 111 C 86 68, 164 64, 141 110"
        fill="none"
        stroke={self0 ? HI : DIM}
        strokeWidth={self0 ? 2.6 : 1.8}
        strokeDasharray={self0 ? undefined : '4 5'}
        markerEnd={`url(#${self0 ? hiId : dimId})`}
      />
      <path
        d="M 279 111 C 246 68, 324 64, 301 110"
        fill="none"
        stroke={self1 ? HI : DIM}
        strokeWidth={self1 ? 2.6 : 1.8}
        strokeDasharray={self1 ? undefined : '4 5'}
        markerEnd={`url(#${self1 ? hiId : dimId})`}
      />
      <text x={130} y={62} textAnchor="middle" fontFamily={MONO} fontSize={11} fontWeight={700} fill={labelColor(self0)}>
        {loop0Label}
      </text>
      <text x={290} y={62} textAnchor="middle" fontFamily={MONO} fontSize={11} fontWeight={700} fill={labelColor(self1)}>
        {loop1Label}
      </text>

      {/* 0 -> 1 */}
      <path
        d="M 152 116 Q 210 52 268 116"
        fill="none"
        stroke={topActive ? HI : DIM}
        strokeWidth={topActive ? 2.8 : 1.8}
        strokeDasharray={topActive ? undefined : '4 5'}
        markerEnd={`url(#${topActive ? hiId : dimId})`}
      />
      {topLines.map((line, i) => (
        <text
          key={line.text}
          x={210}
          y={topLines.length === 1 ? 52 : 45 + i * 13}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={11}
          fontWeight={line.active ? 800 : 600}
          fill={labelColor(line.active)}
        >
          {line.text}
        </text>
      ))}

      {/* 1 -> 0 */}
      <path
        d="M 268 148 Q 210 212 152 148"
        fill="none"
        stroke={bottomActive ? HI : DIM}
        strokeWidth={bottomActive ? 2.8 : 1.8}
        strokeDasharray={bottomActive ? undefined : '4 5'}
        markerEnd={`url(#${bottomActive ? hiId : dimId})`}
      />
      {bottomLines.map((line, i) => (
        <text
          key={line.text}
          x={210}
          y={bottomLines.length === 1 ? 209 : 201 + i * 13}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={11}
          fontWeight={line.active ? 800 : 600}
          fill={labelColor(line.active)}
        >
          {line.text}
        </text>
      ))}

      {/* nodes */}
      <circle cx={130} cy={132} r={26} fill={q ? HI : '#fffdf8'} stroke={q ? HI : 'rgba(12,26,38,0.18)'} strokeWidth={2} />
      <circle cx={290} cy={132} r={26} fill={!q ? HI : '#fffdf8'} stroke={!q ? HI : 'rgba(12,26,38,0.18)'} strokeWidth={2} />
      {q ? <circle cx={130} cy={132} r={33} fill="none" stroke={HI} strokeWidth={1} opacity={0.3} /> : null}
      {!q ? <circle cx={290} cy={132} r={33} fill="none" stroke={HI} strokeWidth={1} opacity={0.3} /> : null}
      <text x={130} y={140} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={q ? '#ffffff' : 'rgba(12,26,38,0.55)'}>
        0
      </text>
      <text x={290} y={140} textAnchor="middle" fontFamily={MONO} fontSize={22} fontWeight={800} fill={!q ? '#ffffff' : 'rgba(12,26,38,0.55)'}>
        1
      </text>

      {/* legend */}
      <circle cx={24} cy={216} r={4} fill={HI} />
      <text x={34} y={220} fontSize={10} fill="rgba(12,26,38,0.55)">
        {l('橙色 = 当前状态 / 使能的转移', 'Orange = current state / enabled transition', 'オレンジ = 現在の状態・有効な遷移', '주황 = 현재 상태 · 활성 전이')}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Timing diagram (last 16 rising edges)                               */
/* ------------------------------------------------------------------ */

function levelPath(vals: boolean[], G: number, slotW: number, yHigh: number, yLow: number) {
  if (!vals.length) return '';
  const y = (v: boolean) => (v ? yHigh : yLow);
  let d = `M ${G} ${y(vals[0])}`;
  for (let i = 1; i < vals.length; i++) {
    const x = G + i * slotW;
    d += ` H ${x.toFixed(2)} V ${y(vals[i])}`;
  }
  d += ` H ${(G + vals.length * slotW).toFixed(2)}`;
  return d;
}

export function FFTiming({ type, edges, l }: { type: FFType; edges: EdgeRec[]; l: LFn }) {
  const W = 860;
  const G = 58;
  const R = 16;
  const TOP = 26;
  const ROW_H = 28;
  const ROW_GAP = 16;
  const eo = 8;

  const rows: { key: string; label: string; color: string }[] = [{ key: 'clk', label: 'CLK', color: '#0b7d79' }];
  if (type === 'jk') {
    rows.push({ key: 'j', label: 'J', color: '#3d5bd9' });
    rows.push({ key: 'k', label: 'K', color: '#3d5bd9' });
  } else if (type === 'd') {
    rows.push({ key: 'd', label: 'D', color: '#3d5bd9' });
  } else {
    rows.push({ key: 't', label: 'T', color: '#3d5bd9' });
  }
  rows.push({ key: 'q', label: 'Q', color: '#ee5b2b' });

  const H = TOP + rows.length * (ROW_H + ROW_GAP) - ROW_GAP + 14;
  const slotW = (W - G - R) / MAX_EDGES;
  const yTop = (i: number) => TOP + i * (ROW_H + ROW_GAP);
  const yHigh = (i: number) => yTop(i) + 4;
  const yLow = (i: number) => yTop(i) + ROW_H - 4;
  const n = edges.length;
  const qRowIdx = rows.length - 1;

  const inputRows = rows.map((r, i) => ({ ...r, idx: i })).filter((r) => r.key !== 'clk' && r.key !== 'q');
  const qY = (v: boolean) => (v ? yHigh(qRowIdx) : yLow(qRowIdx));

  let qPath = '';
  if (n > 0) {
    qPath = `M ${G} ${qY(edges[0].qBefore)}`;
    edges.forEach((e, i) => {
      const xe = G + i * slotW + eo;
      qPath += ` H ${xe.toFixed(2)} V ${qY(e.qAfter)}`;
    });
    qPath += ` H ${(G + n * slotW).toFixed(2)}`;
  }

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[640px]" role="img" aria-label="Flip-flop timing diagram">
        {/* slot grid */}
        {Array.from({ length: MAX_EDGES + 1 }, (_, i) => {
          const x = G + i * slotW;
          return <line key={i} x1={x} x2={x} y1={TOP - 10} y2={H - 10} stroke="rgba(12,26,38,0.06)" />;
        })}
        {n > 0 ? (
          <rect
            x={G + (n - 1) * slotW}
            y={TOP - 12}
            width={slotW}
            height={H - TOP + 2}
            fill="rgba(238,91,43,0.045)"
          />
        ) : null}

        {/* row labels + baselines */}
        {rows.map((r, i) => (
          <g key={r.key}>
            <text x={G - 12} y={yTop(i) + ROW_H / 2 + 4} textAnchor="end" fontFamily={MONO} fontSize={11} fontWeight={800} fill={r.color}>
              {r.label}
            </text>
            <line
              x1={G}
              x2={W - R}
              y1={yLow(i)}
              y2={yLow(i)}
              stroke={r.key === 'clk' ? 'rgba(11,125,121,0.25)' : 'rgba(12,26,38,0.10)'}
              strokeDasharray={r.key === 'clk' ? undefined : '2 4'}
            />
          </g>
        ))}

        {/* rising-edge guide lines */}
        {edges.map((_, i) => {
          const xe = G + i * slotW + eo;
          return (
            <g key={i}>
              <line x1={xe} x2={xe} y1={yTop(0) - 4} y2={yLow(qRowIdx) + 6} stroke="#ee5b2b" strokeWidth={1} strokeDasharray="3 4" opacity={0.32} />
              <text x={xe} y={13} textAnchor="middle" fontFamily={MONO} fontSize={8.5} fill="rgba(12,26,38,0.38)">
                {i + 1}
              </text>
            </g>
          );
        })}

        {/* clock pulses */}
        {edges.map((_, i) => {
          const x0 = G + i * slotW;
          const xe = x0 + eo;
          const xf = x0 + slotW * 0.6;
          const yH = yHigh(0);
          const yL = yLow(0);
          return (
            <path
              key={i}
              d={`M ${x0.toFixed(2)} ${yL} H ${xe.toFixed(2)} V ${yH} H ${xf.toFixed(2)} V ${yL} H ${(x0 + slotW).toFixed(2)}`}
              fill="none"
              stroke="#0b7d79"
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
          );
        })}

        {/* input levels sampled at each edge */}
        {inputRows.map((r) => {
          const vals = edges.map((e) => Boolean(e[r.key as 'j' | 'k' | 'd' | 't']));
          return (
            <path
              key={r.key}
              d={levelPath(vals, G, slotW, yHigh(r.idx), yLow(r.idx))}
              fill="none"
              stroke={r.color}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
          );
        })}

        {/* Q waveform */}
        {n > 0 ? (
          <>
            <path d={qPath} fill="none" stroke="#ee5b2b" strokeWidth={2.6} strokeLinejoin="round" />
            {edges.map((e, i) => {
              const xe = G + i * slotW + eo;
              return (
                <g key={i}>
                  <circle cx={xe} cy={qY(e.qAfter)} r={3.2} fill="#fffdf8" stroke="#ee5b2b" strokeWidth={1.8} />
                  <text x={G + i * slotW + slotW / 2 + 3} y={yLow(qRowIdx) - 4} textAnchor="middle" fontFamily={MONO} fontSize={9.5} fontWeight={700} fill="rgba(12,26,38,0.45)">
                    {e.qAfter ? '1' : '0'}
                  </text>
                </g>
              );
            })}
          </>
        ) : null}

        {n === 0 ? (
          <text x={G + (W - G - R) / 2} y={H / 2 + 8} textAnchor="middle" fontSize={12} fontWeight={600} fill="rgba(12,26,38,0.42)">
            {l(
              '点击「来一个上升沿 ↑」记录第一段波形',
              'Press “Send a rising edge ↑” to record the first edge',
              '「立ち上がりエッジ ↑」を押して最初の波形を記録',
              '“상승 에지 ↑”를 눌러 첫 파형을 기록하세요',
            )}
          </text>
        ) : null}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Setup / hold concept sketch                                         */
/* ------------------------------------------------------------------ */

function SetupHoldFigure({ l }: { l: LFn }) {
  return (
    <svg viewBox="0 0 520 112" className="h-auto w-full" role="img" aria-label="Setup and hold time illustration">
      <rect x={244} y={8} width={60} height={68} rx={6} fill="rgba(238,91,43,0.10)" stroke="rgba(238,91,43,0.30)" strokeDasharray="3 4" />
      <text x={274} y={21} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#c84016">
        {l('数据稳定', 'stable', '安定', '안정')}
      </text>
      <path d="M 30 68 H 270 V 30 H 358 V 68 H 492" fill="none" stroke="#0b7d79" strokeWidth={2.4} strokeLinejoin="round" />
      <text x={18} y={54} fontFamily={MONO} fontSize={10.5} fontWeight={800} fill="#0b7d79">
        CLK
      </text>
      <line x1={270} x2={270} y1={8} y2={96} stroke="#ee5b2b" strokeWidth={1.1} strokeDasharray="3 4" />
      <line x1={244} x2={244} y1={78} y2={90} stroke="#c84016" strokeWidth={1.4} />
      <line x1={270} x2={270} y1={78} y2={90} stroke="#c84016" strokeWidth={1.4} />
      <line x1={304} x2={304} y1={78} y2={90} stroke="#c84016" strokeWidth={1.4} />
      <line x1={244} x2={270} y1={84} y2={84} stroke="#c84016" strokeWidth={1.4} />
      <line x1={270} x2={304} y1={84} y2={84} stroke="#c84016" strokeWidth={1.4} />
      <text x={257} y={106} textAnchor="middle" fontFamily={MONO} fontSize={10.5} fontWeight={800} fill="#c84016">
        t_su
      </text>
      <text x={287} y={106} textAnchor="middle" fontFamily={MONO} fontSize={10.5} fontWeight={800} fill="#c84016">
        t_h
      </text>
      <text x={316} y={60} fontSize={10.5} fill="rgba(12,26,38,0.55)">
        {l('上升沿采样时刻', 'sampling instant (rising edge)', '立ち上がりエッジのサンプル瞬間', '상승 에지 샘플링 시점')}
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Main view                                                           */
/* ------------------------------------------------------------------ */

function FlipFlopView({ type, l }: { type: FFType; l: LFn }) {
  const [st, setSt] = useState<FFState>({
    j: false,
    k: false,
    d: false,
    t: false,
    q: false,
    edges: [],
    auto: false,
    edgeCount: 0,
  });

  const fire = useCallback(() => {
    setSt((p) => clockFF(type, p));
  }, [type]);

  useEffect(() => {
    if (!st.auto) return;
    const id = window.setInterval(fire, 750);
    return () => window.clearInterval(id);
  }, [st.auto, fire]);

  const q = st.q;
  const qn = !q;
  const act = actionOf(type, st, q);
  const resolvedNext = nextQ(type, st, q);

  const actionLabels: Record<Action, string> = {
    hold: l('保持 Hold', 'Hold', '保持', '유지'),
    reset: type === 'd' ? l('写入 0', 'Load 0', '0 を書き込み', '0 기록') : l('复位 → 0', 'Reset → 0', 'リセット → 0', '리셋 → 0'),
    set: type === 'd' ? l('写入 1', 'Load 1', '1 を書き込み', '1 기록') : l('置位 → 1', 'Set → 1', 'セット → 1', '세트 → 1'),
    toggle: l('翻转 Toggle', 'Toggle', 'トグル', '토글'),
  };

  const titles: Record<FFType, { name: string; en: string; sub: string }> = {
    jk: {
      name: l('JK 触发器', 'JK Flip-Flop', 'JK フリップフロップ', 'JK 플립플롭'),
      en: 'JK Flip-Flop',
      sub: l(
        '两个输入 J、K 分别控制置位与复位；同时为 1 时输出翻转 —— 功能最全的边沿触发器。',
        'Inputs J and K control set and reset; when both are 1 the output toggles — the most versatile edge-triggered flip-flop.',
        'J と K でセット・リセットを制御し、両方 1 なら出力が反転する万能なエッジトリガ型フリップフロップ。',
        'J와 K로 세트·리셋을 제어하고 둘 다 1이면 출력이 반전되는, 가장 범용적인 에지 트리거 플립플롭.',
      ),
    },
    d: {
      name: l('D 触发器', 'D Flip-Flop', 'D フリップフロップ', 'D 플립플롭'),
      en: 'D Flip-Flop',
      sub: l(
        '在时钟上升沿把输入 D 的值搬到输出 Q，是最常用的 1 位同步寄存器单元。',
        'On each rising edge, the value at D is transferred to Q — the workhorse 1-bit synchronous register cell.',
        'クロックの立ち上がりで D の値を Q に取り込む、最も一般的な 1 ビット同期レジスタ素子。',
        '클록 상승 에지에서 D 값을 Q로 옮기는, 가장 흔히 쓰이는 1비트 동기 레지스터 소자.',
      ),
    },
    t: {
      name: l('T 触发器', 'T Flip-Flop', 'T フリップフロップ', 'T 플립플롭'),
      en: 'T Flip-Flop',
      sub: l(
        'T=1 时每来一个上升沿输出就翻转一次，T=0 时保持，常用于二分频与二进制计数。',
        'When T=1 the output toggles on every rising edge; when T=0 it holds. Ideal for divide-by-2 and binary counting.',
        'T=1 なら立ち上がりごとに出力が反転し、T=0 なら保持。2 分周やバイナリカウントに最適。',
        'T=1이면 상승 에지마다 출력이 반전되고 T=0이면 유지됩니다. 2분주와 이진 카운트에 적합합니다.',
      ),
    },
  };

  const title = titles[type];

  const equation =
    type === 'jk' ? (
      <>
        Q⁺ = J·<Over>Q</Over> + <Over>K</Over>·Q
      </>
    ) : type === 'd' ? (
      <>Q⁺ = D</>
    ) : (
      <>Q⁺ = T ⊕ Q</>
    );

  const equationNote =
    type === 'jk'
      ? l(
          'J=K=1 时 Q⁺ = Q̄，每个上升沿都翻转；令 J=K=T 即得 T 触发器。',
          'With J=K=1, Q⁺ = Q̄ so Q toggles every rising edge; tying J=K=T turns it into a T flip-flop.',
          'J=K=1 のとき Q⁺ = Q̄ となり、立ち上がりごとに反転。J=K=T とすれば T フリップフロップになります。',
          'J=K=1이면 Q⁺ = Q̄가 되어 상승 에지마다 반전하며, J=K=T로 묶으면 T 플립플롭이 됩니다.',
        )
      : type === 'd'
        ? l(
            '无论 Q 原来是什么，上升沿之后 Q 都等于采样到的 D（透明锁存器做不到这一点）。',
            'Whatever Q was before, after the rising edge Q equals the sampled D — something a transparent latch cannot guarantee.',
            '以前の Q が何であっても、立ち上がり後はサンプルした D に一致します（透明ラッチでは実現できません）。',
            '이전 Q가 무엇이든 상승 에지 이후 Q는 샘플링된 D와 같아집니다(투명 래치는 이렇게 할 수 없습니다).',
          )
        : l(
            'T 触发器可由 D 触发器加异或门构成：D = T ⊕ Q；把 Q̄ 接回 D 即得每沿翻转的二分频电路。',
            'A T flip-flop is a D flip-flop plus an XOR: D = T ⊕ Q. Tying Q̄ back to D gives a toggle stage that divides the clock by two.',
            'T フリップフロップは D フリップフロップと XOR で構成できます（D = T ⊕ Q）。Q̄ を D に戻せば 2 分周回路になります。',
            'T 플립플롭은 D 플립플롭에 XOR을 붙인 것(D = T ⊕ Q)입니다. Q̄를 D로 되돌리면 2분주 회로가 됩니다.',
          );

  // characteristic table rows
  const tableRows: { key: string; bits: string[]; qSym: ReactNode; action: Action; resolved: boolean; active: boolean }[] = [];
  if (type === 'jk') {
    ([[false, false], [false, true], [true, false], [true, true]] as [boolean, boolean][]).forEach(([j, k]) => {
      const a = actionOf('jk', { j, k, d: false, t: false }, q);
      tableRows.push({
        key: `${j}-${k}`,
        bits: [j ? '1' : '0', k ? '1' : '0'],
        qSym: a === 'hold' ? 'Q' : a === 'reset' ? '0' : a === 'set' ? '1' : <Over>Q</Over>,
        action: a,
        resolved: nextQ('jk', { j, k, d: false, t: false }, q),
        active: st.j === j && st.k === k,
      });
    });
  } else if (type === 'd') {
    [false, true].forEach((d) => {
      const a = actionOf('d', { j: false, k: false, d, t: false }, q);
      tableRows.push({
        key: String(d),
        bits: [d ? '1' : '0'],
        qSym: d ? '1' : '0',
        action: a,
        resolved: d,
        active: st.d === d,
      });
    });
  } else {
    [false, true].forEach((t) => {
      const a = actionOf('t', { j: false, k: false, d: false, t }, q);
      tableRows.push({
        key: String(t),
        bits: [t ? '1' : '0'],
        qSym: t ? <Over>Q</Over> : 'Q',
        action: a,
        resolved: t ? !q : q,
        active: st.t === t,
      });
    });
  }
  const inputCols = type === 'jk' ? ['J', 'K'] : type === 'd' ? ['D'] : ['T'];

  const thCls = 'px-2.5 py-2 text-left text-[10px] font-bold uppercase tracking-wider text-ink/45 whitespace-nowrap';
  const tdCls = 'px-2.5 py-2 font-mono text-[13px] font-semibold text-ink/80 whitespace-nowrap';

  return (
    <section className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="eyebrow">{l('时序逻辑 · 交互实验 03', 'Sequential Logic · Interactive Lab 03', '順序回路 · 実験 03', '순차 논리 · 실험 03')}</div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title.name}</h2>
          <p className="mt-1 max-w-2xl text-sm text-ink/60">{title.sub}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill tone="info">↑ {l('上升沿触发', 'Rising-edge triggered', '立ち上がりエッジ', '상승 에지 트리거')}</StatusPill>
          <StatusPill tone="neutral">
            {l('已采样', 'Edges', 'サンプル', '샘플')} <span className="font-mono">{st.edgeCount}</span>
          </StatusPill>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left: controls */}
        <div className="space-y-5">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="eyebrow">{l('输入与时钟', 'Inputs & clock', '入力とクロック', '입력과 클록')}</div>
              <span className="font-mono text-[10px] text-ink/40">
                {type === 'jk' ? 'J · K → Q' : type === 'd' ? 'D → Q' : 'T → Q'}
              </span>
            </div>

            <div className={cn('grid gap-3', type === 'jk' ? 'grid-cols-2' : 'grid-cols-1')}>
              {type === 'jk' ? (
                <>
                  <SignalButton
                    sym="J"
                    sub={l('置位 / 翻转', 'Set / toggle', 'セット／トグル', '세트/토글')}
                    desc={l('J=1, K=0 置 1；J=K=1 翻转', 'J=1, K=0 sets; J=K=1 toggles', 'J=1,K=0 で 1 に、J=K=1 で反転', 'J=1, K=0이면 1, J=K=1이면 반전')}
                    on={st.j}
                    onClick={() => setSt((p) => ({ ...p, j: !p.j }))}
                  />
                  <SignalButton
                    sym="K"
                    sub={l('复位 / 翻转', 'Reset / toggle', 'リセット／トグル', '리셋/토글')}
                    desc={l('J=0, K=1 清 0；J=K=1 翻转', 'J=0, K=1 resets; J=K=1 toggles', 'J=0,K=1 で 0 に、J=K=1 で反転', 'J=0, K=1이면 0, J=K=1이면 반전')}
                    on={st.k}
                    onClick={() => setSt((p) => ({ ...p, k: !p.k }))}
                  />
                </>
              ) : type === 'd' ? (
                <SignalButton
                  sym="D"
                  sub={l('数据输入 Data', 'Data input', 'データ入力', '데이터 입력')}
                  desc={l(
                    '上升沿到来了就把 D 的值写入 Q；边沿之间 D 怎么变都不影响 Q。',
                    'On a rising edge, D is written into Q; changes between edges are ignored.',
                    '立ち上がりで D の値を Q に書き込みます。エッジ間の D の変化は無視されます。',
                    '상승 에지에서 D 값을 Q에 기록하고, 에지 사이의 D 변화는 무시합니다.',
                  )}
                  on={st.d}
                  onClick={() => setSt((p) => ({ ...p, d: !p.d }))}
                  wide
                />
              ) : (
                <SignalButton
                  sym="T"
                  sub={l('翻转控制 Toggle', 'Toggle control', 'トグル制御', '토글 제어')}
                  desc={l(
                    'T=1：每来一个上升沿 Q 翻转一次；T=0：保持 Q 不变。',
                    'T=1: Q toggles on every rising edge; T=0: Q holds its state.',
                    'T=1：立ち上がりごとに Q が反転。T=0：Q を保持。',
                    'T=1: 상승 에지마다 Q 반전, T=0: Q 유지.',
                  )}
                  on={st.t}
                  onClick={() => setSt((p) => ({ ...p, t: !p.t }))}
                  wide
                />
              )}
            </div>

            <button
              type="button"
              onClick={fire}
              className="group relative mt-4 flex w-full items-center justify-between gap-3 overflow-hidden rounded-2xl border border-ink bg-ink px-5 py-4 text-left text-paper-50 shadow-lift transition-all hover:bg-ink-800 active:scale-[0.99]"
            >
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/50">CLOCK · CP</div>
                <div className="mt-0.5 font-display text-lg font-bold leading-tight">
                  {l('来一个上升沿', 'Send a rising edge', '立ち上がりエッジを 1 つ', '상승 에지 하나')}{' '}
                  <span className="inline-block text-signal-light transition-transform group-hover:-translate-y-0.5">↑</span>
                </div>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-xl font-bold ring-1 ring-white/15">
                ↑
              </div>
            </button>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              <Toggle
                label={
                  <span className="inline-flex items-center gap-1.5">
                    <span className={cn('h-1.5 w-1.5 rounded-full', st.auto ? 'animate-pulse bg-current' : 'bg-ink/25')} />
                    {l('自动时钟', 'Auto clock', '自動クロック', '자동 클록')}
                  </span>
                }
                checked={st.auto}
                onChange={(v) => setSt((p) => ({ ...p, auto: v }))}
                onLabel="RUN"
                offLabel="STOP"
                tone="teal"
              />
              <button
                type="button"
                onClick={() => setSt((p) => ({ ...p, q: false }))}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white/70 px-3 py-2 text-left transition-colors hover:border-ink/25"
              >
                <span className="text-xs font-medium text-ink/75">
                  RESET <span className="text-ink/40">· {l('令 Q=0', 'set Q=0', 'Q=0 にする', 'Q=0으로')}</span>
                </span>
                <span className="rounded-md border border-ink/15 bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-ink/70">Q ← 0</span>
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-ink/10 bg-white/75 px-3 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">Q</span>
                  <Led on={q} color="#ee5b2b" size={13} />
                </div>
                <div className={cn('mt-1 font-mono text-4xl font-extrabold leading-none', q ? 'text-signal-dark' : 'text-ink/35')}>{q ? '1' : '0'}</div>
              </div>
              <div className="rounded-xl border border-ink/10 bg-white/75 px-3 py-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">Q&apos;</span>
                  <Led on={qn} color="#0b7d79" size={13} />
                </div>
                <div className={cn('mt-1 font-mono text-4xl font-extrabold leading-none', qn ? 'text-current-dark' : 'text-ink/35')}>{qn ? '1' : '0'}</div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ink/10 bg-ink/[0.03] px-3 py-2.5">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                  {l('下一个上升沿', 'Next rising edge', '次の立ち上がり', '다음 상승 에지')}
                </div>
                <div className="mt-0.5 font-mono text-sm font-bold text-ink">
                  Q: {q ? '1' : '0'} <span className="text-ink/35">→</span>{' '}
                  <span className={resolvedNext !== q ? 'text-signal-dark' : 'text-ink/70'}>{resolvedNext ? '1' : '0'}</span>
                  <span className="ml-2 font-sans text-xs font-semibold text-ink/55">· {actionLabels[act]}</span>
                </div>
              </div>
              <StatusPill tone={act === 'hold' ? 'neutral' : act === 'toggle' ? 'warn' : act === 'set' ? 'good' : 'info'}>
                {actionLabels[act]}
              </StatusPill>
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal/10 font-mono text-lg font-extrabold text-signal-dark">
                ↑
              </div>
              <div>
                <div className="font-display text-base font-bold text-ink">
                  {l('上升沿触发：只在 ↑ 的瞬间看一眼', 'Rising-edge triggered: it looks only at the ↑ instant', '立ち上がりトリガ：↑ の瞬間だけを見る', '상승 에지 트리거: ↑ 순간에만 봅니다')}
                </div>
                <div className="text-xs text-ink/55">
                  {l(
                    '其余时间输入怎么变，Q 都“装看不见”。',
                    'At all other times, changes on the inputs are ignored.',
                    'それ以外の時間に入力が変わっても Q は反応しません。',
                    '그 밖의 시간에는 입력이 변해도 Q는 반응하지 않습니다.',
                  )}
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink/60">
              {l(
                '把输入切到想要的电平，再点一次“来一个上升沿 ↑”，观察 Q 只在点击的瞬间按特性方程更新；提前或延后改变输入都不会立刻影响已经采样的结果。',
                'Set the inputs, then press “Send a rising edge ↑” and watch Q update only at that instant according to the characteristic equation. Changing inputs before or after the edge does not affect the sampled result.',
                '入力を設定してから「立ち上がりエッジ ↑」を押すと、その瞬間だけ Q が特性式に従って更新されます。エッジの前後にいくら入力を変えても、サンプル済みの結果は変わりません。',
                '입력을 설정한 뒤 “상승 에지 ↑”를 누르면 그 순간에만 Q가 특성 방정식에 따라 갱신됩니다. 에지 전후에 입력을 바꿔도 이미 샘플링된 결과는 달라지지 않습니다.',
              )}
            </p>
          </div>
        </div>

        {/* Right: equation + table + transition diagram */}
        <div className="space-y-5">
          <div className="card p-5">
            <div className="eyebrow">{l('特性方程', 'Characteristic equation', '特性方程式', '특성 방정식')}</div>
            <div className="mt-3 rounded-2xl bg-ink px-4 py-4 font-mono text-xl font-bold leading-relaxed tracking-tight text-paper-50 sm:text-2xl">
              <span className="mr-2 text-signal-light">{equation}</span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-ink/55">
              <span className="font-semibold text-ink/70">Q⁺</span>{' '}
              {l('是上升沿之后的状态，', 'is the state after the rising edge, ', 'は立ち上がり後の状態、', '는 상승 에지 이후의 상태, ')}
              <span className="font-semibold text-ink/70">Q</span>{' '}
              {l('是边沿之前的现态。', 'Q is the present state before the edge.', 'Q はエッジ前の現状態です。', 'Q는 에지 이전의 현재 상태입니다.')}
              {' '}
              {equationNote}
            </p>
          </div>

          <div className="card overflow-hidden">
            <div className="flex items-center justify-between px-5 pb-3 pt-5">
              <div>
                <div className="eyebrow">{l('特性表', 'Characteristic table', '特性表', '특성표')}</div>
                <h3 className="mt-1 font-display text-lg font-bold text-ink">
                  {type === 'jk'
                    ? l('JK 触发器功能表', 'JK flip-flop function table', 'JK フリップフロップ機能表', 'JK 플립플롭 기능표')
                    : type === 'd'
                      ? l('D 触发器功能表', 'D flip-flop function table', 'D フリップフロップ機能表', 'D 플립플롭 기능표')
                      : l('T 触发器功能表', 'T flip-flop function table', 'T フリップフロップ機能表', 'T 플립플롭 기능표')}
                </h3>
              </div>
              <span className="font-mono text-[10px] text-ink/40">{l('高亮 = 当前输入', 'highlight = current input', 'ハイライト = 現在の入力', '강조 = 현재 입력')}</span>
            </div>
            <div className="overflow-x-auto px-3 pb-3">
              <table className="w-full border-separate border-spacing-0 text-sm">
                <thead>
                  <tr>
                    {inputCols.map((c, i) => (
                      <th key={c} className={cn(thCls, 'bg-ink/[0.04]', i === 0 && 'rounded-l-lg')}>
                        {c}
                      </th>
                    ))}
                    <th className={cn(thCls, 'bg-ink/[0.04]')}>Q⁺</th>
                    <th className={cn(thCls, 'bg-ink/[0.04]')}>{l('动作', 'Action', '動作', '동작')}</th>
                    <th className={cn(thCls, 'rounded-r-lg bg-ink/[0.04]')}>
                      {l('本次 Q⁺', 'Next Q⁺', '今回の Q⁺', '이번 Q⁺')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((row) => (
                    <tr key={row.key} className={cn(row.active && 'bg-signal/[0.08]')}>
                      {row.bits.map((b, i) => (
                        <td key={i} className={cn(tdCls, 'border-t border-ink/[0.06]', row.active && 'text-signal-dark')}>
                          {b}
                        </td>
                      ))}
                      <td className={cn(tdCls, 'border-t border-ink/[0.06]', row.active && 'text-signal-dark')}>{row.qSym}</td>
                      <td
                        className={cn(
                          'whitespace-nowrap border-t border-ink/[0.06] px-2.5 py-2 text-xs font-semibold',
                          row.active ? 'text-signal-dark' : 'text-ink/65',
                        )}
                      >
                        {actionLabels[row.action]}
                        {row.active ? <span className="ml-1.5 font-mono text-[10px] opacity-70">◀</span> : null}
                      </td>
                      <td
                        className={cn(
                          'border-t border-ink/[0.06] px-2.5 py-2 font-mono text-[13px] font-bold',
                          row.active ? 'text-signal-dark' : 'text-ink/60',
                        )}
                      >
                        {row.resolved ? '1' : '0'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-ink/[0.07] px-5 py-3 text-[11px] leading-relaxed text-ink/50">
              {l(
                '“本次 Q⁺”一列已代入当前状态 Q = ' + (q ? '1' : '0') + '：下一个上升沿到来时 Q 就变成这个值。',
                'The “Next Q⁺” column is evaluated with the current state Q = ' + (q ? '1' : '0') + ': that is what Q becomes at the next rising edge.',
                '「今回の Q⁺」列は現在の Q = ' + (q ? '1' : '0') + ' を代入した値です。次の立ち上がりで Q はこの値になります。',
                '“이번 Q⁺” 열은 현재 상태 Q = ' + (q ? '1' : '0') + '을(를) 대입한 값이며, 다음 상승 에지에서 Q가 이 값이 됩니다.',
              )}
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="eyebrow">{l('状态转移图', 'State transition diagram', '状態遷移図', '상태 전이도')}</div>
                <h3 className="mt-1 font-display text-base font-bold text-ink">
                  {l('两个状态，四条去路', 'Two states, four possible moves', '2 つの状態、4 つの遷移', '두 상태, 네 가지 전이')}
                </h3>
              </div>
              <span className="chip">
                {l('现态 Q = ', 'State Q = ', '現状態 Q = ', '현재 상태 Q = ')}
                <span className="font-mono font-bold text-signal-dark">{q ? '1' : '0'}</span>
              </span>
            </div>
            <div className="mx-auto mt-2 max-w-[430px]">
              <TransitionDiagram type={type} q={q} j={st.j} k={st.k} d={st.d} t={st.t} l={l} />
            </div>
            <p className="text-center text-[11px] text-ink/50">
              {l(
                '橙色箭头 = 当前输入下，下一个上升沿将走的转移。',
                'Orange arrow = the transition taken at the next rising edge with the current inputs.',
                'オレンジの矢印 = 現在の入力で次の立ち上がりに進む遷移。',
                '주황 화살표 = 현재 입력에서 다음 상승 에지에 진행할 전이.',
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Timing diagram */}
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-3 pt-5">
          <div>
            <div className="eyebrow">{l('时序波形', 'Timing diagram', 'タイミング波形', '타이밍 파형')}</div>
            <h3 className="mt-1 font-display text-lg font-bold text-ink">
              {l('最近 16 个上升沿的采样记录', 'Last 16 sampled rising edges', '直近 16 回の立ち上がりサンプル', '최근 16개 상승 에지 샘플')}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-ink/55">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-current" /> CLK
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-logic" /> {type === 'jk' ? 'J / K' : type === 'd' ? 'D' : 'T'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-signal" /> Q
            </span>
            <button
              type="button"
              onClick={() => setSt((p) => ({ ...p, edges: [], edgeCount: 0 }))}
              className="btn-ghost btn-sm"
            >
              {l('清除波形', 'Clear trace', '波形をクリア', '파형 지우기')}
            </button>
          </div>
        </div>
        <div className="px-4 pb-2 sm:px-5">
          <FFTiming type={type} edges={st.edges} l={l} />
        </div>
        <div className="border-t border-ink/[0.07] px-5 py-3 text-[11px] leading-relaxed text-ink/50">
          {l(
            '每个槽位对应一次上升沿（虚线）。J/K/D/T 在上升沿时刻被采样（假定满足建立与保持时间），Q 在虚线处更新并保持到下一次上升沿。下方数字为每次采样后的 Q。',
            'Each slot is one rising edge (dotted line). The inputs are sampled at that instant (assuming setup and hold times are met); Q updates on the dotted line and holds until the next rising edge. The small digit is Q after each sample.',
            '各スロットは 1 回の立ち上がり（点線）に対応します。入力はその瞬間にサンプルされ（セットアップ・ホールド時間を満たすと仮定）、Q は点線で更新され次の立ち上がりまで保持されます。下の数字はサンプル後の Q です。',
            '각 칸은 상승 에지 하나(점선)에 해당합니다. 입력은 그 순간에 샘플링되고(셋업·홀드 시간을 만족한다고 가정), Q는 점선에서 갱신되어 다음 상승 에지까지 유지됩니다. 작은 숫자는 샘플 후의 Q입니다.',
          )}
        </div>
      </div>

      {/* Concept cards */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="card p-5">
          <div className="eyebrow mb-2">{l('概念对比', 'Concept check', '概念の比較', '개념 비교')}</div>
          <h3 className="font-display text-lg font-bold text-ink">
            {l('边沿触发 vs 电平敏感', 'Edge-triggered vs level-sensitive', 'エッジトリガ vs レベル感知', '에지 트리거 vs 레벨 감지')}
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-current/20 bg-current/[0.05] p-3">
              <div className="text-xs font-bold text-current-dark">{l('电平敏感（锁存器）', 'Level-sensitive (latch)', 'レベル感知（ラッチ）', '레벨 감지(래치)')}</div>
              <p className="mt-1 text-xs leading-relaxed text-ink/65">
                {l(
                  '使能有效期间一直“开门”，输入一变输出就跟着变，一个高电平期间可能翻转多次。',
                  '“Open” for the whole enable window: the output follows the input and may change many times during one high level.',
                  'イネーブルが有効な間ずっと「開いて」おり、入力が変われば出力も変化。1 つの High 期間に何度も変化し得ます。',
                  '인에이블이 유효한 동안 계속 “열려” 있어 입력이 변하면 출력도 따라가며, 한 하이 구간에 여러 번 바뀔 수 있습니다.',
                )}
              </p>
            </div>
            <div className="rounded-xl border border-signal/20 bg-signal/[0.06] p-3">
              <div className="text-xs font-bold text-signal-dark">{l('边沿触发（触发器）', 'Edge-triggered (flip-flop)', 'エッジトリガ（フリップフロップ）', '에지 트리거(플립플롭)')}</div>
              <p className="mt-1 text-xs leading-relaxed text-ink/65">
                {l(
                  '只在时钟上升沿的瞬间采样一次，其余时间锁定，所以一个时钟周期最多更新一次，便于同步设计。',
                  'Samples once at the rising clock edge and ignores everything else, so Q updates at most once per clock period — the basis of synchronous design.',
                  'クロックの立ち上がり瞬間に 1 回だけサンプルし、それ以外は無視するので 1 周期に最大 1 回の更新。同期設計の基礎です。',
                  '클록 상승 에지 순간에 한 번만 샘플링하고 나머지는 무시하므로 한 주기에 최대 한 번만 갱신됩니다. 동기 설계의 기초입니다.',
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <div className="eyebrow mb-2">{l('工程约束', 'Real-chip constraint', '実機の制約', '실제 칩 제약')}</div>
          <h3 className="font-display text-lg font-bold text-ink">
            {l('建立时间 t_su 与保持时间 t_h', 'Setup time t_su and hold time t_h', 'セットアップ時間 t_su とホールド時間 t_h', '셋업 시간 t_su와 홀드 시간 t_h')}
          </h3>
          <div className="mt-3 rounded-xl border border-ink/10 bg-white/70 p-3">
            <SetupHoldFigure l={l} />
          </div>
          <p className="mt-2 text-xs leading-relaxed text-ink/60">
            {l(
              '为了让触发器可靠采样，输入必须在上升沿之前至少 t_su 就稳定，并在上升沿之后继续稳定至少 t_h。若输入恰好在这段窗口内变化，触发器可能进入亚稳态（metastability）：输出暂时停在 0 与 1 之间的中间电平，经过不确定的时间才随机落定。',
              'For reliable sampling, the input must be stable for at least t_su before the rising edge and remain stable for t_h after it. If the input changes inside this window, the flip-flop can go metastable: its output hovers between 0 and 1 for an unpredictable time before randomly settling.',
              '確実にサンプルするには、入力は立ち上がり前に少なくとも t_su、立ち上がり後に少なくとも t_h 安定している必要があります。この窓の中で入力が変化すると、フリップフロップはメタステーブル状態に陥り、出力は 0 と 1 の中間でしばらく不定になり、やがてランダムに落ち着きます。',
              '안정적으로 샘플링하려면 입력이 상승 에지 전 최소 t_su 동안, 후 최소 t_h 동안 안정적이어야 합니다. 이 창 안에서 입력이 변하면 플립플롭이 준안정(메타스테이블) 상태에 빠져 출력이 한동안 0과 1 사이에 머물다 무작위로 정해질 수 있습니다.',
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Entry                                                               */
/* ------------------------------------------------------------------ */

export function FlipFlopLab({ config }: LabProps) {
  const l = useL();
  const raw = config?.type;
  const type: FFType = raw === 'd' || raw === 't' ? raw : 'jk';
  return <FlipFlopView key={type} type={type} l={l} />;
}

export default FlipFlopLab;
