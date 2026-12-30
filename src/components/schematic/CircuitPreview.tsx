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

/** Map a point from a symbol's local 160×120 space to canvas coords (x,y = symbol centre). */
function tp(cx: number, cy: number, s: number, px: number, py: number, rot = 0): [number, number] {
  const dx = (px - 80) * s;
  const dy = (py - 60) * s;
  const r = (rot * Math.PI) / 180;
  const c = Math.cos(r);
  const si = Math.sin(r);
  return [cx + dx * c - dy * si, cy + dx * si + dy * c];
}
const n1 = (v: number) => v.toFixed(1);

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
  const h = value === undefined ? 26 : 28;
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
      <Battery x={95} y={154} label="V₀" />
      <W d="M95 145 V95 H180 M250 95 H470 V144 M470 156 V235 H95 V163" />
      <ResH x={215} y={95} label="R" />
      <CapV x={470} y={150} label="C" value="+q / −q" />
      <Flow d="M110 95 H170 M255 95 H448 M470 230 H200" t />
      <Lbl x={320} y={76} c={ACCENT} bold>i = C·dv/dt</Lbl>
      <Lbl x={320} y={188} c={TEAL} bold>τ = R·C</Lbl>
      <Lbl x={280} y={270} c={MUTED} size={10.5}>E = ½ C v²</Lbl>
    </Shell>
  );
}

function InductorCircuit() {
  return (
    <Shell>
      <Battery x={95} y={154} label="V" />
      <W d="M95 145 V95 H143 M187 95 H235 M335 95 H470 V235 H95 V163" />
      <ResH x={165} y={95} label="R" w={44} />
      <path d="M235 95 a12.5 12.5 0 0 1 25 0 a12.5 12.5 0 0 1 25 0 a12.5 12.5 0 0 1 25 0 a12.5 12.5 0 0 1 25 0" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
      <Lbl x={285} y={66} bold>L</Lbl>
      <Flow d="M110 95 H440 V235 H180" t />
      <Lbl x={365} y={78} c={TEAL} bold>v = L·di/dt</Lbl>
      <Lbl x={350} y={188} c={TEAL} bold>τ = L/R</Lbl>
      <Badge x={440} y={268} text="W = ½ L i²" w={100} tone="teal" />
    </Shell>
  );
}

function TransformerCircuit() {
  const c = [280, 150] as const;
  const s = 1.1;
  const pT = tp(c[0], c[1], s, 48, 12);
  const pB = tp(c[0], c[1], s, 48, 108);
  const sT = tp(c[0], c[1], s, 112, 12);
  const sB = tp(c[0], c[1], s, 112, 108);
  return (
    <Shell>
      <AcSource x={95} y={150} label="v₁ (AC)" />
      <Sym name="transformer" x={c[0]} y={c[1]} s={s} />
      <W d={`M95 128 V${n1(pT[1])} H${n1(pT[0])}`} />
      <W d={`M95 172 V${n1(pB[1])} H${n1(pB[0])}`} />
      <W d={`M${n1(sT[0])} ${n1(sT[1])} H470 V163 M470 207 V${n1(sB[1])} H${n1(sB[0])}`} />
      <ResV x={470} y={185} label="R_L" h={44} />
      <Flow d={`M120 ${n1(pT[1])} H235 M335 ${n1(pB[1])} H335`} t />
      <Lbl x={280} y={48} c={ACCENT} bold size={12}>V₁/V₂ = N₁/N₂</Lbl>
      <Lbl x={390} y={262} c={TEAL} bold>R_in = (N₁/N₂)² · R_L</Lbl>
      <Lbl x={160} y={278} c={MUTED} size={10.5}>只有交流能通过变压器</Lbl>
    </Shell>
  );
}

function CrystalCircuit() {
  const inv = [250, 170] as const, sI = 1.0;
  const gi = tp(inv[0], inv[1], sI, 14, 60);
  const go = tp(inv[0], inv[1], sI, 148, 60);
  const xc = [250, 68] as const, sX = 0.9;
  const xl = tp(xc[0], xc[1], sX, 12, 60);
  const xr = tp(xc[0], xc[1], sX, 148, 60);
  return (
    <Shell>
      <Sym name="crystal" x={xc[0]} y={xc[1]} s={sX} />
      <Sym name="not-gate" x={inv[0]} y={inv[1]} s={sI} />
      <W d={`M${n1(xl[0])} ${n1(xl[1])} H${n1(gi[0])} V${n1(gi[1])}`} />
      <W d={`M${n1(go[0])} ${n1(go[1])} H356 V${n1(xr[1])} H${n1(xr[0])}`} />
      <Dot x={gi[0]} y={gi[1]} />
      <Dot x={go[0]} y={go[1]} />
      <Dot x={356} y={go[1]} />
      <W d={`M${n1(gi[0])} ${n1(gi[1])} V208`} />
      <CapV x={gi[0]} y={214} label="C_g1" />
      <W d={`M${n1(gi[0])} 220 V246`} />
      <Gnd x={gi[0]} y={246} />
      <W d={`M356 ${n1(go[1])} V208`} />
      <CapV x={356} y={214} label="C_g2" />
      <W d="M356 220 V246" />
      <Gnd x={356} y={246} />
      <Lbl x={474} y={74} c={TEAL} bold>f_s = 1 / (2π√(L_m C_m))</Lbl>
      <Lbl x={474} y={98} c={MUTED} size={10.5}>Q 极高 · 频率最稳</Lbl>
      <Badge x={474} y={146} text="Pierce 振荡器" w={116} tone="acc" />
      <Lbl x={464} y={190} c={MUTED} size={10.5} sans>反相器提供 180° 相移，</Lbl>
      <Lbl x={464} y={208} c={MUTED} size={10.5} sans>晶体在 f_s 附近再补 180°</Lbl>
    </Shell>
  );
}

function DiodeCircuit() {
  const d = [285, 110] as const;
  const dl = tp(d[0], d[1], 1, 18, 60);
  const dr = tp(d[0], d[1], 1, 142, 60);
  return (
    <Shell>
      <AcSource x={95} y={170} label="v₂ (AC)" />
      <W d={`M95 148 V110 H${n1(dl[0])}`} />
      <W d={`M${n1(dr[0])} 110 H455 V164 M455 216 V245 H95 V192`} />
      <Sym name="diode" x={d[0]} y={d[1]} s={1} />
      <ResV x={455} y={190} h={44} label="R_L" />
      <Lbl x={285} y={78} c={ACCENT} bold>D</Lbl>
      <Flow d="M115 110 H210 M360 110 H455" />
      <Lbl x={392} y={68} c={ACCENT} bold>半波：0.45·V₂</Lbl>
      <Lbl x={392} y={86} c={TEAL} bold>桥式：0.9·V₂</Lbl>
      <Lbl x={230} y={278} c={MUTED} size={10.5}>单向导电：正偏导通，反偏截止</Lbl>
      <Badge x={466} y={272} text="PIV = √2·V₂" w={112} tone="teal" />
    </Shell>
  );
}

