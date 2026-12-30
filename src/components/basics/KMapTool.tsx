import { Fragment, useMemo, useState } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { useL } from '../../i18n/LanguageContext';
import { Segmented } from '../lab/ui';
import { cn } from '../../lib/utils';
import { CardLabel, Mono, PanelCard, QuickRules, RuleStrong, TermView, type Lit } from './shared';

/* ------------------------------------------------------------------ */
/* KMapTool — 3/4-variable Karnaugh map with a Quine–McCluskey solver. */
/* ------------------------------------------------------------------ */

type CellValue = 0 | 1 | 'X';
type VarCount = 3 | 4;

const GRAY = [0, 1, 3, 2] as const;
const ALL_VARS = ['A', 'B', 'C', 'D'] as const;
const TERM_COLORS = ['#ee5b2b', '#0b7d79', '#3d5bd9', '#7c3aed', '#b45309', '#be123c', '#0e7490', '#15803d'];
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

interface Implicant {
  mask: number;
  value: number;
}

interface KTerm extends Implicant {
  literals: Lit[];
  key: string;
  plain: string;
  color: string;
  covers: number[];
}

interface KSolution {
  on: number[];
  dc: number[];
  terms: KTerm[];
  literalCount: number;
  usesDc: boolean;
  noOnes: boolean;
}

function popcount(x: number): number {
  let c = 0;
  let v = x;
  while (v) {
    v &= v - 1;
    c += 1;
  }
  return c;
}

function cycleValue(v: CellValue): CellValue {
  return v === 0 ? 1 : v === 1 ? 'X' : 0;
}

/** All prime implicants of the ON ∪ DC set (Quine–McCluskey). */
function primeImplicants(allowed: number[], n: number): Implicant[] {
  let current: Implicant[] = allowed.map((m) => ({ mask: (1 << n) - 1, value: m }));
  const primes: Implicant[] = [];
  const seen = new Set<string>();
  while (current.length > 0) {
    const used = new Set<number>();
    const next = new Map<string, Implicant>();
    for (let i = 0; i < current.length; i += 1) {
      for (let j = i + 1; j < current.length; j += 1) {
        const a = current[i];
        const b = current[j];
        if (a.mask !== b.mask) continue;
        const diff = a.value ^ b.value;
        if (diff !== 0 && (diff & (diff - 1)) === 0 && (diff & a.mask) !== 0) {
          used.add(i);
          used.add(j);
          const mask = a.mask & ~diff;
          const value = a.value & mask;
          next.set(`${mask}:${value}`, { mask, value });
        }
      }
    }
    for (let i = 0; i < current.length; i += 1) {
      if (used.has(i)) continue;
      const c = current[i];
      const id = `${c.mask}:${c.value}`;
      if (!seen.has(id)) {
        seen.add(id);
        primes.push(c);
      }
    }
    current = [...next.values()];
  }
  return primes;
}

function literalsOf(imp: Implicant, n: number): Lit[] {
  const out: Lit[] = [];
  for (let i = 0; i < n; i += 1) {
    const bit = 1 << (n - 1 - i);
    if (imp.mask & bit) out.push({ v: ALL_VARS[i], neg: (imp.value & bit) === 0 });
  }
  return out;
}

