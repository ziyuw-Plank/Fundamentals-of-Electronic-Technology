import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 't-flipflop',
  course: 'digital',
  category: 'sequential',
  chapter: 'digital-5',
  order: 33,
  level: 'core',
  name: { zh: 'T 触发器', en: 'T Flip-Flop', ja: 'T フリップフロップ', ko: 'T 플립플롭' },
  alias: { zh: 'T′ 触发器 / 翻转触发器 / 二分频触发器', en: 'Toggle flip-flop / T′ flip-flop / T-type flip-flop', ja: 'トグルフリップフロップ / T′ フリップフロップ / T 形フリップフロップ', ko: '토글 플립플롭 / T′ 플립플롭 / T형 플립플롭' },
  symbol: 't-flipflop',
  tagline: {
    zh: 'T=0 就保持，T=1 就翻转——一个输入决定“要不要变”，是二分频和二进制计数器的心跳。',
    en: 'T = 0 holds, T = 1 toggles: one input decides whether to change, making it the heartbeat of divide-by-2 stages and binary counters.',
    ja: 'T=0 なら保持、T=1 なら反転。変わるかどうかを 1 本の入力で決める、2 分周とバイナリカウンタの心臓です。',
    ko: 'T=0이면 유지, T=1이면 반전. 변할지 말지를 입력 하나로 정하는 2분주와 이진 카운터의 심장입니다.',
  },
  analogy: {
    zh: '把 T 触发器想成酒店前台的一块“翻转牌”：T 是前台是否受理的指示牌，时钟有效沿是顾客到达的铃声。T=0 时前台挂着“暂停办理”，无论铃响多少次牌子都不变；T=1 时每响一次铃，牌子就翻一面（0 变 1 或 1 变 0）。也正因为每来两个时钟才翻回原样，输出频率恰好是时钟的一半。',
    en: 'Think of a T flip-flop as a hotel front-desk sign that flips over. T says whether the desk is open, and the active clock edge is the bell that calls the next guest. With T = 0 the sign reads “closed”: no matter how many times the bell rings, nothing changes. With T = 1 every bell flips the sign (0 to 1 or 1 to 0). Because it takes two clocks to come back to the same face, the output frequency is exactly half the clock frequency.',
    ja: 'T フリップフロップは、ホテルのフロントに置かれた「裏返せる看板」だと考えてください。T は受付をするかどうかの札、クロックの有効エッジはお客さんが来たことを知らせるベルです。T=0 なら「受付停止中」の看板が出ており、ベルが何回鳴っても看板は変わりません。T=1 ならベルのたびに看板が裏返ります（0→1 または 1→0）。もとの面に戻るまでにクロック 2 回かかるので、出力周波数はちょうどクロックの半分になります。',
    ko: 'T 플립플롭은 호텔 프런트에 놓인 ‘뒤집는 안내판’이라고 생각해 보세요. T는 접수 중인지 아닌지를 알리는 표지이고, 클록의 유효 에지는 손님이 도착했음을 알리는 벨입니다. T=0이면 ‘접수 중지’ 안내판이 걸려 있어 벨이 몇 번 울려도 판은 그대로입니다. T=1이면 벨이 울릴 때마다 판이 뒤집힙니다(0→1 또는 1→0). 같은 면으로 돌아오는 데 클록 두 번이 걸리므로 출력 주파수는 클록의 정확히 절반입니다.',
  },
  overview: {
    zh: 'T 触发器（Toggle Flip-Flop）是只有 1 位存储能力的边沿触发时序单元：它在每个有效时钟沿查看输入 T，T=0 时保持原状态，T=1 时把状态取反，特性方程为 $Q^{n+1}=T\\oplus Q^n$。它存在的意义是把“要不要翻转”这件事交给一个控制信号：把 T 恒接 1，它就成了最纯粹的二分频器；把多个 T 触发器级联，并让低位输出去使能高位，就得到二进制计数器。实际 74 系列里没有单独售卖的“T 触发器”芯片，通常用双 JK 触发器 74LS73（或 74HC107），把 J、K 并在一起当作 T 使用；也可以用 D 触发器外加一个异或门，令 $D=T\\oplus Q$ 得到 T 功能。最需要小心的是：它是边沿触发器件，只在有效时钟沿采样，T 必须在建立/保持时间窗口内稳定；同时要先确认芯片是上升沿还是下降沿触发（74LS73 是下降沿），否则画波形会整体错开半个周期。',
    en: 'A T (toggle) flip-flop is an edge-triggered storage element with one bit of state: on each active clock edge it looks at input T, holds its state when T = 0, and inverts its state when T = 1, giving the characteristic equation $Q^{n+1}=T\\oplus Q^n$. Its purpose is to let one control signal decide whether the bit changes: tie T permanently to 1 and you have the purest divide-by-2 stage; chain several T flip-flops and enable each higher stage from the lower outputs and you have a binary counter. The 74 series has no standalone T flip-flop; in practice you use a dual JK flip-flop such as the 74LS73 (or CMOS 74HC107) with J and K tied together as T, or add an XOR gate to a D flip-flop so that $D=T\\oplus Q$. The main caution: it samples only on the active edge, so T must be stable over the setup/hold window, and you must check which edge the part uses (the 74LS73 uses the falling edge) or every timing diagram will be shifted by half a clock period.',
    ja: 'T（トグル）フリップフロップは 1 ビットの状態を持つエッジトリガの記憶素子です。有効なクロックエッジごとに入力 T を見て、T=0 なら状態を保持し、T=1 なら状態を反転します。特性方程式は $Q^{n+1}=T\\oplus Q^n$ です。存在意義は「変わるかどうか」を 1 本の制御信号に委ねることです。T を 1 に固定すれば最も純粋な 2 分周段になり、複数の T フリップフロップを連ねて下位の出力で上位をイネーブルすればバイナリカウンタになります。74 シリーズには単独の T フリップフロップはなく、実際にはデュアル JK フリップフロップ 74LS73（または CMOS の 74HC107）の J と K をまとめて T として使うか、D フリップフロップに XOR ゲートを足して $D=T\\oplus Q$ とします。注意点は、有効エッジでしかサンプルしないので T がセットアップ／ホールド時間の窓で安定している必要があること、そして立ち上がり／立ち下がりのどちらで動作するかを確認することです（74LS73 は立ち下がりエッジ）。ここを間違えると波形が半周期ずれます。',
    ko: 'T(토글) 플립플롭은 1비트 상태를 가진 에지 트리거 저장 소자입니다. 유효 클록 에지마다 입력 T를 보고, T=0이면 상태를 유지하고 T=1이면 상태를 반전하며, 특성 방정식은 $Q^{n+1}=T\\oplus Q^n$입니다. 존재 이유는 ‘변할지 말지’를 제어 신호 하나에 맡기는 데 있습니다. T를 항상 1에 묶으면 가장 순수한 2분주 단이 되고, T 플립플롭 여러 개를 연결해 하위 출력으로 상위 단을 인에이블하면 이진 카운터가 됩니다. 74 시리즈에는 단독 T 플립플롭 칩이 없어서, 실제로는 듀얼 JK 플립플롭 74LS73(또는 CMOS 74HC107)의 J와 K를 묶어 T로 쓰거나, D 플립플롭에 XOR 게이트를 붙여 $D=T\\oplus Q$로 만듭니다. 주의할 점은 유효 에지에서만 샘플링하므로 T가 셋업/홀드 시간 창에서 안정적이어야 하고, 칩이 상승 에지인지 하강 에지인지 확인해야 한다는 것입니다(74LS73은 하강 에지). 이를 놓치면 타이밍 그림이 반 주기씩 어긋납니다.',
  },
  principle: [
    {
      title: { zh: '① 要解决的问题：让“翻转”成为一条合法指令', en: '① The problem: make “toggle” a legal one-bit command', ja: '① 解決したいこと：「反転」を正当な 1 ビット命令にする', ko: '① 해결할 문제: ‘반전’을 합법적인 1비트 명령으로 만들기' },
      text: {
        zh: '普通的 D 触发器只会“照抄”输入（$Q^{n+1}=D$），SR 锁存器又把 $S=R=1$ 列为禁止。计数器却需要另一种行为：这一拍到底动不动，取决于当前状态和外部命令。T 触发器把命令浓缩成一位 T：T=0 时输出保持，T=1 时输出取反。把这两种情况写成真值表——(T, $Q^n$) 为 00→0、01→1、10→1、11→0——立刻发现它就是异或：$Q^{n+1}=T\\oplus Q^n=T\\overline{Q^n}+\\overline{T}Q^n$。注意次态同时依赖 T 和现态 $Q^n$，这种“输出反馈回输入”正是时序电路与组合逻辑最根本的区别。',
        en: 'A plain D flip-flop merely copies its input ($Q^{n+1}=D$), and an SR latch forbids $S=R=1$. A counter needs something else: whether the bit moves this cycle depends on both its present state and an external command. The T flip-flop compresses that command into one bit T: T = 0 holds the output, T = 1 inverts it. Writing the truth table for (T, $Q^n$) gives 00→0, 01→1, 10→1, 11→0, which is exactly XOR: $Q^{n+1}=T\\oplus Q^n=T\\overline{Q^n}+\\overline{T}Q^n$. The next state depends on both T and the present state $Q^n$ — that feedback is what separates sequential logic from combinational logic.',
        ja: 'ふつうの D フリップフロップは入力をそのまま写すだけ（$Q^{n+1}=D$）で、SR ラッチは $S=R=1$ を禁止しています。しかしカウンタには別の振る舞いが必要です。このクロックで状態が動くかどうかは、現在の状態と外部命令の両方で決まります。T フリップフロップは命令を 1 ビットの T に凝縮します。T=0 なら出力を保持し、T=1 なら反転します。(T, $Q^n$) の真理値表を書くと 00→0、01→1、10→1、11→0 となり、これはまさに排他的論理和です：$Q^{n+1}=T\\oplus Q^n=T\\overline{Q^n}+\\overline{T}Q^n$。次状態が T と現在の状態 $Q^n$ の両方に依存する点が、組合せ論理との決定的な違いです。',
        ko: '일반 D 플립플롭은 입력을 그대로 베낄 뿐이고($Q^{n+1}=D$), SR 래치는 $S=R=1$을 금지합니다. 그런데 카운터에는 다른 동작이 필요합니다. 이번 클록에 상태가 움직일지 말지가 현재 상태와 외부 명령에 함께 달려 있지요. T 플립플롭은 명령을 1비트 T로 압축합니다. T=0이면 출력을 유지하고, T=1이면 반전합니다. (T, $Q^n$)의 진리표를 쓰면 00→0, 01→1, 10→1, 11→0이 되어 정확히 배타적 논리합입니다. $Q^{n+1}=T\\oplus Q^n=T\\overline{Q^n}+\\overline{T}Q^n$입니다. 다음 상태가 T와 현재 상태 $Q^n$에 함께 의존한다는 점, 즉 출력이 입력으로 되돌아오는 점이 순서 논리와 조합 논리의 근본적인 차이입니다.',
      },
    },
    {
      title: { zh: '② 边沿触发：只在时钟沿“看一眼”T', en: '② Edge triggering: T is read only at the clock edge', ja: '② エッジトリガ：クロックエッジでだけ T を読む', ko: '② 에지 트리거: 클록 에지에서만 T를 본다' },
      text: {
        zh: '触发器的状态只在有效时钟沿（上升沿或下降沿）更新：沿到来前瞬间的 T 决定次态，沿之后 T 再怎么变都要等到下一个有效沿才生效；输出在传输延迟 $t_{pd}$ 后改变。若从 0 开始、每次有效沿时 T 都等于 1，则波形为 Q：0→1→0→1→…，每个时钟周期只翻转一次，输出周期是时钟周期的 2 倍。74LS73 和 74HC107 都是下降沿触发，画波形时要在 CP 的下降沿处对齐；如果沿用“上升沿触发”的习惯，整张图会错开半个周期。T 在时钟沿附近必须满足建立时间 $t_{su}$ 和保持时间 $t_h$，否则可能进入亚稳态。',
        en: 'The state updates only on the active clock edge (rising or falling): T just before the edge decides the next state, and any later change in T must wait for the next active edge; the output changes after the propagation delay $t_{pd}$. Starting from 0 with T = 1 at every active edge, Q runs 0→1→0→1→…, flipping once per clock period, so the output period is twice the clock period. Both the 74LS73 and 74HC107 use the falling edge, so align waveforms to falling edges of CP; drawing them on rising edges shifts the whole trace by half a period. T must meet the setup time $t_{su}$ and hold time $t_h$ around the clock edge, or the flip-flop can go metastable.',
        ja: '状態は有効なクロックエッジ（立ち上がりまたは立ち下がり）でのみ更新されます。エッジ直前の T が次状態を決め、エッジ後に T が変化しても次の有効エッジまで反映されません。出力は伝搬遅延 $t_{pd}$ の後に変わります。0 から始めて毎回の有効エッジで T=1 なら、Q は 0→1→0→1→… と 1 クロック周期に 1 回反転し、出力周期はクロック周期の 2 倍になります。74LS73 と 74HC107 は立ち下がりエッジ動作なので、波形は CP の立ち下がりに合わせて描きます。立ち上がり基準のまま描くと全体が半周期ずれます。T はクロックエッジの前後でセットアップ時間 $t_{su}$ とホールド時間 $t_h$ を満たす必要があり、守らないとメタステータブル状態に入ることがあります。',
        ko: '상태는 유효 클록 에지(상승 또는 하강)에서만 갱신됩니다. 에지 직전의 T가 다음 상태를 정하고, 에지 뒤에 T가 변해도 다음 유효 에지까지 기다려야 반영됩니다. 출력은 전파 지연 $t_{pd}$ 뒤에 변합니다. 0에서 시작해 매 유효 에지마다 T=1이면 Q는 0→1→0→1→…로 클록 주기마다 한 번씩 반전하며, 출력 주기는 클록 주기의 2배가 됩니다. 74LS73과 74HC107은 하강 에지에서 동작하므로 파형은 CP의 하강 에지에 맞춰 그립니다. 상승 에지 기준으로 그리면 전체가 반 주기 어긋납니다. T는 클록 에지 앞뒤에서 셋업 시간 $t_{su}$와 홀드 시간 $t_h$를 만족해야 하며, 지키지 않으면 메타스테이블 상태에 빠질 수 있습니다.',
      },
    },
    {
      title: { zh: '③ 二分频与二进制计数：翻转的“多米诺骨牌”', en: '③ Divide-by-2 and binary counting: toggling like dominoes', ja: '③ 2 分周とバイナリ計数：ドミノ倒しのように反転する', ko: '③ 2분주와 이진 계수: 도미노처럼 뒤집히기' },
      text: {
        zh: '把 T 恒接 1（称为 T′ 触发器），每来一个有效时钟沿 Q 就翻转一次，输出周期是时钟的 2 倍、频率是时钟的 $1/2$：这就是二分频。多位级联时有两种接法：异步（行波）把低位 Q 当作高位的时钟，结构最简单，但延迟逐级累加；同步（推荐）让所有触发器共用 CP，并令 $T_0=1$、$T_1=Q_0$、$T_2=Q_1Q_0$，只有低位全为 1 时高位才翻转。以 3 位同步加法计数器为例，$Q_2Q_1Q_0$ 从 000 依次走到 111 再回到 000，共 $2^3=8$ 个状态，$Q_0$、$Q_1$、$Q_2$ 分别是时钟的 2、4、8 分频，计数容量为 8。',
        en: 'Tie T permanently to 1 (a T′ flip-flop) and Q flips on every active clock edge: the output period is twice the clock period and its frequency is $1/2$ of the clock — divide-by-2. For multiple bits there are two wirings. Asynchronous (ripple) counters clock each higher stage from the lower Q: simplest, but delays accumulate. Synchronous counters (preferred) share one CP and use $T_0=1$, $T_1=Q_0$, $T_2=Q_1Q_0$, so a stage flips only when all lower bits are 1. In a 3-bit synchronous up counter, $Q_2Q_1Q_0$ walks 000→001→…→111→000, giving $2^3=8$ states; $Q_0$, $Q_1$, and $Q_2$ are the clock divided by 2, 4, and 8, and the count modulus is 8.',
        ja: 'T を 1 に固定すると（T′ フリップフロップ）、有効なクロックエッジのたびに Q が反転します。出力周期はクロックの 2 倍、周波数はクロックの $1/2$ で、これが 2 分周です。多ビットでは接続が 2 通りあります。非同期（リップル）は下位の Q を上位のクロックにする方式で最も簡単ですが、遅延が段ごとに積み重なります。同期方式（推奨）は全段が CP を共有し、$T_0=1$、$T_1=Q_0$、$T_2=Q_1Q_0$ として、下位ビットがすべて 1 のときだけ上位が反転します。3 ビット同期アップカウンタでは $Q_2Q_1Q_0$ が 000→001→…→111→000 と進み、$2^3=8$ 状態です。$Q_0$、$Q_1$、$Q_2$ はそれぞれクロックの 2、4、8 分周になり、計数モジュラスは 8 です。',
        ko: 'T를 항상 1에 묶으면(T′ 플립플롭) 유효 클록 에지마다 Q가 반전합니다. 출력 주기는 클록의 2배, 주파수는 클록의 $1/2$이며 이것이 2분주입니다. 여러 비트를 연결하는 방법은 두 가지입니다. 비동기(리플) 방식은 하위 Q를 상위의 클록으로 쓰는 방법으로 가장 간단하지만 지연이 단마다 누적됩니다. 동기 방식(권장)은 모든 단이 CP를 공유하고 $T_0=1$, $T_1=Q_0$, $T_2=Q_1Q_0$로 두어, 하위 비트가 모두 1일 때만 상위가 반전하게 합니다. 3비트 동기 업 카운터에서 $Q_2Q_1Q_0$는 000→001→…→111→000으로 진행해 $2^3=8$개 상태를 가집니다. $Q_0$, $Q_1$, $Q_2$는 각각 클록의 2, 4, 8분주가 되고 계수 모듈러스는 8입니다.',
      },
    },
    {
      title: { zh: '④ 用 JK 或 D 触发器“拼”出 T 功能', en: '④ Building T from a JK or D flip-flop', ja: '④ JK や D フリップフロップから T 機能を作る', ko: '④ JK 또는 D 플립플롭으로 T 기능 만들기' },
      text: {
        zh: 'JK 触发器令 $J=K=T$：当 T=1 时 J=K=1，正好执行翻转；当 T=0 时 J=K=0，正好保持。代入特性方程得 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n=T\\overline{Q^n}+\\overline{T}Q^n=T\\oplus Q^n$。用 D 触发器则需要一个异或门：令 $D=T\\oplus Q^n$，T=0 时 $D=Q^n$（保持），T=1 时 $D=\\overline{Q^n}$（翻转）。反过来，若题目给了 T 触发器要改成别的功能，记住 T→JK 就是 $J=K=T$，T→D 就是 $D=T\\oplus Q^n$；而 T 触发器转成 T′ 触发器只需把 T 接 1。74LS73 内部是 JK 结构，所以把某一路的 J、K 两脚连在一起作为 T，是最常见的 T 触发器实现。',
        en: 'With a JK flip-flop set $J=K=T$: T = 1 gives J = K = 1, which toggles, and T = 0 gives J = K = 0, which holds. Substituting into the characteristic equation yields $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n=T\\overline{Q^n}+\\overline{T}Q^n=T\\oplus Q^n$. With a D flip-flop you need one XOR gate: set $D=T\\oplus Q^n$; T = 0 gives $D=Q^n$ (hold) and T = 1 gives $D=\\overline{Q^n}$ (toggle). Going the other way, T→JK is simply $J=K=T$ and T→D is $D=T\\oplus Q^n$; tying T to 1 turns any T flip-flop into a T′ flip-flop. Because the 74LS73 is internally JK, strapping its J and K pins together as T is the standard way to get a T flip-flop.',
        ja: 'JK フリップフロップでは $J=K=T$ とします。T=1 なら J=K=1 で反転、T=0 なら J=K=0 で保持となり、特性方程式に代入すると $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n=T\\overline{Q^n}+\\overline{T}Q^n=T\\oplus Q^n$ です。D フリップフロップなら XOR ゲートを 1 個使い、$D=T\\oplus Q^n$ とします。T=0 なら $D=Q^n$（保持）、T=1 なら $D=\\overline{Q^n}$（反転）です。逆に T フリップフロップから他の機能を作るときは、T→JK が $J=K=T$、T→D が $D=T\\oplus Q^n$、T′ フリップフロップは T を 1 に固定するだけです。74LS73 は内部が JK 構造なので、J と K のピンをまとめて T にするのが最も一般的な T フリップフロップの作り方です。',
        ko: 'JK 플립플롭에서는 $J=K=T$로 두면 됩니다. T=1이면 J=K=1이 되어 반전하고, T=0이면 J=K=0이 되어 유지됩니다. 특성 방정식에 대입하면 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n=T\\overline{Q^n}+\\overline{T}Q^n=T\\oplus Q^n$입니다. D 플립플롭으로는 XOR 게이트 하나가 필요하며 $D=T\\oplus Q^n$로 둡니다. T=0이면 $D=Q^n$(유지), T=1이면 $D=\\overline{Q^n}$(반전)입니다. 반대로 T 플립플롭을 다른 기능으로 바꿀 때는 T→JK가 $J=K=T$, T→D가 $D=T\\oplus Q^n$이고, T′ 플립플롭은 T를 1에 묶기만 하면 됩니다. 74LS73은 내부가 JK 구조이므로 J와 K 핀을 묶어 T로 쓰는 것이 가장 흔한 T 플립플롭 구현입니다.',
      },
    },
    {
      title: { zh: '⑤ 实物芯片：74LS73/74HC107 的下降沿与异步清零', en: '⑤ Real parts: falling edge and asynchronous clear on the 74LS73/74HC107', ja: '⑤ 実物の IC：74LS73／74HC107 の立ち下がりエッジと非同期クリア', ko: '⑤ 실제 칩: 74LS73/74HC107의 하강 에지와 비동기 클리어' },
      text: {
        zh: '74LS73 是双路下降沿触发 JK 触发器，带低有效异步清零 $CLR′$，没有异步预置；CMOS 的 74HC107 也是双路下降沿 JK 加清零。正常计数时 $CLR′$ 必须接高电平，一旦它为 0，不论时钟和 J、K 如何，输出立即清零；若悬空，TTL 输入可能被当作高电平但极易拾取噪声，CMOS 输入更会随机翻转。还要注意它不是“专用 T 触发器”：把 J、K 短接作为 T 后，触发沿是 CP 的下降沿。例如初态 Q=0，T 在 3 个 CP 下降沿时都为 1，则 Q 依次变为 1、0、1，而不是在上升沿翻转。需要预置初态时可选带 $PRE′$ 的 74LS112，或另加置数逻辑。',
        en: 'The 74LS73 is a dual negative-edge-triggered JK flip-flop with an active-low asynchronous clear $CLR′$ and no asynchronous preset; the CMOS 74HC107 is likewise a dual negative-edge JK flip-flop with clear. In normal operation $CLR′$ must be tied high: the moment it goes low, the outputs clear regardless of the clock and J/K. Leaving it floating is risky — a TTL input may drift high but picks up noise easily, and a CMOS input can toggle randomly. Remember too that this is not a dedicated T flip-flop: once J and K are strapped together as T, the active edge is the falling edge of CP. For example, starting from Q = 0 with T = 1 at three falling edges of CP, Q becomes 1, 0, 1 in that order, changing on falling edges rather than rising ones. If you need to preset a starting state, use a 74LS112 (which has $PRE′$) or add set logic.',
        ja: '74LS73 は立ち下がりエッジ動作の JK フリップフロップ 2 回路入りで、アクティブ Low の非同期クリア $CLR′$ を持ち、非同期プリセットはありません。CMOS の 74HC107 も同様にクリア付きのデュアル JK フリップフロップです。通常動作では $CLR′$ をハイに固定します。0 になった瞬間、クロックや J・K に関係なく出力がクリアされます。未接続にすると TTL 入力はハイと見なされてもノイズを拾いやすく、CMOS 入力はランダムに反転し得ます。またこれは専用の T フリップフロップではないので、J と K をまとめて T にすると有効エッジは CP の立ち下がりになります。例えば Q=0 から、CP の 3 回の立ち下がりで T=1 なら、Q は 1、0、1 と変化し、立ち上がりでは変わりません。初期状態をセットしたい場合は $PRE′$ 付きの 74LS112 を使うか、セット論理を追加します。',
        ko: '74LS73은 하강 에지에서 동작하는 JK 플립플롭 2회로가 들어 있고 액티브 로우 비동기 클리어 $CLR′$가 있으며 비동기 프리셋은 없습니다. CMOS 74HC107도 클리어가 있는 듀얼 하강 에지 JK 플립플롭입니다. 정상 동작에서는 $CLR′$를 하이로 묶어야 합니다. 0이 되는 순간 클록과 J, K에 관계없이 출력이 클리어됩니다. 이를 떠 있게 두면 TTL 입력은 하이로 치우쳐도 노이즈를 잘 타고, CMOS 입력은 무작위로 뒤집힐 수 있습니다. 또한 전용 T 플립플롭이 아니므로 J와 K를 묶어 T로 만들면 유효 에지는 CP의 하강 에지입니다. 예를 들어 Q=0에서 CP의 하강 에지 세 번 모두 T=1이면 Q는 1, 0, 1 순으로 변하며 상승 에지에서는 변하지 않습니다. 초기 상태를 프리셋하려면 $PRE′$가 있는 74LS112를 쓰거나 세트 논리를 추가하세요.',
      },
    },
    {
      title: { zh: '⑥ 放进大系统：受控计数器与分频链', en: '⑥ In a larger system: controlled counters and divider chains', ja: '⑥ 大きなシステムへ：制御付きカウンタと分周チェーン', ko: '⑥ 큰 시스템 속으로: 제어 카운터와 분주 사슬' },
      text: {
        zh: '在同步时序电路中，T 触发器最常作为“受控翻转位”出现：先写出每个触发器的驱动方程 $T_i=f(\\text{输入}, Q)$，再代入 $Q_i^{n+1}=T_i\\oplus Q_i^n$ 就能得到状态方程。例如两个 T 触发器共用时钟，令 $T_0=A$、$T_1=AQ_0$，输出 $Y=AQ_1Q_0$：当 A=0 时 $T_0=T_1=0$，状态保持；当 A=1 时状态按 00→01→10→11→00 循环，是带计数使能 A 的模 4 加法计数器，Y 是进位输出。工程中这类结构还用于时钟分频链（每级 2 分频）、事件计数、奇偶校验位生成和需要“按使能翻转”的状态机；74LS160 等同步计数器内部也正是依靠 T 型翻转行为实现逐位进位。',
        en: 'In synchronous sequential circuits the T flip-flop usually appears as a controlled toggle bit: write each flip-flop’s drive equation $T_i=f(\\text{inputs}, Q)$, then substitute into $Q_i^{n+1}=T_i\\oplus Q_i^n$ to obtain the state equations. For example, take two T flip-flops on a common clock with $T_0=A$, $T_1=AQ_0$, and output $Y=AQ_1Q_0$: when A = 0, $T_0=T_1=0$ and the state holds; when A = 1, the state cycles 00→01→10→11→00, a modulo-4 up counter with count enable A and carry output Y. In practice the same idea builds clock-divider chains (each stage divides by 2), event counters, parity generators, and state machines that toggle only when enabled; synchronous counters such as the 74LS160 also rely internally on toggle-type behavior for stage-by-stage carries.',
        ja: '同期順序回路では、T フリップフロップは「制御付きトグルビット」としてよく現れます。各フリップフロップの駆動方程式 $T_i=f(\\text{inputs}, Q)$ を書き、$Q_i^{n+1}=T_i\\oplus Q_i^n$ に代入すれば状態方程式が得られます。例えば共通クロックの T フリップフロップ 2 個で $T_0=A$、$T_1=AQ_0$、出力 $Y=AQ_1Q_0$ とします。A=0 なら $T_0=T_1=0$ で状態は保持され、A=1 なら 00→01→10→11→00 と循環します。これは計数イネーブル A と桁上げ出力 Y を持つモジュロ 4 アップカウンタです。実務では同じ考え方でクロック分周チェーン（各段が 2 分周）、イベントカウンタ、パリティ生成、イネーブル時だけ反転する状態機械を作ります。74LS160 などの同期カウンタも内部ではトグル動作を利用して桁上げを実現しています。',
        ko: '동기 순서 회로에서 T 플립플롭은 주로 ‘제어된 토글 비트’로 등장합니다. 각 플립플롭의 구동 방정식 $T_i=f(\\text{inputs}, Q)$를 쓰고 $Q_i^{n+1}=T_i\\oplus Q_i^n$에 대입하면 상태 방정식을 얻습니다. 예를 들어 공통 클록을 쓰는 T 플립플롭 두 개에서 $T_0=A$, $T_1=AQ_0$, 출력 $Y=AQ_1Q_0$로 두면, A=0일 때 $T_0=T_1=0$이라 상태가 유지되고, A=1일 때는 00→01→10→11→00으로 순환해 계수 인에이블 A와 캐리 출력 Y를 가진 모듈로-4 업 카운터가 됩니다. 실무에서도 같은 원리로 클록 분주 사슬(단마다 2분주), 이벤트 카운터, 패리티 생성, 인에이블될 때만 반전하는 상태 기계를 만듭니다. 74LS160 같은 동기 카운터도 내부적으로 토글 동작을 이용해 자리올림을 구현합니다.',
      },
    },
  ],
  pins: [
    {
      name: 'CLK',
      role: {
        zh: '时钟输入（也写作 CP）：74LS73/74HC107 为下降沿触发，只有下降沿到来时才会根据 J、K（或 T）更新状态；其余时间即使输入变化，输出也保持不变。',
        en: 'Clock input (also written CP): the 74LS73/74HC107 triggers on the falling edge, updating from J and K (or T) only when that edge arrives; at other times the output ignores input changes.',
        ja: 'クロック入力（CP とも書きます）。74LS73／74HC107 は立ち下がりエッジ動作で、そのエッジが来たときだけ J・K（または T）に従って状態を更新します。それ以外の時間は入力が変わっても出力は変わりません。',
        ko: '클록 입력(CP라고도 씀). 74LS73/74HC107은 하강 에지에서 동작하며, 그 에지가 왔을 때만 J, K(또는 T)에 따라 상태를 갱신합니다. 그 밖의 시간에는 입력이 변해도 출력이 변하지 않습니다.',
      },
    },
    {
      name: 'CLR′',
      role: {
        zh: '异步清零（低有效）：为 0 时立刻令 Q=0、Q′=1，优先级高于时钟和 J、K；正常计数时必须接高电平，不能悬空。',
        en: 'Asynchronous clear (active low): when 0 it forces Q = 0 and Q′ = 1 immediately, over the clock and J/K; tie it high for normal counting and never leave it floating.',
        ja: '非同期クリア（アクティブ Low）。0 のときはクロックや J・K より優先して即座に Q=0、Q′=1 にします。通常の計数ではハイに固定し、未接続にしてはいけません。',
        ko: '비동기 클리어(액티브 로우). 0이면 클록과 J, K보다 우선해 즉시 Q=0, Q′=1로 만듭니다. 정상 계수 시에는 하이로 묶고 떠 있게 두면 안 됩니다.',
      },
    },
    {
      name: 'J, K',
      role: {
        zh: 'JK 触发器的置位/复位控制端（74LS73 每路各有一对）：J=1,K=0 置 1；J=0,K=1 清 0；J=K=0 保持；J=K=1 翻转。构成 T 触发器时把 J、K 短接起来作为 T。',
        en: 'Set/reset controls of the JK flip-flop (one pair per channel on the 74LS73): J = 1, K = 0 sets to 1; J = 0, K = 1 clears to 0; J = K = 0 holds; J = K = 1 toggles. To make a T flip-flop, strap J and K together as T.',
        ja: 'JK フリップフロップのセット／リセット制御入力（74LS73 は各回路に 1 対）。J=1、K=0 で 1 にセット、J=0、K=1 で 0 にリセット、J=K=0 で保持、J=K=1 で反転します。T フリップフロップにするには J と K を短絡して T とします。',
        ko: 'JK 플립플롭의 세트/리셋 제어 입력(74LS73은 회로마다 한 쌍). J=1, K=0이면 1로 세트, J=0, K=1이면 0으로 리셋, J=K=0이면 유지, J=K=1이면 반전합니다. T 플립플롭으로 만들려면 J와 K를 묶어 T로 씁니다.',
      },
    },
    {
      name: 'T',
      role: {
        zh: '概念上的翻转控制端（74LS73 上并没有单独的 T 脚）：由 J=K=T 得到。T=0 时保持，T=1 时每个有效时钟沿翻转一次；T 恒为 1 就是 T′ 触发器。',
        en: 'The conceptual toggle control (there is no separate T pin on the 74LS73): formed by J = K = T. T = 0 holds, T = 1 flips once per active clock edge; T tied permanently to 1 gives a T′ flip-flop.',
        ja: '概念上のトグル制御入力（74LS73 に独立した T ピンはありません）。J=K=T として作ります。T=0 で保持、T=1 で有効クロックエッジごとに 1 回反転し、T を 1 に固定すれば T′ フリップフロップです。',
        ko: '개념상의 토글 제어 입력(74LS73에는 별도의 T 핀이 없음). J=K=T로 만듭니다. T=0이면 유지, T=1이면 유효 클록 에지마다 한 번 반전하며, T를 항상 1로 두면 T′ 플립플롭이 됩니다.',
      },
    },
    {
      name: 'Q',
      role: {
        zh: '状态输出：保存 1 位二进制；T=1 时每个有效沿取反，T=0 时保持。作为分频输出时，其频率为时钟的 1/2（T=1 时）。',
        en: 'State output holding one bit: it inverts on each active edge while T = 1 and holds while T = 0. Used as a divider output with T = 1, its frequency is one half of the clock.',
        ja: '1 ビットを保持する状態出力。T=1 のとき有効エッジごとに反転し、T=0 のとき保持します。T=1 で分周出力として使うと周波数はクロックの 1/2 です。',
        ko: '1비트를 저장하는 상태 출력. T=1이면 유효 에지마다 반전하고 T=0이면 유지합니다. T=1로 분주 출력으로 쓰면 주파수는 클록의 1/2입니다.',
      },
    },
    {
      name: 'Q′',
      role: {
        zh: '互补输出（Q 的反相）：与 Q 永远相反；做 D=T⊕Q 转换、差分驱动或需要反相状态时使用。',
        en: 'Complementary output (inverted Q): always the opposite of Q; used for the D = T⊕Q conversion, differential drive, or whenever the inverted state is needed.',
        ja: '相補出力（Q の反転）。常に Q と反対の値で、D=T⊕Q への変換や差動駆動、反転状態が必要なときに使います。',
        ko: '상보 출력(Q의 반전). 항상 Q와 반대 값이며, D=T⊕Q 변환이나 차동 구동, 반전 상태가 필요할 때 씁니다.',
      },
    },
    {
      name: 'VCC',
      role: {
        zh: '电源正极：74LS73 接 +5 V（±5%），74HC107 接 2～6 V（典型 5 V）；引脚附近应加 0.1 μF 去耦电容。',
        en: 'Positive supply: +5 V (±5%) for the 74LS73 and 2–6 V (5 V typical) for the 74HC107; place a 0.1 μF decoupling capacitor near the pin.',
        ja: '電源のプラス側。74LS73 は +5 V（±5%）、74HC107 は 2〜6 V（通常 5 V）です。ピンの近くに 0.1 μF のデカップリングコンデンサを置きます。',
        ko: '전원 플러스. 74LS73은 +5 V(±5%), 74HC107은 2~6 V(보통 5 V)입니다. 핀 가까이에 0.1 μF 디커플링 커패시터를 두세요.',
      },
    },
    {
      name: 'GND',
      role: {
        zh: '电源地：0 V 参考点，所有输入逻辑电平都以它为基准。',
        en: 'Ground: the 0 V reference against which all input logic levels are measured.',
        ja: 'グラウンド。すべての入力論理レベルの基準となる 0 V です。',
        ko: '접지. 모든 입력 논리 레벨의 기준이 되는 0 V입니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '逻辑功能', en: 'Logic function', ja: '論理機能', ko: '논리 기능' },
      value: { zh: 'T=0 保持、T=1 翻转；$Q^{n+1}=T\\oplus Q^n$；T 恒 1 时为二分频（T′ 触发器）', en: 'T = 0 hold, T = 1 toggle; $Q^{n+1}=T\\oplus Q^n$; divide-by-2 when T is tied to 1 (T′ flip-flop)', ja: 'T=0 保持、T=1 反転、$Q^{n+1}=T\\oplus Q^n$。T を 1 に固定すると 2 分周（T′ フリップフロップ）', ko: 'T=0 유지, T=1 반전, $Q^{n+1}=T\\oplus Q^n$. T를 1에 묶으면 2분주(T′ 플립플롭)' },
    },
    {
      label: { zh: '典型器件', en: 'Typical devices', ja: '代表的なデバイス', ko: '대표 소자' },
      value: { zh: '74LS73A（双 JK，J=K=T 使用）、74HC107；74 系列无单独 T 触发器芯片', en: '74LS73A (dual JK, used with J = K = T), 74HC107; the 74 series has no standalone T flip-flop IC', ja: '74LS73A（デュアル JK、J=K=T で使用）、74HC107。74 シリーズに単独の T フリップフロップ IC はありません', ko: '74LS73A(듀얼 JK, J=K=T로 사용), 74HC107. 74 시리즈에는 단독 T 플립플롭 칩이 없습니다' },
    },
    {
      label: { zh: '电源电压', en: 'Supply voltage', ja: '電源電圧', ko: '전원 전압' },
      value: { zh: '74LS73：5 V ±5%（4.75～5.25 V）；74HC107：2～6 V（典型 5 V）', en: '74LS73: 5 V ±5% (4.75–5.25 V); 74HC107: 2–6 V (5 V typical)', ja: '74LS73：5 V ±5%（4.75〜5.25 V）、74HC107：2〜6 V（通常 5 V）', ko: '74LS73: 5 V ±5%(4.75~5.25 V), 74HC107: 2~6 V(보통 5 V)' },
    },
    {
      label: { zh: '最高时钟频率', en: 'Maximum clock frequency', ja: '最大クロック周波数', ko: '최대 클록 주파수' },
      value: { zh: '约 30 MHz 量级（74LS73A，5 V）', en: 'Roughly 30 MHz class (74LS73A at 5 V)', ja: '約 30 MHz 級（74LS73A、5 V）', ko: '약 30 MHz급(74LS73A, 5 V)' },
    },
    {
      label: { zh: '时钟到输出延迟 tpd', en: 'Clock-to-output delay tpd', ja: 'クロックから出力までの遅延 tpd', ko: '클록-출력 지연 tpd' },
      value: { zh: '约 15～20 ns 量级（74LS73A，5 V，CL = 15 pF）', en: 'About 15–20 ns class (74LS73A at 5 V, CL = 15 pF)', ja: '約 15〜20 ns 級（74LS73A、5 V、CL = 15 pF）', ko: '약 15~20 ns급(74LS73A, 5 V, CL = 15 pF)' },
    },
    {
      label: { zh: '封装与触发沿', en: 'Package and active edge', ja: 'パッケージと有効エッジ', ko: '패키지와 유효 에지' },
      value: { zh: 'DIP-14 / SO-14（双路，含异步清零 CLR′）；下降沿触发', en: 'DIP-14 / SO-14 (dual, with asynchronous clear CLR′); falling-edge triggered', ja: 'DIP-14 / SO-14（2 回路、非同期クリア CLR′ 付き）、立ち下がりエッジ動作', ko: 'DIP-14 / SO-14(2회로, 비동기 클리어 CLR′ 포함), 하강 에지 동작' },
    },
  ],
  formulas: [
    {
      title: { zh: 'T 触发器特性方程', en: 'T flip-flop characteristic equation', ja: 'T フリップフロップの特性方程式', ko: 'T 플립플롭 특성 방정식' },
      tex: String.raw`Q^{n+1}=T\oplus Q^n=T\overline{Q^n}+\overline{T}Q^n`,
      note: {
        zh: 'T=0 时次态等于现态（保持）；T=1 时次态等于现态的相反（翻转）。次态永远依赖现态 $Q^n$，不要写成 $Q^{n+1}=T$。',
        en: 'T = 0 makes the next state equal the present state (hold); T = 1 inverts it (toggle). The next state always depends on $Q^n$, so never write $Q^{n+1}=T$.',
        ja: 'T=0 なら次状態は現在状態と同じ（保持）、T=1 ならその反転（反転）です。次状態は常に現在状態 $Q^n$ に依存するので、$Q^{n+1}=T$ と書いてはいけません。',
        ko: 'T=0이면 다음 상태가 현재 상태와 같고(유지), T=1이면 그 반대(반전)입니다. 다음 상태는 항상 현재 상태 $Q^n$에 의존하므로 $Q^{n+1}=T$로 쓰면 안 됩니다.',
      },
    },
    {
      title: { zh: '二分频与 n 级分频', en: 'Divide-by-2 and n-stage division', ja: '2 分周と n 段分周', ko: '2분주와 n단 분주' },
      tex: String.raw`T=1:\quad f_Q=\frac{f_{CP}}{2},\qquad n\ \text{stages}:\quad f_{Q_{n-1}}=\frac{f_{CP}}{2^n}`,
      note: {
        zh: 'T 恒为 1 时每个有效时钟沿翻转一次；n 个 T′ 触发器（同步或行波）级联可实现 $2^n$ 分频，并给出 $2^n$ 个计数状态。',
        en: 'With T tied to 1, Q flips once per active clock edge; n cascaded T′ flip-flops (synchronous or ripple) divide by $2^n$ and provide $2^n$ count states.',
        ja: 'T を 1 に固定すると有効クロックエッジごとに 1 回反転します。n 個の T′ フリップフロップを（同期でもリップルでも）連ねると $2^n$ 分周になり、$2^n$ 個の計数状態が得られます。',
        ko: 'T를 1에 묶으면 유효 클록 에지마다 한 번 반전합니다. T′ 플립플롭 n개를 (동기든 리플이든) 연결하면 $2^n$분주가 되고 $2^n$개 계수 상태를 얻습니다.',
      },
    },
    {
      title: { zh: '用 JK 触发器实现 T', en: 'T function from a JK flip-flop', ja: 'JK フリップフロップで T 機能を実現', ko: 'JK 플립플롭으로 T 기능 구현' },
      tex: String.raw`J=K=T\ \Longrightarrow\ Q^{n+1}=J\overline{Q^n}+\overline{K}Q^n=T\overline{Q^n}+\overline{T}Q^n=T\oplus Q^n`,
      note: {
        zh: 'T=1 时 J=K=1 执行翻转，T=0 时 J=K=0 执行保持；74LS73 的 J、K 并接作 T 即用此式。',
        en: 'T = 1 gives J = K = 1 (toggle) and T = 0 gives J = K = 0 (hold); strapping J and K together on a 74LS73 uses exactly this identity.',
        ja: 'T=1 なら J=K=1 で反転、T=0 なら J=K=0 で保持します。74LS73 の J・K をまとめて T にする使い方がこの式そのものです。',
        ko: 'T=1이면 J=K=1로 반전하고 T=0이면 J=K=0으로 유지합니다. 74LS73의 J와 K를 묶어 T로 쓰는 것이 바로 이 식입니다.',
      },
    },
    {
      title: { zh: '用 D 触发器实现 T', en: 'T function from a D flip-flop', ja: 'D フリップフロップで T 機能を実現', ko: 'D 플립플롭으로 T 기능 구현' },
      tex: String.raw`D=T\oplus Q^n\ \Longrightarrow\ Q^{n+1}=D=T\oplus Q^n`,
      note: {
        zh: '需要一个二输入异或门（也可用二选一实现：T=0 选 Q、T=1 选 Q′）；T 变 D 则记 $T=D\\oplus Q^n$。',
        en: 'Needs one 2-input XOR gate (or a 2-to-1 MUX choosing Q when T = 0 and Q′ when T = 1); the reverse conversion is $T=D\\oplus Q^n$.',
        ja: '2 入力 XOR ゲートが 1 個必要です（T=0 で Q、T=1 で Q′ を選ぶ 2 択スイッチでも可）。逆変換は $T=D\\oplus Q^n$ です。',
        ko: '2입력 XOR 게이트 하나가 필요합니다(T=0이면 Q, T=1이면 Q′를 고르는 2선택 스위치로도 가능). 역변환은 $T=D\\oplus Q^n$입니다.',
      },
    },
    {
      title: { zh: '同步二进制计数器的 T 驱动方程', en: 'T drive equations for a synchronous binary counter', ja: '同期バイナリカウンタの T 駆動方程式', ko: '동기 이진 카운터의 T 구동 방정식' },
      tex: String.raw`T_0=1,\quad T_1=Q_0,\quad T_2=Q_1Q_0,\quad T_3=Q_2Q_1Q_0`,
      note: {
        zh: '所有触发器共用 CP；每位在比它低的所有位都为 1 时才翻转，因此进位不累积延迟，$Q_0$ 为最低位（2 分频），$Q_3$ 为最高位（16 分频）。',
        en: 'All flip-flops share CP; each bit toggles only when every lower bit is 1, so carries do not accumulate delay. $Q_0$ is the LSB (divide by 2) and $Q_3$ the MSB (divide by 16).',
        ja: '全フリップフロップが CP を共有し、各ビットは下位ビットがすべて 1 のときだけ反転するので、桁上げ遅延が積み重なりません。$Q_0$ が最下位（2 分周）、$Q_3$ が最上位（16 分周）です。',
        ko: '모든 플립플롭이 CP를 공유하고, 각 비트는 하위 비트가 모두 1일 때만 반전하므로 캐리 지연이 누적되지 않습니다. $Q_0$가 최하위(2분주), $Q_3$가 최상위(16분주)입니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '二分频与时钟预分频', en: 'Divide-by-2 and clock prescaling', ja: '2 分周とクロックプリスケーリング', ko: '2분주와 클록 프리스케일링' },
      text: {
        zh: '把 T 接高电平，每来一个时钟沿输出翻转一次，立刻得到占空比 50% 的二分频方波。多级 T′ 触发器级联可把 16 MHz 晶振依次分成 8 MHz、4 MHz、2 MHz、1 MHz，为单片机和定时器提供不同速率的时钟；乒乓开关、正交分频也常用单级二分频打底。',
        en: 'Tie T high and the output flips once per clock edge, immediately giving a 50% duty-cycle divide-by-2 square wave. Cascading T′ stages turns a 16 MHz crystal clock into 8 MHz, 4 MHz, 2 MHz, and 1 MHz for microcontrollers and timers; simple toggle switches and quadrature dividers also start from one divide-by-2 stage.',
        ja: 'T をハイに固定すると、クロックエッジごとに出力が反転し、デューティ比 50% の 2 分周方形波がすぐ得られます。T′ 段を連ねれば 16 MHz の水晶クロックを 8 MHz、4 MHz、2 MHz、1 MHz に分周でき、マイコンやタイマーに必要なクロックを作れます。トグルスイッチや直交分周も 1 段の 2 分周から始まります。',
        ko: 'T를 하이에 묶으면 클록 에지마다 출력이 한 번씩 반전해 듀티비 50%의 2분주 구형파가 바로 나옵니다. T′ 단을 연결하면 16 MHz 수정 클록을 8 MHz, 4 MHz, 2 MHz, 1 MHz로 나누어 마이크로컨트롤러와 타이머에 필요한 클록을 만들 수 있습니다. 토글 스위치나 직교 분주도 1단 2분주에서 출발합니다.',
      },
    },
    {
      title: { zh: '二进制计数器与定时器', en: 'Binary counters and timers', ja: 'バイナリカウンタとタイマー', ko: '이진 카운터와 타이머' },
      text: {
        zh: 'n 个 T 触发器级联可数 $2^n$ 个脉冲：3 个触发器构成模 8 计数器，8 个触发器就是 8 位（模 256）计数器。数字定时器、看门狗预分频和简单事件计数都利用这一结构：每个输入脉冲让最低位翻转，低位溢出再带动高位，输出编码直接表示已到来的脉冲数。',
        en: 'n T flip-flops count $2^n$ pulses: three flip-flops make a modulo-8 counter, and eight make an 8-bit (modulo-256) counter. Digital timers, watchdog prescalers, and simple event counters use this structure: each input pulse flips the LSB, lower-bit overflows advance higher bits, and the output code directly represents how many pulses have arrived.',
        ja: 'T フリップフロップ n 個で $2^n$ 個のパルスを数えられます。3 個ならモジュロ 8、8 個なら 8 ビット（モジュロ 256）カウンタです。デジタルタイマー、ウォッチドッグのプリスケーラ、簡単なイベントカウンタはこの構造を使い、入力パルスごとに最下位が反転し、下位のオーバーフローが上位を進めて、出力コードがそのまま到着パルス数を表します。',
        ko: 'T 플립플롭 n개로 $2^n$개 펄스를 셉니다. 3개면 모듈로-8, 8개면 8비트(모듈로-256) 카운터입니다. 디지털 타이머, 워치독 프리스케일러, 간단한 이벤트 카운터가 이 구조를 쓰며, 입력 펄스마다 최하위 비트가 반전하고 하위 비트의 오버플로가 상위 비트를 진행시켜 출력 코드가 곧 도착한 펄스 수를 나타냅니다.',
      },
    },
    {
      title: { zh: '受控翻转与状态机', en: 'Controlled toggling and state machines', ja: '制御付きトグルと状態機械', ko: '제어된 토글과 상태 기계' },
      text: {
        zh: '把事件信号接到 T，就能实现“事件每发生一次状态翻转一次”：例如 T=A 的单个触发器在 A=1 时对时钟二分频、A=0 时暂停；两个触发器取 $T_0=A$、$T_1=AQ_0$ 就组成带使能 A 的模 4 计数器。状态机中需要“满足条件才翻转”的位，也常直接用 T 触发器描述。',
        en: 'Feed an event signal into T and the state flips once per event: a single flip-flop with T = A divides the clock by 2 when A = 1 and pauses when A = 0, while two flip-flops with $T_0=A$ and $T_1=AQ_0$ form a modulo-4 counter with enable A. State-machine bits that should change only when a condition holds are also naturally described with T flip-flops.',
        ja: '事象信号を T に入れると、事象が起きるたびに状態が 1 回反転します。T=A の 1 個のフリップフロップは A=1 ならクロックを 2 分周し、A=0 なら停止します。2 個で $T_0=A$、$T_1=AQ_0$ とすればイネーブル A 付きのモジュロ 4 カウンタです。状態機械で「条件を満たしたときだけ反転する」ビットも T フリップフロップで素直に表せます。',
        ko: '이벤트 신호를 T에 넣으면 이벤트가 생길 때마다 상태가 한 번 반전합니다. T=A인 플립플롭 하나는 A=1이면 클록을 2분주하고 A=0이면 멈춥니다. 두 개로 $T_0=A$, $T_1=AQ_0$를 만들면 인에이블 A가 있는 모듈로-4 카운터가 됩니다. 상태 기계에서 ‘조건을 만족할 때만 반전하는’ 비트도 T 플립플롭으로 자연스럽게 표현됩니다.',
      },
    },
    {
      title: { zh: '按键自锁开关（push-on/push-off）', en: 'Push-on/push-off toggle switch', ja: '押すたびに切り替わるトグルスイッチ', ko: '누를 때마다 켜고 끄는 토글 스위치' },
      text: {
        zh: '把 T 接 1，经过消抖的按键脉冲作为时钟，每次按下输出就翻转一次并保持到下回按下：轻触按钮因此变成自锁开关，用来控制 LED、继电器或设备电源的软开关。前提是按键信号必须消抖，否则一次按下产生的多个抖动沿会让输出乱翻。',
        en: 'With T tied to 1 and a debounced button pulse as the clock, the output toggles once per press and holds until the next press: a momentary button becomes a latching switch for an LED, relay, or soft power control. The button signal must be debounced first, or the multiple edges of one press will make the output flip erratically.',
        ja: 'T を 1 に固定し、チャタリングを除去したボタンパルスをクロックにすると、押すたびに出力が 1 回反転し、次に押すまで保持されます。モーメンタリースイッチが LED、リレー、電源のソフトスイッチ用のトグルスイッチになります。ボタン信号は必ずチャタリング除去が必要で、そうしないと 1 回の押下で出る複数のエッジにより出力が乱れて反転します。',
        ko: 'T를 1에 묶고 채터링을 제거한 버튼 펄스를 클록으로 넣으면 누를 때마다 출력이 한 번 반전하고 다음에 누를 때까지 유지됩니다. 순간식 버튼이 LED, 릴레이, 전원 소프트 스위치용 토글 스위치가 됩니다. 버튼 신호는 반드시 채터링을 제거해야 하며, 그렇지 않으면 한 번 누를 때 생기는 여러 에지로 출력이 제멋대로 뒤집힙니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把 T 触发器当成“T=1 就输出 1”', en: 'Treating T as “T = 1 means output 1”', ja: 'T=1 なら出力が 1 になると誤解する', ko: 'T=1이면 출력이 1이 된다고 오해한다' },
      text: {
        zh: 'T 不是数据输入而是翻转命令：T=1 且现态 Q=1 时，次态是 0。特性方程是 $Q^{n+1}=T\\oplus Q^n$，不是 $Q^{n+1}=T$；若写成后者就退化成了 D 触发器。判断次态时永远要同时看 T 和现态 Q。',
        en: 'T is a toggle command, not data: with T = 1 and present state Q = 1, the next state is 0. The characteristic equation is $Q^{n+1}=T\\oplus Q^n$, not $Q^{n+1}=T$; the latter would just be a D flip-flop. Always inspect both T and the present Q.',
        ja: 'T はデータ入力ではなく反転命令です。T=1 かつ現在状態 Q=1 なら次状態は 0 になります。特性方程式は $Q^{n+1}=T\\oplus Q^n$ であって $Q^{n+1}=T$ ではありません。後者では単なる D フリップフロップになってしまいます。次状態は必ず T と現在の Q の両方で判断します。',
        ko: 'T는 데이터 입력이 아니라 반전 명령입니다. T=1이고 현재 상태 Q=1이면 다음 상태는 0입니다. 특성 방정식은 $Q^{n+1}=T\\oplus Q^n$이지 $Q^{n+1}=T$가 아닙니다. 후자로 쓰면 그냥 D 플립플롭이 됩니다. 다음 상태는 항상 T와 현재 Q를 함께 보고 판단하세요.',
      },
    },
    {
      title: { zh: '在 74LS73 上按上升沿画波形', en: 'Drawing waveforms on the rising edge for a 74LS73', ja: '74LS73 を立ち上がりエッジ基準で描いてしまう', ko: '74LS73 파형을 상승 에지 기준으로 그린다' },
      text: {
        zh: '74LS73/74HC107 是下降沿触发，且 74LS73 没有异步预置端。J、K 并接作 T 后，状态只在 CP 下降沿翻转，CLR′ 接高；若按教科书上“上升沿 T 触发器”的习惯作图，所有输出都会整体提前半个周期。',
        en: 'The 74LS73/74HC107 trigger on the falling edge, and the 74LS73 has no asynchronous preset. With J and K strapped as T, the state flips only on falling edges of CP, and CLR′ must be high; drawing textbook rising-edge T waveforms shifts every output half a cycle early.',
        ja: '74LS73／74HC107 は立ち下がりエッジ動作で、74LS73 には非同期プリセットがありません。J・K をまとめて T にすると、状態は CP の立ち下がりでだけ反転し、CLR′ はハイにします。教科書の「立ち上がりエッジの T フリップフロップ」のつもりで描くと、全出力が半周期早くずれます。',
        ko: '74LS73/74HC107은 하강 에지에서 동작하고 74LS73에는 비동기 프리셋이 없습니다. J와 K를 묶어 T로 만들면 상태는 CP 하강 에지에서만 반전하며 CLR′는 하이여야 합니다. 교과서의 ‘상승 에지 T 플립플롭’ 습관대로 그리면 모든 출력이 반 주기 이르게 어긋납니다.',
      },
    },
    {
      title: { zh: '让 T 或 CLR′ 悬空、忽略建立/保持时间', en: 'Leaving T or CLR′ floating, or ignoring setup/hold time', ja: 'T や CLR′ を浮かせる、セットアップ／ホールド時間を無視する', ko: 'T나 CLR′를 떠 있게 두거나 셋업/홀드 시간을 무시한다' },
      text: {
        zh: 'TTL 悬空输入常被当作高电平，T 悬空等于 T=1，芯片每个时钟沿都在翻转；CMOS 悬空则会随机翻转并增加功耗。CLR′ 悬空可能引入误清零。T 在有效沿附近变化太快会违反 $t_{su}$、$t_h$，导致漏翻或多翻甚至亚稳态。',
        en: 'A floating TTL input tends to float high, so an open T acts like T = 1 and the chip toggles on every clock edge; a floating CMOS input drifts randomly and draws extra current. A floating CLR′ invites false clears. Changing T too close to the active edge violates $t_{su}$ and $t_h$, causing missed or extra flips or even metastability.',
        ja: 'TTL の未接続入力はハイと見なされやすいので、T を浮かせると T=1 と同じになり、クロックエッジのたびに反転します。CMOS の未接続入力はランダムに揺れて消費電流も増えます。CLR′ を浮かせると誤クリアの原因になります。また有効エッジの直近で T を変えると $t_{su}$、$t_h$ に違反し、反転の取りこぼしや余分な反転、メタステーブル状態を招きます。',
        ko: 'TTL 입력을 떠 있게 두면 하이로 치우치기 쉬워 T가 열린 상태는 T=1과 같아지고 칩은 클록 에지마다 반전합니다. CMOS 입력은 무작위로 흔들리며 전류도 더 씁니다. CLR′를 떠 있게 두면 잘못된 클리어가 생길 수 있습니다. 또한 유효 에지 가까이에서 T를 바꾸면 $t_{su}$, $t_h$를 어겨 반전을 놓치거나 여분의 반전이 생기고 메타스테이블 상태에 빠질 수 있습니다.',
      },
    },
    {
      title: { zh: '把分频比和级联延迟算错', en: 'Miscounting the division ratio or ripple delay', ja: '分周比やリップル遅延を間違える', ko: '분주비와 리플 지연을 잘못 계산한다' },
      text: {
        zh: 'n 级 T′=1 的触发器级联是 $2^n$ 分频、$2^n$ 个状态，不是 2n 分频。行波级联时每级都在前级输出下降沿后才动作，总延迟按级累加，在 8 位、16 位计数器或高频时钟下会带来译码毛刺；高速系统应让所有级共用 CP，并用 $T_i=Q_0\\cdots Q_{i-1}$ 同步使能。',
        en: 'n cascaded T′ flip-flops divide by $2^n$ and give $2^n$ states, not 2n. In a ripple chain each stage waits for the previous output edge, so delays add stage by stage and produce decoding glitches in 8- or 16-bit counters or at high clock rates; high-speed designs should share CP across all stages and enable them synchronously with $T_i=Q_0\\cdots Q_{i-1}$.',
        ja: 'T′=1 のフリップフロップを n 段連ねると $2^n$ 分周・$2^n$ 状態であり、2n 分周ではありません。リップル接続では各段が前段出力のエッジを待つので遅延が段ごとに加算され、8 ビットや 16 ビットのカウンタや高いクロックではデコードにグリッチが出ます。高速設計では全段で CP を共有し、$T_i=Q_0\\cdots Q_{i-1}$ で同期的にイネーブルします。',
        ko: 'T′=1인 플립플롭을 n단 연결하면 $2^n$분주, $2^n$개 상태이지 2n분주가 아닙니다. 리플 연결에서는 각 단이 앞 단 출력 에지를 기다리므로 지연이 단마다 더해져 8비트나 16비트 카운터, 높은 클록에서 디코딩 글리치가 생깁니다. 고속 설계에서는 모든 단이 CP를 공유하고 $T_i=Q_0\\cdots Q_{i-1}$로 동기 인에이블해야 합니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '特性表与方程：T=0 保持、T=1 翻转；$Q^{n+1}=T\\oplus Q^n=T\\overline{Q^n}+\\overline{T}Q^n$，次态永远由 T 和现态 $Q^n$ 共同决定。',
      '分频与计数：T 恒 1 时每来一个有效沿翻转，输出为 2 分频；n 级 T′=1 触发器级联得到 $2^n$ 分频、$2^n$ 个状态；同步二进制计数器取 $T_0=1$、$T_1=Q_0$、$T_2=Q_1Q_0$。',
      '触发器转换：JK→T 令 $J=K=T$；D→T 令 $D=T\\oplus Q^n$；反过来 T→JK 仍是 $J=K=T$，T→D 是 $D=T\\oplus Q^n$，T′ 触发器即 T=1。',
      '分析题套路：先写驱动方程 $T_i=f(A,Q)$，再代入 $Q_i^{n+1}=T_i\\oplus Q_i^n$ 得状态方程；如 $T_0=A$、$T_1=AQ_0$ 时 A=0 保持、A=1 按 00→01→10→11→00 计数，是可控模 4 加法计数器，$Y=AQ_1Q_0$ 为进位。',
    ],
    en: [
      'Table and equation: T = 0 holds, T = 1 toggles; $Q^{n+1}=T\\oplus Q^n=T\\overline{Q^n}+\\overline{T}Q^n$, and the next state always depends on both T and $Q^n$.',
      'Division and counting: with T tied to 1, Q flips on every active edge, giving divide-by-2; n cascaded T′ flip-flops divide by $2^n$ and give $2^n$ states; a synchronous binary counter uses $T_0=1$, $T_1=Q_0$, $T_2=Q_1Q_0$.',
      'Conversions: JK→T uses $J=K=T$; D→T uses $D=T\\oplus Q^n$; going back, T→JK is still $J=K=T$ and T→D is $D=T\\oplus Q^n$, while a T′ flip-flop is simply T = 1.',
      'Analysis recipe: write the drive equations $T_i=f(A,Q)$, substitute into $Q_i^{n+1}=T_i\\oplus Q_i^n$ to get the state equations; with $T_0=A$ and $T_1=AQ_0$, A = 0 holds and A = 1 counts 00→01→10→11→00 — a controlled modulo-4 up counter with carry $Y=AQ_1Q_0$.',
    ],
    ja: [
      '特性表と式：T=0 保持、T=1 反転、$Q^{n+1}=T\\oplus Q^n=T\\overline{Q^n}+\\overline{T}Q^n$。次状態は常に T と現在状態 $Q^n$ の両方で決まります。',
      '分周と計数：T を 1 に固定すると有効エッジごとに反転して 2 分周。T′=1 のフリップフロップ n 段で $2^n$ 分周・$2^n$ 状態。同期バイナリカウンタは $T_0=1$、$T_1=Q_0$、$T_2=Q_1Q_0$。',
      '変換：JK→T は $J=K=T$、D→T は $D=T\\oplus Q^n$。逆に T→JK も $J=K=T$、T→D は $D=T\\oplus Q^n$、T′ フリップフロップは T=1 です。',
      '解析の手順：駆動方程式 $T_i=f(A,Q)$ を書き、$Q_i^{n+1}=T_i\\oplus Q_i^n$ に代入して状態方程式を求めます。$T_0=A$、$T_1=AQ_0$ なら A=0 で保持、A=1 で 00→01→10→11→00 と数える制御付きモジュロ 4 アップカウンタで、$Y=AQ_1Q_0$ が桁上げです。',
    ],
    ko: [
      '특성표와 방정식: T=0이면 유지, T=1이면 반전, $Q^{n+1}=T\\oplus Q^n=T\\overline{Q^n}+\\overline{T}Q^n$. 다음 상태는 항상 T와 현재 상태 $Q^n$에 함께 달려 있습니다.',
      '분주와 계수: T를 1에 묶으면 유효 에지마다 반전해 2분주. T′=1 플립플롭 n단으로 $2^n$분주, $2^n$개 상태. 동기 이진 카운터는 $T_0=1$, $T_1=Q_0$, $T_2=Q_1Q_0$.',
      '변환: JK→T는 $J=K=T$, D→T는 $D=T\\oplus Q^n$. 반대로 T→JK도 $J=K=T$, T→D는 $D=T\\oplus Q^n$이며, T′ 플립플롭은 T=1입니다.',
      '분석 순서: 구동 방정식 $T_i=f(A,Q)$를 쓰고 $Q_i^{n+1}=T_i\\oplus Q_i^n$에 대입해 상태 방정식을 구합니다. $T_0=A$, $T_1=AQ_0$이면 A=0일 때 유지, A=1일 때 00→01→10→11→00으로 세는 제어 모듈로-4 업 카운터이며 $Y=AQ_1Q_0$가 캐리입니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '某 T 触发器现态 Q=1，在时钟有效沿到来前瞬间 T=1，则有效沿之后 Q 为？',
        en: 'A T flip-flop is in state Q = 1 and T = 1 just before the active clock edge. What is Q after that edge?',
        ja: 'T フリップフロップの現在状態が Q=1 で、有効クロックエッジ直前の T=1 のとき、エッジ後の Q は？',
        ko: 'T 플립플롭의 현재 상태가 Q=1이고 유효 클록 에지 직전 T=1일 때, 에지 뒤의 Q는?',
      },
      options: {
        zh: ['1，保持不变', '0，翻转', '0，异步清零', '不确定，取决于时钟频率'],
        en: ['1, it holds', '0, it toggles', '0, asynchronous clear', 'Undetermined; it depends on clock frequency'],
        ja: ['1 のまま保持', '0 に反転', '0 に非同期クリア', '不定。クロック周波数による'],
        ko: ['1, 그대로 유지', '0, 반전', '0, 비동기 클리어', '불확정. 클록 주파수에 따라 다름'],
      },
      answer: 1,
      explain: {
        zh: 'T=1 执行翻转：$Q^{n+1}=T\\oplus Q^n=1\\oplus 1=0$，所以 Q 由 1 变为 0。选“保持”是把它当成 T=0；选“异步清零”混淆了 T 输入与 CLR′ 端；T 触发器在有效沿必定确定地翻转，与时钟频率无关。',
        en: 'T = 1 toggles: $Q^{n+1}=T\\oplus Q^n=1\\oplus 1=0$, so Q goes from 1 to 0. “Holds” would be the T = 0 case; “asynchronous clear” confuses the T input with the CLR′ pin; with T = 1 the flip at the active edge is deterministic and independent of clock frequency.',
        ja: 'T=1 は反転なので $Q^{n+1}=T\\oplus Q^n=1\\oplus 1=0$ となり、Q は 1 から 0 になります。「保持」は T=0 の場合、「非同期クリア」は T 入力と CLR′ ピンの混同です。T=1 なら有効エッジでの反転は必ず起こり、クロック周波数には関係しません。',
        ko: 'T=1은 반전이므로 $Q^{n+1}=T\\oplus Q^n=1\\oplus 1=0$이 되어 Q는 1에서 0으로 갑니다. ‘유지’는 T=0인 경우이고, ‘비동기 클리어’는 T 입력과 CLR′ 핀을 혼동한 것입니다. T=1이면 유효 에지에서 반전은 확실히 일어나며 클록 주파수와 무관합니다.',
      },
    },
    {
      question: {
        zh: '用 D 触发器和一个异或门构成 T 触发器，D 端应接什么？',
        en: 'To build a T flip-flop from a D flip-flop and one XOR gate, what should drive D?',
        ja: 'D フリップフロップと XOR ゲート 1 個で T フリップフロップを作るとき、D に入れる式は？',
        ko: 'D 플립플롭과 XOR 게이트 하나로 T 플립플롭을 만들 때 D에는 무엇을 연결해야 할까요?',
      },
      options: {
        zh: ['$D=T$', '$D=Q^n$', '$D=T+Q^n$', '$D=T\\oplus Q^n$'],
        en: ['$D=T$', '$D=Q^n$', '$D=T+Q^n$', '$D=T\\oplus Q^n$'],
        ja: ['$D=T$', '$D=Q^n$', '$D=T+Q^n$', '$D=T\\oplus Q^n$'],
        ko: ['$D=T$', '$D=Q^n$', '$D=T+Q^n$', '$D=T\\oplus Q^n$'],
      },
      answer: 3,
      explain: {
        zh: 'D 触发器的次态就是 D，要得到 $Q^{n+1}=T\\oplus Q^n$ 必须令 $D=T\\oplus Q^n$。验证：T=0 时 D=Q 保持，T=1 时 D=Q′ 翻转。$D=T$ 只会照抄 T，没有记忆；$D=Q^n$ 永远保持；$D=T+Q^n$ 在 T=1 时恒为 1，会把触发器置 1 而不是翻转。',
        en: 'A D flip-flop’s next state is D, so to obtain $Q^{n+1}=T\\oplus Q^n$ you must set $D=T\\oplus Q^n$. Check: T = 0 gives D = Q (hold), T = 1 gives D = Q′ (toggle). $D=T$ just copies T with no memory; $D=Q^n$ holds forever; $D=T+Q^n$ is always 1 when T = 1, which sets the flip-flop instead of toggling it.',
        ja: 'D フリップフロップの次状態は D そのものなので、$Q^{n+1}=T\\oplus Q^n$ を得るには $D=T\\oplus Q^n$ が必要です。確認：T=0 なら D=Q で保持、T=1 なら D=Q′ で反転します。$D=T$ は T を写すだけで記憶せず、$D=Q^n$ は永久に保持、$D=T+Q^n$ は T=1 のとき常に 1 となり、反転ではなくセットになってしまいます。',
        ko: 'D 플립플롭의 다음 상태는 D 자체이므로 $Q^{n+1}=T\\oplus Q^n$을 얻으려면 $D=T\\oplus Q^n$이어야 합니다. 확인: T=0이면 D=Q로 유지, T=1이면 D=Q′로 반전합니다. $D=T$는 T를 베낄 뿐 기억하지 못하고, $D=Q^n$은 영원히 유지되며, $D=T+Q^n$은 T=1일 때 항상 1이라 반전이 아니라 세트가 됩니다.',
      },
    },
    {
      question: {
        zh: '4 个 T 触发器都接成 T=1，按行波方式级联（每级输出作下一级时钟），输入时钟为 1.6 kHz，则最后一级输出 Q3 的频率为？',
        en: 'Four T flip-flops are all tied to T = 1 and cascaded as a ripple chain (each output clocks the next stage). With a 1.6 kHz input clock, the frequency at the last output Q3 is:',
        ja: '4 個の T フリップフロップをすべて T=1 とし、リップル接続（各出力が次の段のクロック）で連ねます。入力クロックが 1.6 kHz のとき、最終段の出力 Q3 の周波数は？',
        ko: 'T 플립플롭 네 개를 모두 T=1로 두고 리플 방식으로 연결(각 출력이 다음 단의 클록)했습니다. 입력 클록이 1.6 kHz일 때 마지막 출력 Q3의 주파수는?',
      },
      options: {
        zh: ['100 Hz', '200 Hz', '400 Hz', '50 Hz'],
        en: ['100 Hz', '200 Hz', '400 Hz', '50 Hz'],
        ja: ['100 Hz', '200 Hz', '400 Hz', '50 Hz'],
        ko: ['100 Hz', '200 Hz', '400 Hz', '50 Hz'],
      },
      answer: 0,
      explain: {
        zh: '每级 T=1 都是二分频，4 级共 $2^4=16$ 分频，$1600/16=100$ Hz。200 Hz 只除了 8（3 级），400 Hz 只除了 4（2 级）；50 Hz 是除了 32（5 级），级数多算了一级。同时也说明 4 位计数器有 16 个状态。',
        en: 'Each T = 1 stage divides by 2, so four stages divide by $2^4=16$ and $1600/16=100$ Hz. 200 Hz divides by only 8 (three stages), 400 Hz divides by only 4 (two stages), and 50 Hz divides by 32 (five stages), one stage too many. This is the same $2^n$ rule that gives a 4-bit counter 16 states.',
        ja: 'T=1 の各段は 2 分周なので、4 段では $2^4=16$ 分周となり $1600/16=100$ Hz です。200 Hz は 8 分周（3 段）、400 Hz は 4 分周（2 段）、50 Hz は 32 分周（5 段）で 1 段多い計算です。4 ビットカウンタが 16 状態を持つことと同じ $2^n$ の法則です。',
        ko: 'T=1인 각 단은 2분주이므로 4단은 $2^4=16$분주가 되어 $1600/16=100$ Hz입니다. 200 Hz는 8분주(3단), 400 Hz는 4분주(2단), 50 Hz는 32분주(5단)로 한 단을 더 센 것입니다. 4비트 카운터가 16개 상태를 갖는 것과 같은 $2^n$ 법칙입니다.',
      },
    },
  ],
  related: ['jk-flipflop', 'd-flipflop', 'sr-latch', 'counter-74ls160', 'shift-register-74hc194'],
  lab: { engine: 'flipflop', config: { type: 't' } },
  model3d: { kind: 'dip', label: '74LS73', pins: 14, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第5章 5.5 触发器的逻辑功能（T 触发器）',
    '数字电子技术 · 第5章 5.5.2 T 触发器（T 触发器功能转换）',
    '核心讲义 · 数电 四、锁存器、触发器与时序逻辑电路（4.1 触发器特性表与功能转换、4.2 同步时序电路分析）',
    '数字电子技术 · 第6章 时序逻辑电路（同步计数器与分频）',
  ],
};

export default doc;
