import { Arrow, C, Dot, Fig, Gnd, K, Label, OpAmp, R, Rail, Source, Sym, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

export function A2Symbol({ className }: P) {
  return (
    <Frame label="运算放大器符号与开环模型">
      <g className={className}>
        <OpAmp x={250} y={180} flip label="A" power={{ plus: '+V', minus: '−V' }} />
        <Wire points={[[110, 162], [214, 162]]} />
        <Wire points={[[110, 198], [214, 198]]} />
        <Wire points={[[288, 180], [430, 180]]} />
        <Dot x={130} y={162} />
        <Dot x={130} y={198} />
        <Sym x={92} y={150} main="v" sub="P" />
        <Txt x={70} y={170} size={15} bold>+</Txt>
        <Sym x={92} y={212} main="v" sub="N" />
        <Txt x={70} y={202} size={16} bold>−</Txt>
        <Dot x={446} y={180} />
        <Sym x={485} y={170} main="v" sub="O" />
        <circle cx={446} cy={180} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={520} y={92} size={12.5} color={K.muted} anchor="start">开环差模增益</Txt>
        <Txt x={520} y={110} size={13.5} color={K.teal} anchor="start" mono bold>A_vo ≥ 10^5</Txt>
        <Txt x={520} y={136} size={12.5} color={K.muted} anchor="start">差模输入电阻</Txt>
        <Txt x={520} y={154} size={13.5} color={K.teal} anchor="start" mono bold>r_i ≥ 10^6 Ω</Txt>
        <Txt x={520} y={180} size={12.5} color={K.muted} anchor="start">输出电阻</Txt>
        <Txt x={520} y={198} size={13.5} color={K.teal} anchor="start" mono bold>r_o ≤ 100 Ω</Txt>
        <Txt x={250} y={302} size={14} color={K.ink} bold>v_O = A_vo (v_P − v_N)</Txt>
        <Txt x={250} y={324} size={12} color={K.muted}>在线性区内成立，输出受 ±V_OM 限制</Txt>
      </g>
    </Frame>
  );
}

export function A2Transfer({ className }: P) {
  const ox = 310;
  const oy = 192;
  const x0 = 112;
  const x1 = 560;
  const yTop = 118;
  const yBot = 262;
  return (
    <Frame label="运算放大器电压传输特性">
      <g className={className}>
        <Wire points={[[x0, oy], [x1, oy]]} width={2} />
        <Wire points={[[ox, yBot], [ox, 48]]} width={2} />
        <path d={`M${x1 - 8} ${oy - 5} L${x1} ${oy} L${x1 - 8} ${oy + 5}`} stroke={K.ink} strokeWidth={2} fill="none" />
        <path d={`M${ox - 5} 56 L${ox} 46 L${ox + 5} 56`} stroke={K.ink} strokeWidth={2} fill="none" />
        <path d={`M${ox - 112} ${yBot} H${ox - 54} L${ox + 58} ${yTop} H${ox + 130}`} stroke={K.acc} strokeWidth={3.2} fill="none" strokeLinejoin="round" />
        <Dot x={ox - 54} y={yBot} color={K.acc} />
        <Dot x={ox + 58} y={yTop} color={K.acc} />
        <Wire points={[[ox - 54, yBot], [ox - 54, oy]]} color={K.faint} width={1.3} dashed />
        <Wire points={[[ox + 58, yTop], [ox + 58, oy]]} color={K.faint} width={1.3} dashed />
        <Txt x={x1 - 10} y={oy + 28} anchor="end" size={14} bold>v_P − v_N / mV</Txt>
        <Txt x={ox + 16} y={64} anchor="start" size={14} bold>v_O / V</Txt>
        <Txt x={ox + 66} y={yTop - 8} anchor="start" size={13} color={K.acc} mono bold>+V_OM</Txt>
        <Txt x={ox - 62} y={yBot + 24} anchor="end" size={13} color={K.acc} mono bold>−V_OM</Txt>
        <Txt x={ox - 66} y={yTop - 10} anchor="end" size={12} color={K.muted}>正饱和</Txt>
        <Txt x={ox + 66} y={yBot + 24} anchor="start" size={12} color={K.muted}>负饱和</Txt>
        <Txt x={ox + 172} y={138} anchor="start" size={13.5} color={K.teal} bold italic>斜率 = A_vo</Txt>
        <Txt x={ox + 198} y={170} anchor="start" size={12.5} color={K.muted}>线性区：</Txt>
        <Txt x={ox + 198} y={188} anchor="start" size={12.5} color={K.muted}>v_O = A_vo(v_P − v_N)</Txt>
        <Txt x={ox - 62} y={300} anchor="end" size={11} color={K.muted}>−V_OM/A_vo</Txt>
        <Txt x={ox + 58} y={300} anchor="start" size={11} color={K.muted}>+V_OM/A_vo</Txt>
      </g>
    </Frame>
  );
}

export function A2NonInv({ className }: P) {
  return (
    <Frame label="同相比例运算电路">
      <g className={className}>
        <OpAmp x={330} y={170} flip label="A" />
        <Source x={92} y={220} label="v_i" />
        <Wire points={[[92, 186], [92, 140], [294, 140], [294, 152]]} />
        <Wire points={[[92, 254], [92, 326], [260, 326]]} />
        <Dot x={140} y={140} />
        <Txt x={140} y={130} size={14} bold italic>v_P</Txt>
        {/* feedback network */}
        <Wire points={[[368, 170], [436, 170], [436, 250], [384, 250]]} />
        <Dot x={436} y={170} />
        <Wire points={[[436, 170], [474, 170]]} />
        <circle cx={474} cy={170} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={514} y={164} main="v" sub="O" />
        <R x={340} y={250} label="R_2" labelPos="top" />
        <Wire points={[[296, 250], [260, 250]]} />
        <Dot x={260} y={250} />
        <Wire points={[[260, 250], [260, 188], [294, 188]]} />
        <Wire points={[[260, 250], [260, 236]]} />
        <R x={260} y={280} rot={90} label="R_1" labelPos="left" />
        <Wire points={[[260, 324], [260, 326]]} />
        <Gnd x={260} y={326} />
        <Txt x={236} y={246} anchor="end" size={14} bold italic>v_N</Txt>
        <Arrow from={[140, 158]} to={[176, 158]} color={K.acc} width={2} label="i_1" labelOffset={[0, -9]} />
        <Arrow from={[300, 232]} to={[334, 232]} color={K.acc} width={2} label="i_2" labelOffset={[0, -9]} />
      </g>
    </Frame>
  );
}

export function A2Follower({ className }: P) {
  return (
    <Frame label="电压跟随器">
      <g className={className}>
        <OpAmp x={330} y={170} flip label="A" />
        <Source x={100} y={215} label="v_i" />
        <Wire points={[[100, 181], [100, 140], [294, 140]]} />
        <Wire points={[[100, 249], [100, 312], [330, 312]]} />
        <Gnd x={330} y={312} />
        <Dot x={170} y={140} />
        <Txt x={170} y={128} size={14} bold italic>v_P = v_i</Txt>
        <Wire points={[[368, 170], [458, 170]]} />
        <Dot x={458} y={170} />
        <Wire points={[[458, 170], [458, 260], [294, 260], [294, 190]]} />
        <Wire points={[[368, 170], [516, 170]]} />
        <circle cx={458} cy={170} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={545} y={176} main="v" sub="O" />
        <Txt x={220} y={252} anchor="end" size={14} bold italic>v_N = v_O</Txt>
        <Txt x={320} y={92} size={15} color={K.teal} bold>A_vf = v_O / v_i ≈ 1</Txt>
        <Txt x={320} y={114} size={12} color={K.muted}>v_O = v_N ≈ v_P = v_i</Txt>
      </g>
    </Frame>
  );
}

export function A2Inverting({ className }: P) {
  return (
    <Frame label="反相比例运算电路">
      <g className={className}>
        <OpAmp x={340} y={190} label="A" />
        {/* input source and R1 to inverting (−) top */}
        <Source x={70} y={238} label="v_i" />
        <Wire points={[[70, 204], [70, 162], [126, 162]]} />
        <R x={170} y={162} label="R_1" labelPos="top" />
        <Wire points={[[214, 162], [304, 162]]} />
        <Dot x={264} y={162} />
        <Txt x={264} y={150} size={14} bold italic>v_N</Txt>
        <Txt x={222} y={138} size={12} color={K.muted}>i_1 = i_2</Txt>
        <Arrow from={[230, 184]} to={[252, 184]} color={K.acc} width={2} label="i_1" labelOffset={[0, 16]} />
        {/* feedback R2 */}
        <Wire points={[[264, 162], [264, 94], [292, 94]]} />
        <R x={336} y={94} label="R_2" labelPos="top" />
        <Wire points={[[380, 94], [466, 94], [466, 190], [378, 190]]} />
        <Dot x={264} y={162} />
        {/* plus input grounded */}
        <Wire points={[[304, 204], [250, 204], [250, 252]]} />
        <Gnd x={250} y={252} />
        <Txt x={232} y={196} anchor="end" size={14} bold italic>v_P</Txt>
        <Txt x={96} y={310} size={13} color={K.muted}>v_P = 0（虚地）</Txt>
        {/* output */}
        <Wire points={[[378, 190], [508, 190]]} />
        <Dot x={466} y={190} />
        <circle cx={508} cy={190} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={545} y={196} main="v" sub="O" />
        <Arrow from={[462, 118]} to={[440, 118]} color={K.acc} width={2} label="i_2" labelOffset={[0, -10]} />
      </g>
    </Frame>
  );
}

export function A2Difference({ className }: P) {
  return (
    <Frame label="求差（减法）运算电路">
      <g className={className}>
        <OpAmp x={370} y={190} flip label="A" />
        {/* non-inverting top: v_i2 → R2 → P, R3 to ground */}
        <circle cx={58} cy={126} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[58, 126], [82, 126]]} />
        <R x={126} y={126} label="R_2" labelPos="top" />
        <Wire points={[[170, 126], [278, 126]]} />
        <Dot x={278} y={126} />
        <Wire points={[[278, 126], [278, 172], [334, 172]]} />
        <Txt x={268} y={112} size={14} bold italic>P</Txt>
        <Txt x={322} y={150} size={12} color={K.muted} italic>v_P</Txt>
        <Wire points={[[278, 126], [310, 126]]} />
        <R x={354} y={126} label="R_3" labelPos="top" />
        <Wire points={[[398, 126], [462, 126], [462, 142]]} />
        <Gnd x={462} y={142} />
        <Sym x={34} y={124} main="v" sub="i2" size={14} />
        <Txt x={72} y={114} size={11} color={K.muted}>+</Txt>
        {/* inverting bottom: v_i1 → R1 → N, R4 feedback */}
        <circle cx={58} cy={272} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[58, 272], [82, 272]]} />
        <R x={126} y={272} label="R_1" labelPos="bottom" />
        <Wire points={[[170, 272], [278, 272]]} />
        <Dot x={278} y={272} />
        <Wire points={[[278, 272], [278, 208], [334, 208]]} />
        <Txt x={268} y={300} size={14} bold italic>N</Txt>
        <Txt x={316} y={236} size={12} color={K.muted} italic>v_N</Txt>
        <R x={376} y={272} label="R_4" labelPos="bottom" />
        <Wire points={[[278, 272], [332, 272]]} />
        <Wire points={[[420, 272], [520, 272], [520, 190], [408, 190]]} />
        <Sym x={30} y={270} main="v" sub="i1" size={14} />
        <Txt x={72} y={264} size={12} color={K.muted}>−</Txt>
        {/* arrows */}
        <Arrow from={[88, 142]} to={[112, 142]} color={K.acc} width={1.8} label="i_2" labelOffset={[0, 14]} />
        <Arrow from={[88, 256]} to={[112, 256]} color={K.acc} width={1.8} label="i_1" labelOffset={[0, -8]} />
        {/* output */}
        <Wire points={[[408, 190], [556, 190]]} />
        <Dot x={520} y={190} />
        <circle cx={556} cy={190} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={590} y={196} main="v" sub="O" />
        <Txt x={330} y={342} size={13} color={K.teal} bold>R_4 = R_3, R_1 = R_2 时：v_O = (R_4/R_1)(v_i2 − v_i1)</Txt>
      </g>
    </Frame>
  );
}