/** Exact minimum cover: fewest product terms, then fewest literals, then canonical order. */
function minimumCover(on: number[], primes: Implicant[]): Implicant[] {
  if (on.length === 0) return [];
  const useful = primes
    .map((p) => ({ p, cover: on.filter((m) => (m & p.mask) === p.value) }))
    .filter((x) => x.cover.length > 0);
  const order = new Map(on.map((m, i) => [m, i]));
  const coverage = useful.map((u) => u.cover.reduce((acc, m) => acc | (1 << (order.get(m) as number)), 0));
  const n = 4;
  const termKey = (imp: Implicant) =>
    literalsOf(imp, n)
      .map((l) => `${l.v}${l.neg ? '0' : '1'}`)
      .join('');
  const p = useful.length;
  const full = (1 << on.length) - 1;
  let best: { picks: number[]; terms: number; lits: number; sig: string } | null = null;

  // At most 8 prime implicants exist for 4 variables, so exhaustive search is tiny.
  const subsets = Math.min(1 << p, 1 << 16);
  for (let s = 1; s < subsets; s += 1) {
    let cov = 0;
    let terms = 0;
    let lits = 0;
    const keys: string[] = [];
    for (let i = 0; i < p; i += 1) {
      if (s & (1 << i)) {
        cov |= coverage[i];
        terms += 1;
        lits += popcount(useful[i].p.mask);
        keys.push(termKey(useful[i].p));
      }
    }
    if (cov !== full) continue;
    keys.sort();
    const sig = keys.join('+');
    if (
      !best ||
      terms < best.terms ||
      (terms === best.terms && (lits < best.lits || (lits === best.lits && sig < best.sig)))
    ) {
      best = { picks: useful.map((_, i) => i).filter((i) => s & (1 << i)), terms, lits, sig };
    }
  }

  if (!best) return [];
  return best.picks.map((i) => useful[i].p);
}

function solveKMap(cells: CellValue[], vars: VarCount): KSolution {
  const size = 1 << vars;
  const on: number[] = [];
  const dc: number[] = [];
  for (let m = 0; m < size; m += 1) {
    if (cells[m] === 1) on.push(m);
    else if (cells[m] === 'X') dc.push(m);
  }
  if (on.length === 0) {
    return { on, dc, terms: [], literalCount: 0, usesDc: false, noOnes: true };
  }
  const allowed = [...on, ...dc].sort((a, b) => a - b);
  const primes = primeImplicants(allowed, vars);
  const picked = minimumCover(on, primes, vars);

  const partial = picked.map((imp) => {
    const literals = literalsOf(imp, vars);
    return {
      ...imp,
      literals,
      key: literals.map((l) => `${l.v}${l.neg ? '0' : '1'}`).join(''),
      plain: literals.length ? literals.map((l) => `${l.v}${l.neg ? '′' : ''}`).join('') : '1',
      covers: on.filter((m) => (m & imp.mask) === imp.value),
    };
  });
  partial.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));

  const terms: KTerm[] = partial.map((t, i) => ({ ...t, color: TERM_COLORS[i % TERM_COLORS.length] }));
  const literalCount = terms.reduce((sum, t) => sum + t.literals.length, 0);
  const usesDc = terms.some((t) => dc.some((m) => (m & t.mask) === t.value));
  return { on, dc, terms, literalCount, usesDc, noOnes: false };
}

/* ------------------------------------------------------------------ */
/* Geometry & loop extraction                                          */
/* ------------------------------------------------------------------ */

const CELL = 88;
const GAP = 8;
const LEFT = 64;
const TOP = 66;
const PAD_R = 12;
const PAD_B = 12;

function cyclicRuns(matches: boolean[]): [number, number][] {
  const dim = matches.length;
  const count = matches.filter(Boolean).length;
  if (count === 0) return [];
  if (count === dim) return [[0, dim - 1]];
  const runs: [number, number][] = [];
  for (let i = 0; i < dim; i += 1) {
    if (matches[i] && !matches[(i - 1 + dim) % dim]) {
      let j = i;
      while (matches[j]) j = (j + 1) % dim;
      runs.push([i, (j - 1 + dim) % dim]);
    }
  }
  return runs;
}

function splitRun(run: [number, number], dim: number): [number, number][] {
  const [s, e] = run;
  return s <= e ? [[s, e]] : [[s, dim - 1], [0, e]];
}

