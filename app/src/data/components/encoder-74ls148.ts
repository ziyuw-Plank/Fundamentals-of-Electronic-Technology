import type { ComponentDoc } from '../../types';

const encoder74ls148: ComponentDoc = {
  id: 'encoder-74ls148',
  course: 'digital',
  category: 'combinational',
  chapter: 'digital-4',
  order: 38,
  level: 'core',
  name: { zh: 'CD4532 / 74LS148 优先编码器', en: 'CD4532 / 74LS148 Priority Encoder', ja: 'CD4532 / 74LS148 優先エンコーダ', ko: 'CD4532 / 74LS148 우선순위 인코더' },
  alias: { zh: 'CD4532 / 8 线-3 线优先编码器 / 74LS148 对照', en: 'CD4532 / 8-to-3 priority encoder / 74LS148 comparison', ja: 'CD4532 / 8 入力-3 出力優先エンコーダ / 74LS148 対照', ko: 'CD4532 / 8-to-3 우선순위 인코더 / 74LS148 비교' },
  symbol: 'encoder',
  tagline: {
    zh: '把 8 路请求里最紧急的那一路，压缩成 3 位二进制编号。',
    en: 'Turns the most urgent of eight active-low requests into a 3-bit binary number.',
    ja: '8 本の要求線のうち最も優先度の高い 1 本を、3 ビットの 2 進番号に圧縮します。',
    ko: '8개의 요청 중 가장 우선순위가 높은 하나를 3비트 2진 번호로 압축합니다.',
  },
  analogy: {
    zh: '想象急诊室同时来了 8 位病人，分诊护士不会挨个登记，而是只看病情最重的那一位，并报出他的编号。74LS148 就是数字电路里的分诊护士：I7′～I0′ 是 8 个“呼救按钮”，优先级从 I7′（最高）依次降到 I0′（最低），它只把当前最紧急的那个输入翻译成 3 位二进制编号。要注意，它的“按钮按下”和“报出的编号”都采用低电平有效，像是反着报号。',
    en: 'Imagine eight patients arriving at an emergency room at once. A triage nurse does not register them one by one; she looks only at the most serious case and calls out that patient’s number. The 74LS148 is that triage nurse in a digital circuit: I7′ through I0′ are eight call buttons, with priority running from I7′ (highest) down to I0′ (lowest), and it translates only the most urgent active request into a 3-bit binary number. One twist: both the “buttons” and the “number” are active-low, so the signaling works in reverse.',
    ja: '救急外来に 8 人の患者が同時に到着したと想像してください。トリアージの看護師は全員を順番に受付するのではなく、最も重症な 1 人だけを見て、その番号を告げます。74LS148 はディジタル回路におけるその看護師です。I7′〜I0′ が 8 個の「呼び出しボタン」で、優先度は I7′（最高）から I0′（最低）へ下がり、今もっとも緊急な有効入力だけを 3 ビットの 2 進番号に変換します。ただし「ボタン」も「番号」も負論理（低レベル有効）で、逆の表現になる点に注意します。',
    ko: '응급실에 환자 8명이 동시에 도착했다고 생각해 보세요. 분류 담당 간호사는 환자를 차례로 접수하지 않고 가장 위중한 한 명만 보고 그 번호를 외칩니다. 74LS148은 디지털 회로의 그 간호사입니다. I7′~I0′이 8개의 ‘호출 버튼’이고, 우선순위는 I7′(가장 높음)에서 I0′(가장 낮음)으로 내려가며, 현재 가장 긴급한 유효 입력 하나만 3비트 2진 번호로 바꿉니다. 다만 ‘버튼’과 ‘번호’가 모두 저레벨 유효(액티브 로우)여서 반대로 표현된다는 점에 주의하세요.',
  },
  overview: {
    zh: '本课程以高电平有效的 CD4532 为主（I7 最高、EI/EO/GS 高有效，两片可扩展为 16 线-4 线，详见第 4 章电路图谱）；下面以低电平有效的 74LS148 作对照，帮助分清两种极性。74LS148 是经典的 8 线-3 线优先编码器：8 个输入 I7′～I0′ 和 3 个输出 A2′～A0′ 全部低电平有效，另有使能输入 EI′、组选标志 GS′ 和使能输出 EO′。它解决的问题是：当多个输入同时有效时，普通编码器会输出混乱，而优先编码器只对优先级最高的输入（编号最大者）编码。它常用于键盘扫描、多中断源仲裁和故障报警，用 3 根线就能读出 8 路请求中最紧急的一路。关键陷阱是：输出是编号的“反码”，而且只有 I0′ 有效时 $A_2′A_1′A_0′=111$，看起来和“没有任何输入”一模一样，必须结合 GS′（有效时为 0）来区分。',
    en: 'The course uses the active-high CD4532 (I7 highest, active-high EI/EO/GS; two chips expand to 16-to-4 — see the Chapter 4 circuit atlas). The active-low 74LS148 is shown below as a comparison to clarify the polarity difference. The 74LS148 is the classic 8-line-to-3-line priority encoder: its eight inputs I7′–I0′ and three outputs A2′–A0′ are all active-low, and it adds an enable input EI′, a group-select flag GS′, and an enable output EO′. It solves a real problem: when several inputs are active at once, a plain encoder produces a confused output, whereas a priority encoder encodes only the highest-priority input (the largest index). You will find it in keypad scanning, interrupt arbitration, and fault annunciators, where three wires report the most urgent of eight requests. The key trap is that the output is the inverted index, and when only I0′ is active $A_2′A_1′A_0′=111$ looks exactly like “no input at all”; GS′ (low when a valid input is encoded) is what tells the two cases apart.',
    ja: '本講義では高レベル有効の CD4532 を中心に扱います（I7 が最優先、EI/EO/GS は高レベル有効、2 チップで 16 入力-4 出力に拡張。第 4 章の回路図を参照）。以下では低レベル有効の 74LS148 を対照として示し、極性の違いを整理します。74LS148 は定番の 8 入力-3 出力優先エンコーダです。8 本の入力 I7′〜I0′ と 3 本の出力 A2′〜A0′ はすべて負論理で、さらにイネーブル入力 EI′、グループ選択フラグ GS′、イネーブル出力 EO′ を備えます。複数の入力が同時に有効になると通常のエンコーダは出力が乱れますが、優先エンコーダは最も優先度の高い入力（番号が最大のもの）だけを符号化するので、この問題を解決できます。キーパッド走査、割り込み要求の調停、故障警報など、8 本の要求のうち最も緊急な 1 本を 3 本の信号線で読み出す場面で使われます。最大の注意点は、出力が番号の反転コードであること、そして I0′ だけが有効なとき $A_2′A_1′A_0′=111$ となり「入力なし」と見分けがつかないことです。両者は GS′（有効な入力を符号化しているとき 0）で区別します。',
    ko: '이 과정에서는 고레벨 유효인 CD4532를 중심으로 다룹니다(I7이 최우선, EI/EO/GS 고레벨 유효, 2칩으로 16입력-4출력 확장 — 4장 회로 도감 참고). 아래에서는 저레벨 유효인 74LS148을 비교용으로 설명해 극성 차이를 정리합니다. 74LS148은 대표적인 8입력-3출력 우선순위 인코더입니다. 8개의 입력 I7′~I0′과 3개의 출력 A2′~A0′은 모두 저레벨 유효이고, 여기에 인에이블 입력 EI′, 그룹 선택 플래그 GS′, 인에이블 출력 EO′이 더해집니다. 여러 입력이 동시에 유효할 때 일반 인코더는 출력이 엉키지만, 우선순위 인코더는 가장 우선순위가 높은 입력(번호가 가장 큰 입력)만 부호화하므로 이 문제를 해결합니다. 키패드 스캔, 다중 인터럽트 중재, 고장 경보처럼 8개의 요청 중 가장 긴급한 하나를 3가닥 선으로 읽어 내는 곳에 쓰입니다. 핵심 함정은 출력이 번호의 반전 코드이고, I0′만 유효할 때 $A_2′A_1′A_0′=111$이 되어 ‘입력 없음’과 똑같아 보인다는 점입니다. GS′(유효한 입력을 부호화할 때 0)로 두 경우를 구분해야 합니다.',
  },
  principle: [
    {
      title: { zh: '① 为什么需要“优先”：普通编码器的难处', en: '① Why priority? The weakness of a plain encoder', ja: '① なぜ「優先」が必要か：通常エンコーダの弱点', ko: '① 왜 ‘우선순위’가 필요할까: 일반 인코더의 약점' },
      text: {
        zh: '普通编码器默认“同一时刻只有一个输入有效”，例如 4 线-2 线编码器在 I1 和 I2 同时为 1 时就无法给出正确编号。现实系统里多个请求常常同时到来，所以优先编码器给每个输入预先排好优先级：74LS148 规定 I7′ 最高，依次降低到 I0′ 最低。工作时它检查所有有效输入，只对编号最大的那一个编码，其余全部忽略；因此多个请求同时出现也不会混乱。',
        en: 'A plain encoder assumes that only one input is active at a time; for example, a 4-to-2 encoder cannot produce a meaningful code when I1 and I2 are both 1. Real systems often see several requests at once, so a priority encoder assigns a fixed rank to every input: in the 74LS148, I7′ is highest and I0′ is lowest. It looks at all active inputs and encodes only the one with the largest index, ignoring the rest, so simultaneous requests never produce a confused code.',
        ja: '通常のエンコーダは「同時に 1 入力だけが有効」という前提で動きます。たとえば 4 入力-2 出力エンコーダでは、I1 と I2 が同時に 1 になると正しい番号を出せません。現実のシステムでは複数の要求が同時に来ることが多いため、優先エンコーダは各入力にあらかじめ優先順位を付けます。74LS148 では I7′ が最高、I0′ が最低です。有効な入力をすべて調べ、番号が最大の 1 つだけを符号化して他を無視するので、同時に要求が来ても出力は乱れません。',
        ko: '일반 인코더는 한 번에 하나의 입력만 유효하다고 가정합니다. 예를 들어 4입력-2출력 인코더는 I1과 I2가 동시에 1이면 올바른 번호를 내지 못합니다. 실제 시스템에서는 여러 요청이 동시에 들어오는 일이 많으므로, 우선순위 인코더는 각 입력에 미리 순위를 정해 둡니다. 74LS148은 I7′이 가장 높고 I0′이 가장 낮습니다. 유효한 입력을 모두 살펴 번호가 가장 큰 하나만 부호화하고 나머지는 무시하므로, 요청이 동시에 들어와도 출력이 엉키지 않습니다.',
      },
    },
    {
      title: { zh: '② 低有效规则与功能表：先找最靠前的 0', en: '② Active-low rules and function table: find the first 0 from the top', ja: '② 負論理の規則と機能表：上から最初の 0 を探す', ko: '② 저레벨 유효 규칙과 기능표: 위에서부터 첫 0을 찾는다' },
      text: {
        zh: '74LS148 的输入 I7′～I0′ 低电平有效：某位为 0 就表示那一路有请求。只有在 EI′=0 使能时芯片才工作；使能后，输出 $A_2′A_1′A_0′$ 是“最高优先有效输入编号”的 3 位二进制逐位取反：I7′ 有效（编号 7=111）→ $A′=000$；I6′ 有效（110）→ 001；I5′ 有效（101）→ 010；I3′ 有效（011）→ 100；I0′ 有效（000）→ 111。若 EI′=0 但八个输入全为 1（无请求），则 $A′=111$、GS′=1、EO′=0；只要有请求，GS′ 就变 0、EO′ 变 1（I0′ 单独有效时 GS′ 同样为 0）。若 EI′=1，芯片被禁止，$A′=111$、GS′=1、EO′=1，与输入无关。',
        en: 'The inputs I7′–I0′ are active-low: a 0 means that line is requesting. The chip works only when EI′ = 0; once enabled, the output $A_2′A_1′A_0′$ is the bitwise inverse of the 3-bit index of the highest-priority active input. I7′ active (index 7 = 111) gives $A′ = 000$; I6′ active (110) gives 001; I5′ active (101) gives 010; I3′ active (011) gives 100; I0′ active (000) gives 111. If EI′ = 0 but all eight inputs are 1 (no request), then $A′ = 111$, GS′ = 1, and EO′ = 0. Whenever any request is active, GS′ goes to 0 and EO′ to 1 — including the case where only I0′ is active, which still pulls GS′ low. If EI′ = 1, the chip is disabled and $A′ = 111$, GS′ = 1, EO′ = 1 regardless of the inputs.',
        ja: '入力 I7′〜I0′ は負論理で、0 の線が要求を出していることを表します。チップは EI′ = 0 のときだけ動作します。イネーブル時、出力 $A_2′A_1′A_0′$ は「最も優先度の高い有効入力の番号」の 3 ビット 2 進数をビットごとに反転したものです。I7′ 有効（番号 7 = 111）なら $A′ = 000$、I6′ 有効（110）なら 001、I5′ 有効（101）なら 010、I3′ 有効（011）なら 100、I0′ 有効（000）なら 111 です。EI′ = 0 で 8 入力がすべて 1（要求なし）のときは $A′ = 111$、GS′ = 1、EO′ = 0 になります。要求が 1 つでも有効なら GS′ は 0、EO′ は 1 になります（I0′ だけが有効な場合も GS′ は 0）。EI′ = 1 のときは禁止状態で、入力によらず $A′ = 111$、GS′ = 1、EO′ = 1 です。',
        ko: '입력 I7′~I0′은 저레벨 유효입니다. 즉 0인 선이 요청을 보내는 것입니다. 칩은 EI′=0일 때만 동작합니다. 인에이블되면 출력 $A_2′A_1′A_0′$은 ‘가장 우선순위가 높은 유효 입력의 번호’를 3비트 2진수로 나타낸 뒤 비트마다 반전한 값입니다. I7′ 유효(번호 7=111)이면 $A′=000$, I6′ 유효(110)이면 001, I5′ 유효(101)이면 010, I3′ 유효(011)이면 100, I0′ 유효(000)이면 111입니다. EI′=0인데 8개 입력이 모두 1(요청 없음)이면 $A′=111$, GS′=1, EO′=0입니다. 요청이 하나라도 유효하면 GS′는 0, EO′는 1이 됩니다(I0′만 유효해도 GS′는 0). EI′=1이면 칩이 금지되어 입력과 관계없이 $A′=111$, GS′=1, EO′=1입니다.',
      },
    },
    {
      title: { zh: '③ 内部怎样“一眼挑出最大编号”', en: '③ How the chip picks the largest index in one pass', ja: '③ 内部で最大番号を一発で選ぶ仕組み', ko: '③ 내부에서 가장 큰 번호를 한 번에 고르는 방법' },
      text: {
        zh: '可以先定义“真正胜出”的信号 $H_i$：第 $i$ 路有请求（$I_i′=0$），并且所有编号比它大的输入都无效，同时芯片已使能。这样 $H_i$ 之间是互斥的，最多只有一个为 1。把胜出编号的二进制位记作 $B_2B_1B_0$，则 $B_2=H_4+H_5+H_6+H_7$，$B_1=H_2+H_3+H_6+H_7$，$B_0=H_1+H_3+H_5+H_7$，输出端再取反得到 $A_2′A_1′A_0′$。组选标志 GS′ 在任意 $H_i=1$ 时为 0，否则为 1；EO′ 只在“已使能且所有输入均无效”时为 0，所以它能告诉后级“这一片没有任何请求”。',
        en: 'Define a “winner” signal $H_i$ for each line: line $i$ is requesting ($I_i′ = 0$), every higher-numbered input is inactive, and the chip is enabled. The $H_i$ signals are mutually exclusive, so at most one is 1. Let the winning index bits be $B_2B_1B_0$; then $B_2 = H_4+H_5+H_6+H_7$, $B_1 = H_2+H_3+H_6+H_7$, and $B_0 = H_1+H_3+H_5+H_7$, and the pins output the complements $A_2′A_1′A_0′$. The group-select flag GS′ is 0 when any $H_i$ is 1 and 1 otherwise; EO′ is 0 only when the chip is enabled and every input is inactive, telling the next chip “nothing to encode here.”',
        ja: '各線について「勝者」信号 $H_i$ を考えます。第 $i$ 線が要求中（$I_i′ = 0$）で、それより番号の大きい入力がすべて無効、かつチップがイネーブルである、という条件です。$H_i$ どうしは排他なので、1 になるのは最大 1 本です。勝った番号のビットを $B_2B_1B_0$ とすると、$B_2 = H_4+H_5+H_6+H_7$、$B_1 = H_2+H_3+H_6+H_7$、$B_0 = H_1+H_3+H_5+H_7$ となり、ピンにはその反転 $A_2′A_1′A_0′$ が現れます。グループ選択フラグ GS′ はどれかの $H_i$ が 1 なら 0、そうでなければ 1 です。EO′ は「イネーブルかつ全入力が無効」のときだけ 0 になり、後段のチップに「こちらには符号化するものがありません」と伝えます。',
        ko: '각 선에 대해 ‘승자’ 신호 $H_i$를 생각해 봅시다. $i$번 선이 요청 중이고($I_i′=0$), 번호가 더 큰 입력은 모두 무효이며, 칩이 인에이블된 상태라는 뜻입니다. $H_i$들은 서로 배타적이므로 1이 되는 것은 많아야 하나입니다. 이긴 번호의 비트를 $B_2B_1B_0$라 하면 $B_2=H_4+H_5+H_6+H_7$, $B_1=H_2+H_3+H_6+H_7$, $B_0=H_1+H_3+H_5+H_7$이고, 핀에는 그 반전인 $A_2′A_1′A_0′$이 나옵니다. 그룹 선택 플래그 GS′는 어떤 $H_i$라도 1이면 0, 아니면 1입니다. EO′는 ‘인에이블 상태이고 모든 입력이 무효’일 때만 0이 되어, 다음 칩에 “여기에는 부호화할 것이 없다”고 알려 줍니다.',
      },
    },
    {
      title: { zh: '④ 两片级联：从 8 线-3 线扩成 16 线-4 线', en: '④ Cascading two chips: 8-to-3 becomes 16-to-4', ja: '④ 2 個のカスケード：8 入力-3 出力を 16 入力-4 出力へ', ko: '④ 두 칩 캐스케이드: 8-to-3을 16-to-4로 확장' },
      text: {
        zh: '级联时将高位片（接输入 8～15，即 $I_{15}′$～$I_8′$）的 EI′ 接地使其常使能，把它的 EO′ 接到低位片（输入 0～7）的 EI′。只要高位片有请求，它的 EO′=1 就禁止低位片，低位片输出保持 111；高位片无请求时 EO′=0，低位片才工作。于是高 4 位编码 $A_3$ 就是高位片 GS′ 的反相（高位片有请求时 $A_3=1$），低 3 位则是两片编码按正逻辑相或；换成低有效引脚，就是把两片的 $A_2′A_1′A_0′$ 逐位相与。总 GS′ 为两片 GS′ 相与，总 EO′ 取低位片的 EO′。例如 $I_{13}′$ 与 $I_5′$ 同时有效时，高位片看到组内编号 5，输出编码 13（1101），低位片被禁止。',
        en: 'To cascade, enable the high-order chip (inputs 8–15, $I_{15}′$–$I_8′$) permanently by tying its EI′ to ground, and feed its EO′ to the low-order chip’s EI′ (inputs 0–7). Whenever the high chip has a request, its EO′ = 1 disables the low chip, whose outputs stay at 111; only when the high chip has no request does EO′ = 0 enable the low chip. The fourth code bit $A_3$ is the inverse of the high chip’s GS′ ($A_3 = 1$ when the high group is active), and the lower three bits are the positive-logic OR of the two chips’ codes — on the active-low pins this means ANDing $A_2′A_1′A_0′$ bit by bit. The overall GS′ is the AND of both GS′ pins, and the overall EO′ comes from the low chip. For example, if $I_{13}′$ and $I_5′$ are both active, the high chip encodes local index 5, giving overall code 13 (1101), while the low chip is disabled.',
        ja: 'カスケードでは、上位チップ（入力 8〜15、$I_{15}′$〜$I_8′$）の EI′ をグラウンドに接続して常時イネーブルにし、その EO′ を下位チップ（入力 0〜7）の EI′ に接続します。上位チップに要求があると EO′ = 1 となって下位チップを禁止し、下位出力は 111 のままです。上位チップに要求がないときだけ EO′ = 0 となり下位チップが動作します。4 ビット目の符号 $A_3$ は上位チップの GS′ の反転（上位グループが有効なら $A_3 = 1$）で、下位 3 ビットは 両チップの符号の正論理での論理和です。負論理のピンでは $A_2′A_1′A_0′$ をビットごとに論理積します。全体の GS′ は両チップの GS′ の論理積、全体の EO′ は下位チップの EO′ です。たとえば $I_{13}′$ と $I_5′$ が同時に有効なら、上位チップはグループ内番号 5 を符号化して全体で 13（1101）を出力し、下位チップは禁止されます。',
        ko: '캐스케이드할 때는 상위 칩(입력 8~15, $I_{15}′$~$I_8′$)의 EI′를 접지해 항상 인에이블로 두고, 그 EO′를 하위 칩(입력 0~7)의 EI′에 연결합니다. 상위 칩에 요청이 하나라도 있으면 EO′=1이 되어 하위 칩을 금지하고, 하위 출력은 111로 유지됩니다. 상위 칩에 요청이 없을 때만 EO′=0이 되어 하위 칩이 동작합니다. 4번째 코드 비트 $A_3$는 상위 칩 GS′의 반전이고(상위 그룹이 유효하면 $A_3=1$), 하위 3비트는 두 칩 코드를 정논리로 OR한 값입니다. 저레벨 유효 핀에서는 $A_2′A_1′A_0′$을 비트별로 AND하는 것과 같습니다. 전체 GS′는 두 칩 GS′의 AND이고, 전체 EO′는 하위 칩의 EO′입니다. 예를 들어 $I_{13}′$과 $I_5′$이 동시에 유효하면 상위 칩이 그룹 내 번호 5를 부호화해 전체 코드 13(1101)을 내고, 하위 칩은 금지됩니다.',
      },
    },
    {
      title: { zh: '⑤ 在系统中的用法与实战注意', en: '⑤ Using it in a system, and practical cautions', ja: '⑤ システムでの使い方と実務上の注意', ko: '⑤ 시스템 활용과 실전 주의사항' },
      text: {
        zh: '典型用法是键盘或 8 路故障输入：8 个按键或传感器接 $I_7′$～$I_0′$，输出 $A_2′A_1′A_0′$ 经反相（或软件取反）得到 0～7 的编号，GS′ 接单片机的外部中断或状态输入，用来判断“这次编码是否有效”。因为 74LS148 是纯组合电路，输入切换时输出可能有毛刺；数据手册还提示：当所有输入均为高、EI′ 由 1 跳变到 0 时，GS′ 可能出现短暂的低电平，所以应等信号稳定后再选通或加锁存器。另请注意 74LS148 与输入、输出均为高有效的 CD4532 引脚和极性都不同，不能直接互换。',
        en: 'A typical use is a keypad or eight-line fault panel: connect the eight buttons or sensors to $I_7′$–$I_0′$, invert $A_2′A_1′A_0′$ in hardware or software to get an index 0–7, and use GS′ as a valid-code flag or microcontroller interrupt so the CPU knows when the code means something. Because the 74LS148 is purely combinational, its outputs can glitch while inputs change; the datasheet also warns that with all inputs high, a high-to-low transition on EI′ can produce a brief low pulse on GS′. Strobe the code after it settles, or latch it. Also note that the CD4532, a similar priority encoder with active-high inputs and outputs, has a different pinout and polarity and is not a drop-in replacement.',
        ja: '代表的な用途はキーパッドや 8 系統の故障入力です。8 個のボタンやセンサを $I_7′$〜$I_0′$ に接続し、$A_2′A_1′A_0′$ をハードウェアかソフトウェアで反転して 0〜7 の番号を得て、GS′ を有効コードのフラグやマイコンの割り込みに使います。74LS148 は純粋な組合せ回路なので、入力の切替中に出力へグリッチが出ることがあります。またデータシートには、全入力が High の状態で EI′ が High から Low へ変化すると GS′ に短い Low パルスが出る場合があると注意されています。信号が安定してからストローブするか、ラッチを入れてください。なお、入力・出力が正論理の類似品 CD4532 はピン配置も極性も異なり、そのまま差し替えることはできません。',
        ko: '대표적인 용도는 키패드나 8채널 고장 입력입니다. 버튼이나 센서 8개를 $I_7′$~$I_0′$에 연결하고, $A_2′A_1′A_0′$을 하드웨어나 소프트웨어로 반전해 0~7 번호를 얻으며, GS′를 유효 코드 플래그나 마이크로컨트롤러 인터럽트로 사용해 CPU가 코드의 의미를 알 수 있게 합니다. 74LS148은 순수 조합 회로이므로 입력이 바뀌는 동안 출력에 글리치가 생길 수 있습니다. 데이터시트는 또한 모든 입력이 하이일 때 EI′가 하이에서 로우로 변하면 GS′에 짧은 로우 펄스가 나타날 수 있다고 경고합니다. 신호가 안정된 뒤에 스트로브하거나 래치를 추가하세요. 입력과 출력이 고레벨 유효인 비슷한 칩 CD4532는 핀 배열과 극성이 달라 그대로 대체할 수 없습니다.',
      },
    },
  ],
  pins: [
    {
      name: 'I7′–I0′',
      role: {
        zh: '8 路编码输入，全部低电平有效；I7′（引脚 4）优先级最高，I6′、I5′、I4′ 依次为引脚 3、2、1，I3′、I2′、I1′、I0′ 为引脚 13、12、11、10，I0′ 优先级最低。',
        en: 'Eight active-low code inputs; I7′ (pin 4) has highest priority, I6′, I5′, I4′ are pins 3, 2, 1, and I3′, I2′, I1′, I0′ are pins 13, 12, 11, 10, with I0′ lowest.',
        ja: '8 本の負論理符号化入力。I7′（ピン 4）が最優先で、I6′・I5′・I4′ がピン 3・2・1、I3′・I2′・I1′・I0′ がピン 13・12・11・10、I0′ が最低優先です。',
        ko: '8개의 저레벨 유효 부호화 입력. I7′(4번 핀)이 가장 높고, I6′·I5′·I4′는 3·2·1번 핀, I3′·I2′·I1′·I0′는 13·12·11·10번 핀이며 I0′이 가장 낮습니다.',
      },
    },
    {
      name: 'EI′',
      role: {
        zh: '使能输入（引脚 5），低电平有效；接 0 时芯片工作，接 1（或悬空被 TTL 视为高电平）时全部输出无效。',
        en: 'Enable input (pin 5), active-low; the chip runs when it is 0; when it is 1 (or left floating, which TTL reads as high) all outputs are inactive.',
        ja: 'イネーブル入力（ピン 5）で負論理。0 で動作し、1（または TTL で High と見なされる未接続）では全出力が無効になります。',
        ko: '인에이블 입력(5번 핀)으로 저레벨 유효입니다. 0이면 동작하고, 1이거나 TTL에서 하이로 읽히는 부유 상태이면 모든 출력이 무효입니다.',
      },
    },
    {
      name: 'A2′',
      role: {
        zh: '编码最高位（MSB）输出（引脚 6），低电平有效；为编号最高位的反码。',
        en: 'Most significant code output (pin 6), active-low; it is the inverse of the top index bit.',
        ja: '符号の最上位ビット（MSB）出力（ピン 6）で負論理。番号の最上位ビットの反転です。',
        ko: '코드의 최상위 비트(MSB) 출력(6번 핀)으로 저레벨 유효이며, 번호 최상위 비트의 반전입니다.',
      },
    },
    {
      name: 'A1′',
      role: {
        zh: '编码中间位输出（引脚 7），低电平有效。',
        en: 'Middle code output (pin 7), active-low.',
        ja: '符号の中間ビット出力（ピン 7）で負論理。',
        ko: '코드의 중간 비트 출력(7번 핀)으로 저레벨 유효입니다.',
      },
    },
    {
      name: 'A0′',
      role: {
        zh: '编码最低位（LSB）输出（引脚 9），低电平有效；有效时 $A_2′A_1′A_0′$ 为最高优先输入编号的反码，例如 I5′ 胜出时为 010。',
        en: 'Least significant code output (pin 9), active-low; when valid, $A_2′A_1′A_0′$ is the inverted index of the highest-priority input, e.g. 010 when I5′ is the winner.',
        ja: '符号の最下位ビット（LSB）出力（ピン 9）で負論理。有効時、$A_2′A_1′A_0′$ は最優先入力の番号の反転で、例えば I5′ が勝つと 010 です。',
        ko: '코드의 최하위 비트(LSB) 출력(9번 핀)으로 저레벨 유효입니다. 유효할 때 $A_2′A_1′A_0′$은 최우선 입력 번호의 반전이며, 예를 들어 I5′이 이기면 010입니다.',
      },
    },
    {
      name: 'GS′',
      role: {
        zh: '组选标志（引脚 14），低电平有效；芯片已使能且至少一个输入有效时为 0，表示当前输出是有效编码；无请求或未使能时为 1。',
        en: 'Group-select flag (pin 14), active-low; it is 0 when the chip is enabled and at least one input is active, marking the code as valid, and 1 when there is no request or the chip is disabled.',
        ja: 'グループ選択フラグ（ピン 14）で負論理。イネーブルかつ 1 つ以上の入力が有効なとき 0 になり、出力が有効な符号であることを示します。要求なしまたは禁止時は 1 です。',
        ko: '그룹 선택 플래그(14번 핀)로 저레벨 유효입니다. 인에이블 상태이고 하나 이상의 입력이 유효하면 0이 되어 출력이 유효한 코드임을 알리고, 요청이 없거나 금지되면 1입니다.',
      },
    },
    {
      name: 'EO′',
      role: {
        zh: '使能输出（引脚 15），低电平有效；仅当芯片已使能（EI′=0）且八个输入全部无效时为 0，用于驱动下一片（较低优先级）的 EI′ 实现级联。',
        en: 'Enable output (pin 15), active-low; it is 0 only when the chip is enabled (EI′ = 0) and all eight inputs are inactive, and it drives the next (lower-priority) chip’s EI′ for cascading.',
        ja: 'イネーブル出力（ピン 15）で負論理。チップがイネーブル（EI′ = 0）かつ 8 入力がすべて無効のときだけ 0 になり、カスケードで下位（低優先度）チップの EI′ を駆動します。',
        ko: '인에이블 출력(15번 핀)으로 저레벨 유효입니다. 칩이 인에이블(EI′=0)이고 8개 입력이 모두 무효일 때만 0이 되며, 캐스케이드에서 다음(낮은 우선순위) 칩의 EI′를 구동합니다.',
      },
    },
    {
      name: 'VCC / GND',
      role: {
        zh: '电源引脚：VCC 为引脚 16（74LS 系列 +5 V），GND 为引脚 8。',
        en: 'Power pins: VCC is pin 16 (+5 V for the 74LS family) and GND is pin 8.',
        ja: '電源ピン：VCC はピン 16（74LS 系は +5 V）、GND はピン 8 です。',
        ko: '전원 핀: VCC는 16번 핀(74LS 계열 +5 V), GND는 8번 핀입니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '类型与规模', en: 'Type and size', ja: '種類と規模', ko: '종류와 규모' },
      value: { zh: '8 线-3 线优先编码器（74LS148，TTL LS 系列）', en: '8-to-3 priority encoder (74LS148, TTL LS family)', ja: '8 入力-3 出力優先エンコーダ（74LS148、TTL LS 系）', ko: '8-to-3 우선순위 인코더(74LS148, TTL LS 계열)' },
    },
    {
      label: { zh: '优先级顺序', en: 'Priority order', ja: '優先順位', ko: '우선순위 순서' },
      value: { zh: 'I7′ > I6′ > I5′ > I4′ > I3′ > I2′ > I1′ > I0′（编号越大越优先）', en: 'I7′ > I6′ > I5′ > I4′ > I3′ > I2′ > I1′ > I0′ (larger index wins)', ja: 'I7′ > I6′ > I5′ > I4′ > I3′ > I2′ > I1′ > I0′（番号が大きいほど優先）', ko: 'I7′ > I6′ > I5′ > I4′ > I3′ > I2′ > I1′ > I0′(번호가 클수록 우선)' },
    },
    {
      label: { zh: '有效电平', en: 'Active levels', ja: '有効レベル', ko: '유효 레벨' },
      value: { zh: '输入 I7′～I0′、使能 EI′ 低有效；输出 A2′～A0′、GS′、EO′ 均为低有效', en: 'Inputs I7′–I0′ and enable EI′ are active-low; outputs A2′–A0′, GS′, and EO′ are all active-low', ja: '入力 I7′〜I0′ とイネーブル EI′ は負論理、出力 A2′〜A0′・GS′・EO′ もすべて負論理', ko: '입력 I7′~I0′과 인에이블 EI′는 저레벨 유효, 출력 A2′~A0′·GS′·EO′도 모두 저레벨 유효' },
    },
    {
      label: { zh: '编码关系', en: 'Coding rule', ja: '符号化の関係', ko: '부호화 관계' },
      value: { zh: '有效时 $A_2′A_1′A_0′$ 为最高优先输入编号（0～7）的 3 位二进制逐位取反：I7′→000，…，I0′→111', en: 'When valid, $A_2′A_1′A_0′$ is the bitwise inverse of the winning index (0–7): I7′→000, …, I0′→111', ja: '有効時、$A_2′A_1′A_0′$ は最優先入力の番号（0〜7）の 3 ビット 2 進数をビット反転したもの：I7′→000、…、I0′→111', ko: '유효할 때 $A_2′A_1′A_0′$은 최우선 입력 번호(0~7)의 3비트 2진수를 비트별로 반전한 값: I7′→000, …, I0′→111' },
    },
    {
      label: { zh: '状态标志', en: 'Status flags', ja: '状態フラグ', ko: '상태 플래그' },
      value: { zh: 'GS′ = 0 表示“有有效编码”；EO′ = 0 表示“已使能但无任何输入”；两者不会同时为 0', en: 'GS′ = 0 means “valid code present”; EO′ = 0 means “enabled but no input active”; they are never 0 at the same time', ja: 'GS′ = 0 は「有効な符号あり」、EO′ = 0 は「イネーブルだが入力なし」を意味し、両方が同時に 0 になることはありません', ko: 'GS′=0은 ‘유효한 코드 있음’, EO′=0은 ‘인에이블되었지만 입력 없음’을 뜻하며 둘이 동시에 0이 되는 일은 없습니다' },
    },
    {
      label: { zh: '供电与封装', en: 'Supply and package', ja: '電源とパッケージ', ko: '전원과 패키지' },
      value: { zh: '74LS148：+5 V（4.75～5.25 V），DIP-16；引脚 16 = VCC，引脚 8 = GND', en: '74LS148: +5 V (4.75–5.25 V), DIP-16; pin 16 = VCC, pin 8 = GND', ja: '74LS148：+5 V（4.75〜5.25 V）、DIP-16。ピン 16 = VCC、ピン 8 = GND', ko: '74LS148: +5 V(4.75~5.25 V), DIP-16. 16번 핀 = VCC, 8번 핀 = GND' },
    },
  ],
  formulas: [
    {
      title: { zh: '优先编码关系', en: 'Priority encoding rule', ja: '優先符号化の関係', ko: '우선순위 부호화 관계' },
      tex: String.raw`k=\max\{\,i \mid I_i'=0\,\},\qquad (A_2'A_1'A_0')=\overline{k_2k_1k_0}`,
      note: {
        zh: '在 EI′=0 且至少一个输入为 0 时成立；$k$ 为最高优先有效输入的编号，输出是它的 3 位二进制反码。',
        en: 'Holds when EI′ = 0 and at least one input is 0; $k$ is the winning index and the output is the 3-bit inverse of its binary code.',
        ja: 'EI′ = 0 かつ少なくとも 1 入力が 0 のときに成立。$k$ が最優先の有効入力番号で、出力はその 3 ビット 2 進数の反転です。',
        ko: 'EI′=0이고 입력이 하나 이상 0일 때 성립합니다. $k$는 최우선 유효 입력 번호이고 출력은 그 3비트 2진수의 반전입니다.',
      },
    },
    {
      title: { zh: 'GS′ 与 EO′ 的逻辑', en: 'Logic of GS′ and EO′', ja: 'GS′ と EO′ の論理', ko: 'GS′와 EO′의 논리' },
      tex: String.raw`GS'=EI'+I_0'I_1'\cdots I_7',\qquad EO'=EI'+\overline{I_0'I_1'\cdots I_7'}`,
      note: {
        zh: '式中 $I_i′$ 等表示引脚的实际电平（0 = 有请求）。GS′ 为 0 表示有效编码；EO′ 为 0 表示已使能但全无输入，可接下一片 EI′。',
        en: 'Here $I_i′$ and so on denote actual pin levels (0 = request). GS′ = 0 marks a valid code; EO′ = 0 means enabled with no active input and can drive the next chip’s EI′.',
        ja: 'ここで $I_i′$ などはピンの実際のレベル（0 = 要求あり）を表します。GS′ = 0 は有効な符号、EO′ = 0 はイネーブルだが入力なしを意味し、次のチップの EI′ に接続できます。',
        ko: '여기서 $I_i′$ 등은 핀의 실제 레벨(0=요청 있음)을 나타냅니다. GS′=0은 유효한 코드, EO′=0은 인에이블되었으나 입력 없음을 뜻하며 다음 칩의 EI′에 연결할 수 있습니다.',
      },
    },
    {
      title: { zh: '两片级联为 16 线-4 线', en: 'Cascading two chips to 16-to-4', ja: '2 チップで 16 入力-4 出力へ', ko: '두 칩을 16-to-4로 캐스케이드' },
      tex: String.raw`A_3'=GS_H',\quad A_j'=A_{j,H}'\cdot A_{j,L}'\ (j=2,1,0),\quad GS'=GS_H'\cdot GS_L',\quad EO'=EO_L'`,
      note: {
        zh: '高位片 H 接输入 8～15 且 $EI_H′=0$，其 $EO_H′$ 接低位片 L 的 $EI_L′$；等价地，还原成高有效编码后低 3 位取或：$A_3=\\overline{GS_H′}$，$A_j=A_{j,H}+A_{j,L}$。',
        en: 'High chip H takes inputs 8–15 with $EI_H′ = 0$, and $EO_H′$ drives the low chip L’s $EI_L′$. Equivalently, in active-high form the low three bits are ORed: $A_3 = \\overline{GS_H′}$, $A_j = A_{j,H}+A_{j,L}$.',
        ja: '上位チップ H は入力 8〜15 を担当し $EI_H′ = 0$、その $EO_H′$ を下位チップ L の $EI_L′$ に接続します。正論理に直せば下位 3 ビットは論理和です：$A_3 = \\overline{GS_H′}$、$A_j = A_{j,H}+A_{j,L}$。',
        ko: '상위 칩 H는 입력 8~15를 맡고 $EI_H′=0$이며, $EO_H′$를 하위 칩 L의 $EI_L′$에 연결합니다. 고레벨 유효로 바꾸면 하위 3비트는 OR입니다: $A_3=\\overline{GS_H′}$, $A_j=A_{j,H}+A_{j,L}$.',
      },
    },
    {
      title: { zh: '还原为正逻辑编号', en: 'Recovering the positive-logic index', ja: '正論理の番号への復元', ko: '정논리 번호로 복원' },
      tex: String.raw`N=4\overline{A_2'}+2\overline{A_1'}+\overline{A_0'},\qquad \text{valid}=\overline{GS'}`,
      note: {
        zh: '把三个低有效输出分别取反后按权 4、2、1 相加即得 0～7 的编号；仅当 GS′=0 时该编号有效。',
        en: 'Invert the three active-low outputs and weight them 4, 2, 1 to obtain the index 0–7; it is valid only when GS′ = 0.',
        ja: '3 つの負論理出力をそれぞれ反転し、重み 4・2・1 を付けて足すと 0〜7 の番号になります。GS′ = 0 のときだけ有効です。',
        ko: '저레벨 유효 출력 세 개를 각각 반전해 가중치 4, 2, 1로 더하면 0~7 번호가 됩니다. GS′=0일 때만 유효합니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '键盘与按键编码', en: 'Keypad and button encoding', ja: 'キーパッドとボタンの符号化', ko: '키패드와 버튼 부호화' },
      text: {
        zh: '8 个独立按键或薄膜键盘的行列线接到 $I_7′$～$I_0′$，GS′ 作为“有键按下”的中断或状态信号，单片机读取 3 位编码即可知道键号，比逐个扫描节省引脚。若要 16 键，可用两片 74LS148 级联成 16 线-4 线。',
        en: 'Connect eight pushbuttons or keypad lines to $I_7′$–$I_0′$ and use GS′ as a “key pressed” interrupt or status signal; a microcontroller reads the 3-bit code to identify the key with far fewer pins than individual scanning. For 16 keys, cascade two 74LS148 chips into a 16-to-4 encoder.',
        ja: '8 個の独立ボタンやメンブレンキーパッドのラインを $I_7′$〜$I_0′$ に接続し、GS′ を「キーが押された」割り込みや状態信号に使います。マイコンは 3 ビットの符号を読むだけでキー番号を識別でき、個別走査よりピンを節約できます。16 キーなら 2 個の 74LS148 をカスケードして 16 入力-4 出力にします。',
        ko: '독립 버튼 8개나 멤브레인 키패드의 라인을 $I_7′$~$I_0′$에 연결하고 GS′를 ‘키가 눌림’ 인터럽트나 상태 신호로 사용합니다. 마이크로컨트롤러는 3비트 코드를 읽어 키 번호를 알아내므로 개별 스캔보다 핀을 훨씬 아낄 수 있습니다. 16키라면 74LS148 두 개를 캐스케이드해 16-to-4 인코더로 만들면 됩니다.',
      },
    },
    {
      title: { zh: '多中断源仲裁', en: 'Multiple-interrupt arbitration', ja: '複数割り込み要求の調停', ko: '다중 인터럽트 중재' },
      text: {
        zh: '多个外设共享一根中断请求线时，把它们的请求接到优先编码器，高优先级外设同时请求会自动压过低优先级外设。GS′ 拉低通知 CPU 有中断，CPU 再读编码即可直接跳转到对应服务程序，省去软件逐个轮询。',
        en: 'When several peripherals share one interrupt request line, feed their requests into a priority encoder: a higher-priority peripheral automatically overrides lower-priority ones. GS′ alerts the CPU that an interrupt exists, and the encoded index lets the CPU jump straight to the right service routine instead of polling every device in software.',
        ja: '複数の周辺機器が 1 本の割り込み要求線を共有するとき、各要求を優先エンコーダに入れます。高優先度の周辺機器が同時に要求すると、低優先度の要求は自動的に抑えられます。GS′ で CPU に割り込み発生を伝え、符号化された番号を読めば、ソフトウェアで順にポーリングせずに対応するサービスルーチンへ直接移れます。',
        ko: '여러 주변 장치가 하나의 인터럽트 요청선을 공유할 때 각 요청을 우선순위 인코더에 넣습니다. 우선순위가 높은 주변 장치가 동시에 요청하면 낮은 장치의 요청은 자동으로 가려집니다. GS′로 CPU에 인터럽트 발생을 알리고 부호화된 번호를 읽으면, 소프트웨어로 하나씩 폴링하지 않고 해당 서비스 루틴으로 바로 이동할 수 있습니다.',
      },
    },
    {
      title: { zh: '故障报警与优先级指示', en: 'Fault annunciation and priority display', ja: '故障警報と優先表示', ko: '고장 경보와 우선순위 표시' },
      text: {
        zh: '工业控制面板上，过温、过压、急停等 8 路故障信号同时出现时，系统需要先处理最危险的一项。74LS148 立即给出最高优先级故障的 3 位编号，可送数码管或 PLC 显示，GS′ 同时点亮总报警灯。',
        en: 'On an industrial panel, when eight fault signals such as over-temperature, over-voltage, and emergency stop appear together, the system must handle the most dangerous one first. The 74LS148 immediately reports the 3-bit index of the highest-priority fault for a display or PLC, while GS′ lights the master alarm.',
        ja: '産業用制御盤では、過温度・過電圧・非常停止などの 8 系統の故障信号が同時に発生したとき、最も危険なものを先に処理する必要があります。74LS148 は最優先故障の 3 ビット番号をただちに出力して表示器や PLC に渡し、GS′ で主警報ランプを点灯させます。',
        ko: '산업용 제어반에서 과온, 과전압, 비상 정지 같은 8채널 고장 신호가 동시에 들어오면 시스템은 가장 위험한 항목부터 처리해야 합니다. 74LS148은 최우선 고장의 3비트 번호를 즉시 출력해 표시기나 PLC에 넘기고, GS′로 주 경보등을 켭니다.',
      },
    },
    {
      title: { zh: '级联扩展为 16 线-4 线及更宽', en: 'Cascading to 16-to-4 and wider', ja: '16 入力-4 出力やさらに広い符号化への拡張', ko: '16-to-4 및 더 넓은 인코더로 확장' },
      text: {
        zh: '利用 EO′→EI′ 的级联链，两片 74LS148 无需额外门电路就能构成 16 线-4 线优先编码器，四片可构成 32 线-5 线。新增的编码高位由高位片的 GS′ 反相得到，适合多路传感器或大型按键阵列的集中编码。',
        en: 'Using the EO′→EI′ cascade chain, two 74LS148 chips form a 16-to-4 priority encoder with no extra gates for enable control, and four chips can build a 32-to-5 encoder. The extra high-order code bit comes from inverting the high chip’s GS′, which suits centralized encoding of many sensors or large key arrays.',
        ja: 'EO′→EI′ のカスケード連鎖を使えば、2 個の 74LS148 で追加のゲートなしに 16 入力-4 出力の優先エンコーダを構成でき、4 個なら 32 入力-5 出力になります。増えた上位ビットは上位チップの GS′ を反転して得られ、多チャネルのセンサや大きなキー配列の集中符号化に適しています。',
        ko: 'EO′→EI′ 캐스케이드 사슬을 쓰면 74LS148 두 개로 추가 게이트 없이 16-to-4 우선순위 인코더를 만들 수 있고, 네 개면 32-to-5 인코더가 됩니다. 늘어난 상위 코드 비트는 상위 칩 GS′의 반전으로 얻으므로, 다채널 센서나 큰 키 배열의 중앙 집중 부호화에 알맞습니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把低有效输出当成原码', en: 'Treating the active-low output as a plain binary code', ja: '負論理出力をそのまま正の番号と読む', ko: '저레벨 유효 출력을 그대로 2진 번호로 읽는다' },
      text: {
        zh: '74LS148 的输出是编号的反码：I7′ 有效时 $A′=000$ 而不是 111，I5′ 有效时是 010 而不是 101。答题前先看清问的是 $A_2′A_1′A_0′$ 还是取反后的 $Y_2Y_1Y_0$，否则会全盘颠倒。',
        en: 'The 74LS148 outputs the inverted index: when I7′ wins, $A′ = 000$, not 111, and when I5′ wins it is 010, not 101. Check whether a question asks for the pin levels $A_2′A_1′A_0′$ or the re-inverted code $Y_2Y_1Y_0$ before you answer.',
        ja: '74LS148 の出力は番号の反転です。I7′ が勝つと $A′ = 000$（111 ではない）、I5′ が勝つと 010（101 ではない）になります。設問がピンそのままの $A_2′A_1′A_0′$ を聞いているのか、反転し直した $Y_2Y_1Y_0$ を聞いているのかを必ず確認しましょう。',
        ko: '74LS148의 출력은 번호의 반전입니다. I7′이 이기면 $A′=000$(111이 아님), I5′이 이기면 010(101이 아님)입니다. 문제가 핀 그대로의 $A_2′A_1′A_0′$을 묻는지, 다시 반전한 $Y_2Y_1Y_0$을 묻는지 먼저 확인하세요.',
      },
    },
    {
      title: { zh: '忽略低有效与悬空输入', en: 'Forgetting active-low levels and floating inputs', ja: '負論理と未接続入力を軽視する', ko: '저레벨 유효와 부유 입력을 놓친다' },
      text: {
        zh: '输入也是低有效：不需要的输入必须固定接高电平（无效），EI′ 必须接 0 芯片才工作；若 EI′ 悬空，TTL 会把它当成高电平而使芯片始终禁止。I0′ 与其余输入不同，它被忽略时不是“无效”，而是最低优先级的请求。',
        en: 'The inputs are active-low too: unused inputs must be tied high (inactive), and EI′ must be held at 0 for the chip to run. A floating EI′ is read as high by TTL, permanently disabling the chip. I0′ is special: when active it is not “ignored” but is the lowest-priority request, and when it is the only request the code is 111.',
        ja: '入力も負論理です。使わない入力は High（無効）に固定し、EI′ は 0 に保たないとチップは動作しません。EI′ を未接続にすると TTL では High と解釈され、常に禁止状態になります。I0′ は特別で、有効なら最低優先度の要求として扱われ、I0′ だけが有効なときの符号は 111 です。',
        ko: '입력도 저레벨 유효입니다. 쓰지 않는 입력은 하이(무효)에 고정해야 하고, EI′는 0으로 유지해야 칩이 동작합니다. EI′를 부유 상태로 두면 TTL이 하이로 읽어 칩이 계속 금지됩니다. I0′은 특별해서 유효할 때 ‘무시’되는 것이 아니라 가장 낮은 우선순위 요청이 되며, I0′만 유효할 때 코드는 111입니다.',
      },
    },
    {
      title: { zh: '只用 A′=111 判断“无输入”', en: 'Using A′ = 111 alone to detect “no input”', ja: 'A′ = 111 だけで「入力なし」と判断する', ko: 'A′=111만 보고 ‘입력 없음’으로 판단한다' },
      text: {
        zh: '只有 I0′ 有效时输出也是 $A′=111$，与“已使能但无请求”以及“未使能”的编码完全相同。必须看 GS′：GS′=0 才说明当前 111 对应 I0′ 有效；GS′=1 时若 EO′=0 表示无请求，EO′=1 表示未使能。',
        en: 'When only I0′ is active, the output is also $A′ = 111$, identical to “enabled but no request” and to “disabled.” You must check GS′: GS′ = 0 tells you the 111 really means I0′; with GS′ = 1, EO′ = 0 means no request and EO′ = 1 means the chip is disabled.',
        ja: 'I0′ だけが有効なときも出力は $A′ = 111$ で、「イネーブルだが要求なし」や「禁止」と同じ符号になります。必ず GS′ を確認します。GS′ = 0 なら 111 が I0′ 有効を表し、GS′ = 1 のときは EO′ = 0 が要求なし、EO′ = 1 が禁止状態です。',
        ko: 'I0′만 유효할 때도 출력은 $A′=111$이라 ‘인에이블되었지만 요청 없음’, ‘금지됨’과 코드가 같습니다. 반드시 GS′를 봐야 합니다. GS′=0이면 111이 I0′ 유효를 뜻하고, GS′=1일 때 EO′=0은 요청 없음, EO′=1은 금지 상태입니다.',
      },
    },
    {
      title: { zh: '忽视优先级与组合毛刺', en: 'Ignoring priority order and combinational glitches', ja: '優先順位と組合せグリッチを無視する', ko: '우선순위와 조합 글리치를 무시한다' },
      text: {
        zh: '多个输入同时有效时只编码编号最大的那一路，不是全部“或”起来，也不是先响应编号最小的。另外 74LS148 没有记忆，输入变化时输出可能瞬间出错；EI′ 下降沿且全输入为高时 GS′ 还可能出现短暂低脉冲，应等稳定后选通或加锁存。',
        en: 'With several active inputs, only the largest index is encoded — not an OR of all requests, and not the smallest index. Also, the 74LS148 has no memory: outputs can be momentarily wrong while inputs change, and a falling edge on EI′ with all inputs high can produce a brief low pulse on GS′. Strobe after settling or add a latch.',
        ja: '複数の入力が同時に有効なときは、番号が最大の 1 本だけを符号化します。全部を「OR」するのでも、番号が最小のものを先に選ぶのでもありません。また 74LS148 は記憶を持たないため、入力変化中に出力が一瞬誤ることがあります。全入力が High の状態で EI′ が立ち下がると GS′ に短い Low パルスが出ることもあるので、安定後にストローブするかラッチを追加します。',
        ko: '여러 입력이 동시에 유효하면 번호가 가장 큰 하나만 부호화합니다. 모든 요청을 OR하는 것도, 번호가 가장 작은 것을 먼저 고르는 것도 아닙니다. 또한 74LS148은 기억 기능이 없어 입력이 바뀌는 동안 출력이 순간적으로 틀릴 수 있습니다. 모든 입력이 하이인 상태에서 EI′가 하강하면 GS′에 짧은 로우 펄스가 생길 수도 있으므로, 안정된 뒤 스트로브하거나 래치를 추가하세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '先认电平：74LS148 的输入、输出、EI′、GS′、EO′ 全部低有效；$A_2′A_1′A_0′$ 是最高优先输入编号的反码。',
      '真值表速记：EI′=0 且有请求 → GS′=0、EO′=1；EI′=0 但无请求 → $A′=111$、GS′=1、EO′=0；EI′=1 → $A′=111$、GS′=1、EO′=1。',
      'I0′ 单独有效与无输入都给出 $A′=111$，必须靠 GS′/EO′ 区分；优先级是 I7′ 最高、I0′ 最低。',
      '两片级联：高位片 EI′=0，其 EO′ 接低位片 EI′；$A_3′=GS_H′$，$A_j′=A_{j,H}′\\cdot A_{j,L}′$，$GS′=GS_H′\\cdot GS_L′$，$EO′=EO_L′$。',
    ],
    en: [
      'Check levels first: on the 74LS148 the inputs, outputs, EI′, GS′, and EO′ are all active-low; $A_2′A_1′A_0′$ is the inverse of the winning index.',
      'Function-table shorthand: EI′ = 0 with a request gives GS′ = 0, EO′ = 1; EI′ = 0 with no request gives $A′ = 111$, GS′ = 1, EO′ = 0; EI′ = 1 gives $A′ = 111$, GS′ = 1, EO′ = 1.',
      'Only I0′ active and no input both produce $A′ = 111$; GS′ and EO′ separate them. Priority runs from I7′ (highest) to I0′ (lowest).',
      'Cascading two chips: high chip EI′ = 0, its EO′ drives the low chip’s EI′; $A_3′ = GS_H′$, $A_j′ = A_{j,H}′\\cdot A_{j,L}′$, $GS′ = GS_H′\\cdot GS_L′$, and $EO′ = EO_L′$.',
    ],
    ja: [
      'まずレベルを確認：74LS148 の入力・出力・EI′・GS′・EO′ はすべて負論理で、$A_2′A_1′A_0′$ は最優先入力番号の反転です。',
      '機能表の早見：EI′ = 0 で要求あり → GS′ = 0、EO′ = 1。EI′ = 0 で要求なし → $A′ = 111$、GS′ = 1、EO′ = 0。EI′ = 1 → $A′ = 111$、GS′ = 1、EO′ = 1。',
      'I0′ だけ有効と入力なしはどちらも $A′ = 111$ なので、GS′ と EO′ で区別します。優先順位は I7′ が最高、I0′ が最低です。',
      '2 チップのカスケード：上位チップ EI′ = 0、その EO′ を下位チップ EI′ へ。$A_3′ = GS_H′$、$A_j′ = A_{j,H}′\\cdot A_{j,L}′$、$GS′ = GS_H′\\cdot GS_L′$、$EO′ = EO_L′$。',
    ],
    ko: [
      '먼저 레벨을 확인하세요. 74LS148은 입력, 출력, EI′, GS′, EO′이 모두 저레벨 유효이고 $A_2′A_1′A_0′$은 최우선 입력 번호의 반전입니다.',
      '기능표 요약: EI′=0이고 요청 있음 → GS′=0, EO′=1. EI′=0이고 요청 없음 → $A′=111$, GS′=1, EO′=0. EI′=1 → $A′=111$, GS′=1, EO′=1.',
      'I0′만 유효한 경우와 입력 없음은 둘 다 $A′=111$이므로 GS′와 EO′로 구분합니다. 우선순위는 I7′이 가장 높고 I0′이 가장 낮습니다.',
      '두 칩 캐스케이드: 상위 칩 EI′=0, 그 EO′를 하위 칩 EI′에 연결. $A_3′=GS_H′$, $A_j′=A_{j,H}′\\cdot A_{j,L}′$, $GS′=GS_H′\\cdot GS_L′$, $EO′=EO_L′$.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '74LS148 的 EI′=0，输入中只有 I5′ 和 I1′ 为 0（其余为 1）。输出 $A_2′A_1′A_0′$ 与 GS′ 分别是？',
        en: 'The 74LS148 has EI′ = 0, and only I5′ and I1′ are 0 among the inputs (the rest are 1). What are $A_2′A_1′A_0′$ and GS′?',
        ja: '74LS148 で EI′ = 0、入力のうち I5′ と I1′ だけが 0（他は 1）です。$A_2′A_1′A_0′$ と GS′ はそれぞれいくら？',
        ko: '74LS148에서 EI′=0이고 입력 중 I5′와 I1′만 0입니다(나머지는 1). $A_2′A_1′A_0′$과 GS′는 각각 얼마일까요?',
      },
      options: {
        zh: ['101，0', '101，1', '010，0', '010，1'],
        en: ['101, 0', '101, 1', '010, 0', '010, 1'],
        ja: ['101、0', '101、1', '010、0', '010、1'],
        ko: ['101, 0', '101, 1', '010, 0', '010, 1'],
      },
      answer: 2,
      explain: {
        zh: 'I5′ 的编号 5 大于 I1′ 的 1，所以最高优先有效输入是 I5′（二进制 101）。输出低有效，要逐位取反得 010，而不是 101；有有效请求时 GS′=0（不是 1），EO′=1。',
        en: 'Index 5 (I5′) outranks index 1 (I1′), so the highest-priority active input is I5′ (binary 101). The outputs are active-low, so invert the bits to 010, not 101. A valid request drives GS′ = 0 (not 1) and EO′ = 1.',
        ja: '番号 5 の I5′ が番号 1 の I1′ より優先なので、最優先の有効入力は I5′（2 進 101）です。出力は負論理なのでビットを反転して 010 になります（101 ではない）。有効な要求があるので GS′ = 0（1 ではない）、EO′ = 1 です。',
        ko: '번호 5인 I5′가 번호 1인 I1′보다 우선하므로 최우선 유효 입력은 I5′(2진 101)입니다. 출력은 저레벨 유효이므로 비트를 반전해 010이 됩니다(101이 아님). 유효한 요청이 있으므로 GS′=0(1이 아님), EO′=1입니다.',
      },
    },
    {
      question: {
        zh: '74LS148 已使能（EI′=0），且只有 I0′=0、其余输入全为 1。以下哪项正确？',
        en: 'A 74LS148 is enabled (EI′ = 0), and only I0′ = 0 while all other inputs are 1. Which statement is correct?',
        ja: '74LS148 がイネーブル（EI′ = 0）で、I0′ だけが 0、他の入力はすべて 1 です。正しいものはどれ？',
        ko: '74LS148이 인에이블(EI′=0)이고 I0′만 0이며 나머지 입력은 모두 1입니다. 옳은 것은 무엇일까요?',
      },
      options: {
        zh: ['$A′=000$，GS′=0', '$A′=111$，GS′=0，EO′=1', '$A′=111$，GS′=1，EO′=0', '$A′=000$，GS′=1，EO′=1'],
        en: ['$A′ = 000$, GS′ = 0', '$A′ = 111$, GS′ = 0, EO′ = 1', '$A′ = 111$, GS′ = 1, EO′ = 0', '$A′ = 000$, GS′ = 1, EO′ = 1'],
        ja: ['$A′ = 000$、GS′ = 0', '$A′ = 111$、GS′ = 0、EO′ = 1', '$A′ = 111$、GS′ = 1、EO′ = 0', '$A′ = 000$、GS′ = 1、EO′ = 1'],
        ko: ['$A′=000$, GS′=0', '$A′=111$, GS′=0, EO′=1', '$A′=111$, GS′=1, EO′=0', '$A′=000$, GS′=1, EO′=1'],
      },
      answer: 1,
      explain: {
        zh: 'I0′ 有效表示编号 0（二进制 000），取反后 $A′=111$。因为有有效请求，GS′=0、EO′=1，这正是与“无请求”（$A′=111$，但 GS′=1、EO′=0）区分的关键。选项中的 $A′=000$ 错在忘记取反；GS′=1 且 EO′=0 是输入全为 1 时的结果。',
        en: 'I0′ active means index 0 (binary 000), whose inverse is $A′ = 111$. Because a valid request exists, GS′ = 0 and EO′ = 1 — exactly how this case is distinguished from “no request” ($A′ = 111$ but GS′ = 1, EO′ = 0). Choices with $A′ = 000$ forget the inversion, while GS′ = 1 with EO′ = 0 is what you get when all inputs are 1.',
        ja: 'I0′ の有効は番号 0（2 進 000）を意味し、反転すると $A′ = 111$ です。有効な要求があるので GS′ = 0、EO′ = 1 となり、これが「要求なし」（$A′ = 111$ だが GS′ = 1、EO′ = 0）との区別点になります。$A′ = 000$ とする選択肢は反転忘れ、GS′ = 1 かつ EO′ = 0 は全入力が 1 のときの結果です。',
        ko: 'I0′ 유효는 번호 0(2진 000)을 뜻하고, 반전하면 $A′=111$입니다. 유효한 요청이 있으므로 GS′=0, EO′=1이며, 이것이 ‘요청 없음’($A′=111$이지만 GS′=1, EO′=0)과 구분되는 핵심입니다. $A′=000$인 선택지는 반전을 잊은 것이고, GS′=1이며 EO′=0인 것은 입력이 모두 1일 때의 결과입니다.',
      },
    },
    {
      question: {
        zh: '用两片 74LS148 级联成 16 线-4 线优先编码器，$I_{13}′$ 和 $I_6′$ 同时为 0（其余为 1），高位片（输入 8～15）的 EI′=0。按高有效编码，输出应为？',
        en: 'Two 74LS148 chips are cascaded into a 16-to-4 priority encoder. $I_{13}′$ and $I_6′$ are both 0 (all others 1), and the high chip (inputs 8–15) has EI′ = 0. What is the active-high encoded output?',
        ja: '2 個の 74LS148 をカスケードして 16 入力-4 出力の優先エンコーダにします。$I_{13}′$ と $I_6′$ が同時に 0（他は 1）で、上位チップ（入力 8〜15）の EI′ = 0 です。正論理の符号出力は？',
        ko: '74LS148 두 개를 캐스케이드해 16-to-4 우선순위 인코더로 만들었습니다. $I_{13}′$과 $I_6′$이 동시에 0(나머지는 1)이고 상위 칩(입력 8~15)의 EI′=0입니다. 고레벨 유효 코드 출력은 무엇일까요?',
      },
      options: {
        zh: ['0110（编号较小的 I6′ 胜出）', '1111（两片编码直接相或）', '0000（高位片 GS′ 为低时输出全 0）', '1101（I13′ 属于高位片，输出 13 的编码）'],
        en: ['0110 (the smaller index I6′ wins)', '1111 (the two codes are simply ORed)', '0000 (outputs are all 0 whenever the high GS′ is low)', '1101 (I13′ belongs to the high chip, so code 13 is output)'],
        ja: ['0110（番号の小さい I6′ が勝つ）', '1111（両チップの符号をそのまま OR する）', '0000（上位 GS′ が Low なら出力はすべて 0）', '1101（I13′ は上位チップ側なので 13 の符号を出力）'],
        ko: ['0110(번호가 작은 I6′이 이긴다)', '1111(두 칩 코드를 그대로 OR한다)', '0000(상위 GS′가 로우면 출력은 모두 0)', '1101(I13′이 상위 칩 쪽이므로 13 코드를 출력)'],
      },
      answer: 3,
      explain: {
        zh: '$I_{13}′$ 在高位片（输入 8～15）中对应组内编号 5，优先于低位片的 $I_6′$。高位片有请求使 $GS_H′=0$，于是 $A_3=1$，低 3 位为 101，合起来是 1101（十进制 13）；同时 $EO_H′=1$ 禁止低位片，所以它不是 I6′ 的 0110，也不是两片直接相或的结果。',
        en: '$I_{13}′$ sits in the high chip (inputs 8–15) as local index 5 and outranks $I_6′$ in the low chip. The high chip’s request makes $GS_H′ = 0$, so $A_3 = 1$ and the lower bits are 101, giving 1101 (decimal 13). Meanwhile $EO_H′ = 1$ disables the low chip, so the answer is neither the 0110 of I6′ nor a raw OR of the two codes.',
        ja: '$I_{13}′$ は上位チップ（入力 8〜15）のグループ内番号 5 で、下位チップの $I_6′$ より優先です。上位チップの要求により $GS_H′ = 0$ となり $A_3 = 1$、下位 3 ビットは 101 なので合わせて 1101（10 進 13）です。同時に $EO_H′ = 1$ が下位チップを禁止するため、I6′ の 0110 でも 両チップの符号をそのまま OR したものでもありません。',
        ko: '$I_{13}′$은 상위 칩(입력 8~15)에서 그룹 내 번호 5에 해당해 하위 칩의 $I_6′$보다 우선합니다. 상위 칩에 요청이 있으므로 $GS_H′=0$이 되어 $A_3=1$이고, 하위 3비트는 101이므로 합쳐서 1101(10진 13)입니다. 동시에 $EO_H′=1$이 하위 칩을 금지하므로 I6′의 0110도, 두 칩 코드를 그대로 OR한 값도 아닙니다.',
      },
    },
  ],
  related: ['decoder-74hc138', 'mux-74hc151', 'nand-gate', 'not-gate'],
  lab: { engine: 'encoder' },
  model3d: { kind: 'dip', label: '74LS148', pins: 16, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第4章 组合逻辑电路 · 4.4.1 编码器',
    '数字电子技术 · 第4章 组合逻辑电路 · 4.3 组合逻辑电路中的竞争冒险',
    '核心讲义 · 数电 三、组合逻辑电路（常用 MSI 组合模块速查）',
  ],
};

export default encoder74ls148;
