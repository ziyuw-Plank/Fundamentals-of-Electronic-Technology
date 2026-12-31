import type { ComponentType, ReactNode } from 'react';
import { Arrow, Block, Dot, Fig, Gate, K, Txt, Wave, Wire, ICBox } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

function Panel({ x, y, w, h, fill = '#f6f4ee' }: { x: number; y: number; w: number; h: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={K.faint} strokeWidth={1.4} />;
}

/* ------------------------------------------------------------------ */
/* 6.2 同步时序电路分析：T 触发器可控二进制计数器                       */
/* ------------------------------------------------------------------ */
export function D6SyncAnalysis({ className }: P) {
  const rows: [string, string, string][] = [
    ['00', '00 / 0', '01 / 0'],
    ['01', '01 / 0', '10 / 0'],
    ['10', '10 / 0', '11 / 0'],
    ['11', '11 / 0', '00 / 1'],
  ];
  return (
    <Frame label="同步时序逻辑电路分析：可控二进制计数器">
      <g className={className}>
        <Panel x={12} y={14} w={322} h={334} />
        <Txt x={24} y={38} anchor="start" size={13.5} bold>例：T 触发器同步时序电路</Txt>

        {/* FF1 */}
        <Block x={130} y={125} w={92} h={66} title="FF1" sub="1T · C1" />
        <Txt x={78} y={104} anchor="end" size={11.5} color={K.acc} mono bold>T1</Txt>
        <Txt x={84} y={110} anchor="start" size={11.5} color={K.muted}>1T</Txt>
        <Txt x={90} y={144} anchor="start" size={11} color={K.muted}>&gt;C1</Txt>
        <Txt x={196} y={114} anchor="start" size={12} bold>Q1</Txt>
        <Wire points={[[176, 110], [250, 110]]} />
        <Dot x={204} y={110} />

        {/* FF0 */}
        <Block x={130} y={235} w={92} h={66} title="FF0" sub="1T · C1" />
        <Txt x={78} y={216} anchor="end" size={11.5} color={K.acc} mono bold>T0</Txt>
        <Txt x={84} y={220} anchor="start" size={11.5} color={K.muted}>1T</Txt>
        <Txt x={90} y={254} anchor="start" size={11} color={K.muted}>&gt;C1</Txt>
        <Wire points={[[176, 220], [250, 220]]} />
        <Dot x={204} y={220} />
        <Txt x={258} y={224} anchor="start" size={12} bold>Q0</Txt>
        <Txt x={258} y={114} anchor="start" size={12} bold>Q1</Txt>

        {/* A input */}
        <circle cx={24} cy={220} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={24} y={206} size={12.5} bold>A</Txt>
        <Wire points={[[24, 220], [84, 220]]} />
        <Dot x={44} y={220} />
        <Wire points={[[44, 220], [44, 58], [14, 58]]} />

        {/* T1 = A Q0 AND gate */}
        <g transform="translate(56 68)">
          <Gate kind="AND" inputs={2} />
        </g>
        <Txt x={22} y={50} size={10} color={K.muted}>A·Q0</Txt>
        <Wire points={[[98, 68], [98, 84], [70, 84], [70, 110], [84, 110]]} />
        {/* Q0 feedback to AND gate */}
        <Wire points={[[204, 220], [204, 78], [14, 78]]} />

        {/* CP rail into both blocks from bottom */}
        <circle cx={24} cy={300} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={24} y={320} size={12} bold>CP</Txt>
        <Wire points={[[24, 300], [226, 300]]} />
        <Dot x={130} y={300} />
        <Wire points={[[130, 300], [130, 268]]} />
        <path d="M125 268 L130 260 L135 268" stroke={K.ink} strokeWidth={2} fill={K.paper} />
        <Dot x={226} y={300} />
        <Wire points={[[226, 300], [226, 184], [130, 184], [130, 158]]} />
        <path d="M125 158 L130 150 L135 158" stroke={K.ink} strokeWidth={2} fill={K.paper} />
        <Txt x={268} y={300} anchor="start" size={10.5} color={K.muted}>上升沿触发</Txt>

        {/* Right analysis panel */}
        <Panel x={342} y={14} w={286} h={334} fill="#fbfaf6" />
        <Txt x={354} y={38} anchor="start" size={13.5} bold>方程 → 状态表 → 功能</Txt>
        <Txt x={354} y={62} anchor="start" size={11.5} mono color={K.teal}>Y = A · Q1 · Q0</Txt>
        <Txt x={354} y={82} anchor="start" size={11.5} mono color={K.teal}>T0 = A,  T1 = A · Q0</Txt>
        <Txt x={354} y={102} anchor="start" size={11.5} mono color={K.teal}>Q0(n+1) = A ⊕ Q0</Txt>
        <Txt x={354} y={121} anchor="start" size={11.5} mono color={K.teal}>Q1(n+1) = (A·Q0) ⊕ Q1</Txt>

        {/* State table */}
        <rect x={354} y={140} width={262} height={168} rx={6} fill={K.paper} stroke={K.faint} strokeWidth={1.5} />
        <rect x={354} y={140} width={262} height={34} rx={6} fill="#eef4f2" stroke="none" />
        <Wire points={[[354, 174], [616, 174]]} width={1.2} color={K.faint} />
        <Wire points={[[408, 140], [408, 308]]} width={1.2} color={K.faint} />
        <Wire points={[[512, 140], [512, 308]]} width={1.2} color={K.faint} />
        {[1, 2, 3].map((i) => (
          <Wire key={i} points={[[354, 174 + i * 33.5], [616, 174 + i * 33.5]]} width={1} color={K.faint} />
        ))}
        <Txt x={381} y={161} size={11} bold>Q1 Q0</Txt>
        <Txt x={460} y={161} size={11} bold>A = 0</Txt>
        <Txt x={564} y={161} size={11} bold>A = 1</Txt>
        {rows.map((r, i) => (
          <g key={i}>
            <Txt x={381} y={196 + i * 33.5} size={12} mono bold>{r[0]}</Txt>
            <Txt x={460} y={196 + i * 33.5} size={11.5} mono>{r[1]}</Txt>
            <Txt x={564} y={196 + i * 33.5} size={11.5} mono color={i === 3 ? K.acc : K.ink} bold={i === 3}>
              {r[2]}
            </Txt>
          </g>
        ))}
        <Txt x={354} y={328} anchor="start" size={11} color={K.muted}>A=0：保持；A=1：每个 CP 上升沿加 1</Txt>
        <Txt x={354} y={343} anchor="start" size={11} color={K.muted}>计到 11 且 A=1 时 Y=1（进位），下一拍回 00</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 6.3 设计：Mealy 型 110 序列检测器                                   */
/* ------------------------------------------------------------------ */
export function D6Design({ className }: P) {
  const rows: [string, string, string][] = [
    ['00', '00 / 0', '01 / 0'],
    ['01', '00 / 0', '11 / 0'],
    ['11', '00 / 1', '11 / 0'],
  ];
  return (
    <Frame label="同步时序电路设计：110 序列检测器">
      <g className={className}>
        <Panel x={12} y={14} w={260} h={334} />
        <Txt x={24} y={36} anchor="start" size={13} bold>Mealy 状态图（X/Y）</Txt>

        {/* states */}
        <circle cx={164} cy={86} r={27} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={164} y={84} size={12.5} bold>a</Txt>
        <Txt x={164} y={98} size={10} color={K.muted} mono>00</Txt>
        <circle cx={164} cy={180} r={27} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={164} y={178} size={12.5} bold>b</Txt>
        <Txt x={164} y={192} size={10} color={K.muted} mono>01</Txt>
        <circle cx={164} cy={274} r={27} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={164} y={272} size={12.5} bold>c</Txt>
        <Txt x={164} y={286} size={10} color={K.muted} mono>11</Txt>

        {/* right-side downward transitions */}
        <Wire points={[[190, 86], [222, 86]]} />
        <Arrow from={[222, 86]} to={[222, 151]} />
        <Txt x={236} y={122} anchor="start" size={11.5} color={K.acc} mono bold>1/0</Txt>
        <Wire points={[[190, 180], [222, 180]]} />
        <Arrow from={[222, 180]} to={[222, 245]} />
        <Txt x={236} y={216} anchor="start" size={11.5} color={K.acc} mono bold>1/0</Txt>
        {/* c self loop 1/0 */}
        <path d="M186 292 C 208 308, 232 286, 220 266" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <path d="M212 270 L220 266 L223 275" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <Txt x={232} y={300} anchor="start" size={11.5} color={K.acc} mono bold>1/0</Txt>

        {/* a self loop 0/0 */}
        <path d="M142 64 C 130 40, 190 36, 186 62" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <path d="M179 56 L186 62 L178 67" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <Txt x={164} y={42} size={11.5} color={K.acc} mono bold>0/0</Txt>

        {/* left upward transitions */}
        <Wire points={[[137, 180], [108, 180], [108, 100], [145, 104]]} />
        <Arrow from={[108, 164]} to={[108, 112]} />
        <Txt x={86} y={150} anchor="end" size={11.5} color={K.teal} mono bold>0/0</Txt>

        <Wire points={[[137, 274], [72, 274], [72, 86], [137, 86]]} />
        <Arrow from={[72, 264]} to={[72, 100]} />
        <Txt x={58} y={168} anchor="end" size={11.5} color={K.teal} mono bold>0/1</Txt>

        <Txt x={24} y={324} anchor="start" size={10.5} color={K.muted}>a：初始；b：收到 1；c：收到 11</Txt>
        <Txt x={24} y={340} anchor="start" size={10.5} color={K.muted}>c 下输入 0 → 输出 1 并回 a</Txt>

        {/* Right panel */}
        <Panel x={280} y={14} w={348} h={334} fill="#fbfaf6" />
        <Txt x={292} y={38} anchor="start" size={13.5} bold>状态编码、激励与输出</Txt>
        <Txt x={292} y={60} anchor="start" size={11.5} color={K.muted}>a = 00，b = 01，c = 11（JK 触发器）</Txt>

        <rect x={292} y={72} width={324} height={114} rx={6} fill={K.paper} stroke={K.faint} strokeWidth={1.5} />
        <rect x={292} y={72} width={324} height={30} rx={6} fill="#eef4f2" stroke="none" />
        <Wire points={[[292, 102], [616, 102]]} width={1.2} color={K.faint} />
        <Wire points={[[362, 72], [362, 186]]} width={1.2} color={K.faint} />
        <Wire points={[[489, 72], [489, 186]]} width={1.2} color={K.faint} />
        {[1, 2].map((i) => (
          <Wire key={i} points={[[292, 102 + i * 28], [616, 102 + i * 28]]} width={1} color={K.faint} />
        ))}
        <Txt x={327} y={91} size={10.5} bold>Q1 Q0</Txt>
        <Txt x={425} y={91} size={10.5} bold>X = 0 次态/Y</Txt>
        <Txt x={552} y={91} size={10.5} bold>X = 1 次态/Y</Txt>
        {rows.map((r, i) => (
          <g key={i}>
            <Txt x={327} y={121 + i * 28} size={11.5} mono bold>{r[0]}</Txt>
            <Txt x={425} y={121 + i * 28} size={11.5} mono color={i === 2 ? K.acc : K.ink} bold={i === 2}>{r[1]}</Txt>
            <Txt x={552} y={121 + i * 28} size={11.5} mono>{r[2]}</Txt>
          </g>
        ))}

        <Txt x={292} y={208} anchor="start" size={11.5} mono color={K.teal}>J1 = Q0 · X,   K1 = X</Txt>
        <Txt x={292} y={228} anchor="start" size={11.5} mono color={K.teal}>J0 = X,   K0 = X</Txt>
        <Txt x={292} y={250} anchor="start" size={11.5} mono color={K.teal}>初：Y = Q1 · X̄  →  修正：Y = Q1 · Q0 · X̄</Txt>
        <Txt x={292} y={272} anchor="start" size={11} color={K.muted}>状态方程：Q1(n+1)=Q0·X·Q1̄ + X̄·Q1</Txt>
        <Txt x={292} y={290} anchor="start" size={11} color={K.muted}>Q0(n+1)= X·Q0̄ + X̄·Q0 = X ⊕ Q0</Txt>
        <Txt x={292} y={312} anchor="start" size={11} color={K.muted}>无效态 10：X=1 时进入 01；修正 Y 后</Txt>
        <Txt x={292} y={328} anchor="start" size={11} color={K.muted}>X=0 时不再误输出 1 → 可自启动</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 74HC194 双向移位寄存器                                              */
/* ------------------------------------------------------------------ */
export function D6HC194({ className }: P) {
  const rows: [string, string, string, string][] = [
    ['0', '×', '×', '异步清零：Q0~Q3 = 0000'],
    ['1', '0', '0', '保持：Q(n+1) = Q(n)'],
    ['1', '0', '1', '右移：DSR→Q0→Q1→Q2→Q3'],
    ['1', '1', '0', '左移：DSL→Q3→Q2→Q1→Q0'],
    ['1', '1', '1', '置数：Q0+..Q3+ = D0..D3'],
  ];
  const dPins = [118, 148, 178, 208];
  return (
    <Frame label="74HC194 四位双向移位寄存器">
      <g className={className}>
        <Panel x={12} y={14} w={264} h={334} />
        <Txt x={24} y={36} anchor="start" size={13} bold>74HC/HCT194 逻辑框图</Txt>
        <ICBox
          x={160}
          y={178}
          w={148}
          h={214}
          title="74HC194"
          sub="4 位双向移位寄存器"
          pins={[
            { y: 146, label: 'S1' },
            { y: 167, label: 'S0' },
            { y: 188, label: 'CP' },
            { y: 209, label: 'CR', bubble: true },
            { y: 230, label: 'DSR' },
            { y: 251, label: 'DSL' },
            { y: 146, label: 'Q0', side: 'right' },
            { y: 167, label: 'Q1', side: 'right' },
            { y: 188, label: 'Q2', side: 'right' },
            { y: 209, label: 'Q3', side: 'right' },
          ]}
        />
        {dPins.map((x, i) => (
          <g key={i}>
            <Wire points={[[x, 285], [x, 312]]} width={2} />
            <Txt x={x} y={326} size={11} mono bold>D{i}</Txt>
          </g>
        ))}
        <Txt x={163} y={342} size={10} color={K.muted}>并行数据输入 D0~D3</Txt>

        {/* Right panel function table */}
        <Txt x={292} y={36} anchor="start" size={13.5} bold>功能表（CP 上升沿）</Txt>
        <rect x={290} y={48} width={338} height={250} rx={6} fill={K.paper} stroke={K.faint} strokeWidth={1.5} />
        <rect x={290} y={48} width={338} height={52} rx={6} fill="#eef4f2" stroke="none" />
        <Txt x={306} y={72} size={10.5} bold>CR</Txt>
        <Txt x={352} y={72} size={10.5} bold>S1 S0</Txt>
        <Txt x={505} y={72} size={10.5} bold>功能（CP↑）与次态</Txt>
        <Wire points={[[290, 100], [628, 100]]} width={1.2} color={K.faint} />
        {[1, 2, 3, 4].map((i) => (
          <Wire key={i} points={[[290, 100 + i * 39.6], [628, 100 + i * 39.6]]} width={1} color={K.faint} />
        ))}
        <Wire points={[[322, 48], [322, 298]]} width={1.1} color={K.faint} />
        <Wire points={[[382, 48], [382, 298]]} width={1.1} color={K.faint} />
        {rows.map((r, i) => (
          <g key={`r${i}`}>
            <Txt x={306} y={126 + i * 39.6} size={11.5} mono bold>{r[0]}</Txt>
            <Txt x={352} y={126 + i * 39.6} size={11.5} mono>{r[1]} {r[2]}</Txt>
            <Txt x={392} y={126 + i * 39.6} anchor="start" size={10.5} color={i === 0 ? K.acc : K.ink} bold={i === 0}>
              {r[3]}
            </Txt>
          </g>
        ))}
        <Txt x={292} y={318} anchor="start" size={10.2} color={K.teal}>CR 低有效异步清零；S1S0=00 保持、01 右移、</Txt>
        <Txt x={292} y={334} anchor="start" size={10.2} color={K.teal}>10 左移、11 置数；DSR 右移串入 Q0，DSL 左移串入 Q3。</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 74LVC161 同步二进制计数器 + 构成九进制                              */
/* ------------------------------------------------------------------ */
export function D6LVC161({ className }: P) {
  const dPins = [104, 134, 164, 194];
  return (
    <Frame label="74LVC161 四位同步二进制计数器">
      <g className={className}>
        <Panel x={12} y={14} w={250} h={334} />
        <Txt x={24} y={36} anchor="start" size={13} bold>74LVC161 逻辑框图</Txt>
        <ICBox
          x={150}
          y={178}
          w={138}
          h={206}
          title="74LVC161"
          sub="4 位同步二进制加计数器"
          pins={[
            { y: 146, label: 'CR', bubble: true },
            { y: 166, label: 'PE', bubble: true },
            { y: 186, label: 'CEP' },
            { y: 206, label: 'CET' },
            { y: 226, label: 'CP' },
            { y: 146, label: 'TC', side: 'right' },
            { y: 176, label: 'Q0', side: 'right' },
            { y: 196, label: 'Q1', side: 'right' },
            { y: 216, label: 'Q2', side: 'right' },
            { y: 236, label: 'Q3', side: 'right' },
          ]}
        />
        {dPins.map((x, i) => (
          <g key={i}>
            <Wire points={[[x, 281], [x, 306]]} width={2} />
            <Txt x={x} y={320} size={11} mono bold>D{i}</Txt>
          </g>
        ))}
        <Txt x={150} y={338} size={10} color={K.muted}>并行数据 D0~D3；TC = CET·Q3Q2Q1Q0</Txt>

        {/* Right panel */}
        <Txt x={276} y={36} anchor="start" size={13.5} bold>功能表与任意进制构成</Txt>
        <rect x={274} y={48} width={354} height={174} rx={6} fill={K.paper} stroke={K.faint} strokeWidth={1.5} />
        <rect x={274} y={48} width={354} height={42} rx={6} fill="#eef4f2" stroke="none" />
        <Wire points={[[274, 90], [628, 90]]} width={1.2} color={K.faint} />
        {[1, 2, 3].map((i) => (
          <Wire key={i} points={[[274, 90 + i * 33], [628, 90 + i * 33]]} width={1} color={K.faint} />
        ))}
        <Wire points={[[304, 48], [304, 222]]} width={1.1} color={K.faint} />
        <Wire points={[[344, 48], [344, 222]]} width={1.1} color={K.faint} />
        <Wire points={[[404, 48], [404, 222]]} width={1.1} color={K.faint} />
        <Wire points={[[480, 48], [480, 222]]} width={1.1} color={K.faint} />
        <Txt x={289} y={70} size={10} bold>CR</Txt>
        <Txt x={324} y={70} size={10} bold>PE</Txt>
        <Txt x={374} y={70} size={10} bold>CEP·CET</Txt>
        <Txt x={442} y={70} size={10} bold>CP / D</Txt>
        <Txt x={554} y={70} size={10} bold>Q0~Q3</Txt>
        {[
          ['0', '×', '×', '× → 异步清零', '0000'],
          ['1', '0', '×', '↑ 同步置数', 'D0~D3'],
          ['1', '1', '0', '保持', 'Q(n)'],
          ['1', '1', '1', '↑ 加 1 计数', 'Q+1'],
        ].map((r, i) => (
          <g key={i}>
            <Txt x={289} y={114 + i * 33} size={11} mono bold>{r[0]}</Txt>
            <Txt x={324} y={114 + i * 33} size={11} mono>{r[1]}</Txt>
            <Txt x={374} y={114 + i * 33} size={11} mono>{r[2]}</Txt>
            <Txt x={412} y={114 + i * 33} anchor="start" size={10.5} color={i === 0 ? K.acc : K.ink}>{r[3]}</Txt>
            <Txt x={554} y={114 + i * 33} size={11} mono>{r[4]}</Txt>
          </g>
        ))}
        <Txt x={274} y={238} anchor="start" size={10.2} color={K.muted}>CR 异步清零、PE 同步置数（低有效）；CEP·CET=1 才计数。</Txt>

        <rect x={274} y={250} width={354} height={98} rx={6} fill="#f6f4ee" stroke={K.faint} strokeWidth={1.4} />
        <Txt x={286} y={270} anchor="start" size={11.5} bold color={K.teal}>例：构成九进制（模 9）计数器</Txt>
        <Txt x={286} y={290} anchor="start" size={10.5}>① 反馈清零：计 0000~1000，译码 1001 → CR = Q3·Q0，</Txt>
        <Txt x={286} y={305} anchor="start" size={10.5}>   CR 低有效立即清零（异步）。</Txt>
        <Txt x={286} y={323} anchor="start" size={10.2}>② 反馈置数：Q3 反相得 PE=Q3̄（1000 时 PE=0），</Txt>
        <Txt x={286} y={338} anchor="start" size={10.2}>   D 接 PE 节点 → 1000 置 0000；或后九态 0111~1111。</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 异步计数器与 74LVC161 级联                                          */
/* ------------------------------------------------------------------ */
export function D6CascadeAsync({ className }: P) {
  const centers = [50, 122, 194, 266];
  return (
    <Frame label="异步二进制计数器与 74LVC161 级联">
      <g className={className}>
        <Panel x={8} y={14} w={306} h={334} />
        <Txt x={20} y={36} anchor="start" size={12.5} bold>4 位异步二进制加法计数器</Txt>

        {/* four toggle flip-flops */}
        <circle cx={16} cy={98} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={16} y={84} size={10.5} bold>CP</Txt>
        <Wire points={[[16, 98], [centers[0] - 22, 98]]} />
        {centers.map((cx, i) => (
          <g key={i}>
            <rect x={cx - 24} y={66} width={48} height={64} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
            <Txt x={cx} y={82} size={10.5} bold>FF{i}</Txt>
            <Txt x={cx - 22} y={106} size={10} color={K.muted}>&gt;C</Txt>
            <Txt x={cx} y={120} size={10} mono>Q{i}</Txt>
            {i < 3 ? (
              <>
                <Wire points={[[cx + 24, 112], [cx + 34, 112], [cx + 34, 98], [centers[i + 1] - 24, 98]]} />
                <Dot x={cx + 34} y={112} color={K.acc} r={2.6} />
              </>
            ) : null}
          </g>
        ))}
        <Txt x={20} y={146} anchor="start" size={9.5} color={K.muted}>后级时钟取前级 Q（下降沿触发逐级翻转）</Txt>

        {/* waveforms */}
        <Wave x={56} y={164} w={242} h={15} bits="0101010101010101" label="Q0" color={K.teal} />
        <Wave x={56} y={188} w={242} h={15} bits="0011001100110011" label="Q1" color={K.teal} />
        <Wave x={56} y={212} w={242} h={15} bits="0000111100001111" label="Q2" color={K.teal} />
        <Wave x={56} y={236} w={242} h={15} bits="0000000011111111" label="Q3" color={K.acc} />
        <Txt x={20} y={272} anchor="start" size={10.5} mono color={K.teal}>fQ0 = fCP/2，fQ1 = fCP/4，fQ2 = fCP/8，fQ3 = fCP/16</Txt>
        <Txt x={20} y={292} anchor="start" size={10.5}>每级触发器有 tpd 延时，状态逐级翻转；</Txt>
        <Txt x={20} y={310} anchor="start" size={10.5}>异步计数最小周期 Tmin = n·tpd（n 为位数），</Txt>
        <Txt x={20} y={328} anchor="start" size={10.5}>本位计数器同时可作 2、4、8、16 分频器。</Txt>

        {/* right: 74LVC161 cascade */}
        <Txt x={326} y={36} anchor="start" size={12.5} bold>两片 74LVC161 / 74161 构成 256 进制计数器</Txt>
        {/* Chip A */}
        <rect x={338} y={52} width={116} height={118} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={396} y={72} size={11} bold>74LVC161 (A)</Txt>
        <Txt x={346} y={90} anchor="start" size={9.5} color={K.muted}>CR=PE=1</Txt>
        <Txt x={346} y={105} anchor="start" size={9.5} color={K.muted}>CEP=CET=1</Txt>
        <Txt x={346} y={138} anchor="start" size={9.5} color={K.muted}>低位片</Txt>
        <Txt x={450} y={134} anchor="end" size={9.5} mono bold>TC</Txt>
        <Txt x={450} y={154} anchor="end" size={9.5} mono bold>Q3~Q0</Txt>
        {/* Chip B */}
        <rect x={498} y={52} width={116} height={118} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={556} y={72} size={11} bold>74LVC161 (B)</Txt>
        <Txt x={506} y={90} anchor="start" size={9.5} color={K.muted}>CR=PE=1</Txt>
        <Txt x={506} y={105} anchor="start" size={9.5} color={K.muted}>CEP=1</Txt>
        <Txt x={506} y={138} anchor="start" size={9.5} color={K.muted}>高位片</Txt>
        <Txt x={506} y={154} anchor="start" size={9.5} mono bold>Q7~Q4</Txt>
        <Txt x={610} y={134} anchor="end" size={9.5} mono bold>TC</Txt>

        {/* TC_A -> CET_B */}
        <Wire points={[[454, 130], [498, 130]]} />
        <Txt x={476} y={124} size={9} color={K.acc} bold>TC_A→CET_B</Txt>

        {/* CP rail */}
        <circle cx={326} cy={190} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={318} y={194} anchor="end" size={10.5} bold>CP</Txt>
        <Wire points={[[326, 190], [398, 190]]} />
        <Dot x={342} y={190} />
        <Wire points={[[342, 190], [342, 150], [338, 150]]} />
        <Wire points={[[398, 190], [492, 190], [492, 150], [498, 150]]} />
        <Txt x={462} y={166} size={9} color={K.muted}>Q0~Q3</Txt>

        <Txt x={326} y={214} anchor="start" size={10.5} color={K.teal} bold>并行进位（同步）</Txt>
        <Txt x={326} y={230} anchor="start" size={9.8}>TC_A 接 B 片 CET、CEP，两片共用 CP；</Txt>
        <Txt x={326} y={245} anchor="start" size={9.8}>计数 0000 0000 ~ 1111 1111，N = 16×16 = 256。</Txt>
        <Txt x={326} y={264} anchor="start" size={10.5} color={K.acc} bold>串行进位（异步）</Txt>
        <Txt x={326} y={280} anchor="start" size={9.8}>TC_A 经反相器接 B 片 CP，B 片每 16 个 CP 翻转。</Txt>
        <Txt x={326} y={300} anchor="start" size={9.6} color={K.muted}>74161/74LVC161：CR=PE=1、CEP=CET=1 时计数，</Txt>
        <Txt x={326} y={315} anchor="start" size={9.6} color={K.muted}>TC = CET·Q3·Q2·Q1·Q0（计到 1111 且 CET=1 时进位）。</Txt>
        <Txt x={326} y={334} anchor="start" size={9.6} color={K.muted}>模 N 计数器触发器数：2^(n−1) &lt; N ≤ 2^n。</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd6-sync-analysis': D6SyncAnalysis,
  'd6-design': D6Design,
  'd6-74hc194': D6HC194,
  'd6-74lvc161': D6LVC161,
  'd6-cascade-async': D6CascadeAsync,
};
