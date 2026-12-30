import { useRef, useState, type ComponentType, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Binary,
  BookOpen,
  CheckCircle2,
  Grid3x3,
  ListChecks,
  Sparkles,
  Waves,
} from 'lucide-react';
import { useL, useLang } from '../i18n/LanguageContext';
import { cn } from '../lib/utils';
import ConvertLab from '../components/basics/ConvertLab';
import KmapStudio from '../components/basics/KmapStudio';
import FunctionLab from '../components/basics/FunctionLab';
import WaveSpectrumLab from '../components/basics/WaveSpectrumLab';

type TabId = 'convert' | 'kmap' | 'function' | 'wave';

interface TabDef {
  id: TabId;
  titleKey: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  tag: [string, string, string, string];
  badge: string;
  activeBadge: string;
  dot: string;
}

const TABS: TabDef[] = [
  {
    id: 'convert',
    titleKey: 'basics.tabConvert',
    icon: Binary,
    tag: ['0–255 · 进制与编码', '0–255 · bases & codes', '0–255・基数と符号', '0–255 · 진법과 코드'],
    badge: 'border-logic/25 bg-logic-soft text-logic-dark',
    activeBadge: 'border-white/15 bg-logic text-white',
    dot: 'bg-logic',
  },
  {
    id: 'kmap',
    titleKey: 'basics.tabKmap',
    icon: Grid3x3,
    tag: ['3 / 4 变量 · 自动化简', '3 / 4 vars · exact SOP', '3 / 4 変数・自動簡略化', '3 / 4변수 · 자동 간략화'],
    badge: 'border-signal/25 bg-signal-soft text-signal-dark',
    activeBadge: 'border-white/15 bg-signal text-white',
    dot: 'bg-signal',
  },
  {
    id: 'function',
    titleKey: 'basics.tabFunctions',
    icon: ListChecks,
    tag: ['真值表 · Σm / ΠM', 'Truth table · Σm / ΠM', '真理値表・Σm / ΠM', '진리표 · Σm / ΠM'],
    badge: 'border-current/25 bg-current-soft text-current-dark',
    activeBadge: 'border-white/15 bg-current text-white',
    dot: 'bg-current',
  },
  {
    id: 'wave',
    titleKey: 'basics.tabWaveform',
    icon: Waves,
    tag: ['傅里叶 · 谐波合成', 'Fourier · harmonics', 'フーリエ・高調波合成', '푸리에 · 고조파 합성'],
    badge: 'border-volt/35 bg-volt-soft text-volt-dark',
    activeBadge: 'border-white/15 bg-volt text-ink',
    dot: 'bg-volt',
  },
];

