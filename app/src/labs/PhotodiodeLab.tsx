import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import { RotateCcw } from 'lucide-react';
import { Plot } from '../components/lab/Plot';
import { Readout, Slider, StatusPill } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn, fmt } from '../lib/utils';
import type { LabProps } from './types';

/* ------------------------------------------------------------------ */
/* PhotodiodeLab — reverse-bias (photoconductive) vs zero-bias (PV)    */
/* ------------------------------------------------------------------ */

const PHOTO_CSS = `
@keyframes pdl-photon {
  0% { transform: translate(0px, 0px); opacity: 0; }
  12% { opacity: 1; }
  72% { opacity: 1; }
  100% { transform: translate(var(--pdx, -40px), var(--pdy, 54px)); opacity: 0; }
}
@keyframes pdl-flow { to { stroke-dashoffset: -36; } }
.pdl-photon { animation: pdl-photon 2.4s linear infinite; }
.pdl-flow { animation: pdl-flow 1.4s linear infinite; }
@media (prefers-reduced-motion: reduce) {
  .pdl-photon, .pdl-flow { animation: none; }
}
`;

/* -------------------------- device model --------------------------- */

const RESPONSIVITY = 0.5; // A/W (silicon photodiode, ~850–940 nm)
const I_S = 1e-9; // A, diode saturation current (≈ zero-bias dark current)
const G_DARK = 0.4e-9; // A/V, extra generation current under reverse bias
const NVT = 0.045; // V, n·V_T at room temperature
const C_J0 = 25; // pF at zero bias
const V_BI = 0.7; // V, built-in potential

const FAMILY_LEVELS = [0, 25, 50, 75, 100];

type PhotoMode = 'rb' | 'pv';

function splitCurrent(a: number): { value: string; unit: string } {
  const abs = Math.abs(a);
  if (abs === 0) return { value: '0', unit: 'µA' };
  if (abs >= 1) return { value: fmt(a, 2), unit: 'A' };
  if (abs >= 1e-3) return { value: fmt(a * 1e3, 2), unit: 'mA' };
  if (abs >= 1e-6) return { value: fmt(a * 1e6, 2), unit: 'µA' };
  return { value: fmt(a * 1e9, 2), unit: 'nA' };
}

function Sub({ children }: { children: ReactNode }) {
  return <sub className="text-[0.72em] font-semibold">{children}</sub>;
}

/* ------------------------ schematic + light ------------------------ */

function FlowDots({ d, color = '#ee5b2b', duration = 1.4, opacity = 1 }: { d: string; color?: string; duration?: number; opacity?: number }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={3.2}
      strokeLinecap="round"
      strokeDasharray="0.5 17.5"
      className="pdl-flow"
      style={{ animationDuration: `${duration}s`, opacity }}
    />
  );
}

function PhotodiodeSchematic({
  mode,
  light,
  vr,
  amp,
  voc,
}: {
  mode: PhotoMode;
  light: number;
  vr: number;
  amp: number; // A, displayed on the ammeter
  voc: number; // V
}) {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const blurId = `pd-blur-${uid}`;
  const arrowId = `pd-arrow-${uid}`;
  const glow = light / 100;
  const photonOpacity = light <= 0 ? 0 : 0.35 + 0.65 * glow;
  const flowOpacity = mode === 'pv' && light <= 0 ? 0 : 0.25 + 0.75 * glow;

  // junction geometry
  const cx = 250;
  const cy = 125;
  const R = 32;
  // parallel light rays travelling along d = (-0.6, 0.8) (down-left)
  const d = { x: -0.6, y: 0.8 };
  const p = { x: 0.8, y: 0.6 };
  const rays = [-16, 0, 16].map((t) => {
    const qx = cx + p.x * t;
    const qy = cy + p.y * t;
    const chord = Math.sqrt(R * R - t * t);
    const ex = qx - d.x * chord;
    const ey = qy - d.y * chord;
    const sx = qx - d.x * 100;
    const sy = qy - d.y * 100;
    return { sx, sy, ex, ey, dx: ex - sx, dy: ey - sy };
  });

  const ampView = splitCurrent(amp);
  const flowPath = mode === 'rb' ? 'M64,55 H250 V205 H64 V152' : 'M64,55 H250 V205 H64';
  const ampLabel = mode === 'rb' ? `I_R = ${ampView.value} ${ampView.unit}` : `I_sc = ${ampView.value} ${ampView.unit}`;

  return (
    <svg viewBox="0 0 470 262" className="h-auto w-full" role="img" aria-label={L('光电二极管测试电路', 'Photodiode circuit', 'フォトダイオード回路', '포토다이오드 회로')}>
      <defs>
        <filter id={blurId} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <marker id={arrowId} viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#d9971a" />
        </marker>
      </defs>

      {/* wires */}
      <g className="schematic-wire">
        <path d="M64,55 H128 M152,55 H250 V93 M250,157 V205 H64" />
        {mode === 'rb' ? (
          <>
            <path d="M64,55 V108 M64,152 V205" />
            <path d="M160,205 V214" />
          </>
        ) : (
          <path d="M64,55 V205" />
        )}
      </g>

      {/* ground (reverse-bias mode) */}
      {mode === 'rb' && (
        <g stroke="#233746" strokeLinecap="round">
          <line x1={148} y1={214} x2={172} y2={214} strokeWidth={2} />
          <line x1={153} y1={220} x2={167} y2={220} strokeWidth={2} />
          <line x1={157.5} y1={226} x2={162.5} y2={226} strokeWidth={2} />
        </g>
      )}

      {/* animated current dots (clockwise in both modes) */}
      <FlowDots d={flowPath} opacity={flowOpacity} duration={1.5} />

      {/* reverse-bias source */}
      {mode === 'rb' && (
        <>
          <circle cx={64} cy={130} r={22} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
          <text x={54} y={126} fontSize={13} fontWeight={800} fill="#c84016">+</text>
          <text x={54} y={144} fontSize={13} fontWeight={800} fill="#2b4152">−</text>
          <text x={64} y={250} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
            V_R = {fmt(vr, 1)} V
          </text>
        </>
      )}

      {/* zero external bias note */}
      {mode === 'pv' && (
        <>
          <rect x={72} y={114} width={112} height={38} rx={10} fill="#ffffff" fillOpacity={0.85} stroke="rgba(12,26,38,0.12)" />
          <text x={128} y={131} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
            V_ext = 0 V
          </text>
          <text x={128} y={145} textAnchor="middle" fontSize={9} fontWeight={600} fill="rgba(12,26,38,0.55)">
            {L('零偏置 · 无外加电源', 'zero bias · no supply', 'ゼロバイアス・電源なし', '제로 바이어스 · 외부 전원 없음')}
          </text>
          <text x={208} y={188} textAnchor="end" fontSize={10.5} fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
            V_oc = {fmt(voc * 1000, 0)} mV
          </text>
        </>
      )}

      {/* ammeter */}
      <circle cx={140} cy={55} r={12} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
      <text x={140} y={59} textAnchor="middle" fontSize={11} fontWeight={800} fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">A</text>
      <text x={140} y={31} textAnchor="middle" fontSize={11} fontWeight={700} fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
        {ampLabel}
      </text>

      {/* light glow + rays + animated photons */}
      <circle cx={cx} cy={cy} r={46} fill="#f6c453" opacity={0.06 + 0.3 * glow} filter={`url(#${blurId})`} />
      <g opacity={0.28 + 0.6 * glow}>
        {rays.map((r, i) => (
          <line key={i} x1={r.sx} y1={r.sy} x2={r.ex} y2={r.ey} stroke="#d9971a" strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
        ))}
      </g>
      <g opacity={photonOpacity}>
        {rays.map((r, i) =>
          [0, 1].map((k) => (
            <g
              key={`${i}-${k}`}
              className="pdl-photon"
              style={
                {
                  '--pdx': `${r.dx.toFixed(1)}px`,
                  '--pdy': `${r.dy.toFixed(1)}px`,
                  animationDelay: `${-(i * 0.38 + k * 1.2).toFixed(2)}s`,
                } as CSSProperties
              }
            >
              <line x1={r.sx} y1={r.sy} x2={r.sx + 5} y2={r.sy - 6.6} stroke="#f6c453" strokeWidth={2.2} strokeLinecap="round" />
              <circle cx={r.sx} cy={r.sy} r={3.2} fill="#e8a520" stroke="#fffdf8" strokeWidth={1.2} />
            </g>
          )),
        )}
      </g>
      <text x={336} y={96} fontSize={11} fontWeight={700} fill="#8a5c06">
        hν {L('入射光', 'incident light', '入射光', '입사광')}
      </text>
      <text x={336} y={114} fontSize={10.5} fontWeight={700} fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
        L = {fmt(light * 10, 0)} lx
      </text>
      <text x={336} y={130} fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.5)">
        {fmt(light, 0)}% · {fmt(light, 0)} µW
      </text>

      {/* photodiode symbol (cathode K on top, anode A at bottom) */}
      <circle cx={cx} cy={cy} r={R} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
      <polygon points="236,136 264,136 250,115" fill="#fde6dc" stroke="#233746" strokeWidth={2} strokeLinejoin="round" />
      <line x1={233} y1={115} x2={267} y2={115} stroke="#233746" strokeWidth={2.6} strokeLinecap="round" />
      <text x={214} y={107} textAnchor="end" fontSize={10} fontWeight={700} fill="rgba(12,26,38,0.6)" fontFamily="'JetBrains Mono Variable', monospace">
        K {mode === 'pv' ? '−' : ''}
      </text>
      <text x={214} y={130} textAnchor="end" fontSize={10.5} fontWeight={700} fill="rgba(12,26,38,0.6)" fontFamily="'JetBrains Mono Variable', monospace">PD</text>
      <text x={214} y={153} textAnchor="end" fontSize={10} fontWeight={700} fill="rgba(12,26,38,0.6)" fontFamily="'JetBrains Mono Variable', monospace">
        A {mode === 'pv' ? '+' : ''}
      </text>
    </svg>
  );
}

