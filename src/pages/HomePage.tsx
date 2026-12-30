import { useEffect, useRef, useState } from 'react';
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
import { Reveal } from '../components/ui/Reveal';
import { SymbolSVG } from '../components/ui/symbols';
import { cn } from '../lib/utils';

/** Animated metric: eases from 0 to value once it scrolls into view. */
function CountUp({ value, pad = 2, duration = 1100, className }: { value: number; pad?: number; duration?: number; className?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const reduce =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduce || typeof IntersectionObserver === 'undefined') {
      setN(value);
      return;
    }
    let raf = 0;
    let settle = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - t0) / duration));
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        setN(Math.round(value * eased));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      // Guarantee the final reading even if animation frames are throttled.
      settle = window.setTimeout(() => setN(value), duration + 140);
    };
    const io = new IntersectionObserver(
      (entries) => {
        // Also start if the metric was skipped past by a fast scroll jump.
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top < 0)) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    const kick = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.98 && r.bottom > 0) {
        io.disconnect();
        run();
      }
    }, 100);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.clearTimeout(kick);
    };
  }, [value, duration]);
  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {String(n).padStart(pad, '0')}
    </span>
  );
}

const SINE = 'M8 86 C 38 24, 70 24, 100 86 S 162 148, 192 86 S 254 24, 284 86 S 346 148, 376 86 S 412 50, 432 66';
const SQUARE = 'M8 172 H56 V142 H104 V172 H152 V142 H200 V172 H248 V142 H296 V172 H344 V142 H392 V172 H432';