export function A2Instrumentation({ className }: P) {
  return (
    <Frame label="三运放仪用放大器">
      <g className={className}>
        {/* input buffers */}
        <OpAmp x={250} y={100} flip label="A_1" />
        <OpAmp x={250} y={235} label="A_2" />
        <OpAmp x={486} y={165} label="A_3" />
        {/* v1 -> A1 + top */}
        <circle cx={56} cy={82} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[56, 82], [90, 82], [90, 82], [214, 82]]} />
        <Sym x={34} y={80} main="v" sub="1" size={14} />
        <Txt x={104} y={72} size={12} color={K.muted}>+</Txt>
        {/* v2 -> A2 + bottom */}
        <circle cx={56} cy={253} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[56, 253], [90, 253], [90, 253], [214, 253]]} />
        <Sym x={34} y={251} main="v" sub="2" size={14} />
        <Txt x={104} y={270} size={12} color={K.muted}>−</Txt>
        {/* R1 between the two inverting inputs */}
        <Wire points={[[214, 118], [170, 118], [170, 123]]} />
        <R x={170} y={168} rot={90} label="R_1" labelPos="left" />
        <Wire points={[[170, 213], [170, 217], [214, 217]]} />
        <Dot x={170} y={118} />
        <Dot x={170} y={217} />
        {/* A1 feedback R2 */}
        <Wire points={[[170, 118], [170, 62], [204, 62]]} />
        <R x={250} y={62} label="R_2" labelPos="top" />
        <Wire points={[[296, 62], [320, 62], [320, 100]]} />
        <Dot x={320} y={100} />
        <Dot x={170} y={118} />
        <Sym x={338} y={94} main="v" sub="3" size={14} />
        {/* A2 feedback R2 */}
        <Wire points={[[170, 217], [170, 290], [204, 290]]} />
        <R x={250} y={290} label="R_2" labelPos="bottom" />
        <Wire points={[[296, 290], [320, 290], [320, 235]]} />
        <Dot x={320} y={235} />
        <Dot x={170} y={217} />
        <Sym x={338} y={240} main="v" sub="4" size={14} />
        {/* outputs of A1/A2 */}
        <Wire points={[[288, 100], [336, 100]]} />
        <Wire points={[[288, 235], [336, 235]]} />
        {/* top R3 to A3 inverting */}
        <R x={380} y={100} label="R_3" labelPos="top" />
        <Wire points={[[336, 100], [424, 100], [440, 100], [440, 147], [450, 147]]} />
        <Dot x={440} y={100} />
        {/* bottom R3 to A3 non-inverting */}
        <R x={380} y={235} label="R_3" labelPos="bottom" />
        <Wire points={[[336, 235], [424, 235], [440, 235], [440, 183], [450, 183]]} />
        <Dot x={440} y={235} />
        {/* A3 feedback R4 */}
        <Wire points={[[440, 100], [440, 56], [452, 56]]} />
        <R x={498} y={56} label="R_4" labelPos="top" />
        <Wire points={[[544, 56], [576, 56], [576, 165], [524, 165]]} />
        <Dot x={576} y={165} />
        {/* R4 from non-inverting input to ground */}
        <Wire points={[[440, 235], [440, 244]]} />
        <R x={440} y={288} rot={90} label="R_4" labelPos="right" />
        <Wire points={[[440, 332], [440, 338]]} />
        <Gnd x={440} y={338} />
        {/* output */}
        <Wire points={[[524, 165], [594, 165]]} />
        <circle cx={594} cy={165} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={616} y={160} main="v" sub="O" size={14} />
        <Txt x={150} y={152} anchor="end" size={11} color={K.muted}>i_n = 0</Txt>
        <Txt x={150} y={166} anchor="end" size={11.5} color={K.acc} bold>v_R1 = v_1 − v_2</Txt>
      </g>
    </Frame>
  );
}

