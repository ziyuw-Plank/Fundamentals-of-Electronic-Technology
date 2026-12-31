import type { ComponentType } from 'react';
import { Fig, K, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

/* 1. Five equivalent expression forms of L = AB + A'C */
export function D2Forms({ className }: P) {
  const rows: { name: string; expr: string }[] = [
    { name: '与 - 或', expr: 'L = AB + A′C' },
    { name: '与非 - 与非', expr: 'L = ( (AB)′ · (A′C)′ )′' },
    { name: '或 - 与', expr: 'L = (A′ + B)(A + C)' },
    { name: '或非 - 或非', expr: 'L = ( (A′ + B)′ + (A + C)′ )′' },
    { name: '与 - 或 - 非', expr: 'L = ( A′C′ + AB′ )′' },
  ];
  return (
    <Frame label="同一逻辑函数的五种表达式形式">
      <g className={className}>
        <Txt x={30} y={28} size={13.5} bold anchor="start">同一函数的不同表达式形式（最简与-或式：与项最少、每项变量最少）</Txt>
        {rows.map((r, i) => {
          const y = 66 + i * 50;
          return (
            <g key={r.name}>
              <rect x={34} y={y + 3} width={118} height={30} rx={15} fill="#eef4f2" stroke={K.teal} strokeWidth={1.6} />
              <Txt x={93} y={y + 23} size={15} bold color={K.teal}>{r.name}</Txt>
              <Txt x={172} y={y + 25} size={i === 0 ? 20 : 18} bold={i === 0} color={i === 0 ? K.ink : K.ink} anchor="start" mono>
                {r.expr}
              </Txt>
              {i < rows.length - 1 ? <Wire points={[[34, y + 40], [608, y + 40]]} color={K.faint} width={1.1} /> : null}
            </g>
          );
        })}
        <Txt x={30} y={322} size={11.5} color={K.muted} anchor="start">• 与-或 → 与非-与非：两次取反，再用摩根定律；一片芯片只有一种门时常用与非门实现。</Txt>
        <Txt x={30} y={342} size={11.5} color={K.muted} anchor="start">• 或-与用分配律与冗余项 BC（AB + A′C = (A′ + B)(A + C)）；再对偶取反得或非-或非、与-或-非。</Txt>
      </g>
    </Frame>
  );
}

/* 2. Four-variable K-map for sum m(0,2,5,7,8,10,13,15) */
export function D2Kmap({ className }: P) {
  const x0 = 178;
  const y0 = 96;
  const cell = 56;
  const rows = [
    [1, 0, 0, 1],
    [0, 1, 1, 0],
    [0, 1, 1, 0],
    [1, 0, 0, 1],
  ];
  const idx = [
    [0, 1, 3, 2],
    [4, 5, 7, 6],
    [12, 13, 15, 14],
    [8, 9, 11, 10],
  ];
  const rowLabels = ['00', '01', '11', '10'];
  const colLabels = ['00', '01', '11', '10'];
  return (
    <Frame label="四变量卡诺图化简示例">
      <g className={className}>
        <Txt x={28} y={26} size={13.5} bold anchor="start">4 变量卡诺图（行 AB、列 CD 均按 00 01 11 10 排列）</Txt>
        <Txt x={28} y={50} size={13} anchor="start" mono color={K.teal}>
          L(A,B,C,D) = Σm(0, 2, 5, 7, 8, 10, 13, 15)
        </Txt>

        {/* group fills */}
        <rect x={x0 + cell} y={y0 + cell} width={cell * 2} height={cell * 2} fill="#d8efec" stroke={K.teal} strokeWidth={3.5} rx={8} />
        {[
          [0, 0],
          [0, 3],
          [3, 0],
          [3, 3],
        ].map(([r, c], i) => (
          <rect
            key={i}
            x={x0 + c * cell}
            y={y0 + r * cell}
            width={cell}
            height={cell}
            fill="#fde3d7"
            stroke={K.acc}
            strokeWidth={3.2}
            rx={7}
          />
        ))}

        {/* grid */}
        {rows.map((row, r) =>
          row.map((v, c) => (
            <g key={`${r}-${c}`}>
              <rect
                x={x0 + c * cell}
                y={y0 + r * cell}
                width={cell}
                height={cell}
                fill="none"
                stroke={K.ink}
                strokeWidth={1.5}
              />
              <Txt
                x={x0 + c * cell + cell / 2}
                y={y0 + r * cell + 27}
                size={16}
                bold={v === 1}
                color={v === 1 ? K.teal : K.muted}
                mono
              >
                {String(v)}
              </Txt>
              <Txt x={x0 + c * cell + cell / 2} y={y0 + r * cell + 45} size={9.5} color={K.muted} mono>
                m{idx[r][c]}
              </Txt>
            </g>
          )),
        )}
        {colLabels.map((l, c) => (
          <Txt key={l} x={x0 + c * cell + cell / 2} y={y0 - 10} size={12.5} bold mono>{l}</Txt>
        ))}
        {rowLabels.map((l, r) => (
          <Txt key={l} x={x0 - 14} y={y0 + r * cell + cell / 2 + 5} size={12.5} bold mono anchor="end">{l}</Txt>
        ))}
        <Txt x={x0 - 54} y={y0 - 12} size={12} bold color={K.muted}>AB</Txt>
        <Txt x={x0 + cell * 2} y={y0 - 28} size={12} bold color={K.muted}>CD</Txt>

        {/* legend */}
        <Txt x={x0 + cell * 2 + 22} y={y0 + 70} size={13} bold color={K.teal} anchor="start">BD：中间 2×2</Txt>
        <Txt x={x0 + cell * 2 + 22} y={y0 + 88} size={11.5} color={K.muted} anchor="start">B=1、D=1，消去 A、C</Txt>
        <Txt x={x0 + cell * 2 + 22} y={y0 + 132} size={13} bold color={K.acc} anchor="start">B′D′：四个角</Txt>
        <Txt x={x0 + cell * 2 + 22} y={y0 + 150} size={11.5} color={K.muted} anchor="start">B=0、D=0，消去 A、C</Txt>
        <Txt x={x0 + cell * 2 + 22} y={y0 + 198} size={19} bold color={K.teal} anchor="start" mono>L = BD + B′D′</Txt>

        <Txt x={28} y={342} size={11.5} color={K.muted} anchor="start">圈组规则：每圈 2^n 格且成矩形；上下底、左右边、四角均相邻；同一格可重复圈，但每个圈须含新 1。</Txt>
      </g>
    </Frame>
  );
}

/* 3. Don't-care K-map: BCD odd detector L = D */
export function D2Dontcare({ className }: P) {
  const x0 = 70;
  const y0 = 96;
  const cell = 54;
  const rows: string[][] = [
    ['0', '1', '1', '0'],
    ['0', '1', '1', '0'],
    ['×', '×', '×', '×'],
    ['0', '1', '×', '×'],
  ];
  const idx = [
    [0, 1, 3, 2],
    [4, 5, 7, 6],
    [12, 13, 15, 14],
    [8, 9, 11, 10],
  ];
  const colLabels = ['00', '01', '11', '10'];
  const rowLabels = ['00', '01', '11', '10'];
  return (
    <Frame label="含无关项的卡诺图化简（十进制奇偶判断）">
      <g className={className}>
        <Txt x={26} y={26} size={13} bold anchor="start">例：判断一位十进制数的奇偶（奇数 L=1，偶数 L=0；1010～1111 不出现）</Txt>

        {/* D=1 highlight */}
        <rect x={x0 + cell - 5} y={y0 - 5} width={cell + 10} height={cell * 4 + 10} fill="#d8efec" fillOpacity={0.55} stroke={K.teal} strokeWidth={3} rx={12} />
        <rect x={x0 + cell * 3 - 5} y={y0 - 5} width={cell + 10} height={cell * 4 + 10} fill="#d8efec" fillOpacity={0.55} stroke={K.teal} strokeWidth={3} rx={12} />

        <Txt x={x0 + cell / 2} y={y0 - 38} size={12.5} bold color={K.teal}>D=1</Txt>
        <Txt x={x0 + cell * 3 + cell / 2} y={y0 - 38} size={12.5} bold color={K.teal}>D=1</Txt>

        {rows.map((row, r) =>
          row.map((v, c) => (
            <g key={`${r}-${c}`}>
              <rect x={x0 + c * cell} y={y0 + r * cell} width={cell} height={cell} fill="none" stroke={K.ink} strokeWidth={1.5} />
              <Txt
                x={x0 + c * cell + cell / 2}
                y={y0 + r * cell + 27}
                size={16}
                bold
                color={v === '1' ? K.teal : v === '×' ? K.acc : K.muted}
                mono
              >
                {v}
              </Txt>
              <Txt x={x0 + c * cell + cell / 2} y={y0 + r * cell + 44} size={9.5} color={K.muted} mono>
                m{idx[r][c]}
              </Txt>
            </g>
          )),
        )}
        {colLabels.map((l, c) => (
          <Txt key={l} x={x0 + c * cell + cell / 2} y={y0 - 10} size={12.5} bold mono>{l}</Txt>
        ))}
        {rowLabels.map((l, r) => (
          <Txt key={l} x={x0 - 12} y={y0 + r * cell + cell / 2 + 5} size={12.5} bold mono anchor="end">{l}</Txt>
        ))}
        <Txt x={x0 - 48} y={y0 - 12} size={12} bold color={K.muted}>AB</Txt>
        <Txt x={x0 + cell * 2} y={y0 - 32} size={12} bold color={K.muted}>CD</Txt>

        {/* right explanation */}
        <Txt x={336} y={92} size={13.5} bold anchor="start" color={K.ink}>真值表（BCD 码）</Txt>
        <Txt x={336} y={118} size={12} anchor="start" color={K.muted}>0000～1001：偶数输出 0，奇数输出 1</Txt>
        <Txt x={336} y={140} size={12} anchor="start" color={K.muted}>1010～1111：不会出现，填 ×（无关项）</Txt>
        <Txt x={336} y={180} size={13.5} bold anchor="start">圈组与化简</Txt>
        <Txt x={336} y={206} size={12} anchor="start" color={K.muted}>× 可当 0 或当 1，只为把包围圈扩大</Txt>
        <Txt x={336} y={228} size={12} anchor="start" color={K.muted}>D=1 的两列共 8 格（含 6 个 ×）→ 一个圈</Txt>
        <Txt x={336} y={266} size={26} bold color={K.teal} anchor="start" mono>L = D</Txt>
        <Txt x={336} y={300} size={11.5} color={K.muted} anchor="start">消去 A、B、C 三个变量，只保留 D。</Txt>
        <Txt x={26} y={342} size={11.5} color={K.muted} anchor="start">若没有无关项，D=1 的 1 无法圈成 8 格，表达式会复杂得多。</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd2-forms': D2Forms,
  'd2-kmap': D2Kmap,
  'd2-dontcare': D2Dontcare,
};
