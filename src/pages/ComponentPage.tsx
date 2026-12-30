import { useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Box,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircuitBoard,
  Copy,
  Cpu,
  GraduationCap,
  LayoutGrid,
  Lightbulb,
  ListChecks,
  Radio,
  Sigma,
  SlidersHorizontal,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { useLang, useL } from '../i18n/LanguageContext';
import { chapters } from '../data/chapters';
import { components, getComponent, getNeighbours, getRelatedComponents } from '../data/components';
import { useProgress } from '../lib/progress';
import { cn } from '../lib/utils';
import { CategoryBadge, CourseBadge, LevelBadge } from '../components/ui/Badges';
import { Formula, MathText } from '../components/ui/MathText';
import { ComponentCard } from '../components/ui/ComponentCard';
import { Reveal } from '../components/ui/Reveal';
import Component3D from '../components/three/Component3D';
import CircuitPreview from '../components/schematic/CircuitPreview';
import { LabRenderer } from '../labs/registry';
import Quiz from '../components/detail/Quiz';
import NotFoundPage from './NotFoundPage';

type TabId = 'formulas' | 'pins' | 'apps' | 'exam' | 'quiz';

function SectionMarker({ num, label, aside }: { num: string; label: string; aside?: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="inline-flex h-6 shrink-0 items-center rounded-md bg-ink px-2 font-mono text-[10px] font-bold tracking-[0.12em] text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
        {num}
      </span>
      <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink/50">{label}</span>
      <span className="h-px min-w-4 flex-1 bg-ink/[0.09]" aria-hidden="true" />
      {aside ? <span className="shrink-0 font-mono text-[10px] tabular-nums text-ink/35">{aside}</span> : null}
    </div>
  );
}

function ReadCard({ label, text, icon, tone, lines = 4 }: { label: string; text: string; icon: ReactNode; tone: 'signal' | 'teal'; lines?: number }) {
  const L = useL();
  const [open, setOpen] = useState(false);
  const long = text.length > 150;
  return (
    <div
      className={cn(
        'relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border p-5 shadow-card sm:p-7',
        tone === 'signal'
          ? 'border-signal/20 bg-gradient-to-br from-signal-soft/80 via-paper-50 to-paper-50'
          : 'border-ink/[0.09] bg-gradient-to-br from-current-soft/60 via-paper-50 to-paper-50',
      )}
    >
      <span className={cn('absolute inset-y-0 left-0 w-1', tone === 'signal' ? 'bg-signal' : 'bg-current')} aria-hidden="true" />
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]',
            tone === 'signal' ? 'bg-white/80 text-signal-dark' : 'bg-white/80 text-current-dark',
          )}
        >
          {icon}
        </span>
        <span className={cn('font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]', tone === 'signal' ? 'text-signal-dark' : 'text-current-dark')}>
          {label}
        </span>
      </div>
      <p className={cn('mt-4 text-[14.5px] leading-[1.9] text-ink/80', !open && lines === 4 && 'line-clamp-4', !open && lines === 5 && 'line-clamp-5')}>
        <MathText text={text} />
      </p>
      {long && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/10 bg-white/70 px-3 py-1.5 text-[11.5px] font-semibold text-ink/65 transition-colors hover:border-ink/25 hover:text-ink"
        >
          {open ? L('收起', 'Show less', '折りたたむ', '접기') : L('展开读完', 'Read more', '続きを読む', '더 보기')}
          <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-300', open && 'rotate-180')} />
        </button>
      )}
    </div>
  );
}

