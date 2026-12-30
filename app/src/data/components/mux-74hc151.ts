import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'mux-74hc151',
  course: 'digital',
  category: 'combinational',
  chapter: 'digital-4',
  order: 37,
  level: 'core',
  name: {
    zh: '8 选 1 数据选择器 74HC151',
    en: '74HC151 8-to-1 data selector/multiplexer',
    ja: '74HC151 8入力1選択データセレクタ／マルチプレクサ',
    ko: '74HC151 8선택 데이터 선택기/멀티플렉서',
  },
  alias: {
    zh: '74HC151 / 74LS151 / 8 选 1 MUX',
    en: '74HC151 / 74LS151 / 8-to-1 MUX',
    ja: '74HC151 / 74LS151 / 8 択 MUX',
    ko: '74HC151 / 74LS151 / 8선택 MUX',
  },
  symbol: 'mux',
  tagline: {
    zh: '八路数据、三位地址、一个输出：一把用逻辑门做成的单刀八掷旋转开关。',
    en: 'Eight data inputs, three address bits, one output: a single-pole eight-throw rotary switch built from logic gates.',
    ja: '8 本のデータ、3 ビットのアドレス、1 本の出力。論理ゲートで作った 1 極 8 投のロータリースイッチです。',
    ko: '여덟 데이터 입력, 세 주소 비트, 하나의 출력: 논리 게이트로 만든 1극 8투 회전 스위치입니다.',
  },
  analogy: {
    zh: '想象八条传送带汇入同一条出口，前面站着一位道岔员，手里的三位号码牌 S2S1S0 决定放哪一条传送带上的货通过。总闸 E′ 必须是低电平（放行）才有货出来；若 E′ 为高（拉闸），主出口 Y 固定为 0，而旁边的“反相出口”Y′ 固定为 1。三根地址线一共能编出 8 个号码，每换一个号码，出口就接到另一条传送带。',
    en: 'Picture eight conveyor belts feeding one shared exit, with a switch operator holding a 3-bit tag S2S1S0 that decides which belt gets through. A master gate E′ must be low (open) for anything to pass; if E′ is high (closed), the normal exit Y sits at 0 while the complementary exit Y′ sits at 1. Three address bits make eight possible tags, and each tag connects the exit to a different belt.',
    ja: '8 本のベルトコンベアが 1 つの出口に集まり、前にいる係員が 3 ビットの番号札 S2S1S0 でどのベルトを通すか決める様子を想像してください。元スイッチ E′ が低（開）でないと何も出てきません。E′ が高（閉）のときは、通常の出口 Y は 0 に固定され、隣の反転出口 Y′ は 1 に固定されます。アドレス 3 ビットで 8 通りの番号ができ、番号を変えるたびに出口が別のベルトにつながります。',
    ko: '여덟 개의 컨베이어 벨트가 하나의 출구로 모이고, 앞에 있는 담당자가 3비트 번호표 S2S1S0로 어느 벨트를 통과시킬지 정한다고 상상해 보세요. 마스터 스위치 E′가 로우(열림)여야 무언가 나옵니다. E′가 하이(닫힘)이면 정상 출구 Y는 0으로 고정되고 옆의 반전 출구 Y′는 1로 고정됩니다. 주소 3비트로 여덟 가지 번호를 만들 수 있고, 번호를 바꿀 때마다 출구가 다른 벨트에 연결됩니다.',
  },
  overview: {
    zh: '74HC151 是 8 选 1 数据选择器（多路开关）：在 3 位地址 S2、S1、S0 的控制下，把 D0～D7 八路数据中的一路送到输出 Y，同时提供反相输出 Y′。它有一个低有效使能端 E′：E′=0 时正常选择，被选中的输入 Di 直通 Y；E′=1 时不论地址和数据如何，固定 Y=0、Y′=1，便于多片级联扩展。它把“多路分时共享一条线”变成现实，广泛用于多通道数据采集、并串转换和逻辑函数发生；由于 $Y=\\sum m_iD_i$，只要把数据端按真值表接 0、1 或变量，它也能实现任意组合逻辑函数，是理解 FPGA 查找表（LUT）的最好模型。使用时要记得 E′ 必须接地才工作，未使用的数据输入端不能悬空。',
    en: 'The 74HC151 is an 8-to-1 data selector (multiplexer): under the control of the 3-bit address S2, S1, S0 it routes one of the eight data inputs D0–D7 to output Y, and simultaneously provides the complementary output Y′. Its active-low enable E′ gates the chip: with E′=0 the selected Di passes straight to Y, while E′=1 forces Y=0 and Y′=1 regardless of address and data, which makes cascading easy. Multiplexers let many sources share one line in time, so they appear in multi-channel data acquisition, parallel-to-serial conversion, and logic function generation. Because $Y=\\sum m_iD_i$, tying the data pins to 0, 1, or variables lets it realize any three-variable combinational function (or more variables by placing the extras on data pins) — the clearest model of an FPGA look-up table (LUT). Two practical reminders: E′ must be tied low for normal operation, and unused data inputs must never float.',
    ja: '74HC151 は 8 入力 1 選択のデータセレクタ（マルチプレクサ）です。3 ビットのアドレス S2、S1、S0 に従って D0〜D7 の 8 本から 1 本を選び、出力 Y へ送ると同時に反転出力 Y′ も提供します。低アクティブ・イネーブル E′ はチップの開閉を司り、E′=0 なら選ばれた Di がそのまま Y に出て、E′=1 ならアドレスやデータに関係なく Y=0、Y′=1 に固定されます。多片カスケードがしやすいのはこのためです。マルチプレクサは多数の信号を時間分割で 1 本の線に載せるので、多チャネルデータ収集、パラレル・シリアル変換、論理関数生成に使われます。$Y=\\sum m_iD_i$ なので、データ端子を 0、1、または変数につなぐだけで 3 変数以上の任意の組合せ関数を作れ、FPGA のルックアップテーブル（LUT）を理解する最良の模型になります。実用上の注意は 2 点で、通常動作では E′ を Low に固定し、使わないデータ入力は浮かせてはいけません。',
    ko: '74HC151은 8선택 데이터 선택기(멀티플렉서)입니다. 3비트 주소 S2, S1, S0에 따라 D0~D7 여덟 입력 중 하나를 출력 Y로 보내고, 동시에 반전 출력 Y′도 제공합니다. 액티브 로우 인에이블 E′는 칩의 개폐를 담당해 E′=0이면 선택된 Di가 그대로 Y로 나가고, E′=1이면 주소와 데이터에 관계없이 Y=0, Y′=1로 고정되어 여러 칩을 캐스케이드하기 쉽습니다. 멀티플렉서는 여러 신호를 시간 분할로 한 가닥 선에 싣기 때문에 다채널 데이터 수집, 병렬-직렬 변환, 논리 함수 생성에 쓰입니다. $Y=\\sum m_iD_i$이므로 데이터 핀을 0, 1 또는 변수에 연결하기만 해도 3변수 이상의 임의 조합 함수를 만들 수 있어 FPGA 룩업 테이블(LUT)을 이해하는 가장 좋은 모델입니다. 실용적인 주의점은 두 가지로, 정상 동작에서는 E′를 로우로 묶어야 하고 쓰지 않는 데이터 입력은 떠 있게 두면 안 됩니다.',
  },
  principle: [
    {
      title: {
        zh: '① 多路选择与使能：地址指向哪一路，哪一路就上车',
        en: '① Selection and enable: the address decides which input gets on the bus',
        ja: '① 選択とイネーブル：アドレスが指す入力だけが出力へ乗る',
        ko: '① 선택과 인에이블: 주소가 가리키는 입력만 출력으로 간다',
      },
      text: {
        zh: '数据选择器的任务是在 n 位地址控制下，从 2^n 路数据中选出一路送到公共输出；8 选 1 需要 3 位地址 S2S1S0（S2 最高位）和 8 个数据输入 D0～D7。74HC151 有原码输出 Y 和反码输出 Y′ 两个互补输出，外加一个低有效使能 E′。当 E′=0 时，若 S2S1S0 的二进制值为 i，则 Y=Di、Y′=Di′；例如 S2S1S0=101（i=5）时 Y=D5，若 D5=1 则 Y=1、Y′=0。当 E′=1 时芯片被禁止，无论地址和数据是什么都有 Y=0、Y′=1。',
        en: 'A data selector picks one of 2^n data inputs under the control of an n-bit address and delivers it to a common output; an 8-to-1 device needs three address bits S2S1S0 (S2 is the MSB) and eight data inputs D0–D7. The 74HC151 provides both the true output Y and the complementary output Y′, plus an active-low enable E′. With E′=0, if the binary value of S2S1S0 is i, then Y=Di and Y′=Di′; for S2S1S0=101 (i=5), Y=D5, so D5=1 gives Y=1 and Y′=0. With E′=1 the chip is disabled and Y=0, Y′=1 no matter what the address and data are.',
        ja: 'データセレクタは n ビットのアドレスに従って 2^n 本のデータ入力から 1 本を選び、共通の出力へ送る回路です。8 入力 1 選択には 3 ビットのアドレス S2S1S0（S2 が最上位）と 8 本のデータ入力 D0〜D7 が必要です。74HC151 には正転出力 Y と反転出力 Y′ の相補出力があり、さらに低アクティブ・イネーブル E′ が付いています。E′=0 のとき、S2S1S0 の 2 進値が i なら Y=Di、Y′=Di′ です。例えば S2S1S0=101（i=5）なら Y=D5 で、D5=1 のとき Y=1、Y′=0 になります。E′=1 ではチップが禁止され、アドレスやデータに関係なく Y=0、Y′=1 です。',
        ko: '데이터 선택기는 n비트 주소에 따라 2^n개 데이터 입력 중 하나를 골라 공통 출력으로 보내는 회로입니다. 8선택에는 3비트 주소 S2S1S0(S2가 최상위)와 8개 데이터 입력 D0~D7이 필요합니다. 74HC151에는 정상 출력 Y와 반전 출력 Y′의 상보 출력이 있고, 액티브 로우 인에이블 E′가 더해집니다. E′=0일 때 S2S1S0의 이진값이 i이면 Y=Di, Y′=Di′입니다. 예를 들어 S2S1S0=101(i=5)이면 Y=D5이고, D5=1이면 Y=1, Y′=0입니다. E′=1이면 칩이 비활성되어 주소와 데이터에 관계없이 Y=0, Y′=1입니다.',
      },
    },
    {
      title: {
        zh: '② 逻辑表达式与内部结构：译码器加与-或阵列',
        en: '② Logic expression and internal structure: decoder plus AND–OR array',
        ja: '② 論理式と内部構造：デコーダ＋AND-OR アレイ',
        ko: '② 논리 식과 내부 구조: 디코더 + AND-OR 배열',
      },
      text: {
        zh: '把选择关系写出来，输出就是一组最小项之和：$Y=\\sum_{i=0}^{7}m_iD_i$，展开为 $Y=\\overline{S_2}\\,\\overline{S_1}\\,\\overline{S_0}D_0+\\overline{S_2}\\,\\overline{S_1}S_0D_1+\\cdots+S_2S_1S_0D_7$，其中 $m_i$ 是地址最小项，只在地址等于 i 时等于 1。内部可以用“3 线-8 线译码器 + 8 个与门 + 一个或门”实现，也可以用传输门开关实现：译码器保证 8 个与门中只有一个被打开，被选中的 Di 经或门到达输出，其余 7 路被封锁。因为 Y′ 是 Y 经过内部反相器得到的，所以二者永远互补：正常选择时 $Y^{\\prime}=\\overline{D_i}$，禁止时也满足 Y=0、Y′=1。',
        en: 'Writing out the selection relation gives a sum of minterms: $Y=\\sum_{i=0}^{7}m_iD_i$, expanded as $Y=\\overline{S_2}\\,\\overline{S_1}\\,\\overline{S_0}D_0+\\overline{S_2}\\,\\overline{S_1}S_0D_1+\\cdots+S_2S_1S_0D_7$, where $m_i$ is the address minterm, equal to 1 only when the address is i. Inside, this can be built as a 3-to-8 decoder followed by eight AND gates and one OR gate, or with transmission-gate switches: the decoder opens exactly one AND gate so the selected Di reaches the output through the OR gate while the other seven paths stay blocked. Because Y′ comes from an internal inverter on Y, the two outputs are always complementary: during selection $Y^{\\prime}=\\overline{D_i}$, and when disabled Y=0, Y′=1.',
        ja: '選択関係を式にすると、出力は最小項の和 $Y=\\sum_{i=0}^{7}m_iD_i$ になります。展開すると $Y=\\overline{S_2}\\,\\overline{S_1}\\,\\overline{S_0}D_0+\\overline{S_2}\\,\\overline{S_1}S_0D_1+\\cdots+S_2S_1S_0D_7$ で、$m_i$ はアドレスが i のときだけ 1 になるアドレス最小項です。内部は「3 線-8 線デコーダ＋8 個の AND ゲート＋1 個の OR ゲート」でも、伝送ゲートのスイッチでも実現できます。デコーダが 8 個の AND のうち 1 個だけを開くので、選ばれた Di が OR ゲートを通って出力へ届き、残り 7 本は遮断されます。Y′ は Y を内部インバータで反転したものなので、常に相補です。選択時は $Y^{\\prime}=\\overline{D_i}$、禁止時も Y=0、Y′=1 を満たします。',
        ko: '선택 관계를 식으로 쓰면 출력은 최소항의 합 $Y=\\sum_{i=0}^{7}m_iD_i$입니다. 전개하면 $Y=\\overline{S_2}\\,\\overline{S_1}\\,\\overline{S_0}D_0+\\overline{S_2}\\,\\overline{S_1}S_0D_1+\\cdots+S_2S_1S_0D_7$이고, $m_i$는 주소가 i일 때만 1인 주소 최소항입니다. 내부는 “3선-8선 디코더 + AND 게이트 8개 + OR 게이트 1개”로 만들 수도 있고 전송 게이트 스위치로 만들 수도 있습니다. 디코더가 AND 8개 중 하나만 열어 주므로 선택된 Di가 OR 게이트를 통해 출력에 도달하고 나머지 일곱 경로는 막힙니다. Y′는 Y를 내부 인버터로 뒤집은 것이라 항상 상보입니다. 선택 시에는 $Y^{\\prime}=\\overline{D_i}$이고 비활성 시에도 Y=0, Y′=1을 만족합니다.',
      },
    },
    {
      title: {
        zh: '③ 变量数等于地址数：8 选 1 直接实现三变量函数',
        en: '③ As many variables as address bits: an 8-to-1 realizes any 3-variable function',
        ja: '③ 変数数＝アドレス数：8 択で 3 変数関数を直接実現',
        ko: '③ 변수 수 = 주소 비트 수: 8선택으로 3변수 함수를 바로 구현',
      },
      text: {
        zh: '当变量数正好等于地址位数时，把 A、B、C 分别接到 S2、S1、S0，把函数写成最小项之和 $L=\\sum m_i$，则函数包含的最小项对应的数据端 Di 接 1（VCC），不包含的接 0（GND），使能 E′=0，输出 Y 就是 L，不需要任何附加门电路。例：多数表决函数 $L=AB+AC+BC=m_3+m_5+m_6+m_7$，令 A→S2、B→S1、C→S0，接 D3=D5=D6=D7=1、D0=D1=D2=D4=0。检验：ABC=101（i=5）时 Y=D5=1，ABC=011（i=3）时 Y=D3=1，ABC=001（i=1）时 Y=D1=0，与“两个及以上为 1 才通过”的多数表决一致。',
        en: 'When the number of variables equals the number of address bits, connect A, B, C to S2, S1, S0 and write the function as a sum of minterms $L=\\sum m_i$. Tie Di to 1 (VCC) where the minterm is present and to 0 (GND) where it is absent, set E′=0, and Y is the function with no extra gates at all. Example: the majority function $L=AB+AC+BC=m_3+m_5+m_6+m_7$ uses A→S2, B→S1, C→S0, D3=D5=D6=D7=1, and D0=D1=D2=D4=0. Check: ABC=101 (i=5) gives Y=D5=1; ABC=011 (i=3) gives Y=D3=1; ABC=001 (i=1) gives Y=D1=0 — exactly “pass when at least two inputs are 1.”',
        ja: '変数の数がアドレスビット数と等しいとき、A、B、C を S2、S1、S0 へつなぎ、関数を最小項の和 $L=\\sum m_i$ で書けば、関数に含まれる最小項のデータ端子 Di を 1（VCC）に、含まれないものを 0（GND）にし、E′=0 とするだけで、追加のゲートなしに Y が L になります。例：多数決関数 $L=AB+AC+BC=m_3+m_5+m_6+m_7$ では、A→S2、B→S1、C→S0、D3=D5=D6=D7=1、D0=D1=D2=D4=0 とします。確認：ABC=101（i=5）で Y=D5=1、ABC=011（i=3）で Y=D3=1、ABC=001（i=1）で Y=D1=0 となり、「1 が 2 つ以上なら通過」という多数決と一致します。',
        ko: '변수 수가 주소 비트 수와 같을 때 A, B, C를 S2, S1, S0에 연결하고 함수를 최소항의 합 $L=\\sum m_i$로 쓰면, 함수에 포함된 최소항의 데이터 핀 Di는 1(VCC)에, 포함되지 않은 핀은 0(GND)에 묶고 E′=0으로 두는 것만으로 추가 게이트 없이 출력 Y가 L이 됩니다. 예: 다수결 함수 $L=AB+AC+BC=m_3+m_5+m_6+m_7$에서는 A→S2, B→S1, C→S0, D3=D5=D6=D7=1, D0=D1=D2=D4=0으로 둡니다. 확인: ABC=101(i=5)이면 Y=D5=1, ABC=011(i=3)이면 Y=D3=1, ABC=001(i=1)이면 Y=D1=0으로 “1이 둘 이상일 때 통과”라는 다수결과 일치합니다.',
      },
    },
    {
      title: {
        zh: '④ 变量数多一个：4 选 1，把剩余变量放到数据端',
        en: '④ One extra variable: a 4-to-1 with the leftover variable on the data pins',
        ja: '④ 変数が 1 つ多い場合：4 択で残りの変数をデータ端子へ',
        ko: '④ 변수가 하나 더 많을 때: 4선택의 데이터 핀에 남는 변수를 연결',
      },
      text: {
        zh: '当变量数比地址位数多 1 时，把多出来的变量按需要接到数据端，可以接 0、1、该变量或其反变量。以 4 选 1 实现三变量函数 $L=AB+A^{\\prime}C$ 为例（BC 是冗余共识项，可先消去）：令 S1=A、S0=B，剩下的 C 放到数据端。对 AB 的四种取值分别求 L：AB=00 时 L=C，故 D0=C；AB=01 时 L=C，故 D1=C；AB=10 时 L=0，故 D2=0；AB=11 时 L=1，故 D3=1。通用公式为 $Y=\\overline{S_1}\\,\\overline{S_0}D_0+\\overline{S_1}S_0D_1+S_1\\overline{S_0}D_2+S_1S_0D_3$；若用 74HC151 接成 4 选 1，只需令 S2=0，使用 D0～D3，并把不用的 D4～D7 接 0，使能 E′=0。',
        en: 'When there is one more variable than address bits, put the leftover variable on the data pins as needed: it may be 0, 1, the variable itself, or its complement. Take $L=AB+A^{\\prime}C$ implemented with a 4-to-1 MUX (BC is a redundant consensus term and can be dropped first). Set S1=A, S0=B, and put C on the data inputs. Evaluate L for each AB: AB=00 gives L=C, so D0=C; AB=01 gives L=C, so D1=C; AB=10 gives L=0, so D2=0; AB=11 gives L=1, so D3=1. The general 4-to-1 formula is $Y=\\overline{S_1}\\,\\overline{S_0}D_0+\\overline{S_1}S_0D_1+S_1\\overline{S_0}D_2+S_1S_0D_3$. To use a 74HC151 as a 4-to-1, simply tie S2=0, use D0–D3, tie the unused D4–D7 to 0, and set E′=0.',
        ja: '変数がアドレスビットより 1 つ多いときは、余った変数を必要に応じてデータ端子へつなぎます。0、1、その変数、反転変数のいずれでも構いません。4 択で 3 変数関数 $L=AB+A^{\\prime}C$ を作る例を考えます（BC は冗長なコンセンサス項なので先に消せます）。S1=A、S0=B とし、残った C をデータ端子へ置きます。AB の 4 通りで L を求めると、AB=00 では L=C なので D0=C、AB=01 でも L=C なので D1=C、AB=10 では L=0 なので D2=0、AB=11 では L=1 なので D3=1 です。一般式は $Y=\\overline{S_1}\\,\\overline{S_0}D_0+\\overline{S_1}S_0D_1+S_1\\overline{S_0}D_2+S_1S_0D_3$ です。74HC151 を 4 択として使うには、S2=0、D0〜D3 を使用、未使用の D4〜D7 を 0、E′=0 とします。',
        ko: '변수 수가 주소 비트 수보다 하나 많을 때는 남는 변수를 데이터 핀에 필요에 따라 연결합니다. 0, 1, 그 변수, 반전 변수 어느 것이든 될 수 있습니다. 4선택으로 3변수 함수 $L=AB+A^{\\prime}C$를 만드는 예를 봅시다(BC는 중복 합의항이라 먼저 없앨 수 있습니다). S1=A, S0=B로 두고 남은 C를 데이터 핀에 놓습니다. AB의 네 경우로 L을 구하면 AB=00이면 L=C라 D0=C, AB=01이면 L=C라 D1=C, AB=10이면 L=0이라 D2=0, AB=11이면 L=1이라 D3=1입니다. 일반식은 $Y=\\overline{S_1}\\,\\overline{S_0}D_0+\\overline{S_1}S_0D_1+S_1\\overline{S_0}D_2+S_1S_0D_3$입니다. 74HC151을 4선택으로 쓰려면 S2=0, D0~D3 사용, 쓰지 않는 D4~D7은 0, E′=0으로 두면 됩니다.',
      },
    },
    {
      title: {
        zh: '⑤ 查表与规则判别：数据端的 0、1、变量就是真值表',
        en: '⑤ Lookup and rule checking: 0, 1, and variables on the data pins form a truth table',
        ja: '⑤ 表引きと規則判定：データ端子の 0・1・変数が真理値表になる',
        ko: '⑤ 표 찾기와 규칙 판정: 데이터 핀의 0, 1, 변수가 진리표가 된다',
      },
      text: {
        zh: '同样的“地址选组、数据端放剩余变量”还能做规则查表。例如血型相容判断：输血者编码 X1X0、受血者编码 Y1Y0（O=00、A=01、B=10、AB=11），令 S2S1S0=X1X0Y1，把剩下的 Y0 放到数据端，则 D0=D1=D5=1（接高电平）、D4=D6=0（接地）、D2=D3=D7=Y0，E′=0，输出 Y 就是“相容”信号。这种用固定 0/1 和少量变量搭出真值表的做法，正是 FPGA 中查找表（LUT）的原型：一个 3 输入 LUT 就是 8 个存储位加一个 8 选 1 选择器，把真值表写进存储位就实现了任意三变量函数；数据端接 0/1 就相当于把存储位写死。',
        en: 'The same “address selects the group, leftover variables go on the data pins” idea handles rule lookup. Consider blood-type compatibility: encode the donor as X1X0 and the recipient as Y1Y0 (O=00, A=01, B=10, AB=11). Set S2S1S0=X1X0Y1 and put the remaining Y0 on the data pins; then D0=D1=D5=1 (high), D4=D6=0 (ground), D2=D3=D7=Y0, and E′=0, so output Y is the “compatible” flag. Building a truth table from fixed 0/1 values and a few variables is exactly the prototype of an FPGA look-up table: a 3-input LUT is just eight storage cells plus an 8-to-1 selector, and writing the truth table into the cells realizes any three-variable function. Tying data pins to 0/1 is the hard-wired version of those cells.',
        ja: '「アドレスで組を選び、残りの変数をデータ端子へ置く」という同じ考え方で規則の表引きもできます。例えば血液型の適合判定：献血者を X1X0、受血者を Y1Y0 と符号化し（O=00、A=01、B=10、AB=11）、S2S1S0=X1X0Y1 とします。残った Y0 をデータ端子へ置くと、D0=D1=D5=1（ハイ）、D4=D6=0（GND）、D2=D3=D7=Y0 となり、E′=0 で出力 Y が「適合」信号になります。固定の 0/1 と少数の変数で真理値表を組み立てるこの方法は、そのまま FPGA のルックアップテーブル（LUT）の原型です。3 入力 LUT は 8 ビットの記憶セルと 8 択セレクタにすぎず、真理値表を記憶セルに書き込めば任意の 3 変数関数になります。データ端子を 0/1 に固定するのは、その記憶セルを配線で書き込んだ形です。',
        ko: '“주소로 묶음을 고르고 남는 변수를 데이터 핀에 놓는다”는 같은 아이디어로 규칙 표 찾기도 할 수 있습니다. 예를 들어 혈액형 적합 판정: 공여자를 X1X0, 수혜자를 Y1Y0로 부호화하고(O=00, A=01, B=10, AB=11) S2S1S0=X1X0Y1로 둡니다. 남은 Y0를 데이터 핀에 놓으면 D0=D1=D5=1(하이), D4=D6=0(접지), D2=D3=D7=Y0이 되고 E′=0이면 출력 Y가 “적합” 신호가 됩니다. 고정된 0/1과 소수의 변수로 진리표를 만드는 이 방법은 그대로 FPGA 룩업 테이블(LUT)의 원형입니다. 3입력 LUT는 8비트 저장 셀과 8선택 선택기일 뿐이며, 진리표를 저장 셀에 쓰면 임의의 3변수 함수가 됩니다. 데이터 핀을 0/1에 묶는 것은 그 저장 셀을 배선으로 굳혀 쓴 셈입니다.',
      },
    },
    {
      title: {
        zh: '⑥ 级联扩展、毛刺与系统应用',
        en: '⑥ Cascading, glitches, and where it sits in a system',
        ja: '⑥ カスケード拡張、グリッチ、システムでの使われ方',
        ko: '⑥ 캐스케이드 확장, 글리치, 시스템에서의 역할',
      },
      text: {
        zh: '一路 8 选 1 不够时可以扩展。位扩展（同时传多位）：两片 74HC151 共用 S2S1S0 和 E′，两片的 Y 分别作为 2 位数据的第 0 位和第 1 位，就得到 2 位 8 选 1。字扩展（增加通道数）：用系统最高位地址 S3 控制两片的 E′（S3 直接接一片的 E′，经反相接另一片的 E′），两片仍共用低 3 位 S2S1S0；被禁止的那片 Y 固定为 0，所以两片 Y 用或门合并即得 16 选 1。74HC151 是组合电路，没有输入锁存，地址多位同时翻转时输出可能有短暂毛刺，后接计数器或锁存器时要同步采样；多片共用输出时也要保证任何时候只有一片被使能，避免冲突。',
        en: 'When one 8-to-1 is not enough, expand. For bit expansion (several bits at once), two 74HC151s share S2S1S0 and E′, and their Y outputs become bit 0 and bit 1 of a 2-bit 8-to-1 selector. For word expansion (more channels), let the system’s top address bit S3 control the two E′ pins (S3 directly to one E′, inverted to the other) while both chips share the low three select bits S2S1S0; the disabled chip holds Y=0, so OR-ing the two Y outputs gives a 16-to-1 selector. The 74HC151 is purely combinational with no input latches, so simultaneous address transitions can produce brief output glitches — sample synchronously when feeding counters or latches, and make sure only one chip is enabled at a time when outputs are combined.',
        ja: '8 択 1 個で足りないときは拡張します。ビット拡張（複数ビットを同時に選ぶ）では、2 個の 74HC151 が S2S1S0 と E′ を共有し、それぞれの Y を 2 ビットデータの第 0 位・第 1 位にすれば、2 ビット 8 択になります。ワード拡張（チャネル数を増やす）では、システムの最上位アドレス S3 で 2 個の E′ を制御し（S3 を一方の E′ へ直接、反転して他方の E′ へ）、両チップは下位 3 ビット S2S1S0 を共有します。禁止されたチップの Y は 0 に固定されるので、2 つの Y を OR ゲートでまとめれば 16 択 1 になります。74HC151 は入力ラッチを持たない純粋な組合せ回路なので、複数アドレスが同時に変わると出力に短いグリッチが出ることがあります。カウンタやラッチへ渡すときは同期サンプリングし、出力をまとめるときは常に 1 個だけがイネーブルされるようにしてください。',
        ko: '8선택 하나로 부족하면 확장합니다. 비트 확장(여러 비트를 동시에 선택)에서는 74HC151 두 개가 S2S1S0와 E′를 공유하고 각각의 Y를 2비트 데이터의 0번째, 1번째 비트로 쓰면 2비트 8선택이 됩니다. 워드 확장(채널 수 늘리기)에서는 시스템 최상위 주소 S3로 두 E′를 제어하고(S3를 한쪽 E′에 직접, 반전해 다른 쪽 E′에 연결), 두 칩은 하위 3비트 S2S1S0를 공유합니다. 비활성 칩의 Y는 0으로 고정되므로 두 Y를 OR 게이트로 합치면 16선택 1이 됩니다. 74HC151은 입력 래치가 없는 순수 조합 회로라서 여러 주소가 동시에 바뀌면 출력에 짧은 글리치가 생길 수 있습니다. 카운터나 래치로 보낼 때는 동기적으로 샘플링하고, 출력을 합칠 때는 항상 한 칩만 인에이블되게 하세요.',
      },
    },
  ],
  pins: [
    {
      name: 'S2',
      role: {
        zh: '引脚 9，地址最高位（MSB，权重 4）：与 S1、S0 组成 3 位选择码 i，决定哪一路 Di 接通到 Y。',
        en: 'Pin 9, most significant select bit (weight 4): with S1 and S0 it forms the 3-bit code i that connects the chosen Di to Y.',
        ja: 'ピン 9、選択アドレス最上位ビット（MSB、重み 4）。S1、S0 とともに 3 ビットのコード i を作り、どの Di を Y へつなぐか決めます。',
        ko: '9번 핀, 선택 주소 최상위 비트(MSB, 가중치 4). S1, S0와 함께 3비트 코드 i를 만들어 어느 Di를 Y에 연결할지 정합니다.',
      },
    },
    {
      name: 'S1',
      role: {
        zh: '引脚 10，地址中间位（权重 2）：与 S2、S0 共同确定通道号。',
        en: 'Pin 10, middle select bit (weight 2): with S2 and S0 it sets the channel number.',
        ja: 'ピン 10、選択アドレス中間ビット（重み 2）。S2、S0 とともにチャネル番号を決めます。',
        ko: '10번 핀, 선택 주소 중간 비트(가중치 2). S2, S0와 함께 채널 번호를 정합니다.',
      },
    },
    {
      name: 'S0',
      role: {
        zh: '引脚 11，地址最低位（LSB，权重 1）：通道号 i=4S2+2S1+S0。',
        en: 'Pin 11, least significant select bit (weight 1): the channel number is i=4S2+2S1+S0.',
        ja: 'ピン 11、選択アドレス最下位ビット（LSB、重み 1）。チャネル番号は i=4S2+2S1+S0 です。',
        ko: '11번 핀, 선택 주소 최하위 비트(LSB, 가중치 1). 채널 번호는 i=4S2+2S1+S0입니다.',
      },
    },
    {
      name: 'E′',
      role: {
        zh: '引脚 7，低有效使能：E′=0（接地）时正常选择，Y=Di；E′=1（接高）时禁止，强制 Y=0、Y′=1。',
        en: 'Pin 7, active-low enable: E′=0 (ground) enables selection, Y=Di; E′=1 (high) disables the chip and forces Y=0, Y′=1.',
        ja: 'ピン 7、低アクティブ・イネーブル。E′=0（GND）で通常選択となり Y=Di、E′=1（ハイ）で禁止され Y=0、Y′=1 に固定されます。',
        ko: '7번 핀, 액티브 로우 인에이블. E′=0(GND)이면 정상 선택으로 Y=Di이고, E′=1(하이)이면 비활성되어 Y=0, Y′=1로 고정됩니다.',
      },
    },
    {
      name: 'D0–D7',
      role: {
        zh: '引脚 4、3、2、1、15、14、13、12（依次为 D0～D7），数据输入：被地址选中的一路直通 Y；可接 0、1 或变量，未使用的输入端不能悬空。',
        en: 'Pins 4, 3, 2, 1, 15, 14, 13, 12 (D0–D7 in order), data inputs: the addressed one passes to Y; they may carry 0, 1, or variables, and unused inputs must not float.',
        ja: 'ピン 4、3、2、1、15、14、13、12（順に D0〜D7）、データ入力。アドレスで選ばれた 1 本が Y へ抜けます。0、1、変数のどれでも接続でき、未使用入力は浮かせてはいけません。',
        ko: '4, 3, 2, 1, 15, 14, 13, 12번 핀(D0~D7 순), 데이터 입력. 주소로 선택된 하나가 Y로 빠져나갑니다. 0, 1, 변수 어느 것이든 연결할 수 있으며 쓰지 않는 입력은 떠 있게 두면 안 됩니다.',
      },
    },
    {
      name: 'Y',
      role: {
        zh: '引脚 5，原码输出：正常工作时 Y=Di；禁止时 Y=0。可直接作为逻辑函数输出或数据输出。',
        en: 'Pin 5, true output: Y=Di when enabled; Y=0 when disabled. Use it directly as a logic-function or data output.',
        ja: 'ピン 5、正転出力。イネーブル時は Y=Di、禁止時は Y=0 です。論理関数の出力やデータ出力としてそのまま使えます。',
        ko: '5번 핀, 정상 출력. 인에이블 시 Y=Di이고 비활성 시 Y=0입니다. 논리 함수 출력이나 데이터 출력으로 바로 쓸 수 있습니다.',
      },
    },
    {
      name: 'Y′',
      role: {
        zh: '引脚 6，反码输出：正常工作时 Y′=Di′，始终与 Y 互补；禁止时 Y′=1。需要反相信号时可省去外接反相器。',
        en: 'Pin 6, complementary output: Y′=Di′ when enabled and always the complement of Y; Y′=1 when disabled. It saves an external inverter when you need the inverted signal.',
        ja: 'ピン 6、反転出力。イネーブル時は Y′=Di′ で常に Y と相補、禁止時は Y′=1 です。反転信号が必要なときに外付けインバータを省けます。',
        ko: '6번 핀, 반전 출력. 인에이블 시 Y′=Di′이며 항상 Y와 상보이고, 비활성 시 Y′=1입니다. 반전 신호가 필요할 때 외부 인버터를 아낄 수 있습니다.',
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
      value: { zh: '2～6 V（典型 5 V）；74HCT151 为 4.5～5.5 V', en: '2–6 V (5 V typical); 74HCT151 is 4.5–5.5 V', ja: '2〜6 V（通常 5 V）。74HCT151 は 4.5〜5.5 V', ko: '2~6 V(보통 5 V), 74HCT151은 4.5~5.5 V' },
    },
    {
      label: { zh: '逻辑规模', en: 'Logic size', ja: '論理規模', ko: '논리 규모' },
      value: { zh: '3 位选择 → 8 选 1，互补输出 Y / Y′，1 个低有效使能', en: '3 select bits → 8-to-1, complementary outputs Y / Y′, one active-low enable', ja: '3 ビット選択 → 8 択 1、相補出力 Y / Y′、低アクティブ・イネーブル 1 本', ko: '3비트 선택 → 8선택 1, 상보 출력 Y / Y′, 액티브 로우 인에이블 1개' },
    },
    {
      label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延 tpd', ko: '전파 지연 tpd' },
      value: { zh: '5 V 时约 15～25 ns', en: 'About 15–25 ns at 5 V', ja: '5 V で約 15〜25 ns', ko: '5 V에서 약 15~25 ns' },
    },
    {
      label: { zh: '输出驱动能力', en: 'Output drive', ja: '出力駆動能力', ko: '출력 구동 능력' },
      value: { zh: '±4 mA（5 V，HC 系列）', en: '±4 mA at 5 V (HC family)', ja: '±4 mA（5 V、HC シリーズ）', ko: '±4 mA(5 V, HC 계열)' },
    },
    {
      label: { zh: '输入阈值（CMOS）', en: 'Input thresholds (CMOS)', ja: '入力しきい値（CMOS）', ko: '입력 임계값(CMOS)' },
      value: { zh: 'VIH ≈ 0.7VCC，VIL ≈ 0.3VCC；直接接 5 V TTL 请选 74HCT151', en: 'VIH ≈ 0.7VCC, VIL ≈ 0.3VCC; for direct 5 V TTL drive choose 74HCT151', ja: 'VIH ≈ 0.7VCC、VIL ≈ 0.3VCC。5 V TTL を直接つなぐなら 74HCT151 を選びます', ko: 'VIH ≈ 0.7VCC, VIL ≈ 0.3VCC. 5 V TTL을 직접 연결하려면 74HCT151을 고르세요' },
    },
    {
      label: { zh: '静态电流 ICC', en: 'Quiescent current ICC', ja: '静的電流 ICC', ko: '정적 전류 ICC' },
      value: { zh: '25 °C 时 μA 级（典型 < 10 μA）', en: 'μA-level at 25 °C (typically < 10 μA)', ja: '25 °C で μA 級（典型 < 10 μA）', ko: '25 °C에서 μA 수준(보통 < 10 μA)' },
    },
  ],
  formulas: [
    {
      title: { zh: '8 选 1 输出通式', en: 'General 8-to-1 output equation', ja: '8 択 1 の一般出力式', ko: '8선택 1 일반 출력 식' },
      tex: String.raw`Y=\sum_{i=0}^{7}m_iD_i=\overline{S_2}\,\overline{S_1}\,\overline{S_0}D_0+\overline{S_2}\,\overline{S_1}S_0D_1+\cdots+S_2S_1S_0D_7`,
      note: {
        zh: '前提 E′=0；m_i 是 S2S1S0 的最小项，只有 S2S1S0=i 时 m_i=1。数据端 Di 可以接 0、1 或变量。',
        en: 'Valid with E′=0. Here m_i is the minterm of S2S1S0, equal to 1 only when S2S1S0=i; each Di may be 0, 1, or a variable.',
        ja: 'E′=0 が前提です。m_i は S2S1S0 の最小項で、S2S1S0=i のときだけ 1 になります。各 Di は 0、1、変数のいずれでも構いません。',
        ko: 'E′=0이 전제입니다. m_i는 S2S1S0의 최소항이며 S2S1S0=i일 때만 1입니다. 각 Di는 0, 1, 변수 어느 것이든 될 수 있습니다.',
      },
    },
    {
      title: { zh: '使能控制关系', en: 'Enable behavior', ja: 'イネーブルによる制御', ko: '인에이블 동작' },
      tex: String.raw`E^{\prime}=0:\ Y=\sum m_iD_i,\ Y^{\prime}=\overline{Y};\qquad E^{\prime}=1:\ Y=0,\ Y^{\prime}=1`,
      note: {
        zh: 'E′ 低有效。禁止时不论地址和数据，Y 恒为 0、Y′ 恒为 1；正常时 Y′ 始终是 Y 的反相。',
        en: 'E′ is active low. When disabled, Y=0 and Y′=1 regardless of address and data; when enabled, Y′ is always the inverse of Y.',
        ja: 'E′ は低アクティブです。禁止時はアドレスやデータに関係なく Y=0、Y′=1 で、イネーブル時は Y′ が常に Y の反転です。',
        ko: 'E′는 액티브 로우입니다. 비활성 시 주소와 데이터에 관계없이 Y=0, Y′=1이고, 인에이블 시 Y′는 항상 Y의 반전입니다.',
      },
    },
    {
      title: { zh: '4 选 1 数据选择器方程', en: '4-to-1 multiplexer equation', ja: '4 択 1 マルチプレクサの式', ko: '4선택 1 멀티플렉서 식' },
      tex: String.raw`Y=\overline{S_1}\,\overline{S_0}D_0+\overline{S_1}S_0D_1+S_1\overline{S_0}D_2+S_1S_0D_3`,
      note: {
        zh: 'S1 为高位、S0 为低位。把 74HC151 当 4 选 1 用时取 S2=0、E′=0，只用 D0～D3，D4～D7 接 0。',
        en: 'S1 is the MSB and S0 the LSB. To use a 74HC151 as a 4-to-1, set S2=0 and E′=0, use D0–D3, and tie D4–D7 to 0.',
        ja: 'S1 が上位、S0 が下位です。74HC151 を 4 択として使うときは S2=0、E′=0 とし、D0〜D3 だけを使い、D4〜D7 は 0 にします。',
        ko: 'S1이 상위, S0가 하위입니다. 74HC151을 4선택으로 쓸 때는 S2=0, E′=0으로 두고 D0~D3만 사용하며 D4~D7은 0에 묶습니다.',
      },
    },
    {
      title: { zh: '用 4 选 1 实现 L=AB+A′C', en: 'Implementing L=AB+A′C with a 4-to-1', ja: '4 択で L=AB+A′C を実現', ko: '4선택으로 L=AB+A′C 구현' },
      tex: String.raw`L=AB+A^{\prime}C,\quad S_1=A,\ S_0=B:\quad D_0=C,\ D_1=C,\ D_2=0,\ D_3=1`,
      note: {
        zh: 'AB=00/01 时 L=C，AB=10 时 L=0，AB=11 时 L=1，所以剩余变量 C 可以接在数据端，也可换成 C′ 配上相应的 0/1 接法。',
        en: 'L=C for AB=00 or 01, L=0 for AB=10, L=1 for AB=11, so the leftover variable C rides on the data pins; an equivalent wiring can use C′ with swapped 0/1 values.',
        ja: 'AB=00 と 01 では L=C、AB=10 では L=0、AB=11 では L=1 なので、残りの変数 C をデータ端子へ載せられます。C′ と 0/1 の入れ替えで等価な配線にもできます。',
        ko: 'AB=00과 01에서는 L=C, AB=10에서는 L=0, AB=11에서는 L=1이므로 남는 변수 C를 데이터 핀에 실을 수 있습니다. C′와 0/1을 바꿔 등가로 배선할 수도 있습니다.',
      },
    },
    {
      title: { zh: '用 8 选 1 查表判断血型相容', en: 'Blood-type compatibility lookup with an 8-to-1', ja: '8 択で血液型適合を表引き判定', ko: '8선택으로 혈액형 적합 판정 표 찾기' },
      tex: String.raw`S_2S_1S_0=X_1X_0Y_1,\quad D_0=D_1=D_5=1,\ D_4=D_6=0,\ D_2=D_3=D_7=Y_0`,
      note: {
        zh: 'O=00、A=01、B=10、AB=11；X 为输血者、Y 为受血者，E′=0，Y 输出为“相容”信号。规则：O 可输给任何人，A 只能给 A/AB，B 只能给 B/AB，AB 只能给 AB。',
        en: 'Codes: O=00, A=01, B=10, AB=11; X is the donor, Y the recipient, E′=0, and output Y is the compatibility flag. Rules: O may donate to anyone, A only to A/AB, B only to B/AB, and AB only to AB.',
        ja: '符号は O=00、A=01、B=10、AB=11。X が献血者、Y が受血者で、E′=0、出力 Y が「適合」信号です。規則：O は誰にでも、A は A/AB のみ、B は B/AB のみ、AB は AB のみに輸血できます。',
        ko: '부호는 O=00, A=01, B=10, AB=11입니다. X는 공여자, Y는 수혜자이고 E′=0이며 출력 Y가 “적합” 신호입니다. 규칙: O는 누구에게나, A는 A/AB에만, B는 B/AB에만, AB는 AB에만 수혈할 수 있습니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '多路数据采集与通道切换', en: 'Multi-channel data acquisition and channel switching', ja: '多チャネルデータ収集とチャネル切り替え', ko: '다채널 데이터 수집과 채널 전환' },
      text: {
        zh: '8 个传感器共用一片 ADC 时，把 8 路模拟信号（经缓冲后）接到两片 74HC151 或模拟多路开关，微控制器用 3 根地址线逐路选择，分时送入同一个 ADC 采样，能大幅节省 ADC 和引脚成本。',
        en: 'When eight sensors share one ADC, route the eight (buffered) signals through multiplexers and let the microcontroller step the 3-bit address to send one channel at a time into the same ADC. This saves ADC channels and pins.',
        ja: '8 個のセンサが 1 個の ADC を共有するとき、8 系統の信号（バッファ後）をマルチプレクサへ通し、マイコンが 3 ビットのアドレスを順に切り替えて 1 チャネルずつ同じ ADC へ送ります。ADC のチャネル数とピンを大幅に節約できます。',
        ko: '8개 센서가 ADC 하나를 공유할 때 8채널 신호(버퍼링 후)를 멀티플렉서에 연결하고 마이크로컨트롤러가 3비트 주소를 차례로 바꿔 한 채널씩 같은 ADC로 보내면 ADC 채널과 핀을 크게 절약합니다.',
      },
    },
    {
      title: { zh: '并串转换与波形/序列发生', en: 'Parallel-to-serial conversion and sequence generation', ja: 'パラレル・シリアル変換と波形・系列生成', ko: '병렬-직렬 변환과 파형·시퀀스 생성' },
      text: {
        zh: '把 8 位并行数据接到 D0～D7，用计数器循环驱动 S2S1S0，Y 就按位串行输出，实现并串发送；若数据端接固定 0/1 图案，同一结构还能按时钟节拍产生任意 8 位序列波形或字符点阵的行数据。',
        en: 'Tie an 8-bit word to D0–D7 and let a counter cycle S2S1S0; Y then emits the bits serially for parallel-to-serial transmission. With fixed 0/1 patterns on the data pins, the same structure generates any repeating 8-step waveform or row data for a character display.',
        ja: '8 ビットの並列データを D0〜D7 へつなぎ、カウンタで S2S1S0 を巡回させると、Y からビットが順に出力されパラレル・シリアル変換になります。データ端子に固定の 0/1 パターンを置けば、同じ構成で任意の 8 ステップ周期波形や文字表示の行データを生成できます。',
        ko: '8비트 병렬 데이터를 D0~D7에 연결하고 카운터로 S2S1S0를 순환시키면 Y에서 비트가 차례로 나와 병렬-직렬 변환이 됩니다. 데이터 핀에 고정된 0/1 패턴을 두면 같은 구조로 임의의 8스텝 주기 파형이나 문자 표시용 행 데이터를 만들 수 있습니다.',
      },
    },
    {
      title: { zh: '组合逻辑函数发生器与 LUT', en: 'Combinational function generator and LUT', ja: '組合せ論理関数生成器と LUT', ko: '조합 논리 함수 생성기와 LUT' },
      text: {
        zh: '把 3 个输入变量接到 S2S1S0，按真值表把 D0～D7 接 1 或 0，就得到任意三变量函数；变量更多时把剩余变量接到数据端或级联。这就是 FPGA 查找表（LUT）的基本单元，也常用于快速搭出多数表决、奇偶校验、码制转换等自定义逻辑。',
        en: 'Connect three input variables to S2S1S0 and wire each Di to 1 or 0 according to the truth table, and you have any three-variable function. With more variables, put extras on the data pins or cascade. This is the basic cell of an FPGA look-up table and a quick way to build majority voting, parity, or code-conversion logic.',
        ja: '3 つの入力変数を S2S1S0 へつなぎ、真理値表に従って D0〜D7 を 1 か 0 に配線すれば、任意の 3 変数関数になります。変数が多ければ残りをデータ端子へ載せるかカスケードします。これは FPGA のルックアップテーブル（LUT）の基本セルであり、多数決、パリティ、コード変換などの専用論理を素早く組むのにも使えます。',
        ko: '입력 변수 세 개를 S2S1S0에 연결하고 진리표에 따라 D0~D7을 1이나 0에 배선하면 임의의 3변수 함수가 됩니다. 변수가 더 많으면 나머지를 데이터 핀에 얹거나 캐스케이드합니다. 이는 FPGA 룩업 테이블(LUT)의 기본 셀이며, 다수결, 패리티, 코드 변환 같은 맞춤 논리를 빠르게 만들 때도 쓰입니다.',
      },
    },
    {
      title: { zh: '规则查表与位宽/通道扩展', en: 'Rule lookup and bit/word expansion', ja: '規則の表引きとビット・チャネル拡張', ko: '규칙 표 찾기와 비트·채널 확장' },
      text: {
        zh: '像血型相容、权限判定这类“输入组合 → 是/否”的规则，可以用“部分变量接地址、剩余变量接数据端”的查表法直接实现；需要同时选多位数据时两片共用地址做位扩展，需要更多通道时用高位地址控制 E′ 做字扩展，两片即可组成 16 选 1。',
        en: 'Rules that map input combinations to yes/no, such as blood-type compatibility or permission checks, can be looked up directly by putting some variables on the address pins and the rest on data pins. For multi-bit data, two chips share the address for bit expansion; for more channels, a high address bit steers E′ for word expansion, and two chips form a 16-to-1 selector.',
        ja: '血液型適合や権限判定のように「入力の組み合わせ → 可／不可」を返す規則は、一部の変数をアドレスへ、残りをデータ端子へ置く表引きで直接実現できます。複数ビットを同時に選ぶときは 2 個がアドレスを共有してビット拡張し、チャネルを増やすときは上位アドレスで E′ を制御してワード拡張すれば、2 個で 16 択 1 になります。',
        ko: '혈액형 적합이나 권한 판정처럼 “입력 조합 → 예/아니오”를 내는 규칙은 일부 변수를 주소에, 나머지를 데이터 핀에 놓는 표 찾기로 바로 구현할 수 있습니다. 여러 비트를 동시에 고를 때는 두 칩이 주소를 공유해 비트 확장을 하고, 채널을 늘릴 때는 상위 주소로 E′를 제어해 워드 확장을 하며, 두 칩으로 16선택 1을 만듭니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '忘记把 E′ 接地，或让 E′ 悬空', en: 'Forgetting to ground E′ or leaving it floating', ja: 'E′ を GND にし忘れる／浮かせる', ko: 'E′를 접지하지 않거나 떠 있게 두기' },
      text: {
        zh: 'E′ 是低有效使能：悬空或接高时芯片被禁止，输出永远 Y=0、Y′=1，看起来像“输入全没反应”。正常使用必须把 E′ 接 GND；CMOS 输入悬空还会引入噪声和额外功耗。',
        en: 'E′ is active low: floating or tied high disables the chip, so Y stays 0 and Y′ stays 1 and every input seems dead. Tie E′ to GND for normal use; a floating CMOS input also picks up noise and wastes current.',
        ja: 'E′ は低アクティブ・イネーブルです。浮かせたりハイに固定したりするとチップが禁止され、Y=0、Y′=1 のままになり「入力がまったく効かない」ように見えます。通常は E′ を GND へ。CMOS 入力を浮かせるとノイズや余分な消費電流の原因にもなります。',
        ko: 'E′는 액티브 로우 인에이블입니다. 떠 있거나 하이에 묶이면 칩이 비활성되어 Y=0, Y′=1로 고정되고 입력이 전혀 먹지 않는 것처럼 보입니다. 정상 사용에서는 E′를 GND에 묶으세요. CMOS 입력을 떠 있게 두면 노이즈와 불필요한 전류도 생깁니다.',
      },
    },
    {
      title: { zh: '以为数据端只能接 0 或 1，或把不用的数据端悬空', en: 'Thinking data pins accept only 0/1, or leaving unused data pins open', ja: 'データ端子は 0/1 だけと決めつける／未使用データ端子を浮かせる', ko: '데이터 핀에 0/1만 넣는다고 생각하거나 쓰지 않는 핀을 떠 있게 두기' },
      text: {
        zh: '当变量数多于地址位数时，数据端完全可以接剩余变量 C 或 C′（如 D0=C、D1=C、D2=0、D3=1 实现 L=AB+A′C），这不是“违规接线”而是标准用法。另一方面，即使是 8 选 1 实现三变量函数，未用的 Di 也必须明确接 0，不能悬空。',
        en: 'When there are more variables than address bits, data pins may legally carry the leftover variable C or C′ (D0=C, D1=C, D2=0, D3=1 implements L=AB+A′C); that is standard practice, not a hack. On the other hand, even for a plain 8-to-1 realization, unused Di pins must be tied to 0 rather than left floating.',
        ja: '変数がアドレスビットより多いとき、データ端子には残った変数 C や C′ をそのまま入れて構いません（D0=C、D1=C、D2=0、D3=1 で L=AB+A′C）。これは裏技ではなく標準的な使い方です。逆に、8 択で 3 変数関数を作るときも、使わない Di は必ず 0 に固定し、浮かせてはいけません。',
        ko: '변수 수가 주소 비트 수보다 많을 때 데이터 핀에는 남는 변수 C나 C′를 그대로 넣어도 됩니다(D0=C, D1=C, D2=0, D3=1로 L=AB+A′C 구현). 이것은 편법이 아니라 표준 사용법입니다. 반대로 평범한 8선택으로 3변수 함수를 만들 때도 쓰지 않는 Di는 반드시 0에 묶어야 하며 떠 있게 두면 안 됩니다.',
      },
    },
    {
      title: { zh: '把 S2、S0 接反，或混淆 Y 与 Y′', en: 'Swapping S2 with S0, or confusing Y with Y′', ja: 'S2 と S0 を逆にする／Y と Y′ を混同する', ko: 'S2와 S0를 바꿔 연결하거나 Y와 Y′를 혼동하기' },
      text: {
        zh: 'S2 是最高位（权重 4），S0 是最低位；接反后 Di 的编号整体镜像，按最小项搭出的函数图会错位。Y 与 Y′ 始终互补，若后级需要“选中为 1”的信号却直接取了 Y′，逻辑会整体反相。',
        en: 'S2 is the MSB (weight 4) and S0 the LSB; swapping them mirrors the Di numbering and breaks any minterm-based wiring. Y and Y′ are always complementary, so taking Y′ where the next stage expects an active-high “selected” signal inverts the whole function.',
        ja: 'S2 が最上位（重み 4）、S0 が最下位です。逆にすると Di の番号が全体で鏡像になり、最小項で組んだ配線がずれます。Y と Y′ は常に相補なので、後段が「選択で 1」を期待しているのに Y′ を使うと関数全体が反転します。',
        ko: 'S2는 최상위(가중치 4), S0는 최하위입니다. 바꿔 연결하면 Di 번호가 전체적으로 거울처럼 뒤집혀 최소항으로 짠 배선이 어긋납니다. Y와 Y′는 항상 상보이므로 다음 단이 “선택 시 1”을 기대하는데 Y′를 쓰면 함수 전체가 반전됩니다.',
      },
    },
    {
      title: { zh: '忽略地址跳变时的输出毛刺', en: 'Ignoring output glitches when the address changes', ja: 'アドレス変化時の出力グリッチを無視する', ko: '주소가 바뀔 때 생기는 출력 글리치 무시하기' },
      text: {
        zh: '74HC151 没有输入锁存，当 S2S1S0 有多位同时翻转时，各条路径延迟略有差异，Y 可能瞬间跳到错误的 Di 再回到正确值，产生窄脉冲。把它接到计数器时钟或异步清零端会导致误计数，应同步采样或在地址稳定后再使用。',
        en: 'The 74HC151 has no input latches; when several bits of S2S1S0 change together, slightly different path delays can make Y jump briefly to a wrong Di and produce a narrow pulse. Feeding Y into a counter clock or asynchronous clear can cause false counting, so sample it synchronously or wait for the address to settle.',
        ja: '74HC151 には入力ラッチがありません。S2S1S0 の複数ビットが同時に変わると経路遅延のわずかな差により、Y が一瞬だけ別の Di へ飛んで細いパルスを作ることがあります。Y をカウンタのクロックや非同期クリアへ入れると誤動作の原因になるので、同期サンプリングするかアドレスが安定してから使ってください。',
        ko: '74HC151에는 입력 래치가 없습니다. S2S1S0의 여러 비트가 동시에 바뀌면 경로 지연의 미세한 차이로 Y가 순간적으로 다른 Di로 튀어 좁은 펄스를 만들 수 있습니다. Y를 카운터 클록이나 비동기 클리어에 넣으면 오동작하므로 동기적으로 샘플링하거나 주소가 안정된 뒤 사용하세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '核心式子：E′=0 时 $Y=\\sum m_iD_i$，且 Y′=Y 的反相；E′=1 时 Y=0、Y′=1。E′=0 才能工作，地址 S2 是最高位。',
      '三变量函数用 8 选 1：变量接 S2S1S0，函数包含的 minterm 对应 Di=1（接高），其余 Di=0（接地），不用附加门。',
      '三变量函数用 4 选 1：两个变量接 S1S0，剩余变量可接 0、1、C 或 C′。例 L=AB+A′C：D0=C、D1=C、D2=0、D3=1（S1=A、S0=B）。',
      '扩展：两片共用 S2S1S0 和 E′ 得 2 位 8 选 1；用高位地址 S3 反相控制两片 E′、Y 用或门合并得 16 选 1；血型题 D0=D1=D5=1、D4=D6=0、D2=D3=D7=Y0。',
    ],
    en: [
      'Core relations: with E′=0, $Y=\\sum m_iD_i$ and Y′ is the inverse of Y; with E′=1, Y=0 and Y′=1. E′ must be 0 to work, and S2 is the MSB.',
      'Three variables with an 8-to-1: connect the variables to S2S1S0, tie Di=1 (high) for minterms in the function and Di=0 (ground) for the rest; no extra gates.',
      'Three variables with a 4-to-1: two variables go to S1S0 and the leftover may be 0, 1, C, or C′ on D inputs. For L=AB+A′C: D0=C, D1=C, D2=0, D3=1 with S1=A, S0=B.',
      'Expansion: two chips sharing S2S1S0 and E′ give a 2-bit 8-to-1; using a high address bit S3 to steer the two E′ pins and OR-ing the Y outputs gives a 16-to-1; blood-type example D0=D1=D5=1, D4=D6=0, D2=D3=D7=Y0.',
    ],
    ja: [
      '中心式：E′=0 で $Y=\\sum m_iD_i$、Y′ は Y の反転。E′=1 で Y=0、Y′=1。動作には E′=0 が必要で、S2 が最上位です。',
      '3 変数関数を 8 択で：変数を S2S1S0 へつなぎ、関数に含まれる最小項の Di を 1（ハイ）、それ以外を 0（GND）にすれば追加ゲートは不要です。',
      '3 変数関数を 4 択で：2 変数を S1S0 へ、残りは 0、1、C、C′ のいずれかでデータ端子へ。L=AB+A′C なら D0=C、D1=C、D2=0、D3=1（S1=A、S0=B）。',
      '拡張：2 個が S2S1S0 と E′ を共有すれば 2 ビット 8 択。上位アドレス S3 を反転して 2 個の E′ を制御し、Y を OR でまとめれば 16 択。血液型は D0=D1=D5=1、D4=D6=0、D2=D3=D7=Y0。',
    ],
    ko: [
      '핵심 식: E′=0이면 $Y=\\sum m_iD_i$이고 Y′는 Y의 반전, E′=1이면 Y=0, Y′=1입니다. 동작하려면 E′=0이어야 하며 S2가 최상위입니다.',
      '3변수 함수를 8선택으로: 변수를 S2S1S0에 연결하고 함수에 포함된 최소항의 Di=1(하이), 나머지는 Di=0(접지)로 두면 추가 게이트가 필요 없습니다.',
      '3변수 함수를 4선택으로: 두 변수를 S1S0에, 남는 변수는 0, 1, C, C′ 중 하나로 데이터 핀에 연결합니다. L=AB+A′C이면 D0=C, D1=C, D2=0, D3=1(S1=A, S0=B)입니다.',
      '확장: 두 칩이 S2S1S0와 E′를 공유하면 2비트 8선택이 되고, 상위 주소 S3를 반전해 두 E′를 제어하고 Y를 OR로 합치면 16선택이 됩니다. 혈액형은 D0=D1=D5=1, D4=D6=0, D2=D3=D7=Y0입니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '74HC151 的 E′=0，地址 S2S1S0=101，此时 D5=0、D3=1。输出 Y 和 Y′ 分别是？',
        en: 'A 74HC151 has E′=0 and address S2S1S0=101, with D5=0 and D3=1. What are Y and Y′?',
        ja: '74HC151 で E′=0、アドレス S2S1S0=101、D5=0、D3=1 のとき、Y と Y′ はそれぞれ？',
        ko: '74HC151에서 E′=0, 주소 S2S1S0=101이고 D5=0, D3=1일 때 Y와 Y′는 각각?',
      },
      options: {
        zh: ['Y=1，Y′=0', 'Y=0，Y′=0', 'Y=0，Y′=1', 'Y=1，Y′=1'],
        en: ['Y=1, Y′=0', 'Y=0, Y′=0', 'Y=0, Y′=1', 'Y=1, Y′=1'],
        ja: ['Y=1、Y′=0', 'Y=0、Y′=0', 'Y=0、Y′=1', 'Y=1、Y′=1'],
        ko: ['Y=1, Y′=0', 'Y=0, Y′=0', 'Y=0, Y′=1', 'Y=1, Y′=1'],
      },
      answer: 2,
      explain: {
        zh: '地址 101 对应 i=5，所以选中 D5；D5=0 使 Y=0，而 Y′ 是 Y 的反相，等于 1。D3=1 虽然存在但未被选中，不影响结果；Y 与 Y′ 始终互补，不可能同时为 0 或同时为 1。若 E′=1，输出也会是 Y=0、Y′=1，但本题是由 D5=0 决定的。',
        en: 'Address 101 is i=5, so D5 is selected; D5=0 gives Y=0, and Y′ is the inverse of Y, so Y′=1. D3=1 is present but not selected and has no effect; Y and Y′ are always complementary and can never both be 0 or both be 1. Note that E′=1 would also force Y=0, Y′=1, but here the value comes from D5=0.',
        ja: 'アドレス 101 は i=5 なので D5 が選ばれ、D5=0 より Y=0、その反転で Y′=1 です。D3=1 は存在しますが選ばれていないので影響しません。Y と Y′ は常に相補で、同時に 0 や同時に 1 にはなりません。E′=1 でも Y=0、Y′=1 になりますが、今回は D5=0 によって決まっています。',
        ko: '주소 101은 i=5이므로 D5가 선택되고, D5=0이라 Y=0이며 그 반전인 Y′=1입니다. D3=1은 있지만 선택되지 않아 결과에 영향을 주지 않습니다. Y와 Y′는 항상 상보라서 둘 다 0이거나 둘 다 1일 수 없습니다. E′=1이어도 Y=0, Y′=1이 되지만 여기서는 D5=0 때문에 그렇게 됩니다.',
      },
    },
    {
      question: {
        zh: '用 4 选 1 数据选择器实现 $L=AB+A^{\\prime}C$，令 S1=A、S0=B，剩余变量 C 放在数据端。D0～D3 应如何接？',
        en: 'A 4-to-1 MUX implements $L=AB+A^{\\prime}C$ with S1=A, S0=B and the leftover variable C on the data pins. How should D0–D3 be connected?',
        ja: '4 択 1 マルチプレクサで $L=AB+A^{\\prime}C$ を実現します。S1=A、S0=B とし、残った変数 C をデータ端子へ置きます。D0〜D3 はどう接続しますか？',
        ko: '4선택 1 멀티플렉서로 $L=AB+A^{\\prime}C$를 구현합니다. S1=A, S0=B로 두고 남는 변수 C를 데이터 핀에 놓습니다. D0~D3는 어떻게 연결할까요?',
      },
      options: {
        zh: ['D0=C，D1=C，D2=0，D3=1', 'D0=0，D1=C，D2=C，D3=1', 'D0=C，D1=0，D2=C，D3=1', 'D0=0，D1=C，D2=0，D3=C'],
        en: ['D0=C, D1=C, D2=0, D3=1', 'D0=0, D1=C, D2=C, D3=1', 'D0=C, D1=0, D2=C, D3=1', 'D0=0, D1=C, D2=0, D3=C'],
        ja: ['D0=C、D1=C、D2=0、D3=1', 'D0=0、D1=C、D2=C、D3=1', 'D0=C、D1=0、D2=C、D3=1', 'D0=0、D1=C、D2=0、D3=C'],
        ko: ['D0=C, D1=C, D2=0, D3=1', 'D0=0, D1=C, D2=C, D3=1', 'D0=C, D1=0, D2=C, D3=1', 'D0=0, D1=C, D2=0, D3=C'],
      },
      answer: 0,
      explain: {
        zh: '按 AB 的四种取值代入：AB=00 时 $L=0+A^{\\prime}C=C$，所以 D0=C；AB=01 时 $L=0+A^{\\prime}C=C$，所以 D1=C；AB=10 时 $L=0+0=0$，所以 D2=0；AB=11 时 $L=1+0=1$，所以 D3=1。其他选项在 AB=00 或 AB=10 等位置会得到与 L 相反的值。',
        en: 'Substitute the four AB cases: AB=00 gives $L=0+A^{\\prime}C=C$, so D0=C; AB=01 gives $L=0+A^{\\prime}C=C$, so D1=C; AB=10 gives $L=0+0=0$, so D2=0; AB=11 gives $L=1+0=1$, so D3=1. The other choices disagree with L for cases such as AB=00 or AB=10.',
        ja: 'AB の 4 通りを代入します。AB=00 では $L=0+A^{\\prime}C=C$ なので D0=C、AB=01 でも $L=0+A^{\\prime}C=C$ なので D1=C、AB=10 では $L=0+0=0$ なので D2=0、AB=11 では $L=1+0=1$ なので D3=1 です。ほかの選択肢は AB=00 や AB=10 などで L と食い違います。',
        ko: 'AB의 네 경우를 대입합니다. AB=00이면 $L=0+A^{\\prime}C=C$라 D0=C, AB=01이어도 $L=0+A^{\\prime}C=C$라 D1=C, AB=10이면 $L=0+0=0$이라 D2=0, AB=11이면 $L=1+0=1$이라 D3=1입니다. 다른 선택지는 AB=00이나 AB=10 같은 경우에서 L과 어긋납니다.',
      },
    },
    {
      question: {
        zh: '74HC151 的使能端 E′=1（禁止），此时输出 Y 和 Y′ 是？',
        en: 'The enable of a 74HC151 is E′=1 (disabled). What are outputs Y and Y′?',
        ja: '74HC151 のイネーブル E′=1（禁止）のとき、出力 Y と Y′ は？',
        ko: '74HC151의 인에이블 E′=1(비활성)일 때 출력 Y와 Y′는?',
      },
      options: {
        zh: ['Y 跟随 D0，Y′ 为其反相', 'Y=1，Y′=0', 'Y=0，Y′=0', 'Y=0，Y′=1'],
        en: ['Y follows D0 and Y′ is its inverse', 'Y=1, Y′=0', 'Y=0, Y′=0', 'Y=0, Y′=1'],
        ja: ['Y は D0 に従い、Y′ はその反転', 'Y=1、Y′=0', 'Y=0、Y′=0', 'Y=0、Y′=1'],
        ko: ['Y는 D0를 따르고 Y′는 그 반전', 'Y=1, Y′=0', 'Y=0, Y′=0', 'Y=0, Y′=1'],
      },
      answer: 3,
      explain: {
        zh: 'E′ 为高电平（禁止）时，无论 S2S1S0 和数据端是什么，芯片强制 Y=0、Y′=1，所以选 Y=0、Y′=1。Y 跟随 D0 是 E′=0 且地址 000 时的情况；Y=1、Y′=0 是把两个输出说反；Y=0、Y′=0 违反两者始终互补的关系。',
        en: 'When E′ is high the chip is disabled and forces Y=0, Y′=1 regardless of S2S1S0 and the data inputs, so Y=0, Y′=1 is correct. Y following D0 would require E′=0 with address 000; Y=1, Y′=0 swaps the two outputs; Y=0, Y′=0 violates the fact that the outputs are always complementary.',
        ja: 'E′ がハイで禁止されると、S2S1S0 やデータ入力に関係なく Y=0、Y′=1 に固定されるので、Y=0、Y′=1 が正解です。Y が D0 に従うのは E′=0 でアドレス 000 のとき、Y=1・Y′=0 は 2 出力を逆にしたもの、Y=0・Y′=0 は常に相補という関係に反します。',
        ko: 'E′가 하이이면 칩이 비활성되어 S2S1S0와 데이터 입력에 관계없이 Y=0, Y′=1로 고정되므로 Y=0, Y′=1이 정답입니다. Y가 D0를 따르려면 E′=0이고 주소가 000이어야 하며, Y=1·Y′=0은 두 출력을 바꾼 것이고, Y=0·Y′=0은 항상 상보라는 관계를 어깁니다.',
      },
    },
  ],
  related: ['decoder-74hc138', 'transmission-gate', 'encoder-74ls148', 'memory', 'pld'],
  lab: { engine: 'mux' },
  model3d: { kind: 'dip', label: '74HC151', pins: 16, bodyColor: '#1b1e24', accent: '#d97706' },
  sources: [
    '数字电子技术 · 第4章 组合逻辑电路（4.4.3 数据选择器）',
    '核心讲义 · 数电 三、组合逻辑电路：译码器、数据选择器与加法器（3.3 数据选择器）',
    '核心讲义 · 数电 三、组合逻辑电路（2022～2023 第6A题：74HC151 血型相容判断电路）',
    '核心讲义 · 数电 三、组合逻辑电路（3.6 组合逻辑电路考前 60 秒清单）',
  ],
};

export default doc;
