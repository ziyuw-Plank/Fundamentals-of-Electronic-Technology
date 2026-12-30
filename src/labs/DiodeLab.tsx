import { useEffect, useId, useState, type ReactNode } from 'react';
import { AlertTriangle, Pause, Play, RotateCcw } from 'lucide-react';
import { Readout, Segmented, Slider, StatusPill, Toggle } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { clamp, cn, fmt } from '../lib/utils';
import type { LabProps } from './types';

/* ------------------------------------------------------------------ */
/* DiodeLab — (A) PN junction & I–V curve, (B) rectifier circuits      */
/* ------------------------------------------------------------------ */

const FLOW_CSS = `
@keyframes diodelab-flow { to { stroke-dashoffset: -36; } }
@keyframes diodelab-pulse { 0%, 100% { opacity: .35; } 50% { opacity: .85; } }
.dl-flow { animation: diodelab-flow 1.2s linear infinite; }
.dl-pulse { animation: diodelab-pulse 2.2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .dl-flow, .dl-pulse { animation: none; } }
`;

/* ----------------------------- helpers ----------------------------- */

function Sub({ children }: { children: ReactNode }) {
  return <sub className="text-[0.72em] font-semibold">{children}</sub>;
}

function pathOf(pts: [number, number][]): string {
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
}

function formatCurrent(i: number): { value: string; unit: string } {
  const a = Math.abs(i);
  if (a === 0) return { value: '0', unit: 'mA' };
  if (a >= 0.9995) return { value: fmt(i, 2), unit: 'A' };
  if (a >= 0.9995e-3) return { value: fmt(i * 1e3, 2), unit: 'mA' };
  if (a >= 0.9995e-6) return { value: fmt(i * 1e6, 2), unit: 'µA' };
  if (a >= 0.9995e-9) return { value: fmt(i * 1e9, 2), unit: 'nA' };
  return { value: fmt(i * 1e12, 2), unit: 'pA' };
}

function currentText(i: number): string {
  const c = formatCurrent(i);
  return `${c.value} ${c.unit}`;
}

function formatOhms(v: number): string {
  if (!Number.isFinite(v)) return '∞';
  if (v >= 1e6) return `${fmt(v / 1e6, 2)} MΩ`;
  if (v >= 1e3) return `${fmt(v / 1e3, 2)} kΩ`;
  return `${fmt(v, v < 10 ? 2 : 1)} Ω`;
}

function ResetButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-ink/60 transition-colors hover:border-ink/30 hover:text-ink"
    >
      <RotateCcw className="h-3 w-3" />
      {label}
    </button>
  );
}

function ControlsHeader({ eyebrow, title, onReset, resetLabel }: { eyebrow: string; title: string; onReset: () => void; resetLabel: string }) {
  return (
    <div className="flex items-start justify-between gap-2">
      <div>
        <div className="eyebrow text-[10px]">{eyebrow}</div>
        <h3 className="mt-1 font-display text-base font-bold leading-tight text-ink">{title}</h3>
      </div>
      <ResetButton onClick={onReset} label={resetLabel} />
    </div>
  );
}

function FlowDots({
  d,
  color = '#ee5b2b',
  duration = 1.2,
  width = 3.2,
  opacity = 1,
}: {
  d: string;
  color?: string;
  duration?: number;
  width?: number;
  opacity?: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray="0.5 17.5"
      className="dl-flow"
      style={{ animationDuration: `${duration}s`, opacity }}
    />
  );
}

/* ------------------------- diode physics --------------------------- */

const DIODE_IS25 = 1.2e-10; // A at 25 °C
const DIODE_N = 1.6; // ideality factor
const KB_OVER_Q = 8.617333262e-5; // V/K

function diodeIs(tempC: number) {
  return DIODE_IS25 * Math.pow(2, (tempC - 25) / 10);
}
function diodeVt(tempC: number) {
  return KB_OVER_Q * (tempC + 273.15);
}
function diodeCurrent(v: number, tempC: number) {
  const is = diodeIs(tempC);
  const nvt = DIODE_N * diodeVt(tempC);
  return { is, nvt, i: is * Math.expm1(v / nvt) };
}

/* ================================================================== */
/* Tab A — PN junction & I–V characteristic                            */
/* ================================================================== */

function DiodeIVPlot({ vD, tempC, iD, is, nvt }: { vD: number; tempC: number; iD: number; is: number; nvt: number }) {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const W = 560;
  const H = 344;
  const ML = 60;
  const MR = 18;
  const MT = 24;
  const MB = 52;
  const PW = W - ML - MR;
  const PH = H - MT - MB;
  const base = MT + PH;
  const revW = PW * 0.38;
  const fwdW = PW - revW;
  const xSplit = ML + revW;
  const yMin = -2;
  const yMax = 32;
  const clipId = `diolab-clip-${uid}`;

  const sx = (v: number) => (v <= 0 ? ML + ((v + 5) / 5) * revW : xSplit + (v / 1.2) * fwdW);
  const sy = (iMa: number) => MT + PH - ((iMa - yMin) / (yMax - yMin)) * PH;

  const reversePts: [number, number][] = [];
  for (let k = 0; k <= 24; k++) {
    const v = -5 + (5 * k) / 24;
    reversePts.push([sx(v), sy(diodeCurrent(v, tempC).i * 1e3)]);
  }
  const forwardPts: [number, number][] = [];
  for (let k = 0; k <= 420; k++) {
    const v = (1.2 * k) / 420;
    const iMa = diodeCurrent(v, tempC).i * 1e3;
    forwardPts.push([sx(v), sy(Math.min(iMa, yMax + 8))]);
  }

  const yTicks = [0, 5, 10, 15, 20, 25, 30];
  const revTicks = [-5, -4, -3, -2, -1];
  const fwdTicks = [0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2];

  const iMa = iD * 1e3;
  const inReverse = vD < 0;
  const clampedHigh = iMa > yMax - 0.8;
  const mx = sx(vD);
  const my = sy(clamp(iMa, yMin + 0.7, yMax - 0.8));
  const markerLabelX = vD > 0.82 ? mx - 10 : mx + 10;
  const markerAnchor = vD > 0.82 ? 'end' : 'start';
  const markerLabelY = my < MT + 40 ? my + 20 : my - 12;
  const labelTxt = inReverse
    ? `${fmt(vD, 2)} V · ${currentText(iD)}`
    : clampedHigh
      ? `${currentText(iD)} ↑`
      : `${currentText(iD)}`;

  // inset: magnified reverse leakage (nA)
  const ix = ML + 14;
  const iy = MT + 16;
  const iw = revW - 28;
  const ih = 112;
  const isN = is * 1e9;
  const maxN = Math.max(0.2, isN * 1.35);
  const inZeroY = iy + ih - 18;
  const inTopY = iy + 28;
  const inY = (nA: number) => inZeroY - (Math.abs(nA) / maxN) * (inZeroY - inTopY);
  const inX = (v: number) => ix + 10 + ((v + 5) / 5) * (iw - 20);

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={L('二极管伏安特性曲线', 'Diode I–V characteristic', 'ダイオードのV–I特性', '다이오드 V–I 특성')}>
        <defs>
          <clipPath id={clipId}>
            <rect x={ML} y={MT} width={PW} height={PH} rx={8} />
          </clipPath>
        </defs>

        {/* region tints */}
        <rect x={ML} y={MT} width={revW} height={PH} fill="#f2f8f7" />
        <rect x={xSplit} y={MT} width={fwdW} height={PH} fill="#fff8f2" />

        {/* grid */}
        <g opacity={0.75}>
          {yTicks.map((t) => (
            <line key={`gy${t}`} x1={ML} x2={ML + PW} y1={sy(t)} y2={sy(t)} stroke="rgba(12,26,38,0.08)" strokeDasharray="2 4" />
          ))}
          {revTicks.map((t) => (
            <line key={`gxr${t}`} x1={sx(t)} x2={sx(t)} y1={MT} y2={base} stroke="rgba(12,26,38,0.07)" strokeDasharray="2 4" />
          ))}
          {fwdTicks.map((t) => (
            <line key={`gxf${t}`} x1={sx(t)} x2={sx(t)} y1={MT} y2={base} stroke="rgba(12,26,38,0.07)" strokeDasharray="2 4" />
          ))}
        </g>

        {/* zero and split lines */}
        <line x1={ML} x2={ML + PW} y1={sy(0)} y2={sy(0)} stroke="rgba(12,26,38,0.38)" strokeWidth={1} />
        <line x1={xSplit} x2={xSplit} y1={MT} y2={base} stroke="rgba(12,26,38,0.22)" strokeWidth={1} strokeDasharray="3 4" />
        <line x1={ML} x2={ML} y1={MT} y2={base} stroke="rgba(12,26,38,0.25)" strokeWidth={1} />

        {/* axis break marks */}
        {[MT, base].map((yy, k) => (
          <g key={k} stroke="#fffdf8" strokeWidth={4}>
            <line x1={xSplit - 6} x2={xSplit + 2} y1={yy - 5} y2={yy + 5} stroke="#0c1a26" strokeWidth={1.4} />
            <line x1={xSplit + 1} x2={xSplit + 9} y1={yy - 5} y2={yy + 5} stroke="#0c1a26" strokeWidth={1.4} />
          </g>
        ))}

        <rect x={ML} y={MT} width={PW} height={PH} rx={8} fill="none" stroke="rgba(12,26,38,0.12)" />

        {/* region captions */}
        <text x={ML + 10} y={base - 24} fontSize={10} fontWeight={700} fill="#0b7d79">
          {L('反向偏置', 'Reverse bias', '逆方向バイアス', '역방향 바이어스')}
        </text>
        <text x={ML + PW - 10} y={base - 24} textAnchor="end" fontSize={10} fontWeight={700} fill="#c84016">
          {L('正向偏置', 'Forward bias', '順方向バイアス', '순방향 바이어스')}
        </text>

        {/* curves + marker */}
        <g clipPath={`url(#${clipId})`}>
          <path d={pathOf(reversePts)} fill="none" stroke="#0b7d79" strokeWidth={2.6} strokeLinecap="round" />
          <path d={pathOf(forwardPts)} fill="none" stroke="#ee5b2b" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />

          {/* guides */}
          <line x1={mx} x2={mx} y1={MT} y2={base} stroke="#ee5b2b" strokeWidth={1} strokeDasharray="3 4" opacity={0.45} />
          <line x1={ML} x2={ML + PW} y1={my} y2={my} stroke="#ee5b2b" strokeWidth={1} strokeDasharray="3 4" opacity={0.3} />

          {/* operating marker */}
          <circle cx={mx} cy={my} r={10} fill="#ee5b2b" opacity={0.2} />
          <circle cx={mx} cy={my} r={5} fill="#ee5b2b" stroke="#fffdf8" strokeWidth={2} />
          <text
            x={markerLabelX}
            y={markerLabelY}
            textAnchor={markerAnchor}
            fontSize={10.5}
            fontWeight={700}
            fill="#c84016"
            fontFamily="'JetBrains Mono Variable', monospace"
            paintOrder="stroke"
            stroke="#fffdf8"
            strokeWidth={3.5}
          >
            {labelTxt}
          </text>
        </g>

        {/* magnified reverse leakage inset */}
        <g>
          <rect x={ix} y={iy} width={iw} height={ih} rx={9} fill="#ffffff" fillOpacity={0.82} stroke="rgba(12,26,38,0.12)" />
          <text x={ix + 9} y={iy + 15} fontSize={9} fontWeight={700} fill="rgba(12,26,38,0.62)">
            {L('反向漏电流放大', 'Reverse leakage ×', '逆方向漏れ電流の拡大', '역방향 누설전류 확대')}
          </text>
          <text x={ix + iw - 8} y={iy + 28} textAnchor="end" fontSize={8.6} fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
            −I_S = −{fmt(isN, isN < 10 ? 2 : 1)} nA
          </text>
          <line x1={ix + 10} x2={ix + iw - 10} y1={inZeroY} y2={inZeroY} stroke="rgba(12,26,38,0.35)" strokeWidth={1} />
          <line x1={ix + 10} x2={ix + iw - 10} y1={inY(isN)} y2={inY(isN)} stroke="#0b7d79" strokeWidth={2} />
          {vD <= 0 && (
            <>
              <line x1={inX(vD)} x2={inX(vD)} y1={inY(isN)} y2={inZeroY} stroke="#ee5b2b" strokeWidth={1} strokeDasharray="2 3" opacity={0.6} />
              <circle cx={inX(vD)} cy={inY(isN)} r={4.2} fill="#ee5b2b" stroke="#fffdf8" strokeWidth={1.6} />
            </>
          )}
          <text x={ix + 10} y={iy + ih - 5} fontSize={8} fill="rgba(12,26,38,0.45)" fontFamily="'JetBrains Mono Variable', monospace">
            −5 V
          </text>
          <text x={ix + iw - 10} y={iy + ih - 5} textAnchor="end" fontSize={8} fill="rgba(12,26,38,0.45)" fontFamily="'JetBrains Mono Variable', monospace">
            0 V
          </text>
        </g>

        {/* y ticks */}
        {yTicks.map((t) => (
          <g key={`ty${t}`}>
            <line x1={ML - 4} x2={ML} y1={sy(t)} y2={sy(t)} stroke="rgba(12,26,38,0.45)" />
            <text x={ML - 8} y={sy(t) + 3.2} textAnchor="end" fontSize={9.5} fill="rgba(12,26,38,0.58)" fontFamily="'JetBrains Mono Variable', monospace">
              {t}
            </text>
          </g>
        ))}
        {/* x ticks */}
        {revTicks.map((t) => (
          <g key={`txr${t}`}>
            <line x1={sx(t)} x2={sx(t)} y1={base} y2={base + 4} stroke="rgba(12,26,38,0.45)" />
            <text x={sx(t)} y={base + 17} textAnchor="middle" fontSize={9.5} fill="rgba(12,26,38,0.58)" fontFamily="'JetBrains Mono Variable', monospace">
              {t}
            </text>
          </g>
        ))}
        {fwdTicks.map((t) => (
          <g key={`txf${t}`}>
            <line x1={sx(t)} x2={sx(t)} y1={base} y2={base + 4} stroke="rgba(12,26,38,0.45)" />
            <text
              x={sx(t)}
              y={base + 17}
              textAnchor="middle"
              fontSize={9.5}
              fill="rgba(12,26,38,0.58)"
              fontFamily="'JetBrains Mono Variable', monospace"
            >
              {t === 0 ? '0' : t.toFixed(1)}
            </text>
          </g>
        ))}

        {/* axis titles */}
        <text x={ML + PW / 2} y={H - 7} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="rgba(12,26,38,0.65)">
          {L('v_D (V)  ← 反向偏置  |  正向偏置 →', 'v_D (V)  ← reverse  |  forward →', 'v_D (V)  ← 逆方向  |  順方向 →', 'v_D (V)  ← 역방향  |  순방향 →')}
        </text>
        <text transform={`translate(16 ${MT + PH / 2}) rotate(-90)`} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="rgba(12,26,38,0.65)">
          i_D (mA)
        </text>
      </svg>
    </div>
  );
}