export function A2Summing({ className }: P) {
  return (
    <Frame label="反相加法（求和）运算电路">
      <g className={className}>
        <OpAmp x={350} y={180} label="A" />
        {/* inputs */}
        <circle cx={48} cy={116} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[48, 116], [72, 116]]} />
        <R x={114} y={116} label="R_1" labelPos="top" />
        <Wire points={[[156, 116], [236, 116], [236, 162], [314, 162]]} />
        <circle cx={48} cy={234} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[48, 234], [72, 234]]} />
        <R x={114} y={234} label="R_2" labelPos="top" />
        <Wire points={[[156, 234], [236, 234], [236, 162]]} />
        <Dot x={236} y={162} />
        <Dot x={236} y={116} />
        <Dot x={236} y={234} />
        <Sym x={26} y={114} main="v" sub="i1" size={14} />
        <Sym x={26} y={232} main="v" sub="i2" size={14} />
        {/* feedback R3 */}
        <Wire points={[[236, 162], [236, 74], [266, 74]]} />
        <R x={310} y={74} label="R_3" labelPos="top" />
        <Wire points={[[354, 74], [470, 74], [470, 180], [388, 180]]} />
        {/* plus grounded */}
        <Wire points={[[314, 198], [256, 198], [256, 256]]} />
        <Gnd x={256} y={256} />
        <Txt x={262} y={150} anchor="start" size={13} bold italic>N</Txt>
        {/* output */}
        <Wire points={[[388, 180], [526, 180]]} />
        <Dot x={470} y={180} />
        <circle cx={526} cy={180} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={566} y={186} main="v" sub="O" />
        <Txt x={340} y={328} size={13} color={K.teal} bold>−v_O = (R_3/R_1) v_i1 + (R_3/R_2) v_i2</Txt>
        <Txt x={340} y={348} size={11.5} color={K.muted}>R_1 = R_2 = R_3 时：−v_O = v_i1 + v_i2；再接一级反相器可得 v_O = v_i1 + v_i2</Txt>
      </g>
    </Frame>
  );
}

