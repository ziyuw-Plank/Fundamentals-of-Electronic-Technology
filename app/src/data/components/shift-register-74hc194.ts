import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'shift-register-74hc194',
  course: 'digital',
  category: 'sequential',
  chapter: 'digital-6',
  order: 35,
  level: 'core',
  name: {
    zh: '4 位双向通用移位寄存器 74HC194',
    en: '74HC194 4-bit bidirectional universal shift register',
    ja: '74HC194 4ビット双方向ユニバーサルシフトレジスタ',
    ko: '74HC194 4비트 양방향 범용 시프트 레지스터',
  },
  alias: {
    zh: '74HC194 / 74LS194 / 移位寄存器',
    en: '74HC194 / 74LS194 / Shift register',
    ja: '74HC194 / 74LS194 / シフトレジスタ',
    ko: '74HC194 / 74LS194 / 시프트 레지스터',
  },
  symbol: 'shift-register',
  tagline: {
    zh: '四个触发器加一个四选一开关：保持、右移、左移、并行置数，一个时钟上升沿全部搞定。',
    en: 'Four flip-flops and a four-way switch: hold, shift right, shift left, or parallel-load a 4-bit word on one rising clock edge.',
    ja: '4 個のフリップフロップと 4 択スイッチ。保持・右シフト・左シフト・並列ロードを、クロックの立ち上がり 1 回で切り替えます。',
    ko: '플립플롭 4개와 4선택 스위치. 유지, 오른쪽 시프트, 왼쪽 시프트, 병렬 로드를 클록 상승 에지 하나로 모두 처리합니다.',
  },
  analogy: {
    zh: '想象四个排成一排的座位，每个座位前面都站着一位交通指挥员（四选一多路开关）。每个座位的新乘客可以来自自己（保持）、左边邻居（右移）、右边邻居（左移），或者门口同时进来的四个人（并行置数）。S1、S0 就是指挥员手里的四张指令牌，而 CP 的上升沿是“换人”的哨声——哨声没响之前，谁也不能动。',
    en: 'Picture four seats in a row, each with a traffic director (a 4-to-1 multiplexer) standing in front of it. On each whistle, a seat can keep its own occupant (hold), take the person from its left neighbor (shift right), take the person from its right neighbor (shift left), or accept one of four people entering from the door at once (parallel load). The two mode pins S1 and S0 are the director’s instruction cards, and the rising edge of CP is the whistle: nobody moves until it sounds.',
    ja: '4 つの席が横一列に並び、それぞれの前に交通整理係（4 択マルチプレクサ）が立っている様子を思い浮かべてください。ホイッスルが鳴るたびに、席は自分の中身を保つ（保持）、左隣から人を受け取る（右シフト）、右隣から受け取る（左シフト）、または入口から一度に 4 人が入ってくるのを受け入れる（並列ロード）ことができます。モード端子 S1・S0 は係員の指示札、CP の立ち上がりエッジはホイッスルです。鳴るまで誰も動きません。',
    ko: '네 개의 좌석이 한 줄로 놓여 있고, 각 좌석 앞에 교통정리 요원(4선택 멀티플렉서)이 서 있다고 상상해 보세요. 호루라기가 울릴 때마다 좌석은 자기 자리를 유지하거나(유지), 왼쪽 이웃을 받아들이거나(오른쪽 시프트), 오른쪽 이웃을 받아들이거나(왼쪽 시프트), 문으로 한꺼번에 들어오는 네 사람을 받아들일 수 있습니다(병렬 로드). 모드 핀 S1과 S0는 요원의 지시 카드이고, CP의 상승 에지가 호루라기입니다. 호루라기가 울리기 전에는 아무도 움직이지 않습니다.',
  },
  overview: {
    zh: '74HC194 是 4 位双向通用移位寄存器：内部有 4 个共用时钟的 D 触发器，每个触发器的 D 输入前都有一个由 S1、S0 控制的四选一开关，因此只需两个模式端加一个时钟，就能切换保持、右移、左移和并行置数四种模式。它解决的核心问题是“串行位流”与“并行数据”之间的互相转换：单片机串口接收、LED 点阵驱动、I/O 扩展和并串发送都离不开它；把 Q3 接回 DSR，或经反相器接回 DSR，还能构成环形计数器和扭环形计数器。使用上有两个关键提醒：74HC194 的输出没有三态控制，不能直接挂到共享总线上；上电时触发器状态不确定，必须先通过异步清零 MR′（也写作 CLR′）或并行置数赋予确定初态。',
    en: 'The 74HC194 is a 4-bit bidirectional universal shift register. Inside are four D flip-flops sharing one clock, each preceded by a 4-to-1 multiplexer controlled by S1 and S0, so just two mode pins and a clock select hold, shift right, shift left, or parallel load. Its reason to exist is converting between serial bit streams and parallel words: UART/SPI reception, LED matrix driving, I/O expansion, and parallel-to-serial transmission all rely on this idea, and feeding Q3 (or its complement) back to DSR turns it into ring or Johnson counters. Two practical caveats matter: the outputs are always driven and have no tri-state control, so sharing a bus needs external tri-state buffers; and the flip-flops power up in an unknown state, so always initialize with the asynchronous clear MR′ (also written CLR′) or a parallel load.',
    ja: '74HC194 は 4 ビット双方向ユニバーサルシフトレジスタです。内部には 1 つのクロックを共有する 4 個の D フリップフロップがあり、それぞれの D 入力の前に S1・S0 で制御される 4 択マルチプレクサがあります。そのため、モード端子 2 本とクロックだけで保持・右シフト・左シフト・並列ロードを選べます。存在意義は「シリアルビット列」と「パラレルデータ」を相互変換することにあります。UART/SPI の受信、LED マトリクスの駆動、I/O 拡張、パラレル・シリアル変換はすべてこの考え方を使い、Q3（またはその反転）を DSR に戻せばリングカウンタやジョンソンカウンタにもなります。実用上の注意は 2 点です。出力は常にドライブされ三態制御がないので、バス共有には外付けのトライステートバッファが必要です。また電源投入時のフリップフロップ状態は不定なので、非同期クリア MR′（CLR′ とも書きます）か並列ロードで必ず初期状態を決めてください。',
    ko: '74HC194는 4비트 양방향 범용 시프트 레지스터입니다. 내부에는 하나의 클록을 공유하는 D 플립플롭 네 개가 있고, 각각의 D 입력 앞에 S1과 S0로 제어되는 4선택 멀티플렉서가 있습니다. 그래서 모드 핀 두 개와 클록만으로 유지, 오른쪽 시프트, 왼쪽 시프트, 병렬 로드를 고를 수 있습니다. 존재 이유는 직렬 비트 열과 병렬 데이터를 서로 바꾸는 것입니다. UART/SPI 수신, LED 매트릭스 구동, I/O 확장, 병렬-직렬 전송이 모두 이 원리를 쓰며, Q3 또는 그 반전을 DSR로 되돌리면 링 카운터나 존슨 카운터가 됩니다. 실용적인 주의점이 두 가지 있습니다. 출력은 항상 구동되어 3상태 제어가 없으므로 버스를 공유하려면 외부 3상태 버퍼가 필요합니다. 또한 전원을 켰을 때 플립플롭 상태는 정해져 있지 않으므로 비동기 클리어 MR′(CLR′라고도 씀)이나 병렬 로드로 반드시 초기 상태를 정해야 합니다.',
  },
  principle: [
    {
      title: {
        zh: '① 内部结构：每个 D 触发器前都有一个四选一开关',
        en: '① Inside: a 4-to-1 switch in front of every D flip-flop',
        ja: '① 内部構造：各 D フリップフロップの前にある 4 択スイッチ',
        ko: '① 내부 구조: 모든 D 플립플롭 앞의 4선택 스위치',
      },
      text: {
        zh: '四个 D 触发器共用同一个时钟 CP，输出为 Q0～Q3。第 i 级触发器的 D 端并不是直接连到某个输入，而是由 S1、S0 控制的四选一开关在四个来源中选一个：自己的现态 $Q_i^n$（保持）、左边邻位的状态（右移）、右边邻位的状态（左移），或并行数据 $D_i$（置数）。写成次态方程就是 $Q_i^{n+1}=S_1^{\\prime}S_0^{\\prime}Q_i^n+S_1^{\\prime}S_0Q_{i-1}^n+S_1S_0^{\\prime}Q_{i+1}^n+S_1S_0D_i$，边界规定 $Q_{-1}=D_{SR}$、$Q_4=D_{SL}$。这样，一个 4 位寄存器就同时具备了“存”和“搬”两种能力。',
        en: 'All four D flip-flops share one clock CP and drive outputs Q0–Q3. The D input of stage i is not tied to a single source: a 4-to-1 switch controlled by S1 and S0 chooses among its own present state $Q_i^n$ (hold), the state of its left neighbor (shift right), the state of its right neighbor (shift left), or parallel data $D_i$ (load). In next-state form, $Q_i^{n+1}=S_1^{\\prime}S_0^{\\prime}Q_i^n+S_1^{\\prime}S_0Q_{i-1}^n+S_1S_0^{\\prime}Q_{i+1}^n+S_1S_0D_i$, with the boundary values $Q_{-1}=D_{SR}$ and $Q_4=D_{SL}$. That single idea gives one 4-bit register both memory and motion.',
        ja: '4 個の D フリップフロップは 1 つのクロック CP を共有し、出力 Q0〜Q3 を持ちます。第 i 段の D 入力は 1 つの入力に固定されておらず、S1・S0 で制御される 4 択スイッチが、自分の現在状態 $Q_i^n$（保持）、左隣の状態（右シフト）、右隣の状態（左シフト）、並列データ $D_i$（ロード）の中から 1 つを選びます。次状態の式で書くと $Q_i^{n+1}=S_1^{\\prime}S_0^{\\prime}Q_i^n+S_1^{\\prime}S_0Q_{i-1}^n+S_1S_0^{\\prime}Q_{i+1}^n+S_1S_0D_i$ で、境界は $Q_{-1}=D_{SR}$、$Q_4=D_{SL}$ です。この一つの仕組みで、4 ビットレジスタは「記憶」と「移動」の両方を備えます。',
        ko: '네 D 플립플롭은 하나의 클록 CP를 공유하며 출력은 Q0~Q3입니다. i번째 단의 D 입력은 한 곳에 고정되지 않고, S1과 S0로 제어되는 4선택 스위치가 자기 현재 상태 $Q_i^n$(유지), 왼쪽 이웃의 상태(오른쪽 시프트), 오른쪽 이웃의 상태(왼쪽 시프트), 병렬 데이터 $D_i$(로드) 중 하나를 고릅니다. 다음 상태 식으로 쓰면 $Q_i^{n+1}=S_1^{\\prime}S_0^{\\prime}Q_i^n+S_1^{\\prime}S_0Q_{i-1}^n+S_1S_0^{\\prime}Q_{i+1}^n+S_1S_0D_i$이고, 경계는 $Q_{-1}=D_{SR}$, $Q_4=D_{SL}$입니다. 이 하나의 아이디어로 4비트 레지스터는 기억과 이동을 모두 갖추게 됩니다.',
      },
    },
    {
      title: {
        zh: '② 四种模式：S1S0 决定这个时钟沿做什么',
        en: '② Four modes: S1 and S0 decide what the next clock edge does',
        ja: '② 4 つのモード：S1S0 が次のクロックエッジの動作を決める',
        ko: '② 네 가지 모드: S1S0가 다음 클록 에지에서 할 일을 정한다',
      },
      text: {
        zh: '功能表可归纳为：S1S0=00 保持（时钟沿到来也不变）；01 右移，Q0←DSR、Q1←Q0、Q2←Q1、Q3←Q2；10 左移，Q0←Q1、Q1←Q2、Q2←Q3、Q3←DSL；11 并行置数，Q0←D0、Q1←D1、Q2←D2、Q3←D3。上述动作都只在 CP 上升沿发生，且必须满足 MR′=1；异步清零 MR′=0 时不看时钟，Q0～Q3 立即变成 0000。数值例子：先用 S1S0=11 置入 Q0Q1Q2Q3=1001（即 D0=1、D1=0、D2=0、D3=1），再切到 S1S0=01 并令 DSR=0，第一个上升沿后变为 0100，第二个后变为 0010；Q3 端串行送出的序列是 1、0、0、1……。',
        en: 'The function table reduces to four cases: S1S0=00 holds (nothing changes even when CP rises); 01 shifts right, Q0←DSR, Q1←Q0, Q2←Q1, Q3←Q2; 10 shifts left, Q0←Q1, Q1←Q2, Q2←Q3, Q3←DSL; 11 loads in parallel, Q0←D0, Q1←D1, Q2←D2, Q3←D3. Every one of these actions happens only on the rising edge of CP and requires MR′=1; the asynchronous clear MR′=0 ignores the clock and forces Q0–Q3 to 0000 immediately. Worked example: parallel-load Q0Q1Q2Q3=1001 (D0=1, D1=0, D2=0, D3=1) with S1S0=11, then select S1S0=01 with DSR=0. After the first rising edge the word is 0100, after the second it is 0010; the serial stream leaving Q3 is 1, 0, 0, 1, … .',
        ja: '機能表は 4 通りにまとめられます。S1S0=00 は保持（CP が立ち上がっても変化しない）、01 は右シフトで Q0←DSR、Q1←Q0、Q2←Q1、Q3←Q2、10 は左シフトで Q0←Q1、Q1←Q2、Q2←Q3、Q3←DSL、11 は並列ロードで Q0←D0、Q1←D1、Q2←D2、Q3←D3 です。これらの動作はすべて CP の立ち上がりエッジでのみ起こり、MR′=1 が必要です。非同期クリア MR′=0 のときはクロックを無視し、Q0〜Q3 はただちに 0000 になります。数値例：まず S1S0=11 で Q0Q1Q2Q3=1001（D0=1、D1=0、D2=0、D3=1）をロードし、次に S1S0=01、DSR=0 にします。1 回目の立ち上がりで 0100、2 回目で 0010 となり、Q3 からシリアルに出てくる列は 1、0、0、1、… です。',
        ko: '기능표는 네 가지로 정리됩니다. S1S0=00은 유지(CP가 올라가도 변하지 않음), 01은 오른쪽 시프트로 Q0←DSR, Q1←Q0, Q2←Q1, Q3←Q2, 10은 왼쪽 시프트로 Q0←Q1, Q1←Q2, Q2←Q3, Q3←DSL, 11은 병렬 로드로 Q0←D0, Q1←D1, Q2←D2, Q3←D3입니다. 이 모든 동작은 CP 상승 에지에서만 일어나며 MR′=1이어야 합니다. 비동기 클리어 MR′=0일 때는 클록을 무시하고 Q0~Q3가 즉시 0000이 됩니다. 수치 예: 먼저 S1S0=11로 Q0Q1Q2Q3=1001(D0=1, D1=0, D2=0, D3=1)을 로드한 뒤 S1S0=01, DSR=0으로 바꿉니다. 첫 상승 에지 후에는 0100, 두 번째 후에는 0010이 되고, Q3에서 직렬로 나오는 열은 1, 0, 0, 1, … 입니다.',
      },
    },
    {
      title: {
        zh: '③ 串行与并行互换：先来的位走得最远',
        en: '③ Serial–parallel conversion: the first bit in travels the farthest',
        ja: '③ シリアル・パラレル変換：先に入ったビットほど遠くまで進む',
        ko: '③ 직렬-병렬 변환: 먼저 들어온 비트가 가장 멀리 간다',
      },
      text: {
        zh: '串入并出（SIPO）：保持 S1S0=01，把位流 b0、b1、b2、b3 依次在 4 个上升沿送入 DSR，4 个时钟后并行端 Q0Q1Q2Q3 上就是 b3b2b1b0——最早进入的 b0 被推到最右的 Q3，最后进入的 b3 停在 Q0。例如从 0000 开始依次送入 1、0、1、1，状态依次变为 1000 → 0100 → 1010 → 1101，并行读出 1101，也可以继续从 Q3 串行移出。并入串出（PISO）则相反：先在一个时钟内用 S1S0=11 把 4 位数据整体装入，再切到 01（右移）从 Q3 逐位送出，或用 10（左移）从 Q0 送出。单片机串口接收、74HC165 类输入扩展、LED 点阵驱动都靠这种“先排队、再整排读出”的方式节省引脚；把前一片的 Q3 接到后一片的 DSR，就能把右移链路扩展到 8 位、16 位。',
        en: 'Serial in, parallel out (SIPO): hold S1S0=01 and feed bits b0, b1, b2, b3 into DSR on four rising edges. After four clocks the parallel outputs Q0Q1Q2Q3 hold b3b2b1b0 — the earliest bit b0 has been pushed all the way to Q3, while the last bit b3 sits at Q0. Starting from 0000 and feeding 1, 0, 1, 1 gives 1000 → 0100 → 1010 → 1101, so you can read 1101 in parallel or keep shifting it out through Q3. Parallel in, serial out (PISO) runs the other way: load all four bits in one clock with S1S0=11, then switch to 01 (shift right) and emit them one by one from Q3, or use 10 (shift left) and emit from Q0. Microcontroller serial ports, 74HC165-style input expansion, and LED matrix drivers all use this “line up, then read as a row” trick to save pins; connecting one chip’s Q3 to the next chip’s DSR extends the right-shift chain to 8 or 16 bits.',
        ja: 'シリアル入力・パラレル出力（SIPO）：S1S0=01 のまま、ビット列 b0、b1、b2、b3 を 4 回の立ち上がりエッジで DSR に入力します。4 クロック後、並列出力 Q0Q1Q2Q3 には b3b2b1b0 が並びます。最初に入った b0 が一番右の Q3 まで押し出され、最後の b3 が Q0 に残るからです。0000 から 1、0、1、1 の順に入れると 1000 → 0100 → 1010 → 1101 と変化し、並列で 1101 を読むことも、Q3 からさらにシリアルに出すこともできます。パラレル入力・シリアル出力（PISO）は逆方向で、まず S1S0=11 で 1 クロックのうちに 4 ビットをロードし、次に 01（右シフト）にして Q3 から 1 ビットずつ出すか、10（左シフト）にして Q0 から出します。マイコンのシリアルポート、74HC165 のような入力拡張、LED マトリクス駆動は、この「並べてから一列で読む」方法でピンを節約しています。前段の Q3 を次段の DSR につなげば、右シフトの列を 8 ビット、16 ビットへ拡張できます。',
        ko: '직렬 입력·병렬 출력(SIPO): S1S0=01을 유지하고 비트 열 b0, b1, b2, b3를 네 번의 상승 에지에 걸쳐 DSR로 넣습니다. 네 클록 뒤 병렬 출력 Q0Q1Q2Q3에는 b3b2b1b0이 놓입니다. 가장 먼저 들어온 b0가 맨 오른쪽 Q3까지 밀려가고 마지막 b3가 Q0에 남기 때문입니다. 0000에서 시작해 1, 0, 1, 1을 넣으면 1000 → 0100 → 1010 → 1101로 변하므로 1101을 병렬로 읽거나 Q3에서 계속 직렬로 내보낼 수 있습니다. 병렬 입력·직렬 출력(PISO)은 반대 방향입니다. 먼저 S1S0=11로 한 클록에 4비트를 모두 로드한 뒤 01(오른쪽 시프트)로 바꾸어 Q3에서 한 비트씩 내보내거나, 10(왼쪽 시프트)으로 Q0에서 내보냅니다. 마이크로컨트롤러 직렬 포트, 74HC165 같은 입력 확장, LED 매트릭스 구동이 모두 이런 방식으로 핀 수를 줄입니다. 앞 칩의 Q3를 다음 칩의 DSR에 연결하면 오른쪽 시프트 사슬을 8비트, 16비트로 늘릴 수 있습니다.',
      },
    },
    {
      title: {
        zh: '④ 环形与扭环形计数器：把输出接回输入',
        en: '④ Ring and Johnson counters: feed an output back to the input',
        ja: '④ リングカウンタとジョンソンカウンタ：出力を入力へ戻す',
        ko: '④ 링 카운터와 존슨 카운터: 출력을 입력으로 되돌린다',
      },
      text: {
        zh: '环形计数器：在右移模式（S1S0=01）下把 DSR 接到 Q3。若初态置为 1000，状态按 1000→0100→0010→0001→1000 循环，4 位只有 4 个有效状态，输出是依次出现的单脉冲“节拍”，很适合做四相时钟或步进电机相序。问题在于 4 位共有 16 个状态，其余 12 个是无效状态，一旦上电掉进去就会死循环，所以必须用并行置数或清零赋予有效初态，必要时加自启动修正逻辑。扭环形（Johnson）计数器把反相后的 Q3′ 接回 DSR，初态 0000 时状态为 0000→1000→1100→1110→1111→0111→0011→0001→0000，共 2N=8 个有效状态；相邻状态只变一位，译码时不会产生竞争毛刺，而且 4 位可做 8 分频，常用作无毛刺的相位发生器和分频器。',
        en: 'Ring counter: in right-shift mode (S1S0=01), connect DSR to Q3. Starting from 1000, the states cycle 1000→0100→0010→0001→1000. Four bits give only 4 valid states, producing a single pulse that walks around the outputs — ideal for four-phase clocks or stepper-motor phase sequencing. The catch is that 4 bits have 16 codes and the other 12 are unused; if power-up lands in one of them the loop never recovers, so initialize with a parallel load or clear and add self-start logic if needed. A Johnson (twisted-ring) counter feeds the inverted output Q3′ back to DSR instead. Starting from 0000 it visits 0000→1000→1100→1110→1111→0111→0011→0001→0000, giving 2N=8 valid states. Adjacent states differ in only one bit, so decoding is glitch-free, and four bits divide the clock by 8 — a favorite for glitch-free phase generators and dividers.',
        ja: 'リングカウンタ：右シフトモード（S1S0=01）で DSR を Q3 に接続します。初期状態を 1000 にすると、状態は 1000→0100→0010→0001→1000 と巡回します。4 ビットで有効状態は 4 つだけで、出力には 1 つのパルスが順番に現れるため、4 相クロックやステッピングモータの相順序に向いています。注意点は、4 ビットには 16 状態あり残り 12 状態は無効で、電源投入時にそこへ入ると抜け出せなくなることです。並列ロードやクリアで有効な初期状態を与え、必要なら自己起動の補正論理を加えます。ジョンソンカウンタでは、反転出力 Q3′ を DSR に戻します。初期状態 0000 から 0000→1000→1100→1110→1111→0111→0011→0001→0000 と進み、有効状態は 2N=8 個です。隣り合う状態は 1 ビットしか変わらないのでデコードでグリッチが生じにくく、4 ビットで 8 分周にもなります。グリッチのない位相発生器や分周器としてよく使われます。',
        ko: '링 카운터: 오른쪽 시프트 모드(S1S0=01)에서 DSR을 Q3에 연결합니다. 초기 상태를 1000으로 두면 상태는 1000→0100→0010→0001→1000으로 순환합니다. 4비트에서 유효 상태는 4개뿐이며 출력에는 단일 펄스가 차례로 나타나므로 4상 클록이나 스테핑 모터의 상 순서에 알맞습니다. 문제는 4비트에 16개 상태가 있고 나머지 12개는 무효 상태라서, 전원을 켤 때 그곳에 들어가면 빠져나오지 못한다는 점입니다. 병렬 로드나 클리어로 유효한 초기 상태를 넣고, 필요하면 자동 복귀 보정 논리를 추가하세요. 존슨(꼬인 링) 카운터는 반전 출력 Q3′를 DSR로 되돌립니다. 초기 상태 0000에서 0000→1000→1100→1110→1111→0111→0011→0001→0000으로 진행하며 유효 상태는 2N=8개입니다. 이웃한 상태가 1비트만 다르므로 디코딩에서 경쟁 글리치가 생기지 않고, 4비트로 8분주가 됩니다. 글리치 없는 위상 발생기와 분주기로 즐겨 쓰입니다.',
      },
    },
    {
      title: {
        zh: '⑤ 工程细节：异步清零、建立时间、级联与总线',
        en: '⑤ Practical details: async clear, timing, cascading, and buses',
        ja: '⑤ 実務的な注意：非同期クリア、タイミング、カスケード、バス',
        ko: '⑤ 실무적 주의점: 비동기 클리어, 타이밍, 캐스케이드, 버스',
      },
      text: {
        zh: 'MR′ 是异步低有效清零：只要它为 0，不论 CP 和 S1S0 处于什么状态，输出立即清零为 0000，正常工作时必须接高电平并防止毛刺。S1、S0、DSR/DSL 和并行数据 D0～D3 都需要在 CP 上升沿前后的建立/保持时间窗口内保持稳定；因为 S1S0 直接控制触发器前的多路开关，在时钟沿附近切换模式可能使某一位采到错误来源，甚至进入亚稳态。输出在时钟沿后经过传输延迟 tpd 才更新，且没有三态门：若要把 Q0～Q3 挂到共享数据总线上，必须外加 74HC125/244 之类的三态缓冲器。级联时，右移把前片 Q3 接后片 DSR，左移把前片 Q0 接后片 DSL；上电时触发器状态随机，任何依赖初态的计数器或状态机都必须先执行清零或并行置数。',
        en: 'MR′ is an asynchronous active-low clear: whenever it is 0, the outputs become 0000 immediately regardless of CP and S1S0, so tie it high in normal operation and keep it free of glitches. S1, S0, DSR/DSL, and parallel data D0–D3 must remain stable across the setup and hold window around the rising edge of CP; because S1 and S0 steer the multiplexer directly in front of each flip-flop, changing the mode right at the clock edge can make a stage sample the wrong source or even go metastable. Outputs update tpd after the clock edge and have no tri-state gate: to place Q0–Q3 on a shared data bus, add 74HC125/244-type tri-state buffers. For wider words, cascade chips by wiring the upstream Q3 to the downstream DSR for right shifts and Q0 to DSL for left shifts; and because flip-flops power up randomly, any counter or state machine that depends on its starting pattern must begin with a clear or a parallel load.',
        ja: 'MR′ は非同期・低アクティブのクリアです。0 の間は CP や S1S0 の状態に関係なく出力がただちに 0000 になるので、通常動作ではハイに固定し、グリッチが入らないようにします。S1、S0、DSR/DSL、並列データ D0〜D3 は、CP の立ち上がりエッジ前後のセットアップ時間・ホールド時間の窓の中で安定している必要があります。S1S0 は各フリップフロップ直前のマルチプレクサを直接切り替えるため、クロックエッジ付近でモードを変えると誤った入力をサンプリングしたり、メタステーブル状態に入ったりすることがあります。出力はクロックエッジから伝搬遅延 tpd の後に更新され、三態ゲートはありません。Q0〜Q3 を共有データバスに載せるには 74HC125/244 などのトライステートバッファを外付けします。語長を広げるには、右シフトなら前段の Q3 を後段の DSR へ、左シフトなら前段の Q0 を後段の DSL へつなぎます。また電源投入時のフリップフロップ状態はランダムなので、初期状態に依存するカウンタや状態機械は必ずクリアか並列ロードから始めます。',
        ko: 'MR′은 비동기 액티브 로우 클리어입니다. 0인 동안에는 CP와 S1S0 상태와 무관하게 출력이 즉시 0000이 되므로 정상 동작에서는 하이로 묶고 글리치가 들어가지 않게 해야 합니다. S1, S0, DSR/DSL, 병렬 데이터 D0~D3는 CP 상승 에지 앞뒤의 셋업·홀드 시간 창 안에서 안정적이어야 합니다. S1S0는 각 플립플롭 바로 앞의 멀티플렉서를 직접 바꾸므로 클록 에지 근처에서 모드를 바꾸면 잘못된 입력을 샘플링하거나 메타스테이블 상태에 빠질 수 있습니다. 출력은 클록 에지에서 전파 지연 tpd 뒤에 갱신되며 3상태 게이트가 없습니다. Q0~Q3를 공유 데이터 버스에 올리려면 74HC125/244 같은 3상태 버퍼를 외부에 달아야 합니다. 비트 폭을 늘릴 때는 오른쪽 시프트라면 앞 칩 Q3를 뒤 칩 DSR에, 왼쪽 시프트라면 앞 칩 Q0를 뒤 칩 DSL에 연결합니다. 또한 전원을 켰을 때 플립플롭 상태는 무작위이므로 초기 상태에 의존하는 카운터나 상태 기계는 반드시 클리어나 병렬 로드로 시작해야 합니다.',
      },
    },
  ],
  pins: [
    {
      name: 'MR′',
      role: {
        zh: '引脚 1，异步主复位（低有效，数据手册标为 MR′，教材也常写作 CLR′ 或 RD′）：为 0 时不顾时钟和模式，立即把 Q0～Q3 清零为 0000；正常工作时必须接高电平。',
        en: 'Pin 1, asynchronous master reset (active low; labelled MR′ in the datasheet and also written CLR′ or RD′ in textbooks): MR′=0 forces Q0–Q3 to 0000 immediately, ignoring the clock and mode; keep it high for normal operation.',
        ja: 'ピン 1、非同期マスタリセット（低アクティブ。データシート表記は MR′ で、教科書では CLR′ や RD′ とも書きます）。MR′=0 でクロックやモードに関係なく Q0〜Q3 をただちに 0000 にします。通常動作ではハイに保ちます。',
        ko: '1번 핀, 비동기 마스터 리셋(액티브 로우. 데이터시트 표기는 MR′이며 교재에서는 CLR′ 또는 RD′로도 씁니다). MR′=0이면 클록과 모드에 관계없이 Q0~Q3가 즉시 0000이 됩니다. 정상 동작에서는 하이로 유지합니다.',
      },
    },
    {
      name: 'DSR',
      role: {
        zh: '引脚 2，右移串行数据输入：在 S1S0=01 时，上升沿把 DSR 的值移入 Q0，原 Q0→Q1→Q2→Q3 依次后移。',
        en: 'Pin 2, serial data input for right shifts: with S1S0=01, a rising edge moves DSR into Q0 while Q0→Q1→Q2→Q3 each advance one stage.',
        ja: 'ピン 2、右シフト用シリアルデータ入力。S1S0=01 のとき、立ち上がりエッジで DSR の値が Q0 に入り、Q0→Q1→Q2→Q3 へ順に送られます。',
        ko: '2번 핀, 오른쪽 시프트용 직렬 데이터 입력. S1S0=01일 때 상승 에지에서 DSR 값이 Q0로 들어가고 Q0→Q1→Q2→Q3로 차례로 밀립니다.',
      },
    },
    {
      name: 'D0–D3',
      role: {
        zh: '引脚 3～6，并行数据输入：S1S0=11 时在 CP 上升沿同步装入，D0→Q0、D1→Q1、D2→Q2、D3→Q3。',
        en: 'Pins 3–6, parallel data inputs: with S1S0=11 they are loaded synchronously on the rising edge of CP, D0→Q0 through D3→Q3.',
        ja: 'ピン 3〜6、並列データ入力。S1S0=11 のとき CP の立ち上がりで同期ロードされ、D0→Q0、D1→Q1、D2→Q2、D3→Q3 に対応します。',
        ko: '3~6번 핀, 병렬 데이터 입력. S1S0=11일 때 CP 상승 에지에서 동기적으로 로드되며 D0→Q0, D1→Q1, D2→Q2, D3→Q3에 대응합니다.',
      },
    },
    {
      name: 'DSL',
      role: {
        zh: '引脚 7，左移串行数据输入：在 S1S0=10 时，上升沿把 DSL 的值移入 Q3，原 Q3→Q2→Q1→Q0 依次前移。',
        en: 'Pin 7, serial data input for left shifts: with S1S0=10, a rising edge moves DSL into Q3 while Q3→Q2→Q1→Q0 each move one stage.',
        ja: 'ピン 7、左シフト用シリアルデータ入力。S1S0=10 のとき、立ち上がりエッジで DSL の値が Q3 に入り、Q3→Q2→Q1→Q0 へ順に送られます。',
        ko: '7번 핀, 왼쪽 시프트용 직렬 데이터 입력. S1S0=10일 때 상승 에지에서 DSL 값이 Q3로 들어가고 Q3→Q2→Q1→Q0로 차례로 이동합니다.',
      },
    },
    {
      name: 'CP',
      role: {
        zh: '引脚 11，时钟输入：上升沿触发，四个触发器同时更新；下降沿和电平期间不改变状态（MR′ 清零除外）。',
        en: 'Pin 11, clock input: rising-edge triggered; all four flip-flops update together, and nothing changes on the falling edge or while the clock is steady (except an MR′ clear).',
        ja: 'ピン 11、クロック入力。立ち上がりエッジで 4 個のフリップフロップが同時に更新されます。立ち下がりエッジやレベル期間中は状態が変わりません（MR′ によるクリアを除く）。',
        ko: '11번 핀, 클록 입력. 상승 에지에서 네 플립플롭이 동시에 갱신되며, 하강 에지나 레벨이 유지되는 동안에는 상태가 변하지 않습니다(MR′ 클리어 제외).',
      },
    },
    {
      name: 'S1, S0',
      role: {
        zh: '引脚 10、9，模式选择：S1S0=00 保持、01 右移、10 左移、11 并行置数；需在 CP 上升沿前稳定。',
        en: 'Pins 10 and 9, mode select: S1S0=00 hold, 01 shift right, 10 shift left, 11 parallel load; keep them stable before the rising edge of CP.',
        ja: 'ピン 10・9、モード選択。S1S0=00 保持、01 右シフト、10 左シフト、11 並列ロードです。CP の立ち上がり前に安定させます。',
        ko: '10번·9번 핀, 모드 선택. S1S0=00 유지, 01 오른쪽 시프트, 10 왼쪽 시프트, 11 병렬 로드이며 CP 상승 에지 전에 안정되어야 합니다.',
      },
    },
    {
      name: 'Q0–Q3',
      role: {
        zh: '引脚 15、14、13、12，并行输出：始终主动驱动，无三态控制；Q0 为最左端、Q3 为最右端，右移串行输出通常取自 Q3。',
        en: 'Pins 15, 14, 13, 12, parallel outputs: always actively driven with no tri-state control; Q0 is the left end and Q3 the right end, and the right-shift serial output is normally taken from Q3.',
        ja: 'ピン 15、14、13、12、並列出力。常にアクティブに駆動され三態制御はありません。Q0 が左端、Q3 が右端で、右シフトのシリアル出力は通常 Q3 から取り出します。',
        ko: '15, 14, 13, 12번 핀, 병렬 출력. 항상 능동 구동되며 3상태 제어가 없습니다. Q0가 왼쪽 끝, Q3가 오른쪽 끝이고 오른쪽 시프트 직렬 출력은 보통 Q3에서 꺼냅니다.',
      },
    },
    {
      name: 'VCC / GND',
      role: {
        zh: '引脚 16 / 8，电源与地：74HC 系列 VCC 为 2～6 V（常用 5 V），GND 为 0 V；引脚旁应加 0.1 μF 去耦电容。',
        en: 'Pins 16 / 8, supply and ground: 74HC VCC is 2–6 V (5 V typical) and GND is 0 V; place a 0.1 μF decoupling capacitor near the pins.',
        ja: 'ピン 16 / 8、電源とグラウンド。74HC の VCC は 2〜6 V（通常 5 V）、GND は 0 V です。ピンの近くに 0.1 μF のデカップリングコンデンサを置きます。',
        ko: '16 / 8번 핀, 전원과 접지. 74HC의 VCC는 2~6 V(보통 5 V), GND는 0 V입니다. 핀 가까이에 0.1 μF 디커플링 커패시터를 두세요.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '电源电压 VCC', en: 'Supply voltage VCC', ja: '電源電圧 VCC', ko: '전원 전압 VCC' },
      value: { zh: '2～6 V（典型 5 V）；74HCT194 为 4.5～5.5 V', en: '2–6 V (5 V typical); 74HCT194 is 4.5–5.5 V', ja: '2〜6 V（通常 5 V）。74HCT194 は 4.5〜5.5 V', ko: '2~6 V(보통 5 V), 74HCT194는 4.5~5.5 V' },
    },
    {
      label: { zh: '最高时钟频率', en: 'Maximum clock frequency', ja: '最大クロック周波数', ko: '최대 클록 주파수' },
      value: { zh: '数十 MHz 量级（5 V 时约 30 MHz 级）', en: 'Tens of MHz (roughly 30 MHz class at 5 V)', ja: '数十 MHz 程度（5 V で約 30 MHz 級）', ko: '수십 MHz 수준(5 V에서 약 30 MHz급)' },
    },
    {
      label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延 tpd', ko: '전파 지연 tpd' },
      value: { zh: 'CP→Q 约 10～20 ns（5 V）', en: 'CP→Q about 10–20 ns at 5 V', ja: 'CP→Q 約 10〜20 ns（5 V）', ko: 'CP→Q 약 10~20 ns(5 V)' },
    },
    {
      label: { zh: '静态电流 ICC', en: 'Quiescent current ICC', ja: '静的電流 ICC', ko: '정적 전류 ICC' },
      value: { zh: 'CMOS 输入，25 °C 时 μA 级（典型 < 10 μA）', en: 'CMOS inputs; μA-level at 25 °C (typically < 10 μA)', ja: 'CMOS 入力で 25 °C では μA 級（典型 < 10 μA）', ko: 'CMOS 입력으로 25 °C에서 μA 수준(보통 < 10 μA)' },
    },
    {
      label: { zh: '封装与工作温度', en: 'Package and temperature range', ja: 'パッケージと動作温度範囲', ko: '패키지와 동작 온도 범위' },
      value: { zh: 'DIP-16 / SO-16；−40～+85 °C', en: 'DIP-16 / SO-16; −40 to +85 °C', ja: 'DIP-16 / SO-16、−40〜+85 °C', ko: 'DIP-16 / SO-16, −40~+85 °C' },
    },
  ],
  formulas: [
    {
      title: { zh: '通用次态方程（每位一个四选一）', en: 'General next-state equation (one 4-to-1 MUX per bit)', ja: '一般次状態式（各ビットに 4 択スイッチ）', ko: '일반 다음 상태 식(비트마다 4선택 스위치)' },
      tex: String.raw`Q_i^{n+1}=S_1'S_0'Q_i^n+S_1'S_0Q_{i-1}^n+S_1S_0'Q_{i+1}^n+S_1S_0D_i`,
      note: {
        zh: 'i=0,1,2,3；边界 $Q_{-1}=D_{SR}$、$Q_4=D_{SL}$。四项依次对应 S1S0=00 保持、01 右移、10 左移、11 置数（在 CP 上升沿且 MR′=1 时生效）。',
        en: 'For i=0,1,2,3 with boundaries $Q_{-1}=D_{SR}$ and $Q_4=D_{SL}$. The four terms are S1S0=00 hold, 01 shift right, 10 shift left, and 11 load, all applied on the rising edge of CP with MR′=1.',
        ja: 'i=0,1,2,3、境界は $Q_{-1}=D_{SR}$、$Q_4=D_{SL}$。4 項は順に S1S0=00 保持、01 右シフト、10 左シフト、11 ロードで、CP の立ち上がりかつ MR′=1 のときに有効です。',
        ko: 'i=0,1,2,3이며 경계는 $Q_{-1}=D_{SR}$, $Q_4=D_{SL}$입니다. 네 항은 차례로 S1S0=00 유지, 01 오른쪽 시프트, 10 왼쪽 시프트, 11 로드이며 CP 상승 에지이고 MR′=1일 때 적용됩니다.',
      },
    },
    {
      title: { zh: '右移与左移方程', en: 'Right-shift and left-shift equations', ja: '右シフトと左シフトの式', ko: '오른쪽 시프트와 왼쪽 시프트 식' },
      tex: String.raw`\text{Right }(01):\ Q_0^+=D_{SR},\ Q_1^+=Q_0,\ Q_2^+=Q_1,\ Q_3^+=Q_2`,
      note: {
        zh: '右移时数据从 Q0 流向 Q3，Q3 常作串行输出。左移（S1S0=10）则为 $Q_0^+=Q_1,\ Q_1^+=Q_2,\ Q_2^+=Q_3,\ Q_3^+=D_{SL}$。',
        en: 'In a right shift data moves from Q0 toward Q3, so Q3 is the natural serial output. Left shift (S1S0=10) is $Q_0^+=Q_1,\ Q_1^+=Q_2,\ Q_2^+=Q_3,\ Q_3^+=D_{SL}$.',
        ja: '右シフトではデータが Q0 から Q3 へ流れ、Q3 がシリアル出力になります。左シフト（S1S0=10）は $Q_0^+=Q_1,\ Q_1^+=Q_2,\ Q_2^+=Q_3,\ Q_3^+=D_{SL}$ です。',
        ko: '오른쪽 시프트에서는 데이터가 Q0에서 Q3 쪽으로 흐르므로 Q3가 직렬 출력이 됩니다. 왼쪽 시프트(S1S0=10)는 $Q_0^+=Q_1,\ Q_1^+=Q_2,\ Q_2^+=Q_3,\ Q_3^+=D_{SL}$입니다.',
      },
    },
    {
      title: { zh: '串入并出后的位序', en: 'Bit order after serial-in, parallel-out', ja: 'シリアル入力・パラレル出力後のビット順', ko: '직렬 입력·병렬 출력 후 비트 순서' },
      tex: String.raw`b_0,b_1,b_2,b_3\ \xrightarrow{\ 4\ \mathrm{CP}\ }\ (Q_0,Q_1,Q_2,Q_3)=(b_3,b_2,b_1,b_0)`,
      note: {
        zh: '前提：右移模式，初态 0000，b0 最先送入 DSR。最早进入的位走得最远，停在 Q3；最后进入的停在 Q0。',
        en: 'Assumes right-shift mode, initial state 0000, and b0 fed into DSR first. The earliest bit travels farthest and ends at Q3; the last bit ends at Q0.',
        ja: '前提は右シフトモード、初期状態 0000、b0 を最初に DSR へ入力すること。最初のビットが最も遠くの Q3 に、最後のビットが Q0 に残ります。',
        ko: '오른쪽 시프트 모드, 초기 상태 0000, b0를 가장 먼저 DSR에 넣는 경우입니다. 먼저 들어온 비트가 가장 멀리 Q3에, 마지막 비트가 Q0에 남습니다.',
      },
    },
    {
      title: { zh: '环形与扭环形计数器的有效状态数', en: 'Valid state counts for ring and Johnson counters', ja: 'リング／ジョンソンカウンタの有効状態数', ko: '링·존슨 카운터의 유효 상태 수' },
      tex: String.raw`D_{SR}=Q_3:\ N\ \text{states};\qquad D_{SR}=Q_3':\ 2N\ \text{states}`,
      note: {
        zh: 'N 为位数；4 位时环形 4 个状态、扭环形 8 个状态。两者都不会自动进入有效循环，必须先用并行置数或清零设定初态。',
        en: 'N is the number of bits: for N=4 a ring has 4 states and a Johnson counter 8. Neither is self-starting, so set a valid initial state with a parallel load or clear first.',
        ja: 'N はビット数です。N=4 ではリングが 4 状態、ジョンソンが 8 状態になります。どちらも自動では有効ループに入らないので、最初に並列ロードかクリアで有効な初期状態を設定します。',
        ko: 'N은 비트 수입니다. N=4이면 링은 4개, 존슨은 8개 상태입니다. 둘 다 스스로 유효 루프에 들어가지 못하므로 먼저 병렬 로드나 클리어로 유효한 초기 상태를 정해야 합니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '串行→并行接收（SIPO）', en: 'Serial-to-parallel reception (SIPO)', ja: 'シリアル→パラレル受信（SIPO）', ko: '직렬→병렬 수신(SIPO)' },
      text: {
        zh: '在 UART、SPI 等串行通信的接收端，位流一位一位到达；用 74HC194 在 DSR 端移位接收，收满 4 位（或级联收满 8 位）后一次性从 Q0～Q3 读出，供 CPU 并行处理，也常用于把少引脚的 MCU 输入扩展成多路并行输入。',
        en: 'At the receiving end of UART or SPI links, bits arrive one at a time; a 74HC194 shifts them in at DSR and, after four bits (or eight with cascading), presents the whole word on Q0–Q3 for the CPU to read in parallel. The same trick expands a pin-starved microcontroller into many parallel inputs.',
        ja: 'UART や SPI などの受信側ではビットが 1 つずつ届きます。74HC194 の DSR に順にシフトして 4 ビット（カスケードすれば 8 ビット）そろったら、Q0〜Q3 から一度に読み出して CPU に並列で渡します。ピン数の少ないマイコンの入力を多数の並列入力へ拡張するのにも使われます。',
        ko: 'UART나 SPI 같은 직렬 통신의 수신 측에서는 비트가 하나씩 도착합니다. 74HC194의 DSR로 차례로 시프트해 4비트(캐스케이드하면 8비트)가 모이면 Q0~Q3에서 한꺼번에 읽어 CPU가 병렬로 처리하게 합니다. 핀이 부족한 마이크로컨트롤러의 입력을 여러 병렬 입력으로 확장할 때도 씁니다.',
      },
    },
    {
      title: { zh: '并行→串行发送（PISO）', en: 'Parallel-to-serial transmission (PISO)', ja: 'パラレル→シリアル送信（PISO）', ko: '병렬→직렬 송신(PISO)' },
      text: {
        zh: 'CPU 先把一个字节并行置入（S1S0=11），再切到右移模式并连续给 4 个时钟，Q3 就按位串行输出；配合计数器自动切换地址，可以驱动串行 DAC、LED 灯带或把 8 位数据送到只有一根数据线的外设。',
        en: 'The CPU parallel-loads a byte (S1S0=11), switches to right-shift mode, and applies four clocks; Q3 then emits the bits serially. With a counter stepping the clock, this drives serial DACs, LED strips, or any peripheral that accepts data on a single wire.',
        ja: 'CPU はまず 1 バイトを並列ロード（S1S0=11）し、右シフトモードに切り替えて 4 クロック与えると、Q3 からビットが順に出力されます。カウンタでクロックを進めれば、シリアル DAC、LED テープ、1 本のデータ線で受ける周辺機器の駆動に使えます。',
        ko: 'CPU가 먼저 바이트를 병렬 로드(S1S0=11)하고 오른쪽 시프트 모드로 바꾼 뒤 네 번의 클록을 주면 Q3에서 비트가 차례로 나옵니다. 카운터로 클록을 세면서 진행하면 직렬 DAC, LED 스트립, 한 가닥 데이터 선으로 데이터를 받는 주변 장치를 구동할 수 있습니다.',
      },
    },
    {
      title: { zh: '环形/扭环形计数器与多相时钟', en: 'Ring/Johnson counters and multiphase clocks', ja: 'リング／ジョンソンカウンタと多相クロック', ko: '링·존슨 카운터와 다상 클록' },
      text: {
        zh: '把 Q3 接回 DSR 构成 4 位环形计数器，输出依次出现单脉冲，可做四相时钟或步进电机相序；把 Q3′ 接回 DSR 构成 8 状态扭环形计数器，相邻状态只变一位，译码无毛刺，可做 8 分频或无缝的相位切换。',
        en: 'Wiring Q3 back to DSR makes a 4-state ring counter whose outputs pulse in turn, handy for four-phase clocks or stepper-motor phase patterns. Wiring Q3′ back to DSR makes an 8-state Johnson counter whose adjacent states differ by one bit, so decoding is glitch-free for divide-by-8 and phase switching.',
        ja: 'Q3 を DSR に戻すと 4 状態のリングカウンタになり、出力にパルスが順番に現れるので 4 相クロックやステッピングモータの相パターンに使えます。Q3′ を DSR に戻すと 8 状態のジョンソンカウンタになり、隣接状態が 1 ビットしか変わらないため、8 分周や位相切り替えをグリッチなしで行えます。',
        ko: 'Q3를 DSR로 되돌리면 4상태 링 카운터가 되어 출력에 펄스가 차례로 나타나므로 4상 클록이나 스테핑 모터의 상 패턴에 쓸 수 있습니다. Q3′를 DSR로 되돌리면 8상태 존슨 카운터가 되고 이웃 상태가 1비트만 달라서 8분주와 위상 전환을 글리치 없이 할 수 있습니다.',
      },
    },
    {
      title: { zh: '算术移位与简单数据通路', en: 'Arithmetic shifts and simple datapaths', ja: '算術シフトと簡単なデータパス', ko: '산술 시프트와 간단한 데이터 경로' },
      text: {
        zh: '对无符号二进制数，左移一位相当于乘 2，右移一位相当于除以 2；把 DSR（左移时 DSL）接 0 就得到逻辑移位。74HC194 可以充当简易 ALU 或位操作单元的移位级，也可用于串行乘法、CRC 计算和位翻转等场合。',
        en: 'For unsigned binary numbers, a one-bit left shift multiplies by 2 and a one-bit right shift divides by 2; tying DSR (or DSL for left shifts) to 0 gives a logical shift. A 74HC194 can serve as the shifter stage of a small ALU or bit-manipulation unit, and in serial multiplication, CRC calculation, and bit reversal.',
        ja: '符号なし 2 進数では、1 ビット左シフトが 2 倍、1 ビット右シフトが 2 で割った値に当たります。DSR（左シフトなら DSL）を 0 に固定すれば論理シフトになります。74HC194 は簡単な ALU やビット操作ユニットのシフト段として、また逐次乗算、CRC 計算、ビット反転などに使えます。',
        ko: '부호 없는 이진수에서 왼쪽으로 1비트 시프트하면 2배, 오른쪽으로 1비트 시프트하면 2로 나눈 값이 됩니다. DSR(왼쪽 시프트는 DSL)을 0에 묶으면 논리 시프트가 됩니다. 74HC194는 간단한 ALU나 비트 조작 장치의 시프트 단으로 쓰이며, 직렬 곱셈, CRC 계산, 비트 반전 등에도 활용됩니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把异步清零 MR′ 当同步信号或悬空', en: 'Treating MR′ as synchronous or leaving it floating', ja: 'MR′ を同期信号と誤解したり浮かせたりする', ko: 'MR′을 동기 신호로 오해하거나 떠 있게 두기' },
      text: {
        zh: 'MR′ 是异步低有效：只要出现低电平毛刺，输出立刻清零，与时钟无关；正常使用时必须接高电平。悬空还会让 CMOS 输入随机翻转，导致莫名其妙的清零和额外功耗。',
        en: 'MR′ is asynchronous and active low: any low glitch clears the outputs at once, with no clock needed. Tie it high in normal use; a floating input can also drift randomly and cause mystery clears and extra CMOS current.',
        ja: 'MR′ は非同期・低アクティブです。低レベルのグリッチが少しでも入るとクロックに関係なく即座にクリアされます。通常はハイに固定してください。浮かせておくと CMOS 入力が不安定に揺れ、原因不明のクリアや余分な消費電流を招きます。',
        ko: 'MR′은 비동기 액티브 로우입니다. 로우 글리치가 조금이라도 들어오면 클록과 무관하게 즉시 클리어됩니다. 정상 사용에서는 하이로 묶으세요. 입력을 떠 있게 두면 CMOS 입력이 무작위로 흔들려 원인 모를 클리어와 불필요한 전류가 생깁니다.',
      },
    },
    {
      title: { zh: '把右移和左移的方向、Q 编号记反', en: 'Mixing up shift direction and Q numbering', ja: 'シフト方向と Q の番号を取り違える', ko: '시프트 방향과 Q 번호를 바꿔 외우기' },
      text: {
        zh: '本芯片约定 S1S0=01 是右移（DSR→Q0→Q1→Q2→Q3），S1S0=10 是左移（DSL→Q3→Q2→Q1→Q0）。画波形时先标清哪个是 Q0、哪个是 Q3，并记住右移串出通常取 Q3、左移串出取 Q0。',
        en: 'This chip defines S1S0=01 as shift right (DSR→Q0→Q1→Q2→Q3) and S1S0=10 as shift left (DSL→Q3→Q2→Q1→Q0). Before drawing waveforms, label Q0 and Q3 clearly and remember that right-shift serial output normally leaves from Q3 while left-shift output leaves from Q0.',
        ja: 'この IC では S1S0=01 が右シフト（DSR→Q0→Q1→Q2→Q3）、S1S0=10 が左シフト（DSL→Q3→Q2→Q1→Q0）です。波形を描く前に Q0 と Q3 の向きをはっきり書き、右シフトのシリアル出力は Q3、左シフトは Q0 から取ることを覚えておきましょう。',
        ko: '이 칩은 S1S0=01이 오른쪽 시프트(DSR→Q0→Q1→Q2→Q3), S1S0=10이 왼쪽 시프트(DSL→Q3→Q2→Q1→Q0)입니다. 파형을 그리기 전에 Q0와 Q3 방향을 분명히 표시하고, 오른쪽 시프트 직렬 출력은 보통 Q3에서, 왼쪽 시프트 출력은 Q0에서 나온다는 점을 기억하세요.',
      },
    },
    {
      title: { zh: '以为环形/扭环形计数器能自启动', en: 'Assuming ring and Johnson counters self-start', ja: 'リング／ジョンソンカウンタが自己起動すると考える', ko: '링·존슨 카운터가 스스로 시작한다고 생각하기' },
      text: {
        zh: '4 位环形计数器只用了 16 个状态中的 4 个，扭环形只用了 8 个；上电落在无效状态时不会自动回到循环。必须先并行置入有效初态（如 1000 或 0000），需要时还要设计自启动修正门。',
        en: 'A 4-bit ring counter uses only 4 of the 16 codes and a Johnson counter only 8; if power-up lands in an unused state, the loop never recovers. Always initialize with a valid pattern (for example 1000 or 0000) via parallel load, and add self-start correction gates when the specification demands it.',
        ja: '4 ビットのリングカウンタは 16 状態のうち 4 つ、ジョンソンカウンタは 8 つしか使いません。電源投入時に無効状態へ入ると、自然には循環へ戻れません。並列ロードで有効な初期状態（例：1000 や 0000）を必ず与え、仕様で求められる場合は自己起動用の補正ゲートを追加します。',
        ko: '4비트 링 카운터는 16개 코드 중 4개만, 존슨 카운터는 8개만 사용합니다. 전원을 켤 때 무효 상태에 들어가면 저절로 순환으로 돌아오지 못합니다. 병렬 로드로 유효한 초기 상태(예: 1000 또는 0000)를 반드시 넣고, 규격이 요구하면 자동 복귀 보정 게이트를 추가하세요.',
      },
    },
    {
      title: { zh: '把输出直接并到共享总线上', en: 'Wiring the outputs straight onto a shared bus', ja: '出力をそのまま共有バスにつなぐ', ko: '출력을 공유 버스에 바로 연결하기' },
      text: {
        zh: '74HC194 没有三态输出，Q0～Q3 始终在驱动；若与其它芯片输出直接相连，一旦两边电平不同就会形成大电流冲突，既读错数据又可能损坏芯片。需要总线复用时，请加 74HC125/244 三态缓冲器或外接多路选择器。',
        en: 'The 74HC194 has no tri-state outputs: Q0–Q3 are always driven. Tying them directly to another chip’s outputs causes bus contention whenever the two disagree, corrupting data and possibly damaging the parts. For bus sharing, add 74HC125/244 tri-state buffers or an external multiplexer.',
        ja: '74HC194 には三態出力がなく、Q0〜Q3 は常に駆動されています。ほかの IC の出力と直接つなぐと、レベルが食い違った瞬間に大電流の衝突（バスコンテンション）が起こり、データが壊れるだけでなく素子を傷めるおそれがあります。バスを共有するときは 74HC125/244 などのトライステートバッファか外付けマルチプレクサを入れてください。',
        ko: '74HC194에는 3상태 출력이 없어 Q0~Q3가 항상 구동됩니다. 다른 칩의 출력과 직접 연결하면 레벨이 어긋나는 순간 큰 전류 충돌(버스 경합)이 생겨 데이터가 깨지고 부품이 손상될 수 있습니다. 버스를 공유하려면 74HC125/244 같은 3상태 버퍼나 외부 멀티플렉서를 넣으세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '功能表必背：S1S0=00 保持、01 右移（DSR→Q0→Q1→Q2→Q3）、10 左移（DSL→Q3→Q2→Q1→Q0）、11 并行置数；MR′ 异步低有效清零。',
      '画波形三句话：只在 CP 上升沿采样；沿前瞬间的 S1、S0、DSR/DSL、D 决定次态；MR′=0 时立刻清零，不必等时钟。',
      'N 位环形计数器有 N 个有效状态，扭环形（Q3′ 反馈）有 2N 个；4 位分别是 4 和 8，且都要先置入有效初态，否则可能锁死。',
      '74HC194 没有三态输出；级联右移接 Q3→DSR、左移接 Q0→DSL；上共享总线要加三态缓冲器。',
    ],
    en: [
      'Memorize the mode table: S1S0=00 hold, 01 shift right (DSR→Q0→Q1→Q2→Q3), 10 shift left (DSL→Q3→Q2→Q1→Q0), 11 parallel load; MR′ clears asynchronously and is active low.',
      'Waveform rules: sample only on the rising edge of CP; the values of S1, S0, DSR/DSL, and D just before the edge decide the next state; MR′=0 clears immediately without waiting for a clock.',
      'An N-bit ring counter has N valid states; a Johnson counter (Q3′ feedback) has 2N. For N=4 that is 4 and 8, and both need a valid initial pattern or they can lock up.',
      'The 74HC194 has no tri-state outputs; cascade right shifts Q3→DSR and left shifts Q0→DSL; add tri-state buffers before sharing a bus.',
    ],
    ja: [
      '機能表は暗記：S1S0=00 保持、01 右シフト（DSR→Q0→Q1→Q2→Q3）、10 左シフト（DSL→Q3→Q2→Q1→Q0）、11 並列ロード。MR′ は非同期・低アクティブのクリア。',
      '波形の 3 か条：サンプリングは CP の立ち上がりエッジだけ。エッジ直前の S1、S0、DSR/DSL、D が次状態を決める。MR′=0 ならクロックを待たず即クリア。',
      'N ビットのリングカウンタは N 状態、ジョンソンカウンタ（Q3′ 帰還）は 2N 状態。4 ビットなら 4 と 8 で、どちらも有効な初期状態を与えないとロックすることがあります。',
      '74HC194 に三態出力はない。カスケードは右シフトが Q3→DSR、左シフトが Q0→DSL。バス共有にはトライステートバッファを付ける。',
    ],
    ko: [
      '기능표 암기: S1S0=00 유지, 01 오른쪽 시프트(DSR→Q0→Q1→Q2→Q3), 10 왼쪽 시프트(DSL→Q3→Q2→Q1→Q0), 11 병렬 로드. MR′은 비동기 액티브 로우 클리어입니다.',
      '파형 3원칙: CP 상승 에지에서만 샘플링하고, 에지 직전의 S1, S0, DSR/DSL, D가 다음 상태를 정하며, MR′=0이면 클록을 기다리지 않고 즉시 클리어됩니다.',
      'N비트 링 카운터는 N개, 존슨 카운터(Q3′ 궤환)는 2N개 유효 상태를 가집니다. 4비트면 4개와 8개이며, 둘 다 유효한 초기 상태를 넣지 않으면 고착될 수 있습니다.',
      '74HC194에는 3상태 출력이 없습니다. 캐스케이드는 오른쪽 시프트 Q3→DSR, 왼쪽 시프트 Q0→DSL이며, 버스 공유 전에 3상태 버퍼를 추가하세요.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '74HC194 已置入 Q0Q1Q2Q3=1001，现令 S1S0=01、DSR=0、MR′=1。经过一个 CP 上升沿后，Q0Q1Q2Q3 变为？',
        en: 'A 74HC194 holds Q0Q1Q2Q3=1001. With S1S0=01, DSR=0, and MR′=1, what is Q0Q1Q2Q3 after one rising edge of CP?',
        ja: '74HC194 に Q0Q1Q2Q3=1001 が入っています。S1S0=01、DSR=0、MR′=1 として、CP の立ち上がりエッジ 1 回後の Q0Q1Q2Q3 は？',
        ko: '74HC194에 Q0Q1Q2Q3=1001이 들어 있습니다. S1S0=01, DSR=0, MR′=1일 때 CP 상승 에지 한 번 뒤의 Q0Q1Q2Q3는?',
      },
      options: {
        zh: ['0100', '0010', '1001', '1100'],
        en: ['0100', '0010', '1001', '1100'],
        ja: ['0100', '0010', '1001', '1100'],
        ko: ['0100', '0010', '1001', '1100'],
      },
      answer: 0,
      explain: {
        zh: 'S1S0=01 是右移：Q0←DSR=0，Q1←Q0=1，Q2←Q1=0，Q3←Q2=0，所以得到 0100。0010 是把左移（S1S0=10）且 DSL=0 的结果；1001 是保持（S1S0=00）；1100 则要求 DSR=1。',
        en: 'S1S0=01 is shift right: Q0←DSR=0, Q1←Q0=1, Q2←Q1=0, Q3←Q2=0, giving 0100. 0010 would result from shifting left (S1S0=10) with DSL=0; 1001 is the hold mode (S1S0=00); 1100 would require DSR=1.',
        ja: 'S1S0=01 は右シフトなので、Q0←DSR=0、Q1←Q0=1、Q2←Q1=0、Q3←Q2=0 となり 0100 です。0010 は左シフト（S1S0=10）で DSL=0 の結果、1001 は保持（S1S0=00）、1100 は DSR=1 のときです。',
        ko: 'S1S0=01은 오른쪽 시프트이므로 Q0←DSR=0, Q1←Q0=1, Q2←Q1=0, Q3←Q2=0이 되어 0100입니다. 0010은 왼쪽 시프트(S1S0=10)에 DSL=0을 넣은 결과이고, 1001은 유지(S1S0=00), 1100은 DSR=1이어야 나옵니다.',
      },
    },
    {
      question: {
        zh: '用一片 74HC194 构成 4 位扭环形（Johnson）计数器（Q3′ 接回 DSR，右移模式），它有多少个有效状态？',
        en: 'A 4-bit Johnson (twisted-ring) counter is built from one 74HC194 by feeding Q3′ back to DSR in right-shift mode. How many valid states does it have?',
        ja: '74HC194 1 個で 4 ビットのジョンソンカウンタを作ります（右シフトモードで Q3′ を DSR に戻す）。有効状態はいくつですか？',
        ko: '74HC194 하나로 4비트 존슨(꼬인 링) 카운터를 만듭니다(오른쪽 시프트 모드에서 Q3′를 DSR로 궤환). 유효 상태는 모두 몇 개일까요?',
      },
      options: {
        zh: ['4 个', '15 个', '8 个', '16 个'],
        en: ['4', '15', '8', '16'],
        ja: ['4 個', '15 個', '8 個', '16 個'],
        ko: ['4개', '15개', '8개', '16개'],
      },
      answer: 2,
      explain: {
        zh: 'N 位扭环形计数器有 2N 个有效状态，N=4 时为 8 个（0000→1000→1100→…→0001→0000）。4 个是普通环形计数器的状态数；16 是 4 位全部编码，但扭环形只用其中 8 个；15 是把 16 减 1 的干扰项。',
        en: 'An N-bit Johnson counter has 2N valid states, so for N=4 there are 8 (0000→1000→1100→…→0001→0000). Four is the count for a plain ring counter; 16 is the total number of 4-bit codes, of which the Johnson loop uses only 8; 15 is a 16−1 distractor.',
        ja: 'N ビットのジョンソンカウンタは 2N 状態なので、N=4 では 8 状態です（0000→1000→1100→…→0001→0000）。4 は通常のリングカウンタの状態数、16 は 4 ビットの全符号数でジョンソンループはその半分の 8 しか使いません。15 は 16−1 の引っかけです。',
        ko: 'N비트 존슨 카운터는 2N개 유효 상태를 가지므로 N=4이면 8개입니다(0000→1000→1100→…→0001→0000). 4개는 일반 링 카운터의 상태 수이고, 16개는 4비트 전체 코드 수이지만 존슨 루프는 그중 8개만 씁니다. 15개는 16−1로 만든 함정입니다.',
      },
    },
    {
      question: {
        zh: '74HC194 的 MR′ 端在时钟停止时被拉低为 0，输出 Q0～Q3 会发生什么？',
        en: 'The MR′ pin of a 74HC194 is pulled low while the clock is stopped. What happens to outputs Q0–Q3?',
        ja: 'クロックが止まっているときに 74HC194 の MR′ を 0 に引くと、出力 Q0〜Q3 はどうなりますか？',
        ko: '클록이 멈춘 상태에서 74HC194의 MR′를 0으로 내리면 출력 Q0~Q3는 어떻게 될까요?',
      },
      options: {
        zh: ['等到下一个 CP 上升沿才清零为 0000', '在 CP 上升沿把 D0～D3 置入', '输出立即变为高阻态', '不依赖时钟，立即清零为 0000'],
        en: ['Waits for the next rising edge of CP, then clears to 0000', 'Loads D0–D3 on the next rising edge of CP', 'Outputs immediately become high impedance', 'Clears to 0000 immediately, independent of the clock'],
        ja: ['次の CP 立ち上がりエッジを待って 0000 にクリアされる', '次の CP 立ち上がりで D0〜D3 をロードする', '出力がただちにハイインピーダンスになる', 'クロックに関係なく、ただちに 0000 にクリアされる'],
        ko: ['다음 CP 상승 에지를 기다렸다가 0000으로 클리어된다', '다음 CP 상승 에지에서 D0~D3를 로드한다', '출력이 즉시 고임피던스가 된다', '클록과 무관하게 즉시 0000으로 클리어된다'],
      },
      answer: 3,
      explain: {
        zh: 'MR′ 是异步清零，低电平有效，所以不需要时钟沿，输出立即变为 0000。等下一个时钟沿是同步清零的特征；置入 D0～D3 是 S1S0=11 的同步并行置数；74HC194 根本没有三态输出，不会出现高阻态。',
        en: 'MR′ is an asynchronous active-low clear, so it needs no clock edge and forces 0000 at once. Waiting for the next edge describes a synchronous clear; loading D0–D3 is the synchronous parallel load (S1S0=11); and the 74HC194 has no tri-state outputs at all, so high impedance is impossible.',
        ja: 'MR′ は非同期・低アクティブのクリアなので、クロックエッジを待たずにただちに 0000 になります。次のエッジを待つのは同期クリアの説明であり、D0〜D3 をロードするのは S1S0=11 の同期並列ロードです。74HC194 には三態出力がないのでハイインピーダンスにはなりません。',
        ko: 'MR′은 비동기 액티브 로우 클리어라서 클록 에지를 기다리지 않고 즉시 0000이 됩니다. 다음 에지를 기다린다는 것은 동기 클리어 설명이고, D0~D3를 로드하는 것은 S1S0=11의 동기 병렬 로드입니다. 74HC194에는 3상태 출력이 없으므로 고임피던스가 될 수 없습니다.',
      },
    },
  ],
  related: ['d-flipflop', 'counter-74ls160', 'mux-74hc151', 'tri-state-buffer', 'memory'],
  lab: { engine: 'shift-register' },
  model3d: { kind: 'dip', label: '74HC194', pins: 16, bodyColor: '#1b1e24', accent: '#3d5bd9' },
  sources: [
    '数字电子技术 · 第6章 时序逻辑电路（6.5.1 寄存器和移位寄存器）',
    '数字电子技术 · 第6章 时序逻辑电路（6.5 若干典型的时序逻辑集成电路）',
    '核心讲义 · 数电 四、锁存器、触发器与时序逻辑电路（寄存器与移位寄存器）',
    '数字电子技术 · 第5章 锁存器和触发器（D 触发器与边沿触发）',
  ],
};

export default doc;
