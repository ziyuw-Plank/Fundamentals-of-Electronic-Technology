import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Check, ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import { useLang } from '../../i18n/LanguageContext';
import { LANGS, type Lang } from '../../types';
import { cn } from '../../lib/utils';
import { useSearch } from './SearchContext';

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-ink text-paper-50 shadow-sm', className)}>
      <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden="true">
        <path d="M6 22h5l2.5-9 4 14 3-10 2 5h7" fill="none" stroke="#f4f0e6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="28" cy="22" r="2.3" fill="#ee5b2b" />
        <circle cx="6" cy="22" r="1.6" fill="#0b7d79" />
      </svg>
    </span>
  );
}

export default function Header() {
  const { lang, setLang, t } = useLang();
  const { openSearch } = useSearch();
  const location = useLocation();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/catalog', label: t('nav.catalog'), end: false },
    { to: '/learn', label: t('nav.learn'), end: false },
    { to: '/basics', label: t('nav.basics'), end: false },
  ];

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const currentLang = LANGS.find((l) => l.id === lang)!;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-xl supports-[backdrop-filter]:bg-paper/75">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group flex min-w-0 items-center gap-2.5" aria-label="Circuit Atlas home">
          <BrandMark className="transition-transform duration-300 group-hover:-rotate-6" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[17px] font-bold tracking-tight text-ink">{t('brand.name')}</span>
            <span className="mt-0.5 hidden font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/45 sm:block">
              Circuit Atlas
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all',
                  isActive ? 'bg-ink text-paper-50 shadow-sm' : 'text-ink/65 hover:bg-ink/5 hover:text-ink',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="group hidden h-9 items-center gap-2 rounded-full border border-ink/12 bg-white/65 pl-3 pr-1.5 text-left text-[13px] text-ink/50 transition-all hover:border-ink/30 hover:bg-white md:flex md:w-52 lg:w-60"
            aria-label={t('nav.search')}
          >
            <Search className="h-3.5 w-3.5 shrink-0 text-ink/45 group-hover:text-signal" />
            <span className="flex-1 truncate">{t('nav.searchShort')}</span>
            <kbd className="kbd !border-ink/10 !bg-paper-100">⌘K</kbd>
          </button>
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white/60 text-ink/65 transition-colors hover:border-ink/25 hover:text-ink md:hidden"
            aria-label={t('nav.search')}
          >
            <Search className="h-4 w-4" />
          </button>

          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/10 bg-white/60 px-2.5 text-xs font-semibold text-ink/75 transition-colors hover:border-ink/25 hover:text-ink"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Language"
            >
              <Globe className="h-3.5 w-3.5 text-ink/55" />
              <span className="hidden sm:inline">{currentLang.short}</span>
              <span className="sm:hidden">{currentLang.flag}</span>
              <ChevronDown className={cn('h-3 w-3 text-ink/45 transition-transform', langOpen && 'rotate-180')} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-11 z-50 w-44 overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 p-1.5 shadow-lift" role="listbox">
                {LANGS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    role="option"
                    aria-selected={lang === l.id}
                    onClick={() => {
                      setLang(l.id as Lang);
                      setLangOpen(false);
                    }}
                    className={cn(
                      'flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors',
                      lang === l.id ? 'bg-ink text-paper-50' : 'text-ink/70 hover:bg-ink/5 hover:text-ink',
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className={cn('inline-flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-bold', lang === l.id ? 'bg-white/15' : 'bg-ink/[0.06]')}>
                        {l.flag}
                      </span>
                      {l.label}
                    </span>
                    {lang === l.id && <Check className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white/60 text-ink/70 lg:hidden"
            aria-label={t('nav.menu')}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-ink/10 bg-paper-50/95 backdrop-blur-xl lg:hidden">
          <nav className="container-page grid gap-1 py-3" aria-label="Mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-4 py-3 text-sm font-semibold transition-colors',
                    isActive ? 'bg-ink text-paper-50' : 'text-ink/70 hover:bg-ink/5',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSearch();
              }}
              className="mt-1 flex items-center gap-2 rounded-xl border border-dashed border-ink/20 px-4 py-3 text-left text-sm text-ink/55"
            >
              <Search className="h-4 w-4" /> {t('search.placeholder')}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
