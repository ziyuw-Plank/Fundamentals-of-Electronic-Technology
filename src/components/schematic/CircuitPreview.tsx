import type { ComponentType, ReactNode } from 'react';
import type { ComponentDoc } from '../../types';
import { analogSymbols } from '../ui/symbols/analog';
import { digitalSymbols } from '../ui/symbols/digital';

/* ------------------------------------------------------------------ */
/*  A compact, textbook-style schematic for every component family.   */
/*  Drawn in a 560 × 300 canvas using one visual language: ink wires, */
/*  paper background, orange signal accents and teal measured values. */
/* ------------------------------------------------------------------ */

const INK = '#1d3345';
const ACCENT = '#ee5b2b';
const TEAL = '#0b7d79';
const MUTED = '#6d7f8e';
const PAPER = '#fbfaf6';
const FONT = "'JetBrains Mono Variable', ui-monospace, monospace";
const SANS = "'Noto Sans SC Variable', ui-sans-serif, system-ui, sans-serif";

type SymName = string;
const analogMap = analogSymbols as unknown as Record<string, ComponentType<{ className?: string }>>;
const digitalMap = digitalSymbols as unknown as Record<string, ComponentType<{ className?: string }>>;

function Sym({ name, x, y, s = 1, rot = 0 }: { name: SymName; x: number; y: number; s?: number; rot?: number }) {
  const Inner = analogMap[name] || digitalMap[name];
  if (!Inner) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot} 80 60) scale(${s}) translate(-80 -60)`} style={{ color: INK }} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
      <Inner />
    </g>
  );
}

function W({ d, a, t, dashed, w = 2.2 }: { d: string; a?: boolean; t?: boolean; dashed?: boolean; w?: number }) {
  const color = a ? ACCENT : t ? TEAL : INK;
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashed ? '5 5' : undefined} />;
}

function Flow({ d, color, t }: { d: string; color?: string; t?: boolean }) {
  const c = color || (t ? TEAL : ACCENT);
  return <path d={d} fill="none" stroke={c} strokeWidth={2.8} strokeLinecap="round" strokeDasharray="3 12" className="animate-dash" opacity={0.95} />;
}

function Dot({ x, y, c = INK, r = 3.4 }: { x: number; y: number; c?: string; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={c} />;
}

function Lbl({
  x,
  y,
  children,
  anchor = 'middle',
  c = INK,
  size = 11.5,
  bold = false,
  sans = false,
  opacity = 1,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: 'start' | 'middle' | 'end';
  c?: string;
  size?: number;
  bold?: boolean;
  sans?: boolean;
  opacity?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={c} fontSize={size} fontWeight={bold ? 700 : 500} fontFamily={sans ? SANS : FONT} opacity={opacity}>
      {children}
    </text>
  );
}

function Chip({ x, y, label, value, tone = 'logic', w = 46 }: { x: number; y: number; label: string; value?: string; tone?: 'logic' | 'acc' | 'teal' | 'ink'; w?: number }) {
  const bg = tone === 'acc' ? '#fde6dc' : tone === 'teal' ? '#d9f0ee' : tone === 'ink' ? '#0c1a26' : '#e3e8fc';
  const fg = tone === 'acc' ? '#a73513' : tone === 'teal' ? '#075b58' : tone === 'ink' ? '#f4f0e6' : '#273b9e';
  const h = value === undefined ? 26 : 34;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={9} fill={bg} stroke={fg} strokeOpacity={0.22} />
      {value === undefined ? (
        <text x={x} y={y + 4} textAnchor="middle" fontFamily={FONT} fontSize={11.5} fontWeight={700} fill={fg}>{label}</text>
      ) : (
        <>
          <text x={x} y={y - 3} textAnchor="middle" fontFamily={FONT} fontSize={10} fontWeight={700} fill={fg}>{label}</text>
          <text x={x} y={y + 11} textAnchor="middle" fontFamily={FONT} fontSize={9.5} fontWeight={600} fill={fg} opacity={0.8}>{value}</text>
        </>
      )}
    </g>
  );
}

function Led({ x, y, on = true, label, c = ACCENT }: { x: number; y: number; on?: boolean; label?: string; c?: string }) {
  return (
    <g>
      {on && <circle cx={x} cy={y} r={17} fill={c} opacity={0.14} />}
      <circle cx={x} cy={y} r={8.5} fill={on ? c : '#d9d4c8'} stroke={on ? c : '#a9a294'} strokeWidth={2} />
      {on && <circle cx={x - 2.5} cy={y - 2.5} r={2.4} fill="#fff" opacity={0.65} />}
      {label && <Lbl x={x} y={y + 26} size={10} c={on ? c : MUTED} bold>{label}</Lbl>}
    </g>
  );
}

function Gnd({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" fill="none">
      <path d={`M${x} ${y} v8 M${x - 13} ${y + 8} h26 M${x - 8} ${y + 15} h16 M${x - 3.5} ${y + 22} h7`} />
    </g>
  );
}

function Battery({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <line x1={x - 17} y1={y - 9} x2={x + 17} y2={y - 9} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
      <line x1={x - 9} y1={y + 9} x2={x + 9} y2={y + 9} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Lbl x={x - 25} y={y - 8} c={ACCENT} size={15} bold>+</Lbl>
      <Lbl x={x - 25} y={y + 15} c={INK} size={17} bold>−</Lbl>
      {label && <Lbl x={x} y={y + 30} size={10.5}>{label}</Lbl>}
    </g>
  );
}

function AcSource({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={22} fill={PAPER} stroke={INK} strokeWidth={2.3} />
      <path d={`M${x - 12} ${y} C ${x - 7} ${y - 11}, ${x - 2} ${y - 11}, ${x} ${y} S ${x + 8} ${y + 11}, ${x + 12} ${y}`} fill="none" stroke={TEAL} strokeWidth={2.3} strokeLinecap="round" />
      {label && <Lbl x={x} y={y + 40} size={10.5} c={TEAL} bold>{label}</Lbl>}
    </g>
  );
}

function ResH({ x, y, label, value, w = 54 }: { x: number; y: number; label?: string; value?: string; w?: number }) {
  // x,y = center; horizontal zigzag with short leads
  const x0 = x - w / 2;
  const seg = w / 6;
  const pts = Array.from({ length: 7 }, (_, i) => `${(x0 + i * seg).toFixed(1)},${(y + (i === 0 || i === 6 ? 0 : i % 2 ? -8 : 8)).toFixed(1)}`).join(' ');
  return (
    <g>
      <polyline points={pts} fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
      {label && <Lbl x={x} y={y - 20} bold>{label}</Lbl>}
      {value && <Lbl x={x} y={y + 27} c={TEAL} size={10.5} bold>{value}</Lbl>}
    </g>
  );
}

function ResV({ x, y, label, value, h = 54 }: { x: number; y: number; label?: string; value?: string; h?: number }) {
  const y0 = y - h / 2;
  const seg = h / 6;
  const pts = Array.from({ length: 7 }, (_, i) => `${(x + (i === 0 || i === 6 ? 0 : i % 2 ? 9 : -9)).toFixed(1)},${(y0 + i * seg).toFixed(1)}`).join(' ');
  return (
    <g>
      <polyline points={pts} fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
      {label && <Lbl x={x + 18} y={y - 2} anchor="start" bold>{label}</Lbl>}
      {value && <Lbl x={x + 18} y={y + 12} anchor="start" c={TEAL} size={10.5} bold>{value}</Lbl>}
    </g>
  );
}

function CapV({ x, y, label, value }: { x: number; y: number; label?: string; value?: string }) {
  return (
    <g>
      <line x1={x - 15} y1={y - 6} x2={x + 15} y2={y - 6} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={x - 15} y1={y + 6} x2={x + 15} y2={y + 6} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      {label && <Lbl x={x + 22} y={y - 2} anchor="start" bold>{label}</Lbl>}
      {value && <Lbl x={x + 22} y={y + 12} anchor="start" c={TEAL} size={10.5} bold>{value}</Lbl>}
    </g>
  );
}

function CapH({ x, y, label, value }: { x: number; y: number; label?: string; value?: string }) {
  return (
    <g>
      <line x1={x - 6} y1={y - 15} x2={x - 6} y2={y + 15} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={x + 6} y1={y - 15} x2={x + 6} y2={y + 15} stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      {label && <Lbl x={x} y={y - 22} bold>{label}</Lbl>}
      {value && <Lbl x={x} y={y + 31} c={TEAL} size={10.5} bold>{value}</Lbl>}
    </g>
  );
}

function Sine({ x, y, w = 60, amp = 16, color = TEAL }: { x: number; y: number; w?: number; amp?: number; color?: string }) {
  const d = `M${x} ${y} C ${x + w * 0.12} ${y - amp}, ${x + w * 0.28} ${y - amp}, ${x + w * 0.4} ${y} S ${x + w * 0.68} ${y + amp}, ${x + w * 0.8} ${y} S ${x + w * 0.95} ${y - amp}, ${x + w} ${y - amp * 0.3}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" />;
}

