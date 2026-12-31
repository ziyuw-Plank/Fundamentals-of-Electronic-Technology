import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-2',
  focus: loc(
    '把集成运放当作高增益差分输入器件，用“虚短、虚断”分析同相、反相、求差、仪用、求和、积分和微分七类线性运算电路。',
    'Treat the op-amp as a very-high-gain differential-input device and use virtual short / virtual open to analyze non-inverting, inverting, difference, instrumentation, summing, integrating, and differentiating circuits.',
    '演算増幅器を高利得の差動入力素子として扱い、「仮想短絡・仮想開放」で非反転・反転・差動・計装・加算・積分・微分の 7 種類の線形演算回路を解析します。',
    '연산증폭기를 고이득 차동 입력 소자로 보고 ‘가상 단락·가상 개방’으로 비반전·반전·차동·계측·가산·적분·미분의 일곱 가지 선형 연산 회로를 해석합니다.',
  ),
  outline: [
    {
      num: '2.1',
      title: loc('集成电路运算放大器', 'Integrated op-amp', '集積演算増幅器', '집적 연산증폭기'),
      points: locList(
        ['内部组成框图：差分输入级、中间增益级、输出级、偏置电路', '开环增益 A_vo ≥ 10^5、输入电阻 r_i ≥ 10^6 Ω、输出电阻 r_o ≤ 100 Ω', '电压传输特性在线性区 v_O = A_vo(v_P − v_N)，输出受 ±V_OM 限幅'],
        ['Block diagram: differential input stage, gain stage, output stage, bias', 'Typical values A_vo ≥ 10^5, r_i ≥ 10^6 Ω, r_o ≤ 100 Ω', 'Linear region v_O = A_vo(v_P − v_N), output clamped at ±V_OM'],
        ['構成：差動入力段・増幅段・出力段・バイアス', '代表値 A_vo ≥ 10^5、r_i ≥ 10^6 Ω、r_o ≤ 100 Ω', '線形領域 v_O = A_vo(v_P − v_N)、出力は ±V_OM で制限'],
        ['구성: 차동 입력단·증폭단·출력단·바이어스', '대표값 A_vo ≥ 10^5, r_i ≥ 10^6 Ω, r_o ≤ 100 Ω', '선형 영역 v_O = A_vo(v_P − v_N), 출력은 ±V_OM에서 제한'],
      ),
    },
    {
      num: '2.2',
      title: loc('理想运算放大器', 'Ideal op-amp', '理想演算増幅器', '이상 연산증폭기'),
      points: locList(
        ['理想化：A_vo → ∞、r_i → ∞、r_o → 0', '线性区且负反馈：v_P ≈ v_N（虚短）、i_P ≈ i_N ≈ 0（虚断）', '输出饱和或开环/正反馈时虚短失效'],
        ['Idealized: A_vo → ∞, r_i → ∞, r_o → 0', 'Linear negative feedback: v_P ≈ v_N (virtual short), i_P ≈ i_N ≈ 0 (virtual open)', 'Virtual short fails at saturation or with open-loop/positive feedback'],
        ['理想化：A_vo → ∞、r_i → ∞、r_o → 0', '線形・負帰還：v_P ≈ v_N（仮想短絡）、i_P ≈ i_N ≈ 0（仮想開放）', '飽和・開ループ・正帰還では仮想短絡は成り立たない'],
        ['이상화: A_vo → ∞, r_i → ∞, r_o → 0', '선형·부궤환: v_P ≈ v_N(가상 단락), i_P ≈ i_N ≈ 0(가상 개방)', '포화·개루프·정귀환에서는 가상 단락이 성립하지 않음'],
      ),
    },
    {
      num: '2.3',
      title: loc('基本线性运放电路', 'Basic linear op-amp circuits', '基本線形演算増幅回路', '기본 선형 연산증폭 회로'),
      points: locList(
        ['2.3.1 同相放大电路与电压跟随器', '2.3.2 反相放大电路与“虚地”', '增益只由外部电阻比决定；输入、输出电阻是重要指标'],
        ['2.3.1 Non-inverting amplifier and voltage follower', '2.3.2 Inverting amplifier and virtual ground', 'Gain depends only on external resistor ratios; input/output resistance matter'],
        ['2.3.1 非反転増幅回路とボルテージフォロワ', '2.3.2 反転増幅回路と仮想接地', '利得は外付け抵抗比で決まり、入力・出力抵抗が重要'],
        ['2.3.1 비반전 증폭 회로와 전압 팔로워', '2.3.2 반전 증폭 회로와 가상 접지', '이득은 외부 저항 비로 결정되며 입력·출력 저항이 중요'],
      ),
    },
    {
      num: '2.4',
      title: loc('同相与反相输入电路的其他应用', 'More applications of inverting / non-inverting inputs', '反転・非反転入力回路のその他の応用', '반전·비반전 입력 회로의 기타 응용'),
      points: locList(
        ['2.4.1 求差电路（差分/减法电路）', '2.4.2 仪用放大器（三运放结构）', '2.4.3 求和电路（反相加法器）', '2.4.4 积分电路与微分电路'],
        ['2.4.1 Difference (subtractor) circuit', '2.4.2 Instrumentation amplifier (three op-amps)', '2.4.3 Summing circuit (inverting summer)', '2.4.4 Integrator and differentiator'],
        ['2.4.1 差動（減算）回路', '2.4.2 計装増幅器（3 オペアンプ）', '2.4.3 加算回路（反転加算器）', '2.4.4 積分回路と微分回路'],
        ['2.4.1 차동(감산) 회로', '2.4.2 계측 증폭기(3연산증폭기)', '2.4.3 가산 회로(반전 가산기)', '2.4.4 적분 회로와 미분 회로'],
      ),
    },
  ],
  figures: [
    {
      id: 'a2-symbol',
      title: loc('运放符号与开环参数', 'Op-amp symbol and open-loop parameters', '演算増幅器の記号と開ループ定数', '연산증폭기 기호와 개루프 파라미터'),
      tag: 'model',
      points: locList(
        ['同相输入端为 P（+），反相输入端为 N（−），输出端为 O。', '开环增益极高，A_vo ≥ 10^5；输入电阻很大，r_i ≥ 10^6 Ω；输出电阻很小，r_o ≤ 100 Ω。'],
        ['P is the non-inverting input (+), N the inverting input (−), O the output.', 'Open-loop gain is very high, A_vo ≥ 10^5; input resistance is large, r_i ≥ 10^6 Ω; output resistance is small, r_o ≤ 100 Ω.'],
        ['同相入力が P（+）、反転入力が N（−）、出力が O です。', '開ループ利得は非常に高く A_vo ≥ 10^5、入力抵抗は r_i ≥ 10^6 Ω、出力抵抗は r_o ≤ 100 Ω です。'],
        ['비반전 입력이 P(+), 반전 입력이 N(−), 출력이 O입니다.', '개루프 이득은 매우 커 A_vo ≥ 10^5, 입력 저항은 r_i ≥ 10^6 Ω, 출력 저항은 r_o ≤ 100 Ω입니다.'],
      ),
      formulas: [
        formula(String.raw`v_O=A_{vo}(v_P-v_N)`, '开环线性关系', 'Open-loop linear relation', '開ループ線形関係', '개루프 선형 관계'),
      ],
    },
    {
      id: 'a2-transfer',
      title: loc('电压传输特性与 ±V_OM 限幅', 'Voltage transfer characteristic and ±V_OM clipping', '電圧伝達特性と ±V_OM 制限', '전압 전달 특성과 ±V_OM 제한'),
      tag: 'curve',
      points: locList(
        ['在 |v_P − v_N| 很小时，v_O 与差值成正比，斜率为 A_vo。', '差值增大后输出进入正饱和 +V_OM 或负饱和 −V_OM，不再满足线性关系。', '分析时先按线性公式求输出，再检查是否超过 ±V_OM；一旦饱和，虚短失效。'],
        ['For tiny |v_P − v_N|, v_O is proportional to the difference with slope A_vo.', 'For larger differences the output saturates at +V_OM or −V_OM and is no longer linear.', 'Compute the ideal output first, then check ±V_OM; once saturated, the virtual short is gone.'],
        ['|v_P − v_N| が小さいとき v_O は差に比例し、傾きは A_vo です。', '差が大きくなると +V_OM または −V_OM で飽和し、線形関係は成り立ちません。', 'まず線形式で出力を求め ±V_OM と比較します。飽和すると仮想短絡は崩れます。'],
        ['|v_P − v_N|이 작을 때 v_O는 차이에 비례하고 기울기는 A_vo입니다.', '차이가 커지면 +V_OM 또는 −V_OM에서 포화되어 선형 관계가 깨집니다.', '먼저 선형식으로 출력을 구한 뒤 ±V_OM과 비교합니다. 포화되면 가상 단락이 사라집니다.'],
      ),
      formulas: [
        formula(String.raw`|v_O|\le V_{OM}`, '输出限幅', 'Output limit', '出力制限', '출력 제한'),
      ],
    },
    {
      id: 'a2-noninv',
      title: loc('同相比例运算电路', 'Non-inverting amplifier', '非反転増幅回路', '비반전 증폭 회로'),
      tag: 'circuit',
      points: locList(
        ['输入信号 v_i 直接加在同相端，所以 v_P = v_i。', '反馈网络 R_2、R_1 把输出电压分压送回反相端；虚短使 v_N = v_P = v_i。', '由 v_N = v_O·R_1/(R_1+R_2) 得 v_O = (1+R_2/R_1)v_i，输出与输入同相。', '理想输入电阻趋于无穷，输出电阻趋于 0。'],
        ['The input v_i drives the non-inverting input directly, so v_P = v_i.', 'The R_2–R_1 divider feeds a fraction of v_O back to the inverting input; virtual short gives v_N = v_P = v_i.', 'From v_N = v_O·R_1/(R_1+R_2), v_O = (1+R_2/R_1)v_i: the output is in phase with the input.', 'Ideal input resistance tends to infinity and output resistance to zero.'],
        ['入力 v_i を非反転入力に直接加えるので v_P = v_i です。', 'R_2・R_1 の分圧で出力を反転入力へ戻し、仮想短絡より v_N = v_P = v_i です。', 'v_N = v_O·R_1/(R_1+R_2) より v_O = (1+R_2/R_1)v_i となり、出力は入力と同相です。', '理想入力抵抗は無限大、出力抵抗は 0 に近づきます。'],
        ['입력 v_i를 비반전 입력에 직접 걸므로 v_P = v_i입니다.', 'R_2–R_1 분압이 출력을 반전 입력으로 되돌리며 가상 단락으로 v_N = v_P = v_i입니다.', 'v_N = v_O·R_1/(R_1+R_2)에서 v_O = (1+R_2/R_1)v_i이며 출력은 입력과 동상입니다.', '이상 입력 저항은 무한대, 출력 저항은 0으로 갑니다.'],
      ),
      formulas: [
        formula(String.raw`v_O=\left(1+\frac{R_2}{R_1}\right)v_i`, '同相比例增益', 'Non-inverting gain', '非反転利得', '비반전 이득'),
        formula(String.raw`R_i\to\infty,\qquad R_o\to0`, '理想输入/输出电阻', 'Ideal input/output resistance', '理想入力・出力抵抗', '이상 입력·출력 저항'),
      ],
    },
    {
      id: 'a2-follower',
      title: loc('电压跟随器', 'Voltage follower', 'ボルテージフォロワ', '전압 팔로워'),
      tag: 'circuit',
      points: locList(
        ['令 R_2 = 0、R_1 开路（输出直接接回反相端），同相放大电路变为电压跟随器。', 'v_O = v_N ≈ v_P = v_i，电压增益约为 1。', '输入电阻极高、输出电阻极低，常用作级间缓冲和阻抗变换。'],
        ['Setting R_2 = 0 and opening R_1 (output tied directly to the inverting input) turns the non-inverting amplifier into a follower.', 'v_O = v_N ≈ v_P = v_i: voltage gain is about 1.', 'Very high input resistance and very low output resistance make it a buffer / impedance transformer.'],
        ['R_2 = 0、R_1 を開放（出力を反転入力へ直結）するとボルテージフォロワになります。', 'v_O = v_N ≈ v_P = v_i で、電圧利得はほぼ 1 です。', '入力抵抗が非常に高く出力抵抗が非常に低いので、バッファやインピーダンス変換に使います。'],
        ['R_2 = 0, R_1을 개방(출력을 반전 입력에 직결)하면 전압 팔로워가 됩니다.', 'v_O = v_N ≈ v_P = v_i로 전압 이득은 약 1입니다.', '입력 저항이 매우 높고 출력 저항이 매우 낮아 완충기와 임피던스 변환에 쓰입니다.'],
      ),
      formulas: [
        formula(String.raw`v_O=v_N\approx v_P=v_i,\qquad A_{vf}\approx1`, '跟随器电压关系', 'Follower relation', 'フォロワの関係', '팔로워 관계'),
      ],
    },
    {
      id: 'a2-inverting',
      title: loc('反相比例运算电路', 'Inverting amplifier', '反転増幅回路', '반전 증폭 회로'),
      tag: 'circuit',
      points: locList(
        ['同相端接地，输入经 R_1 接反相端，R_2 从输出引回反相端形成负反馈。', '虚短且 v_P = 0，因此反相端是“虚地” v_N ≈ 0；虚断使 i_1 = i_2。', '由 (v_i − 0)/R_1 = (0 − v_O)/R_2 得 v_O = −(R_2/R_1)v_i。', '输入电阻等于 R_1（不是无穷大），输出电阻约为 0。'],
        ['The non-inverting input is grounded; the input feeds the inverting node through R_1 and R_2 returns from the output.', 'Virtual short with v_P = 0 makes the inverting node a virtual ground v_N ≈ 0; virtual open gives i_1 = i_2.', '(v_i − 0)/R_1 = (0 − v_O)/R_2 yields v_O = −(R_2/R_1)v_i.', 'Input resistance equals R_1 (not infinite), output resistance is about zero.'],
        ['非反転入力を接地し、入力は R_1 を通して反転入力へ、R_2 は出力から反転入力へ戻します。', '仮想短絡と v_P = 0 より反転入力は仮想接地 v_N ≈ 0、仮想開放より i_1 = i_2 です。', '(v_i − 0)/R_1 = (0 − v_O)/R_2 から v_O = −(R_2/R_1)v_i を得ます。', '入力抵抗は R_1（無限大ではない）、出力抵抗はほぼ 0 です。'],
        ['비반전 입력을 접지하고 입력은 R_1을 통해 반전 입력으로, R_2는 출력에서 반전 입력으로 되돌립니다.', '가상 단락과 v_P = 0으로 반전 입력은 가상 접지 v_N ≈ 0, 가상 개방으로 i_1 = i_2입니다.', '(v_i − 0)/R_1 = (0 − v_O)/R_2에서 v_O = −(R_2/R_1)v_i를 얻습니다.', '입력 저항은 R_1(무한대 아님), 출력 저항은 약 0입니다.'],
      ),
      formulas: [
        formula(String.raw`v_O=-\frac{R_2}{R_1}v_i`, '反相比例增益', 'Inverting gain', '反転利得', '반전 이득'),
        formula(String.raw`R_i=R_1,\qquad R_o=0`, '输入/输出电阻', 'Input/output resistance', '入力・出力抵抗', '입력·출력 저항'),
      ],
    },
    {
      id: 'a2-difference',
      title: loc('求差（减法）运算电路', 'Difference (subtractor) circuit', '差動（減算）回路', '차동(감산) 회로'),
      tag: 'circuit',
      points: locList(
        ['v_i2 经 R_2 接同相端 P，R_3 由 P 接地分压；v_i1 经 R_1 接反相端 N，R_4 为反馈电阻。', '当 R_4 = R_3、R_1 = R_2 时，电路只放大两个输入的差值：v_O = (R_4/R_1)(v_i2 − v_i1)。', '差模增益 A_vd = R_4/R_1；电阻失配会使共模分量不能被抵消。'],
        ['v_i2 feeds the non-inverting node P through R_2 with R_3 to ground; v_i1 feeds the inverting node N through R_1 with R_4 as feedback.', 'With R_4 = R_3 and R_1 = R_2, only the difference is amplified: v_O = (R_4/R_1)(v_i2 − v_i1).', 'Differential gain A_vd = R_4/R_1; resistor mismatch leaks common-mode signals into the output.'],
        ['v_i2 は R_2 を通して同相入力 P へ、R_3 は P から接地へ。v_i1 は R_1 を通して反転入力 N へ、R_4 が帰還抵抗です。', 'R_4 = R_3、R_1 = R_2 のとき差だけを増幅し、v_O = (R_4/R_1)(v_i2 − v_i1) となります。', '差動利得 A_vd = R_4/R_1。抵抗の不一致は同相成分の漏れを生みます。'],
        ['v_i2는 R_2를 통해 비반전 입력 P로, R_3는 P에서 접지로 갑니다. v_i1은 R_1을 통해 반전 입력 N으로, R_4가 귀환 저항입니다.', 'R_4 = R_3, R_1 = R_2이면 차이만 증폭하여 v_O = (R_4/R_1)(v_i2 − v_i1)입니다.', '차동 이득 A_vd = R_4/R_1이며 저항 불일치는 동상 성분 누설을 만듭니다.'],
      ),
      formulas: [
        formula(String.raw`v_O=\frac{R_4}{R_1}(v_{i2}-v_{i1})\quad(R_4=R_3,\ R_1=R_2)`, '求差输出', 'Difference output', '差動出力', '차동 출력'),
        formula(String.raw`A_{vd}=\frac{v_O}{v_{i2}-v_{i1}}=\frac{R_4}{R_1}`, '差模增益', 'Differential gain', '差動利得', '차동 이득'),
      ],
    },
    {
      id: 'a2-instrumentation',
      title: loc('三运放仪用放大器', 'Three-op-amp instrumentation amplifier', '3 オペアンプ計装増幅器', '3연산증폭기 계측 증폭기'),
      tag: 'circuit',
      points: locList(
        ['A_1、A_2 构成同相输入缓冲级，R_1 跨接在两个反相端之间，R_2 分别从各自输出引回反相端。', '虚短使 R_1 两端电压等于 v_1 − v_2，因此 i_R1 = (v_1 − v_2)/R_1。', 'A_3 与 R_3、R_4 构成求差级，把双端输出变为单端输出 v_O。', '输入电阻极高，增益由 R_4/R_3 和 1 + 2R_2/R_1 共同决定。'],
        ['A_1 and A_2 form a non-inverting input buffer; R_1 bridges the two inverting nodes and R_2 returns from each output.', 'Virtual short puts v_1 − v_2 across R_1, so i_R1 = (v_1 − v_2)/R_1.', 'A_3 with R_3 and R_4 forms a difference stage that converts the differential output to a single-ended v_O.', 'Input resistance is extremely high; gain is set by both R_4/R_3 and 1 + 2R_2/R_1.'],
        ['A_1・A_2 が非反転入力のバッファ段を作り、R_1 が 2 つの反転入力間に、R_2 が各出力から反転入力へ戻ります。', '仮想短絡より R_1 の両端電圧は v_1 − v_2 で、i_R1 = (v_1 − v_2)/R_1 です。', 'A_3 と R_3・R_4 が差動段を作り、差動出力を単端出力 v_O に変換します。', '入力抵抗は非常に高く、利得は R_4/R_3 と 1 + 2R_2/R_1 で決まります。'],
        ['A_1, A_2가 비반전 입력 완충단을 이루고 R_1이 두 반전 입력 사이에, R_2가 각 출력에서 반전 입력으로 되돌아갑니다.', '가상 단락으로 R_1 양단 전압은 v_1 − v_2이며 i_R1 = (v_1 − v_2)/R_1입니다.', 'A_3와 R_3, R_4가 차동단을 이루어 차동 출력을 단일 출력 v_O로 바꿉니다.', '입력 저항은 매우 높고 이득은 R_4/R_3와 1 + 2R_2/R_1로 정해집니다.'],
      ),
      formulas: [
        formula(String.raw`A_v=\frac{v_O}{v_1-v_2}=-\frac{R_4}{R_3}\left(1+\frac{2R_2}{R_1}\right)`, '仪用放大器增益（按图示输入极性）', 'Instrumentation amplifier gain (per shown polarity)', '計装増幅器の利得（図の極性）', '계측 증폭기 이득(그림 극성 기준)'),
      ],
    },
    {
      id: 'a2-summing',
      title: loc('反相求和（加法）运算电路', 'Inverting summing amplifier', '反転加算回路', '반전 가산 증폭 회로'),
      tag: 'circuit',
      points: locList(
        ['两路输入 v_i1、v_i2 分别经 R_1、R_2 汇入反相端 N；R_3 从输出接回 N。', 'N 点是虚地，各输入支路电流互不影响，在 N 点相加后全部流过 R_3。', 'v_O = −[(R_3/R_1)v_i1 + (R_3/R_2)v_i2]；若 R_1 = R_2 = R_3，则 −v_O = v_i1 + v_i2。', '再串接一级反相器即可得到同相加法输出 v_O = v_i1 + v_i2。'],
        ['Inputs v_i1 and v_i2 feed the inverting node N through R_1 and R_2; R_3 returns from the output.', 'N is a virtual ground, so the input currents do not interact and add at N before flowing through R_3.', 'v_O = −[(R_3/R_1)v_i1 + (R_3/R_2)v_i2]; with R_1 = R_2 = R_3, −v_O = v_i1 + v_i2.', 'A second inverting stage then gives the non-inverting sum v_O = v_i1 + v_i2.'],
        ['2 つの入力 v_i1・v_i2 が R_1・R_2 を通して反転入力 N へ集まり、R_3 が出力から戻ります。', 'N は仮想接地なので各入力電流は干渉せず、N で加算されて R_3 を流れます。', 'v_O = −[(R_3/R_1)v_i1 + (R_3/R_2)v_i2]。R_1 = R_2 = R_3 なら −v_O = v_i1 + v_i2 です。', 'もう一段反転回路を続けると非反転の和 v_O = v_i1 + v_i2 が得られます。'],
        ['두 입력 v_i1, v_i2가 R_1, R_2를 통해 반전 입력 N으로 모이고 R_3가 출력에서 되돌아갑니다.', 'N은 가상 접지라 입력 전류가 서로 간섭하지 않고 N에서 더해져 R_3로 흐릅니다.', 'v_O = −[(R_3/R_1)v_i1 + (R_3/R_2)v_i2]. R_1 = R_2 = R_3이면 −v_O = v_i1 + v_i2입니다.', '반전단을 하나 더 이으면 비반전 합 v_O = v_i1 + v_i2를 얻습니다.'],
      ),
      formulas: [
        formula(String.raw`-v_O=\frac{R_3}{R_1}v_{i1}+\frac{R_3}{R_2}v_{i2}`, '反相加法输出', 'Inverting summer output', '反転加算出力', '반전 가산 출력'),
        formula(String.raw`R_1=R_2=R_3\Rightarrow -v_O=v_{i1}+v_{i2}`, '等电阻时', 'Equal-resistor case', '等抵抗の場合', '저항이 같을 때'),
      ],
    },
    {
      id: 'a2-integrator',
      title: loc('反相积分运算电路', 'Inverting integrator', '反転積分回路', '반전 적분 회로'),
      tag: 'circuit',
      points: locList(
        ['输入经 R 接反相端，反馈元件为电容 C；同相端接地。', '虚地使 i_1 = v_i/R 全部对 C 充电；设电容初始电压为零，v_C = (1/C)∫i_2 dt。', 'v_N = v_C = (1/C)∫(v_i/R)dt，因 v_O = −v_C，得 v_O = −(1/RC)∫v_i dt。', '输入为阶跃电压 V 时，输出是斜率为 −V/(RC) 的线性下降电压；输入方波则输出三角波。'],
        ['The input feeds the inverting node through R and C is the feedback element; the non-inverting input is grounded.', 'The virtual ground makes i_1 = v_i/R charge C entirely; with zero initial capacitor voltage, v_C = (1/C)∫i_2 dt.', 'v_N = v_C, and v_O = −v_C, hence v_O = −(1/RC)∫v_i dt.', 'A step input V produces a linear ramp of slope −V/(RC); a square wave gives a triangular wave.'],
        ['入力は R を通して反転入力へ、帰還素子はコンデンサ C、非反転入力は接地です。', '仮想接地により i_1 = v_i/R がすべて C を充電します。初期電圧 0 では v_C = (1/C)∫i_2 dt です。', 'v_N = v_C と v_O = −v_C より v_O = −(1/RC)∫v_i dt となります。', 'ステップ入力 V では傾き −V/(RC) の直線、方形波では三角波が出ます。'],
        ['입력은 R을 통해 반전 입력으로, 귀환 소자는 커패시터 C, 비반전 입력은 접지입니다.', '가상 접지로 i_1 = v_i/R가 모두 C를 충전합니다. 초기 전압이 0이면 v_C = (1/C)∫i_2 dt입니다.', 'v_N = v_C이고 v_O = −v_C이므로 v_O = −(1/RC)∫v_i dt입니다.', '계단 입력 V에는 기울기 −V/(RC)의 직선이, 구형파에는 삼각파가 출력됩니다.'],
      ),
      formulas: [
        formula(String.raw`v_O=-\frac{1}{RC}\int v_i\,dt+v_O(0)`, '积分输出', 'Integrator output', '積分出力', '적분 출력'),
        formula(String.raw`v_i=V\ \text{(阶跃)}\ \Rightarrow\ v_O=-\frac{V}{RC}t`, '阶跃响应', 'Step response', 'ステップ応答', '계단 응답'),
      ],
    },
    {
      id: 'a2-differentiator',
      title: loc('反相微分运算电路', 'Inverting differentiator', '反転微分回路', '반전 미분 회로'),
      tag: 'circuit',
      points: locList(
        ['把积分电路的 R 与 C 互换：输入经 C 接反相端，反馈元件为 R。', '电容电流 i_1 = C·dv_i/dt 全部流过反馈电阻 R，v_O = −i_1 R。', '得 v_O = −RC·dv_i/dt，输出与输入的变化率成正比且反相。', '输入为阶跃上升沿时，输出出现负的尖峰；下降沿对应正尖峰。'],
        ['Swap R and C in the integrator: the input feeds the inverting node through C and R is the feedback element.', 'The capacitor current i_1 = C·dv_i/dt flows entirely through R, so v_O = −i_1 R.', 'Hence v_O = −RC·dv_i/dt: the output is proportional to the input slope and inverted.', 'A rising step gives a negative spike; a falling step gives a positive spike.'],
        ['積分回路の R と C を入れ替えます。入力は C を通して反転入力へ、帰還素子は R です。', 'コンデンサ電流 i_1 = C·dv_i/dt がすべて R を流れ、v_O = −i_1 R です。', 'したがって v_O = −RC·dv_i/dt となり、出力は入力の変化率に比例して反転します。', '立ち上がりステップでは負のスパイク、立ち下がりでは正のスパイクが出ます。'],
        ['적분 회로의 R과 C를 바꿉니다. 입력은 C를 통해 반전 입력으로, 귀환 소자는 R입니다.', '커패시터 전류 i_1 = C·dv_i/dt가 모두 R을 흘러 v_O = −i_1 R입니다.', '따라서 v_O = −RC·dv_i/dt로 출력은 입력 변화율에 비례하며 반전됩니다.', '상승 계단에서는 음의 스파이크, 하강 계단에서는 양의 스파이크가 나옵니다.'],
      ),
      formulas: [
        formula(String.raw`v_O=-RC\frac{dv_i}{dt}`, '微分输出', 'Differentiator output', '微出力', '미분 출력'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`v_O=A_{vo}(v_P-v_N)`, '线性区开环关系；输出受 |v_O| ≤ V_OM 限制', 'Linear open-loop relation; |v_O| ≤ V_OM', '線形領域の開ループ関係；|v_O| ≤ V_OM', '선형 영역 개루프 관계; |v_O| ≤ V_OM'),
    formula(String.raw`v_P\approx v_N,\qquad i_P\approx i_N\approx0`, '负反馈且线性区：虚短、虚断', 'Negative feedback, linear region: virtual short/open', '負帰還・線形領域：仮想短絡・仮想開放', '부궤환·선형 영역: 가상 단락·가상 개방'),
    formula(String.raw`v_O=\left(1+\frac{R_2}{R_1}\right)v_i`, '同相比例电路', 'Non-inverting amplifier', '非反転増幅回路', '비반전 증폭 회로'),
    formula(String.raw`v_O=-\frac{R_2}{R_1}v_i`, '反相比例电路', 'Inverting amplifier', '反転増幅回路', '반전 증폭 회로'),
    formula(String.raw`v_O=\frac{R_4}{R_1}(v_{i2}-v_{i1})\quad(R_4=R_3,\ R_1=R_2)`, '求差电路', 'Difference circuit', '差動回路', '차동 회로'),
    formula(String.raw`A_v=\frac{v_O}{v_1-v_2}=-\frac{R_4}{R_3}\left(1+\frac{2R_2}{R_1}\right)`, '仪用放大器', 'Instrumentation amplifier', '計装増幅器', '계측 증폭기'),
    formula(String.raw`-v_O=\frac{R_3}{R_1}v_{i1}+\frac{R_3}{R_2}v_{i2}`, '反相求和电路', 'Inverting summer', '反転加算回路', '반전 가산 회로'),
    formula(String.raw`v_O=-\frac{1}{RC}\int v_i\,dt`, '积分电路', 'Integrator', '積分回路', '적분 회로'),
    formula(String.raw`v_O=-RC\frac{dv_i}{dt}`, '微分电路', 'Differentiator', '微分回路', '미분 회로'),
  ],
  examples: [
    {
      title: loc('同相放大电路的闭环指标', 'Closed-loop metrics of a non-inverting amplifier', '非反転増幅回路の閉ループ指標', '비반전 증폭 회로의 폐루프 지표'),
      problem: loc(
        '同相比例电路中 R_1 = 1 kΩ、R_2 = 100 kΩ，输入 v_i = 10 mV。求闭环电压增益与输出电压。',
        'In a non-inverting amplifier R_1 = 1 kΩ and R_2 = 100 kΩ, with v_i = 10 mV. Find the closed-loop gain and output voltage.',
        '非反転増幅回路で R_1 = 1 kΩ、R_2 = 100 kΩ、入力 v_i = 10 mV のとき、閉ループ利得と出力電圧を求めよ。',
        '비반전 증폭 회로에서 R_1 = 1 kΩ, R_2 = 100 kΩ, 입력 v_i = 10 mV일 때 폐루프 이득과 출력 전압을 구하라.',
      ),
      steps: [
        {
          text: loc('先确认电路处于线性区：用虚短 v_N ≈ v_P = v_i，且 i_P ≈ i_N ≈ 0。', 'Assume linear operation: virtual short gives v_N ≈ v_P = v_i and virtual open gives i_P ≈ i_N ≈ 0.', '線形領域と仮定します。仮想短絡より v_N ≈ v_P = v_i、仮想開放より i_P ≈ i_N ≈ 0 です。', '선형 영역이라 가정합니다. 가상 단락으로 v_N ≈ v_P = v_i, 가상 개방으로 i_P ≈ i_N ≈ 0입니다.'),
          tex: String.raw`v_N=v_O\frac{R_1}{R_1+R_2}=v_i`,
        },
        {
          text: loc('整理得到同相比例增益，再代入电阻值。', 'Solve for the non-inverting gain and substitute the resistor values.', '非反転利得を求めて抵抗値を代入します。', '비반전 이득을 정리하고 저항값을 대입합니다.'),
          tex: String.raw`A_{vf}=1+\frac{R_2}{R_1}=1+\frac{100}{1}=101`,
        },
        {
          text: loc('核对输出是否超过运放限幅 ±V_OM。', 'Check that the output stays within ±V_OM.', '出力が ±V_OM 以内か確認します。', '출력이 ±V_OM 안에 있는지 확인합니다.'),
          tex: String.raw`v_O=A_{vf}v_i=101\times10\,\mathrm{mV}=1.01\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`A_{vf}=101,\qquad v_O=1.01\,\mathrm{V}`,
    },
    {
      title: loc('反相电路与虚地', 'Inverting amplifier and virtual ground', '反転回路と仮想接地', '반전 회로와 가상 접지'),
      problem: loc(
        '反相比例电路 R_1 = 10 kΩ、R_2 = 47 kΩ，v_i = 1.5 V。求输出电压、输入电阻；若输出限幅为 ±10 V，输出实际为多少？',
        'An inverting amplifier has R_1 = 10 kΩ, R_2 = 47 kΩ and v_i = 1.5 V. Find the ideal output and input resistance; if the output clips at ±10 V, what is the actual output?',
        '反転増幅回路で R_1 = 10 kΩ、R_2 = 47 kΩ、v_i = 1.5 V のとき、理想出力と入力抵抗を求めよ。出力が ±10 V で制限される場合の実際の出力は？',
        '반전 증폭 회로에서 R_1 = 10 kΩ, R_2 = 47 kΩ, v_i = 1.5 V일 때 이상 출력과 입력 저항을 구하라. 출력이 ±10 V에서 제한되면 실제 출력은?',
      ),
      steps: [
        {
          text: loc('同相端接地使反相端成为虚地，R_1 上的电流全部流过 R_2。', 'Grounded non-inverting input makes the inverting node a virtual ground; all current in R_1 flows through R_2.', '非反転入力が接地されているので反転入力は仮想接地となり、R_1 の電流はすべて R_2 を流れます。', '비반전 입력이 접지되어 반전 입력이 가상 접지가 되고 R_1의 전류가 모두 R_2로 흐릅니다.'),
          tex: String.raw`v_O=-\frac{R_2}{R_1}v_i=-\frac{47}{10}\times1.5=-7.05\,\mathrm{V}`,
        },
        {
          text: loc('输入电阻等于 R_1；输出未超过 10 V，因此仍在线性区，虚短成立。', 'Input resistance equals R_1; the output is within 10 V, so the circuit stays linear and the virtual short holds.', '入力抵抗は R_1 に等しく、出力は 10 V 以内なので線形領域のままです。', '입력 저항은 R_1이고 출력이 10 V 안이므로 선형 영역이며 가상 단락이 성립합니다.'),
          tex: String.raw`R_i=R_1=10\,\mathrm{k\Omega},\qquad v_O=-7.05\,\mathrm{V}\ (\text{未限幅})`,
        },
      ],
      answerTex: String.raw`v_O=-7.05\,\mathrm{V},\qquad R_i=10\,\mathrm{k\Omega}`,
    },
    {
      title: loc('积分电路与方波—三角波变换', 'Integrator: square wave to triangle wave', '積分回路：方形波から三角波へ', '적분 회로: 구형파에서 삼각파로'),
      problem: loc(
        '积分电路 R = 10 kΩ、C = 1 μF，输入为 ±4 V、400 Hz 方波。求时间常数与输出三角波的峰峰值。',
        'An integrator has R = 10 kΩ and C = 1 μF, driven by a ±4 V, 400 Hz square wave. Find the time constant and the output triangle peak-to-peak amplitude.',
        '積分回路で R = 10 kΩ、C = 1 μF、入力が ±4 V・400 Hz の方形波です。時定数と出力三角波の峰々値を求めよ。',
        '적분 회로에서 R = 10 kΩ, C = 1 μF이고 입력이 ±4 V, 400 Hz 구형파입니다. 시상수와 출력 삼각파의 피크 간 진폭을 구하라.',
      ),
      steps: [
        {
          text: loc('积分时间常数 RC。', 'Integrator time constant RC.', '積分時定数 RC を求めます。', '적분 시상수 RC를 구합니다.'),
          tex: String.raw`RC=10^4\times10^{-6}=10\,\mathrm{ms}`,
        },
        {
          text: loc('方波半周期内输入近似恒定，输出线性变化；半周期 T/2 = 1/(2f)。', 'During each half-period the input is nearly constant, so the output ramps linearly; T/2 = 1/(2f).', '方形波の半周期では入力がほぼ一定なので出力は直線的に変化します。T/2 = 1/(2f) です。', '구형파 반주기 동안 입력이 거의 일정하므로 출력은 직선적으로 변합니다. T/2 = 1/(2f)입니다.'),
          tex: String.raw`\Delta v_O=\frac{V}{RC}\cdot\frac{T}{2}=\frac{4}{10\,\mathrm{ms}}\times1.25\,\mathrm{ms}=0.5\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`RC=10\,\mathrm{ms},\qquad \Delta v_{O(\mathrm{pp})}\approx0.5\,\mathrm{V}`,
    },
  ],
};

export default lecture;
