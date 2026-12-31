import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-9',
  focus: loc(
    '以 RC 暂态过程为基础，把门电路与 74121、石英晶体、555 定时器接成单稳态、施密特触发器和多谐振荡器，完成脉冲的整形、定时与产生。',
    'Build monostable, Schmitt-trigger, and astable circuits from RC transients, logic gates, the 74121, quartz crystals, and the 555 timer to shape, time, and generate pulses.',
    'RC 過渡現象を土台に、ゲート回路・74121・水晶・555 タイマーを用いて単安定、シュミットトリガー、無安定回路を構成し、パルスの整形・タイミング・発生を行います。',
    'RC 과도 현상을 바탕으로 논리 게이트, 74121, 수정, 555 타이머를 이용해 단안정·슈미트 트리거·무안정 회로를 구성하여 펄스를 정형·타이밍·발생시킵니다.',
  ),
  outline: [
    {
      num: '9.1',
      title: loc('单稳态触发器', 'Monostable multivibrator', '単安定マルチバイブレータ', '단안정 멀티바이브레이터'),
      points: locList(
        [
          '门电路微分型单稳态：CMOS 与非门（正脉冲触发，暂稳态输出 1）或或非门（负脉冲触发，暂稳态输出 0），由 R、C 充电决定暂稳态时间。',
          '输出脉宽 tw = RC ln2 ≈ 0.7RC，恢复时间 tre ≈ 3τd，最高工作频率 fmax < 1/(tw + tre)。',
          '集成单稳态 74121：A1、A2、B 触发控制，外接 Cext（10、11 脚）与 Rext（11 脚→VCC）或用内部 Rint（9 脚），Q（6 脚）、Q̄（1 脚）输出，不可重复触发，tw ≈ 0.7RextCext。',
          '应用：定时（与门选通计数脉冲）、延时、消除噪声（脉宽大于噪声宽度而小于信号脉宽）。',
        ],
        [
          'Gate-type differential monostable: CMOS NAND (positive trigger, quasi-stable output 1) or NOR (negative trigger, quasi-stable output 0); the RC charging time sets the quasi-stable duration.',
          'Pulse width tw = RC ln2 ≈ 0.7RC, recovery time tre ≈ 3τd, maximum frequency fmax < 1/(tw + tre).',
          'Integrated 74121: A1/A2/B trigger control, external Cext (pins 10, 11) and Rext (pin 11→VCC) or internal Rint (pin 9), outputs Q (pin 6) and Q̄ (pin 1); non-retriggerable, tw ≈ 0.7RextCext.',
          'Uses: timing (AND gate gates counter pulses), delay, noise elimination (pulse wider than noise but narrower than signal).',
        ],
        [
          'ゲート式微分型単安定：CMOS 否定論理積（正パルストリガ、準安定出力 1）または否定論理和（負パルストリガ、準安定出力 0）。RC 充電時間が準安定時間を決めます。',
          '出力パルス幅 tw = RC ln2 ≈ 0.7RC、回復時間 tre ≈ 3τd、最高動作周波数 fmax < 1/(tw + tre)。',
          '集積 74121：A1・A2・B でトリガ制御、外付け Cext（10・11 脚）と Rext（11 脚→VCC）または内部 Rint（9 脚）、Q（6 脚）・Q̄（1 脚）出力。再トリガ不可、tw ≈ 0.7RextCext。',
          '応用：タイミング（AND ゲートで計数パルスを選通）、遅延、雑音除去（パルス幅を雑音より広く信号より狭くする）。',
        ],
        [
          '게이트형 미분 단안정: CMOS NAND(양 펄스 트리거, 준안정 출력 1) 또는 NOR(음 펄스 트리거, 준안정 출력 0). RC 충전 시간이 준안정 시간을 결정합니다.',
          '출력 펄스 폭 tw = RC ln2 ≈ 0.7RC, 회복 시간 tre ≈ 3τd, 최고 동작 주파수 fmax < 1/(tw + tre).',
          '집적 74121: A1·A2·B 트리거 제어, 외부 Cext(10·11번 핀)와 Rext(11번 핀→VCC) 또는 내부 Rint(9번 핀), Q(6번 핀)·Q̄(1번 핀) 출력. 재트리거 불가, tw ≈ 0.7RextCext.',
          '응용: 타이밍(AND 게이트로 계수 펄스 선택), 지연, 잡음 제거(펄스 폭이 잡음보다 넓고 신호보다 좁아야 함).',
        ],
      ),
    },
    {
      num: '9.2',
      title: loc('施密特触发器', 'Schmitt trigger', 'シュミットトリガー', '슈미트 트리거'),
      points: locList(
        [
          '电平触发器件，输入上升与下降对应两个不同阈值：正向阈值 VT+ 与负向阈值 VT−，输出在两者之间形成回差 ΔVT。',
          '门电路施密特触发器：两级反相器 G1、G2，R1 串联输入、R2 从输出反馈到 G1 输入，要求 R1 < R2、VTH ≈ VDD/2；VT+ = (1 + R1/R2)VTH，VT− = (1 − R1/R2)VTH，ΔVT ≈ (R1/R2)VDD。',
          '集成施密特触发器为 CMOS 晶体管级结构：施密特电路（TP1~TP3、TN1~TN3 正反馈）→ 整形电路（TP4、TN4、TP5、TN5）→ 输出电路（TP6、TN6）。',
          '应用：波形变换、波形整形、消除干扰（合理选择回差）、幅度鉴别。',
        ],
        [
          'Level-triggered device with two thresholds: positive-going VT+ and negative-going VT−; the difference is the hysteresis ΔVT.',
          'Gate Schmitt trigger: two inverters G1, G2; R1 in series with the input and R2 feeding the output back to the G1 input, with R1 < R2 and VTH ≈ VDD/2. VT+ = (1 + R1/R2)VTH, VT− = (1 − R1/R2)VTH, ΔVT ≈ (R1/R2)VDD.',
          'The integrated Schmitt trigger is a transistor-level CMOS circuit: Schmitt stage (TP1–TP3, TN1–TN3 positive feedback) → shaping stage (TP4, TN4, TP5, TN5) → output stage (TP6, TN6).',
          'Uses: waveform conversion, waveform shaping, noise rejection (choose hysteresis properly), amplitude discrimination.',
        ],
        [
          'レベルトリガ素子で、立ち上がりと立ち下がりに二つのしきい値 VT+・VT− を持ち、その差がヒステリシス ΔVT です。',
          'ゲート式シュミットトリガー：2 段のインバータ G1・G2、入力に直列 R1、出力から G1 入力へ帰還 R2。R1 < R2、VTH ≈ VDD/2。VT+ = (1 + R1/R2)VTH、VT− = (1 − R1/R2)VTH、ΔVT ≈ (R1/R2)VDD。',
          '集積シュミットトリガーは CMOS トランジスタレベル：シュミット回路（TP1~TP3、TN1~TN3 の正帰還）→ 整形回路（TP4、TN4、TP5、TN5）→ 出力回路（TP6、TN6）。',
          '応用：波形変換、波形整形、雑音除去（ヒステリシスを適切に選ぶ）、振幅識別。',
        ],
        [
          '레벨 트리거 소자로 상승·하강에 두 문턱값 VT+·VT−를 가지며, 그 차이가 히스테리시스 ΔVT입니다.',
          '게이트 슈미트 트리거: 2단 인버터 G1·G2, 입력에 직렬 R1, 출력에서 G1 입력으로 궤환 R2. R1 < R2, VTH ≈ VDD/2. VT+ = (1 + R1/R2)VTH, VT− = (1 − R1/R2)VTH, ΔVT ≈ (R1/R2)VDD.',
          '집적 슈미트 트리거는 CMOS 트랜지스터 레벨 구조: 슈미트 회로(TP1~TP3, TN1~TN3 정궤환) → 정형 회로(TP4, TN4, TP5, TN5) → 출력 회로(TP6, TN6).',
          '응용: 파형 변환, 파형 정형, 잡음 제거(히스테리시스 적절 선택), 진폭 판별.',
        ],
      ),
    },
    {
      num: '9.3',
      title: loc('多谐振荡器', 'Astable multivibrator', '無安定マルチバイブレータ', '무안정 멀티바이브레이터'),
      points: locList(
        [
          '组成：开关器件（门电路/施密特触发器）产生高低电平，RC 延时环节控制翻转时刻，无需外加触发即可自激振荡。',
          'CMOS 门多谐振荡器：G1、G2 反相器，R 接 vO1–vI，C 接 vO–vI；T1 = RC ln[VDD/(VDD − VTH)]，T2 = RC ln(VDD/VTH)，T = RC ln[VDD²/((VDD − VTH)VTH)]，VTH = VDD/2 时 T = RC ln4 ≈ 1.4RC。',
          '施密特触发器 + RC：T = RC[ln((VDD − VT−)/(VDD − VT+)) + ln((VDD − VT−)/VT−)]。',
          '石英晶体振荡器：利用串联谐振 f = f0 时电抗 X = 0 选频；G1、G2 由 R1、R2 偏置在线性区，C1 耦合、C2 抑制高次谐波；振荡器加 JK 触发器可产生双相脉冲 φ1、φ2。',
        ],
        [
          'Composition: a switching device (gate or Schmitt trigger) generates the two levels and an RC delay network sets the switching instants, giving self-sustained oscillation without an external trigger.',
          'CMOS gate astable: inverters G1, G2; R from vO1 to vI and C from vO to vI. T1 = RC ln[VDD/(VDD − VTH)], T2 = RC ln(VDD/VTH), T = RC ln[VDD²/((VDD − VTH)VTH)]; with VTH = VDD/2, T = RC ln4 ≈ 1.4RC.',
          'Schmitt trigger with RC: T = RC[ln((VDD − VT−)/(VDD − VT+)) + ln((VDD − VT−)/VT−)].',
          'Quartz crystal oscillator: selects f = f0 where the series-resonant reactance X = 0. R1 and R2 bias G1 and G2 into the linear region, C1 couples, C2 suppresses harmonics; adding a JK flip-flop to the oscillator gives two-phase pulses φ1, φ2.',
        ],
        [
          '構成：スイッチ素子（ゲート/シュミットトリガー）が高低レベルを作り、RC 遅延回路が反転時刻を決め、外部トリガなしで自走発振します。',
          'CMOS ゲート無安定回路：インバータ G1・G2、R を vO1–vI に、C を vO–vI に接続。T1 = RC ln[VDD/(VDD − VTH)]、T2 = RC ln(VDD/VTH)、T = RC ln[VDD²/((VDD − VTH)VTH)]。VTH = VDD/2 のとき T = RC ln4 ≈ 1.4RC。',
          'シュミットトリガー + RC：T = RC[ln((VDD − VT−)/(VDD − VT+)) + ln((VDD − VT−)/VT−)]。',
          '水晶発振器：直列共振 f = f0 でリアクタンス X = 0 を利用。R1・R2 で G1・G2 を線形領域にバイアス、C1 結合、C2 高調波抑制。JK フリップフロップを付加すると二相パルス φ1・φ2 が得られます。',
        ],
        [
          '구성: 스위치 소자(게이트/슈미트 트리거)가 고·저 레벨을 만들고 RC 지연 회로가 반전 시각을 결정하여 외부 트리거 없이 자발 진동합니다.',
          'CMOS 게이트 무안정: 인버터 G1·G2, R은 vO1–vI에, C는 vO–vI에 연결. T1 = RC ln[VDD/(VDD − VTH)], T2 = RC ln(VDD/VTH), T = RC ln[VDD²/((VDD − VTH)VTH)]. VTH = VDD/2이면 T = RC ln4 ≈ 1.4RC.',
          '슈미트 트리거 + RC: T = RC[ln((VDD − VT−)/(VDD − VT+)) + ln((VDD − VT−)/VT−)].',
          '수정 발진기: 직렬 공진 f = f0에서 리액턴스 X = 0인 성질을 이용. R1·R2로 G1·G2를 선형 영역에 바이어스, C1 결합, C2 고조파 억제. JK 플립플롭을 더하면 2상 펄스 φ1·φ2를 얻습니다.',
        ],
      ),
    },
    {
      num: '9.4',
      title: loc('555 定时器及其应用', '555 timer and its applications', '555 タイマーとその応用', '555 타이머와 응용'),
      points: locList(
        [
          '555 内部：三个 5kΩ 电阻分压出 2/3VCC 与 1/3VCC；比较器 C1 比较阈值 vI1（6 脚）与 2/3VCC，C2 比较触发 vI2（2 脚）与 1/3VCC；输出经基本 SR 锁存器和输出缓冲反相器到 3 脚，同时驱动集电极开路放电管 T（集电极 7 脚）；4 脚 RD 复位，5 脚 vIC 控制电压，8 脚 VCC，1 脚 GND。',
          '功能：RD=0 时 vO=0、T 导通；vI1 < 2/3VCC 且 vI2 < 1/3VCC 时 vO=1、T 截止；vI1 > 2/3VCC 且 vI2 > 1/3VCC 时 vO=0、T 导通；vI1 < 2/3VCC 且 vI2 > 1/3VCC 时保持。',
          '555 施密特触发器：6、2 脚并接输入 vI，7 脚开路，5 脚经 0.01μF 接地；VT+ = 2/3VCC，VT− = 1/3VCC，ΔVT = 1/3VCC；5 脚外加电压可改变阈值和回差。',
          '555 单稳态：R 接 VCC→7、6 脚，C 接 6 脚→地，触发信号由 2 脚输入，4 脚接 VCC；tw = RC ln3 ≈ 1.1RC；5 脚电压可调脉宽（PWM）。',
          '555 多谐振荡器：R1 接 VCC→7 脚，R2 接 7 脚→6、2 脚，C 接 6、2 脚→地；tPH ≈ 0.7(R1+R2)C，tPL ≈ 0.7R2C，T ≈ 0.7(R1+2R2)C，f ≈ 1.43/((R1+2R2)C)，占空比 q = (R1+R2)/(R1+2R2)。占空比可调：tPH ≈ 0.7RAC，tPL ≈ 0.7RBC，f ≈ 1.43/((RA+RB)C)，q(%) = RA/(RA+RB)×100%。',
        ],
        [
          'Inside the 555: three 5 kΩ resistors divide VCC to 2/3VCC and 1/3VCC; comparator C1 compares threshold vI1 (pin 6) with 2/3VCC, C2 compares trigger vI2 (pin 2) with 1/3VCC; the SR latch and inverting output buffer drive pin 3 and the open-collector discharge transistor T (collector at pin 7). Pin 4 RD resets, pin 5 vIC is the control voltage, pin 8 VCC, pin 1 GND.',
          'Function: RD=0 → vO=0, T on; vI1 < 2/3VCC and vI2 < 1/3VCC → vO=1, T off; vI1 > 2/3VCC and vI2 > 1/3VCC → vO=0, T on; vI1 < 2/3VCC and vI2 > 1/3VCC → hold.',
          '555 Schmitt trigger: pin 6 and pin 2 tied to vI, pin 7 open, pin 5 to ground through 0.01 μF; VT+ = 2/3VCC, VT− = 1/3VCC, ΔVT = 1/3VCC; an external voltage on pin 5 shifts the thresholds and hysteresis.',
          '555 monostable: R from VCC to pins 7 and 6, C from pin 6 to ground, trigger into pin 2, pin 4 to VCC; tw = RC ln3 ≈ 1.1RC; the voltage on pin 5 can modulate the pulse width (PWM).',
          '555 astable: R1 from VCC to pin 7, R2 from pin 7 to pins 6 and 2, C from pins 6 and 2 to ground. tPH ≈ 0.7(R1+R2)C, tPL ≈ 0.7R2C, T ≈ 0.7(R1+2R2)C, f ≈ 1.43/((R1+2R2)C), duty q = (R1+R2)/(R1+2R2). Duty-adjustable: tPH ≈ 0.7RAC, tPL ≈ 0.7RBC, f ≈ 1.43/((RA+RB)C), q(%) = RA/(RA+RB)×100%.',
        ],
        [
          '555 内部：5 kΩ 抵抗 3 個で 2/3VCC と 1/3VCC を作り、比較器 C1 がしきい値 vI1（6 脚）を 2/3VCC と、C2 がトリガ vI2（2 脚）を 1/3VCC と比較します。SR ラッチと反転出力バッファが 3 脚を駆動し、同時にコレクタ開放放電トランジスタ T（コレクタ 7 脚）を駆動します。4 脚 RD はリセット、5 脚 vIC は制御電圧、8 脚 VCC、1 脚 GND。',
          '機能：RD=0 で vO=0・T 導通；vI1 < 2/3VCC かつ vI2 < 1/3VCC で vO=1・T オフ；vI1 > 2/3VCC かつ vI2 > 1/3VCC で vO=0・T 導通；vI1 < 2/3VCC かつ vI2 > 1/3VCC で保持。',
          '555 シュミットトリガー：6・2 脚を入力 vI に並接、7 脚開放、5 脚は 0.01μF で接地。VT+ = 2/3VCC、VT− = 1/3VCC、ΔVT = 1/3VCC。5 脚に外部電圧を加えるとしきい値とヒステリシスが変わります。',
          '555 単安定：R を VCC→7・6 脚、C を 6 脚→接地、トリガは 2 脚、4 脚は VCC。tw = RC ln3 ≈ 1.1RC。5 脚電圧でパルス幅を変えられ（PWM）、可変できます。',
          '555 無安定：R1 を VCC→7 脚、R2 を 7 脚→6・2 脚、C を 6・2 脚→接地。tPH ≈ 0.7(R1+R2)C、tPL ≈ 0.7R2C、T ≈ 0.7(R1+2R2)C、f ≈ 1.43/((R1+2R2)C)、デューティ q = (R1+R2)/(R1+2R2)。デューティ可変：tPH ≈ 0.7RAC、tPL ≈ 0.7RBC、f ≈ 1.43/((RA+RB)C)、q(%) = RA/(RA+RB)×100%。',
        ],
        [
          '555 내부: 5 kΩ 저항 3개가 2/3VCC와 1/3VCC를 만들고, 비교기 C1은 문턱 vI1(6번 핀)을 2/3VCC와, C2는 트리거 vI2(2번 핀)를 1/3VCC와 비교합니다. SR 래치와 반전 출력 버퍼가 3번 핀을 구동하며 동시에 컬렉터오픈 방전 트랜지스터 T(컬렉터 7번 핀)를 구동합니다. 4번 핀 RD는 리셋, 5번 핀 vIC는 제어 전압, 8번 핀 VCC, 1번 핀 GND.',
          '기능: RD=0이면 vO=0·T 도통; vI1 < 2/3VCC이고 vI2 < 1/3VCC이면 vO=1·T 차단; vI1 > 2/3VCC이고 vI2 > 1/3VCC이면 vO=0·T 도통; vI1 < 2/3VCC이고 vI2 > 1/3VCC이면 유지.',
          '555 슈미트 트리거: 6·2번 핀을 입력 vI에 병렬 연결, 7번 핀 개방, 5번 핀은 0.01μF로 접지. VT+ = 2/3VCC, VT− = 1/3VCC, ΔVT = 1/3VCC. 5번 핀에 외부 전압을 가하면 문턱값과 히스테리시스가 변합니다.',
          '555 단안정: R은 VCC→7·6번 핀, C는 6번 핀→접지, 트리거는 2번 핀, 4번 핀은 VCC. tw = RC ln3 ≈ 1.1RC. 5번 핀 전압으로 펄스 폭을 조절할 수 있습니다(PWM).',
          '555 무안정: R1은 VCC→7번 핀, R2는 7번 핀→6·2번 핀, C는 6·2번 핀→접지. tPH ≈ 0.7(R1+R2)C, tPL ≈ 0.7R2C, T ≈ 0.7(R1+2R2)C, f ≈ 1.43/((R1+2R2)C), 듀티 q = (R1+R2)/(R1+2R2). 듀티 가변: tPH ≈ 0.7RAC, tPL ≈ 0.7RBC, f ≈ 1.43/((RA+RB)C), q(%) = RA/(RA+RB)×100%.',
        ],
      ),
    },
  ],
  figures: [
    {
      id: 'd9-monostable',
      title: loc(
        '微分型单稳态触发器与 74121 集成单稳态触发器',
        'Differential monostable and the 74121 integrated monostable',
        '微分型単安定回路と集積単安定 74121',
        '미분형 단안정 회로와 74121 집적 단안정',
      ),
      tag: 'circuit',
      points: locList(
        [
          'CMOS 与非门微分型单稳态：稳态 vO=0，输入正脉冲经 Cd、Rd 微分产生 vd，使电路翻转进入暂稳态 vO=1；C 经 R 充电到 VTH 后自动返回稳态。',
          '输出脉宽 tw = RC ln2 ≈ 0.7RC；恢复时间 tre ≈ 3τd；最高工作频率 fmax < 1/(tw + tre)。',
          '74121 不可重复触发：暂稳态 Q=1、Q̄=0，G4 关闭使暂稳态期间不再响应触发；外接 Cext 接 10、11 脚，Rext 由 11 脚接 VCC（或用内部 Rint 9 脚接 VCC）。',
          '74121 触发条件：A1=A2=H 且 B 下降沿；或 B=H 且 A1、A2 中有一个或两个下降沿；或 A1、A2 中有低电平且 B 上升沿。输出脉宽 tw ≈ 0.7RextCext。',
        ],
        [
          'CMOS NAND differential monostable: steady state vO=0; a positive input pulse is differentiated by Cd and Rd to vd, flipping the circuit to the quasi-stable state vO=1; C then charges through R to VTH and the circuit returns to steady state.',
          'Pulse width tw = RC ln2 ≈ 0.7RC; recovery time tre ≈ 3τd; maximum frequency fmax < 1/(tw + tre).',
          'The 74121 is non-retriggerable: in the quasi-stable state Q=1, Q̄=0 and G4 is closed, so further triggers are ignored. External Cext goes to pins 10 and 11; Rext runs from pin 11 to VCC (or use internal Rint at pin 9 to VCC).',
          '74121 triggering: A1=A2=H with a falling edge on B; or B=H with a falling edge on A1 or A2 (or both); or A1/A2 low with a rising edge on B. Output width tw ≈ 0.7RextCext.',
        ],
        [
          'CMOS NAND 微分型単安定：定常 vO=0。正の入力パルスを Cd・Rd で微分して vd を作り、準安定 vO=1 へ反転します。C が R を通じて VTH まで充電されると自動的に定常へ戻ります。',
          '出力パルス幅 tw = RC ln2 ≈ 0.7RC、回復時間 tre ≈ 3τd、最高周波数 fmax < 1/(tw + tre)。',
          '74121 は再トリガ不可：準安定 Q=1・Q̄=0 では G4 が閉じ、追加トリガを無視します。外付け Cext は 10・11 脚、Rext は 11 脚から VCC（内部 Rint を使う場合は 9 脚を VCC へ）。',
          '74121 のトリガ条件：A1=A2=H で B の下降エッジ；B=H で A1・A2 の一方または両方の下降エッジ；A1・A2 が L で B の上昇沿。出力幅 tw ≈ 0.7RextCext。',
        ],
        [
          'CMOS NAND 미분형 단안정: 정상 상태 vO=0. 양 입력 펄스를 Cd·Rd로 미분해 vd를 만들면 회로가 준안정 vO=1로 반전하고, C가 R을 통해 VTH까지 충전되면 자동으로 정상 상태로 돌아갑니다.',
          '출력 펄스 폭 tw = RC ln2 ≈ 0.7RC, 회복 시간 tre ≈ 3τd, 최고 주파수 fmax < 1/(tw + tre).',
          '74121은 재트리거 불가: 준안정 Q=1·Q̄=0에서 G4가 닫혀 추가 트리거를 무시합니다. 외부 Cext는 10·11번 핀, Rext는 11번 핀에서 VCC(내부 Rint 사용 시 9번 핀을 VCC로).',
          '74121 트리거 조건: A1=A2=H에서 B 하강 에지; B=H에서 A1·A2 중 하나 또는 둘의 하강 에지; A1·A2가 L이고 B 상승 에지. 출력 폭 tw ≈ 0.7RextCext.',
        ],
      ),
      formulas: [
        formula(String.raw`t_w=RC\ln2\approx0.7RC`, '门电路微分型单稳态脉宽', 'Gate differential monostable width', 'ゲート式微分型単安定のパルス幅', '게이트 미분형 단안정 펄스 폭'),
        formula(String.raw`t_{re}\approx3\tau_d,\qquad f_{max}<\frac{1}{t_w+t_{re}}`, '恢复时间与最高工作频率', 'Recovery time and maximum frequency', '回復時間と最高動作周波数', '회복 시간과 최고 동작 주파수'),
        formula(String.raw`t_w\approx0.7R_{ext}C_{ext}`, '74121 输出脉宽', '74121 output pulse width', '74121 の出力パルス幅', '74121 출력 펄스 폭'),
      ],
    },
    {
      id: 'd9-schmitt',
      title: loc(
        '门电路施密特触发器与 CMOS 集成施密特触发器',
        'Gate Schmitt trigger and integrated CMOS Schmitt trigger',
        'ゲート式シュミットトリガーと CMOS 集積シュミットトリガー',
        '게이트 슈미트 트리거와 CMOS 집적 슈미트 트리거',
      ),
      tag: 'circuit',
      points: locList(
        [
          '施密特触发器是电平触发器件，输入上升阈值 VT+ 与下降阈值 VT− 不同，形成回差 ΔVT，输出具有两个稳定电平。',
          '门电路结构：G1、G2 两级反相器，R1 串联在 vI 与 vI1 之间，R2 从输出 vO 反馈到 vI1；vI1 = [R2/(R1+R2)]vI + [R1/(R1+R2)]vO，要求 R1 < R2、VTH ≈ VDD/2。',
          'VT+ = (1 + R1/R2)VTH，VT− = (1 − R1/R2)VTH，ΔVT = 2(R1/R2)VTH ≈ (R1/R2)VDD。',
          '集成施密特触发器采用 CMOS 晶体管级电路：施密特电路、整形电路、输出电路三级，内部正反馈决定回差；用于波形变换、整形、消除干扰和幅度鉴别。',
        ],
        [
          'A Schmitt trigger is level-triggered: the rising threshold VT+ differs from the falling threshold VT−, giving hysteresis ΔVT and two stable output levels.',
          'Gate version: two inverters G1, G2; R1 in series between vI and vI1, R2 feeding vO back to vI1. vI1 = [R2/(R1+R2)]vI + [R1/(R1+R2)]vO, with R1 < R2 and VTH ≈ VDD/2.',
          'VT+ = (1 + R1/R2)VTH, VT− = (1 − R1/R2)VTH, ΔVT = 2(R1/R2)VTH ≈ (R1/R2)VDD.',
          'The integrated Schmitt trigger uses a transistor-level CMOS circuit with Schmitt stage, shaping stage, and output stage; internal positive feedback sets the hysteresis. Uses: waveform conversion, shaping, noise rejection, amplitude discrimination.',
        ],
        [
          'シュミットトリガーはレベルトリガ素子で、立ち上がりしきい値 VT+ と立ち下がりしきい値 VT− が異なり、ヒステリシス ΔVT と二つの安定出力レベルを持ちます。',
          'ゲート構成：2 段インバータ G1・G2、vI と vI1 の間に直列 R1、出力 vO から vI1 へ帰還 R2。vI1 = [R2/(R1+R2)]vI + [R1/(R1+R2)]vO、R1 < R2、VTH ≈ VDD/2。',
          'VT+ = (1 + R1/R2)VTH、VT− = (1 − R1/R2)VTH、ΔVT = 2(R1/R2)VTH ≈ (R1/R2)VDD。',
          '集積シュミットトリガーは CMOS トランジスタレベルで、シュミット回路・整形回路・出力回路の 3 段。内部正帰還がヒステリシスを決めます。波形変換、整形、雑音除去、振幅識別に用います。',
        ],
        [
          '슈미트 트리거는 레벨 트리거 소자로 상승 문턱 VT+와 하강 문턱 VT−가 달라 히스테리시스 ΔVT와 두 안정 출력 레벨을 가집니다.',
          '게이트 구조: 2단 인버터 G1·G2, vI와 vI1 사이에 직렬 R1, 출력 vO에서 vI1로 궤환 R2. vI1 = [R2/(R1+R2)]vI + [R1/(R1+R2)]vO, R1 < R2, VTH ≈ VDD/2.',
          'VT+ = (1 + R1/R2)VTH, VT− = (1 − R1/R2)VTH, ΔVT = 2(R1/R2)VTH ≈ (R1/R2)VDD.',
          '집적 슈미트 트리거는 CMOS 트랜지스터 레벨로 슈미트 회로·정형 회로·출력 회로 3단 구조이며 내부 정궤환이 히스테리시스를 결정합니다. 파형 변환, 정형, 잡음 제거, 진폭 판별에 쓰입니다.',
        ],
      ),
      formulas: [
        formula(String.raw`V_{T+}=\left(1+\frac{R_1}{R_2}\right)V_{TH}`, '正向阈值电压', 'Positive-going threshold', '正方向しきい値電圧', '상승 문턱 전압'),
        formula(String.raw`V_{T-}=\left(1-\frac{R_1}{R_2}\right)V_{TH}`, '负向阈值电压', 'Negative-going threshold', '負方向しきい値電圧', '하강 문턱 전압'),
        formula(String.raw`\Delta V_T=2\frac{R_1}{R_2}V_{TH}\approx\frac{R_1}{R_2}V_{DD}`, '回差电压（VTH≈VDD/2）', 'Hysteresis (VTH≈VDD/2)', 'ヒステリシス幅（VTH≈VDD/2）', '히스테리시스 폭(VTH≈VDD/2)'),
      ],
    },
    {
      id: 'd9-astable',
      title: loc(
        '门电路多谐振荡器与石英晶体振荡器',
        'Gate astable multivibrator and quartz crystal oscillator',
        'ゲート式無安定マルチバイブレータと水晶発振器',
        '게이트 무안정 멀티바이브레이터와 수정 발진기',
      ),
      tag: 'circuit',
      points: locList(
        [
          '多谐振荡器由开关器件和 RC 延时环节组成，不需要外加触发即可输出矩形脉冲；门电路多谐振荡器将 C 接在 vO 与 vI 之间、R 接在 vO1 与 vI 之间。',
          '两个暂稳态交替：电容充电使 vI 升到 VTH 时翻转，放电使 vI 降到 VTH 时再次翻转；T1 = RC ln[VDD/(VDD−VTH)]，T2 = RC ln(VDD/VTH)，T = RC ln[VDD²/((VDD−VTH)VTH)]，VTH=VDD/2 时 T = RC ln4 ≈ 1.4RC。',
          '施密特触发器加 RC 也可构成多谐振荡器：T = RC[ln((VDD−VT−)/(VDD−VT+)) + ln((VDD−VT−)/VT−)]，阈值由施密特触发器决定。',
          '石英晶体在 f = f0 时串联谐振、电抗 X = 0，选频特性极好；振荡电路中 R1、R2 使 G1、G2 工作在线性区，C1 为耦合电容，C2 抑制高次谐波；再经 JK 触发器可产生双相脉冲 φ1、φ2。',
        ],
        [
          'An astable multivibrator combines a switching device with an RC delay network and produces rectangular pulses without an external trigger. In the gate circuit C connects between vO and vI, and R between vO1 and vI.',
          'Two quasi-stable states alternate: charging raises vI to VTH and flips the circuit; discharging lowers vI to VTH and flips it back. T1 = RC ln[VDD/(VDD−VTH)], T2 = RC ln(VDD/VTH), T = RC ln[VDD²/((VDD−VTH)VTH)]; with VTH=VDD/2, T = RC ln4 ≈ 1.4RC.',
          'A Schmitt trigger with an RC network also oscillates: T = RC[ln((VDD−VT−)/(VDD−VT+)) + ln((VDD−VT−)/VT−)], with the thresholds set by the Schmitt trigger.',
          'A quartz crystal is series-resonant at f = f0 where its reactance X = 0, giving excellent frequency selectivity. R1 and R2 bias G1 and G2 into the linear region, C1 couples, and C2 suppresses harmonics; a following JK flip-flop yields two-phase pulses φ1, φ2.',
        ],
        [
          '無安定マルチバイブレータはスイッチ素子と RC 遅延回路で構成され、外部トリガなしに矩形パルスを出します。ゲート回路では C を vO–vI 間に、R を vO1–vI 間に接続します。',
          '二つの準安定状態を交互に移り、充電で vI が VTH に達すると反転、放電で再び VTH に下がると反転します。T1 = RC ln[VDD/(VDD−VTH)]、T2 = RC ln(VDD/VTH)、T = RC ln[VDD²/((VDD−VTH)VTH)]、VTH=VDD/2 で T = RC ln4 ≈ 1.4RC。',
          'シュミットトリガーと RC でも発振できます：T = RC[ln((VDD−VT−)/(VDD−VT+)) + ln((VDD−VT−)/VT−)]。しきい値はシュミットトリガーで決まります。',
          '水晶は f = f0 で直列共振しリアクタンス X = 0 となり、優れた周波数選択性を持ちます。R1・R2 で G1・G2 を線形領域にバイアスし、C1 は結合、C2 は高調波抑制。JK フリップフロップを続けると二相パルス φ1・φ2 が得られます。',
        ],
        [
          '무안정 멀티바이브레이터는 스위치 소자와 RC 지연 회로로 구성되어 외부 트리거 없이 구형 펄스를 출력합니다. 게이트 회로에서는 C를 vO–vI 사이에, R을 vO1–vI 사이에 연결합니다.',
          '두 준안정 상태를 번갈아 오가며, 충전으로 vI가 VTH에 오르면 반전하고 방전으로 다시 VTH까지 내려가면 반전합니다. T1 = RC ln[VDD/(VDD−VTH)], T2 = RC ln(VDD/VTH), T = RC ln[VDD²/((VDD−VTH)VTH)], VTH=VDD/2이면 T = RC ln4 ≈ 1.4RC.',
          '슈미트 트리거와 RC로도 발진합니다: T = RC[ln((VDD−VT−)/(VDD−VT+)) + ln((VDD−VT−)/VT−)]. 문턱값은 슈미트 트리거가 정합니다.',
          '수정은 f = f0에서 직렬 공진하여 리액턴스 X = 0이 되고 주파수 선택성이 매우 좋습니다. R1·R2로 G1·G2를 선형 영역에 바이어스, C1은 결합, C2는 고조파 억제. JK 플립플롭을 이으면 2상 펄스 φ1·φ2를 얻습니다.',
        ],
      ),
      formulas: [
        formula(String.raw`T=RC\ln\frac{V_{DD}^2}{(V_{DD}-V_{TH})V_{TH}}\Bigg|_{V_{TH}=V_{DD}/2}\approx1.4RC`, '门电路多谐振荡器周期', 'Gate astable period', 'ゲート式無安定回路の周期', '게이트 무안정 회로 주기'),
        formula(String.raw`f=f_0\ \Rightarrow\ X=0`, '石英晶体串联谐振', 'Quartz crystal series resonance', '水晶の直列共振', '수정 직렬 공진'),
      ],
    },
    {
      id: 'd9-555-block',
      title: loc(
        '555 定时器内部结构与功能',
        '555 timer internal structure and function',
        '555 タイマーの内部構成と機能',
        '555 타이머 내부 구조와 기능',
      ),
      tag: 'block',
      points: locList(
        [
          '三个 5kΩ 电阻串联分压，得到 2/3VCC（接 C1 与 5 脚控制电压端）和 1/3VCC（接 C2）；C1 比较 6 脚阈值 vI1 与 2/3VCC，C2 比较 2 脚触发 vI2 与 1/3VCC。',
          '比较器输出经基本 SR 锁存器记忆状态，再经输出缓冲反相器送到 3 脚 vO，同时驱动集电极开路放电三极管 T；T 的集电极引出为 7 脚，发射极接地。',
          '引脚：1 地、2 触发 vI2、3 输出 vO、4 复位 RD（低有效）、5 控制电压 vIC、6 阈值 vI1、7 放电端 v′O、8 电源 VCC。',
          '功能表：RD=0 → vO=0、T 导通；vI1<2/3VCC 且 vI2<1/3VCC → vO=1、T 截止；vI1>2/3VCC 且 vI2>1/3VCC → vO=0、T 导通；vI1<2/3VCC 且 vI2>1/3VCC → 保持。',
        ],
        [
          'Three 5 kΩ resistors in series divide VCC to give 2/3VCC (to C1 and the pin 5 control-voltage terminal) and 1/3VCC (to C2). C1 compares the pin 6 threshold vI1 with 2/3VCC; C2 compares the pin 2 trigger vI2 with 1/3VCC.',
          'The comparator outputs set a basic SR latch whose state drives the inverting output buffer to pin 3 vO and also drives the open-collector discharge transistor T; T collector is pin 7 and its emitter is grounded.',
          'Pins: 1 ground, 2 trigger vI2, 3 output vO, 4 reset RD (active low), 5 control voltage vIC, 6 threshold vI1, 7 discharge v′O, 8 supply VCC.',
          'Function table: RD=0 → vO=0, T on; vI1<2/3VCC and vI2<1/3VCC → vO=1, T off; vI1>2/3VCC and vI2>1/3VCC → vO=0, T on; vI1<2/3VCC and vI2>1/3VCC → hold.',
        ],
        [
          '5 kΩ 抵抗 3 本の直列分圧で 2/3VCC（C1 と 5 脚制御電圧端）と 1/3VCC（C2）を作ります。C1 は 6 脚しきい値 vI1 を 2/3VCC と、C2 は 2 脚トリガ vI2 を 1/3VCC と比較します。',
          '比較器出力は基本 SR ラッチに記憶され、反転出力バッファを通して 3 脚 vO を駆動すると同時にコレクタ開放放電トランジスタ T を駆動します。T のコレクタが 7 脚、エミッタは接地です。',
          'ピン：1 接地、2 トリガ vI2、3 出力 vO、4 リセット RD（低有効）、5 制御電圧 vIC、6 しきい値 vI1、7 放電端 v′O、8 電源 VCC。',
          '機能表：RD=0 → vO=0・T 導通；vI1<2/3VCC かつ vI2<1/3VCC → vO=1・T オフ；vI1>2/3VCC かつ vI2>1/3VCC → vO=0・T 導通；vI1<2/3VCC かつ vI2>1/3VCC → 保持。',
        ],
        [
          '5 kΩ 저항 3개를 직렬 분압하여 2/3VCC(C1과 5번 핀 제어 전압단)와 1/3VCC(C2)를 만듭니다. C1은 6번 핀 문턱 vI1을 2/3VCC와, C2는 2번 핀 트리거 vI2를 1/3VCC와 비교합니다.',
          '비교기 출력은 기본 SR 래치에 저장되어 반전 출력 버퍼를 거쳐 3번 핀 vO를 구동하고 동시에 컬렉터오픈 방전 트랜지스터 T를 구동합니다. T의 컬렉터가 7번 핀, 이미터는 접지입니다.',
          '핀: 1 접지, 2 트리거 vI2, 3 출력 vO, 4 리셋 RD(액티브 로우), 5 제어 전압 vIC, 6 문턱 vI1, 7 방전단자 v′O, 8 전원 VCC.',
          '기능표: RD=0 → vO=0·T 도통; vI1<2/3VCC이고 vI2<1/3VCC → vO=1·T 차단; vI1>2/3VCC이고 vI2>1/3VCC → vO=0·T 도통; vI1<2/3VCC이고 vI2>1/3VCC → 유지.',
        ],
      ),
      formulas: [
        formula(String.raw`V_{I1}=\frac{2}{3}V_{CC},\qquad V_{I2}=\frac{1}{3}V_{CC}`, '555 内部电阻分压阈值', '555 divider thresholds', '555 内部抵抗分圧しきい値', '555 내부 저항 분압 문턱값'),
        formula(String.raw`R_D=0\Rightarrow v_O=0\ (\text{T 导通})`, '复位优先', 'Reset overrides', 'リセット優先', '리셋 우선'),
      ],
    },
    {
      id: 'd9-555-apps',
      title: loc(
        '555 组成的施密特触发器、单稳态触发器与多谐振荡器',
        '555 Schmitt trigger, monostable, and astable circuits',
        '555 によるシュミットトリガー・単安定・無安定回路',
        '555 슈미트 트리거·단안정·무안정 회로',
      ),
      tag: 'circuit',
      points: locList(
        [
          '555 施密特触发器：6 脚与 2 脚并接输入 vI，7 脚开路，4、8 脚接 VCC，5 脚经 0.01μF 接地，3 脚输出；VT+ = 2/3VCC，VT− = 1/3VCC，ΔVT = 1/3VCC，输出反相；5 脚外接电压可改变阈值和回差。',
          '555 单稳态：R 接 VCC→7、6 脚，C 接 6 脚→地，触发信号由 2 脚输入（小于 1/3VCC），4 脚接 VCC，5 脚经 0.01μF 接地；暂稳态输出高电平，C 充电到 2/3VCC 自动返回，tw = RC ln3 ≈ 1.1RC。',
          '555 多谐振荡器：R1 接 VCC→7 脚，R2 接 7 脚→6、2 脚，C 接 6、2 脚→地，7 脚经 R2 放电、经 R1+R2 充电；tPH ≈ 0.7(R1+R2)C，tPL ≈ 0.7R2C，T ≈ 0.7(R1+2R2)C，f ≈ 1.43/((R1+2R2)C)，q = (R1+R2)/(R1+2R2)。',
          '占空比可调多谐振荡器：充电经 RA、放电经 RB，tPH ≈ 0.7RAC，tPL ≈ 0.7RBC，f ≈ 1.43/((RA+RB)C)，q(%) = RA/(RA+RB)×100%；单稳态 5 脚加控制电压可改变脉宽，实现脉冲宽度调制。',
        ],
        [
          '555 Schmitt trigger: pins 6 and 2 tied to vI, pin 7 open, pins 4 and 8 to VCC, pin 5 to ground through 0.01 μF, output at pin 3. VT+ = 2/3VCC, VT− = 1/3VCC, ΔVT = 1/3VCC, output inverted; an external voltage on pin 5 shifts the thresholds and hysteresis.',
          '555 monostable: R from VCC to pins 7 and 6, C from pin 6 to ground, trigger into pin 2 (below 1/3VCC), pin 4 to VCC, pin 5 to ground through 0.01 μF. The output goes high in the quasi-stable state; C charges to 2/3VCC and the circuit returns, with tw = RC ln3 ≈ 1.1RC.',
          '555 astable: R1 from VCC to pin 7, R2 from pin 7 to pins 6 and 2, C from pins 6 and 2 to ground; C charges through R1+R2 and discharges through R2 via pin 7. tPH ≈ 0.7(R1+R2)C, tPL ≈ 0.7R2C, T ≈ 0.7(R1+2R2)C, f ≈ 1.43/((R1+2R2)C), q = (R1+R2)/(R1+2R2).',
          'Duty-adjustable astable: charging through RA and discharging through RB gives tPH ≈ 0.7RAC, tPL ≈ 0.7RBC, f ≈ 1.43/((RA+RB)C), q(%) = RA/(RA+RB)×100%. A control voltage on pin 5 of the monostable changes its pulse width (pulse-width modulation).',
        ],
        [
          '555 シュミットトリガー：6・2 脚を入力 vI に並接、7 脚開放、4・8 脚 VCC、5 脚は 0.01μF で接地、3 脚出力。VT+ = 2/3VCC、VT− = 1/3VCC、ΔVT = 1/3VCC で出力反転。5 脚の外部電圧でしきい値とヒステリシスを変えられます。',
          '555 単安定：R を VCC→7・6 脚、C を 6 脚→接地、トリガは 2 脚（1/3VCC 未満）、4 脚 VCC、5 脚は 0.01μF で接地。準安定では出力高、C が 2/3VCC まで充電されると自動復帰。tw = RC ln3 ≈ 1.1RC。',
          '555 無安定：R1 を VCC→7 脚、R2 を 7 脚→6・2 脚、C を 6・2 脚→接地。C は R1+R2 で充電、R2 と 7 脚で放電。tPH ≈ 0.7(R1+R2)C、tPL ≈ 0.7R2C、T ≈ 0.7(R1+2R2)C、f ≈ 1.43/((R1+2R2)C)、q = (R1+R2)/(R1+2R2)。',
          'デューティ可変無安定：充電 RA・放電 RB で tPH ≈ 0.7RAC、tPL ≈ 0.7RBC、f ≈ 1.43/((RA+RB)C)、q(%) = RA/(RA+RB)×100%。単安定の 5 脚に制御電圧を加えるとパルス幅を変えられ、PWM が得られます。',
        ],
        [
          '555 슈미트 트리거: 6·2번 핀을 입력 vI에 병렬, 7번 핀 개방, 4·8번 핀 VCC, 5번 핀은 0.01μF로 접지, 3번 핀 출력. VT+ = 2/3VCC, VT− = 1/3VCC, ΔVT = 1/3VCC이며 출력 반전. 5번 핀 외부 전압으로 문턱값과 히스테리시스를 바꿀 수 있습니다.',
          '555 단안정: R은 VCC→7·6번 핀, C는 6번 핀→접지, 트리거는 2번 핀(1/3VCC 미만), 4번 핀 VCC, 5번 핀은 0.01μF로 접지. 준안정에서 출력 고, C가 2/3VCC까지 충전되면 자동 복귀. tw = RC ln3 ≈ 1.1RC.',
          '555 무안정: R1은 VCC→7번 핀, R2는 7번 핀→6·2번 핀, C는 6·2번 핀→접지. C는 R1+R2로 충전, R2와 7번 핀으로 방전. tPH ≈ 0.7(R1+R2)C, tPL ≈ 0.7R2C, T ≈ 0.7(R1+2R2)C, f ≈ 1.43/((R1+2R2)C), q = (R1+R2)/(R1+2R2).',
          '듀티 가변 무안정: 충전 RA·방전 RB로 tPH ≈ 0.7RAC, tPL ≈ 0.7RBC, f ≈ 1.43/((RA+RB)C), q(%) = RA/(RA+RB)×100%. 단안정 5번 핀에 제어 전압을 가하면 펄스 폭이 변해 PWM을 얻습니다.',
        ],
      ),
      formulas: [
        formula(String.raw`V_{T+}=\frac{2}{3}V_{CC},\quad V_{T-}=\frac{1}{3}V_{CC},\quad \Delta V_T=\frac{1}{3}V_{CC}`, '555 施密特阈值与回差', '555 Schmitt thresholds and hysteresis', '555 シュミットのしきい値とヒステリシス', '555 슈미트 문턱값과 히스테리시스'),
        formula(String.raw`t_w=RC\ln3\approx1.1RC`, '555 单稳态脉宽', '555 monostable pulse width', '555 単安定のパルス幅', '555 단안정 펄스 폭'),
        formula(String.raw`t_{PH}\approx0.7(R_1+R_2)C,\quad t_{PL}\approx0.7R_2C`, '555 多谐充电与放电时间', '555 astable charge and discharge times', '555 無安定の充電・放電時間', '555 무안정 충전·방전 시간'),
        formula(String.raw`T\approx0.7(R_1+2R_2)C,\quad f\approx\frac{1.43}{(R_1+2R_2)C}`, '555 多谐周期与频率', '555 astable period and frequency', '555 無安定の周期と周波数', '555 무안정 주기와 주파수'),
        formula(String.raw`q=\frac{R_1+R_2}{R_1+2R_2},\quad q(\%)=\frac{R_A}{R_A+R_B}\times100\%,\quad f\approx\frac{1.43}{(R_A+R_B)C}`, '占空比与占空比可调电路', 'Duty cycle and duty-adjustable circuit', 'デューティ比とデューティ可変回路', '듀티비와 듀티 가변 회로'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`t_w=RC\ln2\approx0.7RC,\qquad t_{re}\approx3\tau_d`, '门电路微分型单稳态脉宽与恢复时间', 'Gate differential monostable width and recovery', 'ゲート式微分型単安定のパルス幅と回復時間', '게이트 미분형 단안정 펄스 폭과 회복 시간'),
    formula(String.raw`t_w\approx0.7R_{ext}C_{ext}`, '74121 输出脉宽', '74121 output pulse width', '74121 の出力パルス幅', '74121 출력 펄스 폭'),
    formula(String.raw`V_{T+}=\left(1+\frac{R_1}{R_2}\right)V_{TH},\quad V_{T-}=\left(1-\frac{R_1}{R_2}\right)V_{TH},\quad \Delta V_T\approx\frac{R_1}{R_2}V_{DD}`, '门电路施密特阈值与回差（VTH≈VDD/2）', 'Gate Schmitt thresholds and hysteresis (VTH≈VDD/2)', 'ゲート式シュミットのしきい値とヒステリシス（VTH≈VDD/2）', '게이트 슈미트 문턱값과 히스테리시스(VTH≈VDD/2)'),
    formula(String.raw`T=RC\ln\frac{V_{DD}^2}{(V_{DD}-V_{TH})V_{TH}}\approx1.4RC\ (V_{TH}=V_{DD}/2)`, 'CMOS 门多谐振荡器周期', 'CMOS gate astable period', 'CMOS ゲート無安定回路の周期', 'CMOS 게이트 무안정 회로 주기'),
    formula(String.raw`V_{I1}=\frac{2}{3}V_{CC},\qquad V_{I2}=\frac{1}{3}V_{CC}`, '555 内部电阻分压阈值', '555 internal divider thresholds', '555 内部抵抗分圧しきい値', '555 내부 저항 분압 문턱값'),
    formula(String.raw`t_w=RC\ln3\approx1.1RC`, '555 单稳态输出脉宽', '555 monostable output pulse width', '555 単安定の出力パルス幅', '555 단안정 출력 펄스 폭'),
    formula(String.raw`t_{PH}\approx0.7(R_1+R_2)C,\quad t_{PL}\approx0.7R_2C,\quad T\approx0.7(R_1+2R_2)C`, '555 多谐振荡器的充电、放电时间与周期', '555 astable charge/discharge times and period', '555 無安定の充電・放電時間と周期', '555 무안정 충전·방전 시간과 주기'),
    formula(String.raw`f\approx\frac{1.43}{(R_1+2R_2)C},\qquad q=\frac{R_1+R_2}{R_1+2R_2}`, '555 多谐振荡器频率与占空比', '555 astable frequency and duty cycle', '555 無安定の周波数とデューティ比', '555 무안정 주파수와 듀티비'),
    formula(String.raw`f\approx\frac{1.43}{(R_A+R_B)C},\qquad q(\%)=\frac{R_A}{R_A+R_B}\times100\%`, '占空比可调 555 多谐振荡器', 'Duty-adjustable 555 astable', 'デューティ可変 555 無安定回路', '듀티 가변 555 무안정 회로'),
  ],
  examples: [
    {
      title: loc('74121 单稳态的脉宽计算', 'Pulse width of a 74121 monostable', '74121 単安定のパルス幅計算', '74121 단안정의 펄스 폭 계산'),
      problem: loc(
        '74121 外接 Rext = 20 kΩ、Cext = 0.1 μF，B 端在 A1、A2 为高电平时加入下降沿触发。求输出脉宽 tw；若在暂稳态期间再次输入触发脉冲，输出如何变化？',
        'A 74121 uses external Rext = 20 kΩ and Cext = 0.1 μF; B receives a falling edge while A1 and A2 are high. Find the output pulse width tw. What happens if another trigger arrives during the quasi-stable state?',
        '74121 に Rext = 20 kΩ、Cext = 0.1 μF を外付けし、A1・A2 が高レベルのとき B に下降エッジを加えます。出力パルス幅 tw を求めよ。準安定中に再びトリガが入ると出力はどうなるか。',
        '74121에 외부 Rext = 20 kΩ, Cext = 0.1 μF를 연결하고 A1·A2가 높을 때 B에 하강 에지를 인가합니다. 출력 펄스 폭 tw를 구하시오. 준안정 중에 다시 트리거가 들어오면 출력은 어떻게 되는가?',
      ),
      steps: [
        {
          text: loc('74121 输出脉宽由外接 R、C 决定，公式为 tw ≈ 0.7RextCext。', 'The 74121 pulse width is set by external R and C: tw ≈ 0.7RextCext.', '74121 の出力幅は外付け R・C で決まり、tw ≈ 0.7RextCext です。', '74121 출력 폭은 외부 R·C로 정해지며 tw ≈ 0.7RextCext입니다.'),
          tex: String.raw`t_w\approx0.7\times20\,\mathrm{k\Omega}\times0.1\,\mathrm{\mu F}`,
        },
        {
          text: loc('代入数值得到毫秒级脉宽。', 'Substitute the values to obtain the millisecond pulse width.', '値を代入してミリ秒オーダーのパルス幅を求めます。', '값을 대입하여 밀리초 단위 펄스 폭을 구합니다.'),
          tex: String.raw`t_w\approx0.7\times2\times10^{-3}\,\mathrm{s}=1.4\,\mathrm{ms}`,
        },
        {
          text: loc('暂稳态期间 G4 关闭，74121 属于不可重复触发单稳态，新触发不改变暂稳态定时，输出脉宽仍为 1.4 ms。', 'G4 is closed during the quasi-stable state: the 74121 is non-retriggerable, so a new trigger does not alter the timing and tw stays 1.4 ms.', '準安定中は G4 が閉じるため 74121 は再トリガ不可で、新しいトリガはタイミングを変えず tw は 1.4 ms のままです。', '준안정 동안 G4가 닫히므로 74121은 재트리거 불가이며, 새 트리거는 타이밍을 바꾸지 못하고 tw는 1.4 ms 그대로입니다.'),
        },
      ],
      answerTex: String.raw`t_w\approx1.4\,\mathrm{ms}\ (\text{不可重复触发})`,
    },
    {
      title: loc('555 单稳态的输出脉宽', 'Output pulse width of a 555 monostable', '555 単安定の出力パルス幅', '555 단안정의 출력 펄스 폭'),
      problem: loc(
        '555 单稳态电路中 R = 100 kΩ、C = 1 μF、VCC = +5 V，2 脚加入低于 1/3VCC 的触发脉冲。求输出脉宽 tw 及电容电压的终止值。',
        'In a 555 monostable, R = 100 kΩ, C = 1 μF and VCC = +5 V; pin 2 receives a trigger below 1/3VCC. Find the output pulse width tw and the final capacitor voltage.',
        '555 単安定回路で R = 100 kΩ、C = 1 μF、VCC = +5 V、2 脚に 1/3VCC 未満のトリガパルスを加えます。出力パルス幅 tw とコンデンサ電圧の終値を求めよ。',
        '555 단안정 회로에서 R = 100 kΩ, C = 1 μF, VCC = +5 V이고 2번 핀에 1/3VCC 미만 트리거 펄스를 인가합니다. 출력 펄스 폭 tw와 커패시터 전압의 최종값을 구하시오.',
      ),
      steps: [
        {
          text: loc('触发后暂稳态输出高电平，电容经 R 从 0 充电，目标值为 VCC，翻转阈值为 2/3VCC。', 'After triggering, the output goes high and C charges through R from 0 toward VCC; the threshold that ends the pulse is 2/3VCC.', 'トリガ後は準安定で出力高となり、C は R を通じて 0 から VCC へ充電され、終了しきい値は 2/3VCC です。', '트리거 후 준안정에서 출력이 높아지고 C는 R을 통해 0에서 VCC로 충전되며, 종료 문턱값은 2/3VCC입니다.'),
          tex: String.raw`t_w=RC\ln3\approx1.1RC`,
        },
        {
          text: loc('代入 R、C 数值。', 'Substitute R and C.', 'R・C の値を代入します。', 'R·C 값을 대입합니다.'),
          tex: String.raw`t_w\approx1.1\times100\,\mathrm{k\Omega}\times1\,\mathrm{\mu F}=110\,\mathrm{ms}`,
        },
        {
          text: loc('电容从 0 充电到 2/3VCC，即 (2/3)×5 V ≈ 3.33 V；若 5 脚外接电压改变阈值，脉宽也随之改变。', 'C charges from 0 to 2/3VCC = (2/3)×5 V ≈ 3.33 V; changing the pin 5 voltage shifts the threshold and therefore tw.', 'C は 0 から 2/3VCC = (2/3)×5 V ≈ 3.33 V まで充電されます。5 脚電圧を変えるとしきい値が変わり、tw も変化します。', 'C는 0에서 2/3VCC = (2/3)×5 V ≈ 3.33 V까지 충전됩니다. 5번 핀 전압을 바꾸면 문턱값이 변해 tw도 변합니다.'),
        },
      ],
      answerTex: String.raw`t_w\approx110\,\mathrm{ms},\qquad v_C(\infty)=\frac{2}{3}V_{CC}\approx3.33\,\mathrm{V}`,
    },
    {
      title: loc('555 多谐振荡器的频率与占空比', 'Frequency and duty cycle of a 555 astable', '555 無安定回路の周波数とデューティ比', '555 무안정 회로의 주파수와 듀티비'),
      problem: loc(
        '555 多谐振荡器 R1 = 10 kΩ、R2 = 20 kΩ、C = 0.01 μF。求充电时间 tPH、放电时间 tPL、振荡周期 T、频率 f 和占空比 q。',
        'A 555 astable uses R1 = 10 kΩ, R2 = 20 kΩ and C = 0.01 μF. Find tPH, tPL, period T, frequency f, and duty cycle q.',
        '555 無安定回路で R1 = 10 kΩ、R2 = 20 kΩ、C = 0.01 μF のとき、充電時間 tPH、放電時間 tPL、周期 T、周波数 f、デューティ比 q を求めよ。',
        '555 무안정 회로에서 R1 = 10 kΩ, R2 = 20 kΩ, C = 0.01 μF일 때 충전 시간 tPH, 방전 시간 tPL, 주기 T, 주파수 f, 듀티비 q를 구하시오.',
      ),
      steps: [
        {
          text: loc('电容经 R1+R2 充电，经 R2 和 7 脚放电，分别求两个时间。', 'C charges through R1+R2 and discharges through R2 and pin 7; compute the two intervals.', 'C は R1+R2 で充電し、R2 と 7 脚で放電します。それぞれの時間を求めます。', 'C는 R1+R2로 충전하고 R2와 7번 핀으로 방전합니다. 두 시간을 각각 구합니다.'),
          tex: String.raw`t_{PH}\approx0.7(R_1+R_2)C=0.7\times30\,\mathrm{k\Omega}\times0.01\,\mathrm{\mu F}=0.21\,\mathrm{ms}`,
        },
        {
          text: loc('放电时间只由 R2 和 C 决定。', 'The discharge time depends only on R2 and C.', '放電時間は R2 と C だけで決まります。', '방전 시간은 R2와 C에 의해서만 결정됩니다.'),
          tex: String.raw`t_{PL}\approx0.7R_2C=0.7\times20\,\mathrm{k\Omega}\times0.01\,\mathrm{\mu F}=0.14\,\mathrm{ms}`,
        },
        {
          text: loc('周期 T = tPH + tPL，频率取倒数，占空比为高电平时间与周期之比。', 'T = tPH + tPL, f is the reciprocal, and q is the high-time ratio to the period.', 'T = tPH + tPL、周波数はその逆数、デューティ比は高レベル時間と周期の比です。', 'T = tPH + tPL, 주파수는 역수, 듀티비는 고레벨 시간과 주기의 비입니다.'),
          tex: String.raw`T=0.35\,\mathrm{ms},\quad f=\frac{1}{T}\approx2.86\,\mathrm{kHz},\quad q=\frac{30}{10+2\times20}=75\%`,
        },
      ],
      answerTex: String.raw`T\approx0.35\,\mathrm{ms},\quad f\approx2.86\,\mathrm{kHz},\quad q=75\%`,
    },
  ],
};

export default lecture;