function visualRuns(imp: Implicant, vars: VarCount): { rows: [number, number][]; cols: [number, number][] } {
  const rowCount = vars === 3 ? 2 : 4;
  const rowFixed = vars === 3 ? (imp.mask >> 2) & 1 : (imp.mask >> 2) & 3;
  const rowVal = vars === 3 ? (imp.value >> 2) & 1 : (imp.value >> 2) & 3;
  const colFixed = imp.mask & 3;
  const colVal = imp.value & 3;

  const rowMatches: boolean[] = [];
  for (let r = 0; r < rowCount; r += 1) {
    const bits = vars === 3 ? r : GRAY[r];
    rowMatches.push((bits & rowFixed) === (rowVal & rowFixed));
  }
  const colMatches: boolean[] = [];
  for (let c = 0; c < 4; c += 1) {
    colMatches.push((GRAY[c] & colFixed) === (colVal & colFixed));
  }
  return {
    rows: cyclicRuns(rowMatches).flatMap((run) => splitRun(run, rowCount)),
    cols: cyclicRuns(colMatches).flatMap((run) => splitRun(run, 4)),
  };
}

interface LoopSegment {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}

function loopSegments(terms: KTerm[], vars: VarCount): LoopSegment[] {
  const segments: LoopSegment[] = [];
  terms.forEach((term, idx) => {
    const pad = 7 - (idx % 4) * 2.5;
    const runs = visualRuns(term, vars);
    for (const [r1, r2] of runs.rows) {
      for (const [c1, c2] of runs.cols) {
        segments.push({
          x: LEFT + c1 * (CELL + GAP) - pad,
          y: TOP + r1 * (CELL + GAP) - pad,
          w: (c2 - c1 + 1) * CELL + (c2 - c1) * GAP + pad * 2,
          h: (r2 - r1 + 1) * CELL + (r2 - r1) * GAP + pad * 2,
          color: term.color,
        });
      }
    }
  });
  return segments;
}

/* ------------------------------------------------------------------ */
/* SVG map                                                             */
/* ------------------------------------------------------------------ */

