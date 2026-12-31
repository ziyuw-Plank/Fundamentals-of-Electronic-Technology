import type { ComponentType } from 'react';
import { Arrow, Block, C, D, Dot, Fig, Gnd, K, OpAmp, R, Txt, Wire } from '../kit';

type P = { className?: string };

/* ------------------------------------------------------------------ */
/* 10.2 First-order active low-pass / high-pass filters                */
/* ------------------------------------------------------------------ */
export function A10First({ className }: P) {
  return (
    <Fig viewBox="0 0 640 360" label="一阶有源低通与高通滤波电路">
      <g className={className}>
        <Wire points={[[320, 48], [320, 306]]} color={K.faint} width={1.5} dashed />
        {/* LPF */}
        <Txt x={160} y={26} size={14} color={K.teal} bold>一阶有源低通</Txt>
        <OpAmp x={230} y={160} flip size={0.8} />
        <circle cx={36} cy={146} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[36, 146], [56, 146]]} />
        <R x={100} y={146} label="R" labelPos="top" />
        <Wire points={[[144, 146], [201, 146]]} />
        <Txt x={24} y={136} size={13.5} bold italic>v_I</Txt>
        <Dot x={165} y={146} />
        <Txt x={176} y={136} size={12} color={K.muted} mono>v_P</Txt>
        <Wire points={[[165, 146], [165, 177]]} />
        <C x={165} y={205} rot={90} label="C" labelPos="right" />
        <Wire points={[[165, 233], [165, 235]]} />
        <Gnd x={165} y={235} />
        <Wire points={[[262, 160], [310, 160]]} />
        <Dot x={290} y={160} />
        <R x={290} y={210} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[290, 160], [290, 166]]} />
        <Gnd x={290} y={254} />
        <Txt x={306} y={150} size={13.5} bold italic anchor="end">v_O</Txt>
        <Wire points={[[290, 160], [290, 92], [279, 92]]} />
        <R x={235} y={92} label="R_f" labelPos="top" />
        <Wire points={[[191, 92], [150, 92], [150, 174]]} />
        <Wire points={[[150, 174], [201, 174]]} />
        <Dot x={150} y={174} />
        <Wire points={[[150, 174], [120, 174], [120, 181]]} />
        <R x={120} y={225} rot={90} label="R_1" labelPos="left" />
        <Wire points={[[120, 269], [120, 271]]} />
        <Gnd x={120} y={271} />
        <Txt x={160} y={336} size={12.5} color={K.teal} bold>A_0 = 1 + R_f/R_1，ω_c = 1/(RC)</Txt>
        {/* HPF */}
        <Txt x={480} y={26} size={14} color={K.teal} bold>一阶有源高通</Txt>
        <OpAmp x={550} y={160} flip size={0.8} />
        <circle cx={336} cy={146} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[336, 146], [357, 146]]} />
        <C x={385} y={146} label="C" labelPos="top" />
        <Wire points={[[413, 146], [445, 146]]} />
        <Txt x={324} y={136} size={13.5} bold italic>v_I</Txt>
        <Dot x={445} y={146} />
        <Txt x={434} y={136} size={12} color={K.muted} mono anchor="end">v_P</Txt>
        <Wire points={[[445, 146], [521, 146]]} />
        <Wire points={[[445, 146], [445, 177]]} />
        <R x={445} y={205} rot={90} label="R" labelPos="left" />
        <Wire points={[[445, 233], [445, 235]]} />
        <Gnd x={445} y={235} />
        <Wire points={[[582, 160], [630, 160]]} />
        <Dot x={605} y={160} />
        <Wire points={[[605, 160], [615, 160], [615, 166]]} />
        <R x={615} y={210} rot={90} label="R_L" labelPos="left" />
        <Gnd x={615} y={254} />
        <Txt x={634} y={150} size={13.5} bold italic anchor="end">v_O</Txt>
        <Wire points={[[605, 160], [605, 92], [599, 92]]} />
        <R x={555} y={92} label="R_f" labelPos="top" />
        <Wire points={[[511, 92], [490, 92], [490, 174]]} />
        <Wire points={[[490, 174], [521, 174]]} />
        <Dot x={490} y={174} />
        <Wire points={[[490, 174], [490, 181]]} />
        <R x={490} y={225} rot={90} label="R_1" labelPos="right" />
        <Gnd x={490} y={269} />
        <Txt x={480} y={336} size={12.5} color={K.teal} bold>A(s) = A_0·s / (s + ω_c)</Txt>
      </g>
    </Fig>
  );
}

