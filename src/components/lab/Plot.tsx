import { useId } from 'react';
import { cn } from '../../lib/utils';

export interface PlotSeries {
  points: [number, number][];
  color?: string;
  width?: number;
  dashed?: boolean;
  fill?: string | null;
  opacity?: number;
}

export interface PlotMarker {
  x: number;
  y: number;
  color?: string;
  label?: string;
  r?: number;
  ring?: boolean;
}

export interface PlotLine {
  value: number;
  color?: string;
  label?: string;
  dashed?: boolean;
}

export interface PlotProps {
  width?: number;
  height?: number;
  xDomain: [number, number];
  yDomain: [number, number];
  series: PlotSeries[];
  markers?: PlotMarker[];
  hLines?: PlotLine[];
  vLines?: PlotLine[];
  xTicks?: number[];
  yTicks?: number[];
  xLabel?: string;
  yLabel?: string;
  className?: string;
  showGrid?: boolean;
  clip?: boolean;
  footer?: React.ReactNode;
}

const W = 480;
const H = 290;
const M = { l: 56, r: 20, t: 20, b: 42 };

export function Plot({
  width = W,
  height = H,
  xDomain,
  yDomain,
  series,
  markers = [],
  hLines = [],
  vLines = [],
  xTicks,
  yTicks,
  xLabel,
  yLabel,
  className,
  showGrid = true,
  clip = true,
  footer,
}: PlotProps) {
  const uid = useId().replace(/:/g, '');
  const plotW = width - M.l - M.r;
  const plotH = height - M.t - M.b;
  const [x0, x1] = xDomain;
  const [y0, y1] = yDomain;
  const sx = (x: number) => M.l + ((x - x0) / (x1 - x0)) * plotW;
  const sy = (y: number) => M.t + plotH - ((y - y0) / (y1 - y0)) * plotH;

  const xt = xTicks ?? makeTicks(x0, x1, 5);
  const yt = yTicks ?? makeTicks(y0, y1, 5);
  const clipId = `plot-clip-${uid}`;

  const pathFor = (pts: [number, number][], closeToZero = false) => {
    if (!pts.length) return '';
    let d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(2)},${sy(y).toFixed(2)}`).join(' ');
    if (closeToZero && pts.length > 1) {
      const base = Math.max(y0, Math.min(y1, 0));
      d += ` L${sx(pts[pts.length - 1][0]).toFixed(2)},${sy(base).toFixed(2)} L${sx(pts[0][0]).toFixed(2)},${sy(base).toFixed(2)} Z`;
    }
    return d;
  };

  return (
    <div className={cn('w-full', className)}>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full overflow-visible" role="img" aria-label={`${yLabel || ''} vs ${xLabel || ''}`}>
        <defs>
          <clipPath id={clipId}>
            <rect x={M.l} y={M.t} width={plotW} height={plotH} />
          </clipPath>
        </defs>

        {/* plot background */}
        <rect x={M.l} y={M.t} width={plotW} height={plotH} rx={8} fill="#fffdf8" stroke="rgba(12,26,38,0.08)" />

        {/* grid */}
        {showGrid && (
          <g opacity={0.65}>
            {xt.map((t, i) => (
              <line key={`gx${i}`} x1={sx(t)} x2={sx(t)} y1={M.t} y2={M.t + plotH} stroke="rgba(12,26,38,0.08)" strokeDasharray="2 4" />
            ))}
            {yt.map((t, i) => (
              <line key={`gy${i}`} x1={M.l} x2={M.l + plotW} y1={sy(t)} y2={sy(t)} stroke="rgba(12,26,38,0.08)" strokeDasharray="2 4" />
            ))}
          </g>
        )}

        {/* zero axes */}
        <g>
          {x0 <= 0 && x1 >= 0 && (
            <line x1={sx(0)} x2={sx(0)} y1={M.t} y2={M.t + plotH} stroke="rgba(12,26,38,0.35)" strokeWidth={1} />
          )}
          {y0 <= 0 && y1 >= 0 && (
            <line x1={M.l} x2={M.l + plotW} y1={sy(0)} y2={sy(0)} stroke="rgba(12,26,38,0.35)" strokeWidth={1} />
          )}
        </g>

        {/* ticks & labels */}
        <g>
          {xt.map((t, i) => (
            <g key={`tx${i}`}>
              <line x1={sx(t)} x2={sx(t)} y1={M.t + plotH} y2={M.t + plotH + 4} stroke="rgba(12,26,38,0.45)" />
              <text x={sx(t)} y={M.t + plotH + 16} textAnchor="middle" fontSize={9.5} fill="rgba(12,26,38,0.58)" fontFamily="'JetBrains Mono Variable', monospace">
                {formatTick(t)}
              </text>
            </g>
          ))}
          {yt.map((t, i) => (
            <g key={`ty${i}`}>
              <line x1={M.l - 4} x2={M.l} y1={sy(t)} y2={sy(t)} stroke="rgba(12,26,38,0.45)" />
              <text x={M.l - 8} y={sy(t) + 3} textAnchor="end" fontSize={9.5} fill="rgba(12,26,38,0.58)" fontFamily="'JetBrains Mono Variable', monospace">
                {formatTick(t)}
              </text>
            </g>
          ))}
        </g>

        {/* axis labels */}
        {xLabel && (
          <text x={M.l + plotW / 2} y={height - 7} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="rgba(12,26,38,0.65)">
            {xLabel}
          </text>
        )}
        {yLabel && (
          <text transform={`translate(13 ${M.t + plotH / 2}) rotate(-90)`} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="rgba(12,26,38,0.65)">
            {yLabel}
          </text>
        )}

        <g clipPath={clip ? `url(#${clipId})` : undefined}>
          {/* vertical lines */}
          {vLines.map((l, i) => (
            <g key={`vl${i}`}>
              <line x1={sx(l.value)} x2={sx(l.value)} y1={M.t} y2={M.t + plotH} stroke={l.color || '#ee5b2b'} strokeWidth={1.2} strokeDasharray={l.dashed === false ? undefined : '4 4'} opacity={0.75} />
              {l.label && (
                <text x={sx(l.value) + 4} y={M.t + 11} fontSize={9.5} fontWeight={600} fill={l.color || '#ee5b2b'}>
                  {l.label}
                </text>
              )}
            </g>
          ))}
          {/* horizontal lines */}
          {hLines.map((l, i) => (
            <g key={`hl${i}`}>
              <line x1={M.l} x2={M.l + plotW} y1={sy(l.value)} y2={sy(l.value)} stroke={l.color || '#0b7d79'} strokeWidth={1.2} strokeDasharray={l.dashed === false ? undefined : '4 4'} opacity={0.75} />
              {l.label && (
                <text x={M.l + plotW - 4} y={sy(l.value) - 4} textAnchor="end" fontSize={9.5} fontWeight={600} fill={l.color || '#0b7d79'}>
                  {l.label}
                </text>
              )}
            </g>
          ))}

          {/* series */}
          {series.map((s, i) => {
            const d = pathFor(s.points, Boolean(s.fill));
            return (
              <g key={`s${i}`} opacity={s.opacity ?? 1}>
                {s.fill && <path d={d} fill={s.fill} stroke="none" />}
                <path
                  d={pathFor(s.points)}
                  fill="none"
                  stroke={s.color || '#0c1a26'}
                  strokeWidth={s.width ?? 2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={s.dashed ? '5 5' : undefined}
                />
              </g>
            );
          })}

          {/* markers */}
          {markers.map((m, i) => (
            <g key={`m${i}`}>
              {m.ring && <circle cx={sx(m.x)} cy={sy(m.y)} r={(m.r ?? 4) + 4} fill={m.color || '#ee5b2b'} opacity={0.18} />}
              <circle cx={sx(m.x)} cy={sy(m.y)} r={m.r ?? 4} fill={m.color || '#ee5b2b'} stroke="#fffdf8" strokeWidth={2} />
              {m.label && (
                <text
                  x={sx(m.x) + 8}
                  y={sy(m.y) - 8}
                  fontSize={10}
                  fontWeight={700}
                  fill={m.color || '#ee5b2b'}
                  fontFamily="'JetBrains Mono Variable', monospace"
                  paintOrder="stroke"
                  stroke="#fffdf8"
                  strokeWidth={3}
                >
                  {m.label}
                </text>
              )}
            </g>
          ))}
        </g>
      </svg>
      {footer}
    </div>
  );
}

function makeTicks(min: number, max: number, count: number): number[] {
  const span = max - min;
  if (!Number.isFinite(span) || span === 0) return [min];
  const rough = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(rough)));
  const norm = rough / mag;
  const step = (norm >= 7.5 ? 10 : norm >= 3.5 ? 5 : norm >= 1.5 ? 2 : 1) * mag;
  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + step * 1e-6; v += step) {
    ticks.push(Math.abs(v) < step * 1e-6 ? 0 : Number(v.toFixed(8)));
  }
  return ticks;
}

function formatTick(v: number): string {
  const abs = Math.abs(v);
  if (abs !== 0 && (abs < 0.001 || abs >= 100000)) return v.toExponential(1);
  return String(Number(v.toFixed(4)));
}
