/* ------------------------------------------------------------------ */
/* Pure digital-logic helpers shared by the Logic Lab tools.          */
/*   • number-base / code conversions                                 */
/*   • Quine–McCluskey minimal SOP with exact minimum cover           */
/*   • K-map geometry helpers (Gray-order grid + cyclic loop rects)   */
/* ------------------------------------------------------------------ */

export type CellVal = 0 | 1 | 'X';
export type VarCount = 3 | 4;

/** Gray code of n: g = n ^ (n >> 1). */
export function grayCode(n: number): number {
  return (n ^ (n >> 1)) >>> 0;
}

/** Fixed-width binary string (MSB first). */
export function bin(n: number, width: number): string {
  return (n >>> 0).toString(2).padStart(width, '0').slice(-width);
}

/** Split a decimal number into its digits (at least one digit). */
export function decimalDigits(n: number): number[] {
  return String(Math.max(0, Math.trunc(n))).split('').map((d) => Number(d));
}

/** 8421 BCD: one 4-bit group per decimal digit. */
export function bcd8421(n: number): string[] {
  return decimalDigits(n).map((d) => bin(d, 4));
}

/** Excess-3: each decimal digit + 3, encoded in 4-bit BCD. */
export function excess3(n: number): string[] {
  return decimalDigits(n).map((d) => bin(d + 3, 4));
}

export function toTwosComplement(n: number): string {
  return bin((256 - n) & 0xff, 8);
}

/* ----------------------------- K-map grid ----------------------------- */

/** Gray-code order used for K-map rows and columns. */
export const GRAY_ORDER = [0, 1, 3, 2] as const;
export const VARS = ['A', 'B', 'C', 'D'] as const;

/** Minterm index shown at grid position (row, col). */
export function cellMinterm(vars: VarCount, row: number, col: number): number {
  const colVal = GRAY_ORDER[col];
  if (vars === 3) return (row << 2) | colVal;
  return (GRAY_ORDER[row] << 2) | colVal;
}

export interface KmapAxes {
  rowVars: string;
  colVars: string;
  rows: string[];
  cols: string[];
}

export function kmapAxes(vars: VarCount): KmapAxes {
  const gray = GRAY_ORDER.map((v) => bin(v, 2));
  if (vars === 3) {
    return { rowVars: 'A', colVars: 'BC', rows: ['0', '1'], cols: gray };
  }
  return { rowVars: 'AB', colVars: 'CD', rows: gray, cols: gray };
}

/* --------------------------- Quine–McCluskey -------------------------- */

export interface KmapTerm {
  /** Base minterm with omitted (dashed) bit positions cleared. */
  value: number;
  /** Bit i = 1 means that variable is absent from the product term. */
  mask: number;
  /** Every minterm covered by this implicant (absolute indices, ascending). */
  cells: number[];
  /** On-set minterms covered by this implicant. */
  onCells: number[];
  literals: number;
  label: string;
}

export interface KmapSolution {
  vars: VarCount;
  terms: KmapTerm[];
  /** Pretty sum-of-products, e.g. "A′B′ + AC + BC′"; "0" / "1" when constant. */
  expression: string;
  ones: number[];
  zeros: number[];
  dcs: number[];
  /** True when every 1 is covered and no 0 is covered. */
  valid: boolean;
}

interface Cube {
  value: number;
  mask: number;
}

function cubeKey(c: Cube): string {
  return `${c.value}:${c.mask}`;
}

function cubeCells(c: Cube, vars: VarCount): number[] {
  const out: number[] = [];
  const total = 1 << vars;
  for (let m = 0; m < total; m++) {
    if ((m & ~c.mask) === c.value) out.push(m);
  }
  return out;
}

