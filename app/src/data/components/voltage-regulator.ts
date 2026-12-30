import type { ComponentDoc } from '../../types';

const voltageRegulator: ComponentDoc = {
  id: 'voltage-regulator',
  course: 'analog',
  category: 'power',
  chapter: 'analog-11',
  order: 15,
  level: 'beginner',
  name: { zh: '线性稳压器', en: 'Linear Voltage Regulator', ja: 'リニア電圧レギュレータ', ko: '선형 전압 레귤레이터' },
  alias: { zh: '三端稳压器 / 78xx / LM7805 / LM317', en: 'Three-terminal regulator / 78xx / LM7805 / LM317', ja: '3 端子レギュレータ / 78xx / LM7805 / LM317', ko: '3단자 레귤레이터 / 78xx / LM7805 / LM317' },
  symbol: 'regulator',
  tagline: {
    zh: '把忽高忽低的“毛糙直流”熨成一条平直的电压：7805 输出的永远是稳稳的 +5 V。',
    en: 'It irons rough, wandering DC into a flat voltage line: a 7805 always delivers a steady +5 V.',
    ja: '荒れた直流をまっすぐな電圧にアイロンがけ。7805 はいつでも安定した +5 V を出します。',
    ko: '거칠게 흔들리는 직류를 평평한 전압선으로 다림질합니다. 7805는 언제나 흔들림 없는 +5 V를 냅니다.',
  },
  analogy: {
    zh: '把稳压器想成大楼里的恒压供水阀：市政水压忽高忽低、用水量时大时小，阀门就自动开大或关小，让住户龙头流出的水压始终一样。代价是多余的水压被阀门“憋”掉，变成热量散掉——所以输入 12 V、输出 5 V 时，约 58% 的功率白白变成热，电流大时必须装散热片。',
    en: 'Think of a regulator as a constant-pressure water valve for a building: mains pressure surges and taps open and close, yet the valve automatically opens wider or closes down so every tap sees the same pressure. The price is that the excess pressure is throttled away as heat — with 12 V in and 5 V out, roughly 58% of the power becomes heat, which is why big currents need a heatsink.',
    ja: 'レギュレータは建物の定圧給水バルブのようなものです。元の水圧が上下し、蛇口の使用量が変わっても、バルブが自動で開閉して各蛇口の水圧を一定に保ちます。代償は余分な水圧が絞られて熱になることです。12 V 入力・5 V 出力なら電力の約 58% が熱になるため、大電流では放熱器が必要です。',
    ko: '레귤레이터는 건물의 정압 급수 밸브와 같습니다. 수돗물 압력이 오르내리고 사용량이 변해도 밸브가 자동으로 열고 닫혀 모든 수도꼭지의 수압을 일정하게 유지합니다. 대가는 남는 압력이 조여져 열로 버려진다는 점입니다. 12 V 입력, 5 V 출력이면 전력의 약 58%가 열이 되므로 큰 전류에서는 방열판이 필요합니다.',
  },
  overview: {
    zh: '线性稳压器（三端集成稳压器）是把不稳定的直流输入变成稳定直流输出的电路，最常用的 78xx 系列输出固定正电压（7805 → +5 V、7812 → +12 V），79xx 系列输出负电压。完整的线性稳压电源由电源变压器、桥式整流、滤波电容和稳压器四部分串联组成，稳压器位于滤波之后，把随电网波动和负载变化而起伏的电压“削平”。它内部用基准电压、取样分压、误差放大和串联调整管构成深度负反馈，输出纹波小、外围只需两个小电容，非常适合给单片机、传感器和模拟电路供电。使用前提是输入电压始终比输出高 2–3 V 以上（压差 dropout），而多余的电压乘以负载电流都会变成调整管上的热量，所以大电流时必须校核功耗并加散热片。',
    en: 'A linear voltage regulator (three-terminal regulator) turns an unsteady DC input into a steady DC output; the common 78xx series gives fixed positive voltages (7805 → +5 V, 7812 → +12 V) and the 79xx series gives negative ones. A complete linear supply chains a mains transformer, bridge rectifier, filter capacitor, and regulator, with the regulator last, flattening the ripple caused by mains and load changes. Inside, a reference, a feedback divider, an error amplifier, and a series pass transistor form deep negative feedback, so output ripple is low and only two small capacitors are needed; that makes it ideal for microcontrollers, sensors, and analog blocks. The catch is dropout: the input must stay at least 2–3 V above the output at all times, while the excess voltage times load current becomes heat in the pass transistor, so high-current designs must check power and add a heatsink.',
    ja: 'リニア電圧レギュレータ（3 端子レギュレータ）は、不安定な直流入力から安定した直流出力を作る回路です。最も一般的な 78xx シリーズは固定の正電圧（7805 → +5 V、7812 → +12 V）を、79xx シリーズは負電圧を出力します。完全なリニア電源は電源トランス、ブリッジ整流器、平滑コンデンサ、レギュレータを順につなぎ、最後のレギュレータが電源変動や負荷変動による電圧のうねりを平らにします。内部では基準電圧、帰還分圧器、誤差増幅器、直列パストランジスタが深い負帰還を構成するため、出力リップルが小さく、外付け部品は小さなコンデンサ 2 個だけ。マイコンやセンサ、アナログ回路の電源に最適です。注意点はドロップアウトで、入力は常に出力より 2〜3 V 以上高く保つ必要があり、余分な電圧×負荷電流はパストランジスタの熱になるため、大電流設計では消費電力の確認と放熱器が欠かせません。',
    ko: '선형 전압 레귤레이터(3단자 레귤레이터)는 불안정한 직류 입력을 안정된 직류 출력으로 바꾸는 회로입니다. 가장 흔한 78xx 계열은 고정 양전압(7805 → +5 V, 7812 → +12 V)을, 79xx 계열은 음전압을 출력합니다. 완전한 선형 전원은 전원 변압기, 브리지 정류기, 평활 커패시터, 레귤레이터를 차례로 연결하며, 마지막 레귤레이터가 전원 변동과 부하 변동으로 생긴 전압 출렁임을 평평하게 만듭니다. 내부에서는 기준 전압, 궤환 분압기, 오차 증폭기, 직렬 패스 트랜지스터가 깊은 부궤환을 이루어 출력 리플이 작고 외부 부품은 작은 커패시터 두 개면 충분합니다. 마이크로컨트롤러, 센서, 아날로그 회로 전원에 아주 적합합니다. 관건은 드롭아웃으로, 입력은 항상 출력보다 2~3 V 이상 높아야 하고 남는 전압×부하 전류는 패스 트랜지스터의 열이 되므로 대전류 설계에서는 소비 전력 확인과 방열판이 필수입니다.',
  },
  principle: [
    {
      title: { zh: '① 线性电源四环节：变压 → 整流 → 滤波 → 稳压', en: '① Four stages of a linear supply: transformer → rectifier → filter → regulator', ja: '① リニア電源の 4 段階：変圧 → 整流 → 平滑 → 安定化', ko: '① 선형 전원의 4단계: 변압 → 정류 → 평활 → 안정화' },
      text: {
        zh: '市电 220 V/50 Hz 先经电源变压器降到安全低压 $V_2$（有效值），再经桥式整流得到脉动直流：无滤波时平均值约 $0.9V_2$，接大电容滤波后空载/轻载平均值升到约 $1.2V_2$（1.1–1.2 $V_2$）。滤波电容按 $R_LC\\ge(3\\sim5)T/2$ 选取，50 Hz 市电全波整流后的脉动周期 $T/2=10$ ms，例如 $V_2=15$ V、负载 0.5 A（$R_L=24$ Ω）时需 $C\\ge(3\\sim5)\\times10\\text{ ms}/24\\text{ Ω}\\approx1250\\sim2080\\text{ µF}$，可选 2200 µF/35 V。最后一级才轮到稳压器：它把约 18 V 的带纹波直流变成稳定的 12 V，前面不滤波或纹波太大，稳压器输入会周期性掉到压差以下而失去稳压。',
        en: 'Mains 220 V/50 Hz first drops through a power transformer to a safe low voltage $V_2$ (RMS), then a bridge rectifier makes pulsating DC: about $0.9V_2$ average without a filter, rising to roughly $1.2V_2$ with a large filter capacitor (1.1–1.2 $V_2$). Size the filter by $R_LC\\ge(3\\sim5)T/2$; with 50 Hz mains the full-wave ripple period is $T/2=10$ ms, so for $V_2=15$ V at 0.5 A ($R_L=24$ Ω) you need $C\\ge(3\\sim5)\\times10\\text{ ms}/24\\text{ Ω}\\approx1250\\sim2080\\text{ µF}$, say 2200 µF/35 V. Only then comes the regulator, which turns about 18 V of rippled DC into a steady 12 V; skip the filter or leave too much ripple and the regulator input periodically dips below dropout, destroying regulation.',
        ja: '商用電源 220 V/50 Hz をまず電源トランスで安全な低電圧 $V_2$（実効値）に下げ、ブリッジ整流で脈動直流を得ます。フィルタなしの平均は約 $0.9V_2$、大きなコンデンサを付けると約 $1.2V_2$（1.1〜1.2 $V_2$）まで上がります。平滑コンデンサは $R_LC\\ge(3\\sim5)T/2$ で選びます。50 Hz 全波整流の脈動周期は $T/2=10$ ms なので、$V_2=15$ V・0.5 A（$R_L=24$ Ω）なら $C\\ge(3\\sim5)\\times10\\text{ ms}/24\\text{ Ω}\\approx1250\\sim2080\\text{ µF}$、2200 µF/35 V を選べばよいです。最後にレギュレータが約 18 V のリップル付き直流を安定した 12 V にします。フィルタを省いたりリップルが大きすぎたりすると、入力が周期的にドロップアウト以下へ落ちて安定化できなくなります。',
        ko: '상용 전원 220 V/50 Hz를 먼저 전원 변압기로 안전한 저전압 $V_2$(실효값)로 낮추고, 브리지 정류로 맥동 직류를 만듭니다. 필터가 없을 때 평균은 약 $0.9V_2$, 큰 커패시터를 달면 약 $1.2V_2$(1.1~1.2 $V_2$)로 올라갑니다. 평활 커패시터는 $R_LC\\ge(3\\sim5)T/2$로 고릅니다. 50 Hz 전원의 전파 정류 맥동 주기는 $T/2=10$ ms이므로, $V_2=15$ V·0.5 A($R_L=24$ Ω)이면 $C\\ge(3\\sim5)\\times10\\text{ ms}/24\\text{ Ω}\\approx1250\\sim2080\\text{ µF}$이고 2200 µF/35 V를 선택하면 됩니다. 그다음에야 레귤레이터가 약 18 V의 리플 있는 직류를 안정된 12 V로 만듭니다. 필터를 생략하거나 리플이 너무 크면 입력이 주기적으로 드롭아웃 아래로 떨어져 정전압 동작을 잃습니다.',
      },
    },
    {
      title: { zh: '② 串联反馈稳压：基准、取样、调整管与压差', en: '② Series-feedback regulation: reference, divider, pass transistor, and dropout', ja: '② 直列帰還による安定化：基準、分圧、パストランジスタ、ドロップアウト', ko: '② 직렬 궤환 안정화: 기준, 분압, 패스 트랜지스터, 드롭아웃' },
      text: {
        zh: '稳压器内部是一个深度负反馈环路：输出电压 $V_O$ 经电阻 $R_1$、$R_2$ 取样，与基准电压 $V_{ref}$ 比较，误差放大器驱动串联调整管改变其 $V_{CE}$，从而把 $V_O$ 拉回设定值。深度负反馈下近似有 $V_O\\approx V_{ref}(1+R_2/R_1)$，例如 $V_{ref}=2.5$ V、$R_1=1$ kΩ、$R_2=3$ kΩ 时 $V_O\\approx2.5\\times(1+3)=10$ V；78xx 把 $R_1$、$R_2$ 和基准都集成在片内，所以输出固定。要维持这个环路工作，调整管必须始终有足够的 $V_{CE}$ 裕量，这就是压差（dropout）：78xx 一般要求 $V_I\\ge V_O+2\\sim3$ V，低于此值时调整管饱和，输出只能跟着输入下降。',
        en: 'Inside the regulator is a deep negative-feedback loop: a divider $R_1$, $R_2$ samples the output $V_O$ and compares it with a reference $V_{ref}$, and an error amplifier drives the series pass transistor to adjust its $V_{CE}$ and pull $V_O$ back to the target. In deep feedback, $V_O\\approx V_{ref}(1+R_2/R_1)$: for $V_{ref}=2.5$ V, $R_1=1$ kΩ, $R_2=3$ kΩ, $V_O\\approx2.5\\times(1+3)=10$ V; the 78xx family integrates $R_1$, $R_2$, and the reference on-chip, which fixes the output. To keep this loop alive, the pass transistor needs enough $V_{CE}$ headroom, the dropout requirement: 78xx parts generally need $V_I\\ge V_O+2\\sim3$ V; below that the pass transistor saturates and the output simply follows the input down.',
        ja: 'レギュレータの内部は深い負帰還ループです。出力 $V_O$ を抵抗 $R_1$、$R_2$ で分圧して基準電圧 $V_{ref}$ と比較し、誤差増幅器が直列パストランジスタの $V_{CE}$ を変えて $V_O$ を目標値へ戻します。深い負帰還では $V_O\\approx V_{ref}(1+R_2/R_1)$ となり、$V_{ref}=2.5$ V、$R_1=1$ kΩ、$R_2=3$ kΩ なら $V_O\\approx2.5\\times(1+3)=10$ V です。78xx は $R_1$、$R_2$、基準をすべて内部に集積しているので出力が固定されます。ループが働くにはパストランジスタに十分な $V_{CE}$ の余裕が必要で、これがドロップアウトです。78xx は一般に $V_I\\ge V_O+2\\sim3$ V を要求し、それより低いとパストランジスタが飽和して出力は入力に追従して下がります。',
        ko: '레귤레이터 내부는 깊은 부궤환 루프입니다. 출력 $V_O$를 저항 $R_1$, $R_2$로 분압해 기준 전압 $V_{ref}$와 비교하고, 오차 증폭기가 직렬 패스 트랜지스터의 $V_{CE}$를 조절해 $V_O$를 목표값으로 되돌립니다. 깊은 부궤환에서 $V_O\\approx V_{ref}(1+R_2/R_1)$이며, $V_{ref}=2.5$ V, $R_1=1$ kΩ, $R_2=3$ kΩ이면 $V_O\\approx2.5\\times(1+3)=10$ V입니다. 78xx는 $R_1$, $R_2$, 기준 전압을 모두 내부에 집적해 출력이 고정됩니다. 이 루프가 동작하려면 패스 트랜지스터에 충분한 $V_{CE}$ 여유가 있어야 하며, 이것이 드롭아웃입니다. 78xx는 보통 $V_I\\ge V_O+2\\sim3$ V를 요구하고, 그보다 낮으면 패스 트랜지스터가 포화되어 출력이 입력을 따라 내려갑니다.',
      },
    },
    {
      title: { zh: '③ 78xx/79xx 三端接法：引脚、方向与两个小电容', en: '③ Wiring 78xx/79xx: pins, polarity, and the two small capacitors', ja: '③ 78xx/79xx の接続：ピン、極性、2 個の小さなコンデンサ', ko: '③ 78xx/79xx 배선: 핀, 극성, 작은 커패시터 두 개' },
      text: {
        zh: '78xx 只有三个端子：IN（输入）、GND（地）、OUT（输出），TO-220 封装的引脚顺序是 1=IN、2=GND、3=OUT，金属散热片与 GND 内部相连；79xx 输出负压，引脚顺序不同（1=GND、2=IN、3=OUT），不能直接替换。典型应用在输入端就近接 0.33 µF、输出端就近接 0.1 µF 电容到地，用来补偿引线电感、防止高频自激并改善负载瞬态响应；输入端的较大电解电容则负责储能和滤除低频纹波。7805 输出 +5 V、7905 输出 −5 V、7812 输出 +12 V，型号后两位就是输出电压值。',
        en: 'A 78xx has just three terminals — IN, GND, OUT — with the TO-220 pinout 1=IN, 2=GND, 3=OUT, and the metal tab internally tied to GND; 79xx parts give a negative output with a different pin order (1=GND, 2=IN, 3=OUT), so they are not drop-in replacements. The standard wiring adds 0.33 µF from input to ground and 0.1 µF from output to ground, placed close to the pins, to compensate lead inductance, prevent high-frequency oscillation, and improve load-transient response; a larger input electrolytic handles bulk storage and low-frequency ripple. 7805 gives +5 V, 7905 gives −5 V, and 7812 gives +12 V — the last two digits of the part number are the output voltage.',
        ja: '78xx は IN、GND、OUT の 3 端子だけです。TO-220 のピン順は 1=IN、2=GND、3=OUT で、金属タブは内部で GND につながっています。79xx は負電圧出力でピン順が異なり（1=GND、2=IN、3=OUT）、そのまま差し替えることはできません。標準的な使い方では入力−グランド間に 0.33 µF、出力−グランド間に 0.1 µF をピンの近くに付け、リードのインダクタンスを補償して高周波発振を防ぎ、負荷過渡応答を改善します。入力側の大きめの電解コンデンサはエネルギー蓄積と低周波リップルの除去を担います。7805 は +5 V、7905 は −5 V、7812 は +12 V で、型番の下 2 桁が出力電圧です。',
        ko: '78xx는 IN, GND, OUT 세 단자뿐이며, TO-220 핀 순서는 1=IN, 2=GND, 3=OUT이고 금속 탭은 내부에서 GND에 연결됩니다. 79xx는 음전압을 출력하고 핀 순서가 달라(1=GND, 2=IN, 3=OUT) 그대로 바꿔 끼울 수 없습니다. 표준 배선은 입력–접지 사이에 0.33 µF, 출력–접지 사이에 0.1 µF를 핀 가까이에 달아 리드 인덕턴스를 보상하고 고주파 발진을 막으며 부하 과도 응답을 개선합니다. 입력 쪽의 큰 전해 커패시터는 에너지 저장과 저주파 리플 제거를 맡습니다. 7805는 +5 V, 7905는 −5 V, 7812는 +12 V이며, 품번 끝 두 자리가 출력 전압입니다.',
      },
    },
    {
      title: { zh: '④ 功耗与散热：多余电压都变成了热', en: '④ Power and heat: all the excess voltage becomes heat', ja: '④ 消費電力と放熱：余分な電圧はすべて熱になる', ko: '④ 소비 전력과 방열: 남는 전압은 모두 열이 된다' },
      text: {
        zh: '线性稳压器像一个“按需消耗”的串联电阻，调整管功耗近似 $P_D\\approx(V_I-V_O)I_O$（忽略几 mA 的静态电流）。例如 7805 输入 12 V、输出 0.5 A 时 $P_D=(12-5)\\times0.5=3.5$ W；TO-220 不加散热片时结到环境热阻约 65 °C/W，温升将达 $3.5\\times65\\approx228$ °C，芯片必然过热保护或烧毁。加散热片后按 $T_J=T_A+P_D(R_{\\theta JC}+R_{\\theta CS}+R_{\\theta SA})$ 校核，环境 40 °C、$T_{J(max)}=125$ °C、$R_{\\theta JC}=5$ °C/W 时，总热阻不得超过 $(125-40)/3.5\\approx24.3$ °C/W，散热片热阻需约 19 °C/W 以下。工程上还可用“输入电压别选太高、负载电流大时用开关电源”来减少这部分热量。',
        en: 'A linear regulator behaves like a series resistor that burns whatever is left over: pass-transistor dissipation is approximately $P_D\\approx(V_I-V_O)I_O$, neglecting a few mA of quiescent current. For a 7805 with 12 V in and 0.5 A out, $P_D=(12-5)\\times0.5=3.5$ W; a bare TO-220 has a junction-to-ambient thermal resistance near 65 °C/W, so the rise would be $3.5\\times65\\approx228$ °C and the chip would thermally shut down or fail. With a heatsink, check $T_J=T_A+P_D(R_{\\theta JC}+R_{\\theta CS}+R_{\\theta SA})$: at 40 °C ambient, $T_{J(max)}=125$ °C, and $R_{\\theta JC}=5$ °C/W, total thermal resistance must stay below $(125-40)/3.5\\approx24.3$ °C/W, so the heatsink needs roughly 19 °C/W or better. In practice, keep $V_I$ no higher than necessary and switch to a switching regulator for large load currents to avoid burning this heat.',
        ja: 'リニアレギュレータは余った電圧を消費する直列抵抗のようなもので、パストランジスタの消費電力は約 $P_D\\approx(V_I-V_O)I_O$ です（数 mA の静止電流は無視）。7805 に 12 V 入力・0.5 A 出力なら $P_D=(12-5)\\times0.5=3.5$ W です。放熱器なしの TO-220 は接合部から周囲への熱抵抗が約 65 °C/W なので、温度上昇は $3.5\\times65\\approx228$ °C にもなり、サーマルシャットダウンか破壊に至ります。放熱器を付ける場合は $T_J=T_A+P_D(R_{\\theta JC}+R_{\\theta CS}+R_{\\theta SA})$ で確認します。周囲 40 °C、$T_{J(max)}=125$ °C、$R_{\\theta JC}=5$ °C/W なら全熱抵抗は $(125-40)/3.5\\approx24.3$ °C/W 以下、放熱器は約 19 °C/W 以下が必要です。実務では $V_I$ を必要な分だけに抑え、大電流ではスイッチング電源に替えて発熱を減らします。',
        ko: '선형 레귤레이터는 남는 전압을 태워 버리는 직렬 저항과 같아서, 패스 트랜지스터 소비 전력은 대략 $P_D\\approx(V_I-V_O)I_O$입니다(수 mA의 대기 전류는 무시). 7805에 12 V 입력, 0.5 A 출력이면 $P_D=(12-5)\\times0.5=3.5$ W입니다. 방열판 없는 TO-220의 접합–주위 열저항은 약 65 °C/W이므로 온도 상승은 $3.5\\times65\\approx228$ °C에 이르러 열 차단이나 파손으로 이어집니다. 방열판을 달면 $T_J=T_A+P_D(R_{\\theta JC}+R_{\\theta CS}+R_{\\theta SA})$로 확인합니다. 주위 40 °C, $T_{J(max)}=125$ °C, $R_{\\theta JC}=5$ °C/W이면 총 열저항은 $(125-40)/3.5\\approx24.3$ °C/W 이하여야 하므로 방열판은 약 19 °C/W 이하가 필요합니다. 실무에서는 $V_I$를 필요한 만큼만 잡고 대전류에서는 스위칭 전원으로 바꿔 발열을 줄입니다.',
      },
    },
    {
      title: { zh: '⑤ 可调稳压器 LM317 与整链计算', en: '⑤ The adjustable LM317 and the full-chain calculation', ja: '⑤ 可変レギュレータ LM317 と全体の計算', ko: '⑤ 가변 레귤레이터 LM317와 전체 체인 계산' },
      text: {
        zh: 'LM317（TO-220：1=ADJ、2=OUT、3=IN）是可调三端线性稳压器，它在 OUT 与 ADJ 之间维持 1.25 V 的基准，$R_1$ 跨接在 OUT–ADJ 之间、$R_2$ 接在 ADJ–GND 之间，忽略 ADJ 脚约 50 µA 的电流时 $V_O\\approx1.25(1+R_2/R_1)$，输出范围约 1.25–37 V；$R_1$ 常取 240 Ω 以提供数据手册要求的最小负载电流（约 3.5–10 mA）。整链计算按“$V_2\\to V_I\\approx1.2V_2\\to V_O$”顺序：以 $V_2=15$ V、7812、负载 0.5 A 为例，$V_I\\approx18$ V，压差 $18-12=6$ V，功耗 $6\\times0.5=3$ W，需加散热片；电网下降 10% 时 $V_2^{\\prime}=13.5$ V、$V_I^{\\prime}\\approx16.2$ V，仍高于 7812 所需的最小输入 $12+2.5=14.5$ V，所以还能稳压，但纹波余量已经变小。若 $R_1=240$ Ω、$R_2=720$ Ω，则 $V_O\\approx1.25\\times(1+720/240)=5.0$ V。',
        en: 'The LM317 (TO-220: 1=ADJ, 2=OUT, 3=IN) is an adjustable three-terminal regulator that holds 1.25 V between OUT and ADJ; with $R_1$ across OUT–ADJ and $R_2$ from ADJ to GND, and ignoring the roughly 50 µA ADJ pin current, $V_O\\approx1.25(1+R_2/R_1)$ over about 1.25–37 V, with $R_1$ usually 240 Ω to draw the datasheet’s minimum load current (about 3.5–10 mA). Work the whole chain as $V_2\\to V_I\\approx1.2V_2\\to V_O$: for $V_2=15$ V, a 7812, and 0.5 A, $V_I\\approx18$ V, the drop is $18-12=6$ V, and dissipation is $6\\times0.5=3$ W, requiring a heatsink; with mains 10% low, $V_2^{\\prime}=13.5$ V gives $V_I^{\\prime}\\approx16.2$ V, still above the 14.5 V minimum ($12+2.5$ V) so regulation holds, though ripple headroom shrinks. With $R_1=240$ Ω and $R_2=720$ Ω, $V_O\\approx1.25\\times(1+720/240)=5.0$ V.',
        ja: 'LM317（TO-220：1=ADJ、2=OUT、3=IN）は OUT と ADJ の間に 1.25 V の基準を保つ可変 3 端子レギュレータです。$R_1$ を OUT–ADJ 間、$R_2$ を ADJ–GND 間に接続し、ADJ 端子の約 50 µA を無視すると $V_O\\approx1.25(1+R_2/R_1)$ で、出力範囲は約 1.25〜37 V です。$R_1$ はデータシートが要求する最小負荷電流（約 3.5〜10 mA）を流すため 240 Ω がよく使われます。回路全体は $V_2\\to V_I\\approx1.2V_2\\to V_O$ の順に計算します。$V_2=15$ V、7812、負荷 0.5 A なら $V_I\\approx18$ V、ドロップは $18-12=6$ V、消費電力は $6\\times0.5=3$ W で放熱器が必要です。電源が 10% 低下すると $V_2^{\\prime}=13.5$ V、$V_I^{\\prime}\\approx16.2$ V となり、7812 の最小入力 $12+2.5=14.5$ V をまだ上回るので安定化は保てますが、リップルの余裕は小さくなります。$R_1=240$ Ω、$R_2=720$ Ω なら $V_O\\approx1.25\\times(1+720/240)=5.0$ V です。',
        ko: 'LM317(TO-220: 1=ADJ, 2=OUT, 3=IN)는 OUT과 ADJ 사이에 1.25 V 기준을 유지하는 가변 3단자 레귤레이터입니다. $R_1$을 OUT–ADJ 사이에, $R_2$를 ADJ–GND 사이에 두고 ADJ 핀의 약 50 µA를 무시하면 $V_O\\approx1.25(1+R_2/R_1)$이며 출력 범위는 약 1.25~37 V입니다. $R_1$은 데이터시트가 요구하는 최소 부하 전류(약 3.5~10 mA)를 흘리려고 보통 240 Ω을 씁니다. 전체 체인은 $V_2\\to V_I\\approx1.2V_2\\to V_O$ 순서로 계산합니다. $V_2=15$ V, 7812, 부하 0.5 A이면 $V_I\\approx18$ V, 전압차 $18-12=6$ V, 소비 전력 $6\\times0.5=3$ W로 방열판이 필요합니다. 전원이 10% 내려가면 $V_2^{\\prime}=13.5$ V, $V_I^{\\prime}\\approx16.2$ V가 되어 7812의 최소 입력 $12+2.5=14.5$ V보다 아직 높으므로 정전압은 유지되지만 리플 여유는 줄어듭니다. $R_1=240$ Ω, $R_2=720$ Ω이면 $V_O\\approx1.25\\times(1+720/240)=5.0$ V입니다.',
      },
    },
    {
      title: { zh: '⑥ 线性与开关稳压：效率、纹波和选型', en: '⑥ Linear versus switching: efficiency, ripple, and choosing', ja: '⑥ リニアとスイッチング：効率、リップル、選定', ko: '⑥ 선형과 스위칭: 효율, 리플, 선택' },
      text: {
        zh: '线性稳压器的效率近似为 $\\eta\\approx V_O/V_I$（忽略静态电流），12 V 转 5 V 时只有约 42%，其余全变成热；开关稳压器让调整管工作在饱和/截止（或高频 PWM 开关），Buck 降压电路理想占空比 $D\\approx V_O/V_I$，12 V 转 5 V 时 $D\\approx0.42$，效率可达 80%–90%，体积小、支持升压/反相，但输出纹波和开关噪声更大、电路更复杂。线性稳压的优点是纹波小、无电感、无高频开关噪声、响应快、价格低，适合小电流或对噪声敏感的模拟/射频供电；评价它还有两个指标：线性调整率 $\\Delta V_O/\\Delta V_I$ 和负载调整率 $\\Delta V_O/\\Delta I_O$，数值越小越好，78xx 的纹波抑制比约 60–78 dB。选择时先算压差和功耗：若 $(V_I-V_O)I_O$ 超过 1–2 W 或输入输出压差很大，就应认真考虑开关方案加后级 LDO/滤波。',
        en: 'A linear regulator’s efficiency is roughly $\\eta\\approx V_O/V_I$ (ignoring quiescent current), so 12 V to 5 V is only about 42% efficient and the rest becomes heat; a switching regulator runs its pass device in saturation/cutoff (or high-frequency PWM), and an ideal Buck has duty cycle $D\\approx V_O/V_I$ — about 0.42 for 12 V to 5 V — with 80%–90% efficiency, small size, and support for boost or inverting topologies, at the cost of more output ripple, switching noise, and complexity. The linear regulator wins on low ripple, no inductor, no switching noise, fast response, and low cost, which suits low-current or noise-sensitive analog/RF rails; judge it also by line regulation $\\Delta V_O/\\Delta V_I$ and load regulation $\\Delta V_O/\\Delta I_O$ (smaller is better), with 78xx ripple rejection around 60–78 dB. Before choosing, compute dropout and dissipation: if $(V_I-V_O)I_O$ exceeds 1–2 W or the input–output gap is large, seriously consider a switcher followed by an LDO/filter.',
        ja: 'リニアレギュレータの効率はおよそ $\\eta\\approx V_O/V_I$（静止電流は無視）で、12 V から 5 V では約 42% しかなく、残りは熱になります。スイッチングレギュレータはパス素子を飽和／遮断（または高周波 PWM）で動作させ、理想 Buck のデューティ比は $D\\approx V_O/V_I$ です。12 V から 5 V なら $D\\approx0.42$、効率は 80%〜90% に達し、小型で昇圧や反転も可能ですが、出力リップルとスイッチングノイズが大きく回路も複雑です。リニアの利点は低リップル、インダクタ不要、スイッチングノイズなし、高速応答、低コストで、小電流やノイズに敏感なアナログ／RF 電源に向きます。評価指標には線形調整率 $\\Delta V_O/\\Delta V_I$ と負荷調整率 $\\Delta V_O/\\Delta I_O$ があり、小さいほど良く、78xx のリップル除去比は約 60〜78 dB です。選定前にドロップアウトと消費電力を計算し、$(V_I-V_O)I_O$ が 1〜2 W を超えるか入出力差が大きければ、スイッチング電源＋後段 LDO／フィルタを真剣に検討しましょう。',
        ko: '선형 레귤레이터의 효율은 대략 $\\eta\\approx V_O/V_I$(대기 전류 무시)여서 12 V에서 5 V로 낮추면 약 42%에 불과하고 나머지는 열이 됩니다. 스위칭 레귤레이터는 패스 소자를 포화/차단(또는 고주파 PWM)으로 동작시키며, 이상적인 Buck의 듀티비는 $D\\approx V_O/V_I$입니다. 12 V에서 5 V면 $D\\approx0.42$, 효율은 80%~90%에 달하고 크기가 작으며 승압·반전도 가능하지만 출력 리플과 스위칭 잡음이 크고 회로가 복잡합니다. 선형은 낮은 리플, 인덕터 불필요, 스위칭 잡음 없음, 빠른 응답, 낮은 가격이 장점이라 소전류나 잡음에 민감한 아날로그/RF 전원에 적합합니다. 평가 지표로는 선형 조정률 $\\Delta V_O/\\Delta V_I$와 부하 조정률 $\\Delta V_O/\\Delta I_O$가 있으며 작을수록 좋고, 78xx의 리플 제거비는 약 60~78 dB입니다. 고르기 전에 드롭아웃과 소비 전력을 계산해 $(V_I-V_O)I_O$가 1~2 W를 넘거나 입출력 차가 크면 스위칭 전원+후단 LDO/필터를 진지하게 검토하세요.',
      },
    },
  ],
  pins: [
    { name: '1', role: { zh: '输入端 IN：接整流滤波后的未稳压直流；必须始终 ≥ $V_O+2\\sim3$ V，并就近接 0.33 µF 到地（大电流另加电解电容储能）。', en: 'Input IN: unregulated DC after rectifier and filter; must stay at least $V_O+2\\sim3$ V, with 0.33 µF to ground close to the pin (add bulk electrolytic for high current).', ja: '入力 IN：整流・平滑後の未安定直流をつなぎます。常に $V_O+2\\sim3$ V 以上を保ち、ピンの近くに 0.33 µF をグランドへ入れます（大電流では電解コンデンサも追加）。', ko: '입력 IN: 정류·평활 후의 비안정 직류를 연결합니다. 항상 $V_O+2\\sim3$ V 이상을 유지하고, 핀 가까이에 0.33 µF를 접지로 답니다(대전류에는 전해 커패시터도 추가).' } },
    { name: '2', role: { zh: '公共地 GND：输入与输出的参考地；TO-220 金属散热片内部与 2 脚相连，安装时注意散热片是否允许接地。', en: 'Common ground GND: reference for input and output; the TO-220 metal tab is internally tied to pin 2, so check whether the heatsink may be grounded.', ja: '共通グランド GND：入力と出力の基準です。TO-220 の金属タブは 2 番ピンと内部でつながっているので、放熱器を接地してよいか確認します。', ko: '공통 접지 GND: 입력과 출력의 기준입니다. TO-220 금속 탭은 2번 핀과 내부에서 연결되므로 방열판을 접지해도 되는지 확인하세요.' } },
    { name: '3', role: { zh: '稳压输出 OUT：输出固定的 +5 V（7805）等稳定电压；就近接 0.1 µF 到地，输出电流不要超过额定值。', en: 'Regulated output OUT: delivers the fixed voltage (+5 V for a 7805); place 0.1 µF to ground close by and keep load current within rating.', ja: '安定化出力 OUT：+5 V（7805）などの固定電圧を出力します。近くに 0.1 µF をグランドへ入れ、負荷電流は定格内に抑えます。', ko: '안정화 출력 OUT: +5 V(7805) 같은 고정 전압을 출력합니다. 가까이에 0.1 µF를 접지로 달고 부하 전류를 정격 안에 두세요.' } },
  ],
  specs: [
    { label: { zh: '输出电压', en: 'Output voltage', ja: '出力電圧', ko: '출력 전압' }, value: { zh: '固定 +5 V（7805）；78xx 系列 5/6/8/9/12/15/18/24 V，79xx 为负压', en: 'Fixed +5 V (7805); 78xx family 5/6/8/9/12/15/18/24 V, 79xx negative', ja: '固定 +5 V（7805）。78xx シリーズは 5/6/8/9/12/15/18/24 V、79xx は負電圧', ko: '고정 +5 V(7805). 78xx 계열은 5/6/8/9/12/15/18/24 V, 79xx는 음전압' } },
    { label: { zh: '最大输出电流', en: 'Max output current', ja: '最大出力電流', ko: '최대 출력 전류' }, value: { zh: '约 1 A（峰值约 1.5–2.2 A，按封装与散热降额）', en: 'About 1 A (peak roughly 1.5–2.2 A, derated by package and heatsinking)', ja: '約 1 A（ピーク約 1.5〜2.2 A、パッケージと放熱で低減）', ko: '약 1 A(피크 약 1.5~2.2 A, 패키지·방열에 따라 감소)' } },
    { label: { zh: '压差（dropout）', en: 'Dropout voltage', ja: 'ドロップアウト電圧', ko: '드롭아웃 전압' }, value: { zh: '$V_I-V_O$ 至少 2–3 V（7805 典型约 2 V）', en: '$V_I-V_O$ at least 2–3 V (about 2 V typical for 7805)', ja: '$V_I-V_O$ は最低 2〜3 V（7805 で典型約 2 V）', ko: '$V_I-V_O$ 최소 2~3 V(7805 보통 약 2 V)' } },
    { label: { zh: '输入电压范围（7805）', en: 'Input voltage range (7805)', ja: '入力電圧範囲（7805）', ko: '입력 전압 범위(7805)' }, value: { zh: '7–35 V；低于 7 V 失去稳压，极限 35 V', en: '7–35 V; below 7 V regulation is lost, 35 V absolute maximum', ja: '7〜35 V、7 V 未満で安定化不能、絶対最大 35 V', ko: '7~35 V, 7 V 미만이면 정전압 불가, 절대 최대 35 V' } },
    { label: { zh: '纹波抑制比', en: 'Ripple rejection', ja: 'リップル除去比', ko: '리플 제거비' }, value: { zh: '约 60–78 dB（典型值，随型号与测试条件变化）', en: 'About 60–78 dB (typical; varies with part and test conditions)', ja: '約 60〜78 dB（典型値、品種と条件で変動）', ko: '약 60~78 dB(보통값, 품종·조건에 따라 변동)' } },
    { label: { zh: '静态电流', en: 'Quiescent current', ja: '静止電流', ko: '대기 전류' }, value: { zh: '约 5 mA（7805 典型，最大约 8 mA）', en: 'About 5 mA (typical for 7805; up to about 8 mA)', ja: '約 5 mA（7805 典型、最大約 8 mA）', ko: '약 5 mA(7805 보통, 최대 약 8 mA)' } },
  ],
  formulas: [
    { title: { zh: '线性稳压效率', en: 'Linear regulator efficiency', ja: 'リニアレギュレータの効率', ko: '선형 레귤레이터 효율' }, tex: String.raw`\eta=\frac{P_O}{P_I}\approx\frac{V_OI_O}{V_I^{}I_O}=\frac{V_O}{V_I}`, note: { zh: '忽略静态电流；12 V 转 5 V 时约 42%，其余 $(V_I-V_O)I_O$ 全变成热。', en: 'Ignoring quiescent current; 12 V to 5 V is about 42%, and the rest $(V_I-V_O)I_O$ becomes heat.', ja: '静止電流を無視。12 V から 5 V では約 42% で、残り $(V_I-V_O)I_O$ はすべて熱になります。', ko: '대기 전류를 무시한 식입니다. 12 V에서 5 V면 약 42%이고 나머지 $(V_I-V_O)I_O$는 모두 열이 됩니다.' } },
    { title: { zh: '调整管功耗', en: 'Pass-transistor dissipation', ja: 'パストランジスタの消費電力', ko: '패스 트랜지스터 소비 전력' }, tex: String.raw`P_D\approx(V_I-V_O)I_O+I_QV_I`, note: { zh: '主项是 $(V_I-V_O)I_O$；散热按 $T_J=T_A+P_DR_{\\theta JA}$ 校核，$R_{\\theta JA}$ 为结到环境总热阻。', en: 'The main term is $(V_I-V_O)I_O$; check heat with $T_J=T_A+P_DR_{\\theta JA}$, where $R_{\\theta JA}$ is total junction-to-ambient thermal resistance.', ja: '主項は $(V_I-V_O)I_O$。放熱は $T_J=T_A+P_DR_{\\theta JA}$ で確認し、$R_{\\theta JA}$ は接合部から周囲までの全熱抵抗です。', ko: '주항은 $(V_I-V_O)I_O$입니다. 발열은 $T_J=T_A+P_DR_{\\theta JA}$로 확인하며 $R_{\\theta JA}$는 접합–주위 총 열저항입니다.' } },
    { title: { zh: '78xx 最小输入电压', en: 'Minimum input for 78xx', ja: '78xx の最小入力電圧', ko: '78xx 최소 입력 전압' }, tex: String.raw`V_{I(\min)}=V_O+V_{drop},\qquad V_{drop}\approx2\sim3\,\text{V}`, note: { zh: '要按纹波谷值和电网 −10% 的最坏情况校核；7805 至少约 7 V，7812 至少约 14.5 V。', en: 'Check the ripple valley and −10% mains worst case; 7805 needs at least about 7 V, 7812 at least about 14.5 V.', ja: 'リップルの谷と電源 −10% の最悪条件で確認します。7805 は最低約 7 V、7812 は最低約 14.5 V が必要です。', ko: '리플 골과 전원 −10%의 최악 조건에서 확인합니다. 7805는 최소 약 7 V, 7812는 최소 약 14.5 V가 필요합니다.' } },
    { title: { zh: 'LM317 可调输出', en: 'LM317 adjustable output', ja: 'LM317 の可変出力', ko: 'LM317 가변 출력' }, tex: String.raw`V_O\approx1.25\left(1+\frac{R_2}{R_1}\right)+I_{ADJ}R_2`, note: { zh: '忽略 $I_{ADJ}\\approx50\\ \\mu$A 时用前一项；$R_1$ 常取 240 Ω，输出范围约 1.25–37 V。', en: 'Ignore the $I_{ADJ}\\approx50\\ \\mu$A term at first; $R_1$ is usually 240 Ω and the output spans about 1.25–37 V.', ja: 'まず $I_{ADJ}\\approx50\\ \\mu$A の項を無視します。$R_1$ は通常 240 Ω、出力範囲は約 1.25〜37 V です。', ko: '먼저 $I_{ADJ}\\approx50\\ \\mu$A 항을 무시합니다. $R_1$은 보통 240 Ω이고 출력 범위는 약 1.25~37 V입니다.' } },
    { title: { zh: 'Buck 理想占空比', en: 'Ideal Buck duty cycle', ja: '理想 Buck のデューティ比', ko: '이상 Buck 듀티비' }, tex: String.raw`D=\frac{V_O}{V_I},\qquad V_O\approx DV_I`, note: { zh: '连续导通模式（CCM）理想关系，忽略二极管与开关压降；实际效率约 80%–90%，需 LC 滤波。', en: 'Ideal CCM relation ignoring diode and switch drops; real efficiency is about 80%–90% and needs an LC filter.', ja: 'ダイオードとスイッチの電圧降下を無視した CCM の理想式。実際の効率は約 80%〜90% で、LC フィルタが必要です。', ko: '다이오드와 스위치 전압 강하를 무시한 CCM 이상식입니다. 실제 효율은 약 80%~90%이고 LC 필터가 필요합니다.' } },
  ],
  applications: [
    { title: { zh: '单片机与数字电路 5 V 电源', en: '5 V rail for microcontrollers and logic', ja: 'マイコン・ディジタル回路の 5 V 電源', ko: '마이크로컨트롤러·디지털 회로의 5 V 전원' }, text: { zh: '常见的 9 V 或 12 V 直流适配器经 7805 得到 +5 V，给单片机、74HC 逻辑和传感器供电；输入端接 0.33 µF、输出端接 0.1 µF，负载电流超过几百 mA 时加散热片。', en: 'A common 9 V or 12 V DC adapter feeds a 7805 to make +5 V for microcontrollers, 74HC logic, and sensors; add 0.33 µF at the input and 0.1 µF at the output, plus a heatsink once load current exceeds a few hundred mA.', ja: '一般的な 9 V や 12 V の直流アダプタを 7805 に入れて +5 V を作り、マイコン、74HC ロジック、センサに供給します。入力に 0.33 µF、出力に 0.1 µF を付け、負荷電流が数百 mA を超える場合は放熱器を追加します。', ko: '흔한 9 V 또는 12 V 직류 어댑터를 7805에 넣어 +5 V를 만들어 마이크로컨트롤러, 74HC 논리, 센서에 공급합니다. 입력에 0.33 µF, 출력에 0.1 µF를 달고 부하 전류가 수백 mA를 넘으면 방열판을 추가합니다.' } },
    { title: { zh: '低噪声模拟与传感器供电', en: 'Low-noise rails for analog and sensors', ja: 'アナログ・センサ向け低ノイズ電源', ko: '아날로그·센서용 저잡음 전원' }, text: { zh: '运放、ADC 基准和精密传感器对电源纹波敏感，常在开关电源之后再加一级线性稳压（或 LDO）做后级滤波，利用其 60 dB 以上的纹波抑制能力得到干净的电源。', en: 'Op-amps, ADC references, and precision sensors dislike rail ripple, so designs often follow a switching converter with a linear regulator (or LDO) as a post-filter, using its 60 dB-plus ripple rejection to get a clean rail.', ja: 'オペアンプ、ADC の基準、精密センサは電源リップルに敏感なので、スイッチング電源の後段にリニアレギュレータ（または LDO）を置き、60 dB 以上のリップル除去能力できれいな電源を作る設計が多いです。', ko: '연산증폭기, ADC 기준, 정밀 센서는 전원 리플에 민감하므로 스위칭 전원 뒤에 선형 레귤레이터(또는 LDO)를 두어 60 dB 이상의 리플 제거 능력으로 깨끗한 전원을 얻는 설계가 많습니다.' } },
    { title: { zh: '运放双电源 ±12 V / ±15 V', en: 'Split ±12 V / ±15 V rails for op-amps', ja: 'オペアンプ用の ±12 V／±15 V 両電源', ko: '연산증폭기용 ±12 V/±15 V 양전원' }, text: { zh: '用带中心抽头的变压器、桥式整流和大电容滤波，再分别用 7812 与 7912（或 7815 与 7915）稳压，就能得到对称的正负电源；注意 79xx 的引脚排列与 78xx 不同，且两路输出都要接各自的滤波电容。', en: 'A center-tapped transformer, bridge rectifier, and large filter capacitors followed by a 7812 and a 7912 (or 7815/7915) yield symmetric rails; note that the 79xx pin order differs from the 78xx and each output needs its own filter capacitor.', ja: 'センタータップ付きトランス、ブリッジ整流、大きな平滑コンデンサの後に 7812 と 7912（または 7815／7915）を置くと対称な正負電源が得られます。79xx のピン順は 78xx と異なり、各出力にそれぞれ平滑コンデンサが必要です。', ko: '센터 탭 변압기, 브리지 정류기, 큰 평활 커패시터 뒤에 7812와 7912(또는 7815/7915)를 두면 대칭 양전원을 얻습니다. 79xx의 핀 순서는 78xx와 다르고 각 출력에 별도의 평활 커패시터가 필요합니다.' } },
    { title: { zh: '可调实验电源与限流充电', en: 'Adjustable bench supplies and current-limited charging', ja: '可変実験電源と限流充電', ko: '가변 실험 전원과 전류 제한 충전' }, text: { zh: '用 LM317 加一只电位器即可做成 1.25–37 V 可调电源；把取样电阻接在 OUT 与 ADJ 之间还能构成恒流模式 $I\\approx1.25\\text{ V}/R$，用作小电流限流充电器或 LED 驱动。', en: 'An LM317 plus one potentiometer makes a 1.25–37 V adjustable supply; placing a sense resistor between OUT and ADJ gives a constant-current mode $I\\approx1.25\\text{ V}/R$ for small current-limited chargers or LED drivers.', ja: 'LM317 とポテンショメータ 1 個で 1.25〜37 V の可変電源が作れます。検出抵抗を OUT と ADJ の間に入れると定電流モード $I\\approx1.25\\text{ V}/R$ になり、小電流の限流充電器や LED 駆動に使えます。', ko: 'LM317에 가변저항 하나를 달면 1.25~37 V 가변 전원이 됩니다. 검출 저항을 OUT과 ADJ 사이에 넣으면 정전류 모드 $I\\approx1.25\\text{ V}/R$가 되어 소전류 전류 제한 충전기나 LED 구동에 쓸 수 있습니다.' } },
  ],
  pitfalls: [
    { title: { zh: '输入压差不够，输出跟着纹波抖', en: 'Too little input headroom, so the output follows the ripple', ja: '入力の余裕不足で出力がリップルに追従する', ko: '입력 여유 부족으로 출력이 리플을 따라 흔들린다' }, text: { zh: '只按平均电压算“12 V 够不够”常常出错：整流滤波后的电压含有 100 Hz 纹波，且电网可能 −10%。必须保证纹波谷值仍 ≥ $V_O+2\\sim3$ V，例如 7805 的输入谷值至少约 7 V。', en: 'Checking only the average voltage is a classic mistake: filtered DC carries 100 Hz ripple and the mains can sag by 10%. Make sure the ripple valley still stays at or above $V_O+2\\sim3$ V — for a 7805, the input valley should be at least about 7 V.', ja: '平均電圧だけで「12 V で足りるか」を判断すると誤ります。平滑後の電圧には 100 Hz のリップルがあり、電源も 10% 下がることがあります。リップルの谷でも $V_O+2\\sim3$ V 以上を保つ必要があり、7805 なら入力の谷が最低約 7 V 必要です。', ko: '평균 전압만으로 “12 V면 충분한가”를 따지면 틀리기 쉽습니다. 평활된 직류에는 100 Hz 리플이 있고 전원도 10% 내려갈 수 있습니다. 리플 골에서도 $V_O+2\\sim3$ V 이상을 유지해야 하며, 7805는 입력 골이 최소 약 7 V여야 합니다.' } },
    { title: { zh: '只算电压电流，忘了结温与散热片', en: 'Sizing voltage and current but forgetting junction temperature', ja: '電圧と電流だけ計算して接合温度と放熱器を忘れる', ko: '전압·전류만 계산하고 접합 온도와 방열판을 잊는다' }, text: { zh: 'TO-220 无散热片时 $R_{\\theta JA}\\approx65$ °C/W，1 W 功耗就升温约 65 °C；3.5 W 会直接触发过热保护。先算 $P_D\\approx(V_I-V_O)I_O$，再据 $T_J=T_A+P_DR_{\\theta JA}$ 选散热片和导热垫。', en: 'A bare TO-220 has $R_{\\theta JA}\\approx65$ °C/W, so 1 W raises the junction by about 65 °C and 3.5 W triggers thermal shutdown. Compute $P_D\\approx(V_I-V_O)I_O$ first, then choose a heatsink and thermal pad from $T_J=T_A+P_DR_{\\theta JA}$.', ja: '放熱器なしの TO-220 は $R_{\\theta JA}\\approx65$ °C/W なので、1 W で接合部が約 65 °C 上がり、3.5 W ではサーマルシャットダウンになります。まず $P_D\\approx(V_I-V_O)I_O$ を計算し、$T_J=T_A+P_DR_{\\theta JA}$ から放熱器と放熱シートを選びます。', ko: '방열판 없는 TO-220은 $R_{\\theta JA}\\approx65$ °C/W여서 1 W만으로 접합부가 약 65 °C 올라가고 3.5 W면 열 차단이 걸립니다. 먼저 $P_D\\approx(V_I-V_O)I_O$를 계산하고 $T_J=T_A+P_DR_{\\theta JA}$로 방열판과 열 패드를 고르세요.' } },
    { title: { zh: '省掉 0.33 µF/0.1 µF，或把它们放得离引脚太远', en: 'Omitting the 0.33 µF/0.1 µF caps or placing them far from the pins', ja: '0.33 µF／0.1 µF を省いたりピンから遠くに置く', ko: '0.33 µF/0.1 µF를 생략하거나 핀에서 멀리 둔다' }, text: { zh: '这两个小电容负责高频补偿和防自激，必须紧贴 IN、OUT 与 GND 引脚；如果输入走线细长而储能电容又离得远，引线电感会让稳压器振荡。输入大电容同时要按 $R_LC\\ge(3\\sim5)T/2$ 选足容量。', en: 'These small capacitors handle high-frequency compensation and prevent oscillation, so they must sit right at the IN, OUT, and GND pins; long input traces with a distant bulk capacitor let lead inductance make the regulator oscillate. The bulk input capacitor must also be sized by $R_LC\\ge(3\\sim5)T/2$.', ja: 'この小さなコンデンサは高周波補償と発振防止の役目があるので、IN、OUT、GND ピンの直近に置く必要があります。入力配線が長く大容量コンデンサが遠いと、リードのインダクタンスでレギュレータが発振します。入力の大容量コンデンサも $R_LC\\ge(3\\sim5)T/2$ で容量を確保します。', ko: '이 작은 커패시터는 고주파 보상과 발진 방지 역할을 하므로 IN, OUT, GND 핀 바로 옆에 두어야 합니다. 입력 배선이 길고 대용량 커패시터가 멀리 있으면 리드 인덕턴스 때문에 레귤레이터가 발진합니다. 입력 벌크 커패시터도 $R_LC\\ge(3\\sim5)T/2$로 용량을 충분히 잡아야 합니다.' } },
    { title: { zh: '78xx 与 79xx 引脚混淆，或把输出直接并联', en: 'Confusing 78xx with 79xx pins or hard-paralleling outputs', ja: '78xx と 79xx のピンを混同したり出力を直接並列にする', ko: '78xx와 79xx 핀을 혼동하거나 출력을 직접 병렬한다' }, text: { zh: '79xx 的引脚排列与 78xx 不同且输出为负压，直接照搬 78xx 的接法会短路或输出错误；两片稳压器输出也不能直接并联，因基准和输出电压不可能完全一致，会形成环流。需要双电源时请分别按数据手册接线，并联扩流则要加均流措施。', en: 'The 79xx pinout differs from the 78xx and its output is negative, so copying 78xx wiring shorts the part or gives the wrong rail; two regulator outputs must not be hard-paralleled either, because their references and outputs never match exactly and circulating current results. Wire split supplies per each datasheet, and add current sharing if you must parallel parts for more current.', ja: '79xx はピン順が 78xx と異なり出力も負電圧なので、78xx の配線をそのまま真似すると短絡や誤出力になります。2 個のレギュレータ出力を直接並列にしてもいけません。基準や出力電圧が完全には一致しないため循環電流が生じます。両電源は各データシートに従って配線し、並列で電流を増やす場合は均流対策を加えます。', ko: '79xx는 핀 순서가 78xx와 다르고 출력도 음전압이므로 78xx 배선을 그대로 따라 하면 단락되거나 잘못된 전압이 나옵니다. 두 레귤레이터 출력을 직접 병렬로 연결해도 안 됩니다. 기준과 출력 전압이 완전히 같을 수 없어 순환 전류가 흐릅니다. 양전원은 각 데이터시트대로 배선하고, 병렬로 전류를 늘리려면 균류 대책을 추가하세요.' } },
  ],
  examTips: {
    zh: [
      '稳压电源四环节：电源变压器 → 桥式整流 → 滤波 → 稳压；$V_O\\approx0.9V_2$（无滤波）、$\\approx1.2V_2$（大电容滤波），每只整流管反压 $\\sqrt2V_2$。',
      '78xx 输出正压、79xx 输出负压（7805=+5 V、7905=−5 V、7812=+12 V）；输入必须比输出高 2–3 V 以上，典型接法输入端 0.33 µF、输出端 0.1 µF。',
      '功耗 $P_D\\approx(V_I-V_O)I_O$：12 V 进、5 V 出、0.5 A 时 3.5 W，必须校核结温并加散热片（$T_J=T_A+P_DR_{\\theta JA}$）。',
      '串联反馈稳压 $V_O\\approx V_{ref}(1+R_2/R_1)$；LM317 $V_O\\approx1.25(1+R_2/R_1)$；线性效率 $\\approx V_O/V_I$，Buck 占空比 $D\\approx V_O/V_I$、效率 80%–90%。',
    ],
    en: [
      'Four stages: transformer → bridge rectifier → filter → regulator; $V_O\\approx0.9V_2$ unfiltered and $\\approx1.2V_2$ with a large capacitor, with $\\sqrt2V_2$ reverse voltage per rectifier diode.',
      '78xx gives positive outputs and 79xx negative (7805=+5 V, 7905=−5 V, 7812=+12 V); the input must sit 2–3 V above the output, with 0.33 µF at the input and 0.1 µF at the output.',
      'Dissipation $P_D\\approx(V_I-V_O)I_O$: 12 V in, 5 V out, 0.5 A gives 3.5 W, so check junction temperature and add a heatsink ($T_J=T_A+P_DR_{\\theta JA}$).',
      'Series feedback: $V_O\\approx V_{ref}(1+R_2/R_1)$; LM317: $V_O\\approx1.25(1+R_2/R_1)$; linear efficiency $\\approx V_O/V_I$; Buck duty $D\\approx V_O/V_I$ with 80%–90% efficiency.',
    ],
    ja: [
      '電源の 4 段階：電源トランス → ブリッジ整流 → 平滑 → 安定化。$V_O\\approx0.9V_2$（フィルタなし）、$\\approx1.2V_2$（大容量コンデンサ）、各整流ダイオードの逆電圧は $\\sqrt2V_2$。',
      '78xx は正電圧、79xx は負電圧（7805=+5 V、7905=−5 V、7812=+12 V）。入力は出力より 2〜3 V 以上高くし、入力に 0.33 µF、出力に 0.1 µF を付けます。',
      '消費電力 $P_D\\approx(V_I-V_O)I_O$：12 V 入力、5 V 出力、0.5 A なら 3.5 W。接合温度を確認し放熱器を付けます（$T_J=T_A+P_DR_{\\theta JA}$）。',
      '直列帰還：$V_O\\approx V_{ref}(1+R_2/R_1)$、LM317：$V_O\\approx1.25(1+R_2/R_1)$、リニア効率 $\\approx V_O/V_I$、Buck デューティ $D\\approx V_O/V_I$ で効率 80%〜90%。',
    ],
    ko: [
      '전원의 4단계: 전원 변압기 → 브리지 정류 → 평활 → 안정화. $V_O\\approx0.9V_2$(필터 없음), $\\approx1.2V_2$(큰 커패시터), 각 정류 다이오드 역전압 $\\sqrt2V_2$.',
      '78xx는 양전압, 79xx는 음전압(7805=+5 V, 7905=−5 V, 7812=+12 V). 입력은 출력보다 2~3 V 이상 높아야 하며, 입력에 0.33 µF, 출력에 0.1 µF를 답니다.',
      '소비 전력 $P_D\\approx(V_I-V_O)I_O$: 12 V 입력, 5 V 출력, 0.5 A면 3.5 W이므로 접합 온도를 확인하고 방열판을 답니다($T_J=T_A+P_DR_{\\theta JA}$).',
      '직렬 궤환: $V_O\\approx V_{ref}(1+R_2/R_1)$, LM317: $V_O\\approx1.25(1+R_2/R_1)$, 선형 효율 $\\approx V_O/V_I$, Buck 듀티 $D\\approx V_O/V_I$에 효율 80%~90%.',
    ],
  },
  quiz: [
    {
      question: { zh: '用 7805 得到稳定的 +5 V 输出，输入电压在考虑纹波和电网波动后，最低应不低于多少？', en: 'To get a regulated +5 V from a 7805, after accounting for ripple and mains variation, the input voltage should stay at or above about:', ja: '7805 で安定した +5 V を得るには、リップルと電源変動を考慮した入力電圧の最低値はおよそ？', ko: '7805로 안정된 +5 V를 얻으려면 리플과 전원 변동을 고려한 입력 전압의 최솟값은 약 얼마일까요?' },
      options: {
        zh: ['5 V', '7 V', '10 V', '12 V'],
        en: ['5 V', '7 V', '10 V', '12 V'],
        ja: ['5 V', '7 V', '10 V', '12 V'],
        ko: ['5 V', '7 V', '10 V', '12 V'],
      },
      answer: 1,
      explain: {
        zh: '7805 的压差约 2 V（工程上留 2–3 V），所以最低输入约 $5+2=7$ V，并且要在纹波谷值和电网 −10% 时仍不低于此值。5 V 完全没有压差，调整管饱和；10 V、12 V 能用但不是最低要求。',
        en: 'The 7805 needs about 2 V of dropout (allow 2–3 V in practice), so the minimum input is about $5+2=7$ V — and it must stay there at the ripple valley and at −10% mains. 5 V leaves no headroom and saturates the pass transistor; 10 V and 12 V work but are not the minimum.',
        ja: '7805 のドロップアウトは約 2 V（実務では 2〜3 V 確保）なので、最低入力は約 $5+2=7$ V で、リップルの谷や電源 −10% でもこの値を下回ってはいけません。5 V では余裕がなくパストランジスタが飽和します。10 V や 12 V は使えますが最低要件ではありません。',
        ko: '7805의 드롭아웃은 약 2 V(실무에서는 2~3 V 확보)이므로 최소 입력은 약 $5+2=7$ V이고, 리플 골과 전원 −10%에서도 이 값을 유지해야 합니다. 5 V는 여유가 전혀 없어 패스 트랜지스터가 포화됩니다. 10 V, 12 V는 쓸 수 있지만 최소 조건은 아닙니다.',
      },
    },
    {
      question: { zh: '7805 输入 12 V、输出 5 V、负载电流 0.5 A，稳压器自身的功耗约为多少？', en: 'A 7805 has 12 V in, 5 V out, and 0.5 A load current. How much power does the regulator itself dissipate?', ja: '7805 に 12 V 入力、5 V 出力、負荷電流 0.5 A のとき、レギュレータ自身の消費電力はおよそ？', ko: '7805에 12 V 입력, 5 V 출력, 부하 전류 0.5 A일 때 레귤레이터 자체의 소비 전력은 약 얼마일까요?' },
      options: {
        zh: ['2.5 W', '6 W', '0.5 W', '3.5 W'],
        en: ['2.5 W', '6 W', '0.5 W', '3.5 W'],
        ja: ['2.5 W', '6 W', '0.5 W', '3.5 W'],
        ko: ['2.5 W', '6 W', '0.5 W', '3.5 W'],
      },
      answer: 3,
      explain: {
        zh: '$P_D=(V_I-V_O)I_O=(12-5)\\times0.5=3.5$ W。2.5 W 是负载得到的功率 $5\\times0.5$，不是稳压器损耗；6 W 是 $12\\times0.5$ 的总输入功率；0.5 W 只是电流数值。3.5 W 对无散热片的 TO-220 过大，必须加散热片。',
        en: '$P_D=(V_I-V_O)I_O=(12-5)\\times0.5=3.5$ W. The 2.5 W choice is the load power $5\\times0.5$, not regulator loss; 6 W is the total input power $12\\times0.5$; 0.5 W is just the current value. At 3.5 W a bare TO-220 would overheat, so a heatsink is mandatory.',
        ja: '$P_D=(V_I-V_O)I_O=(12-5)\\times0.5=3.5$ W です。2.5 W は負荷の電力 $5\\times0.5$ でレギュレータの損失ではなく、6 W は入力電力 $12\\times0.5$、0.5 W は電流の数値そのものです。3.5 W は放熱器なしの TO-220 には大きすぎるので、放熱器が必須です。',
        ko: '$P_D=(V_I-V_O)I_O=(12-5)\\times0.5=3.5$ W입니다. 2.5 W는 부하 전력 $5\\times0.5$이지 레귤레이터 손실이 아니고, 6 W는 전체 입력 전력 $12\\times0.5$, 0.5 W는 전류 수치일 뿐입니다. 3.5 W는 방열판 없는 TO-220에는 너무 크므로 방열판이 필수입니다.',
      },
    },
    {
      question: { zh: 'LM317 电路中 $R_1=240$ Ω（接在 OUT 与 ADJ 之间）、$R_2=720$ Ω（接在 ADJ 与地之间），忽略调整端电流，输出电压约为多少？', en: 'In an LM317 circuit, $R_1=240$ Ω (OUT to ADJ) and $R_2=720$ Ω (ADJ to ground). Ignoring the adjustment-pin current, the output voltage is about:', ja: 'LM317 の回路で $R_1=240$ Ω（OUT–ADJ 間）、$R_2=720$ Ω（ADJ–グランド間）のとき、調整端子電流を無視すると出力電圧はおよそ？', ko: 'LM317 회로에서 $R_1=240$ Ω(OUT–ADJ 사이), $R_2=720$ Ω(ADJ–접지 사이)이고 조정 핀 전류를 무시하면 출력 전압은 약 얼마일까요?' },
      options: {
        zh: ['1.25 V', '2.5 V', '5.0 V', '10 V'],
        en: ['1.25 V', '2.5 V', '5.0 V', '10 V'],
        ja: ['1.25 V', '2.5 V', '5.0 V', '10 V'],
        ko: ['1.25 V', '2.5 V', '5.0 V', '10 V'],
      },
      answer: 2,
      explain: {
        zh: '$V_O\\approx1.25(1+R_2/R_1)=1.25\\times(1+720/240)=1.25\\times4=5.0$ V。1.25 V 是 $R_2=0$ 时的基准电压；2.5 V 错在把比值当成 1（$R_2=240$ Ω）；10 V 是把比值 $R_2/R_1$ 误算成 7（$1.25\\times(1+7)=10$）；若漏掉“1+”，只会得到 $1.25\\times3=3.75$ V。',
        en: '$V_O\\approx1.25(1+R_2/R_1)=1.25\\times(1+720/240)=1.25\\times4=5.0$ V. 1.25 V is the reference with $R_2=0$; 2.5 V wrongly takes the ratio as 1 ($R_2=240$ Ω); 10 V comes from misreading $R_2/R_1$ as 7 ($1.25\\times(1+7)=10$); dropping the “1+” would give only $1.25\\times3=3.75$ V.',
        ja: '$V_O\\approx1.25(1+R_2/R_1)=1.25\\times(1+720/240)=1.25\\times4=5.0$ V です。1.25 V は $R_2=0$ のときの基準電圧、2.5 V は比を 1 と誤ったもの（$R_2=240$ Ω）、10 V は比 $R_2/R_1$ を 7 と誤った値（$1.25\\times(1+7)=10$）で、「1+」を落とすと $1.25\\times3=3.75$ V にしかなりません。',
        ko: '$V_O\\approx1.25(1+R_2/R_1)=1.25\\times(1+720/240)=1.25\\times4=5.0$ V입니다. 1.25 V는 $R_2=0$일 때 기준 전압이고, 2.5 V는 비를 1로 잘못 본 경우($R_2=240$ Ω), 10 V는 비 $R_2/R_1$을 7로 잘못 본 값($1.25\\times(1+7)=10$)이고, “1+”를 빠뜨리면 $1.25\\times3=3.75$ V에 불과합니다.',
      },
    },
  ],
  related: ['transformer', 'diode', 'capacitor', 'resistor', 'zener-diode'],
  lab: { engine: 'regulator' },
  model3d: { kind: 'to220', label: 'LM7805', pins: 3, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: ['模拟电子技术 · 第十一章 直流稳压电源', '模拟电子技术 · 第三章 二极管及其基本电路（桥式整流与滤波）', '核心讲义 · 模电 七、功率放大电路与直流稳压电源（7.2–7.4 三端稳压器与稳压电源计算）', '核心讲义 · 模电 一、半导体器件与二极管（1.2 稳压与桥式整流）'],
};

export default voltageRegulator;
