import type { ComponentType } from 'react';
import { C, Dot, Fig, Gnd, K, R, Rail, Source, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children, viewBox = '0 0 640 360' }: { label: string; children: React.ReactNode; viewBox?: string }) {
  return (
    <Fig viewBox={viewBox} label={label}>
      {children}
    </Fig>
  );
}

/* ----------------------- RC high-pass & low-pass ----------------------- */
export function A6RC({ className }: P) {
  return (
    <Frame label="RC 高通与低通电路的频率响应">
      <g className={className}>
        {/* high-pass */}
        <Txt x={170} y={26} size={15} bold>RC 高通电路（低频区等效）</Txt>
        <circle cx={42} cy={72} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={42} cy={160} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[42, 72], [78, 72]]} />
        <C x={106} y={72} label="C_1" labelPos="top" />
        <Wire points={[[134, 72], [190, 72]]} />
        <Dot x={190} y={72} />
        <R x={190} y={116} rot={90} label="R_1" labelPos="right" />
        <Wire points={[[190, 72], [285, 72]]} />
        <Wire points={[[42, 160], [285, 160]]} />
        <Wire points={[[190, 160], [190, 160]]} />
        <circle cx={285} cy={72} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={285} cy={160} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={24} cy={116} r={0} />
        <Txt x={20} y={120} size={14} bold italic>V_i</Txt>
        <Txt x={306} y={120} size={14} bold italic>V_o</Txt>

        {/* high-pass Bode */}
        <Wire points={[[58, 286], [292, 286]]} width={1.8} />
        <Wire points={[[58, 286], [58, 204]]} width={1.8} />
        <Wire points={[[165, 236], [288, 236]]} color={K.acc} width={2.6} />
        <Wire points={[[66, 284], [165, 236]]} color={K.acc} width={2.6} />
        <Wire points={[[165, 236], [165, 286]]} color={K.muted} width={1.4} dashed />
        <Dot x={165} y={236} color={K.acc} r={3.4} />
        <Txt x={64} y={232} anchor="end" size={10.5} color={K.muted}>0 dB</Txt>
        <Txt x={64} y={200} anchor="start" size={10.5} color={K.muted}>20lg|A_VL|/dB</Txt>
        <Txt x={165} y={300} size={12} bold italic>f_L</Txt>
        <Txt x={296} y={290} anchor="start" size={11} color={K.muted}>f</Txt>
        <Txt x={174} y={229} anchor="start" size={10.5} color={K.teal} bold>−3 dB</Txt>
        <Txt x={86} y={253} anchor="start" size={10.5} color={K.acc}>20 dB/十倍频</Txt>
        <Txt x={58} y={320} anchor="start" size={10.5} color={K.muted}>φ_L = arctan(f_L/f)：0° → 90°，输出超前</Txt>
        <Txt x={170} y={345} size={11} color={K.teal} bold mono>A_VL = 1/(1 − j f_L/f),  f_L = 1/(2πR_1C_1)</Txt>

        {/* low-pass */}
        <Txt x={478} y={26} size={15} bold>RC 低通电路（高频区等效）</Txt>
        <circle cx={352} cy={72} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={352} cy={160} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[352, 72], [372, 72]]} />
        <R x={402} y={72} label="R_2" labelPos="top" />
        <Wire points={[[446, 72], [500, 72]]} />
        <Dot x={500} y={72} />
        <C x={500} y={116} rot={90} label="C_2" labelPos="right" />
        <Wire points={[[500, 72], [595, 72]]} />
        <Wire points={[[352, 160], [595, 160]]} />
        <Wire points={[[500, 160], [500, 160]]} />
        <circle cx={595} cy={72} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={595} cy={160} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={330} y={120} size={14} bold italic>V_i</Txt>
        <Txt x={618} y={120} size={14} bold italic>V_o</Txt>

        {/* low-pass Bode */}
        <Wire points={[[360, 286], [602, 286]]} width={1.8} />
        <Wire points={[[360, 286], [360, 204]]} width={1.8} />
        <Wire points={[[360, 236], [482, 236]]} color={K.acc} width={2.6} />
        <Wire points={[[482, 236], [586, 284]]} color={K.acc} width={2.6} />
        <Wire points={[[482, 236], [482, 286]]} color={K.muted} width={1.4} dashed />
        <Dot x={482} y={236} color={K.acc} r={3.4} />
        <Txt x={354} y={232} anchor="end" size={10.5} color={K.muted}>0 dB</Txt>
        <Txt x={366} y={200} anchor="start" size={10.5} color={K.muted}>20lg|A_VH|/dB</Txt>
        <Txt x={482} y={300} size={12} bold italic>f_H</Txt>
        <Txt x={606} y={290} anchor="start" size={11} color={K.muted}>f</Txt>
        <Txt x={490} y={229} anchor="start" size={10.5} color={K.teal} bold>−3 dB</Txt>
        <Txt x={492} y={264} anchor="start" size={10.5} color={K.acc}>−20 dB/十倍频</Txt>
        <Txt x={360} y={320} anchor="start" size={10.5} color={K.muted}>φ_H = −arctan(f/f_H)：0° → −90°，输出滞后</Txt>
        <Txt x={478} y={345} size={11} color={K.teal} bold mono>A_VH = 1/(1 + j f/f_H),  f_H = 1/(2πR_2C_2)</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------- Full frequency response ------------------------ */