/** Product-term label such as A′B′ (prime symbol U+2032). */
export function implicantLabel(c: Cube, vars: VarCount): string {
  const names = VARS.slice(0, vars);
  let label = '';
  for (let i = 0; i < vars; i++) {
    const bit = 1 << (vars - 1 - i);
    if (c.mask & bit) continue;
    label += names[i] + (c.value & bit ? '' : '′');
  }
  return label === '' ? '1' : label;
}

/**
 * Literal pattern of a cube for tie-breaking: 0 = complemented literal,
 * 1 = true literal, 2 = omitted variable. Earlier variables weigh more.
 */
function literalPattern(c: Cube, vars: VarCount): number[] {
  const out: number[] = [];
  for (let i = 0; i < vars; i++) {
    const bit = 1 << (vars - 1 - i);
    out.push(c.mask & bit ? 2 : c.value & bit ? 1 : 0);
  }
  return out;
}

function compareNumberArrays(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return a.length - b.length;
}

/** All prime implicants that cover at least one on-set minterm. */
function primeImplicants(vars: VarCount, onSet: Set<number>, dcSet: Set<number>): Cube[] {
  const start = [...onSet, ...dcSet].sort((a, b) => a - b);
  let current: Cube[] = start.map((m) => ({ value: m, mask: 0 }));
  const primes: Cube[] = [];
  const fullMask = (1 << vars) - 1;

  while (current.length > 0) {
    const used = new Set<number>();
    const nextMap = new Map<string, Cube>();
    for (let i = 0; i < current.length; i++) {
      for (let j = i + 1; j < current.length; j++) {
        const a = current[i];
        const b = current[j];
        if (a.mask !== b.mask) continue;
        // value has omitted bits cleared, so both cubes agree on fixed bits.
        const diff = (a.value ^ b.value) & ~a.mask & fullMask;
        if (diff === 0 || (diff & (diff - 1)) !== 0) continue;
        const merged: Cube = { value: a.value & ~diff, mask: a.mask | diff };
        used.add(i);
        used.add(j);
        nextMap.set(cubeKey(merged), merged);
      }
    }
    for (let i = 0; i < current.length; i++) {
      if (!used.has(i)) primes.push(current[i]);
    }
    current = [...nextMap.values()];
  }

  return primes.filter((p) => cubeCells(p, vars).some((m) => onSet.has(m)));
}

/**
 * Exact minimum SOP: fewest product terms, then fewest literals, then a
 * deterministic lexicographic tie-break on the sorted covered-cell lists.
 */