function PNJunction({ vD, region }: { vD: number; region: 'off' | 'forward' | 'reverse' }) {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const cx = 210;
  const bx0 = 40;
  const bx1 = 380;
  const by0 = 46;
  const by1 = 108;
  const bh = by1 - by0;
  const w = clamp(34 * Math.sqrt(Math.max(0, 0.7 - vD) / 0.7), 4, 86);
  const depL = cx - w / 2;
  const depR = cx + w / 2;
  const clipId = `pn-clip-${uid}`;

  const ions: ReactNode[] = [];
  if (w >= 28) {
    const cols = w >= 62 ? 3 : 2;
    const fracs = cols === 2 ? [0.36, 0.8] : [0.25, 0.53, 0.81];
    const rows = [by0 + 18, by0 + 43];
    rows.forEach((y) => {
      fracs.forEach((f, c) => {
        const xp = depL + (w / 2) * (1 - f);
        const xn = depR - (w / 2) * (1 - f);
        ions.push(
          <g key={`p-${y}-${c}`}>
            <circle cx={xp} cy={y} r={6} fill="#ffffff" stroke="#ee5b2b" strokeWidth={1} />
            <text x={xp} y={y + 3} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#c84016">−</text>
          </g>,
        );
        ions.push(
          <g key={`n-${y}-${c}`}>
            <circle cx={xn} cy={y} r={6} fill="#ffffff" stroke="#0b7d79" strokeWidth={1} />
            <text x={xn} y={y + 3} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#075b58">+</text>
          </g>,
        );
      });
    });
  }

  const holes = [by0 + 18, by0 + 43];
  const forward = region === 'forward';

  return (
    <svg viewBox="0 0 420 142" className="h-auto w-full" role="img" aria-label={L('PN结耗尽层示意图', 'PN junction depletion layer', 'PN接合の空乏層', 'PN 접합 공핍층')}>
      <defs>
        <clipPath id={clipId}>
          <rect x={bx0} y={by0} width={bx1 - bx0} height={bh} rx={8} />
        </clipPath>
      </defs>

      {/* titles */}
      <text x={bx0 + 2} y={30} fontSize={10.5} fontWeight={700} fill="#c84016">{L('P 区', 'P region', 'P形領域', 'P 영역')}</text>
      <text x={bx1 - 2} y={30} textAnchor="end" fontSize={10.5} fontWeight={700} fill="#075b58">{L('N 区', 'N region', 'N形領域', 'N 영역')}</text>
      <text x={cx} y={30} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#a56f0b">
        {L('耗尽层', 'Depletion layer', '空乏層', '공핍층')}
        {w < 14 ? L('（很窄）', ' (narrow)', '（狭い）', '(좁음)') : w > 54 ? L('（很宽）', ' (wide)', '（広い）', '(넓음)') : ''}
      </text>

      <g clipPath={`url(#${clipId})`}>
        <rect x={bx0} y={by0} width={bx1 - bx0} height={bh} fill="#fde6dc" />
        <rect x={depR} y={by0} width={bx1 - depR} height={bh} fill="#d9f0ee" />
        <rect
          x={depL}
          y={by0}
          width={Math.max(w, 1)}
          height={bh}
          fill="#fff3dd"
          stroke="#e8a520"
          strokeWidth={1.3}
          strokeDasharray="4 3"
          style={{ transition: 'x .25s ease, width .25s ease' }}
        />
        {/* faint P/N letters */}
        <text x={bx0 + 20} y={by1 - 12} fontSize={20} fontWeight={800} fill="#ee5b2b" opacity={0.28}>P</text>
        <text x={bx1 - 20} y={by1 - 12} textAnchor="end" fontSize={20} fontWeight={800} fill="#0b7d79" opacity={0.3}>N</text>

        {/* mobile carriers */}
        {holes.map((y, k) => {
          const hx = clamp(depL - 20 - (k % 2) * 10, bx0 + 46, depL - 10);
          const ex = clamp(depR + 20 + (k % 2) * 10, depR + 10, bx1 - 46);
          return (
            <g key={`car${k}`}>
              <circle cx={hx} cy={y} r={6.5} fill="#ee5b2b" opacity={0.9} />
              <text x={hx} y={y + 3.2} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff">+</text>
              <circle cx={ex} cy={y} r={6.5} fill="#0b7d79" opacity={0.9} />
              <text x={ex} y={y + 3.2} textAnchor="middle" fontSize={10} fontWeight={800} fill="#fff">−</text>
            </g>
          );
        })}

        {ions}
      </g>
      <rect x={bx0} y={by0} width={bx1 - bx0} height={bh} rx={8} fill="none" stroke="rgba(12,26,38,0.28)" strokeWidth={1.3} />

      {/* carrier drift / diffusion hint arrows */}
      {forward ? (
        <g>
          <line x1={depL - 34} x2={depR + 34} y1={by0 - 7} y2={by0 - 7} stroke="#ee5b2b" strokeWidth={1.6} strokeDasharray="3 3" />
          <path d={`M${depR + 34},${by0 - 7} l-5,-3.4 v6.8 z`} fill="#ee5b2b" />
        </g>
      ) : (
        <g opacity={region === 'reverse' ? 0.85 : 0.35}>
          <line x1={cx - 14} x2={cx + 14} y1={by0 - 7} y2={by0 - 7} stroke="#0b7d79" strokeWidth={1.4} />
          <path d={`M${cx - 14},${by0 - 7} l5,-3.2 v6.4 z`} fill="#0b7d79" />
          <path d={`M${cx + 14},${by0 - 7} l-5,-3.2 v6.4 z`} fill="#0b7d79" />
        </g>
      )}

      <text x={bx0 + 4} y={128} fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.55)">
        {L('阳极 A（P）', 'Anode A (P)', 'アノード A（P）', '애노드 A (P)')}
      </text>
      <text x={bx1 - 4} y={128} textAnchor="end" fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.55)">
        {L('阴极 K（N）', 'Cathode K (N)', 'カソード K（N）', '캐소드 K (N)')}
      </text>
    </svg>
  );
}

