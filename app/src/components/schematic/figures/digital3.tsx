import type { ComponentType } from 'react';
import { BJT, D, Dot, Fig, Gnd, Gate, K, R, Rail, Sym, Txt, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

/** Vertical enhancement MOSFET: gate pin (x-40, y), drain (x, y-42), source (x, y+42). */
function MosV({ x, y, label, p = false }: { x: number; y: number; label?: string; p?: boolean }) {
  return (
    <g>
      <path d={`M${x} ${y - 42} V${y - 18} M${x} ${y + 18} V${y + 42}`} stroke={K.ink} strokeWidth={2.4} fill="none" />
      <path d={`M${x} ${y - 18} V${y + 18}`} stroke={K.ink} strokeWidth={2.4} />
      <path d={`M${x - 14} ${y - 17} V${y + 17}`} stroke={K.ink} strokeWidth={2.4} />
      <path d={`M${x - 40} ${y} H${x - (p ? 22 : 14)}`} stroke={K.ink} strokeWidth={2.4} />
      {p ? <circle cx={x - 18} cy={y} r={4} fill={K.paper} stroke={K.ink} strokeWidth={2} /> : null}
      {label ? (
        <Txt x={x + 12} y={y - 22} size={13} bold anchor="start">{label}</Txt>
      ) : null}
    </g>
  );
}

/* 1. CMOS inverter + voltage transfer characteristic */
export function D3Inverter({ className }: P) {
  return (
    <Frame label="CMOS 反相器电路与电压传输特性">
      <g className={className}>
        <Txt x={20} y={26} size={13.5} bold anchor="start">CMOS 反相器（V_DD = 5 V，V_TN = 2 V，V_TP = −2 V）</Txt>
        <Rail x={215} y={72} label="+V_DD (+5V)" />
        <Wire points={[[215, 72], [215, 80]]} />
        <MosV x={215} y={122} p label="T_P" />
        <MosV x={215} y={238} label="T_N" />
        <Wire points={[[215, 164], [215, 178], [215, 196]]} />
        <Dot x={215} y={178} />
        <Wire points={[[215, 178], [298, 178]]} />
        <circle cx={298} cy={178} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Gnd x={215} y={282} />
        {/* input */}
        <circle cx={70} cy={178} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[70, 178], [112, 178]]} />
        <Wire points={[[112, 122], [112, 238]]} />
        <Wire points={[[112, 122], [175, 122]]} />
        <Wire points={[[112, 238], [175, 238]]} />
        <Dot x={112} y={178} />
        <Txt x={56} y={183} size={14} bold anchor="end" color={K.teal}>v_I</Txt>
        <Txt x={310} y={183} size={14} bold anchor="start" color={K.teal}>v_O</Txt>
        <Txt x={20} y={312} size={11.5} anchor="start" color={K.muted}>v_I = 0 V：T_N 截止、T_P 导通 → v_O = 5 V</Txt>
        <Txt x={20} y={330} size={11.5} anchor="start" color={K.muted}>v_I = 5 V：T_N 导通、T_P 截止 → v_O = 0 V</Txt>
        <Txt x={20} y={348} size={11.5} anchor="start" color={K.teal} bold>两管互补：稳态总有一管截止，静态功耗几乎为零</Txt>

        <Wire points={[[332, 44], [332, 344]]} color={K.faint} width={1.4} />

        {/* VTC */}
        <Txt x={470} y={26} size={13.5} bold>电压传输特性 v_O = f(v_I)</Txt>
        <Wire points={[[390, 286], [608, 286]]} width={2} />
        <Wire points={[[390, 286], [390, 76]]} width={2} />
        <path d="M382 86 L390 74 L398 86" stroke={K.ink} strokeWidth={2} fill="none" />
        <path d="M598 280 L610 286 L598 292" stroke={K.ink} strokeWidth={2} fill="none" />
        <Txt x={382} y={74} size={11.5} color={K.muted} anchor="end">v_O/V</Txt>
        <Txt x={606} y={306} size={11.5} color={K.muted} anchor="end">v_I/V</Txt>
        <Txt x={380} y={100} size={11} color={K.muted} anchor="end">5</Txt>
        <Txt x={380} y={290} size={11} color={K.muted} anchor="end">0</Txt>
        {[1, 2, 3, 4, 5].map((v) => (
          <g key={v}>
            <Wire points={[[390 + v * 42, 286], [390 + v * 42, 291]]} width={1.4} />
            <Txt x={390 + v * 42} y={302} size={10} color={K.muted}>{v}</Txt>
          </g>
        ))}
        <Wire points={[[390, 96], [442, 96]]} color={K.muted} width={1.2} dashed />
        <Wire points={[[495, 84], [495, 286]]} color={K.teal} width={1.4} dashed />
        <Txt x={495} y={322} size={11.5} color={K.teal} bold>V_DD / 2</Txt>
        <path
          d="M392 96 H440 C464 96 478 102 485 130 C491 156 491 190 497 226 C503 258 515 274 538 280 C556 284 580 286 602 286"
          stroke={K.acc}
          strokeWidth={3}
          fill="none"
        />
        {[
          [396, 96, 'A'],
          [440, 96, 'B'],
          [488, 140, 'C'],
          [497, 232, 'D'],
          [540, 280, 'E'],
          [586, 286, 'F'],
        ].map(([x, y, l]) => (
          <g key={String(l)}>
            <Dot x={Number(x)} y={Number(y)} color={K.acc} r={3} />
            <Txt x={Number(x) + (l === 'C' || l === 'D' ? 10 : l === 'F' ? -4 : 0)} y={Number(y) + (l === 'A' || l === 'B' ? -9 : l === 'E' ? 15 : l === 'C' ? 4 : -8)} size={11} bold color={K.acc}>
              {l}
            </Txt>
          </g>
        ))}
        <Txt x={402} y={342} size={10} color={K.muted} anchor="start">A–B：T_N 截止，T_P 可变电阻区（v_O≈V_DD）</Txt>
        <Txt x={402} y={356} size={10} color={K.muted} anchor="start">B–D：饱和区（陡降）；D–F：T_N 可变电阻，T_P 截止</Txt>
      </g>
    </Frame>
  );
}

