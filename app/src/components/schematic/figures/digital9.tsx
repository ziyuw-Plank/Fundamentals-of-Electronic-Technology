import type { ComponentType, ReactNode } from 'react';
import { Arrow, BJT, C, Dot, Fig, Gnd, ICBox, K, R, Rail, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

/** Inverter with input at (x-36,y), output at (x+36,y). */
function Inv({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <path d={`M${x - 36} ${y} H${x - 18}`} stroke={K.ink} strokeWidth={2.2} />
      <path d={`M${x - 18} ${y - 17} L${x + 14} ${y} L${x - 18} ${y + 17} Z`} fill={K.paper} stroke={K.ink} strokeWidth={2.2} strokeLinejoin="round" />
      <circle cx={x + 18} cy={y} r={4.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
      <path d={`M${x + 22} ${y} H${x + 36}`} stroke={K.ink} strokeWidth={2.2} />
      {label ? (
        <Txt x={x} y={y + 32} size={11.5} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/** 2-input NAND gate: inputs at (x-44,y±9), output at (x+38,y). */
function Nand({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <path d={`M${x - 44} ${y - 9} H${x - 30}`} stroke={K.ink} strokeWidth={2.2} />
      <path d={`M${x - 44} ${y + 9} H${x - 30}`} stroke={K.ink} strokeWidth={2.2} />
      <path
        d={`M${x - 30} ${y - 19} H${x - 2} A19 19 0 0 1 ${x - 2} ${y + 19} H${x - 30} Z`}
        fill={K.paper}
        stroke={K.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <circle cx={x + 21} cy={y} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
      <path d={`M${x + 25} ${y} H${x + 38}`} stroke={K.ink} strokeWidth={2.2} />
      {label ? (
        <Txt x={x - 4} y={y - 27} size={12} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/** Small vertical resistor (body 26 high), leads from y-22 to y+22. */
function ResV({ x, y, label, side = 'left' }: { x: number; y: number; label?: string; side?: 'left' | 'right' }) {
  return (
    <g>
      <path d={`M${x} ${y - 22} V${y - 12} M${x} ${y + 12} V${y + 22}`} stroke={K.ink} strokeWidth={2.1} />
      <rect x={x - 6} y={y - 12} width={12} height={24} rx={1.5} fill={K.paper} stroke={K.ink} strokeWidth={2.1} />
      {label ? (
        <Txt x={x + (side === 'left' ? -11 : 11)} y={y + 4} size={11} anchor={side === 'left' ? 'end' : 'start'} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/** Small vertical capacitor (leads y±24, plates at y±4). */
function CapV({ x, y, label, side = 'left' }: { x: number; y: number; label?: string; side?: 'left' | 'right' }) {
  return (
    <g>
      <path d={`M${x} ${y - 24} V${y - 4} M${x} ${y + 4} V${y + 24}`} stroke={K.ink} strokeWidth={2.1} />
      <path d={`M${x - 11} ${y - 4} H${x + 11} M${x - 11} ${y + 4} H${x + 11}`} stroke={K.ink} strokeWidth={2.6} />
      {label ? (
        <Txt x={x + (side === 'left' ? -14 : 14)} y={y + 4} size={11} anchor={side === 'left' ? 'end' : 'start'} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 1. 门电路微分型单稳态 + 74121 集成单稳态                            */
/* ------------------------------------------------------------------ */
export function D9Monostable({ className }: P) {
  return (
    <Frame label="微分型单稳态触发器与74121集成单稳态触发器">
      <g className={className}>
        {/* panel divider */}
        <Wire points={[[326, 16], [326, 344]]} color={K.faint} width={1.4} dashed />

        {/* (a) gate monostable */}
        <Txt x={162} y={26} size={13} bold>（a）CMOS 门微分型单稳态</Txt>
        {/* input differentiator */}
        <circle cx={16} cy={111} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[16, 111], [22, 111]]} />
        <C x={50} y={111} label="C_d" labelPos="top" />
        <Wire points={[[78, 111], [86, 111]]} />
        <Dot x={82} y={111} />
        <Txt x={40} y={150} size={11} color={K.muted}>v_I</Txt>
        {/* Rd */}
        <Wire points={[[82, 111], [82, 118]]} />
        <R x={82} y={146} rot={90} label="R_d" labelPos="left" />
        <Wire points={[[82, 174], [82, 186]]} />
        <Gnd x={82} y={186} />
        <Txt x={96} y={128} anchor="start" size={11} bold italic>v_d</Txt>
        {/* G1 NAND */}
        <Nand x={130} y={120} label="G1" />
        <Wire points={[[82, 111], [86, 111]]} />
        <Wire points={[[82, 111], [82, 129], [86, 129]]} />
        {/* G2 inverter */}
        <Inv x={270} y={120} label="G2" />
        {/* C between vO1 and vI2 */}
        <C x={201} y={120} label="C" labelPos="top" />
        <Wire points={[[168, 120], [173, 120]]} />
        <Wire points={[[229, 120], [234, 120]]} />
        <Dot x={172} y={120} />
        <Txt x={171} y={103} size={11} bold italic>v_O1</Txt>
        <Dot x={230} y={120} />
        <Txt x={228} y={143} size={11} bold italic>v_I2</Txt>
        {/* R to VDD */}
        <Wire points={[[230, 120], [230, 113]]} />
        <R x={230} y={85} rot={90} label="R" labelPos="right" />
        <Wire points={[[230, 57], [230, 52]]} />
        <Rail x={230} y={52} label="VDD" />
        {/* feedback vO to G1 */}
        <Wire points={[[306, 120], [326, 120]]} />
        <Dot x={306} y={120} />
        <Wire points={[[306, 120], [306, 252], [58, 252], [58, 129], [86, 129]]} />
        <circle cx={317} cy={120} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={316} y={143} size={12} bold italic>v_O</Txt>
        <Txt x={160} y={280} size={10.5} color={K.teal} bold>
          tw = RC ln2 ≈ 0.7RC　　tre ≈ 3τd
        </Txt>
        <Txt x={160} y={301} size={10.5} color={K.muted}>
          fmax &lt; 1/(tw + tre) = 1/Tmin；正脉冲触发，暂稳态 vO = 1
        </Txt>
        <Txt x={160} y={322} size={10.5} color={K.muted}>
          VTH ≈ VDD/2；稳态 vO = 0，C 经 R 充电至 VTH 后自动返回
        </Txt>

        {/* (b) 74121 */}
        <Txt x={480} y={26} size={13} bold>（b）集成单稳态 74121</Txt>
        <ICBox
          x={495}
          y={165}
          w={140}
          h={200}
          title="74121"
          pins={[
            { y: 112, label: 'B (5)', side: 'left' },
            { y: 136, label: 'A1 (4)', side: 'left' },
            { y: 160, label: 'A2 (3)', side: 'left' },
            { y: 200, label: 'Cext (10)', side: 'left' },
            { y: 230, label: 'Cext (11)', side: 'left' },
            { y: 252, label: 'Rint (9)', side: 'left' },
            { y: 132, label: 'Q (6)', side: 'right' },
            { y: 188, label: 'Q̄ (1)', side: 'right' },
          ]}
        />
        {/* Cext between pins 10 and 11 */}
        <Wire points={[[395, 200], [372, 200], [372, 193]]} />
        <CapV x={372} y={215} label="Cext" side="left" />
        <Wire points={[[372, 239], [372, 230], [395, 230]]} />
        {/* Rext from pin 9 to VCC */}
        <Wire points={[[395, 252], [344, 252], [344, 187]]} />
        <ResV x={344} y={165} label="Rext" side="left" />
        <Wire points={[[344, 143], [344, 70]]} />
        <Txt x={344} y={62} size={12} bold>VCC</Txt>
        {/* trigger stubs */}
        <Wire points={[[395, 112], [360, 112]]} />
        <Txt x={355} y={116} anchor="end" size={11} bold>B</Txt>
        <Txt x={388} y={106} anchor="end" size={9.5} color={K.acc}>↑</Txt>
        <Wire points={[[395, 136], [360, 136]]} />
        <Txt x={355} y={140} anchor="end" size={11} bold>A1</Txt>
        <Wire points={[[395, 160], [360, 160]]} />
        <Txt x={355} y={164} anchor="end" size={11} bold>A2</Txt>
        {/* Q outputs */}
        <Wire points={[[595, 132], [616, 132]]} />
        <circle cx={620} cy={132} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={612} y={124} size={11} bold>Q</Txt>
        <Wire points={[[595, 188], [616, 188]]} />
        <circle cx={620} cy={188} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={612} y={180} size={11} bold>Q̄</Txt>
        <Txt x={480} y={288} size={10.5} color={K.teal} bold>
          不可重复触发：tw ≈ 0.7 Rext Cext
        </Txt>
        <Txt x={480} y={306} size={10} color={K.muted}>
          暂稳态 Q=1、Q̄=0；G4 关闭，期间不再响应触发
        </Txt>
        <Txt x={480} y={323} size={10} color={K.muted}>
          触发：A1=A2=H 且 B↓；或 B=H 且 A1/A2 有↓；
        </Txt>
        <Txt x={480} y={340} size={10} color={K.muted}>
          或 A1/A2 有 L 且 B↑；B=L 时保持稳态 Q=0
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 2. 门电路施密特触发器 + 晶体管级集成施密特触发器                     */
/* ------------------------------------------------------------------ */
export function D9Schmitt({ className }: P) {
  const ox = 40;
  const oy = 300;
  return (
    <Frame label="门电路施密特触发器与集成施密特触发器">
      <g className={className}>
        <Wire points={[[322, 16], [322, 344]]} color={K.faint} width={1.4} dashed />
        {/* (a) gate Schmitt */}
        <Txt x={162} y={26} size={13} bold>（a）CMOS 门施密特触发器</Txt>
        <circle cx={18} cy={135} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[18, 135], [24, 135]]} />
        <R x={68} y={135} label="R1" labelPos="top" />
        <Wire points={[[112, 135], [134, 135]]} />
        <Dot x={140} y={135} />
        <Txt x={132} y={160} size={11} bold italic>v_I1</Txt>
        <Txt x={48} y={162} size={11} bold italic>v_I</Txt>
        <Inv x={174} y={135} label="G1" />
        <Inv x={256} y={135} label="G2" />
        <Wire points={[[210, 135], [220, 135]]} />
        <Dot x={210} y={135} />
        <Txt x={204} y={162} size={11} bold italic>v_O1</Txt>
        {/* feedback R2 */}
        <Wire points={[[292, 135], [292, 88], [268, 88]]} />
        <R x={224} y={88} label="R2" labelPos="top" />
        <Wire points={[[180, 88], [140, 88], [140, 135]]} />
        <Wire points={[[292, 135], [310, 135]]} />
        <circle cx={313} cy={135} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={300} y={160} size={11} bold italic>v_O</Txt>
        {/* transfer curve */}
        <Wire points={[[ox + 18, oy], [ox + 142, oy]]} width={1.8} />
        <Wire points={[[ox + 18, oy], [ox + 18, oy - 74]]} width={1.8} />
        <Txt x={ox + 4} y={oy - 78} anchor="start" size={10} color={K.muted}>vO</Txt>
        <Txt x={ox + 142} y={oy + 16} anchor="end" size={10} color={K.muted}>vI</Txt>
        <Wire points={[[ox + 34, oy - 60], [ox + 46, oy - 60], [ox + 86, oy - 12], [ox + 112, oy - 12]]} color={K.acc} width={2.4} />
        <Wire points={[[ox + 34, oy - 12], [ox + 60, oy - 12], [ox + 100, oy - 60], [ox + 112, oy - 60]]} color={K.teal} width={2.4} dashed />
        <Txt x={ox + 46} y={oy + 14} size={10} color={K.acc} bold>VT−</Txt>
        <Txt x={ox + 100} y={oy + 14} size={10} color={K.teal} bold>VT+</Txt>
        <Txt x={ox + 78} y={oy - 48} size={9.5} color={K.muted}>回差</Txt>
        <Txt x={ox + 170} y={oy - 50} size={11} color={K.teal} bold>VT+ = (1 + R1/R2)VTH</Txt>
        <Txt x={ox + 170} y={oy - 28} size={11} color={K.teal} bold>VT− = (1 − R1/R2)VTH</Txt>
        <Txt x={ox + 170} y={oy - 6} size={10.5} color={K.ink} bold>ΔVT = 2(R1/R2)VTH ≈ (R1/R2)VDD</Txt>
        <Txt x={ox + 170} y={oy + 16} size={9.5} color={K.muted}>VTH ≈ VDD/2，要求 R1 &lt; R2</Txt>
        <Txt x={162} y={344} size={10} color={K.muted}>
          应用：波形变换、波形整形、消除干扰、幅度鉴别
        </Txt>

        {/* (b) integrated transistor-level Schmitt */}
        <Txt x={480} y={26} size={12.5} bold>（b）集成施密特触发器（CMOS 晶体管级）</Txt>
        <Txt x={356} y={65} anchor="start" size={11} bold italic>v_I</Txt>
        <Wire points={[[380, 72], [400, 72]]} />
        <Arrow from={[378, 72]} to={[398, 72]} color={K.ink} width={1.8} />
        {/* block 1 */}
        <rect x={400} y={48} width={122} height={62} rx={6} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={461} y={70} size={11.5} bold>施密特电路</Txt>
        <Txt x={461} y={88} size={9.5} color={K.muted}>TP1~TP3 / TN1~TN3</Txt>
        <Txt x={461} y={102} size={9} color={K.muted}>正反馈形成回差</Txt>
        <Wire points={[[461, 110], [461, 128]]} />
        <Arrow from={[461, 110]} to={[461, 128]} color={K.ink} width={1.8} />
        {/* block 2 */}
        <rect x={400} y={128} width={122} height={56} rx={6} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={461} y={150} size={11.5} bold>整形电路</Txt>
        <Txt x={461} y={169} size={9.5} color={K.muted}>TP4, TN4, TP5, TN5</Txt>
        <Wire points={[[461, 184], [461, 202]]} />
        <Arrow from={[461, 184]} to={[461, 202]} color={K.ink} width={1.8} />
        {/* block 3 */}
        <rect x={400} y={202} width={122} height={56} rx={6} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={461} y={224} size={11.5} bold>输出电路</Txt>
        <Txt x={461} y={243} size={9.5} color={K.muted}>TP6, TN6</Txt>
        <Wire points={[[522, 230], [560, 230]]} />
        <circle cx={564} cy={230} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={572} y={234} anchor="start" size={11} bold italic>v_O</Txt>
        <Txt x={356} y={112} anchor="start" size={9.5} color={K.muted}>内部正反馈</Txt>
        <Txt x={356} y={126} anchor="start" size={9.5} color={K.muted}>无外接电阻</Txt>
        {/* hysteresis curve right side */}
        <Wire points={[[542, 60], [626, 60]]} width={1.6} />
        <Wire points={[[542, 60], [542, 170]]} width={1.6} />
        <Txt x={540} y={54} anchor="end" size={9} color={K.muted}>vO</Txt>
        <Txt x={626} y={174} anchor="end" size={9} color={K.muted}>vI</Txt>
        <Wire points={[[552, 150], [566, 150], [590, 78], [614, 78]]} color={K.acc} width={2.2} />
        <Wire points={[[552, 78], [576, 78], [604, 150], [616, 150]]} color={K.teal} width={2.2} dashed />
        <Txt x={580} y={168} size={9} color={K.teal} bold>VT+</Txt>
        <Txt x={606} y={168} size={9} color={K.acc} bold>VT−</Txt>
        <Txt x={480} y={286} size={10.5} color={K.teal} bold>
          施密特电路 → 整形电路 → 输出电路
        </Txt>
        <Txt x={480} y={304} size={10} color={K.muted}>
          上、下阈值不同，传输特性呈滞回回线
        </Txt>
        <Txt x={480} y={322} size={10} color={K.muted}>
          抗干扰能力由回差电压 ΔVT 决定
        </Txt>
        <Txt x={480} y={340} size={10} color={K.muted}>
          输入缓慢变化时输出仍为陡峭的矩形波
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 3. 门电路多谐振荡器 + 石英晶体振荡器                                */
/* ------------------------------------------------------------------ */
export function D9Astable({ className }: P) {
  return (
    <Frame label="门电路多谐振荡器与石英晶体振荡器">
      <g className={className}>
        <Wire points={[[322, 16], [322, 344]]} color={K.faint} width={1.4} dashed />
        {/* (a) gate astable */}
        <Txt x={160} y={26} size={13} bold>（a）CMOS 门多谐振荡器</Txt>
        <circle cx={18} cy={120} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[18, 120], [74, 120]]} />
        <Dot x={40} y={120} />
        <Txt x={30} y={144} size={11} bold italic>v_I</Txt>
        {/* R from vI to vO1 */}
        <Wire points={[[40, 120], [40, 75], [54, 75]]} />
        <R x={98} y={75} label="R" labelPos="top" />
        <Wire points={[[142, 75], [170, 75], [170, 120]]} />
        <Inv x={110} y={120} label="G1" />
        <Inv x={232} y={120} label="G2" />
        <Wire points={[[146, 120], [196, 120]]} />
        <Dot x={170} y={120} />
        <Txt x={166} y={98} size={11} bold italic>v_O1</Txt>
        {/* C from vO to vI */}
        <Wire points={[[268, 120], [292, 120]]} />
        <Dot x={268} y={120} />
        <circle cx={296} cy={120} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={288} y={98} size={11} bold italic>v_O</Txt>
        <Wire points={[[268, 120], [268, 210], [240, 210]]} />
        <C x={190} y={210} label="C" labelPos="bottom" />
        <Wire points={[[162, 210], [34, 210], [34, 120]]} />
        <Txt x={160} y={284} size={10.5} color={K.teal} bold>
          T1 = RC ln[VDD/(VDD − VTH)]　T2 = RC ln(VDD/VTH)
        </Txt>
        <Txt x={160} y={305} size={10.5} color={K.teal} bold>
          T = RC ln[VDD²/((VDD − VTH)VTH)] = RC ln4 ≈ 1.4RC
        </Txt>
        <Txt x={160} y={326} size={10} color={K.muted}>
          VTH = VDD/2 时；R 接 vO1–vI，C 接 vO–vI
        </Txt>
        <Txt x={160} y={344} size={10} color={K.muted}>
          周期取决于 R、C 与 VTH，频率稳定性较差
        </Txt>

        {/* (b) crystal oscillator */}
        <Txt x={480} y={26} size={13} bold>（b）石英晶体振荡器</Txt>
        <Txt x={342} y={86} size={11} bold italic>G1</Txt>
        <Txt x={570} y={86} size={11} bold italic>G2</Txt>
        <Inv x={378} y={110} label="" />
        <Inv x={590} y={110} label="" />
        {/* R1 feedback around G1 */}
        <Wire points={[[342, 110], [342, 66], [334, 66]]} />
        <R x={378} y={66} label="R1" labelPos="top" />
        <Wire points={[[422, 66], [414, 66], [414, 110]]} />
        {/* C1 coupling */}
        <Wire points={[[414, 110], [430, 110]]} />
        <C x={458} y={110} label="C1" labelPos="top" />
        <Wire points={[[486, 110], [502, 110]]} />
        {/* crystal */}
        <path d="M502 98 V122 M508 94 V126" stroke={K.ink} strokeWidth={2.4} />
        <rect x={512} y={96} width={18} height={28} rx={2} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <path d="M536 98 V122 M542 94 V126" stroke={K.ink} strokeWidth={2.4} />
        <Wire points={[[542, 110], [554, 110]]} />
        <Txt x={526} y={84} size={10.5} bold>晶体</Txt>
        <Txt x={526} y={142} size={9.5} color={K.muted}>f = f0</Txt>
        {/* R2 across G2 */}
        <Wire points={[[554, 110], [554, 66], [562, 66]]} />
        <R x={590} y={66} label="R2" labelPos="top" />
        <Wire points={[[634, 66], [626, 66], [626, 110]]} />
        <Wire points={[[626, 110], [634, 110]]} />
        <circle cx={638} cy={110} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={632} y={92} anchor="end" size={11} bold italic>v_O</Txt>
        {/* C2 */}
        <Wire points={[[554, 110], [554, 130]]} />
        <CapV x={554} y={154} label="C2" side="right" />
        <Wire points={[[554, 178], [554, 190]]} />
        <Gnd x={554} y={190} />
        {/* impedance curve */}
        <Wire points={[[390, 236], [486, 236]]} width={1.6} />
        <Wire points={[[390, 236], [390, 178]]} width={1.6} />
        <Txt x={388} y={172} anchor="end" size={9} color={K.muted}>X</Txt>
        <Txt x={486} y={250} anchor="end" size={9} color={K.muted}>f</Txt>
        <path d="M396 188 C410 214, 424 236, 440 236 C456 236, 470 214, 482 188" stroke={K.acc} strokeWidth={2.2} fill="none" />
        <Wire points={[[440, 236], [440, 252]]} color={K.muted} width={1.2} />
        <Txt x={440} y={264} size={9.5} color={K.teal} bold>f0</Txt>
        <Txt x={412} y={212} size={8.5} color={K.muted}>容性</Txt>
        <Txt x={466} y={212} size={8.5} color={K.muted}>感性</Txt>
        <Txt x={552} y={286} size={10.5} color={K.teal} bold>f = f0 时 X = 0（串联谐振）</Txt>
        <Txt x={552} y={304} size={10} color={K.muted}>R1、R2 使门工作在线性区</Txt>
        <Txt x={552} y={322} size={10} color={K.muted}>C1 耦合，C2 抑制高次谐波</Txt>
        <Txt x={552} y={340} size={10} color={K.muted}>振荡器 + JK 触发器可产生双相脉冲 φ1、φ2</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 4. 555 定时器内部结构                                               */
/* ------------------------------------------------------------------ */
export function D9Timer555({ className }: P) {
  return (
    <Frame label="555定时器内部结构框图">
      <g className={className}>
        <rect x={64} y={24} width={510} height={272} rx={10} fill="none" stroke={K.faint} strokeWidth={1.6} strokeDasharray="6 5" />
        <Txt x={76} y={42} anchor="start" size={11} color={K.muted}>555 定时器内部结构</Txt>

        {/* VCC rail and pins 8, 4 */}
        <Txt x={168} y={40} anchor="middle" size={11} bold>VCC (8)</Txt>
        <Wire points={[[168, 44], [168, 54], [300, 54]]} />
        <Wire points={[[168, 54], [168, 54]]} />
        <Txt x={408} y={40} size={11} bold>RD (4)</Txt>
        <Wire points={[[408, 44], [408, 72]]} />
        <Txt x={420} y={80} anchor="start" size={9.5} color={K.muted}>复位</Txt>

        {/* divider 5k x3 at x=210 */}
        <Wire points={[[210, 54], [210, 72]]} />
        <R x={210} y={94} rot={90} label="5kΩ" labelPos="left" />
        <Wire points={[[210, 116], [210, 136]]} />
        <Dot x={210} y={126} />
        <R x={210} y={158} rot={90} label="5kΩ" labelPos="left" />
        <Wire points={[[210, 180], [210, 198]]} />
        <Dot x={210} y={190} />
        <R x={210} y={222} rot={90} label="5kΩ" labelPos="left" />
        <Wire points={[[210, 244], [210, 286], [168, 286]]} />
        <Gnd x={168} y={286} />
        <Txt x={138} y={298} anchor="end" size={10} bold>GND (1)</Txt>
        <Txt x={218} y={121} anchor="start" size={9.5} color={K.teal} bold>2/3 VCC</Txt>
        <Txt x={218} y={185} anchor="start" size={9.5} color={K.teal} bold>1/3 VCC</Txt>

        {/* pin 5 vIC */}
        <Txt x={52} y={86} anchor="start" size={11} bold>vIC (5)</Txt>
        <Wire points={[[84, 82], [178, 82]]} />
        <Wire points={[[178, 82], [178, 126], [210, 126]]} />
        <Txt x={112} y={76} anchor="start" size={9} color={K.muted}>控制电压</Txt>

        {/* comparator C1 */}
        <path d="M286 74 L286 122 L326 98 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} strokeLinejoin="round" />
        <Txt x={300} y={92} size={9.5} bold>+</Txt>
        <Txt x={300} y={114} size={11} bold>−</Txt>
        <Txt x={332} y={84} anchor="start" size={11} bold>C1</Txt>
        <Wire points={[[210, 126], [252, 126], [252, 114], [286, 114]]} />
        <Txt x={92} y={152} anchor="start" size={11} bold>vI1 (6)</Txt>
        <Wire points={[[140, 148], [248, 148], [248, 82], [286, 82]]} />
        <Wire points={[[326, 98], [346, 98], [346, 120], [372, 120]]} />

        {/* comparator C2 */}
        <path d="M286 234 L286 282 L326 258 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} strokeLinejoin="round" />
        <Txt x={300} y={254} size={9.5} bold>+</Txt>
        <Txt x={300} y={276} size={11} bold>−</Txt>
        <Txt x={332} y={248} anchor="start" size={11} bold>C2</Txt>
        <Wire points={[[210, 190], [246, 190], [246, 250], [286, 250]]} />
        <Txt x={92} y={262} anchor="start" size={11} bold>vI2 (2)</Txt>
        <Wire points={[[140, 258], [250, 258], [250, 274], [286, 274]]} />
        <Wire points={[[326, 258], [346, 258], [346, 180], [372, 180]]} />

        {/* SR latch */}
        <rect x={372} y={104} width={70} height={104} rx={6} fill="#eef4f2" stroke={K.ink} strokeWidth={2.2} />
        <Txt x={407} y={140} size={11} bold>SR</Txt>
        <Txt x={407} y={158} size={11} bold>锁存器</Txt>
        <Txt x={364} y={114} anchor="end" size={9.5} color={K.muted}>R̄</Txt>
        <Txt x={364} y={184} anchor="end" size={9.5} color={K.muted}>S̄</Txt>
        <circle cx={372} cy={120} r={3} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <circle cx={372} cy={180} r={3} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />

        {/* output buffer */}
        <Wire points={[[442, 132], [476, 132]]} />
        <Txt x={452} y={124} anchor="start" size={9} color={K.muted}>Q</Txt>
        <path d="M476 112 L476 152 L508 132 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} strokeLinejoin="round" />
        <circle cx={513} cy={132} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={486} y={170} size={9.5} color={K.muted}>输出缓冲反相器</Txt>
        <Wire points={[[517, 132], [566, 132]]} />
        <circle cx={570} cy={132} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={580} y={136} anchor="start" size={11} bold>vO (3)</Txt>

        {/* discharge transistor T */}
        <Wire points={[[442, 176], [454, 176], [454, 224]]} />
        <Txt x={450} y={196} anchor="start" size={9} color={K.muted}>Q̄</Txt>
        <BJT x={482} y={224} type="npn" label="T" />
        <Wire points={[[506, 184], [506, 176], [566, 176]]} />
        <circle cx={570} cy={176} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={580} y={180} anchor="start" size={11} bold>v'O (7)</Txt>
        <Wire points={[[506, 264], [506, 282], [482, 282]]} />
        <Wire points={[[482, 282], [482, 286], [168, 286]]} />

        {/* function notes */}
        <Txt x={320} y={316} size={10.2} color={K.teal} bold>
          RD=0 → vO=0，T 导通；vI1&lt;2/3VCC 且 vI2&lt;1/3VCC → vO=1，T 截止
        </Txt>
        <Txt x={320} y={334} size={10.2} color={K.muted}>
          vI1&gt;2/3VCC 且 vI2&gt;1/3VCC → vO=0，T 导通；vI1&lt;2/3VCC 且 vI2&gt;1/3VCC → 保持
        </Txt>
        <Txt x={320} y={351} size={9.5} color={K.muted}>
          分压器 5kΩ×3 提供 2/3VCC 与 1/3VCC；T 为集电极开路放电管，集电极引出为 7 脚
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* 5. 555 的三种应用：施密特、单稳态、多谐振荡器                        */
/* ------------------------------------------------------------------ */
function Chip555({ x, y }: { x: number; y: number }) {
  // body 74 x 120, top at y, left at x
  return (
    <g>
      <rect x={x} y={y} width={74} height={120} rx={5} fill="#eef4f2" stroke={K.ink} strokeWidth={2.2} />
      <Txt x={x + 37} y={y + 68} size={14} bold>555</Txt>
      <Txt x={x + 16} y={y - 5} size={9} color={K.muted}>8</Txt>
      <Txt x={x + 56} y={y - 5} size={9} color={K.muted}>4</Txt>
      <Txt x={x - 4} y={y + 38} anchor="end" size={9} color={K.muted}>7</Txt>
      <Txt x={x - 4} y={y + 50} anchor="end" size={9} color={K.muted}>6</Txt>
      <Txt x={x - 4} y={y + 76} anchor="end" size={9} color={K.muted}>2</Txt>
      <Txt x={x + 78} y={y + 48} size={9} color={K.muted}>3</Txt>
      <Txt x={x + 72} y={y + 128} size={9} color={K.muted}>1</Txt>
      <Txt x={x + 34} y={y + 128} size={9} color={K.muted}>5</Txt>
    </g>
  );
}

export function D9TimerApps({ className }: P) {
  return (
    <Frame label="555定时器组成的施密特触发器、单稳态触发器和多谐振荡器">
      <g className={className}>
        <Wire points={[[214, 16], [214, 344]]} color={K.faint} width={1.2} dashed />
        <Wire points={[[426, 16], [426, 344]]} color={K.faint} width={1.2} dashed />

        {/* (a) Schmitt */}
        <Txt x={107} y={24} size={12} bold>（a）施密特触发器</Txt>
        <Chip555 x={88} y={72} />
        <Wire points={[[88, 72], [88, 44], [162, 44]]} />
        <Wire points={[[144, 72], [144, 44]]} />
        <Txt x={170} y={47} size={10} bold>VCC</Txt>
        {/* vI to pins 6 & 2 */}
        <circle cx={20} cy={122} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[20, 122], [50, 122]]} />
        <Dot x={50} y={122} />
        <Wire points={[[50, 122], [50, 148], [88, 148]]} />
        <Wire points={[[50, 122], [88, 122]]} />
        <Dot x={50} y={122} />
        <Txt x={26} y={138} size={10} bold italic>v_I</Txt>
        {/* pin 5 cap to ground, pin1 gnd, pin3 out */}
        <Wire points={[[122, 192], [122, 210]]} />
        <CapV x={122} y={234} label="0.01μF" side="right" />
        <Wire points={[[122, 258], [122, 266]]} />
        <Gnd x={122} y={266} />
        <Wire points={[[160, 192], [160, 212]]} />
        <Gnd x={160} y={212} />
        <Wire points={[[162, 120], [194, 120]]} />
        <circle cx={197} cy={120} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={180} y={110} size={10} bold italic>v_O</Txt>
        <Txt x={107} y={298} size={10.5} color={K.teal} bold>VT+ = 2/3 VCC　VT− = 1/3 VCC</Txt>
        <Txt x={107} y={315} size={10.5} color={K.teal} bold>ΔVT = 1/3 VCC</Txt>
        <Txt x={107} y={333} size={9.5} color={K.muted}>6、2 脚接 vI；7 脚开路；5 脚可调阈值</Txt>
        <Txt x={107} y={349} size={9.5} color={K.muted}>反相输出；加 RC 可构成多谐振荡器</Txt>

        {/* (b) monostable */}
        <Txt x={320} y={24} size={12} bold>（b）单稳态触发器</Txt>
        <Chip555 x={300} y={72} />
        <Wire points={[[300, 72], [300, 44], [374, 44]]} />
        <Wire points={[[356, 72], [356, 44]]} />
        <Txt x={380} y={47} size={10} bold>VCC</Txt>
        {/* R from VCC to pins 7/6 */}
        <Wire points={[[266, 44], [266, 54]]} />
        <ResV x={266} y={82} label="R" side="left" />
        <Wire points={[[266, 104], [266, 122], [300, 122]]} />
        <Dot x={286} y={122} />
        <Wire points={[[286, 106], [286, 122]]} />
        <Wire points={[[286, 106], [300, 106]]} />
        {/* C from pin6 node to ground */}
        <Wire points={[[286, 122], [286, 166]]} />
        <CapV x={286} y={190} label="C" side="left" />
        <Wire points={[[286, 214], [286, 226]]} />
        <Gnd x={286} y={226} />
        {/* trigger */}
        <circle cx={230} cy={148} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[230, 148], [300, 148]]} />
        <Txt x={236} y={138} size={10} bold italic>v_I</Txt>
        {/* pin 5, pin1, pin3 */}
        <Wire points={[[334, 192], [334, 210]]} />
        <CapV x={334} y={234} label="0.01μF" side="right" />
        <Wire points={[[334, 258], [334, 266]]} />
        <Gnd x={334} y={266} />
        <Wire points={[[372, 192], [372, 212]]} />
        <Gnd x={372} y={212} />
        <Wire points={[[374, 120], [406, 120]]} />
        <circle cx={409} cy={120} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={396} y={110} size={10} bold italic>v_O</Txt>
        <Txt x={320} y={298} size={10.5} color={K.teal} bold>tw = RC ln3 ≈ 1.1RC</Txt>
        <Txt x={320} y={315} size={9.5} color={K.muted}>R 接 VCC→7、6 脚，C 接 6 脚→地</Txt>
        <Txt x={320} y={333} size={9.5} color={K.muted}>2 脚触发（&lt;1/3VCC）；4 脚接 VCC</Txt>
        <Txt x={320} y={349} size={9.5} color={K.muted}>5 脚电压可调脉宽；5 脚调制可得 PWM</Txt>

        {/* (c) astable */}
        <Txt x={533} y={24} size={12} bold>（c）多谐振荡器</Txt>
        <Chip555 x={512} y={72} />
        <Wire points={[[512, 72], [512, 44], [586, 44]]} />
        <Wire points={[[568, 72], [568, 44]]} />
        <Txt x={592} y={47} size={10} bold>VCC</Txt>
        {/* R1 VCC -> pin7 node */}
        <Wire points={[[478, 44], [478, 54]]} />
        <ResV x={478} y={80} label="R1" side="left" />
        <Wire points={[[478, 102], [478, 106], [512, 106]]} />
        <Dot x={478} y={106} />
        {/* R2 from pin7 node down to pins 6/2 */}
        <Wire points={[[478, 106], [452, 106], [452, 118]]} />
        <ResV x={452} y={140} label="R2" side="left" />
        <Wire points={[[452, 162], [452, 170], [476, 170], [476, 118], [512, 118]]} />
        <Dot x={476} y={144} />
        <Wire points={[[476, 144], [512, 144]]} />
        <Dot x={476} y={170} />
        {/* C from pins 6/2 to ground */}
        <Wire points={[[476, 170], [476, 172]]} />
        <CapV x={476} y={196} label="C" side="left" />
        <Wire points={[[476, 220], [476, 230]]} />
        <Gnd x={476} y={230} />
        {/* pin 5, pin1, pin3 */}
        <Wire points={[[546, 192], [546, 206]]} />
        <CapV x={546} y={230} label="0.01μF" side="right" />
        <Wire points={[[546, 254], [546, 262]]} />
        <Gnd x={546} y={262} />
        <Wire points={[[584, 192], [584, 210]]} />
        <Gnd x={584} y={210} />
        <Wire points={[[586, 120], [614, 120]]} />
        <circle cx={617} cy={120} r={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={606} y={110} size={10} bold italic>v_O</Txt>
        <Txt x={533} y={286} size={10.2} color={K.teal} bold>tPH = 0.7(R1+R2)C　tPL = 0.7R2C</Txt>
        <Txt x={533} y={302} size={10.2} color={K.teal} bold>T ≈ 0.7(R1+2R2)C</Txt>
        <Txt x={533} y={318} size={10.2} color={K.teal} bold>f ≈ 1.43/((R1+2R2)C)</Txt>
        <Txt x={533} y={334} size={9.3} color={K.muted}>占空比 q=(R1+R2)/(R1+2R2)；可调：tPH≈0.7RAC，tPL≈0.7RBC，</Txt>
        <Txt x={533} y={349} size={9.3} color={K.muted}>f≈1.43/((RA+RB)C)，q(%)=RA/(RA+RB)×100%</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd9-monostable': D9Monostable,
  'd9-schmitt': D9Schmitt,
  'd9-astable': D9Astable,
  'd9-555-block': D9Timer555,
  'd9-555-apps': D9TimerApps,
};
