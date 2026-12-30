import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, ArrowUpFromLine, MemoryStick, RefreshCw, RotateCcw } from 'lucide-react';
import type { LabProps } from './types';
import { BitButton, LabFrame, Readout, Segmented, Slider, Toggle } from '../components/lab/ui';
import { useL } from '../i18n/LanguageContext';
import { cn, toBits } from '../lib/utils';

/* ------------------------------------------------------------------ */
/* MemoryLab — ROM / SRAM / DRAM explorer with a unified 4×4 bit array */
/* ------------------------------------------------------------------ */

type Tab = 'rom' | 'sram' | 'dram';
type RomPreset = 'square' | 'times5' | 'custom';

const INK = '#0c1a26';
const WIRE = '#233746';
const SIG = '#ee5b2b';
const TEAL = '#0b7d79';
const LOGIC = '#3d5bd9';
const PAPER = '#fffdf8';

/** DRAM sense threshold: below this fraction of full charge a cell reads 0. */
const SENSE = 0.5;
/** Simulated charge half-life (seconds) — real DRAM refreshes in milliseconds. */
const DRAM_HALF_LIFE = 8;
/** Auto-refresh period in the simulation (seconds). */
const AUTO_REFRESH = 3;

const ROM_PRESETS: Record<'square' | 'times5', number[]> = {
  square: [0, 1, 4, 9],
  times5: [0, 5, 10, 15],
};
const SRAM_INIT = [0b1010, 0b0110, 0b1100, 0b0011];
const DRAM_INIT = [0b1011, 0b0101, 0b1110, 0b0001];

const bitsOfWord = (w: number): boolean[] => [3, 2, 1, 0].map((i) => Boolean((w >> i) & 1));
const bitsOfWords = (ws: number[]): boolean[] => ws.flatMap((w) => bitsOfWord(w));
const valOfBits = (bs: boolean[]): number => bs.reduce((a, b) => (a << 1) | (b ? 1 : 0), 0);
const bitsToStr = (bs: boolean[]): string => bs.map((b) => (b ? '1' : '0')).join('');
const chargesOfWords = (ws: number[]): number[] => bitsOfWords(ws).map((b) => (b ? 1 : 0));

function fmtBytesHuman(bytes: number): string {
  if (Number.isInteger(bytes) && bytes >= 1024 * 1024) return `${Number((bytes / (1024 * 1024)).toPrecision(4))} MiB`;
  if (Number.isInteger(bytes) && bytes >= 1024) return `${Number((bytes / 1024).toPrecision(4))} KiB`;
  return `${Number(bytes.toFixed(2)).toLocaleString()} B`;
}

/* ----------------------------- 6T cell SVG ----------------------------- */

function SramCellSvg() {
  const L = useL();
  return (
    <svg viewBox="0 0 300 200" className="h-auto w-full" role="img" aria-label="6T SRAM cell">
      <rect x="0" y="0" width="300" height="200" rx="14" fill={PAPER} />
      {/* cell boundary */}
      <rect x="40" y="22" width="220" height="138" rx="14" fill="none" stroke="rgba(12,26,38,0.18)" strokeWidth="1.4" strokeDasharray="5 5" />
      <text x="52" y="36" fontSize="7" fontWeight={700} fill="#69879d" fontFamily="'JetBrains Mono Variable', monospace" letterSpacing="0.1em">
        6T CELL
      </text>
      {/* bit lines */}
      <line x1="20" y1="18" x2="20" y2="180" stroke={LOGIC} strokeWidth="2" />
      <line x1="280" y1="18" x2="280" y2="180" stroke={LOGIC} strokeWidth="2" />
      <text x="20" y="193" textAnchor="middle" fontSize="8" fontWeight={700} fill="#273b9e" fontFamily="'JetBrains Mono Variable', monospace">
        BL
      </text>
      <text x="280" y="193" textAnchor="middle" fontSize="8" fontWeight={700} fill="#273b9e" fontFamily="'JetBrains Mono Variable', monospace">
        BL̄
      </text>
      {/* word line */}
      <line x1="46" y1="48" x2="254" y2="48" stroke={SIG} strokeWidth="2" />
      <text x="254" y="42" textAnchor="end" fontSize="7" fontWeight={700} fill="#c84016" fontFamily="'JetBrains Mono Variable', monospace">
        WL
      </text>
      {/* access transistors M5 / M6 */}
      <circle cx="60" cy="48" r="2.6" fill={SIG} />
      <line x1="60" y1="48" x2="60" y2="60" stroke={SIG} strokeWidth="1.8" />
      <rect x="44" y="60" width="34" height="26" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <text x="61" y="76" textAnchor="middle" fontSize="8" fontWeight={700} fill={INK} fontFamily="'JetBrains Mono Variable', monospace">
        M5
      </text>
      <line x1="20" y1="73" x2="44" y2="73" stroke={LOGIC} strokeWidth="1.8" />
      <line x1="78" y1="73" x2="94" y2="73" stroke={INK} strokeWidth="1.6" />
      <circle cx="94" cy="73" r="2.4" fill={LOGIC} />
      <text x="98" y="69" fontSize="7.5" fontWeight={700} fill="#273b9e" fontFamily="'JetBrains Mono Variable', monospace">
        Q
      </text>

      <circle cx="240" cy="48" r="2.6" fill={SIG} />
      <line x1="240" y1="48" x2="240" y2="60" stroke={SIG} strokeWidth="1.8" />
      <rect x="222" y="60" width="34" height="26" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
      <text x="239" y="76" textAnchor="middle" fontSize="8" fontWeight={700} fill={INK} fontFamily="'JetBrains Mono Variable', monospace">
        M6
      </text>
      <line x1="256" y1="73" x2="280" y2="73" stroke={LOGIC} strokeWidth="1.8" />
      <line x1="222" y1="73" x2="206" y2="73" stroke={INK} strokeWidth="1.6" />
      <circle cx="206" cy="73" r="2.4" fill={TEAL} />
      <text x="202" y="69" textAnchor="end" fontSize="7.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
        Q̄
      </text>

      {/* inverter 1 (left, points right) */}
      <path d="M100,100 L100,138 L128,119 Z" fill="#eef2fd" stroke={LOGIC} strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="132" cy="119" r="3.4" fill="#ffffff" stroke={LOGIC} strokeWidth="1.6" />
      <text x="108" y="123" textAnchor="middle" fontSize="8" fontWeight={700} fill="#273b9e" fontFamily="'JetBrains Mono Variable', monospace">
        I1
      </text>
      {/* inverter 2 (right, points left) */}
      <path d="M200,100 L200,138 L172,119 Z" fill="#eef2fd" stroke={LOGIC} strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="168" cy="119" r="3.4" fill="#ffffff" stroke={LOGIC} strokeWidth="1.6" />
      <text x="192" y="123" textAnchor="middle" fontSize="8" fontWeight={700} fill="#273b9e" fontFamily="'JetBrains Mono Variable', monospace">
        I2
      </text>

      {/* cross-coupling: Q → I2 input (top), Q̄ → I1 input (bottom) */}
      <path d="M136,119 H144 V88 H238 V119 H200" fill="none" stroke={TEAL} strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="144" cy="119" r="2.6" fill={TEAL} />
      <text x="149" y="112" fontSize="7.5" fontWeight={700} fill="#075b58" fontFamily="'JetBrains Mono Variable', monospace">
        Q
      </text>
      <path d="M164,119 H156 V150 H66 V119 H100" fill="none" stroke={LOGIC} strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="156" cy="119" r="2.6" fill={LOGIC} />
      <text x="151" y="112" textAnchor="end" fontSize="7.5" fontWeight={700} fill="#273b9e" fontFamily="'JetBrains Mono Variable', monospace">
        Q̄
      </text>

      <text x="150" y="14" textAnchor="middle" fontSize="6.5" fill="#69879d" fontFamily="'JetBrains Mono Variable', monospace">
        {L('2 个交叉耦合反相器（4 管）+ 2 个访问管', '2 cross-coupled inverters (4T) + 2 access FETs', '逆相関インバータ 2 個（4 管）+ アクセス FET 2 個', '교차 결합 인버터 2개(4소자) + 액세스 FET 2개')}
      </text>
    </svg>
  );
}