/* 2. CMOS NAND and NOR at transistor level */
export function D3NandNor({ className }: P) {
  return (
    <Frame label="CMOS 与非门与或非门的晶体管级电路">
      <g className={className}>
        <Txt x={20} y={24} size={13.5} bold anchor="start">CMOS 与非门：NMOS 串联、PMOS 并联</Txt>
        <Txt x={190} y={44} size={11.5} color={K.muted}>+V_DD (+5V)</Txt>
        <Wire points={[[134, 58], [252, 58]]} />
        <MosV x={150} y={100} p label="T_P1" />
        <MosV x={230} y={100} p label="T_P2" />
        <Wire points={[[150, 142], [150, 166]]} />
        <Wire points={[[230, 142], [230, 166]]} />
        <Wire points={[[150, 166], [270, 166]]} />
        <Dot x={150} y={166} />
        <Dot x={230} y={166} />
        <Txt x={280} y={170} size={13.5} bold color={K.teal} anchor="start">L</Txt>
        <Wire points={[[195, 166], [195, 168]]} />
        <Dot x={195} y={166} />
        <MosV x={195} y={210} label="T_N1" />
        <MosV x={195} y={283} label="T_N2" />
        <Wire points={[[195, 252], [195, 241]]} />
        <Gnd x={195} y={325} />
        <Txt x={104} y={104} size={12.5} bold color={K.teal} anchor="end">A</Txt>
        <Txt x={184} y={104} size={12.5} bold color={K.teal} anchor="end">B</Txt>
        <Txt x={149} y={214} size={12.5} bold color={K.teal} anchor="end">A</Txt>
        <Txt x={149} y={287} size={12.5} bold color={K.teal} anchor="end">B</Txt>
        <Txt x={24} y={338} size={16} bold color={K.teal} anchor="start">L = (A·B)′</Txt>
        <Txt x={24} y={354} size={10.5} color={K.muted} anchor="start">任一输入为 0 → 下拉断开、上拉导通 → L = 1</Txt>

        <Wire points={[[316, 44], [316, 344]]} color={K.faint} width={1.4} />

        <Txt x={334} y={24} size={13.5} bold anchor="start">CMOS 或非门：PMOS 串联、NMOS 并联</Txt>
        <Txt x={476} y={44} size={11.5} color={K.muted}>+V_DD (+5V)</Txt>
        <Wire points={[[420, 58], [536, 58]]} />
        <MosV x={470} y={100} p label="T_P1" />
        <MosV x={470} y={172} p label="T_P2" />
        <Wire points={[[470, 142], [470, 130]]} />
        <Wire points={[[470, 214], [470, 236]]} />
        <Wire points={[[415, 236], [525, 236]]} />
        <Dot x={470} y={236} />
        <Dot x={415} y={236} />
        <Dot x={525} y={236} />
        <Wire points={[[525, 236], [578, 236]]} />
        <Txt x={590} y={241} size={13.5} bold color={K.teal} anchor="start">L</Txt>
        <MosV x={415} y={286} label="T_N1" />
        <MosV x={525} y={286} label="T_N2" />
        <Wire points={[[415, 236], [415, 244]]} />
        <Wire points={[[525, 236], [525, 244]]} />
        <Wire points={[[415, 328], [415, 330], [525, 330], [525, 328]]} />
        <Gnd x={470} y={330} />
        <Txt x={424} y={104} size={12.5} bold color={K.teal} anchor="end">A</Txt>
        <Txt x={424} y={176} size={12.5} bold color={K.teal} anchor="end">B</Txt>
        <Txt x={369} y={290} size={12.5} bold color={K.teal} anchor="end">A</Txt>
        <Txt x={479} y={290} size={12.5} bold color={K.teal} anchor="end">B</Txt>
        <Txt x={334} y={338} size={16} bold color={K.teal} anchor="start">L = (A + B)′</Txt>
        <Txt x={334} y={354} size={10.5} color={K.muted} anchor="start">任一输入为 1 → 下拉导通、上拉断开 → L = 0</Txt>
      </g>
    </Frame>
  );
}

