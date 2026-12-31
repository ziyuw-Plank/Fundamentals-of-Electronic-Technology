import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-9',
  focus: loc(
    '功率放大电路在接近管子极限的状态下输出大电压和大电流，用甲类、乙类、甲乙类互补对称电路提高效率、减小失真，并计算输出功率、管耗、电源功率与效率。',
    'Power amplifiers deliver large voltage and current near device limits; Class A, B, and AB circuits raise efficiency and reduce distortion, analyzed through output power, device dissipation, supply power, and efficiency.',
    '電力増幅回路は素子の限界近くで大きな電圧と電流を出力し、A 級・B 級・AB 級の相補対称回路で効率を高め失真を減らします。出力電力・素子損失・電源電力・効率を計算します。',
    '전력 증폭 회로는 소자 한계 부근에서 큰 전압과 전류를 출력하며 A급·B급·AB급 상보 대칭 회로로 효율을 높이고 왜곡을 줄입니다. 출력 전력·소자 손실·전원 전력·효율을 계산합니다.',
  ),
  outline: [
    {
      num: '9.1',
      title: loc('功率放大电路的一般问题', 'General issues of power amplifiers', '電力増幅回路の一般的な問題', '전력 증폭 회로의 일반 문제'),
      points: locList(
        ['特点：同时输出较大的电压和电流，管子接近极限状态，一般直接驱动负载，带载能力强（常选输出电阻小的共集组态）。', '要解决：提高效率、减小失真、管子的保护。', '按正弦信号整个周期内的导通情况分为甲类（全周期导通）、乙类（导通角 180°）、甲乙类（导通角 > 180°）、丙类（导通角 < 180°）。'],
        ['Features: large voltage and current at the same time, devices near limits, usually driving the load directly with strong load capability (often a low-output-resistance common-collector stage).', 'Key issues: efficiency, distortion, and device protection.', 'By conduction over a sine period: Class A (full cycle), Class B (conduction angle 180°), Class AB (>180°), Class C (<180°).'],
        ['特徴：大きな電圧と電流を同時に出力し、素子は限界近くで動作します。負荷を直接駆動することが多く、出力抵抗の小さいコレクタ接地がよく使われます。', '課題：効率向上、失真低減、素子の保護。', '正弦波 1 周期の導通状況で、A 級（全周期）、B 級（導通角 180°）、AB 級（180° 超）、C 級（180° 未満）に分けます。'],
        ['특징: 큰 전압과 전류를 동시에 출력하고 소자는 한계 부근에서 동작하며, 부하를 직접 구동하는 경우가 많아 출력 저항이 작은 공통 컬렉터 구성을 씁니다.', '과제: 효율 향상, 왜곡 감소, 소자 보호.', '정현파 한 주기 도통에 따라 A급(전 주기), B급(도통각 180°), AB급(180° 초과), C급(180° 미만)으로 나눕니다.'],
      ),
    },
    {
      num: '9.2',
      title: loc('射极输出器——甲类放大的实例', 'Emitter follower — Class-A example', 'エミッタフォロワ——A 級増幅の例', '에미터 폴로워 — A급 증폭 예'),
      points: locList(
        ['射极输出器电压增益近似为 1、电流增益很大、输出电阻小、带负载能力强，是甲类功率放大的实例。', '输出电压 v_O ≈ v_I − 0.6 V；正向最大振幅 V_om+ ≈ V_CC（考虑饱和压降 V_CC − V_CES），负向最大振幅受静态电流限制 V_om− = I_BIAS R_L。', '正弦波正负振幅相等时输出功率最大：I_BIAS ≈ V_CC/R_L，V_om = V_CC − I_BIAS R_L，P_om = V_om²/(2R_L)。', '静态电流大，电源功率 P_VC = V_CC I_BIAS、P_VE = V_EE I_BIAS，效率最大值仅 25% 左右。'],
        ['The emitter follower has voltage gain near 1, large current gain, low output resistance, and strong load drive — a Class-A power amplifier example.', 'v_O ≈ v_I − 0.6 V; positive peak V_om+ ≈ V_CC (minus V_CES), negative peak limited by bias current V_om− = I_BIAS R_L.', 'Maximum output power occurs for equal positive/negative swings: I_BIAS ≈ V_CC/R_L, V_om = V_CC − I_BIAS R_L, P_om = V_om²/(2R_L).', 'Large quiescent current gives P_VC = V_CC I_BIAS and P_VE = V_EE I_BIAS; maximum efficiency is only about 25%.'],
        ['エミッタフォロワは電圧利得がほぼ 1、電流利得が大きく、出力抵抗が小さいため負荷駆動能力が高く、A 級電力増幅の例です。', 'v_O ≈ v_I − 0.6 V。正の最大振幅 V_om+ ≈ V_CC（飽和電圧降下を考慮すると V_CC − V_CES）、負の最大振幅はバイアス電流で制限され V_om− = I_BIAS R_L です。', '正負の振幅が等しいとき出力電力最大：I_BIAS ≈ V_CC/R_L、V_om = V_CC − I_BIAS R_L、P_om = V_om²/(2R_L)。', '静電電流が大きく P_VC = V_CC I_BIAS、P_VE = V_EE I_BIAS、最大効率は約 25% にとどまります。'],
        ['에미터 폴로워는 전압 이득이 약 1, 전류 이득이 크고 출력 저항이 작아 부하 구동력이 좋으며 A급 전력 증폭의 예입니다.', 'v_O ≈ v_I − 0.6 V; 양의 최대 진폭 V_om+ ≈ V_CC(포화 전압 강하 고려 시 V_CC − V_CES), 음의 최대 진폭은 바이어스 전류로 제한되어 V_om− = I_BIAS R_L입니다.', '정·부 진폭이 같을 때 출력 전력 최대: I_BIAS ≈ V_CC/R_L, V_om = V_CC − I_BIAS R_L, P_om = V_om²/(2R_L).', '정지 전류가 커서 P_VC = V_CC I_BIAS, P_VE = V_EE I_BIAS이며 최대 효율은 약 25%에 불과합니다.'],
      ),
    },
    {
      num: '9.3',
      title: loc('乙类双电源互补对称功率放大电路（OCL）', 'Class-B dual-supply complementary OCL circuit', 'B 級両電源相補対称 OCL 回路', 'B급 양전원 상보 대칭 OCL 회로'),
      points: locList(
        ['由一对特性相同的 NPN（T_1）与 PNP（T_2）互补管组成，采用 +V_CC、−V_CC 双电源，输出无电容，称为 OCL 电路。', 'T_1、T_2 在信号正、负半周轮流导通，静态 Q 点位于截止区，两管在过零附近约 ±0.6 V 内均截止，产生交越失真。', '最大不失真输出功率 P_omax = (V_CC − V_CES)²/(2R_L) ≈ V_CC²/(2R_L)；实际输出 P_o = V_om²/(2R_L)。', '单管最大管耗在 V_om = 2V_CC/π ≈ 0.64V_CC 时出现，P_T1m ≈ 0.2P_om，是选管依据之一。', '电源功率 P_V = 2V_CC V_om/(πR_L)，效率 η = πV_om/(4V_CC)，当 V_om ≈ V_CC 时 η ≈ 78.5%。', '功率 BJT 选择：集电极最大允许耗散功率 P_CM > P_T1m ≈ 0.2P_om，击穿电压 V_(BR)CEO > 2V_CC，最大电流 I_CM > V_CC/R_L。'],
        ['A matched NPN (T_1) and PNP (T_2) pair with +V_CC and −V_CC supplies and no output capacitor forms the OCL circuit.', 'T_1 and T_2 conduct alternately in the positive and negative half-cycles; the quiescent Q is in cutoff, so both are off within about ±0.6 V around zero, causing crossover distortion.', 'Maximum undistorted output P_omax = (V_CC − V_CES)²/(2R_L) ≈ V_CC²/(2R_L); actual output P_o = V_om²/(2R_L).', 'Single-device dissipation peaks at V_om = 2V_CC/π ≈ 0.64V_CC with P_T1m ≈ 0.2P_om, a basis for choosing devices.', 'Supply power P_V = 2V_CC V_om/(πR_L), efficiency η = πV_om/(4V_CC); at V_om ≈ V_CC, η ≈ 78.5%.', 'Device selection: P_CM > P_T1m ≈ 0.2P_om, V_(BR)CEO > 2V_CC, and I_CM > V_CC/R_L.'],
        ['特性のそろった NPN（T_1）と PNP（T_2）の相補対称回路に ±V_CC の両電源を供給し、出力コンデンサを持たないものを OCL 回路といいます。', 'T_1、T_2 は正負の半周期で交互に導通し、静的な Q 点は遮断領域です。零付近の約 ±0.6 V では両方とも遮断し、クロスオーバー失真が生じます。', '最大無失真出力 P_omax = (V_CC − V_CES)²/(2R_L) ≈ V_CC²/(2R_L)、実際の出力 P_o = V_om²/(2R_L) です。', '単管の最大損失は V_om = 2V_CC/π ≈ 0.64V_CC で生じ、P_T1m ≈ 0.2P_om は素子選定の目安です。', '電源電力 P_V = 2V_CC V_om/(πR_L)、効率 η = πV_om/(4V_CC)、V_om ≈ V_CC のとき η ≈ 78.5% です。', '素子選定：P_CM > P_T1m ≈ 0.2P_om、V_(BR)CEO > 2V_CC、I_CM > V_CC/R_L。'],
        ['특성이 같은 NPN(T_1)과 PNP(T_2) 상보 대에 ±V_CC 양전원을 공급하고 출력 커패시터가 없는 회로를 OCL 회로라 합니다.', 'T_1, T_2는 정·부 반주기에 번갈아 도통하며 정지 Q점은 차단 영역입니다. 영점 부근 약 ±0.6 V에서는 둘 다 차단되어 교차 왜곡이 생깁니다.', '최대 무왜곡 출력 P_omax = (V_CC − V_CES)²/(2R_L) ≈ V_CC²/(2R_L), 실제 출력 P_o = V_om²/(2R_L)입니다.', '단일 소자 최대 손실은 V_om = 2V_CC/π ≈ 0.64V_CC에서 생기며 P_T1m ≈ 0.2P_om은 소자 선정 기준입니다.', '전원 전력 P_V = 2V_CC V_om/(πR_L), 효율 η = πV_om/(4V_CC), V_om ≈ V_CC일 때 η ≈ 78.5%입니다.', '소자 선정: P_CM > P_T1m ≈ 0.2P_om, V_(BR)CEO > 2V_CC, I_CM > V_CC/R_L.'],
      ),
    },
    {
      num: '9.4',
      title: loc('甲乙类互补对称功率放大电路', 'Class-AB complementary power amplifiers', 'AB 級相補対称電力増幅回路', 'AB급 상보 대칭 전력 증폭 회로'),
      points: locList(
        ['为消除交越失真，给 T_1、T_2 加适当静态偏置，使它们静态时微导通（导通角 > 180°），成为甲乙类放大。', '双电源 OCL 偏置：T_3 与 R_e3、R_c3 提供偏置，D_1、D_2 为恒压模型（交流相当于短路）；或用 T_4、R_1、R_2 构成 V_CE4 ≈ (1+R_1/R_2)V_BE4 的直流偏置源。', '甲乙类 OCL 的 P_o、P_T、P_V、P_Tm 仍按乙类公式估算。', '单电源 OTL：只有一个 +V_CC，输出经大电容 C 接 R_L；静态时 K 点电压 V_K ≈ V_CC/2，C 充当原来的 −V_CC/2。', 'OTL 的功率公式需把 V_CC 换成 V_CC/2；条件 R_L C ≫ T_signal 时电容电压基本不变。', 'MOS 管甲乙类互补电路用 V_BE 扩展电路提供偏置，并用栅极电阻消除高频振荡。'],
        ['To remove crossover distortion, T_1 and T_2 receive a small quiescent bias so both conduct slightly at rest (conduction angle >180°): Class AB.', 'Dual-supply OCL bias: T_3 with R_e3, R_c3 and diodes D_1, D_2 as constant-voltage elements (AC short); or T_4 with R_1, R_2 giving V_CE4 ≈ (1+R_1/R_2)V_BE4 as a DC bias source.', 'For Class-AB OCL, P_o, P_T, P_V, and P_Tm are still estimated with the Class-B formulas.', 'Single-supply OTL: one +V_CC, output coupled through a large capacitor C to R_L; at rest V_K ≈ V_CC/2 and C replaces the −V_CC/2 supply.', 'OTL power formulas replace V_CC by V_CC/2; the capacitor holds its voltage if R_L C ≫ T_signal.', 'MOS Class-AB complementary stages use a V_BE multiplier for bias and gate resistors to suppress high-frequency oscillation.'],
        ['クロスオーバー失真を除くため、T_1、T_2 に小さな静的バイアスを与えて静止時にもわずかに導通させます（導通角 > 180°）。これが AB 級です。', '両電源 OCL のバイアス：T_3 と R_e3、R_c3、D_1、D_2（定電圧モデル、交流では短絡）で与えます。または T_4、R_1、R_2 で V_CE4 ≈ (1+R_1/R_2)V_BE4 の直流バイアス源を作ります。', 'AB 級 OCL の P_o、P_T、P_V、P_Tm は B 級の式で見積もります。', '単電源 OTL：+V_CC のみで、出力は大きなコンデンサ C を通して R_L へ。静止時 V_K ≈ V_CC/2、C が −V_CC/2 の役割をします。', 'OTL の電力式では V_CC を V_CC/2 に置き換えます。R_L C ≫ T_signal ならコンデンサ電圧はほぼ一定です。', 'MOS 管 AB 級相補回路では V_BE 拡張回路でバイアスを与え、ゲート抵抗で高周波発振を抑えます。'],
        ['교차 왜곡을 없애기 위해 T_1, T_2에 작은 정지 바이어스를 주어 정지 시에도 약간 도통시킵니다(도통각 > 180°). 이것이 AB급입니다.', '양전원 OCL 바이어스: T_3와 R_e3, R_c3, D_1, D_2(정전압 모델, 교류에서는 단락)로 제공하거나 T_4, R_1, R_2로 V_CE4 ≈ (1+R_1/R_2)V_BE4인 직류 바이어스원을 만듭니다.', 'AB급 OCL의 P_o, P_T, P_V, P_Tm은 B급 공식으로 근사합니다.', '단전원 OTL: +V_CC 하나만 사용하고 출력은 큰 커패시터 C를 통해 R_L로 연결합니다. 정지 시 V_K ≈ V_CC/2이며 C가 −V_CC/2 역할을 합니다.', 'OTL 전력 공식에서는 V_CC를 V_CC/2로 바꿉니다. R_L C ≫ T_signal이면 커패시터 전압이 거의 일정합니다.', 'MOS AB급 상보 회로는 V_BE 확장 회로로 바이어스를 주고 게이트 저항으로 고주파 발진을 억제합니다.'],
      ),
    },
    {
      num: '9.5',
      title: loc('功率管', 'Power devices', '電力用素子', '전력 소자'),
      points: locList(
        ['功率器件的散热：最大允许耗散功率 P_CM、总热阻 R_T 与最高结温决定散热设计，加散热装置可显著提高允许功耗。', '功率 BJT 存在二次击穿，安全工作区受 I_CM、V_(BR)CEO 和 P_CM 共同限制；实际使用要降额并保证结温不超限。', '功率 VMOSFET、DMOSFET 具有输入电阻高、驱动功率小、开关速度快等优点，常用于开关电源和功放输出级。'],
        ['Thermal design uses maximum dissipation P_CM, total thermal resistance R_T, and maximum junction temperature; a heat sink greatly increases allowable power.', 'Power BJTs suffer second breakdown; the safe operating area is bounded by I_CM, V_(BR)CEO, and P_CM, so derate and keep junction temperature within limits.', 'Power VMOSFETs and DMOSFETs offer high input resistance, low drive power, and fast switching, and are widely used in switching supplies and amplifier output stages.'],
        ['放熱設計は最大許容損失 P_CM、全熱抵抗 R_T、最高接合温度で決まります。放熱器を付けると許容損失を大幅に増やせます。', '電力用 BJT には二次降伏があり、安全動作領域は I_CM、V_(BR)CEO、P_CM で制限されます。余裕をとり接合温度を超えないようにします。', '電力用 VMOSFET、DMOSFET は入力抵抗が高く駆動電力が小さくスイッチングが速いため、スイッチング電源や出力段に広く使われます。'],
        ['방열 설계는 최대 허용 손실 P_CM, 총 열저항 R_T, 최고 접합 온도로 결정되며 방열판을 달면 허용 손실을 크게 높일 수 있습니다.', '전력 BJT는 2차 항복이 있어 안전 동작 영역이 I_CM, V_(BR)CEO, P_CM으로 제한되므로 여유를 두고 접합 온도를 지켜야 합니다.', '전력 VMOSFET, DMOSFET은 입력 저항이 크고 구동 전력이 작으며 스위칭이 빨라 스위칭 전원과 출력단에 널리 쓰입니다.'],
      ),
    },
    {
      num: '9.6',
      title: loc('集成功率放大器举例', 'Integrated power amplifiers', '集積電力増幅器の例', '집적 전력 증폭기 예'),
      points: locList(
        ['以 MOS 功率管作输出级的集成功率放大器：内部含偏置与驱动级，外接少量元件即可工作，最大输出功率可达 150 W 量级。', 'BJT 集成功率放大器（如 LM380）：内部集成偏置、激励与甲乙类输出级，最大工作电压约 22 V、最大输出功率约 5 W，外围元件少。'],
        ['An integrated power amplifier with MOS output devices includes bias and driver stages internally and needs few external parts; output power can reach the 150 W class.', 'BJT integrated power amplifiers such as the LM380 integrate bias, driver, and Class-AB output stages, with about 22 V maximum supply and 5 W maximum output power using few external components.'],
        ['MOS 電力素子を出力段に用いた集積電力増幅器は、バイアスと駆動段を内蔵し、少ない外付け部品で動作します。最大出力電力は 150 W 級に達します。', 'BJT 集積電力増幅器（LM380 など）はバイアス・駆動・AB 級出力段を内蔵し、最大電源電圧約 22 V、最大出力電力約 5 W で、外付け部品が少なくて済みます。'],
        ['MOS 전력 소자를 출력단으로 쓰는 집적 전력 증폭기는 바이어스와 구동단을 내장해 외부 부품이 적고 최대 출력이 150 W급에 이릅니다.', 'BJT 집적 전력 증폭기(LM380 등)는 바이어스·구동·AB급 출력단을 내장하며 최대 전원 전압 약 22 V, 최대 출력 약 5 W로 외부 부품이 적습니다.'],
      ),
    },
  ],
  figures: [
    {
      id: 'a9-classa',
      title: loc('射极输出器甲类功率放大电路', 'Class-A emitter-follower power stage', 'エミッタフォロワ A 級電力増幅回路', '에미터 폴로워 A급 전력 증폭 회로'),
      tag: 'circuit',
      points: locList(
        ['T 的集电极接 +V_CC、发射极经恒流源 I_BIAS 接 −V_EE，负载 R_L 接在发射极与地之间，输出 v_o 取自 R_L。', '输入 v_I 加在基极，输出电压 v_O ≈ v_I − 0.6 V；T 在整个信号周期内导通（甲类）。', '正峰值受饱和压降限制 V_om+ ≈ V_CC − 0.2 V，负峰值受 I_BIAS 限制 V_om− = I_BIAS R_L。', '静态电流大，−V_EE 电源与 +V_CC 一起提供偏置功率，因此效率低（最高约 25%）。'],
        ['T has collector at +V_CC and emitter fed by current source I_BIAS to −V_EE; load R_L connects from emitter to ground and v_o is taken across R_L.', 'v_I drives the base and v_O ≈ v_I − 0.6 V; T conducts over the whole cycle (Class A).', 'Positive peak is limited by saturation V_om+ ≈ V_CC − 0.2 V; negative peak by bias current V_om− = I_BIAS R_L.', 'Large quiescent current makes both supplies deliver bias power, so efficiency is low (at most about 25%).'],
        ['T のコレクタは +V_CC、エミッタは定電流源 I_BIAS を介して −V_EE へ。負荷 R_L はエミッタと接地間にあり、v_o を R_L から取ります。', '入力 v_I をベースに加え、v_O ≈ v_I − 0.6 V。T は信号全周期で導通します（A 級）。', '正のピークは飽和電圧で制限され V_om+ ≈ V_CC − 0.2 V、負のピークは I_BIAS で制限され V_om− = I_BIAS R_L です。', '静電電流が大きく ± 電源がともにバイアス電力を供給するため、効率は低く最大でも約 25% です。'],
        ['T의 컬렉터는 +V_CC, 에미터는 정전류원 I_BIAS를 통해 −V_EE에 연결됩니다. 부하 R_L은 에미터와 접지 사이에 있고 v_o는 R_L 양단입니다.', '입력 v_I를 베이스에 가하면 v_O ≈ v_I − 0.6 V이고 T는 전 주기 도통합니다(A급).', '양의 피크는 포화 전압으로 제한되어 V_om+ ≈ V_CC − 0.2 V, 음의 피크는 I_BIAS로 제한되어 V_om− = I_BIAS R_L입니다.', '정지 전류가 커 ±전원이 모두 바이어스 전력을 공급하므로 효율이 낮고 최대 약 25%입니다.'],
      ),
      formulas: [
        formula(String.raw`V_{om+}\approx V_{CC}-0.2\,\mathrm{V},\qquad V_{om-}=I_{BIAS}R_L`, '正负峰值振幅', 'Positive and negative peak swings', '正負ピーク振幅', '정·부 피크 진폭'),
        formula(String.raw`P_{om}=\frac{V_{om}^2}{2R_L},\qquad \eta=\frac{P_{om}}{P_{VC}+P_{VE}}`, '最大输出功率与效率', 'Maximum output power and efficiency', '最大出力電力と効率', '최대 출력 전력과 효율'),
      ],
    },
    {
      id: 'a9-ocl',
      title: loc('乙类双电源互补对称电路与交越失真', 'Class-B OCL circuit and crossover distortion', 'B 級 OCL 回路とクロスオーバー失真', 'B급 OCL 회로와 교차 왜곡'),
      tag: 'waveform',
      points: locList(
        ['T_1（NPN）集电极接 +V_CC，T_2（PNP）集电极接 −V_CC；两管基极相连作为输入，发射极相连作为输出，负载 R_L 接在输出与地之间。', 'v_i 正半周 T_1 导通、T_2 截止，负半周 T_2 导通、T_1 截止，i_L 在 R_L 上合成完整波形。', '两管均无静态偏置，|v_i| < 0.6 V 时两管都截止，输出出现一段为零的平坦区，即交越失真。', '静态时两管电流为零，效率高于甲类；最大理论效率 π/4 ≈ 78.5%。'],
        ['T_1 (NPN) collector at +V_CC, T_2 (PNP) collector at −V_CC; bases tied as input, emitters tied as output, with R_L from output to ground.', 'On positive v_i, T_1 conducts and T_2 is off; on negative v_i, T_2 conducts and T_1 is off, so i_L forms a full wave across R_L.', 'With zero bias both devices are off for |v_i| < 0.6 V, creating a flat zero region in v_o: crossover distortion.', 'Quiescent current is zero, so efficiency exceeds Class A; the maximum theoretical efficiency is π/4 ≈ 78.5%.'],
        ['T_1（NPN）のコレクタは +V_CC、T_2（PNP）のコレクタは −V_CC。ベースを共通の入力、エミッタを共通の出力とし、R_L を出力と接地間に接続します。', 'v_i の正半周期は T_1 が導通し T_2 は遮断、負半周期は T_2 が導通し T_1 は遮断し、i_L が R_L 上で全波形を作ります。', '静的バイアスがないため |v_i| < 0.6 V では両管とも遮断し、出力にゼロの平坦部、すなわちクロスオーバー失真が現れます。', '静的電流がゼロなので効率は A 級より高く、理論最大効率は π/4 ≈ 78.5% です。'],
        ['T_1(NPN) 컬렉터는 +V_CC, T_2(PNP) 컬렉터는 −V_CC입니다. 베이스를 공통 입력, 에미터를 공통 출력으로 하고 R_L을 출력과 접지 사이에 답니다.', 'v_i 양의 반주기에는 T_1이 도통하고 T_2가 차단되며, 음의 반주기에는 T_2가 도통하고 T_1이 차단되어 i_L이 R_L에 전파형을 만듭니다.', '정지 바이어스가 없어 |v_i| < 0.6 V에서 두 소자 모두 차단되어 출력에 0인 평탄 구간, 즉 교차 왜곡이 나타납니다.', '정지 전류가 0이므로 효율은 A급보다 높고 이론 최대 효율은 π/4 ≈ 78.5%입니다.'],
      ),
      formulas: [
        formula(String.raw`P_{omax}=\frac{(V_{CC}-V_{CES})^2}{2R_L}\approx\frac{V_{CC}^2}{2R_L}`, '最大不失真输出功率', 'Maximum undistorted output power', '最大無失真出力電力', '최대 무왜곡 출력 전력'),
        formula(String.raw`P_T=\frac{2}{R_L}\left(\frac{V_{CC}V_{om}}{\pi}-\frac{V_{om}^2}{4}\right)`, '两管总管耗', 'Total device dissipation', '2 管の合計損失', '두 소자 총 손실'),
      ],
    },
    {
      id: 'a9-oclab',
      title: loc('甲乙类双电源互补对称 OCL 电路', 'Class-AB dual-supply OCL circuit', 'AB 級両電源 OCL 回路', 'AB급 양전원 OCL 회로'),
      tag: 'circuit',
      points: locList(
        ['在乙类 OCL 基础上加入 T_3、R_e3、R_c3 和二极管 D_1、D_2：T_3 与电阻为 D_1、D_2 提供偏置电流。', 'D_1、D_2 的正向压降为 T_1、T_2 基极之间提供约两个 V_BE 的静态偏置，使两管静态微导通，消除交越失真。', '动态时二极管等效为恒压模型、交流相当于短路，T_1、T_2 在正负半周轮流导通（导通角略大于 180°）。', '另一种偏置是用 T_4 与 R_1、R_2 构成 V_CE4 ≈ (1+R_1/R_2)V_BE4；P_o、P_T、P_V、P_Tm 仍按乙类公式估算。'],
        ['Add T_3, R_e3, R_c3 and diodes D_1, D_2 to the Class-B OCL: T_3 and its resistors bias D_1 and D_2.', 'The forward drops of D_1 and D_2 provide about two V_BE between the bases of T_1 and T_2, keeping both slightly on at rest and removing crossover distortion.', 'During operation the diodes act as constant-voltage elements (AC short), and T_1, T_2 conduct alternately with conduction angle slightly above 180°.', 'Alternatively T_4 with R_1, R_2 gives V_CE4 ≈ (1+R_1/R_2)V_BE4; P_o, P_T, P_V, and P_Tm are still estimated by Class-B formulas.'],
        ['B 級 OCL に T_3、R_e3、R_c3 とダイオード D_1、D_2 を加えます。T_3 と抵抗が D_1、D_2 にバイアス電流を流します。', 'D_1、D_2 の順方向電圧が T_1、T_2 のベース間に約 2V_BE の静的バイアスを与え、静止時もわずかに導通させてクロスオーバー失真を除きます。', '動作時ダイオードは定電圧モデル（交流では短絡）となり、T_1、T_2 は導通角 180° よりやや大きい状態で交互に導通します。', '別の方式では T_4 と R_1、R_2 で V_CE4 ≈ (1+R_1/R_2)V_BE4 を作ります。P_o、P_T、P_V、P_Tm は B 級の式で見積もります。'],
        ['B급 OCL에 T_3, R_e3, R_c3와 다이오드 D_1, D_2를 추가합니다. T_3와 저항이 D_1, D_2에 바이어스 전류를 공급합니다.', 'D_1, D_2의 순방향 전압이 T_1, T_2 베이스 사이에 약 2V_BE의 정지 바이어스를 제공해 정지 시에도 약간 도통시켜 교차 왜곡을 없앱니다.', '동작 시 다이오드는 정전압 모델(교류에서는 단락)이 되어 T_1, T_2가 도통각 180°보다 약간 큰 상태로 번갈아 도통합니다.', '다른 방식은 T_4와 R_1, R_2로 V_CE4 ≈ (1+R_1/R_2)V_BE4를 만듭니다. P_o, P_T, P_V, P_Tm은 B급 공식으로 근사합니다.'],
      ),
      formulas: [
        formula(String.raw`V_{CE4}\approx\left(1+\frac{R_1}{R_2}\right)V_{BE4}`, 'V_BE 扩展偏置', 'V_BE multiplier bias', 'V_BE 拡張バイアス', 'V_BE 확장 바이어스'),
      ],
    },
    {
      id: 'a9-otl',
      title: loc('甲乙类单电源互补对称 OTL 电路', 'Class-AB single-supply OTL circuit', 'AB 級単電源 OTL 回路', 'AB급 단전원 OTL 회로'),
      tag: 'circuit',
      points: locList(
        ['只有 +V_CC 单电源，T_1（NPN）集电极接 +V_CC，T_2（PNP）集电极接地；T_3、R_e3、D_1、D_2、R_c3 提供甲乙类偏置。', '输出中点 K 经大电容 C 接负载 R_L；静态时偏置使 V_K = V_C ≈ V_CC/2（C 充电到稳态）。', '输入正半周 T_1 导通、负半周 T_2 导通，已充电的 C 相当于一个 −V_CC/2 电源，所以称为 OTL（无输出变压器）。', '计算 P_o、P_T、P_V、P_Tm 时把乙类公式中的 V_CC 换成 V_CC/2；只要 R_L C ≫ T_signal，电容电压基本不变。'],
        ['Single +V_CC supply: T_1 (NPN) collector to +V_CC, T_2 (PNP) collector to ground; T_3, R_e3, D_1, D_2, R_c3 set Class-AB bias.', 'Output midpoint K feeds R_L through large capacitor C; at rest the bias holds V_K = V_C ≈ V_CC/2 (C charged to steady state).', 'T_1 conducts on the positive half-cycle and T_2 on the negative half; the charged capacitor C acts like a −V_CC/2 supply, hence output-transformerless (OTL).', 'In P_o, P_T, P_V, P_Tm formulas replace V_CC by V_CC/2; as long as R_L C ≫ T_signal, the capacitor voltage stays nearly constant.'],
        ['+V_CC の単電源のみ。T_1（NPN）のコレクタは +V_CC、T_2（PNP）のコレクタは接地。T_3、R_e3、D_1、D_2、R_c3 が AB 級バイアスを与えます。', '出力中点 K は大きなコンデンサ C を介して負荷 R_L へ。静止時 V_K = V_C ≈ V_CC/2（C は定常まで充電）です。', '正半周期は T_1、負半周期は T_2 が導通し、充電された C が −V_CC/2 の電源の役割をします。これが OTL（出力トランスなし）です。', 'P_o、P_T、P_V、P_Tm の式では V_CC を V_CC/2 に置き換えます。R_L C ≫ T_signal ならコンデンサ電圧はほぼ一定です。'],
        ['+V_CC 단전원만 사용합니다. T_1(NPN) 컬렉터는 +V_CC, T_2(PNP) 컬렉터는 접지이며 T_3, R_e3, D_1, D_2, R_c3가 AB급 바이어스를 만듭니다.', '출력 중점 K는 큰 커패시터 C를 통해 부하 R_L로 연결됩니다. 정지 시 V_K = V_C ≈ V_CC/2(C가 정상 상태까지 충전)입니다.', '양의 반주기에는 T_1, 음의 반주기에는 T_2가 도통하고 충전된 C가 −V_CC/2 전원 역할을 합니다. 그래서 OTL(출력 변압기 없음)이라 합니다.', 'P_o, P_T, P_V, P_Tm 공식에서 V_CC를 V_CC/2로 바꿉니다. R_L C ≫ T_signal이면 커패시터 전압이 거의 일정합니다.'],
      ),
      formulas: [
        formula(String.raw`P_{omax}\approx\frac{(V_{CC}/2)^2}{2R_L}=\frac{V_{CC}^2}{8R_L}`, 'OTL 最大输出功率（以 V_CC/2 代换）', 'OTL maximum output power (replace V_CC by V_CC/2)', 'OTL 最大出力（V_CC を V_CC/2 に置換）', 'OTL 최대 출력(V_CC를 V_CC/2로 치환)'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`P_{omax}=\frac{(V_{CC}-V_{CES})^2}{2R_L}\approx\frac{V_{CC}^2}{2R_L}`, '乙类 OCL 最大不失真输出功率', 'Class-B OCL maximum undistorted output power', 'B 級 OCL の最大無失真出力', 'B급 OCL 최대 무왜곡 출력'),
    formula(String.raw`P_o=V_oI_o=\frac{V_{om}}{\sqrt2}\cdot\frac{V_{om}}{\sqrt2R_L}=\frac{V_{om}^2}{2R_L}`, '实际输出功率（有效值）', 'Actual output power (rms)', '実際の出力電力（実効値）', '실제 출력 전력(실효값)'),
    formula(String.raw`P_T=\frac{2}{R_L}\left(\frac{V_{CC}V_{om}}{\pi}-\frac{V_{om}^2}{4}\right)`, '两管总管耗', 'Total dissipation of both devices', '2 管の合計損失', '두 소자 총 손실'),
    formula(String.raw`P_V=P_o+P_T=\frac{2V_{CC}V_{om}}{\pi R_L}`, '电源供给功率', 'Supply power', '電源供給電力', '전원 공급 전력'),
    formula(String.raw`\eta=\frac{P_o}{P_V}=\frac{\pi}{4}\frac{V_{om}}{V_{CC}}\ \xrightarrow{V_{om}\approx V_{CC}}\ \frac{\pi}{4}\approx78.5\%`, '乙类效率', 'Class-B efficiency', 'B 級効率', 'B급 효율'),
    formula(String.raw`P_{T1m}\approx0.2P_{om}\quad(V_{om}\approx0.64V_{CC})`, '单管最大管耗与最大输出功率的关系', 'Peak single-device dissipation vs. maximum output power', '単管最大損失と最大出力の関係', '단일 소자 최대 손실과 최대 출력의 관계'),
    formula(String.raw`P_{CM}>P_{T1m}\approx0.2P_{om},\quad V_{(BR)CEO}>2V_{CC},\quad I_{CM}>\frac{V_{CC}}{R_L}`, '功率 BJT 选择依据', 'Power BJT selection', '電力用 BJT の選定', '전력 BJT 선정'),
    formula(String.raw`\eta_{\max}=\frac{1}{4}=25\%`, '甲类射极输出器最高效率', 'Class-A emitter-follower maximum efficiency', 'A 級エミッタフォロワの最大効率', 'A급 에미터 폴로워 최대 효율'),
    formula(String.raw`V_K\approx V_{CC}/2,\qquad R_LC\gg T_{signal}`, 'OTL 中点电压与电容条件', 'OTL midpoint voltage and capacitor condition', 'OTL 中点電圧とコンデンサ条件', 'OTL 중점 전압과 커패시터 조건'),
  ],
  examples: [
    {
      title: loc('甲类射极输出器的输出功率与效率', 'Output power and efficiency of a Class-A emitter follower', 'A 級エミッタフォロワの出力電力と効率', 'A급 에미터 폴로워의 출력 전력과 효율'),
      problem: loc(
        '射极输出器甲类功放中 V_CC = V_EE = 15 V、R_L = 8 Ω，设 V_CES ≈ 0.2 V，I_BIAS 取使正负最大振幅相等的值。求最大输出功率、两电源供给功率和效率。',
        'A Class-A emitter-follower stage has V_CC = V_EE = 15 V and R_L = 8 Ω with V_CES ≈ 0.2 V; I_BIAS is chosen so positive and negative peak swings are equal. Find maximum output power, total supply power, and efficiency.',
        'エミッタフォロワ A 級電力増幅器で V_CC = V_EE = 15 V、R_L = 8 Ω、V_CES ≈ 0.2 V とし、正負の最大振幅が等しくなるよう I_BIAS を選びます。最大出力電力、両電源の供給電力、効率を求めよ。',
        '에미터 폴로워 A급 전력 증폭기에서 V_CC = V_EE = 15 V, R_L = 8 Ω, V_CES ≈ 0.2 V이고 정·부 최대 진폭이 같도록 I_BIAS를 정합니다. 최대 출력 전력, 두 전원 공급 전력, 효율을 구하라.',
      ),
      steps: [
        {
          text: loc('正峰值 V_om+ ≈ V_CC − 0.2 V = 14.8 V；令 V_om− = I_BIAS R_L 与正峰值相等，得 I_BIAS = 1.85 A。', 'Positive peak V_om+ ≈ V_CC − 0.2 V = 14.8 V; equating V_om− = I_BIAS R_L gives I_BIAS = 1.85 A.', '正ピーク V_om+ ≈ V_CC − 0.2 V = 14.8 V。V_om− = I_BIAS R_L を等しくして I_BIAS = 1.85 A を得ます。', '양의 피크 V_om+ ≈ V_CC − 0.2 V = 14.8 V; V_om− = I_BIAS R_L을 같게 하면 I_BIAS = 1.85 A입니다.'),
          tex: String.raw`V_{om}=V_{CC}-V_{CES}=14.8\,\mathrm{V},\qquad I_{BIAS}=\frac{14.8}{8}=1.85\,\mathrm{A}`,
        },
        {
          text: loc('最大输出功率按正弦有效值计算。', 'Maximum output power uses rms values.', '最大出力電力は実効値で計算します。', '최대 출력 전력은 실효값으로 계산합니다.'),
          tex: String.raw`P_{om}=\frac{V_{om}^2}{2R_L}=\frac{14.8^2}{2\times8}=13.69\,\mathrm{W}`,
        },
        {
          text: loc('两电源各提供 V_CC I_BIAS，总电源功率为 2×27.75 W；效率约 24.7%。', 'Each supply delivers V_CC I_BIAS, so total supply power is 2×27.75 W; efficiency is about 24.7%.', '各電源が V_CC I_BIAS を供給し、合計 2×27.75 W。効率は約 24.7% です。', '각 전원이 V_CC I_BIAS를 공급해 총 2×27.75 W이며 효율은 약 24.7%입니다.'),
          tex: String.raw`P_{VC}=P_{VE}=15\times1.85=27.75\,\mathrm{W},\qquad \eta=\frac{13.69}{2\times27.75}\approx24.7\%`,
        },
      ],
      answerTex: String.raw`P_{om}=13.69\,\mathrm{W},\qquad P_V=55.5\,\mathrm{W},\qquad \eta\approx24.7\%`,
    },
    {
      title: loc('乙类 OCL 的功率、管耗与效率', 'Power, dissipation, and efficiency of a Class-B OCL stage', 'B 級 OCL の電力・損失・効率', 'B급 OCL의 전력·손실·효율'),
      problem: loc(
        '乙类 OCL 功放采用 ±V_CC = ±15 V 电源、R_L = 8 Ω，忽略饱和压降，输出达到最大不失真幅度。求最大输出功率、电源功率、效率和单管最大管耗。',
        'A Class-B OCL stage uses ±V_CC = ±15 V and R_L = 8 Ω; neglect saturation and drive the output to maximum undistorted swing. Find maximum output power, supply power, efficiency, and peak single-device dissipation.',
        'B 級 OCL 電力増幅器で ±V_CC = ±15 V、R_L = 8 Ω、飽和電圧降下を無視し、最大無失真正弦波まで出力します。最大出力電力、電源電力、効率、単管最大損失を求めよ。',
        'B급 OCL 전력 증폭기가 ±V_CC = ±15 V, R_L = 8 Ω을 사용하고 포화 전압 강하를 무시하며 최대 무왜곡 진폭까지 출력합니다. 최대 출력 전력, 전원 전력, 효율, 단일 소자 최대 손실을 구하라.',
      ),
      steps: [
        {
          text: loc('忽略 V_CES，最大输出振幅 V_om = V_CC = 15 V。', 'Neglecting V_CES, the peak output swing is V_om = V_CC = 15 V.', 'V_CES を無視すると最大振幅 V_om = V_CC = 15 V です。', 'V_CES를 무시하면 최대 출력 진폭 V_om = V_CC = 15 V입니다.'),
          tex: String.raw`P_{omax}=\frac{V_{CC}^2}{2R_L}=\frac{15^2}{2\times8}=14.06\,\mathrm{W}`,
        },
        {
          text: loc('电源功率与效率取 V_om = V_CC 的极限值，效率为 π/4。', 'Supply power and efficiency take their V_om = V_CC limits; efficiency is π/4.', '電源電力と効率は V_om = V_CC の極限で、効率は π/4 です。', '전원 전력과 효율은 V_om = V_CC 극한이며 효율은 π/4입니다.'),
          tex: String.raw`P_{Vm}=\frac{2V_{CC}^2}{\pi R_L}=\frac{2\times225}{8\pi}\approx17.90\,\mathrm{W},\qquad \eta=\frac{\pi}{4}\approx78.5\%`,
        },
        {
          text: loc('单管最大管耗出现在 V_om ≈ 0.64V_CC；工程上按 0.2P_om 选管。', 'Peak single-device dissipation occurs near V_om ≈ 0.64V_CC; use 0.2P_om as the design guideline.', '単管最大損失は V_om ≈ 0.64V_CC で生じ、設計では 0.2P_om を目安にします。', '단일 소자 최대 손실은 V_om ≈ 0.64V_CC에서 생기며 설계에서는 0.2P_om을 기준으로 합니다.'),
          tex: String.raw`P_{T1m}\approx0.2P_{om}=0.2\times14.06\approx2.81\,\mathrm{W}`,
        },
      ],
      answerTex: String.raw`P_{omax}\approx14.06\,\mathrm{W},\quad P_{Vm}\approx17.9\,\mathrm{W},\quad \eta\approx78.5\%,\quad P_{T1m}\approx2.81\,\mathrm{W}`,
    },
    {
      title: loc('单电源 OTL 的最大输出功率', 'Maximum output power of a single-supply OTL stage', '単電源 OTL の最大出力電力', '단전원 OTL의 최대 출력 전력'),
      problem: loc(
        '甲乙类单电源 OTL 功放采用 +V_CC = 12 V、R_L = 8 Ω，输出电容足够大，忽略饱和压降。求最大输出功率；若改为 ±12 V 双电源 OCL，最大输出功率为多少？',
        'A Class-AB single-supply OTL stage uses +V_CC = 12 V and R_L = 8 Ω with a large output capacitor; neglect saturation. Find maximum output power, and compare with a ±12 V dual-supply OCL stage.',
        'AB 級単電源 OTL 電力増幅器で +V_CC = 12 V、R_L = 8 Ω、出力コンデンサは十分大きく、飽和電圧降下を無視します。最大出力電力を求め、±12 V 両電源 OCL の場合と比較せよ。',
        'AB급 단전원 OTL 전력 증폭기가 +V_CC = 12 V, R_L = 8 Ω, 충분히 큰 출력 커패시터를 사용하고 포화 전압 강하를 무시합니다. 최대 출력 전력을 구하고 ±12 V 양전원 OCL과 비교하라.',
      ),
      steps: [
        {
          text: loc('OTL 中电容充当 −V_CC/2 电源，等效电源电压为 V_CC/2 = 6 V，代入乙类最大功率公式。', 'In OTL the capacitor acts as the −V_CC/2 supply, so the effective supply is V_CC/2 = 6 V; substitute into the Class-B maximum-power formula.', 'OTL ではコンデンサが −V_CC/2 電源の役割をし、等価電源電圧は V_CC/2 = 6 V です。B 級最大電力式に代入します。', 'OTL에서 커패시터가 −V_CC/2 전원 역할을 하므로 등가 전원은 V_CC/2 = 6 V이고 B급 최대 전력식에 대입합니다.'),
          tex: String.raw`P_{omax(OTL)}=\frac{(V_{CC}/2)^2}{2R_L}=\frac{6^2}{16}=2.25\,\mathrm{W}`,
        },
        {
          text: loc('双电源 OCL 直接用 V_CC = 12 V 代入同一公式。', 'The dual-supply OCL substitutes V_CC = 12 V directly into the same formula.', '両電源 OCL は同じ式に V_CC = 12 V をそのまま代入します。', '양전원 OCL은 같은 공식에 V_CC = 12 V를 그대로 대입합니다.'),
          tex: String.raw`P_{omax(OCL)}=\frac{V_{CC}^2}{2R_L}=\frac{12^2}{16}=9\,\mathrm{W}`,
        },
      ],
      answerTex: String.raw`P_{omax(OTL)}=2.25\,\mathrm{W},\qquad P_{omax(OCL)}=9\,\mathrm{W}`,
    },
  ],
};

export default lecture;