/* ------------------------------------------------------------------ */
/* 10.3.1 / 10.3.2 Second-order VCVS low-pass and high-pass            */
/* ------------------------------------------------------------------ */
export function A10Second({ className }: P) {
  return (
    <Fig viewBox="0 0 640 510" label="二阶有源低通与高通滤波电路">
      <g className={className}>
        {/* second-order LPF */}
        <Txt x={36} y={18} size={14} color={K.teal} bold anchor="start">二阶有源低通（VCVS）</Txt>
        <OpAmp x={400} y={130} flip size={0.9} />
        <circle cx={38} cy={80} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[38, 80], [46, 80]]} />
        <R x={90} y={80} label="R" labelPos="top" />
        <Wire points={[[134, 80], [171, 80]]} />
        <Dot x={160} y={80} />
        <Txt x={160} y={98} size={12} color={K.muted} mono>A</Txt>
        <R x={215} y={80} label="R" labelPos="top" />
        <Wire points={[[259, 80], [280, 80]]} />
        <Dot x={280} y={80} />
        <Wire points={[[280, 80], [280, 113.8], [367.6, 113.8]]} />
        <Txt x={256} y={100} size={12} color={K.muted} mono>v_P</Txt>
        <Wire points={[[280, 80], [280, 127]]} />
        <C x={280} y={155} rot={90} label="C_2=C" labelPos="left" />
        <Wire points={[[280, 183], [280, 185]]} />
        <Gnd x={280} y={185} />
        <Wire points={[[160, 80], [160, 50], [222, 50]]} />
        <C x={250} y={50} label="C_1=C" labelPos="top" />
        <Wire points={[[278, 50], [480, 50], [480, 130]]} />
        <Txt x={24} y={70} size={13.5} bold italic>v_I</Txt>
        <Wire points={[[436, 130], [516, 130]]} />
        <Dot x={480} y={130} />
        <Txt x={522} y={120} size={13.5} bold italic>v_O</Txt>
        <Wire points={[[516, 130], [516, 225], [488, 225]]} />
        <R x={444} y={225} label="(A_VF−1)R_1" labelPos="top" />
        <Wire points={[[400, 225], [330, 225], [330, 146.2], [367.6, 146.2]]} />
        <R x={270} y={225} label="R_1" labelPos="top" />
        <Wire points={[[330, 225], [314, 225]]} />
        <Wire points={[[226, 225], [190, 225]]} />
        <Gnd x={190} y={225} />
        {/* second-order HPF */}
        <Txt x={604} y={258} size={14} color={K.teal} bold anchor="end">二阶有源高通（R、C 互换）</Txt>
        <OpAmp x={400} y={350} flip size={0.9} />
        <circle cx={38} cy={300} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[38, 300], [62, 300]]} />
        <C x={90} y={300} label="C_1=C" labelPos="top" />
        <Wire points={[[118, 300], [187, 300]]} />
        <Dot x={160} y={300} />
        <Txt x={160} y={318} size={12} color={K.muted} mono>A</Txt>
        <C x={215} y={300} label="C_2=C" labelPos="top" />
        <Wire points={[[243, 300], [280, 300]]} />
        <Dot x={280} y={300} />
        <Wire points={[[280, 300], [280, 333.8], [367.6, 333.8]]} />
        <Txt x={256} y={320} size={12} color={K.muted} mono>v_P</Txt>
        <Wire points={[[280, 300], [280, 336]]} />
        <R x={280} y={380} rot={90} label="R" labelPos="right" />
        <Wire points={[[280, 424], [280, 426]]} />
        <Gnd x={280} y={426} />
        <Wire points={[[160, 300], [160, 272], [206, 272]]} />
        <R x={250} y={272} label="R" labelPos="top" />
        <Wire points={[[294, 272], [480, 272], [480, 350]]} />
        <Txt x={24} y={290} size={13.5} bold italic>v_I</Txt>
        <Wire points={[[436, 350], [516, 350]]} />
        <Dot x={480} y={350} />
        <Txt x={522} y={340} size={13.5} bold italic>v_O</Txt>
        <Wire points={[[516, 350], [516, 478], [488, 478]]} />
        <R x={444} y={478} label="(A_VF−1)R_1" labelPos="top" />
        <Wire points={[[400, 478], [330, 478], [330, 366.2], [367.6, 366.2]]} />
        <R x={255} y={478} label="R_1" labelPos="top" />
        <Wire points={[[330, 478], [299, 478]]} />
        <Wire points={[[211, 478], [195, 478]]} />
        <Gnd x={195} y={478} />
      </g>
    </Fig>
  );
}

