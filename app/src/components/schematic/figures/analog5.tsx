import type { ComponentType } from 'react';
import { Arrow, BJT, C, Dot, Fig, Gnd, K, R, Source, Sym, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

function Diamond({ x, y, r = 24, label, fs = 10 }: { x: number; y: number; r?: number; label: string; fs?: number }) {
  return (
    <g>
      <path
        d={`M${x} ${y - r} L${x + r} ${y} L${x} ${y + r} L${x - r} ${y} Z`}
        fill={K.paper}
        stroke={K.ink}
        strokeWidth={2.2}
      />
      <Txt x={x} y={y + 3.5} size={fs} bold mono>
        {label}
      </Txt>
    </g>
  );
}

/** Clamped sinusoid path for distortion sketches. */
function clampWave(x0: number, x1: number, yc: number, amp: number, clipHi: number, clipLo: number, cycles: number) {
  const pts: string[] = [];
  const n = 180;
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    const ph = (i / n) * cycles * Math.PI * 2;
    const y = Math.max(clipHi, Math.min(clipLo, yc + amp * Math.sin(ph)));
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

/* ================================================================== */
/*  1. NPN / PNP symbols, current distribution, three configurations   */
/* ================================================================== */
export function A5Bjt({ className }: P) {
  return (
    <Frame label="NPN 与 PNP 三极管符号、电流分配关系及三种组态">
      <g className={className}>
        <BJT x={92} y={150} type="npn" />
        <Wire points={[[64, 150], [36, 150]]} />
        <Wire points={[[116, 110], [116, 70]]} />
        <Wire points={[[116, 190], [116, 230]]} />
        <Arrow from={[38, 150]} to={[60, 150]} color={K.acc} width={2} label="i_B" labelOffset={[0, -12]} />
        <Arrow from={[116, 64]} to={[116, 88]} color={K.acc} width={2} label="i_C" labelOffset={[18, -8]} />
        <Arrow from={[116, 196]} to={[116, 222]} color={K.acc} width={2} label="i_E" labelOffset={[18, -2]} />
        <Txt x={92} y={262} size={15} bold>NPN 型</Txt>
        <Txt x={92} y={282} size={11} color={K.muted}>电流流入：i_B、i_C</Txt>

        <BJT x={238} y={150} type="pnp" />
        <Wire points={[[210, 150], [180, 150]]} />
        <Wire points={[[262, 110], [262, 70]]} />
        <Wire points={[[262, 190], [262, 230]]} />
        <Arrow from={[208, 150]} to={[184, 150]} color={K.acc} width={2} label="i_B" labelOffset={[0, -12]} />
        <Arrow from={[262, 90]} to={[262, 68]} color={K.acc} width={2} label="i_C" labelOffset={[18, -6]} />
        <Arrow from={[262, 228]} to={[262, 200]} color={K.acc} width={2} label="i_E" labelOffset={[18, -2]} />
        <Txt x={238} y={262} size={15} bold>PNP 型</Txt>
        <Txt x={238} y={282} size={11} color={K.muted}>电流流出：i_B、i_C</Txt>

        <Wire points={[[314, 62], [314, 296]]} color={K.faint} width={1.5} dashed />

        <Txt x={326} y={74} anchor="start" size={14} color={K.teal} bold>电流分配关系</Txt>
        <Txt x={326} y={100} anchor="start" size={15} bold mono>I_E = I_B + I_C</Txt>
        <Txt x={326} y={124} anchor="start" size={13} mono>I_C = I_CN + I_CBO ≈ β I_B</Txt>
        <Txt x={326} y={148} anchor="start" size={13} mono>α = I_CN / I_E ≈ I_C / I_E</Txt>
        <Txt x={326} y={172} anchor="start" size={12.5} mono>β = α / (1 − α)，I_CEO = (1+β) I_CBO</Txt>
        <Txt x={326} y={196} anchor="start" size={13} mono>I_E = (1+β) I_B</Txt>
        <Txt x={326} y={228} anchor="start" size={14} color={K.teal} bold>三种组态</Txt>
        <Txt x={326} y={252} anchor="start" size={12.5} mono>CE：i_C = β i_B　CB：i_C = α i_E</Txt>
        <Txt x={326} y={274} anchor="start" size={12.5} mono>CC：i_E = (1+β) i_B</Txt>
        <Txt x={326} y={298} anchor="start" size={12} color={K.muted} mono>α = 0.9~0.99，β ≫ 1</Txt>

        <Txt x={320} y={328} size={12} color={K.muted}>放大条件：发射结正偏、集电结反偏；发射区掺杂最高、基区很薄、集电区面积大</Txt>
        <Txt x={320} y={348} size={12} color={K.muted}>α、β 只与管子结构尺寸和掺杂浓度有关，与外加电压无关</Txt>
      </g>
    </Frame>
  );
}

/* ================================================================== */
/*  2. Input / output characteristic curves                            */
/* ================================================================== */
export function A5Curves({ className }: P) {
  const outCurves: [number, string][] = [
    [104, '100μA'],
    [126, '80μA'],
    [152, '60μA'],
    [182, '40μA'],
    [214, '20μA'],
  ];
  const ticks: [number, string][] = [
    [356, '0'],
    [418, '3'],
    [478, '6'],
    [538, '9'],
    [600, '12'],
  ];
  return (
    <Frame label="BJT 输入特性曲线与输出特性曲线">
      <g className={className}>
        {/* ---------------- input characteristic ---------------- */}
        <Txt x={182} y={42} size={12.5} bold>输入特性 i_B = f(v_BE)|v_CE=const</Txt>
        <Wire points={[[74, 252], [294, 252]]} width={2} />
        <Wire points={[[74, 252], [74, 64]]} width={2} />
        <path d="M286 247 L294 252 L286 257" stroke={K.ink} strokeWidth={2} fill="none" />
        <path d="M69 74 L74 64 L79 74" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={86} y={66} anchor="start" size={12.5} bold italic>i_B</Txt>
        <Txt x={292} y={272} anchor="end" size={12} bold>v_BE / V</Txt>
        <Txt x={64} y={268} size={11} color={K.muted}>O</Txt>
        <path d="M96 252 C122 250 136 192 148 84" stroke={K.acc} strokeWidth={2.6} fill="none" />
        <path d="M128 252 C150 250 164 200 180 84" stroke={K.teal} strokeWidth={2.6} fill="none" />
        <Txt x={144} y={80} anchor="end" size={11.5} color={K.acc} bold mono>v_CE = 0 V</Txt>
        <Txt x={190} y={80} anchor="start" size={11.5} color={K.teal} bold mono>v_CE ≥ 1 V</Txt>
        <Txt x={300} y={104} anchor="end" size={10.5} color={K.muted}>v_CE 增大，曲线右移</Txt>
        <Txt x={184} y={298} size={11.5} color={K.muted}>①死区　②非线性区　③近似线性区</Txt>
        <Txt x={184} y={320} size={11.5} color={K.muted}>硅管 V_BE ≈ 0.7 V，锗管 V_BE ≈ 0.2 V</Txt>

        <Wire points={[[318, 52], [318, 330]]} color={K.faint} width={1.5} dashed />

        {/* ---------------- output characteristic ---------------- */}
        <Txt x={482} y={42} size={12.5} bold>输出特性 i_C = f(v_CE)|i_B=const</Txt>
        <Wire points={[[356, 252], [618, 252]]} width={2} />
        <Wire points={[[356, 252], [356, 62]]} width={2} />
        <path d="M610 247 L618 252 L610 257" stroke={K.ink} strokeWidth={2} fill="none" />
        <path d="M351 72 L356 62 L361 72" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={372} y={62} anchor="start" size={12} bold>i_C / mA</Txt>
        <Txt x={618} y={290} anchor="end" size={12} bold>v_CE / V</Txt>
        {ticks.map(([x, l]) => (
          <Txt key={l} x={x} y={272} size={11} color={K.muted}>{l}</Txt>
        ))}
        {outCurves.map(([y, l]) => (
          <g key={l}>
            <path
              d={`M358 251 Q366 ${y + 18} 372 ${y + 6} Q378 ${y + 1} 386 ${y} L 612 ${y - 8}`}
              stroke={K.ink}
              strokeWidth={2.2}
              fill="none"
            />
            <Txt x={610} y={y - 10} anchor="end" size={10.5} color={K.muted} mono>{l}</Txt>
          </g>
        ))}
        <path d="M358 252 L378 248 L612 240" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <Txt x={610} y={231} anchor="end" size={10.5} color={K.muted} mono>0</Txt>
        <path d="M357 250 C362 196 366 132 376 68" stroke={K.muted} strokeWidth={1.6} strokeDasharray="5 5" fill="none" />
        <Txt x={384} y={86} anchor="start" size={11} color={K.muted} bold>饱和区</Txt>
        <Txt x={460} y={140} anchor="start" size={11} color={K.muted} bold>放大区</Txt>
        <Txt x={476} y={236} anchor="start" size={11} color={K.muted} bold>截止区</Txt>
        <Txt x={480} y={298} size={11.5} color={K.muted}>饱和区 v_CE &lt; 0.7 V（硅管）</Txt>
        <Txt x={480} y={320} size={11.5} color={K.muted}>放大区曲线平行等距，i_C = β i_B</Txt>
      </g>
    </Frame>
  );
}

/* ================================================================== */
/*  3. RC-coupled common-emitter + voltage-divider bias DC path        */
/* ================================================================== */
export function A5Ce({ className }: P) {
  return (
    <Frame label="阻容耦合共射极放大电路与分压式射极偏置电路直流通路">
      <g className={className}>
        {/* ============ left: RC-coupled CE ============ */}
        <Txt x={10} y={30} anchor="start" size={12.5} bold>阻容耦合共射极放大电路</Txt>
        <circle cx={229} cy={42} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={243} y={38} anchor="start" size={12.5} bold>V_CC</Txt>
        <Txt x={243} y={54} anchor="start" size={11} color={K.teal} bold mono>12 V</Txt>
        <Wire points={[[140, 42], [225, 42]]} />
        <Wire points={[[140, 42], [140, 60]]} />
        <R x={140} y={104} rot={90} />
        <Txt x={122} y={96} anchor="end" size={12.5} bold>R_b</Txt>
        <Txt x={122} y={112} anchor="end" size={11} color={K.teal} bold mono>300kΩ</Txt>
        <Wire points={[[140, 148], [140, 170]]} />
        <Dot x={140} y={170} />
        <Wire points={[[140, 170], [175, 170]]} />
        <Txt x={178} y={160} size={11} color={K.muted} bold>b</Txt>

        <C x={86} y={170} label="C_b1" value="20μF" labelPos="top" />
        <Wire points={[[114, 170], [140, 170]]} />
        <Wire points={[[32, 170], [58, 170]]} />
        <Source x={32} y={230} />
        <Wire points={[[32, 196], [32, 170]]} />
        <Wire points={[[32, 264], [32, 282]]} />
        <Txt x={56} y={238} anchor="start" size={13} bold italic>v_s</Txt>

        <BJT x={205} y={170} type="npn" />
        <Txt x={212} y={160} size={12} bold italic>T</Txt>
        <R x={229} y={98} rot={90} />
        <Txt x={212} y={92} anchor="end" size={12.5} bold>R_c</Txt>
        <Txt x={212} y={108} anchor="end" size={11} color={K.teal} bold mono>4kΩ</Txt>
        <Wire points={[[229, 42], [229, 54]]} />
        <Dot x={229} y={130} />
        <C x={264} y={130} label="C_b2" value="20μF" labelPos="top" />
        <Wire points={[[229, 130], [236, 130]]} />
        <Wire points={[[292, 130], [304, 130]]} />
        <Wire points={[[304, 130], [304, 142]]} />
        <R x={304} y={186} rot={90} />
        <Txt x={282} y={186} anchor="end" size={12.5} bold>R_L</Txt>
        <Txt x={282} y={200} anchor="end" size={11} color={K.teal} bold mono>4kΩ</Txt>
        <Wire points={[[304, 230], [304, 282]]} />
        <Wire points={[[32, 282], [304, 282]]} />
        <Gnd x={304} y={282} />
        <Txt x={318} y={170} anchor="start" size={13} bold italic>v_o</Txt>

        <Txt x={168} y={322} size={11.2} color={K.teal} bold mono>I_BQ = (V_BB − V_BEQ)/R_b，I_CQ = β I_BQ</Txt>
        <Txt x={168} y={338} size={11.2} color={K.teal} bold mono>V_CEQ = V_CC − I_CQ R_c</Txt>
        <Txt x={168} y={354} size={11} color={K.muted}>硅管 V_BE ≈ 0.7 V，锗管 V_BE ≈ 0.2 V</Txt>

        {/* ============ right: voltage-divider bias DC path ============ */}
        <Txt x={336} y={30} anchor="start" size={12.5} bold>分压式射极偏置电路（直流通路）</Txt>
        <circle cx={500} cy={36} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[500, 36], [500, 44]]} />
        <Txt x={514} y={38} anchor="start" size={12.5} bold>V_CC</Txt>
        <Wire points={[[408, 44], [540, 44]]} />
        <Wire points={[[408, 44], [408, 54]]} />
        <R x={408} y={98} rot={90} />
        <Txt x={392} y={92} anchor="end" size={12} bold>R_b1</Txt>
        <Txt x={420} y={88} anchor="start" size={11} color={K.teal} bold mono>I_1</Txt>
        <Wire points={[[408, 142], [408, 154]]} />
        <Dot x={408} y={154} />
        <Wire points={[[408, 154], [408, 172]]} />
        <R x={408} y={216} rot={90} />
        <Txt x={392} y={210} anchor="end" size={12} bold>R_b2</Txt>
        <Txt x={420} y={226} anchor="start" size={11} color={K.teal} bold mono>I_2</Txt>
        <Wire points={[[408, 260], [408, 282]]} />
        <Txt x={414} y={146} anchor="start" size={11} color={K.teal} bold mono>V_B</Txt>
        <Txt x={428} y={172} anchor="start" size={11} color={K.teal} bold mono>I_BQ</Txt>
        <Wire points={[[408, 154], [470, 154]]} />
        <BJT x={500} y={154} type="npn" />
        <Txt x={506} y={142} anchor="start" size={12} bold italic>T</Txt>

        <R x={540} y={88} rot={90} />
        <Txt x={556} y={84} anchor="start" size={12} bold>R_c</Txt>
        <Txt x={516} y={104} anchor="end" size={11} color={K.teal} bold mono>I_CQ</Txt>
        <Wire points={[[540, 132], [540, 114]]} />
        <Wire points={[[524, 114], [540, 114]]} />
        <Dot x={540} y={114} />

        <Dot x={524} y={194} />
        <R x={524} y={238} rot={90} />
        <Txt x={508} y={234} anchor="end" size={12} bold>R_e</Txt>
        <Txt x={508} y={258} anchor="end" size={11} color={K.teal} bold mono>I_EQ</Txt>
        <Txt x={538} y={212} anchor="start" size={11} color={K.teal} bold mono>V_E</Txt>
        <Wire points={[[408, 282], [524, 282]]} />
        <Gnd x={470} y={282} />

        <Txt x={476} y={322} size={11.2} color={K.teal} bold mono>V_B ≈ R_b2/(R_b1+R_b2) · V_CC</Txt>
        <Txt x={476} y={338} size={11.2} color={K.teal} bold mono>I_CQ ≈ I_EQ = (V_B − V_BEQ)/R_e</Txt>
        <Txt x={476} y={354} size={11.2} color={K.teal} bold mono>V_CEQ ≈ V_CC − I_CQ(R_c + R_e)</Txt>
      </g>
    </Frame>
  );
}

