import { Link } from 'react-router-dom';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { useLang } from '../../i18n/LanguageContext';
import { BrandMark } from './Header';

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-paper-50">
      <div className="blueprint-fine pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-signal/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 left-[12%] h-72 w-72 rounded-full bg-current/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" aria-hidden="true" />
      <div className="ruler ruler-light container-page relative opacity-40" aria-hidden="true" />

      <div className="container-page relative pb-10 pt-12 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr_0.65fr_0.9fr] lg:gap-12">
          <div className="max-w-sm">
            <Link to="/" className="group inline-flex items-center gap-3">
              <BrandMark className="!h-10 !w-10 !rounded-xl !bg-paper-50 !text-ink !ring-white/20 transition-transform duration-500 ease-spring group-hover:-rotate-6" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold tracking-tight">{t('brand.name')}</span>
                <span className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-paper/45">Circuit Atlas</span>
              </span>
            </Link>
            <p className="mt-5 text-pretty text-sm leading-relaxed text-paper/60">{t('footer.tagline')}</p>
            <a
              href="https://github.com/ziyuw-Plank/Fundamentals-of-Electronic-Technology"
              target="_blank"
              rel="noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-paper/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 hover:text-white"
            >
              <Code2 className="h-3.5 w-3.5" />
              {t('footer.repo')}
              <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-paper/40">
              <span className="h-1 w-1 rounded-full bg-signal-light" aria-hidden="true" />
              {t('footer.catalog')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/65">
              <li><Link to="/catalog" className="link-sweep transition-colors hover:text-white">{t('nav.catalog')}</Link></li>
              <li><Link to="/catalog?course=analog" className="link-sweep transition-colors hover:text-white">{t('common.analog')}</Link></li>
              <li><Link to="/catalog?course=digital" className="link-sweep transition-colors hover:text-white">{t('common.digital')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-paper/40">
              <span className="h-1 w-1 rounded-full bg-current-light" aria-hidden="true" />
              {t('footer.learn')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/65">
              <li><Link to="/learn" className="link-sweep transition-colors hover:text-white">{t('nav.learn')}</Link></li>
              <li><Link to="/basics" className="link-sweep transition-colors hover:text-white">{t('nav.basics')}</Link></li>
              <li><Link to="/component/timer-555" className="link-sweep transition-colors hover:text-white">555 Timer</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-paper/40">
              <span className="h-1 w-1 rounded-full bg-volt" aria-hidden="true" />
              {t('footer.about')}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-paper/60">{t('footer.sourceNote')}</p>
            <p className="mt-3 text-xs leading-relaxed text-paper/35">{t('footer.built')}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Circuit Atlas · {t('brand.sub')}</span>
          <span className="font-mono uppercase tracking-[0.16em] text-paper/35">V = IR · Q = CV · F = ma? No — F = A + B</span>
        </div>
      </div>
    </footer>
  );
}
