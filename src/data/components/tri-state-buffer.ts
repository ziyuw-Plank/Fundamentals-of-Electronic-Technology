import type { ComponentDoc } from '../../types';

const triStateBuffer: ComponentDoc = {
  id: 'tri-state-buffer',
  course: 'digital',
  category: 'logic',
  chapter: 'digital-3',
  order: 25,
  level: 'core',
  name: { zh: '三态门（三态缓冲器）', en: 'Tri-State Buffer', ja: 'トライステートバッファ（3ステートゲート）', ko: '3상태 버퍼(트라이스테이트 버퍼)' },
  alias: { zh: '三态门 / 三态缓冲器 / TSL 门 / 高阻门 / 74HC125', en: 'Tri-state gate / 3-state buffer / TSL / Hi-Z buffer / 74HC125', ja: '3ステートゲート / トライステートバッファ / TSL / Hi-Zバッファ / 74HC125', ko: '3상태 게이트 / 트라이스테이트 버퍼 / TSL / Hi-Z 버퍼 / 74HC125' },
  symbol: 'tri-state',
  tagline: {
    zh: '除了 0 和 1，还会“退出总线”（高阻 Z）：让多个设备轮流占用同一组导线，而不至于互相短路。',
    en: 'It has a third output state beyond 0 and 1 — high impedance Z — so several devices can take turns driving the same wires without shorting each other.',
    ja: '0 と 1 に加えて「バスから降りる」ハイインピーダンス Z を持ち、複数のデバイスが同じ配線を交代で使っても短絡しないようにします。',
    ko: '0과 1 외에 ‘버스에서 물러나는’ 하이 임피던스 Z가 있어, 여러 장치가 같은 배선을 번갈아 구동해도 서로 단락되지 않게 합니다.',
  },
  analogy: {
    zh: '一根总线像会议室里大家共用的一条电话线，多个三态门像几位发言人。只有拿到话筒（使能有效）的人能把声音送进电话线，其余人必须完全闭麦——高阻 Z 就相当于从线上断开；谁都没拿话筒时线路安静但悬空，需要上拉或下拉给它一个默认状态。要是两个人同时开话筒，声音冲突甚至啸叫；在电路里这意味着两个输出一个推高、一个拉低，形成低阻大电流通路。',
    en: 'A shared bus is like one conference-room phone line and the tri-state buffers are the speakers. Only whoever holds the microphone (enable active) can put a voice on the line; everyone else must stay completely muted — high impedance Z is like being disconnected from the line. When nobody holds the microphone the line is quiet but floating, so a pull-up or pull-down gives it a defined idle state. If two people open their microphones at once, the voices clash and howl; in a circuit that means one output pushes HIGH while another pulls LOW, creating a low-resistance path for a large current.',
    ja: '共有バスは会議室の電話回線 1 本、トライステートバッファは発言者たちだと考えてください。マイク（イネーブル有効）を持っている人だけが声を回線に流せ、他の人は完全にミュートしなければなりません。ハイインピーダンス Z は回線から切り離されている状態です。誰もマイクを持っていないとき回線は静かですが浮いており、プルアップかプルダウンで既定の状態を与える必要があります。2 人が同時にマイクを開くと声がぶつかってハウリングします。回路では、片方の出力が HIGH を押し出し、もう片方が LOW に引くため、低抵抗の大電流経路ができることを意味します。',
    ko: '공유 버스는 회의실의 전화선 한 가닥, 3상태 버퍼는 발언자들로 생각해 보세요. 마이크(인에이블 활성)를 잡은 사람만 목소리를 선에 올릴 수 있고, 나머지는 완전히 음소거해야 합니다. 하이 임피던스 Z는 선에서 분리된 상태와 같습니다. 아무도 마이크를 잡지 않으면 선은 조용하지만 떠 있으므로 풀업이나 풀다운으로 기본 상태를 정해 줘야 합니다. 두 사람이 동시에 마이크를 열면 목소리가 충돌하고 하울링이 생기는데, 회로에서는 한 출력이 HIGH를 밀고 다른 출력이 LOW로 당겨 저저항 대전류 경로가 생기는 것을 뜻합니다.',
  },
  overview: {
    zh: '三态门（三态缓冲器，Tri-state buffer）是一种输出端有三种状态的逻辑门：使能有效时像普通同相缓冲器一样输出 0 或 1（推挽驱动），使能无效时输出呈高阻态 Z，既不拉高也不拉低，相当于从总线上“断开”。它要解决的问题是：普通推挽输出永远在驱动 0 或 1，多个输出不能直接并在一起；而 CPU 的数据总线、存储器的数据接口、共享 SPI 的 MISO 线和双向 GPIO 都需要许多设备分时使用同一组导线，靠片选/使能保证任一时刻只有一个驱动器有效。实际芯片 74HC125 在 14 脚封装内集成 4 个独立同相三态缓冲器，每个都有单独的使能端 OE′（低有效）；74HC126 引脚相同但使能高有效，74HC244/74HC245 则把 8 路缓冲/收发器做成宽总线接口。三条铁律：同一总线任一时刻最多只能使能一个三态门，否则输出相反电平会发生总线冲突（VCC→GND 低阻大电流）；所有驱动器都关闭时总线悬空，必须加上拉/下拉电阻或总线保持器；高阻 Z 是“没有驱动”，不是第三种逻辑电平，不能直接当 0 或 1 送给 CMOS 输入。',
    en: 'A tri-state buffer is a logic gate whose output has three states: when enabled it drives 0 or 1 like an ordinary non-inverting buffer (push-pull), and when disabled its output enters high impedance Z, neither pulling high nor low — effectively disconnected from the bus. It solves a fundamental problem: ordinary push-pull outputs are always driving 0 or 1 and can never be tied together, yet a CPU data bus, a memory data interface, a shared SPI MISO line and bidirectional GPIO all need many devices to time-share the same wires, with chip-select or enable logic guaranteeing that only one driver is active at any moment. The real 74HC125 packs four independent non-inverting tri-state buffers into a 14-pin package, each with its own active-low enable OE′; the 74HC126 has the same pinout with active-high enables, while the 74HC244/74HC245 turn eight buffers or transceivers into wide-bus interfaces. Three iron rules: at most one tri-state buffer on a bus may be enabled at a time, or opposite output levels cause bus contention (a low-resistance VCC→GND current); when every driver is off the bus floats and needs pull-up/pull-down resistors or a bus keeper; and Z means “not driven”, not a third logic level, so it must never be fed directly to a CMOS input as if it were a 0 or 1.',
    ja: 'トライステートバッファは出力が 3 つの状態を持つ論理ゲートです。イネーブル有効時は通常の非反転バッファとして 0 または 1 をプッシュプルで駆動し、無効時は出力がハイインピーダンス Z になって HIGH にも LOW にも引かず、バスから切り離されたのと同じ状態になります。これが解決するのは基本的な問題です。通常のプッシュプル出力は常に 0 か 1 を駆動しているので複数をつなぐことができませんが、CPU のデータバス、メモリのデータインタフェース、共有 SPI の MISO 線、双方向 GPIO では、多くのデバイスが同じ配線を時分割で使う必要があり、チップセレクトやイネーブルで常に 1 個のドライバだけを有効にしなければなりません。実物の 74HC125 は 14 ピンパッケージに独立した非反転トライステートバッファを 4 個内蔵し、それぞれに専用のアクティブ LOW イネーブル OE′ を持ちます。74HC126 は同じピン配置でイネーブルがアクティブ HIGH で、74HC244/74HC245 は 8 路のバッファやトランシーバをワイドバス用インタフェースにしています。鉄則は 3 つです。同じバスで同時に有効にしてよいトライステートバッファは最大 1 個で、2 個が逆向きのレベルを出すとバス衝突（VCC→GND の低抵抗大電流）になります。すべてのドライバが切れるとバスは浮くので、プルアップ／プルダウン抵抗やバスキーパーが必要です。そして Z は「駆動していない」状態であり第 3 の論理レベルではないので、0 や 1 としてそのまま CMOS 入力へ入れてはいけません。',
    ko: '3상태 버퍼는 출력이 세 가지 상태를 갖는 논리 게이트입니다. 인에이블이 활성일 때는 일반 비반전 버퍼처럼 0 또는 1을 푸시풀로 구동하고, 비활성일 때는 출력이 하이 임피던스 Z가 되어 HIGH로도 LOW로도 당기지 않으며 버스에서 분리된 것과 같습니다. 이것이 해결하는 문제는 근본적입니다. 일반 푸시풀 출력은 항상 0이나 1을 구동하므로 여러 개를 묶을 수 없지만, CPU 데이터 버스, 메모리 데이터 인터페이스, 공유 SPI의 MISO 선, 양방향 GPIO는 많은 장치가 같은 배선을 시분할로 써야 하며 칩 선택이나 인에이블로 어느 순간에도 드라이버가 하나만 활성이어야 합니다. 실제 74HC125는 14핀 패키지에 독립된 비반전 3상태 버퍼 4개를 담고, 각각 전용 액티브 로우 인에이블 OE′를 가집니다. 74HC126은 같은 핀 배열에 인에이블이 액티브 하이이고, 74HC244/74HC245는 8채널 버퍼나 트랜시버를 넓은 버스용 인터페이스로 만든 것입니다. 철칙은 세 가지입니다. 같은 버스에서 동시에 활성화할 수 있는 3상태 버퍼는 최대 하나이며, 둘이 반대 레벨을 내면 버스 충돌(VCC→GND 저저항 대전류)이 생깁니다. 모든 드라이버가 꺼지면 버스가 떠서 풀업/풀다운 저항이나 버스 키퍼가 필요합니다. 그리고 Z는 ‘구동하지 않음’이지 세 번째 논리 레벨이 아니므로 0이나 1인 양 그대로 CMOS 입력에 넣으면 안 됩니다.',
  },
  principle: [
    {
      title: { zh: '① 为什么需要第三态：推挽输出不能直接共线', en: '① Why a third state: push-pull outputs cannot share a wire', ja: '① なぜ第 3 の状態が必要か：プッシュプル出力は配線を共有できない', ko: '① 왜 세 번째 상태가 필요한가: 푸시풀 출력은 선을 공유할 수 없다' },
      text: {
        zh: '普通与门、或门、非门采用推挽输出级：上管（PMOS）导通把输出拉到 VCC 表示 1，下管（NMOS）导通把输出拉到 GND 表示 0，任何时刻都在主动驱动。把两个推挽输出直接连在一起，如果一个输出 1、另一个输出 0，就会形成 VCC→上管→连线→下管→GND 的低阻通路，电流只受晶体管导通电阻限制，可达数十毫安，使芯片发热甚至损坏，同时总线电平也无法确定。漏极开路（OD）门能释放总线、实现线与，但它只能主动拉低，高电平必须靠外接上拉电阻，而且多个 OD 门同时导通也只是“线与”，不能主动推高。三态门在推挽输出的基础上加入“使能”控制：关断时上、下管同时截止，输出端既不拉高也不拉低，这就是高阻态 Hi-Z（Z）。',
        en: 'Ordinary AND, OR and NOT gates use a push-pull output stage: the upper PMOS conducts to pull the output to VCC for a 1, and the lower NMOS conducts to pull it to GND for a 0, so the output is always actively driven. Tie two such outputs together and let one drive 1 while the other drives 0, and you create a low-resistance path VCC→upper transistor→wire→lower transistor→GND. Current is limited only by transistor on-resistance, can reach tens of milliamps, overheats or destroys the chips, and leaves the bus level undefined. An open-drain (OD) gate can release the bus and implement wired-AND, but it only pulls low actively: its HIGH must come from an external pull-up resistor, and several conducting OD gates merely produce a wired-AND rather than an active high drive. A tri-state gate adds an enable control to the push-pull stage: when disabled, both output transistors are cut off and the output neither pulls high nor low — the high-impedance state Hi-Z (Z).',
        ja: '通常の AND、OR、NOT ゲートはプッシュプル出力段を使います。上側の PMOS が導通して出力を VCC に引き上げて 1 を表し、下側の NMOS が導通して GND に引き下げて 0 を表すので、出力は常に能動的に駆動されています。このような出力 2 つを直結し、片方が 1、もう片方が 0 を駆動すると、VCC→上側素子→配線→下側素子→GND という低抵抗経路ができます。電流は素子のオン抵抗だけで制限され、数十 mA に達して素子が発熱・破壊し、バスのレベルも不定になります。オープンドレイン（OD）ゲートはバスを解放でき、ワイヤード AND も作れますが、能動的に引けるのは LOW だけで、HIGH は外付けプルアップ抵抗に頼ります。複数の OD ゲートが同時に導通しても「ワイヤード AND」になるだけで、HIGH を能動的に押し出すわけではありません。トライステートゲートはプッシュプル段に「イネーブル」制御を加えます。無効時には上側・下側の出力素子が同時に遮断し、出力は HIGH にも LOW にも引かれません。これがハイインピーダンス状態 Hi-Z（Z）です。',
        ko: '일반 AND, OR, NOT 게이트는 푸시풀 출력단을 씁니다. 상단 PMOS가 도통해 출력을 VCC로 올려 1을 나타내고, 하단 NMOS가 도통해 GND로 내려 0을 나타내므로 출력은 항상 능동적으로 구동됩니다. 이런 출력 두 개를 직접 연결해 하나가 1, 다른 하나가 0을 구동하면 VCC→상단 소자→배선→하단 소자→GND의 저저항 경로가 생깁니다. 전류는 소자 온 저항만으로 제한되어 수십 mA에 이를 수 있고 칩이 과열되거나 파괴되며, 버스 레벨도 불확정해집니다. 오픈 드레인(OD) 게이트는 버스를 놓아 줄 수 있고 유선 AND도 만들지만, 능동적으로 당길 수 있는 것은 LOW뿐이며 HIGH는 외부 풀업 저항에 의존합니다. 여러 OD 게이트가 동시에 도통해도 ‘유선 AND’가 될 뿐 HIGH를 능동적으로 밀어내지는 못합니다. 3상태 게이트는 푸시풀단에 ‘인에이블’ 제어를 더합니다. 비활성일 때 상·하단 출력 소자가 동시에 차단되어 출력이 HIGH로도 LOW로도 당겨지지 않으며, 이것이 하이 임피던스 상태 Hi-Z(Z)입니다.',
      },
    },
    {
      title: { zh: '② 逻辑功能、真值表与符号：74HC125 是低有效使能', en: '② Logic function, truth table and symbol: the 74HC125 has an active-low enable', ja: '② 論理機能・真理値表・記号：74HC125 はアクティブ LOW イネーブル', ko: '② 논리 기능, 진리표, 기호: 74HC125는 액티브 로우 인에이블' },
      text: {
        zh: '以 74HC125 的一路为例，A 是数据输入、OE′ 是低有效输出使能、Y 是输出。真值表：OE′=0 且 A=0 时 Y=0；OE′=0 且 A=1 时 Y=1；OE′=1 时不论 A 为何，Y=Z。也就是说使能有效时它是同相缓冲器 $Y=A$，无效时退出总线。74HC126 的引脚与 74HC125 完全相同，只是使能高有效：EN=1 时 $Y=A$，EN=0 时 Y=Z。逻辑符号是在缓冲器三角形内标“1”，使能端 EN 处画反相泡表示低有效（或写 OE′/EN′），输出端若标“∇”表示三态输出；读图时先找使能端的泡，确认到底是 0 使能还是 1 使能。',
        en: 'Take one channel of a 74HC125: A is the data input, OE′ is the active-low output enable and Y is the output. The truth table is: OE′=0 and A=0 gives Y=0; OE′=0 and A=1 gives Y=1; OE′=1 gives Y=Z regardless of A. So when enabled it is a non-inverting buffer, $Y=A$, and when disabled it backs off the bus. The 74HC126 has exactly the same pinout but an active-high enable: EN=1 gives $Y=A$ and EN=0 gives Y=Z. The logic symbol is a buffer triangle marked “1”; an inversion bubble at the EN input means active-low (or the pin is labelled OE′/EN′), and a “∇” at the output marks a three-state output. Always look for the bubble on the enable first to see whether 0 or 1 turns the buffer on.',
        ja: '74HC125 の 1 チャネルを例にします。A がデータ入力、OE′ がアクティブ LOW の出力イネーブル、Y が出力です。真理値表は、OE′=0 かつ A=0 なら Y=0、OE′=0 かつ A=1 なら Y=1、OE′=1 なら A に関係なく Y=Z です。つまり有効時は非反転バッファ $Y=A$ として働き、無効時はバスから降ります。74HC126 はピン配置が 74HC125 とまったく同じで、イネーブルだけがアクティブ HIGH です。EN=1 で $Y=A$、EN=0 で Y=Z になります。論理記号はバッファの三角形の中に「1」を書き、イネーブル端子 EN に反転バブルがあればアクティブ LOW（または OE′/EN′ と表記）、出力に「∇」があればトライステート出力を表します。図を読むときはまずイネーブル端子のバブルを探し、0 で有効なのか 1 で有効なのかを確認しましょう。',
        ko: '74HC125의 한 채널을 예로 들면 A는 데이터 입력, OE′는 액티브 로우 출력 인에이블, Y는 출력입니다. 진리표는 OE′=0이고 A=0이면 Y=0, OE′=0이고 A=1이면 Y=1, OE′=1이면 A와 무관하게 Y=Z입니다. 즉 활성일 때는 비반전 버퍼 $Y=A$로 동작하고, 비활성일 때는 버스에서 물러납니다. 74HC126은 핀 배열이 74HC125와 완전히 같고 인에이블만 액티브 하이입니다. EN=1이면 $Y=A$, EN=0이면 Y=Z입니다. 논리 기호는 버퍼 삼각형 안에 ‘1’을 쓰고, 인에이블 단자 EN에 반전 버블이 있으면 액티브 로우(또는 OE′/EN′ 표기), 출력에 ‘∇’가 있으면 3상태 출력을 뜻합니다. 도면을 읽을 때는 먼저 인에이블 단자의 버블을 찾아 0에서 켜지는지 1에서 켜지는지 확인하세요.',
      },
    },
    {
      title: { zh: '③ 内部如何“关断”：使能门控推挽输出级', en: '③ How it “disconnects”: the enable gates the push-pull output stage', ja: '③ 内部でどう「切り離す」か：イネーブルでプッシュプル出力段を制御', ko: '③ 내부에서 어떻게 ‘분리’하는가: 인에이블이 푸시풀 출력단을 제어' },
      text: {
        zh: '74HC125 每路内部可看成输入缓冲（两级反相器）加一个受使能控制的推挽输出级。使能有效（OE′=0）时，输出级的 PMOS 和 NMOS 按 A 正常互补导通：A=1 时 NMOS 导通拉低、PMOS 截止；A=0 时 PMOS 导通拉高、NMOS 截止。使能无效（OE′=1）时，控制逻辑同时封锁上、下两个输出管的栅极驱动，使它们都截止；此时从输出端往里看只看到很小的漏电流（74HC125 高阻态输出电流 IOZ 典型 ±0.01 μA、最大 ±5 μA），所以对总线而言它相当于一个高值电阻，近似“断开”。使能通路的门延迟还决定了从使能到输出有效或进入高阻的时间（tPZL、tPZH、tPLZ、tPHZ），高速总线切换时必须把这些时间算进死区。',
        en: 'Each channel of a 74HC125 can be viewed as an input buffer (two inverters) followed by a push-pull output stage gated by the enable. With OE′=0 the output PMOS and NMOS switch complementarily according to A: A=1 turns the NMOS on and the PMOS off to pull low, while A=0 turns the PMOS on and the NMOS off to pull high. With OE′=1 the control logic blocks the gate drive of both output transistors so that both are cut off; looking into the output you then see only a tiny leakage current (74HC125 off-state output current IOZ is typically ±0.01 µA, ±5 µA max). To the bus it therefore looks like a very large resistance, nearly an open circuit. The gate delays along the enable path also set the enable-to-valid and disable-to-high-Z times (tPZL, tPZH, tPLZ, tPHZ), which high-speed bus handovers must include in their dead time.',
        ja: '74HC125 の各チャネルは、入力バッファ（2 段のインバータ）と、イネーブルで制御されるプッシュプル出力段から成ると見なせます。OE′=0 のとき、出力段の PMOS と NMOS は A に従って相補的に動作します。A=1 なら NMOS が導通して LOW に引き、PMOS は遮断します。A=0 なら PMOS が導通して HIGH に引き、NMOS は遮断します。OE′=1 のときは制御論理が上側・下側両方の出力素子のゲート駆動を遮断し、両方をオフにします。このとき出力端子から内側を見ると小さな漏れ電流しか流れません（74HC125 の高インピーダンス時出力電流 IOZ は典型 ±0.01 μA、最大 ±5 μA）。したがってバスから見ると非常に大きな抵抗、ほぼ開放と同じです。イネーブル経路のゲート遅延は、イネーブルから出力有効／高インピーダンスになるまでの時間（tPZL、tPZH、tPLZ、tPHZ）を決めます。高速バスの切り替えではこの時間をデッドタイムに織り込む必要があります。',
        ko: '74HC125의 각 채널은 입력 버퍼(인버터 두 단)와 인에이블로 제어되는 푸시풀 출력단으로 볼 수 있습니다. OE′=0일 때 출력단의 PMOS와 NMOS는 A에 따라 상보적으로 동작합니다. A=1이면 NMOS가 도통해 LOW로 당기고 PMOS는 차단됩니다. A=0이면 PMOS가 도통해 HIGH로 올리고 NMOS는 차단됩니다. OE′=1이면 제어 논리가 상·하단 출력 소자의 게이트 구동을 모두 막아 둘 다 오프로 만듭니다. 이때 출력 단자 안쪽을 들여다보면 아주 작은 누설 전류만 보입니다(74HC125의 하이 임피던스 출력 전류 IOZ는 보통 ±0.01 μA, 최대 ±5 μA). 따라서 버스 입장에서는 매우 큰 저항, 거의 개방 회로처럼 보입니다. 인에이블 경로의 게이트 지연은 인에이블에서 출력 유효/하이 임피던스까지의 시간(tPZL, tPZH, tPLZ, tPHZ)을 정하며, 고속 버스 전환에서는 이 시간을 데드타임에 넣어야 합니다.',
      },
    },
    {
      title: { zh: '④ 总线共享与互斥：三个外设轮流驱动 8 位总线', en: '④ Bus sharing and mutual exclusion: three peripherals take turns on an 8-bit bus', ja: '④ バス共有と排他：3 つの周辺機器が 8 ビットバスを交代で駆動', ko: '④ 버스 공유와 상호 배제: 세 주변 장치가 8비트 버스를 번갈아 구동' },
      text: {
        zh: '设三个外设的 8 位数据输出各经三态缓冲器挂到同一条数据总线上，由地址译码器产生互斥的使能 OE1′、OE2′、OE3′（任一时刻至多一个为 0）。当外设 2 被选中（OE2′=0，其余为 1）且它的数据 D2=0101 1010 时，总线就呈现这 8 位数据；外设 1、3 处于高阻，对总线没有影响。若译码出错使外设 1（数据 1111 0000）和外设 3（数据 0000 1111）同时使能，第 0 位一个推高一个拉低就立即冲突，大电流发热；即使两个设备数据碰巧相同，也只是逻辑上暂时正确，切换瞬间仍可能因使能重叠而冲突。因此控制器必须保证互斥，并在换向时“先断后通”（break-before-make）：先撤旧使能、等总线进入高阻死区 t_d，再给新设备使能。',
        en: 'Suppose three peripherals each hang an 8-bit output on the same data bus through tri-state buffers, with an address decoder generating mutually exclusive enables OE1′, OE2′ and OE3′ (at most one is 0 at any time). When peripheral 2 is selected (OE2′=0, the others 1) and its data is D2=0101 1010, the bus carries those eight bits; peripherals 1 and 3 sit in high impedance and have no effect. If a decoding fault enables peripheral 1 (data 1111 0000) and peripheral 3 (data 0000 1111) together, bit 0 immediately has one driver pushing high and the other pulling low — contention, heavy current and heat. Even if two devices happen to hold identical data, the bus is only temporarily correct; overlapping enables during a handover can still cause a contention pulse. The controller must therefore enforce mutual exclusion and use break-before-make handover: remove the old enable, wait for the high-impedance dead time t_d, then assert the new enable.',
        ja: '3 つの周辺機器がそれぞれ 8 ビットのデータ出力をトライステートバッファ経由で同じデータバスに接続し、アドレスデコーダが排他的なイネーブル OE1′、OE2′、OE3′ を作るとします（どの瞬間も 0 は最大 1 個）。周辺機器 2 が選ばれ（OE2′=0、他は 1）、データが D2=0101 1010 なら、バスにはその 8 ビットが現れ、周辺機器 1 と 3 はハイインピーダンスでバスに影響しません。デコードの誤りで周辺機器 1（データ 1111 0000）と周辺機器 3（データ 0000 1111）が同時に有効になると、ビット 0 では片方が HIGH を押し出し、もう片方が LOW に引くため即座に衝突し、大電流で発熱します。たまたま 2 台のデータが同じでも論理的に一時正しいだけで、切り替えの瞬間にはイネーブルの重なりで衝突する可能性があります。したがって制御部は排他を保証し、方向を変えるときは「先に切ってから次を入れる」（break-before-make）方式で、古いイネーブルを外し、バスがハイインピーダンスになるデッドタイム t_d を待ってから新しい機器を有効にします。',
        ko: '세 주변 장치가 8비트 데이터 출력을 각각 3상태 버퍼를 통해 같은 데이터 버스에 걸고, 주소 디코더가 상호 배타적인 인에이블 OE1′, OE2′, OE3′를 만든다고 합시다(어느 순간에도 0은 최대 하나). 주변 장치 2가 선택되고(OE2′=0, 나머지 1) 데이터가 D2=0101 1010이면 버스에는 그 8비트가 나타나고, 주변 장치 1, 3은 하이 임피던스라 버스에 영향을 주지 않습니다. 디코딩 오류로 주변 장치 1(데이터 1111 0000)과 주변 장치 3(데이터 0000 1111)이 동시에 활성화되면 비트 0에서 한쪽이 HIGH를 밀고 다른 쪽이 LOW로 당겨 즉시 충돌하고 대전류로 과열됩니다. 우연히 두 장치의 데이터가 같더라도 논리적으로 잠시 맞을 뿐이며 전환 순간에는 인에이블이 겹쳐 충돌할 수 있습니다. 그래서 제어부는 상호 배타를 보장하고, 방향을 바꿀 때는 ‘먼저 끄고 나중에 켜기’(break-before-make) 방식으로 기존 인에이블을 해제하고 버스가 하이 임피던스가 되는 데드타임 t_d를 기다린 뒤 새 장치를 활성화해야 합니다.',
      },
    },
    {
      title: { zh: '⑤ 数值例子：悬空上拉、灌电流与冲突电流', en: '⑤ Worked numbers: floating-bus pull-up, sink current and contention current', ja: '⑤ 計算例：浮遊バスのプルアップ、灌流電流、衝突電流', ko: '⑤ 계산 예: 부유 버스 풀업, 싱크 전류, 충돌 전류' },
      text: {
        zh: '例：VCC=5 V，三个 74HC125 通道的输出并到总线 Y，总线通过一只 10 kΩ 上拉电阻到 5 V，后级为 CMOS 输入。若三个使能都为 1（全部高阻），总线只靠上拉维持高电平：三个输出漏电加后级输入漏电（按最坏 1 μA 计）约 2.5 μA，10 kΩ 上压降约 25 mV，总线电压约 4.975 V，大于 74HC 的 VIH(min)=3.5 V，读作可靠的 1。若通道 2 使能且其输入为 0，它把总线拉到低电平，同时灌入上拉电流约 $(5-0.1)/10\\ \\text{k}\\Omega\\approx0.49\\ \\text{mA}$，远小于额定 4 mA；若通道 1 使能且输入为 1，它主动推高到约 4.9 V。反过来，如果两个通道同时使能、一个输出 1 一个输出 0，上管和下管串联直通，电流可达数十 mA 并超过数据手册连续输出电流 ±25 mA 的极限，短时间就会明显发热甚至损坏，所以“冲突”不是逻辑值 X 这么简单，而是真实的硬件过流故障。',
        en: 'Example: VCC=5 V, three 74HC125 channel outputs tied to bus Y, with a 10 kΩ pull-up resistor from the bus to 5 V and a CMOS input as the receiver. If all three enables are 1 (all high-Z), only the pull-up holds the bus high: three output leakages plus receiver input leakage (worst case 1 µA) total about 2.5 µA, dropping about 25 mV across 10 kΩ, so the bus sits near 4.975 V — above the 74HC VIH(min)=3.5 V and read as a solid 1. If channel 2 is enabled with input 0, it pulls the bus low while sinking the pull-up current $(5-0.1)/10\\ \\text{k}\\Omega\\approx0.49\\ \\text{mA}$, far below the 4 mA rating; if channel 1 is enabled with input 1, it actively drives about 4.9 V. Conversely, if two channels are enabled with one output at 1 and the other at 0, their upper and lower transistors form a direct path; current can reach tens of milliamps, exceeding the datasheet ±25 mA continuous output rating, and the chip heats up or fails quickly — contention is not just a logic value X but a real overcurrent fault.',
        ja: '例：VCC=5 V、3 つの 74HC125 チャネルの出力をバス Y に並接し、バスから 5 V へ 10 kΩ のプルアップ抵抗を付け、後段は CMOS 入力とします。3 つのイネーブルがすべて 1（全ハイインピーダンス）なら、バスはプルアップだけで HIGH を保ちます。3 出力の漏れ電流に後段入力の漏れ（最悪 1 μA）を加えても約 2.5 μA、10 kΩ での電圧降下は約 25 mV なので、バス電圧は約 4.975 V となり、74HC の VIH(min)=3.5 V を上回る確実な 1 として読まれます。チャネル 2 が有効で入力 0 なら、バスを LOW に引きながらプルアップ電流 $(5-0.1)/10\\ \\text{k}\\Omega\\approx0.49\\ \\text{mA}$ を吸い込み、定格 4 mA よりはるかに小さい値です。チャネル 1 が有効で入力 1 なら約 4.9 V を能動的に駆動します。逆に 2 チャネルが同時に有効で、片方が 1、もう片方が 0 を出すと、上側と下側の素子が直結して数十 mA に達し、データシートの連続出力電流 ±25 mA の限界を超えて短時間で発熱・破壊します。衝突は単なる論理値 X ではなく、実際のハードウェア過電流故障です。',
        ko: '예: VCC=5 V, 74HC125 채널 세 개의 출력을 버스 Y에 묶고 버스에서 5 V로 10 kΩ 풀업 저항을 달며 후단은 CMOS 입력이라고 합시다. 인에이블 세 개가 모두 1(모두 하이 임피던스)이면 버스는 풀업만으로 HIGH를 유지합니다. 세 출력의 누설 전류에 후단 입력 누설(최악 1 μA)을 더해도 약 2.5 μA이고 10 kΩ 양단 전압 강하는 약 25 mV이므로 버스 전압은 약 4.975 V가 되어 74HC의 VIH(min)=3.5 V를 넘는 확실한 1로 읽힙니다. 채널 2가 활성이고 입력이 0이면 버스를 LOW로 당기면서 풀업 전류 $(5-0.1)/10\\ \\text{k}\\Omega\\approx0.49\\ \\text{mA}$를 흘려보내는데 정격 4 mA보다 훨씬 작습니다. 채널 1이 활성이고 입력이 1이면 약 4.9 V를 능동적으로 구동합니다. 반대로 두 채널이 동시에 활성이고 하나가 1, 다른 하나가 0을 출력하면 상·하단 소자가 직결되어 전류가 수십 mA에 달하고 데이터시트 연속 출력 전류 ±25 mA 한계를 넘어 짧은 시간에 과열·파괴됩니다. 충돌은 단순한 논리값 X가 아니라 실제 하드웨어 과전류 고장입니다.',
      },
    },
    {
      title: { zh: '⑥ 与 OD 门比较、74HC 家族与工程注意事项', en: '⑥ Versus OD gates, the 74HC family and practical rules', ja: '⑥ OD ゲートとの比較、74HC ファミリ、実務上の注意', ko: '⑥ OD 게이트와 비교, 74HC 패밀리, 실무 주의사항' },
      text: {
        zh: '三态门和 OD 门都能“释放”总线，但方式不同：OD 门没有上管，输出高电平必须靠外接上拉电阻，多个输出可以直接并接做线与/线或，适合同一根报警线、中断线和电平转换；三态门有完整推挽级，使能时能主动、快速地输出高和低，适合高速数据总线和长线驱动，但绝不能把两个使能中的三态输出并接。74HC125 是 4 路独立使能的同相三态缓冲器（14 脚）；74HC126 同引脚、使能高有效；74HC244 是 8 路（两组 4 路，各带一个低有效 OE′，20 脚）总线/线驱动器；74HC245 是 8 路双向总线收发器，带方向控制 DIR 和使能 OE′。工程上还要做到：未用通道的输入和使能必须接固定电平（不能悬空，否则可能随机使能引起冲突）；VCC 旁放 0.1 μF 去耦电容；总线空闲时加上拉/下拉或总线保持器；门电路输出不能直接带 LED、继电器等大电流负载，要加三极管/MOS 管或专用驱动级。',
        en: 'Tri-state buffers and OD gates can both “release” a bus, but differently. An OD gate has no upper transistor, so its HIGH must come from an external pull-up; several outputs can be tied directly for wired-AND or wired-OR, which suits shared alarm lines, interrupt lines and level shifting. A tri-state buffer has a full push-pull stage and can actively and quickly drive both HIGH and LOW, which suits high-speed data buses and line driving, but two enabled tri-state outputs must never be tied together. The 74HC125 is a quad non-inverting tri-state buffer with independent enables (14 pins); the 74HC126 is the same pinout with active-high enables; the 74HC244 is an octal (two groups of four, each with its own active-low OE′, 20 pins) buffer/line driver; the 74HC245 is an octal bus transceiver with a direction control DIR and an enable OE′. Practical rules: tie unused channel inputs and enables to fixed levels (a floating enable can switch on at random and cause contention), place a 0.1 µF decoupling capacitor at VCC, add pull-up/pull-down resistors or a bus keeper for idle buses, and never let a logic gate drive an LED, relay or other high-current load directly — use a BJT/MOSFET or dedicated driver stage.',
        ja: 'トライステートバッファと OD ゲートはどちらもバスを「解放」できますが、方法が違います。OD ゲートには上側の素子がないため、HIGH は外付けプルアップ抵抗で作る必要があります。複数の出力を直接つないでワイヤード AND やワイヤード OR にでき、共通のアラーム線、割り込み線、レベル変換に向いています。トライステートバッファは完全なプッシュプル段を持ち、HIGH と LOW を能動的かつ高速に駆動できるので、高速データバスやライン駆動に向きますが、有効な 2 つのトライステート出力を直結してはいけません。74HC125 は独立イネーブル付きの 4 回路非反転トライステートバッファ（14 ピン）、74HC126 は同じピン配置でアクティブ HIGH イネーブル、74HC244 は 8 回路（4 回路 2 群、各群にアクティブ LOW の OE′ 1 本、20 ピン）のバッファ／ラインドライバ、74HC245 は方向制御 DIR とイネーブル OE′ 付きの 8 ビット双方向バストランシーバです。実務では、未使用チャネルの入力とイネーブルを固定レベルに接続し（浮くとランダムに有効になって衝突するおそれ）、VCC のそばに 0.1 μF のデカップリングコンデンサを置き、バスが空くときはプルアップ／プルダウン抵抗かバスキーパーを付け、論理ゲートの出力で LED やリレーなどの大電流負荷を直接駆動せず、トランジスタ/MOSFET や専用ドライバ段を入れることが必要です。',
        ko: '3상태 버퍼와 OD 게이트는 둘 다 버스를 ‘놓아 줄’ 수 있지만 방식이 다릅니다. OD 게이트에는 상단 소자가 없어 HIGH를 외부 풀업 저항으로 만들어야 합니다. 여러 출력을 직접 묶어 유선 AND나 유선 OR로 쓸 수 있어 공통 알람 선, 인터럽트 선, 레벨 변환에 알맞습니다. 3상태 버퍼는 완전한 푸시풀단을 가져 HIGH와 LOW를 능동적이고 빠르게 구동할 수 있어 고속 데이터 버스와 라인 구동에 알맞지만, 활성인 3상태 출력 두 개를 직접 묶으면 절대 안 됩니다. 74HC125는 독립 인에이블이 있는 4채널 비반전 3상태 버퍼(14핀), 74HC126은 같은 핀 배열에 액티브 하이 인에이블, 74HC244는 8채널(4채널 두 묶음, 각 묶음에 액티브 로우 OE′ 하나, 20핀) 버퍼/라인 드라이버, 74HC245는 방향 제어 DIR과 인에이블 OE′가 있는 8비트 양방향 버스 트랜시버입니다. 실무에서는 안 쓰는 채널의 입력과 인에이블을 고정 레벨에 연결하고(떠 있으면 무작위로 켜져 충돌할 수 있음), VCC 옆에 0.1 μF 디커플링 커패시터를 두고, 버스가 쉴 때는 풀업/풀다운 저항이나 버스 키퍼를 달며, 논리 게이트 출력으로 LED나 릴레이 같은 대전류 부하를 직접 구동하지 말고 트랜지스터/MOSFET이나 전용 드라이버단을 넣어야 합니다.',
      },
    },
  ],
  pins: [
    { name: '1OE′', role: { zh: '第 1 路输出使能（引脚 1），低电平有效：0 时通道 1 驱动，1 时 1Y 呈高阻 Z。', en: 'Output enable for channel 1 (pin 1), active-low: 0 lets channel 1 drive, 1 puts 1Y in high impedance Z.', ja: 'チャネル 1 の出力イネーブル（1 番ピン）、アクティブ LOW。0 でチャネル 1 が駆動し、1 で 1Y がハイインピーダンス Z になります。', ko: '채널 1의 출력 인에이블(1번 핀), 액티브 로우. 0이면 채널 1이 구동하고 1이면 1Y가 하이 임피던스 Z가 됩니다.' } },
    { name: '1A', role: { zh: '第 1 路数据输入（引脚 2）；仅当 1OE′=0 时它才被送到 1Y。', en: 'Data input for channel 1 (pin 2); it reaches 1Y only when 1OE′=0.', ja: 'チャネル 1 のデータ入力（2 番ピン）。1OE′=0 のときだけ 1Y へ伝わります。', ko: '채널 1의 데이터 입력(2번 핀). 1OE′=0일 때만 1Y로 전달됩니다.' } },
    { name: '1Y', role: { zh: '第 1 路三态输出（引脚 3）：1OE′=0 时 1Y=1A；1OE′=1 时 1Y=Z。', en: 'Tri-state output for channel 1 (pin 3): 1Y=1A when 1OE′=0, and 1Y=Z when 1OE′=1.', ja: 'チャネル 1 のトライステート出力（3 番ピン）。1OE′=0 なら 1Y=1A、1OE′=1 なら 1Y=Z です。', ko: '채널 1의 3상태 출력(3번 핀). 1OE′=0이면 1Y=1A, 1OE′=1이면 1Y=Z입니다.' } },
    { name: '2OE′', role: { zh: '第 2 路输出使能（引脚 4），低有效；第 2 路数据输入 2A 在引脚 5、输出 2Y 在引脚 6。', en: 'Output enable for channel 2 (pin 4), active-low; channel 2 has input 2A on pin 5 and output 2Y on pin 6.', ja: 'チャネル 2 の出力イネーブル（4 番ピン）、アクティブ LOW。チャネル 2 の入力 2A は 5 番ピン、出力 2Y は 6 番ピンです。', ko: '채널 2의 출력 인에이블(4번 핀), 액티브 로우. 채널 2의 입력 2A는 5번 핀, 출력 2Y는 6번 핀입니다.' } },
    { name: '3Y', role: { zh: '第 3 路三态输出（引脚 8）；第 3 路 3A 在引脚 9、3OE′ 在引脚 10。', en: 'Tri-state output for channel 3 (pin 8); channel 3 has 3A on pin 9 and 3OE′ on pin 10.', ja: 'チャネル 3 のトライステート出力（8 番ピン）。チャネル 3 の 3A は 9 番ピン、3OE′ は 10 番ピンです。', ko: '채널 3의 3상태 출력(8번 핀). 채널 3의 3A는 9번 핀, 3OE′는 10번 핀입니다.' } },
    { name: '4OE′', role: { zh: '第 4 路输出使能（引脚 13），低有效；第 4 路 4A 在引脚 12、4Y 在引脚 11。', en: 'Output enable for channel 4 (pin 13), active-low; channel 4 has 4A on pin 12 and 4Y on pin 11.', ja: 'チャネル 4 の出力イネーブル（13 番ピン）、アクティブ LOW。チャネル 4 の 4A は 12 番ピン、4Y は 11 番ピンです。', ko: '채널 4의 출력 인에이블(13번 핀), 액티브 로우. 채널 4의 4A는 12번 핀, 4Y는 11번 핀입니다.' } },
    { name: 'GND', role: { zh: '接地端（引脚 7）：0 V 参考点。', en: 'Ground (pin 7): the 0 V reference.', ja: 'グランド（7 番ピン）：0 V の基準です。', ko: '접지(7번 핀): 0 V 기준입니다.' } },
    { name: 'VCC', role: { zh: '正电源端（引脚 14）：74HC 系列 2–6 V（典型 5 V）；紧靠引脚放 0.1 μF 去耦电容到 GND。', en: 'Positive supply (pin 14): 2–6 V for 74HC (5 V typical); place a 0.1 μF decoupling capacitor to GND right next to it.', ja: '正電源（14 番ピン）：74HC は 2〜6 V（典型 5 V）。すぐ近くに 0.1 μF のデカップリングコンデンサを GND へ入れます。', ko: '양의 전원(14번 핀): 74HC는 2~6 V(보통 5 V)이며, 바로 옆에 0.1 μF 디커플링 커패시터를 GND로 연결합니다.' } },
  ],
  specs: [
    { label: { zh: '功能与通道', en: 'Function and channels', ja: '機能とチャネル', ko: '기능과 채널' }, value: { zh: '4 路独立同相三态缓冲器：使能时 $Y=A$，禁止时 Y=Z', en: 'Four independent non-inverting tri-state buffers: $Y=A$ when enabled, Y=Z when disabled', ja: '独立した非反転トライステートバッファ 4 回路。有効時 $Y=A$、無効時 Y=Z', ko: '독립된 비반전 3상태 버퍼 4채널. 활성일 때 $Y=A$, 비활성일 때 Y=Z' } },
    { label: { zh: '电源电压 VCC', en: 'Supply voltage VCC', ja: '電源電圧 VCC', ko: '전원 전압 VCC' }, value: { zh: '74HC125：2.0–6.0 V（5 V 与 3.3 V 系统均常用）', en: '74HC125: 2.0–6.0 V (used in both 5 V and 3.3 V systems)', ja: '74HC125：2.0〜6.0 V（5 V 系と 3.3 V 系の両方で使用）', ko: '74HC125: 2.0~6.0 V(5 V와 3.3 V 시스템 모두에서 사용)' } },
    { label: { zh: '使能极性', en: 'Enable polarity', ja: 'イネーブル極性', ko: '인에이블 극성' }, value: { zh: '74HC125 为低有效 OE′（0 驱动、1 高阻）；74HC126 高有效，引脚相同', en: '74HC125: active-low OE′ (0 drives, 1 = Hi-Z); 74HC126: active-high, same pinout', ja: '74HC125 はアクティブ LOW の OE′（0 で駆動、1 で Hi-Z）。74HC126 はアクティブ HIGH でピン配置は同じ', ko: '74HC125는 액티브 로우 OE′(0이면 구동, 1이면 Hi-Z). 74HC126은 액티브 하이이며 핀 배열은 같음' } },
    { label: { zh: '传输延迟与使能时间', en: 'Propagation delay and enable times', ja: '伝搬遅延とイネーブル時間', ko: '전파 지연과 인에이블 시간' }, value: { zh: 'tpd 约 10–14 ns（5 V 典型，轻载至 CL=50 pF）；使能/禁止时间十几至二十几 ns 量级；随 VCC、CL 变化', en: 'tpd about 10–14 ns (5 V typical, light load to CL=50 pF); enable/disable times in the tens of nanoseconds; both vary with VCC and CL', ja: 'tpd 約 10〜14 ns（5 V の典型値、軽負荷〜CL=50 pF）。イネーブル／禁止時間は十数〜二十数 ns 程度。VCC と CL で変化します', ko: 'tpd 약 10~14 ns(5 V 보통값, 경부하~CL=50 pF). 인에이블/비활성 시간은 십수~이십수 ns 수준이며 VCC와 CL에 따라 달라집니다' } },
    { label: { zh: '输出驱动与高阻漏电', en: 'Output drive and off-state leakage', ja: '出力駆動と遮断時漏れ電流', ko: '출력 구동과 차단 누설 전류' }, value: { zh: '额定 ±4 mA（4.5 V）；高阻态输出漏电 IOZ 典型 ±0.01 μA、最大 ±5 μA（6 V 全温）', en: '±4 mA rated at 4.5 V; off-state output leakage IOZ 0.01 µA typical, ±5 µA max (6 V, full temperature range)', ja: '定格 ±4 mA（4.5 V）。高インピーダンス時出力漏れ IOZ は典型 ±0.01 μA、最大 ±5 μA（6 V、全温度範囲）', ko: '4.5 V에서 정격 ±4 mA. 하이 임피던스 출력 누설 IOZ는 보통 ±0.01 μA, 최대 ±5 μA(6 V, 전 온도 범위)' } },
    { label: { zh: '静态功耗与封装', en: 'Static power and package', ja: '静的電力とパッケージ', ko: '정적 전력과 패키지' }, value: { zh: 'ICC 最大 80 µA（6 V，空载）；14 脚 DIP/SOIC；宽总线版本 74HC244/74HC245 为 20 脚 8 路', en: 'ICC 80 µA max at 6 V, no load; 14-pin DIP/SOIC; the wide-bus 74HC244/74HC245 are 20-pin octal parts', ja: 'ICC 最大 80 µA（6 V、無負荷）。14 ピン DIP/SOIC。ワイドバス用の 74HC244/74HC245 は 20 ピン 8 回路', ko: 'ICC 최대 80 µA(6 V, 무부하). 14핀 DIP/SOIC. 넓은 버스용 74HC244/74HC245는 20핀 8채널' } },
  ],
  formulas: [
    {
      title: { zh: '三态门的逻辑功能', en: 'Tri-state logic function', ja: 'トライステートの論理機能', ko: '3상태 논리 기능' },
      tex: String.raw`Y = \begin{cases} A, & \overline{OE}=0 \\ Z, & \overline{OE}=1 \end{cases}`,
      note: { zh: '以 74HC125 的低有效使能为例；74HC126 为高有效（EN=1 时 Y=A，EN=0 时 Y=Z）。Z 表示输出级上、下管都截止，不是逻辑 0 或 1。', en: 'Shown for the active-low enable of the 74HC125; the 74HC126 is active-high (Y=A for EN=1, Y=Z for EN=0). Z means both output transistors are cut off; it is not a logic 0 or 1.', ja: '74HC125 のアクティブ LOW イネーブルの場合です。74HC126 はアクティブ HIGH で、EN=1 なら Y=A、EN=0 なら Y=Z です。Z は出力段の上側・下側素子がともに遮断した状態で、論理 0 や 1 ではありません。', ko: '74HC125의 액티브 로우 인에이블 기준입니다. 74HC126은 액티브 하이로 EN=1이면 Y=A, EN=0이면 Y=Z입니다. Z는 출력단 상·하단 소자가 모두 차단된 상태이며 논리 0이나 1이 아닙니다.' },
    },
    {
      title: { zh: '总线互斥与唯一驱动条件', en: 'Bus exclusion and single-driver condition', ja: 'バスの排他と単一ドライバ条件', ko: '버스 상호 배제와 단일 드라이버 조건' },
      tex: String.raw`\#\{i:\overline{OE_i}=0\}\le 1,\qquad Y_{\text{bus}} = A_k \quad (\overline{OE_k}=0,\ \overline{OE_j}=1,\ j\ne k)`,
      note: { zh: '低有效使能总线上任一时刻最多只能有一个为 0（独热）；此时总线电平等于该通道的输入。若两个同时使能且数据相反，就会发生冲突；全部为 1 时总线悬空。', en: 'On an active-low bus at most one enable may be 0 at any moment (one-hot); the bus then equals that channel’s input. Two enabled drivers with opposite data cause contention; if all enables are 1 the bus floats.', ja: 'アクティブ LOW のバスでは、どの瞬間も 0 のイネーブルは最大 1 個（ワンホット）です。そのときバスはそのチャネルの入力に等しくなります。2 個が同時に有効でデータが逆なら衝突し、すべて 1 ならバスは浮きます。', ko: '액티브 로우 버스에서는 어느 순간에도 0인 인에이블이 최대 하나(원핫)여야 하며, 그때 버스는 그 채널의 입력과 같습니다. 두 드라이버가 동시에 활성이고 데이터가 반대면 충돌하고, 모두 1이면 버스가 부유합니다.' },
    },
    {
      title: { zh: '空闲总线上拉与上拉电阻范围', en: 'Idle-bus pull-up and resistor limits', ja: 'アイドルバスのプルアップと抵抗範囲', ko: '유휴 버스 풀업과 저항 범위' },
      tex: String.raw`V_{\text{H}} \approx V_{CC} - R_P I_{\text{leak,total}},\qquad R_{P(\min)} = \frac{V_{CC}-V_{OL(\max)}}{I_{OL(\max)}-I_{IL(total)}},\qquad R_{P(\max)} = \frac{V_{CC}-V_{OH(\min)}}{I_{OH(total)}+I_{IH(total)}}`,
      note: { zh: '全部驱动器高阻时，上拉电阻 RP 决定总线默认高电平；下限防止使能驱动器输出低电平时灌电流超过 IOLmax，上限保证高电平不低于 VOHmin。高阻时 IOH(total) 取各关断输出的漏电流之和。', en: 'When every driver is high-Z, pull-up RP sets the default HIGH level; the lower limit keeps the enabled driver’s LOW sink current within IOLmax, and the upper limit keeps HIGH above VOH(min). In the high-Z state, IOH(total) is the sum of off-state output leakages.', ja: 'すべてのドライバがハイインピーダンスのとき、プルアップ RP がバスの既定 HIGH を決めます。下限は有効なドライバが LOW を出したときの灌流が IOLmax を超えないため、上限は HIGH が VOH(min) を下回らないためです。ハイインピーダンス時は IOH(total) に各遮断出力の漏れ電流の和を入れます。', ko: '모든 드라이버가 하이 임피던스일 때 풀업 RP가 버스의 기본 HIGH를 정합니다. 하한은 활성 드라이버가 LOW를 출력할 때 싱크 전류가 IOLmax를 넘지 않도록 하고, 상한은 HIGH가 VOH(min) 이상이 되도록 합니다. 하이 임피던스 상태에서는 IOH(total)에 각 차단 출력의 누설 전류 합을 넣습니다.' },
    },
    {
      title: { zh: '上拉总线的 RC 上升时间', en: 'RC rise time of a pulled-up bus', ja: 'プルアップバスの RC 立ち上がり時間', ko: '풀업 버스의 RC 상승 시간' },
      tex: String.raw`t_r \approx 2.2 R_P C_L`,
      note: { zh: '总线从低电平切换到高阻（或低到高）时，电平靠 RP 给总线电容 CL 充电；10%–90% 上升时间约 2.2RPCL。RP 越大上升越慢；高速总线要减小 RP，或在使能时用主动推挽驱动器驱动。', en: 'When the bus goes from LOW to high-Z (or LOW to HIGH), RP charges the bus capacitance CL; the 10%–90% rise time is about 2.2RPCL. A larger RP slows the edge — high-speed buses need a smaller RP or an active push-pull driver while enabled.', ja: 'バスが LOW からハイインピーダンス（または LOW から HIGH）へ移るとき、RP がバス容量 CL を充電します。10%〜90% の立ち上がり時間は約 2.2RPCL です。RP が大きいほど遅くなるので、高速バスでは RP を小さくするか、有効時に能動的なプッシュプルドライバで駆動します。', ko: '버스가 LOW에서 하이 임피던스(또는 LOW에서 HIGH)로 바뀔 때 RP가 버스 커패시턴스 CL을 충전합니다. 10%~90% 상승 시간은 약 2.2RPCL입니다. RP가 클수록 느려지므로 고속 버스에서는 RP를 줄이거나 활성일 때 능동 푸시풀 드라이버로 구동해야 합니다.' },
    },
  ],
  applications: [
    {
      title: { zh: 'CPU、内存与外设的数据总线', en: 'CPU, memory and peripheral data buses', ja: 'CPU・メモリ・周辺機器のデータバス', ko: 'CPU, 메모리, 주변 장치 데이터 버스' },
      text: {
        zh: 'CPU、内存和 I/O 接口共享 8/16/32 位数据总线，由片选/地址译码保证同一时刻只有一个三态驱动器使能：读存储器时存储器驱动总线，写存储器时 CPU 驱动，I/O 读周期由外设驱动。没有三态门，这些设备就无法直接挂在同一组 D0–D7 引脚上而不互相短路；这也是“三态门”成为数字系统总线结构基础的原因。',
        en: 'CPUs, memories and I/O interfaces share 8/16/32-bit data buses, and chip-select or address decoding guarantees that exactly one tri-state driver is enabled at a time: memory drives the bus during a read, the CPU drives it during a write, and a peripheral drives it during an I/O read cycle. Without tri-state buffers these devices could not hang on the same D0–D7 pins without shorting each other — which is why tri-state logic is the foundation of digital bus structures.',
        ja: 'CPU、メモリ、I/O インタフェースは 8/16/32 ビットのデータバスを共有し、チップセレクトやアドレスデコードによって同時に 1 個のトライステートドライバだけが有効になります。読み出しではメモリが、書き込みでは CPU が、I/O 読み出しサイクルでは周辺機器がバスを駆動します。トライステートバッファがなければ、これらの機器を同じ D0〜D7 のピンに短絡させずにぶら下げることはできません。トライステート論理がディジタルシステムのバス構造の基礎になっている理由がここにあります。',
        ko: 'CPU, 메모리, I/O 인터페이스는 8/16/32비트 데이터 버스를 공유하며, 칩 선택이나 주소 디코딩이 어느 순간에도 3상태 드라이버 하나만 활성화되도록 보장합니다. 읽기 때는 메모리가, 쓰기 때는 CPU가, I/O 읽기 사이클에는 주변 장치가 버스를 구동합니다. 3상태 버퍼가 없으면 이런 장치들을 같은 D0~D7 핀에 서로 단락 없이 달 수 없습니다. 3상태 논리가 디지털 시스템 버스 구조의 기초가 된 이유입니다.',
      },
    },
    {
      title: { zh: '共享 SPI MISO、双向 GPIO 与调试接口', en: 'Shared SPI MISO, bidirectional GPIO and debug interfaces', ja: '共有 SPI の MISO、双方向 GPIO、デバッグインタフェース', ko: '공유 SPI MISO, 양방향 GPIO, 디버그 인터페이스' },
      text: {
        zh: '多个 SPI 从设备共享 MISO 时，只有被片选的从设备使能其 MISO 输出，其余高阻；MCU 的双向 GPIO 用输出使能控制方向，输入时驱动器进入高阻，避免与外部信号争用。JTAG/调试接口和背板总线同样用三态缓冲器让多个模块分时驱动同一组信号，高阻态让未选中的模块“安静地挂在总线上”。',
        en: 'When several SPI slaves share MISO, only the selected slave enables its MISO output while the rest stay high-Z. A microcontroller’s bidirectional GPIO uses an output enable to set direction: the driver goes high-Z in input mode so it does not fight an external signal. JTAG/debug interfaces and backplane buses likewise use tri-state buffers so several modules can take turns driving the same signals, with high-Z keeping unselected modules quietly attached to the bus.',
        ja: '複数の SPI スレーブが MISO を共有するとき、選択されたスレーブだけが MISO 出力を有効にし、他はハイインピーダンスのままです。マイコンの双方向 GPIO は出力イネーブルで向きを決め、入力時にはドライバをハイインピーダンスにして外部信号とぶつからないようにします。JTAG／デバッグインタフェースやバックプレーンバスでも、複数モジュールが同じ信号を交代で駆動できるようトライステートバッファを使い、ハイインピーダンス状態で未選択モジュールをバスに静かにつないでおきます。',
        ko: '여러 SPI 슬레이브가 MISO를 공유할 때 선택된 슬레이브만 MISO 출력을 활성화하고 나머지는 하이 임피던스를 유지합니다. 마이크로컨트롤러의 양방향 GPIO는 출력 인에이블로 방향을 정하며, 입력 모드에서는 드라이버가 하이 임피던스가 되어 외부 신호와 다투지 않습니다. JTAG/디버그 인터페이스와 백플레인 버스도 3상태 버퍼로 여러 모듈이 같은 신호를 번갈아 구동하게 하며, 하이 임피던스 상태로 선택되지 않은 모듈을 버스에 조용히 붙여 둡니다.',
      },
    },
    {
      title: { zh: '总线缓冲、线驱动与宽总线芯片', en: 'Bus buffering, line driving and wide-bus parts', ja: 'バスバッファ、ラインドライバ、ワイドバス品', ko: '버스 버퍼링, 라인 드라이빙, 넓은 버스 부품' },
      text: {
        zh: '74HC244（8 路缓冲器，两组 4 路各带一个低有效 OE′）常用来增强地址/数据线的驱动能力、隔离长线或背板负载；74HC245（8 路双向收发器，带 DIR 与 OE′）用于 CPU 与外部总线之间的双向隔离和驱动；74HC125 的 4 路独立使能则适合控制信号、片选和少量信号的选通。教材 3.8 节还介绍了 74AUC16240 这类 16 位宽总线三态缓冲器，可灵活接成 16 位或两组 8 位。',
        en: 'The 74HC244 (eight buffers in two groups of four, each group with its own active-low OE′) is widely used to strengthen address/data lines and isolate long traces or backplane loads; the 74HC245 (octal bidirectional transceiver with DIR and OE′) isolates and drives the link between a CPU and an external bus; the 74HC125 with four independently enabled channels suits control signals, chip selects and small gating tasks. Section 3.8 of the course also introduces wide-bus parts such as the 74AUC16240, a 16-bit tri-state buffer that can be wired as one 16-bit port or two 8-bit groups.',
        ja: '74HC244（8 回路のバッファ、4 回路 2 群で各群にアクティブ LOW の OE′ 1 本）は、アドレス線・データ線の駆動力を高め、長い配線やバックプレーン負荷を切り離すのによく使われます。74HC245（DIR と OE′ 付きの 8 ビット双方向トランシーバ）は CPU と外部バスの間を双方向に分離・駆動します。74HC125 の独立イネーブル 4 回路は、制御信号、チップセレクト、少数の信号のゲートに向いています。講義 3.8 節では、16 ビットまたは 8 ビット 2 群として使える 74AUC16240 のような 16 ビット幅のトライステートバッファも紹介されています。',
        ko: '74HC244(8채널 버퍼, 4채널 두 묶음에 각각 액티브 로우 OE′ 하나)는 주소/데이터 선의 구동력을 높이고 긴 배선이나 백플레인 부하를 분리하는 데 널리 씁니다. 74HC245(DIR과 OE′가 있는 8비트 양방향 트랜시버)는 CPU와 외부 버스 사이를 양방향으로 분리·구동합니다. 74HC125의 독립 인에이블 4채널은 제어 신호, 칩 선택, 소수 신호의 게이팅에 알맞습니다. 강의 3.8절은 16비트 또는 8비트 두 묶음으로 쓸 수 있는 74AUC16240 같은 16비트 폭 3상태 버퍼도 소개합니다.',
      },
    },
    {
      title: { zh: '用三态门做 2 选 1 与模块隔离', en: 'A 2-to-1 selector and module isolation with tri-state buffers', ja: 'トライステートバッファで作る 2 選 1 とモジュール分離', ko: '3상태 버퍼로 만드는 2선택1과 모듈 격리' },
      text: {
        zh: '两个三态缓冲器输出并接、使能互补（一路高有效、一路经反相器给使能）就构成 2 选 1：A 路使能时总线输出 A、B 路高阻；换向后输出 B。前提是切换必须有死区、不能同时使能，否则两路数据相反时会短暂冲突。系统还用三态门在测试或休眠时把模块从总线上“拔掉”，例如 JTAG 边界扫描和板级隔离，让空闲模块不干扰正在工作的总线。',
        en: 'Two tri-state buffers with their outputs tied and complementary enables (one active-high, the other driven through an inverter) form a 2-to-1 selector: when A is enabled the bus shows A while B stays high-Z, and after the handover the bus shows B. The enables must never overlap — use a dead time, or a brief contention pulse appears whenever A and B differ. Systems also use tri-state buffers to “unplug” modules from a bus during test or sleep, as in JTAG boundary scan and board-level isolation, so idle modules do not disturb the active bus.',
        ja: '2 つのトライステートバッファの出力を並接し、イネーブルを相補（片方はアクティブ HIGH、もう片方はインバータ経由）にすると 2 選 1 になります。A 側が有効ならバスに A が現れ、B 側はハイインピーダンスです。切り替えると B が出力されます。ただし切り替えにはデッドタイムが必要で、同時に有効にしてはいけません。A と B のデータが違うと一瞬の衝突が起きます。システムではテストやスリープ時にモジュールをバスから「抜く」のにも使います。JTAG バウンダリスキャンやボードレベルの分離がその例で、アイドル中のモジュールが動作中のバスを邪魔しないようにします。',
        ko: '3상태 버퍼 두 개의 출력을 묶고 인에이블을 상보적으로(하나는 액티브 하이, 다른 하나는 인버터를 거쳐) 만들면 2선택1이 됩니다. A 쪽이 활성이면 버스에 A가 나타나고 B 쪽은 하이 임피던스입니다. 전환하면 B가 출력됩니다. 다만 전환에는 데드타임이 필요하고 동시에 활성화하면 안 됩니다. A와 B 데이터가 다르면 순간 충돌이 생깁니다. 시스템은 시험이나 슬립 중에 모듈을 버스에서 ‘뽑아 두는’ 데도 3상태 버퍼를 씁니다. JTAG 경계 스캔과 보드 레벨 격리가 그 예로, 유휴 모듈이 동작 중인 버스를 방해하지 않게 합니다.',
      },
    },
  ],
  pitfalls: [
    { title: { zh: '两个使能同时有效，造成总线冲突', en: 'Enabling two drivers at once and causing bus contention', ja: '2 つのイネーブルを同時に有効にしてバス衝突を起こす', ko: '두 인에이블을 동시에 활성화해 버스 충돌을 일으킨다' }, text: { zh: '若两个三态门同时使能且输出相反电平，一个上管推高、一个下管拉低，VCC→GND 形成低阻直通，电流可达数十 mA，超过极限时芯片发热甚至烧毁。设计上要用互斥（独热）片选，换向时先断后通并留死区 t_d；即使数据相同也不要同时使能，因为切换瞬间仍可能冲突。', en: 'If two tri-state buffers are enabled with opposite outputs, one upper transistor pushes high while the other lower transistor pulls low, creating a low-resistance VCC→GND path drawing tens of milliamps — enough to overheat or destroy the chips. Use mutually exclusive (one-hot) chip selects and break-before-make handover with a dead time t_d. Do not enable two drivers together even when their data is identical, because overlapping transitions can still cause a contention pulse.', ja: '2 つのトライステートバッファが同時に有効で逆のレベルを出すと、片方の上側素子が HIGH を押し出し、もう片方の下側素子が LOW に引くため、VCC→GND の低抵抗経路に数十 mA が流れ、限界を超えると発熱や破壊に至ります。設計では排他的（ワンホット）なチップセレクトを使い、切り替えは先に切ってから次を入れ、デッドタイム t_d を確保します。データが同じでも同時に有効にしてはいけません。切り替えの瞬間に衝突が起きる可能性があります。', ko: '두 3상태 버퍼가 동시에 활성이고 출력이 반대면 한쪽 상단 소자가 HIGH를 밀고 다른 쪽 하단 소자가 LOW로 당겨 VCC→GND 저저항 경로에 수십 mA가 흘러 한계를 넘으면 과열·파괴에 이릅니다. 설계에서는 상호 배타적(원핫) 칩 선택을 쓰고, 전환은 먼저 끄고 나중에 켜며 데드타임 t_d를 확보하세요. 데이터가 같더라도 동시에 활성화하면 안 됩니다. 전환 순간에 충돌이 생길 수 있기 때문입니다.' } },
    { title: { zh: '所有驱动器都关闭，总线悬空', en: 'Turning every driver off and leaving the bus floating', ja: 'すべてのドライバを切ってバスを浮かせてしまう', ko: '모든 드라이버를 꺼서 버스를 부유시킨다' }, text: { zh: '所有三态门都高阻时，总线既不被拉高也不被拉低，电平不确定，易受噪声、漏电和寄生电容影响；直接送入 CMOS 输入可能停在阈值附近，导致功耗增大、振荡或误触发。实际总线空闲时要加上拉或下拉电阻（如 10 kΩ）或总线保持器（keeper），让悬空状态有确定默认电平。', en: 'When every tri-state buffer is high-Z, the bus is neither pulled high nor low: its level is undefined and sensitive to noise, leakage and parasitic capacitance. Feeding it straight into a CMOS input can park the input near its threshold, raising power and risking oscillation or false triggering. Real buses add pull-up or pull-down resistors (say 10 kΩ) or a bus keeper so the floating state has a defined default level.', ja: 'すべてのトライステートバッファがハイインピーダンスのとき、バスは HIGH にも LOW にも引かれず、レベルが不定でノイズや漏れ、寄生容量の影響を受けます。そのまま CMOS 入力に入れるとしきい値付近で止まり、消費電力の増加や発振、誤動作の原因になります。実際のバスでは、プルアップかプルダウン抵抗（例えば 10 kΩ）またはバスキーパーを付けて、浮いた状態に決まった既定レベルを与えます。', ko: '모든 3상태 버퍼가 하이 임피던스일 때 버스는 HIGH로도 LOW로도 당겨지지 않아 레벨이 불확정하고 잡음, 누설, 기생 커패시턴스에 민감합니다. 그대로 CMOS 입력에 넣으면 문턱 부근에 머물러 전력이 늘고 발진이나 오동작 위험이 생깁니다. 실제 버스에는 풀업이나 풀다운 저항(예: 10 kΩ) 또는 버스 키퍼를 달아 부유 상태에 정해진 기본 레벨을 줍니다.' } },
    { title: { zh: '把 Z 当逻辑电平，或搞错使能极性', en: 'Treating Z as a logic level, or misreading enable polarity', ja: 'Z を論理レベルとみなしたり、イネーブル極性を読み違えたりする', ko: 'Z를 논리 레벨로 보거나 인에이블 극성을 잘못 읽는다' }, text: { zh: '高阻 Z 是“没有驱动”，不是逻辑 0 或 1，也不是可以送入普通 CMOS 输入的第三种逻辑值；读三态门先看使能端有没有反相泡/横线：74HC125 的 OE′ 是 0 才驱动（低有效），74HC126 是 1 才驱动。OE′ 悬空还可能让通道随机开启造成冲突，未用通道的输入和使能必须接固定电平。', en: 'High impedance Z means “not driven”; it is not logic 0 or 1 and not a third logic value you can feed to an ordinary CMOS input. Read the enable first: an inversion bubble or overbar means active-low — the 74HC125 drives when OE′=0, while the 74HC126 drives when EN=1. A floating OE′ can turn a channel on at random and cause contention, so unused channel inputs and enables must be tied to fixed levels.', ja: 'ハイインピーダンス Z は「駆動していない」状態で、論理 0 や 1 ではなく、通常の CMOS 入力に与えられる第 3 の論理値でもありません。トライステートゲートを読むときはまずイネーブル端子の反転バブルや上線を確認します。74HC125 の OE′ は 0 で駆動（アクティブ LOW）、74HC126 は 1 で駆動です。OE′ が浮くとチャネルがランダムに有効になって衝突するおそれがあるので、未使用チャネルの入力とイネーブルは固定レベルに接続します。', ko: '하이 임피던스 Z는 ‘구동하지 않음’을 뜻하며 논리 0이나 1이 아니고 일반 CMOS 입력에 넣을 수 있는 세 번째 논리값도 아닙니다. 3상태 게이트를 읽을 때는 먼저 인에이블 단자의 반전 버블이나 윗줄을 확인하세요. 74HC125의 OE′는 0일 때 구동(액티브 로우)이고 74HC126은 1일 때 구동입니다. OE′가 떠 있으면 채널이 무작위로 켜져 충돌할 수 있으므로 안 쓰는 채널의 입력과 인에이블은 고정 레벨에 연결해야 합니다.' } },
    { title: { zh: '与 OD 门/普通门混淆，或直接驱动大电流负载', en: 'Confusing it with OD or ordinary gates, or driving heavy loads directly', ja: 'OD ゲートや通常のゲートと混同したり、大電流負荷を直接駆動したりする', ko: 'OD 게이트나 일반 게이트와 혼동하거나 대전류 부하를 직접 구동한다' }, text: { zh: '三态门使能时是推挽输出，不能像 OD 门那样把多个输出直接并接做“线与”；OD 门没有上管、靠外接上拉出高电平，适合线与和电平转换，三态门靠互斥使能共享总线。另外 74HC125 输出仅 ±4 mA，不能直接驱动 LED、继电器或电机，要加三极管/MOS 管或专用驱动芯片。', en: 'An enabled tri-state buffer is a push-pull output, so several outputs must not be tied together for wired-AND the way open-drain gates are. An OD gate has no upper transistor and relies on an external pull-up for HIGH, which suits wired-AND and level shifting, while tri-state buffers share a bus through mutually exclusive enables. Also, the 74HC125 output is rated at only ±4 mA and cannot drive an LED, relay or motor directly — add a BJT/MOSFET or a dedicated driver IC.', ja: '有効なトライステートバッファはプッシュプル出力なので、OD ゲートのように複数出力を直接つないでワイヤード AND にすることはできません。OD ゲートは上側素子がなく外付けプルアップで HIGH を作るためワイヤード AND やレベル変換に向き、トライステートバッファは排他的なイネーブルでバスを共有します。また 74HC125 の出力は ±4 mA しかないので、LED、リレー、モータを直接駆動できません。トランジスタ/MOSFET や専用ドライバ IC を追加します。', ko: '활성인 3상태 버퍼는 푸시풀 출력이므로 OD 게이트처럼 여러 출력을 직접 묶어 유선 AND로 만들면 안 됩니다. OD 게이트는 상단 소자가 없어 외부 풀업으로 HIGH를 만들므로 유선 AND와 레벨 변환에 알맞고, 3상태 버퍼는 상호 배타적 인에이블로 버스를 공유합니다. 또한 74HC125 출력은 ±4 mA뿐이라 LED, 릴레이, 모터를 직접 구동할 수 없습니다. 트랜지스터/MOSFET이나 전용 드라이버 IC를 추가하세요.' } },
  ],
  examTips: {
    zh: [
      '三态：0、1、Z。74HC125：OE′=0 时 $Y=A$，OE′=1 时 Y=Z（低有效）；74HC126 高有效且引脚相同；符号为缓冲器内标“1”，使能端带泡为低有效，输出标“∇”为三态。',
      '总线规则：任一时刻最多一个使能（独热）；两个使能且数据相反 → 冲突（VCC→GND 大电流、发热/损坏）；全部禁止 → 悬空，需上拉/下拉电阻或保持器；换向要先断后通，留死区 t_d。',
      '三态门 vs OD 门：三态门使能时推挽主动驱动 0/1、不能线与；OD 门无上管、高电平靠 RP、可线与/线或、可电平转换；两者都能释放总线，但用途和并联规则不同。',
      '74HC125 四路独立 OE′（14 脚）；74HC244 两组 4 路（20 脚）；74HC245 八路双向收发器带 DIR 与 OE′；未用输入/使能不悬空，VCC 旁 0.1 μF 去耦，输出不能直接带 LED/继电器。',
    ],
    en: [
      'Three states: 0, 1 and Z. 74HC125: OE′=0 gives $Y=A$, OE′=1 gives Y=Z (active-low); the 74HC126 is active-high with the same pinout. The symbol is a buffer marked “1” with a bubble on the enable for active-low and “∇” for a three-state output.',
      'Bus rules: at most one enable active at a time (one-hot); two enabled drivers with opposite data cause contention (a heavy VCC→GND current that overheats or destroys chips); all disabled leaves the bus floating and needing pull-up/pull-down resistors or a keeper; handover must be break-before-make with a dead time t_d.',
      'Tri-state versus OD: an enabled tri-state buffer drives 0 and 1 push-pull and cannot be wired-ANDed; an OD gate has no upper transistor, needs a pull-up RP for HIGH, supports wired-AND/wired-OR and level shifting. Both can release a bus, but their uses and paralleling rules differ.',
      '74HC125: four independently enabled channels (14 pins); 74HC244: two groups of four (20 pins); 74HC245: octal bidirectional transceiver with DIR and OE′. Tie unused inputs and enables, add 0.1 μF decoupling at VCC, and never drive an LED or relay directly from an output.',
    ],
    ja: [
      '3 状態：0、1、Z。74HC125 は OE′=0 で $Y=A$、OE′=1 で Y=Z（アクティブ LOW）。74HC126 はアクティブ HIGH でピン配置は同じ。記号はバッファ内に「1」、イネーブル端のバブルはアクティブ LOW、出力の「∇」はトライステートを表します。',
      'バスの規則：同時に有効にしてよいイネーブルは最大 1 個（ワンホット）。2 個が有効でデータが逆なら衝突（VCC→GND の大電流で発熱・破壊）。すべて無効なら浮くのでプルアップ／プルダウン抵抗かキーパーが必要。切り替えは先に切ってから入れ、デッドタイム t_d を取ります。',
      'トライステートと OD の違い：有効なトライステートはプッシュプルで 0/1 を能動駆動し、ワイヤード AND はできません。OD は上側素子がなく HIGH は RP に頼り、ワイヤード AND／OR やレベル変換が可能です。どちらもバスを解放できますが、用途と並接の規則が違います。',
      '74HC125 は独立 OE′ 付き 4 回路（14 ピン）、74HC244 は 4 回路 2 群（20 ピン）、74HC245 は DIR と OE′ 付き 8 ビット双方向トランシーバ。未使用入力とイネーブルは浮かせず、VCC のそばに 0.1 μF のデカップリングを置き、出力で LED やリレーを直接駆動しません。',
    ],
    ko: [
      '세 상태: 0, 1, Z. 74HC125는 OE′=0일 때 $Y=A$, OE′=1일 때 Y=Z(액티브 로우)이고, 74HC126은 액티브 하이이며 핀 배열이 같습니다. 기호는 버퍼 안에 ‘1’, 인에이블 단자 버블은 액티브 로우, 출력의 ‘∇’는 3상태를 뜻합니다.',
      '버스 규칙: 동시에 활성화할 수 있는 인에이블은 최대 하나(원핫). 두 개가 활성이고 데이터가 반대면 충돌(VCC→GND 대전류로 과열·파괴). 모두 비활성이면 부유하므로 풀업/풀다운 저항이나 키퍼가 필요합니다. 전환은 먼저 끄고 나중에 켜며 데드타임 t_d를 둡니다.',
      '3상태와 OD의 차이: 활성인 3상태 버퍼는 푸시풀로 0/1을 능동 구동하며 유선 AND는 안 됩니다. OD는 상단 소자가 없어 HIGH를 RP에 의존하고 유선 AND/OR와 레벨 변환이 가능합니다. 둘 다 버스를 놓아 줄 수 있지만 용도와 병렬 연결 규칙이 다릅니다.',
      '74HC125는 독립 OE′가 있는 4채널(14핀), 74HC244는 4채널 두 묶음(20핀), 74HC245는 DIR과 OE′가 있는 8비트 양방향 트랜시버입니다. 안 쓰는 입력과 인에이블은 띄우지 말고, VCC 옆에 0.1 μF 디커플링을 두며, 출력으로 LED나 릴레이를 직접 구동하지 마세요.',
    ],
  },
  quiz: [
    {
      question: { zh: '74HC125 的一个缓冲器中 1OE′=1、1A=1，输出 1Y 是？', en: 'In one buffer of a 74HC125, 1OE′=1 and 1A=1. The output 1Y is:', ja: '74HC125 のバッファ 1 個で 1OE′=1、1A=1 のとき、出力 1Y は？', ko: '74HC125의 버퍼 하나에 1OE′=1, 1A=1일 때 출력 1Y는?' },
      options: {
        zh: ['高电平 1', '高阻态 Z', '低电平 0', '高低电平各一半（振荡）'],
        en: ['HIGH (1)', 'High-impedance Z', 'LOW (0)', 'Half HIGH and half LOW (oscillating)'],
        ja: ['HIGH（1）', 'ハイインピーダンス Z', 'LOW（0）', 'HIGH と LOW が半々（発振）'],
        ko: ['HIGH(1)', '하이 임피던스 Z', 'LOW(0)', 'HIGH와 LOW가 반반(발진)'],
      },
      answer: 1,
      explain: {
        zh: '74HC125 的 1OE′ 是低有效输出使能：1OE′=1 表示禁止，通道 1 的输出级上、下管都截止，1Y 呈高阻 Z，与 1A=1 无关。要输出高电平 1，需 1OE′=0 且 1A=1；输出低电平 0 需 1OE′=0 且 1A=0。正常三态缓冲器不会因使能无效而振荡。',
        en: 'The 74HC125 has an active-low output enable: 1OE′=1 disables the channel, both output transistors are cut off, and 1Y is high impedance Z regardless of 1A=1. For HIGH you need 1OE′=0 and 1A=1; for LOW you need 1OE′=0 and 1A=0. A proper tri-state buffer does not oscillate just because it is disabled.',
        ja: '74HC125 の 1OE′ はアクティブ LOW の出力イネーブルです。1OE′=1 は無効を意味し、チャネル 1 の出力段は上側・下側とも遮断して 1Y はハイインピーダンス Z になり、1A=1 には関係しません。HIGH を出すには 1OE′=0 かつ 1A=1、LOW を出すには 1OE′=0 かつ 1A=0 が必要です。正常なトライステートバッファは無効になっただけで発振することはありません。',
        ko: '74HC125의 1OE′는 액티브 로우 출력 인에이블입니다. 1OE′=1은 비활성을 뜻하며 채널 1의 출력단 상·하단이 모두 차단되어 1Y는 1A=1과 무관하게 하이 임피던스 Z가 됩니다. HIGH를 내려면 1OE′=0이고 1A=1, LOW를 내려면 1OE′=0이고 1A=0이어야 합니다. 정상적인 3상태 버퍼는 비활성화되었다고 발진하지 않습니다.',
      },
    },
    {
      question: { zh: '两个三态缓冲器的输出并接在同一条总线上，两个使能都有效，一个输出 1、另一个输出 0。会发生什么？', en: 'Two tri-state buffer outputs share one bus. Both enables are active, one buffer drives 1 and the other drives 0. What happens?', ja: '2 つのトライステートバッファの出力を同じバスに並接し、両方のイネーブルが有効で、片方が 1、もう片方が 0 を出力しています。どうなる？', ko: '두 3상태 버퍼 출력을 같은 버스에 묶고 두 인에이블이 모두 활성이며 하나는 1, 다른 하나는 0을 출력합니다. 어떻게 될까요?' },
      options: {
        zh: ['总线为 1，因为高电平优先', '总线为 0，因为低电平优先', '总线自动变为高阻 Z，双方退出', '总线冲突：VCC→GND 形成低阻通路，大电流、芯片可能过热损坏'],
        en: ['The bus becomes 1 because HIGH wins', 'The bus becomes 0 because LOW wins', 'The bus automatically becomes high-Z and both back off', 'Bus contention: a low-resistance VCC→GND path draws a large current and can overheat or destroy the chips'],
        ja: ['HIGH が優先されてバスは 1 になる', 'LOW が優先されてバスは 0 になる', 'バスは自動的にハイインピーダンス Z になり両方とも降りる', 'バス衝突：VCC→GND の低抵抗経路に大電流が流れ、素子が過熱・破壊するおそれ'],
        ko: ['HIGH가 이겨서 버스가 1이 된다', 'LOW가 이겨서 버스가 0이 된다', '버스가 자동으로 하이 임피던스 Z가 되어 둘 다 물러난다', '버스 충돌: VCC→GND 저저항 경로에 대전류가 흘러 칩이 과열·파손될 수 있다'],
      },
      answer: 3,
      explain: {
        zh: '一个输出 1 意味着它的上管把总线往 VCC 拉，另一个输出 0 意味着它的下管把总线往 GND 拉，两者同时导通就形成 VCC→上管→下管→GND 的低阻直通，电流可达数十 mA，芯片迅速发热甚至烧毁，总线电平也不可预测。三态门不会自动仲裁或退出；没有“高电平优先/低电平优先”的规则；只有把至少一个使能撤掉才能解除冲突。',
        en: 'One output at 1 turns on its upper transistor to pull the bus toward VCC, while the other at 0 turns on its lower transistor to pull toward GND. With both conducting there is a low-resistance VCC→upper→lower→GND path, current can reach tens of milliamps, the chips heat up or fail, and the bus voltage is unpredictable. Tri-state buffers do not arbitrate or back off automatically, there is no “HIGH wins” or “LOW wins” rule, and only disabling at least one driver clears the contention.',
        ja: '1 を出す出力は上側素子でバスを VCC へ引き、0 を出す出力は下側素子で GND へ引きます。両方が導通すると VCC→上側素子→下側素子→GND の低抵抗経路ができ、数十 mA が流れて素子が急激に発熱・破壊し、バス電圧も予測できません。トライステートバッファは自動的に調停したり降りたりしません。「HIGH 優先」「LOW 優先」の規則もなく、少なくとも片方のイネーブルを外して初めて衝突が解けます。',
        ko: '1을 출력하는 쪽은 상단 소자로 버스를 VCC로 당기고, 0을 출력하는 쪽은 하단 소자로 GND로 당깁니다. 둘이 동시에 도통하면 VCC→상단→하단→GND 저저항 경로가 생겨 수십 mA가 흐르고 칩이 빠르게 과열·파괴되며 버스 전압도 예측할 수 없습니다. 3상태 버퍼는 자동으로 중재하거나 물러나지 않습니다. ‘HIGH 우선’이나 ‘LOW 우선’ 규칙도 없고, 최소한 한쪽 인에이블을 해제해야 충돌이 풀립니다.',
      },
    },
    {
      question: { zh: '总线上所有三态驱动器都处于高阻态时，工程上最恰当的做法是？', en: 'When every tri-state driver on a bus is high-Z, what is the proper engineering practice?', ja: 'バス上のすべてのトライステートドライバがハイインピーダンスのとき、工学的に最も適切なのは？', ko: '버스 위의 모든 3상태 드라이버가 하이 임피던스일 때 공학적으로 가장 적절한 방법은?' },
      options: {
        zh: ['让总线悬空，CMOS 输入会自动读为 0', '把两个普通推挽输出并到总线提供电平', '加上拉或下拉电阻（或总线保持器），给空闲总线一个确定电平', '把 VCC 直接接到总线上强制定高'],
        en: ['Leave the bus floating; a CMOS input reads 0 by itself', 'Tie two ordinary push-pull outputs onto the bus to supply a level', 'Add a pull-up or pull-down resistor (or bus keeper) so the idle bus has a defined level', 'Connect VCC directly to the bus to force it high'],
        ja: ['バスを浮かせておく。CMOS 入力は自動的に 0 と読む', '通常のプッシュプル出力 2 つをバスに並接してレベルを与える', 'プルアップかプルダウン抵抗（またはバスキーパー）を付けて、アイドル時のバスに確定したレベルを与える', 'VCC をバスに直結して強制的に HIGH にする'],
        ko: ['버스를 부유시켜 둔다. CMOS 입력이 알아서 0으로 읽는다', '일반 푸시풀 출력 두 개를 버스에 묶어 레벨을 공급한다', '풀업 또는 풀다운 저항(또는 버스 키퍼)을 달아 유휴 버스에 확실한 레벨을 준다', 'VCC를 버스에 직접 연결해 강제로 HIGH로 만든다'],
      },
      answer: 2,
      explain: {
        zh: '所有驱动器高阻时总线既不被推高也不被拉低，电压不确定；CMOS 输入并不会自动读成 0，若停在阈值附近还可能消耗额外电流或误触发，所以应加上拉/下拉电阻（如 10 kΩ）或总线保持器给它一个确定电平。普通推挽输出不能并接（一个高一个低就冲突）；VCC 直接接总线在某个驱动器输出低电平时会短路。',
        en: 'With all drivers high-Z the bus is neither pushed high nor pulled low, so its voltage is undefined. A CMOS input does not magically read 0; parked near its threshold it may draw extra current or trigger falsely. Add a pull-up or pull-down resistor (for example 10 kΩ) or a bus keeper to define the idle level. Ordinary push-pull outputs cannot be tied onto the bus (opposite levels contend), and tying VCC straight to the bus would short whenever a driver pulls low.',
        ja: 'すべてのドライバがハイインピーダンスなら、バスは HIGH にも LOW にも引かれず電圧は不定です。CMOS 入力が自動的に 0 と読むわけではなく、しきい値付近で止まると余分な電流を消費したり誤動作したりします。そこでプルアップかプルダウン抵抗（例えば 10 kΩ）またはバスキーパーを付けて、確定したレベルを与えます。通常のプッシュプル出力は並接できず（片方 HIGH、片方 LOW なら衝突）、VCC を直結するとドライバが LOW を出したときに短絡します。',
        ko: '모든 드라이버가 하이 임피던스이면 버스는 HIGH로도 LOW로도 당겨지지 않아 전압이 불확정합니다. CMOS 입력이 저절로 0으로 읽는 것이 아니고, 문턱 부근에 머물면 전류를 더 쓰거나 오동작할 수 있습니다. 따라서 풀업/풀다운 저항(예: 10 kΩ)이나 버스 키퍼를 달아 확실한 레벨을 주어야 합니다. 일반 푸시풀 출력은 묶을 수 없고(한쪽 HIGH, 다른 쪽 LOW면 충돌), VCC를 직접 연결하면 드라이버가 LOW를 출력할 때 단락됩니다.',
      },
    },
  ],
  related: ['od-gate', 'transmission-gate', 'memory', 'mux-74hc151', 'not-gate'],
  lab: { engine: 'tri-state' },
  model3d: { kind: 'dip', label: '74HC125', pins: 14, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第3章 逻辑门电路（3.3.2 三态输出门电路）',
    '数字电子技术 · 第3章 3.8 逻辑门电路使用中的几个实际问题（宽总线电路 74AUC16240）',
    '数字电子技术 · 第3章 3.7 逻辑描述中的几个问题（等效符号与低电平有效）',
    '核心讲义 · 数电 二、逻辑门电路（三态门与总线分时传输）',
    '核心讲义 · 数电 二、门电路真题速答（三态门的作用与限制）',
  ],
};

export default triStateBuffer;
