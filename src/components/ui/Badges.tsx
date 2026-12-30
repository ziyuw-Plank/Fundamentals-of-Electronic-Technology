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
        ? 'bg-current text-white border-current'
        : 'bg-current-soft text-current-dark border-current/20'
      : course === 'digital'
        ? solid
          ? 'bg-logic text-white border-logic'
          : 'bg-logic-soft text-logic-dark border-logic/20'
        : 'bg-ink text-paper-50 border-ink';
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider', tone, className)}>
      {label}
    </span>
  );
}

export function CategoryBadge({ category, className }: { category: Category; className?: string }) {
  const { t } = useLang();
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full bg-ink/[0.055] px-2.5 py-1 text-[11px] font-medium text-ink/70', className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', categoryDot(category))} />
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
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold', tone, className)}>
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
    <div className={cn('mb-8 flex flex-col gap-3 sm:mb-10', align === 'center' && 'items-center text-center', className)}>
      {eyebrow && <span className={light ? 'eyebrow-light' : 'eyebrow'}><span className="h-px w-5 bg-current opacity-60" />{eyebrow}</span>}
      <h2 className={cn('section-title text-balance', light && 'text-paper-50')}>{title}</h2>
      {desc && <p className={cn('max-w-2xl text-[15px] leading-relaxed text-ink/65', light && 'text-paper/65', align === 'center' && 'mx-auto')}>{desc}</p>}
      {children}
    </div>
  );
}