function Pulse({ x, y, w = 90, amp = 22, color = ACCENT, duty = 0.5 }: { x: number; y: number; w?: number; amp?: number; color?: string; duty?: number }) {
  const hi = duty * w;
  const lo = w - hi;
  return (
    <path
      d={`M${x} ${y + amp} h${lo / 2} v${-amp * 2} h${hi} v${amp * 2} h${lo / 2}`}
      fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round"
    />
  );
}

function Badge({ x, y, text, tone = 'teal', w = 120 }: { x: number; y: number; text: string; tone?: 'teal' | 'acc' | 'ink'; w?: number }) {
  const c = tone === 'acc' ? ACCENT : tone === 'ink' ? INK : TEAL;
  return (
    <g>
      <rect x={x - w / 2} y={y - 13} width={w} height={26} rx={13} fill={c} opacity={0.09} />
      <text x={x} y={y + 4} textAnchor="middle" fontFamily={FONT} fontSize={10.5} fontWeight={700} fill={c}>{text}</text>
    </g>
  );
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 560 300" className="h-auto w-full" role="img" aria-label="circuit schematic">
      <rect x="0" y="0" width="560" height="300" fill={PAPER} />
      <g stroke="rgba(12,26,38,0.055)" strokeWidth="1">
        {Array.from({ length: 14 }, (_, i) => <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={300} />)}
        {Array.from({ length: 8 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 40} x2={560} y2={i * 40} />)}
      </g>
      {children}
    </svg>
  );
}

/* ------------------------------ analog ------------------------------ */

function ResistorCircuit() {
  return (
    <Shell>
      <W d="M100 95 H250 M310 95 H465 V235 H100 V174" />
      <W d="M100 134 V95" />
      <Battery x={100} y={154} label="V" />
      <ResH x={280} y={95} label="R" value="电阻元件" />
      <Flow d="M120 95 H240 M330 95 H465 V235 H120" />
      <Lbl x={390} y={72} c={ACCENT} bold size={12}>I = V / R</Lbl>
      <Lbl x={185} y={86} c={ACCENT} size={10.5}>→ I</Lbl>
      <Lbl x={280} y={150} c={MUTED} size={10.5}>P = V·I = I²R</Lbl>
      <Badge x={440} y={262} text="V = I·R" w={92} />
    </Shell>
  );
}

function CapacitorCircuit() {
  return (
    <Shell>
      <W d="M95 95 V154 M95 174 V235 H470 V161" />
      <Battery x={95} y={154} label="V₀" />
      <W d="M95 95 H180 M250 95 H470 V95" />
      <ResH x={215} y={95} label="R" />
      <CapV x={470} y={150} label="C" value="+q / −q" />
      <W d="M470 156 V235" />
      <Flow d="M115 95 H175 M255 95 H450 M470 235 H200" t />
      <Lbl x={330} y={78} c={ACCENT} bold>i = C·dv/dt</Lbl>
      <Lbl x={330} y={182} c={TEAL} bold>τ = R·C</Lbl>
      <Lbl x={280} y={270} c={MUTED} size={10.5}>E = ½ C v²</Lbl>
    </Shell>
  );
}

function InductorCircuit() {
  return (
    <Shell>
      <W d="M95 154 V95 H175 M255 95 H470 V235 H95 V174" />
      <Battery x={95} y={154} label="V" />
      <W d="M95 95 V95" />
      <ResH x={140} y={95} label="R" w={44} />
      <W d="M162 95 H180 M180 95 H240 M310 95 H470" />
      <Sym name="inductor" x={275} y={65} s={0.9} />
      <Lbl x={275} y={62} bold>L</Lbl>
      <Flow d="M120 95 H170 M330 95 H470 V235 H120" />
      <Lbl x={355} y={78} c={TEAL} bold>v = L·di/dt</Lbl>
      <Lbl x={350} y={182} c={TEAL} bold>τ = L/R</Lbl>
      <Badge x={430} y={266} text="W = ½ L i²" w={100} tone="teal" />
    </Shell>
  );
}

function TransformerCircuit() {
  return (
    <Shell>
      <AcSource x={95} y={155} label="v₁ (AC)" />
      <W d="M95 133 V72 H238 V87 M95 177 V238 H238 V183" />
      <Sym name="transformer" x={190} y={75} s={1} />
      <W d="M302 87 V72 H430 V118 M302 183 V238 H430 V218" />
      <ResV x={430} y={168} label="R_L" value="负载" />
      <Flow d="M120 72 H190 M330 72 H450" t />
      <Lbl x={270} y={41} c={ACCENT} bold size={12}>V₁/V₂ = N₁/N₂</Lbl>
      <Lbl x={380} y={262} c={TEAL} bold>R_in = (N₁/N₂)² R_L</Lbl>
      <Lbl x={190} y={268} c={MUTED} size={10.5}>只有交流能通过变压器</Lbl>
    </Shell>
  );
}

function CrystalCircuit() {
  return (
    <Shell>
      <Sym name="not-gate" x={200} y={108} s={0.95} />
      <Sym name="crystal" x={135} y={10} s={0.85} />
      <W d="M150 69 H150 V170 H208" />
      <W d="M268 61 H330 V215 H215 V161" />
      <W d="M225 160 V210 M235 160 V210" />
      <CapV x={230} y={214} label="C_g1" />
      <CapV x={330} y={236} label="C_g2" />
      <W d="M330 220 V242 M330 242 V260 M230 226 V248" />
      <Gnd x={330} y={262} />
      <Gnd x={225} y={248} />
      <Lbl x={455} y={72} c={TEAL} bold>f_s = 1 / (2π√(L_m C_m))</Lbl>
      <Lbl x={445} y={95} c={MUTED} size={10.5}>Q 极高 · 频率最稳</Lbl>
      <Lbl x={420} y={238} c={ACCENT} bold size={11.5}>Pierce 振荡器</Lbl>
    </Shell>
  );
}

function DiodeCircuit() {
  return (
    <Shell>
      <AcSource x={95} y={155} label="v₂ (AC)" />
      <W d="M95 133 V95 H190 M330 95 H450 V235 H95 V177" />
      <Sym name="diode" x={215} y={60} s={0.95} />
      <Lbl x={275} y={70} c={ACCENT} bold>D</Lbl>
      <W d="M450 95 V235" />
      <ResV x={450} y={170} label="R_L" value="v_o" />
      <Flow d="M120 95 H180 M350 95 H450" />
      <Lbl x={360} y={58} c={ACCENT} bold>半波：0.45·V₂</Lbl>
      <Lbl x={375} y={74} c={TEAL} bold size={10.5}>桥式：0.9·V₂</Lbl>
      <Lbl x={245} y={268} c={MUTED} size={10.5}>单向导电：正偏导通，反偏截止</Lbl>
      <Badge x={470} y={270} text="PIV = √2·V₂" w={116} tone="teal" />
    </Shell>
  );
}

function ZenerCircuit() {
  return (
    <Shell>
      <Chip x={55} y={80} label="V_in" tone="acc" w={58} />
      <W d="M84 80 H185 M239 80 H345" />
      <ResH x={212} y={80} label="R" value="限流" w={48} />
      <W d="M345 80 H360 V72" />
      <Sym name="zener" x={320} y={25} s={0.82} rot={90} />
      <W d="M360 160 V240 H160" />
      <W d="M465 80 V240" />
      <ResV x={480} y={155} label="R_L" value="V_o = V_Z" />
      <W d="M360 80 H465" />
      <W d="M345 80 H345" />
      <Dot x={360} y={80} />
      <Dot x={360} y={240} />
      <Flow d="M95 80 H175 M250 80 H335 M360 95 V235" />
      <Lbl x={300} y={44} c={TEAL} bold>D_Z 反向击穿</Lbl>
      <Lbl x={245} y={272} c={MUTED} size={10.5}>R = (V_in − V_Z) / (I_Z + I_L)</Lbl>
      <Badge x={485} y={45} text="V_o ≈ V_Z" w={90} tone="acc" />
    </Shell>
  );
}

