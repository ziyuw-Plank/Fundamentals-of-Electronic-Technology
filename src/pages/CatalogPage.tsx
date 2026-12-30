import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  Globe,
  LayoutGrid,
  RotateCcw,
  Search,
  SearchX,
  X,
} from 'lucide-react';
import { components } from '../data/components';
import { LANGS, type Category, type ComponentDoc, type Course, type Level } from '../types';
import { useLang, useL } from '../i18n/LanguageContext';
import { useProgress } from '../lib/progress';
import { cn } from '../lib/utils';
import { ComponentCard } from '../components/ui/ComponentCard';
import { categoryDot } from '../components/ui/Badges';

const CATEGORIES: Category[] = [
  'passive',
  'diode',
  'transistor',
  'amplifier',
  'power',
  'logic',
  'combinational',
  'sequential',
  'mixed',
];

const LEVELS: Level[] = ['beginner', 'core', 'advanced'];

type SortKey = 'order' | 'name' | 'unlearned';
type CourseFilter = 'all' | 'analog' | 'digital';
type LevelFilter = 'all' | Level;
type CategoryFilter = 'all' | Category;

function parseCourse(value: string | null): CourseFilter {
  return value === 'analog' || value === 'digital' ? value : 'all';
}

function parseCategory(value: string | null): CategoryFilter {
  return value !== null && (CATEGORIES as string[]).includes(value) ? (value as Category) : 'all';
}

function parseLevel(value: string | null): LevelFilter {
  return value === 'beginner' || value === 'core' || value === 'advanced' ? value : 'all';
}

function parseSort(value: string | null): SortKey {
  return value === 'name' || value === 'unlearned' ? value : 'order';
}

function normalizeText(value: string): string {
  return value.toLowerCase().normalize('NFKC');
}

function matchesCourse(course: Course, filter: CourseFilter): boolean {
  if (filter === 'all') return true;
  return course === filter || course === 'both';
}

/** Names, aliases, and taglines in all four languages, plus id and schematic symbol key. */
function buildSearchHaystack(doc: ComponentDoc): string {
  return normalizeText(
    [
      doc.id,
      doc.symbol,
      doc.name.zh,
      doc.name.en,
      doc.name.ja,
      doc.name.ko,
      doc.alias.zh,
      doc.alias.en,
      doc.alias.ja,
      doc.alias.ko,
      doc.tagline.zh,
      doc.tagline.en,
      doc.tagline.ja,
      doc.tagline.ko,
    ]
      .filter(Boolean)
      .join(' '),
  );
}

const SEARCH_HAYSTACKS = new Map<string, string>(components.map((doc) => [doc.id, buildSearchHaystack(doc)]));

const CATEGORY_COUNTS = CATEGORIES.reduce<Record<Category, number>>(
  (counts, category) => {
    counts[category] = components.filter((doc) => doc.category === category).length;
    return counts;
  },
  {} as Record<Category, number>,
);

const courseCounts = {
  total: components.length,
  analog: components.filter((doc) => doc.course === 'analog' || doc.course === 'both').length,
  digital: components.filter((doc) => doc.course === 'digital' || doc.course === 'both').length,
};

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

const CHIP_BASE =
  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200';

