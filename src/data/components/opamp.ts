import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'opamp',
  course: 'analog',
  category: 'amplifier',
  chapter: 'analog-2',
  order: 12,
  level: 'core',
  name: {
    zh: '运算放大器',
    en: 'Operational Amplifier (Op-Amp)',
    ja: '演算増幅器（オペアンプ）',
    ko: '연산증폭기(Op-Amp)',
  },
  alias: {
    zh: '运放 / Op-Amp / 集成运算放大器',
    en: 'Op-Amp / OpAmp / Integrated operational amplifier',
    ja: 'オペアンプ / Op-Amp / 演算増幅器',
    ko: '오피앰프 / Op-Amp / 연산증폭기',
  },
  symbol: 'opamp',
  tagline: {
    zh: '一个专门放大“差值”的超级放大器：加上负反馈，它就变成由外部电阻精确决定的模拟运算机器。',
    en: 'A gigantic amplifier of difference: add negative feedback and it becomes a precision analog math machine whose behavior is set by external parts.',
    ja: '「差」を増幅する高性能アンプ。負帰還をかけると、外付け抵抗で特性が正確に決まるアナログ演算装置になります。',
    ko: '‘차이’를 증폭하는 고성능 증폭기. 부귀환을 걸면 외부 저항으로 특성이 정확히 결정되는 아날로그 연산 장치가 됩니다.',
  },
  analogy: {
    zh: '把运放想成一个“极度敏感、力气又特别大”的自动平衡器：它时刻盯着同相端与反相端的电位差，只要差一点点，输出就拼命往一个方向摆。给它接上负反馈（把输出引回反相端），就像让它在钢丝上端稳一盘水——输出会自动调整到两输入几乎相等，误差只剩零点几毫伏。于是你不必再关心它内部有多复杂，只需用外部电阻和电容“规定”它做什么：放大、求和还是积分，全由反馈网络决定。',
    en: 'Imagine an op-amp as an absurdly sensitive strongman balancing a tray: it stares at the voltage difference between its two inputs and, at the tiniest mismatch, slams its output hard in the opposite direction. Add negative feedback by tying the output back to the inverting input, and it is like balancing a tray on a tightrope: the output settles wherever the two inputs are almost equal, leaving only a fraction of a millivolt of error. You stop caring how complex the inside is; external resistors and capacitors now “program” the behavior — gain, summing, integration — entirely through the feedback network.',
    ja: 'オペアンプは「非常に敏感で力の強い自動バランサー」だと考えてください。2 つの入力端子の電位差を常に監視し、わずかな差でも出力を大きく振ろうとします。出力を反転入力へ戻す負帰還をかけると、綱渡りの上でお盆の水をこぼさず運ぶように、出力は 2 つの入力がほぼ等しくなる点へ自動的に落ち着きます。残る誤差は 1 mV の何分の一かです。こうなれば内部の複雑さは気にならず、外付けの抵抗やコンデンサで増幅・加算・積分といった役割を決められます。',
    ko: '연산증폭기를 ‘극도로 민감하고 힘이 센 자동 균형 장치’라고 생각해 보세요. 두 입력 단자의 전위차를 항상 지켜보다가 아주 작은 차이에도 출력을 한쪽으로 세게 밀어 붙입니다. 출력을 반전 입력으로 되돌리는 부귀환을 걸면 외줄 위에서 물그릇을 받치는 것처럼, 출력은 두 입력이 거의 같아지는 지점에서 저절로 균형을 잡고 오차는 1 mV의 몇 분의 일로 줄어듭니다. 이제 내부가 얼마나 복잡한지는 중요하지 않으며, 외부 저항과 커패시터가 증폭·가산·적분 같은 역할을 결정합니다.',
  },
  overview: {
    zh: '运算放大器（运放）是高增益的直接耦合差分放大器，有两个输入端（同相端 $v_P$、反相端 $v_N$）和一个输出端 $v_O$，通常由正负双电源供电。内部由差分输入级、电流源偏置、高增益中间级和低输出电阻的输出级组成，开环增益可达 $10^5$ 以上，因此开环时只要两输入相差几十微伏，输出就会撞到电源轨。真正让它有用的是负反馈：输出经反馈网络回到反相端后，只要输出在线性区（$|v_O|<V_{OM}$），两输入端电位就几乎相等（虚短）、输入电流几乎为零（虚断），闭环增益由外部电阻比精确决定，例如反相 $-R_f/R_1$、同相 $1+R_f/R_1$。它广泛用于传感器信号调理、有源滤波、加减/积分/微分运算、电压跟随缓冲、仪表放大和音频处理，也是电压比较器与 555 定时器的直系亲戚。最关键的提醒是必须先判断工作区：没有负反馈或输出已饱和到 $\\pm V_{OM}$ 时虚短立即失效，此时应按比较器或饱和模型分析。',
    en: 'An operational amplifier is a high-gain, direct-coupled differential amplifier with two inputs (non-inverting $v_P$ and inverting $v_N$), one output $v_O$, and usually split positive and negative supplies. Inside are a differential input stage, current-source biasing, a high-gain intermediate stage, and a low-output-resistance output stage; open-loop gain can exceed $10^5$, so without feedback a difference of a few tens of microvolts drives the output into the rails. What makes it useful is negative feedback: with the output returned to the inverting input and the output still in its linear range ($|v_O|<V_{OM}$), the two inputs sit at almost the same voltage (virtual short) and draw almost no current (virtual open), so closed-loop gain is fixed by external resistor ratios — $-R_f/R_1$ for the inverting configuration, $1+R_f/R_1$ for the non-inverting one. Op-amps are everywhere: sensor conditioning, active filters, summing/integrating/differentiating circuits, buffers, instrumentation amplifiers, and audio. The essential caveat is the operating region: without negative feedback, or once the output saturates at $\\pm V_{OM}$, the virtual short disappears and the circuit must be analyzed as a comparator instead.',
    ja: '演算増幅器（オペアンプ）は高利得の直結差動増幅器で、2 つの入力端子（非反転入力 $v_P$、反転入力 $v_N$）と 1 つの出力端子 $v_O$ を持ち、通常は正負の 2 電源で動作します。内部は差動入力段、電流源によるバイアス、高利得の中間増幅段、低出力抵抗の出力段から成り、開環利得は $10^5$ を超えることもあります。そのため帰還なしでは、入力の差が数十 µV あるだけで出力は電源レールまで振り切れます。これを有用にするのが負帰還です。出力を反転入力へ戻し、出力が線形領域（$|v_O|<V_{OM}$）にある限り、2 つの入力はほぼ同じ電位（仮想短絡）になり、入力電流はほぼゼロ（仮想開放）です。閉ループ利得は外付け抵抗の比で決まり、反転形では $-R_f/R_1$、非反転形では $1+R_f/R_1$ です。センサ信号の調整、アクティブフィルタ、加減算・積分・微分、バッファ、計装アンプ、音声処理など応用は広大です。重要な注意点は動作領域の判別で、負帰還がない場合や出力が $\\pm V_{OM}$ で飽和した場合は仮想短絡が成り立たなくなり、比較器として扱う必要があります。',
    ko: '연산증폭기는 고이득 직결 차동 증폭기로, 두 입력(비반전 입력 $v_P$, 반전 입력 $v_N$)과 하나의 출력 $v_O$를 가지며 보통 양·음의 이중 전원으로 동작합니다. 내부는 차동 입력단, 전류원 바이어스, 고이득 중간 증폭단, 낮은 출력 저항의 출력단으로 이루어지고 개루프 이득은 $10^5$를 넘기도 합니다. 그래서 부귀환이 없으면 두 입력의 차이가 수십 µV만 되어도 출력이 전원 레일까지 치솟습니다. 이를 쓸모 있게 만드는 것이 부귀환입니다. 출력을 반전 입력으로 되돌리고 출력이 선형 영역($|v_O|<V_{OM}$)에 있는 한, 두 입력은 거의 같은 전위(가상 단락)가 되고 입력 전류는 거의 0(가상 개방)입니다. 폐루프 이득은 외부 저항 비로 정해지며, 반전 구성은 $-R_f/R_1$, 비반전 구성은 $1+R_f/R_1$입니다. 센서 신호 조정, 능동 필터, 가감산·적분·미분, 버퍼, 계측 증폭기, 오디오 처리 등 응용이 매우 넓습니다. 핵심 주의점은 동작 영역 판별입니다. 부귀환이 없거나 출력이 $\\pm V_{OM}$에서 포화되면 가상 단락이 깨지므로 비교기로 해석해야 합니다.',
  },
  principle: [
    {
      title: {
        zh: '① 内部结构：四块积木，放大“差值”',
        en: '① Inside the chip: four blocks that amplify a difference',
        ja: '① 内部構造：4 つのブロックで「差」を増幅する',
        ko: '① 내부 구조: ‘차이’를 증폭하는 네 개의 블록',
      },
      text: {
        zh: '运放内部可以看成四级流水线：① 差分输入级（一对对称的 BJT 或 JFET 加尾电流源）只放大 $v_P-v_N$，并抵消两输入端共同的共模信号与温度漂移；② 电流源与电流镜为各级设定稳定的静态电流；③ 中间高增益级（共射/共源加有源负载）提供绝大部分开环电压增益 $A_{od}$，可达 $10^5$（100 dB）以上；④ 输出级（互补甲乙类跟随器）给出低输出电阻和带负载电流的能力。输入级的对称是关键：温度引起的漂移同时出现在两条支路，在差分输出中相互抵消，这正是运放能放大直流的原因。实际运放还带频率补偿电容（如 741 的 30 pF 密勒电容）以保证接成负反馈后不自激；专用比较器则常去掉它来换取速度。',
        en: 'Inside, an op-amp is a four-stage pipeline: (1) a differential input stage (a matched BJT or JFET pair with a tail current source) amplifies only $v_P-v_N$ and cancels common-mode signals and thermal drift; (2) current sources and mirrors bias every stage at a stable quiescent current; (3) a high-gain intermediate stage (common-emitter or common-source with an active load) supplies most of the open-loop gain $A_{od}$, which can exceed $10^5$ (100 dB); and (4) an output stage (a complementary class-AB follower) provides low output resistance and real load-current capability. Symmetry in the input stage is the key: temperature drift appears in both branches and cancels in the differential output, which is why op-amps can amplify DC. Real parts also include a compensation capacitor (such as the 30 pF Miller capacitor in a 741) so negative feedback stays stable; dedicated comparators often omit it to switch faster.',
        ja: 'オペアンプの内部は 4 段の流れ作業と考えると分かりやすいです。(1) 差動入力段（整合した BJT または JFET のペアとテール電流源）は $v_P-v_N$ だけを増幅し、同相成分や温度ドリフトを打ち消します。(2) 電流源とカレントミラーが各段に安定した静的電流を与えます。(3) 中間の高利得増幅段（能動負荷付きの共射・共源回路）が開環利得 $A_{od}$ の大部分を担い、$10^5$（100 dB）を超えることもあります。(4) 出力段（相補 AB 級のフォロワ）が低い出力抵抗と負荷電流を流す能力を提供します。入力段の対称性が鍵で、温度によるドリフトは両方の枝に同じように現れて差動出力では打ち消されるため、オペアンプは直流も増幅できます。実物には負帰還を安定させるための位相補償コンデンサ（741 の 30 pF ミラーコンデンサなど）が入っており、専用コンパレータでは速度を優先して省略されることが多いです。',
        ko: '연산증폭기 내부는 4단 파이프라인으로 볼 수 있습니다. (1) 차동 입력단(정합된 BJT 또는 JFET 쌍과 꼬리 전류원)은 $v_P-v_N$만 증폭하고 동상 성분과 온도 드리프트를 상쇄합니다. (2) 전류원과 전류 거울이 각 단에 안정적인 정지 전류를 공급합니다. (3) 중간 고이득 증폭단(능동 부하를 단 공통 이미터·공통 소스 회로)이 개루프 이득 $A_{od}$의 대부분을 담당하며 $10^5$(100 dB)를 넘기도 합니다. (4) 출력단(상보 AB급 팔로워)은 낮은 출력 저항과 부하 전류를 흘릴 능력을 제공합니다. 입력단의 대칭성이 핵심입니다. 온도로 생긴 드리프트가 두 가지에 똑같이 나타나 차동 출력에서 상쇄되므로 연산증폭기는 직류도 증폭할 수 있습니다. 실제 소자에는 부귀환을 안정하게 유지하는 위상 보상 커패시터(741의 30 pF 밀러 커패시터 등)가 들어가며, 전용 비교기에서는 속도를 위해 이를 생략하는 경우가 많습니다.',
      },
    },
    {
      title: {
        zh: '② 理想运放与两条黄金法则：虚短、虚断',
        en: '② Ideal op-amp and two golden rules: virtual short and virtual open',
        ja: '② 理想オペアンプと 2 つの黄金律：仮想短絡・仮想開放',
        ko: '② 이상 연산증폭기와 두 가지 황금률: 가상 단락·가상 개방',
      },
      text: {
        zh: '把运放理想化：开环差模增益 $A_{od}\\to\\infty$、差模输入电阻 $R_{id}\\to\\infty$、输出电阻 $R_o\\to0$、共模抑制比 $K_{CMR}\\to\\infty$、带宽 $\\to\\infty$。当电路接成负反馈且输出没有饱和时，$v_O=A_{od}(v_P-v_N)$ 是有限值，而 $A_{od}\\to\\infty$，所以必然有 $v_P-v_N\\to0$，即 $v_P\\approx v_N$，称为“虚短”；同时 $R_{id}\\to\\infty$ 使流入两输入端的电流为零，$i_P\\approx i_N\\approx0$，称为“虚断”。两条法则都是“负反馈＋线性区”的推论，不是运放单独的属性：输入脚并没有被真正短接（两者仍是独立节点，只是电位几乎相等），也不能让输入脚之间流过电流。若输出已饱和到 $\\pm V_{OM}$，或电路是开环/正反馈，则 $v_P\\ne v_N$，虚短立即失效，必须按比较器处理。',
        en: 'Idealize the op-amp: open-loop differential gain $A_{od}\\to\\infty$, input resistance $R_{id}\\to\\infty$, output resistance $R_o\\to0$, common-mode rejection $K_{CMR}\\to\\infty$, and bandwidth $\\to\\infty$. When the circuit has negative feedback and the output is not saturated, $v_O=A_{od}(v_P-v_N)$ must stay finite while $A_{od}\\to\\infty$, which forces $v_P-v_N\\to0$, i.e. $v_P\\approx v_N$ — the “virtual short.” Meanwhile $R_{id}\\to\\infty$ means no current enters either input, $i_P\\approx i_N\\approx0$ — the “virtual open.” Both rules are consequences of negative feedback plus linear operation, not standalone properties of the device: the input pins are not physically shorted (they remain separate nodes that happen to sit at nearly the same voltage), and no current may be pushed from one input pin into the other. Once the output saturates at $\\pm V_{OM}$, or if the circuit is open-loop or uses positive feedback, $v_P\\ne v_N$, the virtual short is gone, and you must analyze the circuit as a comparator.',
        ja: 'オペアンプを理想化すると、開環差動利得 $A_{od}\\to\\infty$、差動入力抵抗 $R_{id}\\to\\infty$、出力抵抗 $R_o\\to0$、同相除去比 $K_{CMR}\\to\\infty$、帯域幅 $\\to\\infty$ となります。負帰還がかかり出力が飽和していないとき、$v_O=A_{od}(v_P-v_N)$ は有限値で、$A_{od}\\to\\infty$ なので $v_P-v_N\\to0$、すなわち $v_P\\approx v_N$ が成り立ちます。これが「仮想短絡」です。また $R_{id}\\to\\infty$ より入力端子に流れ込む電流はゼロ、$i_P\\approx i_N\\approx0$ となり、これが「仮想開放」です。どちらも「負帰還＋線形領域」から導かれる結論で、素子単独の性質ではありません。入力ピンは物理的に短絡されているわけではなく（別々のノードでありながら電位がほぼ等しいだけ）、入力ピン間を電流が流れるわけでもありません。出力が $\\pm V_{OM}$ で飽和した場合や、開ループ・正帰還の場合は $v_P\\ne v_N$ となり仮想短絡は直ちに崩れ、コンパレータとして扱う必要があります。',
        ko: '연산증폭기를 이상화하면 개루프 차동 이득 $A_{od}\\to\\infty$, 차동 입력 저항 $R_{id}\\to\\infty$, 출력 저항 $R_o\\to0$, 동상 제거비 $K_{CMR}\\to\\infty$, 대역폭 $\\to\\infty$입니다. 부귀환이 걸려 있고 출력이 포화되지 않았을 때 $v_O=A_{od}(v_P-v_N)$은 유한한 값인데 $A_{od}\\to\\infty$이므로 $v_P-v_N\\to0$, 즉 $v_P\\approx v_N$이 성립합니다. 이것이 ‘가상 단락’입니다. 또한 $R_{id}\\to\\infty$이므로 두 입력으로 들어가는 전류는 0, $i_P\\approx i_N\\approx0$이며 이것이 ‘가상 개방’입니다. 두 규칙 모두 ‘부귀환 + 선형 영역’의 결론이지 소자 자체의 성질이 아닙니다. 입력 핀은 실제로 단락된 것이 아니고(서로 다른 노드이면서 전위만 거의 같음), 입력 핀 사이로 전류가 흐를 수도 없습니다. 출력이 $\\pm V_{OM}$에서 포화되거나 회로가 개루프·정귀환이면 $v_P\\ne v_N$이 되어 가상 단락이 즉시 깨지므로 비교기로 해석해야 합니다.',
      },
    },
    {
      title: {
        zh: '③ 反相、同相与跟随器：电阻比决定增益',
        en: '③ Inverting, non-inverting, and follower: resistor ratio sets the gain',
        ja: '③ 反転・非反転・フォロワ：抵抗比で利得が決まる',
        ko: '③ 반전·비반전·팔로워: 저항 비가 이득을 결정한다',
      },
      text: {
        zh: '反相比例电路把同相端接地，输入经 $R_1$ 接反相端，$R_f$ 从输出接回反相端。虚短使 $v_N\\approx v_P=0$（虚地），虚断使流入运放的电流为零，因此 $R_1$ 上的电流 $(v_i-0)/R_1$ 全部流过 $R_f$，得 $v_o=-(R_f/R_1)v_i$，输入电阻 $R_i=R_1$、输出电阻近似为 0。同相比例电路把 $v_i$ 直接加在同相端，输出经 $R_f$、$R_1$ 分压回到反相端：由 $v_N=v_P=v_i$ 及 $v_N=v_oR_1/(R_1+R_f)$ 得 $v_o=(1+R_f/R_1)v_i$，输入电阻极高、输出电阻极低；令 $R_f=0$、去掉 $R_1$（输出直连反相端）即成为电压跟随器 $v_o=v_i$。数值例：$R_1=10$ kΩ、$R_f=47$ kΩ 时，反相增益 $-4.7$，输入 $1.5$ V 输出 $-7.05$ V；同相增益 $5.7$，输入 $1.5$ V 输出 $8.55$ V。两者都以线性区为前提：若电源 $\\pm12$ V、$V_{OM}\\approx10.5$ V，同相输入为 $-2$ V 时理想输出 $-11.4$ V 已超限，实际被削在约 $-10.5$ V，虚短随之失效。',
        en: 'The inverting amplifier grounds the non-inverting input, feeds the input through $R_1$ to the inverting node, and returns $R_f$ from the output to that node. The virtual short holds $v_N\\approx v_P=0$ (a virtual ground), and the virtual open forces all current $(v_i-0)/R_1$ through $R_1$ to continue through $R_f$, giving $v_o=-(R_f/R_1)v_i$, with $R_i=R_1$ and output resistance near zero. The non-inverting amplifier applies $v_i$ directly to the non-inverting input and feeds back a fraction of the output through the $R_f$–$R_1$ divider: $v_N=v_P=v_i$ and $v_N=v_oR_1/(R_1+R_f)$ yield $v_o=(1+R_f/R_1)v_i$, with very high input resistance and very low output resistance; setting $R_f=0$ and removing $R_1$ (output tied straight to the inverting input) gives the voltage follower $v_o=v_i$. Example: with $R_1=10$ kΩ and $R_f=47$ kΩ, the inverting gain is $-4.7$, so $v_i=1.5$ V gives $-7.05$ V; the non-inverting gain is $5.7$, so $1.5$ V gives $8.55$ V. Both results assume linear operation: on $\\pm12$ V supplies with $V_{OM}\\approx10.5$ V, a non-inverting input of $-2$ V would ideally give $-11.4$ V, which exceeds $V_{OM}$ — the real output clips near $-10.5$ V and the virtual short fails.',
        ja: '反転増幅回路は非反転入力を接地し、入力を $R_1$ を通して反転入力へ、$R_f$ を出力から反転入力へ戻します。仮想短絡より $v_N\\approx v_P=0$（仮想接地）、仮想開放よりオペアンプへ流れる電流はゼロなので、$R_1$ を流れる電流 $(v_i-0)/R_1$ はそのまま $R_f$ を流れ、$v_o=-(R_f/R_1)v_i$ となります。入力抵抗は $R_i=R_1$、出力抵抗はほぼ 0 です。非反転増幅回路は $v_i$ を非反転入力に直接加え、出力を $R_f$ と $R_1$ で分圧して反転入力へ戻します。$v_N=v_P=v_i$ と $v_N=v_oR_1/(R_1+R_f)$ から $v_o=(1+R_f/R_1)v_i$ が得られ、入力抵抗は非常に高く出力抵抗は非常に低くなります。$R_f=0$、$R_1$ を省略（出力を反転入力へ直結）すれば電圧フォロワ $v_o=v_i$ です。数値例：$R_1=10$ kΩ、$R_f=47$ kΩ なら反転利得は $-4.7$ で、入力 $1.5$ V に対して出力 $-7.05$ V、非反転利得は $5.7$ で入力 $1.5$ V に対して出力 $8.55$ V です。どちらも線形動作が前提です。電源 $\\pm12$ V、$V_{OM}\\approx10.5$ V の場合、非反転入力に $-2$ V を入れると理想出力は $-11.4$ V ですが $V_{OM}$ を超えるため、実際は約 $-10.5$ V で頭打ちになり仮想短絡も崩れます。',
        ko: '반전 증폭기는 비반전 입력을 접지하고 입력을 $R_1$을 통해 반전 입력에 넣으며, $R_f$를 출력에서 반전 입력으로 되돌립니다. 가상 단락으로 $v_N\\approx v_P=0$(가상 접지)이 되고 가상 개방으로 연산증폭기로 들어가는 전류가 0이므로, $R_1$에 흐르는 전류 $(v_i-0)/R_1$이 모두 $R_f$로 흘러 $v_o=-(R_f/R_1)v_i$가 됩니다. 입력 저항은 $R_i=R_1$이고 출력 저항은 거의 0입니다. 비반전 증폭기는 $v_i$를 비반전 입력에 직접 걸고 출력을 $R_f$와 $R_1$로 분압해 반전 입력으로 되돌립니다. $v_N=v_P=v_i$와 $v_N=v_oR_1/(R_1+R_f)$에서 $v_o=(1+R_f/R_1)v_i$를 얻으며 입력 저항은 매우 높고 출력 저항은 매우 낮습니다. $R_f=0$, $R_1$ 생략(출력을 반전 입력에 직결)이면 전압 팔로워 $v_o=v_i$입니다. 예: $R_1=10$ kΩ, $R_f=47$ kΩ이면 반전 이득은 $-4.7$로 입력 $1.5$ V에서 출력 $-7.05$ V, 비반전 이득은 $5.7$로 입력 $1.5$ V에서 출력 $8.55$ V입니다. 두 경우 모두 선형 동작이 전제입니다. 전원 $\\pm12$ V, $V_{OM}\\approx10.5$ V에서 비반전 입력에 $-2$ V를 넣으면 이상 출력은 $-11.4$ V이지만 $V_{OM}$을 넘어 실제로는 약 $-10.5$ V에서 잘리고 가상 단락도 깨집니다.',
      },
    },
    {
      title: {
        zh: '④ 求和、差分、积分与微分：模拟运算家族',
        en: '④ Summing, difference, integration, and differentiation: the analog math family',
        ja: '④ 加算・差動・積分・微分：アナログ演算ファミリー',
        ko: '④ 가산·차동·적분·미분: 아날로그 연산 가족',
      },
      text: {
        zh: '利用虚地，多路输入各经 $R_k$ 汇入反相端时互不干扰，总电流全部流过 $R_f$，得反相求和 $v_o=-R_f\\sum_k v_{ik}/R_k$；例如 $R_f=47$ kΩ、$R_1=10$ kΩ 接 $v_{i1}=1.2$ V、$R_2=20$ kΩ 接 $v_{i2}=-0.6$ V，则 $v_o=-47(1.2/10-0.6/20)=-4.23$ V。把一路输入改接到同相端的电阻分压网络，就得到差分（减法）电路：当 $R_1=R_2$ 且 $R_f=R_3$ 时 $v_o=(R_f/R_1)(v_{i2}-v_{i1})$，电阻匹配程度直接决定共模抑制比。把反馈电阻换成电容 $C$、输入仍经 $R$ 接反相端，虚地使 $i=v_i/R$ 全部给电容充电，$v_o(t)=-\\frac{1}{RC}\\int_0^t v_i\\,dt+v_o(0)$：输入方波时输出为三角波，斜率 $-v_i/(RC)$；取 $R=10$ kΩ、$C=1\\ \\mu$F 得 $RC=10$ ms，$\\pm4$ V、400 Hz 方波（半周期 1.25 ms）对应三角波峰峰值 $4\\times1.25/10=0.5$ V。把 $R$ 与 $C$ 位置互换则得微分 $v_o=-RC\\,dv_i/dt$，它对高频噪声非常敏感，实际电路常串入小电阻限制高频增益。',
        en: 'With a virtual ground, several inputs feeding the inverting node through their own $R_k$ do not interact, and all their currents flow through $R_f$: the inverting summer gives $v_o=-R_f\\sum_k v_{ik}/R_k$. For example, with $R_f=47$ kΩ, $R_1=10$ kΩ at $v_{i1}=1.2$ V, and $R_2=20$ kΩ at $v_{i2}=-0.6$ V, $v_o=-47(1.2/10-0.6/20)=-4.23$ V. Moving one input to a resistive divider at the non-inverting input produces the difference (subtractor) circuit: when $R_1=R_2$ and $R_f=R_3$, $v_o=(R_f/R_1)(v_{i2}-v_{i1})$, and resistor matching directly sets the common-mode rejection. Replace the feedback resistor with a capacitor $C$ while keeping the input resistor $R$: the virtual ground routes $i=v_i/R$ entirely into $C$, so $v_o(t)=-\\frac{1}{RC}\\int_0^t v_i\\,dt+v_o(0)$; a square wave becomes a triangle wave with slope $-v_i/(RC)$. With $R=10$ kΩ and $C=1\\ \\mu$F, $RC=10$ ms, so a $\\pm4$ V, 400 Hz square wave (half-period 1.25 ms) yields a triangle of about $4\\times1.25/10=0.5$ V peak-to-peak. Swapping $R$ and $C$ gives the differentiator $v_o=-RC\\,dv_i/dt$, which is very sensitive to high-frequency noise, so practical designs add a small series resistor to limit high-frequency gain.',
        ja: '仮想接地を利用すると、複数の入力をそれぞれ $R_k$ で反転入力へ集めても互いに干渉せず、すべての電流が $R_f$ を流れます。反転加算回路の出力は $v_o=-R_f\\sum_k v_{ik}/R_k$ です。例えば $R_f=47$ kΩ、$R_1=10$ kΩ に $v_{i1}=1.2$ V、$R_2=20$ kΩ に $v_{i2}=-0.6$ V を加えると、$v_o=-47(1.2/10-0.6/20)=-4.23$ V になります。一方の入力を非反転入力側の抵抗分圧に移せば差動（減算）回路になります。$R_1=R_2$ かつ $R_f=R_3$ のとき $v_o=(R_f/R_1)(v_{i2}-v_{i1})$ で、抵抗の整合精度が同相除去比を直接決めます。帰還抵抗をコンデンサ $C$ に置き換え、入力抵抗 $R$ はそのままにすると、仮想接地によって $i=v_i/R$ がすべて $C$ に流れ、$v_o(t)=-\\frac{1}{RC}\\int_0^t v_i\\,dt+v_o(0)$ となります。方形波を入れると傾き $-v_i/(RC)$ の三角波になります。$R=10$ kΩ、$C=1\\ \\mu$F なら $RC=10$ ms で、$\\pm4$ V、400 Hz の方形波（半周期 1.25 ms）は約 $4\\times1.25/10=0.5$ V 峰々の三角波になります。$R$ と $C$ を入れ替えると微分回路 $v_o=-RC\\,dv_i/dt$ になり、高周波雑音に非常に弱いので、実回路では小さな直列抵抗を入れて高周波利得を抑えます。',
        ko: '가상 접지를 이용하면 여러 입력이 각자의 $R_k$를 통해 반전 입력으로 모여도 서로 간섭하지 않고 모든 전류가 $R_f$로 흐릅니다. 반전 가산 회로는 $v_o=-R_f\\sum_k v_{ik}/R_k$입니다. 예를 들어 $R_f=47$ kΩ, $R_1=10$ kΩ에 $v_{i1}=1.2$ V, $R_2=20$ kΩ에 $v_{i2}=-0.6$ V를 걸면 $v_o=-47(1.2/10-0.6/20)=-4.23$ V입니다. 한 입력을 비반전 입력 쪽 저항 분압으로 옮기면 차동(감산) 회로가 됩니다. $R_1=R_2$이고 $R_f=R_3$일 때 $v_o=(R_f/R_1)(v_{i2}-v_{i1})$이며 저항 정합도가 동상 제거비를 좌우합니다. 귀환 저항을 커패시터 $C$로 바꾸고 입력 저항 $R$은 그대로 두면 가상 접지 때문에 $i=v_i/R$가 모두 $C$로 흘러 $v_o(t)=-\\frac{1}{RC}\\int_0^t v_i\\,dt+v_o(0)$가 됩니다. 구형파를 넣으면 기울기 $-v_i/(RC)$인 삼각파가 됩니다. $R=10$ kΩ, $C=1\\ \\mu$F이면 $RC=10$ ms이고, $\\pm4$ V, 400 Hz 구형파(반주기 1.25 ms)는 약 $4\\times1.25/10=0.5$ V 피크 간 삼각파가 됩니다. $R$과 $C$를 바꾸면 미분 회로 $v_o=-RC\\,dv_i/dt$가 되는데 고주파 잡음에 매우 취약하므로 실제 회로에는 작은 직렬 저항을 넣어 고주파 이득을 제한합니다.',
      },
    },
    {
      title: {
        zh: '⑤ 输出限幅与饱和：虚短什么时候失效',
        en: '⑤ Output clipping and saturation: when the virtual short breaks',
        ja: '⑤ 出力の頭打ちと飽和：仮想短絡が崩れるとき',
        ko: '⑤ 출력 제한과 포화: 가상 단락이 깨지는 순간',
      },
      text: {
        zh: '实际运放的输出不可能超过电源：$|v_o|\\le V_{OM}$，且 $V_{OM}$ 通常比正、负电源各低 1–2 V。以 LM358 为例，单电源 5 V 时输出只能在约 0–3.5 V 之间摆动，输入共模范围是 $V_-$ 到 $V_+-1.5$ V（含负电源轨，不含正电源轨）。分析任何运放电路都要先按线性公式算出“理想输出”，再与 $V_{OM}$ 比较：若 $|v_o^{ideal}|\\le V_{OM}$ 且输入共模电压在允许范围内，虚短成立；若理想输出超出 $V_{OM}$（例如增益 5.7、输入 $-2$ V 得 $-11.4$ V），输出被削平在 $-V_{OM}$ 附近，此时运放已退出线性区，两输入端的差值不再被反馈压到零（可以远大于 $V_{OM}/A_{od}$），反馈失去调节能力，虚短失效。积分器尤其容易发生这种情况：只要输入有微小直流偏置，电容就会持续充电直到输出撞到电源轨；工程上常在积分电容两端并联一个大电阻（如 1 MΩ）限制直流增益。',
        en: 'A real op-amp cannot swing beyond its supplies: $|v_o|\\le V_{OM}$, and $V_{OM}$ is typically 1–2 V below each rail. The LM358 on a single 5 V supply, for instance, swings only about 0–3.5 V, and its input common-mode range runs from $V_-$ to $V_+-1.5$ V (it includes the negative rail but not the positive one). When analyzing any op-amp circuit, first compute the “ideal” output from the linear formulas and then compare it with $V_{OM}$: if $|v_o^{ideal}|\\le V_{OM}$ and the input common-mode voltage is within range, the virtual short holds; if the ideal output exceeds $V_{OM}$ (for example a gain of 5.7 with $-2$ V in gives $-11.4$ V), the output flattens near $-V_{OM}$, the op-amp leaves its linear region, the input difference is no longer held near zero (it can be much larger than $V_{OM}/A_{od}$), feedback loses control, and the virtual short fails. Integrators are especially prone to this: any small DC offset at the input keeps charging the capacitor until the output hits a rail, so practical integrators put a large resistor (say 1 MΩ) across the capacitor to limit DC gain.',
        ja: '実際のオペアンプの出力は電源を超えられず、$|v_o|\\le V_{OM}$ で、$V_{OM}$ は通常それぞれの電源レールより 1〜2 V 低い値です。例えば LM358 を単電源 5 V で使うと出力は約 0〜3.5 V しか振れず、同相入力範囲は $V_-$ から $V_+-1.5$ V まで（負電源レールは含むが正電源レールは含まない）です。オペアンプ回路を解析するときは、まず線形式で「理想出力」を求め、それを $V_{OM}$ と比べます。$|v_o^{ideal}|\\le V_{OM}$ で入力同相電圧が範囲内なら仮想短絡が成立します。理想出力が $V_{OM}$ を超える場合（例えば利得 5.7 で入力 $-2$ V なら $-11.4$ V）、出力は $-V_{OM}$ 付近で頭打ちになり、オペアンプは線形領域を外れて入力電位差はもはやゼロに保たれず（$V_{OM}/A_{od}$ よりはるかに大きくなり得る）ため、帰還の制御が失われて仮想短絡は崩れます。積分回路は特にこの状態になりやすく、入力にわずかな直流オフセットがあるだけでコンデンサが充電され続けて出力が電源レールに張り付きます。そのため実回路では積分コンデンサに大きな抵抗（例：1 MΩ）を並列に入れて直流利得を制限します。',
        ko: '실제 연산증폭기 출력은 전원을 넘을 수 없어 $|v_o|\\le V_{OM}$이며, $V_{OM}$은 보통 양·음 전원 레일보다 1~2 V 낮습니다. 예를 들어 LM358을 단일 5 V 전원으로 쓰면 출력은 약 0~3.5 V밖에 흔들지 못하고, 입력 동상 범위는 $V_-$에서 $V_+-1.5$ V까지(음의 레일은 포함하지만 양의 레일은 포함하지 않음)입니다. 연산증폭기 회로를 해석할 때는 먼저 선형 공식으로 ‘이상 출력’을 구한 뒤 $V_{OM}$과 비교해야 합니다. $|v_o^{ideal}|\\le V_{OM}$이고 입력 동상 전압이 범위 안이면 가상 단락이 성립합니다. 이상 출력이 $V_{OM}$을 넘으면(예: 이득 5.7에 입력 $-2$ V라면 $-11.4$ V) 출력은 $-V_{OM}$ 근처에서 평평해지고 연산증폭기가 선형 영역을 벗어나 입력 전위차는 더 이상 0으로 유지되지 않으며($V_{OM}/A_{od}$보다 훨씬 커질 수 있음), 귀환이 제어력을 잃고 가상 단락이 깨집니다. 적분기는 특히 이 상황에 빠지기 쉬워 입력에 작은 직류 오프셋만 있어도 커패시터가 계속 충전되어 출력이 전원 레일까지 올라갑니다. 그래서 실제 적분기에는 적분 커패시터 양단에 큰 저항(예: 1 MΩ)을 병렬로 넣어 직류 이득을 제한합니다.',
      },
    },
    {
      title: {
        zh: '⑥ 非理想特性：增益带宽积、压摆率与失调',
        en: '⑥ Real-world limits: gain-bandwidth product, slew rate, and offset',
        ja: '⑥ 非理想特性：利得帯域幅積・スルーレート・オフセット',
        ko: '⑥ 비이상 특성: 이득 대역폭 곱, 슬루율, 오프셋',
      },
      text: {
        zh: '频率升高时开环增益按主极点滚降，小信号闭环增益与带宽的乘积近似守恒：$|A_v|\\cdot f_{3dB}\\approx GBP$。LM358 的 GBP 约 0.7 MHz（不同厂家 0.7–1.1 MHz，B 版 1.2 MHz），所以接成 5.7 倍时带宽只有约 123 kHz；要放大 1 MHz 信号，单级增益不能超过约 0.7。大信号还受压摆率 $SR=\\max|dv_o/dt|$ 限制，LM358 约 0.3 V/µs，输出 10 V 峰值正弦时全功率带宽仅 $SR/(2\\pi V_{pk})\\approx 4.8$ kHz，20 kHz 音频大信号会因压摆限制变成近似三角波。直流方面，输入失调电压 $V_{IO}$（LM358 典型 2 mV）会被噪声增益 $1+R_f/R_1$ 放大到输出，例如 5.7 倍时产生约 11.4 mV 的固定偏差；输入偏置电流 $I_B$（典型 20 nA，PNP 输入级向外流出）流过外部电阻也会产生误差，同相端常接一个平衡电阻 $R_1\\parallel R_f$ 来抵消。精密设计需选低失调、低漂移运放（如 OP07、斩波稳零运放）并做好电源退耦（0.1 µF）。',
        en: 'As frequency rises, the open-loop gain rolls off from its dominant pole, so small-signal closed-loop gain and bandwidth trade off: $|A_v|\\cdot f_{3dB}\\approx GBP$. The LM358 has a GBP of about 0.7 MHz (0.7–1.1 MHz depending on vendor; 1.2 MHz for the B version), so at a gain of 5.7 the bandwidth is only about 123 kHz; to amplify a 1 MHz signal, single-stage gain cannot exceed roughly 0.7. Large signals face a second limit, slew rate $SR=\\max|dv_o/dt|$, about 0.3 V/µs for the LM358: a 10 V-peak sine is limited to a full-power bandwidth of $SR/(2\\pi V_{pk})\\approx 4.8$ kHz, and a large 20 kHz audio signal turns into something close to a triangle wave. On the DC side, input offset voltage $V_{IO}$ (2 mV typical for the LM358) is multiplied by the noise gain $1+R_f/R_1$, creating about 11.4 mV of fixed output error at a gain of 5.7; input bias current $I_B$ (about 20 nA, flowing out of the PNP inputs) also drops voltage across external resistors, which is why a matching resistor $R_1\\parallel R_f$ is often placed at the non-inverting input. Precision designs use low-offset, low-drift amplifiers (OP07, chopper-stabilized parts) and decouple the supplies with 0.1 µF capacitors.',
        ja: '周波数が上がると開環利得は主極から減衰し、小信号の閉ループ利得と帯域幅はほぼ積一定になります：$|A_v|\\cdot f_{3dB}\\approx GBP$。LM358 の GBP は約 0.7 MHz（メーカーにより 0.7〜1.1 MHz、B 版は 1.2 MHz）なので、利得 5.7 倍では帯域幅は約 123 kHz にすぎません。1 MHz の信号を増幅するには単段利得は約 0.7 以下でなければなりません。大信号には別の制限であるスルーレート $SR=\\max|dv_o/dt|$ が効き、LM358 は約 0.3 V/µs です。振幅 10 V の正弦波では全電力帯域幅は $SR/(2\\pi V_{pk})\\approx 4.8$ kHz に限られ、20 kHz の大きな音声信号はスルーレート制限で三角波に近い波形になります。直流面では入力オフセット電圧 $V_{IO}$（LM358 は典型 2 mV）が雑音利得 $1+R_f/R_1$ 倍されて出力に現れ、5.7 倍では約 11.4 mV の固定誤差になります。入力バイアス電流 $I_B$（典型 20 nA、PNP 入力段から外へ流れる）も外付け抵抗に電圧を落とすため、非反転入力に平衡抵抗 $R_1\\parallel R_f$ を入れて打ち消すことがよくあります。精密設計では低オフセット・低ドリフトのオペアンプ（OP07 やチョッパ安定化形）を選び、電源を 0.1 µF で十分にデカップリングします。',
        ko: '주파수가 높아지면 개루프 이득이 주극점에서 굴러떨어져 소신호 폐루프 이득과 대역폭이 거의 반비례합니다: $|A_v|\\cdot f_{3dB}\\approx GBP$. LM358의 GBP는 약 0.7 MHz(제조사에 따라 0.7~1.1 MHz, B 버전 1.2 MHz)이므로 이득 5.7배에서는 대역폭이 약 123 kHz밖에 되지 않습니다. 1 MHz 신호를 증폭하려면 단일 단 이득이 약 0.7을 넘을 수 없습니다. 큰 신호에는 슬루율 $SR=\\max|dv_o/dt|$이라는 또 다른 제한이 걸리며 LM358은 약 0.3 V/µs입니다. 진폭 10 V 정현파의 전출력 대역폭은 $SR/(2\\pi V_{pk})\\approx 4.8$ kHz로 제한되고, 20 kHz 큰 오디오 신호는 슬루 제한 때문에 삼각파에 가까워집니다. 직류 측면에서는 입력 오프셋 전압 $V_{IO}$(LM358은 보통 2 mV)가 잡음 이득 $1+R_f/R_1$만큼 커져 출력에 나타나 5.7배에서 약 11.4 mV의 고정 오차가 됩니다. 입력 바이어스 전류 $I_B$(보통 20 nA, PNP 입력단에서 밖으로 흐름)도 외부 저항에 전압을 떨어뜨리므로 비반전 입력에 평형 저항 $R_1\\parallel R_f$를 달아 상쇄하기도 합니다. 유한한 $A_{od}$, CMRR, PSRR은 이득 오차와 동상→차동 변환도 만듭니다. 정밀 설계에서는 저오프셋·저드리프트 연산증폭기(OP07, 초퍼 안정화형)를 고르고 전원을 0.1 µF로 충분히 디커플링합니다.',
      },
    },
  ],
  pins: [
    {
      name: '1',
      role: {
        zh: 'OUT1：通道 1 输出，也是反馈网络的取样点；LM358 输出高电平最高约到 $V_+-1.5$ V，并非轨到轨。',
        en: 'OUT1: channel 1 output and the feedback take-off point; the LM358 high swing stops about 1.5 V below $V_+$, so it is not rail-to-rail.',
        ja: 'OUT1：チャネル 1 の出力で、帰還ネットワークの取り出し点です。LM358 の High 側出力は $V_+$ より約 1.5 V 下で頭打ちになり、レールツーレールではありません。',
        ko: 'OUT1: 채널 1 출력이자 귀환 회로의 샘플링 지점입니다. LM358의 하이 출력은 $V_+$보다 약 1.5 V 아래에서 제한되며 레일 투 레일이 아닙니다.',
      },
    },
    {
      name: '2',
      role: {
        zh: 'IN1−：通道 1 反相输入（−）；反相放大器的输入与反馈都接到这里，也是虚地节点。',
        en: 'IN1−: channel 1 inverting input (−); the input and feedback of the inverting amplifier meet here, forming the virtual-ground node.',
        ja: 'IN1−：チャネル 1 の反転入力（−）。反転増幅回路では入力と帰還がここに集まり、仮想接地のノードになります。',
        ko: 'IN1−: 채널 1 반전 입력(−). 반전 증폭기에서는 입력과 귀환이 여기로 모여 가상 접지 노드를 이룹니다.',
      },
    },
    {
      name: '3',
      role: {
        zh: 'IN1+：通道 1 同相输入（+）；同相放大器与跟随器的信号输入端。电位必须在共模范围内（$V_-$ 至 $V_+-1.5$ V），不能超过正电源轨。',
        en: 'IN1+: channel 1 non-inverting input (+); signal input for non-inverting amplifiers and followers. Keep it inside the common-mode range ($V_-$ to $V_+-1.5$ V).',
        ja: 'IN1+：チャネル 1 の非反転入力（+）。非反転増幅器やフォロワの信号入力です。同相入力範囲（$V_-$ から $V_+-1.5$ V）内に収めてください。',
        ko: 'IN1+: 채널 1 비반전 입력(+). 비반전 증폭기와 팔로워의 신호 입력입니다. 동상 입력 범위($V_-$~$V_+-1.5$ V) 안에 두어야 합니다.',
      },
    },
    {
      name: '4',
      role: {
        zh: 'GND / V−：负电源或地。单电源时接 0 V；双电源时接负电源（LM358 常用 ±12 V 或 ±15 V）。',
        en: 'GND / V−: negative supply or ground. Tie to 0 V for single-supply use, or to the negative rail for split supplies (LM358 commonly ±12 V or ±15 V).',
        ja: 'GND / V−：負電源またはグランド。単電源では 0 V、2 電源では負側レールに接続します（LM358 は ±12 V や ±15 V が一般的）。',
        ko: 'GND / V−: 음의 전원 또는 접지. 단일 전원에서는 0 V, 이중 전원에서는 음의 레일(LM358은 보통 ±12 V 또는 ±15 V)에 연결합니다.',
      },
    },
    {
      name: '5',
      role: {
        zh: 'IN2+：通道 2 同相输入（+）；与通道 1 完全独立，共用同一组电源。',
        en: 'IN2+: channel 2 non-inverting input (+); independent of channel 1 and sharing the same supplies.',
        ja: 'IN2+：チャネル 2 の非反転入力（+）。チャネル 1 とは独立で、電源だけを共有します。',
        ko: 'IN2+: 채널 2 비반전 입력(+). 채널 1과 완전히 독립이며 전원만 공유합니다.',
      },
    },
    {
      name: '6',
      role: {
        zh: 'IN2−：通道 2 反相输入（−）；接反馈电阻与输入电阻的求和点。',
        en: 'IN2−: channel 2 inverting input (−); the summing node for its feedback and input resistors.',
        ja: 'IN2−：チャネル 2 の反転入力（−）。帰還抵抗と入力抵抗の加算点です。',
        ko: 'IN2−: 채널 2 반전 입력(−). 귀환 저항과 입력 저항이 만나는 합산점입니다.',
      },
    },
    {
      name: '7',
      role: {
        zh: 'OUT2：通道 2 输出；把反馈从这里引回 IN2− 或 IN2+，可单独构成第二路放大器。',
        en: 'OUT2: channel 2 output; return feedback from here to IN2− or IN2+ to build a second independent amplifier.',
        ja: 'OUT2：チャネル 2 の出力。ここから IN2− または IN2+ へ帰還を戻せば、2 つ目の独立した増幅器になります。',
        ko: 'OUT2: 채널 2 출력. 여기서 IN2− 또는 IN2+로 귀환을 되돌려 두 번째 독립 증폭기를 만들 수 있습니다.',
      },
    },
    {
      name: '8',
      role: {
        zh: 'VCC / V+：正电源。LM358 单电源 3–30 V（B 版 3–36 V），单电源常用 5 V，双电源常用 ±12 V/±15 V；就近接 0.1 µF 退耦电容到地。',
        en: 'VCC / V+: positive supply. LM358 runs 3–30 V single-supply (3–36 V for the B version), often 5 V single or ±12 V/±15 V split; decouple to ground with 0.1 µF close to the pin.',
        ja: 'VCC / V+：正電源。LM358 は単電源 3〜30 V（B 版は 3〜36 V）で、単電源なら 5 V、2 電源なら ±12 V／±15 V がよく使われます。ピンの近くで 0.1 µF のコンデンサによりグランドへデカップリングします。',
        ko: 'VCC / V+: 양의 전원. LM358은 단일 전원 3~30 V(B 버전 3~36 V)이며 단일 5 V, 이중 ±12 V/±15 V가 흔합니다. 핀 가까이에 0.1 µF 디커플링 커패시터를 접지로 연결하세요.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '电源电压范围（LM358）', en: 'Supply range (LM358)', ja: '電源電圧範囲（LM358）', ko: '전원 전압 범위(LM358)' },
      value: {
        zh: '单电源 3–30 V（B 版 3–36 V）；双电源 ±1.5–±15 V',
        en: 'Single supply 3–30 V (3–36 V for the B version); split supply ±1.5–±15 V',
        ja: '単電源 3〜30 V（B 版は 3〜36 V）、2 電源 ±1.5〜±15 V',
        ko: '단일 전원 3~30 V(B 버전 3~36 V); 이중 전원 ±1.5~±15 V',
      },
    },
    {
      label: { zh: '开环差模增益 $A_{od}$', en: 'Open-loop differential gain $A_{od}$', ja: '開環差動利得 $A_{od}$', ko: '개루프 차동 이득 $A_{od}$' },
      value: {
        zh: '典型 100 dB（约 $10^5$ V/V；最小 25 V/mV）',
        en: 'Typically 100 dB (about $10^5$ V/V; minimum 25 V/mV)',
        ja: '典型 100 dB（約 $10^5$ V/V、最小 25 V/mV）',
        ko: '보통 100 dB(약 $10^5$ V/V; 최소 25 V/mV)',
      },
    },
    {
      label: { zh: '增益带宽积 GBP', en: 'Gain-bandwidth product GBP', ja: '利得帯域幅積 GBP', ko: '이득 대역폭 곱 GBP' },
      value: {
        zh: '经典型 LM358 约 0.7 MHz（不同厂家 0.7–1.1 MHz；B 版 1.2 MHz）',
        en: 'Classic LM358 about 0.7 MHz (0.7–1.1 MHz by vendor; 1.2 MHz for the B version)',
        ja: 'クラシック LM358 は約 0.7 MHz（メーカーにより 0.7〜1.1 MHz、B 版は 1.2 MHz）',
        ko: '클래식 LM358 약 0.7 MHz(제조사별 0.7~1.1 MHz; B 버전 1.2 MHz)',
      },
    },
    {
      label: { zh: '压摆率 SR', en: 'Slew rate SR', ja: 'スルーレート SR', ko: '슬루율 SR' },
      value: {
        zh: '经典型约 0.3 V/µs（B 版约 0.5 V/µs）',
        en: 'About 0.3 V/µs classic (about 0.5 V/µs for the B version)',
        ja: 'クラシックで約 0.3 V/µs（B 版は約 0.5 V/µs）',
        ko: '클래식 약 0.3 V/µs(B 버전 약 0.5 V/µs)',
      },
    },
    {
      label: { zh: '输入失调电压 $V_{IO}$ 与偏置电流 $I_B$', en: 'Input offset $V_{IO}$ and bias current $I_B$', ja: '入力オフセット電圧 $V_{IO}$ とバイアス電流 $I_B$', ko: '입력 오프셋 전압 $V_{IO}$와 바이어스 전류 $I_B$' },
      value: {
        zh: '$V_{IO}$ 典型 2 mV、最大 7 mV（25 °C）；$I_B$ 典型 20 nA（从 PNP 输入端流出），最大 250 nA',
        en: '$V_{IO}$ 2 mV typical, 7 mV max at 25 °C; $I_B$ 20 nA typical (flowing out of the PNP inputs), 250 nA max',
        ja: '$V_{IO}$ は典型 2 mV・最大 7 mV（25 °C）。$I_B$ は典型 20 nA（PNP 入力から外へ流れる）、最大 250 nA',
        ko: '$V_{IO}$ 보통 2 mV, 최대 7 mV(25 °C); $I_B$ 보통 20 nA(PNP 입력에서 밖으로 흐름), 최대 250 nA',
      },
    },
    {
      label: { zh: '输入共模范围与输出摆幅', en: 'Input common-mode range and output swing', ja: '同相入力範囲と出力振幅', ko: '입력 동상 범위와 출력 스윙' },
      value: {
        zh: '$V_-$ 至 $V_+-1.5$ V（含负电源轨）；输出可接近 $V_-$，高电平最高约 $V_+-1.5$ V（轻载）',
        en: '$V_-$ to $V_+-1.5$ V (includes negative rail); output swings close to $V_-$ and up to about $V_+-1.5$ V lightly loaded',
        ja: '$V_-$ から $V_+-1.5$ V（負電源レールを含む）。出力は $V_-$ 付近まで振れ、軽負荷で High 側は約 $V_+-1.5$ V まで',
        ko: '$V_-$~$V_+-1.5$ V(음의 레일 포함); 출력은 $V_-$ 부근까지 내려가고 가벼운 부하에서 $V_+-1.5$ V까지 올라갑니다',
      },
    },
  ],
  formulas: [
    {
      title: { zh: '开环传输特性与输出限幅', en: 'Open-loop transfer and output clipping', ja: '開環伝達特性と出力リミット', ko: '개루프 전달 특성과 출력 제한' },
      tex: String.raw`v_O=A_{od}\,(v_P-v_N)\quad(|v_O|<V_{OM}),\qquad v_O=\pm V_{OM}\ \ \text{when saturated}`,
      note: {
        zh: '线性关系只在 $|A_{od}(v_P-v_N)|<V_{OM}$ 时成立；$V_{OM}$ 一般比电源轨低 1–2 V（LM358 正摆幅低约 1.5 V）。大信号还要满足 $2\\pi f V_{pk}\\le SR$，小信号带宽约 $GBP/|A_v|$。',
        en: 'The linear relation holds only while $|A_{od}(v_P-v_N)|<V_{OM}$; $V_{OM}$ sits 1–2 V inside the rails (LM358 positive swing is about 1.5 V low). Large signals also need $2\\pi f V_{pk}\\le SR$, and small-signal bandwidth is about $GBP/|A_v|$.',
        ja: '線形関係は $|A_{od}(v_P-v_N)|<V_{OM}$ の間だけ成立します。$V_{OM}$ は電源レールより 1〜2 V 内側（LM358 の High 側は約 1.5 V 低い）です。大信号では $2\\pi f V_{pk}\\le SR$ も必要で、小信号帯域幅は約 $GBP/|A_v|$ です。',
        ko: '선형 관계는 $|A_{od}(v_P-v_N)|<V_{OM}$일 때만 성립합니다. $V_{OM}$은 전원 레일보다 1~2 V 안쪽(LM358 양의 스윙은 약 1.5 V 낮음)입니다. 큰 신호에는 $2\\pi f V_{pk}\\le SR$도 필요하고 소신호 대역폭은 약 $GBP/|A_v|$입니다.',
      },
    },
    {
      title: { zh: '虚短与虚断（负反馈、线性区）', en: 'Virtual short and virtual open (negative feedback, linear region)', ja: '仮想短絡と仮想開放（負帰還・線形領域）', ko: '가상 단락과 가상 개방(부귀환, 선형 영역)' },
      tex: String.raw`v_P\approx v_N,\qquad i_P\approx i_N\approx 0`,
      note: {
        zh: '成立条件：存在负反馈且输出未饱和（输入共模电压也在允许范围内）。虚短不是把两输入脚短接，虚断也不是把反馈支路断开；它只说明流入运放输入脚的电流为零。',
        en: 'Requires negative feedback and an unsaturated output (with inputs inside the common-mode range). A virtual short does not short the two pins, and a virtual open does not disconnect the feedback network; it only says the current into the op-amp input pins is zero.',
        ja: '条件は負帰還があり、出力が飽和しておらず、入力同相電圧も範囲内にあることです。仮想短絡は 2 つの入力ピンを短絡することではなく、仮想開放も帰還回路を切り離すことではありません。オペアンプの入力ピンへ流れる電流がゼロというだけです。',
        ko: '부귀환이 있고 출력이 포화되지 않았으며 입력 동상 전압도 범위 안일 때 성립합니다. 가상 단락은 두 입력 핀을 단락하는 것이 아니고, 가상 개방도 귀환 회로를 끊는 것이 아닙니다. 연산증폭기 입력 핀으로 흐르는 전류가 0이라는 뜻일 뿐입니다.',
      },
    },
    {
      title: { zh: '三种基本闭环放大器', en: 'Three basic closed-loop amplifiers', ja: '3 つの基本閉ループ増幅回路', ko: '세 가지 기본 폐루프 증폭기' },
      tex: String.raw`v_o=-\frac{R_f}{R_1}v_i\ \ \text{(inverting)},\qquad v_o=\left(1+\frac{R_f}{R_1}\right)v_i\ \ \text{(non-inverting)},\qquad v_o=v_i\ \ \text{(follower)}`,
      note: {
        zh: '反相：$v_N$ 为虚地，$R_i=R_1$；同相：$R_i$ 极大，$v_N=v_i$，输出与输入同相；跟随器是同相电路在 $R_f=0$、$R_1=\\infty$ 时的特例，用作缓冲。',
        en: 'Inverting: $v_N$ is a virtual ground and $R_i=R_1$. Non-inverting: $R_i$ is very large, $v_N=v_i$, and output is in phase. The follower is the non-inverting case with $R_f=0$ and $R_1=\\infty$, used as a buffer.',
        ja: '反転形：$v_N$ は仮想接地で $R_i=R_1$。非反転形：$R_i$ は非常に大きく $v_N=v_i$ で、出力は入力と同相です。フォロワは $R_f=0$、$R_1=\\infty$ の非反転形の特別な場合で、バッファとして使います。',
        ko: '반전형: $v_N$은 가상 접지이고 $R_i=R_1$입니다. 비반전형: $R_i$가 매우 크고 $v_N=v_i$이며 출력은 입력과 동상입니다. 팔로워는 $R_f=0$, $R_1=\\infty$인 비반전형의 특수한 경우로 버퍼에 쓰입니다.',
      },
    },
    {
      title: { zh: '反相求和与差分', en: 'Inverting summer and difference amplifier', ja: '反転加算と差動増幅', ko: '반전 가산과 차동 증폭' },
      tex: String.raw`v_o=-R_f\sum_k\frac{v_{ik}}{R_k},\qquad v_o=\frac{R_f}{R_1}(v_{i2}-v_{i1})\ \ (R_1=R_2,\ R_f=R_3)`,
      note: {
        zh: '求和：各输入经 $R_k$ 汇入虚地，通道增益 $-R_f/R_k$ 互不影响。差分：$v_{i1}$ 经 $R_1$ 接反相端并有反馈 $R_f$，$v_{i2}$ 经 $R_2$ 接同相端且 $R_3$ 接地；必须满足 $R_f/R_1=R_3/R_2$ 才有理想共模抑制。',
        en: 'Summer: inputs meet at the virtual ground through $R_k$, and each channel gain $-R_f/R_k$ is independent. Difference: $v_{i1}$ drives $v_N$ through $R_1$ with feedback $R_f$, while $v_{i2}$ drives $v_P$ through $R_2$ with $R_3$ to ground; ideal common-mode rejection requires $R_f/R_1=R_3/R_2$.',
        ja: '加算：各入力は $R_k$ を通して仮想接地に集まり、チャネル利得 $-R_f/R_k$ は互いに影響しません。差動：$v_{i1}$ は $R_1$ で反転入力へ（帰還 $R_f$）、$v_{i2}$ は $R_2$ で非反転入力へ（$R_3$ は接地）入ります。理想的な同相除去には $R_f/R_1=R_3/R_2$ が必要です。',
        ko: '가산: 각 입력이 $R_k$를 통해 가상 접지로 모여 채널 이득 $-R_f/R_k$가 서로 영향을 주지 않습니다. 차동: $v_{i1}$은 $R_1$을 통해 반전 입력으로(귀환 $R_f$), $v_{i2}$는 $R_2$를 통해 비반전 입력으로($R_3$는 접지) 들어갑니다. 이상적인 동상 제거에는 $R_f/R_1=R_3/R_2$가 필요합니다.',
      },
    },
    {
      title: { zh: '积分与微分', en: 'Integrator and differentiator', ja: '積分回路と微分回路', ko: '적분기와 미분기' },
      tex: String.raw`v_o(t)=-\frac{1}{RC}\int_0^t v_i\,dt+v_o(0),\qquad v_o=-RC\,\frac{dv_i}{dt}`,
      note: {
        zh: '积分：输入电阻 $R$ 接反相端、反馈电容 $C$，虚地使 $i=v_i/R$ 全部流入 $C$；注意负号、初始电压 $v_o(0)$ 与积分饱和（实际并联大电阻泄放直流）。微分：$R$ 与 $C$ 互换，对高频噪声敏感，常串联小电阻并加小电容补偿。',
        en: 'Integrator: resistor $R$ at the input, capacitor $C$ in feedback; the virtual ground sends all of $i=v_i/R$ into $C$. Mind the minus sign, the initial voltage $v_o(0)$, and saturation (real designs add a large resistor to bleed DC). Differentiator: swap $R$ and $C$; it is noisy at high frequency, so add a small series resistor and compensation capacitor.',
        ja: '積分回路：入力抵抗 $R$、帰還コンデンサ $C$。仮想接地により $i=v_i/R$ がすべて $C$ へ流れます。マイナス符号、初期電圧 $v_o(0)$、積分飽和（実回路では直流を逃がす大きな抵抗を並列）に注意します。微分回路：$R$ と $C$ を入れ替えた形で高周波雑音に弱く、小さな直列抵抗と補償コンデンサを付けます。',
        ko: '적분기: 입력 저항 $R$, 귀환 커패시터 $C$. 가상 접지로 $i=v_i/R$가 모두 $C$로 흐릅니다. 음의 부호, 초기 전압 $v_o(0)$, 적분 포화(실제 회로는 직류를 빼내는 큰 저항을 병렬)에 주의하세요. 미분기: $R$과 $C$를 바꾼 형태로 고주파 잡음에 약해 작은 직렬 저항과 보상 커패시터를 추가합니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '传感器信号调理与电压跟随缓冲', en: 'Sensor conditioning and follower buffers', ja: 'センサ信号の調整とフォロワバッファ', ko: '센서 신호 조정과 팔로워 버퍼' },
      text: {
        zh: '热电偶、热敏电阻电桥和应变片输出只有毫伏到几十毫伏，用同相放大器放大并由低输出电阻驱动 ADC；电压跟随器则把高内阻信号源与低阻负载隔离，防止负载把信号拉低。',
        en: 'Thermocouples, thermistor bridges, and strain gauges output only millivolts to tens of millivolts; a non-inverting amplifier boosts them and its low output resistance drives an ADC. A voltage follower isolates a high-impedance source from a low-impedance load so the signal is not dragged down.',
        ja: '熱電対、サーミスタブリッジ、ひずみゲージの出力は数 mV〜数十 mV しかありません。非反転増幅器で増幅し、低い出力抵抗で ADC を駆動します。電圧フォロワは高インピーダンスの信号源を低インピーダンス負荷から切り離し、信号が引き下げられないようにします。',
        ko: '열전대, 서미스터 브리지, 스트레인 게이지 출력은 수 mV~수십 mV에 불과합니다. 비반전 증폭기로 키우고 낮은 출력 저항으로 ADC를 구동합니다. 전압 팔로워는 고임피던스 신호원을 저임피던스 부하에서 분리해 신호가 끌려 내려가지 않게 합니다.',
      },
    },
    {
      title: { zh: '有源滤波器与音频前置/混音', en: 'Active filters and audio preamps/mixers', ja: 'アクティブフィルタと音声プリアンプ／ミキサ', ko: '능동 필터와 오디오 프리앰프/믹서' },
      text: {
        zh: '运放加 RC 网络构成 Sallen-Key 等有源低通、高通、带通滤波器，既能滤波又提供增益和低输出阻抗；反相求和电路则是音频调音台把多路信号混合的核心，积分/微分电路还用于音色塑形与波形变换。',
        en: 'Op-amps with RC networks form Sallen-Key active low-pass, high-pass, and band-pass filters that both filter and provide gain with low output impedance. Inverting summers are the heart of audio mixers, and integrators/differentiators shape tone and convert waveforms.',
        ja: 'オペアンプと RC ネットワークで Sallen-Key などのアクティブ低域・高域・帯域フィルタを作れば、フィルタリングと同時に利得と低出力インピーダンスが得られます。反転加算回路はオーディオミキサの中核で、積分・微分回路は音色づくりや波形変換にも使われます。',
        ko: '연산증폭기와 RC 네트워크로 Sallen-Key 같은 능동 저역·고역·대역 필터를 만들면 필터링과 함께 이득과 낮은 출력 임피던스를 얻습니다. 반전 가산 회로는 오디오 믹서의 핵심이고, 적분·미분 회로는 음색 다듬기와 파형 변환에도 쓰입니다.',
      },
    },
    {
      title: { zh: '模拟运算与闭环控制', en: 'Analog computation and closed-loop control', ja: 'アナログ演算と閉ループ制御', ko: '아날로그 연산과 폐루프 제어' },
      text: {
        zh: '反相求和、差分和积分器组合起来就是模拟 PID 控制器、斜坡/三角波发生器与模拟计算机的基础；例如把方波送入积分器得到三角波，再与直流偏置求和即可得到带直流偏置的三角波。',
        en: 'Summing amplifiers, difference amplifiers, and integrators combine to form analog PID controllers, ramp and triangle-wave generators, and the building blocks of analog computers — for example, integrate a square wave into a triangle, then sum it with a DC offset.',
        ja: '反転加算・差動・積分回路を組み合わせれば、アナログ PID 制御器やランプ・三角波発生器、アナログ計算機の基礎になります。方形波を積分して三角波にし、直流オフセットと加算すれば直流成分付きの三角波が得られます。',
        ko: '반전 가산·차동·적분 회로를 조합하면 아날로그 PID 제어기, 램프·삼각파 발생기, 아날로그 컴퓨터의 기초가 됩니다. 구형파를 적분해 삼각파로 만든 뒤 직류 오프셋과 가산하면 직류 성분이 실린 삼각파를 얻습니다.',
      },
    },
    {
      title: { zh: '仪表放大器与数据采集前端', en: 'Instrumentation amplifiers and data-acquisition front ends', ja: '計装アンプとデータ収集フロントエンド', ko: '계측 증폭기와 데이터 수집 프런트엔드' },
      text: {
        zh: '三运放仪表放大器用两只运放构成同相输入缓冲级，再加一级差分放大，从电桥、热电偶或心电电极中提取微弱差模信号并抑制工频共模干扰；它也常用作 ADC 前端的电平移位与缓冲驱动。',
        en: 'A three-op-amp instrumentation amplifier pairs a two-op-amp non-inverting input stage with a difference stage to extract tiny differential signals from bridges, thermocouples, or ECG electrodes while rejecting mains common-mode noise. It also serves as a level-shifting buffer and ADC driver.',
        ja: '3 オペアンプの計装アンプは、2 個のオペアンプによる非反転入力バッファ段と差動増幅段を組み合わせ、ブリッジや熱電対、心電電極の微小な差動信号を取り出しつつ商用周波数の同相雑音を抑えます。ADC 前段のレベルシフトやバッファ駆動にも使われます。',
        ko: '3-연산증폭기 계측 증폭기는 연산증폭기 두 개로 만든 비반전 입력 버퍼단과 차동 증폭단을 결합해 브리지, 열전대, 심전도 전극의 미세한 차동 신호를 뽑아내면서 전원 주파수 동상 잡음을 억제합니다. ADC 전단의 레벨 시프트와 버퍼 구동에도 쓰입니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '不看反馈极性和饱和就直接用虚短', en: 'Applying the virtual short without checking feedback polarity or saturation', ja: '帰還極性と飽和を確認せずに仮想短絡を使う', ko: '귀환 극성과 포화를 확인하지 않고 가상 단락을 적용한다' },
      text: {
        zh: '正反馈或开环时输出只有高低两态，虚短完全不成立；即使有负反馈，只要理想输出超过 $V_{OM}$ 就已经削顶，两输入不再相等。动笔前先判断：反馈是否接回反相端？$|v_o^{ideal}|\\le V_{OM}$ 吗？输入共模电压在范围内吗？',
        en: 'With positive feedback or open loop the output has only two states and the virtual short fails outright. Even with negative feedback, if the ideal output exceeds $V_{OM}$ the stage is clipped and the inputs are no longer equal. Before writing equations, ask: does feedback return to the inverting input, is $|v_o^{ideal}|\\le V_{OM}$, and are the inputs inside the common-mode range?',
        ja: '正帰還や開ループでは出力は 2 状態しかとらず、仮想短絡はまったく成り立ちません。負帰還があっても理想出力が $V_{OM}$ を超えれば頭打ちになり、2 つの入力は等しくなくなります。式を書く前に、帰還が反転入力へ戻っているか、$|v_o^{ideal}|\\le V_{OM}$ か、入力同相電圧が範囲内かを確認しましょう。',
        ko: '정귀환이나 개루프에서는 출력이 두 상태뿐이라 가상 단락이 전혀 성립하지 않습니다. 부귀환이 있어도 이상 출력이 $V_{OM}$을 넘으면 이미 잘려 두 입력이 같지 않습니다. 식을 쓰기 전에 귀환이 반전 입력으로 돌아오는지, $|v_o^{ideal}|\\le V_{OM}$인지, 입력 동상 전압이 범위 안인지 확인하세요.',
      },
    },
    {
      title: { zh: '把“虚短”当成输入脚短接、“虚断”当成断路', en: 'Mistaking virtual short for a physical short and virtual open for an open circuit', ja: '仮想短絡を入力ピンの短絡、仮想開放を断線と取り違える', ko: '가상 단락을 입력 핀 단락으로, 가상 개방을 단선으로 오해한다' },
      text: {
        zh: '两输入脚是独立节点，只是被负反馈维持在几乎相同的电位，不能把它们连成一条线；同时“虚断”只表示流入运放输入脚的电流为零，外部反馈支路 $R_f$、$R_1$ 中仍有电流，列 KCL 时必须保留这些电流。',
        en: 'The two input pins are separate nodes held at nearly equal potential by feedback; you may not merge them into one wire. Likewise, “virtual open” only means zero current enters the op-amp pins — external branches such as $R_f$ and $R_1$ still carry current, and KCL must keep them.',
        ja: '2 つの入力ピンは別々のノードで、負帰還によって電位がほぼ等しく保たれているだけです。1 本の線にまとめてはいけません。また「仮想開放」はオペアンプの入力ピンへ流れる電流がゼロというだけで、外部の $R_f$ や $R_1$ には電流が流れており、KCL ではそれらを残す必要があります。',
        ko: '두 입력 핀은 별개의 노드이며 부귀환으로 전위만 거의 같게 유지될 뿐입니다. 하나의 선으로 합치면 안 됩니다. 또한 ‘가상 개방’은 연산증폭기 입력 핀으로 들어가는 전류가 0이라는 뜻일 뿐이고, 외부 $R_f$, $R_1$ 가지에는 전류가 흐르므로 KCL에서 이들을 남겨야 합니다.',
      },
    },
    {
      title: { zh: '忽视 LM358 不是轨到轨、单双电源处理不当', en: 'Forgetting that the LM358 is not rail-to-rail or mishandling single supplies', ja: 'LM358 がレールツーレールでないことや単電源の扱いを誤る', ko: 'LM358이 레일 투 레일이 아님을 잊거나 단일 전원을 잘못 다룬다' },
      text: {
        zh: 'LM358 的输入共模范围含负电源轨但不含正轨（上限 $V_+-1.5$ V），输出高电平也最多到 $V_+-1.5$ V；单电源放大交流信号时要用电阻分压建立“虚地”偏置（如 $V_{CC}/2$）并加隔直电容，否则负半周会被削掉。需要接近电源轨时选轨到轨运放（如 MCP6002、LMV358）。',
        en: 'The LM358 common-mode range includes the negative rail but not the positive one (ceiling $V_+-1.5$ V), and its high output swing also stops near $V_+-1.5$ V. For AC signals on a single supply, bias the reference to a mid-rail “virtual ground” (for example $V_{CC}/2$) with a divider and use coupling capacitors, or the negative half-cycles clip. Choose rail-to-rail parts (MCP6002, LMV358) when the full swing is needed.',
        ja: 'LM358 の同相入力範囲は負側レールを含みますが正側は含まず（上限 $V_+-1.5$ V）、High 側の出力も $V_+-1.5$ V 付近で頭打ちです。単電源で交流信号を増幅するときは、抵抗分圧で中間電位（例：$V_{CC}/2$）の「仮想接地」を作り、結合コンデンサで直流を切り離さないと負の半周期が削れます。電源レール近くまで必要ならレールツーレール形（MCP6002、LMV358 など）を選びます。',
        ko: 'LM358의 동상 입력 범위는 음의 레일은 포함하지만 양의 레일은 포함하지 않으며(상한 $V_+-1.5$ V), 하이 출력도 $V_+-1.5$ V 부근에서 제한됩니다. 단일 전원으로 교류 신호를 증폭할 때는 저항 분압으로 중간 전위(예: $V_{CC}/2$)의 ‘가상 접지’ 바이어스를 만들고 결합 커패시터로 직류를 분리해야 음의 반주기가 잘리지 않습니다. 전원 레일 가까이까지 필요하면 레일 투 레일 소자(MCP6002, LMV358)를 고르세요.',
      },
    },
    {
      title: { zh: '以为理想公式无条件成立，忽略 GBP、压摆率与失调', en: 'Assuming ideal formulas hold at any frequency and ignoring GBP, slew rate, and offset', ja: '理想式が常に成立すると考え、GBP・スルーレート・オフセットを無視する', ko: '이상 공식이 항상 성립한다고 보고 GBP, 슬루율, 오프셋을 무시한다' },
      text: {
        zh: '高增益或高频时可用带宽约 $GBP/|A_v|$，大信号还受 $2\\pi fV_{pk}\\le SR$ 限制，超限时波形失真甚至变成三角波；积分器若无直流泄放电阻，失调会使输出慢慢饱和。直流精度上，失调按噪声增益被放大，偏置电流流过不匹配电阻也会产生误差，必要时加平衡电阻或选低失调运放。',
        en: 'At high gain or high frequency the usable bandwidth is only about $GBP/|A_v|$, and large signals must satisfy $2\\pi fV_{pk}\\le SR$; beyond that the waveform distorts into a triangle. An integrator without a DC bleed resistor drifts into saturation because of offset. For DC accuracy, offset is amplified by the noise gain and bias current creates errors across unmatched resistors, so add a balancing resistor or choose a low-offset op-amp as needed.',
        ja: '高利得や高周波では使える帯域幅は約 $GBP/|A_v|$ にすぎず、大信号では $2\\pi fV_{pk}\\le SR$ も満たす必要があります。超えると波形が歪み、三角波に近づきます。積分器は直流逃がし抵抗がないとオフセットで徐々に飽和します。直流精度ではオフセットが雑音利得倍に増え、バイアス電流も抵抗の不一致で誤差を生むため、平衡抵抗や低オフセット品の選択が必要です。',
        ko: '고이득이나 고주파에서는 쓸 수 있는 대역폭이 약 $GBP/|A_v|$에 불과하고, 큰 신호는 $2\\pi fV_{pk}\\le SR$도 만족해야 합니다. 이를 넘으면 파형이 왜곡되어 삼각파에 가까워집니다. 적분기는 직류 방전 저항이 없으면 오프셋 때문에 서서히 포화됩니다. 직류 정밀도에서는 오프셋이 잡음 이득만큼 커지고 바이어스 전류도 저항 불일치에서 오차를 만들므로 평형 저항이나 저오프셋 소자를 선택해야 합니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '先判工作区：负反馈且 $|v_o|<V_{OM}$ → 虚短 $v_P\\approx v_N$＋虚断 $i_P\\approx i_N\\approx0$；开环/正反馈/已饱和 → 输出 $\\pm V_{OM}$，虚短失效。',
      '反相 $v_o=-R_f v_i/R_1$（$R_i=R_1$，虚地）；同相 $v_o=(1+R_f/R_1)v_i$（$R_i\\approx\\infty$）；跟随器 $v_o=v_i$。',
      '求和 $v_o=-R_f\\sum v_{ik}/R_k$；差分 $v_o=(R_f/R_1)(v_{i2}-v_{i1})$（$R_1=R_2$、$R_f=R_3$）；积分 $v_o=-\\frac{1}{RC}\\int v_i dt+v_o(0)$；微分 $v_o=-RC\\,dv_i/dt$。',
      '多级运放题逐级写表达式并注意时间常数与初始电压；最后检查输出是否超过 $\\pm V_{OM}$，并记得 $|A_v|\\cdot f_{3dB}\\approx GBP$、$2\\pi fV_{pk}\\le SR$。',
    ],
    en: [
      'Decide the region first: negative feedback with $|v_o|<V_{OM}$ gives virtual short $v_P\\approx v_N$ plus virtual open $i_P\\approx i_N\\approx0$; open loop, positive feedback, or saturation gives $v_o=\\pm V_{OM}$ and no virtual short.',
      'Inverting: $v_o=-R_f v_i/R_1$ ($R_i=R_1$, virtual ground); non-inverting: $v_o=(1+R_f/R_1)v_i$ ($R_i\\approx\\infty$); follower: $v_o=v_i$.',
      'Summing: $v_o=-R_f\\sum v_{ik}/R_k$; difference: $v_o=(R_f/R_1)(v_{i2}-v_{i1})$ when $R_1=R_2$, $R_f=R_3$; integrator: $v_o=-\\frac{1}{RC}\\int v_i dt+v_o(0)$; differentiator: $v_o=-RC\\,dv_i/dt$.',
      'For multi-stage op-amp problems, write each stage in order and track time constants and initial voltages; finally check whether the output exceeds $\\pm V_{OM}$, and remember $|A_v|\\cdot f_{3dB}\\approx GBP$ and $2\\pi fV_{pk}\\le SR$.',
    ],
    ja: [
      'まず動作領域を判定：負帰還で $|v_o|<V_{OM}$ なら仮想短絡 $v_P\\approx v_N$ と仮想開放 $i_P\\approx i_N\\approx0$。開ループ・正帰還・飽和なら出力は $\\pm V_{OM}$ で仮想短絡は成り立ちません。',
      '反転：$v_o=-R_f v_i/R_1$（$R_i=R_1$、仮想接地）。非反転：$v_o=(1+R_f/R_1)v_i$（$R_i\\approx\\infty$）。フォロワ：$v_o=v_i$。',
      '加算：$v_o=-R_f\\sum v_{ik}/R_k$。差動：$v_o=(R_f/R_1)(v_{i2}-v_{i1})$（$R_1=R_2$、$R_f=R_3$）。積分：$v_o=-\\frac{1}{RC}\\int v_i dt+v_o(0)$。微分：$v_o=-RC\\,dv_i/dt$。',
      '多段オペアンプ問題は段ごとに式を書き、時定数と初期電圧に注意します。最後に出力が $\\pm V_{OM}$ を超えないか確認し、$|A_v|\\cdot f_{3dB}\\approx GBP$ と $2\\pi fV_{pk}\\le SR$ も忘れずに。',
    ],
    ko: [
      '동작 영역을 먼저 판정하세요. 부귀환이고 $|v_o|<V_{OM}$이면 가상 단락 $v_P\\approx v_N$과 가상 개방 $i_P\\approx i_N\\approx0$이 성립하고, 개루프·정귀환·포화이면 출력은 $\\pm V_{OM}$이며 가상 단락이 깨집니다.',
      '반전: $v_o=-R_f v_i/R_1$($R_i=R_1$, 가상 접지); 비반전: $v_o=(1+R_f/R_1)v_i$($R_i\\approx\\infty$); 팔로워: $v_o=v_i$.',
      '가산: $v_o=-R_f\\sum v_{ik}/R_k$; 차동: $v_o=(R_f/R_1)(v_{i2}-v_{i1})$($R_1=R_2$, $R_f=R_3$); 적분: $v_o=-\\frac{1}{RC}\\int v_i dt+v_o(0)$; 미분: $v_o=-RC\\,dv_i/dt$.',
      '다단 연산증폭기 문제는 단별로 식을 쓰고 시정수와 초기 전압을 챙기세요. 마지막에 출력이 $\\pm V_{OM}$을 넘지 않는지 확인하고 $|A_v|\\cdot f_{3dB}\\approx GBP$, $2\\pi fV_{pk}\\le SR$도 기억하세요.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '反相比例电路 $R_1=10$ kΩ、$R_f=47$ kΩ，输入 $v_i=1.0$ V，电源 $\\pm12$ V 且输出未饱和，则输出电压约为？',
        en: 'An inverting amplifier has $R_1=10$ kΩ and $R_f=47$ kΩ with $v_i=1.0$ V on $\\pm12$ V supplies, and the output is not saturated. The output voltage is about:',
        ja: '反転増幅回路で $R_1=10$ kΩ、$R_f=47$ kΩ、入力 $v_i=1.0$ V、電源 $\\pm12$ V で出力が飽和していないとき、出力電圧はおよそ？',
        ko: '반전 증폭기에서 $R_1=10$ kΩ, $R_f=47$ kΩ, 입력 $v_i=1.0$ V, 전원 $\\pm12$ V이고 출력이 포화되지 않았을 때 출력 전압은 약 얼마일까요?',
      },
      options: {
        zh: ['−0.21 V', '+4.7 V', '−4.7 V', '−5.7 V'],
        en: ['−0.21 V', '+4.7 V', '−4.7 V', '−5.7 V'],
        ja: ['−0.21 V', '+4.7 V', '−4.7 V', '−5.7 V'],
        ko: ['−0.21 V', '+4.7 V', '−4.7 V', '−5.7 V'],
      },
      answer: 2,
      explain: {
        zh: '反相比例 $v_o=-(R_f/R_1)v_i=-(47/10)\\times1.0=-4.7$ V，在 $\\pm12$ V 电源的线性范围内。+4.7 V 漏了反相负号；−0.21 V 把比值写反成 $R_1/R_f$；−5.7 V 误用了同相公式 $1+R_f/R_1=5.7$。',
        en: 'Inverting gain: $v_o=-(R_f/R_1)v_i=-(47/10)\\times1.0=-4.7$ V, inside the linear range of $\\pm12$ V supplies. +4.7 V drops the inversion sign; −0.21 V inverts the ratio to $R_1/R_f$; −5.7 V wrongly uses the non-inverting factor $1+R_f/R_1=5.7$.',
        ja: '反転利得より $v_o=-(R_f/R_1)v_i=-(47/10)\\times1.0=-4.7$ V で、$\\pm12$ V 電源の線形範囲内です。+4.7 V は反転のマイナス符号を落としたもの、−0.21 V は比を $R_1/R_f$ と逆にしたもの、−5.7 V は非反転の式 $1+R_f/R_1=5.7$ を誤用したものです。',
        ko: '반전 이득에 따라 $v_o=-(R_f/R_1)v_i=-(47/10)\\times1.0=-4.7$ V이며 $\\pm12$ V 전원의 선형 범위 안입니다. +4.7 V는 반전의 음의 부호를 빠뜨린 것, −0.21 V는 비를 $R_1/R_f$로 뒤집은 것, −5.7 V는 비반전 공식 $1+R_f/R_1=5.7$을 잘못 쓴 것입니다.',
      },
    },
    {
      question: {
        zh: '同相比例电路 $R_1=10$ kΩ、$R_f=47$ kΩ，输入 $v_i=-2.0$ V。若运放用 $\\pm12$ V 供电、输出最大幅度 $V_{OM}\\approx10.5$ V，则输出约为？',
        en: 'A non-inverting amplifier has $R_1=10$ kΩ and $R_f=47$ kΩ with $v_i=-2.0$ V. On $\\pm12$ V supplies with maximum output swing $V_{OM}\\approx10.5$ V, the output is about:',
        ja: '非反転増幅回路で $R_1=10$ kΩ、$R_f=47$ kΩ、入力 $v_i=-2.0$ V のとき、$\\pm12$ V 電源で最大出力振幅 $V_{OM}\\approx10.5$ V なら出力はおよそ？',
        ko: '비반전 증폭기에서 $R_1=10$ kΩ, $R_f=47$ kΩ, 입력 $v_i=-2.0$ V입니다. $\\pm12$ V 전원에 최대 출력 진폭 $V_{OM}\\approx10.5$ V이면 출력은 약 얼마일까요?',
      },
      options: {
        zh: ['约 −11.4 V，线性输出', '约 −10.5 V，已饱和，虚短失效', '0 V', '−12 V，正好到负电源轨'],
        en: ['About −11.4 V, linear', 'About −10.5 V, saturated, virtual short lost', '0 V', '−12 V, exactly at the negative rail'],
        ja: ['約 −11.4 V で線形出力', '約 −10.5 V で飽和し、仮想短絡が崩れる', '0 V', '−12 V でちょうど負の電源レール'],
        ko: ['약 −11.4 V, 선형 출력', '약 −10.5 V, 포화되어 가상 단락 붕괴', '0 V', '−12 V, 정확히 음의 전원 레일'],
      },
      answer: 1,
      explain: {
        zh: '先算理想输出 $v_o=(1+47/10)\\times(-2.0)=-11.4$ V，超过 $V_{OM}\\approx10.5$ V，所以运放输出饱和在约 −10.5 V，此时 $v_P\\ne v_N$，虚短失效。−11.4 V 是忽略限幅的理想值；−12 V 错在以为能到电源轨（LM358 类运放有饱和压降）。',
        en: 'The ideal output is $v_o=(1+47/10)\\times(-2.0)=-11.4$ V, beyond $V_{OM}\\approx10.5$ V, so the op-amp saturates near −10.5 V; now $v_P\\ne v_N$ and the virtual short fails. −11.4 V is the ideal value that ignores clipping; −12 V wrongly assumes rail-to-rail swing (an LM358-style stage has saturation headroom).',
        ja: '理想出力は $v_o=(1+47/10)\\times(-2.0)=-11.4$ V ですが $V_{OM}\\approx10.5$ V を超えるため、オペアンプは約 −10.5 V で飽和し、$v_P\\ne v_N$ となって仮想短絡が崩れます。−11.4 V は頭打ちを無視した理想値、−12 V はレールまで振れると誤解した値です（LM358 形は飽和余裕があります）。',
        ko: '이상 출력은 $v_o=(1+47/10)\\times(-2.0)=-11.4$ V이지만 $V_{OM}\\approx10.5$ V를 넘으므로 연산증폭기는 약 −10.5 V에서 포화되고 $v_P\\ne v_N$이 되어 가상 단락이 깨집니다. −11.4 V는 제한을 무시한 이상값이고, −12 V는 레일까지 흔들린다고 오해한 값입니다(LM358형은 포화 여유가 있음).',
      },
    },
    {
      question: {
        zh: '关于虚短（$v_P\\approx v_N$），下列说法正确的是？',
        en: 'Which statement about the virtual short ($v_P\\approx v_N$) is correct?',
        ja: '仮想短絡（$v_P\\approx v_N$）について正しい説明はどれ？',
        ko: '가상 단락($v_P\\approx v_N$)에 대한 설명으로 옳은 것은?',
      },
      options: {
        zh: ['只在负反馈且输出未饱和时成立，两输入端并未真正短接', '只要运放通电，无论有无反馈 $v_P$ 都等于 $v_N$', '虚短意味着两输入端之间可以流过任意电流', '输出饱和到电源轨时虚短依然成立，只是输出被限幅'],
        en: ['It holds only with negative feedback and an unsaturated output; the inputs are not physically shorted', 'Whenever the op-amp is powered, $v_P=v_N$ regardless of feedback', 'It means any current may flow between the two inputs', 'It still holds when the output saturates at a rail; only the output is clipped'],
        ja: ['負帰還があり出力が飽和していないときだけ成立し、2 つの入力は実際には短絡されていない', '電源が入っていれば帰還の有無にかかわらず常に $v_P=v_N$ である', '2 つの入力間にいくらでも電流を流してよいという意味である', '出力が電源レールで飽和しても仮想短絡は成立し、出力が頭打ちになるだけである'],
        ko: ['부귀환이 있고 출력이 포화되지 않았을 때만 성립하며 두 입력이 실제로 단락된 것은 아니다', '전원만 들어오면 귀환 여부와 관계없이 항상 $v_P=v_N$이다', '두 입력 사이에 아무리 큰 전류가 흘러도 된다는 뜻이다', '출력이 전원 레일에서 포화되어도 가상 단락은 그대로 성립하고 출력만 잘린다'],
      },
      answer: 0,
      explain: {
        zh: '虚短是“负反馈＋线性区”的结论：$A_{od}\\to\\infty$ 而 $v_O$ 有限，才迫使 $v_P-v_N\\to0$；输入脚仍是两个独立节点且几乎不取电流。开环、正反馈或输出饱和时 $v_P\\ne v_N$，所以其余选项分别错在忽略反馈条件、把虚短当物理短接、以及饱和时仍用虚短。',
        en: 'The virtual short follows from negative feedback plus linear operation: only because $A_{od}\\to\\infty$ while $v_O$ stays finite must $v_P-v_N\\to0$; the pins remain separate nodes that draw almost no current. With open loop, positive feedback, or saturation $v_P\\ne v_N$, so the other choices wrongly ignore the feedback condition, treat it as a physical short, or keep it valid during saturation.',
        ja: '仮想短絡は「負帰還＋線形領域」の結論です。$A_{od}\\to\\infty$ で $v_O$ が有限だからこそ $v_P-v_N\\to0$ になります。入力ピンは別々のノードで、ほとんど電流を取りません。開ループ・正帰還・飽和では $v_P\\ne v_N$ なので、他の選択肢は帰還条件を無視したり、物理的な短絡と誤解したり、飽和時にも成り立つとしたりしています。',
        ko: '가상 단락은 ‘부귀환 + 선형 영역’의 결론입니다. $A_{od}\\to\\infty$이고 $v_O$가 유한하기 때문에 $v_P-v_N\\to0$이 됩니다. 입력 핀은 여전히 별개의 노드이며 전류를 거의 끌어오지 않습니다. 개루프·정귀환·포화에서는 $v_P\\ne v_N$이므로 다른 선택지는 귀환 조건을 무시하거나, 물리적 단락으로 오해하거나, 포화 때도 성립한다고 본 것입니다.',
      },
    },
  ],
  related: ['bjt', 'mosfet', 'current-source', 'comparator', 'timer-555'],
  lab: { engine: 'opamp' },
  model3d: { kind: 'dip', label: 'LM358', pins: 8, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '模拟电子技术 · 第2章 运算放大器（2.1–2.4 集成运放、理想运放、基本线性电路）',
    '核心讲义 · 模电五、集成运放：线性运算与电压比较（5.1–5.2）',
    '核心讲义 · 模电四、反馈放大电路：判断组态与深度负反馈估算',
    '核心讲义 · 模电二、基本放大电路：从 Q 点到 Av、Ri、Ro',
    '模拟电子技术 · 第10章 信号处理与信号产生电路（10.8 非正弦信号产生电路）',
  ],
};

export default doc;
