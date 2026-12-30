import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'solar-cell',
  course: 'analog',
  category: 'diode',
  chapter: 'analog-3',
  order: 49,
  level: 'core',
  name: { zh: '太阳能电池', en: 'Solar Cell', ja: '太陽電池', ko: '태양전지' },
  alias: { zh: '光伏电池 / 光电池 / PV cell', en: 'Photovoltaic cell / PV cell', ja: '太陽光発電セル / 太陽電池セル / PV セル', ko: '광전지 / 태양광 셀 / PV 셀' },
  symbol: 'solar',
  tagline: {
    zh: '不接电源、反而向外供电的光电器件：光照在 PN 结上直接产生电动势和光电流。',
    en: 'A light-to-electricity device that needs no supply and delivers power instead: illumination generates a photovoltage and photocurrent directly across a PN junction.',
    ja: '電源を必要とせず、自ら電力を供給する光素子。光が PN 接合に起電力と光電流を直接生み出します。',
    ko: '전원 없이 오히려 전력을 공급하는 광소자입니다. 빛이 PN 접합에 기전력과 광전류를 직접 만들어 냅니다.',
  },
  analogy: {
    zh: '光电二极管像“光控水阀”——加反向电压，用光强控制流过多大的电流（传感器）；太阳能电池像“光驱动的水泵”——不加电源，光本身把电子从低能级“泵”到高能级，接上负载就有电流从正端流出、对外做功。两者物理基础相同，但偏置方式和使用目的正好相反。',
    en: 'A photodiode is a light-controlled valve: reverse-biased, it uses light intensity to control how much current flows (a sensor). A solar cell is a light-driven pump: with no power supply, light itself pumps electrons to a higher energy so that, with a load connected, current flows out of the positive terminal and delivers power. Both share the same physics, but their biasing and purpose are opposite.',
    ja: 'フォトダイオードは「光で制御するバルブ」で、逆バイアスをかけて光の強さで流れる電流を決めるセンサーです。太陽電池は「光で動くポンプ」で、電源なしに光が電子を高いエネルギーへ押し上げ、負荷をつなぐと正極から電流が流れて電力を取り出せます。物理の土台は同じですが、バイアスと目的は正反対です。',
    ko: '포토다이오드는 빛으로 조절하는 밸브입니다. 역바이어스를 걸고 빛의 세기로 흐르는 전류를 조절하는 센서입니다. 태양전지는 빛으로 움직이는 펌프입니다. 전원 없이 빛이 전자를 높은 에너지로 끌어올려 부하를 연결하면 양극에서 전류가 흘러나와 부하에 전력을 공급합니다. 물리적 기반은 같지만 바이어스와 목적은 정반대입니다.',
  },
  overview: {
    zh: '太阳能电池（光伏电池）是一个大面积、浅结的 PN 结（或 PIN 结构），利用光生伏特效应把光能直接转换成电能。光照在结区附近产生电子–空穴对，内建电场把电子推向 N 区、空穴推向 P 区，于是 N 区带负电、P 区带正电，两端出现光生电动势；当外接负载时，光生电流从 P 端流出，向负载供电。单片硅太阳能电池的开路电压只有约 0.5–0.7 V，短路电流与光照强度近似成正比，因此实际组件要把许多电池串联提高电压、并联提高电流。工程上用 $I$–$V$ 曲线、开路电压 $V_{oc}$、短路电流 $I_{sc}$、最大功率点 $P_{max}$ 和填充因子 $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$ 评价性能。使用时要注意：它是发电器件而不是传感器，通常工作在正向偏置（由自身光生电压建立），不要外加反向高压；最大功率点随光照和温度变化，需要 MPPT 最大功率点跟踪电路才能高效提取能量。',
    en: 'A solar cell (photovoltaic cell) is a large-area, shallow PN junction (or PIN structure) that converts light directly into electricity via the photovoltaic effect. Light absorbed near the junction creates electron–hole pairs; the built-in field sweeps electrons into the N region and holes into the P region, making N negative and P positive and producing a photovoltage. With a load connected, photocurrent flows out of the P terminal and powers the load. A single silicon cell has an open-circuit voltage of only about 0.5–0.7 V, while its short-circuit current is roughly proportional to irradiance, so real panels connect many cells in series for voltage and in parallel for current. Performance is judged from the $I$–$V$ curve, open-circuit voltage $V_{oc}$, short-circuit current $I_{sc}$, maximum power point $P_{max}$ and fill factor $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$. Remember it is a generator, not a sensor: it normally operates forward-biased by its own photovoltage, so do not apply a high external reverse voltage. Since the maximum power point shifts with light and temperature, an MPPT (maximum power point tracking) converter is used to extract energy efficiently.',
    ja: '太陽電池（太陽光発電セル）は大面積で浅い PN 接合（または PIN 構造）で、光起電力効果により光エネルギーを直接電気に変えます。接合付近で光が吸収されると電子–正孔対ができ、内蔵電界が電子を N 側へ、正孔を P 側へ運ぶため、N 側が負、P 側が正となり光起電力が生じます。負荷をつなぐと光電流が P 端子から流れ出て負荷へ電力を供給します。シリコン単セルの開放電圧は約 0.5〜0.7 V しかなく、短絡電流は日射強度にほぼ比例するので、実際のモジュールはセルを直列にして電圧を、並列にして電流を増やします。性能は $I$–$V$ 曲線、開放電圧 $V_{oc}$、短絡電流 $I_{sc}$、最大電力 $P_{max}$、曲線因子 $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$ で評価します。これはセンサーではなく発電素子で、通常は自身の光起電力による順方向バイアスで動作するため、高い逆電圧を外からかけてはいけません。最大電力点は光量と温度で動くため、効率よく取り出すには MPPT（最大電力点追従）が必要です。',
    ko: '태양전지(태양광 셀)는 대면적 얕은 PN 접합(또는 PIN 구조)으로, 광기전 효과를 통해 빛 에너지를 직접 전기로 바꿉니다. 접합 근처에서 빛이 흡수되면 전자–정공 쌍이 생기고 내장 전계가 전자를 N쪽으로, 정공을 P쪽으로 밀어내 N쪽은 음, P쪽은 양이 되어 광기전력이 생깁니다. 부하를 연결하면 광전류가 P 단자에서 흘러나와 부하에 전력을 공급합니다. 실리콘 단일 셀의 개방 전압은 약 0.5~0.7 V에 불과하고 단락 전류는 일사량에 거의 비례하므로 실제 모듈은 셀을 직렬로 연결해 전압을, 병렬로 연결해 전류를 높입니다. 성능은 $I$–$V$ 곡선, 개방 전압 $V_{oc}$, 단락 전류 $I_{sc}$, 최대 전력 $P_{max}$, 충전율 $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$로 평가합니다. 센서가 아니라 발전 소자이며 보통 자체 광기전력에 의한 순방향 바이어스로 동작하므로 외부에서 높은 역전압을 걸면 안 됩니다. 최대 전력점은 빛과 온도에 따라 움직이므로 효율적으로 뽑으려면 MPPT(최대 전력점 추종)가 필요합니다.',
  },
  principle: [
    {
      title: { zh: '① 光生伏特效应：光照怎样产生电压', en: '① The photovoltaic effect: how light creates a voltage', ja: '① 光起電力効果：光が電圧を生む仕組み', ko: '① 광기전 효과: 빛이 전압을 만드는 원리' },
      text: {
        zh: '当光子能量 $h\\nu$ 大于半导体禁带宽度 $E_g$ 时，光在 PN 结附近被吸收并激发电子–空穴对。耗尽层中的内建电场（N 区指向 P 区）立刻把电子扫向 N 区、空穴扫向 P 区；在耗尽层两侧约一个少子扩散长度范围内产生的光生载流子也会扩散到结区并被电场分离。结果 N 区积累负电荷、P 区积累正电荷，P 端电位高于 N 端，形成光生电动势 $V_{ph}$。这种光生电动势的极性与外加正向偏置相同（P 端为正），但光生电流的方向与二极管的正向电流相反；太阳能电池不是被外部电源驱动，而是靠光把载流子泵到更高能量，因此能作为电源向负载输出功率。',
        en: 'When a photon with energy $h\\nu$ larger than the bandgap $E_g$ is absorbed near the PN junction, it creates an electron–hole pair. The built-in field in the depletion region (pointing from N to P) immediately sweeps the electron into the N region and the hole into the P region; carriers generated within about one minority-carrier diffusion length of the junction also diffuse to it and get separated. As a result the N side accumulates negative charge and the P side positive charge, so the P terminal sits at a higher potential than N: a photovoltage $V_{ph}$ appears. The photovoltage has the same polarity as an external forward bias (P positive), but the photocurrent flows opposite to the diode’s forward current; a solar cell is not driven by a supply — light itself pumps carriers uphill in energy — so it can deliver power to a load as a generator.',
        ja: '光子のエネルギー $h\\nu$ が半導体のバンドギャップ $E_g$ より大きいと、光は PN 接合付近で吸収されて電子–正孔対を作ります。空乏層の内部電界（N 側から P 側を向く）はすぐに電子を N 側へ、正孔を P 側へ掃き出します。空乏層から少数キャリア拡散長程度の範囲で生じたキャリアも接合へ拡散して電界で分離されます。その結果 N 側に負電荷、P 側に正電荷がたまり、P 端子の電位が N 端子より高くなって光起電力 $V_{ph}$ が生じます。この光起電力の極性は外部の順方向バイアスと同じ（P 側が正）ですが、光電流はダイオードの順方向電流とは逆向きに流れます。太陽電池は電源に駆動されるのではなく、光自身がキャリアを高いエネルギーへ汲み上げるため、発電器として負荷へ電力を供給できるのです。',
        ko: '광자 에너지 $h\\nu$가 반도체 밴드갭 $E_g$보다 크면 빛이 PN 접합 근처에서 흡수되어 전자–정공 쌍을 만듭니다. 공핍층의 내장 전계(N에서 P 방향)는 즉시 전자를 N쪽으로, 정공을 P쪽으로 쓸어냅니다. 공핍층에서 소수 캐리어 확산 길이 정도 떨어진 곳에서 생긴 캐리어도 접합으로 확산해 전계에 의해 분리됩니다. 그 결과 N쪽에 음전하, P쪽에 양전하가 쌓여 P 단자 전위가 N 단자보다 높아지고 광기전력 $V_{ph}$가 생깁니다. 이 광기전력의 극성은 외부 순방향 바이어스와 같지만(P쪽이 양), 광전류는 다이오드 순방향 전류와 반대 방향으로 흐릅니다. 태양전지는 전원에 의해 구동되는 것이 아니라 빛 자체가 캐리어를 높은 에너지로 끌어올리므로 발전기로서 부하에 전력을 공급할 수 있습니다.',
      },
    },
    {
      title: { zh: '② I–V 曲线、Voc、Isc 与最大功率点', en: '② I–V curve, Voc, Isc and the maximum power point', ja: '② I–V 曲線、Voc、Isc、最大電力点', ko: '② I–V 곡선, Voc, Isc, 최대 전력점' },
      text: {
        zh: '太阳能电池的 $I$–$V$ 特性可以看成“光生电流源 $I_{ph}$ 减去一个二极管的正向电流”：$I=I_{ph}-I_0(e^{V/(nV_T)}-1)$（理想模型）。当外电路短路（$V=0$）时输出电流最大，即短路电流 $I_{sc}\\approx I_{ph}\\propto$ 光照强度；当外电路开路（$I=0$）时端电压最大，即开路电压 $V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$，它随光强对数缓慢增加。负载电阻从 0 增大到无穷，工作点沿曲线从 $I_{sc}$ 移到 $V_{oc}$，输出功率 $P=VI$ 先增后减，在拐点处达到最大值 $P_{max}$，对应最佳负载 $R_{mp}=V_{mp}/I_{mp}$。填充因子 $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$ 越接近 1，曲线越“方”，器件质量越好。',
        en: 'A solar cell’s $I$–$V$ curve is a photocurrent source $I_{ph}$ minus a diode’s forward current: $I=I_{ph}-I_0(e^{V/(nV_T)}-1)$ in the ideal model. With the output shorted ($V=0$) the current is largest — the short-circuit current $I_{sc}\\approx I_{ph}\\propto$ irradiance. With the output open ($I=0$) the voltage is largest — the open-circuit voltage $V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$, which rises only logarithmically with light. As the load resistance increases from 0 to infinity, the operating point travels along the curve from $I_{sc}$ to $V_{oc}$; the output power $P=VI$ first rises then falls, peaking at $P_{max}$ on the knee, where the optimum load is $R_{mp}=V_{mp}/I_{mp}$. The fill factor $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$ approaches 1 for a “square” curve and is a measure of device quality.',
        ja: '太陽電池の $I$–$V$ 特性は「光電流源 $I_{ph}$ からダイオードの順方向電流を引いたもの」と見なせます：理想モデルでは $I=I_{ph}-I_0(e^{V/(nV_T)}-1)$。出力を短絡（$V=0$）すると電流が最大で、これが短絡電流 $I_{sc}\\approx I_{ph}\\propto$ 日射強度です。開放（$I=0$）すると電圧が最大で、開放電圧 $V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$ は光量に対して対数的にしか増えません。負荷抵抗を 0 から無限大へ増やすと動作点は曲線上を $I_{sc}$ から $V_{oc}$ へ移動し、出力電力 $P=VI$ は増えてから減り、折れ点で最大 $P_{max}$ になります。そのときの最適負荷は $R_{mp}=V_{mp}/I_{mp}$ です。曲線因子 $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$ は 1 に近いほど曲線が「四角く」、素子品質が良いことを示します。',
        ko: '태양전지의 $I$–$V$ 특성은 광전류원 $I_{ph}$에서 다이오드 순방향 전류를 뺀 것으로 볼 수 있습니다. 이상 모델에서 $I=I_{ph}-I_0(e^{V/(nV_T)}-1)$입니다. 출력을 단락($V=0$)하면 전류가 최대이며 이것이 단락 전류 $I_{sc}\\approx I_{ph}\\propto$ 일사량입니다. 개방($I=0$)하면 전압이 최대이고 개방 전압 $V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$은 빛에 대해 로그적으로만 증가합니다. 부하 저항을 0에서 무한대로 키우면 동작점은 곡선을 따라 $I_{sc}$에서 $V_{oc}$로 이동하고 출력 전력 $P=VI$는 증가했다가 감소하며 꺾임점에서 최대 $P_{max}$가 됩니다. 이때 최적 부하는 $R_{mp}=V_{mp}/I_{mp}$입니다. 충전율 $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$는 1에 가까울수록 곡선이 ‘네모나고’ 소자 품질이 좋음을 뜻합니다.',
      },
    },
    {
      title: { zh: '③ 单片电压低，所以要串并联组成组件', en: '③ One cell gives little voltage, so cells are stacked in series and parallel', ja: '③ 単セルの電圧は低いので直並列にしてモジュール化する', ko: '③ 단일 셀 전압이 낮아 직병렬로 모듈을 만든다' },
      text: {
        zh: '硅太阳能电池的开路电压约 0.5–0.7 V（受材料带隙限制），远低于常见用电电压；而单片电池的电流取决于面积和光照，典型几安培。因此组件把几十片电池串联提高电压（串联时电压相加、电流取最小片电流），再按需要并联提高电流（并联时电流相加、电压相同）。串联时要求各片电流匹配，否则电流最小的那片会限制整串输出，并可能被其他片反向偏置而发热，形成“热斑”；所以组件中每串常并联旁路二极管，防止局部遮挡时电池被反向击穿或过热。',
        en: 'A silicon solar cell’s open-circuit voltage is only about 0.5–0.7 V (limited by the bandgap), far below normal supply voltages, while its current depends on area and light and is typically a few amperes. Panels therefore put dozens of cells in series to build voltage (series voltages add; the string current is limited by the weakest cell), and connect strings in parallel when more current is needed (parallel currents add at the same voltage). Series cells must be current-matched; otherwise the lowest-current cell limits the whole string and can be reverse-biased by the others, heating up as a “hot spot”. That is why strings usually include bypass diodes to protect partially shaded cells from reverse breakdown or overheating.',
        ja: 'シリコン太陽電池の開放電圧は約 0.5〜0.7 V（材料のバンドギャップで制限）しかなく、通常の電源電圧よりずっと低い一方、電流は面積と光量で決まり典型的には数 A です。そこでモジュールでは数十枚のセルを直列にして電圧を上げ（直列では電圧が加算され、電流は最も小さいセルで制限）、必要に応じて並列にして電流を増やします（並列では電流が加算され電圧は同じ）。直列セルは電流をそろえる必要があり、最も電流の小さいセルが列全体を制限し、他のセルから逆バイアスされて発熱する「ホットスポット」になることがあります。そのため部分的な日陰でも逆降伏や過熱を防ぐよう、各ストリングにバイパスダイオードを入れるのが普通です。',
        ko: '실리콘 태양전지의 개방 전압은 약 0.5~0.7 V(재료 밴드갭에 제한)에 불과해 일반 전원 전압보다 훨씬 낮고, 전류는 면적과 빛에 따라 달라 보통 수 A입니다. 그래서 모듈은 수십 개 셀을 직렬로 연결해 전압을 올리고(직렬에서는 전압이 더해지고 전류는 가장 약한 셀이 제한), 필요하면 병렬로 연결해 전류를 키웁니다(병렬에서는 전류가 더해지고 전압은 같음). 직렬 셀은 전류가 잘 맞아야 하며, 전류가 가장 작은 셀이 전체 스트링을 제한하고 다른 셀 때문에 역바이어스되어 발열하는 ‘핫스폿’이 될 수 있습니다. 그래서 부분 음영에서도 역항복이나 과열을 막도록 각 스트링에 바이패스 다이오드를 넣습니다.',
      },
    },
    {
      title: { zh: '④ 和光电二极管有什么区别', en: '④ How it differs from a photodiode', ja: '④ フォトダイオードとの違い', ko: '④ 포토다이오드와의 차이' },
      text: {
        zh: '两者都基于 PN 结的光电效应，但设计目标相反：光电二极管追求响应速度、线性度和低噪声，通常工作在反向偏置（光电导模式），结面积小、结电容小，输出光电流只有 µA–mA 级，是“传感器”；太阳能电池追求光电转换效率、大功率输出和低成本，结面积大、通常不加反向偏压，而是让光生电压建立正向偏置并向负载输出功率，是“发电器件”。所以太阳能电池也能测光（开路电压与光强对数相关），但速度慢、线性差；光电二极管也能做光伏模式能量收集，但输出功率极小。判断时抓一句：反向偏置当传感器的是光电二极管，靠自身光生电动势向外供电的是太阳能电池。',
        en: 'Both rely on the photovoltaic effect of a PN junction, but they are designed for opposite goals. A photodiode pursues speed, linearity and low noise: it normally operates reverse-biased (photoconductive mode), with a small junction area and low capacitance, delivering only µA–mA photocurrent — it is a sensor. A solar cell pursues conversion efficiency, high power output and low cost: it has a large area and usually no external reverse bias; its own photovoltage forward-biases the junction and drives power into a load — it is a generator. A solar cell can measure light (open-circuit voltage varies logarithmically with irradiance) but is slow and nonlinear; a photodiode can harvest energy in photovoltaic mode but its output is tiny. The one-line test: reverse-biased sensor = photodiode; self-powered generator = solar cell.',
        ja: 'どちらも PN 接合の光起電力効果を使いますが、設計目標は逆です。フォトダイオードは応答速度・線形性・低雑音を重視し、通常は逆バイアス（光導電モード）で使い、接合面積と容量を小さくして µA〜mA 級の光電流を出す「センサー」です。太陽電池は変換効率・大出力・低コストを重視し、接合面積を大きくし、通常は外部から逆バイアスをかけず、自らの光起電力で順方向バイアスを作って負荷へ電力を送る「発電素子」です。太陽電池も光を測れますが（開放電圧が光量に対数的に依存）、遅くて線形性も悪く、フォトダイオードも光起電力モードで発電できますが出力はごくわずかです。見分け方の一言：逆バイアスでセンサーとして使うのがフォトダイオード、自らの光起電力で電力を供給するのが太陽電池です。',
        ko: '둘 다 PN 접합의 광기전 효과를 쓰지만 설계 목표는 반대입니다. 포토다이오드는 응답 속도, 선형성, 저잡음을 추구하며 보통 역바이어스(광전도 모드)로 동작하고 접합 면적과 커패시턴스가 작아 µA~mA급 광전류만 내는 ‘센서’입니다. 태양전지는 변환 효율, 고출력, 저비용을 추구하며 접합 면적이 크고 보통 외부 역바이어스를 걸지 않고 자체 광기전력으로 순방향 바이어스를 만들어 부하에 전력을 보내는 ‘발전 소자’입니다. 태양전지도 빛을 측정할 수 있지만(개방 전압이 광량에 로그 의존) 느리고 선형성이 나쁘며, 포토다이오드도 광기전 모드로 에너지를 모을 수 있지만 출력이 아주 작습니다. 한 줄 기준: 역바이어스로 쓰는 센서 = 포토다이오드, 스스로 발전하는 소자 = 태양전지입니다.',
      },
    },
  ],
  pins: [
    { name: 'P+', role: { zh: '正极（P 区/受光面电极）：光照时电位高于 N 端，向外电路输出电流；多片串联时接下一片的负极。', en: 'Positive terminal (P region / illuminated grid): its potential is higher than N under light and it delivers current to the load; in a series string it connects to the next cell’s negative terminal.', ja: '正極（P 領域／受光面電極）：光照射時に N 側より電位が高く、外部へ電流を流します。直列接続では次のセルの負極へつなぎます。', ko: '양극(P 영역/수광면 전극): 빛을 받으면 N쪽보다 전위가 높아 부하로 전류를 내보내며, 직렬 연결에서는 다음 셀의 음극에 연결합니다.' } },
    { name: 'N−', role: { zh: '负极（N 区/背面电极）：光照时电位低于 P 端，电流从负载流回此端；串联时接下一片的正极。', en: 'Negative terminal (N region / back contact): lower potential than P under light; current returns here from the load. In series it connects to the next cell’s positive terminal.', ja: '負極（N 領域／裏面電極）：光照射時に P 側より電位が低く、負荷から電流が戻ってきます。直列では次のセルの正極へつなぎます。', ko: '음극(N 영역/뒷면 전극): 빛을 받으면 P쪽보다 전위가 낮아 부하에서 전류가 돌아옵니다. 직렬에서는 다음 셀의 양극에 연결합니다.' } },
  ],
  specs: [
    { label: { zh: '单片开路电压 V_oc', en: 'Cell open-circuit V_oc', ja: '単セル開放電圧 V_oc', ko: '단일 셀 개방 전압 V_oc' }, value: { zh: '硅电池约 0.5–0.7 V（代表値 0.6 V）；GaAs 约 0.9–1.0 V', en: 'Silicon about 0.5–0.7 V (typically 0.6 V); GaAs about 0.9–1.0 V', ja: 'シリコン約 0.5〜0.7 V（代表値 0.6 V）、GaAs 約 0.9〜1.0 V', ko: '실리콘 약 0.5~0.7 V(보통 0.6 V), GaAs 약 0.9~1.0 V' } },
    { label: { zh: '短路电流 I_sc', en: 'Short-circuit current I_sc', ja: '短絡電流 I_sc', ko: '단락 전류 I_sc' }, value: { zh: '与光照强度近似成正比，随电池面积增大而增大', en: 'Nearly proportional to irradiance; grows with cell area', ja: '日射強度にほぼ比例し、セル面積とともに増加', ko: '일사량에 거의 비례하며 셀 면적이 클수록 커짐' } },
    { label: { zh: '转换效率', en: 'Conversion efficiency', ja: '変換効率', ko: '변환 효율' }, value: { zh: '实验室硅电池可达 25% 以上；商用组件约 18–23%', en: 'Lab silicon cells exceed 25%; commercial modules are around 18–23%', ja: '研究用シリコンセルは 25% 超、市販モジュールは約 18〜23%', ko: '연구실 실리콘 셀은 25% 이상, 상용 모듈은 약 18~23%' } },
    { label: { zh: '温度影响', en: 'Temperature effect', ja: '温度の影響', ko: '온도 영향' }, value: { zh: '温度升高时 $V_{oc}$ 下降（约 −2 mV/°C 每片），输出功率降低', en: 'Rising temperature lowers $V_{oc}$ (about −2 mV/°C per cell) and reduces output power', ja: '温度上昇で $V_{oc}$ が下がり（1 セルあたり約 −2 mV/°C）、出力電力も低下', ko: '온도가 오르면 $V_{oc}$가 내려가고(셀당 약 −2 mV/°C) 출력 전력도 줄어듦' } },
  ],
  formulas: [
    { title: { zh: '理想光伏电池 I–V 方程', en: 'Ideal photovoltaic I–V equation', ja: '理想太陽電池の I–V 式', ko: '이상 태양전지 I–V 식' }, tex: String.raw`I=I_{ph}-I_0\left(e^{\frac{V}{nV_T}}-1\right)`, note: { zh: '$I_{ph}\\propto$ 光照强度；实际器件还要加串联电阻 $R_s$、并联电阻 $R_{sh}$ 修正。', en: '$I_{ph}\\propto$ irradiance; real cells add series resistance $R_s$ and shunt resistance $R_{sh}$ corrections.', ja: '$I_{ph}\\propto$ 日射強度。実物では直列抵抗 $R_s$ と並列抵抗 $R_{sh}$ の補正も入ります。', ko: '$I_{ph}\\propto$ 일사량이며 실제 소자에는 직렬 저항 $R_s$와 병렬 저항 $R_{sh}$ 보정이 더해집니다.' } },
    { title: { zh: '短路电流与开路电压', en: 'Short-circuit current and open-circuit voltage', ja: '短絡電流と開放電圧', ko: '단락 전류와 개방 전압' }, tex: String.raw`I_{sc}\approx I_{ph},\qquad V_{oc}\approx nV_T\ln\!\left(\frac{I_{ph}}{I_0}+1\right)`, note: { zh: '$I_{sc}$ 与光强近似成正比；$V_{oc}$ 随光强对数增加，且温度升高时下降。', en: '$I_{sc}$ is nearly proportional to light; $V_{oc}$ grows logarithmically with light and falls as temperature rises.', ja: '$I_{sc}$ は光量にほぼ比例し、$V_{oc}$ は光量に対数的に増え、温度上昇で下がります。', ko: '$I_{sc}$는 빛에 거의 비례하고 $V_{oc}$는 빛에 대해 로그적으로 증가하며 온도가 오르면 내려갑니다.' } },
    { title: { zh: '最大功率与填充因子', en: 'Maximum power and fill factor', ja: '最大電力と曲線因子', ko: '최대 전력과 충전율' }, tex: String.raw`P_{max}=V_{mp}I_{mp},\qquad FF=\frac{P_{max}}{V_{oc}I_{sc}}`, note: { zh: '最佳负载 $R_{mp}=V_{mp}/I_{mp}$；FF 越接近 1，I–V 曲线越“方”，器件越好。', en: 'Optimum load $R_{mp}=V_{mp}/I_{mp}$; the closer FF is to 1, the “squarer” the I–V curve and the better the cell.', ja: '最適負荷 $R_{mp}=V_{mp}/I_{mp}$。FF が 1 に近いほど I–V 曲線が「四角く」良質です。', ko: '최적 부하 $R_{mp}=V_{mp}/I_{mp}$이며 FF가 1에 가까울수록 I–V 곡선이 ‘네모나고’ 품질이 좋습니다.' } },
  ],
  applications: [
    { title: { zh: '光伏发电与屋顶组件', en: 'Solar power and rooftop panels', ja: '太陽光発電と屋根置きモジュール', ko: '태양광 발전과 지붕 모듈' }, text: { zh: '大量电池片串并联封装成组件，再经逆变器把直流变成交流并入电网或供家庭使用，是可再生能源的重要形式。', en: 'Many cells are wired in series/parallel into panels, and an inverter converts the DC to AC for the grid or a home — a major form of renewable energy.', ja: '多数のセルを直並列にしてモジュールを作り、インバータで直流を交流に変えて系統や家庭へ供給します。再生可能エネルギーの柱の一つです。', ko: '많은 셀을 직병렬로 묶어 모듈을 만들고 인버터로 직류를 교류로 바꿔 계통이나 가정에 공급하는 재생에너지의 핵심 형태입니다.' } },
    { title: { zh: '户外设备与物联网节点供电', en: 'Powering outdoor devices and IoT nodes', ja: '屋外機器や IoT ノードへの給電', ko: '야외 장비와 IoT 노드 전원' }, text: { zh: '计算器、路灯、环境监测站、卫星和远程传感器常用太阳能电池配合蓄电池供电，白天充电、夜间放电，免去更换电池。', en: 'Calculators, street lights, weather stations, satellites and remote sensors pair solar cells with batteries — charging by day and discharging at night, with no battery swaps.', ja: '電卓、街灯、気象観測局、衛星、遠隔センサーは太陽電池と蓄電池を組み合わせ、昼に充電し夜に放電して電池交換を不要にします。', ko: '계산기, 가로등, 기상 관측소, 위성, 원격 센서는 태양전지와 배터리를 결합해 낮에 충전하고 밤에 방전하며 배터리 교체를 없앱니다.' } },
    { title: { zh: '光强检测与光耦隔离供电', en: 'Light sensing and isolated optical power', ja: '光量検出と光結合絶縁給電', ko: '광량 감지와 광결합 절연 전원' }, text: { zh: '小面积光电池可用于曝光计、光强检测以及光耦/激光供电（photovoltaic isolator）：光照射在电池上直接产生几伏电压，驱动隔离侧电路。', en: 'Small photovoltaic cells serve as exposure meters and light sensors, or as photovoltaic isolators that generate a few volts directly from light to power an isolated circuit.', ja: '小面積の光電池は露出計や光量検出、光結合絶縁電源（photovoltaic isolator）に使われ、光で直接数 V を生み出して絶縁側回路を駆動します。', ko: '소면적 광전지는 노출계와 광량 감지, 광결합 절연 전원(photovoltaic isolator)에 쓰여 빛으로 직접 수 V를 만들어 절연측 회로를 구동합니다.' } },
  ],
  pitfalls: [
    { title: { zh: '把它当传感器加反向偏压', en: 'Reverse-biasing it as if it were a sensor', ja: 'センサー扱いして逆バイアスをかける', ko: '센서처럼 역바이어스를 건다' }, text: { zh: '太阳能电池是发电器件，正常工作是靠自身光生电动势正向输出；外加反向高压会像普通二极管一样耗尽层击穿或降低效率。测光应使用反向偏置的光电二极管。', en: 'A solar cell is a generator: its own photovoltage forward-biases it to deliver power. Applying a high external reverse voltage risks breakdown and wastes power; use a reverse-biased photodiode for light sensing.', ja: '太陽電池は発電素子で、自らの光起電力で順方向に電力を出します。高い逆電圧を外からかけると降伏や効率低下の原因になります。測光には逆バイアスのフォトダイオードを使ってください。', ko: '태양전지는 발전 소자로 자체 광기전력에 의해 순방향으로 전력을 냅니다. 외부에서 높은 역전압을 걸면 항복이나 효율 저하가 생길 수 있습니다. 측광에는 역바이어스 포토다이오드를 쓰세요.' } },
    { title: { zh: '忽略局部遮挡与热斑', en: 'Ignoring partial shading and hot spots', ja: '部分的な日陰とホットスポットを無視する', ko: '부분 음영과 핫스폿을 무시' }, text: { zh: '串联电池中一片被遮挡，它的光电流减小，会被其余电池反向偏置并消耗功率、发热形成热斑。组件需加旁路二极管并避免遮挡。', en: 'If one series cell is shaded, its photocurrent falls and the other cells reverse-bias it, wasting power and heating it into a hot spot. Use bypass diodes and avoid shading.', ja: '直列セルの 1 枚が日陰になると光電流が減り、他のセルから逆バイアスされて電力を消費し発熱（ホットスポット）します。バイパスダイオードを入れ、日陰を避けます。', ko: '직렬 셀 중 하나가 가려지면 광전류가 줄어 다른 셀 때문에 역바이어스되어 전력을 소모하고 발열(핫스폿)합니다. 바이패스 다이오드를 넣고 음영을 피하세요.' } },
    { title: { zh: '认为电压随光强线性增加，或直接接负载不匹配', en: 'Expecting voltage to scale linearly with light or ignoring impedance matching', ja: '電圧が光量に比例すると考える／負荷整合を無視する', ko: '전압이 빛에 비례한다고 보거나 부하 정합을 무시' }, text: { zh: '$V_{oc}$ 只随光强对数增加，主要由材料带隙决定；输出功率最大点随光强、温度移动，直接接固定负载往往偏离 MPP，需要 MPPT 变换器。', en: '$V_{oc}$ rises only logarithmically with light and is mainly set by the bandgap; the maximum-power point moves with light and temperature, so a fixed load often misses the MPP — use an MPPT converter.', ja: '$V_{oc}$ は光量に対数的にしか増えず、主にバンドギャップで決まります。最大電力点は光量と温度で動くため、固定負荷では MPP から外れやすく、MPPT 変換器が必要です。', ko: '$V_{oc}$는 빛에 대해 로그적으로만 증가하고 주로 밴드갭이 정합니다. 최대 전력점은 빛과 온도에 따라 움직여 고정 부하는 MPP에서 벗어나기 쉬우므로 MPPT 변환기가 필요합니다.' } },
  ],
  examTips: {
    zh: [
      '太阳能电池基于光生伏特效应：光照产生电子–空穴对，内建电场分离载流子，P 端为正、N 端为负，对外供电。',
      '$I_{sc}\\propto$ 光强；$V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$ 随光强对数增加；单片硅电池 $V_{oc}\\approx0.5\\text{–}0.7$ V。',
      '工作点沿 I–V 曲线移动，$P_{max}=V_{mp}I_{mp}$，填充因子 $FF=P_{max}/(V_{oc}I_{sc})$；组件需串并联并加旁路二极管，系统常用 MPPT。',
    ],
    en: [
      'A solar cell uses the photovoltaic effect: light creates electron–hole pairs, the built-in field separates them, P becomes positive and N negative, and power is delivered to the load.',
      '$I_{sc}\\propto$ irradiance; $V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$ rises logarithmically with light; a silicon cell has $V_{oc}\\approx0.5\\text{–}0.7$ V.',
      'The operating point moves along the I–V curve; $P_{max}=V_{mp}I_{mp}$ and $FF=P_{max}/(V_{oc}I_{sc})$. Panels use series/parallel cells with bypass diodes, and systems use MPPT.',
    ],
    ja: [
      '太陽電池は光起電力効果を利用：光で電子–正孔対ができ、内部電界が分離して P 側が正、N 側が負になり外部へ電力を供給する。',
      '$I_{sc}\\propto$ 日射強度、$V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$ は光量に対数的に増加。シリコン単セルの $V_{oc}\\approx0.5\\text{–}0.7$ V。',
      '動作点は I–V 曲線上を移動し、$P_{max}=V_{mp}I_{mp}$、曲線因子 $FF=P_{max}/(V_{oc}I_{sc})$。モジュールは直並列とバイパスダイオード、システムは MPPT を使う。',
    ],
    ko: [
      '태양전지는 광기전 효과를 이용합니다. 빛이 전자–정공 쌍을 만들고 내장 전계가 분리해 P쪽이 양, N쪽이 음이 되어 부하에 전력을 공급합니다.',
      '$I_{sc}\\propto$ 일사량, $V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$은 빛에 대해 로그적으로 증가하며 실리콘 단일 셀의 $V_{oc}\\approx0.5\\text{–}0.7$ V입니다.',
      '동작점은 I–V 곡선을 따라 움직이고 $P_{max}=V_{mp}I_{mp}$, 충전율 $FF=P_{max}/(V_{oc}I_{sc})$입니다. 모듈은 직병렬과 바이패스 다이오드, 시스템은 MPPT를 씁니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '太阳能电池和光电二极管在偏置与用途上的主要区别是？', en: 'What is the main difference in bias and purpose between a solar cell and a photodiode?', ja: '太陽電池とフォトダイオードのバイアスと用途の主な違いは？', ko: '태양전지와 포토다이오드의 바이어스와 용도의 주요 차이는?' },
      options: { zh: ['太阳能电池通常反向偏置做传感器，光电二极管正向偏置发电', '太阳能电池靠自身光生电动势正向输出功率，是发电器件；光电二极管通常反向偏置测光，是传感器', '两者都只能反向偏置，不能发电', '太阳能电池不需要 PN 结'], en: ['A solar cell is usually reverse-biased as a sensor, while a photodiode is forward-biased to generate power', 'A solar cell uses its own photovoltage to deliver power as a generator; a photodiode is usually reverse-biased for light sensing', 'Both can only be reverse-biased and cannot generate power', 'A solar cell does not need a PN junction'], ja: ['太陽電池は通常逆バイアスでセンサー、フォトダイオードは順バイアスで発電', '太陽電池は自らの光起電力で電力を出す発電素子、フォトダイオードは通常逆バイアスで測光するセンサー', 'どちらも逆バイアス専用で発電できない', '太陽電池に PN 接合は不要'], ko: ['태양전지는 보통 역바이어스 센서, 포토다이오드는 순바이어스 발전', '태양전지는 자체 광기전력으로 전력을 내는 발전 소자, 포토다이오드는 보통 역바이어스로 측광하는 센서', '둘 다 역바이어스 전용이라 발전할 수 없다', '태양전지에는 PN 접합이 필요 없다'] },
      answer: 1,
      explain: { zh: '两者物理基础相同，但太阳能电池面积大、通常不加反向偏压，靠光生电动势向负载供电；光电二极管面积小、常反偏，用于快速线性测光。', en: 'Both share the same physics, but a solar cell is large-area, usually unbiased externally, and powers a load via its photovoltage; a photodiode is small and usually reverse-biased for fast, linear light sensing.', ja: '物理の土台は同じですが、太陽電池は面積が大きく外部逆バイアスを通常かけず光起電力で負荷へ電力を供給し、フォトダイオードは小さく通常逆バイアスで高速・線形に光を測ります。', ko: '물리적 기반은 같지만 태양전지는 면적이 크고 보통 외부 역바이어스를 걸지 않으며 광기전력으로 부하에 전력을 공급하고, 포토다이오드는 작고 보통 역바이어스로 빠르고 선형적으로 빛을 측정합니다.' },
    },
    {
      question: { zh: '光照强度增大时，单片太阳能电池的短路电流 I_sc 和开路电压 V_oc 大致如何变化？', en: 'As irradiance increases, how do a single solar cell’s short-circuit current I_sc and open-circuit voltage V_oc change?', ja: '日射強度が増すと、単セルの短絡電流 I_sc と開放電圧 V_oc はどう変わる？', ko: '일사량이 커지면 단일 태양전지의 단락 전류 I_sc와 개방 전압 V_oc는 어떻게 변할까요?' },
      options: { zh: ['I_sc 近似成正比增大，V_oc 近似对数增大', 'I_sc 不变，V_oc 线性增大', 'I_sc 线性增大，V_oc 不变', '两者都近似成正比增大'], en: ['I_sc increases nearly proportionally; V_oc increases roughly logarithmically', 'I_sc stays constant; V_oc rises linearly', 'I_sc rises linearly; V_oc stays constant', 'Both increase nearly proportionally'], ja: ['I_sc はほぼ比例して増え、V_oc はほぼ対数的に増える', 'I_sc は一定、V_oc は線形に増える', 'I_sc は線形に増え、V_oc は一定', 'どちらもほぼ比例して増える'], ko: ['I_sc는 거의 비례해 증가, V_oc는 대략 로그적으로 증가', 'I_sc 일정, V_oc 선형 증가', 'I_sc 선형 증가, V_oc 일정', '둘 다 거의 비례해 증가'] },
      answer: 0,
      explain: { zh: '$I_{sc}\\approx I_{ph}\\propto$ 光强；而 $V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$ 只随光强对数增加，且主要受材料带隙限制，单片硅电池约 0.5–0.7 V。', en: '$I_{sc}\\approx I_{ph}\\propto$ irradiance; $V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$ rises only logarithmically and is limited by the bandgap — about 0.5–0.7 V for one silicon cell.', ja: '$I_{sc}\\approx I_{ph}\\propto$ 日射強度ですが、$V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$ は対数的にしか増えず、バンドギャップで制限されるためシリコン単セルでは約 0.5〜0.7 V です。', ko: '$I_{sc}\\approx I_{ph}\\propto$ 일사량이지만 $V_{oc}\\approx nV_T\\ln(I_{ph}/I_0+1)$은 로그적으로만 증가하고 밴드갭에 제한되어 실리콘 단일 셀은 약 0.5~0.7 V입니다.' },
    },
    {
      question: { zh: '某太阳能电池 $V_{oc}=0.6$ V、$I_{sc}=5$ A、填充因子 $FF=0.8$，最大输出功率约为？', en: 'A solar cell has $V_{oc}=0.6$ V, $I_{sc}=5$ A and fill factor $FF=0.8$. Its maximum output power is about:', ja: 'ある太陽電池の $V_{oc}=0.6$ V、$I_{sc}=5$ A、曲線因子 $FF=0.8$ のとき、最大出力電力はおよそ？', ko: '어떤 태양전지의 $V_{oc}=0.6$ V, $I_{sc}=5$ A, 충전율 $FF=0.8$일 때 최대 출력 전력은 약 얼마일까요?' },
      options: { zh: ['3.0 W', '2.4 W', '4.8 W', '0.48 W'], en: ['3.0 W', '2.4 W', '4.8 W', '0.48 W'], ja: ['3.0 W', '2.4 W', '4.8 W', '0.48 W'], ko: ['3.0 W', '2.4 W', '4.8 W', '0.48 W'] },
      answer: 1,
      explain: { zh: '由 $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$ 得 $P_{max}=FF\\cdot V_{oc}I_{sc}=0.8\\times0.6\\times5=2.4$ W。$V_{oc}I_{sc}=3.0$ W 只是“矩形面积”，实际最大功率要乘填充因子。', en: 'From $FF=\\frac{P_{max}}{V_{oc}I_{sc}}$, $P_{max}=FF\\cdot V_{oc}I_{sc}=0.8\\times0.6\\times5=2.4$ W. The product $V_{oc}I_{sc}=3.0$ W is only the bounding rectangle; the real maximum power is multiplied by the fill factor.', ja: '$FF=\\frac{P_{max}}{V_{oc}I_{sc}}$ より $P_{max}=FF\\cdot V_{oc}I_{sc}=0.8\\times0.6\\times5=2.4$ W。$V_{oc}I_{sc}=3.0$ W は外接矩形の面積で、実際の最大電力は曲線因子を掛けた値です。', ko: '$FF=\\frac{P_{max}}{V_{oc}I_{sc}}$에서 $P_{max}=FF\\cdot V_{oc}I_{sc}=0.8\\times0.6\\times5=2.4$ W입니다. $V_{oc}I_{sc}=3.0$ W는 외접 사각형 면적일 뿐이고 실제 최대 전력은 충전율을 곱한 값입니다.' },
    },
  ],
  related: ['photodiode', 'diode', 'led', 'voltage-regulator'],
  lab: { engine: 'special-diode', config: { kind: 'solar' } },
  model3d: { kind: 'module', label: 'Solar Cell 0.6 V', pins: 2, bodyColor: '#173a5e', accent: '#e8a520' },
  sources: ['模拟电子技术 · 第三章 3.5.4 光电器件（太阳能电池）'],
};

export default doc;
