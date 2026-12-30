import type { ComponentDoc } from '../../types';

const inductor: ComponentDoc = {
  id: 'inductor',
  course: 'analog',
  category: 'passive',
  chapter: 'analog-1',
  order: 3,
  level: 'beginner',
  name: { zh: '电感器', en: 'Inductor', ja: 'インダクタ（コイル）', ko: '인덕터(코일)' },
  alias: { zh: '电感 / L / 线圈 / 扼流圈', en: 'L / Coil / Choke', ja: 'L / コイル / チョークコイル', ko: 'L / 코일 / 초크' },
  symbol: 'inductor',
  tagline: {
    zh: '电路里的“惯性地轮”：电流想变它偏不让，通电时把能量存进磁场，断电时又把能量“顶”出来。',
    en: 'The flywheel of every circuit: it resists any change in current, stores energy in a magnetic field while current flows, and pushes that energy back when current tries to stop.',
    ja: '回路の「はずみ車」。電流の変化を嫌い、流れている間は磁界にエネルギーを蓄え、止まろうとするとそれを押し返します。',
    ko: '회로의 ‘관성 바퀴’. 전류가 변하려는 것을 막고, 흐르는 동안 자기장에 에너지를 저장했다가 멈추려 할 때 다시 밀어냅니다.',
  },
  analogy: {
    zh: '把电流想成水管里水流的速度，电感就是装在水管里的一只沉重飞轮。你想让水流突然加速，飞轮很重，得花时间才转得快；你想让水流突然停止，飞轮的惯性又会顶着水继续往前冲，甚至把管子震得“水锤”作响。水流稳定时，飞轮只是跟着匀速转，并不额外挡水——这就是电感对直流相当于短路、对变化电流才“反抗”的原因。',
    en: 'Think of current as the speed of water in a pipe and an inductor as a heavy flywheel built into that pipe. Try to speed the water up suddenly and the heavy wheel takes time to spin up; try to stop it suddenly and the wheel’s inertia keeps pushing the water forward, hammering the pipe like water hammer. Once the flow is steady, the wheel simply spins along without blocking it — which is why an inductor is a short circuit to DC and only pushes back against changing current.',
    ja: '電流を配管の中の水の流れの速さ、インダクタを配管に組み込まれた重いはずみ車だと考えてください。水を急に加速しようとしても、重いはずみ車はなかなか回りません。急に止めようとすると、はずみ車の慣性が水を押し続け、配管を水撃のように叩きます。流れが一定になれば、はずみ車は邪魔をせず一緒に回るだけです。だからインダクタは直流には短絡と同じで、変化する電流にだけ逆らいます。',
    ko: '전류를 물관 속 물의 흐름 속도, 인덕터를 그 물관에 달린 무거운 플라이휠이라고 생각해 보세요. 물을 갑자기 빠르게 하려 해도 무거운 바퀴는 빨리 돌기까지 시간이 걸립니다. 갑자기 멈추려 하면 바퀴의 관성이 물을 계속 밀어내어 관을 수격처럼 울립니다. 흐름이 일정해지면 바퀴는 방해하지 않고 같이 돌 뿐입니다. 그래서 인덕터는 직류에는 단락과 같고, 변하는 전류에만 저항합니다.',
  },
  overview: {
    zh: '电感器是用符号 L 表示的两端元件，通常由导线绕成线圈（有时带铁芯或铁氧体磁芯），单位是亨利（H）。电流流过线圈时在周围建立磁场，把电能以磁场能的形式储存起来；当电流变化时，变化的磁通会感应出阻碍这种变化的电压，因此 $v=L\\,\\mathrm{d}i/\\mathrm{d}t$，电流不能突变。直流稳态下电感电压为零，相当于短路（实际线圈仍有直流电阻 DCR）；交流下感抗 $X_L=2\\pi fL$ 随频率升高而增大，所以电感“通直阻交”，常用于滤波、扼流、开关电源储能、继电器线圈、谐振与调谐。实际电感有绕组电阻、寄生电容和磁芯饱和限制：电流过大时磁芯饱和、电感量骤降，断电瞬间的高反电动势还可能击穿驱动管，所以感性负载常并联续流二极管。',
    en: 'An inductor is a two-terminal component, written L and measured in henries (H), usually a coil of wire, sometimes wound on an iron or ferrite core. Current through the coil creates a magnetic field that stores energy; when the current changes, the changing flux induces a voltage that opposes the change, so $v=L\\,\\mathrm{d}i/\\mathrm{d}t$ and the current cannot jump. In DC steady state the voltage is zero and an ideal inductor is a short circuit (a real coil still has DC resistance, DCR); in AC its reactance $X_L=2\\pi fL$ rises with frequency, so it passes DC and blocks high frequencies. Inductors filter and choke, store energy in switching converters, form relay coils, and tune resonant circuits. Real parts have winding resistance, parasitic capacitance and core saturation: too much current collapses the inductance, and the large back-EMF at turn-off can destroy a driver transistor unless a flyback diode is added across the coil.',
    ja: 'インダクタは L で表す 2 端子素子で、単位はヘンリー（H）です。導線をコイル状に巻いたものが多く、鉄心やフェライトコアを使うこともあります。電流が流れると周囲に磁界ができ、エネルギーが磁界として蓄えられます。電流が変化すると磁束の変化がそれを妨げる向きの電圧を誘導するため、$v=L\\,\\mathrm{d}i/\\mathrm{d}t$ となり、電流は急変できません。直流定常では電圧がゼロで理想インダクタは短絡です（実物には直流抵抗 DCR があります）。交流ではリアクタンス $X_L=2\\pi fL$ が周波数とともに増えるので、直流を通し高周波を遮ります。フィルタやチョーク、スイッチング電源のエネルギー蓄積、リレーコイル、共振・同調回路に使われます。実物には巻線抵抗、寄生容量、磁心の飽和があり、電流が大きすぎるとインダクタンスが急減し、遮断時の大きな逆起電力はドライバを壊すことがあるため、コイルには還流ダイオードを並列に入れます。',
    ko: '인덕터는 기호 L로 나타내는 2단자 부품이며 단위는 헨리(H)입니다. 보통 도선을 코일 모양으로 감은 것이고, 철심이나 페라이트 코어를 쓰기도 합니다. 전류가 흐르면 주위에 자기장이 생겨 에너지가 자기장 에너지로 저장됩니다. 전류가 변하면 변하는 자속이 그 변화를 방해하는 전압을 유도하므로 $v=L\\,\\mathrm{d}i/\\mathrm{d}t$가 되고 전류는 갑자기 변할 수 없습니다. 직류 정상 상태에서는 전압이 0이어서 이상적인 인덕터는 단락입니다(실제 코일에는 직류 저항 DCR이 있음). 교류에서는 리액턴스 $X_L=2\\pi fL$이 주파수와 함께 커지므로 직류를 통과시키고 고주파를 막습니다. 필터와 초크, 스위칭 전원의 에너지 저장, 릴레이 코일, 공진·동조 회로에 쓰입니다. 실제 부품에는 권선 저항, 기생 커패시턴스, 자성체 포화가 있어 전류가 너무 크면 인덕턴스가 급감하고, 차단 순간의 큰 역기전력은 구동 트랜지스터를 망가뜨릴 수 있어 코일 양단에 플라이백 다이오드를 병렬로 답니다.',
  },
  principle: [
    {
      title: { zh: '① 电流生磁、磁变生压：电感量的由来', en: '① Current makes flux, changing flux makes voltage: where inductance comes from', ja: '① 電流が磁界を作り、磁界の変化が電圧を生む：インダクタンスの由来', ko: '① 전류가 자속을 만들고 자속 변화가 전압을 만든다: 인덕턴스의 유래' },
      text: {
        zh: '导线绕成 $N$ 匝线圈，电流 $i$ 流过时会在周围激发磁场，磁通 $\\Phi$ 穿过每一匝。电感定义为磁链与电流之比 $L=N\\Phi/i$，单位亨利（$1\\ \\text{H}=1\\ \\text{Wb/A}=1\\ \\text{V·s/A}$）。电感量大致随匝数平方增长：$L\\approx\\mu N^2A/l$（$\\mu=\\mu_0\\mu_r$ 为磁导率，$A$ 为截面积，$l$ 为磁路长度）。空心线圈的 $\\mu_r\\approx1$，电感量小但不会饱和；插入铁氧体或硅钢片磁芯后 $\\mu_r$ 可达数百到数千，同样匝数下电感量大增，但磁芯存在饱和磁感应强度 $B_{sat}$，电流过大时电感量会骤降。',
        en: 'Wind a wire into a coil of $N$ turns. Current $i$ excites a magnetic field, and flux $\\Phi$ passes through each turn. Inductance is defined as flux linkage per amp, $L=N\\Phi/i$, measured in henries ($1\\ \\text{H}=1\\ \\text{Wb/A}=1\\ \\text{V·s/A}$). Inductance grows roughly with the square of turns: $L\\approx\\mu N^2A/l$, where $\\mu=\\mu_0\\mu_r$ is permeability, $A$ the cross-sectional area and $l$ the magnetic path length. An air-core coil has $\\mu_r\\approx1$: small inductance, but it never saturates. Adding a ferrite or laminated-steel core raises $\\mu_r$ to hundreds or thousands, multiplying inductance for the same turns, but the core has a saturation limit $B_{sat}$; beyond it the inductance collapses.',
        ja: '導線を $N$ 回巻いたコイルに電流 $i$ を流すと磁界ができ、磁束 $\\Phi$ が各巻線を貫きます。インダクタンスは鎖交磁束と電流の比 $L=N\\Phi/i$ で定義し、単位はヘンリー（$1\\ \\text{H}=1\\ \\text{Wb/A}=1\\ \\text{V·s/A}$）です。インダクタンスは巻数の 2 乗におよそ比例します：$L\\approx\\mu N^2A/l$（$\\mu=\\mu_0\\mu_r$ は透磁率、$A$ は断面積、$l$ は磁路長）。空芯コイルは $\\mu_r\\approx1$ でインダクタンスは小さいものの飽和しません。フェライトやケイ素鋼板の磁心を入れると $\\mu_r$ が数百〜数千になり、同じ巻数でもインダクタンスが大きく増えますが、磁心には飽和磁束密度 $B_{sat}$ があり、電流が大きすぎるとインダクタンスが急落します。',
        ko: '도선을 $N$번 감은 코일에 전류 $i$가 흐르면 자기장이 생기고 자속 $\\Phi$가 각 권선을 지납니다. 인덕턴스는 쇄교 자속과 전류의 비 $L=N\\Phi/i$로 정의하며 단위는 헨리($1\\ \\text{H}=1\\ \\text{Wb/A}=1\\ \\text{V·s/A}$)입니다. 인덕턴스는 대략 권수 제곱에 비례합니다: $L\\approx\\mu N^2A/l$($\\mu=\\mu_0\\mu_r$는 투자율, $A$는 단면적, $l$은 자로 길이). 공심 코일은 $\\mu_r\\approx1$이라 인덕턴스가 작지만 포화되지 않습니다. 페라이트나 규소강판 철심을 넣으면 $\\mu_r$이 수백~수천이 되어 같은 권수로도 인덕턴스가 크게 늘지만, 자성체에는 포화 자속 밀도 $B_{sat}$가 있어 전류가 너무 크면 인덕턴스가 급락합니다.',
      },
    },
    {
      title: { zh: '② 伏安关系：电流不能突变', en: '② The V–I relation: current cannot jump', ja: '② 電圧電流関係：電流は急変できない', ko: '② 전압-전류 관계: 전류는 갑자기 변하지 않는다' },
      text: {
        zh: '根据法拉第电磁感应定律与楞次定律，线圈两端的感应电压与电流的变化率成正比：$v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t$（$v_L$ 与 $i_L$ 取关联参考方向时为正）。把它积分得 $i_L(t)=i_L(0)+\\frac{1}{L}\\int_0^t v_L\\,\\mathrm{d}\\tau$。与电容对偶：电容电压不能突变，电感电流不能突变，换路瞬间 $i_L(0^+)=i_L(0^-)$；有限电压只能让电流按有限斜率变化，若强行断开电流，$\\mathrm{d}i/\\mathrm{d}t\\to-\\infty$ 会产生极高的反电动势。直流稳态时 $\\mathrm{d}i/\\mathrm{d}t=0$，理想电感电压为零、相当于短路；实际电感还有绕组直流电阻 DCR，稳态时它表现为一个电阻。',
        en: 'By Faraday’s law and Lenz’s law, the induced voltage across a coil is proportional to the rate of change of current: $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t$ (positive with associated reference directions). Integrating gives $i_L(t)=i_L(0)+\\frac{1}{L}\\int_0^t v_L\\,\\mathrm{d}\\tau$. It is the dual of the capacitor: capacitor voltage cannot jump, inductor current cannot jump, so $i_L(0^+)=i_L(0^-)$ at a switching instant. A finite voltage can only change current at a finite slope; forcing the current to zero instantly ($\\mathrm{d}i/\\mathrm{d}t\\to-\\infty$) produces an enormous back-EMF. In DC steady state $\\mathrm{d}i/\\mathrm{d}t=0$, so an ideal inductor has zero voltage and acts as a short; a real coil also shows its winding resistance DCR.',
        ja: 'ファラデーの電磁誘導の法則とレンツの法則により、コイル端子の誘導電圧は電流の変化率に比例します：$v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t$（電圧と電流を関連基準方向にとると正）。積分すると $i_L(t)=i_L(0)+\\frac{1}{L}\\int_0^t v_L\\,\\mathrm{d}\\tau$ です。コンデンサと双対の関係で、コンデンサ電圧が急変できないのに対し、インダクタ電流は急変できず、切り替え瞬間に $i_L(0^+)=i_L(0^-)$ が成り立ちます。有限の電圧では電流は有限の傾きでしか変えられず、無理に瞬時にゼロにすると（$\\mathrm{d}i/\\mathrm{d}t\\to-\\infty$）非常に大きな逆起電力が生じます。直流定常では $\\mathrm{d}i/\\mathrm{d}t=0$ なので理想インダクタの電圧はゼロで短絡と同じです。実物のコイルは巻線の直流抵抗 DCR も持ちます。',
        ko: '패러데이 전자기 유도 법칙과 렌츠의 법칙에 따라 코일 양단의 유도 전압은 전류 변화율에 비례합니다: $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t$(전압과 전류를 연관 기준 방향으로 잡으면 양수). 적분하면 $i_L(t)=i_L(0)+\\frac{1}{L}\\int_0^t v_L\\,\\mathrm{d}\\tau$입니다. 커패시터와 쌍대 관계로, 커패시터 전압이 갑자기 변하지 못하는 것과 달리 인덕터 전류는 갑자기 변하지 못하며 스위칭 순간 $i_L(0^+)=i_L(0^-)$가 성립합니다. 유한한 전압으로는 전류가 유한한 기울기로만 변하고, 억지로 순간에 0으로 만들면($\\mathrm{d}i/\\mathrm{d}t\\to-\\infty$) 매우 큰 역기전력이 생깁니다. 직류 정상 상태에서 $\\mathrm{d}i/\\mathrm{d}t=0$이므로 이상적인 인덕터 전압은 0이고 단락과 같습니다. 실제 코일에는 권선 직류 저항 DCR도 있습니다.',
      },
    },
    {
      title: { zh: '③ 反电动势、续流二极管与 RL 时间常数', en: '③ Back-EMF, the flyback diode and the RL time constant', ja: '③ 逆起電力・還流ダイオード・RL 時定数', ko: '③ 역기전력, 플라이백 다이오드, RL 시정수' },
      text: {
        zh: '电感最“危险”的时刻是断电瞬间：电流突然减小，$\\mathrm{d}i/\\mathrm{d}t$ 很大且为负，电感产生反向高电压试图维持原电流，这就是反电动势（电感反冲）。例如继电器线圈 $L=100\\ \\text{mH}$、稳态电流 50 mA，若在 1 µs 内硬切断，感应电压约 $0.1\\times0.05/10^{-6}=5000\\ \\text{V}$，足以击穿晶体管并拉弧。解决办法是在线圈两端反向并联续流二极管：正常时二极管反偏截止，关断时它为电感电流提供回路，把线圈电压钳位在约一个二极管压降，电流按 $i(t)=I_0e^{-t/\\tau}$ 衰减，$\\tau=L/R$（$R$ 为线圈电阻）。若给线圈串电阻 $R$ 接 $V_S$，电流按 $i(t)=\\frac{V_S}{R}(1-e^{-t/\\tau})$ 上升，$1\\tau$ 到 63.2%，$5\\tau$ 约 99.3%。',
        en: 'An inductor is most dangerous at turn-off: the current falls abruptly, $\\mathrm{d}i/\\mathrm{d}t$ is large and negative, and the coil generates a high reverse voltage trying to keep the current flowing — the back-EMF or inductive kick. Take a relay coil of $L=100\\ \\text{mH}$ carrying 50 mA. If it is forced to zero in 1 µs, the induced voltage is about $0.1\\times0.05/10^{-6}=5000\\ \\text{V}$, enough to break down a transistor and strike an arc. The cure is a flyback diode connected in reverse across the coil: it is reverse-biased normally, but at turn-off it gives the coil current a path and clamps the coil voltage to roughly one diode drop, so the current decays as $i(t)=I_0e^{-t/\\tau}$ with $\\tau=L/R$ ($R$ is the coil resistance). When a coil of resistance $R$ is switched onto $V_S$, current rises as $i(t)=\\frac{V_S}{R}(1-e^{-t/\\tau})$: 63.2% at $1\\tau$, 99.3% at $5\\tau$.',
        ja: 'インダクタが最も危険なのは遮断の瞬間です。電流が急に減ると $\\mathrm{d}i/\\mathrm{d}t$ が大きな負の値になり、コイルは流れを保とうとして高い逆方向電圧を生みます。これが逆起電力（インダクティブキック）です。例えば $L=100\\ \\text{mH}$ のリレーコイルに 50 mA が流れているとき、1 µs で無理に切ると誘導電圧は約 $0.1\\times0.05/10^{-6}=5000\\ \\text{V}$ に達し、トランジスタを絶縁破壊してアークを飛ばすのに十分です。対策はコイルに逆並列に還流ダイオードを入れることです。通常は逆バイアスでオフですが、遮断時には電流の逃げ道を作り、コイル電圧をダイオード 1 個分程度に抑えます。電流は $i(t)=I_0e^{-t/\\tau}$、$\\tau=L/R$（$R$ はコイル抵抗）で減衰します。抵抗 $R$ のコイルを $V_S$ につないだときは $i(t)=\\frac{V_S}{R}(1-e^{-t/\\tau})$ で増え、$1\\tau$ で 63.2%、$5\\tau$ で約 99.3% になります。',
        ko: '인덕터가 가장 위험한 순간은 차단 순간입니다. 전류가 갑자기 줄면 $\\mathrm{d}i/\\mathrm{d}t$가 큰 음수가 되고, 코일은 전류를 유지하려고 높은 역방향 전압을 만듭니다. 이것이 역기전력(인덕티브 킥)입니다. 예를 들어 $L=100\\ \\text{mH}$ 릴레이 코일에 50 mA가 흐를 때 1 µs 만에 억지로 끊으면 유도 전압은 약 $0.1\\times0.05/10^{-6}=5000\\ \\text{V}$에 달해 트랜지스터를 절연 파괴하고 아크를 일으키기에 충분합니다. 해결책은 코일에 역병렬로 플라이백 다이오드를 다는 것입니다. 평소에는 역바이어스로 꺼져 있지만 차단 시 전류의 통로를 만들어 코일 전압을 다이오드 한 개 전압 강하 정도로 묶어 주며, 전류는 $i(t)=I_0e^{-t/\\tau}$, $\\tau=L/R$($R$은 코일 저항)로 감소합니다. 저항 $R$인 코일을 $V_S$에 연결하면 전류는 $i(t)=\\frac{V_S}{R}(1-e^{-t/\\tau})$로 상승해 $1\\tau$에서 63.2%, $5\\tau$에서 약 99.3%가 됩니다.',
      },
    },
    {
      title: { zh: '④ 储能与磁场能量', en: '④ Stored energy in the magnetic field', ja: '④ 磁界に蓄えられるエネルギー', ko: '④ 자기장에 저장되는 에너지' },
      text: {
        zh: '电感从零电流升到 $I$ 的过程中，电源克服感应电压做功，把能量储存在磁场中：$W=\\int_0^I Li\\,\\mathrm{d}i=\\frac12LI^2$。与电容的 $\\frac12CV^2$ 完全对偶：能量与电流的平方成正比，所以大电流电感储能很可观。例如 $10\\ \\text{mH}$ 通过 100 mA 时储能 $\\frac12\\times0.01\\times(0.1)^2=50\\ \\mu\\text{J}$；而开关电源里 100 µH、5 A 的功率电感储能 $\\frac12\\times100\\ \\mu\\text{H}\\times25=1.25\\ \\text{mJ}$，每秒开关 100 kHz 就能传递一百多瓦功率。理想电感放电时把能量全部还给电路；实际电感有绕组电阻和磁芯损耗，能量一部分变成热。带气隙的磁芯把大部分磁场能量储在气隙中，既降低有效磁导率又推迟饱和，是功率电感的常用做法。',
        en: 'As an inductor’s current rises from zero to $I$, the source works against the induced voltage and stores energy in the magnetic field: $W=\\int_0^I Li\\,\\mathrm{d}i=\\frac12LI^2$. This is the exact dual of $\\frac12CV^2$: energy scales with current squared, so a high-current inductor can hold a lot. A $10\\ \\text{mH}$ inductor at 100 mA stores $\\frac12\\times0.01\\times(0.1)^2=50\\ \\mu\\text{J}$, while a $100\\ \\mu\\text{H}$, 5 A power inductor in a switching supply stores $\\frac12\\times100\\ \\mu\\text{H}\\times25=1.25\\ \\text{mJ}$ and can transfer over a hundred watts when switched at 100 kHz. An ideal inductor returns all of it; a real one loses some to winding and core loss. Gapped cores store most of the magnetic energy in the air gap, lowering effective permeability while postponing saturation — a common trick in power inductors.',
        ja: 'インダクタの電流が 0 から $I$ まで増えるとき、電源は誘導電圧に逆らって仕事をし、エネルギーを磁界に蓄えます：$W=\\int_0^I Li\\,\\mathrm{d}i=\\frac12LI^2$。これは $\\frac12CV^2$ と完全に双対で、エネルギーは電流の 2 乗に比例するため、大電流のインダクタは大きなエネルギーを持てます。$10\\ \\text{mH}$ に 100 mA 流すと $\\frac12\\times0.01\\times(0.1)^2=50\\ \\mu\\text{J}$、スイッチング電源の $100\\ \\mu\\text{H}$・5 A のパワーインダクタでは $\\frac12\\times100\\ \\mu\\text{H}\\times25=1.25\\ \\text{mJ}$ を蓄え、100 kHz で切り替えれば 100 W 以上を伝送できます。理想インダクタは放電時にすべて返しますが、実物は巻線抵抗や磁心損で一部が熱になります。ギャップ付き磁心は磁界エネルギーの大部分を空隙に蓄え、実効透磁率を下げつつ飽和を遅らせるので、パワーインダクタでよく使われます。',
        ko: '인덕터 전류가 0에서 $I$까지 오르는 동안 전원은 유도 전압을 거슬러 일을 하고 에너지를 자기장에 저장합니다: $W=\\int_0^I Li\\,\\mathrm{d}i=\\frac12LI^2$. $\\frac12CV^2$와 완전한 쌍대 관계로, 에너지가 전류의 제곱에 비례하므로 큰 전류의 인덕터는 상당한 에너지를 담습니다. $10\\ \\text{mH}$에 100 mA가 흐르면 $\\frac12\\times0.01\\times(0.1)^2=50\\ \\mu\\text{J}$이고, 스위칭 전원의 $100\\ \\mu\\text{H}$·5 A 파워 인덕터는 $\\frac12\\times100\\ \\mu\\text{H}\\times25=1.25\\ \\text{mJ}$를 저장해 100 kHz로 스위칭하면 100 W 이상을 전달할 수 있습니다. 이상적인 인덕터는 방전 시 모두 돌려주지만 실제 부품은 권선 저항과 자심 손실로 일부가 열이 됩니다. 갭이 있는 자심은 자기장 에너지의 대부분을 공극에 저장해 실효 투자율을 낮추면서 포화를 늦추므로 파워 인덕터에 흔히 쓰입니다.',
      },
    },
    {
      title: { zh: '⑤ 感抗、通直阻交与 RL 滤波', en: '⑤ Reactance, passing DC and blocking AC, RL filtering', ja: '⑤ リアクタンス、直流を通し交流を妨げる性質、RL フィルタ', ko: '⑤ 리액턴스, 직류 통과·교류 억제, RL 필터' },
      text: {
        zh: '正弦稳态下电感的感抗为 $X_L=\\omega L=2\\pi fL$，电压超前电流 90°（电流滞后电压 90°）。频率为零的直流下 $X_L=0$，电感相当于短路（实际还有 DCR）；频率越高感抗越大，高频电流难以通过，所以电感“通直阻交”。例如 $10\\ \\text{mH}$ 在 50 Hz 时 $X_L=2\\pi\\times50\\times0.01\\approx3.14\\ \\Omega$，在 10 kHz 时约 628 Ω，在 1 MHz 时约 62.8 kΩ。把电感与负载电阻串联构成一阶 RL 低通：低频几乎无衰减通过，高频被电感挡住，截止频率 $f_c=\\frac{R}{2\\pi L}$；若把 $R$ 与 $L$ 位置互换（$L$ 并联到地），则成为 RL 高通。无互感时电感串联 $L_s=L_1+L_2$、并联 $\\frac{1}{L_p}=\\frac{1}{L_1}+\\frac{1}{L_2}$，规律与电阻相同。实际电感存在匝间寄生电容，超过自谐振频率后阻抗反而下降、呈容性，因此高频扼流要选小电感或铁氧体磁珠。',
        en: 'In sinusoidal steady state an inductor has reactance $X_L=\\omega L=2\\pi fL$, and its voltage leads its current by 90° (current lags voltage). At DC ($f=0$), $X_L=0$ and an ideal inductor is a short (a real one still has DCR); as frequency rises the reactance grows and blocks high-frequency current, so the inductor passes DC and opposes AC. A $10\\ \\text{mH}$ choke has $X_L=2\\pi\\times50\\times0.01\\approx3.14\\ \\Omega$ at 50 Hz, about 628 Ω at 10 kHz and 62.8 kΩ at 1 MHz. An inductor in series with a load resistor forms a first-order RL low-pass filter: low frequencies pass almost untouched, high frequencies are blocked, and the corner is $f_c=\\frac{R}{2\\pi L}$. Swap $R$ and $L$ (inductor shunted to ground) and it becomes an RL high-pass. With no mutual coupling, series inductances add ($L_s=L_1+L_2$) and parallel ones combine like resistors. Real coils have turn-to-turn parasitic capacitance, so above their self-resonant frequency their impedance falls and turns capacitive — high-frequency chokes therefore use small inductances or ferrite beads.',
        ja: '正弦波定常状態ではインダクタのリアクタンスは $X_L=\\omega L=2\\pi fL$ で、電圧が電流より 90° 進みます（電流が 90° 遅れます）。周波数ゼロの直流では $X_L=0$ で理想インダクタは短絡です（実物には DCR があります）。周波数が上がるほどリアクタンスが増えて高周波電流を通しにくいので、直流を通し交流を妨げます。$10\\ \\text{mH}$ のチョークは 50 Hz で $X_L=2\\pi\\times50\\times0.01\\approx3.14\\ \\Omega$、10 kHz で約 628 Ω、1 MHz で約 62.8 kΩ です。負荷抵抗と直列にすると 1 次 RL ローパスフィルタになり、低域はほぼ素通り、高域は遮られ、遮断周波数は $f_c=\\frac{R}{2\\pi L}$ です。$R$ と $L$ を入れ替えてインダクタを接地側に並列にすると RL ハイパスになります。相互結合がなければ直列は $L_s=L_1+L_2$、並列は抵抗と同じく逆数の和です。実物のコイルには巻線間の寄生容量があり、自己共振周波数を超えるとインピーダンスが下がって容量性になるため、高周波チョークには小さなインダクタンスやフェライトビーズを使います。',
        ko: '정현파 정상 상태에서 인덕터의 리액턴스는 $X_L=\\omega L=2\\pi fL$이고, 전압이 전류보다 90° 앞섭니다(전류가 90° 뒤처짐). 주파수 0인 직류에서 $X_L=0$이라 이상적인 인덕터는 단락입니다(실제 부품에는 DCR이 있음). 주파수가 높을수록 리액턴스가 커져 고주파 전류를 막으므로 직류를 통과시키고 교류를 억제합니다. $10\\ \\text{mH}$ 초크는 50 Hz에서 $X_L=2\\pi\\times50\\times0.01\\approx3.14\\ \\Omega$, 10 kHz에서 약 628 Ω, 1 MHz에서 약 62.8 kΩ입니다. 부하 저항과 직렬로 두면 1차 RL 저역 통과 필터가 되어 저역은 거의 그대로 통과하고 고역은 막히며, 차단 주파수는 $f_c=\\frac{R}{2\\pi L}$입니다. $R$과 $L$을 바꿔 인덕터를 접지 쪽에 병렬로 두면 RL 고역 통과가 됩니다. 상호 결합이 없으면 직렬은 $L_s=L_1+L_2$, 병렬은 저항처럼 역수의 합입니다. 실제 코일에는 권선 간 기생 커패시턴스가 있어 자기 공진 주파수 위에서는 임피던스가 오히려 줄고 용량성으로 바뀌므로, 고주파 초크에는 작은 인덕턴스나 페라이트 비드를 씁니다.',
      },
    },
    {
      title: { zh: '⑥ 结构、磁芯与损耗', en: '⑥ Construction, cores and losses', ja: '⑥ 構造・磁心・損失', ko: '⑥ 구조, 자심, 손실' },
      text: {
        zh: '按磁芯分，常见电感有：空心线圈（电感量小、无饱和、Q 值高，用于射频与高频调谐）；铁氧体磁芯（磁导率高、电阻率大，涡流损耗小，广泛用于开关电源与 EMI 抑制，但超过居里温度会失去磁性）；硅钢片叠片铁芯（工频 50/60 Hz 大功率扼流圈与变压器，叠片切断涡流路径）；环形磁芯（磁路闭合、漏磁和 EMI 小）；以及铁粉芯/合金粉芯（分布式气隙，饱和特性缓和，适合大电流开关电源）。损耗来自三处：绕组铜损 $I^2R$（由 DCR 决定）、磁滞损耗与涡流损耗（随频率和磁通密度增大，高频下显著），以及寄生电容引起的介质损耗。选型除了电感量，还要同时看饱和电流 $I_{sat}$（电感量下降约 10%–30% 时的电流）、温升电流 $I_{rms}$、直流电阻 DCR 与自谐振频率 SRF。',
        en: 'By core type: air-core coils have low inductance, no saturation and high Q, and suit RF and high-frequency tuning; ferrite cores have high permeability and high resistivity, so eddy currents stay small — ideal for switching supplies and EMI suppression, though they lose magnetism above the Curie temperature; laminated silicon-steel cores serve 50/60 Hz high-power chokes and transformers because the laminations interrupt eddy-current paths; toroidal cores close the magnetic path for low leakage and EMI; and powdered-iron or alloy-powder cores offer a distributed air gap with soft saturation for high-current converters. Losses come from three places: copper loss $I^2R$ set by DCR, hysteresis and eddy-current core loss that grows with frequency and flux density, and dielectric loss from parasitic capacitance. Selection means checking not only inductance but also saturation current $I_{sat}$ (where L has fallen about 10–30%), temperature-rise current $I_{rms}$, DC resistance DCR, and self-resonant frequency SRF.',
        ja: '磁心の種類で見ると、空芯コイルはインダクタンスが小さく飽和せず Q も高いので RF や高周波同調に向きます。フェライトコアは透磁率と抵抗率が高く渦電流損が小さいため、スイッチング電源や EMI 対策に広く使われますが、キュリー温度を超えると磁性を失います。ケイ素鋼板の積層鉄心は渦電流の経路を断つので、50/60 Hz の大電力チョークや変圧器に使われます。トロイダルコアは磁路を閉じて漏れ磁束と EMI を減らし、鉄粉芯や合金粉芯は分布ギャップで穏やかな飽和特性を持ち、大電流のスイッチング電源に向きます。損失は 3 つあります。DCR で決まる巻線の銅損 $I^2R$、周波数と磁束密度とともに増えるヒステリシス損と渦電流損、寄生容量による誘電損です。選定ではインダクタンスだけでなく、飽和電流 $I_{sat}$（L が約 10〜30% 下がる電流）、温度上昇電流 $I_{rms}$、直流抵抗 DCR、自己共振周波数 SRF を確認します。',
        ko: '자심 종류로 보면 공심 코일은 인덕턴스가 작고 포화가 없으며 Q가 높아 RF와 고주파 동조에 적합합니다. 페라이트 코어는 투자율과 비저항이 높아 와전류 손실이 작으므로 스위칭 전원과 EMI 억제에 널리 쓰이지만 퀴리 온도 위에서는 자성을 잃습니다. 규소강판 적층 철심은 와전류 경로를 끊어 주어 50/60 Hz 대전력 초크와 변압기에 쓰입니다. 토로이드 코어는 자로를 닫아 누설 자속과 EMI를 줄이고, 철분말 코어·합금 분말 코어는 분포 공극으로 완만한 포화 특성을 가져 대전류 스위칭 전원에 알맞습니다. 손실은 세 곳에서 옵니다. DCR이 정하는 권선 동손 $I^2R$, 주파수와 자속 밀도에 따라 커지는 히스테리시스 손실과 와전류 손실, 기생 커패시턴스에 의한 유전 손실입니다. 선정 시에는 인덕턴스뿐 아니라 포화 전류 $I_{sat}$(L이 약 10~30% 줄어드는 전류), 온도 상승 전류 $I_{rms}$, 직류 저항 DCR, 자기 공진 주파수 SRF를 함께 봅니다.',
      },
    },
  ],
  pins: [
    {
      name: '1',
      role: {
        zh: '引脚 1（电流流入端）：按关联参考方向，电流 $i_L$ 从引脚 1 流入，引脚 1 到引脚 2 的电压为 $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t$；单线圈电感无严格极性，但带同名端标记的元件要留意圆点位置。',
        en: 'Pin 1 (current-entry side): with associated references, current $i_L$ enters pin 1 and the voltage from pin 1 to pin 2 is $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t$. A single coil has no strict polarity, but note the dot when the part carries a polarity or winding-start mark.',
        ja: 'ピン 1（電流の流入側）：関連基準方向では電流 $i_L$ がピン 1 から入り、ピン 1 からピン 2 への電圧が $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t$ です。単一コイルに厳密な極性はありませんが、ドットや巻線始端の印がある部品では位置を確認します。',
        ko: '핀 1(전류 유입 측): 연관 기준 방향에서 전류 $i_L$이 핀 1으로 들어오고, 핀 1에서 핀 2 방향 전압이 $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t$입니다. 단일 코일은 엄격한 극성이 없지만, 점(dot)이나 권선 시작 표시가 있는 부품은 위치를 확인하세요.',
      },
    },
    {
      name: '2',
      role: {
        zh: '引脚 2（电流流出端）：电流从引脚 2 流出；当电流减小时 $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t<0$，引脚 2 的电位被抬高（可能远高于电源电压），这正是断电瞬间产生高压尖峰、需要续流二极管保护的原因。',
        en: 'Pin 2 (current-exit side): current leaves here. When the current falls, $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t<0$, so pin 2 is kicked to a higher potential — possibly far above the supply — which is exactly the turn-off voltage spike that a flyback diode must clamp.',
        ja: 'ピン 2（電流の流出側）：電流が出ていく端子です。電流が減ると $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t<0$ となり、ピン 2 の電位が押し上げられて電源電圧よりはるかに高くなることがあります。これが遮断時の高電圧スパイクで、還流ダイオードで抑える必要があります。',
        ko: '핀 2(전류 유출 측): 전류가 빠져나가는 단자입니다. 전류가 줄면 $v_L=L\\,\\mathrm{d}i_L/\\mathrm{d}t<0$이 되어 핀 2의 전위가 밀려 올라가며 전원 전압보다 훨씬 높아질 수 있습니다. 이것이 차단 순간의 고전압 스파이크이며 플라이백 다이오드로 억제해야 하는 이유입니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '电感量 L', en: 'Inductance L', ja: 'インダクタンス L', ko: '인덕턴스 L' },
      value: {
        zh: '1 nH–10 H；射频 nH–µH，滤波扼流 mH，功率电感 µH 级；常见偏差 ±10%–±20%',
        en: '1 nH–10 H; RF nH–µH, filter chokes mH, power inductors µH; typical tolerance ±10–±20%',
        ja: '1 nH〜10 H。RF は nH〜µH、フィルタ用チョークは mH、パワーインダクタは µH 級。許容差は ±10〜±20% が一般的',
        ko: '1 nH~10 H; RF는 nH~µH, 필터 초크는 mH, 파워 인덕터는 µH급. 허용 오차는 보통 ±10~±20%',
      },
    },
    {
      label: { zh: '饱和电流 Isat / 温升电流 Irms', en: 'Saturation current Isat / RMS current Irms', ja: '飽和電流 Isat／温度上昇電流 Irms', ko: '포화 전류 Isat / 온도 상승 전류 Irms' },
      value: {
        zh: '饱和电流使 L 下降约 10%–30%；温升电流由 DCR 发热限制。峰值电流必须小于 Isat 并留余量',
        en: 'Saturation current is where L drops about 10–30%; RMS current is limited by DCR heating. Peak current must stay below Isat with margin',
        ja: '飽和電流は L が約 10〜30% 下がる電流、温度上昇電流は DCR の発熱で決まる。ピーク電流は余裕をみて飽和電流未満に抑える',
        ko: '포화 전류는 L이 약 10~30% 줄어드는 전류이고, 온도 상승 전류는 DCR 발열이 제한함. 피크 전류는 여유를 두고 포화 전류 아래로 유지',
      },
    },
    {
      label: { zh: '直流电阻 DCR', en: 'DC resistance DCR', ja: '直流抵抗 DCR', ko: '직류 저항 DCR' },
      value: {
        zh: 'mΩ 至数十 Ω；功率电感常为几十 mΩ 级，大电感可达数 Ω；带来 $I^2R$ 铜损与直流压降',
        en: 'mΩ to tens of Ω; power inductors are often tens of mΩ, large chokes several Ω; causes $I^2R$ copper loss and DC drop',
        ja: 'mΩ から数十 Ω。パワーインダクタは数十 mΩ 級、大型チョークは数 Ω にもなり、$I^2R$ の銅損と直流電圧降下を生む',
        ko: 'mΩ에서 수십 Ω; 파워 인덕터는 수십 mΩ급, 큰 초크는 수 Ω까지 되며 $I^2R$ 동손과 직류 전압 강하를 만듦',
      },
    },
    {
      label: { zh: '自谐振频率 SRF', en: 'Self-resonant frequency SRF', ja: '自己共振周波数 SRF', ko: '자기 공진 주파수 SRF' },
      value: {
        zh: '大电感 mH 级 SRF 仅几十 kHz；小电感 nH–µH 级可达数十 MHz 至 GHz；超过 SRF 呈容性',
        en: 'Large mH chokes self-resonate at tens of kHz; small nH–µH parts reach tens of MHz to GHz; above SRF they look capacitive',
        ja: '大型 mH チョークの SRF は数十 kHz 程度、小さな nH〜µH 品は数十 MHz〜GHz に達する。SRF を超えると容量性になる',
        ko: '큰 mH 초크의 SRF는 수십 kHz 수준이고, 작은 nH~µH 부품은 수십 MHz~GHz에 이름. SRF 위에서는 용량성으로 보임',
      },
    },
    {
      label: { zh: '磁芯类型与工作频率', en: 'Core type and frequency range', ja: '磁心の種類と使用周波数', ko: '자심 종류와 동작 주파수' },
      value: {
        zh: '空芯（射频，无饱和、低电感）、铁氧体（数十 kHz–数百 MHz，开关电源/EMI）、叠片硅钢（50/60 Hz 工频）、环形/粉芯（低漏磁、大电流）',
        en: 'Air core (RF, no saturation, low L), ferrite (tens of kHz–hundreds of MHz, SMPS/EMI), laminated steel (50/60 Hz mains), toroid/powder (low leakage, high current)',
        ja: '空芯（RF、飽和なし・低 L）、フェライト（数十 kHz〜数百 MHz、スイッチング電源・EMI）、積層ケイ素鋼（50/60 Hz 商用周波数）、トロイダル・粉芯（低漏れ・大電流）',
        ko: '공심(RF, 포화 없음·낮은 L), 페라이트(수십 kHz~수백 MHz, SMPS·EMI), 적층 규소강(50/60 Hz 상용), 토로이드·분말 코어(저누설·대전류)',
      },
    },
  ],
  formulas: [
    {
      title: { zh: '伏安关系（微分与积分）', en: 'V–I relation (differential and integral)', ja: '電圧電流関係（微分形と積分形）', ko: '전압-전류 관계(미분형과 적분형)' },
      tex: String.raw`v_L=L\frac{\mathrm{d}i_L}{\mathrm{d}t}\qquad i_L(t)=i_L(0)+\frac{1}{L}\int_0^t v_L\,\mathrm{d}\tau`,
      note: {
        zh: '电流不能突变（换路定则 $i_L(0^+)=i_L(0^-)$）；直流稳态 $v_L=0$，理想电感相当于短路。',
        en: 'Current cannot jump ($i_L(0^+)=i_L(0^-)$); in DC steady state $v_L=0$, so an ideal inductor is a short circuit.',
        ja: '電流は急変できません（$i_L(0^+)=i_L(0^-)$）。直流定常では $v_L=0$ なので、理想インダクタは短絡と同じです。',
        ko: '전류는 갑자기 변하지 못합니다($i_L(0^+)=i_L(0^-)$). 직류 정상 상태에서 $v_L=0$이므로 이상적인 인덕터는 단락입니다.',
      },
    },
    {
      title: { zh: '电感量估算公式', en: 'Inductance estimate', ja: 'インダクタンスの概算式', ko: '인덕턴스 근사 공식' },
      tex: String.raw`L=\frac{N\Phi}{i}\approx\frac{\mu N^2 A}{l}`,
      note: {
        zh: '$\\mu=\\mu_0\\mu_r$ 为磁导率；电感量随匝数平方增长。磁芯提高 $\\mu_r$ 但受饱和限制；开气隙后 $L$ 降低却更抗饱和。',
        en: '$\\mu=\\mu_0\\mu_r$ is permeability; inductance grows with turns squared. A core raises $\\mu_r$ but saturates; an air gap lowers $L$ yet postpones saturation.',
        ja: '$\\mu=\\mu_0\\mu_r$ は透磁率で、インダクタンスは巻数の 2 乗に比例します。磁心は $\\mu_r$ を上げますが飽和し、空隙を入れると $L$ は下がるものの飽和しにくくなります。',
        ko: '$\\mu=\\mu_0\\mu_r$는 투자율이며 인덕턴스는 권수 제곱에 비례합니다. 자심은 $\\mu_r$을 높이지만 포화되고, 공극을 넣으면 $L$은 줄지만 포화가 늦어집니다.',
      },
    },
    {
      title: { zh: 'RL 时间常数与电流上升', en: 'RL time constant and current rise', ja: 'RL 時定数と電流の立ち上がり', ko: 'RL 시정수와 전류 상승' },
      tex: String.raw`\tau=\frac{L}{R},\qquad i_L(t)=I_\infty\left(1-e^{-t/\tau}\right),\quad I_\infty=\frac{V_S}{R}`,
      note: {
        zh: '$1\\tau$ 到 63.2%，$5\\tau$ 约 99.3%；断电经续流二极管衰减为 $I_0e^{-t/\\tau}$；$R$ 用换路后的戴维南等效电阻。',
        en: '$1\\tau$ reaches 63.2% and $5\\tau$ about 99.3%; with a flyback diode the current decays as $I_0e^{-t/\\tau}$. Use the Thevenin resistance after switching for $R$.',
        ja: '$1\\tau$ で 63.2%、$5\\tau$ で約 99.3% に達します。還流ダイオードを入れると $I_0e^{-t/\\tau}$ で減衰します。$R$ には切り替え後のテブナン等価抵抗を使います。',
        ko: '$1\\tau$에서 63.2%, $5\\tau$에서 약 99.3%에 도달합니다. 플라이백 다이오드를 달면 $I_0e^{-t/\\tau}$로 감소합니다. $R$은 스위칭 후의 테브난 등가 저항입니다.',
      },
    },
    {
      title: { zh: '磁场储能', en: 'Energy stored in the magnetic field', ja: '磁界に蓄えるエネルギー', ko: '자기장 저장 에너지' },
      tex: String.raw`W_L=\frac{1}{2}LI^2`,
      note: {
        zh: '与 $\\frac12CV^2$ 对偶，能量与电流平方成正比；实际电感还有铜损和磁芯损耗，能量不能全部收回。',
        en: 'Dual to $\\frac12CV^2$; energy scales with current squared. Real inductors also have copper and core loss, so not all energy comes back.',
        ja: '$\\frac12CV^2$ と双対で、エネルギーは電流の 2 乗に比例します。実物は銅損と磁心損があるため、すべては戻りません。',
        ko: '$\\frac12CV^2$와 쌍대이며 에너지는 전류 제곱에 비례합니다. 실제 인덕터는 동손과 자심 손실이 있어 에너지를 모두 돌려받지는 못합니다.',
      },
    },
    {
      title: { zh: '感抗与 RL 截止频率', en: 'Reactance and RL corner frequency', ja: 'リアクタンスと RL 遮断周波数', ko: '리액턴스와 RL 차단 주파수' },
      tex: String.raw`X_L=2\pi fL=\omega L,\qquad f_c=\frac{R}{2\pi L}`,
      note: {
        zh: '电压超前电流 90°；$f=0$ 时感抗为 0（通直），频率越高阻碍越大；实际存在自谐振频率 SRF。',
        en: 'Voltage leads current by 90°; at $f=0$ the reactance is zero (DC passes), and higher frequencies are blocked more. Real parts have a self-resonant frequency SRF.',
        ja: '電圧は電流より 90° 進みます。$f=0$ ではリアクタンスが 0（直流を通す）で、高い周波数ほど妨げが強くなります。実物には自己共振周波数 SRF があります。',
        ko: '전압이 전류보다 90° 앞섭니다. $f=0$에서 리액턴스는 0(직류 통과)이고 주파수가 높을수록 억제가 강해집니다. 실제 부품에는 자기 공진 주파수 SRF가 있습니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '整流与开关电源滤波、扼流', en: 'Rectifier and switching-supply filtering, chokes', ja: '整流・スイッチング電源のフィルタとチョーク', ko: '정류·스위칭 전원 필터와 초크' },
      text: {
        zh: '工频线性电源常用 LC 或 π 型滤波（10 mH 级扼流圈串在整流桥与滤波电容之间），利用感抗压制 100 Hz 纹波；开关电源在输入端和输出端放 µH 级电感或铁氧体磁珠，与电容组成 LC 滤波器，抑制几十 kHz 到数百 MHz 的开关噪声。',
        en: 'Mains linear supplies use LC or π filters, with a 10 mH-class choke between the rectifier and the filter capacitor, using its reactance to suppress 100 Hz ripple. Switching supplies place µH-scale inductors or ferrite beads at input and output with capacitors, forming LC filters that suppress switching noise from tens of kHz to hundreds of MHz.',
        ja: '商用周波数のリニア電源では、整流器と平滑コンデンサの間に 10 mH 級のチョークを入れた LC や π 型フィルタを使い、リアクタンスで 100 Hz のリプルを抑えます。スイッチング電源では入出力に µH 級のインダクタやフェライトビーズをコンデンサと組み合わせ、数十 kHz〜数百 MHz のスイッチングノイズを抑える LC フィルタを作ります。',
        ko: '상용 주파수 리니어 전원은 정류기와 평활 커패시터 사이에 10 mH급 초크를 넣은 LC 또는 π형 필터를 써서 리액턴스로 100 Hz 리플을 억제합니다. 스위칭 전원은 입출력에 µH급 인덕터나 페라이트 비드를 커패시터와 함께 두어 수십 kHz~수백 MHz의 스위칭 잡음을 억제하는 LC 필터를 만듭니다.',
      },
    },
    {
      title: { zh: '开关电源储能（Buck/Boost）', en: 'Energy storage in switching converters (Buck/Boost)', ja: 'スイッチング電源のエネルギー蓄積（Buck／Boost）', ko: '스위칭 컨버터 에너지 저장(Buck/Boost)' },
      text: {
        zh: '降压（Buck）、升压（Boost）和反激变换器都靠电感周期性储能与释能来传递能量：开关导通时电感电流上升、把能量存入磁场，开关关断时二极管导通、电感释放能量给负载。以 Buck 为例，$V_o=qV_i$ 中的占空比 $q$ 正是通过调节电感充放能比例来稳压。',
        en: 'Buck, boost and flyback converters transfer energy by storing it in an inductor and releasing it cyclically: while the switch is on the inductor current rises and energy enters the magnetic field; when the switch opens the diode conducts and the inductor delivers that energy to the load. In a buck converter the duty cycle $q$ in $V_o=qV_i$ sets how much of each cycle charges the inductor.',
        ja: '降圧（Buck）、昇圧（Boost）、フライバックの各コンバータは、インダクタに周期的にエネルギーを蓄えて放出することで電力を伝えます。スイッチがオンの間にインダクタ電流が増えて磁界にエネルギーが入り、オフになるとダイオードが導通してインダクタが負荷へエネルギーを届けます。Buck では $V_o=qV_i$ のデューティ比 $q$ が 1 周期あたりの充放電の割合を決めています。',
        ko: '벅(Buck), 부스트(Boost), 플라이백 컨버터는 인덕터에 에너지를 주기적으로 저장했다가 방출해 전력을 전달합니다. 스위치가 켜진 동안 인덕터 전류가 오르며 자기장에 에너지가 들어가고, 스위치가 열리면 다이오드가 도통해 인덕터가 부하로 에너지를 내보냅니다. 벅 컨버터에서는 $V_o=qV_i$의 듀티비 $q$가 주기마다 인덕터를 충전하는 비율을 정합니다.',
      },
    },
    {
      title: { zh: '继电器、电磁阀与电机绕组', en: 'Relay, solenoid and motor windings', ja: 'リレー・電磁弁・モータ巻線', ko: '릴레이, 전자 밸브, 모터 권선' },
      text: {
        zh: '继电器线圈、电磁阀和电机绕组本质上都是电感：稳态时只需维持较小电流产生磁场，断电时却会产生高压反冲。驱动管关断瞬间的尖峰可达数百伏，必须并联续流二极管（或 RC 吸收、TVS）把能量泄放掉，否则三极管会被击穿。',
        en: 'Relay coils, solenoids and motor windings are inductors in disguise: in steady state they need only a modest current to hold their magnetic field, but at turn-off they kick back hard. The spike can reach hundreds of volts, so a flyback diode (or an RC snubber or TVS) must be fitted to give the current a decay path, or the driver transistor will break down.',
        ja: 'リレーコイル、電磁弁、モータ巻線は本質的にインダクタです。定常状態では磁界を保つための小さな電流しか要りませんが、遮断時には大きくキックバックします。スパイクは数百 V に達することがあり、電流の逃げ道を作る還流ダイオード（または RC スナバや TVS）を入れないと駆動トランジスタが絶縁破壊します。',
        ko: '릴레이 코일, 전자 밸브, 모터 권선은 본질적으로 인덕터입니다. 정상 상태에서는 자기장을 유지할 만큼의 작은 전류만 필요하지만 차단 시에는 크게 역으로 튀어 오릅니다. 스파이크가 수백 V에 이를 수 있어 전류가 빠져나갈 길을 주는 플라이백 다이오드(또는 RC 스너버, TVS)를 달지 않으면 구동 트랜지스터가 절연 파괴됩니다.',
      },
    },
    {
      title: { zh: '谐振、调谐与无线传能', en: 'Resonance, tuning and wireless power', ja: '共振・同調・ワイヤレス給電', ko: '공진, 동조, 무선 전력 전송' },
      text: {
        zh: '电感与电容组成 LC 谐振回路，谐振频率 $f_0=\\frac{1}{2\\pi\\sqrt{LC}}$：收音机选台、LC 正弦波振荡器、射频扼流与阻抗匹配都靠它；无线充电、RFID 和 NFC 则利用两个线圈之间的互感进行能量与数据传递，原理直接通向变压器。',
        en: 'An inductor with a capacitor forms an LC tank resonant at $f_0=\\frac{1}{2\\pi\\sqrt{LC}}$: radio tuning, LC sine-wave oscillators, RF chokes and impedance matching all rely on it. Wireless charging, RFID and NFC use mutual inductance between two coils to move energy and data — the same physics that leads directly to the transformer.',
        ja: 'インダクタとコンデンサで LC 共振回路を作ると、共振周波数は $f_0=\\frac{1}{2\\pi\\sqrt{LC}}$ です。ラジオの選局、LC 正弦波発振器、RF チョーク、インピーダンス整合はみなこれを利用します。ワイヤレス充電、RFID、NFC は 2 つのコイル間の相互インダクタンスでエネルギーとデータを伝え、その原理は変圧器に直結します。',
        ko: '인덕터와 커패시터로 LC 공진 회로를 만들면 공진 주파수는 $f_0=\\frac{1}{2\\pi\\sqrt{LC}}$입니다. 라디오 채널 선택, LC 정현파 발진기, RF 초크, 임피던스 정합이 모두 이를 이용합니다. 무선 충전, RFID, NFC는 두 코일 사이의 상호 인덕턴스로 에너지와 데이터를 전달하며, 그 원리는 변압기로 바로 이어집니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '断电不加续流二极管', en: 'Switching a coil off without a flyback diode', ja: '還流ダイオードなしでコイルを遮断する', ko: '플라이백 다이오드 없이 코일을 끊는다' },
      text: {
        zh: '用三极管或 MOS 管直接关断继电器、电磁阀线圈，反电动势会把集电极/漏极电压抬到击穿电压，损坏驱动管。线圈两端反向并联续流二极管（阴极接正电源），需要更快释放时可串稳压管或改用 RC 吸收。',
        en: 'Switching a relay or solenoid coil straight off with a BJT or MOSFET lets the back-EMF lift the collector or drain to breakdown, destroying the driver. Put a flyback diode in reverse across the coil (cathode to the positive supply); for faster release, add a Zener in series or use an RC snubber.',
        ja: 'トランジスタや MOSFET でリレーや電磁弁のコイルを直接遮断すると、逆起電力がコレクタ／ドレイン電圧を絶縁破壊電圧まで押し上げ、駆動素子を壊します。コイルに逆並列で還流ダイオードを入れ（カソードを正電源側へ）、速い復帰が必要ならツェナーを直列に入れるか RC スナバを使います。',
        ko: 'BJT나 MOSFET으로 릴레이·전자 밸브 코일을 바로 끊으면 역기전력이 컬렉터/드레인 전압을 절연 파괴 전압까지 밀어 올려 구동 소자를 망가뜨립니다. 코일에 역병렬로 플라이백 다이오드(캐소드를 양전원 쪽)를 달고, 더 빠른 복귀가 필요하면 제너를 직렬로 넣거나 RC 스너버를 씁니다.',
      },
    },
    {
      title: { zh: '只看电感量，不看饱和电流与 DCR', en: 'Checking inductance but ignoring saturation current and DCR', ja: 'インダクタンスだけ見て飽和電流と DCR を無視する', ko: '인덕턴스만 보고 포화 전류와 DCR을 무시한다' },
      text: {
        zh: '开关电源里峰值电流一旦超过饱和电流 $I_{sat}$，磁芯饱和、电感量骤降，电流波形变成尖峰，开关管和整流管随即过流发热。同时 DCR 太大会增加 $I^2R$ 损耗和直流压降，选型要同时核对 $I_{sat}$、$I_{rms}$、DCR 与温升。',
        en: 'In a switching converter, once peak current exceeds $I_{sat}$ the core saturates, inductance collapses, the current waveform spikes and the switch and rectifier overheat. A large DCR also adds $I^2R$ loss and DC drop, so check $I_{sat}$, $I_{rms}$, DCR and temperature rise together rather than inductance alone.',
        ja: 'スイッチング電源でピーク電流が飽和電流 $I_{sat}$ を超えると磁心が飽和してインダクタンスが急落し、電流波形がスパイク状になってスイッチや整流素子が過熱します。DCR が大きいと $I^2R$ 損と直流電圧降下も増えるため、インダクタンスだけでなく $I_{sat}$、$I_{rms}$、DCR、温度上昇をまとめて確認します。',
        ko: '스위칭 컨버터에서 피크 전류가 포화 전류 $I_{sat}$를 넘으면 자심이 포화되어 인덕턴스가 무너지고 전류 파형이 스파이크가 되며 스위치와 정류기가 과열됩니다. DCR이 크면 $I^2R$ 손실과 직류 전압 강하도 커지므로 인덕턴스만 보지 말고 $I_{sat}$, $I_{rms}$, DCR, 온도 상승을 함께 확인하세요.',
      },
    },
    {
      title: { zh: '把理想电感当成“通直短路线”', en: 'Treating an inductor as a lossless DC wire', ja: '理想インダクタをそのまま「直流の短絡線」とみなす', ko: '이상적인 인덕터를 손실 없는 직류 도선으로 본다' },
      text: {
        zh: '理想电感对直流是短路，但实际电感有直流电阻 DCR：大电流下既产生压降又发热，还可能让继电器吸合电压不足。另外实际电感存在寄生电容与自谐振频率，高频下不再是纯电感，甚至呈容性，高频扼流圈不能随意用大感值绕线电感。',
        en: 'An ideal inductor is a DC short, but a real one has DCR: at high current it drops voltage and heats up, and can leave a relay under-voltage. Real coils also have parasitic capacitance and a self-resonant frequency, so above SRF they are no longer pure inductors and even look capacitive; do not use a big wirewound choke as an RF choke without checking.',
        ja: '理想インダクタは直流で短絡ですが、実物には DCR があり、大電流では電圧降下と発熱を生み、リレーの吸着電圧不足の原因にもなります。また寄生容量と自己共振周波数があるため、SRF を超えると純粋なインダクタではなく容量性にすら見えます。高周波チョークに大きな巻線インダクタを安易に使ってはいけません。',
        ko: '이상적인 인덕터는 직류에서 단락이지만 실제 부품에는 DCR이 있어 대전류에서 전압 강하와 발열을 만들고 릴레이 흡입 전압이 부족해질 수 있습니다. 또한 기생 커패시턴스와 자기 공진 주파수가 있어 SRF 위에서는 순수한 인덕터가 아니라 용량성으로 보이기도 하므로, 고주파 초크에 큰 권선 인덕터를 무심코 쓰면 안 됩니다.',
      },
    },
    {
      title: { zh: '忽略互感与布局寄生电感', en: 'Ignoring mutual coupling and layout inductance', ja: '相互インダクタンスと配線の寄生インダクタンスを無視する', ko: '상호 인덕턴스와 배치 기생 인덕턴스를 무시한다' },
      text: {
        zh: '两个靠近的电感会通过互感耦合，等效值变为 $L_1+L_2\\pm2M$（同向取加、反向取减），并联时也可能因耦合改变；开关电源的功率环路和长走线本身就是寄生电感，快速开关时与节点电容谐振产生振铃与 EMI。功率环路要短而紧凑，必要时加 RC 吸收或调整驱动速度。',
        en: 'Two nearby inductors couple through mutual inductance, so the effective series value becomes $L_1+L_2\\pm2M$ (plus for aiding, minus for opposing), and even parallel combinations shift. In switching supplies, the power loop and long traces are parasitic inductances themselves; with fast edges they ring against node capacitance and radiate EMI. Keep high-di/dt loops short and tight, and add snubbers or slow the drive if needed.',
        ja: '近くに置いた 2 つのインダクタは相互インダクタンスで結合し、直列の実効値は $L_1+L_2\\pm2M$（同方向は加算、逆方向は減算）になり、並列でも値が変わることがあります。スイッチング電源のパワーループや長い配線はそれ自体が寄生インダクタンスで、高速スイッチング時にはノード容量と共振してリンギングや EMI を生みます。電流変化の大きいループは短くコンパクトにし、必要なら RC スナバを付けたり駆動速度を調整します。',
        ko: '가까이 둔 인덕터 두 개는 상호 인덕턴스로 결합해 직렬 실효값이 $L_1+L_2\\pm2M$(같은 방향은 더하기, 반대 방향은 빼기)이 되고 병렬에서도 값이 달라질 수 있습니다. 스위칭 전원의 전력 루프와 긴 배선은 그 자체가 기생 인덕턴스라 빠른 스위칭 때 노드 커패시턴스와 공진해 링잉과 EMI를 만듭니다. 전류 변화가 큰 루프는 짧고 조밀하게 하고, 필요하면 RC 스너버를 달거나 구동 속도를 조절하세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '对偶记忆：电容 $i=C\\,\\mathrm{d}v/\\mathrm{d}t$、电压不能突变；电感 $v=L\\,\\mathrm{d}i/\\mathrm{d}t$、电流不能突变。换路定则 $i_L(0^+)=i_L(0^-)$。',
      '直流稳态：电容开路、电感短路（理想情况）；画直流通路求 Q 点时，耦合/旁路电容开路，电感短路（或保留 DCR）。',
      '时间常数：RC 与 RL 都是 $1\\tau$ 到 63.2%、$5\\tau$ 约 99.3%；RL 的 $\\tau=L/R$，其中 $R$ 是换路后从电感两端看进去的戴维南等效电阻。',
      '能量与电抗：$W_C=\\frac12CV^2$，$W_L=\\frac12LI^2$；$X_C=1/(\\omega C)$（电流超前 90°），$X_L=\\omega L$（电压超前 90°）。',
    ],
    en: [
      'Duality: capacitor $i=C\\,\\mathrm{d}v/\\mathrm{d}t$ with voltage that cannot jump; inductor $v=L\\,\\mathrm{d}i/\\mathrm{d}t$ with current that cannot jump. Switching rule: $i_L(0^+)=i_L(0^-)$.',
      'DC steady state: capacitor open, inductor short (ideally). When drawing the DC path for a Q-point, coupling/bypass capacitors open and inductors short (or keep their DCR).',
      'Time constants: both RC and RL reach 63.2% at $1\\tau$ and about 99.3% at $5\\tau$; for RL, $\\tau=L/R$ where $R$ is the Thevenin resistance seen from the inductor after switching.',
      'Energy and reactance: $W_C=\\frac12CV^2$, $W_L=\\frac12LI^2$; $X_C=1/(\\omega C)$ with current leading 90°, $X_L=\\omega L$ with voltage leading 90°.',
    ],
    ja: [
      '双対関係：コンデンサは $i=C\\,\\mathrm{d}v/\\mathrm{d}t$ で電圧が急変せず、インダクタは $v=L\\,\\mathrm{d}i/\\mathrm{d}t$ で電流が急変しません。初期値の法則は $i_L(0^+)=i_L(0^-)$。',
      '直流定常ではコンデンサは開放、インダクタは短絡（理想時）。Q 点を求める直流通路では、結合・バイパスコンデンサを開放、インダクタを短絡（または DCR を残す）にします。',
      '時定数：RC も RL も $1\\tau$ で 63.2%、$5\\tau$ で約 99.3% です。RL では $\\tau=L/R$ で、$R$ は切り替え後にインダクタ端子から見たテブナン等価抵抗です。',
      'エネルギーとリアクタンス：$W_C=\\frac12CV^2$、$W_L=\\frac12LI^2$。$X_C=1/(\\omega C)$ は電流が 90° 進み、$X_L=\\omega L$ は電圧が 90° 進みます。',
    ],
    ko: [
      '쌍대 관계: 커패시터는 $i=C\\,\\mathrm{d}v/\\mathrm{d}t$이고 전압이 갑자기 변하지 않으며, 인덕터는 $v=L\\,\\mathrm{d}i/\\mathrm{d}t$이고 전류가 갑자기 변하지 않습니다. 초기값 법칙은 $i_L(0^+)=i_L(0^-)$입니다.',
      '직류 정상 상태에서 커패시터는 열린 회로, 인덕터는 단락(이상적)입니다. Q점을 구하는 직류 경로를 그릴 때 결합·바이패스 커패시터는 열고, 인덕터는 단락(또는 DCR 유지)으로 봅니다.',
      '시정수: RC와 RL 모두 $1\\tau$에서 63.2%, $5\\tau$에서 약 99.3%에 도달합니다. RL에서는 $\\tau=L/R$이며 $R$은 스위칭 후 인덕터 단자에서 본 테브난 등가 저항입니다.',
      '에너지와 리액턴스: $W_C=\\frac12CV^2$, $W_L=\\frac12LI^2$; $X_C=1/(\\omega C)$는 전류가 90° 앞서고, $X_L=\\omega L$은 전압이 90° 앞섭니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '继电器线圈 $L=100\\ \\text{mH}$，稳态电流 50 mA；若在 1 µs 内将电流硬切断（无续流二极管），线圈感应电压约为？',
        en: 'A relay coil of $L=100\\ \\text{mH}$ carries a steady 50 mA. If the current is forced to zero in 1 µs with no flyback diode, the induced coil voltage is about:',
        ja: 'リレーコイル $L=100\\ \\text{mH}$ に定常電流 50 mA が流れています。還流ダイオードなしで 1 µs の間に無理に遮断すると、コイルの誘導電圧はおよそ？',
        ko: '릴레이 코일 $L=100\\ \\text{mH}$에 정상 전류 50 mA가 흐릅니다. 플라이백 다이오드 없이 1 µs 만에 억지로 끊으면 코일 유도 전압은 약 얼마일까요?',
      },
      options: {
        zh: ['5 V', '50 V', '500 V', '5000 V'],
        en: ['5 V', '50 V', '500 V', '5000 V'],
        ja: ['5 V', '50 V', '500 V', '5000 V'],
        ko: ['5 V', '50 V', '500 V', '5000 V'],
      },
      answer: 3,
      explain: {
        zh: '$|v|=L\\,\\Delta i/\\Delta t=0.1\\ \\text{H}\\times0.05\\ \\text{A}/10^{-6}\\ \\text{s}=5000\\ \\text{V}$。5/50/500 V 都算错了数量级；实际电路中续流二极管会把线圈电压钳位在约 1 V 以内，保护驱动管。',
        en: '$|v|=L\\,\\Delta i/\\Delta t=0.1\\ \\text{H}\\times0.05\\ \\text{A}/10^{-6}\\ \\text{s}=5000\\ \\text{V}$. The 5, 50 and 500 V options are all off by orders of magnitude; in a real circuit a flyback diode clamps the coil to about 1 V and protects the driver.',
        ja: '$|v|=L\\,\\Delta i/\\Delta t=0.1\\ \\text{H}\\times0.05\\ \\text{A}/10^{-6}\\ \\text{s}=5000\\ \\text{V}$ です。5／50／500 V は桁が合いません。実際の回路では還流ダイオードがコイル電圧を約 1 V 以下に抑え、駆動素子を守ります。',
        ko: '$|v|=L\\,\\Delta i/\\Delta t=0.1\\ \\text{H}\\times0.05\\ \\text{A}/10^{-6}\\ \\text{s}=5000\\ \\text{V}$입니다. 5/50/500 V는 자릿수가 맞지 않습니다. 실제 회로에서는 플라이백 다이오드가 코일 전압을 약 1 V 이내로 묶어 구동 소자를 보호합니다.',
      },
    },
    {
      question: {
        zh: '$10\\ \\text{mH}$ 电感接在 50 Hz 交流下，其感抗约为？',
        en: 'A $10\\ \\text{mH}$ inductor is connected across a 50 Hz AC source. Its reactance is about:',
        ja: '$10\\ \\text{mH}$ のインダクタを 50 Hz の交流につなぎました。リアクタンスはおよそ？',
        ko: '$10\\ \\text{mH}$ 인덕터를 50 Hz 교류에 연결했습니다. 리액턴스는 약 얼마일까요?',
      },
      options: {
        zh: ['0 Ω', '3.14 Ω', '31.4 Ω', '314 Ω'],
        en: ['0 Ω', '3.14 Ω', '31.4 Ω', '314 Ω'],
        ja: ['0 Ω', '3.14 Ω', '31.4 Ω', '314 Ω'],
        ko: ['0 Ω', '3.14 Ω', '31.4 Ω', '314 Ω'],
      },
      answer: 1,
      explain: {
        zh: '$X_L=2\\pi fL=2\\pi\\times50\\times0.01\\approx3.14\\ \\Omega$。31.4 Ω 相当于把感值或频率多乘了 10，314 Ω 再多 10 倍；0 Ω 是直流（$f=0$）时理想电感的表现。',
        en: '$X_L=2\\pi fL=2\\pi\\times50\\times0.01\\approx3.14\\ \\Omega$. 31.4 Ω comes from using ten times the inductance or frequency, and 314 Ω is ten times larger still; 0 Ω is what an ideal inductor gives at DC ($f=0$).',
        ja: '$X_L=2\\pi fL=2\\pi\\times50\\times0.01\\approx3.14\\ \\Omega$ です。31.4 Ω はインダクタンスか周波数を 10 倍にした値、314 Ω はさらに 10 倍です。0 Ω は直流（$f=0$）での理想インダクタの値です。',
        ko: '$X_L=2\\pi fL=2\\pi\\times50\\times0.01\\approx3.14\\ \\Omega$입니다. 31.4 Ω은 인덕턴스나 주파수를 10배로 잡은 값이고 314 Ω은 그보다 다시 10배 큽니다. 0 Ω은 직류($f=0$)에서 이상적인 인덕터의 값입니다.',
      },
    },
    {
      question: {
        zh: '直流稳态（开关动作很久以后）下，理想电感和理想电容分别相当于？',
        en: 'In DC steady state long after switching, an ideal inductor and an ideal capacitor behave as:',
        ja: '切り替えから十分に時間が経った直流定常状態で、理想インダクタと理想コンデンサはそれぞれ何に相当する？',
        ko: '스위칭 후 충분한 시간이 지난 직류 정상 상태에서 이상적인 인덕터와 커패시터는 각각 무엇과 같을까요?',
      },
      options: {
        zh: ['两者都开路', '两者都短路', '电感短路，电容开路', '电感开路，电容短路'],
        en: ['Both open circuits', 'Both short circuits', 'Inductor short, capacitor open', 'Inductor open, capacitor short'],
        ja: ['両方とも開放', '両方とも短絡', 'インダクタは短絡、コンデンサは開放', 'インダクタは開放、コンデンサは短絡'],
        ko: ['둘 다 열린 회로', '둘 다 단락', '인덕터는 단락, 커패시터는 열린 회로', '인덕터는 열린 회로, 커패시터는 단락'],
      },
      answer: 2,
      explain: {
        zh: '直流稳态下 $\\mathrm{d}i/\\mathrm{d}t=0$，理想电感 $v_L=L\\,\\mathrm{d}i/\\mathrm{d}t=0$，相当于短路；$\\mathrm{d}v/\\mathrm{d}t=0$，电容 $i_C=C\\,\\mathrm{d}v/\\mathrm{d}t=0$，相当于开路。“两者都短路”会让电源短路，“两者都开路”则切断了直流通路，都是常见错选。',
        en: 'In DC steady state $\\mathrm{d}i/\\mathrm{d}t=0$, so an ideal inductor has $v_L=L\\,\\mathrm{d}i/\\mathrm{d}t=0$ and acts as a short; $\\mathrm{d}v/\\mathrm{d}t=0$, so a capacitor has $i_C=C\\,\\mathrm{d}v/\\mathrm{d}t=0$ and acts as an open. “Both short” would short the supply and “both open” would break the DC path, so both are common wrong picks.',
        ja: '直流定常では $\\mathrm{d}i/\\mathrm{d}t=0$ なので理想インダクタは $v_L=L\\,\\mathrm{d}i/\\mathrm{d}t=0$ で短絡、$\\mathrm{d}v/\\mathrm{d}t=0$ なのでコンデンサは $i_C=C\\,\\mathrm{d}v/\\mathrm{d}t=0$ で開放です。「両方とも短絡」は電源を短絡し、「両方とも開放」は直流通路を切ってしまうので、どちらもよくある誤答です。',
        ko: '직류 정상 상태에서 $\\mathrm{d}i/\\mathrm{d}t=0$이므로 이상적인 인덕터는 $v_L=L\\,\\mathrm{d}i/\\mathrm{d}t=0$으로 단락이고, $\\mathrm{d}v/\\mathrm{d}t=0$이므로 커패시터는 $i_C=C\\,\\mathrm{d}v/\\mathrm{d}t=0$으로 열린 회로입니다. “둘 다 단락”은 전원을 단락시키고 “둘 다 열린 회로”는 직류 경로를 끊어 버리므로 둘 다 흔한 오답입니다.',
      },
    },
  ],
  related: ['resistor', 'capacitor', 'transformer', 'diode', 'voltage-regulator'],
  lab: { engine: 'inductor' },
  model3d: { kind: 'axial', label: '10 mH', bodyColor: '#1f8a86', accent: '#ee5b2b', pins: 2 },
  sources: [
    '模拟电子技术 · 第一章 绪论 / 电路基础（电感元件）',
    '模拟电子技术 · 第十章 信号处理与信号产生电路（LC 谐振与滤波）',
    '模拟电子技术 · 第十一章 直流稳压电源（LC 滤波与变压器）',
    '核心讲义 · 模电 七、直流稳压电源；八、信号处理与信号产生',
  ],
};

export default inductor;
