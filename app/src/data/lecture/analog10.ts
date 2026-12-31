import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-10',
  focus: loc(
    '用运放构成有源滤波电路（一阶与二阶 VCVS 低通、高通、带通、带阻），掌握 RC 桥式正弦波振荡的相位与幅值条件，并分析电压比较器、方波与锯齿波产生电路。',
    'Build active filters with op-amps (first- and second-order VCVS low-pass, high-pass, band-pass, band-stop), master phase/amplitude conditions of the Wien bridge oscillator, and analyze comparators, square-wave and sawtooth generators.',
    '演算増幅器で有源フィルタ（1 次・2 次 VCVS の低域・高域・帯域通過・帯域阻止）を構成し、RC ブリッジ正弦波発振の位相・振幅条件、電圧比較器、方形波・のこぎり波発生回路を解析します。',
    '연산증폭기로 유효 필터(1차·2차 VCVS 저역·고역·대역통과·대역저지)를 구성하고, RC 브리지 정현파 발진의 위상·진폭 조건, 전압 비교기, 구형파·톱니파 발생 회로를 해석합니다.',
  ),
  outline: [
    {
      num: '10.1',
      title: loc('滤波电路的基本概念与分类', 'Filter fundamentals and classification', 'フィルタ回路の基本概念と分類', '필터 회로의 기본 개념과 분류'),
      points: locList(
        ['滤波器使有用频率信号通过而抑制或衰减无用频率信号；由有源器件构成的称为有源滤波器。', '传递函数 A(s) = V_o(s)/V_i(s)，令 s = jω 得频率响应；按通带位置分为低通、高通、带通、带阻。', '实际滤波器通带与阻带之间有过渡带；阶数越高，过渡带越陡，每阶提供约 −20 dB/十倍频程的衰减斜率。'],
        ['A filter passes wanted frequencies and attenuates unwanted ones; filters using active devices are active filters.', 'Transfer function A(s) = V_o(s)/V_i(s); setting s = jω gives the frequency response; by passband location: low-pass, high-pass, band-pass, band-stop.', 'Practical filters have a transition band; higher order gives steeper roll-off, each order contributing about −20 dB/decade.'],
        ['フィルタは有用な周波数を通し、不要な周波数を抑圧・減衰します。能動素子を用いるものを有源フィルタといいます。', '伝達関数 A(s) = V_o(s)/V_i(s) に s = jω を代入して周波数応答を得ます。通過帯域の位置で低域・高域・帯域通過・帯域阻止に分けます。', '実際のフィルタには遷移帯域があり、次数が高いほど急峻になります。1 次あたり約 −20 dB/十倍頻の減衰です。'],
        ['필터는 유용한 주파수를 통과시키고 불필요한 주파수를 억제·감쇠합니다. 능동 소자를 쓰는 것을 유효 필터라 합니다.', '전달 함수 A(s) = V_o(s)/V_i(s)에 s = jω를 대입해 주파수 응답을 얻습니다. 통과대역 위치에 따라 저역·고역·대역통과·대역저지로 나눕니다.', '실제 필터에는 천이대역이 있고 차수가 높을수록 급격합니다. 1차마다 약 −20 dB/10배주파 감쇠입니다.'],
      ),
    },
    {
      num: '10.2',
      title: loc('一阶有源滤波电路', 'First-order active filters', '1 次有源フィルタ回路', '1차 유효 필터 회로'),
      points: locList(
        ['一阶低通：v_I 经 R 接同相端 P，C 由 P 接地；反相端经 R_1 接地、经 R_f 接输出，构成同相比例放大。', '传递函数 A(s) = A_0/(1+s/ω_c)，其中 A_0 = 1+R_f/R_1，特征角频率 ω_c = 1/(RC)；幅频响应 A(jω) = A_0/√(1+(ω/ω_c)²)。', '一阶高通：把 R 与 C 互换（C 串联、R 对地）；通带外衰减斜率只有 −20 dB/十倍频程，适用于滤波要求不高的场合。', '有源滤波优点：不用电感、体积小、可同时放大；缺点：受运放带宽限制，高频性能差，需要直流电源。'],
        ['First-order low-pass: v_I through R to P, C from P to ground; R_1 and R_f feed back to the inverting input as a non-inverting amplifier.', 'A(s) = A_0/(1+s/ω_c) with A_0 = 1+R_f/R_1 and ω_c = 1/(RC); magnitude A(jω) = A_0/√(1+(ω/ω_c)²).', 'First-order high-pass: swap R and C (C series, R to ground); stopband slope is only −20 dB/decade, adequate for modest filtering needs.', 'Active filters avoid inductors, are compact, and can amplify; drawbacks are limited high-frequency performance from op-amp bandwidth and the need for DC supplies.'],
        ['1 次低域：v_I は R を介して同相入力 P へ、C は P から接地。反相入力は R_1 で接地し R_f で出力へ戻す非反転増幅構成です。', 'A(s) = A_0/(1+s/ω_c)、A_0 = 1+R_f/R_1、ω_c = 1/(RC)。振幅は A(jω) = A_0/√(1+(ω/ω_c)²) です。', '1 次高域：R と C を入れ替えます（C 直列、R 接地）。阻止域の減衰は −20 dB/十倍頻のみで、要求の高くない用途に向きます。', '有源フィルタはインダクタ不要で小型、増幅も可能です。反面、演算増幅器の帯域で高周波特性が制限され、直流電源が必要です。'],
        ['1차 저역: v_I는 R을 통해 동상 입력 P로, C는 P에서 접지로; 반전 입력은 R_1로 접지하고 R_f로 출력에 궤환하는 비반전 증폭 구성입니다.', 'A(s) = A_0/(1+s/ω_c), A_0 = 1+R_f/R_1, ω_c = 1/(RC); 크기는 A(jω) = A_0/√(1+(ω/ω_c)²)입니다.', '1차 고역: R과 C를 바꿉니다(C 직렬, R 접지). 저지대역 감쇠는 −20 dB/10배주파에 불과해 요구가 높지 않은 곳에 적합합니다.', '유효 필터는 인덕터가 필요 없고 소형이며 증폭도 가능하지만 연산증폭기 대역으로 고주파 성능이 제한되고 직류 전원이 필요합니다.'],
      ),
    },
    {
      num: '10.3',
      title: loc('高阶有源滤波电路', 'Higher-order active filters', '高次有源フィルタ回路', '고차 유효 필터 회로'),
      points: locList(
        ['二阶 VCVS 低通：两级 R、C 网络加同相比例放大器，A(s) = A_VF/[1+(3−A_VF)sCR+(sCR)²]；令 A_0 = A_VF、Q = 1/(3−A_VF)、ω_c = 1/(RC)，得 A(s) = A_0ω_c²/(s²+(ω_c/Q)s+ω_c²)。', '稳定工作条件：3−A_VF > 0，即 A_VF < 3；Q 越大，ω/ω_c = 1 附近的峰化越明显。', '二阶高通：把低通中的 R、C 对换，A(s) = A_0s²/(s²+(ω_c/Q)s+ω_c²)；归一化幅频响应由 (ω_c/ω)² 与 (ω_c/(ωQ))² 决定。', '带通：可由低通与高通串联，要求 ω_L < ω_H；二阶 VCVS 带通 A(s) = A_VF sCR/[1+(3−A_VF)sCR+(sCR)²]，A_0 = A_VF/(3−A_VF)，ω_0 = 1/(RC)，Q = 1/(3−A_VF)。', '带阻：可由低通与高通并联，要求 ω_L > ω_H；常用双 T 选频网络加同相比例放大，双 T 参数为 R、R/2、C、C、2C。', 'n 阶巴特沃斯传递函数 A(jω) = A_0/√(1+(ω/ω_c)^(2n))（低通），n 为阶数，ω_c 为 3 dB 截止角频率；阶数越高越接近理想矩形。'],
        ['Second-order VCVS low-pass: two R–C sections plus a non-inverting gain stage, A(s) = A_VF/[1+(3−A_VF)sCR+(sCR)²]; with A_0 = A_VF, Q = 1/(3−A_VF), ω_c = 1/(RC), A(s) = A_0ω_c²/(s²+(ω_c/Q)s+ω_c²).', 'Stability requires 3−A_VF > 0, i.e. A_VF < 3; larger Q gives more peaking near ω/ω_c = 1.', 'Second-order high-pass: swap R and C, A(s) = A_0s²/(s²+(ω_c/Q)s+ω_c²); the normalized magnitude depends on (ω_c/ω)² and (ω_c/(ωQ))².', 'Band-pass: low-pass in series with high-pass, requiring ω_L < ω_H; the VCVS band-pass has A(s) = A_VF sCR/[1+(3−A_VF)sCR+(sCR)²], A_0 = A_VF/(3−A_VF), ω_0 = 1/(RC), Q = 1/(3−A_VF).', 'Band-stop: low-pass in parallel with high-pass, requiring ω_L > ω_H; the twin-T network (R, R/2, C, C, 2C) with a non-inverting amplifier is commonly used.', 'n-th order Butterworth low-pass: A(jω) = A_0/√(1+(ω/ω_c)^(2n)), where n is the order and ω_c the 3 dB cutoff; higher n approaches the ideal rectangle.'],
        ['2 次 VCVS 低域：2 段 R–C 回路と非反転増幅器で、A(s) = A_VF/[1+(3−A_VF)sCR+(sCR)²]。A_0 = A_VF、Q = 1/(3−A_VF)、ω_c = 1/(RC) とすると A(s) = A_0ω_c²/(s²+(ω_c/Q)s+ω_c²) です。', '安定条件は 3−A_VF > 0、すなわち A_VF < 3。Q が大きいほど ω/ω_c = 1 付近のピークが目立ちます。', '2 次高域：R と C を入れ替え A(s) = A_0s²/(s²+(ω_c/Q)s+ω_c²)。正規化振幅は (ω_c/ω)² と (ω_c/(ωQ))² で決まります。', '帯域通過：低域と高域を直列にし ω_L < ω_H が必要。2 次 VCVS 帯域通過は A(s) = A_VF sCR/[1+(3−A_VF)sCR+(sCR)²]、A_0 = A_VF/(3−A_VF)、ω_0 = 1/(RC)、Q = 1/(3−A_VF) です。', '帯域阻止：低域と高域を並列にし ω_L > ω_H が必要。R、R/2、C、C、2C の双 T 選周回路と非反転増幅器がよく使われます。', 'n 次バタワース低域：A(jω) = A_0/√(1+(ω/ω_c)^(2n))。n は次数、ω_c は 3 dB 遮断角周波数で、高次ほど理想矩形に近づきます。'],
        ['2차 VCVS 저역: 두 단 R–C 회로와 비반전 증폭기로 A(s) = A_VF/[1+(3−A_VF)sCR+(sCR)²]; A_0 = A_VF, Q = 1/(3−A_VF), ω_c = 1/(RC)이면 A(s) = A_0ω_c²/(s²+(ω_c/Q)s+ω_c²)입니다.', '안정 조건은 3−A_VF > 0, 즉 A_VF < 3입니다. Q가 클수록 ω/ω_c = 1 부근 피크가 커집니다.', '2차 고역: R과 C를 바꾸어 A(s) = A_0s²/(s²+(ω_c/Q)s+ω_c²); 정규화 크기는 (ω_c/ω)²와 (ω_c/(ωQ))²로 결정됩니다.', '대역통과: 저역과 고역을 직렬로 하며 ω_L < ω_H가 필요합니다. 2차 VCVS 대역통과는 A(s) = A_VF sCR/[1+(3−A_VF)sCR+(sCR)²], A_0 = A_VF/(3−A_VF), ω_0 = 1/(RC), Q = 1/(3−A_VF)입니다.', '대역저지: 저역과 고역을 병렬로 하며 ω_L > ω_H가 필요합니다. R, R/2, C, C, 2C의 쌍 T 선별 회로와 비반전 증폭기가 흔히 쓰입니다.', 'n차 버터워스 저역: A(jω) = A_0/√(1+(ω/ω_c)^(2n)); n은 차수, ω_c는 3 dB 차단 각주파수이며 차수가 높을수록 이상적 직사각형에 가깝습니다.'],
      ),
    },
    {
      num: '10.5',
      title: loc('正弦波振荡电路的振荡条件', 'Oscillation conditions of sine-wave oscillators', '正弦波発振回路の発振条件', '정현파 발진 회로의 발진 조건'),
      points: locList(
        ['振荡电路是正反馈放大电路：去掉输入信号后，若环路增益 AF = 1，输出仍能维持。', '振荡平衡条件：振幅平衡 A(ω)F(ω) = 1，相位平衡 φ_a(ω)+φ_f(ω) = 2nπ（正反馈）。', '起振条件：A(ω)F(ω) > 1，且满足相位平衡；起振信号来自器件内部噪声和电源接通扰动。', '稳幅环节使输出增大时 AF 由大于 1 回到 1，从而得到等幅正弦波。', '基本组成部分：放大电路、正反馈网络、选频网络（常与反馈网络合一）、稳幅环节。'],
        ['An oscillator is a positive-feedback amplifier: with the input removed, output persists if the loop gain AF = 1.', 'Steady oscillation: amplitude balance A(ω)F(ω) = 1 and phase balance φ_a(ω)+φ_f(ω) = 2nπ (positive feedback).', 'Start-up requires A(ω)F(ω) > 1 with the phase balance satisfied; oscillation builds from device noise and power-on disturbances.', 'Amplitude stabilization returns AF from above 1 to 1 as amplitude grows, yielding a constant-amplitude sine wave.', 'Basic blocks: amplifier, positive feedback network, frequency-selective network (often combined with feedback), and amplitude limiter.'],
        ['発振回路は正帰還増幅回路です。入力信号を取り除いても、ループ利得 AF = 1 なら出力が維持されます。', '発振平衡条件：振幅平衡 A(ω)F(ω) = 1、位相平衡 φ_a(ω)+φ_f(ω) = 2nπ（正帰還）。', '発振開始条件：A(ω)F(ω) > 1 かつ位相平衡。起振信号は素子内部雑音と電源投入時の揺らぎです。', '振幅安定回路は出力増大に伴い AF を 1 より大きい状態から 1 に戻し、等振幅正弦波を得ます。', '基本構成：増幅回路、正帰還回路網、選周回路網（帰還回路網と兼ねることが多い）、振幅安定回路。'],
        ['발진 회로는 정궤환 증폭 회로입니다. 입력을 제거해도 루프 이득 AF = 1이면 출력이 유지됩니다.', '발진 평형 조건: 진폭 평형 A(ω)F(ω) = 1, 위상 평형 φ_a(ω)+φ_f(ω) = 2nπ(정궤환).', '기동 조건: A(ω)F(ω) > 1이고 위상 평형을 만족해야 하며, 기동 신호는 소자 내부 잡음과 전원 투입 교란입니다.', '진폭 안정 회로는 출력이 커지면 AF를 1보다 큰 상태에서 1로 되돌려 등진폭 정현파를 만듭니다.', '기본 구성: 증폭 회로, 정궤환망, 선별 회로망(궤환망과 겸하는 경우가 많음), 진폭 안정 회로.'],
      ),
    },
    {
      num: '10.6',
      title: loc('RC 正弦波振荡电路', 'RC sine-wave oscillators', 'RC 正弦波発振回路', 'RC 정현파 발진 회로'),
      points: locList(
        ['RC 桥式振荡电路：Z_1 为 R、C 串联，接在输出与同相端之间；Z_2 为 R、C 并联，接在同相端与地之间；R_f、R_1 构成同相比例放大。', '反馈系数 F_V = (sCR)/(1+3sCR+(sCR)²)；令 ω_0 = 1/(RC)，则 F_V = 1/[3+j(ω/ω_0−ω_0/ω)]。', '当 ω = ω_0 = 1/(RC)（f_0 = 1/(2πRC)）时，相移 φ_f = 0，幅值最大 F_Vmax = 1/3。', '放大电路增益 A_V = 1+R_f/R_1；满足 A_V = 3（F_V = 1/3）时振幅平衡 AF = 1，输出 f_0 = 1/(2πRC) 的正弦波。', '起振时需 A_V > 3；稳幅可用热敏电阻（R_f 功耗增大使阻值下降）或 JFET（漏源电阻随幅值增大）等非线性元件。', 'RC 桥式一般用于 1 MHz 以下；移相式用 3 节 RC 移相 180°，配合反相放大器的 180° 满足相位平衡。'],
        ['RC bridge oscillator: Z_1 (R and C in series) connects output to the non-inverting input; Z_2 (R and C in parallel) goes from that input to ground; R_f and R_1 set the non-inverting gain.', 'Feedback factor F_V = sCR/(1+3sCR+(sCR)²); with ω_0 = 1/(RC), F_V = 1/[3+j(ω/ω_0−ω_0/ω)].', 'At ω = ω_0 = 1/(RC) (f_0 = 1/(2πRC)), phase shift φ_f = 0 and magnitude peaks at F_Vmax = 1/3.', 'Amplifier gain A_V = 1+R_f/R_1; with A_V = 3 and F_V = 1/3 the amplitude balance AF = 1 holds and the output is a sine at f_0 = 1/(2πRC).', 'Start-up needs A_V > 3; amplitude control uses nonlinear elements such as a thermistor (R_f drops as its power rises) or a JFET (drain-source resistance rises with amplitude).', 'RC bridge oscillators are used below about 1 MHz; the phase-shift type uses three RC sections for 180° plus an inverting amplifier for the other 180°.'],
        ['RC ブリッジ発振回路：Z_1 は R と C の直列で出力と同相入力の間に、Z_2 は R と C の並列で同相入力と接地の間に接続し、R_f、R_1 で非反転増幅器を構成します。', '帰還率 F_V = sCR/(1+3sCR+(sCR)²)。ω_0 = 1/(RC) とすると F_V = 1/[3+j(ω/ω_0−ω_0/ω)] です。', 'ω = ω_0 = 1/(RC)（f_0 = 1/(2πRC)）で位相 φ_f = 0、振幅は最大 F_Vmax = 1/3 になります。', '増幅器利得 A_V = 1+R_f/R_1。A_V = 3、F_V = 1/3 で振幅平衡 AF = 1 となり、f_0 = 1/(2πRC) の正弦波を出力します。', '起振には A_V > 3 が必要です。振幅安定には熱敏抵抗（R_f の消費電力増で抵抗減）や JFET（振幅増でドレイン・ソース間抵抗増）などの非線形素子を使います。', 'RC ブリッジは約 1 MHz 以下に用います。移相式は 3 節 RC で 180° 移相し、反転増幅器の 180° と合わせて位相平衡を満たします。'],
        ['RC 브리지 발진 회로: Z_1은 R과 C 직렬로 출력과 동상 입력 사이에, Z_2는 R과 C 병렬로 동상 입력과 접지 사이에 연결하며 R_f, R_1로 비반전 증폭기를 구성합니다.', '궤환률 F_V = sCR/(1+3sCR+(sCR)²); ω_0 = 1/(RC)이면 F_V = 1/[3+j(ω/ω_0−ω_0/ω)]입니다.', 'ω = ω_0 = 1/(RC)(f_0 = 1/(2πRC))에서 위상 φ_f = 0이고 크기는 최대 F_Vmax = 1/3입니다.', '증폭기 이득 A_V = 1+R_f/R_1; A_V = 3, F_V = 1/3이면 진폭 평형 AF = 1이 되어 f_0 = 1/(2πRC)의 정현파를 출력합니다.', '기동에는 A_V > 3이 필요합니다. 진폭 안정에는 서미스터(R_f 소비전력 증가로 저항 감소)나 JFET(진폭 증가로 드레인-소스 저항 증가) 같은 비선형 소자를 씁니다.', 'RC 브리지는 약 1 MHz 이하에 쓰입니다. 위상천이형은 3절 RC로 180° 위상천이를 하고 반전 증폭기의 180°와 합쳐 위상 평형을 만족합니다.'],
      ),
    },
    {
      num: '10.7',
      title: loc('更高频率振荡电路（了解）', 'Higher-frequency oscillators (overview)', 'より高い周波数の発振回路（概要）', '더 높은 주파수 발진 회로(개요)'),
      points: locList(
        ['RC 正弦波振荡电路通常用于产生 1 MHz 以下的低频信号。', '更高频率的正弦波可用 LC 正弦波振荡电路或石英晶体振荡电路获得；LC 回路的选频与选频放大配合满足相位平衡条件。'],
        ['RC oscillators typically generate low-frequency signals below 1 MHz.', 'Higher frequencies use LC or quartz-crystal oscillators, where the resonant tank selects the frequency satisfying the phase-balance condition.'],
        ['RC 正弦波発振回路は一般に 1 MHz 以下の低周波信号に用います。', 'より高い周波数は LC 発振回路や水晶発振回路で得ます。LC 共振回路の選周と増幅段で位相平衡条件を満たします。'],
        ['RC 정현파 발진 회로는 보통 1 MHz 이하 저주파 신호에 사용합니다.', '더 높은 주파수는 LC 발진 회로나 수정 발진 회로로 얻으며, LC 공진 회로의 선별과 증폭단이 위상 평형 조건을 만족시킵니다.'],
      ),
    },
    {
      num: '10.8',
      title: loc('非正弦信号产生电路', 'Non-sinusoidal signal generators', '非正弦波発生回路', '비정현파 발생 회로'),
      points: locList(
        ['电压比较器：运放开环或正反馈工作，虚短不成立，输出只有高、低两个电平（±V_OM 或限幅值），常用于模拟—数字接口。', '单门限比较器：过零比较器以 0 为门限；门限不为零时把参考电压 V_REF 接到另一端（或经电阻网络），输出在 v_I 越过门限时翻转。', '迟滞比较器：正反馈使上门限 V_T+ 与下门限 V_T− 不同，回差 ΔV_T = V_T+ − V_T− 提高了抗干扰能力。', '方波产生电路：迟滞比较器加 R_f、C 充放电支路，输出经稳压管限幅为 ±V_Z；电容电压在 ±FV_Z 间充放电，F = R_2/(R_1+R_2)。', '方波周期 T_1 = T_2 = R_f C ln[(1+F)/(1−F)]，T = 2R_f C ln(1+2R_2/R_1)；改变充放电支路（如用二极管分开 R_f1、R_f2）可得到占空比可变的方波。', '锯齿波产生电路：同相输入迟滞比较器与反相积分器构成闭环，比较器输出经稳压管限幅为 ±V_Z；积分器反相输入端的 R_5、D 支路与 R_6 使充放电时间常数不同，输出锯齿波，门限 V_T± = ±(R_1/R_2)V_Z。'],
        ['Voltage comparator: the op-amp runs open-loop or with positive feedback, so virtual short does not hold and the output takes only two levels (±V_OM or clamped), often serving as an analog–digital interface.', 'Single-threshold comparator: a zero-crossing comparator uses 0 as threshold; for a nonzero threshold, V_REF feeds the other input (or a resistor network), and the output flips when v_I crosses it.', 'Hysteresis comparator: positive feedback makes the upper threshold V_T+ differ from the lower V_T−; the hysteresis ΔV_T = V_T+ − V_T− improves noise immunity.', 'Square-wave generator: a hysteresis comparator with R_f–C charging path and Zener-clamped output ±V_Z; the capacitor voltage swings between ±FV_Z with F = R_2/(R_1+R_2).', 'Square-wave period T_1 = T_2 = R_f C ln[(1+F)/(1−F)], T = 2R_f C ln(1+2R_2/R_1); steering the charge and discharge through separate resistors (R_f1, R_f2 with diodes) gives variable duty cycle.', 'Sawtooth generator: a non-inverting hysteresis comparator and an inverting integrator in a loop, with the comparator output clamped to ±V_Z; the R_5–D branch at the integrator input changes charge/discharge time constants, and thresholds are V_T± = ±(R_1/R_2)V_Z.'],
        ['電圧比較器：演算増幅器を開ループまたは正帰還で使い、仮想短絡は成立しません。出力は高・低 2 値（±V_OM または制限値）で、アナログ—ディジタル接口に使われます。', '単一しきい値比較器：過零比較器は 0 をしきい値とします。しきい値が零でない場合は V_REF を他方の入力（または抵抗網）に加え、v_I がしきい値を越えると出力が反転します。', 'ヒステリシス比較器：正帰還により上しきい値 V_T+ と下しきい値 V_T− が異なり、帰差 ΔV_T = V_T+ − V_T− が雑音耐性を高めます。', '方形波発生回路：ヒステリシス比較器に R_f、C の充放電枝路を加え、出力をツェナーで ±V_Z に制限します。コンデンサ電圧は ±FV_Z 間を充放電し、F = R_2/(R_1+R_2) です。', '方形波周期 T_1 = T_2 = R_f C ln[(1+F)/(1−F)]、T = 2R_f C ln(1+2R_2/R_1)。ダイオードで R_f1、R_f2 を分けるとデューティ比可変の方形波が得られます。', 'のこぎり波発生回路：非反転ヒステリシス比較器と反転積分器を閉ループにし、比較器出力を ±V_Z に制限します。積分器反転入力の R_5、D 枝路と R_6 で充放電時定数を変え、しきい値は V_T± = ±(R_1/R_2)V_Z です。'],
        ['전압 비교기: 연산증폭기를 개루프 또는 정궤환으로 사용해 가상 단락이 성립하지 않고 출력은 두 레벨(±V_OM 또는 제한값)만 가지며 아날로그-디지털 인터페이스에 쓰입니다.', '단일 문턱 비교기: 영점 비교기는 0을 문턱으로 합니다. 문턱이 0이 아니면 V_REF를 다른 입력(또는 저항망)에 가하고 v_I가 문턱을 넘을 때 출력이 뒤집힙니다.', '히스테리시스 비교기: 정궤환으로 상문턱 V_T+와 하문턱 V_T−가 달라지고 회차 ΔV_T = V_T+ − V_T−가 잡음 내성을 높입니다.', '구형파 발생 회로: 히스테리시스 비교기에 R_f, C 충방전 가지를 더하고 출력을 제너로 ±V_Z로 제한합니다. 커패시터 전압은 ±FV_Z 사이를 충방전하며 F = R_2/(R_1+R_2)입니다.', '구형파 주기 T_1 = T_2 = R_f C ln[(1+F)/(1−F)], T = 2R_f C ln(1+2R_2/R_1); 다이오드로 R_f1, R_f2를 분리하면 듀티비 가변 구형파를 얻습니다.', '톱니파 발생 회로: 비반전 히스테리시스 비교기와 반전 적분기를 폐루프로 하며 비교기 출력을 ±V_Z로 제한합니다. 적분기 반전 입력의 R_5, D 가지와 R_6가 충방전 시상수를 다르게 하고 문턱은 V_T± = ±(R_1/R_2)V_Z입니다.'],
      ),
    },
  ],
  figures: [
    {
      id: 'a10-first',
      title: loc('一阶有源低通与高通滤波电路', 'First-order active low-pass and high-pass filters', '1 次有源低域・高域フィルタ回路', '1차 유효 저역·고역 필터 회로'),
      tag: 'circuit',
      points: locList(
        ['左图低通：输入经 R 接同相端 P，C 由 P 接地，高频分量被 C 旁路；输出经 R_f、R_1 分压反馈到反相端，通带增益 A_0 = 1+R_f/R_1。', '右图高通：把 R、C 位置互换，输入经 C 接同相端，R 由同相端接地；低频分量被 C 隔断。', '两电路的特征角频率均为 ω_c = 1/(RC)；一阶电路在阻带的衰减斜率均为 −20 dB/十倍频程。', '同相比例放大提供高输入电阻和低输出电阻，且通带增益可通过 R_f、R_1 调节。'],
        ['Low-pass (left): input through R to P, C from P to ground shunts high frequencies; R_f and R_1 feed back to the inverting input, giving passband gain A_0 = 1+R_f/R_1.', 'High-pass (right): swap R and C; input through C to P and R from P to ground blocks low frequencies.', 'Both have characteristic frequency ω_c = 1/(RC) and a first-order stopband slope of −20 dB/decade.', 'The non-inverting amplifier provides high input resistance, low output resistance, and passband gain set by R_f and R_1.'],
        ['左図低域：入力を R を通して同相入力 P へ、C を P から接地して高周波を分流します。出力は R_f、R_1 の分圧で反相入力へ帰還し、通過帯域利得 A_0 = 1+R_f/R_1 です。', '右図高域：R と C を入れ替え、入力は C を通して同相入力へ、R を同相入力から接地します。低周波は C で遮断されます。', 'いずれも特徴角周波数 ω_c = 1/(RC)、阻止域の減衰傾斜は −20 dB/十倍頻です。', '非反転増幅器により入力抵抗が高く出力抵抗が低く、通過帯域利得は R_f、R_1 で調整できます。'],
        ['왼쪽 저역: 입력은 R을 통해 동상 입력 P로, C는 P에서 접지로 고주파를 분류합니다. 출력은 R_f, R_1 분압으로 반전 입력에 궤환하며 통과대역 이득 A_0 = 1+R_f/R_1입니다.', '오른쪽 고역: R과 C를 바꾸어 입력은 C를 통해 동상 입력으로, R은 동상 입력에서 접지로 갑니다. 저주파는 C에서 차단됩니다.', '두 회로 모두 특징 각주파수 ω_c = 1/(RC)이고 저지대역 감쇠 기울기는 −20 dB/10배주파입니다.', '비반전 증폭기로 입력 저항이 높고 출력 저항이 낮으며 통과대역 이득을 R_f, R_1로 조정합니다.'],
      ),
      formulas: [
        formula(String.raw`A(s)=\frac{A_0}{1+s/\omega_c},\qquad \omega_c=\frac{1}{RC},\qquad A_0=1+\frac{R_f}{R_1}`, '一阶低通传递函数', 'First-order low-pass transfer function', '1 次低域伝達関数', '1차 저역 전달 함수'),
        formula(String.raw`A(s)=\frac{A_0\,s}{s+\omega_c}`, '一阶高通传递函数', 'First-order high-pass transfer function', '1 次高域伝達関数', '1차 고역 전달 함수'),
      ],
    },
    {
      id: 'a10-second',
      title: loc('二阶 VCVS 有源低通与高通滤波电路', 'Second-order VCVS active low-pass and high-pass filters', '2 次 VCVS 有源低域・高域フィルタ回路', '2차 VCVS 유효 저역·고역 필터 회로'),
      tag: 'circuit',
      points: locList(
        ['低通：v_I 经两级 R 到同相端 P，C_2 由 P 接地，C_1 从中间节点 A 引回输出构成反馈；输出同时经 (A_VF−1)R_1 与 R_1 接成同相比例放大。', '低通传递函数 A(s) = A_VF/[1+(3−A_VF)sCR+(sCR)²]；A_0 = A_VF，Q = 1/(3−A_VF)，ω_c = 1/(RC)。', '高通：将低通中的 R 与 C 对换，两级 C 串联到同相端，两个 R 分别接地和从中间节点接输出；传递函数 A(s) = A_0s²/(s²+(ω_c/Q)s+ω_c²)。', '只有 A_VF < 3（3−A_VF > 0）电路才能稳定工作；A_VF 越接近 3，Q 越大，截止频率附近的谐振峰越高。'],
        ['Low-pass: v_I passes through two R sections to P, C_2 shunts P to ground, and C_1 feeds the output back to the midpoint A; the op-amp with (A_VF−1)R_1 and R_1 is a non-inverting amplifier.', 'Low-pass transfer function A(s) = A_VF/[1+(3−A_VF)sCR+(sCR)²]; A_0 = A_VF, Q = 1/(3−A_VF), ω_c = 1/(RC).', 'High-pass: swap R and C of the low-pass; two series C sections reach P, and two R sections go to ground and from the midpoint to the output; A(s) = A_0s²/(s²+(ω_c/Q)s+ω_c²).', 'The circuit is stable only for A_VF < 3 (3−A_VF > 0); as A_VF approaches 3, Q rises and peaking near cutoff increases.'],
        ['低域：v_I は 2 段の R を通して同相入力 P へ。C_2 は P から接地、C_1 は中間節点 A から出力へ帰還します。出力は (A_VF−1)R_1 と R_1 で非反転増幅を構成します。', '低域伝達関数 A(s) = A_VF/[1+(3−A_VF)sCR+(sCR)²]、A_0 = A_VF、Q = 1/(3−A_VF)、ω_c = 1/(RC)。', '高域：低域の R と C を入れ替え、2 段の C を直列に同相入力へ、2 つの R を接地と中間節点から出力へ接続します。A(s) = A_0s²/(s²+(ω_c/Q)s+ω_c²) です。', '安定動作には A_VF < 3（3−A_VF > 0）が必要です。A_VF が 3 に近づくほど Q が大きく、遮断周波数付近のピークが高くなります。'],
        ['저역: v_I는 두 단 R을 통해 동상 입력 P로; C_2는 P에서 접지, C_1은 중간 노드 A에서 출력으로 궤환합니다. 출력은 (A_VF−1)R_1과 R_1로 비반전 증폭을 이룹니다.', '저역 전달 함수 A(s) = A_VF/[1+(3−A_VF)sCR+(sCR)²]; A_0 = A_VF, Q = 1/(3−A_VF), ω_c = 1/(RC)입니다.', '고역: 저역의 R과 C를 바꾸어 두 C를 직렬로 동상 입력에, 두 R을 접지와 중간 노드에서 출력으로 연결합니다. A(s) = A_0s²/(s²+(ω_c/Q)s+ω_c²)입니다.', '안정 동작에는 A_VF < 3(3−A_VF > 0)이 필요합니다. A_VF가 3에 가까울수록 Q가 커져 차단 주파수 부근 피크가 높아집니다.'],
      ),
      formulas: [
        formula(String.raw`A(s)=\frac{A_{VF}}{1+(3-A_{VF})sCR+(sCR)^2},\quad Q=\frac{1}{3-A_{VF}},\quad \omega_c=\frac{1}{RC}`, '二阶低通', 'Second-order low-pass', '2 次低域', '2차 저역'),
        formula(String.raw`A(s)=\frac{A_0s^2}{s^2+(\omega_c/Q)s+\omega_c^2}`, '二阶高通', 'Second-order high-pass', '2 次高域', '2차 고역'),
        formula(String.raw`A_{VF}<3`, '稳定工作条件', 'Stability condition', '安定動作条件', '안정 동작 조건'),
      ],
    },
    {
      id: 'a10-band',
      title: loc('二阶 VCVS 带通与双 T 带阻滤波电路', 'Second-order VCVS band-pass and twin-T band-stop filters', '2 次 VCVS 帯域通過・双 T 帯域阻止フィルタ', '2차 VCVS 대역통과·쌍 T 대역저지 필터'),
      tag: 'circuit',
      points: locList(
        ['带通（左）：低通环节 R、C 与高通环节 C_1、R_3(=2R) 串联，R_2(=R) 从输出引回中间节点；同相比例放大由 (A_VF−1)R_1、R_1 构成。', '带通传递函数 A(s) = A_VF sCR/[1+(3−A_VF)sCR+(sCR)²]；A_0 = A_VF/(3−A_VF)，ω_0 = 1/(RC)，Q = 1/(3−A_VF)，Q 越大选择性越好。', '带阻（右）：双 T 网络由两个 T 形支路并联——上支路 C、C 串联且中点经 R/2 接输出，下支路 R、R 串联且中点经 2C 接地，输出节点 v_P 接同相端。', '双 T 带阻电路的幅频特性在 ω = ω_0 处出现陷波；Q 越大，阻带越窄、选择性越好。'],
        ['Band-pass (left): a low-pass section R, C and a high-pass section C_1, R_3(=2R) are cascaded, with R_2(=R) fed back from the output to the midpoint; (A_VF−1)R_1 and R_1 set the non-inverting gain.', 'Band-pass A(s) = A_VF sCR/[1+(3−A_VF)sCR+(sCR)²]; A_0 = A_VF/(3−A_VF), ω_0 = 1/(RC), Q = 1/(3−A_VF); larger Q means better selectivity.', 'Band-stop (right): twin-T network with two parallel T branches — C, C in series with R/2 from midpoint to output, and R, R in series with 2C from midpoint to ground; node v_P drives the non-inverting input.', 'The twin-T band-stop response has a notch at ω = ω_0; larger Q gives a narrower stopband and sharper selectivity.'],
        ['帯域通過（左）：低域部 R、C と高域部 C_1、R_3(=2R) を直列にし、R_2(=R) を出力から中間節点へ帰還します。非反転増幅は (A_VF−1)R_1、R_1 で構成します。', '帯域通過 A(s) = A_VF sCR/[1+(3−A_VF)sCR+(sCR)²]、A_0 = A_VF/(3−A_VF)、ω_0 = 1/(RC)、Q = 1/(3−A_VF)。Q が大きいほど選択性が良いです。', '帯域阻止（右）：双 T 回路は 2 つの T 形枝路の並列です。上枝路は C、C 直列で中点から R/2 を出力へ、下枝路は R、R 直列で中点から 2C を接地へ。節点 v_P を同相入力へ接続します。', '双 T 帯域阻止の振幅特性は ω = ω_0 にノッチを持ち、Q が大きいほど阻止帯域が狭く選択性が良いです。'],
        ['대역통과(왼쪽): 저역부 R, C와 고역부 C_1, R_3(=2R)을 직렬로 하고 R_2(=R)을 출력에서 중간 노드로 궤환합니다. 비반전 증폭은 (A_VF−1)R_1, R_1로 구성합니다.', '대역통과 A(s) = A_VF sCR/[1+(3−A_VF)sCR+(sCR)²]; A_0 = A_VF/(3−A_VF), ω_0 = 1/(RC), Q = 1/(3−A_VF)이며 Q가 클수록 선택도가 좋습니다.', '대역저지(오른쪽): 쌍 T 회로는 두 T 가지의 병렬입니다. 위 가지는 C, C 직렬이고 중점에서 R/2로 출력에, 아래 가지는 R, R 직렬이고 중점에서 2C로 접지에 연결합니다. 노드 v_P는 동상 입력으로 갑니다.', '쌍 T 대역저지의 진폭 특성은 ω = ω_0에서 노치가 생기며 Q가 클수록 저지대역이 좁고 선택도가 높습니다.'],
      ),
      formulas: [
        formula(String.raw`A(s)=\frac{A_{VF}sCR}{1+(3-A_{VF})sCR+(sCR)^2},\quad A_0=\frac{A_{VF}}{3-A_{VF}},\quad \omega_0=\frac{1}{RC},\quad Q=\frac{1}{3-A_{VF}}`, '二阶带通', 'Second-order band-pass', '2 次帯域通過', '2차 대역통과'),
        formula(String.raw`Q=\frac{1}{3-A_{VF}}`, '带通/带阻的品质因数', 'Quality factor of BPF/BSF', '帯域通過・阻止の Q', '대역통과·저지 Q'),
      ],
    },
    {
      id: 'a10-wien',
      title: loc('RC 桥式（文氏桥）正弦波振荡电路', 'RC bridge (Wien bridge) sine-wave oscillator', 'RC ブリッジ（ウィーン）正弦波発振回路', 'RC 브리지(빈) 정현파 발진 회로'),
      tag: 'circuit',
      points: locList(
        ['Z_1 由 R、C 串联组成，连接输出与同相端 P；Z_2 由 R、C 并联组成，连接同相端 P 与地；二者构成选频兼正反馈网络。', '反相端经 R_f 接输出、经 R_1 接地，构成增益 A_V = 1+R_f/R_1 的同相比例放大电路。', '反馈系数 F_V = 1/[3+j(ω/ω_0−ω_0/ω)]，当 ω = ω_0 = 1/(RC) 时相移为零且幅值最大 F_Vmax = 1/3，对应 f_0 = 1/(2πRC)。', '振幅平衡要求 A_V = 3，即 R_f = 2R_1；起振需 A_V 略大于 3，稳幅环节在振幅增大后使 A_V 回到 3。', '输出频率 f_0 = 1/(2πRC)，改变 R 或 C 即可调频，一般用于 1 MHz 以下的正弦信号。'],
        ['Z_1 is R and C in series between the output and the non-inverting node P; Z_2 is R and C in parallel from P to ground; together they form the frequency-selective positive feedback network.', 'R_f from the output and R_1 to ground at the inverting input make a non-inverting amplifier with A_V = 1+R_f/R_1.', 'Feedback factor F_V = 1/[3+j(ω/ω_0−ω_0/ω)]; at ω = ω_0 = 1/(RC) the phase is zero and magnitude peaks at F_Vmax = 1/3, giving f_0 = 1/(2πRC).', 'Amplitude balance requires A_V = 3, i.e. R_f = 2R_1; start-up needs A_V slightly above 3, and the limiter returns A_V to 3 as amplitude grows.', 'Output frequency f_0 = 1/(2πRC) is tuned by R or C; typically used below 1 MHz.'],
        ['Z_1 は R と C の直列で出力と同相入力 P の間、Z_2 は R と C の並列で P と接地の間にあり、選周と正帰還を兼ねます。', '反相入力は R_f で出力へ、R_1 で接地へ接続し、A_V = 1+R_f/R_1 の非反転増幅器を構成します。', '帰還率 F_V = 1/[3+j(ω/ω_0−ω_0/ω)]。ω = ω_0 = 1/(RC) で位相ゼロ、振幅最大 F_Vmax = 1/3、f_0 = 1/(2πRC) です。', '振幅平衡には A_V = 3、すなわち R_f = 2R_1 が必要です。起振には A_V を 3 よりわずかに大きくし、振幅増大後に 3 へ戻す安定化を行います。', '出力周波数 f_0 = 1/(2πRC) は R や C で調整でき、一般に 1 MHz 以下の正弦波に用います。'],
        ['Z_1은 R과 C 직렬로 출력과 동상 입력 P 사이에, Z_2는 R과 C 병렬로 P와 접지 사이에 있어 선별과 정궤환을 겸합니다.', '반전 입력은 R_f로 출력에, R_1로 접지에 연결해 A_V = 1+R_f/R_1인 비반전 증폭기를 구성합니다.', '궤환률 F_V = 1/[3+j(ω/ω_0−ω_0/ω)]; ω = ω_0 = 1/(RC)에서 위상이 0이고 크기가 최대 F_Vmax = 1/3이며 f_0 = 1/(2πRC)입니다.', '진폭 평형에는 A_V = 3, 즉 R_f = 2R_1이 필요합니다. 기동에는 A_V를 3보다 약간 크게 하고 진폭이 커지면 3으로 되돌리는 안정화를 합니다.', '출력 주파수 f_0 = 1/(2πRC)는 R이나 C로 조정하며 보통 1 MHz 이하 정현파에 씁니다.'],
      ),
      formulas: [
        formula(String.raw`F_V=\frac{1}{3+j\left(\frac{\omega}{\omega_0}-\frac{\omega_0}{\omega}\right)},\qquad f_0=\frac{1}{2\pi RC},\qquad F_{V\max}=\frac{1}{3}`, 'RC 串并联网络的选频特性', 'Frequency response of the RC network', 'RC 直並列回路網の選周特性', 'RC 직병렬망의 선별 특성'),
        formula(String.raw`A_V=1+\frac{R_f}{R_1}=3\ \Rightarrow\ R_f=2R_1`, '振幅平衡条件', 'Amplitude balance condition', '振幅平衡条件', '진폭 평형 조건'),
      ],
    },
    {
      id: 'a10-cmp-wave',
      title: loc('电压比较器、方波与锯齿波发生器', 'Comparators, square-wave and sawtooth generators', '電圧比較器・方形波・のこぎり波発生回路', '전압 비교기·구형파·톱니파 발생 회로'),
      tag: 'waveform',
      points: locList(
        ['过零比较器（左上）：运放开环工作，v_I 接同相端、反相端接地；v_I > 0 时输出 +V_OM，v_I < 0 时输出 −V_OM，输入正弦波得到方波。', '迟滞比较器（右上）：v_I 经 R_2 与 R_1 在正反馈节点求和，V_REF 经 R_2 接入；上门限 V_T+ 与下门限 V_T− 不相等，回差 ΔV_T = R_2(V_OH−V_OL)/(R_1+R_2)。', '方波发生器（左下）：运放与 R_1、R_2 构成迟滞比较器，R_f、C 构成充放电支路，输出由稳压管限幅为 ±V_Z；电容在 ±FV_Z 间充放电，F = R_2/(R_1+R_2)。', '方波周期 T = 2R_f C ln(1+2R_2/R_1)；用二极管把充电、放电电阻分开可改变占空比。', '锯齿波发生器（右下）：A_1 为同相输入迟滞比较器，A_2 为积分器；R_1 从积分输出 v_O 引回比较器同相端，R_2 从比较器输出 v_O1 引回同相端；R_5、D 与 R_6 支路使充放电时间常数不同。', '锯齿波发生器门限 V_T± = ±(R_1/R_2)V_Z；比较器输出经 R_3、D_Z 限幅为 ±V_Z 的方波，积分器输出在 V_T+ 与 V_T− 之间往复形成锯齿波。'],
        ['Zero-crossing comparator (top left): op-amp open-loop with v_I at the non-inverting input and the inverting input grounded; v_I > 0 gives +V_OM and v_I < 0 gives −V_OM, converting a sine input into a square wave.', 'Hysteresis comparator (top right): v_I and V_REF are summed through R_2, R_1 at the positive-feedback node; upper threshold V_T+ differs from lower V_T−, with hysteresis ΔV_T = R_2(V_OH−V_OL)/(R_1+R_2).', 'Square-wave generator (bottom left): op-amp with R_1, R_2 forms a hysteresis comparator, R_f and C set the charge/discharge path, and Zeners clamp the output to ±V_Z; the capacitor swings between ±FV_Z with F = R_2/(R_1+R_2).', 'Square-wave period T = 2R_f C ln(1+2R_2/R_1); steering charge and discharge through separate diodes and resistors changes the duty cycle.', 'Sawtooth generator (bottom right): A_1 is a non-inverting hysteresis comparator and A_2 an integrator; R_1 returns the integrator output v_O to A_1 +, R_2 returns comparator output v_O1 to A_1 +, and the R_5–D branch alters charge/discharge time constants.', 'Sawtooth thresholds V_T± = ±(R_1/R_2)V_Z; A_1 output is clamped by R_3, D_Z to a ±V_Z square wave, and the integrator output ramps between V_T+ and V_T−.'],
        ['過零比較器（左上）：演算増幅器は開ループで、v_I を同相入力、反相入力を接地。v_I > 0 で +V_OM、v_I < 0 で −V_OM を出力し、正弦波入力から方形波を得ます。', 'ヒステリシス比較器（右上）：v_I と V_REF を R_2、R_1 を通して正帰還節点で加算。上しきい値 V_T+ と下しきい値 V_T− は異なり、帰差 ΔV_T = R_2(V_OH−V_OL)/(R_1+R_2) です。', '方形波発生器（左下）：演算増幅器と R_1、R_2 がヒステリシス比較器を構成し、R_f、C が充放電枝路、出力はツェナーで ±V_Z に制限。コンデンサは ±FV_Z 間を充放電し F = R_2/(R_1+R_2) です。', '方形波周期 T = 2R_f C ln(1+2R_2/R_1)。ダイオードで充電・放電抵抗を分けるとデューティ比を変えられます。', 'のこぎり波発生器（右下）：A_1 は非反転ヒステリシス比較器、A_2 は積分器。R_1 が積分出力 v_O を A_1 の + へ、R_2 が比較器出力 v_O1 を A_1 の + へ戻し、R_5、D 枝路が充放電時定数を変えます。', 'のこぎり波のしきい値 V_T± = ±(R_1/R_2)V_Z。比較器出力は R_3、D_Z で ±V_Z の方形波に制限され、積分出力が V_T+ と V_T− の間を往復してのこぎり波になります。'],
        ['영점 비교기(왼쪽 위): 연산증폭기를 개루프로 쓰고 v_I를 동상 입력, 반전 입력을 접지; v_I > 0이면 +V_OM, v_I < 0이면 −V_OM을 출력해 정현파 입력을 구형파로 바꿉니다.', '히스테리시스 비교기(오른쪽 위): v_I와 V_REF가 R_2, R_1을 통해 정궤환 노드에서 합산됩니다. 상문턱 V_T+와 하문턱 V_T−가 다르고 회차 ΔV_T = R_2(V_OH−V_OL)/(R_1+R_2)입니다.', '구형파 발생기(왼쪽 아래): 연산증폭기와 R_1, R_2가 히스테리시스 비교기를 이루고 R_f, C가 충방전 가지, 출력은 제너로 ±V_Z 제한; 커패시터는 ±FV_Z 사이를 충방전하며 F = R_2/(R_1+R_2)입니다.', '구형파 주기 T = 2R_f C ln(1+2R_2/R_1); 다이오드로 충전·방전 저항을 분리하면 듀티비를 바꿀 수 있습니다.', '톱니파 발생기(오른쪽 아래): A_1은 비반전 히스테리시스 비교기, A_2는 적분기; R_1이 적분 출력 v_O를 A_1 +로, R_2가 비교기 출력 v_O1을 A_1 +로 되돌리고 R_5, D 가지가 충방전 시상수를 다르게 합니다.', '톱니파 문턱 V_T± = ±(R_1/R_2)V_Z; 비교기 출력은 R_3, D_Z로 ±V_Z 구형파로 제한되고 적분 출력이 V_T+와 V_T− 사이를 왕복해 톱니파가 됩니다.'],
      ),
      formulas: [
        formula(String.raw`V_{T+}=\frac{R_1V_{REF}}{R_1+R_2}+\frac{R_2V_{OH}}{R_1+R_2},\quad V_{T-}=\frac{R_1V_{REF}}{R_1+R_2}+\frac{R_2V_{OL}}{R_1+R_2}`, '迟滞比较器门限', 'Hysteresis thresholds', 'ヒステリシス比較器のしきい値', '히스테리시스 비교기 문턱'),
        formula(String.raw`\Delta V_T=V_{T+}-V_{T-}=\frac{R_2(V_{OH}-V_{OL})}{R_1+R_2}`, '回差电压', 'Hysteresis voltage', '帰差電圧', '회차 전압'),
        formula(String.raw`T=2R_fC\ln\left(1+\frac{2R_2}{R_1}\right),\qquad F=\frac{R_2}{R_1+R_2}`, '方波周期与反馈系数', 'Square-wave period and feedback factor', '方形波周期と帰還率', '구형파 주기와 궤환률'),
        formula(String.raw`V_T\pm=\pm\frac{R_1}{R_2}V_Z`, '锯齿波门限', 'Sawtooth thresholds', 'のこぎり波のしきい値', '톱니파 문턱'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`A(s)=\frac{A_0}{1+s/\omega_c},\quad \omega_c=\frac{1}{RC}`, '一阶低通', 'First-order low-pass', '1 次低域', '1차 저역'),
    formula(String.raw`A(s)=\frac{A_{VF}}{1+(3-A_{VF})sCR+(sCR)^2}`, '二阶 VCVS 低通', 'Second-order VCVS low-pass', '2 次 VCVS 低域', '2차 VCVS 저역'),
    formula(String.raw`A(s)=\frac{A_0s^2}{s^2+(\omega_c/Q)s+\omega_c^2}`, '二阶高通', 'Second-order high-pass', '2 次高域', '2차 고역'),
    formula(String.raw`A(s)=\frac{A_{VF}sCR}{1+(3-A_{VF})sCR+(sCR)^2},\quad A_0=\frac{A_{VF}}{3-A_{VF}}`, '二阶带通', 'Second-order band-pass', '2 次帯域通過', '2차 대역통과'),
    formula(String.raw`Q=\frac{1}{3-A_{VF}},\qquad A_{VF}<3`, '品质因数与稳定条件', 'Quality factor and stability condition', 'Q と安定条件', 'Q와 안정 조건'),
    formula(String.raw`\dot A\dot F=1\ \Rightarrow\ AF=1,\quad \varphi_a+\varphi_f=2n\pi`, '正弦波振荡平衡条件', 'Steady oscillation condition', '正弦波発振平衡条件', '정현파 발진 평형 조건'),
    formula(String.raw`F_V=\frac{1}{3+j(\omega/\omega_0-\omega_0/\omega)},\quad f_0=\frac{1}{2\pi RC},\quad A_V=1+\frac{R_f}{R_1}=3`, 'RC 桥式振荡', 'RC bridge oscillator', 'RC ブリッジ発振', 'RC 브리지 발진'),
    formula(String.raw`V_{T+}=\frac{R_1V_{REF}+R_2V_{OH}}{R_1+R_2},\quad \Delta V_T=\frac{R_2(V_{OH}-V_{OL})}{R_1+R_2}`, '迟滞比较器', 'Hysteresis comparator', 'ヒステリシス比較器', '히스테리시스 비교기'),
    formula(String.raw`T=2R_fC\ln\left(1+\frac{2R_2}{R_1}\right)`, '方波周期', 'Square-wave period', '方形波周期', '구형파 주기'),
    formula(String.raw`V_T\pm=\pm\frac{R_1}{R_2}V_Z`, '锯齿波门限', 'Sawtooth thresholds', 'のこぎり波のしきい値', '톱니파 문턱'),
  ],
  examples: [
    {
      title: loc('文氏桥振荡器的频率与增益设计', 'Design of a Wien bridge oscillator', 'ウィーンブリッジ発振器の周波数と利得設計', '빈 브리지 발진기의 주파수와 이득 설계'),
      problem: loc(
        '要求文氏桥振荡电路输出 f_0 = 1 kHz 的正弦波。取 C = 0.01 μF，求 R 值以及满足振幅平衡的 R_f/R_1；为可靠起振应如何选取？',
        'A Wien bridge oscillator must deliver a 1 kHz sine wave. With C = 0.01 μF, find R and the R_f/R_1 for amplitude balance, and state how to ensure reliable start-up.',
        'ウィーンブリッジ発振回路で f_0 = 1 kHz の正弦波を得ます。C = 0.01 μF として R と振幅平衡を満たす R_f/R_1 を求め、確実に起振する条件を述べよ。',
        '빈 브리지 발진 회로로 f_0 = 1 kHz 정현파를 얻으려 합니다. C = 0.01 μF일 때 R과 진폭 평형을 만족하는 R_f/R_1을 구하고 안정적으로 기동하는 조건을 설명하라.',
      ),
      steps: [
        {
          text: loc('由 f_0 = 1/(2πRC) 解出 R。', 'Solve f_0 = 1/(2πRC) for R.', 'f_0 = 1/(2πRC) から R を求めます。', 'f_0 = 1/(2πRC)에서 R을 구합니다.'),
          tex: String.raw`R=\frac{1}{2\pi f_0C}=\frac{1}{2\pi\times10^3\times0.01\times10^{-6}}\approx15.9\,\mathrm{k\Omega}`,
        },
        {
          text: loc('振幅平衡要求 A_V = 1+R_f/R_1 = 3，故 R_f/R_1 = 2；实际起振时先使 A_V 略大于 3，再由非线性稳幅环节回到 3。', 'Amplitude balance needs A_V = 1+R_f/R_1 = 3, so R_f/R_1 = 2; for start-up set A_V slightly above 3 and let the nonlinear limiter bring it back to 3.', '振幅平衡には A_V = 1+R_f/R_1 = 3、すなわち R_f/R_1 = 2 が必要です。起振時は A_V を 3 よりわずかに大きくし、非線形振幅安定回路で 3 に戻します。', '진폭 평형에는 A_V = 1+R_f/R_1 = 3, 즉 R_f/R_1 = 2가 필요합니다. 기동 시에는 A_V를 3보다 약간 크게 하고 비선형 진폭 안정 회로로 3으로 되돌립니다.'),
          tex: String.raw`A_V=1+\frac{R_f}{R_1}=3\ \Rightarrow\ \frac{R_f}{R_1}=2`,
        },
      ],
      answerTex: String.raw`R\approx15.9\,\mathrm{k\Omega},\qquad \frac{R_f}{R_1}=2\ (\text{起振时略大于 }2)`,
    },
    {
      title: loc('迟滞比较器的门限电压', 'Thresholds of a hysteresis comparator', 'ヒステリシス比較器のしきい値', '히스테리시스 비교기의 문턱'),
      problem: loc(
        '迟滞比较器中 V_REF = 0，正反馈电阻 R_1 = R_2 = 20 kΩ，输出由稳压管限幅为 ±10 V。求上门限 V_T+、下门限 V_T− 与回差 ΔV_T，并说明输入正弦波时输出波形的特点。',
        'A hysteresis comparator has V_REF = 0, feedback resistors R_1 = R_2 = 20 kΩ, and output clamped to ±10 V. Find V_T+, V_T−, and ΔV_T, and describe the output for a sine input.',
        'ヒステリシス比較器で V_REF = 0、正帰還抵抗 R_1 = R_2 = 20 kΩ、出力はツェナーで ±10 V に制限されています。V_T+、V_T−、ΔV_T を求め、正弦波入力に対する出力波形の特徴を述べよ。',
        '히스테리시스 비교기에서 V_REF = 0, 정궤환 저항 R_1 = R_2 = 20 kΩ, 출력은 제너로 ±10 V로 제한됩니다. V_T+, V_T−, ΔV_T를 구하고 정현파 입력에 대한 출력 파형의 특징을 설명하라.',
      ),
      steps: [
        {
          text: loc('利用叠加：V_T± = R_1V_REF/(R_1+R_2) + R_2V_O/(R_1+R_2)，V_O 分别取 +10 V 与 −10 V。', 'Superposition: V_T± = R_1V_REF/(R_1+R_2) + R_2V_O/(R_1+R_2) with V_O = +10 V and −10 V.', '重ね合わせ：V_T± = R_1V_REF/(R_1+R_2) + R_2V_O/(R_1+R_2)、V_O は +10 V と −10 V です。', '중첩: V_T± = R_1V_REF/(R_1+R_2) + R_2V_O/(R_1+R_2), V_O는 +10 V와 −10 V입니다.'),
          tex: String.raw`V_{T+}=\frac{20}{40}\times10=+5\,\mathrm{V},\qquad V_{T-}=\frac{20}{40}\times(-10)=-5\,\mathrm{V}`,
        },
        {
          text: loc('回差为两门限之差；输入在 −5 V～+5 V 之间变化时输出保持原状态，只有越过有效门限才翻转，因此抗干扰能力比单门限强。', 'Hysteresis is the threshold difference; for inputs between −5 V and +5 V the output holds its state and flips only past the active threshold, giving better noise immunity than a single threshold.', '帰差は両しきい値の差です。入力が −5 V～+5 V の間では出力は元の状態を保ち、有効なしきい値を越えたときだけ反転するので、単一しきい値より雑音に強いです。', '회차는 두 문턱의 차이입니다. 입력이 −5 V~+5 V 사이에서는 출력이 상태를 유지하고 유효 문턱을 넘을 때만 뒤집혀 단일 문턱보다 잡음에 강합니다.'),
          tex: String.raw`\Delta V_T=V_{T+}-V_{T-}=10\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`V_{T+}=+5\,\mathrm{V},\qquad V_{T-}=-5\,\mathrm{V},\qquad \Delta V_T=10\,\mathrm{V}`,
    },
    {
      title: loc('方波发生器的周期与频率', 'Period and frequency of a square-wave generator', '方形波発生器の周期と周波数', '구형파 발생기의 주기와 주파수'),
      problem: loc(
        '方波发生器中 R_f = 10 kΩ、C = 0.01 μF、R_1 = R_2 = 10 kΩ，输出限幅 ±V_Z。求反馈系数 F、振荡周期 T 与频率 f。',
        'A square-wave generator has R_f = 10 kΩ, C = 0.01 μF, R_1 = R_2 = 10 kΩ and output limited to ±V_Z. Find F, period T, and frequency f.',
        '方形波発生器で R_f = 10 kΩ、C = 0.01 μF、R_1 = R_2 = 10 kΩ、出力は ±V_Z に制限されています。帰還率 F、周期 T、周波数 f を求めよ。',
        '구형파 발생기에서 R_f = 10 kΩ, C = 0.01 μF, R_1 = R_2 = 10 kΩ이고 출력은 ±V_Z로 제한됩니다. 궤환률 F, 주기 T, 주파수 f를 구하라.',
      ),
      steps: [
        {
          text: loc('反馈系数由 R_1、R_2 分压决定。', 'The feedback factor is set by the R_1–R_2 divider.', '帰還率は R_1、R_2 の分圧で決まります。', '궤환률은 R_1, R_2 분압으로 정해집니다.'),
          tex: String.raw`F=\frac{R_2}{R_1+R_2}=\frac{10}{20}=0.5`,
        },
        {
          text: loc('时间常数 τ = R_f C = 0.1 ms，代入周期公式。', 'Time constant τ = R_f C = 0.1 ms; substitute into the period formula.', '時定数 τ = R_f C = 0.1 ms を周期の式に代入します。', '시상수 τ = R_f C = 0.1 ms를 주기 공식에 대입합니다.'),
          tex: String.raw`T=2R_fC\ln\left(1+\frac{2R_2}{R_1}\right)=2\times0.1\,\mathrm{ms}\times\ln3\approx0.220\,\mathrm{ms}`,
        },
        {
          text: loc('频率为周期的倒数。', 'Frequency is the reciprocal of the period.', '周波数は周期の逆数です。', '주파수는 주기의 역수입니다.'),
          tex: String.raw`f=\frac{1}{T}\approx\frac{1}{0.220\times10^{-3}}\approx4.55\,\mathrm{kHz}`,
        },
      ],
      answerTex: String.raw`F=0.5,\qquad T\approx0.220\,\mathrm{ms},\qquad f\approx4.55\,\mathrm{kHz}`,
    },
  ],
};

export default lecture;
