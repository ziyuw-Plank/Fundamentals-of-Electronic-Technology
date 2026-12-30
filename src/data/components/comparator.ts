import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'comparator',
  course: 'analog',
  category: 'amplifier',
  chapter: 'analog-10',
  order: 13,
  level: 'core',
  name: {
    zh: '电压比较器',
    en: 'Voltage Comparator',
    ja: '電圧比較器（コンパレータ）',
    ko: '전압 비교기(컴퍼레이터)',
  },
  alias: {
    zh: '比较器 / 电压比较器 / Comparator',
    en: 'Comparator / Voltage comparator',
    ja: 'コンパレータ / 電圧比較器 / Comparator',
    ko: '비교기 / 전압 비교기 / Comparator',
  },
  symbol: 'comparator',
  tagline: {
    zh: '模拟世界的“1 位裁判”：只回答输入电压比参考高还是低，输出永远只有高、低两态。',
    en: 'The one-bit referee of the analog world: it answers only whether the input sits above or below a reference, and its output has just two states.',
    ja: 'アナログ世界の 1 ビット審判。入力電圧が基準より高いか低いかだけを判定し、出力は常にハイかローの 2 状態です。',
    ko: '아날로그 세계의 1비트 심판. 입력 전압이 기준보다 높은지 낮은지만 판정하며 출력은 항상 하이 또는 로우 두 상태뿐입니다.',
  },
  analogy: {
    zh: '比较器像一扇被弹簧顶住的单向闸门，或一个“只能全开或全关”的电灯开关：水位（输入电压）一旦漫过门槛（阈值），闸门“啪”地一下全开；水位退到门槛以下，又“啪”地全关，中间没有半开状态。带上正反馈（滞回）的比较器更像带记忆的门闩：一旦被推开，就算水位在门槛附近来回晃动，也要退到明显更低的位置才会关上。这样，水面上的小波纹（噪声）就骗不开也关不上它，输出干净利落。',
    en: 'A comparator is like a spring-loaded gate or a light switch that can only be fully on or fully off: the moment the water level (input voltage) rises past the sill (threshold), the gate snaps wide open; when the level falls below, it snaps shut, with no half-open state in between. Add positive feedback (hysteresis) and it becomes a latch with memory: once opened, it refuses to close until the water drops well below the sill. Small ripples on the surface (noise) can no longer trick it into chattering, so the output stays clean.',
    ja: 'コンパレータは、バネで押さえられた一方通行のゲート、あるいは「全開か全閉しかない」照明スイッチのようなものです。水位（入力電圧）が敷居（しきい値）を越えた瞬間にゲートはパチンと全開し、水位が下がればパチンと閉じます。中途半端な状態はありません。正帰還（ヒステリシス）を付けると記憶付きの掛け金のようになり、一度開いたら水位が敷居の近くで揺れても、はっきり下がるまで閉じません。水面の小さな波（雑音）にだまされてチャタリングすることもなくなり、出力はきれいに保たれます。',
    ko: '비교기는 스프링으로 눌린 일방통행 문, 또는 ‘완전히 열리거나 완전히 닫히는’ 전등 스위치와 같습니다. 수위(입력 전압)가 문턱(임계값)을 넘는 순간 문이 철컥 하고 활짝 열리고, 수위가 내려가면 다시 철컥 닫힙니다. 중간 상태는 없습니다. 정귀환(히스테리시스)을 더하면 기억이 있는 빗장처럼 되어, 한 번 열리면 수위가 문턱 근처에서 흔들려도 확실히 낮아질 때까지 닫히지 않습니다. 그래서 수면의 작은 물결(잡음)에 속아 덜컹거리지 않고 출력이 깔끔하게 유지됩니다.',
  },
  overview: {
    zh: '电压比较器是工作在开环或正反馈状态的高增益电路，它比较同相输入 $v_P$ 与反相输入 $v_N$（或输入与参考电压 $V_{REF}$），根据二者大小让输出只停留在高电平 $V_{OH}$ 或低电平 $V_{OL}$ 之一。它通常由专用集成比较器（如 LM393、LM339）或开环运放构成：专用比较器没有频率补偿电容，翻转快（响应时间可到微秒级，高速型号可达纳秒级），但增益、失调和共模指标不如精密运放；LM393 采用集电极开路输出，使用时必须外接上拉电阻。比较器只有在输出翻转的瞬间两输入才近似相等，平时不满足虚短，因此绝不能套用运放的虚短公式；它的典型用途是过零检测、电平阈值报警、把正弦/三角波整形成方波、窗口检测，以及作为模拟与数字系统之间的 1 位接口。加入正反馈构成滞回比较器（施密特触发器）后，上、下两个门限能有效抑制阈值附近的噪声抖动。',
    en: 'A voltage comparator is a high-gain circuit run open-loop or with positive feedback that compares its non-inverting input $v_P$ with its inverting input $v_N$ (or an input against a reference $V_{REF}$) and parks its output at either a high level $V_{OH}$ or a low level $V_{OL}$. It is built from a dedicated IC comparator (LM393, LM339) or an uncompensated op-amp: dedicated comparators omit the frequency-compensation capacitor, so they switch fast (microseconds, down to nanoseconds for high-speed parts), though their gain, offset, and common-mode specs are looser than precision op-amps; the LM393 has an open-collector output and therefore needs an external pull-up resistor. The inputs are equal only at the instant of switching — there is no virtual short during normal operation, so op-amp virtual-short equations do not apply. Typical uses are zero-crossing detection, level alarms, squaring up sine or triangle waves, window detection, and serving as a 1-bit bridge between analog and digital domains. Adding positive feedback turns it into a hysteresis comparator (Schmitt trigger), whose two thresholds suppress noise chatter near the trip point.',
    ja: '電圧比較器（コンパレータ）は、開ループまたは正帰還で使う高利得回路で、非反転入力 $v_P$ と反転入力 $v_N$（または入力と基準電圧 $V_{REF}$）を比較し、出力をハイレベル $V_{OH}$ かローレベル $V_{OL}$ のどちらか一方に落ち着かせます。専用 IC コンパレータ（LM393、LM339 など）または周波数補償のないオペアンプで構成されます。専用コンパレータは補償コンデンサを持たないため応答が速く（マイクロ秒級、高速品はナノ秒級）、その代わり利得・オフセット・同相入力範囲の性能は精密オペアンプに劣ります。LM393 の出力はオープンコレクタなので、外付けのプルアップ抵抗が必須です。2 つの入力がほぼ等しくなるのは切り替わる瞬間だけで、通常動作では仮想短絡は成り立たず、オペアンプの仮想短絡式は使えません。主な用途はゼロクロス検出、レベル警報、正弦波や三角波の方形波整形、ウィンドウ検出、アナログとディジタルの 1 ビットインターフェースです。正帰還を加えてヒステリシス比較器（シュミットトリガ）にすると、上下 2 つのしきい値で切り替わり付近の雑音によるチャタリングを抑えられます。',
    ko: '전압 비교기(컴퍼레이터)는 개루프 또는 정귀환으로 동작하는 고이득 회로로, 비반전 입력 $v_P$와 반전 입력 $v_N$(또는 입력과 기준 전압 $V_{REF}$)을 비교해 출력을 하이 레벨 $V_{OH}$ 또는 로우 레벨 $V_{OL}$ 중 하나에 머물게 합니다. 전용 IC 비교기(LM393, LM339)나 주파수 보상이 없는 연산증폭기로 구성합니다. 전용 비교기는 보상 커패시터가 없어 전환이 빠르지만(마이크로초급, 고속형은 나노초급), 이득·오프셋·동상 입력 범위 성능은 정밀 연산증폭기보다 떨어집니다. LM393의 출력은 오픈 컬렉터이므로 외부 풀업 저항이 반드시 필요합니다. 두 입력이 거의 같아지는 것은 출력이 전환되는 순간뿐이며 평소에는 가상 단락이 성립하지 않으므로 연산증폭기의 가상 단락 공식을 적용하면 안 됩니다. 주요 용도는 영점 검출, 레벨 경보, 사인파·삼각파의 구형파 정형, 윈도 검출, 아날로그와 디지털 사이의 1비트 인터페이스입니다. 정귀환을 더해 히스테리시스 비교기(슈미트 트리거)로 만들면 상·하 두 임계값 덕분에 전환점 근처의 잡음 떨림을 억제할 수 있습니다.',
  },
  principle: [
    {
      title: {
        zh: '① 开环比较：两个输入、两种输出状态',
        en: '① Open-loop comparison: two inputs, two output states',
        ja: '① 開ループ比較：2 つの入力、2 つの出力状態',
        ko: '① 개루프 비교: 두 입력, 두 출력 상태',
      },
      text: {
        zh: '比较器的核心是开环（或正反馈）的高增益差分级：$v_O=A_{od}(v_P-v_N)$，但输出被电源限制在 $V_{OL}$ 与 $V_{OH}$ 之间。由于 $A_{od}$ 通常达 $10^5$，只要 $v_P-v_N$ 超过约 $V_{OM}/A_{od}$（例如 10 V / $10^5$ = 0.1 mV），输出就从一个极端跳到另一个极端，线性区窄得几乎看不见，电压传输特性就是在 $v_P=v_N$ 处的一条近乎垂直的跳变线。因此输出只有两种状态：$v_P>v_N$ 时 $v_O=V_{OH}$，$v_P<v_N$ 时 $v_O=V_{OL}$。按输入接法分为反相和同相：反相比较器把 $v_i$ 接反相端、$V_{REF}$ 接同相端，$v_i>V_{REF}$ 时输出低电平；同相比较器把 $v_i$ 接同相端，$v_i>V_{REF}$ 时输出高电平；$V_{REF}=0$ 就是过零比较器。数值例：反相过零比较器用 $\\pm12$ V 供电、$V_{OM}=\\pm10.5$ V，输入 $v_i=2\\sin(2\\pi\\cdot1000t)$ V，输出是 1 kHz 方波：$v_i>0$ 的半周期输出 $-10.5$ V，$v_i<0$ 时输出 $+10.5$ V。若改用单电源专用比较器 LM393 并把开集输出上拉到 5 V，输出就直接是 0 V/5 V 的逻辑方波，成为模拟与数字之间的 1 位接口。',
        en: 'A comparator is a high-gain differential stage run open-loop (or with positive feedback): $v_O=A_{od}(v_P-v_N)$, with the output limited between $V_{OL}$ and $V_{OH}$ by the supplies. Because $A_{od}$ is typically $10^5$ or more, once $v_P-v_N$ exceeds roughly $V_{OM}/A_{od}$ (for example 10 V / $10^5$ = 0.1 mV) the output snaps from one extreme to the other; the linear region is almost invisibly thin, so the voltage transfer characteristic is a near-vertical jump at $v_P=v_N$. The output therefore has only two states: $v_O=V_{OH}$ when $v_P>v_N$, and $v_O=V_{OL}$ when $v_P<v_N$. Wiring sets the polarity: an inverting comparator puts $v_i$ at the inverting input and $V_{REF}$ at the non-inverting input, so $v_i>V_{REF}$ gives the low state; a non-inverting comparator puts $v_i$ at the non-inverting input and gives the high state when $v_i>V_{REF}$; $V_{REF}=0$ makes it a zero-crossing detector. Example: an inverting zero-crossing comparator on $\\pm12$ V supplies with $V_{OM}=\\pm10.5$ V driven by $v_i=2\\sin(2\\pi\\cdot1000t)$ V outputs a 1 kHz square wave: $-10.5$ V while $v_i>0$ and $+10.5$ V while $v_i<0$. Replace it with a single-supply LM393 whose open-collector output is pulled up to 5 V, and the output becomes a clean 0 V/5 V logic square wave — a 1-bit interface between analog and digital.',
        ja: 'コンパレータの本体は、開ループ（または正帰還）で使う高利得の差動段です。$v_O=A_{od}(v_P-v_N)$ ですが、出力は電源によって $V_{OL}$ と $V_{OH}$ の間に制限されます。$A_{od}$ は通常 $10^5$ 以上あるので、$v_P-v_N$ が約 $V_{OM}/A_{od}$（例えば 10 V / $10^5$ = 0.1 mV）を超えただけで出力は一方の極端から他方へ飛び移ります。線形領域はほとんど見えないほど狭く、電圧伝達特性は $v_P=v_N$ でほぼ垂直に跳ぶ線になります。したがって出力は 2 状態だけです。$v_P>v_N$ なら $v_O=V_{OH}$、$v_P<v_N$ なら $v_O=V_{OL}$ です。入力の接続で極性が決まり、反相コンパレータは $v_i$ を反転入力、$V_{REF}$ を非反転入力に入れるので $v_i>V_{REF}$ で出力は Low になります。同相コンパレータは $v_i$ を非反転入力に入れ、$v_i>V_{REF}$ で High になります。$V_{REF}=0$ がゼロクロス検出器です。数値例：$\\pm12$ V 電源、$V_{OM}=\\pm10.5$ V の反相ゼロクロスコンパレータに $v_i=2\\sin(2\\pi\\cdot1000t)$ V を入れると、出力は 1 kHz の方形波になり、$v_i>0$ の半周期は $-10.5$ V、$v_i<0$ では $+10.5$ V です。単電源の LM393 を使い、オープンコレクタ出力を 5 V にプルアップすれば、出力はそのまま 0 V/5 V の論理方形波となり、アナログとディジタルの 1 ビットインターフェースになります。',
        ko: '비교기의 핵심은 개루프(또는 정귀환)로 동작하는 고이득 차동단입니다. $v_O=A_{od}(v_P-v_N)$이지만 출력은 전원에 의해 $V_{OL}$과 $V_{OH}$ 사이로 제한됩니다. $A_{od}$가 보통 $10^5$ 이상이므로 $v_P-v_N$이 약 $V_{OM}/A_{od}$(예: 10 V / $10^5$ = 0.1 mV)만 넘어도 출력은 한쪽 극단에서 다른 극단으로 튀어 오릅니다. 선형 영역은 거의 보이지 않을 만큼 좁아 전압 전달 특성은 $v_P=v_N$에서 거의 수직으로 점프하는 선이 됩니다. 따라서 출력은 두 상태뿐입니다. $v_P>v_N$이면 $v_O=V_{OH}$, $v_P<v_N$이면 $v_O=V_{OL}$입니다. 입력 연결이 극성을 정합니다. 반전 비교기는 $v_i$를 반전 입력에, $V_{REF}$를 비반전 입력에 넣으므로 $v_i>V_{REF}$일 때 출력이 로우가 됩니다. 비반전 비교기는 $v_i$를 비반전 입력에 넣어 $v_i>V_{REF}$일 때 하이가 됩니다. $V_{REF}=0$이면 영점 검출기입니다. 예: $\\pm12$ V 전원, $V_{OM}=\\pm10.5$ V의 반전 영점 비교기에 $v_i=2\\sin(2\\pi\\cdot1000t)$ V를 넣으면 출력은 1 kHz 구형파가 되어 $v_i>0$인 반주기에는 $-10.5$ V, $v_i<0$이면 $+10.5$ V입니다. 단일 전원 LM393을 쓰고 오픈 컬렉터 출력을 5 V로 풀업하면 출력은 곧바로 0 V/5 V 논리 구형파가 되어 아날로그와 디지털 사이의 1비트 인터페이스가 됩니다.',
      },
    },
    {
      title: {
        zh: '② 单门限怕噪声？用正反馈造出上下两个门限',
        en: '② Single threshold is noise-sensitive? Add positive feedback for two thresholds',
        ja: '② 単一しきい値は雑音に弱い？正帰還で上下 2 つのしきい値を作る',
        ko: '② 단일 임계값은 잡음에 약하다? 정귀환으로 상·하 두 임계값을 만든다',
      },
      text: {
        zh: '单门限比较器只有一个阈值，输入在阈值附近缓慢变化或叠加噪声时，输出会在高低电平之间反复抖动，产生一串错误脉冲。解决办法是从输出向同相端引入正反馈：典型反相滞回比较器中，输入 $v_i$ 直接接反相端（$v_N=v_i$），同相端 $v_P$ 由参考电压 $V_{REF}$ 经 $R_2$、输出 $v_O$ 经 $R_1$ 共同分压，理想运放输入不取电流，由叠加定理得 $v_+=\\frac{R_2V_{REF}+R_1v_O}{R_1+R_2}$。输出只有 $V_{OH}$ 或 $V_{OL}$ 两种可能，所以 $v_+$ 也只有两个值：$v_O=V_{OH}$ 时为上门限 $V_{TU}=\\frac{R_2V_{REF}+R_1V_{OH}}{R_1+R_2}$，$v_O=V_{OL}$ 时为下门限 $V_{TL}=\\frac{R_2V_{REF}+R_1V_{OL}}{R_1+R_2}$；回差 $\\Delta V_T=V_{TU}-V_{TL}=\\frac{R_1(V_{OH}-V_{OL})}{R_1+R_2}$。翻转发生在 $v_i=v_+$ 的瞬间，正反馈又会加速这一过程（再生翻转），输出不会停在中间。真题算例：$V_{OH}=+6$ V、$V_{OL}=-6$ V、$V_{REF}=9$ V、$R_1=2R_2$，则 $v_+=3+\\frac{2}{3}v_O$：$v_O=+6$ V 时 $V_{TU}=3+4=+7$ V，$v_O=-6$ V 时 $V_{TL}=3-4=-1$ V，回差 $8$ V；输入降到 $-1$ V 以下时输出高，升到 $+7$ V 以上时输出低，中间 $8$ V 区间保持原状态。若 $V_{REF}=0$，门限对称：$V_{TU}=+R_1V_{OM}/(R_1+R_2)$、$V_{TL}=-R_1V_{OM}/(R_1+R_2)$；增大 $R_1/R_2$ 可加宽回差、提高抗噪能力，但会加大缓慢信号翻转的相位滞后与门限误差。',
        en: 'A single-threshold comparator has one trip point, so a slow or noisy input hovering near it makes the output chatter between high and low, generating bursts of false pulses. The cure is positive feedback from the output to the non-inverting input. In the standard inverting hysteresis comparator, the input $v_i$ drives the inverting pin directly ($v_N=v_i$), while $v_P$ is the superposition of $V_{REF}$ through $R_2$ and the output $v_O$ through $R_1$; the ideal input draws no current, so $v_+=\\frac{R_2V_{REF}+R_1v_O}{R_1+R_2}$. Since the output can only be $V_{OH}$ or $V_{OL}$, $v_+$ takes only two values: the upper threshold $V_{TU}=\\frac{R_2V_{REF}+R_1V_{OH}}{R_1+R_2}$ when $v_O=V_{OH}$, and the lower threshold $V_{TL}=\\frac{R_2V_{REF}+R_1V_{OL}}{R_1+R_2}$ when $v_O=V_{OL}$; the hysteresis width is $\\Delta V_T=V_{TU}-V_{TL}=\\frac{R_1(V_{OH}-V_{OL})}{R_1+R_2}$. Switching occurs when $v_i$ reaches the currently active $v_+$, and positive feedback regeneratively accelerates the transition so the output never lingers in between. Worked exam example: $V_{OH}=+6$ V, $V_{OL}=-6$ V, $V_{REF}=9$ V, $R_1=2R_2$ gives $v_+=3+\\frac{2}{3}v_O$; with $v_O=+6$ V, $V_{TU}=3+4=+7$ V, and with $v_O=-6$ V, $V_{TL}=3-4=-1$ V, so $\\Delta V_T=8$ V. The output is high for $v_i<-1$ V, stays high until $v_i$ rises past $+7$ V, then goes low and stays low until $v_i$ falls below $-1$ V — inside the 8 V band it remembers its state. With $V_{REF}=0$ the thresholds are symmetric, $V_{TU}=+R_1V_{OM}/(R_1+R_2)$ and $V_{TL}=-R_1V_{OM}/(R_1+R_2)$; a larger $R_1/R_2$ widens the hysteresis for better noise immunity, at the cost of more phase lag and threshold error on slowly varying signals.',
        ja: '単一しきい値のコンパレータは転換点が 1 つだけなので、入力がその付近でゆっくり変化したり雑音が重なったりすると、出力は High と Low の間で細かく往復し、誤ったパルスを連発します。これを防ぐのが、出力から非反転入力へ戻す正帰還です。代表的な反相ヒステリシスコンパレータでは、入力 $v_i$ を反転入力へ直接入れ（$v_N=v_i$）、非反転入力 $v_P$ は基準電圧 $V_{REF}$ を $R_2$ 経由、出力 $v_O$ を $R_1$ 経由で重ね合わせた電位になります。理想入力は電流を取らないので $v_+=\\frac{R_2V_{REF}+R_1v_O}{R_1+R_2}$ です。出力は $V_{OH}$ か $V_{OL}$ しかないため、$v_+$ も 2 つの値だけを取ります。$v_O=V_{OH}$ のとき上がりしきい値 $V_{TU}=\\frac{R_2V_{REF}+R_1V_{OH}}{R_1+R_2}$、$v_O=V_{OL}$ のとき下がりしきい値 $V_{TL}=\\frac{R_2V_{REF}+R_1V_{OL}}{R_1+R_2}$ で、ヒステリシス幅は $\\Delta V_T=V_{TU}-V_{TL}=\\frac{R_1(V_{OH}-V_{OL})}{R_1+R_2}$ です。出力は現在有効な $v_+$ に $v_i$ が達した瞬間に反転し、正帰還が再生作用で切り替わりを加速するので中間状態に留まりません。過去問の例：$V_{OH}=+6$ V、$V_{OL}=-6$ V、$V_{REF}=9$ V、$R_1=2R_2$ なら $v_+=3+\\frac{2}{3}v_O$ です。$v_O=+6$ V で $V_{TU}=3+4=+7$ V、$v_O=-6$ V で $V_{TL}=3-4=-1$ V、$\\Delta V_T=8$ V となります。$v_i<-1$ V で出力は High、$v_i$ が $+7$ V を越えるまで High を保ち、越えると Low になって $v_i$ が $-1$ V を下回るまで Low を保ちます。8 V の幅の中では直前の状態を記憶します。$V_{REF}=0$ なら $V_{TU}=+R_1V_{OM}/(R_1+R_2)$、$V_{TL}=-R_1V_{OM}/(R_1+R_2)$ と対称になり、$R_1/R_2$ を大きくすると耐雑音性は上がりますが、ゆっくりした信号に対する位相遅れやしきい値誤差は増えます。',
        ko: '단일 임계값 비교기는 전환점이 하나뿐이라 입력이 그 근처에서 천천히 변하거나 잡음이 겹치면 출력이 하이와 로우 사이를 자꾸 오가며 잘못된 펄스를 쏟아 냅니다. 해결책은 출력에서 비반전 입력으로 정귀환을 거는 것입니다. 대표적인 반전 히스테리시스 비교기에서는 입력 $v_i$가 반전 입력에 직접 들어가고($v_N=v_i$), 비반전 입력 $v_P$는 기준 전압 $V_{REF}$가 $R_2$를 통해, 출력 $v_O$가 $R_1$을 통해 겹쳐진 전위입니다. 이상 입력은 전류를 끌어오지 않으므로 $v_+=\\frac{R_2V_{REF}+R_1v_O}{R_1+R_2}$입니다. 출력은 $V_{OH}$ 또는 $V_{OL}$뿐이므로 $v_+$도 두 값만 가집니다. $v_O=V_{OH}$일 때 상위 임계값 $V_{TU}=\\frac{R_2V_{REF}+R_1V_{OH}}{R_1+R_2}$, $v_O=V_{OL}$일 때 하위 임계값 $V_{TL}=\\frac{R_2V_{REF}+R_1V_{OL}}{R_1+R_2}$이며 히스테리시스 폭은 $\\Delta V_T=V_{TU}-V_{TL}=\\frac{R_1(V_{OH}-V_{OL})}{R_1+R_2}$입니다. 출력은 현재 유효한 $v_+$에 $v_i$가 닿는 순간 뒤집히고, 정귀환이 재생 작용으로 전환을 가속해 중간 상태에 머물지 않습니다. 기출 예: $V_{OH}=+6$ V, $V_{OL}=-6$ V, $V_{REF}=9$ V, $R_1=2R_2$이면 $v_+=3+\\frac{2}{3}v_O$입니다. $v_O=+6$ V일 때 $V_{TU}=3+4=+7$ V, $v_O=-6$ V일 때 $V_{TL}=3-4=-1$ V로 $\\Delta V_T=8$ V입니다. $v_i<-1$ V이면 출력은 하이이고 $v_i$가 $+7$ V를 넘을 때까지 하이를 유지하며, 넘으면 로우가 되어 $v_i$가 $-1$ V 아래로 내려갈 때까지 로우를 유지합니다. 8 V 폭 안에서는 직전 상태를 기억합니다. $V_{REF}=0$이면 $V_{TU}=+R_1V_{OM}/(R_1+R_2)$, $V_{TL}=-R_1V_{OM}/(R_1+R_2)$로 대칭이고, $R_1/R_2$를 키우면 잡음 내성은 좋아지지만 느린 신호에 대한 위상 지연과 임계값 오차가 커집니다.',
      },
    },
    {
      title: {
        zh: '③ 传输特性与输出波形：矩形回线和画法',
        en: '③ Transfer characteristic and output waveform: the hysteresis loop and how to draw it',
        ja: '③ 伝達特性と出力波形：ヒステリシスループと作図法',
        ko: '③ 전달 특성과 출력 파형: 히스테리시스 루프와 그리는 법',
      },
      text: {
        zh: '滞回比较器的电压传输特性是一个矩形回线：在 $V_{TL}$ 和 $V_{TU}$ 处各有一条竖直线，箭头方向相反。对反相输入型（$v_i$ 接反相端）：$v_i$ 上升穿过 $V_{TU}$ 时输出由 $V_{OH}$ 跳变到 $V_{OL}$（向下箭头）；$v_i$ 下降穿过 $V_{TL}$ 时输出由 $V_{OL}$ 跳变到 $V_{OH}$（向上箭头）；$V_{TL}<v_i<V_{TU}$ 区间内输出保持原态。对同相输入型（输入经电阻加到同相端、反相端接参考），翻转方向相反、回线箭头反向，但门限仍由“$v_P=v_N$ 分别代入 $v_O=V_{OH}$ 与 $V_{OL}$”联立求出。画输出波形时：先在输入波形图上画出 $V_{TU}$、$V_{TL}$ 两条水平线，由初始状态出发，只有当输入向上穿过 $V_{TU}$（反相型）或向下穿过 $V_{TL}$ 时才翻转，其余时间输出保持在 $V_{OH}$ 或 $V_{OL}$；若用稳压管限幅，$V_{OH}=+V_Z$、$V_{OL}=-V_Z$（忽略稳压管正向压降）。例：$V_{OH}=+6$ V、$V_{OL}=-6$ V、$V_{TL}=-1$ V、$V_{TU}=+7$ V，输入 $v_i=5\\sin(\\omega t)$ V 的三角波时，正峰 $+5$ V 达不到 $+7$ V，所以输出始终保持高电平 $+6$ V；只有输入幅度超过 $7$ V（或把 $V_{REF}$ 调低）输出才会翻转——滞回比较器对幅度不够的信号可能完全不响应。抗噪原理也在这里：幅度小于 $\\Delta V_T$ 的噪声无法让输入再次越过有效门限，输出就不会反复抖动。',
        en: 'The voltage transfer characteristic of a hysteresis comparator is a rectangular loop: vertical segments at $V_{TL}$ and $V_{TU}$ with opposite arrows. For the inverting-input version ($v_i$ at the inverting pin): when $v_i$ rises through $V_{TU}$, the output jumps from $V_{OH}$ to $V_{OL}$ (downward arrow); when $v_i$ falls through $V_{TL}$, the output jumps from $V_{OL}$ to $V_{OH}$ (upward arrow); for $V_{TL}<v_i<V_{TU}$ the output holds its previous state. For the non-inverting version (input through a resistor to the non-inverting pin, reference at the inverting pin) the switching directions and arrows reverse, but the thresholds are still found by setting $v_P=v_N$ with $v_O=V_{OH}$ and $v_O=V_{OL}$. To draw the output waveform, first mark $V_{TU}$ and $V_{TL}$ as horizontal lines on the input plot, start from the known initial state, and flip the output only when the input crosses the active threshold — upward through $V_{TU}$ for the inverting configuration, downward through $V_{TL}$ — holding $V_{OH}$ or $V_{OL}$ otherwise; with back-to-back Zener clamping, $V_{OH}=+V_Z$ and $V_{OL}=-V_Z$ (ignoring the forward diode drop). Example: with $V_{OH}=+6$ V, $V_{OL}=-6$ V, $V_{TL}=-1$ V, $V_{TU}=+7$ V and a triangle input $v_i=5\\sin(\\omega t)$ V, the $+5$ V peak never reaches $+7$ V, so the output stays at $+6$ V forever; a signal must swing beyond $7$ V (or $V_{REF}$ must be lowered) to toggle the stage — a hysteresis comparator can completely ignore a signal whose amplitude is too small. The same mechanism explains noise immunity: noise smaller than $\\Delta V_T$ cannot push the input back across the active threshold, so the output does not chatter.',
        ja: 'ヒステリシスコンパレータの電圧伝達特性は矩形のループです。$V_{TL}$ と $V_{TU}$ にそれぞれ上下方向の矢印をもつ垂直線が立ちます。反相入力形（$v_i$ を反転入力へ）では、$v_i$ が $V_{TU}$ を上向きに越えると出力は $V_{OH}$ から $V_{OL}$ へ跳び（下向き矢印）、$v_i$ が $V_{TL}$ を下向きに越えると $V_{OL}$ から $V_{OH}$ へ跳びます（上向き矢印）。$V_{TL}<v_i<V_{TU}$ では直前の状態を保ちます。同相入力形（入力を抵抗経由で非反転入力へ、反転入力に基準）では向きと矢印が逆になりますが、しきい値は同様に「$v_P=v_N$ に $v_O=V_{OH}$ と $V_{OL}$ をそれぞれ代入」して求めます。出力波形を描くときは、入力波形に $V_{TU}$ と $V_{TL}$ の水平線を引き、既知の初期状態から出発し、有効なしきい値（反相形なら上向きに $V_{TU}$、下向きに $V_{TL}$）を越えたときだけ反転させ、それ以外は $V_{OH}$ か $V_{OL}$ の水平線を保ちます。ツェナーダイオードで両方向をクランプする場合は $V_{OH}=+V_Z$、$V_{OL}=-V_Z$ です（順方向降下は無視）。例：$V_{OH}=+6$ V、$V_{OL}=-6$ V、$V_{TL}=-1$ V、$V_{TU}=+7$ V で、入力が三角波 $v_i=5\\sin(\\omega t)$ V のとき、$+5$ V の山は $+7$ V に届かないので出力は $+6$ V のままです。反転させるには $7$ V を越える振幅が必要か、$V_{REF}$ を下げる必要があります。振幅が足りない信号にはまったく反応しないことがあるのがヒステリシスコンパレータの特徴です。同じ仕組みで、$\\Delta V_T$ より小さい雑音では有効なしきい値を再び越えられないため、出力はチャタリングしません。',
        ko: '히스테리시스 비교기의 전압 전달 특성은 직사각형 루프입니다. $V_{TL}$과 $V_{TU}$에 각각 반대 방향 화살표가 있는 수직선이 서고, $V_{TL}<v_i<V_{TU}$ 구간에서는 직전 상태를 유지합니다. 반전 입력형($v_i$를 반전 핀에)에서는 $v_i$가 $V_{TU}$를 상승하며 지나갈 때 출력이 $V_{OH}$에서 $V_{OL}$로(아래쪽 화살표), $v_i$가 $V_{TL}$을 하강하며 지나갈 때 $V_{OL}$에서 $V_{OH}$로(위쪽 화살표) 점프합니다. 비반전형(입력을 저항을 통해 비반전 핀에, 기준은 반전 핀에)은 방향과 화살표가 반대이지만, 임계값은 마찬가지로 $v_P=v_N$에 $v_O=V_{OH}$와 $V_{OL}$을 각각 넣어 구합니다. 출력 파형을 그릴 때는 입력 파형에 $V_{TU}$와 $V_{TL}$ 수평선을 긋고 알려진 초기 상태에서 출발해, 유효 임계값(반전형이면 상승 시 $V_{TU}$, 하강 시 $V_{TL}$)을 넘을 때만 출력을 뒤집고 그 밖에는 $V_{OH}$ 또는 $V_{OL}$ 수평선을 유지합니다. 제너 다이오드로 양방향을 클램프하면 $V_{OH}=+V_Z$, $V_{OL}=-V_Z$입니다(순방향 전압 강하는 무시). 예: $V_{OH}=+6$ V, $V_{OL}=-6$ V, $V_{TL}=-1$ V, $V_{TU}=+7$ V이고 입력이 삼각파 $v_i=5\\sin(\\omega t)$ V이면 $+5$ V 봉우리가 $+7$ V에 닿지 못해 출력은 계속 $+6$ V입니다. 출력을 뒤집으려면 진폭이 $7$ V를 넘거나 $V_{REF}$를 낮춰야 합니다. 진폭이 부족한 신호에는 전혀 반응하지 않을 수 있다는 점이 히스테리시스 비교기의 특징입니다. 같은 원리로 $\\Delta V_T$보다 작은 잡음은 유효 임계값을 다시 넘지 못하므로 출력이 덜컹거리지 않습니다.',
      },
    },
    {
      title: {
        zh: '④ 专用集成比较器与 LM393 的集电极开路输出',
        en: '④ Dedicated comparator ICs and the LM393 open-collector output',
        ja: '④ 専用コンパレータ IC と LM393 のオープンコレクタ出力',
        ko: '④ 전용 비교기 IC와 LM393 오픈 컬렉터 출력',
      },
      text: {
        zh: '专用集成比较器（如 LM393 双路、LM339 四路）与运放相比：为速度而省略了频率补偿电容，翻转时间可短至纳秒至微秒级（LM393 在 5 mV 过驱动、5.1 kΩ 上拉到 5 V 时典型响应时间约 1.3 µs，大信号阶跃约 0.3 µs），代价是开环增益、失调和共模指标一般不如精密运放；而且它本来就是为“只输出两态”设计的，不会像运放那样因深度饱和后恢复缓慢而拖泥带水。LM393 采用 NPN 集电极开路输出：输出低电平时内部三极管导通灌电流，$V_{OL}$ 约 0.13–0.15 V（灌 4 mA 时，最大 0.4 V）；输出高电平时三极管截止、输出呈高阻，必须外接上拉电阻 $R_P$ 到某个电源 $V_{PU}$ 才能得到高电平，此时 $V_{OH}\\approx V_{PU}$（仅有极小漏电流，5 V 时约 0.1 nA）。这种结构有三个好处：① 输出高电平由 $V_{PU}$ 决定，可把 12 V 供电的比较器直接接到 3.3 V 或 5 V 微控制器，实现电平转换；② 多个开集输出可以并接在同一只上拉电阻上构成“线与”：任一输出拉低，公共节点即为低，只有全部截止时才为高，适合中断线和窗口比较器；③ 输出可灌电流驱动 LED 或光耦。上拉电阻要兼顾速度与功耗：低电平时灌电流 $I_{OL}=\\frac{V_{PU}-V_{OL}}{R_P}$ 不得超过器件允许值（LM393 最小保证 6 mA，典型 16 mA，绝对最大 20 mA，TI 建议小于 5 mA），所以 $R_P$ 不能太小；而 $R_P$ 太大时上升沿变慢，$t_r\\approx2.2R_PC_L$。例：LM393 用 12 V 供电，输出经 $R_P=4.7$ kΩ 上拉到 5 V 逻辑电源，低电平时灌电流 $(5-0.15)/4.7\\text{ kΩ}\\approx1.03$ mA，远低于限值；若负载电容 $C_L=50$ pF，则 $t_r\\approx2.2×4.7\\text{ kΩ}×50\\text{ pF}\\approx0.52\\ \\mu$s，满足一般逻辑接口要求。',
        en: 'Dedicated comparator ICs (LM393 dual, LM339 quad) differ from op-amps: they omit the compensation capacitor for speed, switching in microseconds or nanoseconds (the LM393 typically responds in about 1.3 µs with 5 mV overdrive and a 5.1 kΩ pull-up to 5 V, and in about 0.3 µs for a large step), at the cost of lower gain, larger offset, and looser common-mode specs than precision op-amps; they are built for two-state output and do not suffer an op-amp’s slow recovery from deep saturation. The LM393 has an NPN open-collector output: in the low state the internal transistor conducts and sinks current, with $V_{OL}$ around 0.13–0.15 V at 4 mA (0.4 V max); in the high state the transistor is off and the pin is high-impedance, so an external pull-up resistor $R_P$ to some rail $V_{PU}$ is mandatory, giving $V_{OH}\\approx V_{PU}$ (only tiny leakage, about 0.1 nA at 5 V). This brings three benefits: (1) the high level is set by $V_{PU}$, so a comparator running on 12 V can talk directly to a 3.3 V or 5 V microcontroller — built-in level shifting; (2) several open-collector outputs may share one pull-up as a wired-AND: any low output pulls the shared node low and it goes high only when all are off, ideal for interrupt lines and window comparators; and (3) the output can sink current to drive an LED or optocoupler. Sizing the pull-up trades speed against power: in the low state $I_{OL}=\\frac{V_{PU}-V_{OL}}{R_P}$ must stay within the device limit (LM393 guarantees at least 6 mA sink, 16 mA typical, 20 mA absolute maximum, and TI recommends staying below 5 mA), so $R_P$ cannot be too small; if $R_P$ is too large the rising edge slows down, $t_r\\approx2.2R_PC_L$. Example: an LM393 on 12 V with $R_P=4.7$ kΩ pulled up to a 5 V logic rail sinks $(5-0.15)/4.7\\text{ kΩ}\\approx1.03$ mA in the low state, far below the limit, with $V_{OL}\\approx0.15$ V; with $C_L=50$ pF, $t_r\\approx2.2×4.7\\text{ kΩ}×50\\text{ pF}\\approx0.52\\ \\mu$s, fine for ordinary logic interfacing.',
        ja: '専用コンパレータ IC（LM393 は 2 回路、LM339 は 4 回路）はオペアンプと次の点が異なります。速度を優先して周波数補償コンデンサを省いており、切り替え時間はマイクロ秒〜ナノ秒級です（LM393 は 5 mV のオーバードライブ、5.1 kΩ で 5 V へプルアップの条件で典型約 1.3 µs、大きなステップでは約 0.3 µs）。その代わり利得・オフセット・同相入力範囲の性能は精密オペアンプに劣ります。また初めから 2 状態出力専用であり、オペアンプのように深い飽和から復帰する遅れに悩まされることはありません。LM393 の出力は NPN オープンコレクタです。Low では内部トランジスタが導通して電流を吸い込み、4 mA で $V_{OL}$ は約 0.13〜0.15 V（最大 0.4 V）です。High ではトランジスタがオフして出力はハイインピーダンスになるため、外付けのプルアップ抵抗 $R_P$ を電源 $V_{PU}$ へ接続しないと High になりません。そのとき $V_{OH}\\approx V_{PU}$ です（漏れ電流はごく小さく、5 V で約 0.1 nA）。利点は 3 つあります。(1) High レベルが $V_{PU}$ で決まるので、12 V で動く比較器を 3.3 V や 5 V のマイコンへ直結でき、レベル変換になります。(2) 複数のオープンコレクタ出力を 1 つのプルアップ抵抗にまとめて「ワイヤード AND」を作れます。どれか 1 つでも Low なら共通ノードは Low、すべてオフのときだけ High になり、割り込み線やウィンドウコンパレータに好適です。(3) 出力で電流を吸い込んで LED やフォトカプラを駆動できます。プルアップ抵抗は速度と消費電力のトレードオフで決めます。Low 時の吸い込み電流 $I_{OL}=\\frac{V_{PU}-V_{OL}}{R_P}$ は許容値を超えてはならず（LM393 は最小保証 6 mA、典型 16 mA、絶対最大 20 mA、TI は 5 mA 未満を推奨）、$R_P$ を小さくしすぎられません。逆に $R_P$ が大きすぎると立ち上がりが遅くなり、$t_r\\approx2.2R_PC_L$ です。例：LM393 を 12 V で動かし、$R_P=4.7$ kΩ で 5 V 論理電源へプルアップすると、Low 時の電流は $(5-0.15)/4.7\\text{ kΩ}\\approx1.03$ mA で余裕があり、$V_{OL}\\approx0.15$ V です。負荷容量 $C_L=50$ pF なら $t_r\\approx2.2×4.7\\text{ kΩ}×50\\text{ pF}\\approx0.52\\ \\mu$s で、通常の論理インターフェースには十分です。',
        ko: '전용 비교기 IC(LM393 듀얼, LM339 쿼드)는 연산증폭기와 다릅니다. 속도를 위해 주파수 보상 커패시터를 생략해 전환 시간이 마이크로초~나노초 수준입니다(LM393은 5 mV 과구동, 5.1 kΩ으로 5 V 풀업 시 보통 약 1.3 µs, 큰 스텝에서는 약 0.3 µs). 대신 이득·오프셋·동상 입력 범위 성능은 정밀 연산증폭기보다 떨어집니다. 또한 처음부터 두 상태 출력 전용이라 연산증폭기처럼 깊은 포화에서 회복하는 지연에 시달리지 않습니다. LM393의 출력은 NPN 오픈 컬렉터입니다. 로우 상태에서는 내부 트랜지스터가 켜져 전류를 흘려 넣고, 4 mA에서 $V_{OL}$은 약 0.13~0.15 V(최대 0.4 V)입니다. 하이 상태에서는 트랜지스터가 꺼져 출력이 하이 임피던스가 되므로 외부 풀업 저항 $R_P$를 전원 $V_{PU}$에 연결해야 하이 레벨을 얻습니다. 이때 $V_{OH}\\approx V_{PU}$입니다(누설 전류는 5 V에서 약 0.1 nA로 매우 작음). 장점은 세 가지입니다. (1) 하이 레벨이 $V_{PU}$로 정해져 12 V로 동작하는 비교기를 3.3 V나 5 V 마이크로컨트롤러에 바로 연결하는 레벨 변환이 됩니다. (2) 여러 오픈 컬렉터 출력을 하나의 풀업 저항에 묶어 ‘와이어드 AND’를 만들 수 있습니다. 어느 하나라도 로우면 공통 노드가 로우이고 모두 꺼졌을 때만 하이가 되어 인터럽트 라인과 윈도 비교기에 알맞습니다. (3) 출력이 전류를 흘려 넣어 LED나 포토커플러를 구동할 수 있습니다. 풀업 저항은 속도와 전력의 절충으로 정합니다. 로우일 때 흘려 넣는 전류 $I_{OL}=\\frac{V_{PU}-V_{OL}}{R_P}$는 허용값을 넘으면 안 되므로(LM393은 최소 보장 6 mA, 보통 16 mA, 절대 최대 20 mA, TI는 5 mA 미만 권장) $R_P$를 너무 작게 할 수 없습니다. 반대로 $R_P$가 너무 크면 상승 에지가 느려지며 $t_r\\approx2.2R_PC_L$입니다. 예: LM393을 12 V로 동작시키고 $R_P=4.7$ kΩ으로 5 V 논리 전원에 풀업하면 로우일 때 전류는 $(5-0.15)/4.7\\text{ kΩ}\\approx1.03$ mA로 여유가 있고 $V_{OL}\\approx0.15$ V입니다. 부하 커패시턴스 $C_L=50$ pF이면 $t_r\\approx2.2×4.7\\text{ kΩ}×50\\text{ pF}\\approx0.52\\ \\mu$s로 일반 논리 인터페이스에 충분합니다.',
      },
    },
    {
      title: {
        zh: '⑤ 典型应用与设计检查：从过零检测到 PWM 与 ADC',
        en: '⑤ Typical uses and design checks: from zero-crossing to PWM and ADCs',
        ja: '⑤ 代表的な用途と設計チェック：ゼロクロス検出から PWM・ADC まで',
        ko: '⑤ 대표 응용과 설계 점검: 영점 검출부터 PWM, ADC까지',
      },
      text: {
        zh: '① 过零检测与波形整形：正弦波或三角波送入反相过零比较器得到同频方波，用于频率计、相位差测量、交流调功的过零触发和转速传感；输入缓慢或带噪声时改用滞回比较器（施密特触发器）得到干净边沿。② 电平检测与脉宽调制：把控制电压与三角/锯齿波分别接到比较器两输入，输出就是占空比随控制电压变化的 PWM 波，这是开关电源和电机驱动的常用手法；单门限比较也可做阈值与占空比变换：反相过零比较器输入 $2\\sin(2\\pi\\cdot1000t)$ V、$V_{REF}=0.5$ V 时，$v_i>0.5$ V 对应相位 $\\theta\\in(14.5^\\circ,165.5^\\circ)$，输出低电平占 $151^\\circ/360^\\circ\\approx42\\%$、高电平约 $58\\%$，而 $V_{REF}=0$ 时正好 50%——参考电压的微小偏移会显著改变占空比。③ 窗口比较器：用两个比较器分别检测 $v_i>V_H$ 与 $v_i<V_L$，把开集输出并接成线与，则 $V_L<v_i<V_H$ 时公共输出为高、越界时为低，常用于电源过压/欠压监测与产品合格判定。④ 模数接口：比较器是 1 位量化器，$2^n-1$ 个比较器可组成 $n$ 位并行（Flash）ADC，$\\Delta\\Sigma$ 调制器也用比较器做 1 位量化；555 定时器内部的两个比较器正是阈值 $2V_{CC}/3$ 与 $V_{CC}/3$ 的同类电路。设计检查清单：输入共模范围（LM393 为 0 至 $V_{CC}-1.5$ V）、输入失调（典型 2 mV，会直接变成门限误差）、输入过驱幅度与响应时间（过驱越大越快，过驱 5 mV 时约 1.3 µs）、输出上拉与灌电流，以及噪声环境下是否要加 $\\Delta V_T$ 足够的滞回。不要用运放“虚短”去分析比较器：它通常开环或正反馈，翻转瞬间才满足 $v_P=v_N$，平时输出固定在高或低电平。',
        en: '(1) Zero-crossing detection and waveform shaping: feeding a sine or triangle wave into an inverting zero-crossing comparator produces a same-frequency square wave, used in frequency counters, phase-difference measurement, zero-cross triggering for AC power control, and tachometers; when the input is slow or noisy, add hysteresis (a Schmitt trigger) for clean edges. (2) Level detection and pulse-width modulation: apply a control voltage and a triangle/sawtooth ramp to the two comparator inputs and the output becomes a PWM wave whose duty cycle follows the control voltage — the standard method in switch-mode supplies and motor drives; a single threshold also converts level into duty cycle. For an inverting zero-cross comparator with $2\\sin(2\\pi\\cdot1000t)$ V input and $V_{REF}=0.5$ V, $v_i>0.5$ V occupies phases $\\theta\\in(14.5^\\circ,165.5^\\circ)$, so the output is low for $151^\\circ/360^\\circ\\approx42\\%$ and high for about $58\\%$ of the period, whereas $V_{REF}=0$ gives exactly 50%: a small reference shift strongly changes the duty cycle. (3) Window comparator: two comparators test $v_i>V_H$ and $v_i<V_L$; tying their open-collector outputs together as a wired-AND makes the shared output high only while $V_L<v_i<V_H$, a classic over/under-voltage monitor or go/no-go tester. (4) Analog-to-digital interfacing: a comparator is a 1-bit quantizer; $2^n-1$ comparators form an $n$-bit flash ADC, delta-sigma modulators use a comparator as their 1-bit quantizer, and the two comparators inside a 555 timer are the same idea with thresholds $2V_{CC}/3$ and $V_{CC}/3$. Design checklist: input common-mode range (0 to $V_{CC}-1.5$ V for the LM393), input offset (2 mV typical, which directly becomes threshold error), overdrive versus response time (more overdrive switches faster; about 1.3 µs at 5 mV overdrive), pull-up and sink current, and whether noise calls for hysteresis with an adequate $\\Delta V_T$. Never analyze a comparator with the op-amp virtual short: it is usually open-loop or using positive feedback, equals $v_P=v_N$ only at the switching instant, and otherwise parks at the high or low level.',
        ja: '(1) ゼロクロス検出と波形整形：正弦波や三角波を反相ゼロクロスコンパレータへ入れると同じ周波数の方形波が得られ、周波数計、位相差測定、交流電力制御のゼロクロス点弧、回転数センサなどに使います。入力がゆっくりしていたり雑音があったりする場合は、ヒステリシス（シュミットトリガ）を付けてエッジをきれいにします。(2) レベル検出とパルス幅変調：制御電圧と三角波・のこぎり波を比較器の 2 入力に与えると、出力は制御電圧に応じてデューティ比が変わる PWM 波になります。スイッチング電源やモータ駆動の定番手法です。単一しきい値でもレベルをデューティ比に変えられます。反相ゼロクロスコンパレータに $2\\sin(2\\pi\\cdot1000t)$ V、$V_{REF}=0.5$ V を入れると、$v_i>0.5$ V の区間は位相 $\\theta\\in(14.5^\\circ,165.5^\\circ)$ なので、Low が $151^\\circ/360^\\circ\\approx42\\%$、High が約 $58\\%$ になります。$V_{REF}=0$ ならちょうど 50% ですから、基準電圧のわずかなずれがデューティ比を大きく変えます。(3) ウィンドウコンパレータ：2 つの比較器で $v_i>V_H$ と $v_i<V_L$ を判定し、オープンコレクタ出力をワイヤード AND にまとめると、$V_L<v_i<V_H$ の間だけ共通出力が High になり、過電圧・低電圧監視や合否判定に使えます。(4) アナログ・ディジタルインターフェース：比較器は 1 ビット量子化器で、$2^n-1$ 個の比較器で $n$ ビットの並列（フラッシュ）ADC を構成できます。デルタシグマ変調器も比較器を 1 ビット量子化器に使い、555 タイマ内部の 2 つの比較器は $2V_{CC}/3$ と $V_{CC}/3$ をしきい値とする同じ考え方の回路です。設計チェック：同相入力範囲（LM393 は 0 から $V_{CC}-1.5$ V）、入力オフセット（典型 2 mV がそのまましきい値誤差になる）、オーバードライブと応答時間（過駆動が大きいほど速く、5 mV で約 1.3 µs）、プルアップと吸い込み電流、そして雑音環境で十分な $\\Delta V_T$ のヒステリシスが必要かどうかです。コンパレータをオペアンプの「仮想短絡」で解析してはいけません。通常は開ループか正帰還で、$v_P=v_N$ になるのは切り替わる瞬間だけで、普段は High か Low に張り付いています。',
        ko: '(1) 영점 검출과 파형 정형: 사인파나 삼각파를 반전 영점 비교기에 넣으면 같은 주파수의 구형파가 나와 주파수계, 위상차 측정, 교류 전력 제어의 영점 트리거, 회전수 센서 등에 쓰입니다. 입력이 느리거나 잡음이 끼면 히스테리시스(슈미트 트리거)를 더해 에지를 깔끔하게 만듭니다. (2) 레벨 검출과 펄스 폭 변조: 제어 전압과 삼각파·톱니파를 비교기의 두 입력에 걸면 출력은 제어 전압에 따라 듀티비가 변하는 PWM 파가 됩니다. 스위치 모드 전원과 모터 구동의 표준 기법입니다. 단일 임계값으로도 레벨을 듀티비로 바꿀 수 있습니다. 반전 영점 비교기에 $2\\sin(2\\pi\\cdot1000t)$ V와 $V_{REF}=0.5$ V를 넣으면 $v_i>0.5$ V인 구간은 위상 $\\theta\\in(14.5^\\circ,165.5^\\circ)$이므로 로우가 $151^\\circ/360^\\circ\\approx42\\%$, 하이가 약 $58\\%$입니다. $V_{REF}=0$이면 정확히 50%이므로 기준 전압의 작은 이동이 듀티비를 크게 바꿉니다. (3) 윈도 비교기: 비교기 두 개로 $v_i>V_H$와 $v_i<V_L$을 판정하고 오픈 컬렉터 출력을 와이어드 AND로 묶으면 $V_L<v_i<V_H$일 때만 공통 출력이 하이가 되어 과전압·저전압 감시와 합격 판정에 쓰입니다. (4) 아날로그-디지털 인터페이스: 비교기는 1비트 양자화기이며 $2^n-1$개의 비교기로 $n$비트 병렬(플래시) ADC를 만들 수 있습니다. 델타-시그마 변조기도 비교기를 1비트 양자화기로 쓰고, 555 타이머 내부의 비교기 두 개는 $2V_{CC}/3$와 $V_{CC}/3$을 임계값으로 하는 같은 회로입니다. 설계 점검 목록: 입력 동상 범위(LM393은 0~$V_{CC}-1.5$ V), 입력 오프셋(보통 2 mV가 그대로 임계값 오차가 됨), 과구동과 응답 시간(과구동이 클수록 빠르고 5 mV에서 약 1.3 µs), 풀업과 흘려 넣는 전류, 그리고 잡음 환경에서 충분한 $\\Delta V_T$의 히스테리시스가 필요한지입니다. 비교기를 연산증폭기의 ‘가상 단락’으로 해석하면 안 됩니다. 보통 개루프이거나 정귀환이며 $v_P=v_N$은 전환 순간에만 성립하고 평소에는 하이 또는 로우에 머뭅니다.',
      },
    },
  ],
  pins: [
    {
      name: '1',
      role: {
        zh: 'OUT1：通道 1 集电极开路输出。低电平时内部 NPN 导通灌电流；高电平时截止呈高阻，须外接上拉电阻 $R_P$ 到逻辑电源（可独立于 $V_{CC}$）。',
        en: 'OUT1: channel 1 open-collector output. Low state: internal NPN conducts and sinks current. High state: transistor off, pin high-impedance — an external pull-up $R_P$ to a logic rail (independent of $V_{CC}$) is required.',
        ja: 'OUT1：チャネル 1 のオープンコレクタ出力。Low では内部 NPN が導通して電流を吸い込み、High ではオフしてハイインピーダンスになるため、論理電源（$V_{CC}$ とは別でも可）への外付けプルアップ抵抗 $R_P$ が必要です。',
        ko: 'OUT1: 채널 1 오픈 컬렉터 출력. 로우일 때 내부 NPN이 켜져 전류를 흘려 넣고, 하이일 때는 꺼져 하이 임피던스가 되므로 논리 전원($V_{CC}$와 별개여도 됨)으로 향하는 외부 풀업 저항 $R_P$가 필요합니다.',
      },
    },
    {
      name: '2',
      role: {
        zh: 'IN1−：通道 1 反相输入（−）。反相比较器把输入信号接这里、参考接 IN1+；滞回电路中常在这里接输入，而 IN1+ 接正反馈分压。',
        en: 'IN1−: channel 1 inverting input (−). An inverting comparator applies the signal here and $V_{REF}$ to IN1+; in the hysteresis circuit the input usually goes here while IN1+ takes the positive-feedback divider.',
        ja: 'IN1−：チャネル 1 の反転入力（−）。反相コンパレータでは信号をここへ、基準を IN1+ へ入れます。ヒステリシス回路でも入力は通常ここで、IN1+ に正帰還の分圧が入ります。',
        ko: 'IN1−: 채널 1 반전 입력(−). 반전 비교기에서는 신호를 여기에, 기준을 IN1+에 넣습니다. 히스테리시스 회로에서도 입력은 보통 여기로 들어가고 IN1+에는 정귀환 분압이 걸립니다.',
      },
    },
    {
      name: '3',
      role: {
        zh: 'IN1+：通道 1 同相输入（+）。单门限比较时接参考电压 $V_{REF}$；滞回比较时经 $R_2$ 接 $V_{REF}$、经 $R_1$ 接输出。共模范围 0 至 $V_{CC}-1.5$ V。',
        en: 'IN1+: channel 1 non-inverting input (+). Tie to $V_{REF}$ for a single-threshold comparator, or to the $R_2$–$V_{REF}$ and $R_1$–output divider for hysteresis. Common-mode range is 0 to $V_{CC}-1.5$ V.',
        ja: 'IN1+：チャネル 1 の非反転入力（+）。単一しきい値比較では基準電圧 $V_{REF}$ へ、ヒステリシス比較では $R_2$ 経由で $V_{REF}$、$R_1$ 経由で出力へ接続します。同相入力範囲は 0 から $V_{CC}-1.5$ V です。',
        ko: 'IN1+: 채널 1 비반전 입력(+). 단일 임계값 비교에서는 기준 전압 $V_{REF}$에, 히스테리시스 비교에서는 $R_2$를 통해 $V_{REF}$에, $R_1$을 통해 출력에 연결합니다. 동상 입력 범위는 0~$V_{CC}-1.5$ V입니다.',
      },
    },
    {
      name: '4',
      role: {
        zh: 'GND / V−：地或负电源。单电源时接 0 V；双电源（如 ±15 V）时接负电源。',
        en: 'GND / V−: ground or negative supply. Tie to 0 V for single-supply use, or to the negative rail for split supplies (for example ±15 V).',
        ja: 'GND / V−：グランドまたは負電源。単電源では 0 V、2 電源（例：±15 V）では負側レールへ接続します。',
        ko: 'GND / V−: 접지 또는 음의 전원. 단일 전원에서는 0 V, 이중 전원(예: ±15 V)에서는 음의 레일로 연결합니다.',
      },
    },
    {
      name: '5',
      role: {
        zh: 'IN2+：通道 2 同相输入（+），与通道 1 独立，可用来做窗口比较器的第二路或另一个阈值检测通道。',
        en: 'IN2+: channel 2 non-inverting input (+), independent of channel 1; useful as the second arm of a window comparator or a separate threshold channel.',
        ja: 'IN2+：チャネル 2 の非反転入力（+）。チャネル 1 とは独立で、ウィンドウコンパレータのもう一方や別のしきい値検出に使えます。',
        ko: 'IN2+: 채널 2 비반전 입력(+). 채널 1과 독립이며 윈도 비교기의 다른 한쪽이나 별도의 임계값 검출 채널로 쓸 수 있습니다.',
      },
    },
    {
      name: '6',
      role: {
        zh: 'IN2−：通道 2 反相输入（−）；与 IN2+ 一起设定第二路比较的参考或输入。',
        en: 'IN2−: channel 2 inverting input (−); together with IN2+ it sets the second comparator channel’s input or reference.',
        ja: 'IN2−：チャネル 2 の反転入力（−）。IN2+ と組み合わせて 2 つ目の比較チャネルの入力または基準を決めます。',
        ko: 'IN2−: 채널 2 반전 입력(−). IN2+와 함께 두 번째 비교 채널의 입력 또는 기준을 정합니다.',
      },
    },
    {
      name: '7',
      role: {
        zh: 'OUT2：通道 2 集电极开路输出，同样需要外接上拉电阻；可与 OUT1 并接实现线与（窗口比较器、共享中断）。',
        en: 'OUT2: channel 2 open-collector output, also needing a pull-up; tie it with OUT1 to form a wired-AND (window comparator, shared interrupt).',
        ja: 'OUT2：チャネル 2 のオープンコレクタ出力で、こちらもプルアップ抵抗が必要です。OUT1 と並列に結んでワイヤード AND（ウィンドウコンパレータや共有割り込み）を作れます。',
        ko: 'OUT2: 채널 2 오픈 컬렉터 출력으로 여기에도 풀업 저항이 필요합니다. OUT1과 묶어 와이어드 AND(윈도 비교기, 공유 인터럽트)를 만들 수 있습니다.',
      },
    },
    {
      name: '8',
      role: {
        zh: 'VCC / V+：正电源。LM393 单电源 2–30 V（绝对最大 36 V，B 版可达 36 V），也可用 ±1–±15 V 双电源；需就近接 0.1 µF 退耦电容到地。',
        en: 'VCC / V+: positive supply. LM393 runs 2–30 V single-supply (36 V absolute max; the B version reaches 36 V) or ±1 to ±15 V split; decouple with 0.1 µF close to the pin.',
        ja: 'VCC / V+：正電源。LM393 は単電源 2〜30 V（絶対最大 36 V、B 版は 36 V まで）または ±1〜±15 V の 2 電源で動きます。ピンの近くで 0.1 µF のコンデンサによりグランドへデカップリングします。',
        ko: 'VCC / V+: 양의 전원. LM393은 단일 전원 2~30 V(절대 최대 36 V, B 버전은 36 V까지) 또는 ±1~±15 V 이중 전원으로 동작합니다. 핀 가까이에 0.1 µF 디커플링 커패시터를 접지로 연결하세요.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '电源电压范围（LM393）', en: 'Supply range (LM393)', ja: '電源電圧範囲（LM393）', ko: '전원 전압 범위(LM393)' },
      value: {
        zh: '单电源 2–30 V（绝对最大 36 V；LM393B 可达 36 V）；双电源 ±1–±15 V',
        en: 'Single supply 2–30 V (36 V absolute max; LM393B reaches 36 V); split supply ±1 to ±15 V',
        ja: '単電源 2〜30 V（絶対最大 36 V、LM393B は 36 V まで）、2 電源 ±1〜±15 V',
        ko: '단일 전원 2~30 V(절대 최대 36 V; LM393B는 36 V까지); 이중 전원 ±1~±15 V',
      },
    },
    {
      label: { zh: '输入失调电压 $V_{IO}$', en: 'Input offset voltage $V_{IO}$', ja: '入力オフセット電圧 $V_{IO}$', ko: '입력 오프셋 전압 $V_{IO}$' },
      value: {
        zh: '典型 2 mV，最大 5 mV（25 °C）；全温范围最大约 9 mV，直接叠加到门限上',
        en: '2 mV typical, 5 mV max at 25 °C; about 9 mV max over temperature, adding directly to the threshold',
        ja: '典型 2 mV、最大 5 mV（25 °C）。全温度範囲では最大約 9 mV で、しきい値にそのまま加算されます',
        ko: '보통 2 mV, 최대 5 mV(25 °C); 전 온도 범위 최대 약 9 mV로 임계값에 그대로 더해집니다',
      },
    },
    {
      label: { zh: '输入偏置电流与共模范围', en: 'Input bias current and common-mode range', ja: '入力バイアス電流と同相入力範囲', ko: '입력 바이어스 전류와 동상 입력 범위' },
      value: {
        zh: '$I_B$ 典型 25 nA（从 PNP 输入端流出）、最大 250 nA；共模范围 0 至 $V_{CC}-1.5$ V（含地）',
        en: '$I_B$ 25 nA typical (flowing out of the PNP inputs), 250 nA max; common-mode range 0 to $V_{CC}-1.5$ V (includes ground)',
        ja: '$I_B$ は典型 25 nA（PNP 入力から外へ流れる）、最大 250 nA。同相入力範囲は 0 から $V_{CC}-1.5$ V（グランドを含む）',
        ko: '$I_B$ 보통 25 nA(PNP 입력에서 밖으로 흐름), 최대 250 nA; 동상 범위 0~$V_{CC}-1.5$ V(접지 포함)',
      },
    },
    {
      label: { zh: '响应时间 $t_{pd}$', en: 'Response time $t_{pd}$', ja: '応答時間 $t_{pd}$', ko: '응답 시간 $t_{pd}$' },
      value: {
        zh: '典型 1.3 µs（5 mV 过驱动，5.1 kΩ 上拉到 5 V，$C_L=15$ pF）；大信号阶跃约 0.3 µs',
        en: '1.3 µs typical (5 mV overdrive, 5.1 kΩ pull-up to 5 V, $C_L=15$ pF); about 0.3 µs for a large step',
        ja: '典型 1.3 µs（5 mV オーバードライブ、5.1 kΩ で 5 V へプルアップ、$C_L=15$ pF）。大きなステップでは約 0.3 µs',
        ko: '보통 1.3 µs(5 mV 과구동, 5.1 kΩ으로 5 V 풀업, $C_L=15$ pF); 큰 스텝에서는 약 0.3 µs',
      },
    },
    {
      label: { zh: '输出灌电流与低电平', en: 'Output sink current and low level', ja: '出力吸い込み電流と Low レベル', ko: '출력 흘려 넣는 전류와 로우 레벨' },
      value: {
        zh: '$I_{OL}$ 最小 6 mA、典型 16 mA（绝对最大 20 mA）；$V_{OL}$ 典型 0.13–0.15 V、最大 0.4 V（4 mA，25 °C）',
        en: '$I_{OL}$ 6 mA min, 16 mA typical (20 mA absolute max); $V_{OL}$ 0.13–0.15 V typical, 0.4 V max at 4 mA, 25 °C',
        ja: '$I_{OL}$ 最小 6 mA、典型 16 mA（絶対最大 20 mA）。$V_{OL}$ は典型 0.13〜0.15 V、最大 0.4 V（4 mA、25 °C）',
        ko: '$I_{OL}$ 최소 6 mA, 보통 16 mA(절대 최대 20 mA); $V_{OL}$ 보통 0.13~0.15 V, 최대 0.4 V(4 mA, 25 °C)',
      },
    },
    {
      label: { zh: '输出结构', en: 'Output type', ja: '出力形式', ko: '출력 형식' },
      value: {
        zh: 'NPN 集电极开路，输出耐压 36 V；高电平漏电流约 0.1 nA（5 V），必须外接上拉电阻 $R_P$',
        en: 'NPN open collector, output rating 36 V; high-state leakage about 0.1 nA at 5 V; external pull-up $R_P$ required',
        ja: 'NPN オープンコレクタ、出力耐圧 36 V。High 時の漏れ電流は 5 V で約 0.1 nA。外付けプルアップ抵抗 $R_P$ が必須',
        ko: 'NPN 오픈 컬렉터, 출력 내압 36 V; 하이일 때 누설 전류 5 V에서 약 0.1 nA; 외부 풀업 저항 $R_P$ 필수',
      },
    },
  ],
  formulas: [
    {
      title: { zh: '开环比较关系与两态输出', en: 'Open-loop comparison and two-state output', ja: '開ループ比較と 2 状態出力', ko: '개루프 비교와 두 상태 출력' },
      tex: String.raw`v_P>v_N\Rightarrow v_O=V_{OH},\qquad v_P<v_N\Rightarrow v_O=V_{OL}`,
      note: {
        zh: '线性放大区只在 $|v_P-v_N|\\lesssim V_{OM}/A_{od}$ 内（约 0.1 mV 量级），平时不能用虚短；$V_{OH}$、$V_{OL}$ 由电源轨（运放作比较器时约 $\\pm V_{OM}$）或外接上拉（开集输出时 $V_{OH}\\approx V_{PU}$）决定。',
        en: 'The linear region spans only $|v_P-v_N|\\lesssim V_{OM}/A_{od}$ (fractions of a millivolt), so the virtual short does not apply during normal operation; $V_{OH}$ and $V_{OL}$ are set by the rails (about $\\pm V_{OM}$ for an op-amp comparator) or by the pull-up (for open-collector outputs $V_{OH}\\approx V_{PU}$).',
        ja: '線形増幅領域は $|v_P-v_N|\\lesssim V_{OM}/A_{od}$（0.1 mV 程度）しかなく、通常は仮想短絡を使えません。$V_{OH}$ と $V_{OL}$ は電源レール（オペアンプをコンパレータに使う場合は約 $\\pm V_{OM}$）か、プルアップ（オープンコレクタでは $V_{OH}\\approx V_{PU}$）で決まります。',
        ko: '선형 증폭 영역은 $|v_P-v_N|\\lesssim V_{OM}/A_{od}$(약 0.1 mV 수준)뿐이라 평소에는 가상 단락을 쓸 수 없습니다. $V_{OH}$와 $V_{OL}$은 전원 레일(연산증폭기를 비교기로 쓸 때 약 $\\pm V_{OM}$) 또는 풀업(오픈 컬렉터에서는 $V_{OH}\\approx V_{PU}$)으로 정해집니다.',
      },
    },
    {
      title: { zh: '单门限与过零比较', en: 'Single-threshold and zero-crossing comparison', ja: '単一しきい値とゼロクロス比較', ko: '단일 임계값과 영점 비교' },
      tex: String.raw`\text{Inverting: }v_i>V_{REF}\Rightarrow V_{OL},\quad v_i<V_{REF}\Rightarrow V_{OH};\qquad \text{Non-inverting: }v_i>V_{REF}\Rightarrow V_{OH}`,
      note: {
        zh: '输入接反相端为反相型，输出与输入反相；输入接同相端为同相型。$V_{REF}=0$ 即过零比较器，正弦输入得到同频方波。',
        en: 'Signal at the inverting pin gives the inverting type (output opposite to input); signal at the non-inverting pin gives the non-inverting type. $V_{REF}=0$ is the zero-crossing comparator, turning a sine wave into a same-frequency square wave.',
        ja: '信号を反転入力へ入れれば反相形（出力は入力と逆相）、非反転入力へ入れれば同相形です。$V_{REF}=0$ がゼロクロスコンパレータで、正弦波を同じ周波数の方形波に変えます。',
        ko: '신호를 반전 핀에 넣으면 반전형(출력이 입력과 역상), 비반전 핀에 넣으면 비반전형입니다. $V_{REF}=0$이 영점 비교기이며 정현파를 같은 주파수의 구형파로 바꿉니다.',
      },
    },
    {
      title: { zh: '反相滞回比较器的门限', en: 'Thresholds of the inverting hysteresis comparator', ja: '反相ヒステリシスコンパレータのしきい値', ko: '반전 히스테리시스 비교기의 임계값' },
      tex: String.raw`v_+=\frac{R_2V_{REF}+R_1v_O}{R_1+R_2},\qquad V_{TU}=\frac{R_2V_{REF}+R_1V_{OH}}{R_1+R_2},\qquad V_{TL}=\frac{R_2V_{REF}+R_1V_{OL}}{R_1+R_2}`,
      note: {
        zh: '电路：$v_i$ 直接接反相端；$R_2$ 接 $V_{REF}$ 到同相端，$R_1$ 接输出到同相端；由叠加定理与 $i_+\\approx0$ 得 $v_+$。若教材把 $R_1$、$R_2$ 定义对调，系数随之互换，务必按电路图节点列式；$V_{REF}=0$、$V_{OH}=-V_{OL}=V_{OM}$ 时门限为 $\\pm\\frac{R_1}{R_1+R_2}V_{OM}$。',
        en: 'Circuit: $v_i$ directly at the inverting pin; $R_2$ from $V_{REF}$ to the non-inverting pin and $R_1$ from the output to that pin; superposition with $i_+\\approx0$ gives $v_+$. If a textbook swaps the names $R_1$ and $R_2$, the coefficients swap too — always write the node equation from the actual schematic. With $V_{REF}=0$ and $V_{OH}=-V_{OL}=V_{OM}$, the thresholds are $\\pm\\frac{R_1}{R_1+R_2}V_{OM}$.',
        ja: '回路：$v_i$ を反転入力へ直結し、$R_2$ を $V_{REF}$ から非反転入力へ、$R_1$ を出力から非反転入力へ接続します。重ね合わせと $i_+\\approx0$ から $v_+$ を求めます。教科書で $R_1$ と $R_2$ の定義が逆なら係数も入れ替わるので、必ず回路図のノードで式を立ててください。$V_{REF}=0$、$V_{OH}=-V_{OL}=V_{OM}$ のときしきい値は $\\pm\\frac{R_1}{R_1+R_2}V_{OM}$ です。',
        ko: '회로: $v_i$를 반전 핀에 직결하고, $R_2$는 $V_{REF}$에서 비반전 핀으로, $R_1$은 출력에서 비반전 핀으로 연결합니다. 중첩과 $i_+\\approx0$으로 $v_+$를 구합니다. 교재에서 $R_1$, $R_2$ 정의가 바뀌면 계수도 바뀌므로 반드시 회로도 노드에서 식을 세우세요. $V_{REF}=0$, $V_{OH}=-V_{OL}=V_{OM}$이면 임계값은 $\\pm\\frac{R_1}{R_1+R_2}V_{OM}$입니다.',
      },
    },
    {
      title: { zh: '回差电压与翻转规则', en: 'Hysteresis width and switching rules', ja: 'ヒステリシス幅と反転規則', ko: '히스테리시스 폭과 전환 규칙' },
      tex: String.raw`\Delta V_T=V_{TU}-V_{TL}=\frac{R_1\,(V_{OH}-V_{OL})}{R_1+R_2},\qquad v_i>V_{TU}\Rightarrow V_{OL},\quad v_i<V_{TL}\Rightarrow V_{OH}`,
      note: {
        zh: '翻转规则针对反相输入型；$V_{TL}<v_i<V_{TU}$ 区间输出保持原态（记忆）。$\\Delta V_T$ 越大抗噪越强，但门限偏离中心越多、对缓慢变化信号的翻转延迟越大；同相输入型方向相反。',
        en: 'The switching rules are for the inverting-input version; for $V_{TL}<v_i<V_{TU}$ the output holds its state (memory). Larger $\\Delta V_T$ means better noise immunity but more threshold offset and more delay for slowly varying signals; the non-inverting version reverses the directions.',
        ja: '反転規則は反相入力形のものです。$V_{TL}<v_i<V_{TU}$ では出力が直前の状態を保ちます（記憶）。$\\Delta V_T$ が大きいほど耐雑音性は上がりますが、しきい値の中心からのずれと、ゆっくり変化する信号への反転遅れが増えます。同相入力形では向きが逆です。',
        ko: '전환 규칙은 반전 입력형에 대한 것입니다. $V_{TL}<v_i<V_{TU}$ 구간에서는 출력이 직전 상태를 유지합니다(기억). $\\Delta V_T$가 클수록 잡음 내성은 좋아지지만 임계값이 중심에서 벗어나고 느리게 변하는 신호의 전환 지연이 커집니다. 비반전형은 방향이 반대입니다.',
      },
    },
    {
      title: { zh: '开集输出上拉与上升时间', en: 'Open-collector pull-up and rise time', ja: 'オープンコレクタのプルアップと立ち上がり時間', ko: '오픈 컬렉터 풀업과 상승 시간' },
      tex: String.raw`V_{OH}\approx V_{PU},\qquad I_{OL}=\frac{V_{PU}-V_{OL}}{R_P}\le I_{OL(\max)},\qquad t_r\approx2.2\,R_PC_L`,
      note: {
        zh: 'LM393 开集输出高电平时三极管截止，$V_{OH}$ 由上拉电源 $V_{PU}$ 决定；$R_P$ 下限由灌电流上限（最小保证 6 mA，绝对最大 20 mA，建议 <5 mA）决定，上限由上升时间和漏电流决定。',
        en: 'When the LM393 open-collector output is high, its transistor is off and $V_{OH}$ is set by the pull-up rail $V_{PU}$. The minimum $R_P$ is limited by the sink-current rating (6 mA guaranteed, 20 mA absolute max, stay below 5 mA recommended), and the maximum by rise time and leakage.',
        ja: 'LM393 のオープンコレクタ出力が High のときトランジスタはオフで、$V_{OH}$ はプルアップ電源 $V_{PU}$ で決まります。$R_P$ の下限は吸い込み電流の定格（最小保証 6 mA、絶対最大 20 mA、5 mA 未満を推奨）で、上限は立ち上がり時間と漏れ電流で決まります。',
        ko: 'LM393 오픈 컬렉터 출력이 하이일 때 트랜지스터는 꺼져 있고 $V_{OH}$는 풀업 전원 $V_{PU}$로 정해집니다. $R_P$의 하한은 흘려 넣는 전류 정격(최소 보장 6 mA, 절대 최대 20 mA, 5 mA 미만 권장)이, 상한은 상승 시간과 누설 전류가 결정합니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '过零检测与波形整形', en: 'Zero-crossing detection and waveform shaping', ja: 'ゼロクロス検出と波形整形', ko: '영점 검출과 파형 정형' },
      text: {
        zh: '反相过零比较器把正弦波或三角波变成同频方波，用于频率计、相位差测量、交流调功的过零触发与转速传感；加上滞回（施密特触发）后，即使输入缓慢或叠加噪声，也能得到边沿干净、频率稳定的方波。',
        en: 'An inverting zero-crossing comparator turns a sine or triangle wave into a same-frequency square wave for frequency counters, phase measurement, AC power zero-cross triggering, and tachometers. Add hysteresis (Schmitt action) and even a slow or noisy input yields clean, stable edges.',
        ja: '反相ゼロクロスコンパレータは正弦波や三角波を同じ周波数の方形波に変え、周波数計、位相差測定、交流電力制御のゼロクロス点弧、回転数センサに使います。ヒステリシス（シュミット動作）を付ければ、ゆっくりした入力や雑音が重なった入力でもエッジがきれいで安定した方形波が得られます。',
        ko: '반전 영점 비교기는 사인파나 삼각파를 같은 주파수의 구형파로 바꿔 주파수계, 위상차 측정, 교류 전력 제어의 영점 트리거, 회전수 센서에 쓰입니다. 히스테리시스(슈미트 작용)를 더하면 느리거나 잡음이 낀 입력에서도 에지가 깔끔하고 주파수가 안정된 구형파를 얻습니다.',
      },
    },
    {
      title: { zh: '阈值报警、窗口比较与电源监测', en: 'Threshold alarms, window comparators, and supply monitoring', ja: 'しきい値警報・ウィンドウコンパレータ・電源監視', ko: '임계값 경보, 윈도 비교기, 전원 감시' },
      text: {
        zh: '热敏电阻分压与参考电压比较可实现过温报警；两路比较器加线与构成窗口比较器，可同时检测过压与欠压（或判断产品参数是否落在合格范围内），公共输出只在 $V_L<v_i<V_H$ 时为高。',
        en: 'Comparing a thermistor divider against a reference flags over-temperature. Two comparators with a wired-AND output form a window comparator that catches both over-voltage and under-voltage (or checks whether a product parameter sits inside its pass band), with the shared output high only for $V_L<v_i<V_H$.',
        ja: 'サーミスタの分圧を基準電圧と比べれば過温度警報になります。2 つの比較器とワイヤード AND でウィンドウコンパレータを作れば、過電圧と低電圧の両方を監視でき（製品パラメータが合格範囲に入っているかの判定にも使える）、共通出力は $V_L<v_i<V_H$ のときだけ High になります。',
        ko: '서미스터 분압을 기준 전압과 비교하면 과온 경보를 만들 수 있습니다. 비교기 두 개와 와이어드 AND로 윈도 비교기를 구성하면 과전압과 저전압을 모두 감시하거나 제품 파라미터가 합격 범위 안에 있는지 판정할 수 있으며, 공통 출력은 $V_L<v_i<V_H$일 때만 하이입니다.',
      },
    },
    {
      title: { zh: 'PWM 产生与电压-占空比转换', en: 'PWM generation and voltage-to-duty conversion', ja: 'PWM 生成と電圧―デューティ比変換', ko: 'PWM 생성과 전압-듀티비 변환' },
      text: {
        zh: '把控制电压与固定幅度的三角波/锯齿波送入比较器两输入，输出就是占空比随控制电压线性变化的 PWM 信号，广泛用于开关电源、DC-DC 变换器和电机调速；单个门限比较也能把缓慢变化的传感器电压变成频率或占空比变化的脉冲。',
        en: 'Feed a control voltage and a fixed-amplitude triangle or sawtooth ramp to the two comparator inputs and the output is a PWM signal whose duty cycle varies linearly with the control voltage — the basis of switch-mode supplies, DC-DC converters, and motor speed control. Even a single-threshold comparator converts a slowly varying sensor voltage into a pulse train of changing duty cycle.',
        ja: '制御電圧と振幅一定の三角波・のこぎり波を比較器の 2 入力に与えると、デューティ比が制御電圧に比例して変わる PWM 信号が得られます。スイッチング電源、DC-DC コンバータ、モータ速度制御の基礎です。単一しきい値の比較でも、ゆっくり変化するセンサ電圧をデューティ比が変わるパルス列に変換できます。',
        ko: '제어 전압과 진폭이 일정한 삼각파·톱니파를 비교기의 두 입력에 걸면 듀티비가 제어 전압에 비례해 변하는 PWM 신호가 나옵니다. 스위치 모드 전원, DC-DC 컨버터, 모터 속도 제어의 기초입니다. 단일 임계값 비교기만으로도 천천히 변하는 센서 전압을 듀티비가 변하는 펄스열로 바꿀 수 있습니다.',
      },
    },
    {
      title: { zh: '1 位量化、ADC 与逻辑接口', en: '1-bit quantization, ADCs, and logic interfacing', ja: '1 ビット量子化・ADC・論理インターフェース', ko: '1비트 양자화, ADC, 논리 인터페이스' },
      text: {
        zh: '比较器是模拟到数字的 1 位桥梁：$2^n-1$ 个比较器并行组成 Flash ADC，$\\Delta\\Sigma$ 调制器用比较器做 1 位量化，555 定时器内部也靠两个比较器监测 $2V_{CC}/3$ 与 $V_{CC}/3$；LM393 的开集输出上拉到 3.3 V/5 V 即可直接驱动微控制器 GPIO 或中断脚。',
        en: 'A comparator is the 1-bit bridge from analog to digital: $2^n-1$ comparators in parallel make a flash ADC, delta-sigma modulators use one as a 1-bit quantizer, and a 555 timer relies on two comparators watching $2V_{CC}/3$ and $V_{CC}/3$. Pulling an LM393 open-collector output up to 3.3 V or 5 V lets it drive a microcontroller GPIO or interrupt pin directly.',
        ja: 'コンパレータはアナログからディジタルへの 1 ビットの橋渡しです。$2^n-1$ 個の比較器を並列にすればフラッシュ ADC になり、デルタシグマ変調器は比較器を 1 ビット量子化器に使い、555 タイマも $2V_{CC}/3$ と $V_{CC}/3$ を見張る 2 つの比較器に支えられています。LM393 のオープンコレクタ出力を 3.3 V や 5 V にプルアップすれば、マイコンの GPIO や割り込みピンを直接駆動できます。',
        ko: '비교기는 아날로그에서 디지털로 가는 1비트 다리입니다. $2^n-1$개의 비교기를 병렬로 놓으면 플래시 ADC가 되고, 델타-시그마 변조기는 비교기를 1비트 양자화기로 쓰며, 555 타이머도 $2V_{CC}/3$와 $V_{CC}/3$을 감시하는 비교기 두 개에 기대고 있습니다. LM393의 오픈 컬렉터 출력을 3.3 V나 5 V로 풀업하면 마이크로컨트롤러 GPIO나 인터럽트 핀을 바로 구동할 수 있습니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '用运放“虚短”去分析比较器', en: 'Analyzing a comparator with the op-amp virtual short', ja: 'コンパレータをオペアンプの「仮想短絡」で解析する', ko: '비교기를 연산증폭기 ‘가상 단락’으로 해석한다' },
      text: {
        zh: '比较器通常开环或正反馈，输出只在高、低两态之间跳变，$v_P=v_N$ 只在翻转瞬间成立。把它当线性运放列 $v_P=v_N$ 会算出完全错误的结果；正确做法是先假设输出处于某一状态（$V_{OH}$ 或 $V_{OL}$），求此时的门限或输入状态，再判断是否满足翻转条件。',
        en: 'A comparator is usually open-loop or uses positive feedback, and its output jumps between just two levels; $v_P=v_N$ holds only at the switching instant. Treating it as a linear op-amp and setting $v_P=v_N$ gives nonsense. Instead assume the output is in one state ($V_{OH}$ or $V_{OL}$), compute the corresponding threshold or input condition, and check whether switching is triggered.',
        ja: 'コンパレータは通常開ループか正帰還で、出力は High と Low の 2 状態を跳ぶだけで、$v_P=v_N$ は切り替わる瞬間にしか成り立ちません。線形オペアンプのように $v_P=v_N$ と置くと大きく誤ります。まず出力が $V_{OH}$ か $V_{OL}$ のどちらかにあると仮定し、そのときのしきい値や入力条件を求めて、反転条件を満たすか判定します。',
        ko: '비교기는 보통 개루프이거나 정귀환이며 출력은 하이·로우 두 상태만 오갑니다. $v_P=v_N$은 전환 순간에만 성립하므로 선형 연산증폭기처럼 놓으면 크게 틀립니다. 먼저 출력이 $V_{OH}$ 또는 $V_{OL}$ 중 하나에 있다고 가정해 그 상태의 임계값이나 입력 조건을 구한 뒤, 전환 조건을 만족하는지 판정하세요.',
      },
    },
    {
      title: { zh: '单门限比较器不加滞回，噪声一来就乱跳', en: 'Leaving a single-threshold comparator without hysteresis', ja: '単一しきい値コンパレータにヒステリシスを付けない', ko: '단일 임계값 비교기에 히스테리시스를 넣지 않는다' },
      text: {
        zh: '输入在阈值附近缓慢移动或叠加噪声时，单门限比较器的输出会在高低电平间反复翻转，后级计数器或中断会被一串毛刺触发。工程上应从输出向同相端加正反馈（或选用 74HC14 等施密特触发器），并让回差 $\\Delta V_T$ 明显大于预期噪声峰峰值。',
        en: 'When the input lingers near the threshold or carries noise, a single-threshold comparator toggles repeatedly and feeds a burst of glitches into counters or interrupt pins. Add positive feedback from output to the non-inverting input (or use a Schmitt-trigger part such as the 74HC14) and make the hysteresis $\\Delta V_T$ clearly larger than the expected noise amplitude.',
        ja: '入力がしきい値付近をゆっくり動いたり雑音が重なったりすると、単一しきい値コンパレータの出力は High と Low を何度も往復し、後段のカウンタや割り込みに誤パルスを連発します。出力から非反転入力へ正帰還を加える（または 74HC14 などのシュミットトリガを使う）とともに、ヒステリシス $\\Delta V_T$ を想定雑音の振幅より十分大きくします。',
        ko: '입력이 임계값 근처에서 천천히 움직이거나 잡음이 겹치면 단일 임계값 비교기 출력이 하이·로우를 여러 번 오가며 후단 카운터나 인터럽트에 잘못된 펄스를 쏟아 냅니다. 출력에서 비반전 입력으로 정귀환을 더하거나 74HC14 같은 슈미트 트리거 소자를 쓰고, 히스테리시스 $\\Delta V_T$를 예상 잡음 진폭보다 확실히 크게 잡으세요.',
      },
    },
    {
      title: { zh: '忘记 LM393 是开集输出：没上拉或上拉过小', en: 'Forgetting the LM393 open-collector output: no pull-up or too small a pull-up', ja: 'LM393 がオープンコレクタ出力であることを忘れ、プルアップしない／小さくしすぎる', ko: 'LM393이 오픈 컬렉터 출력임을 잊고 풀업을 빼거나 너무 작게 단다' },
      text: {
        zh: 'LM393 自己不会输出高电平：不接上拉电阻时输出永远测不到高电平。上拉电阻过小（如直接 100 Ω 到 5 V）会让低电平时灌电流超过 20 mA 极限并可能过热；过大（如 1 MΩ）则上升沿缓慢、高速脉冲严重变形，同时要考虑后级输入漏电流造成的压降。',
        en: 'The LM393 cannot produce a high level on its own: without a pull-up you will never measure a high output. Too small a pull-up (say 100 Ω to 5 V) forces low-state sink current beyond the 20 mA absolute limit and can overheat the part; too large a pull-up (say 1 MΩ) slows the rising edge and distorts fast pulses, and you must also account for voltage drop from downstream input leakage.',
        ja: 'LM393 は自分から High を出すことはできず、プルアップ抵抗がなければ High は測れません。プルアップが小さすぎると（例えば 5 V へ 100 Ω 直結）、Low 時の吸い込み電流が絶対最大 20 mA を超えて過熱のおそれがあります。逆に大きすぎると（例えば 1 MΩ）立ち上がりが遅くなり、高速パルスが大きく歪みます。後段入力の漏れ電流による電圧降下も考慮してください。',
        ko: 'LM393은 스스로 하이를 만들지 못하므로 풀업 저항이 없으면 하이를 측정할 수 없습니다. 풀업이 너무 작으면(예: 5 V에 100 Ω 직결) 로우일 때 흘려 넣는 전류가 절대 최대 20 mA를 넘어 과열될 수 있습니다. 반대로 너무 크면(예: 1 MΩ) 상승 에지가 느려져 고속 펄스가 심하게 일그러지며, 후단 입력 누설 전류에 의한 전압 강하도 고려해야 합니다.',
      },
    },
    {
      title: { zh: '滞回门限公式记混、电阻角色搞反', en: 'Mixing up the hysteresis formulas or swapping resistor roles', ja: 'ヒステリシスの式を混同し、抵抗の役割を逆にする', ko: '히스테리시스 공식을 헷갈리거나 저항 역할을 바꾼다' },
      text: {
        zh: '门限公式依赖 $R_1$（输出到同相端）与 $R_2$（$V_{REF}$ 到同相端）的定义，不同教材可能对调符号；不要死背，直接对同相节点列 $v_+=\\frac{R_2V_{REF}+R_1V_{OH}}{R_1+R_2}$ 再分别代入 $V_{OH}$、$V_{OL}$。另外别忘了门限可以不对称、甚至都为正（如 $V_{REF}=9$ V 时 $V_{TU}=+7$ V、$V_{TL}=-1$ V），输入幅度若始终碰不到有效门限，输出就不会翻转。',
        en: 'The threshold formulas depend on which resistor is called $R_1$ (output to $v_+$) and which is $R_2$ ($V_{REF}$ to $v_+$), and textbooks sometimes swap the names. Do not memorize blindly: derive $v_+=\\frac{R_2V_{REF}+R_1V_O}{R_1+R_2}$ at the non-inverting node and substitute $V_{OH}$ and $V_{OL}$. Remember thresholds can be asymmetric or even both positive (with $V_{REF}=9$ V, $V_{TU}=+7$ V and $V_{TL}=-1$ V), and if the input never reaches the active threshold the output will not switch at all.',
        ja: 'しきい値の式は、どちらを $R_1$（出力から $v_+$ へ）と $R_2$（$V_{REF}$ から $v_+$ へ）と呼ぶかに依存し、教科書によって名前が入れ替わることがあります。丸暗記せず、非反転ノードで $v_+=\\frac{R_2V_{REF}+R_1V_O}{R_1+R_2}$ を立てて $V_{OH}$ と $V_{OL}$ を代入しましょう。しきい値は非対称にも、両方正にもなり得ます（$V_{REF}=9$ V なら $V_{TU}=+7$ V、$V_{TL}=-1$ V）。入力が有効なしきい値に届かなければ出力は反転しません。',
        ko: '임계값 공식은 어느 저항을 $R_1$(출력에서 $v_+$로)과 $R_2$($V_{REF}$에서 $v_+$로)라 부르는지에 따라 달라지고, 교재에 따라 이름이 바뀌기도 합니다. 통째로 외우지 말고 비반전 노드에서 $v_+=\\frac{R_2V_{REF}+R_1V_O}{R_1+R_2}$를 세워 $V_{OH}$와 $V_{OL}$을 각각 넣으세요. 임계값은 비대칭일 수도, 둘 다 양수일 수도 있으며($V_{REF}=9$ V이면 $V_{TU}=+7$ V, $V_{TL}=-1$ V), 입력이 유효 임계값에 닿지 않으면 출력은 전혀 뒤집히지 않습니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '比较器开环或正反馈，无虚短：$v_P>v_N\\Rightarrow V_{OH}$，$v_P<v_N\\Rightarrow V_{OL}$；反相输入时输出与输入反相，$V_{REF}=0$ 为过零比较器。',
      '滞回门限：$v_+=\\frac{R_2V_{REF}+R_1v_O}{R_1+R_2}$（$R_2$ 接 $V_{REF}$、$R_1$ 接输出到同相端），分别代入 $v_O=V_{OH}$ 与 $V_{OL}$ 得 $V_{TU}$、$V_{TL}$，回差 $\\Delta V_T=\\frac{R_1(V_{OH}-V_{OL})}{R_1+R_2}$。',
      '反相滞回翻转：$v_i$ 上升过 $V_{TU}$ 输出变低，下降过 $V_{TL}$ 输出变高，中间保持；画波形先标两条门限线，再按“越有效门限才翻”描点。',
      'LM393 开集输出必须外接上拉 $R_P$：$V_{OH}\\approx V_{PU}$，低电平灌电流 $(V_{PU}-V_{OL})/R_P\\le I_{OL(\\max)}$；专用比较器无补偿电容、翻转快，比运放更适合做比较。',
    ],
    en: [
      'A comparator runs open-loop or with positive feedback and has no virtual short: $v_P>v_N\\Rightarrow V_{OH}$, $v_P<v_N\\Rightarrow V_{OL}$; with the signal at the inverting pin the output is inverted, and $V_{REF}=0$ gives a zero-crossing detector.',
      'Hysteresis thresholds: $v_+=\\frac{R_2V_{REF}+R_1v_O}{R_1+R_2}$ ($R_2$ to $V_{REF}$, $R_1$ from the output, both to the non-inverting pin). Substitute $v_O=V_{OH}$ and $V_{OL}$ to get $V_{TU}$ and $V_{TL}$; $\\Delta V_T=\\frac{R_1(V_{OH}-V_{OL})}{R_1+R_2}$.',
      'Inverting hysteresis switching: rising through $V_{TU}$ drives the output low, falling through $V_{TL}$ drives it high, and in between it holds. To draw waveforms, mark both thresholds on the input first, then flip only at the active threshold.',
      'The LM393 open-collector output needs a pull-up $R_P$: $V_{OH}\\approx V_{PU}$ and low-state sink current $(V_{PU}-V_{OL})/R_P\\le I_{OL(\\max)}$. Dedicated comparators omit the compensation capacitor and switch faster than op-amps, so they are preferred for comparison.',
    ],
    ja: [
      'コンパレータは開ループか正帰還で仮想短絡はなし：$v_P>v_N\\Rightarrow V_{OH}$、$v_P<v_N\\Rightarrow V_{OL}$。信号を反転入力へ入れれば出力は逆相、$V_{REF}=0$ がゼロクロス検出器です。',
      'ヒステリシスのしきい値：$v_+=\\frac{R_2V_{REF}+R_1v_O}{R_1+R_2}$（$R_2$ は $V_{REF}$ へ、$R_1$ は出力から、どちらも非反転入力へ）。$v_O=V_{OH}$ と $V_{OL}$ を代入して $V_{TU}$、$V_{TL}$ を求め、$\\Delta V_T=\\frac{R_1(V_{OH}-V_{OL})}{R_1+R_2}$ です。',
      '反相ヒステリシスの反転：$v_i$ が $V_{TU}$ を上向きに越えると Low、$V_{TL}$ を下向きに越えると High、その間は保持。波形を描くときは入力に 2 本のしきい値線を引き、有効なしきい値でだけ反転させます。',
      'LM393 のオープンコレクタ出力にはプルアップ $R_P$ が必須：$V_{OH}\\approx V_{PU}$、Low 時の吸い込み電流 $(V_{PU}-V_{OL})/R_P\\le I_{OL(\\max)}$。専用コンパレータは補償コンデンサがなく高速なので、比較用途ではオペアンプより適しています。',
    ],
    ko: [
      '비교기는 개루프 또는 정귀환이며 가상 단락이 없습니다: $v_P>v_N\\Rightarrow V_{OH}$, $v_P<v_N\\Rightarrow V_{OL}$. 신호를 반전 입력에 넣으면 출력이 역상이고 $V_{REF}=0$이 영점 검출기입니다.',
      '히스테리시스 임계값: $v_+=\\frac{R_2V_{REF}+R_1v_O}{R_1+R_2}$($R_2$는 $V_{REF}$로, $R_1$은 출력에서, 둘 다 비반전 입력으로). $v_O=V_{OH}$와 $V_{OL}$을 넣어 $V_{TU}$, $V_{TL}$을 구하고 $\\Delta V_T=\\frac{R_1(V_{OH}-V_{OL})}{R_1+R_2}$입니다.',
      '반전 히스테리시스 전환: $v_i$가 $V_{TU}$를 상승하며 넘으면 로우, $V_{TL}$을 하강하며 넘으면 하이, 그 사이는 유지입니다. 파형을 그릴 때는 입력에 두 임계값 선을 먼저 긋고 유효 임계값에서만 뒤집습니다.',
      'LM393 오픈 컬렉터 출력에는 풀업 $R_P$가 필수입니다: $V_{OH}\\approx V_{PU}$, 로우일 때 흘려 넣는 전류 $(V_{PU}-V_{OL})/R_P\\le I_{OL(\\max)}$. 전용 비교기는 보상 커패시터가 없어 빨라 비교 용도에서 연산증폭기보다 적합합니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '反相滞回比较器中 $V_{OH}=+6$ V、$V_{OL}=-6$ V、$V_{REF}=9$ V，$R_1=2R_2$（$R_2$ 接 $V_{REF}$ 到同相端，$R_1$ 接输出到同相端）。上门限 $V_{TU}$ 与下门限 $V_{TL}$ 分别为？',
        en: 'In an inverting hysteresis comparator, $V_{OH}=+6$ V, $V_{OL}=-6$ V, $V_{REF}=9$ V, and $R_1=2R_2$ ($R_2$ from $V_{REF}$ to $v_+$, $R_1$ from the output to $v_+$). The upper threshold $V_{TU}$ and lower threshold $V_{TL}$ are:',
        ja: '反相ヒステリシスコンパレータで $V_{OH}=+6$ V、$V_{OL}=-6$ V、$V_{REF}=9$ V、$R_1=2R_2$（$R_2$ は $V_{REF}$ から $v_+$ へ、$R_1$ は出力から $v_+$ へ）のとき、上がりしきい値 $V_{TU}$ と下がりしきい値 $V_{TL}$ は？',
        ko: '반전 히스테리시스 비교기에서 $V_{OH}=+6$ V, $V_{OL}=-6$ V, $V_{REF}=9$ V, $R_1=2R_2$($R_2$는 $V_{REF}$에서 $v_+$로, $R_1$은 출력에서 $v_+$로)일 때 상위 임계값 $V_{TU}$와 하위 임계값 $V_{TL}$은?',
      },
      options: {
        zh: ['$V_{TU}=+4$ V，$V_{TL}=-4$ V', '$V_{TU}=+7$ V，$V_{TL}=-1$ V', '$V_{TU}=+15$ V，$V_{TL}=+3$ V', '$V_{TU}=+7$ V，$V_{TL}=+1$ V'],
        en: ['$V_{TU}=+4$ V, $V_{TL}=-4$ V', '$V_{TU}=+7$ V, $V_{TL}=-1$ V', '$V_{TU}=+15$ V, $V_{TL}=+3$ V', '$V_{TU}=+7$ V, $V_{TL}=+1$ V'],
        ja: ['$V_{TU}=+4$ V、$V_{TL}=-4$ V', '$V_{TU}=+7$ V、$V_{TL}=-1$ V', '$V_{TU}=+15$ V、$V_{TL}=+3$ V', '$V_{TU}=+7$ V、$V_{TL}=+1$ V'],
        ko: ['$V_{TU}=+4$ V, $V_{TL}=-4$ V', '$V_{TU}=+7$ V, $V_{TL}=-1$ V', '$V_{TU}=+15$ V, $V_{TL}=+3$ V', '$V_{TU}=+7$ V, $V_{TL}=+1$ V'],
      },
      answer: 1,
      explain: {
        zh: '$v_+=\\frac{R_2\\cdot9+2R_2\\cdot v_O}{3R_2}=3+\\frac{2}{3}v_O$。$v_O=+6$ V 时 $V_{TU}=3+4=+7$ V；$v_O=-6$ V 时 $V_{TL}=3-4=-1$ V，回差 8 V。+4/−4 V 忽略了 $V_{REF}=9$ V（误按零参考对称门限）；+15/+3 V 忘了分压（直接用 $V_{REF}+v_O$）；+7/+1 V 把输出项系数错写成 1/3（$3-2=1$）。',
        en: '$v_+=\\frac{R_2\\cdot9+2R_2\\cdot v_O}{3R_2}=3+\\frac{2}{3}v_O$. With $v_O=+6$ V, $V_{TU}=3+4=+7$ V; with $v_O=-6$ V, $V_{TL}=3-4=-1$ V, giving 8 V of hysteresis. +4/−4 V ignores $V_{REF}=9$ V (the symmetric zero-reference result); +15/+3 V forgets the divider (using $V_{REF}+v_O$ directly); +7/+1 V uses the wrong output weight 1/3 instead of 2/3 ($3-2=1$).',
        ja: '$v_+=\\frac{R_2\\cdot9+2R_2\\cdot v_O}{3R_2}=3+\\frac{2}{3}v_O$ です。$v_O=+6$ V なら $V_{TU}=3+4=+7$ V、$v_O=-6$ V なら $V_{TL}=3-4=-1$ V で、ヒステリシス幅は 8 V です。+4/−4 V は $V_{REF}=9$ V を無視した対称（基準 0）の場合の値、+15/+3 V は分圧を忘れて $V_{REF}+v_O$ とした値、+7/+1 V は出力項の係数を 2/3 ではなく 1/3 とした誤り（$3-2=1$）です。',
        ko: '$v_+=\\frac{R_2\\cdot9+2R_2\\cdot v_O}{3R_2}=3+\\frac{2}{3}v_O$입니다. $v_O=+6$ V이면 $V_{TU}=3+4=+7$ V, $v_O=-6$ V이면 $V_{TL}=3-4=-1$ V로 히스테리시스 폭은 8 V입니다. +4/−4 V는 $V_{REF}=9$ V를 무시한 대칭(영 기준) 결과이고, +15/+3 V는 분압을 잊고 $V_{REF}+v_O$로 계산한 값이며, +7/+1 V는 출력 항 계수를 2/3가 아닌 1/3로 쓴 오류($3-2=1$)입니다.',
      },
    },
    {
      question: {
        zh: '反相滞回比较器中（$V_{TL}=-1$ V，$V_{TU}=+7$ V），当输入 $v_i$ 从低到高缓慢经过 $-1$ V 到 $+7$ V 之间的区间时，输出会？',
        en: 'In an inverting hysteresis comparator ($V_{TL}=-1$ V, $V_{TU}=+7$ V), while the input slowly rises through the band between $-1$ V and $+7$ V, the output will:',
        ja: '反相ヒステリシスコンパレータ（$V_{TL}=-1$ V、$V_{TU}=+7$ V）で、入力 $v_i$ が $-1$ V から $+7$ V の間をゆっくり上昇しているとき、出力はどうなる？',
        ko: '반전 히스테리시스 비교기($V_{TL}=-1$ V, $V_{TU}=+7$ V)에서 입력 $v_i$가 $-1$ V에서 $+7$ V 사이 구간을 천천히 상승할 때 출력은 어떻게 될까요?',
      },
      options: {
        zh: ['保持原状态（仍为高电平），直到 $v_i$ 上升越过 $+7$ V 才翻转为低', '随输入线性放大', '输入每有一点微小噪声就翻转一次', '立即变为 0 V'],
        en: ['Hold its previous state (still high) until $v_i$ rises past $+7$ V, then switch low', 'Amplify the input linearly', 'Flip once for every tiny bit of noise on the input', 'Drop immediately to 0 V'],
        ja: ['$v_i$ が $+7$ V を越えるまで直前の状態（High）を保ち、越えたら Low へ反転する', '入力を線形に増幅する', '入力の微小な雑音ごとに 1 回反転する', '直ちに 0 V になる'],
        ko: ['$v_i$가 $+7$ V를 넘을 때까지 직전 상태(하이)를 유지하고, 넘으면 로우로 전환한다', '입력을 선형으로 증폭한다', '입력의 작은 잡음마다 한 번씩 뒤집힌다', '즉시 0 V가 된다'],
      },
      answer: 0,
      explain: {
        zh: '输入先前降到 $-1$ V 以下时输出已经翻为高电平，$-1$ V 是输入下降时的下门限；此后输入转而上升，只要还没越过当前有效的上门限 $+7$ V，输出就保持高电平（滞回的记忆区间），这就是抗噪原理：小于回差 8 V 的噪声无法造成再次翻转。比较器没有负反馈，不会线性放大；噪声翻转正是单门限比较器的毛病，滞回正是为了消除它。',
        en: 'The output already went high when the input earlier fell below $-1$ V, the lower threshold for a falling input; once the input turns upward, the output stays high until it passes the active upper threshold $+7$ V (the hysteresis memory band). That is the noise-immunity mechanism: noise smaller than the 8 V hysteresis cannot cause another flip. A comparator has no negative feedback and does not amplify linearly; noise-induced chatter belongs to the single-threshold comparator, and hysteresis exists to eliminate it.',
        ja: '入力が先に $-1$ V を下回ったとき出力はすでに High に反転しており、$-1$ V は入力が下降するときの下しきい値です。その後入力が上昇に転じても、有効な上しきい値 $+7$ V を越えるまでは出力は High を保ちます（ヒステリシスの記憶区間）。これが耐雑音の仕組みで、8 V の回差より小さい雑音では再反転できません。コンパレータに負帰還はなく線形増幅もしません。雑音による反転は単一しきい値コンパレータの欠点で、ヒステリシスはそれを防ぐためにあります。',
        ko: '입력이 먼저 $-1$ V 아래로 내려갔을 때 출력은 이미 하이로 뒤집혔고, $-1$ V는 입력이 하강할 때의 하위 임계값입니다. 그 뒤 입력이 상승으로 돌아서도 현재 유효한 상위 임계값 $+7$ V를 넘기 전까지 출력은 하이를 유지합니다(히스테리시스 기억 구간). 이것이 잡음 내성 원리로, 8 V 히스테리시스보다 작은 잡음은 다시 뒤집지 못합니다. 비교기에는 부귀환이 없어 선형 증폭을 하지 않으며, 잡음에 의한 전환은 단일 임계값 비교기의 문제이고 히스테리시스는 이를 없애기 위해 있습니다.',
      },
    },
    {
      question: {
        zh: '关于 LM393 的集电极开路输出，下列说法正确的是？',
        en: 'Which statement about the LM393 open-collector output is correct?',
        ja: 'LM393 のオープンコレクタ出力について正しい説明はどれ？',
        ko: 'LM393 오픈 컬렉터 출력에 대한 설명으로 옳은 것은?',
      },
      options: {
        zh: ['输出高电平时内部三极管导通，向外提供电流', '不需要上拉电阻也能输出 5 V 高电平', '输出低电平时内部 NPN 导通灌电流；高电平时截止，需外接上拉到逻辑电源', '上拉电阻越小越好，不受灌电流限制'],
        en: ['In the high state the internal transistor conducts and sources current', 'It outputs a 5 V high level without any pull-up resistor', 'In the low state the internal NPN conducts and sinks current; in the high state it is off, so an external pull-up to a logic rail is needed', 'The smaller the pull-up the better, with no sink-current limit'],
        ja: ['High のとき内部トランジスタが導通して電流を供給する', 'プルアップ抵抗なしでも 5 V の High を出力できる', 'Low のとき内部 NPN が導通して電流を吸い込み、High のときはオフなので論理電源への外付けプルアップが必要', 'プルアップ抵抗は小さいほどよく、吸い込み電流の制限はない'],
        ko: ['하이일 때 내부 트랜지스터가 켜져 전류를 공급한다', '풀업 저항 없이도 5 V 하이를 출력한다', '로우일 때 내부 NPN이 켜져 전류를 흘려 넣고, 하이일 때는 꺼지므로 논리 전원으로 외부 풀업이 필요하다', '풀업 저항은 작을수록 좋고 흘려 넣는 전류 제한은 없다'],
      },
      answer: 2,
      explain: {
        zh: '开集输出只能灌电流：低电平时 NPN 导通，把输出拉到约 0.15 V；高电平时 NPN 截止、输出高阻，$V_{OH}$ 由上拉电阻所接电源 $V_{PU}$ 决定，所以不接上拉永远没有高电平。$R_P$ 过小会使低电平灌电流 $(V_{PU}-V_{OL})/R_P$ 超过极限（绝对最大 20 mA，建议 <5 mA），并增加功耗；$R_P$ 过大则上升时间 $t_r\\approx2.2R_PC_L$ 变长。',
        en: 'An open-collector output can only sink current: in the low state the NPN is on and pulls the pin to about 0.15 V; in the high state it is off and the pin floats high-impedance, so $V_{OH}$ is set by whatever rail $V_{PU}$ the pull-up connects to — no pull-up means no high level. Too small an $R_P$ pushes the low-state sink current $(V_{PU}-V_{OL})/R_P$ beyond the ratings (20 mA absolute max, stay below 5 mA) and wastes power; too large an $R_P$ stretches the rise time $t_r\\approx2.2R_PC_L$.',
        ja: 'オープンコレクタ出力は電流を吸い込むことしかできません。Low では NPN が導通して出力を約 0.15 V に引き下げ、High では NPN がオフでハイインピーダンスになるため、$V_{OH}$ はプルアップ先の電源 $V_{PU}$ で決まります。プルアップがなければ High は出ません。$R_P$ が小さすぎると Low 時の吸い込み電流 $(V_{PU}-V_{OL})/R_P$ が定格（絶対最大 20 mA、5 mA 未満推奨）を超えて消費電力も増え、大きすぎると立ち上がり時間 $t_r\\approx2.2R_PC_L$ が長くなります。',
        ko: '오픈 컬렉터 출력은 전류를 흘려 넣기만 합니다. 로우일 때 NPN이 켜져 출력을 약 0.15 V로 끌어내리고, 하이일 때는 NPN이 꺼져 하이 임피던스가 되므로 $V_{OH}$는 풀업이 연결된 전원 $V_{PU}$로 정해집니다. 풀업이 없으면 하이는 나오지 않습니다. $R_P$가 너무 작으면 로우일 때 흘려 넣는 전류 $(V_{PU}-V_{OL})/R_P$가 정격(절대 최대 20 mA, 5 mA 미만 권장)을 넘고 전력도 낭비되며, 너무 크면 상승 시간 $t_r\\approx2.2R_PC_L$이 길어집니다.',
      },
    },
  ],
  related: ['opamp', 'zener-diode', 'schmitt-trigger', 'timer-555', 'adc'],
  lab: { engine: 'comparator' },
  model3d: { kind: 'dip', label: 'LM393', pins: 8, bodyColor: '#1b1e24', accent: '#0b7d79' },
  sources: [
    '模拟电子技术 · 第10章 信号处理与信号产生电路（10.8 非正弦信号产生电路 / 10.8.1 电压比较器）',
    '核心讲义 · 模电五、集成运放：线性运算与电压比较（5.3–5.4 电压比较器与滞回比较器）',
    '核心讲义 · 模电八、信号处理与信号产生：滤波器、振荡器、比较器',
    '核心讲义 · 模电五（2022–2023 滞回比较器门限真题）',
    '模拟电子技术 · 第2章 运算放大器（运放线性应用与比较器的区别）',
  ],
};

export default doc;