function ZenerCircuit() {
  return (
    <Shell>
      <Chip x={56} y={85} label="V_in" tone="acc" w={58} />
      <W d="M85 85 H166 M214 85 H350" />
      <ResH x={190} y={85} label="R" value="限流" w={48} />
      <Dot x={350} y={85} />
      <W d="M350 85 V114.2" />
      <Sym name="zener" x={350} y={170} s={0.9} rot={-90} />
      <W d="M350 225.8 V248 M350 248 H470 M470 85 V132 M470 188 V248" />
      <Dot x={470} y={85} />
      <ResV x={470} y={160} h={56} label="R_L" />
      <Gnd x={410} y={248} />
      <Lbl x={326} y={160} anchor="end" c={ACCENT} bold size={10.5}>D_Z</Lbl>
      <Lbl x={326} y={176} anchor="end" c={MUTED} size={10}>反向击穿</Lbl>
      <Flow d="M95 85 H160 M220 85 H340" />
      <Badge x={488} y={44} text="V_o ≈ V_Z" w={92} tone="acc" />
      <Lbl x={275} y={282} c={MUTED} size={10.5}>R = (V_in − V_Z) / (I_Z + I_L)</Lbl>
    </Shell>
  );
}

function LedCircuit() {
  const l = [330, 100] as const, s = 0.9;
  const ll = tp(l[0], l[1], s, 18, 60);
  const lr = tp(l[0], l[1], s, 142, 60);
  return (
    <Shell>
      <circle cx={330} cy={100} r={36} fill={ACCENT} opacity={0.1} />
      <Battery x={95} y={160} label="V_S" />
      <W d={`M95 151 V100 H161 M219 100 H${n1(ll[0])}`} />
      <W d={`M${n1(lr[0])} 100 H470 V240 H95 V169`} />
      <ResH x={190} y={100} label="R" w={58} />
      <Sym name="led" x={l[0]} y={l[1]} s={s} />
      <Flow d="M104 100 H154 M225 100 H268 M390 100 H470 V240 H115" />
      <Lbl x={190} y={136} c={TEAL} size={10.5} bold>R=(V_S−V_F)/I_F</Lbl>
      <Lbl x={438} y={82} c={ACCENT} bold>I_F →</Lbl>
      <Badge x={340} y={272} text="V_F：红 2.0 V · 蓝 3.2 V" w={224} tone="teal" />
    </Shell>
  );
}

function PhotodiodeCircuit() {
  const d = [300, 120] as const, s = 0.95;
  const dl = tp(d[0], d[1], s, 18, 60, 180);
  const dr = tp(d[0], d[1], s, 142, 60, 180);
  return (
    <Shell>
      <Sym name="photodiode" x={d[0]} y={d[1]} s={s} rot={180} />
      <W d={`M${n1(dl[0])} 120 H130 V161 M130 179 V250 H230`} />
      <W d={`M270 250 H500 V120 H${n1(dr[0])}`} />
      <Battery x={130} y={170} />
      <circle cx={250} cy={250} r={20} fill={PAPER} stroke={INK} strokeWidth={2.2} />
      <Lbl x={250} y={256} bold size={15}>A</Lbl>
      <Flow d="M365 120 H500 V244" t />
      {[0, 1, 2].map((i) => (
        <g key={i} stroke={ACCENT} strokeWidth={2.2} strokeLinecap="round" fill="none">
          <path d={`M${225 + i * 24} ${48 + i * 5} L${245 + i * 24} ${74 + i * 5}`} />
          <path d={`M${239 + i * 24} ${72 + i * 5} L${247 + i * 24} ${77 + i * 5} L${243 + i * 24} ${68 + i * 5}`} />
        </g>
      ))}
      <Lbl x={390} y={72} c={ACCENT} bold>光照 hν</Lbl>
      <Lbl x={430} y={146} c={MUTED} size={10.5}>反向偏置</Lbl>
      <Lbl x={290} y={282} c={TEAL} bold>I_ph ∝ 光照强度（µA 级）</Lbl>
      <Lbl x={420} y={54} c={MUTED} size={10}>光电流方向</Lbl>
    </Shell>
  );
}

function BjtCircuit() {
  const c = [280, 158] as const, s = 1;
  const B = tp(c[0], c[1], s, 18, 60);
  const C = tp(c[0], c[1], s, 98, 12);
  const E = tp(c[0], c[1], s, 98, 108);
  return (
    <Shell>
      <W d={`M190 55 H400 M190 55 V73 M190 117 V${n1(B[1])} M190 ${n1(B[1])} H${n1(B[0])}`} />
      <W d={`M${n1(C[0])} 55 V66 M${n1(C[0])} 110 V${n1(C[1])} M${n1(C[0])} ${n1(C[1])} H440`} />
      <W d={`M${n1(E[0])} ${n1(E[1])} V212 M${n1(E[0])} 238 V255`} />
      <Lbl x={320} y={42} c={ACCENT} bold>+V_CC</Lbl>
      <ResV x={190} y={95} h={44} label="R_b" />
      <ResV x={C[0]} y={88} h={44} label="R_c" />
      <ResV x={E[0]} y={225} h={26} label="R_e" />
      <Gnd x={190} y={238} />
      <Gnd x={E[0]} y={255} />
      <Sym name="bjt" x={c[0]} y={c[1]} s={s} />
      <Chip x={62} y={B[1]} label="v_i" tone="teal" w={52} />
      <CapH x={136} y={B[1]} label="C₁" />
      <W d={`M88 ${n1(B[1])} H130 M142 ${n1(B[1])} H${n1(B[0])}`} />
      <Dot x={115} y={B[1]} />
      <W d={`M115 ${n1(B[1])} V238`} />
      <Gnd x={115} y={238} />
      <Lbl x={466} y={96} c={TEAL} bold>v_o</Lbl>
      <Lbl x={440} y={130} anchor="end" c={MUTED} size={10}>共射极放大 · 反相</Lbl>
      <Flow d={`M98 ${n1(B[1])} H${n1(B[0] - 14)} M${n1(C[0])} 60 V64`} />
      <Badge x={462} y={214} text="I_C = β·I_B" w={108} tone="acc" />
      <Badge x={438} y={250} text="放大区：发射结正偏、集电结反偏" w={236} tone="teal" />
    </Shell>
  );
}