/* ================================================================== */
/*  4. Graphical Q point, AC/DC load lines and distortion              */
/* ================================================================== */
export function A5Qpoint({ className }: P) {
  const curves: [number, string][] = [
    [112, '100μA'],
    [134, '80μA'],
    [158, '60μA'],
    [184, '40μA'],
    [214, '20μA'],
  ];
  return (
    <Frame label="图解法确定静态工作点、交直流负载线与截止、饱和失真">
      <g className={className}>
        {/* graph */}
        <Wire points={[[70, 272], [338, 272]]} width={2} />
        <Wire points={[[70, 272], [70, 62]]} width={2} />
        <path d="M330 267 L338 272 L330 277" stroke={K.ink} strokeWidth={2} fill="none" />
        <path d="M65 72 L70 62 L75 72" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={102} y={58} size={12} bold>i_C / mA</Txt>
        <Txt x={338} y={304} anchor="end" size={12} bold>v_CE / V</Txt>
        <Txt x={60} y={288} size={11} color={K.muted}>O</Txt>
        {curves.map(([y, l]) => (
          <g key={l}>
            <path
              d={`M74 270 Q80 ${y + 14} 86 ${y + 5} Q92 ${y + 1} 100 ${y} L 322 ${y - 8}`}
              stroke={K.ink}
              strokeWidth={2.2}
              fill="none"
            />
            <Txt x={320} y={y - 10} anchor="end" size={10.5} color={K.muted} mono>{l}</Txt>
          </g>
        ))}
        <path d="M72 272 L92 250 L322 242" stroke={K.ink} strokeWidth={2.2} fill="none" />
        <Txt x={320} y={232} anchor="end" size={10.5} color={K.muted} mono>0</Txt>

        {/* DC and AC load lines */}
        <Wire points={[[94, 90], [302, 272]]} color={K.teal} width={2.8} />
        <Wire points={[[138, 76], [250, 272]]} color={K.acc} width={2.8} />
        <Txt x={100} y={82} anchor="start" size={11} color={K.teal} bold mono>V_CC/R_c</Txt>
        <Wire points={[[70, 90], [94, 90]]} color={K.muted} width={1.3} dashed />
        <Wire points={[[70, 184], [200, 184]]} color={K.muted} width={1.4} dashed />
        <Wire points={[[200, 184], [200, 272]]} color={K.muted} width={1.4} dashed />
        <Dot x={200} y={184} color={K.acc} r={4.5} />
        <Txt x={209} y={180} anchor="start" size={14} color={K.acc} bold>Q</Txt>
        <Txt x={62} y={188} anchor="end" size={11.5} color={K.teal} bold mono>I_CQ</Txt>
        <Txt x={200} y={290} size={11.5} color={K.teal} bold mono>V_CEQ</Txt>
        <Txt x={302} y={290} size={11.5} color={K.muted} bold mono>V_CC</Txt>

        <Txt x={24} y={320} anchor="start" size={11.5} color={K.teal} bold>直流负载线 v_CE = V_CC − i_C R_c，斜率 −1/R_c</Txt>
        <Txt x={24} y={340} anchor="start" size={11.5} color={K.acc} bold>交流负载线过 Q 点，斜率 −1/(R_c∥R_L)</Txt>

        <Wire points={[[366, 56], [366, 300]]} color={K.faint} width={1.5} dashed />

        {/* cutoff distortion */}
        <Txt x={500} y={72} size={13} bold>截止失真：Q 点太低</Txt>
        <Txt x={388} y={100} anchor="end" size={12} bold italic>i_C</Txt>
        <path d={clampWave(394, 606, 116, 38, 74, 150, 1.75)} stroke={K.acc} strokeWidth={2.6} fill="none" />
        <Wire points={[[390, 150], [610, 150]]} color={K.muted} width={1.4} dashed />
        <Txt x={614} y={154} anchor="start" size={11} color={K.muted}>ωt</Txt>

        {/* saturation distortion */}
        <Txt x={500} y={202} size={13} bold>饱和失真：Q 点太高</Txt>
        <Txt x={388} y={240} anchor="end" size={12} bold italic>i_C</Txt>
        <path d={clampWave(394, 606, 254, 38, 194, 292, 1.75)} stroke={K.acc} strokeWidth={2.6} fill="none" />
        <Wire points={[[390, 218], [610, 218]]} color={K.muted} width={1.4} dashed />
        <Txt x={614} y={222} anchor="start" size={11} color={K.muted}>ωt</Txt>
        <Txt x={632} y={354} anchor="end" size={11.5} color={K.muted}>Q 点太低 → 截止失真；Q 点太高 → 饱和失真</Txt>
      </g>
    </Frame>
  );
}

