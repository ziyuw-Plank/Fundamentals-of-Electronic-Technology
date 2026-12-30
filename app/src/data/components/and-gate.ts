import type { ComponentDoc } from '../../types';

const andGate: ComponentDoc = {
  id: 'and-gate',
  course: 'digital',
  category: 'logic',
  chapter: 'digital-3',
  order: 18,
  level: 'beginner',
  name: { zh: '与门（逻辑乘）', en: 'AND Gate (Logical Product)', ja: 'ANDゲート（論理積）', ko: 'AND 게이트(논리곱)' },
  alias: { zh: '与门 / AND / 74HC08 / 7408', en: 'AND gate / 74HC08 / 7408', ja: 'ANDゲート / 74HC08 / 7408', ko: 'AND 게이트 / 74HC08 / 7408' },
  symbol: 'and-gate',
  tagline: {
    zh: '所有条件同时满足，输出才为 1：它是数字系统里“一票否决”的与逻辑，也是让信号按条件放行的闸门。',
    en: 'All conditions must be met before the output goes to 1: the all-or-nothing gate that lets a signal through only when every condition is satisfied.',
    ja: 'すべての条件がそろったときだけ出力が 1 になる、「一つでも欠ければ不成立」の論理積。信号を条件付きで通すゲートです。',
    ko: '모든 조건이 동시에 만족되어야 출력이 1이 되는, 하나라도 빠지면 불성립인 논리곱입니다. 조건이 맞을 때만 신호를 통과시키는 문이기도 합니다.',
  },
  analogy: {
    zh: '把与门想成一盏由两个串联开关控制的灯：电源、开关 A、开关 B 和灯泡排成一条路。只按下 A（B 断开）时电路仍然断着，灯不亮；只按下 B 也一样；必须两只开关同时闭合，电流才能一路走通，灯才亮（输出 1）。任何一个开关断开都相当于“一票否决”，所以与门检查的是“一个都不能少”。',
    en: 'Picture a lamp fed through two switches wired in series: supply, switch A, switch B and the lamp form a single path. Closing only A leaves the circuit broken at B, so the lamp stays dark; closing only B does nothing either. Only when both switches are closed at the same time can current travel all the way and light the lamp (output 1). A single open switch vetoes everything — an AND gate checks that nothing is missing.',
    ja: '2 つのスイッチを直列につないだ照明を想像してください。電源・スイッチ A・スイッチ B・ランプが 1 本の道につながっています。A だけを入れても B が開いていれば回路は途切れたままで、ランプは点きません。B だけでも同じです。両方のスイッチを同時に閉じたときだけ電流が最後まで流れ、ランプが点きます（出力 1）。1 つでも開いていれば不成立になるので、AND ゲートは「1 つも欠けてはいけない」ことを確かめるゲートです。',
    ko: '두 스위치를 직렬로 연결한 전등을 떠올려 보세요. 전원, 스위치 A, 스위치 B, 전구가 하나의 길로 이어져 있습니다. A만 닫아도 B가 열려 있으면 회로는 끊어진 채라 전구가 켜지지 않고, B만 닫아도 마찬가지입니다. 두 스위치를 동시에 닫았을 때만 전류가 끝까지 흘러 전구가 켜집니다(출력 1). 스위치 하나만 열려도 거부권이 행사되므로, AND 게이트는 ‘하나도 빠져서는 안 된다’는 조건을 확인하는 문입니다.',
  },
  overview: {
    zh: '与门（AND）是最基本的二输入逻辑门之一，逻辑表达式为 $L = A \\cdot B$（常简写为 $AB$）：只有当 A、B 同时为 1 时输出才是 1，其余三种组合输出均为 0。它解决的是“所有条件都满足才动作”的判断问题——安全联锁、地址译码、片选、时钟放行、位屏蔽和半加器的进位都靠它。实验中常用的 74HC08 在一个 14 脚封装里集成 4 个独立的二输入与门；由于 CMOS 门天生反相，每个与门内部其实是“4 只管子组成的与非核心 + 2 只管子组成的反相器”，共 6 只 MOS 管。最需要记住的实操规则是：与门多余不用的输入必须接高电平（VDD）而不能接地或悬空，否则输出会被锁死在 0 或受干扰误翻转。',
    en: 'The AND gate is one of the most basic two-input logic gates, written $L = A \\cdot B$ (usually shortened to $AB$): the output is 1 only when A and B are both 1, and 0 for the other three combinations. It answers the “act only when every condition is satisfied” question — safety interlocks, address decoding, chip selects, clock gating, bit masking and the carry of a half adder all rely on it. The 74HC08 used in labs packs four independent 2-input AND gates into a 14-pin package. Because a static CMOS stage is naturally inverting, each AND gate is really a 4-transistor NAND core followed by a 2-transistor inverter, six MOS transistors in total. The practical rule to remember: unused inputs of an AND gate must be tied HIGH (VDD), never LOW and never left floating, or the output will be locked at 0 or flip erratically.',
    ja: 'AND ゲートは最も基本的な 2 入力論理ゲートの一つで、論理式は $L = A \\cdot B$（通常 $AB$ と略記）です。A と B がともに 1 のときだけ出力が 1 になり、残り 3 通りの組み合わせでは 0 になります。「すべての条件が満たされたときだけ動作する」という判定を担い、安全インターロック、アドレスデコード、チップセレクト、クロックのゲーティング、ビットマスク、半加算器の桁上げなどに使われます。実験でよく使う 74HC08 は、14 ピンパッケージに独立した 2 入力 AND を 4 個内蔵しています。CMOS の静的ゲートは本質的に反転型なので、AND 1 個の内部は「トランジスタ 4 個の NAND コア＋トランジスタ 2 個のインバータ」で、合計 6 個の MOS 素子です。実用上の要点は、AND の未使用入力を使わないときは必ず HIGH（VDD）に接続することです。LOW にすると出力が 0 に固定され、浮かせると誤動作します。',
    ko: 'AND 게이트는 가장 기본적인 2입력 논리 게이트 중 하나이며 논리식은 $L = A \\cdot B$(보통 $AB$로 줄여 씀)입니다. A와 B가 모두 1일 때만 출력이 1이고 나머지 세 조합에서는 0입니다. “모든 조건이 충족될 때만 동작한다”는 판단을 담당하여 안전 인터록, 주소 디코딩, 칩 선택, 클록 게이팅, 비트 마스킹, 반가산기의 자리올림 등에 쓰입니다. 실험에서 흔히 쓰는 74HC08은 14핀 패키지에 독립된 2입력 AND 게이트 4개를 담고 있습니다. 정적 CMOS 단은 본질적으로 반전형이므로 AND 하나의 내부는 “트랜지스터 4개짜리 NAND 핵심부 + 트랜지스터 2개짜리 인버터”로, 모두 6개의 MOS 소자입니다. 실무에서 꼭 기억할 규칙은 AND 게이트의 안 쓰는 입력을 반드시 HIGH(VDD)에 연결해야 한다는 점입니다. LOW에 묶으면 출력이 0으로 고정되고, 띄워 두면 잘못 동작합니다.',
  },
  principle: [
    {
      title: { zh: '① 定义、真值表与符号：全 1 才出 1', en: '① Definition, truth table and symbols: all ones give one', ja: '① 定義・真理値表・記号：すべて 1 のときだけ 1', ko: '① 정의, 진리표, 기호: 모두 1일 때만 1' },
      text: {
        zh: '与门实现逻辑乘 $L = A \\cdot B$。二输入真值表只有四行：$A=0,B=0 \\to L=0$；$A=0,B=1 \\to L=0$；$A=1,B=0 \\to L=0$；$A=1,B=1 \\to L=1$。它满足几条常用恒等式：$A \\cdot 0 = 0$（有一个 0 就封锁输出）、$A \\cdot 1 = A$（与 1 相与相当于放行）、$A \\cdot A = A$、$A \\cdot A^{\\prime} = 0$。传统特有形符号是一个左侧平直、右侧半圆的“D”形；国标/IEC 矩形符号在框内写限定符号“&”，两者都不带输出反相泡——一旦在输出端加上小圆圈，它就变成与非门。',
        en: 'An AND gate computes the logical product $L = A \\cdot B$. Its two-input truth table has just four rows: $A=0,B=0 \\to L=0$; $A=0,B=1 \\to L=0$; $A=1,B=0 \\to L=0$; $A=1,B=1 \\to L=1$. It obeys several handy identities: $A \\cdot 0 = 0$ (one zero blocks the output), $A \\cdot 1 = A$ (AND with 1 lets the signal through), $A \\cdot A = A$, and $A \\cdot A^{\\prime} = 0$. The distinctive-shape symbol is a D-shape with a flat input side and a rounded output side; the GB/IEC rectangular symbol puts the qualifying symbol “&” inside the box. Neither has an inversion bubble at the output — add that little circle and the gate becomes a NAND.',
        ja: 'AND ゲートは論理積 $L = A \\cdot B$ を計算します。2 入力の真理値表は 4 行だけです。$A=0,B=0 \\to L=0$、$A=0,B=1 \\to L=0$、$A=1,B=0 \\to L=0$、$A=1,B=1 \\to L=1$。よく使う恒等式は $A \\cdot 0 = 0$（0 が一つあれば出力を遮断）、$A \\cdot 1 = A$（1 との論理積は信号を通す）、$A \\cdot A = A$、$A \\cdot A^{\\prime} = 0$ です。特有形記号は入力側が平らで出力側が半円の D 形、GB/IEC の矩形記号は枠の中に限定記号「&」を書きます。どちらも出力に反転バブルは付きません。この小さな丸を付けると NAND になります。',
        ko: 'AND 게이트는 논리곱 $L = A \\cdot B$를 계산합니다. 2입력 진리표는 네 줄뿐입니다. $A=0,B=0 \\to L=0$; $A=0,B=1 \\to L=0$; $A=1,B=0 \\to L=0$; $A=1,B=1 \\to L=1$. 자주 쓰는 항등식은 $A \\cdot 0 = 0$(0이 하나라도 있으면 출력 차단), $A \\cdot 1 = A$(1과의 논리곱은 신호를 통과), $A \\cdot A = A$, $A \\cdot A^{\\prime} = 0$입니다. 고유 모양 기호는 입력 쪽이 평평하고 출력 쪽이 반원인 D자 모양이며, GB/IEC 사각 기호는 상자 안에 한정 기호 “&”를 씁니다. 둘 다 출력에 반전 버블이 없습니다. 이 작은 동그라미를 붙이면 NAND가 됩니다.',
      },
    },
    {
      title: { zh: '② 串联开关直觉：为什么“一个都不能少”', en: '② Series-switch intuition: why every condition counts', ja: '② 直列スイッチの直感：なぜ 1 つも欠けてはいけないのか', ko: '② 직렬 스위치 직관: 왜 하나도 빠지면 안 되는가' },
      text: {
        zh: '把高电平 1 想成“开关闭合、5 V 加在灯泡上”，低电平 0 想成“开关断开”。与门就像两个串联的开关：A 和 B 都闭合时电流才有完整通路，输出为高（约 5 V）；只要有一个断开，通路就断了，输出被下拉到低（约 0 V）。例如 A 接 5 V、B 接 0 V 时，虽然 A 是 1，B 这一关没过，输出仍是 0 V；只有 A、B 都接 5 V，输出才是 5 V。这种“串联 = 与、并联 = 或”的对偶关系会一直用到后面对或门、与非门的理解中。',
        en: 'Think of logic 1 as “switch closed, 5 V applied to the lamp” and logic 0 as “switch open.” An AND gate behaves like two switches in series: only when A and B are both closed is there a complete path, giving a HIGH output (about 5 V); if either one opens, the path breaks and the output is pulled LOW (about 0 V). For example, with A at 5 V and B at 0 V, A is 1 but B fails its condition, so the output is still 0 V; only when both A and B are at 5 V does the output reach 5 V. This duality — series for AND, parallel for OR — keeps paying off when you meet OR and NAND gates later.',
        ja: '論理 1 を「スイッチが閉じて 5 V がランプにかかる」、論理 0 を「スイッチが開いている」と考えます。AND ゲートは 2 つのスイッチを直列にしたものと同じです。A と B がともに閉じたときだけ電流の通り道が完成し、出力は HIGH（約 5 V）になります。どちらかが開けば道が切れ、出力は LOW（約 0 V）に引き下げられます。たとえば A が 5 V、B が 0 V のとき、A は 1 でも B の条件を満たさないので出力は 0 V のままです。A、B がともに 5 V のときだけ出力が 5 V になります。この「直列＝AND、並列＝OR」の双対関係は、後で OR ゲートや NAND ゲートを理解するときにも役立ちます。',
        ko: '논리 1을 “스위치가 닫혀 5 V가 전구에 걸림”, 논리 0을 “스위치가 열림”이라고 생각해 보세요. AND 게이트는 스위치 두 개를 직렬로 놓은 것과 같습니다. A와 B가 모두 닫혀야 전류가 지나갈 길이 완성되어 출력이 HIGH(약 5 V)가 됩니다. 둘 중 하나라도 열리면 길이 끊어져 출력은 LOW(약 0 V)로 내려갑니다. 예를 들어 A가 5 V, B가 0 V이면 A는 1이지만 B 조건을 만족하지 못해 출력은 0 V 그대로입니다. A, B가 모두 5 V일 때만 출력이 5 V가 됩니다. 이 “직렬 = AND, 병렬 = OR”의 쌍대 관계는 나중에 OR 게이트와 NAND 게이트를 이해할 때도 계속 유용합니다.',
      },
    },
    {
      title: { zh: '③ CMOS 内部：与非核心 + 反相器 = 6 只 MOS 管', en: '③ Inside CMOS: a NAND core plus an inverter = six MOS transistors', ja: '③ CMOS の内部：NAND コア＋インバータ＝6 個の MOS 素子', ko: '③ CMOS 내부: NAND 핵심부 + 인버터 = MOS 소자 6개' },
      text: {
        zh: '为什么二输入与门不用 4 只管子？因为静态 CMOS 的一级天生反相：PMOS 在栅极为低时导通、NMOS 在栅极为高时导通，同一个输入不可能让“两管都高时输出高”。所以二输入与门由两级组成：第一级是 4 只管子组成的与非门（TP1、TP2 并联上拉，TN1、TN2 串联下拉），在内部节点 X 得到 $X=(AB)^{\\prime}$；第二级是 1 只 PMOS 加 1 只 NMOS 的反相器，把 X 反相后输出 $L=((AB)^{\\prime})^{\\prime}=AB$，共 6 只 MOS 管。设 $V_{DD}=5$ V：当 A=B=1 时，串联的 TN1、TN2 都导通、TP1、TP2 都截止，X 被拉到 0 V，反相器输出 L=5 V；只要 A、B 中有一个为 0，对应的 PMOS 导通、串联 NMOS 被切断，X 被拉到 5 V，L 输出 0 V。稳态时两级都总有一条网络截止，电源到地没有直流通路，静态功耗几乎为零。三输入与门则是 6 只管的 NAND3 加 2 只管的反相器，共 8 只。',
        en: 'Why does a 2-input AND need six transistors rather than four? Because one static CMOS stage is naturally inverting: a PMOS conducts when its gate is low and an NMOS conducts when its gate is high, so a single complementary stage cannot produce a HIGH output when both inputs are HIGH. A 2-input AND is therefore two stages. The first is a four-transistor NAND: TP1 and TP2 in parallel pull up, TN1 and TN2 in series pull down, giving an internal node $X=(AB)^{\\prime}$. The second is a 1-PMOS plus 1-NMOS inverter that inverts X, so $L=((AB)^{\\prime})^{\\prime}=AB$ — six MOS transistors in total. Take $V_{DD}=5$ V. With A=B=1, both series NMOS devices conduct and both PMOS devices are off, so X drops to 0 V and the inverter outputs L=5 V. If either A or B is 0, its PMOS conducts and breaks the series NMOS path, X rises to 5 V, and L goes to 0 V. In either steady state one network in each stage is cut off, so there is no DC path from supply to ground and static power is nearly zero. A 3-input AND uses a six-transistor NAND3 plus a two-transistor inverter, eight devices in all.',
        ja: 'なぜ 2 入力 AND は 4 個ではなく 6 個の素子が必要なのでしょうか。静的 CMOS の 1 段は本質的に反転型だからです。PMOS はゲートが LOW のとき、NMOS はゲートが HIGH のときに導通するため、同じ入力で「両方が HIGH のときに出力を HIGH」にする一段は作れません。そこで 2 入力 AND は 2 段で構成します。1 段目は 4 素子の NAND で、TP1・TP2 を並列にプルアップ、TN1・TN2 を直列にプルダウンし、内部節点 $X=(AB)^{\\prime}$ を作ります。2 段目は PMOS 1 個と NMOS 1 個のインバータで X を反転し、$L=((AB)^{\\prime})^{\\prime}=AB$ を得ます。合計 6 個の MOS 素子です。$V_{DD}=5$ V とすると、A=B=1 のとき直列の TN1・TN2 がともに導通し TP1・TP2 は遮断するので X は 0 V に下がり、インバータ出力は L=5 V になります。A、B のどちらかが 0 ならその PMOS が導通して直列 NMOS の経路を切り、X は 5 V に上がって L は 0 V です。どちらの定常状態でも各段の一方の網が遮断しているため電源からグランドへの直流経路はなく、静的電力はほぼゼロです。3 入力 AND は 6 素子の NAND3 に 2 素子のインバータを足した 8 素子になります。',
        ko: '2입력 AND는 왜 4개가 아니라 6개의 소자가 필요할까요? 정적 CMOS 한 단은 본질적으로 반전형이기 때문입니다. PMOS는 게이트가 LOW일 때, NMOS는 게이트가 HIGH일 때 도통하므로, 한 단만으로는 두 입력이 모두 HIGH일 때 출력을 HIGH로 만들 수 없습니다. 그래서 2입력 AND는 두 단으로 구성합니다. 첫 단은 4소자 NAND로, TP1과 TP2가 병렬로 풀업하고 TN1과 TN2가 직렬로 풀다운하여 내부 노드 $X=(AB)^{\\prime}$를 만듭니다. 둘째 단은 PMOS 1개와 NMOS 1개로 된 인버터로 X를 반전해 $L=((AB)^{\\prime})^{\\prime}=AB$를 얻습니다. 모두 6개의 MOS 소자입니다. $V_{DD}=5$ V라 하면 A=B=1일 때 직렬 TN1, TN2가 모두 도통하고 TP1, TP2가 차단되어 X가 0 V로 내려가며 인버터 출력은 L=5 V가 됩니다. A나 B 중 하나라도 0이면 그 PMOS가 도통해 직렬 NMOS 경로를 끊으므로 X가 5 V로 올라가고 L은 0 V가 됩니다. 어느 정상 상태에서도 각 단의 한쪽 망이 끊어져 있어 전원에서 접지로 가는 직류 경로가 없고 정적 전력은 거의 0입니다. 3입력 AND는 6소자 NAND3에 2소자 인버터를 더한 8소자가 됩니다.',
      },
    },
    {
      title: { zh: '④ 德摩根与万能门：用 NAND 搭出与门，用 NOR 理解与门', en: '④ De Morgan and universality: building AND from NAND, reading AND through NOR', ja: '④ ド・モルガンと万能ゲート：NAND で AND を作り、NOR で AND を読む', ko: '④ 드모르간과 만능 게이트: NAND로 AND 만들기, NOR로 AND 읽기' },
      text: {
        zh: '德摩根定律告诉我们：$(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$，$(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$，因此 $AB=(A^{\\prime}+B^{\\prime})^{\\prime}$——一个与门等价于“两个输入先取反、再送进或非门”，也就是把与门看成一个输入带反相泡的或非门。另一方面，与非门是万能门：只用 2 输入 NAND 就能实现任何逻辑。具体数量要记牢：非门用 1 个 NAND（两输入并接，$(A \\cdot A)^{\\prime}=A^{\\prime}$）；与门用 2 个 NAND（先得 $(AB)^{\\prime}$，再用一个接成反相器的 NAND 取反得 $AB$）；或门用 3 个 NAND（先分别反相得 $A^{\\prime}$、$B^{\\prime}$，再送入第三个得 $(A^{\\prime}B^{\\prime})^{\\prime}=A+B$）；异或门用 4 个 NAND。反过来，与门本身不是万能门：它不能取反，光靠与门连非门都做不出，更做不出或门，所以“任意逻辑只用与门实现”是错的。',
        en: 'De Morgan’s laws say $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$ and $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$, hence $AB=(A^{\\prime}+B^{\\prime})^{\\prime}$: an AND is the same as inverting both inputs into a NOR, i.e. reading the AND as a NOR with bubbles on its inputs. On the other hand, NAND is the universal gate: 2-input NANDs alone can realize any logic function. Memorize the gate counts: NOT needs 1 NAND (tie the inputs, $(A \\cdot A)^{\\prime}=A^{\\prime}$); AND needs 2 NANDs (first $(AB)^{\\prime}$, then a NAND wired as an inverter gives $AB$); OR needs 3 NANDs (invert A and B first, then feed a third NAND to get $(A^{\\prime}B^{\\prime})^{\\prime}=A+B$); XOR needs 4 NANDs. The AND gate itself is not universal: it cannot invert, so ANDs alone cannot even make a NOT, let alone an OR — “any logic from AND gates alone” is false.',
        ja: 'ド・モルガンの定理より $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$、$(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$ なので、$AB=(A^{\\prime}+B^{\\prime})^{\\prime}$ です。つまり AND は「2 つの入力を反転して NOR に入れる」のと同じで、入力に反転バブルを付けた NOR として読めます。一方、NAND は万能ゲートで、2 入力 NAND だけで任意の論理関数を実現できます。個数を覚えましょう。NOT は NAND 1 個（入力をつなぎ $(A \\cdot A)^{\\prime}=A^{\\prime}$）、AND は NAND 2 個（まず $(AB)^{\\prime}$ を作り、インバータとして配線した NAND で反転して $AB$）、OR は NAND 3 個（A、B をそれぞれ反転し、3 個目に入れて $(A^{\\prime}B^{\\prime})^{\\prime}=A+B$）、XOR は NAND 4 個です。逆に AND 自体は万能ではありません。反転ができないので NOT すら作れず、OR も作れません。「AND だけで任意の論理を実現できる」は誤りです。',
        ko: '드모르간 법칙에 따라 $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$, $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$이므로 $AB=(A^{\\prime}+B^{\\prime})^{\\prime}$입니다. 즉 AND는 두 입력을 반전해 NOR에 넣는 것과 같으며, 입력에 반전 버블이 달린 NOR로 읽을 수 있습니다. 반면 NAND는 만능 게이트로, 2입력 NAND만으로 어떤 논리 함수든 구현할 수 있습니다. 개수를 외워 두세요. NOT은 NAND 1개(입력을 묶어 $(A \\cdot A)^{\\prime}=A^{\\prime}$), AND는 NAND 2개(먼저 $(AB)^{\\prime}$를 만들고 인버터로 배선한 NAND로 반전해 $AB$), OR는 NAND 3개(A, B를 각각 반전한 뒤 세 번째 NAND에 넣어 $(A^{\\prime}B^{\\prime})^{\\prime}=A+B$), XOR은 NAND 4개입니다. 반대로 AND 자체는 만능이 아닙니다. 반전을 할 수 없어 NOT조차 만들지 못하고 OR도 만들지 못하므로, “AND만으로 어떤 논리든 구현한다”는 틀렸습니다.',
      },
    },
    {
      title: { zh: '⑤ 在系统中：门控、地址译码与半加器进位（含算例）', en: '⑤ In a system: gating, address decoding and half-adder carry (worked examples)', ja: '⑤ システムでの使い方：ゲーティング、アドレスデコード、半加算器の桁上げ（計算例付き）', ko: '⑤ 시스템 활용: 게이팅, 주소 디코딩, 반가산기 자리올림(계산 예제 포함)' },
      text: {
        zh: '与门最典型的系统角色是“让信号有条件通过”。例 1（时钟/信号门控）：$\\text{CLK\\_OUT} = \\text{CLK} \\cdot \\text{EN}$。EN=1 时输出跟随时钟翻转；EN=0 时输出恒为 0，后级被关住。注意若 EN 在 CLK=1 期间改变，输出会出现被截短的毛刺脉冲，实际同步系统常先把 EN 用触发器同步，或用专用时钟门控单元。例 2（地址译码）：某外设要当地址高 4 位 $A_{15}A_{14}A_{13}A_{12}=1011$ 时被选中，则片选 $CS=A_{15}\\cdot A_{14}^{\\prime}\\cdot A_{13}\\cdot A_{12}$。用一片 74HC08 的 3 个门和一个反相器即可：门 1 算 $A_{15}A_{13}$，门 2 算 $A_{14}^{\\prime}A_{12}$，门 3 把两者相与，得到 CS；地址为 1011 时四个因子全为 1，CS=1，而地址 1001 时 $A_{13}=0$，CS=0。例 3（算术）：半加器的进位就是 $C_o=A\\cdot B$，和位才用异或。在组合逻辑阵列中，与门阵列产生乘积项，再由或门阵列相加，这就是与或（AND-OR）实现。',
        en: 'The classic system role of AND is “let a signal through only under a condition.” Example 1 (clock or signal gating): $\\text{CLK\\_OUT} = \\text{CLK} \\cdot \\text{EN}$. With EN=1 the output follows the clock; with EN=0 the output stays at 0 and the downstream logic is held off. Beware: if EN changes while CLK=1, the output emits a shortened runt pulse, so real synchronous designs synchronize EN through a flip-flop or use a dedicated clock-gating cell. Example 2 (address decoding): suppose a peripheral must be selected when the upper address nibble is $A_{15}A_{14}A_{13}A_{12}=1011$. Then $CS=A_{15}\\cdot A_{14}^{\\prime}\\cdot A_{13}\\cdot A_{12}$. One 74HC08 can do it with three gates and one inverter: gate 1 forms $A_{15}A_{13}$, gate 2 forms $A_{14}^{\\prime}A_{12}$, and gate 3 ANDs the two to give CS. For address 1011 all four factors are 1 so CS=1; for address 1001, $A_{13}=0$ and CS=0. Example 3 (arithmetic): the carry of a half adder is simply $C_o=A\\cdot B$; only the sum bit needs XOR. In AND-OR arrays, AND gates generate product terms and OR gates sum them.',
        ja: 'AND の典型的な役割は「条件が成立したときだけ信号を通す」ことです。例 1（クロック／信号のゲーティング）：$\\text{CLK\\_OUT} = \\text{CLK} \\cdot \\text{EN}$。EN=1 なら出力はクロックに追従し、EN=0 なら出力は 0 に固定されて後段が止まります。ただし CLK=1 の間に EN が変わると、短く切れたパルス（ラントパルス）が出るので、実際の同期設計では EN をフリップフロップで同期するか、専用のクロックゲーティングセルを使います。例 2（アドレスデコード）：アドレス上位 4 ビットが $A_{15}A_{14}A_{13}A_{12}=1011$ のとき周辺装置を選ぶなら、$CS=A_{15}\\cdot A_{14}^{\\prime}\\cdot A_{13}\\cdot A_{12}$ です。74HC08 一片の 3 ゲートとインバータ 1 個で作れます。ゲート 1 で $A_{15}A_{13}$、ゲート 2 で $A_{14}^{\\prime}A_{12}$ を作り、ゲート 3 で両者を AND して CS を得ます。アドレス 1011 では 4 因子がすべて 1 で CS=1、アドレス 1001 では $A_{13}=0$ で CS=0 です。例 3（算術）：半加算器の桁上げは $C_o=A\\cdot B$ そのもので、和のビットにだけ XOR を使います。AND-OR アレイでは、AND アレイが積項を作り、OR アレイがそれを足し合わせます。',
        ko: 'AND의 대표적인 시스템 역할은 “조건이 맞을 때만 신호를 통과시키는 것”입니다. 예 1(클록/신호 게이팅): $\\text{CLK\\_OUT} = \\text{CLK} \\cdot \\text{EN}$. EN=1이면 출력이 클록을 따라가고, EN=0이면 출력이 0으로 고정되어 뒷단이 멈춥니다. 다만 CLK=1인 동안 EN이 바뀌면 출력에 짧게 잘린 펄스(런트 펄스)가 생기므로, 실제 동기 설계에서는 EN을 플립플롭으로 동기화하거나 전용 클록 게이팅 셀을 씁니다. 예 2(주소 디코딩): 주소 상위 4비트가 $A_{15}A_{14}A_{13}A_{12}=1011$일 때 주변 장치를 선택한다면 $CS=A_{15}\\cdot A_{14}^{\\prime}\\cdot A_{13}\\cdot A_{12}$입니다. 74HC08 한 칩의 게이트 3개와 인버터 1개로 만들 수 있습니다. 게이트 1은 $A_{15}A_{13}$, 게이트 2는 $A_{14}^{\\prime}A_{12}$를 만들고, 게이트 3이 둘을 AND해 CS를 얻습니다. 주소 1011이면 네 인자가 모두 1이라 CS=1이고, 주소 1001이면 $A_{13}=0$이라 CS=0입니다. 예 3(산술): 반가산기의 자리올림은 $C_o=A\\cdot B$ 그 자체이며 합 비트에만 XOR을 씁니다. AND-OR 배열에서는 AND 배열이 곱 항을 만들고 OR 배열이 그것을 더합니다.',
      },
    },
    {
      title: { zh: '⑥ 多余输入、负载与接口：与门最常考的电气规则', en: '⑥ Unused inputs, loading and interfacing: the electrical rules exams love', ja: '⑥ 未使用入力・負荷・インターフェース：試験頻出の電気的ルール', ko: '⑥ 안 쓰는 입력, 부하, 인터페이스: 시험에 자주 나오는 전기적 규칙' },
      text: {
        zh: '当二输入与门只用一个输入时，另一个多余输入必须接逻辑 1（VDD）：$A \\cdot 1 = A$，信号原样通过；若接地（0），$A \\cdot 0 = 0$ 会把输出永远锁在 0；若悬空，CMOS 栅极会感应电荷停在阈值附近，使内部两管同时微导通，功耗上升甚至误翻转。也可以把两个输入并在一起当同相缓冲器（$A \\cdot A = A$），但扇出和输入电容会加倍。对 TTL 与门/与非门，多余输入可以接高电平或悬空（悬空等效高电平，但抗干扰差、不推荐），绝不能接地；而 TTL 或门/或非门的多余输入必须接地。74HC08 输出是推挽结构，额定约 ±4 mA，不能把两个输出直接并接（一个出 1、一个出 0 会形成低阻短路），也不能直接驱动 LED 或继电器等大电流负载，需要三极管/MOS 管驱动级。另外 74HC08 与 74HC32、74HC00 引脚排列相同，但逻辑不同；与 74HC02 连引脚排列也不同，不能直接互换。',
        en: 'When a 2-input AND gate uses only one input, the spare input must be tied to logic 1 (VDD): $A \\cdot 1 = A$, so the signal passes unchanged. Tying it to ground (0) gives $A \\cdot 0 = 0$ and locks the output at 0 forever; leaving it floating lets the CMOS gate pick up charge and hover near the threshold, turning both internal devices partly on, raising power and risking false switching. You may also tie both inputs together as a non-inverting buffer ($A \\cdot A = A$), at the cost of doubled input capacitance. On TTL AND/NAND gates, an unused input may be tied HIGH or left open (an open input acts as HIGH but is noise-prone and discouraged) and must never be grounded; on TTL OR/NOR gates, unused inputs must be tied LOW. The 74HC08 output is push-pull and rated about ±4 mA, so never tie two outputs directly together (one high and one low creates a low-resistance short), and never drive an LED or relay directly — add a transistor or MOSFET driver stage. Finally, the 74HC08 shares its pinout with the 74HC32 and 74HC00 but not the logic, while the 74HC02 differs in both function and pinout, so they are not drop-in swaps.',
        ja: '2 入力 AND の片方だけを使うとき、余った入力は論理 1（VDD）に接続しなければなりません。$A \\cdot 1 = A$ で信号がそのまま通ります。グランド（0）に落とすと $A \\cdot 0 = 0$ で出力が永久に 0 に固定され、浮かせると CMOS ゲートが電荷を拾ってしきい値付近に留まり、内部の両素子が少しずつ導通して消費電力が増え、誤動作のおそれがあります。2 つの入力をつないで非反転バッファとしても使えますが（$A \\cdot A = A$）、入力容量は 2 倍になります。TTL の AND／NAND では未使用入力を HIGH にするか開放（開放は HIGH 相当だがノイズに弱く非推奨）にでき、絶対にグランドへ落としてはいけません。TTL の OR／NOR では未使用入力を LOW にします。74HC08 の出力はプッシュプルで定格約 ±4 mA なので、2 つの出力を直接つないではいけません（片方 1、片方 0 で低抵抗短絡になる）。LED やリレーも直接駆動できず、トランジスタや MOSFET の駆動段を入れます。また 74HC08 は 74HC32・74HC00 とピン配置は同じでも論理が違い、74HC02 は機能もピン配置も異なるため直接差し替えはできません。',
        ko: '2입력 AND 게이트에서 입력 하나만 쓸 때 남는 입력은 논리 1(VDD)에 연결해야 합니다. $A \\cdot 1 = A$이므로 신호가 그대로 통과합니다. 접지(0)에 묶으면 $A \\cdot 0 = 0$이 되어 출력이 영원히 0으로 고정되고, 띄워 두면 CMOS 게이트가 전하를 받아 문턱값 근처에 머물며 내부 두 소자가 살짝 동시에 도통해 전력이 늘고 잘못 동작할 수 있습니다. 두 입력을 묶어 비반전 버퍼로 써도 되지만($A \\cdot A = A$) 입력 커패시턴스는 두 배가 됩니다. TTL AND/NAND에서는 안 쓰는 입력을 HIGH에 연결하거나 열어 둘 수 있지만(열린 입력은 HIGH와 같으나 잡음에 약해 권장하지 않음) 절대 접지하면 안 됩니다. TTL OR/NOR에서는 안 쓰는 입력을 LOW에 연결합니다. 74HC08 출력은 푸시풀이며 정격이 약 ±4 mA이므로 두 출력을 직접 묶으면 안 됩니다(한쪽 1, 다른 쪽 0이면 저저항 단락). LED나 릴레이도 직접 구동할 수 없어 트랜지스터나 MOSFET 구동단을 넣어야 합니다. 또한 74HC08은 74HC32, 74HC00과 핀 배열이 같아도 논리가 다르고, 74HC02는 기능과 핀 배열이 모두 달라 그대로 바꿔 끼울 수 없습니다.',
      },
    },
  ],
  pins: [
    { name: '1A', role: { zh: '第 1 个与门的输入 A（引脚 1）；只有 1A 与 1B 同为 1 时，1Y 才为 1。', en: 'Input A of AND gate 1 (pin 1); 1Y is 1 only when 1A and 1B are both 1.', ja: 'AND ゲート 1 の入力 A（1 番ピン）。1A と 1B がともに 1 のときだけ 1Y が 1 になります。', ko: 'AND 게이트 1의 입력 A(1번 핀). 1A와 1B가 모두 1일 때만 1Y가 1이 됩니다.' } },
    { name: '1B', role: { zh: '第 1 个与门的输入 B（引脚 2）；与 1A 完全对等。', en: 'Input B of AND gate 1 (pin 2); logically identical in weight to 1A.', ja: 'AND ゲート 1 の入力 B（2 番ピン）。1A と論理的に完全に対等です。', ko: 'AND 게이트 1의 입력 B(2번 핀)로 1A와 논리적으로 완전히 대등합니다.' } },
    { name: '1Y', role: { zh: '第 1 个与门的输出（引脚 3）：$1Y = 1A \\cdot 1B$，推挽输出。', en: 'Output of AND gate 1 (pin 3): $1Y = 1A \\cdot 1B$, a push-pull output.', ja: 'AND ゲート 1 の出力（3 番ピン）：$1Y = 1A \\cdot 1B$。プッシュプル出力です。', ko: 'AND 게이트 1의 출력(3번 핀): $1Y = 1A \\cdot 1B$이며 푸시풀 출력입니다.' } },
    { name: '2A', role: { zh: '第 2 个与门的输入 A（引脚 4），与第 1 个门完全独立。', en: 'Input A of AND gate 2 (pin 4), fully independent of gate 1.', ja: 'AND ゲート 2 の入力 A（4 番ピン）。ゲート 1 とは完全に独立です。', ko: 'AND 게이트 2의 입력 A(4번 핀)로 게이트 1과 완전히 독립입니다.' } },
    { name: '2B', role: { zh: '第 2 个与门的输入 B（引脚 5）。', en: 'Input B of AND gate 2 (pin 5).', ja: 'AND ゲート 2 の入力 B（5 番ピン）。', ko: 'AND 게이트 2의 입력 B(5번 핀)입니다.' } },
    { name: '2Y', role: { zh: '第 2 个与门的输出（引脚 6）：$2Y = 2A \\cdot 2B$。', en: 'Output of AND gate 2 (pin 6): $2Y = 2A \\cdot 2B$.', ja: 'AND ゲート 2 の出力（6 番ピン）：$2Y = 2A \\cdot 2B$。', ko: 'AND 게이트 2의 출력(6번 핀): $2Y = 2A \\cdot 2B$입니다.' } },
    { name: 'GND', role: { zh: '接地端（引脚 7）：0 V 参考点；右侧 8–13 脚还排着第 3、4 个门（3Y、3A、3B、4Y、4A、4B）。', en: 'Ground (pin 7): the 0 V reference; pins 8–13 on the right side carry gates 3 and 4 (3Y, 3A, 3B, 4Y, 4A, 4B).', ja: 'グランド（7 番ピン）：0 V の基準。右側の 8〜13 番ピンにはゲート 3 と 4（3Y、3A、3B、4Y、4A、4B）が並びます。', ko: '접지(7번 핀): 0 V 기준입니다. 오른쪽 8~13번 핀에는 게이트 3과 4(3Y, 3A, 3B, 4Y, 4A, 4B)가 놓여 있습니다.' } },
    { name: 'VCC', role: { zh: '正电源端（引脚 14）：74HC 系列 2–6 V（典型 5 V）；旁边常并 0.1 µF 去耦电容到地。', en: 'Positive supply (pin 14): 2–6 V for 74HC (5 V typical); bypass it to ground with a 0.1 µF decoupling capacitor nearby.', ja: '正電源（14 番ピン）：74HC は 2〜6 V（典型 5 V）。近くに 0.1 µF のデカップリングコンデンサをグランドへ入れます。', ko: '양의 전원(14번 핀): 74HC는 2~6 V(보통 5 V)이며 근처에 0.1 µF 디커플링 커패시터를 접지로 달아 줍니다.' } },
  ],
  specs: [
    { label: { zh: '电源电压 VDD', en: 'Supply voltage VDD', ja: '電源電圧 VDD', ko: '전원 전압 VDD' }, value: { zh: '74HC：2–6 V（典型 5 V）；74HCT：4.5–5.5 V', en: '74HC: 2–6 V (5 V typical); 74HCT: 4.5–5.5 V', ja: '74HC：2〜6 V（典型 5 V）、74HCT：4.5〜5.5 V', ko: '74HC: 2~6 V(보통 5 V), 74HCT: 4.5~5.5 V' } },
    { label: { zh: '逻辑电平与噪声容限（5 V）', en: 'Logic levels and noise margins (5 V)', ja: '論理レベルとノイズ余裕度（5 V）', ko: '논리 레벨과 잡음 여유(5 V)' }, value: { zh: 'VIH(min)=3.5 V，VIL(max)=1.5 V；VOH(min)≈4.9 V，VOL(max)≈0.1 V；噪声容限约 1.4 V', en: 'VIH(min)=3.5 V, VIL(max)=1.5 V; VOH(min)≈4.9 V, VOL(max)≈0.1 V; noise margins about 1.4 V', ja: 'VIH(min)=3.5 V、VIL(max)=1.5 V、VOH(min)≈4.9 V、VOL(max)≈0.1 V。ノイズ余裕度は約 1.4 V', ko: 'VIH(min)=3.5 V, VIL(max)=1.5 V, VOH(min)≈4.9 V, VOL(max)≈0.1 V, 잡음 여유 약 1.4 V' } },
    { label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延時間 tpd', ko: '전파 지연 tpd' }, value: { zh: '约 10 ns（74HC08，5 V、15 pF，典型）；内部比与非门多一级反相器', en: 'About 10 ns (74HC08 at 5 V, 15 pF, typical); one extra inverter stage compared with a NAND', ja: '約 10 ns（74HC08、5 V、15 pF、典型値）。NAND よりインバータ 1 段分だけ遅い', ko: '약 10 ns(74HC08, 5 V, 15 pF, 보통값). NAND보다 인버터 한 단만큼 느립니다' } },
    { label: { zh: '静态与动态功耗', en: 'Static and dynamic power', ja: '静的電力と動的電力', ko: '정적 전력과 동적 전력' }, value: { zh: '静态电流 µA 级、静态功耗近零；动态功耗约 $C_{PD}V_{DD}^2f$', en: 'Static current in the µA range, so static power is nearly zero; dynamic power about $C_{PD}V_{DD}^2f$', ja: '静的電流は µA 程度で静的電力はほぼゼロ。動的電力は約 $C_{PD}V_{DD}^2f$', ko: '정적 전류는 µA 수준이라 정적 전력이 거의 0이고 동적 전력은 약 $C_{PD}V_{DD}^2f$입니다' } },
    { label: { zh: '输出驱动与扇出', en: 'Output drive and fan-out', ja: '出力駆動とファンアウト', ko: '출력 구동과 팬아웃' }, value: { zh: '额定 ±4 mA（4.5 V）；直流扇出极大，实际受每门几 pF 的输入电容与速度限制', en: '±4 mA rated (4.5 V); DC fan-out is very large, limited in practice by a few pF of input capacitance per gate and by speed', ja: '定格 ±4 mA（4.5 V）。直流ファンアウトは非常に大きいものの、実際は 1 ゲート数 pF の入力容量と速度で制限されます', ko: '정격 ±4 mA(4.5 V). 직류 팬아웃은 매우 크지만 실제로는 게이트당 몇 pF의 입력 커패시턴스와 속도에 제한됩니다' } },
    { label: { zh: '封装与内部管数', en: 'Package and transistor count', ja: 'パッケージと内部素子数', ko: '패키지와 내부 소자 수' }, value: { zh: '四路 2 输入与门，14 脚 DIP/SOIC；每门 6 只 MOS 管（NAND 4 只 + 反相器 2 只），3 输入为 8 只', en: 'Four 2-input AND gates in a 14-pin DIP/SOIC; 6 MOS devices per gate (4 NAND + 2 inverter), 8 for a 3-input gate', ja: '2 入力 AND を 4 個内蔵、14 ピン DIP/SOIC。1 ゲート 6 素子（NAND 4＋インバータ 2）、3 入力なら 8 素子', ko: '2입력 AND 4개, 14핀 DIP/SOIC. 게이트당 MOS 소자 6개(NAND 4 + 인버터 2), 3입력이면 8개' } },
  ],
  formulas: [
    { title: { zh: '与逻辑定义', en: 'AND definition', ja: 'AND の定義', ko: 'AND 정의' }, tex: String.raw`L = A \cdot B`, note: { zh: '$A=B=1$ 时 $L=1$，其余为 0；$A\\cdot 0=0$ 封锁、$A\\cdot 1=A$ 放行。', en: '$L=1$ only when $A=B=1$, otherwise 0; $A\\cdot 0=0$ blocks and $A\\cdot 1=A$ passes.', ja: '$A=B=1$ のときだけ $L=1$、それ以外は 0。$A\\cdot 0=0$ は遮断、$A\\cdot 1=A$ は通過です。', ko: '$A=B=1$일 때만 $L=1$이고 나머지는 0입니다. $A\\cdot 0=0$은 차단, $A\\cdot 1=A$는 통과입니다.' } },
    { title: { zh: '用两个与非门实现与门', en: 'AND from two NAND gates', ja: 'NAND 2 個で作る AND', ko: 'NAND 2개로 만드는 AND' }, tex: String.raw`L = \left((A\cdot B)^{\prime}\right)^{\prime} = A\cdot B`, note: { zh: '第一个 NAND 给出 $(AB)^{\\prime}$，第二个 NAND 两输入并接当作反相器；一片 74HC00 可做两个独立与门。', en: 'The first NAND gives $(AB)^{\\prime}$; the second has its inputs tied and acts as an inverter. One 74HC00 can make two independent AND gates.', ja: '1 個目の NAND で $(AB)^{\\prime}$ を作り、2 個目は入力をつないでインバータとして使います。74HC00 1 チップで独立した AND を 2 個作れます。', ko: '첫 NAND가 $(AB)^{\\prime}$를 만들고, 둘째 NAND는 입력을 묶어 인버터로 씁니다. 74HC00 한 칩으로 독립된 AND 두 개를 만들 수 있습니다.' } },
    { title: { zh: '德摩根等价形式', en: 'Equivalent De Morgan forms', ja: 'ド・モルガンによる等価表現', ko: '드모르간 등가 표현' }, tex: String.raw`A\cdot B = (A^{\prime}+B^{\prime})^{\prime} \qquad (A\cdot B)^{\prime} = A^{\prime}+B^{\prime}`, note: { zh: '与门等于“输入带反相泡的或非门”；与门的反相就是与非门。', en: 'An AND equals a NOR with inverted inputs; the complement of AND is NAND.', ja: 'AND は入力に反転バブルを付けた NOR に等しく、AND の否定が NAND です。', ko: 'AND는 입력에 반전 버블을 붙인 NOR와 같고, AND의 부정이 NAND입니다.' } },
    { title: { zh: '半加器进位输出', en: 'Half-adder carry output', ja: '半加算器の桁上げ出力', ko: '반가산기 자리올림 출력' }, tex: String.raw`C_o = A\cdot B`, note: { zh: '两个 1 位相加时，只有 $A=B=1$ 才向高位进位；和位 $S=A\\oplus B$ 另用异或门。', en: 'Adding two 1-bit numbers produces a carry only when $A=B=1$; the sum bit $S=A\\oplus B$ uses an XOR.', ja: '1 ビット同士の加算では $A=B=1$ のときだけ桁上げが出ます。和ビット $S=A\\oplus B$ には XOR を使います。', ko: '1비트끼리 더할 때 $A=B=1$일 때만 자리올림이 생깁니다. 합 비트 $S=A\\oplus B$에는 XOR을 씁니다.' } },
  ],
  applications: [
    { title: { zh: '信号门控与时钟门控', en: 'Signal and clock gating', ja: '信号ゲーティングとクロックゲーティング', ko: '신호 및 클록 게이팅' }, text: { zh: '把使能信号 EN 与数据或时钟相与：EN=1 时信号原样通过，EN=0 时输出被固定在 0。例如用 $\\text{CLK}\\cdot\\text{EN}$ 关断某模块的时钟以省电；异步改变 EN 可能截出毛刺，同步系统中应先用触发器同步 EN。', en: 'AND an enable EN with data or a clock: with EN=1 the signal passes unchanged, with EN=0 the output is held at 0. For instance $\\text{CLK}\\cdot\\text{EN}$ shuts off a block’s clock to save power; changing EN asynchronously can chop out glitches, so in synchronous systems EN should first be synchronized with a flip-flop.', ja: 'イネーブル EN とデータまたはクロックを AND します。EN=1 なら信号はそのまま通り、EN=0 なら出力は 0 に固定されます。たとえば $\\text{CLK}\\cdot\\text{EN}$ でモジュールのクロックを止めて消費電力を抑えられます。EN を非同期に変えるとパルスが欠けてグリッチになるため、同期システムではまずフリップフロップで EN を同期します。', ko: '인에이블 EN과 데이터 또는 클록을 AND합니다. EN=1이면 신호가 그대로 통과하고 EN=0이면 출력이 0으로 고정됩니다. 예를 들어 $\\text{CLK}\\cdot\\text{EN}$으로 모듈의 클록을 꺼서 전력을 아낍니다. EN을 비동기로 바꾸면 펄스가 잘려 글리치가 생길 수 있으므로 동기 시스템에서는 먼저 플립플롭으로 EN을 동기화해야 합니다.' } },
    { title: { zh: '地址译码与片选', en: 'Address decoding and chip select', ja: 'アドレスデコードとチップセレクト', ko: '주소 디코딩과 칩 선택' }, text: { zh: '存储器或外设常在高位地址满足特定模式时被选中：$CS=A_{15}\\cdot A_{14}^{\\prime}\\cdot A_{13}\\cdot A_{12}$。74HC08 可把多个高有效条件逐级相与；若用 74HC138 译码器，其输出低有效，收集最小项应配合与非门而不是与门。', en: 'Memories and peripherals are often selected when the upper address bits match a pattern: $CS=A_{15}\\cdot A_{14}^{\\prime}\\cdot A_{13}\\cdot A_{12}$. A 74HC08 cascades several active-high conditions. With a 74HC138 decoder the outputs are active-low, so minterms are collected with a NAND, not an AND.', ja: 'メモリや周辺装置は、上位アドレスが特定のパターンに一致したとき選ばれます。$CS=A_{15}\\cdot A_{14}^{\\prime}\\cdot A_{13}\\cdot A_{12}$ のように、74HC08 で複数のアクティブ HIGH 条件を順に AND できます。74HC138 を使う場合、出力はアクティブ LOW なので最小項は AND ではなく NAND で集めます。', ko: '메모리나 주변 장치는 상위 주소가 특정 패턴과 일치할 때 선택됩니다. $CS=A_{15}\\cdot A_{14}^{\\prime}\\cdot A_{13}\\cdot A_{12}$처럼 74HC08로 여러 액티브 HIGH 조건을 차례로 AND할 수 있습니다. 74HC138을 쓸 때는 출력이 액티브 LOW이므로 최소항을 AND가 아니라 NAND로 모읍니다.' } },
    { title: { zh: '安全联锁与双手操作', en: 'Safety interlocks and two-hand control', ja: '安全インターロックと両手操作', ko: '안전 인터록과 양손 조작' }, text: { zh: '冲压机、电梯或洗衣机常要求多个条件同时成立才允许启动：防护门关闭 AND 双手按钮同时按下 AND 无急停。任一条件不满足，与门输出立即为 0，切断了“误动作”的可能。', en: 'A press, elevator or washing machine often starts only when several conditions hold at once: guard door closed AND both hand buttons pressed AND no emergency stop. If any condition fails, the AND output goes to 0 immediately, ruling out accidental operation.', ja: 'プレス機やエレベーター、洗濯機は、複数の条件が同時に成り立つときだけ起動を許すことがよくあります。安全扉が閉まっている AND 両手のボタンが同時に押されている AND 非常停止がない、のようにつなぎます。1 つでも欠ければ AND の出力は直ちに 0 になり、誤動作を防げます。', ko: '프레스기, 엘리베이터, 세탁기는 여러 조건이 동시에 성립할 때만 시작하도록 하는 경우가 많습니다. 안전문 닫힘 AND 양손 버튼 동시 누름 AND 비상정지 없음처럼 연결합니다. 하나라도 조건이 빠지면 AND 출력이 즉시 0이 되어 오작동을 막습니다.' } },
    { title: { zh: '位屏蔽与与或阵列乘积项', en: 'Bit masking and AND-OR product terms', ja: 'ビットマスクと AND-OR 積項', ko: '비트 마스킹과 AND-OR 곱 항' }, text: { zh: '微控制器用 $\\text{data}\\ \\&\\ \\text{mask}$ 保留 mask 为 1 的位、把为 0 的位清零；74HC08 可直接对并行数据做位屏蔽，或作为半加器的进位 $C_o=AB$。在 PLD、译码逻辑中，与门阵列生成乘积项，再交给或门求和。', en: 'A microcontroller uses $\\text{data}\\ \\&\\ \\text{mask}$ to keep bits where the mask is 1 and clear bits where it is 0. A 74HC08 can mask parallel data bits directly, or serve as the half-adder carry $C_o=AB$. In PLDs and decoding logic, an AND array forms product terms that an OR array then sums.', ja: 'マイコンは $\\text{data}\\ \\&\\ \\text{mask}$ で、マスクが 1 のビットを残し 0 のビットをクリアします。74HC08 は並列データのビットマスクや、半加算器の桁上げ $C_o=AB$ にそのまま使えます。PLD やデコード論理では、AND アレイが積項を作り、OR アレイがそれを足し合わせます。', ko: '마이크로컨트롤러는 $\\text{data}\\ \\&\\ \\text{mask}$로 마스크가 1인 비트는 남기고 0인 비트는 지웁니다. 74HC08은 병렬 데이터의 비트 마스킹이나 반가산기 자리올림 $C_o=AB$에 그대로 쓸 수 있습니다. PLD와 디코딩 논리에서는 AND 배열이 곱 항을 만들고 OR 배열이 그것을 더합니다.' } },
  ],
  pitfalls: [
    { title: { zh: '把“与”当成“有 1 出 1”', en: 'Thinking AND gives 1 when any input is 1', ja: '「どれか 1 があれば 1」と勘違いする', ko: '“하나라도 1이면 1”로 착각한다' }, text: { zh: '与门要求“全 1 才出 1”：A=1、B=0 时输出是 0，不是 1；只有 A、B 都为 1 时才是 1。若题意是“任一条件满足就动作”，那是或门而不是与门。', en: 'AND outputs 1 only for all ones: with A=1 and B=0 the output is 0, not 1. If the requirement is “act when any condition is met,” that is an OR gate, not an AND.', ja: 'AND は「すべて 1 のときだけ 1」です。A=1、B=0 なら出力は 1 ではなく 0 になります。A、B がともに 1 のときだけ 1 です。「どれかが満たされれば動く」なら OR ゲートであり、AND ではありません。', ko: 'AND는 “모두 1일 때만 1”입니다. A=1, B=0이면 출력은 1이 아니라 0입니다. A, B가 모두 1일 때만 1입니다. “어느 하나라도 만족하면 동작”은 OR 게이트이지 AND가 아닙니다.' } },
    { title: { zh: '多余输入接地或悬空', en: 'Tying an unused AND input low or leaving it floating', ja: '未使用の AND 入力をグランドに落とす／浮かせる', ko: '안 쓰는 AND 입력을 접지하거나 띄워 둔다' }, text: { zh: '与门多余输入必须接 1（VDD）：接地会因 $A\\cdot 0=0$ 把输出锁死为 0；CMOS 输入悬空会感应电荷、增大功耗甚至自激。TTL 与门/与非门虽可悬空（等效 1）但不推荐，更不能接地。', en: 'A spare AND input must be tied to 1 (VDD). Tying it to ground locks the output at 0 via $A\\cdot 0=0$, while a floating CMOS input picks up charge, raises power and may oscillate. A TTL AND/NAND input may float (it acts as 1) but that is discouraged, and it must never be grounded.', ja: 'AND の余った入力は 1（VDD）に接続します。グランドに落とすと $A\\cdot 0=0$ で出力が 0 に固定され、CMOS 入力の場合は浮かせると電荷を拾って消費電力が増え、発振することもあります。TTL の AND／NAND は開放（1 相当）でも動きますが推奨されず、グランドへ落としてはいけません。', ko: 'AND의 남는 입력은 반드시 1(VDD)에 연결합니다. 접지하면 $A\\cdot 0=0$ 때문에 출력이 0으로 고정되고, CMOS 입력을 띄우면 전하를 받아 전력이 늘고 발진할 수도 있습니다. TTL AND/NAND는 입력을 열어 두어도(1과 같음) 되지만 권장되지 않으며 접지하면 절대 안 됩니다.' } },
    { title: { zh: '把两个推挽输出并接实现“线与”', en: 'Tying two push-pull outputs together for wired-AND', ja: '2 つのプッシュプル出力をつないでワイヤード AND にする', ko: '푸시풀 출력 두 개를 묶어 유선 AND를 만든다' }, text: { zh: '74HC08 输出上下两管都会主动导通，两个输出并接且电平相反时会形成 VDD→GND 低阻通路，电流过大导致发热甚至损坏。需要“线与”请用漏极/集电极开路门（如 74HC03）加外接上拉电阻；总线分时复用请用三态门。', en: 'Both output transistors of a 74HC08 actively conduct. Tying two outputs together at opposite levels creates a low-resistance VDD→GND path that can overheat or destroy the chip. For wired-AND use open-drain/open-collector gates such as the 74HC03 with an external pull-up; for shared buses use tri-state gates.', ja: '74HC08 の出力は上下 2 つの素子がともに能動的に導通します。2 つの出力をつないで反対のレベルを駆動すると VDD→GND の低抵抗経路ができ、過大な電流で発熱や破損を起こします。ワイヤード AND には 74HC03 のようなオープンドレイン／オープンコレクタゲートと外付けプルアップ抵抗を使い、共有バスにはスリーステートゲートを使います。', ko: '74HC08 출력은 위아래 두 소자가 모두 능동적으로 도통합니다. 두 출력을 묶어 서로 반대 레벨을 구동하면 VDD→GND 저저항 경로가 생겨 과도한 전류로 과열되거나 망가질 수 있습니다. 유선 AND에는 74HC03 같은 오픈 드레인/오픈 컬렉터 게이트와 외부 풀업 저항을 쓰고, 공유 버스에는 3상태 게이트를 쓰세요.' } },
    { title: { zh: '以为与门是万能门，或把 74HC08 与 74HC02 直接互换', en: 'Believing AND is universal, or swapping 74HC08 with 74HC02', ja: 'AND を万能ゲートと思い込む／74HC08 と 74HC02 をそのまま差し替える', ko: 'AND를 만능 게이트로 여기거나 74HC08과 74HC02를 그대로 바꿔 끼운다' }, text: { zh: '与门不能取反，单靠与门连非门都做不出，只有 NAND/NOR 才是万能门。另外 74HC08 与 74HC32、74HC00 引脚排列相同但逻辑不同；74HC02（或非门）连引脚排列都不同（1 脚是输出），直接替换会短路或逻辑全错。', en: 'AND cannot invert, so ANDs alone cannot even build a NOT; only NAND and NOR are universal. Also, the 74HC08 shares a pinout with the 74HC32 and 74HC00 but not their logic, while the 74HC02 (NOR) even has a different pinout (pin 1 is an output) — a direct swap shorts outputs or gives wrong logic.', ja: 'AND は反転できないので、AND だけでは NOT すら作れません。万能ゲートは NAND と NOR だけです。また 74HC08 は 74HC32・74HC00 とピン配置は同じでも論理が異なり、74HC02（NOR）は 1 番ピンが出力というようにピン配置自体も違います。そのまま差し替えると短絡や論理誤りを起こします。', ko: 'AND는 반전을 못 하므로 AND만으로는 NOT조차 만들 수 없고, 만능 게이트는 NAND와 NOR뿐입니다. 또한 74HC08은 74HC32, 74HC00과 핀 배열은 같아도 논리가 다르며, 74HC02(NOR)는 1번 핀이 출력일 정도로 핀 배열 자체가 다릅니다. 그대로 바꿔 끼우면 단락이나 논리 오류가 생깁니다.' } },
  ],
  examTips: {
    zh: [
      '二输入与门 $L=AB$：仅 A=B=1 时输出 1；特有形为 D 形，国标/IEC 为框内“&”，输出无小圆圈；74HC08 内含 4 个独立与门，VCC=14、GND=7，引脚排列与 74HC00/74HC32 相同而与 74HC02 不同。',
      'CMOS 与门 = 4 管 NAND 核心（2 PMOS 并联上拉、2 NMOS 串联下拉）+ 2 管反相器 = 6 只 MOS 管；3 输入与门为 8 只；稳态无直流通路，静态功耗几乎为零。',
      '万能门是 NAND（或 NOR），不是 AND：用 NAND 实现 NOT 需 1 个、AND 需 2 个、OR 需 3 个、XOR 需 4 个；$AB=(A^{\\prime}+B^{\\prime})^{\\prime}$，$(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$。',
      '多余输入：CMOS 一律接固定电平，与门多余输入接 1（VDD），接地会锁 0；TTL 与门/与非门多余输入可接高或悬空（不推荐），TTL 或门/或非门多余输入必须接地。',
    ],
    en: [
      'For a 2-input AND, $L=AB$: the output is 1 only when A=B=1. The distinctive symbol is D-shaped, the GB/IEC symbol puts “&” in a box, and there is no output bubble. The 74HC08 holds four independent AND gates, VCC=14 and GND=7; its pinout matches the 74HC00/74HC32 but not the 74HC02.',
      'A CMOS AND is a 4-transistor NAND core (2 parallel PMOS pull-up, 2 series NMOS pull-down) plus a 2-transistor inverter — 6 MOS devices, or 8 for a 3-input AND. There is no DC path in steady state, so static power is nearly zero.',
      'The universal gates are NAND (or NOR), not AND: from NANDs, NOT needs 1, AND needs 2, OR needs 3 and XOR needs 4; $AB=(A^{\\prime}+B^{\\prime})^{\\prime}$ and $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$.',
      'Unused inputs: every CMOS input must go to a fixed level — a spare AND input goes to 1 (VDD), since grounding it locks the output at 0. TTL AND/NAND inputs may be tied high or left open (not recommended); TTL OR/NOR spare inputs must be grounded.',
    ],
    ja: [
      '2 入力 AND は $L=AB$、A=B=1 のときだけ出力 1。特有形は D 形、GB/IEC は枠内に「&」、出力にバブルなし。74HC08 は独立した AND を 4 個内蔵し、VCC=14、GND=7。ピン配置は 74HC00／74HC32 と同じですが 74HC02 とは異なります。',
      'CMOS AND ＝ 4 素子の NAND コア（並列 PMOS 2 個のプルアップ＋直列 NMOS 2 個のプルダウン）＋2 素子のインバータ＝合計 6 素子。3 入力なら 8 素子です。定常状態で直流経路がなく、静的電力はほぼゼロです。',
      '万能ゲートは NAND（または NOR）であり、AND ではありません。NAND で NOT は 1 個、AND は 2 個、OR は 3 個、XOR は 4 個。$AB=(A^{\\prime}+B^{\\prime})^{\\prime}$、$(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$ です。',
      '未使用入力：CMOS は必ず固定レベルへ。AND の余った入力は 1（VDD）に接続し、グランドに落とすと出力が 0 に固定されます。TTL の AND／NAND は HIGH か開放（非推奨）、TTL の OR／NOR の余った入力は必ずグランドへ。',
    ],
    ko: [
      '2입력 AND는 $L=AB$이며 A=B=1일 때만 출력이 1입니다. 고유 기호는 D자 모양, GB/IEC 기호는 상자 안에 “&”이고 출력에 버블이 없습니다. 74HC08에는 독립된 AND 4개가 들어 있으며 VCC=14, GND=7입니다. 핀 배열은 74HC00/74HC32와 같지만 74HC02와는 다릅니다.',
      'CMOS AND = 4소자 NAND 핵심부(병렬 PMOS 2개 풀업 + 직렬 NMOS 2개 풀다운) + 2소자 인버터 = MOS 소자 6개이며, 3입력이면 8개입니다. 정상 상태에서 직류 경로가 없어 정적 전력은 거의 0입니다.',
      '만능 게이트는 AND가 아니라 NAND(또는 NOR)입니다. NAND로 NOT은 1개, AND는 2개, OR는 3개, XOR은 4개가 듭니다. $AB=(A^{\\prime}+B^{\\prime})^{\\prime}$, $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$입니다.',
      '안 쓰는 입력: CMOS는 반드시 고정 레벨에 연결하며, AND의 남는 입력은 1(VDD)에 묶습니다. 접지하면 출력이 0으로 고정됩니다. TTL AND/NAND는 HIGH 또는 열어 둘 수 있고(권장하지 않음), TTL OR/NOR의 남는 입력은 반드시 접지합니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '74HC08 中某个与门只使用了一个输入，另一个多余输入应如何处理？', en: 'One AND gate inside a 74HC08 uses only a single input. What should be done with the spare input?', ja: '74HC08 内の AND ゲートで入力 1 つだけを使うとき、余った入力はどうすべき？', ko: '74HC08 안의 AND 게이트에서 입력 하나만 쓸 때 남는 입력은 어떻게 처리해야 할까요?' },
      options: {
        zh: ['接到 VDD（逻辑 1）', '接到 GND（逻辑 0）', '直接悬空', '与输出端相连'],
        en: ['Tie it to VDD (logic 1)', 'Tie it to GND (logic 0)', 'Leave it floating', 'Connect it to the output'],
        ja: ['VDD（論理 1）に接続する', 'GND（論理 0）に接続する', 'そのまま浮かせる', '出力端に接続する'],
        ko: ['VDD(논리 1)에 연결한다', 'GND(논리 0)에 연결한다', '그대로 띄워 둔다', '출력단에 연결한다'],
      },
      answer: 0,
      explain: {
        zh: '接 1 时 $A\\cdot 1=A$，信号原样通过。接 0 会因 $A\\cdot 0=0$ 把输出锁死在 0；悬空会让 CMOS 栅极电位不定、功耗增大甚至误翻转；与输出相连会把输出反馈回输入，造成冲突或振荡。',
        en: 'Tying the spare input to 1 gives $A\\cdot 1=A$, so the signal passes unchanged. Tying it to 0 locks the output at 0 through $A\\cdot 0=0$; floating leaves the CMOS gate voltage undefined, raising power and risking false switching; connecting it to the output feeds the output back to the input, causing contention or oscillation.',
        ja: '1 に接続すると $A\\cdot 1=A$ となり、信号がそのまま通ります。0 に接続すると $A\\cdot 0=0$ で出力が 0 に固定されます。浮かせると CMOS ゲートの電位が不定になり、消費電力が増えて誤動作のおそれがあります。出力につなぐと出力を入力へ戻すことになり、競合や発振を起こします。',
        ko: '1에 연결하면 $A\\cdot 1=A$가 되어 신호가 그대로 통과합니다. 0에 연결하면 $A\\cdot 0=0$ 때문에 출력이 0으로 고정됩니다. 띄워 두면 CMOS 게이트 전압이 정해지지 않아 전력이 늘고 잘못 동작할 수 있습니다. 출력에 연결하면 출력이 입력으로 되돌아가 충돌이나 발진을 일으킵니다.',
      },
    },
    {
      question: { zh: '只用 2 输入与非门实现二输入与门 $L=AB$，最少需要几个？', en: 'What is the minimum number of 2-input NAND gates needed to build a 2-input AND, $L=AB$?', ja: '2 入力 NAND だけで 2 入力 AND $L=AB$ を作るには、最低何個必要？', ko: '2입력 NAND만으로 2입력 AND $L=AB$를 만들려면 최소 몇 개가 필요할까요?' },
      options: {
        zh: ['1 个', '3 个', '4 个', '2 个'],
        en: ['1', '3', '4', '2'],
        ja: ['1 個', '3 個', '4 個', '2 個'],
        ko: ['1개', '3개', '4개', '2개'],
      },
      answer: 3,
      explain: {
        zh: '两个 NAND：第一个输出 $(AB)^{\\prime}$，第二个把两个输入并接当作反相器，输出 $((AB)^{\\prime})^{\\prime}=AB$。1 个 NAND 只能得到 $(AB)^{\\prime}$；3 个是用 NAND 实现或门的数量；4 个是 4-NAND 异或门的数量。',
        en: 'Two NANDs: the first outputs $(AB)^{\\prime}$, and the second has its inputs tied as an inverter to produce $((AB)^{\\prime})^{\\prime}=AB$. One NAND gives only $(AB)^{\\prime}$; three is the count for an OR from NANDs; four is the count for a 4-NAND XOR.',
        ja: 'NAND 2 個です。1 個目が $(AB)^{\\prime}$ を出し、2 個目は入力をつないでインバータとして使えば $((AB)^{\\prime})^{\\prime}=AB$ になります。1 個では $(AB)^{\\prime}$ しか得られません。3 個は NAND で OR を作るときの数、4 個は NAND 4 個の XOR の数です。',
        ko: 'NAND 두 개입니다. 첫째가 $(AB)^{\\prime}$를 출력하고, 둘째는 입력을 묶어 인버터로 쓰면 $((AB)^{\\prime})^{\\prime}=AB$가 됩니다. 하나면 $(AB)^{\\prime}$밖에 못 얻습니다. 세 개는 NAND로 OR를 만들 때의 수이고, 네 개는 NAND 4개짜리 XOR의 수입니다.',
      },
    },
    {
      question: { zh: '标准二输入 CMOS 与门需要几只 MOS 管？', en: 'How many MOS transistors does a standard 2-input CMOS AND gate use?', ja: '標準的な 2 入力 CMOS AND ゲートは MOS 素子を何個使う？', ko: '표준 2입력 CMOS AND 게이트에는 MOS 소자가 몇 개 필요할까요?' },
      options: {
        zh: ['2 只：1 只 PMOS + 1 只 NMOS', '4 只：2 只 PMOS 并联 + 2 只 NMOS 串联', '6 只：4 只管的与非核心 + 2 只管的输出反相器', '8 只：两组 4 只管的与非门串联'],
        en: ['2: one PMOS plus one NMOS', '4: two parallel PMOS plus two series NMOS', '6: a 4-transistor NAND core plus a 2-transistor output inverter', '8: two 4-transistor NAND stages in series'],
        ja: ['2 個：PMOS 1 個＋NMOS 1 個', '4 個：並列 PMOS 2 個＋直列 NMOS 2 個', '6 個：4 素子の NAND コア＋2 素子の出力インバータ', '8 個：4 素子の NAND 2 段を直列'],
        ko: ['2개: PMOS 1개 + NMOS 1개', '4개: 병렬 PMOS 2개 + 직렬 NMOS 2개', '6개: 4소자 NAND 핵심부 + 2소자 출력 인버터', '8개: 4소자 NAND 두 단을 직렬 연결'],
      },
      answer: 2,
      explain: {
        zh: '静态 CMOS 一级天生反相，4 只管只能搭出与非门（选项 4 只是 NAND 核心，不是 AND），必须在后面加一级 2 管反相器才能得到同相的与逻辑，共 6 只；3 输入与门为 8 只。2 只只是一个反相器，8 只的“两级 NAND 串联”也不是与门（两级 NAND 级联并不等于 AND）。',
        en: 'A static CMOS stage is naturally inverting, so four transistors give a NAND (option B is the NAND core, not an AND). A 2-transistor inverter stage must follow to restore non-inverting AND logic, six devices in total; a 3-input AND uses eight. Two transistors are just an inverter, and eight transistors as two cascaded NANDs are not an AND either (NAND is not associative).',
        ja: '静的 CMOS の 1 段は本質的に反転型なので、4 素子では NAND しかできません（選択肢 2 は NAND コアであり AND ではありません）。非反転の AND にするには 2 素子のインバータ段を後ろに足す必要があり、合計 6 素子です。3 入力 AND は 8 素子になります。2 素子はインバータ 1 個だけであり、8 素子の「NAND 2 段直列」も AND ではありません（NAND に結合法則はありません）。',
        ko: '정적 CMOS 한 단은 본질적으로 반전형이라 4소자로는 NAND밖에 만들 수 없습니다(두 번째 선택지는 NAND 핵심부이지 AND가 아닙니다). 비반전 AND를 얻으려면 2소자 인버터 단을 뒤에 붙여야 하므로 모두 6소자이고, 3입력 AND는 8소자입니다. 2소자는 인버터 하나일 뿐이며, 8소자로 NAND 두 단을 직렬 연결한 것도 AND가 아닙니다(NAND에는 결합법칙이 없습니다).',
      },
    },
  ],
  related: ['not-gate', 'nand-gate', 'or-gate', 'nor-gate', 'xor-gate'],
  lab: { engine: 'logic-gate', config: { gate: 'and' } },
  model3d: { kind: 'dip', label: '74HC08', pins: 14, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第2章 逻辑代数基础（与运算与德摩根定律）',
    '数字电子技术 · 第3章 逻辑门电路（3.2 基本CMOS逻辑门电路）',
    '数字电子技术 · 第3章 逻辑门电路（3.3 CMOS 逻辑门电路的不同输出结构及参数）',
    '核心讲义 · 数电 二、逻辑门电路：CMOS、TTL 与接口',
    '核心讲义 · 数电 三、组合逻辑电路：74HC138译码器与逻辑门实现',
  ],
};

export default andGate;
