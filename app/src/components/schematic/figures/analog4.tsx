import type { ComponentType } from 'react';
import { C, Dot, Fig, Gnd, JFET, K, MOS, R, Rail, Sym, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

/* ------------------------------------------------------------------ */
/*  N-channel enhancement MOSFET: cross-section + symbol              */
/* ------------------------------------------------------------------ */
export function A4MosStructure({ className }: P) {
  return (
    <Frame label="N 沟道增强型 MOSFET 剖面图与符号">
      <g className={className}>
        {/* substrate and wells */}
        <rect x={35} y={190} width={300} height={82} fill="#e9e5dc" stroke={K.ink} strokeWidth={2.4} />
        <rect x={62} y={142} width={82} height={64} rx={18} fill="#f3e7a8" stroke={K.ink} strokeWidth={1.6} />
        <rect x={80} y={142} width={54} height={48} rx={6} fill="#f6c6d4" stroke={K.ink} strokeWidth={1.8} />
        <rect x={226} y={142} width={82} height={64} rx={18} fill="#f3e7a8" stroke={K.ink} strokeWidth={1.6} />
        <rect x={236} y={142} width={54} height={48} rx={6} fill="#f6c6d4" stroke={K.ink} strokeWidth={1.8} />
        {/* oxide and contacts */}
        <rect x={48} y={127} width={274} height={14} fill="#bfe7e3" stroke={K.ink} strokeWidth={2} />
        <rect x={86} y={118} width={30} height={30} fill="#8fd0cb" stroke={K.ink} strokeWidth={2} />
        <rect x={264} y={118} width={30} height={30} fill="#8fd0cb" stroke={K.ink} strokeWidth={2} />
        <rect x={145} y={109} width={80} height={10} fill="#8fd0cb" stroke={K.ink} strokeWidth={2} />
        <rect x={120} y={272} width={130} height={9} fill="#8fd0cb" stroke={K.ink} strokeWidth={2} />
        {/* terminals */}
        <Wire points={[[101, 118], [101, 86]]} />
        <Wire points={[[279, 118], [279, 86]]} />
        <Wire points={[[185, 109], [185, 78]]} />
        <Wire points={[[185, 281], [185, 312]]} />
        <circle cx={101} cy={82} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={279} cy={82} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={185} cy={74} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={185} cy={316} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={86} y={70} size={14} bold>s</Txt>
        <Txt x={188} y={62} size={14} bold>g</Txt>
        <Txt x={296} y={70} size={14} bold>d</Txt>
        <Txt x={185} y={336} size={13} bold>B（衬底）</Txt>
        <Txt x={185} y={116} size={11.5} color={K.muted}>SiO_2 绝缘层</Txt>
        <Txt x={185} y={236} size={14} bold>P 型硅衬底</Txt>
        <Txt x={107} y={171} size={14} bold>N^+</Txt>
        <Txt x={263} y={171} size={14} bold>N^+</Txt>
        <Txt x={186} y={264} size={11} color={K.muted}>耗尽层（黄色）</Txt>
        <Txt x={60} y={102} size={12} color={K.teal} bold>铝</Txt>
        <Txt x={302} y={102} size={12} color={K.teal} bold>铝</Txt>
        <Txt x={40} y={350} anchor="start" size={11.5} color={K.muted}>沟道长度 L、宽度 W（通常 W &gt; L），栅氧厚度 t_ox</Txt>

        {/* symbol */}
        <MOS x={500} y={176} channel="n" mode="enh" circle label="" />
        <Wire points={[[472, 176], [440, 176]]} />
        <Wire points={[[522, 136], [522, 110]]} />
        <Wire points={[[522, 216], [522, 242]]} />
        <circle cx={438} cy={176} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={522} cy={106} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={522} cy={246} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={452} y={162} size={14} bold>g</Txt>
        <Txt x={540} y={112} size={14} bold>d</Txt>
        <Txt x={540} y={250} size={14} bold>s</Txt>
        <Txt x={562} y={196} size={14} bold>B</Txt>
        <Txt x={500} y={300} size={13.5} bold color={K.ink}>N 沟道增强型 MOSFET</Txt>
        <Txt x={500} y={322} size={11.5} color={K.muted}>虚线沟道：V_GS = 0 时无导电沟道</Txt>
        <Txt x={500} y={342} size={11.5} color={K.teal} bold>V_GS &gt; V_TN 时形成反型层</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Output characteristics + transfer characteristic                    */
/* ------------------------------------------------------------------ */
export function A4MosCurve({ className }: P) {
  const ox = 66;
  const oy = 286;
  return (
    <Frame label="N 沟道增强型 MOSFET 输出特性与转移特性">
      <g className={className}>
        {/* output axes */}
        <Wire points={[[ox, oy], [334, oy]]} width={2} />
        <Wire points={[[ox, oy], [ox, 66]]} width={2} />
        <path d="M326 281 L334 286 L326 291" stroke={K.ink} strokeWidth={2} fill="none" />
        <path d="M61 74 L66 64 L71 74" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={58} y={60} anchor="end" size={12} color={K.muted}>i_D / mA</Txt>
        <Txt x={324} y={308} anchor="end" size={12} color={K.muted}>v_DS / V</Txt>
        {[0.5, 1, 1.5, 2].map((v, i) => (
          <g key={v}>
            <Txt x={ox - 8} y={oy - 100 * v + 4} anchor="end" size={10.5} color={K.muted}>{v}</Txt>
            <Wire points={[[ox - 4, oy - 100 * v], [ox, oy - 100 * v]]} width={1.5} />
          </g>
        ))}
        {[2.5, 5, 7.5, 10].map((v) => (
          <g key={v}>
            <Txt x={ox + 20.8 * v} y={oy + 18} size={10.5} color={K.muted}>{v}</Txt>
            <Wire points={[[ox + 20.8 * v, oy], [ox + 20.8 * v, oy + 4]]} width={1.5} />
          </g>
        ))}
        {/* dashed pre-pinch-off boundary */}
        <Wire points={[[68, 284], [88, 250], [104, 170], [121, 76]]} color={K.muted} width={1.6} dashed />
        <Txt x={150} y={78} anchor="start" size={10.5} color={K.muted}>预夹断临界点轨迹</Txt>
        <Txt x={156} y={93} anchor="start" size={10.5} color={K.muted}>v_DS = v_GS − V_TN</Txt>
        {/* output curves */}
        <path d="M66 286 Q82 282 88 268 L145 268" stroke={K.ink} strokeWidth={2.2} fill="none" opacity={0.55} />
        <path d="M66 286 Q88 280 96 232 Q101 209 110 206 L180 206" stroke={K.acc} strokeWidth={2.6} fill="none" />
        <path d="M66 286 Q92 276 103 176 Q108 146 122 142 L216 142" stroke={K.acc} strokeWidth={2.6} fill="none" />
        <path d="M66 286 Q96 272 111 104 Q116 74 132 72 L254 72" stroke={K.acc} strokeWidth={2.6} fill="none" />
        <Txt x={152} y={260} size={10.5} color={K.muted}>v_GS = 1.5 V</Txt>
        <Txt x={190} y={197} size={10.5} color={K.acc} bold>2 V</Txt>
        <Txt x={226} y={134} size={10.5} color={K.acc} bold>2.5 V</Txt>
        <Txt x={264} y={64} size={10.5} color={K.acc} bold>3 V</Txt>
        <Txt x={70} y={276} anchor="start" size={10.5} color={K.muted}>截止区</Txt>
        <Txt x={120} y={236} anchor="start" size={10.5} color={K.muted}>可变电阻区</Txt>
        <Txt x={236} y={190} size={11} color={K.teal} bold>饱和区</Txt>
        <Txt x={236} y={204} size={10} color={K.teal}>(放大区)</Txt>
        {/* load line and Q */}
        <Wire points={[[ox, 158], [172, oy]]} color={K.teal} width={1.8} dashed />
        <Dot x={105} y={206} color={K.teal} r={4.2} />
        <Txt x={120} y={192} size={12.5} color={K.teal} bold>Q</Txt>
        <Txt x={190} y={256} size={10.5} color={K.teal}>直流负载线</Txt>
        <Txt x={190} y={270} size={10.5} color={K.teal}>v_DS = V_DD − i_D R_d</Txt>
        <Txt x={196} y={330} size={12} color={K.ink} bold>饱和区：i_D = K_n(v_GS − V_TN)²</Txt>

        {/* transfer axes */}
        <Wire points={[[398, oy], [612, oy]]} width={2} />
        <Wire points={[[398, oy], [398, 66]]} width={2} />
        <path d="M604 281 L612 286 L604 291" stroke={K.ink} strokeWidth={2} fill="none" />
        <path d="M393 74 L398 64 L403 74" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={392} y={60} anchor="end" size={12} color={K.muted}>i_D / mA</Txt>
        <Txt x={606} y={308} anchor="end" size={12} color={K.muted}>v_GS / V</Txt>
        <Txt x={502} y={60} size={12.5} bold>转移特性</Txt>
        {[0.5, 1, 1.5, 2].map((v) => (
          <g key={v}>
            <Txt x={390} y={oy - 100 * v + 4} anchor="end" size={10.5} color={K.muted}>{v}</Txt>
            <Wire points={[[394, oy - 100 * v], [398, oy - 100 * v]]} width={1.5} />
          </g>
        ))}
        {[1, 2, 3, 4].map((v) => (
          <g key={v}>
            <Txt x={398 + 46 * v} y={oy + 18} size={10.5} color={K.muted}>{v}</Txt>
            <Wire points={[[398 + 46 * v, oy], [398 + 46 * v, oy + 4]]} width={1.5} />
          </g>
        ))}
        <Wire points={[[444, 88], [444, oy]]} color={K.muted} width={1.4} dashed />
        <Txt x={444} y={82} size={11} color={K.muted} bold>V_TN</Txt>
        {/* parabola i_D = 0.8 (v_GS - 1)^2 */}
        <path
          d="M444 286 Q456 286 467 266 Q478 246 490 206 Q502 166 513 106 Q523 74 532 66"
          stroke={K.acc}
          strokeWidth={2.8}
          fill="none"
        />
        <Dot x={490} y={206} color={K.teal} r={4.2} />
        <Txt x={506} y={214} anchor="start" size={11} color={K.teal} bold>Q</Txt>
        <Txt x={506} y={228} anchor="start" size={10} color={K.teal}>(2 V, 0.8 mA)</Txt>
        <Txt x={516} y={330} size={12} color={K.teal} bold>在饱和区 i_D 受 v_GS 控制</Txt>
        <Txt x={516} y={346} size={10.5} color={K.muted}>栅极绝缘 → i_G ≈ 0，不谈输入特性</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Common-source amplifier with voltage-divider bias                   */
/* ------------------------------------------------------------------ */
export function A4CsBias({ className }: P) {
  return (
    <Frame label="分压偏置共源放大电路">
      <g className={className}>
        {/* rails */}
        <Wire points={[[190, 46], [382, 46]]} />
        <Wire points={[[190, 292], [455, 292]]} />
        <Rail x={300} y={46} label="V_DD" />
        <Txt x={300} y={322} size={13.5} bold color={K.ink}>−V_SS</Txt>
        <Txt x={330} y={322} anchor="start" size={11.5} color={K.muted}>(V_DD = V_SS = 5 V)</Txt>

        {/* input port and Cb1 */}
        <circle cx={52} cy={166} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[52, 166], [92, 166]]} />
        <C x={120} y={166} label="C_b1" labelPos="top" />
        <Wire points={[[148, 166], [190, 166]]} />
        <Dot x={190} y={166} />
        <Sym x={26} y={162} main="v" sub="i" size={14} />
        <Txt x={48} y={150} size={12} bold>+</Txt>
        <Wire points={[[52, 178], [52, 196]]} />
        <Gnd x={52} y={196} />
        <Txt x={46} y={192} anchor="end" size={12} bold>−</Txt>

        {/* divider Rg1 / Rg2 */}
        <R x={190} y={102} rot={90} label="R_g1" value="150kΩ" labelPos="left" />
        <Wire points={[[190, 58], [190, 46]]} />
        <Wire points={[[190, 146], [190, 166]]} />
        <Wire points={[[190, 166], [190, 184]]} />
        <R x={190} y={228} rot={90} label="R_g2" value="47kΩ" labelPos="left" />
        <Wire points={[[190, 272], [190, 292]]} />
        <Wire points={[[190, 166], [332, 166]]} />

        {/* MOSFET */}
        <MOS x={360} y={166} channel="n" mode="enh" label="T" />
        {/* drain and Rd */}
        <R x={382} y={96} rot={90} label="R_d" value="10kΩ" labelPos="left" />
        <Wire points={[[382, 52], [382, 46]]} />
        <Wire points={[[382, 126], [382, 140]]} />
        <Dot x={382} y={110} />
        <Wire points={[[382, 110], [447, 110]]} />
        <C x={475} y={110} label="C_b2" labelPos="top" />
        <Wire points={[[503, 110], [540, 110]]} />
        <circle cx={544} cy={110} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={572} y={116} main="v" sub="o" size={14} />

        {/* source, Rs and bypass Cs */}
        <Wire points={[[382, 206], [382, 208]]} />
        <Dot x={382} y={220} />
        <R x={382} y={250} rot={90} label="R_s" value="0.5kΩ" labelPos="left" />
        <Wire points={[[382, 206], [382, 220]]} />
        <Wire points={[[382, 294], [382, 292]]} />
        <Wire points={[[382, 220], [455, 220], [455, 224]]} color={K.teal} dashed />
        <C x={455} y={252} rot={90} label="C_s" labelPos="right" />
        <Wire points={[[455, 280], [455, 292]]} color={K.teal} dashed />
        <Txt x={488} y={266} anchor="start" size={10.5} color={K.teal}>旁路电容</Txt>
        <Txt x={488} y={280} anchor="start" size={10} color={K.teal}>中频短路 R_s</Txt>

        <Txt x={320} y={338} size={11.5} color={K.muted}>直流：C_b1、C_b2、C_s 开路；交流：电容短路，V_DD、−V_SS 交流接地</Txt>
        <Txt x={320} y={354} size={11.5} color={K.teal} bold>C_s 断开：A_v = −g_m R_d / (1 + g_m R_s)；C_s 接通：A_v ≈ −g_m R_d</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Small-signal model                                                 */
/* ------------------------------------------------------------------ */
export function A4SmallSignal({ className }: P) {
  return (
    <Frame label="MOSFET 小信号模型">
      <g className={className}>
        <rect x={38} y={76} width={278} height={232} rx={8} stroke={K.muted} strokeWidth={1.4} strokeDasharray="6 5" fill="none" />
        <Txt x={177} y={68} size={13.5} bold>FET 双口网络（纯交流模型）</Txt>

        {/* gate open */}
        <circle cx={58} cy={120} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[58, 120], [165, 120]]} />
        <Txt x={58} y={106} size={14} bold>g</Txt>
        <Txt x={80} y={138} size={13} bold>+</Txt>
        <Txt x={80} y={246} size={13} bold>−</Txt>
        <Sym x={108} y={196} main="v" sub="gs" size={15} />

        {/* source rail and drain */}
        <Wire points={[[58, 250], [278, 250]]} />
        <circle cx={58} cy={250} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={48} y={238} size={14} bold>s</Txt>
        <Wire points={[[165, 120], [258, 120]]} />
        <circle cx={262} cy={120} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={276} y={112} size={14} bold>d</Txt>
        <Wire points={[[165, 120], [165, 152]]} />
        {/* VCCS diamond */}
        <path d="M165 152 L183 185 L165 218 L147 185 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <path d="M165 168 V200 M158 192 L165 201 L172 192" stroke={K.ink} strokeWidth={2} fill="none" />
        <Wire points={[[165, 218], [165, 250]]} />
        <Dot x={165} y={250} />
        <Txt x={200} y={180} anchor="start" size={12.5} color={K.teal} bold>g_m v_gs</Txt>
        <Wire points={[[242, 108], [204, 108]]} color={K.acc} width={2} />
        <path d="M212 102 L203 108 L212 114" stroke={K.acc} strokeWidth={2} fill="none" />
        <Txt x={224} y={98} size={12.5} color={K.acc} bold>i_d</Txt>
        {/* rds */}
        <Wire points={[[228, 120], [228, 142]]} />
        <R x={228} y={186} rot={90} label="r_ds" labelPos="right" />
        <Wire points={[[228, 230], [228, 250]]} />
        <Dot x={228} y={120} />
        <Dot x={228} y={250} />

        {/* notes */}
        <Txt x={330} y={90} anchor="start" size={13.5} bold color={K.ink}>饱和区小信号参数（Q 点处）</Txt>
        <Txt x={330} y={124} anchor="start" size={15} color={K.teal} bold mono>i_d = g_m v_gs</Txt>
        <Txt x={330} y={156} anchor="start" size={13.5} bold mono>g_m = 2K_n(V_GSQ − V_TN)</Txt>
        <Txt x={330} y={186} anchor="start" size={12.5} bold mono>r_ds = 1 / [λK_n(V_GSQ − V_TN)²]</Txt>
        <Txt x={330} y={212} anchor="start" size={13} bold mono>≈ V_A / I_DQ</Txt>
        <Txt x={330} y={240} anchor="start" size={12} color={K.muted}>λ = 0 时 r_ds → ∞（曲线水平）</Txt>
        <Txt x={330} y={268} anchor="start" size={12} color={K.muted}>条件：v_gs ≪ 2(V_GSQ − V_TN)</Txt>
        <Txt x={330} y={294} anchor="start" size={11.5} color={K.muted}>g_m v_gs 为 VCCS，电流方向与 v_gs 关联</Txt>
        <Txt x={330} y={318} anchor="start" size={11.5} color={K.muted}>只适用于交流小信号，不能求静态 Q 点</Txt>
        <Txt x={330} y={340} anchor="start" size={11.5} color={K.muted}>未含结电容，不适用于高频分析</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Source follower + three-configuration comparison                    */
/* ------------------------------------------------------------------ */
export function A4FollowerTable({ className }: P) {
  return (
    <Frame label="共漏极源极跟随器与三种组态比较">
      <g className={className}>
        {/* source follower */}
        <Wire points={[[120, 45], [237, 45]]} />
        <Wire points={[[130, 58], [130, 45]]} />
        <R x={130} y={102} rot={90} label="R_g1" labelPos="left" />
        <Wire points={[[130, 146], [130, 165]]} />
        <Wire points={[[130, 165], [130, 182]]} />
        <Dot x={130} y={165} />
        <R x={130} y={226} rot={90} label="R_g2" labelPos="left" />
        <Wire points={[[130, 270], [130, 305]]} />
        <Wire points={[[120, 305], [237, 305]]} />
        <Gnd x={176} y={305} />
        <Wire points={[[130, 165], [187, 165]]} />
        {/* input */}
        <circle cx={40} cy={165} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[40, 165], [44, 165]]} />
        <C x={68} y={165} label="C_b" labelPos="top" />
        <Wire points={[[96, 165], [130, 165]]} />
        <Sym x={22} y={160} main="v" sub="i" size={13.5} />
        {/* MOSFET: drain to VDD, output at source */}
        <MOS x={215} y={165} channel="n" mode="enh" label="" />
        <Wire points={[[237, 125], [237, 45]]} />
        <Dot x={237} y={45} />
        <Txt x={268} y={40} size={14} bold>V_DD</Txt>
        <Wire points={[[237, 205], [237, 214]]} />
        <Dot x={237} y={216} />
        <R x={237} y={258} rot={90} label="R_s" labelPos="left" />
        <Wire points={[[237, 302], [237, 305]]} />
        <Wire points={[[237, 216], [308, 216]]} />
        <circle cx={312} cy={216} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={330} y={222} main="v" sub="o" size={14} />
        <Txt x={188} y={352} size={12.5} color={K.teal} bold>共漏：栅极输入、源极输出</Txt>

        {/* comparison table */}
        <Txt x={494} y={58} size={13} bold>三种组态动态指标比较</Txt>
        <Wire points={[[352, 74], [632, 74]]} width={1.8} />
        <Txt x={404} y={94} size={12.5} bold>共源</Txt>
        <Txt x={490} y={94} size={12.5} bold>共漏</Txt>
        <Txt x={576} y={94} size={12.5} bold>共栅</Txt>
        <Wire points={[[352, 102], [632, 102]]} width={1.2} />
        <Txt x={368} y={134} anchor="start" size={12} bold>A_v</Txt>
        <Txt x={446} y={122} size={9.8} bold mono>−g_m(r_ds∥R_d)</Txt>
        <Txt x={446} y={146} size={9.5} color={K.muted} mono>r_ds→∞时 −g_m R_d</Txt>
        <Txt x={532} y={122} size={9.5} bold mono>g_m(R_s∥r_ds)/</Txt>
        <Txt x={532} y={136} size={9.5} bold mono>[1+g_m(R_s∥r_ds)]</Txt>
        <Txt x={532} y={150} size={10} color={K.teal} bold>≈ 1（同相）</Txt>
        <Txt x={614} y={128} size={9.8} bold mono>g_m(R_d∥R_L)</Txt>
        <Wire points={[[352, 164], [632, 164]]} width={1.2} />
        <Txt x={368} y={192} anchor="start" size={12} bold>R_i</Txt>
        <Txt x={446} y={196} size={11.5} bold>很高</Txt>
        <Txt x={532} y={196} size={11.5} bold>很高</Txt>
        <Txt x={614} y={196} size={10.5} bold mono>≈ 1/g_m</Txt>
        <Wire points={[[352, 214], [632, 214]]} width={1.2} />
        <Txt x={368} y={254} anchor="start" size={12} bold>R_o</Txt>
        <Txt x={446} y={258} size={10.5} bold mono>≈ R_d</Txt>
        <Txt x={532} y={244} size={9.8} bold mono>R_s∥r_ds</Txt>
        <Txt x={532} y={258} size={9.8} bold mono>∥(1/g_m)</Txt>
        <Txt x={614} y={258} size={10.5} bold mono>≈ R_d</Txt>
        <Wire points={[[352, 278], [632, 278]]} width={1.2} />
        <Txt x={492} y={304} size={11} color={K.muted}>共栅：源极输入、漏极输出</Txt>
        <Txt x={492} y={324} size={11} color={K.muted}>栅极始终不能作输出，漏极只作输出</Txt>
        <Txt x={492} y={346} size={11.5} color={K.teal} bold>跟随器：输出与输入同相，增益 ≤ 1，R_o 小</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  JFET and self-bias common-source amplifier                         */
/* ------------------------------------------------------------------ */
export function A4Jfet({ className }: P) {
  return (
    <Frame label="N 沟道 JFET 与自偏压共源放大电路">
      <g className={className}>
        {/* JFET symbol */}
        <Txt x={112} y={62} size={13.5} bold>N 沟道 JFET</Txt>
        <JFET x={112} y={176} channel="n" />
        <Wire points={[[134, 136], [134, 104]]} />
        <Wire points={[[134, 216], [134, 246]]} />
        <Wire points={[[86, 176], [58, 176]]} />
        <circle cx={134} cy={100} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={134} cy={250} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={54} cy={176} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={152} y={108} size={14} bold>d</Txt>
        <Txt x={152} y={258} size={14} bold>s</Txt>
        <Txt x={40} y={164} size={14} bold>g</Txt>
        <Txt x={112} y={288} size={11.5} color={K.muted}>栅源 PN 结反偏 → i_G ≈ 0</Txt>
        <Txt x={112} y={310} size={11.5} color={K.muted}>v_GS &lt; 0 使耗尽层加宽、沟道变窄</Txt>
        <Txt x={112} y={332} size={11.5} color={K.muted}>沟道夹断时 v_GS = V_P &lt; 0</Txt>
        <Txt x={112} y={352} size={11.5} color={K.teal} bold mono>i_D = I_DSS(1 − v_GS/V_P)²</Txt>

        {/* circuit */}
        <Wire points={[[300, 42], [472, 42]]} />
        <Rail x={386} y={42} label="V_DD" />
        <R x={300} y={120} rot={90} label="R_g1" labelPos="left" />
        <Wire points={[[300, 76], [300, 42]]} />
        <Wire points={[[300, 164], [300, 195]]} />
        <Dot x={300} y={195} />
        <R x={300} y={254} rot={90} label="R_g2" labelPos="left" />
        <Wire points={[[300, 298], [300, 322]]} />
        <R x={358} y={195} label="R_g3" labelPos="top" />
        <Wire points={[[300, 195], [314, 195]]} />
        <Wire points={[[402, 195], [424, 195]]} />
        <Txt x={300} y={212} anchor="end" size={10} color={K.muted}>分压点</Txt>

        <JFET x={450} y={195} channel="n" />
        <R x={472} y={98} rot={90} label="R_d" labelPos="left" />
        <Wire points={[[472, 54], [472, 42]]} />
        <Wire points={[[472, 142], [472, 155]]} />
        <Dot x={472} y={125} />
        <Wire points={[[472, 125], [502, 125]]} />
        <C x={530} y={125} label="C_b2" labelPos="top" />
        <Wire points={[[558, 125], [582, 125]]} />
        <circle cx={586} cy={125} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={610} y={131} main="v" sub="o" size={13.5} />

        <Wire points={[[472, 235], [472, 234]]} />
        <R x={472} y={278} rot={90} label="R_s" labelPos="right" />
        <Wire points={[[472, 322], [472, 322]]} />
        <Wire points={[[300, 322], [472, 322]]} />
        <Gnd x={376} y={322} />

        {/* input path to gate */}
        <Dot x={412} y={195} />
        <Wire points={[[412, 195], [412, 112], [388, 112]]} />
        <C x={360} y={112} label="C_b1" labelPos="top" />
        <Wire points={[[332, 112], [250, 112]]} />
        <circle cx={246} cy={112} r={3.6} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Sym x={222} y={118} main="v" sub="i" size={14} />
        <Txt x={244} y={100} size={12} bold>+</Txt>
        <Txt x={244} y={132} size={12} bold>−</Txt>

        <Txt x={466} y={350} size={11.5} color={K.teal} bold>V_GSQ = R_g2/(R_g1+R_g2)·V_DD − I_DQ R_s</Txt>
        <Txt x={466} y={338} size={10.5} color={K.muted}>R_g3 用于提高输入电阻：R_i = R_g3 + R_g1∥R_g2</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'a4-mos-structure': A4MosStructure,
  'a4-mos-curve': A4MosCurve,
  'a4-cs-bias': A4CsBias,
  'a4-small-signal': A4SmallSignal,
  'a4-follower-table': A4FollowerTable,
  'a4-jfet': A4Jfet,
};