function MosfetCircuit() {
  const c = [280, 155] as const, s = 1;
  const G = tp(c[0], c[1], s, 16, 60);
  const D = tp(c[0], c[1], s, 102, 12);
  const S = tp(c[0], c[1], s, 102, 108);
  return (
    <Shell>
      <W d={`M302 55 H420 M302 55 V66 M302 110 V${n1(D[1])} M302 ${n1(D[1])} H440`} />
      <W d={`M${n1(G[0])} ${n1(G[1])} H168 V176`} />
      <W d={`M${n1(S[0])} ${n1(S[1])} V245`} />
      <Lbl x={315} y={42} c={ACCENT} bold>+V_DD</Lbl>
      <ResV x={302} y={88} h={44} label="R_d" />
      <ResV x={168} y={198} h={44} label="R_g" />
      <Gnd x={168} y={220} />
      <Gnd x={302} y={245} />
      <Sym name="mosfet" x={c[0]} y={c[1]} s={s} />
      <Chip x={60} y={G[1]} label="v_i" tone="teal" w={52} />
      <CapH x={132} y={G[1]} label="C₁" />
      <W d={`M86 ${n1(G[1])} H126 M138 ${n1(G[1])} H${n1(G[0])}`} />
      <Dot x={168} y={G[1]} />
      <Flow d={`M94 ${n1(G[1])} H${n1(G[0] - 16)} M302 60 V64`} />
      <Lbl x={466} y={96} c={TEAL} bold>v_o</Lbl>
      <Lbl x={440} y={130} anchor="end" c={MUTED} size={10}>共源极放大 · 反相</Lbl>
      <Badge x={438} y={214} text="I_D = K_n(V_GS − V_TN)²" w={180} tone="acc" />
      <Badge x={432} y={250} text="g_m = 2K_n(V_GS − V_TN) = 2√(K_n I_D)" w={238} tone="teal" />
    </Shell>
  );
}

function JfetCircuit() {
  const c = [280, 158] as const, s = 1;
  const G = tp(c[0], c[1], s, 18, 68);
  const D = tp(c[0], c[1], s, 98, 12);
  const S = tp(c[0], c[1], s, 98, 108);
  return (
    <Shell>
      <W d={`M298 55 H420 M298 55 V68 M298 116 V${n1(D[1])} M298 ${n1(D[1])} H440`} />
      <W d={`M${n1(G[0])} ${n1(G[1])} H166 V188`} />
      <W d={`M${n1(S[0])} ${n1(S[1])} V214 M298 238 V258`} />
      <Lbl x={315} y={42} c={ACCENT} bold>+V_DD</Lbl>
      <ResV x={298} y={92} h={48} label="R_d" />
      <ResV x={166} y={210} h={44} label="R_g" />
      <Gnd x={166} y={232} />
      <ResV x={298} y={226} h={24} label="R_s" />
      <Gnd x={298} y={258} />
      <Sym name="jfet" x={c[0]} y={c[1]} s={s} />
      <Chip x={58} y={G[1]} label="v_i" tone="teal" w={52} />
      <CapH x={130} y={G[1]} label="C₁" />
      <W d={`M84 ${n1(G[1])} H124 M136 ${n1(G[1])} H${n1(G[0])}`} />
      <Dot x={166} y={G[1]} />
      <Flow d={`M92 ${n1(G[1])} H${n1(G[0] - 18)} M298 60 V66`} />
      <Lbl x={466} y={102} c={TEAL} bold>v_o</Lbl>
      <Lbl x={440} y={134} anchor="end" c={MUTED} size={10}>共源极放大 · 耗尽型常开</Lbl>
      <Badge x={444} y={216} text="I_D = I_DSS(1 − V_GS/V_P)²" w={206} tone="acc" />
      <Badge x={432} y={252} text="栅源反偏 → 输入电阻很高" w={210} tone="teal" />
    </Shell>
  );
}

function OpAmpCircuit() {
  const c = [300, 150] as const, s = 1.15;
  const im = tp(c[0], c[1], s, 14, 41);
  const ip = tp(c[0], c[1], s, 14, 79);
  const o = tp(c[0], c[1], s, 148, 60);
  const node = [190, im[1]] as const;
  const topY = 84;
  return (
    <Shell>
      <Chip x={58} y={im[1]} label="v_i" tone="teal" w={54} />
      <W d={`M85 ${n1(im[1])} H114 M162 ${n1(im[1])} H${n1(im[0])}`} />
      <ResH x={138} y={im[1]} label="R₁" w={44} />
      <Dot x={node[0]} y={node[1]} />
      <W d={`M${node[0]} ${node[1]} V${topY} H262 M310 ${topY} H430 V${n1(o[1])} H${n1(o[0])}`} />
      <ResH x={286} y={topY} label="R_f" w={46} />
      <Dot x={430} y={o[1]} />
      <W d={`M${n1(im[0])} ${n1(ip[1])} H196 V216`} />
      <Gnd x={196} y={216} />
      <W d={`M${n1(o[0])} ${n1(o[1])} H505`} />
      <Sym name="opamp" x={c[0]} y={c[1]} s={s} />
      <Flow d={`M88 ${n1(im[1])} H112 M390 ${n1(o[1])} H498`} />
      <Badge x={438} y={38} text="虚短 · 虚断（负反馈）" w={164} tone="ink" />
      <Lbl x={286} y={topY - 18} c={ACCENT} bold>R_f</Lbl>
      <Lbl x={214} y={topY + 22} c={MUTED} size={9.5} anchor="end">虚地</Lbl>
      <Lbl x={466} y={186} c={TEAL} bold size={12}>v_o = −(R_f/R₁)·v_i</Lbl>
      <Lbl x={428} y={250} c={MUTED} size={10.5} sans>输出不超过 ±V_OM；超过就削顶饱和</Lbl>
    </Shell>
  );
}

function ComparatorCircuit() {
  const c = [290, 150] as const, s = 1.15;
  const im = tp(c[0], c[1], s, 14, 41);
  const ip = tp(c[0], c[1], s, 14, 79);
  const o = tp(c[0], c[1], s, 148, 60);
  return (
    <Shell>
      <Chip x={60} y={im[1]} label="v_i" tone="teal" w={54} />
      <W d={`M87 ${n1(im[1])} H${n1(im[0])}`} />
      <Chip x={126} y={226} label="V_REF" tone="acc" w={62} />
      <W d={`M126 211 V${n1(ip[1])} H${n1(ip[0])}`} />
      <W d={`M${n1(o[0])} ${n1(o[1])} H454`} />
      <Dot x={454} y={o[1]} />
      <Pulse x={454} y={o[1] - 22} w={78} amp={22} />
      <Sym name="comparator" x={c[0]} y={c[1]} s={s} />
      <Flow d={`M90 ${n1(im[1])} H${n1(im[0] - 12)}`} t />
      <Sine x={62} y={90} w={80} amp={13} />
      <Lbl x={102} y={68} c={TEAL} size={10.5} bold>模拟输入</Lbl>
      <Lbl x={470} y={o[1] + 38} c={ACCENT} bold size={10.5}>输出只有两态</Lbl>
      <Badge x={470} y={46} text="无虚短！" w={92} tone="acc" />
      <Lbl x={410} y={250} c={MUTED} size={10.5} sans>开环或正反馈：输出高/低两态，翻转瞬间才有 v₊ ≈ v₋</Lbl>
      <Lbl x={410} y={270} c={TEAL} bold size={10.5}>滞回比较器：V_TU / V_TL 两个门限，回差抗干扰</Lbl>
    </Shell>
  );
}