/* --------------------- depletion layer + C_j ----------------------- */

function DepletionView({ vr, light }: { vr: number; light: number }) {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const clipId = `pd-dep-${uid}`;
  const glow = light / 100;
  const cx = 215;
  const bx0 = 56;
  const bx1 = 374;
  const by0 = 46;
  const by1 = 104;
  const w = clamp(16 * Math.sqrt((V_BI + vr) / V_BI), 16, 72);
  const depL = cx - w / 2;
  const depR = cx + w / 2;
  const showCarriers = light > 0 && w >= 28;
  const carrierOpacity = 0.35 + 0.65 * glow;

  return (
    <svg viewBox="0 0 430 148" className="h-auto w-full" role="img" aria-label={L('耗尽层宽度随反向偏压变化', 'Depletion width vs reverse bias', '逆バイアスによる空乏層幅の変化', '역방향 바이어스에 따른 공핍층 폭')}>
      <defs>
        <clipPath id={clipId}>
          <rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} rx={8} />
        </clipPath>
      </defs>

      {/* incident photons */}
      <g opacity={light <= 0 ? 0.15 : 0.35 + 0.65 * glow}>
        {[-12, 0, 12].map((dx) => (
          <g key={dx}>
            <line x1={cx + dx} y1={12} x2={cx + dx} y2={33} stroke="#e8a520" strokeWidth={1.8} strokeLinecap="round" />
            <polygon points={`${cx + dx - 3.2},32 ${cx + dx + 3.2},32 ${cx + dx},38`} fill="#e8a520" />
          </g>
        ))}
      </g>
      <text x={cx + 24} y={24} fontSize={9.5} fontWeight={700} fill="#8a5c06">hν</text>

      {/* labels */}
      <text x={bx0 + 2} y={30} fontSize={10.5} fontWeight={700} fill="#c84016">{L('P 区', 'P region', 'P形領域', 'P 영역')}</text>
      <text x={bx1 - 2} y={30} textAnchor="end" fontSize={10.5} fontWeight={700} fill="#075b58">{L('N 区', 'N region', 'N形領域', 'N 영역')}</text>
      <text x={cx} y={30} textAnchor="middle" fontSize={10} fontWeight={700} fill="#a56f0b">
        {L('耗尽层 w', 'depletion width w', '空乏層幅 w', '공핍층 폭 w')}
      </text>

      <g clipPath={`url(#${clipId})`}>
        <rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} fill="#fde6dc" />
        <rect x={depR} y={by0} width={bx1 - depR} height={by1 - by0} fill="#d9f0ee" />
        <rect
          x={depL}
          y={by0}
          width={w}
          height={by1 - by0}
          fill="#fff3dd"
          stroke="#e8a520"
          strokeWidth={1.4}
          strokeDasharray="4 3"
          style={{ transition: 'x .25s ease, width .25s ease' }}
        />
        <text x={bx0 + 20} y={by1 - 12} fontSize={20} fontWeight={800} fill="#ee5b2b" opacity={0.28}>P</text>
        <text x={bx1 - 20} y={by1 - 12} textAnchor="end" fontSize={20} fontWeight={800} fill="#0b7d79" opacity={0.3}>N</text>

        {/* photogenerated carriers swept apart by the junction field */}
        {showCarriers && [62, 88].map((y) => (
          <g key={y} opacity={carrierOpacity}>
            <circle cx={cx - w * 0.2} cy={y} r={6.2} fill="#ee5b2b" />
            <text x={cx - w * 0.2} y={y + 3} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#fff">+</text>
            <path d={`M${cx - w * 0.2 - 8},${y} h-8 m0,0 l5,-3 m-5,3 l5,3`} fill="none" stroke="#c84016" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={cx + w * 0.2} cy={y} r={6.2} fill="#0b7d79" />
            <text x={cx + w * 0.2} y={y + 3} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#fff">−</text>
            <path d={`M${cx + w * 0.2 + 8},${y} h8 m0,0 l-5,-3 m5,3 l-5,3`} fill="none" stroke="#075b58" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </g>
      <rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} rx={8} fill="none" stroke="rgba(12,26,38,0.26)" strokeWidth={1.3} />

      <text x={bx0 + 2} y={124} fontSize={9.3} fontWeight={600} fill="rgba(12,26,38,0.55)">
        {L('P：空穴多（+）', 'P: holes (+)', 'P：正孔が多い（+）', 'P: 정공 다수 (+)')}
      </text>
      <text x={bx1 - 2} y={124} textAnchor="end" fontSize={9.3} fontWeight={600} fill="rgba(12,26,38,0.55)">
        {L('N：电子多（−）', 'N: electrons (−)', 'N：電子が多い（−）', 'N: 전자 다수 (−)')}
      </text>
      <text x={cx} y={140} textAnchor="middle" fontSize={9.3} fontWeight={600} fill="rgba(12,26,38,0.55)">
        {L('光生电子—空穴对被电场分离并漂移', 'Photogenerated pairs are separated and swept by the field', '光生成キャリア対が電界で分離・ドリフト', '광생성 전자–정공 쌍이 전계에 의해 분리·드리프트')}
      </text>
    </svg>
  );
}