/* ------------------------------------------------------------------ */
/* 10.3.3 / 10.3.4 Second-order VCVS band-pass and twin-T band-stop   */
/* ------------------------------------------------------------------ */
export function A10Band({ className }: P) {
  return (
    <Fig viewBox="0 0 640 360" label="二阶有源带通与双T带阻滤波电路">
      <g className={className}>
        <Wire points={[[320, 40], [320, 325]]} color={K.faint} width={1.5} dashed />
        {/* BPF */}
        <Txt x={160} y={16} size={14} color={K.teal} bold>二阶有源带通（低通 + 高通）</Txt>
        <OpAmp x={272} y={150} flip size={0.72} />
        <circle cx={28} cy={95} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <R x={72} y={95} label="R" labelPos="top" />
        <Dot x={120} y={95} />
        <Wire points={[[116, 95], [127, 95]]} />
        <Wire points={[[120, 95], [120, 127]]} />
        <C x={120} y={155} rot={90} label="C" labelPos="right" />
        <Wire points={[[120, 183], [120, 185]]} />
        <Gnd x={120} y={185} />
        <Wire points={[[120, 95], [120, 55], [136, 55]]} />
        <R x={180} y={55} label="R_2=R" labelPos="top" />
        <Wire points={[[224, 55], [305, 55], [305, 150]]} />
        <Wire points={[[300.8, 150], [305, 150]]} />
        <Dot x={305} y={150} />
        <Txt x={310} y={136} size={13} bold italic anchor="end">v_O</Txt>
        <C x={155} y={95} label="C_1=C" labelPos="top" />
        <Wire points={[[183, 95], [205, 95]]} />
        <Dot x={205} y={95} />
        <Wire points={[[205, 95], [205, 137], [246.1, 137]]} />
        <Wire points={[[205, 95], [178, 95], [178, 111]]} />
        <Dot x={178} y={95} />
        <R x={178} y={155} rot={90} label="R_3" labelPos="right" />
        <Wire points={[[178, 199], [178, 201]]} />
        <Gnd x={178} y={201} />
        <Txt x={22} y={84} size={13.5} bold italic>v_I</Txt>
        <Wire points={[[305, 150], [305, 225], [294, 225]]} />
        <R x={250} y={225} label="(A_VF−1)R_1" labelPos="top" />
        <Wire points={[[206, 225], [180, 225], [180, 163], [246.1, 163]]} />
        <R x={135} y={225} label="R_1" labelPos="top" />
        <Wire points={[[180, 225], [179, 225]]} />
        <Wire points={[[91, 225], [70, 225]]} />
        <Gnd x={70} y={225} />
        {/* twin-T BSF */}
        <Txt x={480} y={62} size={13} color={K.teal} bold>双 T 带阻</Txt>
        <circle cx={333} cy={125} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={326} y={116} size={13.5} bold italic anchor="end">v_I</Txt>
        <Wire points={[[333, 125], [333, 100], [349, 100]]} />
        <C x={377} y={100} label="C" labelPos="top" />
        <Wire points={[[405, 100], [432, 100]]} />
        <Dot x={420} y={100} />
        <C x={460} y={100} label="C" labelPos="top" />
        <Wire points={[[488, 100], [505, 100]]} />
        <Dot x={505} y={100} />
        <Txt x={494} y={88} size={12} color={K.muted} mono anchor="end">v_P</Txt>
        <R x={420} y={60} rot={90} label="R/2" labelPos="left" />
        <Wire points={[[420, 100], [420, 104]]} />
        <Wire points={[[420, 16], [610, 16], [610, 195]]} />
        <Wire points={[[333, 125], [333, 150], [349, 150]]} />
        <R x={377} y={150} label="R" labelPos="bottom" />
        <Wire points={[[405, 150], [432, 150]]} />
        <Dot x={420} y={150} />
        <R x={460} y={150} label="R" labelPos="top" />
        <Wire points={[[488, 150], [505, 150]]} />
        <Dot x={505} y={150} />
        <Wire points={[[505, 100], [505, 181.5], [523, 181.5]]} />
        <Wire points={[[420, 150], [420, 167]]} />
        <C x={420} y={195} rot={90} label="2C" labelPos="right" />
        <Wire points={[[420, 223], [420, 225]]} />
        <Gnd x={420} y={225} />
        <OpAmp x={550} y={195} flip size={0.75} />
        <Wire points={[[580, 195], [625, 195]]} />
        <Dot x={610} y={195} />
        <Txt x={602} y={183} size={13.5} bold italic anchor="end">v_O</Txt>
        <Wire points={[[610, 195], [610, 320], [604, 320]]} />
        <R x={560} y={320} label="R_f" labelPos="top" />
        <Wire points={[[516, 320], [480, 320], [480, 208.5], [523, 208.5]]} />
        <Dot x={480} y={320} />
        <R x={438} y={320} label="R_1" labelPos="top" />
        <Wire points={[[480, 320], [482, 320]]} />
        <Wire points={[[394, 320], [372, 320]]} />
        <Gnd x={372} y={320} />
        <Txt x={480} y={348} size={11} color={K.muted}>R_f = (A_VF − 1)R_1</Txt>
      </g>
    </Fig>
  );
}

