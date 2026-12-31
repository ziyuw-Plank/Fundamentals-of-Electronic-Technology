import type { ComponentType } from 'react';
import { Arrow, Dot, Fig, Gate, Gnd, K, Txt, Wave, Wire } from '../kit';

type P = { className?: string };

function LogicGate({
  x,
  y,
  kind,
  inputs,
}: {
  x: number;
  y: number;
  kind: 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR' | 'BUF';
  inputs?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Gate x={0} y={0} kind={kind} inputs={inputs} />
    </g>
  );
}


function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

/* ------------------------------------------------------------------ */
/* d5-sr: cross-coupled NOR and NAND SR latches                        */
/* ------------------------------------------------------------------ */
export function D5SrLatch({ className }: P) {
  return (
    <Frame label="基本 SR 锁存器（交叉耦合 NOR 与 NAND）">
      <g className={className}>
        {/* ================= NOR latch ================= */}
        <Txt x={162} y={24} size={12.5} color={K.teal} bold>交叉耦合 NOR：高电平有效 SR 锁存器</Txt>

        <LogicGate x={150} y={115} kind="NOR" />
        <LogicGate x={150} y={235} kind="NOR" />
        <Txt x={150} y={85} size={9} color={K.muted}>G1</Txt>
        <Txt x={150} y={272} size={9} color={K.muted}>G2</Txt>

        {/* inputs R (top), S (bottom) */}
        <Wire points={[[42, 105], [108, 105]]} />
        <Txt x={34} y={109} anchor="end" size={13} bold>R</Txt>
        <Wire points={[[42, 245], [108, 245]]} />
        <Txt x={34} y={249} anchor="end" size={13} bold>S</Txt>

        {/* outputs */}
        <Wire points={[[194, 115], [248, 115]]} />
        <Dot x={226} y={115} />
        <Txt x={252} y={101} anchor="start" size={13.5} bold>Q</Txt>
        <Wire points={[[194, 235], [248, 235]]} />
        <Dot x={226} y={235} />
        <Txt x={252} y={258} anchor="start" size={13.5} bold>Q'</Txt>

        {/* cross feedback: Q' -> top NOR lower input; Q -> bottom NOR upper input */}
        <Wire points={[[226, 235], [274, 235], [274, 76], [88, 76], [88, 125], [108, 125]]} />
        <Wire points={[[226, 115], [300, 115], [300, 288], [72, 288], [72, 225], [108, 225]]} />

        <Txt x={160} y={312} size={9.8} color={K.ink} bold>R=0,S=0 保持 · R=0,S=1 置1 · R=1,S=0 置0</Txt>
        <Txt x={160} y={329} size={9.8} color={K.acc} bold>R=S=1 时 Q=Q'=0，不定；约束 RS=0</Txt>
        <Txt x={160} y={346} size={9.6} color={K.muted} mono>Q(n+1) = S + R'Q，SR = 0</Txt>

        <path d="M322 30 V350" stroke={K.faint} strokeWidth={1.6} strokeDasharray="5 5" />

        {/* ================= NAND latch ================= */}
        <Txt x={480} y={24} size={12.5} color={K.teal} bold>交叉耦合 NAND：低电平有效 S'R' 锁存器</Txt>

        <LogicGate x={468} y={115} kind="NAND" />
        <LogicGate x={468} y={235} kind="NAND" />
        <Txt x={468} y={85} size={9} color={K.muted}>G1</Txt>
        <Txt x={468} y={272} size={9} color={K.muted}>G2</Txt>

        <Wire points={[[360, 105], [426, 105]]} />
        <Txt x={352} y={109} anchor="end" size={13} bold>S'</Txt>
        <Wire points={[[360, 245], [426, 245]]} />
        <Txt x={352} y={249} anchor="end" size={13} bold>R'</Txt>

        <Wire points={[[505, 115], [562, 115]]} />
        <Dot x={544} y={115} />
        <Txt x={566} y={101} anchor="start" size={13.5} bold>Q</Txt>
        <Wire points={[[505, 235], [562, 235]]} />
        <Dot x={544} y={235} />
        <Txt x={566} y={258} anchor="start" size={13.5} bold>Q'</Txt>

        <Wire points={[[544, 235], [590, 235], [590, 76], [406, 76], [406, 125], [426, 125]]} />
        <Wire points={[[544, 115], [612, 115], [612, 288], [390, 288], [390, 225], [426, 225]]} />

        <Txt x={480} y={312} size={9.8} color={K.ink} bold>S'=1,R'=1 保持 · S'=0,R'=1 置1 · S'=1,R'=0 置0</Txt>
        <Txt x={480} y={329} size={9.8} color={K.acc} bold>S'=R'=0 时 Q=Q'=1，禁用；约束 S'+R'=1</Txt>
        <Txt x={480} y={346} size={9.6} color={K.muted} mono>Q(n+1) = S + R'Q（S、R 高有效）</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* d5-gated: gated SR latch (AND steering + NOR latch) + waveforms     */
/* ------------------------------------------------------------------ */
export function D5GatedSr({ className }: P) {
  return (
    <Frame label="门控 SR 锁存器与时序波形">
      <g className={className}>
        <Txt x={200} y={24} size={12.5} color={K.teal} bold>门控 SR 锁存器（E 高电平透明）</Txt>

        {/* E bus */}
        <Txt x={22} y={184} anchor="end" size={13} bold>E</Txt>
        <Wire points={[[28, 180], [58, 180]]} />
        <Wire points={[[58, 130], [58, 230]]} />
        <Dot x={58} y={130} />
        <Dot x={58} y={180} />
        <Dot x={58} y={230} />

        {/* R and S inputs */}
        <Txt x={22} y={114} anchor="end" size={13} bold>R</Txt>
        <Wire points={[[28, 110], [108, 110]]} />
        <Txt x={22} y={254} anchor="end" size={13} bold>S</Txt>
        <Wire points={[[28, 250], [108, 250]]} />

        {/* steering AND gates G4, G3 */}
        <LogicGate x={150} y={120} kind="AND" />
        <LogicGate x={150} y={240} kind="AND" />
        <Txt x={150} y={86} size={9} color={K.muted}>G4</Txt>
        <Txt x={150} y={280} size={9} color={K.muted}>G3</Txt>
        <Wire points={[[58, 130], [108, 130]]} />
        <Wire points={[[58, 230], [108, 230]]} />

        {/* NOR latch G2(top,Q), G1(bottom,Q') */}
        <LogicGate x={285} y={120} kind="NOR" />
        <LogicGate x={285} y={240} kind="NOR" />
        <Txt x={285} y={88} size={9} color={K.muted}>G2</Txt>
        <Txt x={285} y={280} size={9} color={K.muted}>G1</Txt>

        {/* Q4 = R·E to top NOR upper input; Q3 = S·E to bottom NOR upper input */}
        <Wire points={[[192, 120], [215, 120], [215, 110], [243, 110]]} />
        <Wire points={[[192, 240], [215, 240], [215, 230], [243, 230]]} />
        <Txt x={216} y={102} anchor="start" size={9} color={K.acc} mono>Q4</Txt>
        <Txt x={216} y={258} anchor="start" size={9} color={K.acc} mono>Q3</Txt>

        {/* outputs */}
        <Wire points={[[329, 120], [365, 120]]} />
        <Dot x={350} y={120} />
        <Txt x={366} y={111} anchor="start" size={12.5} bold>Q</Txt>
        <Wire points={[[329, 240], [365, 240]]} />
        <Dot x={350} y={240} />
        <Txt x={364} y={257} anchor="start" size={12.5} bold>Q'</Txt>

        {/* Q' -> top NOR lower input; Q -> bottom NOR lower input */}
        <Wire points={[[350, 240], [386, 240], [386, 160], [226, 160], [226, 130], [243, 130]]} />
        <Wire points={[[350, 120], [396, 120], [396, 294], [222, 294], [222, 250], [243, 250]]} />

        <Txt x={196} y={318} size={9.6} color={K.muted}>E=1：Q4=R，Q3=S 送入基本 SR 锁存器</Txt>
        <Txt x={196} y={334} size={9.6} color={K.ink} bold>E=0：Q3=Q4=0，锁存器保持</Txt>
        <Txt x={196} y={350} size={9.6} color={K.acc} bold>S=R=1 时 Q=Q'=1（随后状态不定）</Txt>

        <path d="M408 34 V348" stroke={K.faint} strokeWidth={1.6} strokeDasharray="5 5" />

        {/* waveform panel */}
        <Txt x={522} y={30} size={11.5} color={K.teal} bold>例：E、S、R 与 Q、Q' 波形</Txt>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={i} x1={446 + (i * 170) / 8} y1={52} x2={446 + (i * 170) / 8} y2={286} stroke={K.faint} strokeWidth={0.8} />
        ))}
        <Wave x={446} y={64} w={170} h={26} bits="00111100" label="E" />
        <Wave x={446} y={112} w={170} h={26} bits="01010000" label="S" />
        <Wave x={446} y={160} w={170} h={26} bits="00000100" label="R" />
        <Wave x={446} y={208} w={170} h={26} bits="00011000" label="Q" color={K.teal} />
        <Wave x={446} y={256} w={170} h={26} bits="11100111" label="Q'" color={K.teal} />

        <Txt x={414} y={304} anchor="start" size={8.4} color={K.muted}>初始 Q=0；E=0 时 S 变化被忽略</Txt>
        <Txt x={414} y={320} anchor="start" size={8.4} color={K.ink} bold>第 4 格 E=1,S=1 置 1</Txt>
        <Txt x={414} y={335} anchor="start" size={8.4} color={K.ink} bold>第 6 格 R=1 复位为 0</Txt>
        <Txt x={414} y={351} anchor="start" size={8.4} color={K.muted}>E=1 透明；E=0 保持</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* d5-dlatch: transmission-gate D latch + 74HC373                      */
/* ------------------------------------------------------------------ */
export function D5DLatch({ className }: P) {
  return (
    <Frame label="传输门控 D 锁存器与 74HC373">
      <g className={className}>
        <Txt x={250} y={24} size={12.5} color={K.teal} bold>传输门控 D 锁存器（C=E）</Txt>

        {/* D input */}
        <Txt x={24} y={150} anchor="end" size={13.5} bold>D</Txt>
        <Wire points={[[30, 146], [114, 146]]} />

        {/* TG1 */}
        <rect x={114} y={128} width={64} height={36} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={2.1} />
        <Txt x={146} y={151} size={11} bold>TG1</Txt>
        <Wire points={[[146, 128], [146, 112]]} width={1.8} />
        <Txt x={146} y={106} size={9.5} color={K.acc} bold>C=1</Txt>
        <Wire points={[[146, 164], [146, 178]]} width={1.8} />
        <circle cx={146} cy={182} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={1.7} />
        <Txt x={146} y={198} size={9.5} color={K.muted} bold>C'=0</Txt>

        {/* node X -> G1 inverter */}
        <Wire points={[[178, 146], [236, 146]]} />
        <Dot x={214} y={146} />
        <Txt x={222} y={134} anchor="start" size={9.5} color={K.muted} bold>X</Txt>
        <LogicGate x={272} y={146} kind="NOT" />
        <Txt x={272} y={112} size={9} color={K.muted}>G1</Txt>

        {/* Q output */}
        <Wire points={[[304, 146], [382, 146]]} />
        <Dot x={330} y={146} />
        <Txt x={390} y={150} anchor="start" size={13.5} bold>Q</Txt>

        {/* feedback: Q -> G2 (left inverter) -> TG2 -> X */}
        <Wire points={[[330, 146], [330, 222], [302, 222]]} />
        <g transform="rotate(180 266 222)">
          <LogicGate x={266} y={222} kind="NOT" />
        </g>
        <Txt x={266} y={196} size={9} color={K.muted}>G2</Txt>
        <Wire points={[[234, 222], [204, 222]]} />

        <rect x={140} y={204} width={64} height={36} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={2.1} />
        <Txt x={172} y={227} size={11} bold>TG2</Txt>
        <Wire points={[[172, 204], [172, 188]]} width={1.8} />
        <circle cx={172} cy={184} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={1.7} />
        <Txt x={172} y={178} size={9.5} color={K.muted} bold>C'=1</Txt>
        <Wire points={[[172, 240], [172, 256]]} width={1.8} />
        <Txt x={172} y={270} size={9.5} color={K.acc} bold>C=0</Txt>

        <Wire points={[[140, 222], [104, 222], [104, 98], [214, 98], [214, 146]]} />

        {/* notes */}
        <Txt x={220} y={302} size={9.4} color={K.ink} bold>E=1（C=1）：TG1 导通、TG2 断开 → Q=D</Txt>
        <Txt x={220} y={320} size={9.4} color={K.ink} bold>E=0（C=0）：TG1 断开、TG2 导通 → 保持</Txt>
        <Txt x={220} y={338} size={9.2} color={K.muted}>电平触发：E 高电平期间对 D 透明</Txt>
        <Txt x={220} y={354} size={9.2} color={K.muted}>逻辑门控 D 锁存器：S=D，R=D′，受 E 控制</Txt>

        {/* right panel: table + 74HC373 */}
        <path d="M430 36 V342" stroke={K.faint} strokeWidth={1.6} strokeDasharray="5 5" />
        <Txt x={536} y={48} size={11.5} color={K.teal} bold>D 锁存器功能表</Txt>
        <rect x={446} y={58} width={180} height={72} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.6} />
        <Wire points={[[446, 82], [626, 82]]} />
        <Wire points={[[446, 106], [626, 106]]} />
        <Txt x={474} y={75} size={9.6} bold>E</Txt>
        <Txt x={524} y={75} size={9.6} bold>D</Txt>
        <Txt x={588} y={75} size={9.6} bold>Q(n+1)</Txt>
        <Txt x={474} y={97} size={9.6} mono>0</Txt>
        <Txt x={524} y={97} size={9.6} mono>×</Txt>
        <Txt x={588} y={97} size={9.6} bold>Q(n) 保持</Txt>
        <Txt x={474} y={121} size={9.6} mono>1</Txt>
        <Txt x={524} y={121} size={9.6} mono>D</Txt>
        <Txt x={588} y={121} size={9.6} bold>D（透明）</Txt>

        <Txt x={446} y={160} anchor="start" size={11} color={K.ink} bold>74HC/HCT373 八 D 锁存器</Txt>
        <Txt x={446} y={178} anchor="start" size={9.4} color={K.muted}>LE 高电平透明 / 低电平锁存</Txt>
        <Txt x={446} y={195} anchor="start" size={9.4} color={K.muted} mono>OE' = L 时输出 Qn；OE' = H 时高阻</Txt>
        <Txt x={446} y={212} anchor="start" size={9.4} color={K.muted}>LE 由高变低前瞬间的 Dn 被锁存</Txt>
        <Txt x={446} y={234} anchor="start" size={9.2} color={K.teal} bold>动态参数</Txt>
        <Txt x={446} y={250} anchor="start" size={9.1} color={K.muted}>建立时间 tSU、保持时间 tH</Txt>
        <Txt x={446} y={265} anchor="start" size={9.1} color={K.muted}>脉冲宽度 tW、传输延迟 tpLH / tpHL</Txt>
        <Txt x={446} y={288} anchor="start" size={9.2} color={K.ink} bold>锁存器：电平敏感</Txt>
        <Txt x={446} y={304} anchor="start" size={9.1} color={K.muted}>触发器：时钟边沿敏感</Txt>
        <Txt x={446} y={324} anchor="start" size={9.2} color={K.muted}>一个锁存器 / 触发器存储 1 位二进制码</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* d5-msff: master-slave D flip-flop + 74HC74                          */
/* ------------------------------------------------------------------ */
export function D5MasterSlave({ className }: P) {
  return (
    <Frame label="主从 D 触发器与 74HC74">
      <g className={className}>
        <Txt x={190} y={24} size={12.5} color={K.teal} bold>主从 D 触发器（CP 上升沿触发）</Txt>

        {/* D input */}
        <Txt x={16} y={150} anchor="end" size={12.5} bold>D</Txt>
        <Wire points={[[22, 146], [50, 146]]} />

        {/* TG1 */}
        <rect x={50} y={130} width={54} height={32} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={77} y={151} size={10.5} bold>TG1</Txt>
        <Wire points={[[104, 146], [114, 146]]} />
        <Dot x={110} y={146} />

        {/* G1 master inverter */}
        <LogicGate x={150} y={146} kind="NOT" />
        <Txt x={150} y={114} size={8.5} color={K.muted}>G1</Txt>
        <Txt x={111} y={136} size={8.5} color={K.muted} bold>M</Txt>

        {/* master output Q' node */}
        <Wire points={[[182, 146], [204, 146]]} />
        <Dot x={194} y={146} />
        <Txt x={194} y={136} size={8.5} color={K.acc} bold>Q'</Txt>

        {/* TG3 */}
        <rect x={204} y={130} width={54} height={32} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={231} y={151} size={10.5} bold>TG3</Txt>
        <Wire points={[[258, 146], [276, 146]]} />
        <Dot x={266} y={146} />
        <Txt x={266} y={136} size={8.5} color={K.muted} bold>S</Txt>

        {/* G3 slave inverter */}
        <LogicGate x={312} y={146} kind="NOT" />
        <Txt x={312} y={114} size={8.5} color={K.muted}>G3</Txt>
        <Wire points={[[344, 146], [386, 146]]} />
        <Dot x={362} y={146} />
        <Txt x={394} y={150} anchor="start" size={12.5} bold>Q</Txt>

        {/* master feedback: Q' -> G2 (left) -> TG2 -> M */}
        <Wire points={[[194, 146], [194, 222], [190, 222]]} />
        <g transform="rotate(180 154 222)">
          <LogicGate x={154} y={222} kind="NOT" />
        </g>
        <Txt x={154} y={250} size={8.5} color={K.muted}>G2</Txt>
        <rect x={68} y={206} width={54} height={32} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={95} y={227} size={10.5} bold>TG2</Txt>
                <Wire points={[[68, 222], [54, 222], [54, 118], [110, 118], [110, 146]]} />

        {/* slave feedback: Q -> G4 (left) -> TG4 -> S */}
        <Wire points={[[362, 146], [362, 274], [356, 274]]} />
        <g transform="rotate(180 320 274)">
          <LogicGate x={320} y={274} kind="NOT" />
        </g>
        <Txt x={320} y={302} size={8.5} color={K.muted}>G4</Txt>
        <Wire points={[[288, 274], [280, 274]]} />
        <rect x={226} y={258} width={54} height={32} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={2} />
        <Txt x={253} y={279} size={10.5} bold>TG4</Txt>
        <Wire points={[[226, 274], [208, 274], [208, 116], [266, 116], [266, 146]]} />

        {/* annotations */}
        <rect x={50} y={44} width={108} height={26} rx={4} stroke={K.faint} strokeWidth={1.2} fill="none" />
        <Txt x={104} y={61} size={9.6} color={K.ink} bold>主锁存器</Txt>
        <rect x={204} y={44} width={106} height={26} rx={4} stroke={K.faint} strokeWidth={1.2} fill="none" />
        <Txt x={257} y={61} size={9.6} color={K.ink} bold>从锁存器</Txt>

        <Txt x={196} y={322} size={8.4} color={K.ink} bold>CP=0：TG1、TG4 通；主级 Q′=D，从级保持</Txt>
        <Txt x={196} y={338} size={8.4} color={K.teal} bold>CP↑：TG2、TG3 通；主级锁存并送从级 Q=Q′</Txt>
        <Txt x={196} y={354} size={8.4} color={K.muted}>CP=1 期间 D 被隔离，整体等效上升沿触发</Txt>

        {/* right panel: 74HC74 */}
        <path d="M418 36 V346" stroke={K.faint} strokeWidth={1.6} strokeDasharray="5 5" />
        <Txt x={530} y={26} size={11.5} color={K.teal} bold>74HC74（双 D 触发器，上升沿）</Txt>

        <rect x={446} y={40} width={164} height={108} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={528} y={58} size={10.5} bold>74HC74</Txt>
        <Txt x={454} y={76} anchor="start" size={9.2} bold>SD'（异步置1）</Txt>
        <Txt x={454} y={91} anchor="start" size={9.2} bold>RD'（异步置0）</Txt>
        <Txt x={454} y={107} anchor="start" size={9.2} bold>CP（↑）</Txt>
        <Txt x={454} y={123} anchor="start" size={9.2} bold>D</Txt>
        <Txt x={602} y={76} anchor="end" size={9.2} bold>Q</Txt>
        <Txt x={602} y={118} anchor="end" size={9.2} bold>Q'</Txt>
        <Wire points={[[430, 72], [446, 72]]} width={1.7} />
        <circle cx={434} cy={72} r={3} fill={K.paper} stroke={K.ink} strokeWidth={1.6} />
        <Wire points={[[430, 87], [446, 87]]} width={1.7} />
        <circle cx={434} cy={87} r={3} fill={K.paper} stroke={K.ink} strokeWidth={1.6} />
        <Wire points={[[430, 103], [446, 103]]} width={1.7} />
        <Wire points={[[430, 119], [446, 119]]} width={1.7} />
        <Wire points={[[610, 72], [626, 72]]} width={1.7} />
        <Wire points={[[610, 114], [626, 114]]} width={1.7} />

        <Txt x={426} y={168} anchor="start" size={8.4} color={K.acc} bold>SD′=0,RD′=1 → Q=1（异步置 1）</Txt>
        <Txt x={426} y={184} anchor="start" size={8.4} color={K.acc} bold>SD′=1,RD′=0 → Q=0（异步置 0）</Txt>
        <Txt x={426} y={200} anchor="start" size={8.4} color={K.muted}>SD′=RD′=0 → Q=Q′=1（禁止使用）</Txt>
        <Txt x={426} y={216} anchor="start" size={8.4} color={K.ink} bold>SD′=RD′=1，CP↑：Q=D</Txt>
        <Txt x={426} y={234} anchor="start" size={8.4} color={K.muted}>直接置位/复位优先于时钟，低电平有效</Txt>

        <Txt x={426} y={258} anchor="start" size={9.4} color={K.teal} bold>动态特性（定时图）</Txt>
        <Txt x={426} y={274} anchor="start" size={8.6} color={K.muted}>建立时间 tSU：CP 有效沿前 D 须稳定</Txt>
        <Txt x={426} y={290} anchor="start" size={8.6} color={K.muted}>保持时间 tH：CP 沿后 D 须保持</Txt>
        <Txt x={426} y={306} anchor="start" size={8.6} color={K.muted}>脉宽 tW；传输延迟 tpLH / tpHL</Txt>
        <Txt x={426} y={322} anchor="start" size={8.6} color={K.muted}>最高触发频率 fcmax</Txt>
        <Txt x={426} y={342} anchor="start" size={8.4} color={K.ink} bold>维持阻塞：边沿按 D 刷新，CP=1 时封锁</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* d5-functions: D / JK / T(T') / SR characteristic functions          */
/* ------------------------------------------------------------------ */
export function D5Functions({ className }: P) {
  const Card = ({
    x,
    y,
    title,
    box,
    lines,
    table,
    sym,
  }: {
    x: number;
    y: number;
    title: string;
    box: string;
    lines: string[];
    table: string[];
    sym: string;
  }) => (
    <g>
      <rect x={x} y={y} width={300} height={146} rx={6} fill={K.paper} stroke={K.faint} strokeWidth={1.5} />
      <Txt x={x + 14} y={y + 21} anchor="start" size={11.5} color={K.teal} bold>{title}</Txt>
      <Txt x={x + 14} y={y + 40} anchor="start" size={10} color={K.ink} bold mono>{box}</Txt>
      {lines.map((s, i) => (
        <Txt key={i} x={x + 14} y={y + 60 + i * 17} anchor="start" size={9.3} color={K.muted}>{s}</Txt>
      ))}
      {table.map((s, i) => (
        <Txt key={i} x={x + 14} y={y + 112 + i * 14} anchor="start" size={9.4} color={K.ink} mono>{s}</Txt>
      ))}
      {/* small symbol box */}
      <rect x={x + 228} y={y + 52} width={58} height={40} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={1.6} />
      <Txt x={x + 257} y={y + 76} size={10.5} bold>{sym}</Txt>
    </g>
  );
  return (
    <Frame label="D、JK、T、SR 触发器的特性表与特性方程">
      <g className={className}>
        <Txt x={320} y={22} size={12.5} color={K.teal} bold>触发器的逻辑功能：特性表、特性方程与功能转换</Txt>

        <Card
          x={12}
          y={34}
          title="D 触发器（特性方程 Q(n+1)=D）"
          box="Q(n+1) = D"
          lines={['D=0 → Q(n+1)=0；D=1 → Q(n+1)=1', '功能：置 0 / 置 1（跟随 D）', '转换：D = JQ\' + K\'Q（JK）']}
          table={['D 0 1  | Q(n+1) 0 1', 'D = T ⊕ Q（T 触发器）', 'T\'：D = Q\'（每 CP 翻转，二分频）']}
          sym="1D"
        />
        <Card
          x={328}
          y={34}
          title="JK 触发器（Q(n+1)=JQ' + K'Q）"
          box="Q(n+1) = JQ' + K'Q"
          lines={['J K = 0 0 → 保持；0 1 → 置 0', '1 0 → 置 1；1 1 → 翻转（计数）', '转换：T：J=K=T；T\'：J=K=1']}
          table={['J K  | 功能', '0 0 保持；0 1 置0；1 0 置1；1 1 翻转', 'JK 触发器无约束条件，功能最全']}
          sym="1J/1K"
        />
        <Card
          x={12}
          y={192}
          title="T 触发器与 T' 触发器"
          box="Q(n+1) = TQ' + T'Q = T ⊕ Q"
          lines={['T=0 → 保持；T=1 → 翻转', 'T\' 触发器：Q(n+1)=Q\'（T=1 恒翻转）', '转换：D 触发器接 T⊕Q 或 Q\' 即得 T / T\'']}
          table={['T 0 1 | Q(n+1) Q(n) Q\'(n)', '状态图：T=0 自环保持，T=1 两态互转']}
          sym="1T"
        />
        <Card
          x={328}
          y={192}
          title="SR 触发器（Q(n+1)=S + R'Q）"
          box="Q(n+1) = S + R'Q，约束 SR = 0"
          lines={['S R = 0 0 → 保持；0 1 → 置 0', '1 0 → 置 1；1 1 → 不确定（禁用）', 'D→SR：S=D，R=D\'；JK→SR 需转换']}
          table={['S R 00 01 10 11 | Q(n+1) Q 0 1 不定', '约束 SR=0 源于 SR 锁存器输入不能同时有效']}
          sym="1S/1R"
        />

        <Txt x={320} y={354} size={9.6} color={K.muted}>电路结构（主从、维持阻塞、边沿）与逻辑功能（D、JK、T、SR）无必然联系；同一功能可用不同结构实现</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd5-sr': D5SrLatch,
  'd5-gated': D5GatedSr,
  'd5-dlatch': D5DLatch,
  'd5-msff': D5MasterSlave,
  'd5-functions': D5Functions,
};