/* ================================================================== */
/*  5. H-parameter model and simplified r_be / βi_b model              */
/* ================================================================== */
export function A5Hparam({ className }: P) {
  return (
    <Frame label="BJT 的 H 参数小信号模型与简化习惯模型">
      <g className={className}>
        {/* full H-parameter model */}
        <Txt x={172} y={62} size={13.5} bold>H 参数小信号模型</Txt>
        <circle cx={36} cy={112} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={28} y={104} anchor="end" size={11} bold>b</Txt>
        <Wire points={[[36, 112], [46, 112]]} />
        <R x={90} y={112} />
        <Txt x={90} y={94} size={12.5} bold mono>h_ie</Txt>
        <Wire points={[[134, 112], [170, 112]]} />
        <Wire points={[[170, 112], [170, 152]]} />
        <Diamond x={170} y={176} label="h_re v_ce" fs={9.5} />
        <Wire points={[[170, 200], [170, 252]]} />
        <Wire points={[[170, 112], [290, 112]]} />
        <Dot x={236} y={112} />
        <Dot x={290} y={112} />
        <Wire points={[[236, 112], [236, 152]]} />
        <Diamond x={236} y={176} label="h_fe i_b" fs={10} />
        <Wire points={[[236, 200], [236, 252]]} />
        <path d="M236 206 V224 M231 217 L236 225 L241 217" stroke={K.ink} strokeWidth={1.8} fill="none" />
        <Wire points={[[290, 112], [290, 116]]} />
        <R x={290} y={160} rot={90} />
        <Txt x={304} y={164} anchor="start" size={11} bold mono>1/h_oe</Txt>
        <Wire points={[[290, 204], [290, 252]]} />
        <Wire points={[[290, 112], [306, 112]]} />
        <circle cx={308} cy={112} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={308} y={96} size={11} bold>c</Txt>
        <Wire points={[[36, 252], [290, 252]]} />
        <circle cx={36} cy={252} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={36} y={272} size={11} color={K.muted}>e</Txt>
        <Txt x={56} y={130} size={14} bold>+</Txt>
        <Txt x={56} y={244} size={15} bold>−</Txt>
        <Sym x={62} y={192} main="v" sub="be" size={13} />
        <Txt x={310} y={132} size={13} bold>+</Txt>
        <Txt x={310} y={244} size={14} bold>−</Txt>
        <Txt x={316} y={222} anchor="end" size={12} bold italic>v_ce</Txt>

        <Wire points={[[338, 64], [338, 296]]} color={K.faint} width={1.5} dashed />

        {/* simplified model */}
        <Txt x={492} y={62} size={13.5} bold>简化习惯模型</Txt>
        <circle cx={364} cy={112} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={354} y={104} anchor="end" size={11} bold>b</Txt>
        <Wire points={[[364, 112], [400, 112]]} />
        <Wire points={[[400, 112], [400, 134]]} />
        <R x={400} y={178} rot={90} />
        <Txt x={386} y={174} anchor="end" size={12} bold mono>r_be</Txt>
        <Wire points={[[400, 222], [400, 252]]} />
        <Wire points={[[364, 252], [604, 252]]} />
        <circle cx={364} cy={252} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={364} y={272} size={11} color={K.muted}>e</Txt>
        <Gnd x={470} y={252} />
        <Txt x={380} y={130} size={14} bold>+</Txt>
        <Txt x={380} y={244} size={15} bold>−</Txt>
        <Sym x={380} y={202} main="v" sub="be" size={13} />

        <Dot x={500} y={112} />
        <Wire points={[[500, 112], [606, 112]]} />
        <Wire points={[[500, 112], [500, 154]]} />
        <Diamond x={500} y={178} label="β i_b" fs={11} />
        <Wire points={[[500, 202], [500, 252]]} />
        <path d="M500 208 V226 M495 219 L500 227 L505 219" stroke={K.ink} strokeWidth={1.8} fill="none" />
        <Dot x={500} y={252} />
        <circle cx={606} cy={112} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={606} y={94} size={11} bold>c</Txt>
        <Arrow from={[560, 90]} to={[532, 90]} color={K.acc} width={2} label="i_c" labelOffset={[0, -8]} />
        <Txt x={590} y={132} size={13} bold>+</Txt>
        <Txt x={590} y={244} size={14} bold>−</Txt>
        <Sym x={590} y={186} main="v" sub="ce" size={13} />

        <Txt x={320} y={336} size={12.5} color={K.teal} bold>r_be = h_ie，β ≈ h_fe；r_be ≈ 200 Ω + (1+β)·26 mV / I_EQ(mA)</Txt>
        <Txt x={320} y={354} size={11} color={K.muted}>h_re、h_oe 很小常忽略；H 参数与 Q 点有关，只适合交流小信号分析</Txt>
      </g>
    </Frame>
  );
}