function CurrentMirrorCircuit() {
  const lc = [195, 165] as const, rc = [405, 165] as const, s = 0.9;
  const lB = tp(lc[0], lc[1], s, 18, 60), lC = tp(lc[0], lc[1], s, 98, 12), lE = tp(lc[0], lc[1], s, 98, 108);
  const rB = tp(rc[0], rc[1], s, 18, 60), rC = tp(rc[0], rc[1], s, 98, 12), rE = tp(rc[0], rc[1], s, 98, 108);
  return (
    <Shell>
      <W d="M170 52 H420 M170 52 V95 M250 135 V165 H290 M250 165 H290" />
      <Lbl x={318} y={40} c={ACCENT} bold>+V_CC</Lbl>
      <W d={`M${n1(lC[0])} 52 V67 M${n1(lC[0])} 109 V${n1(lC[1])}`} />
      <ResV x={lC[0]} y={88} h={42} label="R_ref" />
      <Dot x={lC[0]} y={112} />
      <W d={`M${n1(lC[0])} 112 H138 V${n1(lB[1] + 8)} H${n1(lB[0])}`} />
      <W d={`M${n1(lB[0] - 22)} ${n1(lB[1])} V268 H330 V${n1(rB[1])} H${n1(rB[0])}`} />
      <W d={`M${n1(lE[0])} ${n1(lE[1])} V244 M${n1(rE[0])} ${n1(rE[1])} V244`} />
      <Gnd x={lE[0]} y={244} />
      <Gnd x={rE[0]} y={244} />
      <W d={`M${n1(rC[0])} ${n1(rC[1])} V92 H498`} />
      <Dot x={rC[0]} y={92} />
      <Flow d={`M${n1(rC[0])} 96 V${n1(rC[1] - 4)}`} />
      <Sym name="bjt" x={lc[0]} y={lc[1]} s={s} />
      <Sym name="bjt" x={rc[0]} y={rc[1]} s={s} />
      <Lbl x={168} y={142} anchor="end" c={MUTED} size={10}>Q₁</Lbl>
      <Lbl x={432} y={142} c={MUTED} size={10}>Q₂</Lbl>
      <Lbl x={478} y={112} c={TEAL} bold>I_C2 ≈ I_REF</Lbl>
      <Badge x={486} y={52} text="r_o ≈ V_A / I_C" w={112} tone="teal" />
      <Lbl x={264} y={148} c={MUTED} size={10} anchor="middle">V_BE 相同</Lbl>
      <Badge x={280} y={286} text="I_REF = (V_CC − V_BE)/R_ref · 有源负载：交流电阻大" w={380} tone="acc" />
      <Lbl x={330} y={196} c={MUTED} size={10} sans>基极相连</Lbl>
    </Shell>
  );
}

function RegulatorCircuit() {
  return (
    <Shell>
      <Chip x={55} y={130} label="V_in" value="未稳压" tone="acc" w={66} />
      <W d="M88 130 H205 M375 130 H505 M290 172 V238 M140 152 V176 M428 152 V176 M505 208 V238" />
      <ResV x={505} y={186} h={44} label="R_L" />
      <Lbl x={140} y={192} c={MUTED} size={9.5}>Cin</Lbl>
      <CapV x={428} y={146} label="C_out" value="0.1 µF" />
      <Lbl x={120} y={146} c={MUTED} size={9} anchor="end">C_in</Lbl>
      <W d="M140 130 V140 M428 130 V140" />
      <Dot x={140} y={130} />
      <Dot x={428} y={130} />
      <Dot x={505} y={130} />
      <Gnd x={140} y={176} />
      <Gnd x={428} y={176} />
      <Gnd x={505} y={238} />
      <rect x={205} y={98} width={170} height={74} rx={14} fill="#0c1a26" />
      <text x={290} y={128} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={15} fontWeight={700}>78xx / LM317</text>
      <text x={290} y={148} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={10} opacity={0.65}>IN → OUT · GND</text>
      <W d="M290 172 V172" />
      <Chip x={470} y={88} label="V_o 稳定" tone="teal" w={86} />
      <Badge x={480} y={40} text="线性稳压" w={86} tone="acc" />
      <Lbl x={140} y={212} c={TEAL} size={9.5}>0.33 µF</Lbl>
      <Flow d="M94 130 H200 M380 130 H500" t />
      <Lbl x={280} y={272} c={MUTED} size={10.5} sans>压差 V_in − V_o ≥ 2~3 V；损耗 P = (V_in − V_o)·I_L，大电流需散热</Lbl>
    </Shell>
  );
}

