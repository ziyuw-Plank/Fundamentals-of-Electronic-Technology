import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-1',
  focus: loc(
    '从模拟信号与数字信号的差别出发，掌握二/八/十/十六进制与 8421 BCD、余 3 码、格雷码的转换，原码/反码/补码运算与溢出判断，以及基本逻辑运算和逻辑函数的四种表示方法。',
    'Starting from the difference between analog and digital signals, master binary/octal/decimal/hexadecimal conversion, 8421 BCD, excess-3 and Gray codes, sign-magnitude / ones-complement / twos-complement arithmetic with overflow detection, and basic logic operations with the four representations of a logic function.',
    'アナログ信号とディジタル信号の違いから出発し、2・8・10・16進数の相互変換、8421 BCD コード・3余りコード・グレイコード、原碼・反碼・補碼による符号付き演算とオーバーフロー判定、基本論理演算と論理関数の4つの表現方法を身に付けます。',
    '아날로그 신호와 디지털 신호의 차이에서 출발하여 2·8·10·16진수 상호 변환, 8421 BCD·엑세스-3 코드·그레이 코드, 부호-절댓값/1의 보수/2의 보수 연산과 오버플로 판별, 기본 논리 연산과 논리 함수의 네 가지 표현 방법을 익힙니다.',
  ),
  outline: [
    {
      num: '1.1',
      title: loc('数字信号与数字电路', 'Digital signals and circuits', 'ディジタル信号とディジタル回路', '디지털 신호와 디지털 회로'),
      points: locList(
        [
          '模拟信号在时间和数值上均连续（正弦波、三角波）；数字信号在时间和数值上均离散，只用高、低两种逻辑电平表示 1 和 0。',
          '正逻辑：高电平为 1、低电平为 0；模拟量便于感知，但数字信号便于存储、传输和处理，常经 A/D 转换得到（如 3 V → 0000 0011）。',
          '数字集成电路按集成度分 SSI（≤12 门）、MSI（12～99）、LSI（100～9999）、VLSI（10^4～10^5）、ULSI（≥10^6 门）；按结构分组合逻辑与时序逻辑。',
          '实际脉冲参数：周期 T、脉冲宽度 t_w（幅值 50% 处）、上升/下降时间 t_r/t_f（10%～90%）、占空比 q = t_w/T × 100%。',
        ],
        [
          'An analog signal is continuous in both time and value (sine, triangle); a digital signal is discrete in time and value, using only high and low logic levels for 1 and 0.',
          'Positive logic: high = 1, low = 0. Digital signals are easy to store, transmit and process; analog quantities are converted by an A/D converter (e.g. 3 V → 0000 0011).',
          'By integration level: SSI (≤12 gates), MSI (12–99), LSI (100–9999), VLSI (10^4–10^5), ULSI (≥10^6 gates); by structure: combinational and sequential logic.',
          'Real pulse parameters: period T, pulse width t_w (at 50% amplitude), rise/fall times t_r/t_f (10%–90%), duty cycle q = t_w/T × 100%.',
        ],
        [
          'アナログ信号は時間・値ともに連続（正弦波・三角波）、ディジタル信号は時間・値ともに離散で、高・低2つの論理レベルだけを 1 と 0 に対応させます。',
          '正論理：高レベル = 1、低レベル = 0。ディジタル信号は記憶・伝送・処理に適し、アナログ量は A/D 変換器で変換します（例：3 V → 0000 0011）。',
          '集積度による分類：SSI（≤12 ゲート）、MSI（12～99）、LSI（100～9999）、VLSI（10^4～10^5）、ULSI（≥10^6）。構造では組合せ論理と順序論理に分かれます。',
          '実際のパルスの諸元：周期 T、パルス幅 t_w（振幅の 50% 点）、立ち上がり・立ち下がり時間 t_r/t_f（10%～90%）、デューティ比 q = t_w/T × 100%。',
        ],
        [
          '아날로그 신호는 시간과 값이 모두 연속(사인파, 삼각파)이고, 디지털 신호는 시간과 값이 모두 이산적이며 높음/낮음 두 논리 레벨만으로 1과 0을 나타냅니다.',
          '정논리: 높은 레벨=1, 낮은 레벨=0. 디지털 신호는 저장·전송·처리에 유리하며, 아날로그 양은 A/D 변환기로 변환합니다(예: 3 V → 0000 0011).',
          '집적도 분류: SSI(≤12 게이트), MSI(12~99), LSI(100~9999), VLSI(10^4~10^5), ULSI(≥10^6 게이트). 구조에 따라 조합 논리와 순차 논리로 나뉩니다.',
          '실제 펄스 파라미터: 주기 T, 펄스 폭 t_w(진폭 50% 지점), 상승/하강 시간 t_r/t_f(10%~90%), 듀티비 q = t_w/T × 100%.',
        ],
      ),
    },
    {
      num: '1.2',
      title: loc('数制与转换', 'Number systems and conversion', '記数法と変換', '수 체계와 변환'),
      points: locList(
        [
          '任意 r 进制数按位权展开：(N)_r = Σ K_i r^i；十进制“逢十进一”，二进制“逢二进一”，十六进制数码 0～9、A～F。',
          '十进制整数转二进制用“除 2 取余，逆序排列”（37 → 100101）；小数用“乘 2 取整，顺序排列”，精度 1% 需算到 2^-7。',
          '二 ↔ 十六：每 4 位一组（16 = 2^4），如 111100010101110 → 78AE；二 ↔ 八：每 3 位一组（8 = 2^3），如 10110.011 → 26.3。',
          '数制转换是编码、存储地址与数码显示的基础；十六进制书写简洁、与二进制转换容易。',
        ],
        [
          'An r-ary number expands by bit weights: (N)_r = Σ K_i r^i. Decimal carries at 10, binary at 2; hex digits are 0–9 and A–F.',
          'Decimal integer to binary: divide by 2, keep remainders, read bottom-up (37 → 100101). Decimal fraction: multiply by 2, take integer parts top-down; 1% accuracy needs 2^-7.',
          'Binary ↔ hex: groups of 4 bits (16 = 2^4), e.g. 111100010101110 → 78AE. Binary ↔ octal: groups of 3 bits (8 = 2^3), e.g. 10110.011 → 26.3.',
          'Conversions underpin coding, addresses and displays; hex is compact and easy to convert to and from binary.',
        ],
        [
          'r 進数は位の重みで展開します：(N)_r = Σ K_i r^i。10進は10で桁上がり、2進は2で桁上がり、16進の数字は 0～9 と A～F です。',
          '10進整数→2進は「2で割って余りを逆順」（37 → 100101）、小数は「2を掛けて整数部を順に取り出す」。精度 1% なら 2^-7 まで計算します。',
          '2進↔16進は4ビットずつ（16 = 2^4）、例 111100010101110 → 78AE。2進↔8進は3ビットずつ（8 = 2^3）、例 10110.011 → 26.3。',
          '記数法変換は符号化・アドレス・表示の基礎です。16進は表記が簡潔で2進との変換も容易です。',
        ],
        [
          'r진수는 자리 가중치로 전개합니다: (N)_r = Σ K_i r^i. 10진수는 10에서, 2진수는 2에서 올림; 16진수 숫자는 0~9와 A~F입니다.',
          '10진 정수→2진수: 2로 나누어 나머지를 역순으로(37 → 100101). 소수: 2를 곱해 정수부를 순서대로; 정밀도 1%면 2^-7까지 계산합니다.',
          '2진↔16진: 4비트씩(16 = 2^4), 예 111100010101110 → 78AE. 2진↔8진: 3비트씩(8 = 2^3), 예 10110.011 → 26.3.',
          '수 체계 변환은 부호화·주소·표시의 기초이며, 16진수는 표기가 간결하고 2진수와 변환이 쉽습니다.',
        ],
      ),
    },
    {
      num: '1.3',
      title: loc('二进制算术运算', 'Binary arithmetic', '2進算術演算', '2진 산술 연산'),
      points: locList(
        [
          '无符号数加法 0+0=0、0+1=1、1+1=10；减法 0−1 需借位得 10−1=1；乘法用移位相加，除法用移位相减，均以加法为基础。',
          '有符号数最高位为符号位（0 正、1 负）：正数原码 = 反码 = 补码；负数反码为数值位逐位取反，补码为反码最低位加 1。',
          '补码减法：A − B = A + (−B)，符号位与数值位一起参加加法，最高位产生的进位自动丢弃；n 位补码范围 −2^{n−1} ～ +2^{n−1}−1。',
          '溢出判断：最高位进位 C_n 与次高位进位 C_{n−1} 不同（V = C_n ⊕ C_{n−1}），或同号相加结果符号相反；解决办法是位扩展。',
        ],
        [
          'Unsigned addition: 0+0=0, 0+1=1, 1+1=10. Subtraction borrows: 0−1 gives 1 with a borrow. Multiplication is shift-and-add, division is shift-and-subtract; addition is the basis.',
          'Signed numbers use the MSB as sign (0 positive, 1 negative): for positive numbers sign-magnitude = ones-complement = twos-complement. For negative numbers invert magnitude bits for ones-complement, then add 1 for twos-complement.',
          'Twos-complement subtraction: A − B = A + (−B); sign bit participates, and the carry out of the MSB is discarded. n-bit twos-complement range: −2^{n−1} to +2^{n−1}−1.',
          'Overflow: carry into the sign bit differs from carry out (V = C_n ⊕ C_{n−1}), or adding two same-sign numbers gives the opposite sign. Remedy: widen the word.',
        ],
        [
          '符号なし加算：0+0=0、0+1=1、1+1=10。減算は 0−1 で借りが生じ 1 になります。乗算はシフト加算、除算はシフト減算で、加法が基礎です。',
          '符号付き数は最上位ビットが符号（0 正、1 負）。正数は原碼＝反碼＝補碼。負数は数値部をビット反転すると反碼、さらに最下位に 1 を加えると補碼です。',
          '補碼の減算：A − B = A + (−B)。符号ビットも含めて加算し、最上位からの桁上がりは捨てます。n ビット補碼の範囲は −2^{n−1}～+2^{n−1}−1 です。',
          'オーバーフロー判定：最上位への桁上がり C_n と次上位からの桁上がり C_{n−1} が異なる（V = C_n ⊕ C_{n−1}）、または同符号の和の符号が反転する場合。ビット幅拡張で解決します。',
        ],
        [
          '부호 없는 수 덧셈: 0+0=0, 0+1=1, 1+1=10. 뺄셈은 0−1에서 빌림이 생겨 1이 됩니다. 곱셈은 시프트-덧셈, 나눗셈은 시프트-뺄셈이며 덧셈이 기초입니다.',
          '부호 있는 수는 최상위 비트가 부호(0 양수, 1 음수)입니다. 양수는 부호-절댓값=1의 보수=2의 보수; 음수는 수치 비트를 반전하면 1의 보수, 최하위에 1을 더하면 2의 보수입니다.',
          '2의 보수 뺄셈: A − B = A + (−B). 부호 비트도 함께 더하며 최상위 올림은 버립니다. n비트 2의 보수 범위는 −2^{n−1}~+2^{n−1}−1입니다.',
          '오버플로 판별: 최상위 올림 C_n과 차상위 올림 C_{n−1}이 다르거나(V = C_n ⊕ C_{n−1}), 같은 부호의 합이 반대 부호가 되면 오버플로입니다. 해결은 비트 폭 확장입니다.',
        ],
      ),
    },
    {
      num: '1.4',
      title: loc('二进制代码', 'Binary codes', '2進コード', '2진 코드'),
      points: locList(
        [
          '8421 BCD 码用 0000～1001 分别表示十进制数字 0～9，逐位转换（26 → 0010 0110）；1010～1111 为无效码，不能当普通二进制数处理。',
          '余 3 码 = 8421 BCD 码逐位加 0011，是一种自补码；此外还有 2421、5421 等有权码和余 3 循环码。',
          '格雷码相邻两个码只有一位不同，可靠性高；由二进制码 B 求格雷码：最高位不变，其余位 G_i = B_i ⊕ B_{i+1}（即 G = B ⊕ (B≫1)）。',
          'ASCII 码用 7 位二进制表示 128 个字符，如 "0"=0110000（48）、"A"=1000001（65）、"a"=1100001（97）；常用于字符输入输出与通信。',
        ],
        [
          '8421 BCD encodes decimal digits 0–9 as 0000–1001 digit by digit (26 → 0010 0110); 1010–1111 are invalid and must not be treated as ordinary binary.',
          'Excess-3 code is 8421 BCD plus 0011 digit-wise and is self-complementing; 2421 and 5421 are other weighted codes, and there is also the excess-3 cyclic code.',
          'Adjacent Gray-code words differ in one bit only, improving reliability. From binary B: keep the MSB, and G_i = B_i ⊕ B_{i+1} (G = B ⊕ (B≫1)).',
          '7-bit ASCII represents 128 characters, e.g. "0"=0110000 (48), "A"=1000001 (65), "a"=1100001 (97); it is widely used for text I/O and communication.',
        ],
        [
          '8421 BCD は 10進数字 0～9 を 0000～1001 で桁ごとに表します（26 → 0010 0110）。1010～1111 は無効コードで、通常の2進数として扱えません。',
          '3余りコードは 8421 BCD に桁ごとに 0011 を加えたもので自己補数コードです。ほかに 2421・5421 などの重み付きコードや 3余り循環コードがあります。',
          'グレイコードは隣り合う符号語の差が1ビットだけで信頼性が高い。2進数 B からは最上位をそのまま、他のビットを G_i = B_i ⊕ B_{i+1} とします（G = B ⊕ (B≫1)）。',
          'ASCII は7ビットで128文字を表し、"0"=0110000（48）、"A"=1000001（65）、"a"=1100001（97）。文字入出力や通信で使われます。',
        ],
        [
          '8421 BCD는 10진 숫자 0~9를 0000~1001로 자리마다 표현합니다(26 → 0010 0110). 1010~1111은 무효 코드이며 일반 2진수로 다루면 안 됩니다.',
          '엑세스-3 코드는 8421 BCD에 자리마다 0011을 더한 자기 보수 코드이며, 2421·5421 등의 가중 코드와 엑세스-3 순환 코드도 있습니다.',
          '그레이 코드는 인접한 두 코드가 1비트만 달라 신뢰성이 높습니다. 2진수 B에서 최상위는 그대로, 나머지는 G_i = B_i ⊕ B_{i+1} (G = B ⊕ (B≫1))입니다.',
          '7비트 ASCII는 128개 문자를 나타내며 "0"=0110000(48), "A"=1000001(65), "a"=1100001(97)입니다. 문자 입출력과 통신에 쓰입니다.',
        ],
      ),
    },
    {
      num: '1.5',
      title: loc('二值逻辑变量与基本逻辑运算', 'Binary logic variables and basic operations', '2値論理変数と基本論理演算', '2값 논리변수와 기본 논리 연산'),
      points: locList(
        [
          '逻辑代数中的变量只取 0 和 1，表示对立的逻辑状态；逻辑运算按因果关系进行，而不是普通算术。',
          '三种基本运算：与（全 1 出 1，L = A·B，有 0 出 0）、或（有 1 出 1，L = A + B，全 0 出 0）、非（L = A′，输出与输入相反）。',
          '常用复合运算：与非 L = (AB)′、或非 L = (A+B)′、异或 L = A⊕B = A′B + AB′（相异为 1）、同或 L = A⊙B = A′B′ + AB（相同为 1）。',
          '异或与同或互为反函数；与非门和或非门是“通用门”，可组成任何逻辑函数。',
        ],
        [
          'Logic variables take only 0 and 1, standing for opposite logic states; logic operations follow cause–effect relations, not ordinary arithmetic.',
          'Three basic operations: AND (all 1s give 1, L = A·B), OR (any 1 gives 1, L = A + B), NOT (L = A′, output inverted).',
          'Composite operations: NAND L = (AB)′, NOR L = (A+B)′, XOR L = A⊕B = A′B + AB′ (1 when inputs differ), XNOR L = A⊙B = A′B′ + AB (1 when equal).',
          'XOR and XNOR are complements; NAND and NOR are universal gates from which any logic function can be built.',
        ],
        [
          '論理代数の変数は 0 と 1 だけを取り、対立する論理状態を表します。論理演算は因果関係に従うもので、通常の算術とは異なります。',
          '3つの基本演算：AND（全 1 で 1、L = A·B）、OR（1 が一つでもあれば 1、L = A + B）、NOT（L = A′、入力を反転）。',
          '複合演算：NAND L = (AB)′、NOR L = (A+B)′、XOR L = A⊕B = A′B + AB′（入力が異なれば 1）、XNOR L = A⊙B = A′B′ + AB（入力が同じなら 1）。',
          'XOR と XNOR は互いに反転の関係にあります。NAND と NOR は万能ゲートで、任意の論理関数を構成できます。',
        ],
        [
          '논리 대수의 변수는 0과 1만 가지며 서로 반대되는 논리 상태를 나타냅니다. 논리 연산은 인과 관계를 따르며 일반 산술과 다릅니다.',
          '세 가지 기본 연산: AND(모두 1이면 1, L = A·B), OR(하나라도 1이면 1, L = A + B), NOT(L = A′, 입력 반전).',
          '복합 연산: NAND L = (AB)′, NOR L = (A+B)′, XOR L = A⊕B = A′B + AB′(입력이 다르면 1), XNOR L = A⊙B = A′B′ + AB(입력이 같으면 1).',
          'XOR과 XNOR은 서로 여집합 관계이며, NAND와 NOR은 어떤 논리 함수도 만들 수 있는 범용 게이트입니다.',
        ],
      ),
    },
    {
      num: '1.6',
      title: loc('逻辑函数的表示方法', 'Representations of a logic function', '論理関数の表現方法', '논리 함수의 표현 방법'),
      points: locList(
        [
          '真值表：列出输入变量全部取值组合及对应输出，直观且唯一；由真值表写表达式时，把 L = 1 的每个输入组合写成最小项再相加。',
          '逻辑表达式：用与、或、非运算组合表示函数关系（如 L = A′B′ + AB）；逻辑图：用与、或、非等门符号代替运算并按运算先后连接。',
          '波形图：给出输入在不同逻辑信号作用下对应的输出波形，适合观察时序关系；此外还有卡诺图与 HDL 描述。',
          '表示方法可相互转换：真值表 → 表达式 → 逻辑图；逻辑图 → 逐级写表达式 → 化简 → 真值表；波形图与真值表按时间片对应。',
        ],
        [
          'Truth table: lists every input combination and the corresponding output; it is intuitive and unique. To form an expression, write a minterm for each row with L = 1 and OR them.',
          'Logic expression: combines variables with AND, OR, NOT (e.g. L = A′B′ + AB). Logic diagram: replaces each operation by its gate symbol and connects them in evaluation order.',
          'Waveform: plots the output waveform for a sequence of input logic signals, showing timing; K-maps and HDL descriptions are also used.',
          'Representations convert into each other: truth table → expression → logic diagram; logic diagram → write expressions stage by stage → simplify → truth table; waveforms map to truth-table slots.',
        ],
        [
          '真理値表：入力変数の全組合せと出力を並べたもので、直感的かつ一意です。L = 1 の行ごとに最小項を書き、その和を取ると論理式になります。',
          '論理式：AND・OR・NOT の組合せで関係を表します（例 L = A′B′ + AB）。論理図：各演算をゲート記号に置き換え、演算順に接続した図です。',
          '波形図：入力の論理信号の変化に対する出力波形を示し、時間関係の観察に適します。ほかにカルノー図や HDL 記述もあります。',
          '表現間は相互変換できます：真理値表→論理式→論理図、論理図→段ごとに式を書く→簡単化→真理値表。波形図は時間区間ごとに真理値表と対応します。',
        ],
        [
          '진리표: 입력 변수의 모든 조합과 출력을 나열하며 직관적이고 유일합니다. L=1인 각 행에 최소항을 써서 더하면 논리식이 됩니다.',
          '논리식: AND·OR·NOT의 조합으로 관계를 표현합니다(예 L = A′B′ + AB). 논리도: 각 연산을 게이트 기호로 바꾸어 연산 순서대로 연결한 그림입니다.',
          '파형도: 입력 논리 신호의 변화에 대한 출력 파형을 그려 시간 관계를 보여 줍니다. 카르노 맵과 HDL 기술도 사용됩니다.',
          '표현들은 상호 변환됩니다: 진리표→논리식→논리도; 논리도→단계별 식→간소화→진리표; 파형도는 시간 구간별로 진리표와 대응합니다.',
        ],
      ),
    },
  ],
  figures: [
    {
      id: 'd1-signals',
      title: loc('模拟信号、数字信号与二进制计数波形', 'Analog vs digital signals and a binary counting waveform', 'アナログ信号・ディジタル信号と2進カウント波形', '아날로그·디지털 신호와 2진 계수 파형'),
      tag: 'waveform',
      points: locList(
        [
          '模拟信号在时间和数值上均连续（正弦波、三角波）；数字信号在时间和数值上均离散，只用高、低两种逻辑电平表示 1 和 0。',
          '数字信号便于存储、传输和处理；模拟量可经 A/D 转换器变成有限位二进制码（示意图中 3 V → 0000 0011）。',
          '4 位二进制计数波形中，最低位 2^0 每格翻转一次，2^1 每 2 格翻转一次，最高位 2^3（MSB）每 8 格翻转一次。',
        ],
        [
          'Analog signals are continuous in time and value (sine, triangle); digital signals are discrete, using only high and low logic levels for 1 and 0.',
          'Digital signals are easy to store, transmit and process; an A/D converter turns an analog voltage into a finite binary word (3 V → 0000 0011 in the sketch).',
          'In the 4-bit counting waveform, 2^0 (LSB) toggles every slot, 2^1 every 2 slots, and 2^3 (MSB) every 8 slots.',
        ],
        [
          'アナログ信号は時間・値ともに連続（正弦波・三角波）、ディジタル信号は時間・値ともに離散で、高・低2つの論理レベルだけを 1 と 0 に対応させます。',
          'ディジタル信号は記憶・伝送・処理に適し、A/D 変換器でアナログ電圧を有限ビットの2進コードにします（図では 3 V → 0000 0011）。',
          '4ビットのカウント波形では、2^0（LSB）が1区間ごと、2^1 が2区間ごと、2^3（MSB）が8区間ごとに反転します。',
        ],
        [
          '아날로그 신호는 시간과 값이 모두 연속(사인파, 삼각파)이고, 디지털 신호는 시간과 값이 모두 이산적이며 높음/낮음 두 논리 레벨만으로 1과 0을 나타냅니다.',
          '디지털 신호는 저장·전송·처리에 유리하며, A/D 변환기가 아날로그 전압을 유한 비트 2진 코드로 바꿉니다(그림에서 3 V → 0000 0011).',
          '4비트 계수 파형에서 2^0(LSB)은 한 구간마다, 2^1은 2구간마다, 2^3(MSB)은 8구간마다 반전합니다.',
        ],
      ),
    },
    {
      id: 'd1-pulse',
      title: loc('实际脉冲波形参数与占空比', 'Real pulse parameters and duty cycle', '実際のパルス波形の諸元とデューティ比', '실제 펄스 파형 파라미터와 듀티비'),
      tag: 'waveform',
      points: locList(
        [
          '实际脉冲不是理想方波：上升沿和下降沿需要有限时间，幅值 5.0 V 时以 10%（0.5 V）与 90%（4.5 V）定义上升时间 t_r 和下降时间 t_f。',
          '脉冲宽度 t_w 在幅值 50%（2.5 V）的两个时刻之间测量；周期 T 是两个相邻脉冲同一参考点之间的时间间隔。',
          '占空比 q = t_w/T × 100%：高电平 6 ms、低电平 10 ms 时，T = 16 ms，q = 6/16 × 100% = 37.5%。',
        ],
        [
          'A real pulse is not an ideal square wave: edges take finite time, so t_r and t_f are measured between 10% (0.5 V) and 90% (4.5 V) of the 5.0 V amplitude.',
          'Pulse width t_w is measured between the two 50% amplitude points (2.5 V); period T is the time between like reference points of adjacent pulses.',
          'Duty cycle q = t_w/T × 100%: with 6 ms high and 10 ms low, T = 16 ms and q = 6/16 × 100% = 37.5%.',
        ],
        [
          '実際のパルスは理想的な方形波ではなく、立ち上がり・立ち下がりに時間がかかります。振幅 5.0 V に対し 10%（0.5 V）と 90%（4.5 V）の間を t_r、t_f とします。',
          'パルス幅 t_w は振幅の 50%（2.5 V）になる2つの時刻の間で測ります。周期 T は隣り合うパルスの同じ基準点間の時間です。',
          'デューティ比 q = t_w/T × 100%。高レベル 6 ms、低レベル 10 ms なら T = 16 ms、q = 6/16 × 100% = 37.5% です。',
        ],
        [
          '실제 펄스는 이상적인 구형파가 아니며 상승·하강에 유한한 시간이 걸립니다. 진폭 5.0 V에 대해 10%(0.5 V)와 90%(4.5 V) 사이를 t_r, t_f로 정의합니다.',
          '펄스 폭 t_w는 진폭 50%(2.5 V)가 되는 두 시점 사이에서 측정하고, 주기 T는 인접한 펄스의 같은 기준점 사이 시간입니다.',
          '듀티비 q = t_w/T × 100%: 고레벨 6 ms, 저레벨 10 ms이면 T = 16 ms, q = 6/16 × 100% = 37.5%입니다.',
        ],
      ),
      formulas: [
        formula(String.raw`q=\frac{t_w}{T}\times100\%`, '占空比', 'Duty cycle', 'デューティ比', '듀티비'),
        formula(String.raw`t_r,t_f:\ 10\%\sim90\%\ \text{of amplitude}`, '上升/下降时间定义', 'Rise/fall time definition', '立ち上がり・立ち下がり時間の定義', '상승/하강 시간 정의'),
      ],
    },
    {
      id: 'd1-rep',
      title: loc('同一逻辑函数的四种表示', 'Four representations of one logic function', '同一論理関数の4つの表現', '같은 논리 함수의 네 가지 표현'),
      tag: 'block',
      points: locList(
        [
          '真值表列出全部输入组合与输出：L 在 00、11 时为 1，在 01、10 时为 0，对应最小项 m0 与 m3。',
          '逻辑表达式 L = A′B′ + AB 即同或 A⊙B；逻辑图用两个非门、两个与门和一个或门实现同样的关系。',
          '波形图把 A、B 随时间变化的电平与输出 L 对齐：t1 与 t4 两输入相同，L = 1；t2 与 t3 两输入不同，L = 0。四种表示描述同一函数。',
        ],
        [
          'The truth table lists all input combinations: L = 1 for 00 and 11, L = 0 for 01 and 10, giving minterms m0 and m3.',
          'The expression L = A′B′ + AB is XNOR (A⊙B); the logic diagram realizes it with two NOT gates, two AND gates and one OR gate.',
          'The waveform aligns A, B and L in time: inputs agree in t1 and t4, so L = 1; they differ in t2 and t3, so L = 0. All four describe the same function.',
        ],
        [
          '真理値表は全入力組合せと出力を並べます。00 と 11 で L = 1、01 と 10 で L = 0 となり、最小項 m0 と m3 に対応します。',
          '論理式 L = A′B′ + AB は XNOR（A⊙B）です。論理図では NOT 2個、AND 2個、OR 1個で同じ関係を実現します。',
          '波形図は A・B の時間変化と L を対応させます。t1 と t4 では入力が同じで L = 1、t2 と t3 では異なり L = 0 です。4表現は同一関数を表します。',
        ],
        [
          '진리표는 모든 입력 조합과 출력을 나열합니다. 00과 11에서 L=1, 01과 10에서 L=0이며 최소항 m0, m3에 해당합니다.',
          '논리식 L = A′B′ + AB는 XNOR(A⊙B)입니다. 논리도는 NOT 2개, AND 2개, OR 1개로 같은 관계를 구현합니다.',
          '파형도는 A, B의 시간 변화와 L을 맞춥니다. t1, t4에서는 입력이 같아 L=1, t2, t3에서는 달라 L=0입니다. 네 표현은 같은 함수를 나타냅니다.',
        ],
      ),
      formulas: [
        formula(String.raw`L=A'B'+AB=A\odot B=\sum m(0,3)`, '同或函数及最小项', 'XNOR function and minterms', 'XNOR 関数と最小項', 'XNOR 함수와 최소항'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`(N)_r=\sum_i K_i r^i`, 'r 进制按位权展开', 'r-ary expansion by weights', 'r 進数の位の重み展開', 'r진수 가중치 전개'),
    formula(String.raw`q=\frac{t_w}{T}\times100\%`, '占空比：脉冲宽度占周期的百分比', 'Duty cycle: pulse width over period', 'デューティ比：周期に対するパルス幅', '듀티비: 주기에 대한 펄스 폭'),
    formula(String.raw`[X]_{\text{补}}=2^n+X\ (X<0),\qquad [X]_{\text{补}}=[X]_{\text{原}}\ (X\ge0)`, 'n 位补码定义', 'n-bit twos complement', 'n ビット補碼の定義', 'n비트 2의 보수 정의'),
    formula(String.raw`A-B=A+(-B)`, '补码减法：化减为加，符号位参加运算', 'Twos-complement subtraction: add the negation', '補碼の減算：減算を加算に変換', '2의 보수 뺄셈: 뺄셈을 덧셈으로'),
    formula(String.raw`V=C_n\oplus C_{n-1}`, '溢出判断：最高位进位与次高位进位不同', 'Overflow: MSB carry differs from carry into MSB', 'オーバーフロー：最上位桁上がりと次上位桁上がりが異なる', '오버플로: 최상위 올림과 차상위 올림이 다름'),
    formula(String.raw`\text{余3码}=8421\text{BCD}+0011,\qquad G=B\oplus(B\!\gg\!1)`, '余 3 码与格雷码转换', 'Excess-3 and Gray-code conversion', '3余りコードとグレイコード変換', '엑세스-3 코드와 그레이 코드 변환'),
    formula(String.raw`L=A\oplus B=A'B+AB',\qquad L=A\odot B=A'B'+AB`, '异或与同或', 'XOR and XNOR', 'XOR と XNOR', 'XOR과 XNOR'),
  ],
  examples: [
    {
      title: loc('脉冲波形的占空比', 'Duty cycle of a periodic pulse', '周期的パルスのデューティ比', '주기 펄스의 듀티비'),
      problem: loc(
        '某周期性数字波形的高电平持续 6 ms，低电平持续 10 ms，求脉冲宽度、周期和占空比。',
        'A periodic digital waveform stays high for 6 ms and low for 10 ms. Find the pulse width, period and duty cycle.',
        'ある周期的ディジタル波形が高レベル 6 ms、低レベル 10 ms 続くとき、パルス幅・周期・デューティ比を求めよ。',
        '어떤 주기 디지털 파형이 고레벨 6 ms, 저레벨 10 ms 동안 유지된다. 펄스 폭, 주기, 듀티비를 구하라.',
      ),
      steps: [
        {
          text: loc('脉冲宽度是高电平持续时间，周期为高、低电平时间之和。', 'Pulse width is the high time; the period is the sum of high and low times.', 'パルス幅は高レベル持续时间、周期は高・低レベルの時間の和です。', '펄스 폭은 고레벨 지속 시간이고, 주기는 고·저레벨 시간의 합입니다.'),
          tex: String.raw`t_w=6\,\mathrm{ms},\qquad T=6+10=16\,\mathrm{ms}`,
        },
        {
          text: loc('代入占空比公式并化为百分数。', 'Substitute into the duty-cycle formula and convert to a percentage.', 'デューティ比の式に代入して百分率にします。', '듀티비 공식에 대입하여 백분율로 바꿉니다.'),
          tex: String.raw`q=\frac{t_w}{T}\times100\%=\frac{6}{16}\times100\%=37.5\%`,
        },
      ],
      answerTex: String.raw`t_w=6\,\mathrm{ms},\quad T=16\,\mathrm{ms},\quad q=37.5\%`,
    },
    {
      title: loc('数制与常用代码转换', 'Number-system and code conversion', '記数法と代表コードの変換', '수 체계와 주요 코드 변환'),
      problem: loc(
        '将十进制数 (37)D 转换为二进制数和十六进制数；把十进制数 26 写成 8421 BCD 码与余 3 码；求二进制 0110 对应的格雷码。',
        'Convert (37)D to binary and hexadecimal; write decimal 26 in 8421 BCD and excess-3; find the Gray code of binary 0110.',
        '10進数 (37)D を2進数と16進数に変換せよ。10進数 26 を 8421 BCD と3余りコードで表せ。2進数 0110 のグレイコードを求めよ。',
        '(37)D를 2진수와 16진수로 변환하고, 10진수 26을 8421 BCD와 엑세스-3 코드로 쓰며, 2진수 0110의 그레이 코드를 구하라.',
      ),
      steps: [
        {
          text: loc('整数除 2 取余、逆序排列；二进制从右向左每 4 位一组转十六进制。', 'Divide by 2 and read remainders bottom-up; group binary bits by 4 from the right for hex.', '2で割った余りを逆順に並べ、2進数を右から4ビットずつ区切って16進にします。', '2로 나눈 나머지를 역순으로 읽고, 2진수를 오른쪽부터 4비트씩 묶어 16진수로 바꿉니다.'),
          tex: String.raw`(37)_D=(100101)_B=(25)_H`,
        },
        {
          text: loc('BCD 码逐位转换；余 3 码在每位 BCD 上加 0011。', 'Encode each decimal digit in BCD; add 0011 to each digit for excess-3.', 'BCD は桁ごとに変換し、3余りコードは各桁に 0011 を加えます。', 'BCD는 자리마다 변환하고, 엑세스-3는 각 자리에 0011을 더합니다.'),
          tex: String.raw`26\to \underline{0010}\ \underline{0110}_{\rm BCD}\ \xrightarrow{+0011}\ \underline{0101}\ \underline{1001}_{\rm 余3}`,
        },
        {
          text: loc('格雷码最高位与二进制相同，其余位为相邻两位异或：0, 0⊕1=1, 1⊕1=0, 1⊕0=1。', 'Keep the MSB; each other Gray bit is the XOR of adjacent binary bits: 0, 0⊕1=1, 1⊕1=0, 1⊕0=1.', 'グレイコードの最上位は2進数と同じで、他のビットは隣り合う2ビットの XOR です：0, 0⊕1=1, 1⊕1=0, 1⊕0=1。', '그레이 코드 최상위는 2진수와 같고, 나머지는 인접한 두 비트의 XOR입니다: 0, 0⊕1=1, 1⊕1=0, 1⊕0=1.'),
          tex: String.raw`0110\ \Rightarrow\ G=0101`,
        },
      ],
      answerTex: String.raw`(37)_D=(100101)_B=(25)_H,\quad 26_{\rm BCD}=0010\,0110,\quad 26_{\rm 余3}=0101\,1001,\quad G(0110)=0101`,
    },
    {
      title: loc('4 位补码减法与溢出', '4-bit twos-complement subtraction and overflow', '4ビット補碼の減算とオーバーフロー', '4비트 2의 보수 뺄셈과 오버플로'),
      problem: loc(
        '用 4 位补码计算 5 − 2；再判断 4 位补码计算 5 + 7 是否溢出。',
        'Use 4-bit twos complement to compute 5 − 2, and determine whether 5 + 7 overflows in 4 bits.',
        '4ビット補碼で 5 − 2 を計算し、4ビット補碼で 5 + 7 がオーバーフローするか判定せよ。',
        '4비트 2의 보수로 5 − 2를 계산하고, 4비트 2의 보수로 5 + 7이 오버플로되는지 판별하라.',
      ),
      steps: [
        {
          text: loc('把减法变为加上减数的补码：−2 的原码 1010，反码 1101，补码 1110。', 'Turn subtraction into adding the negation: for −2, sign-magnitude 1010, ones-complement 1101, twos-complement 1110.', '減算を負数の補碼との加算にします。−2 は原碼 1010、反碼 1101、補碼 1110 です。', '뺄셈을 음수의 2의 보수 덧셈으로 바꿉니다. −2는 부호-절댓값 1010, 1의 보수 1101, 2의 보수 1110입니다.'),
          tex: String.raw`(5-2)_{\text{补}}=0101+1110=(1)\,0011`,
        },
        {
          text: loc('最高位进位自动丢弃，结果为 0011，即 +3，运算正确。', 'Discard the carry out of the MSB; the result 0011 is +3, which is correct.', '最上位の桁上がりは捨て、結果 0011 は +3 で正しいです。', '최상위 올림은 버리면 결과 0011은 +3으로 올바릅니다.'),
          tex: String.raw`0101+1110=0011=(+3)_D`,
        },
        {
          text: loc('5 与 7 均为正数，而 4 位补码正数最大为 +7；0101 + 0111 = 1100，符号位变为 1，产生溢出。', 'Both 5 and 7 are positive, but 4-bit twos complement holds at most +7; 0101 + 0111 = 1100 has sign bit 1, so it overflows.', '5 と 7 はともに正ですが、4ビット補碼の正の最大は +7 です。0101 + 0111 = 1100 は符号ビットが 1 となりオーバーフローです。', '5와 7은 모두 양수이지만 4비트 2의 보수의 양수 최댓값은 +7입니다. 0101 + 0111 = 1100은 부호 비트가 1이 되어 오버플로입니다.'),
          tex: String.raw`0101+0111=1100,\qquad V=C_4\oplus C_3=0\oplus1=1`,
        },
      ],
      answerTex: String.raw`5-2=0011=(+3)_D;\qquad 5+7=1100\ \text{溢出（需位扩展）}`,
    },
  ],
};

export default lecture;
