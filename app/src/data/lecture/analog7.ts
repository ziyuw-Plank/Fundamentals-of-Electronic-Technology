import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-7',
  focus: loc(
    '用电流源提供稳定偏置与高动态电阻，用差分放大电路抑制零点漂移，并认识集成运放的内部组成与主要实际参数。',
    'Use current sources for stable bias and high dynamic resistance, use differential amplifiers to suppress zero drift, and understand op-amp internal blocks and practical parameters.',
    '電流源で安定バイアスと高い動的抵抗を得て、差動増幅回路で零点ドリフトを抑え、演算増幅器の内部構成と実際の主要パラメータを学びます。',
    '전류원으로 안정 바이어스와 높은 동적 저항을 얻고 차동 증폭 회로로 영점 드리프트를 억제하며 연산증폭기의 내부 구성과 실제 파라미터를 이해합니다.',
  ),
  outline: [
    {
      num: '7.1',
      title: loc('模拟集成电路中的直流偏置技术', 'DC biasing in analog ICs', 'アナログ IC の直流バイアス技術', '아날로그 IC의 직류 바이어스 기술'),
      points: locList(
        ['BJT 镜像电流源：T_1、T_2 参数全同，I_C2 = I_C1 ≈ I_REF = (V_CC − V_BE)/R，动态电阻 r_o = r_ce。', '微电流源：在 T_2 发射极串入 R_e2，I_O = ΔV_BE/R_e2，很小的 ΔV_BE 得到很小的输出电流。', '高输出阻抗电流源：增加 T_3 与面积比 A_3/A_1，r_o 远高于微电流源；组合电流源由多支路镜像与微电流源组成。', 'MOSFET 镜像电流源：I_O = I_REF = (V_DD + V_SS − V_GS)/R，按宽长比复制电流，r_o = r_ds2 = 1/(λI_O)。'],
        ['BJT mirror: identical T_1, T_2 give I_C2 = I_C1 ≈ I_REF = (V_CC − V_BE)/R, with r_o = r_ce.', 'Micro-current source: R_e2 in T_2 emitter gives I_O = ΔV_BE/R_e2; a tiny ΔV_BE yields a tiny output current.', 'High-ro source: adding T_3 and area ratio A_3/A_1 raises r_o far above the micro-current source; composite sources combine mirror and micro-current branches.', 'MOS mirror: I_O = I_REF = (V_DD + V_SS − V_GS)/R, scaled by W/L, with r_o = r_ds2 = 1/(λI_O).'],
        ['BJT ミラー：T_1・T_2 が同一なら I_C2 = I_C1 ≈ I_REF = (V_CC − V_BE)/R、r_o = r_ce。', '微電流源：T_2 エミッタに R_e2 を入れると I_O = ΔV_BE/R_e2。小さな ΔV_BE で小さな電流が得られます。', '高出力抵抗電流源：T_3 と面積比 A_3/A_1 を加えると r_o は微電流源よりはるかに高くなります。', 'MOS ミラー：I_O = I_REF = (V_DD + V_SS − V_GS)/R、W/L 比で電流を複製し、r_o = r_ds2 = 1/(λI_O)。'],
        ['BJT 미러: T_1, T_2가 동일하면 I_C2 = I_C1 ≈ I_REF = (V_CC − V_BE)/R, r_o = r_ce.', '미세전류원: T_2 이미터에 R_e2를 넣으면 I_O = ΔV_BE/R_e2. 작은 ΔV_BE로 작은 출력 전류를 얻습니다.', '고출력임피던스 전류원: T_3와 면적비 A_3/A_1을 더하면 r_o가 미세전류원보다 훨씬 높습니다.', 'MOS 미러: I_O = I_REF = (V_DD + V_SS − V_GS)/R, W/L 비로 전류를 복제하며 r_o = r_ds2 = 1/(λI_O).'],
      ),
    },
    {
      num: '7.2',
      title: loc('差分式放大电路', 'Differential amplifiers', '差動増幅回路', '차동 증폭 회로'),
      points: locList(
        ['差模信号 v_id = v_i1 − v_i2，共模信号 v_ic = (v_i1 + v_i2)/2；v_i1 = v_ic + v_id/2，v_i2 = v_ic − v_id/2。', 'BJT 差分对：T_1、T_2 对称，发射极共用尾电流源 I_O，双电源 +V_CC、−V_EE；静态 I_C1 = I_C2 = I_O/2。', '差模时公共发射极交流接地（v_e = 0），可用半边电路；共模时尾电流源内阻 r_o 保留，每管源极等效 2r_o。', '四种输入输出方式：双入双出、双入单出、单入双出、单入单出；总输出 v_O = A_vd v_id + A_vc v_ic，K_CMR = |A_vd/A_vc|。'],
        ['Differential mode v_id = v_i1 − v_i2, common mode v_ic = (v_i1 + v_i2)/2; v_i1 = v_ic + v_id/2, v_i2 = v_ic − v_id/2.', 'BJT pair: symmetric T_1, T_2 share tail current I_O between +V_CC and −V_EE; quiescent I_C1 = I_C2 = I_O/2.', 'For differential signals the common emitter is AC ground (v_e = 0), enabling a half-circuit; for common-mode signals r_o remains and each source sees 2r_o.', 'Four input/output modes (double/single input, double/single output); v_O = A_vd v_id + A_vc v_ic and K_CMR = |A_vd/A_vc|.'],
        ['差動信号 v_id = v_i1 − v_i2、同相信号 v_ic = (v_i1 + v_i2)/2。v_i1 = v_ic + v_id/2、v_i2 = v_ic − v_id/2。', 'BJT 差動対：対称な T_1・T_2 がテール電流源 I_O を共有し、+V_CC と −V_EE の 2 電源。静時 I_C1 = I_C2 = I_O/2。', '差動時は共通エミッタが交流接地（v_e = 0）でハーフ回路が使えます。同相時は r_o が残り、各ソースに 2r_o が見えます。', '4 つの入出力形態（双入双出・双入単出・単入双出・単入単出）。v_O = A_vd v_id + A_vc v_ic、K_CMR = |A_vd/A_vc|。'],
        ['차동 신호 v_id = v_i1 − v_i2, 동상 신호 v_ic = (v_i1 + v_i2)/2; v_i1 = v_ic + v_id/2, v_i2 = v_ic − v_id/2.', 'BJT 차동쌍: 대칭 T_1, T_2가 꼬리 전류원 I_O를 공유하고 +V_CC, −V_EE 두 전원 사용; 정지 I_C1 = I_C2 = I_O/2.', '차동 시 공통 이미터가 교류 접지(v_e = 0)되어 반회로를 쓸 수 있고, 동상 시 r_o가 남아 각 소스에 2r_o가 보입니다.', '네 가지 입출력 방식(쌍입쌍출, 쌍입단출, 단입쌍출, 단입단출); v_O = A_vd v_id + A_vc v_ic, K_CMR = |A_vd/A_vc|.'],
      ),
    },
    {
      num: '7.3',
      title: loc('差分式放大电路的传输特性', 'Transfer characteristic of differential pairs', '差動増幅回路の伝達特性', '차동 증폭 회로의 전달 특성'),
      points: locList(
        ['BJT 差分对 i_E1 = I_ES e^(v_BE1/V_T)，i_E2 = I_ES e^(v_BE2/V_T)，v_id = v_BE1 − v_BE2 决定两管电流分配。', 'v_O1、v_O2 随 v_id 呈双曲正切型变化：|v_id| ≲ V_T 为线性区，中间为非线性区，|v_id| ≥ 4V_T 进入限幅区。', '线性区斜率即差模增益；限制输入幅度或加发射极负反馈可扩大线性范围。'],
        ['For the BJT pair i_E1 = I_ES e^(v_BE1/V_T), i_E2 = I_ES e^(v_BE2/V_T); v_id = v_BE1 − v_BE2 steers the tail current.', 'v_O1 and v_O2 vary as a tanh-like curve: |v_id| ≲ V_T is linear, beyond is nonlinear, and |v_id| ≥ 4V_T limits.', 'The linear-region slope is the differential gain; limiting input amplitude or adding emitter degeneration widens the linear range.'],
        ['BJT 差動対では i_E1 = I_ES e^(v_BE1/V_T)、i_E2 = I_ES e^(v_BE2/V_T)。v_id = v_BE1 − v_BE2 が電流配分を決めます。', 'v_O1・v_O2 は tanh 型に変化し、|v_id| ≲ V_T が線形区、その外が非線形区、|v_id| ≥ 4V_T で限幅区です。', '線形区の傾きが差動利得です。入力振幅の制限やエミッタ負帰還で線形範囲を広げられます。'],
        ['BJT 차동쌍은 i_E1 = I_ES e^(v_BE1/V_T), i_E2 = I_ES e^(v_BE2/V_T)이며 v_id = v_BE1 − v_BE2가 전류 분배를 정합니다.', 'v_O1, v_O2는 tanh형으로 변해 |v_id| ≲ V_T가 선형 영역, 그 밖은 비선형, |v_id| ≥ 4V_T에서 제한 영역입니다.', '선형 영역의 기울기가 차동 이득입니다. 입력 진폭 제한이나 이미터 부궤환으로 선형 범위를 넓힙니다.'],
      ),
    },
    {
      num: '7.5',
      title: loc('集成运算放大器', 'Integrated operational amplifiers', '集積演算増幅器', '집적 연산증폭기'),
      points: locList(
        ['内部组成：输入级（差分放大 A_v1）→ 中间级（电压放大 A_v2）→ 输出级（功率放大 A_v3 ≈ 1），由偏置电路提供静态工作点。', 'CMOS MC14573：PMOS 差分输入 T_1/T_2，NMOS 电流镜 T_3/T_4 作有源负载，第二级 NMOS 共源 T_7 与 PMOS T_8 电流源负载，C_c 补偿，±5V 供电。', 'BJT 型 LM741：T_1/T_2 差分输入与 T_3/T_4 有源负载，T_8/T_9/T_12/T_13 偏置，T_16/T_17 中间级（C_c = 30 pF），T_14/T_15/T_20–T_23 输出级，R_9 = 45 Ω、R_10 = 30 Ω，±15V 供电。', 'MC14573 小信号：A_v1 = −g_m(r_ds2∥r_ds4)，A_v2 = −g_m7(r_ds7∥r_ds8∥R_L)，总增益约 40884.8（92.2 dB）。'],
        ['Blocks: input stage (differential A_v1) → intermediate stage (voltage gain A_v2) → output stage (power, A_v3 ≈ 1), biased by the bias circuit.', 'CMOS MC14573: PMOS input pair T_1/T_2, NMOS mirror T_3/T_4 active load, second stage NMOS CS T_7 with PMOS T_8 current-source load, C_c compensation, ±5 V.', 'BJT LM741: T_1/T_2 input pair with T_3/T_4 active load, T_8/T_9/T_12/T_13 bias, T_16/T_17 gain stage (C_c = 30 pF), T_14/T_15/T_20–T_23 output stage, R_9 = 45 Ω, R_10 = 30 Ω, ±15 V.', 'MC14573 small-signal: A_v1 = −g_m(r_ds2∥r_ds4), A_v2 = −g_m7(r_ds7∥r_ds8∥R_L), total gain about 40884.8 (92.2 dB).'],
        ['構成：入力段（差動 A_v1）→ 中間段（電圧増幅 A_v2）→ 出力段（電力増幅 A_v3 ≈ 1）。バイアス回路が静動作点を与えます。', 'CMOS MC14573：PMOS 入力対 T_1/T_2、NMOS ミラー T_3/T_4 の能動負荷、NMOS 共通ソース T_7 と PMOS T_8 電流源負荷の第 2 段、C_c 補償、±5 V。', 'BJT LM741：T_1/T_2 入力対と T_3/T_4 能動負荷、T_8/T_9/T_12/T_13 バイアス、T_16/T_17 中間段（C_c = 30 pF）、T_14/T_15/T_20–T_23 出力段、R_9 = 45 Ω・R_10 = 30 Ω、±15 V。', 'MC14573 小信号：A_v1 = −g_m(r_ds2∥r_ds4)、A_v2 = −g_m7(r_ds7∥r_ds8∥R_L)、全利得約 40884.8（92.2 dB）。'],
        ['구성: 입력단(차동 A_v1) → 중간단(전압 증폭 A_v2) → 출력단(전력 증폭 A_v3 ≈ 1), 바이어스 회로가 정지 동작점 제공.', 'CMOS MC14573: PMOS 입력쌍 T_1/T_2, NMOS 거울 T_3/T_4 능동 부하, NMOS 공통소스 T_7과 PMOS T_8 전류원 부하의 2단, C_c 보상, ±5 V.', 'BJT LM741: T_1/T_2 입력쌍과 T_3/T_4 능동 부하, T_8/T_9/T_12/T_13 바이어스, T_16/T_17 중간단(C_c = 30 pF), T_14/T_15/T_20–T_23 출력단, R_9 = 45 Ω, R_10 = 30 Ω, ±15 V.', 'MC14573 소신호: A_v1 = −g_m(r_ds2∥r_ds4), A_v2 = −g_m7(r_ds7∥r_ds8∥R_L), 총 이득 약 40884.8(92.2 dB).'],
      ),
    },
    {
      num: '7.6',
      title: loc('实际集成运放的主要参数与应用', 'Practical op-amp parameters and applications', '実用演算増幅器の主要パラメータと応用', '실제 연산증폭기 주요 파라미터와 응용'),
      points: locList(
        ['输入误差：输入失调电压 V_IO、输入偏置电流 I_IB = (I_BN + I_BP)/2、输入失调电流 I_IO = |I_BP − I_BN| 及温漂。', '差模与共模特性：开环增益 A_vo 与带宽 BW，单位增益带宽 f_T，差模输入电阻 r_id，输出电阻 r_o，共模抑制比 K_CMR，最大共模输入电压。', '大信号动态：转换速率 SR = dv_O/dt|max，全功率带宽 BW_P = SR/(2πV_om)；741 的 SR = 0.5 V/μs，f_H = 7 Hz，f_T = 1.4 MHz，A_vo = 106 dB。', '应用：取 R_2 = R_1∥R_f 消去 I_IB 引起的误差；V_IO、I_IO 仍会引起输出误差，积分电路中随时间累积；可通过调零端或反相端补偿网络调零。'],
        ['Input errors: input offset voltage V_IO, bias current I_IB = (I_BN + I_BP)/2, offset current I_IO = |I_BP − I_BN|, and their temperature drifts.', 'Differential/common-mode: open-loop gain A_vo and bandwidth BW, unity-gain bandwidth f_T, differential input resistance r_id, output resistance r_o, K_CMR, maximum common-mode input voltage.', 'Large-signal dynamics: slew rate SR = dv_O/dt|max, full-power bandwidth BW_P = SR/(2πV_om); 741 has SR = 0.5 V/μs, f_H = 7 Hz, f_T = 1.4 MHz, A_vo = 106 dB.', 'Application: set R_2 = R_1∥R_f to cancel I_IB error; V_IO and I_IO errors remain and integrate over time in an integrator; trim via offset pins or an inverting-input network.'],
        ['入力誤差：入力オフセット電圧 V_IO、入力バイアス電流 I_IB = (I_BN + I_BP)/2、入力オフセット電流 I_IO = |I_BP − I_BN| と温度ドリフト。', '差動・同相特性：開ループ利得 A_vo と帯域 BW、単位利得帯域 f_T、差動入力抵抗 r_id、出力抵抗 r_o、K_CMR、最大同相入力電圧。', '大信号動特性：スルーレート SR = dv_O/dt|max、全電力帯域 BW_P = SR/(2πV_om)。741 は SR = 0.5 V/μs、f_H = 7 Hz、f_T = 1.4 MHz、A_vo = 106 dB。', '応用：R_2 = R_1∥R_f とすると I_IB 誤差を除去できます。V_IO・I_IO 誤差は残り、積分回路では時間とともに蓄積します。調整個 OR 反転入力補償で調零します。'],
        ['입력 오차: 입력 오프셋 전압 V_IO, 입력 바이어스 전류 I_IB = (I_BN + I_BP)/2, 입력 오프셋 전류 I_IO = |I_BP − I_BN| 및 온도 드리프트.', '차동·동상 특성: 개루프 이득 A_vo와 대역폭 BW, 단위이득대역폭 f_T, 차동 입력저항 r_id, 출력저항 r_o, K_CMR, 최대 동상 입력전압.', '대신호 동특성: 슬루율 SR = dv_O/dt|max, 전출력대역폭 BW_P = SR/(2πV_om). 741은 SR = 0.5 V/μs, f_H = 7 Hz, f_T = 1.4 MHz, A_vo = 106 dB.', '응용: R_2 = R_1∥R_f로 I_IB 오차를 제거합니다. V_IO, I_IO 오차는 남고 적분 회로에서는 시간에 따라 누적됩니다. 조정 단자나 반전 입력 보상 회로로 영점 조정합니다.'],
      ),
    },
  ],
  figures: [
    {
      id: 'a7-bjt-mirror',
      title: loc('BJT 镜像电流源与微电流源', 'BJT mirror and micro-current source', 'BJT ミラー電流源と微電流源', 'BJT 거울 전류원과 미세전류원'),
      tag: 'circuit',
      points: locList(
        ['镜像电流源：T_1、T_2 参数全同且 V_BE2 = V_BE1，I_C2 = I_C1 ≈ I_REF = (V_CC − V_BE)/R ≈ V_CC/R。', 'T_1 集电极与基极短接成二极管连接，为 T_2 提供基极偏置；R_d 在一定范围内变化时 I_C2 保持恒定。', '动态输出电阻 r_o = r_ce，一般在几百 kΩ 以上；V_CC 变化会直接影响 I_REF。', '微电流源：T_2 发射极串入 R_e2，I_O = I_C2 ≈ I_E2 = ΔV_BE/R_e2；ΔV_BE 很小，因此可用较小电阻获得微小电流，r_o ≈ r_ce2(1 + βR_e2/(r_be2 + R_e2))。'],
        ['Mirror: identical T_1, T_2 and V_BE2 = V_BE1 give I_C2 = I_C1 ≈ I_REF = (V_CC − V_BE)/R ≈ V_CC/R.', 'T_1 is diode-connected (collector tied to base) to bias T_2; I_C2 stays constant as R_d varies within its range.', 'Dynamic output resistance r_o = r_ce, typically hundreds of kΩ; I_REF depends directly on V_CC.', 'Micro-current source: R_e2 in T_2 emitter gives I_O = I_C2 ≈ I_E2 = ΔV_BE/R_e2; since ΔV_BE is tiny, a small current needs only a moderate resistor, and r_o ≈ r_ce2(1 + βR_e2/(r_be2 + R_e2)).'],
        ['ミラー：T_1・T_2 が同一で V_BE2 = V_BE1 なので I_C2 = I_C1 ≈ I_REF = (V_CC − V_BE)/R ≈ V_CC/R。', 'T_1 はコレクタ・ベース短絡のダイオード接続で T_2 にバイアスを与えます。R_d が範囲内で変化しても I_C2 は一定です。', '動的出力抵抗 r_o = r_ce で通常数百 kΩ 以上。V_CC の変化は I_REF に直接影響します。', '微電流源：T_2 エミッタに R_e2 を入れると I_O = I_C2 ≈ I_E2 = ΔV_BE/R_e2。ΔV_BE が小さいので小さな電流が得られ、r_o ≈ r_ce2(1 + βR_e2/(r_be2 + R_e2))。'],
        ['미러: T_1, T_2가 동일하고 V_BE2 = V_BE1이면 I_C2 = I_C1 ≈ I_REF = (V_CC − V_BE)/R ≈ V_CC/R.', 'T_1은 컬렉터-베이스 단락의 다이오드 연결로 T_2에 바이어스를 줍니다. R_d가 일정 범위에서 변해도 I_C2는 일정합니다.', '동적 출력저항 r_o = r_ce로 보통 수백 kΩ 이상. V_CC 변화는 I_REF에 직접 영향을 줍니다.', '미세전류원: T_2 이미터에 R_e2를 넣으면 I_O = I_C2 ≈ I_E2 = ΔV_BE/R_e2. ΔV_BE가 작아 작은 전류를 얻으며 r_o ≈ r_ce2(1 + βR_e2/(r_be2 + R_e2)).'],
      ),
      formulas: [
        formula(String.raw`I_{C2}=I_{C1}\approx I_{REF}=\frac{V_{CC}-V_{BE}}{R}\approx\frac{V_{CC}}{R},\qquad r_o=r_{ce}`, '镜像电流源', 'Current mirror', 'ミラー電流源', '전류 거울'),
        formula(String.raw`I_O=I_{C2}\approx I_{E2}=\frac{\Delta V_{BE}}{R_{e2}},\qquad r_o\approx r_{ce2}\left(1+\frac{\beta R_{e2}}{r_{be2}+R_{e2}}\right)`, '微电流源', 'Micro-current source', '微電流源', '미세전류원'),
      ],
    },
    {
      id: 'a7-highro-mos',
      title: loc('高输出阻抗电流源与 MOSFET 镜像电流源', 'High-ro current source and MOSFET mirror', '高出力抵抗電流源と MOSFET ミラー', '고출력임피던스 전류원과 MOSFET 거울'),
      tag: 'circuit',
      points: locList(
        ['高输出阻抗电流源：T_1、T_2 构成镜像，T_3 射极跟随器缓冲并反馈，提高输出端动态电阻。', 'I_REF = (V_CC − V_BE3 − V_BE2 + V_EE)/R，I_O ≈ (A_3/A_1)I_REF，A_1、A_3 为 T_1、T_3 的相对结面积；r_o 远高于微电流源。', 'MOSFET 镜像：T_1、T_2 栅极相连且 V_GS2 = V_GS1 = V_GS，T_1 漏极与栅极短接；只要 V_DS2 > V_GS − V_TN 就工作在饱和区。', 'I_O = I_D2 = I_REF = (V_DD + V_SS − V_GS)/R，I_REF = I_D1 = K_n(V_GS − V_TN)²；不同宽长比时 I_O/I_REF = (W/L)_2/(W/L)_1，r_o = r_ds2 = 1/(λI_O)。'],
        ['High-ro source: T_1 and T_2 form a mirror while T_3 buffers and feeds back, raising the output dynamic resistance.', 'I_REF = (V_CC − V_BE3 − V_BE2 + V_EE)/R, I_O ≈ (A_3/A_1)I_REF with emitter area ratios A_1, A_3; r_o is far above the micro-current source.', 'MOS mirror: T_1, T_2 share the gate (V_GS2 = V_GS1 = V_GS) and T_1 is diode-connected; both stay saturated while V_DS2 > V_GS − V_TN.', 'I_O = I_D2 = I_REF = (V_DD + V_SS − V_GS)/R and I_REF = I_D1 = K_n(V_GS − V_TN)²; with unequal W/L, I_O/I_REF = (W/L)_2/(W/L)_1 and r_o = r_ds2 = 1/(λI_O).'],
        ['高出力抵抗電流源：T_1・T_2 がミラーを作り、T_3 のエミッタフォロワが帰還して出力動的抵抗を高めます。', 'I_REF = (V_CC − V_BE3 − V_BE2 + V_EE)/R、I_O ≈ (A_3/A_1)I_REF。A_1・A_3 は T_1・T_3 の相対接合面積で、r_o は微電流源よりはるかに高いです。', 'MOS ミラー：T_1・T_2 のゲートを共通にし V_GS2 = V_GS1 = V_GS、T_1 はダイオード接続です。V_DS2 > V_GS − V_TN なら飽和区です。', 'I_O = I_D2 = I_REF = (V_DD + V_SS − V_GS)/R、I_REF = I_D1 = K_n(V_GS − V_TN)²。W/L が異なれば I_O/I_REF = (W/L)_2/(W/L)_1、r_o = r_ds2 = 1/(λI_O)。'],
        ['고출력임피던스 전류원: T_1, T_2가 거울을 이루고 T_3 이미터 팔로워가 귀환해 출력 동적 저항을 높입니다.', 'I_REF = (V_CC − V_BE3 − V_BE2 + V_EE)/R, I_O ≈ (A_3/A_1)I_REF이며 A_1, A_3는 T_1, T_3의 상대 접합면적이고 r_o는 미세전류원보다 훨씬 높습니다.', 'MOS 거울: T_1, T_2 게이트 연결로 V_GS2 = V_GS1 = V_GS, T_1은 다이오드 연결. V_DS2 > V_GS − V_TN이면 포화 영역입니다.', 'I_O = I_D2 = I_REF = (V_DD + V_SS − V_GS)/R, I_REF = I_D1 = K_n(V_GS − V_TN)². W/L가 다르면 I_O/I_REF = (W/L)_2/(W/L)_1, r_o = r_ds2 = 1/(λI_O).'],
      ),
      formulas: [
        formula(String.raw`I_{REF}=\frac{V_{CC}-V_{BE3}-V_{BE2}+V_{EE}}{R},\qquad I_O\approx\frac{A_3}{A_1}I_{REF}`, '高输出阻抗电流源', 'High-ro current source', '高出力抵抗電流源', '고출력임피던스 전류원'),
        formula(String.raw`I_O=I_{REF}=\frac{V_{DD}+V_{SS}-V_{GS}}{R},\qquad \frac{I_O}{I_{REF}}=\frac{(W/L)_2}{(W/L)_1}`, 'MOSFET 镜像', 'MOSFET mirror', 'MOSFET ミラー', 'MOSFET 거울'),
        formula(String.raw`r_o=r_{ds2}=\frac{1}{\lambda I_{D2}}`, 'MOS 电流源输出电阻', 'MOS current-source output resistance', 'MOS 電流源の出力抵抗', 'MOS 전류원 출력저항'),
      ],
    },
    {
      id: 'a7-bjt-diff',
      title: loc('BJT 差分式放大电路', 'BJT differential amplifier', 'BJT 差動増幅回路', 'BJT 차동 증폭 회로'),
      tag: 'circuit',
      points: locList(
        ['电路组成：T_1、T_2 对称，R_c1 = R_c2 = R_c，发射极共用尾电流源 I_O，双电源 +V_CC、−V_EE；静态 I_C1 = I_C2 = I_O/2。', '输入分解：v_id = v_i1 − v_i2，v_ic = (v_i1 + v_i2)/2；v_i1 = v_ic + v_id/2，v_i2 = v_ic − v_id/2。', '差模：公共发射极交流接地，双端输出 A_vd = −β(R_c∥R_L/2)/r_be，单端输出 A_vd1 = −β(R_c∥R_L)/(2r_be)，输入电阻 R_id = 2r_be。', '共模：双端输出 A_vc ≈ 0；单端输出 A_vc1 ≈ −R_L′/(2r_o)，R_L′ = R_c∥R_L；R_ic = ½[r_be + (1+β)(2r_o)]，共模抑制比 K_CMR = |A_vd/A_vc| ≈ βr_o/r_be（单端）。'],
        ['T_1 and T_2 are symmetric with R_c1 = R_c2 = R_c, share tail current I_O between +V_CC and −V_EE; quiescent I_C1 = I_C2 = I_O/2.', 'Inputs: v_id = v_i1 − v_i2, v_ic = (v_i1 + v_i2)/2; v_i1 = v_ic + v_id/2, v_i2 = v_ic − v_id/2.', 'Differential mode: common emitter is AC ground; double-ended A_vd = −β(R_c∥R_L/2)/r_be, single-ended A_vd1 = −β(R_c∥R_L)/(2r_be), R_id = 2r_be.', 'Common mode: double-ended A_vc ≈ 0; single-ended A_vc1 ≈ −R_L′/(2r_o) with R_L′ = R_c∥R_L; R_ic = ½[r_be + (1+β)(2r_o)] and K_CMR = |A_vd/A_vc| ≈ βr_o/r_be for single-ended output.'],
        ['T_1・T_2 は対称で R_c1 = R_c2 = R_c、エミッタはテール電流源 I_O を共有し +V_CC・−V_EE の 2 電源。静時 I_C1 = I_C2 = I_O/2。', '入力分解：v_id = v_i1 − v_i2、v_ic = (v_i1 + v_i2)/2。v_i1 = v_ic + v_id/2、v_i2 = v_ic − v_id/2。', '差動：共通エミッタは交流接地。双端 A_vd = −β(R_c∥R_L/2)/r_be、単端 A_vd1 = −β(R_c∥R_L)/(2r_be)、入力抵抗 R_id = 2r_be。', '同相：双端 A_vc ≈ 0、単端 A_vc1 ≈ −R_L′/(2r_o)（R_L′ = R_c∥R_L）。R_ic = ½[r_be + (1+β)(2r_o)]、K_CMR = |A_vd/A_vc| ≈ βr_o/r_be（単端）。'],
        ['T_1, T_2는 대칭이고 R_c1 = R_c2 = R_c이며 이미터가 꼬리 전류원 I_O를 공유하고 +V_CC, −V_EE 두 전원 사용; 정지 I_C1 = I_C2 = I_O/2.', '입력 분해: v_id = v_i1 − v_i2, v_ic = (v_i1 + v_i2)/2; v_i1 = v_ic + v_id/2, v_i2 = v_ic − v_id/2.', '차동: 공통 이미터 교류 접지. 쌍단 A_vd = −β(R_c∥R_L/2)/r_be, 단단 A_vd1 = −β(R_c∥R_L)/(2r_be), 입력저항 R_id = 2r_be.', '동상: 쌍단 A_vc ≈ 0, 단단 A_vc1 ≈ −R_L′/(2r_o) (R_L′ = R_c∥R_L). R_ic = ½[r_be + (1+β)(2r_o)], K_CMR = |A_vd/A_vc| ≈ βr_o/r_be(단단).'],
      ),
      formulas: [
        formula(String.raw`v_{id}=v_{i1}-v_{i2},\quad v_{ic}=\frac{v_{i1}+v_{i2}}{2}`, '差模与共模信号', 'Differential and common-mode signals', '差動・同相信号', '차동·동상 신호'),
        formula(String.raw`A_{vd}=-\frac{\beta(R_c\parallel R_L/2)}{r_{be}},\qquad A_{vd1}=-\frac{\beta(R_c\parallel R_L)}{2r_{be}}`, '差模增益（双端/单端）', 'Differential gain (double/single-ended)', '差動利得（双端/単端）', '차동 이득(쌍단/단단)'),
        formula(String.raw`R_{id}=2r_{be},\qquad A_{vc1}\approx-\frac{R'_L}{2r_o},\qquad K_{CMR}=\left|\frac{A_{vd}}{A_{vc}}\right|\approx\frac{\beta r_o}{r_{be}}`, '输入电阻、共模增益与 K_CMR', 'Input resistance, common-mode gain, K_CMR', '入力抵抗・同相利得・K_CMR', '입력저항, 동상 이득, K_CMR'),
      ],
    },
    {
      id: 'a7-fet-diff',
      title: loc('FET 差分式放大电路', 'FET differential amplifier', 'FET 差動増幅回路', 'FET 차동 증폭 회로'),
      tag: 'circuit',
      points: locList(
        ['电路组成：T_1、T_2 对称，漏极电阻 R_d1、R_d2，源极共用尾电流源 I_O（内阻 r_o），双电源 +V_DD、−V_SS；静态 I_D1 = I_D2 = I_O/2。', '差模：源极公共支路电流不变，v_s = 0，源极交流接地；双端输出 A_vd = −g_m(R_d∥R_L/2)，单端输出 A_vd1 = −½g_m(R_d∥R_L)。', '差模输入电阻 R_id → ∞（栅极绝缘），输出电阻 R_o = R_d1 + R_d2 或 (r_ds1∥R_d1) + (r_ds2∥R_d2)。', '共模：源极支路电阻保留，每管源极等效 2r_o；双端 A_vc ≈ 0，单端 A_vc1 ≈ −R_d/(2r_o)，r_o 越大共模抑制越强；R_ic → ∞。'],
        ['Symmetric T_1, T_2 with drain resistors R_d1, R_d2 share tail current I_O (internal resistance r_o) between +V_DD and −V_SS; quiescent I_D1 = I_D2 = I_O/2.', 'Differential mode: the common-source current is constant, so v_s = 0 (AC ground); double-ended A_vd = −g_m(R_d∥R_L/2), single-ended A_vd1 = −½g_m(R_d∥R_L).', 'Differential input resistance R_id → ∞ (insulated gates); output resistance R_o = R_d1 + R_d2 or (r_ds1∥R_d1) + (r_ds2∥R_d2).', 'Common mode: the tail resistance remains and each source sees 2r_o; double-ended A_vc ≈ 0, single-ended A_vc1 ≈ −R_d/(2r_o), so larger r_o improves rejection; R_ic → ∞.'],
        ['T_1・T_2 は対称、ドレイン抵抗 R_d1・R_d2、ソースはテール電流源 I_O（内部抵抗 r_o）を共有、+V_DD・−V_SS の 2 電源。静時 I_D1 = I_D2 = I_O/2。', '差動：共通ソース電流は不変で v_s = 0（交流接地）。双端 A_vd = −g_m(R_d∥R_L/2)、単端 A_vd1 = −½g_m(R_d∥R_L)。', '差動入力抵抗 R_id → ∞（絶縁ゲート）。出力抵抗 R_o = R_d1 + R_d2 または (r_ds1∥R_d1) + (r_ds2∥R_d2)。', '同相：テール抵抗が残り各ソースに 2r_o が見えます。双端 A_vc ≈ 0、単端 A_vc1 ≈ −R_d/(2r_o) で r_o が大きいほど抑圧が強まります。R_ic → ∞。'],
        ['T_1, T_2는 대칭이고 드레인 저항 R_d1, R_d2, 소스가 꼬리 전류원 I_O(내부저항 r_o)를 공유하며 +V_DD, −V_SS 두 전원; 정지 I_D1 = I_D2 = I_O/2.', '차동: 공통 소스 전류 불변으로 v_s = 0(교류 접지). 쌍단 A_vd = −g_m(R_d∥R_L/2), 단단 A_vd1 = −½g_m(R_d∥R_L).', '차동 입력저항 R_id → ∞(절연 게이트). 출력저항 R_o = R_d1 + R_d2 또는 (r_ds1∥R_d1) + (r_ds2∥R_d2).', '동상: 꼬리 저항이 남아 각 소스에 2r_o가 보입니다. 쌍단 A_vc ≈ 0, 단단 A_vc1 ≈ −R_d/(2r_o)로 r_o가 클수록 억제가 강해집니다. R_ic → ∞.'],
      ),
      formulas: [
        formula(String.raw`A_{vd}=-g_m\left(R_d\parallel\frac{R_L}{2}\right),\qquad A_{vd1}=-\frac{1}{2}g_m(R_d\parallel R_L)`, 'FET 差模增益（双端/单端）', 'FET differential gain (double/single-ended)', 'FET 差動利得（双端/単端）', 'FET 차동 이득(쌍단/단단)'),
        formula(String.raw`R_{id}\to\infty,\qquad R_o=R_{d1}+R_{d2}\ \text{或}\ (r_{ds1}\parallel R_{d1})+(r_{ds2}\parallel R_{d2})`, '输入/输出电阻', 'Input/output resistance', '入力・出力抵抗', '입력/출력 저항'),
        formula(String.raw`A_{vc}\approx0,\qquad A_{vc1}\approx-\frac{R_d}{2r_o}`, '共模增益（双端/单端）', 'Common-mode gain (double/single-ended)', '同相利得（双端/単端）', '동상 이득(쌍단/단단)'),
      ],
    },
    {
      id: 'a7-opamp',
      title: loc('集成运放内部组成与 MC14573 有源负载输入级', 'Op-amp internal blocks and MC14573 active-load input stage', '演算増幅器の内部構成と MC14573 能動負荷入力段', '연산증폭기 내부 구성과 MC14573 능동 부하 입력단'),
      tag: 'block',
      points: locList(
        ['集成运放内部组成：输入级差分放大 A_v1（双端输入、单端输出）→ 中间级电压放大 A_v2 → 输出级功率放大 A_v3 ≈ 1；偏置电路为各级提供静态工作点。', 'MC14573（CMOS，±5V）：PMOS 差分输入 T_1/T_2 由 T_5/T_6 镜像提供尾电流 I_D6；NMOS 电流镜 T_3/T_4 作有源负载，完成双端→单端转换。', '第二级为 NMOS 共源 T_7（T_8 PMOS 电流源负载），C_c 跨接在 v_o2 与输出之间作补偿；A_v1 = −g_m(r_ds2∥r_ds4)，A_v2 = −g_m7(r_ds7∥r_ds8∥R_L)，A_v = A_v1A_v2 ≈ 40884.8（92.2 dB）。', 'LM741（BJT，±15V）：T_1/T_2 输入对与 T_3/T_4 有源负载，T_8/T_9/T_12/T_13 偏置，T_16/T_17 中间级（C_c = 30 pF），T_14/T_15/T_20–T_23 输出级，R_9 = 45 Ω、R_10 = 30 Ω；A_vo ≈ 106 dB、f_H = 7 Hz、f_T = 1.4 MHz。'],
        ['Op-amp blocks: differential input stage A_v1 (differential in, single-ended out) → voltage-gain stage A_v2 → power output stage A_v3 ≈ 1; the bias circuit sets the quiescent points.', 'MC14573 (CMOS, ±5 V): PMOS input pair T_1/T_2 is biased by the T_5/T_6 mirror tail current I_D6; the NMOS mirror T_3/T_4 is the active load and performs differential-to-single-ended conversion.', 'Stage two is NMOS common-source T_7 with PMOS T_8 current-source load and compensation C_c from v_o2 to v_O; A_v1 = −g_m(r_ds2∥r_ds4), A_v2 = −g_m7(r_ds7∥r_ds8∥R_L), A_v = A_v1A_v2 ≈ 40884.8 (92.2 dB).', 'LM741 (BJT, ±15 V): T_1/T_2 input pair with T_3/T_4 active load, T_8/T_9/T_12/T_13 bias, T_16/T_17 gain stage (C_c = 30 pF), T_14/T_15/T_20–T_23 output stage, R_9 = 45 Ω, R_10 = 30 Ω; A_vo ≈ 106 dB, f_H = 7 Hz, f_T = 1.4 MHz.'],
        ['演算増幅器の構成：入力段差動 A_v1（差動入力・単端出力）→ 中間段 A_v2 → 出力段 A_v3 ≈ 1。バイアス回路が各段の静動作点を与えます。', 'MC14573（CMOS、±5 V）：PMOS 入力対 T_1/T_2 は T_5/T_6 ミラーのテール電流 I_D6 でバイアス。NMOS ミラー T_3/T_4 が能動負荷で双端→単端変換を行います。', '第 2 段は NMOS 共通ソース T_7（T_8 PMOS 電流源負荷）、C_c を v_o2 と出力間に補償接続。A_v1 = −g_m(r_ds2∥r_ds4)、A_v2 = −g_m7(r_ds7∥r_ds8∥R_L)、A_v = A_v1A_v2 ≈ 40884.8（92.2 dB）。', 'LM741（BJT、±15 V）：T_1/T_2 入力対と T_3/T_4 能動負荷、T_8/T_9/T_12/T_13 バイアス、T_16/T_17 中間段（C_c = 30 pF）、T_14/T_15/T_20–T_23 出力段、R_9 = 45 Ω・R_10 = 30 Ω。A_vo ≈ 106 dB、f_H = 7 Hz、f_T = 1.4 MHz。'],
        ['연산증폭기 구성: 차동 입력단 A_v1(차동 입력, 단일 출력) → 전압 증폭단 A_v2 → 전력 출력단 A_v3 ≈ 1; 바이어스 회로가 각 단의 정지점을 제공.', 'MC14573(CMOS, ±5 V): PMOS 입력쌍 T_1/T_2는 T_5/T_6 거울 꼬리전류 I_D6로 바이어스; NMOS 거울 T_3/T_4가 능동 부하로 쌍단→단단 변환을 수행.', '2단은 NMOS 공통소스 T_7(T_8 PMOS 전류원 부하)이고 C_c가 v_o2와 출력 사이에 보상 연결; A_v1 = −g_m(r_ds2∥r_ds4), A_v2 = −g_m7(r_ds7∥r_ds8∥R_L), A_v = A_v1A_v2 ≈ 40884.8(92.2 dB).', 'LM741(BJT, ±15 V): T_1/T_2 입력쌍과 T_3/T_4 능동 부하, T_8/T_9/T_12/T_13 바이어스, T_16/T_17 중간단(C_c = 30 pF), T_14/T_15/T_20–T_23 출력단, R_9 = 45 Ω, R_10 = 30 Ω; A_vo ≈ 106 dB, f_H = 7 Hz, f_T = 1.4 MHz.'],
      ),
      formulas: [
        formula(String.raw`v_{O1}=A_{v1}(v_P-v_N),\quad v_{O2}=A_{v1}A_{v2}(v_P-v_N),\quad v_O=A_{vo}(v_P-v_N)`, '运放内部各级信号关系', 'Signal relation through op-amp stages', '演算増幅器各段の信号関係', '연산증폭기 단별 신호 관계'),
        formula(String.raw`A_{v1}=-g_m(r_{ds2}\parallel r_{ds4}),\quad A_{v2}=-g_{m7}(r_{ds7}\parallel r_{ds8}\parallel R_L),\quad A_v=A_{v1}A_{v2}`, 'MC14573 两级增益', 'MC14573 two-stage gain', 'MC14573 2 段利得', 'MC14573 2단 이득'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`I_{C2}=I_{C1}\approx I_{REF}=\frac{V_{CC}-V_{BE}}{R}\approx\frac{V_{CC}}{R}`, 'BJT 镜像电流源', 'BJT current mirror', 'BJT ミラー電流源', 'BJT 거울 전류원'),
    formula(String.raw`I_O\approx\frac{\Delta V_{BE}}{R_{e2}},\qquad r_o\approx r_{ce2}\left(1+\frac{\beta R_{e2}}{r_{be2}+R_{e2}}\right)`, '微电流源', 'Micro-current source', '微電流源', '미세전류원'),
    formula(String.raw`I_{REF}=\frac{V_{CC}-V_{BE3}-V_{BE2}+V_{EE}}{R},\qquad I_O\approx\frac{A_3}{A_1}I_{REF}`, '高输出阻抗电流源', 'High-ro current source', '高出力抵抗電流源', '고출력임피던스 전류원'),
    formula(String.raw`I_O=I_{REF}=\frac{V_{DD}+V_{SS}-V_{GS}}{R},\quad \frac{I_O}{I_{REF}}=\frac{(W/L)_2}{(W/L)_1},\quad r_o=\frac{1}{\lambda I_O}`, 'MOSFET 镜像电流源', 'MOSFET current mirror', 'MOSFET ミラー電流源', 'MOSFET 전류 거울'),
    formula(String.raw`v_{id}=v_{i1}-v_{i2},\quad v_{ic}=\frac{v_{i1}+v_{i2}}{2},\quad v_{i1}=v_{ic}+\frac{v_{id}}{2},\quad v_{i2}=v_{ic}-\frac{v_{id}}{2}`, '差模与共模信号的分解', 'Differential and common-mode decomposition', '差動・同相信号の分解', '차동·동상 신호 분해'),
    formula(String.raw`A_{vd}=-\frac{\beta(R_c\parallel R_L/2)}{r_{be}},\quad A_{vd1}=-\frac{\beta(R_c\parallel R_L)}{2r_{be}},\quad R_{id}=2r_{be}`, 'BJT 差分对差模指标', 'BJT pair differential metrics', 'BJT 差動対の差動指標', 'BJT 차동쌍 차동 지표'),
    formula(String.raw`A_{vc}\approx0,\quad A_{vc1}\approx-\frac{R'_L}{2r_o},\quad K_{CMR}=\left|\frac{A_{vd}}{A_{vc}}\right|`, '共模增益与共模抑制比', 'Common-mode gain and K_CMR', '同相利得と同相抑圧比', '동상 이득과 동상억제비'),
    formula(String.raw`A_{vd}=-g_m\left(R_d\parallel\frac{R_L}{2}\right),\quad A_{vd1}=-\frac{1}{2}g_m(R_d\parallel R_L),\quad R_{id}\to\infty`, 'FET 差分对差模指标', 'FET pair differential metrics', 'FET 差動対の差動指標', 'FET 차동쌍 차동 지표'),
    formula(String.raw`A_{v1}=-g_m(r_{ds2}\parallel r_{ds4}),\qquad A_v=A_{v1}A_{v2}\approx 40884.8\ (92.2\,\mathrm{dB})`, 'MC14573 有源负载输入级增益', 'MC14573 active-load input-stage gain', 'MC14573 能動負荷入力段の利得', 'MC14573 능동 부하 입력단 이득'),
    formula(String.raw`SR=\left.\frac{dv_O}{dt}\right|_{\max},\qquad BW_P=\frac{SR}{2\pi V_{om}}`, '转换速率与全功率带宽', 'Slew rate and full-power bandwidth', 'スルーレートと全電力帯域', '슬루율과 전출력대역폭'),
  ],
  examples: [
    {
      title: loc('BJT 镜像电流源输出电流', 'Output current of a BJT mirror', 'BJT ミラー電流源の出力電流', 'BJT 거울 전류원 출력 전류'),
      problem: loc(
        'BJT 镜像电流源 V_CC = 12 V，V_BE = 0.7 V，R = 11.3 kΩ，T_1、T_2 参数全同。求基准电流 I_REF、输出电流 I_C2 及输出动态电阻 r_o（设 r_ce = 100 kΩ）。',
        'A BJT mirror has V_CC = 12 V, V_BE = 0.7 V, R = 11.3 kΩ, and identical T_1, T_2. Find I_REF, I_C2, and r_o (r_ce = 100 kΩ).',
        'BJT ミラーで V_CC = 12 V、V_BE = 0.7 V、R = 11.3 kΩ、T_1・T_2 は同一。I_REF・I_C2・r_o（r_ce = 100 kΩ）を求めよ。',
        'BJT 거울에서 V_CC = 12 V, V_BE = 0.7 V, R = 11.3 kΩ, T_1, T_2 동일. I_REF, I_C2, r_o(r_ce = 100 kΩ)를 구하라.',
      ),
      steps: [
        {
          text: loc('基准电流由 R 上电压决定。', 'Reference current is set by the voltage across R.', '基準電流は R の電圧で決まります。', '기준 전류는 R 양단 전압으로 정해집니다.'),
          tex: String.raw`I_{REF}=\frac{V_{CC}-V_{BE}}{R}=\frac{12-0.7}{11.3\,\mathrm{k\Omega}}=1.0\,\mathrm{mA}`,
        },
        {
          text: loc('镜像管参数相同，输出电流复制基准电流。', 'Identical mirror transistors copy the reference current.', '同一特性のミラー管なので基準電流を複製します。', '동일한 거울 트랜지스터가 기준 전류를 복제합니다.'),
          tex: String.raw`I_{C2}=I_{C1}\approx I_{REF}=1.0\,\mathrm{mA}`,
        },
        {
          text: loc('动态输出电阻即为 T_2 的 r_ce；与 R 负载变化无关。', 'The dynamic output resistance is r_ce of T_2, independent of the load resistor.', '動的出力抵抗は T_2 の r_ce で、負荷抵抗の変化には依存しません。', '동적 출력저항은 T_2의 r_ce이며 부하 저항 변화와 무관합니다.'),
          tex: String.raw`r_o=r_{ce}=100\,\mathrm{k\Omega}`,
        },
      ],
      answerTex: String.raw`I_{REF}\approx I_{C2}=1.0\,\mathrm{mA},\qquad r_o=100\,\mathrm{k\Omega}`,
    },
    {
      title: loc('MOSFET 镜像电流源按宽长比复制电流', 'MOSFET mirror scaling by W/L', 'MOSFET ミラーの W/L 比による電流複製', 'MOSFET 거울의 W/L 비 전류 복제'),
      problem: loc(
        'MOS 镜像电流源 V_DD = +5 V，V_SS = −5 V，V_GS = 1 V，R = 90 kΩ，T_1 的 (W/L)_1 = 10，T_2 的 (W/L)_2 = 20，λ = 0.02 V⁻¹。求 I_REF、I_O 与 r_o。',
        'A MOS mirror uses V_DD = +5 V, V_SS = −5 V, V_GS = 1 V, R = 90 kΩ, (W/L)_1 = 10, (W/L)_2 = 20, and λ = 0.02 V⁻¹. Find I_REF, I_O, and r_o.',
        'MOS ミラーで V_DD = +5 V、V_SS = −5 V、V_GS = 1 V、R = 90 kΩ、(W/L)_1 = 10、(W/L)_2 = 20、λ = 0.02 V⁻¹。I_REF・I_O・r_o を求めよ。',
        'MOS 거울에서 V_DD = +5 V, V_SS = −5 V, V_GS = 1 V, R = 90 kΩ, (W/L)_1 = 10, (W/L)_2 = 20, λ = 0.02 V⁻¹. I_REF, I_O, r_o를 구하라.',
      ),
      steps: [
        {
          text: loc('先求基准电流。', 'First find the reference current.', 'まず基準電流を求めます。', '먼저 기준 전류를 구합니다.'),
          tex: String.raw`I_{REF}=\frac{V_{DD}+V_{SS}-V_{GS}}{R}=\frac{5+5-1}{90\,\mathrm{k\Omega}}=100\,\mathrm{\mu A}`,
        },
        {
          text: loc('按宽长比复制输出电流。', 'Scale the output current by the W/L ratio.', 'W/L 比で出力電流を複製します。', 'W/L 비로 출력 전류를 복제합니다.'),
          tex: String.raw`I_O=\frac{(W/L)_2}{(W/L)_1}I_{REF}=\frac{20}{10}\times100\,\mathrm{\mu A}=200\,\mathrm{\mu A}`,
        },
        {
          text: loc('由沟道长度调制系数求输出电阻。', 'Output resistance from channel-length modulation.', 'チャネル長変調係数から出力抵抗を求めます。', '채널 길이 변조 계수로 출력저항을 구합니다.'),
          tex: String.raw`r_o=r_{ds2}=\frac{1}{\lambda I_O}=\frac{1}{0.02\times200\,\mathrm{\mu A}}=250\,\mathrm{k\Omega}`,
        },
      ],
      answerTex: String.raw`I_{REF}=100\,\mathrm{\mu A},\qquad I_O=200\,\mathrm{\mu A},\qquad r_o=250\,\mathrm{k\Omega}`,
    },
    {
      title: loc('BJT 差分对的差模增益与输入电阻', 'Differential gain and input resistance of a BJT pair', 'BJT 差動対の差動利得と入力抵抗', 'BJT 차동쌍의 차동 이득과 입력저항'),
      problem: loc(
        'BJT 差分对 β = 100，r_be = 2.6 kΩ，R_c1 = R_c2 = 5.1 kΩ，R_L = 10 kΩ。求双端输出 A_vd、单端输出 A_vd1 与差模输入电阻 R_id。',
        'A BJT differential pair has β = 100, r_be = 2.6 kΩ, R_c1 = R_c2 = 5.1 kΩ, R_L = 10 kΩ. Find the double-ended A_vd, single-ended A_vd1, and R_id.',
        'BJT 差動対で β = 100、r_be = 2.6 kΩ、R_c1 = R_c2 = 5.1 kΩ、R_L = 10 kΩ。双端 A_vd、単端 A_vd1、差動入力抵抗 R_id を求めよ。',
        'BJT 차동쌍에서 β = 100, r_be = 2.6 kΩ, R_c1 = R_c2 = 5.1 kΩ, R_L = 10 kΩ. 쌍단 A_vd, 단단 A_vd1, 차동 입력저항 R_id를 구하라.',
      ),
      steps: [
        {
          text: loc('双端输出时每边负载为 R_L/2，先求并联电阻。', 'For double-ended output each side sees R_L/2; find the parallel resistance.', '双端出力では各辺の負荷が R_L/2 なので並列抵抗を求めます。', '쌍단 출력에서는 각 변 부하가 R_L/2이므로 병렬 저항을 구합니다.'),
          tex: String.raw`R_c\parallel\frac{R_L}{2}=5.1\,\mathrm{k\Omega}\parallel5\,\mathrm{k\Omega}=2.52\,\mathrm{k\Omega},\qquad A_{vd}=-\frac{\beta(R_c\parallel R_L/2)}{r_{be}}=-\frac{100\times2.52}{2.6}=-97.1`,
        },
        {
          text: loc('单端输出时负载为 R_L，分母多一个 2。', 'For single-ended output the load is R_L and the denominator gains a factor 2.', '単端出力では負荷が R_L で、分母に 2 が入ります。', '단단 출력에서는 부하가 R_L이고 분모에 2가 들어갑니다.'),
          tex: String.raw`A_{vd1}=-\frac{\beta(R_c\parallel R_L)}{2r_{be}}=-\frac{100\times(5.1\parallel10)}{2\times2.6}=-\frac{100\times3.38}{5.2}=-65.1`,
        },
        {
          text: loc('差模输入电阻是两管 r_be 的串联。', 'Differential input resistance is the two r_be in series.', '差動入力抵抗は 2 つの r_be の直列です。', '차동 입력저항은 두 r_be의 직렬입니다.'),
          tex: String.raw`R_{id}=2r_{be}=2\times2.6\,\mathrm{k\Omega}=5.2\,\mathrm{k\Omega}`,
        },
      ],
      answerTex: String.raw`A_{vd}=-97.1,\qquad A_{vd1}=-65.1,\qquad R_{id}=5.2\,\mathrm{k\Omega}`,
    },
  ],
};

export default lecture;
