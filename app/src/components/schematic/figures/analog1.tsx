import { Block, C, Dot, Fig, Gnd, K, R, Source, Sym, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

export function A1SourceModel({ className }: P) {
  return (
    <Frame label="信号源的戴维南与诺顿等效电路">
      <g className={className}>
        {/* Thevenin */}
        <Source x={95} y={180} kind="v" label="v_s" labelSide="left" />
        <Wire points={[[95, 146], [95, 118], [142, 118]]} />
        <R x={186} y={118} label="R_si" labelPos="top" />
        <Wire points={[[230, 118], [314, 118]]} />
        <Wire points={[[95, 214], [95, 252], [314, 252]]} />
        <circle cx={314} cy={118} r={3.8} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <circle cx={314} cy={252} r={3.8} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={300} y={104} size={13} bold>+</Txt>
        <Txt x={300} y={236} size={14} bold>−</Txt>
        <Txt x={212} y={300} size={14} bold>电压源（戴维南）等效电路</Txt>
        <Txt x={212} y={324} size={12.5} color={K.teal} mono>i_s = v_s / R_si</Txt>

        {/* divider */}
        <path d="M342 182 H372" stroke={K.faint} strokeWidth={2} strokeDasharray="5 5" />

        {/* Norton */}
        <Source x={435} y={180} kind="i" label="i_s" labelSide="left" />
        <Wire points={[[435, 146], [435, 118], [480, 118]]} />
        <R x={524} y={118} label="R_si" labelPos="top" />
        <Wire points={[[568, 118], [612, 118]]} />
        <Wire points={[[612, 118], [612, 252]]} />
        <Wire points={[[435, 214], [435, 252], [612, 252]]} />
        <Wire points={[[612, 118], [636, 118]]} />
        <circle cx={636} cy={118} r={3.8} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <circle cx={636} cy={252} r={3.8} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={552} y={300} size={14} bold>电流源（诺顿）等效电路</Txt>
        <Txt x={552} y={324} size={12.5} color={K.teal} mono>v_s = i_s R_si</Txt>
      </g>
    </Frame>
  );
}

export function A1AmpModel({ className }: P) {
  return (
    <Frame label="电压放大电路双口模型">
      <g className={className}>
        {/* ground rail */}
        <Wire points={[[60, 282], [550, 282]]} />
        <Gnd x={305} y={282} />
        {/* source */}
        <Source x={72} y={196} kind="v" label="v_s" labelSide="left" />
        <Wire points={[[72, 162], [72, 128], [118, 128]]} />
        <R x={162} y={128} label="R_si" labelPos="top" />
        <Wire points={[[206, 128], [256, 128]]} />
        <Wire points={[[72, 230], [72, 282]]} />
        {/* input resistance */}
        <Dot x={256} y={128} />
        <Wire points={[[256, 128], [256, 162]]} />
        <R x={256} y={204} rot={90} label="R_i" labelPos="left" />
        <Wire points={[[256, 246], [256, 282]]} />
        <Txt x={240} y={118} anchor="end" size={14} bold italic>v_i</Txt>
        {/* amplifier block */}
        <Block x={372} y={190} w={150} h={112} title="放大电路" sub="A_vo v_i" fill="#eef4f2" />
        <Wire points={[[256, 128], [282, 128], [282, 166], [297, 166]]} />
        {/* output */}
        <Wire points={[[447, 186], [466, 186]]} />
        <R x={500} y={186} label="R_o" labelPos="top" />
        <Wire points={[[544, 186], [578, 186]]} />
        <Dot x={578} y={186} />
        <Wire points={[[578, 186], [578, 202]]} />
        <R x={578} y={238} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[578, 274], [578, 282]]} />
        <Txt x={566} y={174} anchor="end" size={14} bold italic>v_o</Txt>
        <Txt x={320} y={330} size={13} color={K.teal} bold>A_v = v_o/v_i = A_vo · R_L/(R_o + R_L)</Txt>
        <Txt x={320} y={348} size={12} color={K.muted}>v_i = R_i/(R_si + R_i) · v_s　（R_i ≫ R_si，R_o ≪ R_L）</Txt>
      </g>
    </Frame>
  );
}

export function A1FreqResponse({ className }: P) {
  const x0 = 76;
  const y0 = 286;
  const yTop = 72;
  const x1 = 578;
  const yMid = 116;
  const y3 = 140;
  return (
    <Frame label="幅频响应曲线与通频带">
      <g className={className}>
        <Wire points={[[x0, y0], [x1, y0]]} width={2} />
        <Wire points={[[x0, y0], [x0, 52]]} width={2} />
        <path d={`M${x1 - 8} ${y0 - 5} L${x1} ${y0} L${x1 - 8} ${y0 + 5}`} stroke={K.ink} strokeWidth={2} fill="none" />
        <path d={`M${x0 - 5} 60 L${x0} 50 L${x0 + 5} 60`} stroke={K.ink} strokeWidth={2} fill="none" />
        {/* -3dB dashed */}
        <Wire points={[[x0, y3], [520, y3]]} color={K.muted} width={1.4} dashed />
        <Txt x={x0 - 8} y={y3 + 4} anchor="end" size={11.5} color={K.muted}>−3</Txt>
        <Txt x={x0 - 8} y={y0 + 4} anchor="end" size={11.5} color={K.muted}>0</Txt>
        <Txt x={x0 - 10} y={58} anchor="end" size={12} color={K.muted}>20lg|A_v| / dB</Txt>
        <Txt x={x1 - 6} y={y0 + 28} anchor="end" size={12.5} color={K.muted}>f / Hz（对数刻度）</Txt>
        {/* curve */}
        <path
          d="M100 266 C130 258, 140 140, 172 116 L470 116 C500 116, 516 158, 552 262"
          stroke={K.acc}
          strokeWidth={3}
          fill="none"
        />
        {/* cutoff markers */}
        <Wire points={[[170, y3], [170, y0]]} color={K.teal} width={1.6} dashed />
        <Wire points={[[490, y3], [490, y0]]} color={K.teal} width={1.6} dashed />
        <Dot x={170} y={y3} color={K.teal} />
        <Dot x={490} y={y3} color={K.teal} />
        <Txt x={170} y={y0 + 24} size={13.5} color={K.teal} bold>f_L</Txt>
        <Txt x={490} y={y0 + 24} size={13.5} color={K.teal} bold>f_H</Txt>
        <Txt x={330} y={98} size={13} color={K.acc} bold>中频区（增益基本不变）</Txt>
        <Txt x={124} y={210} size={11.5} color={K.muted}>低频区</Txt>
        <Txt x={532} y={210} size={11.5} color={K.muted}>高频区</Txt>
        {/* bandwidth arrow */}
        <Wire points={[[170, 322], [490, 322]]} color={K.ink} width={2} />
        <path d="M180 316 L170 322 L180 328 M480 316 L490 322 L480 328" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={330} y={346} size={13.5} bold>BW = f_H − f_L ≈ f_H（当 f_H ≫ f_L）</Txt>
        {/* decade ticks */}
        {[120, 220, 320, 420, 520].map((x, i) => (
          <g key={i}>
            <Wire points={[[x, y0], [x, y0 + 6]]} width={1.8} />
            <Txt x={x} y={y0 + 18} size={10.5} color={K.muted}>10^{i + 1}</Txt>
          </g>
        ))}
      </g>
    </Frame>
  );
}
