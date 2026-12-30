import { useState, type ReactNode } from 'react';
import { Binary, Minus, Plus } from 'lucide-react';
import { useL } from '../../i18n/LanguageContext';
import { clamp, cn } from '../../lib/utils';
import { bcd8421, bin, excess3, grayCode, toTwosComplement } from './logicCore';
import { ExamTip, PanelLabel, ToolHeading } from './labKit';

const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
const PRESETS = [0, 7, 42, 100, 127, 128, 200, 255];

type Tone = 'teal' | 'logic' | 'signal' | 'volt';

const TONE: Record<Tone, { dot: string; text: string; chip: string; big: string }> = {
  teal: {
    dot: 'bg-current',
    text: 'text-current-dark',
    chip: 'border-current/20 bg-current-soft/60 text-current-dark',
    big: 'text-current-dark',
  },
  logic: {
    dot: 'bg-logic',
    text: 'text-logic-dark',
    chip: 'border-logic/20 bg-logic-soft/70 text-logic-dark',
    big: 'text-logic-dark',
  },
  signal: {
    dot: 'bg-signal',
    text: 'text-signal-dark',
    chip: 'border-signal/25 bg-signal-soft/70 text-signal-dark',
    big: 'text-signal-dark',
  },
  volt: {
    dot: 'bg-volt',
    text: 'text-volt-dark',
    chip: 'border-volt/35 bg-volt-soft/70 text-volt-dark',
    big: 'text-volt-dark',
  },
};

function CodeCard({
  label,
  tone,
  value,
  hint,
  children,
}: {
  label: ReactNode;
  tone: Tone;
  value: ReactNode;
  hint?: ReactNode;
  children?: ReactNode;
}) {
  const t = TONE[tone];
  return (
    <div className="flex flex-col rounded-2xl border border-ink/10 bg-white/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <PanelLabel>{label}</PanelLabel>
        <span className={cn('h-2 w-2 rounded-full', t.dot)} aria-hidden="true" />
      </div>
      <div className={cn('mt-2 break-all font-mono text-[24px] font-bold leading-tight tracking-tight sm:text-[27px]', t.big)}>
        {value}
      </div>
      {children ? <div className="mt-3">{children}</div> : null}
      {hint ? <div className="mt-3 text-[11.5px] leading-relaxed text-ink/55">{hint}</div> : null}
    </div>
  );
}