export function solveKmap(vars: VarCount, cells: CellVal[]): KmapSolution {
  const total = 1 << vars;
  const ones: number[] = [];
  const zeros: number[] = [];
  const dcs: number[] = [];
  for (let m = 0; m < total; m++) {
    const v = cells[m] ?? 0;
    if (v === 1) ones.push(m);
    else if (v === 'X') dcs.push(m);
    else zeros.push(m);
  }

  const onSet = new Set(ones);
  const dcSet = new Set(dcs);

  if (ones.length === 0) {
    return {
      vars,
      terms: [],
      expression: '0',
      ones,
      zeros,
      dcs,
      valid: true,
    };
  }

  const primes = primeImplicants(vars, onSet, dcSet);

  const onIndex = new Map<number, number>();
  ones.forEach((m, i) => onIndex.set(m, i));
  const nOn = ones.length;
  const fullOnCover = nOn === 32 ? -1 : (1 << nOn) - 1;

  interface PiInfo {
    cube: Cube;
    cells: number[];
    onCells: number[];
    cover: number;
    literals: number;
    label: string;
    pattern: number[];
  }

  const pis: PiInfo[] = primes.map((cube) => {
    const cellsOfCube = cubeCells(cube, vars);
    const onCells = cellsOfCube.filter((m) => onSet.has(m));
    let cover = 0;
    for (const m of onCells) cover |= 1 << onIndex.get(m)!;
    return {
      cube,
      cells: cellsOfCube,
      onCells,
      cover,
      literals: vars - popcount(cube.mask),
      label: implicantLabel(cube, vars),
      pattern: literalPattern(cube, vars),
    };
  });

  // Stable ordering: PIs sorted by literal pattern (A-complemented first…).
  pis.sort((a, b) => compareNumberArrays(a.pattern, b.pattern));

  const coverers: number[][] = Array.from({ length: nOn }, () => []);
  pis.forEach((p, idx) => {
    for (let i = 0; i < nOn; i++) {
      if (p.cover & (1 << i)) coverers[i].push(idx);
    }
  });

  /** Order a cover's PI indices by their literal patterns. */
  const sortCover = (cover: number[]): number[] =>
    [...cover].sort((a, b) => compareNumberArrays(pis[a].pattern, pis[b].pattern));

  const betterCover = (cand: number[], cur: number[]): boolean => {
    if (cand.length !== cur.length) return cand.length < cur.length;
    const litCand = cand.reduce((s, i) => s + pis[i].literals, 0);
    const litCur = cur.reduce((s, i) => s + pis[i].literals, 0);
    if (litCand !== litCur) return litCand < litCur;
    for (let k = 0; k < cand.length; k++) {
      const cmp = compareNumberArrays(pis[cand[k]].pattern, pis[cur[k]].pattern);
      if (cmp !== 0) return cmp < 0;
    }
    return false;
  };

  const memo = new Map<number, number[]>();
  const solve = (uncovered: number): number[] => {
    if (uncovered === 0) return [];
    const cached = memo.get(uncovered);
    if (cached) return cached;

    // Branch on the uncovered 1 with the fewest covering prime implicants.
    let pick = -1;
    let fewest = Number.POSITIVE_INFINITY;
    for (let i = 0; i < nOn; i++) {
      if (!(uncovered & (1 << i))) continue;
      const count = coverers[i].length;
      if (count < fewest) {
        fewest = count;
        pick = i;
      }
    }

    let best: number[] | null = null;
    for (const pi of coverers[pick]) {
      const rest = solve(uncovered & ~pis[pi].cover);
      const cand = sortCover([...rest, pi]);
      if (!best || betterCover(cand, best)) best = cand;
    }
    const result = best ?? [];
    memo.set(uncovered, result);
    return result;
  };

  const chosen = solve(fullOnCover);

  let terms: KmapTerm[] = chosen.map((idx) => {
    const p = pis[idx];
    return {
      value: p.cube.value,
      mask: p.cube.mask,
      cells: p.cells,
      onCells: p.onCells,
      literals: p.literals,
      label: p.label,
    };
  });

  // Keep the pattern order chosen by the solver (e.g. A′B′ + AC + BC′).
  terms = terms.sort((a, b) =>
    compareNumberArrays(literalPattern(a, vars), literalPattern(b, vars)),
  );

  // Verify the cover against every grid cell.
  let valid = true;
  for (let m = 0; m < total; m++) {
    const v = cells[m] ?? 0;
    const evaluated = terms.some((t) => (m & ~t.mask) === t.value);
    if (v === 1 && !evaluated) valid = false;
    if (v === 0 && evaluated) valid = false;
  }
  // Also make sure every 1 is covered by the chosen terms.
  const covered = new Set<number>();
  for (const t of terms) t.onCells.forEach((m) => covered.add(m));
  if (covered.size !== ones.length) valid = false;

  const expression = terms.map((t) => t.label).join(' + ');

  return { vars, terms, expression, ones, zeros, dcs, valid };
}

function popcount(n: number): number {
  let count = 0;
  let v = n;
  while (v) {
    v &= v - 1;
    count++;
  }
  return count;
}

/* --------------------------- Loop rectangles -------------------------- */

export interface LoopRect {
  r0: number;
  c0: number;
  rows: number;
  cols: number;
}