function LedCircuit() {
  return (
    <Shell>
      <W d="M95 150 V95 H155 M215 95 H290 M415 95 H470 V235 H95 V175" />
      <Battery x={95} y={150} label="V_S" />
      <ResH x={125} y={95} label="" w={64} />
      <Lbl x={125} y={65} bold>R</Lbl>
      <Lbl x={125} y={128} c={TEAL} size={10.5}>=(V_S−V_F)/I_F</Lbl>
      <W d="M155 95 H95" />
      <Sym name="led" x={310} y={55} s={0.9} />
      <circle cx={365} cy={105} r={24} fill={ACCENT} opacity={0.12} />
      <Flow d="M110 95 H140 M290 95 H440 V235 H120" />
      <Lbl x={395} y={145} c={ACCENT} bold>I_F</Lbl>
      <Badge x={345} y={266} text="V_F：红 2.0 V · 蓝 3.2 V" w={210} tone="teal" />
      <Lbl x={430} y={55} c={ACCENT} bold size={11.5}>串联限流</Lbl>
    </Shell>
  );
}

function PhotodiodeCircuit() {
  return (
    <Shell>
      <W d="M110 105 V225 M110 176 V140 M110 140 H200 M340 140 H450 V225 H110" />
      <W d="M80 140 H100" />
      <Battery x={105} y={140} label="" />
      <Lbl x={82} y={130} c={ACCENT} size={14} bold>−</Lbl>
      <Lbl x={84} y={156} c={ACCENT} size={14} bold>+</Lbl>
      <Sym name="photodiode" x={220} y={85} s={0.95} rot={180} />
      <circle cx={300} cy={150} r={22} fill={PAPER} stroke={INK} strokeWidth={2.2} />
      <Lbl x={300} y={156} bold size={15}>A</Lbl>
      <W d="M340 140 H470" />
      <Flow d="M120 140 H190 M330 140 H440" t />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path d={`M${235 + i * 22} ${55} l14 18`} stroke={ACCENT} strokeWidth={2.2} strokeLinecap="round" markerEnd="url(#arrow)" />
          <path d={`M${241 + i * 22} ${52} l14 18`} stroke={ACCENT} strokeWidth={1.5} strokeLinecap="round" opacity={0.6} />
        </g>
      ))}
      <Lbl x={425} y={78} c={ACCENT} bold>光照 hν</Lbl>
      <Lbl x={425} y={96} c={MUTED} size={10.5}>反向偏置</Lbl>
      <Lbl x={300} y={268} c={TEAL} bold>I_ph ∝ 光照强度（µA 级）</Lbl>
    </Shell>
  );
}

function BjtCircuit() {
  return (
    <Shell>
      <W d="M120 45 H420 M206 45 V88 M326 45 V100 M180 160 V115 H190 M160 162 H190 M170 160 V240" />
      <Lbl x={300} y={34} c={ACCENT} bold>+V_CC</Lbl>
      <ResV x={206} y={72} label="R_b" />
      <W d="M206 110 V160 M206 160 H204" />
      <Dot x={206} y={160} />
      <W d="M206 110 V84" />
      <ResV x={326} y={70} label="R_c" value="集电极负载" />
      <W d="M326 110 V118 M326 118 H410" />
      <Dot x={326} y={118} />
      <W d="M326 190 V227 M326 227 V240" />
      <ResV x={326} y={208} label="R_e" h={30} />
      <Gnd x={326} y={242} />
      <Gnd x={170} y={244} />
      <W d="M446 118 H500" />
      <Lbl x={478} y={106} c={TEAL} bold>v_o</Lbl>
      <Lbl x={478} y={136} c={MUTED} size={10}>= −g_m·v_i·R_c</Lbl>
      <Sym name="bjt" x={210} y={100} s={1.0} />
      <Chip x={68} y={160} label="v_i" tone="teal" w={54} />
      <CapH x={148} y={160} label="C₁" />
      <W d="M126 160 H142 M154 160 H190" />
      <Flow d="M190 160 H200 M326 110 V96" />
      <Badge x={448} y={218} text="I_C = β·I_B" w={108} tone="acc" />
      <Badge x={448} y={252} text="放大区：发射结正偏" w={164} tone="teal" />
    </Shell>
  );
}

function MosfetCircuit() {
  return (
    <Shell>
      <W d="M110 45 H430 M300 45 V92 M300 45 V92 M146 157 V220 M212 157 V220 M300 190 V240" />
      <Lbl x={340} y={34} c={ACCENT} bold>+V_DD</Lbl>
      <ResV x={300} y={72} label="R_d" value="漏极负载" />
      <W d="M300 108 V120 M300 120 H405" />
      <Dot x={300} y={120} />
      <Gnd x={146} y={222} />
      <Gnd x={212} y={222} />
      <Gnd x={300} y={242} />
      <Sym name="mosfet" x={205} y={95} s={1.0} />
      <W d="M185 157 H178 V157" />
      <W d="M150 157 H128" />
      <Dot x={178} y={157} />
      <W d="M178 157 V196 M178 196 V220" />
      <ResV x={178} y={196} label="R_g" h={34} />
      <Chip x={60} y={157} label="v_i" tone="teal" w={54} />
      <W d="M87 157 H128" />
      <ResH x={212} y={157} label="" w={52} />
      <Lbl x={212} y={188} c={TEAL} size={10.5} bold>偏置网络</Lbl>
      <W d="M120 157 H120" />
      <Lbl x={430} y={112} c={TEAL} bold>v_o（反相放大）</Lbl>
      <Lbl x={430} y={134} c={MUTED} size={10.5}>V_GS 控制 I_D</Lbl>
      <Flow d="M430 60 V93 M300 108 V120" t />
      <Badge x={444} y={220} text="I_D = K_n(V_GS − V_TN)²" w={188} tone="acc" />
      <Badge x={444} y={254} text="g_m = 2K_n(V_GS − V_TN)" w={190} tone="teal" />
    </Shell>
  );
}

function JfetCircuit() {
  return (
    <Shell>
      <W d="M110 45 H430 M300 45 V92 M300 45 V92 M180 165 V224 M300 190 V238" />
      <Lbl x={340} y={34} c={ACCENT} bold>+V_DD</Lbl>
      <ResV x={300} y={72} label="R_d" />
      <W d="M300 108 V122 H408" />
      <Dot x={300} y={122} />
      <Gnd x={180} y={226} />
      <Gnd x={300} y={240} />
      <Sym name="jfet" x={205} y={100} s={1.0} />
      <Chip x={62} y={168} label="v_i" tone="teal" w={54} />
      <CapH x={122} y={168} label="C₁" />
      <W d="M89 168 H116 M128 168 H170" />
      <Dot x={170} y={168} />
      <W d="M170 168 V196" />
      <ResV x={170} y={196} label="R_g" h={32} />
      <W d="M170 212 V222" />
      <W d="M300 190 V208 M300 208 V222" />
      <ResV x={300} y={200} label="R_s" value="自偏压" h={30} />
      <W d="M300 214 V238" />
      <Lbl x={428} y={114} c={TEAL} bold>v_o</Lbl>
      <Lbl x={428} y={134} c={MUTED} size={10.5}>耗尽型 · 常开</Lbl>
      <Flow d="M430 60 V93" t />
      <Badge x={432} y={220} text="I_D = I_DSS(1 − V_GS/V_P)²" w={204} tone="acc" />
      <Badge x={432} y={254} text="栅极反偏 → 输入电阻高" w={190} tone="teal" />
    </Shell>
  );
}