function Timer555Circuit() {
  return (
    <Shell>
      <rect x={235} y={80} width={150} height={140} rx={16} fill="#0c1a26" />
      <text x={310} y={122} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={24} fontWeight={700}>555</text>
      <text x={310} y={140} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={9.5} opacity={0.6}>TIMER</text>
      {[['7 DIS',116],['6 THR',158],['2 TRIG',192]].map(([lab, y]) => (
        <text key={String(y)} x={246} y={Number(y) + 4} fill="#f4f0e6" fontFamily={FONT} fontSize={10}>{lab}</text>
      ))}
      <text x={374} y={154} textAnchor="end" fill="#f4f0e6" fontFamily={FONT} fontSize={10}>3 OUT</text>
      <text x={310} y={98} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={8.5} opacity={0.55}>8 VCC · 4 RESET</text>
      <text x={310} y={212} textAnchor="middle" fill="#f4f0e6" fontFamily={FONT} fontSize={8.5} opacity={0.55}>1 GND · 5 CONT</text>
      <Lbl x={300} y={36} c={ACCENT} bold>+V_CC</Lbl>
      <W d="M120 44 H450 M150 44 V62 M150 106 V116 H235" />
      <ResV x={150} y={84} h={44} label="R_A" />
      <W d="M150 116 V128 M150 172 V192 H235" />
      <ResV x={150} y={150} h={44} label="R_B" />
      <Dot x={150} y={116} />
      <Dot x={150} y={192} />
      <W d="M235 158 H205 V192" />
      <Dot x={205} y={192} />
      <W d="M150 192 V216" />
      <CapV x={150} y={222} label="C" />
      <W d="M150 228 V248" />
      <Gnd x={150} y={248} />
      <W d="M385 152 H438" />
      <Pulse x={438} y={134} w={84} amp={18} />
      <Lbl x={480} y={102} c={TEAL} bold>v_o</Lbl>
      <Lbl x={480} y={184} c={MUTED} size={10.5}>周期矩形波</Lbl>
      <Flow d="M130 44 H148 M150 108 V114 M150 174 V190" t />
      <Badge x={448} y={232} text="T ≈ 0.7(R_A + 2R_B)C" w={170} tone="acc" />
      <Lbl x={320} y={282} c={MUTED} size={10} sans>充电经 RA+RB，放电经 RB 到 7 脚；5 脚经 0.01 µF 接地</Lbl>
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
  const a = 1; const b = 0;
  const y = gateValue(type, a, b);
  const expr: Record<GateType, string> = {
    and: 'Y = A·B', or: 'Y = A + B', not: 'Y = A′', nand: 'Y = (A·B)′', nor: 'Y = (A + B)′', xor: 'Y = A ⊕ B', xnor: 'Y = (A ⊙ B)′',
  };
  const c = [240, 150] as const, s = 1.12;
  const in1 = isNot ? tp(c[0], c[1], s, 14, 60) : tp(c[0], c[1], s, 10, 44);
  const in2 = tp(c[0], c[1], s, 10, 76);
  const out = tp(c[0], c[1], s, 148, 60);
  return (
    <Shell>
      <Sym name={name} x={c[0]} y={c[1]} s={s} />
      <Chip x={78} y={128} label="A" value="1" tone="logic" w={46} />
      <W d={`M101 128 H${n1(in1[0] - 4)} L${n1(in1[0])} ${n1(in1[1])}`} />
      {!isNot && (
        <>
          <Chip x={78} y={172} label="B" value="0" tone="logic" w={46} />
          <W d={`M101 172 H${n1(in2[0] - 4)} L${n1(in2[0])} ${n1(in2[1])}`} />
        </>
      )}
      <Flow d={`M104 128 H${n1(in1[0] - 26)}`} t />
      <W d={`M${n1(out[0])} ${n1(out[1])} H455`} />
      <Dot x={455} y={out[1]} />
      <Led x={492} y={out[1]} on={y === 1} label={`Y = ${y}`} c={y ? ACCENT : MUTED} />
      <Badge x={452} y={56} text={expr[type]} w={132} tone="ink" />
      <Lbl x={302} y={258} c={MUTED} size={10.5} sans>
        {isNot ? 'A=1 → Y=0；A=0 → Y=1（反相器：1 个 PMOS + 1 个 NMOS）' : `A=1、B=0 → Y=${y}；四个输入组合中，只有满足逻辑关系时输出才为 1`}
      </Lbl>
      <Lbl x={126} y={96} c={TEAL} size={10.5} bold>输入</Lbl>
      <Lbl x={452} y={98} c={TEAL} size={10.5} bold>输出</Lbl>
    </Shell>
  );
}


function TriStateCircuit() {
  return (
    <Shell>
      <Chip x={64} y={146} label="A" value="1" tone="logic" w={46} />
      <W d="M87 146 H212" />
      <path d="M212 108 L212 186 L292 147 Z" fill="#fffdf8" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <Lbl x={236} y={152} size={10} c={MUTED}>缓冲</Lbl>
      <W d="M292 147 H464" w={4} />
      <Led x={504} y={147} on label="Y = A" />
      <Chip x={74} y={224} label="EN′" value="0" tone="acc" w={58} />
      <W d="M103 224 H238 V166" />
      <circle cx={238} cy={160} r={5.5} fill={PAPER} stroke={INK} strokeWidth={2.2} />
      <Badge x={452} y={56} text="EN′ = 0：Y = A" w={122} tone="teal" />
      <Badge x={452} y={88} text="EN′ = 1：Y = Z" w={122} tone="ink" />
      <Lbl x={402} y={128} c={ACCENT} size={10.5} bold>共享总线</Lbl>
      <Lbl x={300} y={268} c={MUTED} size={10.5} sans>EN′ 低有效：0 时主动输出 0/1，1 时输出高阻，相当于从总线断开</Lbl>
      <Lbl x={300} y={286} c={TEAL} bold size={10.5}>同一总线任何时刻最多使能一个三态门，否则总线冲突</Lbl>
    </Shell>
  );
}

function OdGateCircuit() {
  return (
    <Shell>
      <Chip x={60} y={72} label="V_CC" tone="acc" w={62} />
      <W d="M91 72 H305 V92 M305 134 V146" />
      <ResV x={305} y={113} h={42} label="R_P" />
      <Dot x={305} y={146} />
      <Chip x={62} y={126} label="A=1" tone="logic" w={48} />
      <Chip x={62} y={168} label="B=1" tone="logic" w={48} />
      <path d="M150 108 H188 A38 38 0 0 1 188 184 H150 Z" fill="#fffdf8" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <W d="M86 126 H150 M86 168 H150" />
      <circle cx={239} cy={146} r={6} fill={PAPER} stroke={INK} strokeWidth={2.2} />
      <W d="M245 146 H253 M275 146 H305" />
      <path d="M253 146 L264 135 L275 146 L264 157 Z" fill="#fffdf8" stroke={ACCENT} strokeWidth={2.2} strokeLinejoin="round" />
      <W d="M305 146 H458" w={4} />
      <Led x={502} y={146} on={false} label="低电平" c={MUTED} />
      <Badge x={446} y={54} text="线与：任一为低 → 总线低" w={200} tone="acc" />
      <Lbl x={382} y={128} c={ACCENT} size={10.5} bold>外部上拉</Lbl>
      <Lbl x={280} y={236} c={MUTED} size={10.5} sans>OD/OC 门输出管集电极/漏极开路：多个输出可直接并接，高电平靠 R_P 拉高</Lbl>
      <Lbl x={280} y={262} c={MUTED} size={10.5} sans>R_P 太小 → 灌电流超限；R_P 太大 → 高电平不够 / 上升沿变慢</Lbl>
      <Badge x={438} y={282} text="两个 OD 门 + 一个 R_P = 线与" w={222} tone="teal" />
    </Shell>
  );
}

function TransmissionGateCircuit() {
  return (
    <Shell>
      <Chip x={66} y={156} label="v_I" value="0~VDD" tone="teal" w={72} />
      <W d="M102 156 H212 M332 156 H452" />
      <path d="M212 120 L276 156 L212 192 Z" fill="#fffdf8" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M332 120 L268 156 L332 192 Z" fill="#fffdf8" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <W d="M272 138 L284 156 L272 174 M272 138 L284 156 L272 174" w={0} />
      <Lbl x={272} y={114} size={9.5} c={MUTED}>NMOS</Lbl>
      <Lbl x={272} y={204} size={9.5} c={MUTED}>PMOS</Lbl>
      <Chip x={510} y={156} label="v_O" tone="teal" w={54} />
      <Flow d="M106 156 H200 M340 156 H446" t />
      <Chip x={272} y={52} label="C = 1" tone="logic" w={56} />
      <Chip x={272} y={264} label="C′ = 0" tone="acc" w={56} />
      <W d="M272 69 V112 M272 194 V247" />
      <Badge x={454} y={66} text="C=1：双向导通" w={148} tone="teal" />
      <Badge x={454} y={98} text="C=0：高阻断开" w={148} tone="ink" />
      <Lbl x={454} y={226} c={MUTED} size={10} sans>低电平主要走 NMOS</Lbl>
      <Lbl x={454} y={244} c={MUTED} size={10} sans>高电平主要走 PMOS</Lbl>
      <Lbl x={290} y={292} c={MUTED} size={9.5} sans>NMOS 与 PMOS 并联，互补时钟控制，0~VDD 全程无阈值损失</Lbl>
    </Shell>
  );
}

function SchmittCircuit() {
  return (
    <Shell>
      <Chip x={58} y={155} label="v_I" tone="teal" w={52} />
      <path d="M100 155 C 112 118, 126 118, 138 155 S 164 192, 176 155 S 198 122, 210 148" fill="none" stroke={TEAL} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M212 118 L296 154 L212 190 Z" fill="#fffdf8" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <path d="M236 142 h10 v12 h14 v14 h10 M236 166 h10 v-12 h14 v-12 h10" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
      <W d="M296 154 H404 M404 108 V200" dashed />
      <path d="M404 108 H436 V128 H506 M404 200 V154 H422 V128" fill="none" stroke={ACCENT} strokeWidth={2.8} strokeLinejoin="round" strokeLinecap="round" />
      <W d="M506 128 V108 M506 128 V154" />
      <Led x={530} y={128} on label="0" c={MUTED} />
      <Lbl x={440} y={94} c={TEAL} bold>V_T+</Lbl>
      <Lbl x={440} y={220} c={TEAL} bold>V_T−</Lbl>
      <Lbl x={486} y={92} c={ACCENT} bold size={10}>干净方波</Lbl>
      <Badge x={276} y={50} text="正反馈 → 两个门限" w={168} tone="ink" />
      <Lbl x={280} y={248} c={MUTED} size={10.5} sans>输入在 V_T+ 与 V_T− 之间抖动时，输出保持原状态，不跟着乱翻</Lbl>
      <Lbl x={280} y={272} c={TEAL} bold size={10.5}>回差 ΔV_T = V_T+ − V_T−，越大抗干扰越强（74HC14）</Lbl>
    </Shell>
  );
}

function LatchCircuit({ kind }: { kind: 'sr' | 'd' }) {
  const isSr = kind === 'sr';
  return (
    <Shell>
      <rect x={228} y={98} width={138} height={116} rx={16} fill="#fffdf8" stroke={INK} strokeWidth={2.5} />
      <text x={297} y={148} textAnchor="middle" fill={INK} fontFamily={FONT} fontSize={17} fontWeight={700}>{isSr ? 'SR 锁存器' : 'D 锁存器'}</text>
      <text x={297} y={168} textAnchor="middle" fill={MUTED} fontFamily={SANS} fontSize={10.5}>{isSr ? '基本双稳态电路' : '电平敏感 · EN 透明'}</text>
      {isSr ? (
        <>
          <Chip x={74} y={130} label="S" value="0" tone="logic" w={46} />
          <Chip x={74} y={178} label="R" value="1" tone="acc" w={46} />
          <W d="M97 130 H228 M97 178 H228" />
        </>
      ) : (
        <>
          <Chip x={74} y={130} label="D" value="1" tone="logic" w={46} />
          <Chip x={74} y={178} label="EN" value="1" tone="acc" w={50} />
          <W d="M97 130 H228 M99 178 H228" />
        </>
      )}
      <W d="M366 130 H460 M366 178 H460" />
      <Led x={496} y={130} on={false} label="Q = 0" c={MUTED} />
      <Led x={496} y={178} on label="Q′ = 1" />
      <Badge x={448} y={52} text={isSr ? 'Q* = S + R′·Q（SR = 0）' : 'Q* = D（EN = 1 时透明）'} w={196} tone="ink" />
      <Lbl x={278} y={244} c={MUTED} size={10.5} sans>
        {isSr ? 'S=1 置 1；R=1 置 0；S=R=0 保持；S=R=1 禁用（撤去后状态不定）' : 'EN=1 时 Q 跟随 D（透明）；EN=0 时锁存保持——仍不是边沿触发'}
      </Lbl>
      <Badge x={282} y={278} text="1 位存储：锁存器对电平敏感" w={214} tone="teal" />
    </Shell>
  );
}


function FlipFlopCircuit({ kind }: { kind: 'jk' | 'd' | 't' }) {
  const title = kind === 'jk' ? 'JK 触发器' : kind === 'd' ? 'D 触发器' : 'T 触发器';
  const expr = kind === 'jk' ? 'Q* = J·Q′ + K′·Q' : kind === 'd' ? 'Q* = D' : 'Q* = T ⊕ Q';
  return (
    <Shell>
      <rect x={228} y={90} width={138} height={124} rx={16} fill="#fffdf8" stroke={INK} strokeWidth={2.5} />
      <text x={297} y={142} textAnchor="middle" fill={INK} fontFamily={FONT} fontSize={17} fontWeight={700}>{title}</text>
      <text x={297} y={162} textAnchor="middle" fill={MUTED} fontFamily={SANS} fontSize={10.5}>边沿触发 · 1 位存储</text>
      <path d="M254 192 l0 10 l-8 -5 Z" fill={INK} />
      <Pulse x={62} y={70} w={62} amp={15} />
      <Lbl x={93} y={46} c={ACCENT} size={10.5} bold>CP ↑</Lbl>
      <W d="M93 104 V187 H246" />
      {kind === 'jk' && (
        <>
          <Chip x={74} y={130} label="J" value="1" tone="logic" w={44} />
          <Chip x={74} y={166} label="K" value="1" tone="acc" w={44} />
          <W d="M96 130 H228 M96 166 H228" />
        </>
      )}
      {kind === 'd' && (
        <>
          <Chip x={74} y={150} label="D" value="1" tone="logic" w={44} />
          <W d="M96 150 H228" />
        </>
      )}
      {kind === 't' && (
        <>
          <Chip x={74} y={150} label="T" value="1" tone="logic" w={44} />
          <W d="M96 150 H228" />
        </>
      )}
      <W d="M366 130 H460 M366 178 H460" />
      <Led x={496} y={130} on={kind === 'd' || kind === 't'} label="Q" c={kind === 'd' || kind === 't' ? ACCENT : MUTED} />
      <Led x={496} y={178} on={!(kind === 'd' || kind === 't')} label="Q′" c={kind === 'd' || kind === 't' ? MUTED : TEAL} />
      <Badge x={448} y={52} text={expr} w={kind === 'jk' ? 170 : 170} tone="ink" />
      <Lbl x={280} y={244} c={TEAL} bold size={10.5}>只在时钟有效沿采样 → 一个周期最多翻转一次</Lbl>
      <Lbl x={280} y={270} c={MUTED} size={10.5} sans>
        {kind === 'jk' ? 'J=K=0 保持；01 置 0；10 置 1；J=K=1 翻转（二分频）' : kind === 'd' ? 'D=0 置 0，D=1 置 1；把 Q′ 接回 D 即二分频' : 'T=0 保持；T=1 翻转；T 接 1 即二分频'}
      </Lbl>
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
      <W d="M370 138 H436" />
      {['1', '0', '1', '1'].map((v, i) => (
        <g key={i}>
          <rect x={436 + i * 26} y={112} width={22} height={50} rx={7} fill={v === '1' ? '#0c1a26' : '#e9e4d8'} />
          <text x={447 + i * 26} y={128} textAnchor="middle" fontFamily={FONT} fontSize={9} fill={v === '1' ? '#f4f0e6' : INK} opacity={0.7}>Q{i}</text>
          <text x={447 + i * 26} y={148} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={700} fill={v === '1' ? '#f4f0e6' : INK}>{v}</text>
        </g>
      ))}
      <Lbl x={360} y={102} c={MUTED} size={9.5} anchor="end">并/串输出</Lbl>
      <Badge x={280} y={46} text="00 保持 · 01 右移 · 10 左移 · 11 并行置数" w={306} tone="teal" />
      <Lbl x={280} y={228} c={MUTED} size={10.5} sans>右移：Q₀→Q₁→Q₂→Q₃，SR 串行进入 Q₀；左移：Q₃→Q₂→Q₁→Q₀，SL 进入 Q₃</Lbl>
      <Lbl x={280} y={260} c={ACCENT} bold size={10.5}>串行 ↔ 并行转换 · 环形计数器（4 状态）· 扭环形 Johnson 计数器（8 状态）</Lbl>
    </Shell>
  );
}

function DecoderCircuit() {
  const active = 5;
  return (
    <Shell>
      <BlockBox x={158} y={56} w={160} h={162} title="74HC138" sub="3 线 - 8 线译码器" />
      <Chip x={54} y={72} label="A2 A1 A0" value="101" tone="logic" w={80} />
      <Chip x={54} y={116} label="E3" value="1" tone="teal" w={42} />
      <Chip x={54} y={152} label="E2′" value="0" tone="acc" w={46} />
      <Chip x={54} y={188} label="E1′" value="0" tone="acc" w={46} />
      <W d="M94 72 H158 M75 116 H158 M77 152 H158 M77 188 H158" />
      {Array.from({ length: 8 }, (_, i) => {
        const y = 52 + i * 23;
        const on = i === active;
        return (
          <g key={i}>
            <W d={`M318 ${y} H392`} t={on} />
            <Led x={406} y={y} on={on} c={ACCENT} />
            <Lbl x={428} y={y + 4} anchor="start" c={on ? ACCENT : MUTED} size={10.5} bold={on}>Y{i}′</Lbl>
          </g>
        );
      })}
      <Badge x={430} y={24} text="仅 Y5′ = 0" w={104} tone="acc" />
      <Lbl x={486} y={118} c={MUTED} size={10.5}>Y_i′ = m_i′</Lbl>
      <Lbl x={488} y={142} c={TEAL} bold size={10.5}>L = (∏Y_i′)′</Lbl>
      <Lbl x={480} y={182} c={MUTED} size={9.5} sans>低有效输出</Lbl>
      <Lbl x={480} y={200} c={MUTED} size={9.5} sans>配合与非门</Lbl>
      <Lbl x={280} y={256} c={MUTED} size={10.5} sans>使能：E3=1、E2′=E1′=0；地址 101 → 只有 Y5′ 变低</Lbl>
      <Lbl x={280} y={278} c={TEAL} bold size={10.5}>用与非门收集最小项：L = Σmᵢ = (∏ Yᵢ′)′</Lbl>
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
      <BlockBox x={186} y={36} w={150} h={238} title="74LS148" sub="8 线 - 3 线优先编码器" />
      {Array.from({ length: 8 }, (_, i) => {
        const idx = 7 - i;
        const active = idx === 5;
        const y = 54 + i * 28;
        return (
          <g key={idx}>
            <Chip x={66} y={y} label={`I${idx}′`} value={active ? '0 有效' : '1'} tone={active ? 'acc' : 'ink'} w={64} />
            <W d={`M98 ${y} H186`} a={active} />
          </g>
        );
      })}
      <W d="M336 108 H420" />
      <Led x={452} y={108} on label="A2′A1′A0′ = 010" c={TEAL} />
      <W d="M336 164 H420" />
      <Led x={452} y={164} on label="GS′ = 0" c={ACCENT} />
      <W d="M336 220 H420" />
      <Led x={452} y={220} on={false} label="EO′ = 1" c={MUTED} />
      <Lbl x={430} y={24} c={ACCENT} bold size={10.5}>优先级：I7′ 最高 → I0′ 最低</Lbl>
      <Lbl x={430} y={150} c={MUTED} size={10} sans>I5′ 有效 → 编号 5 = 101 → 取反 010</Lbl>
      <Chip x={450} y={270} label="EI′ = 0" tone="teal" w={74} />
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
      <Chip x={446} y={246} label="级联：I_A>B / I_A=B / I_A<B" tone="ink" w={200} />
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
      <text x={213} y={106} textAnchor="middle" fontFamily={FONT} fontSize={11.5} fontWeight={700} fill={INK}>74HC4511</text>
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
      <W d="M330 124 H400" t />
      <Led x={438} y={124} on label="F = Σm(...)" />
      <W d="M245 182 V218" t />
      <rect x={186} y={218} width={118} height={40} rx={10} fill="#fff" stroke={INK} strokeOpacity={0.15} />
      <text x={245} y={243} textAnchor="middle" fontFamily={FONT} fontSize={11} fontWeight={700} fill={INK}>DFF 寄存器</text>
      <W d="M304 238 H400 V190 H490 V158" />
      <W d="M438 132 V248 H400" dashed />
      <Lbl x={460} y={272} c={MUTED} size={10.5} sans>查找表 + 触发器 + 可编程互连</Lbl>
      <Badge x={462} y={62} text="2⁴ = 16 bit 真值表" w={150} tone="ink" />
      <Lbl x={462} y={232} c={TEAL} bold size={10.5}>可实现任意 4 输入函数</Lbl>
      <Lbl x={280} y={286} c={MUTED} size={10} sans>PLA / PAL / GAL → CPLD（宏单元）→ FPGA（LUT + FF + 互连）</Lbl>
    </Shell>
  );
}


function SpecialDiodeCircuit({ kind }: { kind: string }) {
  if (kind === 'schottky') {
    const d = [285, 116] as const, s = 0.95;
    const dl = tp(d[0], d[1], s, 18, 60), dr = tp(d[0], d[1], s, 142, 60);
    return (
      <Shell>
        <AcSource x={95} y={176} label="高频开关信号" />
        <Sym name="schottky" x={d[0]} y={d[1]} s={s} />
        <W d={`M95 154 V116 H${n1(dl[0])} M${n1(dr[0])} 116 H450 V168`} />
        <ResV x={450} y={192} h={48} label="R_L" />
        <W d="M450 216 V246 H95 V198" />
        <Flow d="M112 116 H215 M362 116 H450" />
        <Lbl x={285} y={78} c={ACCENT} bold>肖特基 D_S</Lbl>
        <Chip x={296} y={46} label="V_F ≈ 0.3 V" tone="acc" w={110} />
        <Lbl x={300} y={272} c={MUTED} size={10.5} sans>多数载流子导电 · 反向恢复几乎为零</Lbl>
        <Badge x={452} y={272} text="快恢复 · 低压降整流" w={172} tone="teal" />
      </Shell>
    );
  }
  if (kind === 'laser') {
    return (
      <Shell>
        <Chip x={64} y={120} label="I_drive" value="恒流驱动" tone="acc" w={82} />
        <W d="M105 120 H194 M226 120 H246" />
        <circle cx="210" cy="120" r={16} fill={PAPER} stroke={INK} strokeWidth={2.2} />
        <path d="M202 120 H218 M210 112 V128" stroke={INK} strokeWidth={2} strokeLinecap="round" />
        <Sym name="laser" x={330} y={120} s={1.0} />
        <W d="M410 120 H482 V236 H330 V210" />
        <W d="M330 170 V178" />
        <ResV x={330} y={196} h={34} label="R_L" />
        <W d="M330 213 V236" />
        <Flow d="M116 120 H190 M414 120 H482" />
        {[0, 1, 2].map((i) => (
          <g key={i} stroke={ACCENT} strokeWidth={2.2} fill="none" strokeLinecap="round">
            <path d={`M${432 + i * 4} ${88 - i * 12} L${488 + i * 4} ${80 - i * 12}`} />
            <path d={`M${480 + i * 4} ${75 - i * 12} L${490 + i * 4} ${79 - i * 12} L${484 + i * 4} ${86 - i * 12}`} />
          </g>
        ))}
        <Lbl x={476} y={36} c={ACCENT} bold>相干激光</Lbl>
        <Lbl x={420} y={162} c={MUTED} size={10.5}>只有 I &gt; I_th 才激射</Lbl>
        <Badge x={144} y={274} text="阈值以上：P ≈ η(I − I_th)" w={220} tone="acc" />
        <Badge x={432} y={274} text="激光管需恒流 + ESD 保护" w={204} tone="teal" />
      </Shell>
    );
  }
  if (kind === 'solar') {
    return (
      <Shell>
        <circle cx={82} cy={68} r={22} fill="#fcf0cf" stroke="#e8a520" strokeWidth={2.2} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={82 + Math.cos(a) * 28} y1={68 + Math.sin(a) * 28} x2={82 + Math.cos(a) * 36} y2={68 + Math.sin(a) * 36} stroke="#e8a520" strokeWidth={2.2} strokeLinecap="round" />; })}
        <W d="M112 112 L166 142 M102 122 L158 156 M94 134 L142 170" a />
        <Sym name="solar" x={290} y={150} s={1.05} />
        <W d="M219.8 150 H128 V250 H452 V210 M452 162 V150 H360.2" />
        <ResV x={452} y={186} h={48} label="R_L" />
        <Dot x={452} y={150} />
        <Flow d="M370 150 H440 M445 238 H140" t />
        <Lbl x={172} y={70} c={ACCENT} bold>光照 G</Lbl>
        <Lbl x={206} y={140} c={ACCENT} bold size={15}>+</Lbl>
        <Lbl x={372} y={140} c={INK} bold size={15}>−</Lbl>
        <Chip x={408} y={74} label="V_oc ≈ 0.6 V / 片" tone="teal" w={150} />
        <Badge x={452} y={44} text="P = V · I" w={92} tone="acc" />
        <Badge x={280} y={282} text="光生电动势 → 向外供电（发电器件）" w={292} tone="teal" />
      </Shell>
    );
  }
  // varactor
  const v = [330, 180] as const, s = 0.95;
  const vl = tp(v[0], v[1], s, 18, 60); // anode
  const vr = tp(v[0], v[1], s, 142, 60); // cathode
  return (
    <Shell>
      <Battery x={95} y={160} label="V_R（反偏）" />
      <W d="M95 151 V92 H166 M214 92 H450 V180 H272.2" />
      <ResH x={190} y={92} label="R" w={48} />
      <W d={`M${n1(vr[0])} 180 H${n1(vr[0])}`} />
      <W d="M270.2 180 V250 H95 V169" />
      <Sym name="varactor" x={v[0]} y={v[1]} s={s} />
      <Flow d="M110 92 H160" t />
      <Lbl x={330} y={140} c={ACCENT} bold>D_V 变容二极管</Lbl>
      <Lbl x={330} y={214} c={MUTED} size={10}>反偏：相当于压控电容</Lbl>
      <Chip x={444} y={124} label="V_R ↑ → C_j ↓" tone="teal" w={128} />
      <Lbl x={464} y={148} c={MUTED} size={10} anchor="end">用 V_R 调容量，再调频率</Lbl>
      <Badge x={280} y={282} text="LC 谐振：f₀ = 1 / (2π√(L·C_j))" w={250} tone="ink" />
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
    case 'special-diode': return <SpecialDiodeCircuit kind={String(doc.lab.config?.kind || 'varactor')} />;
    default: return <ResistorCircuit />;
  }
}
