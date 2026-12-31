import type { ComponentType, ReactNode } from 'react';
import { Arrow, Block, Dot, Fig, Gnd, K, Txt, Wire } from '../kit';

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
/* 7.1 ROM 基本结构 + 二极管 ROM 阵列                                  */
/* ------------------------------------------------------------------ */
export function D7RomArray({ className }: P) {
  const bits = [186, 218, 250, 282];
  const words = [184, 218, 252, 286];
  // 1 = diode present
  const pattern: [number, number, number, number][] = [
    [1, 0, 1, 1], // 00 -> 1011
    [1, 1, 0, 1], // 01 -> 1101
    [0, 1, 0, 0], // 10 -> 0100
    [1, 1, 1, 0], // 11 -> 1110
  ];
  const table = [
    ['00', '1', '0', '1', '1'],
    ['01', '1', '1', '0', '1'],
    ['10', '0', '1', '0', '0'],
    ['11', '1', '1', '1', '0'],
  ];
  return (
    <Frame label="ROM 基本结构与二极管存储阵列">
      <g className={className}>
        <Txt x={14} y={26} anchor="start" size={11.5} color={K.muted}>
          ROM = 地址译码器 + 存储矩阵 + 输出控制电路；n 位地址 → 2^n 个字，m 位数据输出
        </Txt>

        {/* top block diagram */}
        <Block x={104} y={64} w={116} h={42} title="地址译码器" fs={12.5} />
        <Block x={276} y={64} w={124} h={42} title="存储矩阵" fs={12.5} />
        <Block x={454} y={64} w={132} h={42} title="输出控制电路" fs={12.5} />
        <circle cx={16} cy={64} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Wire points={[[16, 64], [46, 64]]} />
        <Arrow from={[160, 64]} to={[214, 64]} />
        <Arrow from={[338, 64]} to={[388, 64]} />
        <Arrow from={[520, 64]} to={[586, 64]} />
        <Txt x={16} y={50} anchor="start" size={10} color={K.muted}>地址 A0~A(n−1)</Txt>
        <Txt x={592} y={50} anchor="end" size={10} color={K.muted}>数据 D0~D(m−1)</Txt>
        <Wire points={[[454, 85], [454, 108]]} />
        <Txt x={454} y={122} size={10} color={K.acc} bold>OE</Txt>

        {/* diode array */}
        {/* decoder */}
        <rect x={26} y={151} width={72} height={152} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={62} y={176} size={11} bold>2 线–4 线</Txt>
        <Txt x={62} y={192} size={11} bold>译码器</Txt>
        <circle cx={48} cy={136} r={3} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <circle cx={74} cy={136} r={3} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={48} y={126} size={10} bold>A1</Txt>
        <Txt x={74} y={126} size={10} bold>A0</Txt>
        <Wire points={[[48, 136], [48, 151]]} width={1.8} />
        <Wire points={[[74, 136], [74, 151]]} width={1.8} />

        {/* word lines */}
        {words.map((wy, i) => (
          <g key={i}>
            <Wire points={[[98, wy], [298, wy]]} />
            <Txt x={86} y={wy + 4} size={9.5} color={K.muted}>Y{i}</Txt>
          </g>
        ))}

        {/* +5V rail and pull-up resistors */}
        <Txt x={bits[0] - 10} y={150} anchor="end" size={10.5} bold>+5V</Txt>
        <Wire points={[[bits[0], 154], [bits[3], 154]]} />
        {bits.map((bx, i) => (
          <g key={i}>
            <Wire points={[[bx, 154], [bx, 160]]} width={2} />
            <rect x={bx - 4} y={160} width={8} height={16} rx={1.5} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
            <Wire points={[[bx, 176], [bx, 322]]} />
            <Txt x={bx} y={338} size={11} mono bold>D{3 - i}</Txt>
          </g>
        ))}

        {/* diodes */}
        {pattern.map((row, r) =>
          row.map((v, c) =>
            v ? (
              <g key={`${r}-${c}`}>
                <path
                  d={`M${bits[c] - 6} ${words[r] - 7} L${bits[c] + 6} ${words[r] - 7} L${bits[c]} ${words[r] + 4} Z`}
                  fill={K.acc}
                  stroke={K.acc}
                  strokeWidth={1.6}
                />
                <path d={`M${bits[c] - 6} ${words[r] + 6} H${bits[c] + 6}`} stroke={K.acc} strokeWidth={2.4} />
              </g>
            ) : null,
          ),
        )}
        <Txt x={18} y={322} anchor="start" size={10} color={K.muted}>有二极管 = 1</Txt>
        <Txt x={18} y={338} anchor="start" size={10} color={K.muted}>无二极管 = 0</Txt>

        {/* right: read table + 2D decode */}
        <Txt x={316} y={140} anchor="start" size={10} color={K.teal} bold>
          二维译码 256×1：256 个单元排成 16×16 阵列；
        </Txt>
        <Txt x={316} y={155} anchor="start" size={10} color={K.teal}>
          行译码器 4→16 选行（A7~A4），列选择 16→1 选列（A3~A0）。
        </Txt>
        <Txt x={320} y={174} anchor="start" size={12.5} bold>读操作（OE = 0 时）</Txt>
        <rect x={334} y={182} width={274} height={120} rx={6} fill={K.paper} stroke={K.faint} strokeWidth={1.5} />
        <rect x={334} y={182} width={274} height={26} rx={6} fill="#eef4f2" stroke="none" />
        <Wire points={[[334, 208], [608, 208]]} width={1.2} color={K.faint} />
        <Wire points={[[390, 182], [390, 302]]} width={1.1} color={K.faint} />
        {[1, 2, 3].map((i) => (
          <Wire key={i} points={[[334, 208 + i * 23.5], [608, 208 + i * 23.5]]} width={1} color={K.faint} />
        ))}
        <Txt x={362} y={199} size={10.5} bold>A1 A0</Txt>
        {['D3', 'D2', 'D1', 'D0'].map((d, i) => (
          <Txt key={d} x={417 + i * 54} y={199} size={10.5} bold>{d}</Txt>
        ))}
        {table.map((r, i) => (
          <g key={i}>
            <Txt x={362} y={226 + i * 23.5} size={11.5} mono bold>{r[0]}</Txt>
            {r.slice(1).map((v, j) => (
              <Txt key={j} x={417 + j * 54} y={226 + i * 23.5} size={11.5} mono bold={v === '1'} color={v === '1' ? K.acc : K.muted}>
                {v}
              </Txt>
            ))}
          </g>
        ))}
        <Txt x={316} y={324} anchor="start" size={10.5} color={K.muted}>
          OE=0 时字线选中一行，位线经输出控制送出 D3~D0；
        </Txt>
        <Txt x={316} y={340} anchor="start" size={10.5} color={K.muted}>
          OE=1 时输出呈高阻。固定 ROM 数据在制造时由掩膜写入。
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* ROM 作查找表 + ROM 家族                                             */
/* ------------------------------------------------------------------ */
export function D7RomLutTypes({ className }: P) {
  const rows: [string, string, string, string][] = [
    ['固定 ROM', '（掩膜 ROM）', '制造时写入（掩膜）', '不可改写'],
    ['PROM', '', '熔丝/结破坏，一次编程', '写入后不能修改'],
    ['EPROM', '', '浮栅注电荷；紫外线擦除', '可多次编程'],
    ['E2PROM', '', 'Flotox 隧道氧化层，电擦除', '字节级改写（~80 Å）'],
  ];
  const pinsY = [130, 154, 178, 202, 226];
  const dY = [142, 172, 202, 232];
  return (
    <Frame label="ROM 作查找表与 ROM 家族">
      <g className={className}>
        <Txt x={14} y={30} anchor="start" size={13} bold>ROM 作查找表：二进制码 ↔ 格雷码转换</Txt>
        <Panel x={8} y={40} w={262} h={308} />

        {/* ROM box */}
        <rect x={66} y={72} width={154} height={176} rx={7} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={143} y={94} size={14} bold>ROM 32×4</Txt>
        <Txt x={143} y={111} size={10.5} color={K.muted}>2^5 字 × 4 位（128 bit）</Txt>
        <Txt x={143} y={132} size={9.5} color={K.muted}>地址译码 + 存储矩阵</Txt>

        {['A4  C', 'A3', 'A2', 'A1', 'A0'].map((l, i) => (
          <g key={l}>
            <Wire points={[[24, pinsY[i]], [66, pinsY[i]]]} />
            <Txt x={59} y={pinsY[i] + 3.5} anchor="end" size={10.5} mono bold>{l}</Txt>
            <Txt x={26} y={pinsY[i] - 6} anchor="start" size={9} color={K.muted}>
              {i === 0 ? '方向 C' : i === 1 ? '输入 I3' : i === 2 ? 'I2' : i === 3 ? 'I1' : 'I0'}
            </Txt>
          </g>
        ))}
        {['D3', 'D2', 'D1', 'D0'].map((l, i) => (
          <g key={l}>
            <Wire points={[[220, dY[i]], [252, dY[i]]]} />
            <Txt x={225} y={dY[i] + 3.5} anchor="start" size={10.5} mono bold>{l}</Txt>
            <Txt x={256} y={dY[i] + 3.5} anchor="start" size={9.5} color={K.muted}>O{3 - i}</Txt>
          </g>
        ))}
        <Txt x={143} y={241} size={9.5} color={K.muted}>CE 低有效，OE 低有效</Txt>

        <Txt x={18} y={274} anchor="start" size={10.2} bold color={K.teal}>C=0：二进制→格雷码；C=1：格雷码→二进制</Txt>
        <Txt x={18} y={292} anchor="start" size={10}>C 接 A4：5 位地址选 32 个 4 位字之一。</Txt>
        <Txt x={18} y={310} anchor="start" size={10}>容量 = 2^n × m；16×1 ROM 可存任意 4 变量</Txt>
        <Txt x={18} y={327} anchor="start" size={10}>函数真值表（LUT）：输入接地址，输出取数据。</Txt>
        <Txt x={18} y={343} anchor="start" size={9.5} color={K.muted}>G3=B3，G2=B3⊕B2，G1=B2⊕B1，G0=B1⊕B0。</Txt>

        {/* right: ROM family table */}
        <Txt x={282} y={30} anchor="start" size={13} bold>ROM 家族与编程/擦除方式</Txt>
        <rect x={282} y={44} width={344} height={192} rx={6} fill={K.paper} stroke={K.faint} strokeWidth={1.5} />
        <rect x={282} y={44} width={344} height={28} rx={6} fill="#eef4f2" stroke="none" />
        <Wire points={[[282, 72], [626, 72]]} width={1.2} color={K.faint} />
        <Wire points={[[362, 44], [362, 236]]} width={1.1} color={K.faint} />
        <Wire points={[[512, 44], [512, 236]]} width={1.1} color={K.faint} />
        {[1, 2, 3].map((i) => (
          <Wire key={i} points={[[282, 72 + i * 41], [626, 72 + i * 41]]} width={1} color={K.faint} />
        ))}
        <Txt x={322} y={62} size={10.5} bold>类型</Txt>
        <Txt x={437} y={62} size={10.5} bold>写入 / 擦除</Txt>
        <Txt x={569} y={62} size={10.5} bold>特点</Txt>
        {rows.map((r, i) => (
          <g key={i}>
            <Txt x={288} y={72 + i * 41 + 24} anchor="start" size={10.5} bold color={i === 1 ? K.acc : K.ink}>{r[0]}</Txt>
            {r[1] ? <Txt x={288} y={72 + i * 41 + 36} anchor="start" size={8.5} color={K.muted}>{r[1]}</Txt> : null}
            <Txt x={368} y={72 + i * 41 + 24} anchor="start" size={9.5}>{r[2]}</Txt>
            <Txt x={518} y={72 + i * 41 + 24} anchor="start" size={9.5}>{r[3]}</Txt>
          </g>
        ))}

        <Txt x={282} y={260} anchor="start" size={10.5} bold color={K.teal}>EPROM 256×1：256 个单元排成 16×16 矩阵</Txt>
        <Txt x={282} y={279} anchor="start" size={10.3}>行译码器 4→16 从 16 行中选一行；列译码器 16→1 再从</Txt>
        <Txt x={282} y={296} anchor="start" size={10.3}>该行选出 1 列。浮栅注入电荷 → MOS 管截止 → 读 1；</Txt>
        <Txt x={282} y={313} anchor="start" size={10.3}>无电荷 → 导通 → 读 0。EPROM 用紫外线擦除后重写。</Txt>
        <Txt x={282} y={330} anchor="start" size={10.2} color={K.muted}>E²PROM 用 Flotox 管隧道氧化层（~80 Å）实现电擦除。</Txt>
        <Txt x={282} y={345} anchor="start" size={9.8} color={K.muted}>固定 ROM 由掩膜写入；PROM 熔丝/结破坏只能编程一次。</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* SRAM 6 管单元 + 工作模式 + SSRAM                                    */
/* ------------------------------------------------------------------ */
export function D7Sram({ className }: P) {
  const modes = [
    ['1', '×', '×', '保持（微功耗）', '高阻'],
    ['0', '1', '0', '读', '数据输出'],
    ['0', '0', '×', '写', '数据输入'],
    ['0', '1', '1', '输出无效', '高阻'],
  ];
  return (
    <Frame label="SRAM 存储单元、工作模式与 SSRAM">
      <g className={className}>
        <Panel x={8} y={14} w={298} h={334} />
        <Txt x={20} y={36} anchor="start" size={12.5} bold>静态 SRAM 存储单元（6 管）</Txt>

        {/* bit lines */}
        <Wire points={[[52, 66], [52, 304]]} />
        <Wire points={[[266, 66], [266, 304]]} />
        <Txt x={52} y={58} size={11} bold>B</Txt>
        <Txt x={266} y={58} size={11} bold>B̄</Txt>

        {/* latch cell */}
        <rect x={117} y={99} width={86} height={58} rx={6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={160} y={121} size={11} bold>双稳态单元</Txt>
        <Txt x={160} y={137} size={9.5} color={K.muted}>T1~T4 交叉耦合</Txt>
        <Txt x={160} y={150} size={8.5} color={K.faint}>反相器锁存 1 bit</Txt>

        {/* access transistors T5/T6 */}
        <rect x={70} y={117} width={32} height={22} rx={4} fill="#f6f4ee" stroke={K.ink} strokeWidth={2} />
        <Txt x={86} y={132} size={10.5} bold>T5</Txt>
        <rect x={218} y={117} width={32} height={22} rx={4} fill="#f6f4ee" stroke={K.ink} strokeWidth={2} />
        <Txt x={234} y={132} size={10.5} bold>T6</Txt>
        <Wire points={[[52, 128], [70, 128]]} />
        <Wire points={[[102, 128], [117, 128]]} />
        <Wire points={[[203, 128], [218, 128]]} />
        <Wire points={[[250, 128], [266, 128]]} />

        {/* row select Xi */}
        <Txt x={30} y={78} anchor="start" size={10.5} bold color={K.teal}>Xi（行选择线，Xi=1 导通）</Txt>
        <Wire points={[[40, 88], [280, 88]]} color={K.teal} width={1.8} />
        <Dot x={86} y={88} color={K.teal} />
        <Dot x={234} y={88} color={K.teal} />
        <Wire points={[[86, 88], [86, 117]]} color={K.teal} width={1.8} />
        <Wire points={[[234, 88], [234, 117]]} color={K.teal} width={1.8} />

        {/* column select T7/T8 */}
        <rect x={36} y={195} width={32} height={22} rx={4} fill="#f6f4ee" stroke={K.ink} strokeWidth={2} />
        <Txt x={52} y={210} size={10.5} bold>T7</Txt>
        <rect x={250} y={195} width={32} height={22} rx={4} fill="#f6f4ee" stroke={K.ink} strokeWidth={2} />
        <Txt x={266} y={210} size={10.5} bold>T8</Txt>
        <Wire points={[[68, 206], [102, 206], [102, 236]]} color={K.teal} width={1.8} />
        <Wire points={[[220, 236], [220, 206], [250, 206]]} color={K.teal} width={1.8} />
        <Wire points={[[102, 236], [220, 236]]} color={K.teal} width={1.8} />
        <Txt x={158} y={254} size={10.5} bold color={K.teal}>Yj（列选择线，Yj=1 导通）</Txt>

        {/* data lines */}
        <Txt x={52} y={300} size={10.5} bold>D</Txt>
        <Txt x={266} y={300} size={10.5} bold>D̄</Txt>
        <Txt x={92} y={300} anchor="start" size={9.5} color={K.muted}>数据线</Txt>
        <Txt x={224} y={300} anchor="end" size={9.5} color={K.muted}>数据线</Txt>

        <Txt x={18} y={326} anchor="start" size={10}>Xi=1：T5、T6 导通，触发器与位线 B、B̄ 接通；</Txt>
        <Txt x={18} y={342} anchor="start" size={10}>Yj=1：T7、T8 导通，经数据线 D、D̄ 读写。</Txt>

        {/* right: modes and SSRAM */}
        <Txt x={318} y={36} anchor="start" size={12.5} bold>SRAM 工作模式</Txt>
        <rect x={318} y={46} width={306} height={134} rx={6} fill={K.paper} stroke={K.faint} strokeWidth={1.5} />
        <rect x={318} y={46} width={306} height={28} rx={6} fill="#eef4f2" stroke="none" />
        <Wire points={[[318, 74], [624, 74]]} width={1.2} color={K.faint} />
        {[1, 2, 3].map((i) => (
          <Wire key={i} points={[[318, 74 + i * 26.5], [624, 74 + i * 26.5]]} width={1} color={K.faint} />
        ))}
        <Wire points={[[352, 46], [352, 180]]} width={1} color={K.faint} />
        <Wire points={[[384, 46], [384, 180]]} width={1} color={K.faint} />
        <Wire points={[[416, 46], [416, 180]]} width={1} color={K.faint} />
        <Wire points={[[506, 46], [506, 180]]} width={1} color={K.faint} />
        <Txt x={335} y={64} size={10} bold>CE</Txt>
        <Txt x={368} y={64} size={10} bold>WE</Txt>
        <Txt x={400} y={64} size={10} bold>OE</Txt>
        <Txt x={461} y={64} size={10} bold>工作模式</Txt>
        <Txt x={565} y={64} size={10} bold>I/O0~I/O(m−1)</Txt>
        {modes.map((r, i) => (
          <g key={i}>
            <Txt x={335} y={93 + i * 26.5} size={11} mono bold>{r[0]}</Txt>
            <Txt x={368} y={93 + i * 26.5} size={11} mono>{r[1]}</Txt>
            <Txt x={400} y={93 + i * 26.5} size={11} mono>{r[2]}</Txt>
            <Txt x={426} y={93 + i * 26.5} anchor="start" size={10} color={i === 2 ? K.acc : K.ink}>{r[3]}</Txt>
            <Txt x={518} y={93 + i * 26.5} anchor="start" size={10}>{r[4]}</Txt>
          </g>
        ))}

        <Txt x={318} y={204} anchor="start" size={12.5} bold>SSRAM（同步静态随机存取存储器）</Txt>
        <rect x={322} y={214} width={128} height={40} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={386} y={231} size={10.5} bold>地址 / 控制寄存器</Txt>
        <Txt x={386} y={246} size={8.5} color={K.muted}>CP 锁存地址、CE、WE、OE</Txt>
        <rect x={480} y={214} width={136} height={40} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={548} y={231} size={10.5} bold>丛发计数器（A1 A0）</Txt>
        <Txt x={548} y={246} size={8.5} color={K.muted}>ADV=1 时自动加 1</Txt>
        <Arrow from={[450, 234]} to={[478, 234]} />

        <Txt x={318} y={274} anchor="start" size={10.2} color={K.ink}>ADV=0：普通模式，地址直通译码；WE=0 写，WE=1 读。</Txt>
        <Txt x={318} y={291} anchor="start" size={10.2} color={K.ink}>ADV=1：丛发模式，A1A0 由 2 位计数器产生 4 个地址，</Txt>
        <Txt x={318} y={307} anchor="start" size={10.2} color={K.ink}>超过 4 个 CP 后循环计数，地址总线可让出。</Txt>
        <Txt x={318} y={324} anchor="start" size={10.2} color={K.teal}>读写在时钟节拍下完成，地址/数据/控制被内部寄存器锁存。</Txt>
        <Txt x={318} y={341} anchor="start" size={10} color={K.muted}>SRAM 静态保持无需刷新；读定时 tRC、tAA、tACE、tDOE。</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* DRAM 1T1C + 容量扩展                                                */
/* ------------------------------------------------------------------ */
export function D7DramExpansion({ className }: P) {
  const bitChips = ['D0~D3', 'D4~D7', 'D8~D11', 'D12~D15'];
  return (
    <Frame label="DRAM 1T1C 存储单元与 RAM 容量扩展">
      <g className={className}>
        <Panel x={6} y={14} w={296} h={334} />
        <Txt x={16} y={34} anchor="start" size={12.5} bold>DRAM 存储单元（1T1C）与刷新</Txt>

        {/* word line X */}
        <Txt x={26} y={66} anchor="start" size={10.5} bold color={K.teal}>X（行选线）</Txt>
        <Wire points={[[40, 80], [112, 80]]} color={K.teal} width={1.8} />

        {/* access transistor T as switch box */}
        <rect x={92} y={98} width={40} height={26} rx={4} fill="#f6f4ee" stroke={K.ink} strokeWidth={2} />
        <Txt x={112} y={115} size={11} bold>T</Txt>
        <Wire points={[[112, 80], [112, 98]]} color={K.teal} width={1.8} />
        <Wire points={[[92, 111], [52, 111]]} />
        <Wire points={[[132, 111], [186, 111]]} />

        {/* storage capacitor */}
        <Wire points={[[52, 111], [52, 138]]} />
        <Wire points={[[34, 138], [70, 138]]} width={3} />
        <Wire points={[[34, 148], [70, 148]]} width={3} />
        <Wire points={[[52, 148], [52, 166]]} />
        <Gnd x={52} y={166} />
        <Txt x={78} y={146} anchor="start" size={10.5} bold>C（存储电荷）</Txt>
        <Txt x={16} y={196} anchor="start" size={10.5} color={K.muted}>1 个 MOS 管 T + 1 个电容 C = 1 bit</Txt>

        {/* bit line and sense/refresh */}
        <Wire points={[[186, 66], [186, 304]]} />
        <Txt x={186} y={58} size={10.5} bold>位线 B</Txt>
        <Dot x={186} y={111} />
        <rect x={214} y={74} width={82} height={62} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={255} y={94} size={10} bold>灵敏放大 /</Txt>
        <Txt x={255} y={110} size={10} bold>刷新缓冲</Txt>
        <Txt x={255} y={126} size={9} color={K.muted}>DO / DI</Txt>
        <Wire points={[[186, 90], [214, 90]]} />
        <Wire points={[[186, 122], [214, 122]]} />
        <Wire points={[[255, 74], [255, 62]]} color={K.acc} width={1.8} />
        <Txt x={255} y={56} size={9.5} color={K.acc} bold>R（刷新）</Txt>
        <Wire points={[[255, 136], [255, 156]]} />
        <Txt x={255} y={169} size={9.5} color={K.muted} mono>DO / DI</Txt>

        <Txt x={14} y={224} anchor="start" size={9.8}>写：X=1、WE=0，T 导通，DI 经位线对 C 充/放电。</Txt>
        <Txt x={14} y={243} anchor="start" size={9.8}>读：X=1、WE=1，C 与位线共享电荷，由灵敏放大器读出。</Txt>
        <Txt x={14} y={262} anchor="start" size={9.8} color={K.acc}>读出破坏电荷：读的同时令 R 有效，经刷新缓冲回写 C。</Txt>
        <Txt x={14} y={281} anchor="start" size={9.8}>DRAM 必须周期性刷新（按行）；T 截止时靠 C 保持电荷。</Txt>
        <Txt x={14} y={300} anchor="start" size={9.8}>每 bit 仅 1T1C → 集成度高、成本低，常用于主存。</Txt>
        <Txt x={14} y={320} anchor="start" size={9.4} color={K.muted}>SRAM 每 bit 6 管，静态锁存、无需刷新、速度快但集成度低。</Txt>
        <Txt x={14} y={338} anchor="start" size={9.6} color={K.muted}>刷新放大器读出整行并回写；地址按行计数依次刷新。</Txt>

        {/* right: capacity expansion */}
        <Txt x={312} y={32} anchor="start" size={12} bold>RAM 容量扩展：k = (N总/N片) × (m总/m片)</Txt>

        {/* 1 bit expansion */}
        <Txt x={312} y={54} anchor="start" size={11} bold color={K.teal}>① 位扩展：4K×4 → 4K×16（4 片并联）</Txt>
        <Wire points={[[326, 68], [518, 68]]} color={K.muted} width={1.4} />
        <Txt x={326} y={64} anchor="start" size={8.5} color={K.muted}>A0~A11 / CE / WE 共用</Txt>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Wire points={[[346 + i * 48, 68], [346 + i * 48, 78]]} width={1.4} />
            <rect x={328 + i * 48} y={78} width={44} height={22} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.6} />
            <Txt x={350 + i * 48} y={93} size={9.5} bold>4K×4</Txt>
            <Wire points={[[350 + i * 48, 100], [350 + i * 48, 108]]} width={1.4} />
            <Txt x={350 + i * 48} y={120} size={8} color={K.muted}>{bitChips[i]}</Txt>
          </g>
        ))}
        <Txt x={532} y={92} anchor="start" size={9} color={K.muted}>数据位</Txt>
        <Txt x={532} y={105} anchor="start" size={9} color={K.muted}>4 → 16</Txt>
        <Txt x={312} y={138} anchor="start" size={9.8}>地址、片选、写使能共用，各片 I/O0~3 分别接 D0~D15。</Txt>

        {/* 2 word expansion */}
        <Txt x={312} y={158} anchor="start" size={11} bold color={K.teal}>② 字扩展：8K×8 → 32K×8（4 片 + 74139）</Txt>
        <rect x={326} y={168} width={162} height={20} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={1.5} />
        <Txt x={407} y={182} size={9} bold>74139：A14A13 → Y0~Y3 片选</Txt>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Wire points={[[346 + i * 48, 188], [346 + i * 48, 198]]} width={1.4} />
            <rect x={328 + i * 48} y={198} width={44} height={22} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.6} />
            <Txt x={350 + i * 48} y={213} size={9.5} bold>8K×8</Txt>
          </g>
        ))}
        <Txt x={520} y={188} anchor="start" size={8.5} color={K.muted}>← Y0~Y3 片选</Txt>
        <Txt x={312} y={236} anchor="start" size={9.8}>A12~A0、D7~D0 并联；四片地址范围 0000H~1FFFH、</Txt>
        <Txt x={312} y={252} anchor="start" size={9.8}>2000H~3FFFH、4000H~5FFFH、6000H~7FFFH；A0~A14。</Txt>

        {/* 3 combined */}
        <Txt x={312} y={274} anchor="start" size={11} bold color={K.teal}>③ 字位同时扩展：256×4 → 512×8</Txt>
        <rect x={312} y={282} width={310} height={64} rx={6} fill="#f6f4ee" stroke={K.faint} strokeWidth={1.3} />
        <Txt x={322} y={299} anchor="start" size={9.8}>芯片数 k = (512/256) × (8/4) = 4 片；</Txt>
        <Txt x={322} y={316} anchor="start" size={9.8}>A7~A0 并联；A8 选上/下 256 字组；每组两片位扩展：</Txt>
        <Txt x={322} y={333} anchor="start" size={9.8}>一片出 D0~D3，另一片出 D4~D7 → 系统 A0~A8、D0~D7。</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd7-rom-array': D7RomArray,
  'd7-rom-lut-types': D7RomLutTypes,
  'd7-sram': D7Sram,
  'd7-dram-expansion': D7DramExpansion,
};