/* ----------------------------- main lab ----------------------------- */

export function MemoryLab(_props: LabProps) {
  const L = useL();
  const [tab, setTab] = useState<Tab>('rom');
  const [addr, setAddr] = useState(0);
  const [bus, setBus] = useState<boolean[]>(() => bitsOfWord(ROM_PRESETS.square[0]));
  const [lastOp, setLastOp] = useState<{ type: 'read' | 'write' | 'refresh'; addr?: number; bits?: boolean[] } | null>(null);

  // memories
  const [romPreset, setRomPreset] = useState<RomPreset>('square');
  const [romBits, setRomBits] = useState<boolean[]>(() => bitsOfWords(ROM_PRESETS.square));
  const [sramBits, setSramBits] = useState<boolean[]>(() => bitsOfWords(SRAM_INIT));
  const [dram, setDram] = useState(() => ({
    q: chargesOfWords(DRAM_INIT),
    since: 0,
    refreshes: 0,
    lost: 0,
  }));
  const [dramAuto, setDramAuto] = useState(true);
  const autoRef = useRef(dramAuto);
  autoRef.current = dramAuto;

  // capacity calculator
  const [n, setN] = useState(10);
  const [m, setM] = useState(8);

  /** Sense one bit from the given memory. */
  const bitAt = (t: Tab, r: number, c: number, q: number[] = dram.q): boolean => {
    const i = r * 4 + c;
    if (t === 'rom') return romBits[i];
    if (t === 'sram') return sramBits[i];
    return q[i] > SENSE;
  };
  const rowBits = (r: number, t: Tab = tab, q: number[] = dram.q): boolean[] => [0, 1, 2, 3].map((c) => bitAt(t, r, c, q));

  // reload the data bus whenever the memory type changes
  useEffect(() => {
    setBus(rowBits(addr, tab));
    setLastOp(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  // DRAM charge decay + auto refresh
  useEffect(() => {
    if (tab !== 'dram') return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min(0.4, (now - last) / 1000);
      last = now;
      setDram((prev) => {
        let newlyLost = 0;
        let q = prev.q.map((v) => {
          const nq = v * Math.pow(0.5, dt / DRAM_HALF_LIFE);
          if (v > SENSE && nq <= SENSE) newlyLost += 1;
          return nq;
        });
        let since = prev.since + dt;
        let refreshes = prev.refreshes;
        if (autoRef.current && since >= AUTO_REFRESH) {
          q = q.map((v) => (v > SENSE ? 1 : 0));
          since = 0;
          refreshes += 1;
        }
        return { q, since, refreshes, lost: prev.lost + newlyLost };
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [tab]);

  /* ----------------------------- actions ----------------------------- */

  const selectAddr = (r: number) => {
    setAddr(r);
    setBus(rowBits(r));
    setLastOp(null);
  };

  const toggleBus = (i: number) => {
    setBus((prev) => prev.map((b, j) => (j === i ? !b : b)));
    setLastOp(null);
  };

  const doRead = () => {
    const w = rowBits(addr);
    setBus(w);
    setLastOp({ type: 'read', addr, bits: w });
  };

  const doWrite = () => {
    if (tab === 'rom') return;
    const w = [...bus];
    if (tab === 'sram') {
      setSramBits((prev) => {
        const next = [...prev];
        for (let c = 0; c < 4; c++) next[addr * 4 + c] = w[c];
        return next;
      });
    } else {
      setDram((prev) => {
        const q = [...prev.q];
        for (let c = 0; c < 4; c++) q[addr * 4 + c] = w[c] ? 1 : 0;
        return { ...prev, q };
      });
    }
    setLastOp({ type: 'write', addr, bits: w });
  };

  const clickRomCell = (r: number, c: number) => {
    if (tab !== 'rom') return;
    const next = [...romBits];
    next[r * 4 + c] = !next[r * 4 + c];
    setRomBits(next);
    setRomPreset('custom');
    setAddr(r);
    setBus(next.slice(r * 4, r * 4 + 4));
    setLastOp(null);
  };

  const pickRomPreset = (id: string) => {
    if (id !== 'square' && id !== 'times5') return;
    setRomPreset(id);
    setRomBits(bitsOfWords(ROM_PRESETS[id]));
    setBus(bitsOfWord(ROM_PRESETS[id][addr]));
    setLastOp(null);
  };

  const refreshDram = () => {
    setDram((prev) => ({
      ...prev,
      q: prev.q.map((v) => (v > SENSE ? 1 : 0)),
      since: 0,
      refreshes: prev.refreshes + 1,
    }));
    setLastOp({ type: 'refresh' });
  };

  const onAutoRefresh = (next: boolean) => {
    setDramAuto(next);
    if (next) refreshDram();
  };

  const reset = () => {
    setAddr(0);
    setRomPreset('square');
    setRomBits(bitsOfWords(ROM_PRESETS.square));
    setSramBits(bitsOfWords(SRAM_INIT));
    setDram({ q: chargesOfWords(DRAM_INIT), since: 0, refreshes: 0, lost: 0 });
    setDramAuto(true);
    setBus(readRowForReset(tab));
    setLastOp(null);
    setN(10);
    setM(8);
  };

  function readRowForReset(t: Tab): boolean[] {
    if (t === 'rom') return bitsOfWord(ROM_PRESETS.square[0]);
    if (t === 'sram') return bitsOfWord(SRAM_INIT[0]);
    return bitsOfWord(DRAM_INIT[0]);
  }

  /* ----------------------------- derived ----------------------------- */

  const words = 2 ** n;
  const bitsTotal = words * m;
  const bytesTotal = bitsTotal / 8;
  const bytesLabel = Number.isInteger(bytesTotal) ? bytesTotal.toLocaleString() : String(Number(bytesTotal.toFixed(2)));
  const bytesHint =
    Number.isInteger(bytesTotal) && bytesTotal >= 1024
      ? `= ${fmtBytesHuman(bytesTotal)}`
      : Number.isInteger(bytesTotal)
        ? 'bits ÷ 8'
        : L(
            `不足 1 字节：按整字节向上取整为 ${Math.ceil(bytesTotal)} B`,
            `fraction of a byte: rounds up to ${Math.ceil(bytesTotal)} B`,
            `1 バイト未満：切り上げて ${Math.ceil(bytesTotal)} B`,
            `1바이트 미만: 올림하면 ${Math.ceil(bytesTotal)} B`,
          );

  const selectedRowVal = valOfBits(rowBits(addr));
  const busVal = valOfBits(bus);

  // DRAM live stats
  let minLoss: number | null = null;
  for (const v of dram.q) {
    if (v > SENSE) {
      const tLoss = DRAM_HALF_LIFE * Math.log2(v / SENSE);
      if (minLoss === null || tLoss < minLoss) minLoss = tLoss;
    }
  }
  const dramRemaining = Math.max(0, AUTO_REFRESH - dram.since);
  const chargedCount = dram.q.filter((v) => v > SENSE).length;

  /* ----------------------------- render ----------------------------- */

  const tabMeta: Record<Tab, { label: string; chip: string; chipTone: string }> = {
    rom: { label: 'ROM', chip: L('只读 · 非易失', 'read-only · non-volatile', '読出し専用 · 不揮発', '읽기 전용 · 비휘발'), chipTone: 'bg-[#fdf1d7] text-[#98600b]' },
    sram: { label: 'SRAM', chip: L('可读写 · 易失 · 6T', 'read/write · volatile · 6T', '読書き可 · 揮発性 · 6T', '읽기/쓰기 · 휘발성 · 6T'), chipTone: 'bg-logic-soft text-logic-dark' },
    dram: { label: 'DRAM', chip: L('可读写 · 易失 · 需刷新', 'read/write · volatile · refresh', '読書き可 · 揮発性 · リフレッシュ要', '읽기/쓰기 · 휘발성 · 리프레시 필요'), chipTone: 'bg-[#d9f0ee] text-[#075b58]' },
  };

  const tabs: { value: Tab; label: string }[] = [
    { value: 'rom', label: L('ROM 只读存储器', 'ROM', 'ROM（読出し専用）', 'ROM (읽기 전용)') },
    { value: 'sram', label: L('SRAM 静态 RAM', 'SRAM', 'SRAM（静的 RAM）', 'SRAM (정적 RAM)') },
    { value: 'dram', label: L('DRAM 动态 RAM', 'DRAM', 'DRAM（動的 RAM）', 'DRAM (동적 RAM)') },
  ];

  const hint =
    tab === 'rom'
      ? L(
          '点击任意单元可直接改写 ROM 内容（模拟烧录 / EEPROM）；读出时字线由 A1、A0 经 2→4 译码器选中。',
          'Click any cell to reprogram the ROM (like burning / EEPROM). On a read, the 2→4 decoder turns A1 A0 into the active word line.',
          'セルをクリックすると ROM 内容を書換え可能（書込み / EEPROM の模擬）。読出し時は A1・A0 を 2→4 デコーダが字線に変換する。',
          '셀을 클릭해 ROM 내용을 다시 쓸 수 있습니다(굽기/EEPROM 모사). 읽을 때 A1, A0를 2→4 디코더가 워드선으로 바꿉니다.',
        )
      : tab === 'sram'
        ? L(
            '先在总线上拨好 D3–D0，再按 WRITE 写入当前地址；按 READ 把当前地址的内容读回总线。单元本身是 6T 双稳态锁存器。',
            'Set D3–D0 on the bus, then press WRITE to store into the selected address; press READ to load that address back onto the bus. Each cell is a 6T bistable latch.',
            'バス上で D3–D0 を設定して WRITE を押すと現在のアドレスへ書込み、READ を押すとその内容をバスへ読出す。各セルは 6T の双安定ラッチ。',
            '버스에서 D3–D0를 설정한 뒤 WRITE를 누르면 현재 주소에 저장되고, READ를 누르면 해당 내용을 버스로 읽어 옵니다. 각 셀은 6T 쌍안정 래치입니다.',
          )
        : L(
            '每个单元 = 1 个晶体管 + 1 个电容（1T1C）：写 1 就是给电容充满电，电荷会按指数规律泄漏；低于 50% 就被读出为 0 —— 所以必须周期性刷新。',
            'Each cell is one transistor + one capacitor (1T1C): writing 1 fills the capacitor, whose charge leaks exponentially. Below 50% the cell reads as 0 — hence periodic refresh is mandatory.',
            '各セルは 1 トランジスタ + 1 キャパシタ（1T1C）。1 を書くとキャパシタを満充電し、電荷は指数関数的に漏れる。50% 未満は 0 と読まれるため、定期リフレッシュが必須。',
            '각 셀은 트랜지스터 1개 + 커패시터 1개(1T1C)입니다. 1을 쓰면 커패시터를 가득 충전하고 전하는 지수적으로 누설됩니다. 50% 아래면 0으로 읽히므로 주기적 리프레시가 필수입니다.',
          );

  const opText = lastOp
    ? lastOp.type === 'read'
      ? L(
          `READ：地址 ${toBits(lastOp.addr ?? 0, 2)} → 总线 ${bitsToStr(lastOp.bits ?? [])}₂（${valOfBits(lastOp.bits ?? [])}）`,
          `READ: address ${toBits(lastOp.addr ?? 0, 2)} → bus ${bitsToStr(lastOp.bits ?? [])}₂ (${valOfBits(lastOp.bits ?? [])})`,
          `READ：アドレス ${toBits(lastOp.addr ?? 0, 2)} → バス ${bitsToStr(lastOp.bits ?? [])}₂（${valOfBits(lastOp.bits ?? [])}）`,
          `READ: 주소 ${toBits(lastOp.addr ?? 0, 2)} → 버스 ${bitsToStr(lastOp.bits ?? [])}₂ (${valOfBits(lastOp.bits ?? [])})`,
        )
      : lastOp.type === 'write'
        ? L(
            `WRITE：总线 ${bitsToStr(lastOp.bits ?? [])}₂ → 地址 ${toBits(lastOp.addr ?? 0, 2)} 已写入 ✓`,
            `WRITE: bus ${bitsToStr(lastOp.bits ?? [])}₂ → address ${toBits(lastOp.addr ?? 0, 2)} stored ✓`,
            `WRITE：バス ${bitsToStr(lastOp.bits ?? [])}₂ → アドレス ${toBits(lastOp.addr ?? 0, 2)} に書込み完了 ✓`,
            `WRITE: 버스 ${bitsToStr(lastOp.bits ?? [])}₂ → 주소 ${toBits(lastOp.addr ?? 0, 2)} 저장 완료 ✓`,
          )
        : L(
            '刷新完成：仍高于 50% 的单元已重新充满，已判为 0 的位无法恢复。',
            'Refresh done: cells still above 50% are recharged; bits already sensed as 0 are gone for good.',
            'リフレッシュ完了：まだ 50% 超のセルは再充電され、0 と判定済みのビットは戻らない。',
            '리프레시 완료: 아직 50%를 넘는 셀은 다시 충전되고, 이미 0으로 판정된 비트는 복구되지 않습니다.',
          )
    : L(
        '就绪：选择地址 → 拨动总线数据 → READ 或 WRITE',
        'Ready: pick an address → set the bus bits → READ or WRITE',
        '準備完了：アドレス選択 → バスビット設定 → READ または WRITE',
        '준비 완료: 주소 선택 → 버스 비트 설정 → READ 또는 WRITE',
      );

  const romTitle =
    romPreset === 'square'
      ? 'f(n) = n²'
      : romPreset === 'times5'
        ? 'f(n) = 5n'
        : L('自定义表', 'custom table', 'カスタム表', '사용자 정의 표');

  const romWords = [0, 1, 2, 3].map((r) => valOfBits(romBits.slice(r * 4, r * 4 + 4)));

  return (
    <LabFrame className="p-4 sm:p-6">
      {/* header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-logic-soft text-logic-dark">
            <MemoryStick size={20} />
          </span>
          <div>
            <div className="eyebrow">
              {L('数字 · 半导体存储器', 'Digital · Semiconductor Memory', 'ディジタル · 半導体メモリ', '디지털 · 반도체 메모리')}
            </div>
            <h3 className="mt-0.5 text-lg font-bold text-ink">
              {L('存储器探索实验室', 'Semiconductor Memory Explorer', '半導体メモリ探索ラボ', '반도체 메모리 탐험 랩')}
            </h3>
          </div>
        </div>
        <button type="button" className="btn-outline btn-sm" onClick={reset}>
          <RotateCcw size={13} />
          {L('重置', 'Reset', 'リセット', '초기화')}
        </button>
      </div>

      <Segmented className="mt-4" options={tabs} value={tab} onChange={setTab} />

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* ---------------- array + bus ---------------- */}
        <div className="space-y-4 lg:col-span-7">
          {/* memory array */}
          <div className="lab-panel p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="eyebrow">
                  {L('4×4 位存储阵列', '4 × 4 bit memory array', '4×4 ビットメモリセルアレイ', '4×4비트 메모리 어레이')}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink">
                  {L('4 个字 × 4 位 · 2 根地址线', '4 words × 4 bits · 2 address lines', '4 ワード × 4 ビット · アドレス線 2 本', '4워드 × 4비트 · 주소선 2개')}
                </div>
              </div>
              <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-semibold', tabMeta[tab].chipTone)}>
                {tabMeta[tab].label} · {tabMeta[tab].chip}
              </span>
            </div>

            {/* address selector */}
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/45">
                {L('地址 A1 A0', 'Address A1 A0', 'アドレス A1 A0', '주소 A1 A0')}
              </span>
              {[0, 1, 2, 3].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => selectAddr(r)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition-all',
                    addr === r
                      ? 'border-logic bg-logic text-white shadow-sm'
                      : 'border-ink/12 bg-white text-ink/60 hover:border-logic/50 hover:text-logic-dark',
                  )}
                >
                  {toBits(r, 2)}
                </button>
              ))}
              <span className="ml-auto rounded-md bg-ink/[0.05] px-2 py-1 font-mono text-[10px] text-ink/55">
                {toBits(addr, 2)}₂ → Y{addr}
              </span>
            </div>

            {/* ROM presets */}
            {tab === 'rom' && (
              <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-ink/[0.07] bg-white/60 px-3 py-2">
                <span className="text-[11px] font-semibold text-ink/55">
                  {L('查找表内容', 'Lookup table', 'ルックアップ表', '룩업 테이블')}
                </span>
                <Segmented
                  size="sm"
                  value={romPreset}
                  onChange={pickRomPreset}
                  options={[
                    { value: 'square', label: L('n²（平方表）', 'n² (squares)', 'n²（平方表）', 'n² (제곱표)') },
                    { value: 'times5', label: L('5n（5 的倍数）', '5n (multiples of 5)', '5n（5 の倍数）', '5n (5의 배수)') },
                  ]}
                />
                {romPreset === 'custom' && (
                  <span className="rounded-full bg-[#fdf1d7] px-2 py-0.5 text-[10px] font-semibold text-[#98600b]">
                    {L('已自定义', 'customized', 'カスタム済み', '사용자 정의됨')}
                  </span>
                )}
              </div>
            )}

            {/* decoder + cell grid */}
            <div className="flex items-stretch gap-2">
              {/* decoder column */}
              <div className="flex w-12 shrink-0 flex-col sm:w-14">
                <div className="flex h-6 items-center justify-center font-mono text-[8px] font-bold uppercase tracking-wider text-ink/40">
                  2→4
                </div>
                {[0, 1, 2, 3].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => selectAddr(r)}
                    title={L(`字线 Y${r}`, `word line Y${r}`, `ワード線 Y${r}`, `워드선 Y${r}`)}
                    className={cn(
                      'my-0.5 flex h-11 flex-1 items-center justify-center rounded-lg border font-mono text-[11px] font-bold transition-all',
                      addr === r
                        ? 'border-transparent bg-logic text-white shadow-sm'
                        : 'border-ink/10 bg-white/60 text-ink/35 hover:border-logic/40',
                    )}
                  >
                    Y{r}
                  </button>
                ))}
              </div>

              {/* array */}
              <div className="min-w-0 flex-1">
                <div className="grid h-6 grid-cols-[2.2rem_repeat(4,minmax(0,1fr))_2.8rem] items-center gap-1 text-center font-mono text-[9px] font-bold uppercase tracking-wider text-ink/40 sm:grid-cols-[2.6rem_repeat(4,minmax(0,1fr))_3.2rem]">
                  <span>A1A0</span>
                  <span>D3</span>
                  <span>D2</span>
                  <span>D1</span>
                  <span>D0</span>
                  <span>{L('字值', 'word', '語', '워드')}</span>
                </div>
                {[0, 1, 2, 3].map((r) => {
                  const isSel = r === addr;
                  const rw = rowBits(r);
                  return (
                    <div
                      key={r}
                      className={cn(
                        'my-0.5 grid h-11 grid-cols-[2.2rem_repeat(4,minmax(0,1fr))_2.8rem] items-center gap-1 rounded-lg px-0.5 transition-colors sm:grid-cols-[2.6rem_repeat(4,minmax(0,1fr))_3.2rem]',
                        isSel && 'bg-logic-soft/70 ring-1 ring-logic/30',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => selectAddr(r)}
                        className={cn(
                          'flex h-9 items-center justify-center rounded-lg border font-mono text-[11px] font-bold transition-colors',
                          isSel
                            ? 'border-logic/40 bg-white text-logic-dark'
                            : 'border-ink/10 bg-white/60 text-ink/50 hover:border-ink/30',
                        )}
                      >
                        {toBits(r, 2)}
                      </button>
                      {[0, 1, 2, 3].map((c) => {
                        const i = r * 4 + c;
                        const bit = rw[c];
                        if (tab === 'dram') {
                          const q = dram.q[i];
                          const lost = q > 0 && q <= SENSE;
                          const strong = q > SENSE;
                          return (
                            <div
                              key={c}
                              className={cn(
                                'relative flex h-9 flex-col items-center justify-center overflow-hidden rounded-lg border font-mono transition-colors',
                                strong && 'border-[#0b7d79]/45 text-[#075b58]',
                                lost && 'border-signal/60 text-signal-dark',
                                !strong && !lost && 'border-ink/10 bg-white text-ink/30',
                              )}
                              style={{
                                background:
                                  q > 0
                                    ? `linear-gradient(to top, ${
                                        strong ? 'rgba(11,125,121,0.28)' : 'rgba(238,91,43,0.24)'
                                      } ${Math.min(100, q * 100)}%, #ffffff ${Math.min(100, q * 100)}%)`
                                    : undefined,
                              }}
                              title={`q = ${(q * 100).toFixed(0)}%`}
                            >
                              <span className="text-[13px] font-bold leading-none">{bit ? '1' : '0'}</span>
                              <span className="mt-0.5 text-[8px] leading-none opacity-70">{(q * 100).toFixed(0)}%</span>
                            </div>
                          );
                        }
                        const cls = cn(
                          'flex h-9 items-center justify-center rounded-lg border font-mono text-[13px] font-bold transition-all',
                          bit
                            ? 'border-transparent bg-logic text-white shadow-sm'
                            : 'border-ink/10 bg-white text-ink/30',
                          tab === 'rom' && 'cursor-pointer hover:border-logic/60 hover:shadow active:scale-95',
                        );
                        return tab === 'rom' ? (
                          <button
                            key={c}
                            type="button"
                            onClick={() => clickRomCell(r, c)}
                            className={cls}
                            aria-label={`ROM bit ${toBits(r, 2)} D${3 - c}`}
                            aria-pressed={bit}
                          >
                            {bit ? '1' : '0'}
                          </button>
                        ) : (
                          <div key={c} className={cls}>
                            {bit ? '1' : '0'}
                          </div>
                        );
                      })}
                      <span className="text-center font-mono text-[11px] font-bold text-ink/70">
                        0x{valOfBits(rw).toString(16).toUpperCase()}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* DRAM refresh controls */}
            {tab === 'dram' && (
              <div className="mt-3 space-y-2.5 rounded-xl border border-[#0b7d79]/15 bg-[#f2faf9] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Toggle
                    label={L('自动刷新（每 3 秒）', 'Auto-refresh (every 3 s)', '自動リフレッシュ（3 秒ごと）', '자동 리프레시 (3초마다)')}
                    checked={dramAuto}
                    onChange={onAutoRefresh}
                    onLabel="AUTO"
                    offLabel="OFF"
                    tone="teal"
                  />
                  <button type="button" className="btn-dark btn-sm" onClick={refreshDram}>
                    <RefreshCw size={13} />
                    {L('立即刷新', 'Refresh now', '今すぐリフレッシュ', '지금 리프레시')}
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="rounded-full border border-[#0b7d79]/20 bg-white/80 px-2.5 py-1 font-mono text-[#075b58]">
                    {dramAuto
                      ? L(`距下次刷新 ${dramRemaining.toFixed(1)} s`, `next refresh in ${dramRemaining.toFixed(1)} s`, `次のリフレッシュまで ${dramRemaining.toFixed(1)} s`, `다음 리프레시까지 ${dramRemaining.toFixed(1)} s`)
                      : minLoss !== null
                        ? L(`最快 ${minLoss.toFixed(1)} s 后丢位`, `a bit fails in ${minLoss.toFixed(1)} s`, `最短 ${minLoss.toFixed(1)} s でビット喪失`, `최단 ${minLoss.toFixed(1)} s 후 비트 손실`)
                        : L('没有带电的 1 单元', 'no charged 1-cells left', '電荷のある 1 セルなし', '전하가 있는 1 셀 없음')}
                  </span>
                  <span className="rounded-full border border-ink/10 bg-white/80 px-2.5 py-1 font-mono text-ink/60">
                    {L('刷新次数', 'refreshes', 'リフレッシュ回数', '리프레시 횟수')} {dram.refreshes}
                  </span>
                  {dram.lost > 0 && (
                    <span className="rounded-full bg-[#fde5df] px-2.5 py-1 font-semibold text-[#b23a1b]">
                      {L(`已丢失 ${dram.lost} 位`, `${dram.lost} bit${dram.lost > 1 ? 's' : ''} lost`, `${dram.lost} ビット喪失`, `${dram.lost}비트 손실`)}
                    </span>
                  )}
                </div>
                {/* refresh timer bar */}
                {dramAuto && (
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#0b7d79]/15">
                    <div
                      className="h-full rounded-full bg-[#0b7d79] transition-[width] duration-100"
                      style={{ width: `${Math.min(100, (dram.since / AUTO_REFRESH) * 100)}%` }}
                    />
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-ink/50">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#0b7d79]/60" />
                    {L('满电 = 1', 'charged = 1', '満充電 = 1', '충전 = 1')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-signal/50" />
                    {L('低于 50% = 已丢失，读作 0', 'below 50% = lost, reads 0', '50% 未満 = 喪失、0 と読む', '50% 미만 = 손실, 0으로 읽힘')}
                  </span>
                  <span>
                    {L('演示中电荷半衰期 8 s（真实 DRAM 仅几毫秒到几十毫秒）', 'Demo half-life is 8 s (real DRAM: a few ms to tens of ms)', 'デモの半減期は 8 s（実物の DRAM は数 ms〜数十 ms）', '데모 반감기는 8초(실제 DRAM은 수 ms~수십 ms)')}
                  </span>
                </div>
              </div>
            )}

            <p className="mt-3 text-[11px] leading-relaxed text-ink/50">{hint}</p>
          </div>

          {/* data bus */}
          <div className="lab-panel p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="eyebrow">
                  {L('数据总线 D3–D0', 'Data bus D3–D0', 'データバス D3–D0', '데이터 버스 D3–D0')}
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-ink">
                  {bitsToStr(bus)}
                  <sub className="ml-0.5 text-[10px] font-semibold text-ink/50">2</sub>
                  <span className="mx-2 text-ink/30">=</span>
                  0x{busVal.toString(16).toUpperCase()}
                  <span className="mx-2 text-ink/30">=</span>
                  {busVal}
                </div>
              </div>
              {/* selected word summary */}
              <div className="rounded-xl border border-ink/10 bg-white/70 px-3 py-2 text-right">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">
                  {L('当前地址', 'selected', '選択中', '선택 주소')} {toBits(addr, 2)}
                </div>
                <div className="font-mono text-base font-bold text-logic-dark">
                  {bitsToStr(rowBits(addr))}
                  <sub className="ml-0.5 text-[10px] text-logic-dark/60">2</sub>
                  <span className="ml-1 text-xs text-ink/45">({selectedRowVal})</span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {[0, 1, 2, 3].map((i) => (
                  <BitButton
                    key={i}
                    value={bus[i]}
                    onChange={() => toggleBus(i)}
                    label={`D${3 - i}`}
                    tone="logic"
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" className="btn-dark btn-sm" onClick={doRead}>
                  <ArrowUpFromLine size={14} />
                  {L('读出 READ', 'READ', '読出し READ', '읽기 READ')}
                </button>
                <button
                  type="button"
                  className={cn('btn-primary btn-sm', tab === 'rom' && 'cursor-not-allowed opacity-40')}
                  onClick={doWrite}
                  disabled={tab === 'rom'}
                  title={
                    tab === 'rom'
                      ? L('ROM 正常工作时不可写；点击阵列单元可模拟改写', 'ROM is not writable in normal operation; click cells to reprogram', 'ROM は通常書込み不可。セルをクリックして書換えを模擬', 'ROM은 normalmente 쓰기 불가; 셀을 클릭해 재기록 모사')
                      : undefined
                  }
                >
                  <ArrowDownToLine size={14} />
                  {L('写入 WRITE', 'WRITE', '書込み WRITE', '쓰기 WRITE')}
                </button>
              </div>
            </div>

            <div className="mt-3 rounded-xl bg-ink/[0.04] px-3 py-2 font-mono text-[11px] leading-relaxed text-ink/65">
              {opText}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-ink/50">
              {tab === 'rom'
                ? L(
                    'ROM 的 WRITE 被禁用：正常工作时它只能读；要改内容，直接点击上方阵列单元（相当于烧录或 EEPROM 写入）。',
                    'WRITE is disabled for ROM — during normal operation it only reads. To change it, click the array cells above (like burning or writing an EEPROM).',
                    'ROM では WRITE 無効：通常は読出し専用。内容を変えるには上のセルを直接クリック（書込みや EEPROM 書換えの模擬）。',
                    'ROM은 WRITE가 비활성화됩니다. 평소에는 읽기만 하며, 내용을 바꾸려면 위 어레이 셀을 클릭하세요(굽기 또는 EEPROM 쓰기 모사).',
                  )
                : tab === 'sram'
                  ? L(
                      '总线上的 1 会以交叉耦合反相器的正反馈“锁”在单元里，只要不断电就无需刷新。',
                      'Each 1 on the bus is latched by the positive feedback of the cross-coupled inverters; no refresh is needed while power stays on.',
                      'バス上の 1 は逆相関インバータの正帰還でセルに保持され、電源がある限りリフレッシュ不要。',
                      '버스의 1은 교차 결합 인버터의 정궤환으로 셀에 유지되며, 전원이 공급되는 동안 리프레시가 필요 없습니다.',
                    )
                  : L(
                      'WRITE 会按总线内容给该行的电容充放电（1 = 满电，0 = 无电荷）；READ 只是通过灵敏放大器感知电荷，不改变电荷量。',
                      'WRITE charges or empties the row’s capacitors to match the bus (1 = full, 0 = empty); READ just senses the charge with sense amplifiers.',
                      'WRITE はバスに合わせてその行のキャパシタを充放電（1 = 満充電、0 = 無電荷）。READ はセンスアンプで電荷を読むだけ。',
                      'WRITE는 버스에 맞춰 해당 행의 커패시터를 충방전합니다(1 = 가득, 0 = 없음). READ는 감지 증폭기로 전하를 읽기만 합니다.',
                    )}
            </p>
          </div>
        </div>

        {/* ---------------- right column ---------------- */}
        <div className="space-y-4 lg:col-span-5">
          {/* capacity calculator */}
          <div className="lab-panel p-4">
            <div className="eyebrow mb-3">
              {L('容量计算器', 'Capacity calculator', '容量計算機', '용량 계산기')}
            </div>
            <div className="space-y-3">
              <Slider
                label={L('地址线根数 n', 'Address lines n', 'アドレス線の本数 n', '주소선 개수 n')}
                value={n}
                min={1}
                max={16}
                step={1}
                unit={L('根', 'lines', '本', '개')}
                color="logic"
                digits={0}
                onChange={setN}
              />
              <Slider
                label={L('数据位宽 m', 'Data width m', 'データ幅 m', '데이터 폭 m')}
                value={m}
                min={1}
                max={16}
                step={1}
                unit="bit"
                color="teal"
                digits={0}
                onChange={setM}
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <Readout
                label={L('字数', 'Words', 'ワード数', '워드 수')}
                value={words.toLocaleString()}
                tone="logic"
                hint="2ⁿ"
              />
              <Readout
                label={L('位数', 'Bits', 'ビット数', '비트 수')}
                value={bitsTotal.toLocaleString()}
                tone="ink"
                hint="2ⁿ × m"
              />
              <Readout
                label={L('字节', 'Bytes', 'バイト数', '바이트 수')}
                value={bytesLabel}
                unit="B"
                tone="teal"
                hint={bytesHint}
              />
            </div>
            <div className="mt-3 space-y-1 rounded-xl bg-ink/[0.04] px-3 py-2.5 font-mono text-[11px] leading-relaxed text-ink/70">
              <div>
                words = 2<sup>{n}</sup> = {words.toLocaleString()} · {L('地址范围', 'range', '範囲', '범위')} 0 … {(words - 1).toLocaleString()}
              </div>
              <div>
                bits = {words.toLocaleString()} × {m} = {bitsTotal.toLocaleString()} bit
              </div>
              <div>
                bytes = {bitsTotal.toLocaleString()} ÷ 8 = {bytesLabel} B
                {!Number.isInteger(bytesTotal) && (
                  <span className="text-[#98600b]"> → ⌈ ⌉ = {Math.ceil(bytesTotal)} B</span>
                )}
              </div>
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-ink/50">
              {L(
                '地址线每增加 1 根，可寻址的字数就翻一倍；数据位宽决定每个地址一次能读写多少位。',
                'Every extra address line doubles the number of words; the data width sets how many bits each address reads or writes at once.',
                'アドレス線が 1 本増えるとワード数は 2 倍。データ幅は 1 アドレスで同時に読書きするビット数。',
                '주소선이 1개 늘 때마다 워드 수는 두 배가 되고, 데이터 폭은 주소당 한 번에 읽고 쓰는 비트 수입니다.',
              )}
            </p>
          </div>

          {/* tab-specific info */}
          <div className="lab-panel p-4">
            {tab === 'rom' && (
              <>
                <div className="eyebrow mb-2">
                  {L('ROM · 查找表与布尔函数', 'ROM · lookup tables & Boolean functions', 'ROM · ルックアップ表と論理関数', 'ROM · 룩업 테이블과 논리 함수')}
                </div>
                <p className="text-[13px] leading-relaxed text-ink/75">
                  {L(
                    'ROM 把 n 根地址线的每一种组合映射为一个固定的 m 位字：它本质上就是一张“地址 → 数据”的查找表，可以实现任意组合逻辑函数。本阵列把 2 位地址 n 映射为 4 位数据：',
                    'A ROM maps every combination of its n address lines to a fixed m-bit word: it is literally an “address → data” lookup table that can implement any combinational logic function. Here a 2-bit address n maps to a 4-bit word:',
                    'ROM は n 本のアドレス線の全組合せを固定の m ビット語へ対応付ける「アドレス → データ」のルックアップ表であり、任意の組合せ論理関数を実現できる。ここでは 2 ビットの n を 4 ビット語へ対応付ける：',
                    'ROM은 n개 주소선의 모든 조합을 고정된 m비트 워드로 대응시키는 "주소 → 데이터" 룩업 테이블이며, 임의의 조합 논리 함수를 구현할 수 있습니다. 여기서는 2비트 주소 n을 4비트 워드로 대응시킵니다:',
                  )}
                </p>
                <div className="mt-3 overflow-hidden rounded-xl border border-ink/10 bg-white/70">
                  <div className="grid grid-cols-[3.4rem_1fr_3rem] bg-ink/[0.04] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink/45">
                    <span>n</span>
                    <span>D3 D2 D1 D0</span>
                    <span className="text-right">f(n)</span>
                  </div>
                  {[0, 1, 2, 3].map((r) => (
                    <div
                      key={r}
                      className={cn(
                        'grid grid-cols-[3.4rem_1fr_3rem] items-center px-3 py-1.5 font-mono text-xs',
                        addr === r ? 'bg-logic-soft/70 text-logic-dark' : 'text-ink/65',
                      )}
                    >
                      <span>
                        {toBits(r, 2)}<sub className="text-[9px]">2</sub>
                      </span>
                      <span>
                        {bitsOfWord(romWords[r]).map((b) => (b ? '1' : '0')).join(' ')}
                      </span>
                      <span className="text-right font-bold">{romWords[r]}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-2.5 text-[11px] leading-relaxed text-ink/50">
                  {L(
                    `当前函数：${romTitle}。换一个预设或点击阵列里的单元，就得到一张新的真值表 / 查找表。`,
                    `Current function: ${romTitle}. Pick another preset or click an array cell to build a new truth table / LUT.`,
                    `現在の関数：${romTitle}。プリセットを変えるかセルをクリックすると新しい真理値表／LUT になる。`,
                    `현재 함수: ${romTitle}. 프리셋을 바꾸거나 셀을 클릭하면 새로운 진리표/LUT가 됩니다.`,
                  )}
                </p>
              </>
            )}

            {tab === 'sram' && (
              <>
                <div className="eyebrow mb-2">
                  {L('SRAM 的 6T 存储单元', 'The 6T SRAM cell', 'SRAM の 6T セル', 'SRAM의 6T 셀')}
                </div>
                <p className="text-[13px] leading-relaxed text-ink/75">
                  {L(
                    '每个比特由 6 个晶体管保存：2 个交叉耦合的 CMOS 反相器（4 管）构成双稳态锁存器，正反馈让 Q 与 Q̄ 始终互补；另外 2 个访问管 M5、M6 由字线 WL 控制，把存储节点接到位线 BL、BL̄。',
                    'Each bit is held by six transistors: two cross-coupled CMOS inverters (4T) form a bistable latch whose positive feedback keeps Q and Q̄ complementary; two access FETs M5 and M6, gated by the word line WL, connect the storage nodes to the bit lines BL and BL̄.',
                    '1 ビットを 6 個のトランジスタで保持する。逆相関の CMOS インバータ 2 個（4 管）が双安定ラッチを作り、正帰還で Q と Q̄ を相補に保つ。残り 2 個のアクセス FET M5・M6 はワード線 WL で制御され、記憶ノードをビット線 BL・BL̄ に接続する。',
                    '1비트를 6개 트랜지스터로 유지합니다. 교차 결합 CMOS 인버터 2개(4소자)가 쌍안정 래치를 이루어 정궤환으로 Q와 Q̄를 상보로 유지하고, 액세스 FET M5, M6이 워드선 WL에 의해 제어되어 저장 노드를 비트선 BL, BL̄에 연결합니다.',
                  )}
                </p>
                <div className="mt-3">
                  <SramCellSvg />
                </div>
                <ul className="mt-1 space-y-1.5 text-[12px] leading-relaxed text-ink/65">
                  <li>
                    • {L('易失：断电后锁存状态消失。', 'Volatile: the latched state disappears when power is removed.', '揮発性：電源を切るとラッチ状態は消える。', '휘발성: 전원을 끄면 래치 상태가 사라집니다.')}
                  </li>
                  <li>
                    • {L('读写快（纳秒级）、无需刷新，常用于 CPU 缓存与寄存器堆，但单元面积大、成本高。', 'Fast (nanosecond access), no refresh needed; used in CPU caches and register files, but each cell is large and costly.', '高速（ナノ秒級）でリフレッシュ不要。CPU キャッシュやレジスタファイルに使われるが、セル面積が大きく高コスト。', '빠르고(ns급) 리프레시가 필요 없어 CPU 캐시와 레지스터 파일에 쓰이지만, 셀 면적이 커서 비용이 높습니다.')}
                  </li>
                </ul>
              </>
            )}

            {tab === 'dram' && (
              <>
                <div className="eyebrow mb-2">
                  {L('DRAM 的 1T1C 存储单元', 'The 1T1C DRAM cell', 'DRAM の 1T1C セル', 'DRAM의 1T1C 셀')}
                </div>
                <p className="text-[13px] leading-relaxed text-ink/75">
                  {L(
                    'DRAM 每个比特只用 1 个晶体管（访问开关）和 1 个电容：字线选通晶体管，把电容接到位线；写 1 时电容充电，读 1 时电容向位线分享电荷，再由灵敏放大器判断。',
                    'A DRAM cell stores a bit with just one access transistor and one capacitor: the word line turns the transistor on and connects the capacitor to the bit line. Writing 1 charges the capacitor; reading shares its charge with the bit line, where a sense amplifier decides the value.',
                    'DRAM の 1 ビットはアクセス用トランジスタ 1 個とキャパシタ 1 個だけ。ワード線でトランジスタを導通させてキャパシタをビット線に接続する。1 を書くと充電、読出しでは電荷をビット線へ分け、センスアンプが判定する。',
                    'DRAM 셀은 액세스 트랜지스터 1개와 커패시터 1개로 비트를 저장합니다. 워드선이 트랜지스터를 켜서 커패시터를 비트선에 연결하고, 1을 쓰면 충전되며, 읽을 때는 전하를 비트선과 나누어 감지 증폭기가 값을 판정합니다.',
                  )}
                </p>
                <div className="mt-3 rounded-xl border border-[#0b7d79]/15 bg-[#f2faf9] p-3">
                  <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#075b58]">
                    {L('当前阵列电荷状态', 'Charge state of the array', 'アレイの電荷状態', '어레이 전하 상태')}
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-[11px] text-ink/70">
                    <div>
                      {L('仍为 1 的单元', 'cells still reading 1', 'まだ 1 のセル', '아직 1인 셀')}: <b>{chargedCount}</b> / 16
                    </div>
                    <div>
                      {L('累计丢失', 'bits lost', '累積喪失', '누적 손실')}: <b className={dram.lost > 0 ? 'text-signal-dark' : ''}>{dram.lost}</b>
                    </div>
                    <div>
                      {L('已刷新', 'refreshes', 'リフレッシュ', '리프레시')}: <b>{dram.refreshes}</b>
                    </div>
                    <div>
                      {L('最短剩余时间', 'min time to loss', '最短残り時間', '최소 잔여 시간')}:{' '}
                      <b>{minLoss !== null ? `${minLoss.toFixed(1)} s` : '—'}</b>
                    </div>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 text-[12px] leading-relaxed text-ink/65">
                  <li>
                    • {L('易失且必须刷新：实际器件通常每几毫秒到几十毫秒刷新一行（常见 64 ms 内刷新全部行）。', 'Volatile and refresh-hungry: real chips refresh rows every few ms to tens of ms (all rows within a typical 64 ms window).', '揮発性でリフレッシュ必須：実物は数 ms〜数十 ms ごとに行を刷新（一般に 64 ms 以内に全行を刷新）。', '휘발성이며 리프레시 필수: 실제 칩은 수 ms~수십 ms마다 행을 리프레시합니다(보통 64 ms 안에 전체 행 갱신).')}
                  </li>
                  <li>
                    • {L('单元极小 → 密度最高、每比特成本最低，是电脑主内存的主力；缺点是慢于 SRAM 且刷新消耗功耗。', 'Tiny cells give the highest density and lowest cost per bit — the backbone of main memory — at the price of slower access than SRAM and refresh power.', 'セルが非常に小さく高密度・低ビットコストで主記憶の主力。ただし SRAM より遅く、リフレッシュ電力がかかる。', '셀이 매우 작아 밀도가 가장 높고 비트당 비용이 낮아 주기억장치의 주력이지만, SRAM보다 느리고 리프레시 전력이 듭니다.')}
                  </li>
                </ul>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ---------------- bottom reference cards ---------------- */}
      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        {/* volatile vs non-volatile */}
        <div className="rounded-2xl border border-ink/10 bg-white/70 p-4 lg:col-span-5">
          <div className="eyebrow mb-3">
            {L('易失 vs 非易失', 'Volatile vs non-volatile', '揮発性 vs 不揮発性', '휘발성 vs 비휘발성')}
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-logic/15 bg-logic-soft/60 p-3">
              <div className="flex items-center gap-2 text-xs font-bold text-logic-dark">
                <span className="h-2 w-2 rounded-full bg-logic" />
                {L('易失性 · RAM', 'Volatile · RAM', '揮発性 · RAM', '휘발성 · RAM')}
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink/70">
                {L(
                  '断电后数据丢失。SRAM 靠锁存器保持、快但贵；DRAM 靠电容电荷、密但必须刷新。',
                  'Loses data when power is removed. SRAM holds data in latches (fast, costly); DRAM stores charge on capacitors (dense, needs refresh).',
                  '電源を切るとデータが消える。SRAM はラッチで保持（高速・高コスト）、DRAM はキャパシタの電荷で保持（高密度・リフレッシュ要）。',
                  '전원을 끄면 데이터가 사라집니다. SRAM은 래치로 유지(빠름, 고가), DRAM은 커패시터 전하로 유지(고밀도, 리프레시 필요).',
                )}
              </p>
            </div>
            <div className="rounded-xl border border-[#98600b]/15 bg-[#fdf1d7]/70 p-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#98600b]">
                <span className="h-2 w-2 rounded-full bg-[#e8a520]" />
                {L('非易失性 · ROM / Flash', 'Non-volatile · ROM / Flash', '不揮発性 · ROM / Flash', '비휘발성 · ROM / Flash')}
              </div>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ink/70">
                {L(
                  '断电后数据仍保留，适合固件、配置表与长期存储；写入通常比 RAM 慢、寿命有限。',
                  'Keeps data without power — ideal for firmware, configuration tables and long-term storage; writes are slower than RAM and endurance is finite.',
                  '電源を切ってもデータを保持し、ファームウェアや設定表、長期保存に適する。書込みは RAM より遅く、書換え回数に上限がある。',
                  '전원이 없어도 데이터를 유지해 펌웨어, 설정 표, 장기 저장에 적합하며, 쓰기는 RAM보다 느리고 수명에 한계가 있습니다.',
                )}
              </p>
            </div>
          </div>
        </div>

        {/* ROM family */}
        <div className="rounded-2xl border border-ink/10 bg-white/70 p-4 lg:col-span-7">
          <div className="eyebrow mb-3">
            {L('ROM 家族：从一次性烧录到闪存', 'The ROM family: from one-time fuses to Flash', 'ROM ファミリ：一回書込みからフラッシュまで', 'ROM 패밀리: 1회 굽기에서 플래시까지')}
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              {
                name: 'PROM',
                tag: L('一次性可编程', 'One-time programmable', '一回書込み', '1회 프로그래밍'),
                text: L(
                  '出厂全为 1（或 0），用户用熔丝 / 反熔丝一次烧录，之后不可更改。',
                  'Shipped blank; the user blows fuses / antifuses once. It cannot be changed afterwards.',
                  '出荷時は未書込みで、ヒューズ／アンチヒューズを一度だけ溶断して書込む。後から変更不可。',
                  '출하 시 비어 있으며 퓨즈/안티퓨즈를 한 번만 끊어 기록하고 이후 변경할 수 없습니다.',
                ),
                tone: 'bg-signal-soft text-signal-dark',
              },
              {
                name: 'EPROM',
                tag: L('紫外线擦除', 'UV erasable', '紫外線消去', '자외선 소거'),
                text: L(
                  '浮栅存储电荷；用紫外线透过石英窗口整片擦除，可反复烧录。',
                  'Floating-gate charge stores bits; UV light through a quartz window erases the whole chip for re-programming.',
                  '浮遊ゲートに電荷を保持。石英窓から紫外線を当ててチップ全体を消去し、再書込みできる。',
                  '부유 게이트에 전하를 저장하고, 석영 창으로 자외선을 비춰 칩 전체를 소거한 뒤 다시 기록합니다.',
                ),
                tone: 'bg-[#fcf0cf] text-[#98600b]',
              },
              {
                name: 'EEPROM',
                tag: L('电擦除 · 字节级', 'Electrically erasable · byte-wise', '電気的消去 · バイト単位', '전기적 소거 · 바이트 단위'),
                text: L(
                  '浮栅 + 隧穿氧化层，用电压按字节擦写，无需拆下芯片；寿命约 10⁵–10⁶ 次。',
                  'Floating gate plus tunnel oxide: bytes are erased and rewritten electrically in-system; endurance ≈ 10⁵–10⁶ cycles.',
                  '浮遊ゲート + トンネル酸化膜。電圧でバイト単位に消去・書換えでき、脱着不要。寿命は約 10⁵〜10⁶ 回。',
                  '부유 게이트 + 터널 산화막으로 전압을 이용해 바이트 단위로 소거·재기록하며, 수명은 약 10⁵~10⁶회입니다.',
                ),
                tone: 'bg-[#d9f0ee] text-[#075b58]',
              },
              {
                name: 'Flash',
                tag: L('电擦除 · 块级 · 高密度', 'Electrically erasable · block-wise · dense', '電気的消去 · ブロック単位 · 高密度', '전기적 소거 · 블록 단위 · 고밀도'),
                text: L(
                  '同样靠浮栅 / 电荷陷阱存储，但按块擦除，单元更小；固件、SD 卡、U 盘与 SSD 的核心。',
                  'Also stores charge on floating gates / traps, but erases in blocks with smaller cells — the core of firmware, SD cards, USB drives and SSDs.',
                  '浮遊ゲート／電荷トラップに保持しブロック単位で消去。セルが小さく、ファームウェア・SD カード・USB メモリ・SSD の中核。',
                  '부유 게이트/전하 트랩에 저장하되 블록 단위로 소거해 셀이 더 작으며, 펌웨어·SD 카드·USB·SSD의 핵심입니다.',
                ),
                tone: 'bg-logic-soft text-logic-dark',
              },
            ].map((c) => (
              <div key={c.name} className="rounded-xl border border-ink/[0.08] bg-paper-50 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-bold text-ink">{c.name}</span>
                  <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold', c.tone)}>{c.tag}</span>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-ink/70">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LabFrame>
  );
}

export default MemoryLab;
