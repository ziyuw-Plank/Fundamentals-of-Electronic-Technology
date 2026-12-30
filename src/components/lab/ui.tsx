import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

/* ------------------------------------------------------------------ */
/* Shared, dependency-free controls used by every interactive lab.    */
/* Design goal: consistent behavior + styling across all lab engines. */
/* ------------------------------------------------------------------ */

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  color = 'signal',
  digits = 2,
  hint,
  disabled = false,
}: {
  label: ReactNode;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
  color?: 'signal' | 'teal' | 'logic' | 'volt';
  digits?: number;
  hint?: ReactNode;
  disabled?: boolean;
}) {
  const display = step >= 1 && Number.isInteger(step) && digits > 0 && Number.isInteger(value)
    ? String(value)
    : formatNumber(value, digits);
  return (
    <label className={cn('block select-none', disabled && 'opacity-50')}>
      <span className="lab-control-label mb-2">
        <span>{label}</span>
        <span className="lab-value">
          {display}
          {unit ? <span className="ml-0.5 opacity-70">{unit}</span> : null}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        className={cn(color === 'teal' && 'range-teal', color === 'logic' && 'range-logic', color === 'volt' && 'accent-volt')}
        aria-label={typeof label === 'string' ? label : undefined}
      />
      <span className="mt-1 flex justify-between font-mono text-[10px] text-ink/40">
        <span>{formatBound(min)}</span>
        {hint ? <span className="font-sans text-ink/45">{hint}</span> : null}
        <span>{formatBound(max)}</span>
      </span>
    </label>
  );
}

function formatNumber(value: number, digits: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs !== 0 && abs < 0.001) return value.toExponential(1);
  if (abs >= 1000) return value.toLocaleString(undefined, { maximumFractionDigits: Math.min(digits, 1) });
  return String(Number(value.toFixed(digits)));
}

function formatBound(value: number): string {
  const abs = Math.abs(value);
  if (abs !== 0 && abs < 0.01) return value.toExponential(0);
  return String(Number(value.toPrecision(3)));
}

