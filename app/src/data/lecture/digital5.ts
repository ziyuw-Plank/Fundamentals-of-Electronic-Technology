import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-5',
  focus: loc(
    '从双稳态电路与 SR 锁存器出发，掌握电平触发的门控 SR、传输门 D 锁存器与边沿触发的主从/维持阻塞触发器，熟练运用 D、JK、T、SR 触发器的特性表、特性方程和功能转换。',
    'Start from bistable circuits and the SR latch, then master level-sensitive gated SR and transmission-gate D latches plus edge-triggered master-slave and hold-blocking flip-flops, using characteristic tables, equations, and conversions of D, JK, T, and SR flip-flops.',
    '双安定回路と SR ラッチから出発し、レベル敏感なゲート制御 SR・トランスミッションゲート D ラッチと、エッジトリガの主從・維持阻止フリップフロップを学び、D・JK・T・SR の特性表・特性式・機能変換を使いこなします。',
    '쌍안정 회로와 SR 래치에서 출발하여 레벨 감지 게이트 SR·전송 게이트 D 래치, 그리고 에지 트리거 주종/유지 차단 플립플롭을 익히고 D·JK·T·SR 플립플롭의 특성표·특성식·기능 변환을 활용합니다.',
  ),
  outline: [
    {
      num: '5.1–5.2',
      title: loc('双稳态电路与 SR 锁存器', 'Bistable circuit and SR latch', '双安定回路と SR ラッチ', '쌍안정 회로와 SR 래치'),
      points: locList(
        ['时序电路由组合逻辑和存储电路构成，存在反馈；锁存器/触发器都能存储 1 位二进制码，Q 与 Q′ 互补', '双稳态：两个反相器交叉耦合；两个稳态 Q=0、Q=1 和一个介稳态；用脉冲电平敏感的为锁存器，边沿敏感的为触发器', '基本 SR 锁存器（NOR，高有效）：R=0,S=0 保持；R=0,S=1 置 1；R=1,S=0 置 0；R=S=1 时 Q=Q′=0 后不定，约束 SR=0', '基本 SR 锁存器（NAND，低有效 S′、R′）：S′=R′=1 保持；S′=0,R′=1 置 1；S′=1,R′=0 置 0；S′=R′=0 时 Q=Q′=1，约束 S′+R′=1；可用于机械开关消抖', '门控 SR 锁存器：E=0 保持；E=1 时由 S、R 控制置位/复位/保持（S=R=1 禁用）；高电平期间透明'],
        ['Sequential circuits combine logic and storage with feedback; a latch or flip-flop stores one bit with complementary Q and Q′', 'Bistable: two cross-coupled inverters with two stable states (Q=0, Q=1) and one metastable point; level-sensitive devices are latches, edge-sensitive ones are flip-flops', 'Basic NOR SR latch (active high): R=0,S=0 hold; R=0,S=1 set 1; R=1,S=0 reset 0; R=S=1 gives Q=Q′=0 then an uncertain state; constraint SR=0', 'Basic NAND SR latch (active-low S′, R′): S′=R′=1 hold; S′=0,R′=1 set 1; S′=1,R′=0 reset 0; S′=R′=0 gives Q=Q′=1; constraint S′+R′=1; used for switch debouncing', 'Gated SR latch: E=0 holds; E=1 lets S, R set/reset/hold (S=R=1 forbidden); transparent while E is high'],
        ['順序回路は組合せ論理と記憶回路からなり帰還をもつ。ラッチ/フリップフロップは 1 ビットを記憶し Q と Q′ は相補', '双安定：2 つのインバータを交差結合し、2 つの安定状態（Q=0、Q=1）と 1 つの準安定点をもつ。レベル敏感がラッチ、エッジ敏感がフリップフロップ', '基本 NOR SR ラッチ（高有効）：R=0,S=0 保持、R=0,S=1 で 1 にセット、R=1,S=0 で 0 にリセット、R=S=1 で Q=Q′=0 ののち不定。制約 SR=0', '基本 NAND SR ラッチ（負論理 S′、R′）：S′=R′=1 保持、S′=0,R′=1 で 1 にセット、S′=1,R′=0 で 0 にリセット、S′=R′=0 で Q=Q′=1。制約 S′+R′=1。スイッチのチャタリング除去に利用', 'ゲート制御 SR ラッチ：E=0 で保持、E=1 で S・R によりセット/リセット/保持（S=R=1 は禁止）。E が高い間は透明'],
        ['순차 회로는 조합 논리와 기억 회로로 구성되고 궤환이 있다. 래치/플립플롭은 1비트를 저장하며 Q와 Q′는 상보', '쌍안정: 두 인버터를 교차 결합해 두 안정 상태(Q=0, Q=1)와 하나의 준안정점을 가짐. 레벨 감지는 래치, 에지 감지는 플립플롭', '기본 NOR SR 래치(고레벨 유효): R=0,S=0 유지; R=0,S=1 세트 1; R=1,S=0 리셋 0; R=S=1이면 Q=Q′=0 후 불확정, 제약 SR=0', '기본 NAND SR 래치(저레벨 유효 S′, R′): S′=R′=1 유지; S′=0,R′=1 세트 1; S′=1,R′=0 리셋 0; S′=R′=0이면 Q=Q′=1, 제약 S′+R′=1; 기계 스위치 디바운싱에 사용', '게이트 SR 래치: E=0 유지; E=1이면 S, R로 세트/리셋/유지(S=R=1 금지); E가 높은 동안 투명'],
      ),
    },
    {
      num: '5.3',
      title: loc('D 锁存器', 'D latch', 'D ラッチ', 'D 래치'),
      points: locList(
        ['传输门控 D 锁存器：D → TG1 → G1 反相器 → Q；G2 反相器与 TG2 构成反馈；E 经反相器产生互补控制 C、C′', 'E=1：TG1 导通、TG2 断开，Q=D（透明）；E=0：TG1 断开、TG2 导通，反馈保持 Q 不变；功能表：E=1 时 Q(n+1)=D，E=0 时保持', '逻辑门控 D 锁存器：D 与 D′ 经两个受 E 控制的与非门形成 S=D、R=D′，再送入基本 SR 锁存器，消除 S=R=1 的禁用状态', '74HC/HCT373 八 D 锁存器：8 路 D0~D7，公共 LE（高电平透明、低电平锁存），OE′ 低有效三态输出；OE′=1 时 Q0~Q7 为高阻；LE 由高变低前瞬间的 D 被锁存', '动态特性：建立时间 tSU、保持时间 tH、脉冲宽度 tW 及传输延迟 tpLH、tpHL'],
        ['Transmission-gate D latch: D → TG1 → G1 inverter → Q; G2 inverter and TG2 form the feedback path; E drives inverters generating complementary controls C and C′', 'E=1: TG1 on, TG2 off, Q=D (transparent); E=0: TG1 off, TG2 on, feedback holds Q; function: Q(n+1)=D when E=1, hold when E=0', 'Logic-gated D latch: D and D′ feed two NAND gates gated by E to form S=D, R=D′, then a basic SR latch removes the forbidden S=R=1 state', '74HC/HCT373 octal D latch: eight D0–D7 channels, common LE (transparent high, latched low), active-low three-state output OE′; OE′=1 gives high-Z; D just before LE falls is latched', 'Dynamic behaviour: setup time tSU, hold time tH, pulse width tW, and propagation delays tpLH, tpHL'],
        ['トランスミッションゲート D ラッチ：D → TG1 → G1 インバータ → Q。G2 インバータと TG2 が帰還路を形成。E からインバータで相補制御 C、C′ を作る', 'E=1：TG1 導通、TG2 遮断で Q=D（透明）。E=0：TG1 遮断、TG2 導通で帰還保持。機能表は E=1 で Q(n+1)=D、E=0 で保持', '論理ゲート制御 D ラッチ：D と D′ を E で制御した 2 つの NAND に通し S=D、R=D′ を作り、基本 SR ラッチへ送って S=R=1 の禁止状態を除く', '74HC/HCT373 8 ビット D ラッチ：D0〜D7、共通 LE（高で透明、低でラッチ）、OE′ は負有効の 3 状態出力。OE′=1 で高インピーダンス。LE が高から低へ落ちる直前の D をラッチ', '動特性：セットアップ時間 tSU、ホールド時間 tH、パルス幅 tW、伝搬遅延 tpLH・tpHL'],
        ['전송 게이트 D 래치: D → TG1 → G1 인버터 → Q; G2 인버터와 TG2가 궤환 경로를 구성; E에서 인버터로 상보 제어 C, C′ 생성', 'E=1: TG1 도통, TG2 차단, Q=D(투명); E=0: TG1 차단, TG2 도통, 궤환으로 Q 유지; 기능표: E=1이면 Q(n+1)=D, E=0이면 유지', '논리 게이트 D 래치: D와 D′를 E로 제어되는 두 NAND에 넣어 S=D, R=D′를 만들고 기본 SR 래치로 보내 S=R=1 금지 상태를 제거', '74HC/HCT373 8비트 D 래치: D0~D7, 공통 LE(고레벨 투명, 저레벨 래치), OE′ 저레벨 유효 3상태 출력; OE′=1이면 고임피던스; LE가 고→저로 떨어지기 직전 D가 래치됨', '동적 특성: 셋업 시간 tSU, 유지 시간 tH, 펄스 폭 tW, 전파 지연 tpLH·tpHL'],
      ),
    },
    {
      num: '5.4',
      title: loc('触发器的电路结构与工作原理', 'Flip-flop structures and operation', 'フリップフロップの回路構造と動作', '플립플롭 회로 구조와 동작'),
      points: locList(
        ['锁存器在 E 的高/低电平期间对信号敏感；触发器仅在 CP 上升沿或下降沿瞬间对输入敏感，状态只取决于有效沿前的输入', '主从 D 触发器：主锁存器与从锁存器串联，由传输门 TG1~TG4 和反相器 G1~G4 构成；CP=0 时 TG1、TG4 导通（主级透明 Q′=D，从级保持），CP↑ 时 TG2、TG3 导通（主级锁存并送入从级，Q=Q′）', '74HC/HCT74 双 D 触发器：上升沿触发，异步直接置位 SD′ 与直接复位 RD′ 低电平有效且优先于时钟；SD′=0,RD′=1 → Q=1；SD′=1,RD′=0 → Q=0；两者均为 0 时 Q=Q′=1（不用）；均为 1 时 CP↑ 采入 D（Q(n+1)=D）', '维持阻塞 D 触发器：6 个与非门 G1~G6，输出级为交叉耦合与非门；CP=0 时 D 存入输入级，CP↑ 时按 D 刷新输出，CP=1 期间维持/阻塞线封锁输入使 D 不影响状态', '动态特性：建立时间 tSU、保持时间 tH、触发脉冲宽度 tW、传输延迟 tpLH/tpHL、最高触发频率 fcmax'],
        ['Latches are sensitive throughout the high or low level of E; flip-flops respond only at the CP rising or falling edge, using the input value just before that edge', 'Master-slave D flip-flop: master and slave latches in series using transmission gates TG1–TG4 and inverters G1–G4; CP=0 turns TG1, TG4 on (master transparent Q′=D, slave holds); CP↑ turns TG2, TG3 on (master latches and transfers Q=Q′)', '74HC/HCT74 dual D flip-flop: rising-edge triggered, with active-low asynchronous direct set SD′ and reset RD′ overriding the clock; SD′=0,RD′=1 → Q=1; SD′=1,RD′=0 → Q=0; both 0 → Q=Q′=1 (unused); both 1 and CP↑ → Q(n+1)=D', 'Hold-blocking D flip-flop: six NAND gates G1–G6 with a cross-coupled NAND output latch; CP=0 stores D in the input stage, CP↑ updates the output with D, and hold/block lines lock the input while CP=1', 'Dynamic parameters: setup time tSU, hold time tH, pulse width tW, propagation delays tpLH/tpHL, and maximum clock frequency fcmax'],
        ['ラッチは E の高/低レベル期間中に敏感。フリップフロップは CP の立ち上がり/立ち下がりエッジでのみ入力に敏感で、有効エッジ直前の入力で状態が決まる', '主從 D フリップフロップ：主ラッチと従ラッチを直列接続し、トランスミッションゲート TG1〜TG4 とインバータ G1〜G4 で構成。CP=0 で TG1・TG4 導通（主級は透明 Q′=D、従級は保持）、CP↑ で TG2・TG3 導通（主級がラッチし従級へ転送 Q=Q′）', '74HC/HCT74 デュアル D フリップフロップ：立ち上がりエッジ動作、非同期の直接セット SD′・直接リセット RD′ は負有効でクロックより優先。SD′=0,RD′=1 → Q=1、SD′=1,RD′=0 → Q=0、両方 0 で Q=Q′=1（不使用）、両方 1 で CP↑ なら Q(n+1)=D', '維持阻止 D フリップフロップ：6 個の NAND G1〜G6 と交差結合 NAND 出力ラッチ。CP=0 で D を入力段に記憶、CP↑ で D に従い出力更新、CP=1 の間は維持・阻止線が入力を封鎖し D の影響を防ぐ', '動特性：セットアップ時間 tSU、ホールド時間 tH、トリガパルス幅 tW、伝搬遅延 tpLH/tpHL、最高動作周波数 fcmax'],
        ['래치는 E의 고/저 레벨 기간 내내 민감; 플립플롭은 CP 상승/하강 에지 순간에만 입력에 민감하며 유효 에지 직전 입력으로 상태 결정', '주종 D 플립플롭: 주 래치와 종 래치를 직렬 연결, 전송 게이트 TG1~TG4와 인버터 G1~G4로 구성; CP=0이면 TG1, TG4 도통(주는 투명 Q′=D, 종은 유지), CP↑이면 TG2, TG3 도통(주는 래치 후 종으로 전달 Q=Q′)', '74HC/HCT74 이중 D 플립플롭: 상승 에지 트리거, 비동기 직접 세트 SD′와 직접 리셋 RD′는 저레벨 유효이며 클록보다 우선; SD′=0,RD′=1 → Q=1; SD′=1,RD′=0 → Q=0; 둘 다 0 → Q=Q′=1(사용 안 함); 둘 다 1 & CP↑ → Q(n+1)=D', '유지 차단 D 플립플롭: NAND 6개 G1~G6와 교차 결합 NAND 출력 래치; CP=0이면 D를 입력단에 저장, CP↑이면 D로 출력 갱신, CP=1 동안 유지/차단 선이 입력을 잠가 D가 상태에 영향 주지 못함', '동적 특성: 셋업 시간 tSU, 유지 시간 tH, 트리거 펄스 폭 tW, 전파 지연 tpLH/tpHL, 최고 클록 주파수 fcmax'],
      ),
    },
    {
      num: '5.5',
      title: loc('触发器的逻辑功能与功能转换', 'Flip-flop logic functions and conversions', 'フリップフロップの論理機能と機能変換', '플립플롭 논리 기능과 기능 변환'),
      points: locList(
        ['国际逻辑符号：D 为 1D；JK 为 1J、1K；T 为 1T；SR 为 1S、1R；时钟 C1 前加“>”表示边沿触发，无“>”表示电平触发', 'D 触发器：Q(n+1)=D（置 0/置 1，跟随 D）；T 触发器：Q(n+1)=TQ′+T′Q=T⊕Q（T=0 保持，T=1 翻转）', 'JK 触发器：Q(n+1)=JQ′+K′Q；J K=00 保持、01 置 0、10 置 1、11 翻转，无约束条件，功能最全', 'T′ 触发器：Q(n+1)=Q′，每来一个时钟脉冲翻转一次，可实现二分频', 'SR 触发器：Q(n+1)=S+R′Q，约束 SR=0；S R=00 保持、01 置 0、10 置 1、11 不定', 'D 触发器功能转换：D→JK 令 D=JQ′+K′Q；D→T 令 D=T⊕Q；D→T′ 令 D=Q′；JK 触发器取 J=K=T 即为 T 触发器', '电路结构与逻辑功能没有必然联系：同一逻辑功能可用主从、维持阻塞或边沿结构实现'],
        ['IEC symbols: D uses 1D; JK uses 1J, 1K; T uses 1T; SR uses 1S, 1R; “>C1” denotes edge triggering while “C1” denotes level triggering', 'D flip-flop: Q(n+1)=D (reset/set by D); T flip-flop: Q(n+1)=TQ′+T′Q=T⊕Q (T=0 hold, T=1 toggle)', 'JK flip-flop: Q(n+1)=JQ′+K′Q; J K=00 hold, 01 reset 0, 10 set 1, 11 toggle; no constraint, the most complete function', 'T′ flip-flop: Q(n+1)=Q′; it toggles on every clock pulse and divides frequency by two', 'SR flip-flop: Q(n+1)=S+R′Q with constraint SR=0; S R=00 hold, 01 reset 0, 10 set 1, 11 undefined', 'Converting a D flip-flop: for JK use D=JQ′+K′Q; for T use D=T⊕Q; for T′ use D=Q′; a JK flip-flop becomes T when J=K=T', 'Circuit structure and logic function are independent: master-slave, hold-blocking, or edge-triggered structures can realize the same function'],
        ['国際論理記号：D は 1D、JK は 1J・1K、T は 1T、SR は 1S・1R。クロック C1 の前に「>」があればエッジ、なければレベル動作', 'D フリップフロップ：Q(n+1)=D（D に従い 0/1）。T フリップフロップ：Q(n+1)=TQ′+T′Q=T⊕Q（T=0 保持、T=1 反転）', 'JK フリップフロップ：Q(n+1)=JQ′+K′Q。J K=00 保持、01 で 0、10 で 1、11 で反転。制約条件がなく機能が最も完全', 'T′ フリップフロップ：Q(n+1)=Q′。クロックパルスごとに反転し、2 分周になる', 'SR フリップフロップ：Q(n+1)=S+R′Q、制約 SR=0。S R=00 保持、01 で 0、10 で 1、11 は不定', 'D フリップフロップの機能変換：JK には D=JQ′+K′Q、T には D=T⊕Q、T′ には D=Q′。JK で J=K=T とすれば T フリップフロップ', '回路構造と論理機能に必然的な関係はない。同じ機能を主從・維持阻止・エッジ構造で実現できる'],
        ['국제 논리 기호: D는 1D; JK는 1J·1K; T는 1T; SR은 1S·1R; 클록 C1 앞의 “>”는 에지 트리거, 없으면 레벨 트리거', 'D 플립플롭: Q(n+1)=D(D를 따라 0/1); T 플립플롭: Q(n+1)=TQ′+T′Q=T⊕Q(T=0 유지, T=1 반전)', 'JK 플립플롭: Q(n+1)=JQ′+K′Q; J K=00 유지, 01 리셋 0, 10 세트 1, 11 반전, 제약 없음, 기능이 가장 완전', 'T′ 플립플롭: Q(n+1)=Q′; 클록 펄스마다 한 번씩 반전하여 2분주', 'SR 플립플롭: Q(n+1)=S+R′Q, 제약 SR=0; S R=00 유지, 01 리셋 0, 10 세트 1, 11 부정', 'D 플립플롭 기능 변환: JK는 D=JQ′+K′Q; T는 D=T⊕Q; T′는 D=Q′; JK에서 J=K=T로 두면 T 플립플롭', '회로 구조와 논리 기능은 필연적 관계가 없다. 같은 기능을 주종·유지 차단·에지 구조로 구현할 수 있다'],
      ),
    },
    {
      num: '5.6',
      title: loc('用 Verilog HDL 描述锁存器和触发器', 'Describing latches and flip-flops in Verilog HDL', 'Verilog HDL によるラッチとフリップフロップの記述', 'Verilog HDL로 래치와 플립플롭 기술'),
      points: locList(
        ['时序电路行为级描述用 always 过程块；敏感事件分为电平敏感（如 always @(sel or a or b)）与边沿敏感（如 always @(posedge CP or negedge CR)）', '过程赋值：阻塞型“=”顺序执行，常用于组合逻辑；非阻塞型“<=”并行更新，常用于时序逻辑（如 D 锁存器 if (E) Q <= D）', 'D 锁存器：always @(E or D) if (E) Q <= D；D 触发器：always @(posedge CP) Q <= D；带异步低有效复位的触发器用 always @(posedge CP or negedge CR)'],
        ['Behavioral sequential modeling uses always blocks; sensitivity events are level-sensitive (always @(sel or a or b)) or edge-sensitive (always @(posedge CP or negedge CR))', 'Procedural assignments: blocking “=” executes in order, common for combinational logic; non-blocking “<=” updates in parallel, common for sequential logic (e.g. D latch if (E) Q <= D)', 'D latch: always @(E or D) if (E) Q <= D; D flip-flop: always @(posedge CP) Q <= D; a flip-flop with asynchronous active-low reset uses always @(posedge CP or negedge CR)'],
        ['順序回路の行動記述は always ブロックを用いる。感度イベントはレベル敏感（always @(sel or a or b)）とエッジ敏感（always @(posedge CP or negedge CR)）に分かれる', '手続き代入：ブロッキング「=」は順に実行され組合せ論理に多用。非ブロッキング「<=」は並列更新で順序論理に多用（例：D ラッチ if (E) Q <= D）', 'D ラッチ：always @(E or D) if (E) Q <= D。D フリップフロップ：always @(posedge CP) Q <= D。非同期負有効リセット付きは always @(posedge CP or negedge CR)'],
        ['순차 회로 행위 모델링은 always 블록을 사용; 감지 이벤트는 레벨 감지(always @(sel or a or b))와 에지 감지(always @(posedge CP or negedge CR))로 구분', '절차적 대입: 블로킹 “=”는 순서대로 실행되어 조합 논리에 주로 사용; 논블로킹 “<=”는 병렬 갱신으로 순차 논리에 주로 사용(예: D 래치 if (E) Q <= D)', 'D 래치: always @(E or D) if (E) Q <= D; D 플립플롭: always @(posedge CP) Q <= D; 비동기 저레벨 리셋이 있는 경우 always @(posedge CP or negedge CR)'],
      ),
    },
  ],
  figures: [
    {
      id: 'd5-sr',
      title: loc('基本 SR 锁存器：交叉耦合 NOR 与 NAND', 'Basic SR latch: cross-coupled NOR and NAND', '基本 SR ラッチ：交差結合 NOR と NAND', '기본 SR 래치: 교차 결합 NOR와 NAND'),
      tag: 'circuit',
      points: locList(
        ['左图用两个交叉耦合 NOR 门：R、S 高电平有效；Q 与 Q′ 互补，Q 的状态定义为锁存器状态。', 'R=0,S=0 时保持原状态（Q(n+1)=Q(n)）；R=0,S=1 置 1；R=1,S=0 置 0。', 'R=S=1 时两个 NOR 输出均为 0（Q=Q′=0），不满足互补；若同时回到 0，最终状态取决于门延迟，故约束 SR=0。', '右图用两个交叉耦合 NAND 门：输入 S′、R′ 低电平有效；S′=R′=1 保持，S′=0,R′=1 置 1，S′=1,R′=0 置 0；S′=R′=0 时 Q=Q′=1 禁用，约束 S′+R′=1。'],
        ['The left circuit uses two cross-coupled NOR gates with active-high R and S; Q and Q′ are complementary, and Q defines the stored state.', 'R=0,S=0 holds the state (Q(n+1)=Q(n)); R=0,S=1 sets Q=1; R=1,S=0 resets Q=0.', 'R=S=1 forces both NOR outputs to 0 (Q=Q′=0), violating complementarity; returning to 0 together leaves the final state delay-dependent, hence SR=0.', 'The right circuit uses two cross-coupled NAND gates with active-low S′, R′: S′=R′=1 holds; S′=0,R′=1 sets 1; S′=1,R′=0 resets 0; S′=R′=0 gives Q=Q′=1, forbidden; constraint S′+R′=1.'],
        ['左は 2 つの交差結合 NOR を使い、R・S は高有効。Q と Q′ は相補で、Q が記憶状態を表す。', 'R=0,S=0 で状態保持（Q(n+1)=Q(n)）、R=0,S=1 で 1 にセット、R=1,S=0 で 0 にリセット。', 'R=S=1 では両 NOR 出力が 0 となり（Q=Q′=0）相補性が崩れる。同時に 0 へ戻ると最終状態は遅延で決まるため制約 SR=0。', '右は 2 つの交差結合 NAND で、入力 S′・R′ は負論理。S′=R′=1 保持、S′=0,R′=1 で 1、S′=1,R′=0 で 0、S′=R′=0 で Q=Q′=1 は禁止。制約 S′+R′=1。'],
        ['왼쪽은 교차 결합 NOR 2개로 R, S는 고레벨 유효; Q와 Q′는 상보이며 Q가 저장 상태를 정의.', 'R=0,S=0이면 상태 유지(Q(n+1)=Q(n)); R=0,S=1이면 세트 1; R=1,S=0이면 리셋 0.', 'R=S=1이면 두 NOR 출력이 모두 0(Q=Q′=0)이 되어 상보가 깨짐; 동시에 0으로 돌아오면 최종 상태가 지연에 따라 달라짐, 따라서 제약 SR=0.', '오른쪽은 교차 결합 NAND 2개, 입력 S′, R′는 저레벨 유효; S′=R′=1 유지, S′=0,R′=1 세트 1, S′=1,R′=0 리셋 0; S′=R′=0이면 Q=Q′=1 금지, 제약 S′+R′=1.'],
      ),
      formulas: [
        formula(String.raw`Q^{n+1}=S+\overline{R}Q^n,\qquad SR=0`, 'NOR 型 SR 锁存器特性方程与约束', 'NOR SR latch characteristic equation and constraint', 'NOR 型 SR ラッチの特性式と制約', 'NOR SR 래치 특성식과 제약'),
        formula(String.raw`\overline{S}+\overline{R}=1\quad(\text{NAND 型})`, 'NAND 型约束条件', 'NAND-type constraint', 'NAND 型の制約条件', 'NAND형 제약 조건'),
      ],
    },
    {
      id: 'd5-gated',
      title: loc('门控 SR 锁存器与时序波形', 'Gated SR latch and timing waveforms', 'ゲート制御 SR ラッチとタイミング波形', '게이트 SR 래치와 타이밍 파형'),
      tag: 'waveform',
      points: locList(
        ['电路由两个与门 G3、G4 和一个基本 NOR 锁存器 G1、G2 构成：G4 输出 Q4=R·E，G3 输出 Q3=S·E，E 为高电平使能。', 'E=0 时 Q3=Q4=0，锁存器保持原状态；E=1 时 Q3=S、Q4=R，电路成为高电平透明的 SR 锁存器。', 'E=1 且 S=1,R=0 → Q=1；S=0,R=1 → Q=0；S=R=0 保持；S=R=1 会使 Q=Q′=1（随后禁用），应避免。', '波形中初始 Q=0：E=0 时 S 的跳变被忽略；第 4 格 E=1、S=1 置 1；第 5 格保持；第 6 格 R=1 复位为 0。'],
        ['The circuit has two AND steering gates G3, G4 feeding a basic NOR latch G1, G2: G4 outputs Q4=R·E, G3 outputs Q3=S·E, and E is active-high enable.', 'When E=0, Q3=Q4=0 and the latch holds; when E=1, Q3=S and Q4=R, making the circuit a transparent-high SR latch.', 'With E=1: S=1,R=0 → Q=1; S=0,R=1 → Q=0; S=R=0 holds; S=R=1 makes Q=Q′=1 then forbidden and must be avoided.', 'In the waveforms with initial Q=0, S changes while E=0 are ignored; slot 4 (E=1,S=1) sets Q=1; slot 5 holds; slot 6 (R=1) resets Q=0.'],
        ['2 つの AND ゲート G3・G4 と基本 NOR ラッチ G1・G2 からなる。G4 の出力 Q4=R・E、G3 の出力 Q3=S・E、E は高有効のイネーブル。', 'E=0 のとき Q3=Q4=0 でラッチは保持。E=1 のとき Q3=S、Q4=R となり、高レベル透明の SR ラッチになる。', 'E=1 で S=1,R=0 → Q=1、S=0,R=1 → Q=0、S=R=0 は保持、S=R=1 は Q=Q′=1 となり禁止。', '波形は初期 Q=0。E=0 の間の S の変化は無視され、第 4 区間（E=1,S=1）で 1 にセット、第 5 区間保持、第 6 区間（R=1）で 0 にリセット。'],
        ['회로는 AND 게이트 G3, G4와 기본 NOR 래치 G1, G2로 구성: G4 출력 Q4=R·E, G3 출력 Q3=S·E, E는 고레벨 인에이블.', 'E=0이면 Q3=Q4=0으로 래치 유지; E=1이면 Q3=S, Q4=R이 되어 고레벨 투명 SR 래치가 됨.', 'E=1에서 S=1,R=0 → Q=1; S=0,R=1 → Q=0; S=R=0 유지; S=R=1이면 Q=Q′=1 후 금지되므로 피해야 함.', '파형은 초기 Q=0: E=0일 때 S 변화는 무시; 4번 구간(E=1,S=1)에서 세트 1; 5번 구간 유지; 6번 구간(R=1)에서 리셋 0.'],
      ),
      formulas: [
        formula(String.raw`E=1:\ Q^{n+1}=S+\overline{R}Q^n;\qquad E=0:\ Q^{n+1}=Q^n`, '门控 SR 锁存器（E 高电平透明）', 'Gated SR latch (transparent high)', 'ゲート制御 SR ラッチ（高レベル透明）', '게이트 SR 래치(고레벨 투명)'),
      ],
    },
    {
      id: 'd5-dlatch',
      title: loc('传输门控 D 锁存器与 74HC373', 'Transmission-gate D latch and 74HC373', 'トランスミッションゲート D ラッチと 74HC373', '전송 게이트 D 래치와 74HC373'),
      tag: 'circuit',
      points: locList(
        ['D 经 TG1 接到反相器 G1 的输入 X，G1 输出 Q；反馈支路经 G2 反相器和 TG2 回到 X，E 经反相器产生互补控制 C、C′。', 'E=1（C=1）：TG1 导通、TG2 断开，主通路把 D 反相后再经输出得到 Q=D，电路透明。', 'E=0（C=0）：TG1 断开、TG2 导通，G1、G2 经 TG2 形成双稳态正反馈，Q 保持不变。', '逻辑门控 D 锁存器用 D 和 D′ 经 E 控制的两级与非门产生 S、R，避免 SR 的禁用状态；74HC373 集成 8 路 D 锁存器，LE 高电平透明、低电平锁存，OE′ 低有效三态输出。'],
        ['D feeds inverter G1 input X through TG1, and G1 outputs Q; the feedback path returns through inverter G2 and TG2 to X, while E generates complementary controls C and C′.', 'E=1 (C=1): TG1 on, TG2 off, so the forward path passes D to Q with Q=D (transparent).', 'E=0 (C=0): TG1 off, TG2 on, and G1–G2 form a bistable loop through TG2 that holds Q.', 'The logic-gated D latch drives S and R from D and D′ through E-controlled NAND gates, avoiding the SR forbidden state; the 74HC373 packs eight D latches with active-high LE (transparent high, latched low) and active-low three-state OE′.'],
        ['D は TG1 を通してインバータ G1 の入力 X へ、G1 の出力が Q。帰還路はインバータ G2 と TG2 を通して X へ戻り、E から相補制御 C、C′ を作る。', 'E=1（C=1）：TG1 導通、TG2 遮断。順方向経路が D を Q へ伝え Q=D（透明）。', 'E=0（C=0）：TG1 遮断、TG2 導通。G1・G2 が TG2 を通して双安定ループを作り Q を保持。', '論理ゲート制御 D ラッチは D と D′ を E で制御した NAND に通して S・R を作り、SR の禁止状態を避ける。74HC373 は 8 個の D ラッチを集積し、LE 高で透明・低でラッチ、OE′ 負有効の 3 状態出力。'],
        ['D는 TG1을 통해 인버터 G1 입력 X로, G1 출력이 Q; 궤환 경로는 인버터 G2와 TG2를 통해 X로 돌아오고, E가 상보 제어 C, C′를 생성.', 'E=1(C=1): TG1 도통, TG2 차단, 순방향 경로가 D를 Q로 전달하여 Q=D(투명).', 'E=0(C=0): TG1 차단, TG2 도통, G1–G2가 TG2를 통해 쌍안정 루프를 형성해 Q 유지.', '논리 게이트 D 래치는 D, D′를 E 제어 NAND로 보내 S, R을 생성해 SR 금지 상태를 피함; 74HC373은 8개 D 래치를 집적, LE 고레벨 투명·저레벨 래치, OE′ 저레벨 유효 3상태 출력.'],
      ),
      formulas: [
        formula(String.raw`E=1:\ Q^{n+1}=D;\qquad E=0:\ Q^{n+1}=Q^n`, 'D 锁存器功能', 'D latch function', 'D ラッチの機能', 'D 래치 기능'),
        formula(String.raw`\text{74HC373：}LE=1\ \text{透明},\ LE=0\ \text{锁存},\ \overline{OE}=1\ \text{高阻}`, '74HC373 控制关系', '74HC373 control rules', '74HC373 の制御関係', '74HC373 제어 관계'),
      ],
    },
    {
      id: 'd5-msff',
      title: loc('主从 D 触发器与 74HC74', 'Master-slave D flip-flop and 74HC74', '主從 D フリップフロップと 74HC74', '주종 D 플립플롭과 74HC74'),
      tag: 'circuit',
      points: locList(
        ['主从 D 触发器由两个传输门 D 锁存器串联：主级 TG1、TG2、G1、G2，从级 TG3、TG4、G3、G4；TG1 与 TG4 同相工作，TG2 与 TG3 同相工作。', 'CP=0 时：主级 TG1 导通、TG2 断开，Q′=D；从级 TG3 断开、TG4 导通，Q 保持。CP 由 0 跳变到 1 时：主级锁存原 D，从级把 Q′ 送到 Q，故输出在上升沿按沿前 D 更新。', '74HC/HCT74 为双 D 触发器，上升沿触发；异步直接置位 SD′、直接复位 RD′ 低电平有效且优先于 CP：SD′=0,RD′=1 → Q=1；SD′=1,RD′=0 → Q=0；SD′=RD′=0 → Q=Q′=1（不用）；SD′=RD′=1 时 CP↑ 采入 D。', '维持阻塞 D 触发器用 6 个与非门：CP=0 把 D 存入输入级；CP↑ 按 D 刷新输出；CP=1 期间维持线和阻塞线封锁输入，使 D 变化不影响输出。', '动态参数：建立时间 tSU（CP 沿前 D 稳定）、保持时间 tH（CP 沿后 D 保持）、脉冲宽度 tW、传输延迟 tpLH/tpHL、最高触发频率 fcmax。'],
        ['A master-slave D flip-flop cascades two transmission-gate D latches: master TG1, TG2, G1, G2 and slave TG3, TG4, G3, G4; TG1 works with TG4 and TG2 with TG3.', 'At CP=0: master TG1 on, TG2 off, Q′=D; slave TG3 off, TG4 on, Q holds. On CP 0→1: master latches the old D and the slave transfers Q′ to Q, so the output updates on the rising edge from D just before the edge.', 'The 74HC/HCT74 is a dual rising-edge D flip-flop with active-low asynchronous set SD′ and reset RD′ overriding CP: SD′=0,RD′=1 → Q=1; SD′=1,RD′=0 → Q=0; SD′=RD′=0 → Q=Q′=1 (unused); SD′=RD′=1 and CP↑ loads D.', 'The hold-blocking D flip-flop uses six NAND gates: CP=0 stores D in the input stage, CP↑ updates the output from D, and while CP=1 hold and block lines lock the input against D changes.', 'Dynamic parameters: setup time tSU (D stable before CP edge), hold time tH (D held after CP edge), pulse width tW, delays tpLH/tpHL, and maximum frequency fcmax.'],
        ['主從 D フリップフロップは 2 つのトランスミッションゲート D ラッチを直列接続：主級 TG1・TG2・G1・G2、従級 TG3・TG4・G3・G4。TG1 と TG4、TG2 と TG3 が同相動作。', 'CP=0：主級は TG1 導通・TG2 遮断で Q′=D、従級は TG3 遮断・TG4 導通で Q 保持。CP が 0→1 へ跳ぶと主級が直前の D をラッチし、従級が Q′ を Q へ送るので、立ち上がりエッジ直前の D で出力更新。', '74HC/HCT74 はデュアル D フリップフロップで立ち上がりエッジ動作。非同期の直接セット SD′・直接リセット RD′ は負有効で CP より優先：SD′=0,RD′=1 → Q=1、SD′=1,RD′=0 → Q=0、SD′=RD′=0 → Q=Q′=1（不使用）、SD′=RD′=1 で CP↑ なら D を取込。', '維持阻止 D フリップフロップは 6 個の NAND を用いる。CP=0 で D を入力段に記憶、CP↑ で D により出力更新、CP=1 の間は維持線・阻止線が入力を封鎖し D 変化の影響を防ぐ。', '動特性：セットアップ時間 tSU（CP エッジ前に D 安定）、ホールド時間 tH（エッジ後に D 保持）、パルス幅 tW、伝搬遅延 tpLH/tpHL、最高周波数 fcmax。'],
        ['주종 D 플립플롭은 전송 게이트 D 래치 두 개를 직렬 연결: 주级 TG1, TG2, G1, G2와 종级 TG3, TG4, G3, G4; TG1과 TG4, TG2와 TG3가 동상 동작.', 'CP=0: 주级는 TG1 도통·TG2 차단으로 Q′=D, 종级는 TG3 차단·TG4 도통으로 Q 유지. CP 0→1 상승 에지에서 주级가 직전 D를 래치하고 종级가 Q′를 Q로 전달하므로 상승 에지 직전 D로 출력 갱신.', '74HC/HCT74는 이중 D 플립플롭, 상승 에지 트리거; 비동기 직접 세트 SD′, 직접 리셋 RD′는 저레벨 유효이며 CP보다 우선: SD′=0,RD′=1 → Q=1; SD′=1,RD′=0 → Q=0; SD′=RD′=0 → Q=Q′=1(사용 안 함); SD′=RD′=1 & CP↑이면 D 로드.', '유지 차단 D 플립플롭은 NAND 6개 사용: CP=0이면 D를 입력단에 저장, CP↑이면 D로 출력 갱신, CP=1 동안 유지선·차단선이 입력을 잠가 D 변화의 영향을 막음.', '동적 파라미터: 셋업 시간 tSU(CP 에지 전 D 안정), 유지 시간 tH(에지 후 D 유지), 펄스 폭 tW, 전파 지연 tpLH/tpHL, 최고 주파수 fcmax.'],
      ),
      formulas: [
        formula(String.raw`Q^{n+1}=D\quad(CP\uparrow)`, 'D 触发器特性方程（上升沿）', 'D flip-flop characteristic equation (rising edge)', 'D フリップフロップの特性式（立ち上がり）', 'D 플립플롭 특성식(상승 에지)'),
        formula(String.raw`\overline{S_D}=0,\overline{R_D}=1\Rightarrow Q=1;\quad \overline{S_D}=1,\overline{R_D}=0\Rightarrow Q=0`, '74HC74 异步置位/复位（低有效）', '74HC74 asynchronous set/reset (active low)', '74HC74 非同期セット/リセット（負有効）', '74HC74 비동기 세트/리셋(저레벨 유효)'),
      ],
    },
    {
      id: 'd5-functions',
      title: loc('D、JK、T、SR 触发器功能与转换', 'D, JK, T, SR flip-flop functions and conversions', 'D・JK・T・SR フリップフロップの機能と変換', 'D, JK, T, SR 플립플롭 기능과 변환'),
      tag: 'model',
      points: locList(
        ['D 触发器：Q(n+1)=D，D=0 置 0、D=1 置 1；由 D 触发器构成 JK：D=JQ′+K′Q；构成 T：D=T⊕Q；构成 T′：D=Q′。', 'JK 触发器：Q(n+1)=JQ′+K′Q；J K=00 保持，01 置 0，10 置 1，11 翻转；无约束，功能最全；令 J=K=T 即得 T 触发器。', 'T 触发器：Q(n+1)=TQ′+T′Q=T⊕Q；T=0 保持、T=1 翻转；T′ 触发器 Q(n+1)=Q′，每个时钟翻转一次实现二分频。', 'SR 触发器：Q(n+1)=S+R′Q，约束 SR=0；S R=00 保持、01 置 0、10 置 1、11 不定；D→SR 可令 S=D、R=D′。', '逻辑符号中 1D、1J/1K、1T、1S/1R 表示输入，C1 前带“>”为边沿触发；结构（主从/维持阻塞/边沿）与逻辑功能彼此独立。'],
        ['D flip-flop: Q(n+1)=D, D=0 resets and D=1 sets; building JK with D: D=JQ′+K′Q; T: D=T⊕Q; T′: D=Q′.', 'JK flip-flop: Q(n+1)=JQ′+K′Q; J K=00 hold, 01 reset 0, 10 set 1, 11 toggle; no constraint, most complete; set J=K=T to obtain T.', 'T flip-flop: Q(n+1)=TQ′+T′Q=T⊕Q; T=0 hold, T=1 toggle; T′ has Q(n+1)=Q′ and toggles every clock for divide-by-two.', 'SR flip-flop: Q(n+1)=S+R′Q with SR=0; S R=00 hold, 01 reset 0, 10 set 1, 11 undefined; D→SR can use S=D, R=D′.', 'In logic symbols 1D, 1J/1K, 1T, 1S/1R denote inputs, and “>C1” marks edge triggering; structure (master-slave, hold-blocking, edge) and logic function are independent.'],
        ['D フリップフロップ：Q(n+1)=D。D=0 で 0、D=1 で 1。D から JK を作るには D=JQ′+K′Q、T には D=T⊕Q、T′ には D=Q′。', 'JK フリップフロップ：Q(n+1)=JQ′+K′Q。J K=00 保持、01 で 0、10 で 1、11 で反転。制約がなく最も完全。J=K=T とすれば T フリップフロップ。', 'T フリップフロップ：Q(n+1)=TQ′+T′Q=T⊕Q。T=0 保持、T=1 反転。T′ は Q(n+1)=Q′ で、クロックごとに反転し 2 分周。', 'SR フリップフロップ：Q(n+1)=S+R′Q、制約 SR=0。S R=00 保持、01 で 0、10 で 1、11 不定。D→SR は S=D、R=D′ とできる。', '論理記号の 1D、1J/1K、1T、1S/1R は入力を表し、C1 の前の「>」はエッジ動作。構造（主從・維持阻止・エッジ）と論理機能は独立。'],
        ['D 플립플롭: Q(n+1)=D, D=0이면 0, D=1이면 1; D로 JK 구성: D=JQ′+K′Q; T: D=T⊕Q; T′: D=Q′.', 'JK 플립플롭: Q(n+1)=JQ′+K′Q; J K=00 유지, 01 리셋 0, 10 세트 1, 11 반전; 제약 없음, 가장 완전; J=K=T로 두면 T 플립플롭.', 'T 플립플롭: Q(n+1)=TQ′+T′Q=T⊕Q; T=0 유지, T=1 반전; T′는 Q(n+1)=Q′로 클록마다 반전하여 2분주.', 'SR 플립플롭: Q(n+1)=S+R′Q, 제약 SR=0; S R=00 유지, 01 리셋 0, 10 세트 1, 11 부정; D→SR은 S=D, R=D′로 가능.', '논리 기호의 1D, 1J/1K, 1T, 1S/1R은 입력, C1 앞의 “>”는 에지 트리거; 구조(주종·유지 차단·에지)와 논리 기능은 서로 독립.'],
      ),
      formulas: [
        formula(String.raw`D:\ Q^{n+1}=D;\qquad T:\ Q^{n+1}=T\oplus Q^n;\qquad T':\ Q^{n+1}=\overline{Q^n}`, 'D、T、T′ 触发器特性方程', 'D, T, T′ flip-flop equations', 'D・T・T′ フリップフロップの特性式', 'D, T, T′ 플립플롭 특성식'),
        formula(String.raw`JK:\ Q^{n+1}=J\overline{Q^n}+\overline{K}Q^n`, 'JK 触发器特性方程', 'JK flip-flop equation', 'JK フリップフロップの特性式', 'JK 플립플롭 특성식'),
        formula(String.raw`SR:\ Q^{n+1}=S+\overline{R}Q^n,\quad SR=0`, 'SR 触发器特性方程与约束', 'SR flip-flop equation and constraint', 'SR フリップフロップの特性式と制約', 'SR 플립플롭 특성식과 제약'),
        formula(String.raw`D=J\overline{Q^n}+\overline{K}Q^n;\quad D=T\oplus Q^n;\quad D=\overline{Q^n}`, 'D→JK、D→T、D→T′ 转换', 'D→JK, D→T, D→T′ conversions', 'D→JK、D→T、D→T′ 変換', 'D→JK, D→T, D→T′ 변환'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`Q^{n+1}=S+\overline{R}Q^n,\qquad SR=0`, 'SR 锁存器/触发器特性方程与约束', 'SR latch/flip-flop equation and constraint', 'SR ラッチ/フリップフロップの特性式と制約', 'SR 래치/플립플롭 특성식과 제약'),
    formula(String.raw`E=1:\ Q^{n+1}=D;\qquad E=0:\ Q^{n+1}=Q^n`, 'D 锁存器（电平触发）', 'D latch (level-triggered)', 'D ラッチ（レベル動作）', 'D 래치(레벨 트리거)'),
    formula(String.raw`Q^{n+1}=D`, 'D 触发器（CP 有效沿）', 'D flip-flop (active clock edge)', 'D フリップフロップ（有効エッジ）', 'D 플립플롭(유효 클록 에지)'),
    formula(String.raw`Q^{n+1}=J\overline{Q^n}+\overline{K}Q^n`, 'JK 触发器（00 保持、01 置 0、10 置 1、11 翻转）', 'JK flip-flop (00 hold, 01 reset, 10 set, 11 toggle)', 'JK フリップフロップ（00 保持、01 で 0、10 で 1、11 反転）', 'JK 플립플롭(00 유지, 01 리셋, 10 세트, 11 반전)'),
    formula(String.raw`Q^{n+1}=T\overline{Q^n}+\overline{T}Q^n=T\oplus Q^n`, 'T 触发器', 'T flip-flop', 'T フリップフロップ', 'T 플립플롭'),
    formula(String.raw`Q^{n+1}=\overline{Q^n}`, 'T′ 触发器（二分频）', 'T′ flip-flop (divide-by-two)', 'T′ フリップフロップ（2 分周）', 'T′ 플립플롭(2분주)'),
    formula(String.raw`D=J\overline{Q^n}+\overline{K}Q^n`, 'D 触发器转换为 JK 触发器', 'D flip-flop converted to JK', 'D フリップフロップから JK への変換', 'D 플립플롭을 JK로 변환'),
    formula(String.raw`D=T\oplus Q^n,\qquad D=\overline{Q^n}`, 'D 触发器转换为 T、T′ 触发器', 'D flip-flop converted to T, T′', 'D フリップフロップから T・T′ への変換', 'D 플립플롭을 T, T′로 변환'),
  ],
  examples: [
    {
      title: loc('NOR SR 锁存器的波形与状态判断', 'Waveform and state analysis of a NOR SR latch', 'NOR SR ラッチの波形と状態判定', 'NOR SR 래치의 파형과 상태 판단'),
      problem: loc(
        'NOR SR 锁存器初始 Q=0，输入依次经历：R=0,S=0 → R=0,S=1 → R=0,S=0 → R=1,S=0 → R=S=1 → R=S=0。写出各阶段 Q 与 Q′。',
        'A NOR SR latch starts at Q=0 and sees: R=0,S=0 → R=0,S=1 → R=0,S=0 → R=1,S=0 → R=S=1 → R=S=0. Give Q and Q′ for each interval.',
        'NOR SR ラッチの初期状態 Q=0 に対し、R=0,S=0 → R=0,S=1 → R=0,S=0 → R=1,S=0 → R=S=1 → R=S=0 と入力が変化。各段階の Q と Q′ を求めよ。',
        'NOR SR 래치 초기 Q=0에서 입력이 R=0,S=0 → R=0,S=1 → R=0,S=0 → R=1,S=0 → R=S=1 → R=S=0로 변한다. 각 구간의 Q와 Q′를 구하라.',
      ),
      steps: [
        {
          text: loc('保持与置位：R=0,S=0 保持 Q=0；随后 R=0,S=1 使 Q(n+1)=1。', 'Hold and set: R=0,S=0 keeps Q=0; then R=0,S=1 gives Q(n+1)=1.', '保持とセット：R=0,S=0 で Q=0 を保持、次に R=0,S=1 で Q(n+1)=1。', '유지와 세트: R=0,S=0이면 Q=0 유지, 이어서 R=0,S=1이면 Q(n+1)=1.',),
          tex: String.raw`Q:0\to0\to1`,
        },
        {
          text: loc('撤去 S 后保持 1；再加 R=1,S=0 复位为 0。', 'Removing S holds 1; then R=1,S=0 resets to 0.', 'S を戻すと 1 を保持、次に R=1,S=0 で 0 にリセット。', 'S를 제거하면 1 유지, 이어서 R=1,S=0이면 0으로 리셋.',),
          tex: String.raw`Q:1\to1\to0`,
        },
        {
          text: loc('R=S=1 时 Q=Q′=0（非互补）；同时回到 00 后由于延迟差异最终状态不确定，应避免此输入。', 'At R=S=1, Q=Q′=0 (non-complementary); returning to 00 together leaves the final state uncertain due to delay, so this input must be avoided.', 'R=S=1 では Q=Q′=0（非相補）。同時に 00 へ戻ると遅延差で最終状態が不定になるため、この入力は避ける。', 'R=S=1이면 Q=Q′=0(비상보); 동시에 00으로 돌아오면 지연 차이로 최종 상태가 불확정하므로 이 입력은 피해야 함.',),
          tex: String.raw`R=S=1:\ Q=Q'=0,\quad SR=0\ \text{约束}`,
        },
      ],
      answerTex: String.raw`Q:\ 0,\ 1,\ 1,\ 0,\ 0,\ \text{不定}`,
    },
    {
      title: loc('下降沿 JK 触发器的输出波形', 'Output waveform of a falling-edge JK flip-flop', '立ち下がりエッジ JK フリップフロップの出力波形', '하강 에지 JK 플립플롭의 출력 파형'),
      problem: loc(
        '下降沿触发的 JK 触发器初始 Q=0，7 个时钟脉冲期间各脉冲下降沿前 J、K 依次为：(0,0)、(0,1)、(1,0)、(1,1)、(0,0)、(1,1)、(0,1)。求每次下降沿后的 Q。',
        'A falling-edge JK flip-flop starts at Q=0. Before the falling edges of seven clock pulses, (J,K) are (0,0), (0,1), (1,0), (1,1), (0,0), (1,1), (0,1). Find Q after each falling edge.',
        '立ち下がりエッジ JK フリップフロップの初期状態 Q=0。7 つのクロックパルスの立ち下がり直前の (J,K) が (0,0)、(0,1)、(1,0)、(1,1)、(0,0)、(1,1)、(0,1) のとき、各立ち下がり後の Q を求めよ。',
        '하강 에지 JK 플립플롭의 초기 Q=0. 7개 클록 펄스의 하강 에지 직전 (J,K)가 (0,0), (0,1), (1,0), (1,1), (0,0), (1,1), (0,1)일 때 각 하강 에지 후 Q를 구하라.',
      ),
      steps: [
        {
          text: loc('JK 规则：00 保持、01 置 0、10 置 1、11 翻转；触发器只在 CP 下降沿动作，其余时间保持。', 'JK rules: 00 hold, 01 reset 0, 10 set 1, 11 toggle; the flip-flop acts only on the CP falling edge and holds otherwise.', 'JK 規則：00 保持、01 で 0、10 で 1、11 反転。フリップフロップは CP の立ち下がりでのみ動作し、それ以外は保持。', 'JK 규칙: 00 유지, 01 리셋 0, 10 세트 1, 11 반전; 플립플롭은 CP 하강 에지에서만 동작하고 그 외에는 유지.',),
          tex: String.raw`Q^{n+1}=J\overline{Q^n}+\overline{K}Q^n`,
        },
        {
          text: loc('逐拍推导：保持 0 → 置 0 → 置 1 → 翻转为 0 → 保持 0 → 翻转为 1 → 置 0。', 'Step by step: hold 0 → reset 0 → set 1 → toggle to 0 → hold 0 → toggle to 1 → reset 0.', '順に：保持 0 → 0 にリセット → 1 にセット → 反転して 0 → 保持 0 → 反転して 1 → 0 にリセット。', '순서대로: 유지 0 → 리셋 0 → 세트 1 → 반전 0 → 유지 0 → 반전 1 → 리셋 0.',),
          tex: String.raw`Q=0,0,1,0,0,1,0`,
        },
        {
          text: loc('注意仅在时钟有效沿采样，脉冲高/低电平期间的 J、K 变化不影响输出。', 'Sample only at the active clock edge; J, K changes between edges do not affect Q.', '有効クロックエッジでのみサンプルし、パルス高低レベル期間の J・K 変化は出力に影響しない。', '유효 클록 에지에서만 샘플링하며, 펄스 고/저레벨 동안의 J, K 변화는 출력에 영향 없음.',),
          tex: String.raw`\text{仅在 }CP\downarrow\text{ 时刻更新}`,
        },
      ],
      answerTex: String.raw`Q=0,\ 0,\ 1,\ 0,\ 0,\ 1,\ 0`,
    },
    {
      title: loc('用 D 触发器构成 JK 与 T 触发器', 'Building JK and T flip-flops from a D flip-flop', 'D フリップフロップから JK・T フリップフロップを構成', 'D 플립플롭으로 JK, T 플립플롭 구성'),
      problem: loc(
        '用一个 D 触发器加组合逻辑实现 JK 触发器功能，写出 D 端表达式并说明；若要实现 T 触发器又应如何连接？',
        'Use one D flip-flop plus combinational logic to realize a JK flip-flop. Derive the D input and explain; how would you connect it as a T flip-flop?',
        'D フリップフロップ 1 個と組合せ論理で JK フリッププロップを実現する。D 入力の式と接続を述べ、T フリップフロップにするにはどうするか。',
        'D 플립플롭 1개와 조합 논리로 JK 플립플롭을 구현하라. D 입력 식과 연결을 설명하고, T 플립플롭으로 만들려면 어떻게 연결하는가?',
      ),
      steps: [
        {
          text: loc('D 触发器在 CP 有效沿有 Q(n+1)=D，令它等于 JK 的特性方程。', 'A D flip-flop has Q(n+1)=D on the active CP edge; equate D to the JK characteristic equation.', 'D フリップフロップは有効 CP エッジで Q(n+1)=D。これを JK の特性式に等しくおく。', 'D 플립플롭은 유효 CP 에지에서 Q(n+1)=D; 이를 JK 특성식과 같게 둔다.',),
          tex: String.raw`D=J\overline{Q^n}+\overline{K}Q^n`,
        },
        {
          text: loc('用与门、与非门和或门实现该式；J、K 为输入，Q 与 Q′ 引自触发器输出。', 'Implement with AND, NAND, and OR gates; J, K are inputs and Q, Q′ come from the flip-flop outputs.', 'AND・NAND・OR で実現。J・K が入力、Q・Q′ はフリップフロップ出力から取る。', 'AND, NAND, OR 게이트로 구현; J, K는 입력, Q, Q′는 플립플롭 출력에서 취함.',),
          tex: String.raw`D=(J\cdot\overline{Q^n})+(\overline{K}\cdot Q^n)`,
        },
        {
          text: loc('T 触发器：令 D=T⊕Q(n)；T′ 触发器（J=K=1）则令 D=Q′，即把 Q′ 接回 D。', 'For T: set D=T⊕Q(n); for T′ (J=K=1) set D=Q′, feeding Q′ back to D.', 'T フリップフロップは D=T⊕Q(n)、T′（J=K=1）は D=Q′ として Q′ を D へ帰還。', 'T 플립플롭은 D=T⊕Q(n); T′(J=K=1)는 D=Q′로 Q′를 D에 궤환.',),
          tex: String.raw`D=T\oplus Q^n\ \ (T);\qquad D=\overline{Q^n}\ \ (T')`,
        },
      ],
      answerTex: String.raw`D=J\overline{Q^n}+\overline{K}Q^n,\qquad D=T\oplus Q^n,\qquad D=\overline{Q^n}`,
    },
  ],
  code: [
    {
      title: loc('D 锁存器（电平敏感）', 'D latch (level-sensitive)', 'D ラッチ（レベル敏感）', 'D 래치(레벨 감지)'),
      note: loc('E=1 时透明 Q=D；E=0 时保持。', 'Transparent Q=D when E=1; holds when E=0.', 'E=1 で透明 Q=D、E=0 で保持。', 'E=1이면 투명 Q=D, E=0이면 유지.'),
      code: `module D_latch (Q, D, E);
  output reg Q;
  input D, E;
  always @(E or D)
    if (E) Q <= D;
endmodule`,
    },
    {
      title: loc('带异步低有效复位的上升沿 D 触发器', 'Rising-edge D flip-flop with async active-low reset', '非同期負有効リセット付き立ち上がり D フリップフロップ', '비동기 저레벨 리셋이 있는 상승 에지 D 플립플롭'),
      note: loc('CP 上升沿采样 D；CR=0 立即清零，优先于时钟。', 'CP rising edge samples D; CR=0 clears immediately, overriding the clock.', 'CP 立ち上がりで D をサンプル。CR=0 で即時クリアしクロックより優先。', 'CP 상승 에지에서 D 샘플; CR=0이면 즉시 클리어되어 클록보다 우선.'),
      code: `module DFF_async (Q, D, CP, CR);
  output reg Q;
  input D, CP, CR;
  always @(posedge CP or negedge CR)
    if (!CR) Q <= 1'b0;
    else     Q <= D;
endmodule`,
    },
    {
      title: loc('JK 触发器行为级描述', 'Behavioral JK flip-flop', 'JK フリップフロップの行動記述', 'JK 플립플롭 행위 기술'),
      note: loc('在有效时钟沿按特性方程更新输出。', 'Updates the output at the active clock edge according to the characteristic equation.', '有効クロックエッジで特性式に従い出力を更新。', '유효 클록 에지에서 특성식에 따라 출력 갱신.'),
      code: `module JK_FF (Q, J, K, CP);
  output reg Q;
  input J, K, CP;
  always @(posedge CP)
    Q <= (J & ~Q) | (~K & Q);
endmodule`,
    },
  ],
};

export default lecture;
