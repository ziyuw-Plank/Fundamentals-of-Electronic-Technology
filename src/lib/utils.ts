import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function fmt(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs !== 0 && abs < 0.001) return value.toExponential(2);
  if (abs >= 10000) return value.toLocaleString(undefined, { maximumFractionDigits: 0 });
  const rounded = Number(value.toFixed(digits));
  return String(rounded);
}

export function fmtInt(value: number): string {
  return Math.round(value).toLocaleString();
}

/** Convert a decimal integer to fixed-width binary. */
export function toBits(n: number, width: number): string {
  return (n >>> 0).toString(2).padStart(width, '0').slice(-width);
}

export function fromBits(bits: string | number[]): number {
  const s = Array.isArray(bits) ? bits.join('') : bits;
  return parseInt(s || '0', 2);
}

/** Generate a smooth SVG path from sampled points. */
export function polylinePath(points: [number, number][]): string {
  if (!points.length) return '';
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
}

/** Sample a function into SVG points inside a plot box. */
export function sampleCurve(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  box: { x: number; y: number; w: number; h: number },
  samples = 240,
): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i <= samples; i++) {
    const x = xMin + ((xMax - xMin) * i) / samples;
    const y = fn(x);
    if (!Number.isFinite(y)) continue;
    const cx = box.x + ((x - xMin) / (xMax - xMin)) * box.w;
    const clampedY = Math.min(yMax, Math.max(yMin, y));
    const cy = box.y + box.h - ((clampedY - yMin) / (yMax - yMin)) * box.h;
    pts.push([cx, cy]);
  }
  return pts;
}

/** Generate a square-ish waveform sample series for a boolean function of time. */
export function waveformPoints(
  fn: (t: number) => number,
  tMax: number,
  yMin: number,
  yMax: number,
  box: { x: number; y: number; w: number; h: number },
  samples = 500,
): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i <= samples; i++) {
    const t = (tMax * i) / samples;
    const y = fn(t);
    const cx = box.x + (box.w * i) / samples;
    const cy = box.y + box.h - ((y - yMin) / (yMax - yMin)) * box.h;
    pts.push([cx, cy]);
  }
  return pts;
}
