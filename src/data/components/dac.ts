import type { ComponentDoc } from '../../types';

const dac: ComponentDoc = {
  id: 'dac',
  course: 'digital',
  category: 'mixed',
  chapter: 'digital-10',
  order: 43,
  level: 'core',
  name: { zh: '数模转换器（DAC）', en: 'Digital-to-Analog Converter (DAC)', ja: 'ディジタル-アナログ変換器（DAC）', ko: '디지털-아날로그 변환기(DAC)' },
  alias: { zh: 'DAC / D/A 转换器 / 数模转换器', en: 'DAC / D/A converter', ja: 'DAC / D/A 変換器', ko: 'DAC / D/A 변환기' },
  symbol: 'dac',
  tagline: {
    zh: '把 n 位 0/1 代码变成成比例的模拟电压——数字世界伸向模拟世界的“翻译官”。',
    en: 'Turns an n-bit 0/1 code into a proportional analog voltage — the interpreter from the digital world to the analog one.',
    ja: 'n ビットの 0/1 コードを比例したアナログ電圧に変える、ディジタル世界からアナログ世界への「通訳者」です。',
    ko: 'n비트 0/1 코드를 비례하는 아날로그 전압으로 바꾸는, 디지털 세계에서 아날로그 세계로 향하는 ‘통역사’입니다.',
  },
  analogy: {
    zh: '把 DAC 想成一组按二进制加权的砝码：最高位是半公斤，下一位是四分之一公斤，再下一位是八分之一公斤……每一位只有“放上”或“不放”两种状态。代码给定时，把为 1 的砝码全放上天平，总重量就是输出电压；代码从 000 逐个加到 111，输出就像一级一级的楼梯。每级台阶高度就是 1 LSB，而最高的 111 也凑不满整整 1 公斤——总比基准少一级。',
    en: 'Think of a DAC as a set of binary-weighted weights: the most significant bit is half a kilogram, the next is a quarter, then an eighth, and so on, and each bit can only be placed or left off the scale. For a given code, adding up all the weights whose bits are 1 gives the output voltage; as the code counts from 000 to 111 the output climbs like a staircase. Each step is 1 LSB, and even the top code 111 stops one step short of a full kilogram — always one LSB below the reference.',
    ja: 'DAC は二進の重みを持つ分銅のセットだと考えてください。最上位ビットは 0.5 kg、次は 0.25 kg、その次は 0.125 kg……という具合で、各ビットは「載せる」か「載せない」かの 2 状態しかありません。コードが決まれば、ビットが 1 の分銅を全部天秤に載せた合計が出力電圧です。コードが 000 から 111 へ増えると、出力は階段のように上がります。1 段の高さが 1 LSB で、最大コード 111 でも 1 kg ちょうどには届かず、基準より 1 段低いところで止まります。',
    ko: 'DAC를 이진 가중치 추 세트라고 생각해 보세요. 최상위 비트는 0.5 kg, 다음은 0.25 kg, 그다음은 0.125 kg…… 식이고, 각 비트는 ‘올린다’ 또는 ‘올리지 않는다’ 두 상태만 있습니다. 코드가 정해지면 비트가 1인 추를 모두 저울에 올린 합이 출력 전압입니다. 코드가 000에서 111로 올라가면 출력은 계단처럼 올라갑니다. 한 칸 높이가 1 LSB이고, 가장 높은 코드 111도 꽉 찬 1 kg에는 못 미쳐 기준보다 한 칸 아래에서 멈춥니다.',
  },
  overview: {
    zh: '数模转换器把 n 位二进制代码 $N = \\sum d_i 2^i$ 转换成与 N 成正比的模拟电压或电流，是数字系统驱动模拟世界的桥梁：播放音频、产生任意波形、控制电机转速与阀门开度都离不开它。在 R-2R 倒 T 形网络 DAC 中，运放反相输入端虚地使各支路电流独立叠加，输出 $v_o = -\\frac{V_{REF} R_f}{2^n R} N$；取 $R_f = R$ 时最小步进（分辨率）为 $1\\text{ LSB} = V_{REF}/2^n$。关键提醒：最大输出出现在全 1 码 $N = 2^n - 1$，大小为 $\\frac{2^n - 1}{2^n}V_{REF}$，永远比 $V_{REF}$ 小一个 LSB，千万不要以为满量程能到 $V_{REF}$。',
    en: 'A DAC converts an n-bit binary code $N = \\sum d_i 2^i$ into an analog voltage or current proportional to N. It is the bridge through which digital systems drive the analog world — audio playback, arbitrary waveform generation, motor speed, and valve position all depend on it. In an R-2R inverted-T DAC, the op-amp virtual ground sums the branch currents independently, giving $v_o = -\\frac{V_{REF} R_f}{2^n R} N$; with $R_f = R$ the smallest step (resolution) is $1\\text{ LSB} = V_{REF}/2^n$. Key warning: the largest output occurs at the all-ones code $N = 2^n - 1$ and equals $\\frac{2^n - 1}{2^n}V_{REF}$, always one LSB short of $V_{REF}$ — full scale never quite reaches $V_{REF}$.',
    ja: 'DAC は n ビットの二進コード $N = \\sum d_i 2^i$ を、N に比例したアナログ電圧または電流に変換します。音声再生、任意波形発生、モータ速度やバルブ開度の制御など、ディジタルシステムがアナログ世界を動かすための架け橋です。R-2R 逆 T 形ネットワーク DAC では、オペアンプの反転入力の仮想接地により各枝の電流が独立に重ね合わされ、$v_o = -\\frac{V_{REF} R_f}{2^n R} N$ となります。$R_f = R$ のときの最小刻み（分解能）は $1\\text{ LSB} = V_{REF}/2^n$ です。注意：最大出力は全 1 コード $N = 2^n - 1$ のときに得られ、その大きさは $\\frac{2^n - 1}{2^n}V_{REF}$ で、必ず $V_{REF}$ より 1 LSB 小さいのです。',
    ko: 'DAC는 n비트 이진 코드 $N = \\sum d_i 2^i$를 N에 비례하는 아날로그 전압 또는 전류로 바꿉니다. 오디오 재생, 임의 파형 생성, 모터 속도와 밸브 개도 제어 등 디지털 시스템이 아날로그 세계를 움직이는 다리 역할을 합니다. R-2R 역 T형 네트워크 DAC에서는 연산증폭기 반전 입력의 가상 접지 덕분에 각 가지 전류가 독립적으로 더해져 $v_o = -\\frac{V_{REF} R_f}{2^n R} N$이 됩니다. $R_f = R$일 때 가장 작은 한 칸(분해능)은 $1\\text{ LSB} = V_{REF}/2^n$입니다. 핵심 주의: 최대 출력은 모두 1인 코드 $N = 2^n - 1$에서 나오며 크기는 $\\frac{2^n - 1}{2^n}V_{REF}$로, 항상 $V_{REF}$보다 1 LSB 작습니다. 최대 출력이 $V_{REF}$에 닿는다고 착각하면 안 됩니다.',
  },
  principle: [
    {
      title: { zh: '① 从代码到权重：DAC 在做什么', en: '① From code to weight: what a DAC does', ja: '① コードから重みへ：DAC の役割', ko: '① 코드에서 가중치로: DAC가 하는 일' },
      text: {
        zh: 'n 位 DAC 的输入是并行（或串行移入）的 n 位二进制码 $D = d_{n-1}\\ldots d_1 d_0$，数值 $N = \\sum_{i=0}^{n-1} d_i 2^i$，从 0 到 $2^n - 1$ 共 $2^n$ 个码。每一位代表的“权重”是 2 的幂：最高位（MSB）权 $2^{n-1}$，最低位（LSB）权 1，因此输出电压与 N 成严格的正比关系。DAC 内部要完成两件事：用基准电压 $V_{REF}$ 产生按 2 的幂加权的电流（或电压），再用开关按输入码决定哪些权重相加。理想 DAC 的输出是离散的阶梯波，相邻两个码之间的电压差就是 1 LSB。',
        en: 'The input of an n-bit DAC is a binary code $D = d_{n-1}\\ldots d_1 d_0$, either parallel or shifted in serially, with value $N = \\sum_{i=0}^{n-1} d_i 2^i$, covering $2^n$ codes from 0 to $2^n - 1$. Each bit carries a power-of-two weight: the most significant bit (MSB) weighs $2^{n-1}$ and the least significant bit (LSB) weighs 1, so the output voltage is strictly proportional to N. Inside, the DAC does two jobs: use the reference $V_{REF}$ to create currents (or voltages) weighted by powers of two, then use switches controlled by the input code to add up the selected weights. An ideal DAC output is a discrete staircase, and the voltage difference between adjacent codes is 1 LSB.',
        ja: 'n ビット DAC の入力は並列（または直列シフト）の n ビット二進コード $D = d_{n-1}\\ldots d_1 d_0$ で、値は $N = \\sum_{i=0}^{n-1} d_i 2^i$、0 から $2^n - 1$ までの $2^n$ 個のコードを表します。各ビットは 2 のべき乗の重みを持ち、最上位ビット（MSB）の重みは $2^{n-1}$、最下位ビット（LSB）の重みは 1 なので、出力電圧は N に厳密に比例します。DAC の内部では、基準電圧 $V_{REF}$ から 2 のべき乗で重み付けした電流（または電圧）を作り、入力コードで制御したスイッチで必要な重みを足し合わせます。理想的な DAC の出力は離散的な階段波で、隣り合うコード間の電圧差が 1 LSB です。',
        ko: 'n비트 DAC의 입력은 병렬(또는 직렬 시프트) n비트 이진 코드 $D = d_{n-1}\\ldots d_1 d_0$이며 값은 $N = \\sum_{i=0}^{n-1} d_i 2^i$로 0부터 $2^n - 1$까지 $2^n$개 코드를 나타냅니다. 각 비트는 2의 거듭제곱 가중치를 가져 최상위 비트(MSB)는 $2^{n-1}$, 최하위 비트(LSB)는 1의 무게이므로 출력 전압은 N에 엄밀히 비례합니다. DAC 내부에서는 기준 전압 $V_{REF}$로 2의 거듭제곱 가중 전류(또는 전압)를 만들고, 입력 코드로 제어되는 스위치로 필요한 가중치를 더합니다. 이상적인 DAC 출력은 이산 계단파이며 이웃한 두 코드 사이 전압차가 1 LSB입니다.',
      },
    },
    {
      title: { zh: '② 倒 T 形 R-2R 网络：只用两种阻值，电流按二进制分流', en: '② The inverted-T R-2R ladder: only two resistance values, currents split in binary', ja: '② 逆 T 形 R-2R ネットワーク：2 種類の抵抗だけで電流を二進分割', ko: '② 역 T형 R-2R 래더: 두 가지 저항값만으로 전류를 이진 분할' },
      text: {
        zh: 'R-2R 网络只用 R 和 2R 两种阻值：从每个节点向右看，2R 与右侧串并联后的等效电阻仍为 2R，于是从 MSB 到 LSB 各 2R 支路的电流依次减半，为 $V_{REF}/2R$、$V_{REF}/4R$、…、$V_{REF}/2^n R$。运放同相端接地、反相端虚地（0 V），所以每个 2R 支路的一端都相当于接地，支路电流由输入码控制的开关拨向虚地或地，互不干扰地代数叠加。最后反馈电阻 $R_f$ 把总电流转成电压，得到反相输出。只有两种阻值意味着芯片上电阻容易做得很匹配，这是 R-2R 成为集成 DAC 主流结构的原因；权电阻网络需要 1、2、4、…、$2^{n-1}$ 倍多种阻值，位数一多就很难匹配，已很少单独使用。',
        en: 'An R-2R ladder uses only two resistance values, R and 2R. Looking right from any node, 2R in series/parallel with the rest still gives 2R, so the 2R branch currents halve step by step from MSB to LSB: $V_{REF}/2R$, $V_{REF}/4R$, …, $V_{REF}/2^n R$. The op-amp holds its non-inverting input at ground and its inverting input at virtual ground (0 V), so every 2R branch effectively terminates at ground; switches steered by the input code send each branch current either to the virtual ground summing node or to ground, and the currents add without interfering. The feedback resistor $R_f$ then turns the total current into an inverted output voltage. Having only two resistance values makes them easy to match accurately on chip, which is why R-2R dominates integrated DACs; a binary-weighted resistor network needs 1, 2, 4, …, $2^{n-1}$ times R and becomes very hard to match at high resolution.',
        ja: 'R-2R ネットワークは R と 2R の 2 種類の抵抗しか使いません。どのノードから右を見ても、2R とそれより右の合成抵抗が 2R になるので、MSB から LSB へ各 2R 枝の電流は $V_{REF}/2R$、$V_{REF}/4R$、…、$V_{REF}/2^n R$ と順に半分になります。オペアンプは非反転入力を接地し反転入力を仮想接地（0 V）に保つため、各 2R 枝はどちら端も実質的に接地され、入力コードで制御されたスイッチが枝電流を仮想接地の加算点か接地へ振り分け、互いに干渉せず重ね合わされます。最後に帰還抵抗 $R_f$ が全電流を反転出力電圧に変換します。抵抗値が 2 種類だけなのでチップ上で高精度に揃えやすく、R-2R が集積 DAC の主流である理由です。重み抵抗ネットワークは 1、2、4、…、$2^{n-1}$ 倍の多くの抵抗値が必要で、高分解能では整合が難しく、ほとんど使われません。',
        ko: 'R-2R 래더는 R과 2R 두 가지 저항값만 씁니다. 어느 노드에서 오른쪽을 보아도 2R과 그 오른쪽의 합성 저항이 다시 2R이 되므로, MSB에서 LSB로 갈수록 각 2R 가지 전류는 $V_{REF}/2R$, $V_{REF}/4R$, …, $V_{REF}/2^n R$로 차례로 절반이 됩니다. 연산증폭기는 비반전 입력을 접지하고 반전 입력을 가상 접지(0 V)로 유지하므로 각 2R 가지는 양 끝이 사실상 접지되고, 입력 코드로 제어되는 스위치가 가지 전류를 가상 접지 합산점 또는 접지로 보내 서로 간섭 없이 더해집니다. 마지막으로 피드백 저항 $R_f$가 전체 전류를 반전된 출력 전압으로 바꿉니다. 저항값이 두 종류뿐이라 칩 위에서 정밀하게 맞추기 쉬우며, 이것이 R-2R이 집적 DAC의 주류인 이유입니다. 가중 저항 네트워크는 1, 2, 4, …, $2^{n-1}$배의 많은 저항값이 필요해 고분해능에서 정합이 어렵고 거의 쓰이지 않습니다.',
      },
    },
    {
      title: { zh: '③ 输出公式、分辨率与满量程：为什么总差一个 LSB', en: '③ Output formula, resolution, and full scale: why it always falls one LSB short', ja: '③ 出力式・分解能・フルスケール：なぜ 1 LSB 足りないのか', ko: '③ 출력 공식, 분해능, 풀스케일: 왜 항상 1 LSB 부족한가' },
      text: {
        zh: '把各支路电流求和并乘上 $R_f$，得到 $v_o = -\\frac{V_{REF} R_f}{2^n R}\\sum d_i 2^i = -\\frac{V_{REF} R_f}{2^n R} N$。负号来自反相输入运放；若取 $V_{REF}$ 为负或再加一级反相，输出就是正电压。通常取 $R_f = R$（或使用芯片内部与 R 匹配的反馈电阻），于是 $v_o = -\\frac{V_{REF}}{2^n} N$，最小输出电压增量即分辨率 $1\\text{ LSB} = \\frac{V_{REF}}{2^n}$。N 最大只到 $2^n - 1$（全 1 码），所以最大输出幅值 $= \\frac{2^n - 1}{2^n}V_{REF}$，比 $V_{REF}$ 小一个 LSB；例如 8 位时 $255/256 \\approx 99.6\\%$ 的 $V_{REF}$。“DAC 最大输出能达到基准电压 $V_{REF}$”是经典判断题陷阱，应判错。',
        en: 'Summing the branch currents and multiplying by $R_f$ gives $v_o = -\\frac{V_{REF} R_f}{2^n R}\\sum d_i 2^i = -\\frac{V_{REF} R_f}{2^n R} N$. The minus sign comes from the inverting op-amp; use a negative $V_{REF}$ or add another inverter if a positive output is wanted. Typically $R_f = R$ (or the chip’s internal feedback resistor matched to R), so $v_o = -\\frac{V_{REF}}{2^n} N$ and the smallest output increment, the resolution, is $1\\text{ LSB} = \\frac{V_{REF}}{2^n}$. Since N tops out at $2^n - 1$ (all ones), the maximum output magnitude is $\\frac{2^n - 1}{2^n}V_{REF}$, one LSB below $V_{REF}$; for 8 bits that is $255/256 \\approx 99.6\\%$ of $V_{REF}$. The exam statement “a DAC’s maximum output reaches the reference voltage $V_{REF}$” is a classic false claim.',
        ja: '各枝の電流を合計して $R_f$ を掛けると $v_o = -\\frac{V_{REF} R_f}{2^n R}\\sum d_i 2^i = -\\frac{V_{REF} R_f}{2^n R} N$ です。マイナス符号は反転オペアンプによるもので、正の出力が欲しいときは $V_{REF}$ を負にするかもう一段反転を入れます。通常は $R_f = R$（またはチップ内蔵の R に整合した帰還抵抗）とし、$v_o = -\\frac{V_{REF}}{2^n} N$、最小出力増分すなわち分解能は $1\\text{ LSB} = \\frac{V_{REF}}{2^n}$ です。N は最大でも $2^n - 1$（全 1 コード）なので、最大出力の大きさは $\\frac{2^n - 1}{2^n}V_{REF}$ で $V_{REF}$ より 1 LSB 小さいです。8 ビットなら $V_{REF}$ の $255/256 \\approx 99.6\\%$ です。「DAC の最大出力は基準電圧 $V_{REF}$ に達する」は定番の誤りで、誤りと判断します。',
        ko: '각 가지 전류를 합해 $R_f$를 곱하면 $v_o = -\\frac{V_{REF} R_f}{2^n R}\\sum d_i 2^i = -\\frac{V_{REF} R_f}{2^n R} N$입니다. 음수 부호는 반전 연산증폭기에서 나오며, 양의 출력을 원하면 $V_{REF}$를 음수로 하거나 반전단을 하나 더 넣습니다. 보통 $R_f = R$(또는 칩 내부의 R과 정합된 피드백 저항)로 두므로 $v_o = -\\frac{V_{REF}}{2^n} N$이고, 가장 작은 출력 증가분인 분해능은 $1\\text{ LSB} = \\frac{V_{REF}}{2^n}$입니다. N은 최대 $2^n - 1$(모두 1인 코드)까지만 가므로 최대 출력 크기는 $\\frac{2^n - 1}{2^n}V_{REF}$로 $V_{REF}$보다 1 LSB 작습니다. 8비트라면 $V_{REF}$의 $255/256 \\approx 99.6\\%$입니다. “DAC 최대 출력은 기준 전압 $V_{REF}$에 도달한다”는 시험 단골 거짓 문장입니다.',
      },
    },
    {
      title: { zh: '④ 真题演练：8 位 DAC 步进 0.02 V，代码 01001111 输出多少', en: '④ Worked exam example: 8-bit DAC with 0.02 V steps, what does code 01001111 output?', ja: '④ 過去問演習：8 ビット DAC の 1 段 0.02 V、コード 01001111 の出力は？', ko: '④ 기출 연습: 8비트 DAC 1칸 0.02 V, 코드 01001111의 출력은?' },
      text: {
        zh: '题目给出 8 位 DAC 的最小输出电压增量（1 LSB）为 0.02 V，说明 $V_{REF}/2^8 = 0.02$ V，即 $V_{REF} = 5.12$ V（取 $R_f = R$）。输入代码 01001111 中为 1 的位是 $2^6, 2^3, 2^2, 2^1, 2^0$，所以 $N = 64 + 8 + 4 + 2 + 1 = 79$。输出幅值 $= 79 \\times 0.02 = 1.58$ V；按反相公式记作 $v_o = -1.58$ V（若只问大小则答 1.58 V）。作为对照，全 1 码 11111111 对应 $255 \\times 0.02 = 5.10$ V，正好比 5.12 V 少一个 0.02 V；算完后用“最大输出 $= V_{REF} - 1$ LSB”检查，符号和数量级都不容易错。注意求步进时除以的是 $2^n = 256$，即 $5.12/256 = 0.02$ V，而不是按 $2^n - 1$ 去算。',
        en: 'The problem states that the 8-bit DAC’s smallest output increment (1 LSB) is 0.02 V, so $V_{REF}/2^8 = 0.02$ V, i.e. $V_{REF} = 5.12$ V (with $R_f = R$). In the input code 01001111 the 1 bits sit at $2^6, 2^3, 2^2, 2^1, 2^0$, so $N = 64 + 8 + 4 + 2 + 1 = 79$. The output magnitude is $79 \\times 0.02 = 1.58$ V; with the inverting formula write $v_o = -1.58$ V (answer 1.58 V if only magnitude is asked). As a check, all ones 11111111 gives $255 \\times 0.02 = 5.10$ V, exactly one 0.02 V step below 5.12 V, so “full scale $= V_{REF} - 1$ LSB” catches sign and scale slips. Be careful to divide by $2^n = 256$, not $2^n - 1$, when finding the step from $V_{REF}$.',
        ja: '8 ビット DAC の最小出力増分（1 LSB）が 0.02 V なので、$V_{REF}/2^8 = 0.02$ V、すなわち $V_{REF} = 5.12$ V です（$R_f = R$）。入力コード 01001111 で 1 のビットは $2^6, 2^3, 2^2, 2^1, 2^0$ の位置なので、$N = 64 + 8 + 4 + 2 + 1 = 79$ です。出力の大きさは $79 \\times 0.02 = 1.58$ V で、反転式に従えば $v_o = -1.58$ V（大きさだけ問うなら 1.58 V）です。検算として全 1 コード 11111111 は $255 \\times 0.02 = 5.10$ V となり、5.12 V よりちょうど 1 段 0.02 V 低いです。「最大出力 $= V_{REF} - 1$ LSB」で符号や桁のミスを防げます。$V_{REF}$ から 1 段を求めるときは $2^n = 256$ で割り、$2^n - 1$ と取り違えないようにしましょう。',
        ko: '8비트 DAC의 최소 출력 증가분(1 LSB)이 0.02 V이므로 $V_{REF}/2^8 = 0.02$ V, 즉 $V_{REF} = 5.12$ V입니다($R_f = R$). 입력 코드 01001111에서 1인 비트는 $2^6, 2^3, 2^2, 2^1, 2^0$ 자리이므로 $N = 64 + 8 + 4 + 2 + 1 = 79$입니다. 출력 크기는 $79 \\times 0.02 = 1.58$ V이고, 반전 공식에 따라 $v_o = -1.58$ V입니다(크기만 물으면 1.58 V). 검산으로 모두 1인 코드 11111111은 $255 \\times 0.02 = 5.10$ V로 5.12 V보다 정확히 한 칸 0.02 V 작습니다. “최대 출력 $= V_{REF} - 1$ LSB”로 부호와 자릿수 실수를 잡을 수 있습니다. $V_{REF}$에서 한 칸을 구할 때는 $2^n - 1$이 아니라 $2^n = 256$으로 나눠야 합니다.',
      },
    },
    {
      title: { zh: '⑤ 性能指标：建立时间、线性度与乘法型 DAC', en: '⑤ Performance: settling time, linearity, and multiplying DACs', ja: '⑤ 性能指標：セトリング時間・直線性・乗算型 DAC', ko: '⑤ 성능 지표: 정착 시간, 선형성, 곱셈형 DAC' },
      text: {
        zh: '除分辨率外，最重要的动态指标是建立时间（settling time）：输入码跳变后，输出稳定到规定误差带（常取 ±1/2 LSB）内所需的时间，它受运放压摆率和输出RC限制，DAC0832 这类 8 位乘法 DAC 约为 1 μs，高速电流型可低于 100 ns。静态指标用 INL（积分非线性，实际传输曲线偏离理想直线的最大量）和 DNL（微分非线性，相邻码步进与理想 1 LSB 的最大偏差）描述，DNL 不超过 −1 LSB 才能保证单调。若 $V_{REF}$ 不是固定直流而是可变的模拟输入，输出就与“数字码 × 模拟基准”成正比，称为乘法型 DAC，可用来做程控增益放大、调制和波形乘法。',
        en: 'Beyond resolution, the key dynamic spec is settling time: how long the output takes to settle within a specified error band (often ±1/2 LSB) after the input code jumps. It is limited by the op-amp slew rate and output RC; an 8-bit multiplying DAC such as the DAC0832 settles in about 1 μs, while fast current-output parts can beat 100 ns. Static accuracy is described by INL (integral nonlinearity, the largest deviation of the transfer curve from an ideal straight line) and DNL (differential nonlinearity, the largest deviation of a code step from the ideal 1 LSB); DNL must stay above −1 LSB to guarantee monotonicity. If $V_{REF}$ is a variable analog input instead of a fixed DC source, the output is proportional to (digital code × analog reference); this is a multiplying DAC, useful for programmable-gain stages, modulation, and waveform multiplication.',
        ja: '分解能のほかで最も大切な動的指標はセトリング時間です。入力コードが変化してから出力が規定の誤差帯（多くは ±1/2 LSB）に収まるまでの時間で、オペアンプのスルーレートや出力 RC で決まります。DAC0832 のような 8 ビット乗算型 DAC では約 1 μs、高速電流出力型では 100 ns 未満のものもあります。静的精度は INL（積分非直線性、伝達曲線と理想直線との最大ずれ）と DNL（微分非直線性、隣接コードの段差と理想 1 LSB との最大ずれ）で表し、単調性を保証するには DNL が −1 LSB を下回らないことが必要です。$V_{REF}$ が固定直流ではなく変化するアナログ入力なら、出力は「ディジタルコード × アナログ基準」に比例します。これを乗算型 DAC と呼び、プログラマブル利得、変調、波形の乗算などに使います。',
        ko: '분해능 외에 가장 중요한 동적 지표는 정착 시간입니다. 입력 코드가 바뀐 뒤 출력이 규정 오차 범위(보통 ±1/2 LSB) 안에 들어오는 데 걸리는 시간으로, 연산증폭기 슬루율과 출력 RC에 의해 제한됩니다. DAC0832 같은 8비트 곱셈형 DAC은 약 1 μs이고, 고속 전류 출력형은 100 ns보다 빠른 것도 있습니다. 정적 정확도는 INL(적분 비선형성, 전달 곡선이 이상 직선에서 벗어난 최대량)과 DNL(미분 비선형성, 이웃 코드 간격이 이상 1 LSB에서 벗어난 최대량)로 나타내며, 단조성을 보장하려면 DNL이 −1 LSB보다 작지 않아야 합니다. $V_{REF}$가 고정 직류가 아니라 변하는 아날로그 입력이면 출력은 ‘디지털 코드 × 아날로그 기준’에 비례합니다. 이를 곱셈형 DAC이라 하며 프로그램 가능 이득, 변조, 파형 곱셈 등에 쓰입니다.',
      },
    },
    {
      title: { zh: '⑥ 典型芯片 DAC0832 与系统接法', en: '⑥ The DAC0832 and how it fits into a system', ja: '⑥ 代表チップ DAC0832 とシステムへの組み込み', ko: '⑥ 대표 칩 DAC0832와 시스템 연결' },
      text: {
        zh: 'DAC0832 是 8 位 R-2R 乘法型 DAC，电流输出，内部有输入寄存器和 DAC 寄存器两级缓冲，可直接挂在单片机数据总线上：CS′、WR1′ 与 ILE 控制输入锁存，WR2′、XFER′ 控制把输入寄存器的数据送入 DAC 寄存器，因而能先预装数据再同步更新多路输出。它的 IOUT1、IOUT2 是电流输出，必须外接运放（利用芯片内部 $R_{fb}$ 作反馈电阻）才能得到电压 $v_o = -V_{REF} N/256$。典型系统信号流是：计数器或单片机输出数字码 → DAC0832 → 运放 I/V 转换 → 低通重建滤波器 → 模拟负载；若让计数器循环计数，DAC 输出就是阶梯波，经过低通滤波后得到平滑的三角波或锯齿波。',
        en: 'The DAC0832 is an 8-bit R-2R multiplying DAC with a current output and two ranks of buffering — an input register and a DAC register — so it can sit directly on a microcontroller data bus. CS′, WR1′, and ILE control the input latch, while WR2′ and XFER′ move data from the input register into the DAC register, letting you preload data and then update several outputs together. Its IOUT1 and IOUT2 are current outputs, so an external op-amp is required (using the on-chip $R_{fb}$ as feedback) to obtain the voltage $v_o = -V_{REF} N/256$. A typical signal chain is: counter or MCU outputs a digital code → DAC0832 → op-amp I/V conversion → low-pass reconstruction filter → analog load. If a counter cycles through codes, the DAC produces a staircase that a low-pass filter smooths into a triangle or sawtooth wave.',
        ja: 'DAC0832 は 8 ビット R-2R 乗算型 DAC で、電流出力と 2 段のバッファ（入力レジスタと DAC レジスタ）を持ち、マイコンのデータバスに直接接続できます。CS′・WR1′・ILE が入力ラッチを制御し、WR2′・XFER′ が入力レジスタのデータを DAC レジスタへ移すので、データを先に読み込んでから複数出力を同時に更新できます。IOUT1・IOUT2 は電流出力なので、電圧 $v_o = -V_{REF} N/256$ を得るには外付けオペアンプ（チップ内蔵の $R_{fb}$ を帰還抵抗に使用）が必要です。典型的な信号の流れは、カウンタやマイコンがディジタルコードを出力 → DAC0832 → オペアンプで I/V 変換 → ローパス再構成フィルタ → アナログ負荷です。カウンタでコードを循環させると階段波が得られ、ローパスフィルタを通すと滑らかな三角波やのこぎり波になります。',
        ko: 'DAC0832는 8비트 R-2R 곱셈형 DAC으로 전류 출력과 입력 레지스터·DAC 레지스터의 2단 버퍼를 갖추어 마이크로컨트롤러 데이터 버스에 바로 연결할 수 있습니다. CS′, WR1′, ILE가 입력 래치를 제어하고, WR2′, XFER′가 입력 레지스터의 데이터를 DAC 레지스터로 옮기므로 데이터를 미리 넣어 두었다가 여러 출력을 동시에 갱신할 수 있습니다. IOUT1, IOUT2는 전류 출력이므로 전압 $v_o = -V_{REF} N/256$을 얻으려면 외부 연산증폭기(칩 내장 $R_{fb}$를 피드백 저항으로 사용)가 필요합니다. 전형적인 신호 흐름은 카운터나 MCU가 디지털 코드 출력 → DAC0832 → 연산증폭기 I/V 변환 → 저역통과 재구성 필터 → 아날로그 부하입니다. 카운터로 코드를 순환시키면 계단파가 나오고, 저역통과 필터를 통과시키면 매끄러운 삼각파나 톱니파가 됩니다.',
      },
    },
  ],
  pins: [
    { name: 'DI0–DI7', role: { zh: '8 位数字数据输入，DI7 为最高位；与 TTL 电平兼容，直接接数据总线。', en: '8-bit digital data inputs, DI7 is the MSB; TTL-compatible and connected straight to the data bus.', ja: '8 ビットのディジタルデータ入力で DI7 が最上位ビット。TTL レベル互換でデータバスに直接つなげます。', ko: '8비트 디지털 데이터 입력이며 DI7이 최상위 비트입니다. TTL 레벨과 호환되어 데이터 버스에 바로 연결합니다.' } },
    { name: 'CS′', role: { zh: '片选，低电平有效；与 WR1′、ILE 一起决定何时把总线数据锁进输入寄存器。', en: 'Chip select, active low; together with WR1′ and ILE it decides when bus data is latched into the input register.', ja: 'チップセレクト（低レベル有効）。WR1′・ILE とともに、バスデータを入力レジスタへ取り込むタイミングを決めます。', ko: '칩 선택, 액티브 로우. WR1′·ILE과 함께 버스 데이터를 입력 레지스터에 래치하는 시점을 정합니다.' } },
    { name: 'WR1′', role: { zh: '写信号 1，低电平有效；CS′ 为低且 ILE 为高时，WR1′ 的上升沿锁存输入数据。', en: 'Write strobe 1, active low; with CS′ low and ILE high, the rising edge of WR1′ latches the input data.', ja: 'ライト信号 1（低レベル有効）。CS′ が低く ILE が高い状態で、WR1′ の立ち上がりで入力データをラッチします。', ko: '쓰기 신호 1, 액티브 로우. CS′가 낮고 ILE가 높을 때 WR1′의 상승 에지에서 입력 데이터를 래치합니다.' } },
    { name: 'ILE', role: { zh: '输入锁存允许，高电平有效；必须为高，输入寄存器才能接收数据。', en: 'Input latch enable, active high; it must be high for the input register to accept data.', ja: '入力ラッチイネーブル（高レベル有効）。入力レジスタがデータを受け取るには高レベルが必要です。', ko: '입력 래치 허용, 액티브 하이. 입력 레지스터가 데이터를 받으려면 높아야 합니다.' } },
    { name: 'XFER′/WR2′', role: { zh: '传送控制与写信号 2，均低电平有效；二者同时有效时，输入寄存器的数据送入 DAC 寄存器，实现双缓冲同步更新。', en: 'Transfer control and write strobe 2, both active low; when both are active, data moves from the input register to the DAC register for synchronized double-buffered updates.', ja: '転送制御とライト信号 2 で、いずれも低レベル有効。両方が有効なとき入力レジスタのデータが DAC レジスタへ移り、ダブルバッファで同期更新できます。', ko: '전송 제어와 쓰기 신호 2이며 둘 다 액티브 로우입니다. 둘 다 유효할 때 입력 레지스터의 데이터가 DAC 레지스터로 옮겨져 이중 버퍼 동기 갱신이 됩니다.' } },
    { name: 'IOUT1', role: { zh: '电流输出端 1（约正比于输入码），接外运放反相输入端虚地；IOUT2 接地，芯片内部 $R_{fb}$ 接在运放输出与反相端之间完成 I/V 转换。', en: 'Current output 1 (roughly proportional to the input code), tied to the external op-amp virtual-ground inverting input; IOUT2 goes to ground, and the on-chip $R_{fb}$ closes the op-amp loop for I/V conversion.', ja: '電流出力 1（入力コードにほぼ比例）。外付けオペアンプの反転入力の仮想接地へつなぎます。IOUT2 は接地し、チップ内蔵の $R_{fb}$ をオペアンプ出力と反転入力の間に付けて I/V 変換します。', ko: '전류 출력 1(입력 코드에 거의 비례)로 외부 연산증폭기 반전 입력의 가상 접지에 연결합니다. IOUT2는 접지하고, 칩 내장 $R_{fb}$를 연산증폭기 출력과 반전 입력 사이에 두어 I/V 변환을 완성합니다.' } },
    { name: 'VREF', role: { zh: '基准电压输入，可正可负（如 +5 V 或 +10 V）；作为乘法型 DAC，也可接交流信号实现数字程控增益或调制。', en: 'Reference voltage input, positive or negative (e.g. +5 V or +10 V); as a multiplying DAC it can also take an AC signal for digitally controlled gain or modulation.', ja: '基準電圧入力で正負どちらも可（例：+5 V、+10 V）。乗算型 DAC として交流信号を入れれば、ディジタル制御の利得や変調もできます。', ko: '기준 전압 입력으로 양수·음수 모두 가능합니다(예: +5 V, +10 V). 곱셈형 DAC로서 교류 신호를 넣으면 디지털 제어 이득이나 변조에 쓸 수 있습니다.' } },
    { name: 'VCC / GND', role: { zh: '电源 +5 V 与地（AGND 模拟地、DGND 数字地）；数字输入电平以地为参考，基准与模拟地要干净。', en: 'Supply +5 V and ground (AGND analog ground, DGND digital ground); digital inputs are referenced to ground, and the reference and analog ground must be kept clean.', ja: '電源 +5 V とグラウンド（AGND アナログ接地、DGND ディジタル接地）。ディジタル入力は接地を基準とし、基準電圧とアナログ接地はきれいに保ちます。', ko: '전원 +5 V와 접지(AGND 아날로그 접지, DGND 디지털 접지)입니다. 디지털 입력은 접지를 기준으로 하며, 기준 전압과 아날로그 접지는 깨끗하게 유지해야 합니다.' } },
  ],
  specs: [
    { label: { zh: '分辨率', en: 'Resolution', ja: '分解能', ko: '분해능' }, value: { zh: '8 位（DAC0832），共 256 个码；$1\\text{ LSB} = V_{REF}/2^8$', en: '8 bits (DAC0832), 256 codes; $1\\text{ LSB} = V_{REF}/2^8$', ja: '8 ビット（DAC0832）、256 コード、$1\\text{ LSB} = V_{REF}/2^8$', ko: '8비트(DAC0832), 256개 코드, $1\\text{ LSB} = V_{REF}/2^8$' } },
    { label: { zh: '基准电压范围', en: 'Reference voltage', ja: '基準電圧範囲', ko: '기준 전압 범위' }, value: { zh: '可正可负，典型 +5 V 或 +10 V（DAC0832 约 ±10 V 内）', en: 'Positive or negative, typically +5 V or +10 V (DAC0832 within about ±10 V)', ja: '正負どちらも可、通常 +5 V または +10 V（DAC0832 は約 ±10 V 以内）', ko: '양수·음수 모두 가능, 보통 +5 V 또는 +10 V(DAC0832는 약 ±10 V 이내)' } },
    { label: { zh: '建立时间', en: 'Settling time', ja: 'セトリング時間', ko: '정착 시간' }, value: { zh: 'DAC0832 约 1 μs；高速电流型可 < 100 ns（到 ±1/2 LSB）', en: 'DAC0832 about 1 μs; high-speed current types can be < 100 ns (to ±1/2 LSB)', ja: 'DAC0832 約 1 μs、高速電流型は 100 ns 未満も可（±1/2 LSB まで）', ko: 'DAC0832 약 1 μs, 고속 전류형은 100 ns 미만 가능(±1/2 LSB까지)' } },
    { label: { zh: '输出类型', en: 'Output type', ja: '出力形式', ko: '출력 형식' }, value: { zh: '电流输出（IOUT1/IOUT2），需外接运放作 I/V 转换', en: 'Current output (IOUT1/IOUT2), needs an external op-amp for I/V conversion', ja: '電流出力（IOUT1/IOUT2）で、I/V 変換に外付けオペアンプが必要', ko: '전류 출력(IOUT1/IOUT2)으로 I/V 변환용 외부 연산증폭기가 필요' } },
    { label: { zh: '线性度（INL/DNL）', en: 'Linearity (INL/DNL)', ja: '直線性（INL/DNL）', ko: '선형성(INL/DNL)' }, value: { zh: '典型约 ±1 LSB；保证单调要求 DNL > −1 LSB', en: 'Typically about ±1 LSB; monotonicity requires DNL > −1 LSB', ja: '典型約 ±1 LSB、単調性の保証には DNL > −1 LSB が必要', ko: '보통 약 ±1 LSB, 단조성 보장에는 DNL > −1 LSB 필요' } },
  ],
  formulas: [
    { title: { zh: 'DAC 输出电压', en: 'DAC output voltage', ja: 'DAC 出力電圧', ko: 'DAC 출력 전압' }, tex: String.raw`v_o = -\frac{V_{REF}R_f}{2^n R}\sum_{i=0}^{n-1} d_i 2^i = -\frac{V_{REF}R_f}{2^n R}N`, note: { zh: '倒 T 形 R-2R 网络加反相运放；负号表示反相，$N = \\sum d_i 2^i$ 为输入码对应的十进制数。', en: 'Inverted-T R-2R ladder with an inverting op-amp; the minus sign is the inversion, and $N = \\sum d_i 2^i$ is the code value.', ja: '逆 T 形 R-2R ネットワークと反転オペアンプによる式。マイナスは反転を表し、$N = \\sum d_i 2^i$ は入力コードの値です。', ko: '역 T형 R-2R 래더와 반전 연산증폭기 식입니다. 음수는 반전을 뜻하고 $N = \\sum d_i 2^i$는 입력 코드의 값입니다.' } },
    { title: { zh: '分辨率（1 LSB）', en: 'Resolution (1 LSB)', ja: '分解能（1 LSB）', ko: '분해능(1 LSB)' }, tex: String.raw`1\,\text{LSB} = \frac{V_{REF}}{2^n} \quad (R_f = R)`, note: { zh: '最小输出电压增量；有的资料定义成 $V_{FS}/(2^n - 1)$，本课程按 $V_{REF}/2^n$ 计算，注意题目约定。', en: 'Smallest output increment; some texts define it as $V_{FS}/(2^n - 1)$, while this course uses $V_{REF}/2^n$ — check the question’s convention.', ja: '最小の出力増分。$V_{FS}/(2^n - 1)$ と定義する資料もありますが、この講義では $V_{REF}/2^n$ で計算するので問題の指定を確認します。', ko: '가장 작은 출력 증가분입니다. 어떤 교재는 $V_{FS}/(2^n - 1)$로 정의하지만 이 강의에서는 $V_{REF}/2^n$으로 계산하므로 문제의 정의를 확인하세요.' } },
    { title: { zh: '满量程输出', en: 'Full-scale output', ja: 'フルスケール出力', ko: '풀스케일 출력' }, tex: String.raw`|v_o|_{\max} = \frac{2^n - 1}{2^n}V_{REF} < V_{REF} \quad (R_f = R,\ N = 2^n - 1)`, note: { zh: '最大码为全 1；输出恒比 $V_{REF}$ 小一个 LSB，不可能达到 $V_{REF}$。', en: 'The largest code is all ones; the output is always one LSB below $V_{REF}$ and can never reach $V_{REF}$.', ja: '最大コードは全 1 で、出力は必ず $V_{REF}$ より 1 LSB 小さく、$V_{REF}$ には達しません。', ko: '최대 코드는 모두 1이며 출력은 항상 $V_{REF}$보다 1 LSB 작아 $V_{REF}$에 도달하지 못합니다.' } },
    { title: { zh: '输入码的数值', en: 'Value of the input code', ja: '入力コードの値', ko: '입력 코드의 값' }, tex: String.raw`N = \sum_{i=0}^{n-1} d_i 2^i = d_{n-1}2^{n-1} + \cdots + d_1 2 + d_0`, note: { zh: 'MSB 权重 $2^{n-1}$，LSB 权重 1；8 位 01001111 对应 $64+8+4+2+1=79$。', en: 'MSB weight $2^{n-1}$, LSB weight 1; 8-bit 01001111 equals $64+8+4+2+1=79$.', ja: 'MSB の重みは $2^{n-1}$、LSB の重みは 1。8 ビット 01001111 は $64+8+4+2+1=79$ です。', ko: 'MSB 가중치는 $2^{n-1}$, LSB 가중치는 1입니다. 8비트 01001111은 $64+8+4+2+1=79$입니다.' } },
  ],
  applications: [
    { title: { zh: '音频播放与信号发生', en: 'Audio playback and signal generation', ja: '音声再生と信号発生', ko: '오디오 재생과 신호 발생' }, text: { zh: '数字音频采样经 DAC 还原成模拟波形，再经低通滤波推动耳机或功放；函数发生器用 DAC 加计数器循环输出正弦、三角、锯齿波表。', en: 'DACs turn digital audio samples back into analog waveforms that a low-pass filter and amplifier send to headphones or speakers; function generators use a DAC plus a counter to cycle through sine, triangle, or sawtooth tables.', ja: 'ディジタル音声サンプルを DAC でアナログ波形に戻し、ローパスフィルタとアンプを通してヘッドホンやスピーカへ送ります。関数発生器では DAC とカウンタで正弦波・三角波・のこぎり波の表を循環出力します。', ko: '디지털 오디오 샘플을 DAC로 아날로그 파형으로 되돌린 뒤 저역통과 필터와 증폭기를 거쳐 헤드폰이나 스피커로 보냅니다. 함수 발생기는 DAC와 카운터로 사인파·삼각파·톱니파 표를 순환 출력합니다.' } },
    { title: { zh: '单片机控制电压输出', en: 'MCU-controlled analog outputs', ja: 'マイコン制御のアナログ出力', ko: 'MCU 제어 아날로그 출력' }, text: { zh: '单片机没有模拟输出脚时，用 DAC0832 等把 8 位数字量转成 0–5 V 控制电压，调节电机转速、LED 亮度、阀门开度或可编程电源。', en: 'When a microcontroller has no analog output, a DAC such as the DAC0832 turns an 8-bit number into a 0–5 V control voltage for motor speed, LED brightness, valve position, or a programmable supply.', ja: 'マイコンにアナログ出力端子がないときは、DAC0832 などで 8 ビットの数値を 0〜5 V の制御電圧に変え、モータ速度、LED の明るさ、バルブ開度、プログラマブル電源を調整します。', ko: '마이크로컨트롤러에 아날로그 출력 핀이 없을 때 DAC0832 같은 칩으로 8비트 값을 0~5 V 제어 전압으로 바꿔 모터 속도, LED 밝기, 밸브 개도, 프로그램 가능 전원을 조절합니다.' } },
    { title: { zh: '任意波形与任意波形发生器', en: 'Arbitrary waveform generation', ja: '任意波形発生', ko: '임의 파형 생성' }, text: { zh: '把波形样点表存入 ROM/RAM，按顺序读出送 DAC，即可产生任意形状的模拟波形；提高采样率和位数能降低阶梯感与量化噪声。', en: 'Store waveform samples in ROM/RAM and stream them through a DAC to synthesize any analog shape; higher sample rate and bit depth reduce staircase steps and quantization noise.', ja: '波形のサンプル表を ROM/RAM に格納し、順に読み出して DAC へ送れば任意形状のアナログ波形を作れます。サンプルレートとビット数を上げると階段感と量子化雑音が減ります。', ko: '파형 샘플 표를 ROM/RAM에 저장하고 순서대로 읽어 DAC로 보내면 원하는 모양의 아날로그 파형을 만들 수 있습니다. 샘플링 속도와 비트 수를 높이면 계단 느낌과 양자화 잡음이 줄어듭니다.' } },
    { title: { zh: '数字程控增益与调制（乘法型 DAC）', en: 'Digitally programmed gain and modulation (multiplying DAC)', ja: 'ディジタル制御利得と変調（乗算型 DAC）', ko: '디지털 제어 이득과 변조(곱셈형 DAC)' }, text: { zh: '把模拟信号接到乘法型 DAC 的 $V_{REF}$ 端，输出就是该信号乘以数字码对应的系数，可用于数控衰减器、幅度调制和自动增益控制。', en: 'Feed an analog signal into a multiplying DAC’s $V_{REF}$ pin and the output is that signal scaled by the code, which serves digitally controlled attenuators, amplitude modulation, and automatic gain control.', ja: 'アナログ信号を乗算型 DAC の $V_{REF}$ 端子へ入れれば、出力はその信号にコードの係数を掛けたものになり、ディジタル制御減衰器、振幅変調、自動利得制御に使えます。', ko: '아날로그 신호를 곱셈형 DAC의 $V_{REF}$ 단자에 넣으면 출력은 그 신호에 코드 계수를 곱한 값이 되어 디지털 제어 감쇠기, 진폭 변조, 자동 이득 제어에 쓰입니다.' } },
  ],
  pitfalls: [
    { title: { zh: '以为满量程输出等于 VREF', en: 'Assuming full-scale output equals VREF', ja: 'フルスケール出力が VREF に等しいと思う', ko: '풀스케일 출력이 VREF와 같다고 생각한다' }, text: { zh: '最大码只是全 1（$2^n - 1$），所以最大输出为 $\\frac{2^n - 1}{2^n}V_{REF}$，永远比 $V_{REF}$ 小一个 LSB；判断题“最大输出可达到 VREF”是错的。', en: 'The largest code is all ones ($2^n - 1$), so the maximum output is $\\frac{2^n - 1}{2^n}V_{REF}$, always one LSB short of $V_{REF}$; the true/false claim that it reaches VREF is false.', ja: '最大コードは全 1（$2^n - 1$）なので最大出力は $\\frac{2^n - 1}{2^n}V_{REF}$ で、必ず $V_{REF}$ より 1 LSB 小さいです。「VREF に達する」という正誤問題は誤りです。', ko: '최대 코드는 모두 1($2^n - 1$)이므로 최대 출력은 $\\frac{2^n - 1}{2^n}V_{REF}$이며 항상 $V_{REF}$보다 1 LSB 작습니다. “VREF에 도달한다”는 참/거짓 문제는 거짓입니다.' } },
    { title: { zh: '漏掉反相负号或搞错 VREF 极性', en: 'Dropping the inverting sign or VREF polarity', ja: '反転のマイナス符号や VREF の極性を落とす', ko: '반전 부호나 VREF 극성을 빠뜨린다' }, text: { zh: '反相运放使 $v_o$ 与 $V_{REF}$ 反号；求大小时取绝对值，求电压值时按公式保留负号，除非 $V_{REF}$ 取负或再加反相级。', en: 'The inverting op-amp flips the sign of $v_o$ relative to $V_{REF}$; take magnitude when asked for size, keep the minus sign for the signed voltage unless $V_{REF}$ is negative or another inverter follows.', ja: '反転オペアンプより $v_o$ は $V_{REF}$ と逆符号になります。大きさを問われたら絶対値を、電圧値を問われたら $V_{REF}$ が負かもう一段反転しない限りマイナスを残します。', ko: '반전 연산증폭기 때문에 $v_o$는 $V_{REF}$와 부호가 반대입니다. 크기를 물으면 절댓값을, 전압값을 물으면 $V_{REF}$가 음수이거나 반전단이 더 없는 한 음수 부호를 유지합니다.' } },
    { title: { zh: '二进制转十进制时数错位', en: 'Misplacing bit weights when converting the code', ja: 'コードを十進数に直すとき桁の重みを間違える', ko: '코드를 십진수로 바꿀 때 자릿값을 잘못 센다' }, text: { zh: '8 位码 MSB 权重是 $2^7 = 128$，不是 $2^8$；01001111 为 $64+8+4+2+1=79$。算完用全 1 码 $255$ 和“最大输出 $= V_{REF} - 1$ LSB”复核。', en: 'For an 8-bit code the MSB weight is $2^7 = 128$, not $2^8$; 01001111 is $64+8+4+2+1=79$. Check your result against all ones = 255 and “full scale $= V_{REF} - 1$ LSB”.', ja: '8 ビットコードの MSB の重みは $2^8$ ではなく $2^7 = 128$ です。01001111 は $64+8+4+2+1=79$。全 1 コード 255 と「最大出力 $= V_{REF} - 1$ LSB」で検算しましょう。', ko: '8비트 코드의 MSB 가중치는 $2^8$이 아니라 $2^7 = 128$입니다. 01001111은 $64+8+4+2+1=79$입니다. 모두 1인 코드 255와 “최대 출력 $= V_{REF} - 1$ LSB”로 검산하세요.' } },
    { title: { zh: '把分辨率当精度，或忘记建立时间与输出缓冲', en: 'Confusing resolution with accuracy, or forgetting settling time and buffering', ja: '分解能と精度を混同し、セトリング時間や出力バッファを忘れる', ko: '분해능과 정확도를 혼동하거나 정착 시간과 출력 버퍼를 잊는다' }, text: { zh: 'n 位只决定最小步进，INL/DNL 才决定实际误差；DAC0832 输出的是电流，必须外接运放和足够的建立时间，否则波形会削顶或失真。', en: 'n bits only set the step size; INL/DNL determine real accuracy. The DAC0832 outputs current, so it needs an external op-amp and enough settling time, or the waveform clips and distorts.', ja: 'n ビットが決めるのは段差だけで、実際の誤差は INL/DNL で決まります。DAC0832 の出力は電流なので外付けオペアンプと十分なセトリング時間が必要で、なければ波形が頭打ちや歪みを起こします。', ko: 'n비트는 한 칸 크기만 정하고 실제 오차는 INL/DNL이 결정합니다. DAC0832 출력은 전류이므로 외부 연산증폭기와 충분한 정착 시간이 필요하며, 없으면 파형이 잘리거나 왜곡됩니다.' } },
  ],
  examTips: {
    zh: [
      'R-2R 只两种阻值；虚地使各 2R 支路电流独立叠加；输出 $v_o = -\\frac{V_{REF}R_f}{2^n R}N$，取 $R_f = R$ 时 $1\\text{ LSB} = V_{REF}/2^n$。',
      '满量程 $= \\frac{2^n - 1}{2^n}V_{REF} < V_{REF}$；最大码 $2^n - 1$，永远差 1 LSB，相关判断题判错。',
      '8 位 0.02 V/LSB：01001111 = 79 → 1.58 V；满量程 255 × 0.02 = 5.10 V，对应 $V_{REF} = 5.12$ V。',
      'DAC0832：8 位、电流输出、双缓冲、需外接运放；建立时间是输入跳变到输出稳定的时间，受运放压摆率限制。',
    ],
    en: [
      'R-2R uses only two resistance values; virtual ground lets the 2R branch currents add independently; $v_o = -\\frac{V_{REF}R_f}{2^n R}N$, and with $R_f = R$, $1\\text{ LSB} = V_{REF}/2^n$.',
      'Full scale $= \\frac{2^n - 1}{2^n}V_{REF} < V_{REF}$; the largest code is $2^n - 1$ and always falls one LSB short — mark such true/false claims false.',
      '8-bit, 0.02 V/LSB: 01001111 = 79 → 1.58 V; full scale 255 × 0.02 = 5.10 V, corresponding to $V_{REF} = 5.12$ V.',
      'DAC0832: 8-bit, current output, double buffering, external op-amp required; settling time is the delay from a code change to a settled output and is limited by op-amp slew rate.',
    ],
    ja: [
      'R-2R は 2 種類の抵抗のみ。仮想接地で各 2R 枝の電流が独立に重なり、$v_o = -\\frac{V_{REF}R_f}{2^n R}N$、$R_f = R$ なら $1\\text{ LSB} = V_{REF}/2^n$。',
      'フルスケール $= \\frac{2^n - 1}{2^n}V_{REF} < V_{REF}$。最大コードは $2^n - 1$ で必ず 1 LSB 足りず、関連する正誤問題は誤りです。',
      '8 ビット・0.02 V/LSB：01001111 = 79 → 1.58 V、フルスケール 255 × 0.02 = 5.10 V、$V_{REF} = 5.12$ V に相当。',
      'DAC0832：8 ビット、電流出力、ダブルバッファ、外付けオペアンプ必須。セトリング時間はコード変化から出力安定までの時間で、オペアンプのスルーレートに制限されます。',
    ],
    ko: [
      'R-2R은 저항 두 종류만 사용합니다. 가상 접지로 각 2R 가지 전류가 독립적으로 더해지며 $v_o = -\\frac{V_{REF}R_f}{2^n R}N$, $R_f = R$이면 $1\\text{ LSB} = V_{REF}/2^n$입니다.',
      '풀스케일 $= \\frac{2^n - 1}{2^n}V_{REF} < V_{REF}$입니다. 최대 코드는 $2^n - 1$이고 항상 1 LSB 부족하므로 관련 참/거짓 문장은 거짓입니다.',
      '8비트·0.02 V/LSB: 01001111 = 79 → 1.58 V, 풀스케일 255 × 0.02 = 5.10 V, $V_{REF} = 5.12$ V에 해당합니다.',
      'DAC0832: 8비트, 전류 출력, 이중 버퍼, 외부 연산증폭기 필요. 정착 시간은 코드 변화에서 출력 안정까지 걸리는 시간이며 연산증폭기 슬루율에 제한됩니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '一个 8 位 R-2R DAC 取 $R_f = R$、$V_{REF} = 5.12$ V，它的 1 LSB（最小输出增量）是多少？', en: 'For an 8-bit R-2R DAC with $R_f = R$ and $V_{REF} = 5.12$ V, what is 1 LSB (the smallest output step)?', ja: '$R_f = R$、$V_{REF} = 5.12$ V の 8 ビット R-2R DAC で、1 LSB（最小出力増分）はいくら？', ko: '$R_f = R$, $V_{REF} = 5.12$ V인 8비트 R-2R DAC에서 1 LSB(최소 출력 증가분)는 얼마일까요?' },
      options: {
        zh: ['0.01 V', '0.02 V', '0.04 V', '5.12 V'],
        en: ['0.01 V', '0.02 V', '0.04 V', '5.12 V'],
        ja: ['0.01 V', '0.02 V', '0.04 V', '5.12 V'],
        ko: ['0.01 V', '0.02 V', '0.04 V', '5.12 V'],
      },
      answer: 1,
      explain: { zh: '$1\\text{ LSB} = V_{REF}/2^n = 5.12/256 = 0.02$ V。0.04 V 是把位数错当成 $2^7$ 或除以 128；0.01 V 没有依据；5.12 V 是基准电压，8 位满量程只有 $255 \\times 0.02 = 5.10$ V。', en: '$1\\text{ LSB} = V_{REF}/2^n = 5.12/256 = 0.02$ V. 0.04 V would come from dividing by 128 instead of 256; 0.01 V has no basis; 5.12 V is the reference, while 8-bit full scale is only $255 \\times 0.02 = 5.10$ V.', ja: '$1\\text{ LSB} = V_{REF}/2^n = 5.12/256 = 0.02$ V です。0.04 V は 256 ではなく 128 で割った場合の値、0.01 V には根拠がありません。5.12 V は基準電圧で、8 ビットのフルスケールは $255 \\times 0.02 = 5.10$ V にすぎません。', ko: '$1\\text{ LSB} = V_{REF}/2^n = 5.12/256 = 0.02$ V입니다. 0.04 V는 256이 아니라 128로 나눴을 때 나오는 값이고 0.01 V는 근거가 없습니다. 5.12 V는 기준 전압이며 8비트 풀스케일은 $255 \\times 0.02 = 5.10$ V에 불과합니다.' },
    },
    {
      question: { zh: '对 n 位倒 T 形 R-2R DAC（$R_f = R$），全 1 码时输出幅值最大为？', en: 'For an n-bit inverted-T R-2R DAC ($R_f = R$), the maximum output magnitude at the all-ones code is:', ja: 'n ビット逆 T 形 R-2R DAC（$R_f = R$）で、全 1 コードのときの最大出力の大きさは？', ko: 'n비트 역 T형 R-2R DAC($R_f = R$)에서 모두 1인 코드일 때 최대 출력 크기는?' },
      options: {
        zh: ['$V_{REF}$', '$2^n V_{REF}$', '$\\frac{2^n - 1}{2^n}V_{REF}$', '$\\frac{V_{REF}}{2^n - 1}$'],
        en: ['$V_{REF}$', '$2^n V_{REF}$', '$\\frac{2^n - 1}{2^n}V_{REF}$', '$\\frac{V_{REF}}{2^n - 1}$'],
        ja: ['$V_{REF}$', '$2^n V_{REF}$', '$\\frac{2^n - 1}{2^n}V_{REF}$', '$\\frac{V_{REF}}{2^n - 1}$'],
        ko: ['$V_{REF}$', '$2^n V_{REF}$', '$\\frac{2^n - 1}{2^n}V_{REF}$', '$\\frac{V_{REF}}{2^n - 1}$'],
      },
      answer: 2,
      explain: { zh: '全 1 码 $N = 2^n - 1$，代入 $|v_o| = \\frac{V_{REF}}{2^n}N$ 得 $\\frac{2^n - 1}{2^n}V_{REF}$，比 $V_{REF}$ 小一个 LSB。选 $V_{REF}$ 是认为最大码为 $2^n$，这是经典错误；$2^n V_{REF}$ 和 $\\frac{V_{REF}}{2^n - 1}$ 都不符合公式。', en: 'With $N = 2^n - 1$, $|v_o| = \\frac{V_{REF}}{2^n}N = \\frac{2^n - 1}{2^n}V_{REF}$, one LSB below $V_{REF}$. Choosing $V_{REF}$ assumes the top code is $2^n$, the classic mistake; $2^n V_{REF}$ and $\\frac{V_{REF}}{2^n - 1}$ do not fit the formula.', ja: '全 1 コード $N = 2^n - 1$ を $|v_o| = \\frac{V_{REF}}{2^n}N$ に代入すると $\\frac{2^n - 1}{2^n}V_{REF}$ となり、$V_{REF}$ より 1 LSB 小さいです。$V_{REF}$ を選ぶのは最大コードを $2^n$ とする定番の誤りで、$2^n V_{REF}$ と $\\frac{V_{REF}}{2^n - 1}$ はどちらも式に合いません。', ko: '$N = 2^n - 1$을 $|v_o| = \\frac{V_{REF}}{2^n}N$에 넣으면 $\\frac{2^n - 1}{2^n}V_{REF}$로 $V_{REF}$보다 1 LSB 작습니다. $V_{REF}$를 고르는 것은 최대 코드를 $2^n$으로 보는 전형적 실수이며 $2^n V_{REF}$와 $\\frac{V_{REF}}{2^n - 1}$은 공식에 맞지 않습니다.' },
    },
    {
      question: { zh: '倒 T 形 R-2R DAC 相比权电阻网络 DAC，最主要的优点是？', en: 'What is the main advantage of the inverted-T R-2R DAC over a binary-weighted resistor DAC?', ja: '逆 T 形 R-2R DAC が重み抵抗ネットワーク DAC より優れている主な利点は？', ko: '역 T형 R-2R DAC이 가중 저항 네트워크 DAC보다 갖는 가장 큰 장점은?' },
      options: {
        zh: ['只需要 R 和 2R 两种阻值，易于集成和精确匹配', '完全不需要基准电压 $V_{REF}$', '输出能精确达到 $V_{REF}$', '不需要运放或开关'],
        en: ['It needs only two resistance values, R and 2R, which are easy to match on chip', 'It needs no reference voltage $V_{REF}$ at all', 'Its output reaches exactly $V_{REF}$', 'It needs no op-amp or switches'],
        ja: ['R と 2R の 2 種類の抵抗だけで済み、集積化と高精度な整合が容易', '基準電圧 $V_{REF}$ がまったく不要', '出力がちょうど $V_{REF}$ に達する', 'オペアンプもスイッチも不要'],
        ko: ['R과 2R 두 가지 저항값만 필요해 집적과 정밀 정합이 쉽다', '기준 전압 $V_{REF}$가 전혀 필요 없다', '출력이 정확히 $V_{REF}$에 도달한다', '연산증폭기나 스위치가 필요 없다'],
      },
      answer: 0,
      explain: { zh: 'R-2R 只需 R、2R 两种阻值，芯片上好匹配，这是它成为集成 DAC 主流的原因。它仍需要 $V_{REF}$、运放和开关，且最大输出为 $\\frac{2^n - 1}{2^n}V_{REF}$，达不到 $V_{REF}$，其余选项全错。', en: 'R-2R needs only R and 2R, which match well on silicon, making it the mainstream integrated DAC structure. It still needs $V_{REF}$, an op-amp, and switches, and its maximum output is $\\frac{2^n - 1}{2^n}V_{REF}$, not $V_{REF}$, so the other options are all wrong.', ja: 'R-2R は R と 2R の 2 種類だけで済み、シリコン上で整合しやすいため集積 DAC の主流です。$V_{REF}$、オペアンプ、スイッチは依然必要で、最大出力は $\\frac{2^n - 1}{2^n}V_{REF}$ で $V_{REF}$ には達しないので、他の選択肢はすべて誤りです。', ko: 'R-2R은 R과 2R 두 가지만 필요해 실리콘 위에서 정합이 잘 되어 집적 DAC의 주류가 되었습니다. 여전히 $V_{REF}$, 연산증폭기, 스위치가 필요하고 최대 출력은 $\\frac{2^n - 1}{2^n}V_{REF}$로 $V_{REF}$에 닿지 않으므로 나머지 선택지는 모두 틀립니다.' },
    },
  ],
  related: ['opamp', 'counter-74ls160', 'adc', 'memory'],
  lab: { engine: 'dac' },
  model3d: { kind: 'dip', label: 'DAC0832', pins: 16, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第10章 模数与数模转换器（D/A 转换器）',
    '核心讲义 · 数电 六、半导体存储器与 A/D、D/A 转换（6.2 D/A 转换器）',
    '历年真题 · 2018–2019 填空题：8 位 DAC 最小增量 0.02 V，代码 01001111 输出 1.58 V',
  ],
};

export default dac;
