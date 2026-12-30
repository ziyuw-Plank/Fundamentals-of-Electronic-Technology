import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'jfet',
  course: 'analog',
  category: 'transistor',
  chapter: 'analog-4',
  order: 11,
  level: 'advanced',
  name: {
    zh: '结型场效应管（JFET）',
    en: 'Junction Field-Effect Transistor (JFET)',
    ja: '接合形電界効果トランジスタ（JFET）',
    ko: '접합형 전계효과 트랜지스터(JFET)',
  },
  alias: {
    zh: 'JFET / 结型场效应管 / 耗尽型场效应管',
    en: 'JFET / Junction FET / Depletion-mode FET',
    ja: 'JFET / 接合形 FET / 接合型電界効果トランジスタ',
    ko: 'JFET / 접합형 FET / 공핍형 전계효과 트랜지스터',
  },
  symbol: 'jfet',
  tagline: {
    zh: '一根被电压“夹住”的导电沟道：反偏栅极就能控制电流，输入电阻高到几乎不取电流。',
    en: 'A conducting channel pinched by a reverse-biased gate: voltage controls the current while the input draws almost nothing.',
    ja: '逆バイアスしたゲートで導電チャネルを「つまむ」素子。電圧で電流を制御し、入力側はほとんど電流を取らないのが特長です。',
    ko: '역바이어스된 게이트로 전도 채널을 ‘조이는’ 소자. 전압으로 전류를 제어하며 입력 측은 전류를 거의 끌어오지 않습니다.',
  },
  analogy: {
    zh: '把 JFET 的沟道想成一根连接漏极和源极的橡胶水管，栅极就像从两侧把水管向内压扁的手（更准确地说，是反偏 PN 结的耗尽层在向沟道内部扩展）。栅极电压越负，耗尽层越厚，等于手越用力，水管越扁，水流（漏极电流）越小；压到沟道完全闭合，就是夹断。妙处在于这只“手”隔着反偏的 PN 结施压，几乎不拿走管里的水，所以栅极本身几乎不耗电流。',
    en: 'Think of the JFET channel as a rubber hose between drain and source, and the gate as fingers squeezing it from the sides (more precisely, the depletion layer of a reverse-biased PN junction pushing into the channel). The more negative the gate voltage, the wider the depletion layer and the tighter the squeeze, so less water (drain current) gets through; squeeze it fully shut and the channel is pinched off. Crucially, the fingers push through a reverse-biased junction and barely take any water themselves, which is why the gate draws almost no current.',
    ja: 'JFET のチャネルを、ドレインとソースをつなぐゴムホースだと考えてください。ゲートは、そのホースを両側から押しつぶす手（正確には、逆バイアスされた PN 接合の空乏層がチャネルの内側へ広がる働き）です。ゲート電圧がより負になるほど空乏層が厚くなって強く握られ、水（ドレイン電流）が減ります。完全に閉じ切ればピンチオフです。しかもこの「手」は逆バイアスの PN 接合越しに押しているだけでホースの中の水をほとんど奪わないため、ゲート自身にはほとんど電流が流れません。',
    ko: 'JFET의 채널을 드레인과 소스를 잇는 고무 호스라고 생각해 보세요. 게이트는 그 호스를 양쪽에서 눌러 납작하게 만드는 손(정확히는 역바이어스된 PN 접합의 공핍층이 채널 안쪽으로 넓어지는 작용)입니다. 게이트 전압이 더 음이 될수록 공핍층이 두꺼워져 더 세게 조이고, 물(드레인 전류)은 줄어듭니다. 채널이 완전히 닫히면 핀치오프입니다. 게다가 이 ‘손’은 역바이어스된 PN 접합을 통해 미는 것뿐이라 호스 속 물을 거의 가져가지 않으므로 게이트 자체에는 전류가 거의 흐르지 않습니다.',
  },
  overview: {
    zh: '结型场效应管（JFET）是用反向偏置的 PN 结控制导电沟道宽度的三端电压控制器件，分 N 沟道和 P 沟道两类，正常工作时栅-沟道 PN 结不能正偏。它是“常开”的耗尽型器件：$v_{GS}=0$ 时沟道已经存在，漏极电流为饱和漏极电流 $I_{DSS}$；加反向栅压使耗尽层变宽、沟道变窄，直到 $v_{GS}=V_P$（夹断电压，N 沟道为负）时 $i_D$ 降到零，恒流区服从平方律 $i_D=I_{DSS}(1-v_{GS}/V_P)^2$。由于栅极几乎不取电流，低频输入电阻可达 $10^7$–$10^9\\ \\Omega$ 量级（远大于 BJT，但一般不如绝缘栅的 MOSFET），同时噪声低、热稳定性好，常用于电容麦克风、压电传感器、电吉他拾音器等超高输入阻抗前置放大器、低噪声模拟前端和恒流源。关键限制是：栅源电压极性绝不能接反，否则 PN 结正偏、栅流剧增，会造成失真甚至损坏；另外 $I_{DSS}$ 与 $V_P$ 的器件离散性很大，实际电路必须靠源极电阻等负反馈来稳定 Q 点。',
    en: 'A junction field-effect transistor (JFET) is a three-terminal voltage-controlled device in which a reverse-biased PN junction widens or narrows the conducting channel. It comes in N-channel and P-channel versions, and in normal operation the gate–channel junction must never become forward-biased. It is a “normally on” depletion-mode device: at $v_{GS}=0$ a channel already exists and the drain current equals the saturation current $I_{DSS}$; making the gate more negative widens the depletion layer until the channel pinches off at $v_{GS}=V_P$ (negative for N-channel), and in saturation the current follows the square law $i_D=I_{DSS}(1-v_{GS}/V_P)^2$. Because the gate draws almost no current, the input resistance is enormous — typically $10^7$–$10^9\\ \\Omega$, far above a BJT though usually below an insulated-gate MOSFET — and noise is low, which puts JFETs in high-impedance preamplifiers (condenser microphones, piezoelectric sensors, instrument pickups), low-noise analog front ends, and constant-current sources. The key caveats: never apply the gate–source voltage with the wrong polarity, or the gate junction becomes forward-biased and draws heavy current; and because $I_{DSS}$ and $V_P$ vary widely from part to part, practical bias circuits rely on source degeneration to stabilize the Q-point.',
    ja: '接合形電界効果トランジスタ（JFET）は、逆バイアスした PN 接合の空乏層で導電チャネルの幅を制御する 3 端子の電圧制御素子で、N チャネル形と P チャネル形があります。通常動作では、ゲート・チャネル間の PN 接合を順バイアスにしてはいけません。JFET は「ノーマリオン」のディプレッション形（消耗形）で、$v_{GS}=0$ でもチャネルが存在し、ドレイン電流は飽和ドレイン電流 $I_{DSS}$ になります。ゲートをより負にすると空乏層が広がってチャネルが細くなり、$v_{GS}=V_P$（ピンチオフ電圧、N チャネルでは負）で $i_D$ が 0 になります。飽和領域では $i_D=I_{DSS}(1-v_{GS}/V_P)^2$ の二乗則に従います。ゲート電流がほとんど流れないため入力抵抗は非常に大きく、$10^7$〜$10^9\\ \\Omega$ 程度（BJT よりはるかに大きく、絶縁ゲートの MOSFET には一般に及びません）で、雑音も低いという特長があります。そのため、コンデンサマイクや圧電センサ、楽器のピックアップなどの高入力インピーダンス前置増幅器、低雑音アナログフロントエンド、定電流源に使われます。注意点は、ゲート・ソース間電圧の極性を誤ると PN 接合が順バイアスされてゲート電流が急増し、歪みや破損の原因になること、そして $I_{DSS}$ や $V_P$ の部品ばらつきが大きいため、実際の回路ではソース抵抗による負帰還で Q 点を安定させる必要があることです。',
    ko: '접합형 전계효과 트랜지스터(JFET)는 역바이어스된 PN 접합의 공핍층으로 전도 채널의 폭을 제어하는 3단자 전압 제어 소자이며, N채널형과 P채널형이 있습니다. 정상 동작에서는 게이트-채널 PN 접합이 순방향 바이어스가 되어서는 안 됩니다. JFET는 ‘노멀리 온(normally on)’ 소자인 공핍형(디플리션형) 소자로, $v_{GS}=0$일 때도 채널이 있어 드레인 전류가 포화 드레인 전류 $I_{DSS}$가 됩니다. 게이트 전압을 더 음으로 만들면 공핍층이 넓어져 채널이 좁아지고, $v_{GS}=V_P$(핀치오프 전압, N채널은 음수)에서 $i_D$가 0이 됩니다. 포화 영역에서는 $i_D=I_{DSS}(1-v_{GS}/V_P)^2$의 제곱 법칙을 따릅니다. 게이트 전류가 거의 흐르지 않아 입력 저항이 대단히 크며($10^7$~$10^9\\ \\Omega$ 정도, BJT보다 훨씬 크고 절연 게이트인 MOSFET에는 보통 미치지 못함), 잡음도 낮습니다. 그래서 콘덴서 마이크, 압전 센서, 악기 픽업 같은 고입력 임피던스 전치증폭기와 저잡음 아날로그 프런트엔드, 정전류원에 쓰입니다. 주의할 점은 게이트-소스 전압 극성을 잘못 걸면 PN 접합이 순방향 바이어스되어 게이트 전류가 급증하고 왜곡이나 파손으로 이어질 수 있다는 것, 그리고 $I_{DSS}$와 $V_P$의 부품 편차가 커서 실제 회로에서는 소스 저항에 의한 부귀환으로 Q점을 안정화해야 한다는 것입니다.',
  },
  principle: [
    {
      title: {
        zh: '① 结构与偏置：反偏 PN 结“挤压”导电沟道',
        en: '① Structure and bias: a reverse-biased PN junction squeezes the channel',
        ja: '① 構造とバイアス：逆バイアス PN 接合がチャネルを押し広げる',
        ko: '① 구조와 바이어스: 역바이어스 PN 접합이 채널을 조여든다',
      },
      text: {
        zh: 'N 沟道 JFET 在漏极 D 与源极 S 之间有一条 n 型导电沟道，两侧的 p 型栅区连在一起引出栅极 G，栅极与沟道之间构成一个 PN 结。正常放大时这个 PN 结必须反向偏置：N 沟道要求 $v_{GS}\\le 0$（栅极电位不高于源极），P 沟道则要求 $v_{GS}\\ge 0$。反偏电压越大，耗尽层越向沟道内部扩展，沟道越窄、电阻越大；由于 PN 结反偏，栅极电流 $i_G\\approx 0$，低频输入电阻可达 $10^7$–$10^9\\ \\Omega$ 以上。设计时第一件事就是检查偏置极性：N 沟道栅极一旦比源极正约 0.5–0.7 V 以上，栅-沟道结就正偏导通，栅极不再“几乎不取电流”。',
        en: 'An N-channel JFET has an n-type conducting channel between drain D and source S, with p-type gate regions on both sides tied together to form the gate G; gate and channel make one PN junction. For normal amplification this junction must be reverse-biased: an N-channel part needs $v_{GS}\\le 0$ (gate not above source), while a P-channel part needs $v_{GS}\\ge 0$. A larger reverse voltage pushes the depletion layer farther into the channel, narrowing it and raising its resistance; because the junction is reverse-biased, the gate current is $i_G\\approx 0$ and the low-frequency input resistance reaches $10^7$–$10^9\\ \\Omega$ or more. The first design check is bias polarity: once an N-channel gate sits about 0.5–0.7 V above its source, the gate–channel junction becomes forward-biased and the gate stops drawing almost zero current.',
        ja: 'N チャネル JFET は、ドレイン D とソース S の間に n 型の導電チャネルを持ち、両側の p 型ゲート領域をまとめてゲート G として引き出しています。ゲートとチャネルの間には 1 つの PN 接合があります。通常の増幅ではこの PN 接合を逆バイアスする必要があり、N チャネル形では $v_{GS}\\le 0$（ゲートがソースより高くならない）、P チャネル形では $v_{GS}\\ge 0$ が条件です。逆バイアス電圧が大きいほど空乏層がチャネルの内側へ広がり、チャネルが細くなって抵抗が増します。PN 接合が逆バイアスなのでゲート電流は $i_G\\approx 0$ で、低周波入力抵抗は $10^7$〜$10^9\\ \\Omega$ 以上に達します。設計でまず確認するのはバイアス極性です。N チャネルのゲートがソースより 0.5〜0.7 V 以上高くなるとゲート・チャネル接合が順バイアスになり、「ほとんど電流を取らない」という前提が崩れます。',
        ko: 'N채널 JFET는 드레인 D와 소스 S 사이에 n형 전도 채널이 있고, 양쪽의 p형 게이트 영역을 하나로 묶어 게이트 G로 끌어냅니다. 게이트와 채널 사이에는 PN 접합 하나가 있습니다. 정상적인 증폭을 위해서는 이 PN 접합이 역바이어스되어야 하며, N채널은 $v_{GS}\\le 0$(게이트가 소스보다 높지 않음), P채널은 $v_{GS}\\ge 0$이 조건입니다. 역바이어스 전압이 클수록 공핍층이 채널 안쪽으로 넓어져 채널이 좁아지고 저항이 커집니다. PN 접합이 역바이어스이므로 게이트 전류는 $i_G\\approx 0$이고 저주파 입력 저항은 $10^7$~$10^9\\ \\Omega$ 이상에 달합니다. 설계에서 가장 먼저 확인할 것은 바이어스 극성입니다. N채널 게이트가 소스보다 0.5~0.7 V 이상 높아지면 게이트-채널 접합이 순방향 바이어스되어 ‘게이트 전류가 거의 없다’는 전제가 무너집니다.',
      },
    },
    {
      title: {
        zh: '② 三个工作区：截止、可变电阻区与恒流（饱和）区',
        en: '② Three regions: cutoff, variable-resistance (ohmic), and constant-current (saturation)',
        ja: '② 3 つの動作領域：遮断・可変抵抗（オーミック）・定電流（飽和）',
        ko: '② 세 가지 동작 영역: 차단, 가변 저항(옴성), 정전류(포화)',
      },
      text: {
        zh: '看输出特性 $i_D$–$v_{DS}$：当 $v_{GS}\\le V_P$ 时沟道完全夹断，$i_D=0$，这是截止区（N 沟道 $V_P<0$）。当 $v_{GS}>V_P$ 且 $v_{DS}<v_{GS}-V_P$ 时，漏端尚未预夹断，沟道像一个受 $v_{GS}$ 控制的可变电阻，$i_D$ 随 $v_{DS}$ 近似线性上升，这是可变电阻区（欧姆区），可用于压控衰减或自动增益控制。当 $v_{GS}>V_P$ 且 $v_{DS}\\ge v_{GS}-V_P$（等价于 $v_{GD}=v_{GS}-v_{DS}\\le V_P$）时，漏端附近出现预夹断，继续增大 $v_{DS}$ 只让夹断区略微加长，$i_D$ 几乎只由 $v_{GS}$ 决定，这就是恒流区（饱和区、放大区）。判断能否用平方律公式之前，一定先核对这个不等式；例如 $V_P=-4$ V、$v_{GS}=-1$ V 时，需要 $v_{DS}\\ge 3$ V 才进入饱和区。',
        en: 'Look at the $i_D$–$v_{DS}$ output curves. When $v_{GS}\\le V_P$ the channel is fully pinched off and $i_D=0$: cutoff (for N-channel, $V_P<0$). When $v_{GS}>V_P$ and $v_{DS}<v_{GS}-V_P$, the drain end is not yet pinched off and the channel behaves like a voltage-controlled resistor, with $i_D$ rising roughly linearly with $v_{DS}$: this is the variable-resistance (ohmic) region, useful for voltage-controlled attenuators and automatic gain control. When $v_{GS}>V_P$ and $v_{DS}\\ge v_{GS}-V_P$ (equivalently $v_{GD}=v_{GS}-v_{DS}\\le V_P$), pre-pinch-off reaches the drain end; further increases in $v_{DS}$ only lengthen the pinched zone slightly, so $i_D$ is set almost entirely by $v_{GS}$. That is the constant-current (saturation or amplification) region. Always check this inequality before applying the square-law formula: with $V_P=-4$ V and $v_{GS}=-1$ V, saturation requires $v_{DS}\\ge 3$ V.',
        ja: '出力特性 $i_D$–$v_{DS}$ を見ましょう。$v_{GS}\\le V_P$ ではチャネルが完全にピンチオフし、$i_D=0$ の遮断領域です（N チャネルでは $V_P<0$）。$v_{GS}>V_P$ かつ $v_{DS}<v_{GS}-V_P$ では、ドレイン端がまだピンチオフしておらず、チャネルは $v_{GS}$ で制御される可変抵抗のように振る舞います。$i_D$ は $v_{DS}$ とほぼ比例して増えるので、この可変抵抗（オーミック）領域は電圧制御減衰器や自動利得制御に使えます。$v_{GS}>V_P$ かつ $v_{DS}\\ge v_{GS}-V_P$（同値条件は $v_{GD}=v_{GS}-v_{DS}\\le V_P$）になると、ドレイン端に予備ピンチオフが生じます。さらに $v_{DS}$ を上げてもピンチオフ領域がわずかに伸びるだけで、$i_D$ はほぼ $v_{GS}$ だけで決まります。これが定電流（飽和・増幅）領域です。二乗則の式を当てはめる前に必ずこの不等式を確認してください。$V_P=-4$ V、$v_{GS}=-1$ V なら飽和には $v_{DS}\\ge 3$ V が必要です。',
        ko: '출력 특성 $i_D$–$v_{DS}$를 봅시다. $v_{GS}\\le V_P$이면 채널이 완전히 핀치오프되어 $i_D=0$인 차단 영역입니다(N채널은 $V_P<0$). $v_{GS}>V_P$이고 $v_{DS}<v_{GS}-V_P$이면 드레인 끝이 아직 핀치오프되지 않아 채널은 $v_{GS}$로 제어되는 가변 저항처럼 동작합니다. $i_D$가 $v_{DS}$에 거의 비례해 증가하므로 이 가변 저항(옴성) 영역은 전압 제어 감쇠기나 자동 이득 제어에 쓰입니다. $v_{GS}>V_P$이고 $v_{DS}\\ge v_{GS}-V_P$(동치 조건 $v_{GD}=v_{GS}-v_{DS}\\le V_P$)이면 드레인 끝에 예비 핀치오프가 생깁니다. 여기서 $v_{DS}$를 더 올려도 핀치오프 영역이 조금 길어질 뿐 $i_D$는 거의 $v_{GS}$만으로 결정됩니다. 이것이 정전류(포화·증폭) 영역입니다. 제곱 법칙 공식을 적용하기 전에 반드시 이 부등식을 확인하세요. $V_P=-4$ V, $v_{GS}=-1$ V이면 포화에 $v_{DS}\\ge 3$ V가 필요합니다.',
      },
    },
    {
      title: {
        zh: '③ 平方律与跨导：电压如何变成电流',
        en: '③ Square law and transconductance: how voltage becomes current',
        ja: '③ 二乗則と相互コンダクタンス：電圧が電流に変わる仕組み',
        ko: '③ 제곱 법칙과 트랜스컨덕턴스: 전압이 전류로 바뀌는 방식',
      },
      text: {
        zh: '在恒流区，JFET 的转移特性是一条抛物线：$i_D=I_{DSS}\\left(1-\\frac{v_{GS}}{V_P}\\right)^2$，其中 $I_{DSS}$ 是 $v_{GS}=0$ 时的饱和漏极电流，$V_P$ 是使 $i_D=0$ 的夹断电压（N 沟道为负）。代入 $v_{GS}=0$ 得 $i_D=I_{DSS}$，代入 $v_{GS}=V_P$ 得 $i_D=0$，这就是“耗尽型、常开”：零栅压时它已经在导电，只能靠反向栅压把沟道“耗尽”到关闭，所以 JFET 没有增强型。对平方律求导得低频跨导 $g_m=\\frac{2I_{DSS}}{|V_P|}\\left(1-\\frac{V_{GSQ}}{V_P}\\right)=\\frac{2I_{DQ}}{V_{GSQ}-V_P}=\\frac{2}{|V_P|}\\sqrt{I_{DSS}I_{DQ}}$，在 $v_{GS}=0$ 时最大，为 $g_{m0}=\\frac{2I_{DSS}}{|V_P|}$。数值例：$I_{DSS}=8$ mA、$V_P=-4$ V 时 $g_{m0}=2×8/4=4$ mS；若静态 $V_{GSQ}=-2$ V，则 $I_{DQ}=8(1-0.5)^2=2$ mA，$g_m=2×2/(-2+4)=2$ mS，恰好是最大值的一半。平方律的 $g_m$ 远小于同等电流下 BJT 的 $g_m\\approx I_{CQ}/26\\ \\mathrm{mV}$（指数特性），所以 JFET 单级增益通常不高，但线性与低噪声表现更好。',
        en: 'In the constant-current region a JFET follows a parabolic transfer curve, $i_D=I_{DSS}\\left(1-\\frac{v_{GS}}{V_P}\\right)^2$, where $I_{DSS}$ is the saturation current at $v_{GS}=0$ and $V_P$ is the pinch-off voltage that makes $i_D=0$ (negative for N-channel). Substituting $v_{GS}=0$ gives $i_D=I_{DSS}$ and $v_{GS}=V_P$ gives $i_D=0$: this is what “depletion mode, normally on” means. With zero gate voltage the device already conducts, and only reverse gate bias depletes the channel shut, so there is no enhancement-mode JFET. Differentiating the square law gives the low-frequency transconductance $g_m=\\frac{2I_{DSS}}{|V_P|}\\left(1-\\frac{V_{GSQ}}{V_P}\\right)=\\frac{2I_{DQ}}{V_{GSQ}-V_P}=\\frac{2}{|V_P|}\\sqrt{I_{DSS}I_{DQ}}$, largest at $v_{GS}=0$ where $g_{m0}=\\frac{2I_{DSS}}{|V_P|}$. Example: with $I_{DSS}=8$ mA and $V_P=-4$ V, $g_{m0}=2×8/4=4$ mS; at $V_{GSQ}=-2$ V, $I_{DQ}=8(1-0.5)^2=2$ mA and $g_m=2×2/(-2+4)=2$ mS, exactly half of the maximum. Because the square law is much gentler than the exponential BJT relation ($g_m\\approx I_{CQ}/26\\ \\mathrm{mV}$), a JFET has lower transconductance at the same current, so single-stage gain is modest but linearity and noise are excellent.',
        ja: '定電流領域では、JFET の伝達特性は $i_D=I_{DSS}\\left(1-\\frac{v_{GS}}{V_P}\\right)^2$ という放物線になります。ここで $I_{DSS}$ は $v_{GS}=0$ のときの飽和ドレイン電流、$V_P$ は $i_D=0$ にするピンチオフ電圧（N チャネルでは負）です。$v_{GS}=0$ を代入すれば $i_D=I_{DSS}$、$v_{GS}=V_P$ を代入すれば $i_D=0$ になります。これが「ディプレッション形（消耗形）・ノーマリオン」の意味です。ゲート電圧がゼロでもすでに導通しており、逆方向のゲート電圧でチャネルを枯渇させて閉じるだけなので、JFET にエンハンスメント形はありません。二乗則を微分すると低周波相互コンダクタンス $g_m=\\frac{2I_{DSS}}{|V_P|}\\left(1-\\frac{V_{GSQ}}{V_P}\\right)=\\frac{2I_{DQ}}{V_{GSQ}-V_P}=\\frac{2}{|V_P|}\\sqrt{I_{DSS}I_{DQ}}$ が得られ、$v_{GS}=0$ で最大値 $g_{m0}=\\frac{2I_{DSS}}{|V_P|}$ を取ります。数値例：$I_{DSS}=8$ mA、$V_P=-4$ V なら $g_{m0}=2×8/4=4$ mS です。$V_{GSQ}=-2$ V では $I_{DQ}=8(1-0.5)^2=2$ mA、$g_m=2×2/(-2+4)=2$ mS となり、ちょうど最大値の半分です。二乗則は BJT の指数特性（$g_m\\approx I_{CQ}/26\\ \\mathrm{mV}$）よりはるかになだらかなので、同じ電流では $g_m$ が小さく、単段の利得は控えめですが線形性と低雑音性に優れます。',
        ko: '정전류 영역에서 JFET의 전달 특성은 $i_D=I_{DSS}\\left(1-\\frac{v_{GS}}{V_P}\\right)^2$라는 포물선입니다. 여기서 $I_{DSS}$는 $v_{GS}=0$일 때의 포화 드레인 전류, $V_P$는 $i_D=0$이 되게 하는 핀치오프 전압(N채널은 음수)입니다. $v_{GS}=0$을 넣으면 $i_D=I_{DSS}$, $v_{GS}=V_P$를 넣으면 $i_D=0$이 됩니다. 이것이 ‘공핍형(디플리션형), 노멀리 온’의 의미입니다. 게이트 전압이 0이어도 이미 도통하며 역방향 게이트 전압으로 채널을 고갈시켜 닫을 뿐이므로 JFET에는 증가형(인핸스먼트형)이 없습니다. 제곱 법칙을 미분하면 저주파 트랜스컨덕턴스 $g_m=\\frac{2I_{DSS}}{|V_P|}\\left(1-\\frac{V_{GSQ}}{V_P}\\right)=\\frac{2I_{DQ}}{V_{GSQ}-V_P}=\\frac{2}{|V_P|}\\sqrt{I_{DSS}I_{DQ}}$를 얻고, $v_{GS}=0$에서 최댓값 $g_{m0}=\\frac{2I_{DSS}}{|V_P|}$를 가집니다. 예: $I_{DSS}=8$ mA, $V_P=-4$ V이면 $g_{m0}=2×8/4=4$ mS입니다. $V_{GSQ}=-2$ V이면 $I_{DQ}=8(1-0.5)^2=2$ mA, $g_m=2×2/(-2+4)=2$ mS로 최댓값의 정확히 절반입니다. 제곱 법칙은 BJT의 지수 특성($g_m\\approx I_{CQ}/26\\ \\mathrm{mV}$)보다 훨씬 완만하므로 같은 전류에서 $g_m$이 작아 단일 단 이득은 크지 않지만 선형성과 저잡음성이 뛰어납니다.',
      },
    },
    {
      title: {
        zh: '④ 自偏置共源放大器：Q 点与增益的完整算例',
        en: '④ Self-biased common-source amplifier: a full Q-point and gain example',
        ja: '④ 自己バイアス共源増幅回路：Q 点と利得の計算例',
        ko: '④ 자기 바이어스 공통 소스 증폭기: Q점과 이득 계산 예제',
      },
      text: {
        zh: 'N 沟道 JFET 最常用的偏置是自偏置：栅极经大电阻 $R_G$ 接地（$i_G=0$，故 $V_G=0$），源极经 $R_S$ 接地，漏极经 $R_D$ 接 $V_{DD}$，于是 $V_{GS}=-I_D R_S$。代入平方律得 $I_D=I_{DSS}\\left(1+\\frac{I_D R_S}{V_P}\\right)^2$，解二次方程并舍去使 $V_{GS}\\le V_P$ 或 $I_D>I_{DSS}$ 的根；源极电阻还能自动稳定 Q 点：若 $I_D$ 因温度或器件参数变化而增大，$V_{GS}$ 会自动变得更负，把 $I_D$ 压回去。算例：$I_{DSS}=2$ mA、$V_P=-2$ V、$V_{DD}=15$ V、$R_G=1$ MΩ、$R_S=2$ kΩ、$R_D=3.3$ kΩ、$R_L=10$ kΩ。方程为 $I_D=2(1-I_D)^2$（$I_D$ 以 mA 计），即 $2I_D^2-5I_D+2=0$，得 $I_{DQ}=0.5$ mA（另一根 2 mA 对应 $V_{GS}=-4$ V，已超过夹断，舍去）；于是 $V_{GSQ}=-1$ V、$V_{DSQ}=15-0.5×(3.3+2)=12.35$ V，校验 $v_{DS}\\ge v_{GS}-V_P=1$ V 成立。跨导 $g_m=\\frac{2I_{DQ}}{V_{GSQ}-V_P}=\\frac{1}{1}=1$ mS，输入电阻 $R_i\\approx R_G=1$ MΩ。源极有旁路电容时 $A_v=-g_m(R_D\\parallel R_L)=-1×2.48=-2.48$；去掉旁路电容后 $R_S$ 引入串联负反馈，$A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_S}=-\\frac{2.48}{3}=-0.83$，增益下降但线性更好、Q 点更稳；输出电阻 $R_o\\approx R_D=3.3$ kΩ。',
        en: 'The usual bias for an N-channel JFET is self-bias: the gate returns to ground through a large $R_G$ ($i_G=0$, so $V_G=0$), the source goes to ground through $R_S$, and the drain connects to $V_{DD}$ through $R_D$, giving $V_{GS}=-I_D R_S$. Substituting into the square law yields $I_D=I_{DSS}\\left(1+\\frac{I_D R_S}{V_P}\\right)^2$; solve the quadratic and discard the root that violates $V_{GS}\\le V_P$ or $I_D>I_{DSS}$. The source resistor also stabilizes the Q-point automatically: if $I_D$ starts to rise because of temperature or device spread, $V_{GS}$ becomes more negative and pulls $I_D$ back down. Example: $I_{DSS}=2$ mA, $V_P=-2$ V, $V_{DD}=15$ V, $R_G=1$ MΩ, $R_S=2$ kΩ, $R_D=3.3$ kΩ, $R_L=10$ kΩ. The bias equation becomes $I_D=2(1-I_D)^2$ with $I_D$ in mA, i.e. $2I_D^2-5I_D+2=0$, giving $I_{DQ}=0.5$ mA (the other root, 2 mA, implies $V_{GS}=-4$ V beyond pinch-off and is rejected). Hence $V_{GSQ}=-1$ V and $V_{DSQ}=15-0.5×(3.3+2)=12.35$ V, which satisfies $v_{DS}\\ge v_{GS}-V_P=1$ V. The transconductance is $g_m=\\frac{2I_{DQ}}{V_{GSQ}-V_P}=\\frac{1}{1}=1$ mS, and $R_i\\approx R_G=1$ MΩ. With a source bypass capacitor, $A_v=-g_m(R_D\\parallel R_L)=-1×2.48=-2.48$; without it, $R_S$ adds series negative feedback and $A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_S}=-\\frac{2.48}{3}=-0.83$: less gain, but better linearity and a steadier Q-point. The output resistance is $R_o\\approx R_D=3.3$ kΩ.',
        ja: 'N チャネル JFET で最もよく使うバイアスは自己バイアスです。ゲートを大きな $R_G$ で接地（$i_G=0$ なので $V_G=0$）、ソースを $R_S$ で接地、ドレインを $R_D$ で $V_{DD}$ に接続すると、$V_{GS}=-I_D R_S$ になります。これを二乗則に代入すると $I_D=I_{DSS}\\left(1+\\frac{I_D R_S}{V_P}\\right)^2$ となり、二次方程式を解いて $V_{GS}\\le V_P$ や $I_D>I_{DSS}$ になる根を捨てます。ソース抵抗は Q 点を自動的に安定させます。温度や部品ばらつきで $I_D$ が増え始めると $V_{GS}$ がより負になり、$I_D$ を押し戻すからです。例：$I_{DSS}=2$ mA、$V_P=-2$ V、$V_{DD}=15$ V、$R_G=1$ MΩ、$R_S=2$ kΩ、$R_D=3.3$ kΩ、$R_L=10$ kΩ。$I_D$ を mA 単位として式は $I_D=2(1-I_D)^2$、すなわち $2I_D^2-5I_D+2=0$ となり、$I_{DQ}=0.5$ mA を得ます（もう一方の根 2 mA は $V_{GS}=-4$ V でピンチオフを越えるため不採用）。よって $V_{GSQ}=-1$ V、$V_{DSQ}=15-0.5×(3.3+2)=12.35$ V で、$v_{DS}\\ge v_{GS}-V_P=1$ V を満たします。相互コンダクタンスは $g_m=\\frac{2I_{DQ}}{V_{GSQ}-V_P}=\\frac{1}{1}=1$ mS、入力抵抗は $R_i\\approx R_G=1$ MΩ です。ソースにバイパスコンデンサを付けると $A_v=-g_m(R_D\\parallel R_L)=-1×2.48=-2.48$、外すと $R_S$ による直列負帰還で $A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_S}=-\\frac{2.48}{3}=-0.83$ となり、利得は下がりますが線形性が良くなり Q 点も安定します。出力抵抗は $R_o\\approx R_D=3.3$ kΩ です。',
        ko: 'N채널 JFET에서 가장 흔히 쓰는 바이어스는 자기 바이어스입니다. 게이트를 큰 $R_G$로 접지($i_G=0$이므로 $V_G=0$), 소스를 $R_S$로 접지, 드레인을 $R_D$로 $V_{DD}$에 연결하면 $V_{GS}=-I_D R_S$가 됩니다. 이를 제곱 법칙에 대입하면 $I_D=I_{DSS}\\left(1+\\frac{I_D R_S}{V_P}\\right)^2$이 되고, 이차방정식을 풀어 $V_{GS}\\le V_P$이거나 $I_D>I_{DSS}$인 근을 버립니다. 소스 저항은 Q점을 자동으로 안정시킵니다. 온도나 부품 편차로 $I_D$가 커지기 시작하면 $V_{GS}$가 더 음이 되어 $I_D$를 다시 눌러 주기 때문입니다. 예: $I_{DSS}=2$ mA, $V_P=-2$ V, $V_{DD}=15$ V, $R_G=1$ MΩ, $R_S=2$ kΩ, $R_D=3.3$ kΩ, $R_L=10$ kΩ. $I_D$를 mA 단위로 두면 $I_D=2(1-I_D)^2$, 즉 $2I_D^2-5I_D+2=0$이 되어 $I_{DQ}=0.5$ mA를 얻습니다(다른 근 2 mA는 $V_{GS}=-4$ V로 핀치오프를 넘으므로 버림). 따라서 $V_{GSQ}=-1$ V, $V_{DSQ}=15-0.5×(3.3+2)=12.35$ V이며 $v_{DS}\\ge v_{GS}-V_P=1$ V를 만족합니다. 트랜스컨덕턴스는 $g_m=\\frac{2I_{DQ}}{V_{GSQ}-V_P}=\\frac{1}{1}=1$ mS, 입력 저항은 $R_i\\approx R_G=1$ MΩ입니다. 소스에 바이패스 커패시터가 있으면 $A_v=-g_m(R_D\\parallel R_L)=-1×2.48=-2.48$이고, 없으면 $R_S$의 직렬 부귀환으로 $A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_S}=-\\frac{2.48}{3}=-0.83$이 됩니다. 이득은 줄지만 선형성이 좋아지고 Q점이 안정됩니다. 출력 저항은 $R_o\\approx R_D=3.3$ kΩ입니다.',
      },
    },
    {
      title: {
        zh: '⑤ 源极跟随器、恒流源与 JFET 的使用边界',
        en: '⑤ Source follower, current source, and where JFETs fit',
        ja: '⑤ ソースフォロワ・定電流源と JFET の使いどころ',
        ko: '⑤ 소스 팔로워, 정전류원, 그리고 JFET의 활용 범위',
      },
      text: {
        zh: '除了共源放大，JFET 还常接成共漏极（源极跟随器）：信号从栅极输入、源极输出，电压增益略小于 1 且同相，输入电阻由栅极偏置电阻决定（做到 MΩ 级很容易），输出电阻约 $1/g_m$，很适合做高内阻传感器的缓冲级。把栅极与源极短接（或经电阻接地）并让管子留在恒流区，它就成为一个两端恒流源——恒流二极管（CRD）的核心正是栅源短接的 JFET，在很宽的 $v_{DS}$ 范围内电流近似不变，可用于偏置和限流。与 MOSFET 相比，JFET 的栅极是反偏 PN 结而不是绝缘层，所以输入电阻虽高但有限，栅极漏电流还随温度约每 10 °C 翻倍；好处是界面陷阱少、1/f 噪声低，因此在低噪声音频前置与 JFET 输入运放（如 TL071/TL072 系列）中长期占有一席之地。由于 JFET 难以在标准 CMOS 工艺中集成且 $I_{DSS}$、$V_P$ 分散性大，现代集成电路内部多用 MOSFET，只在需要极低噪声或特殊高输入阻抗时保留 JFET 输入级。',
        en: 'Besides the common-source stage, a JFET is often wired as a common-drain (source) follower: the signal enters at the gate and leaves at the source, giving a non-inverting gain just under 1, an input resistance set by the gate bias resistor (megohms are easy), and an output resistance around $1/g_m$ — an excellent buffer for high-impedance sensors. Tie the gate to the source (or return it to ground through a resistor) and keep the device in saturation, and it becomes a two-terminal constant-current source — a current-regulating diode (CRD) is essentially a JFET with gate shorted to source — whose current stays nearly constant over a wide $v_{DS}$ range for biasing or current limiting. Compared with a MOSFET, the JFET gate is a reverse-biased PN junction rather than an insulator, so its input resistance is high but finite, and gate leakage roughly doubles every 10 °C. The payoff is a clean interface with low 1/f noise, which keeps JFETs popular in low-noise audio preamps and JFET-input op-amps such as the TL071/TL072 family. Because JFETs are awkward to integrate in standard CMOS and their $I_{DSS}$ and $V_P$ spread widely, modern ICs mostly use MOSFETs internally, reserving JFET input stages for low-noise or ultra-high-impedance needs.',
        ja: '共源回路のほかに、JFET は共ドレイン（ソースフォロワ）としてもよく使われます。信号をゲートに入れ、ソースから取り出すと、電圧利得は 1 よりわずかに小さい同相となり、入力抵抗はゲートのバイアス抵抗で決まって MΩ 級も容易に実現でき、出力抵抗は約 $1/g_m$ です。高インピーダンスセンサのバッファとして優れています。ゲートをソースに短絡する（または抵抗を介して接地する）して飽和領域で使えば、2 端子の定電流源になります。定電流ダイオード（CRD）の実体はゲート・ソース間を短絡した JFET で、広い $v_{DS}$ 範囲で電流がほぼ一定なのでバイアスや電流制限に使えます。MOSFET と比べると、JFET のゲートは絶縁層ではなく逆バイアス PN 接合なので、入力抵抗は高いものの有限で、ゲート漏れ電流は温度が 10 °C 上がるごとにおよそ 2 倍になります。その代わり界面準位が少なく 1/f 雑音が低いため、低雑音オーディオ前置増幅器や JFET 入力オペアンプ（TL071/TL072 など）で長く使われてきました。JFET は標準 CMOS 工程に組み込みにくく、$I_{DSS}$ や $V_P$ のばらつきも大きいので、現代の IC 内部は MOSFET が主流で、低雑音や超高入力インピーダンスが必要な場合に JFET 入力段が残っています。',
        ko: '공통 소스 외에 JFET는 공통 드레인(소스 팔로워)으로도 자주 쓰입니다. 신호를 게이트에 넣고 소스에서 꺼내면 전압 이득은 1보다 조금 작은 동상이 되고, 입력 저항은 게이트 바이어스 저항으로 정해져 MΩ급도 쉽게 얻으며, 출력 저항은 약 $1/g_m$입니다. 고임피던스 센서의 버퍼로 매우 좋습니다. 게이트를 소스에 단락하거나(또는 저항을 통해 접지) 포화 영역에서 동작시키면 2단자 정전류원이 됩니다. 정전류 다이오드(CRD)의 실체는 게이트-소스를 단락한 JFET이며, 넓은 $v_{DS}$ 범위에서 전류가 거의 일정해 바이어스나 전류 제한에 쓰입니다. MOSFET과 비교하면 JFET의 게이트는 절연층이 아니라 역바이어스 PN 접합이므로 입력 저항이 높지만 유한하고, 게이트 누설 전류는 온도가 10 °C 오를 때마다 약 두 배가 됩니다. 대신 계면 준위가 적어 1/f 잡음이 낮기 때문에 저잡음 오디오 전치증폭기와 JFET 입력 연산증폭기(TL071/TL072 계열 등)에서 오래 쓰였습니다. JFET는 표준 CMOS 공정에 넣기 어렵고 $I_{DSS}$와 $V_P$의 편차도 커서 현대 IC 내부는 MOSFET이 주류이며, 저잡음이나 초고입력 임피던스가 필요한 곳에 JFET 입력단이 남아 있습니다.',
      },
    },
  ],
  pins: [
    {
      name: 'G',
      role: {
        zh: '栅极（Gate）：控制端。N 沟道接低于源极的电位，使栅-沟道 PN 结反偏，$i_G\\approx 0$。注意 J201 的 TO-92 引脚顺序因厂家而异，接线前核对数据手册。',
        en: 'Gate: the control terminal. For N-channel, bias it below the source so the gate–channel PN junction is reverse-biased; $i_G\\approx 0$. J201 TO-92 pin order varies by manufacturer, so check the datasheet before wiring.',
        ja: 'ゲート（G）：制御端子。N チャネルではソースより低い電位にしてゲート・チャネル PN 接合を逆バイアスします（$i_G\\approx 0$）。J201 の TO-92 ピン配置はメーカーで異なるため、配線前にデータシートを確認してください。',
        ko: '게이트(G): 제어 단자. N채널은 소스보다 낮은 전위로 바이어스해 게이트-채널 PN 접합을 역바이어스합니다($i_G\\approx 0$). J201의 TO-92 핀 배열은 제조사마다 다르므로 배선 전에 데이터시트를 확인하세요.',
      },
    },
    {
      name: 'D',
      role: {
        zh: '漏极（Drain）：N 沟道工作时接正电位（常规电流由 D 流向 S），经 $R_D$ 接 $V_{DD}$；共源放大器的输出通常从漏极取出。',
        en: 'Drain: positive terminal for N-channel operation (conventional current flows D to S), tied to $V_{DD}$ through $R_D$; the common-source amplifier output is normally taken here.',
        ja: 'ドレイン（D）：N チャネル動作では正の電位側で（電流は D から S へ流れる）、$R_D$ を介して $V_{DD}$ に接続します。共源増幅回路の出力は通常ここから取り出します。',
        ko: '드레인(D): N채널 동작에서는 양의 전위 쪽이며(전류는 D에서 S로 흐름) $R_D$를 통해 $V_{DD}$에 연결합니다. 공통 소스 증폭기의 출력은 보통 여기서 꺼냅니다.',
      },
    },
    {
      name: 'S',
      role: {
        zh: '源极（Source）：N 沟道接低电位，通常经源极电阻 $R_S$ 接地；$v_{GS}=v_G-v_S$ 以它为参考，$R_S$ 提供直流负反馈以稳定 Q 点。',
        en: 'Source: low-side terminal for N-channel, usually grounded through $R_S$. It is the reference for $v_{GS}=v_G-v_S$, and $R_S$ provides DC negative feedback that stabilizes the Q-point.',
        ja: 'ソース（S）：N チャネルでは低電位側で、通常はソース抵抗 $R_S$ を介して接地します。$v_{GS}=v_G-v_S$ の基準であり、$R_S$ は Q 点を安定させる直流負帰還を与えます。',
        ko: '소스(S): N채널에서는 낮은 전위 쪽이며 보통 소스 저항 $R_S$를 통해 접지합니다. $v_{GS}=v_G-v_S$의 기준이고, $R_S$는 Q점을 안정시키는 직류 부귀환을 제공합니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '饱和漏极电流 $I_{DSS}$', en: 'Saturation drain current $I_{DSS}$', ja: '飽和ドレイン電流 $I_{DSS}$', ko: '포화 드레인 전류 $I_{DSS}$' },
      value: {
        zh: 'J201：0.2–1.0 mA（$v_{DS}=20$ V，$v_{GS}=0$）；同系列 J202 为 0.9–4.5 mA',
        en: 'J201: 0.2–1.0 mA ($v_{DS}=20$ V, $v_{GS}=0$); sibling J202: 0.9–4.5 mA',
        ja: 'J201：0.2〜1.0 mA（$v_{DS}=20$ V、$v_{GS}=0$）。同系列 J202 は 0.9〜4.5 mA',
        ko: 'J201: 0.2~1.0 mA($v_{DS}=20$ V, $v_{GS}=0$); 같은 계열 J202는 0.9~4.5 mA',
      },
    },
    {
      label: { zh: '夹断电压 $V_P$（$V_{GS(off)}$）', en: 'Pinch-off voltage $V_P$ ($V_{GS(off)}$)', ja: 'ピンチオフ電圧 $V_P$（$V_{GS(off)}$）', ko: '핀치오프 전압 $V_P$($V_{GS(off)}$)' },
      value: {
        zh: 'N 沟道为负：J201 约 −0.3 至 −1.5 V；P 沟道为正',
        en: 'Negative for N-channel: J201 about −0.3 to −1.5 V; positive for P-channel',
        ja: 'N チャネルでは負：J201 は約 −0.3〜−1.5 V。P チャネルでは正',
        ko: 'N채널은 음수: J201 약 −0.3~−1.5 V; P채널은 양수',
      },
    },
    {
      label: { zh: '低频跨导 $g_m$（$g_{fs}$）', en: 'Low-frequency transconductance $g_m$ ($g_{fs}$)', ja: '低周波相互コンダクタンス $g_m$（$g_{fs}$）', ko: '저주파 트랜스컨덕턴스 $g_m$($g_{fs}$)' },
      value: {
        zh: 'J201 ≥ 0.5 mS（$v_{DS}=20$ V，$v_{GS}=0$，1 kHz）；随 Q 点变化，最大 $g_{m0}=2I_{DSS}/|V_P|$',
        en: 'J201 ≥ 0.5 mS ($v_{DS}=20$ V, $v_{GS}=0$, 1 kHz); varies with Q-point, maximum $g_{m0}=2I_{DSS}/|V_P|$',
        ja: 'J201 は 0.5 mS 以上（$v_{DS}=20$ V、$v_{GS}=0$、1 kHz）。Q 点で変化し、最大値は $g_{m0}=2I_{DSS}/|V_P|$',
        ko: 'J201 ≥ 0.5 mS($v_{DS}=20$ V, $v_{GS}=0$, 1 kHz); Q점에 따라 변하며 최댓값 $g_{m0}=2I_{DSS}/|V_P|$',
      },
    },
    {
      label: { zh: '输入电阻 / 栅极漏电流', en: 'Input resistance / gate leakage', ja: '入力抵抗／ゲート漏れ電流', ko: '입력 저항 / 게이트 누설 전류' },
      value: {
        zh: '$R_{GS}$ 约 $10^7$–$10^9\\ \\Omega$（反偏结）；$I_{GSS}\\le 100$ pA（25 °C），约每升 10 °C 翻倍',
        en: '$R_{GS}$ about $10^7$–$10^9\\ \\Omega$ (reverse-biased junction); $I_{GSS}\\le 100$ pA at 25 °C, doubling about every 10 °C',
        ja: '$R_{GS}$ は約 $10^7$〜$10^9\\ \\Omega$（逆バイアス接合）。$I_{GSS}\\le 100$ pA（25 °C）で、10 °C 上昇ごとにおよそ 2 倍',
        ko: '$R_{GS}$ 약 $10^7$~$10^9\\ \\Omega$(역바이어스 접합); $I_{GSS}\\le 100$ pA(25 °C), 약 10 °C마다 두 배',
      },
    },
    {
      label: { zh: '输出电阻 $r_{ds}$', en: 'Output resistance $r_{ds}$', ja: '出力抵抗 $r_{ds}$', ko: '출력 저항 $r_{ds}$' },
      value: {
        zh: 'J201 输出电导约 1–3.5 µS（$r_{ds}$ 约 0.3–1 MΩ）；一般几十 kΩ 至 MΩ 量级（$\\lambda\\approx 0.01$–$0.05$ V⁻¹）',
        en: 'J201 output conductance about 1–3.5 µS ($r_{ds}$ about 0.3–1 MΩ); generally tens of kΩ to MΩ ($\\lambda\\approx 0.01$–$0.05$ V⁻¹)',
        ja: 'J201 の出力コンダクタンスは約 1〜3.5 µS（$r_{ds}$ は約 0.3〜1 MΩ）。一般には数十 kΩ〜MΩ 程度（$\\lambda\\approx 0.01$〜$0.05$ V⁻¹）',
        ko: 'J201 출력 컨덕턴스 약 1~3.5 µS($r_{ds}$ 약 0.3~1 MΩ); 일반적으로 수십 kΩ~MΩ 수준($\\lambda\\approx 0.01$~$0.05$ V⁻¹)',
      },
    },
    {
      label: { zh: '噪声、电容与极限参数', en: 'Noise, capacitance, and limits', ja: '雑音・容量・限界定格', ko: '잡음, 커패시턴스, 한계 정격' },
      value: {
        zh: '等效输入噪声约 5 nV/√Hz（J201，1 kHz）；$C_{iss}\\approx 4$ pF；$BV_{GSS}=-40$ V，$P_D\\approx 350$ mW',
        en: 'Input noise about 5 nV/√Hz (J201, 1 kHz); $C_{iss}\\approx 4$ pF; $BV_{GSS}=-40$ V, $P_D\\approx 350$ mW',
        ja: '等価入力雑音は約 5 nV/√Hz（J201、1 kHz）。$C_{iss}\\approx 4$ pF、$BV_{GSS}=-40$ V、$P_D\\approx 350$ mW',
        ko: '등가 입력 잡음 약 5 nV/√Hz(J201, 1 kHz); $C_{iss}\\approx 4$ pF; $BV_{GSS}=-40$ V, $P_D\\approx 350$ mW',
      },
    },
  ],
  formulas: [
    {
      title: { zh: '恒流区转移特性（平方律）', en: 'Transfer characteristic in saturation (square law)', ja: '飽和領域の伝達特性（二乗則）', ko: '포화 영역 전달 특성(제곱 법칙)' },
      tex: String.raw`i_D = I_{DSS}\left(1-\frac{v_{GS}}{V_P}\right)^2`,
      note: {
        zh: '适用条件：N 沟道 $V_P\\le v_{GS}\\le 0$ 且 $v_{DS}\\ge v_{GS}-V_P$；否则应改用截止或可变电阻区模型。P 沟道电压、电流极性相反，通常取绝对值套用。',
        en: 'Valid for N-channel when $V_P\\le v_{GS}\\le 0$ and $v_{DS}\\ge v_{GS}-V_P$; otherwise use the cutoff or ohmic model. P-channel voltages and currents reverse polarity — apply with absolute values.',
        ja: '適用条件は N チャネルで $V_P\\le v_{GS}\\le 0$ かつ $v_{DS}\\ge v_{GS}-V_P$。それ以外では遮断または可変抵抗領域のモデルを使います。P チャネルでは電圧・電流の極性が逆なので、絶対値で扱うと便利です。',
        ko: 'N채널에서 $V_P\\le v_{GS}\\le 0$이고 $v_{DS}\\ge v_{GS}-V_P$일 때 성립합니다. 그렇지 않으면 차단 또는 가변 저항 모델을 써야 합니다. P채널은 전압·전류 극성이 반대이므로 보통 절댓값으로 적용합니다.',
      },
    },
    {
      title: { zh: '可变电阻（欧姆）区', en: 'Variable-resistance (ohmic) region', ja: '可変抵抗（オーミック）領域', ko: '가변 저항(옴성) 영역' },
      tex: String.raw`i_D=\frac{2I_{DSS}}{V_P^2}\left[(v_{GS}-V_P)v_{DS}-\frac{v_{DS}^2}{2}\right],\qquad r_{DS(on)}\approx\frac{V_P^2}{2I_{DSS}(v_{GS}-V_P)}`,
      note: {
        zh: '$v_{DS}<v_{GS}-V_P$ 时成立；$v_{DS}$ 很小时 $i_D\\approx v_{DS}/r_{DS(on)}$，等效电阻由 $v_{GS}$ 控制。$r_{DS(on)}$ 随 $v_{GS}$ 接近 $V_P$ 而增大、随 $|v_{GS}|$ 减小而减小；大信号下非线性会产生失真。',
        en: 'Holds for $v_{DS}<v_{GS}-V_P$; for small $v_{DS}$, $i_D\\approx v_{DS}/r_{DS(on)}$ and the resistance is set by $v_{GS}$. It rises as $v_{GS}$ approaches $V_P$ and falls as $|v_{GS}|$ decreases; large-signal swings distort.',
        ja: '$v_{DS}<v_{GS}-V_P$ で成立します。$v_{DS}$ が小さければ $i_D\\approx v_{DS}/r_{DS(on)}$ で、抵抗値は $v_{GS}$ で決まります。$v_{GS}$ が $V_P$ に近づくと増加し、$|v_{GS}|$ が小さくなると減少します。大振幅では非直線性による歪みが出ます。',
        ko: '$v_{DS}<v_{GS}-V_P$일 때 성립합니다. $v_{DS}$가 작으면 $i_D\\approx v_{DS}/r_{DS(on)}$이고 저항값은 $v_{GS}$로 정해집니다. $v_{GS}$가 $V_P$에 가까워지면 커지고 $|v_{GS}|$가 작아지면 줄어듭니다. 큰 신호에서는 비선형 왜곡이 생깁니다.',
      },
    },
    {
      title: { zh: '低频跨导', en: 'Low-frequency transconductance', ja: '低周波相互コンダクタンス', ko: '저주파 트랜스컨덕턴스' },
      tex: String.raw`g_m=\frac{2I_{DQ}}{V_{GSQ}-V_P}=\frac{2}{|V_P|}\sqrt{I_{DSS}I_{DQ}},\qquad g_{m0}=\frac{2I_{DSS}}{|V_P|}`,
      note: {
        zh: '由平方律在 Q 点求导得到；$g_m$ 必须用静态值 $I_{DQ}$、$V_{GSQ}$ 计算。N 沟道 $V_{GSQ}-V_P>0$；$g_m$ 随 $I_{DQ}$ 的平方根增长，最大值为 $v_{GS}=0$ 时的 $g_{m0}$。',
        en: 'Obtained by differentiating the square law at the Q-point; use the quiescent values $I_{DQ}$ and $V_{GSQ}$. For N-channel $V_{GSQ}-V_P>0$; $g_m$ grows with the square root of $I_{DQ}$ and peaks at $g_{m0}$ when $v_{GS}=0$.',
        ja: '二乗則を Q 点で微分して得ます。$I_{DQ}$ と $V_{GSQ}$ という静的値を使うことが重要です。N チャネルでは $V_{GSQ}-V_P>0$ で、$g_m$ は $I_{DQ}$ の平方根に比例して増え、$v_{GS}=0$ の $g_{m0}$ が最大です。',
        ko: '제곱 법칙을 Q점에서 미분해 얻습니다. 반드시 정지값 $I_{DQ}$, $V_{GSQ}$를 사용하세요. N채널은 $V_{GSQ}-V_P>0$이고 $g_m$은 $I_{DQ}$의 제곱근에 비례해 커지며 $v_{GS}=0$일 때 $g_{m0}$로 최대입니다.',
      },
    },
    {
      title: { zh: '自偏置工作点', en: 'Self-bias Q-point', ja: '自己バイアス Q 点', ko: '자기 바이어스 Q점' },
      tex: String.raw`V_{GSQ}=-I_{DQ}R_S,\qquad I_{DQ}=I_{DSS}\left(1+\frac{I_{DQ}R_S}{V_P}\right)^2,\qquad V_{DSQ}=V_{DD}-I_{DQ}(R_D+R_S)`,
      note: {
        zh: '联立 $V_{GS}=-I_DR_S$ 与平方律解二次方程，只保留满足 $V_P<V_{GSQ}<0$ 且 $0<I_{DQ}<I_{DSS}$ 的根，并校验 $V_{DSQ}\\ge V_{GSQ}-V_P$。',
        en: 'Combine $V_{GS}=-I_DR_S$ with the square law and keep only the root with $V_P<V_{GSQ}<0$ and $0<I_{DQ}<I_{DSS}$; then verify $V_{DSQ}\\ge V_{GSQ}-V_P$.',
        ja: '$V_{GS}=-I_DR_S$ と二乗則を連立して二次方程式を解き、$V_P<V_{GSQ}<0$ かつ $0<I_{DQ}<I_{DSS}$ を満たす根だけを残します。最後に $V_{DSQ}\\ge V_{GSQ}-V_P$ を確認します。',
        ko: '$V_{GS}=-I_DR_S$와 제곱 법칙을 연립해 이차방정식을 풀고 $V_P<V_{GSQ}<0$, $0<I_{DQ}<I_{DSS}$를 만족하는 근만 남깁니다. 그다음 $V_{DSQ}\\ge V_{GSQ}-V_P$를 확인하세요.',
      },
    },
    {
      title: { zh: '共源放大器动态指标', en: 'Common-source amplifier metrics', ja: '共源増幅回路の動的指標', ko: '공통 소스 증폭기 동적 지표' },
      tex: String.raw`A_v=-\frac{g_m(R_D\parallel R_L)}{1+g_mR_S},\qquad R_i\approx R_G,\qquad R_o\approx R_D`,
      note: {
        zh: '源极电阻被旁路电容短路时 $R_S=0$，分母变为 1。考虑沟道长度调制时把 $R_D\\parallel R_L$ 换成 $r_{ds}\\parallel R_D\\parallel R_L$；栅极分压偏置时 $R_i=R_{G1}\\parallel R_{G2}$。',
        en: 'When a bypass capacitor shorts the source resistor, $R_S=0$ and the denominator becomes 1. To include channel-length modulation, replace $R_D\\parallel R_L$ by $r_{ds}\\parallel R_D\\parallel R_L$; with a gate divider, $R_i=R_{G1}\\parallel R_{G2}$.',
        ja: 'ソース抵抗がバイパスコンデンサで短絡される場合、$R_S=0$ で分母は 1 になります。チャネル長変調を考えるときは $R_D\\parallel R_L$ を $r_{ds}\\parallel R_D\\parallel R_L$ に置き換えます。ゲート分圧バイアスなら $R_i=R_{G1}\\parallel R_{G2}$ です。',
        ko: '소스 저항이 바이패스 커패시터로 단락되면 $R_S=0$이 되어 분모가 1이 됩니다. 채널 길이 변조를 고려할 때는 $R_D\\parallel R_L$을 $r_{ds}\\parallel R_D\\parallel R_L$로 바꾸세요. 게이트 분압 바이어스이면 $R_i=R_{G1}\\parallel R_{G2}$입니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '高阻抗传感器前置放大器', en: 'High-impedance sensor preamplifiers', ja: '高インピーダンスセンサの前置増幅器', ko: '고임피던스 센서 전치증폭기' },
      text: {
        zh: '电容麦克风、压电加速度计和电吉他拾音器内阻极高，JFET 共源或源极跟随器输入电阻可达 MΩ 以上、噪声又低，能先缓冲并放大微弱信号而不把信号“吃掉”。',
        en: 'Condenser microphones, piezoelectric accelerometers, and guitar pickups have very high source impedance. A JFET common-source stage or source follower offers megohm-level input resistance and low noise, buffering and amplifying the tiny signal before it is loaded down.',
        ja: 'コンデンサマイク、圧電加速度計、ギターのピックアップは内部インピーダンスが非常に高い素子です。JFET の共源段やソースフォロワは MΩ 以上の入力抵抗と低雑音を両立し、微弱信号を負荷で失わないようバッファ・増幅できます。',
        ko: '콘덴서 마이크, 압전 가속도계, 기타 픽업은 내부 임피던스가 대단히 높습니다. JFET 공통 소스단이나 소스 팔로워는 MΩ 이상의 입력 저항과 낮은 잡음을 제공해 미약한 신호가 부하에 먹히기 전에 완충하고 증폭합니다.',
      },
    },
    {
      title: { zh: '恒流源与恒流二极管', en: 'Constant-current sources and CRDs', ja: '定電流源と定電流ダイオード', ko: '정전류원과 정전류 다이오드' },
      text: {
        zh: '栅源短接的 JFET 在饱和区提供近似恒定的漏极电流，构成两端恒流二极管（CRD），用于 LED 偏置、传感器激励、斜坡发生器的充电电流源等；自偏置 JFET 也常作为差分级的尾电流源。',
        en: 'A JFET with gate tied to source sits in saturation and passes a nearly fixed drain current, forming a two-terminal current-regulating diode (CRD) used for LED bias, sensor excitation, and ramp-generator charging. Self-biased JFETs also serve as tail-current sources in differential stages.',
        ja: 'ゲートとソースを短絡した JFET は飽和領域でほぼ一定のドレイン電流を流し、2 端子の定電流ダイオード（CRD）として LED バイアス、センサ励起、ランプ発生回路の充電電流源などに使われます。自己バイアス JFET は差動段のテール電流源としても使われます。',
        ko: '게이트와 소스를 단락한 JFET는 포화 영역에서 거의 일정한 드레인 전류를 흘려 2단자 정전류 다이오드(CRD)가 되며, LED 바이어스, 센서 여기, 램프 발생기의 충전 전류원 등에 쓰입니다. 자기 바이어스 JFET는 차동단의 꼬리 전류원으로도 쓰입니다.',
      },
    },
    {
      title: { zh: '压控电阻与自动增益控制', en: 'Voltage-controlled resistors and AGC', ja: '電圧制御抵抗と自動利得制御', ko: '전압 제어 저항과 자동 이득 제어' },
      text: {
        zh: '让 JFET 工作在可变电阻区，漏源之间就等效为一个由 $v_{GS}$ 控制的电阻，可串入分压器或放大器反馈网络实现 AGC、可编程衰减和压控滤波器；注意大信号会因非线性产生失真，常用两只 JFET 或反馈线性化。',
        en: 'Biased in the ohmic region, a JFET acts as a resistor controlled by $v_{GS}$, placed in a divider or feedback network for AGC, programmable attenuation, or voltage-controlled filters. Keep the signal small, or linearize with two JFETs or feedback, because the resistance is nonlinear.',
        ja: '可変抵抗領域で使うと、JFET は $v_{GS}$ で制御される抵抗として働き、分圧器や帰還回路に入れて AGC、プログラマブル減衰器、電圧制御フィルタを実現できます。抵抗が非直線なので大信号では歪み、2 個の JFET や帰還で線形化するのが一般的です。',
        ko: '가변 저항 영역에서 동작시키면 JFET는 $v_{GS}$로 제어되는 저항이 되어 분압기나 귀환 회로에 넣어 AGC, 프로그래머블 감쇠기, 전압 제어 필터를 만들 수 있습니다. 저항이 비선형이라 큰 신호에서는 왜곡되므로 두 개의 JFET나 귀환으로 선형화합니다.',
      },
    },
    {
      title: { zh: '高阻缓冲与低噪声前端', en: 'High-impedance buffers and low-noise front ends', ja: '高インピーダンスバッファと低雑音フロントエンド', ko: '고임피던스 버퍼와 저잡음 프런트엔드' },
      text: {
        zh: '源极跟随器增益接近 1、输出电阻低，可把高阻信号“接力”送给后续电路或 ADC；JFET 输入级也常见于低噪声运放（TL071/072）和测量仪器的模拟前端。',
        en: 'A source follower has near-unity gain and low output resistance, handing a high-impedance signal to later stages or an ADC. JFET input stages also appear in low-noise op-amps (TL071/072) and instrumentation front ends.',
        ja: 'ソースフォロワは利得がほぼ 1 で出力抵抗が低く、高インピーダンス信号を後段や ADC へ引き継ぐバッファになります。JFET 入力段は低雑音オペアンプ（TL071/072）や計測器のアナログフロントエンドにもよく使われます。',
        ko: '소스 팔로워는 이득이 거의 1이고 출력 저항이 낮아 고임피던스 신호를 뒷단이나 ADC로 넘겨주는 버퍼가 됩니다. JFET 입력단은 저잡음 연산증폭기(TL071/072)와 계측기 아날로그 프런트엔드에도 흔히 쓰입니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把栅极当基极加正向偏置', en: 'Forward-biasing the gate like a BJT base', ja: 'ゲートをバイポーラのベースのように順バイアスする', ko: '게이트를 BJT 베이스처럼 순방향 바이어스한다' },
      text: {
        zh: 'N 沟道 JFET 的栅极必须不高于源极（$v_{GS}\\le 0$）；一旦正偏到约 0.5–0.7 V，PN 结导通、栅流猛增，输入电阻崩塌且波形失真，严重时会损坏器件。P 沟道则相反，$v_{GS}\\ge 0$。',
        en: 'An N-channel gate must stay at or below its source ($v_{GS}\\le 0$). Forward-biasing it by about 0.5–0.7 V turns the junction on, collapses the input resistance, distorts the signal, and can destroy the part. P-channel devices are the opposite: $v_{GS}\\ge 0$.',
        ja: 'N チャネルのゲートはソース以下（$v_{GS}\\le 0$）に保つ必要があります。0.5〜0.7 V ほど順バイアスすると PN 接合が導通し、入力抵抗が崩れて歪みが生じ、最悪の場合は破損します。P チャネルは逆に $v_{GS}\\ge 0$ です。',
        ko: 'N채널 게이트는 소스 이하($v_{GS}\\le 0$)로 유지해야 합니다. 약 0.5~0.7 V 순방향 바이어스되면 PN 접합이 켜져 입력 저항이 무너지고 파형이 왜곡되며 심하면 소자가 망가집니다. P채널은 반대로 $v_{GS}\\ge 0$입니다.',
      },
    },
    {
      title: { zh: '套用 MOSFET 的增强型公式或取错 $V_P$ 符号', en: 'Using enhancement-MOSFET formulas or the wrong sign for $V_P$', ja: 'MOSFET のエンハンスメント形の式や誤った $V_P$ の符号を使う', ko: 'MOSFET 증가형 공식이나 잘못된 $V_P$ 부호를 쓴다' },
      text: {
        zh: 'JFET 只有耗尽型，$v_{GS}=0$ 时已经导通；N 沟道 $V_P<0$，不要写成 $v_{GS}-V_T$ 的正阈值形式。使用平方律前还要确认 $v_{DS}\\ge v_{GS}-V_P$，否则实际工作在可变电阻区。',
        en: 'JFETs are depletion-mode only: they conduct at $v_{GS}=0$, and for N-channel $V_P<0$ — do not plug in a positive threshold $V_T$. Also verify $v_{DS}\\ge v_{GS}-V_P$ before using the square law, or the device is actually in the ohmic region.',
        ja: 'JFET はディプレッション形だけで、$v_{GS}=0$ でも導通します。N チャネルでは $V_P<0$ であり、正のしきい値 $V_T$ の形にしてはいけません。二乗則を使う前に $v_{DS}\\ge v_{GS}-V_P$ を確認しないと、実際は可変抵抗領域です。',
        ko: 'JFET는 공핍형뿐이라 $v_{GS}=0$에서도 도통하며, N채널은 $V_P<0$이므로 양의 문턱 전압 $V_T$ 형태로 쓰면 안 됩니다. 제곱 법칙을 쓰기 전에 $v_{DS}\\ge v_{GS}-V_P$를 확인하지 않으면 실제로는 가변 저항 영역입니다.',
      },
    },
    {
      title: { zh: '二次方程不取舍根、忽视器件离散性', en: 'Keeping both quadratic roots and ignoring part spread', ja: '二次方程式の不適切な根を残し、部品ばらつきを無視する', ko: '이차방정식의 부적절한 근을 남기고 부품 편차를 무시한다' },
      text: {
        zh: '自偏置方程的两个根中只有一个满足 $V_P<V_{GS}<0$ 与 $I_D<I_{DSS}$；另一根对应沟道已夹断，必须舍去。实际 J201 的 $I_{DSS}$ 与 $V_P$ 范围很宽，同型号不同管子 Q 点可能相差很大，设计时应留可调偏置或依靠 $R_S$ 负反馈。',
        en: 'Of the two self-bias roots, only one satisfies $V_P<V_{GS}<0$ and $I_D<I_{DSS}$; the other implies a pinched-off channel and must be discarded. Real J201 parts span wide $I_{DSS}$ and $V_P$ ranges, so two devices of the same type can sit at very different Q-points — design with adjustable bias or rely on $R_S$ feedback.',
        ja: '自己バイアス方程式の 2 つの根のうち、$V_P<V_{GS}<0$ かつ $I_D<I_{DSS}$ を満たすのは 1 つだけです。もう一方はチャネルがピンチオフした状態に対応するので捨てます。実物の J201 は $I_{DSS}$ と $V_P$ の範囲が広く、同じ型番でも Q 点が大きく異なることがあるため、調整可能なバイアスや $R_S$ の負帰還を活用します。',
        ko: '자기 바이어스 방정식의 두 근 중 $V_P<V_{GS}<0$이고 $I_D<I_{DSS}$인 근은 하나뿐입니다. 다른 근은 채널이 이미 핀치오프된 경우이므로 버려야 합니다. 실제 J201은 $I_{DSS}$와 $V_P$ 범위가 넓어 같은 모델이라도 Q점이 크게 달라질 수 있으므로 조정 가능한 바이어스나 $R_S$ 부귀환을 활용하세요.',
      },
    },
    {
      title: { zh: '把 JFET 输入电阻当成无穷大、忽视引脚差异', en: 'Treating JFET input resistance as infinite and ignoring pinout differences', ja: 'JFET の入力抵抗を無限大とみなし、ピン配置の違いを無視する', ko: 'JFET 입력 저항을 무한대로 보고 핀 배열 차이를 무시한다' },
      text: {
        zh: 'JFET 栅极反偏漏电流虽小却不为零，且约每升 10 °C 翻倍，输入电阻有限（不如 MOSFET）；电路输入电阻还受偏置电阻 $R_G$ 限制。另外 J201 的 TO-92 引脚顺序因厂家而异（D-S-G 或 S-D-G），照搬别人的接线可能直接把栅极接反。',
        en: 'Reverse gate leakage is small but not zero, roughly doubling every 10 °C, so JFET input resistance is finite (below a MOSFET), and the circuit input resistance is further limited by the bias resistor $R_G$. Also, J201 TO-92 pin order differs by maker (D-S-G or S-D-G), so copying a random hookup can reverse-bias the gate the wrong way.',
        ja: '逆バイアスしたゲートの漏れ電流は小さいもののゼロではなく、10 °C 上昇ごとにおよそ 2 倍になるため、JFET の入力抵抗は有限（MOSFET より低い）です。回路の入力抵抗はバイアス抵抗 $R_G$ でも制限されます。さらに J201 の TO-92 ピン順はメーカーによって異なる（D-S-G または S-D-G）ので、よその配線をそのまま真似るとゲートを逆に接続しかねません。',
        ko: '역바이어스된 게이트 누설 전류는 작지만 0이 아니고 약 10 °C마다 두 배가 되므로 JFET 입력 저항은 유한하며(MOSFET보다 낮음), 회로 입력 저항은 바이어스 저항 $R_G$로도 제한됩니다. 또한 J201의 TO-92 핀 순서는 제조사마다 달라(D-S-G 또는 S-D-G) 남의 배선을 그대로 따라 하면 게이트를 잘못 연결할 수 있습니다.',
      },
    },
  ],
  examTips: {
    zh: [
      'JFET 只有耗尽型（常开）：$v_{GS}=0$ 时 $i_D=I_{DSS}$，N 沟道夹断电压 $V_P<0$，转移特性为平方律 $i_D=I_{DSS}(1-v_{GS}/V_P)^2$。',
      '放大区判据：$V_P<v_{GS}\\le 0$ 且 $v_{DS}\\ge v_{GS}-V_P$；先验饱和，再用 $g_m=2I_{DQ}/(V_{GSQ}-V_P)=2\\sqrt{I_{DSS}I_{DQ}}/|V_P|$。',
      '自偏置 $V_{GSQ}=-I_{DQ}R_S$：联立平方律解二次方程，舍去使 $V_{GS}\\le V_P$ 的根；$V_{DSQ}=V_{DD}-I_{DQ}(R_D+R_S)$。',
      '共源 $A_v=-g_m(R_D\\parallel R_L)/(1+g_mR_S)$（$R_S$ 旁路时分母为 1）；$R_i\\approx R_G$，$R_o\\approx R_D$；栅极反偏使 $R_i$ 很高但有限，不如 MOSFET。',
    ],
    en: [
      'JFETs are depletion-mode only (normally on): at $v_{GS}=0$, $i_D=I_{DSS}$; for N-channel the pinch-off voltage is $V_P<0$ and the square law is $i_D=I_{DSS}(1-v_{GS}/V_P)^2$.',
      'Saturation requires $V_P<v_{GS}\\le 0$ and $v_{DS}\\ge v_{GS}-V_P$. Verify this first, then use $g_m=2I_{DQ}/(V_{GSQ}-V_P)=2\\sqrt{I_{DSS}I_{DQ}}/|V_P|$.',
      'Self-bias: $V_{GSQ}=-I_{DQ}R_S$. Solve the quadratic together with the square law and reject the root that gives $V_{GS}\\le V_P$; then $V_{DSQ}=V_{DD}-I_{DQ}(R_D+R_S)$.',
      'Common source: $A_v=-g_m(R_D\\parallel R_L)/(1+g_mR_S)$ (denominator 1 with $R_S$ bypassed); $R_i\\approx R_G$, $R_o\\approx R_D$. Reverse gate bias gives high but finite $R_i$, lower than a MOSFET.',
    ],
    ja: [
      'JFET はディプレッション形（ノーマリオン）のみ。$v_{GS}=0$ で $i_D=I_{DSS}$、N チャネルのピンチオフ電圧は $V_P<0$、伝達特性は二乗則 $i_D=I_{DSS}(1-v_{GS}/V_P)^2$ です。',
      '飽和領域の条件は $V_P<v_{GS}\\le 0$ かつ $v_{DS}\\ge v_{GS}-V_P$。先に確認してから $g_m=2I_{DQ}/(V_{GSQ}-V_P)=2\\sqrt{I_{DSS}I_{DQ}}/|V_P|$ を使います。',
      '自己バイアスは $V_{GSQ}=-I_{DQ}R_S$。二乗則と連立して二次方程式を解き、$V_{GS}\\le V_P$ になる根を捨て、$V_{DSQ}=V_{DD}-I_{DQ}(R_D+R_S)$ を求めます。',
      '共源：$A_v=-g_m(R_D\\parallel R_L)/(1+g_mR_S)$（$R_S$ バイパス時は分母 1）、$R_i\\approx R_G$、$R_o\\approx R_D$。ゲート逆バイアスで $R_i$ は高いが有限で、MOSFET には及びません。',
    ],
    ko: [
      'JFET는 공핍형(노멀리 온)뿐입니다. $v_{GS}=0$일 때 $i_D=I_{DSS}$이고 N채널 핀치오프 전압은 $V_P<0$이며 전달 특성은 제곱 법칙 $i_D=I_{DSS}(1-v_{GS}/V_P)^2$입니다.',
      '포화 영역 조건은 $V_P<v_{GS}\\le 0$이고 $v_{DS}\\ge v_{GS}-V_P$입니다. 먼저 확인한 뒤 $g_m=2I_{DQ}/(V_{GSQ}-V_P)=2\\sqrt{I_{DSS}I_{DQ}}/|V_P|$를 사용하세요.',
      '자기 바이어스는 $V_{GSQ}=-I_{DQ}R_S$입니다. 제곱 법칙과 연립해 이차방정식을 풀고 $V_{GS}\\le V_P$가 되는 근을 버린 뒤 $V_{DSQ}=V_{DD}-I_{DQ}(R_D+R_S)$를 구합니다.',
      '공통 소스: $A_v=-g_m(R_D\\parallel R_L)/(1+g_mR_S)$($R_S$ 바이패스 시 분모 1), $R_i\\approx R_G$, $R_o\\approx R_D$. 게이트 역바이어스로 $R_i$는 높지만 유한하며 MOSFET보다 낮습니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: 'N 沟道 JFET 的 $I_{DSS}=8$ mA、$V_P=-4$ V，工作在恒流区且 $v_{GS}=-2$ V，则漏极电流 $i_D$ 约为？',
        en: 'An N-channel JFET has $I_{DSS}=8$ mA and $V_P=-4$ V. In the constant-current region with $v_{GS}=-2$ V, the drain current $i_D$ is about:',
        ja: 'N チャネル JFET で $I_{DSS}=8$ mA、$V_P=-4$ V、定電流領域で $v_{GS}=-2$ V のとき、ドレイン電流 $i_D$ はおよそいくら？',
        ko: 'N채널 JFET의 $I_{DSS}=8$ mA, $V_P=-4$ V이고 정전류 영역에서 $v_{GS}=-2$ V일 때 드레인 전류 $i_D$는 약 얼마일까요?',
      },
      options: {
        zh: ['8 mA', '2 mA', '4 mA', '6 mA'],
        en: ['8 mA', '2 mA', '4 mA', '6 mA'],
        ja: ['8 mA', '2 mA', '4 mA', '6 mA'],
        ko: ['8 mA', '2 mA', '4 mA', '6 mA'],
      },
      answer: 1,
      explain: {
        zh: '平方律：$i_D=I_{DSS}(1-v_{GS}/V_P)^2=8\\times(1-(-2)/(-4))^2=8\\times 0.5^2=2$ mA。8 mA 是 $v_{GS}=0$ 时的 $I_{DSS}$；4 mA 只做了线性插值 $8\\times 0.5$，忘了平方；6 mA 错算成 $8\\times(1-0.5^2)$。',
        en: 'Square law: $i_D=I_{DSS}(1-v_{GS}/V_P)^2=8\\times(1-(-2)/(-4))^2=8\\times 0.5^2=2$ mA. 8 mA is $I_{DSS}$ at $v_{GS}=0$; 4 mA is the linear interpolation $8\\times 0.5$ that forgets to square; 6 mA comes from the wrong form $8\\times(1-0.5^2)$.',
        ja: '二乗則より $i_D=I_{DSS}(1-v_{GS}/V_P)^2=8\\times(1-(-2)/(-4))^2=8\\times 0.5^2=2$ mA です。8 mA は $v_{GS}=0$ の $I_{DSS}$、4 mA は二乗を忘れた線形補間 $8\\times 0.5$、6 mA は $8\\times(1-0.5^2)$ という誤った式の結果です。',
        ko: '제곱 법칙에 따라 $i_D=I_{DSS}(1-v_{GS}/V_P)^2=8\\times(1-(-2)/(-4))^2=8\\times 0.5^2=2$ mA입니다. 8 mA는 $v_{GS}=0$일 때의 $I_{DSS}$이고, 4 mA는 제곱을 빠뜨린 선형 보간 $8\\times 0.5$, 6 mA는 $8\\times(1-0.5^2)$라는 잘못된 식의 결과입니다.',
      },
    },
    {
      question: {
        zh: 'N 沟道 JFET 的 $V_P=-3$ V，$v_{GS}=-1$ V，$v_{DS}=1$ V，此时它工作在？',
        en: 'An N-channel JFET has $V_P=-3$ V and is biased at $v_{GS}=-1$ V, $v_{DS}=1$ V. Which region is it in?',
        ja: 'N チャネル JFET で $V_P=-3$ V、$v_{GS}=-1$ V、$v_{DS}=1$ V のとき、どの領域で動作している？',
        ko: 'N채널 JFET의 $V_P=-3$ V이고 $v_{GS}=-1$ V, $v_{DS}=1$ V로 바이어스되었습니다. 어느 영역에서 동작할까요?',
      },
      options: {
        zh: ['恒流（饱和）区', '截止区', '可变电阻（欧姆）区', '栅极击穿区'],
        en: ['Constant-current (saturation) region', 'Cutoff region', 'Variable-resistance (ohmic) region', 'Gate breakdown region'],
        ja: ['定電流（飽和）領域', '遮断領域', '可変抵抗（オーミック）領域', 'ゲート破壊領域'],
        ko: ['정전류(포화) 영역', '차단 영역', '가변 저항(옴성) 영역', '게이트 항복 영역'],
      },
      answer: 2,
      explain: {
        zh: '饱和区边界为 $v_{DS}=v_{GS}-V_P=-1-(-3)=2$ V。现在 $v_{DS}=1$ V $<2$ V，漏端尚未预夹断，所以工作在可变电阻（欧姆）区。选恒流区是漏了 $v_{DS}\\ge v_{GS}-V_P$ 的检验；选截止区是把负的 $v_{GS}$ 误当成截止（截止条件是 $v_{GS}\\le V_P=-3$ V）。',
        en: 'The saturation boundary is $v_{DS}=v_{GS}-V_P=-1-(-3)=2$ V. Since $v_{DS}=1$ V is below 2 V, the drain end is not yet pinched off, so the device is in the variable-resistance (ohmic) region. Choosing saturation skips the $v_{DS}\\ge v_{GS}-V_P$ check; choosing cutoff mistakes a negative $v_{GS}$ for cutoff (cutoff needs $v_{GS}\\le V_P=-3$ V).',
        ja: '飽和領域の境界は $v_{DS}=v_{GS}-V_P=-1-(-3)=2$ V です。$v_{DS}=1$ V は 2 V より小さいのでドレイン端はまだピンチオフせず、可変抵抗（オーミック）領域です。飽和領域を選ぶと $v_{DS}\\ge v_{GS}-V_P$ の確認を怠ったことになり、遮断領域を選ぶと負の $v_{GS}$ を遮断と誤解しています（遮断は $v_{GS}\\le V_P=-3$ V）。',
        ko: '포화 영역의 경계는 $v_{DS}=v_{GS}-V_P=-1-(-3)=2$ V입니다. 현재 $v_{DS}=1$ V가 2 V보다 작아 드레인 끝이 아직 핀치오프되지 않았으므로 가변 저항(옴성) 영역입니다. 정전류 영역을 고르면 $v_{DS}\\ge v_{GS}-V_P$ 확인을 빠뜨린 것이고, 차단 영역을 고르면 음의 $v_{GS}$를 차단으로 오해한 것입니다(차단은 $v_{GS}\\le V_P=-3$ V).',
      },
    },
    {
      question: {
        zh: '为使 N 沟道 JFET 的栅-沟道 PN 结保持反偏并能正常放大，栅源电压应满足？',
        en: 'To keep the gate–channel PN junction of an N-channel JFET reverse-biased for normal amplification, the gate–source voltage should be:',
        ja: 'N チャネル JFET のゲート・チャネル PN 接合を逆バイアスのまま正常に増幅するには、ゲート・ソース間電圧をどうすればよい？',
        ko: 'N채널 JFET의 게이트-채널 PN 접합을 역바이어스로 유지하며 정상 증폭하려면 게이트-소스 전압은 어떠해야 할까요?',
      },
      options: {
        zh: ['$V_P<v_{GS}\\le 0$（零或负值，且高于夹断电压）', '$v_{GS}\\ge +0.7$ V，让 PN 结正偏', '固定为 $+5$ V', '正负均可，JFET 没有极性要求'],
        en: ['$V_P<v_{GS}\\le 0$ (zero or negative, but above pinch-off)', '$v_{GS}\\ge +0.7$ V so the PN junction is forward-biased', 'Fixed at $+5$ V', 'Either polarity; JFETs have no polarity requirement'],
        ja: ['$V_P<v_{GS}\\le 0$（0 または負で、ピンチオフ電圧より高い）', '$v_{GS}\\ge +0.7$ V にして PN 接合を順バイアスする', '$+5$ V に固定する', '正負どちらでもよく、JFET に極性の制約はない'],
        ko: ['$V_P<v_{GS}\\le 0$(0 또는 음수이면서 핀치오프 전압보다 높음)', '$v_{GS}\\ge +0.7$ V로 PN 접합을 순방향 바이어스한다', '$+5$ V로 고정한다', '양쪽 다 가능하며 JFET에는 극성 제약이 없다'],
      },
      answer: 0,
      explain: {
        zh: 'N 沟道 JFET 的栅极是 p 区、沟道是 n 区，只有栅极电位不高于源极（$v_{GS}\\le 0$）才能让 PN 结反偏、$i_G\\approx0$；同时要高于 $V_P$ 才不截止，所以 $V_P<v_{GS}\\le 0$。正偏到约 0.7 V 会使栅流急增、输入电阻崩溃；极性无所谓更是错误，P 沟道才需要 $v_{GS}\\ge 0$。',
        en: 'For an N-channel JFET the gate is p-type and the channel n-type, so the junction is reverse-biased only when the gate is no higher than the source ($v_{GS}\\le 0$), keeping $i_G\\approx 0$; it must also stay above $V_P$ to avoid cutoff, hence $V_P<v_{GS}\\le 0$. Forward bias of about 0.7 V causes heavy gate current and ruins the input resistance, and polarity clearly matters — P-channel parts need $v_{GS}\\ge 0$.',
        ja: 'N チャネル JFET のゲートは p 型、チャネルは n 型なので、PN 接合を逆バイアスして $i_G\\approx0$ にするにはゲートをソース以上にしない（$v_{GS}\\le 0$）必要があります。遮断しないためには $V_P$ より高くするので、$V_P<v_{GS}\\le 0$ です。約 0.7 V の順バイアスではゲート電流が急増して入力抵抗が崩れます。極性に制約がないというのも誤りで、P チャネルでは $v_{GS}\\ge 0$ が必要です。',
        ko: 'N채널 JFET의 게이트는 p형, 채널은 n형이므로 PN 접합을 역바이어스해 $i_G\\approx0$으로 유지하려면 게이트를 소스보다 높이지 않아야 합니다($v_{GS}\\le 0$). 동시에 차단되지 않으려면 $V_P$보다 높아야 하므로 $V_P<v_{GS}\\le 0$입니다. 약 0.7 V 순방향 바이어스는 게이트 전류를 급증시켜 입력 저항을 무너뜨리고, 극성이 상관없다는 설명도 틀렸습니다. P채널은 $v_{GS}\\ge 0$이 필요합니다.',
      },
    },
  ],
  related: ['mosfet', 'bjt', 'opamp', 'current-source'],
  lab: { engine: 'jfet' },
  model3d: { kind: 'to92', label: 'J201', pins: 3, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '模拟电子技术 · 第4章 场效应三极管及放大电路（4.8 结型场效应管 JFET 及其放大电路）',
    '模拟电子技术 · 第4章 场效应三极管及放大电路（4.10 各种 FET 的特性及使用注意事项）',
    '核心讲义 · 模电一、半导体器件与二极管（FET 分类与转移特性识别）',
    '核心讲义 · 模电二、基本放大电路：从 Q 点到 Av、Ri、Ro',
  ],
};

export default doc;