export function A6Bode({ className }: P) {
  return (
    <Frame label="放大电路的全频率响应与通频带">
      <g className={className}>
        {/* magnitude */}
        <Wire points={[[70, 178], [582, 178]]} width={1.8} />
        <Wire points={[[70, 178], [70, 58]]} width={1.8} />
        <Wire points={[[75, 172], [190, 102]]} color={K.acc} width={2.8} />
        <Wire points={[[190, 102], [450, 102]]} color={K.acc} width={2.8} />
        <Wire points={[[450, 102], [575, 172]]} color={K.acc} width={2.8} />
        <Wire points={[[190, 94], [190, 182]]} color={K.muted} width={1.4} dashed />
        <Wire points={[[450, 94], [450, 182]]} color={K.muted} width={1.4} dashed />
        <Wire points={[[190, 112], [225, 112]]} color={K.teal} width={1.4} dashed />
        <Dot x={190} y={102} color={K.acc} r={3.4} />
        <Dot x={450} y={102} color={K.acc} r={3.4} />
        <Txt x={118} y={78} size={12.5} bold>低频区</Txt>
        <Txt x={320} y={78} size={12.5} bold>中频区（通频带）</Txt>
        <Txt x={518} y={78} size={12.5} bold>高频区</Txt>
        <Txt x={76} y={54} anchor="start" size={11} color={K.muted}>20lg|A_V| /dB</Txt>
        <Txt x={190} y={196} size={12.5} bold italic>f_L</Txt>
        <Txt x={450} y={196} size={12.5} bold italic>f_H</Txt>
        <Txt x={588} y={182} anchor="start" size={11.5} color={K.muted}>f /Hz</Txt>
        <Txt x={209} y={110} anchor="start" size={10.5} color={K.teal} bold>3 dB</Txt>
        <Txt x={100} y={133} anchor="start" size={10.5} color={K.acc}>20 dB/十倍频</Txt>
        <Txt x={492} y={133} anchor="start" size={10.5} color={K.acc}>−20 dB/十倍频</Txt>
        <Wire points={[[190, 158], [450, 158]]} color={K.teal} width={2} />
        <Wire points={[[190, 158], [199, 153]]} color={K.teal} width={2} />
        <Wire points={[[190, 158], [199, 163]]} color={K.teal} width={2} />
        <Wire points={[[450, 158], [441, 153]]} color={K.teal} width={2} />
        <Wire points={[[450, 158], [441, 163]]} color={K.teal} width={2} />
        <Txt x={320} y={151} size={12} color={K.teal} bold>带宽 BW = f_H − f_L</Txt>

        {/* phase */}
        <Wire points={[[70, 314], [582, 314]]} width={1.8} />
        <Wire points={[[70, 322], [70, 214]]} width={1.8} />
        <Wire points={[[70, 264], [582, 264]]} color={K.faint} width={1.4} />
        <Wire points={[[70, 228], [130, 228]]} color={K.acc} width={2.8} />
        <Wire points={[[130, 228], [250, 264]]} color={K.acc} width={2.8} />
        <Wire points={[[250, 264], [400, 264]]} color={K.acc} width={2.8} />
        <Wire points={[[400, 264], [520, 300]]} color={K.acc} width={2.8} />
        <Wire points={[[520, 300], [582, 300]]} color={K.acc} width={2.8} />
        <Wire points={[[190, 214], [190, 330]]} color={K.muted} width={1.4} dashed />
        <Wire points={[[450, 214], [450, 330]]} color={K.muted} width={1.4} dashed />
        <Txt x={64} y={268} anchor="end" size={11} color={K.muted}>0°</Txt>
        <Txt x={76} y={210} anchor="start" size={11} color={K.muted}>φ /°</Txt>
        <Txt x={96} y={220} anchor="start" size={10.5} color={K.acc}>超前</Txt>
        <Txt x={540} y={292} anchor="start" size={10.5} color={K.acc}>滞后</Txt>
        <Txt x={190} y={328} size={12.5} bold italic>f_L</Txt>
        <Txt x={450} y={328} size={12.5} bold italic>f_H</Txt>
        <Txt x={320} y={350} size={11.5} color={K.muted}>f_L、f_H 为增益下降 3 dB 的截止频率；中频区增益 A_VSM 与频率无关</Txt>
      </g>
    </Frame>
  );
}

