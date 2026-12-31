import { useEffect, useState, type ComponentType } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Binary,
  BookOpen,
  Boxes,
  Check,
  ChevronRight,
  CircuitBoard,
  Compass,
  Cpu,
  FlaskConical,
  Info,
  Layers,
  ListChecks,
  Map as MapIcon,
  Route,
  Sigma,
} from 'lucide-react';
import type { Chapter, ComponentDoc } from '../types';
import { chapters } from '../data/chapters';
import { lectureByChapter } from '../data/lecture';
import { componentById } from '../data/components';
import { ComponentCard } from '../components/ui/ComponentCard';
import { Formula, MathText } from '../components/ui/MathText';
import { useL, useLang } from '../i18n/LanguageContext';
import { useProgress } from '../lib/progress';
import { cn } from '../lib/utils';

type Track = 'analog' | 'digital';
type TrackFilter = 'all' | Track;
type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

const ANALOG_CHAPTERS: Chapter[] = chapters
  .filter((c) => c.course === 'analog')
  .sort((a, b) => a.number - b.number);
const DIGITAL_CHAPTERS: Chapter[] = chapters
  .filter((c) => c.course === 'digital')
  .sort((a, b) => a.number - b.number);
const ALL_LINKED_IDS: string[] = Array.from(new Set(chapters.flatMap((c) => c.componentIds))).filter((id) =>
  Boolean(componentById[id]),
);

interface Theme {
  pillActive: string;
  heroCard: string;
  iconBox: string;
  text: string;
  dot: string;
  bar: string;
  chip: string;
  headerBg: string;
  checkBox: string;
  railActive: string;
  highlight: string;
  notice: string;
  ring: string;
}

const THEME: Record<Track, Theme> = {
  analog: {
    pillActive: 'border-current bg-current text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_20px_-10px_rgba(11,125,121,0.85)]',
    heroCard: 'border-current/20 bg-gradient-to-br from-[#dff1ee] via-paper-50 to-paper-50',
    iconBox: 'bg-current text-white shadow-[0_12px_26px_-12px_rgba(11,125,121,0.85)]',
    text: 'text-current-dark',
    dot: 'bg-current',
    bar: 'bg-current',
    chip: 'border-current/20 bg-current-soft/80 text-current-dark',
    headerBg: 'bg-gradient-to-br from-[#e3f3f0] via-paper-50 to-paper-50',
    checkBox: 'bg-current-soft text-current-dark',
    railActive: 'bg-current-soft text-current-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_6px_-2px_rgba(11,125,121,0.25)]',
    highlight: 'border-current ring-4 ring-current/30 ring-offset-2 ring-offset-paper shadow-lift',
    notice: 'border-current/25 bg-current-soft/60 text-current-dark',
    ring: 'stroke-current',
  },
  digital: {
    pillActive: 'border-logic bg-logic text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_20px_-10px_rgba(61,91,217,0.85)]',
    heroCard: 'border-logic/20 bg-gradient-to-br from-[#e6eafe] via-paper-50 to-paper-50',
    iconBox: 'bg-logic text-white shadow-[0_12px_26px_-12px_rgba(61,91,217,0.85)]',
    text: 'text-logic-dark',
    dot: 'bg-logic',
    bar: 'bg-logic',
    chip: 'border-logic/20 bg-logic-soft/80 text-logic-dark',
    headerBg: 'bg-gradient-to-br from-[#eaedfe] via-paper-50 to-paper-50',
    checkBox: 'bg-logic-soft text-logic-dark',
    railActive: 'bg-logic-soft text-logic-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_6px_-2px_rgba(61,91,217,0.25)]',
    highlight: 'border-logic ring-4 ring-logic/30 ring-offset-2 ring-offset-paper shadow-lift',
    notice: 'border-logic/25 bg-logic-soft/60 text-logic-dark',
    ring: 'stroke-logic',
  },
};

function linkedDocsOf(chapter: Chapter): ComponentDoc[] {
  return chapter.componentIds
    .map((id) => componentById[id])
    .filter((doc): doc is ComponentDoc => Boolean(doc));
}

function ProgressRing({
  pct,
  track,
  size = 76,
  stroke = 7,
}: {
  pct: number;
  track: Track;
  size?: number;
  stroke?: number;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, pct));
  const offset = circumference - (clamped / 100) * circumference;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} className="stroke-ink/10" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className={cn('transition-all duration-700', THEME[track].ring)}
      />
    </svg>
  );
}