/* ------------------------------------------------------------------ */
/* 10.6 Wien-bridge RC oscillator                                      */
/* ------------------------------------------------------------------ */
export function A10Wien({ className }: P) {
  return (
    <Fig viewBox="0 0 640 360" label="RC桥式（文氏桥）正弦波振荡电路">
      <g className={className}>
        <OpAmp x={430} y={170} flip size={0.9} />
        <Wire points={[[466, 170], [602, 170]]} />
        <Txt x={606} y={162} size={14} bold italic anchor="start">v_O</Txt>
        <Wire points={[[580, 170], [580, 14], [180, 14]]} />
        <R x={180} y={58} rot={90} label="R" labelPos="left" />
        <C x={180} y={130} rot={90} label="C" labelPos="right" />
        <Wire points={[[180, 158], [350, 158], [350, 153.8], [397.6, 153.8]]} />
        <Dot x={180} y={158} />
        <Txt x={166} y={152} size={13.5} bold italic anchor="end">v_P</Txt>
        <Wire points={[[180, 158], [345, 158]]} />
        <Dot x={280} y={158} />
        <Wire points={[[280, 158], [280, 160]]} />
        <R x={280} y={204} rot={90} label="R" labelPos="right" />
        <Wire points={[[280, 248], [280, 260], [330, 260]]} />
        <Wire points={[[330, 158], [330, 172]]} />
        <C x={330} y={200} rot={90} label="C" labelPos="right" />
        <Wire points={[[330, 228], [330, 260]]} />
        <Gnd x={300} y={260} />
        <Txt x={140} y={130} size={12.5} color={K.muted} bold>Z_1</Txt>
        <Txt x={258} y={148} size={12.5} color={K.muted} bold>Z_2</Txt>
        <Wire points={[[545, 170], [545, 270], [534, 270]]} />
        <Dot x={545} y={170} />
        <R x={490} y={270} label="R_f" labelPos="top" />
        <Wire points={[[446, 270], [370, 270]]} />
        <Dot x={370} y={270} />
        <Wire points={[[370, 270], [370, 186.2], [397.6, 186.2]]} />
        <Txt x={360} y={178} size={12} color={K.muted} anchor="end" mono>v_N</Txt>
        <R x={240} y={270} label="R_1" labelPos="top" />
        <Wire points={[[196, 270], [175, 270]]} />
        <Gnd x={175} y={270} />
        <Txt x={34} y={320} size={14} color={K.teal} bold anchor="start">RC 桥式（文氏桥）正弦波振荡电路</Txt>
        <Txt x={40} y={344} size={13} color={K.teal} bold anchor="start">f_0 = 1/(2πRC)，F_Vmax = 1/3，A_V = 1 + R_f/R_1 = 3</Txt>
      </g>
    </Fig>
  );
}