function PNTTab() {
  const L = useL();
  const [vD, setVD] = useState(0.65);
  const [temp, setTemp] = useState(25);
  const { is, nvt, i: iD } = diodeCurrent(vD, temp);
  const vt = diodeVt(temp);
  const region: 'off' | 'forward' | 'reverse' = vD < -0.0005 ? 'reverse' : iD >= 1e-4 ? 'forward' : 'off';
  const cur = formatCurrent(iD);
  const isView = formatCurrent(is);
  const rd = iD > 1e-4 ? nvt / iD : NaN;
  const vOn = nvt * Math.log1p(1e-4 / is);

  const regionView =
    region === 'forward'
      ? {
          label: L('正向导通', 'Forward conduction', '順方向導通', '순방향 도통'),
          tone: 'good' as const,
          hint: L('vD 已超过开启电压，电流指数上升', 'Past the knee — current rises exponentially', 'ターンオン電圧を超え、電流が指数関数的に増加', '턴온 전압을 넘어 전류가 지수적으로 증가'),
        }
      : region === 'reverse'
        ? {
            label: L('反向截止', 'Reverse cutoff', '逆方向カットオフ', '역방향 차단'),
            tone: 'info' as const,
            hint: L('耗尽层变宽，只有 nA 级漏电流', 'Depletion layer widens; only nA-level leakage flows', '空乏層が広がり、nAレベルの漏れ電流のみ', '공핍층이 넓어져 nA 수준 누설전류만 흐름'),
          }
        : {
            label: L('截止', 'Cutoff', 'カットオフ', '차단'),
            tone: 'neutral' as const,
            hint: L('尚未达到开启电压，电流几乎为零', 'Below turn-on — almost no current flows', 'まだターンオンしておらず、電流はほぼゼロ', '아직 턴온 전이라 전류가 거의 없음'),
          };

  const iHint =
    region === 'forward'
      ? `${L('动态电阻', 'Dynamic resistance', '動的抵抗', '동적 저항')} r_d = nV_T/I_D = ${formatOhms(rd)}`
      : region === 'reverse'
        ? L('几乎恒为 −I_S，与反向电压大小无关', 'Nearly constant at −I_S, independent of reverse voltage', '電圧によらずほぼ一定の −I_S', '전압과 무관하게 거의 일정한 −I_S')
        : `${L('开启电压约', 'Turn-on ≈', 'ターンオン電圧 ≈', '턴온 전압 ≈')} ${fmt(vOn, 2)} V @ 0.1 mA`;

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* controls */}
      <div className="space-y-4 lg:col-span-4">
        <div className="lab-panel space-y-5 p-4 sm:p-5">
          <ControlsHeader
            eyebrow={L('实验参数', 'Controls', '実験パラメータ', '실험 파라미터')}
            title={L('PN 结偏置', 'PN junction bias', 'PN接合のバイアス', 'PN 접합 바이어스')}
            onReset={() => {
              setVD(0.65);
              setTemp(25);
            }}
            resetLabel={L('重置', 'Reset', 'リセット', '초기화')}
          />
          <Slider
            label={<>二极管电压 v<Sub>D</Sub></>}
            value={vD}
            min={-5}
            max={1.2}
            step={0.01}
            unit="V"
            digits={2}
            onChange={setVD}
            hint={L('反向 ← → 正向', 'reverse ← → forward', '逆方向 ← → 順方向', '역방향 ← → 순방향')}
          />
          <div>
            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink/40">
              {L('快速偏置', 'Quick bias', 'クイックバイアス', '빠른 바이어스')}
            </div>
            <Segmented<number>
              size="sm"
              value={vD}
              onChange={setVD}
              options={[
                { value: -5, label: '−5 V' },
                { value: -1, label: '−1 V' },
                { value: 0, label: '0 V' },
                { value: 0.6, label: '0.6 V' },
                { value: 0.7, label: '0.7 V' },
              ]}
            />
          </div>
          <Slider
            label={L('温度 T', 'Temperature T', '温度 T', '온도 T')}
            value={temp}
            min={-25}
            max={125}
            step={5}
            unit="°C"
            digits={0}
            color="teal"
            onChange={setTemp}
            hint={L('−25 … 125 °C', '−25 … 125 °C', '−25 … 125 °C', '−25 … 125 °C')}
          />
          <div className="rounded-xl border border-signal/15 bg-signal-soft/60 px-3 py-2.5 text-[11.5px] leading-relaxed text-ink/75">
            <span className="font-semibold text-signal-dark">{L('温度的影响：', 'Temperature effect: ', '温度の影響：', '온도의 영향: ')}</span>
            {L(
              '温度每升高 10 °C，I_S 约翻倍，正向曲线向左移动（约 −2 mV/°C）。',
              'every +10 °C roughly doubles I_S, shifting the forward curve left (≈ −2 mV/°C at fixed current).',
              '10 °C 上がるごとに I_S が約2倍になり、順方向曲線は左へ移動します（一定電流で約 −2 mV/°C）。',
              '10 °C 상승할 때마다 I_S가 약 2배가 되어 순방향 곡선이 왼쪽으로 이동합니다(정전류에서 약 −2 mV/°C).',
            )}
          </div>
        </div>

        <div className="lab-panel p-4 sm:p-5">
          <div className="mb-1 flex items-center justify-between">
            <h4 className="font-display text-sm font-bold">{L('PN 结内部', 'Inside the PN junction', 'PN接合の内部', 'PN 접합 내부')}</h4>
            <span className="font-mono text-[10px] text-ink/45">v_D = {fmt(vD, 2)} V</span>
          </div>
          <PNJunction vD={vD} region={region} />
          <p className="mt-2 text-xs leading-relaxed text-ink/65">
            {region === 'forward'
              ? L(
                  '正向偏置：外加电场削弱内建电场，耗尽层变窄，多数载流子扩散越过结，形成较大的正向电流。',
                  'Forward bias: the applied field opposes the built-in field, narrowing the depletion layer so majority carriers diffuse across and form a large forward current.',
                  '順方向バイアス：外部電界が内部電界を弱め、空乏層が狭くなります。多数キャリアが拡散して大きな順方向電流が流れます。',
                  '순방향 바이어스: 외부 전계가 내부 전계를 상쇄해 공핍층이 좁아지고, 다수 캐리어가 확산해 큰 순방향 전류가 흐릅니다.',
                )
              : region === 'reverse'
                ? L(
                    '反向偏置：外加电场与内建电场同向，耗尽层变宽，多数载流子难以扩散，只有少数载流子漂移形成 nA 级反向饱和电流。',
                    'Reverse bias: the applied field adds to the built-in field and widens the depletion layer. Majority diffusion stops; only minority-carrier drift remains as an nA-level saturation current.',
                    '逆方向バイアス：外部電界が内部電界と同方向に加わり、空乏層が広がります。多数キャリアの拡散は止まり、少数キャリアのドリフトによる nA レベルの飽和電流だけが流れます。',
                    '역방향 바이어스: 외부 전계가 내부 전계와 같은 방향으로 더해져 공핍층이 넓어집니다. 다수 캐리어 확산은 멈추고 소수 캐리어 드리프트에 의한 nA 수준 포화전류만 남습니다.',
                  )
                : L(
                    '零偏置或未导通：PN 结处于热平衡，耗尽层保持一定宽度，扩散与漂移相互抵消，净电流为零。',
                    'Zero bias or below turn-on: the junction sits near thermal equilibrium. Diffusion and drift balance, so the net current is essentially zero.',
                    'ゼロバイアスまたは未導通：PN接合は熱平衡に近く、拡散とドリフトが釣り合うため正味電流はほぼゼロです。',
                    '제로 바이어스 또는 턴온 전: PN 접합이 열평형에 가까워 확산과 드리프트가 균형을 이루므로 순전류는 거의 0입니다.',
                  )}
          </p>
        </div>
      </div>

      {/* plot + readouts + schematic */}
      <div className="space-y-4 lg:col-span-8">
        <div className="lab-panel p-4 sm:p-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="eyebrow text-[10px]">{L('伏安特性', 'I–V characteristic', 'V–I特性', 'V–I 특성')}</div>
              <h4 className="mt-0.5 font-display text-base font-bold">{L('二极管的电流—电压曲线', 'Diode current vs. voltage', 'ダイオードの電流–電圧曲線', '다이오드 전류–전압 곡선')}</h4>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink/60">
              <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-signal" />{L('正向', 'Forward', '順方向', '순방향')}</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-current" />{L('反向', 'Reverse', '逆方向', '역방향')}</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-signal ring-2 ring-signal/25" />{L('工作点', 'Operating point', '動作点', '동작점')}</span>
            </div>
          </div>
          <DiodeIVPlot vD={vD} tempC={temp} iD={iD} is={is} nvt={nvt} />
        </div>

        <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
          <Readout label={<>v<Sub>D</Sub></>} value={fmt(vD, 2)} unit="V" tone="ink" hint={vD < 0 ? L('反向偏压', 'Reverse bias', '逆方向電圧', '역방향 전압') : L('正向偏压', 'Forward bias', '順方向電圧', '순방향 전압')} />
          <Readout label={<>i<Sub>D</Sub></>} value={cur.value} unit={cur.unit} tone="signal" hint={iHint} />
          <Readout label={<>I<Sub>S</Sub>（饱和电流）</>} value={isView.value} unit={isView.unit} tone="teal" hint={`T = ${temp} °C · ${L('每 +10 °C 约 ×2', '≈ ×2 per +10 °C', '10 °C ごとに約2倍', '10 °C마다 약 ×2')}`} />
          <div className="rounded-xl border border-ink/10 bg-white/75 px-3 py-2">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">{L('工作区', 'Region', '動作領域', '동작 영역')}</div>
            <div className="mt-1.5">
              <StatusPill tone={regionView.tone}>{regionView.label}</StatusPill>
            </div>
            <div className="mt-1.5 text-[10px] leading-snug text-ink/50">{regionView.hint}</div>
          </div>
        </div>

        <div className="lab-panel p-4 sm:p-5">
          <div className="mb-1 flex items-center justify-between">
            <h4 className="font-display text-sm font-bold">{L('测试电路', 'Test circuit', 'テスト回路', '시험 회로')}</h4>
            <span className="font-mono text-[10px] text-ink/45">{L('电流方向：顺时针为正', 'Clockwise = positive i_D', '時計回りが正の i_D', '시계 방향이 양의 i_D')}</span>
          </div>
          <DiodeTestSchematic vD={vD} iD={iD} region={region} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white/65 px-4 py-3.5">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">Shockley equation</div>
            <div className="mt-1 font-mono text-[15px] font-semibold text-ink">
              i<Sub>D</Sub> = I<Sub>S</Sub> · ( e<sup className="text-[0.72em]">v<Sub>D</Sub> / (nV<Sub>T</Sub>)</sup> − 1 )
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="chip font-mono">I_S = {isView.value} {isView.unit}</span>
            <span className="chip font-mono">n = {DIODE_N}</span>
            <span className="chip font-mono">nV_T = {fmt(nvt * 1000, 1)} mV</span>
            <span className="chip font-mono">V_T = kT/q = {fmt(vt * 1000, 1)} mV</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DiodeTestSchematic({ vD, iD, region }: { vD: number; iD: number; region: 'off' | 'forward' | 'reverse' }) {
  const L = useL();
  const forward = region === 'forward';
  const reverse = region === 'reverse';
  const cur = formatCurrent(iD);
  const flowOpacity = forward ? 1 : 0.28;
  const arrowVisible = Math.abs(iD) > 1e-5;

  return (
    <svg viewBox="0 0 440 158" className="h-auto w-full" role="img" aria-label={L('二极管测试电路', 'Diode test circuit', 'ダイオードのテスト回路', '다이오드 시험 회로')}>
      {/* wires */}
      <g className="schematic-wire">
        <path d="M64,52 V34 H172" />
        <path d="M196,34 H356 V118 H64 V100" />
      </g>

      {/* animated current dots (clockwise when forward) */}
      <FlowDots d="M64,34 H356 V118 H64 V100" color="#ee5b2b" duration={forward ? 1.1 : 2.4} opacity={flowOpacity} />

      {/* source */}
      <circle cx={64} cy={76} r={24} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
      <text x={54} y={72} fontSize={13} fontWeight={800} fill="#c84016">+</text>
      <text x={54} y={90} fontSize={13} fontWeight={800} fill="#2b4152">−</text>
      <text x={74} y={80} fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.5)" fontFamily="'JetBrains Mono Variable', monospace">v_D</text>
      <text x={64} y={142} textAnchor="middle" fontSize={11} fontWeight={700} fill="#0c1a26" fontFamily="'JetBrains Mono Variable', monospace">
        v_D = {fmt(vD, 2)} V
      </text>

      {/* diode */}
      {forward && <circle cx={184} cy={34} r={24} fill="#ee5b2b" opacity={0.16} className="dl-pulse" />}
      <polygon
        points="172,20 172,48 196,34"
        fill={forward ? '#ee5b2b' : '#fffdf8'}
        stroke={forward ? '#c84016' : '#233746'}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <line x1={196} y1={20} x2={196} y2={48} stroke={forward ? '#c84016' : '#233746'} strokeWidth={2.6} strokeLinecap="round" />
      <text x={170} y={14} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="rgba(12,26,38,0.55)">A</text>
      <text x={214} y={14} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="rgba(12,26,38,0.55)">K</text>
      <text x={184} y={64} textAnchor="middle" fontSize={10} fontWeight={600} fill="rgba(12,26,38,0.5)" fontFamily="'JetBrains Mono Variable', monospace">
        {L('二极管', 'diode', 'ダイオード', '다이오드')}
      </text>

      {/* current arrow on bottom rail */}
      <g opacity={arrowVisible ? 1 : 0.35}>
        <line x1={forward ? 250 : 170} x2={forward ? 170 : 250} y1={118} y2={118} stroke="#ee5b2b" strokeWidth={2.2} strokeLinecap="round" />
        <polygon points={forward ? '170,118 180,113 180,123' : '250,118 240,113 240,123'} fill="#ee5b2b" />
      </g>
      <text x={210} y={142} textAnchor="middle" fontSize={11} fontWeight={700} fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
        i_D = {cur.value} {cur.unit}
        {reverse ? ' ↺' : ''}
      </text>
    </svg>
  );
}

