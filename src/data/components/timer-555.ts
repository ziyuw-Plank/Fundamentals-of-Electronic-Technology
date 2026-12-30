import type { ComponentDoc } from '../../types';

const timer555: ComponentDoc = {
  id: 'timer-555',
  course: 'digital',
  category: 'mixed',
  chapter: 'digital-9',
  order: 17,
  level: 'core',
  name: { zh: '555 定时器', en: '555 Timer', ja: '555 タイマー', ko: '555 타이머' },
  alias: { zh: 'NE555 / 555 时基电路', en: 'NE555 / 555 timer IC', ja: 'NE555 / 555 タイマ IC', ko: 'NE555 / 555 타이머 IC' },
  symbol: 'timer555',
  tagline: {
    zh: '三个 5 kΩ 电阻、两个比较器、一个 SR 锁存器，把“什么时候翻转”变成精确的 RC 计时。',
    en: 'Three 5 kΩ resistors, two comparators, and an SR latch turn “when to flip” into precise RC timing.',
    ja: '3 本の 5 kΩ 抵抗、2 つのコンパレータ、1 つの SR ラッチが「いつ反転するか」を正確な RC タイミングに変えます。',
    ko: '5 kΩ 저항 세 개, 비교기 두 개, SR 래치 하나가 ‘언제 뒤집을지’를 정확한 RC 타이밍으로 바꿉니다.',
  },
  analogy: {
    zh: '把 555 想成一个带上下两个液位开关的水箱：水位（电容电压）低于 1/3 VCC 时，低液位开关打开进水（输出变高、7 脚停止放电）；水位升到 2/3 VCC 时，高液位开关关闭进水并打开排水口（输出变低、7 脚放电）。两个阈值之间隔着 1/3 VCC，水位在中间时阀门保持原状，所以输出不会因小噪声乱抖。比较器就是液位开关，SR 锁存器记住阀门状态，放电三极管负责排水。',
    en: 'Think of the 555 as a water tank with high and low float switches: when the level (capacitor voltage) falls below 1/3 VCC, the low switch opens the inlet (output high, pin 7 stops discharging); when the level rises to 2/3 VCC, the high switch closes the inlet and opens the drain (output low, pin 7 discharges). The thresholds are separated by 1/3 VCC, so while the level sits between them the valves keep their state and small noise cannot chatter the output. The comparators are the float switches, the SR latch remembers the valve state, and the discharge transistor opens the drain.',
    ja: '555 を、上下 2 つの水位スイッチが付いた水槽と考えてください。水位（コンデンサ電圧）が 1/3 VCC を下回ると低水位スイッチが給水を開き（出力 High、7 番ピンの放電停止）、水位が 2/3 VCC に達すると高水位スイッチが給水を閉じて排水口を開きます（出力 Low、7 番ピンで放電）。2 つの閾値の間には 1/3 VCC の幅があるので、水位がその間にあるときは弁の状態が保たれ、小さな雑音で出力が暴れることはありません。コンパレータが水位スイッチ、SR ラッチが弁の状態を覚えるメモリ、放電トランジスタが排水口の役割です。',
    ko: '555를 위아래 수위 스위치가 달린 물탱크라고 생각해 보세요. 수위(커패시터 전압)가 1/3 VCC 아래로 내려가면 아래 수위 스위치가 급수를 열고(출력 High, 7번 핀 방전 정지), 수위가 2/3 VCC에 이르면 위 수위 스위치가 급수를 닫고 배수구를 엽니다(출력 Low, 7번 핀 방전). 두 문턱 사이에 1/3 VCC의 간격이 있어 수위가 그 사이에 있을 때는 밸브 상태가 유지되므로 작은 잡음으로 출력이 떨리지 않습니다. 비교기가 수위 스위치, SR 래치가 밸브 상태를 기억하는 메모리, 방전 트랜지스터가 배수구 역할을 합니다.',
  },
  overview: {
    zh: '555 定时器是 1972 年问世、至今仍被广泛使用的 8 脚时基集成电路，片内由三个 5 kΩ 分压电阻、两个电压比较器、一个 SR 锁存器、集电极开路放电三极管和输出缓冲级组成。它通过外接一两只电阻和电容，就能把同一个芯片接成三种经典电路：多谐振荡器（自激产生方波）、单稳态触发器（一次触发产生固定宽度脉冲）和施密特触发器（波形整形、抗噪电平检测）。因为阈值精确地固定在 $\\frac{2}{3}V_{CC}$ 与 $\\frac{1}{3}V_{CC}$，所以定时周期只取决于外部 RC 的乘积，广泛用于时钟发生、延时、按键去抖、PWM 调光与报警电路。使用时要记住它并不是精密时钟：定时精度受外接电阻、电容的容差和温漂支配；另外 4 脚复位端低电平有效且不能悬空，不用时必须接高电平，5 脚不用时经 0.01 µF 电容接地。',
    en: 'The 555 timer is an 8-pin timing IC introduced in 1972 and still everywhere: inside are three 5 kΩ divider resistors, two voltage comparators, an SR latch, an open-collector discharge transistor, and an output buffer. With just one or two external resistors and a capacitor, the same chip becomes any of three classics: an astable multivibrator (free-running square wave), a monostable one-shot (a fixed-width pulse per trigger), or a Schmitt trigger (wave shaping and noise-immune level detection). Because its thresholds are fixed at $\\frac{2}{3}V_{CC}$ and $\\frac{1}{3}V_{CC}$, the timing period depends only on the external RC product, making it a staple for clocks, delays, debouncing, PWM dimming, and alarms. Remember that it is not a precision clock: accuracy is dominated by the tolerance and drift of the external R and C; also, the active-low reset pin 4 must never float (tie it high when unused), and pin 5 goes to ground through 0.01 µF when not driven.',
    ja: '555 タイマーは 1972 年に登場し、今も広く使われる 8 ピンのタイミング IC です。内部は 5 kΩ の分圧抵抗 3 本、電圧コンパレータ 2 個、SR ラッチ、コレクタ開放形の放電トランジスタ、出力バッファから成ります。外付けの抵抗 1〜2 本とコンデンサだけで、同じチップが 3 つの定番回路になります。無安定マルチバイブレータ（自励で方形波を発生）、単安定マルチバイブレータ（1 回のトリガで一定幅のパルス）、シュミットトリガ（波形整形と雑音に強いレベル検出）です。閾値が $\\frac{2}{3}V_{CC}$ と $\\frac{1}{3}V_{CC}$ に固定されているため、タイミング周期は外付け RC の積だけで決まり、クロック発生、遅延、チャタリング防止、PWM 調光、警報回路に広く使われます。ただし精密時計ではありません。精度は外付け R、C の許容差と温度ドリフトで決まります。また、アクティブ Low のリセット端子 4 番は浮かせてはいけません（未使用時は High へ）。5 番を制御しないときは 0.01 µF を介してグランドへ落とします。',
    ko: '555 타이머는 1972년에 등장해 지금도 널리 쓰이는 8핀 타이밍 IC입니다. 내부에는 5 kΩ 분압 저항 세 개, 전압 비교기 두 개, SR 래치, 오픈 컬렉터 방전 트랜지스터, 출력 버퍼가 들어 있습니다. 외부 저항 한두 개와 커패시터만으로 같은 칩을 세 가지 고전 회로로 쓸 수 있습니다. 비안정 멀티바이브레이터(자발적으로 구형파 발생), 단안정 멀티바이브레이터(트리거 한 번에 일정 폭 펄스), 슈미트 트리거(파형 정형과 잡음에 강한 레벨 검출)입니다. 문턱 전압이 $\\frac{2}{3}V_{CC}$와 $\\frac{1}{3}V_{CC}$로 고정되어 있어 타이밍 주기는 외부 RC 곱만으로 정해지므로 클록 발생, 지연, 채터링 방지, PWM 디밍, 경보 회로에 폭넓게 쓰입니다. 다만 정밀 시계는 아닙니다. 정밀도는 외부 R, C의 허용차와 온도 드리프트가 좌우합니다. 또한 액티브 로우 리셋인 4번 핀은 절대 띄워 두면 안 되고(안 쓸 때는 High에 연결), 5번 핀은 쓰지 않을 때 0.01 µF을 거쳐 접지로 내립니다.',
  },
  principle: [
    {
      title: { zh: '① 三个 5 kΩ 分压链：2/3 VCC 与 1/3 VCC 从哪来', en: '① Three 5 kΩ resistors: where 2/3 VCC and 1/3 VCC come from', ja: '① 3 本の 5 kΩ 分圧：2/3 VCC と 1/3 VCC の作り方', ko: '① 5 kΩ 저항 세 개: 2/3 VCC와 1/3 VCC의 출처' },
      text: {
        zh: '555 要解决的核心问题是“在准确而稳定的两个电压点翻转”，于是芯片在 8 脚 VCC 与 1 脚 GND 之间串联三只相等的 5 kΩ 电阻：上分压点为 $\\frac{2}{3}V_{CC}$，下分压点为 $\\frac{1}{3}V_{CC}$。上分压点引出到 5 脚并接比较器 C1 的基准端，下分压点接比较器 C2 的基准端；C1 监测 6 脚阈值电压，C2 监测 2 脚触发电压（低有效）。若在 5 脚外加控制电压 $V_{IC}$，上阈值直接变为 $V_{IC}$，下阈值因下面两只 5 kΩ 电阻分压而自动变为 $V_{IC}/2$；5 脚不用时经 0.01 µF 电容接地，防止噪声改变阈值。',
        en: 'The 555 solves one core problem — flipping at two accurate, stable voltage levels — by placing three equal 5 kΩ resistors in series between pin 8 (VCC) and pin 1 (GND): the upper tap sits at $\\frac{2}{3}V_{CC}$ and the lower tap at $\\frac{1}{3}V_{CC}$. The upper tap is brought out to pin 5 and feeds the reference of comparator C1, which watches the threshold voltage on pin 6; the lower tap feeds comparator C2, which watches the active-low trigger on pin 2. If an external control voltage $V_{IC}$ is applied to pin 5, the upper threshold becomes $V_{IC}$ while the lower threshold, divided by the two remaining equal 5 kΩ resistors, automatically becomes $V_{IC}/2$; when pin 5 is unused, bypass it to ground with 0.01 µF so noise cannot move the thresholds.',
        ja: '555 が解く中心課題は「正確で安定した 2 つの電圧点で反転する」ことです。そのため 8 番ピン（VCC）と 1 番ピン（GND）の間に等しい 5 kΩ 抵抗を 3 本直列に入れ、上の分圧点を $\\frac{2}{3}V_{CC}$、下の分圧点を $\\frac{1}{3}V_{CC}$ にします。上の分圧点は 5 番ピンへ取り出されるとともにコンパレータ C1 の基準になり、C1 は 6 番ピンの閾値電圧を監視します。下の分圧点はコンパレータ C2 の基準になり、C2 は 2 番ピンのアクティブ Low トリガを監視します。5 番ピンに外部制御電圧 $V_{IC}$ を加えると、上側閾値は $V_{IC}$ になり、下側閾値は残る 2 本の等しい 5 kΩ 抵抗で分圧されて自動的に $V_{IC}/2$ になります。5 番ピンを制御しないときは 0.01 µF でグランドへバイパスし、雑音で閾値が動かないようにします。',
        ko: '555가 푸는 핵심 문제는 ‘정확하고 안정된 두 전압점에서 뒤집기’이며, 이를 위해 8번 핀(VCC)과 1번 핀(GND) 사이에 같은 5 kΩ 저항 세 개를 직렬로 넣어 위 분압점을 $\\frac{2}{3}V_{CC}$, 아래 분압점을 $\\frac{1}{3}V_{CC}$로 만듭니다. 위 분압점은 5번 핀으로 나오는 동시에 비교기 C1의 기준이 되어 6번 핀의 문턱 전압을 감시하고, 아래 분압점은 비교기 C2의 기준이 되어 2번 핀의 액티브 로우 트리거를 감시합니다. 5번 핀에 외부 제어 전압 $V_{IC}$를 가하면 위 문턱은 $V_{IC}$가 되고, 아래 문턱은 남은 두 5 kΩ 저항의 분압으로 자동적으로 $V_{IC}/2$가 됩니다. 5번 핀을 제어하지 않을 때는 0.01 µF으로 접지에 바이패스해 잡음이 문턱을 흔들지 못하게 합니다.',
      },
    },
    {
      title: { zh: '② 两个比较器 + SR 锁存器：阈值判定、优先复位与功能表', en: '② Two comparators + SR latch: threshold logic, reset priority, and truth table', ja: '② 2 つのコンパレータ＋SR ラッチ：閾値判定・リセット優先・機能表', ko: '② 비교기 두 개 + SR 래치: 문턱 판정, 리셋 우선순위, 기능표' },
      text: {
        zh: '比较器 C1 监测 6 脚：当 $v_6>\\frac{2}{3}V_{CC}$ 时输出 R=1，使 SR 锁存器复位；比较器 C2 监测反相触发端 2 脚：当 $v_2<\\frac{1}{3}V_{CC}$ 时输出 S=1，使锁存器置位。功能表可归纳为：复位脚 RD′（4 脚）=0 时，输出 3 脚强制为低、7 脚放电管导通；RD′=1 且 $v_6>\\frac{2}{3}V_{CC}$ 时同样复位（输出低、放电导通），且这一条件优先于 2 脚；只有 $v_6<\\frac{2}{3}V_{CC}$ 且 $v_2<\\frac{1}{3}V_{CC}$ 时置位（输出高、放电截止）；其余情况锁存器保持不变。4 脚是最高优先级的异步复位，不用时必须接高电平，不能悬空。',
        en: 'Comparator C1 watches pin 6: when $v_6>\\frac{2}{3}V_{CC}$ it outputs R=1 and resets the SR latch; comparator C2 watches the active-low trigger on pin 2: when $v_2<\\frac{1}{3}V_{CC}$ it outputs S=1 and sets the latch. The function table reduces to: reset RD′ (pin 4) = 0 forces output 3 low and turns the pin 7 discharge transistor on; with RD′ = 1 and $v_6>\\frac{2}{3}V_{CC}$ the latch also resets (output low, discharge on), and this threshold condition outranks pin 2; only when $v_6<\\frac{2}{3}V_{CC}$ and $v_2<\\frac{1}{3}V_{CC}$ does it set (output high, discharge off); otherwise the latch holds its state. Pin 4 is the highest-priority asynchronous reset and must be tied high when unused, never left floating.',
        ja: 'コンパレータ C1 は 6 番ピンを監視し、$v_6>\\frac{2}{3}V_{CC}$ のとき R=1 を出して SR ラッチをリセットします。コンパレータ C2 はアクティブ Low のトリガである 2 番ピンを監視し、$v_2<\\frac{1}{3}V_{CC}$ のとき S=1 を出してラッチをセットします。機能表は次のように整理できます。リセット RD′（4 番ピン）= 0 なら 3 番出力を強制 Low、7 番放電トランジスタをオン。RD′=1 で $v_6>\\frac{2}{3}V_{CC}$ のときもリセット（出力 Low、放電オン）となり、この条件は 2 番ピンより優先されます。$v_6<\\frac{2}{3}V_{CC}$ かつ $v_2<\\frac{1}{3}V_{CC}$ のときだけセット（出力 High、放電オフ）し、それ以外はラッチが状態を保持します。4 番ピンは最優先の非同期リセットなので、未使用時は必ず High へ接続し、浮かせてはいけません。',
        ko: '비교기 C1은 6번 핀을 감시해 $v_6>\\frac{2}{3}V_{CC}$이면 R=1을 출력해 SR 래치를 리셋합니다. 비교기 C2는 액티브 로우 트리거인 2번 핀을 감시해 $v_2<\\frac{1}{3}V_{CC}$이면 S=1을 출력해 래치를 세트합니다. 기능표는 다음과 같이 정리됩니다. 리셋 RD′(4번 핀) = 0이면 3번 출력을 강제로 Low, 7번 방전 트랜지스터를 온으로 만듭니다. RD′=1이고 $v_6>\\frac{2}{3}V_{CC}$이면 마찬가지로 리셋(출력 Low, 방전 온)되며 이 조건이 2번 핀보다 우선합니다. $v_6<\\frac{2}{3}V_{CC}$이고 $v_2<\\frac{1}{3}V_{CC}$일 때만 세트(출력 High, 방전 오프)되고, 그 밖의 경우 래치는 상태를 유지합니다. 4번 핀은 최우선 비동기 리셋이므로 안 쓸 때는 반드시 High에 연결하고 띄워 두면 안 됩니다.',
      },
    },
    {
      title: { zh: '③ 输出缓冲与放电三极管：信号怎样流到 3 脚和 7 脚', en: '③ Output buffer and discharge transistor: how the signal reaches pins 3 and 7', ja: '③ 出力バッファと放電トランジスタ：3 番・7 番ピンへの信号の流れ', ko: '③ 출력 버퍼와 방전 트랜지스터: 3번·7번 핀으로 가는 신호 흐름' },
      text: {
        zh: 'SR 锁存器的状态 Q 经输出缓冲级送到 3 脚：锁存器置位时 3 脚输出高电平、7 脚放电管截止；锁存器复位时 3 脚输出低电平、7 脚放电管饱和导通，把 7 脚外接的定时电容短路到地。双极型 NE555 的输出可拉/灌约 200 mA，但高电平约比 VCC 低 1.4–1.7 V（并非轨到轨），驱动 TTL 或 CMOS 时要核对高电平阈值；CMOS 版本（如 LMC555）输出可接近轨到轨。7 脚是集电极开路放电端，只能吸收电流、把电容对地放电，不能向外提供电流，也不要把它当作逻辑输出端使用。',
        en: 'The SR latch state Q passes through the output buffer to pin 3: when the latch is set, pin 3 is high and the pin 7 discharge transistor is off; when the latch is reset, pin 3 is low and the discharge transistor saturates, shorting the external timing capacitor at pin 7 to ground. A bipolar NE555 can source or sink about 200 mA, but its high level sits roughly 1.4–1.7 V below VCC (not rail-to-rail), so check high-level thresholds when driving TTL or CMOS; CMOS versions such as the LMC555 swing nearly rail-to-rail. Pin 7 is an open-collector discharge terminal that only sinks current to dump the capacitor to ground — it cannot source current and should not be treated as a logic output.',
        ja: 'SR ラッチの状態 Q は出力バッファを通って 3 番ピンへ届きます。ラッチがセットされると 3 番ピンは High、7 番放電トランジスタはオフ。ラッチがリセットされると 3 番ピンは Low になり、放電トランジスタが飽和して 7 番ピンに付いたタイミングコンデンサをグランドへ短絡します。バイポーラ型 NE555 の出力は約 200 mA までソース・シンクできますが、High レベルは VCC より約 1.4〜1.7 V 低く（レール・ツー・レールではありません）、TTL や CMOS を駆動するときは High 閾値を確認します。CMOS 版（LMC555 など）はほぼレール・ツー・レールで振れます。7 番ピンはコレクタ開放形の放電端子で、電流を吸い込んでコンデンサを放電するだけで、電流を供給できないので論理出力として扱わないでください。',
        ko: 'SR 래치의 상태 Q는 출력 버퍼를 거쳐 3번 핀으로 전달됩니다. 래치가 세트되면 3번 핀은 High이고 7번 방전 트랜지스터는 오프입니다. 래치가 리셋되면 3번 핀은 Low가 되고 방전 트랜지스터가 포화되어 7번 핀에 연결된 타이밍 커패시터를 접지로 단락합니다. 바이폴라 NE555 출력은 약 200 mA까지 소스·싱크할 수 있지만 High 레벨이 VCC보다 약 1.4~1.7 V 낮아(레일 투 레일이 아님) TTL이나 CMOS를 구동할 때 High 문턱을 확인해야 합니다. CMOS 버전(LMC555 등)은 거의 레일 투 레일로 스윙합니다. 7번 핀은 오픈 컬렉터 방전 단자로 전류를 흡수해 커패시터를 접지로 방전할 뿐, 전류를 공급하지 못하므로 논리 출력으로 취급하지 마세요.',
      },
    },
    {
      title: { zh: '④ 多谐振荡器：tH、tL、T、f、占空比与典型算例', en: '④ Astable multivibrator: tH, tL, T, f, duty cycle, and a worked exam example', ja: '④ 無安定マルチバイブレータ：tH、tL、T、f、デューティ比と計算例', ko: '④ 비안정 멀티바이브레이터: tH, tL, T, f, 듀티비와 계산 예제' },
      text: {
        zh: '标准接法：$R_A$ 接 VCC 与 7 脚，$R_B$ 接 7 脚与 6/2 脚，C 接 6/2 脚到地，4 脚接 VCC。充电时电流经 $R_A+R_B$ 把 C 从 $\\frac{1}{3}V_{CC}$ 充到 $\\frac{2}{3}V_{CC}$，输出为高，$t_H=(R_A+R_B)C\\ln2\\approx0.693(R_A+R_B)C$；随后 C 经 $R_B$ 和 7 脚放电管从 $\\frac{2}{3}V_{CC}$ 放到 $\\frac{1}{3}V_{CC}$，输出为低，$t_L=R_BC\\ln2\\approx0.693R_BC$。因此 $T=t_H+t_L\\approx0.693(R_A+2R_B)C\\approx0.7(R_A+2R_B)C$，$f\\approx\\frac{1.44}{(R_A+2R_B)C}$，占空比 $q=\\frac{R_A+R_B}{R_A+2R_B}$ 恒大于 50%。典型算例：$V_{CC}=5$ V，$R_A=15$ kΩ、$R_B=25$ kΩ、$C=0.033$ µF，则 $R_A+2R_B=65$ kΩ，$T\\approx0.693\\times65\\text{ kΩ}\\times0.033\\text{ µF}\\approx1.49$ ms（用 0.7 估算约 1.50 ms），$f\\approx670$ Hz，$q=\\frac{15+25}{65}\\approx61.5\\%$。',
        en: 'Standard wiring: $R_A$ from VCC to pin 7, $R_B$ from pin 7 to pins 6/2, C from pins 6/2 to ground, and pin 4 tied to VCC. During the high phase, current through $R_A+R_B$ charges C from $\\frac{1}{3}V_{CC}$ to $\\frac{2}{3}V_{CC}$, giving $t_H=(R_A+R_B)C\\ln2\\approx0.693(R_A+R_B)C$; C then discharges through $R_B$ and the pin 7 transistor from $\\frac{2}{3}V_{CC}$ down to $\\frac{1}{3}V_{CC}$, giving $t_L=R_BC\\ln2\\approx0.693R_BC$ while the output is low. Hence $T=t_H+t_L\\approx0.693(R_A+2R_B)C\\approx0.7(R_A+2R_B)C$, $f\\approx\\frac{1.44}{(R_A+2R_B)C}$, and the duty cycle $q=\\frac{R_A+R_B}{R_A+2R_B}$ is always above 50%. Worked exam example: with $V_{CC}=5$ V, $R_A=15$ kΩ, $R_B=25$ kΩ, and $C=0.033$ µF, $R_A+2R_B=65$ kΩ, so $T\\approx0.693\\times65\\text{ kΩ}\\times0.033\\text{ µF}\\approx1.49$ ms (about 1.50 ms using 0.7), $f\\approx670$ Hz, and $q=\\frac{15+25}{65}\\approx61.5\\%$.',
        ja: '標準接続は、$R_A$ を VCC–7 番ピン、$R_B$ を 7 番ピン–6/2 番ピン、C を 6/2 番ピン–グランドに接続し、4 番ピンを VCC につなぎます。充電時は $R_A+R_B$ を通る電流で C を $\\frac{1}{3}V_{CC}$ から $\\frac{2}{3}V_{CC}$ まで充電し、この間の出力は High で $t_H=(R_A+R_B)C\\ln2\\approx0.693(R_A+R_B)C$ です。次に C は $R_B$ と 7 番放電トランジスタを通って $\\frac{2}{3}V_{CC}$ から $\\frac{1}{3}V_{CC}$ まで放電し、出力は Low で $t_L=R_BC\\ln2\\approx0.693R_BC$ です。したがって $T=t_H+t_L\\approx0.693(R_A+2R_B)C\\approx0.7(R_A+2R_B)C$、$f\\approx\\frac{1.44}{(R_A+2R_B)C}$、デューティ比 $q=\\frac{R_A+R_B}{R_A+2R_B}$ は常に 50% を超えます。典型例：$V_{CC}=5$ V、$R_A=15$ kΩ、$R_B=25$ kΩ、$C=0.033$ µF のとき $R_A+2R_B=65$ kΩ なので、$T\\approx0.693\\times65\\text{ kΩ}\\times0.033\\text{ µF}\\approx1.49$ ms（0.7 の近似で約 1.50 ms）、$f\\approx670$ Hz、$q=\\frac{15+25}{65}\\approx61.5\\%$ です。',
        ko: '표준 배선은 $R_A$를 VCC–7번 핀, $R_B$를 7번 핀–6/2번 핀, C를 6/2번 핀–접지에 연결하고 4번 핀을 VCC에 연결합니다. 충전 시에는 $R_A+R_B$를 지나는 전류가 C를 $\\frac{1}{3}V_{CC}$에서 $\\frac{2}{3}V_{CC}$까지 충전하며 이 구간의 출력은 High이고 $t_H=(R_A+R_B)C\\ln2\\approx0.693(R_A+R_B)C$입니다. 이어서 C는 $R_B$와 7번 방전 트랜지스터를 거쳐 $\\frac{2}{3}V_{CC}$에서 $\\frac{1}{3}V_{CC}$까지 방전하며 출력은 Low이고 $t_L=R_BC\\ln2\\approx0.693R_BC$입니다. 따라서 $T=t_H+t_L\\approx0.693(R_A+2R_B)C\\approx0.7(R_A+2R_B)C$, $f\\approx\\frac{1.44}{(R_A+2R_B)C}$이며 듀티비 $q=\\frac{R_A+R_B}{R_A+2R_B}$는 항상 50%보다 큽니다. 대표 예제 예: $V_{CC}=5$ V, $R_A=15$ kΩ, $R_B=25$ kΩ, $C=0.033$ µF이면 $R_A+2R_B=65$ kΩ이므로 $T\\approx0.693\\times65\\text{ kΩ}\\times0.033\\text{ µF}\\approx1.49$ ms(0.7 근사로 약 1.50 ms), $f\\approx670$ Hz, $q=\\frac{15+25}{65}\\approx61.5\\%$입니다.',
      },
    },
    {
      title: { zh: '⑤ 单稳态触发器：tw≈1.1RC 的推导与设计', en: '⑤ Monostable one-shot: deriving tw≈1.1RC and designing with it', ja: '⑤ 単安定マルチバイブレータ：tw≈1.1RC の導出と設計', ko: '⑤ 단안정 멀티바이브레이터: tw≈1.1RC 유도와 설계' },
      text: {
        zh: '单稳态接法：R 接 VCC 与 7 脚，7 脚与 6 脚相连，C 接 6 脚到地，2 脚输入低于 $\\frac{1}{3}V_{CC}$ 的负触发脉冲。稳态时 3 脚为低、7 脚放电管导通、电容电压约为 0；触发使锁存器置位，3 脚变高、放电管截止，C 经 R 从 0 向 VCC 充电，当 $v_C$ 升到 $\\frac{2}{3}V_{CC}$ 时 C1 使锁存器复位，输出回到低电平、C 经 7 脚迅速放电。由 $V_{CC}(1-e^{-t_w/RC})=\\frac{2}{3}V_{CC}$ 得 $t_w=RC\\ln3\\approx1.0986RC\\approx1.1RC$，只由外接 R、C 决定，与触发脉冲幅度和宽度无关（前提是触发负脉冲比 $t_w$ 窄并及时撤回）。设计例：要得到 20 ms 脉宽，取 $C=0.22$ µF，则 $R\\approx\\frac{20\\text{ ms}}{1.1\\times0.22\\text{ µF}}\\approx82.6$ kΩ，选标准值 82 kΩ 得 $t_w\\approx19.8$ ms；若触发一直保持低电平，输出会被延长，触发结束后还要留出恢复时间才能再次触发。',
        en: 'Monostable wiring: R from VCC to pin 7, pin 7 connected to pin 6, C from pin 6 to ground, and a negative trigger pulse below $\\frac{1}{3}V_{CC}$ applied to pin 2. In the stable state, output 3 is low, the pin 7 transistor is on, and the capacitor sits near 0 V; a trigger sets the latch, drives output 3 high, and turns the discharge transistor off, so C charges through R toward VCC. When $v_C$ reaches $\\frac{2}{3}V_{CC}$, C1 resets the latch, output returns low, and C rapidly discharges through pin 7. Solving $V_{CC}(1-e^{-t_w/RC})=\\frac{2}{3}V_{CC}$ gives $t_w=RC\\ln3\\approx1.0986RC\\approx1.1RC$, set only by R and C and independent of trigger amplitude and width (provided the negative trigger pulse is shorter than $t_w$ and returns high promptly). Design example: for a 20 ms pulse with $C=0.22$ µF, $R\\approx\\frac{20\\text{ ms}}{1.1\\times0.22\\text{ µF}}\\approx82.6$ kΩ, so the standard 82 kΩ gives $t_w\\approx19.8$ ms; holding the trigger low extends the pulse, and a recovery time is needed before the next trigger.',
        ja: '単安定接続では、R を VCC–7 番ピン、7 番ピンと 6 番ピンを接続、C を 6 番ピン–グランドに付け、2 番ピンへ $\\frac{1}{3}V_{CC}$ 未満の負トリガパルスを加えます。安定状態では 3 番出力は Low、7 番放電トランジスタはオン、コンデンサ電圧はほぼ 0 V です。トリガでラッチがセットされると 3 番出力が High、放電トランジスタがオフになり、C は R を通って VCC に向かって充電されます。$v_C$ が $\\frac{2}{3}V_{CC}$ に達すると C1 がラッチをリセットし、出力は Low に戻り、C は 7 番ピンを通って速やかに放電されます。$V_{CC}(1-e^{-t_w/RC})=\\frac{2}{3}V_{CC}$ を解くと $t_w=RC\\ln3\\approx1.0986RC\\approx1.1RC$ となり、外付け R、C だけで決まり、トリガの振幅や幅には依存しません（負トリガパルスが $t_w$ より短く、速やかに戻る場合）。設計例：20 ms のパルスを $C=0.22$ µF で作るなら $R\\approx\\frac{20\\text{ ms}}{1.1\\times0.22\\text{ µF}}\\approx82.6$ kΩ で、標準値 82 kΩ を使えば $t_w\\approx19.8$ ms です。トリガを Low のまま保持すると出力は延長され、次のトリガまでに回復時間が必要です。',
        ko: '단안정 배선은 R을 VCC–7번 핀, 7번 핀과 6번 핀을 연결, C를 6번 핀–접지에 두고, 2번 핀에 $\\frac{1}{3}V_{CC}$ 아래의 음의 트리거 펄스를 넣습니다. 안정 상태에서는 3번 출력이 Low, 7번 방전 트랜지스터가 온, 커패시터 전압은 거의 0 V입니다. 트리거로 래치가 세트되면 3번 출력이 High가 되고 방전 트랜지스터가 오프되어 C가 R을 통해 VCC를 향해 충전됩니다. $v_C$가 $\\frac{2}{3}V_{CC}$에 이르면 C1이 래치를 리셋해 출력이 Low로 돌아가고 C는 7번 핀을 통해 빠르게 방전됩니다. $V_{CC}(1-e^{-t_w/RC})=\\frac{2}{3}V_{CC}$를 풀면 $t_w=RC\\ln3\\approx1.0986RC\\approx1.1RC$로, 외부 R, C만으로 정해지고 트리거의 진폭과 폭에는 무관합니다(음의 트리거 펄스가 $t_w$보다 짧고 빨리 복귀한다는 조건). 설계 예: 20 ms 펄스를 $C=0.22$ µF로 만들려면 $R\\approx\\frac{20\\text{ ms}}{1.1\\times0.22\\text{ µF}}\\approx82.6$ kΩ이므로 표준값 82 kΩ을 쓰면 $t_w\\approx19.8$ ms입니다. 트리거를 Low로 계속 붙들면 출력이 길어지며, 다음 트리거 전에 회복 시간이 필요합니다.',
      },
    },
    {
      title: { zh: '⑥ 施密特触发器整形与 5 脚控制：阈值还能怎么变', en: '⑥ Schmitt-trigger shaping and pin 5 control: moving the thresholds', ja: '⑥ シュミットトリガ整形と 5 番ピン制御：閾値を変える方法', ko: '⑥ 슈미트 트리거 정형과 5번 핀 제어: 문턱을 바꾸는 방법' },
      text: {
        zh: '把 2 脚和 6 脚并接作为输入 $v_I$，4、8 脚接 VCC，1 脚接地，3 脚输出，7 脚悬空，就得到反相施密特触发器：当 $v_I$ 升过 $V_{T+}=\\frac{2}{3}V_{CC}$ 时输出由高变低，当 $v_I$ 降过 $V_{T-}=\\frac{1}{3}V_{CC}$ 时输出由低变高，回差 $\\Delta V_T=\\frac{1}{3}V_{CC}$ 能抑制噪声并把正弦波、三角波整形成方波，也用于电平检测和按键去抖。若在 5 脚加控制电压 $V_{IC}$，两个阈值变为 $V_{IC}$ 和 $V_{IC}/2$，于是改变 $V_{IC}$ 就能改变多谐振荡器的频率或比较阈值，可实现简易压控振荡（VCO）与脉冲调制。实际接线还要做到：4 脚不用时接 VCC、5 脚经 0.01 µF 接地、8 脚就近用 0.1 µF 去耦；双极型 555 的电源范围通常为 4.5–16 V。',
        en: 'Tie pins 2 and 6 together as the input $v_I$, connect pins 4 and 8 to VCC and pin 1 to ground, take the output at pin 3, and leave pin 7 open: this is an inverting Schmitt trigger. When $v_I$ rises above $V_{T+}=\\frac{2}{3}V_{CC}$ the output goes from high to low, and when $v_I$ falls below $V_{T-}=\\frac{1}{3}V_{CC}$ it goes from low to high; the hysteresis $\\Delta V_T=\\frac{1}{3}V_{CC}$ rejects noise, turns sine and triangle waves into square waves, and supports level detection and button debouncing. Applying a control voltage $V_{IC}$ to pin 5 moves the thresholds to $V_{IC}$ and $V_{IC}/2$, so varying $V_{IC}$ changes the astable frequency or comparison threshold and enables simple voltage-controlled oscillation (VCO) and pulse modulation. In real wiring, also tie pin 4 to VCC when unused, bypass pin 5 to ground through 0.01 µF, decouple pin 8 with 0.1 µF nearby, and respect the bipolar 555 supply range of typically 4.5–16 V.',
        ja: '2 番ピンと 6 番ピンを並接して入力 $v_I$ とし、4、8 番ピンを VCC、1 番ピンをグランドへ、3 番ピンから出力を取り、7 番ピンは開放すると、反転シュミットトリガになります。$v_I$ が $V_{T+}=\\frac{2}{3}V_{CC}$ を超えて上がると出力は High から Low へ、$V_{T-}=\\frac{1}{3}V_{CC}$ を下回って下がると Low から High へ変わります。ヒステリシス $\\Delta V_T=\\frac{1}{3}V_{CC}$ が雑音を抑え、正弦波や三角波を方形波に整形し、レベル検出やボタンのチャタリング防止にも使えます。5 番ピンに制御電圧 $V_{IC}$ を加えると閾値は $V_{IC}$ と $V_{IC}/2$ に変わるので、$V_{IC}$ を変えて無安定回路の周波数や比較閾値を制御でき、簡易な電圧制御発振器（VCO）やパルス変調が作れます。実際の配線では、未使用の 4 番ピンを VCC へ、5 番ピンを 0.01 µF でグランドへ、8 番ピンの近くに 0.1 µF のデカップリングを入れ、バイポーラ型 555 の電源範囲（通常 4.5〜16 V）を守ります。',
        ko: '2번 핀과 6번 핀을 묶어 입력 $v_I$로 하고 4, 8번 핀을 VCC, 1번 핀을 접지에 연결하며 3번 핀에서 출력을 얻고 7번 핀은 열어 두면 반전 슈미트 트리거가 됩니다. $v_I$가 $V_{T+}=\\frac{2}{3}V_{CC}$ 위로 올라가면 출력이 High에서 Low로, $V_{T-}=\\frac{1}{3}V_{CC}$ 아래로 내려가면 Low에서 High로 바뀝니다. 히스테리시스 $\\Delta V_T=\\frac{1}{3}V_{CC}$가 잡음을 억제하고 정현파·삼각파를 구형파로 정형하며 레벨 검출과 버튼 채터링 방지에도 쓰입니다. 5번 핀에 제어 전압 $V_{IC}$를 가하면 문턱이 $V_{IC}$와 $V_{IC}/2$로 옮겨지므로 $V_{IC}$를 바꿔 비안정 회로의 주파수나 비교 문턱을 조절할 수 있어 간단한 전압 제어 발진기(VCO)와 펄스 변조를 만들 수 있습니다. 실제 배선에서는 안 쓰는 4번 핀을 VCC에, 5번 핀을 0.01 µF으로 접지에, 8번 핀 근처에 0.1 µF 디커플링을 두고, 바이폴라 555의 전원 범위(보통 4.5~16 V)를 지켜야 합니다.',
      },
    },
  ],
  pins: [
    {
      name: '1',
      role: {
        zh: '地 GND：内部三个 5 kΩ 分压链和所有电路的 0 V 参考点。',
        en: 'Ground GND: 0 V reference for the internal 5 kΩ divider chain and all circuitry.',
        ja: 'グランド GND：内部の 5 kΩ 分圧チェーンと全回路の 0 V 基準です。',
        ko: '접지 GND: 내부 5 kΩ 분압 체인과 모든 회로의 0 V 기준입니다.',
      },
    },
    {
      name: '2',
      role: {
        zh: '触发 TRIG（低有效）：比较器 C2 的反相输入端；当 2 脚电压低于 1/3 VCC（或 VIC/2）时使 SR 锁存器置位，3 脚输出高、7 脚放电管截止。触发脉冲需比定时脉宽窄并及时撤除。',
        en: 'Trigger TRIG (active low): inverting input of comparator C2; when pin 2 falls below 1/3 VCC (or VIC/2), it sets the SR latch so output 3 goes high and the pin 7 discharge transistor turns off. Keep trigger pulses shorter than the timing interval and remove them promptly.',
        ja: 'トリガ TRIG（Low アクティブ）：コンパレータ C2 の反転入力です。2 番ピンが 1/3 VCC（または VIC/2）を下回ると SR ラッチをセットし、3 番出力を High、7 番放電トランジスタをオフにします。トリガパルスはタイミング幅より短くし、速やかに戻します。',
        ko: '트리거 TRIG(액티브 로우): 비교기 C2의 반전 입력입니다. 2번 핀이 1/3 VCC(또는 VIC/2) 아래로 내려가면 SR 래치를 세트해 3번 출력을 High로, 7번 방전 트랜지스터를 오프로 만듭니다. 트리거 펄스는 타이밍 폭보다 짧게 하고 빨리 되돌려야 합니다.',
      },
    },
    {
      name: '3',
      role: {
        zh: '输出 OUT：经输出缓冲驱动，可拉/灌约 200 mA；锁存器置位时为高、复位时为低。双极型 555 的高电平约 $V_{CC}-1.5$ V，并非轨到轨，接 TTL/CMOS 时需核对电平。',
        en: 'Output OUT: driven through an output buffer, sourcing or sinking up to about 200 mA; high when the latch is set, low when reset. In a bipolar 555 the high level is roughly $V_{CC}-1.5$ V rather than rail-to-rail, so check logic levels when interfacing TTL/CMOS.',
        ja: '出力 OUT：出力バッファ経由で約 200 mA までソース・シンクできます。ラッチがセットされると High、リセットされると Low です。バイポーラ 555 の High レベルは約 $V_{CC}-1.5$ V で、レール・ツー・レールではないため、TTL/CMOS と接続するときはレベルを確認します。',
        ko: '출력 OUT: 출력 버퍼를 통해 약 200 mA까지 소스·싱크할 수 있습니다. 래치가 세트되면 High, 리셋되면 Low입니다. 바이폴라 555의 High 레벨은 약 $V_{CC}-1.5$ V로 레일 투 레일이 아니므로 TTL/CMOS와 연결할 때 레벨을 확인하세요.',
      },
    },
    {
      name: '4',
      role: {
        zh: '复位 RESET（RD′，低有效，最高优先级）：为低时立即强制 3 脚输出低、7 脚放电管导通，不受 2、6 脚影响。不用时必须接 VCC，绝对不能悬空，否则噪声会随机复位。',
        en: 'Reset RESET (RD′, active low, highest priority): pulling it low immediately forces output 3 low and the pin 7 discharge transistor on, overriding pins 2 and 6. When unused, tie it to VCC — never leave it floating, or noise will reset the timer randomly.',
        ja: 'リセット RESET（RD′、Low アクティブ、最優先）：Low にすると 2、6 番ピンに関係なく直ちに 3 番出力を Low、7 番放電トランジスタをオンにします。未使用時は必ず VCC へ接続し、浮かせてはいけません。雑音で勝手にリセットされます。',
        ko: '리셋 RESET(RD′, 액티브 로우, 최우선): Low로 내리면 2, 6번 핀과 무관하게 즉시 3번 출력을 Low로, 7번 방전 트랜지스터를 온으로 만듭니다. 안 쓸 때는 반드시 VCC에 연결하고 절대 띄워 두면 안 됩니다. 잡음으로 제멋대로 리셋됩니다.',
      },
    },
    {
      name: '5',
      role: {
        zh: '控制电压 CONT：内部 2/3 VCC 分压点引出端；外加电压 VIC 时上阈值变为 VIC、下阈值自动变为 VIC/2，可用来调频、调占空比或做 PWM。不用时经 0.01 µF 电容接地，防止噪声干扰阈值。',
        en: 'Control voltage CONT: brings out the internal 2/3 VCC tap; applying VIC makes the upper threshold VIC and the lower threshold VIC/2, which allows frequency, duty-cycle, or PWM control. When unused, bypass it to ground with 0.01 µF so noise cannot disturb the thresholds.',
        ja: '制御電圧 CONT：内部 2/3 VCC 分圧点を取り出した端子です。VIC を加えると上側閾値が VIC、下側閾値が自動的に VIC/2 になり、周波数・デューティ比の制御や PWM に使えます。未使用時は 0.01 µF でグランドへバイパスし、雑音で閾値が乱れないようにします。',
        ko: '제어 전압 CONT: 내부 2/3 VCC 분압점을 밖으로 낸 단자입니다. VIC를 가하면 상위 문턱은 VIC, 하위 문턱은 자동으로 VIC/2가 되어 주파수·듀티비 제어나 PWM에 쓸 수 있습니다. 안 쓸 때는 0.01 µF로 접지에 바이패스해 잡음이 문턱을 흔들지 못하게 합니다.',
      },
    },
    {
      name: '6',
      role: {
        zh: '阈值 THRES：比较器 C1 的输入端；当 6 脚电压高于 2/3 VCC（或 VIC）时使锁存器复位，3 脚变低、7 脚放电管导通。多谐和单稳电路中它接定时电容电压。',
        en: 'Threshold THRES: input of comparator C1; when pin 6 rises above 2/3 VCC (or VIC), it resets the latch, driving output 3 low and turning on the pin 7 discharge transistor. In astable and monostable circuits it senses the timing-capacitor voltage.',
        ja: '閾値 THRES：コンパレータ C1 の入力です。6 番ピンが 2/3 VCC（または VIC）を超えるとラッチをリセットし、3 番出力を Low、7 番放電トランジスタをオンにします。無安定・単安定回路ではタイミングコンデンサの電圧を検出します。',
        ko: '문턱 THRES: 비교기 C1의 입력입니다. 6번 핀이 2/3 VCC(또는 VIC) 위로 올라가면 래치를 리셋해 3번 출력을 Low로, 7번 방전 트랜지스터를 온으로 만듭니다. 비안정·단안정 회로에서는 타이밍 커패시터 전압을 감지합니다.',
      },
    },
    {
      name: '7',
      role: {
        zh: '放电 DISCH：集电极开路放电三极管；3 脚为低时导通，把 7 脚外接的定时电容短路到地。只能吸收电流，不能向外供流，不要把它当作输出端或灌入过大的放电电流。',
        en: 'Discharge DISCH: open-collector discharge transistor; it turns on when output 3 is low, shorting the external timing capacitor at pin 7 to ground. It only sinks current and never sources, so do not treat it as an output or dump excessive discharge current into it.',
        ja: '放電 DISCH：コレクタ開放形の放電トランジスタです。3 番出力が Low のときオンになり、7 番ピンに付けたタイミングコンデンサをグランドへ短絡します。電流を吸い込むだけで供給はできないため、出力端子とみなしたり過大な放電電流を流したりしないでください。',
        ko: '방전 DISCH: 오픈 컬렉터 방전 트랜지스터입니다. 3번 출력이 Low일 때 온이 되어 7번 핀에 연결된 타이밍 커패시터를 접지로 단락합니다. 전류를 흡수만 하고 공급하지 못하므로 출력 단자로 취급하거나 과도한 방전 전류를 흘리지 마세요.',
      },
    },
    {
      name: '8',
      role: {
        zh: '电源 VCC：正电源；双极型 NE555 典型工作范围为 4.5–16 V（CMOS 版本约 1.5–15 V）。8 脚就近接 0.1 µF 去耦电容到地，避免开关瞬间拉低电源。',
        en: 'Supply VCC: positive supply; a bipolar NE555 typically runs from 4.5–16 V (CMOS versions about 1.5–15 V). Put a 0.1 µF decoupling capacitor from pin 8 to ground nearby to prevent switching transients from disturbing the rail.',
        ja: '電源 VCC：正電源です。バイポーラ型 NE555 は通常 4.5〜16 V（CMOS 版は約 1.5〜15 V）で動作します。スイッチング過渡で電源が乱れないよう、8 番ピンの近くに 0.1 µF のデカップリングコンデンサをグランドへ入れます。',
        ko: '전원 VCC: 양전원입니다. 바이폴라 NE555는 보통 4.5~16 V(CMOS 버전은 약 1.5~15 V)에서 동작합니다. 스위칭 과도 현상으로 전원이 흔들리지 않도록 8번 핀 가까이에 0.1 µF 디커플링 커패시터를 접지로 달세요.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '电源电压 VCC', en: 'Supply voltage VCC', ja: '電源電圧 VCC', ko: '전원 전압 VCC' },
      value: { zh: '双极型 NE555 为 4.5–16 V（典型 5 V 或 12 V）；CMOS 版本约 1.5–15 V', en: '4.5–16 V for bipolar NE555 (typically 5 V or 12 V); about 1.5–15 V for CMOS versions', ja: 'バイポーラ型 NE555 は 4.5〜16 V（典型 5 V または 12 V）、CMOS 版は約 1.5〜15 V', ko: '바이폴라 NE555는 4.5~16 V(보통 5 V 또는 12 V), CMOS 버전은 약 1.5~15 V' },
    },
    {
      label: { zh: '输出电流能力', en: 'Output current capability', ja: '出力電流能力', ko: '출력 전류 능력' },
      value: { zh: '最大约 200 mA（拉/灌）；双极型高电平约 $V_{CC}-1.5$ V', en: 'Up to about 200 mA source/sink; bipolar high level about $V_{CC}-1.5$ V', ja: '最大約 200 mA（ソース／シンク）、バイポーラ型の High レベルは約 $V_{CC}-1.5$ V', ko: '최대 약 200 mA(소스/싱크), 바이폴라 High 레벨 약 $V_{CC}-1.5$ V' },
    },
    {
      label: { zh: '比较阈值', en: 'Comparator thresholds', ja: 'コンパレータ閾値', ko: '비교기 문턱' },
      value: { zh: '2/3 VCC 与 1/3 VCC；5 脚加 VIC 时为 VIC 与 VIC/2；回差 1/3 VCC', en: '2/3 VCC and 1/3 VCC; with VIC on pin 5 they become VIC and VIC/2; hysteresis 1/3 VCC', ja: '2/3 VCC と 1/3 VCC。5 番ピンに VIC を加えると VIC と VIC/2、ヒステリシスは 1/3 VCC', ko: '2/3 VCC와 1/3 VCC, 5번 핀에 VIC를 가하면 VIC와 VIC/2, 히스테리시스 1/3 VCC' },
    },
    {
      label: { zh: '定时范围', en: 'Timing range', ja: 'タイミング範囲', ko: '타이밍 범위' },
      value: { zh: '由外接 R、C 决定，约几 µs 到数小时（受电容漏电与取值限制）', en: 'Set by external R and C, from a few µs to hours (limited by capacitor leakage and practical values)', ja: '外付け R、C で決まり、数 µs から数時間まで（コンデンサの漏れと現実的な定数に制限）', ko: '외부 R, C로 결정되며 몇 µs에서 수시간까지(커패시터 누설과 실제 값에 의해 제한)' },
    },
    {
      label: { zh: '定时精度与温漂', en: 'Timing accuracy and temperature drift', ja: 'タイミング精度と温度ドリフト', ko: '타이밍 정밀도와 온도 드리프트' },
      value: { zh: '主要取决于外接 R、C（常见 1%–5%）；芯片内部温漂约 50 ppm/°C', en: 'Dominated by external R and C (commonly 1%–5%); internal temperature drift about 50 ppm/°C', ja: '主に外付け R、C で決まる（通常 1%〜5%）。内部の温度ドリフトは約 50 ppm/°C', ko: '주로 외부 R, C가 좌우(보통 1%~5%), 내부 온도 드리프트 약 50 ppm/°C' },
    },
    {
      label: { zh: '静态电流', en: 'Quiescent current', ja: '静止電流', ko: '대기 전류' },
      value: { zh: '双极型约 3–6 mA（空载，随型号与电压变化）；CMOS 版本约百 µA 级', en: 'About 3–6 mA for bipolar parts (no load, varies with part and voltage); hundreds of µA for CMOS versions', ja: 'バイポーラ型は約 3〜6 mA（無負荷、品種と電圧で変動）、CMOS 版は数百 µA 程度', ko: '바이폴라형은 약 3~6 mA(무부하, 품종·전압에 따라 변동), CMOS 버전은 수백 µA 수준' },
    },
  ],
  formulas: [
    {
      title: { zh: '多谐振荡器高电平时间', en: 'Astable high time', ja: '無安定回路の High 時間', ko: '비안정 회로의 High 시간' },
      tex: String.raw`t_H=\ln 2\,(R_A+R_B)C\approx 0.693(R_A+R_B)C`,
      note: { zh: '充电电流经 $R_A+R_B$，电容从 $V_{CC}/3$ 充到 $2V_{CC}/3$；此间 3 脚为高、7 脚放电管截止。', en: 'Charging flows through $R_A+R_B$ and raises the capacitor from $V_{CC}/3$ to $2V_{CC}/3$; output 3 is high and the pin 7 discharge transistor is off during this time.', ja: '充電は $R_A+R_B$ を通り、コンデンサを $V_{CC}/3$ から $2V_{CC}/3$ まで上げます。この間 3 番出力は High で、7 番放電トランジスタはオフです。', ko: '충전은 $R_A+R_B$를 통해 이뤄지며 커패시터를 $V_{CC}/3$에서 $2V_{CC}/3$까지 올립니다. 이 구간에 3번 출력은 High이고 7번 방전 트랜지스터는 오프입니다.' },
    },
    {
      title: { zh: '多谐振荡器低电平时间', en: 'Astable low time', ja: '無安定回路の Low 時間', ko: '비안정 회로의 Low 시간' },
      tex: String.raw`t_L=\ln 2\,R_BC\approx 0.693\,R_BC`,
      note: { zh: '放电只经 $R_B$ 和 7 脚放电管，电容从 $2V_{CC}/3$ 放到 $V_{CC}/3$；此间 3 脚为低。', en: 'Discharge flows only through $R_B$ and the pin 7 transistor, taking the capacitor from $2V_{CC}/3$ down to $V_{CC}/3$; output 3 is low during this time.', ja: '放電は $R_B$ と 7 番放電トランジスタだけを通り、コンデンサを $2V_{CC}/3$ から $V_{CC}/3$ まで下げます。この間 3 番出力は Low です。', ko: '방전은 $R_B$와 7번 방전 트랜지스터만을 통해 이뤄져 커패시터를 $2V_{CC}/3$에서 $V_{CC}/3$까지 내립니다. 이 구간에 3번 출력은 Low입니다.' },
    },
    {
      title: { zh: '多谐振荡器周期与频率', en: 'Astable period and frequency', ja: '無安定回路の周期と周波数', ko: '비안정 회로의 주기와 주파수' },
      tex: String.raw`T=t_H+t_L\approx 0.693\,(R_A+2R_B)C\approx 0.7\,(R_A+2R_B)C \qquad f\approx\frac{1.44}{(R_A+2R_B)C}`,
      note: { zh: '$R_B$ 在周期中出现两次；0.7 是考试常用近似，精确系数为 $\\ln2\\approx0.693$；$f$ 式的 1.44 来自 $1/\\ln2\\approx1.443$。', en: '$R_B$ appears twice in the period; 0.7 is the usual exam approximation to $\\ln2\\approx0.693$, and 1.44 in the frequency formula comes from $1/\\ln2\\approx1.443$.', ja: '$R_B$ は周期に 2 回現れます。0.7 は試験でよく使う $\\ln2\\approx0.693$ の近似で、周波数式の 1.44 は $1/\\ln2\\approx1.443$ から来ています。', ko: '$R_B$는 주기에 두 번 나타납니다. 0.7은 시험에서 자주 쓰는 $\\ln2\\approx0.693$ 근사이고, 주파수 식의 1.44는 $1/\\ln2\\approx1.443$에서 나옵니다.' },
    },
    {
      title: { zh: '占空比（标准多谐接法）', en: 'Duty cycle (standard astable)', ja: 'デューティ比（標準無安定接続）', ko: '듀티비(표준 비안정 배선)' },
      tex: String.raw`q=\frac{t_H}{T}=\frac{R_A+R_B}{R_A+2R_B}>50\%`,
      note: { zh: '标准接法占空比恒大于 50%；若需 ≤50%，可在 $R_B$ 两端并接二极管（充电时旁路 $R_B$）或采用充放电回路分开的改进电路。', en: 'The standard circuit always gives more than 50%; for ≤50%, add a diode across $R_B$ to bypass it while charging or use a modified circuit with separate charge and discharge paths.', ja: '標準接続では常に 50% を超えます。50% 以下にするには、$R_B$ にダイオードを並列に入れて充電時に $R_B$ をバイパスするか、充放電経路を分けた改良回路を使います。', ko: '표준 배선은 항상 50%를 넘습니다. 50% 이하가 필요하면 $R_B$ 양단에 다이오드를 병렬로 넣어 충전 시 $R_B$를 우회시키거나 충·방전 경로를 분리한 개량 회로를 씁니다.' },
    },
    {
      title: { zh: '单稳态输出脉宽', en: 'Monostable output pulse width', ja: '単安定出力パルス幅', ko: '단안정 출력 펄스 폭' },
      tex: String.raw`t_w=RC\ln 3\approx 1.1RC`,
      note: { zh: '单稳态：电容从 0 充到 $2V_{CC}/3$，$\\ln3\\approx1.0986$；只由外接 R、C 决定，触发脉冲需窄于 $t_w$ 并及时撤回。', en: 'Monostable: the capacitor charges from 0 to $2V_{CC}/3$ and $\\ln3\\approx1.0986$; the width depends only on external R and C, and the trigger pulse must be shorter than $t_w$ and released promptly.', ja: '単安定：コンデンサを 0 から $2V_{CC}/3$ まで充電し、$\\ln3\\approx1.0986$ です。幅は外付け R、C だけで決まり、トリガパルスは $t_w$ より短くし、速やかに戻す必要があります。', ko: '단안정: 커패시터를 0에서 $2V_{CC}/3$까지 충전하며 $\\ln3\\approx1.0986$입니다. 폭은 외부 R, C만으로 정해지고, 트리거 펄스는 $t_w$보다 짧고 빨리 해제되어야 합니다.' },
    },
  ],
  applications: [
    {
      title: { zh: '方波时钟、音频与 LED 闪烁', en: 'Square-wave clocks, audio tones, and LED flashers', ja: '方形波クロック・音源・LED 点滅', ko: '구형파 클록, 오디오 음원, LED 점멸' },
      text: {
        zh: '多谐振荡器无需输入就能连续输出方波，可用作简易时钟、蜂鸣器音频源或 LED 闪烁灯。例如按 $f\\approx\\frac{1.44}{(R_A+2R_B)C}$ 取 $R_A=10$ kΩ、$R_B=10$ kΩ、$C=0.1$ µF，得到约 480 Hz 音频；把 C 换成 10 µF，频率降到约 4.8 Hz，正好是肉眼可见的闪烁。',
        en: 'An astable multivibrator runs without any input and outputs a continuous square wave, making it a simple clock, buzzer tone source, or LED flasher. Using $f\\approx\\frac{1.44}{(R_A+2R_B)C}$, $R_A=10$ kΩ, $R_B=10$ kΩ, and $C=0.1$ µF give about 480 Hz for audio; swap C for 10 µF and the frequency drops to about 4.8 Hz, a visible blink rate.',
        ja: '無安定マルチバイブレータは入力なしで連続的に方形波を出せるので、簡易クロック、ブザーの音源、LED 点滅に使えます。$f\\approx\\frac{1.44}{(R_A+2R_B)C}$ に従い、$R_A=10$ kΩ、$R_B=10$ kΩ、$C=0.1$ µF なら約 480 Hz の音になります。C を 10 µF に替えると約 4.8 Hz まで下がり、目で見える点滅になります。',
        ko: '비안정 멀티바이브레이터는 입력 없이도 연속 구형파를 내므로 간단한 클록, 부저 음원, LED 점멸로 쓸 수 있습니다. $f\\approx\\frac{1.44}{(R_A+2R_B)C}$에 따라 $R_A=10$ kΩ, $R_B=10$ kΩ, $C=0.1$ µF이면 약 480 Hz 소리가 납니다. C를 10 µF로 바꾸면 약 4.8 Hz로 낮아져 눈으로 보이는 점멸이 됩니다.',
      },
    },
    {
      title: { zh: '单稳态延时、脉冲展宽与定时', en: 'Monostable delays, pulse stretching, and timing', ja: '単安定による遅延・パルス幅拡張・タイミング', ko: '단안정 지연, 펄스 확장, 타이밍' },
      text: {
        zh: '按键、光耦或比较器输出一个窄负脉冲触发单稳态，就能得到宽度 $t_w\\approx1.1RC$ 的固定脉冲，用于延时关灯、电磁阀定时、给慢速 ADC 提供足够转换时间，或把窄脉冲展宽到单片机能够可靠捕捉。',
        en: 'A narrow negative pulse from a button, optocoupler, or comparator triggers the monostable to produce a fixed pulse of width $t_w\\approx1.1RC$, useful for delayed light turn-off, valve timing, giving a slow ADC enough conversion time, or stretching a short pulse so a microcontroller can capture it reliably.',
        ja: 'ボタン、フォトカプラ、コンパレータからの細い負パルスで単安定をトリガすると、幅 $t_w\\approx1.1RC$ の一定パルスが得られます。照明の遅延消灯、電磁弁のタイミング、低速 ADC に十分な変換時間を与える、細いパルスをマイコンが確実に捕まえられるよう伸ばす、といった用途に使えます。',
        ko: '버튼, 포토커플러, 비교기의 좁은 음펄스로 단안정을 트리거하면 폭 $t_w\\approx1.1RC$의 일정한 펄스를 얻습니다. 조명 지연 소등, 전자밸브 타이밍, 느린 ADC에 충분한 변환 시간 제공, 좁은 펄스를 마이크로컨트롤러가 확실히 잡도록 늘리는 데 씁니다.',
      },
    },
    {
      title: { zh: '施密特整形、电平检测与按键去抖', en: 'Schmitt wave shaping, level detection, and debouncing', ja: 'シュミット整形・レベル検出・チャタリング防止', ko: '슈미트 정형, 레벨 검출, 채터링 방지' },
      text: {
        zh: '把 2、6 脚并接并利用 $\\frac{2}{3}V_{CC}$ 与 $\\frac{1}{3}V_{CC}$ 之间 $\\frac{1}{3}V_{CC}$ 的回差，可把正弦波、三角波或缓慢变化的传感器信号整形成干净方波，也能吸收机械按键抖动、抑制长线传输上的噪声后做电平检测。',
        en: 'Tying pins 2 and 6 together and using the $\\frac{1}{3}V_{CC}$ hysteresis between $\\frac{2}{3}V_{CC}$ and $\\frac{1}{3}V_{CC}$ turns sine, triangle, or slowly varying sensor signals into clean square waves, and also absorbs mechanical button bounce or rejects noise on long cables before level detection.',
        ja: '2 番ピンと 6 番ピンを並接し、$\\frac{2}{3}V_{CC}$ と $\\frac{1}{3}V_{CC}$ の間の $\\frac{1}{3}V_{CC}$ のヒステリシスを利用すると、正弦波・三角波・ゆっくり変化するセンサ信号をきれいな方形波に整形できます。機械式ボタンのチャタリングを吸収したり、長いケーブル上の雑音を抑えてレベル検出したりするのにも使えます。',
        ko: '2번 핀과 6번 핀을 묶고 $\\frac{2}{3}V_{CC}$와 $\\frac{1}{3}V_{CC}$ 사이의 $\\frac{1}{3}V_{CC}$ 히스테리시스를 이용하면 정현파, 삼각파, 천천히 변하는 센서 신호를 깨끗한 구형파로 정형할 수 있고, 기계식 버튼의 바운스를 흡수하거나 긴 케이블의 잡음을 억제한 뒤 레벨 검출을 할 수 있습니다.',
      },
    },
    {
      title: { zh: 'PWM 调光、电机调速与简易压控振荡', en: 'PWM dimming, motor speed control, and simple VCOs', ja: 'PWM 調光・モータ速度制御・簡易 VCO', ko: 'PWM 디밍, 모터 속도 제어, 간단한 VCO' },
      text: {
        zh: '在 5 脚输入控制电压或在充放电回路中加入二极管和电位器，可以改变比较阈值或充放电时间比，实现 LED 调光、直流电机调速和简易压控振荡器（VCO）；5 脚电压直接移动 2/3、1/3 阈值，因此也常用于脉冲宽度/频率调制和报警音调控制。',
        en: 'Applying a control voltage to pin 5 or adding diodes and a potentiometer to the charge/discharge paths shifts the thresholds or the charge-to-discharge ratio, enabling LED dimming, DC motor speed control, and simple voltage-controlled oscillators (VCOs); because pin 5 moves both the 2/3 and 1/3 thresholds directly, it is also used for pulse-width or frequency modulation and alarm-tone control.',
        ja: '5 番ピンに制御電圧を加えたり、充放電経路にダイオードと可変抵抗を入れたりすると、比較閾値や充放電時間比を変えられ、LED 調光、DC モータの速度制御、簡易な電圧制御発振器（VCO）が作れます。5 番ピンの電圧は 2/3、1/3 の閾値を直接動かすので、パルス幅・周波数変調や警報音の制御にも使われます。',
        ko: '5번 핀에 제어 전압을 가하거나 충·방전 경로에 다이오드와 가변저항을 넣으면 비교 문턱이나 충전 대 방전 시간비를 바꿀 수 있어 LED 디밍, DC 모터 속도 제어, 간단한 전압 제어 발진기(VCO)를 만들 수 있습니다. 5번 핀 전압은 2/3, 1/3 문턱을 직접 옮기므로 펄스 폭·주파수 변조와 경보음 제어에도 쓰입니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '4 脚悬空、5 脚不管', en: 'Leaving pin 4 floating or pin 5 unattended', ja: '4 番ピンを浮かせ、5 番ピンを放置する', ko: '4번 핀을 띄우고 5번 핀을 방치한다' },
      text: {
        zh: '4 脚是低有效复位，悬空时容易受噪声影响把输出随机拉低，不用时必须接 VCC；5 脚是内部 2/3 VCC 基准节点，不用时经 0.01 µF 电容接地，否则电源噪声会直接改变比较阈值，造成周期抖动。',
        en: 'Pin 4 is an active-low reset, so a floating pin picks up noise and randomly forces the output low — tie it to VCC when unused. Pin 5 is the internal 2/3 VCC reference node, so bypass it to ground through 0.01 µF when unused; otherwise supply noise directly moves the thresholds and jitters the period.',
        ja: '4 番ピンはアクティブ Low のリセットなので、浮かせておくと雑音を拾って出力を勝手に Low にします。未使用時は VCC へ接続します。5 番ピンは内部 2/3 VCC の基準ノードなので、未使用時は 0.01 µF でグランドへバイパスします。そうしないと電源雑音が閾値を直接揺らし、周期がジッタします。',
        ko: '4번 핀은 액티브 로우 리셋이라 띄워 두면 잡음을 타서 출력을 제멋대로 Low로 내립니다. 안 쓸 때는 VCC에 연결하세요. 5번 핀은 내부 2/3 VCC 기준 노드이므로 안 쓸 때 0.01 µF으로 접지에 바이패스해야 합니다. 그렇지 않으면 전원 잡음이 문턱을 직접 흔들어 주기가 지터됩니다.',
      },
    },
    {
      title: { zh: '把多谐周期写成 0.7(RA+RB)C，或以为占空比能 ≤50%', en: 'Writing 0.7(RA+RB)C for the period or expecting duty ≤50%', ja: '周期を 0.7(RA+RB)C と書く、デューティ比 50% 以下を期待する', ko: '주기를 0.7(RA+RB)C로 쓰거나 듀티비 50% 이하를 기대한다' },
      text: {
        zh: '标准多谐电路中 $R_B$ 既参与充电又参与放电，所以 $T\\approx0.7(R_A+2R_B)C$，只写一次 $R_B$ 是最常见错误；同时占空比 $q=(R_A+R_B)/(R_A+2R_B)$ 恒大于 50%。需要 50% 及以下占空比时，要在 $R_B$ 两端并接导向二极管或在充放电回路中加二极管分离路径。',
        en: 'In the standard astable, $R_B$ carries both the charging and discharging current, so $T\\approx0.7(R_A+2R_B)C$ — counting $R_B$ only once is the classic mistake. The duty cycle $q=(R_A+R_B)/(R_A+2R_B)$ is also always above 50%; to reach 50% or less, add a steering diode across $R_B$ or split the charge and discharge paths with diodes.',
        ja: '標準的な無安定回路では $R_B$ が充電にも放電にも関わるため、$T\\approx0.7(R_A+2R_B)C$ です。$R_B$ を 1 回しか入れないのが典型的な誤りです。またデューティ比 $q=(R_A+R_B)/(R_A+2R_B)$ は常に 50% を超えます。50% 以下にするには、$R_B$ に並列にステアリングダイオードを入れるか、充放電経路をダイオードで分けます。',
        ko: '표준 비안정 회로에서 $R_B$는 충전과 방전에 모두 관여하므로 $T\\approx0.7(R_A+2R_B)C$입니다. $R_B$를 한 번만 넣는 것이 대표적 실수입니다. 또한 듀티비 $q=(R_A+R_B)/(R_A+2R_B)$는 항상 50%를 넘습니다. 50% 이하로 만들려면 $R_B$ 양단에 스티어링 다이오드를 병렬로 넣거나 충·방전 경로를 다이오드로 분리하세요.',
      },
    },
    {
      title: { zh: '单稳态触发脉冲比 tw 宽或撤得太晚', en: 'A monostable trigger wider than tw or released too late', ja: '単安定のトリガパルスが tw より広い、戻しが遅い', ko: '단안정 트리거 펄스가 tw보다 길거나 너무 늦게 해제된다' },
      text: {
        zh: '单稳态的 $t_w\\approx1.1RC$ 成立前提是触发负脉冲窄于 $t_w$ 并尽快回到高电平；如果 2 脚一直被拉低，输出会保持高电平、脉宽被延长，或者在恢复期间再次触发导致定时不准。设计时让触发脉冲远小于 $t_w$，并留出电容经 7 脚放电的恢复时间。',
        en: 'The monostable formula $t_w\\approx1.1RC$ assumes the negative trigger pulse is shorter than $t_w$ and returns high promptly; if pin 2 is held low, the output stays high and the pulse stretches, or a re-trigger during recovery gives inaccurate timing. Make the trigger much shorter than $t_w$ and allow recovery time for the capacitor to discharge through pin 7.',
        ja: '単安定の $t_w\\approx1.1RC$ は、負トリガパルスが $t_w$ より短く、速やかに High へ戻ることが前提です。2 番ピンを Low のままにすると出力が High に保持されてパルスが延び、回復中に再トリガするとタイミングがずれます。トリガパルスは $t_w$ より十分短くし、コンデンサが 7 番ピンを通って放電する回復時間を確保します。',
        ko: '단안정의 $t_w\\approx1.1RC$는 음의 트리거 펄스가 $t_w$보다 짧고 빨리 High로 복귀한다는 전제에서 성립합니다. 2번 핀을 Low로 붙들면 출력이 High로 유지되어 펄스가 길어지고, 회복 중 재트리거하면 타이밍이 어긋납니다. 트리거 펄스를 $t_w$보다 훨씬 짧게 하고 커패시터가 7번 핀을 통해 방전할 회복 시간을 두세요.',
      },
    },
    {
      title: { zh: '定时电容选了大电解电容，忽略漏电与容差', en: 'Using a big electrolytic timing capacitor and ignoring leakage and tolerance', ja: 'タイミング用に大きな電解コンデンサを使い、漏れと許容差を無視する', ko: '타이밍 커패시터로 큰 전해 커패시터를 쓰고 누설과 허용차를 무시한다' },
      text: {
        zh: '定时精度主要由外接 R、C 决定，普通铝电解电容容差可达 ±20%、漏电流大且随温度变化，用作大定时电容会让实际 $t_w$ 或 $f$ 明显偏离计算值，甚至无法充电到 2/3 VCC。长延时优先选薄膜、C0G 陶瓷或低漏电电容，并用 1% 电阻；容量不要小于约 1 nF，以免引脚杂散电容影响定时。',
        en: 'Timing accuracy is set mainly by external R and C, and ordinary aluminum electrolytics can be ±20% with large, temperature-dependent leakage current; as a timing capacitor they make the real $t_w$ or $f$ miss the calculation badly, or even prevent charging to 2/3 VCC. For long delays prefer film, C0G ceramic, or low-leakage capacitors with 1% resistors, and keep C above roughly 1 nF so stray pin capacitance does not dominate.',
        ja: 'タイミング精度は主に外付け R、C で決まります。一般のアルミ電解コンデンサは ±20% の許容差と大きな温度依存の漏れ電流があり、タイミング用に使うと実際の $t_w$ や $f$ が計算値から大きくずれ、2/3 VCC まで充電できないことさえあります。長い遅延にはフィルム、C0G セラミック、低漏れコンデンサと 1% 抵抗を選び、容量はピンの浮遊容量に負けないよう約 1 nF 以上にします。',
        ko: '타이밍 정밀도는 주로 외부 R, C가 정합니다. 일반 알루미늄 전해 커패시터는 허용차가 ±20%에 이르고 누설 전류가 크며 온도에 따라 변하므로, 타이밍용으로 쓰면 실제 $t_w$나 $f$가 계산값에서 크게 벗어나고 심하면 2/3 VCC까지 충전되지 못합니다. 긴 지연에는 필름, C0G 세라믹, 저누설 커패시터와 1% 저항을 고르고, 핀 기생 커패시턴스에 묻히지 않도록 용량을 약 1 nF 이상으로 잡으세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '集成单稳态触发器 74121：外接定时电阻 R_ext 与电容 C_ext 时输出脉宽 $t_w\approx0.7R_{ext}C_{ext}$（常用 0.69–0.7 倍），同样用于定时、延时与脉冲整形；门电路也可组成单稳态和多谐振荡器，分析时抓住 RC 充放电与阈值翻转。',
      '功能表先看 4 脚：RD′=0 时输出低、7 脚放电导通；RD′=1 时阈值 6 脚（>2/3 VCC 复位）优先于触发 2 脚（<1/3 VCC 置位）；5 脚接 VIC 时阈值为 VIC 和 VIC/2。5 脚不用经 0.01 µF 接地，4 脚不用接高电平。',
      '多谐：$t_H\\approx0.7(R_A+R_B)C$、$t_L\\approx0.7R_BC$、$T\\approx0.7(R_A+2R_B)C$、$f\\approx1.44/[(R_A+2R_B)C]$、$q=(R_A+R_B)/(R_A+2R_B)>50\\%$；$R_B$ 在周期中出现两次。',
      '单稳：$t_w\\approx1.1RC$，只由 R、C 决定，与触发脉冲幅度和宽度无关，但触发负脉冲必须窄于 $t_w$ 并及时回到高电平；推导用 $V_{CC}(1-e^{-t/RC})=2V_{CC}/3$。',
      '施密特：2、6 脚并接作输入，$V_{T+}=\\frac{2}{3}V_{CC}$、$V_{T-}=\\frac{1}{3}V_{CC}$、$\\Delta V_T=\\frac{1}{3}V_{CC}$。典型例：$R_A=15$ kΩ、$R_B=25$ kΩ、$C=0.033$ µF → $T\\approx1.49$ ms（约 1.5 ms）、$f\\approx670$ Hz、$q=40/65\\approx61.5\\%$。',
    ],
    en: [
      'Integrated monostable 74121: with external timing resistor R_ext and capacitor C_ext the output pulse width is $t_w\approx0.7R_{ext}C_{ext}$ (about 0.69–0.7×), used for timing, delay and pulse shaping; logic gates can also form monostable and astable circuits — analyse them through RC charging/discharging and threshold crossings.',
      'Read the function table from pin 4 first: RD′=0 gives output low and discharge on; with RD′=1 the pin 6 threshold (>2/3 VCC resets) outranks the pin 2 trigger (<1/3 VCC sets); with VIC on pin 5 the thresholds are VIC and VIC/2. Bypass unused pin 5 with 0.01 µF and tie unused pin 4 high.',
      'Astable: $t_H\\approx0.7(R_A+R_B)C$, $t_L\\approx0.7R_BC$, $T\\approx0.7(R_A+2R_B)C$, $f\\approx1.44/[(R_A+2R_B)C]$, $q=(R_A+R_B)/(R_A+2R_B)>50\\%$; $R_B$ appears twice in the period.',
      'Monostable: $t_w\\approx1.1RC$, set only by R and C and independent of trigger amplitude and width, provided the negative trigger pulse is narrower than $t_w$ and returns high promptly; derive it from $V_{CC}(1-e^{-t/RC})=2V_{CC}/3$.',
      'Schmitt: tie pins 2 and 6 as the input, with $V_{T+}=\\frac{2}{3}V_{CC}$, $V_{T-}=\\frac{1}{3}V_{CC}$, and $\\Delta V_T=\\frac{1}{3}V_{CC}$. Exam example: $R_A=15$ kΩ, $R_B=25$ kΩ, $C=0.033$ µF gives $T\\approx1.49$ ms (about 1.5 ms), $f\\approx670$ Hz, and $q=40/65\\approx61.5\\%$.',
    ],
    ja: [
      '集積単安定マルチバイブレータ 74121：外付けのタイミング抵抗 R_ext とコンデンサ C_ext により出力パルス幅は $t_w\approx0.7R_{ext}C_{ext}$（約 0.69〜0.7 倍）となり、タイミング・遅延・パルス整形に使います。ゲート回路でも単安定・無安定マルチバイブレータを構成でき、RC 充放電としきい値交差で解析します。',
      '機能表は 4 番ピンから読む：RD′=0 なら出力 Low・7 番放電オン。RD′=1 では 6 番ピンの閾値（>2/3 VCC でリセット）が 2 番ピンのトリガ（<1/3 VCC でセット）より優先。5 番ピンに VIC を加えると閾値は VIC と VIC/2。未使用の 5 番は 0.01 µF で接地、4 番は High へ。',
      '無安定：$t_H\\approx0.7(R_A+R_B)C$、$t_L\\approx0.7R_BC$、$T\\approx0.7(R_A+2R_B)C$、$f\\approx1.44/[(R_A+2R_B)C]$、$q=(R_A+R_B)/(R_A+2R_B)>50\\%$。$R_B$ は周期に 2 回現れます。',
      '単安定：$t_w\\approx1.1RC$ は外付け R、C だけで決まり、トリガの振幅・幅には依存しません。ただし負トリガパルスは $t_w$ より短く、速やかに High へ戻すこと。導出は $V_{CC}(1-e^{-t/RC})=2V_{CC}/3$。',
      'シュミット：2、6 番を並接して入力とし、$V_{T+}=\\frac{2}{3}V_{CC}$、$V_{T-}=\\frac{1}{3}V_{CC}$、$\\Delta V_T=\\frac{1}{3}V_{CC}$。典型例：$R_A=15$ kΩ、$R_B=25$ kΩ、$C=0.033$ µF → $T\\approx1.49$ ms（約 1.5 ms）、$f\\approx670$ Hz、$q=40/65\\approx61.5\\%$。',
    ],
    ko: [
      '집적 단안정 멀티바이브레이터 74121: 외부 타이밍 저항 R_ext와 커패시터 C_ext를 쓰면 출력 펄스 폭이 $t_w\approx0.7R_{ext}C_{ext}$(약 0.69~0.7배)이며 타이밍, 지연, 펄스 정형에 쓰입니다. 논리 게이트로도 단안정·무안정 회로를 만들 수 있고 RC 충방전과 문턱 교차로 분석합니다.',
      '기능표는 4번 핀부터 읽습니다. RD′=0이면 출력 Low·7번 방전 온. RD′=1이면 6번 핀 문턱(>2/3 VCC에서 리셋)이 2번 핀 트리거(<1/3 VCC에서 세트)보다 우선합니다. 5번 핀에 VIC를 가하면 문턱은 VIC와 VIC/2입니다. 안 쓰는 5번은 0.01 µF로 접지, 4번은 High에 연결합니다.',
      '비안정: $t_H\\approx0.7(R_A+R_B)C$, $t_L\\approx0.7R_BC$, $T\\approx0.7(R_A+2R_B)C$, $f\\approx1.44/[(R_A+2R_B)C]$, $q=(R_A+R_B)/(R_A+2R_B)>50\\%$. $R_B$는 주기에 두 번 나타납니다.',
      '단안정: $t_w\\approx1.1RC$는 외부 R, C만으로 정해지고 트리거 진폭·폭에는 무관합니다. 단, 음의 트리거 펄스는 $t_w$보다 짧고 빨리 High로 돌아와야 합니다. 유도는 $V_{CC}(1-e^{-t/RC})=2V_{CC}/3$.',
      '슈미트: 2, 6번을 묶어 입력으로 쓰고 $V_{T+}=\\frac{2}{3}V_{CC}$, $V_{T-}=\\frac{1}{3}V_{CC}$, $\\Delta V_T=\\frac{1}{3}V_{CC}$입니다. 대표 예제: $R_A=15$ kΩ, $R_B=25$ kΩ, $C=0.033$ µF → $T\\approx1.49$ ms(약 1.5 ms), $f\\approx670$ Hz, $q=40/65\\approx61.5\\%$.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '在 555 多谐振荡器（$R_A$ 接 VCC 与 7 脚，$R_B$ 接 7 脚与 6/2 脚，C 接 6/2 脚到地）中，周期 T 的近似公式是？',
        en: 'In a standard 555 astable ($R_A$ from VCC to pin 7, $R_B$ from pin 7 to pins 6/2, C from pins 6/2 to ground), the approximate period T is:',
        ja: '555 の標準的な無安定回路（$R_A$ を VCC–7 番、$R_B$ を 7 番–6/2 番、C を 6/2 番–グランドに接続）で、周期 T の近似式は？',
        ko: '555 표준 비안정 회로($R_A$는 VCC–7번, $R_B$는 7번–6/2번, C는 6/2번–접지)에서 주기 T의 근사식은?',
      },
      options: {
        zh: ['$T\\approx0.7(R_A+R_B)C$', '$T\\approx0.7(R_A+2R_B)C$', '$T\\approx1.1(R_A+R_B)C$', '$T\\approx0.7R_BC$'],
        en: ['$T\\approx0.7(R_A+R_B)C$', '$T\\approx0.7(R_A+2R_B)C$', '$T\\approx1.1(R_A+R_B)C$', '$T\\approx0.7R_BC$'],
        ja: ['$T\\approx0.7(R_A+R_B)C$', '$T\\approx0.7(R_A+2R_B)C$', '$T\\approx1.1(R_A+R_B)C$', '$T\\approx0.7R_BC$'],
        ko: ['$T\\approx0.7(R_A+R_B)C$', '$T\\approx0.7(R_A+2R_B)C$', '$T\\approx1.1(R_A+R_B)C$', '$T\\approx0.7R_BC$'],
      },
      answer: 1,
      explain: {
        zh: '充电经 $R_A+R_B$、放电只经 $R_B$，所以 $T=t_H+t_L\\approx0.693(R_A+R_B)C+0.693R_BC\\approx0.7(R_A+2R_B)C$。例如 $R_A=R_B=10$ kΩ、$C=0.01$ µF 时 $T\\approx0.7\\times30\\text{ kΩ}\\times0.01\\text{ µF}=0.21$ ms（$f\\approx4.8$ kHz）。$0.7(R_A+R_B)C$ 漏掉了放电时间；$1.1RC$ 是单稳态公式；$0.7R_BC$ 只是低电平时间 $t_L$。',
        en: 'Charging flows through $R_A+R_B$ and discharging only through $R_B$, so $T=t_H+t_L\\approx0.693(R_A+R_B)C+0.693R_BC\\approx0.7(R_A+2R_B)C$. For example, $R_A=R_B=10$ kΩ and $C=0.01$ µF give $T\\approx0.7\\times30\\text{ kΩ}\\times0.01\\text{ µF}=0.21$ ms ($f\\approx4.8$ kHz). $0.7(R_A+R_B)C$ omits the discharge time; $1.1RC$ is the monostable formula; $0.7R_BC$ is only the low time $t_L$.',
        ja: '充電は $R_A+R_B$ を通り、放電は $R_B$ だけを通るので、$T=t_H+t_L\\approx0.693(R_A+R_B)C+0.693R_BC\\approx0.7(R_A+2R_B)C$ です。例えば $R_A=R_B=10$ kΩ、$C=0.01$ µF なら $T\\approx0.7\\times30\\text{ kΩ}\\times0.01\\text{ µF}=0.21$ ms（$f\\approx4.8$ kHz）です。$0.7(R_A+R_B)C$ は放電時間を落としており、$1.1RC$ は単安定の式、$0.7R_BC$ は Low 時間 $t_L$ だけです。',
        ko: '충전은 $R_A+R_B$를 통해, 방전은 $R_B$만을 통해 이뤄지므로 $T=t_H+t_L\\approx0.693(R_A+R_B)C+0.693R_BC\\approx0.7(R_A+2R_B)C$입니다. 예를 들어 $R_A=R_B=10$ kΩ, $C=0.01$ µF이면 $T\\approx0.7\\times30\\text{ kΩ}\\times0.01\\text{ µF}=0.21$ ms($f\\approx4.8$ kHz)입니다. $0.7(R_A+R_B)C$는 방전 시간을 빠뜨린 것이고, $1.1RC$는 단안정 공식이며, $0.7R_BC$는 Low 시간 $t_L$일 뿐입니다.',
      },
    },
    {
      question: {
        zh: '555 单稳态电路中 $R=100$ kΩ、$C=0.1$ µF，触发负脉冲足够窄，输出正脉冲宽度约为？',
        en: 'In a 555 monostable with $R=100$ kΩ and $C=0.1$ µF, and a sufficiently narrow negative trigger pulse, the output pulse width is about:',
        ja: '555 の単安定回路で $R=100$ kΩ、$C=0.1$ µF、負トリガパルスが十分に細いとき、出力パルス幅はおよそ？',
        ko: '555 단안정 회로에서 $R=100$ kΩ, $C=0.1$ µF이고 음의 트리거 펄스가 충분히 좁을 때 출력 펄스 폭은 약 얼마일까요?',
      },
      options: {
        zh: ['1.1 ms', '0.11 ms', '110 ms', '11 ms'],
        en: ['1.1 ms', '0.11 ms', '110 ms', '11 ms'],
        ja: ['1.1 ms', '0.11 ms', '110 ms', '11 ms'],
        ko: ['1.1 ms', '0.11 ms', '110 ms', '11 ms'],
      },
      answer: 3,
      explain: {
        zh: '$t_w\\approx1.1RC=1.1\\times100\\text{ kΩ}\\times0.1\\text{ µF}=1.1\\times10^5\\times10^{-7}\\text{ s}=11$ ms。1.1 ms 小 10 倍（把 0.1 µF 当成 0.01 µF）；0.11 ms 小 100 倍；110 ms 大 10 倍。若触发脉冲宽于 11 ms 且一直保持低电平，输出会被延长而不是正常结束。',
        en: '$t_w\\approx1.1RC=1.1\\times100\\text{ kΩ}\\times0.1\\text{ µF}=1.1\\times10^5\\times10^{-7}\\text{ s}=11$ ms. 1.1 ms is ten times too small (treating 0.1 µF as 0.01 µF); 0.11 ms is a hundred times too small; 110 ms is ten times too large. If the trigger stays low longer than 11 ms, the output is stretched instead of ending normally.',
        ja: '$t_w\\approx1.1RC=1.1\\times100\\text{ kΩ}\\times0.1\\text{ µF}=1.1\\times10^5\\times10^{-7}\\text{ s}=11$ ms です。1.1 ms は 10 倍小さい値（0.1 µF を 0.01 µF と誤解）、0.11 ms は 100 倍小さい値、110 ms は 10 倍大きい値です。トリガパルスが 11 ms より長く Low のままなら、出力は正常に終わらず延長されます。',
        ko: '$t_w\\approx1.1RC=1.1\\times100\\text{ kΩ}\\times0.1\\text{ µF}=1.1\\times10^5\\times10^{-7}\\text{ s}=11$ ms입니다. 1.1 ms는 10분의 1(0.1 µF을 0.01 µF으로 착각), 0.11 ms는 100분의 1, 110 ms는 10배 큰 값입니다. 트리거 펄스가 11 ms보다 길게 Low로 유지되면 출력은 정상적으로 끝나지 않고 길어집니다.',
      },
    },
    {
      question: {
        zh: '555 接成施密特触发器（2、6 脚并接作输入，VCC=9 V，5 脚经 0.01 µF 接地）。输入从 0 V 缓慢上升时输出由高变低、随后输入下降时输出由低变高的阈值分别约为？',
        en: 'A 555 is wired as a Schmitt trigger (pins 2 and 6 tied as the input, VCC = 9 V, pin 5 bypassed with 0.01 µF). As the input slowly rises from 0 V the output goes high→low, and later when the input falls the output goes low→high. The two thresholds are about:',
        ja: '555 をシュミットトリガとして使う（2、6 番ピンを並接して入力、VCC=9 V、5 番ピンは 0.01 µF で接地）。入力が 0 V からゆっくり上昇すると出力は High→Low になり、その後入力が下降すると Low→High になります。2 つの閾値はおよそ？',
        ko: '555를 슈미트 트리거로 구성했다(2, 6번 핀을 묶어 입력, VCC=9 V, 5번 핀은 0.01 µF으로 접지). 입력이 0 V에서 천천히 올라가면 출력은 High→Low가 되고, 뒤에 입력이 내려가면 Low→High가 된다. 두 문턱은 각각 약 얼마일까요?',
      },
      options: {
        zh: ['6 V 和 3 V', '3 V 和 6 V', '4.5 V 和 0 V', '9 V 和 0 V'],
        en: ['6 V and 3 V', '3 V and 6 V', '4.5 V and 0 V', '9 V and 0 V'],
        ja: ['6 V と 3 V', '3 V と 6 V', '4.5 V と 0 V', '9 V と 0 V'],
        ko: ['6 V와 3 V', '3 V와 6 V', '4.5 V와 0 V', '9 V와 0 V'],
      },
      answer: 0,
      explain: {
        zh: '输出由高变低发生在输入升过 $V_{T+}=\\frac{2}{3}V_{CC}=6$ V；输入降过 $V_{T-}=\\frac{1}{3}V_{CC}=3$ V 时输出重新变高，回差 $\\Delta V_T=3$ V。3 V 和 6 V 把两个阈值的顺序说反了；4.5 V 是 VCC/2，不是 555 的阈值；9 V 和 0 V 是电源轨，不是比较器翻转点。',
        en: 'The output goes high→low when the input rises past $V_{T+}=\\frac{2}{3}V_{CC}=6$ V, and goes low→high when it falls below $V_{T-}=\\frac{1}{3}V_{CC}=3$ V, so the hysteresis is $\\Delta V_T=3$ V. 3 V and 6 V reverse the order; 4.5 V is VCC/2, not a 555 threshold; 9 V and 0 V are the supply rails, not comparator trip points.',
        ja: '出力が High→Low になるのは入力が $V_{T+}=\\frac{2}{3}V_{CC}=6$ V を超えて上がったとき、Low→High になるのは $V_{T-}=\\frac{1}{3}V_{CC}=3$ V を下回って下がったときで、ヒステリシスは $\\Delta V_T=3$ V です。3 V と 6 V は順序が逆、4.5 V は VCC/2 で 555 の閾値ではなく、9 V と 0 V は電源レールであってコンパレータの反転点ではありません。',
        ko: '출력이 High→Low가 되는 것은 입력이 $V_{T+}=\\frac{2}{3}V_{CC}=6$ V를 넘어 올라갈 때이고, Low→High가 되는 것은 $V_{T-}=\\frac{1}{3}V_{CC}=3$ V 아래로 내려갈 때이므로 히스테리시스는 $\\Delta V_T=3$ V입니다. 3 V와 6 V는 순서가 바뀐 것이고, 4.5 V는 VCC/2로 555의 문턱이 아니며, 9 V와 0 V는 전원 레일이지 비교기 반전점이 아닙니다.',
      },
    },
  ],
  related: ['comparator', 'sr-latch', 'schmitt-trigger', 'capacitor', 'resistor'],
  lab: { engine: 'timer555' },
  model3d: { kind: 'dip', label: 'NE555', pins: 8, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第9章 脉冲波形的变换与产生（555 定时器）',
    '核心讲义 · 数电 五、脉冲波形的产生与整形：555 定时器（5.1 内部结构与功能表）',
    '核心讲义 · 数电 五、脉冲波形的产生与整形：555 定时器（5.2 施密特、单稳、多谐；5.3 设计型小题）',
    '核心讲义 · 数电 五、脉冲波形的产生与整形：555 定时器（典型题计算 2018–2019 第 5.7 题）',
  ],
};

export default timer555;