function HeroVisual() {
  const { pick } = useLang();
  const bjt = getComponent('bjt');
  const nand = getComponent('nand-gate');
  const timer = getComponent('timer-555');
  return (
    <div
      className="relative mx-auto h-[336px] w-full min-w-0 max-w-[540px] overflow-hidden sm:h-[420px] sm:overflow-visible lg:h-[470px]"
      aria-hidden="true"
    >
      {/* halo + calibration dial */}
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/20 blur-3xl" />
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 text-paper/25 animate-spin-slow sm:block"
        fill="none"
      >
        <circle cx="200" cy="200" r="176" stroke="currentColor" strokeWidth="1" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <path d="M200 8v22M392 200h-22M200 392v-22M8 200h22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <div className="pointer-events-none absolute inset-x-8 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />

      {/* main oscilloscope card */}
      <div className="absolute left-1/2 top-1/2 w-[90%] -translate-x-1/2 -translate-y-1/2 -rotate-[1.6deg] sm:w-[86%]">
        <div className="relative rounded-[1.4rem] border border-white/[0.12] bg-[#0e2433]/95 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_44px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur">
          <div className="flex items-center justify-between px-1.5 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-signal shadow-[0_0_8px_rgba(238,91,43,0.8)]" />
              <span className="h-2 w-2 rounded-full bg-volt/80" />
              <span className="h-2 w-2 rounded-full bg-current-light/80" />
              <span className="ml-2 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-paper/45">
                Bench · CH1 / CH2
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-current-light/30 bg-current/15 px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-current-light">
              <span className="h-1 w-1 rounded-full bg-current-light animate-pulse-soft" />
              live
            </span>
          </div>
          <div className="relative overflow-hidden rounded-[0.95rem] border border-white/10 bg-[#06111a] shadow-[inset_0_2px_10px_rgba(0,0,0,0.6)]">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(120,180,205,.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,180,205,.16) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }}
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-current-light/20 to-transparent animate-scan" />
            <svg viewBox="0 0 440 220" className="relative block h-auto w-full">
              <path d="M0 86H440" stroke="rgba(255,255,255,.13)" strokeWidth="1" />
              <path d="M0 44H440M0 128H440M0 170H440" stroke="rgba(255,255,255,.06)" strokeWidth="1" strokeDasharray="3 6" />
              {/* sine wave */}
              <path d={SINE} fill="none" stroke="#16a39d" strokeWidth="2.4" strokeLinecap="round" />
              <path d={SINE} fill="none" stroke="#9af0ea" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 16" className="animate-dash" opacity="0.9" />
              {/* square wave */}
              <path d={SQUARE} fill="none" stroke="#ee5b2b" strokeWidth="2.4" strokeLinejoin="round" opacity="0.96" />
              {/* cursor */}
              <line x1="262" y1="8" x2="262" y2="212" stroke="#f4f0e6" strokeWidth="1" strokeDasharray="3 4" opacity="0.35" />
              <circle cx="262" cy="86" r="8" fill="#16a39d" opacity="0.22" className="animate-pulse-soft" />
              <circle cx="262" cy="86" r="4.5" fill="#16a39d" stroke="#06111a" strokeWidth="2" />
              <circle cx="262" cy="142" r="4.5" fill="#ee5b2b" stroke="#06111a" strokeWidth="2" />
              <text x="272" y="26" fill="#9af0ea" fontSize="9.5" fontFamily="'JetBrains Mono Variable', monospace" fontWeight="700">v_in(t)</text>
              <text x="272" y="208" fill="#ff8a5f" fontSize="9.5" fontFamily="'JetBrains Mono Variable', monospace" fontWeight="700">v_out(t)</text>
              <text x="14" y="26" fill="rgba(244,240,230,.4)" fontSize="8.5" fontFamily="'JetBrains Mono Variable', monospace" fontWeight="600">CH1 2.00V/div</text>
              <text x="14" y="208" fill="rgba(244,240,230,.4)" fontSize="8.5" fontFamily="'JetBrains Mono Variable', monospace" fontWeight="600">CH2 5.00V/div</text>
            </svg>
          </div>
          <div className="grid grid-cols-3 gap-2 px-1 pt-3">
            {[
              ['A_v', '−120'],
              ['f_H', '1.7 MHz'],
              ['THD', '0.08%'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-2.5 py-1.5">
                <div className="font-mono text-[8px] uppercase tracking-widest text-paper/40">{k}</div>
                <div className="mt-0.5 font-mono text-[12px] font-bold tabular-nums text-paper/90">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* floating chip: BJT */}
      {bjt && (
        <div className="absolute -left-2 top-1 hidden w-[156px] rotate-[-5deg] rounded-2xl border border-white/40 bg-paper-50 p-3 text-ink shadow-[0_24px_48px_-16px_rgba(0,0,0,0.75)] animate-float sm:block">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-signal-dark">NPN · 01</span>
            <span className="h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_6px_rgba(11,125,121,0.7)]" />
          </div>
          <div className="mt-0.5 flex items-center gap-1">
            <SymbolSVG name="bjt" className="h-14 w-16 shrink-0 text-ink" />
            <div className="min-w-0">
              <div className="truncate font-display text-xs font-bold leading-tight">{pick(bjt.alias).split('/')[0].trim()}</div>
              <div className="mt-1 font-mono text-[9px] leading-tight text-ink/50">I_C = β I_B</div>
            </div>
          </div>
          <span className="ruler mt-1.5 block w-full opacity-40" />
        </div>
      )}

      {/* floating chip: NAND */}
      {nand && (
        <div
          className="absolute -right-2 top-5 hidden w-[152px] rotate-[5deg] rounded-2xl border border-white/40 bg-paper-50 p-3 text-ink shadow-[0_24px_48px_-16px_rgba(0,0,0,0.75)] animate-float sm:block"
          style={{ animationDelay: '1.2s' }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-logic-dark">NAND · (AB)′</span>
            <span className="h-1.5 w-1.5 rounded-full bg-logic" />
          </div>
          <div className="mt-0.5 flex items-center gap-1.5">
            <SymbolSVG name="nand-gate" className="h-14 w-16 shrink-0 text-ink" />
            <div className="grid grid-cols-2 gap-1">
              {['0', '0', '1', '1'].map((v, i) => (
                <span key={i} className={cn('flex h-5 w-5 items-center justify-center rounded-md font-mono text-[10px] font-bold', i < 2 ? 'bg-ink/[0.07] text-ink/55' : 'bg-logic text-white shadow-sm')}>
                  {v}
                </span>
              ))}
            </div>
          </div>
          <span className="ruler mt-1.5 block w-full opacity-40" />
        </div>
      )}

      {/* floating chip: 555 */}
      {timer && (
        <div
          className="absolute -bottom-1 left-1 w-[178px] rotate-[2.5deg] rounded-2xl border border-white/40 bg-paper-50 p-3 text-ink shadow-[0_24px_48px_-16px_rgba(0,0,0,0.75)] animate-float sm:left-4"
          style={{ animationDelay: '0.6s' }}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal-soft font-mono text-[11px] font-extrabold text-signal-dark shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">555</span>
            <div className="min-w-0">
              <div className="truncate font-display text-xs font-bold leading-tight">{pick(timer.name)}</div>
              <div className="mt-0.5 font-mono text-[9px] text-ink/50">T ≈ 0.7 (R_A + 2R_B) C</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const TRACKS = [
  {
    key: 'analog' as const,
    to: '/learn?track=analog',
    letter: 'A',
    label: 'Track A',
    titleKey: 'home.analogTitle',
    descKey: 'home.analogDesc',
    card: 'border-current/20 bg-gradient-to-br from-[#dff2ef] via-paper-50 to-paper-50 hover:border-current/45',
    bar: 'bg-gradient-to-r from-current to-current-light',
    glow: 'bg-current/20',
    kicker: 'text-current-dark',
    dot: 'bg-current',
    iconBox: 'bg-current text-white shadow-[0_12px_24px_-12px_rgba(11,125,121,0.9)]',
    chip: 'border-current/20 bg-white/70 text-current-dark',
    cta: 'text-current-dark',
    wave: 'text-current',
  },
  {
    key: 'digital' as const,
    to: '/learn?track=digital',
    letter: 'D',
    label: 'Track D',
    titleKey: 'home.digitalTitle',
    descKey: 'home.digitalDesc',
    card: 'border-logic/20 bg-gradient-to-br from-[#e7ebfe] via-paper-50 to-paper-50 hover:border-logic/45',
    bar: 'bg-gradient-to-r from-logic to-logic-light',
    glow: 'bg-logic/20',
    kicker: 'text-logic-dark',
    dot: 'bg-logic',
    iconBox: 'bg-logic text-white shadow-[0_12px_24px_-12px_rgba(61,91,217,0.9)]',
    chip: 'border-logic/20 bg-white/70 text-logic-dark',
    cta: 'text-logic-dark',
    wave: 'text-logic',
  },
];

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
  const learnedPct = Math.round((learnedCount / Math.max(1, components.length)) * 100);

  const methods = [
    { icon: Lightbulb, title: t('home.method1Title'), text: t('home.method1Text'), tone: 'bg-signal-soft text-signal-dark', accent: 'bg-signal', num: '01' },
    { icon: SlidersHorizontal, title: t('home.method2Title'), text: t('home.method2Text'), tone: 'bg-current-soft text-current-dark', accent: 'bg-current', num: '02' },
    { icon: Waves, title: t('home.method3Title'), text: t('home.method3Text'), tone: 'bg-volt-soft text-volt-dark', accent: 'bg-volt', num: '03' },
    { icon: BrainCircuit, title: t('home.method4Title'), text: t('home.method4Text'), tone: 'bg-logic-soft text-logic-dark', accent: 'bg-logic', num: '04' },
  ];

  const stats = [
    { value: components.length, label: t('home.statComponents') },
    { value: chapters.length, label: t('home.statChapters') },
    { value: uniqueLabs, label: t('home.statLabs') },
    { value: 4, label: t('home.statLangs') },
  ];

  return (
    <div className="pb-4">
      {/* HERO */}
      <section className="container-page pt-4 sm:pt-6">
        <div className="blueprint relative overflow-hidden rounded-[1.9rem] text-paper-50 shadow-bezel ring-1 ring-ink/10 sm:rounded-[2.2rem]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" aria-hidden="true" />
          <div className="reg-marks pointer-events-none absolute inset-0 hidden text-paper sm:block" aria-hidden="true" />
          <div className="ruler ruler-light pointer-events-none absolute inset-x-8 top-3 hidden opacity-40 lg:block" aria-hidden="true" />

          <div className="relative grid grid-cols-1 gap-6 px-5 pb-7 pt-9 sm:px-8 sm:pb-9 sm:pt-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-6 lg:px-14 lg:pb-12 lg:pt-16 xl:px-16">
            <div className="flex min-w-0 flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[11px] font-medium text-paper/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
                  </span>
                  {t('home.heroBadge')}
                </span>
              </div>

              <h1 className="mt-6 font-display text-[3.3rem] font-bold leading-[0.92] tracking-[-0.05em] sm:text-[4.6rem] lg:text-[5.2rem] xl:text-[5.8rem]">
                <span className="block">{t('home.title1')}</span>
                <span className="relative inline-block pb-1 text-signal-light">
                  {t('home.title2')}
                  <svg className="absolute -bottom-2 left-0 h-3.5 w-full text-signal" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 9 C 70 2, 150 13, 297 5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                    <path d="M16 12.5 C 90 8, 180 14, 282 10" fill="none" stroke="rgba(244,240,230,0.45)" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="1 7" />
                  </svg>
                </span>
              </h1>

              <p className="mt-6 flex items-center gap-3 font-display text-lg font-medium text-paper/90 sm:text-xl">
                <span className="h-px w-7 shrink-0 bg-signal-light/80" aria-hidden="true" />
                {t('home.titleAccent')}
              </p>
              <p className="mt-3.5 max-w-xl text-pretty text-[14.5px] leading-[1.8] text-paper/60 sm:text-[15px]">{t('home.subtitle')}</p>

              <button
                type="button"
                onClick={openSearch}
                className="group mt-7 flex w-full min-w-0 max-w-xl items-center gap-3 rounded-2xl border border-white/[0.12] bg-white/[0.06] px-3.5 py-3 text-left text-sm text-paper/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur transition-all duration-300 ease-swift hover:border-white/30 hover:bg-white/[0.1] hover:shadow-[0_0_0_4px_rgba(238,91,43,0.12)]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-signal/15 text-signal-light transition-colors group-hover:bg-signal group-hover:text-white">
                  <Search className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1 truncate">{t('home.searchPlaceholder')}</span>
                <span className="hidden shrink-0 items-center gap-1 sm:flex">
                  <kbd className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-paper/65 shadow-none">⌘</kbd>
                  <kbd className="rounded-md border border-white/15 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-paper/65 shadow-none">K</kbd>
                </span>
              </button>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link to="/catalog" className="btn-primary group !px-5 !py-3 text-[14px] sm:!px-6">
                  {t('home.ctaPrimary')}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" />
                </Link>
                <Link to="/learn" className="btn-light-outline !px-5 !py-3 text-[14px] sm:!px-6">
                  <BookOpen className="h-4 w-4" />
                  {t('home.ctaSecondary')}
                </Link>
              </div>
            </div>

            <HeroVisual />
          </div>

          {/* stats strip */}
          <div className="relative grid grid-cols-2 border-t border-white/10 bg-[#081420]/40 sm:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={i}
                className={cn(
                  'group relative flex items-baseline gap-2.5 px-5 py-4 transition-colors duration-300 hover:bg-white/[0.035] sm:px-8 sm:py-5',
                  i < 3 && 'sm:border-r sm:border-white/10',
                  i % 2 === 0 && i < 3 && 'border-r border-white/10',
                  i < 2 && 'border-b border-white/10 sm:border-b-0',
                )}
              >
                <span className="font-display text-[1.75rem] font-bold leading-none text-paper-50 sm:text-[2rem]">
                  <CountUp value={s.value} pad={2} duration={900 + i * 120} />
                </span>
                <span className="text-[11px] leading-tight text-paper/50 sm:text-xs">{s.label}</span>
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-signal-light/80 transition-all duration-500 ease-expo group-hover:w-full" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section className="container-page pt-20 sm:pt-28">
        <Reveal>
          <SectionHeading eyebrow={t('home.methodEyebrow')} title={t('home.methodTitle')} />
        </Reveal>
        <Reveal delay={80} variant="scale">
          <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-ink/[0.09] bg-ink/[0.09] shadow-card sm:grid-cols-2 lg:grid-cols-4">
            {methods.map((m) => (
              <div key={m.num} className="group relative flex flex-col bg-paper-50 p-6 transition-colors duration-300 hover:bg-paper-25 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className={cn('inline-flex h-11 w-11 items-center justify-center rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-105', m.tone)}>
                    <m.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-ink/25">{m.num}</span>
                </div>
                <h3 className="mt-6 font-display text-[19px] font-bold leading-snug tracking-[-0.015em] text-ink">{m.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.75] text-ink/60">{m.text}</p>
                <span className={cn('mt-6 block h-[2px] w-8 rounded-full transition-all duration-500 ease-expo group-hover:w-16', m.accent)} aria-hidden="true" />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* FEATURED */}
      <section className="container-page pt-20 sm:pt-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow={t('home.featuredEyebrow')} title={t('home.featuredTitle')} className="!mb-0" />
            <Link to="/catalog" className="btn-outline btn-sm group mb-1">
              {t('common.viewAll')} <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {featured.map((c, i) =>
            c ? (
              <Reveal key={c.id} delay={(i % 3) * 80} className="h-full">
                <ComponentCard doc={c} />
              </Reveal>
            ) : null,
          )}
        </div>
      </section>

      {/* TRACKS */}
      <section className="container-page pt-20 sm:pt-28">
        <Reveal>
          <SectionHeading eyebrow={t('home.tracksEyebrow')} title={t('home.tracksTitle')} desc={t('home.tracksText')} />
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {TRACKS.map((tr, ti) => {
            const list = tr.key === 'analog' ? analogChapters : digitalChapters;
            return (
              <Reveal key={tr.key} delay={ti * 100} variant="scale" className="h-full">
                <Link
                  to={tr.to}
                  className={cn(
                    'group relative flex h-full flex-col overflow-hidden rounded-[1.9rem] border p-6 shadow-card transition-[transform,box-shadow,border-color] duration-500 ease-expo hover:-translate-y-1.5 hover:shadow-lift sm:p-8',
                    tr.card,
                  )}
                >
                  <span className={cn('absolute inset-x-0 top-0 h-1', tr.bar)} aria-hidden="true" />
                  <div className={cn('pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full blur-3xl transition-transform duration-700 ease-expo group-hover:scale-125', tr.glow)} aria-hidden="true" />
                  <span className="pointer-events-none absolute -bottom-12 right-2 select-none font-display text-[11rem] font-bold leading-none tracking-tighter text-ink/[0.045]" aria-hidden="true">
                    {tr.letter}
                  </span>
                  <svg className={cn('pointer-events-none absolute right-6 top-20 hidden h-20 w-44 opacity-30 transition-opacity duration-500 group-hover:opacity-60 sm:block', tr.wave)} viewBox="0 0 176 80" fill="none" aria-hidden="true">
                    {tr.key === 'analog' ? (
                      <path d="M2 40 C 16 8, 28 8, 42 40 S 68 72, 82 40 S 108 8, 122 40 S 148 72, 162 40 S 172 28, 176 34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    ) : (
                      <path d="M2 58 H26 V22 H54 V58 H82 V22 H110 V58 H138 V22 H166 V58 H174" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                    )}
                  </svg>

                  <div className="relative flex items-center justify-between gap-3">
                    <span className={cn('inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em]', tr.kicker)}>
                      <span className={cn('h-1.5 w-1.5 rounded-full', tr.dot, tr.key === 'analog' && 'shadow-[0_0_6px_rgba(11,125,121,0.7)]', tr.key === 'digital' && 'shadow-[0_0_6px_rgba(61,91,217,0.7)]')} aria-hidden="true" />
                      {tr.label} · {list.length} {t('common.chapters')}
                    </span>
                    <span className={cn('inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-expo group-hover:rotate-45', tr.iconBox)}>
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="relative mt-6 font-display text-[1.8rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[2.1rem]">
                    {t(tr.titleKey)}
                  </h3>
                  <p className="relative mt-2.5 max-w-md text-pretty text-sm leading-[1.75] text-ink/60">{t(tr.descKey)}</p>

                  <div className="relative mt-6 flex flex-wrap gap-1.5">
                    {list.slice(0, 6).map((ch) => (
                      <span key={ch.id} className={cn('inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition-colors', tr.chip)}>
                        <span className="font-mono text-[10px] font-bold opacity-70">{String(ch.number).padStart(2, '0')}</span>
                        {pick(ch.title)}
                      </span>
                    ))}
                    {list.length > 6 && (
                      <span className="rounded-full px-2 py-1 font-mono text-[11px] font-semibold text-ink/40">+{list.length - 6}</span>
                    )}
                  </div>

                  <div className={cn('relative mt-auto flex items-center gap-1.5 pt-7 text-sm font-semibold', tr.cta)}>
                    {t('common.startLearning')}
                    <ChevronRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* PROGRESS + CTA */}
      <section className="container-page pt-20 sm:pt-28">
        <Reveal variant="scale">
          <div className="blueprint relative overflow-hidden rounded-[1.9rem] px-6 py-9 text-paper-50 shadow-bezel ring-1 ring-ink/10 sm:rounded-[2.2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full bg-signal/25 blur-3xl" aria-hidden="true" />
            <div className="reg-marks pointer-events-none absolute inset-0 hidden text-paper sm:block" aria-hidden="true" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
              <div>
                <span className="eyebrow-light">
                  <Sparkles className="h-3.5 w-3.5 text-signal-light" /> {t('home.progressTitle')}
                </span>
                <h2 className="mt-4 max-w-lg text-balance font-display text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[2.7rem]">
                  {t('home.ctaBannerTitle')}
                </h2>
                <p className="mt-3.5 max-w-md text-pretty text-sm leading-[1.8] text-paper/60">{t('home.ctaBannerText')}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to={`/component/${nextComponent.id}`} className="btn-primary group">
                    {learnedCount > 0 ? pick(nextComponent.name) : t('common.startLearning')}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" />
                  </Link>
                  <Link to="/catalog" className="btn-light-outline">{t('common.explore')}</Link>
                </div>
              </div>

              {/* progress instrument */}
              <div className="relative rounded-2xl border border-white/[0.12] bg-white/[0.06] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-paper/40">P-01 · {String(learnedPct).padStart(2, '0')}%</span>
                  <span className="flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-current-light">
                    <span className="h-1.5 w-1.5 rounded-full bg-current-light animate-pulse-soft" /> live
                  </span>
                </div>
                {learnedCount === 0 && !acc.pct ? (
                  <p className="mb-4 text-[13px] leading-relaxed text-paper/65">{t('home.progressEmpty')}</p>
                ) : null}
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/[0.08] bg-black/15 px-3.5 py-3">
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-paper/45">{t('home.progressLearned')}</div>
                    <div className="mt-1.5 font-display text-[2rem] font-bold leading-none">
                      <CountUp value={learnedCount} pad={1} duration={900} />
                      <span className="text-base font-medium text-paper/40"> / {components.length}</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-black/15 px-3.5 py-3">
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-paper/45">{t('home.progressQuiz')}</div>
                    <div className="mt-1.5 font-display text-[2rem] font-bold leading-none">
                      {acc.pct === null ? '—' : `${acc.pct}%`}
                    </div>
                  </div>
                </div>
                <div className="mt-5">
                  <div className="relative h-2.5 overflow-hidden rounded-full bg-white/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)]">
                    <div
                      className="relative h-full rounded-full bg-gradient-to-r from-signal to-volt transition-[width] duration-700 ease-expo"
                      style={{ width: `${learnedPct}%` }}
                    >
                      <span className="absolute inset-0 rounded-full bg-[linear-gradient(110deg,transparent_20%,rgba(255,255,255,0.45)_45%,transparent_70%)] bg-[length:200%_100%] animate-sweep" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="ruler ruler-light mt-1.5 opacity-40" aria-hidden="true" />
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-paper/45">
                    <span className="font-mono tabular-nums">{learnedPct}%</span>
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3 w-3 text-current-light" /> {t('common.bookmarked')} {progress.bookmarked.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