/* ------------------------------------------------------------------ */
/* 10.8 Comparators, square-wave and sawtooth generators               */
/* ------------------------------------------------------------------ */
export function A10CmpWave({ className }: P) {
  return (
    <Fig viewBox="0 0 640 500" label="电压比较器、方波发生器与锯齿波发生器">
      <g className={className}>
        <Wire points={[[16, 200], [624, 200]]} color={K.faint} width={1.5} dashed />
        <Wire points={[[320, 14], [320, 488]]} color={K.faint} width={1.5} dashed />
        {/* zero-cross comparator */}
        <Txt x={160} y={22} size={13.5} color={K.teal} bold>过零比较器（开环）</Txt>
        <OpAmp x={150} y={95} flip size={0.8} power={{ plus: '+V_CC', minus: '−V_EE' }} />
        <circle cx={46} cy={81} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[46, 81], [121.2, 81]]} />
        <Txt x={32} y={70} size={13.5} bold italic>v_I</Txt>
        <Wire points={[[121.2, 109.4], [88, 109.4], [88, 134]]} />
        <Gnd x={88} y={134} />
        <Wire points={[[182, 95], [262, 95]]} />
        <circle cx={270} cy={95} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={268} y={84} size={13.5} bold italic>v_O</Txt>
        <Txt x={160} y={182} size={11.5} color={K.muted}>v_I &gt; 0 → +V_OM；v_I &lt; 0 → −V_OM，虚短不成立</Txt>
        {/* hysteresis comparator */}
        <Txt x={480} y={22} size={13.5} color={K.teal} bold>迟滞比较器（正反馈）</Txt>
        <OpAmp x={470} y={95} size={0.8} />
        <circle cx={360} cy={81} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[360, 81], [441.2, 81]]} />
        <Txt x={344} y={70} size={13.5} bold italic>v_I</Txt>
        <Txt x={334} y={148} size={12.5} color={K.muted} bold anchor="end">V_REF</Txt>
        <Wire points={[[338, 140], [349, 140]]} />
        <R x={393} y={140} label="R_2" labelPos="top" />
        <Dot x={437} y={140} />
        <Wire points={[[437, 140], [437, 109.4], [441.2, 109.4]]} />
        <R x={488} y={140} label="R_1" labelPos="top" />
        <Wire points={[[437, 140], [444, 140]]} />
        <Wire points={[[532, 140], [540, 140], [540, 95]]} />
        <Dot x={540} y={95} />
        <Wire points={[[502, 95], [572, 95]]} />
        <circle cx={580} cy={95} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={578} y={84} size={13.5} bold italic>v_O</Txt>
        <Txt x={480} y={182} size={11.5} color={K.muted}>正反馈 → 上门限 V_T+、下门限 V_T−，回差 ΔV_T</Txt>
        {/* square-wave generator */}
        <Txt x={160} y={222} size={13.5} color={K.teal} bold>方波发生器（多谐振荡）</Txt>
        <OpAmp x={160} y={330} size={0.85} />
        <Wire points={[[192, 330], [260, 330]]} />
        <Wire points={[[240, 330], [240, 275], [234, 275]]} />
        <R x={190} y={275} label="R_f" labelPos="top" />
        <Wire points={[[146, 275], [100, 275], [100, 318], [131.2, 318]]} />
        <Wire points={[[100, 318], [100, 344]]} />
        <C x={100} y={372} rot={90} label="C" labelPos="right" />
        <Wire points={[[100, 400], [100, 402]]} />
        <Gnd x={100} y={402} />
        <Wire points={[[131.2, 342], [150, 342], [150, 440]]} />
        <Dot x={150} y={440} />
        <R x={205} y={440} label="R_1" labelPos="top" />
        <Wire points={[[150, 440], [161, 440]]} />
        <Wire points={[[249, 440], [260, 440], [260, 330]]} />
        <R x={105} y={440} label="R_2" labelPos="bottom" />
        <Wire points={[[150, 440], [149, 440]]} />
        <Wire points={[[61, 440], [45, 440]]} />
        <Gnd x={45} y={440} />
        <circle cx={272} cy={330} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={270} y={318} size={13.5} bold italic>v_O</Txt>
        <Txt x={282} y={356} size={11} color={K.muted}>D_Z 限幅 ±V_Z</Txt>
        <Txt x={160} y={486} size={12} color={K.teal} bold>T = 2R_f C ln(1 + 2R_2/R_1)，F = R_2/(R_1+R_2)</Txt>
        {/* sawtooth generator (block-level view) */}
        <Txt x={480} y={222} size={13.5} color={K.teal} bold>锯齿波发生器（迟滞比较 + 积分）</Txt>
        <Wire points={[[612, 310], [612, 250], [385, 250], [385, 278]]} />
        <Arrow from={[385, 250]} to={[385, 278]} color={K.ink} width={2} />
        <Txt x={510} y={242} size={11} color={K.muted}>R_1、R_2 正反馈</Txt>
        <Block x={385} y={310} w={98} h={48} title="迟滞比较" sub="A_1" fill="#eef4f2" />
        <Block x={545} y={310} w={84} h={48} title="积分器" sub="A_2" fill="#eef4f2" />
        <Arrow from={[434, 310]} to={[503, 310]} color={K.ink} width={2.2} />
        <Txt x={506} y={274} size={10.5} color={K.muted}>v_O1：经 R_3、D_Z 限幅 ±V_Z</Txt>
        <Txt x={468} y={352} size={10.5} color={K.muted}>经 R_6（R_5、D 并联）积分</Txt>
        <Wire points={[[587, 310], [622, 310]]} />
        <Txt x={622} y={300} size={13} bold italic anchor="end">v_O</Txt>
        <Txt x={480} y={392} size={11.5} color={K.ink}>A_1 输出为 ±V_Z 方波，A_2 反相积分输出在</Txt>
        <Txt x={480} y={410} size={11.5} color={K.ink}>V_T+ 与 V_T− 间往复，形成锯齿波。</Txt>
        <Txt x={480} y={440} size={11.5} color={K.muted}>R_5、D 支路与 R_6 使充、放电时间常数不同</Txt>
      </g>
    </Fig>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'a10-first': A10First,
  'a10-second': A10Second,
  'a10-band': A10Band,
  'a10-wien': A10Wien,
  'a10-cmp-wave': A10CmpWave,
};
