import type { ComponentDoc } from '../../types';

const xorGate: ComponentDoc = {
  id: 'xor-gate',
  course: 'digital',
  category: 'logic',
  chapter: 'digital-3',
  order: 23,
  level: 'core',
  name: { zh: '异或门', en: 'XOR Gate', ja: 'XORゲート（排他的論理和）', ko: 'XOR 게이트(배타적 논리합)' },
  alias: { zh: '异或 / 互斥或 / XOR / 74HC86', en: 'Exclusive-OR / EOR / XOR / 74HC86', ja: '排他的論理和 / EOR / XOR / 74HC86', ko: '배타적 논리합 / EOR / XOR / 74HC86' },
  symbol: 'xor-gate',
  tagline: {
    zh: '相异出 1，相同出 0：两个输入不一致时它才亮起，是数字电路里的“差异探测器”和加法器的求和核心。',
    en: 'Different gives 1, same gives 0: it lights up only when the two inputs disagree — the difference detector and sum-maker at the heart of adders.',
    ja: '異なれば 1、同じなら 0：2 つの入力が食い違うときだけ 1 を出す「違いの検出器」で、加算器の和を作る中心部品です。',
    ko: '다르면 1, 같으면 0: 두 입력이 서로 다를 때만 1을 내는 ‘차이 검출기’이자 가산기의 합을 만드는 핵심 부품입니다.',
  },
  analogy: {
    zh: '想想楼梯间的双控开关：楼上和楼下各有一个开关，灯只在这两个开关位置不同时亮（一个在上、一个在下），位置相同时反而灭。异或门就是这种“看两者是否不一致”的逻辑：输入不同输出 1，输入相同输出 0。把输出再取反，就得到“相同才亮”的同或门。',
    en: 'Picture a staircase light controlled by two switches, one upstairs and one downstairs: the lamp is on only when the two switches are in different positions, and off when they match. An XOR gate is exactly that “are they different?” rule: different inputs give 1, equal inputs give 0. Invert the output and you have the XNOR gate, which lights up when the two inputs agree.',
    ja: '階段の照明を、上と下の 2 か所にあるスイッチで点けたり消したりする場面を想像してください。2 つのスイッチの位置が異なるときだけ灯りが点き、同じ位置なら消えています。XOR ゲートはまさにこの「2 つが食い違っているか」を判定する論理で、入力が異なれば 1、同じなら 0 を出します。出力をもう一度反転すれば、同じときだけ 1 になる XNOR ゲートになります。',
    ko: '계단 조명을 위층과 아래층 두 스위치로 켜고 끄는 상황을 상상해 보세요. 두 스위치의 위치가 다를 때만 불이 켜지고, 위치가 같으면 꺼집니다. XOR 게이트는 바로 이 ‘두 입력이 다른가?’를 판정하는 논리로, 입력이 다르면 1, 같으면 0을 출력합니다. 출력을 한 번 더 반전하면 같을 때만 1이 되는 XNOR 게이트가 됩니다.',
  },
  overview: {
    zh: '异或门（XOR，Exclusive-OR）是二输入逻辑门，逻辑表达式为 $Y = A \\oplus B = A^{\\prime}B + AB^{\\prime}$：两个输入不同时输出 1，相同时输出 0。它之所以值得单独做成一种门，是因为“恰好一个为 1”无法用单级与/或门直接表达——在静态 CMOS 里它需要两条串并联支路并生成输入的反相信号，或者用 2 个传输门加反相器更紧凑地实现。异或门是半加器/全加器的求和单元，也是奇偶校验、CRC、数值不等比较、可控反相器（二进制减法）、格雷码转换和鉴相器的基础。实际芯片 74HC86 在 14 脚封装内集成 4 个独立二输入异或门，电源 2–6 V、推挽输出、传输延迟约 12 ns（4.5 V）。使用时注意：74HC86 的引脚与 74HC266/74HC7266 不同；多输入异或级联得到的是奇偶校验结果，不是“只要不同就为 1”；未用输入端必须接高或低电平，不能悬空。',
    en: 'An XOR gate (Exclusive-OR) is a two-input logic gate with the expression $Y = A \\oplus B = A^{\\prime}B + AB^{\\prime}$: its output is 1 when the two inputs differ and 0 when they are equal. It deserves its own gate because “exactly one input is 1” cannot be expressed by a single AND or OR stage — in static CMOS it needs two series-parallel branches plus inverted inputs, or more compactly two transmission gates and an inverter. XOR is the sum element of half and full adders, and the basis of parity generation and checking, CRC, inequality detection, controlled inversion for two’s-complement subtraction, Gray-code conversion and phase detection. The real 74HC86 puts four independent 2-input XOR gates in a 14-pin package, runs from 2–6 V, has push-pull outputs and a propagation delay of about 12 ns at 4.5 V. Watch three things: the 74HC86 pinout differs from the 74HC266/74HC7266; chaining more than two XOR inputs gives parity, not an “any difference” flag; and unused inputs must be tied high or low, never left floating.',
    ja: 'XOR ゲート（排他的論理和、Exclusive-OR）は 2 入力の論理ゲートで、論理式は $Y = A \\oplus B = A^{\\prime}B + AB^{\\prime}$ です。2 つの入力が異なれば出力 1、同じなら出力 0 になります。「ちょうど一方だけが 1」という条件は単段の AND や OR では表せないため、XOR は独立したゲートとして作る価値があります。静的 CMOS では 2 本の直並列枝と入力の反相信号が必要で、よりコンパクトには 2 つのトランスミッションゲートとインバータで実現できます。XOR は半加算器・全加算器の和の素子であり、パリティ生成・検査、CRC、不一致検出、2 の補数減算のための制御反転、グレイコード変換、位相比較器の基礎でもあります。実物の 74HC86 は 14 ピンパッケージに独立した 2 入力 XOR を 4 個内蔵し、電源 2〜6 V、プッシュプル出力、伝搬遅延は 4.5 V で約 12 ns です。注意点は 3 つあります。74HC86 のピン配置は 74HC266/74HC7266 と異なること、3 入力以上を XOR でつなぐと「どれかが違う」ではなくパリティになること、未使用入力は必ず HIGH か LOW に接続し浮かせてはいけないことです。',
    ko: 'XOR 게이트(배타적 논리합, Exclusive-OR)는 2입력 논리 게이트로, 논리식은 $Y = A \\oplus B = A^{\\prime}B + AB^{\\prime}$입니다. 두 입력이 서로 다르면 출력이 1, 같으면 0이 됩니다. ‘정확히 하나만 1’이라는 조건은 단일 단의 AND나 OR로는 표현할 수 없기에 XOR은 독립된 게이트로 만들 가치가 있습니다. 정적 CMOS에서는 두 개의 직병렬 가지와 입력 반전 신호가 필요하며, 더 간단하게는 전송 게이트 2개와 인버터로 구현할 수 있습니다. XOR은 반가산기·전가산기의 합을 만드는 소자이고, 패리티 생성·검사, CRC, 불일치 검출, 2의 보수 뺄셈을 위한 제어 반전, 그레이 코드 변환, 위상 검출기의 기초이기도 합니다. 실제 74HC86은 14핀 패키지에 독립된 2입력 XOR 4개를 담고, 전원 2~6 V, 푸시풀 출력, 4.5 V에서 전파 지연 약 12 ns의 성능을 가집니다. 주의할 점은 세 가지입니다. 74HC86의 핀 배열은 74HC266/74HC7266과 다르고, 3입력 이상을 XOR로 연결하면 ‘어느 하나라도 다르면 1’이 아니라 패리티가 되며, 안 쓰는 입력은 반드시 HIGH나 LOW에 연결하고 띄워 두면 안 됩니다.',
  },
  principle: [
    {
      title: { zh: '① 定义与真值表：相异为 1，相同为 0', en: '① Definition and truth table: differ gives 1, match gives 0', ja: '① 定義と真理値表：異なれば 1、同じなら 0', ko: '① 정의와 진리표: 다르면 1, 같으면 0' },
      text: {
        zh: '普通与门只认“全 1”，或门只认“有 1”，都表达不了“A、B 中恰好一个为 1”。异或门填补了这个空缺：$Y = A \\oplus B = A^{\\prime}B + AB^{\\prime}$。真值表四行：A=0、B=0 时 Y=0；A=0、B=1 时 Y=1；A=1、B=0 时 Y=1；A=1、B=1 时 Y=0。注意最后一行——两个 1 相遇时异或输出 0，这恰好对应二进制加法中“1+1=10”的本位和为 0。国际符号（IEC/GB）用限定符号“=1”，特有形符号是在或门形状的输入侧多画一条弧线；它们都不带输出反相泡。',
        en: 'An AND gate recognizes only “all ones” and an OR gate only “at least one 1”; neither can express “exactly one of A and B is 1”. The XOR gate fills that gap: $Y = A \\oplus B = A^{\\prime}B + AB^{\\prime}$. Its four-row truth table is: A=0, B=0 gives Y=0; A=0, B=1 gives Y=1; A=1, B=0 gives Y=1; A=1, B=1 gives Y=0. Look at the last row — when two 1s meet, XOR gives 0, which is exactly the sum digit of the binary addition 1+1=10. The IEC/GB qualifying symbol is “=1”, and the distinctive-shape symbol adds a second curved line at the input side of an OR shape; neither carries an output inversion bubble.',
        ja: 'AND ゲートは「すべて 1」、OR ゲートは「どれかが 1」しか受け付けず、「A と B のちょうど一方だけが 1」は表せません。XOR ゲートはその隙間を埋めます：$Y = A \\oplus B = A^{\\prime}B + AB^{\\prime}$。真理値表は 4 行で、A=0、B=0 なら Y=0、A=0、B=1 なら Y=1、A=1、B=0 なら Y=1、A=1、B=1 なら Y=0 です。最後の行に注目してください。1 が 2 つ出会うと XOR は 0 を出しますが、これは 2 進加算 1+1=10 の和の桁が 0 になることに対応します。IEC/GB の限定記号は「=1」で、特有形記号は OR 形の入力側にもう 1 本弧線を足した形です。どちらも出力に反転バブルは付きません。',
        ko: 'AND 게이트는 ‘모두 1’만, OR 게이트는 ‘하나라도 1’만 알아보므로 ‘A와 B 중 정확히 하나만 1’은 표현하지 못합니다. XOR 게이트가 그 빈자리를 채웁니다. $Y = A \\oplus B = A^{\\prime}B + AB^{\\prime}$입니다. 진리표는 네 줄입니다. A=0, B=0이면 Y=0, A=0, B=1이면 Y=1, A=1, B=0이면 Y=1, A=1, B=1이면 Y=0입니다. 마지막 줄을 보세요. 1 두 개가 만나면 XOR은 0을 내는데, 이는 2진 덧셈 1+1=10의 합 자리가 0이 되는 것과 정확히 같습니다. IEC/GB 한정 기호는 ‘=1’이고, 고유 모양 기호는 OR 모양의 입력 쪽에 곡선을 하나 더 그린 형태입니다. 둘 다 출력에 반전 버블이 없습니다.',
      },
    },
    {
      title: { zh: '② 门级实现：两个非门 + 两个与门 + 一个或门（或 4 个与非门）', en: '② Gate-level realization: two NOTs, two ANDs and an OR — or just four NANDs', ja: '② ゲートレベル構成：NOT 2 個＋AND 2 個＋OR 1 個、または NAND 4 個', ko: '② 게이트 레벨 구현: NOT 2개 + AND 2개 + OR 1개, 또는 NAND 4개' },
      text: {
        zh: '最直观的实现按“积之和”搭：先用两个非门得到 $A^{\\prime}$ 和 $B^{\\prime}$，再用两个与门分别算出 $A^{\\prime}B$ 与 $AB^{\\prime}$，最后用一个或门合并，$Y = A^{\\prime}B + AB^{\\prime}$，共 5 个门。代入 A=1、B=0 检查：$A^{\\prime}=0$、$B^{\\prime}=1$，第一与门 $AB^{\\prime}=1$，第二与门 $A^{\\prime}B=0$，或门输出 1；换成 A=B=1 时两个与门都为 0，输出回到 0。若手头只有与非门，可用 4 个二输入 NAND 搭出异或：$N_1=(AB)^{\\prime}$，$N_2=(AN_1)^{\\prime}$，$N_3=(BN_1)^{\\prime}$，$Y=(N_2N_3)^{\\prime}$，一片 74HC00 的 4 个门正好用完。',
        en: 'The most direct realization follows the sum-of-products form: two NOT gates produce $A^{\\prime}$ and $B^{\\prime}$, two AND gates form $A^{\\prime}B$ and $AB^{\\prime}$, and one OR gate combines them into $Y = A^{\\prime}B + AB^{\\prime}$ — five gates in total. Check it with A=1, B=0: $A^{\\prime}=0$, $B^{\\prime}=1$, the first AND gives $AB^{\\prime}=1$, the second gives $A^{\\prime}B=0$, and the OR outputs 1. With A=B=1 both AND gates give 0 and the output returns to 0. If only NAND gates are available, four 2-input NANDs make an XOR: $N_1=(AB)^{\\prime}$, $N_2=(AN_1)^{\\prime}$, $N_3=(BN_1)^{\\prime}$ and $Y=(N_2N_3)^{\\prime}$ — the four gates of one 74HC00 used to the last gate.',
        ja: '最も直感的な構成は積和形どおりです。NOT 2 個で $A^{\\prime}$ と $B^{\\prime}$ を作り、AND 2 個で $A^{\\prime}B$ と $AB^{\\prime}$ を求め、OR 1 個でまとめて $Y = A^{\\prime}B + AB^{\\prime}$ とします。合計 5 ゲートです。A=1、B=0 を代入して確認すると、$A^{\\prime}=0$、$B^{\\prime}=1$、1 つ目の AND は $AB^{\\prime}=1$、2 つ目は $A^{\\prime}B=0$ で、OR の出力は 1 になります。A=B=1 にすると両方の AND が 0 になり、出力は 0 に戻ります。NAND だけで作るなら、2 入力 NAND 4 個で XOR になります：$N_1=(AB)^{\\prime}$、$N_2=(AN_1)^{\\prime}$、$N_3=(BN_1)^{\\prime}$、$Y=(N_2N_3)^{\\prime}$。74HC00 の 4 ゲートをちょうど使い切ります。',
        ko: '가장 직관적인 구현은 곱의 합 형태를 따릅니다. NOT 게이트 두 개로 $A^{\\prime}$과 $B^{\\prime}$을 만들고, AND 게이트 두 개로 $A^{\\prime}B$와 $AB^{\\prime}$을 구한 뒤, OR 게이트 하나로 합쳐 $Y = A^{\\prime}B + AB^{\\prime}$을 만듭니다. 모두 5개의 게이트입니다. A=1, B=0을 넣어 보면 $A^{\\prime}=0$, $B^{\\prime}=1$이고 첫 AND는 $AB^{\\prime}=1$, 둘째 AND는 $A^{\\prime}B=0$이라 OR 출력은 1입니다. A=B=1이면 두 AND가 모두 0이 되어 출력은 다시 0으로 돌아옵니다. NAND만 있다면 2입력 NAND 네 개로 XOR을 만들 수 있습니다. $N_1=(AB)^{\\prime}$, $N_2=(AN_1)^{\\prime}$, $N_3=(BN_1)^{\\prime}$, $Y=(N_2N_3)^{\\prime}$이며, 74HC00 한 칩의 게이트 네 개를 정확히 다 씁니다.',
      },
    },
    {
      title: { zh: '③ CMOS 内部：静态复合门（12 管）与传输门方案（约 8 管）', en: '③ Inside CMOS: a 12-transistor static compound gate versus an 8-transistor transmission-gate design', ja: '③ CMOS 内部：12 素子の静的複合ゲートと約 8 素子のトランスミッションゲート方式', ko: '③ CMOS 내부: 12소자 정적 복합 게이트와 약 8소자 전송 게이트 방식' },
      text: {
        zh: '静态 CMOS 的规则是“下拉网络实现输出取反，上拉网络实现输出本身”。对异或门，$Y=AB^{\\prime}+A^{\\prime}B$ 的反函数是 $Y^{\\prime}=AB+A^{\\prime}B^{\\prime}$，所以下拉网络用两条并联的串联 NMOS 支路：一条由 A、B 控制，另一条由 $A^{\\prime}$、$B^{\\prime}$ 控制；上拉网络是其对偶，由两组并联 PMOS 串联而成，第一组栅极接 A、B（任一为 0 即导通），第二组栅极接 $A^{\\prime}$、$B^{\\prime}$（任一为 1 即导通）。核心 8 只管加上产生 $A^{\\prime}$、$B^{\\prime}$ 的 4 只反相器管，共 12 只 MOS 管（不含输出缓冲）。课程 2022–2023 第 4A 题还给了更省管的传输门方案：反相器产生 $A^{\\prime}$，两个传输门输出并接——TG1 的 NMOS 栅接 $B^{\\prime}$、PMOS 栅接 B，在 B=0 时导通并把 A 送到 Y；TG2 的 NMOS 栅接 B、PMOS 栅接 $B^{\\prime}$，在 B=1 时导通并把 $A^{\\prime}$ 送到 Y。于是 B=0 时 Y=A、B=1 时 Y=$A^{\\prime}$，正是 $Y=A\\oplus B$；若 $B^{\\prime}$ 也由片上反相器产生，共约 8 只 MOS 管。',
        en: 'The rule of static CMOS is that the pull-down network implements the inverted output while the pull-up network implements the output itself. For XOR, $Y=AB^{\\prime}+A^{\\prime}B$ has the complement $Y^{\\prime}=AB+A^{\\prime}B^{\\prime}$, so the pull-down network uses two parallel branches of series NMOS devices: one gated by A and B, the other by $A^{\\prime}$ and $B^{\\prime}$. The pull-up network is its dual — two groups of parallel PMOS devices in series, the first group gated by A and B (conducting when either is 0) and the second by $A^{\\prime}$ and $B^{\\prime}$ (conducting when either original input is 1). That is 8 core transistors plus 4 transistors for the two input inverters, 12 MOS devices in total without the output buffer. The 2022–2023 exam problem 4A offers a leaner transmission-gate version: an inverter makes $A^{\\prime}$ and two transmission gates share the output. TG1 has its NMOS gate at $B^{\\prime}$ and PMOS gate at B, so it conducts when B=0 and passes A; TG2 has its NMOS gate at B and PMOS gate at $B^{\\prime}$, so it conducts when B=1 and passes $A^{\\prime}$. Thus Y=A when B=0 and Y=$A^{\\prime}$ when B=1, which is exactly $Y=A\\oplus B$; if $B^{\\prime}$ is also generated on chip, the whole gate uses about 8 MOS devices.',
        ja: '静的 CMOS の原則は「プルダウン網が出力の反転を、プルアップ網が出力そのものを実現する」ことです。XOR では $Y=AB^{\\prime}+A^{\\prime}B$ の反関数が $Y^{\\prime}=AB+A^{\\prime}B^{\\prime}$ なので、プルダウン網は直列 NMOS の並列 2 枝で作ります。一方は A、B で制御し、もう一方は $A^{\\prime}$、$B^{\\prime}$ で制御します。プルアップ網はその双対で、並列 PMOS の 2 群を直列に接続します。1 群目のゲートは A、B（どちらかが 0 なら導通）、2 群目は $A^{\\prime}$、$B^{\\prime}$（元の入力のどちらかが 1 なら導通）です。コア 8 素子に、$A^{\\prime}$ と $B^{\\prime}$ を作る入力インバータ 4 素子を加えた合計 12 素子（出力バッファを除く）になります。2022–2023 年度第 4A 題では、より素子数の少ないトランスミッションゲート方式も示されています。インバータで $A^{\\prime}$ を作り、2 つのトランスミッションゲートの出力を並列に接続します。TG1 は NMOS ゲートが $B^{\\prime}$、PMOS ゲートが B で、B=0 のとき導通して A を Y に伝えます。TG2 は NMOS ゲートが B、PMOS ゲートが $B^{\\prime}$ で、B=1 のとき導通して $A^{\\prime}$ を Y に伝えます。したがって B=0 なら Y=A、B=1 なら Y=$A^{\\prime}$ となり、まさに $Y=A\\oplus B$ です。$B^{\\prime}$ もチップ内で作るなら全体で約 8 素子です。',
        ko: '정적 CMOS의 원칙은 ‘풀다운 망은 출력의 반전을, 풀업 망은 출력 자체를 구현한다’는 것입니다. XOR에서 $Y=AB^{\\prime}+A^{\\prime}B$의 반함수는 $Y^{\\prime}=AB+A^{\\prime}B^{\\prime}$이므로, 풀다운 망은 직렬 NMOS 두 갈래를 병렬로 놓습니다. 한 갈래는 A, B로 제어하고 다른 갈래는 $A^{\\prime}$, $B^{\\prime}$으로 제어합니다. 풀업 망은 그 쌍대로, 병렬 PMOS 두 묶음을 직렬로 연결합니다. 첫 묶음의 게이트는 A, B(둘 중 하나라도 0이면 도통)이고 둘째 묶음은 $A^{\\prime}$, $B^{\\prime}$(원래 입력 중 하나라도 1이면 도통)입니다. 핵심 8개 소자에 $A^{\\prime}$, $B^{\\prime}$을 만드는 입력 인버터 4개를 더해 출력 버퍼를 제외하고 모두 12개 MOS 소자입니다. 2022–2023학년도 4A번 문제는 소자를 덜 쓰는 전송 게이트 방식을 제시합니다. 인버터로 $A^{\\prime}$을 만들고 두 전송 게이트의 출력을 병렬로 묶습니다. TG1은 NMOS 게이트가 $B^{\\prime}$, PMOS 게이트가 B라 B=0일 때 도통해 A를 Y로 보냅니다. TG2는 NMOS 게이트가 B, PMOS 게이트가 $B^{\\prime}$이라 B=1일 때 도통해 $A^{\\prime}$을 Y로 보냅니다. 따라서 B=0이면 Y=A, B=1이면 Y=$A^{\\prime}$이 되어 정확히 $Y=A\\oplus B$입니다. $B^{\\prime}$도 칩 안에서 인버터로 만들면 전체 약 8개 소자입니다.',
      },
    },
    {
      title: { zh: '④ 从半加器到奇偶校验：两个数值例子', en: '④ From half adders to parity: two worked examples', ja: '④ 半加算器からパリティ検査へ：2 つの計算例', ko: '④ 반가산기에서 패리티 검사까지: 두 가지 계산 예' },
      text: {
        zh: '异或门最经典的去处是半加器的“和”位：$S = A \\oplus B$，进位 $C_o = AB$。例如 A=1、B=1 时 $S=0$、$C_o=1$，结果 10₂ 就是十进制的 2；把两个半加器和一个或门组合成全加器后，$S = A \\oplus B \\oplus C_{in}$，$C_o = AB + C_{in}(A \\oplus B)$，1+1+1 得到 S=1、$C_o$=1，即 11₂=3。第二个例子是奇偶校验：数据 1011 中共有 3 个 1，$P = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$，把 P 一起发送得到 10111（4 个 1，偶数个），接收端重算 $1\\oplus0\\oplus1\\oplus1\\oplus1=0$，判定传输正确；若任意 1 位翻转，重算结果为 1，就能发现错误。偶数个位同时翻转会相互抵消，所以奇偶校验只能发现奇数个错位，也不能纠错。',
        en: 'The classic home of XOR is the sum bit of a half adder: $S = A \\oplus B$ with carry $C_o = AB$. For A=1, B=1 we get $S=0$ and $C_o=1$, so the result 10₂ is decimal 2; combining two half adders and an OR gate gives a full adder with $S = A \\oplus B \\oplus C_{in}$ and $C_o = AB + C_{in}(A \\oplus B)$, and 1+1+1 yields S=1, $C_o$=1, that is 11₂=3. The second example is parity checking: the data word 1011 contains three 1s, so $P = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$. Sending P along gives 10111, which has four 1s (an even count); the receiver recomputes $1\\oplus0\\oplus1\\oplus1\\oplus1=0$ and accepts the word. If any single bit flips, the recomputed result becomes 1 and the error is caught. Two or any even number of flipped bits cancel each other, so parity detects only an odd number of bit errors and cannot correct them.',
        ja: 'XOR の最も古典的な用途は半加算器の和の桁です。$S = A \\oplus B$、桁上げ $C_o = AB$ となります。A=1、B=1 なら $S=0$、$C_o=1$ で、結果 10₂ は 10 進数の 2 です。半加算器 2 個と OR 1 個を組み合わせると全加算器になり、$S = A \\oplus B \\oplus C_{in}$、$C_o = AB + C_{in}(A \\oplus B)$ を計算します。1+1+1 では S=1、$C_o$=1 となり 11₂=3 です。2 つ目の例はパリティ検査です。データ 1011 には 1 が 3 個あるので、$P = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$ です。P を一緒に送ると 10111 となり、1 の個数は 4 個（偶数）になります。受信側が $1\\oplus0\\oplus1\\oplus1\\oplus1=0$ を再計算すれば正常と判定できます。1 ビットでも反転すると再計算結果は 1 になり、誤りを見つけられます。偶数個のビットが同時に反転すると互いに打ち消し合うため、パリティ検査は奇数個の誤りしか検出できず、訂正もできません。',
        ko: 'XOR의 가장 고전적인 자리는 반가산기의 합 자리입니다. $S = A \\oplus B$이고 자리올림은 $C_o = AB$입니다. A=1, B=1이면 $S=0$, $C_o=1$이라 결과 10₂는 십진수 2입니다. 반가산기 두 개와 OR 게이트 하나를 합치면 전가산기가 되어 $S = A \\oplus B \\oplus C_{in}$, $C_o = AB + C_{in}(A \\oplus B)$를 계산하고, 1+1+1은 S=1, $C_o$=1, 즉 11₂=3이 됩니다. 두 번째 예는 패리티 검사입니다. 데이터 1011에는 1이 세 개 있으므로 $P = 1 \\oplus 0 \\oplus 1 \\oplus 1 = 1$입니다. P를 함께 보내면 10111이 되어 1의 개수가 네 개(짝수)가 됩니다. 수신 측이 $1\\oplus0\\oplus1\\oplus1\\oplus1=0$을 다시 계산하면 정상이라고 판정합니다. 어느 한 비트라도 뒤집히면 재계산 결과가 1이 되어 오류를 찾아냅니다. 짝수 개의 비트가 동시에 뒤집히면 서로 상쇄되므로, 패리티 검사는 홀수 개의 오류만 검출할 수 있고 정정은 하지 못합니다.',
      },
    },
    {
      title: { zh: '⑤ 真实芯片 74HC86 与系统级用法', en: '⑤ The real 74HC86 and how it fits into a system', ja: '⑤ 実物の 74HC86 とシステムでの使い方', ko: '⑤ 실제 칩 74HC86과 시스템 활용' },
      text: {
        zh: '74HC86 是四路二输入异或门，14 脚 DIP/SOIC，VCC 接引脚 14、GND 接引脚 7；通道 1 的 1A、1B、1Y 在引脚 1、2、3，通道 2 的 2A、2B、2Y 在引脚 4、5、6，右侧 8 脚是 3Y、9/10 脚是 3A/3B、11 脚是 4Y、12/13 脚是 4A/4B。74HC 系列电源 2–6 V，5 V 时传输延迟约 12 ns（CL=50 pF），输出额定 ±4 mA。系统里，一片 74HC86 的 4 个门正好可以算 4 位奇偶：$P=A_3\\oplus A_2\\oplus A_1\\oplus A_0$（用 3 个门），第 4 个门可作备用或接收端校验；它还可以和与门、或门组成半加器/全加器，或让信号与模式位 M 异或构成可控反相器：M=0 时 $A\\oplus0=A$ 保持，M=1 时 $A\\oplus1=A^{\\prime}$ 取反，配合最低位进位输入 1 就能实现二进制补码减法 $A+B^{\\prime}+1$。别用门电路输出直接驱动 LED 或继电器（±4 mA 不够），大电流负载要加三极管/MOS 管驱动级；电源引脚旁放 0.1 μF 去耦电容，未用输入接 VCC 或 GND。',
        en: 'The 74HC86 contains four 2-input XOR gates in a 14-pin DIP/SOIC: VCC is pin 14 and GND is pin 7. Channel 1 has 1A, 1B and 1Y on pins 1, 2, 3; channel 2 has 2A, 2B and 2Y on pins 4, 5, 6; on the right side pin 8 is 3Y, pins 9/10 are 3A/3B, pin 11 is 4Y and pins 12/13 are 4A/4B. The 74HC family runs from 2–6 V; at 5 V the propagation delay is about 12 ns (CL=50 pF) and the output is rated at ±4 mA. In a system, one 74HC86 computes a 4-bit parity bit with three gates, $P=A_3\\oplus A_2\\oplus A_1\\oplus A_0$, leaving the fourth gate for a receiver check; the same chip plus AND and OR gates forms half and full adders, or acts as a controlled inverter when data bits are XORed with a mode bit M: M=0 passes $A\\oplus0=A$, while M=1 inverts $A\\oplus1=A^{\\prime}$, and with the least-significant carry-in set to 1 the adder performs two’s-complement subtraction $A+B^{\\prime}+1$. Do not drive an LED or relay directly from these outputs — ±4 mA is far too little — add a BJT or MOSFET driver stage instead; place a 0.1 μF decoupling capacitor next to the supply pins and tie every unused input to VCC or GND.',
        ja: '74HC86 は 2 入力 XOR を 4 個内蔵する 14 ピン DIP/SOIC で、VCC は 14 番ピン、GND は 7 番ピンです。チャネル 1 の 1A、1B、1Y は 1、2、3 番ピン、チャネル 2 の 2A、2B、2Y は 4、5、6 番ピンです。右側は 8 番ピンが 3Y、9・10 番ピンが 3A・3B、11 番ピンが 4Y、12・13 番ピンが 4A・4B です。74HC シリーズの電源は 2〜6 V で、5 V での伝搬遅延は約 12 ns（CL=50 pF）、出力定格は ±4 mA です。システムでは、74HC86 1 個のゲート 3 つで 4 ビットパリティ $P=A_3\\oplus A_2\\oplus A_1\\oplus A_0$ を計算でき、残る 1 つは予備や受信側の検査に使えます。また AND・OR と組み合わせて半加算器・全加算器を作ったり、データビットをモードビット M と XOR して制御反転器にしたりできます。M=0 なら $A\\oplus0=A$ でそのまま、M=1 なら $A\\oplus1=A^{\\prime}$ で反転し、最下位の桁上げ入力に 1 を入れると 2 の補数減算 $A+B^{\\prime}+1$ になります。出力で LED やリレーを直接駆動してはいけません。±4 mA では足りないので、トランジスタや MOSFET の駆動段を追加します。電源ピンのそばに 0.1 μF のデカップリングコンデンサを置き、未使用入力は VCC か GND に接続してください。',
        ko: '74HC86은 2입력 XOR 게이트 4개를 담은 14핀 DIP/SOIC이며, VCC는 14번 핀, GND는 7번 핀입니다. 채널 1의 1A, 1B, 1Y는 1, 2, 3번 핀이고, 채널 2의 2A, 2B, 2Y는 4, 5, 6번 핀입니다. 오른쪽은 8번이 3Y, 9/10번이 3A/3B, 11번이 4Y, 12/13번이 4A/4B입니다. 74HC 계열 전원은 2~6 V이고, 5 V에서 전파 지연은 약 12 ns(CL=50 pF), 출력 정격은 ±4 mA입니다. 시스템에서는 74HC86의 게이트 세 개로 4비트 패리티 $P=A_3\\oplus A_2\\oplus A_1\\oplus A_0$를 계산하고 남은 하나는 예비나 수신 측 검사에 쓸 수 있습니다. 또 AND, OR와 조합해 반가산기·전가산기를 만들거나, 데이터 비트를 모드 비트 M과 XOR해 제어 반전기로 만들 수 있습니다. M=0이면 $A\\oplus0=A$로 그대로 통과하고 M=1이면 $A\\oplus1=A^{\\prime}$로 반전되며, 최하위 자리올림 입력을 1로 두면 2의 보수 뺄셈 $A+B^{\\prime}+1$이 됩니다. 출력으로 LED나 릴레이를 직접 구동하면 안 됩니다. ±4 mA로는 턱없이 부족하므로 트랜지스터나 MOSFET 구동단을 추가하세요. 전원 핀 옆에 0.1 μF 디커플링 커패시터를 두고, 안 쓰는 입력은 VCC나 GND에 연결하세요.',
      },
    },
  ],
  pins: [
    { name: '1A', role: { zh: '第 1 个异或门的输入 A（引脚 1）；与 1B 不同时 1Y=1，相同时 1Y=0。', en: 'Input A of XOR gate 1 (pin 1); 1Y is 1 when it differs from 1B and 0 when they match.', ja: 'XOR ゲート 1 の入力 A（1 番ピン）。1B と異なれば 1Y=1、同じなら 1Y=0 です。', ko: 'XOR 게이트 1의 입력 A(1번 핀). 1B와 다르면 1Y=1, 같으면 1Y=0입니다.' } },
    { name: '1B', role: { zh: '第 1 个异或门的输入 B（引脚 2）；与 1A 完全对等。', en: 'Input B of XOR gate 1 (pin 2); logically identical in weight to 1A.', ja: 'XOR ゲート 1 の入力 B（2 番ピン）。1A と論理的に完全に対等です。', ko: 'XOR 게이트 1의 입력 B(2번 핀)로 1A와 논리적으로 완전히 대등합니다.' } },
    { name: '1Y', role: { zh: '第 1 个异或门的输出（引脚 3）：$1Y=1A\\oplus1B$，推挽输出，不能与其他输出直接并接。', en: 'Output of XOR gate 1 (pin 3): $1Y=1A\\oplus1B$; push-pull output, so never tie it directly to another output.', ja: 'XOR ゲート 1 の出力（3 番ピン）：$1Y=1A\\oplus1B$。プッシュプル出力なので他の出力と直接つなげません。', ko: 'XOR 게이트 1의 출력(3번 핀): $1Y=1A\\oplus1B$이며 푸시풀 출력이라 다른 출력과 직접 연결하면 안 됩니다.' } },
    { name: '2A', role: { zh: '第 2 个异或门的输入 A（引脚 4），与第 1 个门独立。', en: 'Input A of XOR gate 2 (pin 4), independent of gate 1.', ja: 'XOR ゲート 2 の入力 A（4 番ピン）。ゲート 1 とは独立です。', ko: 'XOR 게이트 2의 입력 A(4번 핀)로 게이트 1과 독립입니다.' } },
    { name: '2B', role: { zh: '第 2 个异或门的输入 B（引脚 5）。', en: 'Input B of XOR gate 2 (pin 5).', ja: 'XOR ゲート 2 の入力 B（5 番ピン）。', ko: 'XOR 게이트 2의 입력 B(5번 핀)입니다.' } },
    { name: '2Y', role: { zh: '第 2 个异或门的输出（引脚 6）；右侧 8–13 脚为第 3、4 个门：3Y(8)、3A(9)、3B(10)、4Y(11)、4A(12)、4B(13)。', en: 'Output of XOR gate 2 (pin 6); pins 8–13 on the right side hold gates 3 and 4: 3Y(8), 3A(9), 3B(10), 4Y(11), 4A(12), 4B(13).', ja: 'XOR ゲート 2 の出力（6 番ピン）。右側の 8〜13 番ピンにはゲート 3 と 4 があり、3Y(8)、3A(9)、3B(10)、4Y(11)、4A(12)、4B(13) です。', ko: 'XOR 게이트 2의 출력(6번 핀). 오른쪽 8~13번 핀에는 게이트 3, 4가 있으며 3Y(8), 3A(9), 3B(10), 4Y(11), 4A(12), 4B(13)입니다.' } },
    { name: 'GND', role: { zh: '接地端（引脚 7）：0 V 参考点。', en: 'Ground (pin 7): the 0 V reference.', ja: 'グランド（7 番ピン）：0 V の基準です。', ko: '접지(7번 핀): 0 V 기준입니다.' } },
    { name: 'VCC', role: { zh: '正电源端（引脚 14）：74HC 系列 2–6 V（典型 5 V）；紧靠引脚放 0.1 μF 去耦电容到 GND。', en: 'Positive supply (pin 14): 2–6 V for 74HC (5 V typical); place a 0.1 μF decoupling capacitor to GND right next to it.', ja: '正電源（14 番ピン）：74HC は 2〜6 V（典型 5 V）。すぐ近くに 0.1 μF のデカップリングコンデンサを GND へ入れます。', ko: '양의 전원(14번 핀): 74HC는 2~6 V(보통 5 V)이며, 바로 옆에 0.1 μF 디커플링 커패시터를 GND로 연결합니다.' } },
  ],
  specs: [
    { label: { zh: '逻辑功能', en: 'Logic function', ja: '論理機能', ko: '논리 기능' }, value: { zh: '$Y=A\\oplus B=A^{\\prime}B+AB^{\\prime}$；相异出 1、相同出 0', en: '$Y=A\\oplus B=A^{\\prime}B+AB^{\\prime}$; 1 when inputs differ, 0 when they match', ja: '$Y=A\\oplus B=A^{\\prime}B+AB^{\\prime}$。異なれば 1、同じなら 0', ko: '$Y=A\\oplus B=A^{\\prime}B+AB^{\\prime}$. 다르면 1, 같으면 0' } },
    { label: { zh: '电源电压 VCC', en: 'Supply voltage VCC', ja: '電源電圧 VCC', ko: '전원 전압 VCC' }, value: { zh: '74HC86：2.0–6.0 V（5 V 典型，3.3 V 也可工作）', en: '74HC86: 2.0–6.0 V (5 V typical; works at 3.3 V too)', ja: '74HC86：2.0〜6.0 V（典型 5 V、3.3 V でも動作）', ko: '74HC86: 2.0~6.0 V(보통 5 V, 3.3 V에서도 동작)' } },
    { label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延時間 tpd', ko: '전파 지연 tpd' }, value: { zh: '约 12 ns（4.5 V、CL=50 pF、25 °C 典型）；6 V 时约 10 ns；2 V 时约 40 ns', en: 'About 12 ns at 4.5 V, CL=50 pF, 25 °C typical; about 10 ns at 6 V; about 40 ns at 2 V', ja: '約 12 ns（4.5 V、CL=50 pF、25 °C の典型値）。6 V で約 10 ns、2 V で約 40 ns', ko: '4.5 V, CL=50 pF, 25 °C에서 약 12 ns(보통값). 6 V에서 약 10 ns, 2 V에서 약 40 ns' } },
    { label: { zh: '输出驱动能力', en: 'Output drive', ja: '出力駆動能力', ko: '출력 구동 능력' }, value: { zh: '额定 ±4 mA（4.5 V）；可驱动 10 个 LSTTL 负载或大量 CMOS 输入，不能直接驱动 LED/继电器', en: '±4 mA rated at 4.5 V; drives up to 10 LSTTL loads or many CMOS inputs, but not an LED or relay directly', ja: '定格 ±4 mA（4.5 V）。LSTTL 負荷 10 個または多数の CMOS 入力を駆動できますが、LED やリレーは直接駆動できません', ko: '4.5 V에서 정격 ±4 mA. LSTTL 부하 10개나 많은 CMOS 입력을 구동할 수 있지만 LED나 릴레이는 직접 구동하지 못합니다' } },
    { label: { zh: '静态功耗与封装', en: 'Static power and package', ja: '静的電力とパッケージ', ko: '정적 전력과 패키지' }, value: { zh: 'ICC 最大 20 µA（6 V，空载）；14 脚 DIP/SOIC 内集成 4 个独立二输入异或门', en: 'ICC 20 µA max at 6 V, no load; four independent 2-input XOR gates in a 14-pin DIP/SOIC', ja: 'ICC 最大 20 µA（6 V、無負荷）。14 ピン DIP/SOIC に独立した 2 入力 XOR を 4 個内蔵', ko: 'ICC 최대 20 µA(6 V, 무부하). 14핀 DIP/SOIC에 독립된 2입력 XOR 4개 내장' } },
  ],
  formulas: [
    {
      title: { zh: '异或的定义与恒等式', en: 'XOR definition and identities', ja: 'XOR の定義と恒等式', ko: 'XOR 정의와 항등식' },
      tex: String.raw`Y = A \oplus B = A^{\prime}B + AB^{\prime} = (A+B)(A^{\prime}+B^{\prime})`,
      note: { zh: '相异为 1、相同为 0；常用恒等式：$A\\oplus0=A$，$A\\oplus1=A^{\\prime}$，$A\\oplus A=0$，$A\\oplus A^{\\prime}=1$。', en: 'Differ gives 1, match gives 0; handy identities: $A\\oplus0=A$, $A\\oplus1=A^{\\prime}$, $A\\oplus A=0$, $A\\oplus A^{\\prime}=1$.', ja: '異なれば 1、同じなら 0。よく使う恒等式：$A\\oplus0=A$、$A\\oplus1=A^{\\prime}$、$A\\oplus A=0$、$A\\oplus A^{\\prime}=1$。', ko: '다르면 1, 같으면 0. 자주 쓰는 항등식: $A\\oplus0=A$, $A\\oplus1=A^{\\prime}$, $A\\oplus A=0$, $A\\oplus A^{\\prime}=1$.' },
    },
    {
      title: { zh: '4 个与非门构成异或门', en: 'XOR from four NAND gates', ja: 'NAND 4 個で作る XOR', ko: 'NAND 4개로 만드는 XOR' },
      tex: String.raw`N_1=(A\cdot B)^{\prime}\quad N_2=(A\cdot N_1)^{\prime}\quad N_3=(B\cdot N_1)^{\prime}\quad Y=(N_2\cdot N_3)^{\prime}`,
      note: { zh: '4 个二输入 NAND 恰好装满一片 74HC00；$N_2N_3=AB+A^{\\prime}B^{\\prime}$，再取反即得异或。', en: 'Four 2-input NANDs fill exactly one 74HC00; $N_2N_3=AB+A^{\\prime}B^{\\prime}$, and the final inversion produces XOR.', ja: '2 入力 NAND 4 個で 74HC00 をちょうど 1 チップ使います。$N_2N_3=AB+A^{\\prime}B^{\\prime}$ なので、最後に反転すれば XOR になります。', ko: '2입력 NAND 네 개로 74HC00 한 칩을 꽉 채웁니다. $N_2N_3=AB+A^{\\prime}B^{\\prime}$이므로 마지막에 반전하면 XOR이 됩니다.' },
    },
    {
      title: { zh: '半加器与全加器的和、进位', en: 'Sum and carry of half and full adders', ja: '半加算器・全加算器の和と桁上げ', ko: '반가산기와 전가산기의 합·자리올림' },
      tex: String.raw`S = A \oplus B,\quad C_o = AB \qquad S = A\oplus B\oplus C_{in},\quad C_o = AB + C_{in}(A\oplus B)`,
      note: { zh: '半加器没有进位输入；全加器可由两个半加器加一个或门实现。1+1 得 10₂（S=0，Co=1），1+1+1 得 11₂（S=1，Co=1）。', en: 'A half adder has no carry input; a full adder is two half adders plus an OR gate. 1+1 gives 10₂ (S=0, Co=1), and 1+1+1 gives 11₂ (S=1, Co=1).', ja: '半加算器には桁上げ入力がありません。全加算器は半加算器 2 個と OR 1 個で作れます。1+1 は 10₂（S=0、Co=1）、1+1+1 は 11₂（S=1、Co=1）です。', ko: '반가산기에는 자리올림 입력이 없습니다. 전가산기는 반가산기 두 개와 OR 하나로 만들 수 있습니다. 1+1은 10₂(S=0, Co=1), 1+1+1은 11₂(S=1, Co=1)입니다.' },
    },
    {
      title: { zh: '奇偶校验位与接收端校验', en: 'Parity bit and receiver check', ja: 'パリティビットと受信側の検査', ko: '패리티 비트와 수신 측 검사' },
      tex: String.raw`P = A_3 \oplus A_2 \oplus A_1 \oplus A_0, \qquad \text{even parity OK} \iff A_3\oplus A_2\oplus A_1\oplus A_0\oplus P = 0`,
      note: { zh: 'P 是偶校验位（使 1 的总数为偶数）；接收端异或结果为 0 通过、1 报错，只能发现奇数个比特错误。', en: 'P is the even-parity bit (making the total number of 1s even); the receiver passes on XOR=0 and flags an error on XOR=1. Only an odd number of bit errors is detected.', ja: 'P は偶数パリティビットで、1 の総数を偶数にします。受信側は XOR が 0 なら合格、1 なら誤りとします。奇数個のビット誤りだけを検出できます。', ko: 'P는 짝수 패리티 비트로 1의 총수를 짝수로 만듭니다. 수신 측은 XOR이 0이면 통과, 1이면 오류로 판정합니다. 홀수 개의 비트 오류만 검출할 수 있습니다.' },
    },
  ],
  applications: [
    {
      title: { zh: '半加器、全加器与加法器', en: 'Half adders, full adders and binary adders', ja: '半加算器・全加算器と加算器', ko: '반가산기·전가산기와 가산기' },
      text: {
        zh: '半加器的和位就是 $S=A\\oplus B$、进位 $C_o=AB$；全加器再用两个异或门串出 $S=A\\oplus B\\oplus C_{in}$，进位为 $C_o=AB+C_{in}(A\\oplus B)$。CPU 的 ALU、地址生成单元和计数器都以这类加法单元为基石，而异或门正是其中负责“算本位和”的那一块。',
        en: 'A half adder takes its sum from $S=A\\oplus B$ and its carry from $C_o=AB$; a full adder chains two XOR gates for $S=A\\oplus B\\oplus C_{in}$ and forms $C_o=AB+C_{in}(A\\oplus B)$. ALUs, address generators and counters in a CPU are all built on such adder cells, and the XOR gate is the piece that computes the sum digit.',
        ja: '半加算器の和は $S=A\\oplus B$、桁上げは $C_o=AB$ です。全加算器は XOR を 2 段つないで $S=A\\oplus B\\oplus C_{in}$ を作り、桁上げを $C_o=AB+C_{in}(A\\oplus B)$ とします。CPU の ALU、アドレス生成部、カウンタはどれもこの種の加算セルを土台にしており、XOR ゲートはその中で「その桁の和」を計算する部品です。',
        ko: '반가산기의 합은 $S=A\\oplus B$, 자리올림은 $C_o=AB$입니다. 전가산기는 XOR 게이트 두 개를 이어 $S=A\\oplus B\\oplus C_{in}$을 만들고 자리올림을 $C_o=AB+C_{in}(A\\oplus B)$로 만듭니다. CPU의 ALU, 주소 생성기, 카운터는 모두 이런 가산 셀 위에 세워지며, XOR 게이트는 그 안에서 합 자리를 계산하는 부품입니다.',
      },
    },
    {
      title: { zh: '奇偶校验、CRC 与数据完整性', en: 'Parity, CRC and data integrity', ja: 'パリティ検査・CRC・データ完全性', ko: '패리티 검사, CRC, 데이터 무결성' },
      text: {
        zh: '发送端在数据后附加一位奇偶位，使 1 的总数为偶数（或奇数）；接收端和内存控制器用异或树重算，结果不符就报错。CRC 校验、RAID 的异或校验盘以及 ECC 的校验位计算都大量使用异或——硬件只需若干异或门，却能让系统发现传输或存储中的奇数个位翻转。',
        en: 'A transmitter appends a parity bit so that the total number of 1s is even (or odd); the receiver and memory controllers recompute it with an XOR tree and flag a mismatch. CRC checkers, the XOR parity disk in RAID and the check-bit calculation in ECC all lean heavily on XOR — a handful of gates lets a system catch odd numbers of bit flips in transit or storage.',
        ja: '送信側はデータの後ろにパリティビットを付けて 1 の総数を偶数（または奇数）にします。受信側やメモリコントローラは XOR 木で再計算し、食い違えばエラーを出します。CRC 検査、RAID の XOR パリティディスク、ECC の検査ビット計算も XOR を多用します。XOR ゲートをいくつか置くだけで、伝送や記憶中の奇数個のビット反転を見つけられるのです。',
        ko: '송신 측은 데이터 뒤에 패리티 비트를 붙여 1의 총수를 짝수(또는 홀수)로 만듭니다. 수신 측과 메모리 컨트롤러는 XOR 트리로 다시 계산해 값이 다르면 오류를 표시합니다. CRC 검사기, RAID의 XOR 패리티 디스크, ECC의 검사 비트 계산도 XOR을 많이 사용합니다. XOR 게이트 몇 개만으로 전송이나 저장 중 홀수 개의 비트 반전을 찾아낼 수 있습니다.',
      },
    },
    {
      title: { zh: '可控反相器与二进制补码减法', en: 'Controlled inverter and two’s-complement subtraction', ja: '制御反転器と 2 の補数減算', ko: '제어 반전기와 2의 보수 뺄셈' },
      text: {
        zh: '$A\\oplus0=A$、$A\\oplus1=A^{\\prime}$，所以把每个数据位与模式位 M 异或，就能在“原样通过”和“按位取反”之间切换。在加法器前给 B 的每一位加一个异或门、把最低位进位 $C_0$ 接 M，M=1 时电路计算 $A+B^{\\prime}+1=A-B$（补码减法），一套加法器硬件因此同时支持加法和减法；8048/8051 时代的 ALU 和今天的处理器都沿用这个技巧。',
        en: 'Because $A\\oplus0=A$ and $A\\oplus1=A^{\\prime}$, XORing every data bit with a mode bit M switches between “pass unchanged” and “invert every bit”. Put one XOR gate in front of each B bit of an adder and connect the least-significant carry-in $C_0$ to M: with M=1 the adder computes $A+B^{\\prime}+1=A-B$ in two’s complement, so one adder datapath serves both addition and subtraction — a trick used from early 8048/8051 ALUs to modern processors.',
        ja: '$A\\oplus0=A$、$A\\oplus1=A^{\\prime}$ なので、各データビットをモードビット M と XOR すれば「そのまま通す」と「全ビット反転」を切り替えられます。加算器の B の各ビットの前に XOR を 1 個ずつ置き、最下位の桁上げ入力 $C_0$ を M に接続すると、M=1 のとき $A+B^{\\prime}+1=A-B$ を 2 の補数で計算できます。これにより加算器 1 系統で加算と減算の両方をまかなえます。初期の 8048/8051 の ALU から現代のプロセッサまで使われる手法です。',
        ko: '$A\\oplus0=A$, $A\\oplus1=A^{\\prime}$이므로 각 데이터 비트를 모드 비트 M과 XOR하면 ‘그대로 통과’와 ‘모든 비트 반전’을 전환할 수 있습니다. 가산기의 B 각 비트 앞에 XOR 게이트를 하나씩 두고 최하위 자리올림 입력 $C_0$를 M에 연결하면, M=1일 때 $A+B^{\\prime}+1=A-B$를 2의 보수로 계산합니다. 덕분에 가산기 한 벌로 덧셈과 뺄셈을 모두 처리할 수 있으며, 초기 8048/8051의 ALU부터 오늘날 프로세서까지 이 기법을 씁니다.',
      },
    },
    {
      title: { zh: '格雷码转换与鉴相器', en: 'Gray-code conversion and phase detection', ja: 'グレイコード変換と位相比較器', ko: '그레이 코드 변환과 위상 검출기' },
      text: {
        zh: '二进制码转格雷码只需 $G=B\\oplus(B>>1)$：相邻两个数只有 1 位不同，能避免多位同时翻转造成的译码毛刺，旋转编码器和异步 FIFO 指针都常用它。把两路同频方波送入异或门，输出脉宽随相位差变化，经低通滤波取平均就得到与相位差成正比的电压，这正是锁相环里最省硬件的异或鉴相器。',
        en: 'Binary-to-Gray conversion is just $G=B\\oplus(B>>1)$: adjacent codes differ in one bit, avoiding decode glitches caused by multiple bits changing at once, which is why rotary encoders and asynchronous FIFO pointers use it. Feed two same-frequency square waves into an XOR gate and the output pulse width varies with their phase difference; averaging it with a low-pass filter gives a voltage proportional to phase error — the simplest XOR phase detector in a phase-locked loop.',
        ja: '2 進コードからグレイコードへの変換は $G=B\\oplus(B>>1)$ だけです。隣り合うコードの差が 1 ビットになり、複数ビットが同時に変わるときのデコードグリッチを防げるので、ロータリエンコーダや非同期 FIFO のポインタでよく使われます。同じ周波数の方形波 2 路を XOR に入れると、出力パルス幅が位相差に応じて変化します。ローパスフィルタで平均すれば位相差に比例する電圧が得られ、PLL で最も素子数の少ない XOR 位相比較器になります。',
        ko: '2진 코드를 그레이 코드로 바꾸는 식은 $G=B\\oplus(B>>1)$뿐입니다. 이웃한 코드가 1비트만 다르므로 여러 비트가 동시에 바뀔 때 생기는 디코딩 글리치를 막을 수 있어 회전식 엔코더와 비동기 FIFO 포인터에 흔히 씁니다. 같은 주파수의 구형파 두 개를 XOR에 넣으면 출력 펄스 폭이 위상차에 따라 달라집니다. 이를 저역통과 필터로 평균하면 위상차에 비례하는 전압을 얻으며, PLL에서 소자가 가장 적게 드는 XOR 위상 검출기가 됩니다.',
      },
    },
  ],
  pitfalls: [
    { title: { zh: '把异或当成“有 1 出 1”的或门', en: 'Mistaking XOR for an OR gate', ja: 'XOR を「どれか 1 なら 1」の OR と混同する', ko: 'XOR을 ‘하나라도 1이면 1’인 OR로 착각한다' }, text: { zh: 'A=B=1 时异或输出 0，不是 1；多输入异或级联（如 $A\\oplus B\\oplus C$）得到的是“1 的个数为奇数”的奇偶结果，不是“只要有两个不同就为 1”。判断前先列真值表数一数 1 的个数。', en: 'With A=B=1, XOR outputs 0, not 1. Chaining XORs such as $A\\oplus B\\oplus C$ gives the parity of the inputs (1 when the count of 1s is odd), not “1 whenever any two inputs differ”. List the truth table and count the 1s before answering.', ja: 'A=B=1 のとき XOR は 1 ではなく 0 を出します。$A\\oplus B\\oplus C$ のように多段につなぐと「1 の個数が奇数」というパリティになり、「2 つが違えば 1」ではありません。判断する前に真理値表を書いて 1 の個数を数えましょう。', ko: 'A=B=1일 때 XOR은 1이 아니라 0을 출력합니다. $A\\oplus B\\oplus C$처럼 여러 단 이어 붙이면 ‘1의 개수가 홀수’라는 패리티가 되며 ‘두 입력이 다르면 1’이 아닙니다. 판단하기 전에 진리표를 쓰고 1의 개수를 세세요.' } },
    { title: { zh: '把 74HC86 与 74HC266/74HC7266 当同引脚替换', en: 'Treating the 74HC86 as pin-compatible with the 74HC266/74HC7266', ja: '74HC86 を 74HC266/74HC7266 のピン互換品と考える', ko: '74HC86을 74HC266/74HC7266과 핀 호환으로 여긴다' }, text: { zh: '74HC86 的 2A/2B/2Y 在引脚 4/5/6，而 74HC266、74HC7266 的引脚 4 是输出 2Y、5/6 才是输入 2A/2B；第 4 个门也有类似差异。换芯片前逐一核对数据手册，别只看“四路二输入”就下手。', en: 'On the 74HC86, 2A/2B/2Y sit on pins 4/5/6, while on the 74HC266 and 74HC7266 pin 4 is output 2Y and pins 5/6 are inputs 2A/2B; gate 4 has the same twist. Check the datasheet pin by pin before substituting — “quad 2-input” does not guarantee the same layout.', ja: '74HC86 では 2A・2B・2Y が 4・5・6 番ピンですが、74HC266 と 74HC7266 では 4 番ピンが出力 2Y で、5・6 番ピンが入力 2A・2B です。ゲート 4 も同様に入れ替わっています。差し替える前にデータシートでピンを 1 本ずつ確認しましょう。「4 回路 2 入力」だけでは同じ配置とは限りません。', ko: '74HC86은 2A/2B/2Y가 4/5/6번 핀인데, 74HC266과 74HC7266은 4번 핀이 출력 2Y이고 5/6번 핀이 입력 2A/2B입니다. 게이트 4도 같은 식으로 바뀌어 있습니다. 바꿔 끼우기 전에 데이터시트에서 핀을 하나씩 확인하세요. ‘4채널 2입력’이라는 말만으로 같은 배열이 보장되지 않습니다.' } },
    { title: { zh: '用 74HC86 直接驱动大电流负载，或把推挽输出并接', en: 'Driving heavy loads directly or tying push-pull outputs together', ja: '大電流負荷を直接駆動したり、プッシュプル出力を直結したりする', ko: '큰 전류 부하를 직접 구동하거나 푸시풀 출력을 묶는다' }, text: { zh: '74HC86 输出额定仅 ±4 mA，直接点亮 LED 或驱动继电器会过流、电压跌落甚至损坏；应加限流电阻并用三极管/MOS 管驱动。需要多个输出共线时也不能把普通推挽门直接并联，必须用三态门分时使能，或改用 OD 门实现线与。', en: 'The 74HC86 output is rated at only ±4 mA; driving an LED or relay directly causes excessive current, voltage sag or damage — add a series resistor and a BJT/MOSFET driver. Never tie ordinary push-pull outputs together on a shared line either: use tri-state buffers with one enable at a time, or open-drain gates for wired-AND.', ja: '74HC86 の出力定格は ±4 mA しかなく、LED やリレーを直接駆動すると過電流や電圧降下、場合によっては破損を招きます。電流制限抵抗とトランジスタ/MOSFET の駆動段を入れましょう。複数の出力を同じ線にまとめるときも、通常のプッシュプル出力をそのまま並列にしてはいけません。同時に 1 個だけ有効にするトライステートバッファを使うか、ワイヤード AND にはオープンドレインゲートを使います。', ko: '74HC86 출력 정격은 ±4 mA뿐이라 LED나 릴레이를 직접 구동하면 과전류, 전압 강하, 심하면 손상까지 생깁니다. 전류 제한 저항과 트랜지스터/MOSFET 구동단을 넣으세요. 여러 출력을 한 선에 모을 때도 일반 푸시풀 출력을 그대로 병렬로 묶으면 안 됩니다. 동시에 하나만 활성화하는 3상태 버퍼를 쓰거나, 유선 AND가 필요하면 오픈 드레인 게이트를 씁니다.' } },
    { title: { zh: '忽略延迟毛刺，或把奇偶校验当纠错', en: 'Ignoring delay glitches, or treating parity as error correction', ja: '遅延グリッチを無視したり、パリティを誤り訂正と混同したりする', ko: '지연 글리치를 무시하거나 패리티를 오류 정정으로 오해한다' }, text: { zh: '异或树的每一级都有几纳秒延迟，多输入同时翻转时输出会出现尖峰毛刺，后级若直接当时钟或异步复位可能误触发，应同步采样或加选通。奇偶校验只能发现奇数个位错误，偶数个错误相互抵消，也不能指出错误位置；需要纠错请用汉明码/ECC。', en: 'Every XOR level adds a few nanoseconds of delay, so when several inputs switch together the output can show a narrow glitch — dangerous if it feeds a clock or asynchronous reset; sample synchronously or add a strobe. Parity catches only an odd number of bit errors, an even number cancels out, and it cannot locate the bad bit; use Hamming codes or ECC when you need correction.', ja: 'XOR 木の各段は数 ns の遅延を持ち、複数入力が同時に切り替わると出力に細いグリッチが出ます。クロックや非同期リセットに直接つなぐと誤動作するので、同期サンプリングやストローブを入れます。パリティは奇数個のビット誤りしか見つけられず、偶数個は打ち消し合い、誤りの位置も分かりません。訂正が必要ならハミング符号や ECC を使います。', ko: 'XOR 트리의 각 단은 몇 ns의 지연을 가지므로 여러 입력이 동시에 바뀌면 출력에 좁은 글리치가 생깁니다. 클록이나 비동기 리셋에 바로 연결하면 오동작할 수 있어 동기 샘플링이나 스트로브를 넣어야 합니다. 패리티는 홀수 개의 비트 오류만 찾아내고 짝수 개는 상쇄되며 오류 위치도 알 수 없습니다. 정정이 필요하면 해밍 코드나 ECC를 사용하세요.' } },
  ],
  examTips: {
    zh: [
      '定义三件套：$Y=A\\oplus B=A^{\\prime}B+AB^{\\prime}=(A+B)(A^{\\prime}+B^{\\prime})$；相异为 1、相同为 0；$A\\oplus0=A$，$A\\oplus1=A^{\\prime}$。',
      '4 个二输入 NAND 搭出异或：$N_1=(AB)^{\\prime}$，$N_2=(AN_1)^{\\prime}$，$N_3=(BN_1)^{\\prime}$，$Y=(N_2N_3)^{\\prime}$；一片 74HC00 正好一个。',
      'CMOS 实现两方案：静态复合门下拉实现 $Y^{\\prime}=AB+A^{\\prime}B^{\\prime}$、上拉为对偶（含输入反相共 12 管）；传输门方案用 TG1（B=0 传 A）与 TG2（B=1 传 A′）输出并接（约 8 管）。',
      '应用公式：半加器 $S=A\\oplus B$、$C_o=AB$；全加器 $S=A\\oplus B\\oplus C_{in}$；偶校验位 $P=A_3\\oplus A_2\\oplus A_1\\oplus A_0$，接收端异或为 0 通过；$A\\oplus1$ 是可控反相。',
    ],
    en: [
      'The definition trio: $Y=A\\oplus B=A^{\\prime}B+AB^{\\prime}=(A+B)(A^{\\prime}+B^{\\prime})$; differ gives 1, match gives 0; $A\\oplus0=A$ and $A\\oplus1=A^{\\prime}$.',
      'Four 2-input NANDs make an XOR: $N_1=(AB)^{\\prime}$, $N_2=(AN_1)^{\\prime}$, $N_3=(BN_1)^{\\prime}$, $Y=(N_2N_3)^{\\prime}$ — exactly one 74HC00.',
      'Two CMOS versions: the static compound gate uses a pull-down for $Y^{\\prime}=AB+A^{\\prime}B^{\\prime}$ and its dual pull-up (12 transistors including input inverters); the transmission-gate version ties TG1 (passes A when B=0) and TG2 (passes A′ when B=1) together (about 8 transistors).',
      'Application formulas: half adder $S=A\\oplus B$, $C_o=AB$; full adder $S=A\\oplus B\\oplus C_{in}$; even-parity bit $P=A_3\\oplus A_2\\oplus A_1\\oplus A_0$ with receiver XOR=0 meaning OK; $A\\oplus1$ is a controlled inverter.',
    ],
    ja: [
      '定義の三点セット：$Y=A\\oplus B=A^{\\prime}B+AB^{\\prime}=(A+B)(A^{\\prime}+B^{\\prime})$。異なれば 1、同じなら 0。$A\\oplus0=A$、$A\\oplus1=A^{\\prime}$。',
      '2 入力 NAND 4 個で XOR：$N_1=(AB)^{\\prime}$、$N_2=(AN_1)^{\\prime}$、$N_3=(BN_1)^{\\prime}$、$Y=(N_2N_3)^{\\prime}$。74HC00 1 チップでちょうど 1 個作れます。',
      'CMOS 実装は 2 案：静的複合ゲートはプルダウンで $Y^{\\prime}=AB+A^{\\prime}B^{\\prime}$、プルアップはその双対（入力インバータ込みで 12 素子）。トランスミッションゲート案は TG1（B=0 で A を伝送）と TG2（B=1 で A′ を伝送）の出力を並接し、約 8 素子です。',
      '応用式：半加算器 $S=A\\oplus B$、$C_o=AB$。全加算器 $S=A\\oplus B\\oplus C_{in}$。偶数パリティビット $P=A_3\\oplus A_2\\oplus A_1\\oplus A_0$ で、受信側の XOR が 0 なら合格。$A\\oplus1$ は制御反転です。',
    ],
    ko: [
      '정의 세 가지: $Y=A\\oplus B=A^{\\prime}B+AB^{\\prime}=(A+B)(A^{\\prime}+B^{\\prime})$. 다르면 1, 같으면 0이며 $A\\oplus0=A$, $A\\oplus1=A^{\\prime}$입니다.',
      '2입력 NAND 네 개로 XOR 만들기: $N_1=(AB)^{\\prime}$, $N_2=(AN_1)^{\\prime}$, $N_3=(BN_1)^{\\prime}$, $Y=(N_2N_3)^{\\prime}$이며 74HC00 한 칩으로 정확히 하나를 만듭니다.',
      'CMOS 구현 두 가지: 정적 복합 게이트는 풀다운이 $Y^{\\prime}=AB+A^{\\prime}B^{\\prime}$를, 풀업이 그 쌍대를 구현하며(입력 인버터 포함 12소자) 전송 게이트 방식은 TG1(B=0일 때 A 통과)과 TG2(B=1일 때 A′ 통과) 출력을 병렬로 묶습니다(약 8소자).',
      '응용 공식: 반가산기 $S=A\\oplus B$, $C_o=AB$. 전가산기 $S=A\\oplus B\\oplus C_{in}$. 짝수 패리티 비트 $P=A_3\\oplus A_2\\oplus A_1\\oplus A_0$이고 수신 측 XOR이 0이면 통과입니다. $A\\oplus1$은 제어 반전입니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '二输入异或门在两个输入都为 1 时输出是？', en: 'A 2-input XOR gate has both inputs at 1. Its output is:', ja: '2 入力 XOR ゲートの両方の入力が 1 のとき、出力は？', ko: '2입력 XOR 게이트에 두 입력이 모두 1일 때 출력은?' },
      options: {
        zh: ['1（高电平）', '0（低电平）', '高阻态 Z', '−5 V'],
        en: ['1 (HIGH)', '0 (LOW)', 'High-impedance Z', '−5 V'],
        ja: ['1（HIGH）', '0（LOW）', 'ハイインピーダンス Z', '−5 V'],
        ko: ['1(HIGH)', '0(LOW)', '고임피던스 Z', '−5 V'],
      },
      answer: 1,
      explain: {
        zh: '异或只在两个输入不同（0、1 或 1、0）时输出 1；输入相同（0、0 或 1、1）时输出 0，所以 1⊕1=0。这也正是半加器里 1+1 的本位和为 0、进位为 1 的原因。选 1 是把异或当成或门或同或门；Z 是三态门的高阻态；74HC86 没有负电源输出。',
        en: 'XOR outputs 1 only when the inputs differ (0,1 or 1,0); equal inputs (0,0 or 1,1) give 0, so 1⊕1=0. That is exactly why 1+1 in a half adder has sum 0 and carry 1. Choosing 1 confuses XOR with OR or XNOR; Z is the tri-state high-impedance state; a 74HC86 has no negative output rail.',
        ja: 'XOR は 2 つの入力が異なるとき（0,1 または 1,0）だけ 1 を出し、同じとき（0,0 または 1,1）は 0 です。したがって 1⊕1=0 になります。半加算器で 1+1 の和が 0、桁上げが 1 になるのはこのためです。1 を選ぶと OR や XNOR と混同しています。Z はトライステートのハイインピーダンス状態で、74HC86 に負電源の出力はありません。',
        ko: 'XOR은 두 입력이 다를 때(0,1 또는 1,0)만 1을 출력하고 같을 때(0,0 또는 1,1)는 0이므로 1⊕1=0입니다. 반가산기에서 1+1의 합이 0, 자리올림이 1이 되는 이유가 바로 이것입니다. 1을 고르면 OR나 XNOR와 혼동한 것입니다. Z는 3상태의 하이 임피던스 상태이고 74HC86에는 음전원 출력이 없습니다.',
      },
    },
    {
      question: { zh: '用异或门为 4 位数据 1011 生成偶校验位 P，并把 P 一起发送。下列哪项正确？', en: 'An XOR gate generates an even-parity bit P for the 4-bit data 1011, and P is sent along. Which statement is correct?', ja: '4 ビットデータ 1011 の偶数パリティビット P を XOR で作り、P も一緒に送ります。正しいのはどれ？', ko: '4비트 데이터 1011의 짝수 패리티 비트 P를 XOR로 만들어 P까지 함께 보냅니다. 올바른 설명은?' },
      options: {
        zh: [
          'P=0；接收端对 5 位重算异或得到 1，说明传输正确',
          'P=1；接收端重算异或得到 1，说明传输正确',
          'P=0；接收端重算异或得到 0，说明传输正确',
          'P=1；接收端对 5 位重算异或得到 0，说明传输正确',
        ],
        en: [
          'P=0; the receiver XORs all 5 bits and gets 1, so the word is valid',
          'P=1; the receiver recomputes XOR and gets 1, so the word is valid',
          'P=0; the receiver recomputes XOR and gets 0, so the word is valid',
          'P=1; the receiver XORs all 5 bits and gets 0, so the word is valid',
        ],
        ja: [
          'P=0。受信側が 5 ビットの XOR を再計算すると 1 になり、正常と判定される',
          'P=1。受信側が XOR を再計算すると 1 になり、正常と判定される',
          'P=0。受信側が XOR を再計算すると 0 になり、正常と判定される',
          'P=1。受信側が 5 ビットの XOR を再計算すると 0 になり、正常と判定される',
        ],
        ko: [
          'P=0. 수신 측이 5비트 XOR을 다시 계산하면 1이 되어 정상이다',
          'P=1. 수신 측이 XOR을 다시 계산하면 1이 되어 정상이다',
          'P=0. 수신 측이 XOR을 다시 계산하면 0이 되어 정상이다',
          'P=1. 수신 측이 5비트 XOR을 다시 계산하면 0이 되어 정상이다',
        ],
      },
      answer: 3,
      explain: {
        zh: '1011 中有 3 个 1，$P=1\\oplus0\\oplus1\\oplus1=1$；加上 P 后五个比特 10111 共有 4 个 1（偶数个），接收端 $1\\oplus0\\oplus1\\oplus1\\oplus1=0$，所以判为正确。若 P=0，五个比特中只有 3 个 1，接收端异或为 1，会报告错误。',
        en: 'The word 1011 has three 1s, so $P=1\\oplus0\\oplus1\\oplus1=1$. With P appended, the five bits 10111 contain four 1s (even), and the receiver gets $1\\oplus0\\oplus1\\oplus1\\oplus1=0$, so it accepts the word. With P=0 the five bits would contain only three 1s, the receiver XOR would be 1, and it would flag an error.',
        ja: '1011 には 1 が 3 個あるので $P=1\\oplus0\\oplus1\\oplus1=1$ です。P を付けた 5 ビット 10111 には 1 が 4 個（偶数個）含まれ、受信側の $1\\oplus0\\oplus1\\oplus1\\oplus1=0$ により正常と判定されます。P=0 なら 5 ビット中の 1 は 3 個だけで、受信側の XOR は 1 となり誤りを報告します。',
        ko: '1011에는 1이 세 개 있으므로 $P=1\\oplus0\\oplus1\\oplus1=1$입니다. P를 붙인 5비트 10111에는 1이 네 개(짝수) 있고 수신 측이 $1\\oplus0\\oplus1\\oplus1\\oplus1=0$을 얻으므로 정상으로 판정합니다. P=0이면 5비트 중 1이 세 개뿐이라 수신 측 XOR이 1이 되어 오류를 보고합니다.',
      },
    },
    {
      question: { zh: '关于用 CMOS 传输门实现异或门 $Y=A\\oplus B$ 的方案，下列说法正确的是？', en: 'Which statement about the CMOS transmission-gate realization of $Y=A\\oplus B$ is correct?', ja: 'CMOS トランスミッションゲートで $Y=A\\oplus B$ を実現する方式について、正しい説明はどれ？', ko: 'CMOS 전송 게이트로 $Y=A\\oplus B$를 구현하는 방식에 대한 올바른 설명은?' },
      options: {
        zh: [
          'TG1 在 B=1 时把 A 送到输出，TG2 在 B=0 时把 A′ 送到输出',
          '两个传输门同时导通，把 A 和 A′ 短接后得到异或',
          'TG1 在 B=0 时把 A 送到输出，TG2 在 B=1 时把 A′ 送到输出，两输出并接得到 $Y=A\\oplus B$',
          '传输门只能传输高电平，低电平会损失一个阈值电压',
        ],
        en: [
          'TG1 passes A when B=1 and TG2 passes A′ when B=0',
          'Both transmission gates conduct together and short A to A′ to produce XOR',
          'TG1 passes A when B=0 and TG2 passes A′ when B=1; tying their outputs gives $Y=A\\oplus B$',
          'A transmission gate can pass only HIGH levels; LOW loses one threshold voltage',
        ],
        ja: [
          'TG1 は B=1 のとき A を出力へ、TG2 は B=0 のとき A′ を出力へ伝える',
          '2 つのトランスミッションゲートを同時に導通させ、A と A′ を短絡すると XOR が得られる',
          'TG1 は B=0 のとき A を、TG2 は B=1 のとき A′ を出力へ伝え、両出力を並接すると $Y=A\\oplus B$ になる',
          'トランスミッションゲートは HIGH しか伝えられず、LOW はしきい値 1 個分だけ損失する',
        ],
        ko: [
          'TG1은 B=1일 때 A를, TG2는 B=0일 때 A′을 출력으로 보낸다',
          '두 전송 게이트를 동시에 도통시켜 A와 A′을 단락하면 XOR이 얻어진다',
          'TG1은 B=0일 때 A를, TG2는 B=1일 때 A′을 출력으로 보내고 두 출력을 묶으면 $Y=A\\oplus B$가 된다',
          '전송 게이트는 HIGH만 전달할 수 있고 LOW는 문턱 전압 하나만큼 손실된다',
        ],
      },
      answer: 2,
      explain: {
        zh: 'B=0 时 TG1（NMOS 栅接 B′、PMOS 栅接 B）导通，Y=A；B=1 时 TG2（NMOS 栅接 B、PMOS 栅接 B′）导通，Y=A′。因此 $Y=B^{\\prime}A+BA^{\\prime}=A\\oplus B$，两输出并接即可。两个传输门不会同时导通，方案 1 把控制关系说反了，方案 2 会短路 A 与 A′；互补传输门恰恰能无阈值损失地传输 0 到 VDD 的全摆幅，所以方案 3 错。',
        en: 'When B=0, TG1 (NMOS gate at B′, PMOS gate at B) conducts and Y=A; when B=1, TG2 (NMOS gate at B, PMOS gate at B′) conducts and Y=A′. Hence $Y=B^{\\prime}A+BA^{\\prime}=A\\oplus B$ with the outputs tied together. The two transmission gates never conduct at the same time. Option 1 reverses the controls; option 2 would short A to A′; and a complementary transmission gate passes the full 0–VDD rail-to-rail swing without threshold loss, so option 3 is wrong.',
        ja: 'B=0 のとき TG1（NMOS ゲートが B′、PMOS ゲートが B）が導通して Y=A、B=1 のとき TG2（NMOS ゲートが B、PMOS ゲートが B′）が導通して Y=A′ になります。よって $Y=B^{\\prime}A+BA^{\\prime}=A\\oplus B$ で、両出力を並接すれば完成です。2 つのトランスミッションゲートが同時に導通することはありません。選択肢 1 は制御関係が逆、選択肢 2 は A と A′ を短絡してしまい、相補型トランスミッションゲートは 0〜VDD の全振幅をしきい値損失なしで伝えるので選択肢 3 も誤りです。',
        ko: 'B=0일 때 TG1(NMOS 게이트 B′, PMOS 게이트 B)이 도통해 Y=A, B=1일 때 TG2(NMOS 게이트 B, PMOS 게이트 B′)가 도통해 Y=A′이 됩니다. 따라서 $Y=B^{\\prime}A+BA^{\\prime}=A\\oplus B$이며 두 출력을 묶으면 완성입니다. 두 전송 게이트는 동시에 도통하지 않습니다. 보기 1은 제어 관계가 반대이고, 보기 2는 A와 A′을 단락시킵니다. 상보형 전송 게이트는 0~VDD 전 범위를 문턱 손실 없이 전달하므로 보기 3도 틀렸습니다.',
      },
    },
  ],
  related: ['nand-gate', 'not-gate', 'xnor-gate', 'adder', 'transmission-gate'],
  lab: { engine: 'logic-gate', config: { gate: 'xor' } },
  model3d: { kind: 'dip', label: '74HC86', pins: 14, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第3章 逻辑门电路（3.2 基本 CMOS 逻辑门电路；3.2.4 CMOS 传输门）',
    '数字电子技术 · 第3章 3.2.3 其他基本 CMOS 逻辑门电路（异或门电路）',
    '数字电子技术 · 第3章 3.7/3.8 逻辑描述与门电路使用中的实际问题',
    '核心讲义 · 数电 二、逻辑门电路（2022–2023 第4A题 CMOS 异或门）',
    '数字电子技术 · 第4章 组合逻辑电路（加法器与奇偶校验）',
  ],
};

export default xorGate;
