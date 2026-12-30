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
    return (
      <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 p-6 shadow-card sm:p-8">
        <div className="flex flex-col items-center text-center">
          <span className={cn('inline-flex h-16 w-16 items-center justify-center rounded-2xl', pct >= 60 ? 'bg-[#e4f3e8] text-[#1e7a43]' : 'bg-signal-soft text-signal-dark')}>
            {pct >= 60 ? <Trophy className="h-7 w-7" /> : <RotateCcw className="h-7 w-7" />}
          </span>
          <div className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40">{t('detail.quizLabel')}</div>
          <div className="mt-2 font-display text-4xl font-bold text-ink">
            {correctCount}<span className="text-xl font-medium text-ink/35"> / {total}</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">{msg}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={reset} className="btn-dark btn-sm">
              <RotateCcw className="h-3.5 w-3.5" /> {t('detail.quizRestart')}
            </button>
            {best && (
              <span className="text-[11px] font-medium text-ink/45">
                {t('detail.quizScore', { a: best.correct, b: best.total })}
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 shadow-card">
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 bg-paper-100/60 px-5 py-3.5 sm:px-6">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">
          {t('detail.quizProgress', { a: index + 1, b: total })}
        </span>
        <div className="flex items-center gap-1.5">
          {doc.quiz.map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === index ? 'w-6 bg-signal' : i < index ? 'w-3 bg-ink/55' : 'w-3 bg-ink/12',
              )}
            />
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <h3 className="font-display text-lg font-bold leading-relaxed text-ink sm:text-xl">
          <MathText text={pick(question.question)} />
        </h3>

        <div className="mt-5 grid gap-2.5">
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
                onClick={() => setSelected(i)}
                className={cn(
                  'group flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-[14px] leading-snug transition-all',
                  !submitted && isSelected && 'border-ink bg-ink text-paper-50 shadow-sm',
                  !submitted && !isSelected && 'border-ink/12 bg-white/70 text-ink/75 hover:border-ink/35 hover:bg-white',
                  showCorrect && 'border-[#1e7a43]/40 bg-[#e9f6ec] text-[#155c30]',
                  showWrong && 'border-[#b23a1b]/35 bg-[#fdeee9] text-[#8f2d13]',
                  submitted && !showCorrect && !showWrong && 'border-ink/8 bg-white/40 text-ink/40',
                )}
              >
                <span
                  className={cn(
                    'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-bold',
                    !submitted && isSelected && 'bg-white/15 text-paper-50',
                    !submitted && !isSelected && 'bg-ink/[0.06] text-ink/55',
                    showCorrect && 'bg-[#1e7a43] text-white',
                    showWrong && 'bg-[#b23a1b] text-white',
                    submitted && !showCorrect && !showWrong && 'bg-ink/[0.05] text-ink/35',
                  )}
                >
                  {showCorrect ? <Check className="h-3.5 w-3.5" /> : showWrong ? <X className="h-3.5 w-3.5" /> : LETTERS[i]}
                </span>
                <span className="flex-1">
                  <MathText text={opt} />
                </span>
              </button>
            );
          })}
        </div>

        {submitted && (
          <div
            className={cn(
              'mt-5 rounded-xl border p-4 text-sm leading-relaxed animate-fade-up',
              selected === question.answer ? 'border-[#1e7a43]/25 bg-[#eef8f1]' : 'border-[#b23a1b]/20 bg-[#fdf3ef]',
            )}
          >
            <div className={cn('mb-1.5 flex items-center gap-2 font-display text-sm font-bold', selected === question.answer ? 'text-[#1e6b39]' : 'text-[#a3381b]')}>
              {selected === question.answer ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              {selected === question.answer ? t('detail.quizCorrect') : t('detail.quizWrong')}
              {selected !== question.answer && (
                <span className="ml-1 font-sans text-xs font-medium text-ink/55">
                  · {t('detail.quizAnswer')}: {LETTERS[question.answer]}
                </span>
              )}
            </div>
            <p className="text-ink/75">
              <MathText text={pick(question.explain)} />
            </p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="text-xs text-ink/40">
            {correctCount > 0 && submitted ? `${correctCount} ${t('detail.quizCorrect')}` : ''}
          </span>
          <button
            type="button"
            onClick={advance}
            disabled={selected === null}
            className="btn-primary btn-sm !px-5 !py-2.5"
          >
            {!submitted ? t('detail.quizCheck') : index === total - 1 ? t('detail.quizDone') : t('detail.quizNext')}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
