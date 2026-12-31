import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-3',
  focus: loc(
    '从 MOS/BJT 开关出发，掌握 CMOS 反相器与电压传输特性、CMOS 与非/或非门、OD 门与上拉电阻、三态门、CMOS 传输门，以及 TTL 反相器内部电路、多余输入端处理和 TTL-CMOS 接口，并能用 Verilog 描述 CMOS 门。',
    'Starting from MOS/BJT switches, master the CMOS inverter and its voltage transfer characteristic, CMOS NAND/NOR, open-drain gates with pull-up resistors, tri-state gates, CMOS transmission gates, the TTL inverter circuit, unused-input rules and TTL–CMOS interfacing, plus Verilog models of CMOS gates.',
    'MOS/BJT スイッチから出発し、CMOS インバータと電圧伝達特性、CMOS NAND/NOR、オープンドレインゲートとプルアップ抵抗、スリーステートゲート、CMOS トランスミッションゲート、TTL インバータの内部回路、未使用入力の処理、TTL-CMOS インタフェース、CMOS ゲートの Verilog 記述を学びます。',
    'MOS/BJT 스위치에서 출발하여 CMOS 인버터와 전압 전달 특성, CMOS NAND/NOR, OD 게이트와 풀업 저항, 3상태 게이트, CMOS 전송 게이트, TTL 인버터 내부 회로, 미사용 입력 처리, TTL-CMOS 인터페이스, CMOS 게이트의 Verilog 기술을 익힙니다.',
  ),
  outline: [
    {
      num: '3.1',
      title: loc('逻辑门电路简介与开关特性', 'Logic-gate families and switching', '論理ゲート回路の概要とスイッチ特性', '논리 게이트 회로 개요와 스위치 특성'),
      points: locList(
        [
          '逻辑门是实现基本和常用逻辑运算的单元电路；按器件分 CMOS 与 TTL，CMOS 广泛用于大规模和超大规模集成电路。',
          '逻辑变量 0、1 对应器件的“断开/闭合”：MOS 管由 v_GS 控制，栅极几乎不取电流；BJT 由基极电流控制，饱和压降约 0.2 V。',
          '开关转换存在延迟：开通时间 t_on = t_d + t_r，关闭时间 t_off = t_s + t_f；负载电容使输出电压上升、下降变慢。',
        ],
        [
          'A logic gate implements basic or common logic operations; by device family there are CMOS and TTL, with CMOS dominant in large-scale and very-large-scale integration.',
          'Logic 0/1 map to “off/on” of a device: a MOSFET is controlled by v_GS and draws almost no gate current; a BJT is controlled by base current and has a saturation drop near 0.2 V.',
          'Switching takes time: turn-on t_on = t_d + t_r, turn-off t_off = t_s + t_f; load capacitance slows the rising and falling edges.',
        ],
        [
          '論理ゲートは基本・常用の論理演算を実現する単位回路で、素子により CMOS と TTL に分かれ、CMOS は大規模・超大規模集積に広く使われます。',
          '論理 0・1 は素子の「開・閉」に対応します。MOS は v_GS で制御されゲート電流はほぼゼロ、BJT はベース電流で制御され飽和電圧は約 0.2 V です。',
          'スイッチの遷移には時間がかかり、ターンオン時間 t_on = t_d + t_r、ターンオフ時間 t_off = t_s + t_f です。負荷容量は立ち上がり・立ち下がりを遅くします。',
        ],
        [
          '논리 게이트는 기본·주요 논리 연산을 구현하는 단위 회로로, 소자에 따라 CMOS와 TTL로 나뉘며 CMOS는 대규모·초대규모 집적에 널리 쓰입니다.',
          '논리 0, 1은 소자의 ‘열림/닫힘’에 대응합니다. MOS는 v_GS로 제어되며 게이트 전류가 거의 0이고, BJT는 베이스 전류로 제어되며 포화 전압 강하가 약 0.2 V입니다.',
          '스위칭에는 시간이 걸려 턴온 시간 t_on = t_d + t_r, 턴오프 시간 t_off = t_s + t_f입니다. 부하 커패시턴스는 상승·하강 에지를 느리게 합니다.',
        ],
      ),
    },
    {
      num: '3.2',
      title: loc('基本 CMOS 逻辑门电路', 'Basic CMOS logic gates', '基本 CMOS 論理ゲート回路', '기본 CMOS 논리 게이트 회로'),
      points: locList(
        [
          'MOS 管分类：N 沟道/P 沟道、增强型/耗尽型；增强型 NMOS 在 v_GS > V_T 时导通，截止区 v_GS < V_T、i_D = 0，可变电阻区与饱和区由 v_DS 与 v_GS − V_T 比较划分。',
          'CMOS 反相器：T_P 上拉、T_N 下拉，两管栅极相连作为输入、漏极相连作为输出；V_TN = 2 V、V_TP = −2 V、V_DD = 5 V 时，v_I = 0 V → T_N 截止/T_P 导通 → v_O = 5 V，v_I = 5 V → T_N 导通/T_P 截止 → v_O = 0 V，L = A′。',
          'CMOS 反相器特点：稳态总有一管截止，静态功耗几乎为零；导通电阻低、截止电阻高，开关快、带负载能力强；栅极电流约为零，输入电阻极高。',
          '电压/电流传输特性：v_O = f(v_I) 在 V_DD/2 附近陡降；电流传输特性 i_D = f(v_I) 在 v_I ≈ V_DD/2 处出现尖峰（两管同时导通）。',
          'CMOS 与非门：NMOS 串联下拉、PMOS 并联上拉，L = (AB)′；CMOS 或非门：NMOS 并联下拉、PMOS 串联上拉，L = (A+B)′。串联 PMOS 使或非门比与非门慢。',
          'CMOS 传输门（双向模拟开关）：T_N 与 T_P 并联，栅极加互补控制 C 与 C′。C = 1、C′ = 0 时两管均导通，0～V_DD 全范围无阈值损失地双向传输；C = 0 时均截止。可组成模拟开关、数据选择器、异或门和锁存器。',
        ],
        [
          'MOSFET types: N-channel/P-channel, enhancement/depletion. Enhancement NMOS conducts when v_GS > V_T; cutoff has v_GS < V_T and i_D = 0; the ohmic and saturation regions are split by comparing v_DS with v_GS − V_T.',
          'CMOS inverter: T_P pulls up, T_N pulls down; gates tie together as input, drains tie together as output. With V_TN = 2 V, V_TP = −2 V, V_DD = 5 V: v_I = 0 V → T_N off, T_P on → v_O = 5 V; v_I = 5 V → T_N on, T_P off → v_O = 0 V; L = A′.',
          'CMOS inverter properties: one transistor is always off in steady state, so static power is nearly zero; low on-resistance and high off-resistance give fast switching and strong drive; gate current is nearly zero, so input resistance is very high.',
          'Transfer characteristics: v_O = f(v_I) drops sharply near V_DD/2; i_D = f(v_I) peaks near v_I ≈ V_DD/2 where both transistors conduct briefly.',
          'CMOS NAND: NMOS in series pull-down, PMOS in parallel pull-up, L = (AB)′. CMOS NOR: NMOS in parallel pull-down, PMOS in series pull-up, L = (A+B)′, slower than NAND because of series PMOS.',
          'CMOS transmission gate (bidirectional analog switch): T_N and T_P in parallel with complementary gates C and C′. With C = 1, C′ = 0 both conduct and pass 0–V_DD both ways without threshold loss; with C = 0 both are off. Used in analog switches, multiplexers, XOR gates and latches.',
        ],
        [
          'MOS の分類：N チャネル/P チャネル、エンハンスメント型/デプレッション型。エンハンスメント NMOS は v_GS > V_T で導通し、カットオフは v_GS < V_T、i_D = 0。可変抵抗領域と飽和領域は v_DS と v_GS − V_T の比較で分かれます。',
          'CMOS インバータ：T_P がプルアップ、T_N がプルダウン。ゲートを入力、ドレインを出力に共通接続。V_TN = 2 V、V_TP = −2 V、V_DD = 5 V では、v_I = 0 V → T_N オフ・T_P オン → v_O = 5 V、v_I = 5 V → T_N オン・T_P オフ → v_O = 0 V、L = A′。',
          'CMOS インバータの特徴：定常状態では必ず一方がオフなので静的消費電力はほぼゼロ。オン抵抗が低くオフ抵抗が高いため高速・高駆動力。ゲート電流がほぼゼロで入力抵抗が非常に高い。',
          '伝達特性：v_O = f(v_I) は V_DD/2 付近で急降下。i_D = f(v_I) は v_I ≈ V_DD/2 で両管が同時に導通しピークになります。',
          'CMOS NAND：NMOS 直列プルダウン、PMOS 並列プルアップ、L = (AB)′。CMOS NOR：NMOS 並列プルダウン、PMOS 直列プルアップ、L = (A+B)′。PMOS 直列のため NOR は NAND より遅いです。',
          'CMOS トランスミッションゲート（双方向アナログスイッチ）：T_N と T_P を並列にし、ゲートに相補制御 C・C′ を加えます。C = 1、C′ = 0 で両管オン、0～V_DD 全域をしきい値損失なしで双方向伝送。C = 0 で両管オフ。アナログスイッチ、データ選択器、XOR、ラッチに利用します。',
        ],
        [
          'MOS 종류: N채널/P채널, 증가형/공핍형. 증가형 NMOS는 v_GS > V_T일 때 도통, 차단 영역은 v_GS < V_T, i_D=0이며 가변저항 영역과 포화 영역은 v_DS와 v_GS − V_T를 비교해 구분합니다.',
          'CMOS 인버터: T_P가 풀업, T_N이 풀다운; 게이트를 입력, 드레인을 출력으로 연결. V_TN=2 V, V_TP=−2 V, V_DD=5 V일 때 v_I=0 V → T_N 차단, T_P 도통 → v_O=5 V; v_I=5 V → T_N 도통, T_P 차단 → v_O=0 V; L=A′.',
          'CMOS 인버터 특징: 정상 상태에서 항상 한 소자는 차단되어 정적 전력이 거의 0; 온 저항이 낮고 오프 저항이 높아 고속·구동력 우수; 게이트 전류가 거의 0이라 입력 저항이 매우 큽니다.',
          '전달 특성: v_O=f(v_I)는 V_DD/2 부근에서 급격히 하강; i_D=f(v_I)는 v_I≈V_DD/2에서 두 소자가 동시에 도통하며 피크가 됩니다.',
          'CMOS NAND: NMOS 직렬 풀다운, PMOS 병렬 풀업, L=(AB)′. CMOS NOR: NMOS 병렬 풀다운, PMOS 직렬 풀업, L=(A+B)′; PMOS 직렬 때문에 NOR이 NAND보다 느립니다.',
          'CMOS 전송 게이트(양방향 아날로그 스위치): T_N과 T_P를 병렬로 두고 게이트에 상보 제어 C, C′를 인가. C=1, C′=0이면 둘 다 도통하여 0~V_DD 전 범위를 문턱 손실 없이 양방향 전달; C=0이면 둘 다 차단. 아날로그 스위치, 멀티플렉서, XOR, 래치에 사용합니다.',
        ],
      ),
    },
    {
      num: '3.3',
      title: loc('CMOS 门的不同输出结构及参数', 'CMOS output structures and parameters', 'CMOS ゲートの出力構造と諸元', 'CMOS 게이트 출력 구조와 파라미터'),
      points: locList(
        [
          '输入保护与缓冲：输入保护二极管 D1、D2 在输入超出 0～V_DD + V_DF 时导通限幅；缓冲反相器统一输入输出特性并改善波形。',
          'OD 门（漏极开路）：必须外接电源与上拉电阻 R_P 才能输出高电平，与非逻辑不变；多个 OD 门输出可直接并接实现“线与”，如 L = (AB)′·(CD)′ = (AB + CD)′。',
          'R_P 选择：输出低电平时灌电流不能超过 I_OL(max)，故 R_P(min) = (V_DD − V_OL(max))/(I_OL(max) − I_IL(total))；输出高电平时要保证 v_O ≥ V_IH(min)，故 R_P(max) = (V_DD − V_IH(min))/(I_OH(total) + I_IH(total))。R_P 小则充电快但功耗大，大则功耗小但上升沿慢。',
          '三态（TSL）门：使能有效时 L = A，无效时输出高阻 Z；用于数据总线分时传输，任何时刻只允许一个门使能，否则总线冲突。',
          '重要参数：输入/输出高低电平 V_IH(min)、V_IL(max)、V_OH(min)、V_OL(max)；噪声容限 V_NH = V_OH(min) − V_IH(min)，V_NL = V_IL(max) − V_OL(max)；传输延迟 t_PLH/t_PHL；静态/动态功耗与延时-功耗积 DP；扇出数取高/低电平扇出的较小值。',
        ],
        [
          'Input protection and buffers: diodes D1, D2 clamp the input when it leaves 0 to V_DD + V_DF; buffer inverters standardize input/output characteristics and sharpen waveforms.',
          'Open-drain (OD) gate: requires an external supply and pull-up resistor R_P to produce a high level, with the NAND logic unchanged. OD outputs may be tied together for wired-AND, e.g. L = (AB)′·(CD)′ = (AB + CD)′.',
          'Choosing R_P: at low output the sink current must not exceed I_OL(max), so R_P(min) = (V_DD − V_OL(max))/(I_OL(max) − I_IL(total)); at high output v_O ≥ V_IH(min), so R_P(max) = (V_DD − V_IH(min))/(I_OH(total) + I_IH(total)). Small R_P charges faster but burns more power; large R_P saves power but slows the rising edge.',
          'Tri-state (TSL) gate: L = A when enabled, high-impedance Z when disabled. It shares a data bus in time slots, with at most one gate enabled at any instant to avoid contention.',
          'Key parameters: V_IH(min), V_IL(max), V_OH(min), V_OL(max); noise margins V_NH = V_OH(min) − V_IH(min), V_NL = V_IL(max) − V_OL(max); delays t_PLH/t_PHL; static/dynamic power and delay-power product DP; fan-out is the smaller of high- and low-level fan-outs.',
        ],
        [
          '入力保護とバッファ：保護ダイオード D1・D2 は入力が 0～V_DD + V_DF を外れると導通して制限。バッファ用インバータは入出力特性を統一し波形を改善します。',
          'OD ゲート（オープンドレイン）：高レベルを出すには外部電源とプルアップ抵抗 R_P が必要で、NAND 論理は変わりません。複数の OD 出力は直接並列接続でき「ワイヤード AND」を実現します。例 L = (AB)′·(CD)′ = (AB + CD)′。',
          'R_P の選定：低レベル出力では灌電流が I_OL(max) を超えてはならず R_P(min) = (V_DD − V_OL(max))/(I_OL(max) − I_IL(total))。高レベル出力では v_O ≥ V_IH(min) が必要で R_P(max) = (V_DD − V_IH(min))/(I_OH(total) + I_IH(total))。R_P が小さいと充電が速いが消費電力大、大きいと省電力だが立ち上がりが遅い。',
          'スリーステート（TSL）ゲート：イネーブル有効で L = A、無効で高インピーダンス Z。データバスの時分割伝送に使い、同時に有効なゲートは1つだけにします。',
          '重要諸元：V_IH(min)・V_IL(max)・V_OH(min)・V_OL(max)、ノイズマージン V_NH = V_OH(min) − V_IH(min)、V_NL = V_IL(max) − V_OL(max)、伝搬遅延 t_PLH/t_PHL、静的・動的消費電力と遅延電力積 DP、ファンアウトは高/低レベルのうち小さい方。',
        ],
        [
          '입력 보호와 버퍼: 보호 다이오드 D1, D2는 입력이 0~V_DD + V_DF를 벗어나면 도통해 제한; 버퍼 인버터는 입출력 특성을 통일하고 파형을 개선합니다.',
          'OD 게이트(오픈 드레인): 높은 레벨을 출력하려면 외부 전원과 풀업 저항 R_P가 필요하며 NAND 논리는 그대로입니다. 여러 OD 출력을 직접 병렬 연결해 ‘와이어드 AND’를 구현합니다. 예 L = (AB)′·(CD)′ = (AB + CD)′.',
          'R_P 선택: 저레벨 출력에서 싱크 전류가 I_OL(max)를 넘지 않아야 하므로 R_P(min) = (V_DD − V_OL(max))/(I_OL(max) − I_IL(total)); 고레벨 출력에서 v_O ≥ V_IH(min)이어야 하므로 R_P(max) = (V_DD − V_IH(min))/(I_OH(total) + I_IH(total)). R_P가 작으면 충전이 빠르지만 전력이 크고, 크면 전력은 작지만 상승 에지가 느립니다.',
          '3상태(TSL) 게이트: 인에이블이 유효하면 L=A, 무효하면 고임피던스 Z. 데이터 버스 시분할 전송에 쓰며 동시에 하나의 게이트만 인에이블해야 합니다.',
          '중요 파라미터: V_IH(min), V_IL(max), V_OH(min), V_OL(max); 잡음 여유 V_NH = V_OH(min) − V_IH(min), V_NL = V_IL(max) − V_OL(max); 전파 지연 t_PLH/t_PHL; 정적/동적 전력과 지연-전력곱 DP; 팬아웃은 고/저레벨 팬아웃 중 작은 값입니다.',
        ],
      ),
    },
    {
      num: '3.5',
      title: loc('TTL 逻辑门电路', 'TTL logic gates', 'TTL 論理ゲート回路', 'TTL 논리 게이트 회로'),
      points: locList(
        [
          'TTL 反相器由三级组成：输入级 T1 与 R_b1（4 kΩ）提高开关速度；中间级 T2、R_c2（1.6 kΩ）、R_e2（1 kΩ）从集电极和发射极输出两个反相信号，驱动输出级；输出级 T4、D、R_c4（130 Ω）与 T3 构成推拉式（图腾柱）输出，提高开关速度和带负载能力。',
          '输入低电平（v_I = 0.2 V）：T1 深度饱和，V_B1 = 0.9 V，不足以使 T2、T3 导通，T2、T3 截止，T4、D 导通，v_O = 5 − 0.7 − 0.7 = 3.6 V。',
          '输入高电平（v_I = 3.6 V）：T1 倒置放大，T2、T3 饱和导通，T4、D 截止，v_O = V_CES3 = 0.2 V；逻辑关系 L = A′。',
          '改进型 TTL：用肖特基势垒二极管 SBD（导通电压约 0.4 V）钳位 c、e 间电压，防止 BJT 深度饱和，提高速度；另有 TTL 与非门、或非门。',
        ],
        [
          'The TTL inverter has three stages: input stage T1 with R_b1 (4 kΩ) for speed; middle stage T2, R_c2 (1.6 kΩ), R_e2 (1 kΩ) producing two opposite-phase drive signals from collector and emitter; totem-pole output stage T4, D, R_c4 (130 Ω) and T3 for speed and load drive.',
          'Low input (v_I = 0.2 V): T1 is deeply saturated with V_B1 = 0.9 V, too low to turn on T2 and T3, so both are cut off while T4 and D conduct; v_O = 5 − 0.7 − 0.7 = 3.6 V.',
          'High input (v_I = 3.6 V): T1 operates in inverse mode, T2 and T3 saturate, T4 and D are cut off; v_O = V_CES3 = 0.2 V, so L = A′.',
          'Improved TTL uses Schottky barrier diodes (SBD, about 0.4 V) to clamp the collector–emitter voltage and prevent deep saturation, raising speed; TTL NAND and NOR gates are also built this way.',
        ],
        [
          'TTL インバータは3段構成：入力段 T1 と R_b1（4 kΩ）で速度を高め、中間段 T2・R_c2（1.6 kΩ）・R_e2（1 kΩ）がコレクタとエミッタから逆相の2信号を作って出力段を駆動、出力段 T4・D・R_c4（130 Ω）と T3 がトーテムポール出力で速度と駆動力を高めます。',
          '入力低レベル（v_I = 0.2 V）：T1 は深い飽和で V_B1 = 0.9 V、T2・T3 をオンにできずカットオフ。T4・D が導通し v_O = 5 − 0.7 − 0.7 = 3.6 V。',
          '入力高レベル（v_I = 3.6 V）：T1 は逆方向動作、T2・T3 は飽和導通、T4・D はカットオフ。v_O = V_CES3 = 0.2 V、論理は L = A′。',
          '改良型 TTL：ショットキーバリアダイオード SBD（導通約 0.4 V）で c-e 間電圧をクランプし深い飽和を防いで高速化。TTL NAND や NOR もあります。',
        ],
        [
          'TTL 인버터는 3단: 입력단 T1과 R_b1(4 kΩ)이 속도를 높이고, 중간단 T2·R_c2(1.6 kΩ)·R_e2(1 kΩ)가 컬렉터와 에미터에서 위상이 반대인 두 신호를 만들어 출력단을 구동, 출력단 T4·D·R_c4(130 Ω)와 T3가 토템폴 출력으로 속도와 구동력을 높입니다.',
          '입력 저레벨(v_I=0.2 V): T1 깊은 포화, V_B1=0.9 V로 T2, T3는 도통하지 못해 차단; T4, D 도통, v_O=5−0.7−0.7=3.6 V.',
          '입력 고레벨(v_I=3.6 V): T1 역방향 동작, T2, T3 포화 도통, T4, D 차단; v_O=V_CES3=0.2 V, 논리 L=A′.',
          '개량형 TTL: 쇼트키 배리어 다이오드 SBD(도통 약 0.4 V)로 c-e 전압을 클램프해 깊은 포화를 막고 속도를 높입니다. TTL NAND, NOR도 있습니다.',
        ],
      ),
    },
    {
      num: '3.7–3.8',
      title: loc('逻辑描述与使用中的实际问题', 'Practical issues: logic conventions, unused inputs and interfacing', '論理記述と使用上の実際問題', '논리 기술과 사용상의 실제 문제'),
      points: locList(
        [
          '正负逻辑与等效符号：正逻辑高电平为 1、低电平为 0；低电平有效端加小圆圈，利用等效符号可把与门看成“低电平有效的或门”等，便于匹配系统的高/低有效信号。',
          '多余输入端处理：以不改变逻辑功能且稳定可靠为原则。CMOS 门多余输入绝不能悬空，必须接高电平或低电平（与/与非接 V_DD，或/或非接地）；TTL 与门/与非门多余端可接高电平或经电阻接 V_CC（悬空相当于高电平但不推荐）；TTL 或门/或非门多余端必须接地，不能悬空。',
          'TTL 与 CMOS 接口条件：电压兼容 V_OH(min) ≥ V_IH(min)、V_OL(max) ≤ V_IL(max)；电流匹配 I_OH(max) ≥ I_IH(total)、I_OL(max) ≥ I_IL(total)。',
          '电平转换：5 V CMOS 驱动 3.3 V CMOS 时电压兼容，负载门数受 I_OH/I_OL 限制（例中 n ≤ 4）；3.3 V CMOS 驱动 5 V CMOS 时 V_OH(min) = 2.4 V < V_IH(min) = 3.5 V，需外接上拉电阻 R_P，V_OH = V_DD − R_P(I_O + nI_IH)；不同低压系列间常用专用电平转换器。',
          '带负载与抗干扰：门电路可直接驱动 LED，限流电阻 R = (V_OH − V_F)/I_D 或 (V_CC − V_F − V_OL)/I_D；大电流机电负载需加驱动管；电源与地之间接去耦滤波电容，多余输入端按规则固定电平。',
        ],
        [
          'Positive/negative logic and equivalent symbols: positive logic uses high = 1, low = 0; a small circle marks an active-low terminal. Equivalent symbols let an AND gate be read as an active-low OR gate, matching active-high/active-low signals in a system.',
          'Unused inputs: keep the logic function unchanged and operation reliable. CMOS unused inputs must never float—tie them to a fixed high or low level (AND/NAND to V_DD, OR/NOR to ground). TTL AND/NAND inputs may be tied high or pulled to V_CC (floating acts as high but is not recommended); TTL OR/NOR unused inputs must be grounded, never left floating.',
          'TTL–CMOS interfacing conditions: voltage compatibility V_OH(min) ≥ V_IH(min) and V_OL(max) ≤ V_IL(max); current matching I_OH(max) ≥ I_IH(total) and I_OL(max) ≥ I_IL(total).',
          'Level shifting: 5 V CMOS driving 3.3 V CMOS is voltage-compatible but load count is limited by I_OH/I_OL (n ≤ 4 in the example). A 3.3 V CMOS driving 5 V CMOS fails V_OH(min) = 2.4 V < V_IH(min) = 3.5 V, so add a pull-up resistor R_P with V_OH = V_DD − R_P(I_O + nI_IH); dedicated level translators are used between low-voltage families.',
          'Loads and immunity: a gate can drive an LED directly with R = (V_OH − V_F)/I_D or (V_CC − V_F − V_OL)/I_D; large relay currents need a driver transistor. Add decoupling capacitors between supply and ground and fix unused inputs properly.',
        ],
        [
          '正論理・負論理と等価記号：正論理は高レベル = 1、低レベル = 0。低レベル有効の端子には小さな丸を付け、等価記号で AND を「低レベル有効の OR」と読み替えられ、システムの有効レベルに合わせられます。',
          '未使用入力の処理：論理機能を変えず安定動作させること。CMOS の未使用入力は絶対に浮かせず、高レベルか低レベルに固定します（AND/NAND は V_DD、OR/NOR は接地）。TTL の AND/NAND は高レベルまたは抵抗で V_CC へ（浮きは高レベル相当だが非推奨）、TTL の OR/NOR は必ず接地し浮かせません。',
          'TTL と CMOS のインタフェース条件：電圧整合 V_OH(min) ≥ V_IH(min)、V_OL(max) ≤ V_IL(max)、電流整合 I_OH(max) ≥ I_IH(total)、I_OL(max) ≥ I_IL(total)。',
          'レベル変換：5 V CMOS から 3.3 V CMOS は電圧整合するが負荷数は I_OH/I_OL で制限（例では n ≤ 4）。3.3 V CMOS から 5 V CMOS では V_OH(min) = 2.4 V < V_IH(min) = 3.5 V で不整合となり、プルアップ抵抗 R_P を外付けし V_OH = V_DD − R_P(I_O + nI_IH)。低電圧系列間は専用レベル変換器を使います。',
          '負荷駆動と耐ノイズ：ゲートで LED を直接駆動でき、直列抵抗 R = (V_OH − V_F)/I_D または (V_CC − V_F − V_OL)/I_D。大電流のリレーなどは駆動トランジスタが必要。電源-グラウンド間にデカップリングコンデンサを入れ、未使用入力は規則どおり固定します。',
        ],
        [
          '정논리·부논리와 등가 기호: 정논리는 높은 레벨=1, 낮은 레벨=0; 저레벨 유효 단자에는 작은 원을 붙입니다. 등가 기호로 AND를 ‘저레벨 유효 OR’로 읽어 시스템의 유효 레벨에 맞출 수 있습니다.',
          '미사용 입력 처리: 논리 기능을 바꾸지 않고 안정적으로 동작해야 합니다. CMOS 미사용 입력은 절대 띄우지 말고 고/저레벨에 고정합니다(AND/NAND는 V_DD, OR/NOR는 접지). TTL AND/NAND는 고레벨 또는 저항으로 V_CC에(뜨면 고레벨 상당이나 비권장), TTL OR/NOR는 반드시 접지하며 띄우지 않습니다.',
          'TTL-CMOS 인터페이스 조건: 전압 호환 V_OH(min) ≥ V_IH(min), V_OL(max) ≤ V_IL(max); 전류 정합 I_OH(max) ≥ I_IH(total), I_OL(max) ≥ I_IL(total).',
          '레벨 변환: 5 V CMOS가 3.3 V CMOS를 구동하면 전압은 호환되지만 부하 수는 I_OH/I_OL로 제한(예 n ≤ 4). 3.3 V CMOS가 5 V CMOS를 구동하면 V_OH(min)=2.4 V < V_IH(min)=3.5 V로 부적합하므로 풀업 저항 R_P를 달고 V_OH = V_DD − R_P(I_O + nI_IH). 저전압 계열 간에는 전용 레벨 변환기를 씁니다.',
          '부하 구동과 잡음 대책: 게이트로 LED를 직접 구동할 수 있으며 R = (V_OH − V_F)/I_D 또는 (V_CC − V_F − V_OL)/I_D; 큰 전류의 계전기 등에는 구동 트랜지스터가 필요합니다. 전원-접지 사이에 디커플링 커패시터를 넣고 미사용 입력을 규칙대로 고정합니다.',
        ],
      ),
    },
    {
      num: '3.9',
      title: loc('用 Verilog HDL 描述 CMOS 门电路', 'Describing CMOS gates in Verilog HDL', 'Verilog HDL による CMOS ゲートの記述', 'Verilog HDL로 CMOS 게이트 기술'),
      points: locList(
        [
          '开关级建模是最底层的描述：用 nmos、pmos 关键字定义 NMOS、PMOS 管，rnmos、rpmos 表示含导通电阻的模型；supply1、supply0 定义电源线和地线。',
          '器件端口顺序：nmos/pmos (漏极, 源极, 控制栅极)；例：pmos (L, Vdd, A)、nmos (L, W1, A)。',
          'CMOS 与非门：两个 PMOS 并联接在 Vdd 与输出 L 之间，两个 NMOS 串联接在 L 与 GND 之间，中间节点用 wire W1 连接。',
          'CMOS 反相器：pmos (Vo, Vdd, Vi) 与 nmos (Vo, GND, Vi)；传输门用关键字 cmos 定义，端口为 (输出, 输入, TN 控制, TP 控制)，与反相器组合可实现异或门和数据选择器。',
        ],
        [
          'Switch-level modeling is the lowest level: nmos and pmos define N- and P-channel transistors, rnmos/rpmos include on-resistance, and supply1/supply0 define power and ground rails.',
          'Device port order: nmos/pmos (drain, source, gate); e.g. pmos (L, Vdd, A) and nmos (L, W1, A).',
          'CMOS NAND: two PMOS in parallel between Vdd and output L, two NMOS in series between L and GND, with internal node wire W1.',
          'CMOS inverter: pmos (Vo, Vdd, Vi) and nmos (Vo, GND, Vi). A transmission gate uses the cmos primitive with ports (output, input, TN control, TP control); combining it with inverters realizes XOR gates and multiplexers.',
        ],
        [
          'スイッチレベル記述は最下位の記述です。nmos・pmos で N/P チャネル MOS を定義し、rnmos・rpmos はオン抵抗付きモデル、supply1・supply0 は電源線と接地線を定義します。',
          '素子の端子順：nmos/pmos（ドレイン、ソース、制御ゲート）。例：pmos (L, Vdd, A)、nmos (L, W1, A)。',
          'CMOS NAND：2つの PMOS を Vdd と出力 L の間に並列、2つの NMOS を L と GND の間に直列にし、中間ノードを wire W1 で結びます。',
          'CMOS インバータ：pmos (Vo, Vdd, Vi) と nmos (Vo, GND, Vi)。トランスミッションゲートは cmos キーワードで（出力、入力、TN 制御、TP 制御）の順に記述し、インバータと組み合わせて XOR や選択器を実現します。',
        ],
        [
          '스위치 레벨 모델링은 가장 낮은 수준의 기술입니다. nmos, pmos로 N/P채널 MOS를 정의하고 rnmos, rpmos는 온 저항을 포함한 모델, supply1, supply0은 전원선과 접지선을 정의합니다.',
          '소자 단자 순서: nmos/pmos(드레인, 소스, 제어 게이트); 예 pmos (L, Vdd, A), nmos (L, W1, A).',
          'CMOS NAND: 두 PMOS를 Vdd와 출력 L 사이에 병렬로, 두 NMOS를 L과 GND 사이에 직렬로 두고 중간 노드를 wire W1로 연결합니다.',
          'CMOS 인버터: pmos (Vo, Vdd, Vi)와 nmos (Vo, GND, Vi). 전송 게이트는 cmos 키워드로 (출력, 입력, TN 제어, TP 제어) 순서로 기술하며, 인버터와 조합해 XOR와 선택기를 구현합니다.',
        ],
      ),
    },
  ],
  figures: [
    {
      id: 'd3-inverter',
      title: loc('CMOS 反相器与电压传输特性', 'CMOS inverter and voltage transfer characteristic', 'CMOS インバータと電圧伝達特性', 'CMOS 인버터와 전압 전달 특성'),
      tag: 'curve',
      points: locList(
        [
          'T_P 源极接 +V_DD、T_N 源极接地，两管栅极相连为输入 v_I，漏极相连为输出 v_O；V_DD 必须大于 V_TN + |V_TP|。',
          'v_I = 0 V：v_GSN = 0 V、v_GSP = −5 V，T_N 截止、T_P 导通，v_O = 5 V；v_I = 5 V：v_GSN = 5 V、v_GSP = 0 V，T_N 导通、T_P 截止，v_O = 0 V。',
          '电压传输特性 v_O = f(v_I)：A–B 段 T_N 截止、T_P 在可变电阻区；B–D 段两管均饱和，曲线在 V_DD/2 附近几乎垂直陡降；D–F 段 T_N 在可变电阻区、T_P 截止。电流 i_D 在 v_I ≈ V_DD/2 处出现尖峰。',
        ],
        [
          'T_P source goes to +V_DD and T_N source to ground; gates tie together as input v_I, drains tie together as output v_O. V_DD must exceed V_TN + |V_TP|.',
          'v_I = 0 V: v_GSN = 0 V, v_GSP = −5 V → T_N off, T_P on, v_O = 5 V. v_I = 5 V: v_GSN = 5 V, v_GSP = 0 V → T_N on, T_P off, v_O = 0 V.',
          'VTC v_O = f(v_I): in A–B, T_N is off and T_P is ohmic; in B–D both saturate and the curve drops almost vertically near V_DD/2; in D–F T_N is ohmic and T_P is off. Current i_D peaks near v_I ≈ V_DD/2.',
        ],
        [
          'T_P のソースは +V_DD、T_N のソースは接地。ゲートを入力 v_I、ドレインを出力 v_O に共通接続します。V_DD は V_TN + |V_TP| より大きい必要があります。',
          'v_I = 0 V：v_GSN = 0 V、v_GSP = −5 V で T_N オフ・T_P オン、v_O = 5 V。v_I = 5 V：v_GSN = 5 V、v_GSP = 0 V で T_N オン・T_P オフ、v_O = 0 V。',
          '電圧伝達特性 v_O = f(v_I)：A–B は T_N オフ・T_P 可変抵抗、B–D は両管飽和で V_DD/2 付近でほぼ垂直に降下、D–F は T_N 可変抵抗・T_P オフ。電流 i_D は v_I ≈ V_DD/2 でピークになります。',
        ],
        [
          'T_P 소스는 +V_DD, T_N 소스는 접지; 게이트를 입력 v_I, 드레인을 출력 v_O로 연결합니다. V_DD는 V_TN + |V_TP|보다 커야 합니다.',
          'v_I=0 V: v_GSN=0 V, v_GSP=−5 V → T_N 차단, T_P 도통, v_O=5 V. v_I=5 V: v_GSN=5 V, v_GSP=0 V → T_N 도통, T_P 차단, v_O=0 V.',
          '전압 전달 특성 v_O=f(v_I): A–B는 T_N 차단·T_P 가변저항, B–D는 두 소자 포화로 V_DD/2 부근에서 거의 수직 하강, D–F는 T_N 가변저항·T_P 차단. 전류 i_D는 v_I≈V_DD/2에서 피크입니다.',
        ],
      ),
      formulas: [
        formula(String.raw`V_{DD}>V_{TN}+|V_{TP}|,\qquad V_{TH}\approx V_{DD}/2`, 'CMOS 反相器正常工作条件与阈值', 'CMOS inverter supply condition and threshold', 'CMOS インバータの動作条件としきい値', 'CMOS 인버터 동작 조건과 문턱값'),
      ],
    },
    {
      id: 'd3-nand-nor',
      title: loc('CMOS 与非门与或非门的晶体管级电路', 'CMOS NAND and NOR transistor-level circuits', 'CMOS NAND・NOR のトランジスタレベル回路', 'CMOS NAND·NOR 트랜지스터 회로'),
      tag: 'circuit',
      points: locList(
        [
          '与非门：T_P1、T_P2 并联作上拉，T_N1、T_N2 串联作下拉；任一输入为 0 时上拉导通、下拉断开，输出 1；仅当 A = B = 1 时下拉导通，输出 0，L = (AB)′。',
          '或非门：T_P1、T_P2 串联作上拉，T_N1、T_N2 并联作下拉；任一输入为 1 时下拉导通、上拉断开，输出 0；仅当 A = B = 0 时上拉导通，输出 1，L = (A+B)′。',
          '输入端增加时，串联管增多会使导通电阻增大、速度变慢；或非门含串联 PMOS，因此通常比与非门慢。',
        ],
        [
          'NAND: T_P1, T_P2 in parallel pull up; T_N1, T_N2 in series pull down. Any input 0 turns the pull-up on and the pull-down off, giving 1; only A = B = 1 turns the pull-down on, giving 0, L = (AB)′.',
          'NOR: T_P1, T_P2 in series pull up; T_N1, T_N2 in parallel pull down. Any input 1 turns the pull-down on and the pull-up off, giving 0; only A = B = 0 gives 1, L = (A+B)′.',
          'Adding inputs adds series transistors, raising on-resistance and slowing the gate; NOR has series PMOS and is usually slower than NAND.',
        ],
        [
          'NAND：T_P1・T_P2 を並列にプルアップ、T_N1・T_N2 を直列にプルダウン。どちらかの入力が 0 ならプルアップがオン・プルダウンがオフで出力 1、A = B = 1 のときだけプルダウンがオンで出力 0、L = (AB)′。',
          'NOR：T_P1・T_P2 を直列にプルアップ、T_N1・T_N2 を並列にプルダウン。どちらかの入力が 1 ならプルダウンがオン・プルアップがオフで出力 0、A = B = 0 のときだけ出力 1、L = (A+B)′。',
          '入力を増やすと直列素子が増えオン抵抗が上がり遅くなります。NOR は PMOS が直列なので一般に NAND より遅いです。',
        ],
        [
          'NAND: T_P1, T_P2 병렬 풀업; T_N1, T_N2 직렬 풀다운. 어느 입력이 0이면 풀업 도통·풀다운 차단으로 출력 1, A=B=1일 때만 풀다운이 도통해 출력 0, L=(AB)′.',
          'NOR: T_P1, T_P2 직렬 풀업; T_N1, T_N2 병렬 풀다운. 어느 입력이 1이면 풀다운 도통·풀업 차단으로 출력 0, A=B=0일 때만 출력 1, L=(A+B)′.',
          '입력이 늘면 직렬 소자가 늘어 온 저항이 커지고 느려집니다. NOR은 PMOS가 직렬이라 보통 NAND보다 느립니다.',
        ],
      ),
      formulas: [
        formula(String.raw`L_{\rm NAND}=(AB)',\qquad L_{\rm NOR}=(A+B)'`, 'CMOS 与非门与或非门逻辑', 'CMOS NAND and NOR logic', 'CMOS NAND と NOR の論理', 'CMOS NAND와 NOR 논리'),
      ],
    },
    {
      id: 'd3-od',
      title: loc('OD 门、外接上拉电阻与线与', 'Open-drain gates, pull-up resistor and wired-AND', 'OD ゲート・プルアップ抵抗・ワイヤード AND', 'OD 게이트, 풀업 저항, 와이어드 AND'),
      tag: 'circuit',
      points: locList(
        [
          'OD 门输出级只有下拉 MOS 管，漏极开路：工作时必须外接电源 V_DD 和上拉电阻 R_P，输出高电平由 R_P 拉高，与非逻辑不变。',
          '两个 OD 门输出直接并接，共用一个 R_P，实现“线与”：L = (AB)′·(CD)′ = (AB + CD)′，任一门输出低则 L 为低。',
          'R_P 下限由灌电流决定：输出低电平时所有灌电流流入导通的 OD 门，R_P 不能太小，否则 I_OL 超过 I_OL(max)；上限由高电平决定：输出高时 OD 门截止，R_P 上漏电流压降不能使 v_O 低于 V_IH(min)。',
          'R_P 小 → 负载电容充电时间常数小、开关快，但功耗大；R_P 大 → 功耗小，但上升沿慢。',
        ],
        [
          'The OD output stage has only a pull-down MOSFET with an open drain: an external supply V_DD and pull-up resistor R_P are required for a high level, with the NAND logic unchanged.',
          'Two OD outputs may be tied together to one R_P for wired-AND: L = (AB)′·(CD)′ = (AB + CD)′; any gate pulling low forces L low.',
          'The lower R_P limit comes from sink current: at low output all sink current enters the conducting OD gate, so R_P cannot be too small or I_OL exceeds I_OL(max). The upper limit comes from the high level: when the OD gate is off, the leakage drop across R_P must not pull v_O below V_IH(min).',
          'Small R_P gives a small load-capacitance time constant and fast switching but higher power; large R_P saves power but slows the rising edge.',
        ],
        [
          'OD ゲートの出力段はプルダウン MOS のみのオープンドレインで、高レベルを出すには外部電源 V_DD とプルアップ抵抗 R_P が必要です。NAND 論理は変わりません。',
          '2つの OD 出力を直接並列にして1つの R_P を共有すると「ワイヤード AND」になります：L = (AB)′·(CD)′ = (AB + CD)′。どちらかが低なら L は低です。',
          'R_P の下限は灌電流で決まります。低レベル出力では灌電流がすべて導通した OD ゲートに流れるため、R_P が小さすぎると I_OL が I_OL(max) を超えます。上限は高レベルで決まり、OD オフ時の R_P の漏れ電流による電圧降下で v_O が V_IH(min) を下回ってはいけません。',
          'R_P が小さいと負荷容量の充電時定数が小さく高速ですが消費電力大、大きいと省電力ですが立ち上がりが遅くなります。',
        ],
        [
          'OD 게이트 출력단은 풀다운 MOS만 있는 오픈 드레인으로, 높은 레벨을 얻으려면 외부 전원 V_DD와 풀업 저항 R_P가 필요하며 NAND 논리는 그대로입니다.',
          '두 OD 출력을 직접 묶어 하나의 R_P를 공유하면 ‘와이어드 AND’: L=(AB)′·(CD)′=(AB+CD)′; 어느 한 게이트가 낮으면 L은 낮습니다.',
          'R_P 하한은 싱크 전류가 결정합니다. 저레벨 출력 시 싱크 전류가 모두 도통한 OD 게이트로 들어가므로 R_P가 너무 작으면 I_OL이 I_OL(max)를 넘습니다. 상한은 고레벨이 결정하며, OD 차단 시 R_P의 누설 전류 강하로 v_O가 V_IH(min) 아래로 내려가면 안 됩니다.',
          'R_P가 작으면 부하 커패시턴스 충전 시상수가 작아 고속이지만 전력이 크고, 크면 전력은 작지만 상승 에지가 느립니다.',
        ],
      ),
      formulas: [
        formula(String.raw`R_{P(\min)}=\frac{V_{DD}-V_{OL(\max)}}{I_{OL(\max)}-I_{IL(\rm total)}}`, '上拉电阻下限（低电平灌电流约束）', 'Minimum pull-up (low-level sink limit)', 'プルアップ抵抗の下限（低レベル灌電流制約）', '풀업 저항 하한(저레벨 싱크 전류 제약)'),
        formula(String.raw`R_{P(\max)}=\frac{V_{DD}-V_{IH(\min)}}{I_{OH(\rm total)}+I_{IH(\rm total)}}`, '上拉电阻上限（高电平不低于 V_IH(min)）', 'Maximum pull-up (keep v_O ≥ V_IH(min))', 'プルアップ抵抗の上限（v_O ≥ V_IH(min)）', '풀업 저항 상한(v_O ≥ V_IH(min) 유지)'),
        formula(String.raw`L=\overline{AB}\cdot\overline{CD}=\overline{AB+CD}`, 'OD 门线与', 'OD wired-AND', 'OD ワイヤード AND', 'OD 와이어드 AND'),
      ],
    },
    {
      id: 'd3-tsg',
      title: loc('三态输出门与 CMOS 传输门', 'Tri-state output gate and CMOS transmission gate', 'スリーステート出力ゲートと CMOS トランスミッションゲート', '3상태 출력 게이트와 CMOS 전송 게이트'),
      tag: 'circuit',
      points: locList(
        [
          '三态门：使能 EN = 1 时同相传输 L = A，EN = 0 时输出高阻 Z，相当于与总线断开；多个三态门可挂同一数据总线。',
          '总线分时传输：任何时刻只能有一个门的 EN 有效，其余门输出高阻；若两个门同时使能且输出相反，会形成低阻通路、产生大电流。',
          'CMOS 传输门：T_N 与 T_P 并联，T_N 栅极接 C、T_P 栅极接 C′；C = 1、C′ = 0 时两管均导通，信号可双向传输 v_O = v_I；C = 0 时两管截止。',
          '传输门导通范围：v_I 为 0～3 V 时 T_N 导通（v_GSN = 5 V − v_I > 2 V），2～5 V 时 T_P 导通（v_GSP < −2 V），2～3 V 两管同时导通；因此 0～5 V 全范围无阈值损失，常用作模拟开关、数据选择器、异或门。',
        ],
        [
          'Tri-state gate: EN = 1 passes L = A; EN = 0 gives high impedance Z, effectively disconnected from the bus. Several tri-state gates may share one data bus.',
          'Time-shared bus: at most one gate may have EN active at any moment; if two gates drive opposite levels, a low-resistance path and large current result.',
          'CMOS transmission gate: T_N and T_P in parallel, T_N gate driven by C and T_P gate by C′. With C = 1, C′ = 0 both conduct and signal passes both ways, v_O = v_I; with C = 0 both are off.',
          'Conduction range: for v_I = 0–3 V, T_N conducts (v_GSN = 5 V − v_I > 2 V); for 2–5 V, T_P conducts (v_GSP < −2 V); for 2–3 V both conduct. Hence 0–5 V passes without threshold loss, useful for analog switches, multiplexers and XOR gates.',
        ],
        [
          'スリーステートゲート：EN = 1 で同相に L = A を伝送、EN = 0 で高インピーダンス Z となりバスから切り離されます。複数の三態ゲートを同じデータバスに接続できます。',
          'バスの時分割伝送：同時に EN が有効なゲートは1つだけ。2つが同時に有効で逆レベルを駆動すると低抵抗経路ができ大電流が流れます。',
          'CMOS トランスミッションゲート：T_N と T_P を並列にし、T_N ゲートに C、T_P ゲートに C′ を加えます。C = 1、C′ = 0 で両管オンとなり双方向に v_O = v_I を伝送、C = 0 で両管オフです。',
          '導通範囲：v_I = 0～3 V では T_N が導通（v_GSN = 5 V − v_I > 2 V）、2～5 V では T_P が導通（v_GSP < −2 V）、2～3 V では両管が導通。よって 0～5 V 全域をしきい値損失なく伝送でき、アナログスイッチ・選択器・XOR に使います。',
        ],
        [
          '3상태 게이트: EN=1이면 L=A를 그대로 전달, EN=0이면 고임피던스 Z로 버스와 분리됩니다. 여러 3상태 게이트를 같은 데이터 버스에 연결할 수 있습니다.',
          '버스 시분할 전송: 어느 순간에도 EN이 유효한 게이트는 하나만 허용; 두 게이트가 동시에 반대 레벨을 구동하면 저저항 경로가 생겨 큰 전류가 흐릅니다.',
          'CMOS 전송 게이트: T_N과 T_P를 병렬로, T_N 게이트에 C, T_P 게이트에 C′를 인가. C=1, C′=0이면 둘 다 도통해 양방향 v_O=v_I 전달; C=0이면 둘 다 차단.',
          '도통 범위: v_I=0~3 V에서 T_N 도통(v_GSN=5 V−v_I>2 V), 2~5 V에서 T_P 도통(v_GSP<−2 V), 2~3 V에서 둘 다 도통. 따라서 0~5 V 전 범위를 문턱 손실 없이 전달해 아날로그 스위치·멀티플렉서·XOR에 쓰입니다.',
        ],
      ),
    },
    {
      id: 'd3-ttl',
      title: loc('TTL 反相器内部电路与图腾柱输出', 'TTL inverter circuit and totem-pole output', 'TTL インバータの内部回路とトーテムポール出力', 'TTL 인버터 내부 회로와 토템폴 출력'),
      tag: 'circuit',
      points: locList(
        [
          '电路组成：输入级 T1 与 R_b1 = 4 kΩ；中间级 T2、R_c2 = 1.6 kΩ、R_e2 = 1 kΩ；输出级 T4、D、R_c4 = 130 Ω 与 T3 组成推拉式（图腾柱）输出。V_CC = 5 V。',
          '输入低电平 v_I = 0.2 V：T1 深度饱和，V_B1 = 0.9 V，T2、T3 截止；T4、D 导通，v_O = V_CC − V_BE4 − V_D = 5 − 0.7 − 0.7 = 3.6 V（高电平）。',
          '输入高电平 v_I = 3.6 V：T1 处于倒置放大状态，T2、T3 饱和导通，T4、D 截止，v_O = V_CES3 = 0.2 V（低电平）；故 L = A′。',
          '图腾柱输出级在高低电平下分别由 T4 和 T3 提供低阻通路，提高开关速度和带负载能力；改进型 TTL 用肖特基势垒二极管钳位防止深度饱和。',
        ],
        [
          'Circuit: input stage T1 with R_b1 = 4 kΩ; middle stage T2, R_c2 = 1.6 kΩ, R_e2 = 1 kΩ; output stage T4, D, R_c4 = 130 Ω and T3 forming a totem-pole output. V_CC = 5 V.',
          'Low input v_I = 0.2 V: T1 is deeply saturated with V_B1 = 0.9 V, so T2 and T3 are off; T4 and D conduct, giving v_O = V_CC − V_BE4 − V_D = 5 − 0.7 − 0.7 = 3.6 V (high).',
          'High input v_I = 3.6 V: T1 works in inverse mode, T2 and T3 saturate, T4 and D are off, so v_O = V_CES3 = 0.2 V (low); hence L = A′.',
          'The totem-pole stage gives a low-resistance path through T4 or T3 at high/low output, improving speed and drive; improved TTL clamps with Schottky diodes to avoid deep saturation.',
        ],
        [
          '構成：入力段 T1 と R_b1 = 4 kΩ、中間段 T2・R_c2 = 1.6 kΩ・R_e2 = 1 kΩ、出力段 T4・D・R_c4 = 130 Ω と T3 によるトーテムポール出力。V_CC = 5 V。',
          '入力低レベル v_I = 0.2 V：T1 は深い飽和で V_B1 = 0.9 V、T2・T3 はオフ。T4・D が導通し v_O = V_CC − V_BE4 − V_D = 5 − 0.7 − 0.7 = 3.6 V（高レベル）。',
          '入力高レベル v_I = 3.6 V：T1 は逆方向動作、T2・T3 は飽和導通、T4・D はオフで v_O = V_CES3 = 0.2 V（低レベル）。よって L = A′。',
          'トーテムポール出力段は高・低レベルでそれぞれ T4・T3 が低抵抗経路を作り、速度と駆動力を高めます。改良型 TTL はショットキーダイオードでクランプし深い飽和を防ぎます。',
        ],
        [
          '구성: 입력단 T1과 R_b1=4 kΩ, 중간단 T2·R_c2=1.6 kΩ·R_e2=1 kΩ, 출력단 T4·D·R_c4=130 Ω와 T3의 토템폴 출력. V_CC=5 V.',
          '입력 저레벨 v_I=0.2 V: T1 깊은 포화, V_B1=0.9 V로 T2, T3 차단; T4, D 도통, v_O=V_CC−V_BE4−V_D=5−0.7−0.7=3.6 V(고레벨).',
          '입력 고레벨 v_I=3.6 V: T1 역방향 동작, T2, T3 포화 도통, T4, D 차단, v_O=V_CES3=0.2 V(저레벨); 따라서 L=A′.',
          '토템폴 출력단은 고/저레벨에서 T4와 T3가 각각 저저항 경로를 제공해 속도와 구동력을 높입니다. 개량형 TTL은 쇼트키 다이오드로 클램프해 깊은 포화를 막습니다.',
        ],
      ),
      formulas: [
        formula(String.raw`v_{O(\rm high)}=V_{CC}-V_{BE4}-V_D=5-0.7-0.7=3.6\,\mathrm{V}`, '输入低电平时输出高电平', 'Output high for low input', '入力低レベルのときの高出力', '입력 저레벨일 때 출력 고레벨'),
        formula(String.raw`v_{O(\rm low)}=V_{CES3}=0.2\,\mathrm{V},\qquad L=A'`, '输入高电平时输出低电平', 'Output low for high input', '入力高レベルのときの低出力', '입력 고레벨일 때 출력 저레벨'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`V_{DD}>V_{TN}+|V_{TP}|,\qquad V_{TH}\approx\frac{V_{DD}}{2}`, 'CMOS 门电源条件与翻转阈值', 'CMOS supply condition and switching threshold', 'CMOS ゲートの電源条件と反転しきい値', 'CMOS 게이트 전원 조건과 전환 문턱값'),
    formula(String.raw`V_{NH}=V_{OH(\min)}-V_{IH(\min)},\qquad V_{NL}=V_{IL(\max)}-V_{OL(\max)}`, '高/低电平噪声容限', 'High/low noise margins', '高/低レベルノイズマージン', '고/저레벨 잡음 여유'),
    formula(String.raw`L=\overline{AB}\cdot\overline{CD}=\overline{AB+CD}`, 'OD 门线与', 'OD wired-AND', 'OD ワイヤード AND', 'OD 와이어드 AND'),
    formula(String.raw`R_{P(\min)}=\frac{V_{DD}-V_{OL(\max)}}{I_{OL(\max)}-I_{IL(\rm total)}},\qquad R_{P(\max)}=\frac{V_{DD}-V_{IH(\min)}}{I_{OH(\rm total)}+I_{IH(\rm total)}}`, 'OD 门上拉电阻范围', 'OD pull-up resistor range', 'OD ゲートのプルアップ抵抗範囲', 'OD 게이트 풀업 저항 범위'),
    formula(String.raw`V_{OH(\min)}\ge V_{IH(\min)},\quad V_{OL(\max)}\le V_{IL(\max)},\quad I_{OH(\max)}\ge I_{IH(\rm total)},\quad I_{OL(\max)}\ge I_{IL(\rm total)}`, 'TTL/CMOS 接口的电压与电流条件', 'TTL/CMOS interface voltage and current conditions', 'TTL/CMOS インタフェースの電圧・電流条件', 'TTL/CMOS 인터페이스 전압·전류 조건'),
    formula(String.raw`V_{OH}=V_{DD}-R_P(I_O+nI_{IH})`, 'TTL 或 3.3 V CMOS 驱动 5 V CMOS 时的外接上拉', 'External pull-up when driving 5 V CMOS from TTL or 3.3 V CMOS', 'TTL や 3.3 V CMOS で 5 V CMOS を駆動するときのプルアップ', 'TTL 또는 3.3 V CMOS가 5 V CMOS를 구동할 때 외부 풀업'),
  ],
  examples: [
    {
      title: loc('CMOS 反相器的开关状态', 'Switching states of a CMOS inverter', 'CMOS インバータのスイッチ状態', 'CMOS 인버터의 스위치 상태'),
      problem: loc(
        'CMOS 反相器 V_DD = 5 V、V_TN = 2 V、V_TP = −2 V。求 v_I = 0 V 与 v_I = 5 V 时各管的栅源电压、导通状态和输出电压。',
        'A CMOS inverter has V_DD = 5 V, V_TN = 2 V, V_TP = −2 V. Find v_GSN, v_GSP, the transistor states and v_O for v_I = 0 V and v_I = 5 V.',
        'CMOS インバータで V_DD = 5 V、V_TN = 2 V、V_TP = −2 V のとき、v_I = 0 V と v_I = 5 V における各管のゲート・ソース間電圧、状態、出力電圧を求めよ。',
        'CMOS 인버터에서 V_DD=5 V, V_TN=2 V, V_TP=−2 V일 때 v_I=0 V와 v_I=5 V에서 각 소자의 게이트-소스 전압, 상태, 출력 전압을 구하라.',
      ),
      steps: [
        {
          text: loc('先检查电源条件：V_DD = 5 V > V_TN + |V_TP| = 4 V，两管可以正常互补工作。', 'Check the supply condition first: V_DD = 5 V > V_TN + |V_TP| = 4 V, so the pair works complementarily.', 'まず電源条件を確認：V_DD = 5 V > V_TN + |V_TP| = 4 V で相補動作できます。', '먼저 전원 조건을 확인: V_DD=5 V > V_TN+|V_TP|=4 V이므로 상보 동작이 가능합니다.'),
          tex: String.raw`V_{DD}=5\,\mathrm{V}>2+2=4\,\mathrm{V}`,
        },
        {
          text: loc('v_I = 0 V：v_GSN = 0 V < V_TN，T_N 截止；v_GSP = 0 − 5 = −5 V，|v_GSP| > |V_TP|，T_P 导通，v_O 被拉到 V_DD。', 'v_I = 0 V: v_GSN = 0 V < V_TN so T_N is off; v_GSP = 0 − 5 = −5 V with |v_GSP| > |V_TP|, so T_P conducts and pulls v_O to V_DD.', 'v_I = 0 V：v_GSN = 0 V < V_TN で T_N オフ、v_GSP = 0 − 5 = −5 V で |v_GSP| > |V_TP|、T_P オンとなり v_O は V_DD に引き上げられます。', 'v_I=0 V: v_GSN=0 V < V_TN이라 T_N 차단; v_GSP=0−5=−5 V로 |v_GSP|>|V_TP|, T_P 도통해 v_O를 V_DD로 끌어올립니다.'),
          tex: String.raw`v_I=0\,\mathrm{V}\ \Rightarrow\ v_{GSN}=0\,\mathrm{V},\ v_{GSP}=-5\,\mathrm{V}\ \Rightarrow\ v_O=5\,\mathrm{V}`,
        },
        {
          text: loc('v_I = 5 V：v_GSN = 5 V > V_TN，T_N 导通；v_GSP = 0 V，T_P 截止，v_O 被拉到地。', 'v_I = 5 V: v_GSN = 5 V > V_TN so T_N conducts; v_GSP = 0 V so T_P is off, and v_O is pulled to ground.', 'v_I = 5 V：v_GSN = 5 V > V_TN で T_N オン、v_GSP = 0 V で T_P オフ、v_O は接地に引き下げられます。', 'v_I=5 V: v_GSN=5 V > V_TN이라 T_N 도통; v_GSP=0 V로 T_P 차단되어 v_O가 접지로 내려갑니다.'),
          tex: String.raw`v_I=5\,\mathrm{V}\ \Rightarrow\ v_{GSN}=5\,\mathrm{V},\ v_{GSP}=0\,\mathrm{V}\ \Rightarrow\ v_O=0\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`v_I=0\,\mathrm{V}: T_N\ \text{截止}, T_P\ \text{导通}, v_O=5\,\mathrm{V};\qquad v_I=5\,\mathrm{V}: T_N\ \text{导通}, T_P\ \text{截止}, v_O=0\,\mathrm{V}`,
    },
    {
      title: loc('OD 门上拉电阻的取值范围', 'Pull-up resistor range for OD gates', 'OD ゲートのプルアップ抵抗の範囲', 'OD 게이트 풀업 저항 범위'),
      problem: loc(
        'OD 门 V_DD = 5 V，I_OL(max) = 8 mA，V_OL(max) = 0.4 V，负载为 n = 8 个 CMOS 输入，每个 I_IH = 20 μA、I_IL 忽略，要求 V_OH ≥ 2.4 V、V_IH(min) = 2.4 V；求 R_P 的范围。',
        'An OD gate has V_DD = 5 V, I_OL(max) = 8 mA, V_OL(max) = 0.4 V, driving n = 8 CMOS inputs with I_IH = 20 μA each (I_IL negligible), and must keep V_OH ≥ 2.4 V with V_IH(min) = 2.4 V. Find the range of R_P.',
        'OD ゲートで V_DD = 5 V、I_OL(max) = 8 mA、V_OL(max) = 0.4 V、負荷は n = 8 個の CMOS 入力（各 I_IH = 20 μA、I_IL は無視）、V_OH ≥ 2.4 V、V_IH(min) = 2.4 V とする。R_P の範囲を求めよ。',
        'OD 게이트에서 V_DD=5 V, I_OL(max)=8 mA, V_OL(max)=0.4 V이고 부하가 n=8개 CMOS 입력(각 I_IH=20 μA, I_IL 무시), V_OH≥2.4 V, V_IH(min)=2.4 V일 때 R_P 범위를 구하라.',
      ),
      steps: [
        {
          text: loc('低电平约束：输出低时灌电流全部流入导通的 OD 门，R_P 不能太小。', 'Low-level limit: at low output all sink current enters the conducting OD gate, so R_P cannot be too small.', '低レベル制約：出力低では灌電流がすべて導通した OD ゲートに流れるため、R_P を小さくしすぎられません。', '저레벨 제약: 출력이 낮을 때 싱크 전류가 모두 도통한 OD 게이트로 들어가므로 R_P를 너무 작게 할 수 없습니다.'),
          tex: String.raw`R_{P(\min)}=\frac{V_{DD}-V_{OL(\max)}}{I_{OL(\max)}}=\frac{5-0.4}{8\,\mathrm{mA}}=575\,\Omega`,
        },
        {
          text: loc('高电平约束：输出高时 OD 门截止，R_P 上的压降由负载输入漏电流产生。', 'High-level limit: with the OD gate off, the drop across R_P is set by the load input leakage currents.', '高レベル制約：出力高では OD ゲートがオフで、R_P の電圧降下は負荷入力の漏れ電流で決まります。', '고레벨 제약: 출력이 높을 때 OD 게이트는 차단되고, R_P의 전압 강하는 부하 입력 누설 전류가 결정합니다.'),
          tex: String.raw`R_{P(\max)}=\frac{V_{DD}-V_{IH(\min)}}{nI_{IH}}=\frac{5-2.4}{8\times20\,\mu\mathrm{A}}=16.25\,\mathrm{k\Omega}`,
        },
        {
          text: loc('取满足 575 Ω ≤ R_P ≤ 16.25 kΩ 的标称值；若考虑速度与功耗，工程上常取 1～10 kΩ。', 'Pick a standard value inside 575 Ω ≤ R_P ≤ 16.25 kΩ; to balance speed and power, 1–10 kΩ is common in practice.', '575 Ω ≤ R_P ≤ 16.25 kΩ を満たす標準値を選びます。速度と消費電力のバランスから実用上は 1～10 kΩ がよく使われます。', '575 Ω ≤ R_P ≤ 16.25 kΩ 안의 표준값을 고릅니다. 속도와 전력의 균형을 위해 실제로는 1~10 kΩ을 많이 씁니다.'),
          tex: String.raw`575\,\Omega\le R_P\le16.25\,\mathrm{k\Omega}`,
        },
      ],
      answerTex: String.raw`R_{P(\min)}=575\,\Omega,\quad R_{P(\max)}=16.25\,\mathrm{k\Omega}\quad(\text{工程常取 }1\sim10\,\mathrm{k\Omega})`,
    },
    {
      title: loc('TTL 反相器的两个状态', 'Two states of the TTL inverter', 'TTL インバータの2つの状態', 'TTL 인버터의 두 상태'),
      problem: loc(
        'TTL 反相器 V_CC = 5 V，导通时 V_BE = 0.7 V、V_D = 0.7 V、V_CES = 0.2 V。分别求 v_I = 0.2 V 和 v_I = 3.6 V 时各管状态与输出电压。',
        'A TTL inverter has V_CC = 5 V, with V_BE = 0.7 V, V_D = 0.7 V and V_CES = 0.2 V when conducting. Find the transistor states and output voltage for v_I = 0.2 V and v_I = 3.6 V.',
        'TTL インバータ V_CC = 5 V、導通時 V_BE = 0.7 V、V_D = 0.7 V、V_CES = 0.2 V。v_I = 0.2 V と v_I = 3.6 V のときの各管の状態と出力電圧を求めよ。',
        'TTL 인버터 V_CC=5 V, 도통 시 V_BE=0.7 V, V_D=0.7 V, V_CES=0.2 V. v_I=0.2 V와 v_I=3.6 V일 때 각 소자의 상태와 출력 전압을 구하라.',
      ),
      steps: [
        {
          text: loc('v_I = 0.2 V：T1 深度饱和，V_B1 = 0.9 V；T2、T3 发射结无法导通而截止，T4、D 导通。', 'v_I = 0.2 V: T1 is deeply saturated with V_B1 = 0.9 V; T2 and T3 cannot turn on and stay off, while T4 and D conduct.', 'v_I = 0.2 V：T1 は深い飽和で V_B1 = 0.9 V。T2・T3 はオンできずオフ、T4・D は導通します。', 'v_I=0.2 V: T1 깊은 포화, V_B1=0.9 V; T2, T3는 도통하지 못해 차단, T4, D는 도통합니다.'),
          tex: String.raw`v_O=V_{CC}-V_{BE4}-V_D=5-0.7-0.7=3.6\,\mathrm{V}`,
        },
        {
          text: loc('v_I = 3.6 V：T1 倒置工作，T2、T3 饱和导通；T4 基极被钳在低电位，T4、D 截止，输出由 T3 拉到饱和压降。', 'v_I = 3.6 V: T1 works inversely, T2 and T3 saturate; T4 base is held low so T4 and D are off, and T3 pulls the output to its saturation drop.', 'v_I = 3.6 V：T1 は逆方向動作、T2・T3 は飽和導通。T4 のベースは低電位に固定され T4・D はオフ、出力は T3 の飽和電圧になります。', 'v_I=3.6 V: T1 역방향 동작, T2, T3 포화 도통; T4 베이스가 낮게 고정되어 T4, D 차단, 출력은 T3의 포화 전압이 됩니다.'),
          tex: String.raw`v_O=V_{CES3}=0.2\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`v_I=0.2\,\mathrm{V}\Rightarrow v_O=3.6\,\mathrm{V};\qquad v_I=3.6\,\mathrm{V}\Rightarrow v_O=0.2\,\mathrm{V};\qquad L=A'`,
    },
  ],
  code: [
    {
      title: loc('CMOS 与非门的开关级模型', 'Switch-level model of a CMOS NAND gate', 'CMOS NAND のスイッチレベルモデル', 'CMOS NAND의 스위치 레벨 모델'),
      note: loc(
        'pmos/nmos 端口顺序为（漏极, 源极, 控制栅极）；两个 PMOS 并联、两个 NMOS 串联，中间节点为 wire W1。',
        'pmos/nmos port order is (drain, source, gate); two PMOS in parallel, two NMOS in series, joined at wire W1.',
        'pmos/nmos の端子順は（ドレイン、ソース、制御ゲート）。2つの PMOS を並列、2つの NMOS を直列にし、中間ノードを wire W1 とします。',
        'pmos/nmos 단자 순서는 (드레인, 소스, 제어 게이트); PMOS 두 개는 병렬, NMOS 두 개는 직렬이며 중간 노드를 wire W1로 둡니다.',
      ),
      code: `module NAND2 (L, A, B);
  input  A, B;          // 输入端口声明
  output L;             // 输出端口声明
  supply1 Vdd;          // 电源线
  supply0 GND;          // 地线
  wire W1;              // 两个 NMOS 之间的连接点

  pmos (L, Vdd, A);     // PMOS 源极接 Vdd，两管并联
  pmos (L, Vdd, B);
  nmos (L, W1, A);      // NMOS 两管串联
  nmos (W1, GND, B);    // 源极接地
endmodule`,
    },
    {
      title: loc('CMOS 反相器的开关级模型', 'Switch-level model of a CMOS inverter', 'CMOS インバータのスイッチレベルモデル', 'CMOS 인버터의 스위치 레벨 모델'),
      note: loc(
        '端口顺序（漏极, 源极, 栅极）：pmos 源极接 Vdd，nmos 源极接 GND，两管栅极共接 Vi、漏极共接 Vo。',
        'Port order (drain, source, gate): pmos source to Vdd, nmos source to GND; gates tie at Vi and drains at Vo.',
        '端子順（ドレイン、ソース、ゲート）：pmos のソースを Vdd、nmos のソースを GND に接続し、ゲートを Vi、ドレインを Vo に共通接続します。',
        '단자 순서 (드레인, 소스, 게이트): pmos 소스는 Vdd, nmos 소스는 GND; 게이트는 Vi, 드레인은 Vo로 연결합니다.',
      ),
      code: `// CMOS 反相器
module inverter (Vo, Vi);
  input  Vi;            // 输入端口声明
  output Vo;            // 输出端口声明
  supply1 Vdd;
  supply0 GND;

  pmos (Vo, Vdd, Vi);   // 上拉管
  nmos (Vo, GND, Vi);   // 下拉管
endmodule`,
    },
    {
      title: loc('用传输门与反相器实现异或门（开关级）', 'XOR gate from transmission gates and inverters (switch level)', 'トランスミッションゲートとインバータによる XOR ゲート（スイッチレベル）', '전송 게이트와 인버터로 XOR 게이트 구현(스위치 레벨)'),
      note: loc(
        'cmos (输出, 输入, TN 控制, TP 控制)。B = 0 时下面传输门导通，L = A；B = 1 时上面传输门导通，L = A′。',
        'cmos (output, input, TN control, TP control). With B = 0 the lower switch conducts, L = A; with B = 1 the upper switch conducts, L = A′.',
        'cmos（出力、入力、TN 制御、TP 制御）。B = 0 では下側のスイッチが導通し L = A、B = 1 では上側が導通し L = A′ です。',
        'cmos(출력, 입력, TN 제어, TP 제어). B=0이면 아래 스위치가 도통해 L=A, B=1이면 위 스위치가 도통해 L=A′입니다.',
      ),
      code: `module mymux2to1 (A, B, L);
  input  A, B;
  output L;
  wire Anot, Bnot;

  inverter V1 (Anot, A);
  inverter V2 (Bnot, B);
  cmos (L, Anot, B, Bnot);   // B=1 时导通：L = A'
  cmos (L, A, Bnot, B);      // B=0 时导通：L = A
endmodule
// 其中 inverter 模块见上一条`,
    },
    {
      title: loc('基本门级元件的门级描述', 'Basic gate primitive instantiation', '基本ゲート素子のインスタンス記述', '기본 게이트 소자 인스턴스 기술'),
      note: loc(
        '多输入门输出在前、输入在后；三态门 bufif1 (输出, 数据, 控制) 在控制为 1 时传输，为 0 时输出高阻 z。',
        'Multi-input gates list output first, then inputs; bufif1 (output, data, control) passes data when control is 1 and outputs z when it is 0.',
        '多入力ゲートは出力が先、入力が後。三態 bufif1（出力、データ、制御）は制御 1 で伝送、0 で高インピーダンス z を出力します。',
        '다입력 게이트는 출력이 먼저, 입력이 나중; bufif1(출력, 데이터, 제어)은 제어가 1이면 전달, 0이면 고임피던스 z를 출력합니다.',
      ),
      code: `module gates_demo (A, B, EN, Y1, Y2, Y3, BUS);
  input  A, B, EN;
  output Y1, Y2, Y3, BUS;

  nand (Y1, A, B);          // Y1 = (A·B)'
  nor  (Y2, A, B);          // Y2 = (A + B)'
  xor  (Y3, A, B);          // Y3 = A ⊕ B
  bufif1 (BUS, Y3, EN);     // EN=1: BUS = Y3; EN=0: BUS = z
endmodule`,
    },
  ],
};

export default lecture;
