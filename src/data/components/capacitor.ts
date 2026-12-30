import type { ComponentDoc } from '../../types';

const capacitor: ComponentDoc = {
  id: 'capacitor',
  course: 'analog',
  category: 'passive',
  chapter: 'analog-1',
  order: 2,
  level: 'beginner',
  name: { zh: '电容器', en: 'Capacitor', ja: 'コンデンサ', ko: '커패시터' },
  alias: { zh: '电容 / C / 储能元件', en: 'C / Condenser / 电容', ja: 'C / キャパシタ', ko: 'C / 콘덴서' },
  symbol: 'capacitor',
  tagline: {
    zh: '电路里的“充电小水库”：把电荷和电场能量存起来，隔直流、通交流，还能让电压不能突变。',
    en: 'The charge reservoir of every circuit: it stores energy in an electric field, blocks DC, passes AC, and never lets its voltage jump.',
    ja: '回路の「電気の貯水池」。電界にエネルギーを蓄え、直流を遮り交流を通し、電圧が急に変わらないようにします。',
    ko: '회로 속 ‘전하 저수지’. 전기장에 에너지를 저장하고, 직류를 막고 교류를 통하며, 전압이 갑자기 변하지 않게 합니다.',
  },
  analogy: {
    zh: '把电容想成水管中间绷着的一层有弹性的橡皮膜：水不能直接穿过膜，所以恒定水流（直流）被挡住了；但如果你来回推拉这边的水（交流），膜跟着往复变形，另一边的水也会跟着来回动，看起来像“流过去”了。膜越软、面积越大（电容越大），同样压力下能容纳的变形量（电荷）就越多。',
    en: 'Imagine a flexible rubber membrane stretched across a water pipe. Water cannot pass through it, so a steady flow (DC) is blocked. But push and pull the water back and forth (AC) and the membrane flexes in and out, making the water on the other side slosh too, as if current were passing. A larger, softer membrane (larger capacitance) stores more flex (more charge) at the same pressure (voltage).',
    ja: '配管の途中に、伸び縮みするゴム膜を張った姿を思い浮かべてください。水は膜を抜けて流れないので、一定の流れ（直流）は遮られます。しかし片側の水を押したり引いたり（交流）すると膜が往復して変形し、反対側の水も一緒に揺れるので、まるで流れたように見えます。膜がやわらかく面積が広いほど（容量が大きいほど）、同じ圧力（電圧）でため込める変形量（電荷）が増えます。',
    ko: '물관 중간에 탄성 있는 고무막을 팽팽하게 막아 둔 모습을 상상해 보세요. 물은 막을 통과하지 못하므로 일정한 흐름(직류)은 막힙니다. 하지만 한쪽 물을 앞뒤로 밀고 당기면(교류) 막이 오므라졌다 펴지고, 반대쪽 물도 같이 출렁여서 마치 전류가 흐른 것처럼 보입니다. 막이 더 넓고 유연할수록(커패시턴스가 클수록) 같은 압력(전압)에서 저장할 수 있는 변형량(전하)이 커집니다.',
  },
  overview: {
    zh: '电容器是用符号 C 表示的两端元件，两块导体极板中间夹着绝缘介质，单位是法拉（F）。直流电源给它充电时，正负电荷分别聚集在两块极板上，在介质中建立电场，把电能以电场能的形式储存起来；充电完成后极板间电压等于电源电压，电流降为零，所以电容对直流相当于开路。它“隔直通交”的本领来自电压与电荷成正比：电压每变化一点，极板上的电荷就必须重新分配，于是外电路出现充放电电流。滤波、耦合、旁路、去耦、定时、振荡、储能以及 DRAM 存储单元，全都离不开它。实际电容有耐压、漏电、等效串联电阻（ESR）和介质特性：电解电容有极性且漏电较大，陶瓷电容在直流偏压下容量会下降，超过耐压会击穿甚至爆裂。',
    en: 'A capacitor is a two-terminal component, written C and measured in farads (F), made of two conducting plates separated by an insulating dielectric. When a DC source charges it, positive and negative charge pile up on opposite plates, building an electric field that stores energy. Once charged, the voltage across it equals the source voltage and current falls to zero, so a capacitor is an open circuit to steady DC. Its “blocks DC, passes AC” behavior comes from $Q=CV$: every change in voltage requires charge to move onto or off the plates, which is a current in the external circuit. Filtering, coupling, bypassing, decoupling, timing, oscillators, energy storage and DRAM cells all rely on it. Real parts have voltage ratings, leakage, equivalent series resistance (ESR) and dielectric quirks: electrolytics are polarized and leakier, ceramics lose capacitance under DC bias, and overvoltage can puncture or rupture the part.',
    ja: 'コンデンサは C で表す 2 端子素子で、2 枚の導体板の間に絶縁体の誘電体を挟んだ構造を持ち、単位はファラド（F）です。直流電源で充電すると、正負の電荷が両極板にたまり、誘電体中に電界ができてエネルギーが電界として蓄えられます。充電が終わると端子電圧は電源電圧に等しくなり、電流はゼロになるため、直流に対しては開放と同じです。「直流を遮り交流を通す」性質は $Q=CV$ から来ています。電圧が少し変わるたびに電荷が極板へ出入りするので、外回路には充放電電流が流れます。フィルタ、結合、バイパス、デカップリング、タイマ、発振、エネルギー蓄積、DRAM のセルまで幅広く使われます。実物には定格電圧、漏れ電流、等価直列抵抗（ESR）、誘電体の癖があり、電解コンデンサは極性があり漏れが多め、セラミックは直流バイアスで容量が減り、定格超過では絶縁破壊や破裂につながります。',
    ko: '커패시터는 기호 C로 나타내는 2단자 부품으로, 두 도체판 사이에 절연체인 유전체를 끼운 구조이며 단위는 패럿(F)입니다. 직류 전원으로 충전하면 양전하와 음전하가 두 판에 각각 모여 유전체 안에 전기장을 만들고, 에너지를 전기장 에너지로 저장합니다. 충전이 끝나면 양단 전압은 전원 전압과 같아지고 전류는 0이 되므로, 직류에 대해 커패시터는 열린 회로처럼 동작합니다. ‘직류를 막고 교류를 통하는’ 성질은 $Q=CV$에서 나옵니다. 전압이 조금 변할 때마다 전하가 판으로 드나들어야 하므로 외부 회로에 충방전 전류가 흐릅니다. 필터, 결합, 바이패스, 디커플링, 타이밍, 발진, 에너지 저장, DRAM 셀까지 폭넓게 쓰입니다. 실제 부품에는 정격 전압, 누설 전류, 등가 직렬 저항(ESR), 유전체 특성이 있어 전해 커패시터는 극성이 있고 누설이 비교적 크며, 세라믹은 직류 바이어스에서 용량이 줄고, 정격을 넘으면 절연 파괴나 파열로 이어질 수 있습니다.',
  },
  principle: [
    {
      title: { zh: '① 极板、介质与电容量', en: '① Plates, dielectric and capacitance', ja: '① 極板・誘電体・静電容量', ko: '① 극판, 유전체, 커패시턴스' },
      text: {
        zh: '电容最基本的定义是极板电荷与极板间电压之比：$C=Q/V$，单位法拉（F），$1\\ \\text{F}=1\\ \\text{C/V}$。1 F 非常大，实际元件多在 pF 到数千 µF 之间（$1\\ \\text{F}=10^6\\ \\mu\\text{F}=10^{12}\\ \\text{pF}$）。对平行板电容，$C=\\varepsilon A/d$：极板面积 $A$ 越大、间距 $d$ 越小、介质相对介电常数 $\\varepsilon_r$ 越高，电容量就越大。这也解释了为什么陶瓷、薄膜电容可以做得很小，而大容量电解电容必须卷绕很大的极板面积。',
        en: 'The defining relation is the ratio of stored charge to voltage: $C=Q/V$, measured in farads (F), with $1\\ \\text{F}=1\\ \\text{C/V}$. One farad is huge, so real parts range from picofarads to thousands of microfarads ($1\\ \\text{F}=10^6\\ \\mu\\text{F}=10^{12}\\ \\text{pF}$). For a parallel-plate capacitor, $C=\\varepsilon A/d$: larger plate area $A$, smaller gap $d$, or higher relative permittivity $\\varepsilon_r$ all raise capacitance. That is why ceramic and film parts can be tiny while a large electrolytic must wind a big plate area tightly.',
        ja: '基本の定義は、極板に蓄えた電荷と端子電圧の比 $C=Q/V$ で、単位はファラド（F）、$1\\ \\text{F}=1\\ \\text{C/V}$ です。1 F は非常に大きいので、実物は pF から数千 µF の範囲に収まります（$1\\ \\text{F}=10^6\\ \\mu\\text{F}=10^{12}\\ \\text{pF}$）。平行平板コンデンサでは $C=\\varepsilon A/d$ となり、極板面積 $A$ が広いほど、間隔 $d$ が狭いほど、比誘電率 $\\varepsilon_r$ が高いほど容量は増えます。セラミックやフィルムが小さくできる一方、大容量の電解コンデンサは広い極板を巻き付ける必要がある理由がここにあります。',
        ko: '가장 기본적인 정의는 저장 전하와 양단 전압의 비 $C=Q/V$이며, 단위는 패럿(F), $1\\ \\text{F}=1\\ \\text{C/V}$입니다. 1 F은 매우 크므로 실제 부품은 pF에서 수천 µF 범위에 있습니다($1\\ \\text{F}=10^6\\ \\mu\\text{F}=10^{12}\\ \\text{pF}$). 평행판 커패시터에서는 $C=\\varepsilon A/d$이므로 판 면적 $A$가 넓을수록, 간격 $d$가 좁을수록, 비유전율 $\\varepsilon_r$이 높을수록 용량이 커집니다. 세라믹과 필름 커패시터가 작아질 수 있고, 대용량 전해 커패시터는 넓은 판을 둥글게 감아야 하는 이유가 여기에 있습니다.',
      },
    },
    {
      title: { zh: '② 电流是电压的变化率，电压不能突变', en: '② Current sets how fast voltage changes; voltage cannot jump', ja: '② 電流は電圧の変化率。電圧は急変できない', ko: '② 전류는 전압의 변화율, 전압은 갑자기 변하지 않는다' },
      text: {
        zh: '对 $Q=CV$ 两边求导，并注意电流是电荷的流动速率，就得到电容的伏安关系 $i_C=C\\,\\mathrm{d}v_C/\\mathrm{d}t$；写成积分形式是 $v_C(t)=v_C(0)+\\frac{1}{C}\\int_0^t i_C\\,\\mathrm{d}\\tau$。这个式子说明：电容电压的变化快慢由电流决定，有限电流不可能让电压瞬间跳变，所以换路瞬间必须保持 $v_C(0^+)=v_C(0^-)$，称为换路定则。反之，电压突变意味着无穷大的电流，实际电路做不到；电压按斜坡变化时，电流才是恒定的。',
        en: 'Differentiate $Q=CV$ and note that current is the rate of charge flow: $i_C=C\\,\\mathrm{d}v_C/\\mathrm{d}t$, or in integral form $v_C(t)=v_C(0)+\\frac{1}{C}\\int_0^t i_C\\,\\mathrm{d}\\tau$. The message is that the rate of change of capacitor voltage is set by current; a finite current cannot change the voltage instantaneously, so at a switching instant $v_C(0^+)=v_C(0^-)$ (the switching rule). A voltage jump would demand infinite current, which no real circuit can supply. When voltage ramps at a constant slope, the current is constant.',
        ja: '$Q=CV$ を時間で微分し、電流が電荷の流れる割合であることを使うと $i_C=C\\,\\mathrm{d}v_C/\\mathrm{d}t$ を得ます。積分形は $v_C(t)=v_C(0)+\\frac{1}{C}\\int_0^t i_C\\,\\mathrm{d}\\tau$ です。つまりコンデンサ電圧の変化の速さは電流で決まり、有限の電流では電圧を瞬時に変えられません。したがって切り替えの瞬間には $v_C(0^+)=v_C(0^-)$ が保たれます（初期値の法則）。逆に電圧を急変させようとすれば無限大の電流が必要になり、実際には起こりません。電圧が一定の傾きで変化するときは電流が一定になります。',
        ko: '$Q=CV$를 시간으로 미분하고 전류가 전하의 이동률임을 이용하면 $i_C=C\\,\\mathrm{d}v_C/\\mathrm{d}t$를 얻습니다. 적분형은 $v_C(t)=v_C(0)+\\frac{1}{C}\\int_0^t i_C\\,\\mathrm{d}\\tau$입니다. 즉 커패시터 전압의 변화 속도는 전류가 정하며, 유한한 전류로는 전압을 순간적으로 바꿀 수 없습니다. 그래서 스위칭 순간에는 $v_C(0^+)=v_C(0^-)$가 유지됩니다(초기값 법칙). 반대로 전압을 갑자기 뛰게 하려면 무한대 전류가 필요하므로 실제 회로에서는 불가능합니다. 전압이 일정한 기울기로 변하면 전류는 일정합니다.',
      },
    },
    {
      title: { zh: '③ RC 充放电与时间常数', en: '③ RC charging, discharging and the time constant', ja: '③ RC の充放電と時定数', ko: '③ RC 충방전과 시정수' },
      text: {
        zh: '把电阻 $R$ 与电容 $C$ 串联接到直流电压 $V_S$，电容从 0 开始充电时 $v_C(t)=V_S(1-e^{-t/\\tau})$，放电时 $v_C(t)=V_0e^{-t/\\tau}$，其中时间常数 $\\tau=RC$（单位：Ω×F = s）。经过 $1\\tau$ 电压充到终值的 63.2%，$5\\tau$ 时已达 99.3%，工程上视为充满或放完。例如 $R=10\\ \\text{kΩ}$、$C=100\\ \\mu\\text{F}$ 时 $\\tau=1\\ \\text{s}$，接 10 V 充电 1 s 后 $v_C=10(1-e^{-1})\\approx6.32\\ \\text{V}$。同一 RC 网络在频域对应截止频率 $f_c=\\frac{1}{2\\pi RC}\\approx\\frac{0.159}{\\tau}$：$f=f_c$ 时输出幅度降为 0.707（−3 dB）、相移 −45°；$\\tau$ 越大，充放电越慢，能通过的频率下限越低。',
        en: 'Connect a resistor $R$ and capacitor $C$ in series across a DC source $V_S$. Charging from zero gives $v_C(t)=V_S(1-e^{-t/\\tau})$; discharging from $V_0$ gives $v_C(t)=V_0e^{-t/\\tau}$, with time constant $\\tau=RC$ (Ω × F = s). After $1\\tau$ the voltage has reached 63.2% of its final change; after $5\\tau$ it is 99.3% there, effectively finished. For $R=10\\ \\text{kΩ}$ and $C=100\\ \\mu\\text{F}$, $\\tau=1\\ \\text{s}$, so charging from 10 V gives $v_C=10(1-e^{-1})\\approx6.32\\ \\text{V}$ after 1 s. In the frequency domain the same network has corner frequency $f_c=\\frac{1}{2\\pi RC}\\approx\\frac{0.159}{\\tau}$: at $f_c$ the output is 0.707 (−3 dB) with −45° phase shift. Larger $\\tau$ means slower charging and a lower passband edge.',
        ja: '抵抗 $R$ とコンデンサ $C$ を直列にして直流電源 $V_S$ につなぎ、0 から充電すると $v_C(t)=V_S(1-e^{-t/\\tau})$、$V_0$ から放電すると $v_C(t)=V_0e^{-t/\\tau}$ です。時定数は $\\tau=RC$（Ω×F = s）です。$1\\tau$ で最終変化量の 63.2%、$5\\tau$ で 99.3% に達し、実用上は完了とみなします。例えば $R=10\\ \\text{kΩ}$、$C=100\\ \\mu\\text{F}$ なら $\\tau=1\\ \\text{s}$ で、10 V から 1 s 充電すると $v_C=10(1-e^{-1})\\approx6.32\\ \\text{V}$ です。周波数領域では同じ回路が遮断周波数 $f_c=\\frac{1}{2\\pi RC}\\approx\\frac{0.159}{\\tau}$ を持ち、$f=f_c$ で振幅は 0.707（−3 dB）、位相は −45° になります。$\\tau$ が大きいほど充放電は遅く、通せる周波数の下限は下がります。',
        ko: '저항 $R$와 커패시터 $C$를 직렬로 직류 전원 $V_S$에 연결해 0에서 충전하면 $v_C(t)=V_S(1-e^{-t/\\tau})$이고, $V_0$에서 방전하면 $v_C(t)=V_0e^{-t/\\tau}$입니다. 시정수는 $\\tau=RC$(Ω × F = s)입니다. $1\\tau$에서 최종 변화량의 63.2%, $5\\tau$에서 99.3%에 도달해 실무적으로는 완료로 봅니다. 예를 들어 $R=10\\ \\text{kΩ}$, $C=100\\ \\mu\\text{F}$이면 $\\tau=1\\ \\text{s}$이고, 10 V에서 1 s 충전하면 $v_C=10(1-e^{-1})\\approx6.32\\ \\text{V}$입니다. 주파수 영역에서 같은 회로는 차단 주파수 $f_c=\\frac{1}{2\\pi RC}\\approx\\frac{0.159}{\\tau}$를 가지며, $f=f_c$에서 출력은 0.707(−3 dB), 위상은 −45°입니다. $\\tau$가 클수록 충방전이 느리고 통과 대역의 하한이 낮아집니다.',
      },
    },
    {
      title: { zh: '④ 储能与电场能量', en: '④ Stored energy in the electric field', ja: '④ 電界に蓄えられるエネルギー', ko: '④ 전기장에 저장되는 에너지' },
      text: {
        zh: '电容从零电压充到 $V$ 的过程中，电源克服电场力把电荷推上极板，储存的能量为 $W=\\int_0^V Cv\\,\\mathrm{d}v=\\frac12CV^2=\\frac{Q^2}{2C}$。这部分能量藏在极板间的电场里；理想电容放电时能把它全部还给电路，实际电容则有 ESR 和介质损耗，一部分变成热。数值感：$470\\ \\mu\\text{F}$ 充到 25 V 储存 $\\frac12\\times470\\ \\mu\\text{F}\\times(25)^2\\approx0.147\\ \\text{J}$。相机闪光灯、除颤器和超级电容就是利用大容量电容在短时间内释放能量的能力；但也正因如此，断电后大电容仍可能带危险电压，检修前必须用电阻安全放电。',
        en: 'While a capacitor charges from 0 to $V$, the source pushes charge onto the plates against the growing field, storing energy $W=\\int_0^V Cv\\,\\mathrm{d}v=\\frac12CV^2=\\frac{Q^2}{2C}$. The energy lives in the electric field between the plates; an ideal capacitor returns all of it on discharge, while a real one loses part as heat in its ESR and dielectric. For scale, $470\\ \\mu\\text{F}$ at 25 V stores $\\frac12\\times470\\ \\mu\\text{F}\\times(25)^2\\approx0.147\\ \\text{J}$. Camera flashes, defibrillators and supercapacitors exploit the ability of large capacitors to dump energy quickly, which is also why a big capacitor can hold a dangerous voltage after power is removed: discharge it through a resistor before touching the circuit.',
        ja: 'コンデンサを 0 V から $V$ まで充電するとき、電源は成長する電界に逆らって電荷を押し込み、$W=\\int_0^V Cv\\,\\mathrm{d}v=\\frac12CV^2=\\frac{Q^2}{2C}$ のエネルギーを蓄えます。このエネルギーは極板間の電界にあります。理想コンデンサは放電時にすべて返しますが、実物は ESR や誘電損失で一部が熱になります。目安として $470\\ \\mu\\text{F}$ を 25 V に充電すると $\\frac12\\times470\\ \\mu\\text{F}\\times(25)^2\\approx0.147\\ \\text{J}$ です。カメラのフラッシュや除細動器、スーパーキャパシタは大容量コンデンサが短時間にエネルギーを放出できる性質を利用しています。その反面、電源を切っても大きなコンデンサに危険な電圧が残ることがあるため、触る前に抵抗で安全に放電します。',
        ko: '커패시터를 0 V에서 $V$까지 충전할 때 전원은 점점 커지는 전기장을 거슬러 전하를 밀어 넣으며 $W=\\int_0^V Cv\\,\\mathrm{d}v=\\frac12CV^2=\\frac{Q^2}{2C}$의 에너지를 저장합니다. 이 에너지는 판 사이의 전기장에 있습니다. 이상적인 커패시터는 방전할 때 모두 돌려주지만, 실제 부품은 ESR과 유전 손실로 일부가 열이 됩니다. 감각을 잡으면 $470\\ \\mu\\text{F}$를 25 V로 충전하면 $\\frac12\\times470\\ \\mu\\text{F}\\times(25)^2\\approx0.147\\ \\text{J}$입니다. 카메라 플래시, 제세동기, 슈퍼커패시터는 큰 커패시터가 짧은 시간에 에너지를 쏟아내는 성질을 이용합니다. 반대로 전원을 꺼도 큰 커패시터에 위험한 전압이 남을 수 있으므로, 만지기 전에 저항으로 안전하게 방전해야 합니다.',
      },
    },
    {
      title: { zh: '⑤ 串联与并联：规律与电阻相反', en: '⑤ Series and parallel: the rules opposite to resistors', ja: '⑤ 直列と並列：抵抗とは逆の規則', ko: '⑤ 직렬과 병렬: 저항과 반대인 규칙' },
      text: {
        zh: '电容并联时各电容承受同一电压，极板面积相当于相加，所以 $C_p=C_1+C_2+\\cdots$，等效电容变大，耐压取其中最小者；电容串联时各电容通过同一充电电流、带电量相同（$Q$ 相同），总电压相加，所以 $\\frac{1}{C_s}=\\frac{1}{C_1}+\\frac{1}{C_2}+\\cdots$，等效电容比最小的那只还小，电压按容量反比分配：$V_1/V_2=C_2/C_1$。两只相同电容串联，等效容量减半，理想耐压翻倍；但实际电解电容漏电流和容量有差异，直接串联会导致电压不均，必须并联均压电阻。记忆口诀：电容串并联规律与电阻正好对调——并联相加、串联倒数。',
        en: 'Capacitors in parallel share the same voltage, and their plate areas effectively add, so $C_p=C_1+C_2+\\cdots$; the equivalent capacitance grows and the voltage rating is that of the lowest-rated part. Capacitors in series carry the same charging current and therefore the same charge $Q$, while their voltages add, so $\\frac{1}{C_s}=\\frac{1}{C_1}+\\frac{1}{C_2}+\\cdots$; the equivalent is smaller than the smallest capacitor, and voltage divides inversely with capacitance: $V_1/V_2=C_2/C_1$. Two equal capacitors in series halve the capacitance and ideally double the voltage rating, but real electrolytics differ in leakage and tolerance, so series strings need balancing resistors to share voltage evenly. Memory hook: capacitors behave opposite to resistors — parallel adds, series takes reciprocals.',
        ja: 'コンデンサを並列にすると同じ電圧がかかり、極板面積が足し合わされるので $C_p=C_1+C_2+\\cdots$ となり、合成容量は増え、耐圧は最も低いものに合わせます。直列にすると同じ充電電流が流れて電荷 $Q$ が等しくなり、電圧は足し合わされるので $\\frac{1}{C_s}=\\frac{1}{C_1}+\\frac{1}{C_2}+\\cdots$ です。合成容量は最小のものより小さくなり、電圧は容量に反比例して分圧されます：$V_1/V_2=C_2/C_1$。同じ容量の 2 本を直列にすると容量は半分、理想的な耐圧は 2 倍になりますが、実物の電解コンデンサは漏れやばらつきがあるため電圧が偏ります。直列接続には均圧抵抗を並列に入れます。覚え方：コンデンサは抵抗と逆で、並列は足し算、直列は逆数の和です。',
        ko: '커패시터를 병렬로 연결하면 같은 전압이 걸리고 판 면적이 더해지므로 $C_p=C_1+C_2+\\cdots$가 됩니다. 합성 용량은 커지고 정격 전압은 가장 낮은 부품을 기준으로 합니다. 직렬로 연결하면 같은 충전 전류가 흘러 전하 $Q$가 같아지고 전압은 더해지므로 $\\frac{1}{C_s}=\\frac{1}{C_1}+\\frac{1}{C_2}+\\cdots$입니다. 합성 용량은 가장 작은 커패시터보다 작아지고, 전압은 용량에 반비례해 나뉩니다: $V_1/V_2=C_2/C_1$. 같은 커패시터 두 개를 직렬로 하면 용량은 절반, 이상적 내압은 두 배가 되지만 실제 전해 커패시터는 누설과 오차가 달라 전압이 치우칩니다. 그래서 직렬 연결에는 전압 균등용 저항을 병렬로 답니다. 암기법: 커패시터는 저항과 반대여서 병렬은 합, 직렬은 역수의 합입니다.',
      },
    },
    {
      title: { zh: '⑥ 隔直通交、容抗与常见类型', en: '⑥ Blocking DC, passing AC, reactance and dielectrics', ja: '⑥ 直流遮断・交流通過、リアクタンス、代表的な種類', ko: '⑥ 직류 차단·교류 통과, 리액턴스, 주요 종류' },
      text: {
        zh: '在正弦稳态下，电容的容抗为 $X_C=\\frac{1}{\\omega C}=\\frac{1}{2\\pi fC}$，且电流超前电压 90°。频率为零的直流看到无穷大阻抗（开路），所以电容能“隔直”；频率越高容抗越小，所以高频信号更容易通过，这就是“通交”。例如 $10\\ \\mu\\text{F}$ 在 50 Hz 时 $X_C\\approx318\\ \\Omega$，在 10 kHz 时只剩 $1.59\\ \\Omega$。工程上由此衍生出三种经典用法：耦合电容串联在放大级之间隔断直流偏置又让交流信号通过；旁路电容与发射极电阻并联，为交流提供低阻通路；去耦电容放在芯片电源引脚旁，就近提供瞬态电流并把高频噪声短路到地。选型时要区分介质与极性：陶瓷（C0G 稳定、X7R 中等、Y5V 容量随电压温度大幅下降）、薄膜（低损耗、高稳定）、铝电解和钽电解（大容量、有极性，反接会损坏）。',
        en: 'In sinusoidal steady state a capacitor has reactance $X_C=\\frac{1}{\\omega C}=\\frac{1}{2\\pi fC}$, and its current leads its voltage by 90°. At DC ($f=0$) the reactance is infinite — an open circuit — so it blocks DC; at higher frequencies the reactance falls, so AC passes more easily. For instance, $10\\ \\mu\\text{F}$ has $X_C\\approx318\\ \\Omega$ at 50 Hz but only $1.59\\ \\Omega$ at 10 kHz. Three classic uses follow: a coupling capacitor sits between amplifier stages to block DC bias while passing the AC signal; a bypass capacitor parallels an emitter resistor to give AC a low-impedance path; and a decoupling capacitor sits right at an IC supply pin to supply transient current locally and shunt high-frequency noise to ground. Choose the dielectric and polarity with care: ceramic (C0G stable, X7R moderate, Y5V loses most of its capacitance with voltage and temperature), film (low loss, stable), and aluminum or tantalum electrolytic (large value, polarized — reverse voltage damages them).',
        ja: '正弦波定常状態では、コンデンサのリアクタンスは $X_C=\\frac{1}{\\omega C}=\\frac{1}{2\\pi fC}$ で、電流は電圧より 90° 進みます。周波数ゼロの直流ではリアクタンスが無限大（開放）なので直流を遮り、周波数が高いほどリアクタンスが下がるので交流を通しやすくなります。例えば $10\\ \\mu\\text{F}$ は 50 Hz で $X_C\\approx318\\ \\Omega$、10 kHz では $1.59\\ \\Omega$ しかありません。ここから代表的な 3 つの使い方が生まれます。結合コンデンサは増幅段の間に直列に入れて直流バイアスを遮り交流信号を通し、バイパスコンデンサはエミッタ抵抗に並列に入れて交流に低インピーダンスの道を作り、デカップリングコンデンサは IC の電源ピンのすぐ横で過渡電流を供給し高周波ノイズをグランドへ逃がします。選定では誘電体と極性に注意します。セラミック（C0G は安定、X7R は中程度、Y5V は電圧と温度で容量が大きく減る）、フィルム（低損失で安定）、アルミ電解・タンタル電解（大容量だが極性あり、逆電圧で壊れる）です。',
        ko: '정현파 정상 상태에서 커패시터의 리액턴스는 $X_C=\\frac{1}{\\omega C}=\\frac{1}{2\\pi fC}$이고, 전류는 전압보다 90° 앞섭니다. 주파수가 0인 직류에서는 리액턴스가 무한대(열린 회로)라 직류를 막고, 주파수가 높을수록 리액턴스가 작아져 교류가 더 쉽게 통과합니다. 예를 들어 $10\\ \\mu\\text{F}$은 50 Hz에서 $X_C\\approx318\\ \\Omega$이지만 10 kHz에서는 $1.59\\ \\Omega$에 불과합니다. 여기서 세 가지 전형적인 쓰임이 나옵니다. 결합 커패시터는 증폭 단 사이에 직렬로 넣어 직류 바이어스를 막고 교류 신호를 통과시키며, 바이패스 커패시터는 이미터 저항과 병렬로 두어 교류에 낮은 임피던스 경로를 만들고, 디커플링 커패시터는 IC 전원 핀 바로 옆에서 순간 전류를 공급하고 고주파 잡음을 접지로 흘려보냅니다. 유전체와 극성을 따져 고릅니다. 세라믹(C0G는 안정, X7R은 중간, Y5V는 전압과 온도에 따라 용량이 크게 감소), 필름(저손실·안정), 알루미늄·탄탈륨 전해(대용량이지만 극성이 있어 역전압에 손상됨)입니다.',
      },
    },
  ],
  pins: [
    {
      name: '1',
      role: {
        zh: '引脚 1（正极 / 信号端）：有极性电解或钽电容的“+”端，必须接电位较高的一侧；无极性电容可任意方向接入。',
        en: 'Pin 1 (positive / signal side): the “+” terminal of a polarized electrolytic or tantalum capacitor, which must sit at the higher potential; non-polarized capacitors may be inserted either way.',
        ja: 'ピン 1（正極／信号側）：極性のある電解・タンタルコンデンサでは「+」端子で、電位の高い側につなぎます。無極性コンデンサはどちらの向きでも使えます。',
        ko: '핀 1(양극/신호 측): 극성이 있는 전해·탄탈륨 커패시터의 ‘+’ 단자이며 전위가 높은 쪽에 연결해야 합니다. 무극성 커패시터는 어느 방향으로 꽂아도 됩니다.',
      },
    },
    {
      name: '2',
      role: {
        zh: '引脚 2（负极 / 参考端）：有极性电容的“−”端，外壳上的色带（白/灰条）标出这一侧；与引脚 1 之间的电压为 $v_C$，电流从引脚 1 流入时 $i_C=C\\,\\mathrm{d}v_C/\\mathrm{d}t$。',
        en: 'Pin 2 (negative / reference side): the “−” terminal of a polarized capacitor, marked by the stripe on the sleeve; the voltage from pin 1 to pin 2 is $v_C$, and current entering pin 1 obeys $i_C=C\\,\\mathrm{d}v_C/\\mathrm{d}t$.',
        ja: 'ピン 2（負極／基準側）：極性コンデンサの「−」端子で、外装の白や灰色の帯が目印です。ピン 1 からピン 2 への電圧が $v_C$ で、ピン 1 に流れ込む電流は $i_C=C\\,\\mathrm{d}v_C/\\mathrm{d}t$ を満たします。',
        ko: '핀 2(음극/기준 측): 극성 커패시터의 ‘−’ 단자이며, 케이스의 흰색·회색 띠가 이쪽을 표시합니다. 핀 1에서 핀 2 방향 전압이 $v_C$이고, 핀 1으로 들어오는 전류는 $i_C=C\\,\\mathrm{d}v_C/\\mathrm{d}t$를 따릅니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '电容量 C', en: 'Capacitance C', ja: '静電容量 C', ko: '정전 용량 C' },
      value: {
        zh: 'pF–F；电解常见 0.1–4700 µF，陶瓷常见 1 pF–10 µF',
        en: 'pF to F; electrolytics 0.1–4700 µF, ceramics 1 pF–10 µF',
        ja: 'pF〜F。電解は 0.1〜4700 µF、セラミックは 1 pF〜10 µF が一般的',
        ko: 'pF~F; 전해 0.1~4700 µF, 세라믹 1 pF~10 µF이 흔함',
      },
    },
    {
      label: { zh: '额定耐压', en: 'Voltage rating', ja: '定格電圧', ko: '정격 전압' },
      value: {
        zh: '6.3–450 V；常用 16/25/35/50 V，实际工作电压留 1.5–2 倍余量',
        en: '6.3–450 V; common 16/25/35/50 V; keep 1.5–2× margin over the working voltage',
        ja: '6.3〜450 V。よく使うのは 16/25/35/50 V で、動作電圧に対し 1.5〜2 倍の余裕をとる',
        ko: '6.3~450 V; 16/25/35/50 V가 흔하며, 실제 동작 전압의 1.5~2배 여유를 둠',
      },
    },
    {
      label: { zh: '允许偏差', en: 'Tolerance', ja: '許容差', ko: '허용 오차' },
      value: {
        zh: '电解 ±20%；薄膜 ±5%–±10%；陶瓷 C0G ±1%–±5%，Y5V 可低至 −20%/+80%',
        en: 'Electrolytic ±20%; film ±5–±10%; ceramic C0G ±1–±5%, Y5V as loose as −20%/+80%',
        ja: '電解 ±20%、フィルム ±5〜±10%、セラミック C0G ±1〜±5%、Y5V は −20%/+80% にもなる',
        ko: '전해 ±20%, 필름 ±5~±10%, 세라믹 C0G ±1~±5%, Y5V는 −20%/+80%까지 넓음',
      },
    },
    {
      label: { zh: '漏电流与 ESR', en: 'Leakage and ESR', ja: '漏れ電流と ESR', ko: '누설 전류와 ESR' },
      value: {
        zh: '陶瓷/薄膜绝缘电阻可达 GΩ 级、ESR 为 mΩ 级；铝电解漏电为 µA 级，ESR 较高且低温下明显增大',
        en: 'Ceramic/film insulation reaches GΩ with mΩ-level ESR; aluminum electrolytics leak at µA levels and have higher ESR that rises sharply when cold',
        ja: 'セラミック・フィルムは絶縁抵抗が GΩ 級、ESR は mΩ 級。アルミ電解は µA 級の漏れがあり、ESR は高めで低温で急増する',
        ko: '세라믹·필름은 절연 저항이 GΩ급, ESR은 mΩ급이고, 알루미늄 전해는 µA급 누설과 비교적 큰 ESR이 있으며 저온에서 크게 증가함',
      },
    },
    {
      label: { zh: '介质与极性', en: 'Dielectric and polarity', ja: '誘電体と極性', ko: '유전체와 극성' },
      value: {
        zh: '陶瓷（无极性、体积小）、薄膜（无极性、低损耗）、铝电解/钽电解（大容量、有极性，禁止反接）',
        en: 'Ceramic (non-polar, small), film (non-polar, low loss), aluminum/tantalum electrolytic (large value, polarized — never reverse-bias)',
        ja: 'セラミック（無極性・小型）、フィルム（無極性・低損失）、アルミ／タンタル電解（大容量・有極性、逆電圧禁止）',
        ko: '세라믹(무극성·소형), 필름(무극성·저손실), 알루미늄/탄탈륨 전해(대용량·유극성, 역전압 금지)',
      },
    },
  ],
  formulas: [
    {
      title: { zh: '电容定义与平行板公式', en: 'Definition and parallel-plate formula', ja: '定義と平行平板の式', ko: '정의와 평행판 공식' },
      tex: String.raw`C=\frac{Q}{V}=\varepsilon\frac{A}{d}`,
      note: {
        zh: '电容量由极板面积、间距和介质决定，理想电容的 C 是常数，与所加电压无关。',
        en: 'Capacitance is set by plate area, gap and dielectric; for an ideal capacitor C is constant, independent of the applied voltage.',
        ja: '容量は極板面積・間隔・誘電体で決まり、理想コンデンサの C は印加電圧によらず一定です。',
        ko: '용량은 판 면적, 간격, 유전체가 정하며 이상적인 커패시터의 C는 인가 전압과 무관하게 일정합니다.',
      },
    },
    {
      title: { zh: '伏安关系（微分与积分）', en: 'V–I relation (differential and integral)', ja: '電圧電流関係（微分形と積分形）', ko: '전압-전류 관계(미분형과 적분형)' },
      tex: String.raw`i_C=C\frac{\mathrm{d}v_C}{\mathrm{d}t}\qquad v_C(t)=v_C(0)+\frac{1}{C}\int_0^t i_C\,\mathrm{d}\tau`,
      note: {
        zh: '电压不能突变；电流可正可负（放电时为负）。直流稳态 $i_C=0$，电容相当于开路。',
        en: 'Voltage cannot jump; current may be positive or negative (negative while discharging). In DC steady state $i_C=0$, so the capacitor is an open circuit.',
        ja: '電圧は急変できず、電流は正負どちらも取り得ます（放電時は負）。直流定常では $i_C=0$ で開放と同じです。',
        ko: '전압은 갑자기 변하지 못하고, 전류는 양수도 음수도 될 수 있습니다(방전 시 음수). 직류 정상 상태에서 $i_C=0$이므로 열린 회로와 같습니다.',
      },
    },
    {
      title: { zh: 'RC 时间常数与充放电', en: 'RC time constant and charging', ja: 'RC 時定数と充放電', ko: 'RC 시정수와 충방전' },
      tex: String.raw`\tau=RC,\qquad v_C(t)=V_S\left(1-e^{-t/\tau}\right)\quad\text{(charging from 0)}`,
      note: {
        zh: '$1\\tau$ 充到终值的 63.2%，$5\\tau$ 约 99.3%；放电为 $V_0e^{-t/\\tau}$，其中 $R$ 取电容看到的戴维南等效电阻。',
        en: '$1\\tau$ reaches 63.2% of the final change and $5\\tau$ about 99.3%; discharge is $V_0e^{-t/\\tau}$. Use the Thevenin resistance seen by the capacitor for $R$.',
        ja: '$1\\tau$ で最終値の 63.2%、$5\\tau$ で約 99.3% に達します。放電は $V_0e^{-t/\\tau}$ で、$R$ にはコンデンサから見たテブナン等価抵抗を使います。',
        ko: '$1\\tau$에서 최종값의 63.2%, $5\\tau$에서 약 99.3%에 도달합니다. 방전은 $V_0e^{-t/\\tau}$이며, $R$은 커패시터에서 본 테브난 등가 저항입니다.',
      },
    },
    {
      title: { zh: '容抗与截止频率', en: 'Reactance and corner frequency', ja: 'リアクタンスと遮断周波数', ko: '리액턴스와 차단 주파수' },
      tex: String.raw`X_C=\frac{1}{2\pi fC},\qquad f_c=\frac{1}{2\pi RC}`,
      note: {
        zh: '电流超前电压 90°；$f=0$ 时容抗无穷大（隔直），$f=f_c$ 时一阶 RC 输出为 0.707、相移 −45°。',
        en: 'Current leads voltage by 90°; at $f=0$ the reactance is infinite (DC blocked), and at $f=f_c$ a first-order RC output is 0.707 with −45° phase.',
        ja: '電流は電圧より 90° 進みます。$f=0$ ではリアクタンスが無限大（直流遮断）、$f=f_c$ では 1 次 RC の出力が 0.707、位相が −45° になります。',
        ko: '전류가 전압보다 90° 앞섭니다. $f=0$에서 리액턴스는 무한대(직류 차단)이고, $f=f_c$에서 1차 RC 출력은 0.707, 위상은 −45°입니다.',
      },
    },
    {
      title: { zh: '储能与串并联', en: 'Stored energy, series and parallel', ja: '蓄積エネルギーと直並列', ko: '저장 에너지와 직병렬' },
      tex: String.raw`W=\frac{1}{2}CV^2=\frac{Q^2}{2C},\qquad C_p=\sum C_i,\qquad \frac{1}{C_s}=\sum\frac{1}{C_i}`,
      note: {
        zh: '并联容量相加；串联容量减小，电压按容量反比分配，实际电解串联需加均压电阻。',
        en: 'Parallel capacitances add; series capacitance shrinks and voltage divides inversely with capacitance — real electrolytics in series need balancing resistors.',
        ja: '並列は容量が加算され、直列は容量が減って電圧が容量に反比例して分かれます。実際の電解を直列にするときは均圧抵抗が必要です。',
        ko: '병렬은 용량이 더해지고, 직렬은 용량이 줄며 전압이 용량에 반비례해 나뉩니다. 실제 전해 커패시터를 직렬로 쓸 때는 균등 저항이 필요합니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '整流滤波', en: 'Rectifier smoothing', ja: '整流後の平滑化', ko: '정류 평활' },
      text: {
        zh: '桥式整流后的脉动直流靠大容量电解电容“填谷”平滑：二极管只在峰值附近导通，电容在其余时间向负载放电。线性稳压电源中常按 $R_LC\\ge(3\\sim5)T/2$ 选滤波电容，例如 12 V/0.5 A 负载用 2200 µF/35 V。',
        en: 'After a bridge rectifier, a large electrolytic capacitor fills the valleys of the pulsating DC: the diodes conduct only near the peaks while the capacitor feeds the load the rest of the time. Linear supplies size it by $R_LC\\ge(3\\sim5)T/2$; for a 12 V, 0.5 A load that suggests about 2200 µF at 35 V.',
        ja: 'ブリッジ整流後の脈動直流は、大容量の電解コンデンサが谷を埋めて平滑化します。ダイオードはピーク付近だけ導通し、それ以外の時間はコンデンサが負荷へ放電します。リニア電源では $R_LC\\ge(3\\sim5)T/2$ を目安に選び、12 V・0.5 A の負荷なら 2200 µF/35 V 程度です。',
        ko: '브리지 정류 후의 맥동 직류는 대용량 전해 커패시터가 골짜기를 메워 평활하게 만듭니다. 다이오드는 피크 근처에서만 도통하고 나머지 시간에는 커패시터가 부하에 방전합니다. 리니어 전원에서는 $R_LC\\ge(3\\sim5)T/2$로 용량을 잡으며, 12 V·0.5 A 부하라면 약 2200 µF/35 V를 씁니다.',
      },
    },
    {
      title: { zh: '耦合与隔直', en: 'Coupling and DC blocking', ja: '結合と直流遮断', ko: '결합과 직류 차단' },
      text: {
        zh: '多级放大器中，耦合电容串联在两级之间，把前级的直流偏置挡住，同时让交流信号通过。它的容量必须与后级输入电阻一起考虑，否则低频截止频率 $f_L=\\frac{1}{2\\pi R_{in}C}$ 太高，低音会被削弱。',
        en: 'In a multistage amplifier, a coupling capacitor sits between stages to block the previous stage’s DC bias while letting the AC signal through. Its value must be chosen with the next stage’s input resistance, or the low-frequency cutoff $f_L=\\frac{1}{2\\pi R_{in}C}$ climbs and bass notes get thin.',
        ja: '多段増幅器では、段間に直列に入れた結合コンデンサが前段の直流バイアスを遮り、交流信号だけを通します。容量は次段の入力抵抗とセットで決めないと、低域遮断周波数 $f_L=\\frac{1}{2\\pi R_{in}C}$ が高くなり低音が痩せます。',
        ko: '다단 증폭기에서는 단 사이에 직렬로 넣은 결합 커패시터가 앞 단의 직류 바이어스를 막고 교류 신호만 통과시킵니다. 용량은 다음 단 입력 저항과 함께 정해야 하며, 그렇지 않으면 저역 차단 주파수 $f_L=\\frac{1}{2\\pi R_{in}C}$가 높아져 저음이 얇아집니다.',
      },
    },
    {
      title: { zh: '旁路与去耦', en: 'Bypass and decoupling', ja: 'バイパスとデカップリング', ko: '바이패스와 디커플링' },
      text: {
        zh: '发射极旁路电容与 $R_E$ 并联，让交流信号绕过电阻，避免交流增益被拉低；数字芯片电源引脚旁通常放 0.1 µF 陶瓷电容（大芯片再并 10 µF 储能电容），就近提供开关瞬间的电流，抑制电源轨上的高频噪声。',
        en: 'An emitter bypass capacitor parallels $R_E$ so the AC signal skips the resistor and keeps its gain. Beside a digital IC’s supply pin, a 0.1 µF ceramic (plus a 10 µF bulk capacitor on bigger chips) supplies switching current locally and keeps high-frequency noise off the supply rail.',
        ja: 'エミッタバイパスコンデンサを $R_E$ に並列に入れると、交流信号が抵抗を避けて通り、利得の低下を防げます。ディジタル IC の電源ピンの横には 0.1 µF のセラミック（大きなチップには 10 µF のバルクも）を置き、スイッチングの瞬間電流をその場で供給して電源ラインの高周波ノイズを抑えます。',
        ko: '이미터 바이패스 커패시터를 $R_E$와 병렬로 두면 교류 신호가 저항을 우회해 이득이 떨어지지 않습니다. 디지털 IC 전원 핀 옆에는 0.1 µF 세라믹(큰 칩에는 10 µF 벌크도 병렬)을 두어 스위칭 순간 전류를 현장에서 공급하고 전원 레일의 고주파 잡음을 억제합니다.',
      },
    },
    {
      title: { zh: '定时、储能与存储', en: 'Timing, energy storage and memory', ja: 'タイミング・蓄電・メモリ', ko: '타이밍, 에너지 저장, 메모리' },
      text: {
        zh: 'RC 充放电时间决定 555 单稳态脉宽 $t_w\\approx1.1RC$ 和多谐振荡周期；闪光灯、超级电容后备电源利用 $\\frac12CV^2$ 储能；DRAM 的每一位用一个晶体管加一个电容存电荷，依靠定时刷新维持数据。',
        en: 'RC charge and discharge times set the 555 monostable pulse $t_w\\approx1.1RC$ and astable period. Camera flashes and supercapacitor backup supplies exploit $\\frac12CV^2$ energy storage, while each DRAM bit stores its data as charge on one tiny capacitor with one transistor, refreshed periodically.',
        ja: 'RC の充放電時間は 555 の単安定パルス幅 $t_w\\approx1.1RC$ や無安定発振の周期を決めます。フラッシュやスーパーキャパシタのバックアップ電源は $\\frac12CV^2$ の蓄えを使い、DRAM は 1 ビットを 1 個のトランジスタと 1 個の小さなコンデンサの電荷として保持し、定期的にリフレッシュします。',
        ko: 'RC 충방전 시간은 555 단안정 펄스 폭 $t_w\\approx1.1RC$와 비안정 발진 주기를 정합니다. 카메라 플래시와 슈퍼커패시터 백업 전원은 $\\frac12CV^2$ 에너지 저장을 이용하고, DRAM은 1비트를 트랜지스터 하나와 작은 커패시터 하나의 전하로 저장하며 주기적으로 리프레시합니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '电解电容反接或超压', en: 'Reversing or overvolting an electrolytic', ja: '電解コンデンサの逆接続・過電圧', ko: '전해 커패시터의 역접속·과전압' },
      text: {
        zh: '铝电解和钽电容有极性，外壳色带标的是负极；反接或超过额定电压会发热、鼓包甚至爆裂。上电前核对丝印“+”与色带，并让工作电压不超过额定值的 70%–80%。',
        en: 'Aluminum and tantalum electrolytics are polarized; the stripe marks the negative terminal. Reverse bias or overvoltage makes them heat, bulge and sometimes burst. Check the “+” silkscreen against the stripe before power-up, and keep the working voltage below roughly 70–80% of the rating.',
        ja: 'アルミ電解やタンタルは極性があり、外装の帯は負極を示します。逆接続や定格超過は発熱、膨張、最悪の場合は破裂につながります。電源投入前にシルクの「+」と帯を確認し、動作電圧は定格の 70〜80% 以下に抑えましょう。',
        ko: '알루미늄 전해와 탄탈륨은 극성이 있고 케이스 띠가 음극을 표시합니다. 역방향 또는 정격 초과는 발열, 부풀음, 심하면 파열로 이어집니다. 전원을 넣기 전에 실크의 ‘+’와 띠를 확인하고, 동작 전압은 정격의 70~80% 이하로 유지하세요.',
      },
    },
    {
      title: { zh: '耦合电容容量太小', en: 'Coupling capacitor too small', ja: '結合コンデンサの容量不足', ko: '결합 커패시터 용량 부족' },
      text: {
        zh: '只盯着“隔直”，忘了耦合电容与后级输入电阻构成高通：容量太小会让低频截止频率升高，低音和慢变信号被衰减，还带来相位超前。先写出 $f_L=\\frac{1}{2\\pi(R_s+R_{in})C}$ 再选容量。',
        en: 'Do not focus only on blocking DC: the coupling capacitor and the next stage’s input resistance form a high-pass filter. Too small a value pushes the low-frequency cutoff up, attenuating bass and slow signals while adding phase lead. Write $f_L=\\frac{1}{2\\pi(R_s+R_{in})C}$ first, then pick the value.',
        ja: '直流を遮ることだけに気を取られると、結合コンデンサと次段の入力抵抗がハイパスフィルタを作ることが抜けます。容量が小さすぎると低域遮断周波数が上がり、低音やゆっくりした信号が減衰し、位相進みも加わります。まず $f_L=\\frac{1}{2\\pi(R_s+R_{in})C}$ を書いてから容量を決めます。',
        ko: '직류 차단에만 신경 쓰면 결합 커패시터와 다음 단 입력 저항이 고역 통과 필터를 이룬다는 점을 놓칩니다. 용량이 너무 작으면 저역 차단 주파수가 올라가 저음과 느린 신호가 줄고 위상 앞섬이 생깁니다. 먼저 $f_L=\\frac{1}{2\\pi(R_s+R_{in})C}$를 쓴 뒤 용량을 정하세요.',
      },
    },
    {
      title: { zh: '以为两只电容串联耐压一定翻倍', en: 'Assuming series capacitors automatically double the rating', ja: '直列にすれば耐圧が必ず 2 倍になるという誤解', ko: '직렬로 연결하면 내압이 무조건 두 배라는 착각' },
      text: {
        zh: '理想情况下两只相同电容串联耐压翻倍，但实际电容容量和漏电流不一致，直流电压会按漏电阻分压，某只可能先超压击穿。串联电解电容时每只并联一只阻值相同的均压电阻，并留足余量。',
        en: 'Ideally, two equal capacitors in series double the voltage rating, but real parts differ in capacitance and leakage, and DC voltage divides according to leakage resistance; one part can exceed its rating and fail. When series-stacking electrolytics, add an equal balancing resistor across each and keep margin.',
        ja: '理想的には同じ容量の 2 本を直列にすれば耐圧は 2 倍ですが、実物は容量も漏れもばらつき、直流電圧は漏れ抵抗の比で分圧されるため、片方だけが定格を超えて壊れることがあります。電解を直列にするときは各コンデンサに同じ値の均圧抵抗を並列に入れ、余裕も確保します。',
        ko: '이상적으로는 같은 커패시터 두 개를 직렬로 하면 내압이 두 배가 되지만, 실제 부품은 용량과 누설이 달라 직류 전압이 누설 저항 비율로 나뉘므로 한쪽만 정격을 넘어 고장 날 수 있습니다. 전해 커패시터를 직렬로 쌓을 때는 각각에 같은 값의 균등 저항을 병렬로 달고 여유를 충분히 두세요.',
      },
    },
    {
      title: { zh: '忽略直流偏压、温度与浪涌电流', en: 'Ignoring DC bias, temperature and inrush current', ja: '直流バイアス・温度・突入電流の見落とし', ko: '직류 바이어스, 온도, 돌입 전류 간과' },
      text: {
        zh: '小体积陶瓷电容（如 Y5V、X7R）在接近额定直流偏压下实际容量可能只剩标称值的一半甚至更少，温度也会改变容量；大电容上电瞬间近似短路，产生很大的浪涌电流，需软启动或 NTC 抑制。选型要看实际工况曲线，而不是只读标签。',
        en: 'Small ceramic capacitors (Y5V, X7R) can drop to half their nominal capacitance or less near their DC voltage rating, and temperature shifts it too. A large capacitor looks almost like a short at power-up and draws a big inrush current, so supplies need soft-start or an NTC limiter. Design from the actual bias and temperature curves, not just the printed code.',
        ja: '小型セラミック（Y5V や X7R）は定格直流電圧に近いバイアスで公称容量の半分以下になることがあり、温度でも容量が変わります。大容量コンデンサは電源投入直後にほぼ短絡に見えて大きな突入電流が流れるため、ソフトスタートや NTC で抑えます。印字だけでなく実際のバイアス・温度特性を見て選びます。',
        ko: '작은 세라믹(Y5V, X7R)은 정격 직류 전압에 가까운 바이어스에서 공칭 용량의 절반 이하로 줄 수 있고 온도도 용량을 바꿉니다. 큰 커패시터는 전원 투입 순간 거의 단락처럼 보여 큰 돌입 전류가 흐르므로 소프트 스타트나 NTC로 억제합니다. 인쇄된 코드만 보지 말고 실제 바이어스·온도 곡선을 보고 고르세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '换路定则：$v_C(0^+)=v_C(0^-)$，电容电压不能突变；直流稳态电容开路（$i_C=0$），画直流通路时先把它拿掉。',
      '三要素法：$v(t)=v(\\infty)+[v(0^+)-v(\\infty)]e^{-t/\\tau}$，$\\tau=RC$ 中 $R$ 是从电容两端看进去的戴维南等效电阻。',
      '电容串并联与电阻相反：并联 $C_p=C_1+C_2$，串联 $1/C_s=1/C_1+1/C_2$；串联时电压按容量反比分配。',
      '容抗 $X_C=1/(\\omega C)$，电流超前 90°；$\\tau=RC$ 与 $f_c=1/(2\\pi RC)$ 是一体两面，$1\\tau$ 对应 63.2%。',
    ],
    en: [
      'Switching rule: $v_C(0^+)=v_C(0^-)$; capacitor voltage cannot jump. In DC steady state a capacitor is an open circuit ($i_C=0$), so remove it when drawing the DC path.',
      'Three-element solution: $v(t)=v(\\infty)+[v(0^+)-v(\\infty)]e^{-t/\\tau}$, where $R$ in $\\tau=RC$ is the Thevenin resistance seen from the capacitor terminals.',
      'Capacitors combine opposite to resistors: parallel $C_p=C_1+C_2$, series $1/C_s=1/C_1+1/C_2$; series voltage divides inversely with capacitance.',
      'Reactance $X_C=1/(\\omega C)$ with current leading by 90°; $\\tau=RC$ and $f_c=1/(2\\pi RC)$ are two views of one number, and $1\\tau$ means 63.2%.',
    ],
    ja: [
      '初期値の法則：$v_C(0^+)=v_C(0^-)$ で、コンデンサ電圧は急変しません。直流定常では開放（$i_C=0$）なので、直流通路を描くときは取り除きます。',
      '三要素法：$v(t)=v(\\infty)+[v(0^+)-v(\\infty)]e^{-t/\\tau}$。$\\tau=RC$ の $R$ はコンデンサ端子から見たテブナン等価抵抗です。',
      'コンデンサの接続は抵抗と逆：並列 $C_p=C_1+C_2$、直列 $1/C_s=1/C_1+1/C_2$。直列では電圧が容量に反比例して分かれます。',
      'リアクタンス $X_C=1/(\\omega C)$ で電流が 90° 進みます。$\\tau=RC$ と $f_c=1/(2\\pi RC)$ は同じ関係の表裏で、$1\\tau$ は 63.2% に対応します。',
    ],
    ko: [
      '초기값 법칙: $v_C(0^+)=v_C(0^-)$이며 커패시터 전압은 갑자기 변하지 않습니다. 직류 정상 상태에서 커패시터는 열린 회로($i_C=0$)이므로 직류 경로를 그릴 때는 빼고 봅니다.',
      '삼요소법: $v(t)=v(\\infty)+[v(0^+)-v(\\infty)]e^{-t/\\tau}$에서 $\\tau=RC$의 $R$은 커패시터 단자에서 본 테브난 등가 저항입니다.',
      '커패시터 연결은 저항과 반대입니다. 병렬 $C_p=C_1+C_2$, 직렬 $1/C_s=1/C_1+1/C_2$이며, 직렬에서는 전압이 용량에 반비례해 나뉩니다.',
      '리액턴스 $X_C=1/(\\omega C)$이고 전류가 90° 앞섭니다. $\\tau=RC$와 $f_c=1/(2\\pi RC)$는 같은 관계의 두 얼굴이며 $1\\tau$는 63.2%에 해당합니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '10 V 直流电源经 10 kΩ 电阻给初始电压为 0 的 100 µF 电容充电，1 s 后电容两端电压约为？',
        en: 'A 10 V DC source charges an initially uncharged 100 µF capacitor through a 10 kΩ resistor. After 1 s the capacitor voltage is about:',
        ja: '10 V の直流電源から 10 kΩ の抵抗を通して、初期電圧 0 V の 100 µF コンデンサを充電します。1 s 後のコンデンサ電圧はおよそ？',
        ko: '10 V 직류 전원이 10 kΩ 저항을 통해 초기 전압 0 V인 100 µF 커패시터를 충전합니다. 1 s 후 커패시터 전압은 약 얼마일까요?',
      },
      options: {
        zh: ['3.68 V', '6.32 V', '10 V', '0 V'],
        en: ['3.68 V', '6.32 V', '10 V', '0 V'],
        ja: ['3.68 V', '6.32 V', '10 V', '0 V'],
        ko: ['3.68 V', '6.32 V', '10 V', '0 V'],
      },
      answer: 1,
      explain: {
        zh: '$\\tau=RC=10\\ \\text{kΩ}\\times100\\ \\mu\\text{F}=1\\ \\text{s}$，$v_C=10(1-e^{-1})\\approx10\\times0.632=6.32\\ \\text{V}$。3.68 V 是电阻上的压降 $10-6.32$；10 V 要等到约 $5\\tau=5\\ \\text{s}$ 才近似达到，1 s 时远未充满。',
        en: '$\\tau=RC=10\\ \\text{kΩ}\\times100\\ \\mu\\text{F}=1\\ \\text{s}$, so $v_C=10(1-e^{-1})\\approx10\\times0.632=6.32\\ \\text{V}$. The 3.68 V option is the resistor drop $10-6.32$; 10 V is reached only after about $5\\tau=5\\ \\text{s}$, so the capacitor is far from full at 1 s.',
        ja: '$\\tau=RC=10\\ \\text{kΩ}\\times100\\ \\mu\\text{F}=1\\ \\text{s}$ なので、$v_C=10(1-e^{-1})\\approx10\\times0.632=6.32\\ \\text{V}$ です。3.68 V は抵抗の電圧降下 $10-6.32$ で、10 V に近づくのは約 $5\\tau=5\\ \\text{s}$ 後です。1 s ではまだ十分に充電されていません。',
        ko: '$\\tau=RC=10\\ \\text{kΩ}\\times100\\ \\mu\\text{F}=1\\ \\text{s}$이므로 $v_C=10(1-e^{-1})\\approx10\\times0.632=6.32\\ \\text{V}$입니다. 3.68 V는 저항 양단 전압 $10-6.32$이고, 10 V는 약 $5\\tau=5\\ \\text{s}$가 지나야 도달하므로 1 s 시점에는 아직 충분히 충전되지 않았습니다.',
      },
    },
    {
      question: {
        zh: '两只相同的 100 µF/25 V 电解电容串联（理想均压），总电容与耐压约为？',
        en: 'Two identical 100 µF/25 V electrolytic capacitors are connected in series (ideal voltage sharing). The total capacitance and voltage rating are about:',
        ja: '同じ 100 µF/25 V の電解コンデンサ 2 本を直列にしました（理想的に均等分圧）。合成容量と耐圧はおよそ？',
        ko: '같은 100 µF/25 V 전해 커패시터 두 개를 직렬로 연결했습니다(이상적 균등 분압). 전체 용량과 내압은 약 얼마일까요?',
      },
      options: {
        zh: ['200 µF / 25 V', '100 µF / 50 V', '50 µF / 25 V', '50 µF / 50 V'],
        en: ['200 µF / 25 V', '100 µF / 50 V', '50 µF / 25 V', '50 µF / 50 V'],
        ja: ['200 µF / 25 V', '100 µF / 50 V', '50 µF / 25 V', '50 µF / 50 V'],
        ko: ['200 µF / 25 V', '100 µF / 50 V', '50 µF / 25 V', '50 µF / 50 V'],
      },
      answer: 3,
      explain: {
        zh: '串联等效 $C_s=(100\\times100)/(100+100)=50\\ \\mu\\text{F}$，容量减半；理想均压时每只承担 25 V，总耐压 50 V。200 µF/25 V 是并联的结果；实际电解电容漏电不同，仍需并均压电阻。',
        en: 'Series gives $C_s=100\\times100/(100+100)=50\\ \\mu\\text{F}$, half the capacitance; with ideal sharing each part holds 25 V, so the rating doubles to 50 V. 200 µF/25 V would be the parallel result. Real electrolytics differ in leakage, so balancing resistors are still needed.',
        ja: '直列の合成容量は $C_s=100\\times100/(100+100)=50\\ \\mu\\text{F}$ で半分になります。理想的に均等分圧されれば各 25 V なので、耐圧は 50 V になります。200 µF/25 V は並列の場合です。実物は漏れがばらつくため、均圧抵抗はやはり必要です。',
        ko: '직렬 합성 용량은 $C_s=100\\times100/(100+100)=50\\ \\mu\\text{F}$로 절반이 됩니다. 이상적으로 균등 분압되면 각각 25 V이므로 내압은 50 V가 됩니다. 200 µF/25 V는 병렬 결과입니다. 실제 전해 커패시터는 누설이 달라 균등 저항이 여전히 필요합니다.',
      },
    },
    {
      question: {
        zh: '10 µF 电容接在 50 Hz 正弦交流上，其容抗约为？',
        en: 'A 10 µF capacitor is connected across a 50 Hz sinusoidal AC source. Its reactance is about:',
        ja: '10 µF のコンデンサを 50 Hz の正弦波交流につなぎました。リアクタンスはおよそ？',
        ko: '10 µF 커패시터를 50 Hz 정현파 교류에 연결했습니다. 리액턴스는 약 얼마일까요?',
      },
      options: {
        zh: ['318 Ω', '31.8 Ω', '3.18 kΩ', '0 Ω'],
        en: ['318 Ω', '31.8 Ω', '3.18 kΩ', '0 Ω'],
        ja: ['318 Ω', '31.8 Ω', '3.18 kΩ', '0 Ω'],
        ko: ['318 Ω', '31.8 Ω', '3.18 kΩ', '0 Ω'],
      },
      answer: 0,
      explain: {
        zh: '$X_C=1/(2\\pi fC)=1/(2\\pi\\times50\\times10\\times10^{-6})\\approx318\\ \\Omega$。31.8 Ω 差了一个数量级，3.18 kΩ 多乘了 10；0 Ω 是理想电感在直流下的表现，电容在直流下容抗无穷大（开路）。',
        en: '$X_C=1/(2\\pi fC)=1/(2\\pi\\times50\\times10\\times10^{-6})\\approx318\\ \\Omega$. 31.8 Ω is off by a factor of ten, and 3.18 kΩ is ten times too large; 0 Ω is what an ideal inductor shows at DC, whereas a capacitor is an open circuit at DC.',
        ja: '$X_C=1/(2\\pi fC)=1/(2\\pi\\times50\\times10\\times10^{-6})\\approx318\\ \\Omega$ です。31.8 Ω は 1 桁小さく、3.18 kΩ は 10 倍大きすぎます。0 Ω は理想インダクタの直流での値で、コンデンサは直流ではリアクタンスが無限大（開放）です。',
        ko: '$X_C=1/(2\\pi fC)=1/(2\\pi\\times50\\times10\\times10^{-6})\\approx318\\ \\Omega$입니다. 31.8 Ω은 한 자릿수 작고, 3.18 kΩ은 10배 너무 큽니다. 0 Ω은 이상적인 인덕터가 직류에서 보이는 값이며, 커패시터는 직류에서 리액턴스가 무한대(열린 회로)입니다.',
      },
    },
  ],
  related: ['resistor', 'inductor', 'diode', 'voltage-regulator', 'timer-555'],
  lab: { engine: 'capacitor' },
  model3d: { kind: 'radial', label: '470 µF 25 V', bodyColor: '#20304a', accent: '#e8e2d0', pins: 2 },
  sources: [
    '模拟电子技术 · 第一章 绪论 / 电路基础（电容元件）',
    '模拟电子技术 · 第二章 运算放大器（积分与微分电路中的电容）',
    '模拟电子技术 · 第十章 信号处理与信号产生电路（RC 滤波与时间常数）',
    '模拟电子技术 · 第十一章 直流稳压电源（滤波与去耦电容）',
    '核心讲义 · 模电 七、直流稳压电源；八、信号处理与信号产生',
  ],
};

export default capacitor;