/* --------------------- linear response mini plot ------------------- */

function LinearResponse({ light, iphUa }: { light: number; iphUa: number }) {
  const L = useL();
  const W = 320;
  const H = 146;
  const ML = 34;
  const MR = 10;
  const MT = 12;
  const MB = 28;
  const PW = W - ML - MR;
  const PH = H - MT - MB;
  const yMax = 52;
  const x = (pct: number) => ML + (pct / 100) * PW;
  const y = (ua: number) => MT + PH - (ua / yMax) * PH;
  const mx = x(light);
  const my = y(clamp(iphUa, 0, yMax));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={L('光电流与光照强度的线性关系', 'Photocurrent vs light intensity (linear)', '光電流と照度の線形関係', '광전류와 조도(광량)의 선형 관계')}>
      <rect x={ML} y={MT} width={PW} height={PH} rx={8} fill="#fffdf8" stroke="rgba(12,26,38,0.09)" />
      {[0, 25, 50].map((v) => (
        <g key={v}>
          <line x1={ML} x2={ML + PW} y1={y(v)} y2={y(v)} stroke="rgba(12,26,38,0.08)" strokeDasharray="2 4" />
          <text x={ML - 6} y={y(v) + 3} textAnchor="end" fontSize={8.5} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
            {v}
          </text>
        </g>
      ))}
      {[0, 25, 50, 75, 100].map((pct) => (
        <g key={pct}>
          <line x1={x(pct)} x2={x(pct)} y1={MT + PH} y2={MT + PH + 4} stroke="rgba(12,26,38,0.4)" />
          <text x={x(pct)} y={MT + PH + 16} textAnchor="middle" fontSize={8.5} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
            {pct}
          </text>
        </g>
      ))}
      <line x1={x(0)} y1={y(0)} x2={x(100)} y2={y(50)} stroke="#0b7d79" strokeWidth={2.4} strokeLinecap="round" />
      {[0, 25, 50, 75, 100].map((pct) => (
        <circle key={pct} cx={x(pct)} cy={y(pct * 0.5)} r={3} fill="#0b7d79" stroke="#fffdf8" strokeWidth={1.4} />
      ))}
      <line x1={mx} x2={mx} y1={MT} y2={MT + PH} stroke="#ee5b2b" strokeWidth={1} strokeDasharray="3 3" opacity={0.5} />
      <circle cx={mx} cy={my} r={10} fill="#ee5b2b" opacity={0.2} />
      <circle cx={mx} cy={my} r={4.8} fill="#ee5b2b" stroke="#fffdf8" strokeWidth={1.8} />
      <text x={ML + 6} y={MT + 12} fontSize={8.5} fontWeight={700} fill="rgba(12,26,38,0.5)" fontFamily="'JetBrains Mono Variable', monospace">
        I_ph (µA) ∝ L
      </text>
      <text x={ML + PW / 2} y={H - 3} textAnchor="middle" fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.6)">
        {L('光照强度 (%)', 'Light intensity (%)', '光照強度 (%)', '광량 (%)')}
      </text>
    </svg>
  );
}

/* ------------------------------ root ------------------------------- */