/* ================================================================== */
/*  6. Common-collector (emitter follower) and common-base circuits    */
/* ================================================================== */
export function A5Configs({ className }: P) {
  return (
    <Frame label="共集电极射极输出器与共基极放大电路">
      <g className={className}>
        <Wire points={[[336, 48], [336, 348]]} color={K.faint} width={1.5} dashed />

        {/* ============ common collector ============ */}
        <Txt x={10} y={30} anchor="start" size={12.5} bold>共集电极放大电路（射极输出器）</Txt>
        <circle cx={239} cy={44} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={251} y={46} anchor="start" size={12.5} bold>+V_CC</Txt>
        <Wire points={[[150, 56], [150, 44], [235, 44]]} />
        <Wire points={[[150, 44], [150, 56]]} />
        <R x={150} y={100} rot={90} />
        <Txt x={134} y={96} anchor="end" size={12} bold>R_b</Txt>
        <Wire points={[[150, 144], [150, 170]]} />
        <Dot x={150} y={170} />
        <Wire points={[[150, 170], [185, 170]]} />
        <C x={102} y={170} label="C_b1" value="20μF" labelPos="top" />
        <Wire points={[[130, 170], [150, 170]]} />
        <Wire points={[[30, 170], [74, 170]]} />
        <Source x={30} y={238} label="v_s" labelSide="right" />
        <Wire points={[[30, 204], [30, 170]]} />
        <Wire points={[[30, 272], [30, 308]]} />

        <BJT x={215} y={170} type="npn" />
        <Txt x={196} y={160} size={12} bold italic>T</Txt>
        <Wire points={[[239, 130], [239, 44]]} />
        <Wire points={[[239, 210], [239, 218]]} />
        <Dot x={239} y={224} />
        <R x={239} y={262} rot={90} />
        <Txt x={222} y={262} anchor="end" size={12} bold>R_e</Txt>
        <Wire points={[[239, 306], [239, 308]]} />
        <C x={270} y={224} label="C_b2" labelPos="top" />
        <Wire points={[[239, 224], [242, 224]]} />
        <Wire points={[[298, 224], [310, 224]]} />
        <R x={310} y={264} rot={90} />
        <Txt x={286} y={268} anchor="end" size={12} bold>R_L</Txt>
        <Txt x={302} y={200} anchor="start" size={13} bold italic>v_o</Txt>
        <Wire points={[[30, 308], [312, 308]]} />
        <Wire points={[[310, 304], [310, 308]]} />
        <Gnd x={60} y={308} />
        <Txt x={166} y={342} size={10.4} color={K.teal} bold mono>Av≈1，Ri=R_b∥[r_be+(1+β)R_L′]</Txt>
        <Txt x={166} y={355} size={10.4} color={K.teal} bold mono>Ro=R_e∥(R_s′+r_be)/(1+β)</Txt>

        {/* ============ common base ============ */}
        <Txt x={346} y={30} anchor="start" size={12.5} bold>共基极放大电路</Txt>
        <circle cx={500} cy={44} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={512} y={38} anchor="start" size={12.5} bold>+V_CC</Txt>
        <Wire points={[[426, 44], [540, 44]]} />
        <Wire points={[[426, 44], [426, 56]]} />
        <R x={426} y={100} rot={90} />
        <Txt x={410} y={96} anchor="end" size={12} bold>R_b</Txt>
        <Wire points={[[426, 144], [426, 200]]} />
        <Dot x={426} y={200} />
        <Wire points={[[426, 200], [440, 200]]} />
        <C x={392} y={200} label="C_b" labelPos="top" />
        <Wire points={[[420, 200], [426, 200]]} />
        <Wire points={[[340, 200], [364, 200]]} />
        <Gnd x={340} y={200} />

        <BJT x={470} y={200} type="npn" />
        <Txt x={452} y={190} size={12} bold italic>T</Txt>
        <Wire points={[[494, 160], [540, 160]]} />
        <Dot x={540} y={160} />
        <Wire points={[[540, 44], [540, 58]]} />
        <R x={540} y={102} rot={90} />
        <Txt x={556} y={98} anchor="start" size={12} bold>R_c</Txt>
        <Wire points={[[540, 146], [540, 160]]} />
        <C x={568} y={160} label="C_b2" labelPos="top" />
        <Wire points={[[596, 160], [606, 160]]} />
        <Wire points={[[606, 160], [606, 166]]} />
        <R x={606} y={210} rot={90} />
        <Txt x={590} y={214} anchor="end" size={12} bold>R_L</Txt>
        <Wire points={[[606, 254], [606, 324]]} />
        <Txt x={628} y={148} anchor="end" size={13} bold italic>v_o</Txt>

        <Wire points={[[494, 240], [494, 252]]} />
        <Dot x={494} y={252} />
        <R x={494} y={280} rot={90} />
        <Txt x={510} y={280} anchor="start" size={12} bold>R_e</Txt>
        <C x={452} y={252} label="C_b1" labelPos="bottom" />
        <Wire points={[[480, 252], [494, 252]]} />
        <Wire points={[[402, 252], [424, 252]]} />
        <Source x={366} y={286} label="v_s" labelSide="right" />
        <Wire points={[[366, 252], [402, 252]]} />
        <Wire points={[[366, 320], [366, 324]]} />
        <Wire points={[[348, 324], [606, 324]]} />
        <Gnd x={354} y={324} />
        <Txt x={492} y={342} size={10.4} color={K.teal} bold mono>Av=β(R_c∥R_L)/r_be，Ri=R_e∥r_be/(1+β)</Txt>
        <Txt x={492} y={355} size={10.4} color={K.teal} bold mono>Ro≈R_c</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'a5-bjt': A5Bjt,
  'a5-curves': A5Curves,
  'a5-ce': A5Ce,
  'a5-qpoint': A5Qpoint,
  'a5-hparam': A5Hparam,
  'a5-configs': A5Configs,
};
