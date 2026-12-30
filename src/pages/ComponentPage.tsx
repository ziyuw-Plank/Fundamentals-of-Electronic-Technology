import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Cpu,
  GraduationCap,
  Lightbulb,
  ListChecks,
  Radio,
  SlidersHorizontal,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { chapters } from '../data/chapters';
import { getComponent, getNeighbours, getRelatedComponents } from '../data/components';
import { useProgress } from '../lib/progress';
import { cn } from '../lib/utils';
import { CategoryBadge, CourseBadge, LevelBadge } from '../components/ui/Badges';
import { Formula, MathText } from '../components/ui/MathText';
import { ComponentCard } from '../components/ui/ComponentCard';
import Component3D from '../components/three/Component3D';
import { LabRenderer } from '../labs/registry';
import Quiz from '../components/detail/Quiz';
import NotFoundPage from './NotFoundPage';

const NAV_ITEMS = [
  { id: 'zero', key: 'detail.fromZero' },
  { id: 'principle', key: 'detail.principleLabel' },
  { id: 'formulas', key: 'detail.formulasLabel' },
  { id: 'pins', key: 'detail.pinsLabel' },
  { id: 'apps', key: 'detail.applicationsLabel' },
  { id: 'quiz', key: 'detail.quizLabel' },
  { id: 'related', key: 'detail.relatedLabel' },
];