function SubHeading({
  icon: Icon,
  text,
  count,
  track,
}: {
  icon: IconType;
  text: string;
  count?: number;
  track: Track;
}) {
  const theme = THEME[track];
  return (
    <div className="flex items-center gap-2">
      <Icon className={cn('h-4 w-4 shrink-0', theme.text)} />
      <h4 className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-ink/75">{text}</h4>
      {typeof count === 'number' && (
        <span
          className={cn(
            'rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums',
            theme.chip,
          )}
        >
          {count}
        </span>
      )}
    </div>
  );
}

function ChapterCard({
  chapter,
  highlighted,
  track,
}: {
  chapter: Chapter;
  highlighted: boolean;
  track: Track;
}) {
  const { t, pick, pickList } = useLang();
  const { isLearned } = useProgress();
  const theme = THEME[track];

  const docs = linkedDocsOf(chapter);
  const learned = docs.filter((doc) => isLearned(doc.id)).length;
  const pct = docs.length ? Math.round((learned / docs.length) * 100) : 0;
  const lecture = lectureByChapter[chapter.id];
  const topics = lecture ? lecture.outline.map((o) => `${o.num} ${pick(o.title)}`) : pickList(chapter.topics);
  const formulas = lecture ? lecture.formulas.slice(0, 6) : chapter.formulas ?? [];
  const summary = lecture ? pick(lecture.focus) : pick(chapter.summary);
  const num = String(chapter.number).padStart(2, '0');

  return (
    <article
      id={`chapter-${chapter.id}`}
      className={cn(
        'relative scroll-mt-24 overflow-hidden rounded-[1.75rem] border bg-paper-50 transition-all duration-500',
        highlighted ? theme.highlight : 'border-ink/10 shadow-card',
      )}
    >
      <div className={cn('h-1 w-full', theme.bar)} />

      <header
        className={cn(
          'relative overflow-hidden border-b border-ink/[0.08] px-5 pb-5 pt-5 sm:px-7 sm:pb-6 sm:pt-6',
          theme.headerBg,
        )}
      >
        <span className={cn('reg-marks pointer-events-none absolute inset-0 hidden opacity-30 sm:block', theme.text)} aria-hidden="true" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 right-2 select-none font-display text-[112px] font-bold leading-none tracking-tighter text-ink/[0.05]"
        >
          {num}
        </span>

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
          <div
            className={cn(
              'relative flex h-[66px] w-[66px] shrink-0 flex-col items-center justify-center rounded-2xl ring-1 ring-inset ring-white/25',
              theme.iconBox,
            )}
          >
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.24em] opacity-75">CH</span>
            <span className="font-display text-[27px] font-bold leading-none tracking-tight">{num}</span>
          </div>

          <div className="min-w-0 flex-1">
            <span
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em]',
                theme.chip,
              )}
            >
              <span className={cn('h-1.5 w-1.5 rounded-full', theme.dot)} />
              {track === 'analog' ? 'Track A' : 'Track D'} · {t(`common.${track}Short`)}
            </span>
            <h3 className="mt-2.5 text-balance font-display text-[22px] font-bold leading-tight text-ink sm:text-[27px]">
              {pick(chapter.title)}
            </h3>
            <p className="mt-2.5 text-pretty text-[13.5px] leading-relaxed text-ink/65"><MathText text={summary} /></p>
            <Link
              to={`/chapter/${chapter.id}`}
              className={cn(
                'mt-3.5 inline-flex items-center gap-1.5 rounded-full border bg-paper-50/80 px-3.5 py-1.5 text-[12px] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition-all hover:-translate-y-0.5 hover:shadow-card',
                theme.chip,
              )}
            >
              <CircuitBoard className="h-3.5 w-3.5" />
              {t('learn.openChapter')}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="relative mt-5 flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="h-2 overflow-hidden rounded-full bg-ink/[0.08] shadow-[inset_0_1px_2px_rgba(12,26,38,0.12)]">
              <div
                className={cn('h-full rounded-full transition-all duration-700 ease-expo', theme.bar)}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="ruler mt-1 opacity-30" aria-hidden="true" />
          </div>
          <span className="shrink-0 rounded-full border border-ink/[0.08] bg-paper-25 px-2.5 py-1 font-mono text-[10.5px] font-semibold tabular-nums text-ink/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
            {learned}/{docs.length} {t('common.learned')}
          </span>
        </div>
      </header>

      <div className="space-y-6 px-5 py-6 sm:px-7">
        <section>
          <SubHeading icon={ListChecks} text={t('learn.topics')} count={topics.length} track={track} />
          <ul className="mt-3.5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {topics.map((topic, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink/75">
                <span
                  className={cn(
                    'mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-md',
                    theme.checkBox,
                  )}
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </section>

        {formulas.length > 0 && (
          <section className="dot-grid-fine rounded-2xl border border-ink/[0.08] bg-paper-100/70 p-4 sm:p-5">
            <SubHeading icon={Sigma} text={t('learn.formulas')} count={formulas.length} track={track} />
            <div className="mt-3.5 flex flex-wrap gap-2.5">
              {formulas.map((formula, i) => (
                <div
                  key={i}
                  className="flex min-w-0 max-w-full flex-col gap-1 rounded-xl border border-ink/[0.09] bg-paper-25 px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_6px_-4px_rgba(12,26,38,0.2)]"
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink/45">
                    {pick(formula.label)}
                  </span>
                  <Formula
                    tex={formula.tex}
                    className="block max-w-full overflow-x-auto overflow-y-hidden text-[13.5px] leading-relaxed text-ink"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        <section>
          <SubHeading icon={Boxes} text={t('learn.linked')} count={docs.length} track={track} />
          {docs.length > 0 ? (
            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              {docs.map((doc) => (
                <ComponentCard key={doc.id} doc={doc} compact />
              ))}
            </div>
          ) : (
            <p className="mt-3.5 flex items-start gap-2.5 rounded-2xl border border-dashed border-ink/15 bg-paper-100/60 px-4 py-3.5 text-[13px] leading-relaxed text-ink/55">
              <Info className={cn('mt-0.5 h-4 w-4 shrink-0', theme.text)} />
              <span>{t('learn.noLinked')}</span>
            </p>
          )}
        </section>
      </div>
    </article>
  );
}

function TrackSection({
  track,
  list,
  railRight,
  activeId,
  highlightId,
  onJump,
  forced,
  onSwitchTrack,
}: {
  track: Track;
  list: Chapter[];
  railRight: boolean;
  activeId: string | null;
  highlightId: string | null;
  onJump: (id: string) => void;
  forced: boolean;
  onSwitchTrack: () => void;
}) {
  const { t, pick } = useLang();
  const { isLearned } = useProgress();
  const L = useL();
  const theme = THEME[track];

  const linkedIds = Array.from(new Set(list.flatMap((c) => c.componentIds))).filter((id) =>
    Boolean(componentById[id]),
  );
  const learnedCount = linkedIds.filter((id) => isLearned(id)).length;
  const pct = linkedIds.length ? Math.round((learnedCount / linkedIds.length) * 100) : 0;
  const title = track === 'analog' ? t('common.analog') : t('common.digital');
  const desc =
    track === 'analog'
      ? L(
          '从信号与放大器出发，走过二极管、晶体管、运算放大器、反馈与电源。',
          'Start with signals and amplifiers, then move through diodes, transistors, op-amps, feedback, and power.',
          '信号と増幅器から出発し、ダイオード、トランジスタ、演算増幅器、帰還、電源へと進みます。',
          '신호와 증폭기에서 출발해 다이오드, 트랜지스터, 연산증폭기, 궤환, 전원으로 이어집니다.',
        )
      : L(
          '从数制与逻辑代数出发，走过门电路、组合逻辑、触发器、时序电路与数模接口。',
          'Start with number systems and Boolean algebra, then move through gates, combinational logic, flip-flops, sequential circuits, and interfaces.',
          '基数と論理代数から出発し、ゲート、組合せ論理、フリップフロップ、順序回路、インターフェースへと進みます。',
          '진법과 논리 대수에서 출발해 게이트, 조합 논리, 플립플롭, 순차 회로, 인터페이스로 이어집니다.',
        );

  const railTitle = L('章节目录', 'Chapters', '章一覧', '장 목차');

  const rail = (
    <aside className="order-first min-w-0 lg:order-none">
      <div className="min-w-0 rounded-2xl border border-ink/[0.09] bg-paper-50/95 p-2 shadow-card backdrop-blur lg:sticky lg:top-24 lg:p-3">
        <div className="mb-2 hidden items-center justify-between gap-2 border-b border-ink/[0.07] px-1.5 pb-2.5 pt-1 lg:flex">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
            <span className={cn('h-1.5 w-1.5 rounded-full', theme.dot)} aria-hidden="true" />
            {railTitle}
          </span>
          <span className={cn('rounded-md border border-ink/[0.08] bg-paper-25 px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]', theme.text)}>
            {String(list.length).padStart(2, '0')}
          </span>
        </div>
        <nav
          aria-label={`${title} — ${railTitle}`}
          className="no-scrollbar -mx-0.5 flex max-w-[calc(100vw-3rem)] gap-1.5 overflow-x-auto px-0.5 pb-0.5 lg:mx-0 lg:max-w-none lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {list.map((ch) => {
            const isActive = activeId === ch.id;
            const docs = linkedDocsOf(ch);
            const complete = docs.length > 0 && docs.every((doc) => isLearned(doc.id));
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onJump(ch.id)}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'group flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-3 py-2 text-left text-[12px] font-medium transition-all duration-200 lg:w-full lg:items-start lg:whitespace-normal lg:px-2.5 lg:py-2.5',
                  isActive
                    ? cn('border-transparent font-semibold', theme.railActive)
                    : 'border-ink/10 bg-paper-50 text-ink/65 hover:border-ink/25 hover:text-ink lg:border-transparent lg:bg-transparent lg:hover:bg-ink/[0.045]',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-[10px] font-bold tabular-nums lg:pt-[2px]',
                    isActive ? theme.text : 'text-ink/35',
                  )}
                >
                  {String(ch.number).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1 lg:leading-snug">{pick(ch.title)}</span>
                {complete && <Check className={cn('h-3.5 w-3.5 shrink-0 lg:mt-0.5', theme.text)} strokeWidth={3} />}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );

  return (
    <section id={`track-${track}`} className="scroll-mt-24">
      {/* Track summary banner */}
      <div className={cn('relative overflow-hidden rounded-[2rem] border p-6 shadow-card sm:p-8', theme.heroCard)}>
        <span className={cn('absolute inset-x-0 top-0 h-1', theme.bar)} aria-hidden="true" />
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -right-14 -top-16 h-56 w-56 rounded-full opacity-20 blur-3xl',
            theme.dot,
          )}
        />
        <span className={cn('reg-marks pointer-events-none absolute inset-0 hidden opacity-40 sm:block', theme.text)} aria-hidden="true" />
        <div className="ruler pointer-events-none absolute right-6 top-3 hidden w-32 opacity-40 lg:block" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={cn(
                  'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset ring-white/25',
                  theme.iconBox,
                )}
              >
                {track === 'analog' ? <CircuitBoard className="h-5 w-5" /> : <Cpu className="h-5 w-5" />}
              </span>
              <span className={cn('font-mono text-[11px] font-bold uppercase tracking-[0.2em]', theme.text)}>
                {track === 'analog' ? 'Track A' : 'Track D'} · {list.length} {t('common.chapters')}
              </span>
            </div>
            <h2 className="mt-4 text-balance font-display text-[1.9rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[2.4rem]">
              {title}
            </h2>
            <p className="mt-2.5 max-w-xl text-pretty text-sm leading-[1.8] text-ink/60">{desc}</p>
          </div>

          <div className="flex shrink-0 items-center gap-5 rounded-2xl border border-ink/[0.09] bg-paper-50/90 px-5 py-4 shadow-card backdrop-blur">
            <div className="relative h-[76px] w-[76px] shrink-0">
              <ProgressRing pct={pct} track={track} />
              <span className="absolute inset-0 flex items-center justify-center font-display text-[19px] font-bold tabular-nums text-ink">
                {pct}%
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">
                <span className={cn('h-1.5 w-1.5 rounded-full', theme.dot)} aria-hidden="true" />
                {L('已掌握进度', 'Mastery', '学習の進み具合', '학습 진행률')}
              </div>
              <div className="mt-1.5 font-display text-[28px] font-bold leading-none tabular-nums text-ink">
                {learnedCount}
                <span className="text-base font-medium text-ink/40"> / {linkedIds.length}</span>
              </div>
              <div className="mt-1.5 text-[11.5px] text-ink/55">
                {linkedIds.length} {t('common.components')}
              </div>
            </div>
          </div>
        </div>

        {forced && (
          <div
            className={cn(
              'relative mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-[12.5px] font-medium',
              theme.notice,
            )}
          >
            <span className="flex items-center gap-2">
              <Info className="h-4 w-4 shrink-0" />
              {L(
                '当前筛选属于另一方向，已临时为你保留该章节。',
                'This chapter belongs to the other track, so it stays visible for now.',
                'この章はもう一方のトラックに属するため、一時的に表示しています。',
                '이 장은 다른 트랙에 속해 있어 임시로 표시 중입니다.',
              )}
            </span>
            <button
              type="button"
              onClick={onSwitchTrack}
              className="inline-flex items-center gap-1 rounded-full border border-current/25 bg-paper-50/70 px-3 py-1.5 text-[12px] font-semibold transition-colors hover:bg-paper-50"
            >
              {track === 'analog'
                ? L(
                    '切换到模拟电子技术',
                    'Switch to Analog Electronics',
                    'アナログ電子技術に切り替える',
                    '아날로그 전자기술로 전환',
                  )
                : L(
                    '切换到数字电子技术',
                    'Switch to Digital Electronics',
                    'ディジタル電子技術に切り替える',
                    '디지털 전자기술로 전환',
                  )}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Rail + chapter cards */}
      <div
        className={cn(
          'mt-5 grid grid-cols-1 gap-5',
          railRight ? 'lg:grid-cols-[minmax(0,1fr)_232px] lg:gap-6' : 'lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-6',
        )}
      >
        {!railRight && rail}
        <div className="min-w-0 space-y-5">
          {list.map((ch) => (
            <ChapterCard key={ch.id} chapter={ch} highlighted={highlightId === ch.id} track={track} />
          ))}
        </div>
        {railRight && rail}
      </div>
    </section>
  );
}