function OpAmpCircuit() {
  return (
    <Shell>
      <Sym name="opamp" x={235} y={96} s={1.15} />
      <Chip x={55} y={143} label="v_i" tone="teal" w={54} />
      <W d="M82 143 H118" />
      <ResH x={138} y={143} label="R₁" w={42} />
      <W d="M159 143 H190 M190 143 H252" />
      <Dot x={196} y={143} />
      <Lbl x={224} y={134} c={ACCENT} bold>−</Lbl>
      <Lbl x={224} y={190} c={ACCENT} bold>+</Lbl>
      <W d="M252 143 V80 H268" />
      <ResH x={292} y={80} label="R_f" w={48} />
      <W d="M316 80 H420 V165 H405" />
      <Dot x={420} y={165} />
      <W d="M420 165 H492" />
      <Lbl x={468} y={153} c={TEAL} bold>v_o</Lbl>
      <W d="M252 187 H220 V238" />
      <Gnd x={220} y={240} />
      <Lbl x={284} y={111} c={MUTED} size={9.5}>虚地</Lbl>
      <Lbl x={300} y={126} c={MUTED} size={9.5}>v₋ ≈ v₊</Lbl>
      <Chip x={225} y={54} label="虚短 · 虚断" tone="ink" w={104} />
      <Lbl x={468} y={190} c={ACCENT} bold size={12}>v_o = −(R_f/R₁)·v_i</Lbl>
      <Lbl x={438} y={258} c={MUTED} size={10.5}>负反馈线性区成立；输出不超过 ±V_OM</Lbl>
    </Shell>
  );
}

function ComparatorCircuit() {
  return (
    <Shell>
      <Sym name="comparator" x={235} y={96} s={1.15} />
      <Chip x={62} y={143} label="v_i" tone="teal" w={54} />
      <W d="M89 143 H252" />
      <Lbl x={224} y={134} c={ACCENT} bold>−</Lbl>
      <Lbl x={224} y={190} c={ACCENT} bold>+</Lbl>
      <Chip x={120} y={224} label="V_REF" tone="acc" w={62} />
      <W d="M120 211 V196 H252" />
      <W d="M405 165 H455" />
      <Dot x={455} y={165} />
      <Pulse x={455} y={140} w={82} amp={16} />
      <Lbl x={478} y={196} c={ACCENT} bold>v_o：两态输出</Lbl>
      <Sine x={70} y={104} w={70} amp={12} />
      <Lbl x={105} y={80} c={TEAL} size={10.5}>模拟输入</Lbl>
      <Badge x={475} y={54} text="无虚短！" w={92} tone="acc" />
      <Lbl x={420} y={248} c={MUTED} size={10.5}>开环或正反馈 → 输出只有高/低两态</Lbl>
      <Lbl x={420} y={268} c={TEAL} bold size={10.5}>滞回：V_TU / V_TL 两个门限</Lbl>
    </Shell>
  );
}

function CurrentMirrorCircuit() {
  return (
    <Shell>
      <W d="M150 48 H430 M216 48 V94 M404 48 V94 M216 190 V240 H404 V190 M216 145 H210 V145" />
      <Lbl x={290} y={36} c={ACCENT} bold>+V_CC</Lbl>
      <ResV x={216} y={74} label="R_ref" value="设定 I_REF" />
      <Sym name="bjt" x={160} y={110} s={0.9} />
      <Sym name="bjt" x={330} y={110} s={0.9} />
      <W d="M218 94 V104 M380 94 V113" />
      <Dot x={216} y={94} />
      <W d="M216 145 H174 M328 145 H410" />
      <W d="M178 145 H178 V108 H210 V145" />
      <W d="M178 145 V145" />
      <Dot x={178} y={145} />
      <W d="M380 113 V138 H240" />
      <Dot x={380} y={113} />
      <Lbl x={430} y={132} c={TEAL} bold>I_C2 ≈ I_REF</Lbl>
      <Flow d="M216 94 V102 M380 110 V130 H410" />
      <Lbl x={310} y={168} c={MUTED} size={10.5}>Q₁、Q₂ 匹配，V_BE 相同</Lbl>
      <Lbl x={150} y={272} c={MUTED} size={10.5}>I_REF = (V_CC − V_BE)/R_ref</Lbl>
      <Badge x={430} y={230} text="r_o ≈ V_A / I_C" w={128} tone="teal" />
      <Badge x={430} y={264} text="有源负载：直流压降小，交流电阻大" w={256} tone="acc" />
    </Shell>
  );
}

function RegulatorCircuit() {
  return (
    <Shell>
      <Chip x={55} y={130} label="V_in" value="未稳压" tone="acc" w={68} />
      <W d="M89 130 H205 M375 130 H440 M495 130 H535" />
      <W d="M265 172 V230 M428 156 V230 M140 160 V230" />
      <Gnd x={140} y={230} />
      <W d="M140 150 V152 M140 162 V162" />
      <CapV x={140} y={156} label="" />
      <Lbl x={158} y={148} c={TEAL} size={10} anchor="start">0.33 µF</Lbl>
      <rect x={205} y={100} width={170} height={72} rx={14} fill="#0c1a26" />
      <text x={290} y={130} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={15} fontWeight={700}>78xx / LM317</text>
      <text x={290} y={150} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={10} opacity={0.65}>IN → OUT · GND</text>
      <W d="M290 172 V182 H265 V230" />
      <Gnd x={265} y={230} />
      <CapV x={428} y={174} label="" />
      <W d="M428 174 V180 M428 168 V156" />
      <Lbl x={446} y={172} c={TEAL} size={10} anchor="start">0.1 µF</Lbl>
      <ResV x={505} y={192} label="R_L" h={46} />
      <W d="M505 215 V230" />
      <W d="M375 130 H505" />
      <Dot x={428} y={130} />
      <Gnd x={505} y={230} />
      <W d="M440 230 H515" />
      <Chip x={462} y={86} label="V_o 稳定" tone="teal" w={86} />
      <Lbl x={285} y={272} c={MUTED} size={10.5}>压差 V_in − V_o ≥ 2~3 V；损耗 P = (V_in − V_o)·I_L</Lbl>
      <Flow d="M95 130 H200 M380 130 H430" t />
      <Badge x={482} y={40} text="线性稳压" w={86} tone="acc" />
    </Shell>
  );
}

function Timer555Circuit() {
  return (
    <Shell>
      <rect x={225} y={90} width={150} height={120} rx={16} fill="#0c1a26" />
      <text x={300} y={128} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={24} fontWeight={700}>555</text>
      <text x={300} y={148} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={10} opacity={0.6}>TIMER</text>
      <text x={238} y={176} fill="#f4f0e6" fontFamily={FONT} fontSize={10}>7 DIS</text>
      <text x={238} y={198} fill="#f4f0e6" fontFamily={FONT} fontSize={10}>6 THR</text>
      <text x={362} y={168} textAnchor="end" fill="#f4f0e6" fontFamily={FONT} fontSize={10}>3 OUT</text>
      <W d="M110 46 H440 M180 46 V100 M180 128 V152 M180 152 V192 M180 139 V140" />
      <Lbl x={300} y={34} c={ACCENT} bold>+V_CC（8 脚、4 脚接高）</Lbl>
      <ResV x={150} y={100} label="R_A" h={44} />
      <W d="M110 46 H150 V78" />
      <W d="M150 122 V134 H225" />
      <Dot x={150} y={134} />
      <ResV x={150} y={160} label="R_B" h={42} />
      <W d="M150 181 V192 H225" />
      <Dot x={150} y={192} />
      <W d="M180 134 H180 V134 M180 192 H180 V134" />
      <W d="M180 192 V245" />
      <CapV x={180} y={222} label="C" />
      <W d="M180 228 V246" />
      <Gnd x={180} y={246} />
      <W d="M375 156 H432" />
      <Pulse x={432} y={138} w={86} amp={18} />
      <Lbl x={478} y={96} c={TEAL} bold>v_o</Lbl>
      <Lbl x={448} y={190} c={MUTED} size={10.5}>周期矩形波</Lbl>
      <Flow d="M112 46 H150 M150 126 V136 M150 184 V192" t />
      <Badge x={445} y={232} text="T ≈ 0.7(RA + 2RB)C" w={164} tone="acc" />
      <Lbl x={310} y={278} c={MUTED} size={10} sans>2、6 脚并接检测电容电压；输出高时 7 脚截止，输出低时放电</Lbl>
    </Shell>
  );
}

/* ------------------------------ digital ------------------------------ */

type GateType = 'and' | 'or' | 'not' | 'nand' | 'nor' | 'xor' | 'xnor';

function gateValue(type: GateType, a: number, b: number): number {
  switch (type) {
    case 'and': return a & b;
    case 'or': return a | b;
    case 'not': return a ? 0 : 1;
    case 'nand': return 1 - (a & b);
    case 'nor': return 1 - (a | b);
    case 'xor': return a ^ b;
    case 'xnor': return 1 - (a ^ b);
  }
}

