import type { ComponentDoc } from '../../types';

const xnorGate: ComponentDoc = {
  id: 'xnor-gate',
  course: 'digital',
  category: 'logic',
  chapter: 'digital-3',
  order: 24,
  level: 'core',
  name: { zh: '同或门', en: 'XNOR Gate', ja: 'XNORゲート（同値ゲート）', ko: 'XNOR 게이트(동치 게이트)' },
  alias: { zh: '同或 / 等价门 / 异或非 / XNOR / 74HC266', en: 'Exclusive-NOR / Equivalence gate / XNOR / 74HC266', ja: '同値ゲート / 排他的論理和の否定 / XNOR / 74HC266', ko: '동치 게이트 / 배타적 논리합의 부정 / XNOR / 74HC266' },
  symbol: 'xnor-gate',
  tagline: {
    zh: '相同出 1，不同出 0：它是一位“相等比较器”，两个输入一致就亮灯。',
    en: 'Same gives 1, different gives 0: a one-bit equality detector that lights up when the two inputs agree.',
    ja: '同じなら 1、異なれば 0：2 つの入力が一致したときに 1 を出す 1 ビットの「一致比較器」です。',
    ko: '같으면 1, 다르면 0: 두 입력이 일치할 때 1을 내는 1비트 ‘일치 비교기’입니다.',
  },
  analogy: {
    zh: '两名队员各举一块写有 0 或 1 的牌子，裁判只在两块牌相同（都 0 或都 1）时亮绿灯，一块 0 一块 1 就亮红灯。同或门就是这台“是否一致”的判定器：相同输出 1，不同输出 0。它和异或门互为反相——把异或结果加一个反相泡，就变成同或。',
    en: 'Two players each hold up a card marked 0 or 1, and the referee lights a green lamp only when the cards match (both 0 or both 1); one 0 and one 1 turns on the red lamp. An XNOR gate is exactly that “do they agree?” judge: equal inputs give 1, different inputs give 0. It is the complement of XOR — add one inversion bubble to an XOR output and you have XNOR.',
    ja: '2 人の選手がそれぞれ 0 か 1 を書いた札を掲げ、審判は 2 枚が一致したとき（0 と 0、または 1 と 1）だけ青信号を点け、0 と 1 なら赤信号を点けます。XNOR ゲートはまさにこの「一致したか」を判定する装置で、同じなら 1、違えば 0 を出します。XOR の反対の働きで、XOR の出力に反転バブルを 1 つ付ければ XNOR になります。',
    ko: '두 선수가 각각 0이나 1을 적은 카드를 들고, 심판은 두 카드가 같을 때(둘 다 0 또는 둘 다 1)만 초록불을 켜고 0과 1이면 빨간불을 켭니다. XNOR 게이트는 바로 이 ‘일치했는가?’를 판정하는 장치로, 같으면 1, 다르면 0을 출력합니다. XOR의 반대 동작이며, XOR 출력에 반전 버블을 하나 붙이면 XNOR가 됩니다.',
  },
  overview: {
    zh: '同或门（XNOR，Exclusive-NOR，又称等价门）是二输入逻辑门，逻辑表达式 $Y = A \\odot B = AB + A^{\\prime}B^{\\prime} = (A \\oplus B)^{\\prime}$：两个输入相同时输出 1，不同时输出 0。异或回答“是否不同”，同或则直接回答“是否相等”，因此它是 1 位相等比较器；比较两个 n 位字时，把每一位的同或结果相与（$E=\\prod_i(A_i\\odot B_i)$），全为 1 才表示两个字相等。同或还用于偶校验检查、锁相环的相位检测、条件反相（$A\\odot1=A$，$A\\odot0=A^{\\prime}$）以及曼彻斯特编码和时钟恢复电路。实际芯片 74HC266 在 14 脚封装内集成 4 个二输入同或门，但它的输出是开漏结构，必须外接上拉电阻才能输出高电平；同引脚的 74HC7266 才是推挽输出，而 74HC86 的引脚排列与它们不同。使用时还要注意：多个同或门级联得到的是奇偶性，并不等于“所有输入都相同”。',
    en: 'An XNOR gate (Exclusive-NOR, also called an equivalence gate) is a two-input logic gate with the expression $Y = A \\odot B = AB + A^{\\prime}B^{\\prime} = (A \\oplus B)^{\\prime}$: the output is 1 when the two inputs are equal and 0 when they differ. XOR answers “are they different?”, while XNOR directly answers “are they equal?” — so it is a one-bit equality comparator. To compare two n-bit words, AND the XNOR result of every bit pair ($E=\\prod_i(A_i\\odot B_i)$); only an all-ones result means the words are equal. XNOR also serves in even-parity checking, PLL phase detection, conditional inversion ($A\\odot1=A$, $A\\odot0=A^{\\prime}$), and Manchester decoding or clock recovery. The real 74HC266 packs four 2-input XNOR gates into a 14-pin package, but its outputs are open-drain and need external pull-up resistors to produce a HIGH level; the 74HC7266 is the push-pull part with the same pinout, while the 74HC86 has a different pin arrangement. One more caution: chaining several XNOR gates gives a parity-type result, not “all inputs are equal”.',
    ja: 'XNOR ゲート（排他的論理和の否定、同値ゲートとも呼ばれます）は 2 入力の論理ゲートで、論理式は $Y = A \\odot B = AB + A^{\\prime}B^{\\prime} = (A \\oplus B)^{\\prime}$ です。2 つの入力が同じなら出力 1、異なれば出力 0 になります。XOR が「違うか？」に答えるのに対し、XNOR は「等しいか？」に直接答えるので、1 ビットの一致比較器になります。n ビットの語を比較するには、各ビットの XNOR 結果を AND します（$E=\\prod_i(A_i\\odot B_i)$）。すべて 1 のときだけ 2 つの語は等しいと判定されます。XNOR はさらに偶数パリティ検査、PLL の位相比較、条件付き反転（$A\\odot1=A$、$A\\odot0=A^{\\prime}$）、マンチェスタ符号の復号やクロック再生にも使われます。実物の 74HC266 は 14 ピンパッケージに 2 入力 XNOR を 4 個内蔵しますが、出力はオープンドレイン構造なので HIGH を出すには外付けプルアップ抵抗が必要です。同じピン配置の 74HC7266 がプッシュプル出力で、74HC86 はピン配置が異なります。もう 1 つ注意しましょう。XNOR を多段につないでも「すべての入力が同じ」にはならず、パリティ的な結果になります。',
    ko: 'XNOR 게이트(배타적 논리합의 부정, 동치 게이트라고도 함)는 2입력 논리 게이트로, 논리식은 $Y = A \\odot B = AB + A^{\\prime}B^{\\prime} = (A \\oplus B)^{\\prime}$입니다. 두 입력이 같으면 출력 1, 다르면 출력 0입니다. XOR이 ‘다른가?’에 답한다면 XNOR은 ‘같은가?’에 직접 답하므로 1비트 일치 비교기입니다. n비트 단어를 비교하려면 각 비트의 XNOR 결과를 AND하면 됩니다($E=\\prod_i(A_i\\odot B_i)$). 모두 1일 때만 두 단어가 같습니다. XNOR은 짝수 패리티 검사, PLL 위상 검출, 조건부 반전($A\\odot1=A$, $A\\odot0=A^{\\prime}$), 맨체스터 복호와 클록 복원에도 쓰입니다. 실제 74HC266은 14핀 패키지에 2입력 XNOR 4개를 담고 있지만 출력이 오픈 드레인 구조라 HIGH를 내려면 외부 풀업 저항이 필요합니다. 같은 핀 배열의 74HC7266이 푸시풀 출력 버전이며, 74HC86은 핀 배열이 다릅니다. 한 가지 더 주의하세요. XNOR 여러 개를 이어 붙여도 ‘모든 입력이 같다’가 아니라 패리티 성격의 결과가 나옵니다.',
  },
  principle: [
    {
      title: { zh: '① 定义与真值表：相同为 1，不同为 0', en: '① Definition and truth table: equal gives 1, different gives 0', ja: '① 定義と真理値表：同じなら 1、異なれば 0', ko: '① 정의와 진리표: 같으면 1, 다르면 0' },
      text: {
        zh: '同或门是异或门的反相：$Y = A \\odot B = AB + A^{\\prime}B^{\\prime} = (A \\oplus B)^{\\prime}$。真值表四行：A=0、B=0 时 Y=1；A=0、B=1 时 Y=0；A=1、B=0 时 Y=0；A=1、B=1 时 Y=1。也就是说，两个输入“同号”时它输出 1，因此得名同或或等价门；逻辑符号是异或符号（限定符号“=1”）的输出端加一个反相泡。常用恒等式也很对称：$A\\odot0=A^{\\prime}$，$A\\odot1=A$，$A\\odot A=1$，$A\\odot A^{\\prime}=0$。',
        en: 'XNOR is the complement of XOR: $Y = A \\odot B = AB + A^{\\prime}B^{\\prime} = (A \\oplus B)^{\\prime}$. Its four-row truth table is: A=0, B=0 gives Y=1; A=0, B=1 gives Y=0; A=1, B=0 gives Y=0; A=1, B=1 gives Y=1. In other words it outputs 1 when the two inputs have the “same sign”, which is why it is called the equivalence gate; its symbol is the XOR symbol (qualifying sign “=1”) with an inversion bubble on the output. The handy identities are symmetric too: $A\\odot0=A^{\\prime}$, $A\\odot1=A$, $A\\odot A=1$, $A\\odot A^{\\prime}=0$.',
        ja: 'XNOR は XOR の反転です：$Y = A \\odot B = AB + A^{\\prime}B^{\\prime} = (A \\oplus B)^{\\prime}$。真理値表は 4 行で、A=0、B=0 なら Y=1、A=0、B=1 なら Y=0、A=1、B=0 なら Y=0、A=1、B=1 なら Y=1 です。つまり 2 つの入力が「同じ符号」のときに 1 を出すので同値ゲートと呼ばれ、記号は XOR の記号（限定記号「=1」）の出力に反転バブルを付けた形です。よく使う恒等式も対称的で、$A\\odot0=A^{\\prime}$、$A\\odot1=A$、$A\\odot A=1$、$A\\odot A^{\\prime}=0$ です。',
        ko: 'XNOR은 XOR의 반전입니다. $Y = A \\odot B = AB + A^{\\prime}B^{\\prime} = (A \\oplus B)^{\\prime}$입니다. 진리표는 네 줄로, A=0, B=0이면 Y=1, A=0, B=1이면 Y=0, A=1, B=0이면 Y=0, A=1, B=1이면 Y=1입니다. 즉 두 입력의 ‘부호가 같을 때’ 1을 출력하므로 동치 게이트라 부르며, 기호는 XOR 기호(한정 기호 ‘=1’)의 출력에 반전 버블을 붙인 모양입니다. 자주 쓰는 항등식도 대칭적입니다. $A\\odot0=A^{\\prime}$, $A\\odot1=A$, $A\\odot A=1$, $A\\odot A^{\\prime}=0$입니다.',
      },
    },
    {
      title: { zh: '② 门级实现：两个非门 + 两个与门 + 一个或门，或 5 个与非门', en: '② Gate-level realization: two NOTs, two ANDs and an OR — or five NANDs', ja: '② ゲートレベル構成：NOT 2 個＋AND 2 個＋OR 1 個、または NAND 5 個', ko: '② 게이트 레벨 구현: NOT 2개 + AND 2개 + OR 1개, 또는 NAND 5개' },
      text: {
        zh: '直接把“相同”写成积之和：$Y = AB + A^{\\prime}B^{\\prime}$。用两个非门产生 $A^{\\prime}$、$B^{\\prime}$，两个与门分别得到 $AB$ 和 $A^{\\prime}B^{\\prime}$，再用一个或门合并，共 5 个门。代入 A=1、B=1：$A^{\\prime}=0$、$B^{\\prime}=0$，$AB=1$、$A^{\\prime}B^{\\prime}=0$，或门输出 1；A=1、B=0 时两项都为 0，输出 0。也可以把它看成“异或之后再取反”：先按上一节用 4 个 NAND 搭出异或，再接 1 个输入并接的 NAND 作反相器，共 5 个二输入 NAND；由于一片 74HC00 只有 4 个 NAND，纯 NAND 实现 XNOR 需要跨两片（或用 74HC86 加反相器）。',
        en: 'Write “equal” directly as a sum of products: $Y = AB + A^{\\prime}B^{\\prime}$. Two NOT gates generate $A^{\\prime}$ and $B^{\\prime}$, two AND gates form $AB$ and $A^{\\prime}B^{\\prime}$, and one OR gate combines them — five gates. Check A=1, B=1: $A^{\\prime}=0$, $B^{\\prime}=0$, so $AB=1$ and $A^{\\prime}B^{\\prime}=0$, and the OR outputs 1; with A=1, B=0 both product terms are 0 and the output is 0. You can also see it as “XOR followed by an inverter”: build XOR from four NANDs as above and add one more NAND with its inputs tied as an inverter, five 2-input NANDs in total. Because a 74HC00 holds only four NANDs, a NAND-only XNOR spills into a second chip (or use a 74HC86 plus an inverter).',
        ja: '「同じ」をそのまま積和形に書くと $Y = AB + A^{\\prime}B^{\\prime}$ です。NOT 2 個で $A^{\\prime}$、$B^{\\prime}$ を作り、AND 2 個で $AB$ と $A^{\\prime}B^{\\prime}$ を求め、OR 1 個でまとめると合計 5 ゲートです。A=1、B=1 を代入すると $A^{\\prime}=0$、$B^{\\prime}=0$ なので $AB=1$、$A^{\\prime}B^{\\prime}=0$ となり、OR の出力は 1 です。A=1、B=0 では両方の積項が 0 になり、出力は 0 です。また「XOR の後にインバータ」と見ることもできます。前節のように NAND 4 個で XOR を作り、入力をつないだ NAND をもう 1 個インバータとして足せば、2 入力 NAND は合計 5 個です。74HC00 は NAND を 4 個しか持たないので、NAND だけで XNOR を作ると 2 チップにまたがります（74HC86 とインバータを使う手もあります）。',
        ko: '‘같다’를 곱의 합으로 바로 쓰면 $Y = AB + A^{\\prime}B^{\\prime}$입니다. NOT 게이트 두 개로 $A^{\\prime}$, $B^{\\prime}$을 만들고, AND 두 개로 $AB$와 $A^{\\prime}B^{\\prime}$을 구한 뒤 OR 하나로 합치면 모두 5개 게이트입니다. A=1, B=1을 넣으면 $A^{\\prime}=0$, $B^{\\prime}=0$이라 $AB=1$, $A^{\\prime}B^{\\prime}=0$이고 OR 출력은 1입니다. A=1, B=0이면 두 곱 항이 모두 0이라 출력은 0입니다. ‘XOR 뒤에 인버터’로 볼 수도 있습니다. 앞 절처럼 NAND 네 개로 XOR을 만들고 입력을 묶은 NAND 하나를 인버터로 더하면 2입력 NAND는 모두 다섯 개입니다. 74HC00 한 칩에는 NAND가 네 개뿐이라 NAND만으로 XNOR을 만들면 두 칩에 걸치게 됩니다(74HC86과 인버터를 쓰는 방법도 있습니다).',
      },
    },
    {
      title: { zh: '③ CMOS 内部与 74HC266 的开漏输出：为什么必须接上拉', en: '③ Inside CMOS and the 74HC266 open-drain output: why a pull-up is mandatory', ja: '③ CMOS 内部と 74HC266 のオープンドレイン出力：プルアップが必須な理由', ko: '③ CMOS 내부와 74HC266 오픈 드레인 출력: 풀업이 반드시 필요한 이유' },
      text: {
        zh: '若用完整的静态 CMOS 复合门实现同或，$Y=AB+A^{\\prime}B^{\\prime}$ 的反函数是 $Y^{\\prime}=A^{\\prime}B+AB^{\\prime}$：下拉网络用两条并联的串联 NMOS 支路（$A^{\\prime}$ 串 B、A 串 $B^{\\prime}$），上拉网络为对偶——两组并联 PMOS 串联（第一组栅极接 $A^{\\prime}$、B，第二组接 A、$B^{\\prime}$），核心 8 只管加输入反相器 4 只，共 12 只 MOS 管。若想少用管子，可用传输门方案：让 TG1 在 B=1 时把 A 送到输出、TG2 在 B=0 时把 A′ 送到输出，两输出并接即得 $Y=AB+A^{\\prime}B^{\\prime}$（相当于把异或传输门方案的控制极性对调，或在异或输出后再加一级反相器），含 $A^{\\prime}$、$B^{\\prime}$ 反相器约 8–10 只 MOS 管。若想少用管子，可用传输门方案：让 TG1 在 B=1 时把 A 送到输出、TG2 在 B=0 时把 A′ 送到输出，两输出并接即得 $Y=AB+A^{\\prime}B^{\\prime}$（相当于把异或传输门方案的控制极性对调，或在异或输出后再加一级反相器），含 $A^{\\prime}$、$B^{\\prime}$ 反相器约 8–10 只 MOS 管。但 74HC266 用的不是推挽输出，而是开漏（open-drain）输出级：输出端只有一个下拉 NMOS 管，输入相等（同或结果为 1）时它截止，输出呈高阻 Z，靠外接上拉电阻把电平拉高；输入不同（结果为 0）时它导通，把输出拉到低电平 L。数据手册的真值表因此写成：00→Z、01→L、10→L、11→Z——表中的 Z 不是逻辑结果，而是输出管截止的状态；接上上拉电阻后，Z 被拉成高电平，整体才表现为同或。没接上拉时，输入相等时输出端既不拉高也不拉低，万用表测到的电压不确定，这是新手最常遇到的“芯片像坏了”的原因。',
        en: 'A full static CMOS compound XNOR would take $Y^{\\prime}=A^{\\prime}B+AB^{\\prime}$ as its pull-down function: two parallel branches of series NMOS devices ($A^{\\prime}$ in series with B, and A in series with $B^{\\prime}$). The pull-up is the dual — two parallel PMOS groups in series, the first gated by $A^{\\prime}$ and B, the second by A and $B^{\\prime}$ — giving 8 core transistors plus 4 for the input inverters, 12 MOS devices. A leaner transmission-gate version is also possible: let TG1 pass A to the output when B=1 and TG2 pass A′ when B=0; tying the two outputs gives $Y=AB+A^{\\prime}B^{\\prime}$ (the XOR transmission-gate scheme with the control polarity swapped, or with an extra output inverter), about 8–10 MOS devices including the $A^{\\prime}$ and $B^{\\prime}$ inverters. The 74HC266, however, does not use a push-pull output: its output stage is open-drain, with only a pull-down NMOS. When the inputs are equal (the XNOR result is 1), that transistor is off and the pin sits at high impedance Z, waiting for an external pull-up resistor to bring it high; when the inputs differ (result 0), it conducts and pulls the output low (L). The datasheet truth table is therefore 00→Z, 01→L, 10→L, 11→Z: Z is not the logic answer but the state of the output transistor being off. Add the pull-up and Z becomes HIGH, so the pin then behaves as XNOR. Without a pull-up, equal inputs leave the output undriven and a meter reads an undefined voltage — the classic “the new chip seems dead” beginner trap.',
        ja: '完全な静的 CMOS 複合ゲートで XNOR を作るなら、$Y=AB+A^{\\prime}B^{\\prime}$ の反関数 $Y^{\\prime}=A^{\\prime}B+AB^{\\prime}$ をプルダウン網で実現します。直列 NMOS の並列 2 枝（$A^{\\prime}$ と B の直列、A と $B^{\\prime}$ の直列）です。プルアップ網はその双対で、並列 PMOS の 2 群を直列にします。1 群目は $A^{\\prime}$ と B、2 群目は A と $B^{\\prime}$ でゲートを駆動し、コア 8 素子に入力インバータ 4 素子を加えた 12 素子になります。もっと少ない素子で作るならトランスミッションゲート方式があります。TG1 は B=1 のとき A を出力へ、TG2 は B=0 のとき $A^{\\prime}$ を出力へ伝え、2 つの出力を並接すれば $Y=AB+A^{\\prime}B^{\\prime}$ になります（XOR のトランスミッションゲート方式の制御極性を入れ替えるか、XOR 出力にもう 1 段インバータを足す形です）。$A^{\\prime}$、$B^{\\prime}$ のインバータを含めて約 8〜10 素子です。ところが 74HC266 はプッシュプル出力ではなく、オープンドレイン出力です。出力段にはプルダウン用の NMOS しかなく、入力が等しい（XNOR の結果が 1）ときはこの素子が遮断して出力はハイインピーダンス Z になり、外付けのプルアップ抵抗が HIGH を作ります。入力が異なる（結果が 0）ときは導通して出力を LOW（L）に引きます。そのためデータシートの真理値表は 00→Z、01→L、10→L、11→Z と書かれています。Z は論理結果ではなく出力素子が遮断した状態です。プルアップ抵抗を付ければ Z が HIGH に引き上げられ、全体として XNOR 動作になります。プルアップがないと、入力が等しいときに出力はどちらにも駆動されず、テスターの電圧は不定になります。これは初心者が「新しいチップが壊れている」と勘違いしやすい典型的な落とし穴です。',
        ko: '완전한 정적 CMOS 복합 게이트로 XNOR을 만들면 $Y=AB+A^{\\prime}B^{\\prime}$의 반함수 $Y^{\\prime}=A^{\\prime}B+AB^{\\prime}$을 풀다운 망으로 구현합니다. 직렬 NMOS 두 갈래를 병렬로 놓은 형태($A^{\\prime}$과 B 직렬, A와 $B^{\\prime}$ 직렬)입니다. 풀업 망은 그 쌍대로 병렬 PMOS 두 묶음을 직렬로 연결합니다. 첫 묶음은 $A^{\\prime}$과 B, 둘째 묶음은 A와 $B^{\\prime}$으로 게이트를 구동하며, 핵심 8소자에 입력 인버터 4소자를 더해 12소자입니다. 소자를 줄이려면 전송 게이트 방식을 쓸 수 있습니다. TG1은 B=1일 때 A를, TG2는 B=0일 때 $A^{\\prime}$을 출력으로 보내고 두 출력을 묶으면 $Y=AB+A^{\\prime}B^{\\prime}$이 됩니다(XOR 전송 게이트 방식의 제어 극성을 바꾼 것이거나 XOR 출력에 인버터를 한 단 더한 형태). $A^{\\prime}$, $B^{\\prime}$ 인버터를 포함해 약 8~10소자입니다. 소자를 줄이려면 전송 게이트 방식을 쓸 수 있습니다. TG1은 B=1일 때 A를, TG2는 B=0일 때 $A^{\\prime}$을 출력으로 보내고 두 출력을 묶으면 $Y=AB+A^{\\prime}B^{\\prime}$이 됩니다(XOR 전송 게이트 방식의 제어 극성을 바꾼 것이거나 XOR 출력에 인버터를 한 단 더한 형태). $A^{\\prime}$, $B^{\\prime}$ 인버터를 포함해 약 8~10소자입니다. 그런데 74HC266은 푸시풀 출력이 아니라 오픈 드레인 출력입니다. 출력단에 풀다운 NMOS만 있어, 입력이 같을 때(XNOR 결과 1) 이 소자가 차단되어 출력이 하이 임피던스 Z가 되고 외부 풀업 저항이 HIGH를 만듭니다. 입력이 다를 때(결과 0)에는 도통해 출력을 LOW(L)로 당깁니다. 그래서 데이터시트 진리표는 00→Z, 01→L, 10→L, 11→Z로 적혀 있습니다. Z는 논리 결과가 아니라 출력 소자가 차단된 상태입니다. 풀업 저항을 달면 Z가 HIGH로 끌어올려져 전체가 XNOR로 동작합니다. 풀업이 없으면 입력이 같을 때 출력이 어느 쪽으로도 구동되지 않아 테스터 전압이 불확정해집니다. 초보자가 ‘새 칩이 고장 난 것 같다’고 오해하기 쉬운 대표적인 함정입니다.',
      },
    },
    {
      title: { zh: '④ 相等比较与“线与”：开漏同或的数值例子', en: '④ Equality comparison and wired-AND: a worked open-drain XNOR example', ja: '④ 一致比較とワイヤード AND：オープンドレイン XNOR の計算例', ko: '④ 일치 비교와 유선 AND: 오픈 드레인 XNOR 계산 예' },
      text: {
        zh: '同或是一位相等比较器：比较 4 位字 A=1010 与 B=1001，从高位到低位逐位同或得 $1\\odot1=1$、$0\\odot0=1$、$1\\odot0=0$、$0\\odot1=0$，即 1100；再把四位相与，$1\\cdot1\\cdot0\\cdot0=0$，判定两数不相等（实际相差 1）。若 A=B=1010，四位同或为 1111，相与为 1，判定相等。妙处在于 74HC266 的开漏输出可以直接“线与”：把 4 个同或输出并在一起、共用一只 10 kΩ 上拉电阻到 5 V，就自动完成了相与——只要有一对不同，该门的输出管导通把公共节点拉低；只有四对全相同，4 个输出管才全部截止，公共节点被上拉为高。用数值估算：4 个关断输出漏电最大约 $4\\times0.5\\ \\mu A=2\\ \\mu A$，加上后级输入漏电约 1 μA，10 kΩ 上的压降约 $10\\ \\text{k}\\Omega\\times3\\ \\mu A=30\\ \\text{mV}$，节点电压约 4.97 V，仍远高于 74HC 的高电平下限 3.5 V。若有一对不等，导通管只需灌入约 $5\\ \\text{V}/10\\ \\text{k}\\Omega=0.5\\ \\text{mA}$，公共节点被拉到接近 0 V，可靠地判为“不相等”。',
        en: 'XNOR is a one-bit equality comparator: compare the 4-bit words A=1010 and B=1001. Bit by bit from MSB to LSB, $1\\odot1=1$, $0\\odot0=1$, $1\\odot0=0$, $0\\odot1=0$, giving 1100; ANDing the four bits gives $1\\cdot1\\cdot0\\cdot0=0$, so the words are unequal (they differ by 1). If A=B=1010, the four XNOR bits are 1111 and their AND is 1, so they are equal. The beauty of the 74HC266 open-drain output is that it can be wired-ANDed directly: tie the four XNOR outputs together with a single 10 kΩ pull-up to 5 V, and the AND happens on the wire — any mismatching pair turns its output transistor on and pulls the shared node low; only when all four pairs match do all four pull-downs stay off and the node rise high. Numerically, four off outputs leak at most about $4\\times0.5\\ \\mu A=2\\ \\mu A$, plus roughly 1 μA of receiver input leakage; the drop across 10 kΩ is about $10\\ \\text{k}\\Omega\\times3\\ \\mu A=30\\ \\text{mV}$, leaving about 4.97 V, far above the 74HC HIGH threshold of 3.5 V. With one mismatching pair, the conducting output sinks only about $5\\ \\text{V}/10\\ \\text{k}\\Omega=0.5\\ \\text{mA}$ and pulls the node close to 0 V, reliably reporting “not equal”.',
        ja: 'XNOR は 1 ビットの一致比較器です。4 ビットの語 A=1010 と B=1001 を比べると、最上位から順に $1\\odot1=1$、$0\\odot0=1$、$1\\odot0=0$、$0\\odot1=0$ で 1100 になります。4 ビットを AND すると $1\\cdot1\\cdot0\\cdot0=0$ で不一致（実際の差は 1）と判定されます。A=B=1010 なら 4 ビットの XNOR は 1111、AND は 1 で一致です。74HC266 のオープンドレイン出力の利点は、そのままワイヤード AND にできることです。4 つの XNOR 出力を束ね、10 kΩ のプルアップ抵抗 1 本で 5 V に上げれば、不一致のペアの出力素子が導通して共通ノードを LOW に引き、4 ペアすべて一致したときだけ 4 つの出力素子がすべて遮断してノードが HIGH になります。数値で見積もると、遮断中の 4 出力の漏れ電流は最大で約 $4\\times0.5\\ \\mu A=2\\ \\mu A$、後段入力の漏れを約 1 μA 加えると、10 kΩ での電圧降下は約 $10\\ \\text{k}\\Omega\\times3\\ \\mu A=30\\ \\text{mV}$、ノード電圧は約 4.97 V で、74HC の HIGH 下限 3.5 V を大きく上回ります。1 ペアでも不一致なら、導通した出力は約 $5\\ \\text{V}/10\\ \\text{k}\\Omega=0.5\\ \\text{mA}$ を吸い込むだけでノードをほぼ 0 V に引き下げ、「不一致」を確実に表します。',
        ko: 'XNOR은 1비트 일치 비교기입니다. 4비트 단어 A=1010과 B=1001을 비교하면 최상위부터 $1\\odot1=1$, $0\\odot0=1$, $1\\odot0=0$, $0\\odot1=0$이라 1100이 됩니다. 네 비트를 AND하면 $1\\cdot1\\cdot0\\cdot0=0$이므로 두 수는 다르다고 판정합니다(실제 차이는 1). A=B=1010이면 네 비트 XNOR이 1111이고 AND는 1이라 같습니다. 74HC266 오픈 드레인 출력의 장점은 그대로 유선 AND로 쓸 수 있다는 점입니다. XNOR 출력 네 개를 묶고 10 kΩ 풀업 저항 하나로 5 V에 올리면, 어느 한 쌍이라도 다를 때 그 출력 소자가 도통해 공통 노드를 LOW로 당기고, 네 쌍이 모두 같을 때만 출력 소자 네 개가 모두 차단되어 노드가 HIGH로 올라갑니다. 수치로 어림하면 차단된 출력 네 개의 누설 전류는 최대 약 $4\\times0.5\\ \\mu A=2\\ \\mu A$이고 후단 입력 누설 약 1 μA를 더하면 10 kΩ 양단 전압 강하는 약 $10\\ \\text{k}\\Omega\\times3\\ \\mu A=30\\ \\text{mV}$라 노드 전압은 약 4.97 V로 74HC HIGH 하한 3.5 V를 크게 웃돕니다. 한 쌍이라도 다르면 도통한 출력은 약 $5\\ \\text{V}/10\\ \\text{k}\\Omega=0.5\\ \\text{mA}$만 흘려도 노드를 거의 0 V로 끌어내려 ‘다름’을 확실히 표시합니다.',
      },
    },
    {
      title: { zh: '⑤ 真实芯片 74HC266/74HC7266：引脚、速度与系统应用', en: '⑤ The real 74HC266/74HC7266: pins, speed and system uses', ja: '⑤ 実物の 74HC266/74HC7266：ピン、速度、システム応用', ko: '⑤ 실제 칩 74HC266/74HC7266: 핀, 속도, 시스템 응용' },
      text: {
        zh: '74HC266 的引脚并非“标准四路门”排法：引脚 1、2 是 1A、1B，引脚 3 是 1Y；引脚 4 却是第 2 路的输出 2Y，输入 2A、2B 在引脚 5、6；右侧 8、9 是 3A、3B，10 是 3Y；11 是 4Y，12、13 是 4A、4B；GND=7，VCC=14。电源 2–6 V，在 VCC=4.5 V、CL=50 pF、RL=1 kΩ 时传输延迟典型约 13 ns，低电平灌电流额定 4 mA，静态电流 ICC 最大 20 µA（6 V）。由于输出是开漏，它的速度还受上拉电阻与负载电容限制：若 10 kΩ 上拉带 50 pF 负载，上升时间约 $2.2R_PC_L=2.2\\times10\\ \\text{k}\\Omega\\times50\\ \\text{pF}\\approx1.1\\ \\mu s$，比 13 ns 的门延迟慢了两个数量级；要高速工作，要么减小上拉（灌电流又会逼近 4 mA 上限），要么直接改用同引脚的推挽型号 74HC7266。系统里，74HC266 适合做“任一位不等就拉低报警线”的多位相等检测、偶校验检查和鉴相；74HC7266 则适合普通需要主动推高、推低的同或逻辑。未用输入必须接 VCC 或 GND，VCC 引脚旁放 0.1 μF 去耦电容。',
        en: 'The 74HC266 does not follow the “standard quad gate” pinout: pins 1 and 2 are 1A and 1B, pin 3 is 1Y, but pin 4 is the channel-2 output 2Y while inputs 2A and 2B are on pins 5 and 6. On the right side, pins 8 and 9 are 3A and 3B, pin 10 is 3Y, pin 11 is 4Y, and pins 12 and 13 are 4A and 4B; GND is pin 7 and VCC is pin 14. It runs from 2–6 V, has a typical propagation delay of about 13 ns at VCC=4.5 V, CL=50 pF and RL=1 kΩ, sinks 4 mA, and draws at most 20 µA of quiescent current at 6 V. Because the output is open-drain, speed also depends on the pull-up resistor and load capacitance: a 10 kΩ pull-up with 50 pF rises in about $2.2R_PC_L=2.2\\times10\\ \\text{k}\\Omega\\times50\\ \\text{pF}\\approx1.1\\ \\mu s$, two orders of magnitude slower than the 13 ns gate delay. For speed, either reduce the pull-up — which pushes the sink current toward the 4 mA limit — or switch to the pin-compatible push-pull 74HC7266. In systems the 74HC266 shines in multi-bit equality detectors whose shared wired-AND alarm line goes low if any bit differs, even-parity checkers and phase detectors; the 74HC7266 suits ordinary XNOR logic that must actively drive both HIGH and LOW. Tie every unused input to VCC or GND, and place a 0.1 μF decoupling capacitor next to VCC.',
        ja: '74HC266 のピン配置は「標準的な 4 回路ゲート」の並びではありません。1、2 番ピンが 1A、1B、3 番ピンが 1Y ですが、4 番ピンはチャネル 2 の出力 2Y で、入力 2A、2B は 5、6 番ピンです。右側は 8、9 番ピンが 3A、3B、10 番ピンが 3Y、11 番ピンが 4Y、12、13 番ピンが 4A、4B です。GND は 7 番ピン、VCC は 14 番ピンです。電源は 2〜6 V、VCC=4.5 V、CL=50 pF、RL=1 kΩ での伝搬遅延は典型約 13 ns、低レベル灌流定格は 4 mA、静的電流 ICC は 6 V で最大 20 µA です。出力がオープンドレインなので、速度はプルアップ抵抗と負荷容量にも左右されます。10 kΩ のプルアップに 50 pF を付けると立ち上がり時間は約 $2.2R_PC_L=2.2\\times10\\ \\text{k}\\Omega\\times50\\ \\text{pF}\\approx1.1\\ \\mu s$ で、13 ns のゲート遅延より 2 桁も遅くなります。高速にするにはプルアップを小さくする（灌流電流が 4 mA の上限に近づく）か、同じピン配置のプッシュプル品 74HC7266 に替えるのが賢明です。システムでは、74HC266 は「どのビットが違っても共通のアラーム線を LOW に引く」多ビット一致検出、偶数パリティ検査、位相比較に向いています。74HC7266 は HIGH と LOW を能動的に駆動したい通常の XNOR 論理に向いています。未使用入力は VCC か GND に接続し、VCC ピンのそばに 0.1 μF のデカップリングコンデンサを置きます。',
        ko: '74HC266의 핀 배열은 ‘표준 4채널 게이트’ 배열이 아닙니다. 1, 2번 핀이 1A, 1B이고 3번 핀이 1Y이지만, 4번 핀은 채널 2의 출력 2Y이며 입력 2A, 2B는 5, 6번 핀입니다. 오른쪽은 8, 9번이 3A, 3B, 10번이 3Y, 11번이 4Y, 12, 13번이 4A, 4B입니다. GND는 7번, VCC는 14번 핀입니다. 전원은 2~6 V이고 VCC=4.5 V, CL=50 pF, RL=1 kΩ에서 전파 지연은 보통 약 13 ns, 저전압 싱크 정격은 4 mA, 정적 전류 ICC는 6 V에서 최대 20 µA입니다. 출력이 오픈 드레인이라 속도는 풀업 저항과 부하 커패시턴스에도 좌우됩니다. 10 kΩ 풀업에 50 pF를 달면 상승 시간이 약 $2.2R_PC_L=2.2\\times10\\ \\text{k}\\Omega\\times50\\ \\text{pF}\\approx1.1\\ \\mu s$로 13 ns 게이트 지연보다 두 자릿수나 느려집니다. 고속으로 쓰려면 풀업을 줄이거나(싱크 전류가 4 mA 한계에 가까워짐) 같은 핀 배열의 푸시풀 제품 74HC7266으로 바꾸는 편이 낫습니다. 시스템에서는 74HC266이 ‘어느 비트라도 다르면 공통 알람 선을 LOW로 당기는’ 다비트 일치 검출, 짝수 패리티 검사, 위상 검출에 알맞고, 74HC7266은 HIGH와 LOW를 능동적으로 구동해야 하는 일반 XNOR 논리에 알맞습니다. 안 쓰는 입력은 VCC나 GND에 연결하고 VCC 핀 옆에 0.1 μF 디커플링 커패시터를 두세요.',
      },
    },
  ],
  pins: [
    { name: '1A', role: { zh: '第 1 个同或门的输入 A（引脚 1）；与 1B 相同时 1Y 输出高电平（需外接上拉）。', en: 'Input A of XNOR gate 1 (pin 1); when it matches 1B, 1Y is HIGH (with an external pull-up).', ja: 'XNOR ゲート 1 の入力 A（1 番ピン）。1B と一致すると 1Y が HIGH になります（外付けプルアップが必要）。', ko: 'XNOR 게이트 1의 입력 A(1번 핀). 1B와 일치하면 1Y가 HIGH가 됩니다(외부 풀업 필요).' } },
    { name: '1B', role: { zh: '第 1 个同或门的输入 B（引脚 2）；与 1A 完全对等。', en: 'Input B of XNOR gate 1 (pin 2); logically identical in weight to 1A.', ja: 'XNOR ゲート 1 の入力 B（2 番ピン）。1A と論理的に完全に対等です。', ko: 'XNOR 게이트 1의 입력 B(2번 핀)로 1A와 논리적으로 완전히 대등합니다.' } },
    { name: '1Y', role: { zh: '第 1 个同或门的开漏输出（引脚 3）：$1Y=1A\\odot1B$；必须经上拉电阻接到 VCC 才能得到高电平。', en: 'Open-drain output of XNOR gate 1 (pin 3): $1Y=1A\\odot1B$; it must be pulled up to VCC through a resistor to give a HIGH level.', ja: 'XNOR ゲート 1 のオープンドレイン出力（3 番ピン）：$1Y=1A\\odot1B$。HIGH を得るにはプルアップ抵抗で VCC へ接続する必要があります。', ko: 'XNOR 게이트 1의 오픈 드레인 출력(3번 핀): $1Y=1A\\odot1B$. HIGH 레벨을 얻으려면 풀업 저항으로 VCC에 연결해야 합니다.' } },
    { name: '2Y', role: { zh: '第 2 个同或门的开漏输出（引脚 4，注意输出在输入之前！）；第 2 路的输入 2A、2B 在引脚 5、6。', en: 'Open-drain output of XNOR gate 2 (pin 4 — output comes before the inputs!); its inputs 2A and 2B are on pins 5 and 6.', ja: 'XNOR ゲート 2 のオープンドレイン出力（4 番ピン。入力より先に出力が来る点に注意）。入力 2A、2B は 5、6 番ピンです。', ko: 'XNOR 게이트 2의 오픈 드레인 출력(4번 핀, 입력보다 출력이 먼저 나오는 점에 주의!). 입력 2A, 2B는 5, 6번 핀입니다.' } },
    { name: '2A', role: { zh: '第 2 个同或门的输入 A（引脚 5）。', en: 'Input A of XNOR gate 2 (pin 5).', ja: 'XNOR ゲート 2 の入力 A（5 番ピン）。', ko: 'XNOR 게이트 2의 입력 A(5번 핀)입니다.' } },
    { name: '2B', role: { zh: '第 2 个同或门的输入 B（引脚 6）。', en: 'Input B of XNOR gate 2 (pin 6).', ja: 'XNOR ゲート 2 の入力 B（6 番ピン）。', ko: 'XNOR 게이트 2의 입력 B(6번 핀)입니다.' } },
    { name: 'GND', role: { zh: '接地端（引脚 7）：0 V 参考点；右侧 8–13 脚为第 3、4 个门：3A(8)、3B(9)、3Y(10)、4Y(11)、4A(12)、4B(13)。', en: 'Ground (pin 7): the 0 V reference; pins 8–13 on the right side carry gates 3 and 4: 3A(8), 3B(9), 3Y(10), 4Y(11), 4A(12), 4B(13).', ja: 'グランド（7 番ピン）：0 V の基準。右側 8〜13 番ピンはゲート 3、4 で、3A(8)、3B(9)、3Y(10)、4Y(11)、4A(12)、4B(13) です。', ko: '접지(7번 핀): 0 V 기준입니다. 오른쪽 8~13번 핀은 게이트 3, 4이며 3A(8), 3B(9), 3Y(10), 4Y(11), 4A(12), 4B(13)입니다.' } },
    { name: 'VCC', role: { zh: '正电源端（引脚 14）：74HC 系列 2–6 V（典型 5 V）；紧靠引脚放 0.1 μF 去耦电容到 GND。', en: 'Positive supply (pin 14): 2–6 V for 74HC (5 V typical); place a 0.1 μF decoupling capacitor to GND right next to it.', ja: '正電源（14 番ピン）：74HC は 2〜6 V（典型 5 V）。すぐ近くに 0.1 μF のデカップリングコンデンサを GND へ入れます。', ko: '양의 전원(14번 핀): 74HC는 2~6 V(보통 5 V)이며, 바로 옆에 0.1 μF 디커플링 커패시터를 GND로 연결합니다.' } },
  ],
  specs: [
    { label: { zh: '逻辑功能', en: 'Logic function', ja: '論理機能', ko: '논리 기능' }, value: { zh: '$Y=A\\odot B=AB+A^{\\prime}B^{\\prime}=(A\\oplus B)^{\\prime}$（外接上拉时）；相同出 1、不同出 0', en: '$Y=A\\odot B=AB+A^{\\prime}B^{\\prime}=(A\\oplus B)^{\\prime}$ (with pull-up); 1 when equal, 0 when different', ja: '$Y=A\\odot B=AB+A^{\\prime}B^{\\prime}=(A\\oplus B)^{\\prime}$（プルアップ時）。同じなら 1、異なれば 0', ko: '$Y=A\\odot B=AB+A^{\\prime}B^{\\prime}=(A\\oplus B)^{\\prime}$(풀업 시). 같으면 1, 다르면 0' } },
    { label: { zh: '电源电压 VCC', en: 'Supply voltage VCC', ja: '電源電圧 VCC', ko: '전원 전압 VCC' }, value: { zh: '74HC266：2.0–6.0 V（5 V 典型，3.3 V 也可工作）', en: '74HC266: 2.0–6.0 V (5 V typical; works at 3.3 V too)', ja: '74HC266：2.0〜6.0 V（典型 5 V、3.3 V でも動作）', ko: '74HC266: 2.0~6.0 V(보통 5 V, 3.3 V에서도 동작)' } },
    { label: { zh: '输出结构', en: 'Output structure', ja: '出力構造', ko: '출력 구조' }, value: { zh: '开漏（open-drain），高电平靠外接上拉电阻到 VCC；IOL 额定 4 mA（4.5 V），高阻漏电典型 0.01 μA、最大 ±0.5 μA（25 °C、6 V）', en: 'Open-drain: HIGH comes from an external pull-up resistor to VCC; IOL rated 4 mA at 4.5 V; off-state leakage 0.01 µA typical, ±0.5 µA max (25 °C, 6 V)', ja: 'オープンドレイン。HIGH は VCC への外付けプルアップ抵抗で作ります。IOL 定格 4 mA（4.5 V）、遮断時漏れ電流は典型 0.01 μA、最大 ±0.5 μA（25 °C、6 V）', ko: '오픈 드레인. HIGH는 VCC로 연결한 외부 풀업 저항이 만듭니다. IOL 정격 4 mA(4.5 V), 차단 시 누설 전류는 보통 0.01 μA, 최대 ±0.5 μA(25 °C, 6 V)' } },
    { label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延時間 tpd', ko: '전파 지연 tpd' }, value: { zh: '约 13 ns（4.5 V、CL=50 pF、RL=1 kΩ、25 °C 典型）；实际上升沿还取决于上拉电阻与负载电容', en: 'About 13 ns at 4.5 V, CL=50 pF, RL=1 kΩ, 25 °C typical; the actual rising edge also depends on pull-up resistor and load capacitance', ja: '約 13 ns（4.5 V、CL=50 pF、RL=1 kΩ、25 °C の典型値）。実際の立ち上がりはプルアップ抵抗と負荷容量にも依存します', ko: '4.5 V, CL=50 pF, RL=1 kΩ, 25 °C에서 약 13 ns(보통값). 실제 상승 에지는 풀업 저항과 부하 커패시턴스에도 좌우됩니다' } },
    { label: { zh: '静态功耗与封装', en: 'Static power and package', ja: '静的電力とパッケージ', ko: '정적 전력과 패키지' }, value: { zh: 'ICC 最大 20 µA（6 V，空载）；14 脚 DIP/SOIC 内集成 4 个独立二输入同或门；同引脚推挽替代型号为 74HC7266', en: 'ICC 20 µA max at 6 V, no load; four independent 2-input XNOR gates in a 14-pin DIP/SOIC; the pin-compatible push-pull alternative is the 74HC7266', ja: 'ICC 最大 20 µA（6 V、無負荷）。14 ピン DIP/SOIC に独立した 2 入力 XNOR を 4 個内蔵。ピン互換のプッシュプル品は 74HC7266 です', ko: 'ICC 최대 20 µA(6 V, 무부하). 14핀 DIP/SOIC에 독립된 2입력 XNOR 4개 내장. 핀 호환 푸시풀 제품은 74HC7266입니다' } },
  ],
  formulas: [
    {
      title: { zh: '同或的定义与等价形式', en: 'XNOR definition and equivalent forms', ja: 'XNOR の定義と等価表現', ko: 'XNOR 정의와 등가 표현' },
      tex: String.raw`Y = A \odot B = AB + A^{\prime}B^{\prime} = (A+B^{\prime})(A^{\prime}+B) = (A\oplus B)^{\prime}`,
      note: { zh: '相同为 1、相异为 0；符号是异或（“=1”）的输出端加一个反相泡。', en: 'Equal gives 1, different gives 0; the symbol is XOR (“=1”) with an inversion bubble at the output.', ja: '同じなら 1、異なれば 0。記号は XOR（「=1」）の出力に反転バブルを付けたものです。', ko: '같으면 1, 다르면 0. 기호는 XOR(‘=1’) 출력에 반전 버블을 붙인 것입니다.' },
    },
    {
      title: { zh: '同或的常用恒等式', en: 'Useful XNOR identities', ja: 'XNOR のよく使う恒等式', ko: 'XNOR의 유용한 항등식' },
      tex: String.raw`A\odot 0 = A^{\prime},\qquad A\odot 1 = A,\qquad A\odot A = 1,\qquad A\odot A^{\prime} = 0`,
      note: { zh: '与 0 同或得到反相、与 1 同或保持同相；用一个输入当控制位即可做成可选缓冲/反相器。', en: 'XNOR with 0 inverts and with 1 passes unchanged; using one input as a control bit makes a selectable buffer/inverter.', ja: '0 との XNOR は反転、1 との XNOR はそのまま通します。片方の入力を制御ビットにすれば、選択可能なバッファ／インバータになります。', ko: '0과 XNOR하면 반전되고 1과 XNOR하면 그대로 통과합니다. 한 입력을 제어 비트로 쓰면 선택 가능한 버퍼/인버터가 됩니다.' },
    },
    {
      title: { zh: 'n 位字相等比较', en: 'Equality of n-bit words', ja: 'n ビット語の一致比較', ko: 'n비트 단어 일치 비교' },
      tex: String.raw`E = \prod_{i=0}^{n-1}(A_i \odot B_i)`,
      note: { zh: '每一位同或后全部相与，E=1 才表示 A=B；用 74HC266 开漏输出并接时，线与可直接完成“全部相与”（共用一只上拉电阻）。', en: 'XNOR each bit pair and AND all results; E=1 only when A=B. With open-drain 74HC266 outputs tied together, wired-AND performs the product directly with one shared pull-up resistor.', ja: '各ビットを XNOR してからすべて AND します。E=1 のときだけ A=B です。74HC266 のオープンドレイン出力を並接すれば、ワイヤード AND で 1 本の共通プルアップ抵抗により直接積を取れます。', ko: '각 비트를 XNOR한 뒤 모두 AND합니다. E=1일 때만 A=B입니다. 74HC266 오픈 드레인 출력을 묶으면 유선 AND로 풀업 저항 하나만으로 바로 곱을 구할 수 있습니다.' },
    },
    {
      title: { zh: '开漏上拉电阻与上升时间', en: 'Open-drain pull-up sizing and rise time', ja: 'オープンドレインのプルアップ抵抗と立ち上がり時間', ko: '오픈 드레인 풀업 저항과 상승 시간' },
      tex: String.raw`R_{P(\min)} = \frac{V_{CC}-V_{OL(\max)}}{I_{OL(\max)}-I_{IL(total)}},\qquad R_{P(\max)} = \frac{V_{CC}-V_{OH(\min)}}{I_{OH(total)}+I_{IH(total)}},\qquad t_r \approx 2.2 R_P C_L`,
      note: { zh: '下限受低电平灌电流限制（RP 太小会超过 IOLmax），上限受高电平漏电流限制；开漏输出高电平时 IOH(total) 取关断漏电流。上拉越大，RC 上升沿越慢。', en: 'The lower limit keeps the LOW sink current below IOLmax; the upper limit keeps the HIGH level above VOH(min). For an open-drain output in the HIGH state, IOH(total) is the off-state leakage. A larger pull-up slows the RC rising edge.', ja: '下限は LOW 時の灌流が IOLmax を超えないための条件、上限は HIGH 電圧が VOH(min) を下回らないための条件です。オープンドレイン出力の HIGH 状態では IOH(total) は遮断時漏れ電流です。プルアップが大きいほど RC の立ち上がりは遅くなります。', ko: '하한은 LOW일 때 싱크 전류가 IOLmax를 넘지 않도록 하고, 상한은 HIGH 전압이 VOH(min) 아래로 내려가지 않도록 합니다. 오픈 드레인 출력이 HIGH일 때 IOH(total)은 차단 누설 전류입니다. 풀업이 클수록 RC 상승 에지는 느려집니다.' },
    },
  ],
  applications: [
    {
      title: { zh: '一位/多位相等比较与地址匹配', en: '1-bit/multi-bit equality and address matching', ja: '1 ビット／多ビットの一致比較とアドレス照合', ko: '1비트/다비트 일치 비교와 주소 매칭' },
      text: {
        zh: '同或门是最直接的“这一位是否相等”判定器；把 4 位或 8 位字每一对位分别同或，再用与门树（或 74HC266 的开漏线与）合并，就得到整字的相等信号。地址译码器用它与片选地址比较，只有当高位地址全部匹配时才输出低有效片选；专用 4 位比较器 74HC85 内部也包含同或加与门的相等判别路径，另外还给出大于/小于结果。',
        en: 'XNOR is the most direct “is this bit equal?” judge. XNOR each bit pair of a 4-bit or 8-bit word and combine the results with an AND tree — or with the wired-AND of open-drain 74HC266 outputs — to get a whole-word equality signal. Address decoders compare against a chip-select address and assert an active-low select only when every high address bit matches; the dedicated 4-bit 74HC85 comparator also contains XNOR-plus-AND equality paths, alongside its greater-than and less-than outputs.',
        ja: 'XNOR は「このビットは等しいか？」を最も直接に判定する素子です。4 ビットや 8 ビットの語の各ビット対を XNOR し、その結果を AND 木で、あるいは 74HC266 のオープンドレイン出力のワイヤード AND でまとめれば、語全体の一致信号が得られます。アドレスデコーダはチップセレクト用アドレスと比較し、上位アドレスがすべて一致したときだけアクティブ LOW のセレクトを出します。専用の 4 ビット比較器 74HC85 の内部にも、大小比較出力と並んで XNOR と AND による一致判定経路があります。',
        ko: 'XNOR은 ‘이 비트가 같은가?’를 가장 직접 판정하는 소자입니다. 4비트나 8비트 단어의 각 비트 쌍을 XNOR하고 그 결과를 AND 트리로, 또는 74HC266 오픈 드레인 출력의 유선 AND로 합치면 단어 전체의 일치 신호를 얻습니다. 주소 디코더는 칩 선택 주소와 비교해 상위 주소가 모두 일치할 때만 액티브 LOW 선택을 출력하며, 전용 4비트 비교기 74HC85 내부에도 대소 비교 출력과 함께 XNOR+AND 일치 판정 경로가 있습니다.',
      },
    },
    {
      title: { zh: '偶校验检查与 PLL 鉴相', en: 'Even-parity checking and PLL phase detection', ja: '偶数パリティ検査と PLL の位相比較', ko: '짝수 패리티 검사와 PLL 위상 검출' },
      text: {
        zh: '$n$ 个同或门级联时，偶数个输入（如 4 位数据）的结果等于“各位异或再取反”，所以 4 位同或级联在所有位异或为 0（1 的个数为偶数）时输出 1，可直接作偶校验检查。另一个经典用途是锁相环的异或/同或鉴相器：两路同频时钟相位一致时输出高（或固定占空比），相位差变化时输出脉冲占空比随之变化，经低通滤波后的平均电压反映相位误差；74HC266 的数据手册也把“时钟相位差检测器”列为其典型应用。',
        en: 'When $n$ XNOR gates are chained, an even number of inputs (such as a 4-bit word) produces the inverted XOR of all bits, so a 4-input XNOR chain outputs 1 when the overall XOR is 0 — that is, when the number of 1s is even — making it a direct even-parity checker. Another classic use is the XOR/XNOR phase detector in a phase-locked loop: when two same-frequency clocks are aligned the output sits high (or at a fixed duty cycle), and as their phase difference varies the output duty cycle — and thus the low-pass-filtered average voltage — tracks the phase error. The 74HC266 datasheet lists “clock phase difference detector” among its typical applications.',
        ja: '$n$ 個の XNOR を多段につなぐと、入力数が偶数の場合（4 ビットデータなど）は全ビットの XOR を反転した結果になります。したがって 4 入力 XNOR の連鎖は、全ビットの XOR が 0、つまり 1 の個数が偶数のときに 1 を出力し、そのまま偶数パリティ検査器になります。もう 1 つの古典的な用途は PLL の XOR/XNOR 位相比較器です。同じ周波数のクロック 2 路の位相が揃うと出力は HIGH（または一定のデューティ比）に落ち着き、位相差が変化すると出力パルスのデューティ比が変わり、ローパスフィルタ後の平均電圧が位相誤差を表します。74HC266 のデータシートも「クロック位相差検出器」を代表的な用途に挙げています。',
        ko: '$n$개의 XNOR을 이어 붙이면 입력 수가 짝수일 때(4비트 데이터 등) 모든 비트 XOR을 반전한 결과가 됩니다. 따라서 4입력 XNOR 연쇄는 전체 XOR이 0, 즉 1의 개수가 짝수일 때 1을 출력해 그대로 짝수 패리티 검사기가 됩니다. 또 다른 고전적 용도는 PLL의 XOR/XNOR 위상 검출기입니다. 같은 주파수의 클록 두 개가 위상이 맞으면 출력은 HIGH(또는 일정한 듀티비)로 안정되고, 위상차가 변하면 출력 펄스의 듀티비가 달라져 저역통과 필터 후의 평균 전압이 위상 오차를 나타냅니다. 74HC266 데이터시트도 ‘클록 위상차 검출기’를 대표 응용으로 꼽습니다.',
      },
    },
    {
      title: { zh: '可选缓冲器/反相器（条件取反）', en: 'Selectable buffer/inverter (conditional inversion)', ja: '選択可能なバッファ／インバータ（条件付き反転）', ko: '선택 가능한 버퍼/인버터(조건부 반전)' },
      text: {
        zh: '由 $A\\odot1=A$、$A\\odot0=A^{\\prime}$ 可知，把一个输入接控制位、另一个输入接数据，同或门就变成“受控反相器”：控制位为 1 时原样通过，为 0 时取反。曼彻斯特解码、时钟恢复和数据扰码器需要根据相位或模式选择“同相/反相”通路，这种结构正合适；74HC266 把该功能列为数据手册的首个应用（selectable buffer/inverter），若对输出边沿速度有要求，记得选推挽的 74HC7266。',
        en: 'Because $A\\odot1=A$ and $A\\odot0=A^{\\prime}$, wiring one input to a control bit and the other to data turns an XNOR gate into a controlled inverter: with control 1 the data passes unchanged, with control 0 it is inverted. Manchester decoding, clock recovery and data scramblers need to choose between in-phase and inverted paths according to phase or mode, and this structure fits perfectly; the 74HC266 datasheet lists “selectable buffer/inverter” as its first application (use the push-pull 74HC7266 if output edge speed matters).',
        ja: '$A\\odot1=A$、$A\\odot0=A^{\\prime}$ なので、片方の入力を制御ビット、もう片方をデータにすれば、XNOR ゲートは制御付きインバータになります。制御が 1 ならデータはそのまま通り、0 なら反転されます。マンチェスタ復号、クロック再生、データスクランブラでは位相やモードに応じて同相／反相の経路を選ぶ必要があり、この構造がぴったりです。74HC266 のデータシートは「選択可能なバッファ／インバータ」を最初の用途に挙げています（出力の立ち上がり速度が重要ならプッシュプルの 74HC7266 を選びます）。',
        ko: '$A\\odot1=A$, $A\\odot0=A^{\\prime}$이므로 한 입력을 제어 비트, 다른 입력을 데이터에 연결하면 XNOR 게이트가 제어 반전기가 됩니다. 제어가 1이면 데이터가 그대로 통과하고 0이면 반전됩니다. 맨체스터 복호, 클록 복원, 데이터 스크램블러는 위상이나 모드에 따라 동상/반상 경로를 골라야 하는데 이 구조가 잘 맞습니다. 74HC266 데이터시트는 ‘선택 가능한 버퍼/인버터’를 첫 번째 응용으로 꼽습니다(출력 에지 속도가 중요하면 푸시풀 74HC7266을 고르세요).',
      },
    },
    {
      title: { zh: '双轨冗余信号的一致监测与故障报警', en: 'Dual-rail consistency monitoring and fault alarms', ja: '二重化信号の一致監視と故障アラーム', ko: '이중화 신호 일치 감시와 고장 알람' },
      text: {
        zh: '安全相关系统常用两条独立通道产生同一信号，再用同或门逐位比较：一致时输出高，不一致时输出低。利用 74HC266 开漏输出的线与特性，把多路同或输出并到一根带 10 kΩ 上拉的“故障报警线”上，任何一位不一致都会把报警线拉低，而不会出现推挽输出相互短路的大电流。这种“任一位不等即报警”的结构比把多个推挽输出硬并更安全，也便于把不同电压域的报警信号汇总到同一根线上。',
        en: 'Safety-related systems often generate the same signal in two independent channels and compare them bit by bit with XNOR gates: agreement gives HIGH, disagreement gives LOW. Using the wired-AND property of 74HC266 open-drain outputs, several XNOR outputs can share one “fault alarm” line with a 10 kΩ pull-up; any mismatching bit pulls the line low without the large short-circuit current that would occur if push-pull outputs were tied together. This “any mismatch raises an alarm” arrangement is safer and also lets alarm signals from different voltage domains share one line.',
        ja: '安全に関わるシステムでは、同じ信号を 2 つの独立したチャネルで生成し、XNOR ゲートでビットごとに比較することがよくあります。一致すれば HIGH、不一致なら LOW です。74HC266 のオープンドレイン出力のワイヤード AND を活かせば、複数の XNOR 出力を 10 kΩ のプルアップ付き「故障アラーム線」1 本にまとめられます。どのビットが不一致でもアラーム線が LOW に引かれ、プッシュプル出力を直結したときのような大電流短絡は起きません。この「どれかが不一致なら警報」という構成は安全で、異なる電圧領域のアラーム信号を同じ線に集めるのにも便利です。',
        ko: '안전 관련 시스템에서는 같은 신호를 서로 독립된 두 채널에서 만들고 XNOR 게이트로 비트별 비교하는 경우가 많습니다. 일치하면 HIGH, 다르면 LOW입니다. 74HC266 오픈 드레인 출력의 유선 AND 특성을 살려 여러 XNOR 출력을 10 kΩ 풀업이 달린 ‘고장 알람 선’ 하나에 모으면, 어느 비트가 다르더라도 알람 선이 LOW로 당겨지며 푸시풀 출력을 직접 묶을 때 생기는 큰 단락 전류는 일어나지 않습니다. ‘어느 하나라도 다르면 경보’라는 이 구성은 안전할 뿐 아니라 서로 다른 전압 영역의 알람 신호를 한 선에 모으기에도 편리합니다.',
      },
    },
  ],
  pitfalls: [
    { title: { zh: '忘记 74HC266 是开漏输出，没接上拉电阻', en: 'Forgetting that the 74HC266 is open-drain and omitting the pull-up', ja: '74HC266 がオープンドレインだと忘れてプルアップを付けない', ko: '74HC266이 오픈 드레인임을 잊고 풀업을 달지 않는다' }, text: { zh: '没有上拉电阻时，输入相等（同或结果为 1）的输出端是 Z，既不输出 5 V 也不输出 0 V，测到的电压不确定，很容易误判为芯片损坏。每个输出都要经 1–10 kΩ 上拉到 VCC；上拉太大上升沿会变慢（10 kΩ 带 50 pF 约 1.1 μs），要高速推挽输出就直接用同引脚的 74HC7266。', en: 'Without a pull-up, an output whose inputs are equal (XNOR result 1) sits at Z — it drives neither 5 V nor 0 V, so a meter reads an undefined voltage and the chip looks broken. Pull every output up to VCC through 1–10 kΩ; a large pull-up slows the rising edge (10 kΩ with 50 pF gives about 1.1 µs). If you need fast push-pull outputs, use the pin-compatible 74HC7266 instead.', ja: 'プルアップ抵抗がないと、入力が等しい（XNOR の結果が 1）ときの出力は Z のままで、5 V も 0 V も出しません。テスターの電圧は不定になり、チップが壊れたと誤解しやすくなります。各出力は 1〜10 kΩ で VCC にプルアップします。プルアップ抵抗が大きいと立ち上がりが遅くなり（10 kΩ と 50 pF で約 1.1 μs）、高速なプッシュプル出力が必要なら同ピン配置の 74HC7266 を使いましょう。', ko: '풀업 저항이 없으면 입력이 같을 때(XNOR 결과 1) 출력이 Z에 머물러 5 V도 0 V도 내지 않습니다. 테스터 전압이 불확정해 칩이 고장 났다고 오해하기 쉽습니다. 각 출력은 1~10 kΩ으로 VCC에 풀업하세요. 풀업이 크면 상승 에지가 느려지며(10 kΩ과 50 pF에서 약 1.1 μs), 빠른 푸시풀 출력이 필요하면 같은 핀 배열의 74HC7266을 쓰세요.' } },
    { title: { zh: '把 74HC266 与 74HC86 当同引脚直接替换', en: 'Treating the 74HC266 as pin-compatible with the 74HC86', ja: '74HC266 を 74HC86 のピン互換品として差し替える', ko: '74HC266을 74HC86과 핀 호환으로 바꿔 끼운다' }, text: { zh: '74HC266（以及 74HC7266）的引脚 4 是第 2 路输出 2Y，输入 2A、2B 在 5、6；而 74HC86 的引脚 4、5 是输入 2A、2B，引脚 6 才是输出 2Y，第 4 路也同样错位。此外一个是同或、一个是异或，逻辑正好相反。替换前必须逐脚核对数据手册。', en: 'On the 74HC266 (and 74HC7266), pin 4 is the channel-2 output 2Y and pins 5, 6 are inputs 2A, 2B; on the 74HC86, pins 4 and 5 are inputs 2A, 2B and pin 6 is output 2Y, with the same twist on channel 4. One is XNOR and the other is XOR, so the logic is inverted too. Check the datasheet pin by pin before substituting.', ja: '74HC266（および 74HC7266）では 4 番ピンがチャネル 2 の出力 2Y で、入力 2A、2B は 5、6 番ピンです。一方 74HC86 では 4、5 番ピンが入力 2A、2B で、6 番ピンが出力 2Y です。チャネル 4 も同様に入れ替わっています。さらに一方は XNOR、他方は XOR で論理も反対です。差し替える前にデータシートで 1 ピンずつ確認しましょう。', ko: '74HC266(및 74HC7266)은 4번 핀이 채널 2 출력 2Y이고 입력 2A, 2B가 5, 6번 핀입니다. 반면 74HC86은 4, 5번 핀이 입력 2A, 2B이고 6번 핀이 출력 2Y이며 채널 4도 같은 식으로 어긋납니다. 게다가 하나는 XNOR, 다른 하나는 XOR이라 논리도 반대입니다. 바꿔 끼우기 전에 데이터시트에서 핀을 하나씩 확인하세요.' } },
    { title: { zh: '把多输入同或级联当成“所有输入都相等”', en: 'Assuming a chain of XNORs means “all inputs are equal”', ja: '多入力 XNOR の連鎖を「すべての入力が等しい」と考える', ko: '다입력 XNOR 연쇄를 ‘모든 입력이 같다’로 생각한다' }, text: { zh: '两个同或门级联的结果是 $(A\\odot B)\\odot C=A\\oplus B\\oplus C$（奇数个 1 时为 1），输入 000 时输出竟然是 0，而不是“全相等”的 1。判断 3 位全相等要用 $(A\\odot B)\\cdot(A\\odot C)$，或直接写 $A^{\\prime}B^{\\prime}C^{\\prime}+ABC$；只有 2 输入同或才是“相等出 1”。', en: 'Chaining XNOR gates gives $(A\\odot B)\\odot C=A\\oplus B\\oplus C$, which is 1 for an odd number of 1s — with inputs 000 the output is 0, not the 1 you would expect for “all equal”. To test that three bits are all equal, use $(A\\odot B)\\cdot(A\\odot C)$ or write $A^{\\prime}B^{\\prime}C^{\\prime}+ABC$ directly; only the 2-input XNOR is literally “1 when equal”.', ja: 'XNOR を 2 段つなぐと $(A\\odot B)\\odot C=A\\oplus B\\oplus C$ となり、1 の個数が奇数のとき 1 になります。入力 000 では出力が 0 になり、「すべて等しい」なら 1 になってほしいところと逆です。3 ビットがすべて等しいかを判定するには $(A\\odot B)\\cdot(A\\odot C)$ を使うか、$A^{\\prime}B^{\\prime}C^{\\prime}+ABC$ を直接作ります。文字どおり「等しければ 1」なのは 2 入力 XNOR だけです。', ko: 'XNOR을 두 단 이으면 $(A\\odot B)\\odot C=A\\oplus B\\oplus C$가 되어 1의 개수가 홀수일 때 1이 됩니다. 입력 000이면 출력이 0이 되어 ‘모두 같다’면 1이길 기대한 것과 반대입니다. 3비트가 모두 같은지 판정하려면 $(A\\odot B)\\cdot(A\\odot C)$를 쓰거나 $A^{\\prime}B^{\\prime}C^{\\prime}+ABC$를 직접 만드세요. 말 그대로 ‘같으면 1’인 것은 2입력 XNOR뿐입니다.' } },
    { title: { zh: '把同或当“大小比较器”，或把偶校验当纠错', en: 'Using XNOR as a magnitude comparator, or parity as error correction', ja: 'XNOR を大小比較器にしたり、パリティを誤り訂正と考えたりする', ko: 'XNOR을 대소 비교기로 쓰거나 패리티를 오류 정정으로 여긴다' }, text: { zh: '同或只回答“这一位是否相等”，不告诉你 11 比 00 大；比较大小需要 74HC85 这类数值比较器。同或/奇偶校验也只能发现奇数个位翻转，偶数个错误会相互抵消，且无法定位错误位，需要纠错时应使用汉明码或 ECC。', en: 'XNOR answers only “is this bit equal?”; it does not say that 11 is greater than 00 — magnitude comparison needs a device such as the 74HC85. XNOR-based parity likewise detects only an odd number of bit flips: an even number cancels out and the bad bit cannot be located, so use Hamming codes or ECC when correction is required.', ja: 'XNOR は「このビットが等しいか」に答えるだけで、11 が 00 より大きいことは教えてくれません。大小比較には 74HC85 のような数値比較器が必要です。XNOR を使ったパリティも奇数個のビット反転しか検出できず、偶数個は打ち消し合い、誤りの位置も分かりません。訂正が必要ならハミング符号や ECC を使います。', ko: 'XNOR은 ‘이 비트가 같은가?’에만 답하며 11이 00보다 크다는 것은 알려 주지 않습니다. 대소 비교에는 74HC85 같은 수치 비교기가 필요합니다. XNOR 기반 패리티도 홀수 개의 비트 반전만 검출하고 짝수 개는 상쇄되며 오류 위치도 알 수 없으므로, 정정이 필요하면 해밍 코드나 ECC를 사용하세요.' } },
  ],
  examTips: {
    zh: [
      '定义与符号：$Y=A\\odot B=AB+A^{\\prime}B^{\\prime}=(A\\oplus B)^{\\prime}=(A+B^{\\prime})(A^{\\prime}+B)$；相同出 1、不同出 0，符号为异或（“=1”）加输出反相泡。',
      '实现：积之和需 2 个非门 + 2 个与门 + 1 个或门；纯 NAND 需 4 个（异或）+ 1 个（反相）= 5 个。静态 CMOS 下拉实现 $Y^{\\prime}=A^{\\prime}B+AB^{\\prime}$、上拉为对偶；74HC266 是开漏输出，真值表 00/11→Z（上拉后为高）、01/10→L。',
      '相等比较：$E=\\prod_i(A_i\\odot B_i)$；74HC266 开漏输出可并接做线与，共用一个上拉电阻；$R_{P(\\min)}$ 受 IOLmax 限制、$R_{P(\\max)}$ 受漏电流限制，上升时间约 $2.2R_PC_L$。',
      '恒等式与芯片：$A\\odot1=A$（缓冲）、$A\\odot0=A^{\\prime}$（反相）；74HC266/74HC7266 的 2Y 在引脚 4，和 74HC86 不同；74HC7266 是同引脚推挽替代；未用输入接高或低，VCC 旁放 0.1 μF 去耦。',
    ],
    en: [
      'Definition and symbol: $Y=A\\odot B=AB+A^{\\prime}B^{\\prime}=(A\\oplus B)^{\\prime}=(A+B^{\\prime})(A^{\\prime}+B)$; equal gives 1, different gives 0; the symbol is XOR (“=1”) with an output bubble.',
      'Realization: sum-of-products needs 2 NOT + 2 AND + 1 OR; NAND-only needs 4 NANDs (XOR) + 1 inverter = 5. Static CMOS pull-down implements $Y^{\\prime}=A^{\\prime}B+AB^{\\prime}$ with the dual pull-up; the 74HC266 is open-drain, with truth table 00/11→Z (HIGH after pull-up) and 01/10→L.',
      'Equality: $E=\\prod_i(A_i\\odot B_i)$; 74HC266 open-drain outputs can be wired-ANDed with one shared pull-up. $R_{P(\\min)}$ is limited by IOLmax, $R_{P(\\max)}$ by leakage, and rise time is about $2.2R_PC_L$.',
      'Identities and chip facts: $A\\odot1=A$ (buffer), $A\\odot0=A^{\\prime}$ (inverter); on the 74HC266/74HC7266, 2Y is pin 4 — different from the 74HC86; the 74HC7266 is the pin-compatible push-pull part; tie unused inputs, add 0.1 μF decoupling at VCC.',
    ],
    ja: [
      '定義と記号：$Y=A\\odot B=AB+A^{\\prime}B^{\\prime}=(A\\oplus B)^{\\prime}=(A+B^{\\prime})(A^{\\prime}+B)$。同じなら 1、異なれば 0。記号は XOR（「=1」）に出力反転バブルを付けたものです。',
      '実装：積和形は NOT 2＋AND 2＋OR 1。NAND だけなら XOR 4 個＋インバータ 1 個＝5 個。静的 CMOS のプルダウンは $Y^{\\prime}=A^{\\prime}B+AB^{\\prime}$、プルアップはその双対。74HC266 はオープンドレインで、真理値表は 00/11→Z（プルアップ後 HIGH）、01/10→L です。',
      '一致比較：$E=\\prod_i(A_i\\odot B_i)$。74HC266 のオープンドレイン出力は並接してワイヤード AND にでき、プルアップ抵抗は 1 本で済みます。$R_{P(\\min)}$ は IOLmax、$R_{P(\\max)}$ は漏れ電流で制限され、立ち上がり時間は約 $2.2R_PC_L$ です。',
      '恒等式とチップ：$A\\odot1=A$（バッファ）、$A\\odot0=A^{\\prime}$（インバータ）。74HC266/74HC7266 は 2Y が 4 番ピンで 74HC86 と異なります。74HC7266 は同ピン配置のプッシュプル品。未使用入力は固定し、VCC のそばに 0.1 μF のデカップリングを置きます。',
    ],
    ko: [
      '정의와 기호: $Y=A\\odot B=AB+A^{\\prime}B^{\\prime}=(A\\oplus B)^{\\prime}=(A+B^{\\prime})(A^{\\prime}+B)$. 같으면 1, 다르면 0이며 기호는 XOR(‘=1’)에 출력 반전 버블을 붙인 것입니다.',
      '구현: 곱의 합은 NOT 2 + AND 2 + OR 1이고, NAND만으로는 XOR 4개 + 인버터 1개 = 5개입니다. 정적 CMOS 풀다운은 $Y^{\\prime}=A^{\\prime}B+AB^{\\prime}$를, 풀업은 그 쌍대를 구현합니다. 74HC266은 오픈 드레인이라 진리표가 00/11→Z(풀업 후 HIGH), 01/10→L입니다.',
      '일치 비교: $E=\\prod_i(A_i\\odot B_i)$. 74HC266 오픈 드레인 출력은 묶어서 유선 AND로 쓸 수 있고 풀업 저항은 하나면 됩니다. $R_{P(\\min)}$은 IOLmax가, $R_{P(\\max)}$는 누설 전류가 제한하며 상승 시간은 약 $2.2R_PC_L$입니다.',
      '항등식과 칩: $A\\odot1=A$(버퍼), $A\\odot0=A^{\\prime}$(인버터). 74HC266/74HC7266은 2Y가 4번 핀이라 74HC86과 다릅니다. 74HC7266은 핀 호환 푸시풀 제품입니다. 안 쓰는 입력은 고정하고 VCC 옆에 0.1 μF 디커플링을 두세요.',
    ],
  },
  quiz: [
    {
      question: { zh: '74HC266 的一个同或门输入 A=B=1，输出端没有接上拉电阻。输出引脚的状态是？', en: 'One XNOR gate in a 74HC266 has A=B=1 and its output has no pull-up resistor. The output pin is:', ja: '74HC266 の XNOR ゲート 1 個で A=B=1、出力にプルアップ抵抗がないとき、出力ピンの状態は？', ko: '74HC266의 XNOR 게이트 하나에 A=B=1이고 출력에 풀업 저항이 없을 때 출력 핀 상태는?' },
      options: {
        zh: ['高阻 Z，没有上拉就没有确定的高电平', '低电平 0', '高电平 5 V', '持续振荡'],
        en: ['High-impedance Z; without a pull-up there is no defined HIGH', 'LOW (0 V)', 'HIGH (5 V)', 'Continuous oscillation'],
        ja: ['ハイインピーダンス Z。プルアップがなければ確定した HIGH にはならない', 'LOW（0 V）', 'HIGH（5 V）', '発振し続ける'],
        ko: ['하이 임피던스 Z. 풀업이 없으면 확실한 HIGH가 없다', 'LOW(0 V)', 'HIGH(5 V)', '계속 발진한다'],
      },
      answer: 0,
      explain: {
        zh: '74HC266 是开漏输出：A=B=1 意味着同或结果为 1，内部逻辑让输出下拉管截止，引脚呈高阻 Z（数据手册写作 11→Z）。没有上拉电阻时没有器件把引脚拉高，所以测不到确定的 5 V；接上拉电阻后 Z 被拉成高电平，才得到 XNOR 的 1。低电平只在输入不同时出现；5 V 需要上拉；稳态逻辑门不会因此振荡。',
        en: 'The 74HC266 has open-drain outputs: A=B=1 means the XNOR result is 1, so the internal logic turns the output pull-down transistor off and the pin sits at high impedance Z (the datasheet lists 11→Z). Without a pull-up nothing pulls the pin high, so no defined 5 V appears; add a pull-up and Z becomes HIGH, giving the XNOR 1. LOW occurs only when the inputs differ; 5 V needs a pull-up; a stable logic gate does not oscillate here.',
        ja: '74HC266 はオープンドレイン出力です。A=B=1 は XNOR の結果が 1 という意味なので、内部論理は出力プルダウン素子を遮断し、ピンはハイインピーダンス Z になります（データシートでは 11→Z）。プルアップ抵抗がなければピンを HIGH に引き上げる素子がなく、確定した 5 V は測れません。プルアップを付ければ Z が HIGH になり、XNOR の 1 が得られます。LOW になるのは入力が異なるときだけ、5 V にはプルアップが必要で、安定した論理ゲートがここで発振することはありません。',
        ko: '74HC266은 오픈 드레인 출력입니다. A=B=1은 XNOR 결과가 1이라는 뜻이므로 내부 논리가 출력 풀다운 소자를 차단해 핀이 하이 임피던스 Z가 됩니다(데이터시트에 11→Z). 풀업 저항이 없으면 핀을 HIGH로 끌어올릴 소자가 없어 확실한 5 V가 측정되지 않습니다. 풀업을 달면 Z가 HIGH가 되어 XNOR의 1을 얻습니다. LOW는 입력이 다를 때만 나오고, 5 V에는 풀업이 필요하며, 안정된 논리 게이트가 여기서 발진하지는 않습니다.',
      },
    },
    {
      question: { zh: '用 4 个同或门逐位比较 A=1010 与 B=1001，得到的 4 位同或结果和相等判定是？', en: 'Four XNOR gates compare A=1010 with B=1001 bit by bit. The 4-bit XNOR result and equality verdict are:', ja: '4 個の XNOR で A=1010 と B=1001 をビットごとに比べると、4 ビットの XNOR 結果と一致判定は？', ko: 'XNOR 네 개로 A=1010과 B=1001을 비트별 비교할 때 4비트 XNOR 결과와 일치 판정은?' },
      options: {
        zh: ['1111，相等', '1100，不相等', '0011，不相等', '0000，不相等'],
        en: ['1111, equal', '1100, not equal', '0011, not equal', '0000, not equal'],
        ja: ['1111、一致', '1100、不一致', '0011、不一致', '0000、不一致'],
        ko: ['1111, 같음', '1100, 다름', '0011, 다름', '0000, 다름'],
      },
      answer: 1,
      explain: {
        zh: '从高位到低位：$1\\odot1=1$、$0\\odot0=1$、$1\\odot0=0$、$0\\odot1=0$，所以逐位同或为 1100。四位全为 1 才表示相等，而 $1\\cdot1\\cdot0\\cdot0=0$，判定不相等（1010₂=10，1001₂=9，确实不同）。若用 74HC266 开漏输出作线与，不一致的两位会把公共节点拉低，报警线为 0。',
        en: 'From MSB to LSB: $1\\odot1=1$, $0\\odot0=1$, $1\\odot0=0$, $0\\odot1=0$, so the bitwise XNOR is 1100. Equality requires all four bits to be 1, but $1\\cdot1\\cdot0\\cdot0=0$, so the words are not equal (1010₂=10 and 1001₂=9). With 74HC266 open-drain wired-AND, the two mismatching gates pull the shared node low, giving 0 on the alarm line.',
        ja: '最上位から順に $1\\odot1=1$、$0\\odot0=1$、$1\\odot0=0$、$0\\odot1=0$ なので、ビットごとの XNOR は 1100 です。一致といえるのは 4 ビットすべてが 1 のときだけですが、$1\\cdot1\\cdot0\\cdot0=0$ なので不一致です（1010₂=10、1001₂=9 で確かに違います）。74HC266 のオープンドレイン出力をワイヤード AND にすれば、不一致の 2 つのゲートが共通ノードを LOW に引き、アラーム線は 0 になります。',
        ko: '최상위부터 $1\\odot1=1$, $0\\odot0=1$, $1\\odot0=0$, $0\\odot1=0$이므로 비트별 XNOR은 1100입니다. 네 비트가 모두 1이어야 같은데 $1\\cdot1\\cdot0\\cdot0=0$이라 다릅니다(1010₂=10, 1001₂=9로 실제로 다름). 74HC266 오픈 드레인 출력을 유선 AND로 쓰면 다른 두 게이트가 공통 노드를 LOW로 당겨 알람 선이 0이 됩니다.',
      },
    },
    {
      question: { zh: '下列哪一项正确给出了同或的逻辑式，以及纯用二输入与非门实现它所需的门数？', en: 'Which option correctly gives the XNOR expression and the number of 2-input NAND gates needed to build it from NANDs alone?', ja: 'XNOR の論理式と、2 入力 NAND だけで作るときに必要なゲート数として正しいのはどれ？', ko: 'XNOR의 논리식과 2입력 NAND만으로 구현할 때 필요한 게이트 수를 바르게 제시한 것은?' },
      options: {
        zh: ['$A^{\\prime}B+AB^{\\prime}$，4 个与非门', '$AB+A^{\\prime}B^{\\prime}$，4 个与非门', '$AB+A^{\\prime}B^{\\prime}$，5 个与非门', '$(A+B)(A^{\\prime}+B^{\\prime})$，5 个与非门'],
        en: ['$A^{\\prime}B+AB^{\\prime}$, 4 NANDs', '$AB+A^{\\prime}B^{\\prime}$, 4 NANDs', '$AB+A^{\\prime}B^{\\prime}$, 5 NANDs', '$(A+B)(A^{\\prime}+B^{\\prime})$, 5 NANDs'],
        ja: ['$A^{\\prime}B+AB^{\\prime}$、NAND 4 個', '$AB+A^{\\prime}B^{\\prime}$、NAND 4 個', '$AB+A^{\\prime}B^{\\prime}$、NAND 5 個', '$(A+B)(A^{\\prime}+B^{\\prime})$、NAND 5 個'],
        ko: ['$A^{\\prime}B+AB^{\\prime}$, NAND 4개', '$AB+A^{\\prime}B^{\\prime}$, NAND 4개', '$AB+A^{\\prime}B^{\\prime}$, NAND 5개', '$(A+B)(A^{\\prime}+B^{\\prime})$, NAND 5개'],
      },
      answer: 2,
      explain: {
        zh: '同或是 $Y=AB+A^{\\prime}B^{\\prime}$（相同出 1）。先用 4 个 NAND 搭出异或 $A^{\\prime}B+AB^{\\prime}$，再接 1 个输入并接的 NAND 当反相器，共 5 个二输入 NAND。第一项 $A^{\\prime}B+AB^{\\prime}$ 其实是异或；第二项门数少算了一个；第四项 $(A+B)(A^{\\prime}+B^{\\prime})=A^{\\prime}B+AB^{\\prime}$ 也是异或的或与形式，不是同或。',
        en: 'XNOR is $Y=AB+A^{\\prime}B^{\\prime}$ (1 when equal). Build XOR with four NANDs first, $A^{\\prime}B+AB^{\\prime}$, then add one NAND with tied inputs as an inverter: five 2-input NANDs in total. The first option is actually XOR; the second undercounts the gates; the fourth, $(A+B)(A^{\\prime}+B^{\\prime})=A^{\\prime}B+AB^{\\prime}$, is also an XOR form, not XNOR.',
        ja: 'XNOR は $Y=AB+A^{\\prime}B^{\\prime}$（同じなら 1）です。まず NAND 4 個で XOR $A^{\\prime}B+AB^{\\prime}$ を作り、入力をつないだ NAND 1 個をインバータとして足すので、2 入力 NAND は合計 5 個です。第 1 の選択肢は実は XOR、第 2 はゲート数が 1 個足りず、第 4 の $(A+B)(A^{\\prime}+B^{\\prime})=A^{\\prime}B+AB^{\\prime}$ も XOR の形で XNOR ではありません。',
        ko: 'XNOR은 $Y=AB+A^{\\prime}B^{\\prime}$(같으면 1)입니다. 먼저 NAND 네 개로 XOR $A^{\\prime}B+AB^{\\prime}$을 만들고, 입력을 묶은 NAND 하나를 인버터로 더하면 2입력 NAND는 모두 다섯 개입니다. 첫 번째 보기는 실제로 XOR이고, 두 번째는 게이트 수가 하나 부족하며, 네 번째 $(A+B)(A^{\\prime}+B^{\\prime})=A^{\\prime}B+AB^{\\prime}$도 XOR 형태이지 XNOR이 아닙니다.',
      },
    },
  ],
  related: ['xor-gate', 'and-gate', 'not-gate', 'magnitude-comparator', 'od-gate'],
  lab: { engine: 'logic-gate', config: { gate: 'xnor' } },
  model3d: { kind: 'dip', label: '74HC266', pins: 14, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第3章 逻辑门电路（3.2 基本 CMOS 逻辑门电路；3.2.4 CMOS 传输门）',
    '数字电子技术 · 第3章 3.3 CMOS 逻辑门电路的不同输出结构及参数（OD 门与三态门）',
    '数字电子技术 · 第3章 3.7 逻辑描述中的几个问题（等效符号）',
    '核心讲义 · 数电 二、逻辑门电路（异或门与 OD 门）',
    '数字电子技术 · 第4章 组合逻辑电路（数值比较器）',
  ],
};

export default xnorGate;