function cyclicIntervals(set: Set<number>, count: number): { start: number; len: number }[] {
  const len = set.size;
  if (len === 0) return [];
  if (len === count) return [{ start: 0, len: count }];
  let start = -1;
  for (const v of set) {
    if (!set.has((v - 1 + count) % count)) {
      start = v;
      break;
    }
  }
  if (start < 0) return [{ start: 0, len: count }];
  const end = start + len - 1;
  if (end < count) return [{ start, len }];
  return [
    { start, len: count - start },
    { start: 0, len: end - count + 1 },
  ];
}

/**
 * Rectangles (in K-map grid coordinates) covering a cube's cells, split at
 * the map edges when the group wraps around top/bottom or left/right.
 */
export function loopRects(vars: VarCount, cells: number[]): LoopRect[] {
  const rowCount = vars === 4 ? 4 : 2;
  const colCount = 4;
  const cellSet = new Set(cells);
  const rowSet = new Set<number>();
  const colSet = new Set<number>();

  for (let r = 0; r < rowCount; r++) {
    for (let c = 0; c < colCount; c++) {
      if (cellSet.has(cellMinterm(vars, r, c))) {
        rowSet.add(r);
        colSet.add(c);
      }
    }
  }

  const rowInts = cyclicIntervals(rowSet, rowCount);
  const colInts = cyclicIntervals(colSet, colCount);
  const rects: LoopRect[] = [];
  for (const ri of rowInts) {
    for (const ci of colInts) {
      rects.push({ r0: ri.start, c0: ci.start, rows: ri.len, cols: ci.len });
    }
  }
  return rects;
}

/* ------------------------- Canonical-form helpers --------------------- */

/** Literal product for minterm m, e.g. m=2 (010) → A′BC′. */
export function mintermLiterals(m: number, vars: VarCount): string {
  const names = VARS.slice(0, vars);
  let out = '';
  for (let i = 0; i < vars; i++) {
    const bit = 1 << (vars - 1 - i);
    out += names[i] + (m & bit ? '' : '′');
  }
  return out;
}

/** Maxterm sum for index m, e.g. m=2 (010) → (A+B′+C). */
export function maxtermClause(m: number, vars: VarCount): string {
  const names = VARS.slice(0, vars);
  let out = '';
  for (let i = 0; i < vars; i++) {
    const bit = 1 << (vars - 1 - i);
    out += names[i] + (m & bit ? '′' : '');
  }
  return `(${out})`;
}

export function mintermList(indices: number[]): string {
  return indices.join(',');
}

/* ------------------------------- Presets ------------------------------ */

function cellsFrom(vars: VarCount, ones: number[], dcs: number[] = []): CellVal[] {
  const out: CellVal[] = Array.from({ length: 1 << vars }, () => 0 as CellVal);
  for (const m of ones) out[m] = 1;
  for (const m of dcs) out[m] = 'X';
  return out;
}

export interface KmapPreset {
  id: 'three' | 'four';
  vars: VarCount;
  ones: number[];
  dcs: number[];
  cells: CellVal[];
}

export const KMAP_PRESETS: KmapPreset[] = [
  {
    id: 'three',
    vars: 3,
    ones: [0, 1, 2, 5, 6, 7],
    dcs: [],
    cells: cellsFrom(3, [0, 1, 2, 5, 6, 7]),
  },
  {
    id: 'four',
    vars: 4,
    ones: [0, 1, 2, 3, 6, 8],
    dcs: [10, 11, 12, 13, 14, 15],
    cells: cellsFrom(4, [0, 1, 2, 3, 6, 8], [10, 11, 12, 13, 14, 15]),
  },
];

export const KMAP_COLORS = [
  '#ee5b2b',
  '#0b7d79',
  '#3d5bd9',
  '#a56f0b',
  '#8b3fd9',
  '#be185d',
  '#0e7490',
  '#4d7c0f',
];

export function formatIndexList(indices: number[]): string {
  return indices.join(', ');
}