function GateCircuit({ type }: { type: GateType }) {
  const name = `${type}-gate`;
  const isNot = type === 'not';
  const a = 1;
  const b = isNot ? 0 : 0;
  const y = gateValue(type, a, b);
  const expr: Record<GateType, string> = {
    and: 'Y = A·B', or: 'Y = A + B', not: 'Y = A′', nand: 'Y = (A·B)′', nor: 'Y = (A + B)′', xor: 'Y = A ⊕ B', xnor: 'Y = (A ⊙ B)′',
  };
  return (
    <Shell>
      <Sym name={name} x={205} y={85} s={1.12} />
      <Chip x={75} y={132} label="A" value="1" tone="logic" w={48} />
      <W d="M100 132 H193" />
      <Flow d="M100 132 H185" t />
      {!isNot && (
        <>
          <Chip x={75} y={168} label="B" value="0" tone="logic" w={48} />
          <W d="M100 168 H193" />
        </>
      )}
      <W d="M372 153 H452" />
      <Dot x={452} y={153} />
      <Led x={490} y={153} on={y === 1} label={`Y = ${y}`} c={y ? ACCENT : MUTED} />
      {y === 0 && <circle cx={490} cy={153} r={8.5} fill="#d9d4c8" stroke="#a9a294" strokeWidth={2} />}
      <Badge x={450} y={56} text={expr[type]} w={128} tone="ink" />
      <Lbl x={300} y={258} c={MUTED} size={10.5} sans>
        {isNot ? 'A=1 → Y=0；A=0 → Y=1（反相器）' : `输入 A=1、B=0 → 输出 Y=${y}；输入换一换，结果立刻变`}
      </Lbl>
      <Lbl x={118} y={98} c={TEAL} size={10.5} bold>输入</Lbl>
      <Lbl x={452} y={98} c={TEAL} size={10.5} bold>输出</Lbl>
    </Shell>
  );
}

function TriStateCircuit() {
  return (
    <Shell>
      <Sym name="tri-state" x={190} y={88} s={1.08} />
      <Chip x={68} y={132} label="A" value="1" tone="logic" w={48} />
      <W d="M94 132 H177" />
      <Chip x={68} y={180} label="EN′" value="0" tone="acc" w={58} />
      <W d="M97 180 H180 V150" />
      <W d="M351 153 H470" w={4} />
      <Led x={500} y={153} on label="Y = A" />
      <Badge x={445} y={62} text="使能：Y = A" w={118} tone="teal" />
      <Badge x={450} y={92} text="禁止：Y = Z" w={118} tone="ink" />
      <Lbl x={408} y={132} c={ACCENT} size={10.5} bold>总线 Bus</Lbl>
      <Lbl x={290} y={258} c={MUTED} size={10.5} sans>EN′ = 0 时输出 0/1；EN′ = 1 时输出高阻，相当于从总线断开</Lbl>
      <Lbl x={290} y={278} c={TEAL} bold size={10.5}>同一总线任何时刻最多使能一个三态门</Lbl>
    </Shell>
  );
}

function OdGateCircuit() {
  return (
    <Shell>
      <Chip x={55} y={94} label="V_CC" tone="acc" w={62} />
      <W d="M86 94 H250 V110" />
      <ResV x={250} y={126} label="R_P" value="上拉电阻" h={34} />
      <W d="M250 142 V162" />
      <Dot x={250} y={162} />
      <Sym name="od-gate" x={95} y={75} s={0.85} />
      <Chip x={45} y={115} label="A=1" tone="logic" w={46} />
      <Chip x={45} y={147} label="B=1" tone="logic" w={46} />
      <W d="M68 115 H92 M68 147 H92 M238 135 H250 V162" />
      <W d="M250 162 H432 M432 162 V186" />
      <rect x={382} y={186} width={100} height={36} rx={10} fill="#fff" stroke={INK} strokeOpacity={0.15} />
      <text x={432} y={208} textAnchor="middle" fontFamily={SANS} fontSize={11} fontWeight={600} fill={INK}>后级输入 = 0</text>
      <Led x={510} y={162} on={false} label="低电平" c={MUTED} />
      <W d="M482 162 H486" />
      <Lbl x={285} y={162} c={ACCENT} bold size={11}>线与节点</Lbl>
      <Flow d="M140 130 H225 V160" />
      <Badge x={430} y={58} text="线与：任一为低 → 总线低" w={196} tone="acc" />
      <Lbl x={280} y={258} c={MUTED} size={10.5} sans>两个 OD 门输出可直接并接；高电平靠外接 R_P 拉高</Lbl>
      <Lbl x={280} y={278} c={TEAL} bold size={10.5}>R_P 太大 → 上升沿慢；太小 → 灌电流超限</Lbl>
    </Shell>
  );
}

function TransmissionGateCircuit() {
  return (
    <Shell>
      <Sym name="transmission-gate" x={200} y={88} s={1.1} />
      <W d="M110 155 H198 M366 155 H462" />
      <Chip x={68} y={155} label="v_I" value="0~VDD" tone="teal" w={70} />
      <Chip x={500} y={155} label="v_O" tone="teal" w={56} />
      <Chip x={280} y={50} label="C" value="1" tone="logic" w={48} />
      <Chip x={280} y={258} label="C′" value="0" tone="acc" w={48} />
      <W d="M280 67 V120 M280 241 V185" />
      <Flow d="M112 155 H195 M365 155 H450" t />
      <Lbl x={275} y={205} c={MUTED} size={10.5}>NMOS + PMOS 并联</Lbl>
      <Badge x={445} y={70} text="C=1：双向导通" w={148} tone="teal" />
      <Badge x={445} y={102} text="C=0：高阻断开" w={148} tone="ink" />
      <Lbl x={280} y={282} c={MUTED} size={10} sans>0 到 VDD 全范围无阈值损失，可传模拟信号</Lbl>
    </Shell>
  );
}

function SchmittCircuit() {
  return (
    <Shell>
      <Sym name="schmitt-trigger" x={205} y={93} s={1.12} />
      <Chip x={65} y={150} label="v_I" tone="teal" w={54} />
      <W d="M92 150 H120" />
      <W d="M120 150 C130 118 140 118 150 150 S170 182 180 150 S195 118 200 140" t />
      <path d="M120 150 C130 118 140 118 150 150 S170 182 180 150" fill="none" stroke={TEAL} strokeWidth={2} opacity={0.55} />
      <W d="M365 160 H420 M420 128 V196" dashed />
      <path d="M420 128 H462 V116 H508 M420 128 V142 H435 V162 H508" fill="none" stroke={ACCENT} strokeWidth={2.6} strokeLinejoin="round" />
      <Led x={530} y={128} on label="0" c={MUTED} />
      <Lbl x={455} y={92} c={TEAL} bold>V_T+</Lbl>
      <Lbl x={455} y={218} c={TEAL} bold>V_T−</Lbl>
      <Lbl x={500} y={104} c={ACCENT} bold size={10}>输出干净方波</Lbl>
      <Badge x={265} y={44} text="正反馈 → 两个门限" w={150} tone="ink" />
      <Lbl x={280} y={270} c={MUTED} size={10.5} sans>输入在 V_T+ 与 V_T− 之间抖动时，输出保持原状态不变</Lbl>
    </Shell>
  );
}

function LatchCircuit({ kind }: { kind: 'sr' | 'd' }) {
  const isSr = kind === 'sr';
  return (
    <Shell>
      <Sym name={isSr ? 'sr-latch' : 'd-latch'} x={225} y={95} s={1.15} />
      {isSr ? (
        <>
          <Chip x={75} y={140} label="S" value="0" tone="logic" w={48} />
          <Chip x={75} y={182} label="R" value="1" tone="acc" w={48} />
          <W d="M100 140 H250 M100 182 H250" />
        </>
      ) : (
        <>
          <Chip x={75} y={140} label="D" value="1" tone="logic" w={48} />
          <Chip x={75} y={182} label="EN" value="1" tone="acc" w={54} />
          <W d="M100 140 H250 M102 182 H250" />
        </>
      )}
      <W d="M390 140 H456 M390 182 H456" />
      <Led x={492} y={140} on label="Q = 0" c={MUTED} />
      <Led x={492} y={182} on label="Q′ = 1" />
      <Badge x={450} y={62} text={isSr ? 'Q* = S + R′Q' : 'Q* = D（EN=1）'} w={156} tone="ink" />
      <Lbl x={280} y={262} c={MUTED} size={10.5} sans>
        {isSr ? 'S=1 置 1，R=1 置 0，S=R=0 保持；S=R=1 禁用' : 'EN=1 时输出跟随 D（透明）；EN=0 时锁存保持'}
      </Lbl>
      <Badge x={450} y={30} text="1 位存储" w={86} tone="teal" />
    </Shell>
  );
}

