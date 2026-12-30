import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { useSearch } from '../components/layout/SearchContext';

export default function NotFoundPage() {
  const { t } = useLang();
  const { openSearch } = useSearch();
  return (
    <div className="container-page flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
      <div className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-signal">Error 404 · Open circuit</div>
      <div className="mt-4 font-display text-[6rem] font-bold leading-none tracking-tighter text-ink/10 sm:text-[9rem]">404</div>
      <h1 className="-mt-6 font-display text-3xl font-bold text-ink sm:text-4xl">{t('notfound.title')}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/60">{t('notfound.text')}</p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="btn-dark">
          <ArrowLeft className="h-4 w-4" /> {t('notfound.back')}
        </Link>
        <button type="button" onClick={openSearch} className="btn-outline">
          <Search className="h-4 w-4" /> {t('nav.search')}
        </button>
      </div>
    </div>
  );
}
