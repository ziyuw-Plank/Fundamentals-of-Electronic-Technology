import type { ComponentDoc } from '../../types';

const crystalOscillator: ComponentDoc = {
  id: 'crystal-oscillator',
  course: 'analog',
  category: 'passive',
  chapter: 'digital-9',
  order: 16,
  level: 'advanced',
  name: { zh: '石英晶体振荡器', en: 'Crystal Oscillator', ja: '水晶発振子', ko: '수정 발진자' },
  alias: { zh: '晶振 / 石英晶体 / XTAL', en: 'Crystal / Quartz crystal / XTAL', ja: 'クリスタル / クォーツクリスタル / XTAL', ko: '크리스털 / 쿼츠 / XTAL' },
  symbol: 'crystal',
  tagline: {
    zh: '靠一块石英的机械共振“定音”，把频率锁在百万分之几以内的时钟源。',
    en: 'A sliver of quartz that rings at one precise frequency, locking a clock to within a few parts per million.',
    ja: '石英片の機械共振で周波数を決め、数百万分の一の精度でクロックを刻む発振子。',
    ko: '석영 조각의 기계적 공명으로 주파수를 정해, 수백만 분의 몇 이내로 클록을 고정합니다.',
  },
  analogy: {
    zh: '把石英晶体想成一支音叉：敲一下，它只按自己固定的音高振动，而且能响很久很久（高 Q 值）。电路每次把振动放大一点再送回晶体，它就持续发出纯净的“电学音调”。和普通 LC 谐振相比，音叉的“音高”几乎不受温度、电压和老化的影响，所以手表和单片机都靠它报时。',
    en: 'Picture the crystal as a tuning fork: strike it and it rings only at its own fixed pitch, for a very long time (high Q). The circuit keeps amplifying a little of that vibration and feeding it back, so the crystal sustains a pure electrical tone. Compared with an ordinary LC tank, the fork’s pitch barely shifts with temperature, supply voltage, or age, which is why watches and microcontrollers rely on it for timing.',
    ja: '水晶発振子は音叉のようなものです。一度たたくと、決まった音程で非常に長く鳴り続けます（高い Q 値）。回路はその振動を少し増幅して戻し続けるので、水晶は純粋な電気的な音を出し続けます。通常の LC 共振と比べ、音程が温度・電源電圧・経年変化でほとんどずれないため、腕時計やマイコンの時計源に使われます。',
    ko: '수정 발진자를 소리굽쇠라고 생각해 보세요. 한 번 두드리면 자기만의 일정한 음높이로 아주 오래 울립니다(Q 값이 매우 큼). 회로는 그 진동을 조금씩 증폭해 다시 돌려주므로 수정은 순수한 전기적 음을 계속 냅니다. 일반 LC 공진기와 달리 음높이가 온도, 전원 전압, 노화에 거의 흔들리지 않아 시계와 마이크로컨트롤러가 시간의 기준으로 삼습니다.',
  },
  overview: {
    zh: '石英晶体振荡器（晶振）利用石英的压电效应产生极稳定的频率，通常与反相放大器（如 CMOS 反相器）和两只负载电容构成 Pierce 振荡器，为单片机、数字芯片、射频收发机和实时时钟提供时钟。它的核心是一个在串联谐振频率 $f_s$ 附近等效为超高 Q 值 LC 谐振回路的压电振子：品质因数可达 $10^4$–$10^6$，频率稳定度通常为 ±10–50 ppm，远优于 RC 或 LC 振荡器。32.768 kHz 晶振经 $2^{15}$ 分频正好得到 1 Hz，是手表和实时时钟的标配；8 MHz、12 MHz、25 MHz 则常见于微控制器和 USB/以太网时钟。关键注意点：晶体本身只是无源选频元件，必须配合足够的环路增益和正确的负载电容 $C_L$ 才能起振并跑准频率，$C_L$ 不匹配或驱动过强都会导致频偏、起振慢甚至损坏。',
    en: 'A crystal oscillator uses the piezoelectric effect of quartz to generate an extremely stable frequency; paired with an inverting amplifier (often a CMOS inverter) and two load capacitors, it forms a Pierce oscillator that clocks microcontrollers, digital ICs, RF transceivers, and real-time clocks. At its heart is a quartz resonator that behaves like an ultra-high-Q LC tank near its series resonance $f_s$: Q reaches $10^4$–$10^6$ and stability is typically ±10–50 ppm, far better than RC or LC oscillators. A 32.768 kHz crystal divided by $2^{15}$ gives exactly 1 Hz, the standard for watches and RTCs, while 8 MHz, 12 MHz, and 25 MHz parts are common for microcontrollers and USB/Ethernet clocks. The key caveat: the crystal is only a passive frequency-selective element — it needs enough loop gain and the correct load capacitance $C_L$ to start and land on frequency, and a wrong $C_L$ or excessive drive causes frequency error, slow startup, or even damage.',
    ja: '水晶発振子は石英の圧電効果を利用して非常に安定な周波数を作る素子で、反転増幅器（多くは CMOS インバータ）と 2 個の負荷コンデンサと組み合わせてピアース発振器を構成し、マイコン、ディジタル IC、RF 送受信機、リアルタイムクロックにクロックを供給します。中心にあるのは直列共振周波数 $f_s$ 付近で超高 Q の LC 共振回路として振る舞う圧電振動子で、Q は $10^4$〜$10^6$、周波数安定度は通常 ±10〜50 ppm と、RC や LC 発振器よりはるかに優れています。32.768 kHz の水晶を $2^{15}$ 分周するとちょうど 1 Hz になり、腕時計や RTC の定番です。8 MHz、12 MHz、25 MHz はマイコンや USB・イーサネットのクロックによく使われます。注意点は、水晶自体は受動的な周波数選択素子にすぎず、十分なループ利得と正しい負荷容量 $C_L$ があって初めて発振し正確な周波数になることです。$C_L$ の不一致や過大な駆動は周波数ずれ、起動の遅れ、最悪では破損を招きます。',
    ko: '수정 발진자는 석영의 압전 효과를 이용해 매우 안정된 주파수를 만드는 소자로, 반전 증폭기(주로 CMOS 인버터)와 부하 커패시터 두 개를 함께 써서 피어스 발진기를 이루며 마이크로컨트롤러, 디지털 IC, RF 송수신기, 실시간 시계(RTC)에 클록을 공급합니다. 중심에는 직렬 공진 주파수 $f_s$ 부근에서 초고 Q LC 공진 회로처럼 동작하는 압전 진동자가 있습니다. Q는 $10^4$~$10^6$에 이르고 주파수 안정도는 보통 ±10~50 ppm으로 RC나 LC 발진기보다 훨씬 뛰어납니다. 32.768 kHz 수정을 $2^{15}$로 분주하면 정확히 1 Hz가 되어 손목시계와 RTC의 표준이고, 8 MHz, 12 MHz, 25 MHz는 마이크로컨트롤러와 USB·이더넷 클록에 흔히 쓰입니다. 핵심 주의점은 수정 자체가 수동적인 주파수 선택 소자일 뿐이라는 점입니다. 충분한 루프 이득과 올바른 부하 커패시턴스 $C_L$이 있어야 발진하고 주파수가 맞으며, $C_L$ 불일치나 과도한 구동은 주파수 오차, 느린 기동, 심하면 파손을 부릅니다.',
  },
  principle: [
    {
      title: { zh: '① 压电效应：把机械共振变成电学“定音叉”', en: '① Piezoelectric effect: mechanical resonance as an electrical tuning fork', ja: '① 圧電効果：機械共振を電気的な音叉に変える', ko: '① 압전 효과: 기계적 공명을 전기적 소리굽쇠로 바꾼다' },
      text: {
        zh: '石英（SiO₂）薄片两面镀上电极就构成压电振子：加电压它会微微伸缩（逆压电效应），被压缩或拉伸时又会在两端产生电荷（正压电效应）。当电信号的频率接近薄片的机械谐振频率时，电—机—电的能量转换效率最高，很小的电激励就能维持稳定的机械振动。正是这种机械谐振，而不是电子元件参数的偶然配合，决定了晶振极高的频率选择性和稳定性。',
        en: 'Plate both faces of a thin quartz (SiO₂) wafer with electrodes and you have a piezoelectric resonator: applying a voltage makes it stretch or bend slightly (inverse piezoelectric effect), and compressing or stretching it produces charge on the electrodes (direct piezoelectric effect). When the electrical signal frequency approaches the wafer’s mechanical resonance, electrical-to-mechanical-to-electrical energy transfer peaks and even a tiny electrical drive sustains steady vibration. This mechanical resonance, rather than a lucky pairing of electronic component values, gives the crystal its extreme frequency selectivity and stability.',
        ja: '石英（SiO₂）の薄片の両面に電極を付けると圧電振動子になります。電圧をかけるとわずかに伸縮し（逆圧電効果）、押したり引いたりすると両端に電荷が現れます（正圧電効果）。電気信号の周波数が薄片の機械共振周波数に近づくと、電気→機械→電気のエネルギー変換効率が最大になり、小さな電気的励振でも安定した機械振動が続きます。この機械共振が、素子定数の偶然の一致ではなく、水晶発振子の非常に高い周波数選択性と安定性を生み出します。',
        ko: '석영(SiO₂) 얇은 조각의 양면에 전극을 입히면 압전 진동자가 됩니다. 전압을 가하면 약간 늘거나 휘고(역압전 효과), 압축하거나 늘리면 전극 양단에 전하가 생깁니다(정압전 효과). 전기 신호의 주파수가 조각의 기계적 공명 주파수에 가까워지면 전기→기계→전기의 에너지 변환 효율이 가장 커져, 아주 작은 전기적 구동으로도 안정된 기계 진동이 유지됩니다. 전자 부품 값이 우연히 맞아떨어지는 것이 아니라 이 기계적 공명이 수정 발진자의 매우 높은 주파수 선택도와 안정도를 만들어 냅니다.',
      },
    },
    {
      title: { zh: '② 等效电路：动态支路 Lm-Cm-Rm 与静电容 C0', en: '② Equivalent circuit: motional branch Lm-Cm-Rm in parallel with C0', ja: '② 等価回路：動的枝 Lm-Cm-Rm と静電容量 C0 の並列', ko: '② 등가 회로: 동작 가지 Lm-Cm-Rm과 정전 커패시턴스 C0의 병렬' },
      text: {
        zh: '在电学上，晶体在谐振附近可等效为“动态支路 $L_m$-$C_m$-$R_m$”与静电容 $C_0$ 并联。$L_m$ 代表石英振动质量的惯性（实际可达几十 mH），$C_m$ 代表弹性（典型仅几十 fF），$R_m$ 代表机械摩擦损耗；$C_0$ 是电极与封装形成的静电容（约 1–7 pF）。以 8 MHz 晶体为例：$L_m\\approx10$ mH、$C_m\\approx40$ fF、$R_m\\approx50\\ \\Omega$、$C_0\\approx3$ pF。远离谐振时 $C_0$ 占主导，晶体看起来像一只几 pF 的小电容。',
        en: 'Electrically, near resonance the crystal behaves as a motional series branch $L_m$-$C_m$-$R_m$ in parallel with a static capacitance $C_0$. $L_m$ stands for the inertia of the vibrating quartz mass (tens of mH in real parts), $C_m$ for its elasticity (only tens of fF), and $R_m$ for mechanical friction losses; $C_0$ is the electrode and package capacitance (about 1–7 pF). For an 8 MHz crystal, typical values are $L_m\\approx10$ mH, $C_m\\approx40$ fF, $R_m\\approx50\\ \\Omega$, and $C_0\\approx3$ pF. Far from resonance $C_0$ dominates, so the crystal simply looks like a small capacitor of a few pF.',
        ja: '電気的には、共振付近の水晶は「動的枝 $L_m$-$C_m$-$R_m$」と静電容量 $C_0$ の並列回路で表せます。$L_m$ は振動する石英の質量の慣性（実物では数十 mH にもなる）、$C_m$ は弾性（わずか数十 fF）、$R_m$ は機械的摩擦損失、$C_0$ は電極とパッケージによる静電容量（約 1〜7 pF）です。8 MHz の水晶なら $L_m\\approx10$ mH、$C_m\\approx40$ fF、$R_m\\approx50\\ \\Omega$、$C_0\\approx3$ pF が典型例です。共振から離れると $C_0$ が支配的になり、水晶は数 pF の小さなコンデンサに見えます。',
        ko: '전기적으로는 공진 부근의 수정을 ‘동작 가지 $L_m$-$C_m$-$R_m$’와 정전 커패시턴스 $C_0$의 병렬 회로로 나타낼 수 있습니다. $L_m$은 진동하는 석영 질량의 관성(실제 부품에서 수십 mH), $C_m$은 탄성(겨우 수십 fF), $R_m$은 기계적 마찰 손실을 뜻하고, $C_0$는 전극과 패키지가 만드는 정전 커패시턴스(약 1~7 pF)입니다. 8 MHz 수정이면 $L_m\\approx10$ mH, $C_m\\approx40$ fF, $R_m\\approx50\\ \\Omega$, $C_0\\approx3$ pF가 전형적입니다. 공진에서 멀어지면 $C_0$가 지배해 수정은 몇 pF짜리 작은 커패시터처럼 보입니다.',
      },
    },
    {
      title: { zh: '③ 串联谐振 fs、并联谐振 fp 与极高的 Q', en: '③ Series resonance fs, parallel resonance fp, and the enormous Q', ja: '③ 直列共振 fs・並列共振 fp と非常に高い Q', ko: '③ 직렬 공진 fs, 병렬 공진 fp, 그리고 매우 높은 Q' },
      text: {
        zh: '动态支路自身的串联谐振发生在 $f_s=\\frac{1}{2\\pi\\sqrt{L_mC_m}}$，此时支路呈纯阻、阻抗最小，串联型振荡器就工作在这里。频率略升高时动态支路呈感性，它与 $C_0$ 在 $f_p=f_s\\sqrt{1+C_m/C_0}\\approx f_s\\left(1+\\frac{C_m}{2C_0}\\right)$ 处发生并联谐振，阻抗最大；在 $f_s$ 与 $f_p$ 之间晶体等效为一只大电感。品质因数 $Q=\\frac{2\\pi f_sL_m}{R_m}$：8 MHz、$L_m=10$ mH、$R_m=50\\ \\Omega$ 时 $Q\\approx10^4$，而普通 LC 回路只有约 $10^2$。这个例子中 $C_m/C_0=40/3\\approx0.0133$，所以 $f_p\\approx8\\times1.00667\\approx8.053$ MHz，仅比 $f_s$ 高约 53 kHz（0.67%）。',
        en: 'The motional branch itself resonates in series at $f_s=\\frac{1}{2\\pi\\sqrt{L_mC_m}}$, where it is purely resistive and the crystal impedance is minimal; series-resonant oscillators operate there. Slightly above that, the branch turns inductive and resonates with $C_0$ in parallel at $f_p=f_s\\sqrt{1+C_m/C_0}\\approx f_s\\left(1+\\frac{C_m}{2C_0}\\right)$, where impedance peaks; between $f_s$ and $f_p$ the crystal acts like a large inductor. Its quality factor is $Q=\\frac{2\\pi f_sL_m}{R_m}$: with 8 MHz, $L_m=10$ mH, and $R_m=50\\ \\Omega$, $Q\\approx10^4$, versus roughly $10^2$ for an ordinary LC tank. In this example $C_m/C_0=40/3\\approx0.0133$, so $f_p\\approx8\\times1.00667\\approx8.053$ MHz, only about 53 kHz (0.67%) above $f_s$.',
        ja: '動的枝そのものの直列共振は $f_s=\\frac{1}{2\\pi\\sqrt{L_mC_m}}$ で起こり、このとき枝は純抵抗性で水晶のインピーダンスは最小になります。直列共振型の発振器はここで動作します。少し高い周波数では動的枝が誘導性になり、$f_p=f_s\\sqrt{1+C_m/C_0}\\approx f_s\\left(1+\\frac{C_m}{2C_0}\\right)$ で $C_0$ と並列共振してインピーダンスが最大になります。$f_s$ と $f_p$ の間では水晶は大きなインダクタとして働きます。品質因数は $Q=\\frac{2\\pi f_sL_m}{R_m}$ で、8 MHz、$L_m=10$ mH、$R_m=50\\ \\Omega$ なら $Q\\approx10^4$ となり、通常の LC 共振回路の約 $10^2$ と比べて桁違いです。この例では $C_m/C_0=40/3\\approx0.0133$ なので、$f_p\\approx8\\times1.00667\\approx8.053$ MHz と、$f_s$ より約 53 kHz（0.67%）高いだけです。',
        ko: '동작 가지 자체의 직렬 공진은 $f_s=\\frac{1}{2\\pi\\sqrt{L_mC_m}}$에서 일어나며, 이때 가지는 순저항성이고 수정의 임피던스는 최소가 됩니다. 직렬 공진형 발진기가 여기서 동작합니다. 주파수가 조금 높아지면 동작 가지는 유도성이 되어 $f_p=f_s\\sqrt{1+C_m/C_0}\\approx f_s\\left(1+\\frac{C_m}{2C_0}\\right)$에서 $C_0$와 병렬 공진해 임피던스가 최대가 됩니다. $f_s$와 $f_p$ 사이에서 수정은 큰 인덕터처럼 동작합니다. 품질 계수는 $Q=\\frac{2\\pi f_sL_m}{R_m}$이며, 8 MHz, $L_m=10$ mH, $R_m=50\\ \\Omega$이면 $Q\\approx10^4$로 일반 LC 공진 회로의 약 $10^2$와 차원이 다릅니다. 이 예에서 $C_m/C_0=40/3\\approx0.0133$이므로 $f_p\\approx8\\times1.00667\\approx8.053$ MHz로, $f_s$보다 약 53 kHz(0.67%) 높을 뿐입니다.',
      },
    },
    {
      title: { zh: '④ Pierce 振荡器与负载电容 CL', en: '④ The Pierce oscillator and load capacitance CL', ja: '④ ピアース発振器と負荷容量 CL', ko: '④ 피어스 발진기와 부하 커패시턴스 CL' },
      text: {
        zh: '最常用的 Pierce 振荡器把晶体跨接在 CMOS 反相器的输入与输出之间：并联反馈电阻 $R_f$（约 1–10 MΩ）把反相器偏置在线性放大区，反相器本身提供约 180° 相移；晶体与两端对地的电容 $C_g$、$C_d$ 组成 $\\pi$ 型网络，在并联谐振附近再提供约 180° 相移，环路总相移 360° 且小信号环路增益大于 1 即可起振。晶体的负载电容 $C_L$ 等于 $C_g$、$C_d$ 的串联值再加杂散电容 $C_{stray}$：$C_L=\\frac{C_gC_d}{C_g+C_d}+C_{stray}$。若晶体标称 $C_L=12$ pF、$C_{stray}\\approx3$ pF，则常取 $C_g=C_d\\approx18$ pF（串联 9 pF 加 3 pF 得 12 pF）；负载电容配错会使频率偏离标称值，甚至不起振。',
        en: 'The most common Pierce oscillator connects the crystal between the input and output of a CMOS inverter: a parallel feedback resistor $R_f$ (about 1–10 MΩ) biases the inverter into its linear amplifying region, and the inverter itself provides roughly 180° of phase shift, while the crystal and the two grounded capacitors $C_g$ and $C_d$ form a $\\pi$ network that adds another ~180° near parallel resonance, giving a 360° loop with small-signal loop gain above 1 for startup. The crystal load capacitance is the series combination of $C_g$ and $C_d$ plus stray capacitance $C_{stray}$: $C_L=\\frac{C_gC_d}{C_g+C_d}+C_{stray}$. If the crystal specifies $C_L=12$ pF and $C_{stray}\\approx3$ pF, choose $C_g=C_d\\approx18$ pF (9 pF in series plus 3 pF gives 12 pF); a wrong load capacitance pulls the frequency off nominal or prevents oscillation.',
        ja: '最も一般的なピアース発振器は、水晶を CMOS インバータの入力と出力の間に接続します。並列帰還抵抗 $R_f$（約 1〜10 MΩ）がインバータを線形増幅領域にバイアスし、インバータ自体が約 180° の位相シフトを与えます。水晶と両端の対地コンデンサ $C_g$、$C_d$ が $\\pi$ 型回路を構成し、並列共振付近でさらに約 180° の位相シフトを与えるので、全ループ位相 360°、小信号ループ利得 1 以上で発振が立ち上がります。水晶の負荷容量は $C_g$ と $C_d$ の直列合成に浮遊容量 $C_{stray}$ を足したもので、$C_L=\\frac{C_gC_d}{C_g+C_d}+C_{stray}$ です。水晶の定格 $C_L=12$ pF、$C_{stray}\\approx3$ pF なら $C_g=C_d\\approx18$ pF（直列で 9 pF、+3 pF で 12 pF）が目安です。負荷容量を間違えると周波数がずれ、発振しないこともあります。',
        ko: '가장 흔한 피어스 발진기는 수정을 CMOS 인버터의 입력과 출력 사이에 겁니다. 병렬 피드백 저항 $R_f$(약 1~10 MΩ)가 인버터를 선형 증폭 영역에 바이어스하고 인버터 자체가 약 180°의 위상 이동을 제공하며, 수정과 양쪽의 접지 커패시터 $C_g$, $C_d$가 $\\pi$형 회로를 이루어 병렬 공진 부근에서 약 180°를 더 제공하므로 전체 루프 위상 360°, 소신호 루프 이득 1 이상이면 발진이 시작됩니다. 수정의 부하 커패시턴스는 $C_g$와 $C_d$의 직렬 합에 기생 커패시턴스 $C_{stray}$를 더한 값으로 $C_L=\\frac{C_gC_d}{C_g+C_d}+C_{stray}$입니다. 수정 정격 $C_L=12$ pF, $C_{stray}\\approx3$ pF라면 보통 $C_g=C_d\\approx18$ pF(직렬 9 pF + 3 pF = 12 pF)로 잡습니다. 부하 커패시턴스를 잘못 맞추면 주파수가 벗어나거나 아예 발진하지 않습니다.',
      },
    },
    {
      title: { zh: '⑤ 频率稳定度与 RC/LC 振荡器的比较', en: '⑤ Frequency stability and comparison with RC/LC oscillators', ja: '⑤ 周波数安定度と RC・LC 発振器との比較', ko: '⑤ 주파수 안정도와 RC/LC 발진기 비교' },
      text: {
        zh: '晶振的精度用 ppm（百万分之一）衡量：±20 ppm 相当于每 1 MHz 偏 ±20 Hz，32.768 kHz 手表晶振在 20 ppm 下每天约差 ±1.7 s（$20\\times10^{-6}\\times86400$ s）。实际频偏来自初始公差、温度、老化和负载电容偏差，常见全温区总精度约 ±30–100 ppm，远优于 RC 文氏桥振荡器（约 0.1%–1%）和普通 LC 振荡器（约 0.01%–0.1%）。代价是频率出厂后基本固定、不能宽带调谐；需要其他频率时用 $2^{15}$ 分频（32.768 kHz → 1 Hz）、PLL 倍频或更换晶体。',
        en: 'Crystal accuracy is measured in ppm (parts per million): ±20 ppm means ±20 Hz per MHz, and a 32.768 kHz watch crystal at 20 ppm drifts by about ±1.7 s per day ($20\\times10^{-6}\\times86400$ s). Real error comes from initial tolerance, temperature, aging, and load-capacitance error, so total accuracy over temperature is commonly ±30–100 ppm — far better than an RC Wien-bridge oscillator (about 0.1%–1%) or an ordinary LC oscillator (about 0.01%–0.1%). The trade-off is a frequency that is essentially fixed at manufacture and cannot be tuned over a wide band; to get other frequencies, divide by $2^{15}$ (32.768 kHz → 1 Hz), multiply with a PLL, or fit a different crystal.',
        ja: '水晶発振子の精度は ppm（百万分の一）で表します。±20 ppm は 1 MHz あたり ±20 Hz に相当し、32.768 kHz の腕時計用水晶が 20 ppm ずれると 1 日あたり約 ±1.7 秒の誤差になります（$20\\times10^{-6}\\times86400$ s）。実際のずれは初期公差、温度、経年変化、負荷容量の誤差から生じ、全温度範囲の総合精度は通常 ±30〜100 ppm で、RC ウィーンブリッジ発振器（約 0.1%〜1%）や通常の LC 発振器（約 0.01%〜0.1%）よりはるかに優れています。代償として、周波数は製造後にほぼ固定され、広帯域には同調できません。別の周波数が必要なら $2^{15}$ 分周（32.768 kHz → 1 Hz）、PLL による逓倍、または水晶の交換を使います。',
        ko: '수정의 정밀도는 ppm(백만분율)로 나타냅니다. ±20 ppm은 1 MHz당 ±20 Hz에 해당하며, 32.768 kHz 손목시계용 수정이 20 ppm 벗어나면 하루에 약 ±1.7초 오차가 납니다($20\\times10^{-6}\\times86400$ s). 실제 오차는 초기 허용차, 온도, 노화, 부하 커패시턴스 오차에서 생기며, 전 온도 범위 총정밀도는 보통 ±30~100 ppm으로 RC 빈 브리지 발진기(약 0.1%~1%)나 일반 LC 발진기(약 0.01%~0.1%)보다 훨씬 우수합니다. 대가는 주파수가 제조 후 사실상 고정되어 넓은 대역으로 튜닝할 수 없다는 점입니다. 다른 주파수가 필요하면 $2^{15}$ 분주(32.768 kHz → 1 Hz), PLL 체배, 또는 다른 수정으로 바꿉니다.',
      },
    },
  ],
  pins: [
    {
      name: '1',
      role: {
        zh: '晶体端子 1（无极性）：Pierce 电路中接反相器输入端（OSC_IN）；串联谐振电路中接信号通路一端。',
        en: 'Crystal terminal 1 (non-polar): connect to the inverter input (OSC_IN) in a Pierce circuit, or to one end of the signal path in a series-resonant circuit.',
        ja: '水晶端子 1（無極性）：ピアース回路ではインバータ入力（OSC_IN）へ、直列共振回路では信号経路の片側へ接続します。',
        ko: '수정 단자 1(무극성): 피어스 회로에서는 인버터 입력(OSC_IN)에, 직렬 공진 회로에서는 신호 경로의 한쪽에 연결합니다.',
      },
    },
    {
      name: '2',
      role: {
        zh: '晶体端子 2（无极性）：Pierce 电路中接反相器输出端（OSC_OUT）；两端分别经负载电容 $C_g$、$C_d$ 接地，走线尽量短以减小杂散电容。',
        en: 'Crystal terminal 2 (non-polar): connect to the inverter output (OSC_OUT) in a Pierce circuit; each side connects to ground through load capacitors $C_g$ and $C_d$, with short traces to minimize stray capacitance.',
        ja: '水晶端子 2（無極性）：ピアース回路ではインバータ出力（OSC_OUT）へ接続します。両端はそれぞれ負荷コンデンサ $C_g$、$C_d$ を介して接地し、浮遊容量を減らすため配線は短くします。',
        ko: '수정 단자 2(무극성): 피어스 회로에서는 인버터 출력(OSC_OUT)에 연결합니다. 양쪽은 각각 부하 커패시터 $C_g$, $C_d$를 거쳐 접지하며, 기생 커패시턴스를 줄이도록 배선을 짧게 합니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '标称频率', en: 'Nominal frequency', ja: '公称周波数', ko: '공칭 주파수' },
      value: { zh: '32.768 kHz（RTC/手表）；常见 4–50 MHz（如 8.000 MHz、12 MHz、25 MHz）', en: '32.768 kHz (RTC/watches); commonly 4–50 MHz (e.g., 8.000 MHz, 12 MHz, 25 MHz)', ja: '32.768 kHz（RTC・腕時計）、一般に 4〜50 MHz（8.000 MHz、12 MHz、25 MHz など）', ko: '32.768 kHz(RTC·손목시계), 보통 4~50 MHz(8.000 MHz, 12 MHz, 25 MHz 등)' },
    },
    {
      label: { zh: '频率精度 / 稳定度', en: 'Frequency tolerance / stability', ja: '周波数精度・安定度', ko: '주파수 정밀도·안정도' },
      value: { zh: '±10–50 ppm（25 °C）；全温区常见 ±30–100 ppm，老化约 ±1–5 ppm/年', en: '±10–50 ppm at 25 °C; typically ±30–100 ppm over temperature, aging about ±1–5 ppm/year', ja: '±10〜50 ppm（25 °C）、全温度範囲で通常 ±30〜100 ppm、経年変化は約 ±1〜5 ppm/年', ko: '±10~50 ppm(25 °C), 전 온도 범위 보통 ±30~100 ppm, 노화 약 ±1~5 ppm/년' },
    },
    {
      label: { zh: '负载电容 $C_L$', en: 'Load capacitance $C_L$', ja: '負荷容量 $C_L$', ko: '부하 커패시턴스 $C_L$' },
      value: { zh: '并联谐振型标称 8 / 12 / 18 / 20 pF；32.768 kHz 常为 12.5 pF', en: '8 / 12 / 18 / 20 pF for parallel-resonant types; 12.5 pF common for 32.768 kHz', ja: '並列共振型は 8 / 12 / 18 / 20 pF、32.768 kHz では 12.5 pF が一般的', ko: '병렬 공진형은 8 / 12 / 18 / 20 pF, 32.768 kHz는 12.5 pF가 흔함' },
    },
    {
      label: { zh: '等效串联电阻 ESR（$R_m$）', en: 'Equivalent series resistance ESR ($R_m$)', ja: '等価直列抵抗 ESR（$R_m$）', ko: '등가 직렬 저항 ESR($R_m$)' },
      value: { zh: '8 MHz 约 30–100 Ω；32.768 kHz 约 30–70 kΩ', en: 'About 30–100 Ω at 8 MHz; about 30–70 kΩ at 32.768 kHz', ja: '8 MHz で約 30〜100 Ω、32.768 kHz で約 30〜70 kΩ', ko: '8 MHz에서 약 30~100 Ω, 32.768 kHz에서 약 30~70 kΩ' },
    },
    {
      label: { zh: '品质因数 Q', en: 'Quality factor Q', ja: '品質因数 Q', ko: '품질 계수 Q' },
      value: { zh: '约 $10^4$–$10^6$（典型 $10^4$–$10^5$）', en: 'About $10^4$–$10^6$ (typically $10^4$–$10^5$)', ja: '約 $10^4$〜$10^6$（典型 $10^4$〜$10^5$）', ko: '약 $10^4$~$10^6$(보통 $10^4$~$10^5$)' },
    },
    {
      label: { zh: '静电容 $C_0$', en: 'Static capacitance $C_0$', ja: '静電容量 $C_0$', ko: '정전 커패시턴스 $C_0$' },
      value: { zh: '约 1–7 pF（典型 2–4 pF）', en: 'About 1–7 pF (typically 2–4 pF)', ja: '約 1〜7 pF（典型 2〜4 pF）', ko: '약 1~7 pF(보통 2~4 pF)' },
    },
  ],
  formulas: [
    {
      title: { zh: '串联谐振频率', en: 'Series resonant frequency', ja: '直列共振周波数', ko: '직렬 공진 주파수' },
      tex: String.raw`f_s=\frac{1}{2\pi\sqrt{L_mC_m}}`,
      note: { zh: '动态支路 $L_m$-$C_m$ 自身的谐振；此时晶体呈纯阻、阻抗最小，串联型振荡器工作于此。', en: 'Resonance of the motional branch $L_m$-$C_m$ itself; the crystal is resistive with minimum impedance, and series-mode oscillators run here.', ja: '動的枝 $L_m$-$C_m$ 自体の共振です。水晶は純抵抗性でインピーダンス最小となり、直列型発振器はここで動作します。', ko: '동작 가지 $L_m$-$C_m$ 자체의 공진입니다. 이때 수정은 순저항성이고 임피던스가 최소이며, 직렬형 발진기가 여기서 동작합니다.' },
    },
    {
      title: { zh: '并联谐振频率', en: 'Parallel resonant frequency', ja: '並列共振周波数', ko: '병렬 공진 주파수' },
      tex: String.raw`f_p=f_s\sqrt{1+\frac{C_m}{C_0}}\approx f_s\left(1+\frac{C_m}{2C_0}\right)`,
      note: { zh: '动态支路呈感性并与 $C_0$ 谐振，$f_p$ 略高于 $f_s$；在 $f_s<f<f_p$ 区间晶体呈感性，可替代电感。', en: 'The inductive motional branch resonates with $C_0$; $f_p$ sits slightly above $f_s$, and between $f_s$ and $f_p$ the crystal is inductive and can replace an inductor.', ja: '誘導性になった動的枝が $C_0$ と共振します。$f_p$ は $f_s$ よりわずかに高く、$f_s<f<f_p$ では水晶は誘導性で、インダクタの代わりに使えます。', ko: '유도성이 된 동작 가지가 $C_0$와 공진합니다. $f_p$는 $f_s$보다 약간 높으며, $f_s<f<f_p$ 구간에서 수정은 유도성이라 인덕터를 대신할 수 있습니다.' },
    },
    {
      title: { zh: '品质因数', en: 'Quality factor', ja: '品質因数', ko: '품질 계수' },
      tex: String.raw`Q=\frac{2\pi f_sL_m}{R_m}=\frac{1}{2\pi f_sC_mR_m}`,
      note: { zh: '$L_m$ 大、$R_m$ 小使 Q 极高（$10^4$–$10^6$），频率稳定度远高于 LC 回路；例：8 MHz、$L_m=10$ mH、$R_m=50\\ \\Omega$ 得 $Q\\approx10^4$。', en: 'Large $L_m$ and small $R_m$ make Q enormous ($10^4$–$10^6$), far above an LC tank; example: 8 MHz, $L_m=10$ mH, $R_m=50\\ \\Omega$ gives $Q\\approx10^4$.', ja: '$L_m$ が大きく $R_m$ が小さいため Q は非常に高く（$10^4$〜$10^6$）、LC 共振回路より安定です。例：8 MHz、$L_m=10$ mH、$R_m=50\\ \\Omega$ で $Q\\approx10^4$。', ko: '$L_m$이 크고 $R_m$이 작아 Q가 대단히 높으며($10^4$~$10^6$), LC 공진 회로보다 훨씬 안정합니다. 예: 8 MHz, $L_m=10$ mH, $R_m=50\\ \\Omega$이면 $Q\\approx10^4$입니다.' },
    },
    {
      title: { zh: '带负载电容的谐振频率', en: 'Resonant frequency with load capacitance', ja: '負荷容量を含む共振周波数', ko: '부하 커패시턴스를 포함한 공진 주파수' },
      tex: String.raw`f_L\approx f_s\left(1+\frac{C_m}{2(C_0+C_L)}\right)`,
      note: { zh: '实际 Pierce 电路的工作频率由 $C_L$ 决定；$C_L$ 越大越靠近 $f_s$，标称 $C_L$ 不符会产生 ppm 级频偏。', en: 'The actual Pierce operating frequency depends on $C_L$; a larger $C_L$ pulls it closer to $f_s$, and a mismatch with the specified $C_L$ causes a ppm-level frequency error.', ja: '実際のピアース回路の動作周波数は $C_L$ で決まります。$C_L$ が大きいほど $f_s$ に近づき、定格 $C_L$ と合わないと ppm レベルの周波数ずれになります。', ko: '실제 피어스 회로의 동작 주파수는 $C_L$이 결정합니다. $C_L$이 클수록 $f_s$에 가까워지고, 정격 $C_L$과 맞지 않으면 ppm 수준의 주파수 오차가 생깁니다.' },
    },
    {
      title: { zh: 'Pierce 负载电容', en: 'Pierce load-capacitor relation', ja: 'ピアース回路の負荷容量', ko: '피어스 부하 커패시턴스' },
      tex: String.raw`C_L=\frac{C_gC_d}{C_g+C_d}+C_{stray}`,
      note: { zh: '$C_g$、$C_d$ 为晶体两端对地电容，$C_{stray}$ 为引脚与 PCB 杂散电容（约 2–5 pF）；$C_L=12$ pF 时常用 $C_g=C_d\\approx18$ pF。', en: '$C_g$ and $C_d$ are the capacitors from each crystal pin to ground, and $C_{stray}$ is pin plus PCB stray capacitance (about 2–5 pF); for $C_L=12$ pF, $C_g=C_d\\approx18$ pF is typical.', ja: '$C_g$、$C_d$ は水晶の両端からグランドへのコンデンサ、$C_{stray}$ はピンと PCB の浮遊容量（約 2〜5 pF）です。$C_L=12$ pF なら $C_g=C_d\\approx18$ pF が目安です。', ko: '$C_g$, $C_d$는 수정 양 끝에서 접지로 가는 커패시터이고 $C_{stray}$는 핀과 PCB의 기생 커패시턴스(약 2~5 pF)입니다. $C_L=12$ pF이면 보통 $C_g=C_d\\approx18$ pF로 잡습니다.' },
    },
  ],
  applications: [
    {
      title: { zh: '单片机与数字芯片的主时钟', en: 'Main clock for microcontrollers and digital ICs', ja: 'マイコン・ディジタル IC のメインクロック', ko: '마이크로컨트롤러·디지털 IC의 메인 클록' },
      text: {
        zh: '8 MHz、12 MHz、16 MHz 或 25 MHz 晶体跨接在单片机的 OSC_IN/OSC_OUT 引脚上，配合片内反相器和两只负载电容起振，再经内部倍频/分频得到 CPU 主频与外设时钟，是嵌入式板卡上最常见的时钟源。',
        en: 'An 8 MHz, 12 MHz, 16 MHz, or 25 MHz crystal across a microcontroller’s OSC_IN/OSC_OUT pins, together with the on-chip inverter and two load capacitors, oscillates and is then multiplied or divided internally to make the CPU and peripheral clocks — the most common clock source on embedded boards.',
        ja: '8 MHz、12 MHz、16 MHz、25 MHz などの水晶をマイコンの OSC_IN/OSC_OUT ピン間に接続し、内蔵インバータと 2 個の負荷コンデンサで発振させ、内部で逓倍・分周して CPU や周辺回路のクロックを作ります。組込み基板で最も一般的なクロック源です。',
        ko: '8 MHz, 12 MHz, 16 MHz, 25 MHz 수정을 마이크로컨트롤러의 OSC_IN/OSC_OUT 핀 사이에 연결하고 내장 인버터와 부하 커패시터 두 개로 발진시킨 뒤, 내부에서 체배·분주해 CPU와 주변장치 클록을 만듭니다. 임베디드 보드에서 가장 흔한 클록원입니다.',
      },
    },
    {
      title: { zh: '实时时钟与手表：32.768 kHz → 1 Hz', en: 'Real-time clocks and watches: 32.768 kHz → 1 Hz', ja: 'リアルタイムクロックと腕時計：32.768 kHz → 1 Hz', ko: '실시간 시계와 손목시계: 32.768 kHz → 1 Hz' },
      text: {
        zh: '32.768 kHz 晶体配 12.5 pF 负载电容，经 $2^{15}=32768$ 级二分频正好得到 1 Hz 秒脉冲，用于电子表、实时时钟芯片和低功耗定时唤醒；微安级功耗让它能靠纽扣电池运行数年。',
        en: 'A 32.768 kHz crystal with a 12.5 pF load capacitance is divided by $2^{15}=32768$ to produce an exact 1 Hz tick for watches, real-time clock chips, and low-power wake-up timers; microamp-level consumption lets it run for years on a coin cell.',
        ja: '32.768 kHz の水晶に 12.5 pF の負荷容量を付け、$2^{15}=32768$ 段の 2 分周でちょうど 1 Hz の秒パルスを作ります。電子時計、リアルタイムクロック IC、低消費電力のタイマ起動に使われ、マイクロアンペア級の消費電流ならボタン電池で数年動きます。',
        ko: '32.768 kHz 수정에 12.5 pF 부하 커패시턴스를 붙이고 $2^{15}=32768$단 2분주를 거치면 정확히 1 Hz 초 펄스가 나옵니다. 전자시계, 실시간 시계 IC, 저전력 타이머 깨우기에 쓰이며, 마이크로암페어 수준 소비 전류 덕분에 코인 전지로 몇 년을 갑니다.',
      },
    },
    {
      title: { zh: '射频本振与通信参考时钟', en: 'RF local oscillators and communication reference clocks', ja: 'RF 局部発振器と通信の基準クロック', ko: 'RF 국부 발진기와 통신 기준 클록' },
      text: {
        zh: '射频收发机的本振参考、锁相环（PLL）基准以及 USB、以太网等接口的时钟，都要求极低的相位噪声和 ppm 级频率精度，通常采用晶体或温度补偿晶振（TCXO）。',
        en: 'RF transceiver local-oscillator references, phase-locked loop (PLL) references, and clocks for USB, Ethernet, and other interfaces demand very low phase noise and ppm-level accuracy, so they use crystals or temperature-compensated crystal oscillators (TCXOs).',
        ja: 'RF 送受信機の局部発振器の基準、PLL（位相同期ループ）の基準、USB やイーサネットなどのインタフェースクロックには、非常に低い位相雑音と ppm 級の周波数精度が必要で、水晶や温度補償水晶発振器（TCXO）が使われます。',
        ko: 'RF 송수신기의 국부 발진 기준, 위상 고정 루프(PLL) 기준, USB·이더넷 등 인터페이스 클록은 매우 낮은 위상 잡음과 ppm 수준의 주파수 정밀도를 요구하므로 수정이나 온도 보상 수정 발진기(TCXO)를 사용합니다.',
      },
    },
    {
      title: { zh: '仪器时基与工业、汽车电子', en: 'Instrument timebases and industrial/automotive electronics', ja: '計測器のタイムベースと産業・車載電子機器', ko: '계측기 시계 기준과 산업·자동차 전자' },
      text: {
        zh: '频率计、信号发生器、工业控制器和汽车电子都依赖晶体提供稳定时基；在 −40～+85 °C 或更宽温度范围内工作时，选型必须校核总频率公差和起振余量。',
        en: 'Frequency counters, signal generators, industrial controllers, and automotive electronics all rely on crystals for a stable timebase; for operation over −40 to +85 °C or wider, check the total frequency tolerance and startup margin during part selection.',
        ja: '周波数カウンタ、信号発生器、産業用コントローラ、車載電子機器は、水晶による安定したタイムベースに支えられています。−40〜+85 °C またはそれ以上の温度範囲で使う場合は、部品選定時に総合周波数公差と発振余裕を確認する必要があります。',
        ko: '주파수 카운터, 신호 발생기, 산업용 컨트롤러, 자동차 전자장치는 모두 안정된 시계 기준을 위해 수정에 의존합니다. −40~+85 °C 또는 그 이상의 온도 범위에서 동작하려면 부품 선정 시 전체 주파수 허용차와 발진 여유를 반드시 확인해야 합니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '以为晶体自己就会振荡', en: 'Expecting the crystal to oscillate on its own', ja: '水晶だけで発振すると思い込む', ko: '수정 혼자서 발진한다고 생각한다' },
      text: {
        zh: '晶体是无源谐振器，不会自己产生能量；必须有反相放大器提供增益、反馈电阻 $R_f$ 把它偏置在线性区，并配好 $C_g$、$C_d$ 才能构成 Pierce 振荡器。芯片 OSC 引脚内部通常已集成反相器和 $R_f$，但外部负载电容仍要按数据手册接好。',
        en: 'A crystal is a passive resonator and generates no energy by itself; it needs an inverting amplifier for gain, a feedback resistor $R_f$ to bias that amplifier into its linear region, and the proper $C_g$ and $C_d$ to form a Pierce oscillator. Chip oscillator pins usually include the inverter and $R_f$ internally, but the external load capacitors must still match the datasheet.',
        ja: '水晶は受動共振器で、自力ではエネルギーを作れません。利得を与える反転増幅器、それを線形領域にバイアスする帰還抵抗 $R_f$、適切な $C_g$、$C_d$ があって初めてピアース発振器になります。チップの OSC ピンには通常インバータと $R_f$ が内蔵されていますが、外付け負荷コンデンサはデータシートに従って付ける必要があります。',
        ko: '수정은 수동 공진기라 스스로 에너지를 만들지 못합니다. 이득을 주는 반전 증폭기, 증폭기를 선형 영역에 바이어스하는 피드백 저항 $R_f$, 알맞은 $C_g$, $C_d$가 있어야 피어스 발진기가 됩니다. 칩의 OSC 핀에는 보통 인버터와 $R_f$가 내장되어 있지만, 외부 부하 커패시터는 데이터시트대로 달아야 합니다.',
      },
    },
    {
      title: { zh: '串联型与并联型混用，或负载电容配错', en: 'Mixing series and parallel types, or mis-sizing the load capacitors', ja: '直列型と並列型の混同、負荷容量の誤り', ko: '직렬형·병렬형 혼용 또는 부하 커패시턴스 오선정' },
      text: {
        zh: '并联谐振型晶体按指定 $C_L$（如 12 pF 或 18 pF）标定频率，串联谐振型则在指定串联电阻条件下标定；把两者混用或负载电容偏离标称值，会让实际频率偏离几十 ppm，严重时根本无法起振。选型时务必确认电路工作模式与晶体规格一致。',
        en: 'A parallel-resonant crystal is calibrated at its specified $C_L$ (say 12 pF or 18 pF), while a series-resonant part is calibrated under a specified series resistance; mixing the two or missing the nominal load capacitance shifts the frequency by tens of ppm or even prevents startup. Always confirm that the circuit mode matches the crystal specification.',
        ja: '並列共振型の水晶は指定の $C_L$（例：12 pF や 18 pF）で周波数を校正し、直列共振型は指定の直列抵抗条件で校正します。両者を混用したり負荷容量が定格から外れたりすると、周波数が数十 ppm ずれ、ひどい場合は発振しません。回路の動作モードと水晶の仕様が一致するか必ず確認しましょう。',
        ko: '병렬 공진형 수정은 지정된 $C_L$(예: 12 pF 또는 18 pF)에서 주파수를 교정하고, 직렬 공진형은 지정된 직렬 저항 조건에서 교정합니다. 둘을 혼용하거나 부하 커패시턴스가 정격에서 벗어나면 주파수가 수십 ppm 어긋나고 심하면 발진 자체가 되지 않습니다. 회로 동작 모드와 수정 규격이 맞는지 반드시 확인하세요.',
      },
    },
    {
      title: { zh: '走线过长、杂散电容和金属外壳没处理', en: 'Long traces, stray capacitance, and an unhandled metal case', ja: '長い配線・浮遊容量・金属ケースの扱い忘れ', ko: '긴 배선, 기생 커패시턴스, 금속 케이스 미처리' },
      text: {
        zh: '晶振引脚到芯片的走线电感、相邻信号线的耦合电容都会叠加进 $C_L$，使频率偏移或起振变慢；晶体应紧靠芯片放置，远离高频开关节点，不要在其下方走高速线，金属外壳封装应接地以屏蔽干扰。',
        en: 'Trace inductance from the crystal to the chip and coupling capacitance from nearby signal lines add to $C_L$, shifting the frequency or slowing startup; place the crystal right next to the IC, keep it away from high-frequency switching nodes, avoid routing fast traces beneath it, and ground the metal can for shielding.',
        ja: '水晶からチップまでの配線インダクタンスや隣接信号線との結合容量は $C_L$ に加算され、周波数ずれや起動遅れの原因になります。水晶は IC のすぐ近くに置き、高周波スイッチングノードから離し、真下に高速配線を通さないようにし、金属ケースはシールドのため接地します。',
        ko: '수정에서 칩까지의 배선 인덕턴스와 인접 신호선의 결합 커패시턴스는 $C_L$에 더해져 주파수를 밀거나 기동을 늦춥니다. 수정은 IC 바로 옆에 두고, 고주파 스위칭 노드에서 멀리하며, 아래로 고속 배선을 지나게 하지 말고, 금속 케이스는 차폐를 위해 접지하세요.',
      },
    },
    {
      title: { zh: '驱动过强或 ESR 不匹配', en: 'Overdriving the crystal or mismatching ESR', ja: '過大駆動や ESR の不一致', ko: '과도한 구동 또는 ESR 불일치' },
      text: {
        zh: '反相器过强又不加串联限流电阻时，驱动功率可能超过晶体额定驱动电平（drive level），导致频率老化加快甚至石英片开裂；反之，32.768 kHz 等高 ESR 晶体遇到增益不足的反相器会起振困难。设计时要校核驱动电平与负阻余量，必要时串入阻尼电阻或换用低 ESR 晶体。',
        en: 'If the inverter is too strong and no series damping resistor is fitted, the drive power can exceed the crystal’s rated drive level, accelerating aging or even cracking the quartz; conversely, a high-ESR crystal such as a 32.768 kHz part may fail to start with a low-gain inverter. Check drive level and negative-resistance margin, and add a series resistor or choose a lower-ESR crystal when needed.',
        ja: 'インバータが強すぎて直列制限抵抗がないと、駆動電力が水晶の定格駆動レベルを超え、経年劣化を早めたり石英片を割ったりすることがあります。逆に 32.768 kHz のような高 ESR の水晶は、利得の低いインバータでは起動しにくくなります。設計時には駆動レベルと負性抵抗の余裕を確認し、必要ならダンピング抵抗を直列に入れるか低 ESR の水晶を選びます。',
        ko: '인버터가 너무 강한데 직렬 제한 저항이 없으면 구동 전력이 수정의 정격 구동 레벨을 넘어 노화를 앞당기거나 석영 조각이 갈라질 수 있습니다. 반대로 32.768 kHz처럼 ESR이 높은 수정은 이득이 낮은 인버터에서 기동이 어렵습니다. 설계 시 구동 레벨과 네거티브 저항 여유를 확인하고, 필요하면 직렬 댐핑 저항을 넣거나 ESR이 낮은 수정을 고르세요.',
      },
    },
  ],
  examTips: {
    zh: [
      '等效电路：动态支路 $L_m$-$C_m$-$R_m$ 与静电容 $C_0$ 并联；$L_m$ 为 mH 级、$C_m$ 为 fF 级、$C_0$ 为几 pF。',
      '$f_s=\\frac{1}{2\\pi\\sqrt{L_mC_m}}$ 是串联谐振（支路纯阻、阻抗最小）；$f_p=f_s\\sqrt{1+C_m/C_0}$ 略高于 $f_s$，两者之间晶体呈感性。',
      'Q 极高（$10^4$–$10^6$），所以石英晶体振荡器的频率稳定度最高；RC/LC 振荡器 Q 低、稳定度差，但便于调频。',
      'Pierce 振荡器 = 反相放大器 + 晶体 + 两只负载电容；$C_L$ 与晶体标称值匹配，环路满足 360° 相移和增益 ≥ 1 才能起振。',
    ],
    en: [
      'Equivalent circuit: motional branch $L_m$-$C_m$-$R_m$ in parallel with $C_0$; $L_m$ is in mH, $C_m$ in fF, and $C_0$ in pF.',
      '$f_s=\\frac{1}{2\\pi\\sqrt{L_mC_m}}$ is series resonance (branch resistive, impedance minimum); $f_p=f_s\\sqrt{1+C_m/C_0}$ lies slightly higher, and the crystal is inductive between them.',
      'Q is enormous ($10^4$–$10^6$), giving crystal oscillators the best frequency stability; RC/LC oscillators have lower Q and stability but are easier to tune.',
      'Pierce oscillator = inverting amplifier + crystal + two load capacitors; match $C_L$ to the crystal and satisfy 360° loop phase plus gain ≥ 1 for startup.',
    ],
    ja: [
      '等価回路：動的枝 $L_m$-$C_m$-$R_m$ と静電容量 $C_0$ の並列。$L_m$ は mH 級、$C_m$ は fF 級、$C_0$ は数 pF。',
      '$f_s=\\frac{1}{2\\pi\\sqrt{L_mC_m}}$ は直列共振（枝は純抵抗性でインピーダンス最小）、$f_p=f_s\\sqrt{1+C_m/C_0}$ はわずかに高く、その間で水晶は誘導性になります。',
      'Q が非常に高い（$10^4$〜$10^6$）ため、水晶発振器は周波数安定度が最も高い。RC・LC 発振器は Q が低く安定度は劣りますが同調しやすいです。',
      'ピアース発振器＝反転増幅器＋水晶＋負荷コンデンサ 2 個。$C_L$ を水晶の定格に合わせ、ループ位相 360° と利得 1 以上を満たす必要があります。',
    ],
    ko: [
      '등가 회로: 동작 가지 $L_m$-$C_m$-$R_m$와 정전 커패시턴스 $C_0$의 병렬. $L_m$은 mH급, $C_m$은 fF급, $C_0$는 몇 pF입니다.',
      '$f_s=\\frac{1}{2\\pi\\sqrt{L_mC_m}}$는 직렬 공진(가지가 순저항성, 임피던스 최소)이고, $f_p=f_s\\sqrt{1+C_m/C_0}$는 그보다 약간 높으며 그 사이에서 수정은 유도성입니다.',
      'Q가 대단히 높아($10^4$~$10^6$) 수정 발진기의 주파수 안정도가 가장 뛰어납니다. RC/LC 발진기는 Q와 안정도가 낮지만 주파수를 맞추기 쉽습니다.',
      '피어스 발진기 = 반전 증폭기 + 수정 + 부하 커패시터 두 개. $C_L$을 수정 정격에 맞추고 루프 위상 360°, 이득 1 이상을 만족해야 발진합니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '在石英晶体的等效电路中，哪个元件代表振动质量的惯性（动态电感）？',
        en: 'In the crystal equivalent circuit, which element represents the inertia of the vibrating mass (the motional inductance)?',
        ja: '水晶の等価回路で、振動する質量の慣性（動的インダクタンス）を表す素子はどれ？',
        ko: '수정 등가 회로에서 진동하는 질량의 관성(동작 인덕턴스)을 나타내는 소자는 무엇일까요?',
      },
      options: {
        zh: ['$R_m$', '$C_m$', '$L_m$', '$C_0$'],
        en: ['$R_m$', '$C_m$', '$L_m$', '$C_0$'],
        ja: ['$R_m$', '$C_m$', '$L_m$', '$C_0$'],
        ko: ['$R_m$', '$C_m$', '$L_m$', '$C_0$'],
      },
      answer: 2,
      explain: {
        zh: '$L_m$ 是动态电感，类比质量/惯性，典型值达几十 mH，因此与 fF 级的 $C_m$ 一起决定了很低的串联谐振频率。$R_m$ 代表机械摩擦损耗（动态电阻），$C_m$ 代表弹性（动态电容），$C_0$ 是电极与封装形成的静电容，不参与动态支路的串联谐振。',
        en: '$L_m$ is the motional inductance, the electrical analog of mass/inertia, typically tens of mH; together with the fF-level $C_m$ it sets the low series-resonant frequency. $R_m$ models mechanical friction loss (motional resistance), $C_m$ models elasticity (motional capacitance), and $C_0$ is the static electrode/package capacitance outside the motional branch.',
        ja: '$L_m$ は動的インダクタンスで質量・慣性に相当し、典型値は数十 mH にもなります。fF 級の $C_m$ とともに低い直列共振周波数を決めます。$R_m$ は機械的摩擦損失（動的抵抗）、$C_m$ は弾性（動的容量）、$C_0$ は電極とパッケージによる静電容量で、動的枝の直列共振には関与しません。',
        ko: '$L_m$은 동작 인덕턴스로 질량·관성에 해당하며 보통 수십 mH에 이릅니다. fF급 $C_m$과 함께 낮은 직렬 공진 주파수를 정합니다. $R_m$은 기계적 마찰 손실(동작 저항), $C_m$은 탄성(동작 커패시턴스)이고, $C_0$는 전극과 패키지가 만드는 정전 커패시턴스로 동작 가지의 직렬 공진에는 관여하지 않습니다.',
      },
    },
    {
      question: {
        zh: '某 8.000 MHz 晶体的 $L_m=10$ mH、$C_m=40$ fF、$C_0=3$ pF，其并联谐振频率 $f_p$ 约为多少？',
        en: 'An 8.000 MHz crystal has $L_m=10$ mH, $C_m=40$ fF, and $C_0=3$ pF. Its parallel resonant frequency $f_p$ is about:',
        ja: '8.000 MHz の水晶で $L_m=10$ mH、$C_m=40$ fF、$C_0=3$ pF のとき、並列共振周波数 $f_p$ はおよそいくら？',
        ko: '8.000 MHz 수정에서 $L_m=10$ mH, $C_m=40$ fF, $C_0=3$ pF일 때 병렬 공진 주파수 $f_p$는 약 얼마일까요?',
      },
      options: {
        zh: ['8.000 MHz', '8.027 MHz', '8.107 MHz', '8.053 MHz'],
        en: ['8.000 MHz', '8.027 MHz', '8.107 MHz', '8.053 MHz'],
        ja: ['8.000 MHz', '8.027 MHz', '8.107 MHz', '8.053 MHz'],
        ko: ['8.000 MHz', '8.027 MHz', '8.107 MHz', '8.053 MHz'],
      },
      answer: 3,
      explain: {
        zh: '$f_p\\approx f_s\\left(1+\\frac{C_m}{2C_0}\\right)=8.000\\times\\left(1+\\frac{40\\text{ fF}}{2\\times3\\text{ pF}}\\right)=8.000\\times1.00667\\approx8.053$ MHz。$C_m/C_0=0.0133$，所以 $f_p$ 只比 $f_s$ 高约 0.67%。8.107 MHz 是忘了除以 2（直接用 $C_m/C_0$）；8.027 MHz 把偏移又缩小了一半；8.000 MHz 则忽略了 $C_0$ 的影响。',
        en: '$f_p\\approx f_s\\left(1+\\frac{C_m}{2C_0}\\right)=8.000\\times\\left(1+\\frac{40\\text{ fF}}{2\\times3\\text{ pF}}\\right)=8.000\\times1.00667\\approx8.053$ MHz. Since $C_m/C_0=0.0133$, $f_p$ is only about 0.67% above $f_s$. 8.107 MHz forgets the factor of 2 (using $C_m/C_0$ directly), 8.027 MHz halves the shift twice, and 8.000 MHz ignores $C_0$ entirely.',
        ja: '$f_p\\approx f_s\\left(1+\\frac{C_m}{2C_0}\\right)=8.000\\times\\left(1+\\frac{40\\text{ fF}}{2\\times3\\text{ pF}}\\right)=8.000\\times1.00667\\approx8.053$ MHz です。$C_m/C_0=0.0133$ なので、$f_p$ は $f_s$ より約 0.67% 高いだけです。8.107 MHz は 2 で割るのを忘れて $C_m/C_0$ をそのまま使い、8.027 MHz はずれをさらに半分にし、8.000 MHz は $C_0$ の影響を無視しています。',
        ko: '$f_p\\approx f_s\\left(1+\\frac{C_m}{2C_0}\\right)=8.000\\times\\left(1+\\frac{40\\text{ fF}}{2\\times3\\text{ pF}}\\right)=8.000\\times1.00667\\approx8.053$ MHz입니다. $C_m/C_0=0.0133$이므로 $f_p$는 $f_s$보다 약 0.67% 높을 뿐입니다. 8.107 MHz는 2로 나누는 것을 잊고 $C_m/C_0$를 그대로 쓴 경우, 8.027 MHz는 변위를 반으로 더 줄인 경우, 8.000 MHz는 $C_0$의 영향을 무시한 경우입니다.',
      },
    },
    {
      question: {
        zh: '在基于 CMOS 反相器的 Pierce 振荡器中，晶体两端对地的两只电容主要起什么作用？',
        en: 'In a Pierce oscillator built around a CMOS inverter, what is the main role of the two capacitors from the crystal pins to ground?',
        ja: 'CMOS インバータを使ったピアース発振器で、水晶の両端からグランドへ入れる 2 個のコンデンサの主な役割は？',
        ko: 'CMOS 인버터를 사용한 피어스 발진기에서 수정 양 끝에서 접지로 다는 커패시터 두 개의 주된 역할은 무엇일까요?',
      },
      options: {
        zh: ['给反相器提供直流偏置', '与杂散电容一起设定负载电容，并参与提供振荡所需的相移', '把晶体的输出整流成直流', '直接提高晶体的品质因数 Q'],
        en: ['Provide DC bias for the inverter', 'Set the load capacitance together with stray capacitance and help provide the phase shift needed to oscillate', 'Rectify the crystal output into DC', 'Directly raise the crystal’s quality factor Q'],
        ja: ['インバータに直流バイアスを与える', '浮遊容量とともに負荷容量を決め、発振に必要な位相シフトの一部を担う', '水晶の出力を直流に整流する', '水晶の品質因数 Q を直接高める'],
        ko: ['인버터에 직류 바이어스를 공급한다', '기생 커패시턴스와 함께 부하 커패시턴스를 정하고 발진에 필요한 위상 이동의 일부를 담당한다', '수정의 출력을 직류로 정류한다', '수정의 품질 계수 Q를 직접 높인다'],
      },
      answer: 1,
      explain: {
        zh: '两只负载电容与晶体组成 $\\pi$ 型反馈网络，和杂散电容一起决定 $C_L$，并在并联谐振附近提供约 180° 相移，使环路总相移达到 360°。直流偏置由并联反馈电阻 $R_f$ 提供；它们不整流；晶体的 Q 由 $L_m$、$C_m$、$R_m$ 决定，外接电容不能直接提高 Q。',
        en: 'The two load capacitors and the crystal form a $\\pi$ feedback network that sets $C_L$ together with stray capacitance and supplies roughly 180° of phase shift near parallel resonance, completing the 360° loop. DC bias comes from the parallel feedback resistor $R_f$; the capacitors do not rectify; and Q is set by $L_m$, $C_m$, and $R_m$, so external capacitors cannot directly raise it.',
        ja: '2 個の負荷コンデンサは水晶と $\\pi$ 型帰還回路を作り、浮遊容量とともに $C_L$ を決め、並列共振付近で約 180° の位相シフトを与えてループ全体を 360° にします。直流バイアスは並列帰還抵抗 $R_f$ が与えます。整流は行いません。Q は $L_m$、$C_m$、$R_m$ で決まるので、外付けコンデンサで直接高めることはできません。',
        ko: '부하 커패시터 두 개는 수정과 $\\pi$형 궤환 회로를 이루어 기생 커패시턴스와 함께 $C_L$을 정하고, 병렬 공진 부근에서 약 180°의 위상 이동을 제공해 루프 전체를 360°로 만듭니다. 직류 바이어스는 병렬 피드백 저항 $R_f$가 담당합니다. 정류 작용은 없으며, Q는 $L_m$, $C_m$, $R_m$이 결정하므로 외부 커패시터로 직접 높일 수 없습니다.',
      },
    },
  ],
  related: ['inductor', 'capacitor', 'opamp', 'timer-555'],
  lab: { engine: 'crystal' },
  model3d: { kind: 'crystal', label: '8.000 MHz', pins: 2, bodyColor: '#c8cdd4', accent: '#d8b45a' },
  sources: [
    '模拟电子技术 · 第十章 信号处理与信号产生电路（10.7 LC 与石英晶体振荡电路）',
    '核心讲义 · 模电 八、信号处理与信号产生：滤波器、振荡器、比较器（8.2–8.4 正弦波振荡与石英晶体）',
    '模拟电子技术 · 第十章 信号处理与信号产生电路（10.8 非正弦信号产生电路）',
  ],
};

export default crystalOscillator;