function FlipFlopCircuit({ kind }: { kind: 'jk' | 'd' | 't' }) {
  const name = `${kind}-flipflop`;
  const expr = kind === 'jk' ? 'Q* = JQ′ + K′Q' : kind === 'd' ? 'Q* = D' : 'Q* = T ⊕ Q';
  return (
    <Shell>
      <Sym name={name} x={225} y={95} s={1.15} />
      <Pulse x={54} y={68} w={56} amp={14} color={ACCENT} />
      <Lbl x={82} y={44} c={ACCENT} size={10.5} bold>CP ↑</Lbl>
      {kind === 'jk' && (
        <>
          <Chip x={75} y={135} label="J" value="1" tone="logic" w={46} />
          <Chip x={75} y={177} label="K" value="1" tone="acc" w={46} />
          <W d="M98 135 H250 M98 177 H250" />
        </>
      )}
      {kind === 'd' && (
        <>
          <Chip x={75} y={156} label="D" value="1" tone="logic" w={46} />
          <W d="M98 156 H250" />
        </>
      )}
      {kind === 't' && (
        <>
          <Chip x={75} y={156} label="T" value="1" tone="logic" w={46} />
          <W d="M98 156 H250" />
        </>
      )}
      <W d="M390 140 H456 M390 182 H456" />
      <Led x={492} y={140} on={false} label="Q" c={MUTED} />
      <Led x={492} y={182} on label="Q′" />
      <Badge x={448} y={60} text={expr} w={174} tone="ink" />
      <Lbl x={280} y={232} c={TEAL} bold size={10.5}>只在时钟有效沿采样 → 一个周期最多翻转一次</Lbl>
      <Lbl x={280} y={260} c={MUTED} size={10.5} sans>
        {kind === 'jk' ? 'J=K=1 时每来一个时钟翻转一次 → 二分频' : kind === 'd' ? 'Q′ 接回 D 即可构成二分频；D=0 置 0，D=1 置 1' : 'T=1 时翻转（二分频）；T=0 时保持'}
      </Lbl>
      <Badge x={452} y={250} text="边沿触发" w={96} tone="acc" />
    </Shell>
  );
}

function BlockBox({ x, y, w, h, title, sub, dark = true }: { x: number; y: number; w: number; h: number; title: string; sub?: string; dark?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={dark ? '#0c1a26' : '#fff'} stroke={dark ? 'none' : INK} strokeOpacity={0.15} />
      <text x={x + w / 2} y={y + h / 2 + (sub ? -2 : 6)} textAnchor="middle" fill={dark ? '#f4f0e6' : INK} fontFamily={FONT} fontSize={16} fontWeight={700}>{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" fill={dark ? '#f4f0e6' : INK} opacity={0.6} fontFamily={FONT} fontSize={10}>{sub}</text>}
    </g>
  );
}

function CounterCircuit() {
  return (
    <Shell>
      <BlockBox x={200} y={82} w={170} h={112} title="74LS160" sub="同步十进制计数器" />
      <Chip x={62} y={86} label="CR′" value="1" tone="acc" w={54} />
      <Chip x={62} y={128} label="LD′" value="1" tone="acc" w={54} />
      <Chip x={62} y={170} label="EP/ET" value="1" tone="logic" w={62} />
      <W d="M89 86 H200 M89 128 H200 M93 170 H200" />
      <Chip x={500} y={112} label="Q₃Q₂Q₁Q₀" value="1001 = 9" tone="teal" w={92} />
      <W d="M370 112 H454" />
      <W d="M370 168 H470" />
      <Led x={505} y={168} on label="RCO" />
      <Pulse x={58} y={214} w={70} amp={15} />
      <Lbl x={92} y={196} c={ACCENT} size={10.5} bold>CP ↑</Lbl>
      <Lbl x={280} y={228} c={MUTED} size={10.5} sans>CR′ 异步清零 · LD′ 同步置数 · 计数到 1001 后回 0000</Lbl>
      <Badge x={280} y={262} text="RCO = ET · Q₃ · Q₀" w={170} tone="teal" />
      <Lbl x={452} y={48} c={ACCENT} bold size={10.5}>模 10 → 0…9 循环</Lbl>
    </Shell>
  );
}

function ShiftRegisterCircuit() {
  return (
    <Shell>
      <BlockBox x={190} y={86} w={180} h={104} title="74HC194" sub="4 位双向通用移位寄存器" />
      <Chip x={64} y={82} label="S₁ S₀" value="01 右移" tone="logic" w={78} />
      <Chip x={64} y={126} label="SR" value="1" tone="teal" w={48} />
      <Chip x={64} y={168} label="CLK ↑" tone="acc" w={58} />
      <W d="M103 82 H190 M88 126 H190 M93 168 H190" />
      <W d="M370 138 H452" />
      {['Q0', 'Q1', 'Q2', 'Q3'].map((q, i) => (
        <g key={q}>
          <Led x={486 + i * 0} y={138} on={i !== 3} c={i % 2 ? TEAL : ACCENT} />
        </g>
      ))}
      <g>
        {['1', '0', '1', '1'].map((v, i) => (
          <g key={i}>
            <rect x={432 + i * 27} y={112} width={23} height={50} rx={7} fill={v === '1' ? '#0c1a26' : '#e9e4d8'} />
            <text x={443.5 + i * 27} y={128} textAnchor="middle" fontFamily={FONT} fontSize={9} fill={v === '1' ? '#f4f0e6' : INK} opacity={0.7}>Q{i}</text>
            <text x={443.5 + i * 27} y={148} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={700} fill={v === '1' ? '#f4f0e6' : INK}>{v}</text>
          </g>
        ))}
      </g>
      <Badge x={280} y={46} text="00 保持 · 01 右移 · 10 左移 · 11 并行置数" w={306} tone="teal" />
      <Lbl x={280} y={228} c={MUTED} size={10.5} sans>右移：Q₀→Q₁→Q₂→Q₃，串行输入 SR 进入 Q₀；左移方向相反</Lbl>
      <Lbl x={280} y={260} c={ACCENT} bold size={10.5}>串行 ↔ 并行转换 · 环形/扭环形计数器</Lbl>
    </Shell>
  );
}

function DecoderCircuit() {
  const active = 5;
  return (
    <Shell>
      <BlockBox x={170} y={74} w={160} h={150} title="74HC138" sub="3 线 - 8 线译码器" />
      <Chip x={56} y={78} label="A2 A1 A0" value="101" tone="logic" w={82} />
      <Chip x={56} y={122} label="E3" value="1" tone="teal" w={44} />
      <Chip x={56} y={158} label="E2′" value="0" tone="acc" w={48} />
      <Chip x={56} y={192} label="E1′" value="0" tone="acc" w={48} />
      <W d="M97 78 H170 M78 122 H170 M80 158 H170 M80 192 H170" />
      {Array.from({ length: 8 }, (_, i) => {
        const y = 64 + i * 25;
        const on = i === active;
        return (
          <g key={i}>
            <W d={`M330 ${y} H392`} t={on} />
            <Led x={408} y={y} on={on} c={ACCENT} />
            <Lbl x={428} y={y + 4} anchor="start" c={on ? ACCENT : MUTED} size={10.5} bold={on}>Y{i}′</Lbl>
          </g>
        );
      })}
      <Badge x={478} y={58} text="仅 Y5′ = 0" w={112} tone="acc" />
      <Lbl x={476} y={218} c={MUTED} size={10.5}>Y_i′ = m_i′</Lbl>
      <Lbl x={476} y={238} c={TEAL} bold size={10.5}>L = (∏Y_i′)′</Lbl>
      <Lbl x={280} y={266} c={MUTED} size={10.5} sans>地址 101 → 只有 Y5′ 变低；输出低有效，常用与非门收集最小项</Lbl>
    </Shell>
  );
}

function MuxCircuit() {
  const sel = 5;
  return (
    <Shell>
      <BlockBox x={190} y={74} w={150} h={150} title="74HC151" sub="8 选 1 数据选择器" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <Chip x={64} y={62 + i * 21} label={`D${i}`} value={i === sel ? '1' : '0'} tone={i === sel ? 'acc' : 'logic'} w={56} />
          <W d={`M92 ${62 + i * 21} H190`} a={i === sel} />
        </g>
      ))}
      <Chip x={70} y={252} label="S2 S1 S0" value="101" tone="ink" w={86} />
      <W d="M113 252 V244 H265 V224" />
      <W d="M340 150 H430" a />
      <Led x={470} y={150} on label="Y = 1" />
      <W d="M430 150 V196 H454" />
      <Led x={470} y={196} on={false} label="Y′ = 0" c={MUTED} />
      <Badge x={460} y={64} text="Y = Σ m_i D_i" w={128} tone="ink" />
      <Lbl x={280} y={40} c={MUTED} size={10.5} sans>E′ 使能低有效 · 被选通道 D_i 直接送到 Y</Lbl>
      <Lbl x={470} y={250} c={TEAL} bold size={10.5}>101 → D5 = 1</Lbl>
    </Shell>
  );
}

