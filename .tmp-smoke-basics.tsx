import React from 'react';
(globalThis as unknown as { React: typeof React }).React = React;

async function main() {
  const { renderToString } = await import('react-dom/server');
  const { LanguageProvider } = await import('./src/i18n/LanguageContext');
  const { MemoryRouter } = await import('react-router-dom');
  const BasicsPage = (await import('./src/pages/BasicsPage')).default;
  for (const lang of ['zh', 'en', 'ja', 'ko']) {
    (globalThis as unknown as { localStorage: { getItem: () => string; setItem: () => void } }).localStorage = {
      getItem: () => lang,
      setItem: () => undefined,
    };
    try {
      const html = renderToString(
        React.createElement(
          LanguageProvider,
          null,
          React.createElement(MemoryRouter, null, React.createElement(BasicsPage)),
        ),
      );
      const checks = {
        len: html.length,
        kmap3: html.includes('A′B′ + AC + BC′'),
        kmap4: html.includes('A′B′ + AD′ + CD′'),
        sigma: html.includes('Σm(1,2,4,7)'),
        pi: html.includes('ΠM(0,3,5,6)'),
        gray: html.includes('00111111'),
        bcd: html.includes('0100 0010'),
        wave: html.includes('A·D'),
        cjk: /[\u3040-\u9fff]/.test(html),
      };
      console.log(lang, JSON.stringify(checks));
    } catch (e) {
      console.error('ERR', lang, e);
    }
  }
}
main();
