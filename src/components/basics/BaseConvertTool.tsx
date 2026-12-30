import { useEffect, useState } from 'react';
import { AlertTriangle, Minus, Plus } from 'lucide-react';
import { useL } from '../../i18n/LanguageContext';
import { Slider } from '../lab/ui';
import { clamp, cn, toBits } from '../../lib/utils';
import { CardLabel, Mono, PanelCard, QuickRules, RuleStrong } from './shared';

const MAX = 255;
const PRESETS = [0, 6, 10, 42, 127, 255] as const;
const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1] as const;

const ACCENT = {
  binary: '#3d5bd9',
  octal: '#0b7d79',
  hex: '#ee5b2b',
  bcd: '#3d5bd9',
  ex3: '#b45309',
  gray: '#7c3aed',
} as const;

function group4(bits: string): string {
  return `${bits.slice(0, 4)} ${bits.slice(4)}`;
}

function hexOf(n: number): string {
  return n.toString(16).toUpperCase().padStart(2, '0');
}

/* ------------------------------------------------------------------ */
/* Editable code field that keeps a draft while focused.               */
/* ------------------------------------------------------------------ */

function CodeInput({
  label,
  display,
  onCommit,
  sanitize,
  parse,
  maxLen,
  prefix,
  numeric = false,
}: {
  label: string;
  display: string;
  onCommit: (n: number) => void;
  sanitize: (raw: string) => string;
  parse: (clean: string) => number;
  maxLen: number;
  prefix: string;
  numeric?: boolean;
}) {
  const [draft, setDraft] = useState(display);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setDraft(display);
  }, [display, focused]);

  return (
    <label className="block">
      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">{label}</span>
      <span
        className={cn(
          'mt-1.5 flex items-center rounded-xl border bg-white px-3 py-2 transition-colors',
          focused ? 'border-ink/45 shadow-sm' : 'border-ink/15 hover:border-ink/30',
        )}
      >
        <span className="mr-1.5 shrink-0 font-mono text-sm font-bold text-ink/35">{prefix}</span>
        <input
          value={draft}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => {
            const clean = sanitize(e.target.value).slice(0, maxLen);
            setDraft(clean);
            onCommit(clean.length ? parse(clean) : 0);
          }}
          inputMode={numeric ? 'numeric' : 'text'}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          aria-label={label}
          className="w-full min-w-0 bg-transparent font-mono text-base font-bold tracking-wider text-ink outline-none"
        />
      </span>
    </label>
  );
}

/* ------------------------------------------------------------------ */
/* Code tiles                                                          */
/* ------------------------------------------------------------------ */

function CodeTile({
  label,
  tag,
  value,
  hint,
  accent,
}: {
  label: string;
  tag: string;
  value: string;
  hint: string;
  accent: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-white/85 p-4">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1" style={{ background: accent }} />
      <div className="flex items-center justify-between gap-2 pl-1.5">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/50">{label}</span>
        <span
          className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider"
          style={{ background: `${accent}1a`, color: accent }}
        >
          {tag}
        </span>
      </div>
      <div
        className={cn(
          'mt-2 whitespace-pre-wrap break-words pl-1.5 font-mono font-bold leading-tight tracking-wide text-ink',
          value.length > 11 ? 'text-[1.12rem] sm:text-lg' : 'text-[1.35rem]',
        )}
      >
        {value}
      </div>
      <div className="mt-1.5 pl-1.5 text-[11px] leading-snug text-ink/50">{hint}</div>
    </div>
  );
}

