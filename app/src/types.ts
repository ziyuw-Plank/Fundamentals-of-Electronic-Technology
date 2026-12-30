export type Lang = 'zh' | 'en' | 'ja' | 'ko';

export type Localized = Record<Lang, string>;
export type LocalizedList = Record<Lang, string[]>;

export type Course = 'analog' | 'digital' | 'both';

export type Category =
  | 'passive'
  | 'diode'
  | 'transistor'
  | 'amplifier'
  | 'power'
  | 'logic'
  | 'sequential'
  | 'combinational'
  | 'mixed';

export type Level = 'beginner' | 'core' | 'advanced';

export interface PrincipleStep {
  title: Localized;
  text: Localized;
}

export interface Pin {
  name: string;
  role: Localized;
}

export interface Spec {
  label: Localized;
  value: Localized;
}

export interface Formula {
  tex: string;
  title: Localized;
  note: Localized;
}

export interface Application {
  title: Localized;
  text: Localized;
}

export interface Pitfall {
  title: Localized;
  text: Localized;
}

export interface QuizQuestion {
  question: Localized;
  options: LocalizedList;
  answer: number;
  explain: Localized;
}

export interface Model3D {
  kind: 'axial' | 'radial' | 'diode' | 'led' | 'to92' | 'to220' | 'dip' | 'crystal' | 'sevenseg' | 'can' | 'module';
  label: string;
  pins?: number;
  bodyColor?: string;
  accent?: string;
}

export interface LabSpec {
  engine: string;
  /** Optional engine-specific preset (kept loose so labs can evolve independently). */
  config?: Record<string, unknown>;
}

export interface ComponentDoc {
  id: string;
  course: Course;
  category: Category;
  chapter: string;
  order: number;
  level: Level;
  name: Localized;
  alias: Localized;
  symbol: string;
  tagline: Localized;
  analogy: Localized;
  overview: Localized;
  principle: PrincipleStep[];
  pins: Pin[];
  specs: Spec[];
  formulas: Formula[];
  applications: Application[];
  pitfalls: Pitfall[];
  examTips: LocalizedList;
  quiz: QuizQuestion[];
  related: string[];
  lab: LabSpec;
  model3d: Model3D;
  sources: string[];
}

export interface Chapter {
  id: string;
  course: 'analog' | 'digital';
  number: number;
  title: Localized;
  summary: Localized;
  topics: LocalizedList;
  componentIds: string[];
  formulas?: { tex: string; label: Localized }[];
}

export type ProgressState = {
  learned: string[];
  bookmarked: string[];
  quiz: Record<string, { correct: number; total: number }>;
};

export const LANGS: { id: Lang; label: string; short: string; flag: string }[] = [
  { id: 'zh', label: '简体中文', short: '中文', flag: '中' },
  { id: 'en', label: 'English', short: 'EN', flag: 'EN' },
  { id: 'ja', label: '日本語', short: '日本語', flag: '日' },
  { id: 'ko', label: '한국어', short: '한국어', flag: '한' },
];
