import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  Search,
  SlidersHorizontal,
  Sparkles,
  Waves,
} from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { useSearch } from '../components/layout/SearchContext';
import { chapters } from '../data/chapters';
import { components, getComponent } from '../data/components';
import { quizAccuracy, useProgress } from '../lib/progress';
import { ComponentCard } from '../components/ui/ComponentCard';
import { SectionHeading } from '../components/ui/Badges';
import { SymbolSVG } from '../components/ui/symbols';

function HeroVisual() {
  const { pick } = useLang();
  const bjt = getComponent('bjt');
  const nand = getComponent('nand-gate');
  const timer = getComponent('timer-555');
  return (
    <div className="relative mx-auto h-[320px] w-full min-w-0 max-w-[520px] overflow-hidden sm:h-[400px] sm:overflow-visible lg:h-[440px]" aria-hidden="true">
      {/* soft halo */}
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/20 blur-3xl" />

      {/* main oscilloscope card */}
      <div className="absolute left-1/2 top-1/2 w-[88%] -translate-x-1/2 -translate-y-1/2 -rotate-2 rounded-2xl border border-white/12 bg-[#0f2635]/95 p-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur">
        <div className="flex items-center justify-between px-1.5 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-signal" />
            <span className="h-2 w-2 rounded-full bg-volt/80" />
            <span className="h-2 w-2 rounded-full bg-current-light/80" />
            <span className="ml-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-paper/45">Bench · CH1 / CH2</span>
          </div>
          <span className="rounded-full border border-current-light/30 bg-current/15 px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-current-light">live</span>
        </div>
        <div className="relative overflow-hidden rounded-xl border border-white/8 bg-[#07131d]">
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(to right, rgba(120,180,205,.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,180,205,.16) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
          <svg viewBox="0 0 420 210" className="relative block h-auto w-full">
            <path d="M0 105H420" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
            <path d="M0 52H420M0 158H420" stroke="rgba(255,255,255,.06)" strokeWidth="1" strokeDasharray="3 5" />
            {/* sine wave */}
            <path
              d="M8 78 C 34 22, 62 22, 88 78 S 142 134, 168 78 S 222 22, 248 78 S 302 134, 328 78 S 382 22, 412 78"
              fill="none"
              stroke="#16a39d"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M8 78 C 34 22, 62 22, 88 78 S 142 134, 168 78 S 222 22, 248 78 S 302 134, 328 78 S 382 22, 412 78"
              fill="none"
              stroke="#8be8e3"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="4 14"
              className="animate-dash"
              opacity="0.85"
            />
            {/* square wave */}
            <path
              d="M8 166 H52 V138 H96 V166 H140 V138 H184 V166 H228 V138 H272 V166 H316 V138 H360 V166 H412"
              fill="none"
              stroke="#ee5b2b"
              strokeWidth="2.4"
              strokeLinejoin="round"
              opacity="0.95"
            />
            {/* cursor */}
            <line x1="248" y1="10" x2="248" y2="200" stroke="#f4f0e6" strokeWidth="1" strokeDasharray="3 4" opacity="0.4" />
            <circle cx="248" cy="78" r="4.5" fill="#16a39d" stroke="#07131d" strokeWidth="2" />
            <circle cx="248" cy="155" r="4.5" fill="#ee5b2b" stroke="#07131d" strokeWidth="2" />
            <text x="258" y="24" fill="#8be8e3" fontSize="9" fontFamily="'JetBrains Mono Variable', monospace" fontWeight="700">v_in(t)</text>
            <text x="258" y="196" fill="#ff8a5f" fontSize="9" fontFamily="'JetBrains Mono Variable', monospace" fontWeight="700">v_out(t)</text>
          </svg>
        </div>
        <div className="grid grid-cols-3 gap-2 px-1 pt-3">
          {[
            ['A_v', '−120'],
            ['f_H', '1.7 MHz'],
            ['THD', '0.08%'],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-white/8 bg-white/[0.035] px-2.5 py-1.5">
              <div className="font-mono text-[8px] uppercase tracking-widest text-paper/40">{k}</div>
              <div className="mt-0.5 font-mono text-[12px] font-bold text-paper/90">{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* floating chip: BJT */}
      {bjt && (
        <div className="absolute -left-1 top-3 hidden w-[148px] rotate-[-5deg] rounded-2xl border border-ink/10 bg-paper-50 p-3 text-ink shadow-[0_20px_40px_-14px_rgba(0,0,0,0.7)] animate-float sm:block">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-signal-dark">NPN · 01</span>
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
          </div>
          <div className="flex items-center gap-1">
            <SymbolSVG name="bjt" className="h-14 w-16 text-ink" />
            <div>
              <div className="font-display text-xs font-bold leading-tight">{pick(bjt.name)}</div>
              <div className="mt-0.5 text-[9px] leading-tight text-ink/50">I_C = β I_B</div>
            </div>
          </div>
        </div>
      )}

      {/* floating chip: NAND */}
      {nand && (
        <div className="absolute -right-2 top-8 hidden w-[146px] rotate-[6deg] rounded-2xl border border-ink/10 bg-paper-50 p-3 text-ink shadow-[0_20px_40px_-14px_rgba(0,0,0,0.7)] animate-float sm:block" style={{ animationDelay: '1.1s' }}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-logic-dark">NAND · Y = (AB)′</span>
          </div>
          <div className="mt-1 flex items-center gap-1.5">
            <SymbolSVG name="nand-gate" className="h-14 w-16 text-ink" />
            <div className="flex gap-1">
              {['0', '0', '1', '1'].map((v, i) => (
                <span key={i} className={`flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-bold ${i < 2 ? 'bg-ink/8 text-ink/60' : 'bg-logic text-white'}`}>{v}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* floating chip: 555 */}
      {timer && (
        <div className="absolute -bottom-3 left-2 w-[176px] rotate-[3deg] rounded-2xl border border-ink/10 bg-paper-50 p-3 text-ink shadow-[0_20px_40px_-14px_rgba(0,0,0,0.7)] animate-float sm:left-8" style={{ animationDelay: '0.55s' }}>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-signal-soft font-mono text-[11px] font-extrabold text-signal-dark">555</span>
            <div>
              <div className="font-display text-xs font-bold">{pick(timer.name)}</div>
              <div className="font-mono text-[9px] text-ink/50">T ≈ 0.7 (R_A + 2R_B) C</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const { t, pick } = useLang();
  const { openSearch } = useSearch();
  const progress = useProgress();
  const acc = quizAccuracy(progress.quiz);

  const analogChapters = chapters.filter((c) => c.course === 'analog');
  const digitalChapters = chapters.filter((c) => c.course === 'digital');
  const featuredIds = ['resistor', 'diode', 'bjt', 'opamp', 'nand-gate', 'timer-555'];
  const featured = featuredIds.map((id) => getComponent(id)).filter(Boolean);
  const uniqueLabs = new Set(components.map((c) => c.lab.engine)).size;
  const learnedCount = progress.learned.length;
  const nextComponent = components.find((c) => !progress.isLearned(c.id)) ?? components[0];

  const methods = [
    { icon: Lightbulb, title: t('home.method1Title'), text: t('home.method1Text'), tone: 'bg-signal-soft text-signal-dark', num: '01' },
    { icon: SlidersHorizontal, title: t('home.method2Title'), text: t('home.method2Text'), tone: 'bg-current-soft text-current-dark', num: '02' },
    { icon: Waves, title: t('home.method3Title'), text: t('home.method3Text'), tone: 'bg-volt-soft text-volt-dark', num: '03' },
    { icon: BrainCircuit, title: t('home.method4Title'), text: t('home.method4Text'), tone: 'bg-logic-soft text-logic-dark', num: '04' },
  ];

  return (
    <div className="pb-4">
      {/* HERO */}
      <section className="container-page pt-5 sm:pt-7">
        <div className="blueprint relative overflow-hidden rounded-[2rem] text-paper-50 shadow-lift">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          <div className="relative grid grid-cols-1 gap-6 px-5 pb-6 pt-8 sm:px-8 sm:pb-8 sm:pt-11 lg:grid-cols-[1.06fr_0.94fr] lg:gap-4 lg:px-14 lg:pb-10 lg:pt-14">
            <div className="flex min-w-0 flex-col justify-center">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-medium text-paper/75 backdrop-blur">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
                </span>
                {t('home.heroBadge')}
              </span>

              <h1 className="mt-6 font-display text-[3.2rem] font-bold leading-[0.94] tracking-[-0.045em] sm:text-[4.4rem] lg:text-[5.1rem]">
                <span className="block">{t('home.title1')}</span>
                <span className="relative inline-block text-signal-light">
                  {t('home.title2')}
                  <svg className="absolute -bottom-2 left-0 h-3 w-full text-signal" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 8 C 70 1, 150 12, 297 4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-5 font-display text-lg font-medium text-paper/85 sm:text-xl">{t('home.titleAccent')}</p>
              <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-paper/60 sm:text-[15px]">{t('home.subtitle')}</p>

              <button
                type="button"
                onClick={openSearch}
                className="group mt-7 flex w-full min-w-0 max-w-xl items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.065] px-4 py-3.5 text-left text-sm text-paper/50 backdrop-blur transition-all hover:border-white/30 hover:bg-white/[0.1]"
              >
                <Search className="h-4 w-4 shrink-0 text-signal-light" />
                <span className="min-w-0 flex-1 truncate">{t('home.searchPlaceholder')}</span>
                <span className="hidden shrink-0 items-center gap-1 sm:flex">
                  <kbd className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-paper/60">⌘</kbd>
                  <kbd className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-paper/60">K</kbd>
                </span>
              </button>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link to="/catalog" className="btn-primary !px-5 !py-3 sm:!px-6">
                  {t('home.ctaPrimary')}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/learn" className="btn-light-outline !px-5 !py-3 sm:!px-6">
                  <BookOpen className="h-4 w-4" />
                  {t('home.ctaSecondary')}
                </Link>
              </div>
            </div>

            <HeroVisual />
          </div>

          {/* stats strip */}
          <div className="relative grid grid-cols-2 border-t border-white/10 sm:grid-cols-4">
            {[
              { value: components.length, label: t('home.statComponents') },
              { value: chapters.length, label: t('home.statChapters') },
              { value: uniqueLabs, label: t('home.statLabs') },
              { value: 4, label: t('home.statLangs') },
            ].map((s, i) => (
              <div key={i} className={`flex items-baseline gap-2.5 px-5 py-4 sm:px-8 ${i < 3 ? 'sm:border-r sm:border-white/10' : ''} ${i % 2 === 0 ? 'border-r border-white/10 sm:border-r' : ''} ${i < 2 ? 'border-b border-white/10 sm:border-b-0' : ''}`}>
                <span className="font-display text-2xl font-bold leading-none text-paper-50 sm:text-3xl">{String(s.value).padStart(2, '0')}</span>
                <span className="text-[11px] leading-tight text-paper/50 sm:text-xs">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section className="container-page pt-20 sm:pt-24">
        <SectionHeading eyebrow={t('home.methodEyebrow')} title={t('home.methodTitle')} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((m) => (
            <div key={m.num} className="group relative overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <div className="flex items-start justify-between">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${m.tone}`}>
                  <m.icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider text-ink/25">{m.num}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold leading-snug text-ink">{m.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink/60">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="container-page pt-20 sm:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow={t('home.featuredEyebrow')} title={t('home.featuredTitle')} className="!mb-0" />
          <Link to="/catalog" className="btn-outline btn-sm mb-1">
            {t('common.viewAll')} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => c && <ComponentCard key={c.id} doc={c} />)}
        </div>
      </section>

      {/* TRACKS */}
      <section className="container-page pt-20 sm:pt-24">
        <SectionHeading eyebrow={t('home.tracksEyebrow')} title={t('home.tracksTitle')} desc={t('home.tracksText')} />
        <div className="grid gap-5 lg:grid-cols-2">
          <Link to="/learn?track=analog" className="group relative overflow-hidden rounded-[1.75rem] border border-current/15 bg-gradient-to-br from-[#e2f1ef] via-paper-50 to-paper-50 p-7 transition-all hover:-translate-y-1 hover:shadow-lift sm:p-8">
            <div className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full bg-current/10 blur-2xl transition-transform group-hover:scale-125" />
            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-current-dark">Track A · {analogChapters.length} {t('common.chapters')}</span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-current text-white transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
            </div>
            <h3 className="relative mt-5 font-display text-3xl font-bold text-ink">{t('home.analogTitle')}</h3>
            <p className="relative mt-2 max-w-md text-sm leading-relaxed text-ink/60">{t('home.analogDesc')}</p>
            <div className="relative mt-6 flex flex-wrap gap-1.5">
              {analogChapters.slice(0, 6).map((ch) => (
                <span key={ch.id} className="rounded-full border border-current/15 bg-white/60 px-2.5 py-1 text-[11px] font-medium text-current-dark">
                  {String(ch.number).padStart(2, '0')} {pick(ch.title)}
                </span>
              ))}
              <span className="rounded-full px-2 py-1 text-[11px] text-ink/40">+{analogChapters.length - 6}</span>
            </div>
            <div className="relative mt-7 flex items-center gap-2 text-sm font-semibold text-current-dark">
              {t('common.startLearning')} <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>

          <Link to="/learn?track=digital" className="group relative overflow-hidden rounded-[1.75rem] border border-logic/15 bg-gradient-to-br from-[#e6eafe] via-paper-50 to-paper-50 p-7 transition-all hover:-translate-y-1 hover:shadow-lift sm:p-8">
            <div className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full bg-logic/10 blur-2xl transition-transform group-hover:scale-125" />
            <div className="relative flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-logic-dark">Track D · {digitalChapters.length} {t('common.chapters')}</span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-logic text-white transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
            </div>
            <h3 className="relative mt-5 font-display text-3xl font-bold text-ink">{t('home.digitalTitle')}</h3>
            <p className="relative mt-2 max-w-md text-sm leading-relaxed text-ink/60">{t('home.digitalDesc')}</p>
            <div className="relative mt-6 flex flex-wrap gap-1.5">
              {digitalChapters.slice(0, 6).map((ch) => (
                <span key={ch.id} className="rounded-full border border-logic/15 bg-white/60 px-2.5 py-1 text-[11px] font-medium text-logic-dark">
                  {String(ch.number).padStart(2, '0')} {pick(ch.title)}
                </span>
              ))}
              <span className="rounded-full px-2 py-1 text-[11px] text-ink/40">+{digitalChapters.length - 6}</span>
            </div>
            <div className="relative mt-7 flex items-center gap-2 text-sm font-semibold text-logic-dark">
              {t('common.startLearning')} <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </section>

      {/* PROGRESS + CTA */}
      <section className="container-page pt-20 sm:pt-24">
        <div className="blueprint relative overflow-hidden rounded-[2rem] px-6 py-9 text-paper-50 sm:px-10 sm:py-11 lg:px-14">
          <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-signal/25 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="eyebrow-light"><Sparkles className="h-3.5 w-3.5 text-signal-light" /> {t('home.progressTitle')}</span>
              <h2 className="mt-4 max-w-lg font-display text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">{t('home.ctaBannerTitle')}</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/60">{t('home.ctaBannerText')}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to={`/component/${nextComponent.id}`} className="btn-primary">
                  {learnedCount > 0 ? pick(nextComponent.name) : t('common.startLearning')} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/catalog" className="btn-light-outline">{t('common.explore')}</Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
              {learnedCount === 0 && !acc.pct ? (
                <p className="text-sm leading-relaxed text-paper/65">{t('home.progressEmpty')}</p>
              ) : null}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-paper/45">{t('home.progressLearned')}</div>
                  <div className="mt-1 font-display text-3xl font-bold">{learnedCount}<span className="text-base font-medium text-paper/40"> / {components.length}</span></div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-paper/45">{t('home.progressQuiz')}</div>
                  <div className="mt-1 font-display text-3xl font-bold">{acc.pct === null ? '—' : `${acc.pct}%`}</div>
                </div>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-signal to-volt transition-all duration-700" style={{ width: `${Math.round((learnedCount / Math.max(1, components.length)) * 100)}%` }} />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-paper/45">
                <span>{Math.round((learnedCount / Math.max(1, components.length)) * 100)}%</span>
                <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-current-light" /> {t('common.bookmarked')} {progress.bookmarked.length}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
