import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'laser-diode',
  course: 'analog',
  category: 'diode',
  chapter: 'analog-3',
  order: 48,
  level: 'core',
  name: { zh: '激光二极管', en: 'Laser Diode', ja: 'レーザーダイオード', ko: '레이저 다이오드' },
  alias: { zh: '半导体激光器 / LD / 注入型激光二极管', en: 'Semiconductor laser / LD / injection laser diode', ja: '半導体レーザ / LD', ko: '반도체 레이저 / LD' },
  symbol: 'laser',
  tagline: {
    zh: '同样是 PN 结发光，但激光二极管靠受激辐射输出相干光：电流超过阈值后，光功率才随电流线性猛增。',
    en: 'It is still a light-emitting PN junction, but a laser diode emits coherent light by stimulated emission — above a threshold current its optical power rises steeply and linearly.',
    ja: '同じく PN 接合の発光素子ですが、レーザーダイオードは誘導放出によりコヒーレント光を出します。しきい値電流を超えると光出力が電流に比例して急峻に増えます。',
    ko: '같은 PN 접합 발광 소자이지만 레이저 다이오드는 유도 방출로 간섭성 빛을 냅니다. 문턱 전류를 넘으면 광 출력이 전류에 비례해 가파르게 증가합니다.',
  },
  analogy: {
    zh: 'LED 像一群人各自随意鼓掌，声音方向杂乱（自发辐射，非相干光）；激光二极管则像大家按同一个节拍整齐鼓掌，声波朝同一方向叠加变得又响又集中（受激辐射，相干光）。要让队伍整齐需要先“热身”——电流必须超过阈值 $I_{th}$，否则它只像普通 LED 一样发微弱荧光。',
    en: 'An LED is like a crowd clapping at random, sending sound in all directions (spontaneous emission, incoherent light). A laser diode is like the crowd clapping in perfect rhythm, so the waves add in one direction and become intense and focused (stimulated emission, coherent light). Getting the crowd in sync takes a warm-up: the current must exceed the threshold $I_{th}$, or the device only glows faintly like an LED.',
    ja: 'LED は大勢がばらばらに手を叩いて音があちこちへ散らばる様子（自然放出、非コヒーレント光）です。レーザーダイオードは全員が同じ拍子で手を叩き、同じ方向に波が重なって強く集中する様子（誘導放出、コヒーレント光）です。揃うには準備が必要で、電流がしきい値 $I_{th}$ を超えないと普通の LED のように弱く光るだけです。',
    ko: 'LED는 많은 사람이 제각각 박수쳐 소리가 사방으로 퍼지는 것(자발 방출, 비간섭성 빛)이고, 레이저 다이오드는 모두가 같은 박자로 박수쳐 한 방향으로 파동이 보강되어 강하고 집중되는 것(유도 방출, 간섭성 빛)입니다. 대열이 맞으려면 준비가 필요한데, 전류가 문턱값 $I_{th}$를 넘어야 하며 그렇지 않으면 일반 LED처럼 약하게 빛납니다.',
  },
  overview: {
    zh: '激光二极管（LD）本质上是一个重掺杂的 PN 结（常见双异质结或量子阱结构），在强正向注入下实现粒子数反转，并利用两端解理面构成光学谐振腔，使光子在腔内往复反射、诱发受激辐射而放大。与 LED 的自发辐射不同，受激辐射产生的光子频率、相位、方向高度一致，因此激光具有单色性好、方向性强、亮度高的特点。它的输出功率—电流（$P$–$I$）曲线有一个明显拐点：当注入电流小于阈值电流 $I_{th}$ 时，主要是自发辐射，光很弱；当 $I>I_{th}$ 时，受激辐射占主导，输出光功率近似线性增长：$P\\approx\\eta(I-I_{th})$，其中 $\\eta$ 为斜率效率。激光二极管对电流冲击、过压和静电（ESD）非常敏感，实际应用必须恒流驱动、慢启动并加保护；阈值和斜率效率还随温度漂移，所以光模块中常用监测光电二极管加 APC（自动功率控制）闭环。典型应用：光纤通信、激光笔与测距（LiDAR）、光盘读写、条码扫描、激光打印和医疗设备。',
    en: 'A laser diode (LD) is essentially a heavily doped PN junction (often a double heterostructure or quantum well). Under strong forward injection it achieves population inversion, and the cleaved end facets form an optical cavity in which photons bounce back and forth and trigger stimulated emission for amplification. Unlike the spontaneous emission of an LED, stimulated emission produces photons with highly consistent frequency, phase and direction, giving lasers their narrow spectrum, strong directionality and high brightness. Its optical-power versus current ($P$–$I$) curve has a clear knee: below the threshold current $I_{th}$ the device mostly emits weak spontaneous light; above it, stimulated emission dominates and optical power grows approximately linearly, $P\\approx\\eta(I-I_{th})$, where $\\eta$ is the slope efficiency. Laser diodes are very sensitive to current surges, overvoltage and ESD, so practical drivers use constant-current drive, soft-start and protection; threshold and slope efficiency also drift with temperature, so optical modules add a monitor photodiode and an APC (automatic power control) loop. Typical uses: fiber-optic communication, laser pointers and LiDAR ranging, optical disc pickup, barcode scanners, laser printing and medical equipment.',
    ja: 'レーザーダイオード（LD）は本質的に高濃度ドープの PN 接合（二重ヘテロ構造や量子井戸が多い）です。強い順方向注入で反転分布を作り、両端の劈開面が光共振器となって光子が往復反射し、誘導放出を起こして増幅します。LED の自然放出と違い、誘導放出の光子は周波数・位相・方向がそろっているため、単色性が高く指向性が強く、輝度も大きくなります。光出力–電流（$P$–$I$）曲線には明確な折れ点があり、しきい値電流 $I_{th}$ 未満では主に自然放出で弱く光るだけ、$I>I_{th}$ では誘導放出が支配的になり $P\\approx\\eta(I-I_{th})$ とほぼ線形に増えます（$\\eta$ はスロープ効率）。レーザーダイオードは電流サージ・過電圧・静電気（ESD）に非常に弱いため、実用では定電流駆動・ソフトスタート・保護回路が必須です。しきい値とスロープ効率は温度でも変わるので、光モジュールには監視フォトダイオードと APC（自動出力制御）ループを入れます。主な用途は光ファイバ通信、レーザーポインタや LiDAR 測距、光ディスクの読み書き、バーコードスキャナ、レーザープリンタ、医療機器です。',
    ko: '레이저 다이오드(LD)는 본질적으로 고농도로 도핑된 PN 접합(이중 이종접합이나 양자우물 구조가 흔함)입니다. 강한 순방향 주입으로 입자수 반전을 만들고 양단의 절단면이 광 공진기를 이루어 광자가 왕복 반사하며 유도 방출을 일으켜 증폭됩니다. LED의 자발 방출과 달리 유도 방출 광자는 주파수, 위상, 방향이 매우 일관되어 단색성이 좋고 지향성이 강하며 휘도가 높습니다. 광 출력–전류($P$–$I$) 곡선에는 뚜렷한 꺾임점이 있습니다. 문턱 전류 $I_{th}$보다 작으면 주로 자발 방출로 약하게 빛나고, $I>I_{th}$이면 유도 방출이 지배해 $P\\approx\\eta(I-I_{th})$로 거의 선형 증가합니다($\\eta$는 기울기 효율). 레이저 다이오드는 전류 서지, 과전압, 정전기(ESD)에 매우 민감해 실용 구동은 정전류, 소프트 스타트, 보호 회로가 필수입니다. 문턱값과 기울기 효율은 온도에 따라서도 변하므로 광 모듈에는 모니터 포토다이오드와 APC(자동 출력 제어) 루프를 넣습니다. 대표 용도는 광섬유 통신, 레이저 포인터와 LiDAR 거리 측정, 광디스크 읽기/쓰기, 바코드 스캐너, 레이저 프린터, 의료 장비입니다.',
  },
  principle: [
    {
      title: { zh: '① 从 LED 到激光：受激辐射与粒子数反转', en: '① From LED to laser: stimulated emission and population inversion', ja: '① LED からレーザーへ：誘導放出と反転分布', ko: '① LED에서 레이저로: 유도 방출과 입자수 반전' },
      text: {
        zh: '普通 LED 中，电子与空穴自发复合，每个光子随机发射，方向和相位各不相同，这叫自发辐射。激光二极管则通过重掺杂和强正向注入，使导带中的电子数远多于价带中的空穴数（粒子数反转）；当一个光子经过时，会“诱导”电子与空穴复合，放出一个与它频率、相位、方向完全相同的光子，这就是受激辐射。重掺杂 PN 结两侧的解理面像两面镜子组成光学谐振腔，光在腔内来回反射不断诱发受激辐射而被放大，最终从一端输出相干激光。',
        en: 'In an ordinary LED, electrons and holes recombine spontaneously and each photon leaves in a random direction with random phase — spontaneous emission. A laser diode uses heavy doping and strong forward injection so that electrons in the conduction band greatly outnumber holes in the valence band (population inversion). When a photon passes, it stimulates an electron–hole pair to recombine and emit a photon with exactly the same frequency, phase and direction — stimulated emission. The cleaved facets on both sides of the heavily doped junction act as mirrors forming an optical cavity, so light bounces back and forth, triggering more stimulated emission and getting amplified until it exits one facet as coherent laser light.',
        ja: '普通の LED では電子と正孔が自然に再結合し、光子は方向も位相もばらばらに出ていきます（自然放出）。レーザーダイオードは高濃度ドープと強い順方向注入により、伝導帯の電子数を価電子帯の正孔数よりはるかに多くします（反転分布）。光子が通りかかると電子–正孔対の再結合を誘発し、同じ周波数・位相・方向の光子を放出させます（誘導放出）。高濃度ドープ PN 接合の両側の劈開面が鏡となって光共振器を作り、光が往復するたびに誘導放出を繰り返して増幅され、片側の端面からコヒーレントなレーザー光が出ます。',
        ko: '일반 LED에서는 전자와 정공이 자발적으로 재결합하며 광자가 무작위 방향과 위상으로 나옵니다(자발 방출). 레이저 다이오드는 고농도 도핑과 강한 순방향 주입으로 전도대의 전자 수가 가전자대의 정공 수보다 훨씬 많게 만듭니다(입자수 반전). 광자가 지나가면 전자–정공 쌍의 재결합을 유도해 같은 주파수, 위상, 방향의 광자를 내보냅니다(유도 방출). 고농도 도핑 PN 접합 양쪽의 절단면이 거울이 되어 광 공진기를 이루고, 빛이 왕복할 때마다 유도 방출이 반복되어 증폭되며 한쪽 단면에서 간섭성 레이저 빛이 나옵니다.',
      },
    },
    {
      title: { zh: '② 阈值电流与 P–I 曲线', en: '② Threshold current and the P–I curve', ja: '② しきい値電流と P–I 曲線', ko: '② 문턱 전류와 P–I 곡선' },
      text: {
        zh: '激光二极管的 $P$–$I$ 曲线是它的“身份证”：当正向电流 $I<I_{th}$ 时，腔内增益还不足以克服损耗，受激辐射很弱，器件表现得像普通 LED，只有微弱的自发辐射；当 $I$ 超过阈值电流 $I_{th}$ 后，受激辐射突然占主导，光功率随电流几乎线性上升，$P\\approx\\eta(I-I_{th})$，$\\eta$ 称为斜率效率（单位 W/A 或 mW/mA）。阈值电流与器件结构、有源区面积、温度有关，典型从几 mA（VCSEL）到几十甚至上百 mA（大功率边发射 LD）。使用激光二极管时必须让它工作在阈值以上并加以恒流控制，不能像 LED 那样简单串个电阻接电源。',
        en: 'The $P$–$I$ curve is a laser diode’s signature. When the forward current $I<I_{th}$, cavity gain is too small to overcome losses, stimulated emission is weak, and the device behaves like an ordinary LED with dim spontaneous emission. Once $I$ exceeds the threshold current $I_{th}$, stimulated emission takes over and optical power rises almost linearly, $P\\approx\\eta(I-I_{th})$, where $\\eta$ is the slope efficiency (W/A or mW/mA). The threshold depends on device structure, active-area size and temperature, typically from a few mA (VCSELs) to tens or hundreds of mA (high-power edge-emitting LDs). A laser diode must be operated above threshold with constant-current control — not simply a series resistor from a supply as you would use for an LED.',
        ja: '$P$–$I$ 曲線はレーザーダイオードの「顔」です。順方向電流 $I<I_{th}$ では共振器の利得が損失を上回れず誘導放出は弱く、普通の LED のように弱い自然放出だけです。$I$ がしきい値 $I_{th}$ を超えると誘導放出が一気に支配的になり、光出力は $P\\approx\\eta(I-I_{th})$ とほぼ直線的に増えます。$\\eta$ はスロープ効率（W/A または mW/mA）です。しきい値は素子構造・活性層面積・温度で変わり、VCSEL では数 mA、大出力端面発光 LD では数十〜百 mA 程度です。レーザーダイオードは必ずしきい値以上で定電流制御して使い、LED のように抵抗を一つ直列に入れるだけでは使いません。',
        ko: '$P$–$I$ 곡선은 레이저 다이오드의 ‘얼굴’입니다. 순방향 전류 $I<I_{th}$이면 공진기 이득이 손실을 이기지 못해 유도 방출이 약하고 일반 LED처럼 희미한 자발 방출만 있습니다. $I$가 문턱 전류 $I_{th}$를 넘으면 유도 방출이 지배해 광 출력이 $P\\approx\\eta(I-I_{th})$로 거의 직선적으로 증가합니다. $\\eta$는 기울기 효율(W/A 또는 mW/mA)입니다. 문턱값은 소자 구조, 활성 영역 크기, 온도에 따라 달라 VCSEL은 수 mA, 고출력 단면 발광 LD는 수십~수백 mA 정도입니다. 레이저 다이오드는 반드시 문턱값 이상에서 정전류 제어로 사용하며 LED처럼 저항 하나만 직렬로 달아 쓰지 않습니다.',
      },
    },
    {
      title: { zh: '③ 为什么必须恒流驱动并防静电', en: '③ Why constant-current drive and ESD protection are mandatory', ja: '③ 定電流駆動と静電気対策が必須な理由', ko: '③ 정전류 구동과 ESD 보호가 필수인 이유' },
      text: {
        zh: '激光二极管的结面积很小、有源区极薄，对过流和过压的耐受能力远不如普通 LED。电源上电瞬间的浪涌、热插拔或静电放电都可能让 PN 结局部过热、腔面损伤（COD，灾变性光学损伤），造成不可逆的阈值升高甚至彻底不出光。因此实际驱动电路通常采用：恒流源或专用 LD 驱动芯片；软启动（上电时电流缓慢上升）与慢关断；反向并联二极管防止反压；TVS/ESD 保护；以及 APC 自动功率控制——用封装内的监测光电二极管接收背向光，把光功率反馈给驱动电路，自动调节电流，补偿温度引起的阈值和斜率变化。此外，激光安全也很重要：即使低功率 LD 也可能损伤视网膜，测试时不要直视光束。',
        en: 'A laser diode has a tiny junction and an extremely thin active region, so it tolerates overcurrent and overvoltage far less than an ordinary LED. Supply inrush at power-up, hot-plugging or ESD can overheat the junction locally and damage the facet (COD, catastrophic optical damage), permanently raising the threshold or killing the output. Practical drivers therefore use a constant-current source or dedicated LD driver IC, soft-start (current ramps slowly at power-up) and slow shutdown, a reverse-parallel diode against reverse voltage, TVS/ESD protection, and an APC (automatic power control) loop — a monitor photodiode inside the package senses the rear-facet light and feeds power back to the driver, adjusting current to cancel temperature drift of threshold and slope. Laser safety also matters: even low-power LDs can damage the retina, so never look into the beam during testing.',
        ja: 'レーザーダイオードの接合面積は小さく活性層は極めて薄いため、過電流や過電圧への耐性は普通の LED よりずっと低いです。電源投入時のサージ、ホットプラグ、ESD で接合が局所的に過熱し、端面が損傷（COD、破壊的光損傷）してしきい値が永久に上がったり発光しなくなったりします。そのため実用ドライバは、定電流源や専用 LD ドライバ IC、ソフトスタートと緩やかなシャットダウン、逆電圧防止の逆並列ダイオード、TVS／ESD 保護、そして APC 自動出力制御を備えます。パッケージ内の監視フォトダイオードが背面光を受け、光出力をドライバへ帰還して電流を調整し、温度によるしきい値・スロープの変化を補償します。レーザー安全も重要で、低出力 LD でも網膜を傷つけることがあるため、調整中もビームをのぞき込まないでください。',
        ko: '레이저 다이오드는 접합 면적이 작고 활성 영역이 매우 얇아 과전류와 과전압 내성이 일반 LED보다 훨씬 낮습니다. 전원 투입 순간의 서지, 핫플러그, ESD가 접합을 국부적으로 과열시켜 단면을 손상(COD, 치명적 광학 손상)시키면 문턱값이 영구히 높아지거나 출력이 완전히 사라질 수 있습니다. 그래서 실제 구동 회로는 정전류원 또는 전용 LD 드라이버 IC, 소프트 스타트와 완만한 종료, 역전압 방지용 역병렬 다이오드, TVS/ESD 보호, APC 자동 출력 제어를 갖춥니다. 패키지 안의 모니터 포토다이오드가 뒷면 빛을 받아 광 출력을 드라이버에 궤환해 전류를 조절하고, 온도에 따른 문턱값과 기울기 변화를 보상합니다. 레이저 안전도 중요합니다. 저출력 LD도 망막을 손상시킬 수 있으므로 테스트 중에도 빔을 들여다보지 마세요.',
      },
    },
  ],
  pins: [
    { name: 'A', role: { zh: '阳极：接正向驱动电流输入端（恒流源输出）；电流必须从阳极流向阴极。', en: 'Anode: connects to the forward drive current (constant-current source output); current must flow from anode to cathode.', ja: 'アノード：順方向駆動電流の入力側（定電流源の出力）へ接続します。電流はアノードからカソードへ流します。', ko: '애노드: 순방향 구동 전류 입력(정전류원 출력)에 연결하며 전류는 애노드에서 캐소드로 흘러야 합니다.' } },
    { name: 'K', role: { zh: '阴极：接驱动回路回流端（常经电流检测电阻到地或负电源）；金属封装外壳有时与阴极相连，需注意散热与绝缘。', en: 'Cathode: return side of the driver (often through a current-sense resistor to ground or the negative rail); a metal case may be tied to the cathode, so watch heatsinking and insulation.', ja: 'カソード：駆動回路の帰還側（多くの場合、電流検出抵抗を通してグランドまたは負電源へ）。金属ケースがカソードとつながっていることがあるので放熱と絶縁に注意します。', ko: '캐소드: 구동 회로의 귀환측(흔히 전류 감지 저항을 거쳐 접지나 음전원으로). 금속 케이스가 캐소드와 연결된 경우가 있어 방열과 절연에 주의해야 합니다.' } },
  ],
  specs: [
    { label: { zh: '阈值电流 I_th', en: 'Threshold current I_th', ja: 'しきい値電流 I_th', ko: '문턱 전류 I_th' }, value: { zh: 'VCSEL 约 1–10 mA；边发射 LD 约 10–100 mA（视功率）', en: 'VCSELs about 1–10 mA; edge-emitting LDs about 10–100 mA depending on power', ja: 'VCSEL は約 1〜10 mA、端面発光 LD は出力により約 10〜100 mA', ko: 'VCSEL 약 1~10 mA, 단면 발광 LD는 출력에 따라 약 10~100 mA' } },
    { label: { zh: '斜率效率 η', en: 'Slope efficiency η', ja: 'スロープ効率 η', ko: '기울기 효율 η' }, value: { zh: '典型 0.2–1.0 W/A（阈值以上 $P\\approx\\eta(I-I_{th})$）', en: 'Typically 0.2–1.0 W/A (above threshold $P\\approx\\eta(I-I_{th})$)', ja: '代表値 0.2〜1.0 W/A（しきい値以上で $P\\approx\\eta(I-I_{th})$）', ko: '보통 0.2~1.0 W/A(문턱 이상 $P\\approx\\eta(I-I_{th})$)' } },
    { label: { zh: '波长', en: 'Wavelength', ja: '波長', ko: '파장' }, value: { zh: '常见 405 nm（蓝紫）、650 nm（红）、850/1310/1550 nm（通信）', en: 'Common 405 nm (violet-blue), 650 nm (red), 850/1310/1550 nm (communications)', ja: '代表例 405 nm（青紫）、650 nm（赤）、850/1310/1550 nm（通信用）', ko: '대표 405 nm(청보라), 650 nm(빨강), 850/1310/1550 nm(통신용)' } },
    { label: { zh: '光谱宽度', en: 'Spectral width', ja: 'スペクトル幅', ko: '스펙트럼 폭' }, value: { zh: '比 LED 窄几个数量级（相干光，单色性好）', en: 'Orders of magnitude narrower than an LED (coherent, monochromatic light)', ja: 'LED より数桁狭い（コヒーレントで単色性が高い）', ko: 'LED보다 수 자릿수 좁음(간섭성, 단색성 우수)' } },
  ],
  formulas: [
    { title: { zh: '阈值以上的光功率', en: 'Optical power above threshold', ja: 'しきい値以上の光出力', ko: '문턱값 이상의 광 출력' }, tex: String.raw`P_{out}\approx\eta\,(I-I_{th}),\qquad I>I_{th}`, note: { zh: '$\\eta$ 为斜率效率（W/A）；$I<I_{th}$ 时只有微弱的自发辐射，不能套用此式。', en: '$\\eta$ is the slope efficiency (W/A); for $I<I_{th}$ there is only weak spontaneous emission and this formula does not apply.', ja: '$\\eta$ はスロープ効率（W/A）。$I<I_{th}$ では弱い自然放出だけなのでこの式は使えません。', ko: '$\\eta$는 기울기 효율(W/A)이며 $I<I_{th}$에서는 약한 자발 방출만 있어 이 식을 적용할 수 없습니다.' } },
    { title: { zh: '光子能量与波长', en: 'Photon energy and wavelength', ja: '光子エネルギーと波長', ko: '광자 에너지와 파장' }, tex: String.raw`E=h\nu=\frac{hc}{\lambda}\approx\frac{1.24}{\lambda(\mu\mathrm{m})}\ \mathrm{eV}`, note: { zh: '波长由半导体材料带隙决定：红光约 1.9 eV，光纤通信 1310/1550 nm 对应 InGaAsP 等材料。', en: 'Wavelength is set by the semiconductor bandgap: red ≈1.9 eV; 1310/1550 nm fiber communication uses materials such as InGaAsP.', ja: '波長は半導体のバンドギャップで決まります。赤色は約 1.9 eV、光ファイバ通信の 1310/1550 nm は InGaAsP などを使います。', ko: '파장은 반도체 밴드갭이 정합니다. 빨강은 약 1.9 eV, 광섬유 통신 1310/1550 nm는 InGaAsP 같은 재료를 씁니다.' } },
    { title: { zh: '激光的相干性', en: 'Coherence of laser light', ja: 'レーザー光のコヒーレンス', ko: '레이저 빛의 간섭성' }, tex: String.raw`\Delta\nu_{\text{laser}}\ll\Delta\nu_{\text{LED}}`, note: { zh: '受激辐射使光谱极窄、方向集中，因此可用于光纤通信、干涉测量和 LiDAR。', en: 'Stimulated emission makes the spectrum very narrow and the beam directional, enabling fiber communications, interferometry and LiDAR.', ja: '誘導放出によりスペクトルが非常に狭くビームも指向性を持つため、光通信・干渉計測・LiDAR に使えます。', ko: '유도 방출은 스펙트럼을 매우 좁고 빔을 지향성 있게 만들어 광통신, 간섭 측정, LiDAR에 쓸 수 있습니다.' } },
  ],
  applications: [
    { title: { zh: '光纤通信与光模块', en: 'Fiber-optic communication and optical transceivers', ja: '光ファイバ通信と光トランシーバ', ko: '광섬유 통신과 광 트랜시버' }, text: { zh: '1310/1550 nm 激光二极管把高速电信号变成光脉冲送入光纤，单模光纤中可传输数十公里；光模块内用监测光电二极管 + APC 保持光功率稳定。', en: '1310/1550 nm laser diodes convert high-speed electrical signals into optical pulses for single-mode fiber links spanning tens of kilometers; a monitor photodiode and APC loop inside the module keep power stable.', ja: '1310/1550 nm のレーザーダイオードが高速電気信号を光パルスに変え、単一モードファイバで数十 km 伝送します。モジュール内の監視フォトダイオードと APC が光出力を安定させます。', ko: '1310/1550 nm 레이저 다이오드가 고속 전기 신호를 광 펄스로 바꿔 단일 모드 광섬유로 수십 km 전송합니다. 모듈 안의 모니터 포토다이오드와 APC가 광 출력을 안정시킵니다.' } },
    { title: { zh: '测距、LiDAR 与条码扫描', en: 'Ranging, LiDAR and barcode scanning', ja: '測距・LiDAR・バーコードスキャン', ko: '거리 측정, LiDAR, 바코드 스캔' }, text: { zh: '利用激光方向性好的特点，把光束准直后发射并接收反射光，通过飞行时间或三角法测距；条码枪和激光雷达都依赖这一点。', en: 'The directional beam is collimated and sent out; time-of-flight or triangulation of the returned light yields distance — the basis of barcode scanners and LiDAR.', ja: '指向性の良いビームをコリメートして照射し、戻ってくる光の飛行時間や三角測量から距離を求めます。バーコードスキャナや LiDAR の基本原理です。', ko: '지향성이 좋은 빔을 평행하게 만들어 쏘고 돌아오는 빛의 비행 시간이나 삼각 측량으로 거리를 구합니다. 바코드 스캐너와 LiDAR의 기본 원리입니다.' } },
    { title: { zh: '光盘读写与激光打印', en: 'Optical disc pickup and laser printing', ja: '光ディスクの読み書きとレーザープリンタ', ko: '광디스크 읽기/쓰기와 레이저 프린터' }, text: { zh: 'CD/DVD/蓝光驱动器用激光二极管聚焦成微米光斑读取或写入坑点；激光打印机用激光在感光鼓上扫描出静电潜像。', en: 'CD/DVD/Blu-ray drives focus a laser diode to a micron spot to read or write pits; laser printers scan a laser across a photosensitive drum to write an electrostatic image.', ja: 'CD/DVD/Blu-ray ドライブはレーザーダイオードを微小スポットに絞ってピットを読み書きし、レーザープリンタは感光体ドラム上に静電潜像を描きます。', ko: 'CD/DVD/블루레이 드라이브는 레이저 다이오드를 마이크론 크기로 모아 피트를 읽고 쓰며, 레이저 프린터는 감광 드럼에 정전 잠상을 그립니다.' } },
  ],
  pitfalls: [
    { title: { zh: '像 LED 一样串个电阻就用', en: 'Driving it through a resistor like an LED', ja: 'LED のように抵抗を直列に入れるだけで使う', ko: 'LED처럼 저항만 직렬로 달아 사용' }, text: { zh: '激光二极管阈值陡、结面积小，电源浪涌或电流失控会瞬间造成腔面损伤（COD）。必须用恒流源/专用驱动、软启动并加 ESD 与反压保护。', en: 'An LD has a sharp threshold and a tiny junction; supply surges or current runaway can instantly cause facet damage (COD). Use a constant-current or dedicated driver with soft-start, ESD and reverse-voltage protection.', ja: 'レーザーダイオードはしきい値が急峻で接合面積も小さいため、電源サージや電流暴走で瞬時に端面損傷（COD）を起こします。定電流源や専用ドライバ、ソフトスタート、ESD・逆電圧保護が必須です。', ko: '레이저 다이오드는 문턱이 급격하고 접합이 작아 전원 서지나 전류 폭주로 순식간에 단면 손상(COD)이 생깁니다. 정전류원이나 전용 드라이버, 소프트 스타트, ESD와 역전압 보호가 필수입니다.' } },
    { title: { zh: '忽略温度对阈值和效率的影响', en: 'Ignoring temperature drift of threshold and efficiency', ja: '温度によるしきい値と効率の変化を無視する', ko: '온도에 따른 문턱값과 효율 변화를 무시' }, text: { zh: '温度升高会使阈值电流上升、斜率效率下降，同一驱动电流下光功率明显降低；高精度应用要用 APC 闭环或温度补偿。', en: 'Rising temperature raises the threshold and lowers slope efficiency, so optical power drops at the same drive current; precision designs use APC feedback or temperature compensation.', ja: '温度が上がるとしきい値電流が増えスロープ効率が下がるため、同じ駆動電流でも光出力が低下します。高精度用途では APC 帰還や温度補償を使います。', ko: '온도가 오르면 문턱 전류가 높아지고 기울기 효율이 낮아져 같은 구동 전류에서 광 출력이 떨어집니다. 정밀 응용에는 APC 궤환이나 온도 보상이 필요합니다.' } },
    { title: { zh: '把激光当普通 LED 用，或忽视激光安全', en: 'Treating it as a plain LED or ignoring laser safety', ja: '普通の LED のように扱う／レーザー安全を軽視する', ko: '일반 LED처럼 다루거나 레이저 안전을 무시' }, text: { zh: '激光是相干、准直的高亮度光束，即使毫瓦级也可能造成视网膜永久损伤；测试时必须避免直视，并使用合适的护目镜和遮光措施。', en: 'Laser light is coherent, collimated and intense; even milliwatt beams can permanently damage the retina. Never look into the beam while testing — use appropriate goggles and beam blocks.', ja: 'レーザー光はコヒーレントで指向性が高く高輝度です。数 mW でも網膜に永久損傷を与えることがあります。調整中は絶対にビームをのぞかず、適切な保護メガネと遮光を使ってください。', ko: '레이저 빛은 간섭성이 있고 평행하며 밝습니다. 수 mW라도 망막에 영구 손상을 줄 수 있습니다. 테스트 중에는 절대 빔을 들여다보지 말고 적절한 보안경과 차광을 사용하세요.' } },
  ],
  examTips: {
    zh: [
      '激光二极管 = 受激辐射 + 光学谐振腔；必须满足粒子数反转，电流超过阈值 $I_{th}$ 才激射。',
      '$P$–$I$ 曲线拐点即阈值：$I<I_{th}$ 自发辐射光弱；$I>I_{th}$ 时 $P\\approx\\eta(I-I_{th})$。',
      'LD 必须恒流驱动、软启动、防 ESD 和过压；温度变化会改变阈值和斜率效率，常用 APC 稳定光功率。',
    ],
    en: [
      'Laser diode = stimulated emission + optical cavity; population inversion and $I>I_{th}$ are required for lasing.',
      'The knee of the $P$–$I$ curve is the threshold: weak spontaneous emission below $I_{th}$; $P\\approx\\eta(I-I_{th})$ above it.',
      'LDs need constant-current drive, soft-start, ESD and overvoltage protection; temperature drifts threshold and slope efficiency, usually compensated by APC.',
    ],
    ja: [
      'レーザーダイオード＝誘導放出＋光共振器。反転分布が必要で、電流がしきい値 $I_{th}$ を超えて初めて発振する。',
      '$P$–$I$ 曲線の折れ点がしきい値。$I<I_{th}$ は弱い自然放出、$I>I_{th}$ では $P\\approx\\eta(I-I_{th})$。',
      'LD は定電流駆動・ソフトスタート・ESD／過電圧保護が必須。温度でしきい値とスロープ効率が変わるため APC で光出力を安定化。',
    ],
    ko: [
      '레이저 다이오드 = 유도 방출 + 광 공진기. 입자수 반전이 필요하며 전류가 문턱값 $I_{th}$를 넘어야 발진합니다.',
      '$P$–$I$ 곡선의 꺾임점이 문턱값입니다. $I<I_{th}$에서는 약한 자발 방출, $I>I_{th}$에서는 $P\\approx\\eta(I-I_{th})$입니다.',
      'LD는 정전류 구동, 소프트 스타트, ESD/과전압 보호가 필수이며 온도에 따라 문턱값과 기울기 효율이 변해 APC로 광 출력을 안정화합니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '激光二极管与普通 LED 发光的本质区别是什么？', en: 'What is the essential difference between light emission in a laser diode and an ordinary LED?', ja: 'レーザーダイオードと普通の LED の発光の本質的な違いは？', ko: '레이저 다이오드와 일반 LED 발광의 본질적 차이는?' },
      options: { zh: ['激光二极管靠自发辐射，LED 靠受激辐射', '激光二极管靠受激辐射输出相干光，LED 靠自发辐射输出非相干光', '激光二极管不需要 PN 结', 'LED 的阈值电流比激光二极管高得多'], en: ['Laser diodes use spontaneous emission while LEDs use stimulated emission', 'Laser diodes emit coherent light by stimulated emission; LEDs emit incoherent light by spontaneous emission', 'Laser diodes do not need a PN junction', 'An LED has a much higher threshold current than a laser diode'], ja: ['レーザーは自然放出、LED は誘導放出による', 'レーザーは誘導放出でコヒーレント光を出し、LED は自然放出で非コヒーレント光を出す', 'レーザーダイオードに PN 接合は不要', 'LED のしきい値電流はレーザーよりずっと高い'], ko: ['레이저는 자발 방출, LED는 유도 방출을 이용한다', '레이저는 유도 방출로 간섭성 빛을 내고 LED는 자발 방출로 비간섭성 빛을 낸다', '레이저 다이오드에는 PN 접합이 필요 없다', 'LED의 문턱 전류가 레이저 다이오드보다 훨씬 높다'] },
      answer: 1,
      explain: { zh: '两者都是 PN 结发光器件，但激光二极管在粒子数反转条件下以受激辐射为主，输出相干光；普通 LED 是自发辐射，光的方向和相位随机。', en: 'Both are light-emitting PN junctions, but a laser diode operates with population inversion and mainly stimulated emission, producing coherent light; an LED emits spontaneously with random direction and phase.', ja: 'どちらも PN 接合の発光素子ですが、レーザーダイオードは反転分布の下で誘導放出が支配的になりコヒーレント光を出します。普通の LED は自然放出で、光の方向と位相はばらばらです。', ko: '둘 다 PN 접합 발광 소자이지만 레이저 다이오드는 입자수 반전 아래에서 유도 방출이 지배해 간섭성 빛을 냅니다. 일반 LED는 자발 방출로 빛의 방향과 위상이 무작위입니다.' },
    },
    {
      question: { zh: '某激光二极管 $I_{th}=35$ mA、斜率效率 $\\eta=0.6$ W/A，驱动电流 60 mA 时输出光功率约为？', en: 'A laser diode has $I_{th}=35$ mA and slope efficiency $\\eta=0.6$ W/A. At a drive current of 60 mA, its optical output is about:', ja: 'レーザーダイオードの $I_{th}=35$ mA、スロープ効率 $\\eta=0.6$ W/A のとき、駆動電流 60 mA での光出力はおよそ？', ko: '레이저 다이오드의 $I_{th}=35$ mA, 기울기 효율 $\\eta=0.6$ W/A일 때 구동 전류 60 mA에서 광 출력은 약 얼마일까요?' },
      options: { zh: ['15 mW', '36 mW', '60 mW', '几乎为 0'], en: ['15 mW', '36 mW', '60 mW', 'Nearly zero'], ja: ['15 mW', '36 mW', '60 mW', 'ほぼ 0'], ko: ['15 mW', '36 mW', '60 mW', '거의 0'] },
      answer: 0,
      explain: { zh: '$I>I_{th}$，用线性区公式：$P\\approx\\eta(I-I_{th})=(0.6\\ \\mathrm{W/A})\\times(60-35)\\ \\mathrm{mA}=15$ mW。不要直接用 $\\eta I$（那会得到 36 mW）。', en: 'Since $I>I_{th}$, use the linear-region formula: $P\\approx\\eta(I-I_{th})=(0.6\\ \\mathrm{W/A})\\times(60-35)\\ \\mathrm{mA}=15$ mW. Using $\\eta I$ directly would wrongly give 36 mW.', ja: '$I>I_{th}$ なので線形領域の式を使います。$P\\approx\\eta(I-I_{th})=(0.6\\ \\mathrm{W/A})\\times(60-35)\\ \\mathrm{mA}=15$ mW。$\\eta I$ をそのまま使うと 36 mW になるので誤りです。', ko: '$I>I_{th}$이므로 선형 영역 식을 씁니다. $P\\approx\\eta(I-I_{th})=(0.6\\ \\mathrm{W/A})\\times(60-35)\\ \\mathrm{mA}=15$ mW입니다. $\\eta I$를 그대로 쓰면 36 mW가 되어 틀립니다.' },
    },
    {
      question: { zh: '为什么实际激光二极管模块常用 APC（自动功率控制）电路？', en: 'Why do practical laser-diode modules use an APC (automatic power control) loop?', ja: '実用的なレーザーダイオードモジュールで APC（自動出力制御）がよく使われるのはなぜ？', ko: '실용 레이저 다이오드 모듈에 APC(자동 출력 제어) 회로를 흔히 쓰는 이유는?' },
      options: { zh: ['为了降低激光波长', '因为阈值电流和斜率效率随温度变化，需要反馈调节电流来稳定光功率', '为了让激光变成非相干光', '因为激光二极管不需要限流'], en: ['To shorten the laser wavelength', 'Because threshold current and slope efficiency drift with temperature, so current must be adjusted by feedback to stabilize optical power', 'To make the laser incoherent', 'Because laser diodes need no current limiting'], ja: ['レーザー波長を短くするため', 'しきい値電流とスロープ効率が温度で変化するため、帰還で電流を調整して光出力を安定させる必要があるから', 'レーザーを非コヒーレント光にするため', 'レーザーダイオードに電流制限が不要だから'], ko: ['레이저 파장을 짧게 하려고', '문턱 전류와 기울기 효율이 온도에 따라 변하므로 궤환으로 전류를 조절해 광 출력을 안정시켜야 하기 때문', '레이저를 비간섭성 빛으로 만들려고', '레이저 다이오드에는 전류 제한이 필요 없기 때문'] },
      answer: 1,
      explain: { zh: '温度升高时阈值电流增大、斜率效率下降，同样电流下光功率会减小。APC 用监测光电二极管检测背向光，反馈控制驱动电流，使平均光功率保持恒定。', en: 'As temperature rises, threshold current increases and slope efficiency falls, so optical power drops at the same current. APC senses the rear-facet light with a monitor photodiode and feeds back to the drive current to keep average optical power constant.', ja: '温度が上がるとしきい値電流が増えスロープ効率が下がるため、同じ電流でも光出力は減ります。APC は監視フォトダイオードで背面光を検出し、駆動電流へ帰還して平均光出力を一定に保ちます。', ko: '온도가 오르면 문턱 전류가 커지고 기울기 효율이 낮아져 같은 전류에서 광 출력이 줄어듭니다. APC는 모니터 포토다이오드로 뒷면 빛을 감지해 구동 전류에 궤환하여 평균 광 출력을 일정하게 유지합니다.' },
    },
  ],
  related: ['led', 'photodiode', 'diode', 'solar-cell'],
  lab: { engine: 'special-diode', config: { kind: 'laser' } },
  model3d: { kind: 'led', label: 'Laser 650 nm', pins: 2, bodyColor: '#b91c1c', accent: '#ffd166' },
  sources: ['模拟电子技术 · 第三章 3.5.4 光电器件（激光二极管）'],
};

export default doc;
