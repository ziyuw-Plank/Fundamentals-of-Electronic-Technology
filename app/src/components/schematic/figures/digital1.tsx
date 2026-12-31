import type { ComponentType } from 'react';
import type { Pt } from '../kit';
import { Dot, Fig, Gate, K, Txt, Wave, Wire } from '../kit';

type P = { className?: string };

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Fig viewBox="0 0 640 360" label={label}>
      {children}
    </Fig>
  );
}

/* 1. Analog vs digital signal + binary counting waveform */
export function D1Signals({ className }: P) {
  const sine: Pt[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    sine.push([64 + t * 215, 104 - 30 * Math.sin(t * Math.PI * 4)]);
  }
  const rows = [0, 1, 2, 3];
  const count = (k: number) =>
    Array.from({ length: 16 }, (_, i) => (((i >> k) & 1) === 1 ? '1' : '0')).join('');
  return (
    <Frame label="模拟信号、数字信号与二进制计数波形">
      <g className={className}>
        {/* analog */}
        <Wire points={[[58, 54], [58, 150], [292, 150]]} width={1.8} />
        <path
          d={sine.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]} ${p[1]}`).join(' ')}
          stroke={K.acc}
          strokeWidth={2.8}
          fill="none"
        />
        <Txt x={175} y={40} size={13.5} bold>模拟信号：时间与数值均连续</Txt>
        <Txt x={175} y={170} size={11.5} color={K.muted}>正弦波 v(t)，连续取值</Txt>
        <Txt x={66} y={64} size={11.5} color={K.muted} anchor="start">v</Txt>
        <Txt x={288} y={146} size={11.5} color={K.muted} anchor="end">t</Txt>

        {/* ADC arrow */}
        <Txt x={310} y={100} size={12} color={K.teal} bold anchor="middle">A/D</Txt>
        <Wire points={[[300, 112], [336, 112]]} width={2} />
        <path d="M328 106 L338 112 L328 118" stroke={K.teal} strokeWidth={2} fill="none" />
        <Txt x={310} y={132} size={10.5} color={K.muted} anchor="middle">3 V→0000 0011</Txt>

        {/* digital */}
        <Wire points={[[356, 54], [356, 150], [608, 150]]} width={1.8} />
        <Wave x={366} y={78} w={220} h={46} bits="11010011" color={K.teal} />
        <Txt x={476} y={40} size={13.5} bold>数字信号：离散的电平 0 / 1</Txt>
        <Txt x={476} y={170} size={11.5} color={K.muted}>只有高、低两种逻辑电平</Txt>
        <Txt x={362} y={96} size={10.5} color={K.muted} anchor="end">1</Txt>
        <Txt x={362} y={134} size={10.5} color={K.muted} anchor="end">0</Txt>

        {/* divider */}
        <Wire points={[[28, 188], [612, 188]]} color={K.faint} width={1.5} />

        {/* binary counting waveform */}
        <Txt x={30} y={212} size={12.5} bold anchor="start">二进制计数波形（4 位，0→15）</Txt>
        {rows.map((k) => (
          <Wave
            key={k}
            x={112}
            y={228 + k * 28}
            w={464}
            h={18}
            bits={count(k)}
            label={`2^${k}${k === 0 ? ' LSB' : k === 3 ? ' MSB' : ''}`}
            color={k === 0 || k === 3 ? K.teal : K.ink}
          />
        ))}
        {Array.from({ length: 16 }, (_, i) => (
          <Txt key={i} x={112 + i * 29 + 14.5} y={350} size={10.5} color={K.muted}>
            {i}
          </Txt>
        ))}
      </g>
    </Frame>
  );
}

/* 2. Pulse waveform parameters */
export function D1Pulse({ className }: P) {
  return (
    <Frame label="实际脉冲波形的主要参数与占空比">
      <g className={className}>
        <Txt x={30} y={30} size={13} bold anchor="start">实际脉冲：幅值 5.0 V，10% / 50% / 90% 三个参考电平</Txt>
        {/* axes */}
        <Wire points={[[66, 286], [602, 286]]} width={2} />
        <Wire points={[[84, 286], [84, 74]]} width={2} />
        <Txt x={76} y={70} size={11.5} color={K.muted} anchor="end">5.0V</Txt>
        <Txt x={76} y={273} size={11.5} color={K.muted} anchor="end">0.5V</Txt>
        <Txt x={76} y={193} size={11.5} color={K.muted} anchor="end">2.5V</Txt>
        <Txt x={76} y={113} size={11.5} color={K.muted} anchor="end">4.5V</Txt>
        <Txt x={76} y={300} size={11.5} color={K.muted} anchor="end">0.0V</Txt>
        <Txt x={600} y={304} size={11.5} color={K.muted} anchor="end">t</Txt>

        {/* amplitude arrow */}
        <Wire points={[[98, 92], [98, 284]]} color={K.teal} width={1.6} />
        <path d="M93 102 L98 92 L103 102 M93 274 L98 284 L103 274" stroke={K.teal} strokeWidth={1.6} fill="none" />
        <Txt x={106} y={188} size={11.5} color={K.teal} anchor="start" bold>幅值</Txt>
        <Txt x={106} y={203} size={11} color={K.teal} anchor="start">5.0 V</Txt>

        {/* ideal dashed pulse */}
        <Wire points={[[158, 286], [158, 92], [456, 92], [456, 286]]} color={K.muted} width={1.5} dashed />

        {/* non-ideal pulse */}
        <path
          d="M150 286 L166 286 C178 286 182 268 186 250 C192 222 194 160 200 130 C206 104 214 100 236 100 L420 100 C438 100 444 108 448 132 C454 170 458 232 464 256 C468 274 476 286 490 286 L580 286"
          stroke={K.acc}
          strokeWidth={2.8}
          fill="none"
        />
        {/* level markers */}
        {[
          [186, 278],
          [198, 192],
          [204, 112],
          [448, 112],
          [454, 192],
          [462, 278],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3.2} fill={K.acc} />
        ))}

        {/* tw arrow */}
        <Wire points={[[198, 192], [454, 192]]} color={K.teal} width={1.8} />
        <path d="M208 187 L198 192 L208 197 M444 187 L454 192 L444 197" stroke={K.teal} strokeWidth={1.8} fill="none" />
        <Txt x={326} y={184} size={12.5} color={K.teal} bold>t_w（幅值 50% 处）</Txt>

        {/* tr / tf */}
        <Wire points={[[186, 302], [204, 302]]} color={K.ink} width={1.5} />
        <Wire points={[[186, 296], [186, 308]]} width={1.5} />
        <Wire points={[[204, 296], [204, 308]]} width={1.5} />
        <Txt x={195} y={324} size={12} bold>t_r</Txt>
        <Wire points={[[448, 302], [462, 302]]} color={K.ink} width={1.5} />
        <Wire points={[[448, 296], [448, 308]]} width={1.5} />
        <Wire points={[[462, 296], [462, 308]]} width={1.5} />
        <Txt x={455} y={324} size={12} bold>t_f</Txt>
        <Txt x={195} y={340} size={10.5} color={K.muted}>10%→90%</Txt>
        <Txt x={455} y={340} size={10.5} color={K.muted}>10%→90%</Txt>

        {/* T arrow */}
        <Wire points={[[158, 314], [490, 314]]} color={K.muted} width={1.4} />
        <path d="M168 309 L158 314 L168 319 M480 309 L490 314 L480 319" stroke={K.muted} strokeWidth={1.4} fill="none" />
        <Txt x={540} y={318} size={12} color={K.muted} bold>T（周期）</Txt>

        {/* formula */}
        <Txt x={540} y={224} size={13} color={K.teal} bold anchor="middle">q = t_w / T × 100%</Txt>
        <Txt x={540} y={244} size={11.5} color={K.muted} anchor="middle">例：t_w = 6 ms，低电平 10 ms</Txt>
        <Txt x={540} y={261} size={11.5} color={K.muted} anchor="middle">T = 16 ms → q = 6/16 = 37.5%</Txt>
        <Txt x={30} y={350} size={11} color={K.muted} anchor="start">t_w：脉冲宽度；t_r / t_f：上升 / 下降时间（10%～90%）；T：周期</Txt>
      </g>
    </Frame>
  );
}

/* 3. Four representations of L = A'B' + AB */
export function D1Rep({ className }: P) {
  const rows = [
    ['0', '0', '1'],
    ['0', '1', '0'],
    ['1', '0', '0'],
    ['1', '1', '1'],
  ];
  return (
    <Frame label="逻辑函数的真值表、表达式、逻辑图和波形图">
      <g className={className}>
        <Wire points={[[26, 180], [614, 180]]} color={K.faint} width={1.5} />
        <Wire points={[[320, 12], [320, 350]]} color={K.faint} width={1.5} />

        {/* (a) truth table */}
        <Txt x={26} y={26} size={13.5} bold anchor="start">(a) 真值表</Txt>
        {[70, 64, 78].map((w, i) => {
          const x = [80, 150, 214][i];
          return (
            <g key={i}>
              <rect x={x} y={42} width={w} height={32} fill="#eef4f2" stroke={K.ink} strokeWidth={1.8} />
              <Txt x={x + w / 2} y={63} size={13.5} bold>{['A', 'B', 'L'][i]}</Txt>
            </g>
          );
        })}
        {rows.map((r, ri) =>
          r.map((v, ci) => {
            const x = [80, 150, 214][ci];
            const w = [70, 64, 78][ci];
            return (
              <g key={`${ri}-${ci}`}>
                <rect x={x} y={74 + ri * 26} width={w} height={26} fill={K.paper} stroke={K.ink} strokeWidth={1.4} />
                <Txt x={x + w / 2} y={92 + ri * 26} size={13} mono bold color={v === '1' ? K.teal : K.ink}>{v}</Txt>
              </g>
            );
          }),
        )}
        <Txt x={186} y={172} size={11} color={K.muted}>L = 1 的最小项：m0 (A′B′)、m3 (AB)</Txt>

        {/* (b) expression */}
        <Txt x={332} y={26} size={13.5} bold anchor="start">(b) 逻辑表达式</Txt>
        <Txt x={480} y={84} size={22} color={K.teal} bold>L = A′B′ + AB</Txt>
        <Txt x={480} y={124} size={18} bold>L = A ⊙ B</Txt>
        <Txt x={480} y={154} size={13} color={K.muted}>同或：输入相同输出为 1</Txt>
        <Txt x={480} y={176} size={13} color={K.muted}>L = (A ⊕ B)′ = Σm(0, 3)</Txt>

        {/* (c) logic diagram */}
        <Txt x={12} y={199} size={13.5} bold anchor="start">(c) 逻辑图</Txt>
        <Txt x={17} y={230} size={12.5} bold color={K.teal} anchor="end">A</Txt>
        <Wire points={[[22, 226], [118, 226]]} />
        <Dot x={36} y={226} />
        <Wire points={[[36, 226], [36, 252], [34, 252]]} />
        <Gate x={70} y={252} kind="NOT" />
        <Wire points={[[101, 252], [110, 252], [110, 278], [118, 278]]} />
        <Txt x={17} y={343} size={12.5} bold color={K.teal} anchor="end">B</Txt>
        <Wire points={[[22, 339], [30, 339], [30, 246], [118, 246]]} />
        <Dot x={30} y={300} />
        <Wire points={[[30, 300], [34, 300]]} />
        <Gate x={70} y={300} kind="NOT" />
        <Wire points={[[101, 300], [110, 300], [110, 298], [118, 298]]} />
        <Gate x={160} y={236} kind="AND" />
        <Gate x={160} y={288} kind="AND" />
        <Wire points={[[202, 236], [208, 236], [208, 261], [204, 261]]} />
        <Wire points={[[202, 288], [208, 288], [208, 281], [204, 281]]} />
        <Gate x={246} y={271} kind="OR" />
        <Wire points={[[288, 271], [303, 271]]} />
        <Txt x={310} y={276} size={13.5} bold color={K.teal}>L</Txt>
        {/* (d) waveforms */}
        <Txt x={332} y={199} size={13.5} bold anchor="start">(d) 波形图</Txt>
        <Wave x={402} y={222} w={196} h={26} bits="1001" label="A" />
        <Wave x={402} y={262} w={196} h={26} bits="1100" label="B" />
        <Wave x={402} y={302} w={196} h={26} bits="1010" label="L" color={K.teal} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Wire points={[[402 + i * 49, 212], [402 + i * 49, 334]]} color={K.faint} width={1} dashed />
            <Txt x={402 + i * 49 + 24.5} y={350} size={11} color={K.muted}>t{i + 1}</Txt>
          </g>
        ))}
      </g>
    </Frame>
  );
}

export const figures: Record<string, ComponentType<{ className?: string }>> = {
  'd1-signals': D1Signals,
  'd1-pulse': D1Pulse,
  'd1-rep': D1Rep,
};
