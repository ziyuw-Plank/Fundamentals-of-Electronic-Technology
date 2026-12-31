import type { Localized, LocalizedList } from '../types';

export interface LectureFormula {
  tex: string;
  label: Localized;
}

export interface LectureFigure {
  /** Key into the figure renderer. */
  id: string;
  title: Localized;
  subtitle?: Localized;
  /** Short analysis points shown next to the diagram. */
  points: LocalizedList;
  formulas?: LectureFormula[];
  /** Optional tag shown on the card. */
  tag?: 'circuit' | 'model' | 'curve' | 'block' | 'waveform';
}

export interface LectureOutlineItem {
  num: string;
  title: Localized;
  points?: LocalizedList;
}

export interface LectureExample {
  title: Localized;
  problem: Localized;
  problemTex?: string;
  steps: { text: Localized; tex?: string }[];
  answerTex?: string;
}

export interface LectureCode {
  title: Localized;
  note?: Localized;
  code: string;
}

export interface ChapterLecture {
  chapterId: string;
  /** One-line statement of what this chapter actually covers. */
  focus: Localized;
  outline: LectureOutlineItem[];
  figures: LectureFigure[];
  formulas: LectureFormula[];
  examples?: LectureExample[];
  code?: LectureCode[];
}
