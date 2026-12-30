import type { ComponentDoc } from '../../types';

const nandGate: ComponentDoc = {
  id: 'nand-gate',
  course: 'digital',
  category: 'logic',
  chapter: 'digital-3',
  order: 21,
  level: 'core',
  name: { zh: '与非门', en: 'NAND Gate', ja: 'NANDゲート（否定論理積）', ko: 'NAND 게이트(부정 논리곱)' },
  alias: { zh: '与非门 / NAND / 7400 / 74HC00', en: 'NAND / Not-AND / 7400 / 74HC00', ja: 'NAND / 否定論理積 / 7400 / 74HC00', ko: 'NAND / 부정 논리곱 / 7400 / 74HC00' },
  symbol: 'nand-gate',
  tagline: {
    zh: '先“与”再“非”：只有所有输入都为 1 时输出才为 0。它是功能完备的“万能门”，只用 NAND 就能搭出任何逻辑函数。',
    en: 'AND, then invert: the output is 0 only when every input is 1. It is the functionally complete universal gate — with NANDs alone you can build any logic function.',
    ja: 'まず AND、次に反転：すべての入力が 1 のときだけ出力が 0 になります。機能的に完全な「万能ゲート」で、NAND だけで任意の論理関数を構成できます。',
    ko: '먼저 AND, 그다음 반전: 모든 입력이 1일 때만 출력이 0입니다. 기능적으로 완전한 ‘만능 게이트’로, NAND만으로 어떤 논리 함수도 만들 수 있습니다.',
  },
  analogy: {
    zh: '想象一扇由“悲观设计师”设计的保险库门：只要还有一把钥匙没插进去（输入 0），门就保持打开（输出 1）；只有所有钥匙同时转动（全为 1），门才锁死（输出 0）。把“锁死”这个反动作去掉就是与门，所以与非门就是“与”的后面接了一个反相器，只不过在 CMOS 里这一步被合并进了同一个开关网络。',
    en: 'Imagine a vault door designed by a pessimist: as long as even one key is missing (input 0), the door stays unlocked (output 1); only when every key turns at once (all inputs 1) does it lock (output 0). Drop that inverted sense and you have an AND gate, so a NAND is simply AND followed by NOT — except that CMOS folds both steps into one switching network.',
    ja: '悲観的な設計者が作った金庫の扉を想像してください。1 つでも鍵が差し込まれていなければ（入力 0）、扉は開いたまま（出力 1）です。すべての鍵が同時に回ったとき（すべて 1）だけ、扉はロックされます（出力 0）。この反転した意味を除けば AND ゲートであり、NAND は「AND の後に NOT」にほかなりません。ただし CMOS では両方の段階が 1 つのスイッチ網にまとめられています。',
    ko: '비관적인 설계자가 만든 금고 문을 상상해 보세요. 열쇠가 하나라도 꽂히지 않았으면(입력 0) 문은 열린 상태(출력 1)를 유지하고, 모든 열쇠가 동시에 돌아갈 때(모두 1)만 문이 잠깁니다(출력 0). 이 반전된 의미를 떼면 AND 게이트이므로 NAND는 ‘AND 다음에 NOT’일 뿐입니다. 다만 CMOS에서는 두 단계가 하나의 스위치 망으로 합쳐집니다.',
  },
  overview: {
    zh: '与非门（NAND）的输出等于“先与后非”：$L=(AB)^{\\prime}$。二输入时，只有 A、B 同时为 1，输出才是 0；其余三种组合输出都是 1。它之所以特别重要，是因为 NAND 是功能完备的通用门——只用 NAND 就能实现 NOT、AND、OR、XOR，进而实现任何组合逻辑和时序逻辑。在 CMOS 工艺里，反相结构（NAND、NOR）比不反相的结构（AND、OR）更自然：74HC00 的一个二输入 NAND 只需要 4 只 MOS 管，而同样的 AND 需要 NAND 再加一级反相器（6 只管）。74HC00 在 14 脚封装里集成 4 个独立的二输入 NAND，常用于地址译码、控制信号选通、构成其他门，以及交叉耦合组成 SR 锁存器。需要留意：NAND 的“万能”是说逻辑上完备，不代表任意多级 NAND 网络都一样快——串联层数越多延迟越大；另外 74HC00 与同系列的 74HC02（或非门）引脚排列不同，不能直接互换。',
    en: 'A NAND gate produces the inverted product of its inputs: $L=(AB)^{\\prime}$. With two inputs, the output is 0 only when A and B are both 1; the other three combinations all give 1. It matters so much because NAND is functionally complete — NANDs alone can build NOT, AND, OR and XOR, and therefore any combinational or sequential logic. In CMOS, inverting gates (NAND, NOR) are more natural than non-inverting ones (AND, OR): one 2-input NAND inside a 74HC00 needs just four MOS transistors, whereas an AND needs a NAND plus an output inverter (six transistors). The 74HC00 packs four independent 2-input NAND gates into a 14-pin package and is widely used for address decoding, control gating, building other gates, and cross-coupled SR latches. Keep in mind that universal does not mean uniform: deep NAND networks accumulate delay, and the 74HC00 is not pin-compatible with the 74HC02 NOR in the same family.',
    ja: 'NAND ゲートは入力の積を反転したもの、$L=(AB)^{\\prime}$ を出力します。2 入力では A と B がともに 1 のときだけ出力が 0 で、残り 3 通りはすべて 1 です。NAND が特に重要なのは、機能的に完全な万能ゲートだからです。NAND だけで NOT、AND、OR、XOR を作れ、ひいては任意の組合せ論理・順序論理を実現できます。CMOS では反転型のゲート（NAND、NOR）のほうが非反転型（AND、OR）より自然です。74HC00 の 2 入力 NAND 1 個は MOS 素子 4 個で済みますが、同じ AND は NAND に出力インバータを足して 6 個必要になります。74HC00 は 14 ピンパッケージに独立した 2 入力 NAND を 4 個内蔵し、アドレスデコード、制御信号のゲート、他のゲートの構成、交差結合した SR ラッチなどに広く使われます。注意点として「万能」は論理的に完全という意味であり、多段の NAND 網がすべて同じ速さというわけではありません。段数が増えるほど遅延が積み重なり、また同系列の 74HC02（NOR）とはピン配置が異なるため直接差し替えはできません。',
    ko: 'NAND 게이트는 입력의 곱을 반전한 $L=(AB)^{\\prime}$을 출력합니다. 2입력에서는 A와 B가 모두 1일 때만 출력이 0이고 나머지 세 조합은 모두 1입니다. NAND가 특히 중요한 이유는 기능적으로 완전한 만능 게이트이기 때문입니다. NAND만으로 NOT, AND, OR, XOR을 만들 수 있고 나아가 어떤 조합 논리와 순차 논리도 구현할 수 있습니다. CMOS에서는 반전형 게이트(NAND, NOR)가 비반전형(AND, OR)보다 자연스럽습니다. 74HC00의 2입력 NAND 하나는 MOS 소자 4개면 되지만 같은 AND는 NAND에 출력 인버터를 더해 6개가 필요합니다. 74HC00은 14핀 패키지에 독립된 2입력 NAND 4개를 담아 주소 디코딩, 제어 신호 게이팅, 다른 게이트 구성, 교차 결합 SR 래치 등에 널리 쓰입니다. ‘만능’은 논리적으로 완전하다는 뜻이지 여러 단 NAND 망이 모두 같은 속도라는 뜻은 아닙니다. 단수가 늘수록 지연이 쌓이고, 같은 계열의 74HC02(NOR)와는 핀 배열이 달라 바로 바꿔 끼울 수 없습니다.',
  },
  principle: [
    {
      title: { zh: '① 为什么 NAND 是 CMOS 的“第一选择”', en: '① Why NAND is the natural first gate in CMOS', ja: '① なぜ NAND が CMOS の「最初の選択」なのか', ko: '① 왜 NAND가 CMOS의 ‘첫 선택’인가' },
      text: {
        zh: '“所有条件都满足”是最常见的判断：例如洗衣机要“门关好且水位够”才启动，存储器要“片选有效且地址命中”才输出数据。这类“全 1 检测”的函数是 AND；但 CMOS 的静态门天生反相——上拉 PMOS 和下拉 NMOS 用同一个输入控制时，输出总是输入的反。于是最自然的做法是先做出反相的“与非”，需要正的“与”时再在输出加一级反相器。NAND 因此成为 CMOS 标准单元库里最基础的积木，也是实验与考试中实现任意逻辑的首选。',
        en: '“All conditions met” is one of the most common decisions in digital systems: a washing machine starts only when the door is closed AND the water level is right, and a memory outputs data only when chip select AND address match. That all-ones test is an AND function, yet a static CMOS stage is naturally inverting — the pull-up PMOS and pull-down NMOS share the same input, so the output always comes out inverted. The natural first gate is therefore NAND, and a non-inverting AND costs an extra output inverter. That is why NAND is the most basic block in CMOS standard-cell libraries and the go-to gate for implementing arbitrary logic in labs and exams.',
        ja: '「すべての条件が満たされた」という判定はディジタルシステムで最もよくある判断の一つです。洗濯機は「扉が閉まっている AND 水位が適切」のときだけ動き、メモリは「チップセレクト有効 AND アドレス一致」のときだけデータを出します。この全 1 検出は AND 関数ですが、CMOS の静的ゲートは本質的に反転型です。プルアップの PMOS とプルダウンの NMOS が同じ入力で制御されるため、出力は必ず反転して出てきます。したがって最初に自然に作れるのは反転した NAND であり、正論理の AND には出力インバータが 1 段余分に必要です。だからこそ NAND は CMOS 標準セルライブラリの最も基本的な部品であり、実験や試験で任意の論理を実装するときの第一候補になります。',
        ko: '‘모든 조건이 충족되었다’는 판단은 디지털 시스템에서 가장 흔한 결정 중 하나입니다. 세탁기는 문이 닫히고 AND 수위가 맞을 때만 시작하며, 메모리는 칩 선택이 유효하고 AND 주소가 일치할 때만 데이터를 출력합니다. 이 모두-1 검사는 AND 함수이지만 CMOS 정적 게이트는 본질적으로 반전형입니다. 풀업 PMOS와 풀다운 NMOS가 같은 입력으로 제어되므로 출력은 항상 반전되어 나옵니다. 그래서 자연스럽게 먼저 만들 수 있는 것이 반전된 NAND이고, 정논리 AND에는 출력 인버터가 한 단 더 필요합니다. 그래서 NAND는 CMOS 표준 셀 라이브러리의 가장 기본 부품이며 실험이나 시험에서 임의 논리를 구현할 때 첫 선택이 됩니다.',
      },
    },
    {
      title: { zh: '② 四只晶体管：PMOS 并联上拉、NMOS 串联下拉', en: '② Four transistors: parallel PMOS pull-up, series NMOS pull-down', ja: '② 4 個の素子：PMOS 並列プルアップ、NMOS 直列プルダウン', ko: '② 소자 네 개: PMOS 병렬 풀업, NMOS 직렬 풀다운' },
      text: {
        zh: '二输入 CMOS 与非门由 4 只 MOS 管构成：上拉网络是两只并联的 PMOS 管 TP1、TP2，接在 $V_{DD}$ 与输出 L 之间，栅极分别接 A、B；下拉网络是两只串联的 NMOS 管 TN1、TN2，接在 L 与地之间，栅极也分别接 A、B。输出 L 从上、下拉网络的公共漏极节点引出。只要 A、B 中有一个是 0，对应的 PMOS 就导通，同时对应的 NMOS 截止，串联下拉支路被切断，L 被上拉到 $V_{DD}$；只有 A、B 全为 1 时，两只 PMOS 都截止而两只串联 NMOS 都导通，L 才通过下拉支路接到地。上拉“并联”、下拉“串联”正好互为对偶，保证任何稳态下都有一条通路工作、另一条断开。',
        en: 'A 2-input CMOS NAND uses four MOS transistors. The pull-up network is two PMOS devices TP1 and TP2 in parallel between $V_{DD}$ and output L, with their gates driven by A and B; the pull-down network is two NMOS devices TN1 and TN2 in series between L and ground, again gated by A and B. The output L is taken from the common drain node of the two networks. If either A or B is 0, its PMOS turns on while its NMOS turns off, breaking the series pull-down path and pulling L up to $V_{DD}$. Only when both A and B are 1 do both PMOS devices turn off and both series NMOS devices turn on, connecting L to ground. Parallel pull-up and series pull-down are exact duals, so in every steady state one network conducts while the other is cut off.',
        ja: '2 入力 CMOS NAND は 4 個の MOS 素子でできています。プルアップ網は $V_{DD}$ と出力 L の間に並列接続された 2 個の PMOS、TP1 と TP2 で、ゲートはそれぞれ A と B に接続されます。プルダウン網は L とグランドの間に直列接続された 2 個の NMOS、TN1 と TN2 で、やはりゲートは A と B に接続されます。出力 L は両方の網の共通ドレイン節点から取り出します。A か B のどちらかが 0 なら、その PMOS が導通して NMOS が遮断し、直列プルダウン経路が切れるため L は $V_{DD}$ に引き上げられます。A と B がともに 1 のときだけ、2 個の PMOS が遮断し、直列の NMOS 2 個が導通して L がグランドにつながります。並列プルアップと直列プルダウンは完全な双対関係にあり、どの定常状態でも一方の網が導通し、他方が遮断します。',
        ko: '2입력 CMOS NAND는 MOS 소자 4개로 이루어집니다. 풀업 망은 $V_{DD}$와 출력 L 사이에 병렬로 연결된 PMOS 두 개 TP1, TP2이며 게이트는 각각 A, B에 연결됩니다. 풀다운 망은 L과 접지 사이에 직렬로 연결된 NMOS 두 개 TN1, TN2이고 게이트 역시 A, B에 연결됩니다. 출력 L은 두 망의 공통 드레인 노드에서 뽑습니다. A나 B 중 하나라도 0이면 그 PMOS가 도통하고 NMOS가 차단되어 직렬 풀다운 경로가 끊어지므로 L이 $V_{DD}$로 올라갑니다. A와 B가 모두 1일 때만 PMOS 두 개가 모두 차단되고 직렬 NMOS 두 개가 모두 도통해 L이 접지에 연결됩니다. 병렬 풀업과 직렬 풀다운은 정확한 쌍대 관계여서 어느 정상 상태에서도 한쪽 망은 도통하고 다른 쪽은 끊어져 있습니다.',
      },
    },
    {
      title: { zh: '③ 逐行看真值表：5 V、VTN = 2 V 的四种输入', en: '③ Row-by-row truth table: four inputs at 5 V with VTN = 2 V', ja: '③ 真理値表を 1 行ずつ：5 V、VTN = 2 V の 4 通り', ko: '③ 진리표 한 줄씩: 5 V, VTN = 2 V에서의 네 입력' },
      text: {
        zh: '取 $V_{DD}=5$ V、$V_{TN}=2$ V、$|V_{TP}|=2$ V，逐行看四种输入。A=0、B=0：两 NMOS 均截止，两 PMOS 的 $v_{GS}$ 均为 $-5$ V 而导通，L=5 V。A=0、B=1：TN1 截止切断串联下拉，TP1 导通把 L 拉到 5 V。A=1、B=0：TN2 截止，TP2 导通，L=5 V。A=1、B=1：两 NMOS 的 $v_{GS}=5$ V 均导通，两 PMOS 的 $v_{GS}=0$ 均截止，L 经串联 NMOS 放到 0 V。可见输出只在全 1 时为 0，即 $L=(AB)^{\\prime}$；稳态时上拉、下拉不会同时导通，静态功耗仍几乎为零。三输入 NAND 只需把下拉改成 3 只 NMOS 串联、上拉改成 3 只 PMOS 并联，共 6 只管子。',
        en: 'Take $V_{DD}=5$ V, $V_{TN}=2$ V and $|V_{TP}|=2$ V and walk through the four rows. A=0, B=0: both NMOS devices are off and both PMOS devices see $v_{GS}=-5$ V, so both conduct and L=5 V. A=0, B=1: TN1 is off and breaks the series pull-down, while TP1 conducts and pulls L to 5 V. A=1, B=0: TN2 is off and TP2 conducts, so L=5 V. A=1, B=1: both NMOS devices see $v_{GS}=5$ V and conduct, both PMOS devices see $v_{GS}=0$ and are off, so L discharges to 0 V through the series NMOS stack. The output is 0 only for all ones, that is $L=(AB)^{\\prime}$; pull-up and pull-down never conduct together in steady state, so static power stays near zero. A 3-input NAND simply uses three series NMOS devices and three parallel PMOS devices — six transistors in total.',
        ja: '$V_{DD}=5$ V、$V_{TN}=2$ V、$|V_{TP}|=2$ V として 4 通りの入力を順に見ます。A=0、B=0：NMOS は 2 個とも遮断し、PMOS は 2 個とも $v_{GS}=-5$ V で導通するため L=5 V です。A=0、B=1：TN1 が遮断して直列プルダウンを切り、TP1 が導通して L を 5 V に引き上げます。A=1、B=0：TN2 が遮断し TP2 が導通するので L=5 V です。A=1、B=1：NMOS は 2 個とも $v_{GS}=5$ V で導通し、PMOS は 2 個とも $v_{GS}=0$ で遮断するため、L は直列 NMOS を通って 0 V に放電します。出力が 0 になるのは全入力が 1 のときだけ、つまり $L=(AB)^{\\prime}$ です。定常状態ではプルアップとプルダウンが同時に導通しないので、静的電力はほぼゼロのままです。3 入力 NAND は直列 NMOS を 3 個、並列 PMOS を 3 個にするだけで、合計 6 素子です。',
        ko: '$V_{DD}=5$ V, $V_{TN}=2$ V, $|V_{TP}|=2$ V라 하고 네 가지 입력을 차례로 봅시다. A=0, B=0: NMOS 두 개는 모두 차단되고 PMOS 두 개는 모두 $v_{GS}=-5$ V라 도통하므로 L=5 V입니다. A=0, B=1: TN1이 차단되어 직렬 풀다운을 끊고 TP1이 도통해 L을 5 V로 올립니다. A=1, B=0: TN2가 차단되고 TP2가 도통하므로 L=5 V입니다. A=1, B=1: NMOS 두 개는 모두 $v_{GS}=5$ V로 도통하고 PMOS 두 개는 모두 $v_{GS}=0$으로 차단되어 L이 직렬 NMOS를 통해 0 V로 방전됩니다. 출력이 0이 되는 것은 모든 입력이 1일 때뿐, 즉 $L=(AB)^{\\prime}$입니다. 정상 상태에서 풀업과 풀다운은 동시에 도통하지 않으므로 정적 전력은 거의 0입니다. 3입력 NAND는 직렬 NMOS 세 개와 병렬 PMOS 세 개, 모두 6개의 소자로 만들면 됩니다.',
      },
    },
    {
      title: { zh: '④ 万能门与德摩根：只用 NAND 搭出 NOT、AND、OR、XOR', en: '④ Universal gate and De Morgan: NOT, AND, OR and XOR from NANDs alone', ja: '④ 万能ゲートとド・モルガン：NAND だけで NOT・AND・OR・XOR を作る', ko: '④ 만능 게이트와 드모르간: NAND만으로 NOT, AND, OR, XOR 만들기' },
      text: {
        zh: '由德摩根定律，$L=(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$：与非门等价于“输入带反相泡的或门”，两个输入都加反相泡就把 NAND 读成 OR。反过来，只用 2 输入 NAND 可以搭出所有基本运算：把两个输入并在一起，$(A\\cdot A)^{\\prime}=A^{\\prime}$ 得到非门；再接一级反相器 $((AB)^{\\prime})^{\\prime}=AB$ 得到与门，共 2 个 NAND；先分别把 A、B 反相，再送入 NAND，$(A^{\\prime}B^{\\prime})^{\\prime}=A+B$ 得到或门，共 3 个 NAND；异或门可用 4 个 NAND：$N_1=(AB)^{\\prime}$，$N_2=(AN_1)^{\\prime}$，$N_3=(BN_1)^{\\prime}$，$L=(N_2N_3)^{\\prime}=A\\oplus B$。一片 74HC00 正好有 4 个 NAND，所以一片芯片就能搭出一个完整的异或门。',
        en: 'By De Morgan, $L=(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$: a NAND is equivalent to an OR with inverted inputs, so adding bubbles to both inputs turns NAND into OR. Conversely, 2-input NANDs alone can build every basic operation. Tie the two inputs together and $(A\\cdot A)^{\\prime}=A^{\\prime}$ gives a NOT gate. Follow the NAND with an inverter, $((AB)^{\\prime})^{\\prime}=AB$, and you have an AND using two NAND gates. Invert A and B first and combine them in a NAND, $(A^{\\prime}B^{\\prime})^{\\prime}=A+B$, and you have an OR using three NAND gates. An XOR takes four NANDs: $N_1=(AB)^{\\prime}$, $N_2=(AN_1)^{\\prime}$, $N_3=(BN_1)^{\\prime}$, and $L=(N_2N_3)^{\\prime}=A\\oplus B$. One 74HC00 contains exactly four NAND gates, so a single chip can hold a complete XOR.',
        ja: 'ド・モルガンの定理により $L=(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$ です。NAND は入力に反転バブルを付けた OR と等価で、両入力にバブルを付けると NAND を OR として読めます。逆に、2 入力 NAND だけで基本演算をすべて作れます。2 入力をつなげば $(A\\cdot A)^{\\prime}=A^{\\prime}$ で NOT になります。その後にインバータを 1 段足せば $((AB)^{\\prime})^{\\prime}=AB$ で AND になり、NAND 2 個です。先に A、B をそれぞれ反転してから NAND に入れれば $(A^{\\prime}B^{\\prime})^{\\prime}=A+B$ で OR になり、NAND 3 個です。XOR は NAND 4 個で作れます。$N_1=(AB)^{\\prime}$、$N_2=(AN_1)^{\\prime}$、$N_3=(BN_1)^{\\prime}$、$L=(N_2N_3)^{\\prime}=A\\oplus B$ です。74HC00 にはちょうど NAND が 4 個入っているので、1 チップで完全な XOR を 1 つ作れます。',
        ko: '드모르간 법칙에 따라 $L=(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$입니다. NAND는 입력에 반전 버블을 붙인 OR와 같으므로 두 입력에 버블을 붙이면 NAND를 OR로 읽을 수 있습니다. 반대로 2입력 NAND만으로 모든 기본 연산을 만들 수 있습니다. 두 입력을 묶으면 $(A\\cdot A)^{\\prime}=A^{\\prime}$로 NOT이 됩니다. 그 뒤에 인버터를 한 단 더하면 $((AB)^{\\prime})^{\\prime}=AB$로 AND가 되며 NAND 2개가 듭니다. A, B를 각각 반전한 뒤 NAND에 넣으면 $(A^{\\prime}B^{\\prime})^{\\prime}=A+B$로 OR가 되고 NAND 3개가 듭니다. XOR은 NAND 4개로 만들 수 있습니다. $N_1=(AB)^{\\prime}$, $N_2=(AN_1)^{\\prime}$, $N_3=(BN_1)^{\\prime}$, $L=(N_2N_3)^{\\prime}=A\\oplus B$입니다. 74HC00에는 NAND가 정확히 4개 들어 있으므로 칩 하나로 완전한 XOR 하나를 만들 수 있습니다.',
      },
    },
    {
      title: { zh: '⑤ 速度、多输入与 74HC00 封装', en: '⑤ Speed, fan-in and the 74HC00 package', ja: '⑤ 速度・多入力・74HC00 のパッケージ', ko: '⑤ 속도, 다입력, 74HC00 패키지' },
      text: {
        zh: '多输入 NAND 的代价在串联下拉：3 输入时三只 NMOS 串联，等效导通电阻变为单管的三倍，输出下降沿变慢；而并联 PMOS 让上升沿相对较快。因此高扇入 NAND 常把 NMOS 加宽来补偿，或者拆成多级 2 输入 NAND。74HC00 在 5 V、15 pF 负载下传输延迟约 7–9 ns，比 74HC04 反相器（约 6 ns）略慢，带载能力为额定 ±4 mA。封装内 4 个门完全独立：1A、1B 在引脚 1、2，1Y 在引脚 3；2A、2B 在 4、5，2Y 在 6；7 脚 GND、14 脚 VCC；右侧 8 脚是 3Y、9/10 脚是 3A/3B、11 脚是 4Y、12/13 脚是 4A/4B。未用的输入必须接 VDD 或 GND，未用的输出可以悬空。',
        en: 'The price of more inputs is paid in the series pull-down: with three inputs, three NMOS devices in series triple the effective on-resistance and slow the falling output edge, while the parallel PMOS devices keep the rising edge relatively fast. High-fan-in NANDs therefore widen their NMOS devices or are split into stages of 2-input NANDs. The 74HC00 has about 7–9 ns propagation delay at 5 V with a 15 pF load, slightly slower than the 74HC04 inverter (about 6 ns), and is rated at ±4 mA. Its four gates are fully independent: 1A and 1B are pins 1 and 2 with 1Y on pin 3; 2A and 2B are pins 4 and 5 with 2Y on pin 6; pin 7 is GND and pin 14 is VCC; on the right side pin 8 is 3Y, pins 9/10 are 3A/3B, pin 11 is 4Y, and pins 12/13 are 4A/4B. Unused inputs must go to VDD or GND, while unused outputs may be left open.',
        ja: '入力を増やす代償は直列プルダウン側で払います。3 入力では NMOS 3 個が直列になり、等価オン抵抗が 1 個の 3 倍になって出力の立ち下がりが遅くなります。一方、並列 PMOS のおかげで立ち上がりは比較的速いままです。そのため高ファンインの NAND では NMOS を広げて補償したり、2 入力 NAND の多段に分けたりします。74HC00 の伝搬遅延時間は 5 V、15 pF 負荷で約 7〜9 ns で、74HC04 インバータ（約 6 ns）よりやや遅く、定格駆動電流は ±4 mA です。内蔵する 4 ゲートは完全に独立しています。1A・1B が 1・2 番ピンで 1Y が 3 番ピン、2A・2B が 4・5 番ピンで 2Y が 6 番ピン、7 番ピンが GND、14 番ピンが VCC です。右側は 8 番ピンが 3Y、9・10 番ピンが 3A・3B、11 番ピンが 4Y、12・13 番ピンが 4A・4B です。未使用入力は VDD か GND に接続し、未使用出力は開放のままで構いません。',
        ko: '입력을 늘리는 대가는 직렬 풀다운에서 치릅니다. 3입력이면 NMOS 세 개가 직렬로 연결되어 등가 온 저항이 한 개의 세 배가 되고 출력 하강 에지가 느려집니다. 반면 병렬 PMOS 덕분에 상승 에지는 비교적 빠릅니다. 그래서 고팬인 NAND는 NMOS 폭을 넓혀 보상하거나 2입력 NAND 여러 단으로 나눕니다. 74HC00은 5 V, 15 pF 부하에서 전파 지연이 약 7~9 ns로 74HC04 인버터(약 6 ns)보다 조금 느리며 정격 구동 전류는 ±4 mA입니다. 내장된 네 게이트는 완전히 독립적입니다. 1A, 1B가 1, 2번 핀이고 1Y가 3번 핀이며, 2A, 2B가 4, 5번 핀, 2Y가 6번 핀입니다. 7번은 GND, 14번은 VCC입니다. 오른쪽은 8번이 3Y, 9/10번이 3A/3B, 11번이 4Y, 12/13번이 4A/4B입니다. 안 쓰는 입력은 VDD나 GND에 연결하고, 안 쓰는 출력은 열어 두어도 됩니다.',
      },
    },
    {
      title: { zh: '⑥ 进入系统：74HC138 + NAND 实现逻辑函数，交叉耦合构成 SR 锁存器', en: '⑥ Into a system: 74HC138 + NAND to build a function, cross-coupled NANDs as an SR latch', ja: '⑥ システムへ：74HC138＋NAND で論理関数を実現、交差結合で SR ラッチ', ko: '⑥ 시스템으로: 74HC138 + NAND로 논리 함수 구현, 교차 결합 SR 래치' },
      text: {
        zh: '在组合逻辑系统中，74HC138 译码器的输出低有效，恰好与 NAND“全 1 才出 0”的输入特性匹配：$Y_i^{\\prime}=m_i^{\\prime}$，把需要的最小项输出接到一个多输入 NAND，输出就是 $L=(\\prod Y_i^{\\prime})^{\\prime}=\\sum m_i$。例如要实现 $L=AC+AB$，先展开为最小项 $m_5+m_6+m_7$，把 A、B、C 接到 A2、A1、A0 并使能 74HC138（E3=1，E2′=E1′=0），再把 Y5′、Y6′、Y7′ 接到三输入 NAND 即可；三输入 NAND 本身可用 74HC00 的三个 2 输入门搭出（先做出 $AB$，再与 C 相与后取反）。在时序电路中，两个 NAND 交叉耦合（$\\overline{S}$、$\\overline{R}$ 低有效）就是最基本的 SR 锁存器：$\\overline{S}=\\overline{R}=1$ 保持，$\\overline{S}=0$ 置 1，$\\overline{R}=0$ 清 0，$\\overline{S}=\\overline{R}=0$ 是应避免的禁用状态。',
        en: 'In combinational systems the active-low outputs of a 74HC138 decoder match the NAND input rule perfectly: $Y_i^{\\prime}=m_i^{\\prime}$, so feeding the needed minterm outputs into a multi-input NAND gives $L=(\\prod Y_i^{\\prime})^{\\prime}=\\sum m_i$. For example, to build $L=AC+AB$, expand it to $m_5+m_6+m_7$, connect A, B, C to A2, A1, A0, enable the 74HC138 (E3=1, E2′=E1′=0), and feed Y5′, Y6′ and Y7′ into a 3-input NAND; the 3-input NAND itself can be made from three 2-input gates of a 74HC00 — two gates make $AB$ (a NAND followed by a tied-input inverter), and the third NANDs that result with C to give $(ABC)^{\\prime}$. In sequential circuits, two cross-coupled NANDs with active-low $\\overline{S}$ and $\\overline{R}$ form the basic SR latch: $\\overline{S}=\\overline{R}=1$ holds, $\\overline{S}=0$ sets Q to 1, $\\overline{R}=0$ resets Q to 0, and $\\overline{S}=\\overline{R}=0$ is the forbidden state to avoid.',
        ja: '組合せ論理システムでは、74HC138 デコーダのアクティブ LOW 出力が NAND の「すべて 1 のときだけ 0」という入力規則にちょうど合います。$Y_i^{\\prime}=m_i^{\\prime}$ なので、必要な最小項の出力を多入力 NAND に入れれば $L=(\\prod Y_i^{\\prime})^{\\prime}=\\sum m_i$ が得られます。たとえば $L=AC+AB$ を作るには、まず最小項 $m_5+m_6+m_7$ に展開し、A、B、C を A2、A1、A0 に接続して 74HC138 を有効にし（E3=1、E2′=E1′=0）、Y5′、Y6′、Y7′ を 3 入力 NAND に入れます。3 入力 NAND 自体は 74HC00 の 2 入力ゲート 3 個で作れます（まず $AB$ を作り、それと C の NAND を取る）。順序回路では、2 つの NAND を交差結合したもの（$\\overline{S}$、$\\overline{R}$ はアクティブ LOW）が基本の SR ラッチです。$\\overline{S}=\\overline{R}=1$ で保持、$\\overline{S}=0$ で Q を 1 にセット、$\\overline{R}=0$ で Q を 0 にリセット、$\\overline{S}=\\overline{R}=0$ は避けるべき禁止状態です。',
        ko: '조합 논리 시스템에서 74HC138 디코더의 액티브 LOW 출력은 NAND의 ‘모두 1일 때만 0’이라는 입력 규칙과 잘 맞습니다. $Y_i^{\\prime}=m_i^{\\prime}$이므로 필요한 최소항 출력들을 다입력 NAND에 넣으면 $L=(\\prod Y_i^{\\prime})^{\\prime}=\\sum m_i$를 얻습니다. 예를 들어 $L=AC+AB$를 만들려면 먼저 최소항 $m_5+m_6+m_7$로 전개하고, A, B, C를 A2, A1, A0에 연결해 74HC138을 인에이블한 뒤(E3=1, E2′=E1′=0), Y5′, Y6′, Y7′을 3입력 NAND에 넣습니다. 3입력 NAND 자체는 74HC00의 2입력 게이트 세 개로 만들 수 있습니다(먼저 $AB$를 만들고 그것을 C와 NAND). 순차 회로에서는 NAND 두 개를 교차 결합한 것($\\overline{S}$, $\\overline{R}$는 액티브 LOW)이 기본 SR 래치입니다. $\\overline{S}=\\overline{R}=1$이면 유지, $\\overline{S}=0$이면 Q를 1로 세트, $\\overline{R}=0$이면 Q를 0으로 리셋하며, $\\overline{S}=\\overline{R}=0$은 피해야 할 금지 상태입니다.',
      },
    },
  ],
  pins: [
    { name: '1A', role: { zh: '第 1 个与非门的输入 A（引脚 1）；与 1B 同时为 1 时，1Y 才输出 0。', en: 'Input A of NAND gate 1 (pin 1); 1Y goes low only when 1A and 1B are both 1.', ja: 'NAND ゲート 1 の入力 A（1 番ピン）。1A と 1B がともに 1 のときだけ 1Y が 0 になります。', ko: 'NAND 게이트 1의 입력 A(1번 핀). 1A와 1B가 모두 1일 때만 1Y가 0이 됩니다.' } },
    { name: '1B', role: { zh: '第 1 个与非门的输入 B（引脚 2）；与 1A 完全对等。', en: 'Input B of NAND gate 1 (pin 2); logically identical in weight to 1A.', ja: 'NAND ゲート 1 の入力 B（2 番ピン）。1A と論理的に完全に対等です。', ko: 'NAND 게이트 1의 입력 B(2번 핀)로 1A와 논리적으로 완전히 대등합니다.' } },
    { name: '1Y', role: { zh: '第 1 个与非门的输出（引脚 3）：$1Y=(1A\\cdot1B)^{\\prime}$，推挽输出。', en: 'Output of NAND gate 1 (pin 3): $1Y=(1A\\cdot1B)^{\\prime}$, a push-pull output.', ja: 'NAND ゲート 1 の出力（3 番ピン）：$1Y=(1A\\cdot1B)^{\\prime}$。プッシュプル出力です。', ko: 'NAND 게이트 1의 출력(3번 핀): $1Y=(1A\\cdot1B)^{\\prime}$이며 푸시풀 출력입니다.' } },
    { name: '2A', role: { zh: '第 2 个与非门的输入 A（引脚 4），与第 1 个门独立。', en: 'Input A of NAND gate 2 (pin 4), independent of gate 1.', ja: 'NAND ゲート 2 の入力 A（4 番ピン）。ゲート 1 とは独立です。', ko: 'NAND 게이트 2의 입력 A(4번 핀)로 게이트 1과 독립입니다.' } },
    { name: '2B', role: { zh: '第 2 个与非门的输入 B（引脚 5）。', en: 'Input B of NAND gate 2 (pin 5).', ja: 'NAND ゲート 2 の入力 B（5 番ピン）。', ko: 'NAND 게이트 2의 입력 B(5번 핀)입니다.' } },
    { name: '2Y', role: { zh: '第 2 个与非门的输出（引脚 6）：$2Y=(2A\\cdot2B)^{\\prime}$。', en: 'Output of NAND gate 2 (pin 6): $2Y=(2A\\cdot2B)^{\\prime}$.', ja: 'NAND ゲート 2 の出力（6 番ピン）：$2Y=(2A\\cdot2B)^{\\prime}$。', ko: 'NAND 게이트 2의 출력(6번 핀): $2Y=(2A\\cdot2B)^{\\prime}$입니다.' } },
    { name: 'GND', role: { zh: '接地端（引脚 7）：0 V 参考点；右侧 8–13 脚还排着第 3、4 个门（3Y、3A、3B、4Y、4A、4B）。', en: 'Ground (pin 7): the 0 V reference; pins 8–13 on the right side carry gates 3 and 4 (3Y, 3A, 3B, 4Y, 4A, 4B).', ja: 'グランド（7 番ピン）：0 V の基準。右側の 8〜13 番ピンにはゲート 3 と 4（3Y、3A、3B、4Y、4A、4B）が並びます。', ko: '접지(7번 핀): 0 V 기준입니다. 오른쪽 8~13번 핀에는 게이트 3과 4(3Y, 3A, 3B, 4Y, 4A, 4B)가 놓여 있습니다.' } },
    { name: 'VCC', role: { zh: '正电源端（引脚 14）：74HC 系列 2–6 V（典型 5 V）；引脚 1 是 1A 而不是 1Y，注意与 74HC02 不同。', en: 'Positive supply (pin 14): 2–6 V for 74HC (5 V typical); pin 1 is input 1A, not output 1Y — unlike the 74HC02.', ja: '正電源（14 番ピン）：74HC は 2〜6 V（典型 5 V）。1 番ピンは 1Y ではなく入力 1A で、74HC02 とは異なります。', ko: '양의 전원(14번 핀): 74HC는 2~6 V(보통 5 V)입니다. 1번 핀이 1Y가 아니라 입력 1A인 점이 74HC02와 다릅니다.' } },
  ],
  specs: [
    { label: { zh: '电源电压 VDD', en: 'Supply voltage VDD', ja: '電源電圧 VDD', ko: '전원 전압 VDD' }, value: { zh: '74HC：2–6 V（典型 5 V）；74HCT：4.5–5.5 V', en: '74HC: 2–6 V (5 V typical); 74HCT: 4.5–5.5 V', ja: '74HC：2〜6 V（典型 5 V）、74HCT：4.5〜5.5 V', ko: '74HC: 2~6 V(보통 5 V), 74HCT: 4.5~5.5 V' } },
    { label: { zh: '逻辑电平与噪声容限（5 V）', en: 'Logic levels and noise margins (5 V)', ja: '論理レベルとノイズ余裕度（5 V）', ko: '논리 레벨과 잡음 여유(5 V)' }, value: { zh: 'VIH(min)=3.5 V，VIL(max)=1.5 V；VOH(min)≈4.9 V，VOL(max)≈0.1 V；噪声容限约 1.4 V', en: 'VIH(min)=3.5 V, VIL(max)=1.5 V; VOH(min)≈4.9 V, VOL(max)≈0.1 V; noise margins about 1.4 V', ja: 'VIH(min)=3.5 V、VIL(max)=1.5 V、VOH(min)≈4.9 V、VOL(max)≈0.1 V。ノイズ余裕度は約 1.4 V', ko: 'VIH(min)=3.5 V, VIL(max)=1.5 V, VOH(min)≈4.9 V, VOL(max)≈0.1 V, 잡음 여유 약 1.4 V' } },
    { label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延時間 tpd', ko: '전파 지연 tpd' }, value: { zh: '约 7–9 ns（74HC00，5 V、15 pF，典型）；输入越多，串联下拉越慢', en: 'About 7–9 ns (74HC00 at 5 V, 15 pF, typical); more inputs slow the series pull-down further', ja: '約 7〜9 ns（74HC00、5 V、15 pF、典型値）。入力が増えるほど直列プルダウンは遅くなります', ko: '약 7~9 ns(74HC00, 5 V, 15 pF, 보통값). 입력이 많을수록 직렬 풀다운이 느려집니다' } },
    { label: { zh: '静态与动态功耗', en: 'Static and dynamic power', ja: '静的電力と動的電力', ko: '정적 전력과 동적 전력' }, value: { zh: '静态电流 µA 级、静态功耗近零；动态功耗约 $C_{PD}V_{DD}^2f$，CPD ≈ 20 pF', en: 'Static current in the µA range, so static power is nearly zero; dynamic power about $C_{PD}V_{DD}^2f$ with CPD ≈ 20 pF', ja: '静的電流は µA 程度で静的電力はほぼゼロ。動的電力は約 $C_{PD}V_{DD}^2f$、CPD ≈ 20 pF', ko: '정적 전류는 µA 수준이라 정적 전력이 거의 0이고, 동적 전력은 약 $C_{PD}V_{DD}^2f$, CPD ≈ 20 pF입니다' } },
    { label: { zh: '输出驱动与扇出', en: 'Output drive and fan-out', ja: '出力駆動とファンアウト', ko: '출력 구동과 팬아웃' }, value: { zh: '额定 ±4 mA（4.5 V）；直流扇出极大，实际受输入电容（每门几 pF）与速度限制', en: '±4 mA rated (4.5 V); DC fan-out is very large, limited in practice by a few pF of input capacitance per gate and by speed', ja: '定格 ±4 mA（4.5 V）。直流ファンアウトは非常に大きいものの、実際は 1 ゲート数 pF の入力容量と速度で制限されます', ko: '정격 ±4 mA(4.5 V). 직류 팬아웃은 매우 크지만 실제로는 게이트당 몇 pF의 입력 커패시턴스와 속도에 제한됩니다' } },
    { label: { zh: '封装与门数', en: 'Package and gate count', ja: 'パッケージとゲート数', ko: '패키지와 게이트 수' }, value: { zh: '四路 2 输入与非门，14 脚 DIP/SOIC；每门 4 只 MOS 管，3 输入为 6 只', en: 'Four 2-input NAND gates in a 14-pin DIP/SOIC; 4 MOS devices per gate, 6 for a 3-input gate', ja: '2 入力 NAND を 4 個内蔵、14 ピン DIP/SOIC。1 ゲート 4 素子、3 入力なら 6 素子', ko: '2입력 NAND 4개, 14핀 DIP/SOIC. 게이트당 MOS 소자 4개, 3입력이면 6개' } },
  ],
  formulas: [
    { title: { zh: '与非逻辑与德摩根定律', en: 'NAND and De Morgan', ja: 'NAND の論理式とド・モルガンの定理', ko: 'NAND 논리식과 드모르간 법칙' }, tex: String.raw`L = (A\cdot B)^{\prime} = A^{\prime} + B^{\prime}`, note: { zh: '只有输入全为 1 时输出 0；等价于“输入带反相泡的或门”（负或门）。', en: 'The output is 0 only when every input is 1; equivalently, an OR gate with inverted inputs (negative-OR).', ja: 'すべての入力が 1 のときだけ出力 0。入力に反転バブルを付けた OR（負論理 OR）と等価です。', ko: '모든 입력이 1일 때만 출력이 0이며, 입력에 반전 버블을 붙인 OR(부논리 OR)와 등가입니다.' } },
    { title: { zh: '只用 NAND 实现 NOT、AND、OR', en: 'NOT, AND and OR from NANDs only', ja: 'NAND だけで NOT・AND・OR を作る', ko: 'NAND만으로 NOT, AND, OR 만들기' }, tex: String.raw`A^{\prime}=(A\cdot A)^{\prime}\qquad A\cdot B=((A\cdot B)^{\prime})^{\prime}\qquad A+B=(A^{\prime}\cdot B^{\prime})^{\prime}`, note: { zh: '分别需要 1、2、3 个 2 输入 NAND；第二式中外侧的 NAND 接成反相器。', en: 'These use 1, 2 and 3 two-input NANDs respectively; in the second expression the outer NAND is wired as an inverter.', ja: 'それぞれ 2 入力 NAND を 1 個、2 個、3 個使います。2 番目の式では外側の NAND をインバータとして配線します。', ko: '각각 2입력 NAND 1개, 2개, 3개가 듭니다. 두 번째 식에서 바깥쪽 NAND는 인버터로 배선합니다.' } },
    { title: { zh: '4 个 NAND 构成异或门', en: 'XOR from four NAND gates', ja: 'NAND 4 個で作る XOR', ko: 'NAND 4개로 만드는 XOR' }, tex: String.raw`N_1=(A\cdot B)^{\prime}\quad N_2=(A\cdot N_1)^{\prime}\quad N_3=(B\cdot N_1)^{\prime}\quad A\oplus B=(N_2\cdot N_3)^{\prime}`, note: { zh: '4 个 2 输入 NAND 恰好装满一片 74HC00；把 N1～N3 代入末式可验证四种输入。', en: 'Exactly four 2-input NANDs fill one 74HC00; substitute N1–N3 into the last expression to verify all four input combinations.', ja: '2 入力 NAND 4 個で 74HC00 をちょうど 1 チップ使います。N1〜N3 を最後の式に代入すれば 4 通りの入力を確認できます。', ko: '2입력 NAND 네 개로 74HC00 한 칩을 꽉 채웁니다. N1~N3을 마지막 식에 대입하면 네 가지 입력을 확인할 수 있습니다.' } },
    { title: { zh: '三输入与非门', en: 'Three-input NAND', ja: '3 入力 NAND', ko: '3입력 NAND' }, tex: String.raw`L=(A\cdot B\cdot C)^{\prime}`, note: { zh: '3 只 NMOS 串联下拉 + 3 只 PMOS 并联上拉，共 6 只 MOS 管；串联越多，下拉越慢。', en: 'Three series NMOS pull-down devices plus three parallel PMOS pull-up devices: six MOS transistors in total. More series devices mean a slower pull-down.', ja: '直列 NMOS 3 個のプルダウンと並列 PMOS 3 個のプルアップ、合計 6 素子です。直列が増えるほどプルダウンは遅くなります。', ko: '직렬 NMOS 세 개의 풀다운과 병렬 PMOS 세 개의 풀업, 모두 6개 소자입니다. 직렬이 늘수록 풀다운이 느려집니다.' } },
  ],
  applications: [
    { title: { zh: '地址译码与片选', en: 'Address decoding and chip select', ja: 'アドレスデコードとチップセレクト', ko: '주소 디코딩과 칩 선택' }, text: { zh: '存储器和外设的片选通常是低有效：当地址总线的高位全为 1 时，用一个多输入 NAND 输出低电平选中芯片，省去额外反相器。74HC138 的低有效输出也常用 NAND 收集成任意最小项之和。', en: 'Memory and peripheral chip selects are usually active-low: when all upper address bits are 1, a multi-input NAND outputs a low level to select the device without an extra inverter. The active-low outputs of a 74HC138 are likewise collected through a NAND into any sum of minterms.', ja: 'メモリや周辺機器のチップセレクトは通常アクティブ LOW です。アドレス上位ビットがすべて 1 のとき、多入力 NAND が LOW を出して素子を選び、余分なインバータを省けます。74HC138 のアクティブ LOW 出力も、NAND で集めて任意の最小項の和にできます。', ko: '메모리와 주변 장치의 칩 선택은 보통 액티브 LOW입니다. 주소 상위 비트가 모두 1일 때 다입력 NAND가 LOW를 출력해 소자를 선택하므로 인버터를 아낄 수 있습니다. 74HC138의 액티브 LOW 출력도 NAND로 모아 임의의 최소항 합으로 만들 수 있습니다.' } },
    { title: { zh: '只用 NAND 实现任意逻辑', en: 'Any logic function from NANDs alone', ja: 'NAND だけで任意の論理を実装', ko: 'NAND만으로 임의 논리 구현' }, text: { zh: '一片 74HC00 的四个 NAND 可以搭出非门、与门、或门，或刚好一个 4-NAND 异或门。面包板实验和 CMOS 标准单元库都偏爱 NAND，因为它的结构最直接、速度与功耗折中好。', en: 'The four NANDs in one 74HC00 can make NOT, AND and OR gates, or exactly one 4-NAND XOR. Breadboard experiments and CMOS standard-cell libraries both favor NAND because its structure is the most direct and its speed–power trade-off is good.', ja: '74HC00 1 チップの NAND 4 個で、NOT・AND・OR を作れますし、ちょうど 4 個で XOR 1 個も作れます。ブレッドボード実験でも CMOS 標準セルライブラリでも、構造が最も直接的で速度と電力のバランスが良い NAND が好まれます。', ko: '74HC00 한 칩의 NAND 네 개로 NOT, AND, OR를 만들 수 있고, 정확히 네 개로 XOR 하나도 만들 수 있습니다. 브레드보드 실험과 CMOS 표준 셀 라이브러리 모두 구조가 가장 직접적이고 속도와 전력의 절충이 좋은 NAND를 선호합니다.' } },
    { title: { zh: '交叉耦合 SR 锁存器', en: 'Cross-coupled NAND SR latch', ja: '交差結合 NAND の SR ラッチ', ko: '교차 결합 NAND SR 래치' }, text: { zh: '两个 NAND 的输出与对方输入交叉相连，就是低有效的 $\\overline{S}$-$\\overline{R}$ 锁存器，可存储 1 位状态，常用于按键消抖和简单标志位寄存；注意避免 $\\overline{S}=\\overline{R}=0$。', en: 'Two NANDs with each output cross-coupled to the other input form the active-low $\\overline{S}$-$\\overline{R}$ latch, which stores one bit and is used for switch debouncing and simple flags; avoid $\\overline{S}=\\overline{R}=0$.', ja: '2 つの NAND の出力を互いの入力へ交差結合すると、アクティブ LOW の $\\overline{S}$-$\\overline{R}$ ラッチになります。1 ビットを記憶でき、スイッチのチャタリング除去や簡単なフラグ保持に使われます。$\\overline{S}=\\overline{R}=0$ は避けます。', ko: 'NAND 두 개의 출력을 서로의 입력에 교차 결합하면 액티브 LOW $\\overline{S}$-$\\overline{R}$ 래치가 됩니다. 1비트를 저장할 수 있어 스위치 채터링 제거나 간단한 플래그 보관에 쓰이며, $\\overline{S}=\\overline{R}=0$은 피해야 합니다.' } },
    { title: { zh: '控制门控与简易振荡器', en: 'Control gating and simple oscillators', ja: '制御信号のゲートと簡易発振器', ko: '제어 신호 게이팅과 간단한 발진기' }, text: { zh: '把时钟和一个使能信号送入 NAND，可在使能无效时把时钟“关掉”（输出恒为 1）；两个 NAND 加 RC 还可组成简易多谐振荡器，是低成本闪烁灯和蜂鸣器驱动的基础。', en: 'Feeding a clock and an enable into a NAND turns the clock off (output held at 1) when the enable is inactive; two NANDs plus an RC network also make a simple astable oscillator, the basis of low-cost blinker and buzzer drivers.', ja: 'クロックとイネーブルを NAND に入れると、イネーブル無効時にクロックを止めて出力を 1 に固定できます。また NAND 2 個と RC で簡単な無安定マルチバイブレータを作れ、低コストの点滅回路やブザー駆動の基礎になります。', ko: '클록과 인에이블을 NAND에 넣으면 인에이블이 비활성일 때 클록을 꺼서 출력을 1로 고정할 수 있습니다. 또 NAND 두 개와 RC로 간단한 무안정 멀티바이브레이터를 만들 수 있어 저비용 점멸 회로와 부저 구동의 기초가 됩니다.' } },
  ],
  pitfalls: [
    { title: { zh: '把 NAND 当成 AND 用', en: 'Treating NAND as AND', ja: 'NAND を AND として使ってしまう', ko: 'NAND를 AND로 착각한다' }, text: { zh: 'NAND 的输出端带反相泡，只有输入全 1 时才输出 0，不是 1。判断一个门先看输出有没有泡；用 NAND 搭 AND 必须在输出再接一级反相器（或再套一个输入并接的 NAND）。', en: 'The NAND output has an inversion bubble: it outputs 0, not 1, when all inputs are 1. Always check the bubble at the output; to make an AND from NANDs you must add an output inverter (or one more NAND with its inputs tied).', ja: 'NAND の出力には反転バブルがあり、全入力が 1 のときは 1 ではなく 0 を出します。ゲートを見るときはまず出力のバブルを確認しましょう。NAND から AND を作るには、出力にインバータをもう 1 段足すか、入力をつないだ NAND をもう 1 個重ねます。', ko: 'NAND 출력에는 반전 버블이 있어 모든 입력이 1일 때 1이 아니라 0을 출력합니다. 게이트를 볼 때는 먼저 출력의 버블을 확인하세요. NAND로 AND를 만들려면 출력에 인버터를 한 단 더 달거나 입력을 묶은 NAND를 하나 더 겹칩니다.' } },
    { title: { zh: 'CMOS 未用输入悬空', en: 'Leaving unused CMOS inputs floating', ja: '未使用の CMOS 入力を浮かせる', ko: '안 쓰는 CMOS 입력을 띄워 둔다' }, text: { zh: '74HC00 中未用的输入——包括整个未用门的输入和已用门多余的输入——都必须接 VDD 或 GND。把 2 输入 NAND 当反相器时，可把两个输入并接，也可把多余输入接 VDD。悬空会让功耗上升并可能误翻转。', en: 'Every unused input on a 74HC00 — inputs of an unused gate and spare inputs of a used gate — must be tied to VDD or GND. To use a 2-input NAND as an inverter, either tie both inputs together or tie the spare input to VDD. Floating inputs raise power and can cause false switching.', ja: '74HC00 の未使用入力は、使っていないゲートの入力も使用中ゲートの余った入力も、すべて VDD か GND に接続します。2 入力 NAND をインバータとして使うときは、2 入力をつなぐか、余った入力を VDD に接続します。浮かせると消費電力が増え、誤動作の原因になります。', ko: '74HC00의 안 쓰는 입력은 사용하지 않는 게이트의 입력과 사용 중인 게이트의 남는 입력 모두 VDD나 GND에 연결해야 합니다. 2입력 NAND를 인버터로 쓸 때는 두 입력을 묶거나 남는 입력을 VDD에 연결합니다. 띄워 두면 전력이 커지고 잘못 동작할 수 있습니다.' } },
    { title: { zh: '误以为 NAND 满足结合律', en: 'Assuming NAND is associative', ja: 'NAND に結合法則があると誤解する', ko: 'NAND에 결합법칙이 있다고 착각한다' }, text: { zh: '$\\mathrm{NAND}(\\mathrm{NAND}(A,B),C)=AB+C^{\\prime}$，而 $\\mathrm{NAND}(A,\\mathrm{NAND}(B,C))=A^{\\prime}+BC$，两者不相等。级联多级 NAND 时一定要逐级写出表达式或用德摩根化简，不能像加法那样随便加括号。', en: '$\\mathrm{NAND}(\\mathrm{NAND}(A,B),C)=AB+C^{\\prime}$, whereas $\\mathrm{NAND}(A,\\mathrm{NAND}(B,C))=A^{\\prime}+BC$; they are not equal. Whenever you cascade NANDs, write the expression stage by stage or simplify with De Morgan — do not regroup parentheses as if this were addition.', ja: '$\\mathrm{NAND}(\\mathrm{NAND}(A,B),C)=AB+C^{\\prime}$ ですが、$\\mathrm{NAND}(A,\\mathrm{NAND}(B,C))=A^{\\prime}+BC$ で両者は等しくありません。NAND を多段に接続するときは、各段の式を書き出すかド・モルガンで整理します。足し算のように括弧を付け替えてはいけません。', ko: '$\\mathrm{NAND}(\\mathrm{NAND}(A,B),C)=AB+C^{\\prime}$이지만 $\\mathrm{NAND}(A,\\mathrm{NAND}(B,C))=A^{\\prime}+BC$로 둘은 같지 않습니다. NAND를 여러 단 연결할 때는 단마다 식을 써 두거나 드모르간으로 정리해야 하며, 덧셈처럼 괄호를 마음대로 바꿔서는 안 됩니다.' } },
    { title: { zh: '把 74HC00 与 74HC02 直接互换', en: 'Swapping 74HC00 and 74HC02 directly', ja: '74HC00 と 74HC02 をそのまま差し替える', ko: '74HC00과 74HC02를 그대로 바꿔 끼운다' }, text: { zh: '74HC00 的引脚 1 是输入 1A、引脚 3 是输出 1Y；74HC02（或非门）的引脚 1 却是输出 1Y、引脚 2/3 是输入。两者封装相同但引脚功能不同，直接替换会导致输出短路或逻辑全错。', en: 'On the 74HC00, pin 1 is input 1A and pin 3 is output 1Y; on the 74HC02 NOR, pin 1 is output 1Y and pins 2/3 are the inputs. Same package, different pin functions — a direct swap shorts outputs or gives completely wrong logic.', ja: '74HC00 は 1 番ピンが入力 1A、3 番ピンが出力 1Y ですが、74HC02（NOR）は 1 番ピンが出力 1Y で 2・3 番ピンが入力です。パッケージは同じでもピン機能が違うため、そのまま差し替えると出力短絡や論理の誤りを起こします。', ko: '74HC00은 1번 핀이 입력 1A, 3번 핀이 출력 1Y이지만 74HC02(NOR)는 1번 핀이 출력 1Y이고 2, 3번 핀이 입력입니다. 패키지는 같아도 핀 기능이 달라 그대로 바꿔 끼우면 출력 단락이나 논리 오류가 생깁니다.' } },
  ],
  examTips: {
    zh: [
      '二输入 NAND：$L=(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$，只有 A=B=1 时输出 0；n 输入时只有全 1 才输出 0。',
      'CMOS NAND：2 只 PMOS 并联上拉 + 2 只 NMOS 串联下拉，共 4 只管；n 输入为 2n 只；串联 NMOS 使多输入 NAND 下拉变慢。',
      '万能门：NOT 用 1 个 NAND（输入并接），AND 用 2 个，OR 用 3 个，XOR 用 4 个；任何逻辑函数都能只用 NAND 实现。',
      '74HC138 输出低有效：$L=\\sum m_i$ 用 NAND 收集相应的 $Y_i^{\\prime}$，如 $L=AC+AB=m_5+m_6+m_7$ 时接 Y5′、Y6′、Y7′；74HC00 的 VCC=14、GND=7，引脚与 74HC02 不同。',
    ],
    en: [
      '2-input NAND: $L=(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$, so the output is 0 only when A=B=1; for n inputs it is 0 only when all are 1.',
      'CMOS NAND: 2 parallel PMOS pull-up devices plus 2 series NMOS pull-down devices — 4 transistors, or 2n for n inputs. Series NMOS makes multi-input NAND slower on the falling edge.',
      'Universal gate: NOT uses 1 NAND (inputs tied), AND uses 2, OR uses 3, XOR uses 4; any logic function can be built from NANDs alone.',
      'With active-low 74HC138 outputs, $L=\\sum m_i$ is collected by a NAND from the matching $Y_i^{\\prime}$; for $L=AC+AB=m_5+m_6+m_7$ feed Y5′, Y6′, Y7′. The 74HC00 has VCC=14 and GND=7, with a pinout different from the 74HC02.',
    ],
    ja: [
      '2 入力 NAND：$L=(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$。A=B=1 のときだけ出力 0 で、n 入力ではすべて 1 のときだけ 0 になります。',
      'CMOS NAND：並列 PMOS 2 個のプルアップ＋直列 NMOS 2 個のプルダウン、合計 4 素子。n 入力なら 2n 素子です。直列 NMOS のため多入力 NAND は立ち下がりが遅くなります。',
      '万能ゲート：NOT は NAND 1 個（入力をつなぐ）、AND は 2 個、OR は 3 個、XOR は 4 個。任意の論理関数を NAND だけで実現できます。',
      '74HC138 の出力はアクティブ LOW なので、$L=\\sum m_i$ は対応する $Y_i^{\\prime}$ を NAND で集めます。$L=AC+AB=m_5+m_6+m_7$ なら Y5′、Y6′、Y7′ を接続します。74HC00 は VCC=14、GND=7 で、74HC02 とはピン配置が異なります。',
    ],
    ko: [
      '2입력 NAND: $L=(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$이며 A=B=1일 때만 출력이 0입니다. n입력이면 모두 1일 때만 0입니다.',
      'CMOS NAND: 병렬 PMOS 2개 풀업 + 직렬 NMOS 2개 풀다운으로 모두 4개 소자이며, n입력이면 2n개입니다. 직렬 NMOS 때문에 다입력 NAND는 하강 에지가 느려집니다.',
      '만능 게이트: NOT은 NAND 1개(입력 묶음), AND는 2개, OR는 3개, XOR은 4개가 듭니다. 어떤 논리 함수도 NAND만으로 구현할 수 있습니다.',
      '74HC138 출력은 액티브 LOW이므로 $L=\\sum m_i$는 해당 $Y_i^{\\prime}$들을 NAND로 모읍니다. $L=AC+AB=m_5+m_6+m_7$이면 Y5′, Y6′, Y7′을 연결합니다. 74HC00은 VCC=14, GND=7이며 74HC02와 핀 배열이 다릅니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '74HC00 中的一个与非门，A = 1、B = 0（VDD = 5 V），输出是？', en: 'One NAND gate in a 74HC00 has A = 1 and B = 0 (VDD = 5 V). Its output is:', ja: '74HC00 の NAND ゲート 1 個で A = 1、B = 0（VDD = 5 V）のとき、出力は？', ko: '74HC00의 NAND 게이트 하나에 A = 1, B = 0(VDD = 5 V)을 넣으면 출력은?' },
      options: {
        zh: ['0（低电平）', '高阻态 Z', '1（高电平）', '−5 V'],
        en: ['0 (LOW)', 'High-impedance Z', '1 (HIGH)', '−5 V'],
        ja: ['0（LOW）', 'ハイインピーダンス Z', '1（HIGH）', '−5 V'],
        ko: ['0(LOW)', '고임피던스 Z', '1(HIGH)', '−5 V'],
      },
      answer: 2,
      explain: {
        zh: '只要有一个输入为 0，对应的 PMOS 就导通把输出拉高，同时对应的 NMOS 截止切断串联下拉，所以 L=1。输出为 0 只在 A=B=1 时出现；NAND 不是三态门，也没有负电源。',
        en: 'With either input at 0, its PMOS turns on and pulls the output high while its NMOS turns off and breaks the series pull-down, so L=1. The output is 0 only when A=B=1; a NAND is not tri-state and has no negative supply.',
        ja: '入力のどちらかが 0 なら、その PMOS が導通して出力を HIGH に引き上げ、同時に NMOS が遮断して直列プルダウンを切るので L=1 です。出力が 0 になるのは A=B=1 のときだけです。NAND はスリーステートではなく、負電源もありません。',
        ko: '입력 중 하나라도 0이면 그 PMOS가 도통해 출력을 HIGH로 올리고 동시에 NMOS가 차단되어 직렬 풀다운을 끊으므로 L=1입니다. 출력이 0이 되는 것은 A=B=1일 때뿐입니다. NAND는 3상태 소자가 아니고 음전원도 없습니다.',
      },
    },
    {
      question: { zh: '只用 2 输入与非门实现二输入异或 $A\\oplus B$，最少需要几个？', en: 'What is the minimum number of 2-input NAND gates needed to build a 2-input XOR $A\\oplus B$?', ja: '2 入力 NAND だけで 2 入力 XOR $A\\oplus B$ を作るには、最低何個必要？', ko: '2입력 NAND만으로 2입력 XOR $A\\oplus B$를 만들려면 최소 몇 개가 필요할까요?' },
      options: {
        zh: ['2 个', '3 个', '5 个', '4 个'],
        en: ['2', '3', '5', '4'],
        ja: ['2 個', '3 個', '5 個', '4 個'],
        ko: ['2개', '3개', '5개', '4개'],
      },
      answer: 3,
      explain: {
        zh: '4 个 NAND 即可：$N_1=(AB)^{\\prime}$，$N_2=(AN_1)^{\\prime}$，$N_3=(BN_1)^{\\prime}$，$L=(N_2N_3)^{\\prime}=A\\oplus B$。2 个或 3 个 NAND 无法覆盖异或的真值表；5 个是只用或非门实现 XOR 的数目（NAND 只要 4 个）。',
        en: 'Four NANDs suffice: $N_1=(AB)^{\\prime}$, $N_2=(AN_1)^{\\prime}$, $N_3=(BN_1)^{\\prime}$, $L=(N_2N_3)^{\\prime}=A\\oplus B$. Two or three NANDs cannot realize the XOR truth table, and five is the count for a NOR-only XOR (NAND needs only four).',
        ja: 'NAND 4 個で足ります。$N_1=(AB)^{\\prime}$、$N_2=(AN_1)^{\\prime}$、$N_3=(BN_1)^{\\prime}$、$L=(N_2N_3)^{\\prime}=A\\oplus B$ です。2 個や 3 個では XOR の真理値表を実現できず、5 個は NOR だけで XOR を作るときの数です（NAND なら 4 個）。',
        ko: 'NAND 네 개면 됩니다. $N_1=(AB)^{\\prime}$, $N_2=(AN_1)^{\\prime}$, $N_3=(BN_1)^{\\prime}$, $L=(N_2N_3)^{\\prime}=A\\oplus B$입니다. 두 개나 세 개로는 XOR 진리표를 만들 수 없고, 다섯 개는 NOR만으로 XOR을 만들 때 드는 수입니다(NAND는 네 개).',
      },
    },
    {
      question: { zh: '下列等式中，哪一个是正确的德摩根变换？', en: 'Which of the following is a correct De Morgan transformation?', ja: '次の等式のうち、正しいド・モルガンの変換はどれ？', ko: '다음 등식 중 올바른 드모르간 변환은 어느 것일까요?' },
      options: {
        zh: ['$(AB)^{\\prime}=A+B$', '$(A^{\\prime}B^{\\prime})^{\\prime}=A+B$', '$(A+B)^{\\prime}=A+B$', '$A^{\\prime}+B^{\\prime}=A+B$'],
        en: ['$(AB)^{\\prime}=A+B$', '$(A^{\\prime}B^{\\prime})^{\\prime}=A+B$', '$(A+B)^{\\prime}=A+B$', '$A^{\\prime}+B^{\\prime}=A+B$'],
        ja: ['$(AB)^{\\prime}=A+B$', '$(A^{\\prime}B^{\\prime})^{\\prime}=A+B$', '$(A+B)^{\\prime}=A+B$', '$A^{\\prime}+B^{\\prime}=A+B$'],
        ko: ['$(AB)^{\\prime}=A+B$', '$(A^{\\prime}B^{\\prime})^{\\prime}=A+B$', '$(A+B)^{\\prime}=A+B$', '$A^{\\prime}+B^{\\prime}=A+B$'],
      },
      answer: 1,
      explain: {
        zh: '德摩根定律：$(A^{\\prime}B^{\\prime})^{\\prime}=A^{\\prime\\prime}+B^{\\prime\\prime}=A+B$，这正是“先把输入反相再送 NAND”实现或门的依据。$(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$ 而不是 $A+B$；$(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$；而 $A^{\\prime}+B^{\\prime}=(AB)^{\\prime}$。',
        en: 'De Morgan gives $(A^{\\prime}B^{\\prime})^{\\prime}=A^{\\prime\\prime}+B^{\\prime\\prime}=A+B$, which is exactly why inverting both inputs of a NAND produces an OR. $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$, not $A+B$; $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$; and $A^{\\prime}+B^{\\prime}=(AB)^{\\prime}$.',
        ja: 'ド・モルガンの定理より $(A^{\\prime}B^{\\prime})^{\\prime}=A^{\\prime\\prime}+B^{\\prime\\prime}=A+B$ です。これが「入力を反転してから NAND に入れる」と OR になる根拠です。$(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$ であって $A+B$ ではなく、$(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$、$A^{\\prime}+B^{\\prime}=(AB)^{\\prime}$ です。',
        ko: '드모르간 법칙에 따라 $(A^{\\prime}B^{\\prime})^{\\prime}=A^{\\prime\\prime}+B^{\\prime\\prime}=A+B$이며, 이것이 입력을 반전해 NAND에 넣으면 OR가 되는 근거입니다. $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$이지 $A+B$가 아니고, $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$이며 $A^{\\prime}+B^{\\prime}=(AB)^{\\prime}$입니다.',
      },
    },
  ],
  related: ['and-gate', 'or-gate', 'not-gate', 'nor-gate', 'sr-latch'],
  lab: { engine: 'logic-gate', config: { gate: 'nand' } },
  model3d: { kind: 'dip', label: '74HC00', pins: 14, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第3章 逻辑门电路（3.2 基本CMOS逻辑门电路）',
    '数字电子技术 · 第3章 逻辑门电路（3.3 CMOS 逻辑门电路的不同输出结构及参数）',
    '数字电子技术 · 第3章 3.9 用 VerilogHDL 描述 CMOS 逻辑门电路（开关级 NAND2 建模）',
    '核心讲义 · 数电 二、逻辑门电路：CMOS、TTL 与接口',
    '核心讲义 · 数电 三、组合逻辑电路：译码器、数据选择器与加法器（74HC138 与非门实现逻辑函数）',
  ],
};

export default nandGate;
