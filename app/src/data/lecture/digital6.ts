import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-6',
  focus: loc(
    '从输出方程、激励方程和状态方程出发分析同步与异步时序电路，并按状态需求完成设计；掌握 74HC194、74LVC161 与门级/Verilog 时序建模。',
    'Analyze synchronous and asynchronous sequential circuits from output, excitation, and state equations, then design them from state requirements; master the 74HC194, 74LVC161, and gate-level/Verilog sequential modeling.',
    '出力・駆動・状態方程式から同期／非同期順序回路を解析し、状態要求から設計します。74HC194、74LVC161、ゲート／Verilog による順序回路モデリングを身につけます。',
    '출력·여기·상태 방정식으로 동기·비동기 순서 회로를 해석하고 상태 요구에서 설계하며, 74HC194·74LVC161과 게이트/Verilog 순서 회로 모델링을 익힙니다.',
  ),
  outline: [
    {
      num: '6.2',
      title: loc('时序逻辑电路的分析', 'Analysis of sequential logic circuits', '順序論理回路の解析', '순서 논리 회로의 해석'),
      points: locList(
        ['同步时序电路由触发器与组合逻辑组成；步骤：了解电路 → 输出方程、激励方程、状态方程 → 状态表/状态图 → 时序图 → 确定功能', '例 1（T 触发器可控二进制计数器）：Y=A·Q1·Q0，T0=A，T1=A·Q0，Q0+=A⊕Q0，Q1+=(A·Q0)⊕Q1；A=0 保持，A=1 加 1，Y 下降沿可触发进位', '例 2（Moore 可逆计数器，2 JK 下降沿）：J1=K1=1，J2=K2=X⊕Q1；Q1+=Q1̄，Q2+=X⊕Q1⊕Q2，Y=Q2·Q1；X=0 加 1，X=1 减 1', '例 3（三 D 触发器脉冲分配器）：Z0=Q0、Z1=Q1、Z2=Q2，D0=Q1̄·Q0̄、D1=Q0、D2=Q1；有效循环 001→010→100（周期 3TCP），各 Q 轮流输出 1 个 CP 宽脉冲'],
        ['Synchronous sequential circuits combine flip-flops and combinational logic; steps: inspect circuit → output, excitation, state equations → state table/diagram → timing diagram → logic function', 'Example 1 (T-FF controlled binary counter): Y=A·Q1·Q0, T0=A, T1=A·Q0, Q0+=A⊕Q0, Q1+=(A·Q0)⊕Q1; A=0 holds, A=1 counts up, falling edge of Y can clock carry', 'Example 2 (Moore reversible counter, two falling-edge JK FFs): J1=K1=1, J2=K2=X⊕Q1; Q1+=Q1̄, Q2+=X⊕Q1⊕Q2, Y=Q2·Q1; X=0 counts up, X=1 counts down', 'Example 3 (3 D-FF pulse distributor): Z0=Q0, Z1=Q1, Z2=Q2, D0=Q1̄·Q0̄, D1=Q0, D2=Q1; valid loop 001→010→100 (period 3TCP), each Q outputs a one-CP-wide pulse in turn'],
        ['同期順序回路はフリップフロップと組合せ論理から成る。手順：構成把握 → 出力・駆動・状態方程式 → 状態表／状態図 → タイミング図 → 機能判定', '例 1（T フリップフロップ制御バイナリカウンタ）：Y=A·Q1·Q0、T0=A、T1=A·Q0、Q0+=A⊕Q0、Q1+=(A·Q0)⊕Q1。A=0 で保持、A=1 で加算、Y の立ち下がりで桁上げ可能', '例 2（Moore 可逆カウンタ、JK 2 個・立ち下がり）：J1=K1=1、J2=K2=X⊕Q1、Q1+=Q1̄、Q2+=X⊕Q1⊕Q2、Y=Q2·Q1。X=0 で加算、X=1 で減算', '例 3（D フリップフロップ 3 個のパルス分配器）：Z0=Q0、Z1=Q1、Z2=Q2、D0=Q1̄·Q0̄、D1=Q0、D2=Q1。有効ループ 001→010→100（周期 3TCP）で各 Q が 1 CP 幅のパルスを順に出力'],
        ['동기 순서 회로는 플립플롭과 조합 논리로 구성; 단계: 회로 파악 → 출력·여기·상태 방정식 → 상태표/상태도 → 타이밍도 → 기능 결정', '예 1(T 플립플롭 제어형 2진 카운터): Y=A·Q1·Q0, T0=A, T1=A·Q0, Q0+=A⊕Q0, Q1+=(A·Q0)⊕Q1; A=0이면 유지, A=1이면 가산, Y 하강 에지로 캐리 트리거 가능', '예 2(Moore 가감산 카운터, 하강 에지 JK 2개): J1=K1=1, J2=K2=X⊕Q1; Q1+=Q1̄, Q2+=X⊕Q1⊕Q2, Y=Q2·Q1; X=0 가산, X=1 감산', '예 3(D 플립플롭 3개 펄스 분배기): Z0=Q0, Z1=Q1, Z2=Q2, D0=Q1̄·Q0̄, D1=Q0, D2=Q1; 유효 루프 001→010→100(주기 3TCP), 각 Q가 1 CP 폭 펄스를 차례로 출력'],
      ),
    },
    {
      num: '6.3',
      title: loc('同步时序逻辑电路的设计', 'Design of synchronous sequential circuits', '同期順序論理回路の設計', '동기 순서 논리 회로의 설계'),
      points: locList(
        ['流程：原始状态图/表 → 状态化简 → 状态编码 → 选择触发器 → 求激励与输出方程 → 画逻辑图并检查自启动；等价状态输出与次态均相同；状态数 M 满足 2^(n−1)<M≤2^n', '例 1（D 触发器 8421 BCD 同步十进制加计数器）：D3=Q3·Q0̄+Q2·Q1·Q0；D2=Q2̄·Q1+Q2·Q1̄+Q2·Q0̄；D1=Q1·Q0̄+Q3̄·Q1̄·Q0；D0=Q0̄；检查 1010~1111 自启动', '例 2（JK 触发器 110 串行序列检测器，Mealy）：a=00、b=01、c=11，J1=Q0·A、K1=A、J0=A、K0=A；原始 Y=Q1·Ā，无效态 10 会误输出，修正为 Y=Q1·Q0·Ā', '例 3（波形设计，3 JK 上升沿）：状态序列 000→001→010→100→011→000；J2=Q0·Q1、K2=1、J0=Q2、K0=1、J1=K1；修正输出 Y=Q2·Q1̄·Q0̄', '例 4（7 状态化简为 5 状态，D 触发器）：a=000、b=001、c=010、d=011、e=100；D2=Q1·Q0·Ā，D1=Q1·Q0+Q1̄·A+Q2·A，D0=A，Y=Q1·Q0·A+Q2·A；检查自启动'],
        ['Flow: original state diagram/table → state reduction → encoding → choose flip-flops → excitation/output equations → logic diagram and self-starting check; equivalent states share outputs and next states; M states need 2^(n−1)<M≤2^n', 'Example 1 (8421 BCD synchronous decade counter, D FFs): D3=Q3·Q0̄+Q2·Q1·Q0; D2=Q2̄·Q1+Q2·Q1̄+Q2·Q0̄; D1=Q1·Q0̄+Q3̄·Q1̄·Q0; D0=Q0̄; check self-starting of 1010–1111', 'Example 2 (JK 110 serial detector, Mealy): a=00, b=01, c=11; J1=Q0·A, K1=A, J0=A, K0=A; raw Y=Q1·Ā gives a false 1 at unused state 10, corrected Y=Q1·Q0·Ā', 'Example 3 (waveform design, three rising-edge JK FFs): sequence 000→001→010→100→011→000; J2=Q0·Q1, K2=1, J0=Q2, K0=1, J1=K1; corrected output Y=Q2·Q1̄·Q0̄', 'Example 4 (7 states reduced to 5, D FFs): a=000, b=001, c=010, d=011, e=100; D2=Q1·Q0·Ā, D1=Q1·Q0+Q1̄·A+Q2·A, D0=A, Y=Q1·Q0·A+Q2·A; verify self-starting'],
        ['手順：原始状態図・表 → 状態の簡約 → 状態割当 → フリップフロップ選択 → 駆動・出力方程式 → 論理図と自己開始の確認。等価状態は出力・次状態が同じ。状態数 M は 2^(n−1)<M≤2^n', '例 1（D フリップフロップ 8421 BCD 同期 10 進加算カウンタ）：D3=Q3·Q0̄+Q2·Q1·Q0、D2=Q2̄·Q1+Q2·Q1̄+Q2·Q0̄、D1=Q1·Q0̄+Q3̄·Q1̄·Q0、D0=Q0̄。1010~1111 の自己開始を確認', '例 2（JK 110 直列系列検出器、Mealy）：a=00、b=01、c=11、J1=Q0·A、K1=A、J0=A、K0=A。元の Y=Q1·Ā は無効状態 10 で誤出力するため Y=Q1·Q0·Ā に修正', '例 3（波形指定、JK 3 個・立ち上がり）：000→001→010→100→011→000。J2=Q0·Q1、K2=1、J0=Q2、K0=1、J1=K1。修正出力 Y=Q2·Q1̄·Q0̄', '例 4（7 状態を 5 状態に簡約、D フリップフロップ）：a=000、b=001、c=010、d=011、e=100。D2=Q1·Q0·Ā、D1=Q1·Q0+Q1̄·A+Q2·A、D0=A、Y=Q1·Q0·A+Q2·A。自己開始を確認'],
        ['흐름: 원시 상태도/표 → 상태 간소화 → 상태 부호화 → 플립플롭 선택 → 여기·출력 방정식 → 논리도 및 자동 시작 확인; 등가 상태는 출력·다음 상태 동일; 상태 수 M은 2^(n−1)<M≤2^n', '예 1(D 플립플롭 8421 BCD 동기 십진 가산 카운터): D3=Q3·Q0̄+Q2·Q1·Q0; D2=Q2̄·Q1+Q2·Q1̄+Q2·Q0̄; D1=Q1·Q0̄+Q3̄·Q1̄·Q0; D0=Q0̄; 1010~1111 자동 시작 확인', '예 2(JK 110 직렬 검출기, Mealy): a=00, b=01, c=11; J1=Q0·A, K1=A, J0=A, K0=A; 원래 Y=Q1·Ā는 무효 상태 10에서 오출력하므로 Y=Q1·Q0·Ā로 수정', '예 3(파형 설계, JK 3개 상승 에지): 000→001→010→100→011→000; J2=Q0·Q1, K2=1, J0=Q2, K0=1, J1=K1; 수정 출력 Y=Q2·Q1̄·Q0̄', '예 4(7상태를 5상태로 간소화, D 플립플롭): a=000, b=001, c=010, d=011, e=100; D2=Q1·Q0·Ā, D1=Q1·Q0+Q1̄·A+Q2·A, D0=A, Y=Q1·Q0·A+Q2·A; 자동 시작 확인'],
      ),
    },
    {
      num: '6.4',
      title: loc('异步时序逻辑电路的分析', 'Analysis of asynchronous sequential circuits', '非同期順序論理回路の解析', '비동기 순서 논리 회로의 해석'),
      points: locList(
        ['先列时钟方程，再列激励方程、输出方程和状态方程', '有触发沿令 cpn=1，无触发沿令 cpn=0；次态仅对 cpn=1 的触发器按特性方程更新，其余保持', '例 1（2 D 触发器异步二进制减计数器）：CP0=CLK、CP1=Q0；Z=Q1·Q0，D0=Q0̄、D1=Q1̄；状态循环 00/0→11/1→01/0→10/0→00/0，Z 上升沿触发借位', '例 2（3 D 触发器异步五进制加计数器，下降沿）：CP0=Q2̄·CLK、CP1=Q0、CP2=(Q0·Q1+Q2̄)·CLK', '逐级翻转存在延迟，状态转换期间有一段不稳定时间'],
        ['Write clock equations first, then excitation, output, and state equations', 'With a triggering edge cpn=1, otherwise cpn=0; only flip-flops with cpn=1 update, the rest hold', 'Example 1 (2 D-FF async binary down-counter): CP0=CLK, CP1=Q0; Z=Q1·Q0, D0=Q0̄, D1=Q1̄; state cycle 00/0→11/1→01/0→10/0→00/0, rising edge of Z triggers borrow', 'Example 2 (3 D-FF async mod-5 up-counter, falling edge): CP0=Q2̄·CLK, CP1=Q0, CP2=(Q0·Q1+Q2̄)·CLK', 'Transitions ripple stage by stage, so the state is briefly unsettled'],
        ['まずクロック方程式、次に駆動・出力・状態方程式を立てる', 'トリガエッジありは cpn=1、なしは cpn=0。cpn=1 のフリップフロップのみ更新し他は保持', '例 1（D フリップフロップ 2 個の非同期バイナリ減算カウンタ）：CP0=CLK、CP1=Q0、Z=Q1·Q0、D0=Q0̄、D1=Q1̄。状態循環 00/0→11/1→01/0→10/0→00/0、Z の立ち上がりで借り', '例 2（D フリップフロップ 3 個の非同期 5 進加算カウンタ、立ち下がり）：CP0=Q2̄·CLK、CP1=Q0、CP2=(Q0·Q1+Q2̄)·CLK', '段ごとに遅延して反転するため、遷移中は状態が不安定な期間がある'],
        ['먼저 클록 방정식을 세우고 여기·출력·상태 방정식을 구함', '트리거 에지가 있으면 cpn=1, 없으면 cpn=0; cpn=1인 플립플롭만 갱신하고 나머지는 유지', '예 1(D 플립플롭 2개 비동기 2진 감산 카운터): CP0=CLK, CP1=Q0; Z=Q1·Q0, D0=Q0̄, D1=Q1̄; 상태 순환 00/0→11/1→01/0→10/0→00/0, Z 상승 에지로 빌림', '예 2(D 플립플롭 3개 비동기 5진 가산 카운터, 하강 에지): CP0=Q2̄·CLK, CP1=Q0, CP2=(Q0·Q1+Q2̄)·CLK', '단마다 지연되어 전이하므로 상태 전이 중 불안정 구간이 존재'],
      ),
    },
    {
      num: '6.5',
      title: loc('若干典型的时序逻辑集成电路', 'Typical sequential logic ICs', '代表的な順序論理集積回路', '대표적인 순서 논리 집적 회로'),
      points: locList(
        ['寄存器 74HC374：8 个 D 触发器，OE 低有效三态输出，CP 上升沿存入数据；移位寄存器 74HC194：保持、右移、左移、并行置数，CR 低有效异步清零', '异步计数器：T′ 触发器逐级触发，fQ0=fCP/2 … fQ3=fCP/16，Tmin=n·tpd；同步计数器 T 触发器：T0=1、T1=Q0、T2=Q1Q0、T3=Q2Q1Q0', '计数器 74LVC161：CR 低有效异步清零、PE 低有效同步置数、CEP·CET 使能计数，TC=CET·Q3Q2Q1Q0', '任意进制：反馈清零法译码 N 异步清零；反馈置数法译码 N−1 同步置数。模 9：CR̄=overline(Q0·Q3)（0000~1000）或 PĒ=Q3̄、D=0000（1000→0000），或取后九态 0111~1111 由 TC 控 PĒ；模 12：PĒ=overline(Q3·Q1·Q0)，D=0', '级联：两片 74LVC161/74161 构成 256 进制（N=16×16）；并行进位：A 片 TC 接 B 片 CET、CEP，共用 CP；串行进位：A 片 TC 经反相器接 B 片 CP', '序列信号发生器：74LVC161 的 Q0~Q2 接 74LS151 的 A、B、C，D0~D7=00010111 产生 00010111 循环序列；异步二-十进制：Q0→CP1 得 8421 码，Q3→CP0 得 5421 码', '环形计数器 N=n（4 D 触发器循环 0001→0010→0100→1000）；扭环形计数器 N=2n（5 D 触发器 10 个状态，Q4̄ 反馈至 D0，译码 Y1=Q1·Q0̄ …）'],
        ['Register 74HC374: eight D flip-flops, active-low OE three-state outputs, loads data on CP rising edge; shift register 74HC194: hold, shift right, shift left, parallel load, active-low async clear CR', 'Asynchronous counter: T′ flip-flops ripple, fQ0=fCP/2 … fQ3=fCP/16, Tmin=n·tpd; synchronous T-FF counter: T0=1, T1=Q0, T2=Q1Q0, T3=Q2Q1Q0', 'Counter 74LVC161: active-low async CR, active-low sync PE, counts when CEP·CET=1, TC=CET·Q3Q2Q1Q0', 'Arbitrary modulus: feedback clear decodes N for async clear; feedback load decodes N−1 for sync load. Mod 9: CR̄=overline(Q0·Q3) (0000–1000), or PĒ=Q3̄, D=0000 (1000→0000), or states 0111–1111 with TC driving PĒ; mod 12: PĒ=overline(Q3·Q1·Q0), D=0', 'Cascade: two 74LVC161/74161 chips make modulo-256 (N=16×16); parallel carry: TC of chip A to CET and CEP of chip B with common CP; serial carry: TC of chip A through an inverter to CP of chip B', 'Sequence generator: Q0–Q2 of 74LVC161 drive A, B, C of 74LS151, D0–D7=00010111 gives the repeating sequence 00010111; async two-decade: Q0→CP1 gives 8421 code, Q3→CP0 gives 5421 code', 'Ring counter N=n (four D flip-flops cycle 0001→0010→0100→1000); Johnson counter N=2n (five D flip-flops give 10 states, Q4̄ fed back to D0, decode Y1=Q1·Q0̄ …)'],
        ['レジスタ 74HC374：8 個の D フリップフロップ、OE 低有効 3 ステート出力、CP 立ち上がりで取込み。シフトレジスタ 74HC194：保持・右シフト・左シフト・並列ロード、CR 低有効非同期クリア', '非同期カウンタ：T′ フリップフロップを縦続、fQ0=fCP/2 … fQ3=fCP/16、Tmin=n·tpd。同期 T フリップフロップカウンタ：T0=1、T1=Q0、T2=Q1Q0、T3=Q2Q1Q0', 'カウンタ 74LVC161：CR 低有効非同期クリア、PE 低有効同期ロード、CEP·CET=1 で計数、TC=CET·Q3Q2Q1Q0', '任意進：帰還クリアは N を復号して非同期クリア、帰還ロードは N−1 を復号して同期ロード。9 進：CR̄=overline(Q0·Q3)（0000~1000）、または PĒ=Q3̄・D=0000（1000→0000）、または後半 9 状態 0111~1111 を TC で PĒ 制御。12 進：PĒ=overline(Q3·Q1·Q0)、D=0', '縦続：74LVC161/74161 2 個で 256 進（N=16×16）。並列桁上げ：A 片 TC を B 片 CET・CEP へ、CP 共用。直列桁上げ：A 片 TC を反転器経由で B 片 CP へ', '系列信号発生器：74LVC161 の Q0~Q2 を 74LS151 の A・B・C に接続し D0~D7=00010111 で 00010111 を循環。非同期 2-10 進：Q0→CP1 で 8421 コード、Q3→CP0 で 5421 コード', 'リングカウンタ N=n（D フリップフロップ 4 個で 0001→0010→0100→1000）。ジョンソンカウンタ N=2n（D フリップフロップ 5 個で 10 状態、Q4̄ を D0 へ帰還、復号 Y1=Q1·Q0̄ …）'],
        ['레지스터 74HC374: D 플립플롭 8개, OE 저활성 3상태 출력, CP 상승 에지에서 데이터 저장; 시프트 레지스터 74HC194: 유지·오른쪽 시프트·왼쪽 시프트·병렬 로드, CR 저활성 비동기 클리어', '비동기 카운터: T′ 플립플롭 연쇄, fQ0=fCP/2 … fQ3=fCP/16, Tmin=n·tpd; 동기 T 플립플롭 카운터: T0=1, T1=Q0, T2=Q1Q0, T3=Q2Q1Q0', '카운터 74LVC161: CR 저활성 비동기 클리어, PE 저활성 동기 로드, CEP·CET=1이면 카운트, TC=CET·Q3Q2Q1Q0', '임의 진수: 궤환 클리어는 N을 복호해 비동기 클리어, 궤환 로드는 N−1을 복호해 동기 로드. 9진: CR̄=overline(Q0·Q3)(0000~1000), 또는 PĒ=Q3̄·D=0000(1000→0000), 또는 뒤 9상태 0111~1111을 TC로 PĒ 제어. 12진: PĒ=overline(Q3·Q1·Q0), D=0', '연쇄: 74LVC161/74161 2개로 256진(N=16×16); 병렬 캐리: A칩 TC를 B칩 CET·CEP로, CP 공통; 직렬 캐리: A칩 TC를 인버터 거쳐 B칩 CP로', '시퀀스 발생기: 74LVC161의 Q0~Q2를 74LS151의 A·B·C에 연결, D0~D7=00010111이면 00010111 순환; 비동기 2–10진: Q0→CP1이면 8421 코드, Q3→CP0이면 5421 코드', '링 카운터 N=n(D 플립플롭 4개로 0001→0010→0100→1000); 존슨 카운터 N=2n(D 플립플롭 5개로 10상태, Q4̄를 D0로 궤환, 복호 Y1=Q1·Q0̄ …)'],
      ),
    },
    {
      num: '6.6',
      title: loc('简单的时序可编程逻辑器件（GAL）', 'Simple sequential PLD: GAL', '簡易順序プログラマブル論理デバイス（GAL）', '간단한 순서 프로그래머블 논리 소자(GAL)'),
      points: locList(
        ['GAL 采用电可擦除 E²CMOS 工艺，可多次编程；PAL 为一次性熔丝工艺且输出结构固定', 'GAL16V8：可编程与阵列 32×64 位、8 个输出逻辑宏单元 OLMC、8 个三态输出缓冲（引脚 12~19）、8 个输入缓冲（引脚 2~9）、输出使能缓冲', 'OLMC：或项 OR(n)→XOR(n)→D 触发器（1D、>C1）→输出选择器→三态控制→I/O；含乘积项选择器（2 选 1）、反馈选择器（4 选 1）、三态选择器（4 选 1）、输出选择器（2 选 1）共 4 个数据选择器，控制字 AC0、AC1(n)、AC1(m)、SEL、CLK、OE', 'CPLD 由多个类 GAL 逻辑块经可编程内部连线连接；FPGA 用 LUT 与分布式互连实现更复杂逻辑'],
        ['GAL uses erasable E²CMOS technology and is reprogrammable; PAL uses one-time fuses with fixed output structures', 'GAL16V8: programmable AND array 32×64, 8 output logic macrocells (OLMC), 8 three-state output buffers (pins 12–19), 8 input buffers (pins 2–9), output-enable buffer', 'OLMC: OR(n)→XOR(n)→D flip-flop (1D, >C1)→output mux→three-state control→I/O; four data muxes—product-term mux (2:1), feedback mux (4:1), three-state mux (4:1), output mux (2:1)—with control bits AC0, AC1(n), AC1(m), SEL, CLK, OE', 'CPLD links GAL-like logic blocks through programmable interconnect; FPGA uses LUTs and distributed routing for more complex logic'],
        ['GAL は電気消去可能な E²CMOS プロセスで繰り返しプログラミング可能。PAL は 1 回限りのヒューズ式で出力構造も固定', 'GAL16V8：プログラマブル AND アレイ 32×64 ビット、8 個の OLMC、8 個の 3 ステート出力バッファ（ピン 12~19）、8 個の入力バッファ（ピン 2~9）、出力イネーブルバッファ', 'OLMC：OR(n)→XOR(n)→D フリップフロップ（1D、>C1）→出力セレクタ→3 ステート制御→I/O。積項セレクタ（2 選 1）、帰還セレクタ（4 選 1）、3 ステートセレクタ（4 選 1）、出力セレクタ（2 選 1）の 4 個のデータセレクタを AC0、AC1(n)、AC1(m)、SEL、CLK、OE で制御', 'CPLD は GAL 相当の論理ブロックをプログラマブル内部配線で接続。FPGA は LUT と分散配線でより複雑な論理を実現'],
        ['GAL은 전기적으로 소거 가능한 E²CMOS 공정이라 여러 번 프로그래밍 가능; PAL은 1회용 퓨즈 공정에 출력 구조 고정', 'GAL16V8: 프로그래머블 AND 배열 32×64비트, OLMC 8개, 3상태 출력 버퍼 8개(핀 12~19), 입력 버퍼 8개(핀 2~9), 출력 인에이블 버퍼', 'OLMC: OR(n)→XOR(n)→D 플립플롭(1D, >C1)→출력 선택기→3상태 제어→I/O; 곱항 선택기(2:1), 궤환 선택기(4:1), 3상태 선택기(4:1), 출력 선택기(2:1)의 4개 데이터 선택기를 AC0, AC1(n), AC1(m), SEL, CLK, OE로 제어', 'CPLD는 GAL류 논리 블록을 프로그래머블 내부 배선으로 연결; FPGA는 LUT와 분산 배선으로 더 복잡한 논리를 구현'],
      ),
    },
    {
      num: '6.7',
      title: loc('用 Verilog HDL 描述时序逻辑电路', 'Describing sequential circuits in Verilog HDL', 'Verilog HDL による順序論理回路の記述', 'Verilog HDL 순서 논리 회로 기술'),
      points: locList(
        ['时序逻辑用 always @(posedge CP or negedge CR) 描述边沿触发，用 always @(*) 或敏感信号表描述组合次态/输出', '边沿触发时序逻辑使用非阻塞赋值 <=；组合逻辑使用阻塞赋值 =', '移位寄存器 shift74x194：用 case({S1,S0}) 选择保持、右移 {Q[2:0],Dsr}、左移 {Dsl,Q[3:1]}、并行置数 D', '计数器 counter74x161_beh：CE=CEP&CET，TC=CET&PE&(Q==4\'b1111)，异步清零、同步置数、使能计数', '状态机 Mealy_sequence_detector：S0=00、S1=01、S2=11，两个 always 分别写状态寄存器与次态/输出 Y'],
        ['Use always @(posedge CP or negedge CR) for edge-triggered logic and always @(*) or sensitivity lists for combinational next-state/output logic', 'Use nonblocking <= in edge-triggered blocks; blocking = in combinational blocks', 'Shift register shift74x194: case({S1,S0}) selects hold, right shift {Q[2:0],Dsr}, left shift {Dsl,Q[3:1]}, parallel load D', 'Counter counter74x161_beh: CE=CEP&CET, TC=CET&PE&(Q==4\'b1111); async clear, sync load, enabled counting', 'State machine Mealy_sequence_detector: S0=00, S1=01, S2=11; two always blocks for state register and next-state/output Y'],
        ['辺沿トリガは always @(posedge CP or negedge CR)、組合せ次状態／出力は always @(*) または感度リストで記述', '辺沿トリガの always では非ブロッキング代入 <=、組合せではブロッキング代入 = を使用', 'シフトレジスタ shift74x194：case({S1,S0}) で保持、右シフト {Q[2:0],Dsr}、左シフト {Dsl,Q[3:1]}、並列ロード D を選択', 'カウンタ counter74x161_beh：CE=CEP&CET、TC=CET&PE&(Q==4\'b1111)。非同期クリア、同期ロード、イネーブル付き計数', '状態機械 Mealy_sequence_detector：S0=00、S1=01、S2=11。2 つの always で状態レジスタと次状態／出力 Y を記述'],
        ['에지 트리거는 always @(posedge CP or negedge CR), 조합 next-state/출력은 always @(*) 또는 감도 목록으로 기술', '에지 트리거 always에서는 비블로킹 <=, 조합 논리에서는 블로킹 = 사용', '시프트 레지스터 shift74x194: case({S1,S0})로 유지, 오른쪽 시프트 {Q[2:0],Dsr}, 왼쪽 시프트 {Dsl,Q[3:1]}, 병렬 로드 D 선택', '카운터 counter74x161_beh: CE=CEP&CET, TC=CET&PE&(Q==4\'b1111); 비동기 클리어, 동기 로드, 인에이블 카운트', '상태기계 Mealy_sequence_detector: S0=00, S1=01, S2=11; 상태 레지스터와 next-state/출력 Y를 두 always 블록으로 기술'],
      ),
    },
  ],
  figures: [
    {
      id: 'd6-sync-analysis',
      title: loc('同步时序电路分析：可控二进制计数器', 'Synchronous analysis: controlled binary counter', '同期順序回路の解析：制御付きバイナリカウンタ', '동기 순서 회로 해석: 제어형 2진 카운터'),
      tag: 'circuit',
      points: locList(
        ['由两个 T 触发器组成同步时序电路，T0=A，T1=A·Q0，输出 Y=A·Q1·Q0', '状态方程：Q0(n+1)=A⊕Q0，Q1(n+1)=(A·Q0)⊕Q1；A=0 时保持，A=1 时加 1 计数', '状态 11 且 A=1 时输出 Y=1（进位），下一 CP 上升沿回到 00；Y 的下降沿可触发进位'],
        ['Two T flip-flops form a synchronous circuit: T0=A, T1=A·Q0, output Y=A·Q1·Q0', 'State equations: Q0(n+1)=A⊕Q0, Q1(n+1)=(A·Q0)⊕Q1; A=0 holds, A=1 counts up', 'At state 11 with A=1, Y=1 (carry); next rising CP returns to 00; the falling edge of Y can clock a carry'],
        ['2 個の T フリップフロップによる同期回路。T0=A、T1=A·Q0、出力 Y=A·Q1·Q0', '状態方程式：Q0(n+1)=A⊕Q0、Q1(n+1)=(A·Q0)⊕Q1。A=0 で保持、A=1 で加算計数', '状態 11 かつ A=1 で Y=1（桁上げ）、次の CP 立ち上がりで 00 に戻る。Y の立ち下がりで桁上げをトリガできる'],
        ['T 플립플롭 2개로 구성된 동기 회로. T0=A, T1=A·Q0, 출력 Y=A·Q1·Q0', '상태 방정식: Q0(n+1)=A⊕Q0, Q1(n+1)=(A·Q0)⊕Q1; A=0이면 유지, A=1이면 가산 카운트', '상태 11에서 A=1이면 Y=1(캐리), 다음 CP 상승 에지에서 00으로 복귀; Y의 하강 에지로 캐리를 트리거 가능'],
      ),
      formulas: [
        formula(String.raw`Y=AQ_1Q_0,\quad T_0=A,\quad T_1=AQ_0`, '输出与激励方程', 'Output and excitation', '出力・駆動方程式', '출력·여기 방정식'),
        formula(String.raw`Q_0^{n+1}=A\oplus Q_0^n,\quad Q_1^{n+1}=(AQ_0^n)\oplus Q_1^n`, '状态方程', 'State equations', '状態方程式', '상태 방정식'),
      ],
    },
    {
      id: 'd6-design',
      title: loc('设计示例：110 串行序列检测器（Mealy 型）', 'Design example: 110 serial sequence detector (Mealy)', '設計例：110 直列系列検出器（Mealy 型）', '설계 예: 110 직렬 시퀀스 검출기(Mealy)'),
      tag: 'block',
      points: locList(
        ['状态定义与编码：a=00（初始）、b=01（收到 1）、c=11（收到 11）；输出 Z 在 c 后输入 0 时为 1', '选用下降沿 JK 触发器：J1=Q0·X、K1=X；J0=X、K0=X', '状态方程：Q1(n+1)=Q0·X·Q1̄+X̄·Q1，Q0(n+1)=X⊕Q0', '自启动修正：无效态 10 在 X=1 时进入 01；输出改为 Y=Q1·Q0·X̄，避免 X=0 时误输出 1'],
        ['States and encoding: a=00 (start), b=01 (received 1), c=11 (received 11); output Z=1 when 0 arrives in c', 'Use falling-edge JK flip-flops: J1=Q0·X, K1=X; J0=X, K0=X', 'State equations: Q1(n+1)=Q0·X·Q1̄+X̄·Q1, Q0(n+1)=X⊕Q0', 'Self-starting fix: unused state 10 goes to 01 when X=1; change output to Y=Q1·Q0·X̄ to avoid a false 1 at X=0'],
        ['状態定義と符号化：a=00（初期）、b=01（1 を受信）、c=11（11 を受信）。c で 0 を受けると出力 Z=1', '立ち下がりエッジ JK フリップフロップを使用：J1=Q0·X、K1=X、J0=X、K0=X', '状態方程式：Q1(n+1)=Q0·X·Q1̄+X̄·Q1、Q0(n+1)=X⊕Q0', '自己開始の修正：無効状態 10 は X=1 で 01 へ。出力を Y=Q1·Q0·X̄ に変更し X=0 での誤出力を防止'],
        ['상태 정의·부호화: a=00(초기), b=01(1 수신), c=11(11 수신); c에서 0이 오면 출력 Z=1', '하강 에지 JK 플립플롭 사용: J1=Q0·X, K1=X; J0=X, K0=X', '상태 방정식: Q1(n+1)=Q0·X·Q1̄+X̄·Q1, Q0(n+1)=X⊕Q0', '자동 시작 수정: 무효 상태 10은 X=1일 때 01로 감; 출력을 Y=Q1·Q0·X̄로 바꿔 X=0에서 잘못된 1 출력 방지'],
      ),
      formulas: [
        formula(String.raw`J_1=Q_0X,\ K_1=X;\qquad J_0=X,\ K_0=X`, 'JK 激励方程', 'JK excitation equations', 'JK 駆動方程式', 'JK 여기 방정식'),
        formula(String.raw`Y=Q_1Q_0\overline{X}\quad(\text{原始 }Y=Q_1\overline{X})`, '修正后的输出方程', 'Corrected output equation', '修正後の出力方程式', '수정된 출력 방정식'),
      ],
    },
    {
      id: 'd6-74hc194',
      title: loc('74HC194 双向移位寄存器', '74HC194 bidirectional shift register', '74HC194 双方向シフトレジスタ', '74HC194 양방향 시프트 레지스터'),
      tag: 'block',
      points: locList(
        ['四位双向移位寄存器，模式由 S1、S0 控制；CR 低有效异步清零', 'S1S0=00 保持；01 右移（DSR→Q0→…→Q3）；10 左移（DSL→Q3→…→Q0）；11 同步并行置数 D0~D3', '右移：Q0+=DSR，Q1+=Q0，Q2+=Q1，Q3+=Q2；左移：Q0+=Q1，Q1+=Q2，Q2+=Q3，Q3+=DSL', '应用：与 DSR=Q3（左移模式）等构成环形计数器/时序脉冲产生器；n 位环形计数器有 n 个有效状态'],
        ['4-bit bidirectional shift register controlled by S1, S0; active-low CR clears asynchronously', 'S1S0=00 hold; 01 shift right (DSR→Q0→…→Q3); 10 shift left (DSL→Q3→…→Q0); 11 synchronous parallel load D0–D3', 'Right: Q0+=DSR, Q1+=Q0, Q2+=Q1, Q3+=Q2; Left: Q0+=Q1, Q1+=Q2, Q2+=Q3, Q3+=DSL', 'Applications: ring counter / timing pulse generator (e.g. shift left with DSR=Q3); n-bit ring counter has n valid states'],
        ['4 ビット双方向シフトレジスタ。S1・S0 でモード制御、CR 低有効で非同期クリア', 'S1S0=00 保持、01 右シフト（DSR→Q0→…→Q3）、10 左シフト（DSL→Q3→…→Q0）、11 同期並列ロード D0~D3', '右シフト：Q0+=DSR、Q1+=Q0、Q2+=Q1、Q3+=Q2。左シフト：Q0+=Q1、Q1+=Q2、Q2+=Q3、Q3+=DSL', '応用：DSR=Q3 の左シフトでリングカウンタ／タイミングパルス発生器。n ビットリングカウンタの有効状態は n 個'],
        ['S1, S0로 모드를 제어하는 4비트 양방향 시프트 레지스터; CR 저활성 비동기 클리어', 'S1S0=00 유지, 01 오른쪽 시프트(DSR→Q0→…→Q3), 10 왼쪽 시프트(DSL→Q3→…→Q0), 11 동기 병렬 로드 D0~D3', '오른쪽: Q0+=DSR, Q1+=Q0, Q2+=Q1, Q3+=Q2; 왼쪽: Q0+=Q1, Q1+=Q2, Q2+=Q3, Q3+=DSL', '응용: DSR=Q3인 왼쪽 시프트로 링 카운터/타이밍 펄스 발생기 구성; n비트 링 카운터는 유효 상태 n개'],
      ),
      formulas: [
        formula(String.raw`S_1S_0:\ 00\text{ 保持},\ 01\text{ 右移},\ 10\text{ 左移},\ 11\text{ 置数}`, '74HC194 工作模式', '74HC194 modes', '74HC194 動作モード', '74HC194 동작 모드'),
        formula(String.raw`\text{右移}: Q_0^+=D_{SR},\ Q_i^+=Q_{i-1}\ (i=1,2,3)`, '右移次态', 'Right-shift next state', '右シフト次状態', '오른쪽 시프트 다음 상태'),
      ],
    },
    {
      id: 'd6-74lvc161',
      title: loc('74LVC161 同步二进制计数器与模 9 构成', '74LVC161 synchronous binary counter and mod-9 design', '74LVC161 同期バイナリカウンタと 9 進構成', '74LVC161 동기 2진 카운터와 모듈 9 구성'),
      tag: 'block',
      points: locList(
        ['四位同步二进制加计数器 74LVC161：CR 低有效异步清零，PE 低有效同步置数，CEP、CET 同时为 1 时计数；TC=CET·Q3·Q2·Q1·Q0', '反馈清零法构成九进制：计 0000~1000，译码 1001 得 CR=Q3·Q0（低有效立即清零，跳过 16−9=7 个状态）', '反馈置数法：计 0000~1000 时由 Q3 反相得 PE=Q3̄，D3~D0 接 PE 节点，1000→0000；或取后九态 0111~1111，TC=1 驱动 PE，D3~D0=0111', '两片 74LVC161/74161 构成 256 进制：并行进位将 A 片 TC 接 B 片 CET、CEP（共用 CP）；串行进位将 A 片 TC 经反相器接 B 片 CP', '模 12 例：PE=overline(Q3·Q1·Q0)，D3~D0=0，有效状态 0000~1011（M=12），无效态 1100~1111 可自启动'],
        ['4-bit synchronous binary up-counter 74LVC161: active-low async CR, active-low sync PE, counts when CEP and CET are both 1; TC=CET·Q3·Q2·Q1·Q0', 'Mod-9 by feedback clear: count 0000–1000, decode 1001 so CR=Q3·Q0 clears immediately (skips 16−9=7 states)', 'Mod-9 by feedback load: count 0000–1000 with PE=Q3̄ from an inverter and D3–D0 tied to the PE node, so 1000→0000; or use states 0111–1111 with TC=1 driving PE and D3–D0=0111', 'Two 74LVC161/74161 chips make modulo-256: parallel carry routes TC of chip A to CET and CEP of chip B (common CP); serial carry routes TC of A through an inverter to CP of B', 'Mod-12 example: PE=overline(Q3·Q1·Q0), D3–D0=0, valid states 0000–1011 (M=12); unused 1100–1111 are self-starting'],
        ['4 ビット同期バイナリ加算カウンタ 74LVC161：CR 低有効非同期クリア、PE 低有効同期ロード、CEP・CET が共に 1 で計数。TC=CET·Q3·Q2·Q1·Q0', '帰還クリア法で 9 進：0000~1000 を計数し、1001 を復号して CR=Q3·Q0 で直ちに非同期クリア（16−9=7 状態を飛ばす）', '帰還ロード法：0000~1000 を計数し Q3 の反転で PE=Q3̄、D3~D0 を PE 節点へ接続して 1000→0000。または後半 9 状態 0111~1111 を用い TC=1 で PE を駆動、D3~D0=0111', '74LVC161/74161 2 個で 256 進：並列桁上げは A 片 TC を B 片 CET・CEP へ（CP 共用）、直列桁上げは A 片 TC を反転器経由で B 片 CP へ', '12 進例：PE=overline(Q3·Q1·Q0)、D3~D0=0、有効状態 0000~1011（M=12）、無効状態 1100~1111 は自己開始可能'],
        ['4비트 동기 2진 가산 카운터 74LVC161: CR 저활성 비동기 클리어, PE 저활성 동기 로드, CEP·CET가 모두 1이면 카운트; TC=CET·Q3·Q2·Q1·Q0', '궤환 클리어로 9진 구성: 0000~1000 카운트, 1001을 복호하여 CR=Q3·Q0로 즉시 비동기 클리어(16−9=7개 상태 건너뜀)', '궤환 로드법: 0000~1000 카운트 시 Q3 반전으로 PE=Q3̄, D3~D0를 PE 노드에 연결하여 1000→0000; 또는 뒤 9상태 0111~1111에서 TC=1로 PE 구동, D3~D0=0111', '74LVC161/74161 2개로 256진: 병렬 캐리는 A칩 TC를 B칩 CET·CEP로(CP 공통), 직렬 캐리는 A칩 TC를 인버터 거쳐 B칩 CP로', '12진 예: PE=overline(Q3·Q1·Q0), D3~D0=0, 유효 상태 0000~1011(M=12), 무효 상태 1100~1111은 자동 시작 가능'],
      ),
      formulas: [
        formula(String.raw`TC=CET\cdot Q_3Q_2Q_1Q_0`, '74LVC161 / 74161 进位输出', '74LVC161 / 74161 terminal count', '74LVC161 / 74161 桁上げ出力', '74LVC161 / 74161 캐리 출력'),
        formula(String.raw`CR'=\overline{Q_0Q_3}\ \text{(模 9 清零)},\qquad PE'=\overline{Q_3}\ (\text{模 9 置数, }D=0000)`, '模 9 反馈清零与反馈置数', 'Mod-9 feedback clear and load', '9 進の帰還クリアとロード', '9진 궤환 클리어와 로드'),
      ],
    },
    {
      id: 'd6-cascade-async',
      title: loc('异步二进制计数器与 74LVC161 级联', 'Asynchronous binary counter and 74LVC161 cascade', '非同期バイナリカウンタと 74LVC161 縦続', '비동기 2진 카운터와 74LVC161 연쇄'),
      tag: 'waveform',
      points: locList(
        ['四位异步二进制加法计数器：各级为 T′ 触发器，后级时钟取前级 Q 输出（下降沿触发翻转）', '分频关系：fQ0=fCP/2，fQ1=fCP/4，fQ2=fCP/8，fQ3=fCP/16', '每级触发器有传输延迟 tpd，状态逐级翻转；最小计数周期 Tmin=n·tpd（n 为位数）', '两片 74LVC161/74161 构成 256 进制：N=16×16=256；并行进位同步（共用 CP），串行进位经反相器异步触发', '构成模 N 计数器所需触发器数满足 2^(n−1)<N≤2^n；异步 2-十进制 Q0→CP1 得 8421 码、Q3→CP0 得 5421 码'],
        ['4-bit async binary up-counter: each stage is a T′ flip-flop clocked by the previous Q (toggle on falling edge)', 'Division: fQ0=fCP/2, fQ1=fCP/4, fQ2=fCP/8, fQ3=fCP/16', 'Each stage adds tpd and ripples; minimum counting period Tmin=n·tpd (n bits)', 'Two 74LVC161/74161 chips make modulo-256: N=16×16=256; parallel carry is synchronous (common CP), serial carry is asynchronous through an inverter', 'A mod-N counter needs 2^(n−1)<N≤2^n flip-flops; async two-decade: Q0→CP1 gives 8421 code, Q3→CP0 gives 5421 code'],
        ['4 ビット非同期バイナリ加算カウンタ：各段は T′ フリップフロップ、後段クロックは前段 Q（立ち下がりで反転）', '分周比：fQ0=fCP/2、fQ1=fCP/4、fQ2=fCP/8、fQ3=fCP/16', '各段に伝搬遅延 tpd があり順次反転。最小計数周期 Tmin=n·tpd（n ビット）', '74LVC161/74161 2 チップで 256 進：N=16×16=256。並列桁上げは同期（共通 CP）、直列桁上げは反転器経由で非同期', 'N 進カウンタに必要なフリップフロップ数は 2^(n−1)<N≤2^n。非同期 2-10 進：Q0→CP1 で 8421 コード、Q3→CP0 で 5421 コード'],
        ['4비트 비동기 2진 가산 카운터: 각 단은 T′ 플립플롭, 후단 클록은 전단 Q(하강 에지에서 반전)', '분주비: fQ0=fCP/2, fQ1=fCP/4, fQ2=fCP/8, fQ3=fCP/16', '각 단에 전파 지연 tpd가 있어 순차 반전; 최소 계수 주기 Tmin=n·tpd(n비트)', '74LVC161/74161 2칩으로 256진: N=16×16=256; 병렬 캐리는 동기(공통 CP), 직렬 캐리는 인버터 거쳐 비동기', 'N진 카운터에 필요한 플립플롭 수는 2^(n−1)<N≤2^n; 비동기 2–10진: Q0→CP1이면 8421 코드, Q3→CP0이면 5421 코드'],
      ),
      formulas: [
        formula(String.raw`T_{\min}=n\,t_{pd},\qquad f_{Q_i}=\frac{f_{CP}}{2^{i+1}}\ (i=0,1,2,3)`, '异步计数最小周期与分频', 'Minimum period and division', '最小周期と分周', '최소 주기와 분주'),
        formula(String.raw`2^{n-1}<N\le 2^n`, '模 N 计数器所需触发器数', 'Flip-flops needed for mod N', 'N 進カウンタに必要なフリップフロップ数', 'N진 카운터에 필요한 플립플롭 수'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`Q^{n+1}=T\oplus Q^n`, 'T 触发器特性方程', 'T flip-flop characteristic', 'T フリップフロップ特性方程式', 'T 플립플롭 특성 방정식'),
    formula(String.raw`Q^{n+1}=J\overline{Q^n}+\overline{K}Q^n`, 'JK 触发器特性方程', 'JK flip-flop characteristic', 'JK フリップフロップ特性方程式', 'JK 플립플롭 특성 방정식'),
    formula(String.raw`Q^{n+1}=D`, 'D 触发器特性方程', 'D flip-flop characteristic', 'D フリップフロップ特性方程式', 'D 플립플롭 특성 방정식'),
    formula(String.raw`Y=AQ_1Q_0,\quad Q_0^{n+1}=A\oplus Q_0^n,\quad Q_1^{n+1}=(AQ_0^n)\oplus Q_1^n`, '可控二进制计数器（分析例）', 'Controlled binary counter (analysis example)', '制御付きバイナリカウンタ（解析例）', '제어형 2진 카운터(해석 예)'),
    formula(String.raw`D_3=Q_3\overline{Q_0}+Q_2Q_1Q_0,\quad D_2=\overline{Q_2}Q_1+Q_2\overline{Q_1}+Q_2\overline{Q_0},\quad D_0=\overline{Q_0}`, '8421 BCD 计数器 D 激励方程（部分）', '8421 BCD counter D excitation (partial)', '8421 BCD カウンタの D 駆動方程式（一部）', '8421 BCD 카운터 D 여기 방정식(일부)'),
    formula(String.raw`TC=CET\cdot Q_3Q_2Q_1Q_0`, '74LVC161 / 74161 进位输出', '74LVC161 / 74161 terminal count', '74LVC161 / 74161 桁上げ出力', '74LVC161 / 74161 캐리 출력'),
    formula(String.raw`CR'=\overline{Q_0Q_3}\ (\text{模 9 清零}),\quad PE'=\overline{Q_3}\ (\text{模 9 置数}),\quad PE'=\overline{Q_3Q_1Q_0}\ (\text{模 12})`, '74LVC161 构成模 9 与模 12 的反馈译码', 'Mod-9 and mod-12 feedback decoding for 74LVC161', '74LVC161 による 9 進・12 進の帰還復号', '74LVC161 9진·12진 궤환 디코딩'),
    formula(String.raw`T_{\min}=n\,t_{pd},\quad N_{\text{ring}}=n,\quad N_{\text{Johnson}}=2n\ (5\text{ FFs}:10)`, '异步计数最小周期；环形与扭环形状态数（5 个 D 触发器为 10 态）', 'Async minimum period; ring and Johnson state counts (5 D FFs give 10 states)', '非同期最小周期；リング・ジョンソン状態数（D フリップフロップ 5 個で 10 状態）', '비동기 최소 주기; 링·존슨 상태 수(D 플립플롭 5개로 10상태)'),
  ],
  examples: [
    {
      title: loc('分析 T 触发器可控二进制计数器', 'Analyze the T flip-flop controlled binary counter', 'T フリップフロップ制御バイナリカウンタの解析', 'T 플립플롭 제어형 2진 카운터 해석'),
      problem: loc(
        '同步时序电路由两个 T 触发器组成，T0=A，T1=A·Q0，输出 Y=A·Q1·Q0。写状态方程、列状态表并说明功能。',
        'A synchronous circuit uses two T flip-flops with T0=A, T1=A·Q0 and output Y=A·Q1·Q0. Write the state equations, list the state table, and state its function.',
        '2 個の T フリップフロップを用い、T0=A、T1=A·Q0、出力 Y=A·Q1·Q0 の同期回路。状態方程式を求め、状態表を示し機能を説明せよ。',
        'T 플립플롭 2개를 사용하며 T0=A, T1=A·Q0, 출력 Y=A·Q1·Q0인 동기 회로. 상태 방정식을 구하고 상태표를 작성해 기능을 설명하라.',
      ),
      steps: [
        {
          text: loc('代入 T 触发器特性方程 Q(n+1)=T⊕Q，得到状态方程。', 'Substitute into Q(n+1)=T⊕Q to obtain the state equations.', 'T フリップフロップの特性式 Q(n+1)=T⊕Q に代入する。', 'T 플립플롭 특성식 Q(n+1)=T⊕Q에 대입한다.'),
          tex: String.raw`Q_0^{n+1}=A\oplus Q_0^n,\qquad Q_1^{n+1}=(AQ_0^n)\oplus Q_1^n`,
        },
        {
          text: loc('逐一代入现态和 A：A=0 时次态等于现态；A=1 时 00→01→10→11→00，在 11 且 A=1 时 Y=1。', 'Substitute state and A: A=0 holds; A=1 cycles 00→01→10→11→00, with Y=1 at 11 when A=1.', '現状態と A を代入：A=0 は保持、A=1 は 00→01→10→11→00 と進み、11 かつ A=1 で Y=1。', '현재 상태와 A를 대입: A=0이면 유지, A=1이면 00→01→10→11→00, 11에서 A=1이면 Y=1.'),
          tex: String.raw`00\to01\to10\to11\to00\quad(A=1),\qquad Y=1\ \text{仅当}\ Q_1Q_0=11,\ A=1`,
        },
      ],
      answerTex: String.raw`\text{由 }A\text{ 控制的可控二进制（模 4）加计数器，}Y\text{ 为进位输出}`,
    },
    {
      title: loc('用 D 触发器设计 8421 BCD 同步十进制加计数器', 'Design a 8421 BCD synchronous decade counter with D flip-flops', 'D フリップフロップで 8421 BCD 同期 10 進加算カウンタを設計', 'D 플립플롭으로 8421 BCD 동기 십진 가산 카운터 설계'),
      problem: loc(
        '用 D 触发器设计 8421 BCD 码同步十进制加计数器，写出激励方程并说明自启动检查。',
        'Design a 8421 BCD synchronous decade up-counter using D flip-flops; derive the excitation equations and explain the self-starting check.',
        'D フリップフロップで 8421 BCD 同期 10 進加算カウンタを設計し、駆動方程式を求め自己開始の確認を説明せよ。',
        'D 플립플롭으로 8421 BCD 동기 십진 가산 카운터를 설계하고 여기 방정식을 구해 자동 시작 확인을 설명하라.',
      ),
      steps: [
        {
          text: loc('列状态表：0000→0001→…→1001→0000，1010~1111 为无关项。', 'State table: 0000→0001→…→1001→0000; 1010–1111 are don\'t-cares.', '状態表：0000→0001→…→1001→0000、1010~1111 は無関係項。', '상태표: 0000→0001→…→1001→0000, 1010~1111은 무관항.'),
          tex: String.raw`D_0=\overline{Q_0},\quad D_1=Q_1\overline{Q_0}+\overline{Q_3}\,\overline{Q_1}Q_0`,
        },
        {
          text: loc('由卡诺图化简得其余激励方程（D 触发器 D=Q(n+1)）。', 'Karnaugh maps give the remaining equations (for D flip-flops D=Q(n+1)).', 'カルノー図より残りの式を求める（D フリップフロップでは D=Q(n+1)）。', '카르노도로 나머지 식을 구한다(D 플립플롭은 D=Q(n+1)).'),
          tex: String.raw`D_3=Q_3\overline{Q_0}+Q_2Q_1Q_0,\qquad D_2=\overline{Q_2}Q_1+Q_2\overline{Q_1}+Q_2\overline{Q_0}`,
        },
        {
          text: loc('画逻辑图，并将 1010~1111 代入状态方程检查能否进入有效循环（自启动）。', 'Draw the logic diagram and substitute 1010–1111 into the state equations to check whether they enter the valid loop.', '論理図を描き、1010~1111 を状態方程式に代入して有効ループに入るか（自己開始）を確認する。', '논리도를 그리고 1010~1111을 상태 방정식에 대입하여 유효 루프 진입(자동 시작)을 확인한다.'),
          tex: String.raw`Q_3^{n+1},Q_2^{n+1},Q_1^{n+1},Q_0^{n+1}\ \text{代入无效态检查}`,
        },
      ],
      answerTex: String.raw`D_3=Q_3\overline{Q_0}+Q_2Q_1Q_0,\ D_2=\overline{Q_2}Q_1+Q_2\overline{Q_1}+Q_2\overline{Q_0},\ D_1=Q_1\overline{Q_0}+\overline{Q_3}\,\overline{Q_1}Q_0,\ D_0=\overline{Q_0}`,
    },
    {
      title: loc('用 74LVC161 构成九进制计数器', 'Build a mod-9 counter with 74LVC161', '74LVC161 で 9 進カウンタを構成', '74LVC161로 9진 카운터 구성'),
      problem: loc(
        '用一片 74LVC161 构成九进制加计数器，分别用反馈清零法和反馈置数法说明连接。',
        'Use one 74LVC161 to build a mod-9 up-counter. Explain the connections for feedback clear and feedback load.',
        '1 個の 74LVC161 で 9 進加算カウンタを構成する。帰還クリア法と帰還ロード法の接続を説明せよ。',
        '74LVC161 1개로 9진 가산 카운터를 구성하라. 궤환 클리어법과 궤환 로드법의 연결을 설명하라.',
      ),
      steps: [
        {
          text: loc('反馈清零法：计数 0000~1000，检测到 1001 时译码产生低有效 CR 立即清零（跳过 7 个状态）。', 'Feedback clear: count 0000–1000; decode 1001 to assert active-low CR and clear immediately (skips 7 states).', '帰還クリア法：0000~1000 を計数し、1001 を検出して低有効 CR で直ちにクリア（7 状態を飛ばす）。', '궤환 클리어법: 0000~1000 카운트, 1001 검출 시 저활성 CR로 즉시 클리어(7개 상태 건너뜀).'),
          tex: String.raw`CR'=\overline{Q_3Q_0}\quad(1001\Rightarrow CR'=0)`,
        },
        {
          text: loc('反馈置数法（0000~1000）：Q3 经反相器接 PE，D3~D0 接 PE 节点；计到 1000 时 PE=0，下一 CP 同步置入 0000。', 'Feedback load (0000–1000): invert Q3 to drive PE and tie D3–D0 to the PE node; at 1000 PE=0, so the next CP loads 0000 synchronously.', '帰還ロード法（0000~1000）：Q3 を反転して PE へ、D3~D0 を PE 節点へ接続。1000 で PE=0 となり次の CP で 0000 を同期ロード。', '궤환 로드법(0000~1000): Q3를 반전해 PE로, D3~D0를 PE 노드에 연결; 1000에서 PE=0이 되어 다음 CP에 0000 동기 로드.'),
          tex: String.raw`PE'=\overline{Q_3},\qquad D_3D_2D_1D_0=\text{PE}'=0000\ (\text{在 }1000\text{ 时})`,
        },
        {
          text: loc('也可取后九态 0111~1111 构成九进制：计到 1111 时 TC=1，令 PE=TC，D3~D0=0111，下一 CP 同步置入 0111。', 'Alternatively use the last nine states 0111–1111: at 1111 TC=1 drives PE with D3–D0=0111, and the next CP loads 0111 synchronously.', '後半 9 状態 0111~1111 を使う方法もある：1111 で TC=1 を PE へ、D3~D0=0111 とし次の CP で 0111 を同期ロード。', '뒤 9상태 0111~1111을 쓰는 방법도 있다: 1111에서 TC=1을 PE로, D3~D0=0111, 다음 CP에 0111 동기 로드.'),
          tex: String.raw`PE'=\overline{TC}=\overline{Q_3Q_2Q_1Q_0},\qquad D_3D_2D_1D_0=0111`,
        },
      ],
      answerTex: String.raw`\text{清零：}CR'=\overline{Q_3Q_0};\quad \text{置数：}PE'=\overline{Q_3},\ D=0000\ \text{或}\ PE'=\overline{TC},\ D=0111`,
    },
    {
      title: loc('用 74LVC161 构成十二进制计数器', 'Build a mod-12 counter with 74LVC161', '74LVC161 で 12 進カウンタを構成', '74LVC161로 12진 카운터 구성'),
      problem: loc(
        '分析反馈置数法构成的十二进制计数器：PE 接 NAND(Q3,Q1,Q0) 输出，D3~D0 接 0，CR=1，CEP=CET=1。求有效状态与模。',
        'Analyze a mod-12 counter using feedback load: PE is driven by NAND(Q3,Q1,Q0), D3–D0 are tied to 0, CR=1, CEP=CET=1. Find the valid states and modulus.',
        '帰還ロード法による 12 進カウンタを解析する。PE に NAND(Q3,Q1,Q0) 出力、D3~D0 を 0、CR=1、CEP=CET=1 とする。有効状態と法を求めよ。',
        '궤환 로드법 12진 카운터를 해석하라. PE에 NAND(Q3,Q1,Q0) 출력, D3~D0는 0, CR=1, CEP=CET=1. 유효 상태와 모듈러스를 구하라.',
      ),
      steps: [
        {
          text: loc('PE 低有效译码：Q3·Q1·Q0 同时为 1 时 PE=0，同步置数 0000。二进制计数中首个满足的状态是 Q3Q2Q1Q0=1011。', 'Active-low PE decode: PE=0 when Q3·Q1·Q0=1, loading 0000 synchronously. The first binary state that satisfies this is 1011.', 'PE 低有効復号：Q3·Q1·Q0 が同時に 1 のとき PE=0 で 0000 を同期ロード。最初に満たす状態は 1011。', 'PE 저활성 복호: Q3·Q1·Q0=1일 때 PE=0으로 0000 동기 로드; 처음 만족하는 상태는 1011.'),
          tex: String.raw`PE'=\overline{Q_3Q_1Q_0}=0\ \text{at }1011\ \Rightarrow\ 1011\to0000`,
        },
        {
          text: loc('有效循环 0000→0001→…→1011→0000，共 12 个状态；无效态 1100~1111 经计数可进入有效循环（自启动）。', 'Valid loop 0000→0001→…→1011→0000 has 12 states; unused states 1100–1111 eventually enter the loop (self-starting).', '有効ループ 0000→0001→…→1011→0000 の 12 状態。無効状態 1100~1111 は計数により有効ループへ入る（自己開始）。', '유효 루프 0000→0001→…→1011→0000, 총 12상태; 무효 상태 1100~1111은 카운트되어 유효 루프로 진입(자동 시작).'),
          tex: String.raw`N=12,\qquad M=12`,
        },
      ],
      answerTex: String.raw`\text{有效状态 }0000\sim1011,\quad M=12,\quad PE'=\overline{Q_3Q_1Q_0}`,
    },
    {
      title: loc('74LVC161 与 74LS151 构成序列信号发生器', 'Sequence generator with 74LVC161 and 74LS151', '74LVC161 と 74LS151 による系列信号発生器', '74LVC161·74LS151 시퀀스 발생기'),
      problem: loc(
        '74LVC161 的 Q0、Q1、Q2 接 74LS151 的 A、B、C，EN=0；要求 Y 端循环输出 00010111。求 D0~D7 接法；若要输出 10110010 又该如何接？',
        'Q0, Q1, Q2 of a 74LVC161 drive A, B, C of a 74LS151 with EN=0. Find D0–D7 to output the repeating sequence 00010111 at Y. How should they be tied for 10110010?',
        '74LVC161 の Q0・Q1・Q2 を 74LS151 の A・B・C に接続し EN=0 とする。Y に 00010111 を循環出力する D0~D7 を求めよ。10110010 の場合はどうか。',
        '74LVC161의 Q0, Q1, Q2를 74LS151의 A, B, C에 연결하고 EN=0. Y에서 00010111을 순환 출력하려면 D0~D7을 어떻게 연결하는가? 10110010이면?',
      ),
      steps: [
        {
          text: loc('计数器从 000 到 111 循环，74LS151 按地址 ABC=Q2Q1Q0 依次选通 D0~D7。', 'The counter cycles 000–111 and the 74LS151 selects D0–D7 in order by address ABC=Q2Q1Q0.', 'カウンタは 000~111 を循環し、74LS151 がアドレス ABC=Q2Q1Q0 で D0~D7 を順に選択する。', '카운터는 000~111 순환, 74LS151은 주소 ABC=Q2Q1Q0로 D0~D7을 차례로 선택.'),
          tex: String.raw`Y=\text{74LS151}(D_0\ldots D_7;\ A=Q_0,\ B=Q_1,\ C=Q_2)`,
        },
        {
          text: loc('一个周期 00010111 依次对应 D0=0、D1=0、D2=0、D3=1、D4=0、D5=1、D6=1、D7=1。', 'The period 00010111 maps to D0=0, D1=0, D2=0, D3=1, D4=0, D5=1, D6=1, D7=1.', '1 周期 00010111 は D0=0、D1=0、D2=0、D3=1、D4=0、D5=1、D6=1、D7=1 に対応。', '1주기 00010111은 D0=0, D1=0, D2=0, D3=1, D4=0, D5=1, D6=1, D7=1에 대응.'),
          tex: String.raw`(D_0,\ldots,D_7)=(1,0,1,1,0,0,1,0)\ \text{for }10110010`,
        },
      ],
      answerTex: String.raw`00010111:\ (D_0,\ldots,D_7)=(0,0,0,1,0,1,1,1);\qquad 10110010:\ (1,0,1,1,0,0,1,0)`,
    },
  ],
  code: [
    {
      title: loc('4 位双向移位寄存器（功能同 74HC194）', '4-bit bidirectional shift register (74x194 behavior)', '4 ビット双方向シフトレジスタ（74x194 相当）', '4비트 양방향 시프트 레지스터(74x194 동작)'),
      note: loc(
        '异步清零 CR 低有效；S1S0 选择保持、右移、左移、并行置数；时序逻辑使用非阻塞赋值。',
        'Active-low async clear CR; S1S0 selects hold, shift right, shift left, parallel load; nonblocking assignments in sequential logic.',
        'CR は低有効の非同期クリア。S1S0 で保持・右シフト・左シフト・並列ロードを選択。順序論理では非ブロッキング代入を使用。',
        'CR은 저활성 비동기 클리어; S1S0로 유지·오른쪽 시프트·왼쪽 시프트·병렬 로드 선택; 순서 논리에는 비블로킹 대입 사용.',
      ),
      code: `module shift74x194 (S1, S0, D, Dsl, Dsr, Q, CP, CR);
  input S1, S0;
  input Dsl, Dsr;
  input CP, CR;
  input [3:0] D;
  output [3:0] Q;
  reg [3:0] Q;

  always @(posedge CP or negedge CR)
    if (~CR) Q <= 4'b0000;
    else
      case ({S1, S0})
        2'b00: Q <= Q;              // hold
        2'b01: Q <= {Q[2:0], Dsr};  // shift right
        2'b10: Q <= {Dsl, Q[3:1]};  // shift left
        2'b11: Q <= D;              // parallel load
      endcase
endmodule`,
    },
    {
      title: loc('带使能、异步清零、同步置数的 74x161 计数器', '74x161 counter with enable, async clear, sync load', 'イネーブル・非同期クリア・同期ロード付き 74x161 カウンタ', '인에이블·비동기 클리어·동기 로드 기능의 74x161 카운터'),
      note: loc(
        'CE=CEP·CET；TC=CET·PE·(Q==4\'b1111)；CR 低有效异步清零，PE 低有效同步置数。',
        'CE=CEP·CET; TC=CET·PE·(Q==4\'b1111); CR active-low async clear, PE active-low sync load.',
        'CE=CEP·CET、TC=CET·PE·(Q==4\'b1111)。CR 低有効非同期クリア、PE 低有効同期ロード。',
        'CE=CEP·CET, TC=CET·PE·(Q==4\'b1111); CR 저활성 비동기 클리어, PE 저활성 동기 로드.',
      ),
      code: `module counter74x161_beh (
  input CEP, CET, PE, CP, CR,
  input [3:0] D,
  output TC,
  output reg [3:0] Q
);
  wire CE;
  assign CE = CEP & CET;
  assign TC = CET & PE & (Q == 4'b1111);

  always @(posedge CP, negedge CR)
    if (~CR) Q <= 4'b0000;       // async clear
    else if (~PE) Q <= D;        // sync parallel load
    else if (CE) Q <= Q + 1'b1;  // count up
    else Q <= Q;                 // hold
endmodule`,
    },
    {
      title: loc('Mealy 型 110 序列检测器状态机', 'Mealy 110 sequence detector state machine', 'Mealy 型 110 系列検出器ステートマシン', 'Mealy형 110 시퀀스 검출기 상태 기계'),
      note: loc(
        '状态编码 S0=00、S1=01、S2=11；CR 异步清零到 S0；第二个 always 求次态与输出 Y。',
        'State codes S0=00, S1=01, S2=11; CR asynchronously resets to S0; the second always computes next state and output Y.',
        '状態符号 S0=00、S1=01、S2=11。CR で S0 に非同期リセット。2 つ目の always で次状態と出力 Y を計算。',
        '상태 코드 S0=00, S1=01, S2=11; CR로 S0에 비동기 리셋; 두 번째 always에서 다음 상태와 출력 Y 계산.',
      ),
      code: `module Mealy_sequence_detector (A, CP, CR, Y);
  input A, CP, CR;
  output Y;
  reg Y;
  reg [1:0] current_state, next_state;

  parameter S0 = 2'b00, S1 = 2'b01, S2 = 2'b11;

  always @(negedge CP or negedge CR)
    if (~CR) current_state <= S0;
    else     current_state <= next_state;

  always @(current_state or A)
    case (current_state)
      S0: begin Y <= 0; next_state = (A == 1) ? S1 : S0; end
      S1: begin Y <= 0; next_state = (A == 1) ? S2 : S0; end
      S2: if (A == 1)
            begin Y <= 0; next_state = S2; end
          else
            begin Y = 1; next_state = S0; end
      default: begin Y <= 0; next_state = S0; end
    endcase
endmodule`,
    },
  ],
};

export default lecture;
