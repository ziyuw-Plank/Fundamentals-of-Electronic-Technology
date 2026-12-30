import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { ComponentDoc } from '../../types';
import { useLang } from '../../i18n/LanguageContext';
import { useProgress } from '../../lib/progress';
import { cn } from '../../lib/utils';
import { CategoryBadge, CourseBadge, LevelBadge, categoryDot } from './Badges';
import { SymbolSVG } from './symbols';

export function ComponentCard({ doc, className, compact = false }: { doc: ComponentDoc; className?: string; compact?: boolean }) {
  const { pick, t } = useLang();
  const { isLearned } = useProgress();
  const learned = isLearned(doc.id);
  const num = String(doc.order).padStart(2, '0');
  const accent =
    doc.course === 'analog' ? 'bg-current' : doc.course === 'digital' ? 'bg-logic' : 'bg-signal';
  const accentText =
    doc.course === 'analog' ? 'group-hover:text-current-dark' : doc.course === 'digital' ? 'group-hover:text-logic-dark' : 'group-hover:text-signal-dark';

  if (compact) {
    return (
      <Link
        to={`/component/${doc.id}`}
        className={cn(
          'group relative flex min-w-0 items-center gap-3.5 overflow-hidden rounded-2xl border border-ink/[0.09] bg-paper-50 p-3 pr-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_1px_2px_rgba(12,26,38,0.04)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-ink/20 hover:bg-paper-25 hover:shadow-card',
          className,
        )}
      >
        <span className="dot-grid-fine relative flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-ink/[0.07] bg-paper-100/70 text-ink">
          <span className={cn('absolute left-0 top-0 h-full w-[2.5px]', accent)} aria-hidden="true" />
          <SymbolSVG name={doc.symbol} className="h-10 w-12 transition-transform duration-500 ease-expo group-hover:scale-110" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex min-w-0 items-center gap-2">
            <span className="truncate font-display text-[15px] font-bold leading-tight text-ink transition-colors group-hover:text-ink-800">{pick(doc.name)}</span>
            {learned && (
              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1e7a43] text-white" title={t('common.learned')}>
                <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
              </span>
            )}
          </span>
          <span className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/45">
            <span className={cn('h-1 w-1 rounded-full', categoryDot(doc.category))} aria-hidden="true" />
            <span className="truncate">{pick(doc.alias)}</span>
          </span>
        </span>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-paper-25 text-ink/40 transition-all duration-300 ease-expo group-hover:border-ink group-hover:bg-ink group-hover:text-paper-50">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Link>
    );
  }

  return (
    <Link
      to={`/component/${doc.id}`}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-ink/[0.09] bg-paper-50 shadow-card transition-[transform,box-shadow,border-color] duration-500 ease-expo hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-lift',
        className,
      )}
    >
      {/* Symbol stage */}
      <div className="relative h-[178px] shrink-0 overflow-hidden border-b border-ink/[0.08] bg-gradient-to-b from-paper-200/70 via-paper-100/60 to-paper-50">
        <div className="dot-grid-fine pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.9),transparent_62%)]" aria-hidden="true" />
        {/* accent sweep line */}
        <span className={cn('absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-expo group-hover:scale-x-100', accent)} aria-hidden="true" />
        {/* registration marks */}
        <span className="reg-marks pointer-events-none absolute inset-0 text-ink/70" aria-hidden="true" />
        {/* ghost index */}
        <span
          className="pointer-events-none absolute -bottom-5 right-1 select-none font-display text-[108px] font-bold leading-none tracking-[-0.06em] text-ink/[0.055] transition-transform duration-700 ease-expo group-hover:-translate-x-1 group-hover:-translate-y-1"
          aria-hidden="true"
        >
          {num}
        </span>

        <div className="absolute left-4 top-3.5 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/40">
          <span className={cn('relative flex h-2 w-2', '')} aria-hidden="true">
            <span className={cn('absolute inline-flex h-full w-full rounded-full opacity-50 transition-transform duration-500 group-hover:scale-[2.2]', categoryDot(doc.category))} />
            <span className={cn('relative inline-flex h-2 w-2 rounded-full', categoryDot(doc.category))} />
          </span>
          <span>No. {num}</span>
        </div>

        <div className="absolute right-3.5 top-3 flex items-center gap-1.5">
          {learned && (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1e7a43] text-white shadow-[0_0_0_2px_rgba(251,249,244,0.9)] animate-pop">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
          )}
          <CourseBadge course={doc.course} />
        </div>

        <div className="relative flex h-full items-center justify-center px-8 pb-4 pt-6">
          <SymbolSVG
            name={doc.symbol}
            className="h-[110px] w-[152px] text-ink drop-shadow-[0_1px_0_rgba(255,255,255,0.8)] transition-transform duration-700 ease-expo group-hover:-rotate-2 group-hover:scale-[1.07]"
          />
        </div>

        <div className="absolute bottom-3 left-4 max-w-[62%] truncate font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/40">
          {pick(doc.alias)}
        </div>
        <span className="ruler absolute bottom-3 right-4 w-14 opacity-50" aria-hidden="true" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className={cn('min-w-0 font-display text-[21px] font-bold leading-[1.15] tracking-[-0.02em] text-ink transition-colors duration-300', accentText)}>
            {pick(doc.name)}
          </h3>
          <span className={cn('mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-paper-25 text-ink/45 transition-all duration-300 ease-expo group-hover:border-transparent group-hover:text-white', doc.course === 'analog' ? 'group-hover:bg-current' : doc.course === 'digital' ? 'group-hover:bg-logic' : 'group-hover:bg-signal')}>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <CategoryBadge category={doc.category} />
          <LevelBadge level={doc.level} />
        </div>
        <p className="mt-3.5 line-clamp-2 text-[13px] leading-[1.7] text-ink/60">{pick(doc.tagline)}</p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-dashed border-ink/10 pt-3.5 text-[11px] text-ink/40">
          <span className="truncate font-mono uppercase tracking-[0.1em]">#{num} · {t('common.component')}</span>
          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-ink/50 transition-colors duration-300 group-hover:text-ink">
            {t('common.viewDetail')}
            <ArrowRight className="h-3 w-3 transition-transform duration-300 ease-expo group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
