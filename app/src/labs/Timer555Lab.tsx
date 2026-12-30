import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Pause, Play, RotateCcw, Timer, Zap } from 'lucide-react';
import type { LabProps } from './types';
import { LabFrame, Readout, Segmented, Slider } from '../components/lab/ui';
import { Plot, type PlotMarker } from '../components/lab/Plot';
import { useL } from '../i18n/LanguageContext';
import { cn } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* Timer555Lab — astable / monostable / Schmitt trigger modes.         */
/* VCC default 5 V (4.5–15 V), NE555 block + external hookup SVG.      */
/* ------------------------------------------------------------------ */

type Mode = 'astable' | 'monostable' | 'schmitt';
type Wave = 'sine' | 'tri';
type Flow = 'charge' | 'discharge' | null;

const INK = '#0c1a26';
const WIRE = '#233746';
const SIG = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const AMBER = '#e8a520';
const PAPER = '#fffdf8';
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace";

/** E6 capacitor series from 0.01 µF to 100 µF. */
const CAP_VALUES = [
  0.01, 0.015, 0.022, 0.033, 0.047, 0.068, 0.1, 0.15, 0.22, 0.33, 0.47, 0.68, 1, 1.5, 2.2, 3.3, 4.7, 6.8,
  10, 15, 22, 33, 47, 68, 100,
];
const CAP_DEFAULT = 18; // 10 µF

function fmtSig(v: number, digits = 3): string {
  if (!Number.isFinite(v) || v === 0) return '0';
  if (Math.abs(v) >= 10000) return v.toLocaleString(undefined, { maximumFractionDigits: 0 });
  return String(Number(v.toPrecision(digits)));
}

function fmtTime(s: number): string {
  if (s >= 1) return `${fmtSig(s)} s`;
  if (s >= 1e-3) return `${fmtSig(s * 1e3)} ms`;
  return `${fmtSig(s * 1e6)} µs`;
}

function fmtFreq(hz: number): string {
  if (hz >= 1e6) return `${fmtSig(hz / 1e6)} MHz`;
  if (hz >= 1e3) return `${fmtSig(hz / 1e3)} kHz`;
  return `${fmtSig(hz)} Hz`;
}

