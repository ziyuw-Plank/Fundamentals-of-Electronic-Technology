import React from 'react';
(globalThis as unknown as { React: typeof React }).React = React;
async function main() {
  const { renderToString } = await import('react-dom/server');
  const { LanguageProvider } = await import('./src/i18n/LanguageContext');
  const mods = [
    ['LatchLab', (await import('./src/labs/LatchLab')).default, { type: 'sr' }],
    ['LatchLab d', (await import('./src/labs/LatchLab')).default, { type: 'd' }],
    ['FlipFlopLab jk', (await import('./src/labs/FlipFlopLab')).default, { type: 'jk' }],
    ['CounterLab', (await import('./src/labs/CounterLab')).default, {}],
    ['ShiftRegisterLab', (await import('./src/labs/ShiftRegisterLab')).default, {}],
  ] as const;
  for (const lang of ['en', 'ko'] as const) {
    (globalThis as unknown as { localStorage: { getItem: () => string; setItem: () => void } }).localStorage = { getItem: () => lang, setItem: () => undefined };
    for (const [name, Comp, config] of mods) {
      const html = renderToString(<LanguageProvider><Comp config={config as Record<string, unknown>} /></LanguageProvider>);
      // strip tags to text, find CJK runs
      const text = html.replace(/<[^>]+>/g, '|');
      const hits = new Set<string>();
      for (const m of text.matchAll(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g)) hits.add(m[0]);
      console.log(lang, name, 'CJK/kana/hangul:', [...hits].join(' / ') || '(none)');
    }
  }
}
main();
