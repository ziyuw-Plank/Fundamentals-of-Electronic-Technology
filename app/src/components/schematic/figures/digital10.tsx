import type { ComponentType, ReactNode } from 'react';
import { Arrow, Block, C, Dot, Fig, Gnd, ICBox, K, OpAmp, Txt, Wave, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

/** Horizontal resistor body 40×14 with leads ±28; label inside. */
function ResH({ x, y, label = 'R' }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <path d={`M${x - 28} ${y} H${x - 14} M${x + 14} ${y} H${x + 28}`} stroke={K.ink} strokeWidth={2.1} />
      <rect x={x - 14} y={y - 7} width={28} height={14} rx={1.5} fill={K.paper} stroke={K.ink} strokeWidth={2.1} />
      <Txt x={x} y={y + 4} size={9.5} bold>{label}</Txt>
    </g>
  );
}

/** Vertical resistor body 12×24 with leads ±22. */
function ResV({ x, y, label, side = 'left' }: { x: number; y: number; label?: string; side?: 'left' | 'right' }) {
  return (
    <g>
      <path d={`M${x} ${y - 22} V${y - 12} M${x} ${y + 12} V${y + 22}`} stroke={K.ink} strokeWidth={2.1} />
      <rect x={x - 6} y={y - 12} width={12} height={24} rx={1.5} fill={K.paper} stroke={K.ink} strokeWidth={2.1} />
      {label ? (
        <Txt x={x + (side === 'left' ? -11 : 11)} y={y + 4} size={9.5} anchor={side === 'left' ? 'end' : 'start'} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/** Vertical capacitor body, leads ±24, plates ±4. */
function CapV({ x, y, label, side = 'left' }: { x: number; y: number; label?: string; side?: 'left' | 'right' }) {
  return (
    <g>
      <path d={`M${x} ${y - 24} V${y - 4} M${x} ${y + 4} V${y + 24}`} stroke={K.ink} strokeWidth={2.1} />
      <path d={`M${x - 11} ${y - 4} H${x + 11} M${x - 11} ${y + 4} H${x + 11}`} stroke={K.ink} strokeWidth={2.6} />
      {label ? (
        <Txt x={x + (side === 'left' ? -14 : 14)} y={y + 4} size={9.5} anchor={side === 'left' ? 'end' : 'start'} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

function SwitchBox({ x, y, label, w = 24, h = 14 }: { x: number; y: number; label: string; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
      <Txt x={x} y={y + 3.5} size={9} bold>{label}</Txt>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 1. 权电阻网络 DAC + 倒 T 形 R-2R 网络 DAC                           */
/* ------------------------------------------------------------------ */
export function D10DacResistor({ className }: P) {
  const rows = [88, 111, 134, 157];
  const swLabels = ['S0', 'S1', 'S2', 'S3'];
  const dLabels = ['D0', 'D1', 'D2', 'D3'];
  const rLabels = ['R', 'R/2', 'R/4', 'R/8'];
  const nodes = [350, 422, 494, 566];
  const branches = ['S0', 'S1', 'S2', 'S3'];
  const dbits = ['D0', 'D1', 'D2', 'D3'];
  const cur = ['I/16', 'I/8', 'I/4', 'I/2'];
  return (
    <Frame label="权电阻网络DAC与倒T形R-2R网络DAC">
      <g className={className}>
        <Wire points={[[318, 16], [318, 344]]} color={K.faint} width={1.4} dashed />
        {/* (a) weighted resistor */}
        <Txt x={160} y={26} size={12.5} bold>（a）4 位权电阻网络 DAC</Txt>
        {/* VREF rail */}
        <circle cx={62} cy={205} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[62, 205], [62, 88]]} />
        <Txt x={62} y={222} size={10.5} bold>VREF</Txt>
        {rows.map((y, i) => (
          <g key={y}>
            <Wire points={[[62, y], [96, y]]} />
            <Txt x={78} y={y - 7} anchor="middle" size={8.5} color={K.teal} bold>{dLabels[i]}</Txt>
            <SwitchBox x={108} y={y} label={swLabels[i]} />
            <Wire points={[[120, y], [120, y]]} />
            <ResH x={148} y={y} label={rLabels[i]} />
            <Wire points={[[176, y], [210, y]]} />
          </g>
        ))}
        <Wire points={[[210, 88], [210, 122]]} />
        <Dot x={210} y={122} />
        {/* op-amp */}
        <OpAmp x={242} y={140} label="A" size={0.9} />
        <Wire points={[[210, 122], [208, 122]]} />
        <Wire points={[[208, 158], [190, 158], [190, 184]]} />
        <Gnd x={190} y={184} />
        {/* Rf */}
        <Wire points={[[210, 122], [210, 66], [230, 66]]} />
        <ResH x={258} y={66} label="Rf = R" />
        <Wire points={[[286, 66], [298, 66], [298, 140]]} />
        <Dot x={298} y={140} />
        <Wire points={[[276, 140], [308, 140]]} />
        <circle cx={311} cy={140} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={311} y={160} size={11} bold italic>vO</Txt>
        {/* notes */}
        <Txt x={160} y={208} size={9.5} color={K.teal} bold>i0 = VREF·D0/R，i1 = 2VREF·D1/R</Txt>
        <Txt x={160} y={224} size={9.5} color={K.teal} bold>i2 = 4VREF·D2/R，i3 = 8VREF·D3/R</Txt>
        <Txt x={160} y={248} size={9.8} color={K.ink} bold>vO = −Rf(i3+i2+i1+i0)</Txt>
        <Txt x={160} y={266} size={9.8} color={K.ink} bold>= −VREF(D3·2³+D2·2²+D1·2¹+D0·2⁰)</Txt>
        <Txt x={160} y={284} size={9.8} color={K.ink} bold>= −VREF·N_B　（Rf = R）</Txt>
        <Txt x={160} y={310} size={9.2} color={K.muted}>支路电阻 R、R/2、R/4、R/8 按位权递减；阻值种类多，</Txt>
        <Txt x={160} y={326} size={9.2} color={K.muted}>精度与温度系数难匹配，位数高时难以集成</Txt>
        <Txt x={160} y={344} size={9.2} color={K.teal} bold>改进：倒 T 形 R-2R 网络只用 R 和 2R 两种电阻</Txt>

        {/* (b) inverted R-2R ladder */}
        <Txt x={480} y={26} size={12.5} bold>（b）倒 T 形 R-2R 网络 DAC</Txt>
        {/* VREF at right end */}
        <Txt x={618} y={140} size={10.5} bold>VREF</Txt>
        <circle cx={619} cy={150} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[616, 150], [566, 150]]} />
        {/* ladder nodes y=150 */}
        {nodes.map((x, i) => (
          <g key={x}>
            <Dot x={x} y={150} />
            {i < nodes.length - 1 ? (
              <>
                <Wire points={[[x, 150], [x + 8, 150]]} />
                <ResH x={x + 36} y={150} label="R" />
                <Wire points={[[x + 64, 150], [nodes[i + 1], 150]]} />
              </>
            ) : null}
            {/* 2R branch upward to switch */}
            <Wire points={[[x, 150], [x, 142]]} />
            <ResV x={x} y={120} label="2R" side={i === 3 ? 'left' : 'left'} />
            <Wire points={[[x, 98], [x, 95]]} />
            <SwitchBox x={x} y={88} label={branches[i]} />
            <Txt x={x + 18} y={92} anchor="start" size={8.5} color={K.teal} bold>{dbits[i]}</Txt>
            <Wire points={[[x, 81], [x, 57]]} />
            <Txt x={x} y={166} size={8.8} color={K.teal} bold>{cur[i]}</Txt>
          </g>
        ))}
        {/* summing bus */}
        <Wire points={[[340, 57], [566, 57]]} />
        <Wire points={[[520, 57], [520, 137], [551, 137]]} />
        <Dot x={520} y={137} />
        {/* op-amp */}
        <OpAmp x={585} y={155} label="A" size={0.9} />
        <Wire points={[[551, 173], [538, 173], [538, 192]]} />
        <Gnd x={538} y={192} />
        {/* Rf */}
        <Wire points={[[520, 137], [520, 108], [528, 108]]} />
        <ResH x={558} y={108} label="Rf" />
        <Wire points={[[586, 108], [615, 108], [615, 155]]} />
        <Dot x={615} y={155} />
        <Wire points={[[615, 155], [636, 155]]} />
        <circle cx={638} cy={155} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={604} y={180} size={11} bold italic>vO</Txt>
        {/* formulas */}
        <Txt x={480} y={214} size={9.3} color={K.teal} bold>I3 = VREF/2R，I2 = VREF/4R，I1 = VREF/8R，I0 = VREF/16R</Txt>
        <Txt x={480} y={230} size={9.3} color={K.muted}>总电流 I = VREF/R；Di=1 接虚地、Di=0 接地，支路电流恒定</Txt>
        <Txt x={480} y={250} size={9.8} color={K.ink} bold>iΣ = I0+I1+I2+I3</Txt>
        <Txt x={480} y={268} size={9.8} color={K.ink} bold>vO = −iΣRf = −(VREF·Rf/(2ⁿR))·ΣDi·2ⁱ = −K·N_B</Txt>
        <Txt x={480} y={286} size={9.2} color={K.muted}>K = VREF·Rf/(2ⁿR)，N_B = ΣDi·2ⁱ；n 位分辨率 1/(2ⁿ−1)</Txt>
        <Txt x={480} y={310} size={9.3} color={K.teal} bold>集成 AD7533（10 位 CMOS 电流开关型）</Txt>
        <Txt x={480} y={327} size={9.3} color={K.muted}>vO = −(VREF/2¹⁰)(Rf/R)·Σ Di·2ⁱ</Txt>
        <Txt x={480} y={344} size={9.2} color={K.muted}>需外接运放；Rf 可用内部电阻或外接电阻；D0~D9 为 10 位输入</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 2. 权电流型 DAC + AD7533 集成 DAC                                  */
/* ------------------------------------------------------------------ */
export function D10DacCurrent({ className }: P) {
  const xs = [48, 86, 124, 162];
  const isrc = ['I/2', 'I/4', 'I/8', 'I/16'];
  const sw = ['S3', 'S2', 'S1', 'S0'];
  const db = ['D3', 'D2', 'D1', 'D0'];
  return (
    <Frame label="权电流型DAC与AD7533集成DAC">
      <g className={className}>
        <Wire points={[[318, 16], [318, 344]]} color={K.faint} width={1.4} dashed />
        {/* (a) weighted current */}
        <Txt x={160} y={26} size={12.5} bold>（a）4 位权电流型 DAC</Txt>
        {xs.map((x, i) => (
          <g key={x}>
            <Txt x={x} y={64} size={9.5} color={K.teal} bold>{isrc[i]}</Txt>
            <circle cx={x} cy={88} r={13} fill={K.paper} stroke={K.ink} strokeWidth={2} />
            <path d={`M${x} ${yOut(88)} V${104} M${x - 4} ${100} L${x} ${106} L${x + 4} ${100}`} stroke={K.ink} strokeWidth={1.8} fill="none" />
            <Wire points={[[x, 101], [x, 123]]} />
            <SwitchBox x={x} y={130} label={sw[i]} />
            <Txt x={x + 15} y={134} anchor="start" size={8.5} color={K.teal} bold>{db[i]}</Txt>
            <Wire points={[[x, 137], [x, 167]]} />
          </g>
        ))}
        {/* summing bus y=167 */}
        <Wire points={[[48, 167], [214, 167]]} />
        <Dot x={124} y={167} />
        <OpAmp x={248} y={185} label="A" size={0.9} />
        <Wire points={[[214, 203], [198, 203], [198, 224]]} />
        <Gnd x={198} y={224} />
        {/* Rf */}
        <Wire points={[[196, 167], [196, 120], [212, 120]]} />
        <Dot x={196} y={167} />
        <ResH x={240} y={120} label="Rf" />
        <Wire points={[[268, 120], [300, 120], [300, 185]]} />
        <Dot x={300} y={185} />
        <Wire points={[[282, 185], [308, 185]]} />
        <circle cx={311} cy={185} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={311} y={205} size={11} bold italic>vO</Txt>
        {/* notes */}
        <Txt x={160} y={230} size={9.4} color={K.muted}>Di=1：Si 接运放反相端（虚地）；Di=0：Si 接地</Txt>
        <Txt x={160} y={252} size={9.8} color={K.ink} bold>vO = −Rf(I/2·D3 + I/4·D2 + I/8·D1 + I/16·D0)</Txt>
        <Txt x={160} y={270} size={9.8} color={K.ink} bold>= −(I·Rf/2⁴)·(D3·2³ + D2·2² + D1·2¹ + D0·2⁰)</Txt>
        <Txt x={160} y={292} size={9.2} color={K.muted}>实际电路：IREF = VREF/R1，运放 A2 与 BJT T0~T3（发射极 2R）</Txt>
        <Txt x={160} y={308} size={9.2} color={K.muted}>构成恒流源，各管发射结电压相等，权电流不受开关导通</Txt>
        <Txt x={160} y={324} size={9.2} color={K.muted}>电阻和压降影响，降低对开关的要求、提高转换精度</Txt>
        <Txt x={160} y={344} size={9.3} color={K.teal} bold>vO = (Rf·VREF/(2⁴R1))·ΣDi·2ⁱ</Txt>

        {/* (b) AD7533 */}
        <Txt x={480} y={26} size={12.5} bold>（b）集成 DAC AD7533（10 位）</Txt>
        <ICBox
          x={420}
          y={150}
          w={120}
          h={150}
          title="AD7533"
          sub="10 位 CMOS 电流开关"
          pins={[
            { y: 112, label: 'VREF', side: 'left' },
            { y: 185, label: 'D0~D9', side: 'left' },
            { y: 115, label: 'IOUT1', side: 'right' },
            { y: 145, label: 'IOUT2', side: 'right' },
            { y: 175, label: 'RF', side: 'right' },
          ]}
        />
        {/* VREF */}
        <Wire points={[[330, 112], [302, 112]]} />
        <circle cx={298} cy={112} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={298} y={96} size={10} bold>VREF</Txt>
        {/* D0-D9 bus */}
        <Wire points={[[330, 185], [330, 185]]} />
        <Txt x={316} y={189} anchor="end" size={9.5} color={K.teal} bold>D0~D9</Txt>
        <Txt x={356} y={204} size={9} color={K.muted}>10 位数字输入</Txt>
        {/* op-amp A */}
        <OpAmp x={562} y={120} label="A" size={0.9} />
        <Wire points={[[510, 115], [520, 115], [520, 102], [528, 102]]} />
        <Wire points={[[510, 145], [520, 145], [520, 138], [528, 138]]} />
        <Wire points={[[520, 138], [513, 138], [513, 160]]} />
        <Gnd x={513} y={160} />
        {/* RF feedback */}
        <Wire points={[[510, 175], [518, 175], [518, 198], [614, 198], [614, 120]]} />
        <Wire points={[[598, 120], [616, 120]]} />
        <Dot x={602} y={120} />
        <circle cx={620} cy={120} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={612} y={142} size={11} bold italic>vO</Txt>
        <Txt x={566} y={210} size={9} color={K.muted}>RF：内接反馈电阻</Txt>
        {/* notes */}
        <Txt x={480} y={234} size={9.6} color={K.ink} bold>vO = −(VREF/2¹⁰)(Rf/R)·Σ Di·2ⁱ</Txt>
        <Txt x={480} y={252} size={9.2} color={K.muted}>需外接运放；IOUT1、IOUT2 为电流输出端</Txt>
        <Txt x={480} y={270} size={9.2} color={K.teal} bold>可编程增益：vO/vI = −2¹⁰ / ΣDi·2ⁱ</Txt>
        <Txt x={480} y={288} size={9.2} color={K.muted}>阶梯波：AD7533 + 74LVC163（NAND Q0,Q3→CR̄）组成十进制计数</Txt>
        <Txt x={480} y={306} size={9.2} color={K.muted}>单极性：vO = VREF·N_B/256（8 位例），0 ~ (255/256)VREF</Txt>
        <Txt x={480} y={324} size={9.2} color={K.muted}>双极性：偏移二进制或 2 的补码，VLSB = VREF/256</Txt>
        <Txt x={480} y={342} size={9.2} color={K.muted}>分辨率 1/(2ⁿ−1)；误差：比例系数、失调、非线性</Txt>
      </g>
    </Frame>
  );
}

function yOut(y: number) {
  return y - 13;
}

/* ------------------------------------------------------------------ */
/* 3. A/D 四个过程、采样保持、量化与误差                               */
/* ------------------------------------------------------------------ */
export function D10AdcSteps({ className }: P) {
  const steps = ['采样', '保持', '量化', '编码'];
  return (
    <Frame label="A/D转换的四个过程、采样保持电路与量化误差">
      <g className={className}>
        <Wire points={[[318, 16], [318, 344]]} color={K.faint} width={1.4} dashed />
        {/* (a) four steps + S/H */}
        <Txt x={160} y={26} size={12.5} bold>（a）A/D 转换的四个过程与采样保持</Txt>
        <Arrow from={[8, 68]} to={[34, 68]} color={K.ink} width={1.6} />
        <Txt x={8} y={54} anchor="start" size={9.5} bold italic>vI(t)</Txt>
        {steps.map((s, i) => (
          <g key={s}>
            <Block x={64 + i * 64} y={68} w={54} h={32} title={s} fs={11} />
            {i < 3 ? <Arrow from={[92 + i * 64, 68]} to={[100 + i * 64, 68]} width={1.6} /> : null}
          </g>
        ))}
        <Arrow from={[284, 68]} to={[310, 68]} width={1.6} />
        <Txt x={296} y={54} size={9} bold>数字量</Txt>
        <Txt x={160} y={104} size={9.6} color={K.teal} bold>采样定理：fs ≥ 2f_imax；采样后保持、量化、编码</Txt>
        {/* S/H circuit */}
        <circle cx={22} cy={175} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[22, 175], [58, 175]]} />
        <Txt x={20} y={158} size={9.5} bold italic>vI(t)</Txt>
        <path d="M58 155 L58 195 L92 175 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} strokeLinejoin="round" />
        <Txt x={70} y={180} size={10} bold>A1</Txt>
        <Wire points={[[92, 175], [116, 175]]} />
        <Dot x={116} y={175} />
        <path d="M116 175 L132 165" stroke={K.ink} strokeWidth={2.2} />
        <Txt x={108} y={158} size={9.5} bold>S</Txt>
        <Wire points={[[134, 175], [164, 175]]} />
        <Dot x={148} y={175} />
        <Wire points={[[148, 175], [148, 181]]} />
        <CapV x={148} y={205} label="CH" side="left" />
        <Wire points={[[148, 229], [148, 234]]} />
        <Gnd x={148} y={234} />
        <path d="M164 155 L164 195 L198 175 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} strokeLinejoin="round" />
        <Txt x={176} y={180} size={10} bold>A2</Txt>
        <Wire points={[[198, 175], [236, 175]]} />
        <circle cx={240} cy={175} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={246} y={179} anchor="start" size={10} bold italic>vO</Txt>
        {/* control box */}
        <rect x={104} y={254} width={150} height={26} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={1.8} />
        <Txt x={179} y={271} size={9.5} bold>采样—保持控制电路</Txt>
        <Wire points={[[124, 254], [124, 190], [128, 190]]} color={K.acc} width={1.5} dashed />
        <Txt x={136} y={246} size={8.8} color={K.acc} bold>S(t)</Txt>
        <Txt x={160} y={298} size={9.4} color={K.muted}>S(t)=1：开关闭合，采样（vO 跟随 vI，CH 充电）</Txt>
        <Txt x={160} y={315} size={9.4} color={K.muted}>S(t)=0：开关断开，保持（CH 保持采样电压）</Txt>
        <Txt x={160} y={332} size={9.4} color={K.muted}>采样脉冲宽度 τ，采样周期 TS；转换期间 vO 稳定</Txt>
        <Txt x={160} y={348} size={9.2} color={K.muted}>电路：A1 缓冲放大 + 模拟开关 + 保持电容 CH + A2 输出缓冲</Txt>

        {/* (b) quantization */}
        <Txt x={480} y={26} size={12.5} bold>（b）量化与编码（0～1 V，3 位）</Txt>
        <rect x={332} y={46} width={292} height={116} rx={8} fill="#fbfaf6" stroke={K.ink} strokeWidth={1.6} />
        <Txt x={346} y={66} anchor="start" size={11} bold>① 只舍不入量化</Txt>
        <Txt x={346} y={86} anchor="start" size={10} color={K.teal} bold>Δ = 1LSB = 1/8 V = 0.125 V</Txt>
        <Txt x={346} y={104} anchor="start" size={9.6} color={K.muted}>不足 1Δ 舍弃，≥1Δ 按 1Δ 计</Txt>
        <Txt x={346} y={122} anchor="start" size={9.6} color={K.muted}>0 ~ 7/8 V → 量化电平 0 ~ 7Δ → 编码 000~111</Txt>
        <Txt x={346} y={142} anchor="start" size={9.8} bold>最大量化误差 εmax = 1LSB = 1/8 V</Txt>

        <rect x={332} y={174} width={292} height={116} rx={8} fill="#fbfaf6" stroke={K.ink} strokeWidth={1.6} />
        <Txt x={346} y={194} anchor="start" size={11} bold>② 四舍五入量化</Txt>
        <Txt x={346} y={214} anchor="start" size={10} color={K.teal} bold>Δ = 1LSB = 2/15 V</Txt>
        <Txt x={346} y={232} anchor="start" size={9.6} color={K.muted}>不足 Δ/2 舍弃，≥Δ/2 进 1Δ</Txt>
        <Txt x={346} y={250} anchor="start" size={9.6} color={K.muted}>量化电平：0, Δ, 2Δ, …, 7Δ = 14/15 V</Txt>
        <Txt x={346} y={270} anchor="start" size={9.8} bold>最大量化误差 εmax = LSB/2 = 1/15 V</Txt>

        <Txt x={480} y={310} size={9.8} color={K.ink} bold>Δ = 1LSB；只舍不入 εmax = Δ；四舍五入 εmax = Δ/2</Txt>
        <Txt x={480} y={327} size={9.4} color={K.muted}>量化误差属原理误差，无法消除；位数 n 越多，Δ 越小，误差越小</Txt>
        <Txt x={480} y={344} size={9.4} color={K.muted}>编码：量化后的数值用二进制代码表示，即 ADC 输出数字量</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 4. 并行比较型 ADC + 逐次比较型 ADC                                  */
/* ------------------------------------------------------------------ */
export function D10AdcFlashSar({ className }: P) {
  const taps = [70, 96, 122, 148, 174, 200, 226];
  const th = ['13/15', '11/15', '9/15', '7/15', '5/15', '3/15', '1/15'];
  const resY = [58, 82, 108, 134, 160, 186, 212, 240];
  return (
    <Frame label="并行比较型ADC与逐次比较型ADC">
      <g className={className}>
        <Wire points={[[320, 16], [320, 344]]} color={K.faint} width={1.4} dashed />
        {/* (a) flash */}
        <Txt x={160} y={26} size={12.5} bold>（a）并行比较型 ADC（3 位）</Txt>
        <Txt x={70} y={42} size={10} bold>VREF</Txt>
        <Wire points={[[70, 46], [70, 270]]} />
        {resY.map((y, i) => (
          <g key={y}>
            <rect x={64} y={y - 6} width={12} height={12} rx={1} fill={K.paper} stroke={K.ink} strokeWidth={1.7} />
            {i === 0 ? <Txt x={54} y={y + 3} anchor="end" size={8.5} bold>R</Txt> : null}
            {i === 7 ? <Txt x={54} y={y + 3} anchor="end" size={8} bold>R/2</Txt> : null}
          </g>
        ))}
        <Wire points={[[70, 246], [70, 268]]} />
        <Wire points={[[55, 268], [85, 268]]} />
        <Wire points={[[62, 273], [78, 273]]} />
        <Wire points={[[66, 278], [74, 278]]} />
        {taps.map((y, i) => (
          <g key={y}>
            <Wire points={[[70, y], [146, y]]} />
            <Txt x={58} y={y - 3} anchor="end" size={8} color={K.teal} bold>{th[i]}</Txt>
            <path d={`M146 ${y - 12} L146 ${y + 12} L170 ${y} Z`} fill={K.paper} stroke={K.ink} strokeWidth={1.9} strokeLinejoin="round" />
            <Txt x={150} y={y - 4} size={8} bold>+</Txt>
            <Txt x={150} y={y + 11} size={9} bold>−</Txt>
            <Txt x={180} y={y + 3} anchor="start" size={8} bold>C{i + 1}</Txt>
            <Wire points={[[126, y + 7], [146, y + 7]]} />
            <Wire points={[[170, y], [204, y]]} />
          </g>
        ))}
        {/* vI bus */}
        <Wire points={[[126, 60], [126, 252]]} color={K.acc} width={2} />
        <Wire points={[[126, 252], [126, 264]]} />
        <circle cx={126} cy={268} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={126} y={284} size={9.5} bold italic>vI</Txt>
        {/* encoder */}
        <rect x={204} y={52} width={78} height={212} rx={6} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={243} y={92} size={10} bold>D 锁存器</Txt>
        <Txt x={243} y={110} size={10} bold>+</Txt>
        <Txt x={243} y={128} size={10} bold>优先编码器</Txt>
        <Txt x={243} y={160} size={8.5} color={K.muted}>Q1~Q7 → 编码</Txt>
        <Wire points={[[282, 120], [306, 120]]} />
        <circle cx={309} cy={120} r={2.8} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={300} y={112} anchor="end" size={9} bold>D2</Txt>
        <Wire points={[[282, 146], [306, 146]]} />
        <circle cx={309} cy={146} r={2.8} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={300} y={138} anchor="end" size={9} bold>D1</Txt>
        <Wire points={[[282, 172], [306, 172]]} />
        <circle cx={309} cy={172} r={2.8} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={300} y={164} anchor="end" size={9} bold>D0</Txt>
        <Wire points={[[243, 210], [243, 238]]} color={K.muted} width={1.4} />
        <Txt x={250} y={234} anchor="start" size={8.5} color={K.muted}>CP</Txt>
        {/* notes */}
        <Txt x={160} y={296} size={9.2} color={K.teal} bold>阈值 Vk = (2k−1)VREF/15（k=1…7）</Txt>
        <Txt x={160} y={312} size={9} color={K.muted}>3 位：7 个比较器 + 7 个 D 触发器 + 8 个电阻（含 R/2）</Txt>
        <Txt x={160} y={328} size={9} color={K.muted}>例：vI = 8VREF/15 → 比较器 0001111 → 输出 100</Txt>
        <Txt x={160} y={344} size={9} color={K.muted}>最快；位数↑ 元件数指数↑；AD9012/AD9002（8 位）、AD9020（10 位）</Txt>

        {/* (b) SAR */}
        <Txt x={480} y={26} size={12.5} bold>（b）逐次逼近型 ADC（SAR）</Txt>
        {/* comparator */}
        <Txt x={338} y={104} size={9} bold italic>vI</Txt>
        <Wire points={[[342, 112], [352, 112]]} />
        <path d="M352 104 L352 140 L378 122 Z" fill={K.paper} stroke={K.ink} strokeWidth={2} strokeLinejoin="round" />
        <Txt x={356} y={110} size={8} bold>+</Txt>
        <Txt x={356} y={138} size={9} bold>−</Txt>
        <Txt x={362} y={154} anchor="start" size={8} color={K.muted}>电压比较器</Txt>
        <Wire points={[[378, 122], [411, 122]]} />
        <Arrow from={[378, 122]} to={[410, 122]} width={1.6} />
        {/* control logic */}
        <rect x={411} y={98} width={72} height={48} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={447} y={120} size={10} bold>控制逻辑</Txt>
        <Txt x={447} y={136} size={8.5} color={K.muted}>启动脉冲</Txt>
        <Wire points={[[447, 158], [447, 146]]} />
        <Arrow from={[447, 158]} to={[447, 148]} width={1.5} />
        <Txt x={447} y={172} size={8.5} color={K.acc} bold>启动</Txt>
        {/* shift register */}
        <rect x={411} y={52} width={92} height={28} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={1.9} />
        <Txt x={457} y={70} size={10} bold>移位寄存器</Txt>
        <Wire points={[[445, 80], [445, 98]]} />
        <Arrow from={[445, 80]} to={[445, 96]} width={1.5} />
        {/* clock */}
        <rect x={338} y={52} width={50} height={26} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={1.9} />
        <Txt x={363} y={69} size={10} bold>时钟</Txt>
        <Wire points={[[388, 65], [411, 65]]} />
        <Arrow from={[388, 65]} to={[409, 65]} width={1.5} />
        <Txt x={398} y={58} size={8} bold>CP</Txt>
        {/* data register */}
        <rect x={544} y={108} width={76} height={46} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={582} y={128} size={10} bold>数据</Txt>
        <Txt x={582} y={142} size={10} bold>寄存器</Txt>
        <Wire points={[[483, 122], [505, 122], [505, 131], [544, 131]]} />
        <Dot x={505} y={122} />
        <Wire points={[[620, 131], [634, 131]]} />
        <Arrow from={[620, 131]} to={[632, 131]} width={1.5} />
        <Txt x={604} y={168} size={8.6} color={K.teal} bold>Dn-1…D0</Txt>
        {/* DAC */}
        <rect x={458} y={206} width={108} height={38} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={512} y={223} size={10} bold>D/A 转换器</Txt>
        <Txt x={512} y={237} size={8.5} color={K.muted}>VREF</Txt>
        <Wire points={[[560, 154], [560, 206]]} />
        <Arrow from={[560, 172]} to={[560, 204]} width={1.5} />
        <Wire points={[[458, 225], [332, 225], [332, 134], [352, 134]]} />
        <Txt x={410} y={238} size={9} color={K.teal} bold>vO'</Txt>
        {/* example */}
        <rect x={332} y={254} width={294} height={92} rx={7} fill="#fbfaf6" stroke={K.ink} strokeWidth={1.5} />
        <Txt x={342} y={272} anchor="start" size={9.3} color={K.teal} bold>例：VREF=10 V，vI=6.84 V，8 位，CP 周期 10 μs</Txt>
        <Txt x={342} y={289} anchor="start" size={9} color={K.muted}>试探：5.000→7.500→6.250→6.875→6.5625→</Txt>
        <Txt x={342} y={304} anchor="start" size={9} color={K.muted}>　　　6.71875→6.796875→6.8359375 V</Txt>
        <Txt x={342} y={321} anchor="start" size={9.3} bold>输出 D7…D0 = 10101111（≈6.836 V）</Txt>
        <Txt x={342} y={338} anchor="start" size={9} color={K.muted}>转换时间 = 8×10 μs = 80 μs；n 位需 n 个 CP，位数↑ 精度↑</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 5. 双积分型 ADC + ADC0804 典型应用与时序                            */
/* ------------------------------------------------------------------ */
export function D10AdcDual({ className }: P) {
  return (
    <Frame label="双积分型ADC与ADC0804典型应用">
      <g className={className}>
        <Wire points={[[320, 16], [320, 344]]} color={K.faint} width={1.4} dashed />
        {/* (a) dual slope */}
        <Txt x={160} y={26} size={12.5} bold>（a）双积分型 A/D 转换器</Txt>
        {/* S1 inputs */}
        <Txt x={20} y={72} size={9.5} color={K.teal} bold>+vI</Txt>
        <Txt x={20} y={112} size={9.5} color={K.muted} bold>−VREF</Txt>
        <Wire points={[[52, 80], [70, 80]]} />
        <Wire points={[[52, 100], [70, 100]]} />
        <SwitchBox x={82} y={90} label="S1" w={26} h={40} />
        <Txt x={70} y={74} anchor="end" size={8} color={K.muted}>A</Txt>
        <Txt x={70} y={112} anchor="end" size={8} color={K.muted}>B</Txt>
        <Wire points={[[95, 88], [110, 88]]} />
        <ResH x={138} y={88} label="R" />
        {/* op-amp integrator */}
        <OpAmp x={206} y={106} label="A" size={0.9} />
        <Wire points={[[166, 88], [182, 88], [182, 88]]} />
        <Wire points={[[172, 106], [182, 106]]} />
        <Wire points={[[172, 124], [156, 124], [156, 146]]} />
        <Gnd x={156} y={146} />
        {/* feedback C */}
        <Wire points={[[182, 88], [182, 58], [190, 58]]} />
        <Dot x={182} y={88} />
        <C x={204} y={58} label="C" labelPos="top" />
        <Wire points={[[232, 58], [242, 58], [242, 106]]} />
        <Dot x={242} y={106} />
        <Txt x={214} y={74} size={8.5} color={K.muted}>S2 放电复位</Txt>
        {/* comparator */}
        <Wire points={[[242, 106], [256, 106]]} />
        <path d="M256 92 L256 120 L280 106 Z" fill={K.paper} stroke={K.ink} strokeWidth={2} strokeLinejoin="round" />
        <Txt x={266} y={104} size={8.5} bold>C</Txt>
        <Wire points={[[280, 106], [302, 106], [302, 138]]} />
        {/* gate + counter */}
        <rect x={290} y={138} width={24} height={18} rx={3} fill="#eef4f2" stroke={K.ink} strokeWidth={1.8} />
        <Txt x={302} y={151} size={9} bold>G</Txt>
        <Wire points={[[302, 156], [302, 172], [290, 172]]} />
        <rect x={150} y={172} width={140} height={48} rx={6} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={220} y={192} size={10.5} bold>n 级计数器</Txt>
        <Txt x={220} y={208} size={9} color={K.muted}>输出 Qn-1…Q0（λ）</Txt>
        <Wire points={[[310, 212], [290, 212]]} />
        <Arrow from={[310, 212]} to={[292, 212]} width={1.5} />
        <Txt x={305} y={226} anchor="end" size={9} color={K.muted}>CP</Txt>
        <Txt x={220} y={164} size={9} color={K.acc} bold>定时信号 / 比较器输出 vC</Txt>
        {/* formulas */}
        <Txt x={160} y={252} size={9.2} color={K.muted}>准备：Cr 清零、S2 闭合使 C 放电；S1 置 A（+vI）</Txt>
        <Txt x={160} y={270} size={9.3} color={K.ink} bold>第一次积分 T1=2ⁿTc：VP = −(T1/τ)·VI</Txt>
        <Txt x={160} y={288} size={9.3} color={K.ink} bold>第二次积分（S1→B，−VREF）：T2 = (VI/VREF)·T1</Txt>
        <Txt x={160} y={306} size={9.3} color={K.teal} bold>λ = T2/Tc = (2ⁿ/VREF)·VI = Qn-1…Q0</Txt>
        <Txt x={160} y={326} size={9} color={K.muted}>结果与 RC 无关；T1 内取输入平均值，抗工频干扰强</Txt>
        <Txt x={160} y={343} size={9} color={K.muted}>速度慢（几百 μs ~ 几 ms）；只要求时钟在一个周期内稳定</Txt>

        {/* (b) ADC0804 */}
        <Txt x={480} y={26} size={12.5} bold>（b）ADC0804 典型应用与时序</Txt>
        {/* control bus */}
        <Wire points={[[334, 50], [626, 50]]} width={5} />
        <Wire points={[[334, 56], [626, 56]]} width={1.2} />
        <Txt x={480} y={42} size={9.5} bold>控制总线</Txt>
        {/* ADC0804 */}
        <rect x={347} y={72} width={86} height={78} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={390} y={108} size={10.5} bold>ADC0804</Txt>
        <Txt x={390} y={124} size={8.5} color={K.muted}>8 位 A/D</Txt>
        <Txt x={338} y={114} size={8.8} bold italic>vI</Txt>
        <Arrow from={[335, 118]} to={[347, 118]} width={1.5} />
        {['CS', 'RD', 'WR', 'INTR'].map((s, i) => (
          <g key={s}>
            <Wire points={[[364 + i * 18, 72], [364 + i * 18, 56]]} />
            <circle cx={364 + i * 18} cy={70} r={2.5} fill={K.paper} stroke={K.ink} strokeWidth={1.5} />
            <Txt x={364 + i * 18} y={88} size={7.5} color={K.ink} bold>{s}</Txt>
          </g>
        ))}
        {/* data bus */}
        <Wire points={[[433, 118], [470, 118]]} />
        <Wire points={[[470, 78], [470, 182]]} width={5} />
        <Txt x={470} y={200} size={9} color={K.teal} bold>8 位数据总线</Txt>
        {/* RAM */}
        <rect x={492} y={80} width={62} height={30} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={1.8} />
        <Txt x={523} y={99} size={10} bold>RAM</Txt>
        <Wire points={[[500, 80], [500, 56]]} />
        <Txt x={500} y={72} size={7.2} color={K.muted}>CS</Txt>
        <Wire points={[[523, 110], [523, 138], [470, 138]]} />
        <Txt x={500} y={134} size={7.2} color={K.muted}>RD/WR</Txt>
        {/* micro */}
        <rect x={548} y={112} width={74} height={74} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={585} y={142} size={9.8} bold>微处理器</Txt>
        <Txt x={585} y={158} size={9} color={K.muted}>控制器</Txt>
        <Wire points={[[470, 160], [548, 160]]} />
        <Arrow from={[544, 160]} to={[548, 160]} width={1.5} />
        <Wire points={[[604, 56], [604, 112]]} />
        {/* timing rows */}
        <Txt x={336} y={220} anchor="end" size={8.6} bold>ALE</Txt>
        <Wave x={342} y={212} w={220} h={11} bits="010000" />
        <Txt x={336} y={238} anchor="end" size={8.6} bold>START</Txt>
        <Wave x={342} y={230} w={220} h={11} bits="001100" />
        <Txt x={336} y={256} anchor="end" size={8.6} bold>EOC</Txt>
        <Wave x={342} y={248} w={220} h={11} bits="111001" color={K.teal} />
        <Txt x={336} y={274} anchor="end" size={8.6} bold>OE</Txt>
        <Wave x={342} y={266} w={220} h={11} bits="000110" color={K.acc} />
        <Txt x={336} y={292} anchor="end" size={8.6} bold>数据</Txt>
        <Wave x={342} y={284} w={220} h={11} bits="....11" color={K.teal} />
        <Txt x={480} y={310} size={9} color={K.muted}>A/D 转换信号时序：ALE 锁存地址 → START 启动 → EOC 结束 → OE 输出</Txt>
        <Txt x={480} y={327} size={9} color={K.teal} bold>ADC0804：CS、RD、WR、INTR 接控制总线，D0~D7 送微处理器/RAM</Txt>
        <Txt x={480} y={344} size={9} color={K.muted}>零点/满刻度与 VREF 调节；AGND 与 DGND 分开，仅单点相连</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd10-dac-resistor': D10DacResistor,
  'd10-dac-current': D10DacCurrent,
  'd10-adc-steps': D10AdcSteps,
  'd10-adc-flash-sar': D10AdcFlashSar,
  'd10-adc-dual': D10AdcDual,
};