/* 3. OD NAND gates wired-AND with pull-up Rp and Rp limits */
export function D3Od({ className }: P) {
  const OdNand = ({ x, y }: { x: number; y: number }) => (
    <g>
      <Gate x={x} y={y} kind="NAND" />
      <path
        d={`M${x - 6} ${y - 8} L${x + 2} ${y} L${x - 6} ${y + 8} L${x - 14} ${y} Z`}
        fill={K.paper}
        stroke={K.ink}
        strokeWidth={1.8}
      />
      <path d={`M${x - 14} ${y} H${x + 2}`} stroke={K.ink} strokeWidth={1.4} />
    </g>
  );
  return (
    <Frame label="CMOS 漏极开路门、外接上拉电阻与线与">
      <g className={className}>
        <Txt x={20} y={24} size={13.5} bold anchor="start">CMOS 漏极开路（OD）门：外接 R_P 实现“线与”</Txt>
        <Txt x={250} y={20} size={12} color={K.muted}>+V_DD</Txt>
        <Wire points={[[250, 26], [250, 32]]} />
        <R x={250} y={76} rot={90} label="R_P" labelPos="right" />
        <Wire points={[[250, 120], [250, 214]]} />
        <Dot x={250} y={118} />
        <Dot x={250} y={214} />
        <Dot x={250} y={170} />
        <Wire points={[[250, 170], [312, 170]]} />
        <Txt x={322} y={175} size={14} bold color={K.teal} anchor="start">L</Txt>
        <OdNand x={130} y={118} />
        <OdNand x={130} y={214} />
        <Wire points={[[167, 118], [250, 118]]} />
        <Wire points={[[167, 214], [250, 214]]} />
        <Txt x={80} y={112} size={12.5} bold color={K.teal} anchor="end">A</Txt>
        <Txt x={80} y={132} size={12.5} bold color={K.teal} anchor="end">B</Txt>
        <Txt x={80} y={208} size={12.5} bold color={K.teal} anchor="end">C</Txt>
        <Txt x={80} y={228} size={12.5} bold color={K.teal} anchor="end">D</Txt>
        <Txt x={24} y={290} size={14.5} bold color={K.teal} anchor="start" mono>L = (AB)′ · (CD)′ = (AB + CD)′</Txt>
        <Txt x={24} y={314} size={11} color={K.muted} anchor="start">任一 OD 门输出低 → 总线为低；全部截止时由 R_P 把 L 拉高。</Txt>
        <Txt x={24} y={334} size={11} color={K.muted} anchor="start">多个 OD 门输出可直接并接（线与），普通 CMOS 推挽输出不能并接。</Txt>
        <Txt x={24} y={352} size={11} color={K.acc} anchor="start" bold>工作时必须外接电源与上拉电阻，与非逻辑不变。</Txt>

        <Wire points={[[390, 44], [390, 344]]} color={K.faint} width={1.4} />

        <Txt x={404} y={74} size={13.5} bold anchor="start">上拉电阻 R_P 的约束</Txt>
        <Txt x={404} y={116} size={12.5} bold color={K.teal} anchor="start">① 输出低电平（灌电流限制）</Txt>
        <Txt x={404} y={137} size={11.5} anchor="start" mono>R_P(min) = (V_DD − V_OL(max))</Txt>
        <Txt x={404} y={153} size={11.5} anchor="start" mono>　　　　 ÷ (I_OL(max) − I_IL(total))</Txt>
        <Txt x={404} y={171} size={10.5} color={K.muted} anchor="start">R_P 太小 → 灌电流超过 I_OL(max)</Txt>

        <Txt x={404} y={206} size={12.5} bold color={K.acc} anchor="start">② 输出高电平（漏电流限制）</Txt>
        <Txt x={404} y={227} size={11.5} anchor="start" mono>R_P(max) = (V_DD − V_IH(min))</Txt>
        <Txt x={404} y={243} size={11.5} anchor="start" mono>　　　　 ÷ (I_OH(total) + I_IH(total))</Txt>
        <Txt x={404} y={261} size={10.5} color={K.muted} anchor="start">R_P 太大 → 高电平低于 V_IH(min)</Txt>

        <Txt x={404} y={294} size={11} color={K.muted} anchor="start">• R_P 越小，负载电容充电越快、速度越高，但功耗越大</Txt>
        <Txt x={404} y={312} size={11} color={K.muted} anchor="start">• R_P 越大，功耗越小，但上升沿变慢、易受干扰</Txt>
        <Txt x={404} y={332} size={11} color={K.teal} anchor="start" bold>低电平不漏灌电流，高电平不低于 V_IH(min)。</Txt>
      </g>
    </Frame>
  );
}

