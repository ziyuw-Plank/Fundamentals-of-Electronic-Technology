import React from 'react';

(globalThis as unknown as { React: typeof React }).React = React;

async function main() {
  const { renderToString } = await import('react-dom/server');
  const { LanguageProvider } = await import('./src/i18n/LanguageContext');
  const LatchLab = (await import('./src/labs/LatchLab')).default;
  const FlipFlopLab = (await import('./src/labs/FlipFlopLab')).default;
  const CounterLab = (await import('./src/labs/CounterLab')).default;
  const ShiftRegisterLab = (await import('./src/labs/ShiftRegisterLab')).default;

  const langs = ['zh', 'en', 'ja', 'ko'] as const;
  const cases: { name: string; Comp: typeof LatchLab; config: Record<string, unknown> }[] = [
    { name: 'LatchLab sr', Comp: LatchLab, config: { type: 'sr' } },
    { name: 'LatchLab d', Comp: LatchLab, config: { type: 'd' } },
    { name: 'FlipFlopLab jk', Comp: FlipFlopLab, config: { type: 'jk' } },
    { name: 'FlipFlopLab d', Comp: FlipFlopLab, config: { type: 'd' } },
    { name: 'FlipFlopLab t', Comp: FlipFlopLab, config: { type: 't' } },
    { name: 'CounterLab', Comp: CounterLab, config: {} },
    { name: 'ShiftRegisterLab', Comp: ShiftRegisterLab, config: {} },
  ];

  for (const lang of langs) {
    (globalThis as unknown as { localStorage: { getItem: () => string; setItem: () => void } }).localStorage = {
      getItem: () => lang,
      setItem: () => undefined,
    };
    for (const c of cases) {
      try {
        const html = renderToString(
          <LanguageProvider>
            <c.Comp config={c.config} />
          </LanguageProvider>,
        );
        const hasCJK = lang === 'zh' || lang === 'ja' ? /[\u3040-\u9fff]/.test(html) : true;
        console.log(`OK  ${lang} ${c.name} len=${html.length} cjk=${hasCJK}`);
      } catch (e) {
        console.log(`ERR ${lang} ${c.name}:`, e);
      }
    }
  }
}

main();
