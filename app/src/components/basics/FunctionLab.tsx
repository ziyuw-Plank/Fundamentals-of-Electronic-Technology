import { useMemo, useState } from 'react';
import { Braces, ListChecks, Sigma, Sparkles } from 'lucide-react';
import { useL } from '../../i18n/LanguageContext';
import { cn } from '../../lib/utils';
import { maxtermClause, mintermLiterals, type CellVal } from './logicCore';
import { ExamTip, PanelLabel, ToolHeading } from './labKit';

const PARITY: CellVal[] = [0, 1, 1, 0, 1, 0, 0, 1];
const MAJORITY: CellVal[] = [0, 0, 0, 1, 0, 1, 1, 1];
const CLEAR: CellVal[] = [0, 0, 0, 0, 0, 0, 0, 0];

const ROWS = [0, 1, 2, 3, 4, 5, 6, 7];

function bitsOf(m: number): [number, number, number] {
  return [(m >> 2) & 1, (m >> 1) & 1, m & 1];
}

const NEXT_VAL: Record<string, CellVal> = { '0': 1, '1': 'X', X: 0 };

export default function FunctionLab() {
  const L = useL();
  const [cells, setCells] = useState<CellVal[]>(() => [...PARITY]);
  const [inA, setInA] = useState(1);
  const [inB, setInB] = useState(0);
  const [inC, setInC] = useState(1);

  const ones = useMemo(() => cells.flatMap((v, i) => (v === 1 ? [i] : [])), [cells]);
  const zeros = useMemo(() => cells.flatMap((v, i) => (v === 0 ? [i] : [])), [cells]);
  const dcs = useMemo(() => cells.flatMap((v, i) => (v === 'X' ? [i] : [])), [cells]);
  // POS indices are the complement of Σm: X rows are counted as 0.
  const maxterms = useMemo(() => cells.flatMap((v, i) => (v !== 1 ? [i] : [])), [cells]);

  const sopExpanded = ones.length ? ones.map((m) => mintermLiterals(m, 3)).join(' + ') : '0';
  const posExpanded = maxterms.length ? maxterms.map((m) => maxtermClause(m, 3)).join('') : '1';

  const activeRow = (inA << 2) | (inB << 1) | inC;
  const rawCell = cells[activeRow] ?? 0;
  const out = rawCell === 1 ? 1 : 0;
  const isX = rawCell === 'X';

  const cycleRow = (m: number) => {
    setCells((prev) => prev.map((v, i) => (i === m ? NEXT_VAL[v] ?? 0 : v)));
  };

  const inputs: { name: string; value: number; set: (v: number) => void }[] = [
    { name: 'A', value: inA, set: setInA },
    { name: 'B', value: inB, set: setInB },
    { name: 'C', value: inC, set: setInC },
  ];

  const presets: { id: string; label: string; cells: CellVal[] }[] = [
    { id: 'parity', label: L('奇校验 A⊕B⊕C', 'Odd parity A⊕B⊕C', '奇数パリティ A⊕B⊕C', '홀수 패리티 A⊕B⊕C'), cells: PARITY },
    { id: 'majority', label: L('多数表决', 'Majority vote', '多数決', '다수결'), cells: MAJORITY },
    { id: 'clear', label: L('清零', 'Clear', 'クリア', '지우기'), cells: CLEAR },
  ];

  const isPreset = (list: CellVal[]) => cells.every((v, i) => v === list[i]);

  return (
    <div className="space-y-5">
      <ToolHeading
        index="03"
        icon={<ListChecks className="h-6 w-6" aria-hidden="true" />}
        title={L('逻辑函数与最小项', 'Functions & Minterms', '論理関数と最小項', '논리 함수와 최소항')}
        desc={L(
          '点击真值表的 Y 列循环 0 → 1 → X，实时写出标准与或式 Σm 和标准或与式 ΠM；再用 A、B、C 开关改变输入，看函数值怎样被某一行唯一决定。',
          'Flip each Y entry through 0 → 1 → X to build the canonical SOP Σm and POS ΠM live. Then toggle A, B, and C to see how one truth-table row fixes the output.',
          '真理値表の Y を 0 → 1 → X と循環させると、標準積和形 Σm と標準和積形 ΠM が即座に更新されます。A・B・C を切り替えて、入力がある 1 行で出力が決まることを確かめましょう。',
          '진리표의 Y를 0 → 1 → X로 순환시키면 표준 곱의 합 Σm과 표준 합의 곱 ΠM이 즉시 만들어집니다. 이어서 A, B, C를 바꾸어 입력 한 행이 출력을 결정하는 모습을 확인하세요.',
        )}
      />

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Live evaluation */}
        <section className="relative overflow-hidden rounded-2xl border border-ink/10 bg-ink p-4 text-paper-50 shadow-card sm:p-5 lg:col-span-5">
          <div className="blueprint-fine pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between gap-2">
              <span className="eyebrow-light">
                <Sparkles className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                {L('实时求值', 'Live evaluation', 'リアルタイム評価', '실시간 평가')}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-current-light/30 bg-current/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-current-light">
                <span className="h-1.5 w-1.5 rounded-full bg-current-light" aria-hidden="true" />
                Y
              </span>
            </div>

            <p className="mt-2.5 text-[12.5px] leading-relaxed text-paper/60">
              {L('点击输入位切换 0 / 1，输出立即跟随真值表变化。', 'Tap an input bit to switch 0 / 1; the output follows the truth table at once.', '入力ビットを押して 0 / 1 を切り替えると、出力はすぐ真理値表に従います。', '입력 비트를 눌러 0 / 1을 바꾸면 출력이 곧바로 진리표를 따릅니다.')}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {inputs.map((inp) => (
                <button
                  key={inp.name}
                  type="button"
                  onClick={() => inp.set(inp.value ? 0 : 1)}
                  aria-pressed={inp.value === 1}
                  aria-label={L(`输入 ${inp.name} 当前为 ${inp.value}，点击切换`, `Input ${inp.name} is ${inp.value}. Activate to toggle.`, `入力 ${inp.name} は現在 ${inp.value}。押して切り替え。`, `입력 ${inp.name}은 현재 ${inp.value}. 눌러서 전환.`)}
                  className={cn(
                    'flex flex-col items-center gap-1 rounded-2xl border px-2 py-2.5 transition-all active:scale-95',
                    inp.value === 1
                      ? 'border-white/25 bg-paper-50 text-ink shadow-[0_10px_24px_-12px_rgba(244,240,230,0.75)]'
                      : 'border-white/12 bg-white/[0.05] text-paper/55 hover:border-white/30 hover:text-paper/85',
                  )}
                >
                  <span className={cn('font-mono text-[10px] font-bold uppercase tracking-[0.18em]', inp.value === 1 ? 'text-ink/45' : 'text-paper/40')}>
                    {inp.name}
                  </span>
                  <span className="font-mono text-[26px] font-bold leading-none">{inp.value}</span>
                  <span
                    className={cn(
                      'mt-0.5 h-1 w-7 rounded-full',
                      inp.value === 1 ? 'bg-signal' : 'bg-white/15',
                    )}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-3">
              <div className="min-w-0">
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-paper/45">
                  {L('当前输入行', 'Selected row', '選択中の行', '선택한 행')}
                </div>
                <div className="mt-1 font-mono text-[15px] font-bold tracking-wide">
                  m{activeRow}
                  <span className="ml-2 font-normal text-paper/45">=</span>
                  <span className="ml-2 text-signal-light">A={inA} B={inB} C={inC}</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="font-display text-lg font-semibold text-paper/55">Y =</span>
                <span
                  aria-live="polite"
                  className={cn(
                    'flex h-12 w-14 items-center justify-center rounded-xl font-mono text-[28px] font-bold leading-none transition-colors',
                    out === 1
                      ? 'bg-logic text-white shadow-[0_10px_24px_-10px_rgba(61,91,217,0.95)]'
                      : 'border border-white/15 bg-white/[0.07] text-paper/70',
                  )}
                >
                  {out}
                </span>
              </div>
            </div>

            {isX ? (
              <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-volt/35 bg-volt/15 px-3 py-2 text-[11.5px] leading-relaxed text-volt-light">
                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-md bg-volt/25 font-mono text-[9px] font-bold text-volt-light">
                  X
                </span>
                <span>
                  {L(
                    `第 ${activeRow} 行标为 X：实时求值时按 0 处理，所以 Y = 0；在卡诺图里它可以当作 0 或 1 来化简。`,
                    `Row ${activeRow} is marked X: live evaluation treats it as 0, so Y = 0. In a Karnaugh map it may act as either 0 or 1.`,
                    `行 ${activeRow} は X：リアルタイム評価では 0 として扱うため Y = 0。カルノー図では 0 としても 1 としても使えます。`,
                    `${activeRow}번 행은 X입니다. 실시간 평가에서는 0으로 처리하므로 Y = 0이며, 카르노 맵에서는 0이나 1 어느 쪽으로도 쓸 수 있습니다.`,
                  )}
                </span>
              </div>
            ) : (
              <p className="mt-2.5 text-[11.5px] leading-relaxed text-paper/50">
                {L(
                  '真值表完全决定逻辑函数：输入 A、B、C 一旦确定，就只查表中的一行，输出 Y 唯一确定。',
                  'A truth table defines the function completely: once A, B, and C are fixed, exactly one row is read and Y is fixed.',
                  '真理値表は関数を完全に定めます。A・B・C が決まれば 1 行だけを参照し、Y は一意に決まります。',
                  '진리표는 함수를 완전히 정의합니다. A, B, C가 정해지면 단 한 행만 읽어 Y가 유일하게 결정됩니다.',
                )}
              </p>
            )}

            <div className="mt-auto grid grid-cols-3 gap-2 pt-4">
              {[
                { label: L('1 的个数', 'Ones', '1 の数', '1의 개수'), value: ones.length, cls: 'text-logic-light' },
                { label: L('0 的个数', 'Zeros', '0 の数', '0의 개수'), value: zeros.length, cls: 'text-paper/75' },
                { label: L('无关项 X', 'Don\u2019t-cares', 'ドントケア X', '무관항 X'), value: dcs.length, cls: 'text-volt-light' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2">
                  <div className="text-[9.5px] font-semibold uppercase tracking-wider text-paper/45">{s.label}</div>
                  <div className={cn('mt-0.5 font-mono text-lg font-bold leading-none', s.cls)}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Truth table */}
        <section className="flex flex-col rounded-2xl border border-ink/10 bg-[#fbfaf6] p-4 sm:p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <PanelLabel>{L('3 变量真值表', '3-variable truth table', '3 変数の真理値表', '3변수 진리표')}</PanelLabel>
            <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-ink/55">
              {L('点击 Y 列循环 0 → 1 → X', 'Click a Y cell to cycle 0 → 1 → X', 'Y 列を押して 0 → 1 → X', 'Y 칸을 눌러 0 → 1 → X')}
            </span>
          </div>

          <div className="mt-3 overflow-hidden rounded-xl border border-ink/10 bg-white/75">
            <table className="w-full border-collapse text-center">
              <caption className="sr-only">
                {L('3 变量真值表，点击 Y 切换取值', 'Three-variable truth table. Activate a Y cell to cycle its value.', '3 変数の真理値表。Y を押して値を切り替えます。', '3변수 진리표. Y 칸을 눌러 값을 전환합니다.')}
              </caption>
              <thead>
                <tr className="border-b border-ink/10 bg-paper-100/70 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink/45">
                  <th scope="col" className="px-2 py-2.5 font-semibold">m</th>
                  <th scope="col" className="px-2 py-2.5">A</th>
                  <th scope="col" className="px-2 py-2.5">B</th>
                  <th scope="col" className="px-2 py-2.5">C</th>
                  <th scope="col" className="px-3 py-2.5 text-ink/65">Y</th>
                  <th scope="col" className="hidden px-3 py-2.5 text-left font-sans text-[10px] normal-case tracking-normal text-ink/40 sm:table-cell">
                    {L('最小项 / 最大项', 'Minterm / Maxterm', '最小項 / 最大項', '최소항 / 최대항')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((m) => {
                  const [a, b, c] = bitsOf(m);
                  const v = cells[m] ?? 0;
                  const active = m === activeRow;
                  return (
                    <tr
                      key={m}
                      className={cn(
                        'border-b border-ink/[0.06] transition-colors last:border-b-0',
                        active ? 'bg-signal/[0.075]' : 'hover:bg-ink/[0.025]',
                      )}
                    >
                      <td className="px-2 py-1.5 font-mono text-xs font-semibold text-ink/45">
                        <span className="inline-flex items-center gap-1.5">
                          {active ? <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" /> : null}
                          {m}
                        </span>
                      </td>
                      {[a, b, c].map((bit, idx) => (
                        <td key={idx} className={cn('px-2 py-1.5 font-mono text-[15px] font-bold', bit ? 'text-ink' : 'text-ink/30')}>
                          {bit}
                        </td>
                      ))}
                      <td className="px-3 py-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            cycleRow(m);
                          }}
                          aria-label={L(
                            `第 ${m} 行输出当前为 ${v === 'X' ? 'X' : v}，点击切换`,
                            `Output of row ${m} is ${v === 'X' ? 'X' : v}. Activate to cycle.`,
                            `行 ${m} の出力は現在 ${v === 'X' ? 'X' : v}。押して切り替え。`,
                            `${m}번 행 출력은 현재 ${v === 'X' ? 'X' : v}. 눌러서 전환.`,
                          )}
                          className={cn(
                            'inline-flex h-8 w-12 items-center justify-center rounded-lg border font-mono text-[16px] font-bold leading-none transition-all active:scale-95',
                            v === 1
                              ? 'border-transparent bg-logic text-white shadow-[0_6px_14px_-6px_rgba(61,91,217,0.85)]'
                              : v === 'X'
                                ? 'border-volt/45 bg-volt-soft text-volt-dark'
                                : 'border-ink/12 bg-white text-ink/40 hover:border-ink/30 hover:text-ink/70',
                          )}
                        >
                          {v}
                        </button>
                      </td>
                      <td className="hidden px-3 py-1.5 text-left font-mono text-[11.5px] text-ink/45 sm:table-cell">
                        {v === 1 ? (
                          <span className="text-logic-dark">{mintermLiterals(m, 3)} <span className="text-ink/35">= m{m}</span></span>
                        ) : v === 0 ? (
                          <span>{maxtermClause(m, 3)} <span className="text-ink/35">= M{m}</span></span>
                        ) : (
                          <span className="text-volt-dark">X <span className="text-ink/35">· m{m} / M{m}</span></span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
              {L('快捷填入', 'Fill', 'プリセット', '빠른 입력')}
            </span>
            {presets.map((p) => {
              const active = isPreset(p.cells);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCells([...p.cells])}
                  aria-pressed={active}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-all',
                    active
                      ? 'border-ink bg-ink text-paper-50 shadow-sm'
                      : 'border-ink/12 bg-white/70 text-ink/60 hover:border-ink/30 hover:text-ink',
                  )}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <p className="mt-3 border-t border-ink/10 pt-3 text-[11.5px] leading-relaxed text-ink/50">
            {L(
              '输入位高亮对应当前选择的行；Y 列按 0 → 1 → X 循环，修改任意一行都会立刻改写下面的标准式。',
              'The highlighted inputs mark the selected row. Y cycles 0 → 1 → X, and editing any row rewrites both canonical forms below instantly.',
              '入力ビットのハイライトは選択中の行を示します。Y は 0 → 1 → X と循環し、どの行を変えても下の標準形がすぐ書き換わります。',
              '입력 비트 강조는 현재 선택한 행을 나타냅니다. Y는 0 → 1 → X로 순환하며, 어느 행을 바꾸든 아래 표준형이 즉시 다시 쓰입니다.',
            )}
          </p>
        </section>
      </div>

      {/* Canonical forms */}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="flex flex-col rounded-2xl border border-ink/10 bg-paper-50 p-4 shadow-card sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-logic-dark">
              <Sigma className="h-3.5 w-3.5" aria-hidden="true" />
              {L('标准与或式 · 最小项之和', 'Canonical SOP · sum of minterms', '標準積和形・最小項の和', '표준 곱의 합 · 최소항의 합')}
            </span>
            <span className="rounded-full border border-logic/20 bg-logic-soft px-2.5 py-0.5 font-mono text-[10px] font-bold text-logic-dark">
              {L(`${ones.length} 项`, `${ones.length} ${ones.length === 1 ? 'term' : 'terms'}`, `${ones.length} 項`, `${ones.length}개 항`)}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-display text-xl font-bold italic text-ink/70">Y</span>
            <span className="font-display text-xl font-semibold text-ink/40">=</span>
            <span className="break-all font-mono text-[22px] font-bold leading-tight text-logic-dark sm:text-[25px]">
              {ones.length ? `Σm(${ones.join(',')})` : '0'}
            </span>
          </div>

          <div className="mt-3 rounded-xl border border-ink/10 bg-white/75 px-3.5 py-3">
            <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink/40">
              {L('展开式', 'Expanded form', '展開形', '전개식')}
            </div>
            <div className="mt-1.5 break-words font-mono text-[13px] font-semibold leading-relaxed text-ink/80">
              {sopExpanded}
            </div>
          </div>

          <p className="mt-3 text-[12px] leading-relaxed text-ink/55">
            {L(
              '每一个 1 写成一个最小项：输入为 1 写原变量，输入为 0 写反变量；再把它们相加。没有 1 时函数恒为 0。',
              'Every 1 becomes one minterm: write the variable when the input bit is 1 and its complement when it is 0, then sum them. With no 1s the function is constant 0.',
              '1 の行ごとに最小項を作ります：入力が 1 なら原変数、0 なら反変数を使い、すべて足し合わせます。1 がなければ関数は定数 0 です。',
              '1인 행마다 최소항을 만듭니다. 입력이 1이면 원변수, 0이면 반변수를 써서 모두 더합니다. 1이 없으면 함수는 항등적으로 0입니다.',
            )}
          </p>
        </section>

        <section className="flex flex-col rounded-2xl border border-ink/10 bg-paper-50 p-4 shadow-card sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-signal-dark">
              <Braces className="h-3.5 w-3.5" aria-hidden="true" />
              {L('标准或与式 · 最大项之积', 'Canonical POS · product of maxterms', '標準和積形・最大項の積', '표준 합의 곱 · 최대항의 곱')}
            </span>
            <span className="rounded-full border border-signal/25 bg-signal-soft px-2.5 py-0.5 font-mono text-[10px] font-bold text-signal-dark">
              {L(`${maxterms.length} 项`, `${maxterms.length} ${maxterms.length === 1 ? 'term' : 'terms'}`, `${maxterms.length} 項`, `${maxterms.length}개 항`)}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="font-display text-xl font-bold italic text-ink/70">Y</span>
            <span className="font-display text-xl font-semibold text-ink/40">=</span>
            <span className="break-all font-mono text-[22px] font-bold leading-tight text-signal-dark sm:text-[25px]">
              {maxterms.length ? `ΠM(${maxterms.join(',')})` : '1'}
            </span>
          </div>

          <div className="mt-3 rounded-xl border border-ink/10 bg-white/75 px-3.5 py-3">
            <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink/40">
              {L('展开式', 'Expanded form', '展開形', '전개식')}
            </div>
            <div className="mt-1.5 break-words font-mono text-[13px] font-semibold leading-relaxed text-ink/80">
              {posExpanded}
            </div>
          </div>

          <p className="mt-3 text-[12px] leading-relaxed text-ink/55">
            {L(
              'ΠM 的编号是 Σm 的补集：每个 0 写成一个最大项，输入为 0 写原变量、为 1 写反变量，再把它们相乘。X 行也按 0 计入 ΠM（因此不进入 Σm）。',
              'ΠM indices are the complement of Σm: each 0 becomes one maxterm, writing the variable for input 0 and its complement for input 1, then multiplying them. X rows count as 0 in ΠM as well, so they never enter Σm.',
              'ΠM の番号は Σm の補集合です。0 の行ごとに最大項を作り、入力 0 なら原変数、1 なら反変数を使って掛け合わせます。X の行も 0 として ΠM に含まれるため、Σm には入りません。',
              'ΠM의 번호는 Σm의 여집합입니다. 0인 행마다 최대항을 만들되 입력 0이면 원변수, 1이면 반변수를 써서 곱합니다. X 행도 0으로 보아 ΠM에 포함되므로 Σm에는 들어가지 않습니다.',
            )}
          </p>
        </section>
      </div>

      <ExamTip>
        {L(
          '① 最小项 mᵢ 的下标就是使该项为 1 的那一行输入组合（A 为最高位）；② 标准与或式看 1 的行，标准或与式看 0 的行，两者编号互补、项数之和为 8（含 X 时：Σm 只看 1，ΠM 看 0 和 X）；③ 写最小项时“1 原 0 反”，写最大项时“0 原 1 反”，千万别把极性写反；④ 真值表里无论化简成什么形式，同一个输入只能有一个确定的输出，但 X 行在卡诺图中可自由取值。',
          '① The index of minterm mᵢ is exactly the input row that makes it 1 (A is the MSB). ② SOP reads the 1-rows, POS reads the 0-rows; their index sets complement each other and sizes add to 8 (with X: Σm takes only 1s, ΠM takes 0s and Xs). ③ Minterms use “1 → true, 0 → complemented”; maxterms use the opposite polarity — do not swap them. ④ Once simplified, one input combination still gives exactly one output; only X rows are free to be treated either way in a K-map.',
          '① 最小項 mᵢ の添字は、その項を 1 にする入力行そのものです（A が最上位）。② 標準積和形は 1 の行、標準和積形は 0 の行を見ます。番号は互いに補集合で、項数の合計は 8 です（X がある場合、Σm は 1 のみ、ΠM は 0 と X）。③ 最小項は「1 なら原変数・0 なら反変数」、最大項はその逆で、極性を混同しないこと。④ 簡略化しても同じ入力に対する出力はただ一つに決まりますが、X の行だけはカルノー図で 0 とも 1 とも扱えます。',
          '① 최소항 mᵢ의 아래첨자는 그 항을 1로 만드는 입력 행 번호입니다(A가 최상위 비트). ② 표준 곱의 합은 1인 행, 표준 합의 곱은 0인 행을 봅니다. 번호는 서로 여집합이고 항 수의 합은 8입니다(X가 있으면 Σm은 1만, ΠM은 0과 X). ③ 최소항은 "1은 원변수, 0은 반변수", 최대항은 그 반대이므로 극성을 바꾸지 마세요. ④ 간략화 후에도 같은 입력에는 출력이 하나로 정해지지만, X 행만은 카르노 맵에서 0이나 1 어느 쪽으로도 다룰 수 있습니다.',
        )}
      </ExamTip>
    </div>
  );
}