export default function LearnPage() {
  const { t } = useLang();
  const L = useL();
  const { isLearned } = useProgress();
  const [searchParams, setSearchParams] = useSearchParams();
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const trackParam = searchParams.get('track');
  const track: TrackFilter = trackParam === 'analog' || trackParam === 'digital' ? trackParam : 'all';
  const chapterParam = searchParams.get('chapter');
  const focusedChapter = chapterParam ? chapters.find((c) => c.id === chapterParam) : undefined;

  const showAnalog = track === 'all' || track === 'analog' || focusedChapter?.course === 'analog';
  const showDigital = track === 'all' || track === 'digital' || focusedChapter?.course === 'digital';
  const analogForced = showAnalog && track === 'digital' && focusedChapter?.course === 'analog';
  const digitalForced = showDigital && track === 'analog' && focusedChapter?.course === 'digital';

  const visibleKey = [
    ...(showAnalog ? ANALOG_CHAPTERS.map((c) => c.id) : []),
    ...(showDigital ? DIGITAL_CHAPTERS.map((c) => c.id) : []),
  ].join('|');

  // Deep link: ?chapter=<id> → smooth-scroll into view and flash a ring on that chapter.
  useEffect(() => {
    if (!chapterParam) {
      setHighlightId(null);
      return;
    }
    const target = chapters.find((c) => c.id === chapterParam);
    if (!target) return;

    setHighlightId(target.id);
    let raf1 = 0;
    let raf2 = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        document.getElementById(`chapter-${target.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    const timer = window.setTimeout(() => {
      setHighlightId((cur) => (cur === target.id ? null : cur));
    }, 3400);
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
    };
  }, [chapterParam]);

  // Scroll spy: keep the rail chip of the chapter nearest the top highlighted.
  useEffect(() => {
    const ids = visibleKey ? visibleKey.split('|') : [];
    if (!ids.length) return;
    const els = ids
      .map((id) => document.getElementById(`chapter-${id}`))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    setActiveId((prev) => (prev && ids.includes(prev) ? prev : ids[0]));
    if (typeof IntersectionObserver === 'undefined') return;

    const visibility = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visibility.set(entry.target.id, entry.isIntersecting);
        const firstVisible = ids.find((id) => visibility.get(`chapter-${id}`));
        if (firstVisible) setActiveId(firstVisible);
      },
      { rootMargin: '-92px 0px -58% 0px', threshold: 0 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleKey]);

  const setTrack = (next: TrackFilter) => {
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('track');
    else params.set('track', next);
    params.delete('chapter');
    setSearchParams(params, { replace: true });
    setHighlightId(null);
  };

  const jumpToChapter = (id: string) => {
    const el = document.getElementById(`chapter-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveId(id);
  };

  const scrollToTracks = () => {
    const target = document.getElementById('track-analog') ?? document.getElementById('track-digital');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalLinked = ALL_LINKED_IDS.length;
  const learnedLinked = ALL_LINKED_IDS.filter((id) => isLearned(id)).length;
  const overallPct = totalLinked ? Math.round((learnedLinked / totalLinked) * 100) : 0;

  const filters: { id: TrackFilter; label: string; count: number; dotClass: string; activeClass: string }[] = [
    {
      id: 'all',
      label: L('全部', 'All', 'すべて', '전체'),
      count: chapters.length,
      dotClass: 'bg-ink',
      activeClass: 'border-ink bg-ink text-paper-50 shadow-[0_8px_20px_-10px_rgba(12,26,38,0.75)]',
    },
    {
      id: 'analog',
      label: t('common.analog'),
      count: ANALOG_CHAPTERS.length,
      dotClass: 'bg-current',
      activeClass: THEME.analog.pillActive,
    },
    {
      id: 'digital',
      label: t('common.digital'),
      count: DIGITAL_CHAPTERS.length,
      dotClass: 'bg-logic',
      activeClass: THEME.digital.pillActive,
    },
  ];

  const steps: {
    icon: IconType;
    title: string;
    text: string;
    cta: string;
    to?: string;
    onClick?: () => void;
  }[] = [
    {
      icon: MapIcon,
      title: L('先读章节地图', 'Read the chapter map', 'まず章の地図を読む', '먼저 장 지도 읽기'),
      text: L(
        '用筛选器切换模电与数电，扫一遍每章的核心主题与必会公式，建立整体框架。',
        'Switch between analog and digital, skim each chapter’s core topics and must-know formulas, and build the big picture.',
        'フィルターでアナログとディジタルを切り替え、各章の核心トピックと必須公式に目を通して全体像をつかみます。',
        '필터로 아날로그와 디지털을 오가며 각 장의 핵심 주제와 필수 공식을 훑어 전체 그림을 잡습니다.',
      ),
      cta: L('回到课程地图', 'Back to the map', 'マップに戻る', '지도로 돌아가기'),
      onClick: scrollToTracks,
    },
    {
      icon: BookOpen,
      title: L('精读关联元件', 'Study the linked parts', '関連素子をじっくり読む', '연결 부품 정독하기'),
      text: L(
        '点开章节里的元件卡片，从原理、引脚、参数到典型应用，把概念落到具体器件上。',
        'Open the component cards in each chapter and move from principles, pins, and specs to real applications.',
        '章の素子カードを開き、原理・ピン・仕様から応用まで、概念を具体的な部品に結びつけます。',
        '장의 부품 카드를 열어 원리, 핀, 사양부터 응용까지 개념을 구체적인 소자에 연결합니다.',
      ),
      cta: L('打开元件图鉴', 'Open the atlas', '素子図鑑を開く', '부품 도감 열기'),
      to: '/catalog',
    },
    {
      icon: FlaskConical,
      title: L('动手做实验', 'Run the labs', '実験で手を動かす', '실험 직접 해보기'),
      text: L(
        '在元件页的交互实验里拖动滑块、切换输入，亲眼看到电压、电流与波形如何变化。',
        'Drag the sliders and flip the inputs in each interactive lab to watch voltages, currents, and waveforms respond.',
        '素子ページのインタラクティブ実験でスライダーや入力を動かし、電圧・電流・波形の変化を観察します。',
        '부품 페이지의 인터랙티브 실험에서 슬라이더와 입력을 바꾸며 전압, 전류, 파형의 변화를 직접 봅니다.',
      ),
      cta: L('找个元件动手试', 'Find a part to try', '素子を選んで試す', '부품 골라 해보기'),
      to: '/catalog',
    },
    {
      icon: Binary,
      title: L('练熟数制与逻辑', 'Sharpen your logic basics', '基数と論理を固める', '진법과 논리 다지기'),
      text: L(
        '先用数制工坊把进制转换、卡诺图、逻辑函数与波形练熟，再回到数字章节会轻松很多。',
        'Warm up with bases, Karnaugh maps, logic functions, and waveforms in the Logic Lab before returning to the digital chapters.',
        '論理ラボで基数変換・カルノー図・論理関数・波形に慣れてからディジタル章に戻ると、理解がぐっと楽になります。',
        '논리 랩에서 진법 변환, 카르노 맵, 논리 함수, 파형을 먼저 익힌 뒤 디지털 장으로 돌아오면 훨씬 수월합니다.',
      ),
      cta: L('进入数制工坊', 'Open the Logic Lab', '論理ラボへ', '논리 랩 열기'),
      to: '/basics',
    },
  ];

  return (
    <div className="pb-6">
      {/* HEADER BAND */}
      <section className="container-page pt-5 sm:pt-7">
        <div className="blueprint relative overflow-hidden rounded-[1.9rem] text-paper-50 shadow-bezel ring-1 ring-ink/10 sm:rounded-[2.2rem]">
          <div className="pointer-events-none absolute -left-20 top-4 h-72 w-72 rounded-full bg-current/35 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rounded-full bg-logic/35 blur-3xl" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          <div className="reg-marks pointer-events-none absolute inset-0 hidden text-paper sm:block" aria-hidden="true" />
          <div className="ruler ruler-light pointer-events-none absolute inset-x-8 top-3 hidden opacity-40 lg:block" aria-hidden="true" />

          <div className="relative grid gap-8 px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-12 lg:pb-12 lg:pt-16">
            <div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/75 backdrop-blur">
                <Compass className="h-3.5 w-3.5 text-signal-light" />
                {t('learn.eyebrow')}
              </span>
              <h1 className="mt-5 max-w-2xl text-balance font-display text-[2.15rem] font-bold leading-[1.04] tracking-[-0.035em] text-paper-50 sm:text-[2.8rem] lg:text-[3.3rem]">
                {t('learn.title')}
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-[14.5px] leading-[1.8] text-paper/65">
                {t('learn.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-bezel">
              <div className="bg-[#0a1826]/90 px-3.5 py-4 backdrop-blur sm:px-4 sm:py-5">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal-light shadow-[0_0_6px_rgba(255,122,77,0.8)]" aria-hidden="true" />
                  <span className="font-display text-[28px] font-bold leading-none text-paper-50 sm:text-[32px]">
                    {String(chapters.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="mt-2.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-paper/45 sm:text-[10px]">
                  {L('章节', 'Chapters', '章', '챕터')}
                </div>
              </div>
              <div className="bg-[#0a1826]/90 px-3.5 py-4 backdrop-blur sm:px-4 sm:py-5">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-current-light shadow-[0_0_6px_rgba(22,163,157,0.8)]" aria-hidden="true" />
                  <span className="font-display text-[28px] font-bold leading-none text-paper-50 sm:text-[32px]">
                    {String(totalLinked).padStart(2, '0')}
                  </span>
                </div>
                <div className="mt-2.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-paper/45 sm:text-[10px]">
                  {L('关联元件', 'Linked parts', '関連素子', '연결 부품')}
                </div>
              </div>
              <div className="bg-[#0a1826]/90 px-3.5 py-4 backdrop-blur sm:px-4 sm:py-5">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-logic-light shadow-[0_0_6px_rgba(108,134,242,0.8)]" aria-hidden="true" />
                  <span className="font-display text-[28px] font-bold leading-none text-paper-50 sm:text-[32px]">
                    {overallPct}
                    <span className="text-base font-semibold text-paper/50">%</span>
                  </span>
                </div>
                <div className="mt-2.5 font-mono text-[9.5px] font-semibold uppercase leading-snug tracking-[0.12em] text-paper/45 sm:text-[10px]">
                  {learnedLinked}/{totalLinked} {L('已掌握', 'learned', '学習済み', '학습 완료')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRACK FILTER PILLS */}
      <section className="container-page pt-5">
        <div className="flex flex-col gap-4 rounded-2xl border border-ink/[0.09] bg-paper-50 p-3 shadow-card sm:p-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={L('按方向筛选', 'Filter by track', 'トラックで絞り込み', '트랙 필터')}
          >
            <span className="mr-1 hidden items-center gap-1.5 px-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40 sm:inline-flex">
              <Layers className="h-3.5 w-3.5" />
              {L('按方向筛选', 'Filter by track', 'トラックで絞り込み', '트랙 필터')}
            </span>
            {filters.map((f) => {
              const active = track === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTrack(f.id)}
                  aria-pressed={active}
                  className={cn(
                    'inline-flex min-h-[40px] select-none items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 ease-swift active:scale-[0.97] sm:px-4',
                    active
                      ? f.activeClass
                      : 'border-ink/10 bg-paper-25 text-ink/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] hover:border-ink/25 hover:bg-white hover:text-ink',
                  )}
                >
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      active ? 'bg-white/85' : f.dotClass,
                    )}
                  />
                  {f.label}
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums',
                      active ? 'bg-white/20 text-white' : 'bg-ink/[0.06] text-ink/50',
                    )}
                  >
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 px-1 lg:pr-1.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
              {L('总进度', 'Overall progress', '全体の進捗', '전체 진행률')}
            </span>
            <div className="min-w-0 flex-1 lg:w-36 lg:flex-none">
              <div className="h-2 overflow-hidden rounded-full bg-ink/10 shadow-[inset_0_1px_2px_rgba(12,26,38,0.15)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-current to-logic transition-all duration-700 ease-expo"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <div className="ruler mt-1 opacity-30" aria-hidden="true" />
            </div>
            <span className="w-9 text-right font-mono text-[11px] font-bold tabular-nums text-ink/60">{overallPct}%</span>
          </div>
        </div>
      </section>

      {/* TRACK SECTIONS */}
      <div className="container-page space-y-14 pt-10 sm:space-y-16 sm:pt-12">
        {showAnalog && (
          <TrackSection
            track="analog"
            list={ANALOG_CHAPTERS}
            railRight={false}
            activeId={activeId}
            highlightId={highlightId}
            onJump={jumpToChapter}
            forced={analogForced}
            onSwitchTrack={() => setTrack('analog')}
          />
        )}
        {showDigital && (
          <TrackSection
            track="digital"
            list={DIGITAL_CHAPTERS}
            railRight
            activeId={activeId}
            highlightId={highlightId}
            onJump={jumpToChapter}
            forced={digitalForced}
            onSwitchTrack={() => setTrack('digital')}
          />
        )}
      </div>

      {/* CLOSING 4-STEP STUDY STRIP */}
      <section className="container-page pt-16 sm:pt-20">
        <div className="blueprint relative overflow-hidden rounded-[1.9rem] px-6 py-9 text-paper-50 shadow-bezel ring-1 ring-ink/10 sm:rounded-[2.2rem] sm:px-10 sm:py-11 lg:px-12 lg:py-14">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" aria-hidden="true" />
          <div className="reg-marks pointer-events-none absolute inset-0 hidden text-paper sm:block" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-signal/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-current/25 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="eyebrow-light">
              <Route className="h-3.5 w-3.5 text-signal-light" />
              {L('四步学习法', '4-step study path', '4ステップ学習法', '4단계 학습법')}
            </span>
            <h2 className="mt-3 text-balance font-display text-[1.9rem] font-bold leading-[1.1] tracking-[-0.03em] text-paper-50 sm:text-[2.45rem]">
              {L(
                '把章节地图变成自己的知识',
                'Turn the chapter map into knowledge you own',
                '章の地図を自分の知識に変える',
                '장 지도를 내 지식으로 만들기',
              )}
            </h2>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-paper/60">
              {L(
                '课程地图负责指路，真正的掌握来自读元件、做实验、练基础这三件事的循环。',
                'The map shows the way; real mastery comes from cycling through component guides, interactive labs, and logic drills.',
                '地図は道しるべ。本当の理解は、素子を読み、実験し、基礎を練る循環から生まれます。',
                '지도는 길잡이일 뿐, 진짜 이해는 부품 읽기, 실험, 기초 연습의 순환에서 나옵니다.',
              )}
            </p>
          </div>

          <ol className="relative mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={i}
                className="group relative flex flex-col rounded-2xl border border-white/[0.12] bg-white/[0.055] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur transition-all duration-300 ease-expo hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.09]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-paper-50 ring-1 ring-inset ring-white/10 transition-transform duration-500 ease-spring group-hover:-rotate-6">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-paper/35">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[17px] font-bold leading-snug text-paper-50">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-paper/60">{step.text}</p>
                {step.to ? (
                  <Link
                    to={step.to}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 text-[12.5px] font-semibold text-signal-light transition-colors hover:text-signal"
                  >
                    {step.cta}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={step.onClick}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 text-[12.5px] font-semibold text-signal-light transition-colors hover:text-signal"
                  >
                    {step.cta}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                )}
              </li>
            ))}
          </ol>

          <div className="relative mt-8 flex flex-wrap items-center gap-3">
            <Link to="/catalog" className="btn-primary">
              {t('common.explore')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/basics" className="btn-light-outline">
              <Binary className="h-4 w-4" />
              {L('进入数制工坊', 'Open Logic Lab', '論理ラボへ', '논리 랩 열기')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