function BlockHeading({ num, overline, title, desc, action }: { num: string; overline: string; title: string; desc?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">
          <span className="text-signal">{num}</span>
          <span className="h-px w-5 bg-ink/20" />
          <span>{overline}</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-[1.8rem]">{title}</h2>
        {desc && <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink/55">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

export default function ComponentPage() {
  const { id } = useParams();
  const doc = getComponent(id);
  const { lang, t, pick, pickList } = useLang();
  const progress = useProgress();
  const [activeSection, setActiveSection] = useState('zero');
  const [copiedFormula, setCopiedFormula] = useState<number | null>(null);

  const chapter = useMemo(() => chapters.find((c) => c.id === doc?.chapter), [doc?.chapter]);
  const neighbours = doc ? getNeighbours(doc.id) : {};
  const related = doc ? getRelatedComponents(doc.id) : [];

  useEffect(() => {
    if (!doc) return;
    setActiveSection('zero');
    setCopiedFormula(null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 },
    );
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [doc?.id]);

  if (!doc) return <NotFoundPage />;

  const scrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyFormula = async (tex: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(tex);
      setCopiedFormula(idx);
      window.setTimeout(() => setCopiedFormula((v) => (v === idx ? null : v)), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const learned = progress.isLearned(doc.id);
  const bookmarked = progress.isBookmarked(doc.id);
  const appIcons = [Cpu, Zap, Radio, Wrench];
  const quizResult = progress.quiz[doc.id];

  return (
    <div className="pb-6">
      {/* Top breadcrumb */}
      <div className="container-page flex flex-wrap items-center justify-between gap-3 pb-4 pt-6 text-xs text-ink/50">
        <nav className="flex min-w-0 items-center gap-1.5" aria-label="Breadcrumb">
          <Link to="/catalog" className="shrink-0 font-medium transition-colors hover:text-ink">{t('detail.breadcrumbCatalog')}</Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
          {chapter && (
            <>
              <Link to={`/learn?chapter=${chapter.id}`} className="hidden truncate font-medium transition-colors hover:text-ink sm:inline">
                {pick(chapter.title)}
              </Link>
              <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 opacity-50 sm:inline" />
            </>
          )}
          <span className="truncate font-semibold text-ink/80">{pick(doc.name)}</span>
        </nav>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/35">
          <span>No. {String(doc.order).padStart(2, '0')} / {String(45).padStart(2, '0')}</span>
        </div>
      </div>

      {/* HERO */}
      <section className="container-page">
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
          <div className="flex min-w-0 flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2">
              <CourseBadge course={doc.course} solid />
              <CategoryBadge category={doc.category} />
              <LevelBadge level={doc.level} />
            </div>
            {chapter && (
              <div className="mt-5 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/45">
                <span className={cn('h-1.5 w-1.5 rounded-full', chapter.course === 'analog' ? 'bg-current' : 'bg-logic')} />
                {chapter.course === 'analog' ? t('common.analogShort') : t('common.digitalShort')} {String(chapter.number).padStart(2, '0')} · {pick(chapter.title)}
              </div>
            )}
            <h1 className="mt-2 font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[3.4rem] lg:text-[3.9rem]">
              {pick(doc.name)}
            </h1>
            <div className="mt-2 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-ink/40">{pick(doc.alias)}</div>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-ink/70 sm:text-[17px]">
              <MathText text={pick(doc.tagline)} />
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => progress.toggleLearned(doc.id)}
                className={cn(
                  'btn btn-sm !px-4 !py-2.5',
                  learned ? 'bg-[#1e7a43] text-white shadow-sm hover:bg-[#176236]' : 'bg-ink text-paper-50 hover:bg-ink-800',
                )}
              >
                {learned ? <CheckCircle2 className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                {learned ? t('common.learned') : t('common.markLearned')}
              </button>
              <button
                type="button"
                onClick={() => progress.toggleBookmark(doc.id)}
                className={cn('btn-outline btn-sm !px-4 !py-2.5', bookmarked && '!border-signal !bg-signal-soft !text-signal-dark')}
              >
                {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                {bookmarked ? t('common.bookmarked') : t('common.bookmark')}
              </button>
              <button type="button" onClick={() => scrollTo('lab-anchor')} className="btn-ghost btn-sm !px-3 !py-2.5">
                <SlidersHorizontal className="h-4 w-4" /> {t('detail.exploreLab')}
              </button>
            </div>

            {doc.formulas[0] && (
              <div className="mt-7 flex max-w-xl items-center gap-4 rounded-2xl border border-ink/10 bg-paper-50/80 p-3.5 pr-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal-soft text-signal-dark">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">{t('detail.coreEquation')}</div>
                  <div className="mt-0.5 overflow-x-auto text-[15px] text-ink">
                    <Formula tex={doc.formulas[0].tex} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3D panel */}
          <div className="relative min-w-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b1824] p-2 text-paper-50 shadow-lift">
            <div className="flex items-center justify-between gap-2 px-3 pb-1 pt-2">
              <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/55">
                <span className="h-1.5 w-1.5 rounded-full bg-current-light" />
                {t('detail.threeD')}
              </div>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-paper/35 sm:block">{doc.model3d.label}</span>
            </div>
            <div className="overflow-hidden rounded-[1.35rem]">
              <Component3D model={doc.model3d} pins={doc.pins} />
            </div>
          </div>
        </div>
      </section>

      {/* LAB */}
      <section id="lab-anchor" className="container-page mt-12 scroll-mt-24 sm:mt-16">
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

      {/* BODY */}
      <div className="container-page mt-14 sm:mt-16">
        {/* mobile toc */}
        <div className="no-scrollbar sticky top-16 z-30 -mx-5 mb-8 flex gap-1.5 overflow-x-auto border-y border-ink/10 bg-paper/92 px-5 py-2.5 backdrop-blur lg:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={cn(
                'shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
                activeSection === item.id ? 'bg-ink text-paper-50' : 'text-ink/55 hover:bg-ink/5',
              )}
            >
              {t(item.key)}
            </button>
          ))}
        </div>

        <div className="grid gap-10 lg:grid-cols-[208px_minmax(0,1fr)] xl:gap-14">
          {/* sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/35">{t('detail.mobileJump')}</div>
              <nav className="mt-3 space-y-0.5 border-l border-ink/10 pl-0">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollTo(item.id)}
                    className={cn(
                      '-ml-px flex w-full items-center gap-2 border-l-2 py-2 pl-3.5 text-left text-[13px] font-medium transition-all',
                      activeSection === item.id
                        ? 'border-signal font-semibold text-ink'
                        : 'border-transparent text-ink/50 hover:border-ink/30 hover:text-ink',
                    )}
                  >
                    <span className="truncate">{t(item.key)}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-6 rounded-2xl border border-ink/10 bg-paper-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">{t('common.chapter')}</span>
                  <span className="font-mono text-[10px] font-bold text-ink/50">{String(doc.order).padStart(2, '0')}/45</span>
                </div>
                {chapter && (
                  <Link to={`/learn?chapter=${chapter.id}`} className="mt-2 block font-display text-sm font-bold leading-snug text-ink hover:text-signal-dark">
                    {pick(chapter.title)}
                  </Link>
                )}
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-signal to-volt transition-all duration-500" style={{ width: `${(doc.order / 45) * 100}%` }} />
                </div>
                {quizResult && (
                  <div className="mt-3 flex items-center gap-1.5 text-[11px] text-ink/50">
                    <ListChecks className="h-3.5 w-3.5 text-[#1e7a43]" />
                    {t('detail.quizScore', { a: quizResult.correct, b: quizResult.total })}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* CONTENT */}
          <div className="min-w-0 space-y-16 sm:space-y-20">
            {/* 01 ZERO */}
            <section id="zero" className="scroll-mt-32">
              <BlockHeading num="01" overline="Start from zero" title={t('detail.fromZero')} />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-signal/20 bg-gradient-to-br from-signal-soft/80 via-paper-50 to-paper-50 p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-2 -top-7 select-none font-display text-[130px] font-bold leading-none text-signal/10">“</div>
                <div className="relative flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-signal-dark">
                  <Lightbulb className="h-4 w-4" /> {t('detail.analogyLabel')}
                </div>
                <p className="relative mt-3 max-w-3xl font-display text-[17px] font-medium leading-[1.75] text-ink/90 sm:text-[19px]">
                  <MathText text={pick(doc.analogy)} />
                </p>
              </div>
              <div className="mt-4 rounded-2xl border border-ink/10 bg-paper-50 p-6 sm:p-7">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" /> {t('detail.overviewLabel')}
                </div>
                <p className="mt-3 text-[15px] leading-[1.85] text-ink/75 sm:text-base">
                  <MathText text={pick(doc.overview)} />
                </p>
              </div>
            </section>

            {/* 02 PRINCIPLE */}
            <section id="principle" className="scroll-mt-32">
              <BlockHeading num="02" overline="How it works" title={t('detail.principleLabel')} />
              <div className="relative space-y-3.5">
                <div className="absolute bottom-8 left-[19px] top-8 hidden w-px bg-gradient-to-b from-signal/40 via-ink/10 to-transparent sm:block" />
                {doc.principle.map((step, i) => (
                  <div key={i} className="group relative flex gap-4 sm:gap-5">
                    <div className="relative z-10 hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink/10 bg-paper-50 font-mono text-[11px] font-bold text-ink/60 shadow-sm transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-white sm:flex">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="min-w-0 flex-1 rounded-2xl border border-ink/10 bg-paper-50 p-5 transition-all duration-300 hover:border-ink/20 hover:shadow-card sm:p-6">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-[10px] font-bold text-signal sm:hidden">{String(i + 1).padStart(2, '0')}</span>
                        <h3 className="font-display text-[16.5px] font-bold leading-snug text-ink sm:text-[17.5px]">
                          <MathText text={pick(step.title)} />
                        </h3>
                      </div>
                      <p className="mt-2.5 text-[14.5px] leading-[1.85] text-ink/70">
                        <MathText text={pick(step.text)} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 03 FORMULAS */}
            <section id="formulas" className="scroll-mt-32">
              <BlockHeading num="03" overline="Formulas decoded" title={t('detail.formulasLabel')} />
              <div className="grid gap-4 md:grid-cols-2">
                {doc.formulas.map((f, i) => (
                  <div
                    key={i}
                    className={cn(
                      'flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 shadow-sm transition-shadow hover:shadow-card',
                      doc.formulas.length % 2 === 1 && i === doc.formulas.length - 1 && 'md:col-span-2',
                    )}
                  >
                    <div className="flex items-center justify-between gap-3 border-b border-ink/8 px-4 py-3 sm:px-5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="inline-flex h-6 shrink-0 items-center rounded-md bg-ink px-1.5 font-mono text-[10px] font-bold text-paper-50">F{i + 1}</span>
                        <h3 className="truncate font-display text-sm font-bold text-ink"><MathText text={pick(f.title)} /></h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyFormula(f.tex, i)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink"
                        aria-label={t('common.copy')}
                      >
                        {copiedFormula === i ? <Check className="h-3.5 w-3.5 text-[#1e7a43]" /> : <Copy className="h-3.5 w-3.5" />}
                        <span className="hidden sm:inline">{copiedFormula === i ? t('common.copied') : t('common.copy')}</span>
                      </button>
                    </div>
                    <div className="flex flex-1 items-center overflow-x-auto bg-[#fbfaf6] px-4 py-5 sm:px-6">
                      <Formula tex={f.tex} block className="w-full text-[15px] text-ink" />
                    </div>
                    <div className="border-t border-ink/8 px-4 py-3 text-[12.5px] leading-relaxed text-ink/60 sm:px-5">
                      <MathText text={pick(f.note)} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 04 PINS & SPECS */}
            <section id="pins" className="scroll-mt-32">
              <BlockHeading num="04" overline="Hardware at a glance" title={t('detail.pinsLabel')} />
              <div className="grid gap-5 xl:grid-cols-[1.08fr_0.92fr]">
                <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper-50">
                  <div className="flex items-center justify-between border-b border-ink/8 bg-paper-100/50 px-5 py-3">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">{t('detail.pinsLabel')}</span>
                    <span className="font-mono text-[10px] text-ink/30">{doc.pins.length} pins</span>
                  </div>
                  <div className="divide-y divide-ink/8">
                    {doc.pins.map((pin, i) => (
                      <div key={i} className="flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-paper-100/40 sm:px-5">
                        <span className="mt-0.5 inline-flex min-w-[2.5rem] shrink-0 items-center justify-center rounded-lg border border-ink/10 bg-white px-2 py-1 font-mono text-[11px] font-bold text-ink shadow-sm">
                          {pin.name}
                        </span>
                        <p className="min-w-0 flex-1 text-[13.5px] leading-relaxed text-ink/70">
                          <MathText text={pick(pin.role)} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-ink/10 bg-paper-50 p-5 sm:p-6">
                  <div className="mb-4 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
                    <span className="h-1.5 w-1.5 rounded-full bg-volt" /> {t('detail.specsLabel')}
                  </div>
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
            </section>

            {/* 05 APPS & PITFALLS */}
            <section id="apps" className="scroll-mt-32">
              <BlockHeading num="05" overline="In the real world" title={t('detail.applicationsLabel')} />
              <div className="grid gap-4 sm:grid-cols-2">
                {doc.applications.map((app, i) => {
                  const Icon = appIcons[i % appIcons.length];
                  return (
                    <div key={i} className="group rounded-2xl border border-ink/10 bg-paper-50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-card">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-current-soft text-current-dark transition-transform group-hover:scale-105">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-[15.5px] font-bold text-ink"><MathText text={pick(app.title)} /></h3>
                      </div>
                      <p className="mt-3 text-[13.5px] leading-relaxed text-ink/65"><MathText text={pick(app.text)} /></p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-signal/20 bg-gradient-to-br from-[#fdf4ef] to-paper-50">
                <div className="flex items-center gap-2.5 border-b border-signal/15 px-5 py-4 sm:px-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-signal/12 text-signal-dark">
                    <AlertTriangle className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink">{t('detail.pitfallsLabel')}</h3>
                </div>
                <div className="grid gap-x-8 gap-y-0 p-2 sm:grid-cols-2 sm:p-3">
                  {doc.pitfalls.map((p, i) => (
                    <div key={i} className="flex gap-3 rounded-xl p-3.5 transition-colors hover:bg-white/50 sm:p-4">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-signal/12 font-mono text-[10px] font-bold text-signal-dark">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <h4 className="font-display text-[14px] font-bold leading-snug text-ink"><MathText text={pick(p.title)} /></h4>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink/65"><MathText text={pick(p.text)} /></p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {pickList(doc.examTips).length > 0 && (
                <div className="mt-6 rounded-2xl border border-volt/30 bg-gradient-to-br from-volt-soft/80 via-paper-50 to-paper-50 p-5 sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-volt/25 text-volt-dark">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">{t('detail.examLabel')}</h3>
                      <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-volt-dark/70">Key takeaways · 60-second review</p>
                    </div>
                  </div>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {pickList(doc.examTips).map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5 rounded-xl bg-white/55 px-3.5 py-3 text-[13.5px] leading-relaxed text-ink/75">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-volt-dark" />
                        <span><MathText text={tip} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* 06 QUIZ */}
            <section id="quiz" className="scroll-mt-32">
              <BlockHeading num="06" overline="Check yourself" title={t('detail.quizLabel')} desc={t('detail.labHint')} />
              <Quiz key={doc.id} doc={doc} />
            </section>

            {/* 07 RELATED */}
            <section id="related" className="scroll-mt-32">
              <BlockHeading num="07" overline="Next on the map" title={t('detail.relatedLabel')} />
              <div className="grid gap-3 sm:grid-cols-2">
                {related.map((r) => (
                  <ComponentCard key={r.id} doc={r} compact />
                ))}
              </div>

              <div className="mt-8 grid gap-3 border-t border-ink/10 pt-8 sm:grid-cols-2">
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
        </div>
      </div>
    </div>
  );
}
