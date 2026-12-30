import type { ComponentDoc } from '../../types';

const orGate: ComponentDoc = {
  id: 'or-gate',
  course: 'digital',
  category: 'logic',
  chapter: 'digital-3',
  order: 19,
  level: 'beginner',
  name: { zh: '或门', en: 'OR Gate', ja: 'ORゲート', ko: 'OR 게이트' },
  alias: { zh: '或门 / 逻辑或 / 或逻辑门 / 74HC32 / 7432', en: 'OR gate / logical disjunction / 74HC32 / 7432', ja: 'ORゲート / 論理和 / 74HC32 / 7432', ko: 'OR 게이트 / 논리합 / 74HC32 / 7432' },
  symbol: 'or-gate',
  tagline: {
    zh: '只要有一个输入为 1，输出就是 1——或门是数字电路里的“任一条件成立即可”，用来汇总报警、合并中断、把乘积项加起来。',
    en: 'If any input is 1, the output is 1 — the OR gate is digital logic’s “any one will do,” used to pool alarms, combine interrupts and sum product terms.',
    ja: '入力のどれか一つでも 1 なら出力は 1。OR ゲートは「どれか一つが成り立てば十分」という規則で、警報の集約や割り込みの合成、積項の和に使われます。',
    ko: '입력 중 하나라도 1이면 출력이 1입니다. OR 게이트는 ‘하나라도 조건이 맞으면 된다’는 규칙이며, 경보 취합, 인터럽트 합성, 곱항의 합에 쓰입니다.',
  },
  analogy: {
    zh: '想象走廊两端各有一个呼叫按钮，两个按钮并联接着同一只铃：按下左边、按下右边，或者两边同时按下，铃都会响；只有两个按钮都没按，铃才安静。或门就是这种“并联”关系——它只关心“至少有一个为 1”，两个输入同时为 1 时输出仍然是 1，而不是 2。',
    en: 'Imagine call buttons at both ends of a hallway wired in parallel to the same bell: press the left one, the right one, or both at once, and the bell rings; only when neither is pressed is it quiet. An OR gate is exactly this parallel relation — it only cares that at least one input is 1, and with both inputs at 1 the output is still 1, not 2.',
    ja: '廊下の両端にある呼び出しボタンが並列に同じベルへつながっている様子を想像してください。左を押しても、右を押しても、両方同時に押してもベルは鳴り、どちらも押していないときだけ静かです。OR ゲートはこの並列の関係そのもので、「少なくとも一つが 1」だけを見ます。両方の入力が 1 でも出力は 2 ではなく 1 のままです。',
    ko: '복도 양쪽 끝에 있는 호출 버튼 두 개가 병렬로 같은 벨에 연결되어 있다고 상상해 보세요. 왼쪽을 눌러도, 오른쪽을 눌러도, 둘 다 동시에 눌러도 벨은 울리고 둘 다 누르지 않았을 때만 조용합니다. OR 게이트는 바로 이 병렬 관계로, “적어도 하나가 1”이라는 점만 봅니다. 두 입력이 모두 1이어도 출력은 2가 아니라 여전히 1입니다.',
  },
  overview: {
    zh: '或门（OR gate）是最基本的逻辑门之一，二输入或门的逻辑表达式为 $L = A + B$：只要 A、B 中至少有一个为 1，输出就为 1；只有两个输入全为 0 时输出才为 0，即“有 1 出 1，全 0 出 0”。这里的“+”是逻辑或（inclusive OR），不是算术加法：$1+1=1$，两个条件同时成立不会让输出“变成 2”；若需要“输入不同才为 1”，那是异或门（XOR）。或门解决的是“任一条件满足就动作”的问题：门磁或窗磁任一触发就报警，任一定时器或串口中断到来就唤醒处理器，和之积表达式里把所有乘积项汇总起来也靠或门。常用小规模集成电路 74HC32 在 14 脚封装里集成 4 个独立的二输入或门；三输入可用 74HC4075，四输入可用 74HC4072。CMOS 或门同样不是 4 个管子而是 6 个（4 管或非核心 + 2 管反相器），而且由于或非核心的上拉是两只空穴迁移率较低的 PMOS 串联，它通常比同系列的与门/与非门稍慢。使用时切记：或门闲置的输入端必须接低电平（GND），绝不能悬空；TTL 或门/或非门若悬空会因等效高电平把输出锁死为 1。',
    en: 'The OR gate is one of the most fundamental logic gates. A two-input OR is written $L = A + B$: the output is 1 whenever at least one of A and B is 1, and it is 0 only when both inputs are 0 — “any one in, one out; all zeros in, zero out.” The “+” here is logical OR (inclusive OR), not arithmetic addition: $1+1=1$, so two true conditions do not make the output “2”; if you want an output only when the inputs differ, that is an XOR gate. OR solves the “act if any condition is met” problem: an alarm should sound if the door sensor OR the window sensor trips, a processor should wake if the timer OR the UART interrupt arrives, and in a sum-of-products expression an OR gate gathers all the product terms. The 74HC32 small-scale IC packs four independent two-input OR gates into a 14-pin package; the 74HC4075 offers three-input ORs and the 74HC4072 dual four-input ORs. A CMOS OR is again six transistors rather than four — a four-transistor NOR core plus a two-transistor inverter — and because the NOR core pulls up through two series PMOS devices with lower hole mobility, it is usually a little slower than an AND or NAND in the same family. One rule to remember: unused OR inputs must be tied low (GND), never left floating, and a floating TTL OR/NOR input acts as a high level that locks the output at 1.',
    ja: 'OR ゲートは最も基本的な論理ゲートの一つです。2 入力 OR の論理式は $L = A + B$ で、A か B の少なくとも一方が 1 なら出力は 1、両方とも 0 のときだけ出力は 0 です。つまり「1 が一つでもあれば 1、全部 0 なら 0」です。ここでの「+」は算術加算ではなく論理和（包含的 OR）で、$1+1=1$ です。2 つの条件が同時に成り立っても出力が「2」になることはありません。入力が異なるときだけ 1 が欲しいなら、それは XOR ゲートです。OR は「どれか一つの条件が満たされれば動作する」問題を解きます。ドアセンサか窓センサのどちらかが反応すれば警報を鳴らし、タイマーか UART の割り込みが来ればプロセッサを起こし、積和形ではすべての積項を OR ゲートでまとめます。小規模集積回路 74HC32 は 14 ピンパッケージに独立した 2 入力 OR を 4 個内蔵し、3 入力には 74HC4075、4 入力には 74HC4072 があります。CMOS の OR も 4 個ではなく 6 個のトランジスタ、すなわち 4 個の NOR コアと 2 個のインバータでできています。NOR コアのプルアップは正孔移動度の低い PMOS 2 個の直列なので、同シリーズの AND や NAND よりやや遅いのが普通です。覚えておきたい約束は、OR の未使用入力は必ず LOW（GND）に固定し、浮かせてはいけないこと、そして TTL の OR／NOR 入力は浮かせると HIGH 相当になり出力が 1 に固定されてしまうことです。',
    ko: 'OR 게이트는 가장 기본적인 논리 게이트 중 하나입니다. 2입력 OR의 논리식은 $L = A + B$이며, A나 B 중 적어도 하나가 1이면 출력이 1이고 둘 다 0일 때만 출력이 0입니다. 즉 “1이 하나라도 있으면 1, 모두 0이면 0”입니다. 여기서 “+”는 산술 덧셈이 아니라 논리합(포함적 OR)이며 $1+1=1$입니다. 두 조건이 동시에 성립해도 출력이 “2”가 되지는 않습니다. 입력이 다를 때만 1을 원한다면 그것은 XOR 게이트입니다. OR은 “어느 하나의 조건이라도 만족하면 동작한다”는 문제를 해결합니다. 도어 센서나 창문 센서 중 하나라도 반응하면 경보를 울리고, 타이머나 UART 인터럽트가 오면 프로세서를 깨우며, 곱의 합 표현에서는 모든 곱항을 OR 게이트로 모읍니다. 소규모 집적회로 74HC32는 14핀 패키지에 독립된 2입력 OR 게이트 4개를 담았고, 3입력에는 74HC4075, 4입력에는 74HC4072가 있습니다. CMOS OR 역시 4개가 아니라 6개 트랜지스터, 즉 4개 트랜지스터 NOR 코어와 2개 트랜지스터 인버터로 만듭니다. NOR 코어의 풀업은 정공 이동도가 낮은 PMOS 두 개를 직렬로 쓰므로 같은 계열의 AND나 NAND보다 보통 약간 느립니다. 꼭 기억할 규칙은 OR의 사용하지 않는 입력을 반드시 LOW(GND)에 묶어야 하고 띄워 두면 안 된다는 것, 그리고 TTL OR/NOR 입력을 띄우면 HIGH로 간주되어 출력이 1로 고정된다는 점입니다.',
  },
  principle: [
    {
      title: { zh: '① 为什么需要或门：把“或者”变成电路', en: '① Why the OR gate exists: turning “or” into a circuit', ja: '① なぜ OR ゲートが必要か：「または」を回路にする', ko: '① 왜 OR 게이트가 필요한가: “또는”을 회로로 만든다' },
      text: {
        zh: '有些决定只要满足任意一个条件就应该发生：门磁或窗磁任一被触发都要报警，上电复位或手动复位任一有效都要让系统复位，定时器溢出或串口收到数据任一发生都要唤醒处理器。或门就是实现“或者”的电路单元，逻辑表达式为 $L=A+B$（也写作 $L=A\\,\\text{OR}\\,B$）。在正逻辑下，只要 A、B 中有一个为 1，输出就是 1；只有 A=B=0 时输出才为 0。这里的“或”是包含性或：$1+1=1$，两个条件同时成立输出仍为 1。它与异或门（XOR，$L=A\\oplus B$）不同——异或要求两个输入不同才输出 1，1 与 1 同时出现时反而输出 0；工程上“任一条件”几乎总是指或门。',
        en: 'Some decisions should happen if any one condition is met: an alarm should sound if the door sensor OR the window sensor trips, a system should reset if the power-on reset OR the manual reset is active, and a processor should wake if the timer overflows OR the UART receives data. The OR gate is the circuit element for this “or,” written $L=A+B$ (or $L=A\\,\\text{OR}\\,B$). Under positive logic, if either A or B is 1 the output is 1; only A=B=0 gives 0. This “or” is inclusive: $1+1=1$, so two true conditions still produce a 1. It differs from the XOR gate ($L=A\\oplus B$), which outputs 1 only when the two inputs differ and therefore outputs 0 when both are 1; in engineering, “any condition” almost always means inclusive OR.',
        ja: 'いくつかの判断は、どれか一つの条件が満たされれば実行すべきものです。ドアセンサか窓センサのどちらかが反応すれば警報を鳴らし、パワーオンリセットか手動リセットのどちらかが有効ならシステムをリセットし、タイマーがオーバーフローするか UART がデータを受信すればプロセッサを起こします。OR ゲートはこの「または」を実現する回路素子で、論理式は $L=A+B$（$L=A\\,\\text{OR}\\,B$ とも書きます）。正論理では A、B のどちらかが 1 なら出力は 1、A=B=0 のときだけ 0 です。この「または」は包含的で、$1+1=1$ となり、2 つの条件が同時に成り立っても出力は 1 のままです。入力が異なるときだけ 1 を出す XOR ゲート（$L=A\\oplus B$）とは異なり、両方が 1 のとき XOR は 0 になります。工学で「どの条件か」と言うときは、ほとんどが包含的 OR を指します。',
        ko: '어떤 결정은 조건 중 하나만 만족해도 일어나야 합니다. 도어 센서나 창문 센서 중 하나라도 반응하면 경보를 울리고, 파워온 리셋이나 수동 리셋 중 하나라도 유효하면 시스템을 리셋하며, 타이머가 넘치거나 UART가 데이터를 받으면 프로세서를 깨웁니다. OR 게이트는 이 “또는”을 구현하는 회로 소자이며 논리식은 $L=A+B$($L=A\\,\\text{OR}\\,B$로도 씀)입니다. 정논리에서 A, B 중 하나라도 1이면 출력은 1이고 A=B=0일 때만 0입니다. 이 “또는”은 포함적이어서 $1+1=1$이고, 두 조건이 동시에 성립해도 출력은 1입니다. 입력이 다를 때만 1을 내는 XOR 게이트($L=A\\oplus B$)와는 다르며, 둘 다 1이면 XOR은 오히려 0이 됩니다. 공학에서 “어느 조건”이라고 할 때는 거의 항상 포함적 OR을 뜻합니다.',
      },
    },
    // __STEP__
  ],
  // __NEXT__
};

export default orGate;
