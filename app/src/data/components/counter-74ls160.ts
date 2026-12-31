import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'counter-74ls160',
  course: 'digital',
  category: 'sequential',
  chapter: 'digital-6',
  order: 34,
  level: 'core',
  name: { zh: '74LVC161 / 74161 同步二进制计数器', en: '74LVC161 / 74161 Synchronous Binary Counter', ja: '74LVC161 / 74161 同期バイナリカウンタ', ko: '74LVC161 / 74161 동기 2진 카운터' },
  alias: { zh: '74LVC161 / 74161 / 四位同步二进制计数器 / 74LS160 对照', en: '74LVC161 / 74161 / 4-bit synchronous binary counter / 74LS160 comparison', ja: '74LVC161 / 74161 / 4 ビット同期バイナリカウンタ / 74LS160 対照', ko: '74LVC161 / 74161 / 4비트 동기 2진 카운터 / 74LS160 비교' },
  symbol: 'counter',
  tagline: {
    zh: '四个触发器加同步进位和十进制回零：一片芯片把脉冲数到 10，还能靠反馈变成任意模 N。',
    en: 'Four flip-flops with synchronous carry and decade wrap: one chip counts pulses up to 10 and becomes any modulo-N counter with feedback.',
    ja: '4 個のフリップフロップに同期桁上げと 10 進の折り返しを搭載。1 チップで 10 まで数え、フィードバック次第で任意のモジュロ N カウンタになります。',
    ko: '플립플롭 네 개에 동기 캐리와 십진 순환을 담았습니다. 칩 하나로 10까지 세고, 피드백만 바꾸면 임의의 모듈로-N 카운터가 됩니다.',
  },
  analogy: {
    zh: '把 74LS160 想成一只有 10 格的机械拨盘（0～9）：每来一个时钟脉冲就前进一格，从 9 回到 0 时顺手举起一面小旗（RCO），通知下一位“该你了”。LD′ 像预约装填：可以在第 7 格就设好，但必须等下一个脉冲到来才跳到预设值；CR′ 像紧急复位按钮，一按立刻回 0，根本不等脉冲。把输出的一部分译码后接回 CR′ 或 LD′，就能让它只数 8 格、6 格，变成任意模 N 计数器。',
    en: 'Picture the 74LS160 as a ten-position dial (0–9). Every clock pulse advances it by one, and when it rolls from 9 back to 0 it raises a little flag (RCO) telling the next digit “your turn.” LD′ is a scheduled load: you can set it up while the dial shows 7, but the dial only jumps to the preset value on the next clock pulse; CR′ is an emergency reset that returns to 0 at once, with no clock needed. Decode part of the output and feed it back to CR′ or LD′, and the dial counts only 8 or 6 positions — an arbitrary modulo-N counter.',
    ja: '74LS160 は 0〜9 の 10 目盛りがある機械式ダイヤルだと考えてください。クロックパルスが来るたびに 1 目盛り進み、9 から 0 に戻るときに小さな旗（RCO）を上げて、次の桁に「順番だよ」と知らせます。LD′ は予約ロードです。7 を表示しているうちに予約できますが、実際にプリセット値へ飛ぶのは次のクロックパルスが来たときです。CR′ は緊急リセットで、クロックを待たずに一瞬で 0 に戻します。出力の一部をデコードして CR′ や LD′ に戻せば、8 目盛りや 6 目盛りだけを数える任意モジュロ N カウンタになります。',
    ko: '74LS160을 0~9까지 10칸이 있는 기계식 다이얼이라고 생각해 보세요. 클록 펄스가 올 때마다 한 칸씩 전진하고, 9에서 0으로 돌아갈 때 작은 깃발(RCO)을 들어 다음 자리에게 ‘네 차례야’라고 알려 줍니다. LD′는 예약 로드입니다. 7을 보여 주는 동안 미리 예약해 둘 수 있지만 실제로 미리 정한 값으로 뛰는 것은 다음 클록 펄스가 왔을 때입니다. CR′는 비상 리셋으로, 클록을 기다리지 않고 즉시 0으로 돌아갑니다. 출력 일부를 디코딩해 CR′나 LD′로 되돌리면 8칸, 6칸만 세는 임의 모듈로-N 카운터가 됩니다.',
  },
  overview: {
    zh: '本课程使用 74LVC161/74161 四位同步二进制计数器：模 16 计数，进位输出 TC = CET·Q3Q2Q1Q0，带异步清零 CR′、同步置数 PE′、CEP/CET 使能，典型应用为反馈清零/置数构成模 9、模 12 及两片级联 256 进制（详见第 6 章电路图谱）。下面以 74LS160 十进制计数器作对照，便于理解“同步置数/异步清零”的区别。74LS160 是 4 位同步十进制（8421 BCD）加法计数器：内部 4 个触发器共用时钟 CP，每个上升沿同步更新，状态在 0000～1001 之间循环（模 10），并带异步低有效清零 CR′、同步低有效置数 LD′、两个计数使能 EP/ET 以及进位输出 RCO。它把“计数 + 置数 + 清零 + 级联”做进一片 16 脚芯片，数字钟、频率计、定时器和分频器都用它来数脉冲或产生 10 分频；两片同步级联就能得到 100 进制，配合反馈译码还能构成 24、60 等任意模 N 计数器。最关键的一条是分清 CR′ 和 LD′：CR′ 一低立刻清零（异步），LD′ 要等下一个 CP 上升沿才把 D3～D0 装入（同步）——设计模 N 时，异步清零译码状态 N，同步置数译码状态 N−1。',
    en: 'The course uses the 74LVC161/74161 4-bit synchronous binary counter: modulus-16 counting, carry TC = CET·Q3Q2Q1Q0, asynchronous clear CR′, synchronous load PE′, and CEP/CET enables; typical designs use feedback clear/load for modulo-9 or modulo-12 counters and cascade two chips for 256 states (see the Chapter 6 circuit atlas). The 74LS160 BCD decade counter is included below as a comparison for the same clear/load timing ideas. The 74LS160 is a 4-bit synchronous decade (8421 BCD) up counter: four flip-flops share the clock CP and update together on each rising edge, cycling through 0000–1001 (modulus 10), with an active-low asynchronous clear CR′, an active-low synchronous load LD′, two count enables EP and ET, and a ripple carry output RCO. It packs counting, loading, clearing, and cascading into one 16-pin chip, and digital clocks, frequency meters, timers, and dividers use it to count pulses or divide by 10; two chips cascaded synchronously give 100 states, and feedback decoding turns them into arbitrary modulo-N counters such as 24 or 60. The one rule to master is the difference between CR′ and LD′: CR′ clears at once when low (asynchronous), while LD′ waits for the next rising edge of CP to load D3–D0 (synchronous) — so a modulo-N design decodes state N for asynchronous clear but state N − 1 for synchronous load.',
    ja: '本講義では 74LVC161/74161 の 4 ビット同期バイナリカウンタを使います。モジュロ 16、桁上げ TC = CET·Q3Q2Q1Q0、非同期クリア CR′、同期ロード PE′、CEP/CET イネーブルを備え、フィードバッククリア/ロードでモジュロ 9・12、2 チップカスケードで 256 進を構成します（第 6 章の回路図を参照）。以下では 74LS160 の 10 進カウンタを対照として示します。74LS160 は 4 ビット同期 10 進（8421 BCD）アップカウンタです。内部の 4 個のフリップフロップがクロック CP を共有し、立ち上がりエッジごとに同時に更新して 0000〜1001 を循環します（モジュラス 10）。アクティブ Low の非同期クリア CR′、アクティブ Low の同期ロード LD′、2 つの計数イネーブル EP・ET、桁上げ出力 RCO を備えています。計数・ロード・クリア・カスケードを 16 ピンの 1 チップにまとめており、デジタル時計、周波数計、タイマー、分周器でパルスを数えたり 10 分周したりするのに使われます。2 チップを同期カスケードすれば 100 進になり、フィードバックデコードで 24 進や 60 進などの任意モジュロ N カウンタも作れます。最重要ポイントは CR′ と LD′ の違いです。CR′ は 0 で即座にクリア（非同期）、LD′ は次の CP 立ち上がりエッジで D3〜D0 をロード（同期）するので、モジュロ N の設計では非同期クリアなら状態 N、同期ロードなら状態 N−1 をデコードします。',
    ko: '이 과정에서는 74LVC161/74161 4비트 동기 2진 카운터를 사용합니다. 모듈러스 16, 캐리 TC = CET·Q3Q2Q1Q0, 비동기 클리어 CR′, 동기 로드 PE′, CEP/CET 인에이블을 갖추며, 피드백 클리어/로드로 모듈로 9·12, 2칩 캐스케이드로 256진을 구성합니다(6장 회로 도감 참고). 아래에는 74LS160 십진 카운터를 비교용으로 설명합니다. 74LS160은 4비트 동기 십진(8421 BCD) 업 카운터입니다. 내부의 플립플롭 네 개가 클록 CP를 공유하며 상승 에지마다 동시에 갱신되어 0000~1001을 순환합니다(모듈러스 10). 액티브 로우 비동기 클리어 CR′, 액티브 로우 동기 로드 LD′, 두 개의 계수 인에이블 EP/ET, 캐리 출력 RCO를 갖추고 있습니다. 계수·로드·클리어·캐스케이드를 16핀 칩 하나에 담아, 디지털시계, 주파수계, 타이머, 분주기에서 펄스를 세거나 10분주하는 데 씁니다. 두 칩을 동기 캐스케이드하면 100진이 되고, 피드백 디코딩으로 24진이나 60진 같은 임의 모듈로-N 카운터도 만들 수 있습니다. 가장 중요한 규칙은 CR′와 LD′의 차이입니다. CR′는 0이 되면 즉시 클리어(비동기)되고, LD′는 다음 CP 상승 에지에서 D3~D0를 로드(동기)하므로, 모듈로-N 설계에서는 비동기 클리어라면 상태 N을, 동기 로드라면 상태 N−1을 디코딩합니다.',
  },
  principle: [
    {
      title: { zh: '① 它解决什么问题：把“数到 10 就回 0”做成一片芯片', en: '① The problem it solves: “count to 10, then wrap to 0” on one chip', ja: '① 解決すること：「10 まで数えたら 0 に戻る」を 1 チップに', ko: '① 해결하는 문제: ‘10까지 세고 0으로 돌아가기’를 칩 하나로' },
      text: {
        zh: '用触发器搭计数器需要写激励表、画卡诺图、检查自启动，既费时又容易出错；74LS160 把 4 个共用 CP 的触发器、同步进位逻辑和十进制回零逻辑集成在一起。状态图只有 10 个有效状态：0000→0001→…→1001→0000，对应十进制 0～9，输出 $Q_3Q_2Q_1Q_0$ 就是 8421 BCD 码（$Q_3$ 为最高位）。1010～1111 这 6 个状态不在计数循环中，正常设计绝不会用到；上电时状态不确定，应先让 CR′ 清零或用 LD′ 装入确定初值。因为是同步计数器，所有输出位在同一个 CP 上升沿后一起变化，不像行波计数器那样逐位延迟。',
        en: 'Building a counter from discrete flip-flops means excitation tables, Karnaugh maps, and self-start checks — slow and error-prone. The 74LS160 integrates four flip-flops sharing CP with synchronous carry logic and the decade wrap at 10. Its state diagram has only 10 valid states: 0000→0001→…→1001→0000, that is, decimal 0–9, so outputs $Q_3Q_2Q_1Q_0$ are already 8421 BCD ($Q_3$ is the MSB). The six codes 1010–1111 are outside the loop and never used in a proper design; since the power-up state is unknown, clear with CR′ or load a known value with LD′ first. Because it is synchronous, all output bits change together after one rising edge of CP, with no bit-by-bit ripple delay.',
        ja: 'フリップフロップを並べてカウンタを作ると、励起表、カルノー図、自己起動の確認が必要で時間もかかりミスも起こります。74LS160 は CP を共有する 4 個のフリップフロップに、同期桁上げ論理と 10 で 0 に戻る論理をまとめて集積しています。状態図の有効状態は 0000→0001→…→1001→0000 の 10 個だけで、10 進の 0〜9 に対応します。出力 $Q_3Q_2Q_1Q_0$ はそのまま 8421 BCD コードです（$Q_3$ が最上位）。1010〜1111 の 6 状態は計数ループ外で、正しい設計では使いません。電源投入時の状態は不定なので、まず CR′ でクリアするか LD′ で既知の値をロードします。同期カウンタなので、全出力ビットは同じ CP 立ち上がりエッジの後にそろって変化し、リップルカウンタのようなビットごとの遅延はありません。',
        ko: '플립플롭을 늘어놓아 카운터를 만들려면 여기표, 카르노 맵, 자동 복귀 검사가 필요해 느리고 실수하기 쉽습니다. 74LS160은 CP를 공유하는 플립플롭 네 개에 동기 캐리 논리와 10에서 0으로 돌아가는 논리를 함께 집적했습니다. 상태도에는 0000→0001→…→1001→0000의 유효 상태 10개만 있고 십진 0~9에 대응합니다. 출력 $Q_3Q_2Q_1Q_0$는 그대로 8421 BCD 코드입니다($Q_3$가 최상위 비트). 1010~1111의 6개 상태는 계수 루프 밖이라 정상 설계에서는 쓰지 않습니다. 전원을 켰을 때 상태는 정해져 있지 않으므로 먼저 CR′로 클리어하거나 LD′로 정해진 값을 로드해야 합니다. 동기 카운터이므로 모든 출력 비트가 같은 CP 상승 에지 뒤에 함께 변하며, 리플 카운터처럼 비트마다 지연이 쌓이지 않습니다.',
      },
    },
    {
      title: { zh: '② 完整功能表：CR′ > LD′ > 计数/保持', en: '② The full function table: CR′ > LD′ > count/hold', ja: '② 完全な機能表：CR′ ＞ LD′ ＞ 計数／保持', ko: '② 전체 기능표: CR′ > LD′ > 계수/유지' },
      text: {
        zh: '按优先级读功能表：① CR′=0 时异步清零，$Q_3Q_2Q_1Q_0=0000$，不需要 CP，也不看 LD′、EP、ET（最高优先级）；② CR′=1、LD′=0 时同步置数，在 CP 上升沿把 $D_3D_2D_1D_0$ 装入，此时 EP、ET 是无关项；③ CR′=LD′=1 且 EP=ET=1 时，每个 CP 上升沿加 1，0000→0001→…→1001→0000；④ CR′=LD′=1 但 EP=0 或 ET=0 时保持，时钟沿也不变。注意 LD′ 优先于计数：即使 EP=ET=1，只要 LD′=0 就只置数不计数；而 EP 与 ET 必须同时为 1 才计数，缺一不可。EP 和 ET 的分工体现在进位：RCO 只受 ET 控制。',
        en: 'Read the function table in priority order. (1) When CR′ = 0 the counter clears asynchronously to $Q_3Q_2Q_1Q_0=0000$, with no clock and regardless of LD′, EP, ET (highest priority). (2) When CR′ = 1 and LD′ = 0, a synchronous load occurs: $D_3D_2D_1D_0$ is loaded on the rising edge of CP, and EP, ET are don’t-cares. (3) When CR′ = LD′ = 1 and EP = ET = 1, every rising edge of CP adds one: 0000→0001→…→1001→0000. (4) When CR′ = LD′ = 1 but EP = 0 or ET = 0, the counter holds even if clocks arrive. Note that LD′ overrides counting: with LD′ = 0 the chip loads even when EP = ET = 1, and both EP and ET must be 1 to count. Their division of labor shows up in the carry: RCO is gated only by ET.',
        ja: '機能表は優先順位の順に読みます。① CR′=0 なら非同期クリアで $Q_3Q_2Q_1Q_0=0000$。CP は不要で、LD′・EP・ET も関係ありません（最優先）。② CR′=1、LD′=0 なら同期ロードで、CP の立ち上がりで $D_3D_2D_1D_0$ をロードします。このとき EP・ET は無関係です。③ CR′=LD′=1 かつ EP=ET=1 なら、CP の立ち上がりごとに +1 し、0000→0001→…→1001→0000 と進みます。④ CR′=LD′=1 でも EP=0 または ET=0 なら保持し、クロックが来ても変わりません。LD′ は計数より優先されるので、EP=ET=1 でも LD′=0 ならロードだけを行います。また計数には EP と ET の両方が 1 である必要があります。両者の役割の違いは桁上げに現れ、RCO を制御するのは ET だけです。',
        ko: '기능표는 우선순위대로 읽습니다. ① CR′=0이면 비동기 클리어로 $Q_3Q_2Q_1Q_0=0000$이 되며, CP가 필요 없고 LD′, EP, ET와 무관합니다(최우선). ② CR′=1, LD′=0이면 동기 로드로 CP 상승 에지에서 $D_3D_2D_1D_0$를 로드하며, 이때 EP, ET는 무관합니다. ③ CR′=LD′=1이고 EP=ET=1이면 CP 상승 에지마다 1씩 증가해 0000→0001→…→1001→0000으로 갑니다. ④ CR′=LD′=1이지만 EP=0 또는 ET=0이면 클록이 와도 유지됩니다. LD′는 계수보다 우선하므로 EP=ET=1이어도 LD′=0이면 로드만 합니다. 또한 계수하려면 EP와 ET가 모두 1이어야 합니다. 둘의 역할 차이는 캐리에 나타나며, RCO를 제어하는 것은 ET뿐입니다.',
      },
    },
    {
      title: { zh: '③ 计数、进位与波形：RCO 在 1001 时举手', en: '③ Counting, carry, and waveforms: RCO raises its hand at 1001', ja: '③ 計数・桁上げ・波形：RCO は 1001 で手を挙げる', ko: '③ 계수·캐리·파형: RCO는 1001에서 손을 든다' },
      text: {
        zh: 'RCO 的逻辑表达式是 $\\mathrm{RCO}=ET\\cdot Q_3\\cdot Q_0$：只有 ET=1 且状态为 1001（十进制 9）时 RCO 才为高，恰好持续一个时钟周期（从进入 9 到回到 0）。若 ET=0，即使处于 1001，RCO 也为 0，这正是 ET 作为“进位使能”的含义；EP 只控制本片是否计数，不影响 RCO。数值例：初态 0000，CR′=LD′=1、EP=ET=1，连续给 13 个 CP 上升沿，状态依次经过 1,2,…,9,0,1,2,3，第 13 个沿后为 0011；RCO 只在第 9 个沿后到第 10 个沿前为高，第 10 个沿后回到 0。时序上还要注意：CP 到 Q/RCO 有传输延迟 $t_{pd}$，EP、ET、D 需在 CP 上升沿前满足建立时间并在沿后满足保持时间；RCO 由 Q 组合译码而来，若外部再用它做逻辑可能带毛刺。',
        en: 'The carry equation is $\\mathrm{RCO}=ET\\cdot Q_3\\cdot Q_0$: RCO is high only when ET = 1 and the state is 1001 (decimal 9), staying high for exactly one clock period, from entering 9 until wrapping to 0. If ET = 0, RCO stays 0 even in state 1001 — that is what “carry enable” means; EP only controls whether this chip counts and has no effect on RCO. Worked example: start at 0000 with CR′ = LD′ = 1 and EP = ET = 1 and apply 13 rising CP edges; the state visits 1, 2, …, 9, 0, 1, 2, 3, so after edge 13 it is 0011. RCO is high only between edge 9 and edge 10, returning to 0 after edge 10. Timing-wise, CP to Q/RCO has a propagation delay $t_{pd}$, and EP, ET, and D must meet setup and hold times around the rising edge; RCO is decoded combinationally from Q, so using it as logic elsewhere can inject glitches.',
        ja: '桁上げの式は $\\mathrm{RCO}=ET\\cdot Q_3\\cdot Q_0$ です。RCO は ET=1 かつ状態が 1001（10 進の 9）のときだけ High になり、9 に入ってから 0 に戻るまでちょうど 1 クロック周期 High が続きます。ET=0 なら状態 1001 でも RCO は 0 のままで、これが「桁上げイネーブル」の意味です。EP はこのチップが計数するかどうかだけを決め、RCO には影響しません。数値例：初期状態 0000、CR′=LD′=1、EP=ET=1 として CP の立ち上がりを 13 回与えると、状態は 1、2、…、9、0、1、2、3 と進み、13 回目の後は 0011 です。RCO は 9 回目の後から 10 回目の前までだけ High で、10 回目の後は 0 に戻ります。タイミング面では CP から Q／RCO まで伝搬遅延 $t_{pd}$ があり、EP、ET、D は CP 立ち上がり前後のセットアップ時間とホールド時間を満たす必要があります。RCO は Q から組合せ的にデコードされるので、外部で論理に使うとグリッチが乗ることがあります。',
        ko: '캐리 식은 $\\mathrm{RCO}=ET\\cdot Q_3\\cdot Q_0$입니다. RCO는 ET=1이고 상태가 1001(십진 9)일 때만 하이이며, 9에 들어가서 0으로 돌아갈 때까지 정확히 한 클록 주기 동안 하이가 유지됩니다. ET=0이면 상태 1001에서도 RCO는 0인데, 이것이 ‘캐리 인에이블’의 의미입니다. EP는 이 칩의 계수 여부만 정하고 RCO에는 영향을 주지 않습니다. 수치 예: 초기 상태 0000, CR′=LD′=1, EP=ET=1에서 CP 상승 에지를 13번 주면 상태는 1, 2, …, 9, 0, 1, 2, 3을 거쳐 13번째 뒤에 0011이 됩니다. RCO는 9번째 에지 뒤부터 10번째 에지 전까지만 하이고, 10번째 뒤에는 0으로 돌아갑니다. 타이밍 측면에서는 CP에서 Q/RCO까지 전파 지연 $t_{pd}$가 있고, EP, ET, D는 CP 상승 에지 앞뒤의 셋업·홀드 시간을 만족해야 합니다. RCO는 Q에서 조합적으로 디코딩되므로 외부 논리에 쓰면 글리치가 끼어들 수 있습니다.',
      },
    },
    {
      title: { zh: '④ 四兄弟的区别：160/161/162/163 怎么选', en: '④ The four siblings: choosing among 160/161/162/163', ja: '④ 4 兄弟の違い：160／161／162／163 の選び方', ko: '④ 네 형제의 차이: 160/161/162/163 선택법' },
      text: {
        zh: '四款芯片的引脚兼容、都是同步置数（LD′ 低有效，CP 上升沿装入 D3～D0），差别只在两处：计数模值和清零方式。末位为 0 或 2 的是十进制 BCD（模 10，160/162），进位 $\\mathrm{RCO}=ET\\cdot Q_3Q_0$；末位为 1 或 3 的是 4 位二进制（模 16，161/163），进位 $\\mathrm{RCO}=ET\\cdot Q_3Q_2Q_1Q_0$。160/161 的 CR′ 是异步清零，162/163 的 CR′ 是同步清零（要等 CP 上升沿才清零）。记忆口诀：偶数十进制、奇数二进制；160/161 异步清零、162/163 同步清零；四者置数全同步。选用时若要求“清零也同步”，必须选 162/163，或用 160 的同步置数 LD′ 代替；做任意模 N 时，清零方式决定译码状态是 N 还是 N−1。',
        en: 'The four chips are pin-compatible and all use synchronous loading (LD′ active low, D3–D0 loaded on the rising edge of CP). They differ in only two ways: modulus and clear method. Ending in 0 or 2 means decade BCD (modulus 10, 160/162) with $\\mathrm{RCO}=ET\\cdot Q_3Q_0$; ending in 1 or 3 means 4-bit binary (modulus 16, 161/163) with $\\mathrm{RCO}=ET\\cdot Q_3Q_2Q_1Q_0$. On the 160/161, CR′ is an asynchronous clear; on the 162/163, CR′ is a synchronous clear that waits for the rising edge of CP. Mnemonic: even numbers are decimal, odd numbers are binary; 160/161 clear asynchronously, 162/163 clear synchronously; all four load synchronously. If a specification demands a synchronous clear, choose the 162/163 or substitute the 160’s synchronous LD′; when building modulo-N counters, the clear type decides whether you decode N or N − 1.',
        ja: '4 機種はピン互換で、いずれも同期ロード（LD′ がアクティブ Low、CP 立ち上がりで D3〜D0 をロード）です。違いは計数モジュラスとクリア方式の 2 点だけです。末尾が 0 か 2 なら 10 進 BCD（モジュラス 10、160/162）で $\\mathrm{RCO}=ET\\cdot Q_3Q_0$、末尾が 1 か 3 なら 4 ビットバイナリ（モジュラス 16、161/163）で $\\mathrm{RCO}=ET\\cdot Q_3Q_2Q_1Q_0$ です。160/161 の CR′ は非同期クリア、162/163 の CR′ は CP の立ち上がりを待つ同期クリアです。覚え方：偶数は 10 進、奇数はバイナリ。160/161 は非同期クリア、162/163 は同期クリア。4 機種ともロードは同期です。クリアも同期であることが求められる場合は 162/163 を選ぶか、160 の同期ロード LD′ で代用します。任意モジュロ N を作るときは、クリア方式によってデコードする状態が N か N−1 かが決まります。',
        ko: '네 칩은 핀 호환이 되고 모두 동기 로드(LD′ 액티브 로우, CP 상승 에지에서 D3~D0 로드)를 사용합니다. 차이는 계수 모듈러스와 클리어 방식 두 가지뿐입니다. 끝자리가 0 또는 2이면 십진 BCD(모듈러스 10, 160/162)이고 $\\mathrm{RCO}=ET\\cdot Q_3Q_0$이며, 1 또는 3이면 4비트 이진(모듈러스 16, 161/163)이고 $\\mathrm{RCO}=ET\\cdot Q_3Q_2Q_1Q_0$입니다. 160/161의 CR′는 비동기 클리어이고, 162/163의 CR′는 CP 상승 에지를 기다리는 동기 클리어입니다. 암기법: 짝수는 십진, 홀수는 이진. 160/161은 비동기 클리어, 162/163은 동기 클리어이며 네 칩 모두 로드는 동기입니다. 클리어까지 동기여야 하는 설계라면 162/163을 고르거나 160의 동기 로드 LD′로 대신합니다. 임의 모듈로-N을 만들 때는 클리어 방식에 따라 디코딩할 상태가 N인지 N−1인지가 결정됩니다.',
      },
    },
    {
      title: { zh: '⑤ 任意模 N：反馈清零（译码 N）与反馈置数（译码 N−1）', en: '⑤ Any modulus N: feedback clear (decode N) versus feedback load (decode N − 1)', ja: '⑤ 任意モジュラス N：フィードバッククリア（N をデコード）とフィードバックロード（N−1 をデコード）', ko: '⑤ 임의 모듈러스 N: 피드백 클리어(N 디코딩)와 피드백 로드(N−1 디코딩)' },
      text: {
        zh: '单片 74LS160 本身是模 10；要得到 N<10 的计数器，用反馈把它提前拉回 0000，有两种标准做法。反馈清零（异步）：把状态 N 中为 1 的位送入与非门，输出接 CR′。例如模 6：状态 6 为 0110，$CR′=\\overline{Q_2Q_1}$，计数到 0110 时 CR′ 立即变 0 并马上清零，有效状态 0～5；代价是 0110 只是一个极短的过渡态，Q 和 CR′ 上会出现窄脉冲毛刺。反馈置数（同步）：令 $D_3D_2D_1D_0=0000$，译码末态 N−1 接 LD′。例如模 8（典型例题）：末态 7 为 0111，$LD′=\\overline{Q_2Q_1Q_0}$（三输入与非门接 Q2、Q1、Q0），CR′ 接高、EP=ET=1。计数器在 0000～0111 间循环，到达 0111 时 LD′ 已为 0，但输出仍是 7，直到下一个 CP 上升沿才同步装入 0000。它没有状态 8 的过渡毛刺，逻辑更干净，因此题目要求“同步”时应优先用置数法。',
        en: 'A single 74LS160 is naturally modulo 10; to obtain N < 10 you force it back to 0000 early, and there are two standard ways. Feedback clear (asynchronous): NAND together the bits that are 1 in state N and connect the output to CR′. For modulo 6, state 6 is 0110, so $CR′=\\overline{Q_2Q_1}$; as soon as the counter reaches 0110, CR′ goes low and clears it immediately, leaving states 0–5. The cost is that 0110 exists only as a tiny transient, producing narrow glitches on Q and CR′. Feedback load (synchronous): tie $D_3D_2D_1D_0=0000$ and decode the last state N − 1 into LD′. For modulo 8 (a 2018–2019 exam problem), the last state 7 is 0111, so $LD′=\\overline{Q_2Q_1Q_0}$ from a 3-input NAND on Q2, Q1, Q0, with CR′ high and EP = ET = 1. The counter loops through 0000–0111; at 0111 LD′ is already low, yet the outputs remain 7 until the next rising CP edge synchronously loads 0000. There is no transient state 8 and no such glitch, so choose the load method whenever the problem says “synchronous.”',
        ja: '1 個の 74LS160 はもともとモジュラス 10 です。N<10 のカウンタにするには、早期に 0000 へ戻す必要があり、標準的な方法が 2 つあります。フィードバッククリア（非同期）：状態 N で 1 になるビットを NAND に集め、その出力を CR′ に接続します。例えばモジュラス 6 では状態 6 が 0110 なので $CR′=\\overline{Q_2Q_1}$ です。0110 に達した瞬間に CR′ が 0 になって即座にクリアされ、有効状態は 0〜5 になります。代償は、0110 がごく短い過渡状態にしかならず、Q や CR′ に細いグリッチが現れることです。フィードバックロード（同期）：$D_3D_2D_1D_0=0000$ とし、最終状態 N−1 をデコードして LD′ に接続します。例えばモジュラス 8（典型例）では最終状態 7 が 0111 なので、$LD′=\\overline{Q_2Q_1Q_0}$ を Q2、Q1、Q0 の 3 入力 NAND で作り、CR′ を High、EP=ET=1 とします。カウンタは 0000〜0111 を循環し、0111 に達すると LD′ はすでに 0 ですが、出力は 7 のままで、次の CP 立ち上がりで同期的に 0000 がロードされます。状態 8 の過渡状態もグリッチもないので、「同期」を求められたらロード方式を選びます。',
        ko: '74LS160 한 개는 원래 모듈러스 10입니다. N<10인 카운터를 만들려면 0000으로 일찍 되돌려야 하며, 표준적인 방법이 두 가지 있습니다. 피드백 클리어(비동기): 상태 N에서 1인 비트들을 NAND로 묶어 출력을 CR′에 연결합니다. 예를 들어 모듈러스 6에서 상태 6은 0110이므로 $CR′=\\overline{Q_2Q_1}$이고, 0110에 도달하는 즉시 CR′가 0이 되어 바로 클리어되며 유효 상태는 0~5입니다. 대신 0110은 아주 짧은 과도 상태로만 존재해 Q와 CR′에 좁은 글리치가 생깁니다. 피드백 로드(동기): $D_3D_2D_1D_0=0000$으로 두고 마지막 상태 N−1을 디코딩해 LD′에 연결합니다. 예를 들어 모듈러스 8(대표 예제)에서 마지막 상태 7은 0111이므로 $LD′=\\overline{Q_2Q_1Q_0}$를 Q2, Q1, Q0의 3입력 NAND로 만들고, CR′는 하이, EP=ET=1로 둡니다. 카운터는 0000~0111을 순환하고, 0111에 도달하면 LD′는 이미 0이지만 출력은 7을 유지하다가 다음 CP 상승 에지에서 동기적으로 0000을 로드합니다. 상태 8의 과도 상태도 글리치도 없으므로 ‘동기’를 요구하면 로드 방식을 고릅니다.',
      },
    },
    {
      title: { zh: '⑥ 级联与模 24/60：两片同步拼出 100 进制和任意模', en: '⑥ Cascading and modulo 24/60: two chips give 100 states and any modulus', ja: '⑥ カスケードとモジュロ 24／60：2 チップで 100 進と任意モジュラス', ko: '⑥ 캐스케이드와 모듈로 24/60: 두 칩으로 100진과 임의 모듈러스' },
      text: {
        zh: '两片 74LS160 可扩展到 100 进制（模 100）：低位片 CP 接系统时钟，低位 RCO 接高位片的 EP 和 ET，高位片 CP 与低位片共用同一个时钟（同步级联），于是低位从 9 回 0 的那个上升沿高位才加 1，整体按 00～99 计数；另一种异步级联是把低位 RCO 经反相器作为高位 CP，结构简单但延迟累积、输出有毛刺。记高位片输出为 $Q_{H3}\\ldots Q_{H0}$、低位片为 $Q_{L3}\\ldots Q_{L0}$，用整体反馈可得到任意模：模 24 时按 BCD 从 00 计到 23，末态 23 为“高位 0010、低位 0011”，同步置数法用三输入与非门产生 $LD′=\\overline{Q_{H1}\\cdot Q_{L1}\\cdot Q_{L0}}$（高位 Q1、低位 Q1、低位 Q0），两片的 LD′ 接同一个信号、D3～D0 全接 0000，下一个 CP 两片同时装入 00，共 24 个状态；模 60（数字钟秒/分）同理，末态 59 为“高位 0101、低位 1001”，$LD′=\\overline{Q_{H2}\\cdot Q_{H0}\\cdot Q_{L3}\\cdot Q_{L0}}$，计 00～59 共 60 个状态。注意两片的 LD′ 必须同时拉低、D 都接 0000，只清一片会得到错误循环。',
        en: 'Two 74LS160s extend the count to modulo 100: the low chip’s CP is the system clock, the low RCO drives the high chip’s EP and ET, and the high chip shares the same CP (synchronous cascading). The high digit increments on the rising edge where the low digit wraps from 9 to 0, so the pair counts 00–99. The alternative asynchronous cascade inverts the low RCO to clock the high chip: simpler, but delays accumulate and outputs can glitch. Writing the high chip outputs as $Q_{H3}\\ldots Q_{H0}$ and the low chip outputs as $Q_{L3}\\ldots Q_{L0}$, overall feedback gives any modulus: for modulo 24, count BCD from 00 to 23; the last state 23 is “high 0010, low 0011,” so drive both LD′ pins from one 3-input NAND, $LD′=\\overline{Q_{H1}\\cdot Q_{L1}\\cdot Q_{L0}}$, with all D inputs tied to 0000; on the next rising edge both chips load 00, giving 24 states. Modulo 60 (clock seconds/minutes) works the same way: the last state 59 is “high 0101, low 1001,” so $LD′=\\overline{Q_{H2}\\cdot Q_{H0}\\cdot Q_{L3}\\cdot Q_{L0}}$ and the pair counts 00–59, 60 states. Both LD′ pins must go low together and every D input must be 0000; loading only one chip produces a wrong loop.',
        ja: '74LS160 を 2 個使うとモジュラス 100 に拡張できます。下位チップの CP をシステムクロックにし、下位 RCO を高位チップの EP と ET に接続し、高位チップの CP は下位と同じクロックを共有します（同期カスケード）。下位が 9 から 0 に戻る立ち上がりで高位が 1 増えるので、全体は 00〜99 を数えます。もう一つの非同期カスケードは、下位 RCO を反転して高位の CP にする方式で、簡単ですが遅延が積み重なりグリッチも出ます。高位チップの出力を $Q_{H3}\\ldots Q_{H0}$、下位チップの出力を $Q_{L3}\\ldots Q_{L0}$ と書くと、全体フィードバックで任意のモジュラスが得られます。モジュラス 24 では BCD で 00 から 23 まで数え、最終状態 23 は「高位 0010、低位 0011」なので、両方の LD′ を 1 個の 3 入力 NAND で駆動し、$LD′=\\overline{Q_{H1}\\cdot Q_{L1}\\cdot Q_{L0}}$、D3〜D0 はすべて 0000 に接続します。次の CP 立ち上がりで両チップが同時に 00 をロードし、24 状態になります。モジュラス 60（時計の秒・分）も同様で、最終状態 59 は「高位 0101、低位 1001」なので $LD′=\\overline{Q_{H2}\\cdot Q_{H0}\\cdot Q_{L3}\\cdot Q_{L0}}$ とし、00〜59 の 60 状態を数えます。両方の LD′ を同時に Low にし、D はすべて 0000 にする必要があり、片方だけロードすると誤ったループになります。',
        ko: '74LS160 두 개를 쓰면 모듈러스 100으로 확장됩니다. 하위 칩 CP를 시스템 클록에 연결하고, 하위 RCO를 상위 칩의 EP와 ET에 연결하며, 상위 칩 CP는 하위와 같은 클록을 공유합니다(동기 캐스케이드). 하위가 9에서 0으로 돌아가는 상승 에지에서 상위가 1 증가하므로 전체는 00~99를 셉니다. 다른 방식인 비동기 캐스케이드는 하위 RCO를 반전해 상위 CP로 쓰며, 간단하지만 지연이 누적되고 글리치가 생깁니다. 상위 칩 출력을 $Q_{H3}\\ldots Q_{H0}$, 하위 칩 출력을 $Q_{L3}\\ldots Q_{L0}$로 쓰면 전체 피드백으로 임의 모듈러스를 얻습니다. 모듈러스 24는 BCD로 00부터 23까지 세고, 마지막 상태 23은 ‘상위 0010, 하위 0011’이므로 두 LD′를 3입력 NAND 하나로 구동해 $LD′=\\overline{Q_{H1}\\cdot Q_{L1}\\cdot Q_{L0}}$로 두고 D3~D0는 모두 0000에 연결합니다. 다음 CP 상승 에지에서 두 칩이 동시에 00을 로드해 24개 상태가 됩니다. 모듈러스 60(시계의 초·분)도 같습니다. 마지막 상태 59는 ‘상위 0101, 하위 1001’이므로 $LD′=\\overline{Q_{H2}\\cdot Q_{H0}\\cdot Q_{L3}\\cdot Q_{L0}}$로 두면 00~59의 60개 상태를 셉니다. 두 LD′를 동시에 로우로 만들고 D는 모두 0000이어야 하며, 한 칩만 로드하면 잘못된 루프가 됩니다.',
      },
    },
  ],
  pins: [
    {
      name: 'CR′',
      role: {
        zh: '引脚 1，异步清零（低有效，最高优先级）：CR′=0 时不论时钟与其它输入如何，Q3～Q0 立即变为 0000；正常计数时必须接高电平。',
        en: 'Pin 1, asynchronous clear (active low, highest priority): CR′ = 0 forces Q3–Q0 to 0000 at once regardless of the clock and other inputs; tie it high for normal counting.',
        ja: 'ピン 1、非同期クリア（アクティブ Low、最優先）。CR′=0 ならクロックや他の入力に関係なく Q3〜Q0 がただちに 0000 になります。通常の計数ではハイに固定します。',
        ko: '1번 핀, 비동기 클리어(액티브 로우, 최우선). CR′=0이면 클록과 다른 입력에 관계없이 Q3~Q0가 즉시 0000이 됩니다. 정상 계수 시에는 하이로 묶습니다.',
      },
    },
    {
      name: 'CP',
      role: {
        zh: '引脚 2，时钟输入：上升沿触发，4 个触发器同时更新；下降沿和电平期间不动作（CR′ 异步清零除外）。',
        en: 'Pin 2, clock input: rising-edge triggered, all four flip-flops update together; nothing happens on the falling edge or while the clock is steady (except an asynchronous CR′ clear).',
        ja: 'ピン 2、クロック入力。立ち上がりエッジで 4 個のフリップフロップが同時に更新します。立ち下がりエッジやレベル期間中は動作しません（CR′ による非同期クリアを除く）。',
        ko: '2번 핀, 클록 입력. 상승 에지에서 네 플립플롭이 동시에 갱신되며, 하강 에지나 레벨이 유지되는 동안에는 동작하지 않습니다(CR′ 비동기 클리어 제외).',
      },
    },
    {
      name: 'D0–D3',
      role: {
        zh: '引脚 3～6，并行数据输入（D0 为最低位，D3 为最高位）：仅当 LD′=0 时在 CP 上升沿装入 Q3～Q0；计数模式下被忽略，做模 N 置数时通常全部接地（0000）。',
        en: 'Pins 3–6, parallel data inputs (D0 LSB, D3 MSB): loaded into Q3–Q0 on the rising edge of CP only when LD′ = 0; ignored while counting, and usually tied to ground (0000) for modulo-N loading.',
        ja: 'ピン 3〜6、並列データ入力（D0 が最下位、D3 が最上位）。LD′=0 のときだけ CP の立ち上がりで Q3〜Q0 にロードされます。計数時は無視され、モジュラス N のロードでは通常すべてグラウンド（0000）に接続します。',
        ko: '3~6번 핀, 병렬 데이터 입력(D0가 최하위, D3가 최상위). LD′=0일 때만 CP 상승 에지에서 Q3~Q0에 로드됩니다. 계수 시에는 무시되며, 모듈러스-N 로드에서는 보통 모두 접지(0000)에 연결합니다.',
      },
    },
    {
      name: 'EP, ET',
      role: {
        zh: '引脚 7、10，计数使能：两者同时为 1 时允许计数（LD′=0 的置数优先于计数）；EP 只控制本片计数，ET 还控制进位 RCO，必须为 1 才可能输出进位；不用的使能端应接固定电平。',
        en: 'Pins 7 and 10, count enables: counting requires both to be 1 (an LD′ = 0 load overrides counting); EP only enables this chip, while ET also gates the carry RCO, which can be high only when ET = 1; tie unused enables to a fixed level.',
        ja: 'ピン 7・10、計数イネーブル。両方が 1 のときだけ計数します（LD′=0 のロードが優先）。EP はこのチップの計数だけを制御し、ET は桁上げ RCO も制御するので、ET=1 でなければ RCO は High になりません。未使用のイネーブルは固定レベルに接続します。',
        ko: '7번·10번 핀, 계수 인에이블. 둘 다 1이어야 계수합니다(LD′=0 로드가 우선). EP는 이 칩의 계수만 제어하고, ET는 캐리 RCO도 제어하므로 ET=1이어야 RCO가 하이가 될 수 있습니다. 쓰지 않는 인에이블은 고정 레벨에 연결하세요.',
      },
    },
    {
      name: 'LD′',
      role: {
        zh: '引脚 9，同步置数（低有效）：LD′=0 时，在下一个 CP 上升沿把 D3～D0 装入 Q3～Q0，优先级高于计数、低于 CR′；模 N 计数器用它实现无毛刺的同步回零。',
        en: 'Pin 9, synchronous load (active low): with LD′ = 0, D3–D0 are loaded into Q3–Q0 on the next rising edge of CP; it overrides counting but not CR′, and modulo-N counters use it for glitch-free synchronous wrap-around.',
        ja: 'ピン 9、同期ロード（アクティブ Low）。LD′=0 のとき、次の CP 立ち上がりで D3〜D0 を Q3〜Q0 にロードします。計数より優先されますが CR′ よりは下位で、モジュラス N カウンタではグリッチのない同期折り返しに使います。',
        ko: '9번 핀, 동기 로드(액티브 로우). LD′=0이면 다음 CP 상승 에지에서 D3~D0를 Q3~Q0에 로드합니다. 계수보다 우선하지만 CR′보다는 낮으며, 모듈로-N 카운터에서 글리치 없는 동기 순환에 씁니다.',
      },
    },
    {
      name: 'RCO',
      role: {
        zh: '引脚 15，进位输出：$\\mathrm{RCO}=ET\\cdot Q_3\\cdot Q_0$，仅当 ET=1 且计数到 1001（9）时为高，持续一个时钟周期；级联时接高位片的 EP、ET，作为高位的计数使能。',
        en: 'Pin 15, ripple carry output: $\\mathrm{RCO}=ET\\cdot Q_3\\cdot Q_0$, high only when ET = 1 and the count is 1001 (9), lasting one clock period; in cascades it drives the next stage’s EP and ET as the count enable.',
        ja: 'ピン 15、桁上げ出力。$\\mathrm{RCO}=ET\\cdot Q_3\\cdot Q_0$ で、ET=1 かつ計数値が 1001（9）のときだけ 1 クロック周期 High になります。カスケードでは上位チップの EP・ET に接続し、上位の計数イネーブルとして使います。',
        ko: '15번 핀, 캐리 출력. $\\mathrm{RCO}=ET\\cdot Q_3\\cdot Q_0$이며 ET=1이고 계수값이 1001(9)일 때만 한 클록 주기 동안 하이가 됩니다. 캐스케이드에서는 상위 칩의 EP, ET에 연결해 상위의 계수 인에이블로 씁니다.',
      },
    },
    {
      name: 'Q0–Q3',
      role: {
        zh: '引脚 14、13、12、11，计数输出：Q0 为最低位（个位 LSB）、Q3 为最高位，计数值为 8421 BCD 码 0000～1001；所有位在 CP 上升沿同步更新。',
        en: 'Pins 14, 13, 12, 11, count outputs: Q0 is the LSB and Q3 the MSB of the 8421 BCD value 0000–1001; all bits update together on the rising edge of CP.',
        ja: 'ピン 14、13、12、11、計数出力。Q0 が最下位、Q3 が最上位で、8421 BCD の 0000〜1001 を表します。すべてのビットが CP の立ち上がりで同時に更新されます。',
        ko: '14, 13, 12, 11번 핀, 계수 출력. Q0가 최하위, Q3가 최상위이며 8421 BCD 값 0000~1001을 나타냅니다. 모든 비트가 CP 상승 에지에서 동시에 갱신됩니다.',
      },
    },
    {
      name: 'VCC / GND',
      role: {
        zh: '引脚 16 / 8，电源与地：74LS160 为 +5 V（±5%）与 0 V，引脚旁加 0.1 μF 去耦电容；74HC160 兼容型号可在 2～6 V 下工作。',
        en: 'Pins 16 / 8, supply and ground: +5 V (±5%) and 0 V for the 74LS160, with a 0.1 μF decoupling capacitor near the pins; the 74HC160 version works from 2–6 V.',
        ja: 'ピン 16／8、電源とグラウンド。74LS160 は +5 V（±5%）と 0 V で、ピンの近くに 0.1 μF のデカップリングコンデンサを置きます。74HC160 互換品は 2〜6 V で動作します。',
        ko: '16 / 8번 핀, 전원과 접지. 74LS160은 +5 V(±5%)와 0 V이며 핀 가까이에 0.1 μF 디커플링 커패시터를 둡니다. 74HC160 호환품은 2~6 V에서 동작합니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '计数模值', en: 'Counting modulus', ja: '計数モジュラス', ko: '계수 모듈러스' },
      value: { zh: '模 10，8421 BCD（0000～1001）；161/163 为模 16 二进制', en: 'Modulus 10, 8421 BCD (0000–1001); the 161/163 are modulo-16 binary', ja: 'モジュラス 10、8421 BCD（0000〜1001）。161／163 はモジュラス 16 バイナリ', ko: '모듈러스 10, 8421 BCD(0000~1001). 161/163은 모듈러스 16 이진' },
    },
    {
      label: { zh: '电源电压', en: 'Supply voltage', ja: '電源電圧', ko: '전원 전압' },
      value: { zh: '74LS160：5 V ±5%（4.75～5.25 V）；74HC160：2～6 V（典型 5 V）', en: '74LS160: 5 V ±5% (4.75–5.25 V); 74HC160: 2–6 V (5 V typical)', ja: '74LS160：5 V ±5%（4.75〜5.25 V）、74HC160：2〜6 V（通常 5 V）', ko: '74LS160: 5 V ±5%(4.75~5.25 V), 74HC160: 2~6 V(보통 5 V)' },
    },
    {
      label: { zh: '最高时钟频率', en: 'Maximum clock frequency', ja: '最大クロック周波数', ko: '최대 클록 주파수' },
      value: { zh: '约 25 MHz 量级（74LS160，5 V）', en: 'About 25 MHz class (74LS160 at 5 V)', ja: '約 25 MHz 級（74LS160、5 V）', ko: '약 25 MHz급(74LS160, 5 V)' },
    },
    {
      label: { zh: '时钟与传输延迟', en: 'Clock and propagation delay', ja: 'クロックと伝搬遅延', ko: '클록과 전파 지연' },
      value: { zh: 'CP 上升沿触发；CP→Q 的 tpd 约 20 ns 量级（5 V）', en: 'Rising-edge CP; CP-to-Q tpd about 20 ns class at 5 V', ja: 'CP 立ち上がりエッジ動作。CP→Q の tpd は約 20 ns 級（5 V）', ko: 'CP 상승 에지 동작. CP→Q tpd는 약 20 ns급(5 V)' },
    },
    {
      label: { zh: '使能与进位', en: 'Enables and carry', ja: 'イネーブルと桁上げ', ko: '인에이블과 캐리' },
      value: { zh: 'EP=ET=1 才计数；RCO=ET·Q3Q0，在状态 1001 且 ET=1 时为高，宽度一个时钟周期', en: 'Counts when EP = ET = 1; RCO = ET·Q3Q0 is high in state 1001 with ET = 1 for one clock period', ja: 'EP=ET=1 で計数。RCO=ET·Q3Q0 は状態 1001 かつ ET=1 のとき 1 クロック周期 High', ko: 'EP=ET=1일 때 계수. RCO=ET·Q3Q0는 상태 1001이고 ET=1일 때 한 클록 주기 동안 하이' },
    },
    {
      label: { zh: '封装与级联', en: 'Package and cascading', ja: 'パッケージとカスケード', ko: '패키지와 캐스케이드' },
      value: { zh: 'DIP-16 / SO-16；两片同步级联可构成模 100，反馈译码可得模 24、60 等', en: 'DIP-16 / SO-16; two chips cascaded synchronously give modulo 100, and feedback decoding yields 24, 60, and other moduli', ja: 'DIP-16 / SO-16。2 チップの同期カスケードでモジュラス 100、フィードバックデコードで 24 や 60 などが作れます', ko: 'DIP-16 / SO-16. 두 칩 동기 캐스케이드로 모듈러스 100, 피드백 디코딩으로 24, 60 등 가능' },
    },
  ],
  formulas: [
    {
      title: { zh: '进位输出 RCO', en: 'Ripple carry output RCO', ja: '桁上げ出力 RCO', ko: '캐리 출력 RCO' },
      tex: String.raw`\mathrm{RCO}=ET\cdot Q_3\cdot Q_0`,
      note: {
        zh: '74LS160/162 在计数到 1001（9）且 ET=1 时 RCO 为高，持续一个时钟周期；ET=0 时即使状态为 9，RCO 也为 0。74LS161/163 的 RCO 改为 $ET\\cdot Q_3Q_2Q_1Q_0$（在 1111 时高）。',
        en: 'On the 74LS160/162, RCO is high while the count is 1001 (9) and ET = 1, lasting one clock period; with ET = 0 it stays 0 even in state 9. On the 74LS161/163 the RCO is $ET\\cdot Q_3Q_2Q_1Q_0$ (high at 1111).',
        ja: '74LS160／162 では計数値が 1001（9）かつ ET=1 のとき RCO が 1 クロック周期 High になります。ET=0 なら状態 9 でも RCO は 0 です。74LS161／163 では $ET\\cdot Q_3Q_2Q_1Q_0$（1111 で High）になります。',
        ko: '74LS160/162는 계수값이 1001(9)이고 ET=1일 때 RCO가 한 클록 주기 동안 하이가 됩니다. ET=0이면 상태 9에서도 RCO는 0입니다. 74LS161/163은 $ET\\cdot Q_3Q_2Q_1Q_0$(1111에서 하이)입니다.',
      },
    },
    {
      title: { zh: '十进制计数循环', en: 'Decade counting cycle', ja: '10 進計数サイクル', ko: '십진 계수 사이클' },
      tex: String.raw`Q_3Q_2Q_1Q_0:\ 0000\to 0001\to\cdots\to 1001\to 0000`,
      note: {
        zh: 'EP=ET=1、CR′=LD′=1 时每个 CP 上升沿前进一步，共 10 个状态；1010～1111 不用。进入 1001 后下一个沿回到 0000 并产生进位。',
        en: 'With EP = ET = 1 and CR′ = LD′ = 1, each rising CP edge advances one state through 10 states; 1010–1111 are unused. After 1001 the next edge returns to 0000 and produces the carry.',
        ja: 'EP=ET=1、CR′=LD′=1 のとき、CP の立ち上がりごとに 1 状態ずつ進み、10 状態を巡回します。1010〜1111 は使いません。1001 の次のエッジで 0000 に戻り、桁上げを出します。',
        ko: 'EP=ET=1, CR′=LD′=1일 때 CP 상승 에지마다 한 상태씩 진행해 10개 상태를 돕니다. 1010~1111은 쓰지 않습니다. 1001 다음 에지에서 0000으로 돌아가며 캐리를 냅니다.',
      },
    },
    {
      title: { zh: '反馈清零法（异步，译码状态 N）', en: 'Feedback clear (asynchronous, decode state N)', ja: 'フィードバッククリア（非同期、状態 N をデコード）', ko: '피드백 클리어(비동기, 상태 N 디코딩)' },
      tex: String.raw`CR'=\left(\prod_{i:\,N_i=1}Q_i\right)',\quad Q_3Q_2Q_1Q_0=0\ldots N-1`,
      note: {
        zh: '把 N 的二进制中为 1 的位接与非门，输出接 CR′（完整译码含 0 位取反也正确）。计数器刚到 N 就立即清零，有效状态 0～N−1；状态 N 只是短暂过渡态，输出与 CR′ 上会有窄脉冲毛刺。例：模 6 时 $CR′=\\overline{Q_2Q_1}$（N=6=0110）。',
        en: 'NAND the bits that are 1 in the binary form of N and feed CR′ (a full decode that also inverts the 0 bits is valid too). The counter clears the instant it reaches N, so the valid states are 0 to N−1; state N is only a brief transient and causes narrow glitches on the outputs and CR′. Example: for mod 6, $CR′=\\overline{Q_2Q_1}$ (N = 6 = 0110).',
        ja: 'N の 2 進表現で 1 になるビットを NAND して CR′ に入れます（0 のビットを反転する完全デコードでも正しい）。カウンタは N に達した瞬間にクリアされるので有効状態は 0〜N−1 です。状態 N は短い過渡状態にすぎず、出力と CR′ に細いグリッチが出ます。例：モジュラス 6 では $CR′=\\overline{Q_2Q_1}$（N=6=0110）。',
        ko: 'N의 이진 표현에서 1인 비트들을 NAND해 CR′에 넣습니다(0인 비트를 반전하는 완전 디코딩도 맞습니다). 카운터는 N에 도달하는 순간 클리어되므로 유효 상태는 0~N−1입니다. 상태 N은 짧은 과도 상태일 뿐이라 출력과 CR′에 좁은 글리치가 생깁니다. 예: 모듈러스 6은 $CR′=\\overline{Q_2Q_1}$(N=6=0110)입니다.',
      },
    },
    {
      title: { zh: '反馈置数法（同步，译码状态 N−1）', en: 'Feedback load (synchronous, decode state N − 1)', ja: 'フィードバックロード（同期、状態 N−1 をデコード）', ko: '피드백 로드(동기, 상태 N−1 디코딩)' },
      tex: String.raw`LD'=\left(\prod_{i:\,(N-1)_i=1}Q_i\right)',\quad D_3D_2D_1D_0=0000`,
      note: {
        zh: '在末态 N−1 让 LD′=0，下一个 CP 上升沿同步装入 0000，有效状态 0～N−1，没有过渡态 N，逻辑干净。例：模 8 时 $LD′=\\overline{Q_2Q_1Q_0}$（状态 0111 译码，三输入与非门接 Q2、Q1、Q0）。若要求同步清零，应改用 74LS162/163 并同样译码 N−1。',
        en: 'Make LD′ = 0 in the last state N − 1 so the next rising CP edge synchronously loads 0000; the valid states are 0 to N−1 with no transient state N and no such glitch. Example: for mod 8, $LD′=\\overline{Q_2Q_1Q_0}$ (decode state 0111 with a 3-input NAND on Q2, Q1, Q0). If a synchronous clear is required, use the 74LS162/163 and likewise decode N − 1.',
        ja: '最終状態 N−1 で LD′=0 にすると、次の CP 立ち上がりで同期的に 0000 がロードされ、有効状態は 0〜N−1 となり、過渡状態 N もグリッチもありません。例：モジュラス 8 では $LD′=\\overline{Q_2Q_1Q_0}$（状態 0111 を Q2、Q1、Q0 の 3 入力 NAND でデコード）。同期クリアが必要なら 74LS162／163 を使い、同じく N−1 をデコードします。',
        ko: '마지막 상태 N−1에서 LD′=0이 되게 하면 다음 CP 상승 에지에서 동기적으로 0000이 로드되어 유효 상태가 0~N−1이 되고, 과도 상태 N도 글리치도 없습니다. 예: 모듈러스 8은 $LD′=\\overline{Q_2Q_1Q_0}$(상태 0111을 Q2, Q1, Q0의 3입력 NAND로 디코딩). 동기 클리어가 필요하면 74LS162/163을 쓰고 마찬가지로 N−1을 디코딩합니다.',
      },
    },
    {
      title: { zh: '两片同步级联的模 24 与模 60', en: 'Modulo 24 and modulo 60 with two synchronously cascaded chips', ja: '2 チップ同期カスケードのモジュラス 24 と 60', ko: '두 칩 동기 캐스케이드의 모듈러스 24와 60' },
      tex: String.raw`\text{mod }24:\ LD'=\overline{Q_{H1}Q_{L1}Q_{L0}}\quad(23=0010\,0011)`,
      note: {
        zh: 'H 为高位片、L 为低位片，两片共用 CP，低位 RCO 接高位 EP、ET，两片 LD′ 并接同一个与非门输出、D3～D0 全接 0000。模 60 同理：$LD′=\\overline{Q_{H2}Q_{H0}Q_{L3}Q_{L0}}$，译码末态 59（高位 0101、低位 1001），00～59 共 60 个状态。两片自然级联为 $10\\times10=100$ 进制。',
        en: 'H denotes the high chip and L the low chip; both share CP, the low RCO drives the high EP and ET, both LD′ pins are driven by the same NAND output, and every D input is tied to 0000. Modulo 60 works the same way: $LD′=\\overline{Q_{H2}Q_{H0}Q_{L3}Q_{L0}}$ decodes the last state 59 (high 0101, low 1001), giving 00–59, 60 states. Without feedback, the pair naturally counts $10\\times10=100$ states.',
        ja: 'H は高位チップ、L は下位チップを表します。両者は CP を共有し、下位 RCO が高位の EP・ET を駆動し、両方の LD′ は同じ NAND 出力に接続、D3〜D0 はすべて 0000 にします。モジュラス 60 も同様で、$LD′=\\overline{Q_{H2}Q_{H0}Q_{L3}Q_{L0}}$ が最終状態 59（高位 0101、低位 1001）をデコードし、00〜59 の 60 状態になります。フィードバックなしなら $10\\times10=100$ 進です。',
        ko: 'H는 상위 칩, L은 하위 칩을 뜻합니다. 둘은 CP를 공유하고, 하위 RCO가 상위 EP, ET를 구동하며, 두 LD′는 같은 NAND 출력에 연결하고 D3~D0는 모두 0000으로 둡니다. 모듈러스 60도 같습니다. $LD′=\\overline{Q_{H2}Q_{H0}Q_{L3}Q_{L0}}$가 마지막 상태 59(상위 0101, 하위 1001)를 디코딩해 00~59의 60개 상태가 됩니다. 피드백이 없으면 두 칩은 자연히 $10\\times10=100$진입니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '数字钟的秒、分、时计数', en: 'Seconds, minutes, and hours in a digital clock', ja: 'デジタル時計の秒・分・時カウンタ', ko: '디지털시계의 초·분·시 카운터' },
      text: {
        zh: '两片 74LS160 一组：个位自然模 10，十位按模 6 反馈，或整组按末态 59 译码置 0，就得到模 60 的秒/分计数器；时的计数用 24 进制（00～23），同样两片即可。输出是 BCD 码，直接送 74LS47/74LS48 译码驱动七段数码管，构成 12 或 24 小时数字钟。',
        en: 'Use two 74LS160s per digit pair: the units chip is naturally modulo 10, and decoding the last state 59 to load 00 (or making the tens chip modulo 6) gives a modulo-60 seconds/minutes counter; hours need modulo 24 (00–23), again two chips. The BCD outputs drive 74LS47/74LS48 decoders and seven-segment displays directly for a 12- or 24-hour clock.',
        ja: '2 個の 74LS160 を 1 組にし、下位は自然なモジュラス 10、最終状態 59 をデコードして 00 をロードする（または上位をモジュラス 6 にする）と、モジュラス 60 の秒・分カウンタになります。時はモジュラス 24（00〜23）で、これも 2 個で作れます。出力は BCD なので 74LS47／74LS48 で直接 7 セグメント表示器を駆動でき、12 時間制・24 時間制のデジタル時計になります。',
        ko: '74LS160 두 개를 한 조로 쓰면 하위 칩은 자연히 모듈러스 10이고, 마지막 상태 59를 디코딩해 00을 로드하면(또는 상위 칩을 모듈러스 6으로 만들면) 모듈러스 60 초/분 카운터가 됩니다. 시는 모듈러스 24(00~23)이며 역시 두 칩이면 됩니다. 출력이 BCD라서 74LS47/74LS48로 바로 7세그먼트 표시기를 구동해 12시간제나 24시간제 디지털시계를 만들 수 있습니다.',
      },
    },
    {
      title: { zh: '频率计、事件计数器与定时器', en: 'Frequency meters, event counters, and timers', ja: '周波数計・イベントカウンタ・タイマー', ko: '주파수계·이벤트 카운터·타이머' },
      text: {
        zh: '在频率计中，74LS160 对整形后的被测脉冲计数，配合时基闸门在 1 s 内计得的数就是频率；多片级联到 4 位、6 位就能直接显示 9999 Hz 或 999999 Hz。在事件计数和定时器中，它对传感器脉冲或已知时钟计数，达到设定值后由 RCO 或译码输出触发动作。',
        en: 'In a frequency meter the 74LS160 counts shaped input pulses, and the total within a 1 s time-base gate is the frequency; cascading to four or six digits displays 9999 Hz or 999999 Hz directly. In event counters and timers it counts sensor pulses or a known clock and triggers an action from RCO or a decoded output when the target value is reached.',
        ja: '周波数計では、整形した被測定パルスを 74LS160 で数え、1 s のタイムベースゲート内の計数値がそのまま周波数になります。4 桁や 6 桁にカスケードすれば 9999 Hz や 999999 Hz を直接表示できます。イベントカウンタやタイマーでは、センサーパルスや既知のクロックを数え、設定値に達したら RCO やデコード出力で動作を起こします。',
        ko: '주파수계에서 74LS160은 정형된 입력 펄스를 세고, 1 s 시간 기준 게이트 안의 계수값이 곧 주파수입니다. 4자리나 6자리로 캐스케이드하면 9999 Hz 또는 999999 Hz를 바로 표시할 수 있습니다. 이벤트 카운터와 타이머에서는 센서 펄스나 정해진 클록을 세다가 목표값에 도달하면 RCO나 디코딩 출력으로 동작을 일으킵니다.',
      },
    },
    {
      title: { zh: '任意整数分频与可编程分频', en: 'Arbitrary integer division and programmable prescalers', ja: '任意の整数分周とプログラマブルプリスケーラ', ko: '임의 정수 분주와 프로그래머블 프리스케일러' },
      text: {
        zh: '用反馈置数或清零把 74LS160 接成模 N，RCO 或末态译码输出就是 $f_{in}/N$ 的分频脉冲（占空比通常为 $1/N$），例如模 8 得到 8 分频、模 60 得到 60 分频。把 D3～D0 接到拨码开关或计数器，还能做成可编程分频器，在时钟发生器和步进电机调速中改变分频比。',
        en: 'With feedback load or clear, the 74LS160 becomes a modulo-N counter, and RCO or the decoded last state provides a pulse at $f_{in}/N$ (usually with duty cycle $1/N$): modulo 8 divides by 8, modulo 60 by 60. Wiring D3–D0 to switches or a register turns it into a programmable divider whose ratio can be changed in clock generators and stepper-motor speed control.',
        ja: 'フィードバックロードやクリアで 74LS160 をモジュラス N にすると、RCO または最終状態のデコード出力から $f_{in}/N$ の分周パルスが得られます（デューティ比は通常 $1/N$）。モジュラス 8 なら 8 分周、モジュラス 60 なら 60 分周です。D3〜D0 をディップスイッチやレジスタに接続すれば、分周比を変えられるプログラマブル分周器になり、クロック発生器やステッピングモータの速度制御に使えます。',
        ko: '피드백 로드나 클리어로 74LS160을 모듈러스 N으로 만들면 RCO나 마지막 상태 디코딩 출력에서 $f_{in}/N$ 분주 펄스를 얻습니다(듀티비는 보통 $1/N$). 모듈러스 8이면 8분주, 모듈러스 60이면 60분주입니다. D3~D0를 딥 스위치나 레지스터에 연결하면 분주비를 바꿀 수 있는 프로그래머블 분주기가 되어 클록 발생기와 스테핑 모터 속도 제어에 쓰입니다.',
      },
    },
    {
      title: { zh: 'BCD 显示接口与 100 进制计数器', en: 'BCD display interface and 100-state counters', ja: 'BCD 表示インターフェースと 100 進カウンタ', ko: 'BCD 표시 인터페이스와 100진 카운터' },
      text: {
        zh: '74LS160 的输出本身就是 8421 BCD 码，不需要二进制转十进制电路：个位、十位的 Q3～Q0 分别接一片 BCD-七段译码器，就能显示 00～99。两片同步级联即成为 100 进制计数器，常用于产线计件、脉冲累计、秒表等需要两位十进制的场合；需要更多位时继续按同步级联方式扩展。',
        en: 'The 74LS160 outputs are already 8421 BCD, so no binary-to-decimal conversion is needed: feed the units and tens Q3–Q0 to two BCD-to-seven-segment decoders and the display shows 00–99. Two chips cascaded synchronously form a 100-state counter for production counts, pulse totals, and stopwatches that need two decimal digits; add more stages in the same synchronous way for longer displays.',
        ja: '74LS160 の出力はすでに 8421 BCD なので、2 進から 10 進への変換回路は不要です。下位と上位の Q3〜Q0 をそれぞれ BCD-7 セグメントデコーダに入れれば 00〜99 を表示できます。2 チップを同期カスケードすれば 100 進カウンタとなり、生産数カウント、パルス積算、ストップウォッチなど 2 桁の 10 進表示が必要な場面で使われます。さらに桁を増やすときも同じ同期カスケードで拡張できます。',
        ko: '74LS160의 출력은 이미 8421 BCD이므로 이진-십진 변환 회로가 필요 없습니다. 하위와 상위의 Q3~Q0를 각각 BCD-7세그먼트 디코더에 넣으면 00~99를 표시합니다. 두 칩을 동기 캐스케이드하면 100진 카운터가 되어 생산 수량 계수, 펄스 누적, 스톱워치처럼 두 자리 십진 표시가 필요한 곳에 쓰입니다. 자리를 더 늘릴 때도 같은 동기 캐스케이드 방식으로 확장합니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把 CR′ 和 LD′ 都当成同步或都当成异步', en: 'Treating CR′ and LD′ as if both were synchronous or both asynchronous', ja: 'CR′ と LD′ を両方同期、または両方非同期と考える', ko: 'CR′와 LD′를 둘 다 동기이거나 둘 다 비동기로 생각한다' },
      text: {
        zh: '74LS160 的 CR′ 是异步的：只要为 0 立即清零，所以反馈清零要译码状态 N，并且会有过渡态毛刺；LD′ 是同步的：要等下一个 CP 上升沿才装入，所以反馈置数要译码状态 N−1，波形干净。记反了会少计或多计一个状态；另外 162/163 的 CR′ 才是同步清零。',
        en: 'On the 74LS160, CR′ is asynchronous: it clears at once when 0, so feedback clear decodes state N and leaves a transient glitch; LD′ is synchronous: it loads on the next rising CP edge, so feedback load decodes state N − 1 and stays clean. Swapping them makes the count off by one; and only the 162/163 have a synchronous CR′.',
        ja: '74LS160 の CR′ は非同期で、0 になれば即座にクリアするので、フィードバッククリアは状態 N をデコードし、過渡的なグリッチが残ります。LD′ は同期で、次の CP 立ち上がりでロードするので、フィードバックロードは状態 N−1 をデコードし、波形はきれいです。取り違えると計数が 1 つずれます。また CR′ が同期なのは 162／163 です。',
        ko: '74LS160의 CR′는 비동기라서 0이면 즉시 클리어하므로 피드백 클리어는 상태 N을 디코딩하고 과도 글리치가 남습니다. LD′는 동기라서 다음 CP 상승 에지에서 로드하므로 피드백 로드는 상태 N−1을 디코딩하고 깔끔합니다. 둘을 바꾸면 계수가 하나 어긋납니다. 또한 CR′가 동기인 것은 162/163입니다.',
      },
    },
    {
      title: { zh: '用 160 却按 161 的进位和模值计算', en: 'Using 74LS161 modulus or carry rules on a 74LS160', ja: '74LS160 なのに 74LS161 のモジュラスや桁上げ式を使う', ko: '74LS160인데 74LS161의 모듈러스와 캐리 식을 적용한다' },
      text: {
        zh: '74LS160 是 BCD 十进制，只数 0000～1001，RCO 是 $ET\\cdot Q_3Q_0$；$Q_3Q_2Q_1Q_0$ 的进位公式属于 74LS161/163（模 16，数到 1111）。把 160 接成 161 的 RCO 或译码 1010～1111，计数会完全错乱。做模 10 时 160 自然回 0，无需任何反馈。',
        en: 'The 74LS160 is BCD decimal and counts only 0000–1001, with RCO = $ET\\cdot Q_3Q_0$; the $Q_3Q_2Q_1Q_0$ carry term belongs to the 74LS161/163 (modulus 16, counting to 1111). Expecting 160 to use 161 carry or decoding 1010–1111 gives nonsense. For modulo 10 the 160 wraps naturally with no feedback at all.',
        ja: '74LS160 は BCD 10 進で 0000〜1001 だけを数え、RCO は $ET\\cdot Q_3Q_0$ です。$Q_3Q_2Q_1Q_0$ の桁上げ式は 74LS161／163（モジュラス 16、1111 まで数える）のものです。160 に 161 の RCO を期待したり 1010〜1111 をデコードしたりすると計数は完全に狂います。モジュラス 10 なら 160 は自然に 0 へ戻るのでフィードバックは不要です。',
        ko: '74LS160은 BCD 십진으로 0000~1001만 세며 RCO는 $ET\\cdot Q_3Q_0$입니다. $Q_3Q_2Q_1Q_0$ 캐리 식은 74LS161/163(모듈러스 16, 1111까지 계수)의 것입니다. 160에 161의 RCO를 기대하거나 1010~1111을 디코딩하면 계수가 완전히 틀어집니다. 모듈러스 10이면 160은 피드백 없이 자연히 0으로 돌아갑니다.',
      },
    },
    {
      title: { zh: '忘记 EP、ET 同时为 1，或以为 EP 也控制 RCO', en: 'Forgetting both EP and ET must be 1, or assuming EP also gates RCO', ja: 'EP・ET の両方が 1 必要であること、EP が RCO も制御すると誤解する', ko: 'EP, ET가 모두 1이어야 함을 잊거나 EP도 RCO를 제어한다고 생각한다' },
      text: {
        zh: '计数必须 EP=ET=1；只要一个为 0 就保持。RCO 只由 ET 门控：EP=0、ET=1 时虽然不计数，但只要现态是 1001，RCO 仍会为高。级联时不用的使能端不能悬空，应明确接高或接地。',
        en: 'Counting needs EP = ET = 1; if either is 0 the counter holds. RCO is gated only by ET: with EP = 0 and ET = 1 the chip does not count, yet RCO is still high whenever the present state is 1001. Do not leave unused enable inputs floating; tie them clearly high or low.',
        ja: '計数には EP=ET=1 が必要で、どちらかが 0 なら保持します。RCO をゲートするのは ET だけです。EP=0、ET=1 では計数しませんが、現在状態が 1001 なら RCO は High のままです。カスケードで使わないイネーブル入力は浮かせず、ハイか Low に明確に固定します。',
        ko: '계수에는 EP=ET=1이 필요하고 둘 중 하나라도 0이면 유지됩니다. RCO는 ET만 게이트합니다. EP=0, ET=1이면 계수하지 않지만 현재 상태가 1001이면 RCO는 여전히 하이입니다. 캐스케이드에서 쓰지 않는 인에이블 입력은 떠 있게 두지 말고 하이나 로우로 분명히 고정하세요.',
      },
    },
    {
      title: { zh: '级联模 24/60 时只置数一片、D 端没接 0000 或译码错状态', en: 'Loading only one chip, leaving D unconnected to 0000, or decoding the wrong state in mod 24/60', ja: 'モジュラス 24／60 で片方だけロード、D を 0000 にしない、状態を間違えてデコードする', ko: '모듈러스 24/60에서 한 칩만 로드하거나 D를 0000으로 두지 않거나 상태를 잘못 디코딩한다' },
      text: {
        zh: '模 24 应在末态 23（高位 0010、低位 0011）译码 $Q_{H1}Q_{L1}Q_{L0}$，模 60 应在末态 59（高位 0101、低位 1001）译码 $Q_{H2}Q_{H0}Q_{L3}Q_{L0}$，两片的 LD′ 必须接同一个低有效信号、所有 D 端接 0000，下一个 CP 两片才一起回到 00。若误译状态 24/60 就变成异步清零方案，会出现过渡毛刺；只拉低一片或 D 不接 0000，循环会跳到错误数值。',
        en: 'Modulo 24 should decode the last state 23 (high 0010, low 0011) as $Q_{H1}Q_{L1}Q_{L0}$, and modulo 60 should decode the last state 59 (high 0101, low 1001) as $Q_{H2}Q_{H0}Q_{L3}Q_{L0}$. Both LD′ pins must receive the same active-low signal and every D input must be 0000 so both chips return to 00 together on the next CP edge. Decoding state 24/60 instead turns it into an asynchronous clear with a transient glitch; pulling only one LD′ low or leaving D away from 0000 makes the loop jump to wrong values.',
        ja: 'モジュラス 24 は最終状態 23（高位 0010、低位 0011）を $Q_{H1}Q_{L1}Q_{L0}$ としてデコードし、モジュラス 60 は最終状態 59（高位 0101、低位 1001）を $Q_{H2}Q_{H0}Q_{L3}Q_{L0}$ としてデコードします。両方の LD′ に同じアクティブ Low 信号を入れ、すべての D を 0000 にしないと、次の CP で両チップがそろって 00 に戻りません。状態 24／60 をデコードすると非同期クリアになり過渡グリッチが出ますし、片方の LD′ だけを Low にしたり D を 0000 にしなかったりすると、ループが誤った値に飛びます。',
        ko: '모듈러스 24는 마지막 상태 23(상위 0010, 하위 0011)을 $Q_{H1}Q_{L1}Q_{L0}$로 디코딩하고, 모듈러스 60은 마지막 상태 59(상위 0101, 하위 1001)를 $Q_{H2}Q_{H0}Q_{L3}Q_{L0}$로 디코딩해야 합니다. 두 LD′에 같은 액티브 로우 신호를 넣고 모든 D를 0000으로 두어야 다음 CP에서 두 칩이 함께 00으로 돌아갑니다. 상태 24/60을 대신 디코딩하면 비동기 클리어가 되어 과도 글리치가 생기고, 한쪽 LD′만 로우로 만들거나 D를 0000으로 두지 않으면 루프가 엉뚱한 값으로 튑니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '功能表优先级：CR′ 异步清零（最高，立即 0000）→ LD′ 同步置数（↑CP 装入 D3～D0，压过计数）→ EP=ET=1 计数（0000→…→1001→0000）→ 任一使能为 0 保持；RCO=ET·Q3Q0，只在 1001 且 ET=1 时为高。',
      '型号区别：160/162 是 BCD 模 10（RCO=ET·Q3Q0），161/163 是二进制模 16（RCO=ET·Q3Q2Q1Q0）；160/161 异步清零，162/163 同步清零；四者都是同步置数，CR′、LD′ 均低有效。',
      '任意模 N（单片 N≤9）：异步反馈清零译码 N 接 CR′，有过渡态毛刺；同步反馈置数译码 N−1 接 LD′ 且 D=0000，无毛刺、推荐；模 8：LD′=(Q2Q1Q0)′，在状态 0111 译码。',
      '两片同步级联：共用 CP，低位 RCO 接高位 EP、ET（异步级联则 RCO 反相接高位 CP，延迟累积）；模 24 译码 23=0010 0011（QH1·QL1·QL0），模 60 译码 59=0101 1001（QH2·QH0·QL3·QL0），两片 LD′ 并接、同时置 0000。',
    ],
    en: [
      'Function-table priority: CR′ asynchronous clear (highest, 0000 at once) → LD′ synchronous load (↑CP loads D3–D0, overriding count) → EP = ET = 1 count (0000→…→1001→0000) → either enable 0 holds; RCO = ET·Q3Q0 is high only in 1001 with ET = 1.',
      'Family differences: 160/162 are BCD modulus 10 (RCO = ET·Q3Q0), 161/163 are binary modulus 16 (RCO = ET·Q3Q2Q1Q0); 160/161 clear asynchronously, 162/163 clear synchronously; all four load synchronously and have active-low CR′ and LD′.',
      'Any modulus N (single chip, N ≤ 9): asynchronous feedback clear decodes N into CR′ and leaves a transient glitch; synchronous feedback load decodes N − 1 into LD′ with D = 0000, glitch-free and preferred; for mod 8, LD′ = (Q2Q1Q0)′ decoded at state 0111.',
      'Two-chip synchronous cascade: shared CP, low RCO to high EP and ET (an asynchronous cascade inverts RCO to clock the high chip and accumulates delay); mod 24 decodes 23 = 0010 0011 (QH1·QL1·QL0), mod 60 decodes 59 = 0101 1001 (QH2·QH0·QL3·QL0), with both LD′ tied together and all D = 0000.',
    ],
    ja: [
      '機能表の優先順位：CR′ 非同期クリア（最優先、即 0000）→ LD′ 同期ロード（↑CP で D3〜D0 をロード、計数より優先）→ EP=ET=1 計数（0000→…→1001→0000）→ どちらかのイネーブルが 0 なら保持。RCO=ET·Q3Q0 は 1001 かつ ET=1 のときだけ High。',
      '機種の違い：160/162 は BCD モジュラス 10（RCO=ET·Q3Q0）、161/163 はバイナリモジュラス 16（RCO=ET·Q3Q2Q1Q0）。160/161 は非同期クリア、162/163 は同期クリア。4 機種とも同期ロードで、CR′・LD′ はアクティブ Low。',
      '任意モジュラス N（1 チップ、N≤9）：非同期フィードバッククリアは N をデコードして CR′ へ（過渡グリッチあり）。同期フィードバックロードは N−1 をデコードして LD′ へ、D=0000（グリッチなしで推奨）。モジュラス 8 は状態 0111 で LD′=(Q2Q1Q0)′。',
      '2 チップ同期カスケード：CP を共有し、下位 RCO を高位 EP・ET へ（非同期カスケードは RCO を反転して高位 CP に入り遅延が蓄積）。モジュラス 24 は 23=0010 0011 を QH1·QL1·QL0 で、モジュラス 60 は 59=0101 1001 を QH2·QH0·QL3·QL0 でデコードし、両 LD′ をまとめて 0000 をロード。',
    ],
    ko: [
      '기능표 우선순위: CR′ 비동기 클리어(최우선, 즉시 0000) → LD′ 동기 로드(↑CP에서 D3~D0 로드, 계수보다 우선) → EP=ET=1 계수(0000→…→1001→0000) → 둘 중 하나라도 0이면 유지. RCO=ET·Q3Q0는 1001이고 ET=1일 때만 하이.',
      '기종 차이: 160/162는 BCD 모듈러스 10(RCO=ET·Q3Q0), 161/163은 이진 모듈러스 16(RCO=ET·Q3Q2Q1Q0). 160/161은 비동기 클리어, 162/163은 동기 클리어. 네 기종 모두 동기 로드이며 CR′, LD′는 액티브 로우.',
      '임의 모듈러스 N(단일 칩, N≤9): 비동기 피드백 클리어는 N을 디코딩해 CR′로(과도 글리치 있음). 동기 피드백 로드는 N−1을 디코딩해 LD′로, D=0000(글리치 없어 권장). 모듈러스 8은 상태 0111에서 LD′=(Q2Q1Q0)′.',
      '두 칩 동기 캐스케이드: CP를 공유하고 하위 RCO를 상위 EP, ET로(비동기 캐스케이드는 RCO를 반전해 상위 CP에 넣으며 지연 누적). 모듈러스 24는 23=0010 0011을 QH1·QL1·QL0로, 모듈러스 60은 59=0101 1001을 QH2·QH0·QL3·QL0로 디코딩하고 두 LD′를 함께 묶어 0000을 로드.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '用 74LS160 的同步置数法（D3～D0 全接 0000）构成模 8 计数器，应在哪个状态译码、LD′ 的表达式是？',
        en: 'A modulo-8 counter is built with a 74LS160 using synchronous loading (D3–D0 tied to 0000). Which state is decoded, and what is LD′?',
        ja: '74LS160 の同期ロード（D3〜D0 をすべて 0000）でモジュラス 8 カウンタを作るとき、デコードする状態と LD′ の式は？',
        ko: '74LS160의 동기 로드(D3~D0를 모두 0000)로 모듈러스 8 카운터를 만들 때, 어느 상태를 디코딩하고 LD′는 무엇인가요?',
      },
      options: {
        zh: ['状态 8（1000），$LD′=\\overline{Q_3}$', '状态 7（0111），$LD′=\\overline{Q_2Q_1Q_0}$', '状态 7（0111），$LD′=\\overline{Q_3Q_2Q_1Q_0}$', '状态 0（0000），$LD′=\\overline{\\overline{Q_3}\\,\\overline{Q_2}\\,\\overline{Q_1}\\,\\overline{Q_0}}$'],
        en: ['State 8 (1000), $LD′=\\overline{Q_3}$', 'State 7 (0111), $LD′=\\overline{Q_2Q_1Q_0}$', 'State 7 (0111), $LD′=\\overline{Q_3Q_2Q_1Q_0}$', 'State 0 (0000), $LD′=\\overline{\\overline{Q_3}\\,\\overline{Q_2}\\,\\overline{Q_1}\\,\\overline{Q_0}}$'],
        ja: ['状態 8（1000）、$LD′=\\overline{Q_3}$', '状態 7（0111）、$LD′=\\overline{Q_2Q_1Q_0}$', '状態 7（0111）、$LD′=\\overline{Q_3Q_2Q_1Q_0}$', '状態 0（0000）、$LD′=\\overline{\\overline{Q_3}\\,\\overline{Q_2}\\,\\overline{Q_1}\\,\\overline{Q_0}}$'],
        ko: ['상태 8(1000), $LD′=\\overline{Q_3}$', '상태 7(0111), $LD′=\\overline{Q_2Q_1Q_0}$', '상태 7(0111), $LD′=\\overline{Q_3Q_2Q_1Q_0}$', '상태 0(0000), $LD′=\\overline{\\overline{Q_3}\\,\\overline{Q_2}\\,\\overline{Q_1}\\,\\overline{Q_0}}$'],
      },
      answer: 1,
      explain: {
        zh: 'LD′ 是同步置数，必须在末态 N−1=7 让 LD′=0，等下一个 CP 上升沿才装入 0000，所以有效状态是 0000～0111 共 8 个。状态 7 为 0111，$LD′=\\overline{Q_2Q_1Q_0}$（三输入与非门）。译码状态 8（1000）是异步清零 CR′ 的做法，而且会多出过渡毛刺；用 $\\overline{Q_3Q_2Q_1Q_0}$ 在 0111 永远为 1，根本不会置数；在 0000 译码会让计数器一装入 0 就再次置 0 而卡死。',
        en: 'LD′ is synchronous, so it must go low in the last state N − 1 = 7 and wait for the next rising CP edge to load 0000; the valid states are 0000–0111, eight in total. State 7 is 0111, so $LD′=\\overline{Q_2Q_1Q_0}$ from a 3-input NAND. Decoding state 8 (1000) is the asynchronous-clear approach and adds a transient glitch; $\\overline{Q_3Q_2Q_1Q_0}$ is always 1 at 0111, so it never loads; decoding 0000 makes the counter load 0 again as soon as it reaches 0, so it hangs at zero.',
        ja: 'LD′ は同期なので、最終状態 N−1=7 で 0 にし、次の CP 立ち上がりで 0000 をロードします。有効状態は 0000〜0111 の 8 個です。状態 7 は 0111 なので $LD′=\\overline{Q_2Q_1Q_0}$（3 入力 NAND）です。状態 8（1000）のデコードは非同期クリア CR′ の方法で過渡グリッチが増えます。$\\overline{Q_3Q_2Q_1Q_0}$ は 0111 で常に 1 なのでロードされません。0000 をデコードすると 0 に入った瞬間また 0 をロードして止まります。',
        ko: 'LD′는 동기이므로 마지막 상태 N−1=7에서 0이 되어 다음 CP 상승 에지에서 0000을 로드해야 하며, 유효 상태는 0000~0111의 8개입니다. 상태 7은 0111이므로 $LD′=\\overline{Q_2Q_1Q_0}$(3입력 NAND)입니다. 상태 8(1000)을 디코딩하는 것은 비동기 클리어 CR′ 방식이며 과도 글리치가 더해집니다. $\\overline{Q_3Q_2Q_1Q_0}$는 0111에서 항상 1이라 로드되지 않고, 0000을 디코딩하면 0에 들어가자마자 다시 0을 로드해 멈춥니다.',
      },
    },
    {
      question: {
        zh: '两片 74LS160 同步级联构成模 24 计数器（计 00～23），采用同步置数法回到 00，应在哪个状态译码、译码式是？',
        en: 'Two 74LS160s are cascaded synchronously as a modulo-24 counter (00–23) that returns to 00 by synchronous loading. Which state is decoded, and with what expression?',
        ja: '2 個の 74LS160 を同期カスケードしてモジュラス 24（00〜23）を作り、同期ロードで 00 に戻します。デコードする状態と式は？',
        ko: '74LS160 두 개를 동기 캐스케이드해 모듈러스 24(00~23)를 만들고 동기 로드로 00으로 되돌립니다. 어느 상태를 어떤 식으로 디코딩할까요?',
      },
      options: {
        zh: ['状态 24（0010 0100），$LD′=\\overline{Q_{H1}Q_{L2}}$', '状态 24（0010 0100），$CR′=\\overline{Q_{H1}Q_{L2}}$', '状态 23（0010 0011），$CR′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$', '状态 23（0010 0011），$LD′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$'],
        en: ['State 24 (0010 0100), $LD′=\\overline{Q_{H1}Q_{L2}}$', 'State 24 (0010 0100), $CR′=\\overline{Q_{H1}Q_{L2}}$', 'State 23 (0010 0011), $CR′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$', 'State 23 (0010 0011), $LD′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$'],
        ja: ['状態 24（0010 0100）、$LD′=\\overline{Q_{H1}Q_{L2}}$', '状態 24（0010 0100）、$CR′=\\overline{Q_{H1}Q_{L2}}$', '状態 23（0010 0011）、$CR′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$', '状態 23（0010 0011）、$LD′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$'],
        ko: ['상태 24(0010 0100), $LD′=\\overline{Q_{H1}Q_{L2}}$', '상태 24(0010 0100), $CR′=\\overline{Q_{H1}Q_{L2}}$', '상태 23(0010 0011), $CR′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$', '상태 23(0010 0011), $LD′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$'],
      },
      answer: 3,
      explain: {
        zh: 'LD′ 是同步置数，要译码末态 N−1=23。23 的 BCD 为高位 0010、低位 0011，所以 $LD′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$，两片 LD′ 并接、D3～D0 全接 0000，下一个 CP 同时装入 00。选项 0 把同步置数错译到状态 24，且只取 QH1、QL2，结果会数到 24 才回 0；选项 1 是异步清零的译码（状态 24，产生过渡毛刺），不是同步置数；选项 2 用 CR′ 在 23 清零，会立刻把 23 抹掉，实际只有 23 个状态。',
        en: 'LD′ is synchronous, so you decode the last state N − 1 = 23. In BCD, 23 is high 0010 and low 0011, so $LD′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$; tie both LD′ pins together and all D inputs to 0000, and both chips load 00 on the next CP edge. Option 0 decodes state 24 for a synchronous load and uses only QH1 and QL2, which counts to 24 before wrapping; option 1 is the asynchronous-clear decode (state 24, with a transient glitch), not synchronous load; option 2 clears at 23 with CR′, erasing state 23 and giving only 23 states.',
        ja: 'LD′ は同期なので最終状態 N−1=23 をデコードします。23 の BCD は高位 0010、低位 0011 なので $LD′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$ です。両 LD′ をまとめ、D3〜D0 をすべて 0000 にすると、次の CP で両チップが同時に 00 をロードします。選択肢 0 は同期ロードなのに状態 24 をデコードし、QH1・QL2 しか使わないので 24 まで数えてから戻ります。選択肢 1 は非同期クリアのデコード（状態 24、過渡グリッチあり）で同期ロードではありません。選択肢 2 は CR′ で 23 を即クリアするため状態 23 が消え、実際は 23 状態しかありません。',
        ko: 'LD′는 동기이므로 마지막 상태 N−1=23을 디코딩합니다. 23의 BCD는 상위 0010, 하위 0011이므로 $LD′=\\overline{Q_{H1}Q_{L1}Q_{L0}}$이고, 두 LD′를 묶고 D3~D0를 모두 0000으로 두면 다음 CP에서 두 칩이 동시에 00을 로드합니다. 선택지 0은 동기 로드인데 상태 24를 디코딩하고 QH1, QL2만 써서 24까지 센 뒤 돌아갑니다. 선택지 1은 비동기 클리어 디코딩(상태 24, 과도 글리치 있음)이라 동기 로드가 아닙니다. 선택지 2는 CR′로 23을 즉시 클리어해 상태 23이 사라지므로 실제로는 23개 상태만 됩니다.',
      },
    },
    {
      question: {
        zh: '关于 74LS161 与 74LS160 的区别，下列哪一项正确？',
        en: 'Which statement about the 74LS161 versus the 74LS160 is correct?',
        ja: '74LS161 と 74LS160 の違いについて、正しいものはどれ？',
        ko: '74LS161과 74LS160의 차이에 대한 설명으로 옳은 것은?',
      },
      options: {
        zh: ['161 为模 16 二进制计数器、异步清零，$RCO=ET\\cdot Q_3Q_2Q_1Q_0$', '161 为模 10 BCD 计数器、同步清零，$RCO=ET\\cdot Q_3Q_0$', '161 为模 16 二进制计数器、同步清零，$RCO=ET\\cdot Q_3Q_0$', '161 为模 10 BCD 计数器、异步清零，$RCO=ET\\cdot Q_3Q_2Q_1Q_0$'],
        en: ['161 is modulo-16 binary with asynchronous clear, $RCO=ET\\cdot Q_3Q_2Q_1Q_0$', '161 is modulo-10 BCD with synchronous clear, $RCO=ET\\cdot Q_3Q_0$', '161 is modulo-16 binary with synchronous clear, $RCO=ET\\cdot Q_3Q_0$', '161 is modulo-10 BCD with asynchronous clear, $RCO=ET\\cdot Q_3Q_2Q_1Q_0$'],
        ja: ['161 はモジュラス 16 バイナリ・非同期クリアで $RCO=ET\\cdot Q_3Q_2Q_1Q_0$', '161 はモジュラス 10 BCD・同期クリアで $RCO=ET\\cdot Q_3Q_0$', '161 はモジュラス 16 バイナリ・同期クリアで $RCO=ET\\cdot Q_3Q_0$', '161 はモジュラス 10 BCD・非同期クリアで $RCO=ET\\cdot Q_3Q_2Q_1Q_0$'],
        ko: ['161은 모듈러스 16 이진, 비동기 클리어, $RCO=ET\\cdot Q_3Q_2Q_1Q_0$', '161은 모듈러스 10 BCD, 동기 클리어, $RCO=ET\\cdot Q_3Q_0$', '161은 모듈러스 16 이진, 동기 클리어, $RCO=ET\\cdot Q_3Q_0$', '161은 모듈러스 10 BCD, 비동기 클리어, $RCO=ET\\cdot Q_3Q_2Q_1Q_0$'],
      },
      answer: 0,
      explain: {
        zh: '型号末位为奇数 1 → 4 位二进制（模 16），160/161 为异步清零，所以 161 是模 16 二进制、异步清零，计数到 1111 时 $RCO=ET\\cdot Q_3Q_2Q_1Q_0$ 为高。选项 1 描述的是 74LS162（BCD、同步清零）；选项 2 是 74LS163（模 16、同步清零）；选项 3 把 160 的 BCD 与异步清零和 161 的 RCO 拼在一起，自相矛盾。',
        en: 'An odd last digit 1 means 4-bit binary (modulus 16), and the 160/161 clear asynchronously; so the 161 is modulo-16 binary with asynchronous clear and $RCO=ET\\cdot Q_3Q_2Q_1Q_0$ high at 1111. Option 1 describes the 74LS162 (BCD, synchronous clear); option 2 is the 74LS163 (modulus 16, synchronous clear); option 3 mixes the 160’s BCD and asynchronous clear with the 161’s RCO, which is self-contradictory.',
        ja: '末尾が奇数の 1 なら 4 ビットバイナリ（モジュラス 16）、160／161 は非同期クリアなので、161 はモジュラス 16 バイナリ・非同期クリアで、1111 のとき $RCO=ET\\cdot Q_3Q_2Q_1Q_0$ が High です。選択肢 1 は 74LS162（BCD・同期クリア）、選択肢 2 は 74LS163（モジュラス 16・同期クリア）、選択肢 3 は 160 の BCD・非同期クリアと 161 の RCO を混ぜた矛盾した説明です。',
        ko: '끝자리가 홀수 1이면 4비트 이진(모듈러스 16)이고 160/161은 비동기 클리어이므로, 161은 모듈러스 16 이진, 비동기 클리어이며 1111에서 $RCO=ET\\cdot Q_3Q_2Q_1Q_0$가 하이입니다. 선택지 1은 74LS162(BCD, 동기 클리어), 선택지 2는 74LS163(모듈러스 16, 동기 클리어)이고, 선택지 3은 160의 BCD·비동기 클리어와 161의 RCO를 섞어 모순됩니다.',
      },
    },
  ],
  related: ['t-flipflop', 'jk-flipflop', 'd-flipflop', 'shift-register-74hc194', 'seven-segment'],
  lab: { engine: 'counter' },
  model3d: { kind: 'dip', label: '74LS160', pins: 16, bodyColor: '#1b1e24', accent: '#2f8f6b' },
  sources: [
    '数字电子技术 · 第6章 时序逻辑电路（计数器）',
    '数字电子技术 · 第6章 6.5 若干典型的时序逻辑集成电路',
    '核心讲义 · 数电 四、锁存器、触发器与时序逻辑电路（4.4 计数器与 74LS160：同步置数法构成任意进制计数器）',
    '核心讲义 · 数电 四、锁存器、触发器与时序逻辑电路（4.5 级联设计、4.7 74LS160/161/162/163 区别）',
  ],
};

export default doc;
