import type { ComponentDoc } from '../../types';

const norGate: ComponentDoc = {
  id: 'nor-gate',
  course: 'digital',
  category: 'logic',
  chapter: 'digital-3',
  order: 22,
  level: 'core',
  name: { zh: '或非门', en: 'NOR Gate', ja: 'NORゲート（否定論理和）', ko: 'NOR 게이트(부정 논리합)' },
  alias: { zh: '或非门 / NOR / 7402 / 74HC02', en: 'NOR / Not-OR / 7402 / 74HC02', ja: 'NOR / 否定論理和 / 7402 / 74HC02', ko: 'NOR / 부정 논리합 / 7402 / 74HC02' },
  symbol: 'nor-gate',
  tagline: {
    zh: '输入里只要有一个 1，输出就变 0；只有全部为 0 时才输出 1。它和 NAND 一样是万能门，但 CMOS 内部串联的是 PMOS，这决定了它的速度特点和典型用途。',
    en: 'Any 1 at the input forces the output to 0; only when every input is 0 does the output go to 1. Like NAND it is a universal gate, but its CMOS pull-up is a series chain of PMOS devices — which shapes its speed and its typical uses.',
    ja: '入力に 1 が一つでもあれば出力は 0、すべてが 0 のときだけ出力が 1 になります。NAND と同じく万能ゲートですが、CMOS 内部では PMOS が直列につながるため、速度特性と用途に特徴があります。',
    ko: '입력에 1이 하나라도 있으면 출력은 0이 되고, 모두 0일 때만 출력이 1이 됩니다. NAND처럼 만능 게이트이지만 CMOS 내부에서 PMOS가 직렬로 연결되므로 속도 특성과 용도가 달라집니다.',
  },
  analogy: {
    zh: '想象走廊的应急灯接着一个“静默继电器”：所有报警按钮都没被按下（全 0）时灯亮着（1）；只要任意一个按钮被按下（出现 1），灯立刻熄灭（0）。它就是把“任意一个”的或逻辑反过来表达：安静时亮，一有动静就灭，所以叫“或非”。',
    en: 'Imagine an emergency lamp wired to a silent relay: while every alarm button is untouched (all 0) the lamp glows (1); the instant any one button is pressed (some 1 appears) the lamp goes dark (0). It is the OR idea turned upside down — lit only when everything is quiet, off as soon as anything happens.',
    ja: 'すべての警報ボタンが押されていない（すべて 0）間は非常灯が点いており（1）、どれか 1 つのボタンが押された（1 が現れた）瞬間に消灯する（0）、という「静寂リレー」を想像してください。OR の考え方を裏返したもので、静かなときだけ点き、何か起きると消えるので NOR と呼ばれます。',
    ko: '모든 경보 버튼이 눌리지 않은 동안(모두 0) 비상등이 켜져 있고(1), 버튼 중 하나라도 눌리면(1이 나타나면) 즉시 꺼지는(0) ‘정적 릴레이’를 상상해 보세요. OR 논리를 뒤집은 것으로, 조용할 때만 켜지고 무슨 일이 생기면 꺼지므로 NOR라고 합니다.',
  },
  overview: {
    zh: '或非门（NOR）的输出等于“先或后非”：$L=(A+B)^{\\prime}$。二输入时，只有 A、B 同时为 0，输出才是 1；只要有一个输入为 1，输出就是 0。它和 NAND 互为对偶，同样是功能完备的万能门：只用 NOR 就能实现 NOT、AND、OR、XOR，进而构造任意数字系统。在 CMOS 电路里，或非门用两只串联的 PMOS 做上拉、两只并联的 NMOS 做下拉，与 NAND 的“PMOS 并联、NMOS 串联”正好互换。这个串联上拉带来两个重要后果：PMOS 的空穴迁移率本来就低于电子，串联又让等效上拉电阻增大，所以同样尺寸的 CMOS NOR 拉高比 NAND 慢，实际芯片常用更宽的 PMOS 或优先选用 NAND。74HC02 在 14 脚封装中集成 4 个独立的二输入或非门，尤其适合“全 0 检测”、高有效片选和交叉耦合 SR 锁存器。特别提醒：74HC02 的引脚排列与 74HC00、74HC08、74HC32 不同，1 脚是输出而不是输入，不能直接替用。',
    en: 'A NOR gate outputs the inverted sum of its inputs: $L=(A+B)^{\\prime}$. With two inputs, the output is 1 only when A and B are both 0; any 1 at either input makes the output 0. It is the dual of NAND and is likewise a functionally complete universal gate: NORs alone can build NOT, AND, OR and XOR, and therefore any digital system. In CMOS, a NOR uses two series PMOS devices for pull-up and two parallel NMOS devices for pull-down — exactly swapping the NAND arrangement of parallel PMOS and series NMOS. That series pull-up has two consequences: holes already have lower mobility than electrons, and stacking them raises the effective pull-up resistance, so an identically sized CMOS NOR rises more slowly than a NAND. Real chips widen the PMOS devices or prefer NAND in speed-critical paths. The 74HC02 packs four independent 2-input NOR gates into a 14-pin package, making it a natural fit for all-zero detection, active-high chip selects and cross-coupled SR latches. One warning: the 74HC02 pinout differs from the 74HC00, 74HC08 and 74HC32 — pin 1 is an output, not an input — so it is not a drop-in replacement.',
    ja: 'NOR ゲートは入力の和を反転したもの、$L=(A+B)^{\\prime}$ を出力します。2 入力では A と B がともに 0 のときだけ出力が 1 で、どちらかが 1 なら出力は 0 です。NAND と双対の関係にあり、同じく機能的に完全な万能ゲートです。NOR だけで NOT、AND、OR、XOR を作れ、任意のディジタルシステムを構成できます。CMOS では、直列の PMOS 2 個でプルアップし、並列の NMOS 2 個でプルダウンします。NAND の「PMOS 並列・NMOS 直列」とちょうど入れ替わった形です。この直列プルアップには 2 つの影響があります。正孔はもともと電子より移動度が低く、直列にすると実効的なプルアップ抵抗がさらに増えるため、同じ寸法の CMOS NOR は NAND より立ち上がりが遅くなります。実際のチップでは PMOS を広げたり、速度が重要な経路では NAND を優先したりします。74HC02 は 14 ピンパッケージに独立した 2 入力 NOR を 4 個内蔵し、全 0 検出、アクティブ HIGH のチップセレクト、交差結合 SR ラッチに好適です。注意として、74HC02 のピン配置は 74HC00、74HC08、74HC32 と異なり、1 番ピンは入力ではなく出力です。そのまま差し替えることはできません。',
    ko: 'NOR 게이트는 입력의 합을 반전한 $L=(A+B)^{\\prime}$을 출력합니다. 2입력에서는 A와 B가 모두 0일 때만 출력이 1이고, 어느 한쪽이라도 1이면 출력은 0입니다. NAND와 쌍대 관계이며 마찬가지로 기능적으로 완전한 만능 게이트입니다. NOR만으로 NOT, AND, OR, XOR을 만들 수 있고 어떤 디지털 시스템도 구성할 수 있습니다. CMOS에서는 직렬 PMOS 두 개로 풀업하고 병렬 NMOS 두 개로 풀다운합니다. NAND의 ‘PMOS 병렬, NMOS 직렬’과 정확히 자리가 바뀐 모양입니다. 이 직렬 풀업은 두 가지 결과를 낳습니다. 정공은 원래 전자보다 이동도가 낮고, 직렬로 쌓으면 등가 풀업 저항이 더 커지므로 같은 크기의 CMOS NOR는 NAND보다 상승이 느립니다. 실제 칩은 PMOS 폭을 넓히거나 속도가 중요한 경로에서 NAND를 우선합니다. 74HC02는 14핀 패키지에 독립된 2입력 NOR 네 개를 담아 모두-0 검출, 액티브 HIGH 칩 선택, 교차 결합 SR 래치에 잘 맞습니다. 한 가지 주의할 점은 74HC02의 핀 배열이 74HC00, 74HC08, 74HC32와 달라 1번 핀이 입력이 아니라 출력이라는 것입니다. 그대로 바꿔 끼울 수 없습니다.',
  },
  principle: [
    {
      title: { zh: '① 为什么需要 NOR：任意条件与“全 0 检测”', en: '① Why NOR: any-condition logic and all-zero detection', ja: '① NOR が必要な理由：任意条件の判定と「全 0 検出」', ko: '① 왜 NOR가 필요한가: 임의 조건 판단과 ‘모두-0 검출’' },
      text: {
        zh: '“只要有任意一个条件成立就动作”的或逻辑很常见：任一报警触发就熄灯、任一中断到来就响应、缓冲区里还有数据就继续读。OR 是这类判断的核心，而 CMOS 静态门天然反相，于是“先或后非”的 NOR 成为最直接的实现。NOR 还承担另一类典型任务——全 0 检测：当所有输入都为 0 时输出 1，正好用于判断地址总线、数据总线或计数器是否为零。它与 NAND 互为对偶：把 NAND 的与/或互换、0/1 互换，就得到 NOR 的全部规律。因此掌握 NAND 之后，再用对偶的眼光看 NOR，可以把两者一起记住。',
        en: '“Act as soon as any one condition is true” is the everyday OR decision: any alarm triggers the shutdown, any interrupt requests service, any data still in the buffer keeps the reader going. OR is the heart of that test, and because a static CMOS stage is naturally inverting, NOR — OR followed by NOT — is its most direct implementation. NOR also serves a second classic role, all-zero detection: it outputs 1 only when every input is 0, which is exactly what you need to tell whether an address bus, data bus or counter has reached zero. It is the dual of NAND: swap AND with OR and 0 with 1 in every NAND rule and you get the NOR rule. Once you know NAND, looking at NOR through duality lets you remember both together.',
        ja: '「どれか一つの条件が成立したら動作する」という OR の判断は日常的です。警報が一つでも出れば停止し、割り込みが一つでも来れば応答し、バッファにデータが残っていれば読み続けます。OR はこの判断の中心で、CMOS の静的ゲートは本質的に反転型なので、「OR の後に NOT」である NOR が最も直接的な実現になります。NOR にはもう一つの典型的な役割、全 0 検出があります。すべての入力が 0 のときだけ 1 を出力するので、アドレスバスやデータバス、カウンタがゼロかどうかの判定にちょうど使えます。NOR は NAND と双対で、NAND の規則で AND と OR、0 と 1 を入れ替えれば NOR の規則になります。NAND を理解したら、双対の視点で NOR を見ると両方まとめて覚えられます。',
        ko: '‘어느 하나의 조건이라도 참이면 동작한다’는 OR 판단은 일상적입니다. 경보가 하나라도 울리면 정지하고, 인터럽트가 하나라도 오면 응답하며, 버퍼에 데이터가 남아 있으면 계속 읽습니다. OR는 이런 판단의 핵심이고 CMOS 정적 게이트는 본질적으로 반전형이므로 ‘OR 후 NOT’인 NOR가 가장 직접적인 구현입니다. NOR는 또 다른 전형적인 역할인 모두-0 검출을 맡습니다. 모든 입력이 0일 때만 1을 출력하므로 주소 버스, 데이터 버스, 카운터가 0인지 판정할 때 안성맞춤입니다. NOR는 NAND와 쌍대 관계로, NAND 규칙에서 AND와 OR, 0과 1을 맞바꾸면 NOR 규칙이 됩니다. NAND를 이해한 뒤 쌍대 관점으로 NOR를 보면 둘을 함께 기억할 수 있습니다.',
      },
    },
    {
      title: { zh: '② 四只晶体管：PMOS 串联上拉、NMOS 并联下拉', en: '② Four transistors: series PMOS pull-up, parallel NMOS pull-down', ja: '② 4 個の素子：PMOS 直列プルアップ、NMOS 並列プルダウン', ko: '② 소자 네 개: PMOS 직렬 풀업, NMOS 병렬 풀다운' },
      text: {
        zh: '二输入 CMOS 或非门同样由 4 只 MOS 管组成，但连接与 NAND 对偶：上拉网络是两只串联的 PMOS 管 TP1、TP2，接在 $V_{DD}$ 与输出 L 之间，栅极分别接 A、B；下拉网络是两只并联的 NMOS 管 TN1、TN2，接在 L 与地之间，栅极也分别接 A、B。只有当 A、B 都为 0 时，两只 PMOS 才同时导通且两只 NMOS 都截止，串联上拉把 L 拉到 $V_{DD}$；只要有一个输入为 1，对应的 NMOS 就导通把 L 拉低，同时对应的 PMOS 截止，切断串联上拉。因此输出只在全 0 时为 1，即 $L=(A+B)^{\\prime}$。同样，稳态时上拉和下拉不会同时导通，静态功耗几乎为零。',
        en: 'A 2-input CMOS NOR also uses four MOS transistors, wired as the dual of NAND. Its pull-up network is two series PMOS devices TP1 and TP2 between $V_{DD}$ and output L, gated by A and B; its pull-down network is two parallel NMOS devices TN1 and TN2 between L and ground, also gated by A and B. Only when A and B are both 0 do both PMOS devices conduct while both NMOS devices are off, so the series pull-up brings L to $V_{DD}$. As soon as one input is 1, its NMOS turns on and pulls L low while its PMOS turns off and breaks the series pull-up. The output is therefore 1 only for all zeros, $L=(A+B)^{\\prime}$. Again, pull-up and pull-down never conduct together in steady state, so static power is nearly zero.',
        ja: '2 入力 CMOS NOR も 4 個の MOS 素子でできており、配線は NAND の双対です。プルアップ網は $V_{DD}$ と出力 L の間に直列接続された 2 個の PMOS、TP1 と TP2 で、ゲートは A と B に接続されます。プルダウン網は L とグランドの間に並列接続された 2 個の NMOS、TN1 と TN2 で、やはりゲートは A と B に接続されます。A と B がともに 0 のときだけ 2 個の PMOS が同時に導通し、2 個の NMOS が遮断するので、直列プルアップが L を $V_{DD}$ に引き上げます。どちらかの入力が 1 になると、その NMOS が導通して L を引き下げ、同時にその PMOS が遮断して直列プルアップを切ります。したがって出力が 1 になるのは全入力が 0 のときだけ、$L=(A+B)^{\\prime}$ です。ここでも定常状態ではプルアップとプルダウンが同時に導通せず、静的電力はほぼゼロです。',
        ko: '2입력 CMOS NOR 역시 MOS 소자 네 개로 이루어지며 배선은 NAND의 쌍대입니다. 풀업 망은 $V_{DD}$와 출력 L 사이에 직렬로 연결된 PMOS 두 개 TP1, TP2이고 게이트는 A, B에 연결됩니다. 풀다운 망은 L과 접지 사이에 병렬로 연결된 NMOS 두 개 TN1, TN2이며 게이트 역시 A, B에 연결됩니다. A와 B가 모두 0일 때만 PMOS 두 개가 동시에 도통하고 NMOS 두 개가 차단되어 직렬 풀업이 L을 $V_{DD}$로 올립니다. 어느 한 입력이 1이 되면 그 NMOS가 도통해 L을 끌어내리고 동시에 그 PMOS가 차단되어 직렬 풀업을 끊습니다. 따라서 출력이 1이 되는 것은 모든 입력이 0일 때뿐이며 $L=(A+B)^{\\prime}$입니다. 여기서도 정상 상태에서 풀업과 풀다운은 동시에 도통하지 않으므로 정적 전력은 거의 0입니다.',
      },
    },
    {
      title: { zh: '③ 逐行看真值表：5 V、VTN = 2 V 的四种输入', en: '③ Row-by-row truth table: four inputs at 5 V with VTN = 2 V', ja: '③ 真理値表を 1 行ずつ：5 V、VTN = 2 V の 4 通り', ko: '③ 진리표 한 줄씩: 5 V, VTN = 2 V에서의 네 입력' },
      text: {
        zh: '仍取 $V_{DD}=5$ V、$V_{TN}=2$ V、$|V_{TP}|=2$ V，逐行检查。A=0、B=0：两 NMOS 均截止，两 PMOS 的 $v_{GS}$ 均为 $-5$ V 而同时导通，串联上拉把 L 拉到 5 V。A=0、B=1：TN2 的 $v_{GS}=5$ V 而导通，把 L 拉到 0 V；TP2 的 $v_{GS}=0$ 而截止，上拉断开。A=1、B=0：TN1 导通、TP1 截止，L=0 V。A=1、B=1：两 NMOS 都导通（并联，下拉更强），两 PMOS 都截止，L=0 V。与 NAND 对比：NAND 是“全 1 出 0”，NOR 是“全 0 出 1”。三输入 NOR 则用 3 只 PMOS 串联上拉、3 只 NMOS 并联下拉，共 6 只管子；注意串联 PMOS 的源极电位不再都等于 $V_{DD}$，中间那只还存在衬偏效应，使阈值电压变大、上拉更弱。',
        en: 'Take $V_{DD}=5$ V, $V_{TN}=2$ V and $|V_{TP}|=2$ V and check each row. A=0, B=0: both NMOS devices are off, both PMOS devices see $v_{GS}=-5$ V and conduct, and the series pull-up brings L to 5 V. A=0, B=1: TN2 sees $v_{GS}=5$ V and turns on, pulling L to 0 V, while TP2 sees $v_{GS}=0$ and turns off, opening the pull-up. A=1, B=0: TN1 conducts and TP1 is off, so L=0 V. A=1, B=1: both NMOS devices conduct in parallel, giving a strong pull-down, and both PMOS devices are off, so L=0 V. Contrast this with NAND: NAND outputs 0 only for all ones, NOR outputs 1 only for all zeros. A 3-input NOR uses three series PMOS devices for pull-up and three parallel NMOS devices for pull-down — six transistors. Note that the sources of the stacked PMOS devices are no longer all at $V_{DD}$, so the middle device also suffers body effect, raising its threshold and weakening the pull-up further.',
        ja: '$V_{DD}=5$ V、$V_{TN}=2$ V、$|V_{TP}|=2$ V として各行を確認します。A=0、B=0：NMOS は 2 個とも遮断し、PMOS は 2 個とも $v_{GS}=-5$ V で導通するため、直列プルアップが L を 5 V に引き上げます。A=0、B=1：TN2 が $v_{GS}=5$ V で導通して L を 0 V に引き下げ、TP2 は $v_{GS}=0$ で遮断してプルアップを切ります。A=1、B=0：TN1 が導通し TP1 が遮断するので L=0 V です。A=1、B=1：NMOS は並列で 2 個とも導通し強く引き下げ、PMOS は 2 個とも遮断するので L=0 V です。NAND と比べると、NAND は全 1 で 0、NOR は全 0 で 1 を出力します。3 入力 NOR は直列 PMOS 3 個のプルアップと並列 NMOS 3 個のプルダウン、合計 6 素子です。直列 PMOS のソース電位はすべて $V_{DD}$ ではなくなるため、中間の素子には基板バイアス効果が働き、しきい値が上がってプルアップがさらに弱くなる点に注意します。',
        ko: '$V_{DD}=5$ V, $V_{TN}=2$ V, $|V_{TP}|=2$ V라 하고 각 줄을 확인해 봅시다. A=0, B=0: NMOS 두 개는 모두 차단되고 PMOS 두 개는 모두 $v_{GS}=-5$ V로 도통해 직렬 풀업이 L을 5 V로 올립니다. A=0, B=1: TN2가 $v_{GS}=5$ V로 도통해 L을 0 V로 끌어내리고 TP2는 $v_{GS}=0$으로 차단되어 풀업을 끊습니다. A=1, B=0: TN1이 도통하고 TP1이 차단되어 L=0 V입니다. A=1, B=1: NMOS 두 개가 병렬로 모두 도통해 강하게 끌어내리고 PMOS 두 개는 모두 차단되므로 L=0 V입니다. NAND와 비교하면 NAND는 모두 1일 때 0, NOR는 모두 0일 때 1을 출력합니다. 3입력 NOR는 직렬 PMOS 세 개 풀업과 병렬 NMOS 세 개 풀다운, 모두 6개 소자입니다. 직렬 PMOS의 소스 전위가 모두 $V_{DD}$가 아니게 되어 중간 소자에는 기판 바이어스 효과가 걸리고 문턱값이 올라가 풀업이 더 약해진다는 점에 주의하세요.',
      },
    },
    {
      title: { zh: '④ 德摩根、对偶与万能门：只用 NOR 能搭出什么', en: '④ De Morgan, duality and universality: what NORs alone can build', ja: '④ ド・モルガン、双対、万能ゲート：NOR だけで何が作れるか', ko: '④ 드모르간, 쌍대, 만능 게이트: NOR만으로 무엇을 만들 수 있나' },
      text: {
        zh: '由德摩根定律，$L=(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$：或非门等价于“输入带反相泡的与门”（负与门）。它与 NAND 的关系是严格对偶：把 $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$ 中的与换成或、或换成与，就得到 $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$。只用 2 输入 NOR 也能实现全部基本运算：两输入并接 $(A+A)^{\\prime}=A^{\\prime}$ 得到非门（1 个 NOR）；先 NOR 再反相，$((A+B)^{\\prime})^{\\prime}=A+B$ 得到或门（2 个 NOR）；先把 A、B 各自反相再送入 NOR，$(A^{\\prime}+B^{\\prime})^{\\prime}=AB$ 得到与门（3 个 NOR）。异或门需要 5 个 NOR：$N_1=(A+B)^{\\prime}$，$N_2=(A+N_1)^{\\prime}=A^{\\prime}B$，$N_3=(B+N_1)^{\\prime}=AB^{\\prime}$，$N_4=(N_2+N_3)^{\\prime}=A\\odot B$（同或），最后 $A\\oplus B=(N_4+N_4)^{\\prime}$。注意 4 个 NOR 只能得到同或，比 NAND 实现 XOR（4 个）多用一个门。',
        en: 'By De Morgan, $L=(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$: a NOR equals an AND with inverted inputs (a negative-AND). Its relation to NAND is exact duality — replace AND with OR and OR with AND in $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$ and you get $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$. Two-input NORs alone can also build every basic operation. Tie the inputs for $(A+A)^{\\prime}=A^{\\prime}$, a NOT (1 NOR). NOR first and then invert, $((A+B)^{\\prime})^{\\prime}=A+B$, for an OR (2 NORs). Invert A and B separately and feed a NOR, $(A^{\\prime}+B^{\\prime})^{\\prime}=AB$, for an AND (3 NORs). An XOR needs five NORs: $N_1=(A+B)^{\\prime}$, $N_2=(A+N_1)^{\\prime}=A^{\\prime}B$, $N_3=(B+N_1)^{\\prime}=AB^{\\prime}$, $N_4=(N_2+N_3)^{\\prime}=A\\odot B$ (XNOR), and finally $A\\oplus B=(N_4+N_4)^{\\prime}$. Notice that four NORs only reach XNOR, one more gate than the four-NAND XOR.',
        ja: 'ド・モルガンの定理により $L=(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$ です。NOR は入力に反転バブルを付けた AND（負論理 AND）と等価です。NAND との関係は厳密な双対で、$(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$ の AND と OR を入れ替えると $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$ が得られます。2 入力 NOR だけでも基本演算をすべて作れます。入力をつなげば $(A+A)^{\\prime}=A^{\\prime}$ で NOT（NOR 1 個）、NOR の後に反転を付ければ $((A+B)^{\\prime})^{\\prime}=A+B$ で OR（NOR 2 個）、A、B をそれぞれ反転して NOR に入れれば $(A^{\\prime}+B^{\\prime})^{\\prime}=AB$ で AND（NOR 3 個）です。XOR には NOR が 5 個必要です。$N_1=(A+B)^{\\prime}$、$N_2=(A+N_1)^{\\prime}=A^{\\prime}B$、$N_3=(B+N_1)^{\\prime}=AB^{\\prime}$、$N_4=(N_2+N_3)^{\\prime}=A\\odot B$（XNOR）とし、最後に $A\\oplus B=(N_4+N_4)^{\\prime}$ とします。NOR 4 個では XNOR までしか作れず、NAND 4 個の XOR より 1 個多くなります。',
        ko: '드모르간 법칙에 따라 $L=(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$입니다. NOR는 입력에 반전 버블을 붙인 AND(부논리 AND)와 같습니다. NAND와의 관계는 엄밀한 쌍대로, $(AB)^{\\prime}=A^{\\prime}+B^{\\prime}$에서 AND와 OR를 바꾸면 $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$이 됩니다. 2입력 NOR만으로도 모든 기본 연산을 만들 수 있습니다. 입력을 묶으면 $(A+A)^{\\prime}=A^{\\prime}$로 NOT(NOR 1개), NOR 뒤에 반전을 붙이면 $((A+B)^{\\prime})^{\\prime}=A+B$로 OR(NOR 2개), A, B를 각각 반전해 NOR에 넣으면 $(A^{\\prime}+B^{\\prime})^{\\prime}=AB$로 AND(NOR 3개)입니다. XOR에는 NOR가 다섯 개 필요합니다. $N_1=(A+B)^{\\prime}$, $N_2=(A+N_1)^{\\prime}=A^{\\prime}B$, $N_3=(B+N_1)^{\\prime}=AB^{\\prime}$, $N_4=(N_2+N_3)^{\\prime}=A\\odot B$(XNOR)로 두고 마지막에 $A\\oplus B=(N_4+N_4)^{\\prime}$을 만듭니다. NOR 네 개로는 XNOR까지만 되며, NAND 네 개짜리 XOR보다 한 개 더 듭니다.',
      },
    },
    {
      title: { zh: '⑤ 串联 PMOS 的速度代价与 74HC02 引脚', en: '⑤ The speed cost of series PMOS and the 74HC02 pinout', ja: '⑤ 直列 PMOS の速度コストと 74HC02 のピン配置', ko: '⑤ 직렬 PMOS의 속도 대가와 74HC02 핀 배열' },
      text: {
        zh: 'NOR 的工程代价集中在上拉：PMOS 的空穴迁移率只有 NMOS 电子的约二分之一到三分之一，串联又让上拉电阻加倍，因此相同尺寸下 NOR 的上升沿明显慢于 NAND 的下降沿。实际设计有几种补偿办法：把串联 PMOS 的宽长比加大（版图面积和输入电容随之增加）、在输出加反相缓冲器，或者干脆用 NAND 加反相器实现或逻辑。因此在 CMOS 标准单元库中，NAND 往往比 NOR 更受偏爱，只有在需要“全 0 检测”或上拉本来就很少动作的场合，NOR 才特别划算。74HC02 的传输延迟在 5 V、15 pF 负载下约 8–10 ns，与 74HC00 同量级（芯片内部已加大 PMOS 补偿）。它的引脚也要单独记：1 脚是 1Y、2/3 脚是 1A/1B，4 脚是 2Y、5/6 脚是 2A/2B，7 脚 GND，8/9 脚是 3A/3B，10 脚是 3Y，11/12 脚是 4A/4B，13 脚是 4Y，14 脚 VCC。',
        en: 'The engineering cost of NOR sits in its pull-up: hole mobility in PMOS is only about one-half to one-third of electron mobility in NMOS, and stacking two PMOS devices doubles the pull-up resistance, so an identically sized NOR rises noticeably more slowly than a NAND falls. Designs compensate in several ways: widening the series PMOS devices (which costs layout area and input capacitance), adding an output inverter buffer, or simply building OR logic as NAND plus inverter. CMOS standard-cell libraries therefore tend to favor NAND, and NOR earns its keep especially in all-zero detection or where the pull-up rarely has to act. The 74HC02 has about 8–10 ns propagation delay at 5 V with a 15 pF load, in the same class as the 74HC00 because the chip widens its PMOS devices to compensate. Its pinout must be memorized separately: pin 1 is 1Y, pins 2/3 are 1A/1B; pin 4 is 2Y, pins 5/6 are 2A/2B; pin 7 is GND; pins 8/9 are 3A/3B, pin 10 is 3Y; pins 11/12 are 4A/4B, pin 13 is 4Y; pin 14 is VCC.',
        ja: 'NOR のコストはプルアップ側に集約されます。PMOS の正孔移動度は NMOS の電子移動度の約 1/2〜1/3 しかなく、2 個直列にするとプルアップ抵抗はさらに倍になるため、同じ寸法の NOR は NAND の立ち下がりより立ち上がりが明らかに遅くなります。実設計では、直列 PMOS の幅を広げる（レイアウト面積と入力容量が増える）、出力にインバータバッファを足す、あるいは OR 論理を NAND とインバータで作る、といった補償をします。そのため CMOS 標準セルライブラリでは NAND が好まれ、NOR は全 0 検出やプルアップがめったに動作しない場面で特に有利です。74HC02 の伝搬遅延時間は 5 V、15 pF 負荷で約 8〜10 ns と 74HC00 と同程度です（チップ内部で PMOS を広げて補償しています）。ピン配置は別に覚える必要があります。1 番ピンが 1Y、2・3 番ピンが 1A・1B、4 番ピンが 2Y、5・6 番ピンが 2A・2B、7 番ピンが GND、8・9 番ピンが 3A・3B、10 番ピンが 3Y、11・12 番ピンが 4A・4B、13 番ピンが 4Y、14 番ピンが VCC です。',
        ko: 'NOR의 공학적 대가는 풀업에 집중됩니다. PMOS의 정공 이동도는 NMOS 전자의 약 1/2~1/3에 불과하고, 두 개를 직렬로 쌓으면 풀업 저항이 두 배가 되므로 같은 크기의 NOR는 NAND의 하강보다 상승이 눈에 띄게 느립니다. 실제 설계는 직렬 PMOS의 폭을 넓히거나(레이아웃 면적과 입력 커패시턴스가 늘어남), 출력에 인버터 버퍼를 더하거나, OR 논리를 아예 NAND와 인버터로 만드는 식으로 보상합니다. 그래서 CMOS 표준 셀 라이브러리는 NAND를 선호하며, NOR는 모두-0 검출이나 풀업이 거의 동작하지 않는 곳에서 특히 이득입니다. 74HC02는 5 V, 15 pF 부하에서 전파 지연이 약 8~10 ns로 74HC00과 비슷한 수준입니다(칩 내부에서 PMOS를 넓혀 보상). 핀 배열은 따로 외워야 합니다. 1번이 1Y, 2/3번이 1A/1B, 4번이 2Y, 5/6번이 2A/2B, 7번이 GND, 8/9번이 3A/3B, 10번이 3Y, 11/12번이 4A/4B, 13번이 4Y, 14번이 VCC입니다.',
      },
    },
    {
      title: { zh: '⑥ 进入系统：全 0 检测、交叉耦合 SR 锁存器与 NOR Flash', en: '⑥ Into a system: all-zero detection, the cross-coupled SR latch and NOR Flash', ja: '⑥ システムへ：全 0 検出、交差結合 SR ラッチ、NOR Flash', ko: '⑥ 시스템으로: 모두-0 검출, 교차 결합 SR 래치, NOR Flash' },
      text: {
        zh: '在系统中，NOR 有两个特别自然的去处。第一是全 0 检测：把地址或数据的各位送入 NOR，只有当它们全为 0 时输出才为 1，可直接作为零标志或片选；若想检测全 1，则在 NOR 输出后接一个反相器。第二是交叉耦合 NOR 构成的 SR 锁存器：两个 NOR 的输出分别接到对方的输入，得到高有效的 S、R 端——S=1 置 Q=1，R=1 清 Q=0，S=R=0 时保持，S=R=1 时两个输出同时为 0，属于应避免的禁用状态。此外，NOR Flash 的名字也来自这种并联下拉结构：每个存储单元像一个 NMOS，多个单元并联到位线，任一单元导通就能把位线拉低，因而读取快、适合存放直接执行的代码。',
        en: 'In real systems NOR has two especially natural homes. The first is all-zero detection: feed the bits of an address or data word into a NOR and its output goes 1 only when every bit is 0, giving a zero flag or a chip select directly; to detect all ones, follow the NOR with an inverter. The second is the SR latch made from two cross-coupled NORs: each output drives the other gate, producing active-high S and R inputs — S=1 sets Q to 1, R=1 resets Q to 0, S=R=0 holds the state, and S=R=1 forces both outputs to 0, a forbidden condition to avoid. The name of NOR Flash also comes from this parallel pull-down structure: each memory cell acts like an NMOS, cells share a bit line in parallel, and any one conducting cell pulls the bit line low, which gives fast reads well suited to execute-in-place code storage.',
        ja: '実システムでは、NOR には特に自然な使い道が 2 つあります。1 つ目は全 0 検出です。アドレスやデータの各ビットを NOR に入れると、すべて 0 のときだけ出力が 1 になるので、ゼロフラグやチップセレクトを直接作れます。全 1 を検出したいときは NOR の後にインバータを付けます。2 つ目は、2 つの NOR を交差結合した SR ラッチです。各出力が相手のゲートを駆動する形で、アクティブ HIGH の S、R 入力が得られます。S=1 で Q を 1 にセット、R=1 で Q を 0 にリセット、S=R=0 で保持、S=R=1 では両出力が同時に 0 になる避けるべき禁止状態です。NOR Flash という名前もこの並列プルダウン構造に由来します。各メモリセルが NMOS のように働き、複数セルがビット線に並列接続されるため、どれか 1 つが導通すればビット線が引き下げられ、読み出しが速く、コードを直接実行する用途に適します。',
        ko: '실제 시스템에서 NOR는 특히 자연스러운 쓰임새가 두 가지 있습니다. 첫째는 모두-0 검출입니다. 주소나 데이터의 각 비트를 NOR에 넣으면 모두 0일 때만 출력이 1이 되어 제로 플래그나 칩 선택을 바로 만들 수 있습니다. 모두 1을 검출하려면 NOR 출력 뒤에 인버터를 붙입니다. 둘째는 NOR 두 개를 교차 결합한 SR 래치입니다. 각 출력이 상대 게이트를 구동해 액티브 HIGH S, R 입력을 얻습니다. S=1이면 Q를 1로 세트, R=1이면 Q를 0으로 리셋, S=R=0이면 유지, S=R=1이면 두 출력이 동시에 0이 되는 피해야 할 금지 상태입니다. NOR Flash라는 이름도 이 병렬 풀다운 구조에서 나왔습니다. 각 메모리 셀이 NMOS처럼 동작하고 여러 셀이 비트선에 병렬로 연결되어 하나만 도통해도 비트선이 끌어내려지므로 읽기가 빨라 코드를 직접 실행하는 저장 용도에 적합합니다.',
      },
    },
  ],
  pins: [
    { name: '1Y', role: { zh: '第 1 个或非门的输出（引脚 1）：$1Y=(1A+1B)^{\\prime}$。注意 74HC02 的 1 脚是输出，不像 74HC00 那样是输入。', en: 'Output of NOR gate 1 (pin 1): $1Y=(1A+1B)^{\\prime}$. Note that pin 1 is an output on the 74HC02, unlike the input on a 74HC00.', ja: 'NOR ゲート 1 の出力（1 番ピン）：$1Y=(1A+1B)^{\\prime}$。74HC02 の 1 番ピンは出力で、74HC00 のように入力ではない点に注意します。', ko: 'NOR 게이트 1의 출력(1번 핀): $1Y=(1A+1B)^{\\prime}$입니다. 74HC02의 1번 핀은 출력이며 74HC00처럼 입력이 아닙니다.' } },
    { name: '1A', role: { zh: '第 1 个或非门的输入 A（引脚 2）；与 1B 同时为 0 时，1Y 才输出 1。', en: 'Input A of NOR gate 1 (pin 2); 1Y is 1 only when 1A and 1B are both 0.', ja: 'NOR ゲート 1 の入力 A（2 番ピン）。1A と 1B がともに 0 のときだけ 1Y が 1 になります。', ko: 'NOR 게이트 1의 입력 A(2번 핀). 1A와 1B가 모두 0일 때만 1Y가 1이 됩니다.' } },
    { name: '1B', role: { zh: '第 1 个或非门的输入 B（引脚 3）；与 1A 完全对等。', en: 'Input B of NOR gate 1 (pin 3); logically identical in weight to 1A.', ja: 'NOR ゲート 1 の入力 B（3 番ピン）。1A と論理的に完全に対等です。', ko: 'NOR 게이트 1의 입력 B(3번 핀)로 1A와 논리적으로 완전히 대등합니다.' } },
    { name: '2Y', role: { zh: '第 2 个或非门的输出（引脚 4）：$2Y=(2A+2B)^{\\prime}$，推挽输出。', en: 'Output of NOR gate 2 (pin 4): $2Y=(2A+2B)^{\\prime}$, a push-pull output.', ja: 'NOR ゲート 2 の出力（4 番ピン）：$2Y=(2A+2B)^{\\prime}$。プッシュプル出力です。', ko: 'NOR 게이트 2의 출력(4번 핀): $2Y=(2A+2B)^{\\prime}$이며 푸시풀 출력입니다.' } },
    { name: '2A', role: { zh: '第 2 个或非门的输入 A（引脚 5），与第 1 个门独立。', en: 'Input A of NOR gate 2 (pin 5), independent of gate 1.', ja: 'NOR ゲート 2 の入力 A（5 番ピン）。ゲート 1 とは独立です。', ko: 'NOR 게이트 2의 입력 A(5번 핀)로 게이트 1과 독립입니다.' } },
    { name: '2B', role: { zh: '第 2 个或非门的输入 B（引脚 6）。', en: 'Input B of NOR gate 2 (pin 6).', ja: 'NOR ゲート 2 の入力 B（6 番ピン）。', ko: 'NOR 게이트 2의 입력 B(6번 핀)입니다.' } },
    { name: 'GND', role: { zh: '接地端（引脚 7）：0 V 参考点；右侧 8–13 脚依次为 3A、3B、3Y、4A、4B、4Y。', en: 'Ground (pin 7): the 0 V reference; pins 8–13 on the right side are 3A, 3B, 3Y, 4A, 4B, 4Y in that order.', ja: 'グランド（7 番ピン）：0 V の基準。右側の 8〜13 番ピンは 3A、3B、3Y、4A、4B、4Y の順です。', ko: '접지(7번 핀): 0 V 기준입니다. 오른쪽 8~13번 핀은 차례로 3A, 3B, 3Y, 4A, 4B, 4Y입니다.' } },
    { name: 'VCC', role: { zh: '正电源端（引脚 14）：74HC 系列 2–6 V（典型 5 V）；旁边并 0.1 µF 去耦电容到地。', en: 'Positive supply (pin 14): 2–6 V for 74HC (5 V typical); bypass it to ground with a 0.1 µF decoupling capacitor nearby.', ja: '正電源（14 番ピン）：74HC は 2〜6 V（典型 5 V）。近くに 0.1 µF のデカップリングコンデンサをグランドへ入れます。', ko: '양의 전원(14번 핀): 74HC는 2~6 V(보통 5 V)이며 근처에 0.1 µF 디커플링 커패시터를 접지로 달아 줍니다.' } },
  ],
  specs: [
    { label: { zh: '电源电压 VDD', en: 'Supply voltage VDD', ja: '電源電圧 VDD', ko: '전원 전압 VDD' }, value: { zh: '74HC：2–6 V（典型 5 V）；74HCT：4.5–5.5 V', en: '74HC: 2–6 V (5 V typical); 74HCT: 4.5–5.5 V', ja: '74HC：2〜6 V（典型 5 V）、74HCT：4.5〜5.5 V', ko: '74HC: 2~6 V(보통 5 V), 74HCT: 4.5~5.5 V' } },
    { label: { zh: '逻辑电平与噪声容限（5 V）', en: 'Logic levels and noise margins (5 V)', ja: '論理レベルとノイズ余裕度（5 V）', ko: '논리 레벨과 잡음 여유(5 V)' }, value: { zh: 'VIH(min)=3.5 V，VIL(max)=1.5 V；VOH(min)≈4.9 V，VOL(max)≈0.1 V；噪声容限约 1.4 V', en: 'VIH(min)=3.5 V, VIL(max)=1.5 V; VOH(min)≈4.9 V, VOL(max)≈0.1 V; noise margins about 1.4 V', ja: 'VIH(min)=3.5 V、VIL(max)=1.5 V、VOH(min)≈4.9 V、VOL(max)≈0.1 V。ノイズ余裕度は約 1.4 V', ko: 'VIH(min)=3.5 V, VIL(max)=1.5 V, VOH(min)≈4.9 V, VOL(max)≈0.1 V, 잡음 여유 약 1.4 V' } },
    { label: { zh: '传输延迟 tpd', en: 'Propagation delay tpd', ja: '伝搬遅延時間 tpd', ko: '전파 지연 tpd' }, value: { zh: '约 8–10 ns（74HC02，5 V、15 pF，典型）；相同管尺寸下 NOR 因串联 PMOS 比 NAND 上拉慢，芯片内部会加宽 PMOS 补偿', en: 'About 8–10 ns (74HC02 at 5 V, 15 pF, typical); with identical device widths a NOR rises more slowly than a NAND because of the series PMOS, so real chips widen the PMOS devices', ja: '約 8〜10 ns（74HC02、5 V、15 pF、典型値）。同じ素子幅なら直列 PMOS のため NOR の立ち上がりは NAND より遅く、実チップでは PMOS を広げて補償します', ko: '약 8~10 ns(74HC02, 5 V, 15 pF, 보통값). 같은 소자 폭이면 직렬 PMOS 때문에 NOR의 상승이 NAND보다 느려 실제 칩은 PMOS를 넓혀 보상합니다' } },
    { label: { zh: '静态与动态功耗', en: 'Static and dynamic power', ja: '静的電力と動的電力', ko: '정적 전력과 동적 전력' }, value: { zh: '静态电流 µA 级、静态功耗近零；动态功耗约 $C_{PD}V_{DD}^2f$，CPD ≈ 20 pF', en: 'Static current in the µA range, so static power is nearly zero; dynamic power about $C_{PD}V_{DD}^2f$ with CPD ≈ 20 pF', ja: '静的電流は µA 程度で静的電力はほぼゼロ。動的電力は約 $C_{PD}V_{DD}^2f$、CPD ≈ 20 pF', ko: '정적 전류는 µA 수준이라 정적 전력이 거의 0이고, 동적 전력은 약 $C_{PD}V_{DD}^2f$, CPD ≈ 20 pF입니다' } },
    { label: { zh: '输出驱动与扇出', en: 'Output drive and fan-out', ja: '出力駆動とファンアウト', ko: '출력 구동과 팬아웃' }, value: { zh: '额定 ±4 mA（4.5 V）；直流扇出极大，实际受输入电容（每门几 pF）与速度限制', en: '±4 mA rated (4.5 V); DC fan-out is very large, limited in practice by a few pF of input capacitance per gate and by speed', ja: '定格 ±4 mA（4.5 V）。直流ファンアウトは非常に大きいものの、実際は 1 ゲート数 pF の入力容量と速度で制限されます', ko: '정격 ±4 mA(4.5 V). 직류 팬아웃은 매우 크지만 실제로는 게이트당 몇 pF의 입력 커패시턴스와 속도에 제한됩니다' } },
    { label: { zh: '封装与门数', en: 'Package and gate count', ja: 'パッケージとゲート数', ko: '패키지와 게이트 수' }, value: { zh: '四路 2 输入或非门，14 脚 DIP/SOIC；每门 4 只 MOS 管（2 PMOS 串联上拉 + 2 NMOS 并联下拉）；引脚与 74HC00 不同', en: 'Four 2-input NOR gates in a 14-pin DIP/SOIC; 4 MOS devices per gate (2 series PMOS pull-up + 2 parallel NMOS pull-down); pinout differs from the 74HC00', ja: '2 入力 NOR を 4 個内蔵、14 ピン DIP/SOIC。1 ゲート 4 素子（直列 PMOS 2 個＋並列 NMOS 2 個）。ピン配置は 74HC00 と異なります', ko: '2입력 NOR 4개, 14핀 DIP/SOIC. 게이트당 MOS 소자 4개(직렬 PMOS 2개 + 병렬 NMOS 2개). 핀 배열은 74HC00과 다릅니다' } },
  ],
  formulas: [
    { title: { zh: '或非逻辑与德摩根定律', en: 'NOR and De Morgan', ja: 'NOR の論理式とド・モルガンの定理', ko: 'NOR 논리식과 드모르간 법칙' }, tex: String.raw`L = (A+B)^{\prime} = A^{\prime}\cdot B^{\prime}`, note: { zh: '只有输入全为 0 时输出 1；等价于“输入带反相泡的与门”（负与门）。', en: 'The output is 1 only when every input is 0; equivalently, an AND gate with inverted inputs (negative-AND).', ja: 'すべての入力が 0 のときだけ出力 1。入力に反転バブルを付けた AND（負論理 AND）と等価です。', ko: '모든 입력이 0일 때만 출력이 1이며, 입력에 반전 버블을 붙인 AND(부논리 AND)와 등가입니다.' } },
    { title: { zh: '输入带泡的或非门变成与门（对偶）', en: 'NOR with inverted inputs becomes AND (duality)', ja: '入力を反転した NOR は AND になる（双対）', ko: '입력을 반전한 NOR는 AND가 된다(쌍대)' }, tex: String.raw`\overline{A^{\prime}+B^{\prime}} = A\cdot B \qquad (A+B)^{\prime} = A^{\prime}B^{\prime}`, note: { zh: '输入都加泡的 NOR 就是 AND；把 NAND 规则中的与/或、0/1 对换即得 NOR 的对偶规律。', en: 'Bubbling both inputs of a NOR gives an AND; swapping AND/OR and 0/1 in the NAND rules yields the dual NOR rules.', ja: 'NOR の両入力にバブルを付けると AND になります。NAND の規則で AND と OR、0 と 1 を入れ替えると NOR の双対規則が得られます。', ko: 'NOR의 두 입력에 버블을 붙이면 AND가 됩니다. NAND 규칙에서 AND와 OR, 0과 1을 맞바꾸면 NOR의 쌍대 규칙이 나옵니다.' } },
    { title: { zh: '只用 NOR 实现 NOT、OR、AND', en: 'NOT, OR and AND from NORs only', ja: 'NOR だけで NOT・OR・AND を作る', ko: 'NOR만으로 NOT, OR, AND 만들기' }, tex: String.raw`A^{\prime}=(A+A)^{\prime}\qquad A+B=((A+B)^{\prime})^{\prime}\qquad A\cdot B=(A^{\prime}+B^{\prime})^{\prime}`, note: { zh: '分别需要 1、2、3 个 2 输入 NOR；第三式中 A′、B′ 各由一个输入并接的 NOR 产生。', en: 'These use 1, 2 and 3 two-input NORs respectively; in the third expression A′ and B′ each come from a NOR with tied inputs.', ja: 'それぞれ 2 入力 NOR を 1 個、2 個、3 個使います。3 番目の式では A′、B′ をそれぞれ入力をつないだ NOR で作ります。', ko: '각각 2입력 NOR 1개, 2개, 3개가 듭니다. 세 번째 식에서 A′, B′는 각각 입력을 묶은 NOR로 만듭니다.' } },
    { title: { zh: '5 个 NOR 构成异或门', en: 'XOR from five NOR gates', ja: 'NOR 5 個で作る XOR', ko: 'NOR 5개로 만드는 XOR' }, tex: String.raw`N_1=(A+B)^{\prime}\;\; N_2=(A+N_1)^{\prime}\;\; N_3=(B+N_1)^{\prime}\;\; N_4=(N_2+N_3)^{\prime}\;\; A\oplus B=(N_4+N_4)^{\prime}`, note: { zh: 'N2 = A′B，N3 = AB′，N4 = 同或（XNOR），最后一个 NOR 接成反相器得到异或。共 5 个 NOR，而 NAND 实现只需 4 个。', en: 'N2 = A′B, N3 = AB′, N4 = XNOR, and the last NOR is wired as an inverter to give XOR. Five NORs in total, versus four NANDs.', ja: 'N2 = A′B、N3 = AB′、N4 = XNOR で、最後の NOR をインバータとして使い XOR を得ます。NOR は合計 5 個、NAND なら 4 個です。', ko: 'N2 = A′B, N3 = AB′, N4 = XNOR이고 마지막 NOR를 인버터로 써서 XOR을 얻습니다. NOR는 모두 5개, NAND라면 4개입니다.' } },
  ],
  applications: [
    { title: { zh: '全 0 检测与零标志', en: 'All-zero detection and zero flag', ja: '全 0 検出とゼロフラグ', ko: '모두-0 검출과 제로 플래그' }, text: { zh: '判断地址、数据或计数器是否为 0 时，把各位送入 NOR，全 0 时输出 1；CPU 的零标志和某些片选译码就用这种思路，检测全 1 时再在输出加反相器。', en: 'To test whether an address, data word or counter is zero, feed its bits into a NOR so the output is 1 only for all zeros; CPU zero flags and some chip-select decoders use this idea, adding an output inverter to detect all ones.', ja: 'アドレス、データ、カウンタが 0 かどうかを判定するには各ビットを NOR に入れ、全 0 のときだけ 1 を出します。CPU のゼロフラグや一部のチップセレクトデコードはこの考え方を使い、全 1 を検出するときは出力にインバータを足します。', ko: '주소, 데이터, 카운터가 0인지 판정하려면 각 비트를 NOR에 넣어 모두 0일 때만 1이 나오게 합니다. CPU의 제로 플래그와 일부 칩 선택 디코더가 이 방식을 쓰며, 모두 1을 검출할 때는 출력에 인버터를 더합니다.' } },
    { title: { zh: '交叉耦合 NOR 构成 SR 锁存器', en: 'Cross-coupled NOR SR latch', ja: '交差結合 NOR の SR ラッチ', ko: '교차 결합 NOR SR 래치' }, text: { zh: '两个 NOR 的输出分别接到对方输入，得到高有效的 S-R 锁存器，可保存 1 位状态，用于开关消抖、故障标志锁存和基本时序单元；注意 S=R=1 是禁用状态。', en: 'Wiring each NOR output to the other gate gives an active-high S-R latch that stores one bit, used for switch debouncing, fault-flag latching and basic sequential cells; S=R=1 is the forbidden state.', ja: '2 つの NOR の出力を互いの入力へつなぐとアクティブ HIGH の S-R ラッチになり、1 ビットを保存できます。スイッチのチャタリング除去、故障フラグの保持、基本順序素子に使われ、S=R=1 は禁止状態です。', ko: 'NOR 두 개의 출력을 서로의 입력에 연결하면 액티브 HIGH S-R 래치가 되어 1비트를 저장할 수 있습니다. 스위치 채터링 제거, 고장 플래그 보관, 기본 순차 소자에 쓰이며 S=R=1은 금지 상태입니다.' } },
    { title: { zh: '万能门与数值相等比较', en: 'Universal logic and equality comparison', ja: '万能ゲートと値の一致比較', ko: '만능 게이트와 값 일치 비교' }, text: { zh: '用 NOR 可搭出 NOT、OR、AND；5 个 NOR 实现 XOR，4 个 NOR 得到 XNOR，后者常用于数值相等比较和奇偶校验电路。', en: 'NORs can build NOT, OR and AND; five NORs make an XOR and four make an XNOR, the latter being common in equality comparators and parity circuits.', ja: 'NOR で NOT、OR、AND を作れます。5 個で XOR、4 個で XNOR になり、後者は値の一致比較やパリティ回路によく使われます。', ko: 'NOR로 NOT, OR, AND를 만들 수 있고, 다섯 개로 XOR, 네 개로 XNOR을 만듭니다. 후자는 값의 일치 비교와 패리티 회로에 흔히 쓰입니다.' } },
    { title: { zh: 'NOR Flash 与“常高”控制信号', en: 'NOR Flash and normally-high control logic', ja: 'NOR Flash と「常時 HIGH」の制御信号', ko: 'NOR Flash와 ‘평상시 HIGH’ 제어 신호' }, text: { zh: 'NOR Flash 的存储单元像并联的 NMOS，任一单元导通即拉低位线，读取快、支持芯片内执行；在 CMOS 逻辑中，平时为 1、条件满足时拉低的“常高”信号也适合用 NOR 产生。', en: 'NOR Flash cells act like parallel NMOS devices: any one conducting cell pulls the bit line low, giving fast reads and execute-in-place code storage. In CMOS logic, a normally-high signal that goes low only when a condition is met is likewise a natural job for a NOR gate.', ja: 'NOR Flash のセルは並列の NMOS のように働き、どれか 1 つが導通すればビット線が引き下げられるので読み出しが速く、コードの直接実行に適します。CMOS 論理でも、普段は 1 で条件成立時だけ LOW になる「常時 HIGH」信号は NOR で作るのに向いています。', ko: 'NOR Flash 셀은 병렬 NMOS처럼 동작해 하나만 도통해도 비트선이 끌어내려지므로 읽기가 빠르고 코드 직접 실행에 적합합니다. CMOS 논리에서도 평소에는 1이고 조건이 성립할 때만 LOW가 되는 ‘평상시 HIGH’ 신호는 NOR로 만드는 것이 자연스럽습니다.' } },
  ],
  pitfalls: [
    { title: { zh: '把 74HC02 当 74HC00 直接替换', en: 'Treating 74HC02 as a drop-in 74HC00', ja: '74HC02 を 74HC00 の代わりにそのまま挿す', ko: '74HC02를 74HC00 대용으로 그대로 꽂는다' }, text: { zh: '两者都是 14 脚四路 2 输入门，但 74HC02 的 1 脚是输出 1Y、2/3 脚才是输入，而 74HC00 的 1/2 脚是输入、3 脚是输出。插座相同不代表引脚相同，替换前必须对照数据手册，否则可能把输出接到前级输出造成短路。', en: 'Both are 14-pin quad 2-input gates, but on the 74HC02 pin 1 is output 1Y and pins 2/3 are the inputs, whereas on the 74HC00 pins 1/2 are inputs and pin 3 is the output. The same socket does not mean the same pinout; check the datasheet before substituting, or you may connect an output to another output and short it.', ja: 'どちらも 14 ピンの 4 回路 2 入力ゲートですが、74HC02 は 1 番ピンが出力 1Y で 2・3 番ピンが入力、74HC00 は 1・2 番ピンが入力で 3 番ピンが出力です。同じソケットでもピン配置は同じではありません。データシートを確認せずに差し替えると、出力同士をつないで短絡するおそれがあります。', ko: '둘 다 14핀 4회로 2입력 게이트이지만 74HC02는 1번 핀이 출력 1Y이고 2/3번 핀이 입력이며, 74HC00은 1/2번 핀이 입력이고 3번 핀이 출력입니다. 소켓이 같다고 핀 배열이 같은 것은 아니므로 데이터시트를 확인하지 않고 바꿔 끼우면 출력끼리 이어져 단락될 수 있습니다.' } },
    { title: { zh: '忘记输出反相泡，把 NOR 当 OR', en: 'Forgetting the output bubble and reading NOR as OR', ja: '出力の反転バブルを忘れて NOR を OR と読む', ko: '출력 반전 버블을 잊고 NOR를 OR로 읽는다' }, text: { zh: 'NOR 只有在输入全 0 时才输出 1，任一输入为 1 输出就为 0。分析波形或写表达式时先确认输出端的反相泡，再用德摩根 $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$，不要与 OR 的 $A+B$ 混淆。', en: 'A NOR outputs 1 only when all inputs are 0; any 1 at an input makes the output 0. When reading waveforms or writing expressions, check the output bubble first, then apply De Morgan $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$ instead of confusing it with OR, $A+B$.', ja: 'NOR はすべての入力が 0 のときだけ 1 を出力し、どれかが 1 なら出力は 0 です。波形を読むときや式を書くときは、まず出力のバブルを確認し、OR の $A+B$ と混同せずにド・モルガン $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$ を使います。', ko: 'NOR는 모든 입력이 0일 때만 1을 출력하고 어느 하나라도 1이면 출력은 0입니다. 파형을 읽거나 식을 쓸 때는 먼저 출력 버블을 확인하고, OR의 $A+B$와 혼동하지 말고 드모르간 $(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$을 적용하세요.' } },
    { title: { zh: '用 4 个 NOR 就以为做出了 XOR', en: 'Assuming four NORs make an XOR', ja: 'NOR 4 個で XOR ができたと錯覚する', ko: 'NOR 네 개로 XOR이 된다고 착각한다' }, text: { zh: '按常见接法，$N_1=(A+B)^{\\prime}$、$N_2=(A+N_1)^{\\prime}$、$N_3=(B+N_1)^{\\prime}$、$N_4=(N_2+N_3)^{\\prime}$ 得到的其实是同或 $A\\odot B$，还要第 5 个 NOR 接成反相器才得到异或。', en: 'With the usual wiring, $N_1=(A+B)^{\\prime}$, $N_2=(A+N_1)^{\\prime}$, $N_3=(B+N_1)^{\\prime}$ and $N_4=(N_2+N_3)^{\\prime}$ actually produce XNOR, $A\\odot B$; a fifth NOR wired as an inverter is needed for XOR.', ja: '一般的な結線では、$N_1=(A+B)^{\\prime}$、$N_2=(A+N_1)^{\\prime}$、$N_3=(B+N_1)^{\\prime}$、$N_4=(N_2+N_3)^{\\prime}$ で得られるのは XNOR の $A\\odot B$ です。XOR にするには 5 個目の NOR をインバータとして使う必要があります。', ko: '흔한 결선으로 $N_1=(A+B)^{\\prime}$, $N_2=(A+N_1)^{\\prime}$, $N_3=(B+N_1)^{\\prime}$, $N_4=(N_2+N_3)^{\\prime}$를 만들면 실제로는 XNOR인 $A\\odot B$가 나옵니다. XOR을 얻으려면 다섯 번째 NOR를 인버터로 써야 합니다.' } },
    { title: { zh: '忽视串联 PMOS 的速度代价和悬空输入', en: 'Ignoring series-PMOS speed and floating inputs', ja: '直列 PMOS の速度コストと未使用入力の浮きを無視する', ko: '직렬 PMOS 속도 대가와 뜬 입력을 무시한다' }, text: { zh: '相同尺寸下 NOR 的上拉比 NAND 慢，高速或大扇入时不要盲目用多输入 NOR；另外 CMOS 未用输入必须接 VDD 或 GND，不能悬空，缓慢边沿还会引起直通电流和输出抖动。', en: 'With equal device sizes a NOR pulls up more slowly than a NAND, so avoid high-fan-in NORs on speed-critical paths. Also tie every unused CMOS input to VDD or GND, never leave it floating, and keep slow edges away from plain CMOS inputs since they cause shoot-through current and output chatter.', ja: '同じ素子寸法では NOR のプルアップは NAND より遅いので、高速・大ファンインの経路で多入力 NOR を安易に使わないようにします。また CMOS の未使用入力は VDD か GND に接続して浮かせず、緩やかな立ち上がりは貫通電流と出力のばたつきを招くため避けます。', ko: '같은 소자 크기에서 NOR의 풀업은 NAND보다 느리므로 고속·고팬인 경로에 다입력 NOR를 함부로 쓰지 마세요. 또한 CMOS의 안 쓰는 입력은 VDD나 GND에 연결해야 하며 띄워 두면 안 되고, 느린 에지는 관통 전류와 출력 떨림을 일으키므로 피해야 합니다.' } },
  ],
  examTips: {
    zh: [
      '二输入 NOR：$L=(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$，只有全 0 时输出 1；n 输入时只有全 0 才输出 1。',
      'CMOS NOR：2 只 PMOS 串联上拉 + 2 只 NMOS 并联下拉，共 4 只；与 NAND 的并联上拉/串联下拉互为对偶；串联 PMOS 使上拉更慢，多输入 NOR 尤其明显。',
      'NOR 万能：NOT 用 1 个（输入并接），OR 用 2 个，AND 用 3 个，XOR 用 5 个（4 个 NOR 得到的是 XNOR）；任何逻辑函数均可用 NOR 实现。',
      '74HC02 引脚：1Y、1A、1B、2Y、2A、2B、GND、3A、3B、3Y、4A、4B、4Y、VCC（1 脚是输出）；与 74HC00 不同，不能直接互换。',
    ],
    en: [
      '2-input NOR: $L=(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$, so the output is 1 only when every input is 0; for n inputs it is 1 only for all zeros.',
      'CMOS NOR: 2 series PMOS pull-up devices plus 2 parallel NMOS pull-down devices — 4 transistors. It is the dual of NAND (parallel pull-up, series pull-down), and the series PMOS makes pull-up slower, especially at high fan-in.',
      'Universal: NOT uses 1 NOR (inputs tied), OR uses 2, AND uses 3, XOR uses 5 (four NORs give XNOR); any logic function can be built from NORs alone.',
      '74HC02 pinout: 1Y, 1A, 1B, 2Y, 2A, 2B, GND, 3A, 3B, 3Y, 4A, 4B, 4Y, VCC — pin 1 is an output, so it is not a direct substitute for the 74HC00.',
    ],
    ja: [
      '2 入力 NOR：$L=(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$。すべての入力が 0 のときだけ出力 1 で、n 入力でも全 0 のときだけ 1 になります。',
      'CMOS NOR：直列 PMOS 2 個のプルアップ＋並列 NMOS 2 個のプルダウン、合計 4 素子。NAND の並列プルアップ・直列プルダウンと双対です。直列 PMOS のためプルアップが遅く、多入力で特に顕著です。',
      'NOR は万能：NOT は 1 個（入力をつなぐ）、OR は 2 個、AND は 3 個、XOR は 5 個（NOR 4 個では XNOR）。任意の論理関数を NOR だけで実現できます。',
      '74HC02 のピン：1Y、1A、1B、2Y、2A、2B、GND、3A、3B、3Y、4A、4B、4Y、VCC。1 番ピンが出力で、74HC00 とは異なるため直接差し替えはできません。',
    ],
    ko: [
      '2입력 NOR: $L=(A+B)^{\\prime}=A^{\\prime}B^{\\prime}$이며 모든 입력이 0일 때만 출력이 1입니다. n입력이어도 모두 0일 때만 1입니다.',
      'CMOS NOR: 직렬 PMOS 2개 풀업 + 병렬 NMOS 2개 풀다운으로 모두 4개 소자입니다. NAND의 병렬 풀업·직렬 풀다운과 쌍대이며, 직렬 PMOS 때문에 풀업이 느리고 다입력에서 특히 두드러집니다.',
      'NOR는 만능: NOT은 1개(입력 묶음), OR는 2개, AND는 3개, XOR은 5개(네 개면 XNOR)가 듭니다. 어떤 논리 함수도 NOR만으로 구현할 수 있습니다.',
      '74HC02 핀: 1Y, 1A, 1B, 2Y, 2A, 2B, GND, 3A, 3B, 3Y, 4A, 4B, 4Y, VCC. 1번 핀이 출력이어서 74HC00과 다르며 바로 바꿔 끼울 수 없습니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '74HC02 由 5 V 供电，其中一个或非门 A = 0、B = 0。输出端大约是？', en: 'A 74HC02 runs from 5 V and one NOR gate has A = 0 and B = 0. Its output is approximately:', ja: '74HC02 を 5 V で動かし、ある NOR ゲートの A = 0、B = 0 のとき、出力はおよそいくら？', ko: '74HC02를 5 V로 동작시키고 어떤 NOR 게이트의 A = 0, B = 0일 때 출력은 약 얼마일까요?' },
      options: {
        zh: ['0 V（低电平）', '约 5 V（高电平）', '高阻态 Z', '约 2.5 V'],
        en: ['0 V (LOW)', 'about 5 V (HIGH)', 'High-impedance Z', 'about 2.5 V'],
        ja: ['0 V（LOW）', '約 5 V（HIGH）', 'ハイインピーダンス Z', '約 2.5 V'],
        ko: ['0 V(LOW)', '약 5 V(HIGH)', '고임피던스 Z', '약 2.5 V'],
      },
      answer: 1,
      explain: {
        zh: 'A = B = 0 时，两只串联 PMOS 都导通、两只并联 NMOS 都截止，输出被上拉到 VDD ≈ 5 V。任一输入为 1 时输出才是 0 V；高阻态属于三态门；2.5 V 只是翻转区附近，不是稳定输出。',
        en: 'With A = B = 0, both series PMOS devices conduct and both parallel NMOS devices are off, so the output is pulled up to VDD ≈ 5 V. The output is 0 V only when some input is 1; high impedance belongs to tri-state gates; 2.5 V is only near the switching region, not a steady output level.',
        ja: 'A = B = 0 では直列の PMOS 2 個がともに導通し、並列の NMOS 2 個がともに遮断するので、出力は VDD ≈ 5 V に引き上げられます。0 V になるのはどちらかの入力が 1 のときです。ハイインピーダンスはスリーステートゲートの概念で、2.5 V は切り替わり領域付近の値であり安定した出力ではありません。',
        ko: 'A = B = 0이면 직렬 PMOS 두 개가 모두 도통하고 병렬 NMOS 두 개가 모두 차단되어 출력이 VDD ≈ 5 V로 올라갑니다. 출력이 0 V가 되는 것은 어느 한 입력이 1일 때입니다. 고임피던스는 3상태 게이트의 개념이고, 2.5 V는 전환 영역 근처의 값일 뿐 안정된 출력이 아닙니다.',
      },
    },
    {
      question: { zh: '关于二输入 CMOS 或非门的结构和特性，下列说法正确的是？', en: 'Which statement about the structure and behavior of a 2-input CMOS NOR gate is correct?', ja: '2 入力 CMOS NOR ゲートの構造と特性について正しいものはどれ？', ko: '2입력 CMOS NOR 게이트의 구조와 특성에 대한 설명으로 옳은 것은?' },
      options: {
        zh: ['上拉是两只并联 PMOS、下拉是两只串联 NMOS，所以比 NAND 快', '稳态时上、下拉网络同时导通，静态功耗很大', '输入全为 1 时输出为 1', '上拉是两只串联 PMOS、下拉是两只并联 NMOS；相同尺寸下上拉比 NAND 慢'],
        en: ['Pull-up is two parallel PMOS and pull-down is two series NMOS, so it is faster than NAND', 'Pull-up and pull-down conduct together in steady state, so static power is large', 'The output is 1 when all inputs are 1', 'Pull-up is two series PMOS and pull-down is two parallel NMOS; with equal device sizes it pulls up more slowly than NAND'],
        ja: ['プルアップは並列 PMOS 2 個、プルダウンは直列 NMOS 2 個なので NAND より速い', '定常状態でプルアップとプルダウンが同時に導通するので静的電力が大きい', '入力がすべて 1 のとき出力が 1 になる', 'プルアップは直列 PMOS 2 個、プルダウンは並列 NMOS 2 個で、同じ寸法なら NAND よりプルアップが遅い'],
        ko: ['풀업은 병렬 PMOS 2개, 풀다운은 직렬 NMOS 2개라 NAND보다 빠르다', '정상 상태에서 풀업과 풀다운이 동시에 도통해 정적 전력이 크다', '입력이 모두 1일 때 출력이 1이다', '풀업은 직렬 PMOS 2개, 풀다운은 병렬 NMOS 2개이며 같은 크기라면 NAND보다 풀업이 느리다'],
      },
      answer: 3,
      explain: {
        zh: 'CMOS NOR 与 NAND 对偶：PMOS 串联上拉、NMOS 并联下拉。空穴迁移率低加上串联电阻，使相同尺寸下 NOR 的上拉慢于 NAND；稳态时两网络不会同时导通，静态功耗近零；NOR 只在输入全 0 时输出 1。',
        en: 'A CMOS NOR is the dual of NAND: series PMOS pull-up and parallel NMOS pull-down. Lower hole mobility plus the series resistance makes an equal-sized NOR pull up more slowly than a NAND; the two networks never conduct together in steady state, so static power is nearly zero; and a NOR outputs 1 only when all inputs are 0.',
        ja: 'CMOS NOR は NAND の双対で、直列 PMOS のプルアップと並列 NMOS のプルダウンです。正孔移動度の低さに直列抵抗が加わるため、同じ寸法では NOR のプルアップが NAND より遅くなります。定常状態で両方の網が同時に導通することはなく静的電力はほぼゼロで、NOR は全入力が 0 のときだけ 1 を出力します。',
        ko: 'CMOS NOR는 NAND의 쌍대로 직렬 PMOS 풀업과 병렬 NMOS 풀다운입니다. 정공 이동도가 낮은 데다 직렬 저항이 더해져 같은 크기에서는 NOR의 풀업이 NAND보다 느립니다. 정상 상태에서 두 망이 동시에 도통하지 않아 정적 전력은 거의 0이고, NOR는 모든 입력이 0일 때만 1을 출력합니다.',
      },
    },
    {
      question: { zh: '只用 2 输入或非门实现二输入异或 $A\\oplus B$，最少需要几个？', en: 'What is the minimum number of 2-input NOR gates needed to build a 2-input XOR $A\\oplus B$?', ja: '2 入力 NOR だけで 2 入力 XOR $A\\oplus B$ を作るには、最低何個必要？', ko: '2입력 NOR만으로 2입력 XOR $A\\oplus B$를 만들려면 최소 몇 개가 필요할까요?' },
      options: {
        zh: ['5 个', '3 个', '4 个', '2 个'],
        en: ['5', '3', '4', '2'],
        ja: ['5 個', '3 個', '4 個', '2 個'],
        ko: ['5개', '3개', '4개', '2개'],
      },
      answer: 0,
      explain: {
        zh: '5 个 NOR：$N_1=(A+B)^{\\prime}$，$N_2=(A+N_1)^{\\prime}=A^{\\prime}B$，$N_3=(B+N_1)^{\\prime}=AB^{\\prime}$，$N_4=(N_2+N_3)^{\\prime}=A\\odot B$，再反相得 $A\\oplus B$。4 个 NOR 只到同或；2 个或 3 个无法实现异或；只用 NAND 才是 4 个。',
        en: 'Five NORs are needed: $N_1=(A+B)^{\\prime}$, $N_2=(A+N_1)^{\\prime}=A^{\\prime}B$, $N_3=(B+N_1)^{\\prime}=AB^{\\prime}$, $N_4=(N_2+N_3)^{\\prime}=A\\odot B$, then one inversion gives $A\\oplus B$. Four NORs only reach XNOR; two or three cannot realize XOR; only the NAND-only version needs four.',
        ja: 'NOR は 5 個必要です。$N_1=(A+B)^{\\prime}$、$N_2=(A+N_1)^{\\prime}=A^{\\prime}B$、$N_3=(B+N_1)^{\\prime}=AB^{\\prime}$、$N_4=(N_2+N_3)^{\\prime}=A\\odot B$ とし、もう一段反転して $A\\oplus B$ を得ます。NOR 4 個では XNOR まで、2 個や 3 個では XOR を実現できません。NAND だけで作る場合が 4 個です。',
        ko: 'NOR는 다섯 개가 필요합니다. $N_1=(A+B)^{\\prime}$, $N_2=(A+N_1)^{\\prime}=A^{\\prime}B$, $N_3=(B+N_1)^{\\prime}=AB^{\\prime}$, $N_4=(N_2+N_3)^{\\prime}=A\\odot B$로 만든 뒤 한 번 더 반전하면 $A\\oplus B$입니다. NOR 네 개로는 XNOR까지이고 두 개나 세 개로는 XOR을 만들 수 없습니다. NAND만 쓸 때가 네 개입니다.',
      },
    },
  ],
  related: ['or-gate', 'and-gate', 'nand-gate', 'not-gate', 'sr-latch'],
  lab: { engine: 'logic-gate', config: { gate: 'nor' } },
  model3d: { kind: 'dip', label: '74HC02', pins: 14, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第3章 逻辑门电路（3.2 基本CMOS逻辑门电路）',
    '数字电子技术 · 第3章 逻辑门电路（3.3 CMOS 逻辑门电路的不同输出结构及参数）',
    '数字电子技术 · 第3章 3.8 逻辑门电路使用中的几个实际问题',
    '核心讲义 · 数电 二、逻辑门电路：CMOS、TTL 与接口',
  ],
};

export default norGate;