function StepAccordion({ steps }: { steps: { title: string; text: string }[] }) {
  const L = useL();
  const [open, setOpen] = useState<number[]>([0]);
  const allOpen = open.length === steps.length;
  const toggle = (i: number) => setOpen((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-pretty text-xs leading-relaxed text-ink/50">
          {L('先看每一步的标题，想深入再点开——不用一口气读完。', 'Skim the step titles first, then open only what you want to dig into.', 'まず各ステップの見出しを眺め、気になるところだけ開いてください。', '각 단계 제목을 먼저 훑고, 궁금한 부분만 펼쳐 보세요.')}
        </p>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? [0] : steps.map((_, i) => i))}
          className="shrink-0 rounded-full border border-ink/10 bg-paper-50 px-3 py-1.5 text-[11px] font-semibold text-ink/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors hover:border-ink/30 hover:text-ink"
        >
          {allOpen ? L('收起全部', 'Collapse all', 'すべて閉じる', '모두 접기') : L('展开全部', 'Expand all', 'すべて開く', '모두 펼치기')}
        </button>
      </div>
      <div className="space-y-2.5">
        {steps.map((step, i) => {
          const isOpen = open.includes(i);
          return (
            <div
              key={i}
              className={cn(
                'overflow-hidden rounded-2xl border transition-[border-color,box-shadow,background-color] duration-300',
                isOpen ? 'border-ink/20 bg-paper-25 shadow-card' : 'border-ink/[0.09] bg-paper-50 hover:border-ink/20',
              )}
            >
              <button
                type="button"
                onClick={() => toggle(i)}
                className="flex w-full items-center gap-3.5 px-4 py-4 text-left sm:px-5"
                aria-expanded={isOpen}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-[11px] font-bold transition-all duration-300',
                    isOpen
                      ? 'bg-signal text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_16px_-8px_rgba(238,91,43,0.9)]'
                      : 'bg-ink/[0.06] text-ink/55',
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1 text-pretty font-display text-[15px] font-bold leading-snug text-ink sm:text-base">
                  <MathText text={step.title} />
                </span>
                <span
                  className={cn(
                    'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                    isOpen ? 'rotate-180 border-ink bg-ink text-paper-50' : 'border-ink/10 text-ink/40',
                  )}
                >
                  <ChevronDown className="h-3.5 w-3.5" />
                </span>
              </button>
              <div
                aria-hidden={!isOpen}
                className={cn(
                  'grid transition-[grid-template-rows,opacity] duration-500 ease-expo',
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                )}
              >
                <div className="overflow-hidden">
                  <div className="ml-4 border-l-2 border-signal/25 px-0 pb-5 pl-4 pr-4 pt-1 text-[14px] leading-[1.9] text-ink/70 sm:ml-[1.5rem] sm:pl-6 sm:pr-6">
                    <MathText text={step.text} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ComponentContent({ doc }: { doc: NonNullable<ReturnType<typeof getComponent>> }) {
  const { t, pick, pickList } = useLang();
  const L = useL();
  const progress = useProgress();
  const [tab, setTab] = useState<TabId>('formulas');
  const [copied, setCopied] = useState<number | null>(null);

  const chapter = chapters.find((c) => c.id === doc.chapter);
  const neighbours = getNeighbours(doc.id);
  const related = getRelatedComponents(doc.id);
  const learned = progress.isLearned(doc.id);
  const bookmarked = progress.isBookmarked(doc.id);
  const quizResult = progress.quiz[doc.id];
  const appIcons = [Cpu, Zap, Radio, Wrench];

  const tabs: { id: TabId; label: string; icon: ReactNode; count?: number }[] = [
    { id: 'formulas', label: L('核心公式', 'Formulas', '公式', '핵심 공식'), icon: <Sigma className="h-3.5 w-3.5" />, count: doc.formulas.length },
    { id: 'pins', label: L('引脚与参数', 'Pins & specs', 'ピンと仕様', '핀과 사양'), icon: <LayoutGrid className="h-3.5 w-3.5" /> },
    { id: 'apps', label: L('应用与避坑', 'Uses & traps', '用途と注意', '활용과 함정'), icon: <Wrench className="h-3.5 w-3.5" /> },
    { id: 'exam', label: L('考场速记', 'Exam hits', '試験対策', '시험 포인트'), icon: <GraduationCap className="h-3.5 w-3.5" /> },
    { id: 'quiz', label: L('自测', 'Self-check', 'セルフチェック', '자가 점검'), icon: <ListChecks className="h-3.5 w-3.5" />, count: quizResult?.correct },
  ];

  const copyFormula = async (tex: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(tex);
      setCopied(idx);
      window.setTimeout(() => setCopied((v) => (v === idx ? null : v)), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="pb-6">
      {/* Breadcrumb */}
      <div className="container-page flex flex-wrap items-center justify-between gap-3 pb-4 pt-6 text-xs text-ink/50">
        <nav className="flex min-w-0 items-center gap-1.5" aria-label="Breadcrumb">
          <Link to="/catalog" className="shrink-0 font-medium transition-colors hover:text-ink">{t('detail.breadcrumbCatalog')}</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-40" />
          {chapter && (
            <>
              <Link to={`/learn?chapter=${chapter.id}`} className="hidden truncate font-medium transition-colors hover:text-ink sm:inline">{pick(chapter.title)}</Link>
              <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 opacity-40 sm:inline" />
            </>
          )}
          <span className="truncate font-semibold text-ink/80">{pick(doc.name)}</span>
        </nav>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/45">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          No. {String(doc.order).padStart(2, '0')} / {components.length}
        </div>
      </div>

      {/* HERO: compact title + both schematic and 3D visible */}
      <section className="container-page">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <CourseBadge course={doc.course} solid />
              <CategoryBadge category={doc.category} />
              <LevelBadge level={doc.level} />
            </div>
            {chapter && (
              <div className="mt-4 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/45">
                <span className={cn('h-1.5 w-1.5 rounded-full', chapter.course === 'analog' ? 'bg-current' : 'bg-logic')} aria-hidden="true" />
                {chapter.course === 'analog' ? t('common.analogShort') : t('common.digitalShort')} {String(chapter.number).padStart(2, '0')} · {pick(chapter.title)}
              </div>
            )}
            <h1 className="mt-2.5 text-balance font-display text-[2.35rem] font-bold leading-[1.02] tracking-[-0.04em] text-ink sm:text-[3.05rem] lg:text-[3.5rem]">
              {pick(doc.name)}
            </h1>
            <div className="mt-3 flex items-center gap-2.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.13em] text-ink/40">
              <span className="h-px w-5 bg-ink/20" aria-hidden="true" />
              {pick(doc.alias)}
            </div>
            <p className="mt-3.5 max-w-2xl text-pretty text-[15px] leading-[1.8] text-ink/70 sm:text-[15.5px]">
              <MathText text={pick(doc.tagline)} />
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 lg:items-end">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => progress.toggleLearned(doc.id)}
                className={cn(
                  'btn btn-sm !px-4 !py-2.5',
                  learned
                    ? 'bg-[#1e7a43] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_20px_-12px_rgba(30,122,67,0.85)] hover:-translate-y-0.5 hover:bg-[#176236]'
                    : 'bg-ink text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_20px_-12px_rgba(12,26,38,0.8)] hover:-translate-y-0.5 hover:bg-ink-800',
                )}
              >
                {learned ? <CheckCircle2 className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                {learned ? t('common.learned') : t('common.markLearned')}
              </button>
              <button
                type="button"
                onClick={() => progress.toggleBookmark(doc.id)}
                className={cn(
                  'btn-outline btn-sm !px-4 !py-2.5',
                  bookmarked && '!border-signal !bg-signal-soft !text-signal-dark',
                )}
              >
                {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                {bookmarked ? t('common.bookmarked') : t('common.bookmark')}
              </button>
              <a href="#lab-anchor" className="btn-ghost btn-sm !px-3 !py-2.5">
                <SlidersHorizontal className="h-4 w-4" /> {t('detail.exploreLab')}
              </a>
            </div>
            {doc.formulas[0] && (
              <div className="relative flex max-w-md items-center gap-3 overflow-hidden rounded-2xl border border-ink/[0.09] bg-paper-50 py-2.5 pl-4 pr-3.5 shadow-card">
                <span className="absolute inset-y-0 left-0 w-[3px] bg-signal" aria-hidden="true" />
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal-dark">
                  <Sparkles className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[8.5px] font-bold uppercase tracking-[0.16em] text-ink/40">{t('detail.coreEquation')}</div>
                  <div className="mt-0.5 overflow-x-auto text-[14px] text-ink"><Formula tex={doc.formulas[0].tex} /></div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[1.32fr_0.68fr]">
          {/* 2D schematic */}
          <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[1.6rem] border border-ink/[0.09] bg-paper-50 shadow-card">
            <div className="flex items-center justify-between gap-3 border-b border-ink/[0.08] bg-gradient-to-b from-paper-100/70 to-paper-50 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/60">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-ink text-signal-light">
                  <CircuitBoard className="h-3.5 w-3.5" />
                </span>
                <span className="shrink-0">{L('原理图', 'Schematic', '回路図', '회로도')}</span>
                <span className="ml-0.5 hidden truncate font-medium normal-case tracking-normal text-ink/40 md:inline">
                  · {L('一眼看懂它在电路里怎么接', 'how it sits in a circuit at a glance', '回路でのつながりを一目で', '회로 연결을 한눈에')}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/10 bg-white/70 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink/45">
                <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" /> 2D
              </span>
            </div>
            <div className="relative flex flex-1 items-center overflow-x-auto bg-[#fbfaf6] p-2 sm:p-3">
              <span className="dot-grid-fine pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
              <span className="reg-marks pointer-events-none absolute inset-0 hidden text-ink/60 sm:block" aria-hidden="true" />
              <div className="relative w-full min-w-[500px] sm:min-w-0">
                <CircuitPreview doc={doc} />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/[0.08] bg-paper-50 px-4 py-2.5 text-[11px] text-ink/45">
              <span className="sm:hidden">{L('← 左右滑动看完整原理图 →', 'Swipe to see the full schematic', '左右にスワイプして全体を表示', '좌우로 밀어 전체 회로도 보기')}</span>
              <span className="hidden sm:inline">{L('原理示意图 · 下方实验台可拖动参数亲手试', 'Schematic overview · play with the live bench below', '回路図の概要 · 下の実験台で実際に動かせます', '회로도 개요 · 아래 실험대에서 직접 조작해 보세요')}</span>
              <a href="#deep" className="group inline-flex items-center gap-1 font-semibold text-ink/55 transition-colors hover:text-ink">
                {L('看公式与要点', 'Formulas & key points', '公式と要点へ', '공식과 핵심 보기')}
                <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* 3D part — always visible next to the schematic */}
          <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0a1723] p-2 text-paper-50 shadow-bezel ring-1 ring-ink/10">
            <div className="blueprint-fine pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-current/25 blur-2xl" aria-hidden="true" />
            <div className="relative flex items-center justify-between gap-2 px-3 pb-1 pt-2">
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-paper/65">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/10 text-current-light">
                  <Box className="h-3.5 w-3.5" />
                </span>
                {L('3D 实物', '3D part', '3D 実物', '3D 실물')}
              </div>
              <span className="truncate rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-paper/45">
                {doc.model3d.label}
              </span>
            </div>
            <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-[1.35rem]">
              <Component3D model={doc.model3d} pins={doc.pins} className="!aspect-auto h-full min-h-[340px]" />
            </div>
            <div className="ruler ruler-light pointer-events-none relative mx-3 mb-1 mt-1.5 opacity-30" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* LAB */}
      <section id="lab-anchor" className="container-page mt-12 scroll-mt-24 sm:mt-14">
        <div className="relative mb-5 flex flex-wrap items-end justify-between gap-4 overflow-hidden rounded-[1.5rem] border border-ink/[0.09] bg-gradient-to-br from-paper-50 via-paper-50 to-current-soft/40 px-5 py-5 shadow-card sm:px-7 sm:py-6">
          <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-signal to-volt" aria-hidden="true" />
          <div className="min-w-0">
            <span className="eyebrow">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-signal" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
              Interactive Bench
              <span className="h-px w-8 bg-ink/15" aria-hidden="true" />
            </span>
            <h2 className="mt-2 font-display text-[1.7rem] font-bold tracking-[-0.025em] text-ink sm:text-[2rem]">{t('detail.lab')}</h2>
            <p className="mt-1.5 max-w-2xl text-pretty text-sm leading-relaxed text-ink/55">{t('detail.labHint')}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper-25 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
            <span className="h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_6px_rgba(11,125,121,0.6)]" aria-hidden="true" />
            @{doc.lab.engine}
          </span>
          <span className="ruler pointer-events-none absolute bottom-0 left-0 right-0 h-2 opacity-30" aria-hidden="true" />
        </div>
        <LabRenderer engine={doc.lab.engine} config={doc.lab.config} />
      </section>

      {/* ZERO: short, scannable */}
      <section id="zero" className="container-page mt-14 scroll-mt-24">
        <SectionMarker num="01" label={t('detail.fromZero')} />
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="h-full">
            <ReadCard label={t('detail.analogyLabel')} text={pick(doc.analogy)} icon={<Lightbulb className="h-4 w-4" />} tone="signal" lines={4} />
          </Reveal>
          <Reveal delay={90} className="h-full">
            <ReadCard label={t('detail.overviewLabel')} text={pick(doc.overview)} icon={<Sparkles className="h-4 w-4" />} tone="teal" lines={5} />
          </Reveal>
        </div>
      </section>

      {/* STEPS: accordion, no wall of text */}
      <section id="principle" className="container-page mt-12 scroll-mt-24">
        <SectionMarker num="02" label={t('detail.principleLabel')} aside={`${doc.principle.length} ${L('步', 'steps', 'ステップ', '단계')}`} />
        <StepAccordion steps={doc.principle.map((s) => ({ title: pick(s.title), text: pick(s.text) }))} />
      </section>

      {/* DEEP DIVE TABS */}
      <section id="deep" className="container-page mt-12 scroll-mt-24">
        <SectionMarker num="03" label={L('按需深入 · 点标签切换', 'Dig deeper · pick a tab', '必要に応じて · タブで切替', '필요할 때만 · 탭 전환')} />
        <div className="no-scrollbar mb-5 flex gap-1 overflow-x-auto rounded-2xl border border-ink/[0.09] bg-ink/[0.04] p-1.5 shadow-inset" role="tablist">
          {tabs.map((tb) => (
            <button
              key={tb.id}
              type="button"
              role="tab"
              aria-selected={tab === tb.id}
              onClick={() => setTab(tb.id)}
              className={cn(
                'inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-all duration-300 ease-swift active:scale-[0.98] sm:px-4',
                tab === tb.id
                  ? 'bg-ink text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_16px_-10px_rgba(12,26,38,0.8)]'
                  : 'text-ink/55 hover:bg-white/60 hover:text-ink',
              )}
            >
              {tb.icon}
              {tb.label}
              {typeof tb.count === 'number' && tb.count > 0 && (
                <span
                  className={cn(
                    'ml-0.5 rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold tabular-nums',
                    tab === tb.id ? 'bg-white/15 text-paper-50' : 'bg-ink/[0.07] text-ink/50',
                  )}
                >
                  {tb.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div key={tab} className="animate-rise">
          {tab === 'formulas' && (
            <div className="grid gap-4 md:grid-cols-2">
              {doc.formulas.map((f, i) => (
                <div
                  key={i}
                  className={cn(
                    'group flex flex-col overflow-hidden rounded-2xl border border-ink/[0.09] bg-paper-50 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-ink/20',
                    doc.formulas.length % 2 === 1 && i === doc.formulas.length - 1 && 'md:col-span-2',
                  )}
                >
                  <div className="flex items-center justify-between gap-3 border-b border-ink/[0.07] px-4 py-3 sm:px-5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="inline-flex h-6 shrink-0 items-center rounded-md bg-ink px-1.5 font-mono text-[10px] font-bold text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">F{i + 1}</span>
                      <h3 className="truncate font-display text-sm font-bold text-ink"><MathText text={pick(f.title)} /></h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyFormula(f.tex, i)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-transparent px-2 py-1 text-[10px] font-semibold text-ink/40 transition-colors hover:border-ink/10 hover:bg-white hover:text-ink"
                      aria-label={t('common.copy')}
                    >
                      {copied === i ? <Check className="h-3.5 w-3.5 text-[#1e7a43]" /> : <Copy className="h-3.5 w-3.5" />}
                      <span className="hidden sm:inline">{copied === i ? t('common.copied') : t('common.copy')}</span>
                    </button>
                  </div>
                  <div className="dot-grid-fine relative flex flex-1 items-center overflow-x-auto bg-[#fbfaf6] px-4 py-6 sm:px-6">
                    <Formula tex={f.tex} block className="relative w-full text-[15px] text-ink" />
                  </div>
                  <div className="border-t border-ink/[0.07] px-4 py-3 text-[12.5px] leading-relaxed text-ink/60 sm:px-5"><MathText text={pick(f.note)} /></div>
                </div>
              ))}
            </div>
          )}

          {tab === 'pins' && (
            <div className="grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
              <div className="overflow-hidden rounded-2xl border border-ink/[0.09] bg-paper-50 shadow-card">
                <div className="flex items-center justify-between border-b border-ink/[0.07] bg-gradient-to-b from-paper-100/70 to-paper-50 px-5 py-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/50">{t('detail.pinsLabel')}</span>
                  <span className="font-mono text-[10px] tabular-nums text-ink/35">{doc.pins.length} pins</span>
                </div>
                <div className="divide-y divide-ink/[0.06]">
                  {doc.pins.map((pin, i) => (
                    <div key={i} className="flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-paper-25 sm:px-5">
                      <span className="mt-0.5 inline-flex min-w-[2.5rem] shrink-0 items-center justify-center rounded-lg border border-ink/10 bg-gradient-to-b from-white to-paper-100 px-2 py-1 font-mono text-[11px] font-bold text-ink shadow-key">
                        {pin.name}
                      </span>
                      <p className="min-w-0 flex-1 text-[13.5px] leading-relaxed text-ink/70"><MathText text={pick(pin.role)} /></p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-ink/[0.09] bg-paper-50 p-5 shadow-card sm:p-6">
                <div className="mb-4 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-volt shadow-[0_0_6px_rgba(232,165,32,0.7)]" aria-hidden="true" /> {t('detail.specsLabel')}
                </div>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                  {doc.specs.map((spec, i) => (
                    <div key={i} className="rounded-xl border border-ink/[0.08] bg-gradient-to-b from-white to-paper-50 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-colors hover:border-ink/20">
                      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink/40"><MathText text={pick(spec.label)} /></div>
                      <div className="mt-1.5 text-[13.5px] font-semibold leading-snug text-ink/85"><MathText text={pick(spec.value)} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'apps' && (
            <div className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                {doc.applications.map((app, i) => {
                  const Icon = appIcons[i % appIcons.length];
                  return (
                    <div key={i} className="group relative overflow-hidden rounded-2xl border border-ink/[0.09] bg-paper-50 p-5 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-current/30">
                      <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-current transition-transform duration-500 ease-expo group-hover:scale-x-100" aria-hidden="true" />
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-current-soft text-current-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-[15px] font-bold text-ink"><MathText text={pick(app.title)} /></h3>
                      </div>
                      <p className="mt-3 text-[13.5px] leading-[1.8] text-ink/65"><MathText text={pick(app.text)} /></p>
                    </div>
                  );
                })}
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-signal/20 bg-gradient-to-br from-[#fdf4ef] to-paper-50 shadow-card">
                <span className="absolute inset-y-0 left-0 w-1 bg-signal" aria-hidden="true" />
                <div className="flex items-center gap-2.5 border-b border-signal/15 px-5 py-4">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-signal/12 text-signal-dark">
                    <AlertTriangle className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink">{t('detail.pitfallsLabel')}</h3>
                </div>
                <div className="grid gap-x-6 p-2 sm:grid-cols-2 sm:p-3">
                  {doc.pitfalls.map((p, i) => (
                    <div key={i} className="flex gap-3 rounded-xl p-3.5 transition-colors hover:bg-white/50 sm:p-4">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal/12 font-mono text-[10px] font-bold text-signal-dark">{i + 1}</span>
                      <div className="min-w-0">
                        <h4 className="font-display text-[14px] font-bold leading-snug text-ink"><MathText text={pick(p.title)} /></h4>
                        <p className="mt-1 text-[13px] leading-[1.75] text-ink/65"><MathText text={pick(p.text)} /></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'exam' && (
            <div className="relative overflow-hidden rounded-2xl border border-volt/30 bg-gradient-to-br from-volt-soft/80 via-paper-50 to-paper-50 p-5 shadow-card sm:p-7">
              <span className="absolute inset-y-0 left-0 w-1 bg-volt" aria-hidden="true" />
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-volt/25 text-volt-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{t('detail.examLabel')}</h3>
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-volt-dark/70">Key takeaways · 60-second review</p>
                </div>
              </div>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {pickList(doc.examTips).map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5 rounded-xl border border-white/70 bg-white/65 px-3.5 py-3 text-[13.5px] leading-[1.75] text-ink/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-volt-dark" strokeWidth={3} />
                    <span><MathText text={tip} /></span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'quiz' && <Quiz key={doc.id} doc={doc} />}
        </div>
      </section>

      {/* RELATED */}
      <section id="related" className="container-page mt-14 scroll-mt-24">
        <SectionMarker num="04" label={t('detail.relatedLabel')} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {related.map((r, i) => (
            <Reveal key={r.id} delay={i * 60} className="h-full">
              <ComponentCard doc={r} compact />
            </Reveal>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-ink/[0.08] pt-6 sm:grid-cols-2">
          {neighbours.prev ? (
            <Link
              to={`/component/${neighbours.prev.id}`}
              className="group flex items-center gap-3.5 rounded-2xl border border-ink/[0.09] bg-paper-50 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_1px_2px_rgba(12,26,38,0.04)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-ink/20 hover:bg-paper-25 hover:shadow-card"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-paper-25 text-ink/45 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper-50">
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              </span>
              <div className="min-w-0">
                <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-ink/35">{t('common.back')}</div>
                <div className="mt-0.5 truncate font-display text-[15px] font-bold text-ink">{pick(neighbours.prev.name)}</div>
              </div>
            </Link>
          ) : <span />}
          {neighbours.next ? (
            <Link
              to={`/component/${neighbours.next.id}`}
              className="group flex items-center justify-end gap-3.5 rounded-2xl border border-ink/[0.09] bg-paper-50 p-4 text-right shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_1px_2px_rgba(12,26,38,0.04)] transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-ink/20 hover:bg-paper-25 hover:shadow-card"
            >
              <div className="min-w-0">
                <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-ink/35">Next</div>
                <div className="mt-0.5 truncate font-display text-[15px] font-bold text-ink">{pick(neighbours.next.name)}</div>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-paper-25 text-ink/45 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-paper-50">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          ) : <span />}
        </div>
      </section>
    </div>
  );
}

export default function ComponentPage() {
  const { id } = useParams();
  const doc = getComponent(id);
  if (!doc) return <NotFoundPage />;
  return <ComponentContent key={doc.id} doc={doc} />;
}