function HeroArt() {
  return (
    <div className="relative mx-auto hidden h-[312px] w-full max-w-[480px] lg:block" aria-hidden="true">
      {/* soft halo */}
      <div className="absolute left-1/2 top-1/2 h-56 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal/15 blur-3xl" />
      <div className="absolute right-0 top-10 h-44 w-44 rounded-full bg-current/15 blur-3xl" />

      {/* Waveform board */}
      <div className="absolute right-0 top-0 w-[82%] rotate-[1.5deg] overflow-hidden rounded-3xl border border-white/10 bg-ink p-4 shadow-bezel ring-1 ring-ink/10">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-paper/45">01 · f(t)</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            <span className="h-1.5 w-1.5 rounded-full bg-volt/80" />
            <span className="h-1.5 w-1.5 rounded-full bg-current-light/80" />
          </span>
        </div>
        <div className="relative mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[#07131d]">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(120,180,205,.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,180,205,.14) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />
          <svg viewBox="0 0 320 130" className="relative block h-auto w-full">
            <line x1="0" y1="62" x2="320" y2="62" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 4" />
            <path
              d="M8 96 H44 V34 H82 V96 H120 V34 H158 V96 H196 V34 H234 V96 H272 V34 H312"
              fill="none"
              stroke="#ee5b2b"
              strokeWidth="2.6"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M8 44 C 24 12, 44 12, 60 44 S 96 76, 112 44 S 148 12, 164 44 S 200 76, 216 44 S 252 12, 268 44 S 302 70, 312 48"
              fill="none"
              stroke="#16a39d"
              strokeWidth="2"
              strokeDasharray="4 5"
              opacity="0.8"
            />
            {[16, 8, 11, 5, 8, 3, 5, 2].map((h, i) => (
              <rect
                key={i}
                x={252 + i * 8}
                y={112 - h}
                width={4}
                height={h}
                rx={1.5}
                fill="#f6c453"
                opacity={0.85}
              />
            ))}
          </svg>
        </div>
        <div className="ruler ruler-light mt-2.5 opacity-30" aria-hidden="true" />
        <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px] font-semibold">
          {['0 1 0 1 0 1 0 1', 'Σm(0,1,2,5,6,7)', 'A·D → cₙ'].map((s) => (
            <span
              key={s}
              className="truncate rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1.5 text-center text-paper/70"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Mini K-map card */}
      <div className="absolute bottom-2 left-0 w-[44%] -rotate-[3deg] rounded-2xl border border-ink/10 bg-paper-50 p-3 shadow-lift">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[8.5px] font-bold uppercase tracking-[0.18em] text-ink/45">K-map</span>
          <span className="rounded-full bg-signal px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">SOP</span>
        </div>
        <svg viewBox="0 0 120 108" className="mt-1.5 h-auto w-full">
          <text x="10" y="12" fontSize="8" fill="rgba(12,26,38,0.4)" fontFamily="'JetBrains Mono Variable', monospace">
            A\B
          </text>
          <text x="45" y="12" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
            0
          </text>
          <text x="83" y="12" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
            1
          </text>
          <text x="18" y="38" textAnchor="end" fontSize="8.5" fontWeight="700" fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
            0
          </text>
          <text x="18" y="76" textAnchor="end" fontSize="8.5" fontWeight="700" fill="rgba(12,26,38,0.55)" fontFamily="'JetBrains Mono Variable', monospace">
            1
          </text>
          {[
            { x: 26, y: 16, v: '1', fill: '#e7ecfe', ink: '#243a9e' },
            { x: 64, y: 16, v: '1', fill: '#e7ecfe', ink: '#243a9e' },
            { x: 26, y: 54, v: '1', fill: '#e7ecfe', ink: '#243a9e' },
            { x: 64, y: 54, v: 'X', fill: '#fdf3d8', ink: '#9a6708' },
          ].map((cell) => (
            <g key={`${cell.x}-${cell.y}`}>
              <rect x={cell.x} y={cell.y} width={38} height={38} fill={cell.fill} stroke="rgba(12,26,38,0.13)" />
              <text
                x={cell.x + 19}
                y={cell.y + 26}
                textAnchor="middle"
                fontSize="16"
                fontWeight="700"
                fill={cell.ink}
                fontFamily="'JetBrains Mono Variable', monospace"
              >
                {cell.v}
              </text>
            </g>
          ))}
          <rect x="31" y="21" width="66" height="28" rx="9" fill="#ee5b2b" fillOpacity="0.12" stroke="#ee5b2b" strokeWidth="2.2" />
          <rect x="31" y="21" width="28" height="66" rx="9" fill="#0b7d79" fillOpacity="0.1" stroke="#0b7d79" strokeWidth="2.2" />
          <rect x="26" y="16" width="76" height="76" rx="4" fill="none" stroke="rgba(12,26,38,0.28)" strokeWidth="1.1" />
        </svg>
      </div>

      {/* Floating code chip */}
      <div className="absolute bottom-3 right-0 rotate-[2deg] rounded-2xl border border-ink/10 bg-white/90 px-3.5 py-2.5 shadow-card backdrop-blur">
        <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/40">0100 0010</div>
        <div className="mt-0.5 font-mono text-[15px] font-bold text-ink">
          42 <span className="text-ink/30">→</span> <span className="text-signal-dark">2A</span>
          <span className="text-[10px] font-semibold text-ink/40">₁₆</span>
        </div>
      </div>
    </div>
  );
}

export default function BasicsPage() {
  const { t } = useLang();
  const L = useL();
  const [tab, setTab] = useState<TabId>('convert');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (e.key === 'ArrowRight') next = (index + 1) % TABS.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TABS.length - 1;
    if (next >= 0) {
      e.preventDefault();
      setTab(TABS[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  const highlights: { label: string; dot: string }[] = [
    { label: L('4 个即点即算的小工具', '4 hands-on tools', '4 つのツール', '4가지 도구'), dot: 'bg-signal' },
    { label: L('改一个数，结果立刻刷新', 'Change a value, see it at once', '値を変えれば即反映', '값을 바꾸면 즉시 반영'), dot: 'bg-current' },
    { label: L('每个工具都带考场提示', 'An exam tip inside every tool', '各ツールに試験のポイント', '도구마다 시험 포인트'), dot: 'bg-logic' },
  ];

  return (
    <div className="pb-16 sm:pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink/[0.08]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="paper-grid absolute inset-0 opacity-60" />
          <div className="absolute -left-24 top-[-7rem] h-80 w-80 rounded-full bg-signal/10 blur-3xl" />
          <div className="absolute right-[6%] top-8 h-80 w-80 rounded-full bg-current/10 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" />
        </div>
        <div className="ruler pointer-events-none absolute inset-x-0 bottom-0 opacity-30" aria-hidden="true" />

        <div className="container-page relative grid items-center gap-8 pb-12 pt-10 sm:pb-14 sm:pt-12 lg:grid-cols-[1.12fr_0.88fr] lg:pb-16 lg:pt-16">
          <div className="min-w-0">
            <span className="eyebrow">
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping-soft rounded-full bg-signal" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
              </span>
              {t('basics.eyebrow')}
              <span className="h-px w-8 bg-ink/15" aria-hidden="true" />
            </span>
            <h1 className="mt-5 max-w-3xl text-balance font-display text-[2.15rem] font-bold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.75rem] xl:text-[3.3rem]">
              {t('basics.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-[14.5px] leading-[1.8] text-ink/65 sm:text-base">
              {t('basics.subtitle')}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {highlights.map((h) => (
                <span
                  key={h.label}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper-50/80 px-3.5 py-1.5 text-[12px] font-semibold text-ink/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(12,26,38,0.04)] backdrop-blur-sm"
                >
                  <span className={cn('h-1.5 w-1.5 rounded-full', h.dot)} aria-hidden="true" />
                  {h.label}
                </span>
              ))}
            </div>
          </div>

          <HeroArt />
        </div>
      </section>

      {/* Tabs + tools */}
      <div className="container-page relative pt-9 sm:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <span className="eyebrow">
              <span className="h-px w-5 bg-current opacity-60" />
              {L('工具箱 · Workbench', 'Workbench', 'ワークベンチ', '작업대')}
            </span>
            <h2 className="mt-2.5 text-balance font-display text-[1.6rem] font-bold tracking-[-0.025em] text-ink sm:text-[2rem]">
              {L('选一个工具，马上动手', 'Pick a tool and start exploring', 'ツールを選んで、すぐに試そう', '도구를 골라 바로 시작하세요')}
            </h2>
          </div>
          <span className="max-w-xs text-[11.5px] leading-relaxed text-ink/45 sm:text-right">
            {L('切换标签时，各工具里的设置会保留。', 'Your settings stay put while you switch tabs.', 'タブを切り替えても各ツールの設定は保持されます。', '탭을 바꿔도 각 도구의 설정은 유지됩니다.')}
          </span>
        </div>

        <div className="mt-5 rounded-[1.75rem] border border-ink/[0.09] bg-paper-50/70 p-2 shadow-card backdrop-blur-sm sm:p-2.5">
          <div
            role="tablist"
            aria-label={L('数制工坊工具', 'Logic Lab tools', '論理ラボのツール', '논리 랩 도구')}
            className="grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-4"
          >
            {TABS.map((def, index) => {
              const Icon = def.icon;
              const active = tab === def.id;
              return (
                <button
                  key={def.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`basics-tab-${def.id}`}
                  aria-selected={active}
                  aria-controls={`basics-panel-${def.id}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setTab(def.id)}
                  onKeyDown={(e) => onTabKeyDown(e, index)}
                  className={cn(
                    'group relative flex min-h-[64px] items-center gap-2.5 overflow-hidden rounded-2xl border px-2.5 py-3 text-left transition-all duration-300 ease-expo active:scale-[0.99] sm:min-h-[68px] sm:gap-3 sm:px-4 sm:py-3.5',
                    active
                      ? '-translate-y-0.5 border-ink bg-ink text-paper-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_20px_34px_-22px_rgba(12,26,38,0.9)]'
                      : 'border-ink/[0.08] bg-paper-25 text-ink/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(12,26,38,0.04)] hover:-translate-y-0.5 hover:border-ink/20 hover:bg-white hover:text-ink hover:shadow-card',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute -right-1 -top-3 select-none font-display text-[54px] font-bold leading-none tracking-tighter transition-colors',
                      active ? 'text-white/[0.07]' : 'text-ink/[0.045] group-hover:text-ink/[0.07]',
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={cn(
                      'relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform duration-500 ease-spring group-hover:-rotate-3 sm:h-11 sm:w-11',
                      active ? def.activeBadge : def.badge,
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className={cn('flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em]', active ? 'text-paper/55' : 'text-ink/40')}>
                      <span className={cn('h-1 w-1 shrink-0 rounded-full', active ? 'bg-signal-light' : def.dot)} aria-hidden="true" />
                      <span className="sm:hidden">0{index + 1}</span>
                      <span className="hidden truncate sm:inline">0{index + 1} · {L(def.tag[0], def.tag[1], def.tag[2], def.tag[3])}</span>
                    </span>
                    <span className="mt-1 block font-display text-[13px] font-bold leading-[1.25] tracking-[-0.01em] sm:truncate sm:text-[15.5px]">
                      {t(def.titleKey)}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-[3px] origin-left transition-transform duration-500 ease-expo',
                      active ? cn('scale-x-100', def.dot) : 'scale-x-0 group-hover:scale-x-50',
                      !active && def.dot,
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 sm:mt-8">
          <div
            role="tabpanel"
            id="basics-panel-convert"
            aria-labelledby="basics-tab-convert"
            hidden={tab !== 'convert'}
            className="animate-rise"
          >
            <ConvertLab />
          </div>
          <div
            role="tabpanel"
            id="basics-panel-kmap"
            aria-labelledby="basics-tab-kmap"
            hidden={tab !== 'kmap'}
            className="animate-rise"
          >
            <KmapStudio />
          </div>
          <div
            role="tabpanel"
            id="basics-panel-function"
            aria-labelledby="basics-tab-function"
            hidden={tab !== 'function'}
            className="animate-rise"
          >
            <FunctionLab />
          </div>
          <div
            role="tabpanel"
            id="basics-panel-wave"
            aria-labelledby="basics-tab-wave"
            hidden={tab !== 'wave'}
            className="animate-rise"
          >
            <WaveSpectrumLab />
          </div>
        </div>

        {/* Next-step callout */}
        <section className="relative mt-12 overflow-hidden rounded-[1.9rem] border border-white/10 bg-ink text-paper-50 shadow-bezel ring-1 ring-ink/10 sm:mt-16 sm:rounded-[2.2rem]">
          <div className="blueprint pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" aria-hidden="true" />
          <div className="reg-marks pointer-events-none absolute inset-0 hidden text-paper sm:block" aria-hidden="true" />
          <div className="relative flex flex-col gap-7 px-5 py-7 sm:px-9 sm:py-9 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-11">
            <div className="max-w-2xl">
              <span className="eyebrow-light">
                <Sparkles className="h-3.5 w-3.5 text-signal-light" aria-hidden="true" />
                {L('下一步 · Keep going', 'Next step', '次のステップ', '다음 단계')}
              </span>
              <h2 className="mt-3 text-balance font-display text-[1.65rem] font-bold leading-[1.12] tracking-[-0.025em] sm:text-[2rem]">
                {L(
                  '把这四个工具带进组合逻辑与触发器',
                  'Carry these four tools into combinational logic and flip-flops',
                  'この 4 つのツールを組合せ論理とフリップフロップへ',
                  '이 네 가지 도구를 조합 논리와 플립플롭으로 이어 가세요',
                )}
              </h2>
              <p className="mt-2 text-pretty text-[13.5px] leading-relaxed text-paper/65">
                {L(
                  '会读真值表、会画卡诺图、会数最小项，之后学编码器、译码器、加法器和时序电路时，你会发现它们都在反复使用同一套语言。',
                  'Once you can read a truth table, draw a K-map, and list minterms, encoders, decoders, adders, and sequential circuits all start to feel like the same language.',
                  '真理値表を読み、カルノー図を描き、最小項を並べられるようになると、エンコーダ・デコーダ・加算器・順序回路がすべて同じ言葉で語られていると気づきます。',
                  '진리표를 읽고, 카르노 맵을 그리고, 최소항을 나열할 수 있게 되면 인코더, 디코더, 가산기, 순차 회로가 모두 같은 언어로 말하고 있음을 알게 됩니다.',
                )}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link to="/learn" className="btn-primary group">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                {L('沿课程地图学习', 'Follow the curriculum', 'カリキュラムに沿って学ぶ', '커리큘럼 따라 학습')}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-expo group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link to="/catalog" className="btn-light-outline">
                {L('浏览逻辑器件', 'Browse logic parts', '論理素子を見る', '논리 부품 보기')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
