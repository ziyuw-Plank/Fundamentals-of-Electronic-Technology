import type { ComponentDoc } from '../../types';

const bjt: ComponentDoc = {
  id: 'bjt',
  course: 'analog',
  category: 'transistor',
  chapter: 'analog-5',
  order: 9,
  level: 'core',
  name: { zh: '双极结型三极管（BJT）', en: 'Bipolar Junction Transistor (BJT)', ja: 'バイポーラ接合トランジスタ（BJT）', ko: '바이폴라 접합 트랜지스터(BJT)' },
  alias: { zh: '三极管 / BJT / 双极型晶体管', en: 'BJT / Bipolar transistor / NPN & PNP', ja: 'バイポーラトランジスタ / NPN・PNP トランジスタ', ko: 'BJT / 바이폴라 트랜지스터 / NPN·PNP 트랜지스터' },
  symbol: 'bjt',
  tagline: {
    zh: '一枚用小基极电流控制大集电极电流的电流型“阀门”，放大与开关电路的老牌主力。',
    en: 'A current-controlled valve: a tiny base current commands a much larger collector current, the classic workhorse of amplifiers and switches.',
    ja: '小さなベース電流で大きなコレクタ電流を制御する電流制御型の「バルブ」。増幅回路とスイッチ回路の定番主力素子です。',
    ko: '작은 베이스 전류로 큰 컬렉터 전류를 제어하는 전류 제어형 ‘밸브’. 증폭 회로와 스위치 회로의 대표 주력 소자입니다.',
  },
  analogy: {
    zh: '把集电极—发射极之间的主水流想成一条粗水管，基极电流就像一股很小的“先导水流”：先导水流稍微开大一点，主阀门就被带着开得更大，主水流成百倍地增加。这就是“用小电流控制大电流”的放大与开关本质。但先导水流与主水流并非固定比例：温度、器件批次和管子是否进入饱和都会改变这个比例，所以电路设计不能把 β 当成精确常数。',
    en: 'Picture the collector–emitter path as a wide water main and the base current as a small pilot stream. Open the pilot a little more and it pushes the main valve wider, letting hundreds of times as much water through. That is the essence of using a small current to control a large one, in both amplification and switching. The ratio is not fixed, however: temperature, part-to-part spread, and whether the transistor has entered saturation all change it, so a good design never treats β as a precise constant.',
    ja: 'コレクタ—エミッタ間の主電流を太い水道管、ベース電流を小さな「パイロット水流」だと考えてください。パイロットを少し増やすと主バルブがさらに開き、主水流が何百倍にもなります。これが「小さな電流で大きな電流を制御する」増幅とスイッチの本質です。ただし両者の比は一定ではなく、温度や部品のばらつき、飽和領域に入ったかどうかで変わります。だから良い設計では β を正確な定数として扱いません。',
    ko: '컬렉터-에미터 사이의 주 전류를 굵은 수도관, 베이스 전류를 작은 ‘파일럿 물줄기’라고 생각해 보세요. 파일럿을 조금 더 열면 메인 밸브가 따라 더 열려 주 물줄기가 수백 배로 커집니다. 이것이 작은 전류로 큰 전류를 제어하는 증폭과 스위치의 본질입니다. 다만 두 흐름의 비율은 일정하지 않습니다. 온도, 부품 편차, 포화 영역 진입 여부에 따라 달라지므로 좋은 설계는 β를 정확한 상수로 취급하지 않습니다.',
  },
  overview: {
    zh: '双极结型三极管（BJT）是由两个背靠背 PN 结组成的三端电流控制器件，有 NPN 与 PNP 两种极性，引脚为基极 B、集电极 C、发射极 E。它存在的意义在于“以小控大”：放大区里基极电流 $I_B$ 的微小变化能控制大得多的集电极电流 $I_C=\\beta I_B$，同时集电极电压摆幅可以远大于基极信号，因此同一只管子既能做电压/电流放大，也能做开关。它广泛用于音频前置与功率放大、传感器模拟前端、线性稳压与电流镜、继电器/LED/电机驱动，以及经典 74 系列 TTL 逻辑门的输入级。关键注意点：β 随温度升高而增大、随集电极电流和工作点变化，同一型号不同管子可相差数倍；而且 $I_C=\\beta I_B$ 只在放大区成立，进入饱和区后 $I_C$ 由外电路决定，绝不能用它硬算。',
    en: 'A bipolar junction transistor (BJT) is a three-terminal current-controlled device built from two back-to-back PN junctions. It comes in NPN and PNP polarities with terminals base B, collector C, and emitter E. Its reason to exist is controlling a large current with a small one: in the forward-active region a tiny change in base current $I_B$ steers a much larger collector current $I_C=\\beta I_B$, and the collector voltage can swing far more than the base signal, so the same device serves as both an amplifier and a switch. You find BJTs in audio preamplifiers and power stages, sensor front ends, linear regulators, current mirrors, relay/LED/motor drivers, and the input stages of classic 74-series TTL logic. The key caveat: β rises with temperature, depends on collector current and operating point, and can differ several-fold between parts of the same type; moreover $I_C=\\beta I_B$ holds only in the active region — once saturated, $I_C$ is set by the external circuit and must not be computed from β.',
    ja: 'バイポーラ接合トランジスタ（BJT）は、2 つの PN 接合を背中合わせにした 3 端子の電流制御素子で、NPN 型と PNP 型があり、端子はベース B・コレクタ C・エミッタ E です。存在意義は「小さな電流で大きな電流を制御する」ことです。増幅領域ではベース電流 $I_B$ のわずかな変化がはるかに大きなコレクタ電流 $I_C=\\beta I_B$ を制御し、コレクタ電圧はベース信号より大きく振れるため、増幅にもスイッチにも使えます。オーディオの前置・電力増幅段、センサのアナログフロントエンド、リニアレギュレータ、カレントミラー、リレー・LED・モータのドライバ、74 シリーズ TTL 論理ゲートの入力段などに広く使われます。注意点は、β が温度上昇で大きくなり、コレクタ電流や動作点でも変わり、同じ型番でも数倍のばらつきがあることです。さらに $I_C=\\beta I_B$ は増幅領域だけで成立し、飽和領域では $I_C$ が外付け回路で決まるので β で計算してはいけません。',
    ko: '바이폴라 접합 트랜지스터(BJT)는 두 PN 접합을 맞붙인 3단자 전류 제어 소자이며, NPN형과 PNP형이 있고 단자는 베이스 B, 컬렉터 C, 이미터 E입니다. 존재 이유는 ‘작은 전류로 큰 전류를 제어’하는 데 있습니다. 증폭 영역에서는 베이스 전류 $I_B$의 미세한 변화가 훨씬 큰 컬렉터 전류 $I_C=\\beta I_B$를 제어하고, 컬렉터 전압은 베이스 신호보다 훨씬 크게 흔들릴 수 있어 증폭과 스위치 역할을 모두 합니다. 오디오 전치 및 전력 증폭단, 센서 아날로그 프런트엔드, 선형 레귤레이터, 전류 미러, 릴레이/LED/모터 구동, 74 시리즈 TTL 논리 게이트 입력단 등에 폭넓게 쓰입니다. 핵심 주의점은 β가 온도가 오르면 커지고 컬렉터 전류와 동작점에 따라 달라지며 같은 형번이라도 부품마다 몇 배씩 차이 날 수 있다는 것입니다. 게다가 $I_C=\\beta I_B$는 증폭 영역에서만 성립하고, 포화 영역에서는 $I_C$가 외부 회로로 정해지므로 β로 억지로 계산하면 안 됩니다.',
  },
  principle: [
    {
      title: { zh: '① 三明治结构：两个 PN 结、三个电极', en: '① Sandwich structure: two PN junctions, three terminals', ja: '① サンドイッチ構造：2 つの PN 接合と 3 つの端子', ko: '① 샌드위치 구조: 두 PN 접합과 세 단자' },
      text: {
        zh: 'BJT 由三层交替掺杂的半导体构成：NPN 管是“发射区 N—基区 P—集电区 N”，PNP 管则相反。发射区掺杂最重，负责向基区发射大量载流子；基区做得又薄又轻掺杂，让载流子来不及复合就穿过；集电区面积大，负责收集载流子。三个电极分别从这三层引出，发射极箭头方向表示发射极电流的实际流向（NPN 向外，PNP 向内）。因此内部有两个 PN 结：发射结（B–E 之间）和集电结（B–C 之间），BJT 的一切工作状态都由这两个结的偏置组合决定。',
        en: 'A BJT is a three-layer sandwich of alternating doped semiconductor: NPN is emitter N – base P – collector N, while PNP reverses the doping. The emitter is doped most heavily and injects carriers into the base; the base is made very thin and lightly doped so carriers cross it before recombining; the collector has a large area to collect them. Each layer brings out one terminal, and the emitter arrow shows the direction of conventional emitter current (outward for NPN, inward for PNP). Internally there are two PN junctions — the emitter junction between B and E and the collector junction between B and C — and every operating mode of the transistor is set by how these two junctions are biased.',
        ja: 'BJT は交互にドープした 3 層の半導体サンドイッチです。NPN 形は「エミッタ N—ベース P—コレクタ N」、PNP 形はこの逆です。エミッタは最も濃くドープされ、ベースへ多数キャリアを注入します。ベースは非常に薄く軽くドープされ、キャリアが再結合する前に通り抜けられるようにしています。コレクタは面積が大きく、キャリアを集めます。各層から端子を引き出し、エミッタ矢印はエミッタ電流の実際の向きを示します（NPN は外向き、PNP は内向き）。内部にはエミッタ接合（B–E 間）とコレクタ接合（B–C 間）の 2 つの PN 接合があり、BJT の動作状態はこの 2 つの接合のバイアス組み合わせだけで決まります。',
        ko: 'BJT는 교대로 도핑된 3층 반도체 샌드위치입니다. NPN형은 ‘이미터 N–베이스 P–컬렉터 N’이고 PNP형은 반대입니다. 이미터는 가장 진하게 도핑되어 베이스로 다수 캐리어를 주입합니다. 베이스는 아주 얇고 약하게 도핑되어 캐리어가 재결합하기 전에 통과하도록 합니다. 컬렉터는 면적이 넓어 캐리어를 모읍니다. 세 층에서 각각 단자를 끌어내며, 이미터 화살표는 이미터 전류의 실제 방향을 나타냅니다(NPN은 바깥쪽, PNP는 안쪽). 내부에는 이미터 접합(B–E 사이)과 컬렉터 접합(B–C 사이)의 두 PN 접합이 있고, BJT의 모든 동작 상태는 이 두 접합의 바이어스 조합으로 결정됩니다.',
      },
    },
    {
      title: { zh: '② 三个工作区：放大、饱和、截止', en: '② Three operating regions: active, saturation, cutoff', ja: '② 3 つの動作領域：増幅・飽和・遮断', ko: '② 세 가지 동작 영역: 증폭, 포화, 차단' },
      text: {
        zh: '看两个结的偏置：放大区（正向有源区）要求发射结正偏、集电结反偏，此时发射区注入的载流子绝大多数被集电结收集，$I_C=\\beta I_B$、$I_E=(1+\\beta)I_B$，定义共基电流放大系数 $\\alpha=I_C/I_E=\\beta/(1+\\beta)$。饱和区两个结都正偏（集电结反偏电压很小或正偏），集电结失去收集能力，$I_C<\\beta I_B$，$V_{CE}$ 只剩 $0.2\\sim0.3$ V 的饱和压降。截止区发射结未导通（反偏或零偏）、集电结反偏，$I_B\\approx0$、$I_C\\approx0$，$V_{CE}\\approx V_{CC}$。算例：β=100、IB=20 µA 且处于放大区，则 IC=2 mA，IE=101×20 µA=2.02 mA，α=100/101≈0.990；若因外电路限制使 IC 只有 1.2 mA，就说明管子已进入饱和，不能再套 β。',
        en: 'Look at the bias of the two junctions. Forward-active mode requires the emitter junction forward-biased and the collector junction reverse-biased; nearly all carriers injected by the emitter are collected, so $I_C=\\beta I_B$, $I_E=(1+\\beta)I_B$, and the common-base current gain is $\\alpha=I_C/I_E=\\beta/(1+\\beta)$. In saturation both junctions are forward-biased (the collector junction has little or no reverse voltage), the collector stops collecting efficiently, $I_C<\\beta I_B$, and $V_{CE}$ falls to a saturation drop of only $0.2\\sim0.3$ V. In cutoff the emitter junction is not conducting (reverse- or zero-biased) and the collector junction is reverse-biased, so $I_B\\approx0$, $I_C\\approx0$, and $V_{CE}\\approx V_{CC}$. Example: with β=100 and IB=20 µA in the active region, IC=2 mA, IE=101×20 µA=2.02 mA, and α=100/101≈0.990. If the external circuit limits IC to only 1.2 mA, the device is saturated and β must not be applied.',
        ja: '2 つの接合のバイアスを見ます。増幅領域（順方向能動領域）ではエミッタ接合が順バイアス、コレクタ接合が逆バイアスで、エミッタが注入したキャリアのほとんどがコレクタに集められます。したがって $I_C=\\beta I_B$、$I_E=(1+\\beta)I_B$ となり、ベース接地電流増幅率は $\\alpha=I_C/I_E=\\beta/(1+\\beta)$ と定義されます。飽和領域では両方の接合が順バイアス（コレクタ接合の逆バイアスはごく小さいか順方向）で、コレクタの集電能力が落ちて $I_C<\\beta I_B$ となり、$V_{CE}$ は $0.2\\sim0.3$ V の飽和電圧まで下がります。遮断領域ではエミッタ接合が導通せず（逆バイアスまたはゼロバイアス）、コレクタ接合は逆バイアスなので、$I_B\\approx0$、$I_C\\approx0$、$V_{CE}\\approx V_{CC}$ です。例：β=100、IB=20 µA で増幅領域なら IC=2 mA、IE=101×20 µA=2.02 mA、α=100/101≈0.990 です。外部回路の制限で IC が 1.2 mA しか流れないなら飽和しており、β は使えません。',
        ko: '두 접합의 바이어스를 봅니다. 증폭 영역(순방향 활성 영역)은 이미터 접합이 순방향, 컬렉터 접합이 역방향이어야 합니다. 이미터가 주입한 캐리어가 거의 모두 컬렉터로 모이므로 $I_C=\\beta I_B$, $I_E=(1+\\beta)I_B$이고, 공통 베이스 전류 이득은 $\\alpha=I_C/I_E=\\beta/(1+\\beta)$로 정의됩니다. 포화 영역은 두 접합이 모두 순방향(컬렉터 접합의 역방향 전압이 아주 작거나 순방향)이라 컬렉터가 캐리어를 모으는 능력을 잃어 $I_C<\\beta I_B$가 되고, $V_{CE}$는 $0.2\\sim0.3$ V의 포화 전압까지 내려갑니다. 차단 영역은 이미터 접합이 도통하지 않고(역방향 또는 영바이어스) 컬렉터 접합이 역방향이므로 $I_B\\approx0$, $I_C\\approx0$, $V_{CE}\\approx V_{CC}$입니다. 예: β=100, IB=20 µA이고 증폭 영역이면 IC=2 mA, IE=101×20 µA=2.02 mA, α=100/101≈0.990입니다. 외부 회로가 IC를 1.2 mA로 제한하면 포화된 것이므로 β를 적용하면 안 됩니다.',
      },
    },
    {
      title: { zh: '③ 输入/输出特性曲线与静态工作点 Q', en: '③ Input/output characteristic curves and the Q-point', ja: '③ 入出力特性曲線と静的動作点 Q', ko: '③ 입력/출력 특성 곡선과 정지 동작점 Q' },
      text: {
        zh: '输入特性是 $i_B$–$v_{BE}$ 曲线，形状像正偏二极管：硅管约 0.5 V 开始导通，放大时 $V_{BE}\\approx0.7$ V；它随 $v_{CE}$ 变化很小，工程上常把 0.7 V 当作恒压降近似。输出特性是一族 $i_C$–$v_{CE}$ 曲线，参变量为 $i_B$：左侧陡升段是饱和区，中间平坦段是放大区（曲线略微上翘，反映厄利效应），底部贴近横轴是截止区。用直流负载线 $V_{CE}=V_{CC}-I_C(R_C+R_E)$ 与特性曲线的交点就能图解出 Q 点（$I_{BQ},I_{CQ},V_{CEQ}$）。Q 点太低靠近截止区，NPN 共射输出波形顶部削平（截止失真）；Q 点太高靠近饱和区，输出底部削平（饱和失真）。算例：$V_{CC}=12$ V、$R_{b1}=60$ kΩ、$R_{b2}=20$ kΩ、$R_C=2$ kΩ、$R_E=1$ kΩ、β=100、$V_{BE}=0.7$ V，基极分压 $V_B\\approx 12\\times20/80=3$ V，$I_{EQ}=(3-0.7)/1\\ \\mathrm{kΩ}=2.3$ mA，$I_{CQ}\\approx2.28$ mA，$V_{CEQ}\\approx12-2.3\\times3=5.1$ V，正好落在放大区中部。',
        en: 'The input characteristic is the $i_B$–$v_{BE}$ curve, shaped like a forward-biased diode: a silicon device starts conducting near 0.5 V and sits at $V_{BE}\\approx0.7$ V while amplifying; it barely shifts with $v_{CE}$, so a 0.7 V constant drop is a common approximation. The output characteristic is a family of $i_C$–$v_{CE}$ curves parameterized by $i_B$: the steep rise at left is saturation, the flat middle band is the active region (curves tilt slightly upward, the Early effect), and the region hugging the horizontal axis is cutoff. The Q-point ($I_{BQ},I_{CQ},V_{CEQ}$) is found where the DC load line $V_{CE}=V_{CC}-I_C(R_C+R_E)$ crosses the curve for the chosen base current. Too low a Q-point near cutoff clips the top of the NPN common-emitter output (cutoff distortion); too high near saturation clips the bottom (saturation distortion). Example: $V_{CC}=12$ V, $R_{b1}=60$ kΩ, $R_{b2}=20$ kΩ, $R_C=2$ kΩ, $R_E=1$ kΩ, β=100, $V_{BE}=0.7$ V. The base divider gives $V_B\\approx 12\\times20/80=3$ V, so $I_{EQ}=(3-0.7)/1\\ \\mathrm{kΩ}=2.3$ mA, $I_{CQ}\\approx2.28$ mA, and $V_{CEQ}\\approx12-2.3\\times3=5.1$ V — comfortably in the middle of the active region.',
        ja: '入力特性は $i_B$–$v_{BE}$ 曲線で、順バイアスしたダイオードのような形をしています。シリコン製は約 0.5 V から導通し、増幅時は $V_{BE}\\approx0.7$ V です。$v_{CE}$ による変化は小さいので、0.7 V の定電圧降下で近似するのが一般的です。出力特性は $i_B$ をパラメータとする $i_C$–$v_{CE}$ 曲線の族です。左側の急激に立ち上がる部分が飽和領域、中央の平らな帯が増幅領域（曲線がわずかに右上がりなのはアーリー効果）、横軸に張り付く部分が遮断領域です。直流負荷線 $V_{CE}=V_{CC}-I_C(R_C+R_E)$ と特性曲線の交点から Q 点（$I_{BQ},I_{CQ},V_{CEQ}$）を図的に求めます。Q 点が低すぎて遮断領域に近いと NPN 共射出力の上側が切れ（遮断ひずみ）、高すぎて飽和領域に近いと下側が切れます（飽和ひずみ）。例：$V_{CC}=12$ V、$R_{b1}=60$ kΩ、$R_{b2}=20$ kΩ、$R_C=2$ kΩ、$R_E=1$ kΩ、β=100、$V_{BE}=0.7$ V。ベース分圧は $V_B\\approx 12\\times20/80=3$ V、$I_{EQ}=(3-0.7)/1\\ \\mathrm{kΩ}=2.3$ mA、$I_{CQ}\\approx2.28$ mA、$V_{CEQ}\\approx12-2.3\\times3=5.1$ V となり、増幅領域のほぼ中央に収まります。',
        ko: '입력 특성은 $i_B$–$v_{BE}$ 곡선으로 순방향 다이오드처럼 생겼습니다. 실리콘 소자는 약 0.5 V부터 도통하며 증폭 시 $V_{BE}\\approx0.7$ V입니다. $v_{CE}$에 따른 변화가 작아 0.7 V 일정 전압 강하로 근사하는 경우가 많습니다. 출력 특성은 $i_B$를 매개변수로 하는 $i_C$–$v_{CE}$ 곡선 가족입니다. 왼쪽의 가파른 상승 부분이 포화 영역, 가운데 평탄한 띠가 증폭 영역(곡선이 살짝 위로 기우는 것은 얼리 효과), 가로축에 붙은 부분이 차단 영역입니다. 직류 부하선 $V_{CE}=V_{CC}-I_C(R_C+R_E)$과 특성 곡선의 교점으로 Q점($I_{BQ},I_{CQ},V_{CEQ}$)을 구합니다. Q점이 너무 낮아 차단 영역에 가까우면 NPN 공통 에미터 출력의 위쪽이 잘리고(차단 왜곡), 너무 높아 포화 영역에 가까우면 아래쪽이 잘립니다(포화 왜곡). 예: $V_{CC}=12$ V, $R_{b1}=60$ kΩ, $R_{b2}=20$ kΩ, $R_C=2$ kΩ, $R_E=1$ kΩ, β=100, $V_{BE}=0.7$ V. 베이스 분압은 $V_B\\approx 12\\times20/80=3$ V이고, $I_{EQ}=(3-0.7)/1\\ \\mathrm{kΩ}=2.3$ mA, $I_{CQ}\\approx2.28$ mA, $V_{CEQ}\\approx12-2.3\\times3=5.1$ V로 증폭 영역 중앙에 잘 들어옵니다.',
      },
    },
    {
      title: { zh: '④ 小信号模型：把 Q 点附近的曲线拉直', en: '④ Small-signal model: straightening the curves near the Q-point', ja: '④ 小信号モデル：Q 点付近の曲線を直線で近似', ko: '④ 소신호 모델: Q점 부근의 곡선을 직선으로 근사' },
      text: {
        zh: '放大电路只处理叠加在 Q 点上的微小波动，所以可以在 Q 点附近把非线性特性线性化：输入回路用动态电阻 $r_{be}$，输出回路用一个受控电流源 $\\beta i_b$（从 C 流向 E），得到简化的 H 参数模型。常用公式为 $r_{be}=r_{bb\\prime}+(1+\\beta)\\frac{V_T}{I_{EQ}}\\approx200\\ \\Omega+(1+\\beta)\\frac{26\\ \\mathrm{mV}}{I_{EQ}}$，其中 $r_{bb\\prime}$ 是基区体电阻（常取 200 Ω），$V_T\\approx26$ mV 是常温热电压；$I_{EQ}$ 必须用静态发射极电流，单位与 26 mV 配套（mA 对应 Ω）。由 $i_E=(1+\\beta)i_b$ 可知，从基极看进去，发射结动态电阻 $r_e\\approx26\\ \\mathrm{mV}/I_{EQ}$ 被放大了 $(1+\\beta)$ 倍。跨导 $g_m=I_{CQ}/V_T\\approx\\beta/r_{be}$（忽略 $r_{bb\\prime}$ 时）。沿用上例 $I_{EQ}=2.3$ mA、β=100：$r_{be}=200+101\\times26/2.3\\approx200+1142=1342\\ \\Omega\\approx1.34$ kΩ；若把 ICQ 调大一倍，$r_{be}$ 近似减半。$r_{be}$ 随 Q 点变化，这正是“先算 Q 点、再算动态参数”的根本原因。',
        en: 'An amplifier only handles tiny fluctuations superimposed on the Q-point, so the nonlinear curves can be linearized there: the input loop becomes a dynamic resistance $r_{be}$ and the output loop a controlled current source $\\beta i_b$ flowing from C to E — the simplified hybrid (H-parameter) model. The standard formula is $r_{be}=r_{bb\\prime}+(1+\\beta)\\frac{V_T}{I_{EQ}}\\approx200\\ \\Omega+(1+\\beta)\\frac{26\\ \\mathrm{mV}}{I_{EQ}}$, where $r_{bb\\prime}$ is the base spreading resistance (often taken as 200 Ω) and $V_T\\approx26$ mV is the thermal voltage at room temperature; $I_{EQ}$ must be the quiescent emitter current, with units matched to 26 mV (mA gives Ω). Since $i_E=(1+\\beta)i_b$, the emitter-junction dynamic resistance $r_e\\approx26\\ \\mathrm{mV}/I_{EQ}$ appears multiplied by $(1+\\beta)$ when seen from the base. The transconductance is $g_m=I_{CQ}/V_T\\approx\\beta/r_{be}$ (neglecting $r_{bb\\prime}$). With the example above, $I_{EQ}=2.3$ mA and β=100: $r_{be}=200+101\\times26/2.3\\approx200+1142=1342\\ \\Omega\\approx1.34$ kΩ. Double $I_{CQ}$ and $r_{be}$ roughly halves. Because $r_{be}$ depends on the Q-point, you must always find the DC bias before the small-signal parameters.',
        ja: '増幅回路が扱うのは Q 点に重畳した微小な変動だけなので、非線形特性を Q 点の周りで線形化できます。入力側は動抵抗 $r_{be}$、出力側は C から E へ流れる制御電流源 $\\beta i_b$ になります。これが簡略化した H パラメータモデルです。標準的な式は $r_{be}=r_{bb\\prime}+(1+\\beta)\\frac{V_T}{I_{EQ}}\\approx200\\ \\Omega+(1+\\beta)\\frac{26\\ \\mathrm{mV}}{I_{EQ}}$ で、$r_{bb\\prime}$ はベース広がり抵抗（よく 200 Ω とします）、$V_T\\approx26$ mV は常温の熱電圧です。$I_{EQ}$ には必ず静的エミッタ電流を使い、26 mV と単位を合わせます（mA なら Ω）。$i_E=(1+\\beta)i_b$ なので、ベースから見たエミッタ接合の動抵抗 $r_e\\approx26\\ \\mathrm{mV}/I_{EQ}$ は $(1+\\beta)$ 倍になって現れます。相互コンダクタンスは $g_m=I_{CQ}/V_T\\approx\\beta/r_{be}$（$r_{bb\\prime}$ を無視）です。上の例 $I_{EQ}=2.3$ mA、β=100 なら $r_{be}=200+101\\times26/2.3\\approx200+1142=1342\\ \\Omega\\approx1.34$ kΩ です。$I_{CQ}$ を 2 倍にすれば $r_{be}$ はほぼ半分になります。$r_{be}$ は Q 点で変わるため、必ず直流バイアスを先に求めてから小信号パラメータを計算します。',
        ko: '증폭 회로는 Q점 위에 얹힌 아주 작은 변동만 다루므로, 비선형 특성을 Q점 근처에서 선형화할 수 있습니다. 입력 회로는 동적 저항 $r_{be}$로, 출력 회로는 C에서 E로 흐르는 제어 전류원 $\\beta i_b$로 바뀌는데, 이것이 간략화한 H 파라미터 모델입니다. 표준 공식은 $r_{be}=r_{bb\\prime}+(1+\\beta)\\frac{V_T}{I_{EQ}}\\approx200\\ \\Omega+(1+\\beta)\\frac{26\\ \\mathrm{mV}}{I_{EQ}}$이며, $r_{bb\\prime}$는 베이스 확산 저항(흔히 200 Ω), $V_T\\approx26$ mV는 상온 열전압입니다. $I_{EQ}$에는 반드시 정지 이미터 전류를 넣고 26 mV와 단위를 맞춥니다(mA면 Ω). $i_E=(1+\\beta)i_b$이므로 베이스에서 들여다본 이미터 접합의 동적 저항 $r_e\\approx26\\ \\mathrm{mV}/I_{EQ}$가 $(1+\\beta)$배로 보입니다. 트랜스컨덕턴스는 $g_m=I_{CQ}/V_T\\approx\\beta/r_{be}$($r_{bb\\prime}$ 무시)입니다. 위 예에서 $I_{EQ}=2.3$ mA, β=100이면 $r_{be}=200+101\\times26/2.3\\approx200+1142=1342\\ \\Omega\\approx1.34$ kΩ입니다. $I_{CQ}$를 두 배로 키우면 $r_{be}$는 거의 절반이 됩니다. $r_{be}$가 Q점에 따라 변하므로 직류 바이어스를 먼저 구한 뒤 소신호 파라미터를 계산해야 합니다.',
      },
    },
    {
      title: { zh: '⑤ 三种组态：共射、共集、共基', en: '⑤ Three configurations: common emitter, collector, base', ja: '⑤ 3 つの構成：共エミッタ・共コレクタ・共ベース', ko: '⑤ 세 가지 구성: 공통 에미터, 컬렉터, 베이스' },
      text: {
        zh: '按输入、输出共用哪个电极，BJT 放大器分为三种组态。共射（CE）：信号从基极进、集电极出，发射极交流接地，电压增益 $A_v=-\\beta(R_C\\parallel R_L)/r_{be}$ 最大且反相，$R_i=R_b\\parallel r_{be}$ 中等，$R_o\\approx R_C$，电压和电流都放大，是中间增益级的主力。共集（CC，射极跟随器）：基极进、发射极出，$A_v\\approx1$ 同相，输入电阻最大、输出电阻最小，专门做缓冲、输入级和输出级。共基（CB）：发射极进、集电极出，$A_v\\approx+\\beta(R_C\\parallel R_L)/r_{be}$ 同相、输入电阻最小（约 $r_{be}/(1+\\beta)$），高频特性好，用于宽带/高频放大和 Cascode 组合。若发射极电阻 $R_E$ 未被旁路电容短路，它引入串联电流负反馈：$A_v=-\\beta(R_C\\parallel R_L)/[r_{be}+(1+\\beta)R_E]$，增益下降但更稳定、线性更好、输入电阻增大为 $R_b\\parallel[r_{be}+(1+\\beta)R_E]$。接上例 $R_C=2$ kΩ、$r_{be}=1.342$ kΩ：CE 空载增益约 $-100\\times2/1.342\\approx-149$（接 $R_L=2$ kΩ 时 $-74.5$）；加上未旁路的 $R_E=1$ kΩ 后只剩约 $-100\\times2/(1.342+101)\\approx-1.95$，可见旁路电容对增益影响巨大。',
        en: 'Depending on which terminal is shared by input and output, a BJT amplifier has three configurations. Common emitter (CE): signal enters the base and leaves the collector, the emitter is at AC ground, and the voltage gain $A_v=-\\beta(R_C\\parallel R_L)/r_{be}$ is the largest and inverting; $R_i=R_b\\parallel r_{be}$ is moderate and $R_o\\approx R_C$. It amplifies both voltage and current and is the main gain stage. Common collector (CC, emitter follower): base in, emitter out, $A_v\\approx1$ non-inverting, the highest input resistance and lowest output resistance — a buffer, input stage, or output stage. Common base (CB): emitter in, collector out, $A_v\\approx+\\beta(R_C\\parallel R_L)/r_{be}$ non-inverting, the lowest input resistance (about $r_{be}/(1+\\beta)$), and excellent high-frequency behavior for wideband/RF stages and cascode pairs. If the emitter resistor $R_E$ is not bypassed, it adds series current negative feedback: $A_v=-\\beta(R_C\\parallel R_L)/[r_{be}+(1+\\beta)R_E]$, trading gain for stability, linearity, and a higher input resistance $R_b\\parallel[r_{be}+(1+\\beta)R_E]$. With the example $R_C=2$ kΩ and $r_{be}=1.342$ kΩ, the unloaded CE gain is about $-100\\times2/1.342\\approx-149$ ($-74.5$ with $R_L=2$ kΩ), but leaving $R_E=1$ kΩ unbypassed reduces it to about $-100\\times2/(1.342+101)\\approx-1.95$ — showing how much the bypass capacitor matters.',
        ja: '入力と出力がどの端子を共有するかで、BJT 増幅回路は 3 つの構成に分かれます。共エミッタ（CE）は信号がベースから入りコレクタから出て、エミッタは交流的に接地されます。電圧利得 $A_v=-\\beta(R_C\\parallel R_L)/r_{be}$ は最大で反相、$R_i=R_b\\parallel r_{be}$ は中程度、$R_o\\approx R_C$ で、電圧と電流の両方を増幅する中間利得段の主力です。共コレクタ（CC、エミッタフォロワ）はベース入力・エミッタ出力で、$A_v\\approx1$ の同相、入力抵抗が最大で出力抵抗が最小なので、バッファや入力段・出力段に使います。共ベース（CB）はエミッタ入力・コレクタ出力で、$A_v\\approx+\\beta(R_C\\parallel R_L)/r_{be}$ の同相、入力抵抗は最小（約 $r_{be}/(1+\\beta)$）、高周波特性が良く、広帯域増幅やカスコード接続に使われます。エミッタ抵抗 $R_E$ をバイパスしない場合、直列電流負帰還が働き $A_v=-\\beta(R_C\\parallel R_L)/[r_{be}+(1+\\beta)R_E]$ となって利得は下がりますが、安定性・直線性が増し、入力抵抗は $R_b\\parallel[r_{be}+(1+\\beta)R_E]$ に上がります。例の $R_C=2$ kΩ、$r_{be}=1.342$ kΩ では CE の無負荷利得は約 $-100\\times2/1.342\\approx-149$（$R_L=2$ kΩ で $-74.5$）ですが、$R_E=1$ kΩ をバイパスしないと約 $-100\\times2/(1.342+101)\\approx-1.95$ まで下がります。バイパスコンデンサの効果が大きいことが分かります。',
        ko: '입력과 출력이 어떤 단자를 공유하는지에 따라 BJT 증폭기는 세 가지 구성이 있습니다. 공통 에미터(CE)는 신호가 베이스로 들어가 컬렉터로 나오고 이미터가 교류 접지되며, 전압 이득 $A_v=-\\beta(R_C\\parallel R_L)/r_{be}$가 가장 크고 반상입니다. $R_i=R_b\\parallel r_{be}$는 중간, $R_o\\approx R_C$이며 전압과 전류를 모두 증폭해 중간 이득단의 주력입니다. 공통 컬렉터(CC, 이미터 팔로워)는 베이스 입력·이미터 출력으로 $A_v\\approx1$의 동상, 입력 저항 최대·출력 저항 최소라 버퍼, 입력단, 출력단에 쓰입니다. 공통 베이스(CB)는 이미터 입력·컬렉터 출력으로 $A_v\\approx+\\beta(R_C\\parallel R_L)/r_{be}$의 동상, 입력 저항 최소(약 $r_{be}/(1+\\beta)$), 고주파 특성이 좋아 광대역 증폭과 캐스코드에 쓰입니다. 이미터 저항 $R_E$를 바이패스하지 않으면 직렬 전류 부귀환이 생겨 $A_v=-\\beta(R_C\\parallel R_L)/[r_{be}+(1+\\beta)R_E]$가 되어 이득은 줄지만 안정성과 선형성이 좋아지고 입력 저항은 $R_b\\parallel[r_{be}+(1+\\beta)R_E]$로 커집니다. 예의 $R_C=2$ kΩ, $r_{be}=1.342$ kΩ에서 CE 무부하 이득은 약 $-100\\times2/1.342\\approx-149$($R_L=2$ kΩ이면 $-74.5$)이지만, $R_E=1$ kΩ을 바이패스하지 않으면 약 $-100\\times2/(1.342+101)\\approx-1.95$까지 떨어집니다. 바이패스 커패시터의 영향이 큼을 알 수 있습니다.',
      },
    },
    {
      title: { zh: '⑥ 温度、β 离散性与 BJT/MOSFET 对比', en: '⑥ Temperature, β spread, and BJT versus MOSFET', ja: '⑥ 温度・β のばらつき・BJT と MOSFET の比較', ko: '⑥ 온도, β 편차, BJT와 MOSFET 비교' },
      text: {
        zh: 'BJT 的 β 对温度非常敏感：温度每升高约 1 °C，β 增大约 0.5%–1%（“每 10 °C 翻倍”常指反向饱和电流 $I_{CBO}$，它约每升 10 °C 翻一倍）；同时 $V_{BE}$ 以约 $-2$ mV/°C 下降，$I_{CBO}$ 急剧增大。若用固定偏置 $I_B=(V_{CC}-V_{BE})/R_b$，温度上升会使 $I_B$ 略增、β 大增，导致 $I_C$ 上升、$V_{CE}$ 下降，Q 点向饱和区移动甚至热失控；分压式偏置加发射极电阻 $R_E$ 用直流负反馈稳住 Q 点（$I_C$ 增大 → $V_E$ 升高 → $V_{BE}$ 减小 → $I_B$ 减小）。与 MOSFET 对比：BJT 是电流控制（$i_B$ 控 $i_C$）、双极型（多子少子都参与）、输入电阻小（$r_{be}$ 千欧级）、$i_C$ 与 $v_{BE}$ 指数关系、跨导大、速度快，但少子受温度影响大、易二次击穿、不易集成；MOSFET 是电压控制（$v_{GS}$ 控 $i_D$）、单极型、栅极绝缘 $i_G\\approx0$、输入电阻极高、$i_D$ 与 $v_{GS}$ 平方律、热稳定性好、更易大规模集成，但跨导较小。简答题常要求列出 4 条要点，可按“控制方式、载流子、输入电阻、转移特性、温度稳定性/集成度、典型用途”逐条作答。',
        en: 'BJT β is strongly temperature-sensitive: β rises roughly 0.5%–1% per °C (the often-quoted doubling every 10 °C applies to the reverse saturation current $I_{CBO}$, which doubles about every 10 °C); meanwhile $V_{BE}$ falls by about $-2$ mV/°C and $I_{CBO}$ grows rapidly. With fixed bias $I_B=(V_{CC}-V_{BE})/R_b$, warming slightly raises $I_B$, greatly raises β, and pushes $I_C$ up and $V_{CE}$ down until the Q-point drifts toward saturation or even thermal runaway. A voltage-divider bias plus emitter resistor $R_E$ applies DC negative feedback to hold the Q-point ($I_C$ up → $V_E$ up → $V_{BE}$ down → $I_B$ down). Compared with a MOSFET: a BJT is current-controlled ($i_B$ controls $i_C$), bipolar (both majority and minority carriers participate), has low input resistance (kilohms of $r_{be}$), an exponential $i_C$–$v_{BE}$ relation, high transconductance and high speed, but suffers from temperature-sensitive minority carriers, second breakdown, and poor integration density. A MOSFET is voltage-controlled ($v_{GS}$ controls $i_D$), unipolar, has an insulated gate with $i_G\\approx0$ and enormous input resistance, a square-law $i_D$–$v_{GS}$ relation, excellent thermal stability and integration density, but lower transconductance. Short-answer questions usually ask for any four contrasts — structure them by control type, carriers, input resistance, transfer characteristic, thermal stability/integration, and typical use.',
        ja: 'BJT の β は温度に非常に敏感で、温度が 1 °C 上がるごとに約 0.5%〜1% 増加します（10 °C で 2 倍というのは主に逆飽和電流 $I_{CBO}$ の性質で、約 10 °C ごとに 2 倍になります）。同時に $V_{BE}$ は約 $-2$ mV/°C で下がり、$I_{CBO}$ は急増します。固定バイアス $I_B=(V_{CC}-V_{BE})/R_b$ では、温度上昇で $I_B$ がわずかに増え、β が大きく増えるため、$I_C$ が上がって $V_{CE}$ が下がり、Q 点が飽和領域へ移動し、進めば熱暴走に至ります。分圧バイアスとエミッタ抵抗 $R_E$ は直流負帰還で Q 点を安定させます（$I_C$ 増 → $V_E$ 増 → $V_{BE}$ 減 → $I_B$ 減）。MOSFET と比べると、BJT は電流制御（$i_B$ が $i_C$ を制御）、バイポーラ（多数・少数キャリアの両方が関与）、入力抵抗が小さく（$r_{be}$ は kΩ 程度）、$i_C$ と $v_{BE}$ は指数関係、相互コンダクタンスが大きく高速ですが、少数キャリアが温度の影響を受けやすく、二次降伏も起きやすく、集積化に向きません。MOSFET は電圧制御（$v_{GS}$ が $i_D$ を制御）、ユニポーラ、絶縁ゲートで $i_G\\approx0$、入力抵抗が非常に大きく、$i_D$ と $v_{GS}$ は二乗則、熱的に安定で集積化しやすい一方、相互コンダクタンスは小さめです。記述問題では 4 項目程度を「制御方式・キャリア・入力抵抗・伝達特性・温度安定性と集積度・用途」の順で答えると整理しやすいです。',
        ko: 'BJT의 β는 온도에 매우 민감합니다. 온도가 1 °C 오를 때마다 β가 약 0.5%~1% 커집니다(10 °C마다 두 배라는 말은 주로 역포화 전류 $I_{CBO}$에 해당하며 약 10 °C마다 두 배가 됩니다). 동시에 $V_{BE}$는 약 $-2$ mV/°C로 내려가고 $I_{CBO}$는 급격히 커집니다. 고정 바이어스 $I_B=(V_{CC}-V_{BE})/R_b$에서는 온도가 오르면 $I_B$가 조금 늘고 β가 크게 늘어 $I_C$가 상승하고 $V_{CE}$가 내려가며 Q점이 포화 영역 쪽으로 이동하고 심하면 열 폭주로 이어집니다. 분압 바이어스와 이미터 저항 $R_E$는 직류 부귀환으로 Q점을 안정시킵니다($I_C$ 증가 → $V_E$ 상승 → $V_{BE}$ 감소 → $I_B$ 감소). MOSFET과 비교하면 BJT는 전류 제어($i_B$가 $i_C$를 제어), 바이폴라(다수·소수 캐리어 모두 참여), 입력 저항 작음($r_{be}$는 kΩ 수준), $i_C$–$v_{BE}$ 지수 관계, 큰 트랜스컨덕턴스와 빠른 속도를 가지지만 소수 캐리어가 온도에 민감하고 2차 항복이 생기기 쉬우며 집적에 불리합니다. MOSFET은 전압 제어($v_{GS}$가 $i_D$를 제어), 단극성, 절연 게이트로 $i_G\\approx0$ 및 매우 큰 입력 저항, $i_D$–$v_{GS}$ 제곱 법칙, 우수한 열 안정성과 집적도를 가지지만 트랜스컨덕턴스가 상대적으로 작습니다. 서술형 문제에서는 보통 네 가지 정도를 요구하므로 제어 방식, 캐리어, 입력 저항, 전달 특성, 열 안정성/집적도, 용도 순으로 정리해 답하면 좋습니다.',
      },
    },
  ],
  pins: [
    {
      name: 'B',
      role: {
        zh: '基极（Base）：控制端。NPN 管放大时电流从 B 流入，硅管 $V_{BE}\\approx0.7$ V；基极电流 $I_B$ 很小，却控制着成倍的 $I_C$。',
        en: 'Base: the control terminal. In an NPN amplifier, current enters B and a silicon junction sits at $V_{BE}\\approx0.7$ V; the small base current $I_B$ controls a much larger $I_C$.',
        ja: 'ベース（B）：制御端子。NPN 増幅時は B から電流が入り、シリコンでは $V_{BE}\\approx0.7$ V です。小さなベース電流 $I_B$ がはるかに大きな $I_C$ を制御します。',
        ko: '베이스(B): 제어 단자. NPN 증폭 시 B로 전류가 들어오며 실리콘은 $V_{BE}\\approx0.7$ V입니다. 작은 베이스 전류 $I_B$가 훨씬 큰 $I_C$를 제어합니다.',
      },
    },
    {
      name: 'C',
      role: {
        zh: '集电极（Collector）：输出与功率端。NPN 放大区中 C 电位高于 E，集电极电流流入 C、经 $R_C$ 接 $V_{CC}$；共射放大器的输出从 C 取出。',
        en: 'Collector: the output and power terminal. For an NPN in the active region, C sits above E and collector current enters C through $R_C$ to $V_{CC}$; a common-emitter amplifier takes its output here.',
        ja: 'コレクタ（C）：出力・電力端子。NPN の増幅領域では C が E より高電位で、コレクタ電流が C に入り $R_C$ を通じて $V_{CC}$ へ流れます。共エミッタ増幅回路の出力はここから取り出します。',
        ko: '컬렉터(C): 출력 및 전력 단자. NPN 증폭 영역에서 C는 E보다 높은 전위이고 컬렉터 전류가 C로 들어와 $R_C$를 통해 $V_{CC}$로 흐릅니다. 공통 에미터 증폭기의 출력은 여기서 꺼냅니다.',
      },
    },
    {
      name: 'E',
      role: {
        zh: '发射极（Emitter）：公共参考端。NPN 管常规电流从 E 流出（箭头向外），常直接接地或经 $R_E$ 接地；$V_{BE}$、$V_{CE}$ 都以它为参考。S8050 的 TO-92 常见引脚顺序为 E-B-C，但接线前务必核对数据手册。',
        en: 'Emitter: the common reference terminal. Conventional current leaves E for NPN (arrow pointing out), and E is often grounded directly or through $R_E$; both $V_{BE}$ and $V_{CE}$ are referenced to it. A common TO-92 pin order for the S8050 is E-B-C, but always confirm in the datasheet before wiring.',
        ja: 'エミッタ（E）：共通基準端子。NPN では通常電流が E から出て（矢印は外向き）、直接または $R_E$ を介して接地します。$V_{BE}$ と $V_{CE}$ はどちらも E を基準にします。S8050 の TO-92 では E-B-C が一般的ですが、配線前に必ずデータシートで確認してください。',
        ko: '이미터(E): 공통 기준 단자. NPN은 일반 전류가 E에서 나가고(화살표가 바깥쪽), 보통 직접 또는 $R_E$를 통해 접지합니다. $V_{BE}$와 $V_{CE}$ 모두 E를 기준으로 합니다. S8050의 TO-92 핀 순서는 E-B-C가 흔하지만 배선 전에 반드시 데이터시트를 확인하세요.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '电流放大系数 $\\beta$（$h_{FE}$）', en: 'Current gain $\\beta$ ($h_{FE}$)', ja: '電流増幅率 $\\beta$（$h_{FE}$）', ko: '전류 이득 $\\beta$($h_{FE}$)' },
      value: { zh: 'S8050 约 85–300（分档，$V_{CE}=1$ V、$I_C=50$ mA 左右）；同型号离散可达数倍', en: 'S8050 about 85–300 (binned, at $V_{CE}=1$ V, $I_C$ around 50 mA); parts of one type can vary several-fold', ja: 'S8050 は約 85〜300（ランク分け、$V_{CE}=1$ V・$I_C=50$ mA 付近）。同じ型番でも数倍のばらつきがあります', ko: 'S8050은 약 85~300(등급 분류, $V_{CE}=1$ V, $I_C$ 약 50 mA); 같은 형번도 부품별로 몇 배 차이가 납니다' },
    },
    {
      label: { zh: '集电极最大电流 / 耐压 / 功耗', en: 'Max collector current / voltage / power', ja: 'コレクタ最大電流・耐電圧・許容電力', ko: '컬렉터 최대 전류 / 내압 / 허용 전력' },
      value: { zh: 'S8050：$I_C=0.5$ A，$V_{CEO}=25$ V，$P_D\\approx0.625$ W（TO-92）；S8550 为互补 PNP 管，$V_{CEO}=-25$ V', en: 'S8050: $I_C=0.5$ A, $V_{CEO}=25$ V, $P_D\\approx0.625$ W (TO-92); S8550 is its PNP complement with $V_{CEO}=-25$ V', ja: 'S8050：$I_C=0.5$ A、$V_{CEO}=25$ V、$P_D\\approx0.625$ W（TO-92）。S8550 は相補の PNP 形で $V_{CEO}=-25$ V', ko: 'S8050: $I_C=0.5$ A, $V_{CEO}=25$ V, $P_D\\approx0.625$ W(TO-92); S8550은 상보 PNP형으로 $V_{CEO}=-25$ V' },
    },
    {
      label: { zh: '导通压降 $V_{BE(on)}$ / $V_{CE(sat)}$', en: 'On-state drops $V_{BE(on)}$ / $V_{CE(sat)}$', ja: '順方向電圧 $V_{BE(on)}$／飽和電圧 $V_{CE(sat)}$', ko: '도통 전압 $V_{BE(on)}$ / $V_{CE(sat)}$' },
      value: { zh: '$V_{BE(on)}\\approx0.6$–0.7 V（常取 0.7 V）；$V_{CE(sat)}\\approx0.1$–0.3 V（中小电流），大电流可达 0.6 V', en: '$V_{BE(on)}\\approx0.6$–0.7 V (use 0.7 V); $V_{CE(sat)}\\approx0.1$–0.3 V at low-to-medium current, up to 0.6 V at high current', ja: '$V_{BE(on)}\\approx0.6$〜0.7 V（ふつう 0.7 V を使う）、$V_{CE(sat)}\\approx0.1$〜0.3 V（中小電流）、大電流では 0.6 V 程度', ko: '$V_{BE(on)}\\approx0.6$~0.7 V(보통 0.7 V 사용), $V_{CE(sat)}\\approx0.1$~0.3 V(중소 전류), 큰 전류에서는 0.6 V까지' },
    },
    {
      label: { zh: '基区体电阻 $r_{bb\\prime}$ 与动态电阻 $r_{be}$', en: 'Base spreading resistance $r_{bb\\prime}$ and dynamic $r_{be}$', ja: 'ベース広がり抵抗 $r_{bb\\prime}$ と動抵抗 $r_{be}$', ko: '베이스 확산 저항 $r_{bb\\prime}$와 동적 저항 $r_{be}$' },
      value: { zh: '$r_{bb\\prime}\\approx200\\ \\Omega$（典型取值）；$r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$，约 1–3 kΩ（$I_{EQ}=1$ mA 时约 2.83 kΩ）', en: '$r_{bb\\prime}\\approx200\\ \\Omega$ (typical value); $r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$, typically 1–3 kΩ (about 2.83 kΩ at $I_{EQ}=1$ mA)', ja: '$r_{bb\\prime}\\approx200\\ \\Omega$（一般的な値）。$r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$ で約 1〜3 kΩ（$I_{EQ}=1$ mA で約 2.83 kΩ）', ko: '$r_{bb\\prime}\\approx200\\ \\Omega$(일반적인 값); $r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$, 보통 1~3 kΩ($I_{EQ}=1$ mA일 때 약 2.83 kΩ)' },
    },
    {
      label: { zh: '特征频率 $f_T$', en: 'Transition frequency $f_T$', ja: 'トランジション周波数 $f_T$', ko: '특성 주파수 $f_T$' },
      value: { zh: 'S8050 约 150 MHz；小信号管常在 100 MHz–1 GHz，大功率管较低', en: 'S8050 about 150 MHz; small-signal parts commonly 100 MHz–1 GHz, power transistors lower', ja: 'S8050 は約 150 MHz。小信号用は 100 MHz〜1 GHz が多く、電力用は低めです', ko: 'S8050 약 150 MHz; 소신호용은 보통 100 MHz~1 GHz, 전력용은 더 낮음' },
    },
    {
      label: { zh: '温度系数', en: 'Temperature coefficients', ja: '温度係数', ko: '온도 계수' },
      value: { zh: 'β 约 +0.5%–1%/°C；$V_{BE}$ 约 −2 mV/°C；$I_{CBO}$ 约每升 10 °C 翻倍', en: 'β about +0.5%–1%/°C; $V_{BE}$ about −2 mV/°C; $I_{CBO}$ doubles roughly every 10 °C', ja: 'β は約 +0.5%〜1%/°C、$V_{BE}$ は約 −2 mV/°C、$I_{CBO}$ は約 10 °C ごとに 2 倍', ko: 'β 약 +0.5%~1%/°C; $V_{BE}$ 약 −2 mV/°C; $I_{CBO}$는 약 10 °C마다 두 배' },
    },
  ],
  formulas: [
    {
      title: { zh: '电流放大关系与 α', en: 'Current relations and α', ja: '電流増幅の関係と α', ko: '전류 증폭 관계와 α' },
      tex: String.raw`I_C=\beta I_B,\qquad I_E=(1+\beta)I_B,\qquad \alpha=\frac{\beta}{1+\beta},\qquad I_C=\alpha I_E`,
      note: {
        zh: '仅适用于放大区（发射结正偏、集电结反偏）。$\\beta=\\alpha/(1-\\alpha)$；三个电流都流入或流出管子，满足 $I_E=I_B+I_C$。',
        en: 'Valid only in the forward-active region (emitter junction forward, collector junction reverse). $\\beta=\\alpha/(1-\\alpha)$; the currents obey $I_E=I_B+I_C$.',
        ja: '増幅領域（エミッタ接合順バイアス、コレクタ接合逆バイアス）でのみ成立します。$\\beta=\\alpha/(1-\\alpha)$ で、$I_E=I_B+I_C$ の関係があります。',
        ko: '증폭 영역(이미터 접합 순방향, 컬렉터 접합 역방향)에서만 성립합니다. $\\beta=\\alpha/(1-\\alpha)$이며 $I_E=I_B+I_C$의 관계가 있습니다.',
      },
    },
    {
      title: { zh: '三个工作区的判据', en: 'Region conditions', ja: '3 つの動作領域の条件', ko: '세 동작 영역의 판별 조건' },
      tex: String.raw`\begin{aligned}\text{Active: } & E\text{-junction FWD},\ C\text{-junction REV}:\ i_C=\beta i_B\\ \text{Saturation: } & \text{both FWD}:\ i_C<\beta i_B,\ V_{CE}\approx0.2\sim0.3\ \mathrm{V}\\ \text{Cutoff: } & E\text{-junction off}:\ i_B\approx0,\ i_C\approx0,\ V_{CE}\approx V_{CC}\end{aligned}`,
      note: {
        zh: '算题先假设放大区，用 $I_C=\\beta I_B$ 求 $V_{CE}=V_{CC}-I_C(R_C+R_E)$；若 $V_{CE}$ 低于饱和压降（或 $I_B$ 不足以维持该 $I_C$），则改为饱和区，用 $V_{CE(sat)}$ 配合外电路求 $I_C$。',
        en: 'First assume active mode, compute $I_C=\\beta I_B$ and $V_{CE}=V_{CC}-I_C(R_C+R_E)$; if $V_{CE}$ falls below the saturation drop (or $I_B$ is too small to support that $I_C$), switch to saturation and find $I_C$ from $V_{CE(sat)}$ and the external circuit.',
        ja: 'まず増幅領域と仮定して $I_C=\\beta I_B$ と $V_{CE}=V_{CC}-I_C(R_C+R_E)$ を計算します。$V_{CE}$ が飽和電圧を下回る（または $I_B$ がその $I_C$ を支えられない）場合は飽和領域とし、$V_{CE(sat)}$ と外部回路から $I_C$ を求めます。',
        ko: '먼저 증폭 영역으로 가정해 $I_C=\\beta I_B$와 $V_{CE}=V_{CC}-I_C(R_C+R_E)$를 계산합니다. $V_{CE}$가 포화 전압 아래로 내려가거나 $I_B$가 그 $I_C$를 지탱하기에 너무 작으면 포화 영역으로 바꿔 $V_{CE(sat)}$와 외부 회로로 $I_C$를 구합니다.',
      },
    },
    {
      title: { zh: '分压式射极偏置的 Q 点', en: 'Q-point of voltage-divider bias with emitter resistor', ja: '分圧バイアス（エミッタ抵抗付き）の Q 点', ko: '분압 이미터 바이어스의 Q점' },
      tex: String.raw`V_B\approx\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC},\qquad I_{EQ}=\frac{V_B-V_{BE}}{R_E},\qquad V_{CEQ}\approx V_{CC}-I_{CQ}(R_C+R_E)`,
      note: {
        zh: '前提是分压电流远大于 $I_{BQ}$；否则用戴维南等效：$V_{BB}=V_B$、$R_b=R_{b1}\\parallel R_{b2}$，$I_{BQ}=(V_{BB}-V_{BE})/[R_b+(1+\\beta)R_E]$，再求 $I_{CQ}=\\beta I_{BQ}$。$I_{CQ}\\approx I_{EQ}$。',
        en: 'Assumes the divider current is much larger than $I_{BQ}$; otherwise use the Thevenin equivalent: $V_{BB}=V_B$, $R_b=R_{b1}\\parallel R_{b2}$, $I_{BQ}=(V_{BB}-V_{BE})/[R_b+(1+\\beta)R_E]$, then $I_{CQ}=\\beta I_{BQ}$ ($I_{CQ}\\approx I_{EQ}$).',
        ja: '分圧抵抗を流れる電流が $I_{BQ}$ より十分大きいという近似です。そうでなければテブナン等価を使い、$V_{BB}=V_B$、$R_b=R_{b1}\\parallel R_{b2}$、$I_{BQ}=(V_{BB}-V_{BE})/[R_b+(1+\\beta)R_E]$ から $I_{CQ}=\\beta I_{BQ}$ を求めます（$I_{CQ}\\approx I_{EQ}$）。',
        ko: '분압 전류가 $I_{BQ}$보다 훨씬 크다는 가정입니다. 그렇지 않으면 테브난 등가를 써서 $V_{BB}=V_B$, $R_b=R_{b1}\\parallel R_{b2}$로 두고 $I_{BQ}=(V_{BB}-V_{BE})/[R_b+(1+\\beta)R_E]$를 구한 뒤 $I_{CQ}=\\beta I_{BQ}$를 구합니다($I_{CQ}\\approx I_{EQ}$).',
      },
    },
    {
      title: { zh: 'BJT 小信号动态电阻与跨导', en: 'BJT small-signal resistance and transconductance', ja: 'BJT の小信号動抵抗と相互コンダクタンス', ko: 'BJT 소신호 동적 저항과 트랜스컨덕턴스' },
      tex: String.raw`r_{be}=r_{bb'}+(1+\beta)\frac{V_T}{I_{EQ}}\approx200\ \Omega+(1+\beta)\frac{26\ \mathrm{mV}}{I_{EQ}},\qquad g_m=\frac{I_{CQ}}{V_T}\approx\frac{\beta}{r_{be}}`,
      note: {
        zh: '$I_{EQ}$ 用静态值；mA 与 mV 配套得 Ω。$r_{be}$ 由 Q 点决定，不能当成固定常数；题目给 β 时既可用 $(1+\\beta)$ 也可近似用 $\\beta$，但 200 Ω 这一项不要漏。',
        en: 'Use the quiescent $I_{EQ}$; mA with mV gives Ω. $r_{be}$ is set by the Q-point, not a fixed constant; with a given β either $(1+\\beta)$ or $\\beta$ is used in practice, but do not drop the 200 Ω term.',
        ja: '$I_{EQ}$ には静的値を使い、mA と mV を組み合わせると Ω になります。$r_{be}$ は Q 点で決まるので固定値ではありません。β が与えられたとき $(1+\\beta)$ を使うのが正確ですが $\\beta$ で近似する場合もあり、200 Ω の項は忘れないでください。',
        ko: '$I_{EQ}$에는 정지값을 쓰고 mA와 mV를 맞추면 Ω가 됩니다. $r_{be}$는 Q점이 정하므로 고정 상수가 아닙니다. β가 주어지면 $(1+\\beta)$가 정확하지만 $\\beta$로 근사하기도 하며, 200 Ω 항은 빠뜨리지 마세요.',
      },
    },
    {
      title: { zh: '共射放大器指标', en: 'Common-emitter amplifier metrics', ja: '共エミッタ増幅回路の指標', ko: '공통 에미터 증폭기 지표' },
      tex: String.raw`A_v=-\frac{\beta(R_C\parallel R_L)}{r_{be}},\qquad R_i=R_b\parallel r_{be},\qquad R_o\approx R_C`,
      note: {
        zh: '负号表示反相；$R_b=R_{b1}\\parallel R_{b2}$。$R_E$ 未旁路时分母换为 $r_{be}+(1+\\beta)R_E$，且 $R_i=R_b\\parallel[r_{be}+(1+\\beta)R_E]$；共集 $A_v\\approx1$、$R_i=R_b\\parallel[r_{be}+(1+\\beta)(R_E\\parallel R_L)]$、$R_o$ 很小；共基 $A_v\\approx+\\beta(R_C\\parallel R_L)/r_{be}$、$R_i\\approx r_{be}/(1+\\beta)$。',
        en: 'The minus sign means inversion; $R_b=R_{b1}\\parallel R_{b2}$. With $R_E$ unbypassed, replace the denominator by $r_{be}+(1+\\beta)R_E$ and $R_i=R_b\\parallel[r_{be}+(1+\\beta)R_E]$. For CC, $A_v\\approx1$, $R_i=R_b\\parallel[r_{be}+(1+\\beta)(R_E\\parallel R_L)]$, and $R_o$ is small; for CB, $A_v\\approx+\\beta(R_C\\parallel R_L)/r_{be}$ and $R_i\\approx r_{be}/(1+\\beta)$.',
        ja: 'マイナスは反相を意味し、$R_b=R_{b1}\\parallel R_{b2}$ です。$R_E$ をバイパスしない場合は分母を $r_{be}+(1+\\beta)R_E$、$R_i=R_b\\parallel[r_{be}+(1+\\beta)R_E]$ とします。共コレクタは $A_v\\approx1$、$R_i=R_b\\parallel[r_{be}+(1+\\beta)(R_E\\parallel R_L)]$ で $R_o$ は小さく、共ベースは $A_v\\approx+\\beta(R_C\\parallel R_L)/r_{be}$、$R_i\\approx r_{be}/(1+\\beta)$ です。',
        ko: '음수 부호는 반상을 뜻하고 $R_b=R_{b1}\\parallel R_{b2}$입니다. $R_E$를 바이패스하지 않으면 분모를 $r_{be}+(1+\\beta)R_E$로, $R_i=R_b\\parallel[r_{be}+(1+\\beta)R_E]$로 바꿉니다. 공통 컬렉터는 $A_v\\approx1$, $R_i=R_b\\parallel[r_{be}+(1+\\beta)(R_E\\parallel R_L)]$이고 $R_o$가 작으며, 공통 베이스는 $A_v\\approx+\\beta(R_C\\parallel R_L)/r_{be}$, $R_i\\approx r_{be}/(1+\\beta)$입니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '音频与传感器小信号电压放大', en: 'Audio and sensor small-signal voltage amplifiers', ja: 'オーディオ・センサの小信号電圧増幅', ko: '오디오·센서 소신호 전압 증폭' },
      text: {
        zh: '话筒、压电传感器输出的毫伏级信号经共射级放大到伏级，靠分压偏置和旁路电容兼顾稳定 Q 点与高交流增益；多级放大器常用共射做中间增益级。',
        en: 'Millivolt signals from microphones or piezoelectric sensors are boosted to volts by common-emitter stages, with divider bias and a bypass capacitor balancing a stable Q-point against high AC gain. Multistage amplifiers use CE as the middle gain stage.',
        ja: 'マイクや圧電センサの mV 級信号を共エミッタ段で V 級まで増幅します。分圧バイアスとバイパスコンデンサで Q 点の安定性と交流利得を両立させます。多段増幅器では CE を中間利得段に使います。',
        ko: '마이크나 압전 센서의 mV급 신호를 공통 에미터 단으로 V급까지 증폭합니다. 분압 바이어스와 바이패스 커패시터로 Q점 안정성과 교류 이득을 함께 잡습니다. 다단 증폭기에서는 CE를 중간 이득단으로 씁니다.',
      },
    },
    {
      title: { zh: '模拟开关与继电器/LED 驱动', en: 'Switches and relay/LED drivers', ja: 'スイッチとリレー・LED ドライバ', ko: '스위치와 릴레이/LED 구동' },
      text: {
        zh: '让基极只工作在截止与饱和两态：$I_B=0$ 时管子断开（$V_{CE}\\approx V_{CC}$），注入足够 $I_B$ 时饱和导通（$V_{CE}\\approx0.2$ V）。微控制器 GPIO 经过基极电阻驱动 S8050，即可控制数十毫安的 LED 或经三极管驱动继电器线圈（感性负载要并续流二极管）。',
        en: 'Operate the base only in cutoff and saturation: with $I_B=0$ the device is off ($V_{CE}\\approx V_{CC}$), and with enough $I_B$ it saturates ($V_{CE}\\approx0.2$ V). A microcontroller GPIO driving an S8050 through a base resistor can switch tens of milliamps of LED current or a relay coil (add a flyback diode for inductive loads).',
        ja: 'ベースを遮断と飽和の 2 状態だけで使います。$I_B=0$ ならオフ（$V_{CE}\\approx V_{CC}$）、十分な $I_B$ を入れれば飽和（$V_{CE}\\approx0.2$ V）です。マイコンの GPIO からベース抵抗を介して S8050 を駆動すれば、数十 mA の LED やリレーコイルを制御できます（誘導性負荷にはフライバックダイオードを追加）。',
        ko: '베이스를 차단과 포화 두 상태로만 동작시킵니다. $I_B=0$이면 꺼지고($V_{CE}\\approx V_{CC}$), 충분한 $I_B$를 넣으면 포화됩니다($V_{CE}\\approx0.2$ V). 마이크로컨트롤러 GPIO가 베이스 저항을 통해 S8050을 구동하면 수십 mA의 LED나 릴레이 코일을 제어할 수 있습니다(유도성 부하에는 플라이백 다이오드를 추가).',
      },
    },
    {
      title: { zh: '射极跟随缓冲与互补推挽输出级', en: 'Emitter-follower buffers and complementary push-pull output stages', ja: 'エミッタフォロワバッファと相補プッシュプル出力段', ko: '이미터 팔로워 버퍼와 상보 푸시풀 출력단' },
      text: {
        zh: '共集（射极跟随器）输入电阻大、输出电阻小、电压增益接近 1，用来把高内阻信号源与低阻负载隔离；功率放大器的 OCL 输出级正是用 NPN/PNP 互补射极跟随器交替供流，实现大电流输出。',
        en: 'A common-collector emitter follower has high input resistance, low output resistance, and near-unity gain, isolating a high-impedance source from a low-impedance load. The OCL output stage of a power amplifier uses complementary NPN/PNP emitter followers alternately sourcing and sinking current to deliver high current.',
        ja: '共コレクタ（エミッタフォロワ）は入力抵抗が大きく出力抵抗が小さく、電圧利得はほぼ 1 なので、高インピーダンス信号源と低インピーダンス負荷を分離します。電力増幅器の OCL 出力段は NPN/PNP 相補エミッタフォロワが交互に電流を供給・吸い込みして大電流を取り出します。',
        ko: '공통 컬렉터(이미터 팔로워)는 입력 저항이 크고 출력 저항이 작으며 전압 이득이 거의 1이라 고임피던스 신호원과 저임피던스 부하를 분리합니다. 전력 증폭기의 OCL 출력단은 NPN/PNP 상보 이미터 팔로워가 번갈아 전류를 공급·흡수해 큰 전류를 내보냅니다.',
      },
    },
    {
      title: { zh: '电流镜与恒流源偏置', en: 'Current mirrors and constant-current biasing', ja: 'カレントミラーと定電流バイアス', ko: '전류 미러와 정전류 바이어스' },
      text: {
        zh: '两个匹配的 BJT 共基极、共发射极接成电流镜，只要两管同温同 $V_{CE}$，参考支路电流 $I_{REF}=(V_{CC}-V_{BE})/R$ 就被复制到输出支路，为运放差分对、有源负载和各级放大器提供稳定的直流偏置。',
        en: 'Two matched BJTs sharing a base and emitter form a current mirror: when both sit at the same temperature and similar $V_{CE}$, the reference current $I_{REF}=(V_{CC}-V_{BE})/R$ is copied to the output branch, biasing op-amp differential pairs, active loads, and amplifier stages.',
        ja: 'ベースとエミッタを共有する 2 個の整合した BJT でカレントミラーを作ります。同一温度・同程度の $V_{CE}$ なら、基準電流 $I_{REF}=(V_{CC}-V_{BE})/R$ が出力枝にコピーされ、オペアンプの差動対、能動負荷、各増幅段の直流バイアスを安定に供給します。',
        ko: '베이스와 이미터를 공유하는 짝맞춤 BJT 두 개로 전류 미러를 만듭니다. 같은 온도, 비슷한 $V_{CE}$이면 기준 전류 $I_{REF}=(V_{CC}-V_{BE})/R$가 출력 가지로 복사되어 연산증폭기 차동쌍, 능동 부하, 각 증폭단에 안정된 직류 바이어스를 제공합니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把 β 当常数、在饱和区硬套 $I_C=\\beta I_B$', en: 'Treating β as constant and forcing $I_C=\\beta I_B$ in saturation', ja: 'β を定数とみなし、飽和領域で $I_C=\\beta I_B$ を無理に使う', ko: 'β를 상수로 보고 포화 영역에서 $I_C=\\beta I_B$를 억지로 쓴다' },
      text: {
        zh: 'β 同型号可差数倍，还随温度和 $I_C$ 变化，设计偏置不能依赖精确 β。开关电路中 $I_C$ 由 $V_{CC}$、$R_C$ 和 $V_{CE(sat)}$ 决定；先假设放大区算出 $V_{CE}$，若低到饱和压降附近就改判饱和区，否则会算出“比饱和电流还大”的荒唐结果。',
        en: 'β varies several-fold between parts and with temperature and $I_C$, so a bias design must not rely on an exact β. In a switch, $I_C$ is set by $V_{CC}$, $R_C$, and $V_{CE(sat)}$; assume active mode, compute $V_{CE}$, and if it collapses to the saturation drop, switch to saturation — otherwise you obtain a collector current larger than the supply and resistor allow.',
        ja: 'β は同じ型番でも数倍ばらつき、温度や $I_C$ でも変わるので、バイアス設計を正確な β に頼ってはいけません。スイッチ回路では $I_C$ は $V_{CC}$・$R_C$・$V_{CE(sat)}$ で決まります。増幅領域と仮定して $V_{CE}$ を計算し、飽和電圧付近まで下がるなら飽和領域に切り替えます。そうしないと電源と抵抗が許す以上の不合理な電流を出すことになります。',
        ko: 'β는 같은 형번에서도 몇 배 차이가 나고 온도와 $I_C$에 따라서도 변하므로 바이어스 설계를 정확한 β에 기대면 안 됩니다. 스위치 회로에서 $I_C$는 $V_{CC}$, $R_C$, $V_{CE(sat)}$로 정해집니다. 증폭 영역으로 가정해 $V_{CE}$를 계산하고 포화 전압 근처까지 떨어지면 포화로 판정을 바꾸세요. 그렇지 않으면 전원과 저항이 허용하는 것보다 큰 이상한 전류가 나옵니다.',
      },
    },
    {
      title: { zh: '不先求 Q 点就套小信号公式、漏掉 200 Ω', en: 'Skipping the Q-point or dropping the 200 Ω term', ja: 'Q 点を求めずに小信号式を使う／200 Ω を忘れる', ko: 'Q점 없이 소신호 공식을 쓰거나 200 Ω 항을 빠뜨린다' },
      text: {
        zh: '$r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$ 里的 $I_{EQ}$ 必须来自直流分析，而且 $r_{be}$ 随 Q 点变，不能全题用一个固定值。只写 $(1+\\beta)26/I_{EQ}$ 会漏掉 $r_{bb\\prime}$，小电流时误差可达 10%–20%；$I_{EQ}$ 用 mA 时 26 mV 直接得 Ω，单位混用是另一个常见错误。',
        en: 'The $I_{EQ}$ in $r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$ must come from the DC analysis, and $r_{be}$ changes with the Q-point rather than staying a fixed number. Writing only $(1+\\beta)26/I_{EQ}$ drops $r_{bb\\prime}$, a 10%–20% error at low currents; with $I_{EQ}$ in mA, 26 mV directly yields ohms — unit mixing is another common slip.',
        ja: '$r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$ の $I_{EQ}$ は必ず直流解析から求め、$r_{be}$ は Q 点で変わるので問題全体で固定値にはできません。$(1+\\beta)26/I_{EQ}$ だけでは $r_{bb\\prime}$ を落とし、低電流では 10%〜20% の誤差になります。$I_{EQ}$ を mA で入れれば 26 mV はそのまま Ω になります。単位の混用もよくあるミスです。',
        ko: '$r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$의 $I_{EQ}$는 반드시 직류 해석에서 구해야 하고, $r_{be}$는 Q점에 따라 변하므로 문제 전체에서 고정값으로 쓸 수 없습니다. $(1+\\beta)26/I_{EQ}$만 쓰면 $r_{bb\\prime}$를 빠뜨려 저전류에서 10%~20% 오차가 납니다. $I_{EQ}$를 mA로 넣으면 26 mV가 바로 Ω가 되며, 단위 혼용도 흔한 실수입니다.',
      },
    },
    {
      title: { zh: 'Q 点过低/过高的失真方向记反、混淆三种组态', en: 'Mixing up clipping direction or the three configurations', ja: 'ひずみの向きや 3 つの構成を取り違える', ko: '왜곡 방향과 세 구성을 혼동한다' },
      text: {
        zh: 'NPN 共射电路 Q 点过低 → 截止失真，输出正半周顶部被削；Q 点过高 → 饱和失真，输出负半周底部被削。三种组态记住“共射反相、共集同相跟随、共基同相、高频、输入电阻小”，共集输入电阻最大、输出电阻最小，共基输入电阻最小，不要只看电压增益绝对值比较大。',
        en: 'In an NPN common-emitter stage, too low a Q-point gives cutoff distortion that clips the top of the positive output half-cycle; too high gives saturation distortion that clips the bottom of the negative half-cycle. Remember the configurations: CE inverts, CC follows non-inverting, CB is non-inverting with low input resistance — CC has the highest $R_i$ and lowest $R_o$, CB the lowest $R_i$; do not compare them by voltage gain alone.',
        ja: 'NPN 共エミッタ回路で Q 点が低すぎると遮断ひずみとなり、出力の正の半周期の上側が切れます。高すぎると飽和ひずみで、負の半周期の下側が切れます。構成は「CE は反相、CC は同相フォロワ、CB は同相で入力抵抗が小さい」と覚えます。CC は $R_i$ 最大・$R_o$ 最小、CB は $R_i$ 最小で、電圧利得の絶対値だけで比べてはいけません。',
        ko: 'NPN 공통 에미터 회로에서 Q점이 너무 낮으면 차단 왜곡으로 출력 양의 반주기 위쪽이 잘리고, 너무 높으면 포화 왜곡으로 음의 반주기 아래쪽이 잘립니다. 구성을 기억하세요. CE는 반상, CC는 동상 팔로워, CB는 동상이며 입력 저항이 작습니다. CC는 $R_i$ 최대·$R_o$ 최소, CB는 $R_i$ 최소이므로 전압 이득의 절댓값만으로 비교하면 안 됩니다.',
      },
    },
    {
      title: { zh: '忽视偏置极性、引脚顺序与温度漂移', en: 'Ignoring bias polarity, pin order, and thermal drift', ja: 'バイアス極性・ピン順・温度ドリフトを軽視する', ko: '바이어스 극성, 핀 순서, 온도 드리프트를 무시한다' },
      text: {
        zh: 'NPN 与 PNP 的电流方向和电源极性完全相反，PNP 放大时发射极电位最高、电流从 E 流入；S8050 与 S8550 引脚顺序相同并不代表可以直接替换而不改电源。固定偏置电路温度升高时 Q 点上移，实际产品常用分压偏置 + $R_E$ 或射极跟随缓冲，不能照搬只含固定偏置的电路。',
        en: 'NPN and PNP reverse every current direction and supply polarity; a PNP in the active region has its emitter highest and current entering E. The fact that S8050 and S8550 may share a pin order does not mean you can swap them without reversing supplies. Fixed bias drifts upward with temperature, so real designs use divider bias with $R_E$ or buffers rather than copying a bare fixed-bias circuit.',
        ja: 'NPN と PNP では電流の向きも電源極性もすべて逆で、PNP の増幅時はエミッタが最高電位になり E から電流が入ります。S8050 と S8550 のピン順が同じでも、電源を変えずに差し替えられるわけではありません。固定バイアスは温度上昇で Q 点が上がるため、実製品では分圧バイアス＋$R_E$ やバッファを使い、固定バイアスだけの回路をそのまま真似しません。',
        ko: 'NPN과 PNP는 전류 방향과 전원 극성이 모두 반대이며, PNP 증폭 시 이미터가 가장 높은 전위이고 E로 전류가 들어옵니다. S8050과 S8550의 핀 순서가 같다고 해서 전원을 바꾸지 않고 그대로 바꿔 끼울 수 있는 것은 아닙니다. 고정 바이어스는 온도가 오르면 Q점이 위로 이동하므로 실제 제품은 분압 바이어스 + $R_E$나 버퍼를 쓰며 고정 바이어스만 쓰는 회로를 그대로 복사하지 않습니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '三区判据背成一句话：放大“发射结正偏、集电结反偏”；饱和“两结正偏、$V_{CE}\\approx0.2\\sim0.3$ V”；截止“发射结未导通、$I_B\\approx0$、$V_{CE}\\approx V_{CC}$”。',
      '$I_C=\\beta I_B$、$I_E=(1+\\beta)I_B$、$\\alpha=\\beta/(1+\\beta)$ 只在放大区成立；计算题先假设放大区，算出 $V_{CE}$ 后再校验，饱和时改用 $I_C=(V_{CC}-V_{CE(sat)})/(R_C+R_E)$。',
      '小信号参数必须由 Q 点计算：$r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$，$g_m=I_{CQ}/26\\ \\mathrm{mV}$；共射 $A_v=-\\beta(R_C\\parallel R_L)/r_{be}$，$R_E$ 未旁路时分母为 $r_{be}+(1+\\beta)R_E$。',
      '三种组态对比：共射反相、增益最大，做中间级；共集同相、$A_v\\approx1$、$R_i$ 最大 $R_o$ 最小，做缓冲/输出级；共基同相、$R_i$ 最小，做高频/宽带；BJT/MOSFET 简答按控制方式、载流子、输入电阻、转移特性、热稳定性/集成度分点答。',
    ],
    en: [
      'Memorize the three regions in one line: active = emitter junction forward, collector junction reverse; saturation = both forward with $V_{CE}\\approx0.2\\sim0.3$ V; cutoff = emitter junction off, $I_B\\approx0$, $V_{CE}\\approx V_{CC}$.',
      '$I_C=\\beta I_B$, $I_E=(1+\\beta)I_B$, and $\\alpha=\\beta/(1+\\beta)$ hold only in the active region. In a DC problem assume active, compute $V_{CE}$, then check; if saturated, use $I_C=(V_{CC}-V_{CE(sat)})/(R_C+R_E)$ instead.',
      'Small-signal parameters come from the Q-point: $r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$ and $g_m=I_{CQ}/26\\ \\mathrm{mV}$. Common emitter: $A_v=-\\beta(R_C\\parallel R_L)/r_{be}$; with $R_E$ unbypassed the denominator becomes $r_{be}+(1+\\beta)R_E$.',
      'Compare configurations: CE inverts with the highest voltage gain (middle stage); CC is non-inverting, $A_v\\approx1$, highest $R_i$ and lowest $R_o$ (buffer/output); CB is non-inverting with the lowest $R_i$ (high frequency). For BJT versus MOSFET short answers, list control type, carriers, input resistance, transfer law, thermal stability/integration, and uses.',
    ],
    ja: [
      '3 領域の条件は一行で覚えます。増幅は「エミッタ接合順バイアス、コレクタ接合逆バイアス」、飽和は「両接合順バイアス、$V_{CE}\\approx0.2\\sim0.3$ V」、遮断は「エミッタ接合オフ、$I_B\\approx0$、$V_{CE}\\approx V_{CC}$」。',
      '$I_C=\\beta I_B$、$I_E=(1+\\beta)I_B$、$\\alpha=\\beta/(1+\\beta)$ は増幅領域でのみ成立します。計算問題はまず増幅領域と仮定して $V_{CE}$ を求め、後で検証します。飽和なら $I_C=(V_{CC}-V_{CE(sat)})/(R_C+R_E)$ に切り替えます。',
      '小信号パラメータは Q 点から計算します：$r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$、$g_m=I_{CQ}/26\\ \\mathrm{mV}$。共エミッタは $A_v=-\\beta(R_C\\parallel R_L)/r_{be}$ で、$R_E$ をバイパスしない場合の分母は $r_{be}+(1+\\beta)R_E$ です。',
      '構成の比較：CE は反相で電圧利得最大（中間段）、CC は同相で $A_v\\approx1$、$R_i$ 最大・$R_o$ 最小（バッファ・出力段）、CB は同相で $R_i$ 最小（高周波）。BJT と MOSFET の記述問題は制御方式・キャリア・入力抵抗・伝達特性・温度安定性と集積度・用途を箇条書きにします。',
    ],
    ko: [
      '세 영역의 조건은 한 줄로 외웁니다. 증폭은 ‘이미터 접합 순방향, 컬렉터 접합 역방향’, 포화는 ‘두 접합 순방향, $V_{CE}\\approx0.2\\sim0.3$ V’, 차단은 ‘이미터 접합 오프, $I_B\\approx0$, $V_{CE}\\approx V_{CC}$’입니다.',
      '$I_C=\\beta I_B$, $I_E=(1+\\beta)I_B$, $\\alpha=\\beta/(1+\\beta)$는 증폭 영역에서만 성립합니다. 계산 문제는 먼저 증폭 영역으로 가정해 $V_{CE}$를 구하고 검증한 뒤, 포화이면 $I_C=(V_{CC}-V_{CE(sat)})/(R_C+R_E)$로 바꿉니다.',
      '소신호 파라미터는 Q점에서 계산합니다. $r_{be}=200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$, $g_m=I_{CQ}/26\\ \\mathrm{mV}$입니다. 공통 에미터는 $A_v=-\\beta(R_C\\parallel R_L)/r_{be}$이고 $R_E$를 바이패스하지 않으면 분모가 $r_{be}+(1+\\beta)R_E$가 됩니다.',
      '구성 비교: CE는 반상이며 전압 이득 최대(중간단), CC는 동상에 $A_v\\approx1$, $R_i$ 최대·$R_o$ 최소(버퍼·출력단), CB는 동상이며 $R_i$ 최소(고주파)입니다. BJT와 MOSFET 서술 문제는 제어 방식, 캐리어, 입력 저항, 전달 특성, 열 안정성/집적도, 용도 순으로 항목화하세요.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '某 NPN 管工作在放大区，β=100，基极电流 $I_B=20\\ \\mu\\mathrm{A}$，则发射极电流 $I_E$ 为？',
        en: 'An NPN transistor operates in the active region with β=100 and base current $I_B=20\\ \\mu\\mathrm{A}$. Its emitter current $I_E$ is:',
        ja: 'NPN トランジスタが増幅領域で β=100、ベース電流 $I_B=20\\ \\mu\\mathrm{A}$ のとき、エミッタ電流 $I_E$ は？',
        ko: 'NPN 트랜지스터가 증폭 영역에서 β=100, 베이스 전류 $I_B=20\\ \\mu\\mathrm{A}$일 때 이미터 전류 $I_E$는?',
      },
      options: {
        zh: ['2.00 mA', '2.02 mA', '1.98 mA', '0.20 mA'],
        en: ['2.00 mA', '2.02 mA', '1.98 mA', '0.20 mA'],
        ja: ['2.00 mA', '2.02 mA', '1.98 mA', '0.20 mA'],
        ko: ['2.00 mA', '2.02 mA', '1.98 mA', '0.20 mA'],
      },
      answer: 1,
      explain: {
        zh: '$I_C=\\beta I_B=100\\times20\\ \\mu\\mathrm{A}=2.00$ mA，所以 $I_E=(1+\\beta)I_B=101\\times20\\ \\mu\\mathrm{A}=2.02$ mA，也等于 $I_C+I_B$。2.00 mA 漏掉了基极电流；1.98 mA 错用 $(\\beta-1)I_B$；0.20 mA 把 β 误当成 10。',
        en: '$I_C=\\beta I_B=100\\times20\\ \\mu\\mathrm{A}=2.00$ mA, so $I_E=(1+\\beta)I_B=101\\times20\\ \\mu\\mathrm{A}=2.02$ mA, which also equals $I_C+I_B$. 2.00 mA forgets the base current; 1.98 mA wrongly uses $(\\beta-1)I_B$; 0.20 mA treats β as 10.',
        ja: '$I_C=\\beta I_B=100\\times20\\ \\mu\\mathrm{A}=2.00$ mA なので、$I_E=(1+\\beta)I_B=101\\times20\\ \\mu\\mathrm{A}=2.02$ mA です（$I_C+I_B$ に等しい）。2.00 mA はベース電流を忘れた値、1.98 mA は $(\\beta-1)I_B$ を誤用した値、0.20 mA は β を 10 と取り違えた値です。',
        ko: '$I_C=\\beta I_B=100\\times20\\ \\mu\\mathrm{A}=2.00$ mA이므로 $I_E=(1+\\beta)I_B=101\\times20\\ \\mu\\mathrm{A}=2.02$ mA이며 $I_C+I_B$와 같습니다. 2.00 mA는 베이스 전류를 빠뜨린 값, 1.98 mA는 $(\\beta-1)I_B$를 잘못 쓴 값, 0.20 mA는 β를 10으로 착각한 값입니다.',
      },
    },
    {
      question: {
        zh: 'NPN 开关电路：$V_{CC}=12$ V，$R_C=3$ kΩ，$I_B=50\\ \\mu\\mathrm{A}$，β=100，$V_{CE(sat)}\\approx0.2$ V。该管工作在哪个区，$I_C$ 约为？',
        en: 'NPN switching circuit: $V_{CC}=12$ V, $R_C=3$ kΩ, $I_B=50\\ \\mu\\mathrm{A}$, β=100, $V_{CE(sat)}\\approx0.2$ V. Which region is the transistor in, and what is $I_C$?',
        ja: 'NPN スイッチ回路：$V_{CC}=12$ V、$R_C=3$ kΩ、$I_B=50\\ \\mu\\mathrm{A}$、β=100、$V_{CE(sat)}\\approx0.2$ V。動作領域と $I_C$ は？',
        ko: 'NPN 스위치 회로: $V_{CC}=12$ V, $R_C=3$ kΩ, $I_B=50\\ \\mu\\mathrm{A}$, β=100, $V_{CE(sat)}\\approx0.2$ V. 동작 영역과 $I_C$는?',
      },
      options: {
        zh: ['饱和区，$I_C\\approx3.93$ mA', '放大区，$I_C=5$ mA', '截止区，$I_C\\approx0$', '饱和区，$I_C=5$ mA'],
        en: ['Saturation, $I_C\\approx3.93$ mA', 'Active, $I_C=5$ mA', 'Cutoff, $I_C\\approx0$', 'Saturation, $I_C=5$ mA'],
        ja: ['飽和領域、$I_C\\approx3.93$ mA', '増幅領域、$I_C=5$ mA', '遮断領域、$I_C\\approx0$', '飽和領域、$I_C=5$ mA'],
        ko: ['포화 영역, $I_C\\approx3.93$ mA', '증폭 영역, $I_C=5$ mA', '차단 영역, $I_C\\approx0$', '포화 영역, $I_C=5$ mA'],
      },
      answer: 0,
      explain: {
        zh: '先假设放大区：$I_C=\\beta I_B=100\\times50\\ \\mu\\mathrm{A}=5$ mA，则 $R_C$ 上需降 $5\\ \\mathrm{mA}\\times3\\ \\mathrm{kΩ}=15$ V，超过 $V_{CC}=12$ V，不可能，故进入饱和区。饱和时 $I_C=(V_{CC}-V_{CE(sat)})/R_C=(12-0.2)/3\\ \\mathrm{kΩ}=3.93$ mA，小于 $\\beta I_B=5$ mA，符合 $I_C<\\beta I_B$。选“放大区 5 mA”忽略了电源电压限制；选“饱和区 5 mA”违反了饱和区 $I_C<\\beta I_B$；选截止区则无视了 $I_B=50\\ \\mu\\mathrm{A}$ 的驱动。',
        en: 'Assume active first: $I_C=\\beta I_B=100\\times50\\ \\mu\\mathrm{A}=5$ mA would drop $5\\ \\mathrm{mA}\\times3\\ \\mathrm{kΩ}=15$ V across $R_C$, more than $V_{CC}=12$ V, which is impossible, so the device saturates. In saturation $I_C=(V_{CC}-V_{CE(sat)})/R_C=(12-0.2)/3\\ \\mathrm{kΩ}=3.93$ mA, below $\\beta I_B=5$ mA, consistent with $I_C<\\beta I_B$. Choosing active at 5 mA ignores the supply limit; choosing saturation at 5 mA violates $I_C<\\beta I_B$; choosing cutoff ignores the $50\\ \\mu\\mathrm{A}$ base drive.',
        ja: 'まず増幅領域と仮定すると $I_C=\\beta I_B=100\\times50\\ \\mu\\mathrm{A}=5$ mA で、$R_C$ に $5\\ \\mathrm{mA}\\times3\\ \\mathrm{kΩ}=15$ V が必要となり $V_{CC}=12$ V を超えるため不可能です。よって飽和領域です。飽和時は $I_C=(V_{CC}-V_{CE(sat)})/R_C=(12-0.2)/3\\ \\mathrm{kΩ}=3.93$ mA で $\\beta I_B=5$ mA より小さく、$I_C<\\beta I_B$ を満たします。「増幅領域 5 mA」は電源電圧の制限を無視し、「飽和領域 5 mA」は $I_C<\\beta I_B$ に反し、遮断領域は $I_B=50\\ \\mu\\mathrm{A}$ の駆動を無視しています。',
        ko: '먼저 증폭 영역으로 가정하면 $I_C=\\beta I_B=100\\times50\\ \\mu\\mathrm{A}=5$ mA가 되어 $R_C$에 $5\\ \\mathrm{mA}\\times3\\ \\mathrm{kΩ}=15$ V가 걸려야 하는데 $V_{CC}=12$ V를 넘으므로 불가능합니다. 따라서 포화 영역입니다. 포화 시 $I_C=(V_{CC}-V_{CE(sat)})/R_C=(12-0.2)/3\\ \\mathrm{kΩ}=3.93$ mA로 $\\beta I_B=5$ mA보다 작아 $I_C<\\beta I_B$를 만족합니다. ‘증폭 영역 5 mA’는 전원 전압 한계를 무시했고, ‘포화 영역 5 mA’는 $I_C<\\beta I_B$에 어긋나며, 차단 영역은 $I_B=50\\ \\mu\\mathrm{A}$ 구동을 무시한 것입니다.',
      },
    },
    {
      question: {
        zh: '某放大电路中 β=100，静态发射极电流 $I_{EQ}=1$ mA，按常用公式 $r_{be}\\approx200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$，其 $r_{be}$ 约为？',
        en: 'In an amplifier with β=100 and quiescent emitter current $I_{EQ}=1$ mA, using $r_{be}\\approx200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$, $r_{be}$ is about:',
        ja: 'ある増幅回路で β=100、静的エミッタ電流 $I_{EQ}=1$ mA のとき、$r_{be}\\approx200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$ による $r_{be}$ はおよそ？',
        ko: '어떤 증폭 회로에서 β=100, 정지 이미터 전류 $I_{EQ}=1$ mA일 때 $r_{be}\\approx200\\ \\Omega+(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$에 따른 $r_{be}$는 약 얼마일까요?',
      },
      options: {
        zh: ['200 Ω', '2.63 kΩ', '26 kΩ', '2.83 kΩ'],
        en: ['200 Ω', '2.63 kΩ', '26 kΩ', '2.83 kΩ'],
        ja: ['200 Ω', '2.63 kΩ', '26 kΩ', '2.83 kΩ'],
        ko: ['200 Ω', '2.63 kΩ', '26 kΩ', '2.83 kΩ'],
      },
      answer: 3,
      explain: {
        zh: '$r_{be}=200+101\\times26\\ \\mathrm{mV}/1\\ \\mathrm{mA}=200+2626=2826\\ \\Omega\\approx2.83$ kΩ。2.63 kΩ 只算了 $(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$ 而漏掉 $r_{bb\\prime}=200\\ \\Omega$；200 Ω 只是基区体电阻；26 kΩ 是把 $26\\ \\mathrm{mV}/1\\ \\mathrm{mA}=26\\ \\Omega$ 直接当成结果或点错小数点。',
        en: '$r_{be}=200+101\\times26\\ \\mathrm{mV}/1\\ \\mathrm{mA}=200+2626=2826\\ \\Omega\\approx2.83$ kΩ. 2.63 kΩ includes only $(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$ and omits $r_{bb\\prime}=200\\ \\Omega$; 200 Ω is only the base spreading resistance; 26 kΩ misplaces the decimal after $26\\ \\mathrm{mV}/1\\ \\mathrm{mA}=26\\ \\Omega$.',
        ja: '$r_{be}=200+101\\times26\\ \\mathrm{mV}/1\\ \\mathrm{mA}=200+2626=2826\\ \\Omega\\approx2.83$ kΩ です。2.63 kΩ は $(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$ だけを計算して $r_{bb\\prime}=200\\ \\Omega$ を落とした値、200 Ω はベース広がり抵抗のみ、26 kΩ は $26\\ \\mathrm{mV}/1\\ \\mathrm{mA}=26\\ \\Omega$ の桁を誤った値です。',
        ko: '$r_{be}=200+101\\times26\\ \\mathrm{mV}/1\\ \\mathrm{mA}=200+2626=2826\\ \\Omega\\approx2.83$ kΩ입니다. 2.63 kΩ은 $(1+\\beta)26\\ \\mathrm{mV}/I_{EQ}$만 계산하고 $r_{bb\\prime}=200\\ \\Omega$를 빠뜨린 값, 200 Ω은 베이스 확산 저항만, 26 kΩ은 $26\\ \\mathrm{mV}/1\\ \\mathrm{mA}=26\\ \\Omega$의 자릿수를 잘못 잡은 값입니다.',
      },
    },
  ],
  related: ['diode', 'mosfet', 'jfet', 'opamp', 'current-source'],
  lab: { engine: 'bjt' },
  model3d: { kind: 'to92', label: 'S8050', pins: 3, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '模拟电子技术 · 第5章 双极结型三极管及其放大电路',
    '模拟电子技术 · 第7章 模拟集成电路（电流镜与差分放大电路）',
    '核心讲义 · 模电 一、半导体器件与二极管（1.3 BJT 与 MOSFET：工作区、方程与识别）',
    '核心讲义 · 模电 二、基本放大电路：从 Q 点到 Av、Ri、Ro（2.2 共射放大电路与 H 参数小信号模型）',
  ],
};

export default bjt;
