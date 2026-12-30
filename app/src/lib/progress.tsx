import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ProgressState } from '../types';

const STORAGE_KEY = 'circuit-atlas-progress-v1';

const EMPTY: ProgressState = { learned: [], bookmarked: [], quiz: {} };

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      learned: Array.isArray(parsed.learned) ? parsed.learned : [],
      bookmarked: Array.isArray(parsed.bookmarked) ? parsed.bookmarked : [],
      quiz: parsed.quiz && typeof parsed.quiz === 'object' ? parsed.quiz : {},
    };
  } catch {
    return EMPTY;
  }
}

interface ProgressContextValue extends ProgressState {
  isLearned: (id: string) => boolean;
  isBookmarked: (id: string) => boolean;
  toggleLearned: (id: string) => void;
  toggleBookmark: (id: string) => void;
  recordQuiz: (id: string, correct: number, total: number) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore quota / privacy mode */
    }
  }, [state]);

  const toggleLearned = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      learned: s.learned.includes(id) ? s.learned.filter((x) => x !== id) : [...s.learned, id],
    }));
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      bookmarked: s.bookmarked.includes(id) ? s.bookmarked.filter((x) => x !== id) : [...s.bookmarked, id],
    }));
  }, []);

  const recordQuiz = useCallback((id: string, correct: number, total: number) => {
    setState((s) => {
      const prev = s.quiz[id];
      // Keep the best attempt so revisiting a page never lowers the recorded score.
      if (prev && prev.total === total && prev.correct >= correct) return s;
      return { ...s, quiz: { ...s.quiz, [id]: { correct, total } } };
    });
  }, []);

  const resetProgress = useCallback(() => setState(EMPTY), []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      ...state,
      isLearned: (id) => state.learned.includes(id),
      isBookmarked: (id) => state.bookmarked.includes(id),
      toggleLearned,
      toggleBookmark,
      recordQuiz,
      resetProgress,
    }),
    [state, toggleLearned, toggleBookmark, recordQuiz, resetProgress],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}

export function quizAccuracy(quiz: ProgressState['quiz']): { correct: number; total: number; pct: number | null } {
  let correct = 0;
  let total = 0;
  for (const v of Object.values(quiz)) {
    correct += v.correct;
    total += v.total;
  }
  return { correct, total, pct: total ? Math.round((correct / total) * 100) : null };
}