export default function CatalogPage() {
  const { t, pick, lang } = useLang();
  const l = useL();
  const { learned } = useProgress();
  const [searchParams, setSearchParams] = useSearchParams();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const pendingQ = useRef<Set<string>>(new Set());

  const qParam = searchParams.get('q') ?? '';
  const course = parseCourse(searchParams.get('course'));
  const category = parseCategory(searchParams.get('category'));
  const level = parseLevel(searchParams.get('level'));
  const sort = parseSort(searchParams.get('sort'));

  // The text field keeps local state so typing stays snappy while the URL catches up;
  // URL updates from outside (footer links, refresh, clear) flow back into the field.
  const [searchText, setSearchText] = useState(qParam);

  useEffect(() => {
    if (pendingQ.current.has(qParam)) {
      pendingQ.current.delete(qParam);
      return;
    }
    setSearchText(qParam);
  }, [qParam]);

  // Press "/" to jump into the catalog search field.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      if (event.defaultPrevented) return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) return;
      }
      event.preventDefault();
      searchInputRef.current?.focus();
      searchInputRef.current?.select();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updateParams = useCallback(
    (mutate: (next: URLSearchParams) => void) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutate(next);
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const updateQuery = useCallback(
    (value: string) => {
      setSearchText(value);
      if (value !== qParam) pendingQ.current.add(value);
      updateParams((next) => {
        if (value === '') next.delete('q');
        else next.set('q', value);
      });
    },
    [qParam, updateParams],
  );

  const setFilter = (key: 'course' | 'category' | 'level' | 'sort', value: string, defaultValue: string) => {
    updateParams((next) => {
      if (value === defaultValue) next.delete(key);
      else next.set(key, value);
    });
  };

  const clearAll = () => {
    setSearchText('');
    if (qParam !== '') pendingQ.current.add('');
    updateParams((next) => {
      next.delete('q');
      next.delete('course');
      next.delete('category');
      next.delete('level');
      next.delete('sort');
    });
  };

  const learnedSet = useMemo(() => new Set(learned), [learned]);
  const learnedCount = useMemo(
    () => components.reduce((count, doc) => count + (learnedSet.has(doc.id) ? 1 : 0), 0),
    [learnedSet],
  );
  const learnedPercent = courseCounts.total > 0 ? Math.round((learnedCount / courseCounts.total) * 100) : 0;

  const results = useMemo(() => {
    const tokens = normalizeText(qParam).trim().split(/\s+/).filter(Boolean);
    const filtered = components.filter((doc) => {
      if (!matchesCourse(doc.course, course)) return false;
      if (category !== 'all' && doc.category !== category) return false;
      if (level !== 'all' && doc.level !== level) return false;
      if (tokens.length > 0) {
        const haystack = SEARCH_HAYSTACKS.get(doc.id) ?? '';
        if (!tokens.every((token) => haystack.includes(token))) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (sort === 'name') {
        return pick(a.name).localeCompare(pick(b.name), lang) || a.order - b.order;
      }
      if (sort === 'unlearned') {
        const learnedDiff = Number(learnedSet.has(a.id)) - Number(learnedSet.has(b.id));
        if (learnedDiff !== 0) return learnedDiff;
      }
      return a.order - b.order;
    });

    return filtered;
  }, [qParam, course, category, level, sort, lang, learnedSet, pick]);

  const trimmedQuery = qParam.trim();
  const hasFilters = trimmedQuery !== '' || course !== 'all' || category !== 'all' || level !== 'all' || sort !== 'order';

  const stats = [
    { key: 'total', value: courseCounts.total, suffix: '', label: t('common.components'), bar: 'bg-signal' },
    { key: 'analog', value: courseCounts.analog, suffix: '', label: t('common.analog'), bar: 'bg-current' },
    { key: 'digital', value: courseCounts.digital, suffix: '', label: t('common.digital'), bar: 'bg-logic' },
    {
      key: 'learned',
      value: learnedCount,
      suffix: `/ ${pad2(courseCounts.total)}`,
      label: t('common.learned'),
      bar: 'bg-[#1e7a43]',
    },
  ];

  const courseOptions: { value: CourseFilter; label: string; count: number; dot?: string; title?: string }[] = [
    { value: 'all', label: t('catalog.all'), count: courseCounts.total },
    {
      value: 'analog',
      label: t('common.analogShort'),
      count: courseCounts.analog,
      dot: 'bg-current',
      title: t('common.analog'),
    },
    {
      value: 'digital',
      label: t('common.digitalShort'),
      count: courseCounts.digital,
      dot: 'bg-logic',
      title: t('common.digital'),
    },
  ];

  const levelOptions: { value: LevelFilter; label: string }[] = [
    { value: 'all', label: t('catalog.all') },
    ...LEVELS.map((lv): { value: LevelFilter; label: string } => ({ value: lv, label: t(`common.${lv}`) })),
  ];

  const activeTokens: { key: string; label: string; icon: ReactNode; onRemove: () => void }[] = [];
  if (trimmedQuery !== '') {
    activeTokens.push({
      key: 'q',
      label: `“${trimmedQuery}”`,
      icon: <Search className="h-3.5 w-3.5 shrink-0 text-ink/40" aria-hidden="true" />,
      onRemove: () => updateQuery(''),
    });
  }
  if (course !== 'all') {
    activeTokens.push({
      key: 'course',
      label: course === 'analog' ? t('common.analog') : t('common.digital'),
      icon: (
        <span
          className={cn('h-2 w-2 shrink-0 rounded-full', course === 'analog' ? 'bg-current' : 'bg-logic')}
          aria-hidden="true"
        />
      ),
      onRemove: () => setFilter('course', 'all', 'all'),
    });
  }
  if (category !== 'all') {
    activeTokens.push({
      key: 'category',
      label: t(`cat.${category}`),
      icon: <span className={cn('h-2 w-2 shrink-0 rounded-full', categoryDot(category))} aria-hidden="true" />,
      onRemove: () => setFilter('category', 'all', 'all'),
    });
  }
  if (level !== 'all') {
    activeTokens.push({
      key: 'level',
      label: t(`common.${level}`),
      icon: <span className="h-2 w-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />,
      onRemove: () => setFilter('level', 'all', 'all'),
    });
  }
  if (sort !== 'order') {
    activeTokens.push({
      key: 'sort',
      label: `${t('catalog.sortBy')} · ${sort === 'name' ? t('catalog.sortName') : t('catalog.sortLearned')}`,
      icon: <ArrowUpDown className="h-3.5 w-3.5 shrink-0 text-ink/40" aria-hidden="true" />,
      onRemove: () => setFilter('sort', 'order', 'order'),
    });
  }

  return (
    <div className="pb-8 sm:pb-12">
      {/* Intro band */}
      <section className="container-page pt-6 sm:pt-8" aria-labelledby="catalog-title">
        <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-paper-50 shadow-card">
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-signal via-signal-light to-volt"
            aria-hidden="true"
          />
          <div
            className="paper-grid pointer-events-none absolute inset-0 opacity-60"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 55%, black)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 55%, black)',
            }}
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-4 hidden select-none font-display text-[10rem] font-bold leading-none tracking-tighter text-ink/[0.045] lg:block"
          >
            {pad2(courseCounts.total)}
          </span>

          <div className="relative px-5 pb-8 pt-8 sm:px-10 sm:pb-10 sm:pt-11 lg:px-14 lg:pb-12 lg:pt-12">
            <div className="flex items-center gap-3">
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                {t('catalog.eyebrow')}
              </span>
              <span className="hidden h-px flex-1 bg-ink/10 sm:block" aria-hidden="true" />
              <span className="hidden items-center gap-1 sm:inline-flex" aria-hidden="true">
                {CATEGORIES.map((cat) => (
                  <span key={cat} className={cn('h-1.5 w-4 rounded-full', categoryDot(cat))} />
                ))}
              </span>
            </div>

            <h1
              id="catalog-title"
              className="mt-5 max-w-4xl text-balance font-display text-[2.35rem] font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3.1rem] lg:text-[3.65rem]"
            >
              {t('catalog.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-ink/60 sm:text-base">
              {t('catalog.subtitle')}
            </p>
          </div>

          <div className="relative grid grid-cols-2 border-t border-ink/10 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.key}
                className={cn(
                  'px-5 py-4 sm:px-8 sm:py-5',
                  index % 2 === 1 && 'border-l border-ink/10',
                  index >= 2 && 'border-t border-ink/10 sm:border-t-0',
                  index > 0 && index % 2 === 0 && 'sm:border-l sm:border-ink/10',
                )}
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[2rem] font-bold leading-none tracking-tight text-ink tabular-nums sm:text-[2.15rem]">
                    {pad2(stat.value)}
                  </span>
                  {stat.suffix && <span className="font-mono text-[11px] font-medium text-ink/35">{stat.suffix}</span>}
                </div>
                <div className="mt-2.5 flex items-center gap-2 text-[11.5px] font-medium leading-tight text-ink/55">
                  {stat.key === 'learned' ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1e7a43]" aria-hidden="true" />
                  ) : (
                    <span className={cn('h-1 w-4 shrink-0 rounded-full', stat.bar)} aria-hidden="true" />
                  )}
                  <span>{stat.label}</span>
                  {stat.key === 'learned' && (
                    <span className="ml-auto font-mono text-[10px] font-semibold tabular-nums text-ink/35">
                      {learnedPercent}%
                    </span>
                  )}
                </div>
                {stat.key === 'learned' && (
                  <div
                    className="mt-3 h-1.5 w-full max-w-[200px] overflow-hidden rounded-full bg-ink/10"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={courseCounts.total}
                    aria-valuenow={learnedCount}
                    aria-label={t('common.learned')}
                  >
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-signal to-volt transition-[width] duration-500"
                      style={{ width: `${learnedPercent}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search, sort, and filters */}
      <section
        className="container-page mt-6 sm:mt-8"
        aria-label={l('筛选与排序', 'Filter and sort', '絞り込みと並び替え', '필터 및 정렬')}
      >
        <div className="rounded-[1.75rem] border border-ink/10 bg-paper-50 p-4 shadow-card sm:p-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <form
              role="search"
              aria-label={t('nav.search')}
              onSubmit={(event) => event.preventDefault()}
              className="relative min-w-0 flex-1"
            >
              <label htmlFor="catalog-search" className="sr-only">
                {t('nav.search')}
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="catalog-search"
                type="text"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                spellCheck={false}
                value={searchText}
                onChange={(event) => updateQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
                    if (searchText !== '') {
                      event.preventDefault();
                      updateQuery('');
                    } else {
                      event.currentTarget.blur();
                    }
                  }
                }}
                placeholder={l(
                  '搜索元件名、别名、符号或编号…',
                  'Search names, aliases, symbols, or IDs…',
                  '名前・別名・記号・ID で検索…',
                  '이름, 별칭, 기호, ID로 검색…',
                )}
                className="h-12 w-full rounded-2xl border border-ink/10 bg-white/75 pl-11 pr-12 text-sm font-medium text-ink shadow-[inset_0_1px_2px_rgba(12,26,38,0.04)] transition-colors placeholder:font-normal placeholder:text-ink/35 hover:border-ink/25 focus:border-signal/60 focus:bg-white"
              />
              {searchText !== '' ? (
                <button
                  type="button"
                  onClick={() => {
                    updateQuery('');
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink"
                  aria-label={l('清空搜索', 'Clear search', '検索をクリア', '검색어 지우기')}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <kbd
                  className="kbd pointer-events-none absolute right-3.5 top-1/2 hidden -translate-y-1/2 sm:inline-flex"
                  aria-hidden="true"
                >
                  /
                </kbd>
              )}
            </form>

            <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0 lg:flex-nowrap">
              <div className="relative min-w-[11rem] flex-1 lg:w-56 lg:flex-none">
                <label htmlFor="catalog-sort" className="sr-only">
                  {t('catalog.sortBy')}
                </label>
                <ArrowUpDown
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                  aria-hidden="true"
                />
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(event) => setFilter('sort', parseSort(event.target.value), 'order')}
                  className="h-12 w-full cursor-pointer appearance-none rounded-2xl border border-ink/10 bg-white/75 pl-10 pr-9 text-[13px] font-semibold text-ink/80 transition-colors hover:border-ink/25 focus:border-signal/60"
                >
                  <option value="order">{t('catalog.sortOrder')}</option>
                  <option value="name">{t('catalog.sortName')}</option>
                  <option value="unlearned">{t('catalog.sortLearned')}</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                  aria-hidden="true"
                />
              </div>
              <button
                type="button"
                onClick={clearAll}
                disabled={!hasFilters}
                className="inline-flex h-12 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl border border-ink/10 bg-white/75 px-4 text-xs font-semibold text-ink/65 transition-all hover:border-ink/25 hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-40"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('catalog.clear')}</span>
              </button>
            </div>
          </div>

          <div className="mt-5 space-y-4 border-t border-dashed border-ink/10 pt-5">
            <div className="grid gap-4 lg:grid-cols-2 lg:gap-8">
              {/* Course */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <span
                  id="catalog-course-label"
                  className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40 sm:w-24"
                >
                  {t('catalog.filterCourse')}
                </span>
                <div className="segmented" role="group" aria-labelledby="catalog-course-label">
                  {courseOptions.map((option) => {
                    const active = course === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        data-active={active}
                        aria-pressed={active}
                        title={option.title}
                        onClick={() => setFilter('course', option.value, 'all')}
                        className="inline-flex items-center gap-1.5 px-4 py-2"
                      >
                        {option.dot && (
                          <span className={cn('h-1.5 w-1.5 rounded-full', option.dot)} aria-hidden="true" />
                        )}
                        <span>{option.label}</span>
                        <span
                          className={cn(
                            'font-mono text-[10px] font-bold tabular-nums',
                            active ? 'text-paper-50/60' : 'text-ink/35',
                          )}
                        >
                          {option.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Level */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <span
                  id="catalog-level-label"
                  className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40 sm:w-24"
                >
                  {t('catalog.filterLevel')}
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-labelledby="catalog-level-label">
                  {levelOptions.map((option) => {
                    const active = level === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFilter('level', option.value, 'all')}
                        className={cn(
                          CHIP_BASE,
                          active
                            ? 'border-signal-dark bg-signal-dark text-white shadow-[0_6px_16px_-8px_rgba(200,64,22,0.9)]'
                            : 'border-ink/10 bg-white/60 text-ink/70 hover:border-ink/25 hover:bg-white hover:text-ink',
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Category */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start">
              <span
                id="catalog-category-label"
                className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40 sm:w-24 sm:pt-2.5"
              >
                {t('catalog.filterCategory')}
              </span>
              <div className="flex flex-1 flex-wrap gap-2" role="group" aria-labelledby="catalog-category-label">
                <button
                  type="button"
                  aria-pressed={category === 'all'}
                  onClick={() => setFilter('category', 'all', 'all')}
                  className={cn(
                    CHIP_BASE,
                    category === 'all'
                      ? 'border-ink bg-ink text-paper-50 shadow-sm'
                      : 'border-ink/10 bg-white/60 text-ink/70 hover:border-ink/25 hover:bg-white hover:text-ink',
                  )}
                >
                  <LayoutGrid className="h-3 w-3" aria-hidden="true" />
                  <span>{t('catalog.all')}</span>
                  <span
                    className={cn(
                      'font-mono text-[10px] font-bold tabular-nums',
                      category === 'all' ? 'text-paper-50/60' : 'text-ink/35',
                    )}
                  >
                    {courseCounts.total}
                  </span>
                </button>
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  const count = CATEGORY_COUNTS[cat];
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter('category', cat, 'all')}
                      className={cn(
                        CHIP_BASE,
                        active
                          ? 'border-ink bg-ink text-paper-50 shadow-sm'
                          : 'border-ink/10 bg-white/60 text-ink/70 hover:border-ink/25 hover:bg-white hover:text-ink',
                        !active && count === 0 && 'opacity-55',
                      )}
                    >
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full',
                          categoryDot(cat),
                          active && 'ring-2 ring-paper-50/30',
                        )}
                        aria-hidden="true"
                      />
                      <span>{t(`cat.${cat}`)}</span>
                      <span
                        className={cn(
                          'font-mono text-[10px] font-bold tabular-nums',
                          active ? 'text-paper-50/60' : 'text-ink/35',
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section
        className="container-page mt-8 sm:mt-10"
        aria-label={l('元件列表', 'Component list', '素子一覧', '부품 목록')}
      >
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1" aria-live="polite" aria-atomic="true">
          <span className="font-display text-[1.9rem] font-bold leading-none tracking-tight text-ink tabular-nums">
            {results.length}
          </span>
          <span className="text-sm font-medium text-ink/55">{t('catalog.results')}</span>
          {results.length !== courseCounts.total && (
            <span className="font-mono text-[11px] text-ink/35">/ {courseCounts.total}</span>
          )}
        </div>

        {activeTokens.length > 0 && (
          <div
            className="mt-4 flex flex-wrap items-center gap-2"
            role="group"
            aria-label={l('当前筛选', 'Active filters', '適用中のフィルター', '적용된 필터')}
          >
            {activeTokens.map((token) => (
              <button
                key={token.key}
                type="button"
                onClick={token.onRemove}
                aria-label={l(
                  `移除筛选：${token.label}`,
                  `Remove filter: ${token.label}`,
                  `フィルターを解除：${token.label}`,
                  `필터 제거: ${token.label}`,
                )}
                className="group inline-flex max-w-full items-center gap-1.5 rounded-full border border-ink/10 bg-paper-50 py-1 pl-2.5 pr-1.5 text-xs font-medium text-ink/70 transition-colors hover:border-ink/25 hover:bg-white hover:text-ink"
              >
                {token.icon}
                <span className="max-w-[11rem] truncate">{token.label}</span>
                <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-ink/35 transition-colors group-hover:bg-ink group-hover:text-paper-50">
                  <X className="h-3 w-3" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        )}

        {results.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {results.map((doc) => (
              <ComponentCard key={doc.id} doc={doc} />
            ))}
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-ink/15 bg-paper-50/70 px-6 py-16 text-center sm:py-20">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-signal/20 bg-signal-soft text-signal-dark">
              <SearchX className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-balance font-display text-2xl font-bold text-ink">{t('catalog.emptyTitle')}</h2>
            <p className="mt-2 max-w-md text-pretty text-sm leading-relaxed text-ink/55">
              {t('catalog.emptyText')}
            </p>
            {trimmedQuery !== '' && (
              <p className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3.5 py-1.5 text-xs text-ink/55">
                <Search className="h-3.5 w-3.5 shrink-0 text-ink/35" aria-hidden="true" />
                <span className="truncate font-mono">{trimmedQuery}</span>
              </p>
            )}
            <button type="button" onClick={clearAll} className="btn-primary mt-6">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {t('catalog.clear')}
            </button>
          </div>
        )}
      </section>

      {/* Bottom tip row */}
      <section className="container-page mt-10 sm:mt-12">
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-ink/10 bg-paper-50/60 px-4 py-4 text-center sm:flex-row sm:gap-4">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-ink/60">
            <Globe className="h-4 w-4 shrink-0 text-current" aria-hidden="true" />
            {t('catalog.localizedHint')}
          </span>
          <span className="hidden h-4 w-px bg-ink/15 sm:block" aria-hidden="true" />
          <span className="flex flex-wrap items-center justify-center gap-1.5">
            {LANGS.map((item) => (
              <span
                key={item.id}
                className={cn(
                  'inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors',
                  lang === item.id
                    ? 'border-ink bg-ink text-paper-50'
                    : 'border-ink/10 bg-white/60 text-ink/50',
                )}
              >
                {item.short}
              </span>
            ))}
          </span>
        </div>
      </section>
    </div>
  );
}