export function A2Integrator({ className }: P) {
  return (
    <Frame label="反相积分运算电路">
      <g className={className}>
        <OpAmp x={340} y={190} label="A" />
        <Source x={68} y={238} label="v_i" />
        <Wire points={[[68, 204], [68, 162], [116, 162]]} />
        <R x={160} y={162} label="R" labelPos="top" />
        <Wire points={[[204, 162], [266, 162]]} />
        <Dot x={266} y={162} />
        <Txt x={266} y={150} size={14} bold italic>v_N</Txt>
        {/* feedback capacitor */}
        <Wire points={[[266, 162], [266, 92], [294, 92]]} />
        <C x={340} y={92} label="C" labelPos="top" />
        <Wire points={[[386, 92], [476, 92], [476, 190], [378, 190]]} />
        {/* plus grounded */}
        <Wire points={[[304, 208], [250, 208], [250, 258]]} />
        <Gnd x={250} y={258} />
        <Txt x={230} y={198} anchor="end" size={14} bold italic>v_P</Txt>
        <Txt x={86} y={316} size={12.5} color={K.muted}>虚地：v_P = v_N = 0，i_1 = i_2</Txt>
        <Wire points={[[378, 190], [512, 190]]} />
        <Dot x={476} y={190} />
        <circle cx={512} cy={190} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={550} y={196} main="v" sub="O" />
        <Arrow from={[232, 182]} to={[256, 182]} color={K.acc} width={2} label="i_1" labelOffset={[0, 16]} />
        <Arrow from={[458, 116]} to={[434, 116]} color={K.acc} width={2} label="i_2" labelOffset={[0, -10]} />
      </g>
    </Frame>
  );
}

