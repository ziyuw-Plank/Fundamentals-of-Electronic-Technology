import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'varactor-diode',
  course: 'analog',
  category: 'diode',
  chapter: 'analog-3',
  order: 46,
  level: 'core',
  name: { zh: '变容二极管', en: 'Varactor Diode', ja: 'バラクタダイオード', ko: '버랙터 다이오드' },
  alias: { zh: '变容管 / 可变电容二极管 / 调谐二极管 / Varicap', en: 'Varicap / Tuning diode / Voltage-variable capacitor', ja: '可変容量ダイオード / バリキャップ', ko: '바리캡 / 가변 커패시턴스 다이오드' },
  symbol: 'varactor',
  tagline: {
    zh: '一个由电压控制的电容：反向偏压越大，PN 结耗尽层越宽，结电容越小。',
    en: 'A capacitor controlled by voltage: more reverse bias widens the depletion layer and shrinks the junction capacitance.',
    ja: '電圧で容量が変わるコンデンサ。逆バイアスが大きいほど空乏層が広がり、接合容量が小さくなります。',
    ko: '전압으로 커패시턴스가 변하는 소자입니다. 역바이어스가 클수록 공핍층이 넓어져 접합 커패시턴스가 줄어듭니다.',
  },
  analogy: {
    zh: '把 PN 结的耗尽层想成两块电容极板之间的“绝缘垫片”。反向电压越大，垫片被拉得越厚，两块极板离得越远，电容量就越小；反向电压减小，垫片变薄，电容又变大。它不像普通电容那样固定不变，而像一个可以用电压拧的旋钮。',
    en: 'Think of the depletion layer as the insulating spacer between two capacitor plates. A larger reverse voltage pulls the spacer thicker, moving the plates apart and lowering the capacitance; less reverse voltage thins it and raises the capacitance again. Unlike a fixed capacitor, it is a knob you can turn with voltage.',
    ja: 'PN 接合の空乏層を、コンデンサの 2 枚の極板の間にある「絶縁スペーサー」と考えてください。逆電圧が大きいほどスペーサーが厚くなり極板間隔が広がって容量は減り、逆電圧が小さいと薄くなって容量は増えます。固定容量と違い、電圧で回せるつまみのような素子です。',
    ko: 'PN 접합의 공핍층을 커패시터 두 극판 사이의 ‘절연 스페이서’라고 생각해 보세요. 역전압이 클수록 스페이서가 두꺼워져 극판 간격이 멀어지고 커패시턴스가 줄어듭니다. 역전압이 작아지면 얇아져 커패시턴스가 다시 커집니다. 고정 커패시터와 달리 전압으로 돌리는 손잡이 같은 소자입니다.',
  },
  overview: {
    zh: '变容二极管（变容管、Varicap）是专门利用 PN 结反偏势垒电容的二极管。普通二极管反偏时耗尽层随电压变化，结电容本来很小；变容管通过掺杂设计把这一效应做大，使结电容在几皮法到数百皮法范围内随反向电压连续可调，并且不导通、几乎不消耗直流电流。它的核心参数是零偏结电容 $C_{j0}$、调谐比（低反压与高反压下结电容之比）和品质因数 $Q$。典型用途是高频调谐：把变容管与电感组成 LC 谐振回路，改变反向控制电压就改变 $C_j$，从而改变谐振频率 $f_0=1/(2\\pi\\sqrt{LC_j})$，实现收音机电子调台、锁相环和压控振荡器（VCO）。使用时必须保持反向偏置，正向导通会破坏电容特性甚至烧坏器件。',
    en: 'A varactor (varicap, tuning diode) is a diode engineered to exploit the reverse-biased junction (barrier) capacitance of a PN junction. In an ordinary diode the depletion layer widens with reverse voltage and the junction capacitance is small; a varactor is doped so this capacitance becomes a usable, continuously variable value from a few picofarads to hundreds of picofarads while it stays non-conducting and draws almost no DC current. Key parameters are the zero-bias capacitance $C_{j0}$, the tuning ratio (capacitance at low reverse bias divided by that at high reverse bias), and the quality factor $Q$. Its classic job is high-frequency tuning: put it in an LC tank and vary the reverse control voltage to change $C_j$, which changes the resonant frequency $f_0=1/(2\\pi\\sqrt{LC_j})$ — electronic radio tuning, phase-locked loops and voltage-controlled oscillators (VCOs). It must remain reverse-biased; forward conduction destroys the capacitor behavior and can damage the device.',
    ja: 'バラクタダイオード（バリキャップ、同調ダイオード）は、PN 接合を逆バイアスしたときのバリア容量を積極的に利用するダイオードです。通常のダイオードでも逆電圧で空乏層が広がり接合容量は変化しますが、バラクタはドーピングを工夫してこの容量を数 pF〜数百 pF の実用範囲で連続可変にし、非導通のまま直流電流をほとんど流しません。主なパラメータはゼロバイアス容量 $C_{j0}$、容量比（低い逆バイアス時と高い逆バイアス時の接合容量の比）、品質係数 $Q$ です。代表的な用途は高周波同調で、LC 共振回路に組み込み、逆方向制御電圧を変えて $C_j$ を変えれば共振周波数 $f_0=1/(2\\pi\\sqrt{LC_j})$ が変わり、ラジオの電子同調、PLL、電圧制御発振器（VCO）を実現できます。必ず逆バイアスで使い、順方向導通させると容量特性が失われ、素子を壊すおそれがあります。',
    ko: '버랙터 다이오드(바리캡, 튜닝 다이오드)는 PN 접합의 역바이어스 장벽 커패시턴스를 적극적으로 이용하는 다이오드입니다. 일반 다이오드도 역전압에 따라 공핍층이 넓어지며 접합 커패시턴스가 변하지만, 버랙터는 도핑을 설계해 이 커패시턴스를 수 pF~수백 pF 범위에서 연속 가변으로 만들고 비도통 상태에서 직류 전류를 거의 소비하지 않습니다. 핵심 파라미터는 제로 바이어스 커패시턴스 $C_{j0}$, 용량비(낮은 역바이어스와 높은 역바이어스에서의 접합 커패시턴스 비), 품질 계수 $Q$입니다. 대표 용도는 고주파 동조입니다. LC 공진 회로에 넣고 역방향 제어 전압을 바꿔 $C_j$를 바꾸면 공진 주파수 $f_0=1/(2\\pi\\sqrt{LC_j})$가 변해 라디오 전자 동조, 위상 고정 루프(PLL), 전압 제어 발진기(VCO)를 구현합니다. 반드시 역바이어스로 사용해야 하며 순방향으로 도통시키면 커패시터 특성이 사라지고 소자가 손상될 수 있습니다.',
  },
  principle: [
    {
      title: { zh: '① 反偏 PN 结为什么像电容', en: '① Why a reverse-biased PN junction acts like a capacitor', ja: '① 逆バイアス PN 接合がコンデンサに見える理由', ko: '① 역바이어스 PN 접합이 커패시터처럼 보이는 이유' },
      text: {
        zh: 'PN 结反偏时，P 区和 N 区多数载流子被拉离结面，中间留下几乎不含自由载流子的耗尽层；耗尽层两侧分别是带负电的受主离子和带正电的施主离子，相当于电容器的两块“极板”，而耗尽层本身是绝缘介质。于是反偏 PN 结呈现势垒电容 $C_b$（也叫结电容、势垒电容）。反向电压越大，耗尽层越宽，相当于极板间距 $d$ 越大，由 $C=\\varepsilon A/d$ 可知电容越小。变容二极管就是把这个效应做成产品：它工作在反向偏置区，不导通，只表现为一个受电压控制的小电容。',
        en: 'Under reverse bias, majority carriers are pulled away from the junction, leaving a depletion layer nearly free of mobile carriers. The two edges of that layer hold negative acceptor ions and positive donor ions — effectively two capacitor plates — while the depleted semiconductor itself is the insulating dielectric. So the reverse-biased junction shows a barrier capacitance $C_b$ (junction capacitance). A larger reverse voltage widens the depletion layer, increasing the effective plate spacing $d$; since $C=\\varepsilon A/d$, the capacitance falls. A varactor is engineered to make this effect large and predictable: it operates reverse-biased, does not conduct, and behaves as a small voltage-controlled capacitor.',
        ja: '逆バイアスすると多数キャリアが接合面から遠ざけられ、可動キャリアのほとんどない空乏層が残ります。空乏層の両端には負に帯電したアクセプタイオンと正に帯電したドナーイオンが並び、ちょうどコンデンサの 2 枚の極板のように働き、空乏層自体が絶縁体の役割をします。したがって逆バイアス PN 接合はバリア容量 $C_b$（接合容量）を示します。逆電圧が大きいほど空乏層が広がり、極板間距離 $d$ が増えるので $C=\\varepsilon A/d$ より容量は小さくなります。バラクタダイオードはこの効果を大きく安定して使えるように設計した素子で、逆バイアスで非導通のまま、電圧で制御される小さなコンデンサとして働きます。',
        ko: '역바이어스되면 다수 캐리어가 접합면에서 멀어져 이동 캐리어가 거의 없는 공핍층이 남습니다. 공핍층 양끝에는 음으로 대전된 억셉터 이온과 양으로 대전된 도너 이온이 늘어서 마치 커패시터의 두 극판처럼 작용하고, 공핍층 자체가 절연체 역할을 합니다. 그래서 역바이어스 PN 접합은 장벽 커패시턴스 $C_b$(접합 커패시턴스)를 보입니다. 역전압이 클수록 공핍층이 넓어져 극판 간격 $d$가 커지므로 $C=\\varepsilon A/d$에 따라 커패시턴스가 작아집니다. 버랙터 다이오드는 이 효과를 크고 안정적으로 쓰도록 설계한 소자로, 역바이어스에서 비도통인 채 전압으로 제어되는 작은 커패시터처럼 동작합니다.',
      },
    },
    {
      title: { zh: '② 结电容随反压变化的规律', en: '② How junction capacitance varies with reverse voltage', ja: '② 接合容量が逆電圧で変わる法則', ko: '② 역전압에 따른 접합 커패시턴스 변화' },
      text: {
        zh: '结电容常用经验公式 $C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$ 描述：$C_{j0}$ 是零偏时的结电容，$V_{bi}$ 是内建电势（硅约 0.7 V），$m$ 是结梯度系数（缓变结约 1/3，突变结约 1/2，超突变结可大于 1/2）。可见 $V_R$ 增大时 $C_j$ 单调减小，且不是线性的——低压段变化快，高压段趋缓。厂家会给出 $C_j$–$V_R$ 曲线和容量比；例如某变容管 $V_R=1$ V 时 40 pF、$V_R=8$ V 时 8 pF，则容量比约 5:1。选型时还要看品质因数 $Q=1/(\\omega C_j R_s)$ 与串联电阻 $R_s$，Q 越高，谐振回路损耗越小、选择性越好。',
        en: 'The junction capacitance is commonly modeled as $C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$: $C_{j0}$ is the zero-bias capacitance, $V_{bi}$ the built-in potential (about 0.7 V for silicon), and $m$ the junction grading coefficient (about 1/3 for a graded junction, 1/2 for an abrupt junction, and above 1/2 for hyperabrupt devices). So $C_j$ falls monotonically as $V_R$ rises, and nonlinearly — it changes quickly at low voltage and flattens at higher voltage. Datasheets give a $C_j$–$V_R$ curve and a tuning ratio; for example, 40 pF at $V_R=1$ V and 8 pF at $V_R=8$ V gives a ratio of about 5:1. Also check the quality factor $Q=1/(\\omega C_j R_s)$ and series resistance $R_s$: higher Q means lower tank loss and better selectivity.',
        ja: '接合容量は経験的に $C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$ で表されます。$C_{j0}$ はゼロバイアス容量、$V_{bi}$ は内部電位（シリコンで約 0.7 V）、$m$ は接合の濃度分布係数（傾斜接合で約 1/3、階段接合で約 1/2、ハイパーアブラプト接合では 1/2 より大きくできます）。$V_R$ が増えると $C_j$ は単調に減り、しかも非線形で、低電圧側で急に、高電圧側で緩やかに変化します。データシートには $C_j$–$V_R$ 曲線と容量比が載っています。例えば $V_R=1$ V で 40 pF、$V_R=8$ V で 8 pF なら容量比は約 5:1 です。選定時には品質係数 $Q=1/(\\omega C_j R_s)$ と直列抵抗 $R_s$ も確認します。Q が高いほど共振回路の損失が小さく選択度が良くなります。',
        ko: '접합 커패시턴스는 경험식 $C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$로 설명합니다. $C_{j0}$는 영바이어스 커패시턴스, $V_{bi}$는 내장 전위(실리콘 약 0.7 V), $m$은 접합 농도 분포 계수(점진 접합 약 1/3, 급변 접합 약 1/2, 초급변 접합은 1/2보다 큼)입니다. $V_R$이 커지면 $C_j$는 단조 감소하며 비선형입니다. 저전압에서 빠르게 변하고 고전압에서 완만해집니다. 데이터시트에는 $C_j$–$V_R$ 곡선과 용량비가 있습니다. 예를 들어 $V_R=1$ V에서 40 pF, $V_R=8$ V에서 8 pF이면 용량비는 약 5:1입니다. 선택 시 품질 계수 $Q=1/(\\omega C_j R_s)$와 직렬 저항 $R_s$도 확인해야 합니다. Q가 높을수록 공진 회로 손실이 작고 선택도가 좋습니다.',
      },
    },
    {
      title: { zh: '③ 在 LC 回路里把电压变成频率', en: '③ Turning voltage into frequency in an LC tank', ja: '③ LC 回路で電圧を周波数に変える', ko: '③ LC 회로에서 전압을 주파수로 바꾸기' },
      text: {
        zh: '把变容管通过一个小电容耦合（或直接并联）到电感 $L$ 两端，就组成电调谐 LC 谐振回路。忽略耦合电容和寄生参数时，谐振频率 $f_0=\\frac{1}{2\\pi\\sqrt{L C_j}}$。当控制电压 $V_R$ 从 1 V 调到 8 V，若 $C_j$ 从 40 pF 降到 8 pF，频率会提高 $\\sqrt{40/8}=\\sqrt5\\approx2.24$ 倍——这正是收音机覆盖整个波段的方式。注意变容管不能像普通电容那样随便接：它的阴极必须接控制电压的高电位端，保证始终反偏；控制电压要叠加在交流回路上时，通常经大电阻或高频扼流圈馈入，避免交流信号被控制源短路。此外 $C_j$–$V_R$ 的非线性会使大信号调谐产生失真，高要求场合会采用背靠背双变容管或线性化补偿。',
        en: 'Connect a varactor across an inductor $L$ (directly in parallel or through a small coupling capacitor) and you have an electronically tuned LC tank. Neglecting coupling and parasitics, the resonant frequency is $f_0=\\frac{1}{2\\pi\\sqrt{L C_j}}$. If the control voltage $V_R$ moves from 1 V to 8 V and $C_j$ drops from 40 pF to 8 pF, the frequency rises by $\\sqrt{40/8}=\\sqrt5\\approx2.24$ times — exactly how a radio covers a whole band. The varactor cannot be connected just like a fixed capacitor: its cathode must face the higher control potential so it stays reverse-biased, and the control voltage is usually fed through a large resistor or RF choke so the AC tank signal is not shorted by the control source. The nonlinear $C_j$–$V_R$ curve can also distort large-signal tuning; demanding designs use back-to-back varactors or linearization techniques.',
        ja: 'バラクタを小さなコンデンサ経由または直接インダクタ $L$ に並列接続すると、電子同調 LC 共振回路になります。結合容量や寄生分を無視すれば共振周波数は $f_0=\\frac{1}{2\\pi\\sqrt{L C_j}}$ です。制御電圧 $V_R$ を 1 V から 8 V に変え、$C_j$ が 40 pF から 8 pF に下がれば、周波数は $\\sqrt{40/8}=\\sqrt5\\approx2.24$ 倍になり、ラジオがバンド全体をカバーできる仕組みそのものです。固定コンデンサと同じようには接続できません。カソードを制御電圧の高電位側に向けて常に逆バイアスになるようにし、制御電圧は大きな抵抗や高周波チョークを通して供給して、交流信号が制御電源で短絡されないようにします。$C_j$–$V_R$ の非線形性は大信号で歪みを生むため、厳しい用途では逆直列（バックツーバック）の 2 個使いや線形化補償を用います。',
        ko: '버랙터를 작은 커패시터를 통해 또는 직접 인덕터 $L$에 병렬로 연결하면 전자 동조 LC 공진 회로가 됩니다. 결합 커패시턴스와 기생 성분을 무시하면 공진 주파수는 $f_0=\\frac{1}{2\\pi\\sqrt{L C_j}}$입니다. 제어 전압 $V_R$을 1 V에서 8 V로 바꿔 $C_j$가 40 pF에서 8 pF로 줄면 주파수는 $\\sqrt{40/8}=\\sqrt5\\approx2.24$배 올라가며, 라디오가 전체 밴드를 커버하는 원리가 바로 이것입니다. 고정 커패시터처럼 아무렇게나 연결하면 안 됩니다. 캐소드를 제어 전압의 높은 쪽에 두어 항상 역바이어스가 되게 하고, 제어 전압은 큰 저항이나 고주파 초크를 통해 공급해 교류 신호가 제어 전원으로 단락되지 않게 합니다. $C_j$–$V_R$ 곡선의 비선형성은 큰 신호에서 왜곡을 만들 수 있어 까다로운 설계에서는 역방향 직렬 버랙터 두 개나 선형화 보상을 씁니다.',
      },
    },
    {
      title: { zh: '④ 和普通电容、稳压管怎么区分', en: '④ How it differs from a fixed capacitor and a Zener', ja: '④ 固定コンデンサやツェナーダイオードとの違い', ko: '④ 고정 커패시터, 제너 다이오드와의 차이' },
      text: {
        zh: '普通电容的容量由极板面积、介质和间距决定，接在电路里基本不变；变容管是“电压→电容”的转换器，容量随反偏电压连续变化，且需要直流控制电压。它和稳压管都利用反偏 PN 结，但目的不同：稳压管故意工作在反向击穿区，利用击穿后电压几乎不变的特性稳压；变容管则工作在击穿之前的反偏区，利用耗尽层宽度变化得到可变电容，绝不能让反向电压超过其允许值进入击穿。选型时看三个量：工作电压范围内的电容范围（决定调谐覆盖）、容量比（决定调谐带宽）、Q 值（决定回路损耗）；同时注意最高反向电压和最大允许功耗。',
        en: 'A fixed capacitor gets its value from plate area, dielectric and spacing and barely changes in circuit; a varactor is a voltage-to-capacitance converter whose value varies continuously with reverse bias and needs a DC control voltage. Both a varactor and a Zener use a reverse-biased PN junction, but for opposite goals: a Zener is deliberately operated in reverse breakdown so its voltage stays nearly constant for regulation, while a varactor operates below breakdown and uses the depletion-width change as a variable capacitor — its reverse voltage must never exceed the rated limit into breakdown. Check three quantities when selecting: the capacitance range over the control-voltage window (tuning coverage), the tuning ratio (bandwidth), and Q (tank loss), plus maximum reverse voltage and power rating.',
        ja: '固定コンデンサの容量は極板面積・誘電体・間隔で決まり、回路中ではほとんど変わりません。バラクタは「電圧→容量」の変換素子で、逆バイアス電圧により容量が連続的に変わり、直流制御電圧が必要です。ツェナーダイオードと同じく逆バイアス PN 接合を使いますが目的は逆です。ツェナーは逆降伏領域で使い、降伏後の電圧がほぼ一定である性質を安定化に利用します。バラクタは降伏前の逆バイアス領域で使い、空乏層幅の変化を可変容量として利用します。逆電圧を定格以上にして降伏させてはいけません。選定では制御電圧範囲での容量範囲（同調カバー範囲）、容量比（同調帯域）、Q（回路損失）の 3 つを確認し、最大逆電圧と許容電力にも注意します。',
        ko: '고정 커패시터의 값은 극판 면적, 유전체, 간격으로 정해져 회로에서 거의 변하지 않습니다. 버랙터는 ‘전압→커패시턴스’ 변환기로 역바이어스 전압에 따라 값이 연속적으로 변하며 DC 제어 전압이 필요합니다. 버랙터와 제너 다이오드는 모두 역바이어스 PN 접합을 쓰지만 목적은 반대입니다. 제너는 역항복 영역에서 일부러 동작해 항복 후 전압이 거의 일정한 성질을 안정화에 이용하고, 버랙터는 항복 전 역바이어스 영역에서 공핍층 폭 변화를 가변 커패시턴스로 이용합니다. 역전압이 정격을 넘어 항복에 들어가면 안 됩니다. 선택 시 제어 전압 범위에서의 커패시턴스 범위(동조 커버리지), 용량비(동조 대역), Q(회로 손실)를 확인하고 최대 역전압과 허용 전력도 봐야 합니다.',
      },
    },
  ],
  pins: [
    { name: 'K', role: { zh: '阴极：接控制电压的高电位端，使 PN 结保持反向偏置；控制电压越高结电容越小。', en: 'Cathode: connects to the higher control potential so the junction stays reverse-biased; raising this voltage lowers the capacitance.', ja: 'カソード：制御電圧の高電位側に接続し、PN 接合を逆バイアスに保ちます。電圧を上げるほど接合容量は小さくなります。', ko: '캐소드: 제어 전압의 높은 쪽에 연결해 PN 접합을 역바이어스로 유지합니다. 전압이 높을수록 접합 커패시턴스가 작아집니다.' } },
    { name: 'A', role: { zh: '阳极：接参考地或较低电位；必须低于阴极电位，否则变容管正向导通，失去电容特性。', en: 'Anode: reference ground or a lower potential; it must stay below the cathode, otherwise the diode conducts and loses its capacitor behavior.', ja: 'アノード：基準グランドまたは低い電位に接続します。カソードより高くならないようにし、順方向導通させると容量特性が失われます。', ko: '애노드: 기준 접지나 더 낮은 전위에 연결합니다. 캐소드보다 높아지면 순방향 도통해 커패시터 특성을 잃습니다.' } },
  ],
  specs: [
    { label: { zh: '零偏结电容 C_j0', en: 'Zero-bias capacitance C_j0', ja: 'ゼロバイアス容量 C_j0', ko: '제로 바이어스 커패시턴스 C_j0' }, value: { zh: '典型 10–500 pF（视型号与频率）', en: 'Typically 10–500 pF depending on type and frequency', ja: '型番・周波数により 10〜500 pF 程度', ko: '형식과 주파수에 따라 보통 10~500 pF' } },
    { label: { zh: '容量比（调谐比）', en: 'Tuning ratio', ja: '容量比（同調比）', ko: '용량비(동조비)' }, value: { zh: '常见 3:1–15:1（超突变结更高）', en: 'Commonly 3:1–15:1 (hyperabrupt junctions higher)', ja: '一般に 3:1〜15:1（ハイパーアブラプト接合はさらに大）', ko: '보통 3:1~15:1(초급변 접합은 더 큼)' } },
    { label: { zh: '品质因数 Q', en: 'Quality factor Q', ja: '品質係数 Q', ko: '품질 계수 Q' }, value: { zh: '高频下典型几十到几百；$Q=1/(\\omega C_j R_s)$', en: 'Tens to hundreds at RF; $Q=1/(\\omega C_j R_s)$', ja: '高周波で数十〜数百；$Q=1/(\\omega C_j R_s)$', ko: '고주파에서 수십~수백; $Q=1/(\\omega C_j R_s)$' } },
    { label: { zh: '最大反向电压', en: 'Max reverse voltage', ja: '最大逆電圧', ko: '최대 역전압' }, value: { zh: '约 10–30 V（常见调谐管）', en: 'About 10–30 V for common tuning types', ja: '一般的な同調用で約 10〜30 V', ko: '일반 동조용 약 10~30 V' } },
  ],
  formulas: [
    { title: { zh: '结电容随反压变化', en: 'Junction capacitance vs reverse bias', ja: '接合容量と逆電圧の関係', ko: '역전압에 따른 접합 커패시턴스' }, tex: String.raw`C_j=\frac{C_{j0}}{(1+V_R/V_{bi})^m}`, note: { zh: '$V_{bi}$ 为内建电势（Si 约 0.7 V）；突变结 $m\\approx1/2$，缓变结 $m\\approx1/3$。', en: '$V_{bi}$ is the built-in potential (about 0.7 V for Si); $m\\approx1/2$ for an abrupt junction and $m\\approx1/3$ for a graded one.', ja: '$V_{bi}$ は内部電位（Si で約 0.7 V）。階段接合 $m\\approx1/2$、傾斜接合 $m\\approx1/3$。', ko: '$V_{bi}$는 내장 전위(Si 약 0.7 V)이고 급변 접합 $m\\approx1/2$, 점진 접합 $m\\approx1/3$입니다.' } },
    { title: { zh: 'LC 谐振频率', en: 'LC resonant frequency', ja: 'LC 共振周波数', ko: 'LC 공진 주파수' }, tex: String.raw`f_0=\frac{1}{2\pi\sqrt{L C_j}}`, note: { zh: '调谐电压改变 $C_j$，从而改变 $f_0$；再计入耦合电容与寄生电容。', en: 'The tuning voltage changes $C_j$ and therefore $f_0$; coupling and parasitic capacitances add to $C_j$.', ja: '同調電圧で $C_j$ を変えると $f_0$ が変わります。結合容量や寄生容量も $C_j$ に加わります。', ko: '동조 전압이 $C_j$를 바꾸면 $f_0$가 변합니다. 결합 커패시턴스와 기생 커패시턴스도 $C_j$에 더해집니다.' } },
    { title: { zh: '品质因数', en: 'Quality factor', ja: '品質係数', ko: '품질 계수' }, tex: String.raw`Q=\frac{1}{\omega C_j R_s}`, note: { zh: '$R_s$ 为串联损耗电阻；Q 越高，谐振回路越接近理想、损耗越小。', en: '$R_s$ is the series loss resistance; higher Q gives a lower-loss, more ideal tank.', ja: '$R_s$ は直列損失抵抗。Q が高いほど共振回路の損失が小さく理想的になります。', ko: '$R_s$는 직렬 손실 저항이며 Q가 높을수록 공진 회로 손실이 작고 이상적입니다.' } },
  ],
  applications: [
    { title: { zh: '收音机 / 电视电子调台', en: 'Electronic tuning in radios and TVs', ja: 'ラジオ・テレビの電子同調', ko: '라디오·TV 전자 동조' }, text: { zh: '用变容管代替机械可变电容，改变加在它两端的直流调谐电压即可改变本振与输入回路的谐振频率，实现按键搜台、遥控调台。', en: 'Replacing a mechanical variable capacitor with a varactor, a DC tuning voltage shifts the resonant frequency of the local oscillator and RF input tank for button or remote tuning.', ja: '機械式バリアブルコンデンサの代わりにバラクタを使い、直流同調電圧を変えて局部発振器や入力共振回路の周波数を変えます。ボタンやリモコンで選局できます。', ko: '기계식 가변 커패시터 대신 버랙터를 쓰고 DC 동조 전압을 바꿔 국부 발진기와 입력 공진 회로의 주파수를 바꿉니다. 버튼이나 리모컨으로 채널을 선택할 수 있습니다.' } },
    { title: { zh: '压控振荡器（VCO）与锁相环', en: 'Voltage-controlled oscillators and PLLs', ja: '電圧制御発振器（VCO）と PLL', ko: '전압 제어 발진기(VCO)와 PLL' }, text: { zh: 'VCO 用控制电压改变变容管电容来连续调频；锁相环把 VCO 输出与参考时钟比相，用误差电压反过来控制变容管，实现频率合成与时钟恢复。', en: 'A VCO uses a control voltage across a varactor to tune its frequency continuously; a PLL compares the VCO to a reference clock and feeds the error voltage back to the varactor for frequency synthesis and clock recovery.', ja: 'VCO は制御電圧でバラクタ容量を変えて周波数を連続的に調整します。PLL は VCO 出力と基準クロックの位相を比較し、誤差電圧をバラクタへ帰還して周波数合成やクロック再生を行います。', ko: 'VCO는 제어 전압으로 버랙터 커패시턴스를 바꿔 주파수를 연속 조정합니다. PLL은 VCO 출력과 기준 클록의 위상을 비교하고 오차 전압을 버랙터에 궤환해 주파수 합성과 클록 복원을 합니다.' } },
    { title: { zh: '可调滤波器与自动频率控制', en: 'Tunable filters and automatic frequency control', ja: '可変フィルタと自動周波数制御', ko: '가변 필터와 자동 주파수 제어' }, text: { zh: '通信接收机中用电调谐带通滤波器跟踪载波频率；自动频率控制（AFC）用频率误差产生控制电压微调变容管，把本振频率拉回正确位置。', en: 'Receivers use electronically tuned band-pass filters to track the carrier; automatic frequency control (AFC) turns frequency error into a control voltage that nudges the varactor so the local oscillator stays on frequency.', ja: '受信機では電子同調バンドパスフィルタで搬送波を追従させます。自動周波数制御（AFC）は周波数誤差を制御電圧に変えてバラクタを微調整し、局部発振周波数を正しい位置へ戻します。', ko: '수신기에서는 전자 동조 대역 통과 필터로 반송파를 추적합니다. 자동 주파수 제어(AFC)는 주파수 오차를 제어 전압으로 바꿔 버랙터를 미세 조정해 국부 발진 주파수를 제자리로 되돌립니다.' } },
  ],
  pitfalls: [
    { title: { zh: '忘记加反向偏置或接反', en: 'Forgetting the reverse bias or reversing polarity', ja: '逆バイアスを忘れる・極性を逆にする', ko: '역바이어스를 잊거나 극성을 반대로 연결' }, text: { zh: '变容管靠反偏耗尽层工作；若正偏，它会像普通二极管一样导通，容量特性消失且电流可能烧毁 PN 结。阴极必须接控制电压高端。', en: 'A varactor works through its reverse-biased depletion layer. If forward-biased it conducts like an ordinary diode, the capacitor behavior disappears and the current can destroy the junction. The cathode must go to the higher control voltage.', ja: 'バラクタは逆バイアスの空乏層で働きます。順バイアスになると普通のダイオードのように導通し、容量特性が失われ、電流で接合が壊れることがあります。カソードを制御電圧の高電位側へ接続します。', ko: '버랙터는 역바이어스 공핍층으로 동작합니다. 순바이어스가 되면 일반 다이오드처럼 도통해 커패시터 특성이 사라지고 전류가 접합을 파괴할 수 있습니다. 캐소드를 제어 전압의 높은 쪽에 연결하세요.' } },
    { title: { zh: '把控制电压直接并到高频回路上', en: 'Connecting the control source directly across the RF tank', ja: '制御電源を高周波共振回路へ直結する', ko: '제어 전원을 고주파 공진 회로에 직접 연결' }, text: { zh: '控制源内阻很低，会把 LC 回路里的高频信号短路，导致停振或 Q 值极低。应通过大电阻（如 10 kΩ–100 kΩ）或高频扼流圈把直流控制电压馈入，并加旁路电容。', en: 'A low-impedance control source would short out the RF signal in the LC tank, stopping oscillation or ruining Q. Feed the DC control voltage through a large resistor (say 10 kΩ–100 kΩ) or an RF choke, with a bypass capacitor.', ja: '制御電源のインピーダンスが低いと LC 回路の高周波信号を短絡し、発振停止や Q の著しい低下を招きます。10 kΩ〜100 kΩ 程度の大きな抵抗や高周波チョークを通して直流制御電圧を供給し、バイパスコンデンサを入れます。', ko: '제어 전원의 임피던스가 낮으면 LC 회로의 고주파 신호를 단락시켜 발진이 멈추거나 Q가 크게 떨어집니다. 10 kΩ~100 kΩ 정도의 큰 저항이나 고주파 초크를 통해 DC 제어 전압을 공급하고 바이패스 커패시터를 넣으세요.' } },
    { title: { zh: '忽略容量比与非线性', en: 'Ignoring tuning ratio and nonlinearity', ja: '容量比と非線形性を無視する', ko: '용량비와 비선형성을 무시' }, text: { zh: '容量比不够大时，调谐范围盖不住整个波段；而 $C_j$–$V_R$ 非线性会让控制电压与频率不成正比，大信号调谐还会失真。设计时要按实际 $C_j$–$V_R$ 曲线计算并留余量。', en: 'Too small a tuning ratio cannot cover the band, and the nonlinear $C_j$–$V_R$ curve makes frequency non-proportional to control voltage and distorts large-signal tuning. Design from the actual $C_j$–$V_R$ curve with margin.', ja: '容量比が小さいと帯域全体をカバーできず、$C_j$–$V_R$ の非線形性により周波数は制御電圧に比例しなくなり、大信号同調では歪みも生じます。実際の $C_j$–$V_R$ 曲線で余裕を見て設計します。', ko: '용량비가 작으면 밴드 전체를 덮지 못하고, $C_j$–$V_R$ 곡선이 비선형이라 주파수가 제어 전압에 비례하지 않으며 큰 신호 동조에서 왜곡이 생깁니다. 실제 $C_j$–$V_R$ 곡선으로 여유를 두고 설계하세요.' } },
  ],
  examTips: {
    zh: [
      '变容二极管利用的是反偏 PN 结的势垒电容，工作在反向偏置、未击穿区。',
      '$C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$：反压增大 → 耗尽层变宽 → 结电容减小；突变结 $m=1/2$，缓变结 $m=1/3$。',
      '与电感组成 LC 回路：$f_0=1/(2\\pi\\sqrt{LC_j})$；控制电压改变 $C_j$ 即可电调谐（VCO、PLL、收音机调台）。',
    ],
    en: [
      'A varactor uses the barrier capacitance of a reverse-biased PN junction, below breakdown.',
      '$C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$: more reverse bias means a wider depletion layer and smaller capacitance; $m=1/2$ abrupt, $m=1/3$ graded.',
      'With an inductor: $f_0=1/(2\\pi\\sqrt{LC_j})$; varying the control voltage changes $C_j$ and tunes the frequency (VCO, PLL, radio tuning).',
    ],
    ja: [
      'バラクタは逆バイアス PN 接合のバリア容量を利用し、降伏前の逆バイアス領域で使う。',
      '$C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$：逆電圧が上がると空乏層が広がり容量は減る。階段接合 $m=1/2$、傾斜接合 $m=1/3$。',
      'インダクタと組めば $f_0=1/(2\\pi\\sqrt{LC_j})$。制御電圧で $C_j$ を変えて周波数を電子同調（VCO、PLL、ラジオ選局）。',
    ],
    ko: [
      '버랙터는 항복 전 역바이어스 PN 접합의 장벽 커패시턴스를 이용합니다.',
      '$C_j=\\frac{C_{j0}}{(1+V_R/V_{bi})^m}$: 역전압이 커지면 공핍층이 넓어져 커패시턴스가 줄어듭니다. 급변 접합 $m=1/2$, 점진 접합 $m=1/3$.',
      '인덕터와 함께 쓰면 $f_0=1/(2\\pi\\sqrt{LC_j})$이고, 제어 전압으로 $C_j$를 바꿔 주파수를 전자 동조합니다(VCO, PLL, 라디오 동조).',
    ],
  },
  quiz: [
    {
      question: { zh: '变容二极管正常工作时应处于什么偏置状态？', en: 'In normal operation, a varactor diode should be:', ja: 'バラクタダイオードを正常に使うときのバイアス状態は？', ko: '버랙터 다이오드를 정상적으로 사용할 때 바이어스 상태는?' },
      options: { zh: ['正向偏置，让它充分导通', '反向偏置，且不能进入反向击穿', '零偏置，不加任何电压', '交流信号直接驱动，不需要直流偏压'], en: ['Forward-biased so it conducts heavily', 'Reverse-biased, without entering reverse breakdown', 'Zero-biased with no voltage at all', 'Driven directly by AC with no DC bias'], ja: ['順バイアスで十分に導通させる', '逆バイアスで、逆降伏に入らないようにする', 'ゼロバイアスで電圧をかけない', '直流バイアスなしで交流だけで駆動する'], ko: ['순바이어스로 충분히 도통시킨다', '역바이어스이며 역항복에 들어가지 않게 한다', '제로 바이어스로 전압을 전혀 걸지 않는다', 'DC 바이어스 없이 교류로만 구동한다'] },
      answer: 1,
      explain: { zh: '变容管依靠反偏耗尽层作为可变电容；正偏会导通失去电容特性，进入反向击穿也会破坏正常调谐特性。', en: 'It relies on the reverse-biased depletion layer as a variable capacitor; forward bias makes it conduct and lose the capacitor behavior, and reverse breakdown also ruins normal tuning.', ja: '逆バイアスの空乏層を可変容量として使います。順バイアスでは導通して容量特性が失われ、逆降伏に入っても正常な同調特性が壊れます。', ko: '역바이어스 공핍층을 가변 커패시터로 사용합니다. 순바이어스면 도통해 커패시터 특성을 잃고, 역항복에 들어가도 정상 동조 특성이 망가집니다.' },
    },
    {
      question: { zh: '反向电压增大时，变容二极管的结电容和 LC 谐振频率分别如何变化？', en: 'As the reverse voltage increases, how do the junction capacitance and the LC resonant frequency change?', ja: '逆電圧を大きくすると、接合容量と LC 共振周波数はそれぞれどうなる？', ko: '역전압을 높이면 접합 커패시턴스와 LC 공진 주파수는 각각 어떻게 변할까요?' },
      options: { zh: ['电容增大，频率降低', '电容增大，频率升高', '电容减小，频率升高', '电容减小，频率降低'], en: ['Capacitance rises, frequency falls', 'Capacitance rises, frequency rises', 'Capacitance falls, frequency rises', 'Capacitance falls, frequency falls'], ja: ['容量が増え、周波数は下がる', '容量が増え、周波数は上がる', '容量が減り、周波数は上がる', '容量が減り、周波数は下がる'], ko: ['커패시턴스 증가, 주파수 감소', '커패시턴스 증가, 주파수 증가', '커패시턴스 감소, 주파수 증가', '커패시턴스 감소, 주파수 감소'] },
      answer: 2,
      explain: { zh: '反压增大 → 耗尽层变宽 → $C_j$ 减小；而 $f_0=1/(2\\pi\\sqrt{LC_j})$，电容减小使频率升高。', en: 'More reverse bias widens the depletion layer, so $C_j$ falls; since $f_0=1/(2\\pi\\sqrt{LC_j})$, a smaller capacitance raises the frequency.', ja: '逆電圧が増えると空乏層が広がり $C_j$ は減ります。$f_0=1/(2\\pi\\sqrt{LC_j})$ なので容量が減ると周波数は上がります。', ko: '역전압이 커지면 공핍층이 넓어져 $C_j$가 줄고, $f_0=1/(2\\pi\\sqrt{LC_j})$이므로 커패시턴스가 작아지면 주파수는 올라갑니다.' },
    },
    {
      question: { zh: '某变容管在控制电压 1 V 时 $C_j=40$ pF，8 V 时 $C_j=8$ pF，若电感不变，谐振频率约变为原来的多少倍？', en: 'A varactor has $C_j=40$ pF at 1 V and $C_j=8$ pF at 8 V. With the same inductor, the resonant frequency becomes about:', ja: 'あるバラクタの $C_j$ が 1 V で 40 pF、8 V で 8 pF のとき、インダクタが同じなら共振周波数は約何倍になる？', ko: '어떤 버랙터의 $C_j$가 1 V에서 40 pF, 8 V에서 8 pF입니다. 인덕터가 같으면 공진 주파수는 약 몇 배가 될까요?' },
      options: { zh: ['2.24 倍', '5 倍', '0.45 倍', '25 倍'], en: ['2.24 times', '5 times', '0.45 times', '25 times'], ja: ['2.24 倍', '5 倍', '0.45 倍', '25 倍'], ko: ['2.24배', '5배', '0.45배', '25배'] },
      answer: 0,
      explain: { zh: '$f_0\\propto1/\\sqrt{C_j}$，所以 $f_2/f_1=\\sqrt{C_1/C_2}=\\sqrt{40/8}=\\sqrt5\\approx2.24$。容量变 1/5，频率只变 $\\sqrt5$ 倍，不是 5 倍。', en: '$f_0\\propto1/\\sqrt{C_j}$, so $f_2/f_1=\\sqrt{C_1/C_2}=\\sqrt{40/8}=\\sqrt5\\approx2.24$. The capacitance drops to 1/5, but frequency scales by $\\sqrt5$, not 5.', ja: '$f_0\\propto1/\\sqrt{C_j}$ なので $f_2/f_1=\\sqrt{C_1/C_2}=\\sqrt{40/8}=\\sqrt5\\approx2.24$。容量が 1/5 になっても周波数は 5 倍ではなく $\\sqrt5$ 倍です。', ko: '$f_0\\propto1/\\sqrt{C_j}$이므로 $f_2/f_1=\\sqrt{C_1/C_2}=\\sqrt{40/8}=\\sqrt5\\approx2.24$입니다. 커패시턴스가 1/5이 되어도 주파수는 5배가 아니라 $\\sqrt5$배입니다.' },
    },
  ],
  related: ['diode', 'zener-diode', 'capacitor', 'crystal-oscillator'],
  lab: { engine: 'special-diode', config: { kind: 'varactor' } },
  model3d: { kind: 'diode', label: 'BB910', pins: 2, bodyColor: '#20242c', accent: '#3d8fdd' },
  sources: ['模拟电子技术 · 第三章 3.5.2 变容二极管'],
};

export default doc;
