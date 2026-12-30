import type { ComponentDoc } from '../../types';

const transformer: ComponentDoc = {
  id: 'transformer',
  course: 'analog',
  category: 'passive',
  chapter: 'analog-11',
  order: 4,
  level: 'beginner',
  name: { zh: '变压器', en: 'Transformer', ja: '変圧器（トランス）', ko: '변압기(트랜스)' },
  alias: { zh: '电源变压器 / 铁芯变压器 / 降压变压器', en: 'Xfmr / Power transformer / Isolation transformer', ja: 'トランス / 電源トランス / 絶縁トランス', ko: '트랜스 / 전원 변압기 / 절연 변압기' },
  symbol: 'transformer',
  tagline: {
    zh: '靠“变化的磁场”隔空传能的交流搬运工：按匝数比升降电压，同时把电流和阻抗按反比“换算”。',
    en: 'An AC energy shuttle that works through a changing magnetic field: it steps voltage up or down by turns ratio while scaling current and impedance inversely.',
    ja: '「変化する磁界」で離れた巻線にエネルギーを運ぶ交流の運搬役。巻数比で電圧を上下させ、電流とインピーダンスを逆比で換算します。',
    ko: '‘변하는 자기장’으로 떨어진 권선에 에너지를 옮기는 교류 운반꾼. 권수비로 전압을 올리거나 내리며 전류와 임피던스를 반비례로 바꿉니다.',
  },
  analogy: {
    zh: '把变压器想成两个隔空咬合的齿轮：原边线圈是小齿轮，副边线圈是大齿轮，中间的磁场就是传动带。小齿轮转 18 圈，大齿轮才转 1 圈（220 V 降到 12 V），但大齿轮上的力矩（电流）却是小齿轮的 18 倍——电压降多少倍，电流就升多少倍，功率基本守恒。不过这套“齿轮”只有在你来回蹬踏板（交流）时才传力：如果只往一个方向死劲踩住（直流），齿轮一动不动，副边什么也得不到。',
    en: 'Picture two meshing gears linked through the air: the primary is a small gear, the secondary a large one, and the magnetic field is the belt between them. Eighteen turns of the small gear produce one turn of the large gear (220 V down to 12 V), yet torque on the large gear is eighteen times larger — voltage drops by a factor, current rises by the same factor, and power is roughly conserved. But this gearbox only transmits when you pedal back and forth (AC); push steadily in one direction (DC) and nothing moves, so the secondary gets nothing.',
    ja: '変圧器を、離れてかみ合う 2 つの歯車だと考えてください。一次側が小さな歯車、二次側が大きな歯車で、その間の磁界がベルトの役割です。小さな歯車が 18 回転すると大きな歯車は 1 回転（220 V が 12 V に降圧）しますが、大きな側の力（電流）は 18 倍になります。電圧が下がる倍率と同じだけ電流が増え、電力はほぼ保存されます。ただしこの歯車はペダルを往復で踏む（交流）ときだけ力を伝えます。一定方向に踏み続ける（直流）と回らず、二次側には何も出ません。',
    ko: '변압기를 공중에서 맞물린 두 톱니바퀴라고 생각해 보세요. 1차가 작은 톱니, 2차가 큰 톱니이고, 그 사이의 자기장이 벨트 역할을 합니다. 작은 톱니가 18바퀴 돌면 큰 톱니는 1바퀴 돌아(220 V가 12 V로 강압) 큰 쪽의 힘(전류)은 18배가 됩니다. 전압이 줄어든 배율만큼 전류가 늘어나 전력은 거의 보존됩니다. 다만 이 톱니바퀴는 페달을 앞뒤로 번갈아 밟을 때(교류)만 힘을 전달합니다. 한 방향으로 계속 누르면(직류) 돌지 않아 2차에는 아무것도 나오지 않습니다.',
  },
  overview: {
    zh: '变压器是用符号 T 表示的磁耦合器件，由绕在同一铁芯上的原边（初级）和副边（次级）两个或多个线圈组成。原边接交流电源，变化的电流在铁芯中产生交变磁通，磁通穿过副边线圈感应出交流电压；理想情况下电压比等于匝数比 $V_1/V_2=N_1/N_2$，电流比则是倒数 $I_1/I_2=N_2/N_1$，输入输出功率守恒。它能把 220 V 市电降到 12 V 供整流稳压，也能把电压升高以减少远距离输电的线路损耗，还能做 1:1 电气隔离和阻抗匹配。变压器只对交流有效，接直流副边没有输出（长时间还会烧毁线圈），频率、铁芯和匝数共同决定磁通，不能随意把 50 Hz 与 60 Hz 或 110 V 与 220 V 的变压器混用；实际变压器还有铜损、铁损和漏磁，满载温升与绝缘安规都必须留有裕量。',
    en: 'A transformer is a magnetically coupled device (symbol T) made of two or more coils — primary and secondary — wound on a shared iron or ferrite core. The primary takes AC; its changing current drives an alternating flux through the core, and that flux induces an AC voltage in the secondary. Ideally the voltage ratio equals the turns ratio, $V_1/V_2=N_1/N_2$, while the current ratio is its inverse, $I_1/I_2=N_2/N_1$, so input and output power are conserved. Transformers step 220 V mains down to 12 V for rectification and regulation, step voltage up to cut transmission losses on power lines, and provide 1:1 isolation or impedance matching. They work only on AC: DC gives no secondary output and eventually overheats the winding, and because flux depends on voltage, frequency and turns, a 50 Hz or 60 Hz part cannot be freely moved between 110 V and 220 V systems. Real units have copper and iron losses, leakage flux, temperature rise and safety insulation limits that all need margin.',
    ja: '変圧器は T で表す磁気結合素子で、共通の鉄心やフェライトコアに巻いた一次側と二次側（さらに複数の巻線）からなります。一次側に交流を加えると、変化する電流が鉄心に交番磁束を作り、その磁束が二次巻線に交流電圧を誘導します。理想的には電圧比は巻数比 $V_1/V_2=N_1/N_2$、電流比はその逆数 $I_1/I_2=N_2/N_1$ で、入出力電力は保存されます。220 V の商用電源を 12 V に下げて整流・安定化に渡したり、電圧を上げて遠距離送電の線路損失を減らしたり、1:1 の絶縁やインピーダンス整合にも使います。交流にしか効かず、直流では二次出力が出ず、長時間続けば巻線が過熱します。磁束は電圧・周波数・巻数で決まるため、50 Hz と 60 Hz、110 V と 220 V の製品を勝手に流用できません。実物には銅損・鉄損・漏れ磁束・温度上昇・絶縁の安全規格があり、余裕が必要です。',
    ko: '변압기는 기호 T로 나타내는 자기 결합 부품으로, 하나의 철심이나 페라이트 코어에 감은 1차측과 2차측(또는 그 이상의 권선)으로 이루어집니다. 1차측에 교류를 가하면 변하는 전류가 철심에 교번 자속을 만들고, 그 자속이 2차 권선에 교류 전압을 유도합니다. 이상적으로 전압비는 권수비 $V_1/V_2=N_1/N_2$이고 전류비는 그 역수 $I_1/I_2=N_2/N_1$이어서 입력과 출력 전력은 보존됩니다. 220 V 상용 전원을 12 V로 낮춰 정류·안정화 회로에 넘기고, 전압을 높여 장거리 송전의 선로 손실을 줄이며, 1:1 전기적 절연이나 임피던스 정합에도 씁니다. 교류에만 동작해 직류에서는 2차 출력이 없고 오래 두면 권선이 과열됩니다. 자속은 전압·주파수·권수로 정해지므로 50 Hz와 60 Hz, 110 V와 220 V 제품을 함부로 바꿔 쓸 수 없습니다. 실제 부품에는 동손·철손·누설 자속·온도 상승·절연 안전 규격이 있어 여유가 필요합니다.',
  },
  principle: [
    {
      title: { zh: '① 互感与电磁感应：为什么必须是交流', en: '① Mutual induction: why it must be AC', ja: '① 相互誘導：なぜ交流でなければならないか', ko: '① 상호 유도: 왜 교류여야 하는가' },
      text: {
        zh: '原边通入交流电流 $i_1$ 时，它在铁芯中激发交变磁通 $\\Phi$。由于原、副边绕在同一磁路上，几乎同一磁通同时穿过两个线圈；根据法拉第定律，每匝感应电动势 $e=-\\mathrm{d}\\Phi/\\mathrm{d}t$，$N_2$ 匝串联得到 $e_2=-N_2\\,\\mathrm{d}\\Phi/\\mathrm{d}t$。可见关键不是“有磁通”，而是“磁通在变化”：加恒定直流时磁通恒定，$\\mathrm{d}\\Phi/\\mathrm{d}t=0$，副边感应电压为零（只在开关瞬间有一下冲击）。对正弦磁通，有效值满足 $E=4.44fN\\Phi_m$（$\\Phi_m$ 为磁通峰值，单位 Wb），频率和匝数固定时，铁芯磁通由所加电压决定：电压升高或频率降低都会让磁通增大，磁芯就可能饱和。',
        en: 'An AC current $i_1$ in the primary drives an alternating flux $\\Phi$ through the core. Since both windings share the same magnetic path, nearly the same flux links both coils; by Faraday’s law each turn has induced EMF $e=-\\mathrm{d}\\Phi/\\mathrm{d}t$, and $N_2$ series turns give $e_2=-N_2\\,\\mathrm{d}\\Phi/\\mathrm{d}t$. The key is not merely having flux but having changing flux: with steady DC, flux is constant, $\\mathrm{d}\\Phi/\\mathrm{d}t=0$, and the secondary voltage is zero (only a brief kick at switch-on). For sinusoidal flux the RMS value obeys $E=4.44fN\\Phi_m$ ($\\Phi_m$ is peak flux in Wb), so at fixed frequency and turns the core flux is set by the applied voltage: raising voltage or lowering frequency raises flux and can saturate the core.',
        ja: '一次側に交流電流 $i_1$ を流すと、鉄心に交番磁束 $\\Phi$ が生まれます。一次と二次は同じ磁路を共有するので、ほぼ同じ磁束が両方の巻線を貫きます。ファラデーの法則により各巻線の誘導起電力は $e=-\\mathrm{d}\\Phi/\\mathrm{d}t$、$N_2$ 回巻きでは $e_2=-N_2\\,\\mathrm{d}\\Phi/\\mathrm{d}t$ です。大切なのは磁束があることではなく「磁束が変化すること」で、一定の直流では磁束が変わらず $\\mathrm{d}\\Phi/\\mathrm{d}t=0$ となって二次電圧はゼロです（投入瞬間に一瞬の衝撃があるだけ）。正弦波磁束では実効値が $E=4.44fN\\Phi_m$（$\\Phi_m$ は磁束の波高値、単位 Wb）を満たし、周波数と巻数が決まっていれば鉄心の磁束は印加電圧で決まります。電圧を上げるか周波数を下げると磁束が増え、磁心が飽和することがあります。',
        ko: '1차측에 교류 전류 $i_1$이 흐르면 철심에 교번 자속 $\\Phi$가 생깁니다. 1차와 2차는 같은 자로를 공유하므로 거의 같은 자속이 두 권선을 모두 지납니다. 패러데이 법칙에 따라 한 권선의 유도 기전력은 $e=-\\mathrm{d}\\Phi/\\mathrm{d}t$이고 $N_2$번 감으면 $e_2=-N_2\\,\\mathrm{d}\\Phi/\\mathrm{d}t$입니다. 핵심은 자속이 있는 것이 아니라 ‘자속이 변하는 것’이며, 일정한 직류에서는 자속이 변하지 않아 $\\mathrm{d}\\Phi/\\mathrm{d}t=0$이므로 2차 전압은 0입니다(투입 순간에 잠깐의 충격만 있음). 정현파 자속에서는 실효값이 $E=4.44fN\\Phi_m$($\\Phi_m$은 자속 최댓값, 단위 Wb)을 따르므로 주파수와 권수가 정해지면 철심 자속은 인가 전압이 정합니다. 전압을 올리거나 주파수를 낮추면 자속이 커져 자심이 포화될 수 있습니다.',
      },
    },
    {
      title: { zh: '② 匝数比决定电压，同名端决定相位', en: '② Turns ratio sets voltage, winding dots set phase', ja: '② 電圧は巻数比、位相は同名端で決まる', ko: '② 전압은 권수비, 위상은 권선 점이 정한다' },
      text: {
        zh: '理想变压器没有漏磁和绕组电阻，每一匝感应电压相同，因此 $V_1/N_1=V_2/N_2$，即 $V_1/V_2=N_1/N_2=n$。$n>1$ 为降压，$n<1$ 为升压，$N_1=N_2$ 则是 1:1 隔离。以 220 V→12 V 为例，$n=220/12\\approx18.33$，若原边 1100 匝，则每匝 0.2 V，副边只需 60 匝。电压比关系对瞬时值、峰值、有效值都成立（正弦稳态下），但相位要看同名端：绕组上标圆点的端子电位同相，副边电压既可以写成 $v_2=+\\frac{N_2}{N_1}v_1$，也可以写成反号，取决于你如何定义 $v_2$ 的参考方向。同名端对整流桥、双绕组并联和推挽电路至关重要。',
        en: 'An ideal transformer has no leakage and no winding resistance, and every turn links the same flux, so $V_1/N_1=V_2/N_2$, i.e. $V_1/V_2=N_1/N_2=n$. With $n>1$ it steps down, with $n<1$ it steps up, and $N_1=N_2$ gives 1:1 isolation. For 220 V to 12 V, $n=220/12\\approx18.33$; if the primary has 1100 turns that is 0.2 V per turn, so the secondary needs 60 turns. The ratio holds for instantaneous, peak and RMS values (in sinusoidal steady state), but phase depends on the winding dots: dotted terminals are in phase, so $v_2=+\\frac{N_2}{N_1}v_1$ or its negative depending on how $v_2$ is referenced. Dots matter for bridge rectifiers, paralleled windings and push-pull stages.',
        ja: '理想変圧器には漏れ磁束も巻線抵抗もなく、各巻線は同じ磁束を貫くので $V_1/N_1=V_2/N_2$、つまり $V_1/V_2=N_1/N_2=n$ です。$n>1$ なら降圧、$n<1$ なら昇圧、$N_1=N_2$ なら 1:1 の絶縁です。220 V から 12 V なら $n=220/12\\approx18.33$ で、一次が 1100 回巻きなら 1 巻あたり 0.2 V、二次は 60 回巻きで足ります。電圧比は正弦波定常状態で瞬時値・波高値・実効値のすべてに成り立ちますが、位相は同名端（ドット）で決まります。ドットのある端子同士は同相なので、$v_2$ の基準方向の取り方によって $v_2=+\\frac{N_2}{N_1}v_1$ またはその負号になります。同名端は整流ブリッジや並列巻線、プッシュプル回路で重要です。',
        ko: '이상적인 변압기는 누설도 권선 저항도 없고 모든 권선이 같은 자속을 쇄교하므로 $V_1/N_1=V_2/N_2$, 즉 $V_1/V_2=N_1/N_2=n$입니다. $n>1$이면 강압, $n<1$이면 승압, $N_1=N_2$이면 1:1 절연입니다. 220 V에서 12 V라면 $n=220/12\\approx18.33$이고, 1차가 1100번이면 권선당 0.2 V이므로 2차는 60번이면 됩니다. 전압비는 정현파 정상 상태에서 순간값·최댓값·실효값 모두에 성립하지만 위상은 권선 점(dot)으로 정해집니다. 점이 있는 단자끼리 동상이므로 $v_2$의 기준 방향을 어떻게 잡느냐에 따라 $v_2=+\\frac{N_2}{N_1}v_1$ 또는 그 음수가 됩니다. 점은 브리지 정류기, 병렬 권선, 푸시풀 회로에서 중요합니다.',
      },
    },
    {
      title: { zh: '③ 功率守恒、电流反比与阻抗反射', en: '③ Power conservation, inverse current and impedance reflection', ja: '③ 電力保存・電流の逆比・インピーダンス反射', ko: '③ 전력 보존, 전류 반비례, 임피던스 반사' },
      text: {
        zh: '理想变压器既不耗能也不储能（忽略励磁电流），所以输入功率等于输出功率：$V_1I_1=V_2I_2$（纯电阻负载或有功功率；正弦下一般写视在功率 $S_1=V_1I_1\\approx S_2=V_2I_2$）。于是电流与匝数成反比：$I_1/I_2=N_2/N_1=1/n$，升压必降流，降压必升流。副边接负载 $R_L$ 时，从原边看进去的等效电阻被“反射”为 $R_{in}=(N_1/N_2)^2R_L=n^2R_L$。例如上例 $n=18.33$，副边 12 Ω 负载（12 V 时 1 A）反射到原边约 $336\\times12\\approx4.03\\ \\text{kΩ}$，对应 220 V、约 54.5 mA，与 $V_1I_1=V_2I_2$ 一致。这个阻抗变换常用于音频输出变压器和射频匹配：把 8 Ω 扬声器通过适当匝数比变成放大器需要的数千欧负载。注意“反射”是理想模型，实际还有励磁电感与漏感。',
        en: 'An ideal transformer neither dissipates nor stores energy (magnetizing current ignored), so input power equals output power: $V_1I_1=V_2I_2$ (for a resistive load or active power; more generally apparent power $S_1=V_1I_1\\approx S_2=V_2I_2$). Current is therefore inversely proportional to turns: $I_1/I_2=N_2/N_1=1/n$ — step voltage up and current must come down, step voltage down and current rises. With a load $R_L$ on the secondary, the resistance seen at the primary is reflected as $R_{in}=(N_1/N_2)^2R_L=n^2R_L$. In the example above ($n=18.33$), a 12 Ω load (12 V, 1 A) reflects to about $336\\times12\\approx4.03\\ \\text{kΩ}$, which at 220 V draws about 54.5 mA, matching $V_1I_1=V_2I_2$. This impedance transformation is used in audio output transformers and RF matching, turning an 8 Ω speaker into the thousands of ohms an amplifier wants. Remember that reflection is an ideal model; real units add magnetizing inductance and leakage.',
        ja: '理想変圧器はエネルギーを消費も蓄積もせず（励磁電流を無視）、入力電力は出力電力に等しいです：$V_1I_1=V_2I_2$（抵抗負荷や有効電力。一般には皮相電力 $S_1=V_1I_1\\approx S_2=V_2I_2$）。したがって電流は巻数に反比例します：$I_1/I_2=N_2/N_1=1/n$。昇圧すれば電流は減り、降圧すれば電流は増えます。二次側に負荷 $R_L$ をつなぐと、一次側から見た等価抵抗は $R_{in}=(N_1/N_2)^2R_L=n^2R_L$ に変換されます。上の例（$n=18.33$）で 12 Ω の負荷（12 V・1 A）は約 $336\\times12\\approx4.03\\ \\text{kΩ}$ になり、220 V では約 54.5 mA を引くので $V_1I_1=V_2I_2$ と一致します。このインピーダンス変換は音声出力トランスや RF 整合に使われ、8 Ω のスピーカをアンプが求める数千 Ω の負荷に変えます。ただし「反射」は理想モデルで、実物には励磁インダクタンスと漏れインダクタンスがあります。',
        ko: '이상적인 변압기는 에너지를 소비하거나 저장하지 않으므로(자화 전류 무시) 입력 전력은 출력 전력과 같습니다: $V_1I_1=V_2I_2$(저항 부하나 유효 전력; 일반적으로는 피상 전력 $S_1=V_1I_1\\approx S_2=V_2I_2$). 따라서 전류는 권수에 반비례합니다: $I_1/I_2=N_2/N_1=1/n$. 전압을 올리면 전류는 줄고, 전압을 내리면 전류는 늘어납니다. 2차에 부하 $R_L$을 달면 1차에서 본 등가 저항은 $R_{in}=(N_1/N_2)^2R_L=n^2R_L$로 반사됩니다. 위 예($n=18.33$)에서 12 Ω 부하(12 V, 1 A)는 약 $336\\times12\\approx4.03\\ \\text{kΩ}$이 되어 220 V에서 약 54.5 mA를 끌어당기며 $V_1I_1=V_2I_2$와 일치합니다. 이 임피던스 변환은 오디오 출력 변압기와 RF 정합에 쓰여 8 Ω 스피커를 증폭기가 원하는 수천 Ω 부하로 바꿉니다. ‘반사’는 이상 모델이며 실제 부품에는 자화 인덕턴스와 누설 인덕턴스가 더해집니다.',
      },
    },
    {
      title: { zh: '④ 损耗、效率与额定容量', en: '④ Losses, efficiency and VA rating', ja: '④ 損失・効率・定格容量', ko: '④ 손실, 효율, 정격 용량' },
      text: {
        zh: '实际变压器有两类损耗。铜损是绕组电阻上的 $I^2R$ 发热，随负载电流增大而增大，所以满载时最严重；铁损是铁芯反复磁化产生的磁滞损耗和感生涡流损耗，只与电压、频率和磁芯有关，空载到满载几乎不变（所以空载时铁损占比大，变压器仍会微热）。工频变压器用涂绝缘漆的薄硅钢片叠压，就是为了切断涡流路径；高频开关电源则用电阻率高的铁氧体磁芯来抑制涡流。效率 $\\eta=P_2/P_1\\times100\\%$：小型工频变压器约 80%–90%，环形变压器可达 90%–95%，大型电力变压器可超过 98%。额定容量用视在功率 V·A 标注，因为存在励磁电流和无功分量，发热取决于电压与电流的有效值乘积，而不是负载的有功瓦数。',
        en: 'A real transformer has two families of loss. Copper loss is $I^2R$ heating in the winding resistance; it grows with load current, so full load is worst. Iron loss is hysteresis plus eddy-current loss in the cyclically magnetized core; it depends on voltage, frequency and core, and stays nearly constant from no load to full load — which is why a transformer still warms slightly at no load. Mains transformers use thin, varnish-insulated silicon-steel laminations to break up eddy-current paths; high-frequency switching supplies use high-resistivity ferrite cores instead. Efficiency is $\\eta=P_2/P_1\\times100\\%$: small mains transformers run about 80–90%, toroids 90–95%, and large power transformers above 98%. The rating is given in volt-amperes (V·A) because magnetizing current and reactive components make heating depend on the RMS product of voltage and current, not on the real power delivered in watts.',
        ja: '実物の変圧器には 2 種類の損失があります。銅損は巻線抵抗での $I^2R$ 発熱で、負荷電流とともに増えるため全負荷時に最も大きくなります。鉄損は鉄心を繰り返し磁化することで生じるヒステリシス損と渦電流損で、電圧・周波数・磁心で決まり、無負荷から全負荷までほぼ一定です。だから無負荷でも少し温まります。商用周波数の変圧器は絶縁塗料を塗った薄いケイ素鋼板を積層して渦電流の経路を断ち、高周波のスイッチング電源は抵抗率の高いフェライト磁心で渦電流を抑えます。効率は $\\eta=P_2/P_1\\times100\\%$ で、小型の商用周波数変圧器は 80〜90%、トロイダル形は 90〜95%、大型の電力用変圧器は 98% を超えます。定格容量は皮相電力 V·A で表します。励磁電流と無効分があるため、発熱は電圧と電流の実効値の積で決まり、負荷の有効電力 W だけでは決まらないからです。',
        ko: '실제 변압기에는 두 종류의 손실이 있습니다. 동손은 권선 저항에서의 $I^2R$ 발열로 부하 전류와 함께 커지므로 만부하에서 가장 큽니다. 철손은 자심을 반복 자화하며 생기는 히스테리시스 손실과 와전류 손실로, 전압·주파수·자심에 따라 정해지며 무부하에서 만부하까지 거의 일정합니다. 그래서 무부하에서도 조금 따뜻해집니다. 상용 주파수 변압기는 절연 바니시를 바른 얇은 규소강판을 적층해 와전류 경로를 끊고, 고주파 스위칭 전원은 비저항이 높은 페라이트 자심으로 와전류를 억제합니다. 효율은 $\\eta=P_2/P_1\\times100\\%$이며 소형 상용 변압기는 80~90%, 토로이드형은 90~95%, 대형 전력용 변압기는 98%를 넘습니다. 정격 용량은 피상 전력 V·A로 표시하는데, 자화 전류와 무효 성분 때문에 발열이 전압과 전류 실효값의 곱에 좌우되고 부하의 유효 전력 W만으로는 정해지지 않기 때문입니다.',
      },
    },
    {
      title: { zh: '⑤ 从变压器到直流稳压电源：峰值与 1.2V₂', en: '⑤ From transformer to DC supply: peak value and 1.2V₂', ja: '⑤ 変圧器から直流安定化電源へ：波高値と 1.2V₂', ko: '⑤ 변압기에서 직류 안정화 전원까지: 최댓값과 1.2V₂' },
      text: {
        zh: '在经典的线性稳压电源链“电源变压器 → 桥式整流 → 滤波 → 稳压”中，变压器承担降压与电气隔离。注意副边 12 V 是有效值，峰值是 $\\sqrt2\\times12\\approx17.0\\ \\text{V}$；桥式整流后无滤波时直流平均约 $0.9V_2=10.8\\ \\text{V}$，接大电容滤波后空载接近峰值、带载约为 $1.2V_2\\approx14.4\\ \\text{V}$，每只整流二极管承受最大反向电压 $\\sqrt2V_2\\approx17\\ \\text{V}$。因此 220 V→12 V 变压器经桥式整流和大电容滤波后最适合给 7805 供 5 V（压差约 9.4 V，损耗 $(14.4-5)I$）；若要给 7812 供 12 V，因三端稳压器要求 2–3 V 压差，工程上常选 15 V 左右的次级电压（$1.2\\times15=18\\ \\text{V}$），否则电网波动或纹波一来就会失稳。',
        en: 'In the classic linear supply chain — transformer → bridge rectifier → filter → regulator — the transformer steps the mains down and provides isolation. Remember that the 12 V secondary rating is RMS; its peak is $\\sqrt2\\times12\\approx17.0\\ \\text{V}$. After the bridge, unfiltered average DC is about $0.9V_2=10.8\\ \\text{V}$, while a large filter capacitor lifts the loaded output to roughly $1.2V_2\\approx14.4\\ \\text{V}$ (nearly the peak at no load), and each diode must withstand $\\sqrt2V_2\\approx17\\ \\text{V}$ in reverse. So a 220 V→12 V transformer with a bridge and a big capacitor is a natural fit for a 7805 (about 9.4 V drop, dissipating $(14.4-5)I$), but for a 7812 the 2–3 V dropout calls for a secondary closer to 15 V ($1.2\\times15=18\\ \\text{V}$); otherwise mains sag or ripple drops the regulator out of regulation.',
        ja: '古典的なリニア電源の流れ「電源トランス → ブリッジ整流 → 平滑 → 安定化」では、変圧器が商用電圧を下げるとともに絶縁を担います。二次側の 12 V は実効値で、波高値は $\\sqrt2\\times12\\approx17.0\\ \\text{V}$ です。ブリッジ整流後の平滑なしの直流平均は約 $0.9V_2=10.8\\ \\text{V}$、大きなコンデンサを入れると無負荷では波高値に近づき、負荷時は約 $1.2V_2\\approx14.4\\ \\text{V}$ になります。各ダイオードの最大逆電圧は $\\sqrt2V_2\\approx17\\ \\text{V}$ です。したがって 220 V→12 V の変圧器は 7805 向け（電圧差約 9.4 V、損失 $(14.4-5)I$）にちょうどよく、7812 には 2〜3 V のドロップアウトがあるため 15 V 前後の二次電圧（$1.2\\times15=18\\ \\text{V}$）を選ぶのが普通です。そうしないと商用電圧の変動やリプルで安定化が外れます。',
        ko: '고전적인 리니어 전원의 흐름 “전원 변압기 → 브리지 정류 → 평활 → 안정화”에서 변압기는 상용 전압을 낮추는 동시에 절연을 담당합니다. 2차 12 V는 실효값이고 최댓값은 $\\sqrt2\\times12\\approx17.0\\ \\text{V}$입니다. 브리지 정류 후 평활이 없으면 직류 평균은 약 $0.9V_2=10.8\\ \\text{V}$이고, 큰 커패시터를 달면 무부하에서는 최댓값에 가까워지고 부하 시에는 약 $1.2V_2\\approx14.4\\ \\text{V}$가 됩니다. 각 다이오드의 최대 역전압은 $\\sqrt2V_2\\approx17\\ \\text{V}$입니다. 따라서 220 V→12 V 변압기는 7805에 잘 맞고(전압 차 약 9.4 V, 손실 $(14.4-5)I$), 7812에는 2~3 V의 드롭아웃이 있어 15 V 전후의 2차 전압($1.2\\times15=18\\ \\text{V}$)을 고르는 것이 보통입니다. 그렇지 않으면 상용 전압 변동이나 리플로 안정화가 풀립니다.',
      },
    },
    {
      title: { zh: '⑥ 常见结构、使用条件与安全', en: '⑥ Common types, operating limits and safety', ja: '⑥ 代表的な構造・使用条件・安全', ko: '⑥ 주요 구조, 사용 조건, 안전' },
      text: {
        zh: '常见类型包括：叠片铁芯（EI 型，工频 50/60 Hz，成本低）；环形变压器（磁路闭合、漏磁小、效率高、体积紧凑，常用于音频和仪器）；铁氧体高频变压器（开关电源中工作于数十 kHz 到数百 kHz，频率越高磁芯越小，还能同时实现安全隔离）；自耦变压器（只有一个绕组抽头，体积小成本低，但初、次级不隔离，不能当安全隔离用）；隔离变压器（1:1，副边浮地，用于实验与医疗安全）；电流互感器（原边串在被测线路中，副边输出小电流供测量，副边严禁开路）。使用禁忌：不能接直流或低于额定频率太多的电源；不能把 110 V 变压器接到 220 V；副边不能短路；初、次级不能共地或短接；市电初级带危险高压，带电调试必须用隔离变压器、保险丝并由专业人员操作；教学实验优先用低压变压器或信号源。',
        en: 'Common forms: laminated EI cores (50/60 Hz mains, low cost); toroidal transformers (closed magnetic path, low leakage, high efficiency, compact — common in audio and instruments); ferrite high-frequency transformers (tens to hundreds of kHz in switching supplies, where higher frequency shrinks the core and the transformer also provides safety isolation); autotransformers (one tapped winding, small and cheap, but primary and secondary are not isolated, so they are not a safety barrier); isolation transformers (1:1, secondary floating, used for lab and medical safety); and current transformers (primary in series with the measured line, secondary delivering a small current — never open the secondary). Don’ts: never apply DC or a much lower frequency than rated; never put 110 V windings on 220 V; never short the secondary; never tie primary and secondary together; mains primaries carry lethal voltage, so live work needs an isolation transformer, a fuse and trained hands — in teaching labs prefer low-voltage transformers or signal generators.',
        ja: '代表的な構造は、積層 EI 鉄心（50/60 Hz 商用周波数、低コスト）、トロイダル形（磁路が閉じ漏れが小さく高効率でコンパクト。音声機器や計測器に多い）、フェライト高周波トランス（スイッチング電源の数十 kHz〜数百 kHz。周波数が高いほど磁心を小さくでき、安全のための絶縁も担う）、単一巻線にタップを設けた単巻変圧器（小型で安価だが一次と二次が絶縁されず安全のための絶縁には使えない）、1:1 で二次側を浮かせた絶縁トランス（実験や医療の安全用）、一次側を測定線路に直列に入れて二次側に小電流を出す計器用変流器（二次側は絶対に開放しない）です。禁止事項：直流や定格よりずっと低い周波数を入れない、110 V 用を 220 V につながない、二次側を短絡しない、一次と二次を共通接地しない。商用電源の一次側は危険な高電圧なので、通電中の作業には絶縁トランスとヒューズを使い、専門家が行います。教育実験では低圧変圧器や信号発生器を優先します。',
        ko: '대표적인 형태는 적층 EI 철심(50/60 Hz 상용, 저렴), 토로이드 변압기(자로가 닫혀 누설이 작고 효율이 높으며 콤팩트해 오디오·계측기에 흔함), 페라이트 고주파 변압기(스위칭 전원의 수십~수백 kHz, 주파수가 높을수록 자심이 작아지고 안전 절연도 담당), 단일 권선에 탭을 낸 단권 변압기(작고 저렴하지만 1·2차가 절연되지 않아 안전 절연용으로 못 씀), 2차를 띄운 1:1 절연 변압기(실험·의료 안전용), 1차를 측정 선로에 직렬로 넣고 2차에 작은 전류를 내는 계기용 변류기(2차는 절대 열면 안 됨)입니다. 금기 사항: 직류나 정격보다 훨씬 낮은 주파수를 넣지 않기, 110 V용을 220 V에 연결하지 않기, 2차를 단락하지 않기, 1·2차를 공통 접지하지 않기. 상용 전원 1차는 위험한 고전압이므로 통전 중 작업에는 절연 변압기와 퓨즈를 쓰고 전문가가 해야 합니다. 교육 실험에서는 저압 변압기나 신호 발생기를 우선합니다.',
      },
    },
  ],
  pins: [
    {
      name: 'P1',
      role: {
        zh: '初级绕组首端（220 V AC 输入）：与 P2 共同承受市电电压，应经保险丝和电源开关接入火线；圆点标记同名端。',
        en: 'Primary winding start (220 V AC input): together with P2 it takes the mains voltage, fed from the live line through a fuse and switch; the dot marks the dotted terminal.',
        ja: '一次巻線の始端（220 V AC 入力）：P2 とともに商用電圧を受け、ヒューズと電源スイッチを通して火線につなぎます。ドットが同名端の印です。',
        ko: '1차 권선 시작단(220 V AC 입력): P2와 함께 상용 전압을 받으며 퓨즈와 전원 스위치를 거쳐 활선에 연결합니다. 점이 같은 극성 단자의 표시입니다.',
      },
    },
    {
      name: 'P2',
      role: {
        zh: '初级绕组尾端（220 V AC 回线）：与 P1 构成初级回路，通常接零线；通电时与 P1 之间是危险高压，严禁触碰。',
        en: 'Primary winding end (220 V AC return): with P1 it completes the primary circuit and normally returns to neutral; live, it sits at dangerous mains potential relative to P1 and must never be touched.',
        ja: '一次巻線の終端（220 V AC 戻り）：P1 と一次回路を作り、通常は中性線に戻します。通電中は P1 との間に危険な商用電圧がかかるので触れてはいけません。',
        ko: '1차 권선 끝단(220 V AC 귀환): P1과 1차 회로를 이루며 보통 중성선으로 돌아갑니다. 통전 중에는 P1과의 사이에 위험한 상용 전압이 걸리므로 절대 만지면 안 됩니다.',
      },
    },
    {
      name: 'S1',
      role: {
        zh: '次级绕组首端（12 V AC 输出）：输出低压交流，接整流桥或负载；与 S2 之间的 12 V 为有效值，峰值约 17 V。',
        en: 'Secondary winding start (12 V AC output): delivers the low-voltage AC to the rectifier bridge or load; the 12 V between S1 and S2 is RMS, with a peak near 17 V.',
        ja: '二次巻線の始端（12 V AC 出力）：低圧交流を整流ブリッジや負荷へ出します。S1 と S2 の間の 12 V は実効値で、波高値は約 17 V です。',
        ko: '2차 권선 시작단(12 V AC 출력): 저압 교류를 정류 브리지나 부하로 보냅니다. S1과 S2 사이의 12 V는 실효값이고 최댓값은 약 17 V입니다.',
      },
    },
    {
      name: 'S2',
      role: {
        zh: '次级绕组尾端（12 V AC 回线）：与 S1 共同输出 12 V；副边是浮地低压，不与初级共地，否则会破坏电气隔离并带来触电风险。',
        en: 'Secondary winding end (12 V AC return): with S1 it delivers the 12 V output; the secondary is a floating low-voltage circuit and must not be tied to the primary, or the safety isolation is lost.',
        ja: '二次巻線の終端（12 V AC 戻り）：S1 とともに 12 V を出力します。二次側は浮いた低圧回路で、一次側と共通接地すると安全のための絶縁が失われます。',
        ko: '2차 권선 끝단(12 V AC 귀환): S1과 함께 12 V를 출력합니다. 2차측은 떠 있는 저압 회로이며 1차측과 공통 접지하면 안전 절연이 깨집니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '额定容量 S_N', en: 'Power rating S_N', ja: '定格容量 S_N', ko: '정격 용량 S_N' },
      value: {
        zh: '小型工频变压器 5–50 V·A；220 V→12 V 常见 12–24 V·A（约 1–2 A）',
        en: 'Small mains transformers 5–50 V·A; a 220 V→12 V unit is commonly 12–24 V·A (about 1–2 A)',
        ja: '小型商用周波数トランスは 5〜50 V·A。220 V→12 V は 12〜24 V·A（約 1〜2 A）が一般的',
        ko: '소형 상용 변압기 5~50 V·A; 220 V→12 V는 보통 12~24 V·A(약 1~2 A)',
      },
    },
    {
      label: { zh: '电压比与匝数比', en: 'Voltage ratio and turns ratio', ja: '電圧比と巻数比', ko: '전압비와 권수비' },
      value: {
        zh: 'n=N1/N2=V1/V2；220 V/12 V 时 n≈18.33（如 1100 匝 : 60 匝），空载副边电压比满载高约 5%–15%',
        en: 'n=N1/N2=V1/V2; for 220 V/12 V, n≈18.33 (e.g. 1100:60 turns); no-load secondary sits about 5–15% above full-load value',
        ja: 'n=N1/N2=V1/V2。220 V/12 V では n≈18.33（例：1100 巻：60 巻）。無負荷の二次電圧は全負荷時より約 5〜15% 高い',
        ko: 'n=N1/N2=V1/V2; 220 V/12 V이면 n≈18.33(예: 1100:60권). 무부하 2차 전압은 만부하 값보다 약 5~15% 높음',
      },
    },
    {
      label: { zh: '效率 η', en: 'Efficiency η', ja: '効率 η', ko: '효율 η' },
      value: {
        zh: '小型工频 80%–90%；环形 90%–95%；大型电力变压器 >98%；空载损耗主要是铁损',
        en: 'Small mains 80–90%; toroidal 90–95%; large power transformers >98%; no-load loss is mostly iron loss',
        ja: '小型商用周波数 80〜90%、トロイダル 90〜95%、大型電力用 >98%。無負荷損失は主に鉄損',
        ko: '소형 상용 80~90%, 토로이드 90~95%, 대형 전력용 >98%. 무부하 손실은 주로 철손',
      },
    },
    {
      label: { zh: '空载电流与电压调整率', en: 'No-load current and regulation', ja: '無負荷電流と電圧変動率', ko: '무부하 전류와 전압 변동률' },
      value: {
        zh: '空载电流约为额定电流的 3%–10%（励磁电流）；满载输出电压相对空载下降约 5%–15%',
        en: 'No-load current is roughly 3–10% of rated current (magnetizing current); full-load output falls about 5–15% below no-load',
        ja: '無負荷電流は定格電流の約 3〜10%（励磁電流）。全負荷出力は無負荷時より約 5〜15% 下がる',
        ko: '무부하 전류는 정격 전류의 약 3~10%(자화 전류); 만부하 출력은 무부하보다 약 5~15% 낮아짐',
      },
    },
    {
      label: { zh: '绝缘耐压与工作频率', en: 'Isolation withstand and frequency range', ja: '絶縁耐電圧と使用周波数', ko: '절연 내압과 동작 주파수' },
      value: {
        zh: '初、次级间绝缘耐压常见 ≥1500 V AC（1 min，按安规等级）；工频 50/60 Hz 用叠片铁芯，开关电源用 20 kHz–500 kHz 铁氧体',
        en: 'Primary-to-secondary withstand commonly ≥1500 V AC for 1 min (per safety class); laminated cores for 50/60 Hz mains, ferrite for 20 kHz–500 kHz switching supplies',
        ja: '一次・二次間の耐電圧は一般に 1500 V AC 以上（1 分、安全規格による）。50/60 Hz 商用は積層鉄心、スイッチング電源は 20 kHz〜500 kHz のフェライト',
        ko: '1·2차 간 절연 내압은 보통 1500 V AC 이상(1분, 안전 규격에 따름); 50/60 Hz 상용은 적층 철심, 스위칭 전원은 20 kHz~500 kHz 페라이트',
      },
    },
  ],
  formulas: [
    {
      title: { zh: '匝数比与电压、电流比', en: 'Turns ratio, voltage and current ratios', ja: '巻数比と電圧・電流比', ko: '권수비와 전압·전류비' },
      tex: String.raw`\frac{V_1}{V_2}=\frac{N_1}{N_2}=n,\qquad \frac{I_1}{I_2}=\frac{N_2}{N_1}=\frac{1}{n}`,
      note: {
        zh: '理想变压器、正弦稳态；电压比可用有效值、峰值或瞬时值，同名端决定相位；实际空载副边电压偏高、满载偏低。',
        en: 'Ideal transformer, sinusoidal steady state; the voltage ratio works for RMS, peak or instantaneous values, and the dots set phase. Real no-load secondary voltage runs high and full-load low.',
        ja: '理想変圧器の正弦波定常状態。電圧比は実効値・波高値・瞬時値のいずれでも成り立ち、位相は同名端で決まります。実物は無負荷で高め、全負荷で低めです。',
        ko: '이상적인 변압기의 정현파 정상 상태. 전압비는 실효값·최댓값·순간값 모두에 성립하고 위상은 권선 점이 정합니다. 실제 부품은 무부하에서 높고 만부하에서 낮습니다.',
      },
    },
    {
      title: { zh: '功率守恒与阻抗反射', en: 'Power conservation and impedance reflection', ja: '電力保存とインピーダンス反射', ko: '전력 보존과 임피던스 반사' },
      tex: String.raw`V_1I_1=V_2I_2,\qquad R_{in}=\left(\frac{N_1}{N_2}\right)^2 R_L=n^2R_L`,
      note: {
        zh: '理想情况、忽略励磁电流；电阻负载或有功功率下成立。阻抗反射用于匹配，实际还受励磁电感与漏感影响。',
        en: 'Ideal case with magnetizing current ignored; valid for a resistive load or active power. Reflection is used for matching; real parts add magnetizing and leakage inductance.',
        ja: '励磁電流を無視した理想の場合で、抵抗負荷や有効電力で成立します。反射は整合に使われ、実物では励磁インダクタンスと漏れインダクタンスの影響を受けます。',
        ko: '자화 전류를 무시한 이상적인 경우이며 저항 부하나 유효 전력에서 성립합니다. 반사는 정합에 쓰이고 실제 부품은 자화·누설 인덕턴스의 영향을 받습니다.',
      },
    },
    {
      title: { zh: '感应电动势公式', en: 'Induced EMF equation', ja: '誘導起電力の式', ko: '유도 기전력 공식' },
      tex: String.raw`E=4.44\,fN\Phi_m`,
      note: {
        zh: '正弦磁通下的有效值；$f$ 单位 Hz，$\\Phi_m$ 是磁通峰值（Wb）。同电压下频率降低磁通增大，可能饱和。',
        en: 'RMS value for sinusoidal flux; $f$ in Hz and $\\Phi_m$ the peak flux in Wb. At fixed voltage, lower frequency means more flux and possible saturation.',
        ja: '正弦波磁束での実効値。$f$ は Hz、$\\Phi_m$ は磁束の波高値（Wb）。同じ電圧で周波数を下げると磁束が増え、飽和することがあります。',
        ko: '정현파 자속에서의 실효값. $f$는 Hz, $\\Phi_m$은 자속 최댓값(Wb)입니다. 같은 전압에서 주파수를 낮추면 자속이 커져 포화될 수 있습니다.',
      },
    },
    {
      title: { zh: '效率与损耗', en: 'Efficiency and losses', ja: '効率と損失', ko: '효율과 손실' },
      tex: String.raw`\eta=\frac{P_2}{P_1}\times100\%,\qquad P_1=P_2+P_{Cu}+P_{Fe}`,
      note: {
        zh: '铜损 $P_{Cu}=I_1^2R_1+I_2^2R_2$ 随负载变化；铁损（磁滞+涡流）随电压和频率变化，空载到满载近似不变；容量单位是 V·A。',
        en: 'Copper loss $P_{Cu}=I_1^2R_1+I_2^2R_2$ varies with load; iron loss (hysteresis + eddy) depends on voltage and frequency and is nearly constant from no load to full load; rating is in V·A.',
        ja: '銅損 $P_{Cu}=I_1^2R_1+I_2^2R_2$ は負荷に応じて変わり、鉄損（ヒステリシス＋渦電流）は電圧と周波数で決まり、無負荷から全負荷までほぼ一定です。定格容量の単位は V·A です。',
        ko: '동손 $P_{Cu}=I_1^2R_1+I_2^2R_2$은 부하에 따라 변하고, 철손(히스테리시스+와전류)은 전압과 주파수에 따라 정해지며 무부하에서 만부하까지 거의 일정합니다. 정격 용량 단위는 V·A입니다.',
      },
    },
    {
      title: { zh: '副边与桥式整流滤波（衔接）', en: 'Secondary and bridge rectifier filter (link)', ja: '二次側とブリッジ整流平滑（つながり）', ko: '2차측과 브리지 정류 평활(연결)' },
      tex: String.raw`v_{2,\mathrm{peak}}=\sqrt2\,V_2,\qquad V_{o(\mathrm{AV})}\approx1.2V_2\ \text{(large C)},\qquad V_{RM}=\sqrt2\,V_2`,
      note: {
        zh: '$V_2$ 为副边有效值；无滤波时约 $0.9V_2$。12 V 副边峰值 17 V、大电容滤波后约 14.4 V，适合 7805；7812 宜用 15 V 副边。',
        en: '$V_2$ is the secondary RMS value; without a capacitor the average is about $0.9V_2$. A 12 V secondary peaks at 17 V and filters to about 14.4 V — right for a 7805; a 7812 prefers a 15 V secondary.',
        ja: '$V_2$ は二次実効値で、コンデンサなしの平均は約 $0.9V_2$。12 V 二次は波高値 17 V、大容量コンデンサ後は約 14.4 V で 7805 向き、7812 には 15 V 二次が適します。',
        ko: '$V_2$는 2차 실효값이고 커패시터가 없을 때 평균은 약 $0.9V_2$입니다. 12 V 2차는 최댓값 17 V, 큰 커패시터 후 약 14.4 V로 7805에 맞고 7812에는 15 V 2차가 알맞습니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '线性直流稳压电源入口', en: 'Front end of a linear DC supply', ja: 'リニア直流安定化電源の入口', ko: '리니어 직류 안정화 전원의 입력단' },
      text: {
        zh: '220 V/50 Hz 市电经电源变压器降到 12 V 或 15 V 交流，再经桥式整流、大电容滤波和 7805/7812 稳压得到稳定直流。变压器在这里同时完成降压和人身安全隔离，是稳压电源四环节的第一环。',
        en: '220 V/50 Hz mains is stepped down to 12 V or 15 V AC by the power transformer, then bridge-rectified, capacitor-filtered and regulated by a 7805/7812 to produce stable DC. The transformer provides both the voltage reduction and the safety isolation — the first of the four stages of a linear supply.',
        ja: '220 V/50 Hz の商用電源を電源トランスで 12 V や 15 V の交流に下げ、ブリッジ整流・大容量コンデンサ平滑・7805／7812 安定化を経て安定した直流を得ます。変圧器は降圧と感電防止の絶縁を同時に担い、リニア電源の 4 段階の最初の段です。',
        ko: '220 V/50 Hz 상용 전원을 전원 변압기로 12 V 또는 15 V 교류로 낮춘 뒤 브리지 정류, 대용량 커패시터 평활, 7805/7812 안정화를 거쳐 안정된 직류를 얻습니다. 변압기는 강압과 감전 방지 절연을 동시에 담당하며 리니어 전원 4단계의 첫 단계입니다.',
      },
    },
    {
      title: { zh: '手机充电器与开关电源的高频变压器', en: 'High-frequency transformers in chargers and SMPS', ja: '充電器やスイッチング電源の高周波トランス', ko: '충전기와 스위칭 전원의 고주파 변압기' },
      text: {
        zh: '手机充电器、笔记本适配器和 ATX 电源里的是铁氧体高频变压器，工作在 20 kHz–200 kHz 甚至更高：频率越高，同样功率所需的磁芯越小，所以充电器才能做得轻巧。它同时把高压侧与低压 USB 输出侧电气隔离，并通过光耦把输出电压反馈回控制芯片。',
        en: 'Phone chargers, laptop adapters and ATX supplies use ferrite high-frequency transformers running at 20 kHz–200 kHz or more. Higher frequency means a smaller core for the same power, which is what makes chargers light and compact. The transformer also isolates the high-voltage side from the low-voltage USB output, while an optocoupler feeds the output voltage back to the controller.',
        ja: 'スマホ充電器、ノート PC のアダプタ、ATX 電源には 20 kHz〜200 kHz 以上で動くフェライト高周波トランスが入っています。周波数が高いほど同じ電力に必要な磁心が小さくなるので、充電器を軽く小さく作れます。高圧側と低圧の USB 出力側を電気的に絶縁し、出力電圧はフォトカプラで制御チップへ帰還します。',
        ko: '휴대폰 충전기, 노트북 어댑터, ATX 전원에는 20 kHz~200 kHz 이상으로 동작하는 페라이트 고주파 변압기가 들어갑니다. 주파수가 높을수록 같은 전력에 필요한 자심이 작아져 충전기를 가볍고 작게 만들 수 있습니다. 고압 측과 저압 USB 출력 측을 전기적으로 절연하고, 출력 전압은 포토커플러로 제어 칩에 피드백합니다.',
      },
    },
    {
      title: { zh: '电力系统的升压与降压输电', en: 'Step-up and step-down power transmission', ja: '電力系統の昇圧・降圧送電', ko: '전력 계통의 승압·강압 송전' },
      text: {
        zh: '发电厂用升压变压器把电压升到 220 kV、500 kV 甚至更高再输送：输送同样功率 $P=VI$ 时电压越高电流越小，线路损耗 $I^2R$ 按电流平方下降，所以高压输电能大幅省电省铜。到城市和小区再由多级降压变压器降到 10 kV、380 V/220 V 供用户使用。',
        en: 'Power stations use step-up transformers to raise voltage to 220 kV, 500 kV or more before transmission. For the same power $P=VI$, higher voltage means lower current, and line loss $I^2R$ falls with current squared, so high-voltage transmission saves both energy and copper. Near cities, substations step it back down through 10 kV to 380 V/220 V for users.',
        ja: '発電所では昇圧変圧器で 220 kV や 500 kV 以上に上げてから送電します。同じ電力 $P=VI$ なら電圧が高いほど電流が小さくなり、線路損失 $I^2R$ は電流の 2 乗で減るため、高圧送電は電力も銅も大幅に節約できます。都市や住宅地では変電所が 10 kV を経て 380 V/220 V まで段階的に降圧し、利用者に届けます。',
        ko: '발전소는 승압 변압기로 220 kV, 500 kV 이상으로 올린 뒤 송전합니다. 같은 전력 $P=VI$라면 전압이 높을수록 전류가 작아지고 선로 손실 $I^2R$은 전류 제곱으로 줄어드므로 고압 송전은 전력과 구리를 모두 크게 절약합니다. 도시와 주택가에서는 변전소가 10 kV를 거쳐 380 V/220 V까지 단계적으로 강압해 사용자에게 보냅니다.',
      },
    },
    {
      title: { zh: '隔离、测量与阻抗匹配', en: 'Isolation, measurement and impedance matching', ja: '絶縁・計測・インピーダンス整合', ko: '절연, 계측, 임피던스 정합' },
      text: {
        zh: '1:1 隔离变压器让副边浮地，实验室和医疗设备用它在带电测量时阻断触电回路；电流互感器把大电流按匝数比变成 5 A 或 mA 级小电流供仪表测量（副边严禁开路）；音频输出变压器把 8 Ω 扬声器反射成数千欧，让放大器工作在合适的负载上。',
        en: 'A 1:1 isolation transformer leaves the secondary floating, so labs and medical equipment use it to break shock paths during live measurements. A current transformer scales a large line current down to 5 A or milliamps for meters (never open its secondary). An audio output transformer reflects an 8 Ω speaker up to thousands of ohms so the amplifier sees a suitable load.',
        ja: '1:1 の絶縁トランスは二次側を浮かせ、実験室や医療機器で通電測定中の感電経路を断ちます。計器用変流器は大きな線路電流を巻数比で 5 A や mA 級に減らして計測します（二次側は絶対に開放しない）。音声出力トランスは 8 Ω のスピーカを数千 Ω に反射し、アンプに適した負荷を与えます。',
        ko: '1:1 절연 변압기는 2차를 띄워 두어 실험실과 의료 장비에서 통전 측정 중 감전 경로를 끊습니다. 계기용 변류기는 큰 선로 전류를 권수비로 5 A 또는 mA급으로 줄여 계측합니다(2차는 절대 열면 안 됨). 오디오 출력 변압기는 8 Ω 스피커를 수천 Ω으로 반사해 증폭기가 알맞은 부하를 보게 합니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '接直流或频率、电压不匹配', en: 'Applying DC or the wrong frequency/voltage', ja: '直流をつなぐ、周波数や電圧を間違える', ko: '직류를 연결하거나 주파수·전압을 잘못 맞춘다' },
      text: {
        zh: '变压器靠变化磁通工作，接上恒定直流后副边没有输出，绕组只靠很小的电阻限流，很快就会过热烧毁。另外把 60 Hz 设计的变压器接到 50 Hz、或把 110 V 绕组接到 220 V，都会让磁通增大 20% 以上甚至翻倍，铁芯饱和、空载电流剧增、发热冒烟。',
        en: 'A transformer needs changing flux: connect DC and the secondary stays silent while the winding, limited only by its small resistance, overheats and burns out. Likewise, running a 60 Hz design at 50 Hz or a 110 V winding at 220 V raises flux by 20% or more (even double) and saturates the core, sending no-load current and temperature soaring.',
        ja: '変圧器は磁束の変化で働くので、一定の直流をつなぐと二次出力は出ず、巻線は小さな抵抗だけで電流が限られてすぐ過熱・焼損します。また 60 Hz 設計を 50 Hz で使う、110 V 用巻線を 220 V につなぐといった使い方も磁束を 20% 以上（場合によっては 2 倍）増やし、鉄心が飽和して無負荷電流が急増し、発熱や焼損を招きます。',
        ko: '변압기는 변하는 자속으로 동작하므로 일정한 직류를 연결하면 2차 출력이 없고 권선은 작은 저항만으로 전류가 제한되어 곧 과열·소손됩니다. 또한 60 Hz용을 50 Hz에 쓰거나 110 V 권선을 220 V에 연결하면 자속이 20% 이상(경우에 따라 두 배) 커져 철심이 포화되고 무부하 전류가 급증해 발열과 소손을 부릅니다.',
      },
    },
    {
      title: { zh: '副边短路或过载', en: 'Shorting or overloading the secondary', ja: '二次側の短絡・過負荷', ko: '2차측 단락·과부하' },
      text: {
        zh: '理想变压器的 $I_1/I_2=N_2/N_1$ 只在正常负载下成立，不代表副边可以短路。副边短路时电流只受很小的漏阻抗和绕组电阻限制，会瞬间达到额定值的许多倍，烧毁绕组或整流管；电源入口和副边都应加保险丝，并按 V·A 额定容量留 20%–30% 余量。',
        en: 'The ideal $I_1/I_2=N_2/N_1$ holds for normal loads; it does not license a shorted secondary. With the secondary shorted, current is limited only by small leakage impedance and winding resistance, reaching many times the rating and burning the winding or rectifier. Fuse both the primary and the secondary, and leave 20–30% margin on the V·A rating.',
        ja: '理想変圧器の $I_1/I_2=N_2/N_1$ は正常な負荷での関係で、二次短絡を許すものではありません。二次を短絡すると電流は小さな漏れインピーダンスと巻線抵抗だけで決まり、定格の何倍にもなって巻線や整流素子を焼きます。一次側と二次側の両方にヒューズを入れ、V·A 定格には 20〜30% の余裕をとります。',
        ko: '이상적인 $I_1/I_2=N_2/N_1$은 정상 부하에서의 관계이며 2차 단락을 허용한다는 뜻이 아닙니다. 2차를 단락하면 전류는 작은 누설 임피던스와 권선 저항만으로 제한되어 정격의 몇 배에 달해 권선이나 정류기를 태웁니다. 1차와 2차 양쪽에 퓨즈를 달고 V·A 정격에 20~30% 여유를 두세요.',
      },
    },
    {
      title: { zh: '把理想公式用过头，忽视空载与压降', en: 'Over-applying ideal formulas and ignoring sag', ja: '理想式をそのまま当てはめ、無負荷と電圧降下を無視する', ko: '이상 공식을 그대로 적용해 무부하와 전압 강하를 무시한다' },
      text: {
        zh: '$V_2=V_1N_2/N_1$ 是理想空载关系，实际满载时输出电压会因绕组电阻和漏感压降而降低 5%–15%，空载时又偏高；用万用表测空载电压来设计整流后的直流值，带载后会明显偏低。另外空载时原边电流并不为零（励磁电流），不能用 $I_1=0$ 去算空载功耗。',
        en: 'The relation $V_2=V_1N_2/N_1$ is an ideal no-load result. On load, winding resistance and leakage reactance drop the output by 5–15%, while at no load it runs high; designing a rectified DC value from the no-load meter reading gives a supply that sags under load. Also, primary current at no load is not zero (magnetizing current), so $I_1=0$ is not valid for no-load power.',
        ja: '$V_2=V_1N_2/N_1$ は理想的な無負荷の関係です。実際は負荷をかけると巻線抵抗と漏れリアクタンスの電圧降下で 5〜15% 下がり、無負荷では高めになります。無負荷のテスタ読みで整流後の直流値を設計すると、負荷時に大きく不足します。また無負荷でも一次電流はゼロではなく（励磁電流）、$I_1=0$ で無負荷損を計算してはいけません。',
        ko: '$V_2=V_1N_2/N_1$은 이상적인 무부하 관계입니다. 실제로는 부하를 걸면 권선 저항과 누설 리액턴스의 전압 강하로 5~15% 떨어지고 무부하에서는 높게 나옵니다. 무부하 측정값으로 정류 후 직류값을 설계하면 부하 시 크게 부족해집니다. 또한 무부하에서도 1차 전류는 0이 아니므로(자화 전류) $I_1=0$으로 무부하 손실을 계산하면 안 됩니다.',
      },
    },
    {
      title: { zh: '忽视同名端与绝缘安全', en: 'Ignoring winding dots and isolation safety', ja: '同名端と絶縁の安全を軽視する', ko: '권선 점과 절연 안전을 소홀히 한다' },
      text: {
        zh: '双绕组串联/并联、桥式整流和推挽、反激电路都必须认准同名端（圆点或标线），接反会导致输出为零、短路或开关管损坏；初、次级绝不能共地或短接，否则隔离失效、低压侧也可能带市电。市电初级必须经保险丝、正确接地并加防护，通电时严禁触摸。',
        en: 'Series or parallel windings, bridge rectifiers, push-pull and flyback stages all depend on the winding dots; reversed phasing can give zero output, a short or a dead switch. Never tie primary and secondary together or to the same ground, or isolation fails and the “low-voltage” side can carry mains potential. The mains primary needs a fuse, proper earthing and an enclosure, and must never be touched while live.',
        ja: '2 巻線の直列・並列、整流ブリッジ、プッシュプル、フライバックでは同じ極性（ドットや印）を必ず確認します。逆相にすると出力ゼロ、短絡、スイッチ素子の破損につながります。一次と二次を共通接地したり短絡したりしてはいけません。絶縁が失われ、低圧側にも商用電圧が現れることがあります。商用電源の一次側にはヒューズ、確実な接地、感電防止のカバーが必要で、通電中は絶対に触れません。',
        ko: '두 권선의 직렬·병렬, 브리지 정류, 푸시풀, 플라이백 회로는 모두 권선 점(또는 표시)을 확인해야 합니다. 극성을 반대로 하면 출력이 0이 되거나 단락, 스위치 소손으로 이어집니다. 1·2차를 공통 접지하거나 서로 잇지 마세요. 절연이 깨져 저압 측에도 상용 전압이 나타날 수 있습니다. 상용 1차에는 퓨즈, 확실한 접지, 감전 방지 커버가 필요하며 통전 중에는 절대 만지면 안 됩니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '理想变压器三式：$V_1/V_2=N_1/N_2=n$，$I_1/I_2=N_2/N_1=1/n$，$P_1=P_2$（或 $V_1I_1=V_2I_2$）；升压必降流。',
      '阻抗反射：$R_{in}=n^2R_L=(N_1/N_2)^2R_L$；副边 12 Ω、n=18.33 时原边看到约 4.03 kΩ。',
      '变压器只变交流、不变频率：直流无输出；磁通 $\\Phi_m\\approx V_1/(4.44fN_1)$，电压升或频率降都会使磁芯饱和。',
      '稳压电源四环节：电源变压器（降压+隔离）→ 桥式整流 → 滤波 → 稳压；副边 12 V 有效值对应峰值 17 V，桥式大电容滤波后约 14.4 V，7812 宜选 15 V 副边。',
    ],
    en: [
      'Three ideal relations: $V_1/V_2=N_1/N_2=n$, $I_1/I_2=N_2/N_1=1/n$, $P_1=P_2$ (or $V_1I_1=V_2I_2$); stepping voltage up always steps current down.',
      'Impedance reflection: $R_{in}=n^2R_L=(N_1/N_2)^2R_L$; a 12 Ω secondary load with n=18.33 appears as about 4.03 kΩ at the primary.',
      'A transformer changes AC amplitude but not frequency: DC gives no output, and $\\Phi_m\\approx V_1/(4.44fN_1)$, so higher voltage or lower frequency saturates the core.',
      'Four supply stages: transformer (step-down + isolation) → bridge rectifier → filter → regulator; 12 V RMS peaks at 17 V and a big-cap bridge output is about 14.4 V, so use a 15 V secondary for a 7812.',
    ],
    ja: [
      '理想変圧器の 3 式：$V_1/V_2=N_1/N_2=n$、$I_1/I_2=N_2/N_1=1/n$、$P_1=P_2$（または $V_1I_1=V_2I_2$）。昇圧すれば必ず電流は減ります。',
      'インピーダンス反射：$R_{in}=n^2R_L=(N_1/N_2)^2R_L$。二次 12 Ω、n=18.33 なら一次から約 4.03 kΩ に見えます。',
      '変圧器は交流の大きさを変えますが周波数は変えません。直流では出力ゼロ。$\\Phi_m\\approx V_1/(4.44fN_1)$ なので、電圧上昇や周波数低下は磁芯を飽和させます。',
      '安定化電源の 4 段階：電源トランス（降圧＋絶縁）→ ブリッジ整流 → 平滑 → 安定化。二次 12 V 実効値は波高値 17 V、大容量コンデンサ付きブリッジ出力は約 14.4 V で、7812 には 15 V の二次側が適します。',
    ],
    ko: [
      '이상적인 변압기 세 식: $V_1/V_2=N_1/N_2=n$, $I_1/I_2=N_2/N_1=1/n$, $P_1=P_2$(또는 $V_1I_1=V_2I_2$). 전압을 올리면 전류는 반드시 줄어듭니다.',
      '임피던스 반사: $R_{in}=n^2R_L=(N_1/N_2)^2R_L$; 2차 12 Ω, n=18.33이면 1차에서 약 4.03 kΩ으로 보입니다.',
      '변압기는 교류의 크기만 바꾸고 주파수는 바꾸지 않습니다. 직류에서는 출력이 0이고, $\\Phi_m\\approx V_1/(4.44fN_1)$이므로 전압이 오르거나 주파수가 내려가면 자심이 포화됩니다.',
      '안정화 전원 4단계: 전원 변압기(강압+절연) → 브리지 정류 → 평활 → 안정화. 2차 12 V 실효값은 최댓값 17 V, 큰 커패시터를 단 브리지 출력은 약 14.4 V이므로 7812에는 15 V 2차가 알맞습니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '理想变压器原边 $N_1=1100$ 匝、副边 $N_2=60$ 匝，原边加 220 V 有效值交流，副边空载电压（有效值）约为？',
        en: 'An ideal transformer has $N_1=1100$ primary turns and $N_2=60$ secondary turns, with 220 V RMS applied to the primary. Its no-load secondary voltage (RMS) is about:',
        ja: '理想変圧器の一次巻数 $N_1=1100$、二次巻数 $N_2=60$ で、一次に 220 V 実効値の交流を加えました。二次の無負荷電圧（実効値）はおよそ？',
        ko: '이상적인 변압기의 1차 권수 $N_1=1100$, 2차 권수 $N_2=60$이고 1차에 220 V 실효값 교류를 가했습니다. 2차 무부하 전압(실효값)은 약 얼마일까요?',
      },
      options: {
        zh: ['12 V', '24 V', '6 V', '220 V'],
        en: ['12 V', '24 V', '6 V', '220 V'],
        ja: ['12 V', '24 V', '6 V', '220 V'],
        ko: ['12 V', '24 V', '6 V', '220 V'],
      },
      answer: 0,
      explain: {
        zh: '$V_2=V_1N_2/N_1=220\\times60/1100=12\\ \\text{V}$，匝数比 $n=N_1/N_2\\approx18.3$ 为降压。若副边接 12 Ω 负载（1 A），原边电流约 $1/18.3\\approx54.5\\ \\text{mA}$。24 V 需要 120 匝副边，6 V 是 30 匝，220 V 是 1:1 隔离的情况。',
        en: '$V_2=V_1N_2/N_1=220\\times60/1100=12\\ \\text{V}$; the turns ratio $n=N_1/N_2\\approx18.3$ steps the voltage down. With a 12 Ω load (1 A) the primary draws about $1/18.3\\approx54.5\\ \\text{mA}$. 24 V would need 120 secondary turns, 6 V needs 30 turns, and 220 V is the 1:1 isolation case.',
        ja: '$V_2=V_1N_2/N_1=220\\times60/1100=12\\ \\text{V}$ で、巻数比 $n=N_1/N_2\\approx18.3$ の降圧です。二次に 12 Ω の負荷（1 A）をつなぐと一次電流は約 $1/18.3\\approx54.5\\ \\text{mA}$ です。24 V には 120 巻、6 V には 30 巻が必要で、220 V は 1:1 絶縁の場合です。',
        ko: '$V_2=V_1N_2/N_1=220\\times60/1100=12\\ \\text{V}$이고 권수비 $n=N_1/N_2\\approx18.3$인 강압입니다. 2차에 12 Ω 부하(1 A)를 달면 1차 전류는 약 $1/18.3\\approx54.5\\ \\text{mA}$입니다. 24 V는 2차 120번, 6 V는 30번이 필요하며 220 V는 1:1 절연의 경우입니다.',
      },
    },
    {
      question: {
        zh: '220 V→12 V 理想变压器（$N_1/N_2\\approx18.33$）副边接 12 Ω 负载，从原边看进去的等效电阻约为？',
        en: 'A 220 V→12 V ideal transformer ($N_1/N_2\\approx18.33$) has a 12 Ω load on its secondary. The equivalent resistance seen at the primary is about:',
        ja: '220 V→12 V の理想変圧器（$N_1/N_2\\approx18.33$）の二次側に 12 Ω の負荷をつなぎました。一次側から見た等価抵抗はおよそ？',
        ko: '220 V→12 V 이상적인 변압기($N_1/N_2\\approx18.33$)의 2차측에 12 Ω 부하를 달았습니다. 1차측에서 본 등가 저항은 약 얼마일까요?',
      },
      options: {
        zh: ['12 Ω', '220 Ω', '4.03 kΩ', '48 Ω'],
        en: ['12 Ω', '220 Ω', '4.03 kΩ', '48 Ω'],
        ja: ['12 Ω', '220 Ω', '4.03 kΩ', '48 Ω'],
        ko: ['12 Ω', '220 Ω', '4.03 kΩ', '48 Ω'],
      },
      answer: 2,
      explain: {
        zh: '$R_{in}=n^2R_L=(220/12)^2\\times12\\approx336.1\\times12\\approx4.03\\ \\text{kΩ}$。校验：副边 12 V/12 Ω = 1 A，原边电流约 $1/18.33=54.5\\ \\text{mA}$，$220/0.0545\\approx4.03\\ \\text{kΩ}$。12 Ω 是忘了做阻抗变换，220 Ω 是把 220 V 直接当成电阻值，48 Ω 没有依据。',
        en: '$R_{in}=n^2R_L=(220/12)^2\\times12\\approx336.1\\times12\\approx4.03\\ \\text{kΩ}$. Check: 12 V across 12 Ω gives 1 A, the primary current is about $1/18.33=54.5\\ \\text{mA}$, and $220/0.0545\\approx4.03\\ \\text{kΩ}$. 12 Ω forgets the transformation, 220 Ω mistakes the supply voltage for a resistance, and 48 Ω has no basis.',
        ja: '$R_{in}=n^2R_L=(220/12)^2\\times12\\approx336.1\\times12\\approx4.03\\ \\text{kΩ}$ です。検算：12 V/12 Ω = 1 A、一次電流は約 $1/18.33=54.5\\ \\text{mA}$、$220/0.0545\\approx4.03\\ \\text{kΩ}$。12 Ω は変換を忘れた値、220 Ω は電源電圧を抵抗値と取り違えた値、48 Ω には根拠がありません。',
        ko: '$R_{in}=n^2R_L=(220/12)^2\\times12\\approx336.1\\times12\\approx4.03\\ \\text{kΩ}$입니다. 검산: 12 V/12 Ω = 1 A, 1차 전류는 약 $1/18.33=54.5\\ \\text{mA}$, $220/0.0545\\approx4.03\\ \\text{kΩ}$입니다. 12 Ω은 변환을 잊은 값, 220 Ω은 전원 전압을 저항값으로 착각한 값, 48 Ω은 근거가 없습니다.',
      },
    },
    {
      question: {
        zh: '下列哪种情况变压器副边（稳态后）基本没有输出电压？',
        en: 'In which case does a transformer secondary give essentially no output voltage in steady state?',
        ja: '次のうち、定常状態で変圧器の二次側にほとんど出力電圧が出ないのはどれ？',
        ko: '다음 중 정상 상태에서 변압기 2차측에 출력 전압이 거의 나오지 않는 경우는?',
      },
      options: {
        zh: ['原边接 220 V、50 Hz 交流', '原边接 12 V 恒定直流', '副边开路（空载）', '副边接桥式整流器'],
        en: ['Primary connected to 220 V, 50 Hz AC', 'Primary connected to a steady 12 V DC', 'Secondary open-circuited (no load)', 'Secondary connected to a bridge rectifier'],
        ja: ['一次側に 220 V・50 Hz の交流をつなぐ', '一次側に 12 V の一定直流をつなぐ', '二次側を開放（無負荷）にする', '二次側にブリッジ整流器をつなぐ'],
        ko: ['1차측에 220 V, 50 Hz 교류를 연결', '1차측에 12 V 일정한 직류를 연결', '2차측을 개방(무부하)으로 둠', '2차측에 브리지 정류기를 연결'],
      },
      answer: 1,
      explain: {
        zh: '恒定直流产生恒定磁通，$\\mathrm{d}\\Phi/\\mathrm{d}t=0$，副边没有感应电动势（只有接通瞬间的一下冲击），长时间还会因绕组电阻小而过热。空载时副边仍有电压（且比满载高）；接整流器、50 Hz 交流都正常工作，所以另外三项都有输出。',
        en: 'Steady DC makes steady flux, $\\mathrm{d}\\Phi/\\mathrm{d}t=0$, so there is no induced secondary EMF (only a brief kick at switch-on), and the small winding resistance lets the coil overheat over time. An open secondary still has voltage (higher than at full load), and a rectifier or 50 Hz AC works normally — so the other three all give output.',
        ja: '一定の直流は磁束を変えないので $\\mathrm{d}\\Phi/\\mathrm{d}t=0$ となり、二次に誘導起電力は生じません（投入瞬間の一瞬の衝撃だけ）。長時間続くと巻線抵抗が小さいため過熱します。二次開放でも電圧はあり（全負荷より高め）、整流器や 50 Hz 交流でも正常に出力するので、他の 3 つは出力があります。',
        ko: '일정한 직류는 자속을 변하지 않게 하므로 $\\mathrm{d}\\Phi/\\mathrm{d}t=0$이 되어 2차에 유도 기전력이 생기지 않습니다(투입 순간의 짧은 충격만 있음). 오래 두면 권선 저항이 작아 과열됩니다. 2차 개방에도 전압은 있고(만부하보다 높음), 정류기나 50 Hz 교류도 정상 동작하므로 나머지 세 경우는 모두 출력이 있습니다.',
      },
    },
  ],
  related: ['inductor', 'capacitor', 'diode', 'voltage-regulator'],
  lab: { engine: 'transformer' },
  model3d: { kind: 'module', label: '220 V → 12 V', bodyColor: '#1f3b57', accent: '#ee5b2b', pins: 4 },
  sources: [
    '模拟电子技术 · 第十一章 直流稳压电源（电源变压器与整流滤波）',
    '模拟电子技术 · 第一章 绪论 / 电路基础（互感元件）',
    '核心讲义 · 模电 七、直流稳压电源（四个环节与 78×× 计算）',
    '核心讲义 · 模电 一、二极管与整流（桥式整流与电容滤波）',
  ],
};

export default transformer;