export function Toggle({
  label,
  checked,
  onChange,
  onLabel = 'ON',
  offLabel = 'OFF',
  tone = 'signal',
}: {
  label?: ReactNode;
  checked: boolean;
  onChange: (next: boolean) => void;
  onLabel?: string;
  offLabel?: string;
  tone?: 'signal' | 'teal' | 'logic' | 'volt';
}) {
  const tones = {
    signal: 'bg-signal',
    teal: 'bg-current',
    logic: 'bg-logic',
    volt: 'bg-volt',
  };
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="group flex w-full items-center justify-between gap-3 rounded-xl border border-ink/10 bg-white/70 px-3 py-2 text-left transition-colors hover:border-ink/25"
    >
      {label ? <span className="text-xs font-medium text-ink/75">{label}</span> : <span />}
      <span className="flex shrink-0 items-center gap-2">
        <span className={cn('font-mono text-[10px] font-bold', checked ? 'text-ink' : 'text-ink/40')}>
          {checked ? onLabel : offLabel}
        </span>
        <span className={cn('relative h-5 w-9 rounded-full transition-colors', checked ? tones[tone] : 'bg-ink/15')}>
          <span
            className={cn(
              'absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
              checked ? 'translate-x-[18px]' : 'translate-x-0.5',
            )}
          />
        </span>
      </span>
    </button>
  );
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  size = 'md',
  className,
}: {
  options: { value: T; label: ReactNode }[];
  value: T;
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {options.map((opt) => (
        <button
          key={String(opt.value)}
          type="button"
          onClick={() => onChange(opt.value)}
          className={cn(
            'rounded-full border px-3 py-1.5 text-xs font-semibold transition-all',
            size === 'sm' && 'px-2.5 py-1 text-[11px]',
            value === opt.value
              ? 'border-ink bg-ink text-paper-50 shadow-sm'
              : 'border-ink/12 bg-white/70 text-ink/65 hover:border-ink/30 hover:text-ink',
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function BitButton({
  value,
  onChange,
  label,
  tone = 'logic',
}: {
  value: boolean | number;
  onChange: (next: boolean) => void;
  label?: ReactNode;
  tone?: 'logic' | 'signal' | 'teal';
}) {
  const on = Boolean(value);
  const toneCls =
    tone === 'logic' ? 'bg-logic' : tone === 'signal' ? 'bg-signal' : 'bg-current';
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      aria-pressed={on}
      className={cn(
        'inline-flex min-w-[3rem] flex-col items-center justify-center gap-0.5 rounded-xl border px-3 py-2 font-mono transition-all active:scale-95',
        on
          ? `${toneCls} border-transparent text-white shadow-md`
          : 'border-ink/15 bg-white text-ink/60 hover:border-ink/35',
      )}
    >
      {label ? <span className="text-[9px] font-bold uppercase tracking-widest opacity-70">{label}</span> : null}
      <span className="text-base font-bold leading-none">{on ? '1' : '0'}</span>
    </button>
  );
}

export function Readout({
  label,
  value,
  unit,
  tone = 'ink',
  hint,
  className,
}: {
  label: ReactNode;
  value: ReactNode;
  unit?: string;
  tone?: 'ink' | 'signal' | 'teal' | 'logic' | 'volt' | 'good' | 'warn';
  hint?: ReactNode;
  className?: string;
}) {
  const toneCls = {
    ink: 'text-ink',
    signal: 'text-signal-dark',
    teal: 'text-current-dark',
    logic: 'text-logic-dark',
    volt: 'text-volt-dark',
    good: 'text-[#1e7a43]',
    warn: 'text-[#b45309]',
  }[tone];
  return (
    <div className={cn('rounded-xl border border-ink/10 bg-white/75 px-3 py-2', className)}>
      <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">{label}</div>
      <div className={cn('mt-0.5 font-mono text-lg font-bold leading-tight', toneCls)}>
        {value}
        {unit ? <span className="ml-1 text-[11px] font-semibold opacity-65">{unit}</span> : null}
      </div>
      {hint ? <div className="mt-0.5 text-[10px] leading-snug text-ink/50">{hint}</div> : null}
    </div>
  );
}

export function StatusPill({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: 'neutral' | 'good' | 'warn' | 'bad' | 'info';
  className?: string;
}) {
  const cls = {
    neutral: 'bg-ink/[0.06] text-ink/65 border-ink/10',
    good: 'bg-[#e4f3e8] text-[#1e6b39] border-[#1e6b39]/15',
    warn: 'bg-[#fdf1d7] text-[#98600b] border-[#98600b]/15',
    bad: 'bg-[#fde5df] text-[#b23a1b] border-[#b23a1b]/15',
    info: 'bg-logic-soft text-logic-dark border-logic/15',
  }[tone];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold', cls, className)}>
      {children}
    </span>
  );
}

export function LabFrame({
  children,
  className,
  tone = 'light',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border',
        tone === 'light' ? 'border-ink/10 bg-[#fbfaf6]' : 'border-white/10 bg-[#0b1824]',
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Small LED indicator with optional glow. */
export function Led({
  on,
  color = '#ee5b2b',
  size = 12,
  label,
}: {
  on: boolean;
  color?: string;
  size?: number;
  label?: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className="inline-block rounded-full border transition-all duration-200"
        style={{
          width: size,
          height: size,
          background: on ? color : '#d7d3c8',
          borderColor: on ? color : '#b9b3a5',
          boxShadow: on ? `0 0 10px ${color}88, inset 0 0 3px #fff8` : 'inset 0 1px 2px #0002',
        }}
      />
      {label ? <span className="font-mono text-[11px] font-semibold">{label}</span> : null}
    </span>
  );
}
