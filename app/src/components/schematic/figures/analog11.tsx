import type { ComponentType } from 'react';
import { Arrow, BJT, Block, C, D, Dot, Fig, Gnd, K, OpAmp, Rail, Sym, Txt, Transformer, Wire } from '../kit';
import type { DiodeKind } from '../kit';

type P = { className?: string };
type Pt = [number, number];

function Frame({ label, children, viewBox = '0 0 640 360' }: { label: string; children: React.ReactNode; viewBox?: string }) {
  return (
    <Fig viewBox={viewBox} label={label}>
      {children}
    </Fig>
  );
}

function sinePath(x0: number, w: number, base: number, amp: number, cycles: number) {
  const n = cycles * 2;
  const hw = w / n;
  let d = '';
  for (let i = 0; i < n; i++) {
    const xa = x0 + i * hw;
    const xb = xa + hw;
    const s = i % 2 === 0 ? -1 : 1;
    const c = base + s * amp * (4 / 3);
    const k = hw * 0.364;
    d += `${i === 0 ? 'M' : 'L'}${xa} ${base} C${xa + k} ${c} ${xb - k} ${c} ${xb} ${base}`;
  }
  return d;
}

function humpsPath(x0: number, w: number, base: number, amp: number, count: number) {
  const hw = w / count;
  let d = '';
  for (let i = 0; i < count; i++) {
    const xa = x0 + i * hw;
    d += `M${xa} ${base} Q${xa + hw / 2} ${base - 2 * amp} ${xa + hw} ${base}`;
  }
  return d;
}

/** Small diode placed on the segment p→q (cathode toward q). */
function DiodeEdge({ p, q, kind = 'diode', scale = 0.5 }: { p: Pt; q: Pt; kind?: DiodeKind; scale?: number }) {
  const mx = (p[0] + q[0]) / 2;
  const my = (p[1] + q[1]) / 2;
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const ux = (q[0] - p[0]) / len;
  const uy = (q[1] - p[1]) / len;
  const ang = (Math.atan2(uy, ux) * 180) / Math.PI;
  const lead = 30 * scale;
  return (
    <g>
      <Wire points={[p, [mx - ux * lead, my - uy * lead]]} />
      <Wire points={[[mx + ux * lead, my + uy * lead], q]} />
      <g transform={`translate(${mx} ${my}) rotate(${ang}) scale(${scale})`}>
        <D x={0} y={0} kind={kind} />
      </g>
    </g>
  );
}

