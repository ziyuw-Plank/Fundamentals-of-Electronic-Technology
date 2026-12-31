import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-4',
  focus: loc(
    '从分析、设计流程与竞争-冒险出发，掌握编码器、译码器、数据选择器、数值比较器、加法器和七段显示译码器的功能表、级联扩展及用中规模集成电路实现逻辑函数的方法。',
    'Start from analysis/design flow and race hazards, then master function tables, cascading, and logic-function implementation with MSI encoders, decoders, multiplexers, magnitude comparators, adders, and seven-segment display decoders.',
    '解析・設計手順と競争・ハザードから出発し、エンコーダ、デコーダ、データセレクタ、数値比較器、加算器、7 セグメント表示デコーダの機能表・カスケード拡張・MSI による論理関数実現を学びます。',
    '분석·설계 절차와 경쟁·해저드에서 출발하여 인코더, 디코더, 데이터 선택기, 수치 비교기, 가산기, 7세그먼트 표시 디코더의 기능표·캐스케이드 확장·MSI를 이용한 논리 함수 구현을 익힙니다.',
  ),
  outline: [
    {
      num: '4.1–4.2',
      title: loc('组合逻辑电路的分析与设计', 'Analysis and design of combinational circuits', '組合せ論理回路の解析と設計', '조합 논리 회로의 분석과 설계'),
      points: locList(
        ['结构特征：输出与输入间无反馈延迟通路、不含记忆单元；输出仅由当前输入决定：Li = f(A1,…,An)', '分析四步：由逻辑图写表达式 → 化简变换 → 列真值表 → 确定功能（如奇校验、反码电路）', '设计四步：逻辑抽象 → 列真值表 → 写表达式并化简 → 画逻辑图（如列车等待指示 L=AB+AC+BC、格雷码转二进制）', '优化：多输出共享乘积项、提取公因子与函数分解，减少门数和扇入'],
        ['No feedback delay path and no memory: outputs depend only on present inputs, Li = f(A1,…,An)', 'Analysis: derive expressions from the schematic → simplify/transform → truth table → identify function (odd parity, one’s-complement circuit)', 'Design: abstraction → truth table → simplify expression → logic diagram (train-wait indicator L=AB+AC+BC; Gray-to-binary code converter)', 'Optimization: share product terms, factor common terms, and decompose functions to cut gate count and fan-in'],
        ['出力と入力の間に帰還遅延経路がなく記憶素子を含まない。出力は現在の入力だけで決まる：Li = f(A1,…,An)', '解析の 4 手順：論理図から式 → 簡略化・変形 → 真理値表 → 機能の判定（奇数パリティ、反転コード回路など）', '設計の 4 手順：論理抽象化 → 真理値表 → 式の簡略化 → 論理図（列車待機表示 L=AB+AC+BC、グレイコードから 2 進コード）', '最適化：多出力で積項を共有し、共通因子の抽出と関数分解でゲート数とファンインを削減'],
        ['출력과 입력 사이에 궤환 지연 경로가 없고 기억 소자가 없음. 출력은 현재 입력만으로 결정: Li = f(A1,…,An)', '분석 4단계: 논리도에서 식 유도 → 간소화·변형 → 진리표 → 기능 판별(홀수 패리티, 반전 코드 회로 등)', '설계 4단계: 논리 추상화 → 진리표 → 식 간소화 → 논리도(열차 대기 표시 L=AB+AC+BC, 그레이 코드→2진 코드)', '최적화: 다출력에서 곱항 공유, 공통 인수 추출과 함수 분해로 게이트 수와 팬인 감소'],
      ),
    },
    {
      num: '4.3',
      title: loc('组合逻辑电路中的竞争冒险', 'Race and hazards in combinational circuits', '組合せ回路の競争とハザード', '조합 회로의 경쟁과 해저드'),
      points: locList(
        ['竞争：同一门两个输入同时向相反方向变化但时刻有差异；冒险：表达式化成互补量相加/相乘时可能出现干扰脉冲', '静态危险：L=AB+A′C（B=C=1 时）或 L=(A+B)(A′+C)（B=C=0 时）出现窄脉冲', '消除方法：消去互补变量；增加冗余项（卡诺图相邻圈加 AB 等乘积项）；输出端并接 4~20 pF 电容滤波（慢速场合）'],
        ['Race: two inputs of a gate change in opposite directions at slightly different times; hazard: a spurious pulse when the expression reduces to complementary terms added or multiplied', 'Static hazard: L=AB+A′C with B=C=1, or L=(A+B)(A′+C) with B=C=0 produces a narrow glitch', 'Cures: remove complementary variables; add redundant consensus terms from adjacent Karnaugh loops (e.g. AB); shunt the output with 4–20 pF for slow systems'],
        ['競争：1 つのゲートの 2 入力がほぼ同時に逆向きに変化するが時刻にずれがある現象。ハザード：式が相補項の和・積に簡略化されるときに生じる妨害パルス', '静的ハザード：B=C=1 で L=AB+A\'C、B=C=0 で L=(A+B)(A\'+C) に細いパルスが出る', '対策：相補変数を消す。カルノー図の隣接ループから冗長項（AB など）を追加。低速なら出力に 4〜20 pF を並列接続'],
        ['경쟁: 한 게이트의 두 입력이 거의 동시에 반대 방향으로 변하지만 시각 차이가 있는 현상. 해저드: 식이 상보 항의 합·곱으로 간략화될 때 생기는 방해 펄스', '정적 해저드: B=C=1일 때 L=AB+A\'C, B=C=0일 때 L=(A+B)(A\'+C)에서 좁은 펄스 발생', '제거: 상보 변수 제거, 카르노도 인접 루프에서 중복 항(AB 등) 추가, 저속에서는 출력에 4~20 pF 커패시터 병렬 접속'],
      ),
    },
    {
      num: '4.4.1–4.4.2',
      title: loc('编码器与译码器', 'Encoders and decoders', 'エンコーダとデコーダ', '인코더와 디코더'),
      points: locList(
        ['普通编码器同一时刻只允许一个输入有效；优先编码器允许同时多路输入，只对优先级最高的一路编码', 'CD4532：8 线-3 线优先编码器，EI 高有效，I7 优先；Y2Y1Y0 为 3 位二进制码，GS=1 表示有编码，EO=1 表示使能但无输入；两片级联构成 16 线-4 线', '译码器：二进制译码器 n 入 2^n 出；74HC139 为双 2 线-4 线（E′、输出均低有效）；74HC138 为 3 线-8 线，E3=1、E2′=0、E1′=0 使能，输出低有效', '应用：74HC139+4×74HC138 构成 5 线-32 线译码器；74HC138 作数据分配器（E2 接数据 D）；输出加与非门实现逻辑函数 L=Σm', '二-十进制译码器将 8421BCD 译为 10 个状态；74HC4511 七段显示译码器（LE、BL′、LT′，驱动共阴极显示器）'],
        ['A plain encoder allows only one active input at a time; a priority encoder accepts several and encodes only the highest-priority one', 'CD4532: 8-to-3 priority encoder, EI active high, I7 highest; Y2Y1Y0 is the 3-bit code, GS=1 when a valid input is encoded, EO=1 when enabled with no input; two chips cascade to 16-to-4', 'Binary decoder: n inputs to 2^n outputs; 74HC139 dual 2-to-4 (E′ and outputs active low); 74HC138 3-to-8 enabled by E3=1, E2′=0, E1′=0 with active-low outputs', 'Applications: 74HC139 + 4×74HC138 gives a 5-to-32 decoder; 74HC138 as data distributor with E2 driven by D; add a NAND gate at outputs to realize L=Σm', 'BCD-to-decimal decoder translates 8421 BCD into 10 lines; 74HC4511 seven-segment decoder (LE, BL′, LT′) drives a common-cathode display'],
        ['通常のエンコーダは同時に 1 入力だけ有効。優先エンコーダは複数入力を許し、最優先の 1 路だけを符号化', 'CD4532：8 入力-3 出力優先エンコーダ。EI 高有効、I7 が最優先。Y2Y1Y0 が 3 ビットコード、GS=1 で有効入力あり、EO=1 でイネーブルかつ入力なし。2 個で 16 入力-4 出力に拡張', 'バイナリデコーダ：n 入力 2^n 出力。74HC139 は 2 入力-4 出力×2（E\'・出力とも負論理）。74HC138 は 3 入力-8 出力で E3=1、E2\'=0、E1\'=0 で有効、出力負論理', '応用：74HC139＋4×74HC138 で 5 入力-32 出力。74HC138 の E2 にデータ D を入れればデータ分配器。出力に NAND を付けて L=Σm を実現', 'BCD-10 進デコーダは 8421BCD を 10 本に変換。74HC4511 は 7 セグメント表示デコーダ（LE、BL\'、LT\'）で共陰極表示器を駆動'],
        ['일반 인코더는 한 번에 하나의 입력만 유효. 우선순위 인코더는 여러 입력을 허용하고 가장 높은 우선순위 하나만 부호화', 'CD4532: 8입력-3출력 우선순위 인코더, EI 고레벨 유효, I7 최우선. Y2Y1Y0가 3비트 코드, GS=1이면 유효 입력 있음, EO=1이면 인에이블이나 입력 없음. 두 개로 16입력-4출력 확장', '2진 디코더: n입력 2^n출력. 74HC139는 2입력-4출력×2(E\'와 출력 모두 저레벨 유효). 74HC138은 3입력-8출력, E3=1·E2\'=0·E1\'=0일 때 인에이블, 출력 저레벨 유효', '응용: 74HC139+4×74HC138로 5입력-32출력. 74HC138의 E2에 데이터 D를 넣으면 데이터 분배기. 출력에 NAND를 붙여 L=Σm 구현', 'BCD-10진 디코더는 8421BCD를 10개 선으로 변환. 74HC4511은 7세그먼트 표시 디코더(LE, BL\', LT\')로 공통 캐소드 표시기를 구동'],
      ),
    },
    {
      num: '4.4.3–4.4.5',
      title: loc('数据选择器、数值比较器与算术运算电路', 'Multiplexers, magnitude comparators, and arithmetic circuits', 'データセレクタ・数値比較器・算術演算回路', '데이터 선택기, 수치 비교기, 산술 연산 회로'),
      points: locList(
        ['数据选择器（MUX）：在地址选择下把多路数据送到公共输出；4 选 1 输出 Y = Σ Di mi', '74HC151：8 选 1 MUX，E′ 低有效（E′=1 时禁止，Y=0、Y′=1），地址 S2S1S0 选择 D0~D7；可作 LUT 实现逻辑函数；两片扩展为 16 选 1', '数值比较器：1 位 FA>B=AB′、FA<B=A′B、FA=B=A′B′+AB；多位从高位到低位逐位比较；74HC85 为 4 位集成比较器，具级联输入 IA>B、IA<B、IA=B，可串联或并联扩展', '加法器：半加器 S=A⊕B、C=AB；全加器 S=A⊕B⊕Ci、Co=AB+(A⊕B)Ci；串行进位与超前进位（Gi=AiBi，Pi=Ai⊕Bi，Ci=Gi+PiCi-1）', '74HC283/74LS283 为 4 位超前进位加法器：片内超前进位，两片级联成 8 位；输入加 0011 可把 8421BCD 转余 3 码；全加器可作奇偶校验'],
        ['Multiplexer (MUX): routes one of many data inputs to a common output under address control; 4-to-1 output Y = Σ Di mi', '74HC151: 8-to-1 MUX with active-low enable E′ (E′=1 disables: Y=0, Y′=1); S2S1S0 selects D0–D7; usable as a LUT; two chips form a 16-to-1 MUX', 'Magnitude comparator: 1-bit FA>B=AB′, FA<B=A′B, FA=B=A′B′+AB; compare bits from MSB down; 74HC85 is a 4-bit comparator with cascade inputs IA>B, IA<B, IA=B for serial or parallel expansion', 'Adders: half adder S=A⊕B, C=AB; full adder S=A⊕B⊕Ci, Co=AB+(A⊕B)Ci; ripple-carry vs carry-lookahead (Gi=AiBi, Pi=Ai⊕Bi, Ci=Gi+PiCi-1)', '74HC283/74LS283 are 4-bit carry-lookahead adders: lookahead inside each chip, ripple between chips for 8 bits; adding 0011 converts 8421 BCD to excess-3; full adders serve as parity generators'],
        ['データセレクタ（MUX）：アドレス選択で複数データを共通出力へ送る。4 選 1 の出力 Y = Σ Di mi', '74HC151：8 選 1 MUX。E\' 負論理（E=1 で Y=0、Y\'=1）、S2S1S0 で D0〜D7 を選択。LUT として論理関数を実現でき、2 個で 16 選 1 に拡張', '数値比較器：1 ビット FA>B=AB\'、FA<B=A\'B、FA=B=A\'B\'+AB。多位は上位から順に比較。74HC85 は 4 ビット比較器で IA>B、IA<B、IA=B のカスケード入力をもち、直列・並列拡張可能', '加算器：半加算器 S=A⊕B、C=AB。全加算器 S=A⊕B⊕Ci、Co=AB+(A⊕B)Ci。リップルキャリーと桁上げ先見（Gi=AiBi、Pi=Ai⊕Bi、Ci=Gi+PiCi-1）', '74HC283/74LS283 は 4 ビット桁上げ先見加算器。チップ内は先見、チップ間はリップルで 8 ビット化。0011 を加えて 8421BCD を余 3 コードに変換。全加算器はパリティ生成にも使う'],
        ['데이터 선택기(MUX): 주소 선택으로 여러 데이터를 공통 출력으로 보냄. 4선택1 출력 Y = Σ Di mi', '74HC151: 8선택1 MUX, E\' 저레벨 유효(E=1이면 Y=0, Y\'=1), S2S1S0로 D0~D7 선택. LUT로 논리 함수 구현 가능, 두 개로 16선택1 확장', '수치 비교기: 1비트 FA>B=AB\', FA<B=A\'B, FA=B=A\'B\'+AB. 여러 비트는 상위부터 비교. 74HC85는 4비트 비교기로 캐스케이드 입력 IA>B, IA<B, IA=B를 가지며 직렬·병렬 확장 가능', '가산기: 반가산기 S=A⊕B, C=AB. 전가산기 S=A⊕B⊕Ci, Co=AB+(A⊕B)Ci. 리플 캐리와 캐리 예측(Gi=AiBi, Pi=Ai⊕Bi, Ci=Gi+PiCi-1)', '74HC283/74LS283은 4비트 캐리 예측 가산기. 칩 내부는 예측, 칩 사이는 리플로 8비트 확장. 0011을 더해 8421BCD를 엑세스-3 코드로 변환. 전가산기는 패리티 생성에도 사용'],
      ),
    },
    {
      num: '4.5–4.6',
      title: loc('组合 PLD 与 Verilog HDL 描述', 'Combinational PLDs and Verilog HDL', '組合せ PLD と Verilog HDL', '조합 PLD와 Verilog HDL'),
      points: locList(
        ['PLD 基本结构：输入缓冲（互补输出）→ 与阵列（乘积项）→ 或阵列（和项）→ 输出电路；或阵列直接输出为组合方式，经寄存器输出为时序方式', 'PROM：与阵列固定、或阵列可编程；PLA：与、或阵列均可编程；PAL/GAL：与阵列可编程、或阵列固定；GAL 采用浮栅 EEPROM 可电擦写', 'Verilog 行为级：assign 数据流、always 过程块；条件语句 if-else、多路分支 case、for 循环；分模块分层设计（半加器→全加器→4 位加法器）'],
        ['PLD structure: input buffers with complementary outputs → AND array (product terms) → OR array (sum terms) → output stage; OR-array output is combinational, registered output is sequential', 'PROM: fixed AND, programmable OR; PLA: both arrays programmable; PAL/GAL: programmable AND, fixed OR; GAL uses floating-gate EEPROM for electrical erasure', 'Verilog behavioral modeling: continuous assign, procedural always; if-else, case, for loops; hierarchical modular design (half adder → full adder → 4-bit adder)'],
        ['PLD の基本構成：入力バッファ（相補出力）→ AND アレイ（積項）→ OR アレイ（和項）→ 出力回路。OR アレイ直接出力は組合せ、レジスタ経由は順序回路', 'PROM：AND 固定・OR プログラマブル。PLA：両アレイともプログラマブル。PAL/GAL：AND プログラマブル・OR 固定。GAL は浮遊ゲート EEPROM で電気的消去可能', 'Verilog 行動記述：assign によるデータフロー、always 手続き、if-else・case・for 文。モジュール分割による階層設計（半加算器→全加算器→4 ビット加算器）'],
        ['PLD 기본 구조: 입력 버퍼(상보 출력) → AND 배열(곱항) → OR 배열(합항) → 출력 회로. OR 배열 직접 출력은 조합, 레지스터 출력은 순차', 'PROM: AND 고정, OR 프로그램 가능. PLA: 두 배열 모두 프로그램 가능. PAL/GAL: AND 프로그램 가능, OR 고정. GAL은 부유 게이트 EEPROM으로 전기적 소거 가능', 'Verilog 행위 모델링: assign 데이터플로, always 프로시저, if-else·case·for 문. 모듈 계층 설계(반가산기→전가산기→4비트 가산기)'],
      ),
    },
  ],
  figures: [
    {
      id: 'd4-encoder',
      title: loc('CD4532 优先编码器与级联扩展', 'CD4532 priority encoder and cascading', 'CD4532 優先エンコーダとカスケード拡張', 'CD4532 우선순위 인코더와 캐스케이드 확장'),
      tag: 'block',
      points: locList(
        ['CD4532 为 8 线-3 线优先编码器：EI 高电平使能，EI=0 时禁止（输出全 0）；I7 优先级最高，I0 最低。', 'EI=1 时：有有效输入则 GS=1、EO=0，Y2Y1Y0 输出最高优先输入的 3 位二进制码（I7→111，I0→000）；无输入则 GS=0、EO=1、Y=000。', '两片级联成 16 线-4 线：高位片 II 的 EI2 接 1，其 EO2 接低位片 I 的 EI1；L3=GS2，L2~L0 由两片对应 Y 经或门合并，GS=GS2+GS1。'],
        ['CD4532 is an 8-to-3 priority encoder: EI is active-high and EI=0 disables all outputs; I7 has highest priority, I0 lowest.', 'With EI=1: any valid input sets GS=1, EO=0 and outputs the 3-bit index of the highest-priority input (I7→111, I0→000); with no input GS=0, EO=1, Y=000.', 'Two chips form a 16-to-4 encoder: high chip II has EI2=1 and its EO2 drives low chip EI1; L3=GS2, L2–L0 are OR combinations of the Y outputs, GS=GS2+GS1.'],
        ['CD4532 は 8 入力-3 出力優先エンコーダ。EI は高有効で EI=0 なら全出力 0。I7 が最優先、I0 が最低。', 'EI=1 のとき有効入力があれば GS=1、EO=0 となり最優先入力の 3 ビットコードを出力（I7→111、I0→000）。入力なしなら GS=0、EO=1、Y=000。', '2 個で 16 入力-4 出力に拡張：上位チップ II の EI2=1、その EO2 を下位チップ I の EI1 へ。L3=GS2、L2〜L0 は両チップの Y の OR、GS=GS2+GS1。'],
        ['CD4532는 8입력-3출력 우선순위 인코더: EI는 고레벨 유효, EI=0이면 금지(출력 모두 0); I7이 최우선, I0가 최하위.', 'EI=1일 때 유효 입력이 있으면 GS=1, EO=0이고 최우선 입력의 3비트 코드 출력(I7→111, I0→000); 입력이 없으면 GS=0, EO=1, Y=000.', '두 칩으로 16입력-4출력 확장: 상위 칩 II의 EI2=1, EO2는 하위 칩 I의 EI1로; L3=GS2, L2~L0는 두 칩 Y의 OR, GS=GS2+GS1.'],
      ),
      formulas: [
        formula(String.raw`GS=1,\ EO=0\ \Rightarrow\ Y_2Y_1Y_0=\max(i),\quad I_7\succ I_6\succ\cdots\succ I_0`, '优先编码规则（EI=1）', 'Priority rule (EI=1)', '優先符号化規則（EI=1）', '우선순위 부호화 규칙(EI=1)'),
        formula(String.raw`L_3=GS_2,\quad L_2=Y_2^{II}+Y_2^{I},\quad GS=GS_2+GS_1`, '两片 16 线-4 线扩展', 'Two-chip 16-to-4 expansion', '2 個の 16 入力-4 出力拡張', '2칩 16입력-4출력 확장'),
      ],
    },
    {
      id: 'd4-138',
      title: loc('74HC138 译码器、扩展与逻辑函数实现', '74HC138 decoder, expansion, and logic realization', '74HC138 デコーダ、拡張、論理関数実現', '74HC138 디코더, 확장, 논리 함수 구현'),
      tag: 'block',
      points: locList(
        ['74HC138 是 3 线-8 线译码器：E3 高有效，E2、E1 低有效；仅当 E3=1、E2=0、E1=0 时使能，被选中的 Yi 输出 0，其余输出 1。', '74HC139 为双 2 线-4 线译码器，使能 E′ 与输出 Y0′~Y3′ 均低有效；与 4 片 74HC138 组合成 5 线-32 线译码器：B4B3 接 139，其 Yk′ 选通对应 138 的 E1，B2B1B0 并联。', '用 74HC138 实现逻辑函数：将 L 化为最小项之和，令 A2A1A0=输入变量，把对应 Y′ 接与非门，则 L=Σm 的最小项对应输出经与非门合并。', '例：L=A′C′+AB=Σm(0,2,6,7)，用一片 74HC138 加一个 4 输入与非门实现。'],
        ['The 74HC138 is a 3-to-8 decoder: E3 active high, E2 and E1 active low; enabled only when E3=1, E2=0, E1=0, with the selected Yi driven low and all others high.', 'The 74HC139 is a dual 2-to-4 decoder with active-low enable E′ and outputs Y0′–Y3′; with four 74HC138s it forms a 5-to-32 decoder: B4B3 address the 139, each Yk′ enables one 138 via E1, and B2B1B0 go in parallel.', 'Using a 74HC138 for logic: express L as a sum of minterms, connect the inputs to A2A1A0, and NAND the corresponding Y′ outputs: L=Σm（对应 Y′ 经与非门合并）.', 'Example: L=A′C′+AB=Σm(0,2,6,7) is realized by one 74HC138 plus one 4-input NAND gate.'],
        ['74HC138 は 3 入力-8 出力デコーダ。E3 高有効、E2・E1 負有効で、E3=1、E2=0、E1=0 のときだけ有効。選択された Yi が 0、他は 1。', '74HC139 は 2 入力-4 出力×2 のデコーダで E\' と Y0\'〜Y3\' が負有効。4 個の 74HC138 と組んで 5 入力-32 出力に拡張：B4B3 を 139 へ、各 Yk\' で 138 の E1 を選び、B2B1B0 を共通接続。', '74HC138 で論理関数を実現：L を最小項の和にし、A2A1A0 に変数を接続、対応する Y\' を NAND に入れれば L=(ΠYi\')\'=Σm。', '例：L=A\'C\'+AB=Σm(0,2,6,7) は 74HC138 1 個と 4 入力 NAND 1 個で実現。'],
        ['74HC138은 3입력-8출력 디코더: E3 고레벨 유효, E2·E1 저레벨 유효. E3=1, E2=0, E1=0일 때만 인에이블, 선택된 Yi=0, 나머지=1.', '74HC139는 2입력-4출력×2 디코더로 E\'와 Y0\'~Y3\' 모두 저레벨 유효. 74HC138 4개와 5입력-32출력 확장: B4B3를 139에, Yk\'로 각 138의 E1을 선택, B2B1B0는 병렬 연결.', '74HC138로 논리 함수 구현: L을 최소항의 합으로, A2A1A0에 변수 연결, 해당 Y\'를 NAND에 넣으면 L=(ΠYi\')\'=Σm.', '예: L=A\'C\'+AB=Σm(0,2,6,7)은 74HC138 1개와 4입력 NAND 1개로 구현.'],
      ),
      formulas: [
        formula(String.raw`Y_i′=\overline{E_3\,\overline{E_2}\,\overline{E_1}\,m_i}`, '74HC138 输出（低有效）', '74HC138 output (active low)', '74HC138 出力（負論理）', '74HC138 출력(저레벨 유효)'),
        formula(String.raw`L=\sum m_i=\overline{\prod Y_i′}\quad(\text{加与非门})`, '译码器 + 与非门实现逻辑函数', 'Decoder + NAND for logic functions', 'デコーダ＋NAND による論理関数実現', '디코더+NAND 논리 함수 구현'),
      ],
    },
    {
      id: 'd4-151',
      title: loc('74HC151 数据选择器与查找表', '74HC151 multiplexer and look-up table', '74HC151 データセレクタとルックアップテーブル', '74HC151 데이터 선택기와 룩업 테이블'),
      tag: 'block',
      points: locList(
        ['74HC151 有 8 路数据输入 D0~D7、3 位选择 S2S1S0、低有效使能 E′ 及互补输出 Y、Y′。', 'E′=0 时 Y=ΣDi·mi：S2S1S0=000 选 D0，…，111 选 D7；E′=1 时禁止，Y=0、Y′=1。', '用 MUX 实现逻辑函数：变量接选择端，数据端接 0/1 或剩余变量；变量数等于选择端数时最小项存在则 Di=1。', '4 选 1 实现异或 L=A′B+AB′：S1=A、S0=B，D0=D3=0，D1=D2=1；74HC151 还可作 3 输入 LUT，或两片加或门扩展为 16 选 1。'],
        ['The 74HC151 has eight data inputs D0–D7, select inputs S2S1S0, active-low enable E′, and complementary outputs Y, Y′; E′=0 enables the device.', 'With E′=0, Y=ΣDi·mi: S2S1S0=000 selects D0 through 111 selecting D7; with E′=1 (disabled), Y=0 and Y′=1.', 'Using a MUX for logic: connect variables to select inputs, wire data inputs to 0/1 or remaining variables; with equal variable/select counts set Di=1 for each included minterm.', '4-to-1 XOR L=A′B+AB′: S1=A, S0=B, D0=D3=0, D1=D2=1; the 74HC151 also serves as a 3-input LUT or, with two chips and an OR gate, a 16-to-1 MUX.'],
        ['74HC151 は 8 本のデータ入力 D0〜D7、3 ビット選択 S2S1S0、負有効の E\'、相補出力 Y・Y\' をもつ。', 'E\'=0 で Y=ΣDi·mi。S2S1S0=000 で D0、…、111 で D7 を選ぶ。E\'=1 では禁止で Y=0、Y\'=1。', 'MUX で論理関数を実現：変数を選択端へ、データ端を 0/1 や残りの変数へ接続。変数数と選択数が等しければ含まれる最小項の Di=1。', '4 選 1 で排他的論理和 L=A\'B+AB\'：S1=A、S0=B、D0=D3=0、D1=D2=1。74HC151 は 3 入力 LUT にもなり、2 個と OR で 16 選 1 に拡張。'],
        ['74HC151은 8개 데이터 입력 D0~D7, 3비트 선택 S2S1S0, 저레벨 유효 E\', 상보 출력 Y·Y\'를 가진다.', 'E\'=0일 때 Y=ΣDi·mi: S2S1S0=000이면 D0, …, 111이면 D7 선택; E\'=1이면 금지, Y=0, Y\'=1.', 'MUX로 논리 함수 구현: 변수를 선택단에, 데이터단을 0/1 또는 나머지 변수에 연결. 변수 수와 선택 수가 같으면 포함된 최소항의 Di=1.', '4선택1로 XOR L=A\'B+AB\': S1=A, S0=B, D0=D3=0, D1=D2=1; 74HC151은 3입력 LUT로도 쓰이며 두 개와 OR 게이트로 16선택1 확장.'],
      ),
      formulas: [
        formula(String.raw`Y=\sum_{i=0}^{7}D_i\,m_i,\qquad \overline{E}=0`, '74HC151 输出方程（E′=0 使能）', '74HC151 output (enabled when E′=0)', '74HC151 出力式（E′=0 で有効）', '74HC151 출력식(E′=0 인에이블)'),
        formula(String.raw`L=\overline{A}B+A\overline{B}:\ S_1=A,\ S_0=B,\ D_0=D_3=0,\ D_1=D_2=1`, '4 选 1 实现异或', 'XOR with a 4-to-1 MUX', '4 選 1 による XOR 実現', '4선택1로 XOR 구현'),
      ],
    },
    {
      id: 'd4-adder',
      title: loc('74HC283 超前进位加法器与 74HC85 数值比较器', '74HC283 carry-lookahead adder and 74HC85 comparator', '74HC283 桁上げ先見加算器と 74HC85 数値比較器', '74HC283 캐리 예측 가산기와 74HC85 수치 비교기'),
      tag: 'block',
      points: locList(
        ['全加器：S=A⊕B⊕Ci，Co=AB+(A⊕B)Ci；令 Gi=AiBi、Pi=Ai⊕Bi，则 Ci=Gi+PiCi-1，逐位展开得到超前进位，各位进位不依赖低位进位。', '74HC283/74LS283 为 4 位超前进位加法器，输入端 A3~A0、B3~B0、C-1，输出 S3~S0 与 CO；片内超前进位，两片级联（低位 CO 接高位 C-1，C-1=0）构成 8 位加法器，片间为串行进位。', '应用：8421BCD 加 0011（C-1=0）得余 3 码；全加器可实现奇偶校验与码制转换。', '74HC85 为 4 位数值比较器：从高位 A3/B3 到低位逐位比较，高位不等立即决定；若 4 位全相等，则输出由级联输入 IA>B、IA<B、IA=B 决定；多片可串联或并联扩展位数。'],
        ['Full adder: S=A⊕B⊕Ci, Co=AB+(A⊕B)Ci; with Gi=AiBi and Pi=Ai⊕Bi, Ci=Gi+PiCi-1, and expanding gives carry lookahead independent of lower carries.', '74HC283/74LS283 are 4-bit carry-lookahead adders with inputs A3–A0, B3–B0, C-1 and outputs S3–S0, CO; carry is looked ahead inside the chip while chips cascade (low CO to high C-1, C-1=0) into an 8-bit adder with inter-chip ripple.', 'Applications: adding 0011 to 8421 BCD gives excess-3 code; full adders form parity checkers and code converters.', 'The 74HC85 is a 4-bit magnitude comparator: compare from MSB A3/B3 downward, the first unequal bit decides; if all four bits are equal, outputs follow cascade inputs IA>B, IA<B, IA=B; multiple chips expand serially or in parallel.'],
        ['全加算器：S=A⊕B⊕Ci、Co=AB+(A⊕B)Ci。Gi=AiBi、Pi=Ai⊕Bi とおくと Ci=Gi+PiCi-1 となり、展開すると下位桁上げに依存しない桁上げ先見が得られる。', '74HC283/74LS283 は 4 ビット桁上げ先見加算器。入力 A3〜A0、B3〜B0、C-1、出力 S3〜S0 と CO。チップ内は先見、2 個を縦続（下位 CO を上位 C-1 へ、C-1=0）して 8 ビット加算器になり、チップ間はリップル。', '応用：8421BCD に 0011（C-1=0）を加えると余 3 コード。全加算器でパリティ検査やコード変換もできる。', '74HC85 は 4 ビット数値比較器。上位 A3/B3 から下位へ比較し、最初の不一致で決まる。4 ビットすべて等しければ級進入力 IA>B、IA<B、IA=B で出力が決まる。複数個で直列・並列拡張可能。'],
        ['전가산기: S=A⊕B⊕Ci, Co=AB+(A⊕B)Ci; Gi=AiBi, Pi=Ai⊕Bi라 하면 Ci=Gi+PiCi-1이고, 이를 전개하면 하위 캐리에 의존하지 않는 캐리 예측이 된다.', '74HC283/74LS283은 4비트 캐리 예측 가산기: 입력 A3~A0, B3~B0, C-1, 출력 S3~S0와 CO. 칩 내부는 예측, 두 개를 직렬 연결(하위 CO→상위 C-1, C-1=0)하면 8비트 가산기이며 칩 간은 리플 캐리.', '응용: 8421BCD에 0011(C-1=0)을 더하면 엑세스-3 코드; 전가산기로 패리티 검사와 코드 변환 가능.', '74HC85는 4비트 수치 비교기: 상위 A3/B3부터 하위로 비교해 처음 다른 비트가 결과를 결정. 4비트가 모두 같으면 캐스케이드 입력 IA>B, IA<B, IA=B가 출력을 결정. 여러 개로 직렬·병렬 확장.'],
      ),
      formulas: [
        formula(String.raw`S=A\oplus B\oplus C_i,\qquad C_o=AB+(A\oplus B)C_i`, '全加器', 'Full adder', '全加算器', '전가산기'),
        formula(String.raw`G_i=A_iB_i,\quad P_i=A_i\oplus B_i,\quad C_i=G_i+P_iC_{i-1}`, '进位生成与传播', 'Carry generate and propagate', '桁上げ生成・伝播', '캐리 생성·전파'),
        formula(String.raw`C_3=G_3+P_3G_2+P_3P_2G_1+P_3P_2P_1G_0+P_3P_2P_1P_0C_{-1}`, '4 位超前进位', '4-bit carry lookahead', '4 ビット桁上げ先見', '4비트 캐리 예측'),
      ],
    },
    {
      id: 'd4-sevenseg',
      title: loc('74HC4511 七段显示译码器与组合 PLD', '74HC4511 seven-segment decoder and combinational PLDs', '74HC4511 7 セグメント表示デコーダと組合せ PLD', '74HC4511 7세그먼트 표시 디코더와 조합 PLD'),
      tag: 'block',
      points: locList(
        ['74HC4511 为 CMOS 七段显示译码器，输入 8421BCD 码 D3D2D1D0，输出 a~g 高电平有效，经 200 Ω~1 kΩ 限流电阻驱动共阴极显示器（公共阴极接地）。', '控制端：LE=0 正常译码，LE=1 锁存显示；BL′ 低有效灭灯（a~g 全 0）；LT′ 低有效灯测试（a~g 全 1）；输入 1010~1111 时输出全 0（灭）。', '多位动态显示：位选信号 A1A0 经译码依次产生低电平选通信号，4 位显示器轮流显示，数据分时送到段输入，利用视觉暂留（25 Hz~100 Hz）得到稳定显示。', 'PLD 由可编程与阵列、或阵列构成：PROM 与阵列固定、或阵列可编程；PLA 两阵列均可编程；PAL/GAL 与阵列可编程、或阵列固定。GAL 采用浮栅 EEPROM 工艺；组合输出直接取自或阵列，经寄存器输出则为时序方式。'],
        ['The 74HC4511 is a CMOS seven-segment decoder: it accepts 8421 BCD on D3–D0 and drives active-high segments a–g through 200 Ω–1 kΩ resistors into a common-cathode display (common cathode grounded).', 'Control pins: LE=0 normal decoding, LE=1 latches display data; BL′ active low blanks all segments (0); LT′ active low lights all segments (1); inputs 1010–1111 blank the display.', 'Multi-digit dynamic display: digit-select A1A0 is decoded to active-low strobes that scan four displays in turn while segment data is time-multiplexed; persistence of vision at 25–100 Hz gives a steady readout.', 'A PLD has a programmable AND array and OR array: PROM fixes AND and programs OR; PLA programs both; PAL/GAL program AND and fix OR. GAL uses floating-gate EEPROM; combinational output comes straight from the OR array, registered output is sequential.'],
        ['74HC4511 は CMOS 7 セグメント表示デコーダ。8421BCD の D3D2D1D0 を入力し、a〜g を高有効で出力、200 Ω〜1 kΩ の抵抗を通して共陰極表示器（共通陰極を接地）を駆動。', '制御端：LE=0 通常デコード、LE=1 表示データをラッチ。BL\' 負有効で消灯（a〜g すべて 0）。LT\' 負有効で全点灯テスト（すべて 1）。1010〜1111 入力では全消灯。', '多桁ダイナミック表示：桁選択 A1A0 をデコードして負論理ストローブを順次生成し、4 桁を巡回表示。データを時分割で送り、視覚残像（25〜100 Hz）で安定表示。', 'PLD はプログラマブル AND アレイと OR アレイからなる。PROM は AND 固定・OR プログラマブル、PLA は両方プログラマブル、PAL/GAL は AND プログラマブル・OR 固定。GAL は浮遊ゲート EEPROM を用いる。組合せ出力は OR アレイから直接、レジスタ経由は順序方式。'],
        ['74HC4511은 CMOS 7세그먼트 표시 디코더로 8421BCD D3D2D1D0를 입력받아 a~g를 고레벨 유효로 출력하고 200Ω~1kΩ 저항을 통해 공통 캐소드 표시기(공통 캐소드 접지)를 구동한다.', '제어단: LE=0 정상 디코딩, LE=1 표시 데이터 래치; BL\' 저레벨 유효 소등(a~g 모두 0); LT\' 저레벨 유효 전체 점등 테스트(모두 1); 1010~1111 입력은 전체 소등.', '다자릿수 동적 표시: 자리 선택 A1A0를 디코딩해 저레벨 스트로브를 순차 생성, 4자리 표시기를 번갈아 표시하고 데이터를 시분할 전송, 시각 잔상(25~100Hz)으로 안정된 표시.', 'PLD는 프로그래머블 AND 배열과 OR 배열로 구성: PROM은 AND 고정·OR 프로그래머블, PLA는 둘 다 프로그래머블, PAL/GAL은 AND 프로그래머블·OR 고정. GAL은 부유 게이트 EEPROM 사용; 조합 출력은 OR 배열에서 직접, 레지스터 출력은 순차 방식.'],
      ),
      formulas: [
        formula(String.raw`\text{74HC4511：}LE=0\ \text{译码},\ LE=1\ \text{锁存};\ \overline{BL}=0\ \text{灭灯},\ \overline{LT}=0\ \text{全亮}`, '控制端功能', 'Control pin functions', '制御端子の機能', '제어단 기능'),
        formula(String.raw`\text{PLA：与、或阵列均可编程};\ \text{PAL/GAL：与可编程、或固定};\ \text{PROM：与固定、或可编程}`, 'PLD 分类', 'PLD classification', 'PLD の分類', 'PLD 분류'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`L_i=f(A_1,A_2,\ldots,A_n)`, '组合逻辑电路输出关系（无记忆）', 'Combinational output relation (no memory)', '組合せ回路の入出力関係（記憶なし）', '조합 회로 입출력 관계(기억 없음)'),
    formula(String.raw`L=AB+AC+BC`, '多数表决/列车等待指示（两路及以上有效）', 'Majority / train-wait indicator (two or more active)', '多数決・列車待機表示（2 路以上有効）', '다수결·열차 대기 표시(2개 이상 유효)'),
    formula(String.raw`B_3=G_3,\ B_2=G_3\oplus G_2,\ B_1=G_3\oplus G_2\oplus G_1,\ B_0=G_3\oplus G_2\oplus G_1\oplus G_0`, '4 位格雷码转自然二进制码', '4-bit Gray to binary conversion', '4 ビットグレーコードから 2 進コードへの変換', '4비트 그레이 코드→2진 코드 변환'),
    formula(String.raw`Y_i′=\overline{E_3\,\overline{E_2}\,\overline{E_1}\,m_i}`, '74HC138 输出（E3=1，E2=E1=0 使能）', '74HC138 output (enabled when E3=1, E2=E1=0)', '74HC138 出力（E3=1、E2=E1=0 で有効）', '74HC138 출력(E3=1, E2=E1=0 인에이블)'),
    formula(String.raw`Y=\sum_{i=0}^{7}D_i\,m_i`, '8 选 1 数据选择器（74HC151，E=0）', '8-to-1 multiplexer (74HC151, E=0)', '8 選 1 データセレクタ（74HC151、E=0）', '8선택1 데이터 선택기(74HC151, E=0)'),
    formula(String.raw`S=A\oplus B\oplus C_i,\qquad C_o=AB+(A\oplus B)C_i`, '全加器求和与进位', 'Full-adder sum and carry', '全加算器の和と桁上げ', '전가산기 합과 캐리'),
    formula(String.raw`F_{A>B}=AB',\quad F_{A<B}=A′B,\quad F_{A=B}=A′B′+AB`, '1 位数值比较器', '1-bit magnitude comparator', '1 ビット数値比較器', '1비트 수치 비교기'),
    formula(String.raw`L=\sum m_i=\overline{\prod Y_i′}`, '用译码器输出加与非门实现逻辑函数', 'Logic function via decoder outputs and a NAND gate', 'デコーダ出力と NAND による論理関数実現', '디코더 출력과 NAND로 논리 함수 구현'),
  ],
  examples: [
    {
      title: loc('多数表决指示电路的设计', 'Design of a majority indicator', '多数決表示回路の設計', '다수결 표시 회로 설계'),
      problem: loc(
        '三种列车 A、B、C 等待进站（1 表示有请求），当有两种或以上同时等待时输出 L=1。列出真值表、化简并写出最简与或式。',
        'Three trains A, B, C request entry (1 = request). Output L=1 when two or more request at once. Build the truth table, simplify, and give the minimal SOP expression.',
        '3 種類の列車 A、B、C が入場を要求（1 で要求あり）。2 つ以上が同時に要求したとき L=1。真理値表を作り、簡略化して最簡積和形を求めよ。',
        '세 종류 열차 A, B, C가 진입을 요청(1=요청). 두 개 이상이 동시에 요청하면 L=1. 진리표를 만들고 간소화하여 최소 곱의 합을 구하라.',
      ),
      steps: [
        {
          text: loc('列真值表：000~111 中，L=1 的输入为 011、101、110、111 共 4 项。', 'Truth table: among 000–111, L=1 for 011, 101, 110, 111 (four rows).', '真理値表：000〜111 のうち L=1 は 011、101、110、111 の 4 行。', '진리표: 000~111 중 L=1인 입력은 011, 101, 110, 111의 4개.',),
          tex: String.raw`L=\Sigma m(3,5,6,7)`,
        },
        {
          text: loc('卡诺图合并相邻项：AB、AC、BC 三个两两合并项，得到最简与或式。', 'Group adjacent cells in the Karnaugh map: AB, AC, BC, giving the minimal SOP.', 'カルノー図で隣接項をまとめ AB、AC、BC の 3 項を得る。', '카르노도에서 인접 항을 묶어 AB, AC, BC 세 항을 얻는다.',),
          tex: String.raw`L=AB+AC+BC`,
        },
        {
          text: loc('用两个输入端的与门和或门实现两级“与-或”电路；任意两路或三路为 1 时输出均为 1。', 'Implement with 2-input AND gates and an OR gate in two-level AND-OR form: any two or three inputs high gives L=1.', '2 入力 AND と OR で 2 段の AND-OR 回路を構成。2 入力以上が 1 なら L=1。', '2입력 AND와 OR로 2단 AND-OR 회로 구현: 두 개 이상이 1이면 L=1.',),
          tex: String.raw`L=1\iff A+B+C\ge2`,
        },
      ],
      answerTex: String.raw`L=AB+AC+BC`,
    },
    {
      title: loc('用 74HC138 实现逻辑函数', 'Realizing a logic function with a 74HC138', '74HC138 による論理関数の実現', '74HC138로 논리 함수 구현'),
      problem: loc(
        '用一片 74HC138 和一个与非门实现 L=A′C′+AB（令 A2A1A0=ABC），写出最小项表达式并说明接线。',
        'Use one 74HC138 and a NAND gate to implement L=A′C′+AB (with A2A1A0=ABC). Give the minterm expression and wiring.',
        '74HC138 1 個と NAND 1 個で L=A\'C\'+AB（A2A1A0=ABC）を実現する。最小項表現と結線を示せ。',
        '74HC138 1개와 NAND 게이트로 L=A\'C\'+AB(A2A1A0=ABC)를 구현하라. 최소항 표현과 결선을 설명하라.',
      ),
      steps: [
        {
          text: loc('把函数化为最小项之和：A′C′ 覆盖 m0、m2；AB 覆盖 m6、m7。', 'Expand into minterms: A′C′ covers m0, m2; AB covers m6, m7.', '最小項の和に展開：A\'C\' は m0、m2、AB は m6、m7 を覆う。', '최소항 합으로 전개: A\'C\'는 m0, m2; AB는 m6, m7을 포함.',),
          tex: String.raw`L=\Sigma m(0,2,6,7)=m_0+m_2+m_6+m_7`,
        },
        {
          text: loc('74HC138 的 Y′ 是最小项的非，故 L 等于 Y0′、Y2′、Y6′、Y7′ 的与非。', 'The 74HC138 outputs Y′ are inverted minterms, so L is the NAND of Y0′, Y2′, Y6′, Y7′.', '74HC138 の Y\' は最小項の否定なので、L は Y0\'、Y2\'、Y6\'、Y7\' の NAND。', '74HC138의 Y\'는 최소항의 반전이므로 L은 Y0\', Y2\', Y6\', Y7\'의 NAND.',),
          tex: String.raw`L=\overline{Y_0′\,Y_2′\,Y_6′\,Y_7′}`,
        },
        {
          text: loc('接线：E3 接 +5 V，E2、E1 接地；A2=A、A1=B、A0=C；四个输出接 4 输入与非门。', 'Wiring: E3=+5 V, E2=E1=0; A2=A, A1=B, A0=C; the four outputs feed a 4-input NAND gate.', '結線：E3=+5V、E2=E1=0。A2=A、A1=B、A0=C。4 出力を 4 入力 NAND へ。', '결선: E3=+5V, E2=E1=0; A2=A, A1=B, A0=C; 네 출력을 4입력 NAND에 연결.',),
          tex: String.raw`E_3=1,\ E_2=E_1=0,\quad A_2A_1A_0=ABC`,
        },
      ],
      answerTex: String.raw`L=\Sigma m(0,2,6,7)=\overline{Y_0′Y_2′Y_6′Y_7′}`,
    },
    {
      title: loc('用 74HC151 设计全加器', 'Full adder with 74HC151 multiplexers', '74HC151 による全加算器の設計', '74HC151로 전가산기 설계'),
      problem: loc(
        '用 74HC151 数据选择器设计一位全加器：输入 A、B、Ci 接 S2S1S0，确定 S 与 Co 各自的数据端取值。',
        'Design a 1-bit full adder with 74HC151 multiplexers: connect A, B, Ci to S2S1S0 and determine the data inputs for S and Co.',
        '74HC151 を用いて 1 ビット全加算器を設計する。A、B、Ci を S2S1S0 に接続し、S と Co の各データ入力を定めよ。',
        '74HC151로 1비트 전가산기를 설계하라. A, B, Ci를 S2S1S0에 연결하고 S와 Co의 각 데이터 입력을 구하라.',
      ),
      steps: [
        {
          text: loc('全加器真值表：S=Σm(1,2,4,7)，Co=Σm(3,5,6,7)（ABCi 为 3 位输入）。', 'Full-adder minterms: S=Σm(1,2,4,7), Co=Σm(3,5,6,7) with ABCi as the 3-bit input.', '全加算器の最小項：S=Σm(1,2,4,7)、Co=Σm(3,5,6,7)（ABCi は 3 ビット入力）。', '전가산기 최소항: S=Σm(1,2,4,7), Co=Σm(3,5,6,7)(ABCi는 3비트 입력).',),
          tex: String.raw`S=\Sigma m(1,2,4,7),\qquad C_o=\Sigma m(3,5,6,7)`,
        },
        {
          text: loc('由 Y=ΣDi·mi：最小项对应的数据端接 1，其余接 0。', 'Since Y=ΣDi·mi, tie data inputs to 1 for included minterms and 0 otherwise.', 'Y=ΣDi·mi より、含まれる最小項のデータ端を 1、他を 0 にする。', 'Y=ΣDi·mi이므로 포함된 최소항의 데이터단은 1, 나머지는 0.',),
          tex: String.raw`S:\ D_1=D_2=D_4=D_7=1;\quad C_o:\ D_3=D_5=D_6=D_7=1`,
        },
        {
          text: loc('两片 74HC151 的 E 均接地使能，S2S1S0 并联接 A、B、Ci，输出分别为 Y 与 Y′ 可接后级。', 'Ground E on both 74HC151s, bus S2S1S0 to A, B, Ci, and take Y and Y′ as S and Co.', '2 個の 74HC151 の E を接地、S2S1S0 を A、B、Ci に共通接続し、Y と Y\' を S、Co に。', '두 74HC151의 E를 접지, S2S1S0를 A, B, Ci에 병렬 연결, Y와 Y\'를 S, Co로 사용.',),
          tex: String.raw`E=0,\quad S_2S_1S_0=ABC_i`,
        },
      ],
      answerTex: String.raw`S=\Sigma m(1,2,4,7),\quad C_o=\Sigma m(3,5,6,7)`,
    },
  ],
  code: [
    {
      title: loc('4 选 1 数据选择器（case 语句）', '4-to-1 multiplexer (case statement)', '4 選 1 データセレクタ（case 文）', '4선택1 데이터 선택기(case 문)'),
      note: loc('S 选择 D0~D3 到输出 Y。', 'S selects one of D0–D3 to output Y.', 'S が D0〜D3 を選び Y へ出力する。', 'S가 D0~D3 중 하나를 선택해 Y로 출력한다.'),
      code: `module mux4to1_bh (D, S, Y);
  input [3:0] D;
  input [1:0] S;
  output reg Y;
  always @(D or S) begin
    case (S)
      2′b00: Y = D[0];
      2′b01: Y = D[1];
      2′b10: Y = D[2];
      2′b11: Y = D[3];
      default: Y = 1′b0;
    endcase
  end
endmodule`,
    },
    {
      title: loc('4 线-2 线优先编码器（if-else 优先链）', '4-to-2 priority encoder (if-else chain)', '4 入力-2 出力優先エンコーダ（if-else 優先連鎖）', '4입력-2출력 우선순위 인코더(if-else 우선순위)'),
      note: loc('W3 优先级最高，W0 最低；输出 Y 为对应编号。', 'W3 has highest priority and W0 lowest; Y is the corresponding index.', 'W3 が最優先、W0 が最低。Y は対応する番号。', 'W3가 최우선, W0가 최하위; Y는 해당 번호.'),
      code: `module priority4 (W, Y);
  input [3:0] W;
  output reg [1:0] Y;
  always @(W) begin
    if (W[3])      Y = 2′b11;
    else if (W[2]) Y = 2′b10;
    else if (W[1]) Y = 2′b01;
    else if (W[0]) Y = 2′b00;
    else           Y = 2′b00;
  end
endmodule`,
    },
    {
      title: loc('高电平使能 3 线-8 线译码器（for 循环）', 'Active-high enabled 3-to-8 decoder (for loop)', '高有効 3 入力-8 出力デコーダ（for 文）', '고레벨 인에이블 3입력-8출력 디코더(for 문)'),
      note: loc('En=1 时工作，输出 Y 第 k 位为 1 表示选中通道 k。', 'Works when En=1; bit k of Y is 1 when channel k is selected.', 'En=1 で動作し、Y の第 k ビットが 1 ならチャネル k を選択。', 'En=1일 때 동작, Y의 k번째 비트가 1이면 채널 k 선택.'),
      code: `module decoder3to8_bh (A, En, Y);
  input [2:0] A;
  input En;
  output reg [7:0] Y;
  integer k;
  always @(A or En) begin
    Y = 8′b0000_0000;
    if (En)
      for (k = 0; k < 8; k = k + 1)
        if (A == k) Y[k] = 1′b1;
  end
endmodule`,
    },
  ],
};

export default lecture;