export function A2Differentiator({ className }: P) {
  return (
    <Frame label="反相微分运算电路">
      <g className={className}>
        <OpAmp x={340} y={190} label="A" />
        <Source x={68} y={238} label="v_i" />
        <Wire points={[[68, 204], [68, 162], [106, 162]]} />
        <C x={150} y={162} label="C" labelPos="top" />
        <Wire points={[[194, 162], [266, 162]]} />
        <Dot x={266} y={162} />
        <Txt x={266} y={150} size={14} bold italic>v_N</Txt>
        <Wire points={[[266, 162], [266, 92], [292, 92]]} />
        <R x={336} y={92} label="R" labelPos="top" />
        <Wire points={[[380, 92], [476, 92], [476, 190], [378, 190]]} />
        <Wire points={[[304, 208], [250, 208], [250, 258]]} />
        <Gnd x={250} y={258} />
        <Txt x={230} y={198} anchor="end" size={14} bold italic>v_P</Txt>
        <Wire points={[[378, 190], [512, 190]]} />
        <Dot x={476} y={190} />
        <circle cx={512} cy={190} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={550} y={196} main="v" sub="O" />
        <Arrow from={[226, 182]} to={[250, 182]} color={K.acc} width={2} label="i_1" labelOffset={[0, 16]} />
        <Arrow from={[458, 116]} to={[434, 116]} color={K.acc} width={2} label="i_2" labelOffset={[0, -10]} />
        <Txt x={320} y={328} size={13.5} color={K.teal} bold>v_O = −RC · dv_i/dt</Txt>
      </g>
    </Frame>
  );
}
