import type { CSSProperties, ReactNode } from 'react';
import { cn } from '../../lib/utils';

/* ------------------------------------------------------------------ */
/* Shared, dependency-free controls used by every interactive lab.    */
/* Design goal: consistent behavior + instrument-grade styling across  */
/* all lab engines. Every export keeps its original props/API.         */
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
  const pct = max > min ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) : 0;
  const toneClass =
    color === 'teal' ? 'range-teal' : color === 'logic' ? 'range-logic' : color === 'volt' ? 'range-volt' : '';
  return (
    <label className={cn('block select-none', disabled && 'opacity-50')}>
      <span className="lab-control-label mb-2">
        <span className="text-[12px] font-medium leading-snug text-ink/70">{label}</span>
        <span className="lab-value">
          {display}
          {unit ? <span className="ml-0.5 opacity-65">{unit}</span> : null}
        </span>
      </span>
      <span className="lab-slider block">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value))}
          className={toneClass}
          style={{ '--range-pct': `${pct}%` } as CSSProperties}
          aria-label={typeof label === 'string' ? label : undefined}
        />
        <span className="lab-ticks" aria-hidden="true" />
      </span>
      <span className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[10px] tabular-nums text-ink/40">
        <span>{formatBound(min)}</span>
        {hint ? <span className="min-w-0 truncate text-center font-sans text-[10.5px] text-ink/45">{hint}</span> : null}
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
    signal: 'bg-signal shadow-[inset_0_1px_2px_rgba(0,0,0,0.28),0_2px_8px_-2px_rgba(238,91,43,0.7)]',
    teal: 'bg-current shadow-[inset_0_1px_2px_rgba(0,0,0,0.28),0_2px_8px_-2px_rgba(11,125,121,0.7)]',
    logic: 'bg-logic shadow-[inset_0_1px_2px_rgba(0,0,0,0.28),0_2px_8px_-2px_rgba(61,91,217,0.7)]',
    volt: 'bg-volt shadow-[inset_0_1px_2px_rgba(0,0,0,0.22),0_2px_8px_-2px_rgba(232,165,32,0.7)]',
  };
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="group flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border border-ink/10 bg-gradient-to-b from-white to-paper-50 px-3.5 py-2.5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(12,26,38,0.05)] transition-all duration-200 ease-swift hover:border-ink/25 hover:shadow-key active:scale-[0.995]"
    >
      {label ? <span className="min-w-0 text-xs font-medium leading-snug text-ink/75">{label}</span> : <span />}
      <span className="flex shrink-0 items-center gap-2">
        <span className={cn('font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] transition-colors', checked ? 'text-ink' : 'text-ink/35')}>
          {checked ? onLabel : offLabel}
        </span>
        <span
          className={cn(
            'relative h-5 w-9 rounded-full border transition-colors duration-300',
            checked ? cn('border-transparent', tones[tone]) : 'border-ink/10 bg-ink/[0.13] shadow-[inset_0_1px_2px_rgba(12,26,38,0.18)]',
          )}
        >
          <span
            className={cn(
              'absolute left-0.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-white shadow-[0_1px_2px_rgba(12,26,38,0.35),inset_0_-1px_0_rgba(12,26,38,0.1)] transition-transform duration-300 ease-spring',
              checked ? 'translate-x-[17px]' : 'translate-x-0',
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
    <div className={cn('inline-flex flex-wrap gap-1 rounded-xl border border-ink/10 bg-ink/[0.045] p-1 shadow-inset', className)}>
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              'select-none rounded-lg border font-semibold transition-all duration-200 ease-swift active:scale-[0.97]',
              size === 'sm' ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs',
              active
                ? 'border-ink/10 bg-paper-25 text-ink shadow-key'
                : 'border-transparent text-ink/55 hover:bg-white/55 hover:text-ink',
            )}
          >
            {opt.label}
          </button>
        );
      })}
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
    tone === 'logic'
      ? 'bg-gradient-to-b from-logic-light to-logic border-logic-dark/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_3px_0_#1c2e82,0_8px_14px_-6px_rgba(61,91,217,0.6)]'
      : tone === 'signal'
        ? 'bg-gradient-to-b from-signal-light to-signal border-signal-dark/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_3px_0_#9c3212,0_8px_14px_-6px_rgba(238,91,43,0.6)]'
        : 'bg-gradient-to-b from-current-light to-current border-current-dark/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_3px_0_#064a47,0_8px_14px_-6px_rgba(11,125,121,0.6)]';
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      aria-pressed={on}
      className={cn(
        'inline-flex min-h-[3rem] min-w-[3.25rem] select-none flex-col items-center justify-center gap-0.5 rounded-xl border px-3 py-2 font-mono transition-all duration-150 active:translate-y-[2px] active:scale-[0.97]',
        on
          ? cn('text-white', toneCls)
          : 'border-ink/15 bg-gradient-to-b from-white to-paper-100 text-ink/60 shadow-key hover:border-ink/30 hover:text-ink',
      )}
    >
      {label ? <span className="text-[9px] font-bold uppercase tracking-widest opacity-70">{label}</span> : null}
      <span className="text-base font-bold leading-none">{on ? '1' : '0'}</span>
    </button>
  );
}

