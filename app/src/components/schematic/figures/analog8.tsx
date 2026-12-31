import type { ComponentType } from 'react';
import { Arrow, Block, Dot, Fig, Gnd, K, OpAmp, R, Source, Txt, Wire } from '../kit';

type P = { className?: string };

const V = '0 0 640 360';

export function A8Block({ className }: P) {
  return (
    <Fig viewBox={V} label="负反馈放大电路方框图与闭环增益">
      <g className={className}>
        <circle cx={150} cy={95} r={20} fill={K.paper} stroke={K.ink} strokeWidth={2.4} />
        <path d="M138 95 H162 M150 83 V107" stroke={K.ink} strokeWidth={2} />
        <Txt x={126} y={79} size={14} bold>+</Txt>
        <Txt x={134} y={132} size={17} bold>−</Txt>
        <Arrow from={[36, 95]} to={[126, 95]} color={K.ink} width={2.4} />
        <Txt x={68} y={82} size={14} bold italic>X_i</Txt>
        <Arrow from={[174, 95]} to={[211, 95]} color={K.ink} width={2.4} />
        <Txt x={193} y={82} size={14} bold italic>X_id</Txt>
        <Block x={300} y={95} w={150} h={68} title="基本放大电路" sub="A" fill="#eef4f2" />
        <Txt x={300} y={148} size={12.5} color={K.muted} mono>A = X_o / X_id</Txt>
        <Arrow from={[379, 95]} to={[520, 95]} color={K.ink} width={2.4} />
        <Dot x={492} y={95} />
        <Txt x={540} y={84} size={14} bold italic>X_o</Txt>
        <Arrow from={[492, 95]} to={[492, 220]} color={K.ink} width={2.4} />
        <Block x={300} y={220} w={146} h={56} title="反馈网络" sub="F" fill="#eef4f2" />
        <Txt x={300} y={268} size={12.5} color={K.muted} mono>F = X_f / X_o</Txt>
        <Arrow from={[492, 220]} to={[375, 220]} color={K.ink} width={2.4} />
        <Arrow from={[229, 220]} to={[150, 220]} color={K.ink} width={2.4} />
        <Arrow from={[150, 220]} to={[150, 119]} color={K.ink} width={2.4} />
        <Txt x={196} y={208} size={14} bold italic>X_f</Txt>
        <Txt x={320} y={298} size={16} color={K.teal} bold>A_f = A / (1 + AF)</Txt>
        <Txt x={320} y={324} size={11.5} color={K.ink}>1+AF&gt;1：一般负反馈　1+AF≫1：深度负反馈 A_f≈1/F</Txt>
        <Txt x={320} y={345} size={11.5} color={K.ink}>1+AF&lt;1：正反馈　1+AF=0：自激振荡</Txt>
      </g>
    </Fig>
  );
}

export function A8CfgVS({ className }: P) {
  return (
    <Fig viewBox={V} label="电压串联负反馈放大电路">
      <g className={className}>
        <OpAmp x={320} y={110} flip size={0.85} />
        <circle cx={48} cy={95} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[48, 95], [289, 95]]} />
        <Txt x={36} y={82} size={14} bold italic>v_i</Txt>
        <Txt x={60} y={84} size={13} bold>+</Txt>
        <Dot x={430} y={110} />
        <Wire points={[[354, 110], [540, 110]]} />
        <Dot x={470} y={110} />
        <Wire points={[[470, 110], [470, 116]]} />
        <R x={470} y={160} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[470, 204], [470, 208]]} />
        <Gnd x={470} y={208} />
        <Txt x={520} y={98} size={14} bold italic>v_o</Txt>
        <Wire points={[[430, 110], [430, 235], [344, 235]]} />
        <R x={300} y={235} label="R_f" labelPos="top" />
        <Wire points={[[256, 235], [180, 235]]} />
        <Dot x={180} y={235} />
        <Wire points={[[180, 235], [180, 125], [289, 125]]} />
        <Txt x={196} y={224} size={14} bold italic>v_f</Txt>
        <Wire points={[[180, 235], [180, 241]]} />
        <R x={180} y={285} rot={90} label="R_1" labelPos="right" />
        <Wire points={[[180, 329], [180, 329]]} />
        <Gnd x={180} y={329} />
        <Txt x={285} y={36} size={14.5} color={K.teal} bold anchor="start">电压串联负反馈</Txt>
        <Txt x={285} y={56} size={12.5} color={K.ink} anchor="start" mono>v_id = v_i − v_f</Txt>
        <Txt x={285} y={74} size={12.5} color={K.muted} anchor="start">稳定 v_o；R_i↑，R_o↓</Txt>
      </g>
    </Fig>
  );
}

