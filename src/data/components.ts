import type { ComponentDoc } from '../types';

const modules = import.meta.glob<{ default: ComponentDoc }>('./components/*.ts', { eager: true });

export const components: ComponentDoc[] = Object.values(modules)
  .map((m) => m.default)
  .filter(
    (doc): doc is ComponentDoc =>
      Boolean(doc && doc.id && doc.lab && typeof doc.lab.engine === 'string' && Array.isArray(doc.principle) && Array.isArray(doc.quiz)),
  )
  .sort((a, b) => a.order - b.order);

export const componentById: Record<string, ComponentDoc> = Object.fromEntries(
  components.map((c) => [c.id, c]),
);

export function getComponent(id: string | undefined): ComponentDoc | undefined {
  return id ? componentById[id] : undefined;
}

export function getComponentsByChapter(chapterId: string): ComponentDoc[] {
  return components.filter((c) => c.chapter === chapterId);
}

export function getRelatedComponents(id: string): ComponentDoc[] {
  const doc = componentById[id];
  if (!doc) return [];
  return doc.related.map((rid) => componentById[rid]).filter(Boolean);
}

export function getNeighbours(id: string): { prev?: ComponentDoc; next?: ComponentDoc } {
  const idx = components.findIndex((c) => c.id === id);
  if (idx < 0) return {};
  return {
    prev: idx > 0 ? components[idx - 1] : undefined,
    next: idx < components.length - 1 ? components[idx + 1] : undefined,
  };
}

export const courseCounts = {
  analog: components.filter((c) => c.course === 'analog' || c.course === 'both').length,
  digital: components.filter((c) => c.course === 'digital' || c.course === 'both').length,
  total: components.length,
};
