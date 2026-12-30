import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Lightbulb,
  ListChecks,
  Sigma,
  SlidersHorizontal,
  Sparkles,
  Target,
  Waves,
} from 'lucide-react';
import { useL, useLang } from '../i18n/LanguageContext';
import { chapters } from '../data/chapters';
import { getComponent } from '../data/components';
import { useProgress } from '../lib/progress';
import { cn } from '../lib/utils';
import type { Chapter, ComponentDoc } from '../types';
import { ComponentCard } from '../components/ui/ComponentCard';
import { Formula, MathText } from '../components/ui/MathText';

type TrackCourse = 'analog' | 'digital';
type TrackFilter = 'all' | TrackCourse;

const TRACK_ORDER: TrackCourse[] = ['analog', 'digital'];

const pad2 = (n: number) => String(n).padStart(2, '0');

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function uniqueLinkedIds(list: Chapter[]): string[] {
  return Array.from(new Set(list.flatMap((ch) => ch.componentIds))).filter((id) => Boolean(getComponent(id)));
}

function sortedTrackChapters(course: TrackCourse): Chapter[] {
  return chapters.filter((c) => c.course === course).sort((a, b) => a.number - b.number);
}

const TRACK_CHAPTERS: Record<TrackCourse, Chapter[]> = {
  analog: sortedTrackChapters('analog'),
  digital: sortedTrackChapters('digital'),
};

const TRACK_COMPONENT_IDS: Record<TrackCourse, string[]> = {
  analog: uniqueLinkedIds(TRACK_CHAPTERS.analog),
  digital: uniqueLinkedIds(TRACK_CHAPTERS.digital),
};

function linkedComponents(chapter: Chapter): ComponentDoc[] {
  return Array.from(new Set(chapter.componentIds))
    .map((id) => getComponent(id))
    .filter((doc): doc is ComponentDoc => Boolean(doc));
}