/* -------------------- CE low-frequency equivalent circuit ------------------- */
export function A6CeLow({ className }: P) {
  return (
    <Frame label="共射放大电路的低频响应等效电路">
      <g className={className}>
        {/* supplies & rails */}
        <Wire points={[[215, 42], [294, 42]]} />
        <Rail x={252} y={42} label="+V_CC" />
        <Wire points={[[50, 305], [400, 305]]} />
        <Gnd x={372} y={305} />

        {/* bias resistors */}
        <R x={215} y={86} rot={90} label="R_b1" labelPos="left" />
        <Wire points={[[215, 130], [215, 170]]} />
        <Dot x={215} y={170} />
        <Wire points={[[215, 170], [215, 181]]} />
        <R x={215} y={225} rot={90} label="R_b2" labelPos="left" />
        <Wire points={[[215, 269], [215, 305]]} />

        {/* input */}
        <Source x={50} y={215} label="v_s" labelSide="right" />
        <Wire points={[[50, 181], [50, 170], [41, 170]]} />
        <R x={85} y={170} label="R_s" labelPos="bottom" />
        <Wire points={[[129, 170], [137, 170]]} />
        <C x={165} y={170} label="C_b1" labelPos="top" />
        <Wire points={[[193, 170], [215, 170]]} />
        <Wire points={[[215, 170], [240, 170]]} />
        <Wire points={[[50, 249], [50, 305]]} />

        {/* transistor & collector */}
        <BJT x={270} y={170} />
        <Wire points={[[294, 130], [294, 130]]} />
        <R x={294} y={86} rot={90} label="R_c" labelPos="left" />
        <Wire points={[[294, 130], [322, 130]]} />
        <C x={350} y={130} label="C_b2" labelPos="top" />
        <Wire points={[[378, 130], [400, 130]]} />
        <Dot x={400} y={130} />
        <R x={400} y={175} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[400, 219], [400, 305]]} />
        <circle cx={426} cy={130} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={435} y={126} anchor="start" size={13} bold italic>v_o</Txt>

        {/* emitter bypass network */}
        <Wire points={[[294, 210], [294, 220]]} />
        <Dot x={294} y={220} />
        <Wire points={[[255, 220], [333, 220]]} />
        <R x={255} y={261} rot={90} label="R_e" labelPos="left" />
        <C x={333} y={261} rot={90} label="C_e" labelPos="right" />
        <Wire points={[[255, 220], [255, 217]]} />
        <Wire points={[[333, 220], [333, 233]]} />
        <Wire points={[[255, 305], [255, 305]]} />
        <Wire points={[[333, 289], [333, 305]]} />
        <Txt x={322} y={192} size={12} color={K.muted}>T</Txt>

        {/* formula panel */}
        <Txt x={506} y={62} size={12.5} bold color={K.ink}>共射低频响应（两个 RC 高通）</Txt>
        <Txt x={506} y={92} anchor="start" size={10.5} mono bold color={K.teal}>A_VSL = A_VSM</Txt>
        <Txt x={506} y={110} anchor="start" size={10.5} mono bold color={K.teal}>  × 1/(1 − j f_L1/f)</Txt>
        <Txt x={506} y={128} anchor="start" size={10.5} mono bold color={K.teal}>  × 1/(1 − j f_L2/f)</Txt>
        <Txt x={506} y={160} anchor="start" size={10.5} mono color={K.ink}>f_L1 = 1/[2π(R_si+r_be)C_1]</Txt>
        <Txt x={506} y={178} anchor="start" size={10.5} mono color={K.ink}>C_1 = C_b1C_e / [(1+β)C_b1+C_e]</Txt>
        <Txt x={506} y={208} anchor="start" size={10.5} mono color={K.ink}>f_L2 = 1/[2π(R_c+R_L)C_b2]</Txt>
        <Txt x={506} y={238} anchor="start" size={10.5} color={K.muted}>f_L1 由 C_b1、C_e 引起；f_L2 由 C_b2 引起</Txt>
        <Txt x={506} y={258} anchor="start" size={10.5} color={K.muted}>f_L1 &gt; 4f_L2 时：f_L ≈ f_L1</Txt>
        <Txt x={506} y={286} anchor="start" size={10.5} color={K.muted}>增大 C_e、C_b1、C_b2 可降低 f_L</Txt>
        <Txt x={506} y={306} anchor="start" size={10.5} color={K.muted}>中频区：C_b1、C_b2、C_e 视为短路</Txt>
      </g>
    </Frame>
  );
}

