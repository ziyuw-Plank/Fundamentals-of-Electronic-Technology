import type { ReactNode } from 'react';
import { useLang } from '../../i18n/LanguageContext';
import type { Category, Course, Level } from '../../types';
import { cn } from '../../lib/utils';

export function CourseBadge({ course, className, solid = false }: { course: Course; className?: string; solid?: boolean }) {
  const { t } = useLang();
  const label = course === 'both' ? t('common.both') : t(`common.${course}Short`);
  const tone =
    course === 'analog'
      ? solid
        ? 'bg-current text-white border-current shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_14px_-8px_rgba(11,125,121,0.8)]'
        : 'bg-current-soft/80 text-current-dark border-current/20'
      : course === 'digital'
        ? solid
          ? 'bg-logic text-white border-logic shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_6px_14px_-8px_rgba(61,91,217,0.8)]'
          : 'bg-logic-soft/80 text-logic-dark border-logic/20'
        : 'bg-ink text-paper-50 border-ink';
  const dot = course === 'analog' ? 'bg-current' : course === 'digital' ? 'bg-logic' : 'bg-signal';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-[3px] font-mono text-[10px] font-bold uppercase tracking-[0.1em] whitespace-nowrap',
        tone,
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', solid ? (course === 'both' ? 'bg-signal-light' : 'bg-white/85') : dot)} aria-hidden="true" />
      {label}
    </span>
  );
}

export function CategoryBadge({ category, className }: { category: Category; className?: string }) {
  const { t } = useLang();
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-ink/[0.07] bg-ink/[0.04] px-2.5 py-[3px] text-[11px] font-medium leading-tight text-ink/70',
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', categoryDot(category))} aria-hidden="true" />
      {t(`cat.${category}`)}
    </span>
  );
}

export function categoryDot(category: Category): string {
  switch (category) {
    case 'passive':
      return 'bg-ink-400';
    case 'diode':
      return 'bg-signal';
    case 'transistor':
      return 'bg-current';
    case 'amplifier':
      return 'bg-current-light';
    case 'power':
      return 'bg-volt';
    case 'logic':
      return 'bg-logic';
    case 'combinational':
      return 'bg-logic-light';
    case 'sequential':
      return 'bg-[#8b5cf6]';
    default:
      return 'bg-[#d946ef]';
  }
}

export function LevelBadge({ level, className }: { level: Level; className?: string }) {
  const { t } = useLang();
  const tone =
    level === 'beginner'
      ? 'bg-[#e4f3e8] text-[#256b3a] border-[#256b3a]/15'
      : level === 'core'
        ? 'bg-volt-soft text-volt-dark border-volt/25'
        : 'bg-[#f2e8ff] text-[#6b35b5] border-[#6b35b5]/15';
  const dot =
    level === 'beginner' ? 'bg-[#2f8a4c]' : level === 'core' ? 'bg-volt' : 'bg-[#7c4dcc]';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-[3px] text-[11px] font-semibold leading-tight',
        tone,
        className,
      )}
    >
      <span className={cn('h-1 w-1 rounded-full', dot)} aria-hidden="true" />
      {t(`common.${level}`)}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  align = 'left',
  light = false,
  className,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn('mb-8 flex flex-col gap-3.5 sm:mb-10', align === 'center' && 'items-center text-center', className)}>
      {eyebrow && (
        <span className={light ? 'eyebrow-light' : 'eyebrow'}>
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className={cn('absolute inline-flex h-full w-full animate-ping-soft rounded-full', light ? 'bg-signal-light' : 'bg-signal')} />
            <span className={cn('relative inline-flex h-1.5 w-1.5 rounded-full', light ? 'bg-signal-light' : 'bg-signal')} />
          </span>
          {eyebrow}
          <span className={cn('h-px w-8', light ? 'bg-paper/25' : 'bg-ink/15')} aria-hidden="true" />
        </span>
      )}
      <h2 className={cn('section-title text-balance', light && 'text-paper-50')}>{title}</h2>
      {desc && (
        <p className={cn('max-w-2xl text-pretty text-[15px] leading-relaxed text-ink/60 sm:text-base', light && 'text-paper/65', align === 'center' && 'mx-auto')}>
          {desc}
        </p>
      )}
      {children}
    </div>
  );
}
