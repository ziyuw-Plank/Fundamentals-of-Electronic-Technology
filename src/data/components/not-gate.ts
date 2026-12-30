import type { ComponentDoc } from '../../types';

const notGate: ComponentDoc = {
  id: 'not-gate',
  course: 'digital',
  category: 'logic',
  chapter: 'digital-3',
  order: 20,
  level: 'beginner',
  name: { zh: '非门（反相器）', en: 'NOT Gate (Inverter)', ja: 'NOTゲート（インバータ）', ko: 'NOT 게이트(인버터)' },
  alias: { zh: '非门 / 反相器 / 反相门 / 7404 / 74HC04', en: 'Inverter / NOT gate / 7404 / 74HC04', ja: 'インバータ / NOTゲート / 7404 / 74HC04', ko: '인버터 / NOT 게이트 / 7404 / 74HC04' },
  symbol: 'not-gate',
  tagline: {
    zh: '一进一出、永远唱反调：输入 1 就输出 0，输入 0 就输出 1。它是数字电路里最基础的一步“取反”，也是 CMOS 工艺的起点。',
    en: 'One input, one output, always contrary: a 1 in gives a 0 out, and a 0 in gives a 1 out. It is the most basic act of negation in digital logic — and the starting point of CMOS.',
    ja: '入力 1 つ、出力 1 つで必ず反対を返すゲート。1 を入れれば 0、0 を入れれば 1 になります。ディジタル回路で最も基本的な「反転」であり、CMOS 技術の出発点です。',
    ko: '입력 하나, 출력 하나, 언제나 반대입니다. 1을 넣으면 0, 0을 넣으면 1이 나옵니다. 디지털 회로에서 가장 기본적인 ‘반전’이며 CMOS 공정의 출발점입니다.',
  },
  analogy: {
    zh: '想象一盏由“反着来”的压力垫控制的走廊灯：有人踩在垫子上（输入 1）时灯反而灭掉（输出 0），没人踩（输入 0）时灯反而亮着（输出 1）。输入和输出永远相反，不存在“都亮”或“都灭”的中间状态。反相器把这个“唱反调”的规则做成两个互补的开关，每秒可以翻转上亿次。',
    en: 'Imagine a hallway lamp controlled by a contrary pressure mat: when someone stands on it (input 1) the lamp switches off (output 0), and when nobody is on it (input 0) the lamp stays on (output 1). The input and output are always opposites; there is no state where both are on. An inverter turns that contrary rule into a pair of complementary switches that can flip hundreds of millions of times per second.',
    ja: '「あべこべ」な感圧マットで制御された廊下の照明を想像してください。誰かがマットに乗る（入力 1）と照明は消え（出力 0）、誰も乗っていない（入力 0）と照明は点きます（出力 1）。入力と出力は常に反対で、両方が同時に点く状態はありません。インバータはこの反対のルールを 2 つの相補スイッチで実現し、1 秒間に何億回も切り替えられます。',
    ko: '반대로 동작하는 압력 매트로 조절되는 복도 조명을 상상해 보세요. 누군가 매트를 밟으면(입력 1) 조명이 꺼지고(출력 0), 아무도 밟지 않으면(입력 0) 조명이 켜집니다(출력 1). 입력과 출력은 항상 반대이며 둘이 동시에 켜지는 상태는 없습니다. 인버터는 이 반대 규칙을 상보적인 스위치 두 개로 구현해 1초에 수억 번씩 뒤집습니다.',
  },
  overview: {
    zh: '非门（反相器，Inverter）只有一个输入端和一个输出端，逻辑关系是 $L = A^{\\prime}$：输入高电平，输出低电平；输入低电平，输出高电平。在 CMOS 工艺里，它只需一个 PMOS 上拉管和一个 NMOS 下拉管，结构最简单，却包含了所有 CMOS 门最核心的思想——上拉与下拉互补，稳态时没有直流通路。它的用途远不止“取反”：两个反相器级联就是同相缓冲器，反相器还能把时钟、片选、复位等信号转换成需要的极性，并作为构成与非门、或非门和传输门异或门的基本积木。74HC04 在一个 14 脚封装里集成了 6 路独立的反相器，是实验台和教学板上最常见的芯片之一。需要注意：74HC04 的输入不能悬空，而且它不是施密特触发输入，面对缓慢、带噪声的边沿容易在阈值附近抖动并产生较大直通电流；实际工程中这类场合常用 74HC14 处理（教学 RC 题则按理想阈值计算）。',
    en: 'A NOT gate, or inverter, has one input and one output with the logic relation $L = A^{\\prime}$: a HIGH input gives a LOW output, and a LOW input gives a HIGH output. In CMOS it needs only one PMOS pull-up transistor and one NMOS pull-down transistor — the simplest possible structure, yet it contains the central idea of every CMOS gate: complementary pull-up and pull-down networks so that no DC path exists in steady state. Its uses go far beyond negation: two inverters in cascade form a non-inverting buffer, an inverter converts clocks, chip selects and resets to the polarity a circuit needs, and it is the basic building block of NAND, NOR and transmission-gate XOR circuits. The 74HC04 packs six independent inverters into one 14-pin package, making it one of the most common chips on lab benches. Two cautions: inputs of a 74HC04 must never float, and the part is not a Schmitt-trigger input — slow, noisy edges can chatter near the threshold and draw extra shoot-through current, so real designs often use the 74HC14 there (exam RC problems, however, treat the gate as an ideal threshold detector).',
    ja: 'NOT ゲート（インバータ）は入力 1 つ・出力 1 つで、論理関係は $L = A^{\\prime}$ です。入力が HIGH なら出力は LOW、入力が LOW なら出力は HIGH になります。CMOS では PMOS のプルアップ素子 1 個と NMOS のプルダウン素子 1 個だけで実現でき、最も単純な構造でありながら、すべての CMOS ゲートの核心である「プルアップとプルダウンの相補動作、定常状態では直流経路がない」という考え方を含んでいます。用途は反転だけではありません。2 段直列にすれば非反転バッファになり、クロックやチップセレクト、リセットの極性を変換でき、NAND・NOR・トランスミッションゲート型 XOR の基本部品にもなります。74HC04 は 14 ピンパッケージに独立したインバータを 6 個内蔵し、実験室や教材基板で最もよく使われる IC の一つです。注意点は 2 つあります。74HC04 の入力は絶対に浮かせてはいけません。またシュミットトリガ入力ではないため、緩やかでノイズの多い立ち上がりはしきい値付近で出力がばたつき、貫通電流が増えます。実設計では 74HC14 を使うことが多く、講義の RC 問題では理想的なしきい値検出器として扱います。',
    ko: 'NOT 게이트(인버터)는 입력 하나와 출력 하나로 논리 관계가 $L = A^{\\prime}$입니다. 입력이 HIGH이면 출력은 LOW, 입력이 LOW이면 출력은 HIGH가 됩니다. CMOS에서는 PMOS 풀업 소자 하나와 NMOS 풀다운 소자 하나만으로 구현되며, 가장 단순한 구조이면서도 모든 CMOS 게이트의 핵심인 ‘풀업과 풀다운의 상보 동작, 정상 상태에서 직류 경로가 없음’이라는 사상을 담고 있습니다. 용도는 반전만이 아닙니다. 두 개를 직렬로 이으면 비반전 버퍼가 되고, 클록·칩 선택·리셋 신호의 극성을 바꿀 수 있으며, NAND·NOR·전송 게이트 XOR 회로의 기본 부품이 됩니다. 74HC04는 14핀 패키지 하나에 독립된 인버터 6개를 담아 실험실과 교육용 기판에서 가장 흔히 보는 IC 중 하나입니다. 주의할 점은 두 가지입니다. 74HC04 입력은 절대 띄워 두면 안 되고, 슈미트 트리거 입력이 아니어서 느리고 잡음이 많은 에지에서는 문턱값 근처에서 출력이 떨리며 관통 전류가 커집니다. 실제 설계에서는 이런 곳에 74HC14를 많이 쓰지만, 시험의 RC 문제에서는 이상적인 문턱값 검출기로 다룹니다.',
  },
  principle: [
    {
      title: { zh: '① 为什么需要“取反”：从 1 到 0 的基本动作', en: '① Why inversion: the basic act of turning 1 into 0', ja: '① なぜ反転が必要か：1 を 0 にする基本動作', ko: '① 왜 반전이 필요한가: 1을 0으로 바꾸는 기본 동작' },
      text: {
        zh: '现实中的控制信号常常需要相反的极性：按键按下是低电平有效，LED 低电平点亮，存储器的片选 $\\overline{CS}$ 低电平选中。非门解决的问题就是“把已有信号换成它相反的逻辑含义”，而不改变它携带的信息。从布尔代数看，它实现单变量函数 $L=A^{\\prime}$，是唯一输入为 0 时输出为 1 的单输入门。也正因为有“取反”这一步，AND 才能变成 NAND、OR 才能变成 NOR，数字系统才拥有了功能完备的通用门。',
        en: 'Real control signals often come in two opposite polarities: a button may be active-low, an LED may light when its pin is low, and a memory chip select $\\overline{CS}$ is asserted low. The NOT gate solves the problem of converting a signal to its opposite logic sense without changing the information it carries. In Boolean algebra it realizes the single-variable function $L=A^{\\prime}$ — the only single-input gate whose output is 1 when its input is 0. Precisely because inversion exists, AND can become NAND and OR can become NOR, which is what makes functionally complete universal gates possible.',
        ja: '実際の制御信号は反対の極性で使われることがよくあります。ボタンは押すと LOW で有効、LED はピンが LOW で点灯、メモリのチップセレクト $\\overline{CS}$ は LOW で選択、といった具合です。NOT ゲートは、信号が運ぶ情報は変えずに論理的な意味を反対に変換するという問題を解きます。ブール代数では 1 変数関数 $L=A^{\\prime}$ を実現し、入力が 0 のとき出力が 1 になる唯一の 1 入力ゲートです。この反転があるからこそ AND は NAND に、OR は NOR になり、機能的に完全な万能ゲートが生まれます。',
        ko: '실제 제어 신호는 반대 극성으로 쓰이는 경우가 많습니다. 버튼은 누르면 LOW일 때 유효하고, LED는 핀이 LOW일 때 켜지며, 메모리 칩 선택 $\\overline{CS}$는 LOW일 때 선택됩니다. NOT 게이트는 신호가 담고 있는 정보는 그대로 두고 논리적 의미만 반대로 바꾸는 문제를 해결합니다. 불 대수에서는 단일 변수 함수 $L=A^{\\prime}$을 구현하며, 입력이 0일 때 출력이 1이 되는 유일한 단일 입력 게이트입니다. 바로 이 반전이 있기에 AND는 NAND가 되고 OR는 NOR가 되며, 기능적으로 완전한 만능 게이트가 가능해집니다.',
      },
    },
    {
      title: { zh: '② CMOS 内部：一个上拉 PMOS + 一个下拉 NMOS', en: '② Inside CMOS: one pull-up PMOS plus one pull-down NMOS', ja: '② CMOS の内部：プルアップ PMOS 1 個＋プルダウン NMOS 1 個', ko: '② CMOS 내부: 풀업 PMOS 하나 + 풀다운 NMOS 하나' },
      text: {
        zh: '反相器由一对互补 MOS 管组成：PMOS 管 TP 的源极接 $V_{DD}$、漏极接输出 L，NMOS 管 TN 的漏极接输出 L、源极接地，两管的栅极连在一起作为输入 A。设 $V_{DD}=5\\text{ V}$、$V_{TN}=+2\\text{ V}$、$V_{TP}=-2\\text{ V}$。当 A=0 V 时，TN 的 $v_{GSN}=0$ 而截止，TP 的 $v_{GSP}=-5$ V 小于 $-2$ V 而导通，输出经 TP 被拉到 5 V；当 A=5 V 时，TN 的 $v_{GSN}=5$ V 而导通，TP 的 $v_{GSP}=0$ 而截止，输出经 TN 被拉到 0 V。任何稳态下总有一管截止，电源到地之间没有直流通路，所以静态功耗几乎为零。',
        en: 'An inverter is a complementary pair of MOS transistors: the PMOS device TP has its source at $V_{DD}$ and its drain at the output L, the NMOS device TN has its drain at L and its source at ground, and both gates are tied together as input A. Take $V_{DD}=5\\text{ V}$, $V_{TN}=+2\\text{ V}$ and $V_{TP}=-2\\text{ V}$. With A=0 V, TN sees $v_{GSN}=0$ and is cut off while TP sees $v_{GSP}=-5$ V, more negative than $-2$ V, so TP conducts and pulls the output to 5 V. With A=5 V, TN sees $v_{GSN}=5$ V and conducts while TP sees $v_{GSP}=0$ and is cut off, so TN pulls the output to 0 V. In either steady state one transistor is always off, so there is no DC path from supply to ground and static power is nearly zero.',
        ja: 'インバータは相補的な MOS 素子のペアでできています。PMOS の TP はソースが $V_{DD}$、ドレインが出力 L に接続され、NMOS の TN はドレインが L、ソースが接地され、両方のゲートを入力 A に共通接続します。$V_{DD}=5\\text{ V}$、$V_{TN}=+2\\text{ V}$、$V_{TP}=-2\\text{ V}$ とします。A=0 V のとき、TN は $v_{GSN}=0$ で遮断し、TP は $v_{GSP}=-5$ V（$-2$ V より負）で導通するため、出力は 5 V に引き上げられます。A=5 V のときは TN が $v_{GSN}=5$ V で導通し、TP は $v_{GSP}=0$ で遮断するため、出力は 0 V に引き下げられます。どちらの定常状態でも必ず一方が遮断しているので、電源からグランドへの直流経路はなく、静的消費電力はほぼゼロです。',
        ko: '인버터는 상보적인 MOS 소자 한 쌍으로 이루어집니다. PMOS인 TP는 소스가 $V_{DD}$에, 드레인이 출력 L에 연결되고, NMOS인 TN은 드레인이 L에, 소스가 접지에 연결되며, 두 게이트는 함께 입력 A에 묶입니다. $V_{DD}=5\\text{ V}$, $V_{TN}=+2\\text{ V}$, $V_{TP}=-2\\text{ V}$라고 합시다. A=0 V이면 TN은 $v_{GSN}=0$으로 차단되고 TP는 $v_{GSP}=-5$ V로 $-2$ V보다 더 음이어서 도통하므로 출력이 5 V로 올라갑니다. A=5 V이면 TN은 $v_{GSN}=5$ V로 도통하고 TP는 $v_{GSP}=0$으로 차단되어 출력이 0 V로 내려갑니다. 어느 정상 상태에서도 한쪽은 반드시 차단되어 전원과 접지 사이에 직류 경로가 없으므로 정적 전력은 거의 0입니다.',
      },
    },
    {
      title: { zh: '③ 真值表与电压传输特性：从轨到轨和 $V_{DD}/2$ 翻转点', en: '③ Truth table and voltage transfer curve: rail-to-rail swing and the $V_{DD}/2$ trip point', ja: '③ 真理値表と電圧伝達特性：レイル・トゥ・レイルと $V_{DD}/2$ の切り替わり点', ko: '③ 진리표와 전압 전달 특성: 레일 투 레일과 $V_{DD}/2$ 전환점' },
      text: {
        zh: '真值表只有两行：A=0 时 L=1，A=1 时 L=0。把输入从 0 V 缓慢扫到 5 V，输出曲线先保持接近 5 V，在输入约等于 $V_{DD}/2=2.5$ V 附近陡峭地跌到接近 0 V，再保持 0 V：这就是轨到轨（rail-to-rail）输出和很高的电压增益。课程给出 74HC 系列在 $V_{DD}=5$ V 时的保证值：输入低电平上限 $V_{IL(max)}=1.5$ V、输入高电平下限 $V_{IH(min)}=3.5$ V，输出低电平上限 $V_{OL(max)}=0.1$ V、输出高电平下限 $V_{OH(min)}=4.9$ V，高、低电平噪声容限都约为 1.4 V。也就是说，只要干扰不超过 1.4 V，后级仍能正确识别前级送来的 0 或 1。',
        en: 'The truth table has just two rows: A=0 gives L=1, and A=1 gives L=0. Sweep the input slowly from 0 V to 5 V and the output stays near 5 V, drops steeply around $V_{DD}/2=2.5$ V, then stays near 0 V: that is a rail-to-rail output with very high voltage gain in the transition region. The course gives guaranteed 74HC values at $V_{DD}=5$ V: $V_{IL(max)}=1.5$ V, $V_{IH(min)}=3.5$ V, $V_{OL(max)}=0.1$ V and $V_{OH(min)}=4.9$ V, leaving high and low noise margins of about 1.4 V each. As long as noise on a line stays below 1.4 V, the next gate still recognizes the 0 or 1 correctly.',
        ja: '真理値表は 2 行だけです。A=0 なら L=1、A=1 なら L=0。入力を 0 V から 5 V までゆっくり掃引すると、出力は初め約 5 V に保たれ、入力が $V_{DD}/2=2.5$ V 付近で急峻に 0 V 近くまで落ち、その後は約 0 V に保たれます。これがレイル・トゥ・レイル出力と、遷移領域の非常に大きな電圧利得です。講義で示される 74HC シリーズの $V_{DD}=5$ V における保証値は、$V_{IL(max)}=1.5$ V、$V_{IH(min)}=3.5$ V、$V_{OL(max)}=0.1$ V、$V_{OH(min)}=4.9$ V で、HIGH 側・LOW 側のノイズ余裕度はともに約 1.4 V です。つまり 1.4 V までのノイズなら、次段は前段の 0 か 1 を正しく認識できます。',
        ko: '진리표는 두 줄뿐입니다. A=0이면 L=1, A=1이면 L=0입니다. 입력을 0 V에서 5 V까지 천천히 훑으면 출력은 처음에는 5 V 부근을 유지하다가 입력이 $V_{DD}/2=2.5$ V 근처에서 가파르게 0 V 부근으로 떨어지고 다시 0 V를 유지합니다. 이것이 레일 투 레일 출력과 전이 영역의 매우 높은 전압 이득입니다. 강의에서 제시하는 74HC 계열의 $V_{DD}=5$ V 보장값은 $V_{IL(max)}=1.5$ V, $V_{IH(min)}=3.5$ V, $V_{OL(max)}=0.1$ V, $V_{OH(min)}=4.9$ V이며, HIGH와 LOW 잡음 여유는 각각 약 1.4 V입니다. 즉 잡음이 1.4 V를 넘지 않으면 다음 단은 앞 단의 0 또는 1을 정확히 알아봅니다.',
      },
    },
    {
      title: { zh: '④ 信号流动与速度：6 ns 的延迟和纳秒级翻转', en: '④ Signal flow and speed: a 6 ns delay per flip', ja: '④ 信号の流れと速度：1 回の反転に約 6 ns', ko: '④ 신호 흐름과 속도: 한 번 뒤집는 데 약 6 ns' },
      text: {
        zh: '信号路径只有两条：输入为低时，电流从 $V_{DD}$ 经导通的 TP 给负载电容充电，输出上升；输入为高时，负载电容经导通的 TN 向地放电，输出下降。因为栅极绝缘，输入端几乎不取电流（漏电流仅 µA 级），直流扇出极大；真正限制速度的是负载电容 $C_L$ 与管子导通电阻形成的 RC 时间常数，以及翻转瞬间两管短暂同时导通产生的动态功耗。74HC04 在 5 V、$C_L=15$ pF 时的传输延迟约 6 ns，输入 1 MHz 方波时输出仍是 1 MHz 方波，只是反相并滞后约 6 ns。把输入 0→1→0 的脉冲送进去，输出就是 1→0→1 的反相脉冲，脉冲宽度基本不变。',
        en: 'There are only two signal paths. When the input is low, current flows from $V_{DD}$ through the conducting TP to charge the load capacitance and the output rises; when the input is high, the load capacitance discharges to ground through the conducting TN and the output falls. Because the gate is insulated, the input draws almost no current (leakage is only in the µA range), so the DC fan-out is enormous. What really limits speed is the RC time constant formed by the load capacitance $C_L$ and the transistor on-resistance, plus the dynamic power burned when both devices briefly conduct during a transition. A 74HC04 has about 6 ns propagation delay at 5 V with $C_L=15$ pF, so a 1 MHz square wave comes out still at 1 MHz, simply inverted and delayed by about 6 ns. Feed in a 0→1→0 pulse and you get a 1→0→1 pulse of almost the same width.',
        ja: '信号経路は 2 つだけです。入力が LOW のときは $V_{DD}$ から導通した TP を通って負荷容量を充電し、出力が立ち上がります。入力が HIGH のときは負荷容量が導通した TN を通ってグランドへ放電し、出力が立ち下がります。ゲートは絶縁されているため入力電流はほとんど流れず（漏れ電流は µA 程度）、直流ファンアウトは非常に大きくなります。速度を実際に制限するのは、負荷容量 $C_L$ とオン抵抗による RC 時定数、そして遷移の瞬間に両素子が一時的に同時導通して生じる動的電力です。74HC04 の伝搬遅延時間は 5 V、$C_L=15$ pF で約 6 ns なので、1 MHz の方形波を入れると出力も 1 MHz のまま、反転して約 6 ns 遅れるだけです。0→1→0 のパルスを入れれば、ほぼ同じ幅の 1→0→1 のパルスが出てきます。',
        ko: '신호 경로는 두 가지뿐입니다. 입력이 LOW이면 $V_{DD}$에서 도통한 TP를 통해 전류가 흘러 부하 커패시턴스를 충전하고 출력이 올라갑니다. 입력이 HIGH이면 부하 커패시턴스가 도통한 TN을 통해 접지로 방전되며 출력이 내려갑니다. 게이트가 절연되어 있어 입력 전류는 거의 흐르지 않고(누설 전류는 µA 수준) 직류 팬아웃은 매우 큽니다. 속도를 실제로 제한하는 것은 부하 커패시턴스 $C_L$과 온 저항이 만드는 RC 시정수, 그리고 전환 순간 두 소자가 잠깐 동시에 도통하며 생기는 동적 전력입니다. 74HC04는 5 V, $C_L=15$ pF에서 전파 지연이 약 6 ns이므로 1 MHz 구형파를 넣으면 출력도 1 MHz 그대로이고 반전되어 약 6 ns 늦어질 뿐입니다. 0→1→0 펄스를 넣으면 거의 같은 폭의 1→0→1 펄스가 나옵니다.',
      },
    },
    {
      title: { zh: '⑤ 在系统中：缓冲、时钟反相与 RC 定时（含真题算例）', en: '⑤ In a system: buffering, clock inversion and RC timing (with a worked exam example)', ja: '⑤ システムでの使い方：バッファ、クロック反転、RC タイミング（過去問の計算例付き）', ko: '⑤ 시스템 활용: 버퍼, 클록 반전, RC 타이밍(기출 계산 예제 포함)' },
      text: {
        zh: '两个反相器级联，逻辑上 $(A^{\\prime})^{\\prime}=A$，得到同相缓冲器，常用来增强驱动或整形；奇数个反相器首尾相接则会因为没有稳定状态而形成环形振荡器。反相器还常和 RC 网络组成上电复位、延时和单稳态电路：2022–2023 年真题中，$V_{DD}=5$ V、阈值 $V_{TH}=0.4V_{DD}=2$ V、$R=20$ kΩ，要求输出脉宽 $t_w=20$ µs，电容从 0 充电到 2 V 时门翻转，$t_w=RC\\ln\\frac{5}{5-2}\\approx 0.511RC$，解得 $C\\approx 1.96$ nF≈2 nF。在更大的系统里，反相器用于给 74HC138 的使能端提供所需极性、把高有效中断变成低有效请求，以及在 CMOS 传输门异或门中产生 $A^{\\prime}$ 去控制两个传输门。',
        en: 'Two inverters in cascade obey $(A^{\\prime})^{\\prime}=A$ and form a non-inverting buffer, handy for strengthening drive or cleaning up a signal; an odd number of inverters wired in a loop has no stable state and becomes a ring oscillator. Inverters also pair with RC networks for power-on reset, delay and monostable timing. In a 2022–2023 exam problem, $V_{DD}=5$ V, threshold $V_{TH}=0.4V_{DD}=2$ V and $R=20$ kΩ were given for a target pulse width of $t_w=20$ µs. The capacitor charges from 0 toward 5 V and the gate flips at 2 V, so $t_w=RC\\ln\\frac{5}{5-2}\\approx 0.511RC$, giving $C\\approx 1.96$ nF≈2 nF. In larger systems inverters set the polarity required by 74HC138 enable pins, convert active-high interrupts into active-low requests, and generate $A^{\\prime}$ to steer the two transmission gates of a CMOS XOR.',
        ja: '2 段のインバータを直列にすると $(A^{\\prime})^{\\prime}=A$ となり、非反転バッファが得られます。駆動力を強めたり波形を整えたりするのに便利です。奇数個のインバータを環状につなぐと安定状態がなくなり、リング発振器になります。またインバータは RC 回路と組み合わせて、パワーオンリセットや遅延、単安定タイミング回路にも使われます。2022–2023 年度の過去問では、$V_{DD}=5$ V、しきい値 $V_{TH}=0.4V_{DD}=2$ V、$R=20$ kΩ のとき、出力パルス幅 $t_w=20$ µs が要求されました。コンデンサは 0 から 5 V に向かって充電され、2 V でゲートが反転するので、$t_w=RC\\ln\\frac{5}{5-2}\\approx 0.511RC$ となり、$C\\approx 1.96$ nF≈2 nF と求まります。より大きなシステムでは、74HC138 のイネーブル端子に必要な極性を与えたり、アクティブ HIGH の割り込みをアクティブ LOW の要求に変えたり、CMOS のトランスミッションゲート型 XOR で 2 つの TG を制御する $A^{\\prime}$ を作ったりします。',
        ko: '인버터 두 개를 직렬로 이으면 $(A^{\\prime})^{\\prime}=A$가 되어 비반전 버퍼가 됩니다. 구동력을 키우거나 신호를 다듬을 때 유용합니다. 홀수 개의 인버터를 고리처럼 연결하면 안정 상태가 없어 링 발진기가 됩니다. 인버터는 RC 회로와 함께 전원 투입 리셋, 지연, 단안정 타이밍 회로에도 쓰입니다. 2022–2023년 기출문제에서는 $V_{DD}=5$ V, 문턱값 $V_{TH}=0.4V_{DD}=2$ V, $R=20$ kΩ일 때 출력 펄스 폭 $t_w=20$ µs가 요구되었습니다. 커패시터가 0에서 5 V를 향해 충전되다가 2 V에서 게이트가 뒤집히므로 $t_w=RC\\ln\\frac{5}{5-2}\\approx 0.511RC$이고, $C\\approx 1.96$ nF≈2 nF가 됩니다. 더 큰 시스템에서는 74HC138 인에이블 핀에 필요한 극성을 맞추거나, 액티브 HIGH 인터럽트를 액티브 LOW 요청으로 바꾸거나, CMOS 전송 게이트 XOR에서 두 TG를 제어할 $A^{\\prime}$을 만들 때 인버터를 씁니다.',
      },
    },
  ],
  pins: [
    { name: '1A', role: { zh: '第 1 路反相器的输入（引脚 1）：输入高/低电平决定输出 1Y。', en: 'Input of inverter 1 (pin 1): its logic level determines output 1Y.', ja: 'インバータ 1 の入力（1 番ピン）。入力レベルで出力 1Y が決まります。', ko: '인버터 1의 입력(1번 핀). 입력 레벨이 출력 1Y를 결정합니다.' } },
    { name: '1Y', role: { zh: '第 1 路反相器的输出（引脚 2）：$1Y=(1A)^{\\prime}$，推挽输出可主动拉高或拉低。', en: 'Output of inverter 1 (pin 2): $1Y=(1A)^{\\prime}$; a push-pull stage actively pulls it high or low.', ja: 'インバータ 1 の出力（2 番ピン）：$1Y=(1A)^{\\prime}$。プッシュプル出力で能動的に HIGH／LOW を駆動します。', ko: '인버터 1의 출력(2번 핀): $1Y=(1A)^{\\prime}$이며 푸시풀 출력이 능동적으로 HIGH 또는 LOW를 구동합니다.' } },
    { name: '2A', role: { zh: '第 2 路反相器的输入（引脚 3），与第 1 路完全独立。', en: 'Input of inverter 2 (pin 3), fully independent of inverter 1.', ja: 'インバータ 2 の入力（3 番ピン）。インバータ 1 とは完全に独立です。', ko: '인버터 2의 입력(3번 핀)으로 인버터 1과 완전히 독립입니다.' } },
    { name: '2Y', role: { zh: '第 2 路反相器的输出（引脚 4）：$2Y=(2A)^{\\prime}$。', en: 'Output of inverter 2 (pin 4): $2Y=(2A)^{\\prime}$.', ja: 'インバータ 2 の出力（4 番ピン）：$2Y=(2A)^{\\prime}$。', ko: '인버터 2의 출력(4번 핀): $2Y=(2A)^{\\prime}$.' } },
    { name: '3A', role: { zh: '第 3 路反相器的输入（引脚 5）；右侧引脚 8–13 还依次排着 4Y、4A、5Y、5A、6Y、6A，共 6 路。', en: 'Input of inverter 3 (pin 5); the right-hand pins 8–13 carry 4Y, 4A, 5Y, 5A, 6Y, 6A, for six inverters in total.', ja: 'インバータ 3 の入力（5 番ピン）。右側の 8〜13 番ピンには 4Y、4A、5Y、5A、6Y、6A が並び、合計 6 個のインバータがあります。', ko: '인버터 3의 입력(5번 핀). 오른쪽 8~13번 핀에는 4Y, 4A, 5Y, 5A, 6Y, 6A가 놓여 모두 6개의 인버터가 들어 있습니다.' } },
    { name: '3Y', role: { zh: '第 3 路反相器的输出（引脚 6）：$3Y=(3A)^{\\prime}$；74HC04 的输入都在奇数脚、输出都在偶数脚。', en: 'Output of inverter 3 (pin 6): $3Y=(3A)^{\\prime}$; on the 74HC04 all inputs sit on odd pins and all outputs on even pins.', ja: 'インバータ 3 の出力（6 番ピン）：$3Y=(3A)^{\\prime}$。74HC04 では入力がすべて奇数ピン、出力がすべて偶数ピンに並びます。', ko: '인버터 3의 출력(6번 핀): $3Y=(3A)^{\\prime}$. 74HC04는 입력이 모두 홀수 핀, 출력이 모두 짝수 핀에 놓입니다.' } },
    { name: 'GND', role: { zh: '接地端（引脚 7）：0 V 参考点，必须与系统共地。', en: 'Ground (pin 7): the 0 V reference; must share ground with the rest of the system.', ja: 'グランド（7 番ピン）：0 V の基準で、システム全体と共通接地する必要があります。', ko: '접지(7번 핀): 0 V 기준이며 시스템 전체와 공통 접지해야 합니다.' } },
    { name: 'VCC', role: { zh: '正电源端（引脚 14）：74HC 系列 2–6 V（典型 5 V）；旁边常并 0.1 µF 去耦电容到地。', en: 'Positive supply (pin 14): 2–6 V for 74HC (5 V typical); bypass it to ground with a 0.1 µF decoupling capacitor nearby.', ja: '正電源（14 番ピン）：74HC は 2〜6 V（典型 5 V）。近くに 0.1 µF のデカップリングコンデンサをグランドへ入れます。', ko: '양의 전원(14번 핀): 74HC는 2~6 V(보통 5 V)이며 근처에 0.1 µF 디커플링 커패시터를 접지로 달아 줍니다.' } },
  ],
  specs: [
    { label: { zh: '电源电压 VDD', en: 'Supply voltage VDD', ja: '電源電圧 VDD', ko: '전원 전압 VDD' }, value: { zh: '74HC：2–6 V（典型 5 V）；74HCT：4.5–5.5 V', en: '74HC: 2–6 V (5 V typical); 74HCT: 4.5–5.5 V', ja: '74HC：2〜6 V（典型 5 V）、74HCT：4.5〜5.5 V', ko: '74HC: 2~6 V(보통 5 V), 74HCT: 4.5~5.5 V' } },
    { label: { zh: '逻辑电平（VDD = 5 V）', en: 'Logic levels (VDD = 5 V)', ja: '論理レベル（VDD = 5 V）', ko: '논리 레벨(VDD = 5 V)' }, value: { zh: 'VIH(min)=3.5 V，VIL(max)=1.5 V；VOH(min)≈4.9 V，VOL(max)≈0.1 V（轻载）', en: 'VIH(min)=3.5 V, VIL(max)=1.5 V; VOH(min)≈4.9 V, VOL(max)≈0.1 V (light load)', ja: 'VIH(min)=3.5 V、VIL(max)=1.5 V、VOH(min)≈4.9 V、VOL(max)≈0.1 V（軽負荷）', ko: 'VIH(min)=3.5 V, VIL(max)=1.5 V, VOH(min)≈4.9 V, VOL(max)≈0.1 V(경부하)' } },
    { label: { zh: '噪声容限', en: 'Noise margins', ja: 'ノイズ余裕度', ko: '잡음 여유' }, value: { zh: '高、低电平均约 1.4 V（74HC，5 V）', en: 'About 1.4 V for both HIGH and LOW (74HC at 5 V)', ja: 'HIGH・LOW ともに約 1.4 V（74HC、5 V）', ko: 'HIGH와 LOW 모두 약 1.4 V(74HC, 5 V)' } },
    { label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延時間 tpd', ko: '전파 지연 tpd' }, value: { zh: '约 6 ns（74HC04，5 V、CL = 15 pF）；电源电压越低、负载电容越大则越慢', en: 'About 6 ns (74HC04 at 5 V, CL = 15 pF); slower at lower supply voltage or larger load capacitance', ja: '約 6 ns（74HC04、5 V、CL = 15 pF）。電源電圧が低いほど、負荷容量が大きいほど遅くなります', ko: '약 6 ns(74HC04, 5 V, CL = 15 pF). 전원 전압이 낮거나 부하 커패시턴스가 클수록 느려집니다' } },
    { label: { zh: '静态与动态功耗', en: 'Static and dynamic power', ja: '静的電力と動的電力', ko: '정적 전력과 동적 전력' }, value: { zh: '静态电流 µA 级、静态功耗近零；动态功耗约 $C_{PD}V_{DD}^2f$，CPD ≈ 21 pF', en: 'Static current in the µA range, so static power is nearly zero; dynamic power about $C_{PD}V_{DD}^2f$ with CPD ≈ 21 pF', ja: '静的電流は µA 程度で静的電力はほぼゼロ。動的電力は約 $C_{PD}V_{DD}^2f$、CPD ≈ 21 pF', ko: '정적 전류는 µA 수준이라 정적 전력이 거의 0이고, 동적 전력은 약 $C_{PD}V_{DD}^2f$, CPD ≈ 21 pF입니다' } },
    { label: { zh: '输出驱动与扇出', en: 'Output drive and fan-out', ja: '出力駆動とファンアウト', ko: '출력 구동과 팬아웃' }, value: { zh: '额定 ±4 mA（4.5 V）；直流可带大量 CMOS 输入，实际扇出受每门几 pF 的输入电容与速度限制', en: '±4 mA rated (4.5 V); DC fan-out is huge, but practical fan-out is limited by a few pF of input capacitance per gate and by speed', ja: '定格 ±4 mA（4.5 V）。直流ファンアウトは非常に大きいものの、実際は 1 ゲート数 pF の入力容量と速度で制限されます', ko: '정격 ±4 mA(4.5 V). 직류 팬아웃은 매우 크지만 실제로는 게이트당 몇 pF의 입력 커패시턴스와 속도에 제한됩니다' } },
  ],
  formulas: [
    { title: { zh: '非门逻辑式与双重取反', en: 'NOT relation and double negation', ja: 'NOT の論理式と二重反転', ko: 'NOT 논리식과 이중 반전' }, tex: String.raw`L = A^{\prime} \qquad (A^{\prime})^{\prime} = A`, note: { zh: '单个反相器取反；两个级联恢复原逻辑，成为同相缓冲器。', en: 'One inverter negates; two in cascade restore the original logic and form a non-inverting buffer.', ja: '1 個のインバータで反転し、2 個直列にすると元の論理に戻り非反転バッファになります。', ko: '인버터 하나는 반전하고, 두 개를 직렬로 이으면 원래 논리로 돌아가 비반전 버퍼가 됩니다.' } },
    { title: { zh: 'CMOS 动态功耗', en: 'CMOS dynamic power', ja: 'CMOS の動的電力', ko: 'CMOS 동적 전력' }, tex: String.raw`P_{\mathrm{dyn}} \approx C_{PD}\,V_{DD}^{2}\,f`, note: { zh: '静态功耗近零；主要功耗来自翻转时给负载电容充放电，频率越高越大。CPD 为功耗电容（74HC04 约 21 pF）。', en: 'Static power is nearly zero; real power comes from charging and recharging load capacitance, scaling with frequency. CPD is the power-dissipation capacitance (about 21 pF for the 74HC04).', ja: '静的電力はほぼゼロで、実際の電力は切り替え時に負荷容量を充放電する分が主で、周波数に比例します。CPD は消費電力容量（74HC04 で約 21 pF）です。', ko: '정적 전력은 거의 0이고, 실제 전력은 전환할 때 부하 커패시턴스를 충방전하는 몫이 주이며 주파수에 비례합니다. CPD는 전력 소비 커패시턴스(74HC04 약 21 pF)입니다.' } },
    { title: { zh: 'RC 充电到阈值的时间', en: 'RC charging time to a threshold', ja: 'しきい値までの RC 充電時間', ko: '문턱값까지의 RC 충전 시간' }, tex: String.raw`t = RC\ln\frac{v(\infty)-v(0^{+})}{v(\infty)-v(t)}`, note: { zh: '从 0 充向 VDD、充到门阈值 VTH 时 $t=RC\\ln\\frac{V_{DD}}{V_{DD}-V_{TH}}$；VTH = 0.4VDD 时约为 0.511RC。', en: 'Charging from 0 toward VDD up to gate threshold VTH gives $t=RC\\ln\\frac{V_{DD}}{V_{DD}-V_{TH}}$; with VTH = 0.4VDD this is about 0.511RC.', ja: '0 から VDD へ充電してゲートしきい値 VTH に達する時間は $t=RC\\ln\\frac{V_{DD}}{V_{DD}-V_{TH}}$。VTH = 0.4VDD なら約 0.511RC です。', ko: '0에서 VDD를 향해 충전해 게이트 문턱값 VTH에 이르는 시간은 $t=RC\\ln\\frac{V_{DD}}{V_{DD}-V_{TH}}$이며, VTH = 0.4VDD이면 약 0.511RC입니다.' } },
    { title: { zh: '噪声容限', en: 'Noise margins', ja: 'ノイズ余裕度', ko: '잡음 여유' }, tex: String.raw`NM_H = V_{OH(min)} - V_{IH(min)} \qquad NM_L = V_{IL(max)} - V_{OL(max)}`, note: { zh: '74HC 在 5 V 时约为 4.9−3.5=1.4 V 与 1.5−0.1=1.4 V；容限越大，抗干扰能力越强。', en: 'For 74HC at 5 V this is about 4.9−3.5=1.4 V and 1.5−0.1=1.4 V; larger margins mean stronger noise immunity.', ja: '74HC の 5 V では約 4.9−3.5=1.4 V と 1.5−0.1=1.4 V。大きいほど外来ノイズに強くなります。', ko: '74HC의 5 V에서 약 4.9−3.5=1.4 V와 1.5−0.1=1.4 V입니다. 클수록 잡음에 강합니다.' } },
  ],
  applications: [
    { title: { zh: '极性转换与低有效信号', en: 'Polarity conversion for active-low signals', ja: '極性変換とアクティブ LOW 信号', ko: '극성 변환과 액티브 LOW 신호' }, text: { zh: '传感器输出是高有效，而微控制器外设要求低有效的片选或使能时，串一个反相器即可。74HC04 也常把高有效复位按键变成低有效复位信号，或反过来驱动低电平点亮的 LED。', en: 'When a sensor output is active-high but a microcontroller peripheral needs an active-low chip select or enable, one inverter bridges the mismatch. The 74HC04 likewise turns an active-high reset button into an active-low reset, or drives a low-active LED.', ja: 'センサー出力がアクティブ HIGH なのに、マイコンの周辺回路がアクティブ LOW のチップセレクトやイネーブルを要求する場合、インバータ 1 個で極性を合わせられます。74HC04 はアクティブ HIGH のリセットボタンをアクティブ LOW のリセットに変えたり、LOW で点灯する LED を駆動したりするのにも使われます。', ko: '센서 출력은 액티브 HIGH인데 마이크로컨트롤러 주변 장치가 액티브 LOW 칩 선택이나 인에이블을 요구하면 인버터 하나로 극성을 맞출 수 있습니다. 74HC04는 액티브 HIGH 리셋 버튼을 액티브 LOW 리셋으로 바꾸거나 LOW에서 켜지는 LED를 구동할 때도 쓰입니다.' } },
    { title: { zh: '同相缓冲与时钟反相', en: 'Non-inverting buffering and clock inversion', ja: '非反転バッファとクロック反転', ko: '비반전 버퍼와 클록 반전' }, text: { zh: '两个反相器级联可增强驱动并保持逻辑同相；单个反相器可把时钟反相，或作为皮尔斯晶体振荡器的反相放大级（专用无缓冲型 74HCU04 更合适）。', en: 'Two cascaded inverters strengthen drive while keeping the logic non-inverted; a single inverter produces an inverted clock or acts as the inverting amplifier of a Pierce crystal oscillator (the unbuffered 74HCU04 is the dedicated part for that job).', ja: '2 段直列のインバータは論理を反転させずに駆動力を高めます。1 個のインバータはクロック反転や、ピアース水晶発振器の反転増幅段として使えます（その用途には無バッファ型 74HCU04 が適しています）。', ko: '인버터 두 개를 직렬로 이으면 논리를 반전시키지 않으면서 구동력을 높입니다. 인버터 하나는 클록을 반전하거나 피어스 수정 발진기의 반전 증폭단으로 쓰입니다(이 용도에는 무버퍼형 74HCU04가 적합합니다).' } },
    { title: { zh: 'RC 定时与上电复位', en: 'RC timing and power-on reset', ja: 'RC タイミングとパワーオンリセット', ko: 'RC 타이밍과 전원 투입 리셋' }, text: { zh: '反相器阈值约 VDD/2，与 RC 充电网络可组成上电复位、简单延时和脉冲展宽。真题算例：20 kΩ 与约 2 nF 充到 0.4VDD 约需 20 µs。', en: 'With a threshold near VDD/2, an inverter plus an RC charging network makes a power-on reset, a simple delay or a pulse stretcher. Exam example: 20 kΩ and about 2 nF reach 0.4VDD in roughly 20 µs.', ja: 'しきい値が VDD/2 付近なので、インバータと RC 充電回路でパワーオンリセットや簡単な遅延、パルス幅拡張を作れます。過去問例では 20 kΩ と約 2 nF で 0.4VDD まで約 20 µs かかります。', ko: '문턱값이 VDD/2 근처이므로 인버터와 RC 충전 회로로 전원 투입 리셋, 간단한 지연, 펄스 폭 확장을 만들 수 있습니다. 기출 예제에서는 20 kΩ과 약 2 nF가 0.4VDD까지 약 20 µs 걸립니다.' } },
    { title: { zh: '构成其他逻辑门', en: 'Building block for other gates', ja: '他の論理ゲートを構成する部品', ko: '다른 논리 게이트를 이루는 부품' }, text: { zh: 'NAND = AND + NOT，NOR = OR + NOT；传输门异或门用反相器产生 A′ 作为互补控制，SR 锁存器也常用两个反相器把低有效输入换成高有效。', en: 'NAND is AND plus NOT, and NOR is OR plus NOT; a transmission-gate XOR uses an inverter to make A′ for complementary control, and an SR latch can use two inverters to turn active-low inputs into active-high ones.', ja: 'NAND は AND＋NOT、NOR は OR＋NOT です。トランスミッションゲート型 XOR ではインバータで A′ を作り相補制御に使い、SR ラッチでも 2 個のインバータでアクティブ LOW 入力をアクティブ HIGH に変えることがあります。', ko: 'NAND는 AND + NOT, NOR는 OR + NOT입니다. 전송 게이트 XOR은 인버터로 A′를 만들어 상보 제어에 쓰고, SR 래치에서도 인버터 두 개로 액티브 LOW 입력을 액티브 HIGH로 바꾸곤 합니다.' } },
  ],
  pitfalls: [
    { title: { zh: '把未用的 CMOS 输入悬空', en: 'Leaving unused CMOS inputs floating', ja: '未使用の CMOS 入力を浮かせる', ko: '안 쓰는 CMOS 입력을 띄워 둔다' }, text: { zh: '74HC04 未用的 1A…6A 必须接 VDD 或 GND。悬空的栅极会感应电荷停在阈值附近，使上下两管同时微导通，功耗增大甚至自激振荡；未用的输出端则可以悬空。', en: 'Unused inputs 1A…6A of a 74HC04 must be tied to VDD or GND. A floating gate picks up charge and hovers near the threshold, turning both transistors partly on, which raises power and can even oscillate; unused outputs may be left open.', ja: '74HC04 の未使用入力 1A〜6A は VDD か GND に接続しなければなりません。浮いたゲートは電荷を拾ってしきい値付近に留まり、上下の素子が同時に少し導通して消費電力が増え、発振することもあります。未使用の出力は開放のままで構いません。', ko: '74HC04의 안 쓰는 입력 1A~6A는 반드시 VDD나 GND에 연결해야 합니다. 떠 있는 게이트는 전하를 받아 문턱값 근처에 머물며 위아래 소자를 동시에 살짝 도통시켜 전력이 커지고 발진할 수도 있습니다. 안 쓰는 출력은 열어 두어도 됩니다.' } },
    { title: { zh: '用普通反相器直接处理缓慢波形', en: 'Feeding slow waveforms to a plain inverter', ja: '通常のインバータに緩やかな波形を入れる', ko: '일반 인버터에 느린 파형을 그대로 넣는다' }, text: { zh: '74HC04 没有迟滞，输入在阈值附近停留时两管同时导通形成直通电流，输出还可能抖动。面对缓慢的 RC 波形或按键信号，实际工程应选 74HC14 施密特反相器（阈值不同，需重算定时）。', en: 'The 74HC04 has no hysteresis: while the input lingers near the threshold both devices conduct, drawing shoot-through current and possibly making the output chatter. For slow RC waveforms or button signals, real designs should use the 74HC14 Schmitt inverter (with different thresholds, so timing must be recalculated).', ja: '74HC04 にはヒステリシスがありません。入力がしきい値付近に留まると両素子が同時導通して貫通電流が流れ、出力がばたつくこともあります。緩やかな RC 波形やボタン信号には、実設計では 74HC14 シュミットインバータを使います（しきい値が異なるためタイミングは再計算が必要です）。', ko: '74HC04에는 히스테리시스가 없습니다. 입력이 문턱값 근처에 머물면 두 소자가 동시에 도통해 관통 전류가 흐르고 출력이 떨릴 수도 있습니다. 느린 RC 파형이나 버튼 신호에는 실제 설계에서 74HC14 슈미트 인버터를 쓰며, 문턱값이 다르므로 타이밍을 다시 계산해야 합니다.' } },
    { title: { zh: '把两个推挽输出直接并接', en: 'Tying two push-pull outputs together', ja: '2 つのプッシュプル出力を直接つなぐ', ko: '푸시풀 출력 두 개를 직접 묶는다' }, text: { zh: '74HC04 的上下两管都会主动导通。两个输出并接且逻辑相反时，会形成 VDD→输出→GND 的低阻通路，电流过大导致发热甚至损坏。需要“线与”请用 OD 门，需要总线请用三态门。', en: 'Both transistors of a 74HC04 output actively conduct. If two outputs are tied together and driven to opposite levels, a low-resistance VDD→output→GND path appears, and the excessive current can overheat or destroy the chip. Use open-drain gates for wired-AND and tri-state gates for buses.', ja: '74HC04 の出力は上下の素子がともに能動的に導通します。2 つの出力をつないで反対のレベルを駆動すると、VDD→出力→GND の低抵抗経路ができ、過大な電流で発熱や破損を起こします。ワイヤード AND にはオープンドレインゲート、バスにはスリーステートゲートを使います。', ko: '74HC04 출력은 위아래 소자가 모두 능동적으로 도통합니다. 두 출력을 묶어 서로 반대 레벨을 구동하면 VDD→출력→GND의 저저항 경로가 생겨 과도한 전류로 과열되거나 망가질 수 있습니다. 유선 AND에는 오픈 드레인 게이트를, 버스에는 3상태 게이트를 쓰세요.' } },
    { title: { zh: '忽略 74HC 与 3.3 V / TTL 的电平兼容', en: 'Ignoring 74HC compatibility with 3.3 V or TTL levels', ja: '74HC と 3.3 V／TTL のレベル互換を無視する', ko: '74HC와 3.3 V/TTL 레벨 호환을 무시한다' }, text: { zh: '5 V 供电的 74HC 要求输入高电平不低于 3.5 V，TTL 的 VOH(min)=2.4 V 或 3.3 V 逻辑高电平都不够，应改用 TTL 兼容阈值的 74HCT 或加电平转换。另外 74HC 输入电压不得超过 VDD+0.5 V。', en: 'A 74HC running at 5 V needs at least 3.5 V for a valid HIGH, so a TTL VOH(min) of 2.4 V or a 3.3 V logic HIGH is not enough; use 74HCT with TTL-compatible thresholds or add a level shifter. Also, a 74HC input must not exceed VDD+0.5 V.', ja: '5 V で動く 74HC は HIGH に 3.5 V 以上を要求するため、TTL の VOH(min)=2.4 V や 3.3 V の論理 HIGH では足りません。TTL 互換しきい値の 74HCT を使うか、レベル変換を入れます。また 74HC の入力電圧は VDD+0.5 V を超えてはいけません。', ko: '5 V로 동작하는 74HC는 HIGH에 3.5 V 이상이 필요하므로 TTL의 VOH(min)=2.4 V나 3.3 V 논리 HIGH로는 부족합니다. TTL 호환 문턱값을 가진 74HCT를 쓰거나 레벨 변환기를 넣어야 합니다. 또한 74HC 입력 전압은 VDD+0.5 V를 넘으면 안 됩니다.' } },
  ],
  examTips: {
    zh: [
      '逻辑式 $L=A^{\\prime}$；74HC04 内含 6 个独立反相器，14 脚 VCC、7 脚 GND，输入在奇数脚 1/3/5/9/11/13，输出在偶数脚 2/4/6/8/10/12。',
      'CMOS 反相器：TP 上拉、TN 下拉；A=0 时 TP 通、A=1 时 TN 通，稳态总有一管截止，静态功耗几乎为零；VDD 需大于 $V_{TN}+|V_{TP}|$。',
      '对称设计的翻转阈值约为 $V_{DD}/2$；74HC 在 5 V 时噪声容限约 1.4 V。CMOS 多余输入必须接高或低，禁止悬空。',
      'RC 定时：$t=RC\\ln\\frac{v(\\infty)-v(0^+)}{v(\\infty)-v(t)}$；VTH = 0.4VDD 时 $t\\approx0.511RC$，20 kΩ、20 µs 对应 C≈2 nF。',
    ],
    en: [
      'Logic $L=A^{\\prime}$; the 74HC04 holds six independent inverters, with VCC on pin 14 and GND on pin 7; inputs sit on odd pins 1/3/5/9/11/13 and outputs on even pins 2/4/6/8/10/12.',
      'CMOS inverter: TP pulls up, TN pulls down; A=0 turns TP on and A=1 turns TN on, so one device is always off in steady state and static power is nearly zero. VDD must exceed $V_{TN}+|V_{TP}|$.',
      'A symmetric inverter switches near $V_{DD}/2$; 74HC noise margins at 5 V are about 1.4 V. Every unused CMOS input must be tied high or low, never left floating.',
      'RC timing: $t=RC\\ln\\frac{v(\\infty)-v(0^+)}{v(\\infty)-v(t)}$; with VTH = 0.4VDD, $t\\approx0.511RC$, so 20 kΩ and 20 µs give C≈2 nF.',
    ],
    ja: [
      '論理式は $L=A^{\\prime}$。74HC04 は独立したインバータを 6 個内蔵し、14 番ピンが VCC、7 番ピンが GND。入力は奇数ピン 1/3/5/9/11/13、出力は偶数ピン 2/4/6/8/10/12 です。',
      'CMOS インバータは TP がプルアップ、TN がプルダウン。A=0 で TP 導通、A=1 で TN 導通となり、定常状態では必ず一方が遮断するので静的電力はほぼゼロです。$V_{DD}>V_{TN}+|V_{TP}|$ が必要です。',
      '対称設計の切り替わりしきい値は約 $V_{DD}/2$。74HC の 5 V におけるノイズ余裕度は約 1.4 V です。CMOS の未使用入力は HIGH か LOW に固定し、浮かせてはいけません。',
      'RC タイミング：$t=RC\\ln\\frac{v(\\infty)-v(0^+)}{v(\\infty)-v(t)}$。VTH = 0.4VDD なら $t\\approx0.511RC$ で、20 kΩ・20 µs から C≈2 nF が求まります。',
    ],
    ko: [
      '논리식은 $L=A^{\\prime}$입니다. 74HC04에는 독립된 인버터 6개가 들어 있고 14번 핀이 VCC, 7번 핀이 GND입니다. 입력은 홀수 핀 1/3/5/9/11/13, 출력은 짝수 핀 2/4/6/8/10/12입니다.',
      'CMOS 인버터는 TP가 풀업, TN이 풀다운입니다. A=0이면 TP 도통, A=1이면 TN 도통이라 정상 상태에서 한 소자는 항상 차단되어 정적 전력이 거의 0입니다. $V_{DD}>V_{TN}+|V_{TP}|$가 필요합니다.',
      '대칭 설계의 전환 문턱값은 약 $V_{DD}/2$이고, 74HC의 5 V 잡음 여유는 약 1.4 V입니다. CMOS의 안 쓰는 입력은 HIGH나 LOW에 고정해야 하며 띄워 두면 안 됩니다.',
      'RC 타이밍: $t=RC\\ln\\frac{v(\\infty)-v(0^+)}{v(\\infty)-v(t)}$입니다. VTH = 0.4VDD이면 $t\\approx0.511RC$이고, 20 kΩ·20 µs이면 C≈2 nF입니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '74HC04 由 5 V 供电，某路反相器输入 A = 0 V。输出端大约是？', en: 'A 74HC04 runs from 5 V and one inverter has input A = 0 V. Its output is approximately:', ja: '74HC04 を 5 V で動かし、あるインバータの入力 A = 0 V のとき、出力はおよそいくら？', ko: '74HC04를 5 V로 동작시키고 어떤 인버터의 입력 A = 0 V일 때 출력은 약 얼마일까요?' },
      options: {
        zh: ['0 V（低电平）', '约 5 V（高电平）', '高阻态 Z', '−5 V'],
        en: ['0 V (LOW)', 'about 5 V (HIGH)', 'High-impedance Z', '−5 V'],
        ja: ['0 V（LOW）', '約 5 V（HIGH）', 'ハイインピーダンス Z', '−5 V'],
        ko: ['0 V(LOW)', '약 5 V(HIGH)', '고임피던스 Z', '−5 V'],
      },
      answer: 1,
      explain: {
        zh: 'A = 0 V 时 NMOS 截止、PMOS 导通，输出被上拉到 VDD ≈ 5 V。0 V 是 A = 1 时的输出；高阻态属于三态门；输出只能落在 0～VDD 之间，不会出现 −5 V。',
        en: 'With A = 0 V the NMOS is off and the PMOS is on, so the output is pulled up to VDD ≈ 5 V. 0 V would be the result for A = 1; high impedance belongs to a tri-state gate; the output can only swing between 0 and VDD, so −5 V is impossible.',
        ja: 'A = 0 V では NMOS が遮断し PMOS が導通するため、出力は VDD ≈ 5 V に引き上げられます。0 V は A = 1 のときの出力です。ハイインピーダンスはスリーステートゲートの概念で、出力は 0〜VDD の範囲しか振れないので −5 V にはなりません。',
        ko: 'A = 0 V이면 NMOS는 차단되고 PMOS가 도통해 출력이 VDD ≈ 5 V로 올라갑니다. 0 V는 A = 1일 때의 출력이고, 고임피던스는 3상태 게이트의 개념이며, 출력은 0~VDD 범위만 움직이므로 −5 V는 나올 수 없습니다.',
      },
    },
    {
      question: { zh: '关于 CMOS 反相器的静态功耗，下列说法正确的是？', en: 'Which statement about the static power of a CMOS inverter is correct?', ja: 'CMOS インバータの静的電力について正しいものはどれ？', ko: 'CMOS 인버터의 정적 전력에 대한 설명으로 옳은 것은?' },
      options: {
        zh: ['两管在稳态时同时导通，所以静态功耗很大', '静态功耗随输入高电平成比例增大', '静态功耗与电源电压无关', '稳态时总有一管截止，静态电流只有漏电流量级，静态功耗几乎为零'],
        en: ['Both transistors conduct in steady state, so static power is large', 'Static power rises in proportion to the input high voltage', 'Static power does not depend on the supply voltage', 'One transistor is always off in steady state; only leakage flows, so static power is nearly zero'],
        ja: ['定常状態で両素子が同時に導通するため、静的電力は大きい', '静的電力は入力 HIGH 電圧に比例して増える', '静的電力は電源電圧に依存しない', '定常状態では必ず一方が遮断し、流れるのは漏れ電流程度なので静的電力はほぼゼロ'],
        ko: ['정상 상태에서 두 소자가 동시에 도통하므로 정적 전력이 크다', '정적 전력은 입력 HIGH 전압에 비례해 커진다', '정적 전력은 전원 전압과 무관하다', '정상 상태에서 한 소자는 항상 차단되고 누설 전류만 흐르므로 정적 전력이 거의 0이다'],
      },
      answer: 3,
      explain: {
        zh: 'A = 0 时 TP 通/TN 断，A = 1 时 TN 通/TP 断，电源到地没有直流通路，静态电流仅为漏电流（µA 级以下）。两管同时导通只发生在翻转瞬间；CMOS 的主要功耗是给负载电容充放电的动态功耗 $C_{PD}V_{DD}^2f$。',
        en: 'At A = 0, TP is on and TN is off; at A = 1, TN is on and TP is off. There is no DC path from supply to ground, so only leakage (below the µA range) flows. Both devices conduct only briefly during a transition, and the dominant CMOS power is the dynamic power $C_{PD}V_{DD}^2f$ used to charge and discharge load capacitance.',
        ja: 'A = 0 では TP が導通して TN が遮断、A = 1 では TN が導通して TP が遮断となり、電源からグランドへの直流経路はありません。流れるのは漏れ電流（µA 以下）だけです。両素子が同時に導通するのは遷移の瞬間だけで、CMOS の主な電力は負荷容量を充放電する動的電力 $C_{PD}V_{DD}^2f$ です。',
        ko: 'A = 0이면 TP가 도통하고 TN이 차단되며, A = 1이면 TN이 도통하고 TP가 차단되어 전원에서 접지로 가는 직류 경로가 없습니다. 흐르는 것은 누설 전류(µA 이하)뿐입니다. 두 소자가 동시에 도통하는 것은 전환 순간뿐이고, CMOS의 주된 전력은 부하 커패시턴스를 충방전하는 동적 전력 $C_{PD}V_{DD}^2f$입니다.',
      },
    },
    {
      question: { zh: '标准 74HC04（14 脚 DIP）的电源端与接地端分别是哪些引脚？', en: 'On a standard 14-pin 74HC04, which pins are the supply and ground?', ja: '標準的な 14 ピン 74HC04 の電源ピンとグランドピンはどれ？', ko: '표준 14핀 74HC04의 전원 핀과 접지 핀은 각각 몇 번일까요?' },
      options: {
        zh: ['1 脚与 2 脚', '7 脚与 14 脚', '14 脚与 7 脚', '14 脚与 8 脚'],
        en: ['Pins 1 and 2', 'Pins 7 and 14', 'Pins 14 and 7', 'Pins 14 and 8'],
        ja: ['1 番ピンと 2 番ピン', '7 番ピンと 14 番ピン', '14 番ピンと 7 番ピン', '14 番ピンと 8 番ピン'],
        ko: ['1번과 2번 핀', '7번과 14번 핀', '14번과 7번 핀', '14번과 8번 핀'],
      },
      answer: 2,
      explain: {
        zh: '74HC04：14 脚为 VCC、7 脚为 GND。1 脚是 1A（输入）、2 脚是 1Y（输出），8 脚是 4Y。俯视且缺口朝上时，14 脚在右上角、7 脚在左下角，这是 74 系列 14 脚芯片的常见惯例。',
        en: 'On the 74HC04, pin 14 is VCC and pin 7 is GND. Pin 1 is 1A (input), pin 2 is 1Y (output) and pin 8 is 4Y. With the notch up in top view, pin 14 is top-right and pin 7 is bottom-left — the usual convention for 14-pin 74-series parts.',
        ja: '74HC04 は 14 番ピンが VCC、7 番ピンが GND です。1 番ピンが 1A（入力）、2 番ピンが 1Y（出力）、8 番ピンが 4Y です。上面から見てノッチを上にすると 14 番ピンが右上、7 番ピンが左下で、14 ピンの 74 シリーズ IC の一般的な配置です。',
        ko: '74HC04는 14번 핀이 VCC, 7번 핀이 GND입니다. 1번 핀은 1A(입력), 2번 핀은 1Y(출력), 8번 핀은 4Y입니다. 위에서 볼 때 노치를 위로 두면 14번 핀이 오른쪽 위, 7번 핀이 왼쪽 아래에 오는 것이 14핀 74 시리즈 IC의 일반적인 배열입니다.',
      },
    },
  ],
  related: ['and-gate', 'nand-gate', 'nor-gate', 'xor-gate', 'schmitt-trigger'],
  lab: { engine: 'logic-gate', config: { gate: 'not' } },
  model3d: { kind: 'dip', label: '74HC04', pins: 14, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第3章 逻辑门电路（3.2 基本CMOS逻辑门电路）',
    '数字电子技术 · 第3章 逻辑门电路（3.3 CMOS 逻辑门电路的不同输出结构及参数）',
    '核心讲义 · 数电 二、逻辑门电路：CMOS、TTL 与接口',
    '核心讲义 · 数电 2022–2023 第4B题（CMOS门RC单稳/延时脉宽）',
  ],
};

export default notGate;