export function PhotodiodeLab({ config }: LabProps) {
  const L = useL();
  const num = (v: unknown, fb: number, lo: number, hi: number) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, lo, hi) : fb);

  const [mode, setMode] = useState<PhotoMode>(config?.mode === 'pv' || config?.mode === 'photovoltaic' ? 'pv' : 'rb');
  const [light, setLight] = useState(() => num(config?.light, 60, 0, 100));
  const [vr, setVr] = useState(() => num(config?.vr, 5, 0, 10));

  const vrEff = mode === 'rb' ? vr : 0;
  const lux = light * 10;
  const pOptW = light * 1e-6; // 100 % ↔ 100 µW (0.1 µW per lux)
  const iph = RESPONSIVITY * pOptW; // A
  const idark = I_S + G_DARK * vrEff; // A
  const itot = iph + idark; // A (reverse bias)
  const isc = iph;
  const voc = NVT * Math.log1p(iph / I_S); // V
  const cj = C_J0 / Math.sqrt(1 + vrEff / V_BI); // pF

  const iphUa = iph * 1e6;
  const idarkNa = idark * 1e9;
  const cjRatio = cj / C_J0;

  const reset = () => {
    setLight(60);
    setVr(5);
  };

  const tabs: { id: PhotoMode; index: string; label: string }[] = [
    { id: 'rb', index: '01', label: L('反向偏置 · 光电导', 'Reverse bias · photoconductive', '逆バイアス · 光導電', '역방향 바이어스 · 광도전') },
    { id: 'pv', index: '02', label: L('零偏置 · 光生伏特', 'Zero bias · photovoltaic', 'ゼロバイアス · 光起電力', '제로 바이어스 · 광기전') },
  ];

  /* ---------- main plot configuration ---------- */
  const rbFamilySeries = FAMILY_LEVELS.map((pct) => {
    const iphL = RESPONSIVITY * pct * 1e-6 * 1e6; // µA
    const pts: [number, number][] = [];
    for (let k = 0; k <= 40; k++) {
      const v = (10 * k) / 40;
      pts.push([v, iphL + (I_S + G_DARK * v) * 1e6]);
    }
    return { points: pts, color: '#0b7d79', width: 1.7, opacity: 0.3 + (pct / 100) * 0.38 };
  });
  const rbActivePts: [number, number][] = [];
  for (let k = 0; k <= 40; k++) {
    const v = (10 * k) / 40;
    rbActivePts.push([v, iphUa + (I_S + G_DARK * v) * 1e6]);
  }
  const rbFamilyMarkers = FAMILY_LEVELS.map((pct) => ({
    x: vr,
    y: pct * 0.5 + (I_S + G_DARK * vr) * 1e6,
    color: '#0b7d79',
    r: 2.8,
  }));

  const pvFamilySeries = FAMILY_LEVELS.map((pct) => {
    const iphA = RESPONSIVITY * pct * 1e-6;
    const pts: [number, number][] = [];
    for (let k = 0; k <= 120; k++) {
      const v = (0.6 * k) / 120;
      const iUa = (I_S * Math.expm1(v / NVT) - iphA) * 1e6;
      pts.push([v, clamp(iUa, -64, 24)]);
    }
    return {
      points: pts,
      color: pct === 0 ? '#48677d' : '#0b7d79',
      width: 1.7,
      opacity: pct === 0 ? 0.55 : 0.3 + (pct / 100) * 0.38,
    };
  });
  const pvActivePts: [number, number][] = [];
  for (let k = 0; k <= 120; k++) {
    const v = (0.6 * k) / 120;
    pvActivePts.push([v, clamp((I_S * Math.expm1(v / NVT) - iph) * 1e6, -64, 24)]);
  }

  const iphView = splitCurrent(iph);
  const itotView = splitCurrent(itot);
  const statusHint =
    mode === 'rb'
      ? L(
          `反向偏置 V_R = ${fmt(vr, 1)} V：耗尽层变宽、结电容降到 ${fmt(cj, 1)} pF（0 V 时的 ${fmt(cjRatio * 100, 0)}%），响应更快。光电流 ${fmt(iphUa, 2)} µA 几乎不随 V_R 变化，像恒流源。`,
          `Reverse bias V_R = ${fmt(vr, 1)} V: the depletion layer widens and the junction capacitance drops to ${fmt(cj, 1)} pF (${fmt(cjRatio * 100, 0)}% of its 0 V value) for a faster response. The photocurrent ${fmt(iphUa, 2)} µA is almost independent of V_R — like a current source.`,
          `逆バイアス V_R = ${fmt(vr, 1)} V：空乏層が広がり、接合容量は ${fmt(cj, 1)} pF（0 V 時の ${fmt(cjRatio * 100, 0)}%）に低下し、応答が速くなります。光電流 ${fmt(iphUa, 2)} µA は V_R にほとんど依存せず、定電流源のように振る舞います。`,
          `역방향 바이어스 V_R = ${fmt(vr, 1)} V: 공핍층이 넓어지고 접합 커패시턴스가 ${fmt(cj, 1)} pF(0 V의 ${fmt(cjRatio * 100, 0)}%)로 낮아져 응답이 빨라집니다. 광전류 ${fmt(iphUa, 2)} µA는 V_R에 거의 무관해 정전류원처럼 동작합니다.`,
        )
      : L(
          `零偏置 V = 0：短路电流 I_sc = ${fmt(iphUa, 2)} µA 与光强成正比；开路时两端建立 ${fmt(voc * 1000, 0)} mV 的光生电动势（随光强对数增长）。结电容最大（${fmt(C_J0, 0)} pF），响应比反偏慢。`,
          `Zero bias V = 0: the short-circuit current I_sc = ${fmt(iphUa, 2)} µA is proportional to light; open-circuit voltage is ${fmt(voc * 1000, 0)} mV (logarithmic in light). Junction capacitance is at its maximum (${fmt(C_J0, 0)} pF), so response is slower than in reverse bias.`,
          `ゼロバイアス V = 0：短絡電流 I_sc = ${fmt(iphUa, 2)} µA は光強度に比例し、開放時には ${fmt(voc * 1000, 0)} mV の光起電力（光強度に対数的）が生じます。接合容量は最大（${fmt(C_J0, 0)} pF）で、逆バイアスより応答が遅くなります。`,
          `제로 바이어스 V = 0: 단락전류 I_sc = ${fmt(iphUa, 2)} µA는 광량에 비례하고, 개방 시 ${fmt(voc * 1000, 0)} mV의 광기전력(광량에 로그 비례)이 생깁니다. 접합 커패시턴스는 최대(${fmt(C_J0, 0)} pF)라 역방향 바이어스보다 응답이 느립니다.`,
        );

  return (
    <div className="space-y-4">
      <style>{PHOTO_CSS}</style>

      {/* mode tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-ink/10 bg-white/60 p-1.5" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={mode === t.id}
              onClick={() => setMode(t.id)}
              className={cn(
                'flex items-center gap-2 rounded-xl px-3.5 py-2 text-left text-xs font-semibold transition-all sm:text-[13px]',
                mode === t.id ? 'bg-ink text-paper-50 shadow-sm' : 'text-ink/60 hover:bg-ink/5 hover:text-ink',
              )}
            >
              <span className={cn('font-mono text-[10px] font-bold', mode === t.id ? 'text-signal-light' : 'text-ink/35')}>{t.index}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* left column: controls + formula + linearity + explanation */}
        <div className="space-y-4 lg:col-span-4">
          <div className="lab-panel space-y-5 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="eyebrow text-[10px]">{L('光源与偏置', 'Light & bias', '光とバイアス', '광원과 바이어스')}</div>
                <h3 className="mt-1 font-display text-base font-bold leading-tight">
                  {mode === 'rb'
                    ? L('光电导模式（反偏）', 'Photoconductive mode', '光導電モード（逆バイアス）', '광도전 모드(역방향)')
                    : L('光生伏特模式（零偏）', 'Photovoltaic mode', '光起電力モード（ゼロバイアス）', '광기전 모드(제로 바이어스)')}
                </h3>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-ink/60 transition-colors hover:border-ink/30 hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" />
                {L('重置', 'Reset', 'リセット', '초기화')}
              </button>
            </div>

            <Slider
              label={L('光照强度', 'Light intensity', '光照強度', '광량')}
              value={light}
              min={0}
              max={100}
              step={1}
              unit="%"
              digits={0}
              color="volt"
              onChange={setLight}
              hint={`${fmt(lux, 0)} lx · P_opt = ${fmt(light, 0)} µW`}
            />

            {mode === 'rb' ? (
              <Slider
                label={L('反向偏置电压 V_R', 'Reverse bias voltage V_R', '逆バイアス電圧 V_R', '역방향 바이어스 전압 V_R')}
                value={vr}
                min={0}
                max={10}
                step={0.1}
                unit="V"
                digits={1}
                color="teal"
                onChange={setVr}
                hint={L('V_R ↑ → 耗尽层 ↑ → C_j ↓ → 更快', 'V_R ↑ → wider depletion → C_j ↓ → faster', 'V_R ↑ → 空乏層 ↑ → C_j ↓ → 高速', 'V_R ↑ → 공핍층 ↑ → C_j ↓ → 고속')}
              />
            ) : (
              <div className="rounded-xl border border-current/20 bg-current-soft/60 px-3.5 py-3 text-xs leading-relaxed text-ink/75">
                <span className="font-semibold text-current-dark">{L('零偏置：', 'Zero bias: ', 'ゼロバイアス：', '제로 바이어스: ')}</span>
                {L(
                  '外加电压固定为 0 V，没有反向电压滑块。光生载流子被内建电场分离，P 区（阳极）带正电、N 区（阴极）带负电。',
                  'the external voltage is fixed at 0 V, so there is no reverse-voltage slider. Photogenerated carriers are separated by the built-in field: P (anode) becomes positive, N (cathode) negative.',
                  '外部電圧は 0 V に固定され、逆バイアス用スライダーはありません。光生成キャリアが内部電界で分離され、P 側（アノード）が正、N 側（カソード）が負になります。',
                  '외부 전압은 0 V로 고정되어 역방향 전압 슬라이더가 없습니다. 광생성 캐리어가 내부 전계에 의해 분리되어 P(애노드)는 양, N(캐소드)은 음이 됩니다.',
                )}
              </div>
            )}

            <div className="rounded-xl border border-ink/10 bg-white/70 px-3.5 py-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">{L('光电流公式（实时）', 'Photocurrent (live)', '光電流の式（リアルタイム）', '광전류 식(실시간)')}</div>
              <div className="mt-1.5 font-mono text-[13px] font-semibold leading-relaxed text-ink">
                I<Sub>ph</Sub> = ℛ · P<Sub>opt</Sub>
                <br />
                <span className="text-ink/60">= {RESPONSIVITY} A/W × {fmt(light, 0)} µW</span>
                <br />
                <span className="text-signal-dark">= {fmt(iphUa, 2)} µA</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="chip font-mono">ℛ = 0.5 A/W</span>
                <span className="chip font-mono">1 % ↔ 10 lx</span>
                <span className="chip font-mono">1 % ↔ 1 µW</span>
              </div>
            </div>

            <LinearResponse light={light} iphUa={iphUa} />
          </div>

          <div className="lab-panel p-4 sm:p-5">
            <h4 className="font-display text-sm font-bold">
              {mode === 'rb'
                ? L('为什么反向偏置响应更快？', 'Why is reverse bias faster?', 'なぜ逆バイアスだと速くなる？', '왜 역방향 바이어스가 더 빠를까?')
                : L('零偏置（光伏）模式的特点', 'Zero-bias (photovoltaic) mode', 'ゼロバイアス（光起電力）モードの特徴', '제로 바이어스(광기전) 모드의 특징')}
            </h4>
            {mode === 'rb' ? (
              <ul className="mt-3 space-y-2.5">
                {[
                  L(
                    '反偏电压与内建电场同向，耗尽层变宽：w ∝ √(V_bi + V_R)。空间电荷区电阻变大、结电容变小。',
                    'Reverse bias adds to the built-in field and widens the depletion layer: w ∝ √(V_bi + V_R). The space-charge region gains resistance and loses capacitance.',
                    '逆バイアスは内部電界と同方向に加わり、空乏層を広げます：w ∝ √(V_bi + V_R)。空間電荷領域は抵抗が増し、容量が減ります。',
                    '역방향 바이어스가 내부 전계에 더해져 공핍층을 넓힙니다: w ∝ √(V_bi + V_R). 공간전하 영역은 저항이 커지고 커패시턴스가 줄어듭니다.',
                  ),
                  L(
                    '结电容 C_j = C_j0 / √(1 + V_R/V_bi) 随反偏迅速减小 → 与负载电阻构成的 RC 延迟变小、带宽提高；图中 C_j 从 25 pF（0 V）降到当前值。',
                    'Junction capacitance C_j = C_j0 / √(1 + V_R/V_bi) falls quickly with reverse bias → the RC delay with the load resistance shrinks and bandwidth rises. In the gauge, C_j drops from 25 pF at 0 V to its present value.',
                    '接合容量 C_j = C_j0 / √(1 + V_R/V_bi) は逆バイアスで急速に減少 → 負荷抵抗との RC 遅延が減り帯域が広がります。ゲージでは C_j が 0 V の 25 pF から現在値まで下がります。',
                    '접합 커패시턴스 C_j = C_j0 / √(1 + V_R/V_bi)는 역방향 바이어스에서 빠르게 줄어 → 부하 저항과의 RC 지연이 감소하고 대역폭이 올라갑니다. 게이지에서 C_j는 0 V의 25 pF에서 현재 값까지 내려갑니다.',
                  ),
                  L(
                    '耗尽层内电场更强，光生载流子漂移更快、渡越时间更短；光电流 ≈ ℛ·P_opt 近似恒流，几乎与 V_R 无关。代价是暗电流略增到 nA 级。',
                    'The stronger field sweeps photogenerated carriers across faster (shorter transit time); photocurrent ≈ ℛ·P_opt behaves as a current source, nearly independent of V_R. The price is a small nA-level increase in dark current.',
                    '空乏層内の電界が強まり、光生成キャリアのドリフトが速く渡越時間が短くなります。光電流 ≈ ℛ·P_opt はほぼ定電流で V_R にほとんど依存しません。代わりに暗電流が nA レベルにわずかに増えます。',
                    '공핍층 내 전계가 강해져 광생성 캐리어가 더 빠르게 드리프트하고 통과 시간이 짧아집니다. 광전류 ≈ ℛ·P_opt는 거의 정전류이며 V_R에 무관합니다. 대신 암전류가 nA 수준으로 약간 늘어납니다.',
                  ),
                ].map((text, i) => (
                  <li key={i} className="flex gap-2.5 text-xs leading-relaxed text-ink/70">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-current-soft font-mono text-[9px] font-bold text-current-dark">{i + 1}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-3 space-y-2.5">
                {[
                  L(
                    '无需外部电源：光生载流子被内建电场分离，P 区（阳极）为正、N 区（阴极）为负，在两端建立光生电动势 V_oc = nV_T·ln(I_ph/I_S + 1)，随光强对数增长。',
                    'No external supply: the built-in field separates photogenerated carriers, making P (anode) positive and N (cathode) negative. The open-circuit photo-emf is V_oc = nV_T·ln(I_ph/I_S + 1), growing logarithmically with light.',
                    '外部電源不要：内部電界が光生成キャリアを分離し、P 側（アノード）が正、N 側（カソード）が負になります。開放光起電力は V_oc = nV_T·ln(I_ph/I_S + 1) で、光強度に対数的に増加します。',
                    '외부 전원 불필요: 내부 전계가 광생성 캐리어를 분리해 P(애노드)가 양, N(캐소드)이 음이 됩니다. 개방 광기전력은 V_oc = nV_T·ln(I_ph/I_S + 1)로 광량에 로그 비례로 커집니다.',
                  ),
                  L(
                    '短路电流 I_sc ≈ I_ph 与光强成正比；在第四象限（V > 0、I < 0）向外输出功率，这正是太阳能电池的工作原理。',
                    'Short-circuit current I_sc ≈ I_ph is proportional to light; in the fourth quadrant (V > 0, I < 0) the device delivers power — the principle of a solar cell.',
                    '短絡電流 I_sc ≈ I_ph は光強度に比例し、第4象限（V > 0、I < 0）で電力を供給します。これが太陽電池の原理です。',
                    '단락전류 I_sc ≈ I_ph는 광량에 비례하며, 제4사분면(V > 0, I < 0)에서 전력을 공급합니다. 이것이 태양전지의 원리입니다.',
                  ),
                  L(
                    '零偏置时耗尽层最窄、结电容最大（25 pF），响应比反偏慢；但暗电流最小、没有偏压引起的漏电，适合精密慢速测量和能量收集。',
                    'At zero bias the depletion layer is narrowest and C_j is largest (25 pF), so response is slower than in reverse bias. But dark current is minimal and there is no bias-induced leakage — good for precision low-speed measurements and energy harvesting.',
                    'ゼロバイアスでは空乏層が最も狭く C_j が最大（25 pF）のため、逆バイアスより応答が遅くなります。しかし暗電流が最小でバイアス由来の漏れもなく、精密な低速測定やエネルギーハーベスティングに適します。',
                    '제로 바이어스에서는 공핍층이 가장 좁고 C_j가 최대(25 pF)라 역방향 바이어스보다 응답이 느립니다. 그러나 암전류가 최소이고 바이어스에 의한 누설이 없어 정밀 저속 측정과 에너지 하베스팅에 적합합니다.',
                  ),
                ].map((text, i) => (
                  <li key={i} className="flex gap-2.5 text-xs leading-relaxed text-ink/70">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-signal-soft font-mono text-[9px] font-bold text-signal-dark">{i + 1}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* right column: schematic, readouts, main plot */}
        <div className="space-y-4 lg:col-span-8">
          <div className="lab-panel p-4 sm:p-5">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="eyebrow text-[10px]">{L('实时器件与电路', 'Live device & circuit', 'リアルタイム素子と回路', '실시간 소자와 회로')}</div>
                <h4 className="mt-0.5 font-display text-base font-bold">
                  {mode === 'rb'
                    ? L('光电二极管：反向偏置，光 → 电流', 'Photodiode: reverse biased, light → current', 'フォトダイオード：逆バイアス、光 → 電流', '포토다이오드: 역방향 바이어스, 빛 → 전류')
                    : L('光电二极管：零偏置，光 → 电动势', 'Photodiode: zero bias, light → emf', 'フォトダイオード：ゼロバイアス、光 → 起電力', '포토다이오드: 제로 바이어스, 빛 → 기전력')}
                </h4>
              </div>
              <StatusPill tone={mode === 'rb' ? 'info' : 'good'}>
                {mode === 'rb'
                  ? L('反偏 · 恒流输出', 'Reverse bias · current source', '逆バイアス · 定電流', '역방향 · 정전류')
                  : L('零偏置 · 自供电', 'Zero bias · self-powered', 'ゼロバイアス · 自己発電', '제로 바이어스 · 자가발전')}
              </StatusPill>
            </div>
            <PhotodiodeSchematic mode={mode} light={light} vr={vr} amp={mode === 'rb' ? itot : isc} voc={voc} />
            <div className="mt-2 rounded-xl border border-ink/10 bg-white/60 px-3.5 py-2.5 text-xs leading-relaxed text-ink/65">
              {statusHint}
            </div>

            <div className="mt-3 grid gap-4 rounded-2xl border border-ink/10 bg-white/55 p-3.5 sm:grid-cols-2">
              <div>
                <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                  {L('耗尽层：随反偏电压变宽', 'Depletion layer widens with V_R', '空乏層：逆バイアスで広がる', '공핍층: 역방향 전압에 따라 넓어짐')}
                </div>
                <DepletionView vr={vrEff} light={light} />
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
                  {L('结电容 C_j（越小越快）', 'Junction capacitance C_j (smaller = faster)', '接合容量 C_j（小さいほど高速）', '접합 커패시턴스 C_j (작을수록 빠름)')}
                </div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-mono text-[28px] font-bold leading-none text-current-dark">{fmt(cj, 1)}</span>
                  <span className="font-mono text-xs font-semibold text-ink/55">pF</span>
                  <span className="ml-1 text-[11px] text-ink/45">/ {C_J0} pF @ 0 V</span>
                </div>
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full rounded-full bg-current transition-[width] duration-300" style={{ width: `${cjRatio * 100}%` }} />
                </div>
                <div className="mt-3 rounded-xl bg-white/70 px-3 py-2 font-mono text-[11.5px] font-semibold leading-relaxed text-ink/75">
                  C<Sub>j</Sub> = C<Sub>j0</Sub> / √(1 + V<Sub>R</Sub>/V<Sub>bi</Sub>)
                  <br />
                  <span className="font-normal text-ink/55">= {C_J0} pF / √(1 + {fmt(vrEff, 1)}/{V_BI}) = {fmt(cj, 1)} pF</span>
                </div>
                <p className="mt-2.5 text-[11px] leading-relaxed text-ink/60">
                  {L(
                    `反偏 ${fmt(vrEff, 1)} V 时耗尽层约为零偏时的 ${fmt(Math.sqrt((V_BI + vrEff) / V_BI), 2)} 倍，结电容降至 ${fmt(cjRatio * 100, 0)}%；与负载组成的 RC 延迟也按比例减小。`,
                    `At V_R = ${fmt(vrEff, 1)} V the depletion layer is ${fmt(Math.sqrt((V_BI + vrEff) / V_BI), 2)}× its zero-bias width and C_j falls to ${fmt(cjRatio * 100, 0)}%; the RC delay with the load shrinks accordingly.`,
                    `V_R = ${fmt(vrEff, 1)} V では空乏層がゼロバイアス時の ${fmt(Math.sqrt((V_BI + vrEff) / V_BI), 2)} 倍になり、C_j は ${fmt(cjRatio * 100, 0)}% に低下します。負荷との RC 遅延も同様に減ります。`,
                    `V_R = ${fmt(vrEff, 1)} V에서 공핍층은 제로 바이어스 때의 ${fmt(Math.sqrt((V_BI + vrEff) / V_BI), 2)}배가 되고 C_j는 ${fmt(cjRatio * 100, 0)}%로 줄어듭니다. 부하와의 RC 지연도 비례해 감소합니다.`,
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
            {mode === 'rb' ? (
              <>
                <Readout
                  label={L('光电流 I_ph', 'Photocurrent I_ph', '光電流 I_ph', '광전류 I_ph')}
                  value={fmt(iphUa, 2)}
                  unit="µA"
                  tone="signal"
                  hint={`ℛ·P_opt = 0.5 A/W × ${fmt(light, 0)} µW`}
                />
                <Readout
                  label={L('总反向电流 I_R', 'Total reverse current I_R', '全逆方向電流 I_R', '총 역방향 전류 I_R')}
                  value={fmt(itot * 1e6, 2)}
                  unit="µA"
                  tone="teal"
                  hint={L('I_ph + I_dark（暗电流占比极小）', 'I_ph + I_dark (dark part is tiny)', 'I_ph + I_dark（暗電流はごくわずか）', 'I_ph + I_dark(암전류 비중 극소)')}
                />
                <Readout
                  label={L('暗电流 I_dark', 'Dark current I_dark', '暗電流 I_dark', '암전류 I_dark')}
                  value={fmt(idarkNa, 1)}
                  unit="nA"
                  tone="ink"
                  hint={`1.0 nA + 0.4 nA/V × ${fmt(vr, 1)} V`}
                />
                <Readout
                  label={L('结电容 C_j', 'Junction capacitance C_j', '接合容量 C_j', '접합 커패시턴스 C_j')}
                  value={fmt(cj, 1)}
                  unit="pF"
                  tone="volt"
                  hint={L('C_j0 = 25 pF（0 V）', 'C_j0 = 25 pF at 0 V', 'C_j0 = 25 pF（0 V）', 'C_j0 = 25 pF (0 V)')}
                />
              </>
            ) : (
              <>
                <Readout
                  label={L('光电流 I_ph（= I_sc）', 'Photocurrent I_ph (= I_sc)', '光電流 I_ph（= I_sc）', '광전류 I_ph (= I_sc)')}
                  value={fmt(iphUa, 2)}
                  unit="µA"
                  tone="signal"
                  hint={`ℛ·P_opt = 0.5 A/W × ${fmt(light, 0)} µW`}
                />
                <Readout
                  label={L('开路电压 V_oc', 'Open-circuit voltage V_oc', '開放電圧 V_oc', '개방전압 V_oc')}
                  value={fmt(voc * 1000, 1)}
                  unit="mV"
                  tone="teal"
                  hint={L('V_oc = nV_T·ln(I_ph/I_S + 1)', 'V_oc = nV_T·ln(I_ph/I_S + 1)', 'V_oc = nV_T·ln(I_ph/I_S + 1)', 'V_oc = nV_T·ln(I_ph/I_S + 1)')}
                />
                <Readout
                  label={L('暗电流 I_dark', 'Dark current I_dark', '暗電流 I_dark', '암전류 I_dark')}
                  value={fmt(I_S * 1e9, 1)}
                  unit="nA"
                  tone="ink"
                  hint={L('零偏置：≈ I_S，最小', 'zero bias: ≈ I_S, minimal', 'ゼロバイアス：≈ I_S で最小', '제로 바이어스: ≈ I_S, 최소')}
                />
                <Readout
                  label={L('结电容 C_j', 'Junction capacitance C_j', '接合容量 C_j', '접합 커패시턴스 C_j')}
                  value={fmt(C_J0, 1)}
                  unit="pF"
                  tone="volt"
                  hint={L('零偏置：最大（响应较慢）', 'zero bias: maximum (slower)', 'ゼロバイアス：最大（応答は遅め）', '제로 바이어스: 최대(응답 느림)')}
                />
              </>
            )}
          </div>

          <div className="lab-panel p-4 sm:p-5">
            {mode === 'rb' ? (
              <>
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="eyebrow text-[10px]">{L('输出特性', 'Output characteristics', '出力特性', '출력 특성')}</div>
                    <h4 className="mt-0.5 font-display text-base font-bold">{L('反向 I–V 曲线族与工作点', 'Reverse I–V curve family & operating point', '逆方向 I–V 曲線族と動作点', '역방향 I–V 곡선군과 동작점')}</h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink/60">
                    <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-current" />{L('0 / 25 / 50 / 75 / 100% 光照', '0 / 25 / 50 / 75 / 100% light', '0 / 25 / 50 / 75 / 100% 光照', '0 / 25 / 50 / 75 / 100% 광량')}</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-signal" />{L('当前光照', 'current light', '現在の光照', '현재 광량')}</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-signal ring-2 ring-signal/25" />Q</span>
                  </div>
                </div>
                <Plot
                  width={560}
                  height={330}
                  xDomain={[-0.25, 10]}
                  yDomain={[-3, 60]}
                  xTicks={[0, 2, 4, 6, 8, 10]}
                  yTicks={[0, 10, 20, 30, 40, 50, 60]}
                  xLabel={L('反向偏置电压 V_R (V)', 'Reverse bias voltage V_R (V)', '逆バイアス電圧 V_R (V)', '역방향 바이어스 전압 V_R (V)')}
                  yLabel={L('反向电流 I (µA)', 'Reverse current I (µA)', '逆方向電流 I (µA)', '역방향 전류 I (µA)')}
                  series={[...rbFamilySeries, { points: rbActivePts, color: '#ee5b2b', width: 2.8 }]}
                  vLines={vr > 0.05 ? [{ value: vr, color: '#0c1a26', label: `V_R = ${fmt(vr, 1)} V`, dashed: true }] : []}
                  markers={[
                    ...rbFamilyMarkers,
                    { x: vr, y: iphUa + (I_S + G_DARK * vr) * 1e6, color: '#ee5b2b', ring: true, r: 5, label: 'Q' },
                  ]}
                />
                <p className="mt-2 text-[11.5px] leading-relaxed text-ink/60">
                  {L(
                    `曲线族按光照 0/25/50/75/100% 绘制：光电流 I_ph = ℛ·P_opt 与光强成正比（0.5 µA / %），在反向偏置下几乎不随 V_R 变化，器件表现为光控恒流源。工作点 Q 位于当前光照曲线上，V_R 只带来纳安级的暗电流增量。`,
                    `The family is drawn for 0/25/50/75/100% light: photocurrent I_ph = ℛ·P_opt is proportional to light (0.5 µA per %), and under reverse bias it barely changes with V_R — the device acts as a light-controlled current source. Q sits on the curve for the present light level; V_R only adds a nA-level dark current.`,
                    `曲線族は光照 0/25/50/75/100% で描いています。光電流 I_ph = ℛ·P_opt は光強度に比例し（0.5 µA / %）、逆バイアス下では V_R にほとんど依存しません。素子は光制御の定電流源として振る舞います。動作点 Q は現在の光照曲線上にあり、V_R は nA レベルの暗電流を増やすだけです。`,
                    `곡선군은 광량 0/25/50/75/100%에 대해 그렸습니다. 광전류 I_ph = ℛ·P_opt는 광량에 비례하며(0.5 µA / %), 역방향 바이어스에서 V_R에 거의 무관합니다. 소자는 빛으로 제어되는 정전류원처럼 동작합니다. 동작점 Q는 현재 광량 곡선 위에 있으며, V_R은 nA 수준의 암전류만 더합니다.`,
                  )}
                </p>
              </>
            ) : (
              <>
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="eyebrow text-[10px]">{L('输出特性', 'Output characteristics', '出力特性', '출력 특성')}</div>
                    <h4 className="mt-0.5 font-display text-base font-bold">{L('光伏 I–V 曲线族与工作点', 'Photovoltaic I–V curve family & operating point', '光起電力 I–V 曲線族と動作点', '광기전 I–V 곡선군과 동작점')}</h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink/60">
                    <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-current" />{L('0 / 25 / 50 / 75 / 100% 光照', '0 / 25 / 50 / 75 / 100% light', '0 / 25 / 50 / 75 / 100% 光照', '0 / 25 / 50 / 75 / 100% 광량')}</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-signal" />{L('当前光照', 'current light', '現在の光照', '현재 광량')}</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-signal ring-2 ring-signal/25" />Q</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-current ring-2 ring-current/25" />V_oc</span>
                  </div>
                </div>
                <Plot
                  width={560}
                  height={330}
                  xDomain={[-0.03, 0.6]}
                  yDomain={[-60, 18]}
                  xTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6]}
                  yTicks={[-60, -45, -30, -15, 0, 15]}
                  xLabel={L('二极管端电压 V_D (V)', 'Diode voltage V_D (V)', 'ダイオード端子電圧 V_D (V)', '다이오드 단자전압 V_D (V)')}
                  yLabel={L('电流 I (µA)，正向为正', 'Current I (µA), forward = positive', '電流 I (µA)・順方向が正', '전류 I (µA), 순방향 = 양')}
                  series={[...pvFamilySeries, { points: pvActivePts, color: '#ee5b2b', width: 2.8 }]}
                  vLines={light > 0 ? [{ value: voc, color: '#0b7d79', label: `V_oc = ${fmt(voc, 3)} V`, dashed: true }] : []}
                  markers={[
                    ...(light > 0 ? [{ x: voc, y: 0, color: '#0b7d79', r: 4.5, ring: true }] : []),
                    { x: 0, y: -iphUa, color: '#ee5b2b', ring: true, r: 5, label: 'Q' },
                  ]}
                />
                <p className="mt-2 text-[11.5px] leading-relaxed text-ink/60">
                  {L(
                    '零偏置时二极管方程 I = I_S·(e^(V_D/nV_T) − 1) − I_ph 把暗特性向下平移 I_ph。第四象限（V > 0、I < 0）为发电区：光能转化为电能。Q 点是零偏置工作点（V = 0，I = −I_sc），曲线与横轴交点即开路电压 V_oc；光生电流越大，曲线下移越多，V_oc 对数增大。',
                    'At zero bias the diode equation I = I_S·(e^(V_D/nV_T) − 1) − I_ph shifts the dark characteristic downward by I_ph. The fourth quadrant (V > 0, I < 0) is the power-generating region: light is converted into electrical energy. Q is the zero-bias operating point (V = 0, I = −I_sc); the x-intercept is the open-circuit voltage V_oc. More light pushes the curve further down and raises V_oc logarithmically.',
                    'ゼロバイアスではダイオード方程式 I = I_S·(e^(V_D/nV_T) − 1) − I_ph により、暗特性が I_ph だけ下に平行移動します。第4象限（V > 0、I < 0）が発電領域で、光エネルギーを電気に変えます。Q はゼロバイアス動作点（V = 0、I = −I_sc）、横軸との交点が開放電圧 V_oc です。光が強いほど曲線は下がり、V_oc は対数的に増えます。',
                    '제로 바이어스에서 다이오드 방정식 I = I_S·(e^(V_D/nV_T) − 1) − I_ph는 암특성을 I_ph만큼 아래로 평행 이동시킵니다. 제4사분면(V > 0, I < 0)이 발전 영역으로 빛 에너지를 전기로 바꿉니다. Q는 제로 바이어스 동작점(V = 0, I = −I_sc)이고, 가로축 교점이 개방전압 V_oc입니다. 빛이 강할수록 곡선이 더 내려가고 V_oc는 로그 비례로 커집니다.',
                  )}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhotodiodeLab;
