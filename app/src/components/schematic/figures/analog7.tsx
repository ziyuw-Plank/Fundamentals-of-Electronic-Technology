import type { ComponentType } from 'react';
import { Block, C, Dot, Fig, K, MOS, R, Rail, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 380" label={label}>
      {children}
    </Fig>
  );
}

/* Simplified NPN symbol: collector at (x+24, y-40), emitter at (x+24, y+40), base at (x-30, y) */
function Npn({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 30} ${y} H${x - 8}`} stroke={K.ink} strokeWidth={2.4} />
      <path d={`M${x - 8} ${y - 17} V${y + 17}`} stroke={K.ink} strokeWidth={3} />
      <path d={`M${x - 8} ${y - 8} L${x + 24} ${y - 30} L${x + 24} ${y - 40}`} stroke={K.ink} strokeWidth={2.4} fill="none" />
      <path d={`M${x - 8} ${y + 9} L${x + 24} ${y + 31} L${x + 24} ${y + 40}`} stroke={K.ink} strokeWidth={2.4} fill="none" />
      <path d={`M${x + 22} ${y + 36} L${x + 8} ${y + 29} L${x + 14} ${y + 22} Z`} fill={K.ink} stroke={K.ink} strokeWidth={1.6} />
    </g>
  );
}

/* ---------------------- BJT mirror & Widlar source ---------------------- */
export function A7BjtMirror({ className }: P) {
  return (
    <Frame label="BJT 镜像电流源与微电流源">
      <g className={className}>
        {/* basic mirror */}
        <Txt x={170} y={24} size={15} bold>镜像电流源</Txt>
        <Rail x={190} y={55} label="+V_CC" />
        <Wire points={[[120, 55], [274, 55]]} />
        <R x={120} y={99} rot={90} label="R" labelPos="left" />
        <Wire points={[[120, 143], [120, 150]]} />
        <Dot x={120} y={150} />
        <Wire points={[[100, 150], [210, 150]]} />
        <Wire points={[[120, 150], [154, 150], [154, 160]]} />
        <Dot x={154} y={150} />
        <Dot x={100} y={150} />
        <Wire points={[[100, 150], [100, 200]]} />
        <Wire points={[[210, 150], [210, 200], [220, 200]]} />
        <Npn x={130} y={200} />
        <Npn x={250} y={200} />
        <Wire points={[[274, 149], [274, 160]]} />
        <R x={274} y={105} rot={90} label="R_d" labelPos="right" />
        <Wire points={[[154, 240], [154, 252]]} />
        <Wire points={[[274, 240], [274, 252]]} />
        <Wire points={[[154, 252], [274, 252]]} />
        <Rail x={214} y={252} down label="−V_EE" />
        <Txt x={118} y={230} anchor="end" size={12} bold italic>T_1</Txt>
        <Txt x={236} y={230} anchor="end" size={12} bold italic>T_2</Txt>
        <Txt x={165} y={300} size={11} color={K.ink}>T_1、T_2 参数全同：V_BE2 = V_BE1，I_E2 = I_E1</Txt>
        <Txt x={165} y={322} size={10.3} mono color={K.teal} bold>I_C2 = I_C1 ≈ I_REF = (V_CC−V_BE)/R ≈ V_CC/R</Txt>
        <Txt x={165} y={344} size={10.3} color={K.muted}>r_o = r_ce（几百 kΩ 以上）；R_d 在范围内变化时 I_C2 恒流</Txt>

        {/* Widlar micro-current source */}
        <Txt x={480} y={24} size={15} bold>微电流源</Txt>
        <Rail x={440} y={55} label="+V_CC" />
        <R x={440} y={99} rot={90} label="R" labelPos="left" />
        <Wire points={[[440, 143], [440, 150]]} />
        <Dot x={440} y={150} />
        <Wire points={[[420, 150], [530, 150]]} />
        <Wire points={[[440, 150], [474, 150], [474, 160]]} />
        <Dot x={474} y={150} />
        <Wire points={[[420, 150], [420, 200]]} />
        <Wire points={[[530, 150], [530, 200], [540, 200]]} />
        <Npn x={450} y={200} />
        <Npn x={570} y={200} />
        <Wire points={[[594, 160], [594, 114]]} />
        <circle cx={594} cy={106} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={590} y={92} size={11.5} bold mono>I_C2 = I_O</Txt>
        <Wire points={[[474, 240], [474, 330]]} />
        <Wire points={[[594, 240], [594, 240]]} />
        <R x={594} y={284} rot={90} label="R_e2" labelPos="right" />
        <Wire points={[[594, 328], [594, 330]]} />
        <Wire points={[[474, 330], [594, 330]]} />
        <Rail x={534} y={330} down label="−V_EE" />
        <Txt x={438} y={230} anchor="end" size={12} bold italic>T_1</Txt>
        <Txt x={552} y={230} anchor="end" size={12} bold italic>T_2</Txt>
        <Txt x={470} y={300} size={10.5} mono color={K.teal} bold>I_O = I_C2 ≈ I_E2 = ΔV_BE/R_e2</Txt>
        <Txt x={470} y={322} size={10.2} mono color={K.ink}>r_o ≈ r_ce2(1 + βR_e2/(r_be2 + R_e2))</Txt>
        <Txt x={470} y={344} size={10.5} color={K.muted}>ΔV_BE 很小，所以 I_C2 也很小</Txt>
      </g>
    </Frame>
  );
}

/* ------------------- High-ro BJT source & MOS mirror ------------------- */
export function A7HighRoMos({ className }: P) {
  return (
    <Frame label="高输出阻抗电流源与 MOSFET 镜像电流源">
      <g className={className}>
        {/* high-ro current source */}
        <Txt x={170} y={24} size={15} bold>高输出阻抗电流源</Txt>
        <Rail x={130} y={48} label="+V_CC" />
        <R x={130} y={92} rot={90} label="R" labelPos="left" />
        <Wire points={[[130, 136], [130, 150]]} />
        <Dot x={130} y={150} />
        <Wire points={[[90, 150], [130, 150], [130, 150]]} />
        <Wire points={[[130, 150], [144, 150], [144, 180]]} />
        <Wire points={[[90, 150], [90, 220]]} />
        <Wire points={[[130, 150], [130, 118], [200, 118]]} />
        <Dot x={130} y={118} />
        <Npn x={120} y={220} />
        <Wire points={[[144, 260], [144, 290]]} />
        {/* T3 */}
        <Npn x={230} y={118} />
        <Wire points={[[254, 78], [254, 56]]} />
        <circle cx={254} cy={50} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={254} y={38} size={11.5} bold mono>I_C3 = I_O</Txt>
        <Wire points={[[254, 158], [254, 180]]} />
        <Dot x={254} y={180} />
        {/* T2 */}
        <Npn x={230} y={220} />
        <Wire points={[[254, 260], [254, 290]]} />
        <Wire points={[[144, 290], [254, 290]]} />
        <Rail x={199} y={290} down label="−V_EE" />
        {/* base routing */}
        <Wire points={[[90, 220], [70, 220], [70, 140], [215, 140], [215, 220]]} />
        <Dot x={215} y={220} />
        <Wire points={[[254, 180], [254, 165], [215, 165]]} />
        <Dot x={215} y={165} />
        <Txt x={88} y={208} anchor="end" size={12} bold italic>T_1</Txt>
        <Txt x={240} y={102} anchor="end" size={12} bold italic>T_3</Txt>
        <Txt x={240} y={210} anchor="end" size={12} bold italic>T_2</Txt>
        <Txt x={170} y={330} size={10.2} mono color={K.teal} bold>I_REF = (V_CC−V_BE3−V_BE2+V_EE)/R</Txt>
        <Txt x={170} y={350} size={10.2} mono color={K.ink}>I_O ≈ (A_3/A_1)·I_REF</Txt>
        <Txt x={170} y={368} size={10.2} color={K.muted}>A_1、A_3 为 T_1、T_3 相对结面积；r_o 远高于微电流源</Txt>

        {/* MOS mirror */}
        <Txt x={510} y={24} size={15} bold>MOSFET 镜像电流源</Txt>
        <Rail x={517} y={55} label="+V_DD" />
        <Wire points={[[440, 55], [582, 55]]} />
        <R x={440} y={99} rot={90} label="R" labelPos="left" />
        <Wire points={[[440, 143], [440, 150]]} />
        <Dot x={440} y={150} />
        <Wire points={[[440, 150], [438, 150], [438, 165]]} />
        <Wire points={[[440, 150], [505, 150], [505, 205]]} />
        <Dot x={505} y={205} />
        <Wire points={[[488, 205], [532, 205]]} />
        <g transform="translate(920 0) scale(-1 1)">
          <MOS x={460} y={205} channel="n" />
        </g>
        <MOS x={560} y={205} channel="n" />
        <Wire points={[[438, 245], [438, 262]]} />
        <Wire points={[[582, 245], [582, 262]]} />
        <Wire points={[[438, 262], [582, 262]]} />
        <Rail x={510} y={262} down label="−V_SS" />
        <Wire points={[[582, 154], [582, 165]]} />
        <R x={582} y={110} rot={90} label="R_d" labelPos="right" />
        <Wire points={[[582, 66], [582, 55]]} />
        <Txt x={596} y={186} anchor="start" size={11.5} bold mono>I_O</Txt>
        <Txt x={510} y={222} size={10.5} color={K.muted}>V_GS</Txt>
        <Txt x={510} y={314} size={10.2} mono color={K.teal} bold>I_O = I_D2 = I_REF = (V_DD+V_SS−V_GS)/R</Txt>
        <Txt x={510} y={332} size={10.2} color={K.ink}>I_REF = I_D1 = K_n(V_GS−V_TN)²，V_DS2 &gt; V_GS−V_TN 时恒流</Txt>
        <Txt x={510} y={350} size={10.2} mono color={K.ink}>I_O/I_REF = (W/L)_2/(W/L)_1，r_o = r_ds2 = 1/(λI_O)</Txt>
      </g>
    </Frame>
  );
}

/* --------------------- BJT differential amplifier pair --------------------- */
export function A7BjtDiff({ className }: P) {
  return (
    <Frame label="BJT 差分式放大电路">
      <g className={className}>
        <Rail x={300} y={52} label="+V_CC" />
        <Wire points={[[230, 52], [370, 52]]} />
        <R x={230} y={96} rot={90} label="R_c1" labelPos="left" />
        <R x={370} y={96} rot={90} label="R_c2" labelPos="right" />
        <Wire points={[[230, 140], [230, 160]]} />
        <Wire points={[[370, 140], [370, 160]]} />
        <Npn x={206} y={200} />
        <Npn x={346} y={200} />

        {/* outputs */}
        <Dot x={230} y={150} />
        <Wire points={[[180, 150], [230, 150]]} />
        <circle cx={174} cy={150} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={164} y={146} anchor="end" size={13} bold italic>v_O1</Txt>
        <Dot x={370} y={150} />
        <Wire points={[[370, 150], [420, 150]]} />
        <circle cx={426} cy={150} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={436} y={146} anchor="start" size={13} bold italic>v_O2</Txt>
        <Txt x={300} y={106} size={12.5} bold italic>v_O = v_O1 − v_O2</Txt>
        <Txt x={256} y={146} size={13} bold>+</Txt>
        <Txt x={336} y={146} size={13} bold>−</Txt>

        {/* inputs */}
        <Wire points={[[176, 200], [112, 200]]} />
        <circle cx={106} cy={200} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={100} y={192} anchor="end" size={13} bold italic>v_i1</Txt>
        <Wire points={[[316, 200], [414, 200]]} />
        <circle cx={420} cy={200} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={426} y={192} anchor="start" size={13} bold italic>v_i2</Txt>
        <Txt x={170} y={186} anchor="end" size={12} color={K.muted}>b_1</Txt>
        <Txt x={322} y={186} anchor="start" size={12} color={K.muted}>b_2</Txt>

        {/* emitters and tail current source */}
        <Wire points={[[230, 240], [300, 240]]} />
        <Wire points={[[370, 240], [300, 240]]} />
        <Dot x={300} y={240} />
        <Txt x={314} y={234} anchor="start" size={11.5} italic>v_e</Txt>
        <Wire points={[[300, 240], [300, 272]]} />
        <circle cx={300} cy={288} r={16} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Wire points={[[300, 278], [300, 297]]} width={2} />
        <path d="M294 291 L300 299 L306 291" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={322} y={292} anchor="start" size={12.5} bold italic>I_O</Txt>
        <Wire points={[[300, 304], [300, 328]]} />
        <Rail x={300} y={328} down label="−V_EE" />
        <Txt x={162} y={216} anchor="end" size={12} bold italic>T_1</Txt>
        <Txt x={404} y={216} anchor="end" size={12} bold italic>T_2</Txt>

        {/* formula panel */}
        <Wire points={[[456, 158], [632, 158]]} color={K.faint} width={1.6} />
        <Txt x={456} y={78} anchor="start" size={11.5} mono bold>v_id = v_i1 − v_i2</Txt>
        <Txt x={456} y={99} anchor="start" size={11.5} mono bold>v_ic = (v_i1+v_i2)/2</Txt>
        <Txt x={456} y={120} anchor="start" size={11.5} mono>v_i1 = v_ic + v_id/2</Txt>
        <Txt x={456} y={141} anchor="start" size={11.5} mono>v_i2 = v_ic − v_id/2</Txt>
        <Txt x={456} y={178} anchor="start" size={10.5} color={K.muted}>双端输出：</Txt>
        <Txt x={456} y={197} anchor="start" size={10.5} mono color={K.teal} bold>A_vd = −β(R_c||R_L/2)/r_be</Txt>
        <Txt x={456} y={222} anchor="start" size={10.5} color={K.muted}>单端输出：</Txt>
        <Txt x={456} y={241} anchor="start" size={10.5} mono color={K.teal} bold>A_vd1 = −β(R_c||R_L)/(2r_be)</Txt>
        <Txt x={456} y={267} anchor="start" size={10.5} mono>R_id = 2r_be</Txt>
        <Txt x={456} y={292} anchor="start" size={10.5} mono>共模双端：A_vc ≈ 0</Txt>
        <Txt x={456} y={312} anchor="start" size={10.2} mono>共模单端：A_vc1 ≈ −R'_L/(2r_o)</Txt>
        <Txt x={456} y={334} anchor="start" size={10.2} mono>R_ic = ½[r_be+(1+β)2r_o]</Txt>
        <Txt x={456} y={354} anchor="start" size={10.5} mono>K_CMR = |A_vd/A_vc|</Txt>
        <Txt x={456} y={372} anchor="start" size={10.5} color={K.teal} bold>单端：K_CMR ≈ βr_o/r_be</Txt>
      </g>
    </Frame>
  );
}

/* ---------------------- FET differential amplifier pair ---------------------- */
export function A7FetDiff({ className }: P) {
  return (
    <Frame label="FET 差分式放大电路">
      <g className={className}>
        <Rail x={300} y={52} label="+V_DD" />
        <Wire points={[[230, 52], [370, 52]]} />
        <R x={230} y={96} rot={90} label="R_d1" labelPos="left" />
        <R x={370} y={96} rot={90} label="R_d2" labelPos="right" />
        <Wire points={[[230, 140], [230, 165]]} />
        <Wire points={[[370, 140], [370, 165]]} />
        <MOS x={208} y={205} channel="n" />
        <MOS x={348} y={205} channel="n" />

        {/* outputs */}
        <Dot x={230} y={150} />
        <Wire points={[[180, 150], [230, 150]]} />
        <circle cx={174} cy={150} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={164} y={146} anchor="end" size={13} bold italic>v_O1</Txt>
        <Dot x={370} y={150} />
        <Wire points={[[370, 150], [420, 150]]} />
        <circle cx={426} cy={150} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={436} y={146} anchor="start" size={13} bold italic>v_O2</Txt>
        <Txt x={300} y={106} size={12.5} bold italic>v_O = v_O1 − v_O2</Txt>
        <Txt x={256} y={146} size={13} bold>+</Txt>
        <Txt x={336} y={146} size={13} bold>−</Txt>

        {/* inputs */}
        <Wire points={[[180, 205], [112, 205]]} />
        <circle cx={106} cy={205} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={100} y={197} anchor="end" size={13} bold italic>v_i1</Txt>
        <Wire points={[[320, 205], [414, 205]]} />
        <circle cx={420} cy={205} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={426} y={197} anchor="start" size={13} bold italic>v_i2</Txt>
        <Txt x={168} y={232} anchor="end" size={12} color={K.muted}>g_1</Txt>
        <Txt x={376} y={232} anchor="start" size={12} color={K.muted}>g_2</Txt>

        {/* common source, tail current source with ro */}
        <Wire points={[[230, 245], [300, 245]]} />
        <Wire points={[[370, 245], [300, 245]]} />
        <Dot x={300} y={245} />
        <Txt x={310} y={238} anchor="start" size={11.5} italic>v_S</Txt>
        <Wire points={[[300, 245], [300, 272]]} />
        <circle cx={300} cy={288} r={16} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Wire points={[[300, 278], [300, 297]]} width={2} />
        <path d="M294 291 L300 299 L306 291" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={278} y={292} anchor="end" size={12.5} bold italic>I_O</Txt>
        <Wire points={[[300, 304], [300, 335]]} />
        <Dot x={350} y={245} />
        <Wire points={[[350, 245], [350, 245]]} />
        <R x={350} y={289} rot={90} label="r_o" labelPos="right" />
        <Wire points={[[350, 333], [350, 335], [300, 335]]} />
        <Rail x={300} y={335} down label="−V_SS" />
        <Txt x={170} y={236} anchor="end" size={12} bold italic>T_1</Txt>
        <Txt x={330} y={236} anchor="end" size={12} bold italic>T_2</Txt>

        {/* formula panel */}
        <Wire points={[[456, 108], [632, 108]]} color={K.faint} width={1.6} />
        <Txt x={456} y={74} anchor="start" size={11.5} mono bold>v_id = v_i1 − v_i2</Txt>
        <Txt x={456} y={95} anchor="start" size={11.5} mono bold>v_ic = (v_i1+v_i2)/2</Txt>
        <Txt x={456} y={128} anchor="start" size={10.5} color={K.muted}>差模：公共源极 v_S=0（交流地）</Txt>
        <Txt x={456} y={148} anchor="start" size={10.3} mono color={K.teal} bold>A_vd = −g_m(R_d||R_L/2)（双端）</Txt>
        <Txt x={456} y={168} anchor="start" size={10.3} mono color={K.teal} bold>A_vd1 = −½g_m(R_d||R_L)（单端）</Txt>
        <Txt x={456} y={192} anchor="start" size={10.5} mono>R_id → ∞（栅极绝缘）</Txt>
        <Txt x={456} y={214} anchor="start" size={10.5} mono>R_o = R_d1 + R_d2</Txt>
        <Txt x={456} y={234} anchor="start" size={10.2} mono>或 (r_ds1||R_d1)+(r_ds2||R_d2)</Txt>
        <Txt x={456} y={260} anchor="start" size={10.5} color={K.muted}>共模：每管源极等效 2r_o</Txt>
        <Txt x={456} y={280} anchor="start" size={10.5} mono>双端：A_vc ≈ 0</Txt>
        <Txt x={456} y={300} anchor="start" size={10.5} mono>单端：A_vc1 ≈ −R_d/(2r_o)</Txt>
        <Txt x={456} y={324} anchor="start" size={10.5} color={K.teal} bold>r_o↑ → A_vc1↓ → K_CMR↑</Txt>
        <Txt x={456} y={348} anchor="start" size={10.5} mono>R_ic → ∞，K_CMR = |A_vd/A_vc|</Txt>
      </g>
    </Frame>
  );
}

/* ---------------- Op-amp block diagram & MC14573 active load ---------------- */
export function A7Opamp({ className }: P) {
  return (
    <Frame label="集成运算放大器内部组成与 MC14573 有源负载差分输入级">
      <g className={className}>
        {/* block diagram */}
        <Wire points={[[90, 24], [570, 24]]} />
        <Wire points={[[90, 116], [570, 116]]} />
        <Txt x={580} y={28} anchor="start" size={12} bold>V_+</Txt>
        <Txt x={580} y={120} anchor="start" size={12} bold>V_−</Txt>
        <Block x={150} y={70} w={120} h={52} title="输入级" sub="差分放大 A_v1" fs={13} />
        <Block x={320} y={70} w={120} h={52} title="中间级" sub="电压放大 A_v2" fs={13} />
        <Block x={490} y={70} w={120} h={52} title="输出级" sub="功率放大 A_v3=1" fs={13} />
        <Wire points={[[150, 44], [150, 24]]} />
        <Wire points={[[320, 44], [320, 24]]} />
        <Wire points={[[490, 44], [490, 24]]} />
        <Wire points={[[150, 96], [150, 116]]} />
        <Wire points={[[320, 96], [320, 116]]} />
        <Wire points={[[490, 96], [490, 116]]} />
        <Dot x={150} y={24} /><Dot x={320} y={24} /><Dot x={490} y={24} />
        <Dot x={150} y={116} /><Dot x={320} y={116} /><Dot x={490} y={116} />
        <Txt x={48} y={62} anchor="start" size={11} bold italic>v_P − v_N</Txt>
        <Wire points={[[48, 70], [90, 70]]} />
        <Wire points={[[210, 70], [260, 70]]} />
        <Wire points={[[380, 70], [430, 70]]} />
        <Wire points={[[550, 70], [606, 70]]} />
        <circle cx={612} cy={70} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={614} y={58} size={13} bold italic>v_O</Txt>
        <Txt x={235} y={60} size={10.5} color={K.muted} italic>v_O1</Txt>
        <Txt x={405} y={60} size={10.5} color={K.muted} italic>v_O2</Txt>
        <Txt x={320} y={140} size={10.3} mono bold>v_O1=A_v1(v_P−v_N)   v_O2=A_v1A_v2(v_P−v_N)   v_O=A_vo(v_P−v_N)</Txt>

        {/* MC14573 simplified schematic */}
        <g transform="translate(28 150) scale(0.78)">
          <Wire points={[[60, 20], [660, 20]]} />
          <Wire points={[[60, 260], [660, 260]]} />
          <Txt x={668} y={25} anchor="start" size={16} bold>+V_DD (+5V)</Txt>
          <Txt x={668} y={265} anchor="start" size={16} bold>−V_SS (−5V)</Txt>

          {/* tail current source */}
          <Wire points={[[260, 20], [260, 34]]} />
          <circle cx={260} cy={48} r={14} fill={K.paper} stroke={K.ink} strokeWidth={2.4} />
          <Wire points={[[260, 40], [260, 56]]} width={2.2} />
          <path d="M254 50 L260 58 L266 50" stroke={K.ink} strokeWidth={2.2} fill="none" />
          <Wire points={[[260, 62], [260, 75]]} />
          <Txt x={280} y={54} anchor="start" size={15} bold italic>I_D6</Txt>
          <Txt x={316} y={46} anchor="start" size={14} color={K.muted}>PMOS 偏置</Txt>

          {/* differential pair T1/T2 */}
          <Wire points={[[202, 75], [318, 75]]} />
          <Dot x={260} y={75} />
          <g transform="translate(0 230) scale(1 -1)">
            <MOS x={180} y={115} channel="p" />
          </g>
          <g transform="translate(680 230) scale(-1 -1)">
            <MOS x={340} y={115} channel="p" />
          </g>
          <Txt x={170} y={146} size={13} color={K.muted} italic>T_1</Txt>
          <Txt x={334} y={146} size={13} color={K.muted} italic>T_2</Txt>
          <Wire points={[[152, 115], [92, 115]]} />
          <circle cx={82} cy={115} r={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
          <Txt x={72} y={121} anchor="end" size={16} bold italic>v_i1</Txt>
          <Wire points={[[368, 115], [428, 115]]} />
          <circle cx={438} cy={115} r={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
          <Txt x={448} y={121} anchor="start" size={16} bold italic>v_i2</Txt>

          {/* active load current mirror T3/T4 */}
          <Dot x={202} y={155} />
          <Dot x={318} y={155} />
          <g transform="translate(448 0) scale(-1 1)">
            <MOS x={224} y={195} channel="n" />
          </g>
          <MOS x={296} y={195} channel="n" />
          <Wire points={[[252, 195], [268, 195]]} />
          <Dot x={260} y={195} />
          <Wire points={[[202, 155], [202, 140], [260, 140], [260, 195]]} />
          <Wire points={[[202, 235], [202, 260]]} />
          <Wire points={[[318, 235], [318, 260]]} />
          <Txt x={192} y={226} anchor="end" size={13} color={K.muted} italic>T_3</Txt>
          <Txt x={286} y={226} anchor="end" size={13} color={K.muted} italic>T_4</Txt>
          <Txt x={258} y={172} size={13} color={K.muted}>N 电流镜有源负载</Txt>

          {/* v_o2 node to CS stage T7 */}
          <Wire points={[[318, 155], [472, 155], [472, 200]]} />
          <Txt x={396} y={144} size={15} bold italic>v_o2</Txt>
          <Dot x={400} y={155} />
          <MOS x={500} y={200} channel="n" />
          <Wire points={[[522, 240], [522, 260]]} />
          <Txt x={478} y={230} anchor="end" size={13} color={K.muted} italic>T_7</Txt>

          {/* T8 PMOS current-source load */}
          <g transform="translate(0 160) scale(1 -1)">
            <MOS x={570} y={80} channel="p" />
          </g>
          <Wire points={[[592, 40], [592, 20]]} />
          <Wire points={[[592, 120], [592, 160]]} />
          <Wire points={[[542, 80], [524, 80]]} />
          <circle cx={518} cy={80} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
          <Txt x={508} y={85} anchor="end" size={14} italic>V_B</Txt>
          <Txt x={552} y={58} size={13} color={K.muted} italic>T_8</Txt>

          {/* output & compensation capacitor */}
          <Wire points={[[492, 160], [592, 160]]} />
          <Dot x={532} y={160} />
          <Wire points={[[532, 160], [650, 160]]} />
          <circle cx={660} cy={160} r={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
          <Txt x={670} y={166} anchor="start" size={17} bold italic>v_O</Txt>
          <Wire points={[[400, 155], [400, 110], [438, 110]]} />
          <C x={466} y={110} />
          <Txt x={466} y={90} size={14} bold italic>C_c</Txt>
          <Wire points={[[494, 110], [532, 110], [532, 160]]} />
        </g>
        <Txt x={320} y={376} size={10.5} color={K.muted} bold>MC14573 简化通路：PMOS 差分输入 T1/T2 + NMOS 电流镜有源负载 T3/T4 + NMOS 共源输出级 T7/T8</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'a7-bjt-mirror': A7BjtMirror,
  'a7-highro-mos': A7HighRoMos,
  'a7-bjt-diff': A7BjtDiff,
  'a7-fet-diff': A7FetDiff,
  'a7-opamp': A7Opamp,
};
