import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'd-latch',
  course: 'digital',
  category: 'sequential',
  chapter: 'digital-5',
  order: 30,
  level: 'core',
  name: { zh: 'D 锁存器', en: 'D Latch', ja: 'D ラッチ', ko: 'D 래치' },
  alias: { zh: '门控 D 锁存器 / 透明锁存器 / D 型锁存器', en: 'Gated D latch / transparent latch / D-type latch', ja: 'ゲート付き D ラッチ / トランスペアレントラッチ / D 型ラッチ', ko: '게이트형 D 래치 / 투명 래치 / D형 래치' },
  symbol: 'd-latch',
  tagline: {
    zh: '一根 D 线加一个使能 EN：EN=1 时透明跟随，EN=0 时把最后的值锁住。',
    en: 'One data line D plus one enable EN: transparent while EN=1, frozen on the last value when EN=0.',
    ja: 'データ線 D 1 本とイネーブル EN だけ。EN=1 なら透明に追従し、EN=0 で最後の値を保持します。',
    ko: '데이터 선 D 하나와 인에이블 EN 하나. EN=1이면 투명하게 따라가고, EN=0이면 마지막 값을 붙잡습니다.',
  },
  analogy: {
    zh: '把 D 锁存器想成一扇装在传送带旁的透明快门。快门打开（EN=1）时，传送带上的包裹（D）是什么，出口（Q）就看到什么，包裹换了出口立刻跟着换；快门一关（EN=0），关闸瞬间停在窗口的那个包裹被卡住，之后传送带上再怎样换货，出口都只认卡住的那一个。',
    en: 'Think of a D latch as a transparent shutter beside a conveyor belt. While the shutter is open (EN=1), whatever package sits on the belt (D) shows up at the outlet (Q), and every replacement appears immediately. The instant the shutter closes (EN=0), the package at the window is frozen; no matter how the belt changes afterward, the outlet keeps showing that captured one.',
    ja: 'D ラッチは、ベルトコンベアの横に付いた透明なシャッターだと考えてください。シャッターが開いている間（EN=1）は、ベルト上の荷物（D）がそのまま出口（Q）に見え、荷物が入れ替われば出口もすぐ追従します。シャッターが閉じた瞬間（EN=0）に窓の位置にあった荷物が固定され、その後ベルトがどう動いても出口はその 1 つを保ちます。',
    ko: 'D 래치를 컨베이어 벨트 옆에 달린 투명 셔터라고 생각해 보세요. 셔터가 열려 있는 동안(EN=1)은 벨트 위의 짐(D)이 그대로 출구(Q)에 보이고, 짐이 바뀌면 출구도 즉시 따라갑니다. 셔터가 닫히는 순간(EN=0) 창가에 있던 짐이 고정되어, 그 뒤 벨트가 아무리 움직여도 출구는 그 짐 하나만 계속 보여 줍니다.',
  },
  overview: {
    zh: 'D 锁存器（Gated D Latch，也叫透明锁存器）是在门控 SR 锁存器前加一个反相器和两个与门构成的 1 位存储单元：$S=EN\\cdot D$、$R=EN\\cdot \\overline{D}$，因为 $D$ 与 $\\overline{D}$ 永远相反，$S\\cdot R=0$ 恒成立，从结构上消除了 SR 锁存器 $S=R=1$ 的禁止状态。它只用一根数据线 $D$ 和一根使能线 $EN$：$EN=1$ 时输出 $Q$ 透明地跟随 $D$，$EN=0$ 时保持 $EN$ 变低前瞬间的值，特性方程为 $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$。它广泛用于数据总线锁存、I/O 端口暂存和地址/数据复用解复用，典型芯片有 74HC75（四路，分两组使能，带互补输出）、74HC373（八路，带三态输出）和 CD4042。关键注意点：它是电平敏感器件，不是边沿触发器——$EN=1$ 的整个期间 $D$ 上的任何毛刺都会直接传到 $Q$，而且 $D$ 必须在 $EN$ 下降沿（关断沿）前后满足建立时间与保持时间，否则可能进入亚稳态。',
    en: 'A D latch (gated D latch, or transparent latch) is a one-bit storage cell built from a gated SR latch plus an inverter and two AND gates: $S=EN\\cdot D$ and $R=EN\\cdot \\overline{D}$. Because $D$ and $\\overline{D}$ are always opposite, $S\\cdot R=0$ holds by construction, eliminating the forbidden $S=R=1$ state of the SR latch. It needs only one data line $D$ and one enable $EN$: while $EN=1$, $Q$ transparently follows $D$; when $EN=0$, $Q$ holds the value present just before $EN$ went low, described by $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$. It is widely used for data-bus latching, I/O port buffering and address/data demultiplexing, with typical ICs including the 74HC75 (four latches in two enable groups with complementary outputs), 74HC373 (eight latches with three-state outputs) and CD4042. Key caution: it is level-sensitive, not edge-triggered — any glitch on $D$ while $EN=1$ passes straight to $Q$, and $D$ must meet setup and hold times around the falling (closing) edge of $EN$ or the output may go metastable.',
    ja: 'D ラッチ（ゲート付き D ラッチ、トランスペアレントラッチとも呼びます）は、ゲート付き SR ラッチにインバータ 1 個と AND ゲート 2 個を加えた 1 ビット記憶セルです。$S=EN\\cdot D$、$R=EN\\cdot \\overline{D}$ とし、$D$ と $\\overline{D}$ は必ず反対なので $S\\cdot R=0$ が常に成り立ち、SR ラッチの $S=R=1$ という禁止状態を構造的に排除できます。必要なのはデータ線 $D$ とイネーブル $EN$ の 1 本ずつだけです。$EN=1$ の間は $Q$ が $D$ に透明に追従し、$EN=0$ では $EN$ が下がる直前の値を保持します。特性方程式は $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$ です。データバスのラッチ、I/O ポートの一時保持、アドレス／データ多重バスの分離に広く使われ、代表的な IC は 74HC75（4 回路、2 組のイネーブル、相補出力付き）、74HC373（8 回路、3 ステート出力付き）、CD4042 です。重要な注意点として、これはレベル感知素子でありエッジトリガ型ではありません。$EN=1$ の間は $D$ のグリッチがそのまま $Q$ へ抜け、$EN$ の立ち下がり（閉じる）エッジの前後で $D$ がセットアップ時間・ホールド時間を満たさないと準安定状態になるおそれがあります。',
    ko: 'D 래치(게이트형 D 래치, 투명 래치)는 게이트형 SR 래치 앞에 인버터 하나와 AND 게이트 두 개를 붙인 1비트 저장 셀입니다. $S=EN\\cdot D$, $R=EN\\cdot \\overline{D}$로 두면 $D$와 $\\overline{D}$는 항상 반대이므로 $S\\cdot R=0$이 늘 성립해, SR 래치의 $S=R=1$ 금지 상태를 구조적으로 없앨 수 있습니다. 데이터 선 $D$와 인에이블 $EN$ 한 쌍만 있으면 됩니다. $EN=1$이면 $Q$가 $D$를 투명하게 따라가고, $EN=0$이면 $EN$이 낮아지기 직전의 값을 유지하며, 특성 방정식은 $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$입니다. 데이터 버스 래치, I/O 포트 임시 저장, 주소/데이터 다중 버스 분리에 널리 쓰이며, 대표 칩으로 74HC75(4회로, 두 조의 인에이블, 상보 출력), 74HC373(8회로, 3상태 출력), CD4042가 있습니다. 핵심 주의점은 이것이 레벨 감지 소자이지 에지 트리거가 아니라는 점입니다. $EN=1$인 동안 $D$의 글리치가 그대로 $Q$로 빠지고, $EN$이 떨어지는(닫히는) 에지 앞뒤로 $D$가 셋업 시간과 홀드 시간을 지키지 못하면 준안정 상태에 빠질 수 있습니다.',
  },
  principle: [
    {
      title: { zh: '① 要解决什么问题：给 SR 锁存器一根数据线', en: '① The problem: giving the SR latch a single data line', ja: '① 解決したいこと：SR ラッチにデータ線 1 本を持たせる', ko: '① 해결할 문제: SR 래치에 데이터 선 하나만 쓰기' },
      text: {
        zh: '基本 SR 锁存器需要 $S$、$R$ 两根输入线，而且 $S=R=1$ 是禁止状态；如果直接用两根线传数据，一旦上游逻辑出错就可能同时有效，结果不可预测。数字系统更希望只有一根数据线 $D$（0 或 1）和一根“什么时候写进去”的使能线 $EN$。D 锁存器的思路是：用 $D$ 和它的反相信号 $\\overline{D}$ 分别去充当 $S$ 和 $R$，让两者永远相反，这样就永远不会出现同时为 1 的输入。',
        en: 'A basic SR latch needs two input lines, $S$ and $R$, and $S=R=1$ is forbidden; driving both from data signals risks asserting them together and getting an unpredictable result. Digital systems prefer a single data line $D$ (0 or 1) plus an enable $EN$ that says when to write. The D latch’s idea is to let $D$ and its complement $\\overline{D}$ play the roles of $S$ and $R$: they can never both be 1, so the forbidden input combination is impossible.',
        ja: '基本 SR ラッチには $S$、$R$ の 2 本の入力線が必要で、$S=R=1$ は禁止状態です。2 本の線をデータ信号で直接駆動すると、上流の論理エラーで同時に有効になり、結果が予測できなくなります。ディジタルシステムではデータ線 $D$（0 か 1）1 本と、「いつ書き込むか」を決めるイネーブル $EN$ 1 本のほうが扱いやすくなります。D ラッチの発想は、$D$ とその反転 $\\overline{D}$ をそれぞれ $S$ と $R$ の役に割り当て、両者が同時に 1 になることを原理的に防ぐことです。',
        ko: '기본 SR 래치는 $S$, $R$ 두 입력 선이 필요하고 $S=R=1$이 금지 상태입니다. 두 선을 데이터 신호로 직접 구동하면 상위 논리 오류로 동시에 유효해져 결과를 예측할 수 없습니다. 디지털 시스템은 데이터 선 $D$(0 또는 1) 하나와 ‘언제 쓸지’를 정하는 인에이블 $EN$ 하나를 더 선호합니다. D 래치의 발상은 $D$와 그 반전 $\\overline{D}$를 각각 $S$와 $R$ 역할에 배치해 둘이 동시에 1이 되는 일 자체를 원천적으로 막는 것입니다.',
      },
    },
    {
      title: { zh: '② 电路与信号流：反相器 + 两个与门 + SR 核心', en: '② Circuit and signal flow: inverter + two AND gates + SR core', ja: '② 回路と信号の流れ：インバータ＋AND 2 個＋SR コア', ko: '② 회로와 신호 흐름: 인버터 + AND 2개 + SR 코어' },
      text: {
        zh: '逻辑门型 D 锁存器由三部分组成：一个反相器把 $D$ 变成 $\\overline{D}$；两个受 $EN$ 控制的与门产生 $S=EN\\cdot D$ 和 $R=EN\\cdot \\overline{D}$；后面接一个 NOR 型 SR 锁存器。因为 $D\\cdot\\overline{D}=0$，所以 $S\\cdot R=EN^2\\cdot D\\cdot\\overline{D}=0$ 恒成立，禁止状态被彻底消除。传输门型 D 锁存器则用两个互补导通的传输门和反相器：$EN=1$ 时输入传输门 TG1 导通、反馈传输门 TG2 断开，$D$ 经反相器直通输出；$EN=0$ 时 TG1 断开、TG2 导通，首尾相接的反相器形成正反馈把状态锁住。',
        en: 'A gate-level D latch has three parts: an inverter turning $D$ into $\\overline{D}$; two AND gates gated by $EN$ that produce $S=EN\\cdot D$ and $R=EN\\cdot \\overline{D}$; and a NOR-type SR latch behind them. Since $D\\cdot\\overline{D}=0$, $S\\cdot R=0$ always holds, so the forbidden state is eliminated completely. A transmission-gate D latch uses two oppositely switched transmission gates and inverters instead: with $EN=1$ the input gate TG1 conducts and the feedback gate TG2 is open, so $D$ passes straight to the output; with $EN=0$ TG1 opens and TG2 closes, and the back-to-back inverters form a positive-feedback loop that holds the state.',
        ja: '論理ゲート型 D ラッチは 3 つの部分からなります。$D$ を $\\overline{D}$ にするインバータ、$EN$ で制御されて $S=EN\\cdot D$ と $R=EN\\cdot \\overline{D}$ を作る AND ゲート 2 個、そしてその後段の NOR 型 SR ラッチです。$D\\cdot\\overline{D}=0$ なので $S\\cdot R=0$ が常に成り立ち、禁止状態は完全に消えます。伝送ゲート型 D ラッチでは、相補的に導通する 2 つの伝送ゲートとインバータを使います。$EN=1$ では入力側の TG1 が導通し帰還側の TG2 が開くので $D$ がそのまま出力へ抜けます。$EN=0$ では TG1 が開き TG2 が閉じて、向かい合わせのインバータが正帰還ループを作り状態を保持します。',
        ko: '게이트 수준 D 래치는 세 부분으로 이루어집니다. $D$를 $\\overline{D}$로 바꾸는 인버터, $EN$으로 제어되어 $S=EN\\cdot D$와 $R=EN\\cdot \\overline{D}$를 만드는 AND 게이트 두 개, 그리고 뒤에 붙은 NOR형 SR 래치입니다. $D\\cdot\\overline{D}=0$이므로 $S\\cdot R=0$이 늘 성립해 금지 상태가 완전히 사라집니다. 전송 게이트형 D 래치는 상보적으로 켜지는 전송 게이트 두 개와 인버터를 씁니다. $EN=1$이면 입력 쪽 TG1이 통하고 궤환 쪽 TG2가 열려 $D$가 출력으로 곧장 전달됩니다. $EN=0$이면 TG1이 열리고 TG2가 닫혀 마주 보는 인버터가 정궤환 고리를 이루어 상태를 붙잡습니다.',
      },
    },
    {
      title: { zh: '③ 透明与锁存：EN=1 跟随，EN=0 保持', en: '③ Transparent and latched: follow when EN=1, hold when EN=0', ja: '③ 透明とラッチ：EN=1 で追従、EN=0 で保持', ko: '③ 투명과 래치: EN=1이면 따라가고 EN=0이면 유지' },
      text: {
        zh: '当 $EN=1$ 时两个与门打开：若 $D=0$，则 $S=0,R=1$，SR 核心被复位，$Q=0$；若 $D=1$，则 $S=1,R=0$，SR 核心被置位，$Q=1$。所以 $EN=1$ 期间 $Q$ 始终等于 $D$，称为“透明”。当 $EN=0$ 时两个与门都被封锁，$S=R=0$，SR 核心处于保持状态，$Q$ 保持 $EN$ 变低前瞬间的值，此时 $D$ 怎么变都与输出无关。把两种模式合起来就是特性方程 $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$：第一项是透明时写入的 $D$，第二项是锁存时保持的旧值 $Q^n$。',
        en: 'With $EN=1$ both AND gates are open: if $D=0$ then $S=0,R=1$, the SR core resets and $Q=0$; if $D=1$ then $S=1,R=0$, the core sets and $Q=1$. Thus $Q$ equals $D$ throughout $EN=1$, which is why the latch is called transparent. With $EN=0$ both AND gates are blocked, $S=R=0$, and the SR core holds whatever value $Q$ had just before $EN$ went low; changes on $D$ are ignored. Combined, the two modes give the characteristic equation $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$: the first term is the $D$ written while transparent, the second is the old $Q^n$ held while latched.',
        ja: '$EN=1$ では 2 つの AND ゲートが開きます。$D=0$ なら $S=0,R=1$ で SR コアがリセットされ $Q=0$、$D=1$ なら $S=1,R=0$ でセットされ $Q=1$ です。したがって $EN=1$ の間 $Q$ は常に $D$ に等しく、これが「透明」と呼ばれるゆえんです。$EN=0$ では両方の AND ゲートが閉じられ $S=R=0$ となり、SR コアは $EN$ が下がる直前の $Q$ を保持します。この間 $D$ がどう変わっても出力には関係しません。2 つのモードをまとめると特性方程式 $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$ になります。第 1 項が透明時に書き込まれる $D$、第 2 項がラッチ時に保持される旧値 $Q^n$ です。',
        ko: '$EN=1$이면 AND 게이트 두 개가 열립니다. $D=0$이면 $S=0,R=1$이 되어 SR 코어가 리셋되고 $Q=0$, $D=1$이면 $S=1,R=0$이 되어 세트되고 $Q=1$입니다. 따라서 $EN=1$인 동안 $Q$는 늘 $D$와 같으며, 그래서 ‘투명’하다고 부릅니다. $EN=0$이면 두 AND 게이트가 막혀 $S=R=0$이 되고, SR 코어는 $EN$이 낮아지기 직전의 $Q$ 값을 유지합니다. 이때 $D$가 어떻게 변해도 출력과는 무관합니다. 두 모드를 합치면 특성 방정식 $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$이 됩니다. 첫 항은 투명할 때 써 넣는 $D$, 둘째 항은 래치 중에 유지되는 이전 값 $Q^n$입니다.',
      },
    },
    {
      title: { zh: '④ 具体波形：哪些 D 的变化会被记住', en: '④ A concrete waveform: which changes of D get remembered', ja: '④ 具体的な波形：どの D の変化が覚えられるか', ko: '④ 구체적인 파형: 어떤 D 변화가 기억되는가' },
      text: {
        zh: '设初始 $Q=0$。先让 $EN=1$，$D$ 由 0 变 1，则 $Q$ 立即变为 1；$D$ 再变回 0，$Q$ 也跟着变 0；$D$ 又变 1，$Q$ 再变 1——透明期间每一次变化都传到输出。然后让 $EN$ 在 $D=1$ 时降为 0，$Q$ 就锁存在 1；此后 $EN=0$ 期间让 $D$ 按 0→1→0 来回跳，$Q$ 始终为 1。最后再打开 $EN=1$，此时若 $D=0$，$Q$ 才变回 0。实际芯片还要求 $D$ 在 $EN$ 下降沿前至少 $t_{SU}$ 稳定、之后至少保持 $t_H$，否则关断瞬间采到的可能是中间电平，$Q$ 可能进入亚稳态。',
        en: 'Start with $Q=0$. Set $EN=1$ and let $D$ go 0→1: $Q$ becomes 1 immediately; when $D$ returns to 0, $Q$ follows to 0; when $D$ rises again, $Q$ rises too — every change passes through while transparent. Now drop $EN$ to 0 while $D=1$: $Q$ latches at 1. While $EN=0$, toggle $D$ through 0→1→0 as much as you like; $Q$ stays 1. Only when $EN$ is opened again with $D=0$ does $Q$ return to 0. Real ICs also require $D$ to be stable for at least $t_{SU}$ before and $t_H$ after the falling edge of $EN$; otherwise the closing instant may sample an intermediate level and $Q$ may go metastable.',
        ja: '初期 $Q=0$ とします。$EN=1$ にして $D$ を 0→1 にすると $Q$ はすぐ 1 になり、$D$ が 0 に戻れば $Q$ も 0、再び 1 になれば $Q$ も 1 になります。透明な間はすべての変化が出力へ伝わります。次に $D=1$ のまま $EN$ を 0 に下げると $Q$ は 1 でラッチされます。$EN=0$ の間は $D$ を 0→1→0 と何度動かしても $Q$ は 1 のままです。再び $EN=1$ にし、そのとき $D=0$ ならようやく $Q$ は 0 に戻ります。実物の IC では、$EN$ 立ち下がりエッジの前に $D$ を $t_{SU}$ 以上、後に $t_H$ 以上安定させる必要があります。守らないと閉じる瞬間に中間電位をサンプルし、$Q$ が準安定になることがあります。',
        ko: '초기 $Q=0$에서 시작합니다. $EN=1$로 두고 $D$를 0→1로 올리면 $Q$가 즉시 1이 되고, $D$가 0으로 돌아가면 $Q$도 0, 다시 1이 되면 $Q$도 1이 됩니다. 투명한 동안에는 모든 변화가 출력으로 전달됩니다. 이제 $D=1$인 상태에서 $EN$을 0으로 내리면 $Q$가 1에서 래치됩니다. $EN=0$인 동안 $D$를 0→1→0으로 아무리 흔들어도 $Q$는 1 그대로입니다. 다시 $EN=1$로 열고 그때 $D=0$이면 비로소 $Q$가 0으로 돌아갑니다. 실제 칩은 $EN$ 하강 에지 전에 $D$를 $t_{SU}$ 이상, 후에 $t_H$ 이상 안정시켜야 합니다. 지키지 않으면 닫히는 순간 중간 전압을 샘플링해 $Q$가 준안정 상태에 빠질 수 있습니다.',
      },
    },
    {
      title: { zh: '⑤ 与 D 触发器有什么区别：两个锁存器才变成边沿触发', en: '⑤ How it differs from a D flip-flop: two latches make it edge-triggered', ja: '⑤ D フリップフロップとの違い：2 段でエッジトリガになる', ko: '⑤ D 플립플롭과의 차이: 래치 두 개가 에지 트리거를 만든다' },
      text: {
        zh: 'D 锁存器在整个 $EN=1$ 电平期间都透明，所以上游组合逻辑的毛刺、多次翻转会原样传到 $Q$；在同步流水线里，如果时钟高电平期间数据多次变化，后级可能在一个周期内误采多次，这就是“直通”或竞争冒险风险。把两个 D 锁存器串联，并让主锁存器在 $CP=0$ 时透明、从锁存器在 $CP=1$ 时透明（互补使能），就得到上升沿触发的主从 D 触发器：$CP=0$ 时主级采样 $D$、从级保持输出；$CP$ 由 0 升到 1 时主级锁住采样值、从级把它送到 $Q$，输出每个周期只在上升沿更新一次。因此 D 锁存器是电平敏感器件，D 触发器是边沿敏感器件；锁存器面积小、可在流水线中“时间借用”，但对毛刺没有过滤作用。',
        en: 'A D latch is transparent for the entire $EN=1$ level, so glitches and multiple transitions from upstream logic pass straight to $Q$; in a synchronous pipeline, data changing repeatedly during the high level could be captured several times in one cycle — a race-through hazard. Chain two D latches and let the master be transparent while $CP=0$ and the slave while $CP=1$ (complementary enables), and you get a positive-edge-triggered master–slave D flip-flop: with $CP=0$ the master samples $D$ while the slave holds the output; when $CP$ rises from 0 to 1, the master freezes its sample and the slave delivers it to $Q$, so the output updates only once per cycle at the rising edge. A D latch is therefore level-sensitive while a D flip-flop is edge-sensitive; latches are smaller and allow “time borrowing” in pipelines, but they do not filter out glitches.',
        ja: 'D ラッチは $EN=1$ のレベル期間全体にわたって透明なので、上流の組合せ論理のグリッチや複数回の変化がそのまま $Q$ へ抜けます。同期パイプラインでは、High レベルの間にデータが何度も変わると 1 周期で複数回取り込まれてしまう「突き抜け」の危険があります。D ラッチを 2 段直列にし、マスタを $CP=0$ で透明、スレーブを $CP=1$ で透明（相補イネーブル）にすると、立ち上がりエッジトリガのマスタ・スレーブ型 D フリップフロップになります。$CP=0$ ではマスタが $D$ をサンプルしスレーブは出力を保持し、$CP$ が 0 から 1 に上がるとマスタがサンプル値を固定し、スレーブがそれを $Q$ へ送るので、出力は 1 周期に立ち上がりエッジで 1 回だけ更新されます。つまり D ラッチはレベル感知、D フリップフロップはエッジ感知です。ラッチは小さくパイプラインで「時間の借用」ができますが、グリッチは取り除けません。',
        ko: 'D 래치는 $EN=1$인 레벨 구간 전체에서 투명하므로 상위 조합 논리의 글리치나 여러 번의 변화가 그대로 $Q$로 빠져나갑니다. 동기 파이프라인에서 하이 레벨 동안 데이터가 여러 번 변하면 한 주기에 여러 번 캡처될 수 있는 ‘관통’ 위험이 있습니다. D 래치 두 개를 직렬로 잇고 마스터는 $CP=0$일 때, 슬레이브는 $CP=1$일 때 투명하게(상보 인에이블) 만들면 상승 에지 트리거 마스터-슬레이브 D 플립플롭이 됩니다. $CP=0$에서는 마스터가 $D$를 샘플링하고 슬레이브는 출력을 유지하며, $CP$가 0에서 1로 올라가면 마스터가 샘플 값을 고정하고 슬레이브가 그것을 $Q$로 보내므로 출력은 한 주기에 상승 에지에서 딱 한 번만 갱신됩니다. 즉 D 래치는 레벨 감지, D 플립플롭은 에지 감지입니다. 래치는 작고 파이프라인에서 ‘시간 빌려쓰기’가 가능하지만 글리치를 걸러 내지는 못합니다.',
      },
    },
    {
      title: { zh: '⑥ 在系统中怎么用：74HC75、74HC373 与地址复用', en: '⑥ Where it fits in a system: 74HC75, 74HC373 and address multiplexing', ja: '⑥ システムでの使い道：74HC75、74HC373、アドレス多重分離', ko: '⑥ 시스템에서의 활용: 74HC75, 74HC373, 주소 다중화 분리' },
      text: {
        zh: '一片 74HC75 内含 4 个 D 锁存器，分成两组（LE12 控制第 1、2 路，LE34 控制第 3、4 路），每路都有 $Q$ 和 $\\overline{Q}$ 输出，适合暂存 4 位状态或控制字。一片 74HC373 内含 8 个 D 锁存器（正好 1 字节），LE 高电平透明、低电平锁存，输出端带三态门，由 $\\overline{OE}$ 控制，可直接挂在 8 位数据总线上，所以两片就能锁存 16 位。经典应用是 8051 单片机的 P0 口：P0 分时复用为低 8 位地址 $A_0$～$A_7$ 和数据 $D_0$～$D_7$，在 ALE 高电平期间地址通过 74HC373，ALE 下降沿把地址锁存住，之后 P0 就可以放心传输数据，而地址在整个总线周期内保持稳定。',
        en: 'One 74HC75 contains four D latches in two enable groups (LE12 controls latches 1–2, LE34 controls 3–4), each with $Q$ and $\\overline{Q}$ outputs — handy for holding a 4-bit state or control word. One 74HC373 holds eight D latches (exactly one byte); LE high is transparent, LE low latches, and three-state outputs controlled by $\\overline{OE}$ let it sit directly on an 8-bit data bus, so two chips latch 16 bits. The classic use is port P0 of the 8051: P0 time-multiplexes the low address byte $A_0$–$A_7$ with data $D_0$–$D_7$; while ALE is high the address flows through the 74HC373, the falling edge of ALE latches it, and P0 is then free for data while the address stays stable for the rest of the bus cycle.',
        ja: '74HC75 は 4 個の D ラッチを 2 組のイネーブル（LE12 が 1・2 回路、LE34 が 3・4 回路）に分けて内蔵し、各回路に $Q$ と $\\overline{Q}$ 出力があるので、4 ビットの状態や制御ワードの保持に便利です。74HC373 は 8 個の D ラッチ（ちょうど 1 バイト）を内蔵し、LE が High で透明、Low でラッチ、$\\overline{OE}$ で制御する 3 ステート出力を備えるので 8 ビットデータバスに直接つなげます。2 個で 16 ビットを保持できます。代表例は 8051 の P0 ポートです。P0 は下位 8 ビットアドレス $A_0$〜$A_7$ とデータ $D_0$〜$D_7$ を時分割で兼用します。ALE が High の間はアドレスが 74HC373 を通り、ALE の立ち下がりでアドレスがラッチされるので、その後 P0 をデータ転送に使ってもアドレスはバスサイクルの間ずっと安定しています。',
        ko: '74HC75 한 개에는 D 래치 4개가 두 조의 인에이블(LE12가 1·2번, LE34가 3·4번 제어)로 나뉘어 들어 있고 각 회로에 $Q$와 $\\overline{Q}$ 출력이 있어 4비트 상태나 제어 워드를 잠시 붙잡기에 좋습니다. 74HC373 한 개에는 D 래치 8개(정확히 1바이트)가 들어 있으며, LE가 높으면 투명·낮으면 래치하고 $\\overline{OE}$로 제어되는 3상태 출력을 갖추어 8비트 데이터 버스에 바로 달 수 있습니다. 두 개면 16비트를 저장합니다. 대표적인 예는 8051의 P0 포트입니다. P0는 하위 8비트 주소 $A_0$~$A_7$과 데이터 $D_0$~$D_7$을 시분할로 겸용합니다. ALE가 높은 동안 주소가 74HC373을 통과하고 ALE 하강 에지에서 주소가 래치되므로, 그 뒤 P0를 데이터 전송에 써도 주소는 버스 사이클 내내 안정적으로 유지됩니다.',
      },
    },
  ],
  pins: [
    {
      name: 'D',
      role: {
        zh: '数据输入：$EN=1$ 时直接决定 $Q$（$D=1$ 则 $Q=1$，$D=0$ 则 $Q=0$）；$EN=0$ 时被忽略。$EN$ 下降沿前后必须满足建立时间 $t_{SU}$ 与保持时间 $t_H$。',
        en: 'Data input: while $EN=1$ it directly sets $Q$ ($D=1$ gives $Q=1$, $D=0$ gives $Q=0$); while $EN=0$ it is ignored. It must meet setup time $t_{SU}$ and hold time $t_H$ around the falling edge of $EN$.',
        ja: 'データ入力。$EN=1$ の間は $Q$ を直接決め（$D=1$ なら $Q=1$、$D=0$ なら $Q=0$）、$EN=0$ では無視されます。$EN$ の立ち下がりエッジ前後でセットアップ時間 $t_{SU}$ とホールド時間 $t_H$ を満たす必要があります。',
        ko: '데이터 입력. $EN=1$인 동안 $Q$를 직접 결정하며($D=1$이면 $Q=1$, $D=0$이면 $Q=0$), $EN=0$이면 무시됩니다. $EN$ 하강 에지 앞뒤로 셋업 시간 $t_{SU}$와 홀드 시간 $t_H$를 지켜야 합니다.',
      },
    },
    {
      name: 'LE',
      role: {
        zh: '锁存使能（高有效）：$LE=1$ 透明，$Q$ 跟随 $D$；$LE=0$ 锁存，保持 $LE$ 变低前瞬间的值。74HC75 有 LE12（控制第 1、2 路）和 LE34（控制第 3、4 路）两组；74HC373 称为 LE，另配三态控制 $\\overline{OE}$。',
        en: 'Latch enable (active high): $LE=1$ is transparent and $Q$ follows $D$; $LE=0$ latches the value present just before $LE$ went low. The 74HC75 provides LE12 (latches 1–2) and LE34 (latches 3–4); the 74HC373 calls it LE and adds a three-state control $\\overline{OE}$.',
        ja: 'ラッチイネーブル（アクティブ High）。$LE=1$ で透明になり $Q$ が $D$ に追従し、$LE=0$ で $LE$ が下がる直前の値を保持します。74HC75 には LE12（1・2 回路）と LE34（3・4 回路）の 2 組があり、74HC373 では LE と呼び、別に 3 ステート制御 $\\overline{OE}$ を持ちます。',
        ko: '래치 인에이블(액티브 하이). $LE=1$이면 투명해져 $Q$가 $D$를 따르고, $LE=0$이면 $LE$가 낮아지기 직전의 값을 유지합니다. 74HC75에는 LE12(1·2번 회로)와 LE34(3·4번 회로) 두 조가 있고, 74HC373은 LE라 부르며 3상태 제어 $\\overline{OE}$를 따로 갖습니다.',
      },
    },
    {
      name: 'Q',
      role: {
        zh: '数据输出：透明时等于 $D$，锁存时保持最后写入的值。74HC373 的 Q 为三态输出，只有 $\\overline{OE}=0$ 时才驱动总线，$\\overline{OE}=1$ 时呈高阻态。',
        en: 'Data output: equals $D$ while transparent and holds the last written value while latched. On the 74HC373, Q is a three-state output that drives the bus only when $\\overline{OE}=0$ and goes high-impedance when $\\overline{OE}=1$.',
        ja: 'データ出力。透明時は $D$ に等しく、ラッチ時は最後に書き込まれた値を保ちます。74HC373 の Q は 3 ステート出力で、$\\overline{OE}=0$ のときだけバスを駆動し、$\\overline{OE}=1$ ではハイインピーダンスになります。',
        ko: '데이터 출력. 투명할 때는 $D$와 같고 래치 중에는 마지막으로 쓴 값을 유지합니다. 74HC373의 Q는 3상태 출력이라 $\\overline{OE}=0$일 때만 버스를 구동하고 $\\overline{OE}=1$이면 하이 임피던스가 됩니다.',
      },
    },
    {
      name: 'Q′',
      role: {
        zh: '互补输出：始终与 $Q$ 相反，可直接提供给需要反相数据的后级，省去一个反相器。74HC75 每路都提供 $Q$ 与 $Q′$；74HC373 只有 $Q$，没有 $Q′$。',
        en: 'Complementary output: always the inverse of $Q$, saving an inverter when downstream logic needs the inverted data. Every 74HC75 latch provides both $Q$ and $Q′$; the 74HC373 provides only $Q$, with no $Q′$.',
        ja: '相補出力。常に $Q$ の反対で、反転データが必要な後段にそのまま渡せるのでインバータ 1 個を省けます。74HC75 は各回路で $Q$ と $Q′$ の両方を出しますが、74HC373 は $Q$ のみで $Q′$ はありません。',
        ko: '상보 출력. 항상 $Q$의 반대로, 반전 데이터가 필요한 다음 단에 바로 넘길 수 있어 인버터 하나를 아낍니다. 74HC75는 회로마다 $Q$와 $Q′$를 모두 내보내지만 74HC373은 $Q$만 있고 $Q′$는 없습니다.',
      },
    },
    {
      name: 'VCC',
      role: {
        zh: '正电源：74HC 系列 2–6 V（5 V 典型）；靠近引脚接 0.1 µF 去耦电容到地。',
        en: 'Positive supply: 2–6 V for the 74HC family (5 V typical); place a 0.1 µF decoupling capacitor to ground near the pin.',
        ja: '正電源。74HC シリーズは 2〜6 V（5 V が典型）で、ピンの近くに 0.1 µF のデカップリングコンデンサを接地します。',
        ko: '양의 전원. 74HC 계열은 2~6 V(5 V가 일반적)이며, 핀 가까이에 0.1 µF 디커플링 커패시터를 접지로 연결합니다.',
      },
    },
    {
      name: 'GND',
      role: {
        zh: '参考地（0 V）：所有输入逻辑电平都以它为基准。',
        en: 'Ground reference (0 V): all input logic levels are measured relative to this pin.',
        ja: '基準グラウンド（0 V）。すべての入力論理レベルはこのピンを基準に測ります。',
        ko: '기준 접지(0 V). 모든 입력 논리 레벨은 이 핀을 기준으로 측정합니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '典型芯片 / 规模', en: 'Typical ICs / size', ja: '代表的な IC / 規模', ko: '대표 칩 / 규모' },
      value: {
        zh: '74HC75：4 路 D 锁存器，两组使能 LE12 / LE34，带 $Q$、$Q′$；74HC373：8 路 D 锁存器（1 字节），LE + 三态 $\\overline{OE}$；CD4042：4 路时钟控 D 锁存器',
        en: '74HC75: four D latches in two enable groups LE12 / LE34 with $Q$ and $Q′$; 74HC373: eight D latches (one byte) with LE and three-state $\\overline{OE}$; CD4042: four clocked D latches',
        ja: '74HC75：4 回路 D ラッチ、LE12 / LE34 の 2 組、$Q$・$Q′$ 付き。74HC373：8 回路 D ラッチ（1 バイト）、LE＋3 ステート $\\overline{OE}$。CD4042：4 回路クロック制御 D ラッチ',
        ko: '74HC75: 4회로 D 래치, LE12 / LE34 두 조, $Q$·$Q′$ 출력. 74HC373: 8회로 D 래치(1바이트), LE + 3상태 $\\overline{OE}$. CD4042: 4회로 클록 제어 D 래치',
      },
    },
    {
      label: { zh: '电源电压', en: 'Supply voltage', ja: '電源電圧', ko: '전원 전압' },
      value: {
        zh: '74HC75 / 74HC373：2–6 V（5 V 典型）；CD4042（4000 系列）：3–18 V',
        en: '74HC75 / 74HC373: 2–6 V (5 V typical); CD4042 (4000 series): 3–18 V',
        ja: '74HC75 / 74HC373：2〜6 V（5 V が典型）、CD4042（4000 シリーズ）：3〜18 V',
        ko: '74HC75 / 74HC373: 2~6 V(5 V 일반적), CD4042(4000 계열): 3~18 V',
      },
    },
    {
      label: { zh: '逻辑功能', en: 'Logic function', ja: '論理機能', ko: '논리 기능' },
      value: {
        zh: 'LE=1 透明（$Q^{n+1}=D$）；LE=0 保持（$Q^{n+1}=Q^n$）；无禁止输入组合',
        en: 'LE=1 transparent ($Q^{n+1}=D$); LE=0 hold ($Q^{n+1}=Q^n$); no forbidden input combination',
        ja: 'LE=1 で透明（$Q^{n+1}=D$）、LE=0 で保持（$Q^{n+1}=Q^n$）。禁止入力の組合せなし',
        ko: 'LE=1이면 투명($Q^{n+1}=D$), LE=0이면 유지($Q^{n+1}=Q^n$). 금지 입력 조합 없음',
      },
    },
    {
      label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延 tpd', ko: '전파 지연 tpd' },
      value: {
        zh: '5 V 时约十几纳秒量级（D→Q 与 LE→Q，随电源、负载电容和温度变化）',
        en: 'At 5 V, roughly teens of nanoseconds (D→Q and LE→Q; depends on supply, load capacitance and temperature)',
        ja: '5 V で十数 ns 程度（D→Q と LE→Q、電源・負荷容量・温度で変化）',
        ko: '5 V에서 십수 ns 수준(D→Q 및 LE→Q, 전원·부하 커패시턴스·온도에 따라 변함)',
      },
    },
    {
      label: { zh: '输出驱动', en: 'Output drive', ja: '出力駆動能力', ko: '출력 구동 능력' },
      value: {
        zh: '74HC 在 5 V 时典型 ±4 mA，可直接驱动若干 CMOS/TTL 输入；重负载或长线需加缓冲器',
        en: '74HC typically ±4 mA at 5 V, enough for several CMOS/TTL inputs; add a buffer for heavy loads or long lines',
        ja: '74HC は 5 V で典型 ±4 mA。CMOS/TTL 入力いくつかを直接駆動できますが、重負荷や長い配線にはバッファを追加します',
        ko: '74HC는 5 V에서 보통 ±4 mA로 CMOS/TTL 입력 여러 개를 직접 구동할 수 있으며, 무거운 부하나 긴 배선에는 버퍼를 추가합니다',
      },
    },
    {
      label: { zh: '动态时序', en: 'Dynamic timing', ja: '動的タイミング', ko: '동적 타이밍' },
      value: {
        zh: '相对 LE 下降沿的建立时间 $t_{SU}$、保持时间 $t_H$ 与最小 LE 脉宽 $t_W$ 均为纳秒量级（74HC 约 5–15 ns，具体查数据手册）',
        en: 'Setup $t_{SU}$ and hold $t_H$ around the LE falling edge and minimum LE pulse width $t_W$ are in the nanosecond range (about 5–15 ns for 74HC; consult the datasheet)',
        ja: 'LE 立ち下がりエッジに対するセットアップ $t_{SU}$、ホールド $t_H$、最小 LE パルス幅 $t_W$ はいずれも ns オーダー（74HC で約 5〜15 ns、データシート参照）',
        ko: 'LE 하강 에지 기준 셋업 $t_{SU}$, 홀드 $t_H$, 최소 LE 펄스 폭 $t_W$는 모두 ns 단위(74HC 약 5~15 ns, 데이터시트 확인)',
      },
    },
  ],
  formulas: [
    {
      title: { zh: '门级 D 锁存器的输入驱动', en: 'Gate-level drive of the D latch', ja: 'ゲート構成 D ラッチの入力駆動', ko: '게이트형 D 래치의 입력 구동' },
      tex: String.raw`S = EN\cdot D, \qquad R = EN\cdot \overline{D}, \qquad S\cdot R = 0`,
      note: {
        zh: '反相器保证 $D$ 与 $\\overline{D}$ 互补，因此两个与门输出不可能同时为 1；$EN=0$ 时两个与门都被封锁，$S=R=0$，SR 核心保持。',
        en: 'The inverter makes $D$ and $\\overline{D}$ complementary, so the two AND outputs can never both be 1. With $EN=0$ both AND gates are blocked, $S=R=0$, and the SR core holds.',
        ja: 'インバータにより $D$ と $\\overline{D}$ は必ず相補なので、2 つの AND 出力が同時に 1 になることはありません。$EN=0$ では両 AND が閉じられ $S=R=0$ となり、SR コアは保持します。',
        ko: '인버터 덕분에 $D$와 $\\overline{D}$는 항상 상보이므로 두 AND 출력이 동시에 1이 될 수 없습니다. $EN=0$이면 두 AND가 막혀 $S=R=0$이 되고 SR 코어는 유지합니다.',
      },
    },
    {
      title: { zh: '特性方程', en: 'Characteristic equation', ja: '特性方程式', ko: '특성 방정식' },
      tex: String.raw`Q^{n+1} = EN\cdot D + \overline{EN}\,Q^n`,
      note: {
        zh: '$EN=1$ 时 $Q^{n+1}=D$；$EN=0$ 时 $Q^{n+1}=Q^n$。注意这里的 $EN$ 是高有效使能，若芯片给出的是低有效使能 $\\overline{EN}$，公式中两者互换。',
        en: 'With $EN=1$, $Q^{n+1}=D$; with $EN=0$, $Q^{n+1}=Q^n$. Here $EN$ is active high — if a chip provides an active-low enable $\\overline{EN}$, swap the two terms.',
        ja: '$EN=1$ なら $Q^{n+1}=D$、$EN=0$ なら $Q^{n+1}=Q^n$。ここでは $EN$ をアクティブ High としています。アクティブ Low の $\\overline{EN}$ を使う場合は 2 項を入れ替えます。',
        ko: '$EN=1$이면 $Q^{n+1}=D$, $EN=0$이면 $Q^{n+1}=Q^n$입니다. 여기서 $EN$은 액티브 하이이며, 액티브 로우 $\\overline{EN}$을 쓰는 칩이라면 두 항을 맞바꿉니다.',
      },
    },
    {
      title: { zh: '透明与锁存（电平敏感）', en: 'Transparent and latched (level-sensitive)', ja: '透明とラッチ（レベル感知）', ko: '투명과 래치(레벨 감지)' },
      tex: String.raw`Q^{n+1} = \begin{cases} D, & EN=1 \\ Q^n, & EN=0 \end{cases}`,
      note: {
        zh: '它不是只在时钟沿采样：$EN=1$ 的整段时间里 $Q$ 都跟随 $D$，$EN$ 变 0 后 $D$ 的变化才被忽略。',
        en: 'It does not sample only at a clock edge: $Q$ follows $D$ for the whole time $EN=1$, and changes on $D$ are ignored only after $EN$ goes to 0.',
        ja: 'クロックエッジだけでサンプルするのではありません。$EN=1$ の間ずっと $Q$ は $D$ に追従し、$EN$ が 0 になってから $D$ の変化が無視されます。',
        ko: '클록 에지에서만 샘플링하는 것이 아닙니다. $EN=1$인 동안 내내 $Q$가 $D$를 따르고, $EN$이 0이 된 뒤부터 $D$의 변화가 무시됩니다.',
      },
    },
    {
      title: { zh: '两个 D 锁存器构成上升沿主从 D 触发器', en: 'Two D latches form a positive-edge master–slave D flip-flop', ja: '2 つの D ラッチで立ち上がりエッジ主従 D フリップフロップ', ko: 'D 래치 두 개로 상승 에지 마스터-슬레이브 D 플립플롭' },
      tex: String.raw`EN_{\text{M}} = \overline{CP}, \qquad EN_{\text{S}} = CP`,
      note: {
        zh: '$CP=0$ 时主锁存器透明采样 $D$、从锁存器保持输出；$CP$ 上升沿后主锁存器锁住采样值、从锁存器透明并把该值送到 $Q$，因此输出只在 $CP$ 上升沿更新一次。交换两路使能即得下降沿触发。',
        en: 'While $CP=0$ the master is transparent and samples $D$, while the slave holds the output; on the rising edge of $CP$ the master freezes its sample and the slave becomes transparent, delivering that value to $Q$. The output therefore updates once per rising edge. Swapping the two enables gives falling-edge triggering.',
        ja: '$CP=0$ ではマスタが透明になって $D$ をサンプルし、スレーブは出力を保持します。$CP$ の立ち上がり後はマスタがサンプル値を固定し、スレーブが透明になってその値を $Q$ へ送るので、出力は $CP$ 立ち上がりで 1 回だけ更新されます。2 つのイネーブルを入れ替えれば立ち下がりエッジトリガになります。',
        ko: '$CP=0$일 때 마스터가 투명해져 $D$를 샘플링하고 슬레이브는 출력을 유지합니다. $CP$ 상승 에지 뒤에는 마스터가 샘플 값을 고정하고 슬레이브가 투명해져 그 값을 $Q$로 보내므로 출력은 $CP$ 상승 에지마다 한 번만 갱신됩니다. 두 인에이블을 맞바꾸면 하강 에지 트리거가 됩니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '数据总线与 I/O 端口锁存', en: 'Data-bus and I/O port latching', ja: 'データバスと I/O ポートのラッチ', ko: '데이터 버스와 I/O 포트 래치' },
      text: {
        zh: '单片机数据总线上的数据只在一两个时钟周期内有效，外设（LED 排、继电器、并行输出口）却需要一直看到同一个值。用一片 74HC373（8 位、带三态输出）或 74HC573，把 LE 接写选通、$\\overline{OE}$ 接地，就能在写脉冲结束时把 1 字节数据锁住，总线随后可以去服务其他器件。',
        en: 'Data on a microcontroller bus is valid for only a clock cycle or two, while a peripheral (LED bank, relay, parallel output port) must keep seeing the same value. One 74HC373 (8-bit with three-state outputs) or 74HC573 with LE driven by the write strobe and $\\overline{OE}$ tied low latches one byte at the end of the write pulse, freeing the bus for other devices.',
        ja: 'マイコンのデータバス上のデータは 1〜2 クロックしか有効でないのに、外設（LED 群、リレー、パラレル出力ポート）はずっと同じ値を見ている必要があります。8 ビット・3 ステート出力の 74HC373 や 74HC573 を使い、LE に書き込みストローブ、$\\overline{OE}$ を接地すれば、書き込みパルスの終わりに 1 バイトを保持でき、バスはほかのデバイスのために空きます。',
        ko: '마이크로컨트롤러 버스 위의 데이터는 한두 클록 동안만 유효한데, 주변 장치(LED 묶음, 릴레이, 병렬 출력 포트)는 같은 값을 계속 보고 있어야 합니다. 8비트 3상태 출력 74HC373이나 74HC573을 쓰고 LE에 쓰기 스트로브, $\\overline{OE}$를 접지하면 쓰기 펄스가 끝날 때 1바이트를 붙잡아 두고 버스는 다른 장치를 위해 비울 수 있습니다.',
      },
    },
    {
      title: { zh: '地址/数据分时复用的解复用', en: 'Demultiplexing a time-multiplexed address/data bus', ja: 'アドレス・データ多重バスの分離', ko: '주소/데이터 시분할 버스 분리' },
      text: {
        zh: '8051 等单片机的 P0 口在总线周期前半段输出低 8 位地址 $A_0$～$A_7$，后半段传输数据 $D_0$～$D_7$。用 74HC373 接在 P0 上，ALE 高电平时地址透明通过，ALE 下降沿把地址锁存到 $Q$ 端并保持整个周期；这样外部存储器或外设同时看到稳定的 $A_0$～$A_7$ 和数据，引脚数因此省下一半。',
        en: 'Port P0 of a microcontroller like the 8051 outputs the low address byte $A_0$–$A_7$ in the first half of a bus cycle and transfers data $D_0$–$D_7$ in the second half. Put a 74HC373 on P0: the address passes through while ALE is high, and the falling edge of ALE latches it onto Q for the rest of the cycle. External memory or peripherals then see stable $A_0$–$A_7$ together with the data, saving half the package pins.',
        ja: '8051 などの P0 ポートは、バスサイクルの前半で下位 8 ビットアドレス $A_0$〜$A_7$ を出し、後半でデータ $D_0$〜$D_7$ を転送します。P0 に 74HC373 を付ければ、ALE が High の間はアドレスがそのまま通り、ALE の立ち下がりでアドレスが Q にラッチされてサイクル全体で保持されます。外部メモリや周辺機器は安定した $A_0$〜$A_7$ とデータを同時に見られ、ピン数を半分に節約できます。',
        ko: '8051 같은 마이크로컨트롤러의 P0 포트는 버스 사이클 앞부분에 하위 8비트 주소 $A_0$~$A_7$을 내보내고 뒷부분에 데이터 $D_0$~$D_7$을 전송합니다. P0에 74HC373을 달면 ALE가 높은 동안 주소가 그대로 통과하고, ALE 하강 에지에서 주소가 Q에 래치되어 사이클 내내 유지됩니다. 외부 메모리나 주변 장치는 안정된 $A_0$~$A_7$과 데이터를 동시에 볼 수 있어 핀 수를 절반으로 아낍니다.',
      },
    },
    {
      title: { zh: '数码管、继电器等外设输出保持', en: 'Holding outputs for displays, relays and other peripherals', ja: '表示器やリレーなど外設出力の保持', ko: '표시기·릴레이 등 주변 장치 출력 유지' },
      text: {
        zh: '段码或开关控制字只需偶尔更新，却要持续输出。用 74HC573 锁存段码后，单片机总线可以去刷新其他显示器或读传感器，段码保持不变；多位数码管还可以配合位选信号分时刷新，用少量引脚驱动很多段。',
        en: 'Segment codes or switch control words are updated only occasionally but must be driven continuously. Latch the segment code in a 74HC573 and the microcontroller bus is free to refresh other displays or read sensors while the segments hold their state; with digit-select lines, a few pins can time-share many digits.',
        ja: 'セグメントコードやスイッチ制御ワードはたまにしか更新しないのに、常に出力し続ける必要があります。74HC573 でセグメントコードをラッチすれば、マイコンのバスは他の表示器の更新やセンサ読み出しに使え、セグメントはその間も保持されます。桁選択線と組み合わせれば、少ないピンで多桁を時分割表示できます。',
        ko: '세그먼트 코드나 스위치 제어 워드는 가끔 갱신하지만 계속 출력해야 합니다. 74HC573에 세그먼트 코드를 래치해 두면 마이크로컨트롤러 버스는 다른 표시기를 갱신하거나 센서를 읽는 데 쓸 수 있고, 세그먼트는 그동안 값을 유지합니다. 자리 선택선과 함께 쓰면 적은 핀으로 여러 자리를 시분할 구동할 수 있습니다.',
      },
    },
    {
      title: { zh: '构成主从触发器与流水线时间借用', en: 'Building master–slave flip-flops and time borrowing in pipelines', ja: '主従フリップフロップの構成とパイプラインの時間借用', ko: '마스터-슬레이브 플립플롭 구성과 파이프라인 시간 빌려쓰기' },
      text: {
        zh: '把两个 D 锁存器用互补使能级联，就得到边沿触发的 D 触发器；教材中主从 D 触发器的内部正是这样工作的。在高速同步流水线中，设计者还故意让相邻级用不同相位的锁存器，使较慢的一级可以向下一级“借时间”，在同等工艺下获得比纯边沿触发器更高的性能，但必须仔细分析透明窗口内的时序。',
        en: 'Cascading two D latches with complementary enables produces an edge-triggered D flip-flop; that is exactly how the textbook master–slave D flip-flop works inside. In high-speed synchronous pipelines, designers also run adjacent stages on opposite-phase latches so a slower stage can “borrow time” from the next one, gaining performance over an all-flip-flop design in the same process — but timing through the transparent window must be analyzed carefully.',
        ja: '2 つの D ラッチを相補イネーブルで縦続するとエッジトリガ型 D フリップフロップになり、教科書のマスタ・スレーブ型 D フリップフロップの内部もまさにこの動作です。高速同期パイプラインでは、隣り合う段を逆相のラッチで動かして遅い段が次の段から「時間を借りる」設計も行われ、同じプロセスで全段フリップフロップより高い性能を得られます。ただし透明期間のタイミングを慎重に解析する必要があります。',
        ko: 'D 래치 두 개를 상보 인에이블로 직렬 연결하면 에지 트리거 D 플립플롭이 되며, 교과서의 마스터-슬레이브 D 플립플롭 내부도 바로 이렇게 동작합니다. 고속 동기 파이프라인에서는 인접한 단을 서로 반대 위상의 래치로 돌려 느린 단이 다음 단에서 ‘시간을 빌려’ 쓰게 하는 설계도 하며, 같은 공정에서 전부 플립플롭으로만 만든 설계보다 높은 성능을 얻습니다. 다만 투명 구간의 타이밍을 세심하게 분석해야 합니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把 D 锁存器当 D 触发器使用', en: 'Using a D latch where a D flip-flop is needed', ja: 'D ラッチを D フリップフロップの代わりに使う', ko: 'D 래치를 D 플립플롭 자리에 쓰기' },
      text: {
        zh: '锁存器在 $EN=1$ 的整个电平期间透明，输入端的毛刺、多次翻转都会直接传到输出；同步电路若需要“每个时钟沿只采样一次”，必须用边沿触发器（两个 D 锁存器主从级联或专用 D FF 芯片）。',
        en: 'A latch is transparent for the whole $EN=1$ level, so input glitches and repeated transitions run straight to the output. When a synchronous circuit needs “sample once per clock edge”, use an edge-triggered flip-flop (two latches in master–slave or a dedicated D flip-flop IC).',
        ja: 'ラッチは $EN=1$ のレベル期間ずっと透明なので、入力のグリッチや複数回の変化がそのまま出力へ届きます。同期回路で「クロックエッジごとに 1 回だけサンプル」したいなら、エッジトリガ型フリップフロップ（2 段の主従構成か専用 D フリップフロップ IC）を使ってください。',
        ko: '래치는 $EN=1$인 레벨 구간 내내 투명하므로 입력 글리치나 여러 번의 변화가 그대로 출력까지 갑니다. 동기 회로에서 ‘클록 에지마다 한 번만 샘플링’해야 한다면 에지 트리거 플립플롭(래치 두 개의 마스터-슬레이브 구성 또는 전용 D 플립플롭 칩)을 쓰세요.',
      },
    },
    {
      title: { zh: '忽略 LE 下降沿的建立时间与保持时间', en: 'Ignoring setup and hold around the falling edge of LE', ja: 'LE 立ち下がりエッジのセットアップ・ホールド時間を無視する', ko: 'LE 하강 에지의 셋업·홀드 시간 무시' },
      text: {
        zh: '锁存器真正“抓数”的时刻是 $EN$ 从 1 变 0 的下降沿：$D$ 必须在该沿之前至少 $t_{SU}$ 就稳定，并在沿之后继续保持 $t_H$。若 $D$ 恰在关断瞬间变化，输出可能进入亚稳态，后级采到 0 还是 1 无法保证。',
        en: 'The moment a latch actually captures data is the falling edge of $EN$ from 1 to 0: $D$ must be stable at least $t_{SU}$ before that edge and remain stable for $t_H$ after it. If $D$ changes right at the closing instant, the output may go metastable and downstream logic cannot rely on a 0 or 1.',
        ja: 'ラッチが実際にデータを取り込むのは $EN$ が 1 から 0 へ下がる立ち下がりエッジです。$D$ はそのエッジの少なくとも $t_{SU}$ 前から安定し、エッジ後も $t_H$ の間保つ必要があります。閉じる瞬間に $D$ が変わると出力が準安定になり、後段は 0 とも 1 とも保証できません。',
        ko: '래치가 실제로 데이터를 붙잡는 순간은 $EN$이 1에서 0으로 떨어지는 하강 에지입니다. $D$는 그 에지 최소 $t_{SU}$ 전부터 안정해야 하고 에지 뒤로도 $t_H$ 동안 유지되어야 합니다. 닫히는 순간에 $D$가 변하면 출력이 준안정에 빠져 다음 단은 0인지 1인지 보장할 수 없습니다.',
      },
    },
    {
      title: { zh: '把 74HC75 的输出直接并接到共享总线', en: 'Wiring 74HC75 outputs directly onto a shared bus', ja: '74HC75 の出力を共有バスへ直結する', ko: '74HC75 출력을 공유 버스에 곧바로 병렬 연결하기' },
      text: {
        zh: '74HC75 的输出始终是推挽驱动，没有三态控制；把两片输出直接连在一起，一个输出高、一个输出低时会形成大电流通路，既读不到正确数据还可能损坏芯片。需要挂总线时应选带 $\\overline{OE}$ 三态输出的 74HC373 / 74HC573，并保证同一时刻只有一个器件使能。',
        en: '74HC75 outputs are always driven push-pull with no three-state control. Tying two outputs together lets one drive high while the other drives low, creating a large current path that corrupts the data and may damage the chips. For bus sharing use the 74HC373 / 74HC573 with $\\overline{OE}$ three-state outputs and enable only one device at a time.',
        ja: '74HC75 の出力は常にプッシュプル駆動で、3 ステート制御はありません。2 つの出力を直結すると、片方が High・もう片方が Low のときに大電流が流れ、正しいデータが読めないばかりか素子を壊すおそれがあります。バス共有には $\\overline{OE}$ 付き 3 ステート出力の 74HC373 / 74HC573 を選び、同時に 1 個だけをイネーブルにしてください。',
        ko: '74HC75의 출력은 항상 푸시풀 구동이라 3상태 제어가 없습니다. 두 출력을 곧바로 묶으면 한쪽이 높고 다른 쪽이 낮을 때 큰 전류가 흘러 데이터가 깨지고 칩이 다칠 수 있습니다. 버스 공유에는 $\\overline{OE}$ 3상태 출력이 있는 74HC373 / 74HC573을 쓰고 한 번에 하나만 인에이블하세요.',
      },
    },
    {
      title: { zh: '使能端常接高电平或输入悬空', en: 'Tying enable permanently high or leaving inputs floating', ja: 'イネーブルを常時 High にする／入力を浮かせる', ko: '인에이블을 항상 높게 두거나 입력을 떠 있게 두기' },
      text: {
        zh: '若把 LE 直接接 VCC，锁存器就永远处于透明状态，完全失去记忆功能，后级会一直看到上游的抖动。CMOS 的 LE、D 输入也不能悬空，否则可能采集到不确定电平并增加静态功耗；不用的锁存器应把 LE 接 0（或 D 接固定电平、LE 接 0）使其保持安静。',
        en: 'Tying LE straight to VCC keeps the latch transparent forever, so it loses all memory and passes every upstream wiggle to its output. CMOS LE and D inputs must not float either, or they may pick up an undefined level and waste static power; park unused latches with LE tied to 0 (and D tied to a fixed level).',
        ja: 'LE を VCC に直結するとラッチは常に透明のままになり、記憶機能を失って上流の揺れをそのまま後段へ流します。CMOS の LE や D 入力も浮かせてはいけません。不定なレベルを拾って静的消費電力を増やすおそれがあります。未使用のラッチは LE を 0 に固定し、D も固定レベルにしておきます。',
        ko: 'LE를 VCC에 바로 연결하면 래치가 항상 투명 상태가 되어 기억 기능을 잃고 상위 회로의 흔들림을 그대로 전달합니다. CMOS의 LE와 D 입력도 떠 있게 두면 안 됩니다. 정의되지 않은 레벨을 주워 정적 전력을 낭비할 수 있습니다. 쓰지 않는 래치는 LE를 0에 고정하고 D도 고정 레벨로 두세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '功能：$EN=1$ 时 $Q^{n+1}=D$（透明），$EN=0$ 时 $Q$ 保持；特性方程 $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$。',
      '结构：反相器 + 两个受 $EN$ 控制的与门 + SR 锁存器，$S=EN\\cdot D$、$R=EN\\cdot \\overline{D}$ 保证 $S\\cdot R=0$，从根上消除禁止态。',
      '波形：$EN=1$ 期间 $Q$ 实时跟随 $D$ 的每一次变化；$Q$ 锁存的是 $EN$ 下降沿前瞬间的 $D$，之后 $D$ 再变也全部忽略。',
      '概念：D 锁存器电平敏感，D 触发器边沿敏感；两个 D 锁存器互补使能级联成主从 D 触发器；74HC75 无三态，74HC373 / 74HC573 有三态 $\\overline{OE}$。',
    ],
    en: [
      'Function: $Q^{n+1}=D$ while $EN=1$ (transparent), and $Q$ holds while $EN=0$; characteristic equation $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$.',
      'Structure: inverter + two AND gates gated by $EN$ + SR latch; $S=EN\\cdot D$ and $R=EN\\cdot \\overline{D}$ guarantee $S\\cdot R=0$, removing the forbidden state at the root.',
      'Waveforms: while $EN=1$, $Q$ tracks every change of $D$; the value latched is $D$ just before the falling edge of $EN$, and all later changes of $D$ are ignored.',
      'Concepts: a D latch is level-sensitive, a D flip-flop is edge-sensitive; two D latches with complementary enables make a master–slave D flip-flop; 74HC75 has no three-state, while 74HC373 / 74HC573 have $\\overline{OE}$ three-state outputs.',
    ],
    ja: [
      '機能：$EN=1$ で $Q^{n+1}=D$（透明）、$EN=0$ で $Q$ を保持。特性方程式は $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$。',
      '構成：インバータ＋$EN$ で制御する AND 2 個＋SR ラッチ。$S=EN\\cdot D$、$R=EN\\cdot \\overline{D}$ により $S\\cdot R=0$ が保証され、禁止状態を根本から排除。',
      '波形：$EN=1$ の間 $Q$ は $D$ の変化すべてに追従し、$EN$ の立ち下がり直前の $D$ をラッチする。その後に $D$ が変わっても無視される。',
      '概念：D ラッチはレベル感知、D フリップフロップはエッジ感知。2 つの D ラッチを相補イネーブルで縦続すると主従 D フリップフロップになる。74HC75 は 3 ステートなし、74HC373 / 74HC573 は $\\overline{OE}$ の 3 ステート付き。',
    ],
    ko: [
      '기능: $EN=1$이면 $Q^{n+1}=D$(투명), $EN=0$이면 $Q$ 유지. 특성 방정식은 $Q^{n+1}=EN\\cdot D+\\overline{EN}Q^n$입니다.',
      '구조: 인버터 + $EN$으로 제어되는 AND 게이트 두 개 + SR 래치. $S=EN\\cdot D$, $R=EN\\cdot \\overline{D}$라서 $S\\cdot R=0$이 보장되고 금지 상태가 원천적으로 사라집니다.',
      '파형: $EN=1$인 동안 $Q$는 $D$의 모든 변화를 따라가고, $EN$ 하강 에지 직전의 $D$를 래치한 뒤에는 $D$가 변해도 모두 무시합니다.',
      '개념: D 래치는 레벨 감지, D 플립플롭은 에지 감지입니다. D 래치 두 개를 상보 인에이블로 직렬 연결하면 마스터-슬레이브 D 플립플롭이 됩니다. 74HC75는 3상태가 없고 74HC373 / 74HC573은 $\\overline{OE}$ 3상태 출력이 있습니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '关于高有效使能（EN）的 D 锁存器，下列说法正确的是？',
        en: 'Which statement about a D latch with an active-high enable (EN) is correct?',
        ja: 'アクティブ High イネーブル（EN）の D ラッチについて正しいものはどれ？',
        ko: '액티브 하이 인에이블(EN)을 쓰는 D 래치에 대한 설명으로 옳은 것은?',
      },
      options: {
        zh: ['EN=1 时透明（Q 跟随 D），EN=0 时保持', 'EN=1 时保持，EN=0 时透明（Q 跟随 D）', 'EN=1 且 D=1 时进入禁止状态', '它只在时钟上升沿采样 D'],
        en: ['EN=1 is transparent (Q follows D); EN=0 holds', 'EN=1 holds; EN=0 is transparent (Q follows D)', 'It enters a forbidden state when EN=1 and D=1', 'It samples D only on the rising clock edge'],
        ja: ['EN=1 で透明（Q が D に追従）、EN=0 で保持', 'EN=1 で保持、EN=0 で透明（Q が D に追従）', 'EN=1 かつ D=1 で禁止状態になる', 'クロックの立ち上がりエッジだけで D をサンプルする'],
        ko: ['EN=1이면 투명(Q가 D를 따름), EN=0이면 유지', 'EN=1이면 유지, EN=0이면 투명(Q가 D를 따름)', 'EN=1이고 D=1이면 금지 상태가 된다', '클록 상승 에지에서만 D를 샘플링한다'],
      },
      answer: 0,
      explain: {
        zh: '$EN=1$ 时两个与门打开，$S=D$、$R=\\overline{D}$，SR 核心被 D 驱动，故 $Q=D$；$EN=0$ 时 $S=R=0$，保持原值。因为 $D$ 与 $\\overline{D}$ 互补，$S\\cdot R=0$ 恒成立，不存在禁止状态。它只在 $EN$ 整个高电平期间透明，并非只在时钟沿采样，所以最后一项是 D 触发器的特征。',
        en: 'With $EN=1$ both AND gates are open, $S=D$ and $R=\\overline{D}$, so the SR core is driven by D and $Q=D$; with $EN=0$, $S=R=0$ and the old value is held. Since $D$ and $\\overline{D}$ are complementary, $S\\cdot R=0$ always holds and no forbidden state exists. It is transparent for the whole $EN=1$ level rather than sampling at a clock edge, so the last option describes a D flip-flop.',
        ja: '$EN=1$ では 2 つの AND が開き $S=D$、$R=\\overline{D}$ となって SR コアが D で駆動されるので $Q=D$ です。$EN=0$ では $S=R=0$ となり元の値を保持します。$D$ と $\\overline{D}$ は相補なので $S\\cdot R=0$ が常に成り立ち、禁止状態はありません。$EN=1$ のレベル期間全体で透明であり、クロックエッジだけでサンプルするのは D フリップフロップの特徴です。',
        ko: '$EN=1$이면 두 AND가 열려 $S=D$, $R=\\overline{D}$가 되고 SR 코어가 D로 구동되므로 $Q=D$입니다. $EN=0$이면 $S=R=0$이 되어 원래 값을 유지합니다. $D$와 $\\overline{D}$가 상보이므로 $S\\cdot R=0$이 늘 성립하며 금지 상태가 없습니다. $EN=1$인 레벨 구간 전체에서 투명하고, 클록 에지에서만 샘플링하는 것은 D 플립플롭의 특징입니다.',
      },
    },
    {
      question: {
        zh: 'D 锁存器当前 $Q=1$，且 $EN=0$。此时 $D$ 由 1 变为 0，$Q$ 如何变化？',
        en: 'A D latch currently has $Q=1$ and $EN=0$. If $D$ changes from 1 to 0, what happens to $Q$?',
        ja: 'D ラッチが現在 $Q=1$、$EN=0$ です。このとき $D$ が 1 から 0 に変わると $Q$ はどうなる？',
        ko: 'D 래치가 현재 $Q=1$, $EN=0$입니다. 이때 $D$가 1에서 0으로 변하면 $Q$는 어떻게 될까요?',
      },
      options: {
        zh: ['Q 立即变为 0', 'Q 变为 0，同时 Q′ 也变为 0', 'Q 保持 1 不变', 'Q 在 1 和 0 之间振荡'],
        en: ['Q immediately becomes 0', 'Q becomes 0 and Q′ also becomes 0', 'Q stays at 1', 'Q oscillates between 1 and 0'],
        ja: ['Q はすぐ 0 になる', 'Q が 0 になり、Q′ も 0 になる', 'Q は 1 のまま変わらない', 'Q は 1 と 0 の間で発振する'],
        ko: ['Q가 즉시 0이 된다', 'Q가 0이 되고 Q′도 0이 된다', 'Q는 1 그대로 유지된다', 'Q가 1과 0 사이에서 진동한다'],
      },
      answer: 2,
      explain: {
        zh: '$EN=0$ 时两个与门输出恒为 $S=R=0$，SR 核心处于保持状态，$D$ 的变化被封锁，$Q$ 继续保持锁存前的 1。若 $EN=1$，$Q$ 才会跟随 $D$ 变为 0；$Q=Q′=0$ 只可能出现在 SR 锁存器的禁止状态，而 D 锁存器结构上不会出现。',
        en: 'With $EN=0$ both AND outputs are fixed at $S=R=0$, the SR core holds, and changes on $D$ are blocked, so $Q$ keeps the latched 1. Only with $EN=1$ would $Q$ follow $D$ to 0. Having $Q=Q′=0$ can happen only in the forbidden state of an SR latch, which the D latch’s structure prevents.',
        ja: '$EN=0$ では両 AND の出力が $S=R=0$ に固定され、SR コアは保持状態になるので $D$ の変化は遮断され、$Q$ はラッチ前の 1 を保ちます。$EN=1$ のときだけ $Q$ は $D$ に追従して 0 になります。$Q=Q′=0$ は SR ラッチの禁止状態でのみ起こり得るもので、D ラッチの構造では生じません。',
        ko: '$EN=0$이면 두 AND 출력이 $S=R=0$으로 고정되어 SR 코어가 유지 상태가 되고 $D$의 변화가 차단되므로, $Q$는 래치 전의 1을 그대로 지킵니다. $EN=1$일 때만 $Q$가 $D$를 따라 0이 됩니다. $Q=Q′=0$은 SR 래치의 금지 상태에서만 가능하며 D 래치 구조에서는 생기지 않습니다.',
      },
    },
    {
      question: {
        zh: '用两个 D 锁存器构成上升沿触发的主从 D 触发器（CP 为时钟），使能端应如何连接？',
        en: 'To build a positive-edge-triggered master–slave D flip-flop from two D latches (CP is the clock), how should the enables be connected?',
        ja: '2 つの D ラッチで立ち上がりエッジトリガの主従 D フリップフロップを作る（CP はクロック）とき、イネーブルはどう接続する？',
        ko: 'D 래치 두 개로 상승 에지 트리거 마스터-슬레이브 D 플립플롭을 만들 때(CP는 클록), 인에이블은 어떻게 연결할까요?',
      },
      options: {
        zh: ['两个锁存器的 EN 都接 CP', '主锁存器 EN=CP，从锁存器 EN=CP′', '两个锁存器的 EN 都接 CP′', '主锁存器 EN=CP′，从锁存器 EN=CP'],
        en: ['Both latches have EN connected to CP', 'Master EN=CP, slave EN=CP′', 'Both latches have EN connected to CP′', 'Master EN=CP′, slave EN=CP'],
        ja: ['両方のラッチの EN を CP に接続', 'マスタ EN=CP、スレーブ EN=CP′', '両方のラッチの EN を CP′ に接続', 'マスタ EN=CP′、スレーブ EN=CP'],
        ko: ['두 래치의 EN을 모두 CP에 연결', '마스터 EN=CP, 슬레이브 EN=CP′', '두 래치의 EN을 모두 CP′에 연결', '마스터 EN=CP′, 슬레이브 EN=CP'],
      },
      answer: 3,
      explain: {
        zh: '上升沿触发要求：$CP=0$ 时主锁存器透明采样 $D$、从锁存器锁住输出；$CP$ 由 0 升到 1 时主锁存器关闭并保存采样值，从锁存器透明并把该值送到 $Q$，于是输出只在上升沿更新。因此主级 $EN=CP′$、从级 $EN=CP$。若反过来（主级接 CP、从级接 CP′）则是下降沿触发；两个都接 CP 会同时透明，无法隔离输入与输出。',
        en: 'Positive-edge triggering needs the master transparent while $CP=0$ to sample $D$, with the slave holding the output; when $CP$ rises from 0 to 1 the master closes and keeps its sample while the slave becomes transparent and delivers it to $Q$, so the output updates only at the rising edge. Hence master $EN=CP′$ and slave $EN=CP$. Reversing them gives falling-edge triggering; tying both to CP makes both transparent at once, so input and output are never isolated.',
        ja: '立ち上がりエッジトリガでは、$CP=0$ の間はマスタが透明になって $D$ をサンプルし、スレーブが出力を保持する必要があります。$CP$ が 0 から 1 に上がるとマスタが閉じてサンプル値を保ち、スレーブが透明になってその値を $Q$ へ送るので、出力は立ち上がりでのみ更新されます。したがってマスタ $EN=CP′$、スレーブ $EN=CP$ です。逆にすると立ち下がりエッジトリガになり、両方 CP にすると同時に透明になって入出力を切り離せません。',
        ko: '상승 에지 트리거가 되려면 $CP=0$일 때 마스터가 투명해져 $D$를 샘플링하고 슬레이브가 출력을 유지해야 합니다. $CP$가 0에서 1로 오르면 마스터가 닫혀 샘플 값을 보존하고 슬레이브가 투명해져 그 값을 $Q$로 보내므로 출력은 상승 에지에서만 갱신됩니다. 따라서 마스터 $EN=CP′$, 슬레이브 $EN=CP$입니다. 반대로 하면 하강 에지 트리거가 되고, 둘 다 CP에 연결하면 동시에 투명해져 입력과 출력을 분리할 수 없습니다.',
      },
    },
  ],
  related: ['sr-latch', 'and-gate', 'not-gate', 'd-flipflop', 'shift-register-74hc194'],
  lab: { engine: 'latch', config: { type: 'd' } },
  model3d: { kind: 'dip', label: '74HC75', pins: 16, bodyColor: '#1b1e24', accent: '#2f9e8f' },
  sources: [
    '数字电子技术 · 第5章 5.3 D锁存器',
    '数字电子技术 · 第5章 5.4 触发器的电路结构和工作原理',
    '数字电子技术 · 第5章 5.6 用 Verilog HDL 描述锁存器和触发器',
    '核心讲义 · 数电 四、锁存器、触发器与时序逻辑电路',
    '数字电子技术 · 第6章 时序逻辑电路',
  ],
};

export default doc;
