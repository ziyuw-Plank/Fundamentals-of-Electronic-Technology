import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, CornerDownLeft, Library, Search, X } from 'lucide-react';
import { useLang } from '../../i18n/LanguageContext';
import { searchChapters, searchComponents } from '../../lib/search';
import { cn } from '../../lib/utils';
import { CourseBadge } from '../ui/Badges';
import { SymbolSVG } from '../ui/symbols';
import { useSearch } from './SearchContext';

type Row =
  | { kind: 'component'; id: string; to: string }
  | { kind: 'chapter'; id: string; to: string }
  | { kind: 'page'; id: string; to: string; label: string };

const GROUP_LABEL =
  'px-3 pb-1.5 pt-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/40';

export default function SearchDialog() {
  const { open, closeSearch } = useSearch();
  const { lang, t } = useLang();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const pages = useMemo(
    () => [
      { id: 'home', to: '/', label: t('nav.home') },
      { id: 'catalog', to: '/catalog', label: t('nav.catalog') },
      { id: 'learn', to: '/learn', label: t('nav.learn') },
      { id: 'basics', to: '/basics', label: t('nav.basics') },
    ],
    [t],
  );

  const compHits = useMemo(() => searchComponents(query), [query]);
  const chapterHits = useMemo(() => searchChapters(query, lang), [query, lang]);
  const pageHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return pages.filter((p) => p.label.toLowerCase().includes(q));
  }, [pages, query]);

  const rows: Row[] = useMemo(() => {
    const list: Row[] = [];
    pageHits.forEach((p) => list.push({ kind: 'page', id: p.id, to: p.to, label: p.label }));
    chapterHits.slice(0, 4).forEach((ch) => list.push({ kind: 'chapter', id: ch.id, to: `/learn?chapter=${ch.id}` }));
    compHits.forEach((c) => list.push({ kind: 'component', id: c.id, to: `/component/${c.id}` }));
    return list;
  }, [pageHits, chapterHits, compHits]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const go = (row: Row | undefined) => {
    if (!row) return;
    const to = row.to;
    closeSearch();
    setTimeout(() => navigate(to), 10);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeSearch();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((a) => Math.min(rows.length - 1, a + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((a) => Math.max(0, a - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        go(rows[active]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, rows, active]);

  if (!open) return null;

  const hasQuery = query.trim().length > 0;
  let flatIndex = -1;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-3 pt-[7vh] sm:px-4 sm:pt-[11vh]"
      role="dialog"
      aria-modal="true"
      aria-label={t('search.title')}
    >
      <button
        type="button"
        aria-label={t('common.close')}
        className="absolute inset-0 cursor-default bg-ink/60 backdrop-blur-[6px]"
        onClick={closeSearch}
      />
      <div className="relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-[1.5rem] border border-white/50 bg-paper-25 shadow-lift animate-fade-up sm:max-h-[76vh]">
        {/* top accent */}
        <span className="absolute inset-x-0 top-0 z-10 h-[3px] bg-gradient-to-r from-signal via-volt to-transparent" aria-hidden="true" />

        <div className="flex items-center gap-3 border-b border-ink/[0.08] bg-paper-50/70 px-4 py-4 sm:px-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink text-signal-light shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">
            <Search className="h-4 w-4" />
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="min-w-0 flex-1 bg-transparent text-[16px] font-medium text-ink outline-none placeholder:font-normal placeholder:text-ink/35 sm:text-[17px]"
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-full p-2 text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink"
              aria-label="Clear"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button type="button" onClick={closeSearch} className="kbd hidden sm:inline-flex">
            Esc
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 sm:p-2.5">
          {rows.length === 0 && (
            <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-ink/10 bg-paper-50 text-ink/40 shadow-card">
                <Search className="h-5 w-5" />
              </div>
              <p className="font-display text-lg font-bold text-ink">{t('search.empty')}</p>
              <p className="mt-1 max-w-sm text-sm text-ink/55">{t('search.emptyHint')}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {['三极管', '555', 'MOSFET', 'Karnaugh'].map((s) => (
                  <button key={s} type="button" onClick={() => setQuery(s)} className="chip hover:border-ink/30 hover:bg-white">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!hasQuery && compHits.length > 0 && (
            <div className={GROUP_LABEL}>{t('home.featuredEyebrow')}</div>
          )}
          {pageHits.length > 0 && <div className={GROUP_LABEL}>{t('search.pages')}</div>}
          {pageHits.map((p) => {
            flatIndex += 1;
            const idx = flatIndex;
            return (
              <button
                key={`page-${p.id}`}
                type="button"
                onMouseEnter={() => setActive(idx)}
                onClick={() => go({ kind: 'page', id: p.id, to: p.to, label: p.label })}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors',
                  active === idx ? 'bg-ink text-paper-50 shadow-sm' : 'text-ink/75 hover:bg-ink/[0.04]',
                )}
              >
                <Library className="h-4 w-4 opacity-60" />
                <span className="flex-1 font-semibold">{p.label}</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-50" />
              </button>
            );
          })}

          {chapterHits.length > 0 && <div className={GROUP_LABEL}>{t('nav.learn')}</div>}
          {chapterHits.slice(0, 4).map((ch) => {
            flatIndex += 1;
            const idx = flatIndex;
            return (
              <button
                key={`chapter-${ch.id}`}
                type="button"
                onMouseEnter={() => setActive(idx)}
                onClick={() => go({ kind: 'chapter', id: ch.id, to: `/learn?chapter=${ch.id}` })}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                  active === idx ? 'bg-ink text-paper-50 shadow-sm' : 'hover:bg-ink/[0.04]',
                )}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-bold',
                    active === idx ? 'bg-white/10 text-signal-light' : 'bg-ink/[0.06] text-ink/55',
                  )}
                >
                  {ch.course === 'analog' ? 'A' : 'D'}
                  {ch.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{ch.title[lang]}</span>
                  <span className={cn('block truncate text-[11px]', active === idx ? 'text-paper/60' : 'text-ink/45')}>
                    {ch.summary[lang]}
                  </span>
                </span>
                <BookOpen className="h-3.5 w-3.5 opacity-50" />
              </button>
            );
          })}

          {compHits.length > 0 && <div className={GROUP_LABEL}>{t('search.components')}</div>}
          {compHits.map((c) => {
            flatIndex += 1;
            const idx = flatIndex;
            const selected = active === idx;
            return (
              <button
                key={c.id}
                type="button"
                onMouseEnter={() => setActive(idx)}
                onClick={() => go({ kind: 'component', id: c.id, to: `/component/${c.id}` })}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors',
                  selected ? 'bg-ink text-paper-50 shadow-sm' : 'hover:bg-ink/[0.04]',
                )}
              >
                <span
                  className={cn(
                    'dot-grid-fine flex h-11 w-14 shrink-0 items-center justify-center rounded-lg border',
                    selected ? 'border-white/10 bg-white/[0.07] text-paper-50' : 'border-ink/10 bg-paper-50 text-ink',
                  )}
                >
                  <SymbolSVG name={c.symbol} className="h-9 w-12" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate font-display text-sm font-bold">{c.name[lang]}</span>
                    <span className={cn('truncate font-mono text-[10px] uppercase tracking-wide', selected ? 'text-paper/50' : 'text-ink/40')}>
                      {c.alias[lang]}
                    </span>
                  </span>
                  <span className={cn('mt-0.5 block truncate text-xs', selected ? 'text-paper/65' : 'text-ink/55')}>
                    {c.tagline[lang]}
                  </span>
                </span>
                <span className="hidden shrink-0 sm:block">
                  <CourseBadge course={c.course} className={selected ? '!border-white/15 !bg-white/10 !text-paper-50' : ''} />
                </span>
                <CornerDownLeft className={cn('h-3.5 w-3.5 shrink-0 transition-opacity', selected ? 'opacity-80' : 'opacity-0')} />
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-ink/[0.08] bg-paper-100/80 px-4 py-2.5 text-[11px] text-ink/45 sm:px-5">
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 sm:flex">
              <span className="kbd">↑</span>
              <span className="kbd">↓</span>
              {t('search.hintNavigate')}
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <span className="kbd">↵</span>
              {t('search.hintOpen')}
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            <span className="kbd">Esc</span>
            {t('search.hintClose')}
          </span>
        </div>
      </div>
    </div>
  );
}
