import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import { Eraser, Grid3x3 } from 'lucide-react';
import { useL } from '../../i18n/LanguageContext';
import { cn } from '../../lib/utils';
import { Segmented } from '../lab/ui';
import {
  cellMinterm,
  KMAP_COLORS,
  KMAP_PRESETS,
  kmapAxes,
  loopRects,
  solveKmap,
  type CellVal,
  type KmapPreset,
  type VarCount,
} from './logicCore';
import { ExamTip, MiniStat, PanelLabel, ToolHeading } from './labKit';

const S = 56;
const M = 12;
const HEAD_L = 50;
const HEAD_T = 44;
const GRID_X = M + HEAD_L;
const GRID_Y = M + HEAD_T;
const LOOP_INSET = 5.5;

const CELL_FILL: Record<string, string> = {
  '0': '#fffdf8',
  '1': '#e7ecfe',
  X: '#fdf3d8',
};

const CELL_TEXT: Record<string, string> = {
  '0': 'rgba(12,26,38,0.28)',
  '1': '#243a9e',
  X: '#9a6708',
};

function sameCells(a: CellVal[], b: CellVal[]): boolean {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

function presetFormula(p: KmapPreset): string {
  if (p.vars === 3) return 'Y(A,B,C) = Σm(0,1,2,5,6,7)';
  return 'Y(A,B,C,D) = Σm(0,1,2,3,6,8) + Σd(10–15)';
}

export default function KmapStudio() {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const clipId = `kmap-clip-${uid}`;

  const [vars, setVars] = useState<VarCount>(4);
  const [cells3, setCells3] = useState<CellVal[]>(() => [...KMAP_PRESETS[0].cells]);
  const [cells4, setCells4] = useState<CellVal[]>(() => [...KMAP_PRESETS[1].cells]);
  const [pinned, setPinned] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const cells = vars === 3 ? cells3 : cells4;
  const sol = useMemo(() => solveKmap(vars, cells), [vars, cells]);
  const axes = kmapAxes(vars);
  const rowCount = vars === 4 ? 4 : 2;
  const colCount = 4;
  const width = GRID_X + colCount * S + M;
  const height = GRID_Y + rowCount * S + M;

  const active =
    hovered !== null && hovered < sol.terms.length
      ? hovered
      : pinned !== null && pinned < sol.terms.length
        ? pinned
        : null;

  const totalLiterals = sol.terms.reduce((sum, t) => sum + t.literals, 0);

  const updateCells = (next: CellVal[]) => {
    if (vars === 3) setCells3(next);
    else setCells4(next);
  };

  const cycleCell = (m: number) => {
    const cur = cells[m] ?? 0;
    const next: CellVal = cur === 0 ? 1 : cur === 1 ? 'X' : 0;
    updateCells(cells.map((v, i) => (i === m ? next : v)));
    setPinned(null);
  };

  const applyPreset = (p: KmapPreset) => {
    setVars(p.vars);
    if (p.vars === 3) setCells3([...p.cells]);
    else setCells4([...p.cells]);
    setPinned(null);
    setHovered(null);
  };

  const clearAll = () => {
    updateCells(cells.map(() => 0 as CellVal));
    setPinned(null);
    setHovered(null);
  };

  const onCellKey = (e: KeyboardEvent<SVGRectElement>, m: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cycleCell(m);
    }
  };

  const togglePin = (i: number) => {
    setPinned((prev) => (prev === i ? null : i));
  };

  const exprAria = sol.terms.length === 0 ? '0' : sol.expression;

  return (
    <div className="space-y-5">
      <ToolHeading
        index="02"
        icon={<Grid3x3 className="h-6 w-6" aria-hidden="true" />}
        title={L('卡诺图工坊', 'K-Map Studio', 'カルノー図スタジオ', '카르노 맵 스튜디오')}
        desc={L(
          '点击格子循环 0 → 1 → X，卡诺图会实时读出最小项与无关项，并用 Quine–McCluskey 精确覆盖自动给出最简与或式，每个乘积项对应图上的一个彩色圈。',
          'Click any cell to cycle 0 → 1 → X. The map reads out minterms and don’t-cares live, then an exact Quine–McCluskey cover finds the minimal SOP and draws a color-coded loop for every product term.',
          'マスを押して 0 → 1 → X を循環させると、最小項とドントケアが即座に読み取られ、Quine–McCluskey の厳密被覆で最簡積和形を求め、各積項を色付きのループで示します。',
          '칸을 눌러 0 → 1 → X를 순환시키면 최소항과 무관항이 즉시 읽히고, Quine–McCluskey 정확 피복으로 최소 곱의 합을 구해 각 곱항을 색상 루프로 보여 줍니다.',
        )}
      />

      {/* Toolbar: variables + presets */}
      <div className="flex flex-col gap-3.5 rounded-2xl border border-ink/10 bg-paper-50 p-3.5 shadow-card sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
              {L('变量数', 'Variables', '変数', '변수')}
            </span>
            <Segmented<VarCount>
              value={vars}
              onChange={(v) => {
                setVars(v);
                setPinned(null);
                setHovered(null);
              }}
              options={[
                { value: 3, label: L('3 变量', '3 variables', '3 変数', '3변수') },
                { value: 4, label: L('4 变量', '4 variables', '4 変数', '4변수') },
              ]}
            />
          </div>
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/70 px-3 py-1.5 text-xs font-semibold text-ink/65 transition-colors hover:border-ink/35 hover:text-ink"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
            {L('全部清零', 'Clear all', 'すべて 0 に', '모두 0으로')}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
            {L('例题', 'Examples', '例題', '예제')}
          </span>
          {KMAP_PRESETS.map((p, idx) => {
            const isActive = p.vars === vars && sameCells(p.cells, cells);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => applyPreset(p)}
                aria-pressed={isActive}
                className={cn(
                  'inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-left font-mono text-[11.5px] font-semibold transition-all',
                  isActive
                    ? 'border-ink bg-ink text-paper-50 shadow-sm'
                    : 'border-ink/12 bg-white/70 text-ink/65 hover:border-ink/30 hover:text-ink',
                )}
              >
                <span
                  className={cn(
                    'rounded-md px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider',
                    isActive ? 'bg-white/15 text-paper-50' : 'bg-ink/[0.06] text-ink/45',
                  )}
                >
                  {L(`例 ${idx + 1}`, `Ex ${idx + 1}`, `例 ${idx + 1}`, `예제 ${idx + 1}`)}
                </span>
                <span className="break-all">{presetFormula(p)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* K-map panel */}
        <section className="flex flex-col rounded-2xl border border-ink/10 bg-[#fbfaf6] p-4 sm:p-5 lg:col-span-6 xl:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <PanelLabel>
              {vars === 4
                ? L('4 变量卡诺图 · 行 AB / 列 CD', '4-variable K-map · rows AB / cols CD', '4 変数カルノー図・行 AB / 列 CD', '4변수 카르노 맵 · 행 AB / 열 CD')
                : L('3 变量卡诺图 · 行 A / 列 BC', '3-variable K-map · rows A / cols BC', '3 変数カルノー図・行 A / 列 BC', '3변수 카르노 맵 · 행 A / 열 BC')}
            </PanelLabel>
            <span className="font-mono text-[10px] font-semibold text-ink/40">
              {L('格雷码顺序 00 · 01 · 11 · 10', 'Gray order 00 · 01 · 11 · 10', 'グレイ順 00 · 01 · 11 · 10', '그레이 순서 00 · 01 · 11 · 10')}
            </span>
          </div>

          <div className="mx-auto mt-3 w-full max-w-[380px]">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-auto w-full select-none overflow-visible"
              role="group"
              aria-label={
                vars === 4
                  ? L('4 变量卡诺图，点击格子切换 0、1 和 X', 'Four-variable Karnaugh map. Activate a cell to cycle 0, 1, and X.', '4 変数カルノー図。マスを押して 0・1・X を切り替えます。', '4변수 카르노 맵. 칸을 눌러 0, 1, X를 전환합니다.')
                  : L('3 变量卡诺图，点击格子切换 0、1 和 X', 'Three-variable Karnaugh map. Activate a cell to cycle 0, 1, and X.', '3 変数カルノー図。マスを押して 0・1・X を切り替えます。', '3변수 카르노 맵. 칸을 눌러 0, 1, X를 전환합니다.')
              }
            >
              <defs>
                <clipPath id={clipId}>
                  <rect x={GRID_X} y={GRID_Y} width={colCount * S} height={rowCount * S} rx={10} />
                </clipPath>
              </defs>

              {/* Row / column headers */}
              <text
                x={GRID_X - 9}
                y={GRID_Y - 10}
                textAnchor="end"
                fontSize={12}
                fontWeight={700}
                fill="rgba(12,26,38,0.55)"
                fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
              >
                {axes.rowVars}
              </text>
              <text
                x={GRID_X + 8}
                y={M + 13}
                fontSize={12}
                fontWeight={700}
                fill="rgba(12,26,38,0.55)"
                fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
              >
                {axes.colVars}
              </text>
              <path
                d={`M${GRID_X - 16} ${GRID_Y - 20} L${GRID_X - 4} ${GRID_Y - 20} M${GRID_X - 4} ${GRID_Y - 22} L${GRID_X - 4} ${GRID_Y - 10}`}
                fill="none"
                stroke="rgba(12,26,38,0.2)"
                strokeWidth={1}
                strokeLinecap="round"
              />

              {axes.rows.map((label, r) => (
                <text
                  key={`r-${r}`}
                  x={GRID_X - 11}
                  y={GRID_Y + r * S + S / 2 + 5}
                  textAnchor="end"
                  fontSize={13}
                  fontWeight={700}
                  fill="rgba(12,26,38,0.72)"
                  fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
                >
                  {label}
                </text>
              ))}
              {axes.cols.map((label, c) => (
                <text
                  key={`c-${c}`}
                  x={GRID_X + c * S + S / 2}
                  y={GRID_Y - 11}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={700}
                  fill="rgba(12,26,38,0.72)"
                  fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
                >
                  {label}
                </text>
              ))}

              {/* Cell backgrounds */}
              <g clipPath={`url(#${clipId})`}>
                {Array.from({ length: rowCount }).map((_, r) =>
                  Array.from({ length: colCount }).map((__, c) => {
                    const m = cellMinterm(vars, r, c);
                    const v = cells[m] ?? 0;
                    return (
                      <rect
                        key={`bg-${m}`}
                        x={GRID_X + c * S}
                        y={GRID_Y + r * S}
                        width={S}
                        height={S}
                        fill={CELL_FILL[String(v)]}
                        stroke="rgba(12,26,38,0.13)"
                        strokeWidth={1}
                      />
                    );
                  }),
                )}
              </g>

              {/* Prime-implicant loops */}
              <g className="pointer-events-none">
                {sol.terms.map((term, i) => {
                  const color = KMAP_COLORS[i % KMAP_COLORS.length];
                  const rects = loopRects(vars, term.cells);
                  const dim = active !== null && active !== i;
                  return (
                    <g
                      key={`loop-${i}`}
                      opacity={dim ? 0.2 : 1}
                      style={{ transition: 'opacity 160ms ease' }}
                    >
                      {rects.map((rc, k) => (
                        <rect
                          key={k}
                          x={GRID_X + rc.c0 * S + LOOP_INSET}
                          y={GRID_Y + rc.r0 * S + LOOP_INSET}
                          width={rc.cols * S - 2 * LOOP_INSET}
                          height={rc.rows * S - 2 * LOOP_INSET}
                          rx={11}
                          fill={color}
                          fillOpacity={active === i ? 0.2 : 0.1}
                          stroke={color}
                          strokeWidth={active === i ? 3.4 : 2.4}
                        />
                      ))}
                    </g>
                  );
                })}
              </g>

              {/* Outer frame */}
              <rect
                x={GRID_X}
                y={GRID_Y}
                width={colCount * S}
                height={rowCount * S}
                rx={10}
                fill="none"
                stroke="rgba(12,26,38,0.3)"
                strokeWidth={1.2}
                className="pointer-events-none"
              />

              {/* Cell values + minterm indices */}
              <g className="pointer-events-none">
                {Array.from({ length: rowCount }).map((_, r) =>
                  Array.from({ length: colCount }).map((__, c) => {
                    const m = cellMinterm(vars, r, c);
                    const v = cells[m] ?? 0;
                    const cx = GRID_X + c * S;
                    const cy = GRID_Y + r * S;
                    return (
                      <g key={`txt-${m}`}>
                        <text
                          x={cx + 10}
                          y={cy + 16}
                          fontSize={8.5}
                          fontWeight={600}
                          fill="rgba(12,26,38,0.42)"
                          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
                        >
                          m{m}
                        </text>
                        <text
                          x={cx + S / 2}
                          y={cy + S / 2 + 8}
                          textAnchor="middle"
                          fontSize={v === 'X' ? 20 : 23}
                          fontWeight={700}
                          fill={CELL_TEXT[String(v)]}
                          fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
                        >
                          {v}
                        </text>
                      </g>
                    );
                  }),
                )}
              </g>

              {/* Keyboard-accessible hit targets */}
              {Array.from({ length: rowCount }).map((_, r) =>
                Array.from({ length: colCount }).map((__, c) => {
                  const m = cellMinterm(vars, r, c);
                  const v = cells[m] ?? 0;
                  return (
                    <rect
                      key={`hit-${m}`}
                      x={GRID_X + c * S}
                      y={GRID_Y + r * S}
                      width={S}
                      height={S}
                      fill="transparent"
                      role="button"
                      tabIndex={0}
                      aria-label={L(
                        `最小项 m${m}，当前为 ${v === 'X' ? '无关项 X' : v}，点击切换`,
                        `Minterm m${m}, currently ${v === 'X' ? 'don\u2019t-care X' : v}. Activate to cycle.`,
                        `最小項 m${m}、現在は ${v === 'X' ? 'ドントケア X' : v}。押して切り替え。`,
                        `최소항 m${m}, 현재 ${v === 'X' ? '무관항 X' : v}. 눌러서 전환.`,
                      )}
                      className="cursor-pointer outline-none focus-visible:stroke-ink/60"
                      stroke="transparent"
                      strokeWidth={2}
                      onClick={() => cycleCell(m)}
                      onKeyDown={(e) => onCellKey(e, m)}
                    />
                  );
                }),
              )}
            </svg>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 pt-3 text-[11px] text-ink/50">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded border border-ink/15" style={{ background: CELL_FILL['0'] }} />
                0
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded border border-ink/15" style={{ background: CELL_FILL['1'] }} />
                1
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3.5 w-3.5 rounded border border-ink/15" style={{ background: CELL_FILL.X }} />
                X
              </span>
            </div>
            <span>{L('点击格子循环 0 → 1 → X', 'Click a cell to cycle 0 → 1 → X', 'マスを押して 0 → 1 → X', '칸을 눌러 0 → 1 → X')}</span>
          </div>
        </section>

        {/* Result panel */}
        <section className="flex flex-col gap-4 lg:col-span-6 xl:col-span-7">
          <div className="rounded-2xl border border-ink/10 bg-paper-50 p-4 shadow-card sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <PanelLabel>{L('最简与或式 · Minimal SOP', 'Minimal sum-of-products', '最簡積和形', '최소 곱의 합')}</PanelLabel>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold',
                  sol.valid
                    ? 'border-[#1e6b39]/20 bg-[#e4f3e8] text-[#1e6b39]'
                    : 'border-signal/25 bg-signal-soft text-signal-dark',
                )}
              >
                <span className={cn('h-1.5 w-1.5 rounded-full', sol.valid ? 'bg-[#1e6b39]' : 'bg-signal')} aria-hidden="true" />
                {sol.valid
                  ? L('全表校验通过', 'Verified on every cell', '全マス検証済み', '전체 칸 검증 완료')
                  : L('校验未通过', 'Check failed', '検証失敗', '검증 실패')}
              </span>
            </div>

            <div
              className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2"
              aria-live="polite"
              aria-label={`Y = ${exprAria}`}
            >
              <span className="font-display text-2xl font-bold italic text-ink/70">Y</span>
              <span className="font-display text-2xl font-semibold text-ink/45">=</span>
              {sol.terms.length === 0 ? (
                <span className="font-mono text-[28px] font-bold leading-none text-ink">0</span>
              ) : (
                sol.terms.map((term, i) => {
                  const color = KMAP_COLORS[i % KMAP_COLORS.length];
                  const isActive = active === i;
                  const isPinned = pinned === i;
                  return (
                    <span key={`${term.label}-${i}`} className="inline-flex items-center gap-2">
                      {i > 0 ? <span className="font-display text-xl font-semibold text-ink/40">+</span> : null}
                      <button
                        type="button"
                        onClick={() => togglePin(i)}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
                        onFocus={() => setHovered(i)}
                        onBlur={() => setHovered((h) => (h === i ? null : h))}
                        aria-pressed={isPinned}
                        className="rounded-xl border-2 px-3 py-1.5 font-mono text-[21px] font-bold leading-none tracking-tight transition-all sm:text-[24px]"
                        style={{
                          color,
                          borderColor: isActive ? color : `${color}55`,
                          backgroundColor: isActive ? `${color}24` : `${color}10`,
                          boxShadow: isActive ? `0 0 0 3px ${color}1f` : undefined,
                        }}
                      >
                        {term.label}
                      </button>
                    </span>
                  );
                })
              )}
            </div>

            <p className="mt-3 text-[11.5px] leading-relaxed text-ink/50">
              {sol.terms.length > 1
                ? L(
                    '悬停或点击某一项，左侧会高亮它对应的圈；颜色只用于对应，与逻辑值无关。',
                    'Hover or tap a term to spotlight its loop on the map. Colors only pair terms with loops; they carry no logic value.',
                    '項にカーソルを合わせるか押すと、左の対応するループが強調されます。色は対応付けのためのもので、論理値とは無関係です。',
                    '항에 마우스를 올리거나 누르면 왼쪽의 해당 루프가 강조됩니다. 색은 항과 루프를 짝지을 뿐 논리값과는 무관합니다.',
                  )
                : L(
                    '圈会自动处理上下、左右和四角的环绕相邻；无关项 X 只在能让圈更大时才被圈入。',
                    'Loops automatically wrap across edges and corners. A don’t-care X is included only when it makes a loop larger.',
                    'ループは上下・左右・四隅の巻き込みを自動で扱います。ドントケア X はループを大きくできるときだけ含まれます。',
                    '루프는 위아래, 좌우, 네 모서리의 둘러싸기 인접을 자동으로 처리합니다. 무관항 X는 루프를 더 크게 만들 때만 포함됩니다.',
                  )}
            </p>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-ink/10 bg-white/70 px-3 py-2">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">Σm</div>
                <div className="mt-0.5 break-all font-mono text-[13px] font-semibold text-ink/80">
                  {sol.ones.length ? `Σm(${sol.ones.join(',')})` : 'Σm(∅)'}
                </div>
              </div>
              <div className="rounded-xl border border-ink/10 bg-white/70 px-3 py-2">
                <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">Σd</div>
                <div className="mt-0.5 break-all font-mono text-[13px] font-semibold text-volt-dark">
                  {sol.dcs.length ? `Σd(${sol.dcs.join(',')})` : 'Σd(∅)'}
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <MiniStat label={L('1 的个数', 'Ones', '1 の数', '1의 개수')} value={sol.ones.length} tone="logic" />
              <MiniStat label={L('无关项 X', 'Don’t-cares', 'ドントケア X', '무관항 X')} value={sol.dcs.length} tone="volt" />
              <MiniStat label={L('乘积项', 'Product terms', '積項', '곱항')} value={sol.terms.length} tone="signal" />
              <MiniStat label={L('总文字数', 'Literals', 'リテラル数', '리터럴 수')} value={totalLiterals} tone="teal" />
            </div>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-[#fbfaf6] px-4 py-3.5 text-[12px] leading-relaxed text-ink/60">
            <span className="font-semibold text-ink/75">
              {L('化简口诀：', 'Recipe: ', '手順：', '요령: ')}
            </span>
            {L(
              '先把 1 和 X 按 1、2、4、8… 个一圈圈成尽可能大的矩形圈（可跨边、可四角相围），每个圈至少含一个未被其他圈覆盖的 1；再用最少的圈覆盖全部 1，最后读出每个圈里不变的变量。',
              'Group 1s and Xs in rectangles of 1, 2, 4, 8… cells — as large as possible, wrapping across edges and corners. Every loop must contain at least one 1 not covered elsewhere; cover all 1s with as few loops as possible, then read the variables that stay constant in each loop.',
              '1 と X を 1・2・4・8… 個のできるだけ大きな矩形にまとめます（端や四隅をまたいでよい）。各ループは他に覆われていない 1 を少なくとも 1 つ含み、すべての 1 を最小数のループで覆います。最後に各ループで変化しない変数を読み取ります。',
              '1과 X를 1, 2, 4, 8…칸의 가능한 한 큰 직사각형으로 묶습니다(가장자리와 네 모서리를 넘나들 수 있음). 각 루프에는 다른 루프가 덮지 않은 1이 적어도 하나 있어야 하며, 최소 개수의 루프로 모든 1을 덮은 뒤 각 루프에서 변하지 않는 변수를 읽습니다.',
            )}
          </div>
        </section>
      </div>

      <ExamTip>
        {L(
          '① 圈必须含 1 或 X，绝不能圈进 0；② 圈越大、圈数越少，乘积项越短；③ 每个圈都要有“独家”的 1，否则是多余圈；④ 四角和上下、左右边缘都相邻；⑤ 同一个 1 可以被多个圈重复使用。3 变量例题的标准答案是 A′B′ + AC + BC′；4 变量例题里，X 让 AD′ 与 CD′ 都能扩成 4 格圈。',
          '① Loops may contain 1s and Xs, never 0s. ② Bigger loops and fewer loops mean shorter product terms. ③ Every loop needs a “private” 1, or it is redundant. ④ Opposite edges and all four corners are adjacent. ⑤ A 1 may be shared by several loops. The 3-variable example simplifies to A′B′ + AC + BC′; in the 4-variable example, the Xs let both AD′ and CD′ grow into 4-cell loops.',
          '① ループに 0 を入れてはいけない（1 と X のみ）。② ループは大きいほど、数は少ないほど積項が短くなります。③ 各ループには他で覆われない専用の 1 が必要です。④ 四隅と上下左右の端は隣接します。⑤ 同じ 1 を複数のループで共有できます。3 変数の例は A′B′ + AC + BC′ に、4 変数の例では X のおかげで AD′ と CD′ がともに 4 マスのループになります。',
          '① 루프에는 1과 X만 넣고 0은 절대 넣지 않습니다. ② 루프가 클수록, 개수가 적을수록 곱항이 짧아집니다. ③ 모든 루프에는 다른 루프가 덮지 않은 전용 1이 있어야 합니다. ④ 네 모서리와 위아래·좌우 가장자리는 이웃합니다. ⑤ 같은 1을 여러 루프가 공유할 수 있습니다. 3변수 예제는 A′B′ + AC + BC′로, 4변수 예제에서는 X 덕분에 AD′와 CD′가 모두 4칸 루프가 됩니다.',
        )}
      </ExamTip>
    </div>
  );
}
