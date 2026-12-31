import type { ComponentType } from 'react';
import { BJT, C, CurrentArrow, Dot, Fig, Gnd, K, R, Source, Txt, Wire } from '../kit';

type P = { className?: string };

const V = '0 0 640 360';

export function A9ClassA({ className }: P) {
  return (
    <Fig viewBox={V} label="射极输出器甲类功率放大电路">
      <g className={className}>
        <Wire points={[[200, 60], [500, 60]]} />
        <Dot x={314} y={60} />
        <Wire points={[[314, 122], [314, 60]]} />
        <Wire points={[[470, 60], [470, 44]]} />
        <path d="M463 52 L470 44 L477 52" stroke={K.ink} strokeWidth={2.4} fill="none" />
        <Txt x={480} y={38} size={14} bold anchor="start">+V_CC</Txt>
        <Wire points={[[200, 330], [540, 330]]} />
        <Txt x={36} y={152} size={14} bold italic>v_i</Txt>
        <circle cx={48} cy={160} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[48, 160], [262, 160]]} />
        <BJT x={290} y={160} type="npn" />
        <Txt x={250} y={142} size={14} bold>T</Txt>
        <Dot x={314} y={198} />
        <Wire points={[[314, 198], [450, 198]]} />
        <Dot x={450} y={198} />
        <R x={450} y={242} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[450, 286], [450, 290]]} />
        <Gnd x={450} y={290} />
        <Txt x={480} y={190} size={14} bold italic>v_o</Txt>
        <Txt x={462} y={190} size={12} bold>+</Txt>
        <Txt x={462} y={284} size={12} bold>−</Txt>
        <CurrentArrow x={516} y={232} dir="down" label="i_o" />
        <Dot x={370} y={198} />
        <Wire points={[[370, 198], [370, 221]]} />
        <Source x={370} y={255} kind="i" label="I_BIAS" labelSide="right" />
        <Wire points={[[370, 289], [370, 330]]} />
        <Dot x={370} y={330} />
        <Txt x={500} y={348} size={14} bold anchor="start">−V_EE</Txt>
        <Txt x={300} y={30} size={12.5} color={K.muted}>射极输出器：v_O ≈ v_I − 0.6 V，甲类工作，导通角 360°</Txt>
      </g>
    </Fig>
  );
}

export function A9Ocl({ className }: P) {
  return (
    <Fig viewBox={V} label="乙类双电源互补对称OCL电路与交越失真">
      <g className={className}>
        {/* circuit */}
        <Wire points={[[150, 55], [310, 55]]} />
        <Dot x={199} y={55} />
        <Wire points={[[199, 77], [199, 55]]} />
        <Txt x={300} y={44} size={13.5} bold>+V_CC</Txt>
        <Wire points={[[150, 322], [310, 322]]} />
        <Dot x={199} y={322} />
        <Wire points={[[199, 283], [199, 322]]} />
        <Txt x={296} y={342} size={13.5} bold>−V_CC</Txt>
        <BJT x={175} y={115} type="npn" />
        <BJT x={175} y={245} type="pnp" />
        <Txt x={142} y={108} size={14} bold anchor="end">T_1</Txt>
        <Txt x={142} y={252} size={14} bold anchor="end">T_2</Txt>
        <Wire points={[[147, 115], [147, 245]]} />
        <Dot x={147} y={180} />
        <circle cx={52} cy={180} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[52, 180], [147, 180]]} />
        <Txt x={34} y={170} size={14} bold italic>v_i</Txt>
        <Txt x={62} y={170} size={12} bold>+</Txt>
        <Txt x={62} y={202} size={12} bold>−</Txt>
        <Wire points={[[199, 153], [199, 207]]} />
        <Dot x={199} y={180} />
        <Wire points={[[199, 180], [290, 180], [290, 181]]} />
        <R x={290} y={225} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[290, 269], [290, 274]]} />
        <Gnd x={290} y={274} />
        <Txt x={320} y={170} size={14} bold italic>v_o</Txt>
        <Txt x={306} y={172} size={12} bold>+</Txt>
        <Txt x={306} y={266} size={12} bold>−</Txt>
        <CurrentArrow x={262} y={222} dir="down" />
        <Txt x={240} y={212} size={11.5} color={K.acc} bold>i_L</Txt>
        <Txt x={230} y={92} size={11.5} color={K.muted}>i_C1</Txt>
        <Txt x={230} y={288} size={11.5} color={K.muted}>i_C2</Txt>
        {/* waveforms */}
        <Wire points={[[368, 90], [612, 90]]} />
        <Wire points={[[390, 42], [390, 150]]} />
        <Txt x={392} y={36} size={12.5} bold anchor="start">v_i</Txt>
        <path d="M390 90 C 412 36, 446 36, 485 90 S 558 144, 580 90" stroke={K.acc} strokeWidth={2.6} fill="none" />
        <Wire points={[[390, 78], [580, 78]]} color={K.muted} width={1.2} dashed />
        <Wire points={[[390, 102], [580, 102]]} color={K.muted} width={1.2} dashed />
        <Txt x={584} y={78} size={10.5} color={K.muted}>0.6</Txt>
        <Txt x={584} y={109} size={10.5} color={K.muted}>−0.6</Txt>
        <Wire points={[[368, 245], [612, 245]]} />
        <Wire points={[[390, 190], [390, 310]]} />
        <Txt x={392} y={186} size={12.5} bold anchor="start">v_o, i_L</Txt>
        <path
          d="M390 245 L400 245 Q415 207 440 199 Q466 197 488 245 L536 245 Q545 285 562 291 Q580 286 592 245 L612 245"
          stroke={K.acc}
          strokeWidth={2.6}
          fill="none"
        />
        <Wire points={[[488, 245], [488, 150]]} color={K.muted} width={1.2} dashed />
        <Wire points={[[536, 245], [536, 150]]} color={K.muted} width={1.2} dashed />
        <Txt x={485} y={330} size={12.5} color={K.acc} bold>交越失真：|v_i| &lt; 0.6 V 两管截止</Txt>
        <Txt x={470} y={22} size={13} color={K.teal} bold>乙类 OCL：T_1、T_2 正负半周轮流导通</Txt>
      </g>
    </Fig>
  );
}

