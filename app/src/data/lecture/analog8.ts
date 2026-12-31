import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-8',
  focus: loc(
    '把反馈网络与基本放大电路看成闭环系统，用 A_f = A/(1+AF) 统一分析四种负反馈组态，理解深度负反馈近似、对输入输出电阻与带宽的改善，以及自激振荡的判据。',
    'View the feedback network and basic amplifier as a closed-loop system, use A_f = A/(1+AF) for the four negative-feedback configurations, and understand deep-feedback approximation, impedance/bandwidth improvements, and oscillation criteria.',
    '帰還回路網と基本増幅回路を閉ループ系として捉え、A_f = A/(1+AF) で 4 種類の負帰還構成を統一的に解析し、深い負帰還近似・入出力抵抗と帯域の改善・自激発振条件を理解します。',
    '귀환망과 기본 증폭 회로를 폐루프 계로 보고 A_f = A/(1+AF)로 네 가지 부궤환 구성을 통일적으로 해석하며, 깊은 부궤환 근사·입출력 저항과 대역 개선·자기발진 조건을 이해합니다.',
  ),
  outline: [
    {
      num: '8.1',
      title: loc('反馈的基本概念与分类', 'Feedback concepts and classification', '帰還の基本概念と分類', '귀환의 기본 개념과 분류'),
      points: locList(
        ['反馈通路把输出量的一部分或全部送回输入端；按交直流、正负、串并联、电压电流取样分类。', '瞬时极性法判断正负反馈：反馈使净输入减小为负反馈，增大为正反馈。', '输入端：串联反馈以电压求和 v_id = v_i − v_f，并联反馈以电流求和 i_id = i_i − i_f。', '输出端：负载短路后反馈消失为电压反馈，反馈仍存在为电流反馈。', '四种组态：电压串联、电压并联、电流串联、电流并联。'],
        ['A feedback path returns part or all of the output to the input; classify by AC/DC, polarity, series/shunt, and voltage/current sampling.', 'Instantaneous polarity method: feedback that reduces the net input is negative, otherwise positive.', 'Input: series feedback sums voltages v_id = v_i − v_f; shunt feedback sums currents i_id = i_i − i_f.', 'Output: shorting the load kills the feedback for voltage feedback; feedback survives for current feedback.', 'Four configurations: voltage-series, voltage-shunt, current-series, current-shunt.'],
        ['帰還路は出力の一部または全部を入力側へ戻します。交直流・正負・直並列・電圧電流サンプリングで分類します。', '瞬時極性法：正味入力を減らせば負帰還、増やせば正帰還です。', '入力端：直列帰還は電圧和 v_id = v_i − v_f、並列帰還は電流和 i_id = i_i − i_f です。', '出力端：負荷を短絡して帰還が消えれば電圧帰還、残れば電流帰還です。', '4 組態：電圧直列・電圧並列・電流直列・電流並列。'],
        ['귀환 경로는 출력의 일부 또는 전부를 입력으로 되돌립니다. 교류/직류, 극성, 직렬/병렬, 전압/전류 샘플링으로 분류합니다.', '순간 극성법: 순입력을 줄이면 부궤환, 늘리면 정궤환입니다.', '입력단: 직렬 궤환은 전압 합 v_id = v_i − v_f, 병렬 궤환은 전류 합 i_id = i_i − i_f입니다.', '출력단: 부하를 단락해 궤환이 사라지면 전압 궤환, 남으면 전류 궤환입니다.', '네 가지 구성: 전압 직렬, 전압 병렬, 전류 직렬, 전류 병렬.'],
      ),
    },
    {
      num: '8.2',
      title: loc('负反馈增益的一般表达式', 'General closed-loop gain expression', '負帰還利得の一般式', '부궤환 이득의 일반식'),
      points: locList(
        ['开环增益 A = x_o/x_id，反馈系数 F = x_f/x_o，净输入 x_id = x_i − x_f。', '闭环增益 A_f = x_o/x_i = A/(1+AF)，1+AF 称为反馈深度。', '1+AF > 1 为一般负反馈；1+AF ≫ 1 为深度负反馈；1+AF < 1 为正反馈；1+AF = 0 时自激振荡。'],
        ['Open-loop gain A = x_o/x_id, feedback factor F = x_f/x_o, net input x_id = x_i − x_f.', 'Closed-loop gain A_f = x_o/x_i = A/(1+AF); 1+AF is the feedback depth.', '1+AF > 1 general negative feedback; 1+AF ≫ 1 deep negative feedback; 1+AF < 1 positive feedback; 1+AF = 0 self-oscillation.'],
        ['開ループ利得 A = x_o/x_id、帰還率 F = x_f/x_o、正味入力 x_id = x_i − x_f です。', '閉ループ利得 A_f = x_o/x_i = A/(1+AF) で、1+AF を帰還の深さといいます。', '1+AF > 1 は一般負帰還、1+AF ≫ 1 は深い負帰還、1+AF < 1 は正帰還、1+AF = 0 は自激発振です。'],
        ['개루프 이득 A = x_o/x_id, 궤환률 F = x_f/x_o, 순입력 x_id = x_i − x_f입니다.', '폐루프 이득 A_f = x_o/x_i = A/(1+AF)이며 1+AF를 궤환 깊이라 합니다.', '1+AF > 1 일반 부궤환, 1+AF ≫ 1 깊은 부궤환, 1+AF < 1 정궤환, 1+AF = 0 자기발진입니다.'],
      ),
    },
    {
      num: '8.3',
      title: loc('负反馈对放大电路性能的影响', 'Effects on amplifier performance', '増幅回路性能への影響', '증폭 회로 성능에 대한 영향'),
      points: locList(
        ['提高增益稳定性：闭环增益的相对变化量减小为开环时的 1/(1+AF)；深度负反馈时 A_f ≈ 1/F，只取决于反馈网络。', '减小环内非线性失真，抑制环内噪声；对输入波形本身已有的失真无效。', '串联负反馈增大输入电阻 R_if = (1+AF)R_i；并联负反馈减小输入电阻 R_if = R_i/(1+AF)。', '电压负反馈减小输出电阻 R_of = R_o/(1+A_oF)；电流负反馈增大输出电阻 R_of = (1+A_sF)R_o。', '扩展频带：f_Hf = (1+A_MF)f_H，f_Lf = f_L/(1+A_MF)，增益带宽积 A_f·f_Hf = A·f_H 近似不变。', '性能改善以牺牲增益为代价，且只对反馈环内的部分有效。'],
        ['Gain stability: relative closed-loop gain change is 1/(1+AF) of the open-loop value; with deep feedback A_f ≈ 1/F depends only on the feedback network.', 'Reduces nonlinear distortion and noise inside the loop; distortion already present in the input cannot be removed.', 'Series feedback raises input resistance R_if = (1+AF)R_i; shunt feedback lowers it to R_if = R_i/(1+AF).', 'Voltage feedback lowers output resistance R_of = R_o/(1+A_oF); current feedback raises it R_of = (1+A_sF)R_o.', 'Bandwidth: f_Hf = (1+A_MF)f_H, f_Lf = f_L/(1+A_MF); the gain-bandwidth product A_f·f_Hf ≈ A·f_H is nearly constant.', 'Improvements cost gain and apply only inside the feedback loop.'],
        ['利得の安定性：閉ループ利得の相対変化は開ループの 1/(1+AF) になります。深い負帰還では A_f ≈ 1/F で帰還回路網だけで決まります。', 'ループ内の非線形ひずみと雑音を抑えます。入力にもともとあるひずみは除去できません。', '直列負帰還は入力抵抗を増やし R_if = (1+AF)R_i、並列負帰還は減らし R_if = R_i/(1+AF) とします。', '電圧負帰還は出力抵抗を減らし R_of = R_o/(1+A_oF)、電流負帰還は増やし R_of = (1+A_sF)R_o とします。', '帯域：f_Hf = (1+A_MF)f_H、f_Lf = f_L/(1+A_MF)。利得帯域積 A_f·f_Hf ≈ A·f_H はほぼ一定です。', '性能改善は利得を犠牲にし、帰還ループ内にのみ有効です。'],
        ['이득 안정성: 폐루프 이득의 상대 변화는 개루프의 1/(1+AF)로 줄어듭니다. 깊은 부궤환에서는 A_f ≈ 1/F로 궤환망만으로 결정됩니다.', '루프 내 비선형 왜곡과 잡음을 줄입니다. 입력에 이미 있는 왜곡은 제거하지 못합니다.', '직렬 부궤환은 입력 저항을 키워 R_if = (1+AF)R_i, 병렬 부궤환은 줄여 R_if = R_i/(1+AF)입니다.', '전압 부궤환은 출력 저항을 줄여 R_of = R_o/(1+A_oF), 전류 부궤환은 키워 R_of = (1+A_sF)R_o입니다.', '대역: f_Hf = (1+A_MF)f_H, f_Lf = f_L/(1+A_MF). 이득대역폭곱 A_f·f_Hf ≈ A·f_H는 거의 일정합니다.', '성능 개선은 이득을 희생하며 궤환 루프 내에서만 유효합니다.'],
      ),
    },
    {
      num: '8.4',
      title: loc('深度负反馈条件下的近似计算', 'Approximation under deep negative feedback', '深い負帰還での近似計算', '깊은 부궤환에서의 근사 계산'),
      points: locList(
        ['当 1+AF ≫ 1 时，A_f ≈ 1/F，闭环增益只由反馈网络决定。', '深度负反馈下 x_f ≈ x_i、x_id ≈ 0：串联反馈 v_id ≈ 0 为“虚短”，并联反馈 i_id ≈ 0 为“虚断”。', '分析步骤：找放大与反馈通路 → 瞬时极性判断正负 → 判断交直流 → 判断组态 → 标出输入、输出、反馈量 → 用虚短虚断求 F 与 A_f。'],
        ['When 1+AF ≫ 1, A_f ≈ 1/F so the closed-loop gain depends only on the feedback network.', 'Under deep feedback x_f ≈ x_i and x_id ≈ 0: series feedback gives v_id ≈ 0 (virtual short); shunt feedback gives i_id ≈ 0 (virtual open).', 'Procedure: locate forward and feedback paths → find polarity → AC/DC → configuration → label x_i, x_o, x_f → use virtual short/open to find F and A_f.'],
        ['1+AF ≫ 1 のとき A_f ≈ 1/F で、閉ループ利得は帰還回路網だけで決まります。', '深い負帰還では x_f ≈ x_i、x_id ≈ 0。直列帰還は v_id ≈ 0（仮想短絡）、並列帰還は i_id ≈ 0（仮想開放）です。', '手順：増幅路と帰還路を見つける → 瞬時極性で正負判定 → 交直流判定 → 組態判定 → x_i、x_o、x_f を記す → 仮想短絡・開放で F と A_f を求める。'],
        ['1+AF ≫ 1이면 A_f ≈ 1/F로 폐루프 이득은 궤환망만으로 결정됩니다.', '깊은 부궤환에서 x_f ≈ x_i, x_id ≈ 0: 직렬 궤환은 v_id ≈ 0(가상 단락), 병렬 궤환은 i_id ≈ 0(가상 개방)입니다.', '절차: 증폭·궤환 경로 찾기 → 순간 극성으로 정/부 판정 → 교류/직류 → 구성 판단 → x_i, x_o, x_f 표시 → 가상 단락·개방으로 F와 A_f 계산.'],
      ),
    },
    {
      num: '8.5',
      title: loc('负反馈放大电路设计', 'Design of negative-feedback amplifiers', '負帰還増幅回路の設計', '부궤환 증폭 회로 설계'),
      points: locList(
        ['根据信号源性质、输出量要求、输入输出电阻要求和信号转换类型（V-V、V-I、I-V、I-I）选定反馈类型。', '深度负反馈时由要求的 A_f 确定 F ≈ 1/A_f，再选择反馈网络电阻，并尽量减小反馈网络对基本放大电路的负载效应。', '设计实例：把 0～5 V、内阻 500 Ω 的电压信号转换为 i_o1 = 10⁻³ v_s 的 LED 电流，选用电流串联负反馈，F_r = 1 kΩ，R_f = 1 kΩ。'],
        ['Choose the feedback type from source type, required output, input/output resistance, and conversion (V-V, V-I, I-V, I-I).', 'Under deep feedback set F ≈ 1/A_f from the required A_f, then pick feedback resistors while minimizing loading on the basic amplifier.', 'Design example: convert a 0–5 V source with 500 Ω internal resistance into an LED current i_o1 = 10⁻³ v_s using current-series feedback with F_r = 1 kΩ and R_f = 1 kΩ.'],
        ['信号源の性質、出力要件、入出力抵抗、信号変換（V-V、V-I、I-V、I-I）から帰還形式を選びます。', '深い負帰還では要求 A_f から F ≈ 1/A_f を決め、帰還抵抗を選びます。基本増幅回路への負荷効果を小さくします。', '設計例：0～5 V、内部抵抗 500 Ω の電圧を i_o1 = 10⁻³ v_s の LED 電流へ変換。電流直列負帰還を選び F_r = 1 kΩ、R_f = 1 kΩ とします。'],
        ['신호원 특성, 출력 요구, 입출력 저항, 신호 변환(V-V, V-I, I-V, I-I)에 따라 궤환 형식을 선택합니다.', '깊은 부궤환에서 요구 A_f로 F ≈ 1/A_f를 정하고 궤환 저항을 고르며 기본 증폭 회로에 대한 부하 효과를 줄입니다.', '설계 예: 0~5 V, 내부 저항 500 Ω 전압을 i_o1 = 10⁻³ v_s인 LED 전류로 변환. 전류 직렬 부궤환, F_r = 1 kΩ, R_f = 1 kΩ.'],
      ),
    },
    {
      num: '8.6',
      title: loc('负反馈放大电路的稳定性', 'Stability of negative-feedback amplifiers', '負帰還増幅回路の安定性', '부궤환 증폭 회로의 안정성'),
      points: locList(
        ['自激振荡：无输入时放大电路仍输出某一频率的信号；原因是 A 和 F 在高频或低频段附加相移达到 180°，负反馈变成正反馈。', '自激条件 A·F = −1，即幅值条件 |A(ω_k)F(ω_k)| = 1、相位条件 φ_a(ω_k)+φ_f(ω_k) = (2n+1)·180°（不含输入端求和的 −1）。', '稳定工作条件：当 φ_a+φ_f = (2n+1)·180° 时 |AF| < 1（幅值裕度 G_m = 20lg|AF| ≤ −10 dB）；或当 20lg|AF| = 0 时 φ_a+φ_f < 180° 且留有相位裕度 φ_m ≥ 45°。', '用波特图判断：作 20lg|A| 与 20lg(1/|F|) 水平线，交点的相位若满足 φ_m ≥ 45° 则稳定；F 越大，1/F 水平线越低，越容易自激。', '频率补偿：在放大电路中加入补偿电容（如 741 的密勒电容 C_c），使 0 dB 线上的增益衰减斜率为 −20 dB/十倍频程。'],
        ['Self-oscillation: with no input the amplifier still delivers a signal; A and F develop 180° extra phase shift at some frequency, turning negative feedback into positive feedback.', 'Oscillation condition A·F = −1, i.e. |A(ω_k)F(ω_k)| = 1 and φ_a+φ_f = (2n+1)·180°, excluding the −1 of the input summing node.', 'Stable operation: at φ_a+φ_f = (2n+1)·180°, require |AF| < 1 (gain margin G_m = 20lg|AF| ≤ −10 dB); or at 20lg|AF| = 0, require φ_a+φ_f < 180° with phase margin φ_m ≥ 45°.', 'Bode test: plot 20lg(1/|F|) as a horizontal line over 20lg|A|; stable if the phase at the intersection leaves φ_m ≥ 45°. Larger F lowers the line and makes oscillation easier.', 'Frequency compensation: add a compensating capacitor (such as the 741 Miller capacitor C_c) so the gain slope at 0 dB is −20 dB/decade.'],
        ['自激発振：無入力でもある周波数の信号を出力します。A と F の高周波・低周波での付加位相が 180° に達し、負帰還が正帰還に変わるためです。', '発振条件 A·F = −1、すなわち |A(ω_k)F(ω_k)| = 1 と φ_a+φ_f = (2n+1)·180°（入力加算点の −1 は含まない）。', '安定条件：φ_a+φ_f = (2n+1)·180° で |AF| < 1（利得余裕 G_m = 20lg|AF| ≤ −10 dB）、または 20lg|AF| = 0 で φ_a+φ_f < 180° かつ位相余裕 φ_m ≥ 45°。', 'ボード線図：20lg|A| に 20lg(1/|F|) の水平線を重ね、交点の位相が φ_m ≥ 45° なら安定。F が大きいほど線が下がり発振しやすくなります。', '周波数補償：補償コンデンサ（741 のミラー容量 C_c など）を加え、0 dB での利得の傾きを −20 dB/十倍頻にします。'],
        ['자기발진: 입력이 없어도 일정 주파수 신호가 출력됩니다. A와 F의 고주파·저주파 부가 위상이 180°에 이르러 부궤환이 정궤환으로 바뀌기 때문입니다.', '발진 조건 A·F = −1, 즉 |A(ω_k)F(ω_k)| = 1, φ_a+φ_f = (2n+1)·180°(입력 합산점의 −1 제외).', '안정 조건: φ_a+φ_f = (2n+1)·180°일 때 |AF| < 1(이득 여유 G_m = 20lg|AF| ≤ −10 dB), 또는 20lg|AF| = 0일 때 φ_a+φ_f < 180°이고 위상 여유 φ_m ≥ 45°.', '보드 선도: 20lg|A| 위에 20lg(1/|F|) 수평선을 그어 교점의 위상이 φ_m ≥ 45°이면 안정. F가 클수록 선이 내려가 발진하기 쉽습니다.', '주파수 보상: 보상 커패시터(741의 밀러 커패시터 C_c 등)를 넣어 0 dB에서 이득 기울기를 −20 dB/10배주파로 만듭니다.'],
      ),
    },
  ],
  figures: [
    {
      id: 'a8-block',
      title: loc('反馈放大电路方框图与闭环增益', 'Feedback amplifier block diagram and closed-loop gain', '帰還増幅回路のブロック図と閉ループ利得', '궤환 증폭 회로 블록도와 폐루프 이득'),
      tag: 'block',
      points: locList(
        ['输入 x_i 与反馈量 x_f 在求和点相减得到净输入 x_id = x_i − x_f，经基本放大电路 A 得到输出 x_o。', '反馈网络 F 对输出取样并送回输入，F = x_f/x_o；开环增益 A = x_o/x_id。', '闭环增益 A_f = A/(1+AF)；1+AF 为反馈深度，决定负反馈强弱、正反馈或自激。'],
        ['Input x_i minus feedback x_f gives net input x_id = x_i − x_f, amplified by A to output x_o.', 'The feedback network F samples the output, F = x_f/x_o; open-loop gain A = x_o/x_id.', 'Closed-loop gain A_f = A/(1+AF); 1+AF is the feedback depth and decides negative feedback, positive feedback or oscillation.'],
        ['入力 x_i から帰還量 x_f を引いて正味入力 x_id = x_i − x_f を作り、基本増幅回路 A で x_o を得ます。', '帰還回路網 F は出力をサンプリングして戻し、F = x_f/x_o、開ループ利得 A = x_o/x_id です。', '閉ループ利得 A_f = A/(1+AF)。1+AF は帰還の深さで、負帰還の強さ・正帰還・自激を決めます。'],
        ['입력 x_i에서 궤환량 x_f를 빼 순입력 x_id = x_i − x_f를 만들고 기본 증폭 회로 A로 x_o를 얻습니다.', '궤환망 F는 출력을 샘플링해 되돌리며 F = x_f/x_o, 개루프 이득 A = x_o/x_id입니다.', '폐루프 이득 A_f = A/(1+AF). 1+AF는 궤환 깊이로 부궤환 세기·정궤환·자기발진을 결정합니다.'],
      ),
      formulas: [
        formula(String.raw`A_f=\frac{A}{1+AF}`, '闭环增益的一般表达式', 'General closed-loop gain', '閉ループ利得の一般式', '폐루프 이득 일반식'),
        formula(String.raw`1+AF\gg1\ \Rightarrow\ A_f\approx\frac{1}{F}`, '深度负反馈近似', 'Deep negative-feedback approximation', '深い負帰還近似', '깊은 부궤환 근사'),
      ],
    },
    {
      id: 'a8-cfg-vs',
      title: loc('电压串联负反馈', 'Voltage-series negative feedback', '電圧直列負帰還', '전압 직렬 부궤환'),
      tag: 'circuit',
      points: locList(
        ['输入电压 v_i 加在同相端，输出经 R_f、R_1 分压后得到反馈电压 v_f 送回反相端。', '输入端以电压求和 v_id = v_i − v_f（KVL），输出端取电压 v_o。', '稳定输出电压，实现电压控制的电压源（VCVS）；串联反馈使输入电阻增大，电压反馈使输出电阻减小。', '深度负反馈时 F_V = R_1/(R_1+R_f)，A_Vf ≈ 1/F_V = 1 + R_f/R_1。'],
        ['v_i drives the non-inverting input; R_f and R_1 divide v_o to produce feedback v_f at the inverting input.', 'Input sums voltages v_id = v_i − v_f (KVL); output sampling is voltage v_o.', 'Stabilizes output voltage, acting as a voltage-controlled voltage source (VCVS); series feedback raises R_i, voltage feedback lowers R_o.', 'Under deep feedback F_V = R_1/(R_1+R_f) and A_Vf ≈ 1/F_V = 1 + R_f/R_1.'],
        ['入力 v_i を非反転入力に加え、出力を R_f、R_1 で分圧した v_f を反転入力へ戻します。', '入力端は電圧和 v_id = v_i − v_f（KVL）、出力端は電圧 v_o をサンプリングします。', '出力電圧を安定化し、電圧制御電圧源（VCVS）となります。直列帰還で入力抵抗増、電圧帰還で出力抵抗減です。', '深い負帰還では F_V = R_1/(R_1+R_f)、A_Vf ≈ 1/F_V = 1 + R_f/R_1 です。'],
        ['입력 v_i를 비반전 입력에 가하고 출력을 R_f, R_1로 분압한 v_f를 반전 입력으로 되돌립니다.', '입력단은 전압 합 v_id = v_i − v_f(KVL), 출력단은 전압 v_o를 샘플링합니다.', '출력 전압을 안정화하며 전압제어전압원(VCVS)이 됩니다. 직렬 궤환은 입력 저항을 키우고 전압 궤환은 출력 저항을 줄입니다.', '깊은 부궤환에서 F_V = R_1/(R_1+R_f), A_Vf ≈ 1/F_V = 1 + R_f/R_1입니다.'],
      ),
      formulas: [
        formula(String.raw`F_V=\frac{R_1}{R_1+R_f},\qquad A_{Vf}\approx1+\frac{R_f}{R_1}`, '电压串联深度负反馈', 'Voltage-series deep feedback', '電圧直列の深い負帰還', '전압 직렬 깊은 부궤환'),
      ],
    },
    {
      id: 'a8-cfg-vsh',
      title: loc('电压并联负反馈', 'Voltage-shunt negative feedback', '電圧並列負帰還', '전압 병렬 부궤환'),
      tag: 'circuit',
      points: locList(
        ['输入经 R_1 加到反相端，R_f 从输出接回反相端；同相端接地，反相端为“虚地”。', '输入端以电流求和 i_id = i_i − i_f（KCL），输出端取电压 v_o。', '稳定输出电压，实现电流控制的电压源（CCVS），完成电流到电压的转换。', '并联反馈使输入电阻减小，电压反馈使输出电阻减小；深度负反馈时 A_Rf = v_o/i_i ≈ −R_f。'],
        ['Input feeds the inverting node through R_1 and R_f returns from the output; the non-inverting input is grounded, making the inverting node a virtual ground.', 'Input sums currents i_id = i_i − i_f (KCL); output sampling is voltage v_o.', 'Stabilizes output voltage as a current-controlled voltage source (CCVS), converting current to voltage.', 'Shunt feedback lowers R_i, voltage feedback lowers R_o; under deep feedback A_Rf = v_o/i_i ≈ −R_f.'],
        ['入力は R_1 を通して反転入力へ、R_f は出力から反転入力へ戻します。非反転入力は接地され、反転入力は仮想接地です。', '入力端は電流和 i_id = i_i − i_f（KCL）、出力端は電圧 v_o をサンプリングします。', '出力電圧を安定化し、電流制御電圧源（CCVS）として電流－電圧変換を行います。', '並列帰還で入力抵抗減、電圧帰還で出力抵抗減。深い負帰還では A_Rf = v_o/i_i ≈ −R_f です。'],
        ['입력은 R_1을 통해 반전 입력으로, R_f는 출력에서 반전 입력으로 되돌립니다. 비반전 입력은 접지되어 반전 입력은 가상 접지입니다.', '입력단은 전류 합 i_id = i_i − i_f(KCL), 출력단은 전압 v_o를 샘플링합니다.', '출력 전압을 안정화하고 전류제어전압원(CCVS)으로 전류-전압 변환을 합니다.', '병렬 궤환은 입력 저항을 줄이고 전압 궤환은 출력 저항을 줄입니다. 깊은 부궤환에서 A_Rf = v_o/i_i ≈ −R_f입니다.'],
      ),
      formulas: [
        formula(String.raw`A_{Rf}=\frac{v_o}{i_i}\approx-R_f,\qquad A_{Vsf}\approx-\frac{R_f}{R_s}`, '电压并联深度负反馈', 'Voltage-shunt deep feedback', '電圧並列の深い負帰還', '전압 병렬 깊은 부궤환'),
      ],
    },
    {
      id: 'a8-cfg-cs',
      title: loc('电流串联负反馈', 'Current-series negative feedback', '電流直列負帰還', '전류 직렬 부궤환'),
      tag: 'circuit',
      points: locList(
        ['输入电压经 R_s 加到同相端；输出电流 i_o 流过 R_L 后经 R_f 入地，R_f 上的电压 v_f 送回反相端。', '输入端以电压求和 v_id = v_i − v_f（KVL），输出端对负载电流 i_o 取样。', '稳定输出电流，实现电压控制的电流源（VCCS），完成电压到电流的转换。', '串联反馈使输入电阻增大，电流反馈使输出电阻增大；环路增益具有电导量纲，A_gf = i_o/v_i。'],
        ['Input voltage reaches the non-inverting input through R_s; output current i_o flows through R_L and R_f, and the voltage v_f across R_f returns to the inverting input.', 'Input sums voltages v_id = v_i − v_f (KVL); the output samples load current i_o.', 'Stabilizes output current as a voltage-controlled current source (VCCS), converting voltage to current.', 'Series feedback raises R_i, current feedback raises R_o; the gain has conductance units, A_gf = i_o/v_i.'],
        ['入力電圧は R_s を通して非反転入力へ。出力電流 i_o は R_L の後 R_f を流れ、R_f の電圧 v_f が反転入力へ戻ります。', '入力端は電圧和 v_id = v_i − v_f（KVL）、出力端は負荷電流 i_o をサンプリングします。', '出力電流を安定化し、電圧制御電流源（VCCS）として電圧－電流変換を行います。', '直列帰還で入力抵抗増、電流帰還で出力抵抗増。利得はコンダクタンス次元で A_gf = i_o/v_i です。'],
        ['입력 전압은 R_s를 통해 비반전 입력으로; 출력 전류 i_o는 R_L 후 R_f를 흘러 R_f의 전압 v_f가 반전 입력으로 돌아갑니다.', '입력단은 전압 합 v_id = v_i − v_f(KVL), 출력단은 부하 전류 i_o를 샘플링합니다.', '출력 전류를 안정화하고 전압제어전류원(VCCS)으로 전압-전류 변환을 합니다.', '직렬 궤환은 입력 저항을 키우고 전류 궤환은 출력 저항을 키웁니다. 이득은 컨덕턴스 차원으로 A_gf = i_o/v_i입니다.'],
      ),
      formulas: [
        formula(String.raw`A_{gf}=\frac{i_o}{v_i},\qquad A_{gf}\approx\frac{1}{F_r}`, '电流串联深度负反馈', 'Current-series deep feedback', '電流直列の深い負帰還', '전류 직렬 깊은 부궤환'),
      ],
    },
    {
      id: 'a8-cfg-csh',
      title: loc('电流并联负反馈', 'Current-shunt negative feedback', '電流並列負帰還', '전류 병렬 부궤환'),
      tag: 'circuit',
      points: locList(
        ['电流源 i_s 与 R_s 并在输入端，输入电流 i_i 与反馈电流 i_f 在反相端相减；同相端接地。', '输出电流 i_o 经 R_L 后由 R_1、R_f 分流取样，R_f 把与 i_o 有关的反馈电流送回反相端。', '输入端以电流求和 i_id = i_i − i_f（KCL），输出端对电流取样，稳定输出电流。', '实现电流控制的电流源（CCCS），电流放大：并联反馈使输入电阻减小，电流反馈使输出电阻增大。'],
        ['Current source i_s in parallel with R_s drives the input; input current i_i and feedback current i_f subtract at the inverting node, with the non-inverting node grounded.', 'Output current i_o through R_L is sampled by R_1 and R_f; R_f returns a feedback current proportional to i_o to the inverting node.', 'Input sums currents i_id = i_i − i_f (KCL); the output samples current, stabilizing output current.', 'Acts as a current-controlled current source (CCCS); shunt feedback lowers R_i, current feedback raises R_o.'],
        ['電流源 i_s と R_s が入力端に並列接続され、入力電流 i_i と帰還電流 i_f が反転入力で引かれます。非反転入力は接地です。', '出力電流 i_o は R_L の後 R_1、R_f で分流され、R_f が i_o に比例した帰還電流を反転入力へ戻します。', '入力端は電流和 i_id = i_i − i_f（KCL）、出力端は電流をサンプリングし出力電流を安定化します。', '電流制御電流源（CCCS）となり、並列帰還で入力抵抗減、電流帰還で出力抵抗増です。'],
        ['전류원 i_s와 R_s가 입력단에 병렬로 연결되고 입력 전류 i_i와 궤환 전류 i_f가 반전 입력에서 빠집니다. 비반전 입력은 접지입니다.', '출력 전류 i_o는 R_L 후 R_1, R_f로 분류되고 R_f가 i_o에 비례하는 궤환 전류를 반전 입력으로 되돌립니다.', '입력단은 전류 합 i_id = i_i − i_f(KCL), 출력단은 전류를 샘플링해 출력 전류를 안정화합니다.', '전류제어전류원(CCCS)이 되며 병렬 궤환은 입력 저항을 줄이고 전류 궤환은 출력 저항을 키웁니다.'],
      ),
      formulas: [
        formula(String.raw`A_{if}=\frac{i_o}{i_i},\qquad A_{if}\approx\frac{1}{F_i}`, '电流并联深度负反馈', 'Current-shunt deep feedback', '電流並列の深い負帰還', '전류 병렬 깊은 부궤환'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`A_f=\frac{A}{1+AF}`, '闭环增益一般表达式', 'General closed-loop gain', '閉ループ利得の一般式', '폐루프 이득 일반식'),
    formula(String.raw`x_f\approx x_i,\qquad x_{id}\approx0\quad(1+AF\gg1)`, '深度负反馈的“两虚”', 'Deep-feedback assumptions', '深い負帰還の 2 つの近似', '깊은 부궤환의 두 가정'),
    formula(String.raw`\frac{dA_f}{A_f}=\frac{1}{1+AF}\cdot\frac{dA}{A}`, '增益稳定性提高 1+AF 倍', 'Gain stability improved by 1+AF', '利得安定度が 1+AF 倍向上', '이득 안정도가 1+AF배 향상'),
    formula(String.raw`R_{if}=(1+AF)R_i\quad(\text{串联})`, '串联负反馈增大输入电阻', 'Series feedback raises R_i', '直列帰還で入力抵抗増', '직렬 궤환은 입력 저항 증가'),
    formula(String.raw`R_{if}=\frac{R_i}{1+AF}\quad(\text{并联})`, '并联负反馈减小输入电阻', 'Shunt feedback lowers R_i', '並列帰還で入力抵抗減', '병렬 궤환은 입력 저항 감소'),
    formula(String.raw`R_{of}=\frac{R_o}{1+A_oF}\quad(\text{电压})`, '电压负反馈减小输出电阻', 'Voltage feedback lowers R_o', '電圧帰還で出力抵抗減', '전압 궤환은 출력 저항 감소'),
    formula(String.raw`R_{of}=(1+A_sF)R_o\quad(\text{电流})`, '电流负反馈增大输出电阻', 'Current feedback raises R_o', '電流帰還で出力抵抗増', '전류 궤환은 출력 저항 증가'),
    formula(String.raw`f_{Hf}=(1+A_MF)f_H,\qquad f_{Lf}=\frac{f_L}{1+A_MF}`, '扩展频带', 'Bandwidth extension', '帯域拡大', '대역 확장'),
    formula(String.raw`A_f f_{Hf}=A\,f_H`, '增益带宽积近似不变', 'Gain-bandwidth product is constant', '利得帯域積はほぼ一定', '이득대역폭곱은 거의 일정'),
    formula(String.raw`\dot A\dot F=-1\ \Rightarrow\ |AF|=1,\ \varphi_a+\varphi_f=(2n+1)180^\circ`, '自激振荡条件', 'Self-oscillation condition', '自激発振条件', '자기발진 조건'),
    formula(String.raw`G_m=20\lg|AF|\le-10\,\mathrm{dB},\qquad \varphi_m\ge45^\circ`, '稳定裕度要求', 'Stability margins', '安定余裕の要件', '안정 여유 요구'),
  ],
  examples: [
    {
      title: loc('电流并联深度负反馈的闭环增益', 'Closed-loop gain of current-shunt deep feedback', '電流並列の深い負帰還の閉ループ利得', '전류 병렬 깊은 부궤환의 폐루프 이득'),
      problem: loc(
        '图示电路满足深度负反馈条件，反馈网络为 R_f 与 R，输出电流为 i_o、负载为 R_L，输入经 R_1 接反相端。求闭环电流增益 A_if = i_o/i_i 和闭环电压增益 A_vf = v_o/v_i。',
        'The circuit satisfies deep negative feedback, with feedback resistors R_f and R, output current i_o into R_L, and input through R_1 to the inverting node. Find A_if = i_o/i_i and A_vf = v_o/v_i.',
        '図の回路は深い負帰還条件を満たし、帰還抵抗は R_f と R、出力電流 i_o、負荷 R_L、入力は R_1 を通して反転入力へ。A_if = i_o/i_i と A_vf = v_o/v_i を求めよ。',
        '그림 회로는 깊은 부궤환 조건을 만족하고 궤환 저항은 R_f와 R, 출력 전류 i_o, 부하 R_L, 입력은 R_1을 통해 반전 입력으로 갑니다. A_if = i_o/i_i와 A_vf = v_o/v_i를 구하라.',
      ),
      steps: [
        {
          text: loc('判断为电流并联负反馈；由虚短、虚断，反相端与同相端电位为零，i_f ≈ i_i。', 'It is current-shunt negative feedback; virtual short/open gives v_n = v_p = 0 and i_f ≈ i_i.', '電流並列負帰還です。仮想短絡・開放より v_n = v_p = 0、i_f ≈ i_i です。', '전류 병렬 부궤환입니다. 가상 단락·개방으로 v_n = v_p = 0, i_f ≈ i_i입니다.'),
        },
        {
          text: loc('在反馈节点列 KCL：i_R = i_f + i_o；反馈支路满足 −i_f R_f = i_R R。', 'KCL at the feedback node: i_R = i_f + i_o; the feedback branch gives −i_f R_f = i_R R.', '帰還節点で KCL：i_R = i_f + i_o。帰還枝路より −i_f R_f = i_R R です。', '궤환 노드에서 KCL: i_R = i_f + i_o. 궤환 가지에서 −i_f R_f = i_R R입니다.'),
          tex: String.raw`A_{if}=\frac{i_o}{i_i}=-\left(1+\frac{R_f}{R}\right)`,
        },
        {
          text: loc('虚地使 v_i ≈ i_i R_1、v_o = i_o R_L，代入得闭环电压增益。', 'Virtual ground gives v_i ≈ i_i R_1 and v_o = i_o R_L; substitute to get the closed-loop voltage gain.', '仮想接地より v_i ≈ i_i R_1、v_o = i_o R_L。代入して閉ループ電圧利得を得ます。', '가상 접지로 v_i ≈ i_i R_1, v_o = i_o R_L. 대입해 폐루프 전압 이득을 얻습니다.'),
          tex: String.raw`A_{vf}=\frac{v_o}{v_i}=\frac{i_oR_L}{i_iR_1}=-\left(1+\frac{R_f}{R}\right)\frac{R_L}{R_1}`,
        },
      ],
      answerTex: String.raw`A_{if}=-\left(1+\frac{R_f}{R}\right),\qquad A_{vf}=-\left(1+\frac{R_f}{R}\right)\frac{R_L}{R_1}`,
    },
    {
      title: loc('电压并联负反馈对信号源的闭环电压增益', 'Source closed-loop gain of voltage-shunt feedback', '電圧並列負帰還の信号源に対する閉ループ電圧利得', '전압 병렬 부궤환의 신호원 폐루프 전압 이득'),
      problem: loc(
        '电流源 i_s 与内阻 R_s 并联接到输入端，R_f 跨接在输出与反相端之间，构成电压并联负反馈并满足深度负反馈条件。求互阻增益 A_rf = v_o/i_i 及对信号源的闭环电压增益 A_vsf = v_o/v_s。',
        'A current source i_s with internal resistance R_s drives the input and R_f connects output to the inverting node in voltage-shunt negative feedback under deep feedback. Find A_rf = v_o/i_i and the source voltage gain A_vsf = v_o/v_s.',
        '電流源 i_s と内部抵抗 R_s を入力に並列接続し、R_f を出力と反転入力間に跨ぐ電圧並列負帰還で、深い負帰還条件を満たします。A_rf = v_o/i_i と信号源に対する A_vsf = v_o/v_s を求めよ。',
        '전류원 i_s와 내부 저항 R_s가 입력에 병렬로 연결되고 R_f가 출력과 반전 입력 사이에 걸린 전압 병렬 부궤환으로 깊은 부궤환 조건을 만족합니다. A_rf = v_o/i_i와 신호원 전압 이득 A_vsf = v_o/v_s를 구하라.',
      ),
      steps: [
        {
          text: loc('电压并联负反馈；虚短、虚断给出 i_f ≈ i_i，反相端为 0 V，因此 v_o ≈ −i_f R_f。', 'Voltage-shunt negative feedback; virtual short/open gives i_f ≈ i_i and the inverting node at 0 V, so v_o ≈ −i_f R_f.', '電圧並列負帰還。仮想短絡・開放より i_f ≈ i_i、反転入力は 0 V なので v_o ≈ −i_f R_f です。', '전압 병렬 부궤환. 가상 단락·개방으로 i_f ≈ i_i, 반전 입력은 0 V이므로 v_o ≈ −i_f R_f입니다.'),
          tex: String.raw`A_{rf}=\frac{v_o}{i_i}\approx-R_f`,
        },
        {
          text: loc('把信号源等效为电压源与 R_s 串联：因 v_id ≈ 0，有 v_s ≈ i_i R_s，故 A_vsf = (v_o/i_i)/R_s。', 'Replace the source by a voltage source in series with R_s: with v_id ≈ 0, v_s ≈ i_i R_s, so A_vsf = (v_o/i_i)/R_s.', '信号源を電圧源と R_s の直列に変換します。v_id ≈ 0 より v_s ≈ i_i R_s、よって A_vsf = (v_o/i_i)/R_s です。', '신호원을 전압원과 R_s 직렬로 바꿉니다. v_id ≈ 0이므로 v_s ≈ i_i R_s, 따라서 A_vsf = (v_o/i_i)/R_s입니다.'),
          tex: String.raw`A_{vsf}=\frac{v_o}{v_s}=\frac{v_o}{i_iR_s}\approx-\frac{R_f}{R_s}`,
        },
      ],
      answerTex: String.raw`A_{rf}\approx-R_f,\qquad A_{vsf}\approx-\frac{R_f}{R_s}`,
    },
    {
      title: loc('LED 驱动电路的电流串联负反馈设计', 'Current-series feedback design for an LED driver', 'LED 駆動回路の電流直列負帰還設計', 'LED 구동 회로의 전류 직렬 부궤환 설계'),
      problem: loc(
        '把 v_s = 0～5 V、内阻 R_s = 500 Ω 的电压信号转换为 LED 电流 i_o1 = 10⁻³ v_s（A），选用电流串联负反馈，运放 A_vo = 10⁴、R_i = 5 kΩ、R_o = 100 Ω。求所需的互导增益、反馈系数 F_r 与反馈电阻 R_f。',
        'Convert a source v_s = 0–5 V with R_s = 500 Ω into an LED current i_o1 = 10⁻³ v_s (A) using current-series feedback; the op-amp has A_vo = 10⁴, R_i = 5 kΩ, R_o = 100 Ω. Find the required transconductance, F_r, and R_f.',
        'v_s = 0～5 V、内部抵抗 R_s = 500 Ω の電圧を LED 電流 i_o1 = 10⁻³ v_s（A）に変換します。電流直列負帰還を用い、演算増幅器は A_vo = 10⁴、R_i = 5 kΩ、R_o = 100 Ω。必要な相互コンダクタンス、F_r、R_f を求めよ。',
        'v_s = 0~5 V, 내부 저항 R_s = 500 Ω인 전압을 LED 전류 i_o1 = 10⁻³ v_s(A)로 변환합니다. 전류 직렬 부궤환을 쓰고 연산증폭기는 A_vo = 10⁴, R_i = 5 kΩ, R_o = 100 Ω입니다. 필요한 상호컨덕턴스, F_r, R_f를 구하라.',
      ),
      steps: [
        {
          text: loc('根据指标直接得到闭环互导增益。', 'The required closed-loop transconductance follows from the specification.', '仕様から閉ループ相互コンダクタンスが直ちに得られます。', '요구 사양에서 폐루프 상호컨덕턴스를 바로 얻습니다.'),
          tex: String.raw`A_{gfs}=\frac{i_{o1}}{v_s}=10^{-3}\,\mathrm{A/V}`,
        },
        {
          text: loc('深度负反馈时 A_gf ≈ 1/F_r，故 F_r 为互阻量纲；由虚断，反馈电压取自 R_f 上的 i_o1，因此 F_r = v_f/i_o1 = R_f。', 'Under deep feedback A_gf ≈ 1/F_r, so F_r has resistance units; with zero input current the feedback voltage is i_o1 R_f, hence F_r = R_f.', '深い負帰還では A_gf ≈ 1/F_r で F_r は抵抗の次元です。入力電流ゼロより v_f = i_o1 R_f、よって F_r = R_f です。', '깊은 부궤환에서 A_gf ≈ 1/F_r이므로 F_r은 저항 차원입니다. 입력 전류가 0이므로 v_f = i_o1 R_f, 따라서 F_r = R_f입니다.'),
          tex: String.raw`F_r=\frac{1}{A_{gfs}}=1000\,\Omega\ \Rightarrow\ R_f=1\,\mathrm{k\Omega}`,
        },
      ],
      answerTex: String.raw`A_{gfs}=10^{-3}\,\mathrm{A/V},\qquad F_r=1\,\mathrm{k\Omega},\qquad R_f=1\,\mathrm{k\Omega}`,
    },
  ],
};

export default lecture;
