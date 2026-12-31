import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-10',
  focus: loc(
    'D/A 转换器用权电阻、倒 T 形 R-2R 或权电流网络把 n 位数字码变成正比模拟量，A/D 转换器经采样、保持、量化、编码把模拟电压变成数字码，并比较并行、逐次逼近与双积分三类 ADC。',
    'A DAC converts an n-bit code into a proportional analog quantity using weighted-resistor, inverted R-2R, or weighted-current networks; an ADC converts an analog voltage into a digital code through sampling, holding, quantization, and encoding, comparing flash, SAR, and dual-slope types.',
    'D/A 変換器は重み抵抗・逆 T 形 R-2R・重み電流ネットワークで n ビットコードを比例アナログ量に変え、A/D 変換器はサンプル・ホールド・量子化・符号化でアナログ電圧をディジタルコードに変えます。並列比較型・逐次近似型・二重積分型を比較します。',
    'D/A 변환기는 가중 저항·역 T형 R-2R·가중 전류 네트워크로 n비트 코드를 비례 아날로그 양으로 바꾸고, A/D 변환기는 샘플링·유지·양자화·부호화로 아날로그 전압을 디지털 코드로 바꿉니다. 병렬 비교형·축차 근사형·이중 적분형을 비교합니다.',
  ),
  outline: [
    {
      num: '10.1',
      title: loc('D/A 转换器', 'D/A converter', 'D/A 変換器', 'D/A 변환기'),
      points: locList(
        [
          '输入/输出关系：A = K·D，vO = −K·N_B；结构为数字量→数码寄存器→模拟开关→解码网络（基准电压 VREF）→求和电路→模拟输出。',
          '权电阻网络：支路电阻 R、R/2、R/4、R/8，支路电流 i0=VREF·D0/R、i1=2VREF·D1/R、i2=4VREF·D2/R、i3=8VREF·D3/R，vO=−VREF·N_B（Rf=R）。',
          '倒 T 形 R-2R 网络：只用 R 和 2R；Di=1 时 2R 支路接运放反相端（虚地），Di=0 时接地；各支路电流 I3=VREF/2R、I2=VREF/4R、I1=VREF/8R、I0=VREF/16R，总电流 I=VREF/R；vO=−iΣRf=−(VREF·Rf/(2^nR))·N_B=−K·N_B。',
          '权电流型：恒定权电流 I/2、I/4、I/8、I/16 经模拟开关求和，vO=−(I·Rf/2⁴)·ΣDi·2^i；实际电路由 VREF/R1、运放 A2 与 BJT T0~T3（发射极 2R）产生恒流，vO=(Rf·VREF/(2⁴R1))·ΣDi·2^i，精度更高。',
          '集成 AD7533：10 位 CMOS 电流开关型 DAC，引脚 VREF、IOUT1、IOUT2、RF、D0~D9；需外接运放，RF 可用内部或外接电阻；vO=−(VREF/2¹⁰)(Rf/R)·Σ_{i=0}^{9}Di·2^i。应用：可编程增益 vO/vI=−2¹⁰/ΣDi·2^i；配合 74LVC163 构成十进制计数器产生 10 级阶梯波。',
          '输出方式：8 位单极性 vO=VREF·N_B/256，范围 0~(255/256)VREF；双极性采用偏移二进制或 2 的补码，VLSB=VREF/256，用 −VREF/2 偏移；指标：n 位有 2ⁿ 个输出等级，分辨率 1/(2ⁿ−1)，转换误差含比例系数误差、失调误差、非线性误差。',
        ],
        [
          'Input/output relation: A = K·D, vO = −K·N_B. Structure: digital data → data register → analog switches → decoding network (VREF) → summing circuit → analog output.',
          'Weighted-resistor network: branches R, R/2, R/4, R/8 with i0=VREF·D0/R, i1=2VREF·D1/R, i2=4VREF·D2/R, i3=8VREF·D3/R, giving vO=−VREF·N_B (Rf=R).',
          'Inverted R-2R ladder: uses only R and 2R. For Di=1 the 2R branch goes to the op-amp inverting input (virtual ground); for Di=0 it is grounded. Branch currents are I3=VREF/2R, I2=VREF/4R, I1=VREF/8R, I0=VREF/16R and total I=VREF/R; vO=−iΣRf=−(VREF·Rf/(2^nR))·N_B=−K·N_B.',
          'Weighted-current DAC: constant currents I/2, I/4, I/8, I/16 are summed by switches, vO=−(I·Rf/2⁴)·ΣDi·2^i. The practical circuit generates constant currents with VREF/R1, op-amp A2, and BJTs T0–T3 (2R emitter resistors): vO=(Rf·VREF/(2⁴R1))·ΣDi·2^i, improving accuracy.',
          'Integrated AD7533: 10-bit CMOS current-switch DAC with pins VREF, IOUT1, IOUT2, RF, D0–D9. It needs an external op-amp; RF may be internal or external. vO=−(VREF/2¹⁰)(Rf/R)·Σ_{i=0}^{9}Di·2^i. Applications: programmable gain vO/vI=−2¹⁰/ΣDi·2^i; with a 74LVC163 decade counter (NAND Q0, Q3 → CR̄) it produces a 10-step staircase.',
          'Output modes: 8-bit unipolar vO=VREF·N_B/256 over 0–(255/256)VREF; bipolar uses offset binary or two\'s complement with VLSB=VREF/256 and a −VREF/2 offset. Metrics: n bits give 2ⁿ output levels, resolution 1/(2ⁿ−1); conversion errors include scale-factor, offset, and nonlinearity errors.',
        ],
        [
          '入出力関係：A = K·D、vO = −K·N_B。構成はディジタル量→データレジスタ→アナログスイッチ→デコード網（VREF）→加算回路→アナログ出力。',
          '重み抵抗網：枝抵抗 R、R/2、R/4、R/8、枝電流 i0=VREF·D0/R、i1=2VREF·D1/R、i2=4VREF·D2/R、i3=8VREF·D3/R、vO=−VREF·N_B（Rf=R）。',
          '逆 T 形 R-2R 網：R と 2R のみ使用。Di=1 で 2R 枝を演算増幅器の反転入力（仮想接地）へ、Di=0 で接地。枝電流 I3=VREF/2R、I2=VREF/4R、I1=VREF/8R、I0=VREF/16R、全電流 I=VREF/R。vO=−iΣRf=−(VREF·Rf/(2ⁿR))·N_B=−K·N_B。',
          '重み電流型：定電流 I/2、I/4、I/8、I/16 をスイッチで加算し、vO=−(I·Rf/2⁴)·ΣDi·2ⁱ。実回路は VREF/R1、演算増幅器 A2、BJT T0~T3（エミッタ 2R）で定電流を作り、vO=(Rf·VREF/(2⁴R1))·ΣDi·2ⁱ で精度を高めます。',
          '集積 AD7533：10 ビット CMOS 電流スイッチ型 DAC。ピン VREF、IOUT1、IOUT2、RF、D0~D9。外付け演算増幅器が必要で、RF は内部または外付け抵抗を使用。vO=−(VREF/2¹⁰)(Rf/R)·Σ_{i=0}^{9}Di·2ⁱ。応用：プログラマブル利得 vO/vI=−2¹⁰/ΣDi·2ⁱ、74LVC163 と組み合わせた 10 段階階段波。',
          '出力方式：8 ビット単極性 vO=VREF·N_B/256（0~(255/256)VREF）。双極性はオフセットバイナリまたは 2 の補数、VLSB=VREF/256、−VREF/2 オフセット。指標：n ビットで 2ⁿ 出力レベル、分解能 1/(2ⁿ−1)、変換誤差は比例係数・オフセット・非線形誤差。',
        ],
        [
          '입출력 관계: A = K·D, vO = −K·N_B. 구조: 디지털 데이터 → 데이터 레지스터 → 아날로그 스위치 → 디코딩 네트워크(VREF) → 가산 회로 → 아날로그 출력.',
          '가중 저항 네트워크: 가지 저항 R, R/2, R/4, R/8, 가지 전류 i0=VREF·D0/R, i1=2VREF·D1/R, i2=4VREF·D2/R, i3=8VREF·D3/R, vO=−VREF·N_B(Rf=R).',
          '역 T형 R-2R 사다리: R과 2R만 사용. Di=1이면 2R 가지를 연산증폭기 반전 입력(가상 접지)에, Di=0이면 접지. 가지 전류 I3=VREF/2R, I2=VREF/4R, I1=VREF/8R, I0=VREF/16R, 전체 I=VREF/R. vO=−iΣRf=−(VREF·Rf/(2ⁿR))·N_B=−K·N_B.',
          '가중 전류형: 정전류 I/2, I/4, I/8, I/16을 스위치로 합성하여 vO=−(I·Rf/2⁴)·ΣDi·2ⁱ. 실제 회로는 VREF/R1, 연산증폭기 A2, BJT T0~T3(이미터 2R)로 정전류를 만들어 vO=(Rf·VREF/(2⁴R1))·ΣDi·2ⁱ로 정밀도를 높입니다.',
          '집적 AD7533: 10비트 CMOS 전류 스위치형 DAC. 핀 VREF, IOUT1, IOUT2, RF, D0~D9. 외부 연산증폭기가 필요하며 RF는 내부 또는 외부 저항 사용. vO=−(VREF/2¹⁰)(Rf/R)·Σ_{i=0}^{9}Di·2ⁱ. 응용: 프로그래머블 이득 vO/vI=−2¹⁰/ΣDi·2ⁱ, 74LVC163과 함께 10단 계단파.',
          '출력 방식: 8비트 단극성 vO=VREF·N_B/256(0~(255/256)VREF). 양극성은 오프셋 바이너리 또는 2의 보수, VLSB=VREF/256, −VREF/2 오프셋. 지표: n비트는 2ⁿ 출력 레벨, 분해능 1/(2ⁿ−1), 변환 오차는 비례 계수·오프셋·비선형 오차.',
        ],
      ),
    },
    {
      num: '10.2',
      title: loc('A/D 转换器', 'A/D converter', 'A/D 変換器', 'A/D 변환기'),
      points: locList(
        [
          '四个过程：采样、保持、量化、编码；采样定理 fs ≥ 2f_imax。采样保持电路由 A1、模拟开关、保持电容 CH、A2 与控制电路组成，S(t)=1 采样、S(t)=0 保持。',
          '量化与误差：3 位 0~1V 例中，只舍不入 Δ=1LSB=1/8V、εmax=1LSB=1/8V；四舍五入 Δ=1LSB=2/15V、量化电平 0~7Δ=14/15V、εmax=LSB/2=1/15V。量化误差属原理误差，位数越多误差越小。',
          '并行比较型（Flash）：3 位用 7 个比较器、7 个 D 触发器、8 个电阻（含 R/2），阈值 (2k−1)VREF/15（k=1…7），比较器输出经优先编码器得 D2D1D0；最快但位数多时元件数指数增长；AD9012、AD9002（8 位）、AD9020（10 位）。',
          '逐次比较型（SAR）：比较器、控制逻辑、移位寄存器、数据寄存器、D/A 转换器（VREF）闭环，逐位试探；位数越多精度越高，转换时间与位数 n 和时钟频率有关（n 位约 n 个 CP）。',
          '双积分型：S1 先接 +vI 积分 T1=2ⁿTc，再接 −VREF 反积分到 vO=0，得 T2=(VI/VREF)T1，λ=T2/Tc=(2ⁿ/VREF)VI；结果与 RC 无关、抗工频干扰强，但速度慢（百 μs~ms 级）。',
          '主要指标与集成 ADC：转换时间 Flash <50 ns、SAR 10~50 μs、间接（双积分）10 ms~1000 ms；ADC0804 单通道 8 位，CS、RD、WR、INTR 接控制总线，D0~D7 接 8 位数据总线并经数据总线与微处理器/RAM 交换；转换时序含 ALE、START、EOC、OE；需零点/满刻度及 VREF 调节，AGND 与 DGND 分开并仅在一点相连。',
        ],
        [
          'Four steps: sampling, holding, quantization, encoding; sampling theorem fs ≥ 2f_imax. The sample-and-hold circuit has A1, an analog switch, hold capacitor CH, A2, and a control circuit; S(t)=1 samples and S(t)=0 holds.',
          'Quantization and error: for the 3-bit 0–1 V example, truncation uses Δ=1LSB=1/8 V with εmax=1LSB=1/8 V; rounding uses Δ=1LSB=2/15 V with levels 0–7Δ=14/15 V and εmax=LSB/2=1/15 V. Quantization error is intrinsic and shrinks as the bit count rises.',
          'Flash (parallel-comparator) ADC: a 3-bit unit uses 7 comparators, 7 D flip-flops, and 8 resistors (including R/2); thresholds are (2k−1)VREF/15 (k=1…7); comparator outputs feed a priority encoder to give D2D1D0. Fastest, but component count grows exponentially; examples AD9012, AD9002 (8-bit), AD9020 (10-bit).',
          'SAR ADC: comparator, control logic, shift register, data register, and D/A converter (VREF) form a feedback loop that tests bits one at a time; more bits give higher accuracy, and conversion time depends on n and clock frequency (about n CPs).',
          'Dual-slope ADC: S1 first integrates +vI for T1=2ⁿTc, then integrates −VREF back to vO=0, giving T2=(VI/VREF)T1 and λ=T2/Tc=(2ⁿ/VREF)VI. The result is independent of RC and rejects power-line interference strongly, but conversion is slow (hundreds of μs to ms).',
          'Metrics and integrated ADC: conversion times are <50 ns for flash, 10–50 μs for SAR, and 10 ms–1000 ms for indirect (dual-slope). The ADC0804 is a single-channel 8-bit ADC: CS, RD, WR, INTR connect to the control bus, and D0–D7 connect to the 8-bit data bus linked with the microprocessor/RAM. Conversion timing includes ALE, START, EOC, OE. Adjust zero/full scale and VREF; keep AGND and DGND separate and join them at one point.',
        ],
        [
          '4 過程：サンプル、ホールド、量子化、符号化。サンプリング定理 fs ≥ 2f_imax。サンプルホールド回路は A1、アナログスイッチ、保持容量 CH、A2、制御回路で構成し、S(t)=1 でサンプル、S(t)=0 で保持。',
          '量子化と誤差：3 ビット 0~1V の例で、切り捨て Δ=1LSB=1/8V、εmax=1LSB=1/8V。四捨五入 Δ=1LSB=2/15V、量子化レベル 0~7Δ=14/15V、εmax=LSB/2=1/15V。量子化誤差は原理誤差で、ビット数が多いほど小さい。',
          '並列比較型（フラッシュ）：3 ビットは比較器 7 個、D フリップフロップ 7 個、抵抗 8 個（R/2 を含む）。しきい値 (2k−1)VREF/15（k=1…7）、比較器出力を優先エンコーダで D2D1D0 に符号化。最速だがビット数とともに素子数が指数増加。AD9012・AD9002（8 ビット）、AD9020（10 ビット）。',
          '逐次近似型（SAR）：比較器、制御論理、シフトレジスタ、データレジスタ、D/A 変換器（VREF）の帰還ループで 1 ビットずつ試行。ビット数が多いほど高精度、変換時間はビット数 n とクロック周波数で決まる（n ビットで約 n CP）。',
          '二重積分型：S1 を +vI にして T1=2ⁿTc 積分し、次に −VREF で vO=0 まで逆積分すると T2=(VI/VREF)T1、λ=T2/Tc=(2ⁿ/VREF)VI。結果は RC に無関係で工頻雑音に強く、速度は遅い（数百 μs~ms）。',
          '主な指標と集積 ADC：変換時間はフラッシュ <50 ns、SAR 10~50 μs、間接型（二重積分）10 ms~1000 ms。ADC0804 は単一チャネル 8 ビットで、CS・RD・WR・INTR を制御バス、D0~D7 を 8 ビットデータバスに接続しマイコン/RAM と交換。変換タイミングは ALE、START、EOC、OE。零点・フルスケールと VREF を調整し、AGND と DGND は分離して一点接続。',
        ],
        [
          '네 단계: 샘플링, 유지, 양자화, 부호화. 샘플링 정리 fs ≥ 2f_imax. 샘플-홀드 회로는 A1, 아날로그 스위치, 유지 커패시터 CH, A2, 제어 회로로 구성되며 S(t)=1이면 샘플링, S(t)=0이면 유지.',
          '양자화와 오차: 3비트 0~1V 예에서 버림은 Δ=1LSB=1/8V, εmax=1LSB=1/8V; 반올림은 Δ=1LSB=2/15V, 양자화 레벨 0~7Δ=14/15V, εmax=LSB/2=1/15V. 양자화 오차는 원리 오차이며 비트 수가 많을수록 작아집니다.',
          '병렬 비교형(플래시): 3비트는 비교기 7개, D 플립플롭 7개, 저항 8개(R/2 포함). 문턱값 (2k−1)VREF/15(k=1…7), 비교기 출력을 우선 인코더로 D2D1D0로 부호화. 가장 빠르지만 비트 수가 늘면 소자 수가 지수적으로 증가. AD9012·AD9002(8비트), AD9020(10비트).',
          '축차 근사형(SAR): 비교기, 제어 논리, 시프트 레지스터, 데이터 레지스터, D/A 변환기(VREF)의 궤환 루프로 비트를 하나씩 시험. 비트 수가 많을수록 정밀도가 높고, 변환 시간은 n과 클록 주파수에 좌우됨(n비트 약 n CP).',
          '이중 적분형: S1을 +vI로 하여 T1=2ⁿTc 동안 적분한 뒤 −VREF로 vO=0까지 역적분하면 T2=(VI/VREF)T1, λ=T2/Tc=(2ⁿ/VREF)VI. 결과가 RC와 무관하고 전원 잡음에 강하지만 속도가 느림(수백 μs~ms).',
          '주요 지표와 집적 ADC: 변환 시간은 플래시 <50ns, SAR 10~50μs, 간접형(이중 적분) 10ms~1000ms. ADC0804는 단일 채널 8비트로 CS·RD·WR·INTR을 제어 버스에, D0~D7을 8비트 데이터 버스에 연결하여 마이크로프로세서/RAM과 교환. 변환 타이밍은 ALE, START, EOC, OE. 영점·풀스케일과 VREF를 조정하고 AGND와 DGND는 분리하여 한 점에서 연결.',
        ],
      ),
    },
  ],
  figures: [
    {
      id: 'd10-dac-resistor',
      title: loc(
        '权电阻网络与倒 T 形 R-2R 网络 D/A 转换器',
        'Weighted-resistor and inverted R-2R ladder D/A converters',
        '重み抵抗網と逆 T 形 R-2R 網 D/A 変換器',
        '가중 저항 네트워크와 역 T형 R-2R D/A 변환기',
      ),
      tag: 'circuit',
      points: locList(
        [
          '权电阻网络：4 位支路电阻分别为 R、R/2、R/4、R/8，对应电流 i0=VREF·D0/R、i1=2VREF·D1/R、i2=4VREF·D2/R、i3=8VREF·D3/R，经 Rf=R 求和得 vO=−VREF(D3·2³+D2·2²+D1·2¹+D0·2⁰)=−VREF·N_B。',
          '权电阻网络缺点：电阻阻值种类多、相差倍数大，精度和温度系数难匹配，位数高时难以集成。',
          '倒 T 形 R-2R 网络：只需 R 与 2R 两种电阻；Di=1 时 2R 支路接运放反相端虚地，Di=0 时接地，因此各 2R 支路电流恒定并按下标二进制加权。',
          '支路电流 I3=VREF/2R、I2=VREF/4R、I1=VREF/8R、I0=VREF/16R，总电流 I=VREF/R；iΣ=ΣDi·Ii，vO=−iΣRf=−(VREF·Rf/(2ⁿR))·ΣDi·2^i=−K·N_B；n 位分辨率 1/(2ⁿ−1)。',
        ],
        [
          'Weighted-resistor network: the 4 branches use R, R/2, R/4, R/8, carrying i0=VREF·D0/R, i1=2VREF·D1/R, i2=4VREF·D2/R, i3=8VREF·D3/R; summing with Rf=R gives vO=−VREF(D3·2³+D2·2²+D1·2¹+D0·2⁰)=−VREF·N_B.',
          'Drawback: many resistance values in widely separated ratios are hard to match in tolerance and temperature coefficient, so high-resolution versions are difficult to integrate.',
          'Inverted R-2R ladder: only R and 2R are needed. For Di=1 the 2R branch connects to the op-amp inverting input (virtual ground); for Di=0 it is grounded, so each branch current is constant and binary weighted.',
          'Branch currents I3=VREF/2R, I2=VREF/4R, I1=VREF/8R, I0=VREF/16R; total I=VREF/R. iΣ=ΣDi·Ii and vO=−iΣRf=−(VREF·Rf/(2ⁿR))·ΣDi·2^i=−K·N_B. n-bit resolution is 1/(2ⁿ−1).',
        ],
        [
          '重み抵抗網：4 本の枝抵抗は R、R/2、R/4、R/8、電流は i0=VREF·D0/R、i1=2VREF·D1/R、i2=4VREF·D2/R、i3=8VREF·D3/R。Rf=R で加算すると vO=−VREF(D3·2³+D2·2²+D1·2¹+D0·2⁰)=−VREF·N_B。',
          '重み抵抗網の欠点：抵抗値の種類が多く比率が大きく異なるため、精度と温度係数の整合が難しく、高ビット化・集積化が困難です。',
          '逆 T 形 R-2R 網：R と 2R の 2 種類のみ。Di=1 で 2R 枝を演算増幅器の反転入力（仮想接地）へ、Di=0 で接地するため、各 2R 枝電流は一定で 2 進加重されます。',
          '枝電流 I3=VREF/2R、I2=VREF/4R、I1=VREF/8R、I0=VREF/16R、全電流 I=VREF/R。iΣ=ΣDi·Ii、vO=−iΣRf=−(VREF·Rf/(2ⁿR))·ΣDi·2ⁱ=−K·N_B。n ビット分解能は 1/(2ⁿ−1)。',
        ],
        [
          '가중 저항 네트워크: 4개 가지 저항은 R, R/2, R/4, R/8이고 전류는 i0=VREF·D0/R, i1=2VREF·D1/R, i2=4VREF·D2/R, i3=8VREF·D3/R. Rf=R로 합산하면 vO=−VREF(D3·2³+D2·2²+D1·2¹+D0·2⁰)=−VREF·N_B.',
          '가중 저항 네트워크의 단점: 저항값 종류가 많고 비율 차이가 커서 정밀도와 온도 계수 정합이 어렵고 고비트 집적화가 힘듭니다.',
          '역 T형 R-2R 사다리: R과 2R 두 종류만 사용. Di=1이면 2R 가지를 연산증폭기 반전 입력(가상 접지)에, Di=0이면 접지하므로 각 2R 가지 전류는 일정하고 2진 가중됩니다.',
          '가지 전류 I3=VREF/2R, I2=VREF/4R, I1=VREF/8R, I0=VREF/16R, 전체 I=VREF/R. iΣ=ΣDi·Ii, vO=−iΣRf=−(VREF·Rf/(2ⁿR))·ΣDi·2^i=−K·N_B. n비트 분해능은 1/(2ⁿ−1).',
        ],
      ),
      formulas: [
        formula(String.raw`v_O=-V_{REF}N_B,\qquad N_B=\sum_{i=0}^{3}D_i2^i\ (R_f=R)`, '4 位权电阻网络 DAC', '4-bit weighted-resistor DAC', '4 ビット重み抵抗網 DAC', '4비트 가중 저항 DAC'),
        formula(String.raw`I_3=\frac{V_{REF}}{2R},\ I_2=\frac{V_{REF}}{4R},\ I_1=\frac{V_{REF}}{8R},\ I_0=\frac{V_{REF}}{16R},\ I=\frac{V_{REF}}{R}`, '倒 T 形网络支路电流', 'R-2R branch currents', '逆 T 形網の枝電流', '역 T형 사다리 가지 전류'),
        formula(String.raw`v_O=-i_\Sigma R_f=-\frac{V_{REF}R_f}{2^nR}\sum_{i=0}^{n-1}D_i2^i=-KN_B`, '倒 T 形 R-2R DAC 输出', 'Inverted R-2R DAC output', '逆 T 形 R-2R DAC の出力', '역 T형 R-2R DAC 출력'),
      ],
    },
    {
      id: 'd10-dac-current',
      title: loc(
        '权电流型 D/A 转换器与 AD7533 集成 DAC',
        'Weighted-current DAC and the AD7533 integrated DAC',
        '重み電流型 D/A 変換器と集積 DAC AD7533',
        '가중 전류형 D/A 변환기와 AD7533 집적 DAC',
      ),
      tag: 'circuit',
      points: locList(
        [
          '权电流型 DAC：用恒定权电流 I/2、I/4、I/8、I/16 代替电阻分压，Di=1 时开关 Si 接运放反相端（虚地），Di=0 时接地；vO=−(I·Rf/2⁴)(D3·2³+D2·2²+D1·2¹+D0·2⁰)。',
          '实际权电流电路：VREF/R1 产生基准电流，运放 A2 与 BJT T0~T3（发射极电阻 2R）构成恒流源，各管发射结电压相等，权电流不受开关导通电阻和压降影响；vO=(Rf·VREF/(2⁴R1))·ΣDi·2^i。',
          'AD7533：10 位 CMOS 电流开关型 DAC，D0~D9 为 10 位数字输入，VREF 为基准输入，IOUT1/IOUT2 为电流输出，RF 为内部反馈电阻引脚；需外接运放，RF 可用内部或外接电阻；vO=−(VREF/2¹⁰)(Rf/R)·Σ_{i=0}^{9}Di·2^i。',
          '应用与指标：可编程增益 vO/vI=−2¹⁰/ΣDi·2^i；阶梯波由 AD7533 与 74LVC163（NAND Q0,Q3→CR̄ 构成十进制计数器）实现。输出方式有单极性 0~(255/256)VREF 和双极性（偏移二进制/2 的补码，VLSB=VREF/256，−VREF/2 偏移）；n 位分辨率 1/(2ⁿ−1)，误差含比例系数、失调、非线性误差。',
        ],
        [
          'Weighted-current DAC: constant currents I/2, I/4, I/8, I/16 replace resistor dividers; for Di=1 switch Si goes to the op-amp inverting input (virtual ground), for Di=0 it is grounded. vO=−(I·Rf/2⁴)(D3·2³+D2·2²+D1·2¹+D0·2⁰).',
          'Practical weighted-current circuit: VREF/R1 sets the reference current, and op-amp A2 with BJTs T0–T3 (2R emitter resistors) forms constant-current sources. Equal base-emitter voltages keep the currents independent of switch on-resistance and switch drops; vO=(Rf·VREF/(2⁴R1))·ΣDi·2^i.',
          'AD7533: 10-bit CMOS current-switch DAC. D0–D9 are the 10-bit input, VREF the reference input, IOUT1/IOUT2 the current outputs, and RF the internal feedback-resistor pin. It needs an external op-amp; RF may be internal or external. vO=−(VREF/2¹⁰)(Rf/R)·Σ_{i=0}^{9}Di·2^i.',
          'Applications and metrics: programmable gain vO/vI=−2¹⁰/ΣDi·2^i; a staircase generator uses AD7533 with a 74LVC163 decade counter (NAND Q0, Q3 → CR̄). Output modes include unipolar 0–(255/256)VREF and bipolar (offset binary/two\'s complement, VLSB=VREF/256, −VREF/2 offset). n-bit resolution is 1/(2ⁿ−1); errors include scale-factor, offset, and nonlinearity errors.',
        ],
        [
          '重み電流型 DAC：定電流 I/2、I/4、I/8、I/16 を抵抗分圧の代わりに使用。Di=1 でスイッチ Si を演算増幅器の反転入力（仮想接地）へ、Di=0 で接地。vO=−(I·Rf/2⁴)(D3·2³+D2·2²+D1·2¹+D0·2⁰)。',
          '実用的な重み電流回路：VREF/R1 で基準電流を作り、演算増幅器 A2 と BJT T0~T3（エミッタ抵抗 2R）で定電流源を構成。各ベース・エミッタ間電圧が等しく、重み電流はスイッチのオン抵抗や電圧降下の影響を受けません。vO=(Rf·VREF/(2⁴R1))·ΣDi·2ⁱ。',
          'AD7533：10 ビット CMOS 電流スイッチ型 DAC。D0~D9 が 10 ビット入力、VREF が基準入力、IOUT1/IOUT2 が電流出力、RF が内部帰還抵抗ピン。外付け演算増幅器が必要で、RF は内部・外付けのいずれも可。vO=−(VREF/2¹⁰)(Rf/R)·Σ_{i=0}^{9}Di·2ⁱ。',
          '応用と指標：プログラマブル利得 vO/vI=−2¹⁰/ΣDi·2ⁱ、階段波は AD7533 と 74LVC163（NAND Q0,Q3→CR̄ で十進カウンタ）で実現。出力方式は単極性 0~(255/256)VREF と双極性（オフセットバイナリ/2 の補数、VLSB=VREF/256、−VREF/2 オフセット）。n ビット分解能 1/(2ⁿ−1)、誤差は比例係数・オフセット・非線形誤差。',
        ],
        [
          '가중 전류형 DAC: 정전류 I/2, I/4, I/8, I/16으로 저항 분압을 대체. Di=1이면 스위치 Si를 연산증폭기 반전 입력(가상 접지)에, Di=0이면 접지. vO=−(I·Rf/2⁴)(D3·2³+D2·2²+D1·2¹+D0·2⁰).',
          '실제 가중 전류 회로: VREF/R1이 기준 전류를 만들고 연산증폭기 A2와 BJT T0~T3(이미터 저항 2R)가 정전류원을 구성. 각 베이스-이미터 전압이 같아 가중 전류가 스위치 온저항과 전압 강하의 영향을 받지 않습니다. vO=(Rf·VREF/(2⁴R1))·ΣDi·2^i.',
          'AD7533: 10비트 CMOS 전류 스위치형 DAC. D0~D9가 10비트 입력, VREF가 기준 입력, IOUT1/IOUT2가 전류 출력, RF가 내부 궤환 저항 핀. 외부 연산증폭기가 필요하며 RF는 내부 또는 외부 저항 사용 가능. vO=−(VREF/2¹⁰)(Rf/R)·Σ_{i=0}^{9}Di·2^i.',
          '응용과 지표: 프로그래머블 이득 vO/vI=−2¹⁰/ΣDi·2^i, 계단파는 AD7533과 74LVC163(NAND Q0,Q3→CR̄로 10진 카운터)으로 구현. 출력 방식은 단극성 0~(255/256)VREF와 양극성(오프셋 바이너리/2의 보수, VLSB=VREF/256, −VREF/2 오프셋). n비트 분해능 1/(2ⁿ−1), 오차는 비례 계수·오프셋·비선형 오차.',
        ],
      ),
      formulas: [
        formula(String.raw`v_O=-\frac{IR_f}{2^4}\sum_{i=0}^{3}D_i2^i`, '4 位权电流型 DAC', '4-bit weighted-current DAC', '4 ビット重み電流型 DAC', '4비트 가중 전류형 DAC'),
        formula(String.raw`v_O=\frac{R_fV_{REF}}{2^4R_1}\sum_{i=0}^{3}D_i2^i`, '实际权电流电路输出', 'Practical weighted-current output', '実用的重み電流回路の出力', '실제 가중 전류 회로 출력'),
        formula(String.raw`v_O=-\frac{V_{REF}}{2^{10}}\frac{R_f}{R}\sum_{i=0}^{9}D_i2^i`, 'AD7533 输出（10 位）', 'AD7533 output (10-bit)', 'AD7533 の出力（10 ビット）', 'AD7533 출력(10비트)'),
        formula(String.raw`\frac{v_O}{v_I}=-\frac{2^{10}}{\sum D_i2^i}`, 'AD7533 可编程增益', 'AD7533 programmable gain', 'AD7533 プログラマブル利得', 'AD7533 프로그래머블 이득'),
      ],
    },
    {
      id: 'd10-adc-steps',
      title: loc(
        'A/D 转换的四个过程、采样保持与量化误差',
        'A/D conversion steps, sample-and-hold, and quantization error',
        'A/D 変換の 4 過程、サンプルホールド、量子化誤差',
        'A/D 변환 네 단계, 샘플-홀드, 양자화 오차',
      ),
      tag: 'model',
      points: locList(
        [
          'A/D 转换包括采样、保持、量化、编码四个过程：采样把时间连续信号变为时间离散信号，保持为量化编码提供稳定电平，量化把幅值归到离散电平，编码用二进制代码表示量化值。',
          '采样定理：fs ≥ 2f_imax（f_imax 为输入信号最高频率分量）；采样保持电路由 A1、模拟开关、保持电容 CH、A2 及控制电路组成，S(t)=1 开关闭合（采样），S(t)=0 断开（保持）。',
          '只舍不入量化（0~1V，3 位）：Δ=1LSB=1/8V；不足 1Δ 舍弃、达到 1Δ 计 1Δ，编码 000~111；最大量化误差 εmax=1LSB=1/8V。',
          '四舍五入量化（0~1V，3 位）：Δ=1LSB=2/15V；量化电平 0、Δ、…、7Δ=14/15V，不足 Δ/2 舍弃、达到 Δ/2 进 1；最大量化误差 εmax=LSB/2=1/15V；量化误差属原理误差，位数越多越小。',
        ],
        [
          'A/D conversion has four steps: sampling converts a continuous-time signal to discrete time, holding keeps the level stable for quantization and encoding, quantization rounds the amplitude to discrete levels, and encoding represents each level by a binary code.',
          'Sampling theorem: fs ≥ 2f_imax, where f_imax is the highest-frequency component of the input. The sample-and-hold circuit contains A1, an analog switch, hold capacitor CH, A2, and a control circuit; S(t)=1 closes the switch (sample), S(t)=0 opens it (hold).',
          'Truncation quantization (0–1 V, 3 bits): Δ=1LSB=1/8 V; discard fractions below 1Δ and count each full 1Δ, giving codes 000–111; maximum quantization error εmax=1LSB=1/8 V.',
          'Rounding quantization (0–1 V, 3 bits): Δ=1LSB=2/15 V; levels are 0, Δ, …, 7Δ=14/15 V; discard below Δ/2 and round up at Δ/2 or above; maximum error εmax=LSB/2=1/15 V. Quantization error is intrinsic and decreases with more bits.',
        ],
        [
          'A/D 変換はサンプル、ホールド、量子化、符号化の 4 過程。サンプルで時間連続信号を時間離散にし、ホールドで量子化・符号化のため電平を安定に保ち、量子化で振幅を離散レベルに丸め、符号化で二進コードにします。',
          'サンプリング定理：fs ≥ 2f_imax（f_imax は入力の最高周波数成分）。サンプルホールド回路は A1、アナログスイッチ、保持容量 CH、A2、制御回路で構成。S(t)=1 でスイッチ閉（サンプル）、S(t)=0 で開（保持）。',
          '切り捨て量子化（0~1V、3 ビット）：Δ=1LSB=1/8V。1Δ 未満を捨て、1Δ 以上を 1Δ と数え、符号 000~111。最大量子化誤差 εmax=1LSB=1/8V。',
          '四捨五入量子化（0~1V、3 ビット）：Δ=1LSB=2/15V。量子化レベルは 0、Δ、…、7Δ=14/15V。Δ/2 未満を捨て Δ/2 以上を切り上げ。最大誤差 εmax=LSB/2=1/15V。量子化誤差は原理誤差でビット数が多いほど小さい。',
        ],
        [
          'A/D 변환은 샘플링, 유지, 양자화, 부호화의 네 단계입니다. 샘플링은 시간 연속 신호를 시간 이산으로, 유지는 양자화·부호화에 안정된 레벨을 제공하고, 양자화는 진폭을 이산 레벨로 반올림하며, 부호화는 2진 코드로 표현합니다.',
          '샘플링 정리: fs ≥ 2f_imax(f_imax는 입력의 최고 주파수 성분). 샘플-홀드 회로는 A1, 아날로그 스위치, 유지 커패시터 CH, A2, 제어 회로로 구성. S(t)=1이면 스위치 닫힘(샘플링), S(t)=0이면 열림(유지).',
          '버림 양자화(0~1V, 3비트): Δ=1LSB=1/8V. 1Δ 미만은 버리고 1Δ 이상은 1Δ로 세어 코드 000~111. 최대 양자화 오차 εmax=1LSB=1/8V.',
          '반올림 양자화(0~1V, 3비트): Δ=1LSB=2/15V. 양자화 레벨은 0, Δ, …, 7Δ=14/15V. Δ/2 미만은 버리고 Δ/2 이상은 올림. 최대 오차 εmax=LSB/2=1/15V. 양자화 오차는 원리 오차이며 비트 수가 많을수록 작아집니다.',
        ],
      ),
      formulas: [
        formula(String.raw`f_s\ge2f_{i\max}`, '采样定理', 'Sampling theorem', 'サンプリング定理', '샘플링 정리'),
        formula(String.raw`\Delta=1\mathrm{LSB},\qquad \varepsilon_{\max}=1\mathrm{LSB}\ \text{(只舍不入)}`, '只舍不入量化最大误差', 'Truncation quantization error', '切り捨て量子化の最大誤差', '버림 양자화 최대 오차'),
        formula(String.raw`\Delta=\frac{2}{15}\,\mathrm{V}\ (3\text{位},0\sim1\mathrm{V}),\qquad \varepsilon_{\max}=\frac{\mathrm{LSB}}{2}=\frac{1}{15}\,\mathrm{V}`, '四舍五入量化最大误差', 'Rounding quantization error', '四捨五入量子化の最大誤差', '반올림 양자화 최대 오차'),
      ],
    },
    {
      id: 'd10-adc-flash-sar',
      title: loc(
        '并行比较型与逐次比较型 A/D 转换器',
        'Flash and successive-approximation A/D converters',
        '並列比較型と逐次近似型 A/D 変換器',
        '병렬 비교형과 축차 근사형 A/D 변환기',
      ),
      tag: 'block',
      points: locList(
        [
          '并行比较型（3 位）：电阻串产生 (2k−1)VREF/15（k=1…7）共 7 个参考电压，vI 同时加到 7 个比较器，比较结果由 D 触发器锁存，再经优先编码器输出 D2D1D0。',
          '比较器与编码关系：vI 落在 [(2k−1)VREF/15,(2k+1)VREF/15] 时输出 k；例 vI=8VREF/15 时 C1~C7 输出 0001111，编码为 100；3 位需 7 个比较器、7 个触发器、8 个电阻，转换最快但元件数随位数指数增长；集成产品如 AD9012（TTL 8 位）、AD9002（ECL 8 位）、AD9020（TTL 10 位）。',
          '逐次比较型（SAR）：由电压比较器、控制逻辑、移位寄存器、数据寄存器、D/A 转换器（VREF）构成闭环，逐位试探并保留合适位；位数越多精度越高，转换时间与位数 n 和时钟频率有关。',
          '逐次比较例：VREF=10V、vI=6.84V、8 位，CP 周期 10μs，试探电压依次为 5.000、7.500、6.250、6.875、6.5625、6.71875、6.796875、6.8359375V，输出 D7…D0=10101111（6.8359375V），转换时间 8×10μs=80μs。',
        ],
        [
          'Flash ADC (3-bit): a resistor string generates 7 references (2k−1)VREF/15 (k=1…7); vI drives all 7 comparators at once, D flip-flops latch the results, and a priority encoder outputs D2D1D0.',
          'Comparator/encoding relation: if vI lies in [(2k−1)VREF/15,(2k+1)VREF/15] the output is k; e.g. vI=8VREF/15 gives comparator outputs 0001111 and code 100. Three bits need 7 comparators, 7 flip-flops, and 8 resistors; it is the fastest, but component count grows exponentially with bits. Examples: AD9012 (TTL 8-bit), AD9002 (ECL 8-bit), AD9020 (TTL 10-bit).',
          'SAR ADC: voltage comparator, control logic, shift register, data register, and D/A converter (VREF) form a closed loop that tests bits one by one and keeps the appropriate bits. More bits give higher accuracy; conversion time depends on n and the clock frequency.',
          'SAR example: VREF=10 V, vI=6.84 V, 8 bits, CP period 10 μs. Trial voltages are 5.000, 7.500, 6.250, 6.875, 6.5625, 6.71875, 6.796875, and 6.8359375 V, giving D7…D0=10101111 (6.8359375 V); conversion time is 8×10 μs=80 μs.',
        ],
        [
          '並列比較型（3 ビット）：抵抗列で (2k−1)VREF/15（k=1…7）の 7 基準電圧を作り、vI を 7 比較器へ同時に加えます。比較結果を D フリップフロップに保持し、優先エンコーダで D2D1D0 を出力します。',
          '比較器と符号の関係：vI が [(2k−1)VREF/15,(2k+1)VREF/15] にあるとき出力は k。例 vI=8VREF/15 で C1~C7 は 0001111、符号は 100。3 ビットで比較器 7、フリップフロップ 7、抵抗 8 個。最速ですが素子数はビット数とともに指数増加。AD9012（TTL 8 ビット）、AD9002（ECL 8 ビット）、AD9020（TTL 10 ビット）。',
          '逐次近似型（SAR）：電圧比較器、制御論理、シフトレジスタ、データレジスタ、D/A 変換器（VREF）の帰還ループで 1 ビットずつ試し、適切なビットを残します。ビット数が多いほど高精度で、変換時間は n とクロック周波数で決まります。',
          '逐次近似の例：VREF=10V、vI=6.84V、8 ビット、CP 周期 10μs。試行電圧は 5.000、7.500、6.250、6.875、6.5625、6.71875、6.796875、6.8359375V で、出力 D7…D0=10101111（6.8359375V）、変換時間 8×10μs=80μs。',
        ],
        [
          '병렬 비교형(3비트): 저항 열로 (2k−1)VREF/15(k=1…7)의 기준 전압 7개를 만들고 vI를 7개 비교기에 동시에 인가합니다. 비교 결과를 D 플립플롭에 래치한 뒤 우선 인코더로 D2D1D0를 출력합니다.',
          '비교기와 코드 관계: vI가 [(2k−1)VREF/15,(2k+1)VREF/15]에 있으면 출력은 k. 예: vI=8VREF/15이면 C1~C7은 0001111, 코드 100. 3비트에 비교기 7개, 플립플롭 7개, 저항 8개가 필요하며 가장 빠르지만 소자 수가 비트 수에 따라 지수적으로 증가. AD9012(TTL 8비트), AD9002(ECL 8비트), AD9020(TTL 10비트).',
          '축차 근사형(SAR): 전압 비교기, 제어 논리, 시프트 레지스터, 데이터 레지스터, D/A 변환기(VREF)가 궤환 루프를 이루어 비트를 하나씩 시험하고 적절한 비트를 남깁니다. 비트 수가 많을수록 정밀도가 높고 변환 시간은 n과 클록 주파수에 좌우됩니다.',
          '축차 근사 예: VREF=10V, vI=6.84V, 8비트, CP 주기 10μs. 시험 전압은 5.000, 7.500, 6.250, 6.875, 6.5625, 6.71875, 6.796875, 6.8359375V이고 출력 D7…D0=10101111(6.8359375V), 변환 시간 8×10μs=80μs.',
        ],
      ),
      formulas: [
        formula(String.raw`V_k=\frac{(2k-1)V_{REF}}{15},\quad k=1,2,\ldots,7`, '3 位并行比较型 ADC 参考电压', '3-bit flash ADC references', '3 ビット並列比較型 ADC の基準電圧', '3비트 병렬 비교형 ADC 기준 전압'),
        formula(String.raw`f_s\ge2f_{i\max}\quad(\text{并行：}\ <50\mathrm{ns})`, '并行比较型速度指标', 'Flash conversion speed', '並列比較型の速度指標', '병렬 비교형 속도 지표'),
        formula(String.raw`t_{conv}=nT_{CP}\quad(8\times10\,\mu s=80\,\mu s)`, '逐次比较型转换时间', 'SAR conversion time', '逐次近似型の変換時間', '축차 근사형 변환 시간'),
      ],
    },
    {
      id: 'd10-adc-dual',
      title: loc(
        '双积分型 A/D 转换器与 ADC0804 典型应用',
        'Dual-slope A/D converter and the ADC0804 application',
        '二重積分型 A/D 変換器と ADC0804 の応用',
        '이중 적분형 A/D 변환기와 ADC0804 응용',
      ),
      tag: 'block',
      points: locList(
        [
          '双积分型组成：模拟开关 S1（选 +vI 或 −VREF）、S2（电容放电复位）、积分器 R、C 与运放、比较器 C、控制门 G、n 级计数器与输出寄存器；先清零并放电，再对 vI 定时积分 T1=2ⁿTc，随后对 −VREF 反积分到 vO=0。',
          '定量关系：VP=−(T1/τ)VI，T2=(VI/VREF)T1，λ=T2/Tc=(2ⁿ/VREF)VI，计数值 λ 即输出数字量；优点：结果与 RC 无关、T1 内取输入平均值故抗工频干扰强、只要求时钟在一个转换周期内稳定；缺点：转换速度慢（几百 μs~ms 级）。',
          'ADC0804 典型应用：单通道 8 位 ADC，模拟输入 vI 进入 ADC0804，CS、RD、WR、INTR 接控制总线，D0~D7 接 8 位数据总线；数据总线连接 RAM（CS、RD/WR）与微处理器控制器，实现转换结果读取与存储。',
          '使用注意：控制信号与转换时序配合，典型时序含 ALE、START、INN、OE、EOC 与数据输出；需进行零点、满刻度及参考电压 VREF 调节；模拟地 AGND 与数字地 DGND 分开布线并仅在一处连接。',
        ],
        [
          'Dual-slope structure: analog switch S1 (selects +vI or −VREF), S2 (discharges C), integrator R, C, and op-amp, comparator C, gate G, n-stage counter and output register. After clearing and discharging, integrate vI for a fixed T1=2ⁿTc, then integrate −VREF back to vO=0.',
          'Relations: VP=−(T1/τ)VI, T2=(VI/VREF)T1, λ=T2/Tc=(2ⁿ/VREF)VI; the count λ is the digital output. Advantages: result independent of RC, input averaging over T1 gives strong rejection of power-line interference, and the clock need only be stable within one conversion cycle. Drawback: slow (hundreds of μs to ms).',
          'ADC0804 application: a single-channel 8-bit ADC with analog input vI; CS, RD, WR, and INTR connect to the control bus, while D0–D7 connect to the 8-bit data bus. The data bus links RAM (CS, RD/WR) and the microprocessor controller for reading and storing conversion results.',
          'Usage notes: coordinate control signals and conversion timing (typical signals include ALE, START, INN, OE, EOC, and data output); adjust zero, full scale, and VREF; route analog ground AGND and digital ground DGND separately and join them at a single point.',
        ],
        [
          '二重積分型の構成：アナログスイッチ S1（+vI か −VREF を選択）、S2（容量放電リセット）、積分器 R・C・演算増幅器、比較器 C、制御ゲート G、n 段カウンタと出力レジスタ。まずクリア・放電し、vI を T1=2ⁿTc だけ積分した後、−VREF で vO=0 まで逆積分します。',
          '関係式：VP=−(T1/τ)VI、T2=(VI/VREF)T1、λ=T2/Tc=(2ⁿ/VREF)VI で、計数値 λ がディジタル出力。長所：結果が RC に無関係、T1 内の入力平均により工頻雑音に強く、クロックは 1 変換周期内で安定ならよい。短所：速度が遅い（数百 μs~ms）。',
          'ADC0804 の応用：単一チャネル 8 ビット ADC で、アナログ入力 vI を入力。CS・RD・WR・INTR を制御バスへ、D0~D7 を 8 ビットデータバスへ接続。データバスは RAM（CS、RD/WR）とマイクロプロセッサ制御部をつなぎ、変換結果を読み出し保存します。',
          '使用上の注意：制御信号と変換タイミングを合わせます（代表信号 ALE、START、INN、OE、EOC、データ出力）。零点・フルスケール・VREF を調整し、アナログ接地 AGND とディジタル接地 DGND を分けて配線し一点で接続します。',
        ],
        [
          '이중 적분형 구성: 아날로그 스위치 S1(+vI 또는 −VREF 선택), S2(커패시터 방전 리셋), 적분기 R·C·연산증폭기, 비교기 C, 제어 게이트 G, n단 카운터와 출력 레지스터. 먼저 클리어·방전한 뒤 vI를 T1=2ⁿTc 동안 적분하고, 다음 −VREF로 vO=0까지 역적분합니다.',
          '관계식: VP=−(T1/τ)VI, T2=(VI/VREF)T1, λ=T2/Tc=(2ⁿ/VREF)VI이며 계수값 λ가 디지털 출력. 장점: 결과가 RC와 무관, T1 동안 입력 평균으로 전원 잡음에 강함, 클록은 한 변환 주기 동안만 안정하면 됨. 단점: 속도가 느림(수백 μs~ms).',
          'ADC0804 응용: 단일 채널 8비트 ADC로 아날로그 입력 vI가 들어가고 CS·RD·WR·INTR을 제어 버스에, D0~D7을 8비트 데이터 버스에 연결. 데이터 버스는 RAM(CS, RD/WR)과 마이크로프로세서 제어부를 연결하여 변환 결과를 읽고 저장합니다.',
          '사용 시 주의: 제어 신호와 변환 타이밍을 맞추며 대표 신호는 ALE, START, INN, OE, EOC, 데이터 출력. 영점·풀스케일·VREF를 조정하고 아날로그 접지 AGND와 디지털 접지 DGND를 분리 배선하여 한 점에서 연결.',
        ],
      ),
      formulas: [
        formula(String.raw`T_1=2^nT_C,\qquad T_2=\frac{V_I}{V_{REF}}T_1`, '双积分两阶段时间', 'Dual-slope integration times', '二重積分の 2 段階時間', '이중 적분 두 단계 시간'),
        formula(String.raw`\lambda=\frac{T_2}{T_C}=\frac{2^n}{V_{REF}}V_I=Q_{n-1}\cdots Q_0`, '双积分型 ADC 输出数字量', 'Dual-slope ADC output code', '二重積分型 ADC の出力ディジタル量', '이중 적분형 ADC 출력 디지털값'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`v_O=-V_{REF}N_B,\qquad N_B=\sum_{i=0}^{3}D_i2^i\quad(\text{权电阻},R_f=R)`, '权电阻网络 DAC 输出', 'Weighted-resistor DAC output', '重み抵抗網 DAC の出力', '가중 저항 DAC 출력'),
    formula(String.raw`v_O=-\frac{V_{REF}R_f}{2^nR}\sum_{i=0}^{n-1}D_i2^i=-KN_B`, '倒 T 形 R-2R DAC 输出', 'Inverted R-2R DAC output', '逆 T 形 R-2R DAC の出力', '역 T형 R-2R DAC 출력'),
    formula(String.raw`v_O=-\frac{IR_f}{2^4}\sum_{i=0}^{3}D_i2^i\ \Rightarrow\ v_O=\frac{R_fV_{REF}}{2^4R_1}\sum_{i=0}^{3}D_i2^i`, '权电流型 DAC 输出', 'Weighted-current DAC output', '重み電流型 DAC の出力', '가중 전류형 DAC 출력'),
    formula(String.raw`v_O=-\frac{V_{REF}}{2^{10}}\frac{R_f}{R}\sum_{i=0}^{9}D_i2^i`, 'AD7533 输出（10 位）', 'AD7533 output (10-bit)', 'AD7533 の出力（10 ビット）', 'AD7533 출력(10비트)'),
    formula(String.raw`\text{分辨率}=\frac{1}{2^n-1},\qquad V_{LSB}=\frac{V_{REF}}{256}\ (8\text{位})`, 'DAC 分辨率与双极性 LSB', 'DAC resolution and bipolar LSB', 'DAC 分解能と双極性 LSB', 'DAC 분해능과 양극성 LSB'),
    formula(String.raw`f_s\ge2f_{i\max},\qquad \Delta=1\mathrm{LSB}`, '采样定理与量化单位', 'Sampling theorem and quantization step', 'サンプリング定理と量子化単位', '샘플링 정리와 양자화 단위'),
    formula(String.raw`\varepsilon_{\max}=1\mathrm{LSB}\ (\text{只舍不入}),\qquad \varepsilon_{\max}=\frac{\mathrm{LSB}}{2}\ (\text{四舍五入})`, '两种量化方式最大误差', 'Maximum error of the two quantization methods', '2 方式の最大量子化誤差', '두 양자화 방식의 최대 오차'),
    formula(String.raw`V_k=\frac{(2k-1)V_{REF}}{15},\ k=1\ldots7;\qquad D_2D_1D_0\ \text{由优先编码器输出}`, '3 位并行比较型 ADC 阈值', '3-bit flash ADC thresholds', '3 ビット並列比較型 ADC のしきい値', '3비트 병렬 비교형 ADC 문턱값'),
    formula(String.raw`T_1=2^nT_C,\qquad T_2=\frac{V_I}{V_{REF}}T_1,\qquad \lambda=\frac{2^n}{V_{REF}}V_I`, '双积分型 ADC 转换关系', 'Dual-slope ADC conversion relation', '二重積分型 ADC の変換関係', '이중 적분형 ADC 변환 관계'),
  ],
  examples: [
    {
      title: loc('4 位倒 T 形 R-2R DAC 的输出电压', 'Output voltage of a 4-bit inverted R-2R DAC', '4 ビット逆 T 形 R-2R DAC の出力電圧', '4비트 역 T형 R-2R DAC의 출력 전압'),
      problem: loc(
        '4 位倒 T 形 R-2R DAC 中 VREF = 10 V、Rf = R，输入数字码 D3D2D1D0 = 1010。求输出模拟电压 vO、最小输出电压增量（1LSB）和最大输出电压。',
        'A 4-bit inverted R-2R DAC has VREF = 10 V and Rf = R; the input code is D3D2D1D0 = 1010. Find vO, the minimum output step (1 LSB), and the maximum output voltage.',
        '4 ビット逆 T 形 R-2R DAC で VREF = 10 V、Rf = R、入力コード D3D2D1D0 = 1010 のとき、出力電圧 vO、最小出力増分（1LSB）、最大出力電圧を求めよ。',
        '4비트 역 T형 R-2R DAC에서 VREF = 10 V, Rf = R, 입력 코드 D3D2D1D0 = 1010일 때 출력 전압 vO, 최소 출력 증분(1LSB), 최대 출력 전압을 구하시오.',
      ),
      steps: [
        {
          text: loc('输入码对应的数字值 N_B = D3·2³ + D2·2² + D1·2¹ + D0·2⁰。', 'The input code has value N_B = D3·2³ + D2·2² + D1·2¹ + D0·2⁰.', '入力コードの数値は N_B = D3·2³ + D2·2² + D1·2¹ + D0·2⁰ です。', '입력 코드의 값은 N_B = D3·2³ + D2·2² + D1·2¹ + D0·2⁰입니다.'),
          tex: String.raw`N_B=1\times2^3+0\times2^2+1\times2^1+0\times2^0=10`,
        },
        {
          text: loc('代入倒 T 形 DAC 输出公式，vO 与 N_B 成正比且反相。', 'Substitute into the inverted R-2R formula: vO is proportional to N_B with inverted polarity.', '逆 T 形 DAC の出力式に代入すると、vO は N_B に比例し極性は反転します。', '역 T형 DAC 출력식에 대입하면 vO는 N_B에 비례하고 극성이 반전됩니다.'),
          tex: String.raw`v_O=-\frac{V_{REF}R_f}{2^4R}N_B=-\frac{10}{16}\times10=-6.25\,\mathrm{V}`,
        },
        {
          text: loc('最小增量 Δ = VREF/2⁴（Rf=R），最大输出对应 N_B=15。', 'The minimum step is Δ = VREF/2⁴ (Rf=R), and maximum output corresponds to N_B=15.', '最小増分 Δ = VREF/2⁴（Rf=R）、最大出力は N_B=15 に対応します。', '최소 증분 Δ = VREF/2⁴(Rf=R), 최대 출력은 N_B=15에 해당합니다.'),
          tex: String.raw`1\mathrm{LSB}=\frac{10}{16}=0.625\,\mathrm{V},\qquad |v_{O\max}|=\frac{15}{16}\times10=9.375\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`v_O=-6.25\,\mathrm{V},\quad 1\mathrm{LSB}=0.625\,\mathrm{V},\quad |v_{O\max}|=9.375\,\mathrm{V}`,
    },
    {
      title: loc('3 位并行比较型 ADC 的编码', 'Code of a 3-bit flash ADC', '3 ビット並列比較型 ADC の符号', '3비트 병렬 비교형 ADC 코드'),
      problem: loc(
        '3 位并行比较型 ADC 采用 VREF = 15 V，电阻串产生 13、11、9、7、5、3、1 V 七个参考电压。若输入 vI = 8 V，比较器 C1~C7 输出是什么？输出数字量 D2D1D0 为多少？',
        'A 3-bit flash ADC uses VREF = 15 V, and the resistor string generates seven references 13, 11, 9, 7, 5, 3, 1 V. If vI = 8 V, what are comparator outputs C1–C7 and the digital output D2D1D0?',
        '3 ビット並列比較型 ADC で VREF = 15 V、抵抗列が 13、11、9、7、5、3、1 V の 7 基準電圧を作ります。vI = 8 V のとき比較器 C1~C7 の出力とディジタル出力 D2D1D0 を求めよ。',
        '3비트 병렬 비교형 ADC에서 VREF = 15 V이고 저항 열이 13, 11, 9, 7, 5, 3, 1 V의 기준 전압 7개를 만듭니다. vI = 8 V일 때 비교기 C1~C7 출력과 디지털 출력 D2D1D0를 구하시오.',
      ),
      steps: [
        {
          text: loc('比较器同相端接参考电压、反相端接 vI；参考电压低于 vI 时输出 1。8 V 高于 5、3、1 V 而低于 13、11、9、7 V。', 'Each comparator compares its reference (non-inverting input) with vI (inverting input); it outputs 1 when the reference is below vI. 8 V exceeds 5, 3, 1 V but is below 13, 11, 9, 7 V.', '各比較器は非反転入力に基準電圧、反転入力に vI を接続し、基準電圧が vI より低いとき 1 を出力します。8 V は 5、3、1 V より高く、13、11、9、7 V より低い値です。', '각 비교기는 비반전 입력에 기준 전압, 반전 입력에 vI를 연결하며 기준 전압이 vI보다 낮을 때 1을 출력합니다. 8 V는 5, 3, 1 V보다 높고 13, 11, 9, 7 V보다 낮습니다.'),
          tex: String.raw`C_1C_2C_3C_4C_5C_6C_7=0001111`,
        },
        {
          text: loc('优先编码器根据最高有效比较器位置编码：8 V 落在 7 V 与 9 V 之间（VREF=15 V 时即 7/15~9/15），对应第 4 档。', 'The priority encoder encodes the highest active comparator: 8 V lies between 7 V and 9 V (7/15–9/15 of VREF=15 V), corresponding to step 4.', '優先エンコーダは最も上位の有効な比較器で符号化します。8 V は 7 V と 9 V の間（VREF=15 V で 7/15~9/15）にあり、第 4 段階に対応します。', '우선 인코더는 가장 높은 유효 비교기 위치로 부호화합니다. 8 V는 7 V와 9 V 사이(VREF=15 V에서 7/15~9/15)로 4번째 단계에 해당합니다.'),
          tex: String.raw`D_2D_1D_0=100`,
        },
        {
          text: loc('验证：7/15 ≤ 8/15 < 9/15，输出量化值约为 (100)₂ = 4。', 'Check: 7/15 ≤ 8/15 < 9/15, and the output code is (100)₂ = 4.', '確認：7/15 ≤ 8/15 < 9/15 で、出力符号は (100)₂ = 4 です。', '검증: 7/15 ≤ 8/15 < 9/15이고 출력 코드는 (100)₂ = 4입니다.'),
        },
      ],
      answerTex: String.raw`C_1\cdots C_7=0001111,\qquad D_2D_1D_0=100`,
    },
    {
      title: loc('8 位逐次比较型 ADC 的转换过程', 'Conversion of an 8-bit SAR ADC', '8 ビット逐次近似型 ADC の変換過程', '8비트 축차 근사형 ADC 변환 과정'),
      problem: loc(
        '8 位逐次比较型 ADC 的 VREF = 10 V，输入 vI = 6.84 V，时钟周期 10 μs。写出逐次试探的 D/A 输出电压、最终输出码和转换时间。',
        'An 8-bit SAR ADC has VREF = 10 V, vI = 6.84 V, and a 10 μs clock period. Give the successive trial D/A voltages, final output code, and conversion time.',
        '8 ビット逐次近似型 ADC で VREF = 10 V、入力 vI = 6.84 V、クロック周期 10 μs のとき、逐次試行の D/A 出力電圧、最終出力コード、変換時間を求めよ。',
        '8비트 축차 근사형 ADC에서 VREF = 10 V, 입력 vI = 6.84 V, 클록 주기 10 μs일 때 순차 시험 D/A 출력 전압, 최종 출력 코드, 변환 시간을 구하시오.',
      ),
      steps: [
        {
          text: loc('从 MSB 开始逐位置 1 试探：D7=1 时 D/A 输出 5.000 V < vI，保留 D7=1。', 'Starting from the MSB, set each bit to 1 and test: with D7=1 the DAC outputs 5.000 V < vI, so keep D7=1.', 'MSB から 1 ビットずつ 1 を立てて試行します。D7=1 で D/A 出力 5.000 V < vI なので D7=1 を残します。', 'MSB부터 비트를 하나씩 1로 시험합니다. D7=1일 때 D/A 출력 5.000 V < vI이므로 D7=1을 유지합니다.'),
          tex: String.raw`D_7=1:\ v_{O}'=\frac{10}{2}=5.000\,\mathrm{V}<6.84\,\mathrm{V}`,
        },
        {
          text: loc('D6 试 1 得 7.500 V > vI，故 D6=0；D5 试 1 得 6.250 V < vI，保留 D5=1；继续试探 D4~D0。', 'Trying D6=1 gives 7.500 V > vI, so D6=0; trying D5=1 gives 6.250 V < vI, so keep D5=1; continue with D4–D0.', 'D6=1 を試すと 7.500 V > vI なので D6=0。D5=1 を試すと 6.250 V < vI なので D5=1 を残し、D4~D0 を続けます。', 'D6=1을 시험하면 7.500 V > vI이므로 D6=0; D5=1을 시험하면 6.250 V < vI이므로 D5=1 유지; D4~D0를 계속 시험합니다.'),
          tex: String.raw`5.000\to7.500\to6.250\to6.875\to6.5625\to6.71875\to6.796875\to6.8359375\,\mathrm{V}`,
        },
        {
          text: loc('最终保留 D7…D0 = 10101111，对应 6.8359375 V，接近 vI = 6.84 V；8 位共需 8 个时钟周期。', 'The retained code is D7…D0 = 10101111, corresponding to 6.8359375 V, close to vI = 6.84 V; 8 bits take 8 clock periods.', '最終的に D7…D0 = 10101111 が残り、6.8359375 V で vI = 6.84 V に近い値です。8 ビットでは 8 クロック周期必要です。', '최종적으로 D7…D0 = 10101111이 남아 6.8359375 V로 vI = 6.84 V에 가깝습니다. 8비트는 8클록 주기가 필요합니다.'),
          tex: String.raw`D_7\cdots D_0=10101111=(175)_{10},\qquad t_{conv}=8\times10\,\mu s=80\,\mu s`,
        },
      ],
      answerTex: String.raw`D_7\cdots D_0=10101111\ (\approx6.836\,\mathrm{V}),\qquad t_{conv}=80\,\mu s`,
    },
  ],
};

export default lecture;
