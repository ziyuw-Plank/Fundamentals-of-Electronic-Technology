import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'sr-latch',
  course: 'digital',
  category: 'sequential',
  chapter: 'digital-5',
  order: 29,
  level: 'beginner',
  name: { zh: 'SR 锁存器', en: 'SR Latch', ja: 'SR ラッチ', ko: 'SR 래치' },
  alias: { zh: '基本 SR 锁存器 / 置位-复位锁存器 / NOR 锁存器', en: 'Set–Reset latch / NOR latch / SR bistable', ja: 'セット・リセットラッチ / NOR ラッチ / SR 双安定回路', ko: '세트-리셋 래치 / NOR 래치 / SR 쌍안정 회로' },
  symbol: 'sr-latch',
  tagline: {
    zh: '两个交叉耦合的 NOR 门，就能把 1 位二进制“记”住——时序逻辑的第一块积木。',
    en: 'Two cross-coupled NOR gates are enough to remember one bit — the first building block of sequential logic.',
    ja: '2 つの NOR ゲートを交差結合するだけで 1 ビットを記憶できる、順序回路の最初の構成要素です。',
    ko: 'NOR 게이트 두 개를 교차 결합하는 것만으로 1비트를 기억하는, 순차 논리의 첫 번째 기본 블록입니다.',
  },
  analogy: {
    zh: '玄关有一盏灯和两个按钮：按一下“开灯”按钮（S），松手后灯仍然亮着；按一下“关灯”按钮（R），松手后灯仍然灭着；两个都不按，灯保持上一次的状态。如果两只手同时把两个按钮按下去，电路会陷入“既开又关”的别扭状态，等你同时松手时，灯最后是亮是灭就只能听天由命了。',
    en: 'Imagine a hallway lamp with two push buttons. Tap “ON” (S) and the lamp stays on after you let go; tap “OFF” (R) and it stays off. Press neither and the lamp keeps whatever state it had last. But press both buttons at the same instant, and the circuit is caught in a contradictory “on and off” condition — when you release both together, whether the lamp ends up on or off is anybody’s guess.',
    ja: '玄関の照明に 2 つの押しボタンがあると想像してください。「点灯」ボタン（S）を押して離しても明かりはついたまま、「消灯」ボタン（R）を押して離しても消えたままです。どちらも押さなければ、直前の状態を保ちます。ところが 2 つのボタンを同時に押すと「点灯かつ消灯」という矛盾した状態に陥り、両方を同時に離したときに明かりがつくか消えるかは運任せになります。',
    ko: '현관에 전등 하나와 버튼 두 개가 있다고 상상해 보세요. ‘켜기’ 버튼(S)을 눌렀다 떼도 전등은 켜진 채로 있고, ‘끄기’ 버튼(R)을 눌렀다 떼도 꺼진 채로 있습니다. 아무것도 누르지 않으면 전등은 마지막 상태를 그대로 유지합니다. 그런데 두 버튼을 동시에 누르면 회로는 ‘켜짐이면서 꺼짐’이라는 모순된 상태에 빠지고, 두 손을 동시에 떼는 순간 전등이 켜질지 꺼질지는 운에 맡겨야 합니다.',
  },
  overview: {
    zh: 'SR 锁存器（Set–Reset Latch）是最简单的双稳态存储单元：两个 NOR 门（或两个 NAND 门）交叉耦合，靠正反馈把 1 位二进制信息保存在一对互补输出 $Q$ 与 $\\overline{Q}$ 上。它存在的理由是组合逻辑没有记忆，而任何时序电路——寄存器、计数器、状态机——都必须先能“存住”1 位。典型实现有高有效的 NOR 型（$S=1$ 置 1、$R=1$ 清 0）和低有效的 NAND 型，课程与芯片中常见 CD4043（四路高有效、三态输出）和 74HC279（四路低有效）；它还作为核心单元藏在 D 锁存器与 555 定时器内部。使用时有两个关键提醒：$S$ 与 $R$ 不能同时有效（NOR 型要求 $S\\cdot R=0$），否则两个输出同时为 0，撤去信号后会发生竞争、次态不确定；另外它是电平敏感锁存器，使能有效期间输入的任何变化和毛刺都会直接传到输出，不能当成边沿触发器用。',
    en: 'The SR (Set–Reset) latch is the simplest bistable memory cell: two cross-coupled NOR gates (or two NAND gates) use positive feedback to hold one bit on a pair of complementary outputs $Q$ and $\\overline{Q}$. It exists because combinational logic has no memory, and every sequential circuit — registers, counters, state machines — first needs a way to hold one bit. Common forms are the active-high NOR latch ($S=1$ sets, $R=1$ resets) and the active-low NAND latch; course-relevant ICs include the CD4043 (four active-high latches with three-state outputs) and 74HC279 (four active-low latches). It also lives inside D latches and the 555 timer as a core element. Two cautions matter in practice: never assert $S$ and $R$ together (the NOR version requires $S\\cdot R=0$), because both outputs go to 0 and releasing the inputs triggers a race with an unpredictable next state; and remember it is a level-sensitive latch, so any input change or glitch while enabled passes straight to the outputs — it is not an edge-triggered flip-flop.',
    ja: 'SR（セット・リセット）ラッチは最も基本的な双安定記憶セルです。2 つの NOR ゲート（または NAND ゲート）を交差結合し、正帰還によって 1 ビットの情報を相補出力 $Q$ と $\\overline{Q}$ に保持します。組合せ回路には記憶がないため、レジスタ・カウンタ・状態機械などあらゆる順序回路がまず「1 ビットを保つ」手段を必要とするのが存在理由です。代表的な形はアクティブ High の NOR 型（$S=1$ でセット、$R=1$ でリセット）とアクティブ Low の NAND 型で、授業や実物では CD4043（4 回路・アクティブ High・3 ステート出力）や 74HC279（4 回路・アクティブ Low）がよく使われます。また D ラッチや 555 タイマの内部にも中核素子として入っています。実用上の注意は 2 点です。$S$ と $R$ を同時に有効にしてはいけません（NOR 型では $S\\cdot R=0$ が条件）。両出力が 0 になり、入力を戻したときに競合して次状態が不定になります。さらにこれはレベル感知ラッチであり、イネーブル有効中の入力変化やグリッチはそのまま出力へ抜けるので、エッジトリガ型フリップフロップの代わりには使えません。',
    ko: 'SR(세트-리셋) 래치는 가장 단순한 쌍안정 메모리 셀입니다. NOR 게이트 두 개(또는 NAND 게이트 두 개)를 교차 결합해 정궤환으로 1비트 정보를 상보 출력 $Q$와 $\\overline{Q}$에 저장합니다. 조합 논리에는 기억이 없고, 레지스터·카운터·상태 기계 같은 모든 순차 회로가 먼저 ‘1비트를 붙잡는’ 수단을 필요로 하기 때문에 존재합니다. 대표적인 형태는 액티브 하이 NOR형($S=1$이면 세트, $R=1$이면 리셋)과 액티브 로우 NAND형이며, 수업과 실제 부품에서는 CD4043(4회로, 액티브 하이, 3상태 출력)과 74HC279(4회로, 액티브 로우)가 자주 쓰입니다. D 래치와 555 타이머 내부에도 핵심 소자로 들어 있습니다. 실무에서 중요한 주의는 두 가지입니다. $S$와 $R$을 동시에 유효하게 하면 안 됩니다(NOR형은 $S\\cdot R=0$이 조건). 두 출력이 모두 0이 되고 입력을 되돌리는 순간 경합이 일어나 다음 상태가 불확정해집니다. 또한 레벨 감지 래치이므로 인에이블이 유효한 동안의 입력 변화나 글리치는 그대로 출력으로 빠져나가며, 에지 트리거 플립플롭 대신 사용할 수 없습니다.',
  },
  principle: [
    {
      title: { zh: '① 要解决什么问题：让电路“记住”1 位', en: '① The problem: making a circuit remember one bit', ja: '① 解決したいこと：回路に 1 ビットを「記憶」させる', ko: '① 해결할 문제: 회로에 1비트를 ‘기억’시키기' },
      text: {
        zh: '与门、或门这类组合逻辑电路的输出只由“当前”输入决定，输入一撤，结果就消失。时序逻辑需要把过去的信息留下来，最小的存储单位是 1 位二进制（0 或 1）。把两个反相功能的门首尾相接形成正反馈，就能得到两个稳定状态：$Q=1,\\ \\overline{Q}=0$ 和 $Q=0,\\ \\overline{Q}=1$。电路停在哪一个状态，就“记住”了哪一位；介于两者之间的临界点叫亚稳态，电路不会长期停在那里。',
        en: 'Combinational circuits such as AND and OR gates respond only to the present inputs; remove the input and the result vanishes. Sequential logic must retain past information, and the smallest unit of storage is one bit (0 or 1). Wire two inverting gates output-to-input so they form positive feedback, and you get two stable states: $Q=1,\\ \\overline{Q}=0$ and $Q=0,\\ \\overline{Q}=1$. Whichever state the circuit settles in is the bit it remembers; the threshold point in between is a metastable state where the circuit cannot rest.',
        ja: 'AND ゲートや OR ゲートなどの組合せ回路は「現在の」入力だけで出力が決まり、入力を外すと結果も消えます。順序回路では過去の情報を保持する必要があり、最小の記憶単位は 1 ビット（0 か 1）です。反転機能を持つ 2 つのゲートを出力から入力へ戻して正帰還をかけると、$Q=1,\\ \\overline{Q}=0$ と $Q=0,\\ \\overline{Q}=1$ の 2 つの安定状態が生まれます。どちらに落ち着いたかが記憶されたビットです。その中間のしきい点は準安定状態と呼ばれ、回路が長くとどまることはできません。',
        ko: 'AND 게이트나 OR 게이트 같은 조합 논리 회로의 출력은 ‘현재’ 입력만으로 결정되며, 입력을 떼면 결과도 사라집니다. 순차 논리는 과거의 정보를 보존해야 하고, 가장 작은 저장 단위는 1비트(0 또는 1)입니다. 반전 기능이 있는 게이트 두 개를 출력에서 입력으로 되돌려 정궤환을 만들면 $Q=1,\\ \\overline{Q}=0$과 $Q=0,\\ \\overline{Q}=1$라는 두 가지 안정 상태가 생깁니다. 어느 상태에 머무르는지가 바로 기억된 비트입니다. 그 사이의 임계점은 준안정 상태라서 회로가 오래 머물 수 없습니다.',
      },
    },
    {
      title: { zh: '② 交叉耦合 NOR：正反馈怎样锁住状态', en: '② Cross-coupled NOR gates: how positive feedback locks the state', ja: '② 交差結合 NOR：正帰還が状態を保持する仕組み', ko: '② 교차 결합 NOR: 정궤환이 상태를 붙잡는 원리' },
      text: {
        zh: '基本 NOR 锁存器把两个 2 输入 NOR 门交叉连接：上门的输出 $Q$ 接到下门的输入，下门的输出 $\\overline{Q}$ 接到上门的输入，于是 $Q=\\overline{R+\\overline{Q}}$，$\\overline{Q}=\\overline{S+Q}$。若令 $S=1,R=0$，下门输出 $\\overline{Q}$ 被强制为 0；上门两个输入（$R$ 与 $\\overline{Q}$）都为 0，于是 $Q=1$。此时即使 $S$ 回到 0，$Q=1$ 仍通过反馈让下门保持 $\\overline{Q}=0$，状态被锁住。假设用 5 V 供电，一个宽度足够的 5 V 脉冲加到 $S$ 端，就能把 $Q$ 从 0 V 写到 5 V 并一直保持。',
        en: 'The basic NOR latch cross-couples two 2-input NOR gates: the upper output $Q$ feeds an input of the lower gate, and the lower output $\\overline{Q}$ feeds an input of the upper gate, so $Q=\\overline{R+\\overline{Q}}$ and $\\overline{Q}=\\overline{S+Q}$. Set $S=1, R=0$: the lower gate is forced to $\\overline{Q}=0$; both inputs of the upper gate ($R$ and $\\overline{Q}$) are now 0, so $Q=1$. Even after $S$ returns to 0, $Q=1$ feeds back and keeps $\\overline{Q}=0$, locking the state. With a 5 V supply, a sufficiently wide 5 V pulse on $S$ writes $Q$ from 0 V to 5 V, and it stays there.',
        ja: '基本 NOR ラッチは 2 入力 NOR ゲート 2 個を交差結合します。上のゲートの出力 $Q$ を下のゲートの入力へ、下のゲートの出力 $\\overline{Q}$ を上のゲートの入力へ戻すので、$Q=\\overline{R+\\overline{Q}}$、$\\overline{Q}=\\overline{S+Q}$ となります。$S=1, R=0$ とすると下のゲートの出力は $\\overline{Q}=0$ に固定され、上のゲートの 2 入力（$R$ と $\\overline{Q}$）がともに 0 になるため $Q=1$ です。$S$ を 0 に戻しても、$Q=1$ が帰還して $\\overline{Q}=0$ を保つので状態は保持されます。5 V 電源なら、幅の十分な 5 V パルスを $S$ に入れるだけで $Q$ を 0 V から 5 V へ書き込み、そのまま保てます。',
        ko: '기본 NOR 래치는 2입력 NOR 게이트 두 개를 교차 결합합니다. 위쪽 게이트의 출력 $Q$를 아래쪽 게이트 입력으로, 아래쪽 출력 $\\overline{Q}$를 위쪽 입력으로 되돌리므로 $Q=\\overline{R+\\overline{Q}}$, $\\overline{Q}=\\overline{S+Q}$입니다. $S=1, R=0$으로 두면 아래쪽 게이트 출력이 $\\overline{Q}=0$으로 고정되고, 위쪽 게이트의 두 입력($R$과 $\\overline{Q}$)이 모두 0이므로 $Q=1$이 됩니다. $S$가 다시 0으로 돌아가도 $Q=1$이 궤환되어 $\\overline{Q}=0$을 유지하므로 상태가 붙잡힙니다. 5 V 전원이라면 폭이 충분한 5 V 펄스를 $S$에 넣는 것만으로 $Q$를 0 V에서 5 V로 써 넣고 그대로 유지할 수 있습니다.',
      },
    },
    {
      title: { zh: '③ 特性表：保持、置位、复位与禁止', en: '③ The function table: hold, set, reset and forbidden', ja: '③ 機能表：保持・セット・リセット・禁止', ko: '③ 기능표: 유지, 세트, 리셋, 금지' },
      text: {
        zh: '高有效 NOR 锁存器的规则只有四条：$S=0,R=0$ 时保持原状态（$Q^{n+1}=Q^n$）；$S=1,R=0$ 时置 1；$S=0,R=1$ 时清 0；$S=1,R=1$ 时两个 NOR 门都被强制输出 0，$Q=\\overline{Q}=0$，互补关系被破坏，属于禁止状态。看一个具体序列：初始 $Q=0$，依次输入 $(S,R)=(1,0)\\to(0,0)\\to(0,1)\\to(0,0)$，则 $Q$ 依次变为 $1\\to1\\to0\\to0$。注意第二步和第四步输入都是 00，输出却分别是 1 和 0——这正是“记忆”的体现。',
        en: 'The active-high NOR latch has just four rules: with $S=0,R=0$ it holds ($Q^{n+1}=Q^n$); $S=1,R=0$ sets it to 1; $S=0,R=1$ clears it to 0; and $S=1,R=1$ forces both NOR outputs to 0, so $Q=\\overline{Q}=0$, breaking complementarity — this is the forbidden state. Try a concrete sequence: start at $Q=0$ and apply $(S,R)=(1,0)\\to(0,0)\\to(0,1)\\to(0,0)$; then $Q$ runs $1\\to1\\to0\\to0$. The second and fourth steps both have input 00 yet output 1 and 0 respectively — that is memory in action.',
        ja: 'アクティブ High の NOR ラッチの規則は 4 つだけです。$S=0,R=0$ なら前の状態を保持（$Q^{n+1}=Q^n$）、$S=1,R=0$ なら 1 にセット、$S=0,R=1$ なら 0 にリセット、$S=1,R=1$ なら両方の NOR 出力が 0 に固定されて $Q=\\overline{Q}=0$ となり相補関係が壊れる禁止状態です。具体例で確認しましょう。初期 $Q=0$ として $(S,R)=(1,0)\\to(0,0)\\to(0,1)\\to(0,0)$ の順に入力すると、$Q$ は $1\\to1\\to0\\to0$ と変化します。2 番目と 4 番目はどちらも入力 00 なのに出力は 1 と 0 ——これが記憶のはたらきです。',
        ko: '액티브 하이 NOR 래치의 규칙은 네 가지뿐입니다. $S=0,R=0$이면 이전 상태 유지($Q^{n+1}=Q^n$), $S=1,R=0$이면 1로 세트, $S=0,R=1$이면 0으로 리셋, $S=1,R=1$이면 두 NOR 출력이 모두 0으로 고정되어 $Q=\\overline{Q}=0$이 되고 상보 관계가 깨지는 금지 상태입니다. 구체적인 예를 보세요. 초기 $Q=0$에서 $(S,R)=(1,0)\\to(0,0)\\to(0,1)\\to(0,0)$ 순서로 입력하면 $Q$는 $1\\to1\\to0\\to0$으로 변합니다. 두 번째와 네 번째는 똑같이 입력이 00인데 출력은 각각 1과 0입니다. 이것이 바로 기억입니다.',
      },
    },
    {
      title: { zh: '④ 为什么 S=R=1 是禁止的：竞争与亚稳态', en: '④ Why S=R=1 is forbidden: race and metastability', ja: '④ なぜ S=R=1 が禁止か：競合と準安定状態', ko: '④ S=R=1이 금지인 이유: 경합과 준안정 상태' },
      text: {
        zh: '$S=R=1$ 时两个 NOR 门的输出都被拉成 0，$Q$ 与 $\\overline{Q}$ 不再互补。更麻烦的是，如果 $S$、$R$ 同时回到 0，两个门都在等对方先变化，谁先翻转取决于器件延迟的微小差异：可能停在 $Q=1$，也可能停在 $Q=0$，甚至短暂停在中间电平（亚稳态）。因此正常使用时必须保证约束 $S\\cdot R=0$，这就是特性方程 $Q^{n+1}=S+\\overline{R}Q^n$ 总要附带 $SR=0$ 的原因。类似地，若置位或复位脉冲窄于最小脉宽 $t_W$，输出也可能来不及越过临界点而回到原态或进入亚稳态。',
        en: 'With $S=R=1$, both NOR outputs are dragged to 0 and $Q$ and $\\overline{Q}$ are no longer complements. Worse, if $S$ and $R$ return to 0 at the same moment, each gate waits for the other to move first, so tiny mismatches in gate delay decide the winner: the latch may settle at $Q=1$, at $Q=0$, or hover briefly at an intermediate level (metastability). That is why the constraint $S\\cdot R=0$ always accompanies the characteristic equation $Q^{n+1}=S+\\overline{R}Q^n$. Likewise, if a set or reset pulse is narrower than the minimum pulse width $t_W$, the output may fail to cross the threshold and fall back or hang in a metastable state.',
        ja: '$S=R=1$ では両方の NOR 出力が 0 に引っ張られ、$Q$ と $\\overline{Q}$ は相補ではなくなります。さらに困るのは、$S$ と $R$ が同時に 0 へ戻ると 2 つのゲートが互いの変化を待ち合い、どちらが先に反転するかが素子遅延のわずかな差で決まることです。$Q=1$ に落ち着くことも、$Q=0$ になることも、一瞬中間電位（準安定状態）にとどまることもあります。だから特性方程式 $Q^{n+1}=S+\\overline{R}Q^n$ には必ず制約 $S\\cdot R=0$ が付きます。同様に、セット／リセットパルスが最小パルス幅 $t_W$ より短いと、出力がしきい値を越えられず元に戻ったり準安定状態に陥ったりします。',
        ko: '$S=R=1$이면 두 NOR 출력이 모두 0으로 끌려 내려가 $Q$와 $\\overline{Q}$가 더 이상 상보가 아닙니다. 더 곤란한 것은 $S$와 $R$이 동시에 0으로 돌아올 때 두 게이트가 서로 먼저 변하기를 기다리며, 누가 먼저 뒤집힐지가 소자 지연의 미세한 차이로 결정된다는 점입니다. $Q=1$에 안착할 수도, $Q=0$이 될 수도, 잠시 중간 전압(준안정 상태)에 머물 수도 있습니다. 그래서 특성 방정식 $Q^{n+1}=S+\\overline{R}Q^n$에는 항상 제약 $S\\cdot R=0$이 따라붙습니다. 마찬가지로 세트/리셋 펄스가 최소 펄스 폭 $t_W$보다 짧으면 출력이 임계점을 넘지 못하고 원래 상태로 되돌아가거나 준안정 상태에 빠질 수 있습니다.',
      },
    },
    {
      title: { zh: '⑤ 常见变形：低有效 NAND 型与门控 SR', en: '⑤ Common variants: the active-low NAND latch and the gated SR latch', ja: '⑤ よくある変形：アクティブ Low の NAND 型とゲート付き SR', ko: '⑤ 대표 변형: 액티브 로우 NAND형과 게이트형 SR' },
      text: {
        zh: '把两个 NOR 换成两个 NAND，就得到低有效输入的 SR 锁存器：$\\overline{S}=0,\\overline{R}=1$ 置 1，$\\overline{S}=1,\\overline{R}=0$ 清 0，两者都为 1 保持，两者都为 0 是禁止状态——约束写成 $\\overline{S}\\cdot\\overline{R}=0$，也就是 $\\overline{S}+\\overline{R}=1$。在基本锁存器前再加两个受使能 $EN$ 控制的门，就得到门控 SR 锁存器：$EN=0$ 时输入被封锁、状态保持；$EN=1$ 时与基本 SR 相同，且仍要满足 $S\\cdot R=0$。门控 SR 在 $EN=1$ 的整个电平期间对输入透明，输入多次变化会直接传到输出，所以它仍然是电平敏感锁存器，而不是边沿触发器。',
        en: 'Replace the two NOR gates with NAND gates and you get the active-low SR latch: $\\overline{S}=0,\\overline{R}=1$ sets it to 1, $\\overline{S}=1,\\overline{R}=0$ resets it to 0, both at 1 holds, and both at 0 is forbidden — written as $\\overline{S}\\cdot\\overline{R}=0$, or equivalently $\\overline{S}+\\overline{R}=1$. Adding two enable-controlled gates ahead of the basic latch gives the gated SR latch: with $EN=0$ the inputs are blocked and the state holds; with $EN=1$ it behaves like the basic SR latch and still requires $S\\cdot R=0$. While $EN=1$, the gated latch is transparent for the whole level, so multiple input changes pass straight through — it is still a level-sensitive latch, not an edge-triggered flip-flop.',
        ja: '2 つの NOR を NAND に置き換えると、アクティブ Low 入力の SR ラッチになります。$\\overline{S}=0,\\overline{R}=1$ で 1 にセット、$\\overline{S}=1,\\overline{R}=0$ で 0 にリセット、両方 1 で保持、両方 0 が禁止状態です。制約は $\\overline{S}\\cdot\\overline{R}=0$、言い換えれば $\\overline{S}+\\overline{R}=1$ です。基本ラッチの前段にイネーブル $EN$ で制御するゲートを 2 つ付けると、ゲート付き SR ラッチになります。$EN=0$ では入力が遮断されて状態を保持し、$EN=1$ では基本 SR と同じ動作で $S\\cdot R=0$ の制約も残ります。$EN=1$ のレベル期間全体にわたって入力がそのまま出力へ通るため、これもレベル感知ラッチであり、エッジトリガ型フリップフロップではありません。',
        ko: 'NOR 게이트 두 개를 NAND 게이트로 바꾸면 액티브 로우 입력의 SR 래치가 됩니다. $\\overline{S}=0,\\overline{R}=1$이면 1로 세트, $\\overline{S}=1,\\overline{R}=0$이면 0으로 리셋, 둘 다 1이면 유지, 둘 다 0이면 금지 상태입니다. 제약은 $\\overline{S}\\cdot\\overline{R}=0$, 다시 말해 $\\overline{S}+\\overline{R}=1$입니다. 기본 래치 앞에 인에이블 $EN$으로 제어되는 게이트 두 개를 붙이면 게이트형 SR 래치가 됩니다. $EN=0$이면 입력이 차단되어 상태를 유지하고, $EN=1$이면 기본 SR과 같으며 $S\\cdot R=0$ 제약도 그대로 남습니다. $EN=1$인 레벨 구간 전체에서 입력이 출력으로 그대로 통과하므로 이것 역시 레벨 감지 래치이며 에지 트리거 플립플롭이 아닙니다.',
      },
    },
    {
      title: { zh: '⑥ 在系统中怎么用：从消抖到 555 定时器', en: '⑥ Where it fits in a system: from debouncing to the 555 timer', ja: '⑥ システムでの使い道：チャタリング除去から 555 タイマまで', ko: '⑥ 시스템에서의 활용: 채터링 제거부터 555 타이머까지' },
      text: {
        zh: 'SR 锁存器是构建所有时序单元的“种子”：给门控 SR 加一个反相器、把复位支路改由 $\\overline{D}$ 驱动，就得到 D 锁存器；两个锁存器用互补时钟串联，就是主从触发器。在实际电路中，它常用来消除机械开关抖动（单刀双掷开关配两个 100 kΩ 上拉电阻和交叉耦合 NAND 锁存器），也常作为故障标志锁存器，把一闪而过的过流脉冲记住供单片机读取。555 定时器内部同样用一个 SR 锁存器记住两个比较器的结果，再配合放电管和输出缓冲产生定时波形。CD4043 这类芯片还把 4 个高有效锁存器与三态输出集成在一起，可直接挂在数据总线上。',
        en: 'The SR latch is the seed of every sequential cell: add an inverter and drive the reset path from $\\overline{D}$ in a gated SR latch and you have a D latch; chain two latches on complementary clocks and you have a master–slave flip-flop. In real circuits it debounces mechanical switches (an SPDT switch with two 100 kΩ pull-ups into a cross-coupled NAND latch), and it serves as a fault-flag latch that captures a brief overcurrent pulse for a microcontroller to read. The 555 timer likewise uses an internal SR latch to remember the verdict of its two comparators, then drives a discharge transistor and output buffer to shape the timing waveform. Parts such as the CD4043 pack four active-high latches with three-state outputs so they can sit directly on a shared data bus.',
        ja: 'SR ラッチはあらゆる順序セルの「種」です。ゲート付き SR ラッチにインバータを 1 つ足し、リセット側を $\\overline{D}$ で駆動すれば D ラッチになります。2 つのラッチを相補クロックで直列につなげばマスタ・スレーブ型フリップフロップです。実回路では機械スイッチのチャタリング除去（単極双投スイッチに 100 kΩ のプルアップ 2 本と交差結合 NAND ラッチを付ける）によく使われ、一瞬の過電流パルスを記憶してマイコンに読ませる故障フラグ用ラッチとしても使われます。555 タイマの内部でも、2 つの比較器の判定結果を SR ラッチが覚え、放電トランジスタと出力バッファを制御してタイミング波形を作ります。CD4043 のような IC はアクティブ High の 4 ラッチに 3 ステート出力を組み合わせ、共有データバスに直接つなげるようにしています。',
        ko: 'SR 래치는 모든 순차 셀의 ‘씨앗’입니다. 게이트형 SR 래치에 인버터 하나를 더해 리셋 경로를 $\\overline{D}$로 구동하면 D 래치가 되고, 래치 두 개를 상보 클록으로 직렬 연결하면 마스터-슬레이브 플립플롭이 됩니다. 실제 회로에서는 기계식 스위치의 채터링 제거(단극 쌍투 스위치에 100 kΩ 풀업 두 개와 교차 결합 NAND 래치를 연결)에 자주 쓰이고, 순간적인 과전류 펄스를 기억해 마이크로컨트롤러가 읽도록 하는 고장 플래그 래치로도 쓰입니다. 555 타이머 내부에서도 SR 래치가 두 비교기의 판정 결과를 기억한 뒤 방전 트랜지스터와 출력 버퍼를 제어해 타이밍 파형을 만듭니다. CD4043 같은 칩은 액티브 하이 래치 4개와 3상태 출력을 함께 넣어 공유 데이터 버스에 바로 연결할 수 있게 합니다.',
      },
    },
  ],
  pins: [
    {
      name: 'S',
      role: {
        zh: '置位输入（高有效，CD4043 的 S1～S4 之一）：$S=1$ 且 $R=0$ 时把 $Q$ 置 1，此后即使 $S$ 回到 0，状态仍保持。',
        en: 'Set input (active high; one of S1–S4 on the CD4043): with $S=1$ and $R=0$ it forces $Q$ to 1, and the state stays set after $S$ returns to 0.',
        ja: 'セット入力（アクティブ High、CD4043 では S1〜S4 のいずれか）。$S=1$ かつ $R=0$ で $Q$ を 1 にし、$S$ が 0 に戻っても状態を保ちます。',
        ko: '세트 입력(액티브 하이, CD4043의 S1~S4 중 하나). $S=1$이고 $R=0$이면 $Q$를 1로 만들고, 이후 $S$가 0으로 돌아가도 상태를 유지합니다.',
      },
    },
    {
      name: 'R',
      role: {
        zh: '复位输入（高有效）：$R=1$ 且 $S=0$ 时把 $Q$ 清 0；$R$ 与 $S$ 不能同时为 1，否则进入禁止状态。',
        en: 'Reset input (active high): with $R=1$ and $S=0$ it clears $Q$ to 0. Never assert $R$ and $S$ together, or the latch enters the forbidden state.',
        ja: 'リセット入力（アクティブ High）。$R=1$ かつ $S=0$ で $Q$ を 0 にします。$R$ と $S$ を同時に 1 にすると禁止状態になります。',
        ko: '리셋 입력(액티브 하이). $R=1$이고 $S=0$이면 $Q$를 0으로 지웁니다. $R$과 $S$를 동시에 1로 만들면 금지 상태가 됩니다.',
      },
    },
    {
      name: 'Q',
      role: {
        zh: '数据输出：置位后为 1、复位后为 0，保持时维持原值；有效状态下与内部 $\\overline{Q}$ 互补。CD4043 每片有 Q1～Q4 四路输出（只引出 Q，不引出 $\\overline{Q}$）。',
        en: 'Data output: 1 after set, 0 after reset, unchanged while holding; in a valid state it is the complement of the internal $\\overline{Q}$. The CD4043 brings out four outputs Q1–Q4 (only Q, not $\\overline{Q}$).',
        ja: 'データ出力。セット後は 1、リセット後は 0、保持中は元の値を維持し、有効状態では内部の $\\overline{Q}$ と相補です。CD4043 は Q1〜Q4 の 4 出力を引き出します（$\\overline{Q}$ は外部に出ません）。',
        ko: '데이터 출력. 세트 후에는 1, 리셋 후에는 0, 유지 중에는 원래 값을 보존하며 유효 상태에서 내부 $\\overline{Q}$와 상보입니다. CD4043은 Q1~Q4 네 출력을 꺼냅니다($\\overline{Q}$는 외부로 나오지 않음).',
      },
    },
    {
      name: 'OE',
      role: {
        zh: '输出使能（CD4043 公共三态控制，高有效）：$OE=1$ 时输出正常驱动；$OE=0$ 时 Q 呈高阻态，但锁存器内部状态照常保持，便于多个器件分时共享数据总线。',
        en: 'Output enable (common three-state control on the CD4043, active high): $OE=1$ enables the outputs; $OE=0$ puts Q in high impedance while the latch keeps its state internally, so several devices can share a data bus.',
        ja: '出力イネーブル（CD4043 の共通 3 ステート制御、アクティブ High）。$OE=1$ で出力を有効にし、$OE=0$ では Q をハイインピーダンスにしますが、ラッチ内部の状態はそのまま保持するので複数デバイスでデータバスを共有できます。',
        ko: '출력 인에이블(CD4043의 공통 3상태 제어, 액티브 하이). $OE=1$이면 출력을 정상 구동하고, $OE=0$이면 Q를 하이 임피던스로 만들지만 래치 내부 상태는 그대로 유지하므로 여러 소자가 데이터 버스를 공유할 수 있습니다.',
      },
    },
    {
      name: 'VDD',
      role: {
        zh: '正电源：CD4043 为 3–18 V（4000 系列），74HC279 为 2–6 V（5 V 典型）；引脚旁就近接 0.1 µF 去耦电容到地。',
        en: 'Positive supply: 3–18 V for the CD4043 (4000 series), 2–6 V for the 74HC279 (5 V typical). Place a 0.1 µF decoupling capacitor to ground close to the pin.',
        ja: '正電源。CD4043 は 3〜18 V（4000 シリーズ）、74HC279 は 2〜6 V（5 V が典型）です。ピンの近くに 0.1 µF のデカップリングコンデンサを接地してください。',
        ko: '양의 전원. CD4043은 3~18 V(4000 계열), 74HC279는 2~6 V(5 V가 일반적)입니다. 핀 가까이에 0.1 µF 디커플링 커패시터를 접지로 연결하세요.',
      },
    },
    {
      name: 'VSS',
      role: {
        zh: '参考地（0 V）：所有输入逻辑电平都以它为基准。',
        en: 'Ground reference (0 V): all input logic levels are measured relative to this pin.',
        ja: '基準グラウンド（0 V）。すべての入力論理レベルはこのピンを基準に測ります。',
        ko: '기준 접지(0 V). 모든 입력 논리 레벨은 이 핀을 기준으로 측정합니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '典型芯片 / 结构', en: 'Typical ICs / structure', ja: '代表的な IC / 構成', ko: '대표 칩 / 구조' },
      value: {
        zh: 'CD4043：4 路高有效、三态输出；74HC279：4 路低有效 S′-R′；基本单元为 2 个交叉耦合 NOR（或 NAND）门',
        en: 'CD4043: four active-high latches with three-state outputs; 74HC279: four active-low S′–R′ latches; core is two cross-coupled NOR (or NAND) gates',
        ja: 'CD4043：4 回路アクティブ High・3 ステート出力、74HC279：4 回路アクティブ Low の S′–R′。基本は 2 つの交差結合 NOR（または NAND）',
        ko: 'CD4043: 4회로 액티브 하이·3상태 출력, 74HC279: 4회로 액티브 로우 S′–R′. 기본 단위는 교차 결합 NOR(또는 NAND) 게이트 두 개',
      },
    },
    {
      label: { zh: '电源电压', en: 'Supply voltage', ja: '電源電圧', ko: '전원 전압' },
      value: {
        zh: 'CD4043（4000 系列）：3–18 V；74HC279 / 74HC：2–6 V（5 V 典型）',
        en: 'CD4043 (4000 series): 3–18 V; 74HC279 / 74HC: 2–6 V (5 V typical)',
        ja: 'CD4043（4000 シリーズ）：3〜18 V、74HC279 / 74HC：2〜6 V（5 V が典型）',
        ko: 'CD4043(4000 계열): 3~18 V, 74HC279 / 74HC: 2~6 V(5 V 일반적)',
      },
    },
    {
      label: { zh: '存储能力', en: 'Storage capacity', ja: '記憶容量', ko: '저장 용량' },
      value: {
        zh: '每个锁存器 1 位；CD4043 / 74HC279 每片集成 4 个独立锁存器（4 位）',
        en: '1 bit per latch; the CD4043 / 74HC279 integrate four independent latches (4 bits) per package',
        ja: '1 ラッチあたり 1 ビット。CD4043 / 74HC279 は 1 パッケージに独立した 4 ラッチ（4 ビット）を内蔵',
        ko: '래치당 1비트. CD4043 / 74HC279은 한 패키지에 독립 래치 4개(4비트)를 내장',
      },
    },
    {
      label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延 tpd', ko: '전파 지연 tpd' },
      value: {
        zh: '5 V 时 CD4043 约百纳秒量级；74HC279 约十几纳秒量级（随电源电压、负载电容和温度变化）',
        en: 'At 5 V, roughly hundreds of ns for the CD4043 and teens of ns for the 74HC279 (varies with supply, load capacitance and temperature)',
        ja: '5 V で CD4043 は数百 ns 程度、74HC279 は十数 ns 程度（電源電圧・負荷容量・温度で変化）',
        ko: '5 V에서 CD4043은 수백 ns 수준, 74HC279는 십수 ns 수준(전원 전압, 부하 커패시턴스, 온도에 따라 변함)',
      },
    },
    {
      label: { zh: '输入约束', en: 'Input constraint', ja: '入力の制約', ko: '입력 제약' },
      value: {
        zh: '高有效型 $S\\cdot R=0$（禁止同时为 1）；低有效型 $\\overline{S}\\cdot\\overline{R}=0$（禁止同时为 0）',
        en: 'Active-high version: $S\\cdot R=0$ (never both 1); active-low version: $\\overline{S}\\cdot\\overline{R}=0$ (never both 0)',
        ja: 'アクティブ High 型は $S\\cdot R=0$（同時に 1 は禁止）、アクティブ Low 型は $\\overline{S}\\cdot\\overline{R}=0$（同時に 0 は禁止）',
        ko: '액티브 하이형은 $S\\cdot R=0$(동시에 1 금지), 액티브 로우형은 $\\overline{S}\\cdot\\overline{R}=0$(동시에 0 금지)',
      },
    },
  ],
  formulas: [
    {
      title: { zh: '交叉耦合 NOR 方程', en: 'Cross-coupled NOR equations', ja: '交差結合 NOR の式', ko: '교차 결합 NOR 방정식' },
      tex: String.raw`Q = \overline{R + \overline{Q}}, \qquad \overline{Q} = \overline{S + Q}`,
      note: {
        zh: '每个门的输出都参与另一个门的输入；$S=R=0$ 时两式同时成立的两个解 $(Q,\\overline{Q})=(1,0)$ 与 $(0,1)$ 就是两个稳态，电路停在哪一个取决于历史。',
        en: 'Each gate output feeds the other gate. With $S=R=0$, both solutions $(Q,\\overline{Q})=(1,0)$ and $(0,1)$ satisfy the equations; which one the circuit occupies depends on its history.',
        ja: '各ゲートの出力が相手の入力になります。$S=R=0$ では $(Q,\\overline{Q})=(1,0)$ と $(0,1)$ の両方が式を満たし、どちらにいるかは過去の履歴で決まります。',
        ko: '각 게이트 출력이 다른 게이트의 입력으로 들어갑니다. $S=R=0$일 때 $(Q,\\overline{Q})=(1,0)$과 $(0,1)$이 모두 식을 만족하며, 어느 쪽에 있는지는 과거 이력이 결정합니다.',
      },
    },
    {
      title: { zh: '特性方程（高有效 NOR 型）', en: 'Characteristic equation (active-high NOR)', ja: '特性方程式（アクティブ High NOR 型）', ko: '특성 방정식(액티브 하이 NOR형)' },
      tex: String.raw`Q^{n+1} = S + \overline{R}\,Q^n, \qquad S \cdot R = 0`,
      note: {
        zh: '$S=1$ 时无论 $Q^n$ 为何都置 1（要求 $R=0$）；$S=0$ 时 $Q^{n+1}=\\overline{R}Q^n$，即 $R=1$ 清 0、$R=0$ 保持。漏写约束 $SR=0$ 是考试最常见的失分点。',
        en: 'When $S=1$ the next state is 1 regardless of $Q^n$ (which requires $R=0$); when $S=0$, $Q^{n+1}=\\overline{R}Q^n$, so $R=1$ clears and $R=0$ holds. Forgetting to state $SR=0$ is the classic exam deduction.',
        ja: '$S=1$ なら $Q^n$ によらず次状態は 1（ただし $R=0$）。$S=0$ なら $Q^{n+1}=\\overline{R}Q^n$ となり、$R=1$ でリセット、$R=0$ で保持です。制約 $SR=0$ を書き忘れるのが典型的な失点原因です。',
        ko: '$S=1$이면 $Q^n$과 무관하게 다음 상태가 1입니다(단 $R=0$ 필요). $S=0$이면 $Q^{n+1}=\\overline{R}Q^n$이므로 $R=1$이면 리셋, $R=0$이면 유지입니다. 제약 $SR=0$을 빼먹는 것이 시험에서 가장 흔한 감점 포인트입니다.',
      },
    },
    {
      title: { zh: '门控 SR 锁存器', en: 'Gated SR latch', ja: 'ゲート付き SR ラッチ', ko: '게이트형 SR 래치' },
      tex: String.raw`Q^{n+1} = EN\cdot S + \overline{EN\cdot R}\,Q^n, \qquad EN\cdot S\cdot R = 0`,
      note: {
        zh: '$EN=0$ 时次态等于 $Q^n$（保持）；$EN=1$ 时退化为 $S+\\overline{R}Q^n$，约束 $SR=0$ 只在 $EN=1$ 时需要遵守。',
        en: 'With $EN=0$ the next state equals $Q^n$ (hold); with $EN=1$ it reduces to $S+\\overline{R}Q^n$, and the constraint $SR=0$ only needs to hold while $EN=1$.',
        ja: '$EN=0$ なら次状態は $Q^n$（保持）、$EN=1$ なら $S+\\overline{R}Q^n$ に帰着し、制約 $SR=0$ は $EN=1$ のときだけ守ればよいです。',
        ko: '$EN=0$이면 다음 상태는 $Q^n$(유지)이고, $EN=1$이면 $S+\\overline{R}Q^n$으로 줄어들며 제약 $SR=0$은 $EN=1$일 때만 지키면 됩니다.',
      },
    },
    {
      title: { zh: '低有效 NAND 型的约束', en: 'Constraint for the active-low NAND latch', ja: 'アクティブ Low NAND 型の制約', ko: '액티브 로우 NAND형의 제약' },
      tex: String.raw`\overline{S}\cdot\overline{R} = 0 \quad \Longleftrightarrow \quad \overline{S} + \overline{R} = 1`,
      note: {
        zh: '低有效输入端 $\\overline{S}=0$ 置 1、$\\overline{R}=0$ 清 0、两者为 1 保持；同时为 0 时两个 NAND 输出都为 1（$Q=\\overline{Q}=1$），撤去后竞争不定。',
        en: 'For the active-low inputs, $\\overline{S}=0$ sets to 1, $\\overline{R}=0$ resets to 0, and both at 1 holds; both at 0 force both NAND outputs to 1 ($Q=\\overline{Q}=1$), and release causes a race.',
        ja: 'アクティブ Low 入力では $\\overline{S}=0$ で 1 にセット、$\\overline{R}=0$ で 0 にリセット、両方 1 で保持。両方 0 では両 NAND 出力が 1（$Q=\\overline{Q}=1$）になり、解放後は競合で不定です。',
        ko: '액티브 로우 입력에서 $\\overline{S}=0$이면 1로 세트, $\\overline{R}=0$이면 0으로 리셋, 둘 다 1이면 유지입니다. 둘 다 0이면 두 NAND 출력이 모두 1($Q=\\overline{Q}=1$)이 되고 해제 후 경합으로 불확정해집니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '机械开关消抖', en: 'Debouncing a mechanical switch', ja: '機械スイッチのチャタリング除去', ko: '기계식 스위치 채터링 제거' },
      text: {
        zh: '单刀双掷开关（SPDT）的两个触点分别接交叉耦合 NAND 锁存器的两个低有效输入，并各用 100 kΩ 电阻上拉到 5 V。拨动时触点会弹跳多次，但第一次接触已经把锁存器置位或复位，后续抖动只会反复写入同一个状态，输出只跳变一次，给单片机或计数器一个干净的阶跃信号。',
        en: 'Wire the two throws of an SPDT switch to the active-low inputs of a cross-coupled NAND latch, each pulled up to 5 V through 100 kΩ. The contacts bounce several times per flip, but the first touch has already set or reset the latch; later bounces merely rewrite the same state, so the output gives a microcontroller or counter one clean step.',
        ja: '単極双投（SPDT）スイッチの 2 接点を交差結合 NAND ラッチのアクティブ Low 入力へつなぎ、それぞれ 100 kΩ で 5 V にプルアップします。切り替え時に接点は何度も跳ねますが、最初の接触でラッチがセット／リセット済みなので、その後の跳ねは同じ状態を書き直すだけで、出力はきれいに 1 回だけ変化します。',
        ko: '단극 쌍투(SPDT) 스위치의 두 접점을 교차 결합 NAND 래치의 액티브 로우 입력에 연결하고, 각각 100 kΩ 저항으로 5 V에 풀업합니다. 스위치를 움직일 때 접점이 여러 번 튀지만 첫 접촉에서 이미 래치가 세트/리셋되므로 이후의 튐은 같은 상태를 다시 쓸 뿐입니다. 따라서 마이크로컨트롤러나 카운터는 깨끗한 한 번의 계단 신호를 받습니다.',
      },
    },
    {
      title: { zh: '故障与事件标志锁存', en: 'Fault and event flag latching', ja: '故障・イベントフラグの保持', ko: '고장·이벤트 플래그 래치' },
      text: {
        zh: '过流、过压等保护比较器只在瞬间输出一个窄脉冲。把脉冲接到 S 端，一旦发生过流，$Q$ 就锁存为 1 并一直保持，直到单片机确认后发复位脉冲清 0。CD4043 的三态输出允许把多个这样的标志挂在同一组数据总线上，用 OE 分时读取。',
        en: 'A protection comparator may emit only a brief pulse on an overcurrent or overvoltage event. Feed that pulse to S and $Q$ latches to 1, staying high until a microcontroller acknowledges the fault and pulses R. Three-state outputs like those on the CD4043 let several such flags share a data bus and be read one at a time via OE.',
        ja: '過電流や過電圧の保護比較器は一瞬の細いパルスしか出さないことがあります。そのパルスを S に入れると $Q$ が 1 にラッチされ、マイコンが確認して R にリセットパルスを入れるまで保持されます。CD4043 の 3 ステート出力なら、複数のフラグを同じデータバスにぶら下げ、OE で順に読み出せます。',
        ko: '과전류나 과전압 보호 비교기는 아주 짧은 펄스만 내보낼 때가 있습니다. 그 펄스를 S에 넣으면 $Q$가 1로 래치되어 마이크로컨트롤러가 확인하고 R에 리셋 펄스를 줄 때까지 유지됩니다. CD4043의 3상태 출력을 쓰면 이런 플래그 여러 개를 같은 데이터 버스에 달아 OE로 차례로 읽을 수 있습니다.',
      },
    },
    {
      title: { zh: '555 定时器内部的状态记忆', en: 'State memory inside the 555 timer', ja: '555 タイマ内部の状態記憶', ko: '555 타이머 내부의 상태 기억' },
      text: {
        zh: '555 内部用一个 SR 锁存器记住两个比较器的比较结果：触发端（2 脚）低于 $\\frac{1}{3}V_{CC}$ 时置位，使输出变高、放电管截止；阈值端（6 脚）高于 $\\frac{2}{3}V_{CC}$ 时复位，使输出变低、放电管导通。它把短暂的模拟越限事件变成持续的电平，是单稳态、多谐振荡和施密特触发器三种接法的共同核心。',
        en: 'The 555 uses an internal SR latch to remember the verdict of its two comparators: when the trigger pin (pin 2) drops below $\\frac{1}{3}V_{CC}$ the latch sets, driving the output high and turning the discharge transistor off; when the threshold pin (pin 6) rises above $\\frac{2}{3}V_{CC}$ it resets, driving the output low and turning the discharge transistor on. By turning brief analog crossings into a held level, it forms the common core of the monostable, astable and Schmitt-trigger configurations.',
        ja: '555 は内部の SR ラッチで 2 つの比較器の判定を覚えます。トリガ端子（2 番ピン）が $\\frac{1}{3}V_{CC}$ を下回るとセットされ、出力が High・放電トランジスタがオフになります。しきい値端子（6 番ピン）が $\\frac{2}{3}V_{CC}$ を上回るとリセットされ、出力が Low・放電トランジスタがオンになります。短いアナログのしきい値越えを持続するレベルに変えることで、単安定・無安定・シュミットトリガの各接法に共通する中核となります。',
        ko: '555는 내부 SR 래치로 두 비교기의 판정을 기억합니다. 트리거 핀(2번)이 $\\frac{1}{3}V_{CC}$ 아래로 내려가면 세트되어 출력이 높아지고 방전 트랜지스터가 꺼집니다. 임계값 핀(6번)이 $\\frac{2}{3}V_{CC}$ 위로 올라가면 리셋되어 출력이 낮아지고 방전 트랜지스터가 켜집니다. 짧은 아날로그 임계값 통과를 지속되는 레벨로 바꿔 주므로 단안정, 비안정, 슈미트 트리거 배선의 공통 핵심이 됩니다.',
      },
    },
    {
      title: { zh: '搭建 D 锁存器与存储单元', en: 'Building D latches and memory cells', ja: 'D ラッチや記憶セルの構成', ko: 'D 래치와 기억 셀 구성' },
      text: {
        zh: '在门控 SR 锁存器的 R 支路前加一个反相器，用 $\\overline{D}$ 驱动，就得到 D 锁存器，从根本上消除了 $S=R=1$；再级联两级就得到主从触发器。静态存储器 SRAM 的存储单元也是同样的思路：两个首尾相接的反相器构成正反馈双稳态，用字线控制传输管写入或读出，本质上仍是“交叉耦合锁存 1 位”。',
        en: 'Add an inverter ahead of the reset path of a gated SR latch and drive it from $\\overline{D}$: you get a D latch with the $S=R=1$ state eliminated by construction. Cascade two stages and you have a master–slave flip-flop. An SRAM cell uses the same idea — two inverters wired in a loop form a bistable positive-feedback pair, and word-line transistors write or read it — so it is still a cross-coupled latch storing one bit.',
        ja: 'ゲート付き SR ラッチのリセット側にインバータを 1 つ入れ、$\\overline{D}$ で駆動すれば D ラッチになり、$S=R=1$ の状態を構造的に排除できます。2 段を縦続すればマスタ・スレーブ型フリップフロップです。SRAM の記憶セルも同じ発想で、2 つのインバータをループ状につないだ正帰還の双安定対をワード線のトランジスタで書き込み・読み出しする、本質的には「交差結合ラッチで 1 ビットを保持する」回路です。',
        ko: '게이트형 SR 래치의 리셋 경로 앞에 인버터 하나를 두고 $\\overline{D}$로 구동하면 D 래치가 되며, $S=R=1$ 상태를 구조적으로 없앨 수 있습니다. 두 단을 직렬로 이으면 마스터-슬레이브 플립플롭이 됩니다. SRAM의 기억 셀도 같은 발상입니다. 인버터 두 개를 고리처럼 이은 정궤환 쌍안정 회로를 워드선 트랜지스터로 쓰고 읽는, 본질적으로는 ‘교차 결합 래치로 1비트를 유지하는’ 회로입니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把 $S=R=1$ 当作合法的“同时置位和复位”', en: 'Treating $S=R=1$ as a legal “set and reset at once”', ja: '$S=R=1$ を合法な「同時セット＆リセット」と考える', ko: '$S=R=1$을 합법적인 ‘동시 세트·리셋’으로 생각하기' },
      text: {
        zh: 'NOR 型锁存器在 $S=R=1$ 时两个输出都被强制为 0，互补关系被破坏，属于禁止状态。更危险的是同时撤回到 00 时会发生竞争，最终状态取决于延迟，可能是 0、是 1，甚至短时亚稳态；设计时必须用逻辑保证 $S\\cdot R=0$（例如改用 D 锁存器）。',
        en: 'With $S=R=1$ a NOR latch forces both outputs to 0, breaking complementarity — a forbidden state. Worse, releasing both to 00 at once triggers a race: the final state depends on delays and may be 0, 1, or briefly metastable. Your logic must guarantee $S\\cdot R=0$ (for example by using a D latch).',
        ja: 'NOR 型ラッチで $S=R=1$ にすると両出力が 0 に固定され、相補関係が壊れた禁止状態になります。さらに危険なのは、両方を同時に 00 へ戻すと競合が起き、最終状態が遅延次第で 0 にも 1 にも、一瞬の準安定にもなり得ることです。論理側で $S\\cdot R=0$ を保証してください（D ラッチへの変更など）。',
        ko: 'NOR 래치에서 $S=R=1$이면 두 출력이 0으로 강제되어 상보 관계가 깨지는 금지 상태가 됩니다. 더 위험한 것은 둘을 동시에 00으로 되돌릴 때 경합이 일어나 최종 상태가 지연에 따라 0도, 1도, 잠시 준안정도 될 수 있다는 점입니다. 논리 회로에서 $S\\cdot R=0$을 보장해야 합니다(D 래치로 바꾸는 방법 등).',
      },
    },
    {
      title: { zh: '混淆高有效 NOR 型与低有效 NAND 型', en: 'Mixing up active-high NOR and active-low NAND latches', ja: 'アクティブ High の NOR 型とアクティブ Low の NAND 型の混同', ko: '액티브 하이 NOR형과 액티브 로우 NAND형 혼동' },
      text: {
        zh: 'NOR 型是 $S=1$ 置 1、$R=1$ 清 0、禁止 $S=R=1$；NAND 型是 $S′=0$ 置 1、$R′=0$ 清 0、禁止两者同时为 0。读逻辑符号时先看输入有没有小圆圈（低有效标志），再查约束，不要凭名字猜。',
        en: 'For the NOR latch, $S=1$ sets, $R=1$ resets, and $S=R=1$ is forbidden; for the NAND latch, $S′=0$ sets, $R′=0$ resets, and both 0 is forbidden. Check the bubbles (active-low marks) on the logic symbol first, then apply the matching constraint — never guess from the letters alone.',
        ja: 'NOR 型は $S=1$ でセット、$R=1$ でリセット、$S=R=1$ が禁止。NAND 型は $S′=0$ でセット、$R′=0$ でリセット、両方 0 が禁止です。論理記号の入力の丸（アクティブ Low の印）を先に確認してから対応する制約を当てはめ、名前だけで判断しないようにしましょう。',
        ko: 'NOR형은 $S=1$이면 세트, $R=1$이면 리셋, $S=R=1$이 금지입니다. NAND형은 $S′=0$이면 세트, $R′=0$이면 리셋, 둘 다 0이 금지입니다. 논리 기호의 입력에 붙은 동그라미(액티브 로우 표시)를 먼저 확인한 뒤 맞는 제약을 적용하고, 이름만 보고 추측하지 마세요.',
      },
    },
    {
      title: { zh: '把电平敏感的锁存器当边沿触发器', en: 'Using a level-sensitive latch as an edge-triggered flip-flop', ja: 'レベル感知ラッチをエッジトリガ型フリップフロップとして使う', ko: '레벨 감지 래치를 에지 트리거 플립플롭처럼 사용하기' },
      text: {
        zh: '门控 SR 锁存器在 $EN=1$ 的整个期间透明，输入端任何毛刺或多次翻转都会传到输出，并在后级同步电路中造成竞争冒险。需要“只在时钟沿采样一次”时应使用边沿触发器；必须用锁存器时，要保证使能脉冲期间数据稳定且无毛刺。',
        en: 'A gated SR latch is transparent for the whole time $EN=1$, so any glitch or multiple transition on the inputs reaches the outputs and can cause race hazards downstream. When you need “sample once per clock edge”, use an edge-triggered flip-flop; if a latch is required, keep data stable and glitch-free while enabled.',
        ja: 'ゲート付き SR ラッチは $EN=1$ の間ずっと透明なので、入力のグリッチや複数回の変化がそのまま出力へ抜け、後段の同期回路で競合・ハザードを起こします。「クロックエッジで 1 回だけサンプル」したいときはエッジトリガ型フリップフロップを使ってください。ラッチを使うなら、イネーブル期間中はデータを安定かつグリッチなしに保ちます。',
        ko: '게이트형 SR 래치는 $EN=1$인 동안 내내 투명하므로 입력의 글리치나 여러 번의 변화가 그대로 출력으로 빠져나가 뒤쪽 동기 회로에 경합 해저드를 일으킵니다. ‘클록 에지에서 한 번만 샘플링’해야 한다면 에지 트리거 플립플롭을 쓰세요. 래치를 꼭 써야 한다면 인에이블 구간 동안 데이터를 안정되고 글리치 없이 유지해야 합니다.',
      },
    },
    {
      title: { zh: '输入悬空或脉冲过窄', en: 'Floating inputs or pulses that are too narrow', ja: '入力の浮きや短すぎるパルス', ko: '입력이 떠 있거나 펄스가 너무 좁은 경우' },
      text: {
        zh: 'CMOS 锁存器不用的输入端不能悬空：NOR 型应把不用的 S、R 接 0，NAND 型应把不用的 S′、R′ 接 1，否则噪声会误置位甚至使功耗上升。另外，置位/复位脉冲宽度必须大于手册规定的最小脉宽 $t_W$，太窄的毛刺可能让锁存器来不及翻转或停在亚稳态。',
        en: 'Never leave unused CMOS inputs floating: tie unused S and R to 0 in a NOR latch, or unused S′ and R′ to 1 in a NAND latch, or noise may set the latch falsely and raise supply current. Also keep set/reset pulses wider than the datasheet minimum $t_W$; a too-narrow glitch can leave the latch untoggled or metastable.',
        ja: 'CMOS ラッチの未使用入力は浮かせてはいけません。NOR 型では未使用の S・R を 0 に、NAND 型では未使用の S′・R′ を 1 に固定します。そうしないとノイズで誤セットしたり消費電流が増えたりします。また、セット／リセットパルス幅はデータシートの最小値 $t_W$ より広く取ってください。細すぎるグリッチではラッチが反転しきれず準安定になることがあります。',
        ko: 'CMOS 래치의 사용하지 않는 입력은 절대 떠 있게 두면 안 됩니다. NOR형은 안 쓰는 S, R을 0에, NAND형은 안 쓰는 S′, R′을 1에 고정하세요. 그렇지 않으면 노이즈로 잘못 세트되거나 소비 전류가 커질 수 있습니다. 또한 세트/리셋 펄스 폭은 데이터시트의 최소값 $t_W$보다 넓게 잡아야 합니다. 너무 좁은 글리치는 래치를 끝까지 뒤집지 못하거나 준안정 상태로 남길 수 있습니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '高有效 NOR 型：$S=1$ 置 1、$R=1$ 清 0、$S=R=1$ 禁止；低有效 NAND 型：$S′=0$ 置 1、$R′=0$ 清 0、两者同时为 0 禁止（约束 $S′\\cdot R′=0$）。',
      '特性方程 $Q^{n+1}=S+\\overline{R}Q^n$ 必须连同约束 $SR=0$ 一起写；$S=R=0$ 时一定要看现态 $Q^n$ 才能定次态。',
      '波形题：每遇到一次有效 S/R 就更新状态，然后保持到下一次有效输入；$S=R=1$ 后同时撤回 0 的结果是竞争/不定，不能写死为 0 或 1。',
      '概念题：锁存器对电平敏感、触发器对边沿敏感；1 位需要 1 个双稳态单元，$n$ 位需要 $n$ 个；SR 锁存器是 D 锁存器、主从触发器和 555 内部的核心。',
    ],
    en: [
      'Active-high NOR latch: $S=1$ sets, $R=1$ resets, $S=R=1$ is forbidden. Active-low NAND latch: $S′=0$ sets, $R′=0$ resets, both 0 is forbidden (constraint $S′\\cdot R′=0$).',
      'Always write the characteristic equation $Q^{n+1}=S+\\overline{R}Q^n$ together with $SR=0$; when $S=R=0$, inspect the present state $Q^n$ to find the next state.',
      'Waveform problems: update the state on each active S/R event and hold it until the next one; releasing $S=R=1$ together gives a race/undefined result — do not force it to 0 or 1.',
      'Concept questions: latches are level-sensitive, flip-flops are edge-sensitive; one bit needs one bistable cell and $n$ bits need $n$; the SR latch is the core of D latches, master–slave flip-flops and the 555 timer.',
    ],
    ja: [
      'アクティブ High の NOR 型：$S=1$ でセット、$R=1$ でリセット、$S=R=1$ は禁止。アクティブ Low の NAND 型：$S′=0$ でセット、$R′=0$ でリセット、両方 0 が禁止（制約 $S′\\cdot R′=0$）。',
      '特性方程式 $Q^{n+1}=S+\\overline{R}Q^n$ は制約 $SR=0$ とセットで書く。$S=R=0$ のときは現状態 $Q^n$ を見ないと次状態が決まらない。',
      '波形問題：有効な S/R が来るたびに状態を更新し、次の有効入力まで保持する。$S=R=1$ から同時に 0 へ戻した結果は競合・不定なので、0 や 1 と決めつけない。',
      '概念問題：ラッチはレベル感知、フリップフロップはエッジ感知。1 ビットに双安定セル 1 個、$n$ ビットに $n$ 個必要。SR ラッチは D ラッチ・マスタスレーブ型 FF・555 タイマの中核。',
    ],
    ko: [
      '액티브 하이 NOR형: $S=1$이면 세트, $R=1$이면 리셋, $S=R=1$은 금지. 액티브 로우 NAND형: $S′=0$이면 세트, $R′=0$이면 리셋, 둘 다 0은 금지(제약 $S′\\cdot R′=0$).',
      '특성 방정식 $Q^{n+1}=S+\\overline{R}Q^n$은 제약 $SR=0$과 함께 써야 합니다. $S=R=0$일 때는 현재 상태 $Q^n$을 봐야 다음 상태가 정해집니다.',
      '파형 문제: 유효한 S/R이 들어올 때마다 상태를 갱신하고 다음 유효 입력까지 유지합니다. $S=R=1$에서 동시에 0으로 돌아가면 경합/불확정이므로 0이나 1로 단정하지 마세요.',
      '개념 문제: 래치는 레벨 감지, 플립플롭은 에지 감지입니다. 1비트에는 쌍안정 셀 1개, $n$비트에는 $n$개가 필요하며, SR 래치는 D 래치·마스터-슬레이브 FF·555 타이머의 핵심입니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '在 NOR 门构成的高有效 SR 锁存器中，若 $S=1$、$R=1$，输出 $Q$ 与 $\\overline{Q}$ 会怎样？',
        en: 'In a NOR-based active-high SR latch, what happens to $Q$ and $\\overline{Q}$ when $S=1$ and $R=1$?',
        ja: 'NOR ゲート構成のアクティブ High SR ラッチで $S=1$、$R=1$ のとき、$Q$ と $\\overline{Q}$ はどうなる？',
        ko: 'NOR 게이트로 만든 액티브 하이 SR 래치에서 $S=1$, $R=1$이면 $Q$와 $\\overline{Q}$는 어떻게 될까요?',
      },
      options: {
        zh: ['$Q=1$，$\\overline{Q}=0$', '$Q=0$，$\\overline{Q}=1$', '$Q=0$，$\\overline{Q}=0$', '$Q=1$，$\\overline{Q}=1$'],
        en: ['$Q=1$, $\\overline{Q}=0$', '$Q=0$, $\\overline{Q}=1$', '$Q=0$, $\\overline{Q}=0$', '$Q=1$, $\\overline{Q}=1$'],
        ja: ['$Q=1$、$\\overline{Q}=0$', '$Q=0$、$\\overline{Q}=1$', '$Q=0$、$\\overline{Q}=0$', '$Q=1$、$\\overline{Q}=1$'],
        ko: ['$Q=1$, $\\overline{Q}=0$', '$Q=0$, $\\overline{Q}=1$', '$Q=0$, $\\overline{Q}=0$', '$Q=1$, $\\overline{Q}=1$'],
      },
      answer: 2,
      explain: {
        zh: '两个 NOR 门各有一个输入为 1，输出都被强制为 0，所以 $Q=\\overline{Q}=0$，互补关系被破坏，这是禁止状态。$Q=1,\\overline{Q}=0$ 是置位（$S=1,R=0$），$Q=0,\\overline{Q}=1$ 是复位（$S=0,R=1$）；若此时把 S、R 同时撤回 0，两门会竞争，结果可能是 0、是 1 或短时亚稳态。',
        en: 'Each NOR gate has an input at 1, so both outputs are forced to 0: $Q=\\overline{Q}=0$, breaking complementarity — the forbidden state. $Q=1,\\overline{Q}=0$ is set ($S=1,R=0$) and $Q=0,\\overline{Q}=1$ is reset ($S=0,R=1$). If S and R are then released to 0 together, the gates race, and the result may be 0, 1, or briefly metastable.',
        ja: '両方の NOR ゲートに 1 の入力が入るため、出力はともに 0 に固定され $Q=\\overline{Q}=0$ となり、相補関係が壊れた禁止状態です。$Q=1,\\overline{Q}=0$ はセット（$S=1,R=0$）、$Q=0,\\overline{Q}=1$ はリセット（$S=0,R=1$）。この後 S・R を同時に 0 へ戻すと競合し、0・1・一瞬の準安定のいずれかになります。',
        ko: '두 NOR 게이트 모두 입력에 1이 들어가므로 출력이 0으로 강제되어 $Q=\\overline{Q}=0$이 되고, 상보 관계가 깨진 금지 상태입니다. $Q=1,\\overline{Q}=0$은 세트($S=1,R=0$), $Q=0,\\overline{Q}=1$은 리셋($S=0,R=1$)입니다. 이 상태에서 S, R을 동시에 0으로 되돌리면 경합이 일어나 0, 1, 또는 잠시 준안정 중 하나가 될 수 있습니다.',
      },
    },
    {
      question: {
        zh: '初始 $Q=0$，依次施加 $(S,R)=(1,0)\\to(0,0)\\to(0,1)\\to(0,0)$，最后 $Q$ 为？',
        en: 'Starting from $Q=0$, apply $(S,R)=(1,0)\\to(0,0)\\to(0,1)\\to(0,0)$ in order. What is the final $Q$?',
        ja: '初期 $Q=0$ から $(S,R)=(1,0)\\to(0,0)\\to(0,1)\\to(0,0)$ の順に入力すると、最後の $Q$ は？',
        ko: '초기 $Q=0$에서 $(S,R)=(1,0)\\to(0,0)\\to(0,1)\\to(0,0)$ 순서로 입력하면 마지막 $Q$는?',
      },
      options: {
        zh: ['1', '0', '不确定', '每来一个输入 Q 就翻转一次'],
        en: ['1', '0', 'Undefined', 'Q toggles on every input'],
        ja: ['1', '0', '不定', '入力のたびに Q が反転する'],
        ko: ['1', '0', '불확정', '입력이 들어올 때마다 Q가 반전된다'],
      },
      answer: 1,
      explain: {
        zh: '(1,0) 置位使 $Q=1$；(0,0) 保持 $Q=1$；(0,1) 复位使 $Q=0$；最后的 (0,0) 继续保持 $Q=0$。后两步输入 00 时 Q 没有翻转，说明锁存器记住的是历史而不是简单地对当前输入做组合运算。',
        en: '(1,0) sets $Q=1$; (0,0) holds it at 1; (0,1) resets $Q=0$; the final (0,0) holds it at 0. During the 00 steps Q does not toggle — the latch remembers history instead of computing a combinational function of the present input.',
        ja: '(1,0) でセットされ $Q=1$、(0,0) で $Q=1$ を保持、(0,1) でリセットされ $Q=0$、最後の (0,0) でも $Q=0$ を保持します。00 の間 Q は反転せず、ラッチが現在の入力の組合せ演算ではなく履歴を記憶していることが分かります。',
        ko: '(1,0)에서 세트되어 $Q=1$, (0,0)에서 $Q=1$ 유지, (0,1)에서 리셋되어 $Q=0$, 마지막 (0,0)에서도 $Q=0$을 유지합니다. 00 구간에서 Q가 반전하지 않는 것은 래치가 현재 입력의 조합 연산이 아니라 이력을 기억한다는 뜻입니다.',
      },
    },
    {
      question: {
        zh: '对于两个 NAND 门构成的低有效 SR 锁存器（输入 $\\overline{S}$、$\\overline{R}$，低电平有效），哪种输入组合是禁止的？',
        en: 'For an active-low SR latch made of two NAND gates (inputs $\\overline{S}$, $\\overline{R}$), which input combination is forbidden?',
        ja: '2 つの NAND ゲートによるアクティブ Low SR ラッチ（入力 $\\overline{S}$、$\\overline{R}$）で、禁止される入力の組合せは？',
        ko: 'NAND 게이트 두 개로 만든 액티브 로우 SR 래치(입력 $\\overline{S}$, $\\overline{R}$)에서 금지되는 입력 조합은?',
      },
      options: {
        zh: ['$\\overline{S}=0$，$\\overline{R}=0$', '$\\overline{S}=0$，$\\overline{R}=1$', '$\\overline{S}=1$，$\\overline{R}=0$', '$\\overline{S}=1$，$\\overline{R}=1$'],
        en: ['$\\overline{S}=0$, $\\overline{R}=0$', '$\\overline{S}=0$, $\\overline{R}=1$', '$\\overline{S}=1$, $\\overline{R}=0$', '$\\overline{S}=1$, $\\overline{R}=1$'],
        ja: ['$\\overline{S}=0$、$\\overline{R}=0$', '$\\overline{S}=0$、$\\overline{R}=1$', '$\\overline{S}=1$、$\\overline{R}=0$', '$\\overline{S}=1$、$\\overline{R}=1$'],
        ko: ['$\\overline{S}=0$, $\\overline{R}=0$', '$\\overline{S}=0$, $\\overline{R}=1$', '$\\overline{S}=1$, $\\overline{R}=0$', '$\\overline{S}=1$, $\\overline{R}=1$'],
      },
      answer: 0,
      explain: {
        zh: 'NAND 门只要有一个输入为 0 输出就为 1，因此两个输入同时为 0 时两个输出都被迫为 1（$Q=\\overline{Q}=1$），破坏互补，是禁止状态，约束为 $\\overline{S}\\cdot\\overline{R}=0$。$\\overline{S}=0,\\overline{R}=1$ 是置 1，$\\overline{S}=1,\\overline{R}=0$ 是清 0，两者都为 1 时保持。',
        en: 'A NAND gate outputs 1 whenever any input is 0, so both inputs at 0 force both outputs to 1 ($Q=\\overline{Q}=1$), breaking complementarity — forbidden, with constraint $\\overline{S}\\cdot\\overline{R}=0$. $\\overline{S}=0,\\overline{R}=1$ sets to 1, $\\overline{S}=1,\\overline{R}=0$ resets to 0, and both at 1 holds.',
        ja: 'NAND ゲートは入力のどれかが 0 なら出力が 1 になるため、両入力 0 では両出力が 1 に固定され（$Q=\\overline{Q}=1$）、相補関係が壊れる禁止状態です（制約 $\\overline{S}\\cdot\\overline{R}=0$）。$\\overline{S}=0,\\overline{R}=1$ はセット、$\\overline{S}=1,\\overline{R}=0$ はリセット、両方 1 は保持です。',
        ko: 'NAND 게이트는 입력 중 하나라도 0이면 출력이 1이므로, 두 입력이 모두 0이면 두 출력이 1로 강제되어($Q=\\overline{Q}=1$) 상보 관계가 깨지는 금지 상태입니다(제약 $\\overline{S}\\cdot\\overline{R}=0$). $\\overline{S}=0,\\overline{R}=1$은 세트, $\\overline{S}=1,\\overline{R}=0$은 리셋, 둘 다 1이면 유지입니다.',
      },
    },
  ],
  related: ['nand-gate', 'nor-gate', 'd-latch', 'timer-555', 'd-flipflop'],
  lab: { engine: 'latch', config: { type: 'sr' } },
  model3d: { kind: 'dip', label: 'CD4043', pins: 16, bodyColor: '#1b1e24', accent: '#f5a623' },
  sources: [
    '数字电子技术 · 第5章 5.1 双稳态电路',
    '数字电子技术 · 第5章 5.2 SR锁存器',
    '核心讲义 · 数电 四、锁存器、触发器与时序逻辑电路',
    '核心讲义 · 数电 五、脉冲波形的产生与整形：555 定时器',
    '数字电子技术 · 第6章 时序逻辑电路',
  ],
};

export default doc;
