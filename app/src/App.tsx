import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider, useLang } from './i18n/LanguageContext';
import { ProgressProvider } from './lib/progress';
import { SearchProvider, useSearch } from './components/layout/SearchContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import SearchDialog from './components/layout/SearchDialog';
import HomePage from './pages/HomePage';
import { getComponent } from './data/components';
import { chapters } from './data/chapters';

const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const ComponentPage = lazy(() => import('./pages/ComponentPage'));
const LearnPage = lazy(() => import('./pages/LearnPage'));
const ChapterPage = lazy(() => import('./pages/ChapterPage'));
const BasicsPage = lazy(() => import('./pages/BasicsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-ink/15 border-t-signal" />
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/35">Loading…</div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function DocumentTitle() {
  const { pathname } = useLocation();
  const { lang, t, pick } = useLang();
  useEffect(() => {
    const brand = t('brand.name');
    let title = brand;
    const comp = pathname.match(/^\/component\/([^/]+)/);
    if (comp) {
      const doc = getComponent(decodeURIComponent(comp[1]));
      title = doc ? `${pick(doc.name)} · ${brand}` : `404 · ${brand}`;
    } else if (pathname === '/catalog') title = `${t('nav.catalog')} · ${brand}`;
    else if (pathname === '/learn') title = `${t('nav.learn')} · ${brand}`;
    else if (pathname.startsWith('/chapter/')) {
      const ch = chapters.find((c) => c.id === decodeURIComponent(pathname.replace('/chapter/', '')));
      title = ch ? `${pick(ch.title)} · ${brand}` : `404 · ${brand}`;
    }
    else if (pathname === '/basics') title = `${t('nav.basics')} · ${brand}`;
    else if (pathname !== '/') title = `404 · ${brand}`;
    else title = `${brand} · Fundamentals of Electronic Technology`;
    document.title = title;
  }, [pathname, lang, t, pick]);
  return null;
}

function SearchHotkey() {
  const { toggleSearch } = useSearch();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggleSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleSearch]);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <ProgressProvider>
        <HashRouter>
          <SearchProvider>
            <ScrollToTop />
            <DocumentTitle />
            <SearchHotkey />
            <div className="flex min-h-screen flex-col">
              <Header />
              <SearchDialog />
              <main className="flex-1">
                <Suspense fallback={<PageFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/catalog" element={<CatalogPage />} />
                    <Route path="/component/:id" element={<ComponentPage />} />
                    <Route path="/learn" element={<LearnPage />} />
                    <Route path="/chapter/:id" element={<ChapterPage />} />
                    <Route path="/basics" element={<BasicsPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </main>
              <Footer />
            </div>
          </SearchProvider>
        </HashRouter>
      </ProgressProvider>
    </LanguageProvider>
  );
}
