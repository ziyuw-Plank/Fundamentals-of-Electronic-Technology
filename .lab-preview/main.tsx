import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { LanguageProvider, useLang } from '../src/i18n/LanguageContext';
import OpAmpLab from '../src/labs/OpAmpLab';
import ComparatorLab from '../src/labs/ComparatorLab';
import RegulatorLab from '../src/labs/RegulatorLab';

function Inner() {
  const { setLang } = useLang();
  const params = new URLSearchParams(location.search);
  useEffect(() => {
    const lang = params.get('lang');
    if (lang === 'zh' || lang === 'en' || lang === 'ja' || lang === 'ko') setLang(lang);
  }, []);
  const only = params.get('only');
  return (
    <div className="min-h-screen bg-paper px-6 py-8">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10">
        {(!only || only === 'opamp') && <section id="opamp"><OpAmpLab /></section>}
        {(!only || only === 'comparator') && <section id="comparator"><ComparatorLab /></section>}
        {(!only || only === 'regulator') && <section id="regulator"><RegulatorLab /></section>}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <Inner />
    </LanguageProvider>
  </StrictMode>,
);
