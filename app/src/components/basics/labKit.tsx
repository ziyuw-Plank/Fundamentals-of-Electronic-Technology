import type { ReactNode } from 'react';
import { Lightbulb } from 'lucide-react';
import { useL } from '../../i18n/LanguageContext';
import { cn } from '../../lib/utils';

/* Shared building blocks for the Logic Lab tools. */

export function ToolHeading({
  index,
  icon,
  title,
  desc,
  className,
}: {
  index: string;
  icon: ReactNode;
  title: string;
  desc: string;
  className?: string;
}) {
  return (
    <div className={cn('flex items-start gap-3.5 sm:gap-4', className)}>
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper-50 shadow-sm sm:h-14 sm:w-14">
        {icon}
        <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border border-ink/10 bg-signal px-1 font-mono text-[9px] font-bold text-white">
          {index}
        </span>
      </div>
      <div className="min-w-0">
        <h2 className="text-balance font-display text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
          {title}
        </h2>
        <p className="mt-1 max-w-3xl text-pretty text-[13px] leading-relaxed text-ink/60 sm:text-sm">
          {desc}
        </p>
      </div>
    </div>
  );
}

export function ExamTip({ children }: { children: ReactNode }) {
  const L = useL();
  return (
    <aside className="relative overflow-hidden rounded-2xl border border-volt/35 bg-gradient-to-br from-volt-soft/90 via-[#fefaf0] to-paper-50 px-4 py-3.5 sm:px-5">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 -top-6 font-display text-[6rem] font-bold leading-none text-volt/10"
      >
        !
      </span>
      <div className="relative flex items-start gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-volt/30 bg-white/70 text-volt-dark">
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-volt-dark">
            {L('考场提示', 'Exam tip', '試験のポイント', '시험 포인트')}
          </div>
          <div className="mt-1 text-[13px] leading-relaxed text-ink/75">{children}</div>
        </div>
      </div>
    </aside>
  );
}

/** Small labelled metric used in tool summary strips. */
export function MiniStat({
  label,
  value,
  tone = 'ink',
}: {
  label: ReactNode;
  value: ReactNode;
  tone?: 'ink' | 'signal' | 'teal' | 'logic' | 'volt';
}) {
  const toneCls = {
    ink: 'text-ink',
    signal: 'text-signal-dark',
    teal: 'text-current-dark',
    logic: 'text-logic-dark',
    volt: 'text-volt-dark',
  }[tone];
  return (
    <div className="rounded-xl border border-ink/10 bg-white/70 px-3 py-2">
      <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">{label}</div>
      <div className={cn('mt-0.5 font-mono text-[15px] font-bold leading-tight', toneCls)}>{value}</div>
    </div>
  );
}

/** Section eyebrow used inside lab panels. */
export function PanelLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45', className)}>
      {children}
    </div>
  );
}