function EncoderCircuit() {
  return (
    <Shell>
      <BlockBox x={190} y={70} w={160} h={160} title="74LS148" sub="8 线 - 3 线优先编码器" />
      {Array.from({ length: 8 }, (_, i) => {
        const idx = 7 - i;
        const active = idx === 5;
        return (
          <g key={idx}>
            <Chip x={65} y={58 + i * 22} label={`I${idx}′`} value={active ? '0 有效' : '1'} tone={active ? 'acc' : 'ink'} w={64} />
            <W d={`M97 ${58 + i * 22} H190`} a={active} />
          </g>
        );
      })}
      <W d="M350 116 H420" />
      <Led x={452} y={116} on label="A2′A1′A0′ = 010" c={TEAL} />
      <W d="M350 158 H420" />
      <Led x={452} y={158} on label="GS′ = 0" c={ACCENT} />
      <W d="M350 196 H420" />
      <Led x={452} y={196} on={false} label="EO′ = 1" c={MUTED} />
      <Lbl x={460} y={72} c={ACCENT} bold size={10.5}>优先级：I7′ 最高 → I0′ 最低</Lbl>
      <Lbl x={460} y={236} c={MUTED} size={10} sans>I5′ 有效 → 编号 5 = 101 → 取反 010</Lbl>
      <Chip x={270} y={264} label="EI′ = 0" tone="teal" w={74} />
    </Shell>
  );
}

function AdderCircuit() {
  return (
    <Shell>
      <BlockBox x={205} y={86} w={140} h={106} title="全加器 FA" sub="1 位二进制加法" />
      <Chip x={70} y={104} label="A" value="1" tone="logic" w={48} />
      <Chip x={70} y={140} label="B" value="1" tone="logic" w={48} />
      <Chip x={70} y={176} label="Ci" value="1" tone="acc" w={48} />
      <W d="M94 104 H205 M94 140 H205 M94 176 H205" />
      <W d="M345 120 H432" />
      <Led x={468} y={120} on label="S = 1" c={TEAL} />
      <W d="M345 164 H432" />
      <Led x={468} y={164} on label="Co = 1" c={ACCENT} />
      <Badge x={450} y={54} text="S = A ⊕ B ⊕ Ci" w={154} tone="ink" />
      <Badge x={450} y={224} text="Co = AB + Ci(A ⊕ B)" w={176} tone="teal" />
      <Lbl x={280} y={270} c={MUTED} size={10.5} sans>1+1+1 = 11₂：本位和 S=1，向高位进位 Co=1；4 位可用 74LS283</Lbl>
    </Shell>
  );
}

function MagnitudeComparatorCircuit() {
  return (
    <Shell>
      <BlockBox x={190} y={76} w={170} h={136} title="74HC85" sub="4 位数值比较器" />
      <Chip x={70} y={112} label="A3…A0" value="1010" tone="logic" w={86} />
      <Chip x={70} y={170} label="B3…B0" value="1001" tone="teal" w={86} />
      <W d="M113 112 H190 M113 170 H190" />
      <W d="M360 110 H428 M360 150 H428 M360 190 H428" />
      <Led x={462} y={110} on label="A > B" c={ACCENT} />
      <Led x={482} y={150} on={false} label="A = B" c={MUTED} />
      <Led x={462} y={190} on={false} label="A < B" c={MUTED} />
      <Lbl x={280} y={54} c={ACCENT} bold size={11.5}>1010₂ (10) &gt; 1001₂ (9)</Lbl>
      <Chip x={476} y={244} label="级联：I_A>B / I_A=B / I_A<B" tone="ink" w={214} />
      <Lbl x={280} y={276} c={MUTED} size={10.5} sans>A ≠ B 时结果由 A、B 决定；只有 A = B 时才看级联输入</Lbl>
    </Shell>
  );
}

function SevenSegmentCircuit() {
  // digit 5 segments: a f g c d lit
  const lit = new Set(['a', 'f', 'g', 'c', 'd']);
  const segs: Record<string, string> = {
    a: 'M290 58 H360', b: 'M372 70 V128', c: 'M372 142 V200', d: 'M290 212 H360', e: 'M278 142 V200', f: 'M278 70 V128', g: 'M290 135 H360',
  };
  return (
    <Shell>
      <Chip x={68} y={96} label="D C B A" value="0101" tone="logic" w={88} />
      <W d="M112 96 H170" />
      <rect x={170} y={82} width={86} height={56} rx={12} fill="#fff" stroke={INK} strokeOpacity={0.15} />
      <text x={213} y={106} textAnchor="middle" fontFamily={FONT} fontSize={11.5} fontWeight={700} fill={INK}>74LS48</text>
      <text x={213} y={124} textAnchor="middle" fontFamily={SANS} fontSize={9.5} fill={MUTED}>BCD→七段译码</text>
      {Object.keys(segs).map((s) => (
        <g key={s}>
          <W d={segs[s] as string} t={lit.has(s)} w={13} />
          <path d={segs[s] as string} fill="none" stroke={lit.has(s) ? '#0b7d79' : '#e4dfd4'} strokeWidth={9} strokeLinecap="round" />
        </g>
      ))}
      {['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((s, i) => {
        const pos: Record<string, [number, number]> = { a: [325, 46], b: [388, 100], c: [388, 174], d: [325, 234], e: [262, 174], f: [262, 100], g: [325, 122] };
        return <Lbl key={s} x={pos[s][0]} y={pos[s][1]} size={9.5} c={lit.has(s) ? TEAL : MUTED} bold>{s}</Lbl>;
      })}
      <W d="M256 110 H290" t />
      <W d="M171 110 H145" />
      <Lbl x={475} y={84} c={ACCENT} bold size={12}>数字 5：a f g c d 亮</Lbl>
      <Lbl x={475} y={110} c={TEAL} bold size={10.5}>共阴极：段驱动高电平点亮</Lbl>
      <Lbl x={475} y={130} c={MUTED} size={10.5}>共阳极：段驱动低电平点亮</Lbl>
      <Badge x={455} y={190} text="每段串联限流电阻" w={150} tone="ink" />
      <Lbl x={280} y={272} c={MUTED} size={10.5} sans>多位显示用动态扫描：轮流点亮每一位，刷新率 &gt; 50 Hz</Lbl>
    </Shell>
  );
}

