import type { ComponentDoc } from '../../types';

const adder: ComponentDoc = {
  id: 'adder',
  course: 'digital',
  category: 'combinational',
  chapter: 'digital-4',
  order: 39,
  level: 'core',
  name: { zh: '加法器（半加器与全加器）', en: 'Binary Adder (Half & Full Adder)', ja: '加算器（半加算器・全加算器）', ko: '가산기(반가산기·전가산기)' },
  alias: { zh: '半加器 / 全加器 / 74LS283 / 4 位超前进位加法器', en: 'Half adder / Full adder / 74LS283 / 4-bit carry-lookahead adder', ja: '半加算器 / 全加算器 / 74LS283 / 4 ビット桁上げ先見加算器', ko: '반가산기 / 전가산기 / 74LS283 / 4비트 캐리 룩어헤드 가산기' },
  symbol: 'adder',
  tagline: {
    zh: '数字系统的心算担当：把两个二进制数逐位相加，并把进位一路传下去。',
    en: 'The arithmetic workhorse of digital systems: adds two binary numbers bit by bit and carries into the next column.',
    ja: 'ディジタルシステムの計算役。2 進数の各桁を足し、桁上げを次の桁へ伝えます。',
    ko: '디지털 시스템의 계산 담당: 두 2진수를 비트별로 더하고 자리올림을 다음 자리로 전달합니다.',
  },
  analogy: {
    zh: '列竖式做加法时，你从个位开始，把两个数字和刚才的进位加在一起：满 2 就写 0 并向高位进 1。半加器像只算最低位的那一步——它不管低位有没有进位；全加器则多了一个进位输入，能站在中间任何一位上。把全加器首尾串起来，就像接力赛：进位从最低位一棒一棒跑到最高位。',
    en: 'Think of binary addition the way you do column addition by hand: start at the rightmost column, add the two digits plus any carry from the column before, write down the sum digit, and pass a carry of 1 left whenever the total reaches 2. A half adder is the special case for the very first column, with no carry coming in; a full adder adds a carry input so it can serve any middle column. Chain full adders together and the carry becomes a baton passed from the least significant bit to the most significant one.',
    ja: '筆算の足し算と同じです。一番右の桁から、2 つの数字と下の桁からの桁上げを足し、合計が 2 に達したら 0 を書いて左の桁へ 1 を上げます。半加算器は下からの桁上げがない最初の桁専用の回路で、全加算器は桁上げ入力を持つので途中のどの桁でも使えます。全加算器を鎖のようにつなぐと、桁上げは最下位ビットから最上位ビットへリレーのように受け渡されます。',
    ko: '손으로 하는 세로셈을 떠올려 보세요. 가장 오른쪽 자리부터 두 숫자와 아랫자리에서 올라온 자리올림을 더해, 합이 2가 되면 0을 쓰고 왼쪽 자리로 1을 올립니다. 반가산기는 아래에서 올라오는 자리올림이 없는 맨 첫 자리 전용 회로이고, 전가산기는 자리올림 입력이 있어 중간의 어느 자리든 맡을 수 있습니다. 전가산기를 줄줄이 연결하면 자리올림이 최하위 비트에서 최상위 비트까지 릴레이처럼 전달됩니다.',
  },
  overview: {
    zh: '加法器是执行二进制加法的组合逻辑电路：半加器只把两个 1 位二进制数相加，输出本位和 S 与进位 C，不考虑低位进位；全加器再多一个进位输入 Cin，同时产生和 S 与进位输出 Co。把多位全加器级联就得到多位加法器；74LS283 把 4 个全加器和片内超前进位网络集成在一片 16 脚芯片里，输入两个 4 位数 A、B 与进位 C0，输出 4 位和 S3～S0 与进位 C4。它是 CPU 算术逻辑单元（ALU）、地址生成和计数器的核心。关键提醒：半加器没有进位输入，只能用于最低位；74LS283 的 C4 只表示 4 位无符号加法是否超出 15，并不能单独当作有符号补码的溢出标志。',
    en: 'An adder is the combinational circuit that performs binary addition. A half adder adds two 1-bit numbers and outputs a sum S and a carry C while ignoring any carry from a lower bit; a full adder adds a third input Cin so it produces a sum and a carry-out Co for any bit position. Chaining full adders gives a multi-bit adder, and the 74LS283 packs four full adders plus an internal carry-lookahead network into one 16-pin chip: it adds two 4-bit words A and B with a carry-in C0 and produces the 4-bit sum S3–S0 and carry-out C4. Adders sit at the heart of CPU arithmetic logic units (ALUs), address generation, and counters. Two cautions: a half adder has no carry-in and suits only the least significant bit, and C4 only tells you that unsigned 4-bit addition exceeded 15 — it is not by itself the signed two’s-complement overflow flag.',
    ja: '加算器は 2 進数の足し算を行う組合せ論理回路です。半加算器は 2 つの 1 ビット 2 進数を足し、下位からの桁上げを考えずに和 S と桁上げ C を出します。全加算器は桁上げ入力 Cin をもう 1 つ持ち、どの桁でも和 S と桁上げ出力 Co を生成できます。全加算器を多段に接続すれば複数ビットの加算器になり、74LS283 は 4 個の全加算器と内部の桁上げ先見回路を 16 ピンの 1 チップに収めています。2 つの 4 ビット数 A・B と桁上げ入力 C0 を加え、4 ビットの和 S3〜S0 と桁上げ出力 C4 を出します。CPU の演算装置（ALU）、アドレス生成、カウンタの中核です。注意点は 2 つあります。半加算器には桁上げ入力がないので最下位ビット専用であること、そして C4 は 4 ビット符号なし加算が 15 を超えたことを示すだけで、それ単独では符号付き 2 の補数のオーバーフローフラグにならないことです。',
    ko: '가산기는 2진수 덧셈을 수행하는 조합 논리 회로입니다. 반가산기는 아래 자리에서 올라오는 자리올림을 고려하지 않고 1비트 2진수 두 개를 더해 합 S와 자리올림 C를 출력합니다. 전가산기는 자리올림 입력 Cin이 하나 더 있어 어느 자리에서든 합 S와 자리올림 출력 Co를 만들 수 있습니다. 전가산기를 여러 단으로 연결하면 다비트 가산기가 되고, 74LS283은 전가산기 4개와 내부 캐리 룩어헤드 회로를 16핀 칩 하나에 담았습니다. 4비트 수 A, B와 자리올림 입력 C0을 더해 4비트 합 S3~S0과 자리올림 출력 C4를 냅니다. CPU 산술논리장치(ALU), 주소 생성, 카운터의 핵심입니다. 주의할 점이 두 가지 있습니다. 반가산기는 자리올림 입력이 없어 최하위 비트에만 쓰이며, C4는 4비트 부호 없는 덧셈이 15를 넘었는지를 알려 줄 뿐 그 자체로 부호 있는 2의 보수 오버플로 플래그가 아닙니다.',
  },
  principle: [
    {
      title: { zh: '① 半加器：两个 1 位相加，S=A⊕B，C=AB', en: '① Half adder: adding two bits, S = A⊕B and C = AB', ja: '① 半加算器：1 ビット同士の加算、S = A⊕B、C = AB', ko: '① 반가산기: 1비트 두 개의 덧셈, S=A⊕B, C=AB' },
      text: {
        zh: '先看两个 1 位二进制数相加：0+0=0、0+1=1、1+0=1、1+1=10（写 0 进 1）。把本位和记作 S、向高位的进位记作 C，真值表只有 4 行；观察可知，S 在 A、B 恰好一个为 1 时为 1，即异或 $S=A\\oplus B$；C 只在 A、B 同时为 1 时为 1，即 $C=AB$。电路只需 1 个异或门和 1 个与门，所以叫“半”加器——它缺少接收低位进位的输入端，只能胜任最低位。',
        en: 'Start with two 1-bit numbers: 0+0=0, 0+1=1, 1+0=1, and 1+1=10 (write 0, carry 1). Call the sum bit S and the carry to the next column C; the truth table has just four rows. S is 1 when exactly one of A and B is 1, which is the XOR $S = A \\oplus B$; C is 1 only when both are 1, which is the AND $C = AB$. The circuit needs only one XOR gate and one AND gate, which is why it is a “half” adder: it lacks an input for a carry from a lower column and can serve only the least significant bit.',
        ja: 'まず 1 ビット同士の足し算を考えます。0+0=0、0+1=1、1+0=1、1+1=10（0 を書いて 1 を上げる）です。和のビットを S、上の桁への桁上げを C とすると、真理値表は 4 行だけです。S は A と B のちょうど一方が 1 のとき 1 なので排他的論理和 $S = A \\oplus B$、C は両方が 1 のときだけ 1 なので論理積 $C = AB$ です。回路は XOR ゲート 1 個と AND ゲート 1 個だけで済みます。下の桁からの桁上げを受ける入力がないため「半」加算器と呼ばれ、最下位ビット専用です。',
        ko: '먼저 1비트끼리의 덧셈을 봅시다. 0+0=0, 0+1=1, 1+0=1, 1+1=10(0을 쓰고 1을 올림)입니다. 합 비트를 S, 윗자리로의 자리올림을 C라 하면 진리표는 네 줄뿐입니다. S는 A와 B 중 정확히 하나만 1일 때 1이므로 배타적 논리합 $S=A\\oplus B$이고, C는 둘 다 1일 때만 1이므로 논리곱 $C=AB$입니다. 회로는 XOR 게이트 하나와 AND 게이트 하나면 충분합니다. 아래 자리에서 올라오는 자리올림을 받는 입력이 없어 ‘반’가산기라 부르며, 최하위 비트만 맡을 수 있습니다.',
      },
    },
    {
      title: { zh: '② 全加器：再加上低位进位 Cin', en: '② Full adder: adding the incoming carry Cin', ja: '② 全加算器：下位からの桁上げ Cin も加える', ko: '② 전가산기: 아래 자리 자리올림 Cin까지 더한다' },
      text: {
        zh: '中间位还要加上低位送来的进位 Cin，于是每行有 A、B、Cin 三个输入。把 A 与 B 先异或得 $P=A\\oplus B$，再与 Cin 异或得到本位和 $S=A\\oplus B\\oplus C_{in}$：三个输入中有奇数个 1 时 S 为 1。进位输出 $C_{out}$ 在三个输入中至少两个为 1 时为 1（多数表决），所以 $C_{out}=AB+C_{in}(A\\oplus B)=AB+BC_{in}+AC_{in}$。门级实现用 2 个异或门、2 个与门和 1 个或门：第一个异或算 $A\\oplus B$，两个与门分别算 $AB$ 和 $(A\\oplus B)C_{in}$，或门把它们合成 $C_{out}$。例如 A=1、B=0、Cin=1 时，S=0、Cout=1，即 1+0+1=10₂。',
        en: 'A middle column must also add the carry Cin from the column below, so each row has three inputs: A, B, and Cin. XOR A with B first to get $P = A \\oplus B$, then XOR with Cin to get the sum $S = A \\oplus B \\oplus C_{in}$: S is 1 when an odd number of the three inputs are 1. The carry-out $C_{out}$ is 1 when at least two of the three inputs are 1 (a majority vote), so $C_{out} = AB + C_{in}(A \\oplus B) = AB + BC_{in} + AC_{in}$. The gate-level circuit uses two XOR gates, two AND gates, and one OR gate: the first XOR forms $A \\oplus B$, the AND gates form $AB$ and $(A \\oplus B)C_{in}$, and the OR combines them into $C_{out}$. For example, A = 1, B = 0, Cin = 1 gives S = 0 and Cout = 1, which is 1+0+1 = 10₂.',
        ja: '途中の桁では、下の桁から来る桁上げ Cin も足す必要があるので、各行は A・B・Cin の 3 入力になります。まず A と B の XOR で $P = A \\oplus B$ を作り、さらに Cin と XOR して和 $S = A \\oplus B \\oplus C_{in}$ を得ます。3 入力のうち 1 の個数が奇数なら S = 1 です。桁上げ出力 $C_{out}$ は 3 入力のうち少なくとも 2 つが 1 のとき（多数決）に 1 なので、$C_{out} = AB + C_{in}(A \\oplus B) = AB + BC_{in} + AC_{in}$ です。ゲート構成は XOR 2 個、AND 2 個、OR 1 個で、最初の XOR で $A \\oplus B$、2 つの AND で $AB$ と $(A \\oplus B)C_{in}$、OR でそれらを $C_{out}$ にまとめます。例えば A = 1、B = 0、Cin = 1 なら S = 0、Cout = 1 で、1+0+1 = 10₂ です。',
        ko: '중간 자리는 아래 자리에서 올라온 자리올림 Cin까지 더해야 하므로, 각 행에는 A, B, Cin 세 입력이 있습니다. 먼저 A와 B를 XOR해 $P=A\\oplus B$를 만들고, 다시 Cin과 XOR해 합 $S=A\\oplus B\\oplus C_{in}$을 얻습니다. 세 입력 중 1이 홀수 개일 때 S=1입니다. 자리올림 출력 $C_{out}$은 세 입력 중 적어도 둘이 1일 때(다수결) 1이므로 $C_{out}=AB+C_{in}(A\\oplus B)=AB+BC_{in}+AC_{in}$입니다. 게이트 수준 구현은 XOR 2개, AND 2개, OR 1개입니다. 첫 XOR이 $A\\oplus B$를 만들고, 두 AND가 $AB$와 $(A\\oplus B)C_{in}$을 만들며, OR가 이를 $C_{out}$으로 합칩니다. 예를 들어 A=1, B=0, Cin=1이면 S=0, Cout=1로 1+0+1=10₂입니다.',
      },
    },
    {
      title: { zh: '③ 进位生成与传播：超前进位的核心', en: '③ Carry generate and propagate: the heart of lookahead', ja: '③ 桁上げ生成と伝播：桁上げ先見の核心', ko: '③ 자리올림 생성과 전파: 캐리 룩어헤드의 핵심' },
      text: {
        zh: '把全加器直接串起来时，高位的进位必须等低位算完，位数一多就像多米诺骨牌一样慢。超前进位定义每位的“进位生成”$G_i=A_iB_i$ 和“进位传播”$P_i=A_i\\oplus B_i$：无论低位如何，只要 $A_i=B_i=1$ 这一位就必然产生进位；若 $A_i\\ne B_i$，这一位会把低位进位原样传上去。于是 $C_{i+1}=G_i+P_iC_i$。把 4 位展开，例如 $C_4=G_3+P_3G_2+P_3P_2G_1+P_3P_2P_1G_0+P_3P_2P_1P_0C_0$，右边只含各输入位和 C0，不再依赖中间进位，用两级与-或门就能并行算出所有进位，求和则用 $S_i=P_i\\oplus C_i$。',
        en: 'If you simply chain full adders, each higher carry must wait for the lower stages, which becomes slow like falling dominoes as words get wider. Carry lookahead avoids the wait by defining, for each bit, a carry generate $G_i = A_iB_i$ and a carry propagate $P_i = A_i \\oplus B_i$: if $A_i = B_i = 1$, the bit creates a carry no matter what came in; if $A_i \\ne B_i$, it passes the incoming carry straight through. Hence $C_{i+1} = G_i + P_iC_i$. Expanding four bits gives, for example, $C_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0C_0$: the right side uses only the input bits and C0, not the intermediate carries, so two-level AND-OR logic computes every carry in parallel, and the sum is $S_i = P_i \\oplus C_i$.',
        ja: '全加算器をそのまま鎖状につなぐと、上位の桁上げは下位の計算が終わるまで待たされ、ビット数が増えるほどドミノ倒しのように遅くなります。桁上げ先見では、各ビットに「桁上げ生成」$G_i = A_iB_i$ と「桁上げ伝播」$P_i = A_i \\oplus B_i$ を定義します。$A_i = B_i = 1$ なら下位の状態によらずその桁が桁上げを生み、$A_i \\ne B_i$ なら下位からの桁上げをそのまま上へ通します。したがって $C_{i+1} = G_i + P_iC_i$ です。4 ビットに展開すると、例えば $C_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0C_0$ となり、右辺は入力ビットと C0 だけを含み、途中の桁上げに依存しません。2 段の AND-OR 回路で全桁上げを並列に計算でき、和は $S_i = P_i \\oplus C_i$ で求めます。',
        ko: '전가산기를 그냥 사슬처럼 연결하면 상위 자리올림은 하위 계산이 끝날 때까지 기다려야 해서, 비트 수가 늘수록 도미노처럼 느려집니다. 캐리 룩어헤드는 각 비트에 ‘자리올림 생성’ $G_i=A_iB_i$와 ‘자리올림 전파’ $P_i=A_i\\oplus B_i$를 정의해 이 기다림을 없앱니다. $A_i=B_i=1$이면 아래 자리와 무관하게 그 비트가 자리올림을 만들고, $A_i\\ne B_i$이면 아래에서 온 자리올림을 그대로 위로 넘깁니다. 따라서 $C_{i+1}=G_i+P_iC_i$입니다. 4비트로 펼치면 예를 들어 $C_4=G_3+P_3G_2+P_3P_2G_1+P_3P_2P_1G_0+P_3P_2P_1P_0C_0$이 되어, 오른쪽은 입력 비트와 C0만으로 이루어지고 중간 자리올림에 의존하지 않습니다. 2단 AND-OR 회로로 모든 자리올림을 병렬 계산하고, 합은 $S_i=P_i\\oplus C_i$로 구합니다.',
      },
    },
    {
      title: { zh: '④ 多位加法与 74LS283：片内超前、片间串行', en: '④ Multi-bit addition and the 74LS283: lookahead inside, ripple between chips', ja: '④ 多ビット加算と 74LS283：チップ内は先見、チップ間はリプル', ko: '④ 다비트 덧셈과 74LS283: 칩 안은 룩어헤드, 칩 사이는 리플' },
      text: {
        zh: '把 4 个全加器按位并联、进位首尾相接，就是串行进位加法器：C0 进入最低位，C1 送下一位……直到 C4，结构简单但最坏情况下进位要穿过 4 级。74LS283 在片内用超前进位网络同时产生 C1、C2、C3、C4，对外仍是 9 个数据输入（A3～A0、B3～B0、C0）和 5 个输出（S3～S0、C4），完成 $C_4S_3S_2S_1S_0=A+B+C_0$（无符号数范围 0～31）。例如 A=1011₂（11），B=0110₂（6），C0=1，则和为 11+6+1=18=10010₂，所以 C4=1、S3S2S1S0=0010。要用 8 位，可把两片级联：低片算低 4 位，其 C4 接高片的 C0，高片输出高 4 位和最终进位；注意片内超前进位，片间仍是串行进位。',
        en: 'Place four full adders side by side with their carries chained and you get a ripple-carry adder: C0 enters the lowest bit, C1 feeds the next, and so on up to C4. It is simple, but in the worst case the carry must travel through all four stages. The 74LS283 instead computes C1–C4 inside with a lookahead network, while externally it still offers nine data inputs (A3–A0, B3–B0, C0) and five outputs (S3–S0, C4), performing $C_4S_3S_2S_1S_0 = A + B + C_0$ as an unsigned value from 0 to 31. For example, with A = 1011₂ (11), B = 0110₂ (6), and C0 = 1, the total is 11+6+1 = 18 = 10010₂, so C4 = 1 and S3S2S1S0 = 0010. For 8 bits, cascade two chips: the low chip handles the low nibble, its C4 drives the high chip’s C0, and the high chip supplies the upper sum bits and final carry. Remember that the lookahead is inside each chip; between chips the carry still ripples from C4 to C0.',
        ja: '4 個の全加算器を並べ、桁上げを順につなぐと桁上げ伝播（リプルキャリー）加算器になります。C0 が最下位に入り、C1 が次の位へ、と C4 まで続きます。構造は簡単ですが、最悪の場合には桁上げが 4 段すべてを通ります。74LS283 は内部の桁上げ先見回路で C1〜C4 を同時に作り、外部からは 9 本のデータ入力（A3〜A0、B3〜B0、C0）と 5 本の出力（S3〜S0、C4）を持ち、$C_4S_3S_2S_1S_0 = A + B + C_0$ を符号なし 0〜31 の範囲で実行します。例えば A = 1011₂（11）、B = 0110₂（6）、C0 = 1 なら合計は 11+6+1 = 18 = 10010₂ なので、C4 = 1、S3S2S1S0 = 0010 です。8 ビットにするには 2 個をカスケードします。下位チップが下 4 ビットを計算し、その C4 を上位チップの C0 に接続すると、上位チップが上 4 ビットと最終桁上げを出します。桁上げ先見は各チップ内部の話で、チップ間は C4 から C0 へのリプル伝播になる点に注意します。',
        ko: '전가산기 4개를 나란히 놓고 자리올림을 차례로 연결하면 리플 캐리 가산기가 됩니다. C0이 최하위 비트로 들어가고 C1이 다음 자리로, 이런 식으로 C4까지 이어집니다. 구조는 간단하지만 최악의 경우 자리올림이 네 단을 모두 통과해야 합니다. 74LS283은 내부 캐리 룩어헤드 회로로 C1~C4를 동시에 만들며, 외부적으로는 데이터 입력 9개(A3~A0, B3~B0, C0)와 출력 5개(S3~S0, C4)를 제공해 $C_4S_3S_2S_1S_0=A+B+C_0$을 부호 없는 0~31 범위에서 수행합니다. 예를 들어 A=1011₂(11), B=0110₂(6), C0=1이면 합은 11+6+1=18=10010₂이므로 C4=1, S3S2S1S0=0010입니다. 8비트로 만들려면 두 칩을 캐스케이드합니다. 하위 칩이 아래 4비트를 계산하고 그 C4를 상위 칩의 C0에 연결하면, 상위 칩이 위 4비트와 최종 자리올림을 냅니다. 룩어헤드는 칩 내부 이야기이고 칩 사이는 C4에서 C0로 리플 전달된다는 점을 기억하세요.',
      },
    },
    {
      title: { zh: '⑤ 不止于加法：ALU、地址与码制转换', en: '⑤ Beyond addition: ALUs, addresses, and code conversion', ja: '⑤ 足し算だけではない：ALU・アドレス・コード変換', ko: '⑤ 덧셈을 넘어: ALU, 주소, 코드 변환' },
      text: {
        zh: '加法器不只做“加法”。在 ALU 中，把 B 的每一位先经过异或门与“加/减控制”信号异或，再令 C0=1，就得到补码减法 $A-B=A+\\overline{B}+1$；同一套加法器即可完成加、减和比较。CPU 的取指地址 PC+1、基址加偏移、计数器和相位累加器（如 DDS）都在反复做加法；乘法器用“移位相加”实现；全加器的 S 输出还是三个输入的奇偶校验位，可级联做奇偶校验。74LS283 还可把 8421 BCD 码加 0011 转成余 3 码，这是课程中的经典应用。设计时若做多位加法，最低位在无外部进位时可用半加器，其余位必须用全加器；对时间敏感的系统则要评估进位链延迟或外加超前进位电路。',
        en: 'Adders do more than plain addition. In an ALU, XOR each bit of B with an add/subtract control signal and set C0 = 1, and the same adder computes the two’s-complement subtraction $A - B = A + \\overline{B} + 1$, so one adder handles addition, subtraction, and comparison. Program-counter increments (PC+1), base-plus-offset addressing, counters, and phase accumulators in DDS all add repeatedly; multipliers use shift-and-add; and the full adder’s S output is already the odd-parity bit of its three inputs, so adders can be chained for parity generation and checking. The 74LS283 also converts 8421 BCD to excess-3 code by adding 0011, a classic course example. When designing wider adders, the least significant bit may use a half adder if no external carry exists, but every higher bit must use a full adder; for timing-critical systems, evaluate the carry-chain delay or add external lookahead.',
        ja: '加算器は単なる足し算だけに使うものではありません。ALU では、B の各ビットを加減算制御信号と XOR し、C0 = 1 にすると、同じ加算器で 2 の補数の減算 $A - B = A + \\overline{B} + 1$ ができます。1 つの加算器で加算・減算・比較をこなせます。プログラムカウンタの PC+1、ベースアドレス＋オフセット、カウンタ、DDS の位相アキュムレータはどれも繰り返し加算を行い、乗算器は「シフトして加算」で作ります。全加算器の S 出力は 3 入力の奇数パリティそのものなので、連ねてパリティ生成・検査にも使えます。74LS283 で 8421 BCD コードに 0011 を足して余 3 コードに変換するのは授業の定番応用です。多ビット加算器を設計するときは、外部からの桁上げがなければ最下位に半加算器を使えますが、それより上の桁はすべて全加算器が必要です。時間に厳しい系では桁上げ連鎖の遅延を見積もるか、外付けの先見回路を追加します。',
        ko: '가산기는 단순한 덧셈만 하는 부품이 아닙니다. ALU에서는 B의 각 비트를 가산/감산 제어 신호와 XOR한 뒤 C0=1로 두면, 같은 가산기로 2의 보수 뺄셈 $A-B=A+\\overline{B}+1$을 수행할 수 있어 하나의 가산기가 덧셈, 뺄셈, 비교를 모두 맡습니다. 프로그램 카운터 증가(PC+1), 기준 주소+오프셋, 카운터, DDS의 위상 누산기는 모두 덧셈을 반복하며, 곱셈기는 ‘시프트 후 더하기’로 만듭니다. 전가산기의 S 출력은 이미 세 입력의 홀수 패리티이므로 이어 붙여 패리티 생성·검사에 쓸 수 있습니다. 74LS283으로 8421 BCD 코드에 0011을 더해 엑세스-3 코드로 바꾸는 것도 수업의 고전적인 응용입니다. 더 넓은 가산기를 설계할 때는 외부 자리올림이 없으면 최하위 비트에 반가산기를 쓸 수 있지만, 그 위의 모든 비트에는 전가산기가 필요합니다. 타이밍이 중요한 시스템에서는 자리올림 연쇄 지연을 따져 보거나 외부 룩어헤드 회로를 추가하세요.',
      },
    },
  ],
  pins: [
    {
      name: 'A3–A0',
      role: {
        zh: '被加数 A 的 4 位输入：A0 为最低位（引脚 5）、A3 为最高位（引脚 12），中间的 A1、A2 为引脚 3、14（TI 手册把最低位标作 A1）。',
        en: '4-bit augend A: A0 is the LSB (pin 5), A3 the MSB (pin 12), and A1, A2 are pins 3 and 14 (TI datasheets label the LSB as A1).',
        ja: '被加数 A の 4 ビット入力。A0 が最下位（ピン 5）、A3 が最上位（ピン 12）で、A1・A2 はピン 3・14 です（TI のデータシートでは最下位を A1 と表記）。',
        ko: '피가수 A의 4비트 입력. A0이 최하위(5번 핀), A3이 최상위(12번 핀)이고 A1, A2는 3번, 14번 핀입니다(TI 데이터시트는 최하위를 A1으로 표기).',
      },
    },
    {
      name: 'B3–B0',
      role: {
        zh: '加数 B 的 4 位输入：B0 为最低位（引脚 6）、B3 为最高位（引脚 11），中间的 B1、B2 为引脚 2、15。',
        en: '4-bit addend B: B0 is the LSB (pin 6), B3 the MSB (pin 11), and B1, B2 are pins 2 and 15.',
        ja: '加数 B の 4 ビット入力。B0 が最下位（ピン 6）、B3 が最上位（ピン 11）で、B1・B2 はピン 2・15 です。',
        ko: '가수 B의 4비트 입력. B0이 최하위(6번 핀), B3이 최상위(11번 핀)이고 B1, B2는 2번, 15번 핀입니다.',
      },
    },
    {
      name: 'C0',
      role: {
        zh: '最低位进位输入（引脚 7）：做普通 4 位加法时接地（0），做带进位加法或补码减法时接 1；不可悬空。',
        en: 'Carry input to the least significant bit (pin 7): tie to ground (0) for a plain 4-bit add, or to 1 for add-with-carry and two’s-complement subtraction; never leave it floating.',
        ja: '最下位への桁上げ入力（ピン 7）。通常の 4 ビット加算ではグラウンド（0）、桁上げ付き加算や 2 の補数の減算では 1 に接続します。未接続にしてはいけません。',
        ko: '최하위 비트로 들어가는 자리올림 입력(7번 핀). 일반 4비트 덧셈에서는 접지(0), 자리올림 포함 덧셈이나 2의 보수 뺄셈에서는 1에 연결하며 부유 상태로 두면 안 됩니다.',
      },
    },
    {
      name: 'S3–S0',
      role: {
        zh: '4 位和输出：S0 为最低位（引脚 4）、S3 为最高位（引脚 10），中间的 S1、S2 为引脚 1、13。',
        en: '4-bit sum outputs: S0 is the LSB (pin 4), S3 the MSB (pin 10), and S1, S2 are pins 1 and 13.',
        ja: '4 ビットの和出力。S0 が最下位（ピン 4）、S3 が最上位（ピン 10）で、S1・S2 はピン 1・13 です。',
        ko: '4비트 합 출력. S0이 최하위(4번 핀), S3이 최상위(10번 핀)이고 S1, S2는 1번, 13번 핀입니다.',
      },
    },
    {
      name: 'C4',
      role: {
        zh: '最高位进位输出（引脚 9）：无符号加法结果达到或超过 16 时为 1；8 位级联时接高位片的 C0。',
        en: 'Carry output from the most significant bit (pin 9): 1 when the unsigned sum reaches or exceeds 16; in an 8-bit cascade it drives the high chip’s C0.',
        ja: '最上位からの桁上げ出力（ピン 9）。符号なしの和が 16 以上になると 1 になり、8 ビットのカスケードでは上位チップの C0 に接続します。',
        ko: '최상위 비트에서 나오는 자리올림 출력(9번 핀). 부호 없는 합이 16 이상이면 1이 되고, 8비트 캐스케이드에서는 상위 칩의 C0에 연결합니다.',
      },
    },
    {
      name: 'VCC',
      role: {
        zh: '电源正极（引脚 16）：74LS 系列接 +5 V，通常就近接 100 nF 去耦电容到地。',
        en: 'Positive supply (pin 16): +5 V for the 74LS family, normally decoupled to ground with a local 100 nF capacitor.',
        ja: '電源正極（ピン 16）。74LS 系では +5 V を接続し、通常は近くに 100 nF のデカップリングコンデンサをグラウンドとの間に入れます。',
        ko: '전원 양극(16번 핀). 74LS 계열은 +5 V를 연결하며, 보통 가까이에 100 nF 디커플링 커패시터를 접지와 함께 둡니다.',
      },
    },
    {
      name: 'GND',
      role: {
        zh: '地（引脚 8）：接 0 V，是全部输入、输出电平的参考点。',
        en: 'Ground (pin 8): 0 V reference for every input and output level.',
        ja: 'グラウンド（ピン 8）。0 V で、すべての入力・出力レベルの基準です。',
        ko: '접지(8번 핀). 0 V이며 모든 입력·출력 레벨의 기준입니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '类型与规模', en: 'Type and size', ja: '種類と規模', ko: '종류와 규모' },
      value: { zh: '1 位半加器 / 全加器；74LS283 为 4 位二进制超前进位全加器', en: '1-bit half / full adder; 74LS283 is a 4-bit binary full adder with carry lookahead', ja: '1 ビット半加算器／全加算器。74LS283 は 4 ビット 2 進桁上げ先見加算器', ko: '1비트 반가산기/전가산기. 74LS283은 4비트 2진 캐리 룩어헤드 전가산기' },
    },
    {
      label: { zh: '运算范围', en: 'Arithmetic range', ja: '演算範囲', ko: '연산 범위' },
      value: { zh: '4 位片：A、B 各 0～15，和 $C_4S_3S_2S_1S_0$ 为 0～31；补码可表示 −8～+7', en: '4-bit chip: A and B are 0–15 each, and the sum $C_4S_3S_2S_1S_0$ spans 0–31; two’s complement covers −8 to +7', ja: '4 ビット品：A・B は各 0〜15、和 $C_4S_3S_2S_1S_0$ は 0〜31。2 の補数では −8〜+7', ko: '4비트 칩: A, B는 각각 0~15, 합 $C_4S_3S_2S_1S_0$은 0~31. 2의 보수는 −8~+7' },
    },
    {
      label: { zh: '进位结构', en: 'Carry architecture', ja: '桁上げ方式', ko: '자리올림 구조' },
      value: { zh: '片内 4 位超前进位（由 $G_i$、$P_i$ 展开）；多片级联时片间为串行进位（C4→C0）', en: '4-bit carry lookahead inside the chip (expanded from $G_i$, $P_i$); between cascaded chips the carry ripples from C4 to C0', ja: 'チップ内は 4 ビット桁上げ先見（$G_i$、$P_i$ の展開）。カスケード時のチップ間は C4→C0 のリプル桁上げ', ko: '칩 내부는 4비트 캐리 룩어헤드($G_i$, $P_i$ 전개). 칩을 캐스케이드하면 칩 사이는 C4→C0 리플 자리올림' },
    },
    {
      label: { zh: '1 位全加器门数', en: 'Gate count of one full adder', ja: '1 ビット全加算器のゲート数', ko: '1비트 전가산기 게이트 수' },
      value: { zh: '2 个 XOR + 2 个 AND + 1 个 OR（也可用 2 个半加器 + 1 个 OR）', en: '2 XOR + 2 AND + 1 OR (or two half adders + one OR)', ja: 'XOR 2 個＋AND 2 個＋OR 1 個（半加算器 2 個＋OR 1 個でも可）', ko: 'XOR 2개 + AND 2개 + OR 1개(또는 반가산기 2개 + OR 1개)' },
    },
    {
      label: { zh: '供电与封装', en: 'Supply and package', ja: '電源とパッケージ', ko: '전원과 패키지' },
      value: { zh: '74LS283：TTL LS，+5 V（4.75～5.25 V），DIP-16；VCC 引脚 16，GND 引脚 8', en: '74LS283: TTL LS, +5 V (4.75–5.25 V), DIP-16; VCC pin 16, GND pin 8', ja: '74LS283：TTL LS、+5 V（4.75〜5.25 V）、DIP-16。VCC ピン 16、GND ピン 8', ko: '74LS283: TTL LS, +5 V(4.75~5.25 V), DIP-16. VCC 16번 핀, GND 8번 핀' },
    },
    {
      label: { zh: '未用输入处理', en: 'Unused-input handling', ja: '未使用入力の扱い', ko: '미사용 입력 처리' },
      value: { zh: 'C0 不可悬空：纯加法接 0，带进位加或减法接 1；A、B 也应接确定电平', en: 'Never float C0: tie it to 0 for a plain add, to 1 for add-with-carry or subtraction; tie A and B to defined levels too', ja: 'C0 は未接続禁止。通常加算は 0、桁上げ付き加算や減算は 1。A・B も確定したレベルに接続', ko: 'C0은 부유 금지: 일반 덧셈은 0, 자리올림 포함 덧셈이나 뺄셈은 1. A, B도 확정된 레벨에 연결' },
    },
  ],
  formulas: [
    {
      title: { zh: '半加器', en: 'Half adder', ja: '半加算器', ko: '반가산기' },
      tex: String.raw`S = A \oplus B, \qquad C = AB`,
      note: {
        zh: '没有进位输入，只适用于最低位；一个异或门加一个与门即可实现。',
        en: 'No carry input, so it fits only the least significant bit; one XOR gate plus one AND gate implements it.',
        ja: '桁上げ入力がないので最下位ビット専用です。XOR ゲート 1 個と AND ゲート 1 個で実現できます。',
        ko: '자리올림 입력이 없어 최하위 비트에만 맞습니다. XOR 게이트 하나와 AND 게이트 하나로 구현합니다.',
      },
    },
    {
      title: { zh: '全加器', en: 'Full adder', ja: '全加算器', ko: '전가산기' },
      tex: String.raw`S = A \oplus B \oplus C_{in},\qquad C_{out} = AB + C_{in}(A \oplus B) = AB + BC_{in} + AC_{in}`,
      note: {
        zh: 'S 是三个输入的奇校验位（奇数个 1 时为 1）；$C_{out}$ 是三个输入的多数表决（至少两个 1 时为 1）。',
        en: 'S is the odd-parity bit of the three inputs (1 for an odd number of 1s); $C_{out}$ is their majority vote (1 when at least two are 1).',
        ja: 'S は 3 入力の奇数パリティ（1 の個数が奇数なら 1）、$C_{out}$ は 3 入力の多数決（少なくとも 2 つが 1 なら 1）です。',
        ko: 'S는 세 입력의 홀수 패리티(1이 홀수 개이면 1)이고, $C_{out}$은 세 입력의 다수결(적어도 둘이 1이면 1)입니다.',
      },
    },
    {
      title: { zh: '进位递推式', en: 'Carry recurrence', ja: '桁上げの漸化式', ko: '자리올림 점화식' },
      tex: String.raw`G_i = A_iB_i,\qquad P_i = A_i \oplus B_i,\qquad C_{i+1} = G_i + P_iC_i`,
      note: {
        zh: '本课程用 $P_i=A_i\\oplus B_i$；部分教材定义 $P_i=A_i+B_i$，递推式形式相同，但求和时要用 $S_i=A_i\\oplus B_i\\oplus C_i$，不要误写成 $P_i\\oplus C_i$。',
        en: 'This course uses $P_i = A_i \\oplus B_i$; some textbooks define $P_i = A_i + B_i$. The carry recurrence looks the same, but for the sum use $S_i = A_i \\oplus B_i \\oplus C_i$, not $P_i \\oplus C_i$ under the OR definition.',
        ja: 'この授業では $P_i = A_i \\oplus B_i$ を使います。教科書によっては $P_i = A_i + B_i$ と定義します。桁上げの漸化式は同じ形ですが、和は $S_i = A_i \\oplus B_i \\oplus C_i$ であり、OR 定義のときに $P_i \\oplus C_i$ と書かないよう注意します。',
        ko: '이 과정은 $P_i=A_i\\oplus B_i$를 씁니다. 일부 교재는 $P_i=A_i+B_i$로 정의합니다. 자리올림 점화식은 모양이 같지만, 합은 $S_i=A_i\\oplus B_i\\oplus C_i$이며 OR 정의일 때 $P_i\\oplus C_i$로 쓰지 않도록 주의하세요.',
      },
    },
    {
      title: { zh: '4 位超前进位', en: '4-bit carry lookahead', ja: '4 ビット桁上げ先見', ko: '4비트 캐리 룩어헤드' },
      tex: String.raw`C_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0C_0,\qquad S_i = P_i \oplus C_i`,
      note: {
        zh: '每一位进位都直接由输入位和 C0 经“与-或”两级得到，不必等低位进位；位数越多，门电路和连线越复杂，所以 74LS283 片内只做 4 位。',
        en: 'Every carry is built directly from the input bits and C0 with two-level AND-OR logic, without waiting for lower carries; wider lookahead costs more gates and wiring, which is why the 74LS283 does 4 bits on chip.',
        ja: '各桁上げは入力ビットと C0 から 2 段の AND-OR で直接作られ、下位の桁上げを待ちません。ビット数を増やすほどゲートと配線が増えるため、74LS283 はチップ内 4 ビットにしています。',
        ko: '각 자리올림은 입력 비트와 C0에서 2단 AND-OR로 직접 만들어져 하위 자리올림을 기다리지 않습니다. 비트 수가 늘수록 게이트와 배선이 많아지므로 74LS283은 칩 안에서 4비트만 처리합니다.',
      },
    },
    {
      title: { zh: '补码减法', en: 'Two’s-complement subtraction', ja: '2 の補数の減算', ko: '2의 보수 뺄셈' },
      tex: String.raw`A - B = A + \overline{B} + 1 \quad (C_0 = 1,\ \text{XOR each } B_i \text{ with } 1)`,
      note: {
        zh: '把 B 各位取反（与 1 异或）并令 C0=1 即可复用加法器；4 位无符号运算中，C4=1 表示 A≥B（无借位），C4=0 表示 A<B（有借位）。',
        en: 'Invert each bit of B (XOR with 1) and set C0 = 1 to reuse the adder; in 4-bit unsigned arithmetic C4 = 1 means A ≥ B (no borrow) and C4 = 0 means A < B (borrow).',
        ja: 'B の各ビットを反転（1 と XOR）し C0 = 1 にすれば加算器を再利用できます。4 ビット符号なし演算では C4 = 1 が A ≥ B（借りなし）、C4 = 0 が A < B（借りあり）を意味します。',
        ko: 'B의 각 비트를 반전(1과 XOR)하고 C0=1로 두면 가산기를 재사용할 수 있습니다. 4비트 부호 없는 연산에서 C4=1은 A≥B(빌림 없음), C4=0은 A<B(빌림 있음)를 뜻합니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: 'CPU 算术逻辑单元（ALU）', en: 'CPU arithmetic logic unit (ALU)', ja: 'CPU の演算装置（ALU）', ko: 'CPU 산술논리장치(ALU)' },
      text: {
        zh: '处理器的加、减、比较指令最终都落到加法器上：把 B 操作数经异或门取反并置 C0=1 即可做补码减法，配合零标志、进位标志和溢出标志决定条件跳转是否成立。',
        en: 'A processor’s add, subtract, and compare instructions all land on an adder: invert the B operand through XOR gates and set C0 = 1 for two’s-complement subtraction, then use the zero, carry, and overflow flags to decide conditional branches.',
        ja: 'プロセッサの加算・減算・比較命令は最終的に加算器で実行されます。B オペランドを XOR で反転して C0 = 1 にすれば 2 の補数の減算になり、ゼロ・桁上げ・オーバーフローの各フラグと組み合わせて条件分岐を決めます。',
        ko: '프로세서의 덧셈, 뺄셈, 비교 명령은 결국 가산기에서 처리됩니다. B 오퍼랜드를 XOR로 반전하고 C0=1로 두면 2의 보수 뺄셈이 되며, 제로·자리올림·오버플로 플래그와 함께 조건 분기 여부를 결정합니다.',
      },
    },
    {
      title: { zh: '地址生成与程序计数器', en: 'Address generation and program counter', ja: 'アドレス生成とプログラムカウンタ', ko: '주소 생성과 프로그램 카운터' },
      text: {
        zh: 'CPU 每个时钟周期都要把程序计数器加 1 或加指令长度，取操作数时还要算“基址寄存器 + 偏移量”。这些加法由专用地址加法器完成，速度直接影响取指和访存。',
        en: 'Every cycle a CPU adds 1 or the instruction length to the program counter, and operand fetch computes base register plus offset. Dedicated address adders do this arithmetic, and their speed directly affects instruction fetch and memory access.',
        ja: 'CPU は毎サイクル、プログラムカウンタに 1 または命令長を足し、オペランド取得では「ベースレジスタ＋オフセット」を計算します。これを専用のアドレス加算器が担い、その速度が命令取得やメモリアクセスの速さを左右します。',
        ko: 'CPU는 매 사이클 프로그램 카운터에 1이나 명령 길이를 더하고, 오퍼랜드를 가져올 때는 기준 레지스터+오프셋을 계산합니다. 전용 주소 가산기가 이 덧셈을 맡으며, 그 속도가 명령 인출과 메모리 접근 속도를 좌우합니다.',
      },
    },
    {
      title: { zh: '计数器与相位累加器', en: 'Counters and phase accumulators', ja: 'カウンタと位相アキュムレータ', ko: '카운터와 위상 누산기' },
      text: {
        zh: '二进制计数器的次态就是“现态 + 1”；直接数字频率合成（DDS）中的相位累加器每个采样周期加上频率控制字，用加法器的溢出速率精确合成频率。',
        en: 'A binary counter’s next state is simply present state + 1, and a direct digital synthesis (DDS) phase accumulator adds a frequency tuning word every sample clock, using the adder’s overflow rate to synthesize frequencies precisely.',
        ja: '2 進カウンタの次状態は「現在の状態＋1」です。ダイレクトディジタルシンセシス（DDS）の位相アキュムレータは、サンプルごとに周波数制御ワードを足し、加算器のオーバーフロー率で高精度に周波数を作ります。',
        ko: '2진 카운터의 다음 상태는 ‘현재 상태+1’입니다. 직접 디지털 합성(DDS)의 위상 누산기는 샘플마다 주파수 제어 워드를 더하며, 가산기의 오버플로 비율로 주파수를 정밀하게 합성합니다.',
      },
    },
    {
      title: { zh: '奇偶校验与 BCD 码制转换', en: 'Parity checking and BCD code conversion', ja: 'パリティ検査と BCD コード変換', ko: '패리티 검사와 BCD 코드 변환' },
      text: {
        zh: '全加器的 S 输出等于三个输入的异或，级联后可直接生成或检查数据奇偶位；74LS283 把 4 位 8421 BCD 码与 0011 相加即得余 3 码，乘法器则用“部分积移位再相加”实现。',
        en: 'A full adder’s S output is the XOR of its three inputs, so chaining adders generates or checks parity bits directly; adding 0011 to a 4-bit 8421 BCD digit with a 74LS283 yields excess-3 code, and multipliers are built from shifted partial products added together.',
        ja: '全加算器の S 出力は 3 入力の XOR なので、連ねるだけでパリティビットの生成や検査ができます。74LS283 で 4 ビット 8421 BCD コードに 0011 を足すと余 3 コードになり、乗算器は部分積をシフトして足し合わせて作ります。',
        ko: '전가산기의 S 출력은 세 입력의 XOR이므로 이어 붙이면 패리티 비트를 만들거나 검사할 수 있습니다. 74LS283으로 4비트 8421 BCD 코드에 0011을 더하면 엑세스-3 코드가 되고, 곱셈기는 부분곱을 시프트해 더하는 방식으로 만듭니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '用半加器直接搭多位加法器', en: 'Building a multi-bit adder from half adders alone', ja: '半加算器だけで多ビット加算器を組む', ko: '반가산기만으로 다비트 가산기를 만든다' },
      text: {
        zh: '半加器没有进位输入，只能算最低位；从第 2 位起每一位都可能收到低位进位，必须使用全加器（或把半加器扩展出进位输入），否则 1+1 的进位会在中途丢失。',
        en: 'A half adder has no carry input and can handle only the least significant bit. Every higher bit can receive a carry from below, so it must use a full adder (or a half adder extended with a carry input); otherwise carries from 1+1 are dropped partway.',
        ja: '半加算器には桁上げ入力がないので最下位ビット専用です。2 桁目以降は下位から桁上げを受け取る可能性があるため、全加算器（または桁上げ入力を追加した半加算器）が必要です。そうしないと 1+1 の桁上げが途中で失われます。',
        ko: '반가산기에는 자리올림 입력이 없어 최하위 비트만 처리할 수 있습니다. 두 번째 자리부터는 아래에서 자리올림을 받을 수 있으므로 전가산기(또는 자리올림 입력을 확장한 반가산기)를 써야 하며, 그렇지 않으면 1+1의 자리올림이 중간에 사라집니다.',
      },
    },
    {
      title: { zh: '把进位 C4 当成有符号溢出', en: 'Mistaking C4 for signed overflow', ja: '桁上げ C4 を符号付きオーバーフローと混同する', ko: '자리올림 C4를 부호 있는 오버플로로 착각한다' },
      text: {
        zh: 'C4 只是无符号加法的第 5 位。有符号补码的溢出判据是最高位进位与次高位进位的异或（$C_4\\oplus C_3$，这里 $C_3$ 是进入最高位的进位）。例如 0111+0001=1000：C4=0 却发生了 +7 加 +1 变成 −8 的溢出。',
        en: 'C4 is simply bit 5 of an unsigned sum. Signed two’s-complement overflow is the XOR of the carry into and out of the sign bit ($C_4 \\oplus C_3$, where $C_3$ enters the MSB). For example, 0111 + 0001 = 1000 has C4 = 0 yet overflows from +7 plus +1 into −8.',
        ja: 'C4 は符号なし加算の第 5 ビットにすぎません。符号付き 2 の補数のオーバーフローは、最上位ビットへの桁上げと最上位ビットからの桁上げの XOR（$C_4 \\oplus C_3$、$C_3$ は最上位へ入る桁上げ）で判定します。例えば 0111 + 0001 = 1000 は C4 = 0 ですが、+7 に +1 して −8 になるオーバーフローです。',
        ko: 'C4는 부호 없는 합의 5번째 비트일 뿐입니다. 부호 있는 2의 보수 오버플로는 최상위 비트로 들어가는 자리올림과 나오는 자리올림의 XOR($C_4\\oplus C_3$, 여기서 $C_3$는 최상위로 들어가는 자리올림)로 판정합니다. 예를 들어 0111+0001=1000은 C4=0이지만 +7에 +1을 더해 −8이 되는 오버플로입니다.',
      },
    },
    {
      title: { zh: '让 C0 悬空或接错', en: 'Leaving C0 floating or tied to the wrong level', ja: 'C0 を未接続にする、または誤ったレベルに接続する', ko: 'C0을 부유 상태로 두거나 잘못 연결한다' },
      text: {
        zh: '74LS283 做普通加法时 C0 必须接地（0），做减法或带进位加法时必须接 1。TTL 悬空输入通常被读成高电平，若忘了接地，结果会莫名其妙多 1。',
        en: 'For a plain add, the 74LS283’s C0 must be grounded (0); for subtraction or add-with-carry it must be 1. A floating TTL input is generally read as high, so forgetting to ground C0 adds an unexplained 1 to every result.',
        ja: '通常の加算では 74LS283 の C0 をグラウンド（0）にし、減算や桁上げ付き加算では 1 にします。TTL の未接続入力は通常 High と解釈されるため、接地を忘れると結果が理由もなく 1 だけ多くなります。',
        ko: '일반 덧셈에서는 74LS283의 C0을 접지(0)해야 하고, 뺄셈이나 자리올림 포함 덧셈에서는 1이어야 합니다. TTL의 부유 입력은 보통 하이로 읽히므로 C0 접지를 잊으면 결과가 이유 없이 1만큼 커집니다.',
      },
    },
    {
      title: { zh: '以为两片级联后 8 位仍是全超前进位', en: 'Assuming two cascaded chips still give full 8-bit lookahead', ja: '2 個カスケードすれば 8 ビット全体が先見になると考える', ko: '두 칩을 캐스케이드하면 8비트 전체가 룩어헤드라고 생각한다' },
      text: {
        zh: '74LS283 只在片内做 4 位超前进位，两片级联时高位片仍要等低位片的 C4，片间是串行进位。若系统对 8 位加法速度要求高，需要外加超前进位扩展逻辑，而不是简单相信“283 很快”。',
        en: 'The 74LS283 looks ahead only within its 4 bits. When two chips are cascaded, the high chip must still wait for the low chip’s C4, so the carry ripples between chips. If 8-bit speed matters, add external lookahead logic instead of assuming the “283” makes the whole word fast.',
        ja: '74LS283 の桁上げ先見はチップ内の 4 ビットだけです。2 個をカスケードすると上位チップは下位チップの C4 を待つ必要があり、チップ間はリプル伝播になります。8 ビットの速度が重要な場合は、「283 だから速い」と決めつけず、外付けの桁上げ先見回路を追加します。',
        ko: '74LS283의 캐리 룩어헤드는 칩 안 4비트에서만 이루어집니다. 두 칩을 캐스케이드하면 상위 칩은 하위 칩의 C4를 기다려야 하므로 칩 사이는 리플 전달입니다. 8비트 속도가 중요하다면 ‘283이니 빠르겠지’ 하고 넘기지 말고 외부 룩어헤드 회로를 추가하세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '必背：半加器 $S=A\\oplus B$、$C=AB$；全加器 $S=A\\oplus B\\oplus C_{in}$、$C_{out}=AB+C_{in}(A\\oplus B)$（三输入多数表决）。',
      '全加器门级实现：2 个 XOR + 2 个 AND + 1 个 OR，或 2 个半加器 + 1 个 OR；半加器没有进位输入，只能用于最低位。',
      '进位链公式 $G_i=A_iB_i$、$P_i=A_i\\oplus B_i$、$C_{i+1}=G_i+P_iC_i$；4 位超前进位把 $C_1$～$C_4$ 展开成两级与-或，是速度题的关键。',
      '74LS283：C0 接地做普通加法；两片级联低片 C4 接高片 C0，片内超前、片间串行；$C_4S_3S_2S_1S_0=A+B+C_0$，C4 不等于有符号溢出。',
    ],
    en: [
      'Memorize: half adder $S = A \\oplus B$, $C = AB$; full adder $S = A \\oplus B \\oplus C_{in}$, $C_{out} = AB + C_{in}(A \\oplus B)$ (a three-input majority).',
      'Full-adder gates: 2 XOR + 2 AND + 1 OR, or two half adders + one OR; a half adder has no carry-in and fits only the LSB.',
      'Carry chain: $G_i = A_iB_i$, $P_i = A_i \\oplus B_i$, $C_{i+1} = G_i + P_iC_i$; 4-bit lookahead expands $C_1$–$C_4$ into two-level AND-OR, the key to speed questions.',
      '74LS283: ground C0 for a plain add; cascade low C4 to high C0 with lookahead inside each chip and ripple between them; $C_4S_3S_2S_1S_0 = A + B + C_0$, and C4 is not signed overflow.',
    ],
    ja: [
      '暗記：半加算器 $S = A \\oplus B$、$C = AB$。全加算器 $S = A \\oplus B \\oplus C_{in}$、$C_{out} = AB + C_{in}(A \\oplus B)$（3 入力の多数決）。',
      '全加算器のゲート構成は XOR 2 個＋AND 2 個＋OR 1 個、または半加算器 2 個＋OR 1 個。半加算器は桁上げ入力がなく最下位専用です。',
      '桁上げ連鎖 $G_i = A_iB_i$、$P_i = A_i \\oplus B_i$、$C_{i+1} = G_i + P_iC_i$。4 ビット先見は $C_1$〜$C_4$ を 2 段の AND-OR に展開するのが速度問題の要点です。',
      '74LS283：通常加算は C0 を接地。2 個のカスケードは下位 C4 を上位 C0 へ。チップ内は先見、チップ間はリプル。$C_4S_3S_2S_1S_0 = A + B + C_0$ で、C4 は符号付きオーバーフローではありません。',
    ],
    ko: [
      '암기: 반가산기 $S=A\\oplus B$, $C=AB$; 전가산기 $S=A\\oplus B\\oplus C_{in}$, $C_{out}=AB+C_{in}(A\\oplus B)$(세 입력 다수결).',
      '전가산기 게이트 구성은 XOR 2개 + AND 2개 + OR 1개, 또는 반가산기 2개 + OR 1개. 반가산기는 자리올림 입력이 없어 최하위 비트 전용입니다.',
      '자리올림 연쇄 $G_i=A_iB_i$, $P_i=A_i\\oplus B_i$, $C_{i+1}=G_i+P_iC_i$. 4비트 룩어헤드는 $C_1$~$C_4$를 2단 AND-OR로 펼치는 것이 속도 문제의 핵심입니다.',
      '74LS283: 일반 덧셈은 C0 접지. 두 칩 캐스케이드는 하위 C4를 상위 C0로. 칩 안은 룩어헤드, 칩 사이는 리플. $C_4S_3S_2S_1S_0=A+B+C_0$이며 C4는 부호 있는 오버플로가 아닙니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '一个全加器的输入为 A=1、B=0、Cin=1，它的输出 S 与 Cout 是？',
        en: 'A full adder has inputs A = 1, B = 0, and Cin = 1. What are its outputs S and Cout?',
        ja: '全加算器の入力が A = 1、B = 0、Cin = 1 のとき、出力 S と Cout は？',
        ko: '전가산기의 입력이 A=1, B=0, Cin=1일 때 출력 S와 Cout는 무엇일까요?',
      },
      options: {
        zh: ['S=1，Cout=0', 'S=0，Cout=1', 'S=1，Cout=1', 'S=0，Cout=0'],
        en: ['S = 1, Cout = 0', 'S = 0, Cout = 1', 'S = 1, Cout = 1', 'S = 0, Cout = 0'],
        ja: ['S = 1、Cout = 0', 'S = 0、Cout = 1', 'S = 1、Cout = 1', 'S = 0、Cout = 0'],
        ko: ['S=1, Cout=0', 'S=0, Cout=1', 'S=1, Cout=1', 'S=0, Cout=0'],
      },
      answer: 1,
      explain: {
        zh: '1+0+1=2，二进制为 10₂，所以本位和 S=0、进位 Cout=1。用公式验证：$S=1\\oplus 0\\oplus 1=0$，$C_{out}=AB+C_{in}(A\\oplus B)=0+1\\cdot 1=1$。S=1 的选项忽略了两个 1 相加会产生进位；Cout=0 则漏掉了这个进位。',
        en: '1+0+1 = 2, which is 10₂, so the sum bit is S = 0 and the carry is Cout = 1. Check with the formulas: $S = 1 \\oplus 0 \\oplus 1 = 0$ and $C_{out} = AB + C_{in}(A \\oplus B) = 0 + 1 \\cdot 1 = 1$. Choices with S = 1 ignore the carry created by adding the two 1s, while Cout = 0 drops that carry.',
        ja: '1+0+1 = 2 は 2 進で 10₂ なので、和ビット S = 0、桁上げ Cout = 1 です。式で確認すると $S = 1 \\oplus 0 \\oplus 1 = 0$、$C_{out} = AB + C_{in}(A \\oplus B) = 0 + 1 \\cdot 1 = 1$。S = 1 の選択肢は 1 が 2 つあることで生じる桁上げを無視し、Cout = 0 はその桁上げを落としています。',
        ko: '1+0+1=2는 2진수로 10₂이므로 합 비트 S=0, 자리올림 Cout=1입니다. 공식으로 확인하면 $S=1\\oplus 0\\oplus 1=0$, $C_{out}=AB+C_{in}(A\\oplus B)=0+1\\cdot 1=1$입니다. S=1인 선택지는 1이 둘이라 생기는 자리올림을 무시한 것이고, Cout=0은 그 자리올림을 빠뜨린 것입니다.',
      },
    },
    {
      question: {
        zh: '74LS283 的输入 A=1011₂、B=0110₂、C0=1，则 C4 与 S3S2S1S0 分别是？',
        en: 'A 74LS283 receives A = 1011₂, B = 0110₂, and C0 = 1. What are C4 and S3S2S1S0?',
        ja: '74LS283 に A = 1011₂、B = 0110₂、C0 = 1 を入力すると、C4 と S3S2S1S0 は？',
        ko: '74LS283에 A=1011₂, B=0110₂, C0=1을 입력하면 C4와 S3S2S1S0은 각각 얼마일까요?',
      },
      options: {
        zh: ['C4=0，S=0010', 'C4=1，S=0001', 'C4=0，S=0001', 'C4=1，S=0010'],
        en: ['C4 = 0, S = 0010', 'C4 = 1, S = 0001', 'C4 = 0, S = 0001', 'C4 = 1, S = 0010'],
        ja: ['C4 = 0、S = 0010', 'C4 = 1、S = 0001', 'C4 = 0、S = 0001', 'C4 = 1、S = 0010'],
        ko: ['C4=0, S=0010', 'C4=1, S=0001', 'C4=0, S=0001', 'C4=1, S=0010'],
      },
      answer: 3,
      explain: {
        zh: '按十进制核对：A=11，B=6，C0=1，总和 11+6+1=18=10010₂，所以第 5 位 C4=1，低 4 位 S=0010。若忘记 C0=1 会得到 17=10001₂（S=0001），若漏掉进位则得到 C4=0、S=0010。',
        en: 'Check in decimal: A = 11, B = 6, C0 = 1, so the total is 11+6+1 = 18 = 10010₂. Thus bit 5 is C4 = 1 and the low four bits are S = 0010. Forgetting C0 = 1 gives 17 = 10001₂ (S = 0001), while dropping the carry gives C4 = 0 with S = 0010.',
        ja: '10 進で確認します。A = 11、B = 6、C0 = 1 なので合計は 11+6+1 = 18 = 10010₂ です。よって 5 ビット目が C4 = 1、下位 4 ビットが S = 0010 になります。C0 = 1 を忘れると 17 = 10001₂（S = 0001）、桁上げを落とすと C4 = 0、S = 0010 です。',
        ko: '10진으로 확인해 보세요. A=11, B=6, C0=1이므로 합은 11+6+1=18=10010₂입니다. 따라서 5번째 비트가 C4=1, 하위 4비트가 S=0010입니다. C0=1을 잊으면 17=10001₂(S=0001)이 되고, 자리올림을 빠뜨리면 C4=0, S=0010이 됩니다.',
      },
    },
    {
      question: {
        zh: '4 位补码加法中，A=0111（+7）、B=0001（+1），结果为 S=1000 且 C4=0。下列判断正确的是？',
        en: 'In 4-bit two’s-complement addition, A = 0111 (+7) and B = 0001 (+1) give S = 1000 with C4 = 0. Which statement is correct?',
        ja: '4 ビット 2 の補数加算で A = 0111（+7）、B = 0001（+1）とすると、結果は S = 1000、C4 = 0 です。正しいものはどれ？',
        ko: '4비트 2의 보수 덧셈에서 A=0111(+7), B=0001(+1)의 결과가 S=1000, C4=0입니다. 옳은 설명은 무엇일까요?',
      },
      options: {
        zh: ['无符号数和有符号数都溢出了', '无符号数溢出，有符号数不溢出', '无符号数不溢出，有符号数溢出', '两者都不溢出'],
        en: ['Both unsigned and signed interpretations overflow', 'The unsigned interpretation overflows, but the signed one does not', 'The unsigned interpretation does not overflow, but the signed one does', 'Neither interpretation overflows'],
        ja: ['符号なしも符号付きもオーバーフローする', '符号なしはオーバーフローするが、符号付きはしない', '符号なしはオーバーフローしないが、符号付きはする', 'どちらもオーバーフローしない'],
        ko: ['부호 없는 해석과 부호 있는 해석 모두 오버플로한다', '부호 없는 해석은 오버플로하지만 부호 있는 해석은 아니다', '부호 없는 해석은 오버플로하지 않지만 부호 있는 해석은 오버플로한다', '둘 다 오버플로하지 않는다'],
      },
      answer: 2,
      explain: {
        zh: '无符号看 C4：7+1=8<16，C4=0，无溢出。有符号看符号位：两个正数相加得到最高位为 1 的 1000（−8），显然越界；判据是进入最高位的进位 $C_3=1$ 与 $C_4=0$ 的异或为 1，所以有符号溢出而 C4 不指示它。',
        en: 'Unsigned overflow is judged by C4: 7+1 = 8 < 16, so C4 = 0 and there is no unsigned overflow. Signed overflow is judged at the sign bit: adding two positive numbers produced 1000 (−8), which is out of range. Equivalently, the carry into the MSB is $C_3 = 1$ and $C_4 = 0$, and their XOR is 1. So signed overflow occurs even though C4 stays 0.',
        ja: '符号なしでは C4 を見ます。7+1 = 8 < 16 で C4 = 0 なのでオーバーフローしません。符号付きでは符号ビットを見ます。正の数同士を足したのに最上位ビットが 1 の 1000（−8）になったので範囲外です。最上位への桁上げ $C_3 = 1$ と $C_4 = 0$ の XOR が 1 になることが判据で、C4 はこのオーバーフローを示しません。',
        ko: '부호 없는 해석은 C4로 판단합니다. 7+1=8<16이므로 C4=0이고 오버플로가 없습니다. 부호 있는 해석은 부호 비트로 판단합니다. 양수 둘을 더했는데 최상위 비트가 1인 1000(−8)이 나왔으므로 범위를 벗어났습니다. 최상위로 들어가는 자리올림 $C_3=1$과 $C_4=0$의 XOR이 1이라는 것이 판정 기준이며, C4는 이 오버플로를 알려 주지 않습니다.',
      },
    },
  ],
  related: ['xor-gate', 'and-gate', 'or-gate', 'magnitude-comparator', 'decoder-74hc138'],
  lab: { engine: 'adder' },
  model3d: { kind: 'dip', label: '74LS283', pins: 16, bodyColor: '#1b1e24', accent: '#0b7d79' },
  sources: [
    '数字电子技术 · 第4章 组合逻辑电路 · 4.4.5 算术运算电路（半加器/全加器/超前进位加法器）',
    '数字电子技术 · 第4章 组合逻辑电路 · 4.4.5 超前进位加法器 74LS283 的应用',
    '核心讲义 · 数电 三、组合逻辑电路（半加器与全加器必背、超前进位）',
    '核心讲义 · 数电 考前速记（半加器定义与组合模块）',
  ],
};

export default adder;
