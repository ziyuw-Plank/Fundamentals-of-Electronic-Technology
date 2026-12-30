import { Link } from 'react-router-dom';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { useLang } from '../../i18n/LanguageContext';
import { BrandMark } from './Header';

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-20 overflow-hidden bg-ink text-paper-50">
      <div className="pointer-events-none absolute inset-0 opacity-[0.055]" style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-signal/20 blur-3xl" />
      <div className="container-page relative py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.8fr]">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="!bg-paper-50 !text-ink" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold">{t('brand.name')}</span>
                <span className="mt-1 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-paper/45">Circuit Atlas</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-paper/60">{t('footer.tagline')}</p>
            <a
              href="https://github.com/ziyuw-Plank/Fundamentals-of-Electronic-Technology"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-paper/80 transition-colors hover:border-white/35 hover:text-white"
            >
              <Code2 className="h-3.5 w-3.5" />
              {t('footer.repo')}
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper/40">{t('footer.catalog')}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/65">
              <li><Link to="/catalog" className="transition-colors hover:text-white">{t('nav.catalog')}</Link></li>
              <li><Link to="/catalog?course=analog" className="transition-colors hover:text-white">{t('common.analog')}</Link></li>
              <li><Link to="/catalog?course=digital" className="transition-colors hover:text-white">{t('common.digital')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper/40">{t('footer.learn')}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/65">
              <li><Link to="/learn" className="transition-colors hover:text-white">{t('nav.learn')}</Link></li>
              <li><Link to="/basics" className="transition-colors hover:text-white">{t('nav.basics')}</Link></li>
              <li><Link to="/component/timer-555" className="transition-colors hover:text-white">555 Timer</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-paper/40">{t('footer.about')}</h3>
            <p className="mt-4 text-sm leading-relaxed text-paper/55">{t('footer.sourceNote')}</p>
            <p className="mt-3 text-xs leading-relaxed text-paper/35">{t('footer.built')}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-paper/35 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Circuit Atlas · {t('brand.sub')}</span>
          <span className="font-mono uppercase tracking-[0.14em]">V = IR · Q = CV · F = ma? No — F = A + B</span>
        </div>
      </div>
    </footer>
  );
}