export function A9OclAB({ className }: P) {
  return (
    <Fig viewBox={V} label="甲乙类双电源互补对称OCL电路">
      <g className={className}>
        <Wire points={[[140, 28], [540, 28]]} />
        <Wire points={[[100, 342], [540, 342]]} />
        <Txt x={536} y={20} size={13.5} bold anchor="end">+V_CC</Txt>
        <Txt x={536} y={358} size={13.5} bold anchor="end">−V_CC</Txt>
        <Wire points={[[244, 116], [244, 28]]} />
        <R x={244} y={72} rot={90} label="R_e3" labelPos="right" />
        <BJT x={220} y={155} type="npn" />
        <Txt x={190} y={146} size={13.5} bold anchor="end">T_3</Txt>
        <circle cx={52} cy={155} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[52, 155], [192, 155]]} />
        <Txt x={34} y={146} size={14} bold italic>v_I</Txt>
        <Dot x={244} y={193} />
        <Txt x={256} y={230} size={12.5} bold>D_1</Txt>
        <path d="M244 193 V198" stroke={K.ink} strokeWidth={2.4} />
        <path d="M232 198 L256 198 L244 216 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <path d="M232 216 H256 M232 216 V209 M256 216 V223" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <Wire points={[[244, 216], [244, 253]]} />
        <Txt x={256} y={288} size={12.5} bold>D_2</Txt>
        <path d="M232 253 L256 253 L244 271 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <path d="M232 271 H256 M232 271 V264 M256 271 V278" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <Wire points={[[244, 271], [244, 313]]} />
        <Dot x={244} y={313} />
        <Wire points={[[244, 313], [300, 313], [300, 262], [372, 262]]} />
        <Wire points={[[244, 324], [180, 324]]} />
        <Wire points={[[244, 313], [244, 324]]} />
        <R x={136} y={324} label="R_c3" labelPos="top" />
        <Wire points={[[92, 324], [70, 324]]} />
        <Gnd x={70} y={324} />
        {/* output pair */}
        <Wire points={[[244, 193], [320, 193], [320, 145], [372, 145]]} />
        <BJT x={400} y={145} type="npn" />
        <BJT x={400} y={262} type="pnp" />
        <Txt x={434} y={100} size={13.5} bold anchor="start">T_1</Txt>
        <Txt x={434} y={292} size={13.5} bold anchor="start">T_2</Txt>
        <Wire points={[[424, 107], [424, 28]]} />
        <Wire points={[[424, 300], [424, 342]]} />
        <Wire points={[[424, 183], [424, 224]]} />
        <Dot x={424} y={200} />
        <Wire points={[[424, 200], [530, 200]]} />
        <R x={530} y={245} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[530, 289], [530, 293]]} />
        <Gnd x={530} y={293} />
        <Txt x={560} y={190} size={14} bold italic>v_o</Txt>
        <Txt x={512} y={190} size={12} bold>+</Txt>
        <Txt x={534} y={286} size={12} bold>−</Txt>
        <Txt x={330} y={52} size={12.5} color={K.teal} bold>T_3、D_1、D_2 提供静态偏置，消除交越失真</Txt>
      </g>
    </Fig>
  );
}

