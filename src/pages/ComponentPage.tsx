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
import Component3D from '../components/three/Component3D';
import CircuitPreview from '../components/schematic/CircuitPreview';
import { LabRenderer } from '../labs/registry';
import Quiz from '../components/detail/Quiz';
import NotFoundPage from './NotFoundPage';

type TabId = 'formulas' | 'pins' | 'apps' | 'exam' | 'quiz';

function ReadCard({ label, text, icon, tone, lines = 4 }: { label: string; text: string; icon: ReactNode; tone: 'signal' | 'teal'; lines?: number }) {
  const L = useL();
  const [open, setOpen] = useState(false);
  const long = text.length > 150;
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border p-5 sm:p-6',
        tone === 'signal' ? 'border-signal/20 bg-gradient-to-br from-signal-soft/70 via-paper-50 to-paper-50' : 'border-ink/10 bg-paper-50',
      )}
    >
      <div className={cn('flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em]', tone === 'signal' ? 'text-signal-dark' : 'text-ink/45')}>
        {icon} {label}
      </div>
      <p className={cn('mt-3 text-[14.5px] leading-[1.85] text-ink/78', !open && lines === 4 && 'line-clamp-4', !open && lines === 5 && 'line-clamp-5')}>
        <MathText text={text} />
      </p>
      {long && (
        <button type="button" onClick={() => setOpen((v) => !v)} className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-signal-dark hover:underline">
          {open ? L('收起', 'Show less', '折りたたむ', '접기') : L('展开读完', 'Read more', '続きを読む', '더 보기')}
          <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')} />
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
        <p className="text-xs text-ink/50">{L('先看每一步的标题，想深入再点开——不用一口气读完。', 'Skim the step titles first, then open only what you want to dig into.', 'まず各ステップの見出しを眺め、気になるところだけ開いてください。', '각 단계 제목을 먼저 훑고, 궁금한 부분만 펼쳐 보세요.')}</p>
        <button
          type="button"
          onClick={() => setOpen(allOpen ? [0] : steps.map((_, i) => i))}
          className="shrink-0 rounded-full border border-ink/12 bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-ink/65 hover:border-ink/30 hover:text-ink"
        >
          {allOpen ? L('收起全部', 'Collapse all', 'すべて閉じる', '모두 접기') : L('展开全部', 'Expand all', 'すべて開く', '모두 펼치기')}
        </button>
      </div>
      <div className="space-y-2.5">
        {steps.map((step, i) => {
          const isOpen = open.includes(i);
          return (
            <div key={i} className={cn('overflow-hidden rounded-2xl border bg-paper-50 transition-all', isOpen ? 'border-ink/20 shadow-card' : 'border-ink/10')}>
              <button type="button" onClick={() => toggle(i)} className="flex w-full items-center gap-3.5 px-4 py-3.5 text-left sm:px-5" aria-expanded={isOpen}>
                <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-[11px] font-bold transition-colors', isOpen ? 'bg-signal text-white' : 'bg-ink/[0.06] text-ink/55')}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1 font-display text-[15px] font-bold leading-snug text-ink sm:text-base">
                  <MathText text={step.title} />
                </span>
                <ChevronDown className={cn('h-4 w-4 shrink-0 text-ink/35 transition-transform', isOpen && 'rotate-180')} />
              </button>
              {isOpen && (
                <div className="border-t border-ink/8 px-4 pb-5 pl-[4.2rem] pr-5 pt-4 text-[14px] leading-[1.85] text-ink/70 sm:px-5 sm:pl-[4.7rem]">
                  <MathText text={step.text} />
                </div>
              )}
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
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
          {chapter && (
            <>
              <Link to={`/learn?chapter=${chapter.id}`} className="hidden truncate font-medium transition-colors hover:text-ink sm:inline">{pick(chapter.title)}</Link>
              <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 opacity-50 sm:inline" />
            </>
          )}
          <span className="truncate font-semibold text-ink/80">{pick(doc.name)}</span>
        </nav>
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/35">No. {String(doc.order).padStart(2, '0')} / {components.length}</div>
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
                <span className={cn('h-1.5 w-1.5 rounded-full', chapter.course === 'analog' ? 'bg-current' : 'bg-logic')} />
                {chapter.course === 'analog' ? t('common.analogShort') : t('common.digitalShort')} {String(chapter.number).padStart(2, '0')} · {pick(chapter.title)}
              </div>
            )}
            <h1 className="mt-2 font-display text-[2.3rem] font-bold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[3rem] lg:text-[3.35rem]">{pick(doc.name)}</h1>
            <div className="mt-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.13em] text-ink/40">{pick(doc.alias)}</div>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/70 sm:text-[15.5px]">
              <MathText text={pick(doc.tagline)} />
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 lg:items-end">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => progress.toggleLearned(doc.id)}
                className={cn('btn btn-sm !px-4 !py-2.5', learned ? 'bg-[#1e7a43] text-white hover:bg-[#176236]' : 'bg-ink text-paper-50 hover:bg-ink-800')}
              >
                {learned ? <CheckCircle2 className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                {learned ? t('common.learned') : t('common.markLearned')}
              </button>
              <button type="button" onClick={() => progress.toggleBookmark(doc.id)} className={cn('btn-outline btn-sm !px-4 !py-2.5', bookmarked && '!border-signal !bg-signal-soft !text-signal-dark')}>
                {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                {bookmarked ? t('common.bookmarked') : t('common.bookmark')}
              </button>
              <a href="#lab-anchor" className="btn-ghost btn-sm !px-3 !py-2.5">
                <SlidersHorizontal className="h-4 w-4" /> {t('detail.exploreLab')}
              </a>
            </div>
            {doc.formulas[0] && (
              <div className="flex max-w-md items-center gap-3 rounded-2xl border border-ink/10 bg-paper-50/85 px-3 py-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal-dark"><Sparkles className="h-3.5 w-3.5" /></div>
                <div className="min-w-0">
                  <div className="font-mono text-[8.5px] font-bold uppercase tracking-[0.14em] text-ink/40">{t('detail.coreEquation')}</div>
                  <div className="mt-0.5 overflow-x-auto text-[14px] text-ink"><Formula tex={doc.formulas[0].tex} /></div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[1.32fr_0.68fr]">
          {/* 2D schematic */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper-50 shadow-card">
            <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-2.5">
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/55">
                <CircuitBoard className="h-3.5 w-3.5 text-signal" /> {L('原理图', 'Schematic', '回路図', '회로도')}
                <span className="ml-1 hidden font-medium normal-case tracking-normal text-ink/35 sm:inline">· {L('一眼看懂它在电路里怎么接', 'how it sits in a circuit at a glance', '回路でのつながりを一目で', '회로 연결을 한눈에')}</span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/30">2D SCHEMATIC</span>
            </div>
            <div className="flex flex-1 items-center overflow-x-auto bg-[#fbfaf6] p-2 sm:p-3">
              <div className="w-full min-w-[500px] sm:min-w-0">
                <CircuitPreview doc={doc} />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/10 px-4 py-2.5 text-[11px] text-ink/45">
              <span className="sm:hidden">{L('← 左右滑动看完整原理图 →', 'Swipe to see the full schematic', '左右にスワイプして全体を表示', '좌우로 밀어 전체 회로도 보기')}</span>
              <span className="hidden sm:inline">{L('原理示意图 · 下方实验台可拖动参数亲手试', 'Schematic overview · play with the live bench below', '回路図の概要 · 下の実験台で実際に動かせます', '회로도 개요 · 아래 실험대에서 직접 조작해 보세요')}</span>
              <a href="#deep" className="inline-flex items-center gap-1 font-semibold text-ink/55 hover:text-ink">
                {L('看公式与要点', 'Formulas & key points', '公式と要点へ', '공식과 핵심 보기')} <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* 3D part — always visible next to the schematic */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b1824] p-2 text-paper-50 shadow-lift">
            <div className="flex items-center justify-between gap-2 px-3 pb-1 pt-2">
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-paper/60">
                <Box className="h-3.5 w-3.5 text-current-light" /> {L('3D 实物', '3D part', '3D 実物', '3D 실물')}
              </div>
              <span className="truncate font-mono text-[9px] uppercase tracking-[0.12em] text-paper/35">{doc.model3d.label}</span>
            </div>
            <div className="min-h-[340px] flex-1 overflow-hidden rounded-[1.35rem]">
              <Component3D model={doc.model3d} pins={doc.pins} className="!aspect-auto h-full min-h-[340px]" />
            </div>
          </div>
        </div>
      </section>

      {/* LAB */}
      <section id="lab-anchor" className="container-page mt-10 scroll-mt-24 sm:mt-12">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="eyebrow"><span className="h-px w-5 bg-current opacity-60" /> Interactive Bench</span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{t('detail.lab')}</h2>
            <p className="mt-1 text-sm text-ink/50">{t('detail.labHint')}</p>
          </div>
          <span className="chip font-mono !text-[10px] uppercase tracking-wider">@{doc.lab.engine}</span>
        </div>
        <LabRenderer engine={doc.lab.engine} config={doc.lab.config} />
      </section>

      {/* ZERO: short, scannable */}
      <section id="zero" className="container-page mt-14 scroll-mt-24">
        <div className="mb-5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
          <span className="text-signal">01</span><span className="h-px w-5 bg-ink/20" /><span>{t('detail.fromZero')}</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <ReadCard label={t('detail.analogyLabel')} text={pick(doc.analogy)} icon={<Lightbulb className="h-4 w-4" />} tone="signal" lines={4} />
          <ReadCard label={t('detail.overviewLabel')} text={pick(doc.overview)} icon={<Sparkles className="h-4 w-4" />} tone="teal" lines={5} />
        </div>
      </section>

      {/* STEPS: accordion, no wall of text */}
      <section id="principle" className="container-page mt-10 scroll-mt-24">
        <div className="mb-5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
          <span className="text-signal">02</span><span className="h-px w-5 bg-ink/20" /><span>{t('detail.principleLabel')}</span>
          <span className="ml-auto normal-case tracking-normal text-ink/35">{doc.principle.length} {L('步', 'steps', 'ステップ', '단계')}</span>
        </div>
        <StepAccordion steps={doc.principle.map((s) => ({ title: pick(s.title), text: pick(s.text) }))} />
      </section>

      {/* DEEP DIVE TABS */}
      <section id="deep" className="container-page mt-12 scroll-mt-24">
        <div className="mb-5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
          <span className="text-signal">03</span><span className="h-px w-5 bg-ink/20" /><span>{L('按需深入 · 点标签切换', 'Dig deeper · pick a tab', '必要に応じて · タブで切替', '필요할 때만 · 탭 전환')}</span>
        </div>
        <div className="no-scrollbar mb-5 flex gap-1.5 overflow-x-auto rounded-2xl border border-ink/10 bg-paper-50 p-1.5">
          {tabs.map((tb) => (
            <button
              key={tb.id}
              type="button"
              onClick={() => setTab(tb.id)}
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-all',
                tab === tb.id ? 'bg-ink text-paper-50 shadow-sm' : 'text-ink/55 hover:bg-ink/[0.045] hover:text-ink',
              )}
            >
              {tb.icon}
              {tb.label}
              {typeof tb.count === 'number' && tb.count > 0 && (
                <span className={cn('ml-0.5 rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold', tab === tb.id ? 'bg-white/15 text-paper-50' : 'bg-ink/[0.07] text-ink/50')}>{tb.count}</span>
              )}
            </button>
          ))}
        </div>

        {tab === 'formulas' && (
          <div className="grid gap-4 md:grid-cols-2">
            {doc.formulas.map((f, i) => (
              <div key={i} className={cn('flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 shadow-sm', doc.formulas.length % 2 === 1 && i === doc.formulas.length - 1 && 'md:col-span-2')}>
                <div className="flex items-center justify-between gap-3 border-b border-ink/8 px-4 py-3 sm:px-5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex h-6 shrink-0 items-center rounded-md bg-ink px-1.5 font-mono text-[10px] font-bold text-paper-50">F{i + 1}</span>
                    <h3 className="truncate font-display text-sm font-bold text-ink"><MathText text={pick(f.title)} /></h3>
                  </div>
                  <button type="button" onClick={() => copyFormula(f.tex, i)} className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold text-ink/40 hover:bg-ink/5 hover:text-ink" aria-label={t('common.copy')}>
                    {copied === i ? <Check className="h-3.5 w-3.5 text-[#1e7a43]" /> : <Copy className="h-3.5 w-3.5" />}
                    <span className="hidden sm:inline">{copied === i ? t('common.copied') : t('common.copy')}</span>
                  </button>
                </div>
                <div className="flex flex-1 items-center overflow-x-auto bg-[#fbfaf6] px-4 py-5 sm:px-6">
                  <Formula tex={f.tex} block className="w-full text-[15px] text-ink" />
                </div>
                <div className="border-t border-ink/8 px-4 py-3 text-[12.5px] leading-relaxed text-ink/60 sm:px-5"><MathText text={pick(f.note)} /></div>
              </div>
            ))}
          </div>
        )}

        {tab === 'pins' && (
          <div className="grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper-50">
              <div className="flex items-center justify-between border-b border-ink/8 bg-paper-100/50 px-5 py-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">{t('detail.pinsLabel')}</span>
                <span className="font-mono text-[10px] text-ink/30">{doc.pins.length} pins</span>
              </div>
              <div className="divide-y divide-ink/8">
                {doc.pins.map((pin, i) => (
                  <div key={i} className="flex items-start gap-3 px-4 py-3.5 sm:px-5">
                    <span className="mt-0.5 inline-flex min-w-[2.5rem] shrink-0 items-center justify-center rounded-lg border border-ink/10 bg-white px-2 py-1 font-mono text-[11px] font-bold text-ink shadow-sm">{pin.name}</span>
                    <p className="min-w-0 flex-1 text-[13.5px] leading-relaxed text-ink/70"><MathText text={pick(pin.role)} /></p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-paper-50 p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45"><span className="h-1.5 w-1.5 rounded-full bg-volt" /> {t('detail.specsLabel')}</div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
                {doc.specs.map((spec, i) => (
                  <div key={i} className="rounded-xl border border-ink/8 bg-white/70 p-3.5">
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-ink/40"><MathText text={pick(spec.label)} /></div>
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
                  <div key={i} className="rounded-2xl border border-ink/10 bg-paper-50 p-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-current-soft text-current-dark"><Icon className="h-4 w-4" /></span>
                      <h3 className="font-display text-[15px] font-bold text-ink"><MathText text={pick(app.title)} /></h3>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-ink/65"><MathText text={pick(app.text)} /></p>
                  </div>
                );
              })}
            </div>
            <div className="overflow-hidden rounded-2xl border border-signal/20 bg-gradient-to-br from-[#fdf4ef] to-paper-50">
              <div className="flex items-center gap-2.5 border-b border-signal/15 px-5 py-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-signal/12 text-signal-dark"><AlertTriangle className="h-4 w-4" /></span>
                <h3 className="font-display text-lg font-bold text-ink">{t('detail.pitfallsLabel')}</h3>
              </div>
              <div className="grid gap-x-8 p-2 sm:grid-cols-2 sm:p-3">
                {doc.pitfalls.map((p, i) => (
                  <div key={i} className="flex gap-3 rounded-xl p-3.5 sm:p-4">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal/12 font-mono text-[10px] font-bold text-signal-dark">{i + 1}</span>
                    <div className="min-w-0">
                      <h4 className="font-display text-[14px] font-bold leading-snug text-ink"><MathText text={pick(p.title)} /></h4>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink/65"><MathText text={pick(p.text)} /></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'exam' && (
          <div className="rounded-2xl border border-volt/30 bg-gradient-to-br from-volt-soft/80 via-paper-50 to-paper-50 p-5 sm:p-7">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-volt/25 text-volt-dark"><GraduationCap className="h-4 w-4" /></span>
              <div>
                <h3 className="font-display text-lg font-bold text-ink">{t('detail.examLabel')}</h3>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-volt-dark/70">Key takeaways · 60-second review</p>
              </div>
            </div>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {pickList(doc.examTips).map((tip, i) => (
                <li key={i} className="flex items-start gap-2.5 rounded-xl bg-white/60 px-3.5 py-3 text-[13.5px] leading-relaxed text-ink/75">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-volt-dark" />
                  <span><MathText text={tip} /></span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === 'quiz' && <Quiz key={doc.id} doc={doc} />}
      </section>

      {/* RELATED */}
      <section id="related" className="container-page mt-14 scroll-mt-24">
        <div className="mb-5 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
          <span className="text-signal">04</span><span className="h-px w-5 bg-ink/20" /><span>{t('detail.relatedLabel')}</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {related.map((r) => <ComponentCard key={r.id} doc={r} compact />)}
        </div>
        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-ink/10 pt-6 sm:grid-cols-2">
          {neighbours.prev ? (
            <Link to={`/component/${neighbours.prev.id}`} className="group flex items-center gap-3 rounded-2xl border border-ink/10 bg-paper-50 p-4 transition-all hover:border-ink/25 hover:shadow-card">
              <ArrowLeft className="h-4 w-4 shrink-0 text-ink/35 transition-transform group-hover:-translate-x-1" />
              <div className="min-w-0">
                <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">{t('common.back')}</div>
                <div className="mt-0.5 truncate font-display text-sm font-bold text-ink">{pick(neighbours.prev.name)}</div>
              </div>
            </Link>
          ) : <span />}
          {neighbours.next ? (
            <Link to={`/component/${neighbours.next.id}`} className="group flex items-center justify-end gap-3 rounded-2xl border border-ink/10 bg-paper-50 p-4 text-right transition-all hover:border-ink/25 hover:shadow-card">
              <div className="min-w-0">
                <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/35">Next</div>
                <div className="mt-0.5 truncate font-display text-sm font-bold text-ink">{pick(neighbours.next.name)}</div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-ink/35 transition-transform group-hover:translate-x-1" />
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
