import type { ComponentType, ReactNode } from 'react';
import { Arrow, Dot, Fig, Gate, K, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

function LogicBlock({ x, y, detailed = false }: { x: number; y: number; detailed?: boolean }) {
  const titles = ['与阵列', '乘积项分配', '宏单元'];
  return (
    <g>
      <rect x={x} y={y} width={176} height={76} rx={6} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
      <Txt x={x + 88} y={y + 16} size={11} bold>逻辑块 LB</Txt>
      {titles.map((t, i) => {
        const cx = x + 38 + i * 50;
        return (
          <g key={t}>
            <rect x={cx - 23} y={y + 29} width={46} height={34} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.5} />
            <Txt x={cx} y={y + 50} size={i === 1 ? 8.3 : 9.2} bold={detailed}>
              {t}
            </Txt>
            {i < 2 ? <Arrow from={[cx + 23, y + 46]} to={[cx + 27, y + 46]} width={1.4} color={K.muted} /> : null}
          </g>
        );
      })}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 8.1 CPLD 结构：逻辑块 + 可编程内部连线 + I/O 单元                    */
/* ------------------------------------------------------------------ */
export function D8Cpld({ className }: P) {
  const ioX = [80, 150, 300, 340, 490, 560];
  const dots: [number, number][] = [
    [248, 159],
    [276, 186],
    [276, 267],
    [304, 132],
    [304, 240],
    [332, 186],
    [332, 267],
    [360, 132],
    [360, 240],
    [388, 213],
  ];
  return (
    <Frame label="CPLD 内部结构">
      <g className={className}>
        {/* chip boundary */}
        <rect x={16} y={14} width={608} height={332} rx={12} fill="#fbfaf6" stroke={K.ink} strokeWidth={2.2} />
        <Txt x={26} y={30} anchor="start" size={9.5} color={K.muted}>CPLD 芯片内部</Txt>

        {/* I/O blocks top */}
        {ioX.map((x) => (
          <g key={`t${x}`}>
            <rect x={x - 19} y={24} width={38} height={22} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.6} />
            <Txt x={x} y={39} size={9.5} bold>I/O</Txt>
          </g>
        ))}
        {/* I/O blocks bottom */}
        {ioX.map((x) => (
          <g key={`b${x}`}>
            <rect x={x - 19} y={306} width={38} height={22} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.6} />
            <Txt x={x} y={321} size={9.5} bold>I/O</Txt>
          </g>
        ))}

        {/* connections I/O <-> logic / matrix */}
        {[80, 150].map((x) => (
          <g key={`ct${x}`}>
            <Wire points={[[x, 46], [x, 58]]} width={1.8} />
            <Wire points={[[x, 134], [x, 206]]} width={1.8} />
            <Wire points={[[x, 282], [x, 306]]} width={1.8} />
          </g>
        ))}
        {[490, 560].map((x) => (
          <g key={`ct2${x}`}>
            <Wire points={[[x, 46], [x, 58]]} width={1.8} />
            <Wire points={[[x, 134], [x, 206]]} width={1.8} />
            <Wire points={[[x, 282], [x, 306]]} width={1.8} />
          </g>
        ))}
        {[300, 340].map((x) => (
          <g key={`cm${x}`}>
            <Wire points={[[x, 46], [x, 62]]} width={1.8} />
            <Wire points={[[x, 298], [x, 306]]} width={1.8} />
          </g>
        ))}

        {/* four logic blocks */}
        <LogicBlock x={30} y={58} detailed />
        <LogicBlock x={434} y={58} />
        <LogicBlock x={30} y={206} />
        <LogicBlock x={434} y={206} />

        {/* block <-> matrix */}
        <Wire points={[[206, 102], [222, 102]]} color={K.acc} />
        <Wire points={[[206, 250], [222, 250]]} color={K.acc} />
        <Wire points={[[434, 102], [418, 102]]} color={K.acc} />
        <Wire points={[[434, 250], [418, 250]]} color={K.acc} />

        {/* programmable interconnect matrix */}
        <rect x={222} y={62} width={196} height={236} rx={7} fill="#f6f4ee" stroke={K.acc} strokeWidth={1.8} strokeDasharray="6 5" />
        <Txt x={320} y={86} size={12} bold>可编程内部连线矩阵</Txt>
        <Txt x={320} y={102} size={9.5} color={K.muted}>E2CMOS 开关矩阵</Txt>
        {[132, 159, 186, 213, 240, 267].map((y) => (
          <Wire key={y} points={[[238, y], [402, y]]} color={K.muted} width={1.2} />
        ))}
        {[248, 276, 304, 332, 360, 388].map((x) => (
          <Wire key={x} points={[[x, 118], [x, 280]]} color={K.muted} width={1.2} />
        ))}
        {dots.map(([x, y], i) => (
          <Dot key={i} x={x} y={y} r={3.1} color={K.acc} />
        ))}
        <Txt x={320} y={292} size={9} color={K.muted}>● 编程导通（横线与纵线相连）</Txt>

        <Txt x={320} y={341} size={9.8} color={K.muted}>
          多个逻辑块（每个≈GAL）+ 可编程内部连线 + I/O 单元；配置存于 E2CMOS，掉电不丢失
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 8.2.1 FPGA 原理：LUT + D 触发器                                     */
/* ------------------------------------------------------------------ */
export function D8Fpga({ className }: P) {
  const cells = [
    { y: 84, label: 'M0 = 1' },
    { y: 114, label: 'M1 = 0' },
    { y: 144, label: 'M2 = 1' },
    { y: 174, label: 'M3 = 1' },
  ];
  return (
    <Frame label="FPGA 查找表与可编程逻辑块">
      <g className={className}>
        {/* left: 2-input LUT */}
        <rect x={6} y={14} width={298} height={334} rx={10} fill="#f6f4ee" stroke={K.faint} strokeWidth={1.4} />
        <Txt x={18} y={36} anchor="start" size={12.5} bold>2 输入 LUT（4 个 SRAM 单元）</Txt>
        {cells.map((c, i) => (
          <g key={i}>
            <rect x={30} y={c.y - 11} width={66} height={22} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
            <Txt x={63} y={c.y + 4} size={10.5} mono bold>{c.label}</Txt>
            <Wire points={[[96, c.y], [134, c.y]]} width={1.8} />
          </g>
        ))}
        {/* 4:1 mux trapezoid */}
        <path d="M134 70 L134 190 L190 174 L190 86 Z" fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={155} y={124} size={10} bold>4 选 1</Txt>
        <Txt x={155} y={139} size={9.5} color={K.muted}>MUX</Txt>
        <Wire points={[[190, 130], [232, 130]]} />
        <Txt x={244} y={135} size={13} bold>Y</Txt>
        <Arrow from={[160, 214]} to={[160, 188]} color={K.acc} width={1.8} />
        <Txt x={160} y={230} size={10.5} color={K.acc} bold>地址 S1S0 = A B</Txt>
        {['00', '01', '10', '11'].map((s, i) => (
          <Txt key={s} x={122} y={cells[i].y + 3.5} anchor="end" size={8.5} color={K.muted} mono>{s}</Txt>
        ))}

        <Txt x={156} y={254} size={10.2}>真值表 L：AB=00→1，01→0，10→1，11→1</Txt>
        <Txt x={156} y={272} size={10.2} color={K.teal} bold>⇒ 写入 M0=1，M1=0，M2=1，M3=1</Txt>
        <Txt x={156} y={296} size={10}>输出 Y = LUT[S1 S0]，即输入组合作为地址选 SRAM 位。</Txt>
        <Txt x={156} y={314} size={9.2} color={K.muted}>k 输入 LUT 存 2^k bit（k=4 → 16 bit；实际常用 4~5 输入）。</Txt>
        <Txt x={156} y={332} size={9.4} color={K.muted}>变量数多于 LUT 输入数时，用多个 LUT 和逻辑门扩展。</Txt>

        {/* right: programmable logic block + LUT expansion */}
        <rect x={308} y={14} width={324} height={334} rx={10} fill="#fbfaf6" stroke={K.faint} strokeWidth={1.4} />
        <Txt x={320} y={36} anchor="start" size={12} bold>FPGA 可编程逻辑块（LUT + 触发器）</Txt>

        {/* 4-input LUT */}
        <rect x={336} y={56} width={80} height={80} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={376} y={80} size={10.5} bold>4 输入 LUT</Txt>
        <Txt x={376} y={96} size={9} color={K.muted}>16×1 SRAM</Txt>
        <Txt x={376} y={114} size={9} color={K.muted}>查表输出 O</Txt>
        {[74, 88, 102, 116].map((y) => (
          <g key={y}>
            <Wire points={[[320, y], [336, y]]} width={1.8} />
            <Txt x={317} y={y + 3} anchor="end" size={8.5} color={K.muted}>I</Txt>
          </g>
        ))}
        {/* DFF */}
        <rect x={474} y={64} width={60} height={62} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={504} y={86} size={10.5} bold>D 触发器</Txt>
        <Txt x={504} y={100} size={8.5} color={K.muted}>FF</Txt>
        <Txt x={504} y={118} size={8.5} color={K.muted}>CLK·CE</Txt>
        <Wire points={[[416, 96], [444, 96], [444, 80], [474, 80]]} />
        <Dot x={444} y={96} />

        {/* output mux */}
        <rect x={552} y={130} width={46} height={40} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={575} y={148} size={10} bold>MUX</Txt>
        <Txt x={575} y={162} size={8.5} color={K.muted}>0 / 1</Txt>
        <Wire points={[[444, 96], [444, 146], [552, 146]]} />
        <Wire points={[[534, 80], [544, 80], [544, 160], [552, 160]]} />
        <Wire points={[[598, 150], [624, 150]]} />
        <Txt x={618} y={140} anchor="end" size={11} bold>Y</Txt>
        <Txt x={440} y={190} anchor="start" size={9.5} color={K.muted}>可编程 MUX：输出 LUT 直通或经 D 触发器同步后的信号</Txt>
        <Wire points={[[456, 196], [618, 196]]} color={K.faint} width={1} />

        {/* LUT expansion */}
        <Txt x={320} y={216} anchor="start" size={11.5} bold>LUT 扩展：F = AB + B̄C = F1 + F2</Txt>
        <rect x={320} y={228} width={62} height={26} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={351} y={245} size={10} mono bold>LUT: AB</Txt>
        <rect x={320} y={264} width={62} height={26} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={351} y={281} size={10} mono bold>LUT: B̄C</Txt>
        <Wire points={[[382, 241], [388, 241], [388, 249]]} width={1.8} />
        <Wire points={[[382, 277], [388, 277], [388, 269]]} width={1.8} />
        <Gate x={430} y={259} kind="OR" inputs={2} />
        <Wire points={[[472, 259], [530, 259]]} />
        <Txt x={538} y={264} size={13} bold>F</Txt>

        <Txt x={320} y={310} anchor="start" size={9.6}>两个 2 输入 LUT：F1=AB、F2=B̄C，经或门合并得 F。</Txt>
        <Txt x={320} y={326} anchor="start" size={9.6}>LUT 后加触发器即构成时序逻辑块；FPGA 由逻辑块、</Txt>
        <Txt x={320} y={341} anchor="start" size={9.6}>可编程互联开关、可编程 I/O 组成，配置存于 SRAM。</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 8.3 可编程逻辑器件开发流程                                          */
/* ------------------------------------------------------------------ */
function Step({
  cx,
  cy,
  w,
  title,
  l1,
  l2,
}: {
  cx: number;
  cy: number;
  w: number;
  title: string;
  l1: string;
  l2?: string;
}) {
  return (
    <g>
      <rect x={cx - w / 2} y={cy - 29} width={w} height={58} rx={8} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
      <Txt x={cx} y={cy - 10} size={11.5} bold>{title}</Txt>
      <Txt x={cx} y={cy + 8} size={9.5} color={K.muted}>{l1}</Txt>
      {l2 ? <Txt x={cx} y={cy + 22} size={9.5} color={K.muted}>{l2}</Txt> : null}
    </g>
  );
}

export function D8Flow({ className }: P) {
  return (
    <Frame label="可编程逻辑器件开发流程">
      <g className={className}>
        <Txt x={320} y={30} size={13} bold>可编程逻辑器件（CPLD / FPGA）开发流程</Txt>

        {/* row 1 */}
        <Step cx={82} cy={82} w={124} title="① 逻辑设计" l1="明确逻辑要求" l2="确定逻辑电路" />
        <Step cx={228} cy={82} w={124} title="② 设计输入" l1="原理图输入" l2="或 HDL 描述" />
        <Step cx={374} cy={82} w={124} title="③ 逻辑综合" l1="逻辑化简、优化" l2="生成网表" />
        <Step cx={530} cy={82} w={128} title="④ 功能仿真" l1="只验证逻辑功能" l2="不含延时" />

        <Arrow from={[146, 82]} to={[164, 82]} />
        <Arrow from={[292, 82]} to={[310, 82]} />
        <Arrow from={[438, 82]} to={[464, 82]} />

        {/* down to row 2 */}
        <Arrow from={[530, 112]} to={[530, 165]} />

        <Step cx={530} cy={196} w={128} title="⑤ 适配" l1="针对具体芯片" l2="布局布线 / 编程数据" />
        <Step cx={374} cy={196} w={124} title="⑥ 定时仿真" l1="包含延时信息" l2="验证时序" />
        <Step cx={218} cy={196} w={124} title="⑦ 编程下载" l1="编程数据写入芯片" l2="CPLD / FPGA" />

        <Arrow from={[464, 196]} to={[438, 196]} />
        <Arrow from={[310, 196]} to={[282, 196]} />

        {/* feedback dashed path */}
        <Wire points={[[374, 226], [374, 248], [82, 248], [82, 114]]} color={K.acc} width={1.8} dashed />
        <path d="M77 122 L82 112 L87 122" stroke={K.acc} strokeWidth={1.8} fill="none" />
        <Txt x={228} y={266} size={10.5} color={K.acc} bold>不满足要求 → 修改设计，重新综合、适配与仿真</Txt>

        {/* CPLD vs FPGA configuration cards */}
        <rect x={24} y={282} width={290} height={64} rx={8} fill="#f6f4ee" stroke={K.faint} strokeWidth={1.4} />
        <Txt x={36} y={300} anchor="start" size={10.8} bold color={K.teal}>CPLD：E²PROM 工艺，掉电不丢失</Txt>
        <Txt x={36} y={318} anchor="start" size={9.6}>编程后逻辑保持，可在系统编程（ISP）；</Txt>
        <Txt x={36} y={334} anchor="start" size={9.6}>基于与-或阵列 + 宏单元，适合控制密集型应用。</Txt>

        <rect x={326} y={282} width={290} height={64} rx={8} fill="#f6f4ee" stroke={K.faint} strokeWidth={1.4} />
        <Txt x={338} y={300} anchor="start" size={10.8} bold color={K.acc}>FPGA：SRAM 配置，掉电后丢失</Txt>
        <Txt x={338} y={318} anchor="start" size={9.6}>外部 PROM 保存编程数据，每次上电自动装载；</Txt>
        <Txt x={338} y={334} anchor="start" size={9.6}>下载需微机、编程软件与专用下载电缆（并口/USB）。</Txt>

        <Txt x={320} y={357} size={9} color={K.muted}>功能仿真通过后再适配；定时仿真包含布局布线延时，通过后才能下载。</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd8-cpld': D8Cpld,
  'd8-fpga': D8Fpga,
  'd8-flow': D8Flow,
};
