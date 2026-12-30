import { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, RotateCcw, Trophy, X, XCircle } from 'lucide-react';
import type { ComponentDoc } from '../../types';
import { useLang } from '../../i18n/LanguageContext';
import { useProgress } from '../../lib/progress';
import { cn } from '../../lib/utils';
import { MathText } from '../ui/MathText';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export default function Quiz({ doc }: { doc: ComponentDoc }) {
  const { lang, t, pick, pickList } = useLang();
  const { quiz, recordQuiz } = useProgress();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = doc.quiz.length;
  if (total === 0) return null;
  const question = doc.quiz[index];
  const options = pickList(question.options);
  const best = quiz[doc.id];

  const reset = () => {
    setIndex(0);
    setSelected(null);
    setSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
  };

  const advance = () => {
    if (!submitted) {
      if (selected === null) return;
      setSubmitted(true);
      if (selected === question.answer) setCorrectCount((c) => c + 1);
      return;
    }
    if (index === total - 1) {
      recordQuiz(doc.id, correctCount, total);
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setSubmitted(false);
  };

  if (finished) {
    const pct = Math.round((correctCount / total) * 100);
    const message =
      pct === 100
        ? { zh: '满分！这个元件你已经真正拿下了。', en: 'Perfect score — you truly own this component.', ja: '満点！この素子をしっかり理解できました。', ko: '만점! 이 부품을 완벽하게 이해했습니다.' }
        : pct >= 60
          ? { zh: '不错！再回看错题对应的原理步骤，就能更牢。', en: 'Nice work! Revisit the step behind any miss to lock it in.', ja: 'いい調子！間違えた問題の原理に戻るとさらに定着します。', ko: '잘했어요! 틀린 문제의 원리 단계를 다시 보면 더 오래 남습니다.' }
          : { zh: '别灰心，这正说明自测有价值——回到上面的原理和公式再读一遍。', en: 'Do not worry — that is exactly what self-checks are for. Re-read the principle and formulas above, then try again.', ja: '落ち込まないで。セルフチェックの狙いはまさにそこです。上の原理と公式をもう一度読んでから再挑戦しましょう。', ko: '좌절하지 마세요. 자기 점검이 필요한 바로 그 지점입니다. 위의 원리와 공식을 다시 읽고 도전해 보세요.' };
    const msg = message[lang];
    const r = 44;
    const c = 2 * Math.PI * r;
    return (
      <div className="relative overflow-hidden rounded-[1.6rem] border border-ink/[0.09] bg-paper-50 p-6 shadow-card sm:p-9">
        <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-signal via-volt to-transparent" aria-hidden="true" />
        <div className="dot-grid-fine pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
        <div className="relative flex flex-col items-center text-center">
          <div className="relative h-[108px] w-[108px]">
            <svg viewBox="0 0 108 108" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="54" cy="54" r={r} fill="none" strokeWidth="8" className="stroke-ink/[0.08]" />
              <circle
                cx="54"
                cy="54"
                r={r}
                fill="none"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c - (Math.max(0, Math.min(100, pct)) / 100) * c}
                className={cn('transition-[stroke-dashoffset] duration-700 ease-expo', pct >= 60 ? 'stroke-[#2f8a4c]' : 'stroke-signal')}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-[28px] font-bold leading-none tracking-tight text-ink">
                {correctCount}
                <span className="text-base font-medium text-ink/35"> / {total}</span>
              </span>
            </span>
            <span
              className={cn(
                'absolute -right-1 -top-1 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-paper-50 text-white shadow-sm animate-pop',
                pct >= 60 ? 'bg-[#1e7a43]' : 'bg-signal',
              )}
            >
              {pct >= 60 ? <Trophy className="h-4 w-4" /> : <RotateCcw className="h-4 w-4" />}
            </span>
          </div>
          <div className="mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">{t('detail.quizLabel')}</div>
          <p className="mt-2.5 max-w-md text-pretty text-[14.5px] leading-relaxed text-ink/65">{msg}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={reset} className="btn-dark btn-sm !px-4 !py-2.5">
              <RotateCcw className="h-3.5 w-3.5" /> {t('detail.quizRestart')}
            </button>
            {best && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/60 px-3 py-1.5 text-[11px] font-medium text-ink/55">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#1e7a43]" />
                {t('detail.quizScore', { a: best.correct, b: best.total })}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[1.6rem] border border-ink/[0.09] bg-paper-50 shadow-card">
      {/* Instrument header */}
      <div className="flex items-center justify-between gap-3 border-b border-ink/[0.08] bg-gradient-to-b from-paper-100/80 to-paper-50 px-5 py-3.5 sm:px-6">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">
          <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_6px_rgba(238,91,43,0.7)]" aria-hidden="true" />
          {t('detail.quizProgress', { a: index + 1, b: total })}
        </span>
        <div className="flex items-center gap-1.5">
          {doc.quiz.map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all duration-500 ease-expo',
                i === index ? 'w-7 bg-signal' : i < index ? 'w-3 bg-ink/55' : 'w-3 bg-ink/12',
              )}
            />
          ))}
        </div>
      </div>

      <div key={index} className="p-5 animate-rise sm:p-7">
        <h3 className="text-pretty font-display text-[18px] font-bold leading-[1.55] tracking-[-0.01em] text-ink sm:text-[21px]">
          <MathText text={pick(question.question)} />
        </h3>

        <div className="mt-5 grid gap-2.5" role="group">
          {options.map((opt, i) => {
            const isSelected = selected === i;
            const isAnswer = i === question.answer;
            const showCorrect = submitted && isAnswer;
            const showWrong = submitted && isSelected && !isAnswer;
            return (
              <button
                key={i}
                type="button"
                disabled={submitted}
                aria-pressed={isSelected}
                onClick={() => setSelected(i)}
                className={cn(
                  'group flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-[14px] leading-snug transition-all duration-200 ease-swift sm:px-4',
                  !submitted && isSelected && 'border-ink bg-ink text-paper-50 shadow-[0_12px_22px_-14px_rgba(12,26,38,0.85)]',
                  !submitted && !isSelected && 'border-ink/10 bg-paper-25 text-ink/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(12,26,38,0.04)] hover:-translate-y-px hover:border-ink/30 hover:bg-white hover:shadow-card active:translate-y-0 active:scale-[0.995]',
                  showCorrect && 'border-[#1e7a43]/45 bg-[#e9f6ec] text-[#155c30] shadow-[0_0_0_3px_rgba(30,122,67,0.09)]',
                  showWrong && 'border-[#b23a1b]/40 bg-[#fdeee9] text-[#8f2d13]',
                  submitted && !showCorrect && !showWrong && 'border-ink/[0.07] bg-white/40 text-ink/40',
                )}
              >
                <span
                  className={cn(
                    'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold transition-colors',
                    !submitted && isSelected && 'bg-white/15 text-paper-50',
                    !submitted && !isSelected && 'bg-ink/[0.06] text-ink/55 group-hover:bg-ink group-hover:text-paper-50',
                    showCorrect && 'bg-[#1e7a43] text-white',
                    showWrong && 'bg-[#b23a1b] text-white',
                    submitted && !showCorrect && !showWrong && 'bg-ink/[0.05] text-ink/35',
                  )}
                >
                  {showCorrect ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : showWrong ? <X className="h-3.5 w-3.5" strokeWidth={3} /> : LETTERS[i]}
                </span>
                <span className="min-w-0 flex-1">
                  <MathText text={opt} />
                </span>
              </button>
            );
          })}
        </div>

        {submitted && (
          <div
            className={cn(
              'mt-5 rounded-xl border p-4 text-sm leading-relaxed animate-rise',
              selected === question.answer ? 'border-[#1e7a43]/25 bg-[#eef8f1]' : 'border-[#b23a1b]/20 bg-[#fdf3ef]',
            )}
          >
            <div className={cn('mb-1.5 flex flex-wrap items-center gap-2 font-display text-sm font-bold', selected === question.answer ? 'text-[#1e6b39]' : 'text-[#a3381b]')}>
              {selected === question.answer ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />}
              {selected === question.answer ? t('detail.quizCorrect') : t('detail.quizWrong')}
              {selected !== question.answer && (
                <span className="ml-0.5 inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 font-sans text-xs font-medium text-ink/60">
                  {t('detail.quizAnswer')}: <span className="font-mono font-bold text-[#1e6b39]">{LETTERS[question.answer]}</span>
                </span>
              )}
            </div>
            <p className="text-ink/75">
              <MathText text={pick(question.explain)} />
            </p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-ink/40">
            {correctCount > 0 && submitted ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#1e7a43]" strokeWidth={3} />
                {correctCount} {t('detail.quizCorrect')}
              </>
            ) : (
              ''
            )}
          </span>
          <button
            type="button"
            onClick={advance}
            disabled={selected === null}
            className="btn-primary btn-sm group !px-5 !py-2.5"
          >
            {!submitted ? t('detail.quizCheck') : index === total - 1 ? t('detail.quizDone') : t('detail.quizNext')}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-expo group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
