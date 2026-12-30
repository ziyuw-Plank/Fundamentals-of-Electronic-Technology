import type { ComponentDoc } from '../../types';

const sevenSegment: ComponentDoc = {
  id: 'seven-segment',
  course: 'digital',
  category: 'combinational',
  chapter: 'digital-4',
  order: 41,
  level: 'beginner',
  name: { zh: '七段数码管', en: 'Seven-Segment Display', ja: '7 セグメント表示器', ko: '7세그먼트 표시기' },
  alias: { zh: '七段显示器 / 数码管 / 共阴与共阳数码管 / 74LS47 / 74LS48', en: '7-segment display / common-cathode & common-anode display / 74LS47 / 74LS48', ja: '7 セグメントディスプレイ / 共陰極・共陽極 / 74LS47 / 74LS48', ko: '7세그먼트 디스플레이 / 공통 음극·공통 양극 / 74LS47 / 74LS48' },
  symbol: 'seven-seg',
  tagline: {
    zh: '用七根发光的小横竖条，把 0–9 和几个字母拼给眼睛看。',
    en: 'Seven little glowing bars that spell out digits 0–9 and a few letters for human eyes.',
    ja: '7 本の発光バーで 0〜9 の数字やいくつかの文字を目の見える形にします。',
    ko: '일곱 개의 발광 막대로 0~9와 몇 가지 문자를 눈으로 보이게 표시합니다.',
  },
  analogy: {
    zh: '想象七根小灯管摆成一个“日”字形：上横 a、右上竖 b、右下竖 c、下横 d、左下竖 e、左上竖 f、中横 g，旁边再放一个小数点 dp。想让它是数字几，就点亮对应的灯管：例如“1”只亮右边上下两根（b、c），“8”七根全亮。共阴极像七根灯管共用一根地线，哪个灯管另一端给高电平（接正）哪个就亮；共阳极则像共用一根正电源线，哪个灯管另一端拉低（接地）哪个才亮。',
    en: 'Picture seven small light bars arranged like a figure eight: top bar a, upper-right b, lower-right c, bottom d, lower-left e, upper-left f, middle bar g, with a small decimal point dp beside them. To show a digit, light the matching bars: “1” uses only the two right-hand bars (b and c), while “8” lights all seven. In a common-cathode display the seven LEDs share one ground wire, so a segment lights when its other end is driven high; in a common-anode display they share one positive supply, so a segment lights when its other end is pulled low.',
    ja: '7 本の細い発光バーを「日」の字のように並べます。上横が a、右上縦が b、右下縦が c、下横が d、左下縦が e、左上縦が f、中横が g で、脇に小数点 dp があります。数字を出すには対応するバーを光らせます。「1」は右側の上下 2 本（b と c）だけ、「8」は 7 本すべてです。共陰極は 7 本が 1 本のグラウンド線を共有し、もう一方の端を High にすると点灯します。共陽極は 1 本の正電源線を共有し、もう一方の端を Low に引き下げると点灯します。',
    ko: '일곱 개의 작은 발광 막대를 ‘8’자 모양으로 배열한다고 생각해 보세요. 위 가로가 a, 오른쪽 위 세로가 b, 오른쪽 아래 세로가 c, 아래 가로가 d, 왼쪽 아래 세로가 e, 왼쪽 위 세로가 f, 가운데 가로가 g이고 옆에 작은 소수점 dp가 있습니다. 숫자를 표시하려면 해당 막대를 켜면 됩니다. ‘1’은 오른쪽 위아래 두 개(b, c)만, ‘8’은 일곱 개를 모두 켭니다. 공통 음극 표시기는 일곱 LED가 접지선 하나를 공유하므로 다른 쪽 끝을 하이로 구동하면 켜지고, 공통 양극 표시기는 양극 전원선 하나를 공유하므로 다른 쪽 끝을 로우로 당기면 켜집니다.',
  },
  overview: {
    zh: '七段数码管是把 7 个条形 LED（a～g）和 1 个小数点 LED（dp）封装在一起的数字显示器件，用来把 0～9 的二进制编码变成人眼能直接读出的数字。按公共端接法分为共阴极（各段 LED 阴极接在一起，段驱动高电平时点亮）和共阳极（各段阳极接在一起，段驱动低电平时点亮）两类。单片数码管可直接由单片机 I/O 加限流电阻驱动，而多位数码管系统通常由译码器芯片（如 74LS47、74LS48、74HC4511）把 4 位 BCD 码译成 a～g 的段码，或由单片机查表后以分时扫描方式驱动。它广泛用于数字钟、万用表、频率计、计数器、家电面板和工业仪表。关键提醒：LED 段必须串联限流电阻，而且共阴/共阳与译码器输出极性必须配套——74LS47 是低有效集电极开路输出，配共阳极；74LS48/74HC4511 是高有效输出，配共阴极。',
    en: 'A seven-segment display packages seven bar LEDs (a–g) and one decimal-point LED (dp) in a single digit-shaped housing, turning binary codes for 0–9 into digits people can read directly. By common terminal wiring there are two families: common cathode (all LED cathodes joined, a segment lights when driven high) and common anode (all LED anodes joined, a segment lights when driven low). A single digit can be driven straight from microcontroller pins through current-limiting resistors, while multi-digit systems usually use a decoder such as the 74LS47, 74LS48, or 74HC4511 to convert a 4-bit BCD code into segment drive, or a microcontroller lookup table with time-multiplexed scanning. You meet these displays in digital clocks, multimeters, frequency counters, event counters, appliance panels, and industrial meters. The key cautions: every LED segment needs a series current-limiting resistor, and the display polarity must match the driver — the 74LS47 has active-low open-collector outputs for common-anode displays, whereas the 74LS48 and 74HC4511 have active-high outputs for common-cathode displays.',
    ja: '7 セグメント表示器は、7 本のバー LED（a〜g）と小数点用 LED（dp）を 1 文字分のケースに収めた表示部品で、0〜9 の 2 進コードを人が直接読める数字に変えます。共通端子の接続で 2 種類あり、共陰極は各 LED の陰極を共通にしてセグメントを High で点灯させ、共陽極は各 LED の陽極を共通にして Low で点灯させます。1 桁ならマイコンの I/O から電流制限抵抗を介して直接駆動できますが、複数桁では 74LS47・74LS48・74HC4511 などのデコーダで 4 ビット BCD コードを a〜g の点灯信号に変えるか、マイコンがルックアップテーブルを引いて時分割走査で駆動します。ディジタル時計、テスター、周波数カウンタ、計数器、家電のパネル、産業用メーターなどで広く使われています。注意点は、各 LED セグメントに電流制限抵抗を直列に入れること、そして表示器の極性とドライバの出力極性を合わせることです。74LS47 は低アクティブのオープンコレクタ出力で共陽極用、74LS48 と 74HC4511 は高アクティブ出力で共陰極用です。',
    ko: '7세그먼트 표시기는 막대형 LED 일곱 개(a~g)와 소수점 LED 하나(dp)를 한 자리 모양의 케이스에 담은 표시 소자로, 0~9의 2진 코드를 사람이 바로 읽을 수 있는 숫자로 바꿉니다. 공통 단자 연결 방식에 따라 공통 음극형(각 LED의 음극을 묶어 세그먼트를 하이로 구동하면 켜짐)과 공통 양극형(각 LED의 양극을 묶어 로우로 구동하면 켜짐)으로 나뉩니다. 한 자리는 마이크로컨트롤러 I/O에 전류 제한 저항을 달아 바로 구동할 수 있고, 여러 자리 시스템은 보통 74LS47, 74LS48, 74HC4511 같은 디코더로 4비트 BCD 코드를 a~g 세그먼트 구동 신호로 바꾸거나, 마이크로컨트롤러가 표를 조회해 시분할 스캐닝으로 구동합니다. 디지털 시계, 멀티미터, 주파수 카운터, 계수기, 가전 패널, 산업용 계측기에 폭넓게 쓰입니다. 핵심 주의점은 모든 LED 세그먼트에 직렬 전류 제한 저항이 필요하다는 것과, 표시기의 극성과 구동기 출력 극성이 맞아야 한다는 것입니다. 74LS47은 로우 액티브 오픈 컬렉터 출력으로 공통 양극용이고, 74LS48과 74HC4511은 하이 액티브 출력으로 공통 음극용입니다.',
  },
  principle: [
    {
      title: { zh: '① 段布局与共阴/共阳：先弄清哪一端是公共端', en: '① Segment layout and common cathode vs common anode', ja: '① セグメント配置と共陰極・共陽極：共通端はどちらか', ko: '① 세그먼트 배치와 공통 음극·공통 양극: 어느 쪽이 공통 단자인가' },
      text: {
        zh: '把数码管想成“8”字形：上横 a、右上竖 b、右下竖 c、下横 d、左下竖 e、左上竖 f、中横 g，右下角再加小数点 dp，一共 8 个 LED，但通常把 a～g 称为七段。共阴极数码管把所有 LED 的阴极连到公共引脚 COM，使用时 COM 接地，哪一段的阳极（段引脚）给高电平并有限流，哪一段就亮；共阳极则把全部阳极接 COM 并接正电源，哪一段的阴极被拉低，哪一段就亮。所以同样是“点亮”，共阴是段引脚输出 1（高有效），共阳是段引脚输出 0（低有效）。例如要显示“1”，共阴极就把 b、c 两段驱动为高（其余为低），共阳极则把 b、c 两段拉低（其余为高）。',
        en: 'Think of the display as a figure eight: top bar a, upper-right b, lower-right c, bottom d, lower-left e, upper-left f, middle g, plus a decimal point dp at the lower right — eight LEDs in all, though a–g are called the seven segments. In a common-cathode display all LED cathodes join at the common pin COM, which is grounded, and any segment lights when its anode pin is driven high through a current limit; in a common-anode display all anodes join COM at the positive supply, and a segment lights when its cathode pin is pulled low. So “on” means logic 1 on the segment pin for common cathode (active high) and logic 0 for common anode (active low). To show “1”, for example, drive b and c high (all others low) on a common-cathode part, or pull b and c low (all others high) on a common-anode part.',
        ja: '表示器を「8」の字だと考えると、上横 a、右上縦 b、右下縦 c、下横 d、左下縦 e、左上縦 f、中横 g、さらに右下に小数点 dp があり、LED は全部で 8 個、a〜g を 7 セグメントと呼びます。共陰極ではすべての LED の陰極が共通ピン COM に集まり、COM をグラウンドに接続します。セグメントの陽極ピンを電流制限付きで High に駆動したものが点灯します。共陽極ではすべての陽極が COM に集まって正電源に接続され、陰極ピンを Low に引き下げたセグメントが点灯します。つまり点灯は、共陰極ではセグメントピンが 1（高アクティブ）、共陽極では 0（低アクティブ）です。例えば「1」を出すには、共陰極なら b と c を High（他は Low）、共陽極なら b と c を Low（他は High）にします。',
        ko: '표시기를 ‘8’자 모양이라고 생각하면 위 가로 a, 오른쪽 위 세로 b, 오른쪽 아래 세로 c, 아래 가로 d, 왼쪽 아래 세로 e, 왼쪽 위 세로 f, 가운데 가로 g가 있고 오른쪽 아래에 소수점 dp가 더해져 LED는 모두 8개이지만 a~g를 7세그먼트라 부릅니다. 공통 음극형은 모든 LED의 음극이 공통 핀 COM에 모여 COM을 접지에 연결하고, 세그먼트의 양극 핀을 전류 제한과 함께 하이로 구동하면 그 세그먼트가 켜집니다. 공통 양극형은 모든 양극이 COM에 모여 양극 전원에 연결되고, 음극 핀을 로우로 당긴 세그먼트가 켜집니다. 즉 ‘켜짐’은 공통 음극에서는 세그먼트 핀이 1(하이 액티브), 공통 양극에서는 0(로우 액티브)입니다. 예를 들어 ‘1’을 표시하려면 공통 음극은 b, c를 하이(나머지는 로우)로, 공통 양극은 b, c를 로우(나머지는 하이)로 구동합니다.',
      },
    },
    {
      title: { zh: '② 数字 0–9 的段码表：每个数字由哪几段组成', en: '② Segment maps for 0–9: which bars make each digit', ja: '② 0〜9 のセグメント対応表：各数字を構成するバー', ko: '② 0~9 세그먼트 표: 각 숫자를 이루는 막대' },
      text: {
        zh: '把每个数字需要点亮的段列出来，就是段码表：0 亮 a b c d e f（g 灭）；1 亮 b c；2 亮 a b d e g；3 亮 a b c d g；4 亮 b c f g；5 亮 a c d f g；6 亮 a c d e f g；7 亮 a b c；8 亮 a b c d e f g（全亮）；9 亮 a b c d f g。小数点 dp 独立控制，例如显示“3.”时在 3 的段码上再点亮 dp。注意 74LS47/74LS48/74HC4511 的译码表中，6 不带右上竖 b、9 不带左下竖 e（没有“尾巴”）；有些直接驱动的场合会点亮尾巴把 6、9 区分得更清楚，但用这些译码器时以芯片真值表为准。若把段码按高位到低位排成 a b c d e f g，则 0 为 1111110、1 为 0110000、8 为 1111111（高有效时）。',
        en: 'Listing the bars each digit needs gives the segment map: 0 lights a b c d e f (g off); 1 lights b c; 2 lights a b d e g; 3 lights a b c d g; 4 lights b c f g; 5 lights a c d f g; 6 lights a c d e f g; 7 lights a b c; 8 lights a b c d e f g (all on); 9 lights a b c d f g. The decimal point dp is controlled separately — to show “3.” you add dp to the pattern for 3. Note that in the 74LS47/74LS48/74HC4511 decoders, 6 has no upper-right bar b and 9 has no lower-left bar e (no “tails”); some directly driven displays add tails to distinguish 6 and 9 better, but with these decoders the chip truth table rules. Ordering the bits as a b c d e f g from high to low, 0 is 1111110, 1 is 0110000, and 8 is 1111111 when active high.',
        ja: '各数字で点灯させるバーを並べたものがセグメント対応表です。0 は a b c d e f（g は消灯）、1 は b c、2 は a b d e g、3 は a b c d g、4 は b c f g、5 は a c d f g、6 は a c d e f g、7 は a b c、8 は a b c d e f g（全点灯）、9 は a b c d f g です。小数点 dp は独立に制御し、「3.」なら 3 のパターンに dp を加えます。74LS47・74LS48・74HC4511 の真理値表では、6 は右上縦 b を点けず、9 は左下縦 e を点けません（「ひげ」なし）。直接駆動の一部では 6 と 9 を区別しやすくするためにひげを点けますが、これらのデコーダではチップの真理値表に従います。ビットを上位から a b c d e f g の順にすると、高アクティブでは 0 が 1111110、1 が 0110000、8 が 1111111 です。',
        ko: '각 숫자에서 켜야 하는 막대를 나열한 것이 세그먼트 표입니다. 0은 a b c d e f(g는 꺼짐), 1은 b c, 2는 a b d e g, 3은 a b c d g, 4는 b c f g, 5는 a c d f g, 6은 a c d e f g, 7은 a b c, 8은 a b c d e f g(전부 켜짐), 9는 a b c d f g입니다. 소수점 dp는 따로 제어하므로 ‘3.’을 표시하려면 3의 패턴에 dp를 더합니다. 74LS47·74LS48·74HC4511의 진리표에서는 6에 오른쪽 위 세로 b가 없고 9에 왼쪽 아래 세로 e가 없습니다(꼬리 없음). 직접 구동하는 일부 회로에서는 6과 9를 더 분명히 구분하려 꼬리를 켜기도 하지만, 이 디코더들을 쓸 때는 칩의 진리표를 따릅니다. 비트를 위에서부터 a b c d e f g 순으로 놓으면 하이 액티브에서 0은 1111110, 1은 0110000, 8은 1111111입니다.',
      },
    },
    {
      title: { zh: '③ 限流电阻：为什么不能把 LED 段直接接到 5 V', en: '③ Current limiting: why a segment must not touch 5 V directly', ja: '③ 電流制限抵抗：LED を 5 V に直結できない理由', ko: '③ 전류 제한 저항: LED 세그먼트를 5 V에 바로 연결하면 안 되는 이유' },
      text: {
        zh: '每一段都是一只 LED，导通后两端电压几乎固定在正向压降 $V_F$（红色约 1.8～2.2 V，蓝/白约 2.8～3.4 V）。若把 5 V 直接加在 LED 上，多出来的电压没有元件承担，电流会急剧增大而烧坏 LED 或单片机引脚，所以每段必须串联限流电阻 $R$。公式是 $R=(V_S-V_F-V_{drop})/I_F$，$V_{drop}$ 为驱动端压降：例如用 5 V 供电、红色段 $V_F\\approx 2.0$ V、希望每段 8 mA，共阴极由 I/O 驱动时高电平压降约 0.2～0.5 V，取 0.2 V 得 $R=(5-2.0-0.2)/0.008\\approx 350\\ \\Omega$，实际选 330 Ω 或 390 Ω 标称值。单片机单个引脚通常只能承受约 20 mA、整片芯片总电流也有限，所以多位显示要加三极管阵列（如 ULN2003）或专用驱动/译码器，而不是让所有段电流都从 I/O 引脚流出。',
        en: 'Each segment is an LED whose voltage is nearly fixed at its forward drop $V_F$ once conducting (about 1.8–2.2 V for red, 2.8–3.4 V for blue/white). Applying 5 V directly leaves no component to absorb the excess, so current shoots up and destroys the LED or the microcontroller pin; every segment therefore needs a series resistor $R$. The formula is $R = (V_S - V_F - V_{drop}) / I_F$, where $V_{drop}$ is the driver’s on-state drop: with a 5 V supply, a red segment at $V_F \\approx 2.0$ V, and a target of 8 mA per segment, an I/O pin driving high in a common-cathode circuit drops roughly 0.2–0.5 V; taking 0.2 V gives $R = (5 - 2.0 - 0.2)/0.008 \\approx 350\\ \\Omega$, so pick a standard 330 Ω or 390 Ω. A microcontroller pin usually handles only about 20 mA and the whole chip has a total current limit, so multi-digit displays use transistor arrays such as the ULN2003 or dedicated drivers and decoders instead of sourcing every segment current from I/O pins.',
        ja: '各セグメントは 1 個の LED で、導通すると両端電圧は順方向電圧 $V_F$（赤で約 1.8〜2.2 V、青・白で約 2.8〜3.4 V）にほぼ固定されます。5 V を直接かけると余分な電圧を受ける部品がなく、電流が急増して LED やマイコンのピンを壊します。そこで各セグメントに電流制限抵抗 $R$ を直列に入れます。式は $R=(V_S-V_F-V_{drop})/I_F$ で、$V_{drop}$ は駆動側の電圧降下です。例えば 5 V 電源、赤の $V_F\\approx 2.0$ V、各セグメント 8 mA とし、共陰極で I/O が High を出すときの電圧降下を約 0.2〜0.5 V とすると、0.2 V として $R=(5-2.0-0.2)/0.008\\approx 350\\ \\Omega$、実際は 330 Ω か 390 Ω の標準値を使います。マイコンの 1 ピンは通常 20 mA 程度までで、チップ全体の合計電流にも制限があるため、複数桁では全セグメント電流を I/O から流さず、ULN2003 などのトランジスタアレイや専用ドライバ・デコーダを使います。',
        ko: '각 세그먼트는 LED 한 개이며, 도통하면 양단 전압이 순방향 전압 $V_F$(빨강 약 1.8~2.2 V, 파랑·흰색 약 2.8~3.4 V)에 거의 고정됩니다. 5 V를 바로 걸면 남는 전압을 맡아 줄 부품이 없어 전류가 급증하고 LED나 마이크로컨트롤러 핀이 망가집니다. 그래서 각 세그먼트에 전류 제한 저항 $R$을 직렬로 넣습니다. 식은 $R=(V_S-V_F-V_{drop})/I_F$이고, $V_{drop}$은 구동측 전압 강하입니다. 예를 들어 5 V 전원, 빨간 세그먼트 $V_F\\approx 2.0$ V, 세그먼트당 8 mA를 원하고, 공통 음극에서 I/O가 하이를 출력할 때 전압 강하가 약 0.2~0.5 V이므로 0.2 V를 적용하면 $R=(5-2.0-0.2)/0.008\\approx 350\\ \\Omega$이고, 실제로는 330 Ω이나 390 Ω 표준값을 씁니다. 마이크로컨트롤러 한 핀은 보통 20 mA 정도만 견디고 칩 전체 총전류에도 한도가 있으므로, 여러 자리 표시기에는 모든 세그먼트 전류를 I/O에서 흘리지 말고 ULN2003 같은 트랜지스터 어레이 또는 전용 구동기·디코더를 씁니다.',
      },
    },
    {
      title: { zh: '④ 译码器 74LS47/74LS48：把 4 位 BCD 变成段驱动', en: '④ Decoders 74LS47/74LS48: turning 4-bit BCD into segment drive', ja: '④ デコーダ 74LS47・74LS48：4 ビット BCD をセグメント駆動に変換', ko: '④ 디코더 74LS47·74LS48: 4비트 BCD를 세그먼트 구동으로 변환' },
      text: {
        zh: '如果每位都用 8 根 I/O 线直接驱动，4 位数字就要 32 根线；用译码器只需 4 根 BCD 输入线（D、C、B、A，D 为最高位、A 为最低位）。74LS47 与 74LS48 的功能表相同：输入 0000～1001 时按 0～9 的段码输出，输入 1010～1110 这 5 个无效 BCD 码时输出非消隐的杂码，1111 则使七段全灭；74HC4511 等带消隐功能的译码器会把 1010～1111 这 6 个码全部消隐。二者的区别在输出级：74LS47 是低有效集电极开路（OC）输出，段亮时输出低电平灌电流，专门驱动共阳极数码管（段电流从 +5 V 经电阻、LED 流入芯片引脚）；74LS48 是高有效输出并带内部约 2 kΩ 上拉电阻，驱动共阴极数码管（段电流从芯片流出，经 LED、电阻到地）。例如输入 D C B A = 0111（7）时，译码器让 a、b、c 亮，d～g 灭；若输入 1010，74LS47/48 输出杂码（74HC4511 则 a～g 全灭）。74LS47/48 还有三个控制端：LT′（试灯，低有效，拉低时七段全亮，用于检查坏段）、BI/RBO′（灭灯输入/动态灭零输出）和 RBI′（动态灭零输入，用于多位数中隐藏无意义的前导零）；CMOS 的 74HC4511 也是高有效 BCD-七段译码器，另有锁存使能 LE 与消隐 BL′。',
        en: 'Driving each digit directly takes eight I/O lines, so four digits would need 32 lines; a decoder needs only four BCD inputs (D, C, B, A, with D the MSB and A the LSB). The 74LS47 and 74LS48 share the same code table: inputs 0000–1001 produce the patterns for 0–9, the five invalid BCD codes 1010–1110 produce non-blank garbage patterns while 1111 turns all segments off, and a blanking decoder such as the 74HC4511 blanks all six codes 1010–1111. They differ at the outputs: the 74LS47 has active-low open-collector outputs that sink current when a segment is on, made for common-anode displays (current flows from +5 V through resistor and LED into the chip pin); the 74LS48 has active-high outputs with internal pull-ups of about 2 kΩ, made for common-cathode displays (current flows out of the chip through the LED and resistor to ground). For example, with D C B A = 0111 (7) the decoder turns on a, b, c and leaves d–g off; with 1010 the 74LS47/48 outputs a non-blank pattern, whereas the 74HC4511 blanks all segments. Both chips have three control pins: LT′ (lamp test, active low, forces all segments on to check for dead LEDs), BI/RBO′ (blanking input / ripple-blanking output), and RBI′ (ripple-blanking input, used to hide meaningless leading zeros in multi-digit readouts). The CMOS 74HC4511 is also an active-high BCD-to-seven-segment decoder, with latch enable LE and blanking BL′.',
        ja: '各桁を直接駆動すると 8 本の I/O 線が必要で、4 桁では 32 本にもなりますが、デコーダなら 4 本の BCD 入力（D、C、B、A。D が最上位、A が最下位）で済みます。74LS47 と 74LS48 のコード表は同じで、0000〜1001 では 0〜9 のパターンを出し、無効な BCD コード 1010〜1110 の 5 通りでは非消灯のパターンを出力し、1111 では全消灯します。74HC4511 などのブランキング付きデコーダは 1010〜1111 の 6 通りをすべて消灯します。違いは出力段です。74LS47 は低アクティブのオープンコレクタ出力で、点灯セグメントの電流を吸い込む共陽極用（電流は +5 V から抵抗と LED を通ってチップのピンへ流れる）、74LS48 は高アクティブ出力で内部に約 2 kΩ のプルアップを持ち、共陰極用です（電流はチップから LED と抵抗を通ってグラウンドへ流れる）。例えば D C B A = 0111（7）では a、b、c を点灯し d〜g を消灯、1010 では 74LS47/48 は非消灯パターンを出し、74HC4511 では a〜g をすべて消灯します。両チップには制御端子が 3 つあります。LT′（ランプテスト、低アクティブ、低にすると全点灯して断線セグメントを確認）、BI/RBO′（ブランキング入力／リップルブランキング出力）、RBI′（リップルブランキング入力、複数桁で無意味な先頭ゼロを消す）です。CMOS の 74HC4511 も高アクティブの BCD-7 セグメントデコーダで、ラッチイネーブル LE とブランキング BL′ を持ちます。',
        ko: '각 자리를 직접 구동하면 I/O 선이 8개나 필요해 네 자리면 32개가 됩니다. 디코더를 쓰면 BCD 입력 4개(D, C, B, A, D가 최상위, A가 최하위)면 충분합니다. 74LS47과 74LS48은 코드 표가 같습니다. 입력 0000~1001은 0~9 패턴을 내고, 유효하지 않은 BCD 코드 1010~1110 다섯 가지는 소등되지 않는 엉뚱한 패턴을 출력하며 1111은 모든 세그먼트를 끕니다. 74HC4511 같은 블랭킹 디코더는 1010~1111 여섯 가지를 모두 소등합니다. 차이는 출력단에 있습니다. 74LS47은 로우 액티브 오픈 컬렉터 출력으로 켜지는 세그먼트 전류를 빨아들이는 공통 양극용이며(전류는 +5 V에서 저항과 LED를 거쳐 칩 핀으로 흐름), 74LS48은 하이 액티브 출력에 내부 약 2 kΩ 풀업을 갖춘 공통 음극용입니다(전류는 칩에서 LED와 저항을 거쳐 접지로 흐름). 예를 들어 D C B A = 0111(7)이면 a, b, c를 켜고 d~g를 끄며, 1010이면 74LS47/48은 소등되지 않는 패턴을 내고, 74HC4511은 a~g를 모두 끕니다. 두 칩에는 제어 단자가 세 개 있습니다. LT′(램프 테스트, 로우 액티브, 로우로 만들면 전체 점등해 끊어진 세그먼트 확인), BI/RBO′(블랭킹 입력/리플 블랭킹 출력), RBI′(리플 블랭킹 입력, 여러 자리에서 의미 없는 앞자리 0을 숨김)입니다. CMOS 74HC4511도 하이 액티브 BCD-7세그먼트 디코더이며 래치 인에이블 LE와 블랭킹 BL′이 있습니다.',
      },
    },
    {
      title: { zh: '⑤ 多位动态显示：分时扫描如何省线又省电', en: '⑤ Multi-digit dynamic display: how time-multiplexed scanning saves pins', ja: '⑤ 複数桁のダイナミック表示：時分割走査で配線を減らす', ko: '⑤ 여러 자리 동적 표시: 시분할 스캐닝으로 배선을 줄인다' },
      text: {
        zh: '4 位数字如果每位独立驱动需要 4×8=32 根段线；动态显示把所有位的同名段（a～g、dp）并在一起，只用 8 根段线和 4 根位选线（共 12 根）。工作时轮流点亮每一位：先让第 1 位的公共端导通，同时在段线上送出第 1 位的段码；再关断第 1 位、选通第 2 位并送第 2 位段码……如此循环。只要每一位刷新足够快，人眼因视觉暂留看到的就是 4 位同时稳定显示。例如每位导通 1 ms、轮流点亮 4 位，整屏刷新率为 $1/(4\\times1\\text{ ms})=250$ Hz（相当于每位切换频率 1 kHz），远高于约 50 Hz 的闪烁感知阈值（典型范围约 25–100 Hz）。位选信号常由 74HC138 译码器产生，或由单片机 GPIO 加三极管控制；由于每位只在 1/4 时间导通，平均电流只有峰值的 1/4，想保持同样亮度就要把峰值电流提高到平均值的 4 倍（如平均 5 mA → 峰值 20 mA），同时注意不要超过 LED 的脉冲电流和位选三极管的电流上限。',
        en: 'Four digits driven independently need 4×8 = 32 segment lines; dynamic display buses all like-named segments (a–g, dp) together, using only eight segment lines plus four digit-select lines, 12 in total. It lights one digit at a time: first enable digit 1’s common terminal while placing digit 1’s segment code on the shared lines, then turn digit 1 off, select digit 2 and send digit 2’s code, and so on in a loop. As long as each digit is refreshed fast enough, persistence of vision makes all four digits appear steadily lit at once. For example, if each digit stays on for 1 ms and four digits take turns, the full-frame refresh rate is $1/(4 \\times 1\\text{ ms}) = 250$ Hz — a 1 kHz digit-switching rate — well above the roughly 50 Hz flicker threshold (the commonly cited persistence-of-vision range is about 25–100 Hz). Digit-select signals are often generated by a 74HC138 decoder or by microcontroller GPIOs through transistors. Because each digit conducts only one quarter of the time, its average current is one quarter of the peak; to keep the same brightness you must raise the peak current to four times the desired average (5 mA average needs 20 mA peak), while staying within the LED pulse-current rating and the digit transistor’s current limit.',
        ja: '4 桁をそれぞれ独立に駆動すると 4×8=32 本のセグメント線が必要ですが、ダイナミック表示では同じ名前のセグメント（a〜g、dp）を全桁で共通にし、8 本のセグメント線と 4 本の桁選択線、合計 12 本で済みます。動作は 1 桁ずつ順番に点灯させる方式です。まず 1 桁目の共通端を導通させ、同時に共通線へ 1 桁目のセグメントコードを出します。次に 1 桁目を切り、2 桁目を選んで 2 桁目のコードを送る、これを繰り返します。各桁の更新が十分速ければ、視覚の残像効果で 4 桁すべてが同時に安定して光って見えます。例えば各桁を 1 ms ずつ点灯して 4 桁を順に回すと、画面全体のリフレッシュレートは $1/(4\\times1\\text{ ms})=250$ Hz（桁の切り替えは 1 kHz）となり、ちらつきを感じる約 50 Hz のしきい値を十分に上回ります（一般に視覚の残像範囲は約 25〜100 Hz とされています）。桁選択信号は 74HC138 デコーダで作るか、マイコンの GPIO からトランジスタを介して制御します。各桁は 1/4 の時間しか導通しないので平均電流はピークの 1/4 です。同じ明るさを保つにはピーク電流を平均の 4 倍に上げる必要があり（平均 5 mA ならピーク 20 mA）、LED のパルス電流定格や桁選択トランジスタの電流上限を超えないよう注意します。',
        ko: '네 자리를 각각 따로 구동하면 세그먼트 선이 4×8=32개나 필요하지만, 동적 표시는 같은 이름의 세그먼트(a~g, dp)를 모든 자리에 공통으로 묶어 세그먼트 선 8개와 자리 선택 선 4개, 모두 12개만 씁니다. 동작은 한 자리씩 번갈아 켜는 방식입니다. 먼저 1번 자리의 공통 단자를 도통시키면서 공통 선에 1번 자리의 세그먼트 코드를 보내고, 이어서 1번 자리를 끄고 2번 자리를 선택해 2번 자리 코드를 보내는 일을 반복합니다. 각 자리가 충분히 빠르게 갱신되면 시각의 잔상 효과 덕분에 네 자리가 모두 동시에 안정적으로 켜진 것처럼 보입니다. 예를 들어 각 자리를 1 ms씩 켜며 네 자리를 돌리면 화면 전체 재생률은 $1/(4\\times1\\text{ ms})=250$ Hz(자리 전환 1 kHz)로, 깜빡임을 느끼는 약 50 Hz 문턱을 충분히 넘습니다(일반적으로 잔상 범위는 약 25~100 Hz로 봅니다). 자리 선택 신호는 74HC138 디코더로 만들거나 마이크로컨트롤러 GPIO에서 트랜지스터를 통해 제어합니다. 각 자리는 1/4 시간만 도통하므로 평균 전류는 피크의 1/4입니다. 같은 밝기를 유지하려면 피크 전류를 평균의 4배로 올려야 하며(평균 5 mA면 피크 20 mA), LED 펄스 전류 정격과 자리 선택 트랜지스터의 전류 한도를 넘지 않도록 주의합니다.',
      },
    },
    {
      title: { zh: '⑥ 放进完整系统：计数器 → 译码器 → 显示器', en: '⑥ In a complete system: counter → decoder → display', ja: '⑥ システム全体の中では：カウンタ → デコーダ → 表示器', ko: '⑥ 전체 시스템 속에서: 카운터 → 디코더 → 표시기' },
      text: {
        zh: '典型的数字频率计或计时器这样工作：待测脉冲先由计数器（如 74LS160 十进制计数器）计数，输出 4 位 BCD 码；BCD 码送入 74LS48（共阴极）或 74HC4511，译成 a～g 段驱动信号，经限流电阻点亮数码管；若要显示多位，就把各 BCD 计数器输出分时送到同一片显示译码器，并同步切换位选信号。例如 74LS160 计到 9 后再来一个脉冲回到 0，显示器也就从“9”跳到“0”。需要注意 74LS47/48 只保证 0～9 的 BCD 段码：输入 1010～1110 会输出无意义的杂码，1111 则全灭（74HC4511 则对 1010～1111 全部消隐）；如果系统需要稳定显示 A～F（十六进制），不能靠 74LS47/48，应由单片机/CPLD 查表直接输出 8 位段码，或选用支持十六进制的译码/显示方案。此外，若要显示负数或带小数点的读数，符号位与小数点通常由独立引脚或额外段码控制，不属于 4 位 BCD 译码器的输出。',
        en: 'A typical digital frequency meter or timer works like this: the incoming pulses are counted by a counter such as the 74LS160 decade counter, producing a 4-bit BCD code; that code feeds a 74LS48 (common cathode) or 74HC4511, which converts it into a–g segment drives that light the display through current-limiting resistors. For multiple digits, each BCD counter output is fed in turn to one shared display decoder while the digit-select lines switch in step. For example, when the 74LS160 counts to 9 and the next pulse returns it to 0, the display jumps from “9” to “0” with it. Remember that the 74LS47/48 only guarantee BCD patterns for 0–9: inputs 1010–1110 produce non-blank garbage, 1111 blanks all segments, and the 74HC4511 blanks all of 1010–1111. To show A–F reliably in hexadecimal, do not rely on the 74LS47/48 — have a microcontroller or CPLD output the 8-bit segment code from a lookup table, or use a hexadecimal-capable decoder or display scheme. Likewise, minus signs and decimal points are usually controlled by separate pins or extra segment codes, not by the 4-bit BCD decoder outputs.',
        ja: '典型的なディジタル周波数計やタイマーは次のように動きます。入力パルスを 74LS160 などの計数器で数えて 4 ビット BCD コードを作り、その BCD コードを 74LS48（共陰極）や 74HC4511 に入れて a〜g のセグメント駆動信号に変え、電流制限抵抗を通して表示器を点灯させます。複数桁なら各 BCD 計数器の出力を順番に 1 個の表示デコーダへ送り、桁選択線を同期して切り替えます。例えば 74LS160 が 9 まで数えたあと次のパルスで 0 に戻れば、表示も「9」から「0」へ変わります。74LS47・48 が 0〜9 の BCD パターンを保証するのは 0〜9 までで、1010〜1110 では非消灯の意味不明なパターンが出て、1111 では全消灯します（74HC4511 は 1010〜1111 をすべて消灯）。16 進数で A〜F を表示したい場合は 74LS47・48 では無理で、マイコンや CPLD がルックアップテーブルから 8 ビットのセグメントコードを直接出力するか、16 進対応のデコーダや表示方式を選びます。また、負号や小数点は通常、4 ビット BCD デコーダの出力ではなく、別のピンや追加のセグメントコードで制御します。',
        ko: '전형적인 디지털 주파수계나 타이머는 이렇게 동작합니다. 입력 펄스를 74LS160 같은 계수기로 세어 4비트 BCD 코드를 만들고, 그 BCD 코드를 74LS48(공통 음극)이나 74HC4511에 넣어 a~g 세그먼트 구동 신호로 바꾼 뒤 전류 제한 저항을 통해 표시기를 켭니다. 여러 자리라면 각 BCD 계수기 출력을 차례로 표시 디코더 하나에 보내고 자리 선택 선을 동기화해 바꿉니다. 예를 들어 74LS160이 9까지 세고 다음 펄스에서 0으로 돌아가면 표시도 ‘9’에서 ‘0’으로 바뀝니다. 74LS47·48은 0~9 BCD 패턴만 보장하며 1010~1110에서는 소등되지 않는 엉뚱한 패턴이 나오고 1111에서는 전체 소등됩니다(74HC4511은 1010~1111을 모두 소등). 16진수로 A~F를 표시해야 한다면 74LS47·48로는 안 되며, 마이크로컨트롤러나 CPLD가 표를 조회해 8비트 세그먼트 코드를 직접 출력하거나 16진수를 지원하는 디코더·표시 방식을 써야 합니다. 또한 음수 부호와 소수점은 보통 4비트 BCD 디코더 출력이 아니라 별도 핀이나 추가 세그먼트 코드로 제어합니다.',
      },
    },
  ],
  pins: [
    {
      name: 'a–g',
      role: {
        zh: '七个笔段的独立引脚（显示器的 a～g 端，或译码器的 a～g 输出，74LS47/48 的 13、12、11、10、9、15、14 脚）。共阴极时高电平点亮，共阳极时低电平点亮；每段都要串限流电阻。',
        en: 'The seven individual segment pins (a–g on the display, or the a–g outputs of a decoder — pins 13, 12, 11, 10, 9, 15, 14 on the 74LS47/48). High lights a segment for common cathode, low for common anode; each needs a series resistor.',
        ja: '7 本のセグメント個別ピン（表示器の a〜g、またはデコーダの a〜g 出力。74LS47/48 ではピン 13、12、11、10、9、15、14）。共陰極では High、共陽極では Low で点灯し、各段に直列抵抗が必要です。',
        ko: '일곱 세그먼트의 개별 핀(표시기의 a~g, 또는 디코더의 a~g 출력, 74LS47/48에서는 13, 12, 11, 10, 9, 15, 14번 핀). 공통 음극은 하이, 공통 양극은 로우에서 켜지며 각 세그먼트에 직렬 저항이 필요합니다.',
      },
    },
    {
      name: 'dp',
      role: {
        zh: '小数点段（decimal point）：与 a～g 一样的 LED，通常独立于七段译码器，由单独的引脚或限流电阻控制，用来显示“3.14”中的点或作状态指示。',
        en: 'Decimal-point segment: an LED just like a–g, usually separate from the seven-segment decoder and driven through its own pin and resistor to show the dot in “3.14” or as a status marker.',
        ja: '小数点セグメント。a〜g と同じ LED ですが、通常は 7 セグメントデコーダとは別に専用ピンと抵抗で駆動し、「3.14」の点や状態表示に使います。',
        ko: '소수점 세그먼트. a~g와 같은 LED이지만 보통 7세그먼트 디코더와 별도로 전용 핀과 저항으로 구동해 ‘3.14’의 점이나 상태 표시로 씁니다.',
      },
    },
    {
      name: 'COM',
      role: {
        zh: '公共端：共阴极接 GND（各段高电平点亮），共阳极接 +V（各段低电平点亮）。多位显示器每一位各有一个 COM 引脚，动态扫描时由位选电路轮流导通。',
        en: 'Common terminal: connect to GND for common cathode (segments light on high) or +V for common anode (segments light on low). Each digit of a multi-digit display has its own COM pin, switched in turn during multiplexed scanning.',
        ja: '共通端子。共陰極なら GND（各段は High で点灯）、共陽極なら +V（各段は Low で点灯）に接続します。複数桁では 1 桁ごとに COM ピンがあり、ダイナミック走査では桁選択回路が順に導通させます。',
        ko: '공통 단자. 공통 음극은 GND(각 세그먼트는 하이에서 켜짐), 공통 양극은 +V(각 세그먼트는 로우에서 켜짐)에 연결합니다. 여러 자리 표시기에는 자리마다 COM 핀이 하나씩 있고, 동적 스캐닝에서는 자리 선택 회로가 차례로 도통시킵니다.',
      },
    },
    {
      name: 'A B C D',
      role: {
        zh: '译码器的 4 位 BCD 输入（74LS47/48：A 为最低位引脚 7，B 引脚 1，C 引脚 2，D 为最高位引脚 6）：0000～1001 对应数字 0～9；1010～1110 在 74LS47/48 中输出杂码、1111 全灭，在 74HC4511 中 1010～1111 全部消隐。',
        en: '4-bit BCD inputs of the decoder (74LS47/48: A is the LSB on pin 7, B pin 1, C pin 2, D the MSB on pin 6): 0000–1001 select digits 0–9; 1010–1110 give non-blank patterns and 1111 blanks on the 74LS47/48; the 74HC4511 blanks all of 1010–1111.',
        ja: 'デコーダの 4 ビット BCD 入力（74LS47/48：A が最下位でピン 7、B がピン 1、C がピン 2、D が最上位でピン 6）。0000〜1001 が 0〜9、1010〜1110 は 74LS47/48 で非消灯パターン、1111 は全消灯、74HC4511 では 1010〜1111 がすべて消灯です。',
        ko: '디코더의 4비트 BCD 입력(74LS47/48: A가 최하위 7번 핀, B 1번 핀, C 2번 핀, D가 최상위 6번 핀). 0000~1001은 0~9, 1010~1110은 74LS47/48에서 소등되지 않는 패턴, 1111은 전체 소등이며, 74HC4511에서는 1010~1111이 모두 소등입니다.',
      },
    },
    {
      name: 'LT′',
      role: {
        zh: '试灯输入（低有效，74LS47/48 引脚 3）：拉低时无视 BCD 输入，a～g 七段全亮，用来检查是否有坏段；正常显示时接高电平。',
        en: 'Lamp-test input (active low, pin 3 on 74LS47/48): pulling it low ignores the BCD inputs and lights all of a–g to check for dead segments; tie it high for normal display.',
        ja: 'ランプテスト入力（低アクティブ、74LS47/48 のピン 3）。Low にすると BCD 入力に関係なく a〜g が全点灯し、断線セグメントを確認できます。通常表示では High にします。',
        ko: '램프 테스트 입력(로우 액티브, 74LS47/48의 3번 핀). 로우로 만들면 BCD 입력과 무관하게 a~g가 모두 켜져 끊어진 세그먼트를 확인할 수 있고, 정상 표시에서는 하이에 둡니다.',
      },
    },
    {
      name: 'BI/RBO′, RBI′',
      role: {
        zh: '灭灯/动态灭零控制：BI′ 为低电平时强制全灭（74LS48 的 BI/RBO′ 为引脚 4，74LS47 同）；RBI′（引脚 5）为低且输入为 0000 时该位消隐并通过 RBO′ 通知下一位，用于多位数隐藏前导零；不使用时都接高电平。',
        en: 'Blanking and zero-suppression control: a low on BI′ forces all segments off (BI/RBO′ is pin 4 on the 74LS48 and 74LS47); when RBI′ (pin 5) is low and the input is 0000, that digit blanks and signals the next digit through RBO′, hiding leading zeros in multi-digit readouts; tie both high when unused.',
        ja: '消灯とゼロ抑制の制御。BI′ を Low にすると全セグメントを強制消灯します（BI/RBO′ は 74LS48・74LS47 のピン 4）。RBI′（ピン 5）が Low で入力が 0000 のとき、その桁を消灯し RBO′ で次の桁へ伝え、複数桁の先頭ゼロを隠します。使わないときは両方 High にします。',
        ko: '소등과 영 억제 제어. BI′를 로우로 하면 모든 세그먼트를 강제 소등합니다(BI/RBO′는 74LS48·74LS47의 4번 핀). RBI′(5번 핀)가 로우이고 입력이 0000이면 그 자리를 소등하고 RBO′로 다음 자리에 알려 여러 자리의 앞자리 0을 숨깁니다. 쓰지 않을 때는 둘 다 하이에 둡니다.',
      },
    },
    {
      name: 'VCC',
      role: {
        zh: '译码器电源正极（74LS47/48 引脚 16）：接 +5 V；74HC4511 可接 2～6 V。就近配 100 nF 去耦电容到地。',
        en: 'Decoder positive supply (pin 16 on 74LS47/48): +5 V; the 74HC4511 accepts 2–6 V. Add a local 100 nF decoupling capacitor to ground.',
        ja: 'デコーダの電源正極（74LS47/48 のピン 16）。+5 V に接続します。74HC4511 は 2〜6 V 対応です。近くに 100 nF のデカップリングコンデンサをグラウンドとの間に入れます。',
        ko: '디코더 전원 양극(74LS47/48의 16번 핀). +5 V에 연결하며 74HC4511은 2~6 V를 받습니다. 가까이에 100 nF 디커플링 커패시터를 접지와 함께 둡니다.',
      },
    },
    {
      name: 'GND',
      role: {
        zh: '译码器地（74LS47/48 引脚 8）：接 0 V。它与显示器公共端不是同一个概念：共阴极显示器的 COM 才接 GND，共阳极的 COM 接正电源。',
        en: 'Decoder ground (pin 8 on 74LS47/48): 0 V. It is not the same node as the display common: only a common-cathode display ties COM to GND, while a common-anode display ties COM to the positive supply.',
        ja: 'デコーダのグラウンド（74LS47/48 のピン 8）で 0 V です。表示器の共通端とは別物で、共陰極表示器の COM だけが GND に接続され、共陽極の COM は正電源に接続されます。',
        ko: '디코더 접지(74LS47/48의 8번 핀)로 0 V입니다. 표시기의 공통 단자와는 다른 개념이며, 공통 음극 표시기의 COM만 GND에 연결되고 공통 양극의 COM은 양극 전원에 연결됩니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '显示结构', en: 'Display structure', ja: '表示構造', ko: '표시 구조' },
      value: { zh: '7 个笔段 a～g + 小数点 dp，共阴极或共阳极；常见字高 0.56 英寸（14.2 mm），红/绿/蓝/白等颜色', en: 'Seven segments a–g plus decimal point dp, common cathode or common anode; common digit height 0.56 in (14.2 mm); red, green, blue, or white', ja: '7 セグメント a〜g と小数点 dp、共陰極または共陽極。一般的な字高は 0.56 インチ（14.2 mm）で、赤・緑・青・白などがあります', ko: '7세그먼트 a~g와 소수점 dp, 공통 음극 또는 공통 양극. 흔한 글자 높이는 0.56인치(14.2 mm)이며 빨강·초록·파랑·흰색 등이 있습니다' },
    },
    {
      label: { zh: 'LED 正向压降与电流', en: 'LED forward voltage and current', ja: 'LED 順方向電圧と電流', ko: 'LED 순방향 전압과 전류' },
      value: { zh: '红色 $V_F\\approx 1.8$–2.2 V，蓝/白约 2.8–3.4 V；每段典型工作电流 5–15 mA（高亮型 2–5 mA 也很亮）', en: 'Red $V_F \\approx 1.8$–2.2 V, blue/white about 2.8–3.4 V; typical 5–15 mA per segment (high-efficiency parts are bright at 2–5 mA)', ja: '赤は $V_F\\approx 1.8$〜2.2 V、青・白は約 2.8〜3.4 V。各段の典型的な動作電流は 5〜15 mA（高効率品なら 2〜5 mA でも十分明るい）', ko: '빨강 $V_F\\approx 1.8$~2.2 V, 파랑·흰색 약 2.8~3.4 V. 세그먼트당 보통 5~15 mA(고효율 소자는 2~5 mA로도 밝음)' },
    },
    {
      label: { zh: '限流电阻', en: 'Current-limiting resistor', ja: '電流制限抵抗', ko: '전류 제한 저항' },
      value: { zh: '每段串联，$R=(V_S-V_F-V_{drop})/I_F$；5 V 红管取 8 mA 时约 330–390 Ω', en: 'One per segment, $R=(V_S-V_F-V_{drop})/I_F$; about 330–390 Ω for a 5 V red segment at 8 mA', ja: '各段に直列接続し $R=(V_S-V_F-V_{drop})/I_F$。5 V・赤・8 mA なら約 330〜390 Ω', ko: '세그먼트마다 직렬 연결, $R=(V_S-V_F-V_{drop})/I_F$. 5 V 빨강, 8 mA이면 약 330~390 Ω' },
    },
    {
      label: { zh: '译码器 74LS47/74LS48', en: 'Decoders 74LS47/74LS48', ja: 'デコーダ 74LS47/74LS48', ko: '디코더 74LS47/74LS48' },
      value: { zh: '4 位 BCD → a～g；74LS47 低有效集电极开路（灌电流，约 15 V 耐压）驱动共阳极；74LS48 高有效、内带约 2 kΩ 上拉驱动共阴极；74HC4511 对 1010～1111 全部消隐（74LS47/48 对 1010～1110 输出杂码、1111 全灭）', en: '4-bit BCD to a–g; 74LS47 active-low open collector (sinks current, about 15 V rating) for common anode; 74LS48 active-high with about 2 kΩ internal pull-ups for common cathode; 74HC4511 blanks invalid codes 1010–1111 (the 74LS47/48 output patterns for 1010–1110 and blank 1111)', ja: '4 ビット BCD → a〜g。74LS47 は低アクティブのオープンコレクタ（電流吸い込み、約 15 V 耐圧）で共陽極用、74LS48 は高アクティブで約 2 kΩ の内部プルアップ付きの共陰極用。74HC4511 は無効コード 1010〜1111 を全消灯（74LS47/48 は 1010〜1110 で非消灯パターン、1111 で全消灯）', ko: '4비트 BCD → a~g. 74LS47은 로우 액티브 오픈 컬렉터(전류 싱크, 약 15 V 내압)로 공통 양극용, 74LS48은 하이 액티브에 내부 약 2 kΩ 풀업을 갖춘 공통 음극용. 74HC4511은 무효 코드 1010~1111을 전체 소등(74LS47/48은 1010~1110에서 소등되지 않는 패턴, 1111은 전체 소등)' },
    },
    {
      label: { zh: '动态扫描参数', en: 'Multiplex scanning', ja: 'ダイナミック走査の目安', ko: '동적 스캐닝 기준' },
      value: { zh: '整屏刷新率通常 > 50 Hz（常用 100 Hz–1 kHz，典型范围 25–100 Hz）；N 位时每段占空比 1/N，平均电流 = 峰值/N', en: 'Frame refresh usually above 50 Hz (100 Hz–1 kHz common; typical range 25–100 Hz); with N digits each segment has 1/N duty, so average current = peak/N', ja: '画面全体のリフレッシュレートは通常 50 Hz 以上（100 Hz〜1 kHz が一般的、典型的な範囲は 25〜100 Hz）。N 桁では各段のデューティ比が 1/N で、平均電流＝ピーク/N', ko: '화면 전체 재생률은 보통 50 Hz 이상(100 Hz~1 kHz가 흔하고 보통 범위는 25~100 Hz). N자리이면 세그먼트 듀티비가 1/N이라 평균 전류 = 피크/N' },
    },
    {
      label: { zh: '供电', en: 'Supply', ja: '電源', ko: '전원' },
      value: { zh: '74LS47/74LS48：+5 V TTL；74HC4511：2～6 V CMOS（典型 5 V）；数码管由独立电源经限流电阻供电', en: '74LS47/74LS48: +5 V TTL; 74HC4511: 2–6 V CMOS (5 V typical); the LED display draws from the supply through its current-limiting resistors', ja: '74LS47/74LS48：+5 V TTL、74HC4511：2〜6 V CMOS（典型 5 V）。LED 表示器は電源から電流制限抵抗を通して電流を取ります', ko: '74LS47/74LS48: +5 V TTL, 74HC4511: 2~6 V CMOS(보통 5 V). LED 표시기는 전원에서 전류 제한 저항을 통해 전류를 끌어옵니다' },
    },
  ],
  formulas: [
    {
      title: { zh: '段限流电阻', en: 'Segment current-limiting resistor', ja: 'セグメント電流制限抵抗', ko: '세그먼트 전류 제한 저항' },
      tex: String.raw`R = \frac{V_S - V_F - V_{drop}}{I_F}`,
      note: {
        zh: '按每段串联计算；$V_{drop}$ 在共阳极时取驱动器的低电平压降 $V_{OL}$，在共阴极时取 I/O 的高电平压降 $V_{OH}$。先算值再选邻近的较大标称电阻，使电流略小更安全。',
        en: 'Calculated per segment: $V_{drop}$ is the driver low-level drop $V_{OL}$ in a common-anode circuit and the I/O high-level drop $V_{OH}$ in a common-cathode one. Compute R, then pick the next larger standard value so the current stays slightly conservative.',
        ja: 'セグメントごとに直列で計算します。$V_{drop}$ は共陽極ではドライバの Low レベル電圧降下 $V_{OL}$、共陰極では I/O の High レベル電圧降下 $V_{OH}$ です。計算した R より少し大きめの標準値を使うと電流に余裕ができます。',
        ko: '세그먼트마다 직렬로 계산합니다. $V_{drop}$은 공통 양극에서는 구동기의 로우 레벨 전압 강하 $V_{OL}$, 공통 음극에서는 I/O 하이 레벨 전압 강하 $V_{OH}$입니다. 계산한 R보다 약간 큰 표준값을 골라 전류에 여유를 두면 안전합니다.',
      },
    },
    {
      title: { zh: '动态扫描的占空比与峰值电流', en: 'Duty cycle and peak current in scanning', ja: '走査のデューティ比とピーク電流', ko: '스캐닝의 듀티비와 피크 전류' },
      tex: String.raw`D = \frac{1}{N},\qquad I_{avg} = D \cdot I_{peak} = \frac{I_{peak}}{N}\quad\Rightarrow\quad I_{peak} = N \cdot I_{avg}`,
      note: {
        zh: 'N 位等占空比轮流点亮时，每位只有 1/N 时间导通。要保持与静态驱动相同的平均亮度，峰值电流须提高到 N 倍（如 4 位、平均 5 mA → 峰值 20 mA），且不得超过 LED 脉冲电流与位选管上限。',
        en: 'When N digits take turns with equal duty, each digit conducts for only 1/N of the time. To keep the same average brightness as static drive, the peak current must rise by a factor of N (4 digits at 5 mA average needs 20 mA peak), without exceeding the LED pulse rating or the digit-select transistor limit.',
        ja: 'N 桁が同じデューティで順に点灯すると、各桁の導通は 1/N の時間だけです。静的駆動と同じ平均輝度を保つには、ピーク電流を N 倍にする必要があります（4 桁・平均 5 mA ならピーク 20 mA）。LED のパルス電流定格と桁選択トランジスタの上限を超えないようにします。',
        ko: 'N자리가 같은 듀티로 번갈아 켜지면 각 자리는 1/N 시간만 도통합니다. 정적 구동과 같은 평균 밝기를 유지하려면 피크 전류를 N배로 올려야 하며(4자리, 평균 5 mA면 피크 20 mA), LED 펄스 전류 정격과 자리 선택 트랜지스터 한도를 넘지 않아야 합니다.',
      },
    },
    {
      title: { zh: '整屏刷新率', en: 'Frame refresh rate', ja: '画面全体のリフレッシュレート', ko: '화면 전체 재생률' },
      tex: String.raw`f_{frame} = \frac{1}{N \cdot T_{slot}} \;\gtrsim\; 50\ \text{Hz}`,
      note: {
        zh: '$T_{slot}$ 是每位导通时间；N=4、$T_{slot}=1$ ms 时 $f_{frame}=250$ Hz。刷新率过低会看到闪烁，过高则留给每位建立段码和开关的时间太短。',
        en: '$T_{slot}$ is the on-time per digit; with N = 4 and $T_{slot} = 1$ ms, $f_{frame} = 250$ Hz. Too low a rate is visible as flicker, while too high a rate leaves too little time per slot for segment data and switching to settle.',
        ja: '$T_{slot}$ は 1 桁あたりの導通時間です。N=4、$T_{slot}=1$ ms なら $f_{frame}=250$ Hz になります。低すぎるとちらつきが見え、高すぎると 1 桁あたりのセグメントデータと切り替えの整定時間が足りなくなります。',
        ko: '$T_{slot}$은 자리당 도통 시간입니다. N=4, $T_{slot}=1$ ms이면 $f_{frame}=250$ Hz입니다. 너무 낮으면 깜빡임이 보이고, 너무 높으면 자리마다 세그먼트 데이터와 스위칭이 안정될 시간이 부족합니다.',
      },
    },
    {
      title: { zh: '译码器输出有效极性', en: 'Decoder output polarity', ja: 'デコーダ出力の有効極性', ko: '디코더 출력 유효 극성' },
      tex: String.raw`\text{74LS47: } Y_{seg}=0 \Rightarrow \text{ON},\qquad \text{74LS48 / 74HC4511: } Y_{seg}=1 \Rightarrow \text{ON}`,
      note: {
        zh: '74LS47 低有效（OC 灌电流）配共阳极；74LS48 高有效配共阴极。把 74LS47 接共阴极或把 74LS48 接共阳极，显示会完全不亮或逻辑相反。',
        en: 'The 74LS47 is active low (open-collector sink) for common anode; the 74LS48 is active high for common cathode. Wiring a 74LS47 to a common-cathode display or a 74LS48 to a common-anode one gives a dark or inverted display.',
        ja: '74LS47 は低アクティブ（オープンコレクタで電流吸い込み）の共陽極用、74LS48 は高アクティブの共陰極用です。74LS47 を共陰極に、74LS48 を共陽極につなぐと、消灯したままか反転表示になります。',
        ko: '74LS47은 로우 액티브(오픈 컬렉터 싱크)로 공통 양극용, 74LS48은 하이 액티브로 공통 음극용입니다. 74LS47을 공통 음극에, 74LS48을 공통 양극에 연결하면 꺼진 채로 있거나 반전 표시가 됩니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '数字钟与计时器', en: 'Digital clocks and timers', ja: 'ディジタル時計とタイマー', ko: '디지털 시계와 타이머' },
      text: {
        zh: '电子钟、微波炉定时器、体育计时牌用多位数码管显示时、分、秒。计数器产生 BCD 码，译码器或单片机查表驱动段码，并通过动态扫描用少量引脚控制 4～6 位数字。',
        en: 'Electronic clocks, microwave timers, and sports scoreboards use multi-digit displays for hours, minutes, and seconds. Counters produce BCD codes, and a decoder or microcontroller lookup table drives the segments while multiplexing controls four to six digits with few pins.',
        ja: '電子時計、電子レンジのタイマー、スポーツの掲示板は、複数桁の表示器で時・分・秒を表示します。計数器が BCD コードを作り、デコーダやマイコンのルックアップテーブルがセグメントを駆動し、ダイナミック走査で少ないピン数のまま 4〜6 桁を制御します。',
        ko: '전자시계, 전자레인지 타이머, 스포츠 스코어보드는 여러 자리 표시기로 시·분·초를 나타냅니다. 계수기가 BCD 코드를 만들고 디코더나 마이크로컨트롤러의 표 조회가 세그먼트를 구동하며, 멀티플렉싱으로 적은 핀 수로 4~6자리를 제어합니다.',
      },
    },
    {
      title: { zh: '数字万用表与面板表', en: 'Digital multimeters and panel meters', ja: 'ディジタルテスターとパネルメーター', ko: '디지털 멀티미터와 패널 미터' },
      text: {
        zh: '手持万用表、台式电源和频率计的前面板用 3½ 位、4½ 位数码管显示电压、电流、电阻或频率。它们通常由专用 ADC 或单片机直接输出段码并扫描，读数直观、可在暗处看清。',
        en: 'Handheld multimeters, bench power supplies, and frequency counters show voltage, current, resistance, or frequency on 3½-digit or 4½-digit displays. Dedicated ADC chips or microcontrollers usually generate the segment codes and scan the digits, giving direct readings that are easy to read even in dim light.',
        ja: 'ハンドヘルドテスター、ベンチ電源、周波数カウンタの前面パネルでは、3.5 桁や 4.5 桁の表示器で電圧・電流・抵抗・周波数を表示します。専用 ADC やマイコンがセグメントコードを直接作って走査するため、暗い場所でも読み取りやすい表示になります。',
        ko: '휴대용 멀티미터, 벤치 전원장치, 주파수 카운터의 전면 패널은 3½자리나 4½자리 표시기로 전압·전류·저항·주파수를 보여 줍니다. 전용 ADC나 마이크로컨트롤러가 세그먼트 코드를 직접 만들어 스캔하므로 어두운 곳에서도 읽기 쉬운 표시를 제공합니다.',
      },
    },
    {
      title: { zh: '工业计数器与产线看板', en: 'Industrial counters and production boards', ja: '産業用計数器と生産ライン表示板', ko: '산업용 계수기와 생산 라인 표시판' },
      text: {
        zh: '流水线产量计数、电梯楼层显示、交通信号倒计时和仓库货位编号都常用七段数码管。配合 74LS160 等计数器与 74LS47/48 译码器，无需软件即可把脉冲数实时显示出来，抗干扰强、远距离也容易看清。',
        en: 'Production-line counters, elevator floor indicators, traffic-signal countdowns, and warehouse bin numbers commonly use seven-segment displays. Paired with counters such as the 74LS160 and decoders such as the 74LS47/48, they show pulse counts in real time with no software, and the large bright digits stay readable from a distance.',
        ja: '生産ラインの計数、エレベータの階数表示、交通信号のカウントダウン、倉庫の棚番号には 7 セグメント表示器がよく使われます。74LS160 などの計数器と 74LS47/48 デコーダを組み合わせれば、ソフトウェアなしでパルス数をリアルタイム表示でき、大きく明るい数字は遠くからでも読み取れます。',
        ko: '생산 라인 수량 계수, 엘리베이터 층 표시, 교통신호 카운트다운, 창고 선반 번호에는 7세그먼트 표시기가 흔히 쓰입니다. 74LS160 같은 계수기와 74LS47/48 디코더를 조합하면 소프트웨어 없이 펄스 수를 실시간으로 표시할 수 있고, 크고 밝은 숫자는 먼 거리에서도 읽기 쉽습니다.',
      },
    },
    {
      title: { zh: '家电面板与消费电子', en: 'Appliance panels and consumer electronics', ja: '家電パネルと民生機器', ko: '가전 패널과 소비자 전자제품' },
      text: {
        zh: '电饭煲、空调、机顶盒、计算器和电子秤用一到四位数码管显示温度、时间、频道、价格或重量。成本低、驱动简单、亮度高，是这些大批量产品仍然偏爱七段显示器的原因。',
        en: 'Rice cookers, air conditioners, set-top boxes, calculators, and kitchen scales show temperature, time, channel, price, or weight on one to four digits. Low cost, simple drive, and high brightness keep seven-segment displays popular in these high-volume products.',
        ja: '炊飯器、エアコン、セットトップボックス、電卓、キッチンスケールは、1〜4 桁の表示器で温度・時間・チャンネル・価格・重さを表示します。低コストで駆動が簡単、明るさも十分なため、大量生産品では今も 7 セグメント表示器が好まれています。',
        ko: '밥솥, 에어컨, 셋톱박스, 계산기, 주방 저울은 한 자리에서 네 자리 표시기로 온도·시간·채널·가격·무게를 보여 줍니다. 저렴한 비용, 간단한 구동, 높은 밝기 덕분에 대량 생산 제품에서 여전히 7세그먼트 표시기가 선호됩니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '共阴/共阳与译码器极性配错', en: 'Mismatching display polarity and decoder polarity', ja: '表示器の極性とデコーダの極性を取り違える', ko: '표시기 극성과 디코더 극성을 잘못 맞춘다' },
      text: {
        zh: '74LS47 输出低有效，只能配共阳极；74LS48、74HC4511 输出高有效，配共阴极。若把 74LS47 接共阴极，段电流没有通路，数码管不亮；把共阳数码管的 COM 接到 GND 则更糟，可能通过芯片或限流电阻形成异常通路。接线前先确认器件型号与共阴/共阳。',
        en: 'The 74LS47 has active-low outputs and belongs with a common-anode display; the 74LS48 and 74HC4511 have active-high outputs and belong with a common-cathode display. A 74LS47 on a common-cathode part has no current path and stays dark; tying a common-anode COM to GND is worse and can create abnormal paths through the chip or resistors. Check the part number and common polarity before wiring.',
        ja: '74LS47 は低アクティブ出力なので共陽極専用、74LS48 と 74HC4511 は高アクティブ出力なので共陰極用です。74LS47 を共陰極につなぐと電流経路がなく消灯したままです。共陽極の COM を GND につなぐとさらに悪く、チップや抵抗を通る異常な経路ができるおそれがあります。配線前に型番と共陰極・共陽極を確認しましょう。',
        ko: '74LS47은 로우 액티브 출력이라 공통 양극 전용이고, 74LS48과 74HC4511은 하이 액티브 출력이라 공통 음극용입니다. 74LS47을 공통 음극에 연결하면 전류 경로가 없어 꺼진 채로 있습니다. 공통 양극의 COM을 GND에 묶으면 더 나빠서 칩이나 저항을 통한 이상 경로가 생길 수 있습니다. 배선 전에 부품 번호와 공통 극성을 확인하세요.',
      },
    },
    {
      title: { zh: '省略限流电阻或只给公共端接一个电阻', en: 'Omitting current-limiting resistors or using only one on the common pin', ja: '電流制限抵抗を省く、または共通端に 1 個だけ入れる', ko: '전류 제한 저항을 생략하거나 공통 단자에 하나만 단다' },
      text: {
        zh: 'LED 段直接接 5 V 或直接由 I/O 驱动会过流，轻则亮度异常、重则烧毁段或单片机引脚。共阴极显示器每段阳极独立，必须每段一个电阻；共阳极在公共端只串一个电阻虽然能亮，但点亮段数变化时电流和亮度会跟着变，且各段电流分配不均，规范做法仍是每段一个电阻。',
        en: 'Connecting a segment straight to 5 V or directly to an I/O pin causes overcurrent that can dim, overheat, or destroy the segment or the microcontroller pin. A common-cathode display needs one resistor per segment because each anode is separate. A single resistor on a common anode does light the display, but brightness and current change with the number of lit segments and current sharing is uneven, so one resistor per segment remains the proper design.',
        ja: 'セグメントを 5 V や I/O ピンに直接つなぐと過電流になり、明るさ異常からセグメントやマイコンのピン破壊まで起こります。共陰極は各陽極が独立なので、各段に 1 個ずつ抵抗が必要です。共陽極の共通端に 1 個だけ入れても点灯はしますが、点灯する段数で電流と明るさが変わり、各段の電流配分も偏ります。各段に 1 個ずつが正しい設計です。',
        ko: '세그먼트를 5 V나 I/O 핀에 바로 연결하면 과전류로 밝기가 이상해지거나 세그먼트, 마이크로컨트롤러 핀이 망가질 수 있습니다. 공통 음극은 각 양극이 따로이므로 세그먼트마다 저항이 하나씩 필요합니다. 공통 양극의 공통 단자에 저항 하나만 달아도 켜지기는 하지만, 켜지는 세그먼트 수에 따라 전류와 밝기가 변하고 세그먼트별 전류 배분도 고르지 않아 세그먼트마다 하나씩 다는 것이 올바른 설계입니다.',
      },
    },
    {
      title: { zh: '以为 74LS47/48 能显示 A～F 或让无效码显示 9', en: 'Expecting the 74LS47/48 to show A–F or to display something for invalid codes', ja: '74LS47/48 が A〜F を表示できる、無効コードでも何か表示されると考える', ko: '74LS47/48이 A~F를 표시하거나 무효 코드에서도 무언가 표시한다고 생각한다' },
      text: {
        zh: '74LS47/48 是 BCD 译码器，只保证 0000～1001 对应 0～9；1010～1110 五个无效码会输出非消隐杂码，1111 则七段全灭，并不会把所有无效码统一消隐（74HC4511 才会把 1010～1111 全部消隐）。要显示十六进制 A～F，应由单片机/CPLD 查表直接输出段码，或使用支持十六进制的专用器件。',
        en: 'The 74LS47/48 is a BCD decoder guaranteed only for 0000–1001 mapping to 0–9; inputs 1010–1110 produce non-blank garbage patterns while 1111 turns all segments off, so they do not blank every invalid code (the 74HC4511 blanks all of 1010–1111). To display hexadecimal A–F, have a microcontroller or CPLD output segment codes from a lookup table, or use a dedicated hexadecimal-capable device.',
        ja: '74LS47/48 は BCD デコーダで、0000〜1001 が 0〜9 に対応することだけが保証されています。無効なコードのうち 1010〜1110 では非消灯の意味不明なパターンが出て、1111 では全消灯します（1010〜1111 をすべて消灯するのは 74HC4511 などのブランキング付きデコーダです）。16 進数の A〜F を出すには、マイコンや CPLD がテーブルからセグメントコードを直接出力するか、16 進対応の専用素子を使ってください。',
        ko: '74LS47/48은 BCD 디코더로 0000~1001이 0~9에 대응하는 것만 보장합니다. 무효 코드 중 1010~1110은 소등되지 않는 엉뚱한 패턴을 출력하고 1111은 모든 세그먼트를 끕니다(1010~1111을 모두 소등하는 것은 74HC4511 등 블랭킹 디코더). 16진수 A~F를 표시하려면 마이크로컨트롤러나 CPLD가 표에서 세그먼트 코드를 직접 출력하거나 16진수를 지원하는 전용 소자를 쓰세요.',
      },
    },
    {
      title: { zh: '动态扫描频率不当导致闪烁或重影', en: 'Bad scanning rate causing flicker or ghosting', ja: '走査周波数が不適切でちらつきやゴーストが出る', ko: '스캐닝 주파수가 부적절해 깜빡임이나 고스트가 생긴다' },
      text: {
        zh: '刷新率低于约 50 Hz 会看到逐位闪烁或抖动；切换位选时若前一位的段码还没撤掉、或段码在开关瞬间变化，就会在相邻位出现残影（重影）。解决方法是先消隐再切换位选、再送新段码，并把整屏刷新率设在约 100 Hz–1 kHz，同时留出段码建立时间。',
        en: 'A refresh rate below about 50 Hz produces visible stepping or flicker; ghosting appears on neighboring digits if the previous digit’s segment code is still present during the switch or if codes change at the switching instant. Blank first, switch the digit select, then apply the new segment code, and keep the frame rate around 100 Hz–1 kHz with enough settling time.',
        ja: 'リフレッシュレートが約 50 Hz を下回ると、桁ごとのちらつきや揺れが見えます。桁選択を切り替えるときに前の桁のセグメントコードが残っていたり、切り替え瞬間にコードが変わったりすると、隣の桁に残像（ゴースト）が出ます。先に消灯してから桁選択を切り替え、新しいセグメントコードを出す順序にし、画面全体のレートを 100 Hz〜1 kHz 程度にして整定時間を確保します。',
        ko: '재생률이 약 50 Hz보다 낮으면 자리별 깜빡임이나 흔들림이 보입니다. 자리 선택을 바꿀 때 이전 자리의 세그먼트 코드가 남아 있거나 전환 순간에 코드가 바뀌면 옆 자리에 잔상(고스트)이 생깁니다. 먼저 소등하고 자리 선택을 바꾼 뒤 새 세그먼트 코드를 인가하는 순서로 하고, 화면 전체 재생률을 100 Hz~1 kHz 정도로 두어 세그먼트 코드가 안정될 시간을 확보하세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '背熟段码：0=abcdef，1=bc，2=abdeg，3=abcdg，4=bcfg，5=acdfg，6=acdefg，7=abc，8=abcdefg，9=abcdfg；dp 独立。74LS47/48 的 6、9 不带尾巴。',
      '共阴极高有效、公共端接地；共阳极低有效、公共端接正电源。74LS47 低有效 OC 输出配共阳极，74LS48/74HC4511 高有效输出配共阴极。',
      '无效 BCD 码 1010～1111：74HC4511 全部消隐，74LS47/48 对 1010～1110 输出非消隐杂码、1111 全灭；LT′ 低有效试灯全亮，BI′ 低有效全灭，RBI′/RBO′ 用于多位数动态灭零。',
      '限流电阻 $R=(V_S-V_F-V_{drop})/I_F$；N 位动态扫描每位占空比 1/N，整屏刷新率 $f=1/(N T_{slot})$ 要高于约 50 Hz，峰值电流为平均值的 N 倍。',
    ],
    en: [
      'Memorize the maps: 0 = abcdef, 1 = bc, 2 = abdeg, 3 = abcdg, 4 = bcfg, 5 = acdfg, 6 = acdefg, 7 = abc, 8 = abcdefg, 9 = abcdfg; dp is separate. The 74LS47/48 use no tails on 6 and 9.',
      'Common cathode is active high with COM grounded; common anode is active low with COM to the positive supply. The 74LS47 (active-low open collector) drives common anode; the 74LS48/74HC4511 (active high) drive common cathode.',
      'Invalid BCD codes 1010–1111 are blanked by the 74HC4511, while the 74LS47/48 output non-blank patterns for 1010–1110 and blank 1111; LT′ low is lamp test (all on), BI′ low blanks, and RBI′/RBO′ handle leading-zero suppression across digits.',
      'Current limiting: $R=(V_S-V_F-V_{drop})/I_F$. For N multiplexed digits each has duty 1/N, frame rate $f=1/(N T_{slot})$ should exceed about 50 Hz, and peak current is N times the average.',
    ],
    ja: [
      '対応表を暗記：0=abcdef、1=bc、2=abdeg、3=abcdg、4=bcfg、5=acdfg、6=acdefg、7=abc、8=abcdefg、9=abcdfg。dp は独立。74LS47/48 の 6 と 9 にはひげがない。',
      '共陰極は高アクティブで COM を接地、共陽極は低アクティブで COM を正電源へ。74LS47（低アクティブ OC）は共陽極用、74LS48・74HC4511（高アクティブ）は共陰極用。',
      '無効な BCD コード 1010〜1111 は 74HC4511 では全消灯（74LS47/48 は 1010〜1110 で非消灯パターン、1111 で全消灯）。LT′ は Low でランプテスト全点灯、BI′ は Low で全消灯、RBI′/RBO′ は複数桁の先頭ゼロ消去に使う。',
      '電流制限 $R=(V_S-V_F-V_{drop})/I_F$。N 桁ダイナミック走査では各桁のデューティ比が 1/N、画面全体のレート $f=1/(N T_{slot})$ は約 50 Hz 以上、ピーク電流は平均の N 倍。',
    ],
    ko: [
      '세그먼트 표를 암기: 0=abcdef, 1=bc, 2=abdeg, 3=abcdg, 4=bcfg, 5=acdfg, 6=acdefg, 7=abc, 8=abcdefg, 9=abcdfg. dp는 별도. 74LS47/48의 6과 9에는 꼬리가 없습니다.',
      '공통 음극은 하이 액티브, COM 접지. 공통 양극은 로우 액티브, COM을 양극 전원에 연결. 74LS47(로우 액티브 OC)은 공통 양극용, 74LS48·74HC4511(하이 액티브)은 공통 음극용입니다.',
      '무효 BCD 코드 1010~1111은 74HC4511에서 전체 소등(74LS47/48은 1010~1110에서 소등되지 않는 패턴, 1111은 전체 소등). LT′는 로우에서 램프 테스트 전체 점등, BI′는 로우에서 전체 소등, RBI′/RBO′는 여러 자리의 앞자리 0 제거에 쓰입니다.',
      '전류 제한 $R=(V_S-V_F-V_{drop})/I_F$. N자리 동적 스캐닝에서 자리당 듀티비는 1/N, 화면 전체 재생률 $f=1/(N T_{slot})$은 약 50 Hz 이상, 피크 전류는 평균의 N배입니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '七段数码管显示数字“5”时，需要点亮哪些段？',
        en: 'Which segments must be lit to show the digit “5” on a seven-segment display?',
        ja: '7 セグメント表示器で数字「5」を出すとき、点灯させるセグメントはどれ？',
        ko: '7세그먼트 표시기로 숫자 ‘5’를 표시할 때 켜야 하는 세그먼트는 무엇일까요?',
      },
      options: {
        zh: ['a、b、c、d、g', 'a、c、d、f、g', 'a、c、e、f、g', 'b、c、d、e、g'],
        en: ['a, b, c, d, g', 'a, c, d, f, g', 'a, c, e, f, g', 'b, c, d, e, g'],
        ja: ['a、b、c、d、g', 'a、c、d、f、g', 'a、c、e、f、g', 'b、c、d、e、g'],
        ko: ['a, b, c, d, g', 'a, c, d, f, g', 'a, c, e, f, g', 'b, c, d, e, g'],
      },
      answer: 1,
      explain: {
        zh: '“5”的段码是 a c d f g：上横 a、左上竖 f、中横 g、右下竖 c、下横 d 亮，右上竖 b 和左下竖 e 灭。选项 a b c d g 是“3”；a c e f g 错把右下 c 换成了左下 e，看起来像“6”少了中间；b c d e g 把左上 f 换成了右上 b，也是错的。记住“5 没有右上竖”。',
        en: 'The pattern for “5” is a c d f g: top a, upper-left f, middle g, lower-right c, and bottom d are on, while upper-right b and lower-left e are off. Option a b c d g is “3”; a c e f g swaps lower-right c for lower-left e and resembles a broken “6”; b c d e g swaps upper-left f for upper-right b. Remember that “5” has no upper-right bar.',
        ja: '「5」のパターンは a c d f g です。上横 a、左上縦 f、中横 g、右下縦 c、下横 d が点灯し、右上縦 b と左下縦 e は消灯します。a b c d g は「3」、a c e f g は右下 c を左下 e に取り違えて「6」のようになり、b c d e g は左上 f を右上 b に取り違えています。「5 には右上縦がない」と覚えましょう。',
        ko: '‘5’의 패턴은 a c d f g입니다. 위 가로 a, 왼쪽 위 세로 f, 가운데 가로 g, 오른쪽 아래 세로 c, 아래 가로 d가 켜지고 오른쪽 위 세로 b와 왼쪽 아래 세로 e는 꺼집니다. a b c d g는 ‘3’이고, a c e f g는 오른쪽 아래 c를 왼쪽 아래 e로 바꿔 ‘6’처럼 보이며, b c d e g는 왼쪽 위 f를 오른쪽 위 b로 바꾼 것입니다. ‘5에는 오른쪽 위 세로가 없다’고 기억하세요.',
      },
    },
    {
      question: {
        zh: '用 74LS47 驱动共阳极七段数码管，下列做法正确的是？',
        en: 'When using a 74LS47 to drive a common-anode seven-segment display, which practice is correct?',
        ja: '74LS47 で共陽極 7 セグメント表示器を駆動するとき、正しいのはどれ？',
        ko: '74LS47로 공통 양극 7세그먼트 표시기를 구동할 때 올바른 방법은 무엇일까요?',
      },
      options: {
        zh: [
          '数码管 COM 接 +5 V，每段串限流电阻，74LS47 输出低电平时该段点亮',
          '数码管 COM 接 GND，每段串限流电阻，74LS47 输出高电平时该段点亮',
          '把 74LS48 直接换成 74LS47 接共阴极，无需限流电阻',
          '74LS47 输出高电平提供电流，所以段电阻应接在芯片与 +5 V 之间',
        ],
        en: [
          'Tie the display COM to +5 V, put a resistor in series with each segment, and a segment lights when the 74LS47 output is low',
          'Tie the display COM to GND, put a resistor in series with each segment, and a segment lights when the 74LS47 output is high',
          'Replace the 74LS48 with a 74LS47 on a common-cathode display, with no resistors needed',
          'The 74LS47 sources current from its high output, so each resistor goes between the chip and +5 V',
        ],
        ja: [
          '表示器の COM を +5 V に接続し、各段に抵抗を直列に入れる。74LS47 の出力が Low のときその段が点灯する',
          '表示器の COM を GND に接続し、各段に抵抗を直列に入れる。74LS47 の出力が High のときその段が点灯する',
          '共陰極表示器で 74LS48 の代わりに 74LS47 を使えば、抵抗は不要である',
          '74LS47 の High 出力が電流を供給するので、抵抗はチップと +5 V の間に入れる',
        ],
        ko: [
          '표시기 COM을 +5 V에 연결하고 각 세그먼트에 저항을 직렬로 넣으며, 74LS47 출력이 로우일 때 그 세그먼트가 켜진다',
          '표시기 COM을 GND에 연결하고 각 세그먼트에 저항을 직렬로 넣으며, 74LS47 출력이 하이일 때 그 세그먼트가 켜진다',
          '공통 음극 표시기에서 74LS48 대신 74LS47을 쓰면 저항이 필요 없다',
          '74LS47의 하이 출력이 전류를 공급하므로 저항을 칩과 +5 V 사이에 넣는다',
        ],
      },
      answer: 0,
      explain: {
        zh: '74LS47 是低有效集电极开路输出：它只能把电流灌入引脚（拉低），不能向外提供高电平电流。因此共阳数码管的 COM 接 +5 V，电流从 +5 V 经每段的限流电阻、LED 流入 74LS47 的输出引脚，输出为低时该段点亮。选项 B 描述的是共阴极/高有效的接法；C 忽略 74LS47 与共阴极不匹配且必须限流；D 把 74LS47 误当成高有效拉电流输出。',
        en: 'The 74LS47 has active-low open-collector outputs: it can only sink current (pull low), not source current from a high output. So the common-anode COM goes to +5 V, and current flows from +5 V through each segment resistor and LED into the 74LS47 output pin; the segment lights when that output is low. Option B describes a common-cathode/active-high drive; C ignores the polarity mismatch and the need for current limiting; D wrongly treats the 74LS47 as a high-side current source.',
        ja: '74LS47 は低アクティブのオープンコレクタ出力で、電流を吸い込む（Low に引く）ことしかできず、High 出力から電流を供給できません。したがって共陽極の COM を +5 V に接続し、電流は +5 V から各段の抵抗と LED を通って 74LS47 の出力ピンへ流れ、出力が Low のとき点灯します。B は共陰極・高アクティブの駆動法、C は極性の不一致と電流制限の必要性を無視、D は 74LS47 を High 側の電流源と誤解しています。',
        ko: '74LS47은 로우 액티브 오픈 컬렉터 출력이라 전류를 핀으로 빨아들일(로우로 당길) 수만 있고 하이 출력으로 전류를 공급하지 못합니다. 따라서 공통 양극의 COM을 +5 V에 연결하고, 전류는 +5 V에서 각 세그먼트 저항과 LED를 거쳐 74LS47 출력 핀으로 흐르며, 출력이 로우일 때 그 세그먼트가 켜집니다. B는 공통 음극·하이 액티브 구동법이고, C는 극성 불일치와 전류 제한의 필요성을 무시했으며, D는 74LS47을 하이 사이드 전류원으로 오해한 것입니다.',
      },
    },
    {
      question: {
        zh: '4 位动态扫描数码管以 200 Hz 整屏刷新，每段的平均电流为 5 mA（四位等占空比），每段的峰值电流约为多少？',
        en: 'A 4-digit multiplexed display refreshes at 200 Hz full-frame, with equal duty per digit and an average current of 5 mA per segment. What is the peak current per segment?',
        ja: '4 桁のダイナミック走査表示器を 200 Hz で画面全体更新し、各桁のデューティを等しくしたとき、各段の平均電流が 5 mA でした。各段のピーク電流はおよしいくら？',
        ko: '4자리 동적 스캐닝 표시기를 200 Hz로 화면 전체 갱신하고 자리별 듀티가 같을 때, 세그먼트당 평균 전류가 5 mA입니다. 세그먼트당 피크 전류는 약 얼마일까요?',
      },
      options: {
        zh: ['1.25 mA', '5 mA', '20 mA', '10 mA'],
        en: ['1.25 mA', '5 mA', '20 mA', '10 mA'],
        ja: ['1.25 mA', '5 mA', '20 mA', '10 mA'],
        ko: ['1.25 mA', '5 mA', '20 mA', '10 mA'],
      },
      answer: 2,
      explain: {
        zh: '4 位轮流点亮时每位只导通 1/4 周期，占空比 $D=1/4$，所以 $I_{peak}=I_{avg}/D=4\\times5\\text{ mA}=20\\text{ mA}$（每位导通时间 $T_{slot}=1/(4\\times200\\text{ Hz})=1.25$ ms）。1.25 mA 是把除以 4 当成了乘以 4；5 mA 忽略了扫描占空比；10 mA 错把占空比当成 1/2。注意峰值 20 mA 还需确认不超过 LED 脉冲电流与位选管额定值。',
        en: 'With four digits taking turns, each conducts for only one quarter of the period, so $D = 1/4$ and $I_{peak} = I_{avg}/D = 4 \\times 5\\text{ mA} = 20\\text{ mA}$ (each slot is $T_{slot} = 1/(4 \\times 200\\text{ Hz}) = 1.25$ ms). 1.25 mA divides by 4 instead of multiplying; 5 mA ignores the scanning duty; 10 mA assumes a duty of 1/2. Check that the 20 mA peak stays within the LED pulse rating and the digit transistor limit.',
        ja: '4 桁が順に点灯するので各桁の導通は周期の 1/4、デューティ $D=1/4$ です。よって $I_{peak}=I_{avg}/D=4\\times5\\text{ mA}=20\\text{ mA}$ になります（各スロットは $T_{slot}=1/(4\\times200\\text{ Hz})=1.25$ ms）。1.25 mA は 4 で割るべきところを掛けており、5 mA は走査のデューティを無視し、10 mA はデューティを 1/2 と誤解しています。ピーク 20 mA が LED のパルス定格と桁選択トランジスタの上限内かを確認しましょう。',
        ko: '네 자리가 번갈아 켜지므로 각 자리는 주기의 1/4만 도통해 듀티 $D=1/4$이고, $I_{peak}=I_{avg}/D=4\\times5\\text{ mA}=20\\text{ mA}$입니다(각 슬롯은 $T_{slot}=1/(4\\times200\\text{ Hz})=1.25$ ms). 1.25 mA는 4로 나눠야 할 것을 곱한 것이고, 5 mA는 스캐닝 듀티를 무시한 것이며, 10 mA는 듀티를 1/2로 잘못 본 것입니다. 피크 20 mA가 LED 펄스 정격과 자리 선택 트랜지스터 한도 안에 있는지 확인하세요.',
      },
    },
  ],
  related: ['led', 'decoder-74hc138', 'counter-74ls160', 'mux-74hc151', 'magnitude-comparator'],
  lab: { engine: 'seven-segment' },
  model3d: { kind: 'sevenseg', label: '8', bodyColor: '#1a1a1a', accent: '#ff3b30' },
  sources: [
    '数字电子技术 · 第4章 组合逻辑电路 · 4.4.2 译码器/数据分配器（显示译码器、共阴/共阳极显示器、74HC4511 功能表）',
    '数字电子技术 · 第4章 组合逻辑电路 · 4.4.2 显示译码器与 4 位动态显示电路',
    '核心讲义 · 数电 三、组合逻辑电路（译码器与显示译码）',
    '数字电子技术 · 第6章 时序逻辑电路（计数器及其应用）',
  ],
};

export default sevenSegment;