/* ================================================================== */
/* Tab B — Rectifier circuits                                          */
/* ================================================================== */

type RectMode = 'half' | 'bridge';
const SPC = 600; // samples per cycle
const WARM_CYCLES = 2;
const SHOW_CYCLES = 2.5;

interface RectSample {
  t: number;
  raw: number;
  vo: number;
  on: boolean;
}

interface RectSim {
  Vp: number;
  samples: RectSample[];
  avg: number;
  ripple: number;
  vmax: number;
  vmin: number;
  piv: number;
  fRipple: number;
  ratio: number;
}

function simulateRectifier(mode: RectMode, V2: number, RL: number, cUF: number, f: number): RectSim {
  const T = 1 / f;
  const Vp = Math.SQRT2 * V2;
  const useC = cUF > 0;
  const dt = T / SPC;
  const tau = RL * cUF * 1e-6;
  const decay = useC ? Math.exp(-dt / tau) : 1;
  const startTime = WARM_CYCLES * T;

  const sourceAt = (t: number) => {
    const raw = Vp * Math.sin((2 * Math.PI * t) / T);
    return { raw, s: mode === 'half' ? Math.max(0, raw) : Math.abs(raw) };
  };

  // warm-up to periodic steady state (peak charging makes this fast)
  let vc = 0;
  for (let i = 0; i < WARM_CYCLES * SPC; i++) {
    const { s } = sourceAt(i * dt);
    if (!useC) continue;
    if (s >= vc) vc = s;
    else vc *= decay;
  }

  const n = Math.round(SHOW_CYCLES * SPC);
  const samples: RectSample[] = [];
  for (let i = 0; i < n; i++) {
    const t = startTime + i * dt;
    const { raw, s } = sourceAt(t);
    let on: boolean;
    let vo: number;
    if (!useC) {
      on = s > 1e-6;
      vo = s;
    } else if (s >= vc) {
      on = s > vc + 1e-9;
      vc = s;
      vo = s;
    } else {
      on = false;
      vc *= decay;
      vo = vc;
    }
    samples.push({ t, raw, vo, on });
  }

  let sum = 0;
  let vmax = -Infinity;
  let vmin = Infinity;
  for (let i = 0; i < SPC; i++) {
    const v = samples[i].vo;
    sum += v;
    if (v > vmax) vmax = v;
    if (v < vmin) vmin = v;
  }
  const avg = sum / SPC;
  const ripple = vmax - vmin;
  const piv = mode === 'bridge' ? Vp : useC ? Vp + vmax : Vp;
  return { Vp, samples, avg, ripple, vmax, vmin, piv, fRipple: mode === 'half' ? f : 2 * f, ratio: avg / V2 };
}

function chooseRectConfig(config?: Record<string, unknown>) {
  const num = (v: unknown, fb: number, lo: number, hi: number) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, lo, hi) : fb);
  const mode: RectMode = config?.mode === 'half' ? 'half' : 'bridge';
  const filter = config?.filter === false ? false : true;
  return {
    mode,
    v2: num(config?.v2, 12, 5, 24),
    rl: num(config?.rl, 100, 50, 2000),
    filter,
    c: num(config?.c, 470, 100, 2200),
    f: config?.f === 60 ? 60 : 50,
  };
}