const READOUT_TONES = {
  ink: { text: 'text-ink', bar: 'bg-ink', led: 'bg-ink/70' },
  signal: { text: 'text-signal-dark', bar: 'bg-signal', led: 'bg-signal' },
  teal: { text: 'text-current-dark', bar: 'bg-current', led: 'bg-current' },
  logic: { text: 'text-logic-dark', bar: 'bg-logic', led: 'bg-logic' },
  volt: { text: 'text-volt-dark', bar: 'bg-volt', led: 'bg-volt' },
  good: { text: 'text-[#1e7a43]', bar: 'bg-[#1e7a43]', led: 'bg-[#2f8a4c]' },
  warn: { text: 'text-[#b45309]', bar: 'bg-[#b45309]', led: 'bg-[#d97706]' },
} as const;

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
  const t = READOUT_TONES[tone];
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-ink/[0.09] bg-gradient-to-b from-paper-25 to-paper-50 px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_1px_2px_rgba(12,26,38,0.04)]',
        className,
      )}
    >
      <span className={cn('absolute inset-y-0 left-0 w-[3px]', t.bar)} aria-hidden="true" />
      <div className="flex items-center gap-1.5 text-[9.5px] font-semibold uppercase leading-tight tracking-[0.13em] text-ink/45">
        <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', t.led)} aria-hidden="true" />
        <span className="min-w-0">{label}</span>
      </div>
      <div className={cn('mt-1 font-mono text-[19px] font-bold leading-tight tracking-[-0.02em] tabular-nums', t.text)}>
        {value}
        {unit ? <span className="ml-1 text-[11px] font-semibold tracking-normal opacity-60">{unit}</span> : null}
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
    neutral: 'bg-ink/[0.055] text-ink/65 border-ink/10',
    good: 'bg-[#e4f3e8] text-[#1e6b39] border-[#1e6b39]/15',
    warn: 'bg-[#fdf1d7] text-[#98600b] border-[#98600b]/15',
    bad: 'bg-[#fde5df] text-[#b23a1b] border-[#b23a1b]/15',
    info: 'bg-logic-soft text-logic-dark border-logic/15',
  }[tone];
  const led = {
    neutral: 'bg-ink/35',
    good: 'bg-[#2f8a4c]',
    warn: 'bg-[#c57a0a]',
    bad: 'bg-[#c84016]',
    info: 'bg-logic',
  }[tone];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold leading-tight shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]',
        cls,
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', led)} aria-hidden="true" />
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
        'relative overflow-hidden rounded-[1.4rem] border',
        tone === 'light'
          ? 'border-ink/[0.09] bg-paper-25 shadow-card'
          : 'border-white/10 bg-[#0a1723] shadow-bezel',
        className,
      )}
    >
      <span
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 z-[1] h-px',
          tone === 'light' ? 'bg-white/90' : 'bg-white/15',
        )}
        aria-hidden="true"
      />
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
        className="inline-block shrink-0 rounded-full border transition-all duration-200"
        style={{
          width: size,
          height: size,
          background: on
            ? `radial-gradient(circle at 35% 30%, rgba(255,255,255,0.75) 0 14%, transparent 22%), ${color}`
            : 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.7) 0 14%, transparent 22%), #d7d3c8',
          borderColor: on ? color : '#b9b3a5',
          boxShadow: on
            ? `0 0 10px ${color}88, inset 0 0 3px #fff8, 0 1px 1px rgba(12,26,38,0.3)`
            : 'inset 0 1px 2px #0002',
        }}
      />
      {label ? <span className="font-mono text-[11px] font-semibold">{label}</span> : null}
    </span>
  );
}
