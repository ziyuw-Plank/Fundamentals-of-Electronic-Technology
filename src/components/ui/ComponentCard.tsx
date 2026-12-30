import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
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

  if (compact) {
    return (
      <Link
        to={`/component/${doc.id}`}
        className={cn('group flex min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 p-3 transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-card', className)}
      >
        <span className="flex h-14 w-16 shrink-0 items-center justify-center rounded-xl bg-paper-200/70 text-ink">
          <SymbolSVG name={doc.symbol} className="h-11 w-14" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex min-w-0 items-center gap-2">
            <span className="truncate font-display text-sm font-bold text-ink">{pick(doc.name)}</span>
            {learned && <Check className="h-3.5 w-3.5 shrink-0 text-[#1e7a43]" />}
          </span>
          <span className="mt-0.5 block truncate font-mono text-[10px] uppercase tracking-wide text-ink/45">{pick(doc.alias)}</span>
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal" />
      </Link>
    );
  }

  return (
    <Link
      to={`/component/${doc.id}`}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-lift',
        className,
      )}
    >
      <div className="paper-grid relative h-[172px] overflow-hidden border-b border-ink/10 bg-paper-100/60">
        <span className="pointer-events-none absolute -bottom-5 right-2 select-none font-display text-[92px] font-bold leading-none tracking-tighter text-ink/[0.055]">
          {String(doc.order).padStart(2, '0')}
        </span>
        <span className={cn('absolute left-4 top-4 h-2 w-2 rounded-full', categoryDot(doc.category))} />
        <div className="absolute right-3.5 top-3.5 flex items-center gap-1.5">
          {learned && (
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1e7a43] text-white shadow-sm">
              <Check className="h-3.5 w-3.5" />
            </span>
          )}
          <CourseBadge course={doc.course} />
        </div>
        <div className="flex h-full items-center justify-center px-8 pb-3 pt-5">
          <SymbolSVG
            name={doc.symbol}
            className="h-[112px] w-[150px] text-ink transition-transform duration-500 ease-out group-hover:scale-[1.08] group-hover:-rotate-1"
          />
        </div>
        <div className="absolute bottom-3 left-4 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/35">
          {pick(doc.alias)}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-[21px] font-bold leading-tight text-ink transition-colors group-hover:text-signal-dark">
              {pick(doc.name)}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <CategoryBadge category={doc.category} />
              <LevelBadge level={doc.level} />
            </div>
          </div>
          <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/10 text-ink/40 transition-all group-hover:border-signal group-hover:bg-signal group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-ink/60">{pick(doc.tagline)}</p>
        <div className="mt-4 flex items-center justify-between border-t border-dashed border-ink/10 pt-3 text-[11px] text-ink/40">
          <span className="font-mono uppercase tracking-wide">#{String(doc.order).padStart(2, '0')} · {t('common.component')}</span>
          <span className="transition-colors group-hover:text-signal-dark">{t('common.viewDetail')} →</span>
        </div>
      </div>
    </Link>
  );
}