function BitGroups({
  groups,
  captions,
  tone,
}: {
  groups: string[];
  captions: string[];
  tone: Tone;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {groups.map((g, i) => (
        <div
          key={`${g}-${i}`}
          className={cn('flex min-w-[2.6rem] flex-col items-center rounded-lg border px-1.5 py-1', TONE[tone].chip)}
        >
          <span className="font-mono text-[12px] font-bold leading-none tracking-wide">{g}</span>
          <span className="mt-1 font-mono text-[9px] font-semibold uppercase leading-none opacity-70">
            {captions[i]}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ConvertTool() {
  const L = useL();
  const [n, setN] = useState(42);
  const [raw, setRaw] = useState('42');

  const binary = bin(n, 8);
  const bits = binary.split('').map((c) => (c === '1' ? 1 : 0));
  const gray = grayCode(n);
  const grayBits = bin(gray, 8);
  const bcd = bcd8421(n);
  const xs3 = excess3(n);
  const negBits = toTwosComplement(n);
  const signedValue = n > 127 ? n - 256 : n;

  const digits = String(n).split('').map(Number);
  const octGroups = bin(n, 9).match(/.{3}/g) ?? ['000', '000', '000'];
  const hexGroups = bin(n, 8).match(/.{4}/g) ?? ['0000', '0000'];
  const octCaptions = octGroups.map((g) => parseInt(g, 2).toString(8));
  const hexCaptions = hexGroups.map((g) => parseInt(g, 2).toString(16).toUpperCase());

  const commit = (next: number) => {
    const c = clamp(Math.round(next), 0, 255);
    setN(c);
    setRaw(String(c));
  };

  const onRawChange = (v: string) => {
    const cleaned = v.replace(/[^\d]/g, '').slice(0, 3);
    setRaw(cleaned);
    if (cleaned !== '') {
      const parsed = parseInt(cleaned, 10);
      if (parsed >= 0 && parsed <= 255) setN(parsed);
    }
  };

  const rawNum = raw === '' ? NaN : parseInt(raw, 10);
  const invalid = raw !== '' && (Number.isNaN(rawNum) || rawNum < 0 || rawNum > 255);

  const sumTerms = WEIGHTS.filter((w) => (n & w) !== 0);
  const sumLine = sumTerms.length === 0 ? '0' : sumTerms.join(' + ');

  const inputLabel = L('十进制输入', 'Decimal input', '10 進数入力', '10진수 입력');

  return (
    <div className="space-y-5">
      <ToolHeading
        index="01"
        icon={<Binary className="h-6 w-6" aria-hidden="true" />}
        title={L('进制与码制', 'Bases & Codes', '基数と符号', '진법과 코드')}
        desc={L(
          '输入一个 0–255 的十进制数，同时看到二进制、八进制、十六进制、8421 BCD、余 3 码与格雷码；点击二进制位还能直接翻转数值。',
          'Type a decimal number from 0 to 255 and watch binary, octal, hex, 8421 BCD, excess-3, and Gray code update together. Tap any binary bit to flip it.',
          '0〜255 の 10 進数を入力すると、2 進数・8 進数・16 進数・8421 BCD・3 余りコード・グレイコードが同時に更新されます。2 進数のビットを押して反転もできます。',
          '0–255 사이의 10진수를 입력하면 2진수, 8진수, 16진수, 8421 BCD, 엑세스-3, 그레이 코드가 함께 갱신됩니다. 2진수 비트를 눌러 값을 뒤집을 수도 있습니다.',
        )}
      />

      {/* Input console */}
      <section className="relative overflow-hidden rounded-2xl border border-ink/10 bg-paper-50 shadow-card">
        <div className="paper-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative flex flex-col gap-5 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2">
            <label htmlFor="dec-input" className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/50">
              {inputLabel} · 0–255
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => commit(n - 1)}
                disabled={n <= 0}
                aria-label={L('减 1', 'Decrease by 1', '1 減らす', '1 감소')}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink/15 bg-white/80 text-ink/70 transition-colors hover:border-ink/35 hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="relative">
                <input
                  id="dec-input"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={raw}
                  onChange={(e) => onRawChange(e.target.value)}
                  onBlur={() => setRaw(String(n))}
                  aria-invalid={invalid}
                  aria-describedby="dec-input-hint"
                  className={cn(
                    'h-14 w-[7.25rem] rounded-xl border-2 bg-white px-3 text-center font-mono text-[30px] font-bold leading-none tracking-tight text-ink shadow-inner outline-none transition-colors sm:w-36 sm:text-[34px]',
                    invalid
                      ? 'border-signal focus:border-signal'
                      : 'border-ink/15 focus:border-logic',
                  )}
                />
              </div>
              <button
                type="button"
                onClick={() => commit(n + 1)}
                disabled={n >= 255}
                aria-label={L('加 1', 'Increase by 1', '1 増やす', '1 증가')}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink/15 bg-white/80 text-ink/70 transition-colors hover:border-ink/35 hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p
              id="dec-input-hint"
              className={cn('min-h-[1.1rem] text-[11.5px]', invalid ? 'font-medium text-signal-dark' : 'text-ink/45')}
            >
              {raw === ''
                ? L('输入 0–255 的整数；留空时保持上一个值。', 'Enter an integer 0–255; leaving it blank keeps the previous value.', '0〜255 の整数を入力（空欄なら前の値を保持）。', '0–255 정수를 입력하세요. 비우면 이전 값을 유지합니다.')
                : invalid
                  ? L('超出范围：只支持 0–255，失焦后恢复为当前值。', 'Out of range: only 0–255 is supported; blur to restore the current value.', '範囲外：0〜255 のみ対応。フォーカスを外すと現在値に戻ります。', '범위를 벗어났습니다. 0–255만 지원하며 포커스를 벗어나면 현재 값으로 돌아갑니다.')
                  : L('改动立即生效，所有进制与码制同步刷新。', 'Changes apply instantly and refresh every base and code.', '変更は即座に反映され、すべての基数と符号が更新されます。', '변경 즉시 모든 진법과 코드가 갱신됩니다.')}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink/50">
              {L('常用数值', 'Quick picks', 'よく使う値', '자주 쓰는 값')}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => commit(p)}
                  aria-pressed={n === p}
                  className={cn(
                    'rounded-full border px-3 py-1.5 font-mono text-xs font-bold transition-all',
                    n === p
                      ? 'border-ink bg-ink text-paper-50 shadow-sm'
                      : 'border-ink/15 bg-white/70 text-ink/65 hover:border-ink/35 hover:text-ink',
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Binary + bit weights */}
      <section className="rounded-2xl border border-ink/10 bg-[#fbfaf6] p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1.5">
          <div>
            <PanelLabel>{L('8 位二进制 · 位权可视化', '8-bit binary · bit weights', '8 ビット 2 進数・位の重み', '8비트 2진수 · 자릿값')}</PanelLabel>
            <div className="mt-1 font-mono text-[26px] font-bold leading-none tracking-[0.12em] text-ink sm:text-[32px]">
              {bits.map((b, i) => (
                <span key={i} className={b === 1 ? 'text-ink' : 'text-ink/22'}>
                  {b}
                </span>
              ))}
            </div>
          </div>
          <span className="rounded-full border border-logic/20 bg-logic-soft/70 px-3 py-1 text-[11px] font-semibold text-logic-dark">
            {L('点击任意位即可翻转', 'Tap any bit to toggle it', 'ビットを押して反転', '비트를 눌러 반전')}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-8 gap-1 sm:gap-2">
          {bits.map((b, i) => {
            const w = WEIGHTS[i];
            return (
              <button
                key={w}
                type="button"
                onClick={() => commit(n ^ w)}
                aria-pressed={b === 1}
                aria-label={L(`位权 ${w}：当前 ${b}，点击翻转`, `Bit weight ${w}: currently ${b}, click to toggle`, `重み ${w}：現在 ${b}、押して反転`, `가중치 ${w}: 현재 ${b}, 눌러서 반전`)}
                className={cn(
                  'group flex flex-col items-center rounded-xl border px-1 pb-2 pt-1.5 transition-all active:scale-95 sm:rounded-2xl sm:px-2 sm:pb-3 sm:pt-2',
                  b === 1
                    ? 'border-transparent bg-logic text-white shadow-[0_8px_18px_-8px_rgba(61,91,217,0.75)]'
                    : 'border-ink/12 bg-white text-ink/40 hover:border-ink/30 hover:text-ink/70',
                )}
              >
                <span className={cn('font-mono text-[9.5px] font-semibold leading-none sm:text-[11px]', b === 1 ? 'text-white/75' : 'text-ink/40')}>
                  {w}
                </span>
                <span className="mt-1 font-mono text-[22px] font-bold leading-none sm:mt-1.5 sm:text-[32px]">{b}</span>
                <span
                  className={cn(
                    'mt-1.5 h-1 w-full rounded-full transition-colors sm:mt-2',
                    b === 1 ? 'bg-white/70' : 'bg-ink/10',
                  )}
                  aria-hidden="true"
                />
                <span className={cn('mt-1 hidden font-mono text-[9px] leading-none sm:block', b === 1 ? 'text-white/70' : 'text-ink/30')}>
                  {b === 1 ? `+${w}` : '0'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-ink/10 bg-white/70 px-3.5 py-2.5 font-mono text-[12.5px] text-ink/65">
          <span className="font-sans text-[11.5px] font-semibold text-ink/45">
            {L('按位权展开', 'Weighted sum', '重みで展開', '가중치 전개')}
          </span>
          <span className="font-bold text-ink">{n}</span>
          <span className="text-ink/35">=</span>
          <span className="break-all text-ink/75">{sumLine}</span>
        </div>
      </section>

      {/* Positional bases + Gray */}
      <div className="grid gap-4 md:grid-cols-3">
        <CodeCard
          label={L('八进制 Octal', 'Octal', '8 進数 Octal', '8진수 Octal')}
          tone="teal"
          value={n.toString(8).padStart(3, '0')}
          hint={L('从右往左每 3 位二进制合成 1 位八进制（不足补 0）。', 'Group binary in threes from the right; each group becomes one octal digit.', '右から 3 ビットずつまとめると 1 桁の 8 進数になります。', '오른쪽부터 2진수를 3비트씩 묶으면 8진수 한 자리가 됩니다.')}
        >
          <BitGroups groups={octGroups} captions={octCaptions} tone="teal" />
        </CodeCard>

        <CodeCard
          label={L('十六进制 Hex', 'Hexadecimal', '16 進数 Hex', '16진수 Hex')}
          tone="logic"
          value={n.toString(16).toUpperCase().padStart(2, '0')}
          hint={L('每 4 位二进制合成 1 位十六进制；A–F 分别代表 10–15。', 'Every 4 binary bits make one hex digit; A–F stand for 10–15.', '4 ビットごとに 1 桁の 16 進数。A〜F は 10〜15 を表します。', '2진수 4비트가 16진수 한 자리이며 A–F는 10–15를 뜻합니다.')}
        >
          <BitGroups groups={hexGroups} captions={hexCaptions} tone="logic" />
        </CodeCard>

        <CodeCard
          label={L('格雷码 Gray', 'Gray code', 'グレイコード', '그레이 코드')}
          tone="signal"
          value={grayBits}
          hint={
            <>
              {L('公式', 'Formula', '式', '공식')}{' '}
              <span className="font-mono font-semibold text-ink/70">G = B ⊕ (B &gt;&gt; 1)</span>
              {' · '}
              {L('相邻两数仅 1 位不同，可减少翻转毛刺。', 'Neighboring codes differ in exactly one bit, which suppresses switching glitches.', '隣り合う符号は 1 ビットだけ異なり、切替時のグリッチを抑えます。', '이웃한 코드는 단 1비트만 달라 스위칭 글리치를 줄입니다.')}
            </>
          }
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11.5px] text-ink/55">
            <span>
              B = <span className="font-semibold text-ink/80">{binary}</span>
            </span>
            <span className="text-ink/25">→</span>
            <span>
              G = <span className="font-semibold text-signal-dark">{grayBits}</span>
              <span className="ml-1.5 text-ink/45">({gray})</span>
            </span>
          </div>
        </CodeCard>
      </div>

      {/* BCD + Excess-3 */}
      <div className="grid gap-4 md:grid-cols-2">
        <CodeCard
          label={L('8421 BCD 码', '8421 BCD code', '8421 BCD コード', '8421 BCD 코드')}
          tone="volt"
          value={bcd.join(' ')}
          hint={L('用 4 位二进制分别表示每一位十进制数（0–9），不是把整个数直接转成二进制。', 'Each decimal digit gets its own 4-bit binary group (0–9); this is not the plain binary value of the whole number.', '10 進数の各桁を 4 ビットずつ個別に表します（0〜9）。数全体を 2 進数にしたものではありません。', '10진수 각 자릿수를 4비트씩 따로 표현합니다(0–9). 수 전체를 이진수로 바꾼 것과는 다릅니다.')}
        >
          <BitGroups groups={bcd} captions={digits.map(String)} tone="volt" />
        </CodeCard>

        <CodeCard
          label={L('余 3 码 Excess-3', 'Excess-3 code', '3 余りコード', '엑세스-3 코드')}
          tone="signal"
          value={xs3.join(' ')}
          hint={L('每位十进制数先加 3，再按 8421 BCD 编码；把各位取反就得到对 9 的补码（自补码）。', 'Add 3 to each decimal digit, then BCD-encode it. Inverting every bit gives the 9’s complement (self-complementing).', '各桁に 3 を加えてから 8421 BCD で符号化。全ビットを反転すると 9 の補数になります（自己補数符号）。', '각 10진수 자릿수에 3을 더한 뒤 8421 BCD로 부호화합니다. 모든 비트를 반전하면 9의 보수가 됩니다(자기 보수 코드).')}
        >
          <BitGroups groups={xs3} captions={digits.map(String)} tone="signal" />
        </CodeCard>
      </div>

      {/* Two's complement note */}
      <section className="overflow-hidden rounded-2xl border border-ink/10 bg-ink text-paper-50">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-paper/55">
            {L('补码便签 · 8 位有符号数', "Two’s complement note · 8-bit signed", '補数メモ · 8 ビット符号付き', '2의 보수 메모 · 8비트 부호 있는 수')}
          </div>
          <span className="rounded-full border border-current-light/30 bg-current/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-current-light">
            −128 … +127
          </span>
        </div>
        <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[1.15fr_1fr]">
          <div className="space-y-2.5 font-mono text-[12.5px] leading-relaxed">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="w-24 shrink-0 text-paper/45">{L('当前 8 位', 'Current 8 bits', '現在の 8 ビット', '현재 8비트')}</span>
              <span className="font-bold tracking-wider text-paper">{binary}</span>
              <span className="text-paper/40">→</span>
              <span className="text-paper/75">
                {L(`无符号 ${n} · 有符号 ${signedValue >= 0 ? '+' : ''}${signedValue}`, `unsigned ${n} · signed ${signedValue >= 0 ? '+' : ''}${signedValue}`, `符号なし ${n}・符号付き ${signedValue >= 0 ? '+' : ''}${signedValue}`, `부호 없음 ${n} · 부호 있음 ${signedValue >= 0 ? '+' : ''}${signedValue}`)}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="w-24 shrink-0 text-paper/45">{L('−n 的补码', 'Two’s comp. of −n', '−n の補数', '−n의 2의 보수')}</span>
              <span className="tracking-wider text-paper/70">~{binary} + 1</span>
              <span className="text-paper/40">=</span>
              <span className="rounded-md bg-signal/25 px-2 py-0.5 font-bold tracking-wider text-signal-light">{negBits}</span>
              <span className="text-paper/55">
                {n === 0
                  ? L('（仍为 0，最高位进位舍去）', '(still 0; carry out is discarded)', '（0 のまま。最上位の桁上がりは捨てる）', '(0 유지, 최상위 올림수는 버림)')
                  : `= −${n}`}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-paper/55">
              <span className="w-24 shrink-0 text-paper/45">{L('最高位权值', 'MSB weight', '最上位ビットの重み', '최상위 비트 가중치')}</span>
              <span>
                −128{binary[0] === '1' ? ` + ${n - 128} = ${n - 128}` : ' + …'}
              </span>
            </div>
          </div>
          <div className="space-y-2 text-[12.5px] leading-relaxed text-paper/70">
            <p>
              {L(
                '8 位补码把最高位看作负权 −2⁷ = −128，其余位仍是正权。因此 1000 0000 表示 −128，而不是 −0。',
                'In 8-bit two’s complement the MSB carries weight −2⁷ = −128 while the other bits stay positive, so 1000 0000 means −128, not −0.',
                '8 ビット補数では最上位ビットを −2⁷ = −128 の重みとして扱い、他のビットは正の重みです。したがって 1000 0000 は −128 を表します。',
                '8비트 2의 보수에서 최상위 비트는 −2⁷ = −128의 가중치를 가지고 나머지는 양의 가중치입니다. 따라서 1000 0000은 −128을 뜻합니다.',
              )}
            </p>
            <p>
              {L(
                '求一个数的相反数：按位取反再加 1（连同符号位一起变）。0 的补码仍是 0000 0000；128 取负后还是 1000 0000，这是范围内唯一的特例。',
                'To negate a number: invert every bit, then add 1. Zero stays 0000 0000; negating 128 returns 1000 0000 again — the one in-range exception.',
                '負の数を作るには全ビットを反転して 1 を加えます。0 は 0000 0000 のまま、128 を負にしても 1000 0000 に戻るのが範囲内で唯一の例外です。',
                '음수를 만들려면 모든 비트를 반전한 뒤 1을 더합니다. 0은 0000 0000 그대로이고, 128을 부정하면 다시 1000 0000이 되는 것이 범위 내 유일한 예외입니다.',
              )}
            </p>
          </div>
        </div>
      </section>

      <ExamTip>
        {L(
          'BCD 与十六进制长得像，但规则不同：42 的 BCD 是 0100 0010，十六进制是 2A。还要分清“按权展开”和“按组切分”：二进制转八进制每 3 位一组，转十六进制每 4 位一组，都是从右往左切、左边不够补 0；格雷码则记住 G = B ⊕ (B >> 1)，相邻码只变 1 位。',
          'BCD looks like hex but follows different rules: 42 is 0100 0010 in BCD and 2A in hex. Keep the two conversions straight: binary → octal groups 3 bits from the right, binary → hex groups 4 bits, padding the left with zeros. For Gray code remember G = B ⊕ (B >> 1): adjacent codes differ by only one bit.',
          'BCD は 16 進数に似ていますが別物です：42 の BCD は 0100 0010、16 進数は 2A です。2 進数→8 進数は右から 3 ビット、16 進数は 4 ビットずつ区切り、左側は 0 で埋めます。グレイコードは G = B ⊕ (B >> 1) を覚え、隣り合う符号が 1 ビットだけ異なることを押さえます。',
          'BCD는 16진수와 비슷해 보이지만 규칙이 다릅니다. 42의 BCD는 0100 0010이고 16진수는 2A입니다. 2진수→8진수는 오른쪽부터 3비트, 16진수는 4비트씩 묶고 왼쪽은 0으로 채웁니다. 그레이 코드는 G = B ⊕ (B >> 1)이며 이웃한 코드가 1비트만 다르다는 점을 기억하세요.',
        )}
      </ExamTip>
    </div>
  );
}