function clampNum(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

/* ----------------------------- waveforms ---------------------------- */

/** Capacitor voltage (V) of the astable at x periods (0 ≤ x ≤ 2). */
function capAt(x: number, vcc: number, duty: number): number {
  const p = x - Math.floor(x);
  if (p < duty) {
    // charges from VCC/3 toward VCC (via RA + RB) — reaches 2VCC/3 at p = duty
    return vcc - ((2 * vcc) / 3) * Math.exp((-p * Math.LN2) / duty);
  }
  // discharges from 2VCC/3 toward 0 (via RB) — reaches VCC/3 at p = 1
  const u = p - duty;
  return ((2 * vcc) / 3) * Math.exp((-u * Math.LN2) / (1 - duty));
}

function astableCapTrace(vcc: number, duty: number): [number, number][] {
  const pts: [number, number][] = [];
  for (let n = 0; n < 2; n++) {
    const hi = Math.max(8, Math.round(70 * duty));
    const lo = Math.max(8, Math.round(70 * (1 - duty)));
    for (let i = 0; i <= hi; i++) {
      const p = (duty * i) / hi;
      pts.push([n + p, capAt(n + p, vcc, duty)]);
    }
    for (let i = 1; i <= lo; i++) {
      const p = duty + ((1 - duty) * i) / lo;
      pts.push([n + p, capAt(n + p, vcc, duty)]);
    }
  }
  return pts;
}

function astableOutTrace(vcc: number, duty: number): [number, number][] {
  const pts: [number, number][] = [];
  for (let n = 0; n < 2; n++) {
    pts.push([n, vcc], [n + duty, vcc], [n + duty, 0], [n + 1, 0]);
  }
  return pts;
}

function waveValue(wave: Wave, x: number): number {
  const f = x - Math.floor(x);
  if (wave === 'sine') return Math.sin(2 * Math.PI * f);
  if (f < 0.25) return 4 * f;
  if (f < 0.75) return 2 - 4 * f;
  return 4 * f - 4;
}

function schmittInput(amp: number, vcc: number, wave: Wave, x: number): number {
  return clampNum(vcc / 2 + amp * waveValue(wave, x), 0, vcc);
}

function schmittTrace(amp: number, vcc: number, wave: Wave) {
  const N = 480;
  let state = 1;
  let prev = vcc;
  let switched = false;
  const vin: [number, number][] = [];
  const vout: [number, number][] = [];
  for (let i = 0; i <= N; i++) {
    const x = (2 * i) / N;
    const v = schmittInput(amp, vcc, wave, x);
    if (v >= (2 * vcc) / 3) state = 1;
    else if (v <= vcc / 3) state = 0;
    const y = state ? vcc : 0;
    vin.push([x, v]);
    if (i > 0 && y !== prev) {
      vout.push([x, prev]);
      switched = true;
    }
    vout.push([x, y]);
    prev = y;
  }
  return { vin, vout, switched };
}

function schmittOutAt(amp: number, vcc: number, wave: Wave, xEnd: number): number {
  const steps = Math.max(2, Math.round((xEnd / 2) * 480));
  let state = 1;
  for (let i = 0; i <= steps; i++) {
    const x = (xEnd * i) / steps;
    const v = schmittInput(amp, vcc, wave, x);
    if (v >= (2 * vcc) / 3) state = 1;
    else if (v <= vcc / 3) state = 0;
  }
  return state;
}

/* ----------------------------- controls ----------------------------- */

function CapSlider({ label, index, onChange }: { label: ReactNode; index: number; onChange: (i: number) => void }) {
  return (
    <label className="block select-none">
      <span className="lab-control-label mb-2">
        <span>{label}</span>
        <span className="lab-value">
          {CAP_VALUES[index]}
          <span className="ml-0.5 opacity-70">µF</span>
        </span>
      </span>
      <input
        type="range"
        min={0}
        max={CAP_VALUES.length - 1}
        step={1}
        value={index}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={typeof label === 'string' ? label : 'C'}
      />
      <span className="mt-1 flex justify-between font-mono text-[10px] text-ink/40">
        <span>0.01 µF</span>
        <span>E6</span>
        <span>100 µF</span>
      </span>
    </label>
  );
}

/* ----------------------------- schematic ---------------------------- */

function T({
  x,
  y,
  children,
  size = 8,
  fill = '#48677d',
  anchor = 'start',
  weight = 600,
  halo = false,
  spacing,
  sans = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  halo?: boolean;
  spacing?: string;
  sans?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      fontWeight={weight}
      fontFamily={sans ? "'Space Grotesk Variable', sans-serif" : MONO}
      letterSpacing={spacing}
      paintOrder={halo ? 'stroke' : undefined}
      stroke={halo ? PAPER : undefined}
      strokeWidth={halo ? 3 : undefined}
    >
      {children}
    </text>
  );
}

function W({
  d,
  color = WIRE,
  width = 2,
  dash,
}: {
  d: string;
  color?: string;
  width?: number;
  dash?: string;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
    />
  );
}

function Dot({ x, y, color = WIRE }: { x: number; y: number; color?: string }) {
  return <circle cx={x} cy={y} r={3.2} fill={color} />;
}

const PINS: [number, number, number][] = [
  [260, 58, 4],
  [260, 86, 7],
  [260, 136, 6],
  [260, 218, 2],
  [640, 128, 5],
  [640, 190, 3],
  [548, 36, 8],
  [360, 316, 1],
];

interface SchProps {
  mode: Mode;
  vcc: number;
  ra: number;
  rb: number;
  ca: number;
  rm: number;
  cm: number;
  flow: Flow;
  outHigh: boolean;
  dischOn: boolean;
}

function Schematic555({ mode, vcc, ra, rb, ca, rm, cm, flow, outHigh, dischOn }: SchProps) {
  return (
    <svg viewBox="0 0 720 400" className="h-auto w-full" role="img" aria-label="NE555 timer schematic">
      <rect x="0" y="0" width="720" height="400" rx="16" fill={PAPER} />

      {/* supply rails */}
      <W d="M36,16 H700" color={SIG} width={2.4} />
      <W d="M36,356 H700" color={WIRE} width={2.4} />
      <W d="M692,356 v4 M684,360 h16 M687,364 h10 M690,368 h4" width={1.6} />
      <T x={36} y={10.5} size={8.5} fill="#c84016" weight={700}>
        VCC = {vcc.toFixed(1)} V
      </T>
      <T x={36} y={372} size={8.5} fill="#48677d" weight={700}>
        GND
      </T>

      {/* ------------- external circuit: astable ------------- */}
      {mode === 'astable' && (
        <g>
          <W d="M100,16 V36" color={SIG} width={2.2} />
          <rect x="90" y="36" width="20" height="30" rx="3" fill="#ffffff" stroke={WIRE} strokeWidth={2} />
          <T x={82} y={48} anchor="end" size={8.5} fill={INK} weight={700}>
            RA
          </T>
          <T x={82} y={60} anchor="end" size={7.5}>
            {ra} kΩ
          </T>
          <W d="M100,66 V108" />
          <Dot x={100} y={96} />
          <W d="M100,96 H212 V86 H251" />
          <rect x="90" y="108" width="20" height="30" rx="3" fill="#ffffff" stroke={WIRE} strokeWidth={2} />
          <T x={82} y={120} anchor="end" size={8.5} fill={INK} weight={700}>
            RB
          </T>
          <T x={82} y={132} anchor="end" size={7.5}>
            {rb} kΩ
          </T>
          <W d="M100,138 V248" />
          <Dot x={100} y={160} />
          <W d="M100,160 H228 V136 H251" />
          <Dot x={100} y={218} />
          <W d="M100,218 H251" />
          <W d="M80,248 H120 M80,256 H120" width={2.6} />
          <W d="M100,256 V356" />
          <Dot x={100} y={356} />
          <T x={129} y={246} size={8.5} fill={INK} weight={700}>
            C
          </T>
          <T x={129} y={259} size={7.5}>
            {ca} µF
          </T>
          <W d="M251,58 H196 V16" />
          <Dot x={196} y={16} color={SIG} />
        </g>
      )}

      {/* ------------- external circuit: monostable ------------- */}
      {mode === 'monostable' && (
        <g>
          <W d="M100,16 V36" color={SIG} width={2.2} />
          <rect x="90" y="36" width="20" height="30" rx="3" fill="#ffffff" stroke={WIRE} strokeWidth={2} />
          <T x={82} y={48} anchor="end" size={8.5} fill={INK} weight={700}>
            R
          </T>
          <T x={82} y={60} anchor="end" size={7.5}>
            {rm} kΩ
          </T>
          <W d="M100,66 V248" />
          <Dot x={100} y={100} />
          <W d="M100,100 H212 V86 H251" />
          <Dot x={100} y={136} />
          <W d="M100,136 H251" />
          <W d="M80,248 H120 M80,256 H120" width={2.6} />
          <W d="M100,256 V356" />
          <Dot x={100} y={356} />
          <T x={74} y={246} anchor="end" size={8.5} fill={INK} weight={700}>
            C
          </T>
          <T x={74} y={259} anchor="end" size={7.5}>
            {cm} µF
          </T>
          <W d="M251,58 H196 V16" />
          <Dot x={196} y={16} color={SIG} />
          {/* trigger input */}
          <W d="M251,218 H170" />
          <circle cx="165" cy="218" r="5" fill={PAPER} stroke={SIG} strokeWidth={2} />
          <T x={161} y={206} anchor="middle" size={8} fill="#c84016" weight={700}>
            TRIG ↓
          </T>
        </g>
      )}

      {/* ------------- external circuit: Schmitt trigger ------------- */}
      {mode === 'schmitt' && (
        <g>
          <circle cx="112" cy="170" r="18" fill="#ffffff" stroke={WIRE} strokeWidth={2} />
          <path d="M99,170 q6.5,-11 13,0 t13,0" fill="none" stroke={TEAL} strokeWidth={2} strokeLinecap="round" />
          <T x={112} y={144} anchor="middle" size={9} fill={INK} weight={700}>
            vI
          </T>
          <W d="M130,170 H208" />
          <Dot x={208} y={170} />
          <W d="M251,136 H208 V218 H251" />
          <W d="M251,58 H196 V16" />
          <Dot x={196} y={16} color={SIG} />
          <T x={208} y={186} anchor="middle" size={6.5} fill="#69879d" halo>
            2 = 6
          </T>
        </g>
      )}

      {/* ------------- common right-side hookup (CONT + OUT) ------------- */}
      <W d="M649,128 H680 V228" />
      <W d="M663,228 H697 M663,236 H697" width={2.6} />
      <W d="M680,236 V356" />
      <Dot x={680} y={356} />
      <T x={668} y={252} anchor="end" size={7.5}>
        10 nF
      </T>
      <W d="M649,190 H661" />
      <circle cx="667" cy="190" r="5" fill={PAPER} stroke={outHigh ? SIG : WIRE} strokeWidth={2} />
      <T x={667} y={177} anchor="middle" size={8.5} fill={outHigh ? '#c84016' : '#48677d'} weight={700}>
        vo
      </T>

      {/* ------------- IC supply pins ------------- */}
      <W d="M548,27 V16" color={SIG} width={2.2} />
      <Dot x={548} y={16} color={SIG} />
      <W d="M360,325 V356" />
      <Dot x={360} y={356} />

      {/* ------------- animated current-flow overlays ------------- */}
      {flow === 'charge' && (
        <path className="schematic-wire-flow" d="M100,20 V246" stroke={TEAL} style={{ stroke: TEAL }} />
      )}
      {flow === 'discharge' && mode === 'astable' && (
        <path className="schematic-wire-flow" d="M100,246 V96 H212 V86 H251" style={{ stroke: SIG }} />
      )}
      {flow === 'discharge' && mode === 'monostable' && (
        <path className="schematic-wire-flow" d="M100,246 V100 H212 V86 H251" style={{ stroke: SIG }} />
      )}
      {outHigh && <path className="schematic-wire-flow" d="M649,190 H660" style={{ stroke: LOGIC }} />}

      {/* ------------- NE555 internal block ------------- */}
      <g>
        <rect x="260" y="36" width="380" height="280" rx="18" fill={PAPER} stroke={INK} strokeWidth={2.2} />
        <text x="274" y="299" fontSize="14" fontWeight={700} fill={INK} fontFamily="'Space Grotesk Variable', sans-serif">
          NE555
        </text>
        <text x="274" y="309.5" fontSize="6" fill="#69879d" fontFamily={MONO} letterSpacing="0.16em">
          TIMER IC · BLOCK
        </text>

        {/* internal wiring */}
        <W d="M269,58 H410 V150" color="#69879d" width={1.6} />
        <W d="M382,150 V116 H328 V100" color="#69879d" width={1.6} />
        <W d="M269,86 H300" color="#69879d" width={1.6} />
        <T x={386} y={128} size={6} fill="#69879d" weight={700}>
          Q̄
        </T>

        {/* discharge switch */}
        <rect
          x="300"
          y="72"
          width="56"
          height="28"
          rx="6"
          fill={dischOn ? '#fde6dc' : '#ffffff'}
          stroke={dischOn ? SIG : '#69879d'}
          strokeWidth={dischOn ? 1.8 : 1.4}
        />
        <text
          x="328"
          y="86.5"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="7.5"
          fontWeight={700}
          fill={dischOn ? '#c84016' : '#48677d'}
          fontFamily={MONO}
        >
          DISCH
        </text>

        {/* comparator A — threshold (pin 6 vs 2/3 VCC) */}
        <path d="M292,110 L292,162 L336,136 Z" fill="#ffffff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        <text x="298.5" y="130" fontSize="8.5" fill="#48677d" fontFamily={MONO}>
          +
        </text>
        <text x="298.5" y="153" fontSize="9" fill="#48677d" fontFamily={MONO}>
          −
        </text>
        <W d="M269,136 H280 V125 H292" color="#48677d" width={1.6} />
        <W d="M292,148 H284" color="#c84016" width={1.6} />
        <T x={284} y={161} anchor="end" size={5.8} fill="#c84016" weight={700}>
          2/3 VCC
        </T>
        <W d="M336,136 H350 V172 H366" color="#48677d" width={1.6} />

        {/* comparator B — trigger (pin 2 vs 1/3 VCC) */}
        <path d="M292,192 L292,244 L336,218 Z" fill="#ffffff" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        <text x="298.5" y="212" fontSize="9" fill="#48677d" fontFamily={MONO}>
          −
        </text>
        <text x="298.5" y="236" fontSize="8.5" fill="#48677d" fontFamily={MONO}>
          +
        </text>
        <W d="M269,218 H280 V207 H292" color="#48677d" width={1.6} />
        <W d="M292,230 H284" color={TEAL} width={1.6} />
        <T x={284} y={243} anchor="end" size={5.8} fill="#075b58" weight={700}>
          1/3 VCC
        </T>
        <W d="M336,218 H350 V212 H366" color="#48677d" width={1.6} />

        {/* flip-flop */}
        <rect x="366" y="150" width="66" height="88" rx="8" fill="#eef2fd" stroke={LOGIC} strokeWidth={1.8} />
        <text
          x="399"
          y="192"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="13"
          fontWeight={700}
          fill="#273b9e"
          fontFamily="'Space Grotesk Variable', sans-serif"
        >
          FF
        </text>
        <T x={372} y={181} size={6.5} fill="#48677d" weight={700}>
          R
        </T>
        <T x={372} y={221} size={6.5} fill="#48677d" weight={700}>
          S
        </T>
        <T x={426} y={181} size={6.5} fill="#48677d" weight={700} anchor="end">
          Q
        </T>

        {/* output driver */}
        <W d="M432,172 H460" color="#48677d" width={1.6} />
        <rect
          x="460"
          y="152"
          width="56"
          height="40"
          rx="8"
          fill={outHigh ? '#e3e8fc' : '#ffffff'}
          stroke={outHigh ? LOGIC : '#69879d'}
          strokeWidth={outHigh ? 1.8 : 1.4}
        />
        <text
          x="488"
          y="172.5"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="8.5"
          fontWeight={700}
          fill={outHigh ? '#273b9e' : '#48677d'}
          fontFamily={MONO}
        >
          OUT
        </text>
        <W d="M488,192 V298 H616 V190 H631" color="#48677d" width={1.6} />

        {/* 3 × 5 kΩ divider */}
        <W d="M548,45 V72" color="#48677d" width={1.6} />
        <rect x="541" y="72" width="14" height="34" rx="3" fill="#ffffff" stroke={INK} strokeWidth={1.5} />
        <W d="M548,106 V138" color="#48677d" width={1.6} />
        <rect x="541" y="138" width="14" height="34" rx="3" fill="#ffffff" stroke={INK} strokeWidth={1.5} />
        <W d="M548,172 V202" color="#48677d" width={1.6} />
        <rect x="541" y="202" width="14" height="34" rx="3" fill="#ffffff" stroke={INK} strokeWidth={1.5} />
        <W d="M548,236 V258" color="#48677d" width={1.6} />
        <W d="M539,258 H557 M542,262.5 H554 M545.5,267 H550.5" color="#48677d" width={1.6} />
        <T x={535} y={93} anchor="end" size={7} fill={INK} weight={700}>
          5k
        </T>
        <T x={535} y={159} anchor="end" size={7} fill={INK} weight={700}>
          5k
        </T>
        <T x={535} y={223} anchor="end" size={7} fill={INK} weight={700}>
          5k
        </T>
        <circle cx="548" cy="128" r="2.6" fill={SIG} />
        <W d="M548,128 H631" color={SIG} width={1.6} />
        <T x={566} y={121} size={6.5} fill="#c84016" weight={700}>
          2/3 VCC
        </T>
        <circle cx="548" cy="188" r="2.6" fill={TEAL} />
        <T x={559} y={181} size={6.5} fill="#075b58" weight={700}>
          1/3 VCC
        </T>
        <T x={562} y={266} size={6} fill="#69879d" weight={700}>
          GND
        </T>
      </g>

      {/* ------------- pins ------------- */}
      {PINS.map(([x, y, n]) => (
        <g key={n}>
          <circle cx={x} cy={y} r={9} fill={INK} />
          <text
            x={x}
            y={y + 0.5}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={8.5}
            fontWeight={700}
            fill="#fbf9f4"
            fontFamily={MONO}
          >
            {n}
          </text>
        </g>
      ))}
      <T x={246} y={51} anchor="end" size={7.5} fill="#48677d" weight={700} halo>
        RESET
      </T>
      <T x={246} y={79} anchor="end" size={7.5} fill="#48677d" weight={700} halo>
        DISCH
      </T>
      <T x={246} y={129} anchor="end" size={7.5} fill="#48677d" weight={700} halo>
        THRES
      </T>
      <T x={246} y={211} anchor="end" size={7.5} fill="#48677d" weight={700} halo>
        TRIG
      </T>
      <T x={654} y={120} anchor="start" size={7.5} fill="#48677d" weight={700} halo>
        CONT
      </T>
      <T x={654} y={206} anchor="start" size={7.5} fill="#48677d" weight={700} halo>
        OUT
      </T>
      <T x={539} y={27} anchor="end" size={7.5} fill="#48677d" weight={700} halo>
        VCC
      </T>
      <T x={352} y={342} anchor="end" size={7.5} fill="#48677d" weight={700} halo>
        GND
      </T>
    </svg>
  );
}

/* ----------------------------- main lab ----------------------------- */

export function Timer555Lab(_props: LabProps) {
  const L = useL();
  const [mode, setMode] = useState<Mode>('astable');
  const [vcc, setVcc] = useState(5);

  // astable
  const [ra, setRa] = useState(10);
  const [rb, setRb] = useState(10);
  const [ci, setCi] = useState(CAP_DEFAULT);

  // monostable
  const [rm, setRm] = useState(10);
  const [cmi, setCmi] = useState(CAP_DEFAULT);
  const [monoState, setMonoState] = useState<'idle' | 'timing' | 'discharge'>('idle');
  const [monoProg, setMonoProg] = useState(0);

  // Schmitt trigger
  const [amp, setAmp] = useState(2.5);
  const [wave, setWave] = useState<Wave>('sine');

  // sweep animation
  const [phase, setPhase] = useState(0);
  const [animA, setAnimA] = useState(true);
  const [animS, setAnimS] = useState(true);

  const ca = CAP_VALUES[ci];
  const cm = CAP_VALUES[cmi];

  const animRunning = (mode === 'astable' && animA) || (mode === 'schmitt' && animS);
  useEffect(() => {
    if (!animRunning) return;
    let raf = 0;
    let last = performance.now();
    const cycleMs = mode === 'astable' ? 1500 : 1600;
    const step = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      setPhase((p) => (p + dt / cycleMs) % 2);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [animRunning, mode]);

  // monostable one-shot animation
  useEffect(() => {
    if (monoState === 'idle') return;
    let raf = 0;
    const t0 = performance.now();
    const dur = monoState === 'timing' ? 2200 : 650;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      setMonoProg(p);
      if (p >= 1) {
        if (monoState === 'timing') {
          setMonoState('discharge');
        } else {
          setMonoState('idle');
          setMonoProg(0);
        }
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [monoState]);

  const trigger = () => {
    if (monoState === 'timing') return;
    setMonoProg(0);
    setMonoState('timing');
  };

  /* ---------- astable math ---------- */
  const ast = useMemo(() => {
    const th = Math.LN2 * (ra + rb) * ca * 1e-3; // s (kΩ · µF = ms)
    const tl = Math.LN2 * rb * ca * 1e-3;
    const T = th + tl;
    return {
      th,
      tl,
      T,
      f: 1 / T,
      duty: (ra + rb) / (ra + 2 * rb),
    };
  }, [ra, rb, ca]);

  const capTrace = useMemo(() => astableCapTrace(vcc, ast.duty), [vcc, ast.duty]);
  const outTrace = useMemo(() => astableOutTrace(vcc, ast.duty), [vcc, ast.duty]);

  const sweep = phase; // 0 → 2 periods
  const astFrac = sweep % 1;
  const astHigh = astFrac < ast.duty;
  const capNow = capAt(sweep, vcc, ast.duty);

  /* ---------- monostable math ---------- */
  const mtw = Math.log(3) * rm * cm * 1e-3; // s
  const mTau = rm * cm * 1e-3;
  const monoHigh = monoState === 'timing';
  const monoVc =
    monoState === 'timing'
      ? vcc * (1 - Math.exp(-monoProg * Math.log(3)))
      : monoState === 'discharge'
        ? ((2 * vcc) / 3) * Math.exp(-5 * monoProg)
        : 0;

  const monoTraces = useMemo(() => {
    const vc: [number, number][] = [];
    for (let i = 0; i <= 90; i++) {
      const x = i / 90;
      vc.push([x, vcc * (1 - Math.exp(-x * Math.log(3)))]);
    }
    for (let i = 1; i <= 40; i++) {
      const x = 1 + (0.5 * i) / 40;
      vc.push([x, ((2 * vcc) / 3) * Math.exp((-5 * (x - 1)) / 0.5)]);
    }
    for (let i = 1; i <= 24; i++) {
      const x = 1.5 + (0.7 * i) / 24;
      vc.push([x, 0]);
    }
    const vo: [number, number][] = [
      [0, 0],
      [0.02, 0],
      [0.02, vcc],
      [1, vcc],
      [1, 0],
      [2.2, 0],
    ];
    const tr: [number, number][] = [
      [0, vcc],
      [0.015, vcc],
      [0.015, 0],
      [0.075, 0],
      [0.075, vcc],
      [2.2, vcc],
    ];
    return { vc, vo, tr };
  }, [vcc]);

  const monoMarkers: PlotMarker[] = [];
  if (monoState === 'timing') {
    monoMarkers.push(
      { x: monoProg, y: monoVc, color: TEAL, ring: true, r: 4 },
      { x: monoProg, y: vcc, color: SIG, ring: true, r: 4 },
    );
  } else if (monoState === 'discharge') {
    const xm = 1 + 0.5 * monoProg;
    monoMarkers.push(
      { x: xm, y: monoVc, color: TEAL, ring: true, r: 4 },
      { x: xm, y: 0, color: SIG, ring: true, r: 4 },
    );
  }

  /* ---------- Schmitt math ---------- */
  const sch = useMemo(() => schmittTrace(amp, vcc, wave), [amp, vcc, wave]);
  const vINow = schmittInput(amp, vcc, wave, sweep);
  const schOutHigh = schmittOutAt(amp, vcc, wave, sweep) === 1;
  const ampMin = vcc / 6;
  const canSwitch = amp + 1e-9 >= ampMin;

  /* ---------- shared display helpers ---------- */
  const yLo = -0.06 * vcc;
  const yHi = 1.1 * vcc;
  const yTicks = [0, Number((vcc / 3).toFixed(2)), Number(((2 * vcc) / 3).toFixed(2)), Number(vcc.toFixed(2))];
  const thresholds = [
    { value: (2 * vcc) / 3, color: SIG, label: `2/3 VCC = ${((2 * vcc) / 3).toFixed(2)} V` },
    { value: vcc / 3, color: TEAL, label: `1/3 VCC = ${(vcc / 3).toFixed(2)} V` },
  ];
  const timeAxis = L('时间 t / T（周期）', 'Time t / T (periods)', '時間 t / T（周期）', '시간 t / T (주기)');

  const outHigh =
    mode === 'astable' ? astHigh : mode === 'monostable' ? monoHigh : schOutHigh;
  const dischOn =
    mode === 'astable' ? !astHigh : mode === 'monostable' ? monoState !== 'timing' : false;
  const flow: Flow =
    mode === 'astable'
      ? astHigh
        ? 'charge'
        : 'discharge'
      : mode === 'monostable'
        ? monoState === 'timing'
          ? 'charge'
          : monoState === 'discharge'
            ? 'discharge'
            : null
        : null;

  const reset = () => {
    setVcc(5);
    setRa(10);
    setRb(10);
    setCi(CAP_DEFAULT);
    setRm(10);
    setCmi(CAP_DEFAULT);
    setAmp(2.5);
    setWave('sine');
    setPhase(0);
    setAnimA(true);
    setAnimS(true);
    setMonoState('idle');
    setMonoProg(0);
  };

  /* ---------- localized copy ---------- */
  const modeTabs: { value: Mode; label: string }[] = [
    {
      value: 'astable',
      label: L('多谐振荡器', 'Astable', '無安定マルチ', '비안정 멀티'),
    },
    {
      value: 'monostable',
      label: L('单稳态', 'Monostable', '単安定マルチ', '단안정 멀티'),
    },
    {
      value: 'schmitt',
      label: L('施密特触发器', 'Schmitt Trigger', 'シュミットトリガ', '슈미트 트리거'),
    },
  ];

  const schTitle =
    mode === 'astable'
      ? L(
          '多谐振荡器：RA、RB 与 C 决定充放电节奏，2、6 脚检测电容电压，7 脚放电',
          'Astable: RA, RB and C pace the charge / discharge; pins 6 & 2 sense the cap, pin 7 discharges it',
          '無安定：RA・RB・C が充放電のリズムを決め、6・2 番ピンが電圧を検出、7 番ピンが放電',
          '비안정: RA, RB, C가 충방전 리듬을 정하고 6·2번 핀이 전압을 감지, 7번 핀이 방전',
        )
      : mode === 'monostable'
        ? L(
            '单稳态：R、C 定时，TRIG 低电平触发一次宽度为 tw 的单脉冲',
            'Monostable: R and C set the width; a low on TRIG fires one pulse of width tw',
            '単安定：R・C でパルス幅を決定、TRIG の低レベルで幅 tw の単パルスを 1 回発生',
            '단안정: R, C로 펄스 폭을 정하고 TRIG 저전압으로 폭 tw의 단일 펄스를 한 번 발생',
          )
        : L(
            '施密特触发器：2、6 脚并接输入，靠 1/3 与 2/3 VCC 形成 1/3 VCC 的回差',
            'Schmitt trigger: pins 2 and 6 tied to the input; 1/3 and 2/3 VCC set a VCC/3 hysteresis',
            'シュミットトリガ：2・6 番ピンを入力に接続、1/3・2/3 VCC が VCC/3 のヒステリシスを作る',
            '슈미트 트리거: 2, 6번 핀을 입력에 묶고 1/3·2/3 VCC가 VCC/3 히스테리시스를 형성',
          );

  const formulas: [string, string][] =
    mode === 'astable'
      ? [
          ['tH', 'ln2 · (RA + RB) · C ≈ 0.693 (RA + RB) C'],
          ['tL', 'ln2 · RB · C ≈ 0.693 RB · C'],
          ['T', 'tH + tL ≈ 0.693 (RA + 2RB) C'],
          ['f', '1 / T ≈ 1.44 / ((RA + 2RB) C)'],
          ['D', '(RA + RB) / (RA + 2RB) > 50%'],
        ]
      : mode === 'monostable'
        ? [
            ['tw', 'ln3 · R · C ≈ 1.1 R · C'],
            ['vC(t)', 'VCC · (1 − e^(−t / RC))'],
            ['condition', 'vC(tw) = 2/3 VCC  →  tw = RC · ln3'],
            ['τ', 'R · C'],
          ]
        : [
            ['VT+', '2/3 · VCC'],
            ['VT−', '1/3 · VCC'],
            ['ΔVT', 'VT+ − VT− = 1/3 · VCC'],
            ['switch', 'A ≥ VCC / 6   (input centered at VCC / 2)'],
          ];

  const notes: string[] =
    mode === 'astable'
      ? [
          L(
            '电容经 RA + RB 向 VCC 充电，升到 2/3 VCC 时上限比较器翻转：输出变低，7 脚内部放电管导通。',
            'C charges toward VCC through RA + RB. At 2/3 VCC the threshold comparator flips: the output goes low and the pin-7 discharge transistor turns on.',
            'C は RA + RB を通じて VCC へ充電。2/3 VCC に達すると上限コンパレータが反転し、出力は LOW、7 番ピンの放電トランジスタが ON になる。',
            'C는 RA+RB를 통해 VCC로 충전되고, 2/3 VCC에 도달하면 상한 비교기가 반전되어 출력이 LOW, 7번 핀 방전 트랜지스터가 ON 됩니다.',
          ),
          L(
            '随后电容只经 RB 向 7 脚放电，降到 1/3 VCC 时下限比较器置位：输出回高，进入下一周期。',
            'C then discharges through RB only into pin 7. At 1/3 VCC the trigger comparator sets the flip-flop, the output returns high, and the next cycle begins.',
            '次に C は RB だけを通じて 7 番ピンへ放電。1/3 VCC まで下がるとトリガコンパレータがセットし、出力は HIGH に戻って次の周期へ。',
            '이후 C는 RB만 거쳐 7번 핀으로 방전되고, 1/3 VCC가 되면 트리거 비교기가 세트되어 출력이 HIGH로 돌아가 다음 주기를 시작합니다.',
          ),
          L(
            '充电路径比放电路径多了一个 RA，所以占空比 D = (RA+RB)/(RA+2RB) 恒大于 50%：RA 越大越接近 100%，RA 越小越接近 50%。',
            'The charge path includes RA while the discharge path does not, so D = (RA+RB)/(RA+2RB) is always above 50%: large RA pushes it toward 100%, small RA toward 50%.',
            '充電経路には RA が余分に含まれるため、D = (RA+RB)/(RA+2RB) は常に 50% 超。RA が大きいほど 100% に、小さいほど 50% に近づく。',
            '충전 경로에만 RA가 더해지므로 D = (RA+RB)/(RA+2RB)는 항상 50%를 넘습니다. RA가 클수록 100%에, 작을수록 50%에 가까워집니다.',
          ),
          L(
            'VCC 只改变阈值和输出幅度，不改变振荡频率——这是 555 的经典特性（忽略器件延迟）。',
            'VCC changes the thresholds and output swing but not the frequency — the classic 555 property (ignoring propagation delay).',
            'VCC はしきい値と出力振幅だけを変え、発振周波数は変えない（伝搬遅延を無視）——555 の代表的な性質。',
            'VCC는 임계값과 출력 진폭만 바꾸고 발진 주파수는 바꾸지 않습니다(전파 지연 무시) — 555의 대표적 특성.',
          ),
        ]
      : mode === 'monostable'
        ? [
            L(
              '稳态时输出为低，7 脚内部放电管把 C 钳在 0 V；高电平输出只在收到触发后出现。',
              'In the stable state the output is low and the pin-7 discharge transistor holds C at 0 V; the high output appears only after a trigger.',
              '安定状態では出力は LOW、7 番ピンの放電トランジスタが C を 0 V に保つ。HIGH 出力はトリガ後だけ現れる。',
              '안정 상태에서는 출력이 LOW이고 7번 핀 방전 트랜지스터가 C를 0 V로 유지하며, HIGH 출력은 트리거 후에만 나타납니다.',
            ),
            L(
              '触发脉冲把 2 脚拉到 1/3 VCC 以下：触发器置位，输出变高，放电管截止，C 开始经 R 向 VCC 充电。',
              'A trigger pulse pulls pin 2 below 1/3 VCC: the flip-flop sets, the output goes high, discharge turns off, and C charges toward VCC through R.',
              'トリガパルスで 2 番ピンを 1/3 VCC 未満にすると FF がセットされ、出力 HIGH、放電 OFF、C は R を通じて VCC へ充電を始める。',
              '트리거 펄스가 2번 핀을 1/3 VCC 아래로 내리면 FF가 세트되어 출력 HIGH, 방전 OFF, C는 R을 통해 VCC로 충전을 시작합니다.',
            ),
            L(
              '当电容电压升到 2/3 VCC 时，6 脚上限比较器使触发器复位：输出回到低电平，C 经 7 脚快速放电。脉宽 tw = ln3·RC ≈ 1.1RC。',
              'When the capacitor reaches 2/3 VCC, the pin-6 threshold comparator resets the flip-flop: the output returns low and C discharges rapidly through pin 7. Pulse width tw = ln3·RC ≈ 1.1RC.',
              'コンデンサ電圧が 2/3 VCC に達すると 6 番ピンのコンパレータが FF をリセット。出力は LOW に戻り、C は 7 番ピンから急速放電する。パルス幅 tw = ln3·RC ≈ 1.1RC。',
              '커패시터 전압이 2/3 VCC에 도달하면 6번 핀 비교기가 FF를 리셋합니다. 출력은 LOW로 돌아가고 C는 7번 핀으로 빠르게 방전됩니다. 펄스 폭 tw = ln3·RC ≈ 1.1RC.',
            ),
            L(
              '脉宽只由 R、C 决定，与 VCC 无关；触发脉冲应比 tw 窄，否则输出会一直保持高电平直到触发撤除。',
              'The pulse width depends only on R and C, not on VCC; keep the trigger pulse shorter than tw or the output stays high until the trigger is released.',
              'パルス幅は R と C だけで決まり VCC に依存しない。トリガパルスは tw より短くしないと、トリガが解除されるまで出力が HIGH のままになる。',
              '펄스 폭은 R, C로만 정해지고 VCC와 무관합니다. 트리거 펄스는 tw보다 짧게 유지해야 하며, 그렇지 않으면 트리거가 풀릴 때까지 출력이 HIGH로 남습니다.',
            ),
          ]
        : [
            L(
              '把 2 脚（TRIG）与 6 脚（THRES）并接作为输入：555 就变成一个带记忆的反相比较器——施密特触发器。',
              'Tie TRIG (2) and THRES (6) together as the input: the 555 becomes an inverting comparator with memory — a Schmitt trigger.',
              '2 番（TRIG）と 6 番（THRES）を入力として並列接続すると、555 は記憶を持つ反転コンパレータ（シュミットトリガ）になる。',
              '2번(TRIG)과 6번(THRES)을 입력에 묶으면 555는 기억을 가진 반전 비교기, 즉 슈미트 트리거가 됩니다.',
            ),
            L(
              '输入升过 2/3 VCC 时输出变低；跌到 1/3 VCC 以下时输出变高。回差 ΔVT = 1/3 VCC 能抑制缓慢信号上的噪声。',
              'Rising above 2/3 VCC drives the output low; falling below 1/3 VCC drives it high. The VCC/3 hysteresis rejects noise on slow or noisy inputs.',
              '入力が 2/3 VCC を超えて上昇すると出力 LOW、1/3 VCC を下回ると出力 HIGH。ヒステリシス VCC/3 が遅い信号に乗るノイズを抑える。',
              '입력이 2/3 VCC를 넘어 상승하면 출력 LOW, 1/3 VCC 아래로 하강하면 출력 HIGH. 히스테리시스 VCC/3이 느린 신호의 노이즈를 억제합니다.',
            ),
            L(
              '正弦输入以 VCC/2 为中心、峰值为 A：必须 A ≥ VCC/6 才能同时越过两个阈值；幅度更小时输出会卡在此前的高电平。',
              'For an input centered at VCC/2 with peak A, you need A ≥ VCC/6 to cross both thresholds; with less amplitude the output stays stuck at its previous high level.',
              'VCC/2 中心・ピーク A の入力では、両方のしきい値を越えるに A ≥ VCC/6 が必要。それ未満だと出力は前の HIGH のまま。',
              'VCC/2 중심, 피크 A인 입력이 두 임계값을 모두 넘으려면 A ≥ VCC/6이 필요하며, 그보다 작으면 출력은 이전 HIGH 상태에 머뭅니다.',
            ),
            L(
              '施密特触发器常用于波形整形：把缓慢变化或带毛刺的信号变成边沿干净的数字方波。',
              'Schmitt triggers are used for wave shaping: turning slow or noisy signals into clean-edged digital square waves.',
              'シュミットトリガは波形整形に多用され、緩やかでノイズの多い信号をエッジのきれいなディジタル矩形波に変える。',
              '슈미트 트리거는 느리거나 노이즈가 있는 신호를 깔끔한 에지의 디지털 구형파로 만드는 파형 정형에 쓰입니다.',
            ),
          ];

  const animOn = mode === 'astable' ? animA : animS;
  const setAnim = (next: boolean) => {
    if (mode === 'astable') setAnimA(next);
    else if (mode === 'schmitt') setAnimS(next);
  };

  const pauseLabel = L('暂停', 'Pause', '一時停止', '일시정지');
  const resumeLabel = L('继续', 'Resume', '再開', '계속');

  /* ----------------------------- render ----------------------------- */

  return (
    <LabFrame className="p-4 sm:p-6">
      {/* header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal-dark">
            <Timer size={20} />
          </span>
          <div>
            <div className="eyebrow">
              {L('模拟 · 555 定时器', 'Analog · 555 Timer', 'アナログ · 555タイマ', '아날로그 · 555 타이머')}
            </div>
            <h3 className="mt-0.5 text-lg font-bold text-ink">
              {L('555 定时器交互实验', '555 Timer Lab', '555タイマー実験', '555 타이머 실험')}
            </h3>
          </div>
        </div>
        <button type="button" className="btn-outline btn-sm" onClick={reset}>
          <RotateCcw size={13} />
          {L('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      <Segmented className="mt-4" options={modeTabs} value={mode} onChange={setMode} />

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* ---------------- controls ---------------- */}
        <div className="space-y-3 lg:col-span-4">
          <div className="lab-panel space-y-4 p-4">
            <Slider
              label={L('电源电压 VCC', 'Supply voltage VCC', '電源電圧 VCC', '전원 전압 VCC')}
              value={vcc}
              min={4.5}
              max={15}
              step={0.5}
              unit="V"
              color="volt"
              digits={1}
              onChange={setVcc}
            />

            {mode === 'astable' && (
              <>
                <Slider
                  label={L('RA · 充电电阻', 'RA · charge resistor', 'RA · 充電抵抗', 'RA · 충전 저항')}
                  value={ra}
                  min={1}
                  max={100}
                  step={1}
                  unit="kΩ"
                  color="signal"
                  digits={0}
                  onChange={setRa}
                />
                <Slider
                  label={L('RB · 放电电阻', 'RB · discharge resistor', 'RB · 放電抵抗', 'RB · 방전 저항')}
                  value={rb}
                  min={1}
                  max={100}
                  step={1}
                  unit="kΩ"
                  color="teal"
                  digits={0}
                  onChange={setRb}
                />
                <CapSlider
                  label={L('电容 C', 'Capacitor C', 'コンデンサ C', '커패시터 C')}
                  index={ci}
                  onChange={setCi}
                />
              </>
            )}

            {mode === 'monostable' && (
              <>
                <Slider
                  label={L('定时电阻 R', 'Timing resistor R', 'タイミング抵抗 R', '타이밍 저항 R')}
                  value={rm}
                  min={1}
                  max={200}
                  step={1}
                  unit="kΩ"
                  color="signal"
                  digits={0}
                  onChange={setRm}
                />
                <CapSlider
                  label={L('定时电容 C', 'Timing capacitor C', 'タイミングコンデンサ C', '타이밍 커패시터 C')}
                  index={cmi}
                  onChange={setCmi}
                />
                <button
                  type="button"
                  onClick={trigger}
                  disabled={monoState === 'timing'}
                  className={cn('btn w-full', monoState === 'timing' ? 'bg-ink/10 text-ink/45' : 'btn-primary')}
                >
                  <Zap size={15} />
                  {monoState === 'timing'
                    ? L('计时中…', 'Timing…', 'タイミング中…', '타이밍 중…')
                    : L('触发 TRIG ↓', 'Trigger TRIG ↓', 'トリガ TRIG ↓', '트리거 TRIG ↓')}
                </button>
                <p className="text-[11px] leading-relaxed text-ink/50">
                  {L(
                    '点击触发相当于把 2 脚瞬间拉低到 1/3 VCC 以下。动画已按比例缩放，实际脉宽见右侧读数。',
                    'Pressing Trigger briefly pulls pin 2 below 1/3 VCC. The animation is time-scaled; read the real pulse width on the right.',
                    'トリガを押すと 2 番ピンを一瞬 1/3 VCC 未満に引き下げたことになる。アニメーションは時間を拡大して表示。',
                    '트리거를 누르면 2번 핀을 순간적으로 1/3 VCC 아래로 내린 것과 같습니다. 애니메이션은 시간이 확대되어 표시됩니다.',
                  )}
                </p>
              </>
            )}

            {mode === 'schmitt' && (
              <>
                <Slider
                  label={L('输入幅度 A（峰值）', 'Input amplitude A (peak)', '入力振幅 A（ピーク）', '입력 진폭 A (피크)')}
                  value={amp}
                  min={0.5}
                  max={5}
                  step={0.1}
                  unit="V"
                  color="teal"
                  digits={1}
                  onChange={setAmp}
                />
                <div>
                  <span className="lab-control-label mb-2">
                    <span>{L('输入波形', 'Input waveform', '入力波形', '입력 파형')}</span>
                  </span>
                  <Segmented
                    size="sm"
                    value={wave}
                    onChange={setWave}
                    options={[
                      { value: 'sine', label: L('正弦波', 'Sine', '正弦波', '사인파') },
                      { value: 'tri', label: L('三角波', 'Triangle', '三角波', '삼각파') },
                    ]}
                  />
                </div>
                <p className="text-[11px] leading-relaxed text-ink/50">
                  {L(
                    '输入以 VCC/2 = ',
                    'Input is centered at VCC/2 = ',
                    '入力は VCC/2 = ',
                    '입력은 VCC/2 = ',
                  )}
                  {(vcc / 2).toFixed(2)} V
                  {L(
                    ' 为中心；超过电源轨的部分被输入钳位二极管限制，因此波形会贴住 0 V 与 VCC。',
                    '; peaks beyond the rails are limited by input clamp diodes, so the trace flattens at 0 V and VCC.',
                    ' を中心とする。レールを超える部分は入力クランプダイオードで制限され、0 V と VCC で平坦になる。',
                    '를 중심으로 합니다. 레일을 넘는 부분은 입력 클램프 다이오드로 제한되어 0 V와 VCC에서 평평해집니다.',
                  )}
                </p>
              </>
            )}
          </div>

          {/* readouts */}
          <div className="grid grid-cols-2 gap-2.5">
            {mode === 'astable' && (
              <>
                <Readout
                  label="tH"
                  value={fmtTime(ast.th)}
                  tone="teal"
                  hint={L('充电时间', 'charge time', '充電時間', '충전 시간')}
                />
                <Readout
                  label="tL"
                  value={fmtTime(ast.tl)}
                  tone="signal"
                  hint={L('放电时间', 'discharge time', '放電時間', '방전 시간')}
                />
                <Readout label={L('T · 周期', 'T · period', 'T · 周期', 'T · 주기')} value={fmtTime(ast.T)} tone="ink" hint="tH + tL" />
                <Readout label={L('f · 频率', 'f · frequency', 'f · 周波数', 'f · 주파수')} value={fmtFreq(ast.f)} tone="logic" hint="1 / T" />
                <Readout
                  className="col-span-2"
                  label={L('D · 占空比', 'D · duty cycle', 'D · デューティ比', 'D · 듀티비')}
                  value={`${(ast.duty * 100).toFixed(1)} %`}
                  tone="volt"
                  hint={L('恒大于 50%（充电路径多一个 RA）', 'Always above 50% (RA is in the charge path only)', '常に 50% 超（充電経路にだけ RA が入る）', '항상 50% 초과 (충전 경로에만 RA 포함)')}
                />
              </>
            )}

            {mode === 'monostable' && (
              <>
                <Readout
                  label="tw"
                  value={fmtTime(mtw)}
                  tone="signal"
                  hint="ln3 · R · C ≈ 1.1 RC"
                />
                <Readout
                  label="τ = R·C"
                  value={fmtTime(mTau)}
                  tone="ink"
                  hint={L('RC 时间常数', 'RC time constant', 'RC 時定数', 'RC 시상수')}
                />
                <Readout
                  label="vC"
                  value={`${monoVc.toFixed(2)} V`}
                  tone="teal"
                  hint={L('实时电容电压', 'live capacitor voltage', 'コンデンサ電圧（リアルタイム）', '실시간 커패시터 전압')}
                />
                <Readout
                  label="OUT"
                  value={monoHigh ? 'HIGH' : 'LOW'}
                  tone={monoHigh ? 'logic' : 'ink'}
                  hint={
                    monoState === 'timing'
                      ? L('定时高电平', 'timing high', 'タイミング中（HIGH）', '타이밍 HIGH')
                      : monoState === 'discharge'
                        ? L('放电复位中', 'discharging', '放電・リセット中', '방전·리셋 중')
                        : L('稳态低电平', 'stable low', '安定状態（LOW）', '안정 상태 LOW')
                  }
                />
              </>
            )}

            {mode === 'schmitt' && (
              <>
                <Readout
                  label="VT+"
                  value={`${((2 * vcc) / 3).toFixed(2)} V`}
                  tone="signal"
                  hint={L('上门限 · 2/3 VCC', 'upper threshold · 2/3 VCC', '上限しきい値 · 2/3 VCC', '상위 임계값 · 2/3 VCC')}
                />
                <Readout
                  label="VT−"
                  value={`${(vcc / 3).toFixed(2)} V`}
                  tone="teal"
                  hint={L('下门限 · 1/3 VCC', 'lower threshold · 1/3 VCC', '下限しきい値 · 1/3 VCC', '하위 임계값 · 1/3 VCC')}
                />
                <Readout
                  label="ΔVT"
                  value={`${(vcc / 3).toFixed(2)} V`}
                  tone="volt"
                  hint={L('回差电压 · VCC/3', 'hysteresis · VCC/3', 'ヒステリシス幅 · VCC/3', '히스테리시스 폭 · VCC/3')}
                />
                <Readout
                  label={L('所需最小幅度', 'Minimum amplitude', '必要な最小振幅', '최소 필요 진폭')}
                  value={`${ampMin.toFixed(2)} V`}
                  tone={canSwitch ? 'good' : 'warn'}
                  hint={
                    canSwitch
                      ? L(`A = ${amp.toFixed(1)} V ≥ VCC/6 ✓ 可翻转`, `A = ${amp.toFixed(1)} V ≥ VCC/6 ✓ switches`, `A = ${amp.toFixed(1)} V ≥ VCC/6 ✓ 反転可`, `A = ${amp.toFixed(1)} V ≥ VCC/6 ✓ 반전 가능`)
                      : L(`A = ${amp.toFixed(1)} V < VCC/6 ✗ 不翻转`, `A = ${amp.toFixed(1)} V < VCC/6 ✗ no switching`, `A = ${amp.toFixed(1)} V < VCC/6 ✗ 反転しない`, `A = ${amp.toFixed(1)} V < VCC/6 ✗ 반전 안 됨`)
                  }
                />
              </>
            )}
          </div>
        </div>

        {/* ---------------- waveform ---------------- */}
        <div className="lab-panel p-4 lg:col-span-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="eyebrow">
                {L('示波器 · 周期扫描', 'Scope · period sweep', 'オシロ · 周期スイープ', '오실로 · 주기 스위프')}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                {mode === 'astable' && (
                  <>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold',
                        astHigh ? 'bg-logic-soft text-logic-dark' : 'bg-ink/[0.06] text-ink/60',
                      )}
                    >
                      <span className={cn('h-2 w-2 rounded-full', astHigh ? 'bg-logic' : 'bg-ink/30')} />
                      {astHigh
                        ? L('充电 · OUT 高', 'Charging · OUT high', '充電中 · OUT HIGH', '충전 · OUT HIGH')
                        : L('放电 · OUT 低', 'Discharging · OUT low', '放電中 · OUT LOW', '방전 · OUT LOW')}
                    </span>
                    <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[11px] text-ink/70">
                      vC = {capNow.toFixed(2)} V
                    </span>
                  </>
                )}
                {mode === 'monostable' && (
                  <>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold',
                        monoHigh ? 'bg-logic-soft text-logic-dark' : 'bg-ink/[0.06] text-ink/60',
                      )}
                    >
                      <span className={cn('h-2 w-2 rounded-full', monoHigh ? 'bg-logic' : 'bg-ink/30')} />
                      OUT {monoHigh ? 'HIGH' : 'LOW'}
                    </span>
                    <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[11px] text-ink/70">
                      vC = {monoVc.toFixed(2)} V
                    </span>
                  </>
                )}
                {mode === 'schmitt' && (
                  <>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold',
                        schOutHigh ? 'bg-logic-soft text-logic-dark' : 'bg-ink/[0.06] text-ink/60',
                      )}
                    >
                      <span className={cn('h-2 w-2 rounded-full', schOutHigh ? 'bg-logic' : 'bg-ink/30')} />
                      OUT {schOutHigh ? 'HIGH' : 'LOW'}
                    </span>
                    <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[11px] text-ink/70">
                      vI = {vINow.toFixed(2)} V
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-1 text-[11px] font-semibold',
                        canSwitch ? 'bg-[#e4f3e8] text-[#1e6b39]' : 'bg-[#fdf1d7] text-[#98600b]',
                      )}
                    >
                      {canSwitch
                        ? L('正常翻转', 'Switching OK', '正常に反転', '정상 반전')
                        : L('幅度不足 · 输出卡在高电平', 'Amplitude too small · stuck HIGH', '振幅不足 · HIGH のまま', '진폭 부족 · HIGH 유지')}
                    </span>
                  </>
                )}
              </div>
            </div>
            {mode !== 'monostable' && (
              <button type="button" className="btn-ghost btn-sm" onClick={() => setAnim(!animOn)}>
                {animOn ? <Pause size={13} /> : <Play size={13} />}
                {animOn ? pauseLabel : resumeLabel}
              </button>
            )}
          </div>

          {mode === 'astable' && (
            <Plot
              width={480}
              height={285}
              xDomain={[0, 2]}
              yDomain={[yLo, yHi]}
              series={[
                { points: capTrace, color: TEAL, width: 2.5 },
                { points: outTrace, color: SIG, width: 2.2 },
              ]}
              hLines={thresholds}
              markers={[
                { x: sweep, y: capNow, color: TEAL, ring: true, r: 4 },
                { x: sweep, y: astHigh ? vcc : 0, color: SIG, ring: true, r: 4 },
              ]}
              xTicks={[0, 0.5, 1, 1.5, 2]}
              yTicks={yTicks}
              xLabel={timeAxis}
              yLabel="V (V)"
              footer={
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[11px] text-ink/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-full" style={{ background: TEAL }} />
                    vC {L('电容电压（在 1/3 与 2/3 VCC 间摆动）', 'capacitor voltage (swings between VCC/3 and 2VCC/3)', 'コンデンサ電圧（1/3〜2/3 VCC）', '커패시터 전압 (1/3~2/3 VCC)')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-full" style={{ background: SIG }} />
                    vO {L('输出（高电平占空比 > 50%）', 'output (high-side duty > 50%)', '出力（HIGH 側デューティ > 50%）', '출력 (HIGH 듀티 > 50%)')}
                  </span>
                </div>
              }
            />
          )}

          {mode === 'monostable' && (
            <Plot
              width={480}
              height={285}
              xDomain={[0, 2.2]}
              yDomain={[yLo, yHi]}
              series={[
                { points: monoTraces.vc, color: TEAL, width: 2.5 },
                { points: monoTraces.vo, color: SIG, width: 2.2 },
                { points: monoTraces.tr, color: AMBER, width: 1.5, dashed: true },
              ]}
              hLines={thresholds}
              markers={monoMarkers}
              xTicks={[0, 0.5, 1, 1.5, 2]}
              yTicks={yTicks}
              xLabel={L('时间 t / tw（脉宽倍数）', 'Time t / tw (pulse-width units)', '時間 t / tw（パルス幅単位）', '시간 t / tw (펄스 폭 단위)')}
              yLabel="V (V)"
              footer={
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[11px] text-ink/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-full" style={{ background: TEAL }} />
                    vC {L('充电到 2/3 VCC 后快速放电', 'charges to 2VCC/3, then dumps fast', '2/3 VCC まで充電後、急速放電', '2/3 VCC까지 충전 후 급속 방전')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-full" style={{ background: SIG }} />
                    vO {L('宽度正好为 tw 的单脉冲', 'one pulse of width tw', '幅 tw の単パルス', '폭 tw의 단일 펄스')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-full" style={{ background: AMBER }} />
                    TRIG {L('触发低脉冲', 'trigger low pulse', 'トリガ低パルス', '트리거 LOW 펄스')}
                  </span>
                </div>
              }
            />
          )}

          {mode === 'schmitt' && (
            <Plot
              width={480}
              height={285}
              xDomain={[0, 2]}
              yDomain={[yLo, yHi]}
              series={[
                { points: sch.vin, color: TEAL, width: 2.3 },
                { points: sch.vout, color: SIG, width: 2.2 },
              ]}
              hLines={thresholds}
              markers={[
                { x: sweep, y: vINow, color: TEAL, ring: true, r: 4 },
                { x: sweep, y: schOutHigh ? vcc : 0, color: SIG, ring: true, r: 4 },
              ]}
              xTicks={[0, 0.5, 1, 1.5, 2]}
              yTicks={yTicks}
              xLabel={timeAxis}
              yLabel="V (V)"
              footer={
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[11px] text-ink/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-full" style={{ background: TEAL }} />
                    vI {L(`输入 ${wave === 'sine' ? '正弦' : '三角'}波，A = ${amp.toFixed(1)} V`, `input ${wave === 'sine' ? 'sine' : 'triangle'}, A = ${amp.toFixed(1)} V`, `入力${wave === 'sine' ? '正弦' : '三角'}波、A = ${amp.toFixed(1)} V`, `입력 ${wave === 'sine' ? '사인' : '삼각'}파, A = ${amp.toFixed(1)} V`)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-0.5 w-4 rounded-full" style={{ background: SIG }} />
                    vO {L('反相输出，阈值处才翻转', 'inverting output, flips only at thresholds', '反転出力、しきい値でのみ反転', '반전 출력, 임계값에서만 반전')}
                  </span>
                </div>
              }
            />
          )}
        </div>
      </div>

      {/* ---------------- schematic ---------------- */}
      <div className="lab-panel mt-5 p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
          <div>
            <div className="eyebrow">
              {L('电路连接', 'Circuit hookup', '回路接続', '회로 연결')}
            </div>
            <div className="mt-0.5 text-sm font-semibold text-ink">{schTitle}</div>
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-ink/55">
            {['2 TRIG', '6 THRES', '7 DISCH', '3 OUT', '4 RESET', '5 CONT', '8 VCC', '1 GND'].map((p) => (
              <span key={p} className="rounded-md border border-ink/10 bg-white/70 px-1.5 py-0.5">
                {p}
              </span>
            ))}
          </div>
        </div>
        <Schematic555
          mode={mode}
          vcc={vcc}
          ra={ra}
          rb={rb}
          ca={ca}
          rm={rm}
          cm={cm}
          flow={flow}
          outHigh={outHigh}
          dischOn={dischOn}
        />
        <p className="mt-2 px-1 text-[11px] leading-relaxed text-ink/50">
          {L(
            '动画虚线表示当前电流路径（青色 = 充电，橙色 = 放电），块内 R、S、Q 为触发器置位/复位与输出，虚线框为 2/3、1/3 分压节点。',
            'Animated dashes show the current path (teal = charging, orange = discharging). Inside the block R, S and Q are the flip-flop set/reset and output; 2/3 and 1/3 are the divider taps.',
            'アニメーションの破線は現在の電流経路（青緑 = 充電、橙 = 放電）。ブロック内の R・S・Q は FF のリセット・セット・出力、2/3・1/3 は分圧タップ。',
            '애니메이션 점선은 현재 전류 경로입니다(청록 = 충전, 주황 = 방전). 블록 안의 R, S, Q는 FF의 리셋·세트·출력이며 2/3, 1/3은 분압 탭입니다.',
          )}
        </p>
      </div>

      {/* ---------------- formulas & notes ---------------- */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
          <div className="eyebrow mb-3">
            {L('关键公式', 'Key formulas', '主要公式', '핵심 공식')}
          </div>
          <div className="space-y-2">
            {formulas.map(([name, expr]) => (
              <div
                key={name}
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-ink/[0.07] bg-paper-50 px-3 py-2"
              >
                <span className="shrink-0 text-[11px] font-semibold text-ink/50">{name}</span>
                <code className="text-right font-mono text-[12px] font-semibold text-ink">{expr}</code>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
          <div className="eyebrow mb-3">
            {L('实验要点', 'What to notice', '実験のポイント', '실험 포인트')}
          </div>
          <ul className="space-y-2.5 text-[13px] leading-relaxed text-ink/75">
            {notes.map((n, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </LabFrame>
  );
}

export default Timer555Lab;
