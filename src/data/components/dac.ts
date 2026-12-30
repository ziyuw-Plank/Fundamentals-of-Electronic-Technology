import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'dac',
  course: 'digital',
  category: 'mixed',
  chapter: 'digital-10',
  order: 43,
  level: 'core',
  name: { zh: '数模转换器（DAC）', en: 'Digital-to-Analog Converter (DAC)', ja: 'ディジタル-アナログ変換器（DAC）', ko: '디지털-아날로그 변환기(DAC)' },
  alias: { zh: 'D/A 转换器 / DAC / 数模转换芯片', en: 'D/A converter / DAC / R-2R ladder DAC', ja: 'D/A コンバータ / DAC / R-2R はしご形 DAC', ko: 'D/A 변환기 / DAC / R-2R 래더 DAC' },
  symbol: 'dac',
  tagline: {
    zh: '把 n 位 0/1 代码按位权“称”成一份成正比的模拟电压。',
    en: 'Weighs an n-bit 0/1 code by binary place value and pours out a proportional analog voltage.',
    ja: 'n ビットの 0/1 符号を 2 進の重みで「計量」し、比例したアナログ電圧に変える回路です。',
    ko: 'n비트 0/1 코드를 2진 자릿값으로 ‘저울질’해 비례하는 아날로그 전압으로 바꿉니다.',
  },
  analogy: {
    zh: '想象有一排流量成倍递增的水龙头：最低位放出 1 份水，下一位 2 份，再下一位 4 份……最高位放出 $2^{n-1}$ 份。每一位数字是 1 就拧开对应的龙头，是 0 就关掉；所有水流汇进同一个水槽，槽里的水量正好与二进制数 $N$ 成正比。R-2R 网络聪明的地方在于，它不需要制造 1、2、4、8……各种流量的龙头，只用两种粗细的管道，靠节点逐级对半分流，就得到同样的二进制权重。',
    en: 'Imagine a row of taps whose flows double from one to the next: the least significant bit pours 1 unit, the next pours 2, then 4, and so on up to $2^{n-1}$ units for the most significant bit. Each bit that equals 1 opens its tap and each 0 closes it; all the streams meet in one basin, whose contents are exactly proportional to the binary number $N$. The clever part of an R-2R ladder is that it needs no taps of 1, 2, 4, 8 … units: only two pipe sizes, with each node splitting the flow in half again and again, produce the very same binary weights.',
    ja: '流量が 2 倍ずつ増える蛇口が並んでいると想像してください。最下位ビットは 1 単位、次のビットは 2 単位、その次は 4 単位……最上位ビットは $2^{n-1}$ 単位を出します。ビットが 1 なら対応する蛇口を開き、0 なら閉じます。すべての水流は 1 つの水槽に集まり、その水量は 2 進数 $N$ にちょうど比例します。R-2R はしご形の賢いところは、1、2、4、8……という流量の蛇口を作らなくても、2 種類の太さの配管だけで各節点が流れを半分ずつに分け、同じ 2 進の重みを作り出せることです。',
    ko: '흐르는 양이 두 배씩 커지는 수도꼭지가 줄지어 있다고 상상해 보세요. 최하위 비트는 1단위, 다음 비트는 2단위, 그다음은 4단위…… 최상위 비트는 $2^{n-1}$단위를 흘려보냅니다. 비트가 1이면 해당 수도꼭지를 열고 0이면 잠급니다. 모든 물줄기는 하나의 물통에 모이고, 그 양은 2진수 $N$에 정확히 비례합니다. R-2R 래더의 영리한 점은 1, 2, 4, 8…… 단위의 수도꼭지를 만들 필요 없이 두 가지 굵기의 관만으로 각 마디가 흐름을 반씩 나누어 똑같은 2진 가중치를 만들어 낸다는 것입니다.',
  },
  overview: {
    zh: '数模转换器（DAC）把 n 位二进制数字量 $D=d_{n-1}\\cdots d_1d_0$（数值 $N=\\sum d_i2^i$）转换成与其数值成正比的模拟电压或电流，是数字系统连接模拟世界的出口。它存在的理由是：计算机、单片机算出来的是数字，而扬声器、电机、显示屏亮度和很多执行器需要连续可调的电压或电流。最常见的实现是倒 T 形 R-2R 电阻网络加反相求和运放：运放的反相端是虚地，各 2R 支路电流按 $V_{REF}/2R, V_{REF}/4R, \\dots$ 逐位减半，独立叠加后经 $R_f$ 变成电压 $v_o = -\\frac{V_{REF}R_f}{2^nR}N$；集成芯片 DAC0832 就是 8 位 R-2R 乘法型 DAC，需要外接运放把电流变成电压。关键提醒：n 位 DAC 只有 $2^n$ 个输出台阶，分辨率 $1\\ \\text{LSB}=\\frac{V_{REF}}{2^n}$（取 $R_f=R$），最大输出 $(2^n-1)V_{REF}/2^n$ 永远比基准 $V_{REF}$ 小一个 LSB，不能达到 $V_{REF}$；电路输出为负（反相运放），且建立时间、INL/DNL 等非理想因素会限制实际精度。',
    en: 'A digital-to-analog converter (DAC) turns an n-bit binary code $D=d_{n-1}\\cdots d_1d_0$, with value $N=\\sum d_i2^i$, into an analog voltage or current proportional to N — the exit door through which digital systems reach the analog world. It exists because computers and microcontrollers compute in numbers, while loudspeakers, motors, display brightness and many actuators need continuously adjustable voltage or current. The classic implementation is the inverted R-2R ladder feeding an inverting summing op-amp: the op-amp holds its inverting input at virtual ground, the 2R branches contribute binary-weighted currents $V_{REF}/2R, V_{REF}/4R, \\dots$, and the op-amp sums them through $R_f$ into $v_o = -\\frac{V_{REF}R_f}{2^nR}N$. The DAC0832 is an 8-bit R-2R multiplying DAC of exactly this kind and needs an external op-amp to convert its output current to voltage. Key caveats: an n-bit DAC has only $2^n$ output steps, its resolution is $1\\ \\text{LSB}=\\frac{V_{REF}}{2^n}$ (for $R_f=R$), the maximum output $(2^n-1)V_{REF}/2^n$ always falls one LSB short of $V_{REF}$, the inverting configuration gives a negative output, and real-world settling time plus INL/DNL errors limit accuracy.',
    ja: 'ディジタル-アナログ変換器（DAC）は、n ビットの 2 進符号 $D=d_{n-1}\\cdots d_1d_0$（値 $N=\\sum d_i2^i$）を、その値に比例したアナログ電圧または電流に変換します。ディジタルシステムがアナログの世界へ出ていくための出口です。コンピュータやマイコンは数字で計算しますが、スピーカ、モータ、表示の明るさ、多くのアクチュエータは連続的に調整できる電圧や電流を必要とするからです。代表的な実装は、倒 T 形 R-2R 抵抗網と反転加算オペアンプの組み合わせです。オペアンプの反転入力は仮想接地になるため、各 2R 枝の電流は $V_{REF}/2R, V_{REF}/4R, \\dots$ と 2 進の重みで減り、重ね合わされて $R_f$ を通り $v_o = -\\frac{V_{REF}R_f}{2^nR}N$ になります。集積回路 DAC0832 はまさにこの方式の 8 ビット R-2R 乗算型 DAC で、電流を電圧に変える外付けオペアンプが必要です。注意点として、n ビット DAC の出力段数は $2^n$ 段だけであり、分解能は $1\\ \\text{LSB}=\\frac{V_{REF}}{2^n}$（$R_f=R$ のとき）、最大出力 $(2^n-1)V_{REF}/2^n$ は基準 $V_{REF}$ より常に 1 LSB 小さく、$V_{REF}$ には届きません。また反転構成なので出力は負になり、実際には整定時間や INL/DNL などの非理想性が精度を制限します。',
    ko: '디지털-아날로그 변환기(DAC)는 n비트 2진 코드 $D=d_{n-1}\\cdots d_1d_0$(값 $N=\\sum d_i2^i$)를 N에 비례하는 아날로그 전압이나 전류로 바꾸는 소자입니다. 디지털 시스템이 아날로그 세계로 나가는 출구인 셈입니다. 컴퓨터와 마이크로컨트롤러는 숫자로 계산하지만 스피커, 모터, 화면 밝기, 많은 액추에이터는 연속적으로 조절되는 전압이나 전류를 필요로 하기 때문입니다. 대표적인 구현은 반전 T형 R-2R 저항망과 반전 합산 연산증폭기의 조합입니다. 연산증폭기의 반전 입력이 가상 접지이므로 각 2R 가지의 전류는 $V_{REF}/2R, V_{REF}/4R, \\dots$처럼 2진 가중치로 줄어들고, 이들이 더해져 $R_f$를 지나 $v_o = -\\frac{V_{REF}R_f}{2^nR}N$이 됩니다. 집적회로 DAC0832는 바로 이런 방식의 8비트 R-2R 곱셈형 DAC이며, 전류를 전압으로 바꿔 줄 외부 연산증폭기가 필요합니다. 주의할 점은 n비트 DAC의 출력 계단은 $2^n$개뿐이고 분해능은 $1\\ \\text{LSB}=\\frac{V_{REF}}{2^n}$($R_f=R$일 때)이며, 최대 출력 $(2^n-1)V_{REF}/2^n$은 기준 $V_{REF}$보다 항상 1 LSB 작아 $V_{REF}$에 닿지 못한다는 것입니다. 또 반전 구성이라 출력이 음수이고, 실제로는 정착 시간과 INL/DNL 같은 비이상성이 정밀도를 제한합니다.',
  },
  principle: [
    {
      title: { zh: '① 基本思想：按位权变成模拟量，再相加', en: '① The core idea: turn each bit into its weight, then sum', ja: '① 基本思想：各ビットを重みに応じた量に変えて足し合わせる', ko: '① 기본 사상: 각 비트를 자릿값에 비례하는 양으로 바꿔 더하기' },
      text: {
        zh: '计算机和单片机输出的是 n 位二进制数字量 $D=d_{n-1}\\cdots d_1d_0$，其数值为 $N=\\sum_{i=0}^{n-1}d_i2^i$；而扬声器、电机、调光电路需要连续可调的模拟电压或电流，DAC 就是两者之间的桥梁。它的基本思想非常朴素：二进制数每一位都有自己的“权重” $2^i$，把每一位是 1 还是 0 变成一份与权重成正比的模拟量，再把所有位的贡献相加，就得到与 $N$ 成正比的输出，即 $v_O=K\\cdot N$（在反相求和电路里常带负号）。例如 5 位代码 11001₂ = 16+8+1 = 25，权重 16、8、1 的三位为 1，输出就是单位量的 25 倍。DAC 的典型结构包括数字寄存器（锁存器）、模拟电子开关、电阻网络（或权电流源）和求和运算放大器四部分。',
        en: 'Computers and microcontrollers output an n-bit binary code $D=d_{n-1}\\cdots d_1d_0$ with value $N=\\sum_{i=0}^{n-1}d_i2^i$, while loudspeakers, motors and dimming circuits need continuously adjustable analog voltage or current — the DAC is the bridge between the two. The core idea is simple: every bit position has a weight $2^i$, so turn each bit’s 1 or 0 into an analog quantity proportional to that weight and add all contributions to get an output proportional to $N$, namely $v_O=K\\cdot N$ (usually negative in an inverting summing circuit). For example, the 5-bit code 11001₂ = 16+8+1 = 25 has bits of weight 16, 8 and 1 set, so the output is 25 unit steps. A DAC typically consists of four blocks: a digital register (latch), analog switches, a resistor network (or weighted current sources), and a summing op-amp.',
        ja: 'コンピュータやマイコンが出力するのは n ビットの 2 進符号 $D=d_{n-1}\\cdots d_1d_0$（値 $N=\\sum_{i=0}^{n-1}d_i2^i$）ですが、スピーカやモータ、調光回路は連続的に調整できるアナログ電圧や電流を必要とします。DAC はその間を橋渡しする存在です。基本思想は単純で、2 進数の各桁には重み $2^i$ があるので、各ビットの 1 か 0 をその重みに比例したアナログ量に変え、すべての寄与を足し合わせれば $N$ に比例した出力 $v_O=K\\cdot N$ が得られます（反転加算回路では通常マイナス符号が付きます）。たとえば 5 ビット符号 11001₂ = 16+8+1 = 25 では、重み 16、8、1 のビットが 1 なので、出力は単位量の 25 倍です。DAC の典型的な構成は、ディジタルレジスタ（ラッチ）、アナログ電子スイッチ、抵抗網（または重み付き電流源）、加算オペアンプの 4 部分です。',
        ko: '컴퓨터와 마이크로컨트롤러는 n비트 2진 코드 $D=d_{n-1}\\cdots d_1d_0$(값 $N=\\sum_{i=0}^{n-1}d_i2^i$)를 내보내지만, 스피커·모터·조광 회로는 연속적으로 조절되는 아날로그 전압이나 전류를 필요로 합니다. DAC는 둘 사이를 잇는 다리입니다. 기본 사상은 단순합니다. 2진수의 각 자리에는 가중치 $2^i$가 있으므로, 각 비트의 1 또는 0을 그 가중치에 비례하는 아날로그 양으로 바꾸고 모든 기여를 더하면 $N$에 비례하는 출력 $v_O=K\\cdot N$을 얻습니다(반전 합산 회로에서는 보통 음의 부호가 붙습니다). 예를 들어 5비트 코드 11001₂ = 16+8+1 = 25에서는 가중치 16, 8, 1인 비트가 1이므로 출력은 단위량의 25배입니다. DAC의 전형적인 구성은 디지털 레지스터(래치), 아날로그 전자 스위치, 저항망(또는 가중 전류원), 합산 연산증폭기 네 부분입니다.',
      },
    },
    {
      title: { zh: '② 权电阻网络 vs R-2R 梯形网络：为什么只用两种阻值', en: '② Weighted-resistor network vs R-2R ladder: why only two resistances win', ja: '② 重み抵抗網と R-2R はしご形：2 種類の抵抗で済む理由', ko: '② 가중 저항망과 R-2R 래더: 왜 두 가지 저항값으로 충분한가' },
      text: {
        zh: '最直接的做法是权电阻网络：每一位用一个开关控制一条电阻支路，阻值按 $R, 2R, 4R, 8R, \\dots, 2^{n-1}R$ 递增，电流就按 $1, 1/2, 1/4, \\dots$ 递减，再送进反相求和运放。问题是位数一多，最大与最小电阻相差 $2^{n-1}$ 倍：8 位就要 128 倍，12 位要 2048 倍，在集成电路上很难把这么宽范围的电阻都做准、做匹配，而且各支路开关的导通电阻和压降也不相同，会引入误差。倒 T 形 R-2R 网络只用 R 和 2R 两种阻值（比例 2:1，容易精确匹配），从任一节点向右看的等效电阻都是 2R，电流每过一个节点就精确对半分：基准电源提供的总电流为 $I=V_{REF}/R$，最高位支路分到 $V_{REF}/2R$，往下依次是 $V_{REF}/4R$、$V_{REF}/8R$……直到最低位 $V_{REF}/2^nR$。',
        en: 'The most direct approach is the weighted-resistor network: each bit switches a resistor branch whose value grows as $R, 2R, 4R, 8R, \\dots, 2^{n-1}R$, so the branch currents fall as $1, 1/2, 1/4, \\dots$ before entering an inverting summing op-amp. The trouble is that the largest and smallest resistors differ by $2^{n-1}$: 128:1 for 8 bits and 2048:1 for 12 bits, which is very hard to fabricate accurately and match on an IC, and the switch on-resistance and voltage drops of the branches also differ, adding error. The inverted R-2R ladder uses only two resistances, R and 2R (a 2:1 ratio that is easy to match accurately); looking right from any node the equivalent resistance is 2R, so the current splits exactly in half at every node: the reference supplies a total current $I=V_{REF}/R$, the MSB branch receives $V_{REF}/2R$, then $V_{REF}/4R$, $V_{REF}/8R$, and so on down to $V_{REF}/2^nR$ for the LSB.',
        ja: '最も直接的な方法は重み抵抗網です。各ビットが 1 本の抵抗枝をスイッチで切り替え、抵抗値を $R, 2R, 4R, 8R, \\dots, 2^{n-1}R$ と増やせば、電流は $1, 1/2, 1/4, \\dots$ と減り、それを反転加算オペアンプへ送ります。問題は、ビット数が増えると最大と最小の抵抗が $2^{n-1}$ 倍離れることです。8 ビットで 128 倍、12 ビットで 2048 倍になり、これほど広い範囲の抵抗を集積回路上で正確に作って揃えるのは困難です。さらに各枝のスイッチのオン抵抗や電圧降下も異なり誤差になります。倒 T 形 R-2R は R と 2R の 2 種類（2:1 の比で高精度に揃えやすい）しか使いません。どの節点から右を見ても合成抵抗は 2R なので、電流は節点ごとにちょうど半分に分かれます。基準電源が供給する全電流は $I=V_{REF}/R$、最上位枝は $V_{REF}/2R$、以下 $V_{REF}/4R$、$V_{REF}/8R$……最下位枝は $V_{REF}/2^nR$ です。',
        ko: '가장 직접적인 방법은 가중 저항망입니다. 각 비트가 저항 가지 하나를 스위치로 켜고 끄며, 저항값을 $R, 2R, 4R, 8R, \\dots, 2^{n-1}R$로 키우면 가지 전류가 $1, 1/2, 1/4, \\dots$로 줄어 반전 합산 연산증폭기로 들어갑니다. 문제는 비트 수가 늘면 가장 큰 저항과 가장 작은 저항이 $2^{n-1}$배 차이 난다는 점입니다. 8비트면 128배, 12비트면 2048배라서 이렇게 넓은 범위의 저항을 집적회로에서 정확히 만들고 맞추기 어렵습니다. 게다가 가지마다 스위치 온 저항과 전압 강하도 달라 오차가 생깁니다. 반전 T형 R-2R은 R과 2R 두 가지 저항만 씁니다(2:1 비율은 정밀하게 맞추기 쉬움). 어느 마디에서 오른쪽을 봐도 합성 저항이 2R이므로 전류는 마디마다 정확히 반으로 갈라집니다. 기준 전원이 공급하는 전체 전류는 $I=V_{REF}/R$이고, 최상위 가지는 $V_{REF}/2R$, 다음은 $V_{REF}/4R$, $V_{REF}/8R$…… 최하위 가지는 $V_{REF}/2^nR$입니다.',
      },
    },
    {
      title: { zh: '③ 倒 T 形 R-2R 的工作过程与输出公式', en: '③ How the inverted R-2R ladder works and its output formula', ja: '③ 倒 T 形 R-2R の動作と出力式', ko: '③ 반전 T형 R-2R의 동작과 출력 공식' },
      text: {
        zh: 'R-2R 梯形网络接在反相求和运放的虚地端：每只 2R 支路的下端经模拟开关 S_i 要么接真实地（$D_i=0$），要么接运放反相输入端（$D_i=1$，虚地），二者电位都是 0 V。因此不管开关怎么切换，每条 2R 支路两端的电压和电流都不变，电流只在“地”和“虚地”之间改道，不存在节点电容反复充放电的延迟，转换速度很快。流进虚地的总电流为 $i_\\Sigma=\\sum D_i\\frac{V_{REF}}{2^{n-i}R}=\\frac{V_{REF}}{2^nR}\\sum D_i2^i=\\frac{V_{REF}}{2^nR}N$，经反馈电阻 $R_f$ 变成输出电压 $v_O=-i_\\Sigma R_f=-\\frac{V_{REF}R_f}{2^nR}N$。以 4 位（$n=4$）为例：$i_\\Sigma=\\frac{V_{REF}}{16R}(8D_3+4D_2+2D_1+D_0)$，若 $R_f=R$、$V_{REF}=8$ V，输入 1010₂（N=10）时 $v_O=-\\frac{8}{16}\\times 10=-5$ V。',
        en: 'The R-2R ladder feeds the virtual-ground node of an inverting summing op-amp: the bottom of each 2R branch is thrown by analog switch S_i either to real ground ($D_i=0$) or to the op-amp’s inverting input ($D_i=1$, virtual ground), and both destinations sit at 0 V. So no matter how the switches move, the voltage across every 2R branch and its current stay unchanged; current merely steers between ground and virtual ground, with no node capacitance repeatedly charging and discharging, which makes conversion fast. The total current entering the virtual ground is $i_\\Sigma=\\sum D_i\\frac{V_{REF}}{2^{n-i}R}=\\frac{V_{REF}}{2^nR}\\sum D_i2^i=\\frac{V_{REF}}{2^nR}N$, and feedback resistor $R_f$ turns it into $v_O=-i_\\Sigma R_f=-\\frac{V_{REF}R_f}{2^nR}N$. For a 4-bit DAC ($n=4$): $i_\\Sigma=\\frac{V_{REF}}{16R}(8D_3+4D_2+2D_1+D_0)$; with $R_f=R$, $V_{REF}=8$ V and input 1010₂ (N=10), $v_O=-\\frac{8}{16}\\times 10=-5$ V.',
        ja: 'R-2R はしご形抵抗網は反転加算オペアンプの仮想接地端に接続します。各 2R 枝の下端はアナログスイッチ S_i によって、実際のグランド（$D_i=0$）かオペアンプの反転入力（$D_i=1$、仮想接地）のどちらかにつながれ、どちらも電位は 0 V です。したがってスイッチをどう切り替えても各 2R 枝の両端電圧と電流は変わらず、電流がグランドと仮想接地の間で向きを変えるだけになります。節点容量の充放電の遅れがないので変換は高速です。仮想接地へ流れ込む全電流は $i_\\Sigma=\\sum D_i\\frac{V_{REF}}{2^{n-i}R}=\\frac{V_{REF}}{2^nR}\\sum D_i2^i=\\frac{V_{REF}}{2^nR}N$ で、帰還抵抗 $R_f$ により $v_O=-i_\\Sigma R_f=-\\frac{V_{REF}R_f}{2^nR}N$ になります。4 ビット（$n=4$）なら $i_\\Sigma=\\frac{V_{REF}}{16R}(8D_3+4D_2+2D_1+D_0)$ です。$R_f=R$、$V_{REF}=8$ V、入力 1010₂（N=10）のとき $v_O=-\\frac{8}{16}\\times 10=-5$ V となります。',
        ko: 'R-2R 래더는 반전 합산 연산증폭기의 가상 접지 노드에 연결됩니다. 각 2R 가지의 아래 끝은 아날로그 스위치 S_i에 의해 실제 접지($D_i=0$) 또는 연산증폭기 반전 입력($D_i=1$, 가상 접지)에 연결되며, 두 곳 모두 전위가 0 V입니다. 따라서 스위치를 어떻게 바꿔도 각 2R 가지의 양단 전압과 전류는 변하지 않고, 전류가 접지와 가상 접지 사이에서 방향만 바뀝니다. 노드 커패시턴스를 반복해서 충방전하는 지연이 없으므로 변환이 빠릅니다. 가상 접지로 흘러드는 전체 전류는 $i_\\Sigma=\\sum D_i\\frac{V_{REF}}{2^{n-i}R}=\\frac{V_{REF}}{2^nR}\\sum D_i2^i=\\frac{V_{REF}}{2^nR}N$이고, 귀환 저항 $R_f$가 이를 $v_O=-i_\\Sigma R_f=-\\frac{V_{REF}R_f}{2^nR}N$으로 바꿉니다. 4비트($n=4$)이면 $i_\\Sigma=\\frac{V_{REF}}{16R}(8D_3+4D_2+2D_1+D_0)$이고, $R_f=R$, $V_{REF}=8$ V, 입력 1010₂(N=10)일 때 $v_O=-\\frac{8}{16}\\times 10=-5$ V입니다.',
      },
    },
    {
      title: { zh: '④ 分辨率、满量程与典型计算', en: '④ Resolution, full scale and a worked example', ja: '④ 分解能・フルスケールと計算例', ko: '④ 분해능, 풀스케일, 계산 예제' },
      text: {
        zh: 'n 位 DAC 只有 $2^n$ 个输入码，输出也就只有 $2^n$ 个台阶。取 $R_f=R$ 时，最小输出电压增量（1 LSB）为 $\\frac{V_{REF}}{2^n}$，满量程输出（全 1 码 $N=2^n-1$）为 $\\frac{2^n-1}{2^n}V_{REF}$，永远比基准 $V_{REF}$ 小一个 LSB，所以“最大输出电压可达到 $V_{REF}$”是错误判断。典型算例：8 位 DAC 的 1 LSB 为 0.02 V，输入代码 0100 1111₂，先转十进制 $N=64+8+4+2+1=79$，输出大小 $V_O=79\\times 0.02=1.58$ V（反相输出时极性为负）；全 1 码 1111 1111₂=255，最大输出 $255\\times0.02=5.10$ V，比 $256\\times0.02=5.12$ V 的基准小一个 LSB。',
        en: 'An n-bit DAC has only $2^n$ input codes, hence only $2^n$ output steps. With $R_f=R$, the smallest output increment (1 LSB) is $\\frac{V_{REF}}{2^n}$ and full scale (all ones, $N=2^n-1$) is $\\frac{2^n-1}{2^n}V_{REF}$, always one LSB below $V_{REF}$ — so “the maximum output reaches $V_{REF}$” is a false statement. Worked example: an 8-bit DAC has 1 LSB = 0.02 V and receives code 0100 1111₂. Converting first, $N=64+8+4+2+1=79$, so the output magnitude is $V_O=79\\times 0.02=1.58$ V (negative in an inverting configuration); the all-ones code 1111 1111₂ = 255 gives $255\\times0.02=5.10$ V, one LSB below the $256\\times0.02=5.12$ V reference.',
        ja: 'n ビット DAC の入力符号は $2^n$ 通りしかないので、出力も $2^n$ 段しかありません。$R_f=R$ のとき最小出力増分（1 LSB）は $\\frac{V_{REF}}{2^n}$、フルスケール出力（全 1 符号 $N=2^n-1$）は $\\frac{2^n-1}{2^n}V_{REF}$ で、基準 $V_{REF}$ より常に 1 LSB 小さいのです。「最大出力は $V_{REF}$ に達する」は誤りです。計算例：8 ビット DAC の 1 LSB が 0.02 V で、入力符号が 0100 1111₂ のとき、まず 10 進へ直すと $N=64+8+4+2+1=79$、出力の大きさは $V_O=79\\times 0.02=1.58$ V です（反転出力では極性が負）。全 1 符号 1111 1111₂ = 255 では最大出力 $255\\times0.02=5.10$ V となり、$256\\times0.02=5.12$ V の基準より 1 LSB 小さいです。',
        ko: 'n비트 DAC의 입력 코드는 $2^n$개뿐이므로 출력도 $2^n$단계뿐입니다. $R_f=R$일 때 최소 출력 증분(1 LSB)은 $\\frac{V_{REF}}{2^n}$이고, 풀스케일 출력(모두 1인 코드 $N=2^n-1$)은 $\\frac{2^n-1}{2^n}V_{REF}$로 기준 $V_{REF}$보다 항상 1 LSB 작습니다. 따라서 “최대 출력이 $V_{REF}$에 도달한다”는 틀린 판단입니다. 대표 예제: 8비트 DAC의 1 LSB가 0.02 V이고 입력 코드가 0100 1111₂이면, 먼저 10진수로 바꿔 $N=64+8+4+2+1=79$, 출력 크기는 $V_O=79\\times 0.02=1.58$ V입니다(반전 출력이면 극성은 음). 모두 1인 코드 1111 1111₂ = 255에서는 최대 출력이 $255\\times0.02=5.10$ V로 $256\\times0.02=5.12$ V인 기준보다 1 LSB 작습니다.',
      },
    },
    {
      title: { zh: '⑤ 主要指标与集成 DAC0832', en: '⑤ Key specifications and the integrated DAC0832', ja: '⑤ 主な指標と集積 DAC0832', ko: '⑤ 주요 지표와 집적 DAC0832' },
      text: {
        zh: '衡量 DAC 的指标主要有：分辨率（位数 n 或台阶数 $2^n$，位数越多越精细）、转换误差（实际输出与理论值的最大偏差，包括比例系数误差、失调误差和非线性误差；工程上常用 INL/DNL 以 LSB 为单位描述积分/微分非线性）、建立时间（输入码跳变到输出稳定在允许误差内所需时间，受运放压摆率和输出电容影响，高速 DAC 可达 ns 级，DAC0832 约 1 µs）以及单调性。DAC0832 是典型的 8 位 CMOS 倒 T 形 R-2R“乘法型” DAC：20 引脚 DIP，单电源 +5 V～+15 V，内部有输入寄存器和 DAC 寄存器两级锁存（由 ILE、CS′、WR1′、WR2′、XFER′ 控制），可以方便地挂到 8 位微处理器数据总线上实现双缓冲同步更新；它输出的是电流（IOUT1、IOUT2），必须外接运放和反馈电阻才能得到电压，芯片内部也引出了反馈电阻引脚 Rfb 供直接使用。所谓乘法型，是指基准 $V_{REF}$ 可以是随时间变化的模拟信号，输出与数字码和 $V_{REF}$ 的乘积成正比，因而能做可编程增益放大和调制。',
        en: 'The main DAC specifications are resolution (bit count n or number of steps $2^n$ — more bits means finer steps), conversion error (maximum deviation from the ideal output, made up of gain error, offset error and nonlinearity error; in practice INL and DNL describe integral and differential nonlinearity in LSBs), settling time (time from an input code change until the output settles within tolerance, limited by op-amp slew rate and output capacitance; high-speed DACs reach nanoseconds, the DAC0832 about 1 µs) and monotonicity. The DAC0832 is a classic 8-bit CMOS inverted R-2R multiplying DAC: 20-pin DIP, single supply +5 V to +15 V, with two latches inside — an input register and a DAC register controlled by ILE, CS′, WR1′, WR2′ and XFER′ — so it drops easily onto an 8-bit microprocessor data bus for double-buffered synchronous updates. Its output is a current (IOUT1, IOUT2), so an external op-amp and feedback resistor are needed to obtain a voltage; the chip also brings out an internal feedback resistor pin Rfb. Multiplying means $V_{REF}$ may be a time-varying analog signal, making the output proportional to the product of the digital code and $V_{REF}$ — useful for programmable gain and modulation.',
        ja: 'DAC の主な指標は、分解能（ビット数 n または段数 $2^n$。ビット数が多いほど細かい）、変換誤差（理想出力からの最大偏差。比例係数誤差、オフセット誤差、非線形誤差からなり、実務では INL／DNL を LSB 単位で用いる）、整定時間（入力符号の変化から出力が許容誤差内に落ち着くまでの時間。オペアンプのスルーレートや出力容量に左右され、高速 DAC では ns 級、DAC0832 では約 1 µs）、単調性などです。DAC0832 は代表的な 8 ビット CMOS 倒 T 形 R-2R「乗算型」DAC です。20 ピン DIP、単電源 +5 V〜+15 V で、内部にILE、CS′、WR1′、WR2′、XFER′ で制御される入力レジスタと DAC レジスタの 2 段ラッチを持ち、8 ビットマイコンのデータバスに直結してダブルバッファ同期更新ができます。出力は電流（IOUT1、IOUT2）なので、電圧にするには外付けオペアンプと帰還抵抗が必要で、内部帰還抵抗端子 Rfb も引き出されています。乗算型とは、基準 $V_{REF}$ に時間変化するアナログ信号を入れられ、出力がディジタル符号と $V_{REF}$ の積に比例することを意味し、プログラマブル利得や変調に使えます。',
        ko: 'DAC의 주요 지표는 분해능(비트 수 n 또는 계단 수 $2^n$, 비트가 많을수록 세밀함), 변환 오차(이상 출력과의 최대 편차로 비례 계수 오차, 오프셋 오차, 비선형 오차로 구성되며 실무에서는 INL/DNL을 LSB 단위로 씀), 정착 시간(입력 코드가 변한 뒤 출력이 허용 오차 안에 안정될 때까지의 시간으로 연산증폭기 슬루율과 출력 커패시턴스에 좌우됨. 고속 DAC은 ns 수준, DAC0832는 약 1 µs), 단조성 등입니다. DAC0832는 전형적인 8비트 CMOS 반전 T형 R-2R ‘곱셈형’ DAC입니다. 20핀 DIP, 단일 전원 +5 V~+15 V이며, 내부에 ILE, CS′, WR1′, WR2′, XFER′로 제어되는 입력 레지스터와 DAC 레지스터 두 단 래치가 있어 8비트 마이크로프로세서 데이터 버스에 바로 연결해 이중 버퍼 동기 갱신을 할 수 있습니다. 출력은 전류(IOUT1, IOUT2)이므로 전압으로 만들려면 외부 연산증폭기와 귀환 저항이 필요하며, 내부 귀환 저항 단자 Rfb도 밖으로 나와 있습니다. 곱셈형이란 기준 $V_{REF}$에 시간에 따라 변하는 아날로그 신호를 넣을 수 있고 출력이 디지털 코드와 $V_{REF}$의 곱에 비례한다는 뜻으로, 프로그래머블 이득과 변조에 쓰입니다.',
      },
    },
    {
      title: { zh: '⑥ 在系统中怎么用：从波形产生到程控输出', en: '⑥ Using it in a system: from waveform generation to programmable outputs', ja: '⑥ システムでの使い方：波形生成からプログラム制御出力まで', ko: '⑥ 시스템 활용: 파형 생성부터 프로그램 제어 출력까지' },
      text: {
        zh: 'DAC 很少单独使用：单片机的 8 位数据口接 D0–D7，地址译码产生片选和写脉冲，DAC0832 的电流输出接到外部运放的反相输入端，运放输出就得到 0 至负满量程的模拟电压（再加一级反相即可得到正电压）。双缓冲结构特别适合多路 DAC 同步更新：CPU 先把各片数据分别写入各自输入寄存器，再让所有 DAC 同时响应同一个 XFER′/WR2′ 脉冲，各路输出同时跳变，避免逐个更新造成的相位差。典型应用包括：计数器输出接 DAC 产生阶梯波或锯齿波（典型应用如用 74163 计数器加 10 位 DAC 产生脉冲波形，DAC0832 同理），ROM 查表加 DAC 合成正弦波等任意波形，把 $V_{REF}$ 接输入信号、数字码控制增益的可编程放大器，以及数字音量、电机调速和程控电源。若需要双极性输出，可在运放输入端加偏置电流或再加一级反相求和，把单极性输出平移成 ± 范围。',
        en: 'A DAC is rarely used alone: the microcontroller’s 8-bit data port drives D0–D7, address decoding generates chip select and write strobes, and the DAC0832 current output feeds an external op-amp’s inverting input so its output swings from 0 to negative full scale (add another inverting stage for a positive voltage). The double-buffered latches suit simultaneous updates of several DACs: the CPU first loads each chip’s input register separately, then all DACs respond together to one shared XFER′/WR2′ pulse, so every analog output changes at the same instant without the phase skew of sequential updates. Typical uses include driving a DAC from a counter to make staircase or sawtooth waves (for example, a 74163 counter with a 10-bit DAC makes a pulse-wave generator; the DAC0832 works the same way), combining a ROM lookup table with a DAC for sine and arbitrary waveforms, programmable-gain stages where $V_{REF}$ is the input signal and the code sets the gain, and digital volume, motor speed and programmable power supplies. For bipolar output, inject an offset current at the op-amp input or add an inverting summing stage to shift the unipolar swing into a ± range.',
        ja: 'DAC は単独で使われることはほとんどありません。マイコンの 8 ビットデータポートを D0〜D7 に接続し、アドレス復号でチップ選択と書き込みパルスを作り、DAC0832 の電流出力を外付けオペアンプの反転入力へ入れると、0 から負のフルスケールまでのアナログ電圧が得られます（正電圧にするにはもう一段反転を追加）。ダブルバッファ構成は複数 DAC の同時更新に便利です。CPU が各チップの入力レジスタへ別々にデータを入れ、その後すべての DAC が共通の XFER′／WR2′ パルスに同時に応答すれば、各出力が同時に変化し、順番に更新するときの位相差を避けられます。典型的な用途は、カウンタ出力を DAC に入れて階段波やのこぎり波を作る回路（例えば 74163 カウンタと 10 ビット DAC でパルス波形を作れます。DAC0832 も同様）、ROM のルックアップテーブルと DAC で正弦波などの任意波形を合成する回路、$V_{REF}$ に入力信号を入れディジタル符号で利得を決めるプログラマブル増幅器、ディジタル音量、モータ速度、プログラム制御電源などです。双極性出力が必要なら、オペアンプ入力にオフセット電流を加えるか反転加算段を追加して、単極性の振れ幅を ± の範囲へ移します。',
        ko: 'DAC은 단독으로 쓰이는 일이 드뭅니다. 마이크로컨트롤러의 8비트 데이터 포트를 D0~D7에 연결하고 주소 디코딩으로 칩 선택과 쓰기 펄스를 만들며, DAC0832의 전류 출력을 외부 연산증폭기 반전 입력에 넣으면 0부터 음의 풀스케일까지의 아날로그 전압을 얻습니다(양전압이 필요하면 반전 단을 하나 더 붙임). 이중 버퍼 래치는 여러 DAC을 동시에 갱신할 때 특히 유용합니다. CPU가 각 칩의 입력 레지스터에 데이터를 따로 넣은 뒤 모든 DAC이 공통의 XFER′/WR2′ 펄스에 동시에 반응하면 각 출력이 같은 순간에 바뀌어 순차 갱신의 위상 차이를 피할 수 있습니다. 전형적인 용도는 카운터 출력을 DAC에 넣어 계단파나 톱니파를 만드는 회로(예를 들어 74163 카운터와 10비트 DAC으로 펄스 파형을 만들 수 있고 DAC0832도 마찬가지), ROM 룩업 테이블과 DAC으로 사인파 등 임의 파형을 합성하는 회로, $V_{REF}$에 입력 신호를 넣고 디지털 코드로 이득을 정하는 프로그래머블 증폭기, 디지털 음량, 모터 속도, 프로그램 제어 전원 등입니다. 양극성 출력이 필요하면 연산증폭기 입력에 오프셋 전류를 더하거나 반전 합산 단을 추가해 단극성 출력을 ± 범위로 옮깁니다.',
      },
    },
  ],
  pins: [
    { name: 'D0–D7', role: { zh: '8 位并行数字输入（D7 为 MSB、D0 为 LSB），与 TTL/CMOS 电平兼容。', en: '8-bit parallel digital inputs (D7 is MSB, D0 is LSB), TTL/CMOS compatible.', ja: '8 ビット並列ディジタル入力（D7 が MSB、D0 が LSB）。TTL／CMOS レベルに対応します。', ko: '8비트 병렬 디지털 입력(D7이 MSB, D0가 LSB)이며 TTL/CMOS 레벨과 호환됩니다.' } },
    { name: 'ILE', role: { zh: '输入锁存允许（高有效）：ILE=1 时，配合 CS′、WR1′ 把数据总线上的数写入输入寄存器。', en: 'Input latch enable (active high): with ILE=1 and CS′, WR1′ active, data on the bus is written into the input register.', ja: '入力ラッチイネーブル（アクティブ High）：ILE=1 のとき、CS′ と WR1′ に合わせてバス上のデータを入力レジスタへ書き込みます。', ko: '입력 래치 인에이블(액티브 하이): ILE=1일 때 CS′, WR1′과 함께 버스의 데이터를 입력 레지스터에 기록합니다.' } },
    { name: 'CS′ / WR1′', role: { zh: '片选与输入寄存器写选通（均低有效）：CS′=0、WR1′=0、ILE=1 时输入寄存器直通；WR1′ 上升沿锁存数据。', en: 'Chip select and input-register write strobe (both active low): with CS′=0, WR1′=0 and ILE=1 the input register is transparent; the rising edge of WR1′ latches the data.', ja: 'チップ選択と入力レジスタ書き込みストローブ（ともにアクティブ Low）：CS′=0、WR1′=0、ILE=1 で入力レジスタはスルー状態になり、WR1′ の立ち上がりでデータをラッチします。', ko: '칩 선택과 입력 레지스터 쓰기 스트로브(둘 다 액티브 로우): CS′=0, WR1′=0, ILE=1이면 입력 레지스터가 투과 상태가 되고 WR1′의 상승 에지에서 데이터를 래치합니다.' } },
    { name: 'XFER′ / WR2′', role: { zh: '数据传送控制与 DAC 寄存器写选通（均低有效）：二者同时为 0 时，输入寄存器的数据送入 DAC 寄存器进行转换。', en: 'Transfer control and DAC-register write strobe (both active low): when both are 0, the input-register data moves into the DAC register for conversion.', ja: 'データ転送制御と DAC レジスタ書き込みストローブ（ともにアクティブ Low）：両方が 0 のとき、入力レジスタのデータが DAC レジスタへ移され変換されます。', ko: '데이터 전송 제어와 DAC 레지스터 쓰기 스트로브(둘 다 액티브 로우): 둘 다 0이면 입력 레지스터의 데이터가 DAC 레지스터로 옮겨져 변환됩니다.' } },
    { name: 'IOUT1 / IOUT2', role: { zh: '互补电流输出：IOUT1 接外接运放的反相输入端（虚地），输出电流与数字码 $N$ 成正比；IOUT2 接运放同相端/地。', en: 'Complementary current outputs: IOUT1 feeds the external op-amp’s inverting input (virtual ground) with a current proportional to code $N$; IOUT2 goes to the non-inverting input/ground.', ja: '相補電流出力：IOUT1 は外付けオペアンプの反転入力（仮想接地）へ接続し、ディジタル符号 $N$ に比例した電流を流します。IOUT2 は非反転入力またはグランドへ接続します。', ko: '상보 전류 출력: IOUT1은 외부 연산증폭기 반전 입력(가상 접지)에 연결되어 디지털 코드 $N$에 비례하는 전류를 흘리고, IOUT2는 비반전 입력/접지에 연결합니다.' } },
    { name: 'VREF', role: { zh: '基准电压输入（可正可负）：决定满量程电流大小；乘法型 DAC 中可接交流或可变模拟信号。', en: 'Reference voltage input (may be positive or negative): sets the full-scale current; in a multiplying DAC it can carry an AC or variable analog signal.', ja: '基準電圧入力（正負どちらも可）：フルスケール電流を決めます。乗算型 DAC では交流や可変アナログ信号を入力できます。', ko: '기준 전압 입력(양 또는 음 가능): 풀스케일 전류를 정합니다. 곱셈형 DAC에서는 교류나 가변 아날로그 신호를 넣을 수 있습니다.' } },
    { name: 'Rfb', role: { zh: '片内反馈电阻引脚：接到外接运放的输出端，与内部 R-2R 电阻匹配，省去一只精密外接电阻。', en: 'On-chip feedback resistor terminal: connect to the external op-amp output; it matches the internal R-2R resistors and saves an external precision resistor.', ja: '内蔵帰還抵抗端子：外付けオペアンプの出力へ接続します。内部 R-2R 抵抗と整合しており、外付け精密抵抗を省けます。', ko: '내부 귀환 저항 단자: 외부 연산증폭기 출력에 연결하며 내부 R-2R 저항과 정합되어 외부 정밀 저항을 아낄 수 있습니다.' } },
    { name: 'VCC / AGND / DGND', role: { zh: '电源与地：DAC0832 单电源 +5 V～+15 V（常用 +5 V）；AGND 为模拟地、DGND 为数字地，两者在芯片附近汇合于 0 V 参考点。', en: 'Supply and ground: the DAC0832 runs from a single +5 V to +15 V supply (often +5 V); AGND is analog ground and DGND is digital ground, joined at the 0 V reference near the chip.', ja: '電源とグランド：DAC0832 は単電源 +5 V〜+15 V（多くは +5 V）で動作し、AGND がアナログ接地、DGND がディジタル接地で、チップ近くで 0 V 基準にまとめます。', ko: '전원과 접지: DAC0832는 단일 전원 +5 V~+15 V(흔히 +5 V)로 동작하며, AGND는 아날로그 접지, DGND는 디지털 접지로 칩 근처에서 0 V 기준으로 합칩니다.' } },
  ],
  specs: [
    { label: { zh: '分辨率（位数）', en: 'Resolution (bits)', ja: '分解能（ビット数）', ko: '분해능(비트 수)' }, value: { zh: 'DAC0832 为 8 位（$2^8=256$ 级）；常见 8/10/12/16 位', en: 'DAC0832 is 8-bit ($2^8=256$ steps); 8/10/12/16-bit parts are common', ja: 'DAC0832 は 8 ビット（$2^8=256$ 段）。8／10／12／16 ビット品が一般的', ko: 'DAC0832는 8비트($2^8=256$단계), 8/10/12/16비트 제품이 흔함' } },
    { label: { zh: 'LSB 步进（$R_f=R$）', en: 'LSB step ($R_f=R$)', ja: 'LSB ステップ（$R_f=R$）', ko: 'LSB 계단($R_f=R$)' }, value: { zh: '8 位、$V_{REF}=5.12$ V 时 $1\\ \\text{LSB}=20$ mV', en: '8-bit with $V_{REF}=5.12$ V gives $1\\ \\text{LSB}=20$ mV', ja: '8 ビット、$V_{REF}=5.12$ V で $1\\ \\text{LSB}=20$ mV', ko: '8비트, $V_{REF}=5.12$ V일 때 $1\\ \\text{LSB}=20$ mV' } },
    { label: { zh: '建立时间', en: 'Settling time', ja: '整定時間', ko: '정착 시간' }, value: { zh: 'DAC0832 约 1 µs；高速 DAC 可达 ns 级', en: 'DAC0832 about 1 µs; high-speed DACs reach nanoseconds', ja: 'DAC0832 は約 1 µs、高速 DAC は ns 級', ko: 'DAC0832 약 1 µs, 고속 DAC은 ns 수준' } },
    { label: { zh: '输出方式', en: 'Output form', ja: '出力形式', ko: '출력 형태' }, value: { zh: '电流输出（IOUT1/IOUT2），需外接运放；可构成单极性或双极性电压输出', en: 'Current output (IOUT1/IOUT2) needing an external op-amp; can form unipolar or bipolar voltage outputs', ja: '電流出力（IOUT1／IOUT2）で外付けオペアンプが必要。単極性・双極性の電圧出力を構成できます', ko: '전류 출력(IOUT1/IOUT2)이라 외부 연산증폭기가 필요하며 단극성 또는 양극성 전압 출력을 만들 수 있음' } },
    { label: { zh: '转换误差', en: 'Conversion error', ja: '変換誤差', ko: '변환 오차' }, value: { zh: '比例系数误差、失调误差、非线性误差；INL/DNL 常以 LSB 或 %FS 表示', en: 'Gain error, offset error and nonlinearity error; INL/DNL are quoted in LSB or %FS', ja: '比例係数誤差、オフセット誤差、非線形誤差。INL／DNL は LSB や %FS で表します', ko: '비례 계수 오차, 오프셋 오차, 비선형 오차. INL/DNL은 보통 LSB 또는 %FS로 표시' } },
    { label: { zh: '电源与接口（DAC0832）', en: 'Supply and interface (DAC0832)', ja: '電源とインタフェース（DAC0832）', ko: '전원과 인터페이스(DAC0832)' }, value: { zh: '单电源 +5 V～+15 V（常用 +5 V），8 位并行数据，双缓冲锁存，20 引脚 DIP', en: 'Single +5 V to +15 V supply (often +5 V), 8-bit parallel data, double-buffered latches, 20-pin DIP', ja: '単電源 +5 V〜+15 V（多くは +5 V）、8 ビット並列データ、ダブルバッファラッチ、20 ピン DIP', ko: '단일 전원 +5 V~+15 V(흔히 +5 V), 8비트 병렬 데이터, 이중 버퍼 래치, 20핀 DIP' } },
  ],
  formulas: [
    {
      title: { zh: '二进制数值与基本转换关系', en: 'Binary value and basic conversion relation', ja: '2 進の値と基本的な変換関係', ko: '2진 값과 기본 변환 관계' },
      tex: String.raw`N = \sum_{i=0}^{n-1} d_i 2^i \qquad v_O = -K N,\quad K = \frac{V_{REF}R_f}{2^n R}`,
      note: { zh: '每一位按权重 $2^i$ 换成模拟量再求和；反相求和结构带负号。', en: 'Each bit becomes an analog quantity weighted by $2^i$ and all are summed; the inverting summer adds the minus sign.', ja: '各ビットを重み $2^i$ に応じたアナログ量に変えて足し合わせます。反転加算構成なのでマイナス符号が付きます。', ko: '각 비트를 가중치 $2^i$에 비례하는 아날로그 양으로 바꿔 모두 더합니다. 반전 합산 구조라 음의 부호가 붙습니다.' },
    },
    {
      title: { zh: '虚地节点总电流', en: 'Total current into the virtual ground', ja: '仮想接地点へ流れ込む全電流', ko: '가상 접지로 흐르는 전체 전류' },
      tex: String.raw`i_\Sigma = \frac{V_{REF}}{2^n R}\sum_{i=0}^{n-1} D_i 2^i = \frac{V_{REF}}{2^n R}\,N`,
      note: { zh: '各 2R 支路电流从 MSB 到 LSB 依次为 $V_{REF}/2R$、$V_{REF}/4R$、…、$V_{REF}/2^nR$；开关只改道，不改电流大小。', en: 'Branch currents run $V_{REF}/2R$, $V_{REF}/4R$, …, $V_{REF}/2^nR$ from MSB to LSB; the switches steer current without changing its magnitude.', ja: '各 2R 枝の電流は MSB から LSB へ $V_{REF}/2R$、$V_{REF}/4R$、…、$V_{REF}/2^nR$ です。スイッチは向きを変えるだけで電流値は変えません。', ko: '각 2R 가지 전류는 MSB에서 LSB로 $V_{REF}/2R$, $V_{REF}/4R$, …, $V_{REF}/2^nR$입니다. 스위치는 방향만 바꾸고 전류 크기는 바꾸지 않습니다.' },
    },
    {
      title: { zh: '倒 T 形 R-2R 输出电压', en: 'Inverted R-2R output voltage', ja: '倒 T 形 R-2R の出力電圧', ko: '반전 T형 R-2R 출력 전압' },
      tex: String.raw`v_O = -i_\Sigma R_f = -\frac{V_{REF}R_f}{2^n R}\,N`,
      note: { zh: '若 $R_f=R$，则 $v_O=-\\frac{V_{REF}}{2^n}N$；要得到正电压可再加一级反相器或采用双极性偏置。', en: 'With $R_f=R$, $v_O=-\\frac{V_{REF}}{2^n}N$; add an inverting stage or bipolar offset for a positive output.', ja: '$R_f=R$ なら $v_O=-\\frac{V_{REF}}{2^n}N$。正電圧にするには反転段や双極性オフセットを追加します。', ko: '$R_f=R$이면 $v_O=-\\frac{V_{REF}}{2^n}N$입니다. 양전압이 필요하면 반전 단이나 양극성 오프셋을 더합니다.' },
    },
    {
      title: { zh: '1 LSB 与满量程输出', en: '1 LSB and full-scale output', ja: '1 LSB とフルスケール出力', ko: '1 LSB와 풀스케일 출력' },
      tex: String.raw`1\,\text{LSB} = \frac{V_{REF}}{2^n}\ (R_f=R), \qquad V_{FS} = \frac{2^n-1}{2^n}V_{REF} = (2^n-1)\,\text{LSB}`,
      note: { zh: '满量程对应全 1 码 $N=2^n-1$，比 $V_{REF}$ 小一个 LSB；不要把分母写成 $2^n-1$ 来算步进。', en: 'Full scale is the all-ones code $N=2^n-1$ and lies one LSB below $V_{REF}$; do not use $2^n-1$ as the denominator for the step size.', ja: 'フルスケールは全 1 符号 $N=2^n-1$ で、$V_{REF}$ より 1 LSB 小さいです。ステップ計算の分母を $2^n-1$ にしないよう注意。', ko: '풀스케일은 모두 1인 코드 $N=2^n-1$이며 $V_{REF}$보다 1 LSB 작습니다. 계단 크기를 구할 때 분모를 $2^n-1$로 쓰지 마세요.' },
    },
    {
      title: { zh: '乘法型 DAC', en: 'Multiplying DAC', ja: '乗算型 DAC', ko: '곱셈형 DAC' },
      tex: String.raw`v_O(t) = -\frac{R_f}{R}\cdot\frac{N(t)}{2^n}\cdot v_{REF}(t)`,
      note: { zh: '基准 $V_{REF}$ 可接随时间变化的模拟信号，输出与数字码和 $V_{REF}$ 的乘积成正比，用于可编程增益和调制。', en: 'The reference may be a time-varying analog signal; the output is proportional to the product of code and $V_{REF}$, enabling programmable gain and modulation.', ja: '基準 $V_{REF}$ に時間変化するアナログ信号を入れられ、出力はディジタル符号と $V_{REF}$ の積に比例します。プログラマブル利得や変調に使います。', ko: '기준 $V_{REF}$에 시간에 따라 변하는 아날로그 신호를 넣을 수 있고, 출력은 디지털 코드와 $V_{REF}$의 곱에 비례해 프로그래머블 이득과 변조에 쓰입니다.' },
    },
  ],
  applications: [
    { title: { zh: '任意波形发生与信号源', en: 'Arbitrary waveform generation and signal sources', ja: '任意波形発生と信号源', ko: '임의 파형 발생과 신호원' }, text: { zh: '计数器输出接 DAC 可产生阶梯波和锯齿波，单片机用 ROM 查表输出正弦采样值再接 DAC，就得到正弦波或任意波形；典型应用如用 74163 计数器加 DAC 构成脉冲波产生电路。', en: 'A counter driving a DAC makes staircase and sawtooth waves, while a microcontroller stepping through sine samples in a ROM lookup table and feeding a DAC produces sine or arbitrary waveforms; a 74163 counter plus a DAC builds a pulse-wave generator.', ja: 'カウンタ出力を DAC に入れると階段波やのこぎり波が得られ、マイコンが ROM の正弦波サンプルを順に読み出して DAC へ送れば正弦波や任意波形を作れます。例えば 74163 カウンタと DAC でパルス波発生回路を構成できます。', ko: '카운터 출력을 DAC에 넣으면 계단파와 톱니파가 만들어지고, 마이크로컨트롤러가 ROM 룩업 테이블의 사인 샘플을 차례로 읽어 DAC에 보내면 사인파나 임의 파형을 얻습니다. 예를 들어 74163 카운터와 DAC으로 펄스파 발생 회로를 만들 수 있습니다.' } },
    { title: { zh: '可编程增益与数字音量控制', en: 'Programmable gain and digital volume control', ja: 'プログラマブル利得とディジタル音量制御', ko: '프로그래머블 이득과 디지털 음량 제어' }, text: { zh: '把乘法型 DAC 的 $V_{REF}$ 接输入信号，数字码控制衰减/增益，输出幅度就随码字线性变化，常用于音频电子音量、自动增益控制和幅度调制。', en: 'Feed the input signal into a multiplying DAC’s $V_{REF}$ and let the digital code set attenuation or gain: the output amplitude scales linearly with the code, which suits digital audio volume, automatic gain control and amplitude modulation.', ja: '乗算型 DAC の $V_{REF}$ に入力信号を入れ、ディジタル符号で減衰や利得を決めると、出力振幅は符号に比例して変わります。オーディオの電子音量、自動利得制御、振幅変調などに使われます。', ko: '곱셈형 DAC의 $V_{REF}$에 입력 신호를 넣고 디지털 코드로 감쇠나 이득을 정하면 출력 진폭이 코드에 비례해 변합니다. 오디오 전자 음량, 자동 이득 제어, 진폭 변조 등에 쓰입니다.' } },
    { title: { zh: '程控电源、电机调速与过程控制', en: 'Programmable supplies, motor speed and process control', ja: 'プログラム制御電源、モータ速度、プロセス制御', ko: '프로그램 제어 전원, 모터 속도, 공정 제어' }, text: { zh: '单片机输出数字码经 DAC 和运放缓冲后，去调节稳压器的基准端或驱动执行器，就能用软件把输出从 0 V 连续调到满量程，实现数控电源、电机调速和阀门开度控制。', en: 'A microcontroller’s digital code passes through the DAC and an op-amp buffer to adjust a regulator’s reference or drive an actuator, letting software sweep the output continuously from 0 V to full scale in digitally controlled supplies, motor speed loops and valve positioning.', ja: 'マイコンのディジタル符号を DAC とオペアンプバッファを通してレギュレータの基準やアクチュエータへ送れば、ソフトウェアで出力を 0 V からフルスケールまで連続的に変えられます。ディジタル制御電源、モータ速度制御、バルブ開度制御に使われます。', ko: '마이크로컨트롤러의 디지털 코드를 DAC과 연산증폭기 버퍼를 거쳐 레귤레이터 기준이나 액추에이터에 보내면 소프트웨어로 출력을 0 V부터 풀스케일까지 연속 조절할 수 있어 디지털 제어 전원, 모터 속도 제어, 밸브 개도 제어에 쓰입니다.' } },
    { title: { zh: '音频回放与显示亮度调节', en: 'Audio playback and display brightness', ja: 'オーディオ再生と表示輝度の調整', ko: '오디오 재생과 화면 밝기 조절' }, text: { zh: '音频 DAC 把采样得到的数字音频码逐点还原成连续声音波形；显示屏背光或 LED 亮度也可用 DAC 输出可调电压（或等效地改变 PWM 占空比）来平滑调节平均电流。', en: 'An audio DAC turns sampled digital audio codes point by point back into a continuous sound waveform; display backlight or LED brightness can likewise be adjusted smoothly by a DAC voltage (or equivalently by varying PWM duty cycle) to set the average current.', ja: 'オーディオ DAC はサンプリングされたディジタル音声符号を順に連続した音声波形へ戻します。ディスプレイのバックライトや LED の明るさも、DAC の可変電圧（または PWM デューティ比の変更）で平均電流を滑らかに調整できます。', ko: '오디오 DAC은 샘플링된 디지털 음성 코드를 차례로 연속된 소리 파형으로 되돌립니다. 디스플레이 백라이트나 LED 밝기도 DAC의 가변 전압(또는 이에 상응하는 PWM 듀티비 변화)으로 평균 전류를 매끄럽게 조절할 수 있습니다.' } },
  ],
  pitfalls: [
    { title: { zh: '以为最大输出能达到 $V_{REF}$', en: 'Assuming the maximum output reaches $V_{REF}$', ja: '最大出力が $V_{REF}$ に達すると思い込む', ko: '최대 출력이 $V_{REF}$에 도달한다고 생각' }, text: { zh: '全 1 码对应 $N=2^n-1$，输出为 $(2^n-1)V_{REF}/2^n=V_{REF}-1\\ \\text{LSB}$，永远比 $V_{REF}$ 小一个台阶。“最大输出可达 $V_{REF}$”是典型误区，全 1 码也不是 $2^n$。', en: 'The all-ones code is $N=2^n-1$, so the output is $(2^n-1)V_{REF}/2^n=V_{REF}-1\\ \\text{LSB}$, always one step short of $V_{REF}$. “The maximum output can reach $V_{REF}$” is a classic misconception, and the all-ones value is not $2^n$.', ja: '全 1 符号は $N=2^n-1$ なので、出力は $(2^n-1)V_{REF}/2^n=V_{REF}-1\\ \\text{LSB}$ で、常に $V_{REF}$ より 1 段小さいです。「最大出力は $V_{REF}$ に達する」はよくある誤解で、全 1 符号の値も $2^n$ ではありません。', ko: '모두 1인 코드는 $N=2^n-1$이므로 출력은 $(2^n-1)V_{REF}/2^n=V_{REF}-1\\ \\text{LSB}$로 항상 $V_{REF}$보다 한 계단 작습니다. “최대 출력이 $V_{REF}$에 도달한다”는 흔한 착각이고, 모두 1인 코드의 값도 $2^n$이 아닙니다.' } },
    { title: { zh: '分辨率与精度混淆、LSB 用错分母', en: 'Confusing resolution with accuracy or using the wrong LSB denominator', ja: '分解能と精度の混同、LSB の分母ミス', ko: '분해능과 정밀도 혼동, LSB 분모 착각' }, text: { zh: '8 位 DAC 有 $2^8=256$ 个台阶，倒 T 形网络 $1\\ \\text{LSB}=V_{REF}/2^n$（$R_f=R$），满量程是 $255\\times$LSB；有些教材把分辨率定义为满量程的 $1/(2^n-1)$，读题要看清定义。位数多只说明台阶细，比例、失调、非线性误差仍会降低实际精度。', en: 'An 8-bit DAC has $2^8=256$ steps; for the inverted R-2R network $1\\ \\text{LSB}=V_{REF}/2^n$ (with $R_f=R$) and full scale is $255\\times$LSB. Some textbooks define resolution as $1/(2^n-1)$ of full scale, so read the definition carefully. More bits only make the steps finer; gain, offset and nonlinearity errors still degrade real accuracy.', ja: '8 ビット DAC の段数は $2^8=256$ で、倒 T 形 R-2R では $1\\ \\text{LSB}=V_{REF}/2^n$（$R_f=R$）、フルスケールは $255\\times$LSB です。教科書によっては分解能をフルスケールの $1/(2^n-1)$ と定義するので、定義をよく確認しましょう。ビット数が多いのは段が細かいというだけで、比例・オフセット・非線形誤差は実際の精度を下げます。', ko: '8비트 DAC의 계단은 $2^8=256$개이고, 반전 T형 R-2R에서는 $1\\ \\text{LSB}=V_{REF}/2^n$($R_f=R$)이며 풀스케일은 $255\\times$LSB입니다. 교재에 따라 분해능을 풀스케일의 $1/(2^n-1)$로 정의하기도 하므로 정의를 잘 확인하세요. 비트가 많다는 것은 계단이 잘다는 뜻일 뿐이며 비례·오프셋·비선형 오차는 여전히 실제 정밀도를 떨어뜨립니다.' } },
    { title: { zh: '忘记反相输出与代码位权', en: 'Forgetting the inverting sign and misreading bit weights', ja: '反転出力とビットの重みを忘れる', ko: '반전 출력과 비트 가중치를 잊음' }, text: { zh: '倒 T 形 DAC 配反相求和运放，$v_O=-\\frac{V_{REF}R_f}{2^nR}N$，正 $V_{REF}$ 得到负输出；若只问输出大小则取正值。代码转十进制时 MSB 权重是 $2^{n-1}$：0100 1111₂ = 64+8+4+2+1 = 79，不要数错位。', en: 'The inverted R-2R DAC uses an inverting summing op-amp, so $v_O=-\\frac{V_{REF}R_f}{2^nR}N$: a positive $V_{REF}$ gives a negative output, and take the magnitude when only the output size is wanted. When converting a code, the MSB weight is $2^{n-1}$: 0100 1111₂ = 64+8+4+2+1 = 79, so count bit positions carefully.', ja: '倒 T 形 DAC は反転加算オペアンプを使うので $v_O=-\\frac{V_{REF}R_f}{2^nR}N$ となり、正の $V_{REF}$ では出力が負になります。出力の大きさだけを求めるなら正の値にします。符号を 10 進へ直すとき MSB の重みは $2^{n-1}$ で、0100 1111₂ = 64+8+4+2+1 = 79 です。桁を数え間違えないように。', ko: '반전 T형 DAC은 반전 합산 연산증폭기를 쓰므로 $v_O=-\\frac{V_{REF}R_f}{2^nR}N$이며 양의 $V_{REF}$면 출력이 음수입니다. 크기만 필요하면 양수로 답합니다. 코드를 10진수로 바꿀 때 MSB 가중치는 $2^{n-1}$이고 0100 1111₂ = 64+8+4+2+1 = 79이므로 자리를 잘 세세요.' } },
    { title: { zh: '忽略建立时间、运放与基准稳定性', en: 'Ignoring settling time, the op-amp and reference stability', ja: '整定時間・オペアンプ・基準安定性を軽視する', ko: '정착 시간, 연산증폭기, 기준 안정성을 무시' }, text: { zh: '输入码跳变后输出需要建立时间，更新太快或运放压摆率不足会使输出波形失真；电流输出型 DAC 不能直接当电压源使用，必须接运放（利用 Rfb 或外接反馈电阻）；$V_{REF}$ 的漂移会按比例直接传到输出。', en: 'After a code change the output needs its settling time; updating too fast or using an op-amp with too little slew rate distorts the waveform. A current-output DAC is not a voltage source — it needs an op-amp (using Rfb or an external feedback resistor) — and any drift in $V_{REF}$ passes straight through to the output proportionally.', ja: '入力符号が変わってから出力が落ち着くまでには整定時間が必要で、更新が速すぎたりオペアンプのスルーレートが不足したりすると波形が歪みます。電流出力型 DAC はそのまま電圧源には使えず、オペアンプ（Rfb または外付け帰還抵抗）が必要です。また $V_{REF}$ のドリフトは比例してそのまま出力へ伝わります。', ko: '입력 코드가 바뀐 뒤 출력이 안정되려면 정착 시간이 필요하며, 갱신이 너무 빠르거나 연산증폭기 슬루율이 부족하면 파형이 일그러집니다. 전류 출력형 DAC은 그대로 전압원으로 쓸 수 없고 연산증폭기(Rfb 또는 외부 귀환 저항)가 필요합니다. 또한 $V_{REF}$의 드리프트는 비례해 그대로 출력에 전달됩니다.' } },
  ],
  examTips: {
    zh: [
      'AD7533 是 10 位 CMOS 电流开关型乘法 DAC（16 脚 DIP）；本页引脚以常见 8 位 DAC0832（20 脚 DIP，模拟地 AGND 与数字地 DGND 分开）为例，二者都是 R-2R 电流输出型 DAC。',
      'n 位 DAC：$1\\ \\text{LSB}=\\frac{V_{REF}}{2^n}$（$R_f=R$），满量程 $(2^n-1)\\frac{V_{REF}}{2^n}$，略小于 $V_{REF}$；“最大输出可达 $V_{REF}$”是错的。',
      '倒 T 形 R-2R 只有 R、2R 两种阻值，虚地让各 2R 支路电流恒定、可独立叠加：$v_o=-\\frac{V_{REF}R_f}{2^nR}N$；权电阻网络需要 1、2、4、8… 多种阻值，难集成。',
      '典型计算：8 位 DAC 步进 0.02 V，0100 1111₂ = 79 → 输出大小 1.58 V；全 1 码 255 → 5.10 V，比 5.12 V 的基准小 1 LSB。',
      '分辨率看位数/台阶数 $2^n$，转换误差看比例、失调、非线性；建立时间必须远小于码字更新周期，DAC0832 输出电流需外接运放。',
    ],
    en: [
      'The AD7533 is a 10-bit CMOS current-switch multiplying DAC (16-pin DIP); this page uses the common 8-bit DAC0832 (20-pin DIP, with separate AGND and DGND) for its pinout — both are R-2R current-output DACs.',
      'n-bit DAC: $1\\ \\text{LSB}=\\frac{V_{REF}}{2^n}$ (with $R_f=R$), full scale $(2^n-1)\\frac{V_{REF}}{2^n}$, slightly below $V_{REF}$; “the maximum output reaches $V_{REF}$” is false.',
      'The inverted R-2R ladder uses only R and 2R, and virtual ground keeps every 2R branch current constant and independently summable: $v_o=-\\frac{V_{REF}R_f}{2^nR}N$. A weighted-resistor network needs 1, 2, 4, 8 … values and is hard to integrate.',
      'Typical calculation: an 8-bit DAC with 0.02 V steps and input 0100 1111₂ = 79 gives 1.58 V magnitude; all ones 255 gives 5.10 V, one LSB below the 5.12 V reference.',
      'Resolution depends on the bit count / $2^n$ steps, while error covers gain, offset and nonlinearity; settling time must be far shorter than the code update period, and the DAC0832 current output needs an external op-amp.',
    ],
    ja: [
      'AD7533 は 10 ビット CMOS 電流スイッチ形乗算 DAC（16 ピン DIP）です。このページのピン配置は一般的な 8 ビット DAC0832（20 ピン DIP、アナログ接地 AGND とディジタル接地 DGND が別）で説明していますが、どちらも R-2R 電流出力形 DAC です。',
      'n ビット DAC：$1\\ \\text{LSB}=\\frac{V_{REF}}{2^n}$（$R_f=R$）、フルスケールは $(2^n-1)\\frac{V_{REF}}{2^n}$ で $V_{REF}$ よりわずかに小さい。「最大出力は $V_{REF}$ に達する」は誤りです。',
      '倒 T 形 R-2R は R と 2R の 2 種類だけで、仮想接地により各 2R 枝の電流が一定に保たれ独立に加算できます：$v_o=-\\frac{V_{REF}R_f}{2^nR}N$。重み抵抗網は 1、2、4、8… の多種類が必要で集積化が難しいです。',
      '典型計算：8 ビット DAC でステップ 0.02 V、0100 1111₂ = 79 → 出力の大きさ 1.58 V。全 1 符号 255 → 5.10 V で、5.12 V の基準より 1 LSB 小さいです。',
      '分解能はビット数／段数 $2^n$、変換誤差は比例・オフセット・非線形を見ます。整定時間は符号更新周期より十分短くする必要があり、DAC0832 の電流出力には外付けオペアンプが必要です。',
    ],
    ko: [
      'AD7533은 10비트 CMOS 전류 스위치형 곱셈 DAC(16핀 DIP)입니다. 이 페이지의 핀 배열은 일반적인 8비트 DAC0832(20핀 DIP, 아날로그 접지 AGND와 디지털 접지 DGND 분리)를 예로 들며, 둘 다 R-2R 전류 출력형 DAC입니다.',
      'n비트 DAC: $1\\ \\text{LSB}=\\frac{V_{REF}}{2^n}$($R_f=R$), 풀스케일은 $(2^n-1)\\frac{V_{REF}}{2^n}$로 $V_{REF}$보다 조금 작습니다. “최대 출력이 $V_{REF}$에 도달한다”는 틀렸습니다.',
      '반전 T형 R-2R은 R과 2R 두 가지만 쓰며, 가상 접지 덕분에 각 2R 가지 전류가 일정하게 유지되어 독립적으로 더해집니다: $v_o=-\\frac{V_{REF}R_f}{2^nR}N$. 가중 저항망은 1, 2, 4, 8… 여러 값이 필요해 집적화가 어렵습니다.',
      '대표 계산: 8비트 DAC, 계단 0.02 V, 0100 1111₂ = 79 → 출력 크기 1.58 V. 모두 1인 코드 255 → 5.10 V로 5.12 V 기준보다 1 LSB 작습니다.',
      '분해능은 비트 수/계단 수 $2^n$, 변환 오차는 비례·오프셋·비선형을 봅니다. 정착 시간은 코드 갱신 주기보다 충분히 짧아야 하고, DAC0832의 전류 출력에는 외부 연산증폭기가 필요합니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '8 位 DAC，$V_{REF}=5.12$ V，$R_f=R$，输入代码为 1000 0000₂，输出电压的绝对值约为？', en: 'An 8-bit DAC has $V_{REF}=5.12$ V and $R_f=R$. For input code 1000 0000₂, the output voltage magnitude is about:', ja: '8 ビット DAC で $V_{REF}=5.12$ V、$R_f=R$ のとき、入力符号 1000 0000₂ の出力電圧の大きさはおよそ？', ko: '$V_{REF}=5.12$ V, $R_f=R$인 8비트 DAC에 입력 코드 1000 0000₂를 넣으면 출력 전압 크기는 약 얼마일까요?' },
      options: {
        zh: ['0.02 V', '2.56 V', '1.28 V', '5.12 V'],
        en: ['0.02 V', '2.56 V', '1.28 V', '5.12 V'],
        ja: ['0.02 V', '2.56 V', '1.28 V', '5.12 V'],
        ko: ['0.02 V', '2.56 V', '1.28 V', '5.12 V'],
      },
      answer: 1,
      explain: {
        zh: '$1\\ \\text{LSB}=\\frac{5.12}{2^8}=0.02$ V；1000 0000₂ = 128，所以 $|v_O|=128\\times 0.02=2.56$ V，正好是半个满量程。0.02 V 是 1 LSB；1.28 V 是代码 64 的结果；5.12 V 是 $V_{REF}$，永远达不到（全 1 码最大为 $255\\times0.02=5.10$ V）。',
        en: '$1\\ \\text{LSB}=\\frac{5.12}{2^8}=0.02$ V and 1000 0000₂ = 128, so $|v_O|=128\\times 0.02=2.56$ V, exactly half of full scale. 0.02 V is just 1 LSB; 1.28 V belongs to code 64; 5.12 V is $V_{REF}$ and is unreachable because the all-ones code gives $255\\times0.02=5.10$ V.',
        ja: '$1\\ \\text{LSB}=\\frac{5.12}{2^8}=0.02$ V、1000 0000₂ = 128 なので $|v_O|=128\\times 0.02=2.56$ V で、ちょうどフルスケールの半分です。0.02 V は 1 LSB、1.28 V は符号 64 の結果、5.12 V は $V_{REF}$ で、全 1 符号でも最大 $255\\times0.02=5.10$ V にしかならず到達できません。',
        ko: '$1\\ \\text{LSB}=\\frac{5.12}{2^8}=0.02$ V이고 1000 0000₂ = 128이므로 $|v_O|=128\\times 0.02=2.56$ V로 풀스케일의 정확히 절반입니다. 0.02 V는 1 LSB, 1.28 V는 코드 64의 결과, 5.12 V는 $V_{REF}$이며 모두 1인 코드도 최대 $255\\times0.02=5.10$ V라 도달할 수 없습니다.',
      },
    },
    {
      question: { zh: '关于倒 T 形 R-2R 网络 DAC，下列说法正确的是？', en: 'Which statement about the inverted R-2R ladder DAC is correct?', ja: '倒 T 形 R-2R はしご形 DAC について正しい記述はどれ？', ko: '반전 T형 R-2R 래더 DAC에 대한 설명 중 옳은 것은?' },
      options: {
        zh: ['n 位 DAC 全 1 码时输出正好等于 $V_{REF}$', 'R-2R 网络需要 $R, 2R, 4R, 8R$ 等多种阻值，难以集成', '运放反相端为虚地，各 2R 支路电流恒定、可独立叠加', '数字输入增大时，反相输出运放的输出电压向正方向增大'],
        en: ['With the all-ones code, an n-bit DAC outputs exactly $V_{REF}$', 'The R-2R network needs many values such as $R, 2R, 4R, 8R$, which is hard to integrate', 'The op-amp inverting input is a virtual ground, so each 2R branch current is constant and independently summable', 'As the digital input increases, the inverting output moves in the positive direction'],
        ja: ['n ビット DAC の全 1 符号で出力はちょうど $V_{REF}$ になる', 'R-2R 網は $R, 2R, 4R, 8R$ など多くの抵抗値が必要で集積化が難しい', 'オペアンプの反転入力は仮想接地なので、各 2R 枝の電流は一定で独立に加算できる', 'ディジタル入力が増えると、反転出力オペアンプの電圧は正方向に増える'],
        ko: ['n비트 DAC의 모두 1인 코드에서 출력이 정확히 $V_{REF}$가 된다', 'R-2R 망은 $R, 2R, 4R, 8R$ 등 여러 저항값이 필요해 집적화가 어렵다', '연산증폭기 반전 입력이 가상 접지라 각 2R 가지 전류가 일정하고 독립적으로 더해진다', '디지털 입력이 커지면 반전 출력 연산증폭기의 전압이 양의 방향으로 커진다'],
      },
      answer: 2,
      explain: {
        zh: '虚地把每条 2R 支路的下端都钳在 0 V，所以支路电流只由 $V_{REF}$ 和电阻决定、与开关位置无关，可按二进制权重独立叠加进虚地节点。全 1 码输出为 $(2^n-1)V_{REF}/2^n=V_{REF}-1\\ \\text{LSB}$，小于 $V_{REF}$；R-2R 只用 R 和 2R 两种阻值；因输出反相，输入增大时输出电压变得更负。',
        en: 'Virtual ground pins the bottom of every 2R branch at 0 V, so each branch current depends only on $V_{REF}$ and the resistors, not on switch position, and the currents sum at the virtual-ground node with binary weights. The all-ones output is $(2^n-1)V_{REF}/2^n=V_{REF}-1\\ \\text{LSB}$, below $V_{REF}$; R-2R uses only R and 2R; and because the output is inverted, a larger input drives the output more negative.',
        ja: '仮想接地により各 2R 枝の下端は 0 V に固定されるので、枝電流は $V_{REF}$ と抵抗だけで決まり、スイッチの位置に左右されません。電流は 2 進の重みで独立に仮想接地点へ足し合わされます。全 1 符号の出力は $(2^n-1)V_{REF}/2^n=V_{REF}-1\\ \\text{LSB}$ で $V_{REF}$ より小さく、R-2R は R と 2R の 2 種類だけを使います。また反転出力なので、入力が増えると出力はより負になります。',
        ko: '가상 접지가 각 2R 가지의 아래 끝을 0 V로 고정하므로 가지 전류는 $V_{REF}$와 저항만으로 정해지고 스위치 위치와 무관하며, 전류가 2진 가중치로 독립적으로 가상 접지 노드에 더해집니다. 모두 1인 코드의 출력은 $(2^n-1)V_{REF}/2^n=V_{REF}-1\\ \\text{LSB}$로 $V_{REF}$보다 작고, R-2R은 R과 2R 두 가지만 씁니다. 또 반전 출력이라 입력이 커지면 출력은 더 음이 됩니다.',
      },
    },
    {
      question: { zh: '8 位 DAC 的最小输出电压增量（1 LSB）为 0.02 V，输入代码 0100 1111₂ 时输出（绝对值）为？', en: 'An 8-bit DAC has a minimum output step (1 LSB) of 0.02 V. For input code 0100 1111₂, the output magnitude is:', ja: '8 ビット DAC の最小出力増分（1 LSB）が 0.02 V のとき、入力符号 0100 1111₂ の出力（絶対値）は？', ko: '8비트 DAC의 최소 출력 증분(1 LSB)이 0.02 V일 때, 입력 코드 0100 1111₂의 출력(절댓값)은?' },
      options: {
        zh: ['1.58 V', '0.79 V', '2.58 V', '5.10 V'],
        en: ['1.58 V', '0.79 V', '2.58 V', '5.10 V'],
        ja: ['1.58 V', '0.79 V', '2.58 V', '5.10 V'],
        ko: ['1.58 V', '0.79 V', '2.58 V', '5.10 V'],
      },
      answer: 0,
      explain: {
        zh: '0100 1111₂ = 64+8+4+2+1 = 79，所以 $V_O=79\\times0.02=1.58$ V（反相输出时极性为负）。0.79 V 对应约 39.5 个 LSB，是漏掉高位或算错权重；2.58 V 对应 129 LSB，多算了最高位；5.10 V 是 255 个 LSB 的全 1 码满量程。',
        en: '0100 1111₂ = 64+8+4+2+1 = 79, so $V_O=79\\times0.02=1.58$ V (negative if the output is inverting). 0.79 V is about 39.5 LSB, from dropping or misreading high bits; 2.58 V is 129 LSB, one MSB too many; 5.10 V is the all-ones full scale of 255 LSB.',
        ja: '0100 1111₂ = 64+8+4+2+1 = 79 なので $V_O=79\\times0.02=1.58$ V です（反転出力なら負）。0.79 V は約 39.5 LSB で上位ビットの落としや重みの読み違い、2.58 V は 129 LSB で最上位を余分に足した値、5.10 V は 255 LSB の全 1 符号フルスケールです。',
        ko: '0100 1111₂ = 64+8+4+2+1 = 79이므로 $V_O=79\\times0.02=1.58$ V입니다(반전 출력이면 음). 0.79 V는 약 39.5 LSB로 상위 비트를 빠뜨리거나 가중치를 잘못 읽은 값, 2.58 V는 129 LSB로 최상위를 더 넣은 값, 5.10 V는 255 LSB인 모두 1인 코드의 풀스케일입니다.',
      },
    },
  ],
  related: ['opamp', 'resistor', 'adc', 'counter-74ls160', 'memory'],
  lab: { engine: 'dac' },
  model3d: { kind: 'dip', label: 'DAC0832', pins: 20, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第10章 模数与数模转换器（10.1 D/A 转换器）',
    '核心讲义 · 数电 六、半导体存储器与 A/D、D/A 转换（6.2 D/A 转换器）',
    '核心讲义 · 数电 期末真题 2018–2019 填空题（8 位 DAC 计算）',
    '模拟电子技术 · 第二章 运算放大器（虚地与反相求和电路）',
  ],
};

export default doc;