/* 4. Tri-state gate + CMOS transmission gate */
export function D3Tsg({ className }: P) {
  return (
    <Frame label="三态输出门与 CMOS 传输门">
      <g className={className}>
        <Txt x={20} y={24} size={13.5} bold anchor="start">三态（TSL）输出门</Txt>
        {/* tri-state buffer */}
        <circle cx={46} cy={108} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[46, 108], [90, 108]]} />
        <path d="M90 82 L138 108 L90 134 Z" fill={K.paper} stroke={K.ink} strokeWidth={2.4} />
        <Wire points={[[138, 108], [200, 108]]} />
        <circle cx={200} cy={108} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[112, 124], [112, 148]]} />
        <Txt x={34} y={113} size={13} bold color={K.teal} anchor="end">A</Txt>
        <Txt x={212} y={113} size={13} bold color={K.teal} anchor="start">L</Txt>
        <Txt x={112} y={163} size={12} bold>EN</Txt>
        {/* truth table */}
        <Txt x={30} y={190} size={11.5} color={K.muted} anchor="start">功能表</Txt>
        {['EN', 'A', 'L'].map((h, i) => {
          const x = [60, 122, 174][i];
          const w = [62, 52, 84][i];
          return (
            <g key={h}>
              <rect x={x} y={198} width={w} height={24} fill="#eef4f2" stroke={K.ink} strokeWidth={1.6} />
              <Txt x={x + w / 2} y={215} size={12} bold>{h}</Txt>
            </g>
          );
        })}
        {[
          ['1', '0', '0'],
          ['1', '1', '1'],
          ['0', '×', '高阻 Z'],
        ].map((r, ri) =>
          r.map((v, ci) => {
            const x = [60, 122, 174][ci];
            const w = [62, 52, 84][ci];
            return (
              <g key={`${ri}-${ci}`}>
                <rect x={x} y={222 + ri * 24} width={w} height={24} fill={K.paper} stroke={K.ink} strokeWidth={1.3} />
                <Txt x={x + w / 2} y={238 + ri * 24} size={ci === 2 && ri === 2 ? 11 : 12} bold={ri === 2 && ci === 2} color={ri === 2 && ci === 2 ? K.acc : K.ink} mono={ci < 2}>
                  {v}
                </Txt>
              </g>
            );
          }),
        )}
        <Txt x={26} y={314} size={11.5} color={K.muted} anchor="start">EN = 1：同相传输 L = A；EN = 0：输出高阻（Z）。</Txt>
        <Txt x={26} y={334} size={11.5} color={K.muted} anchor="start">数据总线：任一时刻只允许一个门使能，其余门高阻，</Txt>
        <Txt x={26} y={352} size={11.5} color={K.muted} anchor="start">否则多个门同时驱动总线会产生低阻冲突。</Txt>

        <Wire points={[[300, 44], [300, 344]]} color={K.faint} width={1.4} />

        <Txt x={316} y={24} size={13.5} bold anchor="start">CMOS 传输门（双向模拟开关）</Txt>
        {/* left/right nodes */}
        <Dot x={380} y={130} />
        <Dot x={548} y={130} />
        <Wire points={[[380, 130], [380, 96], [442, 96]]} />
        <Wire points={[[380, 130], [380, 168], [442, 168]]} />
        <Wire points={[[506, 96], [548, 96], [548, 130]]} />
        <Wire points={[[506, 168], [548, 168], [548, 130]]} />
        {/* TP (top) */}
        <path d="M442 96 H506" stroke={K.ink} strokeWidth={2.8} />
        <path d="M446 84 H502" stroke={K.ink} strokeWidth={2.8} />
        <Wire points={[[474, 84], [474, 62]]} />
        <Txt x={474} y={52} size={13} bold>C̄</Txt>
        <Txt x={518} y={88} size={12} bold color={K.muted} anchor="start">T_P</Txt>
        {/* TN (bottom) */}
        <path d="M442 168 H506" stroke={K.ink} strokeWidth={2.8} />
        <path d="M446 180 H502" stroke={K.ink} strokeWidth={2.8} />
        <Wire points={[[474, 180], [474, 200]]} />
        <Txt x={474} y={216} size={13} bold>C</Txt>
        <Txt x={518} y={180} size={12} bold color={K.muted} anchor="start">T_N</Txt>
        <Txt x={370} y={134} size={13} bold color={K.teal} anchor="end">v_I / v_O</Txt>
        <Txt x={558} y={134} size={13} bold color={K.teal} anchor="start">v_O / v_I</Txt>

        <Txt x={316} y={248} size={11.5} anchor="start" color={K.teal} bold>C = 1、C̄ = 0：T_N、T_P 均导通，v_O = v_I（双向）</Txt>
        <Txt x={316} y={268} size={11.5} anchor="start" color={K.muted}>C = 0、C̄ = 1：两管均截止，输入与输出之间高阻</Txt>
        <Txt x={316} y={292} size={10.5} anchor="start" color={K.muted}>v_I = 0～3 V 主要经 T_N；2～5 V 主要经 T_P；2～3 V 两管并联。</Txt>
        <Txt x={316} y={312} size={10.5} anchor="start" color={K.muted}>传输高电平时无阈值损失，可作模拟开关、数据选择器、异或门。</Txt>
        <Txt x={316} y={336} size={10.5} anchor="start" color={K.muted}>控制端 C 与 C̄ 必须互补；两管并联使 0～V_DD 全范围导通。</Txt>
      </g>
    </Frame>
  );
}

