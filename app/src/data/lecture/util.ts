import type { Localized, LocalizedList } from '../../types';

export const loc = (zh: string, en: string, ja: string, ko: string): Localized => ({ zh, en, ja, ko });
export const locList = (
  zh: string[],
  en: string[],
  ja: string[],
  ko: string[],
): LocalizedList => ({ zh, en, ja, ko });

export const formula = (tex: string, zh: string, en: string, ja: string, ko: string) => ({
  tex,
  label: loc(zh, en, ja, ko),
});