function StepCard({ index, title, formula }: { index: number; title: string; formula: string }) {
  return (
    <div className="flex flex-col rounded-2xl border border-ink/10 bg-white/80 p-4">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-ink font-mono text-[10px] font-bold text-paper-50">
          {index}
        </span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">{title}</span>
      </div>
      <div className="mt-2.5 break-words font-mono text-[12.5px] font-semibold leading-relaxed text-ink/80">{formula}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tool                                                                */
/* ------------------------------------------------------------------ */

export default function BaseConvertTool() {
  const L = useL();
  const [dec, setDec] = useState(6);

  const bits = toBits(dec, 8);
  const groupedBits = group4(bits);
  const oct = dec.toString(8).padStart(3, '0');
  const hex = hexOf(dec);
  const grayNum = dec ^ (dec >> 1);
  const gray = toBits(grayNum, 8);
  const grayGrouped = group4(gray);
  const signed = dec >= 128 ? dec - 256 : dec;

  const digits = String(dec).split('').map(Number);
  const bcdDigits = digits.map((d) => toBits(d, 4));
  const ex3Digits = digits.map((d) => toBits(d + 3, 4));
  const bcd = bcdDigits.join(' ');
  const ex3 = ex3Digits.join(' ');

  const litWeights = WEIGHTS.filter((_, i) => bits[i] === '1');

  const toggleBit = (i: number) => {
    setDec((prev) => prev ^ (1 << (7 - i)));
  };

  const decNote =
    dec >= 128
      ? L(
          `最高位 b7 = 1，表示负数：${dec} − 256 = ${signed}（即 −(256 − ${dec})）。`,
          `MSB b7 = 1, so the value is negative: ${dec} − 256 = ${signed} (that is, −(256 − ${dec})).`,
          `最上位ビット b7 = 1 なので負の数です：${dec} − 256 = ${signed}（つまり −(256 − ${dec})）。`,
          `최상위 비트 b7 = 1이므로 음수입니다: ${dec} − 256 = ${signed}(즉 −(256 − ${dec})).`,
        )
      : L(
          `最高位 b7 = 0，补码读数与无符号相同，都是 ${dec}。正数 0…127 的补码就是它的二进制本身。`,
          `MSB b7 = 0, so the signed reading matches the unsigned one: ${dec}. For 0…127 the two’s-complement code is just plain binary.`,
          `最上位ビット b7 = 0 なので、符号付きでも ${dec} のまま。0…127 の正数は 2 進表記がそのまま補数表現になります。`,
          `최상위 비트 b7 = 0이므로 부호 있는 값도 ${dec}로 같습니다. 0…127의 양수는 이진수 표기가 곧 2의 보수 표현입니다.`,
        );

  const ex3Hint =
    digits.length === 1
      ? `${bcd} + 0011 = ${ex3}`
      : L('逐位：BCD 的每位 + 0011', 'Per digit: each BCD nibble + 0011', '各桁ごと：BCD の各 4 ビット + 0011', '자릿수마다: BCD 각 4비트 + 0011');

  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        {/* ---------------- Input & bit weights ---------------- */}
        <PanelCard>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardLabel tone="signal">{L('十进制输入', 'Decimal input', '10 進入力', '10진수 입력')}</CardLabel>
            <span className="font-mono text-[10px] font-semibold text-ink/40">0 … 255 · 8-bit</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDec((v) => clamp(v - 1, 0, MAX))}
                disabled={dec <= 0}
                aria-label={L('减 1', 'Decrease by 1', '1 減らす', '1 감소')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-all hover:border-ink/40 active:scale-95 disabled:pointer-events-none disabled:opacity-35"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <input
                type="number"
                min={0}
                max={MAX}
                step={1}
                value={dec}
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  if (Number.isFinite(n)) setDec(clamp(Math.round(n), 0, MAX));
                }}
                aria-label={L('十进制数', 'Decimal value', '10 進数の値', '10진수 값')}
                className="h-14 w-[7.5rem] rounded-2xl border border-ink/15 bg-white px-2 text-center font-mono text-3xl font-bold text-ink outline-none transition-colors focus:border-ink/45"
              />
              <button
                type="button"
                onClick={() => setDec((v) => clamp(v + 1, 0, MAX))}
                disabled={dec >= MAX}
                aria-label={L('加 1', 'Increase by 1', '1 増やす', '1 증가')}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-all hover:border-ink/40 active:scale-95 disabled:pointer-events-none disabled:opacity-35"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-sm font-bold tracking-wide text-ink">
                (DEC) <span className="text-signal-dark">{dec}</span>
              </div>
              <div className="mt-0.5 text-[11px] text-ink/45">
                {L('步进按钮每次 ±1，输入框可直接键入 0–255', 'Step ±1, or type any value from 0 to 255', '±1 ずつ増減、または 0–255 を直接入力', '±1씩 조절하거나 0–255를 직접 입력')}
              </div>
            </div>
          </div>

          <div className="mt-5">
            <Slider
              label={L('十进制滑块', 'Decimal slider', '10 進スライダー', '10진수 슬라이더')}
              value={dec}
              min={0}
              max={MAX}
              step={1}
              onChange={setDec}
              color="signal"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">
              {L('预设值', 'Presets', 'プリセット', '프리셋')}
            </span>
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setDec(p)}
                aria-pressed={dec === p}
                className={cn(
                  'min-w-[2.7rem] rounded-full border px-3 py-1 font-mono text-xs font-bold transition-all active:scale-95',
                  dec === p
                    ? 'border-ink bg-ink text-paper-50 shadow-sm'
                    : 'border-ink/12 bg-white/75 text-ink/65 hover:border-ink/35 hover:text-ink',
                )}
              >
                {p}
              </button>
            ))}
          </div>

          <div className="mt-6 border-t border-ink/10 pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <CardLabel tone="logic">{L('位权可视化 b7…b0', 'Bit weights b7…b0', 'ビット重み b7…b0', '비트 가중치 b7…b0')}</CardLabel>
              <span className="text-[11px] text-ink/45">
                {L('点击任意一位可翻转 0 / 1', 'Click any bit to flip 0 / 1', '各ビットをクリックで 0 / 1 反転', '비트를 클릭해 0 / 1 전환')}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-8 gap-1.5 sm:gap-2.5">
              {WEIGHTS.map((weight, i) => {
                const bit = bits[i] === '1' ? 1 : 0;
                return (
                  <button
                    key={weight}
                    type="button"
                    onClick={() => toggleBit(i)}
                    aria-pressed={bit === 1}
                    aria-label={`b${7 - i} (${weight}): ${bit}`}
                    className="group flex flex-col items-center gap-1.5"
                  >
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-ink/40">b{7 - i}</span>
                    <span
                      className={cn(
                        'flex h-11 w-full items-center justify-center rounded-xl border font-mono text-xl font-bold transition-all active:scale-95 sm:h-14',
                        bit
                          ? 'border-transparent bg-logic text-white shadow-[0_8px_18px_-8px_rgba(61,91,217,0.8)]'
                          : 'border-ink/10 bg-white text-ink/25 group-hover:border-ink/35 group-hover:text-ink/45',
                      )}
                    >
                      {bit}
                    </span>
                    <span className={cn('font-mono text-[10px] font-semibold', bit ? 'text-logic-dark' : 'text-ink/35')}>
                      {weight}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl bg-logic-soft/60 px-3 py-2 font-mono text-[12px] font-semibold text-logic-dark">
              <span className="text-[10px] uppercase tracking-[0.16em] text-logic-dark/60">
                {L('位权展开', 'Weighted sum', '重みの和', '가중치 합')}
              </span>
              <span className="break-words text-ink/75">{litWeights.length ? litWeights.join(' + ') : '0'}</span>
              <span className="text-ink/35">=</span>
              <span className="text-ink">{dec}</span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <CodeInput
                label={L('二进制输入 BIN', 'Binary input · BIN', '2 進入力 · BIN', '2진수 입력 · BIN')}
                display={bits}
                onCommit={setDec}
                sanitize={(raw) => raw.replace(/[^01]/g, '')}
                parse={(clean) => parseInt(clean, 2)}
                maxLen={8}
                prefix="0b"
                numeric
              />
              <CodeInput
                label={L('十六进制输入 HEX', 'Hex input · HEX', '16 進入力 · HEX', '16진수 입력 · HEX')}
                display={hex}
                onCommit={setDec}
                sanitize={(raw) => raw.toUpperCase().replace(/[^0-9A-F]/g, '')}
                parse={(clean) => parseInt(clean, 16)}
                maxLen={2}
                prefix="0x"
              />
            </div>
          </div>
        </PanelCard>

        {/* ---------------- Outputs ---------------- */}
        <div className="flex flex-col gap-5">
          <PanelCard>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardLabel tone="logic">{L('编码结果', 'Encoded outputs', '変換結果', '변환 결과')}</CardLabel>
              <span className="text-[11px] text-ink/45">
                {L('与输入实时同步', 'Live-synced with the input', '入力とリアルタイム同期', '입력과 실시간 동기화')}
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <CodeTile
                label={L('二进制', 'Binary', '2 進数', '2진수')}
                tag="BIN"
                value={groupedBits}
                hint={L('8 位无符号：高 4 位 · 低 4 位', '8-bit unsigned: high nibble · low nibble', '8 ビット符号なし：上位 4 ビット · 下位 4 ビット', '8비트 부호 없음: 상위 4비트 · 하위 4비트')}
                accent={ACCENT.binary}
              />
              <CodeTile
                label={L('八进制', 'Octal', '8 進数', '8진수')}
                tag="OCT"
                value={oct}
                hint={L('3 位八进制（0–377），十六进制为 0x 前缀', '3-digit octal (0–377); hex uses a 0x prefix', '3 桁の 8 進数（0–377）、16 進数は 0x 表記', '3자리 8진수(0–377), 16진수는 0x 접두사')}
                accent={ACCENT.octal}
              />
              <CodeTile
                label={L('十六进制', 'Hexadecimal', '16 進数', '16진수')}
                tag="HEX"
                value={hex}
                hint={`0x${hex} · ${L('2 位十六进制', '2 hex digits', '2 桁の 16 進数', '2자리 16진수')}`}
                accent={ACCENT.hex}
              />
              <CodeTile
                label="8421 BCD"
                tag={L('逐位编码', 'per digit', '桁ごと', '자릿수별')}
                value={bcd}
                hint={L('每个十进制数字单独换成 4 位二进制', 'Each decimal digit becomes its own 4-bit nibble', '10 進の各桁を 4 ビットずつに変換', '10진수 각 자리를 4비트씩 변환')}
                accent={ACCENT.bcd}
              />
              <CodeTile
                label={L('余 3 码', 'Excess-3', '3 余りコード', '엑세스-3 코드')}
                tag="+0011"
                value={ex3}
                hint={ex3Hint}
                accent={ACCENT.ex3}
              />
              <CodeTile
                label={L('格雷码', 'Gray code', 'グレイコード', '그레이 코드')}
                tag="B ⊕ (B>>1)"
                value={grayGrouped}
                hint={L('相邻两个数只差 1 位，适合跨时钟域计数', 'Adjacent values differ in one bit — handy for crossings', '隣り合う値が 1 ビットだけ異なる（非同期境界に便利）', '이웃한 값이 1비트만 달라 클록 경계 전달에 유리')}
                accent={ACCENT.gray}
              />
            </div>
          </PanelCard>

          {/* ---------------- Two's complement ---------------- */}
          <section className="relative overflow-hidden rounded-3xl bg-ink p-5 text-paper-50 shadow-card sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
                backgroundSize: '26px 26px',
              }}
            />
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-signal/25 blur-3xl" />
            <div className="relative">
              <CardLabel className="!text-signal-light">
                {L('8 位补码 · 有符号读数', 'Two’s complement · 8-bit signed', '8 ビット補数 · 符号付き', '8비트 2의 보수 · 부호 있는 값')}
              </CardLabel>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/45">
                    {L('无符号读数', 'Unsigned reading', '符号なしの値', '부호 없는 값')}
                  </div>
                  <div className="mt-1 font-mono text-3xl font-bold leading-none">{dec}</div>
                  <div className="mt-1.5 font-mono text-[10px] text-paper/45">0 … 255</div>
                </div>
                <div className="rounded-2xl border border-signal/30 bg-signal/15 px-4 py-3">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/55">
                    {L('补码有符号读数', 'Signed reading (two’s complement)', '補数の符号付きの値', '2의 보수 부호 있는 값')}
                  </div>
                  <div className="mt-1 font-mono text-3xl font-bold leading-none text-signal-light">{signed}</div>
                  <div className="mt-1.5 font-mono text-[10px] text-paper/50">−128 … 127</div>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-paper/75">{decNote}</p>

              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2.5 text-[11.5px] leading-relaxed text-paper/65">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-volt-light" aria-hidden="true" />
                <span>
                  {L(
                    '溢出提示：8 位补码只能表示 −128…127。127 + 1 会回绕成 −128（0111 1111 + 1 = 1000 0000），符号瞬间反转，这就是有符号溢出。',
                    'Overflow note: 8-bit two’s complement spans −128…127. 127 + 1 wraps around to −128 (0111 1111 + 1 = 1000 0000) — the sign flips, which is signed overflow.',
                    'オーバーフロー注意：8 ビット補数の範囲は −128…127。127 + 1 は −128 に回り込みます（0111 1111 + 1 = 1000 0000）。符号が反転するのが符号付きオーバーフローです。',
                    '오버플로 주의: 8비트 2의 보수 범위는 −128…127입니다. 127 + 1은 −128로 되돌아갑니다(0111 1111 + 1 = 1000 0000). 부호가 뒤집히는 것이 바로 부호 있는 오버플로입니다.',
                  )}
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ---------------- Worked example ---------------- */}
      <PanelCard>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardLabel tone="volt">
            {L('分步演算 · 当前数值', 'Step by step · current value', 'ステップごとの計算 · 現在の値', '단계별 계산 · 현재 값')}
          </CardLabel>
          <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[11px] font-bold text-paper-50">
            {L('十进制', 'Decimal', '10 進', '10진수')} {dec}
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <StepCard
            index={1}
            title={L('位权展开 → 二进制', 'Weights → binary', '重み展開 → 2 進数', '가중치 전개 → 2진수')}
            formula={`${dec} = ${litWeights.length ? litWeights.join(' + ') : '0'}  →  ${groupedBits}`}
          />
          <StepCard
            index={2}
            title="8421 BCD"
            formula={digits.map((d, i) => `${d} → ${bcdDigits[i]}`).join('   ·   ')}
          />
          <StepCard
            index={3}
            title={L('余 3 码 = BCD + 0011', 'Excess-3 = BCD + 0011', '3 余り = BCD + 0011', '엑세스-3 = BCD + 0011')}
            formula={digits.length === 1 ? `${bcdDigits[0]} + 0011 = ${ex3Digits[0]}` : ex3Digits.map((e, i) => `${bcdDigits[i]} + 0011 = ${e}`).join('   ·   ')}
          />
          <StepCard
            index={4}
            title={L('格雷码 = B ⊕ (B >> 1)', 'Gray = B ⊕ (B >> 1)', 'グレイ = B ⊕ (B >> 1)', '그레이 = B ⊕ (B >> 1)')}
            formula={`${group4(bits)} ⊕ ${group4(toBits(dec >> 1, 8))} = ${grayGrouped}`}
          />
        </div>
      </PanelCard>

      <QuickRules
        items={[
          <>
            <RuleStrong>8421 BCD {L('是逐位编码，不是普通二进制：', 'is per-digit, not plain binary: ', 'は桁ごとの符号で、通常の 2 進数とは別物：', '는 자릿수별 코드로 일반 이진수와 다릅니다: ')}</RuleStrong>
            <Mono>42 → 0100 0010</Mono>
            {L('，而不是 ', ', not ', '（', '이지 ')}
            <Mono>0010 1010</Mono>
            {L('。', '.', ' ではない。', '가 아닙니다.')}
          </>,
          <>
            <RuleStrong>{L('余 3 码', 'Excess-3', '3 余りコード', '엑세스-3 코드')}</RuleStrong>
            {L(' = 8421 BCD 逐位 + 0011，是自补码：按位取反就得到 9 的补码编码。', ' = 8421 BCD + 0011 per digit. It is self-complementing: inverting all bits gives the 9’s-complement code.', ' = 8421 BCD の各桁 + 0011。自己補数符号で、全ビット反転が 9 の補数表現になります。', ' = 8421 BCD 각 자리 + 0011. 자가 보수 코드라서 비트를 모두 뒤집으면 9의 보수 표현이 됩니다.')}
          </>,
          <>
            <RuleStrong>{L('格雷码', 'Gray code', 'グレイコード', '그레이 코드')}</RuleStrong>
            <Mono>{' = B ⊕ (B >> 1)'}</Mono>
            {L('，相邻码字只差 1 位；反过来可逐位异或还原二进制。', ' — adjacent codewords differ by exactly one bit; XOR back bit by bit to recover binary.', ' — 隣り合う符号語は 1 ビットだけ異なります。逆変換は上位から順に XOR で戻せます。', ' — 이웃한 코드워드가 정확히 1비트만 다릅니다. 역변환은 상위 비트부터 XOR로 되돌립니다.')}
          </>,
          <>
            <RuleStrong>{L('8 位补码范围 −128…127：', '8-bit two’s complement spans −128…127: ', '8 ビット補数の範囲は −128…127：', '8비트 2의 보수 범위는 −128…127: ')}</RuleStrong>
            <Mono>−1 = 1111 1111</Mono>
            {' · '}
            <Mono>−128 = 1000 0000</Mono>
            {L('；超出范围回绕即溢出。', '; wrapping past the range is overflow.', '。範囲を超えて回り込むとオーバーフロー。', '. 범위를 넘어 되돌아가면 오버플로입니다.')}
          </>,
        ]}
      />
    </div>
  );
}
