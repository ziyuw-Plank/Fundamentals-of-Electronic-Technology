import type { ComponentDoc } from '../../types';

const adc: ComponentDoc = {
  id: 'adc',
  course: 'digital',
  category: 'mixed',
  chapter: 'digital-10',
  order: 44,
  level: 'core',
  name: { zh: '模数转换器', en: 'Analog-to-Digital Converter (ADC)', ja: 'A/Dコンバータ（ADC）', ko: '아날로그-디지털 변환기(ADC)' },
  alias: { zh: 'ADC / A/D 转换器 / 模数转换芯片', en: 'ADC / A/D converter / digitizer', ja: 'ADC / A/D変換器 / アナログ・ディジタル変換器', ko: 'ADC / A/D 변환기 / 아날로그·디지털 변환기' },
  symbol: 'adc',
  tagline: {
    zh: '把连续的电压世界翻译成 0 和 1 的桥梁：采样、保持、量化、编码，四步把模拟电压变成 n 位二进制码。',
    en: 'The bridge from the continuous voltage world to 0s and 1s: sample, hold, quantize, encode — four steps turn an analog voltage into an n-bit binary code.',
    ja: '連続的な電圧の世界を 0 と 1 に翻訳する橋渡し役。サンプル・ホールド・量子化・符号化の 4 段階で、アナログ電圧を n ビットの 2 進符号に変えます。',
    ko: '연속적인 전압 세계를 0과 1로 번역하는 다리입니다. 샘플링, 유지, 양자화, 부호화의 네 단계로 아날로그 전압을 n비트 2진 코드로 바꿉니다.',
  },
  analogy: {
    zh: '把 ADC 想成一位用方格纸记录水位的水文员：他每隔固定时间“啪”地看一眼水尺（采样），趁水位还没变时把读数记在小本上（保持），再把介于两条刻度线之间的水位归到最近的刻度（量化），最后把刻度编号写成一行数字（编码）。格子画得越密（位数 n 越大），记录越精细，但格子永远不可能无限密，所以总有一点“取整误差”。如果水位变化比他的查看间隔还快，他就会漏掉洪峰——这正是采样定理要管的事。',
    en: 'Think of an ADC as a surveyor recording a river level on squared paper: at fixed intervals they glance at the gauge (sampling), jot the reading down before it changes (holding), snap a level that falls between two marks to the nearest mark (quantizing), and write the mark number as a line of digits (encoding). Finer grid lines (more bits n) record the level more faithfully, but the grid can never be infinitely fine, so a small rounding error always remains. If the river rises and falls faster than the surveyor glances, a flood peak slips between samples — exactly the problem the sampling theorem addresses.',
    ja: 'ADC は、方眼紙に水位を記録する観測員のようなものです。一定の間隔で水位計をちらりと見て（サンプリング）、水位が変わる前にノートへ書き留め（ホールド）、目盛りと目盛りの間の水位を最も近い目盛りに丸め（量子化）、その目盛り番号を数字の列として書きます（符号化）。方眼が細かいほど（ビット数 n が大きいほど）忠実に記録できますが、方眼は無限に細かくできないので、どうしても小さな丸め誤差が残ります。水位の変化が観測間隔より速いと、観測の合間に洪水のピークが隠れてしまいます。これがサンプリング定理が扱う問題です。',
    ko: 'ADC는 모눈종이에 수위를 기록하는 측량사와 같습니다. 일정한 간격으로 수위계를 힐끗 보고(샘플링), 수위가 변하기 전에 공책에 적어 두고(유지), 눈금 사이에 있는 수위를 가장 가까운 눈금으로 맞추며(양자화), 그 눈금 번호를 숫자 나열로 씁니다(부호화). 모눈이 촘촘할수록(비트 수 n이 클수록) 수위를 더 충실히 기록하지만, 모눈을 무한히 촘촘하게 할 수는 없으므로 작은 반올림 오차가 항상 남습니다. 수위 변화가 측량사가 보는 간격보다 빠르면 홍수 피크가 관측 사이에 숨게 되는데, 바로 이것이 샘플링 정리가 다루는 문제입니다.',
  },
  overview: {
    zh: '模数转换器（ADC）是一种把连续变化的模拟电压转换成离散二进制代码的混合信号电路，输出 n 位码，常见 8–16 位。真实世界的温度、声音、压力、电池电压都是连续量，而单片机、DSP 和计算机只会做数字运算，ADC 就是两者之间必需的接口：没有它，数字系统就“看不见”传感器。它内部一般要完成采样、保持、量化、编码四步，并按实现方式分为并行比较型（Flash）、逐次逼近型（SAR）、双积分型，以及计数器型、Σ-Δ 型等。选型时要同时看分辨率、转换时间、精度和输入范围：例如 8 位、0–5 V 量程的 ADC，每个码只代表约 19.5–19.6 mV，再快的转换也换不回被量化丢掉的细节。另一个常见误区是只看位数：基准电压的噪声、温漂和前端抗混叠滤波同样决定实际能测到多少有效位。',
    en: 'An analog-to-digital converter (ADC) is a mixed-signal circuit that turns a continuously varying analog voltage into a discrete binary code of n bits, commonly 8–16 bits. Real-world temperature, sound, pressure, and battery voltage are continuous, while microcontrollers, DSPs, and computers only compute with numbers, so the ADC is the essential interface between the two — without it a digital system is blind to its sensors. Inside, it generally performs four steps — sampling, holding, quantization, and encoding — and by architecture it comes as flash (parallel), successive-approximation (SAR), dual-slope, counter-type, sigma-delta, and more. When choosing one, check resolution, conversion time, accuracy, and input range together: an 8-bit, 0–5 V ADC represents each code by only about 19.5–19.6 mV, and no amount of speed recovers detail lost to quantization. A common trap is looking only at bit count: reference noise, temperature drift, and an anti-aliasing filter at the front end also decide how many bits are actually meaningful.',
    ja: 'A/D コンバータ（ADC）は、連続的に変化するアナログ電圧を n ビットの離散的な 2 進符号に変換する混合信号回路で、8〜16 ビットがよく使われます。現実の温度・音・圧力・電池電圧は連続量ですが、マイコン・DSP・コンピュータは数字しか扱えないため、ADC は両者を結ぶ必須のインターフェースです。これがなければディジタルシステムはセンサーを「見る」ことができません。内部では通常、サンプリング・ホールド・量子化・符号化の 4 段階を行い、方式として並列比較型（フラッシュ型）、逐次比較型（SAR 型）、双積分型のほか、カウンタ型や Σ-Δ 型などがあります。選定では分解能・変換時間・精度・入力範囲を同時に確認します。たとえば 8 ビット・0〜5 V の ADC では 1 コードが約 19.5〜19.6 mV しか表さず、変換がどれだけ速くても量子化で失った細部は戻りません。ビット数だけを見るのは禁物で、基準電圧のノイズや温度ドリフト、入力側のアンチエイリアスフィルタも実効的なビット数を左右します。',
    ko: 'ADC(아날로그-디지털 변환기)는 연속적으로 변하는 아날로그 전압을 n비트의 이산적인 2진 코드로 바꾸는 혼합 신호 회로이며, 보통 8~16비트를 씁니다. 현실의 온도, 소리, 압력, 배터리 전압은 연속량이지만 마이크로컨트롤러, DSP, 컴퓨터는 숫자만 다룰 수 있으므로 ADC는 둘을 잇는 필수 인터페이스입니다. 이것이 없으면 디지털 시스템은 센서를 ‘보지’ 못합니다. 내부에서는 보통 샘플링, 유지, 양자화, 부호화의 네 단계를 수행하며, 방식에 따라 병렬 비교형(플래시), 축차 비교형(SAR), 이중 적분형, 카운터형, 시그마-델타형 등이 있습니다. 고를 때는 분해능, 변환 시간, 정밀도, 입력 범위를 함께 봐야 합니다. 예를 들어 8비트 0~5 V ADC는 코드 하나가 약 19.5~19.6 mV밖에 나타내지 못하며, 변환이 아무리 빨라도 양자화에서 잃은 세부는 되돌아오지 않습니다. 비트 수만 보는 것이 흔한 함정인데, 기준 전압의 잡음, 온도 드리프트, 앞단의 에일리어싱 방지 필터도 실제 유효 비트 수를 좌우합니다.',
  },
  principle: [
    {
      title: { zh: '① 采样与保持：先抓拍，再定格', en: '① Sample and hold: capture first, then freeze', ja: '① サンプルとホールド：まず取り込み、次に固定', ko: '① 샘플링과 유지: 먼저 포착하고, 그다음 고정' },
      text: {
        zh: 'ADC 面对的是连续变化的电压，而一次量化编码需要时间，所以输入必须先经过采样保持电路（S/H）。采样阶段开关闭合，保持电容 $C_H$ 跟着输入电压充电；开关断开后进入保持阶段，电容把刚才的电压“定格”住，送给后面的量化编码器，因此要求电容漏电小、后级输入阻抗高（常用运放缓冲）。采样快慢由采样定理约束：$f_s \\ge 2f_{\\max}$，否则高频分量会混叠成低频假信号；工程上通常取 2.5–5 倍并在 S/H 前加抗混叠低通滤波器。例如音频上限 20 kHz，理论至少需 40 kHz 采样，CD 标准取 44.1 kHz、专业音频常用 48 kHz。',
        en: 'An ADC faces a voltage that keeps changing, while quantization and encoding take time, so the input first passes through a sample-and-hold (S/H) circuit. During sampling the switch closes and the hold capacitor $C_H$ charges to the input; when the switch opens, the capacitor freezes that voltage for the quantizer and encoder, so it needs low leakage and a high-impedance buffer (usually an op-amp). The sampling rate is governed by the sampling theorem, $f_s \\ge 2f_{\\max}$: below that, high-frequency components alias into false low-frequency signals, so practical designs use 2.5–5× and place an anti-aliasing low-pass filter before the S/H. For audio with a 20 kHz upper limit, theory demands at least 40 kHz, the CD standard uses 44.1 kHz, and professional audio commonly uses 48 kHz.',
        ja: 'ADC が向き合う電圧は連続的に変化する一方、量子化と符号化には時間がかかるため、入力はまずサンプル・ホールド回路（S/H）を通ります。サンプル期間はスイッチが閉じて保持コンデンサ $C_H$ が入力電圧まで充電され、スイッチが開くと保持期間に入り、コンデンサがその電圧を固定して量子化・符号化回路へ渡します。そのため漏れ電流が小さく、後段の入力インピーダンスが高いこと（通常はオペアンプのバッファ）が求められます。サンプリング周波数はサンプリング定理 $f_s \\ge 2f_{\\max}$ に従い、これを下回ると高周波成分が低周波の偽信号に折り返すため、実設計では 2.5〜5 倍をとり、S/H の前にアンチエイリアス用ローパスフィルタを入れます。たとえば上限 20 kHz の音声では理論上 40 kHz 以上が必要で、CD 規格は 44.1 kHz、プロ用音声は 48 kHz が一般的です。',
        ko: 'ADC는 계속 변하는 전압을 다루지만 양자화와 부호화에는 시간이 걸리므로 입력은 먼저 샘플-유지 회로(S/H)를 거칩니다. 샘플링 구간에는 스위치가 닫혀 유지 커패시터 $C_H$가 입력 전압까지 충전되고, 스위치가 열리면 유지 구간에서 커패시터가 그 전압을 고정해 양자화·부호화 회로로 넘깁니다. 따라서 누설 전류가 작고 뒤쪽 입력 임피던스가 높아야 하며 보통 연산증폭기 버퍼를 씁니다. 샘플링 주파수는 샘플링 정리 $f_s \\ge 2f_{\\max}$를 따르며, 이보다 낮으면 고주파 성분이 낮은 주파수의 거짓 신호로 접혀 들어오므로 실무에서는 2.5~5배를 잡고 S/H 앞에 에일리어싱 방지 저역통과 필터를 둡니다. 예를 들어 상한이 20 kHz인 오디오는 이론상 40 kHz 이상이 필요하고, CD 규격은 44.1 kHz, 전문 오디오는 보통 48 kHz를 씁니다.',
      },
    },
    {
      title: { zh: '② 量化与编码：对齐刻度，再写成二进制码', en: '② Quantize and encode: snap to a level, then write the binary code', ja: '② 量子化と符号化：目盛りに合わせ、2 進符号に書く', ko: '② 양자화와 부호화: 눈금에 맞춘 뒤 2진 코드로 쓰기' },
      text: {
        zh: '量化是把连续电压归到有限个离散电平上。若满量程为 $V_{FSR}$、位数为 $n$，输出共有 $2^n$ 个码；采用“四舍五入”量化时把量程分成 $2^n-1$ 段，量化级 $\\Delta = V_{FSR}/(2^n-1)$，判决门限在 $\\Delta/2, 3\\Delta/2, \\ldots$，最大误差为 $\\pm\\Delta/2$；采用“只舍不入”时 $\\Delta = V_{FSR}/2^n$，最大误差小于 $\\Delta$。以 3 位、0–1 V、四舍五入为例，$\\Delta = 1/7\\ \\text{V} \\approx 0.143\\ \\text{V}$，输入 0.43 V 落在第 3 级（码 011，代表 3/7 V ≈ 0.429 V），误差仅约 1.4 mV。编码则是把这个电平序号写成二进制（也可用 BCD 或格雷码）；记住 $\\Delta$ 的定义务必与题目一致，教材中另一套四舍五入取法（3 位、1 V 时 $\\Delta=2/15$ V，最高电平 14/15 V）门限同样在 $\\Delta/2$ 处，最大误差仍是 $\\pm\\Delta/2$。',
        en: 'Quantization snaps a continuous voltage onto a finite set of discrete levels. For full-scale range $V_{FSR}$ and $n$ bits there are $2^n$ output codes: rounding quantization divides the range into $2^n-1$ steps of $\\Delta = V_{FSR}/(2^n-1)$ with decision thresholds at $\\Delta/2, 3\\Delta/2, \\ldots$, giving a maximum error of $\\pm\\Delta/2$; truncation uses $\\Delta = V_{FSR}/2^n$ with a maximum error below $\\Delta$. For a 3-bit, 0–1 V rounding ADC, $\\Delta = 1/7\\ \\text{V} \\approx 0.143\\ \\text{V}$, so 0.43 V lands on level 3 (code 011, representing 3/7 V ≈ 0.429 V) with an error of only about 1.4 mV. Encoding writes that level number in binary (BCD or Gray code are also possible); always match the $\\Delta$ definition used by the problem — the other common rounding scheme in textbooks (for 3 bits at 1 V, $\\Delta = 2/15$ V, top level 14/15 V) also puts thresholds at $\\Delta/2$ and keeps the maximum error at $\\pm\\Delta/2$.',
        ja: '量子化は、連続的な電圧を有限個の離散レベルに当てはめる操作です。フルスケール電圧を $V_{FSR}$、ビット数を $n$ とすると出力コードは $2^n$ 個あり、四捨五入の量子化では範囲を $2^n-1$ 等分して量子化単位を $\\Delta = V_{FSR}/(2^n-1)$、判定しきい値を $\\Delta/2, 3\\Delta/2, \\ldots$ とし、最大誤差は $\\pm\\Delta/2$ になります。一方、切り捨ての量子化では $\\Delta = V_{FSR}/2^n$ で最大誤差は $\\Delta$ 未満です。3 ビット・0〜1 V・四捨五入なら $\\Delta = 1/7\\ \\text{V} \\approx 0.143\\ \\text{V}$ で、入力 0.43 V は第 3 レベル（コード 011、3/7 V ≈ 0.429 V）に入り、誤差は約 1.4 mV です。符号化はこのレベル番号を 2 進数（BCD やグレイコードでも可）で書く操作で、問題で使う $\\Delta$ の定義を必ず確認しましょう（教科書でよくあるもう一つの四捨五入、3 ビット・1 V で $\\Delta = 2/15$ V、最高レベル 14/15 V の場合も、しきい値は $\\Delta/2$ にあり最大誤差は $\\pm\\Delta/2$ のままです）。',
        ko: '양자화는 연속 전압을 유한한 이산 레벨에 맞추는 과정입니다. 풀스케일 범위가 $V_{FSR}$, 비트 수가 $n$이면 출력 코드는 $2^n$개이며, 반올림 양자화는 범위를 $2^n-1$등분해 양자화 단계 $\\Delta = V_{FSR}/(2^n-1)$, 판정 문턱을 $\\Delta/2, 3\\Delta/2, \\ldots$로 두므로 최대 오차는 $\\pm\\Delta/2$이고, 버림 양자화는 $\\Delta = V_{FSR}/2^n$이며 최대 오차는 $\\Delta$ 미만입니다. 3비트, 0~1 V, 반올림이면 $\\Delta = 1/7\\ \\text{V} \\approx 0.143\\ \\text{V}$이므로 0.43 V는 3번째 레벨(코드 011, 3/7 V ≈ 0.429 V)에 들어가고 오차는 약 1.4 mV입니다. 부호화는 이 레벨 번호를 2진수(BCD나 그레이 코드도 가능)로 쓰는 단계이며, 문제에서 쓰는 $\\Delta$ 정의를 반드시 확인하세요(교과서의 또 다른 반올림 방식인 3비트·1 V에서 $\\Delta = 2/15$ V, 최고 레벨 14/15 V도 문턱이 $\\Delta/2$에 있어 최대 오차는 $\\pm\\Delta/2$입니다).',
      },
    },
    {
      title: { zh: '③ 并行比较型（Flash）：$2^n-1$ 个比较器同时开工', en: '③ Flash (parallel) ADC: $2^n-1$ comparators work at once', ja: '③ 並列比較型（フラッシュ型）：$2^n-1$ 個の比較器が一斉に動作', ko: '③ 병렬 비교형(플래시): $2^n-1$개 비교기가 동시에 동작' },
      text: {
        zh: '并行比较型把量化这一步做成“同时比较”：基准电压经电阻梯产生 $2^n-1$ 个门限，$2^n-1$ 个比较器同时把输入电压与各自门限比较，输出温度计码，再由优先编码器压缩成 $n$ 位二进制码。以 3 位 Flash 为例，只需 7 个比较器与 8 只电阻（幻灯片取门限 $V_{REF}/15, 3V_{REF}/15, \\ldots, 13V_{REF}/15$），当 $v_I = 8V_{REF}/15$ 时，门限低于 $v_I$ 的 4 个比较器输出 1，优先编码器给出 100，正好对应第 4 级。因为所有比较同时完成，转换时间只有一级比较器加编码器的延迟，可做到几十纳秒到 1 µs（8 位单片可小于 50 ns），是速度最快的 ADC。代价是硬件随位数指数增长：8 位要 255 个比较器，输入电容大、功耗高、芯片面积大，所以单片 Flash 一般不超过 8 位，常用于视频、雷达、数字示波器，或作为流水线 ADC 的子级。',
        en: 'A flash ADC turns quantization into a single simultaneous comparison: a resistor ladder generates $2^n-1$ thresholds, $2^n-1$ comparators compare the input against all of them at once, and a priority encoder compresses the resulting thermometer code into an $n$-bit binary code. For a 3-bit flash, 7 comparators and 8 resistors suffice (the slides use thresholds $V_{REF}/15, 3V_{REF}/15, \\ldots, 13V_{REF}/15$): with $v_I = 8V_{REF}/15$, the four comparators whose thresholds lie below $v_I$ output 1 and the priority encoder produces 100, which is exactly level 4. Because every comparison finishes in parallel, the conversion time is just one comparator delay plus the encoder — tens of nanoseconds to 1 µs (an 8-bit chip can be under 50 ns), the fastest ADC architecture. The price is exponential hardware growth: 8 bits need 255 comparators, with large input capacitance, high power, and big die area, so monolithic flash ADCs rarely exceed 8 bits and are used in video, radar, digital oscilloscopes, or as sub-ADCs inside pipelined converters.',
        ja: '並列比較型は量子化を「一斉比較」で実現し、基準電圧を抵抗はしごで分圧して $2^n-1$ 個のしきい値を作り、$2^n-1$ 個の比較器が入力電圧をすべてのしきい値と同時に比べ、得られた温度計コードを優先エンコーダで $n$ ビットの 2 進コードに圧縮します。3 ビットのフラッシュ型なら比較器 7 個と抵抗 8 本で足り（スライドではしきい値を $V_{REF}/15, 3V_{REF}/15, \\ldots, 13V_{REF}/15$ とする）、$v_I = 8V_{REF}/15$ のときは $v_I$ より低いしきい値を持つ 4 個の比較器が 1 を出し、優先エンコーダはちょうど第 4 レベルを表す 100 を出力します。すべての比較が並行して終わるため、変換時間は比較器 1 段とエンコーダの遅延だけで、数十 ns から 1 µs（8 ビット品で 50 ns 未満も可能）という最速の方式です。代償は素子数がビット数に対して指数関数的に増えることで、8 ビットでは比較器が 255 個必要になり、入力容量・消費電力・チップ面積が大きくなるため、単体のフラッシュ型 ADC は 8 ビット以下がほとんどで、ビデオ、レーダー、ディジタルオシロスコープ、あるいはパイプライン型 ADC の子段として使われます。',
        ko: '병렬 비교형은 양자화를 ‘동시 비교’로 구현합니다. 기준 전압을 저항 사다리로 나눠 $2^n-1$개의 문턱을 만들고, $2^n-1$개 비교기가 입력 전압을 모든 문턱과 한꺼번에 비교해 온도계 코드를 얻은 뒤, 우선순위 인코더가 이를 $n$비트 2진 코드로 압축합니다. 3비트 플래시형이면 비교기 7개와 저항 8개면 충분하고(슬라이드에서는 문턱을 $V_{REF}/15, 3V_{REF}/15, \\ldots, 13V_{REF}/15$로 둡니다), $v_I = 8V_{REF}/15$일 때 $v_I$보다 낮은 문턱을 가진 비교기 4개가 1을 출력하며 우선순위 인코더는 정확히 4번 레벨을 뜻하는 100을 냅니다. 모든 비교가 병렬로 끝나므로 변환 시간은 비교기 한 단과 인코더 지연뿐이어서 수십 ns에서 1 µs(8비트 칩은 50 ns 미만도 가능)로 가장 빠릅니다. 대가는 소자 수가 비트 수에 대해 지수적으로 늘어난다는 점으로, 8비트면 비교기가 255개 필요해 입력 커패시턴스, 소비 전력, 칩 면적이 커지므로 단품 플래시 ADC는 보통 8비트 이하이며 비디오, 레이더, 디지털 오실로스코프, 또는 파이프라인 ADC의 하위 단으로 쓰입니다.',
      },
    },
    {
      title: { zh: '④ 逐次逼近型（SAR）：像天平称重一样逐位试探', en: '④ Successive approximation (SAR): trial by trial, like weighing on a balance', ja: '④ 逐次比較型（SAR）：天びんで重さを量るように 1 ビットずつ試す', ko: '④ 축차 비교형(SAR): 저울로 무게를 재듯 한 비트씩 시험' },
      text: {
        zh: '逐次逼近型把转换变成一次二分搜索：内部有一个 DAC、一个比较器和逐次逼近寄存器，启动时先把最高位置 1（其余为 0），DAC 输出电压与输入比较，若 DAC 输出不大于输入就保留这一位，否则清 0，然后依次试探下一位，$n$ 位只需 $n$ 次比较。以讲义例子说明：8 位、$V_{REF}=10$ V 的 DAC 步进为 $10/256=39.06$ mV，输入 $v_I=6.84$ V，从 1000 0000（5.000 V，保留）→ 1100 0000（7.500 V，清 0）→ 1010 0000（6.250 V，保留）→ 1011 0000（6.875 V，清 0）→ 1010 1000（6.5625 V，保留）→ 1010 1100（6.71875 V，保留）→ 1010 1110（6.796875 V，保留）→ 1010 1111（6.83594 V，保留），最终码为 1010 1111（十进制 175），与 6.84 V 只差约 4 mV。SAR 的转换时间固定，约为 $n$ 个比较周期（ADC0804 内部约 640 kHz 时钟时约 100 µs，即约 64 个时钟周期），速度和硬件量折中最好，是单片机数据采集、传感器接口中最常见的 ADC。实际芯片还会在转换前用采样电容采集输入、转换中逐位逼近，因此前端驱动能力和源阻抗也会影响精度。',
        en: 'A SAR ADC turns conversion into a binary search: an internal DAC, a comparator, and a successive-approximation register first try the MSB at 1 (all other bits 0) and compare the DAC output with the input; if the DAC output does not exceed the input, that bit stays 1, otherwise it is cleared, and the same test moves down to the next bit, so $n$ bits need only $n$ comparisons. The lecture example makes it concrete: with an 8-bit DAC, $V_{REF}=10$ V, and step $10/256=39.06$ mV, an input of $v_I=6.84$ V leads through 1000 0000 (5.000 V, keep) → 1100 0000 (7.500 V, clear) → 1010 0000 (6.250 V, keep) → 1011 0000 (6.875 V, clear) → 1010 1000 (6.5625 V, keep) → 1010 1100 (6.71875 V, keep) → 1010 1110 (6.796875 V, keep) → 1010 1111 (6.83594 V, keep), ending at code 1010 1111 (decimal 175), only about 4 mV from 6.84 V. SAR conversion time is fixed at roughly $n$ comparison cycles (about 100 µs, or 64 clock cycles, for the ADC0804 with its nominal 640 kHz clock), giving the best balance of speed and hardware and making it the most common choice for microcontroller data acquisition and sensor interfaces. Real chips also sample the input onto a capacitor before conversion and approximate bit by bit, so source impedance and front-end drive strength can still limit accuracy.',
        ja: '逐次比較型（SAR）は変換を 2 分探索に変えます。内部の DAC、比較器、逐次比較レジスタがまず最上位ビットだけを 1（他は 0）にして DAC 出力と入力を比較し、DAC 出力が入力を超えていなければそのビットを 1 のまま、超えていれば 0 に戻して次のビットへ進むので、$n$ ビットは $n$ 回の比較で決まります。講義の例では、8 ビット DAC、$V_{REF}=10$ V、ステップ $10/256=39.06$ mV のとき、入力 $v_I=6.84$ V は 1000 0000（5.000 V、採用）→ 1100 0000（7.500 V、却下）→ 1010 0000（6.250 V、採用）→ 1011 0000（6.875 V、却下）→ 1010 1000（6.5625 V、採用）→ 1010 1100（6.71875 V、採用）→ 1010 1110（6.796875 V、採用）→ 1010 1111（6.83594 V、採用）と進み、最終コード 1010 1111（10 進で 175）が得られ、6.84 V との差は約 4 mV です。変換時間はほぼ $n$ 比較周期で一定（ADC0804 は内部約 640 kHz のとき約 100 µs、約 64 クロック周期）であり、速度とハードウェア量のバランスが最も良く、マイコンのデータ収集やセンサー接続で最もよく使われる ADC です。実チップでは変換前にサンプリングコンデンサへ入力を取り込んで 1 ビットずつ近似するため、信号源インピーダンスや前段の駆動能力も精度を左右します。',
        ko: '축차 비교형(SAR)은 변환을 이진 탐색으로 바꿉니다. 내부 DAC, 비교기, 축차 비교 레지스터가 먼저 최상위 비트만 1(나머지는 0)로 두고 DAC 출력과 입력을 비교해, DAC 출력이 입력보다 크지 않으면 그 비트를 1로 두고 크면 0으로 되돌린 뒤 다음 비트로 내려가므로 $n$비트는 $n$번의 비교로 정해집니다. 강의 예시처럼 8비트 DAC, $V_{REF}=10$ V, 스텝 $10/256=39.06$ mV에서 입력 $v_I=6.84$ V는 1000 0000(5.000 V, 유지) → 1100 0000(7.500 V, 제거) → 1010 0000(6.250 V, 유지) → 1011 0000(6.875 V, 제거) → 1010 1000(6.5625 V, 유지) → 1010 1100(6.71875 V, 유지) → 1010 1110(6.796875 V, 유지) → 1010 1111(6.83594 V, 유지)로 진행해 최종 코드 1010 1111(십진 175)을 얻으며, 6.84 V와의 차이는 약 4 mV입니다. 변환 시간은 거의 $n$번의 비교 주기로 일정하고(ADC0804는 내부 약 640 kHz에서 약 100 µs, 약 64클록 주기), 속도와 하드웨어 양의 균형이 가장 좋아 마이크로컨트롤러 데이터 수집과 센서 인터페이스에서 가장 흔히 쓰입니다. 실제 칩은 변환 전에 샘플링 커패시터에 입력을 담고 한 비트씩 근사하므로 신호원 임피던스와 앞단 구동 능력도 정밀도에 영향을 줍니다.',
      },
    },
    {
      title: { zh: '⑤ 双积分型与计数型：用时间换精度，用平均值抗干扰', en: '⑤ Dual-slope and counter ADCs: trade time for accuracy, average away interference', ja: '⑤ 双積分型とカウンタ型：時間で精度を買い、平均で妨害を抑える', ko: '⑤ 이중 적분형과 카운터형: 시간으로 정밀도를 얻고 평균으로 간섭을 억제' },
      text: {
        zh: '双积分型不直接比较电压大小，而是先把输入电压积分一段固定时间 $T_1 = 2^n T_C$（计数器计满 $2^n$ 个时钟后溢出归零），积分器输出达到 $V_P = -\\frac{T_1}{RC}\\bar{V}_I$；随后把输入切换到 $-V_{REF}$ 反向积分，输出回到 0 所需的时间 $T_2$ 与输入平均值成正比，此时计数器的计数值就是转换结果。两次积分用同一组 $R$、$C$ 和同一时钟，所以 $R$、$C$ 的误差和时钟频率的缓慢漂移都会抵消，得到 $T_2=(T_1/V_{REF})\\bar{V}_I$，即 $N=T_2/T_C=(2^n/V_{REF})\\bar{V}_I$。例如 12 位、$V_{REF}=2$ V、$T_1=20$ ms，若输入平均值为 0.5 V，则 $T_2=5$ ms、输出码为 1024；$T_1$ 取 20 ms 的整数倍时能平均掉整整一个周期的 50 Hz 工频干扰。双积分型速度慢（转换时间 ms 级且随输入变化），但精度高、抗干扰强、成本低，是数字万用表、数字电压表和精密面板表的经典方案；计数型则用计数器加 DAC 逐步逼近，简单但最慢，只用于教学或简单控制。',
        en: 'A dual-slope ADC does not compare voltages directly: it first integrates the input for a fixed time $T_1 = 2^n T_C$ (the counter overflows to zero after $2^n$ clocks), so the integrator output reaches $V_P = -\\frac{T_1}{RC}\\bar{V}_I$; then it switches the input to $-V_{REF}$ and integrates back, and the time $T_2$ needed to return to 0 is proportional to the average input, so the final counter value is the conversion result. Both phases use the same $R$, $C$, and clock, so errors in $R$ and $C$ and slow clock drift cancel, leaving $T_2=(T_1/V_{REF})\\bar{V}_I$, or $N=T_2/T_C=(2^n/V_{REF})\\bar{V}_I$. For example, with 12 bits, $V_{REF}=2$ V, and $T_1=20$ ms, an average input of 0.5 V gives $T_2=5$ ms and output code 1024; making $T_1$ an integer multiple of 20 ms averages out a full cycle of 50 Hz mains interference. Dual-slope conversion is slow (milliseconds, and the time depends on the input) yet accurate, interference-resistant, and cheap — the classic choice for digital multimeters, digital voltmeters, and precision panel meters; a counter ADC instead ramps a counter-fed DAC until it reaches the input, simple but slowest, used mainly for teaching or simple control.',
        ja: '双積分型は電圧を直接比べるのではなく、まず入力を一定時間 $T_1 = 2^n T_C$ だけ積分し（カウンタは $2^n$ クロックでオーバーフローして 0 に戻る）、積分器出力を $V_P = -\\frac{T_1}{RC}\\bar{V}_I$ にした後、入力を $-V_{REF}$ に切り替えて逆方向に積分します。出力が 0 に戻るまでの時間 $T_2$ は入力の平均値に比例するので、そのときのカウンタ値が変換結果になります。2 回の積分は同じ $R$、$C$、同じクロックを使うため、$R$・$C$ の誤差やクロック周波数のゆっくりした変動は打ち消され、$T_2=(T_1/V_{REF})\\bar{V}_I$、すなわち $N=T_2/T_C=(2^n/V_{REF})\\bar{V}_I$ が得られます（例えば 12 ビット、$V_{REF}=2$ V、$T_1=20$ ms で入力平均が 0.5 V なら $T_2=5$ ms、出力コードは 1024 で、$T_1$ を 20 ms の整数倍にすると 50 Hz の商用電源妨害を 1 周期分平均して消せます）。双積分型は遅い（ms 級で入力により時間が変わる）代わりに高精度・高妨害耐力・低コストで、ディジタルマルチメータやディジタル電圧計、精密パネルメータの定番であり、一方カウンタ型はカウンタと DAC で段階的に近づける簡単ですが最も遅い方式で、教育や簡単な制御に限られます。',
        ko: '이중 적분형은 전압을 직접 비교하지 않고, 먼저 입력을 일정 시간 $T_1 = 2^n T_C$ 동안 적분한 뒤(카운터는 $2^n$클록에서 넘쳐 0으로 돌아갑니다) 적분기 출력을 $V_P = -\\frac{T_1}{RC}\\bar{V}_I$로 만듭니다. 그다음 입력을 $-V_{REF}$로 바꿔 반대 방향으로 적분하며, 출력이 0으로 돌아오는 시간 $T_2$는 입력 평균값에 비례하므로 그때의 카운터 값이 변환 결과가 됩니다. 두 번의 적분이 같은 $R$, $C$, 같은 클록을 쓰므로 $R$·$C$ 오차와 클록 주파수의 느린 변동이 상쇄되어 $T_2=(T_1/V_{REF})\\bar{V}_I$, 즉 $N=T_2/T_C=(2^n/V_{REF})\\bar{V}_I$를 얻습니다(예: 12비트, $V_{REF}=2$ V, $T_1=20$ ms에서 입력 평균이 0.5 V이면 $T_2=5$ ms, 출력 코드 1024이며, $T_1$을 20 ms의 정수배로 잡으면 50 Hz 상용 전원 간섭을 한 주기 평균해 없앨 수 있습니다). 이중 적분형은 느리지만(ms급이고 입력에 따라 시간이 달라짐) 정밀도가 높고 간섭에 강하며 값이 싸 디지털 멀티미터, 디지털 전압계, 정밀 패널 미터의 고전적 선택이고, 카운터형은 카운터와 DAC로 단계적으로 접근하는 간단하지만 가장 느린 방식으로 교육이나 단순 제어에 주로 씁니다.',
      },
    },
    {
      title: { zh: '⑥ 指标与 ADC0804：分辨率、转换时间、量程与接口', en: '⑥ Specifications and the ADC0804: resolution, conversion time, range, and interface', ja: '⑥ 諸指標と ADC0804：分解能・変換時間・入力範囲・インターフェース', ko: '⑥ 주요 지표와 ADC0804: 분해능, 변환 시간, 입력 범위, 인터페이스' },
      text: {
        zh: '衡量 ADC 主要看分辨率（位数 $n$ 或 $2^n$ 个量化级）、转换误差（失调、增益误差、非线性、丢码）、转换时间（采样率）和输入范围；位数只决定理论量化台阶，基准噪声、温漂、前端噪声和非线性会让有效位数（ENOB）低于标称值。以课程常用的 ADC0804 为例：它是 8 位逐次逼近型、20 脚 DIP、单 +5 V 供电，模拟输入取 $V_{IN+}-V_{IN-}$，满量程由 $V_{REF}/2$ 引脚决定，输入范围等于 $2\\times V_{REF}/2$，所以 $V_{REF}/2=2.5$ V 时量程为 0–5 V，1 LSB = $5/256\\approx 19.53$ mV。工作时令 $CS′=0$ 并在 $WR′$ 上加低脉冲启动转换，转换完成后 $INTR′$ 变低；令 $CS′=0$、$RD′=0$ 即可从 $DB_7$–$DB_0$ 读出三态数据（DB7 为 MSB），把 $INTR′$ 接回 $WR′$ 还能构成连续转换。工程上还要注意：$AGND$ 与 $DGND$ 分开走线并在芯片附近单点相连，基准与模拟输入远离数字信号，电源加 0.1 µF 去耦，必要时用运放缓冲和 RC 抗混叠滤波，否则 8 位精度会被地弹和噪声吃掉。',
        en: 'An ADC is judged mainly by resolution ($n$ bits or $2^n$ quantization levels), conversion error (offset, gain error, nonlinearity, missing codes), conversion time (sampling rate), and input range; bit count only sets the ideal quantization step, while reference noise, drift, front-end noise, and nonlinearity make the effective number of bits (ENOB) lower than the nominal value. The course favorite ADC0804 is an 8-bit SAR converter in a 20-pin DIP running from a single +5 V supply: its analog input is $V_{IN+}-V_{IN-}$, and the $V_{REF}/2$ pin sets the span, which equals $2\\times V_{REF}/2$, so $V_{REF}/2=2.5$ V gives a 0–5 V range with 1 LSB = $5/256\\approx 19.53$ mV. To convert, hold $CS′=0$ and pulse $WR′$ low; when conversion finishes $INTR′$ goes low, and with $CS′=0$ and $RD′=0$ the tri-state outputs $DB_7$–$DB_0$ (DB7 is MSB) present the result — tying $INTR′$ back to $WR′$ even gives free-running conversions. In practice keep $AGND$ and $DGND$ separate and join them at one point near the chip, route the reference and analog input away from digital lines, add 0.1 µF decoupling, and buffer/filter the input when needed, or ground bounce and noise will eat up that 8-bit accuracy.',
        ja: 'ADC を評価するときは、分解能（ビット数 $n$ または $2^n$ 個の量子化レベル）、変換誤差（オフセット、ゲイン誤差、非線形、コード欠落）、変換時間（サンプリング速度）、入力範囲を確認しますが、ビット数が決めるのは理想的な量子化ステップだけで、基準電圧のノイズ、温度ドリフト、前段ノイズ、非線形があるため実効ビット数（ENOB）は公称値より小さくなります。授業でおなじみの ADC0804 は 8 ビット逐次比較型、20 ピン DIP、単一 +5 V 電源で、アナログ入力は $V_{IN+}-V_{IN-}$、フルスケールは $V_{REF}/2$ ピンで決まり、入力範囲は $2\\times V_{REF}/2$ です。したがって $V_{REF}/2=2.5$ V のとき範囲は 0〜5 V、1 LSB は $5/256\\approx 19.53$ mV になります。変換は $CS′$ を 0 に保ち $WR′$ に低パルスを与えて開始し、終わると $INTR′$ が低になり、$CS′=0$、$RD′=0$ で $DB_7$〜$DB_0$（DB7 が MSB）の三状態出力から結果を読めます（$INTR′$ を $WR′$ に戻せば連続変換）。実装では $AGND$ と $DGND$ を分けて配線しチップ近くで 1 点接続する、基準とアナログ入力をディジタル線から離す、0.1 µF で電源をデカップリングする、必要ならオペアンプでバッファし RC アンチエイリアスフィルタを入れる、といった配慮が欠けるとグラウンドバウンスやノイズで 8 ビット精度が失われます。',
        ko: 'ADC를 평가할 때는 분해능(비트 수 $n$ 또는 $2^n$개 양자화 레벨), 변환 오차(오프셋, 이득 오차, 비선형, 코드 누락), 변환 시간(샘플링 속도), 입력 범위를 확인하며, 비트 수가 정하는 것은 이상적인 양자화 간격뿐이고 기준 전압 잡음, 온도 드리프트, 앞단 잡음, 비선형 때문에 유효 비트 수(ENOB)는 공칭값보다 작아집니다. 수업에서 자주 쓰는 ADC0804는 8비트 축차 비교형, 20핀 DIP, 단일 +5 V 전원이며 아날로그 입력은 $V_{IN+}-V_{IN-}$, 풀스케일은 $V_{REF}/2$ 핀으로 정해지고 입력 범위는 $2\\times V_{REF}/2$이므로 $V_{REF}/2=2.5$ V이면 범위는 0~5 V이고 1 LSB는 $5/256\\approx 19.53$ mV입니다. 변환은 $CS′$를 0으로 두고 $WR′$에 낮은 펄스를 주어 시작하며, 끝나면 $INTR′$가 낮아지고 $CS′=0$, $RD′=0$일 때 $DB_7$~$DB_0$(DB7이 MSB) 삼상 출력에서 결과를 읽습니다($INTR′$를 $WR′$로 되돌리면 연속 변환). 실무에서는 $AGND$와 $DGND$를 따로 배선해 칩 근처에서 한 점으로 연결하고, 기준과 아날로그 입력을 디지털 선로에서 멀리하며, 0.1 µF 디커플링을 달고, 필요하면 연산증폭기 버퍼와 RC 에일리어싱 방지 필터를 붙여야 하며, 그렇지 않으면 접지 바운스와 잡음이 8비트 정밀도를 잡아먹습니다.',
      },
    },
  ],
  ],
  pins: [
    {
      name: 'CS′',
      role: {
        zh: '片选输入，低有效（引脚 1）；$CS′=0$ 时芯片被选中，才允许启动转换或读取数据，$CS′=1$ 时数据输出呈高阻。',
        en: 'Chip select, active low (pin 1); the chip is selected only when $CS′=0$, allowing a conversion to start or data to be read; with $CS′=1$ the data outputs stay in high impedance.',
        ja: 'チップセレクト、低アクティブ（ピン 1）。$CS′=0$ のときだけチップが選択され、変換の開始やデータの読み出しができます。$CS′=1$ ではデータ出力はハイインピーダンスになります。',
        ko: '칩 선택, 액티브 로우(핀 1)입니다. $CS′=0$일 때만 칩이 선택되어 변환 시작이나 데이터 읽기가 가능하고, $CS′=1$이면 데이터 출력은 고임피던스가 됩니다.',
      },
    },
    {
      name: 'RD′',
      role: {
        zh: '读控制，低有效（引脚 2）；$CS′=0$ 且 $RD′=0$ 时打开三态输出缓冲器，把本次转换结果送到 $DB_7$–$DB_0$；读操作同时使 $INTR′$ 回到高电平。',
        en: 'Read control, active low (pin 2); when $CS′=0$ and $RD′=0$ the tri-state buffers turn on and place the conversion result on $DB_7$–$DB_0$; a read also returns $INTR′$ high.',
        ja: '読み出し制御、低アクティブ（ピン 2）。$CS′=0$ かつ $RD′=0$ のとき三状態バッファが開き、変換結果が $DB_7$〜$DB_0$ に出力されます。読み出しと同時に $INTR′$ は High に戻ります。',
        ko: '읽기 제어, 액티브 로우(핀 2)입니다. $CS′=0$이고 $RD′=0$일 때 삼상 버퍼가 열려 변환 결과가 $DB_7$~$DB_0$에 실리고, 읽기와 함께 $INTR′$는 다시 하이로 돌아갑니다.',
      },
    },
    {
      name: 'WR′',
      role: {
        zh: '写/启动转换，低有效（引脚 3）；$CS′=0$ 时给 $WR′$ 一个低脉冲，其上升沿复位内部逐次逼近寄存器并开始一次新的转换。',
        en: 'Write / start conversion, active low (pin 3); with $CS′=0$, a low pulse on $WR′$ resets the internal SAR on its rising edge and starts a new conversion.',
        ja: '書き込み／変換開始、低アクティブ（ピン 3）。$CS′=0$ の状態で $WR′$ に低パルスを与えると、その立ち上がりで内部の逐次比較レジスタがリセットされ、新しい変換が始まります。',
        ko: '쓰기/변환 시작, 액티브 로우(핀 3)입니다. $CS′=0$인 상태에서 $WR′$에 낮은 펄스를 주면 그 상승 에지에서 내부 축차 비교 레지스터가 초기화되고 새 변환이 시작됩니다.',
      },
    },
    {
      name: 'INTR′',
      role: {
        zh: '转换结束中断输出，低有效（引脚 19）；一次转换完成（数据已锁存）后变低，通知单片机“可以读了”；在 $RD′$ 有效或下一次启动后回到高电平。',
        en: 'End-of-conversion interrupt, active low (pin 19); it goes low when a conversion finishes (data latched) to tell the processor “ready to read”, and returns high after $RD′$ is asserted or a new conversion starts.',
        ja: '変換終了割り込み出力、低アクティブ（ピン 19）。変換が終わってデータがラッチされると Low になり、マイコンに「読み出し可能」を知らせます。$RD′$ が有効になるか次の変換を開始すると High に戻ります。',
        ko: '변환 종료 인터럽트 출력, 액티브 로우(핀 19)입니다. 변환이 끝나 데이터가 래치되면 로우가 되어 프로세서에 ‘읽을 수 있음’을 알리고, $RD′$가 유효해지거나 다음 변환이 시작되면 하이로 돌아옵니다.',
      },
    },
    {
      name: 'VIN±',
      role: {
        zh: '差分模拟输入：$V_{IN+}$（引脚 6）与 $V_{IN-}$（引脚 7）；实际被转换的电压是两者之差，单端测量时把 $V_{IN-}$ 接模拟地（可加小偏置做零点调节），不要悬空。',
        en: 'Differential analog inputs $V_{IN+}$ (pin 6) and $V_{IN-}$ (pin 7); the voltage actually converted is their difference, so for single-ended signals tie $V_{IN-}$ to analog ground (a small offset there trims zero) and never leave it floating.',
        ja: '差動アナログ入力 $V_{IN+}$（ピン 6）と $V_{IN-}$（ピン 7）。実際に変換されるのは両者の差なので、単一端入力では $V_{IN-}$ をアナロググラウンドに接続します（小さなオフセットで零点調整も可能）。フロートのままにしないでください。',
        ko: '차동 아날로그 입력 $V_{IN+}$(핀 6)과 $V_{IN-}$(핀 7)입니다. 실제로 변환되는 전압은 둘의 차이이므로 단일 입력에서는 $V_{IN-}$를 아날로그 접지에 연결하고(작은 오프셋으로 영점 조정 가능), 떠 있는 상태로 두지 마세요.',
      },
    },
    {
      name: 'VREF/2',
      role: {
        zh: '基准电压一半输入（引脚 9）；满量程输入范围等于 $2\\times V_{REF}/2$，所以 $V_{REF}/2=2.5$ V 对应 0–5 V 量程、1 LSB = $5/256\\approx 19.53$ mV；改变它即可改变量程，必须用低噪声稳定基准驱动。',
        en: 'Half-reference input (pin 9); the full-scale input span equals $2\\times V_{REF}/2$, so $V_{REF}/2=2.5$ V gives a 0–5 V range with 1 LSB = $5/256\\approx 19.53$ mV; changing this voltage changes the range, and it must be driven by a clean, stable reference.',
        ja: '基準電圧の半分を入れるピン（ピン 9）。フルスケール入力範囲は $2\\times V_{REF}/2$ なので、$V_{REF}/2=2.5$ V なら 0〜5 V、1 LSB は $5/256\\approx 19.53$ mV です。この電圧を変えると入力範囲が変わるため、低ノイズで安定した基準源で駆動する必要があります。',
        ko: '기준 전압의 절반을 넣는 핀(핀 9)입니다. 풀스케일 입력 범위는 $2\\times V_{REF}/2$이므로 $V_{REF}/2=2.5$ V이면 0~5 V, 1 LSB는 $5/256\\approx 19.53$ mV입니다. 이 전압을 바꾸면 입력 범위가 달라지므로 잡음이 적고 안정된 기준원으로 구동해야 합니다.',
      },
    },
    {
      name: 'DB7–DB0',
      role: {
        zh: '8 位三态数字输出（引脚 11–18，DB7 为 MSB、DB0 为 LSB）；$CS′=0$、$RD′=0$ 时输出本次转换结果，其余时间呈高阻，可直接挂在 8 位数据总线上。',
        en: '8-bit tri-state digital outputs (pins 11–18, DB7 is MSB and DB0 is LSB); they present the conversion result when $CS′=0$ and $RD′=0$ and stay in high impedance otherwise, so they can sit directly on an 8-bit data bus.',
        ja: '8 ビット三状態ディジタル出力（ピン 11〜18、DB7 が MSB、DB0 が LSB）。$CS′=0$、$RD′=0$ のとき変換結果を出力し、それ以外はハイインピーダンスなので 8 ビットデータバスに直接つなげます。',
        ko: '8비트 삼상 디지털 출력(핀 11~18, DB7이 MSB, DB0이 LSB)입니다. $CS′=0$, $RD′=0$일 때 변환 결과를 내보내고 그 밖에는 고임피던스이므로 8비트 데이터 버스에 바로 연결할 수 있습니다.',
      },
    },
    {
      name: 'VCC',
      role: {
        zh: '电源与地：$V_{CC}$ 接 +5 V（引脚 20），$AGND$（引脚 8）与 $DGND$（引脚 10）分开引出；两者应在芯片附近单点相连，并在 $V_{CC}$ 旁放 0.1 µF 去耦电容，避免数字回流污染模拟地。',
        en: 'Power and ground: $V_{CC}$ is +5 V (pin 20), while $AGND$ (pin 8) and $DGND$ (pin 10) are brought out separately; join them at one point near the chip and place a 0.1 µF decoupling capacitor at $V_{CC}$ so digital return currents do not pollute the analog ground.',
        ja: '電源とグラウンド：$V_{CC}$ は +5 V（ピン 20）、$AGND$（ピン 8）と $DGND$（ピン 10）は別々に出ています。チップの近くで 1 点接続し、$V_{CC}$ のそばに 0.1 µF のデカップリングコンデンサを置いて、ディジタルの還流電流がアナロググラウンドを汚さないようにします。',
        ko: '전원과 접지: $V_{CC}$는 +5 V(핀 20)이고 $AGND$(핀 8)와 $DGND$(핀 10)가 따로 나옵니다. 칩 근처에서 한 점으로 연결하고 $V_{CC}$ 옆에 0.1 µF 디커플링 커패시터를 두어 디지털 귀환 전류가 아날로그 접지를 오염시키지 않게 하세요.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '分辨率', en: 'Resolution', ja: '分解能', ko: '분해능' },
      value: { zh: '8 位（$2^8=256$ 个量化级）；通用 ADC 常见 8–16 位，Σ-Δ 音频 ADC 可达 24 位', en: '8 bits (256 quantization levels); general-purpose ADCs commonly 8–16 bits, sigma-delta audio ADCs up to 24 bits', ja: '8 ビット（$2^8=256$ 段階）。汎用 ADC は 8〜16 ビットが一般的で、Σ-Δ 型オーディオ ADC は 24 ビットまであります', ko: '8비트($2^8=256$단계). 범용 ADC는 보통 8~16비트이며, 시그마-델타 오디오 ADC는 24비트까지 있습니다' },
    },
    {
      label: { zh: '量化步进（1 LSB）', en: 'Quantization step (1 LSB)', ja: '量子化ステップ（1 LSB）', ko: '양자화 간격(1 LSB)' },
      value: { zh: '5 V 量程时 $5\\ \\text{V}/256\\approx 19.53$ mV（ADC0804 口径）；按 $V_{FSR}/(2^8-1)$ 计算约 19.61 mV', en: 'At a 5 V span: $5\\ \\text{V}/256\\approx 19.53$ mV (ADC0804 convention); using $V_{FSR}/(2^8-1)$ it is about 19.61 mV', ja: '5 V レンジで $5\\ \\text{V}/256\\approx 19.53$ mV（ADC0804 の定義）。$V_{FSR}/(2^8-1)$ で計算すると約 19.61 mV', ko: '5 V 범위에서 $5\\ \\text{V}/256\\approx 19.53$ mV(ADC0804 기준), $V_{FSR}/(2^8-1)$로 계산하면 약 19.61 mV' },
    },
    {
      label: { zh: '量化误差', en: 'Quantization error', ja: '量子化誤差', ko: '양자화 오차' },
      value: { zh: '四舍五入量化最大 $\\pm\\tfrac12$ LSB；只舍不入小于 1 LSB；属于原理误差，不能靠校准消除', en: 'Up to $\\pm\\tfrac12$ LSB for rounding, below 1 LSB for truncation; a fundamental error that calibration cannot remove', ja: '四捨五入で最大 $\\pm\\tfrac12$ LSB、切り捨てで 1 LSB 未満。原理的な誤差でキャリブレーションでは消せません', ko: '반올림 시 최대 $\\pm\\tfrac12$ LSB, 버림 시 1 LSB 미만이며 보정으로 없앨 수 없는 원리적 오차입니다' },
    },
    {
      label: { zh: '转换时间', en: 'Conversion time', ja: '変換時間', ko: '변환 시간' },
      value: { zh: 'ADC0804 典型 100 µs（约 640 kHz 时钟，约 64 个时钟周期）；SAR 一般 10–100 µs，Flash 可小于 1 µs，双积分为 ms 级', en: 'ADC0804 typically 100 µs (about 640 kHz clock, roughly 64 clock cycles); SAR generally 10–100 µs, flash can be under 1 µs, dual-slope is in the millisecond range', ja: 'ADC0804 は典型 100 µs（約 640 kHz クロックで約 64 クロック周期）。SAR は一般に 10〜100 µs、フラッシュ型は 1 µs 未満も可能、双積分型は ms 級です', ko: 'ADC0804는 보통 100 µs(약 640 kHz 클록, 약 64클록 주기), SAR은 일반적으로 10~100 µs, 플래시는 1 µs 미만도 가능, 이중 적분은 ms급입니다' },
    },
    {
      label: { zh: '模拟输入范围', en: 'Analog input range', ja: 'アナログ入力範囲', ko: '아날로그 입력 범위' },
      value: { zh: '0 至 $2\\times(V_{REF}/2)$：$V_{REF}/2=2.5$ V 时 0–5 V；输入为 $V_{IN+}-V_{IN-}$，单 +5 V 供电，不能直接测负电压，超过量程会饱和到 FFH', en: '0 to $2\\times(V_{REF}/2)$: 0–5 V with $V_{REF}/2=2.5$ V; input is $V_{IN+}-V_{IN-}$ on a single +5 V supply, so it cannot measure negative voltages directly and clips to FFH beyond full scale', ja: '0 から $2\\times(V_{REF}/2)$ まで。$V_{REF}/2=2.5$ V なら 0〜5 V。入力は $V_{IN+}-V_{IN-}$ で、単一 +5 V 電源のため負電圧は直接測れず、範囲を超えると FFH で飽和します', ko: '0에서 $2\\times(V_{REF}/2)$까지이며 $V_{REF}/2=2.5$ V이면 0~5 V입니다. 입력은 $V_{IN+}-V_{IN-}$이고 단일 +5 V 전원이라 음전압을 직접 잴 수 없으며 범위를 넘으면 FFH로 포화됩니다' },
    },
    {
      label: { zh: '时钟与总线接口', en: 'Clock and bus interface', ja: 'クロックとバスインターフェース', ko: '클록과 버스 인터페이스' },
      value: { zh: 'CLK IN 与 CLK R 之间外接 R、C 可自激时钟（典型数百 kHz），也可输入外部时钟；8 位三态并行输出，由 $CS′$、$RD′$、$WR′$、$INTR′$ 四根线完成握手', en: 'An external R and C between CLK IN and CLK R set the self-clocking frequency (typically a few hundred kHz), or an external clock can be applied; 8-bit tri-state parallel output with a handshake on $CS′$, $RD′$, $WR′$, and $INTR′$', ja: 'CLK IN と CLK R の間に外付け R・C を入れると自励クロック（典型は数百 kHz）が得られ、外部クロック入力も可能です。8 ビット三状態パラレル出力で、$CS′$・$RD′$・$WR′$・$INTR′$ の 4 本でハンドシェイクします', ko: 'CLK IN과 CLK R 사이에 외부 R, C를 달면 자체 클록(보통 수백 kHz)이 만들어지고 외부 클록도 넣을 수 있습니다. 8비트 삼상 병렬 출력이며 $CS′$, $RD′$, $WR′$, $INTR′$ 네 선으로 핸드셰이크합니다' },
    },
  ],
  formulas: [
    {
      title: { zh: '采样定理（奈奎斯特准则）', en: 'Sampling theorem (Nyquist criterion)', ja: 'サンプリング定理（ナイキスト条件）', ko: '샘플링 정리(나이퀴스트 조건)' },
      tex: String.raw`f_s \ge 2 f_{\max}`,
      note: {
        zh: '为不失真恢复模拟信号，采样频率至少为信号最高频率的 2 倍；实际取 2.5–5 倍，并在采样前加抗混叠低通滤波器。例：20 kHz 音频理论上需 40 kHz，CD 用 44.1 kHz。',
        en: 'To reconstruct a signal without distortion, sample at least twice its highest frequency; practical designs use 2.5–5× and add an anti-aliasing low-pass filter before the sampler. Example: 20 kHz audio needs 40 kHz in theory; CD uses 44.1 kHz.',
        ja: '信号をひずみなく復元するには最高周波数の 2 倍以上のサンプリングが必要です。実際には 2.5〜5 倍をとり、サンプラーの前にアンチエイリアス用ローパスフィルタを入れます。例：20 kHz の音声は理論上 40 kHz、CD は 44.1 kHz。',
        ko: '신호를 왜곡 없이 복원하려면 최고 주파수의 2배 이상으로 샘플링해야 합니다. 실무에서는 2.5~5배를 잡고 샘플러 앞에 에일리어싱 방지 저역통과 필터를 둡니다. 예: 20 kHz 오디오는 이론상 40 kHz, CD는 44.1 kHz.',
      },
    },
    {
      title: { zh: '分辨率与量化级 Δ', en: 'Resolution and step size Δ', ja: '分解能と量子化単位 Δ', ko: '분해능과 양자화 간격 Δ' },
      tex: String.raw`\Delta = \frac{V_{FSR}}{2^n-1}\ \text{(rounding)} \qquad \Delta = \frac{V_{FSR}}{2^n}\ \text{(truncation)}`,
      note: {
        zh: '8 位 0–5 V：前者约 19.61 mV，后者约 19.53 mV；ADC0804 的量程为 $2\\times V_{REF}/2$，步进 $=(2\\times V_{REF}/2)/256$，$V_{REF}/2=2.5$ V 时约 19.53 mV。幻灯片对 3 位 0–1 V 的“四舍五入”取 $\\Delta=2/15$ V（电平 0, 2/15, …, 14/15 V），门限仍在 $\\Delta/2$ 处、最大误差仍为 $\\pm\\Delta/2$；一道题里只用一套定义。',
        en: 'For 8 bits over 0–5 V the first gives about 19.61 mV and the second about 19.53 mV; the ADC0804 span is $2\\times V_{REF}/2$ with step $=(2\\times V_{REF}/2)/256$, which is about 19.53 mV at $V_{REF}/2=2.5$ V. The slides also use $\\Delta=2/15$ V for a 3-bit, 0–1 V rounding example (levels 0, 2/15, …, 14/15 V), still with thresholds at $\\Delta/2$ and maximum error $\\pm\\Delta/2$; use only one definition within a problem.',
        ja: '8 ビット・0〜5 V では前者が約 19.61 mV、後者が約 19.53 mV です。ADC0804 の範囲は $2\\times V_{REF}/2$、ステップは $=(2\\times V_{REF}/2)/256$ で、$V_{REF}/2=2.5$ V のとき約 19.53 mV になります。スライドの 3 ビット・0〜1 V の四捨五入では $\\Delta=2/15$ V（レベル 0, 2/15, …, 14/15 V）を使いますが、しきい値は $\\Delta/2$、最大誤差は $\\pm\\Delta/2$ のままです。1 問の中では一方の定義だけを使います。',
        ko: '8비트 0~5 V에서 앞의 식은 약 19.61 mV, 뒤의 식은 약 19.53 mV입니다. ADC0804의 범위는 $2\\times V_{REF}/2$이고 스텝은 $=(2\\times V_{REF}/2)/256$이므로 $V_{REF}/2=2.5$ V일 때 약 19.53 mV입니다. 슬라이드의 3비트 0~1 V 반올림 예에서는 $\\Delta=2/15$ V(레벨 0, 2/15, …, 14/15 V)를 쓰지만 문턱은 $\\Delta/2$, 최대 오차는 $\\pm\\Delta/2$로 같습니다. 한 문제 안에서는 한 정의만 쓰세요.',
      },
    },
    {
      title: { zh: '最大量化误差', en: 'Maximum quantization error', ja: '最大量子化誤差', ko: '최대 양자화 오차' },
      tex: String.raw`|e|_{\max} = \frac{\Delta}{2}\ \text{(rounding)} \qquad |e| < \Delta\ \text{(truncation)}`,
      note: {
        zh: '量化误差是原理性误差，无法通过校准消除，只能靠增加位数（每多 1 位 Δ 约减半，理想 SNR 约提高 6 dB）或过采样/Σ-Δ 技术减小。',
        en: 'Quantization error is fundamental: calibration cannot remove it, only more bits (each extra bit roughly halves Δ and adds about 6 dB of ideal SNR) or oversampling/sigma-delta techniques reduce it.',
        ja: '量子化誤差は原理的な誤差で、キャリブレーションでは消せません。ビットを 1 つ増やすと Δ はほぼ半分になり理想 SNR は約 6 dB 向上します。過サンプリングや Σ-Δ 方式でも低減できます。',
        ko: '양자화 오차는 원리적 오차라 보정으로 없앨 수 없고, 비트를 하나 늘리면 Δ가 거의 절반이 되어 이상 SNR이 약 6 dB 좋아집니다. 오버샘플링이나 시그마-델타 방식으로도 줄일 수 있습니다.',
      },
    },
    {
      title: { zh: 'Flash 比较器数 vs SAR 比较次数', en: 'Flash comparators vs SAR comparisons', ja: 'フラッシュ型の比較器数と SAR の比較回数', ko: '플래시 비교기 수와 SAR 비교 횟수' },
      tex: String.raw`N_{\text{Flash}} = 2^n - 1 \qquad N_{\text{SAR}} = n`,
      note: {
        zh: '3 位 Flash 需 7 个比较器，8 位需 255 个；SAR 每转换 1 位比较 1 次，8 位只需 8 次比较，但每位常占用多个时钟周期（ADC0804 约 64 个时钟周期完成一次转换）。',
        en: 'A 3-bit flash needs 7 comparators and an 8-bit flash needs 255; SAR makes one comparison per bit, so 8 bits need only 8 comparisons, though each bit may take several clock cycles (the ADC0804 takes about 64 clock cycles per conversion).',
        ja: '3 ビットのフラッシュ型は比較器 7 個、8 ビットでは 255 個が必要です。SAR は 1 ビットにつき 1 回比較するので 8 ビットなら 8 回で済みますが、1 ビットに複数クロック周期かかることもあります（ADC0804 は 1 変換に約 64 クロック周期）。',
        ko: '3비트 플래시는 비교기 7개, 8비트는 255개가 필요합니다. SAR은 비트당 한 번 비교하므로 8비트면 8번이면 되지만, 비트당 여러 클록 주기가 걸릴 수 있습니다(ADC0804는 변환당 약 64클록 주기).',
      },
    },
    {
      title: { zh: '双积分型转换关系', en: 'Dual-slope conversion relation', ja: '双積分型の変換関係', ko: '이중 적분형 변환 관계' },
      tex: String.raw`\bar{V}_I = \frac{1}{T_1}\int_0^{T_1} v_I(t)\,dt,\qquad T_2 = \frac{T_1}{V_{REF}}\bar{V}_I,\qquad N = \frac{T_2}{T_C} = \frac{2^n}{V_{REF}}\bar{V}_I`,
      note: {
        zh: '第一次积分固定 $T_1=2^nT_C$，第二次积分时间 $T_2$ 正比于输入平均值；结果与 $R$、$C$、时钟周期无关，$T_1$ 取 20 ms 整数倍可抑制 50 Hz 工频干扰。注意 $T_2$ 随输入变化，所以转换时间不固定。',
        en: 'The first integration lasts a fixed $T_1=2^nT_C$; the second interval $T_2$ is proportional to the average input, so the result is independent of $R$, $C$, and the clock period, and choosing $T_1$ as an integer multiple of 20 ms rejects 50 Hz mains interference. Note that $T_2$ varies with the input, so conversion time is not constant.',
        ja: '1 回目の積分は固定の $T_1=2^nT_C$、2 回目の時間 $T_2$ は入力平均に比例するため、結果は $R$・$C$・クロック周期に依存しません。$T_1$ を 20 ms の整数倍にすると 50 Hz の商用電源妨害を抑えられます。$T_2$ は入力で変わるので変換時間は一定ではありません。',
        ko: '첫 적분은 고정된 $T_1=2^nT_C$ 동안, 두 번째 시간 $T_2$는 입력 평균에 비례하므로 결과는 $R$, $C$, 클록 주기에 무관하며, $T_1$을 20 ms의 정수배로 잡으면 50 Hz 상용 전원 간섭을 억제합니다. $T_2$는 입력에 따라 달라지므로 변환 시간은 일정하지 않습니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '单片机数据采集与传感器接口', en: 'Microcontroller data acquisition and sensor interfacing', ja: 'マイコンのデータ収集とセンサー接続', ko: '마이크로컨트롤러 데이터 수집과 센서 인터페이스' },
      text: {
        zh: '电位器、热敏电阻、光敏电阻、应变片和电池分压都是慢变电压，经运放缓冲和 RC 低通后送进 ADC，单片机按“启动—等 INTR′—读取”的节奏采样。例如 0–5 V、8 位系统中，2.5 V 输入对应代码 128（80H）；多路信号可用模拟开关或自带多路器的 ADC 轮流采集。',
        en: 'Potentiometers, thermistors, photoresistors, strain gauges, and battery dividers all produce slowly varying voltages; buffer and RC-filter them, feed them into the ADC, and let the MCU sample with a start–wait-for-INTR′–read rhythm. In a 0–5 V, 8-bit system, a 2.5 V input gives code 128 (80H); multiple channels can be scanned with an analog multiplexer or a multi-channel ADC.',
        ja: 'ボリューム、サーミスタ、フォトレジスタ、ひずみゲージ、電池の分圧はいずれもゆっくり変化する電圧で、オペアンプでバッファし RC ローパスを通して ADC へ入れ、マイコンは「開始→INTR′ 待ち→読み出し」の手順でサンプリングします。0〜5 V・8 ビットの系では 2.5 V 入力がコード 128（80H）に対応し、多チャンネルはアナログマルチプレクサや多入力 ADC で順に切り替えて測ります。',
        ko: '가변저항, 서미스터, 포토레지스터, 스트레인 게이지, 배터리 분압은 모두 천천히 변하는 전압이므로 연산증폭기 버퍼와 RC 저역통과 필터를 거쳐 ADC에 넣고, 마이크로컨트롤러는 ‘시작 → INTR′ 대기 → 읽기’ 순서로 샘플링합니다. 0~5 V, 8비트 시스템에서 2.5 V 입력은 코드 128(80H)에 해당하며, 여러 채널은 아날로그 멀티플렉서나 다채널 ADC로 차례로 측정합니다.',
      },
    },
    {
      title: { zh: '数字万用表与数字电压表', en: 'Digital multimeters and digital voltmeters', ja: 'ディジタルマルチメータとディジタル電圧計', ko: '디지털 멀티미터와 디지털 전압계' },
      text: {
        zh: '台式万用表和面板表最经典的是双积分型 ADC：它对输入积分固定时间，天然平均掉高频噪声，取 $T_1$ 为 20 ms 整数倍还能把 50 Hz 工频干扰整周期抵消，配合高稳定基准可做到 3½–4½ 位甚至更高精度，代价是每秒只能读几次。',
        en: 'Bench multimeters and panel meters classically use a dual-slope ADC: integrating over a fixed interval averages out high-frequency noise, making $T_1$ an integer multiple of 20 ms cancels whole cycles of 50 Hz mains interference, and a stable reference supports 3½–4½ digits or better — at the cost of only a few readings per second.',
        ja: 'ベンチ型マルチメータやパネルメータの定番は双積分型 ADC です。一定時間積分することで高周波ノイズを自然に平均し、$T_1$ を 20 ms の整数倍にすれば 50 Hz の商用電源妨害を整数周期分キャンセルできます。安定した基準と組み合わせて 3½〜4½ 桁以上の精度が得られますが、1 秒に数回しか読めません。',
        ko: '벤치 멀티미터와 패널 미터의 고전적 선택은 이중 적분형 ADC입니다. 일정 시간 적분해 고주파 잡음을 자연스럽게 평균하고, $T_1$을 20 ms의 정수배로 잡으면 50 Hz 상용 전원 간섭을 정수 주기만큼 상쇄하며, 안정된 기준과 함께 3½~4½자리 이상 정밀도를 얻을 수 있습니다. 대신 1초에 몇 번밖에 읽지 못합니다.',
      },
    },
    {
      title: { zh: '高速数据采集、数字示波器与视频/雷达', en: 'High-speed acquisition, digital oscilloscopes, video and radar', ja: '高速データ収集、ディジタルオシロスコープ、ビデオ・レーダー', ko: '고속 데이터 수집, 디지털 오실로스코프, 비디오·레이더' },
      text: {
        zh: 'Flash ADC 一次比较就出结果，转换时间可低至几十纳秒，适合数字示波器、雷达、视频和宽带通信；位数更高时常用流水线（pipelined）结构，由多级低位 Flash 子 ADC 加级间放大和数字校正组成，兼顾速度与 10–14 位分辨率。',
        en: 'A flash ADC delivers its result in one comparison step with conversion times down to tens of nanoseconds, suiting digital oscilloscopes, radar, video, and wideband communications; for higher resolution, pipelined ADCs cascade several low-bit flash sub-ADCs with interstage amplifiers and digital correction to combine speed with 10–14 bits.',
        ja: 'フラッシュ型 ADC は 1 回の比較で結果を出すため変換時間が数十 ns まで短くなり、ディジタルオシロスコープ、レーダー、ビデオ、広帯域通信に向きます。より高い分解能が必要なときは、下位ビット用のフラッシュ型サブ ADC を多段に並べ、段間アンプとディジタル補正を組み合わせたパイプライン型が使われ、速度と 10〜14 ビットの分解能を両立します。',
        ko: '플래시 ADC는 한 번의 비교로 결과를 내 변환 시간이 수십 ns까지 짧아 디지털 오실로스코프, 레이더, 비디오, 광대역 통신에 적합합니다. 더 높은 분해능이 필요하면 저비트 플래시 하위 ADC 여러 단에 단간 증폭기와 디지털 보정을 결합한 파이프라인형이 쓰여 속도와 10~14비트 분해능을 함께 얻습니다.',
      },
    },
    {
      title: { zh: '音频、通信与电源/电机控制', en: 'Audio, communications, and power/motor control', ja: 'オーディオ、通信、電源・モータ制御', ko: '오디오, 통신, 전원·모터 제어' },
      text: {
        zh: '音频 ADC 把 20 Hz–20 kHz 麦克风或线路信号按 44.1/48 kHz 采样，常用 SAR 或 Σ-Δ 结构，后者靠过采样和噪声整形以 1 位比较器换来 16–24 位分辨率；在数字电源和电机控制中，SAR ADC 以 µs 级速度采样电流、母线电压，供控制环实时计算占空比。',
        en: 'Audio ADCs sample 20 Hz–20 kHz microphone or line signals at 44.1/48 kHz, usually with SAR or sigma-delta cores; the latter trades a 1-bit comparator plus oversampling and noise shaping for 16–24-bit resolution. In digital power supplies and motor drives, SAR ADCs sample currents and bus voltages in microseconds so the control loop can update duty cycles in real time.',
        ja: 'オーディオ ADC は 20 Hz〜20 kHz のマイクやライン信号を 44.1/48 kHz でサンプリングし、SAR 型や Σ-Δ 型がよく使われます。Σ-Δ 型は 1 ビット比較器に過サンプリングとノイズシェーピングを組み合わせ、16〜24 ビットの分解能を得ます。ディジタル電源やモータ制御では、SAR 型 ADC が電流やバス電圧を µs 級でサンプリングし、制御ループがデューティ比をリアルタイムに更新します。',
        ko: '오디오 ADC는 20 Hz~20 kHz의 마이크나 라인 신호를 44.1/48 kHz로 샘플링하며 주로 SAR이나 시그마-델타 코어를 씁니다. 시그마-델타는 1비트 비교기에 오버샘플링과 잡음 성형을 더해 16~24비트 분해능을 얻습니다. 디지털 전원과 모터 제어에서는 SAR ADC가 전류와 버스 전압을 µs급으로 샘플링해 제어 루프가 듀티비를 실시간으로 계산하게 합니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '两套 Δ 定义混用', en: 'Mixing the two Δ conventions', ja: '2 通りの Δ の定義を混ぜる', ko: '두 가지 Δ 정의를 섞는다' },
      text: {
        zh: '5 V、8 位时用 $V_{FSR}/(2^n-1)$ 得 19.61 mV，用 $V_{FSR}/2^n$ 得 19.53 mV；误差也只有在前者配 $\\pm\\Delta/2$、后者配 $<\\Delta$ 时才自洽。做题先写出题目采用的 Δ 定义，再用同一个 Δ 算码值或误差，别把 19.5 mV 和 $\\pm\\Delta/2$ 硬拼在一起。',
        en: 'For 5 V and 8 bits, $V_{FSR}/(2^n-1)$ gives 19.61 mV while $V_{FSR}/2^n$ gives 19.53 mV; the error is consistent only when the former is paired with $\\pm\\Delta/2$ and the latter with $<\\Delta$. Write down the Δ definition the problem uses first, then use that same Δ for codes and errors — do not mix 19.5 mV with $\\pm\\Delta/2$.',
        ja: '5 V・8 ビットでは $V_{FSR}/(2^n-1)$ が 19.61 mV、$V_{FSR}/2^n$ が 19.53 mV で、前者は $\\pm\\Delta/2$、後者は $\\Delta$ 未満と組み合わせたときだけ誤差の話が整合します。問題が採用する $\\Delta$ の定義をまず書き、同じ $\\Delta$ でコードや誤差を計算しましょう。19.5 mV と $\\pm\\Delta/2$ を混ぜてはいけません。',
        ko: '5 V, 8비트에서 $V_{FSR}/(2^n-1)$는 19.61 mV, $V_{FSR}/2^n$는 19.53 mV이며, 앞의 것은 $\\pm\\Delta/2$, 뒤의 것은 $\\Delta$ 미만과 짝지어야 오차 설명이 맞습니다. 문제가 쓰는 $\\Delta$ 정의를 먼저 적고 같은 $\\Delta$로 코드와 오차를 계산하세요. 19.5 mV와 $\\pm\\Delta/2$를 섞으면 안 됩니다.',
      },
    },
    {
      title: { zh: '以为 $f_s \\ge 2f_{\\max}$ 就万事大吉', en: 'Believing $f_s \\ge 2f_{\\max}$ is enough by itself', ja: '$f_s \\ge 2f_{\\max}$ なら十分だと思う', ko: '$f_s \\ge 2f_{\\max}$이면 충분하다고 생각한다' },
      text: {
        zh: '等于 2 倍只是理论下限，实际要取 2.5–5 倍，而且抗混叠滤波器必须放在采样开关之前；一旦发生混叠，高频分量已经折叠进基带，ADC 之后再用数字滤波也救不回来。例如 $f_s=8$ kHz 时 5 kHz 信号会变成 3 kHz 的假音调（$|5-8|=3$ kHz）。',
        en: 'Exactly 2× is only the theoretical limit; use 2.5–5× in practice, and the anti-aliasing filter must sit before the sampling switch. Once aliasing happens, the high-frequency component is folded into the baseband and no digital filter after the ADC can remove it — for example, with $f_s=8$ kHz a 5 kHz tone becomes a false 3 kHz tone ($|5-8|=3$ kHz).',
        ja: 'ちょうど 2 倍は理論上の下限にすぎず、実際は 2.5〜5 倍をとり、アンチエイリアスフィルタはサンプリングスイッチの前段に置く必要があります。いったんエイリアシングが起きると高周波成分は基底帯域に折り返され、ADC の後段のディジタルフィルタでは取り除けません。例えば $f_s=8$ kHz では 5 kHz の信号が 3 kHz の偽の音（$|5-8|=3$ kHz）になります。',
        ko: '정확히 2배는 이론적 하한일 뿐이므로 실무에서는 2.5~5배를 잡아야 하고, 에일리어싱 방지 필터는 반드시 샘플링 스위치 앞에 두어야 합니다. 에일리어싱이 일단 생기면 고주파 성분이 기저대역으로 접혀 들어와 ADC 뒤의 디지털 필터로는 되돌릴 수 없습니다. 예를 들어 $f_s=8$ kHz에서 5 kHz 신호는 3 kHz의 가짜 음($|5-8|=3$ kHz)이 됩니다.',
      },
    },
    {
      title: { zh: '忽视输入范围、基准与负电压', en: 'Ignoring input range, the reference, and negative voltages', ja: '入力範囲・基準・負電圧を軽視する', ko: '입력 범위, 기준, 음전압을 무시한다' },
      text: {
        zh: 'ADC0804 单电源工作，输入只能在 0 到 $2\\times V_{REF}/2$ 之间；交流信号或负电压要先加直流偏置和电平搬移，$V_{IN-}$ 也不能悬空。$V_{REF}/2$ 接错或用电容随便滤波会让量程和比例系数出错，超过量程则直接饱和为 FFH，读数不再变化。',
        en: 'The ADC0804 runs from a single supply, so its input must stay between 0 and $2\\times V_{REF}/2$; AC or negative signals need a DC bias and level shift, and $V_{IN-}$ must never float. A wrong $V_{REF}/2$ or careless capacitive loading corrupts the span and scale factor, while an over-range input simply saturates at FFH and stops responding.',
        ja: 'ADC0804 は単一電源で動くため、入力は 0 から $2\\times V_{REF}/2$ の間に収める必要があります。交流信号や負電圧には直流バイアスとレベルシフトを与え、$V_{IN-}$ はフロートにしてはいけません。$V_{REF}/2$ の接続ミスや安易なコンデンサ取り付けは入力範囲と比例係数を狂わせ、範囲超過では FFH で飽和して値が変わらなくなります。',
        ko: 'ADC0804는 단일 전원으로 동작하므로 입력은 0에서 $2\\times V_{REF}/2$ 사이여야 합니다. 교류 신호나 음전압에는 직류 바이어스와 레벨 이동이 필요하고 $V_{IN-}$는 떠 있으면 안 됩니다. $V_{REF}/2$를 잘못 연결하거나 커패시터를 함부로 달면 범위와 비례 계수가 틀어지고, 입력이 범위를 넘으면 FFH로 포화되어 값이 변하지 않습니다.',
      },
    },
    {
      title: { zh: '把三类 ADC 的特点和用途记反', en: 'Mixing up the three ADC architectures', ja: '3 方式の ADC の特徴と用途を取り違える', ko: '세 ADC 방식의 특징과 용도를 뒤바꾼다' },
      text: {
        zh: '最快的是 Flash（不是 SAR），最慢但最适合万用表的是双积分（按课程教材口径，不是 SAR），通用数据采集最常用的是 SAR；另外“位数越高越准”也不对，基准噪声、前端噪声和非线性会限制有效位数。记不清时回到三条线索：比较器数（$2^n-1$ vs $n$）、是否用平均值（双积分）、转换时间是否随输入变化（双积分/计数型会变）。',
        en: 'Flash is the fastest (not SAR), dual-slope is the slowest yet the textbook favorite for multimeters (not SAR), and SAR is the everyday choice for data acquisition; nor does more bits automatically mean more accuracy, since reference noise, front-end noise, and nonlinearity limit the effective number of bits. When in doubt, use three clues: comparator count ($2^n-1$ vs $n$), whether the input is averaged (dual-slope), and whether conversion time depends on the input (dual-slope and counter types do).',
        ja: '最速はフラッシュ型（SAR ではない）、最も遅いがマルチメータに最適なのは双積分型（教材の立場では SAR ではない）、汎用データ収集で最も多いのは SAR 型です。また「ビット数が多ければ必ず正確」も誤りで、基準ノイズ・前段ノイズ・非線形が実効ビット数を制限します。迷ったら、比較器の数（$2^n-1$ か $n$ か）、入力を平均するか（双積分型）、変換時間が入力で変わるか（双積分型・カウンタ型は変わる）の 3 点で見分けましょう。',
        ko: '가장 빠른 것은 플래시(SAR 아님), 가장 느리지만 멀티미터에 가장 맞는 것은 이중 적분(교재 기준으로 SAR 아님), 범용 데이터 수집에서 가장 흔한 것은 SAR입니다. 또한 “비트 수가 높으면 더 정확하다”도 틀렸습니다. 기준 잡음, 앞단 잡음, 비선형이 유효 비트 수를 제한합니다. 헷갈리면 비교기 수($2^n-1$ 대 $n$), 입력을 평균하는지(이중 적분), 변환 시간이 입력에 따라 변하는지(이중 적분·카운터형은 변함) 세 가지 단서로 되돌아오세요.',
      },
    },
  ],
  examTips: {
    zh: [
      'ADC 四过程顺序：采样 → 保持 → 量化 → 编码；采样定理 $f_s \\ge 2f_{\\max}$，工程取 2.5–5 倍并加抗混叠低通。',
      '并行比较型需 $2^n-1$ 个比较器，最快但单片一般 ≤8 位；逐次逼近型 $n$ 次比较，最常用；双积分型最慢、精度高、抗 50 Hz 工频干扰，是万用表/数字电压表最典型方案。',
      '量化级：四舍五入 $\\Delta=V_{FSR}/(2^n-1)$，最大误差 $\\pm\\Delta/2$；只舍不入 $\\Delta=V_{FSR}/2^n$，最大误差 $<\\Delta$；8 位 0–5 V 的 1 LSB 约为 19.5–19.6 mV，先看清题目用哪套定义。',
      'ADC0804 要点：$WR′$ 启动、$INTR′$ 变低表示转换结束、$RD′$ 读三态数据、$CS′$ 片选；量程 $=2\\times V_{REF}/2$（2.5 V 时 0–5 V），单 +5 V 供电。',
    ],
    en: [
      'The four ADC steps, in order: sample → hold → quantize → encode; the sampling theorem is $f_s \\ge 2f_{\\max}$, and practical designs use 2.5–5× plus an anti-aliasing low-pass filter.',
      'Flash needs $2^n-1$ comparators, is the fastest, and is usually limited to about 8 bits; SAR takes $n$ comparisons and is the most common; dual-slope is the slowest but precise and rejects 50 Hz mains — the textbook choice for multimeters and digital voltmeters.',
      'Quantization step: rounding $\\Delta=V_{FSR}/(2^n-1)$ with maximum error $\\pm\\Delta/2$; truncation $\\Delta=V_{FSR}/2^n$ with maximum error $<\\Delta$; for 8 bits over 0–5 V, 1 LSB is about 19.5–19.6 mV. Check which convention the question uses first.',
      'ADC0804 essentials: $WR′$ starts a conversion, $INTR′$ going low marks the end, $RD′$ reads the tri-state data, and $CS′$ selects the chip; span $=2\\times V_{REF}/2$ (0–5 V when VREF/2 = 2.5 V) on a single +5 V supply.',
    ],
    ja: [
      'ADC の 4 過程は サンプル → ホールド → 量子化 → 符号化 の順。サンプリング定理は $f_s \\ge 2f_{\\max}$ で、実設計では 2.5〜5 倍とアンチエイリアス用ローパスフィルタを使います。',
      '並列比較型は $2^n-1$ 個の比較器が必要で最速だが単体では 8 ビット以下が普通、逐次比較型は $n$ 回比較で最もよく使われ、双積分型は最も遅いが高精度で 50 Hz 商用電源妨害に強く、マルチメータやディジタル電圧計の典型です。',
      '量子化単位は四捨五入で $\\Delta=V_{FSR}/(2^n-1)$、最大誤差 $\\pm\\Delta/2$、切り捨てで $\\Delta=V_{FSR}/2^n$、最大誤差 $<\\Delta$。8 ビット・0〜5 V の 1 LSB は約 19.5〜19.6 mV で、問題がどちらの定義かをまず確認します。',
      'ADC0804 の要点：$WR′$ で変換開始、$INTR′$ が Low で終了、$RD′$ で三状態データを読み出し、$CS′$ はチップセレクト。入力範囲は $2\\times V_{REF}/2$（2.5 V のとき 0〜5 V）で単一 +5 V 電源です。',
    ],
    ko: [
      'ADC 네 단계는 샘플링 → 유지 → 양자화 → 부호화 순서입니다. 샘플링 정리는 $f_s \\ge 2f_{\\max}$이고 실무에서는 2.5~5배와 에일리어싱 방지 저역통과 필터를 함께 씁니다.',
      '병렬 비교형은 비교기가 $2^n-1$개 필요하고 가장 빠르지만 단품은 보통 8비트 이하이며, 축차 비교형은 $n$번 비교로 가장 흔히 쓰이고, 이중 적분형은 가장 느리지만 정밀도가 높고 50 Hz 상용 전원 간섭에 강해 멀티미터와 디지털 전압계의 전형입니다.',
      '양자화 간격은 반올림에서 $\\Delta=V_{FSR}/(2^n-1)$, 최대 오차 $\\pm\\Delta/2$이고 버림에서 $\\Delta=V_{FSR}/2^n$, 최대 오차 $<\\Delta$입니다. 8비트 0~5 V의 1 LSB는 약 19.5~19.6 mV이므로 문제가 어느 정의를 쓰는지 먼저 확인하세요.',
      'ADC0804 핵심: $WR′$로 변환 시작, $INTR′$가 로우가 되면 변환 종료, $RD′$로 삼상 데이터 읽기, $CS′$는 칩 선택입니다. 입력 범위는 $2\\times V_{REF}/2$(2.5 V일 때 0~5 V)이고 단일 +5 V 전원입니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '某 8 位 ADC 的输入范围为 0–5 V，按 $\\Delta = V_{FSR}/(2^8-1)$ 定义量化级，其 1 LSB 最接近下列哪个值？',
        en: 'An 8-bit ADC has a 0–5 V input range. With the quantization step defined as $\\Delta = V_{FSR}/(2^8-1)$, 1 LSB is closest to which value?',
        ja: '8 ビット ADC の入力範囲が 0〜5 V で、量子化単位を $\\Delta = V_{FSR}/(2^8-1)$ と定義するとき、1 LSB に最も近い値はどれですか。',
        ko: '8비트 ADC의 입력 범위가 0~5 V이고 양자화 간격을 $\\Delta = V_{FSR}/(2^8-1)$로 정의할 때, 1 LSB에 가장 가까운 값은 무엇일까요?',
      },
      options: {
        zh: ['9.8 mV', '39.2 mV', '19.6 mV', '78.4 mV'],
        en: ['9.8 mV', '39.2 mV', '19.6 mV', '78.4 mV'],
        ja: ['9.8 mV', '39.2 mV', '19.6 mV', '78.4 mV'],
        ko: ['9.8 mV', '39.2 mV', '19.6 mV', '78.4 mV'],
      },
      answer: 2,
      explain: {
        zh: '$\\Delta = 5/(2^8-1) = 5/255 \\approx 19.61$ mV，约为 19.6 mV。9.8 mV 相当于按 9 位（$5/511$）计算；39.2 mV 是误按 7 位（$5/127\\approx 39.4$ mV）或把结果乘 2；78.4 mV 又放大了 4 倍。只有题目改用 $\\Delta=V_{REF}/2^n$（如 ADC0804 的 5 V/256）时才会得到 19.53 mV。',
        en: '$\\Delta = 5/(2^8-1) = 5/255 \\approx 19.61$ mV, about 19.6 mV. 9.8 mV corresponds to 9 bits ($5/511$); 39.2 mV comes from mistakenly using 7 bits ($5/127\\approx 39.4$ mV) or doubling; 78.4 mV is four times too large. Only if the problem uses $\\Delta=V_{REF}/2^n$ (like the ADC0804 span 5 V/256) do you get 19.53 mV.',
        ja: '$\\Delta = 5/(2^8-1) = 5/255 \\approx 19.61$ mV で、約 19.6 mV です。9.8 mV は 9 ビット（$5/511$）で計算した値、39.2 mV は 7 ビット（$5/127\\approx 39.4$ mV）と誤るか 2 倍した値、78.4 mV は 4 倍にした値です。$\\Delta=V_{REF}/2^n$（ADC0804 の 5 V/256 など）を使う問題なら 19.53 mV になります。',
        ko: '$\\Delta = 5/(2^8-1) = 5/255 \\approx 19.61$ mV로 약 19.6 mV입니다. 9.8 mV는 9비트($5/511$)로 계산한 값, 39.2 mV는 7비트($5/127\\approx 39.4$ mV)로 잘못 계산하거나 두 배 한 값, 78.4 mV는 네 배로 키운 값입니다. $\\Delta=V_{REF}/2^n$(ADC0804의 5 V/256 등)을 쓰는 문제라면 19.53 mV가 됩니다.',
      },
    },
    {
      question: {
        zh: '3 位并行比较型（Flash）ADC 需要多少个比较器？在常见 ADC 中，转换速度最快的是哪一种？',
        en: 'How many comparators does a 3-bit flash ADC need, and which ADC type is the fastest?',
        ja: '3 ビットの並列比較型（フラッシュ型）ADC に必要な比較器の数と、最も変換が速い方式はどれですか。',
        ko: '3비트 병렬 비교형(플래시) ADC에 필요한 비교기 수와, 가장 빠른 ADC 방식은 무엇일까요?',
      },
      options: {
        zh: ['7 个；并行比较型（Flash）', '8 个；逐次逼近型（SAR）', '3 个；双积分型', '15 个；并行比较型（Flash）'],
        en: ['7 comparators; flash (parallel)', '8 comparators; SAR', '3 comparators; dual-slope', '15 comparators; flash (parallel)'],
        ja: ['7 個；並列比較型（フラッシュ型）', '8 個；逐次比較型（SAR）', '3 個；双積分型', '15 個；並列比較型（フラッシュ型）'],
        ko: ['7개; 병렬 비교형(플래시)', '8개; 축차 비교형(SAR)', '3개; 이중 적분형', '15개; 병렬 비교형(플래시)'],
      },
      answer: 0,
      explain: {
        zh: '$n$ 位 Flash 需要 $2^n-1$ 个比较器，$2^3-1=7$；15 个是 4 位 Flash 的数目。Flash 所有比较器同时工作，转换时间只有一个比较器加编码器的延迟，速度最快；SAR 靠一个比较器做 $n$ 次迭代，双积分还要先积分再反积分，速度最慢。',
        en: 'An $n$-bit flash needs $2^n-1$ comparators, so $2^3-1=7$; 15 would be a 4-bit flash. All flash comparators work simultaneously, so the conversion takes only one comparator plus encoder delay and is the fastest; SAR iterates $n$ times with one comparator, and dual-slope integrates up and back down, making it the slowest.',
        ja: '$n$ ビットのフラッシュ型は $2^n-1$ 個の比較器が必要で、$2^3-1=7$ 個です。15 個は 4 ビットの場合です。フラッシュ型は全比較器が同時に動くので変換時間は比較器 1 段とエンコーダの遅延だけで最速、SAR は比較器 1 個で $n$ 回繰り返し、双積分型は積分と逆積分を行うため最も遅くなります。',
        ko: '$n$비트 플래시는 비교기가 $2^n-1$개 필요하므로 $2^3-1=7$개이고, 15개는 4비트 플래시의 수입니다. 플래시는 모든 비교기가 동시에 동작해 변환 시간이 비교기 한 단과 인코더 지연뿐이라 가장 빠르고, SAR은 비교기 하나로 $n$번 반복하며, 이중 적분형은 적분 후 역적분을 해 가장 느립니다.',
      },
    },
    {
      question: {
        zh: '按本课程教材的口径，数字万用表、精密数字电压表中最典型的 ADC 类型及其主要优点是？',
        en: 'According to the course textbook, which ADC type is most typical in digital multimeters and precision digital voltmeters, and what is its main advantage?',
        ja: 'この授業の教科書の立場で、ディジタルマルチメータや精密ディジタル電圧計に最も典型的な ADC の方式と、その主な利点はどれですか。',
        ko: '이 과정 교재 기준으로 디지털 멀티미터와 정밀 디지털 전압계에 가장 전형적인 ADC 방식과 그 주된 장점은 무엇일까요?',
      },
      options: {
        zh: ['并行比较型；转换最快', '逐次逼近型；转换时间与输入无关且精度最高', '计数型；转换时间固定为 $n$ 个时钟', '双积分型；对输入取平均值，精度高且抗 50 Hz 工频干扰'],
        en: ['Flash; fastest conversion', 'SAR; conversion time is independent of the input and accuracy is highest', 'Counter type; conversion time is fixed at $n$ clocks', 'Dual-slope; it averages the input, giving high accuracy and strong 50 Hz mains rejection'],
        ja: ['並列比較型；変換が最も速い', '逐次比較型；変換時間が入力に依存せず精度が最高', 'カウンタ型；変換時間が $n$ クロックで一定', '双積分型；入力を平均するので高精度で 50 Hz 商用電源妨害に強い'],
        ko: ['병렬 비교형; 변환이 가장 빠르다', '축차 비교형; 변환 시간이 입력과 무관하고 정밀도가 가장 높다', '카운터형; 변환 시간이 $n$클록으로 고정된다', '이중 적분형; 입력을 평균하므로 정밀도가 높고 50 Hz 상용 전원 간섭에 강하다'],
      },
      answer: 3,
      explain: {
        zh: '教材强调双积分型在 $T_1$ 内对输入积分，结果正比于输入平均值，能抑制高频噪声和 50 Hz 工频干扰（取 $T_1$ 为 20 ms 整数倍），精度高、成本低，因此是万用表和数字电压表的典型方案，缺点是 ms 级、较慢。Flash 最快但分辨率一般 ≤8 位；SAR 最常用于一般数据采集，但每个码仍要逐位比较、并非最高精度；计数型转换时间随输入变化，不是固定 $n$ 个时钟。',
        en: 'The textbook stresses that dual-slope integrates the input over $T_1$, so the result is proportional to the input average, rejecting high-frequency noise and 50 Hz mains interference (choose $T_1$ as an integer multiple of 20 ms); it is accurate and cheap, hence the classic multimeter and DVM choice, though slow (milliseconds). Flash is fastest but typically ≤8 bits; SAR is the everyday data-acquisition choice but still resolves bit by bit and is not the accuracy champion; counter-type conversion time varies with the input rather than being fixed at $n$ clocks.',
        ja: '教科書は、双積分型が $T_1$ の間に積分するため結果が入力平均に比例し、高周波ノイズや 50 Hz 商用電源妨害を抑えられる（$T_1$ を 20 ms の整数倍にする）点を強調します。高精度で低コストなのでマルチメータやディジタル電圧計の典型ですが、ms 級で遅いのが欠点です。フラッシュ型は最速でも分解能は通常 8 ビット以下、SAR 型は一般データ収集で最も多いものの 1 ビットずつ比較するので精度王ではなく、カウンタ型は変換時間が入力で変わり $n$ クロック固定ではありません。',
        ko: '교재는 이중 적분형이 $T_1$ 동안 입력을 적분해 결과가 입력 평균에 비례하고 고주파 잡음과 50 Hz 상용 전원 간섭을 억제한다는 점($T_1$을 20 ms의 정수배로 선택)을 강조합니다. 정밀도가 높고 값이 싸 멀티미터와 디지털 전압계의 전형이지만 ms급으로 느린 것이 단점입니다. 플래시는 가장 빠르지만 분해능이 보통 8비트 이하이고, SAR은 일반 데이터 수집에 가장 흔하지만 한 비트씩 비교하므로 정밀도 최고는 아니며, 카운터형은 변환 시간이 입력에 따라 달라져 $n$클록 고정이 아닙니다.',
      },
    },
  ],
  related: ['dac', 'comparator', 'opamp', 'memory'],
  lab: { engine: 'adc' },
  model3d: { kind: 'dip', label: 'ADC0804', pins: 20, bodyColor: '#1b1e24', accent: '#2a9d8f' },
  sources: [
    '数字电子技术 · 第10章 模数与数模转换器（10.2 A/D转换器）',
    '数字电子技术 · 第10章 10.2.2–10.2.4 并行比较/逐次比较/双积分A/D转换器',
    '数字电子技术 · 第10章 10.2.5–10.2.6 A/D转换器技术指标与集成A/D转换器',
    '核心讲义 · 数电 六、半导体存储器与 A/D、D/A 转换（6.3 A/D 转换器）',
    '核心讲义 · 数电 六、易忽略的判断题与选择题结论（双积分型与万用表）',
  ],
};

export default adc;
