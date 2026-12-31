import { useEffect, useMemo, useState, type ComponentType } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircuitBoard,
  Code2,
  Copy,
  Cpu,
  FlaskConical,
  Lightbulb,
  ListChecks,
  Sigma,
  Sparkles,
  Zap,
} from 'lucide-react';
import { chapters } from '../data/chapters';
import { lectureByChapter } from '../data/lecture';
import { componentById } from '../data/components';
import type { Chapter, ComponentDoc } from '../types';
import type { LectureFigure } from '../data/lectureTypes';
import { useL, useLang } from '../i18n/LanguageContext';
import { cn } from '../lib/utils';
import { ComponentCard } from '../components/ui/ComponentCard';
import { Formula, MathText } from '../components/ui/MathText';
import { Reveal } from '../components/ui/Reveal';
import SlideFigure from '../components/schematic/SlideFigure';
import NotFoundPage from './NotFoundPage';

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

const TRACK = {
  analog: {
    kicker: 'Track A',
    text: 'text-current-dark',
    bg: 'bg-current',
    soft: 'bg-current-soft',
    border: 'border-current/25',
    ring: 'ring-current/25',
    grad: 'from-[#dff1ee] via-[#f6faf8] to-paper-50',
    chip: 'border-current/25 bg-current-soft/80 text-current-dark',
    active: 'border-current bg-current text-white',
    icon: 'bg-current text-white',
  },
  digital: {
    kicker: 'Track D',
    text: 'text-logic-dark',
    bg: 'bg-logic',
    soft: 'bg-logic-soft',
    border: 'border-logic/25',
    ring: 'ring-logic/25',
    grad: 'from-[#e6eafe] via-[#f7f8fe] to-paper-50',
    chip: 'border-logic/25 bg-logic-soft/80 text-logic-dark',
    active: 'border-logic bg-logic text-white',
    icon: 'bg-logic text-white',
  },
} as const;

const TAG_LABEL: Record<NonNullable<LectureFigure['tag']>, { zh: string; en: string; ja: string; ko: string }> = {
  circuit: { zh: '电路图', en: 'Circuit', ja: '回路図', ko: '회로도' },
  model: { zh: '等效模型', en: 'Model', ja: '等価モデル', ko: '등가 모델' },
  curve: { zh: '特性曲线', en: 'Curve', ja: '特性曲線', ko: '특성 곡선' },
  block: { zh: '框图', en: 'Block diagram', ja: 'ブロック図', ko: '블록도' },
  waveform: { zh: '波形', en: 'Waveform', ja: '波形', ko: '파형' },
};