/* 5. TTL inverter internal circuit (totem-pole output) */
export function D3Ttl({ className }: P) {
  return (
    <Frame label="TTL 反相器内部电路">
      <g className={className}>
        <Txt x={20} y={20} size={13.5} bold anchor="start">TTL 反相器（图腾柱输出）内部电路</Txt>
        <Wire points={[[76, 44], [582, 44]]} />
        <Txt x={548} y={36} size={12.5} bold>V_CC (5V)</Txt>

        {/* input T1 */}
        <circle cx={36} cy={148} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Wire points={[[36, 148], [70, 148]]} />
        <Txt x={26} y={153} size={13} bold color={K.teal} anchor="end">v_I</Txt>
        <BJT x={100} y={148} type="npn" />
        <Sym x={144} y={128} main="T" sub="1" size={14} />
        {/* Rb1 */}
        <R x={124} y={80} rot={90} label="R_b1" value="4 kΩ" labelPos="right" />
        <Wire points={[[124, 44], [124, 36]]} />
        <Wire points={[[124, 108], [124, 124]]} />
        <Dot x={124} y={44} />

        {/* T2 + Rc2 + Re2 */}
        <Wire points={[[124, 188], [160, 188], [160, 152], [185, 152]]} />
        <BJT x={215} y={152} type="npn" />
        <Sym x={258} y={132} main="T" sub="2" size={14} />
        <R x={239} y={80} rot={90} label="R_c2" value="1.6 kΩ" labelPos="right" />
        <Wire points={[[239, 44], [239, 36]]} />
        <Dot x={239} y={44} />
        <Wire points={[[239, 112], [239, 124]]} />
        <R x={239} y={232} rot={90} label="R_e2" value="1 kΩ" labelPos="right" />
        <Wire points={[[239, 192], [239, 188]]} />
        <Gnd x={239} y={276} />
        <Dot x={239} y={192} />

        {/* T3 */}
        <Wire points={[[239, 192], [266, 192], [266, 275], [302, 275]]} />
        <BJT x={330} y={275} type="npn" />
        <Sym x={296} y={304} main="T" sub="3" size={14} />
        <Gnd x={354} y={315} />
        <Wire points={[[354, 315], [354, 315]]} />

        {/* T2 collector to T4 base */}
        <Wire points={[[239, 112], [270, 112], [270, 134], [402, 134]]} />
        <Dot x={239} y={112} />
        <BJT x={432} y={134} type="npn" />
        <Sym x={414} y={112} main="T" sub="4" size={14} />
        <R x={456} y={72} rot={90} label="R_c4" value="130 Ω" labelPos="right" />
        <Dot x={456} y={44} />

        {/* diode D */}
        <Wire points={[[456, 174], [456, 176]]} />
        <D x={456} y={206} rot={90} kind="diode" label="D" labelPos="right" />
        <Wire points={[[456, 236], [456, 254]]} />

        {/* T3 collector to output */}
        <Wire points={[[354, 235], [390, 235], [390, 254], [456, 254]]} />
        <Dot x={456} y={254} />
        <Wire points={[[456, 254], [574, 254]]} />
        <circle cx={574} cy={254} r={3.5} fill={K.paper} stroke={K.ink} strokeWidth={2} />
        <Txt x={586} y={259} size={13.5} bold color={K.teal} anchor="start">v_O</Txt>

        {/* load resistor */}
        <Dot x={516} y={254} />
        <R x={516} y={290} rot={90} label="负载" labelPos="right" />
        <Gnd x={516} y={334} />

        {/* annotations */}
        <Txt x={20} y={268} size={11} bold anchor="start" color={K.ink}>v_I = 0.2 V（低电平）</Txt>
        <Txt x={20} y={283} size={10.5} anchor="start" color={K.muted}>T1 深度饱和，V_B1 = 0.9 V</Txt>
        <Txt x={20} y={298} size={10.5} anchor="start" color={K.muted}>T2、T3 截止；T4、D 导通</Txt>
        <Txt x={20} y={313} size={10.5} anchor="start" color={K.teal} bold>v_O = 5 − 0.7 − 0.7 = 3.6 V</Txt>
        <Txt x={20} y={332} size={10.5} anchor="start" color={K.muted}>逻辑：L = A′</Txt>
        <Txt x={168} y={340} size={9.5} anchor="start" color={K.ink}>v_I = 3.6 V：T2、T3 饱和</Txt>
        <Txt x={168} y={354} size={9.5} anchor="start" color={K.teal} bold>T4、D 截止 → v_O = V_CES3 = 0.2 V</Txt>
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd3-inverter': D3Inverter,
  'd3-nand-nor': D3NandNor,
  'd3-od': D3Od,
  'd3-tsg': D3Tsg,
  'd3-ttl': D3Ttl,
};
