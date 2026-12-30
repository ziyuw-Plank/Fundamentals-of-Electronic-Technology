import type { ComponentDoc } from '../../types';

const photodiode: ComponentDoc = {
  id: 'photodiode',
  course: 'analog',
  category: 'diode',
  chapter: 'analog-3',
  order: 8,
  level: 'advanced',
  name: { zh: '光电二极管', en: 'Photodiode', ja: 'フォトダイオード', ko: '포토다이오드' },
  alias: {
    zh: '光敏二极管 / PIN 光电二极管 / 光探测器',
    en: 'Photodiode / Photo detector / PIN photodiode',
    ja: 'フォトダイオード / 光検出器 / PIN フォトダイオード',
    ko: '포토다이오드 / 광검출기 / PIN 포토다이오드',
  },
  symbol: 'photodiode',
  tagline: {
    zh: '把光“翻译”成电流的二极管：反偏时，光越强，反向电流越大。',
    en: 'A diode that turns light into current: reverse-biased, it conducts more as the light gets brighter.',
    ja: '光を電流に変えるダイオード。逆バイアスでは、光が強いほど逆向き電流が増えます。',
    ko: '빛을 전류로 바꾸는 다이오드. 역바이어스 상태에서 빛이 강할수록 역방향 전류가 커집니다.',
  },
  analogy: {
    zh: '把光电二极管想成一排朝着光站立的“多米诺骨牌”：光子一撞，就推倒一对电子和空穴。反偏电压像在旁边架起一道斜坡，把电子和空穴迅速扫向两极，于是外电路里出现一股与光强成正比的电流。光越猛，“倒下”的骨牌越多，电流越大；没有光时，只有极小的暗电流偷偷流过。',
    en: 'Picture the photodiode as a row of dominoes standing in the light: each photon that strikes knocks over an electron–hole pair. A reverse bias acts like a slope that sweeps electrons and holes swiftly to opposite terminals, so a current proportional to light intensity appears in the external circuit. Brighter light means more fallen dominoes and more current; in darkness only a tiny dark current trickles through.',
    ja: 'フォトダイオードを、光に向かって並んだドミノだと思ってください。光子が当たると電子と正孔のペアが倒れ、逆バイアスが作る斜面がそれらを両極へ素早く掃き出します。その結果、外回路には光の強さに比例した電流が流れます。光が強いほど倒れるドミノが増えて電流も増え、暗闇ではごく小さな暗電流だけが流れます。',
    ko: '포토다이오드를 빛을 향해 줄지어 선 도미노라고 생각해 보세요. 광자가 부딪히면 전자와 정공 쌍이 쓰러지고, 역바이어스가 만든 경사면이 이들을 양쪽 단자로 빠르게 쓸어 보냅니다. 그래서 외부 회로에는 빛의 세기에 비례하는 전류가 흐릅니다. 빛이 셀수록 쓰러지는 도미노가 많아져 전류가 커지고, 어둠 속에서는 아주 작은 암전류만 흐릅니다.',
  },
  overview: {
    zh: '光电二极管是一种专门为接收光而设计的 PN 结（常见的是带本征层的 PIN 结构），工作在反向偏置或零偏置状态，把入射光功率转换成与光强近似成正比的电流。它之所以存在，是因为普通二极管的正向电流会完全淹没微弱的光生电流，而反偏的耗尽层既宽又“干净”，光生载流子能几乎全部被电场收集。它广泛用于光纤与红外遥控接收、光电编码器、照度计、烟雾报警器、血氧仪和光通信前端。关键注意点：必须让它工作在反偏光电导模式（快、线性好）或零偏光伏模式（暗电流最小），反偏越高、结电容越小、响应越快，但暗电流也会随之变大。',
    en: 'A photodiode is a PN junction (often a PIN structure with an intrinsic layer) engineered to receive light; operated under reverse bias or at zero bias, it turns incident optical power into a current approximately proportional to illumination. It exists because a normal diode’s forward current would completely swamp the tiny light-generated current, whereas a reverse-biased depletion layer is wide and clean enough for the electric field to collect nearly every photogenerated carrier. You will find it in fiber-optic and infrared remote receivers, optical encoders, light meters, smoke detectors, pulse oximeters and optical communication front ends. The key caveat: operate it either reverse-biased (fast, linear) or at zero bias (lowest dark current); a larger reverse bias lowers junction capacitance and speeds up the response, but it also raises dark current.',
    ja: 'フォトダイオードは光を受けるために設計された PN 接合（多くは真性層を挟んだ PIN 構造）で、逆バイアスまたはゼロバイアスで使い、入射光パワーを光の強さにほぼ比例した電流に変えます。普通のダイオードの順方向電流は微弱な光電流を完全に覆い隠してしまうため、空乏層が広くて「きれいな」逆バイアス状態を使うことで、光生成キャリアを電界でほぼすべて集められます。光ファイバーや赤外線リモコンの受信、光エンコーダ、照度計、煙感知器、パルスオキシメータ、光通信のフロントエンドなどに使われます。注意点は、逆バイアス（高速・線形）かゼロバイアス（暗電流最小）のどちらかで使うこと。逆バイアスを深くすると接合容量が減って応答は速くなりますが、暗電流は増えます。',
    ko: '포토다이오드는 빛을 받도록 설계된 PN 접합(흔히 진성층을 넣은 PIN 구조)으로, 역바이어스나 제로 바이어스 상태에서 입사 광파워를 빛의 세기에 거의 비례하는 전류로 바꿉니다. 일반 다이오드의 순방향 전류는 미세한 광전류를 완전히 덮어 버리지만, 역바이어스된 공핍층은 넓고 깨끗해서 광생성 캐리어를 전기장으로 거의 모두 모을 수 있기 때문에 존재합니다. 광섬유·적외선 리모컨 수신, 광학 엔코더, 조도계, 연기 감지기, 맥박산소측정기, 광통신 프런트엔드 등에 쓰입니다. 핵심 주의점은 역바이어스(빠르고 선형적) 또는 제로 바이어스(암전류 최소) 중 하나로 동작시켜야 한다는 것입니다. 역바이어스를 키우면 접합 커패시턴스가 줄어 응답은 빨라지지만 암전류는 커집니다.',
  },
  principle: [
    {
      title: { zh: '① 光生载流子：光子如何变成电流', en: '① Photogenerated carriers: how photons become current', ja: '① 光生成キャリア：光子が電流に変わる仕組み', ko: '① 광생성 캐리어: 광자가 전류로 바뀌는 원리' },
      text: {
        zh: '半导体吸收能量大于禁带宽度 $E_g$ 的光子后，会把共价键中的电子激发到导带，产生一对自由的电子和空穴。如果这对载流子产生在耗尽层内（或离耗尽层一个扩散长度以内），内建电场和反偏电场就会把电子推向 N 区、空穴推向 P 区，在外电路形成反向光电流 $I_{ph}$。硅的禁带宽度约 1.12 eV，对应截止波长约 1.1 μm，所以 BPW34 能响应 430–1100 nm 的光，峰值在 900 nm 左右的近红外。',
        en: 'When a semiconductor absorbs a photon with energy above its band gap $E_g$, it promotes an electron from a covalent bond into the conduction band, creating a free electron–hole pair. If the pair is generated inside the depletion region (or within a diffusion length of it), the built-in and reverse-bias fields sweep the electron to the N side and the hole to the P side, producing a reverse photocurrent $I_{ph}$ in the external circuit. Silicon has a band gap of about 1.12 eV, which corresponds to a cutoff wavelength near 1.1 μm; that is why the BPW34 responds from 430 nm to 1100 nm, peaking around 900 nm in the near infrared.',
        ja: '半導体が禁制帯幅 $E_g$ より大きいエネルギーの光子を吸収すると、共有結合の電子が伝導帯に励起され、自由な電子と正孔のペアができます。このペアが空乏層内（または拡散長の範囲内）で生成されると、内蔵電界と逆バイアス電界によって電子は N 側へ、正孔は P 側へ掃き出され、外回路に逆向きの光電流 $I_{ph}$ が流れます。シリコンの禁制帯幅は約 1.12 eV で、これは約 1.1 μm の波長に相当します。そのため BPW34 は 430〜1100 nm の光に応答し、900 nm 付近の近赤外にピークを持ちます。',
        ko: '반도체가 밴드갭 $E_g$보다 큰 에너지의 광자를 흡수하면 공유 결합의 전자가 전도대로 올라가 자유 전자와 정공 쌍이 생깁니다. 이 쌍이 공핍층 안(또는 확산 길이 이내)에서 만들어지면 내장 전기장과 역바이어스 전기장이 전자를 N 쪽으로, 정공을 P 쪽으로 쓸어 보내 외부 회로에 역방향 광전류 $I_{ph}$가 흐릅니다. 실리콘의 밴드갭은 약 1.12 eV로 약 1.1 μm 파장에 해당하므로, BPW34는 430~1100 nm의 빛에 반응하고 900 nm 부근 근적외선에서 피크를 보입니다.',
      },
    },
    {
      title: { zh: '② 暗电流：没有光时也有的一点点反向电流', en: '② Dark current: the tiny reverse current that flows without light', ja: '② 暗電流：暗闇でも流れるわずかな逆方向電流', ko: '② 암전류: 빛이 없어도 흐르는 아주 작은 역방향 전류' },
      text: {
        zh: '即使完全无光，反偏的 PN 结也会有少数载流子漂移形成的反向饱和电流，称为暗电流 $I_{dark}$。光照时总反向电流近似为 $I_{dark}+I_{ph}$；BPW34 在 10 V 反偏下暗电流典型只有约 2 nA，因此能检测微瓦级的微弱光功率。暗电流对温度非常敏感，温度每升高约 10 °C 近似翻一倍，在高温或强反偏的精密测量中它会造成零点漂移。把光照下的 I–V 特性画出来，就是无光时的普通二极管曲线整体向下平移 $I_{ph}$。',
        en: 'Even in complete darkness a reverse-biased PN junction passes a small reverse saturation current made of drifting minority carriers, called the dark current $I_{dark}$. Under illumination the total reverse current is approximately $I_{dark}+I_{ph}$; the BPW34’s dark current at 10 V reverse bias is typically only about 2 nA, which is why microwatt-level light can be detected. Dark current is strongly temperature-dependent, roughly doubling for every 10 °C rise, so it causes zero drift in precision high-temperature or high-reverse-bias measurements. Plotted on an I–V graph, illumination simply shifts the dark diode curve downward by $I_{ph}$.',
        ja: '完全に暗い状態でも、逆バイアスされた PN 接合には少数キャリアのドリフトによる小さな逆方向飽和電流が流れ、これを暗電流 $I_{dark}$ と呼びます。光があるときの全逆電流はほぼ $I_{dark}+I_{ph}$ です。BPW34 の暗電流は 10 V 逆バイアスで標準約 2 nA しかないため、マイクロワット級の微弱光も検出できます。暗電流は温度に非常に敏感で、温度が約 10 °C 上がるごとにほぼ 2 倍になります。高温や深い逆バイアスでの精密測定では零点ドリフトの原因になります。I–V 特性上では、光照時の曲線は暗時のダイオード曲線を $I_{ph}$ だけ下へ平行移動したものになります。',
        ko: '완전한 어둠에서도 역바이어스된 PN 접합에는 소수 캐리어의 드리프트로 생기는 작은 역방향 포화 전류가 흐르는데, 이를 암전류 $I_{dark}$라고 합니다. 빛이 있을 때 전체 역방향 전류는 대략 $I_{dark}+I_{ph}$입니다. BPW34의 암전류는 10 V 역바이어스에서 보통 약 2 nA에 불과해 마이크로와트 수준의 미세한 빛도 검출할 수 있습니다. 암전류는 온도에 매우 민감해서 온도가 약 10 °C 오를 때마다 거의 두 배가 되며, 고온이나 깊은 역바이어스의 정밀 측정에서는 영점 드리프트를 일으킵니다. I–V 그래프에서 조명은 어두운 상태의 다이오드 곡선을 $I_{ph}$만큼 아래로 평행 이동시킨 것과 같습니다.',
      },
    },
    {
      title: { zh: '③ 光电导模式：反向偏置，换来速度和线性', en: '③ Photoconductive mode: reverse bias buys speed and linearity', ja: '③ 光導電モード：逆バイアスで速度と線形性を得る', ko: '③ 광도전 모드: 역바이어스로 속도와 선형성을 얻는다' },
      text: {
        zh: '光电导模式把阴极接正电位、阳极经负载电阻接较低电位，让 PN 结反向偏置（例如阴极接 +5 V，阳极经 $R_L$ 接地）。反偏使耗尽层展宽、结电容 $C_j$ 减小，光生载流子被强电场迅速扫出，所以响应时间可短到几十纳秒；同时光电流在很宽范围内与照度成正比，线性度好。BPW34 在 0 V 时结电容约 72 pF，10 V 反偏时降到约 25 pF，这就是高速接收机总给它加反偏的原因。',
        en: 'In photoconductive mode the cathode is tied to a positive potential and the anode returns to a lower potential through a load resistor, so the junction is reverse-biased (for example, cathode to +5 V and anode to ground through $R_L$). Reverse bias widens the depletion layer and lowers the junction capacitance $C_j$, and the strong field sweeps photocarriers out quickly, so response times can be tens of nanoseconds; the photocurrent also stays proportional to illumination over a wide range, giving good linearity. The BPW34’s junction capacitance falls from about 72 pF at 0 V to about 25 pF at 10 V reverse bias, which is why high-speed receivers always reverse-bias it.',
        ja: '光導電モードでは、カソードを正電位に、アノードを負荷抵抗を通して低い電位に接続し、PN 接合を逆バイアスします（例：カソードを +5 V、アノードを $R_L$ 経由で接地）。逆バイアスで空乏層が広がり接合容量 $C_j$ が減り、強い電界が光生成キャリアを素早く掃き出すため、応答時間は数十ナノ秒まで短くなります。また光電流は広い範囲で照度に比例し、線形性も良好です。BPW34 の接合容量は 0 V で約 72 pF、10 V 逆バイアスで約 25 pF まで下がるため、高速受信機では必ず逆バイアスをかけます。',
        ko: '광도전 모드에서는 캐소드를 양전위에, 애노드를 부하 저항을 통해 더 낮은 전위에 연결해 PN 접합을 역바이어스합니다(예: 캐소드 +5 V, 애노드는 $R_L$을 거쳐 접지). 역바이어스는 공핍층을 넓히고 접합 커패시턴스 $C_j$를 줄이며, 강한 전기장이 광생성 캐리어를 빠르게 쓸어 보내므로 응답 시간은 수십 나노초까지 짧아집니다. 또 광전류가 넓은 범위에서 조도에 비례해 선형성도 좋습니다. BPW34의 접합 커패시턴스는 0 V에서 약 72 pF, 10 V 역바이어스에서 약 25 pF로 줄어들기 때문에 고속 수신기에는 항상 역바이어스를 겁니다.',
      },
    },
    {
      title: { zh: '④ 光伏模式：零偏置，把光变成电压', en: '④ Photovoltaic mode: zero bias, light becomes voltage', ja: '④ 光起電力モード：ゼロバイアスで光を電圧に変える', ko: '④ 광기전 모드: 제로 바이어스로 빛을 전압으로 바꾼다' },
      text: {
        zh: '光伏模式不加外部偏置，让光电二极管像小太阳能电池一样工作：光照使阳极电位高于阴极，在负载上输出电压 $V_L=I_{ph}R_L$，开路时 $V_{oc}≈(kT/q)\\ln(1+I_{ph}/I_{dark})$，只有零点几伏。零偏时几乎没有暗电流，噪声最低、微弱光下的线性度更好，但耗尽层较窄、结电容大，响应慢，所以适合精密照度计而不是高速通信。若负载电阻过大，光生电压接近 $V_{oc}$ 时二极管自身开始正偏，光电流与照度就不再成正比，这是光伏模式必须留意的边界。',
        en: 'Photovoltaic mode uses no external bias and lets the photodiode behave like a tiny solar cell: light raises the anode above the cathode, developing an output voltage $V_L=I_{ph}R_L$ across a load, and an open-circuit voltage $V_{oc}≈(kT/q)\\ln(1+I_{ph}/I_{dark})$ of only a few tenths of a volt. At zero bias there is virtually no dark current, so noise is lowest and linearity at low light is better, but the depletion layer is narrower and the junction capacitance is larger, so the response is slow — good for precision light meters rather than high-speed links. If the load resistor is too large, the photovoltage approaches $V_{oc}$ and the diode itself begins to forward-bias, so photocurrent stops being proportional to illumination; that is the boundary to watch in photovoltaic mode.',
        ja: '光起電力モード（太陽電池モード）では外部バイアスをかけず、フォトダイオードを小さな太陽電池として使います。光によりアノードがカソードより高電位になり、負荷に $V_L=I_{ph}R_L$ の電圧が生じます。開放電圧は $V_{oc}≈(kT/q)\\ln(1+I_{ph}/I_{dark})$ で、わずか 0.数 V です。ゼロバイアスでは暗電流がほとんどなく、低照度での線形性も良い一方、空乏層が狭く接合容量が大きいため応答は遅く、高速通信よりも精密照度計に向きます。負荷抵抗を大きくしすぎると光起電力が $V_{oc}$ に近づいてダイオード自身が順方向バイアスされ、光電流は照度に比例しなくなるので注意が必要です。',
        ko: '광기전 모드에서는 외부 바이어스를 걸지 않고 포토다이오드를 작은 태양전지처럼 씁니다. 빛이 닿으면 애노드가 캐소드보다 높은 전위가 되어 부하에 $V_L=I_{ph}R_L$의 전압이 생기고, 개방 전압은 $V_{oc}≈(kT/q)\\ln(1+I_{ph}/I_{dark})$로 0.몇 V에 불과합니다. 제로 바이어스에서는 암전류가 거의 없어 저조도 선형성이 좋지만, 공핍층이 좁고 접합 커패시턴스가 커서 응답이 느리므로 고속 통신보다 정밀 조도계에 적합합니다. 부하 저항을 너무 크게 하면 광기전 전압이 $V_{oc}$에 가까워져 다이오드가 스스로 순방향 바이어스되면서 광전류가 조도에 비례하지 않게 되므로 주의해야 합니다.',
      },
    },
    {
      title: { zh: '⑤ 电路模型与数值估算', en: '⑤ Circuit model and a worked estimate', ja: '⑤ 等価回路と数値の見積もり', ko: '⑤ 등가 모델과 수치 계산' },
      text: {
        zh: '光电二极管的常用模型是：光电流源 $I_{ph}$ 与理想二极管、结电容 $C_j$ 并联，再串联一个很小的体电阻。数值例子：BPW34 在 850 nm 的响应度约 0.62 A/W，若入射光功率为 50 μW，则 $I_{ph}=0.62\\ \\text{A/W}×50\\ \\mu\\text{W}≈31\\ \\mu\\text{A}$；接 $R_L=100$ kΩ 时输出 $V_L=31\\ \\mu\\text{A}×100\\ \\text{kΩ}=3.1$ V，而暗电流 2 nA 只贡献 0.2 mV，可以忽略。但此时 $R_LC_j$（约 100 kΩ×25 pF=2.5 μs）把带宽限制在约 64 kHz；若想既保留大信号又提速，应改用运放组成的跨阻放大器，用反馈电阻 $R_f$ 设定增益，同时让反相输入端把光电二极管两端电压钳在恒定值。',
        en: 'A practical photodiode model is a photocurrent source $I_{ph}$ in parallel with an ideal diode and the junction capacitance $C_j$, plus a small series body resistance. Numerical example: the BPW34 has a responsivity of about 0.62 A/W at 850 nm, so 50 μW of incident light gives $I_{ph}=0.62\\ \\text{A/W}×50\\ \\mu\\text{W}≈31\\ \\mu\\text{A}$; with $R_L=100$ kΩ the output is $V_L=31\\ \\mu\\text{A}×100\\ \\text{kΩ}=3.1$ V, while the 2 nA dark current contributes only 0.2 mV and can be ignored. However, $R_LC_j$ (about 100 kΩ × 25 pF = 2.5 μs) now limits the bandwidth to roughly 64 kHz. To keep a large signal and go faster, use an op-amp transimpedance amplifier: its feedback resistor $R_f$ sets the gain while the inverting input holds the photodiode voltage nearly constant.',
        ja: '実用的な等価回路は、光電流源 $I_{ph}$ に理想ダイオードと接合容量 $C_j$ を並列にし、小さな直列抵抗を加えたものです。数値例：BPW34 の 850 nm での応答度は約 0.62 A/W なので、入射光パワー 50 μW なら $I_{ph}=0.62\\ \\text{A/W}×50\\ \\mu\\text{W}≈31\\ \\mu\\text{A}$ です。$R_L=100$ kΩ を接続すると出力は $V_L=31\\ \\mu\\text{A}×100\\ \\text{kΩ}=3.1$ V となり、暗電流 2 nA の寄与は 0.2 mV にすぎないので無視できます。ただし $R_LC_j$（約 100 kΩ×25 pF＝2.5 μs）が帯域を約 64 kHz に制限します。大きな信号を保ちながら高速化するには、オペアンプのトランスインピーダンスアンプを使い、帰還抵抗 $R_f$ で利得を決めつつ、反転入力でフォトダイオードの両端電圧を一定に保ちます。',
        ko: '실용적인 등가 모델은 광전류원 $I_{ph}$에 이상 다이오드와 접합 커패시턴스 $C_j$를 병렬로 두고 작은 직렬 저항을 더한 것입니다. 수치 예: BPW34는 850 nm에서 응답도가 약 0.62 A/W이므로 입사 광파워가 50 μW이면 $I_{ph}=0.62\\ \\text{A/W}×50\\ \\mu\\text{W}≈31\\ \\mu\\text{A}$입니다. $R_L=100$ kΩ을 달면 출력은 $V_L=31\\ \\mu\\text{A}×100\\ \\text{kΩ}=3.1$ V이고, 암전류 2 nA의 기여는 0.2 mV에 불과해 무시할 수 있습니다. 하지만 $R_LC_j$(약 100 kΩ×25 pF=2.5 μs) 때문에 대역폭은 약 64 kHz로 제한됩니다. 큰 신호를 유지하면서 더 빠르게 하려면 연산증폭기로 만든 트랜스임피던스 증폭기를 써서 귀환 저항 $R_f$로 이득을 정하고, 반전 입력이 포토다이오드 양단 전압을 거의 일정하게 붙잡아 주게 합니다.',
      },
    },
    {
      title: { zh: '⑥ 易混器件与设计要点', en: '⑥ Related devices and practical design rules', ja: '⑥ 似た素子との違いと設計のポイント', ko: '⑥ 비슷한 소자와 설계 포인트' },
      text: {
        zh: '光电二极管要和几种“亲戚”区分开：太阳能电池本质上就是大面积、为输出功率优化的光伏模式光电二极管，电容大、速度慢；光电三极管把光电流再用 β 放大，灵敏度高但速度慢、线性差；光敏电阻靠光照改变阻值，响应更慢且高度非线性。设计时还要注意：让光真正照到耗尽区（选对封装窗口和波长），高速应用加反偏并配跨阻放大器，弱光精密测量可选零偏置并做温度补偿，强环境光下加红外滤光片或调制光源（如 38 kHz 载波）来抑制干扰。',
        en: 'Distinguish the photodiode from its relatives: a solar cell is essentially a large-area photovoltaic-mode photodiode optimized for power delivery, with huge capacitance and slow response; a phototransistor multiplies the photocurrent by its β, giving high sensitivity but slower, less linear behavior; a photoresistor (LDR) changes resistance with light and is even slower and strongly nonlinear. In design, make sure light actually reaches the depletion region (right package window and wavelength), add reverse bias plus a transimpedance amplifier for speed, use zero bias and temperature compensation for precision low-light work, and fight ambient light with an infrared-pass filter or a modulated source (such as a 38 kHz carrier).',
        ja: 'フォトダイオードは似た部品と区別して覚えましょう。太陽電池は本質的に、電力供給に最適化された大面積の光起電力モードのフォトダイオードで、容量が大きく応答は遅いです。フォトトランジスタは光電流をさらに β 倍して増幅するので高感度ですが、遅く線形性も劣ります。フォトレジスタ（CdS など）は光で抵抗値が変わる素子で、さらに遅く非線形性が強いです。設計では、光が本当に空乏層に届くようにすること（適切な窓と波長）、高速用途では逆バイアスとトランスインピーダンスアンプを使うこと、微弱光の精密測定ではゼロバイアスと温度補償を検討すること、強い環境光には赤外透過フィルタや変調光源（38 kHz キャリアなど）で対抗することが大切です。',
        ko: '포토다이오드는 비슷한 부품들과 구분해야 합니다. 태양전지는 본질적으로 전력 공급에 최적화된 대면적 광기전 모드 포토다이오드로, 커패시턴스가 크고 응답이 느립니다. 포토트랜지스터는 광전류를 β로 한 번 더 증폭해 감도가 높지만 느리고 선형성이 나쁩니다. 포토레지스터(LDR)는 빛에 따라 저항값이 변하는 소자로 더 느리고 비선형성이 매우 큽니다. 설계할 때는 빛이 실제로 공핍층에 닿게 하고(패키지 창과 파장 선택), 고속 용도에는 역바이어스와 트랜스임피던스 증폭기를 쓰며, 미세 광 정밀 측정에는 제로 바이어스와 온도 보상을 고려하고, 강한 주변광에는 적외선 통과 필터나 변조 광원(38 kHz 반송파 등)으로 대응해야 합니다.',
      },
    },
  ],
  pins: [
    {
      name: 'A',
      role: {
        zh: '阳极（Anode）：光伏模式下电位较高的一端；反偏光电导模式下经负载电阻接低电位（如地）。',
        en: 'Anode: the higher-potential terminal in photovoltaic mode; in reverse-biased photoconductive mode it returns to a lower potential (e.g. ground) through the load.',
        ja: 'アノード：光起電力モードでは高電位側。逆バイアス光導電モードでは負荷抵抗を通して低電位（グランドなど）に接続します。',
        ko: '애노드: 광기전 모드에서 전위가 높은 쪽이며, 역바이어스 광도전 모드에서는 부하 저항을 통해 낮은 전위(접지 등)에 연결합니다.',
      },
    },
    {
      name: 'K',
      role: {
        zh: '阴极（Cathode）：符号中带横杠的一端；反偏时接正电源（如 +5 V），光电流从阴极流入、从阳极流出。',
        en: 'Cathode: the bar-marked terminal; in reverse bias connect it to the positive supply (e.g. +5 V). Photocurrent enters the cathode and leaves through the anode.',
        ja: 'カソード：記号で横棒の側。逆バイアスでは正電源（例：+5 V）に接続します。光電流はカソードから入り、アノードから出ます。',
        ko: '캐소드: 기호에서 막대가 있는 쪽이며, 역바이어스 시 양전원(예: +5 V)에 연결합니다. 광전류는 캐소드로 들어와 애노드로 나옵니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '光谱响应范围 / 峰值波长', en: 'Spectral range / peak wavelength', ja: '分光感度範囲／ピーク波長', ko: '분광 응답 범위 / 피크 파장' },
      value: { zh: '430–1100 nm；峰值约 900 nm（BPW34）', en: '430–1100 nm; peak around 900 nm (BPW34)', ja: '430〜1100 nm、ピーク約 900 nm（BPW34）', ko: '430~1100 nm, 피크 약 900 nm(BPW34)' },
    },
    {
      label: { zh: '响应度', en: 'Responsivity', ja: '応答度', ko: '응답도' },
      value: { zh: '约 0.62 A/W（850 nm，典型值）', en: 'About 0.62 A/W at 850 nm (typical)', ja: '約 0.62 A/W（850 nm、標準値）', ko: '약 0.62 A/W(850 nm, 표준값)' },
    },
    {
      label: { zh: '暗电流', en: 'Dark current', ja: '暗電流', ko: '암전류' },
      value: { zh: '约 2 nA（10 V 反偏，典型），最大约 30 nA', en: 'About 2 nA typical at 10 V reverse bias (30 nA max)', ja: '約 2 nA（10 V 逆バイアス、標準）、最大約 30 nA', ko: '약 2 nA(10 V 역바이어스, 표준), 최대 약 30 nA' },
    },
    {
      label: { zh: '结电容', en: 'Junction capacitance', ja: '接合容量', ko: '접합 커패시턴스' },
      value: { zh: '约 72 pF（0 V）→ 约 25 pF（10 V 反偏）', en: 'About 72 pF at 0 V → about 25 pF at 10 V reverse bias', ja: '約 72 pF（0 V）→ 約 25 pF（10 V 逆バイアス）', ko: '약 72 pF(0 V) → 약 25 pF(10 V 역바이어스)' },
    },
    {
      label: { zh: '有效感光面积 / 最高反向电压', en: 'Active area / max reverse voltage', ja: '受光面積／最大逆電圧', ko: '유효 수광 면적 / 최대 역전압' },
      value: { zh: '7.5 mm²（2.65 mm × 2.65 mm）；60 V', en: '7.5 mm² (2.65 mm × 2.65 mm); 60 V', ja: '7.5 mm²（2.65 mm × 2.65 mm）、60 V', ko: '7.5 mm²(2.65 mm × 2.65 mm), 60 V' },
    },
  ],
  formulas: [
    {
      title: { zh: '光电流与响应度', en: 'Photocurrent and responsivity', ja: '光電流と応答度', ko: '광전류와 응답도' },
      tex: String.raw`I_{ph} = R_\lambda P_{opt} = \eta\frac{q\lambda}{hc}P_{opt}`,
      note: {
        zh: '$R_\\lambda$ 为响应度（A/W），$P_{opt}$ 为入射光功率（W），$\\eta$ 为量子效率；反偏或短路时 $I_{ph}$ 近似与光功率成正比。',
        en: '$R_\\lambda$ is responsivity (A/W), $P_{opt}$ is incident optical power (W), and $\\eta$ is quantum efficiency; under reverse bias or short circuit $I_{ph}$ is nearly proportional to optical power.',
        ja: '$R_\\lambda$ は応答度（A/W）、$P_{opt}$ は入射光パワー（W）、$\\eta$ は量子効率です。逆バイアス時または短絡時、$I_{ph}$ は光パワーにほぼ比例します。',
        ko: '$R_\\lambda$는 응답도(A/W), $P_{opt}$는 입사 광파워(W), $\\eta$는 양자효율입니다. 역바이어스 또는 단락 상태에서 $I_{ph}$는 광파워에 거의 비례합니다.',
      },
    },
    {
      title: { zh: '光照下的二极管方程', en: 'Illuminated diode equation', ja: '光照時のダイオード方程式', ko: '조명 상태의 다이오드 방정식' },
      tex: String.raw`i_D = I_S\left(e^{v_D/V_T}-1\right) - I_{ph}`,
      note: {
        zh: '以正偏电流为正方向；反偏时 $v_D<0$ 且 $|v_D|≫V_T$，故 $i_D≈-(I_S+I_{ph})$，无光时的 $I_S$ 就是暗电流。',
        en: 'Forward current is taken positive; in reverse bias $v_D<0$ and $|v_D|≫V_T$, so $i_D≈-(I_S+I_{ph})$, where $I_S$ is the dark current without light.',
        ja: '順方向電流を正とします。逆バイアスでは $v_D<0$ かつ $|v_D|≫V_T$ なので $i_D≈-(I_S+I_{ph})$ となり、暗時の $I_S$ が暗電流です。',
        ko: '순방향 전류를 양으로 잡습니다. 역바이어스에서는 $v_D<0$이고 $|v_D|≫V_T$이므로 $i_D≈-(I_S+I_{ph})$이며, 빛이 없을 때의 $I_S$가 암전류입니다.',
      },
    },
    {
      title: { zh: '负载电阻上的输出电压', en: 'Output voltage across the load resistor', ja: '負荷抵抗の出力電圧', ko: '부하 저항의 출력 전압' },
      tex: String.raw`V_L \approx I_{ph}R_L \qquad (V_R > V_L + V_{\text{headroom}})`,
      note: {
        zh: '反偏接法：阴极接 +$V_R$、阳极经 $R_L$ 接地，输出是阳极对地的正电压。$R_L$ 越大灵敏度越高，但速度越慢、偏置余量越小。',
        en: 'Reverse-bias wiring: cathode to +$V_R$, anode to ground through $R_L$, so the output is a positive anode-to-ground voltage. Larger $R_L$ means more sensitivity but slower speed and less bias headroom.',
        ja: '逆バイアス接続：カソードを +$V_R$、アノードを $R_L$ 経由で接地すると、出力はアノード対グランドの正電圧になります。$R_L$ が大きいほど高感度ですが、速度は遅くなりバイアス余裕は減ります。',
        ko: '역바이어스 결선: 캐소드를 +$V_R$에, 애노드를 $R_L$을 거쳐 접지하면 출력은 애노드 대 접지의 양전압입니다. $R_L$이 클수록 감도는 높아지지만 속도는 느려지고 바이어스 여유는 줄어듭니다.',
      },
    },
    {
      title: { zh: '光伏模式开路电压', en: 'Open-circuit voltage in photovoltaic mode', ja: '光起電力モードの開放電圧', ko: '광기전 모드의 개방 전압' },
      tex: String.raw`V_{oc} = \frac{kT}{q}\ln\!\left(1+\frac{I_{ph}}{I_S}\right)`,
      note: {
        zh: '开路电压随光强对数增长，硅管约 0.5–0.6 V 封顶；要线性测光应测短路电流或用跨阻放大器工作在零偏。',
        en: 'Open-circuit voltage grows logarithmically with light and tops out near 0.5–0.6 V for silicon; for linear light measurement use the short-circuit current or a zero-bias transimpedance amplifier.',
        ja: '開放電圧は光の強さに対して対数的に増え、シリコンでは約 0.5〜0.6 V で頭打ちになります。線形な測光には短絡電流か、ゼロバイアスのトランスインピーダンスアンプを使います。',
        ko: '개방 전압은 빛의 세기에 대해 로그로 증가하며 실리콘에서는 약 0.5~0.6 V에서 포화됩니다. 선형 측광에는 단락 전류를 쓰거나 제로 바이어스 트랜스임피던스 증폭기를 사용합니다.',
      },
    },
    {
      title: { zh: '简单负载电路的响应带宽', en: 'Response bandwidth of a simple load circuit', ja: '単純な負荷回路の応答帯域', ko: '단순 부하 회로의 응답 대역폭' },
      tex: String.raw`f_{-3dB} \approx \frac{1}{2\pi R_L C_j}`,
      note: {
        zh: '带宽与 $R_L$、$C_j$ 成反比；反偏可减小 $C_j$。跨阻放大器用较小的 $R_f$ 与虚地钳位，同时获得高灵敏度和宽频带。',
        en: 'Bandwidth is inversely proportional to $R_L$ and $C_j$; reverse bias reduces $C_j$. A transimpedance amplifier uses a smaller $R_f$ with a virtual-ground clamp to get both high sensitivity and wide bandwidth.',
        ja: '帯域は $R_L$ と $C_j$ に反比例します。逆バイアスで $C_j$ を減らせます。トランスインピーダンスアンプは小さめの $R_f$ と仮想接地クランプで高感度と広帯域を両立します。',
        ko: '대역폭은 $R_L$, $C_j$에 반비례하며 역바이어스로 $C_j$를 줄일 수 있습니다. 트랜스임피던스 증폭기는 작은 $R_f$와 가상 접지 클램프로 높은 감도와 넓은 대역을 동시에 얻습니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '红外接收与光通信', en: 'Infrared receivers and optical links', ja: '赤外線受信と光通信', ko: '적외선 수신과 광통신' },
      text: {
        zh: '电视、机顶盒的红外遥控接收头用反偏 PIN 光电二极管接收 38 kHz 调制的 940 nm 红外光，再经跨阻放大与带通滤波还原数据；光纤接收机同样用 PIN 或雪崩光电二极管把微弱光信号变成电流。',
        en: 'IR remote receivers in TVs and set-top boxes use a reverse-biased PIN photodiode to pick up 38 kHz-modulated 940 nm light, then recover data with a transimpedance amplifier and band-pass filter. Fiber-optic receivers likewise use PIN or avalanche photodiodes to turn weak light signals into current.',
        ja: 'テレビやセットトップボックスの赤外線リモコン受信部は、逆バイアスした PIN フォトダイオードで 38 kHz 変調の 940 nm 赤外光を受け、トランスインピーダンス増幅と帯域通過フィルタでデータを復元します。光ファイバー受信機も PIN やアバランシェフォトダイオードで微弱な光信号を電流に変えます。',
        ko: 'TV와 셋톱박스의 적외선 리모컨 수신부는 역바이어스된 PIN 포토다이오드로 38 kHz 변조 940 nm 적외선을 받아 트랜스임피던스 증폭과 대역통과 필터로 데이터를 복원합니다. 광섬유 수신기도 PIN 또는 애벌랜치 포토다이오드로 미세한 광신호를 전류로 바꿉니다.',
      },
    },
    {
      title: { zh: '光电编码器与位置检测', en: 'Optical encoders and position sensing', ja: '光エンコーダと位置検出', ko: '광학 엔코더와 위치 감지' },
      text: {
        zh: '旋转编码器的码盘、打印机纸位检测和流水线计数都用“发光管 + 光电二极管”的对射或反射结构，遮光时电流突变，形成干净的计数脉冲。',
        en: 'Encoder discs, printer paper sensors and conveyor counters all pair an emitter with a photodiode in through-beam or reflective arrangements; interrupting the beam makes the current jump and produces clean count pulses.',
        ja: 'ロータリーエンコーダの円板、プリンタの用紙検出、コンベアの計数には、発光素子とフォトダイオードを対向または反射型に組み合わせます。光が遮られると電流が急変し、きれいな計数パルスが得られます。',
        ko: '로터리 엔코더 원판, 프린터 용지 감지, 컨베이어 계수는 모두 발광소자와 포토다이오드를 마주 보게 하거나 반사형으로 배치합니다. 빛이 가려지면 전류가 급변해 깨끗한 계수 펄스가 만들어집니다.',
      },
    },
    {
      title: { zh: '照度计与光谱测量', en: 'Light meters and spectroscopy', ja: '照度計と分光測定', ko: '조도계와 분광 측정' },
      text: {
        zh: '光伏模式（零偏）暗电流最小，适合照度计、相机测光和分光光度计；配合不同滤光片可近似匹配人眼视见函数或测量特定波长。',
        en: 'Photovoltaic (zero-bias) operation has the lowest dark current, suiting lux meters, camera exposure metering and spectrophotometers; with different filters it can approximate the human eye response or isolate a wavelength band.',
        ja: '光起電力モード（ゼロバイアス）は暗電流が最小なので、照度計、カメラの測光、分光光度計に適します。フィルタを組み合わせると人の目の視感度に近づけたり、特定の波長帯を測ったりできます。',
        ko: '광기전(제로 바이어스) 동작은 암전류가 가장 작아 조도계, 카메라 노출 측정, 분광광도계에 적합합니다. 필터를 조합하면 사람 눈의 시감도에 가깝게 맞추거나 특정 파장대를 측정할 수 있습니다.',
      },
    },
    {
      title: { zh: '烟雾报警与血氧检测', en: 'Smoke detection and pulse oximetry', ja: '煙感知と血中酸素測定', ko: '연기 감지와 혈중 산소 측정' },
      text: {
        zh: '烟雾颗粒散射红外光、手指透射红光/红外光，由光电二极管测散射或透射光强的变化，从而触发报警或计算血氧饱和度。',
        en: 'Smoke particles scatter infrared light and a fingertip transmits red and infrared light; a photodiode measures the scattered or transmitted intensity to trigger an alarm or compute blood oxygen saturation.',
        ja: '煙の粒子は赤外光を散乱し、指は赤色光と赤外光を透過します。フォトダイオードで散乱光や透過光の強度変化を測り、警報を出したり血中酸素飽和度を計算したりします。',
        ko: '연기 입자는 적외선을 산란시키고 손가락은 적색광과 적외선을 투과시킵니다. 포토다이오드가 산란되거나 투과된 빛의 세기 변화를 측정해 경보를 울리거나 혈중 산소포화도를 계산합니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '正偏使用光电二极管', en: 'Forward-biasing the photodiode', ja: 'フォトダイオードを順方向バイアスで使う', ko: '포토다이오드를 순방향으로 바이어스하기' },
      text: {
        zh: '把光电二极管当普通二极管正偏，几毫安的暗电流会淹没微安级的光电流，还失去线性；应反偏（阴极接正）或零偏使用。',
        en: 'Forward-biasing it like a rectifier lets a few milliamps of dark forward current swamp microamp photocurrent and destroys linearity; use reverse bias (cathode positive) or zero bias instead.',
        ja: '普通の整流ダイオードのように順方向バイアスすると、数 mA の暗電流が μA 級の光電流を覆い隠し、線形性も失われます。逆バイアス（カソード正）かゼロバイアスで使いましょう。',
        ko: '일반 정류 다이오드처럼 순방향으로 바이어스하면 수 mA의 암전류가 μA 수준의 광전류를 덮어 버리고 선형성도 잃습니다. 역바이어스(캐소드 양전위)나 제로 바이어스를 사용하세요.',
      },
    },
    {
      title: { zh: '忽略暗电流与温度漂移', en: 'Ignoring dark current and temperature drift', ja: '暗電流と温度ドリフトを無視する', ko: '암전류와 온도 드리프트를 무시하기' },
      text: {
        zh: '弱光测量时 2 nA 的暗电流不可忽略，而且它大约每升温 10 °C 翻一倍；可用零偏置、温度补偿、遮光零点校准或斩波调制来抑制。',
        en: 'In low-light measurement the 2 nA dark current matters, and it roughly doubles every 10 °C; suppress it with zero bias, temperature compensation, a dark-shutter zero calibration or chopped modulation.',
        ja: '弱光測定では 2 nA の暗電流も無視できず、温度が約 10 °C 上がるごとにほぼ 2 倍になります。ゼロバイアス、温度補償、遮光による零点校正、チョッパ変調で抑えましょう。',
        ko: '저조도 측정에서는 2 nA의 암전류도 무시할 수 없고 온도가 약 10 °C 오를 때마다 거의 두 배가 됩니다. 제로 바이어스, 온도 보상, 차광 영점 보정, 촙 변조로 억제하세요.',
      },
    },
    {
      title: { zh: '只靠加大负载电阻提高灵敏度', en: 'Raising sensitivity by only enlarging the load resistor', ja: '負荷抵抗を大きくするだけで高感度化しようとする', ko: '부하 저항만 키워 감도를 높이려 하기' },
      text: {
        zh: '$R_L$ 加大后信号电压变大，但 $R_LC_j$ 会限制带宽，且输出电压逼近偏置电压后二极管退出反偏；高速或大动态范围应改用跨阻放大器。',
        en: 'A larger $R_L$ raises the signal voltage, but $R_LC_j$ limits bandwidth, and once the output approaches the bias voltage the diode loses reverse bias; for speed or wide dynamic range use a transimpedance amplifier.',
        ja: '$R_L$ を大きくすると信号電圧は上がりますが、$R_LC_j$ が帯域を制限し、出力がバイアス電圧に近づくと逆バイアスが失われます。高速や広ダイナミックレンジにはトランスインピーダンスアンプを使います。',
        ko: '$R_L$을 키우면 신호 전압은 커지지만 $R_LC_j$가 대역폭을 제한하고, 출력이 바이어스 전압에 가까워지면 역바이어스를 잃습니다. 고속이나 넓은 동적 범위에는 트랜스임피던스 증폭기를 쓰세요.',
      },
    },
    {
      title: { zh: '弄反光电流方向与输出极性', en: 'Reversing the photocurrent direction or output polarity', ja: '光電流の向きと出力極性を逆にする', ko: '광전류 방향과 출력 극성을 거꾸로 잡기' },
      text: {
        zh: '反偏接法中阴极接 +$V_R$、阳极经 $R_L$ 接地，输出是阳极对地的正电压 $I_{ph}R_L$；光电流在器件内部由阴极流向阳极，外部则从 +$V_R$ 经阴极、阳极、$R_L$ 流回地。',
        en: 'In the reverse-bias wiring (cathode to +$V_R$, anode to ground through $R_L$) the output is a positive anode-to-ground voltage $I_{ph}R_L$; internally the photocurrent flows from cathode to anode, while externally it runs from +$V_R$ through cathode, anode and $R_L$ back to ground.',
        ja: '逆バイアス接続（カソードを +$V_R$、アノードを $R_L$ 経由で接地）では、出力はアノード対グランドの正電圧 $I_{ph}R_L$ です。光電流は素子内部をカソードからアノードへ流れ、外部では +$V_R$ からカソード、アノード、$R_L$ を通ってグランドへ戻ります。',
        ko: '역바이어스 결선(캐소드 +$V_R$, 애노드 $R_L$ 경유 접지)에서 출력은 애노드 대 접지의 양전압 $I_{ph}R_L$입니다. 광전류는 소자 내부에서 캐소드에서 애노드로 흐르고, 외부에서는 +$V_R$에서 캐소드, 애노드, $R_L$을 거쳐 접지로 돌아갑니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '反偏 = 光电导模式（阴极接正，快、线性、$C_j$ 小）；零偏 = 光伏模式（暗电流最小、慢、$V_{oc}$ 对数）。',
      '光照使 I–V 曲线下移 $I_{ph}$：$i_D=I_S(e^{v_D/V_T}−1)−I_{ph}$；反偏时 $i_D≈−(I_S+I_{ph})$。',
      '会算 $V_L=I_{ph}R_L$（如 0.62 A/W × 50 μW × 100 kΩ = 3.1 V），并会用 $f≈1/(2πR_LC_j)$ 判断带宽瓶颈。',
      '分清硅的光谱范围（约 430–1100 nm，峰值约 900 nm）以及太阳能电池、光电三极管、光敏电阻的差异。',
    ],
    en: [
      'Reverse bias = photoconductive mode (cathode positive: fast, linear, small $C_j$); zero bias = photovoltaic mode (lowest dark current, slow, logarithmic $V_{oc}$).',
      'Light shifts the I–V curve down by $I_{ph}$: $i_D=I_S(e^{v_D/V_T}−1)−I_{ph}$, so under reverse bias $i_D≈−(I_S+I_{ph})$.',
      'Be ready to compute $V_L=I_{ph}R_L$ (e.g. 0.62 A/W × 50 μW × 100 kΩ = 3.1 V) and check bandwidth with $f≈1/(2πR_LC_j)$.',
      'Know the silicon spectral window (about 430–1100 nm, peak near 900 nm) and how solar cells, phototransistors and photoresistors differ.',
    ],
    ja: [
      '逆バイアス＝光導電モード（カソード正、高速・線形・$C_j$ 小）、ゼロバイアス＝光起電力モード（暗電流最小・低速・$V_{oc}$ は対数）。',
      '光があると I–V 曲線は $I_{ph}$ だけ下がる：$i_D=I_S(e^{v_D/V_T}−1)−I_{ph}$。逆バイアスでは $i_D≈−(I_S+I_{ph})$。',
      '$V_L=I_{ph}R_L$ を計算できるように（例：0.62 A/W×50 μW×100 kΩ＝3.1 V）。帯域は $f≈1/(2πR_LC_j)$ で確認。',
      'シリコンの分光感度（約 430〜1100 nm、ピーク約 900 nm）と、太陽電池・フォトトランジスタ・フォトレジスタとの違いを押さえる。',
    ],
    ko: [
      '역바이어스 = 광도전 모드(캐소드 양전위: 빠르고 선형적이며 $C_j$ 작음), 제로 바이어스 = 광기전 모드(암전류 최소, 느림, $V_{oc}$는 로그).',
      '빛이 비치면 I–V 곡선이 $I_{ph}$만큼 내려간다: $i_D=I_S(e^{v_D/V_T}−1)−I_{ph}$. 역바이어스에서는 $i_D≈−(I_S+I_{ph})$.',
      '$V_L=I_{ph}R_L$을 계산할 수 있어야 한다(예: 0.62 A/W × 50 μW × 100 kΩ = 3.1 V). 대역폭은 $f≈1/(2πR_LC_j)$로 확인.',
      '실리콘 분광 범위(약 430~1100 nm, 피크 약 900 nm)와 태양전지·포토트랜지스터·포토레지스터의 차이를 구분하자.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '要让 BPW34 工作在响应最快、线性最好的光电导模式，应如何偏置？',
        en: 'To operate a BPW34 in photoconductive mode for the fastest, most linear response, how should it be biased?',
        ja: 'BPW34 を最も速く線形性のよい光導電モードで使うには、どのようにバイアスすればよい？',
        ko: 'BPW34를 가장 빠르고 선형성이 좋은 광도전 모드로 동작시키려면 어떻게 바이어스해야 할까요?',
      },
      options: {
        zh: ['阳极接正、阴极接负（正向偏置）', '阴极接正、阳极经负载电阻接较低电位（反向偏置）', '两端都接地（零偏置）', '加交流电压，不需要直流偏置'],
        en: ['Anode positive, cathode negative (forward bias)', 'Cathode positive, anode to a lower potential through a load resistor (reverse bias)', 'Both terminals grounded (zero bias)', 'Apply an AC voltage; no DC bias is needed'],
        ja: ['アノードを正、カソードを負にする（順方向バイアス）', 'カソードを正にし、アノードを負荷抵抗を通して低電位にする（逆方向バイアス）', '両端を接地する（ゼロバイアス）', '交流電圧をかけ、直流バイアスは不要'],
        ko: ['애노드를 +, 캐소드를 −로 연결(순방향 바이어스)', '캐소드를 +로, 애노드를 부하 저항을 통해 낮은 전위로 연결(역방향 바이어스)', '양단을 모두 접지(제로 바이어스)', '교류 전압을 걸고 직류 바이어스는 걸지 않음'],
      },
      answer: 1,
      explain: {
        zh: '反向偏置展宽耗尽层、减小结电容 $C_j$，光生载流子被强电场快速扫出，且光电流与照度近似成正比，因此光电导模式要反偏。正向偏置会产生很大的正向暗电流，把光电流淹没；零偏置是光伏模式，暗电流最小但电容大、速度慢；交流偏置不能提供稳定的反偏耗尽层。',
        en: 'Reverse bias widens the depletion layer, lowers the junction capacitance $C_j$, and lets the strong field sweep carriers out quickly while keeping photocurrent nearly proportional to illumination — that is photoconductive mode. Forward bias creates a large forward dark current that swamps the light signal; zero bias is photovoltaic mode, lowest dark current but large capacitance and slow; an AC bias provides no stable reverse-biased depletion layer.',
        ja: '逆バイアスは空乏層を広げて接合容量 $C_j$ を減らし、強い電界でキャリアを素早く掃き出し、光電流を照度にほぼ比例させます。これが光導電モードです。順方向バイアスでは大きな順方向暗電流が光信号を覆い隠します。ゼロバイアスは光起電力モードで暗電流は最小ですが容量が大きく低速です。交流バイアスでは安定した逆バイアス空乏層が得られません。',
        ko: '역방향 바이어스는 공핍층을 넓히고 접합 커패시턴스 $C_j$를 줄이며, 강한 전기장이 캐리어를 빠르게 쓸어내어 광전류가 조도에 거의 비례하게 합니다. 이것이 광도전 모드입니다. 순방향 바이어스는 큰 순방향 암전류가 빛 신호를 덮어 버립니다. 제로 바이어스는 광기전 모드로 암전류는 최소지만 커패시턴스가 크고 느립니다. 교류 바이어스는 안정된 역바이어스 공핍층을 만들지 못합니다.',
      },
    },
    {
      question: {
        zh: 'BPW34 在 850 nm 的响应度约 0.62 A/W。反偏电路中阴极接 +5 V，阳极经 $R_L=100$ kΩ 接地；若入射光功率为 20 μW，阳极对地电压约为多少？',
        en: 'A BPW34 has a responsivity of about 0.62 A/W at 850 nm. With the cathode at +5 V and the anode grounded through $R_L=100$ kΩ, what is the anode-to-ground voltage for 20 μW of incident light?',
        ja: 'BPW34 の 850 nm での応答度は約 0.62 A/W です。カソードを +5 V、アノードを $R_L=100$ kΩ で接地したとき、入射光パワー 20 μW でアノード対グランドの電圧はおよそいくら？',
        ko: 'BPW34의 850 nm 응답도는 약 0.62 A/W입니다. 캐소드를 +5 V에, 애노드를 $R_L=100$ kΩ으로 접지했을 때 입사 광파워가 20 μW이면 애노드 대 접지 전압은 약 얼마일까요?',
      },
      options: {
        zh: ['0.124 V', '0.2 V', '12.4 V', '1.24 V'],
        en: ['0.124 V', '0.2 V', '12.4 V', '1.24 V'],
        ja: ['0.124 V', '0.2 V', '12.4 V', '1.24 V'],
        ko: ['0.124 V', '0.2 V', '12.4 V', '1.24 V'],
      },
      answer: 3,
      explain: {
        zh: '$I_{ph}=0.62\\ \\text{A/W}×20\\ \\mu\\text{W}=12.4\\ \\mu\\text{A}$，$V_L=I_{ph}R_L=12.4\\ \\mu\\text{A}×100\\ \\text{kΩ}=1.24$ V。暗电流 2 nA×100 kΩ=0.2 mV 可忽略（0.2 V 是误把暗电流当成 2 μA）；0.124 V 少乘了 10 倍；12.4 V 是把微安数直接当电压或错用更大电阻，而且已超过 +5 V 电源，不可能。1.24 V 小于 5 V，二极管仍保持反偏（约 3.76 V），假设自洽。',
        en: '$I_{ph}=0.62\\ \\text{A/W}×20\\ \\mu\\text{W}=12.4\\ \\mu\\text{A}$, so $V_L=I_{ph}R_L=12.4\\ \\mu\\text{A}×100\\ \\text{kΩ}=1.24$ V. The dark current adds only 2 nA × 100 kΩ = 0.2 mV (0.2 V comes from mistaking 2 nA for 2 μA); 0.124 V is off by a factor of ten, and 12.4 V treats microamps as volts or uses too large a resistor — it also exceeds the +5 V supply, so it is impossible. Since 1.24 V < 5 V, the diode stays reverse-biased (about 3.76 V) and the assumption is self-consistent.',
        ja: '$I_{ph}=0.62\\ \\text{A/W}×20\\ \\mu\\text{W}=12.4\\ \\mu\\text{A}$、$V_L=I_{ph}R_L=12.4\\ \\mu\\text{A}×100\\ \\text{kΩ}=1.24$ V です。暗電流の寄与は 2 nA×100 kΩ＝0.2 mV で無視できます（0.2 V は 2 nA を 2 μA と取り違えた値）。0.124 V は 10 倍ずれ、12.4 V は μA をそのまま電圧としたか抵抗値を大きくしすぎた値で、+5 V 電源も超えるのであり得ません。1.24 V＜5 V なので約 3.76 V の逆バイアスが保たれ、仮定は矛盾しません。',
        ko: '$I_{ph}=0.62\\ \\text{A/W}×20\\ \\mu\\text{W}=12.4\\ \\mu\\text{A}$이고 $V_L=I_{ph}R_L=12.4\\ \\mu\\text{A}×100\\ \\text{kΩ}=1.24$ V입니다. 암전류 기여는 2 nA × 100 kΩ = 0.2 mV로 무시할 수 있습니다(0.2 V는 2 nA를 2 μA로 착각한 값). 0.124 V는 10배 어긋난 값이고, 12.4 V는 μA를 그대로 전압으로 본 값이거나 저항을 너무 크게 잡은 값이며 +5 V 전원도 넘으므로 불가능합니다. 1.24 V < 5 V이므로 약 3.76 V의 역바이어스가 유지되어 가정이 모순되지 않습니다.',
      },
    },
    {
      question: {
        zh: '关于光电二极管的光伏模式（零偏置）与光电导模式（反向偏置），下列说法正确的是？',
        en: 'Which statement about a photodiode’s photovoltaic (zero-bias) and photoconductive (reverse-bias) modes is correct?',
        ja: 'フォトダイオードの光起電力モード（ゼロバイアス）と光導電モード（逆バイアス）について、正しいものはどれ？',
        ko: '포토다이오드의 광기전 모드(제로 바이어스)와 광도전 모드(역바이어스)에 대한 설명으로 옳은 것은?',
      },
      options: {
        zh: ['反偏时结电容更小、响应更快，光电流近似与光强成正比', '零偏时光伏模式的暗电流最大、响应最快', '反偏时光电流随光强按指数规律增长', '零偏时光伏模式的开路电压与光强严格成正比'],
        en: ['Under reverse bias the junction capacitance is smaller and response faster, and photocurrent is nearly proportional to light intensity', 'Zero-bias photovoltaic mode has the largest dark current and fastest response', 'Under reverse bias the photocurrent grows exponentially with light intensity', 'In zero-bias photovoltaic mode the open-circuit voltage is strictly proportional to light intensity'],
        ja: ['逆バイアスでは接合容量が小さく応答が速く、光電流は光の強さにほぼ比例する', 'ゼロバイアスの光起電力モードは暗電流が最大で応答も最速である', '逆バイアスでは光電流が光の強さに対して指数関数的に増える', 'ゼロバイアスの光起電力モードでは開放電圧が光の強さに厳密に比例する'],
        ko: ['역바이어스에서는 접합 커패시턴스가 작고 응답이 빨라지며, 광전류는 빛의 세기에 거의 비례한다', '제로 바이어스 광기전 모드는 암전류가 가장 크고 응답도 가장 빠르다', '역바이어스에서 광전류는 빛의 세기에 따라 지수적으로 증가한다', '제로 바이어스 광기전 모드의 개방 전압은 빛의 세기에 정확히 비례한다'],
      },
      answer: 0,
      explain: {
        zh: '反偏展宽耗尽层、减小 $C_j$，漂移加快，且反偏/短路光电流与光强近似线性，故第一项正确。零偏光伏模式暗电流最小、结电容最大、响应最慢（第二项错）；光电流与光功率是线性关系而不是指数（第三项错）；开路电压 $V_{oc}\\propto\\ln(I_{ph})$ 是对数关系（第四项错）。',
        en: 'Reverse bias widens the depletion layer, reduces $C_j$, speeds up drift, and keeps photocurrent nearly linear with light, so the first statement is right. Zero-bias photovoltaic mode has the lowest dark current, largest capacitance and slowest response (second wrong); photocurrent is linear, not exponential, in optical power (third wrong); and the open-circuit voltage $V_{oc}\\propto\\ln(I_{ph})$ is logarithmic (fourth wrong).',
        ja: '逆バイアスは空乏層を広げて $C_j$ を減らし、ドリフトを速め、光電流を光の強さにほぼ線形に保つので、1 番目が正解です。ゼロバイアスの光起電力モードは暗電流が最小で容量最大、応答は最も遅いです（2 番目は誤り）。光電流は光パワーに線形で指数関数ではありません（3 番目は誤り）。開放電圧は $V_{oc}\\propto\\ln(I_{ph})$ の対数関係です（4 番目は誤り）。',
        ko: '역바이어스는 공핍층을 넓혀 $C_j$를 줄이고 드리프트를 빠르게 하며 광전류를 빛의 세기에 거의 선형으로 유지하므로 첫 번째가 맞습니다. 제로 바이어스 광기전 모드는 암전류가 최소이고 커패시턴스가 최대이며 응답이 가장 느립니다(두 번째 틀림). 광전류는 광파워에 선형이고 지수 함수가 아닙니다(세 번째 틀림). 개방 전압은 $V_{oc}\\propto\\ln(I_{ph})$의 로그 관계입니다(네 번째 틀림).',
      },
    },
  ],
  related: ['diode', 'led', 'opamp', 'bjt', 'adc'],
  lab: { engine: 'photodiode' },
  model3d: { kind: 'radial', label: 'BPW34', bodyColor: '#20242b', accent: '#38bdf8', pins: 2 },
  sources: [
    '模拟电子技术 · 第3章 二极管及其基本电路 · 3.5.4 光电器件（光电二极管、太阳能电池）',
    '模拟电子技术 · 第3章 3.2 PN 结的形成及特性（反偏、结电容与击穿）',
    '模拟电子技术 · 第5章 5.8 光电三极管（光电器件对比）',
    '模拟电子技术 · 第2章 运算放大器（反相输入与跨阻放大背景）',
  ],
};

export default photodiode;
