import { useCallback, useEffect, useMemo, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowUpDown,
  CheckCircle2,
  ChevronDown,
  CircuitBoard,
  Cpu,
  Globe,
  Layers,
  LayoutGrid,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { components } from '../data/components';
import { chapters } from '../data/chapters';
import { LANGS, type Category, type Chapter, type ComponentDoc, type Course, type Level } from '../types';
import { useLang, useL } from '../i18n/LanguageContext';
import { useProgress } from '../lib/progress';
import { cn } from '../lib/utils';
import { ComponentCard } from '../components/ui/ComponentCard';
import { Reveal } from '../components/ui/Reveal';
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
type CourseKey = 'analog' | 'digital';
type LevelFilter = 'all' | Level;
type CategoryFilter = 'all' | Category;
type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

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

const COURSE_TOTALS: Record<CourseFilter, number> = {
  all: components.length,
  analog: components.filter((doc) => matchesCourse(doc.course, 'analog')).length,
  digital: components.filter((doc) => matchesCourse(doc.course, 'digital')).length,
};

function buildCategoryCounts(filter: CourseFilter): Record<Category, number> {
  return CATEGORIES.reduce<Record<Category, number>>(
    (counts, category) => {
      counts[category] = components.filter(
        (doc) => doc.category === category && matchesCourse(doc.course, filter),
      ).length;
      return counts;
    },
    {} as Record<Category, number>,
  );
}

const CATEGORY_COUNTS_BY_COURSE: Record<CourseFilter, Record<Category, number>> = {
  all: buildCategoryCounts('all'),
  analog: buildCategoryCounts('analog'),
  digital: buildCategoryCounts('digital'),
};

const CHAPTERS_BY_COURSE: Record<CourseKey, Chapter[]> = {
  analog: chapters.filter((chapter) => chapter.course === 'analog').sort((a, b) => a.number - b.number),
  digital: chapters.filter((chapter) => chapter.course === 'digital').sort((a, b) => a.number - b.number),
};

function countChaptersWithComponents(courseKey: CourseKey): number {
  const ids = new Set(
    components.filter((doc) => doc.course === courseKey).map((doc) => doc.chapter),
  );
  return CHAPTERS_BY_COURSE[courseKey].filter((chapter) => ids.has(chapter.id)).length;
}

const CHAPTER_TOTALS: Record<CourseKey, number> = {
  analog: countChaptersWithComponents('analog'),
  digital: countChaptersWithComponents('digital'),
};

const COURSE_THEME: Record<
  CourseKey,
  {
    Icon: IconType;
    headerCard: string;
    bar: string;
    iconBox: string;
    kicker: string;
    rail: string;
    badge: string;
  }
> = {
  analog: {
    Icon: CircuitBoard,
    headerCard: 'border-current/20 bg-gradient-to-br from-[#dff1ee] via-paper-50 to-paper-50',
    bar: 'bg-current',
    iconBox: 'bg-current text-white shadow-[0_12px_26px_-12px_rgba(11,125,121,0.85)]',
    kicker: 'text-current-dark',
    rail: 'border-current/25',
    badge: 'bg-current-soft text-current-dark',
  },
  digital: {
    Icon: Cpu,
    headerCard: 'border-logic/20 bg-gradient-to-br from-[#e6eafe] via-paper-50 to-paper-50',
    bar: 'bg-logic',
    iconBox: 'bg-logic text-white shadow-[0_12px_26px_-12px_rgba(61,91,217,0.85)]',
    kicker: 'text-logic-dark',
    rail: 'border-logic/25',
    badge: 'bg-logic-soft text-logic-dark',
  },
};

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

const CHIP_BASE =
  'inline-flex min-h-[38px] select-none items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ease-swift active:scale-[0.97]';

function CourseSection({
  courseKey,
  docs,
  total,
  totalChapters,
}: {
  courseKey: CourseKey;
  docs: ComponentDoc[];
  total: number;
  totalChapters: number;
}) {
  const { t, pick } = useLang();
  const l = useL();
  const theme = COURSE_THEME[courseKey];
  const { Icon } = theme;

  const displayed = docs.length;
  const compWord = (count: number) =>
    l('个元件', count === 1 ? 'component' : 'components', '素子', '개 부품');
  const chapterWord = (count: number) => l('章', count === 1 ? 'chapter' : 'chapters', '章', '개 장');

  const byChapter = new Map<string, ComponentDoc[]>();
  for (const doc of docs) {
    const list = byChapter.get(doc.chapter);
    if (list) list.push(doc);
    else byChapter.set(doc.chapter, [doc]);
  }
  const groups = CHAPTERS_BY_COURSE[courseKey]
    .map((chapter) => ({ chapter, docs: byChapter.get(chapter.id) ?? [] }))
    .filter((group) => group.docs.length > 0);

  const description =
    courseKey === 'analog'
      ? l(
          '从信号与放大器出发，走过二极管、晶体管、运算放大器、反馈与电源。',
          'From signals and amplifiers through diodes, transistors, op-amps, feedback, and power.',
          '信号と増幅器から、ダイオード、トランジスタ、演算増幅器、帰還、電源へ。',
          '신호와 증폭기에서 다이오드, 트랜지스터, 연산증폭기, 궤환, 전원으로 이어집니다.',
        )
      : l(
          '从数制与逻辑代数出发，走过门电路、组合逻辑、触发器、时序电路与数模接口。',
          'From number systems and Boolean algebra through gates, combinational logic, flip-flops, sequential circuits, and data converters.',
          '基数と論理代数から、ゲート、組合せ論理、フリップフロップ、順序回路、変換インターフェースへ。',
          '진법과 논리 대수에서 게이트, 조합 논리, 플립플롭, 순차 회로, 변환 인터페이스로 이어집니다.',
        );

  return (
    <section
      id={`catalog-course-${courseKey}`}
      aria-labelledby={`catalog-course-title-${courseKey}`}
      className="scroll-mt-[11rem]"
    >
      {/* Course header plate */}
      <header
        className={cn(
          'relative overflow-hidden rounded-[1.75rem] border p-5 shadow-card sm:p-7',
          theme.headerCard,
        )}
      >
        <div className={cn('absolute inset-x-0 top-0 h-1', theme.bar)} aria-hidden="true" />
        <div className={cn('reg-marks pointer-events-none absolute inset-0 hidden sm:block', theme.kicker)} aria-hidden="true" />
        <div
          aria-hidden="true"
          className="paper-grid pointer-events-none absolute inset-0 opacity-40"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 70%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 70%)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 right-4 hidden select-none font-display text-[8.5rem] font-bold leading-none tracking-tighter text-ink/[0.045] sm:block"
        >
          {courseKey === 'analog' ? 'A' : 'D'}
        </span>

        <div className="relative flex items-start justify-between gap-3 sm:gap-6">
          <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
            <span
              className={cn(
                'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl sm:h-12 sm:w-12',
                theme.iconBox,
              )}
            >
              <Icon className="h-5 w-5" strokeWidth={1.9} />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                <span className={theme.kicker}>
                  {courseKey === 'analog' ? 'Track A' : 'Track D'} · {t(`common.${courseKey}Short`)}
                </span>
                <span className="text-ink/25" aria-hidden="true">
                  /
                </span>
                <span className="text-ink/40">
                  {l('按章节编排', 'By chapter', '章ごとに整理', '장별 정리')}
                </span>
              </div>
              <h2
                id={`catalog-course-title-${courseKey}`}
                className="mt-1.5 text-balance font-display text-[1.4rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[2rem]"
              >
                {t(`common.${courseKey}`)}
              </h2>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-ink/[0.08] bg-paper-50/85 px-2.5 py-2 text-right shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-sm sm:px-4 sm:py-2.5">
            <div className="flex items-baseline justify-end gap-1">
              <span className="font-display text-[1.45rem] font-bold leading-none tracking-tight text-ink tabular-nums sm:text-[2rem]">
                {pad2(displayed)}
              </span>
              {displayed !== total && (
                <span className="font-mono text-[11px] font-semibold tabular-nums text-ink/35">
                  / {pad2(total)}
                </span>
              )}
              <span className="text-[11px] font-medium text-ink/50 sm:text-xs">{compWord(displayed)}</span>
            </div>
            <div className="mt-1 font-mono text-[10px] font-medium tabular-nums text-ink/40">
              {displayed === total
                ? `${totalChapters} ${chapterWord(totalChapters)}`
                : `${groups.length}/${totalChapters} ${chapterWord(totalChapters)}`}
            </div>
          </div>
        </div>

        <p className="relative mt-3.5 max-w-3xl text-pretty text-[13px] leading-relaxed text-ink/60 sm:ml-[4rem] sm:mt-2 sm:text-sm">
          {description}
        </p>
      </header>

      {/* Chapter groups */}
      <div className="mt-7 space-y-9 sm:mt-8 sm:space-y-10">
        {groups.map(({ chapter, docs: chapterDocs }) => (
          <section
            key={chapter.id}
            id={`catalog-chapter-${chapter.id}`}
            aria-labelledby={`catalog-chapter-title-${chapter.id}`}
            className={cn('relative scroll-mt-[11rem] border-l-2 pl-3.5 sm:pl-5', theme.rail)}
          >
            <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:mb-5">
              <span
                className={cn(
                  'inline-flex h-6 shrink-0 items-center rounded-md px-2 font-mono text-[10px] font-bold tracking-[0.08em] tabular-nums shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]',
                  theme.badge,
                )}
              >
                CH {pad2(chapter.number)}
              </span>
              <h3
                id={`catalog-chapter-title-${chapter.id}`}
                className="min-w-0 text-balance font-display text-[1.05rem] font-bold leading-snug tracking-[-0.015em] text-ink sm:text-[1.18rem]"
              >
                {pick(chapter.title)}
              </h3>
              <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 font-mono text-[10.5px] font-medium tabular-nums text-ink/40">
                <span className={cn('h-1.5 w-1.5 rounded-full', theme.bar)} aria-hidden="true" />
                {chapterDocs.length} {compWord(chapterDocs.length)}
              </span>
            </div>

            <Reveal variant="scale">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {chapterDocs.map((doc) => (
                  <ComponentCard key={doc.id} doc={doc} />
                ))}
              </div>
            </Reveal>
          </section>
        ))}
      </div>
    </section>
  );
}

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

  // Secondary filters start collapsed; a deep link with an active category/level opens them once.
  const [filtersOpen, setFiltersOpen] = useState<boolean>(() => category !== 'all' || level !== 'all');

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

  // Course tabs are the primary switch: if the chosen category does not exist in the
  // target course, drop it so the new course never opens on an accidental empty list.
  const setCourse = (value: CourseFilter) => {
    updateParams((next) => {
      if (value === 'all') next.delete('course');
      else next.set('course', value);
      const activeCategory = parseCategory(next.get('category'));
      if (activeCategory !== 'all' && CATEGORY_COUNTS_BY_COURSE[value][activeCategory] === 0) {
        next.delete('category');
      }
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
  const learnedPercent = COURSE_TOTALS.all > 0 ? Math.round((learnedCount / COURSE_TOTALS.all) * 100) : 0;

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

    // Order stays chapter-first; the selected sort reorders cards inside each chapter group.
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
  const hasFilters =
    trimmedQuery !== '' || course !== 'all' || category !== 'all' || level !== 'all' || sort !== 'order';
  const activeSecondaryCount = Number(category !== 'all') + Number(level !== 'all');

  const stats = [
    { key: 'total', value: COURSE_TOTALS.all, suffix: '', label: t('common.components'), bar: 'bg-signal' },
    { key: 'analog', value: COURSE_TOTALS.analog, suffix: '', label: t('common.analog'), bar: 'bg-current' },
    { key: 'digital', value: COURSE_TOTALS.digital, suffix: '', label: t('common.digital'), bar: 'bg-logic' },
    {
      key: 'learned',
      value: learnedCount,
      suffix: `/ ${pad2(COURSE_TOTALS.all)}`,
      label: t('common.learned'),
      bar: 'bg-[#1e7a43]',
    },
  ];

  const courseTabs: {
    value: CourseFilter;
    fullLabel: string;
    shortLabel: string;
    mobileCaption: string;
    desktopCaption: string;
    count: number;
    icon: IconType;
    dotClass: string;
    activeClass: string;
    idleClass: string;
    countIdleClass: string;
  }[] = [
    {
      value: 'all',
      fullLabel: t('catalog.all'),
      shortLabel: t('catalog.all'),
      mobileCaption: l('两门课程', 'Both courses', '2コース', '두 과정'),
      desktopCaption: l(
        '模电 + 数电总览',
        'Analog + Digital overview',
        'アナログ＋ディジタル概要',
        '아날로그+디지털 개요',
      ),
      count: COURSE_TOTALS.all,
      icon: Layers,
      dotClass: 'bg-signal',
      activeClass:
        'border-ink bg-ink text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_26px_-16px_rgba(12,26,38,0.9)]',
      idleClass:
        'border-ink/[0.09] bg-paper-50 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] hover:-translate-y-0.5 hover:border-ink/25 hover:bg-paper-25 hover:shadow-card',
      countIdleClass: 'bg-ink/[0.06] text-ink/55 group-hover:bg-ink/10',
    },
    {
      value: 'analog',
      fullLabel: t('common.analog'),
      shortLabel: t('common.analogShort'),
      mobileCaption: t('common.analog'),
      desktopCaption: l('模电 · 按章节编排', 'Analog · by chapter', 'アナログ · 章順', '아날로그 · 장별'),
      count: COURSE_TOTALS.analog,
      icon: CircuitBoard,
      dotClass: 'bg-current',
      activeClass:
        'border-current bg-gradient-to-br from-current to-current-dark text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_12px_26px_-16px_rgba(11,125,121,0.95)]',
      idleClass:
        'border-ink/[0.09] bg-paper-50 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] hover:-translate-y-0.5 hover:border-current/40 hover:bg-[#f2f9f8] hover:shadow-card',
      countIdleClass: 'bg-current-soft text-current-dark',
    },
    {
      value: 'digital',
      fullLabel: t('common.digital'),
      shortLabel: t('common.digitalShort'),
      mobileCaption: t('common.digital'),
      desktopCaption: l('数电 · 按章节编排', 'Digital · by chapter', 'ディジタル · 章順', '디지털 · 장별'),
      count: COURSE_TOTALS.digital,
      icon: Cpu,
      dotClass: 'bg-logic',
      activeClass:
        'border-logic bg-gradient-to-br from-logic to-logic-dark text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_12px_26px_-16px_rgba(61,91,217,0.95)]',
      idleClass:
        'border-ink/[0.09] bg-paper-50 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] hover:-translate-y-0.5 hover:border-logic/40 hover:bg-[#f3f5ff] hover:shadow-card',
      countIdleClass: 'bg-logic-soft text-logic-dark',
    },
  ];

  const levelOptions: { value: LevelFilter; label: string }[] = [
    { value: 'all', label: t('catalog.all') },
    ...LEVELS.map((lv): { value: LevelFilter; label: string } => ({ value: lv, label: t(`common.${lv}`) })),
  ];

  const categoryCounts = CATEGORY_COUNTS_BY_COURSE[course];
  const visibleCategories = CATEGORIES.filter((cat) => categoryCounts[cat] > 0 || category === cat);
  const scopeTotal = COURSE_TOTALS[course];

  const activeTokens: { key: string; label: string; icon: ReactNode; onRemove: () => void }[] = [];
  if (trimmedQuery !== '') {
    activeTokens.push({
      key: 'q',
      label: `“${trimmedQuery}”`,
      icon: <Search className="h-3.5 w-3.5 shrink-0 text-ink/40" aria-hidden="true" />,
      onRemove: () => updateQuery(''),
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

  const sectionCourses: CourseKey[] = course === 'all' ? ['analog', 'digital'] : [course];
  const sections = sectionCourses
    .map((key) => ({ key, docs: results.filter((doc) => doc.course === key) }))
    .filter((section) => section.docs.length > 0);

  const filterLabel = l('筛选', 'Filters', '絞り込み', '필터');

  return (
    <div className="pb-8 sm:pb-12">
      {/* Intro band */}
      <section className="container-page pt-5 sm:pt-7" aria-labelledby="catalog-title">
        <div className="relative overflow-hidden rounded-[2rem] border border-ink/[0.09] bg-paper-50 shadow-card sm:rounded-[2.3rem]">
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-signal via-signal-light to-volt"
            aria-hidden="true"
          />
          <div className="ruler pointer-events-none absolute right-8 top-4 hidden w-40 opacity-40 lg:block" aria-hidden="true" />
          <div
            className="paper-grid pointer-events-none absolute inset-0 opacity-60"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 55%, black)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 55%, black)',
            }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-signal/[0.07] blur-3xl" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-10 hidden select-none font-display text-[11rem] font-bold leading-none tracking-tighter text-ink/[0.05] lg:block"
          >
            {pad2(COURSE_TOTALS.all)}
          </span>

          <div className="relative px-5 pb-8 pt-9 sm:px-10 sm:pb-10 sm:pt-12 lg:px-14 lg:pb-12 lg:pt-14">
            <div className="flex items-center gap-3">
              <span className="eyebrow">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-signal" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
                </span>
                {t('catalog.eyebrow')}
                <span className="h-px w-8 bg-ink/15" aria-hidden="true" />
              </span>
              <span className="hidden h-px flex-1 bg-ink/[0.08] sm:block" aria-hidden="true" />
              <span className="hidden items-center gap-1.5 sm:inline-flex" aria-hidden="true">
                {CATEGORIES.map((cat) => (
                  <span key={cat} className={cn('h-1.5 w-4 rounded-full', categoryDot(cat))} />
                ))}
              </span>
            </div>

            <h1
              id="catalog-title"
              className="mt-5 max-w-4xl text-balance font-display text-[2.2rem] font-bold leading-[1.04] tracking-[-0.04em] text-ink sm:text-[3.2rem] lg:text-[3.85rem]"
            >
              {t('catalog.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-[1.8] text-ink/60 sm:text-base">
              {t('catalog.subtitle')}
            </p>
          </div>

          <div className="relative grid grid-cols-2 border-t border-ink/[0.08] bg-paper-50/60 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.key}
                className={cn(
                  'px-5 py-4 sm:px-8 sm:py-5',
                  index % 2 === 1 && 'border-l border-ink/[0.08]',
                  index >= 2 && 'border-t border-ink/[0.08] sm:border-t-0',
                  index > 0 && index % 2 === 0 && 'sm:border-l sm:border-ink/[0.08]',
                )}
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[2.1rem] font-bold leading-none tracking-[-0.03em] text-ink tabular-nums sm:text-[2.4rem]">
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
                  <div className="mt-3 max-w-[220px]">
                    <div
                      className="h-2 w-full overflow-hidden rounded-full bg-ink/10 shadow-[inset_0_1px_2px_rgba(12,26,38,0.15)]"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={COURSE_TOTALS.all}
                      aria-valuenow={learnedCount}
                      aria-label={t('common.learned')}
                    >
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-signal to-volt transition-[width] duration-500"
                        style={{ width: `${learnedPercent}%` }}
                      />
                    </div>
                    <div className="ruler mt-1 opacity-35" aria-hidden="true" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course switcher — primary navigation, sticky below the site header */}
      <div className="sticky top-16 z-40 mt-5 border-y border-ink/[0.08] bg-paper/[0.88] shadow-[0_16px_30px_-28px_rgba(12,26,38,0.55)] backdrop-blur-xl sm:mt-6">
        <div className="container-page py-2 sm:py-2.5">
          <div
            className="grid grid-cols-3 gap-1.5 sm:gap-2"
            role="group"
            aria-label={l('按课程浏览', 'Browse by course', '講義ごとに見る', '과정별 보기')}
          >
            {courseTabs.map((tab) => {
              const active = course === tab.value;
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.value}
                  type="button"
                  data-course={tab.value}
                  aria-pressed={active}
                  aria-label={tab.fullLabel}
                  onClick={() => setCourse(tab.value)}
                  className={cn(
                    'group relative flex min-h-[58px] min-w-0 flex-col items-start justify-center overflow-hidden rounded-2xl border px-2.5 py-2 text-left transition-all duration-300 ease-expo sm:min-h-[66px] sm:px-4 sm:py-2.5',
                    active ? tab.activeClass : tab.idleClass,
                  )}
                >
                  <TabIcon
                    className={cn(
                      'pointer-events-none absolute -right-1.5 -top-2 hidden h-16 w-16 sm:block',
                      active ? 'text-white opacity-[0.14]' : 'text-ink opacity-[0.05]',
                    )}
                  />
                  <span className="relative flex w-full items-center justify-between gap-1.5">
                    <span className="min-w-0 truncate font-display text-[15px] font-bold leading-tight tracking-tight sm:text-[17px]">
                      <span className="sm:hidden">{tab.shortLabel}</span>
                      <span className="hidden sm:inline">{tab.fullLabel}</span>
                    </span>
                    <span
                      className={cn(
                        'inline-flex h-5 min-w-[1.375rem] shrink-0 items-center justify-center rounded-full px-1.5 font-mono text-[10px] font-bold tabular-nums',
                        active ? 'bg-white/20 text-white' : tab.countIdleClass,
                      )}
                    >
                      {tab.count}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'relative mt-0.5 flex w-full items-center gap-1.5 text-[10px] font-medium leading-tight sm:text-[11px]',
                      active ? 'text-white/75' : 'text-ink/45',
                    )}
                  >
                    {!active && (
                      <span
                        className={cn('hidden h-1.5 w-1.5 shrink-0 rounded-full sm:inline-block', tab.dotClass)}
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate sm:hidden">{tab.mobileCaption}</span>
                    <span className="hidden truncate sm:inline">{tab.desktopCaption}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search, sort, and collapsible secondary filters */}
      <section
        className="container-page mt-5 sm:mt-6"
        aria-label={l('筛选与排序', 'Filter and sort', '絞り込みと並び替え', '필터 및 정렬')}
      >
        <div className="rounded-[1.6rem] border border-ink/[0.09] bg-paper-50 p-3.5 shadow-card sm:p-4">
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
                className="h-12 w-full rounded-xl border border-ink/10 bg-paper-25 pl-11 pr-12 text-[16px] font-medium text-ink shadow-[inset_0_1px_2px_rgba(12,26,38,0.05)] transition-all duration-200 placeholder:font-normal placeholder:text-ink/35 hover:border-ink/25 focus:border-signal/60 focus:bg-white focus:shadow-[0_0_0_4px_rgba(238,91,43,0.1)] sm:text-sm"
              />
              {searchText !== '' ? (
                <button
                  type="button"
                  onClick={() => {
                    updateQuery('');
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink"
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

            <div className="flex items-center gap-2 lg:shrink-0 lg:flex-nowrap">
              <div className="relative min-w-0 flex-1 lg:w-48 lg:flex-none">
                <label htmlFor="catalog-sort" className="sr-only">
                  {t('catalog.sortBy')}
                </label>
                <ArrowUpDown
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/40 sm:left-3.5 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(event) => setFilter('sort', parseSort(event.target.value), 'order')}
                  className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-ink/10 bg-paper-25 pl-9 pr-7 text-[12.5px] font-semibold text-ink/80 shadow-[inset_0_1px_2px_rgba(12,26,38,0.05)] transition-all duration-200 hover:border-ink/25 focus:border-signal/60 sm:pl-10 sm:pr-8 sm:text-[13px]"
                >
                  <option value="order">{t('catalog.sortOrder')}</option>
                  <option value="name">{t('catalog.sortName')}</option>
                  <option value="unlearned">{t('catalog.sortLearned')}</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                  aria-hidden="true"
                />
              </div>

              <button
                type="button"
                aria-expanded={filtersOpen}
                aria-controls="catalog-filter-panel"
                onClick={() => setFiltersOpen((open) => !open)}
                className={cn(
                  'inline-flex h-12 shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-all duration-200 ease-swift active:scale-[0.98] sm:px-4',
                  filtersOpen
                    ? 'border-ink bg-ink text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_20px_-12px_rgba(12,26,38,0.8)]'
                    : activeSecondaryCount > 0
                      ? 'border-signal/40 bg-signal-soft/70 text-signal-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:border-signal'
                      : 'border-ink/10 bg-paper-25 text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] hover:border-ink/25 hover:bg-white hover:text-ink',
                )}
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>{filterLabel}</span>
                {activeSecondaryCount > 0 && (
                  <span
                    className={cn(
                      'inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full px-1 font-mono text-[10px] font-bold tabular-nums',
                      filtersOpen ? 'bg-white/20 text-white' : 'bg-signal text-white',
                    )}
                  >
                    {activeSecondaryCount}
                  </span>
                )}
                <ChevronDown
                  className={cn('h-3.5 w-3.5 transition-transform duration-200', filtersOpen && 'rotate-180')}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={clearAll}
                disabled={!hasFilters}
                aria-label={t('catalog.clear')}
                title={t('catalog.clear')}
                className="inline-flex h-12 w-12 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-ink/10 bg-paper-25 text-xs font-semibold text-ink/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all duration-200 hover:border-ink/25 hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-40 sm:w-auto sm:px-4"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t('catalog.clear')}</span>
              </button>
            </div>
          </div>

          <div
            id="catalog-filter-panel"
            hidden={!filtersOpen}
            className="mt-4 border-t border-dashed border-ink/10 pt-4 sm:mt-5 sm:pt-5"
          >
            <div className="space-y-4">
              {/* Category chips — counts are scoped to the current course */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
                <span
                  id="catalog-category-label"
                  className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40 sm:w-20 sm:pt-3"
                >
                  {t('catalog.filterCategory')}
                </span>
                <div
                  className="flex flex-1 flex-wrap gap-1.5 sm:gap-2"
                  role="group"
                  aria-labelledby="catalog-category-label"
                >
                  <button
                    type="button"
                    aria-pressed={category === 'all'}
                    onClick={() => setFilter('category', 'all', 'all')}
                    className={cn(
                      CHIP_BASE,
                      category === 'all'
                        ? 'border-ink bg-ink text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_6px_14px_-8px_rgba(12,26,38,0.8)]'
                        : 'border-ink/10 bg-paper-25 text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] hover:border-ink/25 hover:bg-white hover:text-ink',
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
                      {scopeTotal}
                    </span>
                  </button>
                  {visibleCategories.map((cat) => {
                    const active = category === cat;
                    const count = categoryCounts[cat];
                    return (
                      <button
                        key={cat}
                        type="button"
                        data-category={cat}
                        aria-pressed={active}
                        onClick={() => setFilter('category', cat, 'all')}
                        className={cn(
                          CHIP_BASE,
                          active
                            ? 'border-ink bg-ink text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_6px_14px_-8px_rgba(12,26,38,0.8)]'
                            : 'border-ink/10 bg-paper-25 text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] hover:border-ink/25 hover:bg-white hover:text-ink',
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

              {/* Level chips */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
                <span
                  id="catalog-level-label"
                  className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40 sm:w-20 sm:pt-3"
                >
                  {t('catalog.filterLevel')}
                </span>
                <div className="flex flex-1 flex-wrap gap-1.5 sm:gap-2" role="group" aria-labelledby="catalog-level-label">
                  {levelOptions.map((option) => {
                    const active = level === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        data-level={option.value}
                        aria-pressed={active}
                        onClick={() => setFilter('level', option.value, 'all')}
                        className={cn(
                          CHIP_BASE,
                          active
                            ? 'border-signal-dark bg-signal-dark text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_16px_-8px_rgba(200,64,22,0.9)]'
                            : 'border-ink/10 bg-paper-25 text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] hover:border-ink/25 hover:bg-white hover:text-ink',
                        )}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section
        className="container-page mt-7 sm:mt-9"
        aria-label={l('元件列表', 'Component list', '素子一覧', '부품 목록')}
      >
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1" aria-live="polite" aria-atomic="true">
          <span className="inline-flex items-center gap-2.5">
            <span className="font-display text-[2.1rem] font-bold leading-none tracking-[-0.03em] text-ink tabular-nums">
              {results.length}
            </span>
            <span className="text-sm font-medium text-ink/55">{t('catalog.results')}</span>
            {results.length !== COURSE_TOTALS.all && (
              <span className="font-mono text-[11px] text-ink/35">/ {COURSE_TOTALS.all}</span>
            )}
          </span>
          <span className="hidden h-px flex-1 bg-ink/[0.08] sm:block" aria-hidden="true" />
        </div>

        {activeTokens.length > 0 && (
          <div
            className="mt-3.5 flex flex-wrap items-center gap-2"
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
                className="group inline-flex min-h-[36px] max-w-full items-center gap-1.5 rounded-full border border-ink/10 bg-paper-50 py-1 pl-3 pr-1.5 text-xs font-medium text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all duration-200 hover:border-ink/25 hover:bg-white hover:text-ink"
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
          <div className="mt-8 space-y-14 sm:space-y-20">
            {sections.map((section) => (
              <CourseSection
                key={section.key}
                courseKey={section.key}
                docs={section.docs}
                total={COURSE_TOTALS[section.key]}
                totalChapters={CHAPTER_TOTALS[section.key]}
              />
            ))}
          </div>
        ) : (
          <div className="dot-grid-fine relative mt-6 flex flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-dashed border-ink/15 bg-paper-50/80 px-6 py-16 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] sm:py-20">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-signal/20 bg-signal-soft text-signal-dark shadow-card">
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
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-ink/[0.09] bg-paper-50/70 px-4 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] sm:flex-row sm:gap-4">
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