export function A9Otl({ className }: P) {
  return (
    <Fig viewBox={V} label="甲乙类单电源互补对称OTL电路">
      <g className={className}>
        <Wire points={[[140, 28], [500, 28]]} />
        <Txt x={486} y={20} size={13.5} bold anchor="end">+V_CC</Txt>
        <Wire points={[[244, 116], [244, 28]]} />
        <R x={244} y={72} rot={90} label="R_e3" labelPos="right" />
        <BJT x={220} y={155} type="npn" />
        <Txt x={190} y={146} size={13.5} bold anchor="end">T_3</Txt>
        <circle cx={52} cy={155} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[52, 155], [192, 155]]} />
        <Txt x={34} y={146} size={14} bold italic>v_I</Txt>
        <Dot x={244} y={193} />
        <Wire points={[[244, 193], [244, 198]]} />
        <path d="M232 198 L256 198 L244 216 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <path d="M232 216 H256 M232 216 V209 M256 216 V223" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <Wire points={[[244, 216], [244, 253]]} />
        <path d="M232 253 L256 253 L244 271 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <path d="M232 271 H256 M232 271 V264 M256 271 V278" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <Wire points={[[244, 271], [244, 313]]} />
        <Dot x={244} y={313} />
        <Txt x={256} y={230} size={12.5} bold>D_1</Txt>
        <Txt x={256} y={288} size={12.5} bold>D_2</Txt>
        <Wire points={[[244, 313], [300, 313], [300, 255], [372, 255]]} />
        <Wire points={[[244, 315], [180, 315]]} />
        <Wire points={[[244, 313], [244, 315]]} />
        <R x={136} y={315} label="R_c3" labelPos="top" />
        <Wire points={[[92, 315], [70, 315]]} />
        <Gnd x={70} y={315} />
        <Wire points={[[244, 193], [320, 193], [320, 145], [372, 145]]} />
        <BJT x={400} y={145} type="npn" />
        <BJT x={400} y={255} type="pnp" />
        <Txt x={434} y={100} size={13.5} bold anchor="start">T_1</Txt>
        <Txt x={434} y={285} size={13.5} bold anchor="start">T_2</Txt>
        <Wire points={[[424, 107], [424, 28]]} />
        <Wire points={[[424, 293], [424, 325]]} />
        <Gnd x={424} y={325} />
        <Wire points={[[424, 183], [424, 217]]} />
        <Dot x={424} y={200} />
        <Wire points={[[424, 200], [472, 200]]} />
        <Txt x={440} y={190} size={12.5} bold>K</Txt>
        <C x={500} y={200} label="C" labelPos="top" />
        <Wire points={[[528, 200], [560, 200]]} />
        <Dot x={560} y={200} />
        <R x={560} y={245} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[560, 289], [560, 293]]} />
        <Gnd x={560} y={293} />
        <Txt x={590} y={190} size={14} bold italic>v_o</Txt>
        <Txt x={542} y={190} size={12} bold>+</Txt>
        <Txt x={564} y={286} size={12} bold>−</Txt>
        <Txt x={330} y={52} size={12.5} color={K.teal} bold>OTL：K 点静态 ≈ V_CC/2，C 充当 −V_CC/2</Txt>
      </g>
    </Fig>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'a9-classa': A9ClassA,
  'a9-ocl': A9Ocl,
  'a9-oclab': A9OclAB,
  'a9-otl': A9Otl,
};
