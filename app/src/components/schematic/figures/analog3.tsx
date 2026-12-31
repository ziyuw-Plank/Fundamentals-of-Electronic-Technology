import type { ComponentType } from 'react';
import { Arrow, D, Dot, Fig, Gnd, K, R, Source, Sym, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

/* ------------------------------------------------------------------ */
/*  Diode / PN-junction I-V characteristic                             */
/* ------------------------------------------------------------------ */
export function A3DiodeIv({ className }: P) {
  return (
    <Frame label="PN 结二极管的伏安特性">
      <g className={className}>
        {/* symbol */}
        <D x={135} y={100} kind="diode" />
        <Wire points={[[65, 100], [105, 100]]} />
        <Wire points={[[165, 100], [215, 100]]} />
        <circle cx={65} cy={100} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={215} cy={100} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={50} y={105} size={13} bold italic>a</Txt>
        <Txt x={230} y={105} size={13} bold italic>k</Txt>
        <Txt x={112} y={80} size={13} bold>+</Txt>
        <Txt x={158} y={80} size={13} bold>−</Txt>
        <Sym x={135} y={70} main="v" sub="D" size={13} />
        <Arrow from={[105, 132]} to={[165, 132]} color={K.acc} width={2} label="i_D" labelOffset={[0, 16]} />

        {/* I-V axes */}
        <Wire points={[[70, 260], [600, 260]]} width={2} />
        <Wire points={[[300, 332], [300, 190]]} width={2} />
        <path d="M592 255 L600 260 L592 265" stroke={K.ink} strokeWidth={2} fill="none" />
        <path d="M295 198 L300 190 L305 198" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={584} y={282} anchor="end" size={12} bold>v_D / V</Txt>
        <Txt x={310} y={197} anchor="start" size={12} bold>i_D / mA</Txt>
        <Txt x={292} y={278} size={11.5} color={K.muted}>O</Txt>

        {/* forward curve */}
        <path
          d="M300 260 L355 259 C390 258 398 250 404 236 C410 220 412 202 416 192"
          stroke={K.acc}
          strokeWidth={2.8}
          fill="none"
        />
        {/* reverse curve */}
        <path
          d="M300 260 L190 262 C165 263 152 286 144 326"
          stroke={K.acc}
          strokeWidth={2.8}
          fill="none"
        />
        <Wire points={[[144, 260], [144, 328]]} color={K.muted} width={1.4} dashed />
        <Txt x={144} y={346} size={11} color={K.muted}>V_BR</Txt>
        <Txt x={462} y={220} size={12} color={K.acc} bold>正向特性</Txt>
        <Txt x={205} y={222} size={12} color={K.acc} bold>反向特性</Txt>
        <Txt x={372} y={252} size={10.5} color={K.muted}>死区 V_th</Txt>

        <Txt x={432} y={300} anchor="start" size={13} color={K.teal} bold mono>
          i_D = I_S (e^(v_D/V_T) − 1)
        </Txt>
        <Txt x={432} y={322} anchor="start" size={11} color={K.muted}>
          V_T = kT/q ≈ 26 mV（T = 300 K）
        </Txt>
        <Txt x={432} y={342} anchor="start" size={11} color={K.muted}>
          反偏：i_D ≈ −I_S（反向饱和电流）
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Equivalent models: ideal, constant drop, piecewise, small-signal   */
/* ------------------------------------------------------------------ */
export function A3Models({ className }: P) {
  const cols = [80, 240, 400, 560];
  const head = ['理想模型', '恒压降模型', '折线模型', '小信号模型'];
  return (
    <Frame label="二极管简化模型与小信号模型">
      <g className={className}>
        {cols.map((x, i) => (
          <Txt key={i} x={x} y={40} size={12.5} color={K.teal} bold>
            {head[i]}
          </Txt>
        ))}

        <D x={80} y={105} kind="diode" />
        <D x={240} y={105} kind="diode" />
        <D x={400} y={105} kind="diode" />
        <R x={560} y={105} label="r_d" labelPos="top" />

        <Txt x={80} y={160} size={10.5}>导通：i_D &gt; 0, v_D = 0</Txt>
        <Txt x={80} y={178} size={10.5}>截止：v_D &lt; 0, i_D = 0</Txt>

        <Txt x={240} y={160} size={10.5}>导通：V_D = 0.7 V</Txt>
        <Txt x={240} y={178} size={10.5}>（硅二极管典型值）</Txt>
        <Txt x={240} y={194} size={10.5} color={K.muted}>截止：i_D = 0</Txt>

        <Txt x={400} y={160} size={10.5}>V_th = 0.5 V（硅典型值）</Txt>
        <Txt x={400} y={178} size={10.5}>r_D（例 0.2 kΩ）</Txt>
        <Txt x={400} y={194} size={10.5} color={K.muted}>V_D = V_th + I_D r_D</Txt>

        <Txt x={560} y={160} size={10.5}>Δv_D = r_d Δi_D</Txt>
        <Txt x={560} y={178} size={10.5}>Q 点附近线性化</Txt>
        <Txt x={560} y={194} size={10.5} color={K.muted}>正向偏置且 v_D ≫ V_T</Txt>

        <rect x={20} y={212} width={600} height={124} rx={10} fill="#eef4f2" stroke={K.faint} strokeWidth={1.5} />
        <Txt x={40} y={240} anchor="start" size={12.5} bold mono>
          i_D = I_S (e^(v_D/V_T) − 1) ≈ I_S e^(v_D/V_T)   (v_D ≫ V_T)
        </Txt>
        <Txt x={40} y={266} anchor="start" size={12.5} color={K.teal} bold mono>
          r_d = V_T / I_D = 26 mV / I_D(mA)
        </Txt>
        <Txt x={40} y={292} anchor="start" size={12}>
          折线模型：V_D = V_th + I_D r_D；恒压降模型：硅管取 V_D = 0.7 V
        </Txt>
        <Txt x={40} y={318} anchor="start" size={11} color={K.muted}>
          理想 / 恒压降 / 折线模型用于大信号分析；小信号模型用于静态工作点 Q 附近的小变化量
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Zener regulator                                                    */
/* ------------------------------------------------------------------ */
export function A3Zener({ className }: P) {
  return (
    <Frame label="齐纳二极管稳压电路">
      <g className={className}>
        {/* input */}
        <circle cx={90} cy={120} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={90} cy={250} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={58} y={190} main="V" sub="I" size={14} />
        <Txt x={82} y={110} size={13} bold>+</Txt>
        <Txt x={82} y={270} size={13} bold>−</Txt>
        <Wire points={[[90, 120], [141, 120]]} />
        <R x={185} y={120} label="R" labelPos="top" />
        <Wire points={[[229, 120], [300, 120]]} />
        <Dot x={300} y={120} />
        <Wire points={[[300, 120], [430, 120]]} />
        <Dot x={430} y={120} />
        <Wire points={[[430, 120], [430, 141]]} />
        <R x={430} y={185} rot={90} label="R_L" labelPos="right" />
        <Wire points={[[430, 229], [430, 250]]} />
        <Dot x={430} y={250} />

        {/* zener branch */}
        <Wire points={[[300, 120], [300, 155]]} />
        <D x={300} y={185} rot={270} kind="zener" />
        <Txt x={268} y={190} anchor="end" size={13} bold>D_Z</Txt>
        <Wire points={[[300, 215], [300, 250]]} />

        {/* bottom rail and output */}
        <Wire points={[[90, 250], [520, 250]]} />
        <Wire points={[[430, 120], [520, 120]]} />
        <circle cx={520} cy={120} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={520} cy={250} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={512} y={110} size={13} bold>+</Txt>
        <Txt x={512} y={270} size={13} bold>−</Txt>
        <Sym x={550} y={190} main="V" sub="O" size={14} />

        <Arrow from={[246, 98]} to={[278, 98]} color={K.acc} width={2} label="I_R" labelOffset={[0, -7]} />
        <Arrow from={[328, 162]} to={[328, 194]} color={K.acc} width={2} label="I_Z" labelOffset={[17, 0]} />
        <Arrow from={[462, 102]} to={[492, 102]} color={K.acc} width={2} label="I_O" labelOffset={[0, -7]} />

        {/* conditions */}
        <rect x={360} y={270} width={250} height={30} rx={6} fill="#eaf6ef" stroke="#8fceb0" strokeWidth={1.5} />
        <Txt x={485} y={290} size={13.5} color={K.teal} bold mono>
          I_Z(min) ≤ I_Z ≤ I_Z(max)
        </Txt>
        <Txt x={40} y={292} anchor="start" size={12} bold>
          正常稳压：V_O = V_Z（D_Z 反向电击穿）
        </Txt>
        <Txt x={40} y={316} anchor="start" size={12} bold>
          I_R = I_Z + I_O，R = (V_I − V_Z) / I_R
        </Txt>
        <Txt x={40} y={338} anchor="start" size={10.5} color={K.muted}>
          R_max = (V_I(min) − V_Z) / (I_Z(min) + I_O(max))
        </Txt>
        <Txt x={40} y={354} anchor="start" size={10.5} color={K.muted}>
          R_min = (V_I(max) − V_Z) / (I_Z(max) + I_O(min))
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Special diodes                                                     */
/* ------------------------------------------------------------------ */
export function A3Special({ className }: P) {
  const row1 = [
    { x: 80, kind: 'zener' as const, name: '齐纳二极管', use: '反向击穿稳压、基准电压' },
    { x: 240, kind: 'varactor' as const, name: '变容二极管', use: '反压控制结电容（调谐、变频）' },
    { x: 400, kind: 'schottky' as const, name: '肖特基二极管', use: '金属-半导体结，压降低、速度快' },
    { x: 560, kind: 'photodiode' as const, name: '光电二极管', use: '光照产生光电流（光→电）' },
  ];
  const row2 = [
    { x: 160, kind: 'led' as const, name: '发光二极管 LED', use: '正向电流发光（电→光）' },
    { x: 320, kind: 'laser' as const, name: '激光二极管', use: '有源层受激辐射输出激光' },
    { x: 480, kind: 'solar' as const, name: '太阳能电池', use: '光生电流经内电场输出电能' },
  ];
  return (
    <Frame label="特殊二极管符号与用途">
      <g className={className}>
        {row1.map((d) => (
          <g key={d.kind}>
            <D x={d.x} y={85} kind={d.kind} />
            <Txt x={d.x} y={140} size={12.5} color={K.teal} bold>
              {d.name}
            </Txt>
            <Txt x={d.x} y={157} size={9.8} color={K.muted}>
              {d.use}
            </Txt>
          </g>
        ))}
        {row2.map((d) => (
          <g key={d.kind}>
            <D x={d.x} y={222} kind={d.kind} />
            <Txt x={d.x} y={277} size={12.5} color={K.teal} bold>
              {d.name}
            </Txt>
            <Txt x={d.x} y={294} size={10} color={K.muted}>
              {d.use}
            </Txt>
          </g>
        ))}
        <Wire points={[[30, 186], [610, 186]]} color={K.faint} width={1.4} dashed />
        <Txt x={320} y={332} size={10.5} color={K.muted}>
          齐纳：利用反向击穿；变容：利用势垒电容随反偏电压变化；肖特基：正向压降低、响应快
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Limiting / clamping circuit example                                */
/* ------------------------------------------------------------------ */
export function A3Clamp({ className }: P) {
  return (
    <Frame label="二极管限幅与钳位电路">
      <g className={className}>
        {/* input and series resistor */}
        <Source x={80} y={175} label="v_I" labelSide="left" />
        <Wire points={[[80, 141], [80, 110], [91, 110]]} />
        <R x={135} y={110} label="R" labelPos="top" value="1 kΩ" />
        <Wire points={[[179, 110], [300, 110]]} />
        <Dot x={280} y={110} />

        {/* diode + reference branch */}
        <Wire points={[[280, 110], [280, 135]]} />
        <D x={280} y={165} rot={90} kind="diode" />
        <Txt x={306} y={170} anchor="start" size={12.5} bold>D</Txt>
        <Wire points={[[280, 195], [280, 205]]} />
        <Source x={280} y={239} label="V_REF" value="3 V" labelSide="left" />
        <Wire points={[[280, 273], [280, 300]]} />

        {/* bottom rail and output */}
        <Wire points={[[80, 209], [80, 300], [430, 300]]} />
        <Gnd x={80} y={300} />
        <Wire points={[[300, 110], [430, 110]]} />
        <circle cx={430} cy={110} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={430} cy={300} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={420} y={98} size={13} bold>+</Txt>
        <Txt x={420} y={318} size={13} bold>−</Txt>
        <Sym x={470} y={208} main="v" sub="O" size={15} />

        {/* waveform panel */}
        <Txt x={565} y={58} size={12.5} color={K.teal} bold>v_I = 6 sin ωt V</Txt>
        <Txt x={565} y={76} size={11} color={K.muted}>R = 1 kΩ，V_REF = 3 V，硅二极管</Txt>
        <Wire points={[[500, 220], [624, 220]]} width={2} />
        <Wire points={[[506, 290], [506, 110]]} width={2} />
        <Txt x={500} y={110} anchor="end" size={11} bold>v/V</Txt>
        <Txt x={626} y={236} anchor="end" size={11} color={K.muted}>ωt</Txt>
        {/* reference levels */}
        <Wire points={[[502, 183], [624, 183]]} color={K.muted} width={1.3} dashed />
        <Wire points={[[502, 190], [624, 190]]} color={K.muted} width={1.3} dashed />
        <Txt x={500} y={180} anchor="end" size={10} color={K.muted}>3.7</Txt>
        <Txt x={500} y={197} anchor="end" size={10} color={K.muted}>3</Txt>
        {/* vI dashed */}
        <path
          d="M505 220 C510 140 520 140 525 220 C530 300 540 300 545 220 C550 140 560 140 565 220 C570 300 580 300 585 220 C590 140 600 140 605 220 C610 300 620 300 625 220"
          stroke={K.faint}
          strokeWidth={2}
          fill="none"
          strokeDasharray="4 4"
        />
        {/* vO clipped */}
        <path
          d="M505 220 C507 205 507 184 511 184 L519 184 C523 184 523 205 525 220 C528 245 529 280 535 280 C541 280 542 245 545 220 C547 205 547 184 551 184 L559 184 C563 184 563 205 565 220 C568 245 569 280 575 280 C581 280 582 245 585 220 C587 205 587 184 591 184 L599 184 C603 184 603 205 605 220 C608 245 609 280 615 280 C621 280 622 245 625 220"
          stroke={K.acc}
          strokeWidth={2.8}
          fill="none"
        />
        <Txt x={540} y={168} size={11.5} color={K.acc} bold>v_O</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'a3-diode-iv': A3DiodeIv,
  'a3-models': A3Models,
  'a3-zener': A3Zener,
  'a3-special': A3Special,
  'a3-clamp': A3Clamp,
};
