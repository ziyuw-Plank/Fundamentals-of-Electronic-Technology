import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'decoder-74hc138',
  course: 'digital',
  category: 'combinational',
  chapter: 'digital-4',
  order: 36,
  level: 'core',
  name: {
    zh: '3 线-8 线译码器 74HC138',
    en: '74HC138 3-to-8 line decoder/demultiplexer',
    ja: '74HC138 3線-8線デコーダ／デマルチプレクサ',
    ko: '74HC138 3선-8선 디코더/디멀티플렉서',
  },
  alias: {
    zh: '74HC138 / 74LS138 / 3-8 译码器',
    en: '74HC138 / 74LS138 / 3-to-8 decoder',
    ja: '74HC138 / 74LS138 / 3-8 デコーダ',
    ko: '74HC138 / 74LS138 / 3-8 디코더',
  },
  symbol: 'decoder',
  tagline: {
    zh: '三个地址位进，八根低有效输出线中只拉低一根：一台按二进制号码找座位的分拣机。',
    en: 'Three address bits in, exactly one of eight active-low outputs pulled low: a sorting machine that finds a seat by binary number.',
    ja: '3 ビットのアドレスを入れると、8 本の低アクティブ出力のうち 1 本だけが低くなる、2 進番号で席を探す仕分け機です。',
    ko: '3비트 주소가 들어오면 8개 액티브 로우 출력 중 딱 하나만 낮아지는, 이진 번호로 자리를 찾는 분류기입니다.',
  },
  analogy: {
    zh: '把八间储物柜排成一排，平时全部上锁（高电平）。地址 A2A1A0 是一张三位二进制号码牌，值班员按号码只打开对应的一扇门（拉低）。不过要让他开工，必须同时满足三把总闸：E3 合上（=1），E1′、E2′ 都松开（=0）；任何一把不满足，八扇门全都保持锁着。',
    en: 'Picture eight lockers in a row, all locked (high) by default. The address A2A1A0 is a 3-bit number tag, and the attendant opens only the locker with that number (pulls it low). Before the attendant will act, three master switches must agree: E3 must be on (=1), and both E1′ and E2′ must be released (=0); if any one disagrees, all eight lockers stay locked.',
    ja: '8 つのロッカーが一列に並び、ふだんは全部施錠（ハイ）されていると想像してください。アドレス A2A1A0 は 3 ビットの番号札で、係員はその番号のロッカーだけを開けます（ローにする）。ただし係員が動くには 3 つの元スイッチがそろう必要があります。E3 は入れ（=1）、E1′ と E2′ はともに解除（=0）です。1 つでも条件を外れると 8 つとも施錠されたままです。',
    ko: '8개의 사물함이 한 줄로 놓여 있고 평소에는 모두 잠겨(하이) 있다고 생각해 보세요. 주소 A2A1A0는 3비트 번호표이고, 담당자는 그 번호의 사물함만 엽니다(로우로 내림). 다만 담당자가 움직이려면 세 개의 마스터 스위치가 모두 맞아야 합니다. E3는 켜져(=1) 있고 E1′과 E2′는 모두 풀려(=0) 있어야 하며, 하나라도 어긋나면 여덟 개 모두 잠긴 채로 남습니다.',
  },
  overview: {
    zh: '74HC138 是经典的 3 线-8 线译码器/数据分配器：它把 3 位二进制地址 A2A1A0 译成 8 根输出线 Y0′～Y7′ 中唯一的一根低电平，其余保持高电平；只有高有效使能 E3=1 且两个低有效使能 E1′=E2′=0 时芯片才响应，否则所有输出强制为高。它存在的意义在于用很少的引脚产生互不重叠的选择信号：存储器与外设的片选/地址译码、多路数据的分配、以及配合一个与非门实现任意三变量组合逻辑函数都离不开它。74HC138 与 74LS138 引脚兼容，输出低有效、无输入锁存，地址多位同时变化时可能有短暂毛刺；它的使能端极性是“一高两低”，接线时最容易在这里出错。',
    en: 'The 74HC138 is the classic 3-to-8 line decoder/demultiplexer: it translates a 3-bit address A2A1A0 into exactly one low level among eight outputs Y0′–Y7′, leaving the other seven high. The chip responds only when the active-high enable E3=1 and both active-low enables E1′=E2′=0; otherwise every output is forced high. Its value is generating mutually exclusive select signals from very few pins: memory and peripheral address decoding, chip-select generation, data demultiplexing, and implementing any three-variable logic function with one external NAND gate. The 74HC138 is pin-compatible with the 74LS138, has active-low outputs and no input latches, so outputs can glitch briefly when several address bits change together; its “one high, two low” enable pattern is the most common wiring mistake.',
    ja: '74HC138 は定番の 3 線-8 線デコーダ／デマルチプレクサです。3 ビットのアドレス A2A1A0 を、8 本の出力 Y0′〜Y7′ のうちちょうど 1 本の低レベルに変換し、残り 7 本はハイのままにします。高アクティブ・イネーブル E3=1 かつ 2 本の低アクティブ・イネーブル E1′=E2′=0 のときだけ動作し、それ以外では全出力がハイに固定されます。少ないピンで互いに重ならない選択信号を作れることが存在意義で、メモリや周辺機器のアドレスデコード、チップセレクト生成、データ分配、外付け NAND 1 個との任意 3 変数論理関数実現に欠かせません。74HC138 は 74LS138 とピン互換で、出力は低アクティブ、入力ラッチはありません。複数のアドレスビットが同時に変わると出力に短いグリッチが出ることがあり、「1 本ハイ・2 本ロー」のイネーブル極性は配線ミスが最も起きやすいところです。',
    ko: '74HC138은 대표적인 3선-8선 디코더/디멀티플렉서입니다. 3비트 주소 A2A1A0를 8개 출력 Y0′~Y7′ 중 정확히 하나의 로우 레벨로 바꾸고 나머지 일곱 개는 하이로 둡니다. 액티브 하이 인에이블 E3=1이고 두 액티브 로우 인에이블 E1′=E2′=0일 때만 동작하며, 그렇지 않으면 모든 출력이 하이로 고정됩니다. 적은 핀으로 서로 겹치지 않는 선택 신호를 만드는 것이 존재 이유이며, 메모리·주변 장치 주소 디코딩, 칩 선택 생성, 데이터 분배, 외부 NAND 게이트 하나와의 임의 3변수 논리 함수 구현에 꼭 필요합니다. 74HC138은 74LS138과 핀 호환이고 출력은 액티브 로우이며 입력 래치가 없어서 여러 주소 비트가 동시에 바뀌면 출력에 짧은 글리치가 생길 수 있습니다. “하나 하이, 둘 로우”인 인에이블 극성은 배선 실수가 가장 잦은 부분입니다.',
  },
  principle: [
    {
      title: {
        zh: '① 3 位地址如何变成 8 根独热输出',
        en: '① How a 3-bit address becomes eight one-hot outputs',
        ja: '① 3 ビットアドレスが 8 本のワンホット出力になる仕組み',
        ko: '① 3비트 주소가 8개의 원핫 출력이 되는 원리',
      },
      text: {
        zh: '译码器的任务是把 n 位二进制代码“翻译”成 2^n 根输出线中唯一有效的一根。74HC138 有 3 个地址输入 A2、A1、A0（A2 是最高位，权重 4；A0 是最低位，权重 1），因此有 8 个输出 Y0′～Y7′。使能有效时，地址 $i=4A_2+2A_1+A_0$ 对应的输出 Yi′ 为低电平 0，其余 7 根全为高电平 1；例如 A2A1A0=101 时 i=5，只有 Y5′=0。这种“至多一根有效”的输出称为独热（one-hot）译码，后级只要看到哪根线为低，就知道当前地址是多少。',
        en: 'A decoder translates an n-bit binary code into exactly one active line among 2^n outputs. The 74HC138 has three address inputs A2, A1, A0 (A2 is the most significant bit with weight 4; A0 is the least significant bit with weight 1), hence eight outputs Y0′–Y7′. When enabled, the output Yi′ selected by $i=4A_2+2A_1+A_0$ goes low (0) and the other seven stay high (1); for A2A1A0=101, i=5 and only Y5′=0. This “at most one active line” pattern is called one-hot decoding: whichever line is low tells the downstream circuit the current address.',
        ja: 'デコーダは n ビットの 2 進コードを、2^n 本の出力のうちちょうど 1 本の有効線に「翻訳」する回路です。74HC138 にはアドレス入力 A2、A1、A0 の 3 本があり（A2 が重み 4 の最上位ビット、A0 が重み 1 の最下位ビット）、出力は Y0′〜Y7′ の 8 本です。イネーブル中は $i=4A_2+2A_1+A_0$ で選ばれる Yi′ だけが低レベル 0 になり、残り 7 本はハイレベル 1 のままです。例えば A2A1A0=101 なら i=5 で、Y5′ だけが 0 になります。この「多くても 1 本だけ有効」という出力はワンホット（one-hot）デコードと呼ばれ、後段はどの線が低いかを見るだけで現在のアドレスが分かります。',
        ko: '디코더는 n비트 이진 코드를 2^n개 출력 중 정확히 하나의 유효 선으로 바꾸는 회로입니다. 74HC138에는 주소 입력 A2, A1, A0가 세 개 있고(A2가 가중치 4인 최상위 비트, A0가 가중치 1인 최하위 비트), 출력은 Y0′~Y7′ 여덟 개입니다. 인에이블 상태에서는 $i=4A_2+2A_1+A_0$에 해당하는 Yi′만 로우 레벨 0이 되고 나머지 일곱 개는 하이 레벨 1로 남습니다. 예를 들어 A2A1A0=101이면 i=5이므로 Y5′만 0입니다. 이렇게 “많아야 하나만 유효한” 출력을 원핫(one-hot) 디코딩이라 하며, 다음 단은 어느 선이 로우인지만 보고 현재 주소를 알 수 있습니다.',
      },
    },
    {
      title: {
        zh: '② 三个使能端：一高两低才开工',
        en: '② Three enables: one high and two low to start work',
        ja: '② 3 つのイネーブル：1 本ハイ・2 本ローで動作',
        ko: '② 세 인에이블: 하나는 하이, 둘은 로우여야 동작',
      },
      text: {
        zh: '74HC138 有三个使能端：一个高有效 E3 和两个低有效 E1′、E2′，只有 E3=1 且 E1′=E2′=0 时芯片才工作，逻辑上相当于把三个条件相“与”。只要有一个条件不满足，不管地址是什么，八个输出全部被强制为高电平 1（无效状态）。这种“一高两低”的组合是特意为级联和扩展设计的：把高位的地址译码结果接到使能端，就能用多片拼出更大的译码器；把串行数据接到某个低有效使能端，就能当数据分配器；不用的使能端必须接到有效电平，不能悬空。',
        en: 'The 74HC138 has three enable pins: one active-high E3 and two active-low E1′ and E2′. The chip works only when E3=1 and E1′=E2′=0, which is logically an AND of the three conditions. If any single condition fails, all eight outputs are forced high (1), the inactive state, no matter what the address is. This one-high/two-low arrangement was chosen for easy cascading and expansion: feed a higher address bit into an enable to combine several chips into a wider decoder, or feed serial data into an active-low enable to build a demultiplexer. Unused enables must be tied to their active levels and never left floating.',
        ja: '74HC138 にはイネーブル端子が 3 本あります。高アクティブの E3 と、低アクティブの E1′・E2′ です。E3=1 かつ E1′=E2′=0 のときだけ動作し、論理的には 3 条件の AND です。どれか 1 つでも条件を満たさないと、アドレスに関係なく 8 出力すべてがハイレベル 1（無効状態）に固定されます。この「1 本ハイ・2 本ロー」の組み合わせはカスケードと拡張のために選ばれており、上位のアドレスデコード結果をイネーブル端子へ入れて複数チップをつなげば、より大きなデコーダになります。シリアルデータを低アクティブ・イネーブルへ入れればデータ分配器になります。使わないイネーブル端子は有効レベルに固定し、浮かせてはいけません。',
        ko: '74HC138에는 인에이블 핀이 세 개 있습니다. 액티브 하이 E3 하나와 액티브 로우 E1′, E2′ 둘입니다. E3=1이고 E1′=E2′=0일 때만 동작하며, 논리적으로는 세 조건의 AND입니다. 하나라도 조건을 만족하지 않으면 주소와 무관하게 여덟 출력 모두 하이 레벨 1(비활성 상태)로 고정됩니다. 이런 “하나 하이, 둘 로우” 조합은 캐스케이드와 확장을 위해 마련된 것으로, 상위 주소의 디코딩 결과를 인에이블 단에 넣으면 여러 칩을 이어 더 큰 디코더를 만들 수 있습니다. 직렬 데이터를 액티브 로우 인에이블에 넣으면 데이터 분배기가 됩니다. 쓰지 않는 인에이블 단자는 유효 레벨에 묶어야 하며 떠 있게 두면 안 됩니다.',
      },
    },
    {
      title: {
        zh: '③ 输出方程：每个输出都是一个最小项的反',
        en: '③ Output equations: every output is the complement of one minterm',
        ja: '③ 出力式：各出力は最小項の反転',
        ko: '③ 출력 식: 각 출력은 최소항의 반전',
      },
      text: {
        zh: '设地址对应的最小项为 $m_i$（例如 $m_5=A_2\\overline{A_1}A_0$），它只在地址恰好等于 i 时为 1。芯片使能时可以写出 $Y_i^{\\prime}=\\overline{m_i}$：输出是地址最小项的反，所以 Y0′～Y7′ 正好覆盖三变量全部 8 个最小项的反相。把使能也写进完整式子：$Y_i^{\\prime}=\\overline{G\\,m_i}$，其中 $G=E_3\\cdot\\overline{E_2^{\\prime}}\\cdot\\overline{E_1^{\\prime}}$，这里 E2′、E1′ 指引脚电平，低电平 0 经横线取反后变成 1 才参与与运算；使能时 G=1，于是回到 $Y_i^{\\prime}=\\overline{m_i}$，禁止时 G=0，所有输出为 1。注意引脚名自带撇号表示低有效，写表达式和接后级门时始终要记住“0 才是选中”。',
        en: 'Let $m_i$ be the address minterm (for example $m_5=A_2\\overline{A_1}A_0$), which is 1 only when the address equals i. With the chip enabled, $Y_i^{\\prime}=\\overline{m_i}$: each output is the complement of one address minterm, so Y0′–Y7′ together cover the complements of all eight three-variable minterms. Including the enables, the complete expression is $Y_i^{\\prime}=\\overline{G\\,m_i}$ with $G=E_3\\cdot\\overline{E_2^{\\prime}}\\cdot\\overline{E_1^{\\prime}}$, where E2′ and E1′ are pin levels: a low 0 is inverted by the overbar to 1 before entering the AND. When enabled G=1 and $Y_i^{\\prime}=\\overline{m_i}$; when disabled G=0 and every output is 1. Remember that the prime in a pin name marks active-low logic, so “0 means selected” when you wire the next gate.',
        ja: 'アドレスに対応する最小項を $m_i$ とします（例：$m_5=A_2\\overline{A_1}A_0$）。これはアドレスがちょうど i のときだけ 1 です。イネーブル中は $Y_i^{\\prime}=\\overline{m_i}$ と書けます。出力はアドレス最小項の反転なので、Y0′〜Y7′ は 3 変数の全 8 最小項の反転をそろえています。イネーブルも含めた完全な式は $Y_i^{\\prime}=\\overline{G\\,m_i}$、$G=E_3\\cdot\\overline{E_2^{\\prime}}\\cdot\\overline{E_1^{\\prime}}$ です。ここで E2′、E1′ はピン電圧を表し、低レベル 0 が横線で反転されて 1 になってから AND に入ります。イネーブル時は G=1 で $Y_i^{\\prime}=\\overline{m_i}$、禁止時は G=0 で全出力が 1 です。ピン名のダッシュは低アクティブを表すので、後段のゲートをつなぐときは常に「0 が選択」と覚えてください。',
        ko: '주소에 해당하는 최소항을 $m_i$라 합시다(예: $m_5=A_2\\overline{A_1}A_0$). 이는 주소가 정확히 i일 때만 1입니다. 인에이블 상태에서는 $Y_i^{\\prime}=\\overline{m_i}$로 쓸 수 있습니다. 출력은 주소 최소항의 반전이므로 Y0′~Y7′은 3변수 전체 8개 최소항의 반전을 모두 갖춥니다. 인에이블까지 포함한 완전한 식은 $Y_i^{\\prime}=\\overline{G\\,m_i}$, $G=E_3\\cdot\\overline{E_2^{\\prime}}\\cdot\\overline{E_1^{\\prime}}$입니다. 여기서 E2′, E1′은 핀 전압이며, 로우 레벨 0이 위 줄(overline)로 반전되어 1이 된 뒤 AND에 들어갑니다. 인에이블이면 G=1이라 $Y_i^{\\prime}=\\overline{m_i}$이고, 비활성이면 G=0이라 모든 출력이 1입니다. 핀 이름의 프라임은 액티브 로우를 뜻하므로 다음 게이트를 연결할 때는 항상 “0이 선택”임을 기억하세요.',
      },
    },
    {
      title: {
        zh: '④ 加一个与非门实现任意三变量函数',
        en: '④ Add one NAND gate to build any three-variable function',
        ja: '④ NAND ゲート 1 個を足して任意の 3 変数関数を実現',
        ko: '④ NAND 게이트 하나를 더해 임의의 3변수 함수 구현',
      },
      text: {
        zh: '因为 Yi′=mi′，任意三变量函数 $L=\\sum m_i$ 都可以写成 $L=\\overline{\\prod Y_i^{\\prime}}$，即把函数包含的那些最小项对应的 Yi′ 接到一个与非门，其余输出悬空，使能端全部接有效。例：用 74HC138 实现 $L=AC+AB$。先令 A→A2、B→A1、C→A0（A 为最高位），E3=1、E1′=E2′=0；展开最小项：AC=ABC+AB′C=m7+m5，AB=ABC+ABC′=m7+m6，所以 L=m5+m6+m7=(Y5′Y6′Y7′)′。把 Y5′、Y6′、Y7′ 接三输入与非门即可；验证 ABC=101、110、111 时至少一个输出为 0，与非门输出 1，其余输入时三个输出都为 1，与非门输出 0。若误用与门或或门，得到的就不是最小项之和，这是本题型最常见的失分点。',
        en: 'Because Yi′=mi′, any three-variable function $L=\\sum m_i$ can be written as $L=\\overline{\\prod Y_i^{\\prime}}$: send the Yi′ outputs belonging to the function’s minterms into one NAND gate, leave the others unconnected, and tie all enables active. Example: implement $L=AC+AB$ with a 74HC138. Assign A→A2, B→A1, C→A0 (A is the MSB) and set E3=1, E1′=E2′=0. Expanding into minterms, AC=ABC+AB′C=m7+m5 and AB=ABC+ABC′=m7+m6, so L=m5+m6+m7=(Y5′Y6′Y7′)′. Wire Y5′, Y6′, Y7′ to a 3-input NAND gate. Check: for ABC=101, 110, or 111 at least one output is 0 and the NAND output is 1; for every other input all three outputs are 1 and the NAND output is 0. Using an AND or OR gate instead of NAND is the classic mistake because it does not produce the sum of minterms.',
        ja: 'Yi′=mi′ なので、任意の 3 変数関数 $L=\\sum m_i$ は $L=\\overline{\\prod Y_i^{\\prime}}$ と書けます。関数に含まれる最小項に対応する Yi′ を 1 個の NAND ゲートへ集め、残りの出力は未接続にし、イネーブルはすべて有効にします。例として $L=AC+AB$ を 74HC138 で実現しましょう。A→A2、B→A1、C→A0（A が最上位）とし、E3=1、E1′=E2′=0 にします。最小項に展開すると AC=ABC+AB′C=m7+m5、AB=ABC+ABC′=m7+m6 なので、L=m5+m6+m7=(Y5′Y6′Y7′)′ です。Y5′、Y6′、Y7′ を 3 入力 NAND ゲートにつなぎます。確認：ABC=101、110、111 では少なくとも 1 つの出力が 0 なので NAND 出力は 1、それ以外では 3 出力とも 1 なので NAND 出力は 0 になります。AND や OR を誤って使うと最小項の和にならず、この問題で最も多い失点になります。',
        ko: 'Yi′=mi′이므로 임의의 3변수 함수 $L=\\sum m_i$는 $L=\\overline{\\prod Y_i^{\\prime}}$로 쓸 수 있습니다. 함수에 포함된 최소항에 해당하는 Yi′들을 NAND 게이트 하나에 모으고, 나머지 출력은 연결하지 않으며, 인에이블은 모두 유효하게 묶습니다. 예: 74HC138로 $L=AC+AB$를 구현해 봅시다. A→A2, B→A1, C→A0(A가 최상위)로 두고 E3=1, E1′=E2′=0으로 설정합니다. 최소항으로 전개하면 AC=ABC+AB′C=m7+m5, AB=ABC+ABC′=m7+m6이므로 L=m5+m6+m7=(Y5′Y6′Y7′)′입니다. Y5′, Y6′, Y7′을 3입력 NAND 게이트에 연결하면 됩니다. 확인: ABC=101, 110, 111이면 적어도 하나의 출력이 0이라 NAND 출력이 1이고, 그 밖의 입력에서는 세 출력이 모두 1이라 NAND 출력이 0입니다. AND나 OR 게이트를 잘못 쓰면 최소항의 합이 되지 않으며, 이 문제 유형에서 가장 흔한 실점 원인입니다.',
      },
    },
    {
      title: {
        zh: '⑤ 数据分配器：把数据从使能端送进去',
        en: '⑤ Demultiplexer: feed data in through an enable pin',
        ja: '⑤ データ分配器：イネーブル端子からデータを入れる',
        ko: '⑤ 데이터 분배기: 인에이블 단자로 데이터를 넣는다',
      },
      text: {
        zh: '把地址端当地址、把数据从使能端送入，74HC138 就变成 1 路输入转 8 路输出的数据分配器。具体接法：E3=1、E1′=0，数据 D 从低有效使能 E2′ 输入，通道选择由 A2A1A0 决定（例如 A2A1A0=011 选 Y3′，A2A1A0=101 选 Y5′）。此时被选中的 Yi′ 恰好等于 D 本身，其余 7 路恒为 1：这是因为低有效使能和低有效输出两次反相正好抵消，D=0 时选中端输出 0（有效），D=1 时输出 1（无效），而未选中端始终为 1。这样一根公共数据线上的串行数据或时钟，就能按地址分时送到 8 个不同通道，相当于多输出的单刀多掷开关。',
        en: 'Treat the address pins as the channel select and feed data into an enable pin, and the 74HC138 becomes a 1-to-8 data demultiplexer. Wire E3=1, E1′=0, apply data D to the active-low enable E2′, and choose the channel with A2A1A0: A2A1A0=011 selects Y3′, for example, while 101 selects Y5′. The selected Yi′ then equals D itself and the other seven outputs stay at 1. The reason is that the inversion at the active-low enable and the inversion at the active-low output cancel: D=0 puts 0 (active) on the selected pin, D=1 puts 1 (inactive) there, and every unselected pin remains 1. One shared data line or clock can thus be routed in time slots to eight different destinations, like a single-pole multi-throw switch with eight outputs.',
        ja: 'アドレス端子をチャネル選択に使い、データをイネーブル端子から入れると、74HC138 は 1 入力 8 出力のデータ分配器になります。E3=1、E1′=0 とし、データ D を低アクティブ・イネーブル E2′ に入れ、A2A1A0 でチャネルを選びます。例えば A2A1A0=011 なら Y3′、101 なら Y5′ が選ばれます。このとき選ばれた Yi′ は D そのものになり、残り 7 本は 1 のままです。低アクティブ・イネーブルでの反転と低アクティブ出力での反転が打ち消し合うためで、D=0 なら選択端子は 0（有効）、D=1 なら 1（無効）、未選択端子は常に 1 です。1 本の共通データ線やクロックを、8 つの行き先へ時間分割で振り分けられます。',
        ko: '주소 핀을 채널 선택으로 쓰고 데이터를 인에이블 핀으로 넣으면 74HC138은 1입력 8출력 데이터 분배기가 됩니다. E3=1, E1′=0으로 두고 데이터 D를 액티브 로우 인에이블 E2′에 넣으며, 채널은 A2A1A0로 고릅니다. 예를 들어 A2A1A0=011이면 Y3′, 101이면 Y5′가 선택됩니다. 이때 선택된 Yi′는 D 자체와 같고 나머지 일곱 출력은 1로 남습니다. 액티브 로우 인에이블의 반전과 액티브 로우 출력의 반전이 서로 상쇄되기 때문입니다. D=0이면 선택 핀이 0(유효), D=1이면 1(비활성)이 되고 선택되지 않은 핀은 항상 1입니다. 하나의 공유 데이터 선이나 클록을 8개 목적지로 시간 분할해 보낼 수 있습니다.',
      },
    },
    {
      title: {
        zh: '⑥ 级联扩展成 4-16 译码器，以及毛刺提醒',
        en: '⑥ Cascading to 4-to-16, and a warning about glitches',
        ja: '⑥ 4-16 デコーダへのカスケードとグリッチへの注意',
        ko: '⑥ 4-16 디코더로 캐스케이드 확장과 글리치 주의',
      },
      text: {
        zh: '一片只有 3 位地址，需要 4 线-16 线时可用两片 74HC138 级联：低 3 位地址 A2A1A0 并联接到两片，最高位 A3 控制使能——低片接 E3=1、E2′=A3、E1′=0（A3=0 时工作，输出 L0′～L7′），高片接 E3=A3、E2′=E1′=0（A3=1 时工作，输出 L8′～L15′）。也可以用 74x139（双 2 线-4 线译码器）对高位地址译码产生片选，进一步扩展到 5 线-32 线。注意 74HC138 是纯组合电路，没有输入锁存：当多个地址位同时翻转时，由于内部路径延迟不同，输出可能出现短暂竞争-冒险毛刺；因此不要直接把它当异步时钟或清零源，必要时在地址稳定后再采样，或改用同步设计。',
        en: 'One chip handles only three address bits. For a 4-to-16 decoder, cascade two 74HC138s: connect the low three address bits A2A1A0 in parallel to both, and let the top bit A3 control the enables. The low chip gets E3=1, E2′=A3, E1′=0 (active when A3=0, producing L0′–L7′); the high chip gets E3=A3, E2′=E1′=0 (active when A3=1, producing L8′–L15′). You can also decode the upper bits with a 74x139 (dual 2-to-4 decoder) to generate chip selects and expand further to 5-to-32. Remember that the 74HC138 is purely combinational with no input latches: when several address bits flip together, different internal path delays can produce brief race-hazard glitches at the outputs. Never use these outputs directly as asynchronous clocks or clears; sample after the address settles or use a synchronous design.',
        ja: '1 個のチップは 3 ビットのアドレスしか扱えません。4 線-16 線デコーダが必要なら 74HC138 を 2 個カスケードします。下位 3 ビット A2A1A0 は両方に並列に接続し、最上位ビット A3 でイネーブルを制御します。下側チップは E3=1、E2′=A3、E1′=0（A3=0 で動作し L0′〜L7′ を出力）、上側チップは E3=A3、E2′=E1′=0（A3=1 で動作し L8′〜L15′ を出力）です。上位アドレスを 74x139（デュアル 2 線-4 線デコーダ）でデコードしてチップセレクトを作れば、5 線-32 線まで拡張できます。74HC138 は入力ラッチを持たない純粋な組合せ回路なので、複数のアドレスビットが同時に反転すると内部経路の遅延差により出力へ短い競合・ハザードのグリッチが出ることがあります。この出力を非同期クロックやクリア源に直接使わず、アドレスが安定してからサンプリングするか同期設計にしてください。',
        ko: '칩 하나는 3비트 주소만 처리합니다. 4선-16선 디코더가 필요하면 74HC138 두 개를 캐스케이드합니다. 하위 3비트 주소 A2A1A0는 두 칩에 병렬로 연결하고, 최상위 비트 A3로 인에이블을 제어합니다. 아래 칩은 E3=1, E2′=A3, E1′=0(A3=0일 때 동작해 L0′~L7′ 출력), 위 칩은 E3=A3, E2′=E1′=0(A3=1일 때 동작해 L8′~L15′ 출력)입니다. 상위 주소를 74x139(듀얼 2선-4선 디코더)로 디코딩해 칩 선택을 만들면 5선-32선까지 확장할 수 있습니다. 74HC138은 입력 래치가 없는 순수 조합 회로이므로 여러 주소 비트가 동시에 뒤집히면 내부 경로 지연 차이로 출력에 짧은 경쟁·해저드 글리치가 생길 수 있습니다. 이 출력을 비동기 클록이나 클리어 원으로 직접 쓰지 말고, 주소가 안정된 뒤 샘플링하거나 동기 설계를 사용하세요.',
      },
    },
  ],
  pins: [
    {
      name: 'A2',
      role: {
        zh: '引脚 3，地址最高位（MSB，权重 4）：与 A1、A0 组成 3 位二进制地址，决定选通哪一路输出。',
        en: 'Pin 3, most significant address bit (weight 4): together with A1 and A0 it forms the 3-bit address selecting the output.',
        ja: 'ピン 3、アドレス最上位ビット（MSB、重み 4）。A1、A0 とともに 3 ビットアドレスを作り、選ぶ出力を決めます。',
        ko: '3번 핀, 주소 최상위 비트(MSB, 가중치 4). A1, A0와 함께 3비트 주소를 이루어 선택할 출력을 정합니다.',
      },
    },
    {
      name: 'A1',
      role: {
        zh: '引脚 2，地址中间位（权重 2）：与 A2、A0 共同确定地址值 i。',
        en: 'Pin 2, middle address bit (weight 2): with A2 and A0 it sets the address value i.',
        ja: 'ピン 2、アドレスの中間ビット（重み 2）。A2、A0 とともにアドレス値 i を決めます。',
        ko: '2번 핀, 주소 중간 비트(가중치 2). A2, A0와 함께 주소값 i를 정합니다.',
      },
    },
    {
      name: 'A0',
      role: {
        zh: '引脚 1，地址最低位（LSB，权重 1）：地址 i=4A2+2A1+A0。',
        en: 'Pin 1, least significant address bit (weight 1): the address is i=4A2+2A1+A0.',
        ja: 'ピン 1、アドレス最下位ビット（LSB、重み 1）。アドレスは i=4A2+2A1+A0 です。',
        ko: '1번 핀, 주소 최하위 비트(LSB, 가중치 1). 주소는 i=4A2+2A1+A0입니다.',
      },
    },
    {
      name: 'E3',
      role: {
        zh: '引脚 6，高有效使能：必须为 1（接 VCC），并与 E1′=E2′=0 同时成立，芯片才译码。',
        en: 'Pin 6, active-high enable: must be 1 (tie to VCC), together with E1′=E2′=0, for the chip to decode.',
        ja: 'ピン 6、高アクティブ・イネーブル。1（VCC 接続）で、かつ E1′=E2′=0 のときだけデコードします。',
        ko: '6번 핀, 액티브 하이 인에이블. 1(VCC 연결)이면서 E1′=E2′=0일 때만 디코딩합니다.',
      },
    },
    {
      name: 'E1′',
      role: {
        zh: '引脚 4，低有效使能（数据手册常写作 G2A）：必须为 0（接地）才允许译码；与 E2′ 完全对称，两者相与构成低有效总使能。',
        en: 'Pin 4, active-low enable (often labeled G2A in datasheets): must be 0 (ground) to allow decoding; it is fully symmetric with E2′, and both are ANDed into the active-low master enable.',
        ja: 'ピン 4、低アクティブ・イネーブル（データシートでは G2A と表記されることが多い）。0（GND 接続）でデコード可能になります。E2′ と完全に対称で、両者が AND されて低アクティブの総合イネーブルになります。',
        ko: '4번 핀, 액티브 로우 인에이블(데이터시트에서는 보통 G2A). 0(GND 연결)이어야 디코딩할 수 있으며 E2′와 완전히 대칭이고, 둘이 AND되어 액티브 로우 마스터 인에이블을 이룹니다.',
      },
    },
    {
      name: 'E2′',
      role: {
        zh: '引脚 5，低有效使能（常写作 G2B）：必须为 0；也可作为数据输入端，把芯片当数据分配器使用。',
        en: 'Pin 5, active-low enable (often G2B): must be 0; it can also serve as the data input when the chip is used as a demultiplexer.',
        ja: 'ピン 5、低アクティブ・イネーブル（多くは G2B）。0 が必要ですが、データ分配器として使うときはデータ入力にもなります。',
        ko: '5번 핀, 액티브 로우 인에이블(보통 G2B). 0이어야 하며, 데이터 분배기로 쓸 때는 데이터 입력으로도 사용합니다.',
      },
    },
    {
      name: 'Y0′–Y7′',
      role: {
        zh: '引脚 15、14、13、12、11、10、9、7（依次对应 Y0′～Y7′），低有效输出：使能时仅被地址选中的一路为 0，其余为 1；禁止时全部为 1。',
        en: 'Pins 15, 14, 13, 12, 11, 10, 9, 7 (for Y0′–Y7′ in order), active-low outputs: when enabled only the addressed output is 0 and the rest are 1; when disabled all are 1.',
        ja: 'ピン 15、14、13、12、11、10、9、7（順に Y0′〜Y7′）、低アクティブ出力。イネーブル中はアドレスで選ばれた 1 本だけが 0 で残りは 1、禁止時はすべて 1 です。',
        ko: '15, 14, 13, 12, 11, 10, 9, 7번 핀(Y0′~Y7′ 순), 액티브 로우 출력. 인에이블 중에는 주소로 선택된 하나만 0이고 나머지는 1이며, 비활성이면 모두 1입니다.',
      },
    },
    {
      name: 'VCC / GND',
      role: {
        zh: '引脚 16 / 8，电源与地：74HC 供电 2～6 V（常用 5 V），GND 为 0 V；引脚旁放 0.1 μF 去耦电容。',
        en: 'Pins 16 / 8, supply and ground: 74HC runs from 2–6 V (5 V typical), GND is 0 V; place a 0.1 μF decoupling capacitor nearby.',
        ja: 'ピン 16 / 8、電源とグラウンド。74HC は 2〜6 V（通常 5 V）で動作し、GND は 0 V です。近くに 0.1 μF のデカップリングコンデンサを置きます。',
        ko: '16 / 8번 핀, 전원과 접지. 74HC는 2~6 V(보통 5 V)에서 동작하고 GND는 0 V입니다. 가까이에 0.1 μF 디커플링 커패시터를 두세요.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '电源电压 VCC', en: 'Supply voltage VCC', ja: '電源電圧 VCC', ko: '전원 전압 VCC' },
      value: { zh: '2～6 V（典型 5 V）；74HCT138 为 4.5～5.5 V', en: '2–6 V (5 V typical); 74HCT138 is 4.5–5.5 V', ja: '2〜6 V（通常 5 V）。74HCT138 は 4.5〜5.5 V', ko: '2~6 V(보통 5 V), 74HCT138은 4.5~5.5 V' },
    },
    {
      label: { zh: '逻辑规模', en: 'Logic size', ja: '論理規模', ko: '논리 규모' },
      value: { zh: '3 位地址 → 8 路低有效输出，3 个使能端', en: '3 address bits → 8 active-low outputs, 3 enables', ja: '3 ビットアドレス → 8 本の低アクティブ出力、イネーブル 3 本', ko: '3비트 주소 → 8개 액티브 로우 출력, 인에이블 3개' },
    },
    {
      label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延 tpd', ko: '전파 지연 tpd' },
      value: { zh: '5 V 时约 10～20 ns（地址→输出典型约 15 ns）', en: 'About 10–20 ns at 5 V (address-to-output typically ~15 ns)', ja: '5 V で約 10〜20 ns（アドレス→出力は典型約 15 ns）', ko: '5 V에서 약 10~20 ns(주소→출력 보통 약 15 ns)' },
    },
    {
      label: { zh: '输出驱动能力', en: 'Output drive', ja: '出力駆動能力', ko: '출력 구동 능력' },
      value: { zh: '±4 mA（5 V，HC 系列）', en: '±4 mA at 5 V (HC family)', ja: '±4 mA（5 V、HC シリーズ）', ko: '±4 mA(5 V, HC 계열)' },
    },
    {
      label: { zh: '输入阈值（CMOS）', en: 'Input thresholds (CMOS)', ja: '入力しきい値（CMOS）', ko: '입력 임계값(CMOS)' },
      value: { zh: 'VIH ≈ 0.7VCC，VIL ≈ 0.3VCC；直接接 5 V TTL 请选 74HCT138', en: 'VIH ≈ 0.7VCC, VIL ≈ 0.3VCC; for direct 5 V TTL drive choose 74HCT138', ja: 'VIH ≈ 0.7VCC、VIL ≈ 0.3VCC。5 V TTL を直接つなぐなら 74HCT138 を選びます', ko: 'VIH ≈ 0.7VCC, VIL ≈ 0.3VCC. 5 V TTL을 직접 연결하려면 74HCT138을 고르세요' },
    },
    {
      label: { zh: '静态电流 ICC', en: 'Quiescent current ICC', ja: '静的電流 ICC', ko: '정적 전류 ICC' },
      value: { zh: '25 °C 时 μA 级（典型 < 10 μA）', en: 'μA-level at 25 °C (typically < 10 μA)', ja: '25 °C で μA 級（典型 < 10 μA）', ko: '25 °C에서 μA 수준(보통 < 10 μA)' },
    },
  ],
  formulas: [
    {
      title: { zh: '使能条件与输出方程', en: 'Enable condition and output equation', ja: 'イネーブル条件と出力式', ko: '인에이블 조건과 출력 식' },
      tex: String.raw`Y_i^{\prime}=\overline{G\,m_i},\qquad G=E_3\cdot\overline{E_2^{\prime}}\cdot\overline{E_1^{\prime}}`,
      note: {
        zh: 'G=1 当且仅当 E3=1、E2′=E1′=0；此时 $Y_i^{\\prime}=\\overline{m_i}$，禁止时所有输出为 1。m_i 是地址 i 对应的最小项，i=4A2+2A1+A0。',
        en: 'G=1 exactly when E3=1 and E2′=E1′=0; then $Y_i^{\\prime}=\\overline{m_i}$, while disabling forces all outputs to 1. Here m_i is the minterm of address i, with i=4A2+2A1+A0.',
        ja: 'G=1 は E3=1 かつ E2′=E1′=0 のときだけです。このとき $Y_i^{\\prime}=\\overline{m_i}$、禁止時は全出力が 1 です。m_i はアドレス i の最小項で、i=4A2+2A1+A0 です。',
        ko: 'G=1은 E3=1이고 E2′=E1′=0일 때만입니다. 이때 $Y_i^{\\prime}=\\overline{m_i}$이고 비활성이면 모든 출력이 1입니다. m_i는 주소 i의 최소항이며 i=4A2+2A1+A0입니다.',
      },
    },
    {
      title: { zh: '用与非门收集最小项', en: 'Collecting minterms with a NAND gate', ja: 'NAND ゲートで最小項を集める', ko: 'NAND 게이트로 최소항 모으기' },
      tex: String.raw`L=\sum_{i\in S}m_i=\overline{\prod_{i\in S}Y_i^{\prime}}`
      ,
      note: {
        zh: '只把函数包含的 minterm 对应的 Yi′ 接入与非门，其余悬空。例：L=AC+AB=m5+m6+m7=(Y5′Y6′Y7′)′，A→A2、B→A1、C→A0。',
        en: 'Connect only the Yi′ of minterms contained in the function to the NAND gate and leave the rest open. Example: L=AC+AB=m5+m6+m7=(Y5′Y6′Y7′)′ with A→A2, B→A1, C→A0.',
        ja: '関数に含まれる最小項の Yi′ だけを NAND ゲートへ入れ、残りは未接続にします。例：L=AC+AB=m5+m6+m7=(Y5′Y6′Y7′)′、A→A2、B→A1、C→A0。',
        ko: '함수에 포함된 최소항의 Yi′만 NAND 게이트에 연결하고 나머지는 연결하지 않습니다. 예: L=AC+AB=m5+m6+m7=(Y5′Y6′Y7′)′, A→A2, B→A1, C→A0.',
      },
    },
    {
      title: { zh: '作为数据分配器（使能端输入数据）', en: 'As a demultiplexer (data into an enable)', ja: 'データ分配器として使う（イネーブルへデータ入力）', ko: '데이터 분배기로 사용(인에이블에 데이터 입력)' },
      tex: String.raw`E_3=1,\ E_1^{\prime}=0,\ E_2^{\prime}=D:\quad Y_i^{\prime}=D\ (i=A_2A_1A_0),\quad Y_j^{\prime}=1\ (j\neq i)`,
      note: {
        zh: '低有效使能与低有效输出两次反相抵消，被选中的输出与 D 同相；未选中输出恒为 1。D 也可以从 E1′ 输入，只要 E2′=0。',
        en: 'The inversions at the active-low enable and active-low output cancel, so the selected output follows D in phase and the others stay 1. D may equally enter E1′ as long as E2′=0.',
        ja: '低アクティブ・イネーブルと低アクティブ出力の反転が打ち消し合うため、選択された出力は D と同相になり、未選択出力は 1 のままです。E2′=0 なら D を E1′ から入れても同じです。',
        ko: '액티브 로우 인에이블과 액티브 로우 출력의 반전이 상쇄되어 선택된 출력은 D와 위상이 같고 나머지는 1로 남습니다. E2′=0이면 D를 E1′로 넣어도 같습니다.',
      },
    },
    {
      title: { zh: '两片级联成 4 线-16 线译码器', en: 'Two chips cascaded into a 4-to-16 decoder', ja: '2 個のチップで 4 線-16 線デコーダ', ko: '두 칩을 캐스케이드한 4선-16선 디코더' },
      tex: String.raw`\text{Low: }E_3=1,\ E_2^{\prime}=A_3,\ E_1^{\prime}=0;\qquad \text{High: }E_3=A_3,\ E_2^{\prime}=E_1^{\prime}=0`
      ,
      note: {
        zh: '两片共用 A2A1A0。A3=0 时低片工作，Y0′～Y7′ 对应 L0′～L7′；A3=1 时高片工作，Y0′～Y7′ 对应 L8′～L15′。',
        en: 'Both chips share A2A1A0. With A3=0 the low chip is active and its Y0′–Y7′ become L0′–L7′; with A3=1 the high chip is active and its Y0′–Y7′ become L8′–L15′.',
        ja: '2 個は A2A1A0 を共有します。A3=0 で下側チップが動作し Y0′〜Y7′ が L0′〜L7′ に、A3=1 で上側チップが動作し Y0′〜Y7′ が L8′〜L15′ になります。',
        ko: '두 칩은 A2A1A0를 공유합니다. A3=0이면 아래 칩이 동작해 Y0′~Y7′이 L0′~L7′이 되고, A3=1이면 위 칩이 동작해 Y0′~Y7′이 L8′~L15′이 됩니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '存储器与外设的地址译码、片选', en: 'Memory and peripheral address decoding / chip select', ja: 'メモリ・周辺機器のアドレスデコードとチップセレクト', ko: '메모리·주변 장치 주소 디코딩과 칩 선택' },
      text: {
        zh: 'CPU 的高位地址线接到 A2A1A0，Y0′～Y7′ 分别接到 8 片存储器或 I/O 寄存器的低有效片选端。任一时刻只有一片被拉低选中，避免多个器件同时驱动数据总线；高位地址还能继续级联出更多片选。',
        en: 'High-order CPU address lines drive A2A1A0, and Y0′–Y7′ feed the active-low chip-select pins of eight memories or I/O registers. At any moment only one device is selected, preventing several parts from driving the data bus at once; more chip selects come from cascading on higher address bits.',
        ja: 'CPU の上位アドレス線を A2A1A0 に入れ、Y0′〜Y7′ を 8 個のメモリや I/O レジスタの低アクティブなチップセレクトへつなぎます。ある瞬間に選ばれるのは 1 個だけなので、複数デバイスが同時にデータバスを駆動する衝突を防げます。上位アドレスでさらにカスケードすればチップセレクトを増やせます。',
        ko: 'CPU의 상위 주소 선을 A2A1A0에 연결하고 Y0′~Y7′을 8개 메모리나 I/O 레지스터의 액티브 로우 칩 선택 핀에 연결합니다. 어느 순간에도 하나만 선택되므로 여러 장치가 데이터 버스를 동시에 구동하는 충돌을 막습니다. 상위 주소로 더 캐스케이드하면 칩 선택을 늘릴 수 있습니다.',
      },
    },
    {
      title: { zh: '配合与非门实现三变量组合逻辑', en: 'Three-variable logic with one NAND gate', ja: 'NAND ゲート 1 個で 3 変数組合せ論理を実現', ko: 'NAND 게이트 하나로 3변수 조합 논리 구현' },
      text: {
        zh: '任意三变量函数化为最小项之和后，把对应输出接一个与非门即可，不必再化简或用多个分立门。血型相容判断、三变量表决、码型检测等考题常用这种方式：例如主评判员表决 F=A+BC=Σm(3,4,5,6,7) 就取 Y3′～Y7′ 接 5 输入与非门。',
        en: 'Once any three-variable function is written as a sum of minterms, one NAND gate collecting the matching outputs realizes it without further simplification or discrete gates. Exam problems such as three-variable voting or pattern detection use this: for example the chief-judge vote F=A+BC=Σm(3,4,5,6,7) simply feeds Y3′–Y7′ into a 5-input NAND gate.',
        ja: '任意の 3 変数関数を最小項の和にすれば、対応する出力を 1 個の NAND ゲートに集めるだけで実現でき、それ以上の簡単化や多数の個別ゲートは不要です。3 変数表决やパターン検出などの試験問題でよく使われます。例えば主審決裁 F=A+BC=Σm(3,4,5,6,7) なら、Y3′〜Y7′ を 5 入力 NAND ゲートへ入れるだけです。',
        ko: '임의의 3변수 함수를 최소항의 합으로 쓰면 해당 출력들을 NAND 게이트 하나에 모으는 것만으로 구현할 수 있어 더 이상 간소화하거나 개별 게이트를 많이 쓸 필요가 없습니다. 3변수 표결이나 패턴 검출 같은 시험 문제에서 자주 씁니다. 예를 들어 주심 판정 F=A+BC=Σm(3,4,5,6,7)은 Y3′~Y7′을 5입력 NAND 게이트에 넣기만 하면 됩니다.',
      },
    },
    {
      title: { zh: '数据分配与时隙路由', en: 'Data demultiplexing and time-slot routing', ja: 'データ分配とタイムスロット経路選択', ko: '데이터 분배와 타임슬롯 라우팅' },
      text: {
        zh: '把串行数据或时钟送入 E2′，用地址选择通道，就把一路信号分时分配给 8 路输出，常用于多通道数字系统的时隙分配、音频/控制脉冲分发和单线到多线的解复用。',
        en: 'Feed serial data or a clock into E2′ and select the channel with the address to route one signal into eight outputs in time slots. This suits time-slot distribution in multi-channel digital systems, audio/control pulse routing, and single-line-to-multi-line demultiplexing.',
        ja: 'シリアルデータやクロックを E2′ へ入れ、アドレスでチャネルを選ぶと、1 本の信号を 8 本の出力へ時間分割で振り分けられます。多チャネルディジタルシステムのタイムスロット分配、オーディオや制御パルスの配信、1 線から多線へのデマルチプレクスに使われます。',
        ko: '직렬 데이터나 클록을 E2′에 넣고 주소로 채널을 고르면 하나의 신호를 8개 출력으로 시간 분할해 보낼 수 있습니다. 다채널 디지털 시스템의 타임슬롯 분배, 오디오·제어 펄스 배분, 단일 선에서 여러 선으로의 역다중화에 쓰입니다.',
      },
    },
    {
      title: { zh: '级联扩展与矩阵扫描', en: 'Cascaded expansion and matrix scanning', ja: 'カスケード拡張とマトリクス走査', ko: '캐스케이드 확장과 매트릭스 스캔' },
      text: {
        zh: '两片 74HC138 加一根高位地址线即可组成 4 线-16 线译码器，配合 74x139 可继续扩到 5 线-32 线；在 8×8 LED 点阵或键盘矩阵中，3-8 译码器也常用来逐行（或逐列）扫描，用 3 根 I/O 线控制 8 条扫描线。',
        en: 'Two 74HC138s plus one high address line form a 4-to-16 decoder, and adding a 74x139 extends it to 5-to-32. In 8×8 LED matrices or keypad matrices, a 3-to-8 decoder often scans rows (or columns) one at a time, letting three I/O pins control eight scan lines.',
        ja: '74HC138 を 2 個と上位アドレス線 1 本で 4 線-16 線デコーダになり、74x139 を組み合わせれば 5 線-32 線まで拡張できます。8×8 の LED マトリクスやキーパッドマトリクスでは、3-8 デコーダで行（または列）を 1 本ずつ走査し、3 本の I/O ピンで 8 本の走査線を制御する使い方がよくあります。',
        ko: '74HC138 두 개와 상위 주소 선 하나로 4선-16선 디코더를 만들고, 74x139를 더하면 5선-32선까지 확장됩니다. 8×8 LED 매트릭스나 키패드 매트릭스에서는 3-8 디코더로 행(또는 열)을 하나씩 스캔해 I/O 핀 세 개로 여덟 개 스캔 선을 제어하는 방식이 흔합니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '输出低有效却用与门/或门去收集', en: 'Collecting active-low outputs with AND or OR gates', ja: '低アクティブ出力を AND／OR で集めてしまう', ko: '액티브 로우 출력을 AND·OR로 모으기' },
      text: {
        zh: 'Yi′=mi′，要实现 L=Σmi 必须用与非门：L=(∏Yi′)′。若把 Y5′、Y6′、Y7′ 接与门，得到的是三个反相最小项的乘积而不是它们的和；用或门同样不对。',
        en: 'Since Yi′=mi′, implementing L=Σmi requires a NAND gate: L=(∏Yi′)′. Feeding Y5′, Y6′, Y7′ into an AND gate gives the product of three complemented minterms, not their sum; an OR gate is wrong as well.',
        ja: 'Yi′=mi′ なので、L=Σmi を作るには NAND ゲートが必要です（L=(∏Yi′)′）。Y5′、Y6′、Y7′ を AND に入れると反転した 3 つの最小項の積になり、和にはなりません。OR ゲートも誤りです。',
        ko: 'Yi′=mi′이므로 L=Σmi를 만들려면 NAND 게이트가 필요합니다(L=(∏Yi′)′). Y5′, Y6′, Y7′을 AND에 넣으면 반전된 최소항 세 개의 곱이 될 뿐 합이 되지 않으며, OR 게이트도 틀립니다.',
      },
    },
    {
      title: { zh: '使能极性弄错或让使能端悬空', en: 'Getting enable polarity wrong or leaving enables floating', ja: 'イネーブルの極性を間違える／イネーブル端子を浮かせる', ko: '인에이블 극성을 틀리거나 인에이블 단을 떠 있게 두기' },
      text: {
        zh: '必须 E3=1、E1′=E2′=0 才工作；少接一个或把 E3 接地、E1′ 接高，输出就永远是高电平。CMOS 输入不能悬空，否则可能随机翻转为无效状态。',
        en: 'The chip runs only with E3=1 and E1′=E2′=0; forget one, ground E3, or tie E1′ high and the outputs stay high forever. CMOS inputs must not float, or they may drift into the disabled state at random.',
        ja: 'E3=1、E1′=E2′=0 がそろって初めて動作します。1 本を忘れたり E3 を GND、E1′ をハイにしたりすると出力は永遠にハイのままです。CMOS 入力は浮かせてはいけません。浮くと無効状態へ勝手に移ることがあります。',
        ko: 'E3=1, E1′=E2′=0이 모두 맞아야 동작합니다. 하나를 빼먹거나 E3를 접지, E1′를 하이에 묶으면 출력이 계속 하이로 남습니다. CMOS 입력은 떠 있게 두면 안 되며, 떠 있으면 무작위로 비활성 상태가 될 수 있습니다.',
      },
    },
    {
      title: { zh: '把地址高位 A2 和低位 A0 接反', en: 'Swapping the MSB A2 and LSB A0', ja: 'アドレスの上位 A2 と下位 A0 を逆に接続する', ko: '주소 최상위 A2와 최하위 A0를 바꿔 연결하기' },
      text: {
        zh: 'A2 是最高位（权重 4），A0 是最低位（权重 1）。若把变量顺序接反，同一个输入会选中完全不同的 Yi′，用最小项实现函数时结果必然出错。接线前先在图上标好 A2A1A0=MSB…LSB。',
        en: 'A2 is the MSB (weight 4) and A0 is the LSB (weight 1). Swap the variable order and the same input selects a completely different Yi′, so any minterm-based function fails. Label A2A1A0 as MSB-to-LSB on your diagram before wiring.',
        ja: 'A2 が最上位（重み 4）、A0 が最下位（重み 1）です。変数の順序を逆にすると、同じ入力でまったく別の Yi′ が選ばれ、最小項で作った関数は必ず誤ります。配線前に A2A1A0 を MSB→LSB と図に書き込みましょう。',
        ko: 'A2는 최상위(가중치 4), A0는 최하위(가중치 1)입니다. 변수 순서를 바꿔 연결하면 같은 입력에서 전혀 다른 Yi′가 선택되어 최소항으로 만든 함수가 반드시 틀립니다. 배선 전에 도면에 A2A1A0를 MSB→LSB로 표시하세요.',
      },
    },
    {
      title: { zh: '忽略地址跳变时的毛刺，把它当同步信号源', en: 'Ignoring address-transition glitches and treating outputs as clean clocks', ja: 'アドレス変化時のグリッチを無視してクロック源にする', ko: '주소 변화 글리치를 무시하고 출력을 클록원으로 쓰기' },
      text: {
        zh: '74HC138 没有输入锁存，地址多位同时翻转时不同路径延迟会让输出瞬间出现窄脉冲。若把 Yi′ 直接接到触发器的异步时钟或清零端，可能误触发；应保证地址先稳定再采样，或用同步时钟统一采样。',
        en: 'The 74HC138 has no input latches, so when several address bits change at once, unequal path delays can produce narrow pulses on the outputs. Feeding Yi′ straight into an asynchronous clock or clear can trigger a flip-flop falsely; let the address settle first and sample synchronously.',
        ja: '74HC138 には入力ラッチがないため、複数のアドレスビットが同時に変わると経路遅延の差で出力に細いパルスが現れることがあります。Yi′ をそのままフリップフロップの非同期クロックやクリアへ入れると誤動作の原因になります。アドレスが安定してからサンプリングするか、同期クロックで統一してサンプリングしてください。',
        ko: '74HC138에는 입력 래치가 없어 여러 주소 비트가 동시에 바뀌면 경로 지연 차이로 출력에 좁은 펄스가 생길 수 있습니다. Yi′를 플립플롭의 비동기 클록이나 클리어에 바로 넣으면 오동작을 일으킵니다. 주소가 안정된 뒤 샘플링하거나 동기 클록으로 통일해 샘플링하세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '使能条件：E3=1 且 E1′=E2′=0；任一不满足时全部输出为高。使能后 $Y_i^{\\prime}=\\overline{m_i}$，地址 i=4A2+2A1+A0。',
      '任意三变量函数 L=Σmi：变量按 A→A2、B→A1、C→A0 接好，把对应 Yi′ 接一个与非门，L=(∏Yi′)′；不要用与门/或门。',
      '经典例：L=AC+AB=m5+m6+m7=(Y5′Y6′Y7′)′，用三输入与非门收集 Y5′、Y6′、Y7′；主评判员表决 F=A+BC=Σm(3,4,5,6,7) 则用五输入与非门。',
      '扩展与分配：两片 74HC138 用 A3 控制使能得 4-16 译码器；把数据接低有效使能、地址选通道，被选输出 Yi′=D（同相），其余为 1。',
    ],
    en: [
      'Enable condition: E3=1 and E1′=E2′=0; if any fails, every output is high. When enabled $Y_i^{\\prime}=\\overline{m_i}$ with address i=4A2+2A1+A0.',
      'Any three-variable function L=Σmi: wire A→A2, B→A1, C→A0, then collect the matching Yi′ with one NAND gate, L=(∏Yi′)′; never use AND or OR.',
      'Classic example: L=AC+AB=m5+m6+m7=(Y5′Y6′Y7′)′ uses a 3-input NAND on Y5′, Y6′, Y7′; the chief-judge vote F=A+BC=Σm(3,4,5,6,7) uses a 5-input NAND.',
      'Expansion and demux: two 74HC138s with A3 steering the enables give a 4-to-16 decoder; with data into an active-low enable and address selecting the channel, the selected output is Yi′=D (in phase) and the rest stay 1.',
    ],
    ja: [
      '使能条件：E3=1 かつ E1′=E2′=0。1 つでも外れると全出力がハイ。使能時は $Y_i^{\\prime}=\\overline{m_i}$、アドレスは i=4A2+2A1+A0。',
      '任意の 3 変数関数 L=Σmi：A→A2、B→A1、C→A0 と接続し、対応する Yi′ を 1 個の NAND ゲートに集めて L=(∏Yi′)′。AND や OR は使いません。',
      '定番例：L=AC+AB=m5+m6+m7=(Y5′Y6′Y7′)′ は Y5′、Y6′、Y7′ を 3 入力 NAND へ。主審決裁 F=A+BC=Σm(3,4,5,6,7) は 5 入力 NAND へ。',
      '拡張と分配：74HC138 を 2 個使い A3 で使能を制御すれば 4-16 デコーダ。データを低アクティブ使能へ入れアドレスでチャネルを選ぶと、選択出力は Yi′=D（同相）、残りは 1。',
    ],
    ko: [
      '인에이블 조건: E3=1이고 E1′=E2′=0이며, 하나라도 어긋나면 모든 출력이 하이입니다. 인에이블 시 $Y_i^{\\prime}=\\overline{m_i}$, 주소는 i=4A2+2A1+A0입니다.',
      '임의의 3변수 함수 L=Σmi: A→A2, B→A1, C→A0로 연결하고 해당 Yi′를 NAND 게이트 하나에 모아 L=(∏Yi′)′로 만듭니다. AND나 OR는 쓰지 않습니다.',
      '대표 예: L=AC+AB=m5+m6+m7=(Y5′Y6′Y7′)′는 Y5′, Y6′, Y7′을 3입력 NAND에 넣고, 주심 판정 F=A+BC=Σm(3,4,5,6,7)은 5입력 NAND에 넣습니다.',
      '확장과 분배: 74HC138 두 개로 A3가 인에이블을 제어하면 4-16 디코더가 됩니다. 데이터를 액티브 로우 인에이블에 넣고 주소로 채널을 고르면 선택 출력은 Yi′=D(동상), 나머지는 1입니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '74HC138 的 E3=1、E1′=0、E2′=0，地址 A2A1A0=110。输出状态是？',
        en: 'A 74HC138 has E3=1, E1′=0, E2′=0 and address A2A1A0=110. What are the outputs?',
        ja: '74HC138 で E3=1、E1′=0、E2′=0、アドレス A2A1A0=110 のとき、出力はどうなりますか？',
        ko: '74HC138에서 E3=1, E1′=0, E2′=0이고 주소 A2A1A0=110일 때 출력은 어떻게 될까요?',
      },
      options: {
        zh: ['全部输出均为高电平', 'Y3′=0，其余为高电平', 'Y6′=0，其余为高电平', 'Y6′=1，其余为低电平'],
        en: ['All outputs are high', 'Y3′=0, the rest high', 'Y6′=0, the rest high', 'Y6′=1, the rest low'],
        ja: ['全出力がハイ', 'Y3′=0、残りはハイ', 'Y6′=0、残りはハイ', 'Y6′=1、残りはロー'],
        ko: ['모든 출력이 하이', 'Y3′=0, 나머지는 하이', 'Y6′=0, 나머지는 하이', 'Y6′=1, 나머지는 로우'],
      },
      answer: 2,
      explain: {
        zh: '地址 110 的十进制值是 $4+2+0=6$，所以选通 Y6′ 并把它拉低，其余七路保持高电平。全部为高说明芯片被禁止（使能条件不满足）；Y3′ 对应地址 011；低有效输出选中时为 0 而不是 1。',
        en: 'Address 110 has decimal value $4+2+0=6$, so Y6′ is selected and pulled low while the other seven stay high. All high would mean the chip is disabled (enable condition false); Y3′ belongs to address 011; and an active-low selected output is 0, not 1.',
        ja: 'アドレス 110 の 10 進値は $4+2+0=6$ なので、Y6′ が選ばれてローになり、残り 7 本はハイのままです。全部ハイはチップが禁止されている（イネーブル条件を満たさない）場合、Y3′ はアドレス 011 に対応、低アクティブ出力は選択時に 0 であって 1 ではありません。',
        ko: '주소 110의 십진값은 $4+2+0=6$이므로 Y6′가 선택되어 로우가 되고 나머지 일곱 개는 하이로 남습니다. 모두 하이는 칩이 비활성(인에이블 조건 불만족)이라는 뜻이고, Y3′는 주소 011에 해당하며, 액티브 로우 출력은 선택 시 0이지 1이 아닙니다.',
      },
    },
    {
      question: {
        zh: '用一片 74HC138 实现 L=AC+AB，令 A→A2、B→A1、C→A0，使能全部有效。下列接法正确的是？',
        en: 'A 74HC138 implements L=AC+AB with A→A2, B→A1, C→A0 and all enables active. Which wiring is correct?',
        ja: '74HC138 で L=AC+AB を実現します。A→A2、B→A1、C→A0 とし、イネーブルはすべて有効です。正しい接続はどれですか？',
        ko: '74HC138로 L=AC+AB를 구현합니다. A→A2, B→A1, C→A0이고 인에이블은 모두 유효합니다. 올바른 연결은 무엇일까요?',
      },
      options: {
        zh: ['把 Y5′、Y6′、Y7′ 接到一个与门', '把 Y5′、Y6′、Y7′ 接到一个三输入与非门', '把 Y0′、Y2′、Y6′、Y7′ 接到与非门', '把 Y1′、Y3′、Y4′ 接到与非门'],
        en: ['Y5′, Y6′, Y7′ into an AND gate', 'Y5′, Y6′, Y7′ into a 3-input NAND gate', 'Y0′, Y2′, Y6′, Y7′ into a NAND gate', 'Y1′, Y3′, Y4′ into a NAND gate'],
        ja: ['Y5′、Y6′、Y7′ を AND ゲートへ', 'Y5′、Y6′、Y7′ を 3 入力 NAND ゲートへ', 'Y0′、Y2′、Y6′、Y7′ を NAND ゲートへ', 'Y1′、Y3′、Y4′ を NAND ゲートへ'],
        ko: ['Y5′, Y6′, Y7′을 AND 게이트에', 'Y5′, Y6′, Y7′을 3입력 NAND 게이트에', 'Y0′, Y2′, Y6′, Y7′을 NAND 게이트에', 'Y1′, Y3′, Y4′를 NAND 게이트에'],
      },
      answer: 1,
      explain: {
        zh: '展开最小项：AC=m5+m7，AB=m6+m7，所以 L=m5+m6+m7=(Y5′Y6′Y7′)′，应把 Y5′、Y6′、Y7′ 接三输入与非门。与门给出的是反相最小项的乘积；Y0、Y2 对应 m0、m2，不属于 L；Y1、Y3、Y4 对应 m1、m3、m4，也不属于 L。',
        en: 'Expanding into minterms, AC=m5+m7 and AB=m6+m7, so L=m5+m6+m7=(Y5′Y6′Y7′)′ and Y5′, Y6′, Y7′ go into a 3-input NAND gate. An AND gate gives a product of complemented minterms; Y0 and Y2 are m0 and m2, which are not in L; Y1, Y3, Y4 are m1, m3, m4, also not in L.',
        ja: '最小項に展開すると AC=m5+m7、AB=m6+m7 なので、L=m5+m6+m7=(Y5′Y6′Y7′)′ となり、Y5′、Y6′、Y7′ を 3 入力 NAND ゲートへ入れます。AND ゲートでは反転最小項の積になるだけです。Y0、Y2 は m0、m2 で L に含まれず、Y1、Y3、Y4 も m1、m3、m4 で含まれません。',
        ko: '최소항으로 전개하면 AC=m5+m7, AB=m6+m7이므로 L=m5+m6+m7=(Y5′Y6′Y7′)′이고 Y5′, Y6′, Y7′을 3입력 NAND 게이트에 넣어야 합니다. AND 게이트는 반전 최소항의 곱을 줄 뿐입니다. Y0, Y2는 m0, m2라 L에 없고, Y1, Y3, Y4도 m1, m3, m4라 포함되지 않습니다.',
      },
    },
    {
      question: {
        zh: '把 74HC138 当数据分配器使用：E3=1、E1′=0，数据 D 从 E2′ 输入，地址 A2A1A0=011。当 D 为方波时，Y3′ 和其余输出如何？',
        en: 'A 74HC138 is used as a demultiplexer: E3=1, E1′=0, data D enters E2′, and A2A1A0=011. If D is a square wave, what do Y3′ and the other outputs do?',
        ja: '74HC138 をデータ分配器として使います。E3=1、E1′=0、データ D を E2′ へ入力し、A2A1A0=011 です。D が方形波のとき、Y3′ と他の出力はどうなりますか？',
        ko: '74HC138을 데이터 분배기로 씁니다. E3=1, E1′=0, 데이터 D는 E2′로 들어가고 A2A1A0=011입니다. D가 구형파일 때 Y3′와 나머지 출력은 어떻게 될까요?',
      },
      options: {
        zh: ['Y3′ 恒为 0', '所有输出都随 D 翻转', 'Y3′ 与 D 反相（Y3′=D′）', 'Y3′ 与 D 同相（Y3′=D），其余输出恒为 1'],
        en: ['Y3′ stays at 0', 'All outputs toggle with D', 'Y3′ is inverted from D (Y3′=D′)', 'Y3′ follows D in phase (Y3′=D), the other outputs stay at 1'],
        ja: ['Y3′ は 0 のまま', '全出力が D に合わせて反転する', 'Y3′ は D と逆相（Y3′=D′）', 'Y3′ は D と同相（Y3′=D）、他の出力は 1 のまま'],
        ko: ['Y3′는 계속 0', '모든 출력이 D에 따라 뒤집힌다', 'Y3′는 D와 역상(Y3′=D′)', 'Y3′는 D와 동상(Y3′=D), 나머지 출력은 계속 1'],
      },
      answer: 3,
      explain: {
        zh: '地址 011=3 选中 Y3′；数据从低有效使能 E2′ 进入，使能端的一次反相与低有效输出端的一次反相相互抵消，所以被选中的 Y3′ 与 D 同相（D=0 时输出 0，D=1 时输出 1）。未选中的 7 路不受 D 影响，恒为 1。因此它不会与 D 反相，也不会恒为 0 或全部一起翻转。',
        en: 'Address 011=3 selects Y3′. Data enters through the active-low enable E2′, so the inversion at the enable and the inversion at the active-low output cancel: the selected Y3′ follows D in phase (0 when D=0, 1 when D=1). The seven unselected outputs ignore D and stay at 1. Hence it is not inverted, not stuck at 0, and the outputs do not all toggle together.',
        ja: 'アドレス 011=3 で Y3′ が選ばれます。データは低アクティブ・イネーブル E2′ から入るので、イネーブルでの反転と低アクティブ出力での反転が打ち消し合い、選ばれた Y3′ は D と同相になります（D=0 で 0、D=1 で 1）。未選択の 7 本は D の影響を受けず 1 のままです。したがって逆相でも 0 固定でも全出力同時反転でもありません。',
        ko: '주소 011=3이 Y3′를 선택합니다. 데이터가 액티브 로우 인에이블 E2′로 들어오므로 인에이블의 반전과 액티브 로우 출력의 반전이 상쇄되어 선택된 Y3′는 D와 동상입니다(D=0이면 0, D=1이면 1). 선택되지 않은 일곱 출력은 D의 영향을 받지 않고 1로 남습니다. 따라서 역상도, 0 고정도, 모든 출력이 함께 뒤집히는 것도 아닙니다.',
      },
    },
  ],
  related: ['nand-gate', 'encoder-74ls148', 'mux-74hc151', 'seven-segment', 'memory'],
  lab: { engine: 'decoder' },
  model3d: { kind: 'dip', label: '74HC138', pins: 16, bodyColor: '#1b1e24', accent: '#0b7d79' },
  sources: [
    '数字电子技术 · 第4章 组合逻辑电路（4.4.2 译码器/数据分配器）',
    '核心讲义 · 数电 三、组合逻辑电路：译码器、数据选择器与加法器（3.2 74HC138）',
    '核心讲义 · 数电 三、组合逻辑电路（3.4 2018～2019 真题：主评判员表决电路）',
    '核心讲义 · 数电 三、组合逻辑电路（3.5 组合逻辑分析题与 3.6 考前清单）',
  ],
};

export default doc;