/** Compact vertical resistor box. */
function VRes({
  x,
  y,
  h = 28,
  w = 14,
  label,
  side = 'right',
}: {
  x: number;
  y: number;
  h?: number;
  w?: number;
  label?: string;
  side?: 'left' | 'right';
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={1.5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
      {label ? (
        <Txt x={x + (side === 'right' ? w / 2 + 8 : -w / 2 - 8)} y={y + 4} anchor={side === 'right' ? 'start' : 'end'} size={11.5} bold>
          {label}
        </Txt>
      ) : null}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Power supply block diagram and waveforms                           */
/* ------------------------------------------------------------------ */
export function A11Block({ className }: P) {
  const xs = [65, 190, 315, 440, 560];
  const names = ['v_1', 'v_2', 'v_R', 'v_F', 'V_O'];
  const desc = ['交流电网电压', '降压', '脉动直流', '滤除脉动', '稳定直流'];
  const base = 243;
  const amp = 44;
  const w = 76;
  return (
    <Frame label="直流稳压电源组成框图与各级波形">
      <g className={className}>
        <Txt x={14} y={52} anchor="start" size={10.5} bold>v_1 ~220V 50Hz</Txt>
        <Block x={78} y={75} w={106} h={50} title="电源变压器" fs={11.5} />
        <Block x={208} y={75} w={106} h={50} title="整流电路" fs={11.5} />
        <Block x={338} y={75} w={106} h={50} title="滤波电路" fs={11.5} />
        <Block x={468} y={75} w={106} h={50} title="稳压电路" fs={11.5} />
        <Arrow from={[131, 75]} to={[155, 75]} />
        <Arrow from={[261, 75]} to={[285, 75]} />
        <Arrow from={[391, 75]} to={[415, 75]} />
        <Arrow from={[521, 75]} to={[552, 75]} />
        <Txt x={143} y={66} size={9.5} color={K.muted}>v_2</Txt>
        <Txt x={273} y={66} size={9.5} color={K.muted}>v_R</Txt>
        <Txt x={403} y={66} size={9.5} color={K.muted}>v_F</Txt>
        <Txt x={558} y={80} anchor="start" size={13} bold>V_O</Txt>

        <Txt x={320} y={136} size={11} color={K.muted}>
          降压 → 整流（交流变脉动直流）→ 滤波（滤除脉动）→ 稳压（稳定输出）
        </Txt>

        {/* v1 */}
        <Wire points={[[xs[0] - 38, base], [xs[0] + 42, base]]} color={K.faint} width={1.4} />
        <path d={sinePath(xs[0] - 38, w, base, amp, 2)} stroke={K.ink} strokeWidth={2.2} fill="none" />
        {/* v2 */}
        <Wire points={[[xs[1] - 38, base], [xs[1] + 42, base]]} color={K.faint} width={1.4} />
        <path d={sinePath(xs[1] - 38, w, base, amp, 2)} stroke={K.ink} strokeWidth={2.2} fill="none" />
        {/* vR */}
        <Wire points={[[xs[2] - 38, base], [xs[2] + 42, base]]} color={K.faint} width={1.4} />
        <path d={humpsPath(xs[2] - 38, w, base, amp, 4)} stroke={K.acc} strokeWidth={2.2} fill="none" />
        {/* vF */}
        <Wire points={[[xs[3] - 38, base], [xs[3] + 42, base]]} color={K.faint} width={1.4} />
        <path
          d="M402 206 L414 202 L428 208 L440 204 L452 210 L464 206 L478 210"
          stroke={K.teal}
          strokeWidth={2.2}
          fill="none"
        />
        {/* VO */}
        <Wire points={[[xs[4] - 38, base], [xs[4] + 42, base]]} color={K.faint} width={1.4} />
        <Wire points={[[xs[4] - 38, 214], [xs[4] + 38, 214]]} color={K.teal} width={3} />

        {xs.map((x, i) => (
          <g key={i}>
            <Txt x={x} y={310} size={12.5} bold mono>{names[i]}</Txt>
            <Txt x={x} y={328} size={10} color={K.muted}>{desc[i]}</Txt>
          </g>
        ))}
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Single-phase bridge rectifier                                      */
/* ------------------------------------------------------------------ */
export function A11Bridge({ className }: P) {
  const top: Pt = [225, 115];
  const right: Pt = [280, 170];
  const bottom: Pt = [225, 225];
  const left: Pt = [170, 170];
  const x0 = 516;
  const w = 112;
  return (
    <Frame label="单相桥式整流电路及波形">
      <g className={className}>
        {/* transformer */}
        <g transform="translate(55 175)">
          <Transformer />
        </g>
        <Txt x={55} y={128} size={12.5} bold>Tr</Txt>
        <Txt x={55} y={230} size={8.8} color={K.muted}>~220V</Txt>
        <Txt x={55} y={242} size={8.8} color={K.muted}>50Hz</Txt>

        {/* a, b connections */}
        <Wire points={[[91, 155], [130, 155], [130, 170], left]} />
        <Txt x={122} y={148} size={12} bold italic>a</Txt>
        <Wire points={[[91, 195], [110, 195], [110, 300], [310, 300], [310, 170], right]} />
        <Txt x={118} y={212} size={12} bold italic>b</Txt>
        <Txt x={72} y={168} anchor="end" size={12} bold italic>v_2</Txt>

        {/* bridge */}
        <DiodeEdge p={left} q={top} kind="diode" scale={0.52} />
        <DiodeEdge p={right} q={top} kind="diode" scale={0.52} />
        <DiodeEdge p={bottom} q={right} kind="diode" scale={0.52} />
        <DiodeEdge p={bottom} q={left} kind="diode" scale={0.52} />
        <Txt x={186} y={130} anchor="end" size={10} bold>D_1</Txt>
        <Txt x={264} y={130} anchor="start" size={10} bold>D_2</Txt>
        <Txt x={264} y={222} anchor="start" size={10} bold>D_3</Txt>
        <Txt x={186} y={222} anchor="end" size={10} bold>D_4</Txt>

        {/* DC rails and load */}
        <Wire points={[top, [225, 95], [400, 95]]} />
        <Wire points={[bottom, [225, 245], [400, 245]]} />
        <Wire points={[[360, 95], [360, 126]]} />
        <VRes x={360} y={166} h={80} label="R_L" />
        <Wire points={[[360, 206], [360, 245]]} />
        <Dot x={360} y={95} />
        <Dot x={360} y={245} />
        <circle cx={420} cy={95} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={420} cy={245} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={410} y={84} size={13} bold>+</Txt>
        <Txt x={410} y={264} size={13} bold>−</Txt>
        <Sym x={452} y={174} main="v" sub="L" size={14} />

        {/* waveforms */}
        <Wire points={[[x0, 100], [630, 100]]} color={K.faint} width={1.2} />
        <Wire points={[[x0, 60], [630, 60]]} color={K.muted} width={1.2} dashed />
        <path d={sinePath(x0, w, 100, 40, 2)} stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={508} y={84} anchor="end" size={11} bold mono>v_2</Txt>
        <Txt x={x0} y={53} anchor="start" size={9.5} color={K.muted} mono>√2V_2</Txt>

        <Wire points={[[x0, 185], [630, 185]]} color={K.faint} width={1.2} />
        <path d={humpsPath(x0, w, 185, 26, 4)} stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={508} y={168} anchor="end" size={11} bold mono>i_L</Txt>
        {['D_1D_3', 'D_2D_4', 'D_1D_3', 'D_2D_4'].map((t, i) => (
          <Txt key={i} x={x0 + 14 + i * 28} y={202} size={8} color={K.muted} mono>{t}</Txt>
        ))}

        <Wire points={[[x0, 304], [630, 304]]} color={K.faint} width={1.2} />
        <Wire points={[[x0, 268], [630, 268]]} color={K.muted} width={1.2} dashed />
        <path d={humpsPath(x0, w, 304, 40, 4)} stroke={K.acc} strokeWidth={2} fill="none" />
        <Txt x={508} y={288} anchor="end" size={11} bold mono>v_L</Txt>
        <Txt x={628} y={264} anchor="end" size={9.5} color={K.muted} mono>0.9V_2</Txt>
        <Txt x={628} y={324} anchor="end" size={10} color={K.muted}>ωt</Txt>

        <Txt x={36} y={340} anchor="start" size={11.5} color={K.teal} bold mono>
          V_L = 0.9V_2，I_L = 0.9V_2 / R_L
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Capacitor filter                                                   */
/* ------------------------------------------------------------------ */
export function A11Filter({ className }: P) {
  const c: Pt = [150, 165];
  const left: Pt = [110, 165];
  const top: Pt = [150, 125];
  const right: Pt = [190, 165];
  const bottom: Pt = [150, 205];
  const x0 = 528;
  const T = 24;
  let env = '';
  let vc = '';
  for (let k = 0; k < 4; k++) {
    const xa = x0 + k * T;
    env += `M${xa} 200 Q${xa + T / 2} 44 ${xa + T} 200 `;
    vc += `M${xa} 158 Q${xa + 6} 134 ${xa + T / 2} 122 L${xa + T} 158 `;
  }
  return (
    <Frame label="桥式整流电容滤波电路与波形">
      <g className={className}>
        {/* AC source and bridge */}
        <g transform="translate(45 165)">
          <circle cx={0} cy={0} r={18} fill={K.paper} stroke={K.ink} strokeWidth={2.4} />
          <path d="M-10 0 C-6 -10 -2 -10 0 0 S6 10 10 0" stroke={K.teal} strokeWidth={2.2} fill="none" />
        </g>
        <Txt x={16} y={170} anchor="end" size={12} bold italic>v_2</Txt>
        <Wire points={[[45, 131], [45, 110], [72, 110], [72, 165], left]} />
        <Wire points={[[45, 199], [45, 240], [68, 240], [68, 296], [242, 296], [242, 165], right]} />

        <DiodeEdge p={left} q={top} kind="diode" scale={0.5} />
        <DiodeEdge p={right} q={top} kind="diode" scale={0.5} />
        <DiodeEdge p={bottom} q={right} kind="diode" scale={0.5} />
        <DiodeEdge p={bottom} q={left} kind="diode" scale={0.5} />
        <Dot x={c[0]} y={c[1]} />

        {/* rails, C and RL */}
        <Wire points={[top, [150, 85], [438, 85]]} />
        <Wire points={[bottom, [150, 245], [438, 245]]} />
        <Wire points={[[310, 85], [310, 137]]} />
        <C x={310} y={165} rot={90} label="C" labelPos="right" polarized />
        <Wire points={[[310, 193], [310, 245]]} />
        <Dot x={310} y={85} />
        <Dot x={310} y={245} />
        <Wire points={[[385, 85], [385, 147]]} />
        <VRes x={385} y={165} h={36} label="R_L" />
        <Wire points={[[385, 183], [385, 245]]} />
        <Dot x={385} y={85} />
        <Dot x={385} y={245} />
        <circle cx={455} cy={85} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <circle cx={455} cy={245} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={446} y={74} size={13} bold>+</Txt>
        <Txt x={446} y={264} size={13} bold>−</Txt>
        <Sym x={494} y={162} main="v" sub="O" size={13.5} />

        <Txt x={36} y={336} anchor="start" size={11} color={K.muted} mono>
          v_2 = √2V_2 sin ωt
        </Txt>
        <Txt x={36} y={352} anchor="start" size={9.5} color={K.muted}>
          R_L 未接入时：v_C = √2V_2
        </Txt>

        {/* waveform */}
        <Txt x={572} y={62} size={12} color={K.acc} bold>v_C = v_L</Txt>
        <Txt x={572} y={79} size={9.8} color={K.muted}>C 充电 / C 放电（θ &lt; π）</Txt>
        <Wire points={[[522, 200], [630, 200]]} color={K.ink} width={1.6} />
        <path d={env} stroke={K.muted} strokeWidth={1.5} fill="none" strokeDasharray="4 4" />
        <path d={vc} stroke={K.acc} strokeWidth={2.4} fill="none" />
        <Txt x={x0} y={116} anchor="start" size={9.5} color={K.muted} mono>√2V_2</Txt>
        <Txt x={572} y={176} size={9.5} color={K.muted}>v_r（纹波）</Txt>
        <Txt x={628} y={216} anchor="end" size={10} color={K.muted}>ωt</Txt>

        <Txt x={572} y={242} size={10.5} color={K.teal} bold>τ_d = R_L C ≥ (3~5) T/2</Txt>
        <Txt x={572} y={260} size={10.5} color={K.teal} bold>V_L = (1.1~1.2) V_2</Txt>
        <Txt x={572} y={278} size={9.5} color={K.muted}>τ_d 越大 V_L 越高；I_L 越大 V_L 越低</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Series feedback linear regulator                                   */
/* ------------------------------------------------------------------ */
export function A11Series({ className }: P) {
  return (
    <Frame label="串联反馈式稳压电路">
      <g className={className}>
        {/* input rail */}
        <Wire points={[[110, 55], [440, 55]]} />
        <circle cx={440} cy={55} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={466} y={48} anchor="start" size={13} bold>V_I</Txt>

        {/* reference branch */}
        <Wire points={[[110, 55], [110, 73]]} />
        <VRes x={110} y={90} h={34} label="R" side="left" />
        <Wire points={[[110, 107], [110, 125]]} />
        <Dot x={110} y={125} />
        <Txt x={148} y={120} size={12} bold italic>V_REF</Txt>
        <Wire points={[[110, 125], [160, 125], [160, 147], [211, 147]]} />
        <Wire points={[[110, 125], [110, 160]]} />
        <D x={110} y={190} rot={270} kind="zener" />
        <Txt x={90} y={194} anchor="end" size={12.5} bold>D_Z</Txt>
        <Wire points={[[110, 220], [110, 255]]} />
        <Gnd x={110} y={255} />

        {/* error amplifier */}
        <OpAmp x={245} y={165} flip label="EA" />
        <Wire points={[[285, 165], [302, 165], [302, 155], [320, 155]]} />
        <Txt x={302} y={140} size={11.5} bold italic>V_B</Txt>

        {/* pass transistor */}
        <BJT x={350} y={155} type="npn" label="T" />
        <Wire points={[[374, 115], [374, 55]]} />
        <Dot x={374} y={55} />
        <Wire points={[[374, 195], [374, 205], [596, 205]]} />
        <Dot x={374} y={205} />
        <circle cx={602} cy={205} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={618} y={200} anchor="middle" size={12.5} bold italic>V_O</Txt>

        {/* sampling divider */}
        <Dot x={500} y={205} />
        <Wire points={[[500, 205], [500, 218]]} />
        <VRes x={500} y={233} h={30} label="R_1" />
        <Wire points={[[500, 248], [500, 277]]} />
        <Dot x={500} y={268} />
        <VRes x={500} y={292} h={30} label="R_2" />
        <Wire points={[[500, 307], [500, 320]]} />
        <Gnd x={500} y={320} />
        <Txt x={524} y={272} anchor="start" size={11} bold italic>V_F</Txt>

        {/* feedback path */}
        <Wire points={[[500, 268], [180, 268], [180, 183], [211, 183]]} />

        {/* captions */}
        <Txt x={36} y={300} anchor="start" size={10.5} color={K.muted}>基准电压</Txt>
        <Txt x={218} y={300} anchor="start" size={10.5} color={K.muted}>误差放大电路</Txt>
        <Txt x={330} y={300} anchor="start" size={10.5} color={K.muted}>调整管</Txt>
        <Txt x={532} y={300} anchor="start" size={10.5} color={K.muted}>取样</Txt>

        <Txt x={300} y={341} size={12.5} color={K.teal} bold>
          V_O = V_REF (1 + R_1 / R_2)
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Three-terminal regulators: 78Lxx fixed + LM317 adjustable          */
/* ------------------------------------------------------------------ */
export function A11Three({ className }: P) {
  return (
    <Frame viewBox="0 0 640 410" label="三端集成稳压器典型接法">
      <g className={className}>
        {/* ---------- 78Lxx fixed ---------- */}
        <Wire points={[[85, 65], [180, 65]]} />
        <circle cx={85} cy={65} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={76} y={60} anchor="end" size={12} bold italic>V_I</Txt>
        <Txt x={92} y={54} size={11} bold>+</Txt>
        <rect x={180} y={36} width={120} height={58} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={2.4} />
        <Txt x={240} y={70} size={14} bold>78Lxx</Txt>
        <Txt x={188} y={59} anchor="start" size={9.5} color={K.muted}>1</Txt>
        <Txt x={292} y={59} anchor="end" size={9.5} color={K.muted}>3</Txt>
        <Txt x={248} y={108} anchor="start" size={9.5} color={K.muted}>2</Txt>
        <Wire points={[[300, 65], [458, 65]]} />
        <circle cx={464} cy={65} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={478} y={69} anchor="start" size={12} bold italic>V_O</Txt>
        <Txt x={92} y={138} size={11} bold>−</Txt>

        {/* C1, C2, C3 and protection diode D */}
        <Wire points={[[120, 65], [120, 67]]} />
        <C x={120} y={95} rot={90} />
        <Wire points={[[120, 123], [120, 125]]} />
        <Dot x={120} y={65} />
        <Dot x={120} y={125} />

        <Dot x={340} y={65} />
        <C x={340} y={95} rot={90} />
        <Dot x={340} y={125} />

        <Dot x={420} y={65} />
        <C x={420} y={95} rot={90} polarized />
        <Dot x={420} y={125} />

        <Wire points={[[100, 125], [440, 125]]} />
        <Wire points={[[240, 94], [240, 125]]} />
        <Dot x={240} y={125} />
        <Gnd x={240} y={125} />

        <Wire points={[[330, 65], [330, 28], [290, 28]]} />
        <D x={260} y={28} rot={180} kind="diode" label="D" labelPos="top" />
        <Wire points={[[230, 28], [105, 28], [105, 65]]} />
        <Dot x={105} y={65} />

        <Txt x={120} y={144} size={9.5} color={K.muted} mono>C_1 0.33μF</Txt>
        <Txt x={340} y={144} size={9.5} color={K.muted} mono>C_2 0.1μF</Txt>
        <Txt x={420} y={144} size={9.5} color={K.muted} mono>C_3 10μF</Txt>

        {/* ---------- LM317 adjustable ---------- */}
        <rect x={190} y={178} width={260} height={150} rx={6} fill="none" stroke={K.muted} strokeWidth={1.6} strokeDasharray="6 5" />
        <Txt x={200} y={194} anchor="start" size={11} bold>LM317</Txt>

        <Wire points={[[158, 165], [419, 165]]} />
        <circle cx={150} cy={165} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={140} y={169} anchor="end" size={12} bold italic>V_I</Txt>
        <Dot x={240} y={165} />
        <Wire points={[[240, 165], [240, 189]]} />
        <circle cx={240} cy={197} r={8} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <path d="M240 191 V203 M236 199 L240 203 L244 199" stroke={K.ink} strokeWidth={1.6} fill="none" />
        <Wire points={[[240, 205], [240, 218]]} />
        <Dot x={240} y={218} />
        <Wire points={[[240, 218], [277, 218]]} />
        <Wire points={[[240, 218], [240, 264]]} />

        <rect x={212} y={264} width={56} height={28} rx={3} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={240} y={278} size={10} bold mono>1.2V</Txt>
        <Txt x={240} y={289} size={8.5} color={K.muted}>基准</Txt>
        <Wire points={[[240, 292], [240, 317], [505, 317]]} />

        <OpAmp x={300} y={230} size={0.68} flip label="EA" />
        <Wire points={[[327, 230], [346, 230], [346, 235], [365, 235]]} />
        <Txt x={340} y={216} anchor="end" size={10} bold italic>V_B</Txt>

        <BJT x={395} y={235} type="npn" />
        <Txt x={428} y={224} anchor="start" size={11.5} bold>T</Txt>
        <Wire points={[[419, 195], [419, 165]]} />
        <Wire points={[[419, 275], [419, 280], [545, 280]]} />
        <circle cx={550} cy={280} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={558} y={285} anchor="start" size={12} bold italic>+V_O</Txt>

        {/* feedback and adjustment */}
        <Dot x={432} y={280} />
        <Wire points={[[432, 280], [432, 300], [178, 300], [178, 242], [277, 242]]} />
        <Dot x={505} y={280} />
        <Wire points={[[505, 280], [505, 285]]} />
        <VRes x={505} y={299} h={28} label="R_1" />
        <Wire points={[[505, 313], [505, 317]]} />
        <Dot x={505} y={317} />
        <VRes x={505} y={337} h={28} label="R_2" />
        <Wire points={[[505, 351], [505, 355]]} />
        <Gnd x={505} y={355} />
        <Txt x={493} y={311} anchor="end" size={9.5} color={K.muted}>adj</Txt>

        <Txt x={320} y={401} size={12.5} color={K.teal} bold>
          V_O = V_REF (1 + R_2 / R_1) = 1.2 V × (1 + R_2 / R_1)
        </Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/*  Switching regulator (Buck)                                         */
/* ------------------------------------------------------------------ */
export function A11Buck({ className }: P) {
  return (
    <Frame label="串联降压型开关稳压电路（Buck）">
      <g className={className}>
        <Block x={150} y={105} w={96} h={48} title="误差放大器" sub="EA" fs={11} />
        <Block x={280} y={105} w={76} h={48} title="比较器" sub="C" fs={11} />
        <Block x={400} y={105} w={68} h={48} title="开关管" sub="T" fs={11} />
        <Block x={510} y={105} w={74} h={48} title="LC 滤波" fs={11.5} />
        <Block x={150} y={178} w={88} h={36} title="基准电压" fs={11} />
        <Block x={280} y={178} w={92} h={36} title="三角波发生器" fs={10.5} />
        <Block x={453} y={178} w={70} h={34} title="二极管 D" fs={11} />
        <Block x={560} y={185} w={88} h={40} title="取样电路" sub="R1 / R2" fs={11} />

        <Rail x={400} y={38} label="V_I" />
        <Wire points={[[400, 38], [400, 81]]} />

        <Arrow from={[198, 105]} to={[242, 105]} label="v_A" />
        <Arrow from={[318, 105]} to={[366, 105]} label="v_B" />
        <Arrow from={[434, 105]} to={[473, 105]} label="v_E" />
        <Wire points={[[547, 105], [600, 105]]} />
        <Dot x={560} y={105} />
        <circle cx={606} cy={105} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={618} y={100} anchor="start" size={12.5} bold italic>V_O</Txt>

        <Arrow from={[150, 160]} to={[150, 129]} />
        <Arrow from={[280, 160]} to={[280, 129]} />
        <Txt x={292} y={148} anchor="start" size={10.5} bold italic>v_T</Txt>
        <Wire points={[[453, 161], [453, 105]]} />
        <Dot x={453} y={105} />
        <Wire points={[[560, 105], [560, 165]]} />

        <Wire points={[[560, 205], [560, 225], [70, 225], [70, 105], [90, 105]]} />
        <Arrow from={[90, 105]} to={[102, 105]} />
        <Txt x={112} y={218} anchor="start" size={10.5} bold italic>V_F</Txt>

        <Txt x={550} y={46} size={11.5} color={K.teal} bold>V_O ≈ q V_I，q = t_on / T</Txt>

        {/* waveforms */}
        <Txt x={80} y={246} size={10.5} bold>v_T / v_A</Txt>
        <Wire points={[[15, 320], [148, 320]]} color={K.faint} width={1.2} />
        <path d="M15 320 L45 276 L75 320 L105 276 L135 320" stroke={K.acc} strokeWidth={2} fill="none" />
        <Wire points={[[15, 298], [145, 298]]} color={K.teal} width={1.5} dashed />

        <Txt x={240} y={246} size={10.5} bold>v_B（PWM）</Txt>
        <Wire points={[[175, 320], [308, 320]]} color={K.faint} width={1.2} />
        <path d="M175 320 H210 V272 H248 V320 H305" stroke={K.ink} strokeWidth={2} fill="none" />
        <Wire points={[[210, 268], [210, 336]]} color={K.muted} width={1} dashed />
        <Wire points={[[248, 268], [248, 336]]} color={K.muted} width={1} dashed />
        <Txt x={229} y={350} size={9.5} color={K.muted} mono>t_on</Txt>

        <Txt x={400} y={246} size={10.5} bold>v_E</Txt>
        <Wire points={[[335, 320], [467, 320]]} color={K.faint} width={1.2} />
        <path d="M335 320 H377 V274 H415 V320 H465" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={396} y={266} size={9} color={K.teal} mono>V_I−V_CES</Txt>
        <Txt x={432} y={338} size={9} color={K.muted} mono>−V_D</Txt>

        <Txt x={560} y={246} size={10.5} bold>i_L</Txt>
        <Wire points={[[495, 320], [627, 320]]} color={K.faint} width={1.2} />
        <path d="M495 308 L527 290 L560 308 L592 290 L625 308" stroke={K.acc} strokeWidth={2} fill="none" />
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'a11-block': A11Block,
  'a11-bridge': A11Bridge,
  'a11-filter': A11Filter,
  'a11-series': A11Series,
  'a11-three': A11Three,
  'a11-buck': A11Buck,
};
