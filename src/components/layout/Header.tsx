import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import { useLang } from '../../i18n/LanguageContext';
import { LANGS, type Lang } from '../../types';
import { cn } from '../../lib/utils';
import { useSearch } from './SearchContext';

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[11px] bg-ink text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_6px_14px_-6px_rgba(12,26,38,0.6)] ring-1 ring-ink/80',
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(255,255,255,0.18),transparent_55%)]" aria-hidden="true" />
      <svg viewBox="0 0 36 36" className="relative h-full w-full" aria-hidden="true">
        <path d="M6 22h5l2.5-9 4 14 3-10 2 5h7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="28" cy="22" r="2.3" fill="#ee5b2b" />
        <circle cx="6" cy="22" r="1.6" fill="#16a39d" />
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
    <header className="sticky top-0 z-50 border-b border-ink/[0.08] bg-paper/[0.82] backdrop-blur-xl supports-[backdrop-filter]:bg-paper/[0.72]">
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link to="/" className="group flex min-w-0 shrink-0 items-center gap-2.5" aria-label="Circuit Atlas home">
          <BrandMark className="transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-105" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate font-display text-[17px] font-bold tracking-[-0.02em] text-ink">{t('brand.name')}</span>
            <span className="mt-1 hidden font-mono text-[8.5px] font-semibold uppercase tracking-[0.2em] text-ink/45 sm:block">
              Circuit Atlas
            </span>
          </span>
        </Link>

        {/* Recessed instrument dock */}
        <nav
          className="hidden items-center gap-0.5 rounded-full border border-ink/[0.07] bg-white/55 p-1 shadow-inset lg:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13.5px] font-semibold transition-all duration-300 ease-swift',
                  isActive
                    ? 'bg-ink text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_6px_14px_-8px_rgba(12,26,38,0.8)]'
                    : 'text-ink/60 hover:bg-ink/[0.05] hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'h-1 w-1 rounded-full transition-all duration-300',
                      isActive ? 'bg-signal-light shadow-[0_0_6px_rgba(255,122,77,0.9)]' : 'w-0 bg-transparent',
                    )}
                    aria-hidden="true"
                  />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={openSearch}
            className="group hidden h-9 items-center gap-2 rounded-full border border-ink/10 bg-white/65 pl-3 pr-1.5 text-left text-[13px] text-ink/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all duration-300 hover:border-ink/25 hover:bg-white hover:shadow-card md:flex md:w-48 lg:w-56"
            aria-label={t('nav.search')}
          >
            <Search className="h-3.5 w-3.5 shrink-0 text-ink/45 transition-colors group-hover:text-signal" />
            <span className="flex-1 truncate">{t('nav.searchShort')}</span>
            <kbd className="kbd !border-ink/10 !bg-paper-100">⌘K</kbd>
          </button>
          <button
            type="button"
            onClick={openSearch}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/65 text-ink/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors hover:border-ink/25 hover:text-ink md:hidden"
            aria-label={t('nav.search')}
          >
            <Search className="h-4 w-4" />
          </button>

          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/10 bg-white/65 px-2.5 text-xs font-semibold text-ink/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors hover:border-ink/25 hover:text-ink sm:h-9"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Language"
            >
              <Globe className="h-3.5 w-3.5 text-ink/55" />
              <span className="hidden sm:inline">{currentLang.short}</span>
              <span className="sm:hidden">{currentLang.flag}</span>
              <ChevronDown className={cn('h-3 w-3 text-ink/45 transition-transform duration-200', langOpen && 'rotate-180')} />
            </button>
            {langOpen && (
              <div
                className="absolute right-0 top-12 z-50 w-44 origin-top-right overflow-hidden rounded-2xl border border-ink/10 bg-paper-25 p-1.5 shadow-lift animate-fade-up"
                role="listbox"
              >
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
                      <span
                        className={cn(
                          'inline-flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-bold',
                          lang === l.id ? 'bg-white/15' : 'bg-ink/[0.06]',
                        )}
                      >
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/65 text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors hover:border-ink/25 hover:text-ink lg:hidden"
            aria-label={t('nav.menu')}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-ink/[0.08] bg-paper-50/95 shadow-lift backdrop-blur-xl lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-3 animate-fade-up" aria-label="Mobile">
            {navItems.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'group flex items-center gap-3 rounded-2xl px-3.5 py-3 text-[15px] font-semibold transition-colors',
                    isActive ? 'bg-ink text-paper-50' : 'text-ink/70 hover:bg-ink/[0.05] hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={cn('font-mono text-[10px] font-bold tracking-widest', isActive ? 'text-signal-light' : 'text-ink/35')}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">{item.label}</span>
                    <ArrowUpRight className={cn('h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5', isActive ? 'text-paper/60' : 'text-ink/30')} />
                  </>
                )}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSearch();
              }}
              className="mt-1.5 flex items-center gap-2.5 rounded-2xl border border-dashed border-ink/20 bg-white/50 px-3.5 py-3 text-left text-sm text-ink/55"
            >
              <Search className="h-4 w-4" /> {t('search.placeholder')}
              <kbd className="kbd ml-auto !text-[10px]">⌘K</kbd>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