function CodeCard({ title, note, code, index, theme }: { title: string; note?: string; code: string; index: number; theme: (typeof TRACK)[Chapter['course']] }) {
  const L = useL();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard may be unavailable */
    }
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-[#0f1d29] text-[#e8f0f4] shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className={cn('inline-flex h-6 min-w-6 items-center justify-center rounded-md px-1.5 font-mono text-[10px] font-bold', theme.bg, 'text-white')}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="min-w-0 truncate font-mono text-[12px] font-semibold text-white/85">{title}</span>
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 font-mono text-[10.5px] font-semibold text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? L('已复制', 'Copied', 'コピー済み', '복사됨') : L('复制', 'Copy', 'コピー', '복사')}
        </button>
      </div>
      {note ? <p className="border-b border-white/[0.07] px-4 py-2.5 text-[12px] leading-relaxed text-white/55 sm:px-5">{note}</p> : null}
      <pre className="no-scrollbar overflow-x-auto px-4 py-4 font-mono text-[12px] leading-[1.75] text-[#dce8ee] sm:px-5 sm:text-[12.5px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function FigurePanel({ figure, chapter, index, total }: { figure: LectureFigure; chapter: Chapter; index: number; total: number }) {
  const { pick, pickList, lang } = useLang();
  const L = useL();
  const theme = TRACK[chapter.course];
  const points = pickList(figure.points);
  const formulas = figure.formulas ?? [];
  const tag = figure.tag ?? 'circuit';
  return (
    <div className="overflow-hidden rounded-[1.6rem] border border-ink/10 bg-paper-50 shadow-card">
      <div className={cn('relative flex flex-wrap items-center justify-between gap-2 border-b border-ink/[0.08] px-4 py-3.5 sm:px-5', theme.soft)}>
        <div className="flex min-w-0 items-center gap-2.5">
          <span className={cn('inline-flex h-6 items-center rounded-full px-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em]', theme.icon)}>
            {TAG_LABEL[tag][lang]}
          </span>
          <h3 className="min-w-0 truncate font-display text-[16px] font-bold text-ink sm:text-[18px]">{pick(figure.title)}</h3>
        </div>
        <span className="font-mono text-[10.5px] font-semibold tabular-nums text-ink/40">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      <div className="relative bg-[radial-gradient(circle_at_1px_1px,rgba(29,51,69,0.10)_1px,transparent_0)] [background-size:18px_18px] p-3 sm:p-5">
        <div className="overflow-x-auto rounded-2xl border border-ink/[0.08] bg-paper-50/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
          <SlideFigure id={figure.id} className="mx-auto block h-auto w-full min-w-[560px] max-h-[430px] sm:min-w-0" />
        </div>
        {figure.subtitle ? (
          <p className="mt-3 text-center text-pretty text-[12.5px] leading-relaxed text-ink/55">
            <MathText text={pick(figure.subtitle)} />
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 border-t border-ink/[0.08] px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <section>
          <div className="flex items-center gap-2">
            <ListChecks className={cn('h-4 w-4', theme.text)} />
            <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink/50">
              {L('电路分析要点', 'How to read it', '回路の読み方', '회로 해석 포인트')}
            </h4>
          </div>
          <ul className="mt-3 space-y-2.5">
            {points.map((p, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink/75">
                <span className={cn('mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full', theme.bg)} />
                <span className="text-pretty"><MathText text={p} /></span>
              </li>
            ))}
          </ul>
        </section>

        {formulas.length > 0 && (
          <section className={cn('rounded-2xl border p-4', theme.border, theme.soft, 'bg-opacity-50')}>
            <div className="flex items-center gap-2">
              <Sigma className={cn('h-4 w-4', theme.text)} />
              <h4 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-ink/50">
                {L('对应公式', 'Formulas', '対応する式', '대응 공식')}
              </h4>
            </div>
            <div className="mt-3 space-y-3">
              {formulas.map((f, i) => (
                <div key={i} className="rounded-xl border border-ink/[0.08] bg-paper-50/90 px-3.5 py-3">
                  <div className="text-[11.5px] font-semibold text-ink/55">{pick(f.label)}</div>
                  <Formula tex={f.tex} className="mt-1.5 block max-w-full overflow-x-auto overflow-y-hidden text-[13.5px] text-ink" />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default function ChapterPage() {
  const { id } = useParams();
  const { pick, pickList, lang } = useLang();
  const L = useL();

  const chapter = chapters.find((c) => c.id === id);
  const lecture = id ? lectureByChapter[id] : undefined;
  const sortedChapters = useMemo(() => [...chapters].sort((a, b) => a.number - b.number), []);
  const [activeFigure, setActiveFigure] = useState(0);
  const [openExample, setOpenExample] = useState<number | null>(0);

  useEffect(() => {
    setActiveFigure(0);
    setOpenExample(0);
  }, [id]);

  if (!chapter || !lecture) return <NotFoundPage />;

  const theme = TRACK[chapter.course];
  const docs = chapter.componentIds.map((cid) => componentById[cid]).filter((d): d is ComponentDoc => Boolean(d));
  const figures = lecture.figures;
  const current = figures[Math.min(activeFigure, Math.max(figures.length - 1, 0))];
  const trackChapters = sortedChapters.filter((c) => c.course === chapter.course);
  const pos = trackChapters.findIndex((c) => c.id === chapter.id);
  const prev = pos > 0 ? trackChapters[pos - 1] : undefined;
  const next = pos >= 0 && pos < trackChapters.length - 1 ? trackChapters[pos + 1] : undefined;
  const num = String(chapter.number).padStart(2, '0');
  const outline = lecture.outline;
  const formulas = lecture.formulas;
  const examples = lecture.examples ?? [];
  const code = lecture.code ?? [];
  const exampleNo = code.length ? '05' : '04';
  const componentNo = code.length ? (examples.length ? '06' : '05') : examples.length ? '05' : '04';

  const scrollTo = (target: string) => {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className={cn('relative overflow-hidden border-b border-ink/[0.08] bg-gradient-to-br', theme.grad)}>
        <div className="ruler pointer-events-none absolute inset-x-0 top-0 opacity-30" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-2 select-none font-display text-[210px] font-bold leading-none tracking-tighter text-ink/[0.045]"
        >
          {num}
        </span>
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-7 sm:px-6 sm:pb-12 sm:pt-9">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-ink/50">
            <Link to="/learn" className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-ink">
              <ArrowLeft className="h-3.5 w-3.5" />
              {L('返回学习路径', 'Back to learning path', '学習パスに戻る', '학습 경로로 돌아가기')}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-40" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em]">
              {theme.kicker} · {chapter.course === 'analog' ? L('模拟电子技术', 'Analog Electronics', 'アナログ電子技術', '아날로그 전자기술') : L('数字电子技术', 'Digital Electronics', 'ディジタル電子技術', '디지털 전자기술')}
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 max-w-3xl">
              <div className="flex items-center gap-3">
                <span className={cn('inline-flex h-11 w-11 items-center justify-center rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_12px_24px_-14px_rgba(12,26,38,0.8)]', theme.icon)}>
                  {chapter.course === 'analog' ? <CircuitBoard className="h-5 w-5" /> : <Cpu className="h-5 w-5" />}
                </span>
                <span className={cn('rounded-full border px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em]', theme.chip)}>
                  {L('第', 'Chapter', '第', '제')} {chapter.number} {L('章', '', '章', '장')} · {pick(chapter.title)}
                </span>
              </div>
              <h1 className="mt-4 text-balance font-display text-[2rem] font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[2.75rem]">
                {pick(chapter.title)}
              </h1>
              <p className="mt-4 text-pretty text-[14.5px] leading-[1.9] text-ink/70">
                <MathText text={pick(lecture.focus)} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <div className="rounded-2xl border border-ink/[0.08] bg-paper-50/90 px-5 py-4 shadow-card backdrop-blur">
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink/40">{L('核心电路', 'Key circuits', '主要回路', '핵심 회로')}</div>
                <div className={cn('mt-1 font-display text-[26px] font-bold leading-none tabular-nums', theme.text)}>{figures.length}</div>
              </div>
              <div className="rounded-2xl border border-ink/[0.08] bg-paper-50/90 px-5 py-4 shadow-card backdrop-blur">
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink/40">{L('重点公式', 'Key formulas', '重要公式', '핵심 공식')}</div>
                <div className={cn('mt-1 font-display text-[26px] font-bold leading-none tabular-nums', theme.text)}>{formulas.length}</div>
              </div>
              <div className="rounded-2xl border border-ink/[0.08] bg-paper-50/90 px-5 py-4 shadow-card backdrop-blur">
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink/40">{L('典型例题', 'Examples', '例題', '예제')}</div>
                <div className={cn('mt-1 font-display text-[26px] font-bold leading-none tabular-nums', theme.text)}>{examples.length}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { id: 'outline', icon: BookOpen, label: L('知识主线', 'Outline', '構成', '구성') },
              { id: 'circuits', icon: CircuitBoard, label: L('核心电路', 'Key circuits', '主要回路', '핵심 회로') },
              { id: 'formulas', icon: Sigma, label: L('公式速查', 'Formula sheet', '公式一覧', '공식 모음') },
              ...(code.length ? [{ id: 'code', icon: Code2, label: 'Verilog HDL' }] : []),
              ...(examples.length ? [{ id: 'examples', icon: Lightbulb, label: L('例题精讲', 'Worked examples', '例題解説', '예제 풀이') }] : []),
              ...(docs.length ? [{ id: 'components', icon: FlaskConical, label: L('关联器件与实验', 'Parts & labs', '部品と実験', '부품과 실험') }] : []),
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper-50/80 px-3.5 py-2 text-[12px] font-semibold text-ink/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all hover:border-ink/25 hover:text-ink"
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl space-y-14 px-4 pt-10 sm:px-6 sm:pt-12">
        {/* Outline */}
        <section id="outline" className="scroll-mt-24">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className={cn('flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]', theme.text)}>
                <span className={cn('h-1.5 w-1.5 rounded-full', theme.bg)} />
                01 · {L('知识主线', 'Outline', '構成', '구성')}
              </div>
              <h2 className="mt-2 font-display text-[24px] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
                {L('这一章按什么顺序展开', 'How this chapter unfolds', 'この章の流れ', '이 장의 전개')}
              </h2>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {outline.map((item, i) => (
              <Reveal key={i} delay={i * 45}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-ink/[0.09] bg-paper-50 p-4 shadow-card transition-colors hover:border-ink/20 sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className={cn('inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-xl px-2 font-mono text-[11px] font-bold tabular-nums', theme.soft, theme.text)}>
                      {item.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-pretty font-display text-[15px] font-bold leading-snug text-ink">{pick(item.title)}</h3>
                      {item.points && (
                        <ul className="mt-2.5 space-y-1.5">
                          {pickList(item.points).map((p, j) => (
                            <li key={j} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-ink/65">
                              <CheckCircle2 className={cn('mt-0.5 h-3.5 w-3.5 shrink-0', theme.text)} />
                              <span><MathText text={p} /></span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Circuit atlas */}
        {current && (
          <section id="circuits" className="scroll-mt-24">
            <div className={cn('flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]', theme.text)}>
              <span className={cn('h-1.5 w-1.5 rounded-full', theme.bg)} />
              02 · {L('核心电路图谱', 'Circuit atlas', '主要回路アトラス', '핵심 회로 도감')}
            </div>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-[24px] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
                {L('逐个电路看懂本章', 'Read the chapter through its circuits', '回路で読むこの章', '회로로 읽는 이 장')}
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper-50 px-3 py-1.5 text-[11.5px] text-ink/55">
                <Sparkles className={cn('h-3.5 w-3.5', theme.text)} />
                {L('点选左侧图号切换电路', 'Pick a figure to switch', '左の図番号で切替', '왼쪽 그림을 눌러 전환')}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[248px_minmax(0,1fr)]">
              <aside className="min-w-0 w-full max-w-full lg:sticky lg:top-24 lg:self-start">
                <div className="no-scrollbar -mx-1 flex w-[calc(100vw-1.5rem)] max-w-full gap-2 overflow-x-auto px-1 pb-1 sm:w-[calc(100vw-3rem)] lg:mx-0 lg:w-full lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
                  {figures.map((f, i) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setActiveFigure(i)}
                      aria-current={i === activeFigure ? 'true' : undefined}
                      className={cn(
                        'flex min-w-[210px] shrink-0 items-start gap-2.5 rounded-2xl border px-3.5 py-3 text-left transition-all lg:min-w-0 lg:w-full',
                        i === activeFigure
                          ? cn('shadow-card', theme.active)
                          : 'border-ink/10 bg-paper-50 text-ink/70 hover:border-ink/25 hover:text-ink',
                      )}
                    >
                      <span className={cn('font-mono text-[10.5px] font-bold tabular-nums', i === activeFigure ? 'text-white/70' : 'text-ink/35')}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1 text-[12.5px] font-semibold leading-snug">{pick(f.title)}</span>
                      {i === activeFigure && <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/70" />}
                    </button>
                  ))}
                </div>
              </aside>

              <div key={current.id} className="min-w-0 animate-[fadeIn_0.35s_ease-out]">
                <FigurePanel figure={current} chapter={chapter} index={Math.min(activeFigure, figures.length - 1)} total={figures.length} />
              </div>
            </div>
          </section>
        )}

        {/* Formula sheet */}
        {formulas.length > 0 && (
          <section id="formulas" className="scroll-mt-24">
            <div className={cn('flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]', theme.text)}>
              <span className={cn('h-1.5 w-1.5 rounded-full', theme.bg)} />
              03 · {L('公式速查', 'Formula sheet', '公式一覧', '공식 모음')}
            </div>
            <h2 className="mt-2 font-display text-[24px] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
              {L('本章要会用的公式', 'Formulas you must be able to use', '使えるようになる公式', '반드시 쓸 줄 알아야 할 공식')}
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {formulas.map((f, i) => (
                <div key={i} className="flex flex-col gap-2 rounded-2xl border border-ink/[0.09] bg-paper-50 p-4 shadow-card sm:p-5">
                  <span className={cn('font-mono text-[10px] font-bold uppercase tracking-[0.14em]', theme.text)}>
                    {String(i + 1).padStart(2, '0')} · {pick(f.label)}
                  </span>
                  <Formula tex={f.tex} className="block max-w-full overflow-x-auto overflow-y-hidden py-1 text-[14.5px] leading-relaxed text-ink" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Verilog */}
        {code.length > 0 && (
          <section id="code" className="scroll-mt-24">
            <div className={cn('flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]', theme.text)}>
              <span className={cn('h-1.5 w-1.5 rounded-full', theme.bg)} />
              04 · Verilog HDL
            </div>
            <h2 className="mt-2 font-display text-[24px] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
              {L('用 Verilog 描述同一件事', 'Describe the same circuit in Verilog', '同じ回路を Verilog で表す', '같은 회로를 Verilog로 표현하기')}
            </h2>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {code.map((c, i) => (
                <CodeCard key={i} index={i} title={pick(c.title)} note={c.note ? pick(c.note) : undefined} code={c.code} theme={theme} />
              ))}
            </div>
          </section>
        )}

        {/* Examples */}
        {examples.length > 0 && (
          <section id="examples" className="scroll-mt-24">
            <div className={cn('flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]', theme.text)}>
              <span className={cn('h-1.5 w-1.5 rounded-full', theme.bg)} />
              {exampleNo} · {L('例题精讲', 'Worked examples', '例題解説', '예제 풀이')}
            </div>
            <h2 className="mt-2 font-display text-[24px] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
              {L('把公式用进题目里', 'Put the formulas to work', '公式を問題で使う', '공식을 문제에 적용하기')}
            </h2>
            <div className="mt-5 space-y-3">
              {examples.map((ex, i) => {
                const open = openExample === i;
                return (
                  <div key={i} className={cn('overflow-hidden rounded-[1.4rem] border bg-paper-50 transition-all', open ? cn(theme.border, 'shadow-card') : 'border-ink/[0.09]')}>
                    <button
                      type="button"
                      onClick={() => setOpenExample(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center gap-3 px-4 py-4 text-left sm:px-5"
                    >
                      <span className={cn('inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-[11px] font-bold', theme.soft, theme.text)}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[15px] font-bold text-ink">{pick(ex.title)}</span>
                        <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-relaxed text-ink/60">
                          <MathText text={pick(ex.problem)} />
                        </span>
                      </span>
                      <ChevronDown className={cn('h-4 w-4 shrink-0 text-ink/40 transition-transform duration-300', open && 'rotate-180')} />
                    </button>
                    <div className={cn('grid transition-[grid-template-rows] duration-300 ease-out', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                      <div className="overflow-hidden">
                        <div className="border-t border-ink/[0.08] px-4 py-5 sm:px-5">
                          <div className="rounded-xl bg-paper-100/80 px-4 py-3 text-[13.5px] leading-relaxed text-ink/80">
                            <span className={cn('mr-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em]', theme.text)}>
                              {L('题目', 'Problem', '問題', '문제')}
                            </span>
                            <MathText text={pick(ex.problem)} />
                            {ex.problemTex ? (
                              <Formula tex={ex.problemTex} className="mt-2 block overflow-x-auto text-[14px] text-ink" />
                            ) : null}
                          </div>
                          <ol className="mt-4 space-y-3">
                            {ex.steps.map((step, j) => (
                              <li key={j} className="flex items-start gap-3">
                                <span className={cn('mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-mono text-[10.5px] font-bold', theme.soft, theme.text)}>
                                  {j + 1}
                                </span>
                                <div className="min-w-0 flex-1 text-[13.5px] leading-relaxed text-ink/75">
                                  <span><MathText text={pick(step.text)} /></span>
                                  {step.tex ? (
                                    <Formula tex={step.tex} className="mt-2 block max-w-full overflow-x-auto text-[14px] text-ink" />
                                  ) : null}
                                </div>
                              </li>
                            ))}
                          </ol>
                          {ex.answerTex ? (
                            <div className={cn('mt-4 flex items-center gap-2.5 rounded-xl border px-4 py-3', theme.border, theme.soft)}>
                              <Zap className={cn('h-4 w-4 shrink-0', theme.text)} />
                              <Formula tex={ex.answerTex} className="min-w-0 overflow-x-auto text-[14px] font-semibold text-ink" />
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Linked components */}
        {docs.length > 0 && (
          <section id="components" className="scroll-mt-24">
            <div className={cn('flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]', theme.text)}>
              <span className={cn('h-1.5 w-1.5 rounded-full', theme.bg)} />
              {componentNo} · {L('关联器件与实验', 'Parts & labs', '部品と実験', '부품과 실험')}
            </div>
            <h2 className="mt-2 font-display text-[24px] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
              {L('回到器件页，动手调一调', 'Open a part page and experiment', '部品ページで実験する', '부품 페이지에서 실험하기')}
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {docs.map((doc) => (
                <ComponentCard key={doc.id} doc={doc} compact />
              ))}
            </div>
          </section>
        )}

        {/* Prev / next */}
        <nav className="grid gap-3 border-t border-ink/10 pt-8 sm:grid-cols-2">
          {prev ? (
            <Link to={`/chapter/${prev.id}`} className="group flex items-center gap-3 rounded-2xl border border-ink/10 bg-paper-50 px-4 py-4 transition-all hover:border-ink/25 hover:shadow-card">
              <ArrowLeft className="h-4 w-4 shrink-0 text-ink/40 transition-transform group-hover:-translate-x-0.5" />
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">{L('上一章', 'Previous', '前の章', '이전 장')}</span>
                <span className="mt-0.5 block truncate font-display text-[14px] font-bold text-ink">{pick(prev.title)}</span>
              </span>
            </Link>
          ) : <span />}
          {next ? (
            <Link to={`/chapter/${next.id}`} className="group flex items-center justify-end gap-3 rounded-2xl border border-ink/10 bg-paper-50 px-4 py-4 text-right transition-all hover:border-ink/25 hover:shadow-card">
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink/40">{L('下一章', 'Next', '次の章', '다음 장')}</span>
                <span className="mt-0.5 block truncate font-display text-[14px] font-bold text-ink">{pick(next.title)}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-ink/40 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ) : null}
        </nav>
      </div>
    </div>
  );
}