/* --------------------------- Hybrid-π HF model --------------------------- */
export function A6HybridPi({ className }: P) {
  return (
    <Frame label="BJT 混合 π 型高频小信号模型">
      <g className={className}>
        {/* b - rbb' - b' */}
        <circle cx={55} cy={120} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={44} y={112} anchor="end" size={14} bold italic>b</Txt>
        <Wire points={[[55, 120], [81, 120]]} />
        <R x={125} y={120} label="r_bb'" labelPos="top" />
        <Wire points={[[169, 120], [200, 120]]} />
        <Dot x={200} y={120} />
        <Txt x={200} y={106} size={14} bold italic>b'</Txt>

        {/* b' to e branches: rb'e and Cb'e */}
        <Wire points={[[200, 120], [200, 160], [320, 160]]} />
        <Dot x={240} y={160} />
        <Dot x={300} y={160} />
        <Wire points={[[240, 160], [240, 172]]} />
        <R x={240} y={216} rot={90} label="r_b'e" labelPos="left" />
        <Wire points={[[240, 260], [240, 280]]} />
        <Wire points={[[300, 160], [300, 188]]} />
        <C x={300} y={216} rot={90} label="C_b'e" labelPos="right" />
        <Wire points={[[300, 244], [300, 280]]} />

        {/* b' to c: Cb'c and rb'c */}
        <Wire points={[[200, 120], [340, 120]]} />
        <Dot x={340} y={120} />
        <Wire points={[[340, 120], [340, 85], [377, 85]]} />
        <C x={405} y={85} label="C_b'c" labelPos="top" />
        <Wire points={[[433, 85], [470, 85]]} />
        <Wire points={[[340, 120], [340, 135], [361, 135]]} />
        <R x={405} y={135} label="r_b'c" labelPos="bottom" />
        <Wire points={[[449, 135], [470, 135]]} />
        <Wire points={[[470, 85], [470, 135]]} />
        <Dot x={470} y={120} />
        <Wire points={[[470, 120], [510, 120]]} />
        <Dot x={510} y={120} />
        <Wire points={[[510, 120], [585, 120]]} />
        <circle cx={585} cy={120} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={596} y={114} anchor="start" size={14} bold italic>c</Txt>

        {/* c to e: gm source and rce */}
        <Wire points={[[510, 120], [510, 150], [555, 150]]} />
        <Wire points={[[455, 150], [510, 150]]} />
        <Dot x={455} y={150} />
        <Wire points={[[455, 150], [455, 182]]} />
        <path d="M455 182 L473 210 L455 238 L437 210 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Wire points={[[455, 196], [455, 224]]} color={K.ink} width={2} />
        <path d="M449 218 L455 226 L461 218" stroke={K.ink} strokeWidth={2} fill="none" />
        <Wire points={[[455, 238], [455, 280]]} />
        <Txt x={478} y={205} anchor="start" size={12} bold italic>g_m V_b'e</Txt>
        <Wire points={[[555, 150], [555, 166]]} />
        <R x={555} y={210} rot={90} label="r_ce" labelPos="right" />
        <Wire points={[[555, 254], [555, 280]]} />

        {/* e rail */}
        <Wire points={[[170, 280], [565, 280]]} />
        <Gnd x={372} y={280} />
        <Txt x={396} y={302} anchor="start" size={12} color={K.muted}>e</Txt>

        <Txt x={320} y={324} size={10.5} mono color={K.teal} bold>r_b'e = (1+β_0)V_T/I_E,  r_bb' = r_be − r_b'e,  g_m = β_0/r_b'e ≈ I_E/V_T,  C_b'e = g_m/(2πf_T)</Txt>
        <Txt x={320} y={342} size={10.5} mono color={K.ink}>f_β = 1/[2π(C_b'e+C_b'c)r_b'e],  f_T = β_0f_β ≈ g_m/(2πC_b'e),  f_α = (1+β_0)f_β</Txt>
        <Txt x={320} y={356} size={10.5} color={K.muted}>C_b'c 与 f_T 从手册查得；f_β &lt; f_T &lt; f_α</Txt>
      </g>
    </Frame>
  );
}