function MemoryCircuit() {
  return (
    <Shell>
      <BlockBox x={195} y={74} w={160} h={136} title="SRAM / ROM" sub="2ⁿ 个字 × m 位" />
      <Chip x={60} y={108} label="A0…A11" value="12 位地址" tone="logic" w={84} />
      <W d="M102 108 H195" />
      <Chip x={60} y={160} label="D0…D7" value="8 位数据" tone="teal" w={84} />
      <W d="M102 160 H195" t />
      <Chip x={60} y={212} label="CS′ WE′" tone="acc" w={74} />
      <W d="M97 212 H195" />
      <W d="M355 132 H460" />
      <g>
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={270 + (i % 4) * 34} y={44 + Math.floor(i / 4) * 9} width={28} height={5} rx={2.5} fill={[0, 1, 3, 4, 6, 7, 9, 11, 12, 15].includes(i) ? '#ee5b2b' : '#e6e0d4'} opacity={0.9} />
        ))}
      </g>
      <Badge x={462} y={90} text="4096 × 8 bit = 4 KB" w={172} tone="ink" />
      <Lbl x={462} y={132} c={TEAL} bold size={10.5}>地址 12 根、数据 8 根</Lbl>
      <Lbl x={462} y={154} c={MUTED} size={10}>SRAM：6 管，快，Cache</Lbl>
      <Lbl x={462} y={174} c={MUTED} size={10}>DRAM：1T1C，需刷新，主存</Lbl>
      <Lbl x={280} y={252} c={MUTED} size={10.5} sans>容量 = 字数 × 位数 = 2ⁿ × m；ROM 掉电不丢失，RAM 掉电丢失</Lbl>
      <Lbl x={280} y={274} c={ACCENT} bold size={10.5}>字扩展 / 位扩展 / 字位同时扩展</Lbl>
    </Shell>
  );
}

function DacCircuit() {
  return (
    <Shell>
      <Chip x={60} y={108} label="b3 b2 b1 b0" value="0100 1111" tone="logic" w={96} />
      <W d="M108 108 H190" />
      <BlockBox x={190} y={78} w={166} h={84} title="R-2R DAC" sub="只有 R 与 2R 两种阻值" />
      <W d="M356 120 H430" />
      <Chip x={478} y={120} label="v_O" value="1.58 V" tone="teal" w={88} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={i}>
          <rect x={188 + i * 27} y={204 - 8 * i} width={20} height={8 + 8 * i} rx={3} fill={i === 6 ? ACCENT : i < 7 ? '#f0c9b9' : '#e8e2d6'} opacity={i === 6 ? 0.9 : 0.75} />
        </g>
      ))}
      <Lbl x={292} y={230} c={MUTED} size={10}>输出 staircase：16 个台阶</Lbl>
      <Badge x={462} y={64} text="1 LSB = V_REF / 2ⁿ" w={152} tone="ink" />
      <Lbl x={462} y={164} c={TEAL} bold size={10.5}>v_O = −(V_REF·R_f / 2ⁿR)·N</Lbl>
      <Lbl x={462} y={186} c={MUTED} size={10}>满量程 = (2ⁿ−1)/2ⁿ · V_REF</Lbl>
      <Lbl x={280} y={268} c={MUTED} size={10.5} sans>数字量 N=79，1 LSB=0.02 V → 79 × 0.02 = 1.58 V；最大值比 V_REF 小 1 LSB</Lbl>
    </Shell>
  );
}

function AdcCircuit() {
  return (
    <Shell>
      <Chip x={62} y={120} label="v_I" value="模拟输入" tone="teal" w={82} />
      <W d="M103 120 H170" />
      <BlockBox x={170} y={90} w={72} h={60} title="S/H" dark={false} />
      <W d="M242 120 H280" />
      <BlockBox x={280} y={90} w={84} h={60} title="量化" dark={false} />
      <W d="M364 120 H402" />
      <BlockBox x={402} y={90} w={84} h={60} title="编码" dark={false} />
      <W d="M486 120 H520" />
      <Chip x={480} y={54} label="D7…D0" value="8 位数字输出" tone="logic" w={100} />
      <W d="M480 71 V87" />
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i}>
            <line x1={198 + i * 46} y1={236} x2={198 + i * 46} y2={204 - i * 6} stroke={i < 6 ? TEAL : '#d9d2c4'} strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
        <path d="M150 184 H480" stroke={ACCENT} strokeWidth={1.5} strokeDasharray="4 4" fill="none" />
      </g>
      <Lbl x={480} y={168} c={ACCENT} bold size={10}>v_I（水平线）</Lbl>
      <Lbl x={290} y={266} c={MUTED} size={10.5} sans>采样 → 保持 → 量化 → 编码；量化误差 ≤ ±½ LSB</Lbl>
      <Badge x={452} y={214} text="SAR：n 次比较" w={124} tone="ink" />
      <Lbl x={282} y={198} c={TEAL} bold size={10.5}>f_s ≥ 2·f_max</Lbl>
    </Shell>
  );
}

function PldCircuit() {
  return (
    <Shell>
      <Chip x={62} y={110} label="A B C D" value="4 个输入" tone="logic" w={84} />
      <W d="M104 110 H160" />
      <rect x={160} y={64} width={170} height={118} rx={14} fill="#0c1a26" />
      <text x={245} y={90} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={13} fontWeight={700}>4-LUT</text>
      <g>
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={176 + (i % 4) * 34} y={104 + Math.floor(i / 4) * 17} width={27} height={12} rx={4} fill={[1, 2, 4, 7, 8, 11, 13, 14].includes(i) ? '#ee5b2b' : 'rgba(244,240,230,0.16)'} />
        ))}
      </g>
      <W d="M330 124 H400" t />
      <Led x={438} y={124} on label="F = Σm(...)" />
      <W d="M245 182 V218" t />
      <rect x={186} y={218} width={118} height={40} rx={10} fill="#fff" stroke={INK} strokeOpacity={0.15} />
      <text x={245} y={243} textAnchor="middle" fontFamily={FONT} fontSize={11} fontWeight={700} fill={INK}>DFF 寄存器</text>
      <W d="M304 238 H400 V190 H490 V158" />
      <W d="M438 132 V248 H400" dashed />
      <Lbl x={460} y={272} c={MUTED} size={10.5} sans>查找表 + 触发器 + 可编程互连</Lbl>
      <Badge x={462} y={62} text="2⁴ = 16 bit 真值表" w={150} tone="ink" />
      <Lbl x={475} y={190} c={TEAL} bold size={10.5}>可实现任意 4 输入函数</Lbl>
      <Lbl x={280} y={286} c={MUTED} size={10} sans>PLA / PAL / GAL → CPLD（宏单元）→ FPGA（LUT + FF + 互连）</Lbl>
    </Shell>
  );
}

/* ------------------------------ switch ------------------------------ */

export default function CircuitPreview({ doc }: { doc: ComponentDoc }) {
  const engine = doc.lab.engine;
  switch (engine) {
    case 'resistor': return <ResistorCircuit />;
    case 'capacitor': return <CapacitorCircuit />;
    case 'inductor': return <InductorCircuit />;
    case 'transformer': return <TransformerCircuit />;
    case 'crystal': return <CrystalCircuit />;
    case 'diode': return <DiodeCircuit />;
    case 'zener': return <ZenerCircuit />;
    case 'led': return <LedCircuit />;
    case 'photodiode': return <PhotodiodeCircuit />;
    case 'bjt': return <BjtCircuit />;
    case 'mosfet': return <MosfetCircuit />;
    case 'jfet': return <JfetCircuit />;
    case 'opamp': return <OpAmpCircuit />;
    case 'comparator': return <ComparatorCircuit />;
    case 'current-mirror': return <CurrentMirrorCircuit />;
    case 'regulator': return <RegulatorCircuit />;
    case 'timer555': return <Timer555Circuit />;
    case 'logic-gate': {
      const gate = (doc.lab.config?.gate as GateType) || 'and';
      return <GateCircuit type={gate} />;
    }
    case 'tri-state': return <TriStateCircuit />;
    case 'od-gate': return <OdGateCircuit />;
    case 'transmission-gate': return <TransmissionGateCircuit />;
    case 'schmitt': return <SchmittCircuit />;
    case 'latch': return <LatchCircuit kind={(doc.lab.config?.type as 'sr' | 'd') || 'sr'} />;
    case 'flipflop': return <FlipFlopCircuit kind={(doc.lab.config?.type as 'jk' | 'd' | 't') || 'd'} />;
    case 'counter': return <CounterCircuit />;
    case 'shift-register': return <ShiftRegisterCircuit />;
    case 'decoder': return <DecoderCircuit />;
    case 'mux': return <MuxCircuit />;
    case 'encoder': return <EncoderCircuit />;
    case 'adder': return <AdderCircuit />;
    case 'magnitude-comparator': return <MagnitudeComparatorCircuit />;
    case 'seven-segment': return <SevenSegmentCircuit />;
    case 'memory': return <MemoryCircuit />;
    case 'dac': return <DacCircuit />;
    case 'adc': return <AdcCircuit />;
    case 'lut': return <PldCircuit />;
    default: return <ResistorCircuit />;
  }
}