export function A8CfgVSh({ className }: P) {
  return (
    <Fig viewBox={V} label="电压并联负反馈放大电路">
      <g className={className}>
        <OpAmp x={330} y={150} size={0.9} />
        <circle cx={48} cy={134} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[48, 134], [106, 134]]} />
        <R x={150} y={134} label="R_1" labelPos="top" />
        <Wire points={[[194, 134], [240, 134], [297, 134]]} />
        <Dot x={240} y={134} />
        <Txt x={34} y={122} size={14} bold italic>v_i</Txt>
        <Txt x={240} y={122} size={13} color={K.muted} anchor="end" mono>v_n</Txt>
        <Wire points={[[240, 134], [240, 70], [296, 70]]} />
        <R x={340} y={70} label="R_f" labelPos="top" />
        <Wire points={[[384, 70], [450, 70], [450, 150]]} />
        <Dot x={450} y={150} />
        <Wire points={[[366, 150], [540, 150]]} />
        <Dot x={475} y={150} />
        <Wire points={[[475, 150], [475, 161]]} />
        <R x={475} y={205} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[475, 249], [475, 253]]} />
        <Gnd x={475} y={253} />
        <Wire points={[[297, 166], [245, 166], [245, 205]]} />
        <Gnd x={245} y={205} />
        <Txt x={524} y={138} size={14} bold italic>v_o</Txt>
        <Txt x={78} y={120} size={12} color={K.acc} bold>i_i</Txt>
        <Txt x={224} y={100} size={12} color={K.acc} bold>i_f</Txt>
        <Txt x={48} y={296} size={14.5} color={K.teal} bold anchor="start">电压并联负反馈</Txt>
        <Txt x={48} y={316} size={12.5} color={K.ink} anchor="start" mono>i_id = i_i − i_f</Txt>
        <Txt x={48} y={336} size={12.5} color={K.muted} anchor="start">稳定 v_o；R_i↓，R_o↓</Txt>
      </g>
    </Fig>
  );
}

export function A8CfgCS({ className }: P) {
  return (
    <Fig viewBox={V} label="电流串联负反馈放大电路">
      <g className={className}>
        <OpAmp x={300} y={110} flip size={0.85} />
        <Wire points={[[55, 171], [55, 95], [86, 95]]} />
        <R x={130} y={95} label="R_s" labelPos="top" />
        <Wire points={[[174, 95], [210, 95], [269, 95]]} />
        <Dot x={210} y={95} />
        <Txt x={210} y={83} size={14} bold italic>v_i</Txt>
        <Source x={55} y={205} label="v_s" labelSide="left" />
        <Wire points={[[55, 239], [55, 268]]} />
        <Gnd x={55} y={268} />
        <Wire points={[[334, 110], [450, 110]]} />
        <Wire points={[[450, 110], [450, 106]]} />
        <R x={450} y={150} rot={90} label="R_L" labelPos="right" />
        <Dot x={450} y={210} />
        <Wire points={[[450, 194], [450, 211]]} />
        <R x={450} y={255} rot={90} label="R_f" labelPos="left" />
        <Wire points={[[450, 299], [450, 302]]} />
        <Gnd x={450} y={302} />
        <Txt x={478} y={136} size={14} bold italic>v_o</Txt>
        <Txt x={372} y={98} size={12.5} color={K.acc} bold>i_o →</Txt>
        <Wire points={[[450, 210], [200, 210], [200, 125], [269, 125]]} />
        <Txt x={212} y={200} size={14} bold italic>v_f</Txt>
        <Txt x={330} y={36} size={14.5} color={K.teal} bold anchor="start">电流串联负反馈</Txt>
        <Txt x={330} y={56} size={12.5} color={K.ink} anchor="start" mono>v_id = v_i − v_f</Txt>
        <Txt x={330} y={74} size={12.5} color={K.muted} anchor="start">稳定 i_o；R_i↑，R_o↑</Txt>
      </g>
    </Fig>
  );
}

export function A8CfgCSh({ className }: P) {
  return (
    <Fig viewBox={V} label="电流并联负反馈放大电路">
      <g className={className}>
        <OpAmp x={310} y={130} size={0.85} />
        <Wire points={[[45, 115], [279, 115]]} />
        <Dot x={205} y={115} />
        <Txt x={222} y={103} size={13} color={K.muted} anchor="end" mono>v_n</Txt>
        <Txt x={152} y={103} size={12} color={K.acc} bold>i_i →</Txt>
        <Wire points={[[50, 161], [50, 115]]} />
        <Source x={50} y={195} kind="i" label="i_s" labelSide="left" />
        <Wire points={[[125, 136], [125, 115]]} />
        <R x={125} y={180} rot={90} label="R_s" labelPos="right" />
        <Wire points={[[125, 224], [125, 245], [50, 245], [50, 229]]} />
        <Dot x={125} y={245} />
        <Gnd x={125} y={245} />
        <Wire points={[[279, 145], [228, 145], [228, 190]]} />
        <Gnd x={228} y={190} />
        <Wire points={[[344, 130], [480, 130]]} />
        <Dot x={480} y={130} />
        <Wire points={[[480, 130], [480, 131]]} />
        <R x={480} y={175} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[480, 219], [480, 235]]} />
        <Dot x={480} y={235} />
        <R x={480} y={279} rot={90} label="R_1" labelPos="right" />
        <Wire points={[[480, 323], [480, 326]]} />
        <Gnd x={480} y={326} />
        <Txt x={502} y={130} size={13} bold>+</Txt>
        <Txt x={502} y={232} size={13} bold>−</Txt>
        <Txt x={542} y={140} size={14} bold italic>v_o</Txt>
        <Wire points={[[205, 115], [205, 235], [296, 235]]} />
        <R x={340} y={235} label="R_f" labelPos="bottom" />
        <Wire points={[[384, 235], [480, 235]]} />
        <Txt x={212} y={224} size={12} color={K.acc} bold>i_f</Txt>
        <Txt x={350} y={36} size={14.5} color={K.teal} bold anchor="start">电流并联负反馈</Txt>
        <Txt x={350} y={56} size={12.5} color={K.ink} anchor="start" mono>i_id = i_i − i_f</Txt>
        <Txt x={350} y={74} size={12.5} color={K.muted} anchor="start">稳定 i_o；R_i↓，R_o↑</Txt>
      </g>
    </Fig>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'a8-block': A8Block,
  'a8-cfg-vs': A8CfgVS,
  'a8-cfg-vsh': A8CfgVSh,
  'a8-cfg-cs': A8CfgCS,
  'a8-cfg-csh': A8CfgCSh,
};
