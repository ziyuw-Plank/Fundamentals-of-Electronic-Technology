import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-2',
  focus: loc(
    '用逻辑代数把逻辑关系写成最简表达式：掌握与-或、或-与、最小项与最大项、代数化简与卡诺图（2～4 变量，含无关项），并学会用 Verilog HDL 的模块、端口、wire/reg、assign 与门级元件描述电路。',
    'Use Boolean algebra to write logic relations in simplest form: expression forms (SOP/POS), minterms and maxterms, algebraic simplification, and Karnaugh maps for 2–4 variables with don\'t-cares—plus Verilog HDL modules, ports, wire/reg, assign, and gate primitives.',
    '論理代数で論理関係を最も簡単な式に表します。積和形・和積形、最小項と最大項、代数的手法による簡単化、2～4変数のカルノー図（無関係項を含む）を学び、Verilog HDL のモジュール・ポート・wire/reg・assign・ゲートプリミティブによる記述を身に付けます。',
    '논리 대수로 논리 관계를 가장 간단한 식으로 표현합니다. 곱의 합/합의 곱, 최소항과 최대항, 대수적 간소화, 2~4변수 카르노 맵(무관항 포함)을 익히고, Verilog HDL의 모듈·포트·wire/reg·assign·게이트 기본 소자로 회로를 기술합니다.',
  ),
  outline: [
    {
      num: '2.1',
      title: loc('逻辑代数基本定律', 'Laws of Boolean algebra', '論理代数の基本法則', '논리 대수 기본 법칙'),
      points: locList(
        [
          '基本定律：交换律、结合律、分配律 A(B+C)=AB+AC、A+BC=(A+B)(A+C)；互补律 A+A′=1、AA′=0；0-1 律。',
          '摩根定律（反演）：(AB)′=A′+B′，(A+B)′=A′B′；推广时“与/或互换、原/反变量互换、0/1 互换”，并保持原运算顺序（先括号、再与、后或）。',
          '常用公式：吸收 A+AB=A；消去 A+A′B=A+B；并项 AB+AB′=A；冗余（共识）AB+A′C+BC=AB+A′C；对偶规则只互换“与/或”和“0/1”，变量不变。',
        ],
        [
          'Basic laws: commutative, associative, distributive A(B+C)=AB+AC and A+BC=(A+B)(A+C); complement A+A′=1, AA′=0; 0–1 laws.',
          'De Morgan (inversion): (AB)′=A′+B′, (A+B)′=A′B′. For many variables swap AND/OR, literal/complement and 0/1 while keeping evaluation order (parentheses, then AND, then OR).',
          'Useful identities: absorption A+AB=A; elimination A+A′B=A+B; combining AB+AB′=A; consensus AB+A′C+BC=AB+A′C. Duality swaps AND/OR and 0/1 but leaves variables unchanged.',
        ],
        [
          '基本法則：交換・結合・分配 A(B+C)=AB+AC、A+BC=(A+B)(A+C)、相補 A+A′=1、AA′=0、0-1 則。',
          'ド・モルガンの法則：(AB)′=A′+B′、(A+B)′=A′B′。多変数では AND/OR、原変数/反転変数、0/1 を入れ替え、演算順序（括弧→AND→OR）は保ちます。',
          'よく使う公式：吸収 A+AB=A、消去 A+A′B=A+B、併合 AB+AB′=A、冗長項 AB+A′C+BC=AB+A′C。双対規則は AND/OR と 0/1 だけを入れ替え、変数は変えません。',
        ],
        [
          '기본 법칙: 교환·결합·분배 A(B+C)=AB+AC, A+BC=(A+B)(A+C), 상보 A+A′=1, AA′=0, 0-1 법칙.',
          '드모르간 법칙: (AB)′=A′+B′, (A+B)′=A′B′. 여러 변수에서는 AND/OR, 원변수/반전변수, 0/1을 바꾸되 연산 순서(괄호→AND→OR)는 유지합니다.',
          '자주 쓰는 공식: 흡수 A+AB=A, 소거 A+A′B=A+B, 결합 AB+AB′=A, 합의항(컨센서스) AB+A′C+BC=AB+A′C. 쌍대 규칙은 AND/OR과 0/1만 바꾸고 변수는 그대로 둡니다.',
        ],
      ),
    },
    {
      num: '2.2',
      title: loc('逻辑函数表达式的形式：最小项与最大项', 'Expression forms: minterms and maxterms', '論理式の形：最小項と最大項', '논리식 형태: 최소항과 최대항'),
      points: locList(
        [
          '基本形式：与-或式（若干与项相或，如 L = AC + C′D）和或-与式（若干或项相与，如 L = (A+C)(B+C)D）；混合式可变换为这两种基本形式。',
          '最小项 m_i：n 个变量的乘积项，每个变量以原变量或反变量出现且仅一次，共 2^n 个；只有对应的一组变量取值使 m_i = 1，任意两个最小项之积为 0，全体最小项之和为 1。',
          '最小项表达式：由最小项相或构成的标准与-或式，L = Σm(i)。最大项 M_i 为 n 个变量之和，只有一组取值使 M_i = 0；L = ΠM(j)（j 为 L = 0 的行）。',
          '最小项与最大项互补：m_i′ = M_i；例 L(A,B,C) = AB + AC = Σm(3,5,6,7) = ΠM(0,1,2,4)。',
        ],
        [
          'Basic forms: AND-OR (sum of products, e.g. L = AC + C′D) and OR-AND (product of sums, e.g. L = (A+C)(B+C)D); mixed forms can be converted into these two.',
          'Minterm m_i: product of all n variables, each once in true or complemented form; there are 2^n minterms. Exactly one input combination makes m_i = 1; any two minterms AND to 0 and all minterms OR to 1.',
          'Minterm expression: canonical sum-of-products L = Σm(i). Maxterm M_i is a sum of all n variables, equal to 0 for exactly one combination; L = ΠM(j) over rows with L = 0.',
          'Minterms and maxterms are complements: m_i′ = M_i. Example: L(A,B,C) = AB + AC = Σm(3,5,6,7) = ΠM(0,1,2,4).',
        ],
        [
          '基本形：積和形（例 L = AC + C′D）と和積形（例 L = (A+C)(B+C)D）。混合形もこの2つの基本形に変換できます。',
          '最小項 m_i：n 変数の積で、各変数が原変数か反転のどちらかで1回だけ現れる項。全部で 2^n 個あります。m_i = 1 となる入力は1組だけで、任意の2つの積は 0、全体の和は 1 です。',
          '最小項表現：最小項の和による標準積和形 L = Σm(i)。最大項 M_i は n 変数の和で、1組の入力だけで 0 になり、L = ΠM(j)（j は L = 0 の行）です。',
          '最小項と最大項は相補関係 m_i′ = M_i。例：L(A,B,C) = AB + AC = Σm(3,5,6,7) = ΠM(0,1,2,4)。',
        ],
        [
          '기본 형태: 곱의 합(예 L = AC + C′D)과 합의 곱(예 L = (A+C)(B+C)D). 혼합형도 이 두 기본 형태로 변환할 수 있습니다.',
          '최소항 m_i: n개 변수의 곱으로, 각 변수가 원변수 또는 반전형으로 한 번씩 나타나는 항; 모두 2^n개입니다. 단 한 조합에서만 m_i=1이고, 임의의 두 최소항 곱은 0, 전체 합은 1입니다.',
          '최소항 표현: 최소항의 합으로 만든 표준 곱의 합 L = Σm(i). 최대항 M_i는 n개 변수의 합으로 한 조합에서만 0이며, L = ΠM(j)(j는 L=0인 행)입니다.',
          '최소항과 최대항은 서로 보수: m_i′ = M_i. 예: L(A,B,C) = AB + AC = Σm(3,5,6,7) = ΠM(0,1,2,4).',
        ],
      ),
    },
    {
      num: '2.3',
      title: loc('逻辑函数的代数化简法', 'Algebraic simplification', '代数的手法による簡単化', '대수적 간소화'),
      points: locList(
        [
          '最简与-或式：与项数最少，且每个与项中变量数最少；化简可减少门数和输入端数，降低成本并提高可靠性。',
          '并项法 AB + AB′ = A；吸收法 A + AB = A；消去法 A + A′B = A + B；配项/冗余项法 AB + A′C + BC = AB + A′C（BC 为多余项）。',
          '形式变换：为只用一种门，可把最简与-或式变为与非-与非式（两次取反并用摩根定律）、或-与式、或非-或非式、与-或-非式。',
        ],
        [
          'Simplest SOP: fewest product terms and fewest literals per term; this cuts gate count and inputs, lowering cost and raising reliability.',
          'Combining AB + AB′ = A; absorption A + AB = A; elimination A + A′B = A + B; consensus/added term AB + A′C + BC = AB + A′C (BC is redundant).',
          'Form conversion: to use one gate type, convert SOP into NAND-NAND (double inversion plus De Morgan), OR-AND, NOR-NOR, or AND-OR-INVERT.',
        ],
        [
          '最簡積和形：積項の数が最少で、各積項の変数数も最少のもの。ゲート数と入力数を減らし、コスト低減と信頼性向上につながります。',
          '併合 AB + AB′ = A、吸収 A + AB = A、消去 A + A′B = A + B、付加項（冗長項）AB + A′C + BC = AB + A′C（BC は不要）。',
          '形式変換：1種類のゲートだけで実現するため、最簡積和形を NAND-NAND 形（二重否定＋ド・モルガン）、和積形、NOR-NOR 形、AND-OR-INVERT 形に変形します。',
        ],
        [
          '최간 곱의 합: 곱항 수가 가장 적고 각 항의 변수 수도 가장 적은 형태; 게이트 수와 입력 수를 줄여 비용을 낮추고 신뢰성을 높입니다.',
          '결합 AB + AB′ = A; 흡수 A + AB = A; 소거 A + A′B = A + B; 부가항/합의항 AB + A′C + BC = AB + A′C (BC는 불필요).',
          '형태 변환: 한 종류의 게이트만 쓰기 위해 최간 곱의 합을 NAND-NAND(이중 부정+드모르간), 합의 곱, NOR-NOR, AND-OR-INVERT 형태로 바꿉니다.',
        ],
      ),
    },
    {
      num: '2.4',
      title: loc('逻辑函数的卡诺图化简法', 'Karnaugh-map minimization', 'カルノー図による簡単化', '카르노 맵 간소화'),
      points: locList(
        [
          '卡诺图把 n 变量的 2^n 个最小项排成方格，行、列按 00、01、11、10 排列，使几何相邻格只有一个变量不同（逻辑相邻），包括上下底、左右边和四角相邻。',
          '化简步骤：把函数写成最小项表达式并填图（含的项填 1，其余填 0）；把相邻的 1 圈成 2^n 个方格的矩形；每个圈写成一个乘积项（取值不变的变量保留）；各积项相加。',
          '圈组原则：圈内格数为 2^n 且成矩形；圈越大越好、圈数越少越好；同一格可重复圈，但每个新圈须含未被覆盖的 1；例 L = Σm(0,2,5,7,8,10,13,15) 化简为 BD + B′D′。',
          '无关项（×）：某些输入组合不会出现或输出可任意时，其最小项可当 0 或当 1，只用于把圈扩大；例 BCD 奇偶判断中 1010～1111 为 ×，化简得 L = D。',
        ],
        [
          'A Karnaugh map places the 2^n minterms in a grid whose rows and columns follow 00, 01, 11, 10, so geometrically adjacent cells differ in one variable—including top/bottom, left/right and the four corners.',
          'Steps: write the minterm expression and fill the map (1 for included minterms, 0 otherwise); group adjacent 1s into rectangles of 2^n cells; write one product term per group (keep variables that do not change); OR the terms.',
          'Grouping rules: sizes must be 2^n rectangles; make groups as large and as few as possible; a cell may be reused, but every new group must contain an uncovered 1. Example: L = Σm(0,2,5,7,8,10,13,15) = BD + B′D′.',
          'Don\'t-cares (×): for input combinations that never occur or whose output is arbitrary, the minterm may be taken as 0 or 1 only to enlarge groups. In the BCD odd/even detector, 1010–1111 are ×, giving L = D.',
        ],
        [
          'カルノー図は n 変数の 2^n 個の最小項を行列 00・01・11・10 の順に並べ、上下・左右・四隅を含めて隣り合うマスが1変数だけ異なるようにした図です。',
          '手順：最小項表現を書き、該当マスに 1、他に 0 を記入する。隣り合う 1 を 2^n 個の矩形に囲む。各囲みについて値が変わらない変数を残して積項を作り、それらを和にする。',
          '囲みの原則：マス数は 2^n で矩形、大きく・少なく。同じマスを再利用してよいが、新しい囲みは未被覆の 1 を含むこと。例 L = Σm(0,2,5,7,8,10,13,15) = BD + B′D′。',
          '無関係項（×）：生じない入力や出力が任意の入力では、最小項を 0 とも 1 ともみなして囲みを大きくできます。BCD の奇数判定では 1010～1111 が × で、L = D となります。',
        ],
        [
          '카르노 맵은 n변수의 2^n개 최소항을 행·열 00, 01, 11, 10 순서로 배열해, 상하·좌우·네 모서리를 포함한 이웃 칸이 한 변수만 다르게 만든 표입니다.',
          '단계: 최소항 식을 써서 해당 칸에 1, 나머지에 0을 채웁니다. 이웃한 1을 2^n칸 직사각형으로 묶습니다. 각 묶음에서 변하지 않는 변수만 남겨 곱항을 만들고 모두 더합니다.',
          '묶음 원칙: 칸 수는 2^n이고 직사각형; 크게, 적게 묶습니다. 같은 칸을 재사용할 수 있으나 새 묶음은 덮이지 않은 1을 포함해야 합니다. 예: L = Σm(0,2,5,7,8,10,13,15) = BD + B′D′.',
          '무관항(×): 나타나지 않거나 출력이 임의인 입력 조합의 최소항은 0 또는 1로 보아 묶음을 크게 합니다. BCD 홀짝 판별에서 1010~1111은 ×이며 L = D가 됩니다.',
        ],
      ),
    },
    {
      num: '2.5',
      title: loc('硬件描述语言 Verilog HDL 基础', 'Verilog HDL basics', 'ハードウェア記述言語 Verilog HDL の基礎', '하드웨어 기술 언어 Verilog HDL 기초'),
      points: locList(
        [
          '语法基础：注释 // 与 /* */；标识符以字母或下划线开始；关键词小写；四种逻辑值 0、1、x（不确定）、z（高阻）；常量如 3\'b101、8\'he3；parameter 定义符号常量。',
          '数据类型：wire 表示线网（输出随输入变化、物理连线），用于 assign 左侧；reg 表示寄存器型变量（保持状态），只能在 initial 或 always 内赋值；运算符包括位运算、缩位、逻辑、关系、算术、拼接 { } 与条件 ?:。',
          '门级元件：多输入门 and、nand、or、nor、xor、xnor（如 and A1(out,in1,in2,in3)）；多输出门 buf、not（如 not N1(out1,out2,in)）；三态门 bufif1、notif1（控制无效时输出 z）。',
          '程序结构：module 模块名(端口…); … endmodule；端口声明 input/output/inout；三种描述方式——结构（门级实例化）、数据流（assign）、行为（always/if）。例：2 选 1 选择器 Y = D0·S′ + D1·S。',
        ],
        [
          'Syntax: comments // and /* */; identifiers start with a letter or underscore; keywords are lowercase; four logic values 0, 1, x (unknown), z (high impedance); constants like 3\'b101, 8\'he3; parameter names a constant.',
          'Data types: wire is a net (follows its drivers, a physical connection) and is used on the left of assign; reg is a register-type variable (holds state) assigned only in initial/always. Operators include bitwise, reduction, logical, relational, arithmetic, concatenation { } and conditional ?:.',
          'Gate primitives: multi-input and, nand, or, nor, xor, xnor (e.g. and A1(out,in1,in2,in3)); multi-output buf, not (e.g. not N1(out1,out2,in)); tri-state bufif1, notif1 (output z when control is inactive).',
          'Structure: module name(ports); ... endmodule, with input/output/inout declarations. Three description styles: structural (gate instances), dataflow (assign), behavioral (always/if). Example 2-to-1 mux: Y = D0·S′ + D1·S.',
        ],
        [
          '文法：コメント // と /* */、識別子は英字か下線で開始、キーワードは小文字、4つの論理値 0・1・x（不定）・z（高インピーダンス）、定数は 3\'b101、8\'he3 など、parameter で名前付き定数。',
          'データ型：wire はネット（入力に応じて変化する物理配線）で assign の左辺に使用。reg は状態を保持するレジスタ型で initial/always 内でのみ代入。演算子はビット演算・縮約・論理・関係・算術・連結 { }・条件 ?: など。',
          'ゲートプリミティブ：多入力 and・nand・or・nor・xor・xnor（例 and A1(out,in1,in2,in3)）、多出力 buf・not（例 not N1(out1,out2,in)）、三態 bufif1・notif1（制御無効で出力 z）。',
          '構造：module モジュール名(ポート…); … endmodule、ポート宣言 input/output/inout。記述は構造（ゲート実例）・データフロー（assign）・動作（always/if）の3風格。例：2 選 1 選択器 Y = D0·S′ + D1·S。',
        ],
        [
          '문법: 주석 //, /* */; 식별자는 영문자나 밑줄로 시작; 키워드는 소문자; 네 가지 논리값 0, 1, x(미정), z(고임피던스); 상수 3\'b101, 8\'he3; parameter로 기호 상수 정의.',
          '데이터형: wire는 입력에 따라 값이 바뀌는 선망(물리 연결)으로 assign 왼쪽에 사용; reg는 상태를 유지하는 레지스터형으로 initial/always 안에서만 대입. 연산자는 비트·축약·논리·관계·산술·연결 { }·조건 ?: 등.',
          '게이트 기본 소자: 다입력 and, nand, or, nor, xor, xnor(예 and A1(out,in1,in2,in3)); 다출력 buf, not(예 not N1(out1,out2,in)); 3상태 bufif1, notif1(제어 무효 시 출력 z).',
          '구조: module 이름(포트…); … endmodule, 포트 선언 input/output/inout. 세 가지 기술 방식: 구조(게이트 인스턴스), 데이터흐름(assign), 동작(always/if). 예: 2선택 1 멀티플렉서 Y = D0·S′ + D1·S.',
        ],
      ),
    },
  ],
  figures: [
    {
      id: 'd2-forms',
      title: loc('同一函数的五种表达式形式', 'Five equivalent expression forms', '同一関数の5つの式の形', '같은 함수의 다섯 가지 식 형태'),
      tag: 'block',
      points: locList(
        [
          '与-或式：若干与项相或；最简与-或式要求与项数最少且每个与项的变量数最少。',
          '与非-与非式：对最简与-或式两次取反，再用摩根定律把内层取反分配到每个与项。',
          '或-与式由分配律得到（AB + A′C = (A′+B)(A+C)）；再对偶取反可得或非-或非式与与-或-非式。一片芯片只有一种门时，常转为与非-与非式。',
        ],
        [
          'AND-OR (SOP): product terms OR-ed together; the simplest SOP minimizes both the number of terms and literals per term.',
          'NAND-NAND: double-invert the simplest SOP and apply De Morgan to push the inner inversion onto each product term.',
          'OR-AND follows from distribution (AB + A′C = (A′+B)(A+C)); dualizing and inverting gives NOR-NOR and AND-OR-INVERT. With a single-gate-type chip, NAND-NAND is the usual target.',
        ],
        [
          '積和形：積項の和。最簡積和形は積項数と各項の変数数が最少です。',
          'NAND-NAND 形：最簡積和形を二重に否定し、ド・モルガンで内側の否定を各積項に分配します。',
          '和積形は分配則から得られます（AB + A′C = (A′+B)(A+C)）。双対と否定で NOR-NOR 形・AND-OR-INVERT 形になります。1種類のゲートのみの IC では NAND-NAND 形がよく使われます。',
        ],
        [
          '곱의 합: 곱항들을 OR로 묶은 형태; 최간 곱의 합은 항 수와 각 항의 변수 수가 모두 최소입니다.',
          'NAND-NAND: 최간 곱의 합을 이중 부정하고 드모르간으로 안쪽 부정을 각 곱항에 분배합니다.',
          '합의 곱은 분배법칙에서 얻습니다(AB + A′C = (A′+B)(A+C)). 쌍대와 부정으로 NOR-NOR, AND-OR-INVERT 형태를 얻습니다. 한 종류 게이트만 있는 칩에서는 NAND-NAND 형태를 주로 씁니다.',
        ],
      ),
      formulas: [
        formula(String.raw`L=AB+A'C=((AB)'(A'C)')'=(A'+B)(A+C)`, '与-或、与非-与非、或-与三种形式', 'SOP, NAND-NAND and POS forms', '積和形・NAND-NAND 形・和積形', '곱의 합·NAND-NAND·합의 곱 형태'),
        formula(String.raw`L=((A'+B)'+(A+C)')'=(A'C'+AB')'`, '或非-或非式与与-或-非式', 'NOR-NOR and AND-OR-INVERT forms', 'NOR-NOR 形と AND-OR-INVERT 形', 'NOR-NOR 형태와 AND-OR-INVERT 형태'),
      ],
    },
    {
      id: 'd2-kmap',
      title: loc('四变量卡诺图化简示例', 'Four-variable K-map example', '4変数カルノー図の簡単化例', '4변수 카르노 맵 간소화 예'),
      tag: 'block',
      points: locList(
        [
          '行 AB、列 CD 都按格雷码 00、01、11、10 排列，因此几何相邻（含上下、左右、四角）的格只差一个变量。',
          '中间 2×2 的四格（m5、m7、m13、m15）中 B=1、D=1 不变，圈成 BD；四个角（m0、m2、m8、m10）中 B=0、D=0 不变，圈成 B′D′。',
          '两个圈覆盖全部 8 个 1，结果为 L = BD + B′D′；每个 4 格圈消去 2 个变量。',
        ],
        [
          'Rows AB and columns CD both follow Gray order 00, 01, 11, 10, so adjacent cells—including top/bottom, left/right and corners—differ in one variable.',
          'The central 2×2 cells (m5, m7, m13, m15) keep B=1, D=1 → term BD. The four corners (m0, m2, m8, m10) keep B=0, D=0 → term B′D′.',
          'The two groups cover all eight 1s, giving L = BD + B′D′; each 4-cell group eliminates two variables.',
        ],
        [
          '行 AB・列 CD ともグレイ順 00・01・11・10 に並べるため、上下・左右・四隅を含む隣接マスは1変数だけ異なります。',
          '中央の 2×2（m5・m7・m13・m15）では B=1、D=1 が変わらず BD に。四隅（m0・m2・m8・m10）では B=0、D=0 が変わらず B′D′ になります。',
          '2つの囲みが8個の 1 をすべて覆い、L = BD + B′D′ が得られます。4マスの囲み1つで2変数を消去できます。',
        ],
        [
          '행 AB와 열 CD가 모두 그레이 순서 00, 01, 11, 10이므로 상하·좌우·네 모서리를 포함한 이웃 칸은 한 변수만 다릅니다.',
          '가운데 2×2 칸(m5, m7, m13, m15)은 B=1, D=1이 변하지 않아 BD; 네 모서리(m0, m2, m8, m10)는 B=0, D=0이 변하지 않아 B′D′입니다.',
          '두 묶음이 1 여덟 개를 모두 덮어 L = BD + B′D′를 얻습니다. 4칸 묶음 하나가 두 변수를 소거합니다.',
        ],
      ),
      formulas: [
        formula(String.raw`L(A,B,C,D)=\sum m(0,2,5,7,8,10,13,15)=BD+B'D'`, '卡诺图化简结果', 'K-map result', 'カルノー図の簡単化結果', '카르노 맵 간소화 결과'),
      ],
    },
    {
      id: 'd2-dontcare',
      title: loc('含无关项的卡诺图：BCD 奇偶判断', 'K-map with don\'t-cares: BCD odd/even detector', '無関係項を含むカルノー図：BCD 奇数判定', '무관항이 있는 카르노 맵: BCD 홀짝 판별'),
      tag: 'block',
      points: locList(
        [
          '判断一位十进制数的奇偶：奇数输出 1、偶数输出 0。0000～1001 按 BCD 取值，1010～1111 不会出现，对应最小项为无关项 ×。',
          '把 × 当作 1，可把 D=1 的两列（共 8 格，含 6 个 ×）圈成一个圈；圈内 D=1 不变，A、B、C 均被消去。',
          '化简结果 L = D：个位为奇数时 D=1，为偶数时 D=0。若把 × 全当 0，就得不到这么简单的表达式。',
        ],
        [
          'Detect the parity of a decimal digit: output 1 for odd, 0 for even. BCD uses 0000–1001; 1010–1111 never occur, so their minterms are don\'t-cares ×.',
          'Treating × as 1 lets the two D=1 columns (8 cells, including six ×) form one group; D=1 is constant while A, B, C are eliminated.',
          'The result is L = D: the units digit is odd when D=1 and even when D=0. Treating all × as 0 would not give such a simple expression.',
        ],
        [
          '1桁の10進数の奇偶を判定：奇数で 1、偶数で 0。BCD は 0000～1001 を使い、1010～1111 は生じないので最小項は無関係項 × です。',
          '× を 1 とみなすと、D=1 の2列（8マス、うち × が6個）を1つの囲みにできます。D=1 が一定で、A・B・C は消去されます。',
          '結果は L = D。1の位が奇数なら D=1、偶数なら D=0 です。× をすべて 0 とするとこのように簡単になりません。',
        ],
        [
          '한 자리 십진수의 홀짝 판별: 홀수면 1, 짝수면 0. BCD는 0000~1001을 쓰고 1010~1111은 나타나지 않으므로 최소항이 무관항 ×입니다.',
          '×를 1로 보면 D=1인 두 열(8칸, × 6개 포함)을 한 묶음으로 만들 수 있습니다. D=1이 일정하고 A, B, C는 소거됩니다.',
          '결과는 L = D: 일의 자리가 홀수면 D=1, 짝수면 D=0입니다. ×를 모두 0으로 보면 이렇게 간단한 식을 얻지 못합니다.',
        ],
      ),
      formulas: [
        formula(String.raw`L(A,B,C,D)=\sum m(1,3,5,7,9)+\sum d(10,11,12,13,14,15)=D`, 'BCD 奇偶判断的无关项化简', 'Don\'t-care minimization for BCD parity', 'BCD 奇偶判定の無関係項簡単化', 'BCD 홀짝 판별의 무관항 간소화'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`A+AB=A,\qquad A+A'B=A+B,\qquad AB+AB'=A`, '吸收、消去与并项公式', 'Absorption, elimination and combining', '吸収・消去・併合の公式', '흡수·소거·결합 공식'),
    formula(String.raw`AB+A'C+BC=AB+A'C`, '冗余（共识）项 BC 可消去', 'Consensus term BC is redundant', '冗長項（コンセンサス項）BC は消去可能', '합의항 BC는 제거 가능'),
    formula(String.raw`m_i'=M_i,\qquad L=\sum m(i)=\prod M(j)`, '最小项与最大项互补；Σm 与 ΠM 编号互补', 'Minterm/maxterm complement; Σm and ΠM indices complement', '最小項と最大項は相補；Σm と ΠM の番号は補集合', '최소항·최대항 보수; Σm과 ΠM 번호는 여집합'),
    formula(String.raw`L=\sum m(3,5,6,7)=\prod M(0,1,2,4)`, '例：AB + AC 的标准形式', 'Example: canonical forms of AB + AC', '例：AB + AC の標準形', '예: AB + AC의 표준형'),
    formula(String.raw`G=2^k\ \text{cells}\ \Rightarrow\ k\ \text{variables eliminated}`, '卡诺图每个 2^k 格圈消去 k 个变量', 'Each 2^k-cell group eliminates k variables', '2^k マスの囲みは k 変数を消去', '2^k칸 묶음은 k개 변수 소거'),
  ],
  examples: [
    {
      title: loc('将逻辑式化为最小项表达式', 'Expand a function into minterms', '論理式を最小項表現に展開', '논리식을 최소항 표현으로 전개'),
      problem: loc(
        '将 L(A, B, C) = AB + AC 化成最小项表达式。',
        'Expand L(A, B, C) = AB + AC into a minterm expression.',
        'L(A, B, C) = AB + AC を最小項表現に直せ。',
        'L(A, B, C) = AB + AC를 최소항 표현으로 바꾸어라.',
      ),
      steps: [
        {
          text: loc('每个与项缺少变量时，乘以该变量与其反变量之和（X + X′ = 1）。', 'When a product term misses a variable, multiply it by that variable plus its complement (X + X′ = 1).', '積項に欠けている変数があれば、その変数と反転の和（X + X′ = 1）を掛けます。', '곱항에 없는 변수는 그 변수와 반전의 합(X + X′ = 1)을 곱합니다.'),
          tex: String.raw`L=AB(C+C')+A(B+B')C`,
        },
        {
          text: loc('展开并按二进制权 4、2、1 编号：ABC=111→m7，ABC′=110→m6，AB′C=101→m5，A′BC=011→m3。', 'Expand and number by weights 4, 2, 1: ABC=111→m7, ABC′=110→m6, AB′C=101→m5, A′BC=011→m3.', '展開し 4・2・1 の重みで番号付け：ABC=111→m7、ABC′=110→m6、AB′C=101→m5、A′BC=011→m3。', '전개하여 4, 2, 1 가중치로 번호를 붙이면 ABC=111→m7, ABC′=110→m6, AB′C=101→m5, A′BC=011→m3입니다.'),
          tex: String.raw`L=ABC+ABC'+AB'C+A'BC=m_7+m_6+m_5+m_3`,
        },
      ],
      answerTex: String.raw`L(A,B,C)=\sum m(3,5,6,7)=\prod M(0,1,2,4)`,
    },
    {
      title: loc('代数化简：消去冗余项', 'Algebraic simplification: remove the consensus term', '代数簡単化：冗長項の消去', '대수적 간소화: 합의항 제거'),
      problem: loc(
        '用代数法化简 L = AB + A′C + BC。',
        'Simplify L = AB + A′C + BC algebraically.',
        'L = AB + A′C + BC を代数的手法で簡単化せよ。',
        'L = AB + A′C + BC를 대수적으로 간소화하라.',
      ),
      steps: [
        {
          text: loc('BC 缺少 A，用 (A + A′) 配项展开。', 'BC misses A, so expand it with (A + A′).', 'BC には A がないので (A + A′) を掛けて展開します。', 'BC에는 A가 없으므로 (A + A′)를 곱해 전개합니다.'),
          tex: String.raw`L=AB+A'C+(A+A')BC=AB+A'C+ABC+A'BC`,
        },
        {
          text: loc('重新组合：AB + ABC = AB(1 + C)，A′C + A′BC = A′C(1 + B)，两个冗余部分被吸收。', 'Regroup: AB + ABC = AB(1 + C) and A′C + A′BC = A′C(1 + B); both added parts are absorbed.', '組み直すと AB + ABC = AB(1 + C)、A′C + A′BC = A′C(1 + B) となり、付加部分は吸収されます。', '다시 묶으면 AB + ABC = AB(1 + C), A′C + A′BC = A′C(1 + B)이 되어 덧붙인 부분이 흡수됩니다.'),
          tex: String.raw`L=AB(1+C)+A'C(1+B)=AB+A'C`,
        },
      ],
      answerTex: String.raw`L=AB+A'C`,
    },
    {
      title: loc('用卡诺图化简四变量函数', 'Minimize a four-variable function with a K-map', 'カルノー図で4変数関数を簡単化', '카르노 맵으로 4변수 함수 간소화'),
      problem: loc(
        '用卡诺图化简 L(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10, 13, 15)。',
        'Use a Karnaugh map to simplify L(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10, 13, 15).',
        'カルノー図を用いて L(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10, 13, 15) を簡単化せよ。',
        '카르노 맵으로 L(A, B, C, D) = Σm(0, 2, 5, 7, 8, 10, 13, 15)를 간소화하라.',
      ),
      steps: [
        {
          text: loc('填图：在 m0、m2、m5、m7、m8、m10、m13、m15 处填 1，其余填 0，得到四角加中央 2×2 的图案。', 'Fill 1 at m0, m2, m5, m7, m8, m10, m13, m15 and 0 elsewhere: the four corners plus the central 2×2 block.', 'm0・m2・m5・m7・m8・m10・m13・m15 に 1、他に 0 を記入すると、四隅と中央 2×2 のパターンになります。', 'm0, m2, m5, m7, m8, m10, m13, m15에 1, 나머지에 0을 채우면 네 모서리와 가운데 2×2 패턴입니다.'),
          tex: String.raw`L=\sum m(0,2,5,7,8,10,13,15)`,
        },
        {
          text: loc('圈中央 2×2（B=1、D=1 → BD）和四个角（B=0、D=0 → B′D′），每个圈消去 A、C。', 'Group the central 2×2 (B=1, D=1 → BD) and the four corners (B=0, D=0 → B′D′); each group eliminates A and C.', '中央の 2×2（B=1、D=1 → BD）と四隅（B=0、D=0 → B′D′）を囲むと、各囲みで A・C が消えます。', '가운데 2×2(B=1, D=1 → BD)와 네 모서리(B=0, D=0 → B′D′)를 묶으면 각 묶음에서 A, C가 소거됩니다.'),
          tex: String.raw`L=BD+B'D'`,
        },
      ],
      answerTex: String.raw`L=BD+B'D'`,
    },
  ],
  code: [
    {
      title: loc('2 选 1 数据选择器：门级（结构）描述', '2-to-1 mux: gate-level (structural) model', '2選1マルチプレクサ：ゲートレベル（構造）記述', '2선택 1 멀티플렉서: 게이트 레벨(구조) 기술'),
      note: loc(
        'Y = D0·S′ + D1·S。用 not、and、or 门级元件例化，信号顺序为“输出在前、输入在后”。',
        'Y = D0·S′ + D1·S, built from not, and, or gate primitives; port order is output first, then inputs.',
        'Y = D0·S′ + D1·S。not・and・or のゲートプリミティブで構成し、端子順は「出力が先、入力が後」です。',
        'Y = D0·S′ + D1·S. not, and, or 게이트 기본 소자로 구성하며, 단자 순서는 출력이 먼저, 입력이 나중입니다.',
      ),
      code: `module mux2to1 (D0, D1, S, Y);
  input  D0, D1, S;        // 输入端口
  output Y;                // 输出端口
  wire   Snot, A, B;       // 内部连接线

  not U1 (Snot, S);
  and U2 (A, D0, Snot);
  and U3 (B, D1, S);
  or  U4 (Y, A, B);
endmodule`,
    },
    {
      title: loc('2 选 1 数据选择器：数据流描述', '2-to-1 mux: dataflow model', '2選1マルチプレクサ：データフロー記述', '2선택 1 멀티플렉서: 데이터흐름 기술'),
      note: loc(
        'assign 连续赋值描述组合逻辑；赋值号左边必须是 wire 型。',
        'assign describes combinational logic continuously; the left-hand side must be a wire.',
        'assign の連続代入で組合せ論理を記述します。左辺は wire 型でなければなりません。',
        'assign 연속 대입으로 조합 논리를 기술하며, 왼쪽은 반드시 wire형이어야 합니다.',
      ),
      code: `module mux2to1_dataflow (D0, D1, S, Y);
  input  D0, D1, S;
  output Y;
  wire   Y;

  assign Y = (~S & D0) | (S & D1);
endmodule`,
    },
    {
      title: loc('2 选 1 数据选择器：行为描述', '2-to-1 mux: behavioral model', '2選1マルチプレクサ：動作記述', '2선택 1 멀티플렉서: 동작 기술'),
      note: loc(
        'always 过程块中，被赋值的输出必须声明为 reg 型；敏感表列出 S、D0、D1。',
        'In an always block the assigned output must be reg; the sensitivity list contains S, D0 and D1.',
        'always ブロック内で代入する出力は reg 型で宣言します。感度リストに S・D0・D1 を並べます。',
        'always 블록에서 대입되는 출력은 reg형으로 선언하며, 감도 목록에 S, D0, D1을 넣습니다.',
      ),
      code: `module mux2to1_bh (D0, D1, S, Y);
  input  D0, D1, S;
  output Y;
  reg    Y;

  always @(S or D0 or D1)
    if (S == 1) Y = D1;
    else        Y = D0;
endmodule`,
    },
    {
      title: loc('基本门级元件与三态门调用', 'Gate primitives and tri-state buffers', '基本ゲート素子と三態ゲートの記述', '기본 게이트 소자와 3상태 버퍼 호출'),
      note: loc(
        '多输入门 and/or/xor 可接多个输入；buf/not 可接多个输出；bufif1 在控制为 1 时传输、为 0 时输出高阻 z。',
        'Multi-input gates and/or/xor accept several inputs; buf/not drive several outputs; bufif1 transfers data when control is 1 and outputs z when it is 0.',
        '多入力ゲート and/or/xor は複数入力可、buf/not は複数出力可。bufif1 は制御 1 でデータを伝え、0 で高インピーダンス z を出力します。',
        '다입력 게이트 and/or/xor는 여러 입력을, buf/not은 여러 출력을 가질 수 있습니다. bufif1은 제어가 1이면 데이터를 전달하고 0이면 고임피던스 z를 출력합니다.',
      ),
      code: `// 多输入门：输出在前，输入在后
and  A1 (out_and,  a, b, c);
nand N1 (out_nand, a, b);
or   O1 (out_or,   a, b);
nor  R1 (out_nor,  a, b);
xor  X1 (out_xor,  a, b);

// 多输出门：输入在最后
buf  B1 (out1, out2, in);
not  I1 (nout1, nout2, in);

// 三态门：数据输入、控制输入
bufif1 T1 (bus, data, en);   // en = 1: bus = data; en = 0: z
notif1 T2 (bus, data, en);   // en = 1: bus = ~data; en = 0: z`,
    },
  ],
};

export default lecture;