function RectTab({ config }: { config?: Record<string, unknown> }) {
  const L = useL();
  const init = chooseRectConfig(config);
  const [mode, setMode] = useState<RectMode>(init.mode);
  const [v2, setV2] = useState(init.v2);
  const [rl, setRl] = useState(init.rl);
  const [filter, setFilter] = useState(init.filter);
  const [c, setC] = useState(init.c);
  const [f, setF] = useState(init.f);
  const [phase, setPhase] = useState(0.35);
  const [playing, setPlaying] = useState(true);

  const cUF = filter ? c : 0;
  const sim = simulateRectifier(mode, v2, rl, cUF, f);
  const idx = clamp(Math.round(phase * SPC), 0, sim.samples.length - 1);
  const curSample = sim.samples[idx];
  const useC = cUF > 0;
  const conducting = !curSample.on ? [] : mode === 'half' ? ['D1'] : curSample.raw >= 0 ? ['D1', 'D4'] : ['D3', 'D2'];
  const capDischarging = useC && !curSample.on && curSample.vo > 0.01;
  const polarity: 1 | -1 = curSample.raw >= 0 ? 1 : -1;

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.06, (now - last) / 1000);
      last = now;
      setPhase((p) => (p + dt * 0.5) % SHOW_CYCLES);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const reset = () => {
    setMode('bridge');
    setV2(12);
    setRl(100);
    setFilter(true);
    setC(470);
    setF(50);
    setPhase(0.35);
    setPlaying(true);
  };

  const iLoad = sim.avg / rl;
  const iLoadView = formatCurrent(iLoad);
  const pivHint =
    mode === 'bridge'
      ? L('桥式：PIV = √2·V2（每只截止管只承受次级峰值）', 'Bridge: PIV = √2·V2 (each blocking diode sees the peak secondary voltage)', 'ブリッジ：PIV = √2·V2（オフのダイオードは二次側ピーク電圧のみ）', '브리지: PIV = √2·V2 (차단 다이오드는 2차 피크전압만 부담)')
      : useC
        ? L('半波+电容：截止管承受 v_s 峰值 + 电容电压 ≈ 2√2·V2', 'Half-wave + C: the off diode sees the source peak plus the capacitor voltage ≈ 2√2·V2', '半波＋コンデンサ：オフのダイオードに電源ピーク＋コンデンサ電圧 ≈ 2√2·V2', '반파 + C: 차단 다이오드에 전원 피크 + 커패시터 전압 ≈ 2√2·V2')
        : L('半波无滤波：PIV = √2·V2', 'Half-wave without C: PIV = √2·V2', '半波・コンデンサなし：PIV = √2·V2', '반파, C 없음: PIV = √2·V2');

  const rippleTxt = useC ? `${fmt(sim.ripple, 2)} V` : `${fmt(sim.ripple, 2)} V`;
  const rippleHint = useC
    ? `${L('峰峰值 · 纹波频率', 'peak-to-peak · ripple freq.', 'ピーク間 · リップル周波数', '피크 간 · 리플 주파수')} ${sim.fRipple} Hz · ${fmt((sim.ripple / sim.Vp) * 100, 1)}% V_p`
    : L('无电容：输出为脉动正弦，频率 ', 'No capacitor: pulsating sine at ', 'コンデンサなし：脈動正弦波、周波数 ', '커패시터 없음: 맥동 사인파, 주파수 ') + `${sim.fRipple} Hz`;

  const caption =
    mode === 'bridge'
      ? L('桥式全波整流', 'Bridge full-wave rectifier', 'ブリッジ全波整流', '브리지 전파 정류')
      : L('半波整流', 'Half-wave rectifier', '半波整流', '반파 정류');

  const tiles = [
    {
      title: L('半波 · 无滤波', 'Half-wave · no C', '半波・Cなし', '반파 · C 없음'),
      formula: 'V_o = √2·V2 / π ≈ 0.45 V2',
      active: mode === 'half' && !useC,
    },
    {
      title: L('全波 · 无滤波', 'Full-wave · no C', '全波・Cなし', '전파 · C 없음'),
      formula: 'V_o = 2√2·V2 / π ≈ 0.90 V2',
      active: mode === 'bridge' && !useC,
    },
    {
      title: L('电容滤波（估算）', 'With capacitor (rule of thumb)', 'コンデンサ入力（概算）', '커패시터 평활(공학 추정)'),
      formula: L('V_o ≈ 1.2 V2（全波）', 'V_o ≈ 1.2 V2 (full-wave)', 'V_o ≈ 1.2 V2（全波）', 'V_o ≈ 1.2 V2 (전파)'),
      active: useC,
    },
    {
      title: L('C 很大 / 轻载', 'Large C / light load', 'C 大・軽負荷', '큰 C · 가벼운 부하'),
      formula: 'V_o → √2·V2 ≈ 1.41 V2',
      active: false,
    },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* controls */}
      <div className="space-y-4 lg:col-span-4">
        <div className="lab-panel space-y-5 p-4 sm:p-5">
          <ControlsHeader
            eyebrow={L('实验参数', 'Controls', '実験パラメータ', '실험 파라미터')}
            title={L('整流与滤波', 'Rectifier & filter', '整流と平滑', '정류와 평활')}
            onReset={reset}
            resetLabel={L('重置', 'Reset', 'リセット', '초기화')}
          />

          <div>
            <div className="mb-2 text-xs font-medium text-ink/65">{L('电路拓扑', 'Topology', '回路方式', '회로 방식')}</div>
            <Segmented<RectMode>
              value={mode}
              onChange={setMode}
              options={[
                { value: 'half', label: L('半波整流', 'Half-wave', '半波整流', '반파 정류') },
                { value: 'bridge', label: L('桥式全波', 'Bridge full-wave', 'ブリッジ全波', '브리지 전파') },
              ]}
            />
          </div>

          <Slider
            label={L('次级电压有效值 V2', 'Secondary rms voltage V2', '二次側実効値 V2', '2차측 실효값 V2')}
            value={v2}
            min={5}
            max={24}
            step={0.5}
            unit="V"
            digits={1}
            onChange={setV2}
            hint={`V_p = ${fmt(sim.Vp, 1)} V`}
          />

          <Slider
            label={L('负载电阻 R_L', 'Load resistance R_L', '負荷抵抗 R_L', '부하 저항 R_L')}
            value={rl}
            min={50}
            max={2000}
            step={10}
            unit="Ω"
            digits={0}
            color="teal"
            onChange={setRl}
            hint={L('重载 ← → 轻载', 'heavy ← → light', '重負荷 ← → 軽負荷', '무거움 ← → 가벼움')}
          />

          <div className="space-y-3">
            <Toggle
              label={L('滤波电容 C', 'Filter capacitor C', '平滑コンデンサ C', '평활 커패시터 C')}
              checked={filter}
              onChange={setFilter}
              onLabel={L('接入', 'ON', 'ON', 'ON')}
              offLabel={L('断开', 'OFF', 'OFF', 'OFF')}
              tone="teal"
            />
            <Slider
              label={L('电容 C', 'Capacitance C', '静電容量 C', '정전용량 C')}
              value={c}
              min={100}
              max={2200}
              step={50}
              unit="µF"
              digits={0}
              color="teal"
              onChange={setC}
              disabled={!filter}
              hint={filter ? `R_L·C = ${fmt((rl * c * 1e-6) * 1000, 1)} ms` : L('已断开 = 无滤波', 'OFF = no filter', 'OFF＝平滑なし', 'OFF = 평활 없음')}
            />
          </div>

          <div>
            <div className="mb-2 text-xs font-medium text-ink/65">{L('电网频率 f', 'Mains frequency f', '電源周波数 f', '전원 주파수 f')}</div>
            <Segmented<number>
              value={f}
              onChange={setF}
              options={[
                { value: 50, label: '50 Hz' },
                { value: 60, label: '60 Hz' },
              ]}
            />
          </div>

          <div className="rounded-xl border border-ink/10 bg-white/60 px-3 py-2.5 text-[11.5px] leading-relaxed text-ink/65">
            <span className="font-semibold text-ink/80">{L('理想二极管模型：', 'Ideal-diode model: ', '理想ダイオードモデル：', '이상 다이오드 모델: ')}</span>
            {L(
              '图中与读数忽略 0.7 V 正向压降和变压器内阻。实际输出约低 0.7 V（半波）或 1.4 V（桥式）。',
              'waveforms and readouts neglect the 0.7 V forward drop and winding resistance. A real supply delivers about 0.7 V (half-wave) or 1.4 V (bridge) less.',
              '波形と表示値は 0.7 V の順方向降下と巻線抵抗を無視しています。実際の出力は半波で約 0.7 V、ブリッジで約 1.4 V 低くなります。',
              '파형과 수치에서는 0.7 V 순방향 전압강하와 권선 저항을 무시합니다. 실제 출력은 반파에서 약 0.7 V, 브리지에서 약 1.4 V 낮습니다.',
            )}
          </div>
        </div>

        {/* formula tiles */}
        <div className="lab-panel p-4 sm:p-5">
          <h4 className="font-display text-sm font-bold">{L('输出平均电压的估算', 'Estimating the average output', '出力平均電圧の見積もり', '출력 평균전압 추정')}</h4>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {tiles.map((tile) => (
              <div
                key={tile.title}
                className={cn(
                  'rounded-xl border px-3 py-2.5 transition-colors',
                  tile.active ? 'border-signal/50 bg-signal-soft/60 shadow-sm' : 'border-ink/10 bg-white/60',
                )}
              >
                <div className={cn('text-[10px] font-semibold uppercase tracking-wider', tile.active ? 'text-signal-dark' : 'text-ink/45')}>{tile.title}</div>
                <div className="mt-1 font-mono text-[13px] font-bold text-ink">{tile.formula}</div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11.5px] leading-relaxed text-ink/60">
            {L(
              '当前：', 'Now: ', '現在：', '현재: ',
            )}
            <span className="font-mono font-bold text-ink">{fmt(sim.avg, 2)} V</span>
            {' = '}
            <span className="font-mono font-bold text-ink">{fmt(sim.ratio, 3)} × V2</span>
            {'。'}
            {L(
              '电容越大、负载越轻，输出越接近峰值 √2·V2（1.41 V2）；1.2 V2 是 R_L C 适中时的工程估算。',
              'The larger C and the lighter the load, the closer the output approaches the peak √2·V2 (1.41 V2); 1.2 V2 is a rule of thumb for moderate R_L C.',
              'C が大きく負荷が軽いほど、出力はピーク √2·V2（1.41 V2）に近づきます。1.2 V2 は R_L C が適度なときの概算値です。',
              'C가 크고 부하가 가벼울수록 출력은 피크 √2·V2(1.41 V2)에 가까워집니다. 1.2 V2는 R_L C가 적당할 때의 공학 추정값입니다.',
            )}
          </p>
        </div>
      </div>

      {/* schematic + waveforms */}
      <div className="space-y-4 lg:col-span-8">
        <div className="lab-panel p-4 sm:p-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="eyebrow text-[10px]">{L('实时电路', 'Live circuit', 'リアルタイム回路', '실시간 회로')}</div>
              <h4 className="mt-0.5 font-display text-base font-bold">{caption}</h4>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {playing ? (
                <StatusPill tone="info">{L('动画演示中', 'Animating', 'アニメーション再生中', '애니메이션 재생 중')}</StatusPill>
              ) : (
                <StatusPill tone="neutral">{L('已暂停', 'Paused', '一時停止', '일시정지')}</StatusPill>
              )}
              {useC ? (
                <StatusPill tone="good">{L('电容滤波', 'Capacitor filter', 'コンデンサ平滑', '커패시터 평활')} {c} µF</StatusPill>
              ) : (
                <StatusPill tone="warn">{L('无滤波电容', 'No filter capacitor', '平滑コンデンサなし', '평활 커패시터 없음')}</StatusPill>
              )}
            </div>
          </div>
          <RectifierSchematic
            mode={mode}
            conducting={conducting}
            capDischarging={capDischarging}
            useC={useC}
            cUF={cUF}
            rl={rl}
            vo={curSample.vo}
            polarity={polarity}
          />
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-ink/60">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-1 w-4 rounded-full bg-signal" />
              {L('橙色：导通的二极管与供电电流', 'Orange: conducting diodes & source current', 'オレンジ：導通ダイオードと電源電流', '주황: 도통 다이오드와 전원 전류')}
            </span>
            {useC && (
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-1 w-4 rounded-full bg-current" />
                {L('青色点：电容向负载放电', 'Teal dots: capacitor discharging into load', '青い点：コンデンサから負荷へ放電', '청록 점: 커패시터가 부하로 방전')}
              </span>
            )}
          </div>
        </div>

        <div className="lab-panel p-4 sm:p-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="eyebrow text-[10px]">{L('波形', 'Waveforms', '波形', '파형')}</div>
              <h4 className="mt-0.5 font-display text-base font-bold">
                {L('输入与输出波形（2.5 个周期）', 'Input & output waveforms (2.5 cycles)', '入力・出力波形（2.5周期）', '입력·출력 파형 (2.5주기)')}
              </h4>
            </div>
            <div className="font-mono text-[11px] text-ink/55">
              v_s = {fmt(curSample.raw, 2)} V · v_o = {fmt(curSample.vo, 2)} V
            </div>
          </div>
          <RectWaveform sim={sim} phase={phase} />
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-ink/60">
            <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-ink/55" />{L('次级电压 v_s', 'Secondary voltage v_s', '二次側電圧 v_s', '2차 전압 v_s')}</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded-full bg-current" />{L('输出电压 v_o', 'Output voltage v_o', '出力電圧 v_o', '출력 전압 v_o')}</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-1 w-4 rounded-full bg-signal" />{L('二极管导通段', 'Diode conduction', 'ダイオード導通区間', '다이오드 도통 구간')}</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 border-t-2 border-dashed border-current" />{L('平均电压', 'Average voltage', '平均電圧', '평균 전압')}</span>
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-xl border border-ink/10 bg-white/60 px-3 py-2.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? L('暂停动画', 'Pause animation', 'アニメーションを一時停止', '애니메이션 일시정지') : L('播放动画', 'Play animation', 'アニメーションを再生', '애니메이션 재생')}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-paper-50 shadow-sm transition-transform hover:scale-105 active:scale-95"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
            </button>
            <div className="min-w-0 flex-1">
              <Slider
                label={L('时间游标', 'Time cursor', '時間カーソル', '시간 커서')}
                value={phase}
                min={0}
                max={SHOW_CYCLES - 0.01}
                step={0.01}
                unit="T"
                digits={2}
                color="teal"
                onChange={(v) => {
                  setPlaying(false);
                  setPhase(v);
                }}
                hint={L('拖动可逐段观察导通情况', 'drag to inspect conduction', 'ドラッグで導通を確認', '드래그하여 도통 확인')}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
          <Readout
            label={L('输出平均电压 V_o', 'Average output V_o', '出力平均電圧 V_o', '출력 평균전압 V_o')}
            value={fmt(sim.avg, 2)}
            unit="V"
            tone="teal"
            hint={`≈ ${fmt(sim.ratio, 2)} × V2`}
          />
          <Readout
            label={L('纹波电压 ΔV_pp', 'Ripple ΔV_pp', 'リップル電圧 ΔV_pp', '리플 전압 ΔV_pp')}
            value={fmt(sim.ripple, 2)}
            unit="V"
            tone="signal"
            hint={rippleHint}
          />
          <Readout
            label={L('负载电流 I_L', 'Load current I_L', '負荷電流 I_L', '부하 전류 I_L')}
            value={iLoadView.value}
            unit={iLoadView.unit}
            tone="ink"
            hint={`V_o / R_L = ${fmt(sim.avg, 2)} V / ${rl} Ω`}
          />
          <Readout
            label={L('二极管反向峰值电压 PIV', 'Diode PIV', 'ダイオード逆耐圧 PIV', '다이오드 PIV')}
            value={fmt(sim.piv, 2)}
            unit="V"
            tone="volt"
            hint={pivHint}
          />
        </div>

        <div className="rounded-2xl border border-ink/10 bg-white/65 px-4 py-3.5 text-[11.5px] leading-relaxed text-ink/65">
          <span className="font-semibold text-ink/80">{L('为什么半波的 PIV 更高？', 'Why is the PIV higher in a half-wave supply?', '半波で PIV が高くなる理由', '반파에서 PIV가 더 높은 이유')}</span>{' '}
          {L(
            '有滤波电容时，电容被充电到次级峰值 √2·V2 并保持。在 v_s 的负半周，二极管截止，其阳极电位为 −√2·V2，阴极被电容钳位在 +√2·V2，因此承受约 2√2·V2。桥式电路中，截止的两只二极管串联分担反向电压，每只仅承受 √2·V2。',
            'With a filter capacitor, C charges to the secondary peak √2·V2 and holds it. During the negative half-cycle the half-wave diode is off: its anode sits at −√2·V2 while its cathode is held at +√2·V2 by the capacitor, so it must withstand about 2√2·V2. In a bridge, two off diodes share the reverse voltage in series, so each sees only √2·V2.',
            '平滑コンデンサがあると、C は二次側ピーク √2·V2 まで充電され、その電圧を保持します。v_s の負半周期にダイオードはオフとなり、アノードは −√2·V2、カソードはコンデンサに +√2·V2 に保持されるため、約 2√2·V2 の逆電圧がかかります。ブリッジではオフの2本が直列に分担するため、各ダイオードは √2·V2 だけです。',
            '평활 커패시터가 있으면 C가 2차 피크 √2·V2까지 충전되어 전압을 유지합니다. v_s의 음의 반주기 동안 반파 다이오드는 꺼지고, 애노드는 −√2·V2, 캐소드는 커패시터에 의해 +√2·V2로 고정되어 약 2√2·V2의 역전압을 견뎌야 합니다. 브리지에서는 꺼진 두 다이오드가 직렬로 역전압을 나누므로 각각 √2·V2만 부담합니다.',
          )}
          {' '}
          {L(
            '选管时耐压应大于 PIV 并留 20–30% 裕量。',
            'Pick diodes rated above the PIV with a 20–30% safety margin.',
            'ダイオードの耐圧は PIV より 20–30% 余裕を持たせて選びます。',
            '다이오드 정격전압은 PIV보다 20–30% 여유를 두고 선택합니다.',
          )}
        </div>

        <div className="rounded-2xl border border-signal/25 bg-signal-soft/45 px-4 py-3.5 text-[11.5px] leading-relaxed text-ink/70">
          <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-signal-dark">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            {L('故障提示：二极管开路 / 短路', 'Fault note: open or shorted diode', '故障メモ：ダイオードの開放・短絡', '고장 참고: 다이오드 개방·단락')}
          </div>
          <ul className="space-y-1.5">
            <li className="flex gap-2">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal" />
              <span>
                <strong className="font-semibold text-ink/85">{L('二极管开路：', 'Open diode: ', 'ダイオード開放：', '다이오드 개방: ')}</strong>
                {mode === 'bridge'
                  ? L(
                      '桥式电路退化为半波整流，输出平均值约减半、纹波频率降为 f，带电容时纹波明显增大。',
                      'a bridge degenerates into half-wave rectification — average output roughly halves, ripple frequency drops to f, and ripple grows sharply with a filter capacitor.',
                      'ブリッジ回路は半波整流に劣化し、平均出力は約半分、リップル周波数は f に下がり、コンデンサ接続時はリップルが大きく増えます。',
                      '브리지 회로가 반파 정류로 퇴화해 평균 출력은 약 절반, 리플 주파수는 f로 떨어지며, 커패시터가 있으면 리플이 크게 증가합니다.',
                    )
                  : L(
                      '半波电路完全无输出（0 V），负载电流为零，电容也无法充电。',
                      'a half-wave circuit delivers no output at all (0 V), load current is zero, and the capacitor never charges.',
                      '半波回路は出力が完全にゼロ（0 V）になり、負荷電流も流れず、コンデンサも充電されません。',
                      '반파 회로는 출력이 전혀 없고(0 V) 부하 전류도 0이며 커패시터도 충전되지 않습니다.',
                    )}
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal" />
              <span>
                <strong className="font-semibold text-ink/85">{L('二极管短路：', 'Shorted diode: ', 'ダイオード短絡：', '다이오드 단락: ')}</strong>
                {mode === 'bridge'
                  ? L(
                      '每半个周期都有两只二极管把变压器次级直接短接，电流极大，会烧毁二极管或熔断保险丝，输出为零。',
                      'on every half-cycle two diodes short the transformer secondary. The huge current destroys the diodes or blows the fuse, and the output collapses to zero.',
                      '各半周期で2本のダイオードが二次側を直接短絡し、大電流でダイオードが焼損するかヒューズが溶断します。出力はゼロです。',
                      '매 반주기마다 두 다이오드가 2차측을 직접 단락해 거대한 전류가 흘러 다이오드가 타거나 퓨즈가 끊기며 출력은 0이 됩니다.',
                    )
                  : L(
                      '負半周也被导通，输出变成完整交流；电容被反向充电，滤波失效，负载可能因过压或反压损坏。',
                      'the negative half-cycle now passes too, so the output becomes the full AC waveform; the capacitor is reverse-charged, filtering is lost, and the load may be damaged by overvoltage or reverse polarity.',
                      '負半周期も導通して出力は全交流波形になり、コンデンサが逆充電されて平滑作用が失われ、負荷が過電圧や逆電圧で損傷する恐れがあります。',
                      '음의 반주기까지 통과해 출력이 전체 교류 파형이 되고, 커패시터가 역충전되어 평활 작용이 사라지며 부하가 과전압이나 역전압으로 손상될 수 있습니다.',
                    )}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ------------------------- rectifier schematic --------------------- */

function VDiode({ x, cy, on }: { x: number; cy: number; on: boolean }) {
  return (
    <g>
      {on && <circle cx={x} cy={cy} r={20} fill="#ee5b2b" opacity={0.18} className="dl-pulse" />}
      <polygon
        points={`${x - 11},${cy + 10} ${x + 11},${cy + 10} ${x},${cy - 10}`}
        fill={on ? '#ee5b2b' : '#fffdf8'}
        stroke={on ? '#c84016' : '#233746'}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <line x1={x - 11} y1={cy - 10} x2={x + 11} y2={cy - 10} stroke={on ? '#c84016' : '#233746'} strokeWidth={2.6} strokeLinecap="round" />
    </g>
  );
}

function CapSymbol({ x, topY, bottomY, highlight }: { x: number; topY: number; bottomY: number; highlight: boolean }) {
  const mid = (topY + bottomY) / 2;
  return (
    <g>
      <line x1={x} y1={topY} x2={x} y2={mid - 7} className="schematic-wire" />
      <line x1={x} y1={mid + 7} x2={x} y2={bottomY} className="schematic-wire" />
      <line x1={x - 16} y1={mid - 7} x2={x + 16} y2={mid - 7} stroke="#233746" strokeWidth={2.8} strokeLinecap="round" />
      <line x1={x - 16} y1={mid + 7} x2={x + 16} y2={mid + 7} stroke="#233746" strokeWidth={2.8} strokeLinecap="round" />
      <text x={x - 20} y={mid - 9} textAnchor="end" fontSize={11} fontWeight={700} fill="#c84016">+</text>
      <text x={x + 8} y={mid - 11} fontSize={10.5} fontWeight={700} fill={highlight ? '#0b7d79' : 'rgba(12,26,38,0.5)'} fontFamily="'JetBrains Mono Variable', monospace">C</text>
    </g>
  );
}

function ResistorBox({ x, y, w, h, label, value }: { x: number; y: number; w: number; h: number; label: string; value: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={2} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
      <line x1={x} y1={y + 6} x2={x} y2={y + h - 6} stroke="rgba(35,55,70,0.28)" strokeWidth={5} />
      <text x={x + w / 2} y={y - 9} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#233746" fontFamily="'JetBrains Mono Variable', monospace">
        {label}
      </text>
      <text x={x + w / 2} y={y + h + 15} textAnchor="middle" fontSize={10} fontWeight={600} fill="rgba(12,26,38,0.58)" fontFamily="'JetBrains Mono Variable', monospace">
        {value}
      </text>
    </g>
  );
}

function RectifierSchematic({
  mode,
  conducting,
  capDischarging,
  useC,
  cUF,
  rl,
  vo,
  polarity,
}: {
  mode: RectMode;
  conducting: string[];
  capDischarging: boolean;
  useC: boolean;
  cUF: number;
  rl: number;
  vo: number;
  polarity: 1 | -1;
}) {
  const L = useL();
  const isOn = (id: string) => conducting.includes(id);
  const outLabel = `v_o = ${fmt(vo, 2)} V`;

  if (mode === 'half') {
    const on = isOn('D1');
    return (
      <svg viewBox="0 0 460 250" className="h-auto w-full" role="img" aria-label={L('半波整流电路', 'Half-wave rectifier circuit', '半波整流回路', '반파 정류 회로')}>
        {/* wires */}
        <g className="schematic-wire">
          <path d="M58,110 V62 H156" />
          <path d="M180,62 H400" />
          <path d="M340,62 V200" />
          <path d="M58,154 V200 H400" />
          {useC && <path d="M262,62 V118 M262,146 V200" />}
        </g>

        {/* animated current */}
        {on && <FlowDots d="M58,62 H340 V200 H58" color="#ee5b2b" />}
        {useC && capDischarging && <FlowDots d="M262,125 V62 H340 V200 H262 V139" color="#0b7d79" duration={1.5} />}

        {/* AC secondary source */}
        <circle cx={58} cy={132} r={22} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
        <path d="M46,132 q6,-10 12,0 t12,0" fill="none" stroke="#0b7d79" strokeWidth={2} strokeLinecap="round" />
        <text x={58} y={170} textAnchor="middle" fontSize={10} fontWeight={700} fill="rgba(12,26,38,0.6)" fontFamily="'JetBrains Mono Variable', monospace">
          v_s
        </text>

        {/* diode D1 */}
        {on && <circle cx={168} cy={62} r={22} fill="#ee5b2b" opacity={0.16} className="dl-pulse" />}
        <polygon
          points="156,48 156,76 180,62"
          fill={on ? '#ee5b2b' : '#fffdf8'}
          stroke={on ? '#c84016' : '#233746'}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <line x1={180} y1={48} x2={180} y2={76} stroke={on ? '#c84016' : '#233746'} strokeWidth={2.6} strokeLinecap="round" />
        <text x={168} y={40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={on ? '#c84016' : '#4f6272'} fontFamily="'JetBrains Mono Variable', monospace">D1</text>

        {/* capacitor + load */}
        {useC && <CapSymbol x={262} topY={62} bottomY={200} highlight={capDischarging} />}
        <ResistorBox x={328} y={104} w={24} h={54} label="R_L" value={`${rl} Ω`} />

        {/* terminals */}
        <circle cx={400} cy={62} r={3.2} fill="#fffdf8" stroke="#233746" strokeWidth={1.6} />
        <circle cx={400} cy={200} r={3.2} fill="#fffdf8" stroke="#233746" strokeWidth={1.6} />
        <text x={412} y={66} fontSize={13} fontWeight={800} fill="#c84016">+</text>
        <text x={412} y={205} fontSize={13} fontWeight={800} fill="#2b4152">−</text>
        <text x={440} y={44} textAnchor="end" fontSize={11.5} fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
          {outLabel}
        </text>
        <text x={58} y={232} textAnchor="middle" fontSize={10} fontWeight={600} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
          {L('次级 · 有效值 V2', 'secondary · rms V2', '二次側 · 実効値 V2', '2차측 · 실효값 V2')}
        </text>
        <text x={168} y={214} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={on ? '#c84016' : 'rgba(12,26,38,0.45)'}>
          {on ? L('导通', 'ON', '導通', '도통') : L('截止', 'OFF', 'オフ', '차단')}
        </text>
      </svg>
    );
  }

  // bridge full-wave
  const pos = polarity > 0;
  const d1 = isOn('D1');
  const d2 = isOn('D2');
  const d3 = isOn('D3');
  const d4 = isOn('D4');
  const anyOn = d1 || d2 || d3 || d4;
  return (
    <svg viewBox="0 0 460 250" className="h-auto w-full" role="img" aria-label={L('桥式全波整流电路', 'Bridge full-wave rectifier circuit', 'ブリッジ全波整流回路', '브리지 전파 정류 회로')}>
      {/* wires */}
      <g className="schematic-wire">
        <path d="M96,54 H400" />
        <path d="M96,204 H400" />
        <path d="M96,132 V100 M96,86 V54" />
        <path d="M96,204 V166 M96,150 V132" />
        <path d="M212,132 V100 M212,86 V54" />
        <path d="M212,204 V166 M212,150 V132" />
        <path d="M96,132 H135 M173,132 H212" />
        <path d="M368,54 V204" />
        {useC && <path d="M284,54 V115 M284,143 V204" />}
      </g>

      {/* animated current */}
      {pos && d1 && d4 && <FlowDots d="M96,132 V54 H368 V204 H212 V132" color="#ee5b2b" />}
      {!pos && d3 && d2 && <FlowDots d="M212,132 V54 H368 V204 H96 V132" color="#ee5b2b" />}
      {useC && capDischarging && <FlowDots d="M284,122 V54 H368 V204 H284 V136" color="#0b7d79" duration={1.5} />}

      {/* AC secondary source between A and B */}
      <circle cx={154} cy={132} r={19} fill="#fffdf8" stroke="#233746" strokeWidth={2} />
      <path d="M143,132 q5.5,-9 11,0 t11,0" fill="none" stroke="#0b7d79" strokeWidth={2} strokeLinecap="round" />
      <circle cx={96} cy={132} r={3} className="schematic-node" />
      <circle cx={212} cy={132} r={3} className="schematic-node" />
      <text x={88} y={121} textAnchor="middle" fontSize={10} fontWeight={700} fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">A</text>
      <text x={222} y={121} textAnchor="middle" fontSize={10} fontWeight={700} fill="#4f6272" fontFamily="'JetBrains Mono Variable', monospace">B</text>
      <text x={pos ? 82 : 222} y={144} textAnchor={pos ? 'end' : 'start'} fontSize={13} fontWeight={800} fill="#c84016">+</text>
      <text x={pos ? 222 : 82} y={144} textAnchor={pos ? 'start' : 'end'} fontSize={13} fontWeight={800} fill="#2b4152">−</text>
      <text x={154} y={166} textAnchor="middle" fontSize={9.5} fontWeight={600} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
        {L('次级 v_s（有效值 V2）', 'secondary v_s (rms V2)', '二次側 v_s（実効値 V2）', '2차측 v_s (실효값 V2)')}
      </text>

      {/* diodes: all point upward */}
      <VDiode x={96} cy={93} on={d1} />
      <VDiode x={96} cy={168} on={d2} />
      <VDiode x={212} cy={93} on={d3} />
      <VDiode x={212} cy={168} on={d4} />
      <text x={80} y={97} textAnchor="end" fontSize={10.5} fontWeight={700} fill={d1 ? '#c84016' : '#4f6272'} fontFamily="'JetBrains Mono Variable', monospace">D1</text>
      <text x={80} y={172} textAnchor="end" fontSize={10.5} fontWeight={700} fill={d2 ? '#c84016' : '#4f6272'} fontFamily="'JetBrains Mono Variable', monospace">D2</text>
      <text x={228} y={97} fontSize={10.5} fontWeight={700} fill={d3 ? '#c84016' : '#4f6272'} fontFamily="'JetBrains Mono Variable', monospace">D3</text>
      <text x={228} y={172} fontSize={10.5} fontWeight={700} fill={d4 ? '#c84016' : '#4f6272'} fontFamily="'JetBrains Mono Variable', monospace">D4</text>

      {/* cap + load */}
      {useC ? (
        <>
          <CapSymbol x={284} topY={54} bottomY={204} highlight={capDischarging} />
          <text x={284} y={228} textAnchor="middle" fontSize={10} fontWeight={600} fill="rgba(12,26,38,0.58)" fontFamily="'JetBrains Mono Variable', monospace">
            C = {cUF} µF
          </text>
        </>
      ) : (
        <text x={284} y={132} textAnchor="middle" fontSize={9.5} fill="rgba(12,26,38,0.38)">
          C {L('断开', 'OFF', 'オフ', 'OFF')}
        </text>
      )}
      <ResistorBox x={356} y={104} w={24} h={54} label="R_L" value={`${rl} Ω`} />

      {/* terminals */}
      <circle cx={400} cy={54} r={3.2} fill="#fffdf8" stroke="#233746" strokeWidth={1.6} />
      <circle cx={400} cy={204} r={3.2} fill="#fffdf8" stroke="#233746" strokeWidth={1.6} />
      <text x={412} y={58} fontSize={13} fontWeight={800} fill="#c84016">+</text>
      <text x={412} y={209} fontSize={13} fontWeight={800} fill="#2b4152">−</text>
      <text x={442} y={34} textAnchor="end" fontSize={11.5} fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
        {outLabel}
      </text>
      <text x={84} y={230} textAnchor="start" fontSize={9.5} fontWeight={600} fill={anyOn ? '#c84016' : 'rgba(12,26,38,0.45)'}>
        {anyOn
          ? `${d1 && d4 ? 'D1·D4' : 'D2·D3'} ${L('导通', 'conducting', '導通', '도통')}`
          : useC
            ? L('二极管截止 · 电容放电', 'diodes off · C discharging', 'ダイオードオフ · C 放電', '다이오드 오프 · C 방전')
            : L('二极管截止', 'diodes off', 'ダイオードオフ', '다이오드 오프')}
      </text>
    </svg>
  );
}

/* -------------------------- waveform chart ------------------------- */

function RectWaveform({ sim, phase }: { sim: RectSim; phase: number }) {
  const L = useL();
  const uid = useId().replace(/:/g, '');
  const W = 560;
  const H = 340;
  const ML = 56;
  const MR = 16;
  const MT = 14;
  const PW = W - ML - MR;
  const inTop = 40;
  const inBot = 98;
  const inZero = (inTop + inBot) / 2;
  const inAmp = 26;
  const outTop = 124;
  const outBot = 286;
  const base = outBot;
  const Vp = sim.Vp;
  const samples = sim.samples;
  const n = samples.length;

  const xAt = (cyc: number) => ML + (cyc / SHOW_CYCLES) * PW;
  const yIn = (v: number) => inZero - (v / Vp) * inAmp;
  const yOut = (v: number) => outBot - (clamp(v, 0, Vp * 1.02) / Vp) * (outBot - outTop);

  // output area + stroke
  let area = `M${xAt(0).toFixed(2)},${outBot}`;
  let line = '';
  const onSegments: [number, number][][] = [];
  let current: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const cyc = i / SPC;
    const x = xAt(cyc);
    const y = yOut(samples[i].vo);
    line += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
    area += ` L${x.toFixed(2)},${y.toFixed(2)}`;
    if (samples[i].on) {
      current.push([x, y]);
    } else if (current.length) {
      if (current.length >= 2) onSegments.push(current);
      current = [];
    }
  }
  if (current.length >= 2) onSegments.push(current);
  area += ` L${xAt((n - 1) / SPC).toFixed(2)},${outBot} Z`;

  const onPaths = onSegments.map((seg) => pathOf(seg));

  // input curve (analytic)
  let inLine = '';
  const inN = 600;
  for (let i = 0; i <= inN; i++) {
    const cyc = (SHOW_CYCLES * i) / inN;
    const v = Vp * Math.sin(2 * Math.PI * cyc);
    inLine += `${i === 0 ? 'M' : 'L'}${xAt(cyc).toFixed(2)},${yIn(v).toFixed(2)}`;
  }

  const idx = clamp(Math.round(phase * SPC), 0, n - 1);
  const cyc = idx / SPC;
  const xCur = xAt(cyc);
  const rawCur = samples[idx].raw;
  const voCur = samples[idx].vo;
  const yInCur = yIn(rawCur);
  const yOutCur = yOut(voCur);
  const avgY = yOut(sim.avg);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={L('整流输入与输出波形', 'Rectifier input and output waveforms', '整流の入力・出力波形', '정류 입력·출력 파형')}>
      <defs>
        <linearGradient id={`rectFill-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b7d79" stopOpacity={0.26} />
          <stop offset="100%" stopColor="#0b7d79" stopOpacity={0.03} />
        </linearGradient>
        <clipPath id={`outClip-${uid}`}>
          <rect x={ML} y={outTop - 2} width={PW} height={outBot - outTop + 4} rx={8} />
        </clipPath>
        <clipPath id={`inClip-${uid}`}>
          <rect x={ML} y={inTop} width={PW} height={inBot - inTop} rx={8} />
        </clipPath>
      </defs>

      {/* pane backgrounds */}
      <rect x={ML} y={inTop} width={PW} height={inBot - inTop} rx={8} fill="#f7faf9" stroke="rgba(12,26,38,0.08)" />
      <rect x={ML} y={outTop} width={PW} height={outBot - outTop} rx={8} fill="#f6fbfa" stroke="rgba(12,26,38,0.08)" />

      {/* vertical grid */}
      {[0, 0.5, 1, 1.5, 2, 2.5].map((c) => (
        <g key={`g${c}`}>
          <line x1={xAt(c)} x2={xAt(c)} y1={inTop} y2={inBot} stroke="rgba(12,26,38,0.07)" strokeDasharray="2 4" />
          <line x1={xAt(c)} x2={xAt(c)} y1={outTop} y2={outBot} stroke="rgba(12,26,38,0.07)" strokeDasharray="2 4" />
        </g>
      ))}

      {/* zero lines */}
      <line x1={ML} x2={ML + PW} y1={inZero} y2={inZero} stroke="rgba(12,26,38,0.3)" strokeWidth={1} />
      <line x1={ML} x2={ML + PW} y1={outBot} y2={outBot} stroke="rgba(12,26,38,0.3)" strokeWidth={1} />

      {/* titles */}
      <text x={ML} y={inTop - 8} fontSize={10.5} fontWeight={700} fill="rgba(12,26,38,0.62)">
        {L('次级电压 v_s (V)', 'Secondary voltage v_s (V)', '二次側電圧 v_s (V)', '2차 전압 v_s (V)')}
      </text>
      <text x={ML} y={outTop - 9} fontSize={10.5} fontWeight={700} fill="rgba(12,26,38,0.62)">
        {L('输出电压 v_o (V)', 'Output voltage v_o (V)', '出力電圧 v_o (V)', '출력 전압 v_o (V)')}
      </text>

      {/* input curve */}
      <g clipPath={`url(#inClip-${uid})`}>
        <path d={inLine} fill="none" stroke="#48677d" strokeWidth={1.8} strokeLinejoin="round" />
      </g>

      {/* output area + curve + conduction overlay */}
      <g clipPath={`url(#outClip-${uid})`}>
        <path d={area} fill={`url(#rectFill-${uid})`} />
        <path d={line} fill="none" stroke="#0b7d79" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round" />
        {onPaths.map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#ee5b2b" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        ))}
      </g>

      {/* average line */}
      <line x1={ML} x2={ML + PW} y1={avgY} y2={avgY} stroke="#0b7d79" strokeWidth={1.4} strokeDasharray="5 4" opacity={0.85} />
      <rect x={ML + PW - 112} y={avgY - 17} width={108} height={15} rx={4} fill="#f6fbfa" opacity={0.9} />
      <text x={ML + PW - 8} y={avgY - 6} textAnchor="end" fontSize={9.5} fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
        {L('平均', 'avg', '平均', '평균')} {fmt(sim.avg, 2)} V
      </text>

      {/* y tick labels: input */}
      <text x={ML - 7} y={yIn(Vp) + 3} textAnchor="end" fontSize={9} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">+{fmt(Vp, 1)}</text>
      <text x={ML - 7} y={inZero + 3} textAnchor="end" fontSize={9} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">0</text>
      <text x={ML - 7} y={yIn(-Vp) + 3} textAnchor="end" fontSize={9} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">−{fmt(Vp, 1)}</text>
      {/* y tick labels: output */}
      <text x={ML - 7} y={yOut(Vp) + 3} textAnchor="end" fontSize={9} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">{fmt(Vp, 1)}</text>
      <text x={ML - 7} y={yOut(Vp / 2) + 3} textAnchor="end" fontSize={9} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">{fmt(Vp / 2, 1)}</text>
      <text x={ML - 7} y={outBot + 3} textAnchor="end" fontSize={9} fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">0</text>

      {/* x ticks */}
      {[0, 0.5, 1, 1.5, 2, 2.5].map((c) => (
        <g key={`xt${c}`}>
          <line x1={xAt(c)} x2={xAt(c)} y1={outBot} y2={outBot + 4} stroke="rgba(12,26,38,0.45)" />
          <text x={xAt(c)} y={outBot + 17} textAnchor="middle" fontSize={9.5} fill="rgba(12,26,38,0.58)" fontFamily="'JetBrains Mono Variable', monospace">
            {c === 0 ? '0' : `${c.toFixed(1)}T`}
          </text>
        </g>
      ))}
      <text x={ML + PW / 2} y={H - 8} textAnchor="middle" fontSize={10} fontWeight={600} fill="rgba(12,26,38,0.6)">
        {L('时间 t（周期 T = 1/f）', 'Time t (period T = 1/f)', '時間 t（周期 T = 1/f）', '시간 t (주기 T = 1/f)')}
      </text>

      {/* cursor */}
      <line x1={xCur} x2={xCur} y1={inTop} y2={outBot} stroke="#0c1a26" strokeWidth={1} strokeDasharray="3 3" opacity={0.55} />
      <circle cx={xCur} cy={yInCur} r={4} fill="#48677d" stroke="#fffdf8" strokeWidth={2} />
      <circle cx={xCur} cy={yOutCur} r={4.6} fill="#ee5b2b" stroke="#fffdf8" strokeWidth={2} />
    </svg>
  );
}

/* ------------------------------ root ------------------------------- */

export function DiodeLab({ config }: LabProps) {
  const L = useL();
  const [tab, setTab] = useState<'pn' | 'rect'>(() => (config?.tab === 'rect' || typeof config?.mode === 'string' ? 'rect' : 'pn'));

  const tabs: { id: 'pn' | 'rect'; index: string; label: string }[] = [
    { id: 'pn', index: '01', label: L('PN结与伏安特性', 'PN junction & I–V curve', 'PN接合とV–I特性', 'PN 접합과 V–I 특성') },
    { id: 'rect', index: '02', label: L('整流电路', 'Rectifier circuits', '整流回路', '정류 회로') },
  ];

  return (
    <div className="space-y-4">
      <style>{FLOW_CSS}</style>
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-ink/10 bg-white/60 p-1.5" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'flex items-center gap-2 rounded-xl px-3.5 py-2 text-left text-xs font-semibold transition-all sm:text-[13px]',
                tab === t.id ? 'bg-ink text-paper-50 shadow-sm' : 'text-ink/60 hover:bg-ink/5 hover:text-ink',
              )}
            >
              <span className={cn('font-mono text-[10px] font-bold', tab === t.id ? 'text-signal-light' : 'text-ink/35')}>{t.index}</span>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      {tab === 'pn' ? <PNTTab /> : <RectTab config={config} />}
    </div>
  );
}

export default DiodeLab;
