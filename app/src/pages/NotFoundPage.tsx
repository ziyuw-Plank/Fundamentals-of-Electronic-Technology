import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { useLang, useL } from '../i18n/LanguageContext';
import { useSearch } from '../components/layout/SearchContext';

export default function NotFoundPage() {
  const { t } = useLang();
  const L = useL();
  const { openSearch } = useSearch();
  return (
    <div className="container-page relative flex min-h-[66vh] flex-col items-center justify-center overflow-hidden py-20 text-center">
      <div
        className="dot-grid-fine pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/[0.07] blur-3xl" aria-hidden="true" />

      <div className="relative inline-flex items-center gap-2 rounded-full border border-signal/25 bg-signal-soft/60 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-signal-dark">
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-signal" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
        </span>
        {L('错误 404 · 断路', 'Error 404 · Open circuit', 'エラー 404 · 開放回路', '오류 404 · 개방 회로')}
      </div>

      <div className="relative mt-6 select-none">
        <div className="bg-gradient-to-b from-ink/[0.22] to-ink/[0.05] bg-clip-text font-display text-[7.5rem] font-bold leading-none tracking-[-0.07em] text-transparent sm:text-[10.5rem]">
          404
        </div>
      </div>

      {/* Broken trace: two terminals, no connection */}
      <svg className="relative -mt-2 h-12 w-[240px] sm:w-[320px]" viewBox="0 0 320 48" fill="none" aria-hidden="true">
        <path d="M4 24h96" stroke="#ee5b2b" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M4 24h96" stroke="#fff3ec" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="4 12" className="animate-dash" />
        <circle cx="4" cy="24" r="4.5" fill="#ee5b2b" />
        <path d="M220 24h96" stroke="#0b7d79" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="316" cy="24" r="4.5" fill="#0b7d79" />
        <path d="M114 14l12 10-12 10M206 14l-12 10 12 10" stroke="#0c1a26" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.55" />
        <circle cx="160" cy="24" r="10" stroke="#ee5b2b" strokeWidth="1.4" opacity="0.3" />
        <circle cx="160" cy="24" r="4.5" fill="#f4f0e6" stroke="#ee5b2b" strokeWidth="2.4" />
        <path d="M176 14l4-6M182 24h7M176 34l4 6" stroke="#ee5b2b" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
      </svg>

      <h1 className="relative mt-2 text-balance font-display text-[2rem] font-bold tracking-[-0.03em] text-ink sm:text-[2.5rem]">{t('notfound.title')}</h1>
      <p className="relative mt-3 max-w-md text-pretty text-sm leading-[1.8] text-ink/60">{t('notfound.text')}</p>
      <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="btn-dark group">
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:-translate-x-0.5" /> {t('notfound.back')}
        </Link>
        <button type="button" onClick={openSearch} className="btn-outline">
          <Search className="h-4 w-4" /> {t('nav.search')}
        </button>
      </div>
    </div>
  );
}
