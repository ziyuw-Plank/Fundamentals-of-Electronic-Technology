import type { ComponentType } from 'react';
import { Arrow, Dot, Fig, Gnd, Gate, ICBox, K, Txt, Wire } from '../kit';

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
/* d4-encoder: CD4532 priority encoder and 16-to-4 cascade             */
/* ------------------------------------------------------------------ */
export function D4Encoder({ className }: P) {
  const leftPins: { y: number; label: string; bubble?: boolean }[] = [
    { y: 92, label: 'I7' },
    { y: 113, label: 'I6' },
    { y: 134, label: 'I5' },
    { y: 155, label: 'I4' },
    { y: 176, label: 'I3' },
    { y: 197, label: 'I2' },
    { y: 218, label: 'I1' },
    { y: 239, label: 'I0' },
    { y: 270, label: 'EI' },
  ];
  return (
    <Frame label="CD4532 优先编码器及其级联扩展">
      <g className={className}>
        {/* ---------- single chip ---------- */}
        <ICBox x={155} y={170} w={160} h={230} title="CD4532" sub="8 线-3 线优先编码器" pins={[]} />
        {leftPins.map((p) => (
          <g key={p.label}>
            <Wire points={[[70, p.y], [75, p.y]]} />
            <Txt x={62} y={p.y + 4} anchor="end" size={12} bold>{p.label}</Txt>
          </g>
        ))}
        {[
          { y: 100, label: 'EO' },
          { y: 126, label: 'GS' },
          { y: 174, label: 'Y0' },
          { y: 199, label: 'Y1' },
          { y: 224, label: 'Y2' },
        ].map((p) => (
          <g key={p.label}>
            <Wire points={[[235, p.y], [252, p.y]]} />
            <Txt x={228} y={p.y + 4} anchor="end" size={11} bold>{p.label}</Txt>
          </g>
        ))}
        <Txt x={155} y={315} size={11} color={K.muted}>EI=1 工作，EI=0 禁止（输出全 0）</Txt>
        <Txt x={155} y={333} size={11} color={K.teal} bold>I7 优先 → Y2Y1Y0=111；有编码 GS=1、EO=0</Txt>
        <Txt x={155} y={351} size={11} color={K.muted}>无有效输入：GS=0，EO=1（EI=1 时）</Txt>

        <path d="M270 35 V345" stroke={K.faint} strokeWidth={1.6} strokeDasharray="5 5" />

        {/* ---------- 16-to-4 cascade: two CD4532 + OR gates ---------- */}
        <Txt x={455} y={21} size={12.5} color={K.teal} bold>两片 CD4532 构成 16 线-4 线优先编码器（高位片优先）</Txt>

        {/* top input labels A15..A8 and A7..A0 */}
        {Array.from({ length: 8 }).map((_, i) => {
          const x2 = 299 + i * 16.2;
          const x1 = 469 + i * 16.2;
          const idxHi = 15 - i;
          const idxLo = 7 - i;
          return (
            <g key={i}>
              <Txt x={x2} y={i % 2 === 0 ? 42 : 33} size={8.2} bold>A{idxHi}</Txt>
              <Wire points={[[x2, 46], [x2, 62]]} width={1.6} />
              <Txt x={x1} y={i % 2 === 0 ? 42 : 33} size={8.2} bold>A{idxLo}</Txt>
              <Wire points={[[x1, 46], [x1, 62]]} width={1.6} />
            </g>
          );
        })}

        <rect x={285} y={62} width={130} height={100} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={350} y={86} size={12.5} bold>CD4532 (II)</Txt>
        <Txt x={350} y={101} size={10} color={K.muted}>高位片 I7…I0</Txt>
        <Txt x={293} y={156} anchor="start" size={9} color={K.muted}>EI</Txt>
        <Txt x={407} y={116} anchor="end" size={9} color={K.muted}>EO</Txt>
        <Txt x={350} y={156} size={9} color={K.muted}>GS2 Y2 Y1 Y0</Txt>

        <rect x={455} y={62} width={130} height={100} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={520} y={86} size={12.5} bold>CD4532 (I)</Txt>
        <Txt x={520} y={101} size={10} color={K.muted}>低位片 I7…I0</Txt>
        <Txt x={463} y={156} anchor="start" size={9} color={K.muted}>EI</Txt>
        <Txt x={577} y={116} anchor="end" size={9} color={K.muted}>EO</Txt>
        <Txt x={520} y={156} size={9} color={K.muted}>GS1 Y2 Y1 Y0</Txt>

        {/* EI2 = 1 → EI(II); EO2 → EI(I); EO1 output */}
        <Wire points={[[262, 112], [285, 112]]} />
        <Txt x={256} y={108} anchor="end" size={11} bold>EI2</Txt>
        <Txt x={272} y={126} size={10} color={K.acc} bold>1</Txt>
        <Wire points={[[415, 112], [455, 112]]} />
        <Txt x={435} y={104} size={9} color={K.acc} bold>EO2→EI1</Txt>
        <Wire points={[[585, 112], [606, 112]]} />
        <Txt x={610} y={116} anchor="start" size={10} bold>EO1</Txt>

        {/* bottom vertical stubs from GS/Y pins */}
        {[298, 330, 358, 386].map((x) => (
          <Wire key={`b2-${x}`} points={[[x, 162], [x, 176]]} width={1.8} />
        ))}
        {[468, 500, 528, 556].map((x) => (
          <Wire key={`b1-${x}`} points={[[x, 162], [x, 176]]} width={1.8} />
        ))}

        {/* L3 = GS2 */}
        <Wire points={[[298, 176], [298, 196], [272, 196], [272, 222]]} />
        <Txt x={300} y={254} size={9.5} color={K.teal} bold>L3=GS2</Txt>

        {/* OR gates for L2, L1, L0 */}
        <LogicGate x={450} y={246} kind="OR" />
        <Txt x={504} y={251} anchor="start" size={12.5} bold>L2</Txt>
        <LogicGate x={450} y={290} kind="OR" />
        <Txt x={504} y={295} anchor="start" size={12.5} bold>L1</Txt>
        <LogicGate x={450} y={332} kind="OR" />
        <Txt x={504} y={337} anchor="start" size={12.5} bold>L0</Txt>

        {/* Y2(II) → upper L2; Y2(I) → lower L2 */}
        <Wire points={[[330, 176], [330, 236], [408, 236]]} />
        <Wire points={[[500, 176], [500, 224], [360, 224], [360, 256], [408, 256]]} />
        {/* Y1(II) → lower L1; Y1(I) → upper L1 */}
        <Wire points={[[358, 176], [358, 300], [408, 300]]} />
        <Wire points={[[528, 176], [528, 210], [344, 210], [344, 280], [408, 280]]} />
        {/* Y0(II) → lower L0; Y0(I) → upper L0 */}
        <Wire points={[[386, 176], [386, 342], [408, 342]]} />
        <Wire points={[[556, 176], [556, 200], [326, 200], [326, 322], [408, 322]]} />
        <Dot x={298} y={196} />

        <Txt x={530} y={238} anchor="start" size={9.5} color={K.muted}>Y2(II)+Y2(I)</Txt>
        <Txt x={530} y={282} anchor="start" size={9.5} color={K.muted}>Y1(II)+Y1(I)</Txt>
        <Txt x={530} y={326} anchor="start" size={9.5} color={K.muted}>Y0(II)+Y0(I)</Txt>
        <Txt x={560} y={354} size={9.4} color={K.teal} bold>GS = GS2 + GS1</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* d4-138: 74HC138 decoder + 74HC139 expansion + logic function        */
/* ------------------------------------------------------------------ */
export function D4Decoder138({ className }: P) {
  const leftPins = [
    { y: 102, label: 'E3', bubble: false },
    { y: 127, label: 'E2', bubble: true },
    { y: 152, label: 'E1', bubble: true },
    { y: 196, label: 'A0', bubble: false },
    { y: 220, label: 'A1', bubble: false },
    { y: 244, label: 'A2', bubble: false },
  ];
  const rightPins = Array.from({ length: 8 }).map((_, i) => ({ y: 96 + i * 21.5, label: `Y${i}` }));
  return (
    <Frame label="74HC138 译码器、74HC139 扩展与逻辑函数实现">
      <g className={className}>
        {/* 74HC138 symbol */}
        <ICBox x={165} y={175} w={160} h={240} title="74HC138" sub="3 线-8 线译码器" pins={[]} />
        {leftPins.map((p) => (
          <g key={p.label}>
            <Wire points={[[80, p.y], [85, p.y]]} />
            {p.bubble ? (
              <circle cx={80} cy={p.y} r={3.4} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
            ) : null}
            <Txt x={70} y={p.y + 4} anchor="end" size={12} bold>{p.label}</Txt>
          </g>
        ))}
        {rightPins.map((p) => (
          <g key={p.label}>
            <Wire points={[[245, p.y], [249, p.y]]} />
            <circle cx={252} cy={p.y} r={3.4} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
            <Txt x={262} y={p.y + 4} anchor="start" size={12} bold>{p.label}</Txt>
          </g>
        ))}
        <Txt x={165} y={318} size={11} color={K.teal} bold>使能：E3=1，E2=0，E1=0</Txt>
        <Txt x={165} y={335} size={10.5} color={K.muted}>选中输出为 0，其余为 1</Txt>
        <Txt x={165} y={351} size={10.5} color={K.muted} mono>Y_i' = (E3·E2'·E1'·m_i)'</Txt>

        <path d="M320 28 V350" stroke={K.faint} strokeWidth={1.6} strokeDasharray="5 5" />

        {/* 74HC139 + 4 x 74HC138 expansion */}
        <Txt x={480} y={24} size={12.5} color={K.teal} bold>74HC139 + 4×74HC138 → 5 线-32 线译码器</Txt>

        <rect x={332} y={50} width={100} height={206} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={340} y={71} anchor="start" size={10.2} bold>1/2 74HC139</Txt>
        <Txt x={340} y={86} anchor="start" size={8.6} color={K.muted}>双 2 线-4 线译码器</Txt>
        <Txt x={340} y={132} anchor="start" size={9.3}>E′</Txt>
        <Txt x={340} y={168} anchor="start" size={9.3}>A0=B3</Txt>
        <Txt x={340} y={198} anchor="start" size={9.3}>A1=B4</Txt>
        <Txt x={426} y={65} anchor="end" size={9.2} color={K.muted}>Y0′</Txt>
        <Txt x={426} y={121} anchor="end" size={9.2} color={K.muted}>Y1′</Txt>
        <Txt x={426} y={178} anchor="end" size={9.2} color={K.muted}>Y2′</Txt>
        <Txt x={426} y={235} anchor="end" size={9.2} color={K.muted}>Y3′</Txt>
        {/* E grounded */}
        <Wire points={[[306, 127], [332, 127]]} />
        <Wire points={[[306, 127], [306, 232]]} />
        <Gnd x={306} y={232} />
        <Txt x={390} y={272} size={8.8} color={K.muted}>B3→A0，B4→A1；E′ 接地使能</Txt>

        {/* 4 decoder blocks */}
        {[0, 1, 2, 3].map((k) => {
          const y = 48 + k * 57;
          return (
            <g key={k}>
              <rect x={474} y={y} width={140} height={53} rx={4} fill={K.paper} stroke={K.ink} strokeWidth={1.9} />
              <Txt x={544} y={y + 13} size={10} bold>74HC138 ({['0', 'I', 'II', 'III'][k]})</Txt>
              <Txt x={480} y={y + 25} anchor="start" size={8.1} color={K.muted}>E3=1, E2=0；E1 来自 Y{k}'</Txt>
              <Txt x={480} y={y + 36} anchor="start" size={8.1} color={K.muted}>A2A1A0 = B2B1B0</Txt>
              <Txt x={608} y={y + 47} anchor="end" size={8.6} bold>L{8 * k}…L{8 * k + 7}</Txt>
              <Wire points={[[432, y + 18], [474, y + 18]]} width={1.8} />
              <Txt x={452} y={y + 12} size={8.4} color={K.muted}>Y{k}'</Txt>
            </g>
          );
        })}
        <Txt x={448} y={38} size={9} color={K.acc} bold>+5V</Txt>
        <Txt x={492} y={38} size={9} color={K.acc} bold>B2 B1 B0 并联</Txt>

        {/* function implementation */}
        <rect x={332} y={290} width={298} height={62} rx={5} fill="#eef4f2" stroke={K.faint} strokeWidth={1.4} />
        <Txt x={342} y={306} anchor="start" size={10.2} bold>用 74HC138 实现 L = A'C' + AB</Txt>
        <Txt x={342} y={322} anchor="start" size={9.6} color={K.ink} mono>L = Σm(0,2,6,7) = (Y0'Y2'Y6'Y7')'</Txt>
        <Txt x={342} y={338} anchor="start" size={9.2} color={K.muted}>A2A1A0=A B C；输出接 1 个与非门，E3=1、E2=E1=0</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* d4-151: 74HC151 8-to-1 multiplexer                                  */
/* ------------------------------------------------------------------ */
export function D4Mux151({ className }: P) {
  const dataPins = Array.from({ length: 8 }).map((_, i) => ({ y: 92 + i * 18.5, label: `D${7 - i}` }));
  return (
    <Frame label="74HC151 八选一数据选择器">
      <g className={className}>
        <ICBox x={165} y={175} w={160} h={252} title="74HC151" sub="8 选 1 数据选择器" pins={[]} />
        {dataPins.map((p) => (
          <g key={p.label}>
            <Wire points={[[80, p.y], [85, p.y]]} />
            <Txt x={71} y={p.y + 4} anchor="end" size={11.5} bold>{p.label}</Txt>
          </g>
        ))}
        {/* E active low */}
        <Wire points={[[80, 246], [85, 246]]} />
        <circle cx={80} cy={246} r={3.4} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={71} y={250} anchor="end" size={11.5} bold>E</Txt>

        {/* Y, Ybar */}
        <Wire points={[[245, 120], [262, 120]]} />
        <Txt x={270} y={124} anchor="start" size={13} bold>Y</Txt>
        <Wire points={[[245, 160], [249, 160]]} />
        <circle cx={252} cy={160} r={3.4} fill={K.paper} stroke={K.ink} strokeWidth={1.8} />
        <Txt x={262} y={164} anchor="start" size={13} bold>Y'</Txt>

        {/* select pins at bottom */}
        {[
          { x: 115, label: 'S0' },
          { x: 165, label: 'S1' },
          { x: 215, label: 'S2' },
        ].map((p) => (
          <g key={p.label}>
            <Wire points={[[p.x, 301], [p.x, 322]]} />
            <Txt x={p.x} y={337} size={11.5} bold>{p.label}</Txt>
          </g>
        ))}

        <Txt x={165} y={355} size={9.4} color={K.muted}>E′=0 使能；E′=1 时 Y=0、Y′=1</Txt>

        <path d="M292 28 V348" stroke={K.faint} strokeWidth={1.6} strokeDasharray="5 5" />

        <Txt x={462} y={30} size={12.5} color={K.teal} bold>使能 E′=0 时：Y = Σ Di·mi（i=0…7）</Txt>

        {/* selection table */}
        {Array.from({ length: 8 }).map((_, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = 306 + col * 166;
          const y = 48 + row * 27;
          const s = i.toString(2).padStart(3, '0');
          return (
            <g key={i}>
              <rect x={x} y={y} width={154} height={22} rx={3} fill={i % 2 ? '#f1f5f3' : K.paper} stroke={K.faint} strokeWidth={1} />
              <Txt x={x + 9} y={y + 15} anchor="start" size={10} mono bold>S2S1S0={s}</Txt>
              <Txt x={x + 145} y={y + 15} anchor="end" size={10.5} color={K.acc} mono bold>Y=D{i}</Txt>
            </g>
          );
        })}

        <Txt x={306} y={178} anchor="start" size={10.5} color={K.ink} bold>应用 1 · 实现逻辑函数</Txt>
        <Txt x={306} y={195} anchor="start" size={10} color={K.muted}>L = A'B + AB'（异或）：S1=A，S0=B</Txt>
        <Txt x={306} y={211} anchor="start" size={10} color={K.teal} bold mono>D0=D3=0，D1=D2=1</Txt>

        <Txt x={306} y={236} anchor="start" size={10.5} color={K.ink} bold>应用 2 · 查找表 LUT</Txt>
        <Txt x={306} y={253} anchor="start" size={10} color={K.muted}>A,B,C 接 S2,S1,S0；D0…D7 存真值表 8 位</Txt>
        <Txt x={306} y={269} anchor="start" size={10} color={K.muted}>L=AB+AC+BC=Σm(3,4,6,7) → D3=D4=D6=D7=1</Txt>

        <Txt x={306} y={294} anchor="start" size={10.5} color={K.ink} bold>应用 3 · 16 选 1 扩展（两片 74HC151）</Txt>
        <Txt x={306} y={311} anchor="start" size={10} color={K.muted}>A3=0 使能低片（D0…D7），A3=1 经反相使能高片（D8…D15）</Txt>
        <Txt x={306} y={327} anchor="start" size={10} color={K.muted}>S2S1S0 并联接 A2A1A0；禁用片 Y=0，两片 Y 经或门输出</Txt>
        <Txt x={462} y={347} size={10.5} color={K.teal} bold>Y = (D0m0 + … + D7m7)·E'  （m_i 为最小项）</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* d4-adder: 74HC283 4-bit adder + 74HC85 4-bit comparator             */
/* ------------------------------------------------------------------ */
export function D4Arithmetic({ className }: P) {
  return (
    <Frame label="超前进位加法器 74HC283 与数值比较器 74HC85">
      <g className={className}>
        {/* ================= LEFT: adder ================= */}
        <Txt x={162} y={24} size={12.5} color={K.teal} bold>4 位超前进位加法器 74HC283 / 74LS283</Txt>
        <rect x={44} y={42} width={128} height={142} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={108} y={60} size={12} bold>74HC283</Txt>
        {['B3', 'A3', 'B2', 'A2', 'B1', 'A1', 'B0', 'A0', 'C-1'].map((s, i) => (
          <g key={s}>
            <Txt x={54} y={78 + i * 11.5} anchor="start" size={9.3} bold mono>{s}</Txt>
            <Wire points={[[32, 74 + i * 11.5], [44, 74 + i * 11.5]]} width={1.7} />
          </g>
        ))}
        {['CO', 'S3', 'S2', 'S1', 'S0'].map((s, i) => (
          <g key={s}>
            <Txt x={162} y={78 + i * 14} anchor="end" size={9.3} bold mono>{s}</Txt>
            <Wire points={[[172, 74 + i * 14], [184, 74 + i * 14]]} width={1.7} />
          </g>
        ))}

        {/* 8-bit cascade mini blocks */}
        <rect x={198} y={52} width={114} height={58} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={1.8} />
        <Txt x={255} y={68} size={9.8} bold>74LS283 (1) 低 4 位</Txt>
        <Txt x={204} y={82} anchor="start" size={8.2} color={K.muted}>A3..A0 = A3..A0</Txt>
        <Txt x={204} y={93} anchor="start" size={8.2} color={K.muted}>B3..B0 = B3..B0</Txt>
        <Txt x={204} y={104} anchor="start" size={8.2} color={K.acc} bold mono>C-1 = 0 → S3..S0</Txt>
        <rect x={198} y={128} width={114} height={56} rx={4} fill="#eef4f2" stroke={K.ink} strokeWidth={1.8} />
        <Txt x={255} y={143} size={9.8} bold>74LS283 (2) 高 4 位</Txt>
        <Txt x={204} y={156} anchor="start" size={8.2} color={K.muted}>A7..A4，B7..B4</Txt>
        <Txt x={204} y={167} anchor="start" size={8.2} color={K.acc} bold mono>C-1 ← CO(1)</Txt>
        <Txt x={204} y={178} anchor="start" size={8.2} color={K.muted}>S7..S4，CO → C7</Txt>
        <Wire points={[[255, 110], [255, 128]]} />
        <Txt x={264} y={123} anchor="start" size={8} color={K.muted}>CO→C-1</Txt>
        <Txt x={255} y={202} size={9.5} color={K.teal} bold>片内超前进位，片间串行进位</Txt>

        {/* adder formulas */}
        <Txt x={36} y={224} anchor="start" size={9.6} color={K.ink} bold mono>S_i = A_i ⊕ B_i ⊕ C(i-1)</Txt>
        <Txt x={36} y={240} anchor="start" size={9.2} color={K.ink} bold mono>C_o = A_iB_i + (A_i⊕B_i)C(i-1)</Txt>
        <Txt x={36} y={257} anchor="start" size={8.8} color={K.teal} mono bold>G_i=A_iB_i，P_i=A_i⊕B_i，C_i=G_i+P_iC(i-1)</Txt>
        <Txt x={36} y={274} anchor="start" size={8.6} color={K.muted} mono>C3=G3+P3G2+P3P2G1+P3P2P1G0+P3P2P1P0C-1</Txt>
        <Txt x={36} y={291} anchor="start" size={9.5} color={K.muted}>应用：8421 BCD → 余 3 码，B3..B0 接 0011，C-1=0</Txt>
        <Txt x={36} y={307} anchor="start" size={9.5} color={K.muted}>全加器：S=A⊕B⊕Ci，Co=AB+(A⊕B)Ci；可作奇偶校验</Txt>
        <Txt x={36} y={323} anchor="start" size={9.5} color={K.muted}>半加器：S=A⊕B，C=AB（不考虑低位进位）</Txt>
        <Txt x={36} y={341} anchor="start" size={9.3} color={K.teal} bold>C-1=0 时 C3 为 4 位进位输出；C-1 可作进位输入</Txt>

        <path d="M326 26 V348" stroke={K.faint} strokeWidth={1.6} strokeDasharray="5 5" />

        {/* ================= RIGHT: comparator ================= */}
        <Txt x={482} y={24} size={12.5} color={K.teal} bold>4 位数值比较器 74HC85</Txt>
        <rect x={362} y={42} width={132} height={150} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={428} y={60} size={12} bold>74HC85</Txt>
        {['A3 B3', 'A2 B2', 'A1 B1', 'A0 B0'].map((s, i) => (
          <g key={s}>
            <Txt x={372} y={80 + i * 16} anchor="start" size={9.5} bold mono>{s}</Txt>
            <Wire points={[[346, 76 + i * 16], [362, 76 + i * 16]]} width={1.7} />
          </g>
        ))}
        {['IA>B', 'IA<B', 'IA=B'].map((s, i) => (
          <g key={s}>
            <Txt x={372} y={144 + i * 14} anchor="start" size={9} mono>{s}</Txt>
            <Wire points={[[346, 140 + i * 14], [362, 140 + i * 14]]} width={1.7} />
          </g>
        ))}
        {['FA>B', 'FA<B', 'FA=B'].map((s, i) => (
          <g key={s}>
            <Txt x={484} y={96 + i * 16} anchor="end" size={9} mono>{s}</Txt>
            <Wire points={[[494, 92 + i * 16], [510, 92 + i * 16]]} width={1.7} />
          </g>
        ))}

        {/* comparator notes/formulas */}
        <Txt x={522} y={62} anchor="start" size={9.6} color={K.ink} bold>1 位比较</Txt>
        <Txt x={522} y={78} anchor="start" size={8.6} color={K.muted} mono>FA&gt;B = A·B'</Txt>
        <Txt x={522} y={94} anchor="start" size={8.6} color={K.muted} mono>FA&lt;B = A'·B</Txt>
        <Txt x={522} y={110} anchor="start" size={8.6} color={K.muted} mono>FA=B = A'B' + AB</Txt>
        <Txt x={522} y={128} anchor="start" size={9.2} color={K.ink} bold>多位：高位优先</Txt>
        <Txt x={522} y={143} anchor="start" size={8.2} color={K.muted} mono>FA&gt;B = (A3&gt;B3) +</Txt>
        <Txt x={522} y={156} anchor="start" size={8.2} color={K.muted} mono>(A3=B3)(A2&gt;B2)+…</Txt>

        <Txt x={344} y={214} anchor="start" size={9.6} color={K.ink} bold>功能表要点（A3..A0 与 B3..B0 从高到低逐位比较）</Txt>
        <Txt x={344} y={230} anchor="start" size={9} color={K.muted}>最高位不相等 → 立即决定；高位相等才比较低位</Txt>
        <Txt x={344} y={246} anchor="start" size={8.8} color={K.muted}>4 位全相等 → 输出由级联输入 IA&gt;B、IA&lt;B、IA=B 决定</Txt>
        <Txt x={344} y={262} anchor="start" size={8.8} color={K.muted} mono>IA=B=1 → FA=B=1；IA&gt;B=1 → FA&gt;B=1</Txt>
        <Txt x={344} y={276} anchor="start" size={8.8} color={K.muted} mono>IA&lt;B=1 → FA&lt;B=1；输入 110 → 输出全 0</Txt>

        <Txt x={344} y={298} anchor="start" size={9.8} color={K.ink} bold>位数扩展</Txt>
        <Txt x={344} y={314} anchor="start" size={8.7} color={K.muted}>8 位：低位片 IA=B=1，其余 0；高位片接低位片输出</Txt>
        <Txt x={344} y={330} anchor="start" size={8.7} color={K.muted}>16 位：串联扩展（逐片传递）或并联扩展（高位片先比较）</Txt>
        <Txt x={482} y={350} size={9.6} color={K.teal} bold>74HC85 可级联，级联输入端不悬空</Txt>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* d4-sevenseg: 74HC4511 + common-cathode display + PLD types          */
/* ------------------------------------------------------------------ */
export function D4SevenSeg({ className }: P) {
  const segs = [
    { id: 'a', x1: 388, y1: 92, x2: 430, y2: 92, on: true, lx: 409, ly: 85 },
    { id: 'b', x1: 436, y1: 96, x2: 436, y2: 140, on: false, lx: 447, ly: 118 },
    { id: 'c', x1: 436, y1: 150, x2: 436, y2: 194, on: true, lx: 447, ly: 176 },
    { id: 'd', x1: 388, y1: 198, x2: 430, y2: 198, on: true, lx: 409, ly: 212 },
    { id: 'e', x1: 382, y1: 150, x2: 382, y2: 194, on: false, lx: 375, ly: 176 },
    { id: 'f', x1: 382, y1: 96, x2: 382, y2: 140, on: true, lx: 375, ly: 118 },
    { id: 'g', x1: 388, y1: 145, x2: 430, y2: 145, on: true, lx: 409, ly: 140 },
  ];
  return (
    <Frame label="74HC4511 七段显示译码器与组合 PLD 分类">
      <g className={className}>
        {/* ---------- 74HC4511 ---------- */}
        <rect x={92} y={38} width={126} height={208} rx={5} fill={K.paper} stroke={K.ink} strokeWidth={2.2} />
        <Txt x={155} y={58} size={12.5} bold>74HC4511</Txt>
        <Txt x={155} y={73} size={9.5} color={K.muted}>CMOS 七段显示译码器</Txt>
        {['D3', 'D2', 'D1', 'D0'].map((s, i) => (
          <g key={s}>
            <Txt x={102} y={98 + i * 17} anchor="start" size={10} bold mono>{s}</Txt>
            <Wire points={[[74, 94 + i * 17], [92, 94 + i * 17]]} width={1.7} />
          </g>
        ))}
        {/* LE, BL, LT */}
        {[
          { y: 188, label: 'LE', inv: false, value: '0' },
          { y: 208, label: 'BL', inv: true, value: '1' },
          { y: 228, label: 'LT', inv: true, value: '1' },
        ].map((p) => (
          <g key={p.label}>
            <Txt x={102} y={p.y + 4} anchor="start" size={9.6} bold>{p.label}</Txt>
            <Wire points={[[74, p.y], [92, p.y]]} width={1.7} />
            {p.inv ? <circle cx={82} cy={p.y} r={3.2} fill={K.paper} stroke={K.ink} strokeWidth={1.7} /> : null}
            <Txt x={66} y={p.y + 4} anchor="end" size={9.5} color={K.acc} bold>{p.value}</Txt>
          </g>
        ))}

        {/* outputs a-g */}
        {['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((s, i) => {
          const y = 86 + i * 21;
          return (
            <g key={s}>
              <Txt x={208} y={y + 4} anchor="end" size={9.6} bold>{s}</Txt>
              <Wire points={[[218, y], [252, y]]} width={1.7} />
              <rect x={254} y={y - 5} width={30} height={10} rx={2} fill={K.paper} stroke={K.ink} strokeWidth={1.6} />
              <Wire points={[[284, y], [362, y]]} width={1.7} />
              <Txt x={332} y={y - 7} size={8.2} color={K.muted}>200Ω~1kΩ</Txt>
            </g>
          );
        })}

        {/* display body */}
        <rect x={362} y={66} width={96} height={152} rx={8} fill={K.paper} stroke={K.ink} strokeWidth={2.4} />
        {segs.map((s) => (
          <g key={s.id}>
            <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={s.on ? K.acc : K.faint} strokeWidth={s.on ? 6 : 3} strokeLinecap="round" />
            <Txt x={s.lx} y={s.ly} size={8.2} color={s.on ? K.ink : K.muted} bold={s.on}>{s.id}</Txt>
          </g>
        ))}
        {/* common cathode to ground */}
        <Wire points={[[458, 190], [486, 190], [486, 224]]} />
        <Gnd x={486} y={224} />
        <Txt x={510} y={212} anchor="start" size={9.5} color={K.muted}>共阴极接地</Txt>
        <Txt x={362} y={234} size={9.5} color={K.teal} bold>显示“5”：a f g c d = 1</Txt>

        {/* notes right */}
        <Txt x={544} y={64} anchor="start" size={10.2} color={K.ink} bold>74HC4511 控制端</Txt>
        <Txt x={544} y={80} anchor="start" size={9.1} color={K.muted}>LE=0 译码；LE=1 锁存</Txt>
        <Txt x={544} y={96} anchor="start" size={9.1} color={K.muted}>BL'=0 灭灯（全 0）</Txt>
        <Txt x={544} y={112} anchor="start" size={9.1} color={K.muted}>LT'=0 灯测试（全 1）</Txt>
        <Txt x={544} y={128} anchor="start" size={9.1} color={K.muted}>1010~1111 输入：全灭</Txt>
        <Txt x={544} y={148} anchor="start" size={9.6} color={K.ink} bold>动态显示</Txt>
        <Txt x={544} y={162} anchor="start" size={8.8} color={K.muted}>4 位共阴极管，位选</Txt>
        <Txt x={544} y={175} anchor="start" size={8.8} color={K.muted}>A1A0 经译码轮流选通，</Txt>
        <Txt x={544} y={188} anchor="start" size={8.8} color={K.muted}>25Hz~100Hz 视觉暂留</Txt>

        {/* ---------- PLD strip ---------- */}
        <path d="M24 250 H616" stroke={K.faint} strokeWidth={1.4} strokeDasharray="5 5" />
        <Txt x={24} y={268} anchor="start" size={10.5} color={K.ink} bold>组合可编程逻辑器件（PLD）：与阵列 + 或阵列</Txt>

        {[
          { x: 158, title: 'PROM', a: '与阵列固定', o: '或阵列可编程', fill: '#f6efe9' },
          { x: 332, title: 'PLA', a: '与阵列可编程', o: '或阵列可编程', fill: '#eef4f2' },
          { x: 506, title: 'PAL / GAL', a: '与阵列可编程', o: '或阵列固定', fill: '#eef4f2' },
        ].map((b) => (
          <g key={b.title}>
            <rect x={b.x - 78} y={278} width={156} height={62} rx={5} fill={b.fill} stroke={K.ink} strokeWidth={1.8} />
            <Txt x={b.x} y={295} size={11.5} bold>{b.title}</Txt>
            <Txt x={b.x} y={312} size={9.3} color={K.ink}>{b.a}</Txt>
            <Txt x={b.x} y={326} size={9.3} color={K.ink}>{b.o}</Txt>
          </g>
        ))}
        <Txt x={320} y={355} size={9.4} color={K.muted}>GAL 用浮栅 EEPROM 工艺可电擦写；组合输出由或阵列直接输出，寄存器输出构成时序方式</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd4-encoder': D4Encoder,
  'd4-138': D4Decoder138,
  'd4-151': D4Mux151,
  'd4-adder': D4Arithmetic,
  'd4-sevenseg': D4SevenSeg,
};