/* ------------------- CE HF Miller equivalent & fH ------------------- */
export function A6Miller({ className }: P) {
  return (
    <Frame label="共射放大电路的密勒等效电路与上限频率">
      <g className={className}>
        {/* source */}
        <Source x={55} y={225} label="v_s" labelSide="right" />
        <Wire points={[[55, 191], [55, 110], [56, 110]]} />
        <Wire points={[[55, 259], [55, 280]]} />
        <R x={100} y={110} label="R_si" labelPos="top" />
        <Wire points={[[144, 110], [165, 110]]} />
        <Dot x={165} y={110} />
        <Txt x={165} y={96} size={13} bold italic>b</Txt>
        <R x={165} y={195} rot={90} label="R_b" labelPos="left" />
        <Wire points={[[165, 110], [165, 151]]} />
        <Wire points={[[165, 239], [165, 280]]} />
        <R x={215} y={110} label="r_bb'" labelPos="top" />
        <Wire points={[[259, 110], [285, 110]]} />
        <Dot x={285} y={110} />
        <Txt x={285} y={96} size={13} bold italic>b'</Txt>

        {/* input branches */}
        <Wire points={[[285, 110], [285, 150], [410, 150]]} />
        <Dot x={300} y={150} />
        <Dot x={355} y={150} />
        <Dot x={410} y={150} />
        <Wire points={[[300, 150], [300, 162]]} />
        <R x={300} y={206} rot={90} label="r_b'e" labelPos="left" />
        <Wire points={[[300, 250], [300, 280]]} />
        <Wire points={[[355, 150], [355, 178]]} />
        <C x={355} y={206} rot={90} />
        <Txt x={355} y={141} size={12} bold>C_b'e</Txt>
        <Wire points={[[355, 234], [355, 280]]} />
        <Wire points={[[410, 150], [410, 178]]} />
        <C x={410} y={206} rot={90} label="C_M1" labelPos="right" />
        <Wire points={[[410, 234], [410, 280]]} />

        {/* output */}
        <Txt x={495} y={98} size={12} bold italic color={K.teal}>g_m V_b'e</Txt>
        <Wire points={[[479, 110], [622, 110]]} />
        <Dot x={495} y={110} />
        <Dot x={560} y={110} />
        <Wire points={[[495, 110], [495, 182]]} />
        <path d="M495 182 L511 210 L495 238 L479 210 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Wire points={[[495, 196], [495, 224]]} width={2} />
        <path d="M489 218 L495 226 L501 218" stroke={K.ink} strokeWidth={2} fill="none" />
        <Wire points={[[495, 238], [495, 280]]} />
        <Wire points={[[560, 110], [560, 178]]} />
        <C x={560} y={206} rot={90} label="C_M2" labelPos="left" />
        <Wire points={[[560, 234], [560, 280]]} />
        <Wire points={[[605, 110], [605, 156]]} />
        <R x={605} y={200} rot={90} />
        <Wire points={[[605, 244], [605, 280]]} />
        <Txt x={605} y={98} size={12} bold>R'_L</Txt>
        <circle cx={626} cy={110} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={624} y={94} size={13} bold italic>v_o</Txt>

        <Wire points={[[55, 280], [612, 280]]} />
        <Gnd x={455} y={280} />

        <Txt x={320} y={322} size={10.5} mono color={K.ink} bold>C_M1 = (1+g_m R'_L)C_b'c,  C_M2 ≈ C_b'c ≪ C_M1,  C = C_b'e + C_M1</Txt>
        <Txt x={320} y={341} size={10.5} mono color={K.ink}>f_H = 1/(2πRC),  R = (R_si||R_b + r_bb')||r_b'e,  A_VSH = A_VSM/(1 + j f/f_H)</Txt>
        <Txt x={320} y={357} size={10.2} mono color={K.teal}>A_VSM = −(β_0R'_L/r_be)·R_i/(R_si+R_i),  R_i = R_b||r_be,  GBW ≈ |A_VSM|·f_H</Txt>
      </g>
    </Frame>
  );
}

function BJT({ x, y }: { x: number; y: number }) {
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

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'a6-rc': A6RC,
  'a6-bode': A6Bode,
  'a6-ce-low': A6CeLow,
  'a6-hybrid-pi': A6HybridPi,
  'a6-miller': A6Miller,
};