function KMapCanvas({
  vars,
  cells,
  terms,
  onCycle,
}: {
  vars: VarCount;
  cells: CellValue[];
  terms: KTerm[];
  onCycle: (m: number) => void;
}) {
  const L = useL();
  const rows = vars === 3 ? 2 : 4;
  const cols = 4;
  const gridW = cols * CELL + (cols - 1) * GAP;
  const gridH = rows * CELL + (rows - 1) * GAP;
  const width = LEFT + gridW + PAD_R;
  const height = TOP + gridH + PAD_B;

  const colLabels = ['00', '01', '11', '10'];
  const rowLabels = vars === 3 ? ['0', '1'] : ['00', '01', '11', '10'];
  const rowVar = vars === 3 ? 'A' : 'AB';
  const colVar = vars === 3 ? 'BC' : 'CD';
  const cellIndex = (r: number, c: number) => (vars === 3 ? r : GRAY[r]) * 4 + GRAY[c];
  const loops = loopSegments(terms, vars);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full select-none overflow-visible"
      role="group"
      aria-label={
        vars === 3
          ? L('3 变量卡诺图', '3-variable Karnaugh map', '3 変数カルノー図', '3변수 카르노 맵')
          : L('4 变量卡诺图', '4-variable Karnaugh map', '4 変数カルノー図', '4변수 카르노 맵')
      }
    >
      {/* headers */}
      <text
        x={LEFT + gridW / 2}
        y={20}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill="rgba(12,26,38,0.62)"
        fontFamily={MONO}
        letterSpacing="0.14em"
      >
        {colVar}
      </text>
      <text x={16} y={TOP - 22} fontSize={12} fontWeight={700} fill="rgba(12,26,38,0.62)" fontFamily={MONO} letterSpacing="0.08em">
        {rowVar}
      </text>
      {colLabels.map((label, c) => (
        <text
          key={label}
          x={LEFT + c * (CELL + GAP) + CELL / 2}
          y={TOP - 20}
          textAnchor="middle"
          fontSize={13}
          fontWeight={700}
          fill="rgba(12,26,38,0.6)"
          fontFamily={MONO}
        >
          {label}
        </text>
      ))}
      {rowLabels.map((label, r) => (
        <text
          key={label}
          x={LEFT - 20}
          y={TOP + r * (CELL + GAP) + CELL / 2 + 4.5}
          textAnchor="end"
          fontSize={13}
          fontWeight={700}
          fill="rgba(12,26,38,0.6)"
          fontFamily={MONO}
        >
          {label}
        </text>
      ))}

      {/* axis frame */}
      <line x1={LEFT - 12} x2={LEFT + gridW + 2} y1={TOP - 8} y2={TOP - 8} stroke="rgba(12,26,38,0.16)" strokeWidth={1} />
      <line x1={LEFT - 12} x2={LEFT - 12} y1={TOP - 8} y2={TOP + gridH + 2} stroke="rgba(12,26,38,0.16)" strokeWidth={1} />

      {/* cells */}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const m = cellIndex(r, c);
          const v = cells[m];
          const x = LEFT + c * (CELL + GAP);
          const y = TOP + r * (CELL + GAP);
          const next = cycleValue(v);
          const fill = v === 1 ? '#e7ecfd' : v === 'X' ? '#fdf2d8' : '#fffdf8';
          const textColor = v === 1 ? '#273b9e' : v === 'X' ? '#a16207' : 'rgba(12,26,38,0.28)';
          return (
            <g
              key={m}
              role="button"
              tabIndex={0}
              aria-label={L(
                `m${m} 当前为 ${v}，点击切换为 ${next}`,
                `m${m} is ${v}; activate to change it to ${next}`,
                `m${m} は ${v}。押すと ${next} に変わります`,
                `m${m}는 ${v}입니다. 누르면 ${next}로 바뀝니다`,
              )}
              onClick={() => onCycle(m)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onCycle(m);
                }
              }}
              className="group cursor-pointer focus:outline-none"
            >
              <rect
                x={x}
                y={y}
                width={CELL}
                height={CELL}
                rx={16}
                fill={fill}
                stroke="rgba(12,26,38,0.12)"
                strokeWidth={1.2}
                className="transition-[filter,stroke] duration-150 group-hover:brightness-[0.97] group-hover:[stroke:rgba(12,26,38,0.44)] group-focus-visible:[stroke:#ee5b2b] group-focus-visible:[stroke-width:2.5]"
              />
              <text
                x={x + CELL / 2}
                y={y + CELL / 2 + 9}
                textAnchor="middle"
                fontSize={v === 'X' ? 25 : 27}
                fontWeight={700}
                fill={textColor}
                fontFamily={MONO}
              >
                {v === 'X' ? 'X' : v}
              </text>
              <text
                x={x + CELL - 11}
                y={y + CELL - 9}
                textAnchor="end"
                fontSize={9}
                fontWeight={600}
                fill="rgba(12,26,38,0.34)"
                fontFamily={MONO}
              >
                m{m}
              </text>
            </g>
          );
        }),
      )}

      {/* loops on top, click-through */}
      <g pointerEvents="none">
        {loops.map((s, i) => (
          <rect
            key={i}
            x={s.x}
            y={s.y}
            width={s.w}
            height={s.h}
            rx={20}
            fill={s.color}
            fillOpacity={0.07}
            stroke={s.color}
            strokeWidth={3.2}
          />
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Presets                                                             */
/* ------------------------------------------------------------------ */

function makeCells(on: number[], dc: number[]): CellValue[] {
  const cells: CellValue[] = Array.from({ length: 16 }, () => 0);
  on.forEach((m) => {
    cells[m] = 1;
  });
  dc.forEach((m) => {
    cells[m] = 'X';
  });
  return cells;
}

const PRESETS: { id: string; vars: VarCount; cells: CellValue[] }[] = [
  { id: 'ex1', vars: 3, cells: makeCells([0, 1, 2, 5, 6, 7], []) },
  { id: 'ex2', vars: 4, cells: makeCells([0, 1, 2, 3, 6, 8], [10, 11, 12, 13, 14, 15]) },
];

/* ------------------------------------------------------------------ */
/* Tool                                                                */
/* ------------------------------------------------------------------ */

export default function KMapTool() {
  const L = useL();
  const [vars, setVars] = useState<VarCount>(3);
  const [cells, setCells] = useState<CellValue[]>(() => [...PRESETS[0].cells]);

  const solution = useMemo(() => solveKMap(cells, vars), [cells, vars]);

  const activePreset = PRESETS.find((p) => p.vars === vars && p.cells.every((v, i) => v === cells[i]))?.id ?? null;
  const isClear = cells.every((v) => v === 0);

  const cycleCellAt = (m: number) => {
    setCells((prev) => {
      const next = [...prev];
      next[m] = cycleValue(next[m]);
      return next;
    });
  };

  const loadPreset = (p: (typeof PRESETS)[number]) => {
    setVars(p.vars);
    setCells([...p.cells]);
  };

  const clearAll = () => {
    setVars((v) => v);
    setCells(makeCells([], []));
  };

  const plainExpression = solution.noOnes ? '0' : solution.terms.map((t) => t.plain).join(' + ');
  const isConstantOne = !solution.noOnes && solution.terms.length === 1 && solution.terms[0].literals.length === 0;

  return (
    <div className="space-y-5">
      {/* toolbar */}
      <PanelCard className="p-4 sm:p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <CardLabel>{L('变量数', 'Variables', '変数', '변수 개수')}</CardLabel>
            <Segmented
              options={[
                { value: 3, label: L('3 变量 · A | BC', '3 vars · A | BC', '3 変数 · A | BC', '3변수 · A | BC') },
                { value: 4, label: L('4 变量 · AB | CD', '4 vars · AB | CD', '4 変数 · AB | CD', '4변수 · AB | CD') },
              ]}
              value={vars}
              onChange={(v) => setVars(v === 3 ? 3 : 4)}
            />
          </div>

          <div className="flex flex-wrap items-stretch gap-2">
            {PRESETS.map((p, i) => {
              const active = activePreset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => loadPreset(p)}
                  aria-pressed={active}
                  className={cn(
                    'flex flex-col items-start rounded-2xl border px-3.5 py-2 text-left transition-all active:scale-[0.98]',
                    active
                      ? 'border-ink bg-ink text-paper-50 shadow-sm'
                      : 'border-ink/12 bg-white/75 text-ink hover:border-ink/35',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[9px] font-bold uppercase tracking-[0.16em]',
                      active ? 'text-signal-light' : 'text-signal-dark',
                    )}
                  >
                    {i === 0
                      ? L('示例 1 · 3 变量', 'Example 1 · 3-var', '例 1 · 3 変数', '예시 1 · 3변수')
                      : L('示例 2 · 4 变量', 'Example 2 · 4-var', '例 2 · 4 変数', '예시 2 · 4변수')}
                  </span>
                  <span className="mt-0.5 font-mono text-[11.5px] font-bold">
                    {i === 0 ? 'A′B′ + AC + BC′' : 'Σm(0,1,2,3,6,8) + Σd(10–15)'}
                  </span>
                  <span className={cn('mt-0.5 font-mono text-[10px]', active ? 'text-paper/55' : 'text-ink/45')}>
                    {i === 0 ? 'Σm(0, 1, 2, 5, 6, 7)' : L('4 变量 + 无关项 X', '4 vars + don’t-cares X', '4 変数 + 無関係項 X', '4변수 + 무관항 X')}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={clearAll}
              aria-pressed={isClear}
              className={cn(
                'inline-flex items-center justify-center gap-1.5 rounded-2xl border px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.98]',
                isClear
                  ? 'border-ink bg-ink text-paper-50'
                  : 'border-ink/12 bg-white/75 text-ink/65 hover:border-ink/35 hover:text-ink',
              )}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {L('清空', 'Clear', 'クリア', '지우기')}
            </button>
          </div>
        </div>
      </PanelCard>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        {/* map */}
        <PanelCard>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardLabel tone="logic">
              {L('卡诺图 · 点击编辑', 'Karnaugh map · click to edit', 'カルノー図 · クリックで編集', '카르노 맵 · 클릭하여 편집')}
            </CardLabel>
            <span className="font-mono text-[10px] font-semibold text-ink/40">
              {vars === 3 ? 'A | BC · 00 01 11 10' : 'AB | CD · 00 01 11 10'}
            </span>
          </div>

          <div className="mx-auto mt-2 w-full max-w-[480px]">
            <KMapCanvas vars={vars} cells={cells} terms={solution.terms} onCycle={cycleCellAt} />
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-ink/55">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-md border border-logic/25 bg-[#e7ecfd]" />
              <Mono className="text-logic-dark">1</Mono>
              {L('必须覆盖', 'must cover', '被覆する', '반드시 포함')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-md border border-volt/30 bg-[#fdf2d8]" />
              <Mono className="text-[#a16207]">X</Mono>
              {L('无关项，可圈可不圈', 'don’t-care: loop it or skip it', '無関係項（囲んでも囲まなくても可）', '무관항(묶어도 되고 안 묶어도 됨)')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-md border border-ink/15 bg-white" />
              <Mono className="text-ink/40">0</Mono>
              {L('不能圈入', 'must stay out', '囲めない', '포함 불가')}
            </span>
          </div>

          <p className="mt-3 rounded-xl bg-ink/[0.04] px-3 py-2 text-center text-[11.5px] leading-relaxed text-ink/55">
            {L(
              '点击任意单元格循环 0 → 1 → X → 0；求解器会立刻重算最简与或式。',
              'Click any cell to cycle 0 → 1 → X → 0; the solver recomputes the minimal SOP instantly.',
              'セルをクリックすると 0 → 1 → X → 0 と循環し、最簡積和形を即座に再計算します。',
              '셀을 클릭하면 0 → 1 → X → 0으로 순환하고, 최소 곱의 합을 즉시 다시 계산합니다.',
            )}
          </p>
        </PanelCard>

        {/* result */}
        <PanelCard className="flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardLabel tone="signal">
              {L('最简与或式 · Minimal SOP', 'Minimal SOP · result', '最簡積和形 · 結果', '최소 곱의 합 · 결과')}
            </CardLabel>
            <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink/50">
              {vars === 3 ? L('3 变量', '3 variables', '3 変数', '3변수') : L('4 变量', '4 variables', '4 変数', '4변수')}
            </span>
          </div>

          {solution.noOnes ? (
            <div className="mt-4 rounded-2xl border border-[#b45309]/20 bg-[#fdf6e7] px-4 py-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#b45309]" aria-hidden="true" />
                <div>
                  <div className="font-display text-base font-bold text-ink">
                    {L('还没有 1 格，无法圈组', 'No 1-cells yet — nothing to loop', '1 のセルがないためループできません', '1인 셀이 없어 루프를 만들 수 없습니다')}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink/60">
                    {L(
                      '把至少一个单元格点成 1，求解器就会自动圈组并给出最简与或式。',
                      'Set at least one cell to 1 and the solver will loop it and produce the minimal SOP.',
                      '少なくとも 1 つのセルを 1 にすると、自動でループを作り最簡積和形を求めます。',
                      '셀을 하나 이상 1로 바꾸면 자동으로 루프를 만들어 최소 곱의 합을 구합니다.',
                    )}
                    {solution.dc.length > 0
                      ? L(
                          ' 只有无关项时 Y 并不唯一，这里先显示 Y = 0。',
                          ' With only don’t-cares, Y is not unique; Y = 0 is shown for now.',
                          ' 無関係項だけでは Y は一意に決まらないため、ここでは Y = 0 と表示します。',
                          ' 무관항만 있으면 Y가 유일하지 않으므로 우선 Y = 0으로 표시합니다.',
                        )
                      : ''}
                  </p>
                </div>
              </div>
              <div className="mt-4 font-mono text-2xl font-bold text-ink/65">Y = 0</div>
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-ink/10 bg-white/85 px-5 py-5">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-3" role="img" aria-label={`Y = ${plainExpression}`}>
                <span className="font-mono text-base font-semibold text-ink/40">Y =</span>
                <span className="inline-flex flex-wrap items-baseline gap-x-2 gap-y-2 font-display text-[1.65rem] font-bold leading-none tracking-tight sm:text-[2rem]">
                  {solution.terms.map((t, i) => (
                    <Fragment key={t.key || 'const'}>
                      {i > 0 && <span className="font-light text-ink/30">+</span>}
                      <span style={{ color: t.color }}>
                        <TermView literals={t.literals} />
                      </span>
                    </Fragment>
                  ))}
                </span>
              </div>
              {isConstantOne && (
                <p className="mt-3 text-xs leading-relaxed text-ink/55">
                  {L(
                    '所有格子（含 X）可以合成一个大圈，输出恒为 1。',
                    'Every cell (including X) merges into one big loop, so the output is constant 1.',
                    'すべてのセル（X を含む）が 1 つの大きなループにまとまり、出力は常に 1 です。',
                    '모든 칸(X 포함)이 하나의 큰 루프로 합쳐져 출력이 항상 1입니다.',
                  )}
                </p>
              )}
            </div>
          )}

          {/* Σm / Σd */}
          <div className="mt-4 rounded-2xl border border-ink/10 bg-white/70 px-4 py-3">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono text-[12.5px]">
              <span className="font-bold text-logic-dark">Σm</span>
              <span className={cn('break-words', solution.on.length ? 'text-ink/80' : 'text-ink/40')}>
                ({solution.on.length ? solution.on.join(', ') : '∅'})
              </span>
              {solution.on.length === 0 && <span className="font-sans text-[11px] text-ink/45">→ Y = 0</span>}
            </div>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-mono text-[12.5px]">
              <span className="font-bold text-volt-dark">Σd</span>
              <span className={cn('break-words', solution.dc.length ? 'text-ink/80' : 'text-ink/40')}>
                ({solution.dc.length ? solution.dc.join(', ') : '∅'})
              </span>
            </div>
          </div>

          {/* legend */}
          {solution.terms.length > 0 && (
            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardLabel>{L('圈组与乘积项', 'Loops & product terms', 'ループと積項', '루프와 곱항')}</CardLabel>
                <span className="font-mono text-[10px] font-semibold text-ink/45">
                  {`${solution.terms.length} ${L('项', 'terms', '項', '항')} · ${solution.literalCount} ${L('字面量', 'literals', 'リテラル', '리터럴')}`}
                  {solution.usesDc ? L(' · 已借用 X', ' · uses X', ' · X を活用', ' · X 활용') : ''}
                </span>
              </div>
              <ul className="mt-2.5 space-y-2">
                {solution.terms.map((t) => (
                  <li
                    key={t.key || 'const'}
                    className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-ink/10 bg-white/75 px-3.5 py-2"
                  >
                    <span className="inline-flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full" style={{ background: t.color }} />
                      <span className="font-display text-[17px] font-bold leading-none" style={{ color: t.color }}>
                        <TermView literals={t.literals} />
                      </span>
                    </span>
                    <span className="h-4 w-px bg-ink/10" aria-hidden="true" />
                    <span className="font-mono text-[11px] text-ink/50">{t.covers.map((m) => `m${m}`).join(' · ')}</span>
                    <span className="ml-auto font-mono text-[10px] font-semibold uppercase tracking-wider text-ink/35">
                      {t.literals.length === 0
                        ? L('常量 1', 'constant 1', '定数 1', '상수 1')
                        : `${t.literals.length} ${L('个字面量', 'literals', 'リテラル', '리터럴')}`}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] leading-relaxed text-ink/45">
                {L(
                  '颜色与左侧 K 图上的圆角圈一一对应；圈越大，乘积项的字面量越少。',
                  'Each colour matches a rounded loop on the K-map; bigger loops mean fewer literals.',
                  '色は左の K 図の角丸ループに対応します。ループが大きいほどリテラルが減ります。',
                  '색상은 왼쪽 K 맵의 둥근 루프와 하나씩 대응합니다. 루프가 클수록 리터럴이 적어집니다.',
                )}
              </p>
            </div>
          )}
        </PanelCard>
      </div>

      <QuickRules
        items={[
          <>
            <RuleStrong>{L('卡诺图顺序', 'K-map order', 'カルノー図の並び', '카르노 맵 순서')}</RuleStrong>
            {L('：行与列都按 ', ': rows and columns follow ', '：行も列も ', ': 행과 열 모두 ')}
            <Mono>00 → 01 → 11 → 10</Mono>
            {L(
              '（格雷码）排列，相邻格（含上下、左右回绕）只差 1 位。',
              ' (Gray code), so neighbours — including wrap-around — differ by one bit.',
              '（グレイコード）順。上下・左右の端どうしも隣接し、1 ビットだけ異なります。',
              '(그레이 코드) 순이며, 위아래·좌우 끝도 이웃으로 1비트만 다릅니다.',
            )}
          </>,
          <>
            <RuleStrong>{L('每个圈', 'Every loop', '各ループ', '모든 루프')}</RuleStrong>
            {L(
              '必须是 1、2、4、8、16 个格组成的矩形（可跨边回绕）；圈越大，乘积项的字面量越少。',
              ' must be a rectangle of 1, 2, 4, 8, or 16 cells (wrap-around allowed); larger loops mean fewer literals.',
              ' は 1・2・4・8・16 セルの矩形（端の回り込み可）。大きいほど積項のリテラルが少なくなります。',
              '은 1, 2, 4, 8, 16칸의 직사각형(가장자리 연결 허용)이어야 하며, 클수록 리터럴이 적어집니다.',
            )}
          </>,
          <>
            <RuleStrong>{L('每个 1', 'Every 1', 'すべての 1', '모든 1')}</RuleStrong>
            {L(
              ' 至少被圈一次，同一个圈可以重复使用；无关项 X 可圈可不圈，只用来把圈画大。',
              ' must be covered at least once, and loops may overlap; don’t-care X cells are optional and only help enlarge loops.',
              ' を少なくとも 1 回は囲み、同じセルを重複して使えます。無関係項 X は囲んでも囲まなくてもよく、ループを大きくするためだけに使います。',
              '은 적어도 한 번 덮어야 하며, 같은 칸을 여러 루프에 쓸 수 있습니다. 무관항 X는 루프를 키울 때만 선택적으로 사용합니다.',
            )}
          </>,
          <>
            <RuleStrong>{L('最简标准', 'Minimal means', '最簡の基準', '최소화 기준')}</RuleStrong>
            {L(
              '：先让乘积项个数最少，再让总字面量最少；只有一种圈法的 1 对应本质蕴含项，优先圈它。',
              ': fewest product terms first, then fewest total literals; start with essential prime implicants — 1s that fit only one loop.',
              '：まず積項の数、次にリテラル総数。まず「その 1 を囲めるループが 1 つだけ」の必須素項を選びます。',
              ': 곱항 수를 먼저, 총 리터럴 수를 다음으로 줄입니다. 1을 덮는 루프가 하나뿐인 필수 주임플리컨트부터 잡습니다.',
            )}
          </>,
        ]}
      />
    </div>
  );
}