function chapterStats(chapter: Chapter, learnedSet: Set<string>): { done: number; total: number; pct: number } {
  const linked = linkedComponents(chapter);
  const total = linked.length;
  const done = linked.filter((doc) => learnedSet.has(doc.id)).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

interface TrackTheme {
  titleKey: string;
  tag: string;
  shortKey: string;
  masthead: string;
  halo: string;
  watermark: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  soft: string;
  bar: string;
  asideHead: string;
  indexActive: string;
  chipIdle: string;
  chipActive: string;
  cardHead: string;
  dot: string;
}

const TRACK_THEME: Record<TrackCourse, TrackTheme> = {
  analog: {
    titleKey: 'learn.analogTrack',
    tag: 'Track A',
    shortKey: 'common.analogShort',
    masthead: 'border-current/15 bg-gradient-to-br from-[#e2f1ef] via-paper-50 to-paper-50',
    halo: 'bg-current/10',
    watermark: 'text-current/10',
    accentText: 'text-current-dark',
    accentBg: 'bg-current',
    accentBorder: 'border-current/25',
    soft: 'bg-current-soft',
    bar: 'bg-current',
    asideHead: 'bg-current-soft/60',
    indexActive: 'bg-current-soft text-ink',
    chipIdle: 'border-current/20 bg-paper-50 text-current-dark hover:bg-current-soft',
    chipActive: 'border-current bg-current text-white',
    cardHead: 'bg-gradient-to-r from-current-soft/60 via-paper-50 to-paper-50',
    dot: 'bg-current',
  },
  digital: {
    titleKey: 'learn.digitalTrack',
    tag: 'Track D',
    shortKey: 'common.digitalShort',
    masthead: 'border-logic/15 bg-gradient-to-br from-[#e6eafe] via-paper-50 to-paper-50',
    halo: 'bg-logic/10',
    watermark: 'text-logic/10',
    accentText: 'text-logic-dark',
    accentBg: 'bg-logic',
    accentBorder: 'border-logic/25',
    soft: 'bg-logic-soft',
    bar: 'bg-logic',
    asideHead: 'bg-logic-soft/60',
    indexActive: 'bg-logic-soft text-ink',
    chipIdle: 'border-logic/20 bg-paper-50 text-logic-dark hover:bg-logic-soft',
    chipActive: 'border-logic bg-logic text-white',
    cardHead: 'bg-gradient-to-r from-logic-soft/60 via-paper-50 to-paper-50',
    dot: 'bg-logic',
  },
};

/* ------------------------------------------------------------------ */
/*  Overview panel                                                     */
/* ------------------------------------------------------------------ */

function OverviewPanel({ learnedSet }: { learnedSet: Set<string> }) {
  const { t } = useLang();
  const L = useL();

  const stats = useMemo(() => {
    const build = (course: TrackCourse) => {
      const ids = TRACK_COMPONENT_IDS[course];
      const total = ids.length;
      const done = ids.filter((id) => learnedSet.has(id)).length;
      return {
        chapters: TRACK_CHAPTERS[course].length,
        total,
        done,
        pct: total ? Math.round((done / total) * 100) : 0,
      };
    };
    const analog = build('analog');
    const digital = build('digital');
    const allIds = Array.from(new Set([...TRACK_COMPONENT_IDS.analog, ...TRACK_COMPONENT_IDS.digital]));
    const allTotal = allIds.length;
    const allDone = allIds.filter((id) => learnedSet.has(id)).length;
    return {
      analog,
      digital,
      allTotal,
      allDone,
      allPct: allTotal ? Math.round((allDone / allTotal) * 100) : 0,
    };
  }, [learnedSet]);

  const overallLabel = L('总进度', 'Overall', '全体進捗', '전체 진행률');

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper-50 p-5 shadow-card sm:p-6">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1">
        <span className="flex-1 bg-current" />
        <span className="flex-1 bg-ink/70" />
        <span className="flex-1 bg-logic" />
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
          {L('课程总览', 'Course overview', 'コース概要', '과정 개요')}
        </span>
        <span className="inline-flex items-baseline gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">
          {overallLabel}
          <span className="font-display text-[16px] font-bold leading-none tracking-normal text-ink">{stats.allPct}%</span>
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {TRACK_ORDER.map((course) => {
          const theme = TRACK_THEME[course];
          const s = stats[course];
          return (
            <div
              key={course}
              className={cn(
                'rounded-2xl border p-3.5',
                course === 'analog' ? 'border-current/15 bg-current-soft/45' : 'border-logic/15 bg-logic-soft/45',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={cn('font-mono text-[9.5px] font-bold uppercase tracking-[0.16em]', theme.accentText)}>
                  {theme.tag}
                </span>
                <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.1em] text-ink/40">
                  {t(theme.shortKey)}
                </span>
              </div>
              <div className="mt-1.5 flex items-baseline gap-1.5">
                <span className="font-display text-[26px] font-bold leading-none text-ink">{pad2(s.chapters)}</span>
                <span className="text-[11px] font-medium text-ink/50">{t('common.chapters')}</span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 text-[10.5px] text-ink/50">
                <span>{t('common.learned')}</span>
                <span className={cn('font-mono text-[11px] font-bold tabular-nums', theme.accentText)}>
                  {s.done}/{s.total}
                </span>
              </div>
              <div
                className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/70"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={Math.max(1, s.total)}
                aria-valuenow={s.done}
                aria-label={`${t(theme.shortKey)} · ${t('common.learned')}`}
              >
                <div
                  className={cn('h-full rounded-full transition-all duration-700', theme.bar)}
                  style={{ width: `${s.pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-[11px] text-ink/45">
        <span>{L('累计已掌握元件', 'Components learned overall', '累計学習した素子', '전체 학습 부품')}</span>
        <span className="shrink-0 font-mono text-[11px] font-bold tabular-nums text-ink/70">
          {stats.allDone} / {stats.allTotal}
        </span>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-ink/[0.08]"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={Math.max(1, stats.allTotal)}
        aria-valuenow={stats.allDone}
        aria-label={overallLabel}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-current via-ink/80 to-logic transition-all duration-700"
          style={{ width: `${stats.allPct}%` }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Chapter card                                                       */
/* ------------------------------------------------------------------ */

function ChapterCard({
  chapter,
  course,
  highlighted,
  learnedSet,
}: {
  chapter: Chapter;
  course: TrackCourse;
  highlighted: boolean;
  learnedSet: Set<string>;
}) {
  const { t, pick, pickList } = useLang();
  const L = useL();
  const theme = TRACK_THEME[course];

  const topics = pickList(chapter.topics);
  const linked = linkedComponents(chapter);
  const total = linked.length;
  const done = linked.filter((doc) => learnedSet.has(doc.id)).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const complete = total > 0 && done === total;
  const formulas = chapter.formulas ?? [];

  const baseId = `chapter-${chapter.id}`;
  const progressLabel = L('本章进度', 'Chapter progress', 'この章の進捗', '이 장 진행률');

  return (
    <article
      id={baseId}
      aria-labelledby={`${baseId}-title`}
      className={cn(
        'relative scroll-mt-32 overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper-50 shadow-card transition-shadow duration-500 hover:shadow-lift lg:scroll-mt-24',
        highlighted && 'ring-2 ring-signal ring-offset-4 ring-offset-paper',
      )}
    >
      {/* Card header */}
      <div className={cn('relative overflow-hidden border-b border-ink/10 px-5 pb-5 pt-6 sm:px-7 sm:pb-6', theme.cardHead)}>
        <span
          aria-hidden="true"
          className="paper-grid pointer-events-none absolute inset-0 opacity-40"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -top-5 select-none font-display text-[7.5rem] font-bold leading-none tracking-tighter text-ink/[0.045] sm:text-[9rem]"
        >
          {pad2(chapter.number)}
        </span>

        <div className="relative flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
            <div
              className={cn(
                'flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border bg-paper-50/95 shadow-sm sm:h-[4.5rem] sm:w-[4.5rem]',
                theme.accentBorder,
              )}
            >
              <span className="font-mono text-[8.5px] font-bold uppercase tracking-[0.2em] text-ink/40">Ch.</span>
              <span className={cn('font-display text-[27px] font-bold leading-none tracking-tight sm:text-[32px]', theme.accentText)}>
                {pad2(chapter.number)}
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-ink/40">
                <span className={theme.accentText}>{theme.tag}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/25" />
                <span>
                  {t('common.chapter')} {pad2(chapter.number)}
                </span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/25" />
                <span className="normal-case tracking-[0.08em] text-ink/35">{chapter.id}</span>
              </div>
              <h3
                id={`${baseId}-title`}
                className="mt-1.5 text-balance font-display text-[1.35rem] font-bold leading-tight tracking-tight text-ink sm:text-[1.65rem]"
              >
                {pick(chapter.title)}
              </h3>
            </div>
          </div>

          {total > 0 && (
            <div className="flex w-full flex-col gap-2 sm:w-52 sm:shrink-0">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink/45">
                <span className="inline-flex items-center gap-1.5">
                  {complete ? (
                    <CheckCircle2 className={cn('h-3.5 w-3.5', theme.accentText)} aria-hidden="true" />
                  ) : (
                    <Target className="h-3.5 w-3.5 text-ink/30" aria-hidden="true" />
                  )}
                  {progressLabel}
                </span>
                <span className={cn('text-[11px] tabular-nums', complete ? theme.accentText : 'text-ink/60')}>
                  {done} / {total}
                </span>
              </div>
              <div
                className="h-1.5 overflow-hidden rounded-full bg-ink/[0.09]"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={done}
                aria-label={`${pick(chapter.title)} — ${progressLabel}`}
              >
                <div
                  className={cn('h-full rounded-full transition-all duration-500', theme.bar)}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <p className="relative mt-4 max-w-3xl text-pretty text-[13.5px] leading-relaxed text-ink/65 sm:text-sm">
          <MathText text={pick(chapter.summary)} />
        </p>
      </div>

      {/* Card body */}
      <div className="relative space-y-6 px-5 py-5 sm:px-7 sm:py-6">
        {topics.length > 0 && (
          <section aria-labelledby={`${baseId}-topics`}>
            <h4
              id={`${baseId}-topics`}
              className="flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink/45"
            >
              <ListChecks className={cn('h-3.5 w-3.5', theme.accentText)} aria-hidden="true" />
              {t('learn.topics')}
              <span className="rounded-full bg-ink/[0.055] px-1.5 py-0.5 font-mono text-[9.5px] font-bold tabular-nums text-ink/45">
                {topics.length}
              </span>
            </h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {topics.map((topic, i) => (
                <li
                  key={`${i}-${topic}`}
                  className="flex items-start gap-2.5 rounded-xl border border-ink/[0.07] bg-white/55 px-3 py-2 text-[13px] leading-snug text-ink/75"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-px inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                      theme.soft,
                      theme.accentText,
                    )}
                  >
                    <Check className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  <span className="min-w-0">
                    <MathText text={topic} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {formulas.length > 0 && (
          <section aria-labelledby={`${baseId}-formulas`}>
            <h4
              id={`${baseId}-formulas`}
              className="flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink/45"
            >
              <Sigma className={cn('h-3.5 w-3.5', theme.accentText)} aria-hidden="true" />
              {t('learn.formulas')}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {formulas.map((f, i) => (
                <div
                  key={`${i}-${f.tex}`}
                  className="flex min-w-0 max-w-full flex-col gap-1.5 rounded-2xl border border-ink/10 bg-paper-100/80 px-3.5 py-2.5 sm:flex-row sm:items-center sm:gap-3"
                >
                  <span
                    className={cn(
                      'w-fit shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold tracking-wide',
                      theme.soft,
                      theme.accentText,
                    )}
                  >
                    {pick(f.label)}
                  </span>
                  <Formula
                    tex={f.tex}
                    block
                    className="block min-w-0 max-w-full overflow-x-auto text-[13.5px] text-ink"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby={`${baseId}-linked`} className="border-t border-dashed border-ink/10 pt-5">
          <h4
            id={`${baseId}-linked`}
            className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink/45"
          >
            <BookOpen className={cn('h-3.5 w-3.5', theme.accentText)} aria-hidden="true" />
            {t('learn.linked')}
            {total > 0 && (
              <span className="rounded-full bg-ink/[0.055] px-1.5 py-0.5 font-mono text-[9.5px] font-bold tabular-nums text-ink/45">
                {total}
              </span>
            )}
          </h4>

          {total > 0 ? (
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {linked.map((doc) => (
                <ComponentCard key={doc.id} doc={doc} compact />
              ))}
            </div>
          ) : (
            <div className="mt-3 flex items-start gap-3 rounded-2xl border border-dashed border-ink/15 bg-paper-100/60 px-4 py-3.5 text-[13px] leading-relaxed text-ink/55">
              <Compass className="mt-0.5 h-4 w-4 shrink-0 text-ink/35" aria-hidden="true" />
              <span>{t('learn.noLinked')}</span>
            </div>
          )}
        </section>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Track section (masthead + sticky index + chapter cards)            */
/* ------------------------------------------------------------------ */

function TrackSection({
  course,
  highlighted,
  onJump,
  learnedSet,
}: {
  course: TrackCourse;
  highlighted: string | null;
  onJump: (id: string) => void;
  learnedSet: Set<string>;
}) {
  const { t, pick } = useLang();
  const L = useL();
  const theme = TRACK_THEME[course];
  const list = TRACK_CHAPTERS[course];
  const totalComponents = TRACK_COMPONENT_IDS[course].length;
  const learnedComponents = useMemo(
    () => TRACK_COMPONENT_IDS[course].filter((id) => learnedSet.has(id)).length,
    [course, learnedSet],
  );
  const pct = totalComponents ? Math.round((learnedComponents / totalComponents) * 100) : 0;

  const [activeId, setActiveId] = useState<string | null>(list[0]?.id ?? null);

  // Scroll-spy: keep the current chapter highlighted inside the track index.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = list
      .map((ch) => document.getElementById(`chapter-${ch.id}`))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first) setActiveId(first.target.id.replace(/^chapter-/, ''));
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [list]);

  const intro =
    course === 'analog'
      ? L(
          '从二极管、三极管到运放、反馈与电源：先看懂器件特性，再串起偏置、小信号模型与增益、阻抗的完整分析链条。',
          'From diodes and transistors to op-amps, feedback, and power: start with device behavior, then connect bias, small-signal models, gain, and impedance into one chain.',
          'ダイオード・トランジスタからオペアンプ・帰還・電源まで。素子の性質を押さえ、バイアス、小信号モデル、利得とインピーダンスの流れへ。',
          '다이오드와 트랜지스터부터 연산증폭기, 궤환, 전원까지. 소자 특성을 이해한 뒤 바이어스, 소신호 모델, 이득과 임피던스로 이어 갑니다.',
        )
      : L(
          '从 0/1 与布尔代数出发，穿过逻辑门、组合模块与触发器，一路走到计数器、存储与脉冲接口。',
          'Start from 0/1 and Boolean algebra, move through logic gates, combinational blocks, and flip-flops, and arrive at counters, memory, and pulse interfaces.',
          '0/1 とブール代数から出発し、論理ゲート、組合せ回路、フリップフロップを通って、カウンタ・記憶・パルスインターフェースへ。',
          '0/1과 불 대수에서 출발해 논리 게이트, 조합 블록, 플립플롭을 지나 카운터, 메모리, 펄스 인터페이스까지 이어집니다.',
        );

  const indexLabel = L('章节索引', 'Chapter index', '章の索引', '챕터 색인');

  return (
    <section id={`track-${course}`} aria-labelledby={`track-${course}-title`} className="scroll-mt-24">
      {/* Track masthead */}
      <header className={cn('relative overflow-hidden rounded-[2rem] border p-6 sm:p-8', theme.masthead)}>
        <div aria-hidden="true" className="paper-grid pointer-events-none absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute -right-10 -top-20 h-60 w-60 rounded-full blur-3xl', theme.halo)}
        />
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -bottom-12 right-3 select-none font-display text-[10rem] font-bold leading-none tracking-tighter sm:text-[13rem]',
            theme.watermark,
          )}
        >
          {course === 'analog' ? 'A' : 'D'}
        </span>

        <div className="relative">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border bg-paper-50/85 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em]',
                theme.accentBorder,
                theme.accentText,
              )}
            >
              <span aria-hidden="true" className={cn('h-1.5 w-1.5 rounded-full', theme.accentBg)} />
              {theme.tag}
            </span>
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink/40">
              {list.length} {t('common.chapters')} · {totalComponents} {t('common.components')}
            </span>
          </div>

          <h2
            id={`track-${course}-title`}
            className="mt-4 text-balance font-display text-[1.9rem] font-bold leading-tight tracking-tight text-ink sm:text-[2.35rem]"
          >
            {t(theme.titleKey)}
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-[14.5px] leading-relaxed text-ink/60">{intro}</p>
        </div>
      </header>

      {/* Mobile chapter index: sticky, horizontally scrollable chips */}
      <div className="sticky top-16 z-30 -mx-5 mt-5 border-y border-ink/10 bg-paper/90 py-2.5 backdrop-blur-xl sm:-mx-8 lg:hidden">
        <div role="navigation" aria-label={indexLabel} className="no-scrollbar flex gap-2 overflow-x-auto px-5 sm:px-8">
          {list.map((ch) => {
            const isActive = activeId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onJump(ch.id)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                  isActive ? theme.chipActive : theme.chipIdle,
                )}
              >
                <span className="font-mono text-[10px] font-bold tabular-nums">{pad2(ch.number)}</span>
                <span className="max-w-[9.5rem] truncate">{pick(ch.title)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid gap-6 lg:mt-7 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[272px_minmax(0,1fr)]">
        {/* Desktop sticky track index */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <nav aria-label={indexLabel} className="overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 shadow-card">
              <div className={cn('flex items-center justify-between gap-2 border-b border-ink/10 px-4 py-3', theme.asideHead)}>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">
                  {indexLabel}
                </span>
                <span
                  className={cn(
                    'rounded-full bg-paper-50/80 px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums',
                    theme.accentText,
                  )}
                >
                  {pad2(list.length)}
                </span>
              </div>

              <ol className="no-scrollbar max-h-[calc(100vh_-_15rem)] space-y-0.5 overflow-y-auto p-2">
                {list.map((ch) => {
                  const isActive = activeId === ch.id;
                  const s = chapterStats(ch, learnedSet);
                  const complete = s.total > 0 && s.done === s.total;
                  return (
                    <li key={ch.id}>
                      <button
                        type="button"
                        onClick={() => onJump(ch.id)}
                        aria-current={isActive ? 'location' : undefined}
                        title={pick(ch.title)}
                        className={cn(
                          'group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors',
                          isActive ? theme.indexActive : 'hover:bg-ink/[0.045]',
                        )}
                      >
                        <span
                          className={cn(
                            'font-mono text-[11px] font-bold tabular-nums',
                            isActive ? theme.accentText : 'text-ink/35 group-hover:text-ink/60',
                          )}
                        >
                          {pad2(ch.number)}
                        </span>
                        <span
                          className={cn(
                            'min-w-0 flex-1 truncate text-[12.5px] font-medium leading-snug transition-colors',
                            isActive ? 'text-ink' : 'text-ink/65 group-hover:text-ink',
                          )}
                        >
                          {pick(ch.title)}
                        </span>
                        {complete ? (
                          <CheckCircle2 className={cn('h-3.5 w-3.5 shrink-0', theme.accentText)} aria-hidden="true" />
                        ) : (
                          <ChevronRight
                            className={cn(
                              'h-3.5 w-3.5 shrink-0 transition-transform',
                              isActive
                                ? theme.accentText
                                : 'text-ink/20 group-hover:translate-x-0.5 group-hover:text-ink/45',
                            )}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="border-t border-dashed border-ink/10 px-4 py-3.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink/45">
                  <span>{t('common.learned')}</span>
                  <span className={cn('tabular-nums', theme.accentText)}>
                    {learnedComponents} / {totalComponents}
                  </span>
                </div>
                <div
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/[0.08]"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={Math.max(1, totalComponents)}
                  aria-valuenow={learnedComponents}
                  aria-label={`${t(theme.titleKey)} · ${t('common.learned')}`}
                >
                  <div
                    className={cn('h-full rounded-full transition-all duration-700', theme.bar)}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </nav>
          </div>
        </aside>

        {/* Chapter cards */}
        <div className="min-w-0 space-y-6">
          {list.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-ink/15 bg-paper-50 px-6 py-10 text-center text-sm text-ink/50">
              {L(
                '本章节内容正在整理中。',
                'Chapters for this track are on the way.',
                'このトラックの章は準備中です。',
                '이 트랙의 챕터를 준비 중입니다.',
              )}
            </div>
          ) : (
            list.map((ch) => (
              <ChapterCard
                key={ch.id}
                chapter={ch}
                course={course}
                highlighted={highlighted === ch.id}
                learnedSet={learnedSet}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Closing recommended path                                           */
/* ------------------------------------------------------------------ */

function RecommendedPath() {
  const L = useL();

  const catalogLabel = L('打开元件图鉴', 'Open the atlas', '素子図鑑へ', '부품 도감 열기');
  const basicsLabel = L('进入数制工坊', 'Open the Logic Lab', '論理ラボへ', '논리 랩 열기');

  const steps = [
    {
      icon: Lightbulb,
      title: L('先建立直觉', 'Build intuition first', 'まず直感をつくる', '먼저 직관 만들기'),
      text: L(
        '先用生活类比弄懂它「像什么」，再记住符号与引脚。',
        'Start with an everyday analogy, then pick up the symbol and pins.',
        '日常のたとえで「何に似ているか」をつかんでから、記号とピンへ。',
        '일상 비유로 무엇을 닮았는지 이해한 뒤 기호와 핀을 익힙니다.',
      ),
      to: '/catalog',
      tone: 'bg-signal-soft text-signal-dark',
    },
    {
      icon: SlidersHorizontal,
      title: L('在原理图里做实验', 'Experiment on the schematic', '回路図で実験する', '회로도에서 실험하기'),
      text: L(
        '拖动滑块、拨动开关，看电流光点、读数与曲线即时响应。',
        'Drag sliders and flip switches: watch current dots, readings, and curves respond live.',
        'スライダーやスイッチを動かすと、電流の光・計器の値・曲線がすぐ反応。',
        '슬라이더와 스위치를 움직이면 전류 점, 계기 값, 곡선이 즉시 반응합니다.',
      ),
      to: '/catalog',
      tone: 'bg-current-soft text-current-dark',
    },
    {
      icon: Waves,
      title: L('把公式和波形连起来', 'Link formulas to waveforms', '公式と波形をつなぐ', '공식과 파형 연결하기'),
      text: L(
        '对照适用条件理解公式，再到数制工坊里观察方波与逻辑函数。',
        'Read each formula with its conditions, then study square waves and logic functions in the Logic Lab.',
        '適用条件と一緒に公式を理解し、論理ラボで方形波と論理関数を観察。',
        '적용 조건과 함께 공식을 이해하고, 논리 랩에서 구형파와 논리 함수를 관찰합니다.',
      ),
      to: '/basics',
      tone: 'bg-volt-soft text-volt-dark',
    },
    {
      icon: BrainCircuit,
      title: L('用自测收尾', 'Finish with a self-check', 'セルフチェックで締める', '자가 점검으로 마무리'),
      text: L(
        '每页三道即时解析题，答错立刻知道错在哪里，再回到薄弱处。',
        'Three instant-explanation questions per page show exactly what to review next.',
        '各ページ 3 問の即時解説付き問題で、復習すべき点がすぐわかります。',
        '페이지마다 즉시 해설 3문항으로 틀린 부분을 바로 확인하고 복습합니다.',
      ),
      to: '/catalog',
      tone: 'bg-logic-soft text-logic-dark',
    },
  ];

  return (
    <section className="container-page pb-4 pt-16 sm:pt-20" aria-labelledby="recommended-path-title">
      <div className="blueprint relative overflow-hidden rounded-[2rem] px-5 py-8 text-paper-50 shadow-lift sm:px-9 sm:py-10 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-signal/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-current/20 blur-3xl"
        />

        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="eyebrow-light">
              <Sparkles className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
              {L('推荐学习路径', 'Recommended path', 'おすすめ学習ルート', '추천 학습 경로')}
            </span>
            <h2
              id="recommended-path-title"
              className="mt-4 text-balance font-display text-[1.9rem] font-bold leading-tight tracking-tight sm:text-[2.5rem]"
            >
              {L(
                '四步走完一个章节',
                'Four steps through every chapter',
                '4 ステップで 1 章を仕上げる',
                '네 단계로 한 챕터 완성',
              )}
            </h2>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-paper/60">
              {L(
                '每一章都可以按同一条路径推进：先看懂直觉，再动手实验，把公式和波形对上号，最后用自测检验是否真的掌握。',
                'Every chapter follows the same loop: intuition first, then a hands-on lab, then formulas matched to waveforms, and a self-check to prove it stuck.',
                'どの章も同じ流れで進めます。直感 → 実験 → 公式と波形 → セルフチェックの順に学べば、理解が定着します。',
                '모든 챕터는 같은 순서로 진행합니다. 직관 → 실험 → 공식과 파형 → 자가 점검 순으로 익히면 이해가 오래갑니다.',
              )}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/catalog" className="btn-primary">
              {catalogLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/basics" className="btn-light-outline">
              {basicsLabel}
            </Link>
          </div>
        </div>

        <ol className="relative mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const linkLabel = step.to === '/basics' ? basicsLabel : catalogLabel;
            return (
              <li key={step.to + i} className="relative">
                <Link
                  to={step.to}
                  className="group flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.055] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.09]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-signal-light">
                      Step {pad2(i + 1)}
                    </span>
                    <span className={cn('inline-flex h-9 w-9 items-center justify-center rounded-xl', step.tone)}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-bold leading-snug text-paper-50">
                    {step.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-paper/60">{step.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 border-t border-white/10 pt-3 text-xs font-semibold text-paper/75 transition-colors group-hover:text-signal-light">
                    {linkLabel}
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>

                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0b1824] text-paper/50 xl:inline-flex"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function LearnPage() {
  const { t } = useLang();
  const L = useL();
  const [searchParams, setSearchParams] = useSearchParams();
  const { learned } = useProgress();
  const learnedSet = useMemo(() => new Set(learned), [learned]);

  const rawTrack = searchParams.get('track');
  const track: TrackFilter = rawTrack === 'analog' || rawTrack === 'digital' ? rawTrack : 'all';
  const chapterParam = searchParams.get('chapter');

  const [highlighted, setHighlighted] = useState<string | null>(null);
  const highlightTimer = useRef<number | null>(null);
  const tracksAnchorRef = useRef<HTMLDivElement>(null);

  const jumpToChapter = useCallback((id: string) => {
    const el = document.getElementById(`chapter-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    setHighlighted(id);
    if (highlightTimer.current !== null) window.clearTimeout(highlightTimer.current);
    highlightTimer.current = window.setTimeout(() => {
      highlightTimer.current = null;
      setHighlighted((cur) => (cur === id ? null : cur));
    }, 2600);
  }, []);

  useEffect(
    () => () => {
      if (highlightTimer.current !== null) window.clearTimeout(highlightTimer.current);
    },
    [],
  );

  // Deep link: `?chapter=digital-9` makes sure the chapter is visible (switching the
  // track filter if needed), scrolls to it, and pulses a brief highlight ring.
  useEffect(() => {
    if (!chapterParam) return;
    const target = chapters.find((c) => c.id === chapterParam);
    if (!target) return;
    if (track !== 'all' && track !== target.course) {
      const next = new URLSearchParams(searchParams);
      next.set('track', target.course);
      setSearchParams(next, { replace: true });
      return;
    }
    const raf = window.requestAnimationFrame(() => jumpToChapter(target.id));
    return () => window.cancelAnimationFrame(raf);
  }, [chapterParam, track, searchParams, setSearchParams, jumpToChapter]);

  const selectTrack = (next: TrackFilter) => {
    if (next === track) return;
    const params = new URLSearchParams(searchParams);
    params.delete('chapter');
    if (next === 'all') params.delete('track');
    else params.set('track', next);
    setSearchParams(params);
    window.requestAnimationFrame(() => {
      const anchor = tracksAnchorRef.current;
      if (!anchor) return;
      // Only pull the view back up when the reader has already scrolled into the tracks.
      if (anchor.getBoundingClientRect().top < 72) {
        anchor.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      }
    });
  };

  const tabs: { id: TrackFilter; label: string; count: number; active: string; dot: string }[] = [
    {
      id: 'all',
      label: t('catalog.all'),
      count: TRACK_CHAPTERS.analog.length + TRACK_CHAPTERS.digital.length,
      active: 'bg-ink text-paper-50 shadow-sm',
      dot: 'bg-ink/40',
    },
    {
      id: 'analog',
      label: t('common.analog'),
      count: TRACK_CHAPTERS.analog.length,
      active: 'bg-current text-white shadow-sm',
      dot: 'bg-current',
    },
    {
      id: 'digital',
      label: t('common.digital'),
      count: TRACK_CHAPTERS.digital.length,
      active: 'bg-logic text-white shadow-sm',
      dot: 'bg-logic',
    },
  ];

  const filterLabel = L('按课程筛选章节', 'Filter chapters by track', 'トラックで章を絞り込む', '트랙별로 챕터 필터');

  return (
    <div className="pb-4">
      {/* Editorial header */}
      <section className="container-page pt-8 sm:pt-10">
        <span className="eyebrow">
          <span className="h-px w-5 bg-current opacity-60" />
          {t('learn.eyebrow')}
        </span>

        <div className="mt-5 grid items-end gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          <div className="min-w-0">
            <h1 className="text-balance font-display text-[2.2rem] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[3rem] lg:text-[3.55rem]">
              {t('learn.title')}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-[15px] leading-relaxed text-ink/60 sm:text-base">
              {t('learn.subtitle')}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label={filterLabel}
                className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-ink/10 bg-ink/[0.045] p-1 sm:rounded-full"
              >
                {tabs.map((tab) => {
                  const active = track === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectTrack(tab.id)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 sm:px-4',
                        active ? tab.active : 'text-ink/60 hover:bg-white/70 hover:text-ink',
                      )}
                    >
                      <span aria-hidden="true" className={cn('h-1.5 w-1.5 rounded-full', active ? 'bg-white/85' : tab.dot)} />
                      {tab.label}
                      <span
                        className={cn(
                          'hidden font-mono text-[10.5px] font-bold tabular-nums sm:inline',
                          active ? 'text-white/70' : 'text-ink/35',
                        )}
                      >
                        {pad2(tab.count)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <OverviewPanel learnedSet={learnedSet} />
        </div>
      </section>

      {/* Tracks */}
      <div ref={tracksAnchorRef} className="container-page scroll-mt-20 pt-12 sm:pt-16">
        <div className="space-y-14 sm:space-y-20">
          {(track === 'all' || track === 'analog') && (
            <TrackSection
              key="analog"
              course="analog"
              highlighted={highlighted}
              onJump={jumpToChapter}
              learnedSet={learnedSet}
            />
          )}
          {(track === 'all' || track === 'digital') && (
            <TrackSection
              key="digital"
              course="digital"
              highlighted={highlighted}
              onJump={jumpToChapter}
              learnedSet={learnedSet}
            />
          )}
        </div>
      </div>

      <RecommendedPath />
    </div>
  );
}
