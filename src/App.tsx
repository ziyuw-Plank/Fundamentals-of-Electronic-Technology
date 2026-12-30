import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import { ProgressProvider } from './lib/progress';
import { SearchProvider, useSearch } from './components/layout/SearchContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import SearchDialog from './components/layout/SearchDialog';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ComponentPage from './pages/ComponentPage';
import LearnPage from './pages/LearnPage';
import BasicsPage from './pages/BasicsPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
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
            <SearchHotkey />
            <div className="flex min-h-screen flex-col">
              <Header />
              <SearchDialog />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/catalog" element={<CatalogPage />} />
                  <Route path="/component/:id" element={<ComponentPage />} />
                  <Route path="/learn" element={<LearnPage />} />
                  <Route path="/basics" element={<BasicsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </SearchProvider>
        </HashRouter>
      </ProgressProvider>
    </LanguageProvider>
  );
}
