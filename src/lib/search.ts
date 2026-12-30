import { chapters } from '../data/chapters';
import { components } from '../data/components';
import type { ComponentDoc, Lang } from '../types';

export interface SearchHit {
  kind: 'component' | 'chapter';
  id: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  course: string;
  symbol: string;
  href: string;
  score: number;
}

const courseLabels: Record<string, Record<Lang, string>> = {
  analog: { zh: '模拟电子技术', en: 'Analog Electronics', ja: 'アナログ電子技術', ko: '아날로그 전자기술' },
  digital: { zh: '数字电子技术', en: 'Digital Electronics', ja: 'ディジタル電子技術', ko: '디지털 전자기술' },
  both: { zh: '模电 · 数电', en: 'Analog · Digital', ja: 'アナログ・ディジタル', ko: '아날로그 · 디지털' },
};

function componentHaystack(c: ComponentDoc): string {
  return [
    c.id,
    c.name.zh, c.name.en, c.name.ja, c.name.ko,
    c.alias.zh, c.alias.en, c.alias.ja, c.alias.ko,
    c.tagline.zh, c.tagline.en, c.tagline.ja, c.tagline.ko,
    c.overview.zh, c.overview.en,
    c.symbol,
  ]
    .join(' ')
    .toLowerCase();
}

function scoreComponent(c: ComponentDoc, q: string): number {
  const nq = q.trim().toLowerCase();
  if (!nq) return 1;
  const names = [c.name.zh, c.name.en, c.name.ja, c.name.ko, c.alias.zh, c.alias.en, c.alias.ja, c.alias.ko, c.id, c.symbol].map((s) => s.toLowerCase());
  let score = 0;
  if (names.some((n) => n === nq)) score += 100;
  if (names.some((n) => n.startsWith(nq))) score += 60;
  if (names.some((n) => n.includes(nq))) score += 40;
  const hay = componentHaystack(c);
  if (!score && hay.includes(nq)) score += 15;
  const tokens = nq.split(/\s+/).filter(Boolean);
  if (tokens.length > 1 && tokens.every((tk) => hay.includes(tk))) score += 10;
  if (score > 0) score += Math.max(0, 40 - c.order) / 4;
  return score;
}

export function searchComponents(query: string): ComponentDoc[] {
  const q = query.trim();
  if (!q) return components.slice(0, 8);
  return components
    .map((c) => ({ c, s: scoreComponent(c, q) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 12)
    .map((x) => x.c);
}

export function searchChapters(query: string, lang: Lang) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return chapters.filter((ch) => {
    const hay = [
      ch.id,
      ch.title.zh, ch.title.en, ch.title.ja, ch.title.ko,
      ch.summary.zh, ch.summary.en, ch.summary.ja, ch.summary.ko,
      ...ch.topics.zh, ...ch.topics.en, ...ch.topics.ja, ...ch.topics.ko,
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function courseLabel(course: string, lang: Lang): string {
  return courseLabels[course]?.[lang] || course;
}
