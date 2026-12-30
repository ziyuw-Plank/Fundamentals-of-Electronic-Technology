import type { ComponentDoc } from '../../types';

const magnitudeComparator: ComponentDoc = {
  id: 'magnitude-comparator',
  course: 'digital',
  category: 'combinational',
  chapter: 'digital-4',
  order: 40,
  level: 'core',
  name: { zh: '数值比较器', en: 'Magnitude Comparator', ja: '数値比較器', ko: '수치 비교기' },
  alias: { zh: '4 位数值比较器 / 74HC85 / 大小比较器', en: '4-bit magnitude comparator / 74HC85 / digital comparator', ja: '4 ビット数値比較器 / 74HC85 / ディジタル比較器', ko: '4비트 수치 비교기 / 74HC85 / 디지털 비교기' },
  symbol: 'magnitude-comparator',
  tagline: {
    zh: '一眼分清两个二进制数谁大、谁小、还是一样大。',
    en: 'Tells you at a glance whether one binary word is greater than, equal to, or less than another.',
    ja: '2 つの 2 進数の大小と一致を、一目で判定します。',
    ko: '두 2진수 중 어느 쪽이 큰지, 같은지 한눈에 판정합니다.',
  },
  analogy: {
    zh: '比较两个多位数的大小，就像比较两个四位数：先看千位，千位大的那个数就大；千位相同才看百位，依此类推。如果四位全部相同，就看更低位的“加赛”结果——在 74HC85 里，这正是级联输入 IA>B、IA=B、IA<B 扮演的角色。把多片比较器串起来，就像几位裁判按从高到低的顺序依次裁决：前面一旦分出胜负，后面就不必再管。',
    en: 'Comparing two multi-digit numbers is like comparing two four-digit numbers: look at the thousands digit first, and the larger digit wins immediately; only if the thousands digits tie do you move on to the hundreds digit, and so on. If all four digits match, the decision falls to a lower-order tiebreaker — that is exactly the role of the cascade inputs IA>B, IA=B, and IA<B on a 74HC85. Chaining several comparators is like a panel of judges ruling from the most significant digit downward: once a higher digit settles the match, the lower ones do not matter.',
    ja: '2 つの大きな数を比べるときは、まず最上位の桁を見ます。そこで大小がつけば決着で、同じ場合だけ次の桁へ進みます。もし全桁が一致すれば、さらに下位の「延長戦」の結果で決まります。74HC85 では、この延長戦の役割をカスケード入力 IA>B・IA=B・IA<B が担います。複数の比較器をつなぐのは、上位の桁から順に判定する審判団のようなもので、上位で勝負がつけば下位はもう関係ありません。',
    ko: '여러 자리 수의 크기를 비교하는 것은 네 자리 수 두 개를 비교하는 것과 비슷합니다. 먼저 천의 자리를 보고, 거기서 크기가 갈리면 바로 결정됩니다. 천의 자리가 같을 때만 백의 자리로 내려가고, 이런 식으로 이어집니다. 네 자리가 모두 같으면 더 낮은 자리의 ‘연장전’ 결과를 따르는데, 74HC85에서는 바로 이 역할을 캐스케이드 입력 IA>B, IA=B, IA<B가 맡습니다. 비교기를 여러 개 이어 붙이는 것은 높은 자리부터 차례로 판정하는 심판단과 같아서, 위쪽에서 승부가 나면 아래쪽은 더 볼 필요가 없습니다.',
  },
  overview: {
    zh: '数值比较器是比较两个二进制数大小的组合逻辑电路：它同时给出“A 大于 B”“A 等于 B”“A 小于 B”三个结果。1 位比较器只需几个门，而 74HC85 把 4 位并行比较逻辑集成在一片 16 脚芯片中，输入两组 4 位无符号数 A3～A0 与 B3～B0，输出 QA>B、QA=B、QA<B 三个高有效信号。它专为级联而设计：芯片还有 IA>B、IA=B、IA<B 三个级联输入，当本片 4 位全部相等时，输出由这三个输入决定；因此两片可拼成 8 位、三片 12 位、四片 16 位比较器。它广泛用于 CPU 条件跳转、地址范围译码、数字温控与超限报警。关键提醒：74HC85 比较的是无符号二进制数，级联输入绝不能悬空——最低位那片必须接 IA>B=0、IA<B=0、IA=B=1，否则输出没有意义。',
    en: 'A magnitude comparator is the combinational circuit that decides whether one binary word is greater than, equal to, or less than another, reporting all three results at once. A 1-bit comparator needs only a few gates, while the 74HC85 integrates four bits of parallel comparison logic into one 16-pin chip: it accepts two 4-bit unsigned words A3–A0 and B3–B0 and produces three active-high outputs QA>B, QA=B, and QA<B. It is built for expansion: three cascade inputs IA>B, IA=B, and IA<B take over when all four on-chip bit pairs are equal, so two chips compare 8 bits, three compare 12 bits, and four compare 16 bits. You will find it in CPU conditional branches, address-range decoding, digital thermostats, and limit alarms. Two key cautions: the 74HC85 compares unsigned binary numbers, and the cascade inputs must never float — on the least significant chip tie IA>B = 0, IA<B = 0, and IA=B = 1, or the outputs are meaningless.',
    ja: '数値比較器は、2 つの 2 進数の大小を判定する組合せ論理回路で、「A が B より大きい」「等しい」「小さい」の 3 つの結果を同時に出力します。1 ビット比較器はゲート数個で作れますが、74HC85 は 4 ビット並列比較の論理を 16 ピンの 1 チップに収めています。2 組の 4 ビット符号なし数 A3〜A0 と B3〜B0 を入力し、高アクティブの QA>B、QA=B、QA<B を出力します。拡張専用のカスケード入力 IA>B、IA=B、IA<B を持ち、チップ内の 4 ビットがすべて等しいときにこの 3 入力が結果を決めるので、2 個で 8 ビット、3 個で 12 ビット、4 個で 16 ビットの比較器を構成できます。CPU の条件分岐、アドレス範囲の検出、ディジタル温度制御、上限アラームなどで活躍します。注意点は 2 つです。74HC85 が比較するのは符号なし 2 進数であること、そしてカスケード入力は未接続にしてはいけないことです。最下位側のチップは IA>B=0、IA<B=0、IA=B=1 に固定しないと出力が意味を持ちません。',
    ko: '수치 비교기는 두 2진수의 크기를 판정하는 조합 논리 회로로, ‘A가 B보다 크다’, ‘같다’, ‘작다’라는 세 결과를 동시에 출력합니다. 1비트 비교기는 게이트 몇 개면 되지만, 74HC85는 4비트 병렬 비교 논리를 16핀 칩 하나에 담았습니다. 4비트 부호 없는 수 두 쌍 A3~A0과 B3~B0을 입력받아 하이 액티브 출력 QA>B, QA=B, QA<B를 냅니다. 확장을 위한 캐스케이드 입력 IA>B, IA=B, IA<B도 갖추고 있어, 칩 안의 4비트가 모두 같을 때는 이 세 입력이 결과를 결정합니다. 그래서 두 개면 8비트, 세 개면 12비트, 네 개면 16비트 비교기가 됩니다. CPU 조건 분기, 주소 범위 디코딩, 디지털 온도 조절, 상한 경보 등에 쓰입니다. 주의할 점은 두 가지입니다. 74HC85는 부호 없는 2진수를 비교하며, 캐스케이드 입력은 절대 떠 있게 두면 안 됩니다. 최하위 칩은 IA>B=0, IA<B=0, IA=B=1로 고정해야 출력이 의미를 가집니다.',
  },
  principle: [
    {
      title: { zh: '① 1 位比较：三种关系、三个简单表达式', en: '① One-bit comparison: three relations, three simple expressions', ja: '① 1 ビット比較：3 つの関係と 3 つの簡単な式', ko: '① 1비트 비교: 세 관계, 세 가지 간단한 식' },
      text: {
        zh: '先比较两个 1 位二进制数 A 和 B，可能的组合只有 00、01、10、11。只有当 A=1、B=0 时才是“A 大于 B”，所以 $F_{A>B}=A\\overline{B}$；只有 A=0、B=1 时才是“A 小于 B”，所以 $F_{A<B}=\\overline{A}B$；A、B 相同时“相等”成立，即 $F_{A=B}=AB+\\overline{A}\\,\\overline{B}=\\overline{A\\oplus B}$，正是同或（XNOR）。例如 A=1、B=0 时，$A\\oplus B=1$，同或为 0，所以 $F_{A>B}=1$、$F_{A<B}=0$、$F_{A=B}=0$。可见“相等”本质上是 XNOR，而“大于/小于”各是一个与门加一个反相器。',
        en: 'Start with two 1-bit numbers A and B: there are only four cases, 00, 01, 10, and 11. A is greater than B only when A = 1 and B = 0, so $F_{A>B} = A\\overline{B}$; A is less than B only when A = 0 and B = 1, so $F_{A<B} = \\overline{A}B$; and equality holds when the bits match, $F_{A=B} = AB + \\overline{A}\\,\\overline{B} = \\overline{A \\oplus B}$, which is XNOR. For A = 1 and B = 0, $A \\oplus B = 1$ and its complement is 0, so $F_{A>B} = 1$ while $F_{A<B} = 0$ and $F_{A=B} = 0$. Equality is therefore XNOR at heart, while “greater” and “less” each cost one AND gate plus one inverter.',
        ja: 'まず 1 ビットの A と B を比べます。組合せは 00、01、10、11 の 4 通りだけです。A が B より大きいのは A=1、B=0 のときだけなので $F_{A>B}=A\\overline{B}$、A が B より小さいのは A=0、B=1 のときだけなので $F_{A<B}=\\overline{A}B$ です。等しいのはビットが一致するときで、$F_{A=B}=AB+\\overline{A}\\,\\overline{B}=\\overline{A\\oplus B}$、すなわち XNOR です。例えば A=1、B=0 なら $A\\oplus B=1$ でその否定は 0 となり、$F_{A>B}=1$、$F_{A<B}=0$、$F_{A=B}=0$ です。つまり「等しい」の本質は XNOR で、「大きい」「小さい」はそれぞれ AND ゲート 1 個とインバータ 1 個で作れます。',
        ko: '먼저 1비트 A와 B를 비교해 봅시다. 경우는 00, 01, 10, 11 네 가지뿐입니다. A가 B보다 큰 것은 A=1, B=0일 때뿐이므로 $F_{A>B}=A\\overline{B}$이고, A가 B보다 작은 것은 A=0, B=1일 때뿐이므로 $F_{A<B}=\\overline{A}B$입니다. 두 비트가 같으면 ‘같음’이 성립하므로 $F_{A=B}=AB+\\overline{A}\\,\\overline{B}=\\overline{A\\oplus B}$, 즉 XNOR입니다. 예를 들어 A=1, B=0이면 $A\\oplus B=1$이고 그 부정은 0이므로 $F_{A>B}=1$, $F_{A<B}=0$, $F_{A=B}=0$입니다. 즉 ‘같음’의 본질은 XNOR이고, ‘큼’과 ‘작음’은 각각 AND 게이트 하나와 인버터 하나로 만들 수 있습니다.',
      },
    },
    {
      title: { zh: '② 多位比较：从最高位开始，逐位“一票否决”', en: '② Multi-bit comparison: the most significant bit has the final say', ja: '② 多ビット比較：最上位ビットから順に決まる', ko: '② 다비트 비교: 최상위 비트가 최종 결정권을 갖는다' },
      text: {
        zh: '比较两个多位二进制数时，绝不把每一位的比较结果简单相加，而是从最高位开始：只要最高位不相等，后面的低位无论是什么都无法改变结果。以 2 位为例，记 $g_i=A_i\\overline{B_i}$、$l_i=\\overline{A_i}B_i$、$e_i=\\overline{A_i\\oplus B_i}$，则 $F_{A>B}=g_1+e_1g_0$，$F_{A<B}=l_1+e_1l_0$，$F_{A=B}=e_1e_0$。“$e_1g_0$”读作“高位相等且低位 A 大于 B”。例如 A=1010₂（10）、B=1001₂（9）：A3=B3=1、A2=B2=0，比到第 1 位时 A1=1、B1=0，已经分出 A>B，最低位 A0=0、B0=1 完全不起作用，所以 QA>B=1、QA=B=0、QA<B=0。',
        en: 'To compare multi-bit binary numbers you never just add up the per-bit results; you start at the most significant bit, and the first bit pair that differs settles the answer regardless of all lower bits. For two bits, define $g_i = A_i\\overline{B_i}$, $l_i = \\overline{A_i}B_i$, and $e_i = \\overline{A_i \\oplus B_i}$; then $F_{A>B} = g_1 + e_1g_0$, $F_{A<B} = l_1 + e_1l_0$, and $F_{A=B} = e_1e_0$. The term $e_1g_0$ reads “the high bits are equal and the low bit has A greater than B.” Take A = 1010₂ (10) and B = 1001₂ (9): A3 = B3 = 1 and A2 = B2 = 0, then at bit 1, A1 = 1 and B1 = 0 already decide A > B, so the lowest pair A0 = 0, B0 = 1 is irrelevant. The outputs are QA>B = 1, QA=B = 0, QA<B = 0.',
        ja: '複数ビットの比較では、各ビットの結果を単純に足し合わせるのではなく、最上位ビットから順に見ます。最初に異なるビットが見つかれば、それより下のビットが何であっても結果は変わりません。2 ビットなら $g_i=A_i\\overline{B_i}$、$l_i=\\overline{A_i}B_i$、$e_i=\\overline{A_i\\oplus B_i}$ と置くと、$F_{A>B}=g_1+e_1g_0$、$F_{A<B}=l_1+e_1l_0$、$F_{A=B}=e_1e_0$ です。$e_1g_0$ は「上位ビットが等しく、下位ビットで A が B より大きい」という意味です。例えば A=1010₂（10）、B=1001₂（9）では、A3=B3=1、A2=B2=0 で、ビット 1 の A1=1、B1=0 の時点で A>B が決まります。最下位の A0=0、B0=1 は結果に影響せず、QA>B=1、QA=B=0、QA<B=0 です。',
        ko: '여러 비트의 2진수를 비교할 때는 각 비트의 결과를 단순히 더하지 않습니다. 최상위 비트부터 보고, 처음으로 서로 다른 비트가 나오면 그 아래 비트가 무엇이든 결과는 이미 정해집니다. 2비트라면 $g_i=A_i\\overline{B_i}$, $l_i=\\overline{A_i}B_i$, $e_i=\\overline{A_i\\oplus B_i}$라 두고 $F_{A>B}=g_1+e_1g_0$, $F_{A<B}=l_1+e_1l_0$, $F_{A=B}=e_1e_0$입니다. $e_1g_0$은 ‘윗비트가 같고 아래 비트에서 A가 B보다 크다’는 뜻입니다. 예를 들어 A=1010₂(10), B=1001₂(9)이면 A3=B3=1, A2=B2=0이고, 비트 1에서 A1=1, B1=0이므로 이미 A>B가 결정됩니다. 최하위 A0=0, B0=1은 결과에 영향을 주지 못하며, 출력은 QA>B=1, QA=B=0, QA<B=0입니다.',
      },
    },
    {
      title: { zh: '③ 74HC85：4 位比较加三个级联输入', en: '③ The 74HC85: four bits plus three cascade inputs', ja: '③ 74HC85：4 ビット比較と 3 つのカスケード入力', ko: '③ 74HC85: 4비트 비교와 세 개의 캐스케이드 입력' },
      text: {
        zh: '74HC85 把这套“从高位到低位”的逻辑并行做 4 位：芯片先比较 A3 与 B3，若不等就立刻决定；相等再看 A2 与 B2，然后 A1 与 B1，最后 A0 与 B0。若 4 位全部相等，芯片不会擅自宣布相等，而是把级联输入 IA>B、IA=B、IA<B 的结果原样传到输出 $Q_{A>B}$、$Q_{A=B}$、$Q_{A<B}$。因此规则可记成：A≠B 时输出只由 A、B 决定，级联输入全被忽略；A=B 时输出跟着级联输入走（例如 IA>B=1、其余为 0，则 QA>B=1）。例如 A=0111（7）、B=0111（7），若接 IA>B=0、IA=B=1、IA<B=0，则输出 QA=B=1、其余为 0；若把 IA>B 改接 1，输出就变成 QA>B=1。',
        en: 'The 74HC85 performs this most-significant-first reasoning on four bits in parallel: it compares A3 with B3 first and decides immediately if they differ; otherwise it moves to A2 versus B2, then A1 versus B1, and finally A0 versus B0. If all four pairs are equal, the chip does not simply declare equality on its own — it passes the levels on IA>B, IA=B, and IA<B straight to the outputs QA>B, QA=B, and QA<B. The rule is therefore: when A ≠ B, the outputs depend only on A and B and all cascade inputs are ignored; when A = B, the outputs follow the cascade inputs (for example, IA>B = 1 with the others 0 makes QA>B = 1). With A = 0111 (7) and B = 0111 (7), strapping IA>B = 0, IA=B = 1, IA<B = 0 gives QA=B = 1 and the other outputs 0; changing IA>B to 1 makes QA>B = 1 instead.',
        ja: '74HC85 は、この「上位から順に」という考え方を 4 ビット並列で実行します。まず A3 と B3 を比べ、異なれば即座に決定します。等しければ A2 と B2、次に A1 と B1、最後に A0 と B0 へ進みます。4 ビットすべてが等しい場合、チップは勝手に「等しい」と決めず、カスケード入力 IA>B、IA=B、IA<B のレベルをそのまま出力 $Q_{A>B}$、$Q_{A=B}$、$Q_{A<B}$ に渡します。つまり、A≠B のとき出力は A と B だけで決まりカスケード入力は無視されますが、A=B のときは出力がカスケード入力に従います（例：IA>B=1、他が 0 なら QA>B=1）。A=0111（7）、B=0111（7）で IA>B=0、IA=B=1、IA<B=0 とすれば QA=B=1、他は 0 です。IA>B を 1 に変えれば QA>B=1 になります。',
        ko: '74HC85는 이 ‘최상위부터’ 방식의 비교를 4비트에 대해 병렬로 수행합니다. 먼저 A3과 B3을 비교해 다르면 곧바로 결정하고, 같으면 A2와 B2, 그다음 A1과 B1, 마지막으로 A0과 B0으로 내려갑니다. 네 비트가 모두 같으면 칩은 임의로 ‘같다’고 하지 않고, 캐스케이드 입력 IA>B, IA=B, IA<B의 레벨을 출력 $Q_{A>B}$, $Q_{A=B}$, $Q_{A<B}$로 그대로 넘깁니다. 따라서 A≠B이면 출력은 A와 B만으로 정해지고 캐스케이드 입력은 무시되며, A=B이면 출력은 캐스케이드 입력을 따릅니다(예: IA>B=1이고 나머지가 0이면 QA>B=1). A=0111(7), B=0111(7)에서 IA>B=0, IA=B=1, IA<B=0을 연결하면 QA=B=1이고 나머지는 0입니다. IA>B를 1로 바꾸면 QA>B=1이 됩니다.',
      },
    },
    {
      title: { zh: '④ 位数扩展：8 位、12 位、16 位怎么接', en: '④ Expanding width: wiring 8, 12, and 16-bit comparators', ja: '④ ビット幅の拡張：8・12・16 ビットの接続', ko: '④ 비트 폭 확장: 8·12·16비트 연결법' },
      text: {
        zh: '用两片 74HC85 组成 8 位比较器时，把低 4 位 A3～A0、B3～B0 接到低位片，高 4 位 A7～A4、B7～B4 接到高位片。低位片是最低一级，它的级联输入必须固定为“还没有更低位的信息”：IA>B=0、IA<B=0、IA=B=1；然后把低位片的三个输出 QA>B、QA=B、QA<B 分别接到高位片的级联输入 IA>B、IA=B、IA<B，高位片的输出就是最终的 8 位比较结果。原理是：高位片先比高 4 位，若不等直接出结果；只有高 4 位相等时，才把低位片的结果传出去。例如 A=1001 0110₂（150）、B=1001 0101₂（149）：高 4 位都是 1001 相等，低位片比较 0110（6）与 0101（5）得到 QA>B=1，送到高位片的 IA>B，于是总输出 QA>B=1。三片串接得 12 位，四片得 16 位；这种串行扩展每加一片就多一级延迟，若追求速度可用并行扩展结构（课程中对 16 位并联扩展有专门讨论）。',
        en: 'To build an 8-bit comparator from two 74HC85 chips, connect the low nibble A3–A0 and B3–B0 to the low chip and the high nibble A7–A4 and B7–B4 to the high chip. The low chip is the least significant stage, so its cascade inputs are fixed to mean “no lower information”: IA>B = 0, IA<B = 0, IA=B = 1. Then wire the low chip’s outputs QA>B, QA=B, and QA<B to the high chip’s cascade inputs IA>B, IA=B, and IA<B; the high chip’s outputs are the final 8-bit result. The idea: the high chip compares the upper nibble first and decides immediately if it differs; only when the upper nibbles match does the lower chip’s verdict pass through. For A = 1001 0110₂ (150) and B = 1001 0101₂ (149), both upper nibbles are 1001, so the low chip compares 0110 (6) with 0101 (5), produces QA>B = 1, and feeds it to the high chip’s IA>B; the final output is QA>B = 1. Three chips give 12 bits and four give 16 bits; this serial expansion adds one stage of delay per chip, and faster parallel-expansion schemes are discussed in the course for 16-bit systems.',
        ja: '2 個の 74HC85 で 8 ビット比較器を作るには、下位 4 ビット A3〜A0・B3〜B0 を下位チップへ、上位 4 ビット A7〜A4・B7〜B4 を上位チップへ接続します。下位チップは最下段なので、カスケード入力は「これより下位の情報なし」を表す IA>B=0、IA<B=0、IA=B=1 に固定します。次に下位チップの出力 QA>B、QA=B、QA<B を、それぞれ上位チップのカスケード入力 IA>B、IA=B、IA<B へつなぎます。上位チップの出力が最終的な 8 ビットの比較結果です。上位チップはまず上位 4 ビットを比べ、異なれば即座に決定します。上位 4 ビットが等しいときだけ下位チップの判定が伝わります。例えば A=1001 0110₂（150）、B=1001 0101₂（149）では上位 4 ビットがともに 1001 なので、下位チップが 0110（6）と 0101（5）を比べて QA>B=1 を出し、それが上位チップの IA>B に入って最終出力 QA>B=1 になります。3 個で 12 ビット、4 個で 16 ビットです。この直列拡張は 1 個増えるごとに遅延が 1 段増えますが、16 ビットでは並列拡張方式も授業で扱います。',
        ko: '74HC85 두 개로 8비트 비교기를 만들 때는 하위 4비트 A3~A0, B3~B0을 하위 칩에, 상위 4비트 A7~A4, B7~B4를 상위 칩에 연결합니다. 하위 칩은 최하위 단이므로 캐스케이드 입력을 ‘더 낮은 정보 없음’을 뜻하는 IA>B=0, IA<B=0, IA=B=1로 고정합니다. 그다음 하위 칩의 출력 QA>B, QA=B, QA<B를 각각 상위 칩의 캐스케이드 입력 IA>B, IA=B, IA<B에 연결하면, 상위 칩의 출력이 최종 8비트 비교 결과가 됩니다. 원리는 상위 칩이 먼저 위쪽 4비트를 비교해 다르면 바로 결정하고, 위쪽 4비트가 같을 때만 아래 칩의 판정이 전달된다는 것입니다. 예를 들어 A=1001 0110₂(150), B=1001 0101₂(149)이면 위쪽 4비트가 모두 1001이므로 아래 칩이 0110(6)과 0101(5)을 비교해 QA>B=1을 내고, 그것이 위쪽 칩의 IA>B로 들어가 최종 출력 QA>B=1이 됩니다. 세 개면 12비트, 네 개면 16비트입니다. 이 직렬 확장은 칩이 하나 늘 때마다 지연이 한 단 늘어나며, 16비트에서는 병렬 확장 방식도 수업에서 다룹니다.',
      },
    },
    {
      title: { zh: '⑤ 在系统中的用法：相等检测、条件判断与减法比较', en: '⑤ Using it in systems: equality checks, decisions, and comparison by subtraction', ja: '⑤ システムでの使い方：一致検出・条件判定・減算による比較', ko: '⑤ 시스템 활용: 일치 검출, 조건 판단, 뺄셈에 의한 비교' },
      text: {
        zh: '数值比较器在数字系统里通常扮演“裁判”角色。若只需要判断两个 4 位数是否相等，可以用 4 个 XNOR 门加一个 4 输入与门：$E=(A_3\\odot B_3)(A_2\\odot B_2)(A_1\\odot B_1)(A_0\\odot B_0)$，结果为 1 表示相等；它比 74HC85 省引脚，但给不出谁大谁小。需要大小关系时可用 74HC85：例如把温度传感器的 4 位输出接 A，设定值 1001₂（9）接 B，则 QA>B 可用于开启风扇，QA<B 可用于开启加热，QA=B 可点亮“温度达标”指示灯；若加一个使能信号，可用与门把三个输出屏蔽，实现受控比较。在 CPU 的 ALU 中，“比较”指令常直接用加法器做 $A-B=A+\\overline{B}+1$：无符号运算中最高位进位 C4=1 表示 A≥B（无借位），C4=0 表示 A<B，差为 0000 表示相等；而独立比较器则常用于地址范围检查、缓存标签（tag）匹配和指令译码，速度更快且不占用 ALU。',
        en: 'In digital systems a magnitude comparator usually plays the referee. If you only need to know whether two 4-bit words are equal, four XNOR gates and one 4-input AND gate do the job: $E = (A_3 \\odot B_3)(A_2 \\odot B_2)(A_1 \\odot B_1)(A_0 \\odot B_0)$, where 1 means equal; this is cheaper in pins than a 74HC85 but cannot say which word is larger. When direction matters, use the 74HC85: wire a 4-bit temperature sensor code to A and the setpoint 1001₂ (9) to B, then QA>B can turn on a fan, QA<B can turn on a heater, and QA=B can light a “temperature OK” lamp; to make the comparison conditional, AND the enable signal with the outputs. Inside a CPU ALU, a compare instruction is often just subtraction $A - B = A + \\overline{B} + 1$: in unsigned arithmetic, carry-out C4 = 1 means A ≥ B (no borrow), C4 = 0 means A < B, and a zero difference means equality. Dedicated comparators are used for address-range checks, cache tag matching, and instruction decoding, where they are faster and do not tie up the ALU.',
        ja: 'ディジタルシステムでは、数値比較器は「審判」の役割を担います。2 つの 4 ビット数が等しいかどうかだけ分かればよいなら、XNOR ゲート 4 個と 4 入力 AND ゲート 1 個で $E=(A_3\\odot B_3)(A_2\\odot B_2)(A_1\\odot B_1)(A_0\\odot B_0)$ が作れます。1 なら一致で、74HC85 よりピン数は少なく済みますが、どちらが大きいかは分かりません。大小が必要なら 74HC85 を使います。例えば 4 ビットの温度センサ出力を A、設定値 1001₂（9）を B に接続すると、QA>B でファンを回し、QA<B でヒータを入れ、QA=B で「適温」ランプを点けるといった制御ができます。比較をイネーブル付きにするなら、各出力とイネーブル信号を AND します。CPU の ALU では、比較命令は $A-B=A+\\overline{B}+1$ の減算で行うことが多く、符号なし演算では最上位の桁上げ C4=1 が A≥B（借りなし）、C4=0 が A<B、差が 0000 なら一致です。専用の比較器はアドレス範囲チェック、キャッシュタグの一致判定、命令デコードなどで、ALU を使わず速く判定できる点が強みです。',
        ko: '디지털 시스템에서 수치 비교기는 흔히 ‘심판’ 역할을 맡습니다. 두 4비트 수가 같은지만 알면 된다면 XNOR 게이트 네 개와 4입력 AND 게이트 하나로 $E=(A_3\\odot B_3)(A_2\\odot B_2)(A_1\\odot B_1)(A_0\\odot B_0)$을 만들 수 있습니다. 1이면 같다는 뜻이며, 74HC85보다 핀을 아낄 수 있지만 어느 쪽이 큰지는 알려 주지 못합니다. 크기 관계가 필요하면 74HC85를 씁니다. 예를 들어 4비트 온도 센서 출력을 A에, 설정값 1001₂(9)를 B에 연결하면 QA>B로 팬을 켜고, QA<B로 히터를 켜고, QA=B로 ‘적정 온도’ 램프를 켤 수 있습니다. 비교를 조건부로 하려면 인에이블 신호를 각 출력과 AND하면 됩니다. CPU의 ALU에서는 비교 명령을 $A-B=A+\\overline{B}+1$ 뺄셈으로 처리하는 경우가 많은데, 부호 없는 연산에서 최상위 자리올림 C4=1은 A≥B(빌림 없음), C4=0은 A<B, 차이가 0000이면 같음을 뜻합니다. 전용 비교기는 주소 범위 검사, 캐시 태그 일치 판정, 명령 디코딩처럼 ALU를 쓰지 않고 더 빠르게 판정해야 하는 곳에 쓰입니다.',
      },
    },
  ],
  pins: [
    {
      name: 'A3–A0',
      role: {
        zh: '被比较数 A 的 4 位输入：A3 为最高位（引脚 15）、A2（引脚 13）、A1（引脚 12）、A0 为最低位（引脚 10）。',
        en: '4-bit word A: A3 is the MSB (pin 15), then A2 (pin 13), A1 (pin 12), and A0 is the LSB (pin 10).',
        ja: '比較される数 A の 4 ビット入力。A3 が最上位（ピン 15）、A2（ピン 13）、A1（ピン 12）、A0 が最下位（ピン 10）です。',
        ko: '비교 대상 A의 4비트 입력. A3이 최상위(15번 핀), A2(13번 핀), A1(12번 핀), A0이 최하위(10번 핀)입니다.',
      },
    },
    {
      name: 'B3–B0',
      role: {
        zh: '被比较数 B 的 4 位输入：B3 为最高位（引脚 1）、B2（引脚 14）、B1（引脚 11）、B0 为最低位（引脚 9）。',
        en: '4-bit word B: B3 is the MSB (pin 1), then B2 (pin 14), B1 (pin 11), and B0 is the LSB (pin 9).',
        ja: '比較する数 B の 4 ビット入力。B3 が最上位（ピン 1）、B2（ピン 14）、B1（ピン 11）、B0 が最下位（ピン 9）です。',
        ko: '비교 상대 B의 4비트 입력. B3이 최상위(1번 핀), B2(14번 핀), B1(11번 핀), B0이 최하위(9번 핀)입니다.',
      },
    },
    {
      name: 'IA>B',
      role: {
        zh: '级联输入“低位片 A>B”（引脚 4）：仅当本片 4 位全部相等时起作用；最低位片接 0，或接更低一级芯片的 QA>B。',
        en: 'Cascade input “lower stage A > B” (pin 4): used only when all four on-chip bit pairs are equal; tie to 0 on the least significant chip or to the lower chip’s QA>B.',
        ja: 'カスケード入力「下位ステージで A>B」（ピン 4）。チップ内の 4 ビットがすべて等しいときだけ有効です。最下位チップでは 0、または下位チップの QA>B に接続します。',
        ko: '캐스케이드 입력 ‘하위 단 A>B’(4번 핀). 칩 안 4비트가 모두 같을 때만 효력이 있습니다. 최하위 칩에서는 0에, 또는 아래 칩의 QA>B에 연결합니다.',
      },
    },
    {
      name: 'IA=B',
      role: {
        zh: '级联输入“低位片 A=B”（引脚 3）：最低位片必须接 1，其余情况接更低一级芯片的 QA=B。',
        en: 'Cascade input “lower stage A = B” (pin 3): the least significant chip must tie this to 1; otherwise connect the lower chip’s QA=B.',
        ja: 'カスケード入力「下位ステージで A=B」（ピン 3）。最下位チップでは必ず 1 にし、それ以外では下位チップの QA=B に接続します。',
        ko: '캐스케이드 입력 ‘하위 단 A=B’(3번 핀). 최하위 칩에서는 반드시 1로 묶고, 그 밖에는 아래 칩의 QA=B에 연결합니다.',
      },
    },
    {
      name: 'IA<B',
      role: {
        zh: '级联输入“低位片 A<B”（引脚 2）：最低位片接 0，或接更低一级芯片的 QA<B。三个级联输入都不可悬空。',
        en: 'Cascade input “lower stage A < B” (pin 2): tie to 0 on the least significant chip or to the lower chip’s QA<B. None of the three cascade inputs may float.',
        ja: 'カスケード入力「下位ステージで A<B」（ピン 2）。最下位チップでは 0、または下位チップの QA<B に接続します。3 つのカスケード入力はどれも未接続にしてはいけません。',
        ko: '캐스케이드 입력 ‘하위 단 A<B’(2번 핀). 최하위 칩에서는 0에, 또는 아래 칩의 QA<B에 연결합니다. 캐스케이드 입력 세 개 모두 떠 있으면 안 됩니다.',
      },
    },
    {
      name: 'QA>B',
      role: {
        zh: '输出“A>B”（引脚 5），高有效：A 的 4 位无符号数大于 B 时为 1，否则为 0。',
        en: 'Output “A > B” (pin 5), active high: 1 when the 4-bit unsigned word A is greater than B, otherwise 0.',
        ja: '出力「A>B」（ピン 5）で高アクティブ。4 ビット符号なし数 A が B より大きいとき 1、それ以外は 0 です。',
        ko: '출력 ‘A>B’(5번 핀), 하이 액티브. 4비트 부호 없는 수 A가 B보다 클 때 1, 아니면 0입니다.',
      },
    },
    {
      name: 'QA=B',
      role: {
        zh: '输出“A=B”（引脚 6），高有效：仅当 A、B 四位全部相等且级联输入 IA=B=1（其余为 0）时为 1。',
        en: 'Output “A = B” (pin 6), active high: 1 only when all four bits match and the cascade inputs have IA=B = 1 with the others 0.',
        ja: '出力「A=B」（ピン 6）で高アクティブ。4 ビットすべてが一致し、カスケード入力が IA=B=1、他が 0 のときに 1 となります。',
        ko: '출력 ‘A=B’(6번 핀), 하이 액티브. 4비트가 모두 같고 캐스케이드 입력이 IA=B=1, 나머지가 0일 때만 1입니다.',
      },
    },
    {
      name: 'QA<B',
      role: {
        zh: '输出“A<B”（引脚 7），高有效：A 小于 B（或 A=B 且级联输入 IA<B=1）时为 1。',
        en: 'Output “A < B” (pin 7), active high: 1 when A is less than B (or when A = B and the cascade input IA<B = 1).',
        ja: '出力「A<B」（ピン 7）で高アクティブ。A が B より小さいとき（または A=B でカスケード入力 IA<B=1 のとき）1 です。',
        ko: '출력 ‘A<B’(7번 핀), 하이 액티브. A가 B보다 작을 때(또는 A=B이고 캐스케이드 입력 IA<B=1일 때) 1입니다.',
      },
    },
    {
      name: 'VCC',
      role: {
        zh: '电源正极（引脚 16）：74HC85 接 2～6 V（常用 +5 V），就近配 100 nF 去耦电容到地。',
        en: 'Positive supply (pin 16): 2–6 V for the 74HC85 (commonly +5 V), with a local 100 nF decoupling capacitor to ground.',
        ja: '電源正極（ピン 16）。74HC85 は 2〜6 V（通常 +5 V）で、近くに 100 nF のデカップリングコンデンサをグラウンドとの間に入れます。',
        ko: '전원 양극(16번 핀). 74HC85는 2~6 V(보통 +5 V)이며, 가까이에 100 nF 디커플링 커패시터를 접지와 함께 둡니다.',
      },
    },
    {
      name: 'GND',
      role: {
        zh: '地（引脚 8）：接 0 V，所有输入、输出电平的参考点；两片级联时两片的地必须共接。',
        en: 'Ground (pin 8): 0 V reference for all inputs and outputs; cascaded chips must share this ground.',
        ja: 'グラウンド（ピン 8）。すべての入力・出力レベルの基準となる 0 V で、カスケードするチップ同士はグラウンドを共通にします。',
        ko: '접지(8번 핀). 모든 입력·출력 레벨의 기준인 0 V이며, 캐스케이드하는 칩끼리는 접지를 공통으로 연결해야 합니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '类型与位数', en: 'Type and width', ja: '種類とビット幅', ko: '종류와 비트 폭' },
      value: { zh: '4 位并行数值比较器（74HC85），可级联扩展；同级器件还有 74LS85', en: '4-bit parallel magnitude comparator (74HC85), expandable by cascading; 74LS85 is the TTL sibling', ja: '4 ビット並列数値比較器（74HC85）。カスケードで拡張可能。TTL 版に 74LS85 があります', ko: '4비트 병렬 수치 비교기(74HC85), 캐스케이드 확장 가능. TTL 버전으로 74LS85가 있습니다' },
    },
    {
      label: { zh: '比较范围', en: 'Comparison range', ja: '比較範囲', ko: '비교 범위' },
      value: { zh: '单片 4 位无符号数 0～15；两片 8 位 0～255；四片 16 位 0～65535', en: 'One chip: 4-bit unsigned 0–15; two chips: 8-bit 0–255; four chips: 16-bit 0–65535', ja: '1 個で 4 ビット符号なし 0〜15、2 個で 8 ビット 0〜255、4 個で 16 ビット 0〜65535', ko: '한 개는 4비트 부호 없는 수 0~15, 두 개는 8비트 0~255, 네 개는 16비트 0~65535' },
    },
    {
      label: { zh: '电源与封装', en: 'Supply and package', ja: '電源とパッケージ', ko: '전원과 패키지' },
      value: { zh: '74HC85：2～6 V（典型 5 V），DIP-16；74LS85：5 V TTL，DIP-16', en: '74HC85: 2–6 V (5 V typical), DIP-16; 74LS85: 5 V TTL, DIP-16', ja: '74HC85：2〜6 V（典型 5 V）、DIP-16。74LS85：5 V TTL、DIP-16', ko: '74HC85: 2~6 V(보통 5 V), DIP-16. 74LS85: 5 V TTL, DIP-16' },
    },
    {
      label: { zh: '传输延迟', en: 'Propagation delay', ja: '伝搬遅延', ko: '전파 지연' },
      value: { zh: '5 V HC 系列、负载约 50 pF 时典型十几～二十几 ns；串行级联每加一片增加一级延迟', en: 'Typically roughly 15–25 ns for HC at 5 V with about 50 pF load; each serially cascaded chip adds one more stage of delay', ja: '5 V の HC 系、負荷約 50 pF で典型 15〜25 ns 程度。直列カスケードでは 1 個増えるごとに遅延が 1 段増えます', ko: '5 V HC 계열, 부하 약 50 pF에서 보통 15~25 ns 정도. 직렬 캐스케이드에서는 칩이 하나 늘 때마다 지연이 한 단씩 늘어납니다' },
    },
    {
      label: { zh: '使能端', en: 'Enable pin', ja: 'イネーブル端子', ko: '인에이블 단자' },
      value: { zh: '无独立使能端：需要受控比较时，在 QA>B、QA=B、QA<B 后各接一个与门，用使能信号选通', en: 'No dedicated enable: for gated comparison, AND each of QA>B, QA=B, QA<B with an enable signal', ja: '専用のイネーブル端子はありません。制御付き比較が必要なら、QA>B・QA=B・QA<B のそれぞれをイネーブル信号と AND します', ko: '전용 인에이블 단자가 없습니다. 조건부 비교가 필요하면 QA>B, QA=B, QA<B 각각을 인에이블 신호와 AND합니다' },
    },
    {
      label: { zh: '级联输入的规定电平', en: 'Required cascade levels', ja: 'カスケード入力の規定レベル', ko: '캐스케이드 입력 규정 레벨' },
      value: { zh: '最低位片：IA>B=0、IA<B=0、IA=B=1；高位片：接低位片对应的 QA>B、QA<B、QA=B', en: 'LSB chip: IA>B = 0, IA<B = 0, IA=B = 1; higher chips: connect to the lower chip’s QA>B, QA<B, QA=B respectively', ja: '最下位チップ：IA>B=0、IA<B=0、IA=B=1。上位チップ：下位チップの対応する QA>B、QA<B、QA=B に接続', ko: '최하위 칩: IA>B=0, IA<B=0, IA=B=1. 상위 칩: 아래 칩의 QA>B, QA<B, QA=B에 각각 연결' },
    },
  ],
  formulas: [
    {
      title: { zh: '1 位数值比较', en: '1-bit magnitude comparison', ja: '1 ビット数値比較', ko: '1비트 수치 비교' },
      tex: String.raw`F_{A>B} = A\overline{B},\qquad F_{A<B} = \overline{A}B,\qquad F_{A=B} = AB + \overline{A}\,\overline{B} = \overline{A \oplus B}`,
      note: {
        zh: '相等就是同或（XNOR）；三个输出在正常输入下恰好一个为 1。',
        en: 'Equality is XNOR; for any normal input exactly one of the three outputs is 1.',
        ja: '一致は XNOR です。通常の入力では 3 出力のうちちょうど 1 つが 1 になります。',
        ko: '같음은 XNOR입니다. 정상 입력에서는 세 출력 중 정확히 하나만 1입니다.',
      },
    },
    {
      title: { zh: '2 位比较（高位优先）', en: '2-bit comparison (MSB first)', ja: '2 ビット比較（上位優先）', ko: '2비트 비교(상위 우선)' },
      tex: String.raw`g_i = A_i\overline{B_i},\quad l_i = \overline{A_i}B_i,\quad e_i = \overline{A_i \oplus B_i}`,
      note: {
        zh: '扩展式：$F_{A>B}=g_1+e_1g_0$，$F_{A<B}=l_1+e_1l_0$，$F_{A=B}=e_1e_0$。低位只有在高位相等（$e_1=1$）时才有发言权。',
        en: 'Expansion: $F_{A>B}=g_1+e_1g_0$, $F_{A<B}=l_1+e_1l_0$, $F_{A=B}=e_1e_0$. Lower bits get a say only when the upper bits are equal ($e_1=1$).',
        ja: '展開すると $F_{A>B}=g_1+e_1g_0$、$F_{A<B}=l_1+e_1l_0$、$F_{A=B}=e_1e_0$。下位ビットは上位ビットが等しい（$e_1=1$）ときだけ結果に影響します。',
        ko: '전개하면 $F_{A>B}=g_1+e_1g_0$, $F_{A<B}=l_1+e_1l_0$, $F_{A=B}=e_1e_0$입니다. 아래 비트는 윗비트가 같을 때($e_1=1$)만 영향을 줍니다.',
      },
    },
    {
      title: { zh: '74HC85 的 4 位比较（含级联）', en: 'Full 4-bit 74HC85 equations with cascade', ja: '74HC85 の 4 ビット比較式（カスケード込み）', ko: '74HC85의 4비트 비교식(캐스케이드 포함)' },
      tex: String.raw`\begin{aligned}
F_{A>B} &= g_3 + e_3g_2 + e_3e_2g_1 + e_3e_2e_1g_0 + e_3e_2e_1e_0 I_{A>B}\\
F_{A<B} &= l_3 + e_3l_2 + e_3e_2l_1 + e_3e_2e_1l_0 + e_3e_2e_1e_0 I_{A<B}\\
F_{A=B} &= e_3e_2e_1e_0 I_{A=B}
\end{aligned}`,
      note: {
        zh: '前四项只看 A、B，只要 A≠B 级联输入就被忽略；当 $A=B$ 时三式只剩最后一项，输出直接跟随 $I_{A>B}$、$I_{A<B}$、$I_{A=B}$。',
        en: 'The first terms depend only on A and B, so any A ≠ B ignores the cascade inputs. When A = B only the last term of each equation remains and the outputs follow $I_{A>B}$, $I_{A<B}$, and $I_{A=B}$ directly.',
        ja: '最初の項は A と B だけで決まるので、A≠B ならカスケード入力は無視されます。A=B のときは各式中の最後の項だけが残り、出力は $I_{A>B}$、$I_{A<B}$、$I_{A=B}$ にそのまま従います。',
        ko: '앞의 항들은 A와 B만으로 정해지므로 A≠B이면 캐스케이드 입력은 무시됩니다. A=B이면 각 식에서 마지막 항만 남아 출력이 $I_{A>B}$, $I_{A<B}$, $I_{A=B}$를 그대로 따릅니다.',
      },
    },
    {
      title: { zh: 'XNOR + AND：只判断相等', en: 'XNOR + AND: equality only', ja: 'XNOR＋AND：一致判定だけ', ko: 'XNOR + AND: 일치 판정만' },
      tex: String.raw`E = (A_3 \odot B_3)(A_2 \odot B_2)(A_1 \odot B_1)(A_0 \odot B_0)`,
      note: {
        zh: '4 个 XNOR 门加 1 个 4 输入与门即可做 4 位相等比较，常用于地址/标签匹配；缺点是无法区分大于和小于。',
        en: 'Four XNOR gates plus one 4-input AND gate compare 4 bits for equality, a common address or tag match circuit; the drawback is that it cannot tell greater from less.',
        ja: 'XNOR ゲート 4 個と 4 入力 AND ゲート 1 個で 4 ビットの一致比較ができ、アドレスやタグの照合によく使われます。大小の区別ができないのが欠点です。',
        ko: 'XNOR 게이트 네 개와 4입력 AND 게이트 하나로 4비트 일치를 비교할 수 있어 주소나 태그 일치 회로에 흔히 쓰입니다. 크고 작음을 구분하지 못하는 것이 단점입니다.',
      },
    },
    {
      title: { zh: '用减法器比较大小', en: 'Comparing by subtraction', ja: '減算器による大小比較', ko: '뺄셈기에 의한 크기 비교' },
      tex: String.raw`A - B = A + \overline{B} + 1 \quad\Rightarrow\quad C_{out}=1 \iff A \ge B\ (\text{unsigned})`,
      note: {
        zh: '4 位无符号数中，最高位进位 C4=1 表示 A≥B（无借位），C4=0 表示 A<B；差为 0000 表示 A=B。有符号数不能直接套用这条结论。',
        en: 'For 4-bit unsigned numbers, carry-out C4 = 1 means A ≥ B (no borrow) and C4 = 0 means A < B; a difference of 0000 means A = B. Do not apply this directly to signed numbers.',
        ja: '4 ビット符号なし数では、最上位の桁上げ C4=1 が A≥B（借りなし）、C4=0 が A<B を意味し、差が 0000 なら A=B です。符号付き数にはそのまま適用できません。',
        ko: '4비트 부호 없는 수에서는 최상위 자리올림 C4=1이 A≥B(빌림 없음), C4=0이 A<B를 뜻하고, 차이가 0000이면 A=B입니다. 부호 있는 수에는 그대로 적용할 수 없습니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: 'CPU 条件跳转与 ALU 标志', en: 'CPU conditional branches and ALU flags', ja: 'CPU の条件分岐と ALU フラグ', ko: 'CPU 조건 분기와 ALU 플래그' },
      text: {
        zh: '处理器执行“若寄存器 A≥B 则跳转”一类指令时，需要知道两个操作数的大小关系。比较器可直接产生大于、等于、小于三个条件，配合控制逻辑决定是否改写程序计数器；独立相等比较器还常用于寄存器堆端口匹配和指令译码。',
        en: 'When a processor executes an instruction such as “branch if register A ≥ B,” it needs the ordering of two operands. A comparator supplies greater, equal, and less conditions that control logic turns into a program-counter decision; standalone equality comparators also match register-file ports and decode instructions.',
        ja: 'プロセッサが「レジスタ A≥B なら分岐」のような命令を実行するには、2 つのオペランドの大小関係が必要です。比較器は大きい・等しい・小さいの 3 条件を出し、制御論理がそれを使ってプログラムカウンタを更新するか決めます。一致比較器はレジスタファイルのポート照合や命令デコードにも使われます。',
        ko: '프로세서가 ‘레지스터 A≥B이면 분기’ 같은 명령을 실행하려면 두 오퍼랜드의 크기 관계를 알아야 합니다. 비교기는 크다·같다·작다의 세 조건을 만들어 제어 논리가 프로그램 카운터를 바꿀지 결정하게 하며, 일치 비교기는 레지스터 파일 포트 매칭과 명령 디코딩에도 쓰입니다.',
      },
    },
    {
      title: { zh: '地址范围译码与片选', en: 'Address-range decoding and chip select', ja: 'アドレス範囲のデコードとチップセレクト', ko: '주소 범위 디코딩과 칩 선택' },
      text: {
        zh: '存储器映射系统中，可用两片 74HC85 判断地址总线是否落在某外设的范围内：当地址 ≥ 起始地址时 QA>B 或 QA=B 有效，当地址 ≤ 结束地址时 QA<B 或 QA=B 有效，两组条件相与后产生片选信号 CS′。这样无需大量门电路就能实现可编程的地址窗口。',
        en: 'In a memory-mapped system, two 74HC85 chips can check whether the address bus lies inside a peripheral’s window: the address is at or above the base when QA>B or QA=B is active, and at or below the limit when QA<B or QA=B is active; ANDing these conditions produces the chip-select signal CS′. This gives a programmable address window without a pile of gates.',
        ja: 'メモリマップドシステムでは、2 個の 74HC85 でアドレスバスが周辺機器の範囲に入っているかを判定できます。アドレスがベース以上なら QA>B または QA=B、上限以下なら QA<B または QA=B が有効で、これらの条件を AND するとチップセレクト CS′ が得られます。多数のゲートなしにプログラム可能なアドレスウィンドウを作れます。',
        ko: '메모리 매핑 시스템에서는 74HC85 두 개로 주소 버스가 주변 장치의 범위 안에 있는지 판정할 수 있습니다. 주소가 시작 주소 이상이면 QA>B 또는 QA=B가 유효하고, 끝 주소 이하이면 QA<B 또는 QA=B가 유효하므로 이 조건들을 AND해 칩 선택 신호 CS′를 만듭니다. 게이트를 잔뜩 쓰지 않고도 프로그래머블 주소 창을 구현할 수 있습니다.',
      },
    },
    {
      title: { zh: '数字温控与上下限报警', en: 'Digital thermostat and limit alarms', ja: 'ディジタル温度制御と上下限アラーム', ko: '디지털 온도 조절과 상·하한 경보' },
      text: {
        zh: '把 ADC 送来的温度数字量接 A，设定值接 B：QA>B 触发风扇或超温报警，QA<B 启动加热器，QA=B 点亮“温度正常”灯。电池管理系统、电源监控和工业质检也用同样的窗口比较思路判断电压、电流或计数值是否越界。',
        en: 'Feed the digitized temperature from an ADC into A and the setpoint into B: QA>B turns on a fan or over-temperature alarm, QA<B starts a heater, and QA=B lights a “temperature OK” lamp. Battery management, power-supply supervisors, and factory inspection use the same window-comparison idea to flag voltage, current, or counts that leave a safe band.',
        ja: 'ADC から来た温度のディジタル値を A、設定値を B に入れると、QA>B でファンや過熱アラームを作動させ、QA<B でヒータを入れ、QA=B で「温度正常」ランプを点灯できます。バッテリ管理、電源監視、工業検査でも、電圧・電流・計数値が安全範囲を外れたかを同じウィンドウ比較で検出します。',
        ko: 'ADC에서 온 온도 디지털 값을 A에, 설정값을 B에 넣으면 QA>B로 팬이나 과열 경보를 켜고, QA<B로 히터를 켜며, QA=B로 ‘온도 정상’ 램프를 켤 수 있습니다. 배터리 관리, 전원 감시, 산업 검사에서도 전압·전류·계수값이 안전 범위를 벗어났는지 같은 윈도 비교 방식으로 판정합니다.',
      },
    },
    {
      title: { zh: '缓存标签匹配与数字锁', en: 'Cache tag matching and digital locks', ja: 'キャッシュタグ照合と電子錠', ko: '캐시 태그 일치와 디지털 잠금장치' },
      text: {
        zh: '高速缓存（Cache）每次访问都要把地址标签与缓存行的标签比较，相等才命中；用 XNOR 加与门树做相等比较器，速度快、结构规整。电子密码锁、设备 ID 校验和产品分拣也常用同一类“多位全等”电路，只有每一位都相同才输出匹配信号。',
        en: 'Every cache access compares the incoming address tag with the tags stored in cache lines, and only an exact match is a hit; an XNOR-plus-AND-tree equality comparator is fast and regular. Electronic combination locks, device-ID checks, and automated sorting rely on the same “all bits must match” circuits, asserting a match only when every bit agrees.',
        ja: 'キャッシュではアクセスのたびにアドレスタグを各ラインのタグと比べ、完全に一致したときだけヒットとします。XNOR と AND のツリーで作る一致比較器は高速で構造も規則的です。電子錠、機器 ID の照合、自動仕分けでも、すべてのビットが一致したときだけ照合信号を出す同種の回路が使われます。',
        ko: '캐시는 접근할 때마다 주소 태그를 캐시 라인의 태그와 비교해 정확히 일치할 때만 히트로 처리합니다. XNOR와 AND 트리로 만든 일치 비교기는 빠르고 구조가 규칙적입니다. 전자 도어락, 장치 ID 검증, 자동 분류에서도 모든 비트가 같을 때만 일치 신호를 내는 같은 종류의 회로가 쓰입니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '最低位片的级联输入悬空或接错', en: 'Leaving the LSB chip’s cascade inputs floating or wrong', ja: '最下位チップのカスケード入力を未接続・誤接続にする', ko: '최하위 칩의 캐스케이드 입력을 떠 있게 두거나 잘못 연결한다' },
      text: {
        zh: '最低位片的 IA>B、IA<B 必须接 0，IA=B 必须接 1。若把它们悬空，TTL 输入常被读成高电平，使三个级联输入同时为 1，输出既不是正常的大小关系也可能出现多个 1；若把 IA=B 也接 0，A=B 时三个输出全为 0，看起来像“什么都没发生”。',
        en: 'On the least significant chip, IA>B and IA<B must be tied to 0 and IA=B to 1. If they float, TTL inputs tend to read high, making all three cascade inputs 1, so the outputs may be abnormal or even multiple outputs high; if IA=B is tied low, equality produces all-zero outputs, which looks like nothing happened.',
        ja: '最下位チップでは IA>B と IA<B を 0、IA=B を 1 に接続します。未接続にすると TTL 入力は High と読まれることが多く、3 入力すべてが 1 になって出力が正常な大小関係にならず、複数が 1 になることもあります。IA=B を 0 にすると、A=B のとき出力がすべて 0 になり、何も起きていないように見えます。',
        ko: '최하위 칩에서는 IA>B와 IA<B를 0에, IA=B를 1에 연결해야 합니다. 떠 있게 두면 TTL 입력이 하이로 읽히기 쉬워 세 캐스케이드 입력이 모두 1이 되고, 출력이 정상적인 크기 관계를 벗어나 여러 개가 동시에 1이 될 수도 있습니다. IA=B를 0에 묶으면 A=B일 때 출력이 모두 0이 되어 아무 일도 없는 것처럼 보입니다.',
      },
    },
    {
      title: { zh: '把低位片和高位片的接线方向弄反', en: 'Reversing the low-chip and high-chip wiring', ja: '下位チップと上位チップの接続方向を逆にする', ko: '하위 칩과 상위 칩의 연결 방향을 거꾸로 한다' },
      text: {
        zh: '级联方向永远是“低位片输出 → 高位片级联输入”：低位片的 QA>B、QA=B、QA<B 分别接高位片的 IA>B、IA=B、IA<B。若把高 4 位芯片接到低 4 位芯片的级联端，就等于让低位盖过高位，比较结果完全错误。',
        en: 'Cascade always flows from the lower chip’s outputs into the higher chip’s cascade inputs: low QA>B, QA=B, QA<B drive high IA>B, IA=B, IA<B respectively. Wiring the high-nibble chip into the low-nibble chip’s cascade pins lets the lower bits overrule the upper bits and gives completely wrong results.',
        ja: 'カスケードは常に「下位チップの出力 → 上位チップのカスケード入力」です。下位チップの QA>B、QA=B、QA<B を、それぞれ上位チップの IA>B、IA=B、IA<B へつなぎます。逆に上位 4 ビットのチップを下位チップのカスケード端子へつなぐと、下位が上位を覆す形になり、結果は完全に誤ります。',
        ko: '캐스케이드는 항상 ‘하위 칩 출력 → 상위 칩 캐스케이드 입력’ 방향입니다. 하위 칩의 QA>B, QA=B, QA<B를 각각 상위 칩의 IA>B, IA=B, IA<B에 연결합니다. 반대로 상위 4비트 칩을 하위 칩의 캐스케이드 단자에 연결하면 아래 비트가 위 비트를 뒤집어 버려 결과가 완전히 틀립니다.',
      },
    },
    {
      title: { zh: '忽略高位优先，把各位比较结果直接相或', en: 'Ignoring MSB priority and OR-ing per-bit results', ja: '上位優先を無視して各ビットの結果をそのまま OR する', ko: '상위 우선을 무시하고 비트별 결과를 그대로 OR한다' },
      text: {
        zh: '$F_{A>B}$ 不是 $g_3+g_2+g_1+g_0$。若 A=1000₂、B=0111₂，虽然低三位 A 都是 0、B 都是 1（$l_2=l_1=l_0=1$），但最高位 A3=1>B3=0 已决定 A>B。必须把低位的比较结果乘上所有更高位的“相等”条件（$e_3e_2e_1g_0$ 等），否则 8 和 7 会被误判成 A<B。',
        en: '$F_{A>B}$ is not $g_3 + g_2 + g_1 + g_0$. With A = 1000₂ and B = 0111₂, the lower three bits all favor B ($l_2 = l_1 = l_0 = 1$), yet the top bit A3 = 1 > B3 = 0 already settles A > B. Each lower-bit result must be gated by the equality of every higher bit ($e_3e_2e_1g_0$, and so on), or 8 versus 7 would be misjudged as A < B.',
        ja: '$F_{A>B}$ は $g_3+g_2+g_1+g_0$ ではありません。A=1000₂、B=0111₂ では下位 3 ビットはすべて B が優勢（$l_2=l_1=l_0=1$）ですが、最上位の A3=1>B3=0 で既に A>B が決まっています。下位の結果には、それより上の全ビットが等しいという条件（$e_3e_2e_1g_0$ など）を掛ける必要があります。そうしないと 8 と 7 が A<B と誤判定されます。',
        ko: '$F_{A>B}$는 $g_3+g_2+g_1+g_0$가 아닙니다. A=1000₂, B=0111₂이면 아래 세 비트는 모두 B가 우세하지만($l_2=l_1=l_0=1$), 최상위 비트 A3=1>B3=0이 이미 A>B를 결정합니다. 아래 비트의 결과에는 그 위의 모든 비트가 같다는 조건($e_3e_2e_1g_0$ 등)을 곱해야 하며, 그렇지 않으면 8과 7이 A<B로 잘못 판정됩니다.',
      },
    },
    {
      title: { zh: '把数字比较器当成模拟电压比较器，或直接比较有符号数', en: 'Confusing it with an analog voltage comparator, or feeding signed numbers directly', ja: 'アナログ電圧比較器と混同する、または符号付き数をそのまま比較する', ko: '아날로그 전압 비교기와 혼동하거나 부호 있는 수를 그대로 비교한다' },
      text: {
        zh: '74HC85 是数字组合逻辑芯片，比较的是 0/1 编码的无符号二进制数，和运放/LM393 那种连续电压比较器完全不是一回事。若输入是 4 位补码（−8～+7），不能让 74HC85 直接比较：1111（−1）会被当成 15 而大于 0001（+1）；应先把符号位取反转换为偏移二进制，或单独提取符号位判断。',
        en: 'The 74HC85 is a digital combinational chip comparing unsigned binary codes, nothing like an op-amp or LM393 continuous-voltage comparator. If the inputs are 4-bit two’s-complement numbers (−8 to +7), do not compare them directly: 1111 (−1) would be treated as 15 and come out greater than 0001 (+1). Invert the sign bit to convert to offset binary, or handle the sign separately.',
        ja: '74HC85 は 0/1 で符号化された符号なし 2 進数を比べるディジタル組合せ論理チップで、オペアンプや LM393 のような連続電圧の比較器とは別物です。入力が 4 ビットの 2 の補数（−8〜+7）なら、そのまま比べてはいけません。1111（−1）が 15 と解釈され、0001（+1）より大きくなってしまいます。符号ビットを反転してオフセットバイナリに直すか、符号を別に処理します。',
        ko: '74HC85는 0/1로 부호화된 부호 없는 2진수를 비교하는 디지털 조합 논리 칩으로, 연산증폭기나 LM393 같은 연속 전압 비교기와는 전혀 다릅니다. 입력이 4비트 2의 보수(−8~+7)라면 그대로 비교하면 안 됩니다. 1111(−1)이 15로 해석되어 0001(+1)보다 큰 것으로 나옵니다. 부호 비트를 반전해 오프셋 2진수로 바꾸거나 부호를 따로 처리해야 합니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '1 位比较三式：$F_{A>B}=A\\overline{B}$、$F_{A<B}=\\overline{A}B$、$F_{A=B}=\\overline{A\\oplus B}$；相等即同或。',
      '多位比较遵循“高位优先”：低位项必须乘上所有更高位的相等条件，如 $F_{A>B}=g_3+e_3g_2+e_3e_2g_1+e_3e_2e_1g_0$。',
      '74HC85 规则：A≠B 时输出只由 A、B 决定；A=B 时输出跟随级联输入。最低位片必须接 IA>B=0、IA<B=0、IA=B=1。',
      '两片级联成 8 位：低片输出 QA>B、QA=B、QA<B 分别接高片 IA>B、IA=B、IA<B；串行扩展每加一级多一级延迟，16 位可用并行扩展。',
    ],
    en: [
      '1-bit equations: $F_{A>B} = A\\overline{B}$, $F_{A<B} = \\overline{A}B$, $F_{A=B} = \\overline{A \\oplus B}$ (XNOR).',
      'Multi-bit comparison is MSB-first: every lower-bit term is gated by the equality of all higher bits, e.g. $F_{A>B} = g_3 + e_3g_2 + e_3e_2g_1 + e_3e_2e_1g_0$.',
      '74HC85 rule: when A ≠ B the outputs depend only on A and B; when A = B they follow the cascade inputs. Strap the LSB chip with IA>B = 0, IA<B = 0, IA=B = 1.',
      '8-bit cascade: low outputs QA>B, QA=B, QA<B drive high inputs IA>B, IA=B, IA<B. Serial expansion adds one stage of delay per chip; 16-bit systems can use parallel expansion.',
    ],
    ja: [
      '1 ビット比較の 3 式：$F_{A>B}=A\\overline{B}$、$F_{A<B}=\\overline{A}B$、$F_{A=B}=\\overline{A\\oplus B}$（XNOR）。',
      '多ビット比較は上位優先。下位の項には上位すべてが等しい条件を掛けます。例：$F_{A>B}=g_3+e_3g_2+e_3e_2g_1+e_3e_2e_1g_0$。',
      '74HC85 の規則：A≠B なら出力は A・B だけで決まり、A=B ならカスケード入力に従います。最下位チップは IA>B=0、IA<B=0、IA=B=1 に固定します。',
      '8 ビット化：下位チップの QA>B、QA=B、QA<B を上位チップの IA>B、IA=B、IA<B へ。直列拡張は 1 個ごとに遅延が 1 段増え、16 ビットでは並列拡張も使われます。',
    ],
    ko: [
      '1비트 비교 세 식: $F_{A>B}=A\\overline{B}$, $F_{A<B}=\\overline{A}B$, $F_{A=B}=\\overline{A\\oplus B}$(XNOR).',
      '다비트 비교는 상위 우선입니다. 아래 비트 항에는 위의 모든 비트가 같다는 조건을 곱합니다. 예: $F_{A>B}=g_3+e_3g_2+e_3e_2g_1+e_3e_2e_1g_0$.',
      '74HC85 규칙: A≠B이면 출력은 A, B만으로 정해지고, A=B이면 캐스케이드 입력을 따릅니다. 최하위 칩은 IA>B=0, IA<B=0, IA=B=1로 고정합니다.',
      '8비트 캐스케이드: 하위 칩의 QA>B, QA=B, QA<B를 상위 칩의 IA>B, IA=B, IA<B에 연결합니다. 직렬 확장은 칩마다 한 단씩 지연이 늘고, 16비트에서는 병렬 확장도 씁니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '4 位数值比较器的输入为 A=1010₂、B=1001₂，且级联输入接成 IA>B=0、IA<B=0、IA=B=1。输出 QA>B、QA=B、QA<B 是？',
        en: 'A 4-bit magnitude comparator receives A = 1010₂ and B = 1001₂, with cascade inputs IA>B = 0, IA<B = 0, and IA=B = 1. What are QA>B, QA=B, QA<B?',
        ja: '4 ビット数値比較器に A=1010₂、B=1001₂ が入力され、カスケード入力は IA>B=0、IA<B=0、IA=B=1 です。出力 QA>B、QA=B、QA<B は？',
        ko: '4비트 수치 비교기에 A=1010₂, B=1001₂이 입력되고 캐스케이드 입력은 IA>B=0, IA<B=0, IA=B=1입니다. 출력 QA>B, QA=B, QA<B는 각각 무엇일까요?',
      },
      options: {
        zh: ['QA>B=1，QA=B=1，QA<B=0', 'QA>B=0，QA=B=1，QA<B=0', 'QA>B=1，QA=B=0，QA<B=0', 'QA>B=0，QA=B=0，QA<B=1'],
        en: ['QA>B = 1, QA=B = 1, QA<B = 0', 'QA>B = 0, QA=B = 1, QA<B = 0', 'QA>B = 1, QA=B = 0, QA<B = 0', 'QA>B = 0, QA=B = 0, QA<B = 1'],
        ja: ['QA>B=1、QA=B=1、QA<B=0', 'QA>B=0、QA=B=1、QA<B=0', 'QA>B=1、QA=B=0、QA<B=0', 'QA>B=0、QA=B=0、QA<B=1'],
        ko: ['QA>B=1, QA=B=1, QA<B=0', 'QA>B=0, QA=B=1, QA<B=0', 'QA>B=1, QA=B=0, QA<B=0', 'QA>B=0, QA=B=0, QA<B=1'],
      },
      answer: 2,
      explain: {
        zh: 'A=10、B=9，所以 A>B。从高位看：A3=B3=1、A2=B2=0，到第 1 位 A1=1、B1=0 已经分出大小，最低位 A0=0、B0=1 不再影响结果；只要 A≠B，级联输入就被忽略。因此只有 QA>B=1。选 QA=B=1 是误以为两者接近或受 IA=B=1 支配；选 A<B 则只看了最低位。',
        en: 'A = 10 and B = 9, so A > B. Bit by bit: A3 = B3 = 1 and A2 = B2 = 0, then at bit 1, A1 = 1 and B1 = 0 already settle the order; the lowest pair A0 = 0, B0 = 1 cannot change it, and cascade inputs are ignored whenever A ≠ B. Hence only QA>B = 1. Choosing QA=B = 1 wrongly lets IA=B = 1 dictate the result, while choosing A < B looks only at the lowest bit.',
        ja: 'A=10、B=9 なので A>B です。上位から見ると A3=B3=1、A2=B2=0 で、ビット 1 の A1=1、B1=0 で大小が決まります。最下位 A0=0、B0=1 は結果を変えられず、A≠B なのでカスケード入力も無視されます。よって QA>B=1 のみです。QA=B=1 を選ぶと IA=B=1 に引きずられており、A<B を選ぶと最下位ビットだけを見たことになります。',
        ko: 'A=10, B=9이므로 A>B입니다. 위에서부터 보면 A3=B3=1, A2=B2=0이고 비트 1에서 A1=1, B1=0이 이미 크기를 결정합니다. 최하위 A0=0, B0=1은 결과를 바꾸지 못하며, A≠B이므로 캐스케이드 입력은 무시됩니다. 따라서 QA>B=1만 1입니다. QA=B=1을 고르면 IA=B=1에 이끌린 것이고, A<B를 고르면 최하위 비트만 본 것입니다.',
      },
    },
    {
      question: {
        zh: '用两片 74HC85 扩展成 8 位比较器，下列接法中正确的是？',
        en: 'When cascading two 74HC85 chips into an 8-bit comparator, which wiring is correct?',
        ja: '2 個の 74HC85 をカスケードして 8 ビット比較器にするとき、正しい接続はどれ？',
        ko: '74HC85 두 개를 캐스케이드해 8비트 비교기를 만들 때 올바른 연결은 무엇일까요?',
      },
      options: {
        zh: [
          '低 4 位接高位片，高 4 位接低位片',
          '两片级联输入都固定为 IA=B=1，输出各自独立使用',
          '低位片 IA>B=IA<B=1、IA=B=0，输出接高位片级联输入',
          '低位片 IA>B=0、IA<B=0、IA=B=1，其 QA>B、QA=B、QA<B 分别接高位片的 IA>B、IA=B、IA<B',
        ],
        en: [
          'Low nibble to the high chip, high nibble to the low chip',
          'Tie both chips with IA=B = 1 and use their outputs independently',
          'Low chip IA>B = IA<B = 1, IA=B = 0, outputs to the high chip cascade inputs',
          'Low chip IA>B = 0, IA<B = 0, IA=B = 1; its QA>B, QA=B, QA<B drive the high chip IA>B, IA=B, IA<B respectively',
        ],
        ja: [
          '下位 4 ビットを上位チップへ、上位 4 ビットを下位チップへ接続する',
          '両チップとも IA=B=1 に固定し、出力を独立に使う',
          '下位チップを IA>B=IA<B=1、IA=B=0 とし、出力を上位チップのカスケード入力へ接続する',
          '下位チップを IA>B=0、IA<B=0、IA=B=1 とし、その QA>B、QA=B、QA<B をそれぞれ上位チップの IA>B、IA=B、IA<B へ接続する',
        ],
        ko: [
          '하위 4비트를 상위 칩에, 상위 4비트를 하위 칩에 연결한다',
          '두 칩 모두 IA=B=1로 고정하고 출력을 따로따로 사용한다',
          '하위 칩을 IA>B=IA<B=1, IA=B=0으로 두고 출력을 상위 칩 캐스케이드 입력에 연결한다',
          '하위 칩을 IA>B=0, IA<B=0, IA=B=1로 두고, 그 QA>B, QA=B, QA<B를 각각 상위 칩의 IA>B, IA=B, IA<B에 연결한다',
        ],
      },
      answer: 3,
      explain: {
        zh: '低位片负责低 4 位，它的级联输入要表示“下面没有更低位”，所以 IA>B=0、IA<B=0、IA=B=1；再把低位片的三个输出送到高位片的三个级联输入，高位片比较高 4 位并在高位相等时采用低位片的结果。A 把高低位接反；B 没有级联，两片各说各话；C 的 1,1,0 是无效的级联组合，不是“无更低位”的规定接法。',
        en: 'The low chip handles the low nibble and its cascade inputs must express “nothing lower exists”: IA>B = 0, IA<B = 0, IA=B = 1. Its three outputs then feed the high chip’s cascade inputs, so the high chip compares the upper nibble and adopts the lower result only when the upper nibbles match. Option A swaps the nibbles; option B never cascades, so each chip decides alone; option C uses 1,1,0, which is not the defined “no lower bits” strap.',
        ja: '下位チップは下位 4 ビットを担当し、カスケード入力は「これより下位なし」を表す IA>B=0、IA<B=0、IA=B=1 にします。その 3 出力を上位チップの 3 カスケード入力へ送れば、上位チップは上位 4 ビットを比べ、等しいときだけ下位の結果を採用します。A は上下の割り当てが逆、B はカスケードせず各チップが勝手に判定、C の 1,1,0 は「下位なし」の規定接法ではない無効な組合せです。',
        ko: '하위 칩은 아래 4비트를 맡으며, 캐스케이드 입력이 ‘더 아래 없음’을 뜻하도록 IA>B=0, IA<B=0, IA=B=1로 두어야 합니다. 그런 다음 하위 칩의 출력 세 개를 상위 칩의 캐스케이드 입력 세 개에 보내면, 상위 칩이 위쪽 4비트를 비교하고 위쪽이 같을 때만 아래 결과를 받아들입니다. A는 위아래를 바꿔 놓았고, B는 캐스케이드하지 않아 두 칩이 따로 판단하며, C의 1,1,0은 ‘아래 없음’의 규정 연결이 아닌 잘못된 조합입니다.',
      },
    },
    {
      question: {
        zh: '74HC85 的 A3～A0 与 B3～B0 四位全部相等，级联输入为 IA>B=1、IA<B=0、IA=B=0，则输出是？',
        en: 'All four bits of A and B on a 74HC85 are equal, and the cascade inputs are IA>B = 1, IA<B = 0, IA=B = 0. What are the outputs?',
        ja: '74HC85 で A3〜A0 と B3〜B0 の 4 ビットがすべて等しく、カスケード入力が IA>B=1、IA<B=0、IA=B=0 のとき、出力は？',
        ko: '74HC85에서 A3~A0과 B3~B0의 4비트가 모두 같고 캐스케이드 입력이 IA>B=1, IA<B=0, IA=B=0일 때 출력은 무엇일까요?',
      },
      options: {
        zh: ['QA>B=0，QA=B=1，QA<B=0', 'QA>B=1，QA=B=0，QA<B=0', 'QA>B=1，QA=B=1，QA<B=0', 'QA>B=0，QA=B=0，QA<B=0'],
        en: ['QA>B = 0, QA=B = 1, QA<B = 0', 'QA>B = 1, QA=B = 0, QA<B = 0', 'QA>B = 1, QA=B = 1, QA<B = 0', 'QA>B = 0, QA=B = 0, QA<B = 0'],
        ja: ['QA>B=0、QA=B=1、QA<B=0', 'QA>B=1、QA=B=0、QA<B=0', 'QA>B=1、QA=B=1、QA<B=0', 'QA>B=0、QA=B=0、QA<B=0'],
        ko: ['QA>B=0, QA=B=1, QA<B=0', 'QA>B=1, QA=B=0, QA<B=0', 'QA>B=1, QA=B=1, QA<B=0', 'QA>B=0, QA=B=0, QA<B=0'],
      },
      answer: 1,
      explain: {
        zh: '当本片 4 位全部相等时，74HC85 的输出跟随级联输入：$Q_{A>B}=I_{A>B}$、$Q_{A=B}=I_{A=B}$、$Q_{A<B}=I_{A<B}$。这里 IA>B=1，所以 QA>B=1，其余为 0。选 QA=B=1 的人忘了级联输入优先于“本片相等”；输出全 0 和两个 1 都不符合规定接法下的行为。',
        en: 'When all four on-chip bit pairs are equal, the 74HC85 outputs follow the cascade inputs: $Q_{A>B} = I_{A>B}$, $Q_{A=B} = I_{A=B}$, and $Q_{A<B} = I_{A<B}$. Here IA>B = 1, so QA>B = 1 and the others are 0. Choosing QA=B = 1 forgets that the cascade inputs take over when the on-chip bits tie; all-zero outputs or two highs do not match the specified behavior.',
        ja: 'チップ内の 4 ビットがすべて等しいとき、74HC85 の出力はカスケード入力に従います：$Q_{A>B}=I_{A>B}$、$Q_{A=B}=I_{A=B}$、$Q_{A<B}=I_{A<B}$。ここでは IA>B=1 なので QA>B=1、他は 0 です。QA=B=1 を選ぶと、チップ内が等しいときにカスケード入力が優先されることを忘れています。全 0 や 2 つが 1 になるのも規定接法での動作と合いません。',
        ko: '칩 안 4비트가 모두 같으면 74HC85의 출력은 캐스케이드 입력을 따릅니다: $Q_{A>B}=I_{A>B}$, $Q_{A=B}=I_{A=B}$, $Q_{A<B}=I_{A<B}$. 여기서는 IA>B=1이므로 QA>B=1이고 나머지는 0입니다. QA=B=1을 고르면 칩 내부가 같을 때 캐스케이드 입력이 우선한다는 점을 잊은 것입니다. 모두 0이거나 두 개가 1인 출력도 규정 연결의 동작과 맞지 않습니다.',
      },
    },
  ],
  related: ['xnor-gate', 'xor-gate', 'and-gate', 'adder', 'seven-segment'],
  lab: { engine: 'magnitude-comparator' },
  model3d: { kind: 'dip', label: '74HC85', pins: 16, bodyColor: '#1b1e24', accent: '#c8102e' },
  sources: [
    '数字电子技术 · 第4章 组合逻辑电路 · 4.4.4 数值比较器（1 位/2 位比较器、74HC85 与位数扩展）',
    '数字电子技术 · 第4章 组合逻辑电路 · 4.4.5 算术运算电路（用减法器比较大小）',
    '核心讲义 · 数电 三、组合逻辑电路（常用 MSI 组合模块速查：74HC85 4 位比较器）',
    '核心讲义 · 数电 考前速记（数值比较器与组合模块）',
  ],
};

export default magnitudeComparator;
