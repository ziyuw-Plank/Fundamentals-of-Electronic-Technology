import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'seven-segment',
  course: 'digital',
  category: 'combinational',
  chapter: 'digital-4',
  order: 41,
  level: 'beginner',
  name: { zh: '七段数码管', en: 'Seven-Segment Display', ja: '7セグメントディスプレイ', ko: '7세그먼트 표시기' },
  alias: { zh: '七段显示器 / LED 数码管 / 共阴·共阳数码管', en: '7-segment LED display / Seven-seg / Common-cathode & common-anode display', ja: '7セグ LED 表示器 / セブンセグ / 共陰・共陽ディスプレイ', ko: '7세그먼트 LED 표시기 / 세그먼트 표시기 / 공통 캐소드·공통 애노드' },
  symbol: 'seven-seg',
  tagline: {
    zh: '用 7 根发光笔画拼出 0–9：数字系统里最直观的“人机界面”。',
    en: 'Seven glowing bars that draw every digit from 0 to 9 — the most direct human interface a digital system can have.',
    ja: '7 本の発光バーで 0〜9 を描く、ディジタルシステムで最も身近な表示デバイスです。',
    ko: '7개의 빛나는 막대로 0~9를 그리는, 디지털 시스템에서 가장 직관적인 표시 장치입니다.',
  },
  analogy: {
    zh: '把七根小灯条摆成一个“8”字：上、中、下三横，加上左上、右上、左下、右下四竖，再加右下角一个小数点。想显示“1”就只点亮右边两竖，想显示“8”就七根全亮，显示“0”则把中间那一横关掉。共阴极接法像七根灯条共用一根地线，每段各自给高电平就亮；共阳极则共用正电源，每段各自拉低才亮。',
    en: 'Picture seven little light bars arranged as a figure 8: top, middle and bottom horizontals, plus upper-left, upper-right, lower-left and lower-right verticals, with a small decimal point at the lower right. To show “1”, light only the two right verticals; to show “8”, light all seven; to show “0”, switch off the middle bar. In a common-cathode part all seven bars share one ground return and each lights when its own pin is driven high; in a common-anode part they share the positive supply and each lights when its pin is pulled low.',
    ja: '7 本の小さな光の棒を「8」の字に並べてみましょう。上・中・下の横棒 3 本、左上・右上・左下・右下の縦棒 4 本、さらに右下に小さな小数点があります。「1」を出すなら右の縦棒 2 本だけ、「8」なら 7 本すべて、「0」なら真ん中の横棒を消します。共陰極タイプは 7 本が 1 本のグランドを共有し、各ピンを High にすると点灯します。共陽極タイプは正電源を共有し、各ピンを Low に引くと点灯します。',
    ko: '작은 막대 불빛 일곱 개를 ‘8’자 모양으로 놓았다고 생각해 보세요. 위·가운데·아래 가로 막대 세 개, 왼쪽 위·오른쪽 위·왼쪽 아래·오른쪽 아래 세로 막대 네 개, 그리고 오른쪽 아래에 작은 소수점이 있습니다. ‘1’을 표시하려면 오른쪽 세로 막대 두 개만, ‘8’은 일곱 개를 모두, ‘0’은 가운데 가로 막대를 끄면 됩니다. 공통 캐소드 방식은 일곱 막대가 접지를 공유하고 각 핀에 하이 레벨을 주면 켜지며, 공통 애노드 방식은 양전원을 공유하고 각 핀을 로우로 당기면 켜집니다.',
  },
  overview: {
    zh: '七段数码管（Seven-Segment Display）把 7 个 LED 发光段（a–g）和 1 个小数点（dp）排成“8”字形，用来显示 0–9 甚至 A–F 等字符。它存在的意义是把二进制码变成人眼直接能读的数字：74LS47/74LS48 这类 BCD—七段译码器把 4 位 8421 BCD 码翻译成 7 段驱动电平，直接点亮数码管。它广泛用于计数器、电子钟、万用表、数字电源和电梯楼层显示。使用时有三个关键提醒：每段必须串限流电阻或由限流型驱动电路供电，否则 LED 会过流烧毁；共阴极与共阳极的驱动电平正好相反，选错类型显示会全乱；译码器对 1010–1111 这 6 个无效 BCD 码有特定的消隐或非数字图形处理，设计时要查功能表确认。',
    en: 'A seven-segment display packs seven LED bars (segments a–g) plus a decimal point (dp) into a figure-8 shape to show digits 0–9 and sometimes letters such as A–F. It exists to turn binary codes into numbers people can read at a glance: a BCD-to-seven-segment decoder such as the 74LS47 or 74LS48 translates a 4-bit 8421 BCD code into seven segment drive signals. You will find these displays on counters, digital clocks, multimeters, bench power supplies and elevator floor indicators. Three cautions matter: every segment needs a series current-limiting resistor (or a driver that limits current), or the LEDs will burn out; common-cathode and common-anode versions use opposite drive polarity, so choosing the wrong type scrambles the display; and decoders handle the six invalid BCD codes 1010–1111 in their own specific way (blanking or non-digit glyphs), so check the function table.',
    ja: '7 セグメントディスプレイは、7 本の LED 発光セグメント（a〜g）と小数点（dp）を「8」の字に並べ、0〜9 や A〜F などの文字を表示する表示器です。ディジタル符号を人が一目で読める数字に変える役割を持ち、74LS47 や 74LS48 のような BCD-7 セグメントデコーダが 4 ビットの 8421 BCD 符号を 7 セグメントの駆動信号に変換します。カウンタ、置時計、テスタ、実験用電源、エレベータの階数表示などで広く使われます。注意点は 3 つです。各セグメントに直列の電流制限抵抗（または電流を制限する駆動回路）が必要で、ないと LED が過電流で壊れます。共陰極と共陽極では駆動極性が逆なので、種類を間違えると表示が乱れます。またデコーダは 1010〜1111 の無効な BCD 符号 6 個を独自の規則（消灯や非数字の字形）で扱うため、機能表で確認しましょう。',
    ko: '7세그먼트 표시기는 7개의 LED 발광 막대(세그먼트 a~g)와 소수점(dp)을 ‘8’자 모양으로 배치해 0~9와 경우에 따라 A~F 같은 문자를 표시하는 소자입니다. 디지털 코드를 사람이 한눈에 읽을 수 있는 숫자로 바꿔 주는 역할을 하며, 74LS47이나 74LS48 같은 BCD-7세그먼트 디코더가 4비트 8421 BCD 코드를 7개 세그먼트 구동 신호로 번역합니다. 카운터, 전자시계, 멀티미터, 벤치 전원장치, 엘리베이터 층 표시 등에 폭넓게 쓰입니다. 주의할 점은 세 가지입니다. 각 세그먼트에는 직렬 전류 제한 저항(또는 전류를 제한하는 구동 회로)이 반드시 필요하며, 없으면 LED가 과전류로 타 버립니다. 공통 캐소드와 공통 애노드는 구동 극성이 반대라 종류를 잘못 고르면 표시가 엉망이 됩니다. 또한 디코더는 무효 BCD 코드 1010~1111 여섯 개를 나름의 규칙(소등 또는 비숫자 문자)으로 처리하므로 기능표를 확인해야 합니다.',
  },
  principle: [
    {
      title: { zh: '① 要解决的问题：把 4 位代码变成人眼能读的数字', en: '① The problem: turning a 4-bit code into a digit people can read', ja: '① 解決したいこと：4 ビット符号を人が読める数字に変える', ko: '① 해결할 문제: 4비트 코드를 사람이 읽는 숫자로 바꾸기' },
      text: {
        zh: '数字系统内部只有 0 和 1，计数器数到 9 时寄存器里是 1001，人眼却需要看到“9”。最直接的办法是把 10 个数字做成 10 根独立发光条，但那样需要 10 根驱动线；七段数码管只保留 7 段（a–g）加 1 个小数点（dp），用 7 位里精心挑选的 10 种组合就能拼出 0–9，引脚也压缩到 10 个（8 个段引脚 + 2 个公共端）。它在系统中的位置是“显示输出接口”：计数器或单片机给出 4 位 BCD 码，经译码驱动芯片变成 7 段驱动电平，点亮对应的笔画。',
        en: 'Inside a digital system everything is 0s and 1s: when a counter reaches nine, its register holds 1001, yet a human needs to see the digit 9. The most direct alternative would be ten separate lamps, one per digit, but that needs ten drive lines. A seven-segment display keeps just seven bars (a–g) plus a decimal point (dp), and ten carefully chosen patterns out of the 7-bit space draw 0–9 while shrinking the package to ten pins (eight segment pins plus two common pins). In a system it is the display output interface: a counter or microcontroller produces a 4-bit BCD code, and a decoder/driver chip turns it into the seven segment levels that light the right strokes.',
        ja: 'ディジタルシステムの内部は 0 と 1 だけです。カウンタが 9 まで数えるとレジスタの中身は 1001 ですが、人は「9」という数字を見たいのです。最も直接的な方法は数字ごとに独立したランプを 10 個並べることですが、駆動線が 10 本必要になります。7 セグメントディスプレイは 7 本のバー（a〜g）と小数点（dp）だけを残し、7 ビットの組み合わせの中から選んだ 10 通りで 0〜9 を描くので、ピン数も 10 個（セグメント 8 本＋共通端 2 本）で済みます。システムの中では「表示出力インタフェース」の位置にあり、カウンタやマイコンが 4 ビット BCD 符号を出し、デコーダ／ドライバ IC がそれを 7 セグメントの駆動レベルに変えて対応する画を点灯させます。',
        ko: '디지털 시스템 내부에는 0과 1뿐입니다. 카운터가 9까지 세면 레지스터에는 1001이 들어 있지만 사람은 ‘9’라는 숫자를 보고 싶어 합니다. 가장 직접적인 방법은 숫자마다 독립된 램프 10개를 두는 것이지만 그러면 구동 선이 10개나 필요합니다. 7세그먼트 표시기는 막대 7개(a~g)와 소수점(dp)만 남기고, 7비트 조합 가운데 고른 10가지로 0~9를 그리므로 핀 수도 10개(세그먼트 8개 + 공통 단자 2개)로 줄어듭니다. 시스템에서는 ‘표시 출력 인터페이스’ 역할을 합니다. 카운터나 마이크로컨트롤러가 4비트 BCD 코드를 내보내면 디코더/드라이버 칩이 이를 7개 세그먼트 구동 레벨로 바꿔 해당 획을 켭니다.',
      },
    },
    {
      title: { zh: '② 内部结构：共阴极与共阳极', en: '② Inside the package: common cathode versus common anode', ja: '② 内部構造：共陰極と共陽極', ko: '② 내부 구조: 공통 캐소드와 공통 애노드' },
      text: {
        zh: '数码管内部就是把 8 只 LED（a–g 和 dp）排成“8”字形，每只 LED 都是一个二极管。共阴极（CC）把 8 只 LED 的阴极连在一起作为公共端并接地，某段的阳极引脚接高电平时该段点亮；共阳极（CA）把 8 只 LED 的阳极连在一起接正电源，某段的阴极引脚被拉低时才有电流流过、该段点亮。以常见的 10 引脚 0.56 英寸数码管为例，两个公共端（引脚 3、8）内部相通，其余 8 个引脚分别对应 a–g 和 dp；以红色段为例，正向压降约 1.8–2.2 V，每段工作电流约 5–15 mA，所以每段都必须串限流电阻。',
        en: 'Inside the package eight LEDs (a–g plus dp) are arranged as a figure 8, and each LED is simply a diode. A common-cathode (CC) part ties all eight cathodes together as the common terminal and connects it to ground, so a segment lights when its anode pin is driven high. A common-anode (CA) part ties all eight anodes together to the positive supply, so a segment lights only when its cathode pin is pulled low and current can flow. In the familiar 10-pin 0.56-inch package the two common pins (pins 3 and 8) are joined internally and the other eight pins are a–g and dp. A red segment drops about 1.8–2.2 V and runs at roughly 5–15 mA, which is why every segment needs a series current-limiting resistor.',
        ja: 'パッケージの中では 8 個の LED（a〜g と dp）が「8」の字に並んでおり、それぞれは単なるダイオードです。共陰極（CC）タイプは 8 個の陰極をまとめて共通端とし、これをグランドに接続します。各セグメントは陽極ピンを High にすると点灯します。共陽極（CA）タイプは 8 個の陽極をまとめて正電源に接続し、陰極ピンを Low に引いて電流が流れたときだけ点灯します。よく使われる 10 ピン・0.56 インチのパッケージでは、2 本の共通ピン（3 番と 8 番）が内部でつながっており、残りの 8 本が a〜g と dp です。赤色セグメントの順方向電圧は約 1.8〜2.2 V、セグメント電流は約 5〜15 mA なので、各セグメントに直列の電流制限抵抗が必要です。',
        ko: '패키지 안에는 8개의 LED(a~g와 dp)가 ‘8’자 모양으로 배열되어 있고, 각 LED는 그저 다이오드입니다. 공통 캐소드(CC)형은 8개 캐소드를 한데 묶어 공통 단자로 만들고 접지에 연결하므로, 세그먼트 애노드 핀에 하이 레벨을 주면 켜집니다. 공통 애노드(CA)형은 8개 애노드를 모두 양전원에 묶으므로, 세그먼트 캐소드 핀을 로우로 당겨 전류가 흐를 때만 켜집니다. 흔히 쓰는 10핀 0.56인치 패키지에서는 공통 핀 두 개(3번, 8번)가 내부에서 연결되어 있고 나머지 8개 핀이 a~g와 dp입니다. 빨간색 세그먼트의 순방향 전압은 약 1.8~2.2 V, 세그먼트 전류는 약 5~15 mA이므로 각 세그먼트에 직렬 전류 제한 저항이 필요합니다.',
      },
    },
    {
      title: { zh: '③ 字形表：0–9 到底点亮哪几段', en: '③ The glyph table: which segments draw each digit 0–9', ja: '③ 字形表：0〜9 はどのセグメントを点灯するか', ko: '③ 숫자 모양표: 0~9는 어떤 세그먼트를 켜는가' },
      text: {
        zh: '按标准写法，0 点亮 a b c d e f（缺 g），1 点亮 b c，2 点亮 a b d e g，3 点亮 a b c d g，4 点亮 b c f g，5 点亮 a c d f g，6 点亮 a c d e f g，7 点亮 a b c，8 七段全亮，9 点亮 a b c d f g；小数点 dp 独立控制。把字形连成 8 位段码（顺序 dp g f e d c b a，a 为最低位）时，共阴极“高电平点亮”的段码依次是 0x3F、0x06、0x5B、0x4F、0x66、0x6D、0x7D、0x07、0x7F、0x6F。例如 BCD 码 0110 表示 6，对应 a、c、d、e、f、g 亮，段码 0x7D = 0111 1101₂；共阳极“低电平点亮”，段码按位取反为 0x82。注意 74LS47 一类芯片为了简化逻辑会把 6 的顶横省掉、把 9 的底横省掉，不同芯片或教材的 6、9 字形可能略有差别，做题时以题目给出的段码表为准。',
        en: 'In the standard glyph set, 0 lights a b c d e f (no g), 1 lights b c, 2 lights a b d e g, 3 lights a b c d g, 4 lights b c f g, 5 lights a c d f g, 6 lights a c d e f g, 7 lights a b c, 8 lights all seven, and 9 lights a b c d f g; the decimal point dp is controlled separately. Packing a glyph into an 8-bit code ordered dp g f e d c b a (a is the least significant bit), the common-cathode active-high codes for 0–9 are 0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F and 0x6F. For example BCD 0110 means 6, whose segments a, c, d, e, f, g give the code 0x7D = 0111 1101₂; a common-anode part is active-low, so its code is the bitwise complement, 0x82. Note that chips such as the 74LS47 simplify their logic by dropping the top bar of 6 and the bottom bar of 9, so glyphs for 6 and 9 can differ slightly between chips and textbooks — always follow the segment table given in the problem.',
        ja: '標準的な字形では、0 は a b c d e f（g なし）、1 は b c、2 は a b d e g、3 は a b c d g、4 は b c f g、5 は a c d f g、6 は a c d e f g、7 は a b c、8 は 7 本すべて、9 は a b c d f g を点灯し、小数点 dp は独立に制御します。字形を 8 ビットのセグメントコード（並びは dp g f e d c b a、a が最下位）にすると、共陰極のアクティブ High コードは 0〜9 の順に 0x3F、0x06、0x5B、0x4F、0x66、0x6D、0x7D、0x07、0x7F、0x6F です。たとえば BCD 0110 は 6 を表し、a、c、d、e、f、g が点灯するのでコードは 0x7D = 0111 1101₂ です。共陽極はアクティブ Low なので、ビットごとの反転で 0x82 になります。なお 74LS47 のような IC は論理を簡単にするため 6 の上の横棒や 9 の下の横棒を省くことがあり、6 や 9 の字形は IC や教科書によって多少異なります。問題で与えられたセグメント表に従ってください。',
        ko: '표준 숫자 모양에서 0은 a b c d e f(g 없음), 1은 b c, 2는 a b d e g, 3은 a b c d g, 4는 b c f g, 5는 a c d f g, 6은 a c d e f g, 7은 a b c, 8은 일곱 세그먼트 모두, 9는 a b c d f g를 켜며 소수점 dp는 따로 제어합니다. 숫자 모양을 8비트 세그먼트 코드(순서는 dp g f e d c b a, a가 최하위 비트)로 묶으면, 공통 캐소드 액티브 하이 코드는 0~9 순서로 0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F, 0x6F입니다. 예를 들어 BCD 0110은 6을 뜻하고 a, c, d, e, f, g가 켜지므로 코드는 0x7D = 0111 1101₂입니다. 공통 애노드는 액티브 로우라서 비트별 반전 값 0x82가 됩니다. 74LS47 같은 칩은 논리를 단순화하려고 6의 윗가로막대와 9의 아랫가로막대를 생략하기도 하므로, 칩이나 교재에 따라 6과 9의 모양이 조금 다를 수 있습니다. 문제에서 주어진 세그먼트 표를 따르세요.',
      },
    },
    {
      title: { zh: '④ 译码驱动：74LS47 与 74LS48 各管一种', en: '④ Decoder/drivers: 74LS47 and 74LS48 each serve one display type', ja: '④ デコーダ／ドライバ：74LS47 と 74LS48 はそれぞれ専用', ko: '④ 디코더/드라이버: 74LS47과 74LS48은 각각 한 종류씩 담당' },
      text: {
        zh: '若直接用单片机 I/O 驱动，每个数字要占 8 个引脚；加上 BCD—七段译码器后，4 位 BCD 输入就能得到 7 段输出，连线从 8 根降到 4 根。74LS47 的输出是低电平有效的集电极开路（OC）结构，专配共阳极数码管，每段可灌入约 24 mA 电流，必须外接限流电阻；74LS48 输出高电平有效并带内部上拉电阻，配共阴极数码管，拉电流能力较小，适合小电流显示或外接缓冲管扩流。两片芯片都带显示控制端：LT′ 试灯（低有效，强制七段全亮显示“8”，用于检查坏段）、RBI′ 灭零输入与 BI/RBO′ 消隐输入/灭零输出（低有效）；把前一位的 RBO′ 接到后一位的 RBI′，就能自动隐去多位数中的前导零（如 0042 显示成 42）。对 1010–1111 这 6 个无效 BCD 码，74LS47 在 1010–1110 输出 5 种可辨认的非数字图形、1111 时七段全灭；其它译码器对无效码的处理（消隐或其它图形）要看各自功能表，设计时应保证系统不送出无效码。',
        en: 'Driving a display directly from microcontroller I/O costs eight pins per digit; adding a BCD-to-seven-segment decoder turns four BCD inputs into seven segment outputs, cutting the wiring from eight lines to four. The 74LS47 has active-low open-collector outputs made for common-anode displays: each output can sink about 24 mA and must have an external current-limiting resistor. The 74LS48 has active-high outputs with internal pull-ups made for common-cathode displays; its source current is modest, so it suits low-current displays or an external buffer transistor. Both chips carry display control pins: LT′ (lamp test, active low) forces all seven segments on to show 8 and check for dead segments, while RBI′ (ripple blanking input) and BI/RBO′ (blanking input / ripple blanking output, active low) let you wire each digit’s RBO′ to the next digit’s RBI′ so leading zeros disappear automatically (0042 shows as 42). For the six invalid BCD codes 1010–1111, the 74LS47 shows five distinct non-digit symbols for 1010–1110 and blanks all segments at 1111; how other decoders treat invalid codes (blanking or other glyphs) depends on their function tables, so design the system so invalid codes are never applied.',
        ja: 'マイコンの I/O で直接駆動すると 1 桁あたり 8 本のピンが必要ですが、BCD-7 セグメントデコーダを入れると 4 ビットの BCD 入力から 7 セグメント出力が得られ、配線は 8 本から 4 本に減ります。74LS47 はアクティブ Low のオープンコレクタ出力で共陽極ディスプレイ専用です。各出力は約 24 mA を吸い込めるので、外付けの電流制限抵抗が必須です。74LS48 は内部プルアップ付きのアクティブ High 出力で共陰極ディスプレイ用です。ソース電流は小さいので、小電流の表示や外付けバッファトランジスタ向けです。両 IC とも表示制御端子を持ちます。LT′（ランプテスト、アクティブ Low）は 7 セグメントを強制点灯して「8」を出し、切れセグメントを確認します。RBI′（リップルブランキング入力）と BI/RBO′（ブランキング入力／リップルブランキング出力、アクティブ Low）を使い、各桁の RBO′ を次の桁の RBI′ へつなぐと、複数桁の先頭ゼロを自動で消せます（0042 は 42 と表示）。1010〜1111 の無効 BCD 符号 6 個について、74LS47 は 1010〜1110 で区別できる非数字の図形 5 種を出し、1111 では全セグメントを消灯します。他のデコーダの無効符号の扱い（消灯や別の図形）は機能表次第なので、システム側で無効符号を送らないように設計しましょう。',
        ko: '마이크로컨트롤러 I/O로 직접 구동하면 한 자리에 핀 8개가 필요하지만, BCD-7세그먼트 디코더를 넣으면 4비트 BCD 입력으로 7개 세그먼트 출력을 얻어 배선이 8가닥에서 4가닥으로 줄어듭니다. 74LS47은 공통 애노드 표시기 전용인 액티브 로우 오픈 컬렉터 출력입니다. 출력마다 약 24 mA를 흘려받을 수 있고 외부 전류 제한 저항이 반드시 필요합니다. 74LS48은 내부 풀업이 있는 액티브 하이 출력으로 공통 캐소드 표시기용입니다. 소스 전류가 작아서 저전류 표시기나 외부 버퍼 트랜지스터와 함께 씁니다. 두 칩 모두 표시 제어 핀이 있습니다. LT′(램프 테스트, 액티브 로우)는 7개 세그먼트를 강제로 켜서 ‘8’을 표시해 끊긴 세그먼트를 확인합니다. RBI′(리플 블랭킹 입력)와 BI/RBO′(블랭킹 입력/리플 블랭킹 출력, 액티브 로우)를 이용해 각 자리의 RBO′를 다음 자리의 RBI′에 연결하면 여러 자리 숫자의 앞자리 0을 자동으로 지울 수 있습니다(0042가 42로 표시됨). 무효 BCD 코드 1010~1111 여섯 개에 대해 74LS47은 1010~1110에서 구별 가능한 비숫자 도형 5종을 내고 1111에서는 모든 세그먼트를 끕니다. 다른 디코더가 무효 코드를 어떻게 처리하는지(소등 또는 다른 도형)는 기능표에 따라 다르므로, 시스템에서 무효 코드가 나가지 않게 설계해야 합니다.',
      },
    },
    {
      title: { zh: '⑤ 限流电阻与段电流怎么算', en: '⑤ Sizing the current-limiting resistor and segment current', ja: '⑤ 電流制限抵抗とセグメント電流の計算', ko: '⑤ 전류 제한 저항과 세그먼트 전류 계산' },
      text: {
        zh: '每段 LED 都是二极管，导通后两端电压基本固定在 $V_F$，所以必须在每段串一只电阻限定电流：$R=\\frac{V_{CC}-V_F-V_{OL}}{I_F}$，其中 $V_{OL}$ 是译码器或驱动管的低电平压降（74LS47 灌电流时约 0.3–0.5 V）。举例：5 V 供电、红色段 $V_F=2.0$ V、目标电流 10 mA，用 74LS47 灌电流时 $R=(5-2.0-0.3)/0.01=270\\ \\Omega$，正好是标准值 270 Ω，实际电流约 10 mA；电阻功耗 $P=I_F^2R=0.01^2\\times 270=27$ mW，1/8 W 电阻足够。若由逻辑门高电平直接驱动共阴极，应把公式里的 $V_{CC}$ 换成门电路的实际高电平输出 $V_{OH}$，否则算出的电流会偏大。',
        en: 'Each LED segment is a diode, so once it conducts its voltage is nearly fixed at $V_F$; a resistor in series with every segment is what actually sets the current: $R=\\frac{V_{CC}-V_F-V_{OL}}{I_F}$, where $V_{OL}$ is the low-level drop of the decoder or driver transistor (about 0.3–0.5 V for a 74LS47 sinking current). Worked example: with a 5 V supply, a red segment at $V_F=2.0$ V, a target of 10 mA and a 74LS47 sinking the current, $R=(5-2.0-0.3)/0.01=270\\ \\Omega$, which happens to be a standard value, giving close to 10 mA; the resistor dissipates $P=I_F^2R=0.01^2\\times 270=27$ mW, so a 1/8 W part is plenty. If a logic gate drives a common-cathode segment high directly, replace $V_{CC}$ in the formula with the gate’s actual high-level output $V_{OH}$, or the calculated current will be too optimistic.',
        ja: '各セグメントの LED はダイオードなので、導通後の両端電圧はほぼ $V_F$ に固定されます。したがって電流を決めるのは各セグメントに直列に入れる抵抗です：$R=\\frac{V_{CC}-V_F-V_{OL}}{I_F}$。ここで $V_{OL}$ はデコーダや駆動トランジスタの Low レベル電圧降下（74LS47 が電流を吸い込むとき約 0.3〜0.5 V）です。例：5 V 電源、赤色セグメント $V_F=2.0$ V、目標電流 10 mA、74LS47 で吸い込む場合、$R=(5-2.0-0.3)/0.01=270\\ \\Omega$ となり、ちょうど標準値の 270 Ω で実際の電流は約 10 mA です。抵抗の消費電力は $P=I_F^2R=0.01^2\\times 270=27$ mW なので 1/8 W 抵抗で十分です。論理ゲートの High 出力で共陰極セグメントを直接駆動する場合は、式中の $V_{CC}$ をゲートの実際の High 出力 $V_{OH}$ に置き換えないと、計算した電流が大きめに出てしまいます。',
        ko: '각 세그먼트 LED는 다이오드라서 도통하면 양단 전압이 거의 $V_F$로 고정됩니다. 따라서 전류를 정하는 것은 각 세그먼트와 직렬로 넣는 저항입니다: $R=\\frac{V_{CC}-V_F-V_{OL}}{I_F}$. 여기서 $V_{OL}$은 디코더나 구동 트랜지스터의 로우 레벨 전압 강하(74LS47이 전류를 흘려받을 때 약 0.3~0.5 V)입니다. 예를 들어 5 V 전원, 빨간색 세그먼트 $V_F=2.0$ V, 목표 전류 10 mA, 74LS47로 흘려받는 경우 $R=(5-2.0-0.3)/0.01=270\\ \\Omega$로 마침 표준값 270 Ω이고 실제 전류는 약 10 mA입니다. 저항 소비 전력은 $P=I_F^2R=0.01^2\\times 270=27$ mW이므로 1/8 W 저항이면 충분합니다. 논리 게이트의 하이 출력으로 공통 캐소드 세그먼트를 직접 구동할 때는 식의 $V_{CC}$를 게이트의 실제 하이 출력 $V_{OH}$로 바꿔야 계산한 전류가 실제보다 크게 나오지 않습니다.',
      },
    },
    {
      title: { zh: '⑥ 多位数码管：动态扫描与系统应用', en: '⑥ Multi-digit displays: time-multiplexed scanning and system use', ja: '⑥ 複数桁表示：ダイナミック点灯とシステムでの使い方', ko: '⑥ 여러 자리 표시: 동적 스캔과 시스템 활용' },
      text: {
        zh: '显示多位数字时，如果每一位都独立占 8 根段线，4 位就要 32 根线；动态扫描让所有位的同名段并联在一组 8 根段总线上，再用 4 根位选线经三极管每次只给一位供电，按时间轮流点亮各位。只要每位刷新率不低于约 50 Hz（整屏 4 位通常用 200 Hz–1 kHz 扫描），人眼的视觉暂留就会把它看成同时亮；每位只亮 $1/N$ 的时间，平均电流是峰值的 $1/N$，所以限流电阻要按峰值电流设计，并保证峰值不超过 LED 额定值。在系统里，典型链路是计数器（如 74LS160）输出 BCD 码，经译码器或单片机送到段总线和位选驱动，再点亮 4 位或 6 位数码管；为了不出现“鬼影”，换位前要先把段码消隐，再切换位选并送出新段码。',
        en: 'For multi-digit readouts, giving every digit its own eight segment lines would cost 32 wires for four digits. Time-multiplexed scanning instead buses the same-named segments of all digits onto one 8-line segment bus and uses four digit-select lines with transistors to power only one digit at a time, lighting the digits in turn. As long as each digit refreshes at about 50 Hz or more (a four-digit panel is usually scanned at 200 Hz–1 kHz overall), persistence of vision makes them look continuously lit. Each digit is on for only $1/N$ of the time, so average current is $1/N$ of peak current — size the resistors for the peak current and keep that peak within the LED rating. In a system the classic chain is a counter such as the 74LS160 producing BCD, a decoder or microcontroller feeding the segment bus and digit-select drivers, and a 4- or 6-digit display; to avoid ghosting, blank the segment code before switching digit select, then apply the new code.',
        ja: '複数桁を表示するとき、各桁に 8 本ずつセグメント線を用意すると 4 桁で 32 本必要です。ダイナミック点灯では、全桁の同じ名前のセグメントを 1 組の 8 本のセグメントバスに並列接続し、4 本の桁選択線でトランジスタを介して一度に 1 桁だけに給電し、時間順に点灯させます。各桁のリフレッシュレートが約 50 Hz 以上あれば（4 桁パネルでは全体で 200 Hz〜1 kHz で走査するのが普通）、視覚の残像効果で連続点灯に見えます。各桁の点灯時間は $1/N$ なので平均電流はピーク電流の $1/N$ です。抵抗はピーク電流を基準に設計し、そのピークが LED の定格を超えないようにします。システムでの典型的な流れは、74LS160 などのカウンタが BCD 符号を出し、デコーダやマイコンがセグメントバスと桁選択ドライバを駆動して 4 桁や 6 桁の表示器を点灯させるものです。ゴーストを防ぐには、桁を切り替える前にセグメント符号を消灯し、次に桁選択を切り替えて新しい符号を出します。',
        ko: '여러 자리 숫자를 표시할 때 자리마다 8가닥의 세그먼트 선을 따로 주면 4자리에 32가닥이 필요합니다. 동적 스캔은 모든 자리의 같은 이름 세그먼트를 8가닥 세그먼트 버스 하나에 병렬로 묶고, 4가닥의 자리 선택 선으로 트랜지스터를 거쳐 한 번에 한 자리에만 전원을 공급하며 차례로 켜는 방식입니다. 각 자리의 갱신률이 약 50 Hz 이상이면(4자리 패널은 보통 전체 200 Hz~1 kHz로 스캔) 눈의 잔상 효과 덕분에 계속 켜져 있는 것처럼 보입니다. 각 자리는 $1/N$ 시간만 켜지므로 평균 전류는 피크 전류의 $1/N$입니다. 따라서 저항은 피크 전류 기준으로 설계하고, 그 피크가 LED 정격을 넘지 않게 해야 합니다. 시스템의 전형적인 흐름은 74LS160 같은 카운터가 BCD 코드를 내보내고, 디코더나 마이크로컨트롤러가 세그먼트 버스와 자리 선택 드라이버를 구동해 4자리 또는 6자리 표시기를 켜는 것입니다. 고스트(잔상 겹침)를 막으려면 자리를 바꾸기 전에 세그먼트 코드를 소등하고, 자리 선택을 바꾼 다음 새 코드를 내보내야 합니다.',
      },
    },
  ],
  pins: [
    { name: 'a', role: { zh: '段 a：顶部横段。共阴时高电平点亮，共阳时低电平点亮。', en: 'Segment a: the top horizontal bar. Lights on a high level for common cathode, low for common anode.', ja: 'セグメント a：上部の横棒。共陰極では High、共陽極では Low で点灯します。', ko: '세그먼트 a: 위쪽 가로 막대. 공통 캐소드에서는 하이, 공통 애노드에서는 로우일 때 켜집니다.' } },
    { name: 'b', role: { zh: '段 b：右上竖段；数字 1 只点亮 b、c 两段。', en: 'Segment b: upper-right vertical bar; the digit 1 lights only b and c.', ja: 'セグメント b：右上の縦棒。数字 1 は b と c だけを点灯します。', ko: '세그먼트 b: 오른쪽 위 세로 막대. 숫자 1은 b와 c만 켭니다.' } },
    { name: 'c', role: { zh: '段 c：右下竖段。', en: 'Segment c: lower-right vertical bar.', ja: 'セグメント c：右下の縦棒。', ko: '세그먼트 c: 오른쪽 아래 세로 막대.' } },
    { name: 'd', role: { zh: '段 d：底部横段；0、2、3、5、6、8、9 都会用到它。', en: 'Segment d: the bottom horizontal bar, used by 0, 2, 3, 5, 6, 8 and 9.', ja: 'セグメント d：下部の横棒。0、2、3、5、6、8、9 で使います。', ko: '세그먼트 d: 아래쪽 가로 막대. 0, 2, 3, 5, 6, 8, 9에 쓰입니다.' } },
    { name: 'e', role: { zh: '段 e：左下竖段。', en: 'Segment e: lower-left vertical bar.', ja: 'セグメント e：左下の縦棒。', ko: '세그먼트 e: 왼쪽 아래 세로 막대.' } },
    { name: 'f', role: { zh: '段 f：左上竖段。', en: 'Segment f: upper-left vertical bar.', ja: 'セグメント f：左上の縦棒。', ko: '세그먼트 f: 왼쪽 위 세로 막대.' } },
    { name: 'g', role: { zh: '段 g：中间横段；数字 0 不点亮它，数字 8 点亮全部七段。', en: 'Segment g: the middle horizontal bar; 0 leaves it off while 8 lights all seven segments.', ja: 'セグメント g：中央の横棒。0 では消灯し、8 では 7 本すべてを点灯します。', ko: '세그먼트 g: 가운데 가로 막대. 0에서는 끄고 8에서는 일곱 세그먼트를 모두 켭니다.' } },
    { name: 'COM', role: { zh: '公共端（标准 10 引脚 0.56 英寸封装为引脚 3、8，内部相通）：共阴接 GND，共阳接 +VCC；dp 段另有独立引脚（标准封装引脚 5），接法与 a–g 相同。', en: 'Common terminal (pins 3 and 8, internally joined, on the standard 10-pin 0.56-inch package): ground for common cathode, +VCC for common anode. The dp segment has its own pin (pin 5 on the standard package) and is driven like a–g.', ja: '共通端（標準的な 10 ピン・0.56 インチ品では 3 番と 8 番、内部で導通）：共陰極なら GND、共陽極なら +VCC に接続します。dp セグメントは専用ピン（標準品では 5 番）を持ち、a〜g と同じように駆動します。', ko: '공통 단자(표준 10핀 0.56인치 패키지에서는 3번과 8번, 내부 연결): 공통 캐소드는 GND, 공통 애노드는 +VCC에 연결합니다. dp 세그먼트는 별도 핀(표준 패키지 5번)을 가지며 a~g와 같은 방식으로 구동합니다.' } },
  ],
  specs: [
    { label: { zh: '显示段数', en: 'Segments', ja: 'セグメント数', ko: '세그먼트 수' }, value: { zh: '7 段 a–g + 小数点 dp（共 8 只 LED）', en: '7 segments a–g + decimal point dp (8 LEDs total)', ja: '7 セグメント a〜g ＋ 小数点 dp（LED 計 8 個）', ko: '7세그먼트 a~g + 소수점 dp(LED 총 8개)' } },
    { label: { zh: '正向压降 $V_F$（每段）', en: 'Forward voltage $V_F$ per segment', ja: '順方向電圧 $V_F$（各セグメント）', ko: '세그먼트당 순방향 전압 $V_F$' }, value: { zh: '红/黄约 1.8–2.2 V；蓝/白约 3.0–3.3 V', en: 'Red/yellow about 1.8–2.2 V; blue/white about 3.0–3.3 V', ja: '赤・黄は約 1.8〜2.2 V、青・白は約 3.0〜3.3 V', ko: '빨강/노랑 약 1.8~2.2 V, 파랑/흰색 약 3.0~3.3 V' } },
    { label: { zh: '段工作电流', en: 'Segment current', ja: 'セグメント電流', ko: '세그먼트 전류' }, value: { zh: '典型 5–15 mA，最大 20–30 mA（按型号）', en: 'Typically 5–15 mA, maximum 20–30 mA depending on part', ja: '典型 5〜15 mA、最大 20〜30 mA（品番による）', ko: '보통 5~15 mA, 최대 20~30 mA(부품에 따라)' } },
    { label: { zh: '封装与引脚', en: 'Package and pins', ja: 'パッケージとピン', ko: '패키지와 핀' }, value: { zh: '10 引脚 DIP（0.56 英寸最常见），2 个公共端', en: '10-pin DIP (0.56 inch most common), 2 common pins', ja: '10 ピン DIP（0.56 インチが最も一般的）、共通端 2 本', ko: '10핀 DIP(0.56인치가 가장 흔함), 공통 핀 2개' } },
    { label: { zh: '配套译码驱动器', en: 'Matching decoder/driver', ja: '対応デコーダ／ドライバ', ko: '짝을 이루는 디코더/드라이버' }, value: { zh: '74LS47（低有效 OC → 共阳）、74LS48（高有效 → 共阴）、CD4511', en: '74LS47 (active-low open collector → common anode), 74LS48 (active-high → common cathode), CD4511', ja: '74LS47（アクティブ Low OC → 共陽極）、74LS48（アクティブ High → 共陰極）、CD4511', ko: '74LS47(액티브 로우 OC → 공통 애노드), 74LS48(액티브 하이 → 공통 캐소드), CD4511' } },
    { label: { zh: '动态扫描刷新率', en: 'Multiplex refresh rate', ja: 'ダイナミック点灯のリフレッシュレート', ko: '동적 스캔 갱신률' }, value: { zh: '每位不低于 50–60 Hz；典型 200 Hz–1 kHz', en: 'At least 50–60 Hz per digit; typically 200 Hz–1 kHz', ja: '各桁 50〜60 Hz 以上、典型は 200 Hz〜1 kHz', ko: '자리당 50~60 Hz 이상, 보통 200 Hz~1 kHz' } },
  ],
  formulas: [
    {
      title: { zh: '段限流电阻', en: 'Segment current-limiting resistor', ja: 'セグメント電流制限抵抗', ko: '세그먼트 전류 제한 저항' },
      tex: String.raw`R = \frac{V_{CC} - V_F - V_{OL}}{I_F}`,
      note: { zh: '$V_{OL}$ 为译码器/驱动管低电平压降（74LS47 约 0.3–0.5 V）；按峰值电流选，并向上取标准阻值。', en: '$V_{OL}$ is the low-level drop of the driver (about 0.3–0.5 V for a 74LS47); size for peak current and round up to a standard resistor value.', ja: '$V_{OL}$ はドライバの Low レベル電圧降下（74LS47 で約 0.3〜0.5 V）。ピーク電流で計算し、標準抵抗値に切り上げます。', ko: '$V_{OL}$은 구동기의 로우 레벨 전압 강하(74LS47은 약 0.3~0.5 V)입니다. 피크 전류로 계산하고 표준 저항값으로 올림하세요.' },
    },
    {
      title: { zh: '共阴段码（a 为最低位）', en: 'Common-cathode segment code (a = LSB)', ja: '共陰極セグメントコード（a が最下位）', ko: '공통 캐소드 세그먼트 코드(a가 최하위 비트)' },
      tex: String.raw`\text{code}_{CC} = \sum_{i \in S} 2^{i},\quad a=2^0,\ b=2^1,\ \dots,\ g=2^6,\ dp=2^7`,
      note: { zh: '例：1 → b+c = 0x06，8 → 0x7F；顺序为 dp g f e d c b a。', en: 'Example: 1 → b+c = 0x06, 8 → 0x7F; bit order is dp g f e d c b a.', ja: '例：1 → b+c = 0x06、8 → 0x7F。ビット順は dp g f e d c b a です。', ko: '예: 1 → b+c = 0x06, 8 → 0x7F. 비트 순서는 dp g f e d c b a입니다.' },
    },
    {
      title: { zh: '共阳段码（按位取反）', en: 'Common-anode code (bitwise complement)', ja: '共陽極コード（ビット反転）', ko: '공통 애노드 코드(비트 반전)' },
      tex: String.raw`\text{code}_{CA} = \overline{\text{code}_{CC}} = \text{0xFF} \oplus \text{code}_{CC}`,
      note: { zh: '低电平点亮：0 → 0xC0，1 → 0xF9（dp 不亮时 dp 位为 1）。', en: 'Active-low: 0 → 0xC0, 1 → 0xF9 (the dp bit is 1 while the decimal point is off).', ja: 'アクティブ Low：0 → 0xC0、1 → 0xF9（小数点消灯時は dp ビットが 1）。', ko: '액티브 로우: 0 → 0xC0, 1 → 0xF9(소수점이 꺼져 있으면 dp 비트는 1).' },
    },
    {
      title: { zh: '动态扫描：平均电流与刷新率', en: 'Multiplexing: average current and refresh rate', ja: 'ダイナミック点灯：平均電流とリフレッシュレート', ko: '동적 스캔: 평균 전류와 갱신률' },
      tex: String.raw`I_{avg} = \frac{I_{peak}}{N},\qquad f_{frame} = N \cdot f_{digit} \ge 50\text{–}60\ \text{Hz}`,
      note: { zh: '$N$ 为位数；电阻按 $I_{peak}$ 设计，整屏帧频太低会闪烁。', en: '$N$ is the number of digits; resistors are sized for $I_{peak}$, and too low a frame rate causes visible flicker.', ja: '$N$ は桁数。抵抗は $I_{peak}$ で設計し、フレーム周波数が低すぎるとちらつきます。', ko: '$N$은 자리 수입니다. 저항은 $I_{peak}$ 기준으로 설계하며, 프레임 주파수가 너무 낮으면 깜빡임이 보입니다.' },
    },
  ],
  applications: [
    { title: { zh: '数字钟与计时器', en: 'Digital clocks and timers', ja: '置時計とタイマー', ko: '디지털 시계와 타이머' }, text: { zh: '6 位（时:分:秒）数码管由 1 Hz 秒脉冲经多级计数器驱动，采用动态扫描时只需 8 根段线 + 6 根位选线，每位按 1/6 占空比轮流点亮。', en: 'A six-digit (HH:MM:SS) readout is driven by a 1 Hz tick through cascaded counters; with multiplexing it needs only eight segment lines plus six digit-select lines, each digit lit at 1/6 duty.', ja: '6 桁（時：分：秒）の表示は 1 Hz の秒パルスを多段カウンタで数えて駆動します。ダイナミック点灯ならセグメント線 8 本と桁選択線 6 本だけで済み、各桁は 1/6 のデューティで順に点灯します。', ko: '6자리(시:분:초) 표시기는 1 Hz 초 펄스를 여러 단 카운터로 세어 구동합니다. 동적 스캔을 쓰면 세그먼트 선 8가닥과 자리 선택 선 6가닥만으로 충분하며, 각 자리는 1/6 듀티로 차례로 켜집니다.' } },
    { title: { zh: '万用表与台式仪器面板', en: 'Multimeters and bench instrument panels', ja: 'テスタと実験用機器のパネル表示', ko: '멀티미터와 벤치 계측기 패널' }, text: { zh: '数字万用表的 3½ 位或 4½ 位读数、稳压电源的电压/电流显示都靠七段数码管：3½ 位表示有 3 位完整数字加 1 位只能显示 0 或 1 的最高位，最大读数为 1999。', en: 'The 3½-digit or 4½-digit reading of a digital multimeter and the voltage/current displays of a bench supply all use seven-segment digits: a 3½-digit meter has three full digits plus a leading digit that shows only 0 or 1, for a maximum count of 1999.', ja: 'ディジタルテスタの 3½ 桁・4½ 桁表示や安定化電源の電圧／電流表示も 7 セグメント表示器です。3½ 桁は完全な 3 桁に、0 か 1 しか出ない最上位桁を加えたもので、最大表示は 1999 です。', ko: '디지털 멀티미터의 3½자리·4½자리 판독값과 벤치 전원장치의 전압/전류 표시도 7세그먼트 표시기를 씁니다. 3½자리는 온전한 3자리에 0 또는 1만 표시하는 최상위 자리를 더한 것으로 최대 표시값은 1999입니다.' } },
    { title: { zh: '计数器、产线计件与电梯楼层指示', en: 'Counters, production tallies and elevator floor indicators', ja: 'カウンタ、生産数表示、エレベータの階数表示', ko: '카운터, 생산 수량 표시, 엘리베이터 층 표시' }, text: { zh: '74LS160 十进制计数器输出 BCD 码，经 74LS47/74LS48 译码后直接驱动数码管，构成无需单片机的纯硬件计数显示；电梯和产线看板则把多位数字放大显示。', en: 'A 74LS160 decade counter outputs BCD that a 74LS47/74LS48 decodes straight into a display, giving a pure-hardware counter with no microcontroller; elevator and production boards scale the same idea to large multi-digit readouts.', ja: '74LS160 十進カウンタの BCD 出力を 74LS47／74LS48 で復号して直接表示器を駆動すれば、マイコンなしのハードウェアだけでカウンタ表示を構成できます。エレベータや生産ラインの表示板も同じ考えを大型の複数桁表示に広げたものです。', ko: '74LS160 십진 카운터가 내보내는 BCD 코드를 74LS47/74LS48이 디코딩해 표시기를 바로 구동하면 마이크로컨트롤러 없는 순수 하드웨어 카운터 표시가 됩니다. 엘리베이터와 생산 라인 표시판도 같은 원리를 대형 여러 자리 표시로 확장한 것입니다.' } },
    { title: { zh: '单片机开发板与家电状态显示', en: 'Microcontroller boards and appliance status displays', ja: 'マイコン開発ボードと家電の状態表示', ko: '마이크로컨트롤러 보드와 가전 상태 표시' }, text: { zh: '单片机用一组 8 位端口输出段码、若干 I/O 控制位选三极管，即可显示温度、档位和定时时间；引脚紧张时可用 74HC595 或 MAX7219 等串行驱动芯片扩展。', en: 'A microcontroller drives the segment code on one 8-bit port and switches digit-select transistors with a few I/O pins to show temperature, power level or a timer; when pins are scarce, serial drivers such as the 74HC595 or MAX7219 expand the interface.', ja: 'マイコンは 8 ビットポートでセグメントコードを出し、数本の I/O で桁選択トランジスタを切り替えて温度や設定、タイマー時間を表示します。ピンが足りないときは 74HC595 や MAX7219 などのシリアルドライバで拡張できます。', ko: '마이크로컨트롤러는 8비트 포트로 세그먼트 코드를 내보내고 몇 개의 I/O로 자리 선택 트랜지스터를 전환해 온도, 단계, 타이머 시간을 표시합니다. 핀이 부족하면 74HC595나 MAX7219 같은 직렬 드라이버로 확장할 수 있습니다.' } },
  ],
  pitfalls: [
    { title: { zh: '共阴/共阳接反', en: 'Mixing up common cathode and common anode', ja: '共陰極と共陽極を取り違える', ko: '공통 캐소드와 공통 애노드를 바꿔 연결' }, text: { zh: '共阳公共端接 +5 V、段引脚拉低点亮；共阴公共端接地、段引脚给高电平点亮。接反了要么全不亮，要么该亮的灭、该灭的亮，字形完全错乱。', en: 'Common anode ties the common pin to +5 V and lights a segment by pulling its pin low; common cathode grounds the common pin and lights a segment by driving it high. Swap them and either nothing lights or every segment is inverted, turning the glyph into nonsense.', ja: '共陽極は共通端を +5 V に接続し、セグメントピンを Low に引くと点灯します。共陰極は共通端をグランドに接続し、セグメントピンを High にすると点灯します。取り違えると全く点灯しないか、点灯すべき所が消えて逆の画が光り、字形が崩れます。', ko: '공통 애노드는 공통 핀을 +5 V에 연결하고 세그먼트 핀을 로우로 당겨 켜며, 공통 캐소드는 공통 핀을 접지하고 세그먼트 핀에 하이를 줘서 켭니다. 바꿔 연결하면 아예 안 켜지거나 켜져야 할 곳이 꺼지고 꺼져야 할 곳이 켜져 숫자가 엉망이 됩니다.' } },
    { title: { zh: '忘记限流，或按平均电流选电阻', en: 'Omitting resistors or sizing them for average current', ja: '抵抗を忘れる／平均電流で抵抗を決める', ko: '저항을 빠뜨리거나 평균 전류로 저항을 정함' }, text: { zh: '每段必须串限流电阻，即使 74LS47 是集电极开路输出也一样。动态扫描时峰值电流是平均电流的 N 倍：按平均电流选电阻会偏大、显示发暗，电阻过小则峰值电流超过 LED 额定值。', en: 'Every segment needs a series resistor, even with an open-collector 74LS47. In multiplexed scanning the peak current is N times the average: resistors sized for average current run dim, while resistors that are too small push peak current past the LED rating.', ja: '74LS47 のオープンコレクタ出力でも、各セグメントに直列抵抗は必須です。ダイナミック点灯ではピーク電流が平均電流の $N$ 倍になるため、平均電流で抵抗を選ぶと暗くなり、小さすぎるとピーク電流が LED の定格を超えます。', ko: '74LS47의 오픈 컬렉터 출력이라도 각 세그먼트에 직렬 저항이 반드시 필요합니다. 동적 스캔에서는 피크 전류가 평균 전류의 $N$배이므로 평균 전류로 저항을 고르면 어둡고, 저항이 너무 작으면 피크 전류가 LED 정격을 넘습니다.' } },
    { title: { zh: '把普通二进制数直接送进 BCD 译码器', en: 'Feeding plain binary into a BCD decoder', ja: '通常の 2 進数をそのまま BCD デコーダへ送る', ko: '일반 2진수를 BCD 디코더에 그대로 입력' }, text: { zh: '4 位二进制 1111（15）不是合法 BCD 码，74LS47 会显示非数字图形、其它译码器可能消隐。多位十进制数必须逐位转成 4 位 BCD（如 15 → 0001 0101），并分清 A（LSB）到 D（MSB）的接法。', en: 'The 4-bit binary 1111 (15) is not valid BCD: a 74LS47 shows a non-digit symbol and other decoders may blank. Convert each decimal digit to its own 4-bit BCD (15 → 0001 0101) and respect the A (LSB) to D (MSB) pin order.', ja: '4 ビットの 2 進数 1111（15）は有効な BCD ではなく、74LS47 は非数字の図形を出し、他のデコーダでは消灯することもあります。複数桁の十進数は 1 桁ずつ 4 ビット BCD に直し（15 → 0001 0101）、A（LSB）から D（MSB）の順も確認しましょう。', ko: '4비트 2진수 1111(15)은 유효한 BCD가 아니어서 74LS47은 비숫자 도형을 내고 다른 디코더는 소등할 수 있습니다. 여러 자리 십진수는 자리마다 4비트 BCD로 바꾸고(15 → 0001 0101), A(최하위)에서 D(최상위) 순서도 확인하세요.' } },
    { title: { zh: '扫描频率太低或换位不消隐', en: 'Scanning too slowly or switching digits without blanking', ja: '走査が遅すぎる／消灯せずに桁を切り替える', ko: '스캔이 너무 느리거나 소등 없이 자리를 바꿈' }, text: { zh: '每位刷新率低于约 50 Hz 会看到闪烁；段码和位选同时变化时，上一位的段码会瞬间串到下一位，形成“鬼影”。应先把段码消隐，再切换位选，最后送出新段码。', en: 'Below about 50 Hz per digit the display visibly flickers; when segment code and digit select change together, the old code briefly leaks into the next digit as ghosting. Blank the segment code first, switch digit select, then apply the new code.', ja: '各桁のリフレッシュレートが約 50 Hz を下回るとちらつきが見えます。セグメントコードと桁選択を同時に変えると、前の桁のコードが次の桁に一瞬漏れてゴーストになります。まずセグメントを消灯し、桁選択を切り替えてから新しいコードを出します。', ko: '자리당 갱신률이 약 50 Hz 아래로 내려가면 깜빡임이 보입니다. 세그먼트 코드와 자리 선택을 동시에 바꾸면 이전 자리의 코드가 다음 자리로 잠깐 새어 고스트가 생깁니다. 세그먼트를 먼저 소등하고, 자리 선택을 바꾼 뒤, 새 코드를 내보내세요.' } },
  ],
  examTips: {
    zh: [
      '共阳数码管公共端接高电平（+5 V），段引脚给低电平（0）才点亮；共阴相反。段码题先确认共阴/共阳，再决定是否取反。',
      '背熟 0–9 的字形：0 = a b c d e f（不含 g）、1 = b c、7 = a b c、8 = 七段全亮；注意 a 是最低位还是最高位，小数点 dp 单独一位。',
      '74LS47 低有效集电极开路输出配共阳，74LS48 高有效配共阴；LT′ 试灯全亮，BI/RBO′、RBI′ 用于消隐和灭前导零。',
      '段电流 $I_F=\\frac{V_{CC}-V_F-V_{OL}}{R}$；N 位动态扫描时每位占空比 $1/N$，平均电流是峰值的 $1/N$。',
    ],
    en: [
      'A common-anode display ties its common pin high (+5 V) and lights a segment with a low (0); common cathode is the opposite. Decide the polarity before you write or invert a segment code.',
      'Memorize the glyphs: 0 = a b c d e f (no g), 1 = b c, 7 = a b c, 8 = all seven; check whether a is the LSB or MSB, and remember dp is a separate bit.',
      '74LS47: active-low open-collector outputs for common anode; 74LS48: active-high outputs for common cathode; LT′ is lamp test, while BI/RBO′ and RBI′ handle blanking and leading-zero suppression.',
      'Segment current $I_F=\\frac{V_{CC}-V_F-V_{OL}}{R}$; in N-digit multiplexing each digit conducts for $1/N$ of the time, so average current is $1/N$ of peak.',
    ],
    ja: [
      '共陽極ディスプレイは共通端を High（+5 V）にし、セグメントピンを Low（0）にすると点灯します。共陰極は逆です。セグメントコードを書く前に極性を確認しましょう。',
      '字形を覚える：0 = a b c d e f（g なし）、1 = b c、7 = a b c、8 = 7 本すべて。a が最下位か最上位かを確認し、小数点 dp は別ビットです。',
      '74LS47 はアクティブ Low オープンコレクタ出力で共陽極用、74LS48 はアクティブ High 出力で共陰極用。LT′ はランプテスト、BI/RBO′ と RBI′ は消灯と先頭ゼロ消去に使います。',
      'セグメント電流 $I_F=\\frac{V_{CC}-V_F-V_{OL}}{R}$。N 桁のダイナミック点灯では各桁の通流時間が $1/N$ なので、平均電流はピークの $1/N$ です。',
    ],
    ko: [
      '공통 애노드 표시기는 공통 핀을 하이(+5 V)에 두고 세그먼트 핀을 로우(0)로 만들 때 켜지며, 공통 캐소드는 반대입니다. 세그먼트 코드를 쓰거나 반전하기 전에 극성을 먼저 확인하세요.',
      '숫자 모양을 외우세요: 0 = a b c d e f(g 없음), 1 = b c, 7 = a b c, 8 = 일곱 세그먼트 모두. a가 최하위인지 최상위인지 확인하고, 소수점 dp는 별도 비트입니다.',
      '74LS47은 액티브 로우 오픈 컬렉터 출력으로 공통 애노드용, 74LS48은 액티브 하이 출력으로 공통 캐소드용입니다. LT′는 램프 테스트, BI/RBO′와 RBI′는 소등과 앞자리 0 제거에 씁니다.',
      '세그먼트 전류 $I_F=\\frac{V_{CC}-V_F-V_{OL}}{R}$. N자리 동적 스캔에서 각 자리의 통전 시간은 $1/N$이므로 평균 전류는 피크의 $1/N$입니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '共阳极七段数码管公共端接 +5 V，要让某一段点亮，该段的引脚应接什么电平？', en: 'A common-anode seven-segment display has its common pin tied to +5 V. What level must a segment pin be driven to in order to light that segment?', ja: '共陽極 7 セグメントディスプレイの共通端を +5 V に接続しました。あるセグメントを点灯させるには、そのセグメントピンを何レベルにすればよい？', ko: '공통 애노드 7세그먼트 표시기의 공통 핀을 +5 V에 연결했습니다. 특정 세그먼트를 켜려면 그 세그먼트 핀에 어떤 레벨을 주어야 할까요?' },
      options: {
        zh: ['高电平（+5 V）', '低电平（约 0 V）', '高阻悬空', '负电压（−5 V）'],
        en: ['A high level (+5 V)', 'A low level (about 0 V)', 'High impedance (floating)', 'A negative voltage (−5 V)'],
        ja: ['High レベル（+5 V）', 'Low レベル（約 0 V）', 'ハイインピーダンス（開放）', '負電圧（−5 V）'],
        ko: ['하이 레벨(+5 V)', '로우 레벨(약 0 V)', '하이 임피던스(개방)', '음전압(−5 V)'],
      },
      answer: 1,
      explain: {
        zh: '共阳数码管内部所有 LED 的阳极都连在公共端 +5 V 上，只有把某段阴极引脚拉低（约 0 V），该段 LED 才正向导通发光；若给高电平，两端几乎等电位，没有电流。悬空则状态不确定，负电压也不符合正常驱动方式。',
        en: 'In a common-anode display all LED anodes share the +5 V common pin, so a segment conducts and lights only when its cathode pin is pulled low (about 0 V); a high level leaves almost no voltage across the LED and no current flows. Floating leaves the state undefined, and a negative voltage is not how these displays are driven.',
        ja: '共陽極ディスプレイでは全 LED の陽極が共通端 +5 V につながっています。セグメントの陰極ピンを Low（約 0 V）に引いたときだけ順方向に導通して発光します。High では両端の電位差がほとんどなく電流が流れません。開放では状態が不定になり、負電圧も通常の駆動方法ではありません。',
        ko: '공통 애노드 표시기에서는 모든 LED의 애노드가 공통 핀 +5 V에 연결되어 있으므로, 세그먼트 캐소드 핀을 로우(약 0 V)로 당길 때만 순방향으로 도통해 빛납니다. 하이를 주면 양단 전위차가 거의 없어 전류가 흐르지 않습니다. 개방하면 상태가 불확정하고, 음전압도 일반적인 구동 방식이 아닙니다.',
      },
    },
    {
      question: { zh: '共阴极数码管按 dp g f e d c b a 组成 8 位段码（a 为最低位，dp 不亮）。显示数字“3”时，段码应是？', en: 'A common-cathode display uses an 8-bit code ordered dp g f e d c b a (a is the LSB, dp off). Which code displays the digit 3?', ja: '共陰極ディスプレイを dp g f e d c b a の 8 ビットコード（a が最下位、dp 消灯）で駆動します。数字「3」を表示するコードはどれ？', ko: '공통 캐소드 표시기를 dp g f e d c b a 순서의 8비트 코드(a가 최하위 비트, dp 소등)로 구동합니다. 숫자 ‘3’을 표시하는 코드는 무엇일까요?' },
      options: {
        zh: ['0x06', '0x5B', '0x4F', '0x7F'],
        en: ['0x06', '0x5B', '0x4F', '0x7F'],
        ja: ['0x06', '0x5B', '0x4F', '0x7F'],
        ko: ['0x06', '0x5B', '0x4F', '0x7F'],
      },
      answer: 2,
      explain: {
        zh: '“3”点亮 a、b、c、d、g 五段，对应位 a=1、b=1、c=1、d=1、g=1，其余为 0，即 0100 1111₂ = 0x4F。0x06 是“1”（b、c），0x5B 是“2”（a、b、d、e、g），0x7F 是“8”（七段全亮）。',
        en: 'The digit 3 lights segments a, b, c, d and g, so bits a=1, b=1, c=1, d=1, g=1 and the rest 0: 0100 1111₂ = 0x4F. 0x06 is 1 (b, c), 0x5B is 2 (a, b, d, e, g), and 0x7F is 8 (all seven segments).',
        ja: '「3」は a、b、c、d、g の 5 セグメントを点灯するので、a=1、b=1、c=1、d=1、g=1、残りは 0 となり、0100 1111₂ = 0x4F です。0x06 は「1」（b、c）、0x5B は「2」（a、b、d、e、g）、0x7F は「8」（7 本すべて）です。',
        ko: '‘3’은 a, b, c, d, g 다섯 세그먼트를 켜므로 a=1, b=1, c=1, d=1, g=1이고 나머지는 0이어서 0100 1111₂ = 0x4F입니다. 0x06은 ‘1’(b, c), 0x5B는 ‘2’(a, b, d, e, g), 0x7F는 ‘8’(일곱 세그먼트 모두)입니다.',
      },
    },
    {
      question: { zh: '5 V 供电的共阴数码管，红色段 $V_F=2.0$ V，希望每段电流约 10 mA，由 74LS47 灌电流驱动（低电平约 0.3 V）。每段限流电阻约为？', en: 'A 5 V common-cathode display has red segments with $V_F=2.0$ V and should run at about 10 mA per segment, sunk by a 74LS47 (low level about 0.3 V). The series resistor per segment is about:', ja: '5 V 電源の共陰極ディスプレイで、赤色セグメントの $V_F=2.0$ V、セグメント電流約 10 mA を 74LS47 の吸い込み（Low レベル約 0.3 V）で得たい。各セグメントの直列抵抗はおよそ？', ko: '5 V 전원의 공통 캐소드 표시기에서 빨간색 세그먼트 $V_F=2.0$ V, 세그먼트 전류 약 10 mA를 74LS47의 전류 흘려받기(로우 레벨 약 0.3 V)로 얻으려 합니다. 세그먼트마다 필요한 직렬 저항은 약 얼마일까요?' },
      options: {
        zh: ['270 Ω', '50 Ω', '500 Ω', '3 kΩ'],
        en: ['270 Ω', '50 Ω', '500 Ω', '3 kΩ'],
        ja: ['270 Ω', '50 Ω', '500 Ω', '3 kΩ'],
        ko: ['270 Ω', '50 Ω', '500 Ω', '3 kΩ'],
      },
      answer: 0,
      explain: {
        zh: '$R=\\frac{V_{CC}-V_F-V_{OL}}{I_F}=\\frac{5-2.0-0.3}{0.01}=270\\ \\Omega$，正好是标准阻值。50 Ω 时电流约 54 mA，远超 LED 额定值；500 Ω 时只有约 5.4 mA，亮度明显偏暗；3 kΩ 时不足 1 mA，几乎不亮。',
        en: '$R=\\frac{V_{CC}-V_F-V_{OL}}{I_F}=\\frac{5-2.0-0.3}{0.01}=270\\ \\Omega$, a standard value. With 50 Ω the current would be about 54 mA, far above the LED rating; 500 Ω gives only about 5.4 mA and a dim display, while 3 kΩ gives under 1 mA and almost no light.',
        ja: '$R=\\frac{V_{CC}-V_F-V_{OL}}{I_F}=\\frac{5-2.0-0.3}{0.01}=270\\ \\Omega$ で、ちょうど標準値です。50 Ω では約 54 mA となり LED の定格を大きく超えます。500 Ω では約 5.4 mA でかなり暗く、3 kΩ では 1 mA 未満でほとんど光りません。',
        ko: '$R=\\frac{V_{CC}-V_F-V_{OL}}{I_F}=\\frac{5-2.0-0.3}{0.01}=270\\ \\Omega$로 마침 표준값입니다. 50 Ω이면 약 54 mA로 LED 정격을 크게 넘고, 500 Ω이면 약 5.4 mA로 꽤 어두우며, 3 kΩ이면 1 mA도 안 되어 거의 켜지지 않습니다.',
      },
    },
  ],
  related: ['decoder-74hc138', 'not-gate', 'counter-74ls160', 'timer-555', 'resistor'],
  lab: { engine: 'seven-segment' },
  model3d: { kind: 'sevenseg', label: '8.', pins: 10, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第4章 组合逻辑电路（4.4 译码器与显示译码）',
    '核心讲义 · 数电 三、组合逻辑电路：译码器、数据选择器与加法器',
    '核心讲义 · 数电 期末高频考点（共阳数码管电平、译码驱动）',
  ],
};

export default doc;
