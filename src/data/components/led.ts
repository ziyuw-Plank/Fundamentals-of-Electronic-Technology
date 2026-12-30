import type { ComponentDoc } from '../../types';

const led: ComponentDoc = {
  id: 'led',
  course: 'analog',
  category: 'diode',
  chapter: 'analog-3',
  order: 7,
  level: 'beginner',
  name: { zh: '发光二极管', en: 'Light-Emitting Diode (LED)', ja: '発光ダイオード（LED）', ko: '발광 다이오드(LED)' },
  alias: {
    zh: 'LED / 发光管 / 指示灯珠',
    en: 'LED / Indicator lamp / Solid-state lamp',
    ja: 'LED / 発光素子 / 表示ランプ',
    ko: 'LED / 표시등 / 반도체 램프',
  },
  symbol: 'led',
  tagline: {
    zh: '把电流直接变成光的二极管：正向导通就发光，颜色由材料决定，亮度由电流决定。',
    en: 'A diode that turns current straight into light: forward-bias it and it glows, with color set by the material and brightness by the current.',
    ja: '電流をそのまま光に変えるダイオード。順方向に導通させると光り、色は材料、明るさは電流で決まります。',
    ko: '전류를 곧바로 빛으로 바꾸는 다이오드. 순방향으로 도통시키면 빛나고, 색은 재료가, 밝기는 전류가 결정합니다.',
  },
  analogy: {
    zh: '把 LED 想成装在水管上的小水轮发电机：水要流过，先得有足够的水压顶开阀门（正向压降 $V_F$ 的门槛）；一旦导通，水流越大，水轮转得越快，发出的光越亮。这里的水流就是正向电流 $I_F$，所以控制亮度要靠控制电流，而不是硬加电压。水压加得过高又不加限流，水流会瞬间暴涨把水轮冲坏——这正是 LED 直接接电源会烧毁的原因。',
    en: 'Picture an LED as a tiny water turbine generator fitted in a pipe: water needs enough pressure to push the valve open (the forward-voltage threshold $V_F$), and once it flows, a stronger flow spins the turbine faster and produces more light. That flow is the forward current $I_F$, so brightness is controlled by current, not by forcing a higher voltage. Crank the pressure up without a flow limiter and the rush of water destroys the turbine — exactly why an LED wired straight across a supply burns out.',
    ja: 'LED を配管に付けた小さな水車発電機だと考えてください。水が流れるには弁を押し開けるだけの水圧（順方向電圧 $V_F$ のしきい値）が必要で、いったん流れ始めると流量が多いほど水車は速く回り、光も強くなります。この流量が順方向電流 $I_F$ なので、明るさは電圧を上げるのではなく電流で調整します。流量制限なしで水圧を上げると一気に流れ込んで水車が壊れる——LED を電源に直結すると焼損するのはこのためです。',
    ko: 'LED를 배관에 단 작은 물레방아 발전기라고 생각해 보세요. 물이 흐르려면 밸브를 밀어 열 만큼의 수압(순방향 전압 $V_F$의 문턱)이 필요하고, 일단 흐르기 시작하면 유량이 클수록 물레방아가 빠르게 돌아 빛이 더 밝아집니다. 이 유량이 순방향 전류 $I_F$이므로 밝기는 전압을 억지로 올리는 대신 전류로 조절합니다. 유량 제한 없이 수압을 높이면 물이 한꺼번에 몰려 물레방아가 망가지는 것처럼, LED를 전원에 바로 연결하면 타 버립니다.',
  },
  overview: {
    zh: '发光二极管（LED）是在正向偏置下把电能直接转换成光子的半导体二极管，符号是在普通二极管旁加上两个向外的箭头。普通硅二极管复合时能量主要变成热，而 LED 采用直接带隙材料（如 GaAsP、InGaN），电子与空穴复合时发出可见光或红外光，因此效率高、寿命长、响应快、体积小。它广泛用于状态指示、数码管与点阵显示、背光与照明、红外遥控发射以及光电耦合器。关键注意点：LED 的 $I$–$V$ 曲线很陡，正向电压只需变化零点几伏，电流就会成倍增加，所以必须串联限流电阻或使用恒流驱动；而且它的反向耐压通常只有约 5 V，不能当普通整流管反接在高压上。',
    en: 'A light-emitting diode (LED) converts electrical energy directly into photons when forward-biased; its symbol adds two outward arrows to the ordinary diode. In an ordinary silicon diode most recombination energy becomes heat, whereas an LED uses direct-bandgap materials such as GaAsP or InGaN so electrons and holes recombine by emitting visible or infrared light, giving high efficiency, long life, fast response, and small size. It is everywhere: status indicators, seven-segment and dot-matrix displays, backlights and general lighting, infrared remote emitters, and optocouplers. The key caveat: an LED’s $I$–$V$ curve is very steep — a few tenths of a volt can multiply the current — so it must be driven through a series resistor or a constant-current source, and its reverse-voltage rating is usually only about 5 V, so it cannot be reverse-connected across a high voltage like a rectifier.',
    ja: '発光ダイオード（LED）は、順バイアスすると電気エネルギーを直接光子に変える半導体ダイオードで、記号は普通のダイオードに外向きの矢印を 2 本加えたものです。普通のシリコンでは再結合エネルギーのほとんどが熱になりますが、LED は GaAsP や InGaN などの直接遷移型材料を使い、電子と正孔が再結合するときに可視光や赤外光を放つため、高効率・長寿命・高速応答・小型という特長があります。用途は状態表示、7 セグメントやドットマトリクス表示、バックライトや照明、赤外線リモコンの送信、フォトカプラなど幅広いです。注意点は、LED の $I$–$V$ 曲線が非常に急で、0.数 V の変化で電流が何倍にもなることです。必ず直列抵抗か定電流源で駆動し、逆方向耐圧は通常約 5 V しかないので、整流用ダイオードのように高電圧へ逆接続してはいけません。',
    ko: '발광 다이오드(LED)는 순방향 바이어스에서 전기 에너지를 곧바로 광자로 바꾸는 반도체 다이오드이며, 기호는 일반 다이오드에 바깥쪽 화살표 두 개를 더한 모양입니다. 일반 실리콘 다이오드는 재결합 에너지가 대부분 열이 되지만, LED는 GaAsP, InGaN 같은 직접 밴드갭 재료를 써서 전자와 정공이 재결합할 때 가시광선이나 적외선을 내보내므로 효율이 높고 수명이 길며 응답이 빠르고 크기도 작습니다. 상태 표시, 7세그먼트·도트 매트릭스 표시, 백라이트와 조명, 적외선 리모컨 송신, 포토커플러 등에 폭넓게 쓰입니다. 핵심 주의점은 LED의 $I$–$V$ 곡선이 매우 가파르다는 것입니다. 0.몇 V만 변해도 전류가 몇 배로 뛰므로 반드시 직렬 저항이나 정전류원으로 구동해야 하며, 역방향 내압은 보통 약 5 V뿐이라 정류 다이오드처럼 높은 전압에 거꾸로 연결할 수 없습니다.',
  },
  principle: [
    {
      title: { zh: '① 正向偏置与电致发光：电子—空穴复合发光', en: '① Forward bias and electroluminescence: electron–hole recombination emits light', ja: '① 順バイアスと電界発光：電子と正孔の再結合が光を放つ', ko: '① 순방향 바이어스와 전계 발광: 전자-정공 재결합이 빛을 낸다' },
      text: {
        zh: 'LED 的核心仍是一个 PN 结，但用的是 GaAsP、GaN、InGaN 等直接带隙半导体。正向偏置（阳极 A 接高电位、阴极 K 接低电位）时，耗尽层变窄，N 区电子和 P 区空穴源源不断地注入结区并复合；电子从高能级落回低能级，把多余能量以光子形式放出，这就是电致发光。光子能量近似等于禁带宽度 $E_g$，所以发光颜色由材料决定：$\\lambda \\approx 1240/E_g(\\text{eV})\\ \\text{nm}$。普通硅管是间接带隙，复合能量几乎全变成晶格热，所以不发光。',
        en: 'At heart an LED is still a PN junction, but built from direct-bandgap semiconductors such as GaAsP, GaN, or InGaN. Under forward bias (anode A high, cathode K low) the depletion layer narrows, electrons from the N side and holes from the P side pour into the junction and recombine; an electron falling from a higher to a lower energy level releases its excess energy as a photon — electroluminescence. Photon energy is roughly the band gap $E_g$, so the color is set by the material: $\\lambda \\approx 1240/E_g(\\text{eV})\\ \\text{nm}$. Ordinary silicon is indirect-bandgap, so recombination energy turns almost entirely into lattice heat and it does not glow.',
        ja: 'LED の本質は PN 接合ですが、GaAsP、GaN、InGaN などの直接遷移型半導体を使います。順バイアス（アノード A が高電位、カソード K が低電位）では空乏層が狭くなり、N 側の電子と P 側の正孔が接合部へ注入されて再結合します。電子が高いエネルギー準位から低い準位へ落ちる際、余分なエネルギーを光子として放出するのが電界発光です。光子エネルギーはほぼ禁制帯幅 $E_g$ に等しいので、色は材料で決まります：$\\lambda \\approx 1240/E_g(\\text{eV})\\ \\text{nm}$。普通のシリコンは間接遷移型で、再結合エネルギーがほぼ格子の熱になるため光りません。',
        ko: 'LED의 핵심은 여전히 PN 접합이지만, GaAsP, GaN, InGaN 같은 직접 밴드갭 반도체를 씁니다. 순방향 바이어스(애노드 A가 높은 전위, 캐소드 K가 낮은 전위)에서 공핍층이 좁아지고 N 쪽 전자와 P 쪽 정공이 접합부로 쏟아져 들어와 재결합합니다. 전자가 높은 에너지 준위에서 낮은 준위로 떨어지며 남는 에너지를 광자로 내보내는 것이 전계 발광입니다. 광자 에너지는 대략 밴드갭 $E_g$와 같으므로 색은 재료가 정합니다: $\\lambda \\approx 1240/E_g(\\text{eV})\\ \\text{nm}$. 일반 실리콘은 간접 밴드갭이라 재결합 에너지가 거의 전부 격자 열로 바뀌어 빛을 내지 않습니다.',
      },
    },
    {
      title: { zh: '② 颜色决定正向压降 $V_F$：红 1.8–2.2 V，蓝/白 3.0–3.3 V', en: '② Color sets the forward voltage $V_F$: red 1.8–2.2 V, blue/white 3.0–3.3 V', ja: '② 色で決まる順方向電圧 $V_F$：赤 1.8〜2.2 V、青・白 3.0〜3.3 V', ko: '② 색이 정하는 순방향 전압 $V_F$: 빨강 1.8~2.2 V, 파랑·흰색 3.0~3.3 V' },
      text: {
        zh: '发光波长越短（越偏蓝紫），所需光子能量越高，$V_F$ 也越大。常见指示 LED 在 $I_F=10$–$20\\ \\text{mA}$ 时：红、黄、橙约 1.8–2.2 V；传统绿光约 2.0–2.4 V（纯绿、翠绿可达 2.8–3.2 V）；蓝光和由蓝光芯片加荧光粉得到的白光约 3.0–3.3 V；红外 LED 仅约 1.2–1.5 V。$V_F$ 还随电流增大而略升（对数关系），并随温度升高而下降约 2 mV/°C。市面上标注“3 V 灯珠”“5 V 灯珠”通常指封装内部已经串了限流电阻或恒流结构，而不是 PN 结本身变了，使用前务必查数据手册。',
        en: 'Shorter wavelengths (bluer light) need higher photon energy, so $V_F$ is larger. For common indicator LEDs at $I_F=10$–$20\\ \\text{mA}$: red, yellow, and orange about 1.8–2.2 V; traditional green about 2.0–2.4 V (pure or emerald green can reach 2.8–3.2 V); blue and phosphor-converted white about 3.0–3.3 V; infrared LEDs only about 1.2–1.5 V. $V_F$ also rises slightly with current (logarithmically) and falls about 2 mV/°C with temperature. Labels such as “3 V lamp” or “5 V lamp” usually mean the package contains an internal resistor or constant-current element, not a different junction, so check the datasheet before use.',
        ja: '波長が短い（青に近い）光ほど光子エネルギーが大きいため、$V_F$ も高くなります。一般的な表示用 LED の $I_F=10$〜$20\\ \\text{mA}$ での値は、赤・黄・橙が約 1.8〜2.2 V、従来の緑が約 2.0〜2.4 V（純緑・エメラルドグリーンは 2.8〜3.2 V に達する）、青と蛍光体方式の白が約 3.0〜3.3 V、赤外 LED は約 1.2〜1.5 V です。$V_F$ は電流の増加でわずかに上がり（対数関係）、温度上昇で約 2 mV/°C 下がります。「3 V ランプ」「5 V ランプ」といった表記は、PN 接合自体が違うのではなく内部に抵抗や定電流素子が入っていることを通常意味するので、使用前にデータシートを確認しましょう。',
        ko: '발광 파장이 짧을수록(더 푸를수록) 필요한 광자 에너지가 커서 $V_F$도 큽니다. 흔한 표시용 LED의 $I_F=10$~$20\\ \\text{mA}$에서의 값은 빨강·노랑·주황이 약 1.8~2.2 V, 전통적인 초록이 약 2.0~2.4 V(순수 초록·에메랄드 그린은 2.8~3.2 V까지), 파랑과 형광체 방식 흰색이 약 3.0~3.3 V, 적외선 LED는 약 1.2~1.5 V입니다. $V_F$는 전류가 늘면 조금 오르고(로그 관계) 온도가 오르면 약 2 mV/°C 내려갑니다. “3 V 램프”, “5 V 램프” 같은 표기는 PN 접합 자체가 다른 것이 아니라 내부에 저항이나 정전류 소자가 들어 있다는 뜻이 보통이므로 사용 전에 데이터시트를 확인하세요.',
      },
    },
    {
      title: { zh: '③ 串联限流电阻：$R=(V_S-V_F)/I_F$（含数值例）', en: '③ The series resistor: $R=(V_S-V_F)/I_F$ with a worked example', ja: '③ 直列電流制限抵抗：$R=(V_S-V_F)/I_F$（数値例つき）', ko: '③ 직렬 전류 제한 저항: $R=(V_S-V_F)/I_F$(수치 예 포함)' },
      text: {
        zh: 'LED 导通后动态电阻只有几欧到几十欧，电压再高一点电流就会剧增，因此最简单可靠的驱动是串一个电阻 $R$。对回路列 KVL：$V_S=V_F+I_F R$，于是 $R=(V_S-V_F)/I_F$。例如用 5 V 点亮红色 LED（$V_F=2.0\\ \\text{V}$，目标 $I_F=15\\ \\text{mA}$），$R=(5-2.0)/0.015=200\\ \\Omega$；取标准值 220 Ω 后实际电流 $I_F=(5-2.0)/220\\approx 13.6\\ \\text{mA}$，仍在安全范围。电阻功耗 $P_R=(V_S-V_F)^2/R=9/220\\approx 41\\ \\text{mW}$，1/4 W 电阻足够；LED 自身功耗 $P_D=V_F I_F\\approx 27\\ \\text{mW}$。电源电压越接近 $V_F$，所需电阻越小，电流对电源波动和 $V_F$ 误差也越敏感；多只 LED 并联时每只要各自串电阻，串联时则共用同一电流。',
        en: 'Once conducting, an LED has a dynamic resistance of only a few to a few tens of ohms, so a slightly higher voltage makes current soar; the simplest reliable drive is therefore a series resistor $R$. KVL around the loop gives $V_S=V_F+I_F R$, hence $R=(V_S-V_F)/I_F$. Example: lighting a red LED ($V_F=2.0\\ \\text{V}$, target $I_F=15\\ \\text{mA}$) from 5 V needs $R=(5-2.0)/0.015=200\\ \\Omega$. The standard 220 Ω value gives $I_F=(5-2.0)/220\\approx 13.6\\ \\text{mA}$, still safe; resistor power is $P_R=(V_S-V_F)^2/R=9/220\\approx 41\\ \\text{mW}$, fine for a 1/4 W part, and the LED dissipates $P_D=V_F I_F\\approx 27\\ \\text{mW}$. The closer $V_S$ is to $V_F$, the smaller $R$ and the more sensitive the current becomes to supply ripple and $V_F$ tolerances. LEDs in parallel each need their own resistor; LEDs in series share one current.',
        ja: '導通した LED の動的抵抗は数 Ω〜数十 Ω しかないため、電圧が少し上がるだけで電流が急増します。そこで最も簡単で確実な駆動法が直列抵抗 $R$ です。回路の KVL から $V_S=V_F+I_F R$、したがって $R=(V_S-V_F)/I_F$ です。例：5 V で赤色 LED（$V_F=2.0\\ \\text{V}$、目標 $I_F=15\\ \\text{mA}$）を点灯するには $R=(5-2.0)/0.015=200\\ \\Omega$ が必要です。標準値 220 Ω を使うと $I_F=(5-2.0)/220\\approx 13.6\\ \\text{mA}$ で安全範囲に入り、抵抗の消費電力は $P_R=(V_S-V_F)^2/R=9/220\\approx 41\\ \\text{mW}$ なので 1/4 W 抵抗で十分、LED の消費電力は $P_D=V_F I_F\\approx 27\\ \\text{mW}$ です。$V_S$ が $V_F$ に近いほど $R$ は小さくなり、電源リップルや $V_F$ のばらつきに対して電流が敏感になります。並列接続では 1 本ずつ抵抗を入れ、直列接続なら同じ電流を共有します。',
        ko: '도통한 LED의 동적 저항은 몇 Ω에서 수십 Ω에 불과해 전압이 조금만 올라가도 전류가 급증합니다. 그래서 가장 간단하고 믿을 만한 구동법이 직렬 저항 $R$입니다. 회로의 KVL에서 $V_S=V_F+I_F R$이므로 $R=(V_S-V_F)/I_F$입니다. 예: 5 V로 빨간 LED($V_F=2.0\\ \\text{V}$, 목표 $I_F=15\\ \\text{mA}$)를 켜려면 $R=(5-2.0)/0.015=200\\ \\Omega$가 필요합니다. 표준값 220 Ω을 쓰면 $I_F=(5-2.0)/220\\approx 13.6\\ \\text{mA}$로 안전 범위이고, 저항 소비 전력은 $P_R=(V_S-V_F)^2/R=9/220\\approx 41\\ \\text{mW}$라 1/4 W 저항으로 충분하며, LED 소비 전력은 $P_D=V_F I_F\\approx 27\\ \\text{mW}$입니다. $V_S$가 $V_F$에 가까울수록 $R$이 작아져 전원 리플과 $V_F$ 편차에 전류가 민감해집니다. 병렬 연결에서는 LED마다 저항을 하나씩 달고, 직렬 연결에서는 같은 전류를 공유합니다.',
      },
    },
    {
      title: { zh: '④ 亮度由电流决定，PWM 调光不改变颜色', en: '④ Brightness follows current, and PWM dimming preserves color', ja: '④ 明るさは電流で決まり、PWM 調光では色が変わらない', ko: '④ 밝기는 전류가 정하고, PWM 디밍은 색을 바꾸지 않는다' },
      text: {
        zh: 'LED 的发光强度在额定范围内近似与正向电流 $I_F$ 成正比，而不是与电压成正比：电流从 5 mA 增到 20 mA，亮度大约变为 4 倍；但电流过大时效率下降、发热加剧、寿命缩短，普通 5 mm 指示灯的连续电流通常限制在 20–30 mA。调光最常用的方法是 PWM（脉冲宽度调制）：让 LED 始终工作在额定电流 $I_F$（例如 20 mA），以远高于人眼闪烁感知的频率（一般 200 Hz 到几 kHz）快速开关，占空比 $D=t_{on}/T$ 越大越亮，平均电流 $I_{avg}=D\\cdot I_F$，人眼看到的是按占空比平均后的亮度。与用可变电阻减小电流相比，PWM 不产生额外电阻热损耗，而且正向电流幅值不变，发光颜色基本不漂移；直接降低 $I_F$ 的模拟调光也能用，但小电流下波长和效率会变化。',
        en: 'Within ratings, LED luminous intensity is roughly proportional to forward current $I_F$, not to voltage: raising current from 5 mA to 20 mA gives about four times the brightness. Too much current, however, lowers efficiency, adds heat, and shortens life; a plain 5 mm indicator is usually held below 20–30 mA continuous. The standard dimming method is PWM (pulse-width modulation): keep the LED at its rated current $I_F$ (say 20 mA) and switch it rapidly at a frequency well above human flicker perception (typically 200 Hz to a few kHz). A larger duty cycle $D=t_{on}/T$ looks brighter, with average current $I_{avg}=D\\cdot I_F$, because the eye averages the light. Compared with dropping current through a variable resistor, PWM wastes no extra heat in a resistor and keeps the current amplitude fixed, so the color barely shifts; analog dimming by lowering $I_F$ also works but changes wavelength and efficiency at low currents.',
        ja: '定格範囲内では、LED の光度は電圧ではなく順方向電流 $I_F$ にほぼ比例します。電流を 5 mA から 20 mA に増やすと明るさは約 4 倍になります。ただし電流を流しすぎると効率が下がり、発熱が増え、寿命が縮みます。一般的な 5 mm 表示用 LED の連続電流は通常 20〜30 mA 以下に抑えます。調光で最もよく使うのは PWM（パルス幅変調）です。LED を定格電流 $I_F$（例：20 mA）のまま、人の目のちらつき感知より十分高い周波数（通常 200 Hz〜数 kHz）で高速にオン・オフし、デューティ比 $D=t_{on}/T$ が大きいほど明るく見えます。平均電流は $I_{avg}=D\\cdot I_F$ で、目が光を平均して感じるためです。可変抵抗で電流を絞る方式に比べ、PWM は抵抗での余分な発熱がなく、電流振幅が一定なので色もほとんど変化しません。$I_F$ 自体を下げるアナログ調光も可能ですが、小電流では波長や効率が変わります。',
        ko: '정격 범위 안에서 LED의 광도는 전압이 아니라 순방향 전류 $I_F$에 거의 비례합니다. 전류를 5 mA에서 20 mA로 올리면 밝기는 약 4배가 됩니다. 다만 전류가 너무 크면 효율이 떨어지고 발열이 늘어 수명이 줄어들므로, 일반 5 mm 표시용 LED의 연속 전류는 보통 20~30 mA 이하로 제한합니다. 디밍에 가장 많이 쓰는 방법은 PWM(펄스 폭 변조)입니다. LED를 정격 전류 $I_F$(예: 20 mA) 그대로 두고 사람 눈이 깜박임을 느끼지 못할 만큼 높은 주파수(보통 200 Hz~수 kHz)로 빠르게 켜고 끄며, 듀티비 $D=t_{on}/T$가 클수록 더 밝게 보입니다. 평균 전류는 $I_{avg}=D\\cdot I_F$이고 눈이 빛을 평균 내어 느끼기 때문입니다. 가변 저항으로 전류를 줄이는 방식과 달리 PWM은 저항에서 열을 낭비하지 않고 전류 진폭이 일정해 색도 거의 변하지 않습니다. $I_F$ 자체를 낮추는 아날로그 디밍도 가능하지만 저전류에서는 파장과 효율이 달라집니다.',
      },
    },
    {
      title: { zh: '⑤ 极性识别、封装与最大反向电压', en: '⑤ Polarity, package markings, and the reverse-voltage limit', ja: '⑤ 極性の見分け方・パッケージ・最大逆電圧', ko: '⑤ 극성 구분, 패키지, 최대 역전압' },
      text: {
        zh: 'LED 有极性：阳极 A 是正极，阴极 K 是负极；常见直插 5 mm 封装中，长脚是阳极，短脚是阴极，塑封外壳边缘的切平面（缺口）对应阴极，也可以用万用表二极管挡点亮判断。符号上三角形箭头指向阴极横线，两个向外的箭头表示发光。千万不能把 LED 反接在较高电压上：数据手册给出的最大反向电压 $V_{RM}$ 通常只有 5 V（部分红外管更低），超过后反向击穿会损坏芯片；交流驱动时需反并联保护二极管或整流后驱动，并注意静电防护。与普通整流二极管不同，LED 不是为承受反向电压而设计的。',
        en: 'An LED is polarized: anode A is positive, cathode K is negative. On a common 5 mm through-hole part, the longer lead is the anode and the shorter lead the cathode; the flat spot (notch) on the plastic rim marks the cathode, and a multimeter in diode mode can confirm it by making the LED glow. In the symbol the triangle points at the cathode bar, and the two outgoing arrows mean light. Never reverse an LED across a substantial voltage: the datasheet maximum reverse voltage $V_{RM}$ is usually only 5 V (some infrared types are lower), and exceeding it causes reverse breakdown that damages the chip. For AC drive, add an antiparallel protection diode or rectify first, and observe ESD precautions. Unlike a rectifier, an LED is not designed to withstand reverse voltage.',
        ja: 'LED には極性があります。アノード A が正極、カソード K が負極です。一般的な 5 mm リード形では、長いリードがアノード、短いリードがカソードで、プラスチックの縁の平らな部分（切り欠き）がカソードを示します。テスターのダイオードモードで光らせて確認することもできます。記号では三角形がカソードの縦棒を指し、外向きの 2 本の矢印が発光を表します。LED を高い電圧に逆接続してはいけません。データシートの最大逆電圧 $V_{RM}$ は通常 5 V 程度（赤外線型はさらに低いものもある）で、超えると逆方向降伏でチップが壊れます。交流で駆動するときは逆並列の保護ダイオードを入れるか整流してから駆動し、静電気対策も行います。整流用ダイオードと違い、LED は逆電圧に耐えるために設計された部品ではありません。',
        ko: 'LED는 극성이 있습니다. 애노드 A가 양극, 캐소드 K가 음극입니다. 흔한 5 mm 리드형에서 긴 리드가 애노드, 짧은 리드가 캐소드이며, 플라스틱 테두리의 평평한 부분(노치)이 캐소드를 나타냅니다. 멀티미터 다이오드 모드로 불을 켜서 확인할 수도 있습니다. 기호에서는 삼각형이 캐소드 막대를 가리키고, 바깥쪽 화살표 두 개가 발광을 뜻합니다. LED를 높은 전압에 거꾸로 연결하면 안 됩니다. 데이터시트의 최대 역전압 $V_{RM}$은 보통 5 V 정도(적외선형은 더 낮은 경우도 있음)이고, 넘으면 역방향 항복으로 칩이 손상됩니다. 교류로 구동할 때는 역병렬 보호 다이오드를 달거나 정류한 뒤 구동하고, 정전기 보호에도 신경 써야 합니다. 정류 다이오드와 달리 LED는 역전압을 견디도록 설계된 부품이 아닙니다.',
      },
    },
    {
      title: { zh: '⑥ RGB 三色与共阳/共阴极驱动', en: '⑥ RGB three-color packages and common-anode/common-cathode drive', ja: '⑥ RGB 3 色と共アノード／共カソード駆動', ko: '⑥ RGB 3색과 공통 애노드/공통 캐소드 구동' },
      text: {
        zh: 'RGB LED 在一个封装里放了三颗芯片（红 R、绿 G、蓝 B），每颗有自己的阳极和阴极；为节省引脚，常把三颗阴极连在一起引出，叫共阴极（common cathode，4 脚），或把三颗阳极连在一起，叫共阳极（common anode，4 脚）。共阴极接法把公共阴极接地，三个阳极各经自己的限流电阻接高电平导通（由 MCU 引脚或 PNP/P 沟道高边开关提供电流）；共阳极则把公共阳极接正电源，各阴极经各自电阻由 NPN/N 沟道低边开关拉低点亮。由于红光 $V_F\\approx 2.0\\ \\text{V}$ 而蓝、绿光约 $3.0$–$3.2\\ \\text{V}$，三个通道不能共用一个限流电阻，否则各色电流会严重失衡。分别用 PWM 调节三路占空比，利用色光加色混合即可调出各种颜色，例如 R、G 全亮得到黄光，三路等比例得到白光。多颗 RGB 组成灯带或点阵时，常用恒流驱动芯片与行列扫描。',
        en: 'An RGB LED packs three chips — red, green, and blue — into one package, each with its own anode and cathode. To save pins, the three cathodes are often tied to one common pin (common cathode, 4 pins), or the three anodes are tied together (common anode, 4 pins). With a common cathode, ground the shared cathode and drive each anode high through its own resistor (an MCU pin or a PNP/P-channel high-side switch sources the current). With a common anode, tie the shared anode to the positive supply and pull each cathode low through its resistor with an NPN/N-channel low-side switch. Because red has $V_F\\approx 2.0\\ \\text{V}$ while blue and green sit near $3.0$–$3.2\\ \\text{V}$, the three channels must not share one resistor, or the currents will be badly unbalanced. PWM on each channel mixes colors additively: red plus green looks yellow, and comparable red, green, and blue gives white. Larger RGB strips and matrices use constant-current driver ICs with row–column scanning.',
        ja: 'RGB LED は赤・緑・青の 3 チップを 1 つのパッケージに入れたもので、それぞれにアノードとカソードがあります。ピン数を減らすため、3 つのカソードをまとめて 1 ピンに出す共カソード（4 ピン）か、3 つのアノードをまとめる共アノード（4 ピン）が一般的です。共カソードでは共通カソードを接地し、各アノードをそれぞれの抵抗を通して高レベルにして点灯します（MCU 端子や PNP／P チャネル MOSFET のハイサイドスイッチで電流を供給します）。共アノードでは共通アノードを正電源につなぎ、各カソードを抵抗を通して NPN／N チャネル MOSFET のローサイドスイッチで引き下げて点灯します。赤の $V_F\\approx 2.0\\ \\text{V}$ に対し青・緑は約 $3.0$〜$3.2\\ \\text{V}$ なので、3 チャネルで 1 本の抵抗を共有してはいけません。電流が大きく偏ります。各チャネルを PWM で調光すれば、加法混色でさまざまな色を作れます。赤と緑を両方点灯すると黄、3 色を同程度に混ぜると白です。RGB テープやマトリクスでは定電流ドライバ IC と行列走査を使います。',
        ko: 'RGB LED는 빨강·초록·파랑 칩 세 개를 한 패키지에 넣은 것으로, 각각 애노드와 캐소드가 있습니다. 핀 수를 줄이려고 세 캐소드를 한 핀으로 묶은 공통 캐소드(4핀) 또는 세 애노드를 묶은 공통 애노드(4핀)가 흔합니다. 공통 캐소드에서는 공통 캐소드를 접지하고 각 애노드를 자기 저항을 거쳐 높은 레벨로 구동합니다(MCU 핀 또는 PNP/P채널 MOSFET 고측 스위치로 전류를 공급). 공통 애노드에서는 공통 애노드를 양전원에 연결하고 각 캐소드를 저항을 거쳐 NPN/N채널 MOSFET 저측 스위치로 끌어내려 켭니다. 빨간 LED의 $V_F\\approx 2.0\\ \\text{V}$에 비해 파랑·초록은 약 $3.0$~$3.2\\ \\text{V}$이므로 세 채널이 저항 하나를 공유하면 전류가 크게 치우칩니다. 채널마다 PWM으로 조절하면 가산 혼색으로 다양한 색을 만들 수 있습니다. 빨강과 초록을 함께 켜면 노랑, 세 색을 비슷하게 섞으면 흰색입니다. RGB 테이프나 매트릭스에는 정전류 드라이버 IC와 행렬 주사를 씁니다.',
      },
    },
  ],
  pins: [
    {
      name: 'A',
      role: {
        zh: '阳极（Anode，正极）：直插封装的长脚；正偏时接高电位，电流从 A 流入。',
        en: 'Anode (positive): the longer lead on a through-hole LED; connect to the higher potential for forward bias, and current enters here.',
        ja: 'アノード（正極）：リード形では長い方の足。順バイアスでは高い電位に接続し、電流はここから入ります。',
        ko: '애노드(양극): 리드형에서 긴 다리입니다. 순방향 바이어스에서는 높은 전위에 연결하며 전류가 여기로 들어옵니다.',
      },
    },
    {
      name: 'K',
      role: {
        zh: '阴极（Cathode，负极）：短脚、外壳切口/色环一侧；正偏时接低电位（或经限流电阻接地/接低边开关），电流从此流出。',
        en: 'Cathode (negative): the shorter lead and the flat-notch side of the package; connect toward the lower potential (often to ground or a low-side switch through the resistor); current leaves here.',
        ja: 'カソード（負極）：短い足とパッケージの切り欠き側。順バイアスでは低い電位側（多くの場合、抵抗を通してグランドやローサイドスイッチ）に接続し、電流はここから出ます。',
        ko: '캐소드(음극): 짧은 다리이자 패키지의 평평한 노치 쪽입니다. 순방향 바이어스에서 낮은 전위(흔히 저항을 거쳐 접지나 저측 스위치)로 연결하며 전류가 여기서 나갑니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '正向压降 $V_F$', en: 'Forward voltage $V_F$', ja: '順方向電圧 $V_F$', ko: '순방향 전압 $V_F$' },
      value: { zh: '红/黄/橙 1.8–2.2 V；蓝/白 3.0–3.3 V（$I_F=10$–$20\\ \\text{mA}$）', en: 'Red/yellow/orange 1.8–2.2 V; blue/white 3.0–3.3 V (at $I_F=10$–$20\\ \\text{mA}$)', ja: '赤・黄・橙 1.8〜2.2 V、青・白 3.0〜3.3 V（$I_F=10$〜$20\\ \\text{mA}$）', ko: '빨강·노랑·주황 1.8~2.2 V, 파랑·흰색 3.0~3.3 V($I_F=10$~$20\\ \\text{mA}$)' },
    },
    {
      label: { zh: '额定正向电流 $I_F$', en: 'Rated forward current $I_F$', ja: '定格順方向電流 $I_F$', ko: '정격 순방향 전류 $I_F$' },
      value: { zh: '5 mm 指示灯典型 10–20 mA（连续上限约 20–30 mA）；大功率 LED 350 mA–1 A', en: 'Typical 5 mm indicator 10–20 mA (continuous limit about 20–30 mA); high-power LEDs 350 mA–1 A', ja: '5 mm 表示用は標準 10〜20 mA（連続上限は約 20〜30 mA）、高出力 LED は 350 mA〜1 A', ko: '5 mm 표시용은 보통 10~20 mA(연속 상한 약 20~30 mA), 고출력 LED는 350 mA~1 A' },
    },
    {
      label: { zh: '最大反向电压 $V_{RM}$', en: 'Maximum reverse voltage $V_{RM}$', ja: '最大逆電圧 $V_{RM}$', ko: '최대 역전압 $V_{RM}$' },
      value: { zh: '通常约 5 V（部分红外/老式型号更低，约 3–5 V）', en: 'Usually about 5 V (some infrared or older types are lower, about 3–5 V)', ja: '通常約 5 V（赤外線型や旧型では 3〜5 V 程度と低いものもある）', ko: '보통 약 5 V(적외선형이나 구형은 3~5 V 정도로 더 낮기도 함)' },
    },
    {
      label: { zh: '峰值波长 / 颜色', en: 'Peak wavelength / color', ja: 'ピーク波長／色', ko: '피크 파장 / 색' },
      value: { zh: '红约 625 nm；绿约 525 nm；蓝约 470 nm；白光为蓝光芯片加黄色荧光粉', en: 'Red about 625 nm; green about 525 nm; blue about 470 nm; white is a blue chip plus yellow phosphor', ja: '赤約 625 nm、緑約 525 nm、青約 470 nm。白は青色チップ＋黄色蛍光体', ko: '빨강 약 625 nm, 초록 약 525 nm, 파랑 약 470 nm. 흰색은 파랑 칩 + 노란 형광체' },
    },
    {
      label: { zh: '寿命与视角', en: 'Lifetime and viewing angle', ja: '寿命と視野角', ko: '수명과 시야각' },
      value: { zh: '典型寿命 50,000 小时以上（随电流、温度变化）；5 mm 指示灯视角约 20–60°', en: 'Typically over 50,000 hours (varies with current and temperature); 5 mm indicator viewing angle about 20–60°', ja: '標準寿命 50,000 時間以上（電流・温度で変化）、5 mm 表示用の視野角は約 20〜60°', ko: '보통 수명 50,000시간 이상(전류·온도에 따라 달라짐), 5 mm 표시용 시야각 약 20~60°' },
    },
  ],
  formulas: [
    {
      title: { zh: '串联限流电阻', en: 'Series current-limiting resistor', ja: '直列電流制限抵抗', ko: '직렬 전류 제한 저항' },
      tex: String.raw`R=\frac{V_S-V_F}{I_F}`,
      note: {
        zh: '$V_S$ 为电源电压，$V_F$ 为该颜色 LED 的典型正向压降；算出的值向上或就近选标准阻值，并重新校核实际电流。',
        en: '$V_S$ is the supply voltage and $V_F$ the typical forward drop for that LED color; round to the nearest standard resistor value and recheck the actual current.',
        ja: '$V_S$ は電源電圧、$V_F$ はその色の LED の標準順方向電圧です。計算値に近い標準抵抗値に丸め、実際の電流を再確認します。',
        ko: '$V_S$는 전원 전압, $V_F$는 그 색 LED의 표준 순방향 전압입니다. 계산값을 가까운 표준 저항값으로 맞추고 실제 전류를 다시 확인하세요.',
      },
    },
    {
      title: { zh: '实际正向电流', en: 'Actual forward current', ja: '実際の順方向電流', ko: '실제 순방향 전류' },
      tex: String.raw`I_F=\frac{V_S-V_F}{R}\qquad (V_S>V_F)`,
      note: {
        zh: '若 $V_S\\le V_F$，LED 不会正常点亮；电源电压只比 $V_F$ 高一点时，$V_F$ 的制造误差和温度变化会让电流大幅波动，最好改用恒流源。',
        en: 'If $V_S\\le V_F$ the LED will not light properly; when $V_S$ is only slightly above $V_F$, $V_F$ tolerances and temperature make the current vary widely, so a constant-current source is better.',
        ja: '$V_S\\le V_F$ では LED は正常に点灯しません。$V_S$ が $V_F$ より少し高いだけだと、$V_F$ のばらつきや温度変化で電流が大きく変わるため、定電流源の使用が望ましいです。',
        ko: '$V_S\\le V_F$이면 LED가 제대로 켜지지 않습니다. $V_S$가 $V_F$보다 조금 높을 때는 $V_F$ 편차와 온도 변화로 전류가 크게 출렁이므로 정전류원이 더 좋습니다.',
      },
    },
    {
      title: { zh: '电阻与 LED 的功耗', en: 'Power in the resistor and LED', ja: '抵抗と LED の消費電力', ko: '저항과 LED의 소비 전력' },
      tex: String.raw`P_R=\frac{(V_S-V_F)^2}{R}=(V_S-V_F)I_F,\qquad P_D=V_F I_F`,
      note: {
        zh: '电阻额定功率应大于 $P_R$ 并留约 2 倍余量；若 $P_R$ 很大，说明电源电压相对 $V_F$ 太高，可改用更低电源或串联多只 LED。',
        en: 'Choose a resistor rating above $P_R$ with about 2× margin; a large $P_R$ means $V_S$ is much higher than $V_F$, so lower the supply or put several LEDs in series.',
        ja: '抵抗の定格電力は $P_R$ より大きく、2 倍程度の余裕をとります。$P_R$ が大きい場合は電源電圧が $V_F$ に対して高すぎるので、電源を下げるか LED を直列に複数入れます。',
        ko: '저항 정격 전력은 $P_R$보다 크고 2배 정도 여유를 두세요. $P_R$이 크다면 전원 전압이 $V_F$에 비해 너무 높다는 뜻이므로 전원을 낮추거나 LED를 여러 개 직렬로 연결하세요.',
      },
    },
    {
      title: { zh: 'PWM 调光平均电流', en: 'Average current in PWM dimming', ja: 'PWM 調光の平均電流', ko: 'PWM 디밍의 평균 전류' },
      tex: String.raw`D=\frac{t_{on}}{T},\qquad I_{avg}=D\cdot I_F,\qquad f_{PWM}=\frac{1}{T}\gtrsim 200\ \text{Hz}`,
      note: {
        zh: 'PWM 只改变导通时间比例，不改变导通时的电流幅值 $I_F$；占空比 $D$ 从 0 到 1 对应熄灭到全亮。频率太低会看到闪烁，太高则开关损耗增加。',
        en: 'PWM changes only the fraction of time the LED is on, not the on-state current $I_F$; duty cycle $D$ from 0 to 1 runs from off to full brightness. Too low a frequency flickers visibly; too high a frequency increases switching loss.',
        ja: 'PWM は点灯時間の割合だけを変え、点灯時の電流振幅 $I_F$ は変えません。デューティ比 $D$ を 0 から 1 まで変えると消灯から最大輝度になります。周波数が低すぎるとちらつき、高すぎるとスイッチング損が増えます。',
        ko: 'PWM은 켜져 있는 시간 비율만 바꾸고 켜질 때의 전류 진폭 $I_F$는 바꾸지 않습니다. 듀티비 $D$를 0에서 1까지 바꾸면 꺼짐에서 최대 밝기가 됩니다. 주파수가 너무 낮으면 깜박이고, 너무 높으면 스위칭 손실이 커집니다.',
      },
    },
    {
      title: { zh: '发光波长与禁带宽度', en: 'Emission wavelength and band gap', ja: '発光波長と禁制帯幅', ko: '발광 파장과 밴드갭' },
      tex: String.raw`\lambda(\text{nm})\approx\frac{1240}{E_g(\text{eV})},\qquad V_F\approx\frac{E_g}{q}+I_F r_s`,
      note: {
        zh: '波长越短（红光约 625 nm、蓝光约 470 nm），$E_g$ 越大，因此蓝/白 LED 的 $V_F$ 明显高于红/黄 LED；这就是不同颜色不能共用同一限流电阻的原因。式中 $r_s$ 为芯片与引线的串联电阻。',
        en: 'Shorter wavelength (red about 625 nm, blue about 470 nm) means larger $E_g$, so blue/white LEDs have a clearly higher $V_F$ than red/yellow ones — which is why different colors cannot share one ballast resistor. Here $r_s$ is the series resistance of the chip and leads.',
        ja: '波長が短いほど（赤約 625 nm、青約 470 nm）$E_g$ が大きいので、青・白 LED の $V_F$ は赤・黄より明らかに高くなります。色の違う LED で 1 本の抵抗を共有できない理由です。$r_s$ はチップとリードの直列抵抗です。',
        ko: '파장이 짧을수록(빨강 약 625 nm, 파랑 약 470 nm) $E_g$가 커서 파랑·흰색 LED의 $V_F$가 빨강·노랑보다 확실히 높습니다. 서로 다른 색 LED가 저항 하나를 공유할 수 없는 이유입니다. $r_s$는 칩과 리드의 직렬 저항입니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '状态指示与面板背光', en: 'Status indicators and panel backlights', ja: '状態表示とパネルバックライト', ko: '상태 표시와 패널 백라이트' },
      text: {
        zh: '电源指示灯、充电状态、路由器端口闪烁和仪器面板背光都离不开 LED：串一个 220 Ω–1 kΩ 电阻接在 3.3 V 或 5 V 电源上，就能用毫安级电流提供清晰可见的状态信息。',
        en: 'Power lamps, charging indicators, blinking router ports, and instrument panel backlights all rely on LEDs: one 220 Ω–1 kΩ resistor from a 3.3 V or 5 V rail gives clearly visible status with only milliamps.',
        ja: '電源ランプ、充電状態、ルータのポート点滅、計測器のパネルバックライトには LED が欠かせません。3.3 V や 5 V 電源に 220 Ω〜1 kΩ の抵抗を直列に入れるだけで、数 mA の電流で十分見やすい表示が得られます。',
        ko: '전원 램프, 충전 상태, 라우터 포트 깜박임, 계측기 패널 백라이트에는 LED가 빠지지 않습니다. 3.3 V나 5 V 전원에 220 Ω~1 kΩ 저항을 직렬로 달면 몇 mA의 전류만으로도 또렷한 상태 표시를 얻을 수 있습니다.',
      },
    },
    {
      title: { zh: '数码管、点阵与 RGB 灯带', en: 'Seven-segment displays, dot matrices, and RGB strips', ja: '7 セグメント表示・ドットマトリクス・RGB テープ', ko: '7세그먼트 표시, 도트 매트릭스, RGB 테이프' },
      text: {
        zh: '微波炉、电子钟的七段数码管每一段都是一只（或几只）LED，由 74LS47/74LS48 译码或 MCU 扫描点亮；广告屏用行列扫描的 LED 点阵，装饰与氛围照明则用三路 PWM 控制的 RGB 灯带。',
        en: 'Each segment of the seven-segment display in a microwave or digital clock is one or more LEDs, driven by a 74LS47/74LS48 decoder or scanned by an MCU; advertising screens use row–column-scanned LED matrices, and mood lighting uses RGB strips with three PWM channels.',
        ja: '電子レンジやデジタル時計の 7 セグメント表示は、各セグメントが 1 個以上の LED でできており、74LS47／74LS48 デコーダや MCU の走査で点灯します。広告用ディスプレイは行列走査の LED マトリクス、装飾照明は 3 チャネル PWM 制御の RGB テープを使います。',
        ko: '전자레인지나 디지털시계의 7세그먼트 표시는 각 세그먼트가 LED 하나 이상으로 되어 있고 74LS47/74LS48 디코더나 MCU 주사로 켭니다. 광고 화면은 행렬 주사 LED 매트릭스를, 분위기 조명은 3채널 PWM으로 제어하는 RGB 테이프를 씁니다.',
      },
    },
    {
      title: { zh: '红外遥控与光电耦合器', en: 'Infrared remotes and optocouplers', ja: '赤外線リモコンとフォトカプラ', ko: '적외선 리모컨과 포토커플러' },
      text: {
        zh: '红外 LED（约 940 nm，$V_F$ 仅 1.2–1.5 V）以 38 kHz 脉冲发射遥控信号；光电耦合器内部用 LED 把电信号变成光，再由光电二极管/光电三极管接收，实现输入与输出之间的电气隔离。',
        en: 'An infrared LED (about 940 nm, $V_F$ only 1.2–1.5 V) transmits remote-control signals in 38 kHz pulses; inside an optocoupler an LED converts an electrical signal into light that a photodiode or phototransistor receives, providing galvanic isolation between input and output.',
        ja: '赤外 LED（約 940 nm、$V_F$ は 1.2〜1.5 V 程度）は 38 kHz のパルスでリモコン信号を送ります。フォトカプラの内部では LED が電気信号を光に変え、フォトダイオードやフォトトランジスタが受けて、入力と出力の間を電気的に絶縁します。',
        ko: '적외선 LED(약 940 nm, $V_F$는 1.2~1.5 V 정도)는 38 kHz 펄스로 리모컨 신호를 보냅니다. 포토커플러 안에서는 LED가 전기 신호를 빛으로 바꾸고 포토다이오드나 포토트랜지스터가 받아 입력과 출력 사이를 전기적으로 절연합니다.',
      },
    },
    {
      title: { zh: '白光照明与相机闪光', en: 'White lighting and camera flash', ja: '白色照明とカメラフラッシュ', ko: '백색 조명과 카메라 플래시' },
      text: {
        zh: '蓝光芯片激发黄色荧光粉的白光 LED 发光效率远高于白炽灯，成为手电筒、台灯、路灯和手机闪光灯的主流光源；大功率应用必须用恒流驱动并配散热器，因为结温升高会降低光效和寿命。',
        en: 'White LEDs, a blue chip exciting a yellow phosphor, far outperform incandescent bulbs in efficacy and now dominate flashlights, desk lamps, street lights, and phone flashes; high-power versions need constant-current drivers and heatsinks because rising junction temperature cuts efficacy and lifetime.',
        ja: '青色チップで黄色蛍光体を励起する白色 LED は、白熱電球よりはるかに発光効率が高く、懐中電灯、デスクライト、街灯、スマートフォンのフラッシュの主流になっています。高出力品は接合温度の上昇で効率と寿命が下がるため、定電流駆動と放熱器が必須です。',
        ko: '파랑 칩으로 노란 형광체를 여기시키는 백색 LED는 백열전구보다 발광 효율이 훨씬 높아 손전등, 책상 조명, 가로등, 휴대폰 플래시의 주류가 되었습니다. 고출력 제품은 접합 온도가 오르면 효율과 수명이 떨어지므로 정전류 구동과 방열판이 필수입니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把 LED 直接接到电源上', en: 'Wiring an LED straight across a supply', ja: 'LED を電源に直結する', ko: 'LED를 전원에 바로 연결한다' },
      text: {
        zh: '没有限流电阻时，5 V 电源通过导通的 LED 会产生远超额定值的电流，几秒内就可能烧毁。任何 LED 都必须串限流电阻或用恒流源驱动，并按 $R=(V_S-V_F)/I_F$ 计算阻值。',
        en: 'Without a series resistor, a 5 V supply across a conducting LED drives far more than its rated current and can destroy it within seconds. Every LED needs a series resistor or constant-current driver, sized with $R=(V_S-V_F)/I_F$.',
        ja: '直列抵抗がないと、5 V 電源から導通した LED に定格をはるかに超える電流が流れ、数秒で壊れることがあります。LED には必ず直列抵抗か定電流ドライバを使い、$R=(V_S-V_F)/I_F$ で値を決めます。',
        ko: '직렬 저항이 없으면 5 V 전원에서 도통한 LED에 정격을 훨씬 넘는 전류가 흘러 몇 초 만에 망가질 수 있습니다. 모든 LED에는 직렬 저항이나 정전류 드라이버가 필요하며 $R=(V_S-V_F)/I_F$로 값을 정합니다.',
      },
    },
    {
      title: { zh: '对所有颜色都套用同一个 $V_F$', en: 'Assuming one $V_F$ fits every color', ja: 'すべての色を同じ $V_F$ で計算する', ko: '모든 색에 같은 $V_F$를 적용한다' },
      text: {
        zh: '红色 LED 的 $V_F$ 约 1.8–2.2 V，蓝/白约 3.0–3.3 V；把蓝灯当 2 V 算会选出过小的电阻而烧灯，把红灯当 3.3 V 算又会选得过大而不亮或很暗。设计前先查具体型号的数据手册。',
        en: 'A red LED drops about 1.8–2.2 V, while a blue or white one drops 3.0–3.3 V. Sizing a blue LED for 2 V gives a resistor that is too small and overheats the LED; sizing a red LED for 3.3 V gives too large a resistor and dim or no light. Check the datasheet of the exact part first.',
        ja: '赤色 LED の $V_F$ は約 1.8〜2.2 V、青・白は約 3.0〜3.3 V です。青を 2 V として計算すると抵抗が小さすぎて LED を焼き、赤を 3.3 V として計算すると抵抗が大きすぎて暗くなります。設計前に型番のデータシートを確認しましょう。',
        ko: '빨간 LED의 $V_F$는 약 1.8~2.2 V, 파랑·흰색은 약 3.0~3.3 V입니다. 파랑을 2 V로 계산하면 저항이 너무 작아 LED가 타고, 빨강을 3.3 V로 계산하면 저항이 너무 커져 어둡거나 안 켜집니다. 설계 전에 해당 부품의 데이터시트를 확인하세요.',
      },
    },
    {
      title: { zh: '反接在高压上或忽略反向耐压', en: 'Reverse-connecting across a high voltage or ignoring $V_{RM}$', ja: '高電圧に逆接続する、逆耐圧を無視する', ko: '높은 전압에 거꾸로 연결하거나 역내압을 무시한다' },
      text: {
        zh: 'LED 不是整流管，最大反向电压一般只有 5 V。在 12 V 或交流电路中若极性接反或没有反并联保护二极管，反向击穿会直接损坏器件；用万用表二极管挡检查极性再上电。',
        en: 'An LED is not a rectifier: its maximum reverse voltage is typically only 5 V. In a 12 V or AC circuit, reversed polarity or a missing antiparallel protection diode causes reverse breakdown and permanent damage; verify polarity with a multimeter diode test before powering up.',
        ja: 'LED は整流管ではなく、最大逆電圧は通常 5 V しかありません。12 V や交流回路で極性を逆にしたり逆並列保護ダイオードを省いたりすると、逆方向降伏で永久に壊れます。電源投入前にテスターのダイオードモードで極性を確認しましょう。',
        ko: 'LED는 정류 다이오드가 아니며 최대 역전압은 보통 5 V뿐입니다. 12 V나 교류 회로에서 극성을 반대로 하거나 역병렬 보호 다이오드를 빠뜨리면 역방향 항복으로 영구 손상됩니다. 전원을 넣기 전에 멀티미터 다이오드 모드로 극성을 확인하세요.',
      },
    },
    {
      title: { zh: 'RGB 通道共用电阻或并联 LED 共用电阻', en: 'Sharing one resistor across RGB channels or parallel LEDs', ja: 'RGB チャネルや並列 LED で抵抗を共有する', ko: 'RGB 채널이나 병렬 LED가 저항 하나를 공유한다' },
      text: {
        zh: '不同颜色 LED 的 $V_F$ 不同，直接并联时电流会大量流向 $V_F$ 较低的那一路（如红光压过绿、蓝光），导致颜色失衡甚至过流。RGB 每路要独立串电阻，多只同色 LED 并联时也应每只单独串电阻。',
        en: 'Different colors have different $V_F$, so directly paralleling them lets most of the current crowd into the lower-$V_F$ channel (red hogging current from green and blue), unbalancing colors or overstressing one chip. Give each RGB channel its own resistor, and when paralleling same-color LEDs, give each LED its own resistor too.',
        ja: '色によって $V_F$ が違うため、そのまま並列にすると $V_F$ の低い経路に電流が集中します（赤が緑・青より多く流れる）。色が偏ったり片方だけ過電流になったりします。RGB は各チャネルに、同色 LED の並列でも 1 個ずつに抵抗を入れます。',
        ko: '색마다 $V_F$가 달라 그대로 병렬로 연결하면 $V_F$가 낮은 쪽으로 전류가 몰립니다(빨강이 초록·파랑보다 더 많이 흐름). 색이 치우치거나 한쪽만 과전류가 됩니다. RGB는 채널마다, 같은 색 LED를 병렬로 연결할 때도 LED마다 저항을 따로 달아야 합니다.',
      },
    },
  ],
  examTips: {
    zh: [
      'LED 正偏导通发光，$V_F$ 随颜色变：红/黄约 1.8–2.2 V，蓝/白约 3.0–3.3 V；反偏截止，最大反向电压通常仅约 5 V。',
      '驱动计算三件套：$R=(V_S-V_F)/I_F$、$I_F=(V_S-V_F)/R$、$P_R=(V_S-V_F)^2/R$；亮度由电流决定，不是由电压决定。',
      'PWM 调光保持导通电流 $I_F$ 不变，平均电流 $I_{avg}=D\\cdot I_F$；占空比越大越亮，频率需足够高以免闪烁。',
      'RGB 三色 $V_F$ 不同，每路必须独立限流电阻；共阴极 = 公共 K 接地、阳极经电阻接高电平，共阳极 = 公共 A 接正电源、阴极经电阻拉低。',
    ],
    en: [
      'An LED conducts and emits when forward-biased; $V_F$ depends on color (red/yellow 1.8–2.2 V, blue/white 3.0–3.3 V). Reverse-biased it blocks, and its maximum reverse voltage is usually only about 5 V.',
      'The three drive calculations: $R=(V_S-V_F)/I_F$, $I_F=(V_S-V_F)/R$, and $P_R=(V_S-V_F)^2/R$. Brightness is set by current, not voltage.',
      'PWM dimming keeps the on-state current $I_F$ fixed; average current is $I_{avg}=D\\cdot I_F$, so larger duty cycle looks brighter, and the frequency must be high enough to avoid visible flicker.',
      'RGB colors have different $V_F$, so each channel needs its own ballast resistor. Common cathode = shared K grounded, anodes driven high through resistors; common anode = shared A to the positive rail, cathodes pulled low through resistors.',
    ],
    ja: [
      'LED は順バイアスで導通・発光し、$V_F$ は色で変わる（赤・黄 1.8〜2.2 V、青・白 3.0〜3.3 V）。逆バイアスでは遮断し、最大逆電圧は通常約 5 V しかない。',
      '駆動計算の 3 点セット：$R=(V_S-V_F)/I_F$、$I_F=(V_S-V_F)/R$、$P_R=(V_S-V_F)^2/R$。明るさを決めるのは電圧ではなく電流。',
      'PWM 調光は導通時の電流 $I_F$ を一定に保ち、平均電流は $I_{avg}=D\\cdot I_F$。デューティ比が大きいほど明るく、周波数はちらつきが見えないよう十分高くする。',
      'RGB は色ごとに $V_F$ が違うので各チャネルに独立した制限抵抗が必要。共カソードは共通 K を接地しアノードを抵抗経由で高レベルに、共アノードは共通 A を正電源につなぎカソードを抵抗経由で引き下げる。',
    ],
    ko: [
      'LED는 순방향 바이어스에서 도통하며 빛을 내고, $V_F$는 색에 따라 다릅니다(빨강·노랑 1.8~2.2 V, 파랑·흰색 3.0~3.3 V). 역방향에서는 차단되며 최대 역전압은 보통 약 5 V뿐입니다.',
      '구동 계산 세 가지: $R=(V_S-V_F)/I_F$, $I_F=(V_S-V_F)/R$, $P_R=(V_S-V_F)^2/R$. 밝기를 정하는 것은 전압이 아니라 전류입니다.',
      'PWM 디밍은 도통 시 전류 $I_F$를 일정하게 유지하며 평균 전류는 $I_{avg}=D\\cdot I_F$입니다. 듀티비가 클수록 밝고, 주파수는 깜박임이 보이지 않을 만큼 충분히 높여야 합니다.',
      'RGB는 색마다 $V_F$가 달라 채널마다 독립된 제한 저항이 필요합니다. 공통 캐소드는 공통 K를 접지하고 애노드를 저항을 거쳐 높은 레벨로, 공통 애노드는 공통 A를 양전원에 연결하고 캐소드를 저항을 거쳐 끌어내립니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '用 5 V 电源点亮一只红色 LED（$V_F=2.1\\ \\text{V}$），希望正向电流约 15 mA，最合适的限流电阻是？',
        en: 'A red LED ($V_F=2.1\\ \\text{V}$) is to be lit from a 5 V supply at about 15 mA. Which series resistor is most suitable?',
        ja: '5 V 電源で赤色 LED（$V_F=2.1\\ \\text{V}$）を約 15 mA で点灯するのに最も適した直列抵抗は？',
        ko: '5 V 전원으로 빨간 LED($V_F=2.1\\ \\text{V}$)를 약 15 mA로 켜려고 합니다. 가장 적합한 직렬 저항은?',
      },
      options: {
        zh: ['100 Ω', '150 Ω', '200 Ω', '330 Ω'],
        en: ['100 Ω', '150 Ω', '200 Ω', '330 Ω'],
        ja: ['100 Ω', '150 Ω', '200 Ω', '330 Ω'],
        ko: ['100 Ω', '150 Ω', '200 Ω', '330 Ω'],
      },
      answer: 2,
      explain: {
        zh: '$R=(V_S-V_F)/I_F=(5-2.1)/0.015\\approx 193\\ \\Omega$，最接近的标准值是 200 Ω，此时 $I_F=2.9/200=14.5\\ \\text{mA}$，符合目标。100 Ω 给出 29 mA，远超普通指示灯额定电流；150 Ω 约 19.3 mA，偏大；330 Ω 只有 8.8 mA，会明显偏暗。',
        en: '$R=(V_S-V_F)/I_F=(5-2.1)/0.015\\approx 193\\ \\Omega$, so the nearest standard value is 200 Ω, which gives $I_F=2.9/200=14.5\\ \\text{mA}$ — right on target. 100 Ω would pass 29 mA, far above an indicator LED’s rating; 150 Ω gives about 19.3 mA, a bit high; 330 Ω gives only 8.8 mA and would look dim.',
        ja: '$R=(V_S-V_F)/I_F=(5-2.1)/0.015\\approx 193\\ \\Omega$ なので、最も近い標準値は 200 Ω です。このとき $I_F=2.9/200=14.5\\ \\text{mA}$ で目標に合います。100 Ω では 29 mA 流れて表示用 LED の定格を大きく超え、150 Ω は約 19.3 mA でやや多く、330 Ω は 8.8 mA しか流れず暗くなります。',
        ko: '$R=(V_S-V_F)/I_F=(5-2.1)/0.015\\approx 193\\ \\Omega$이므로 가장 가까운 표준값은 200 Ω이고, 이때 $I_F=2.9/200=14.5\\ \\text{mA}$로 목표에 맞습니다. 100 Ω이면 29 mA가 흘러 표시용 LED 정격을 크게 넘고, 150 Ω은 약 19.3 mA로 조금 높으며, 330 Ω은 8.8 mA밖에 흐르지 않아 눈에 띄게 어둡습니다.',
      },
    },
    {
      question: {
        zh: '关于 LED 亮度与 PWM 调光，下列说法正确的是？',
        en: 'Which statement about LED brightness and PWM dimming is correct?',
        ja: 'LED の明るさと PWM 調光について正しいものは？',
        ko: 'LED 밝기와 PWM 디밍에 대한 설명으로 옳은 것은?',
      },
      options: {
        zh: ['PWM 使 LED 每次导通时仍流过额定电流 $I_F$，通过改变占空比 $D$ 调节平均亮度，平均电流约为 $D\\cdot I_F$', 'LED 亮度与两端电压成正比，把电压从 2 V 降到 1 V 亮度就减半', 'PWM 调光时占空比越小，LED 越亮', '最省电的调光方式是在 LED 回路串联可变电阻并调到阻值最大'],
        en: ['PWM keeps the on-state current at the rated $I_F$ and varies the duty cycle $D$, so average brightness scales with average current $D\\cdot I_F$', 'LED brightness is proportional to voltage, so halving the voltage from 2 V to 1 V halves the brightness', 'In PWM dimming, a smaller duty cycle makes the LED brighter', 'The most efficient way to dim is to put a variable resistor in series and set it to maximum resistance'],
        ja: ['PWM は点灯時の電流を定格 $I_F$ のままにし、デューティ比 $D$ を変えて平均電流 $D\\cdot I_F$ で明るさを調整する', 'LED の明るさは両端電圧に比例し、2 V を 1 V に下げると明るさも半分になる', 'PWM 調光ではデューティ比が小さいほど明るくなる', '最も省電力な調光は、可変抵抗を直列に入れて抵抗値を最大にすることである'],
        ko: ['PWM은 켜질 때의 전류를 정격 $I_F$로 유지하고 듀티비 $D$를 바꿔 평균 전류 $D\\cdot I_F$로 밝기를 조절한다', 'LED 밝기는 양단 전압에 비례하므로 전압을 2 V에서 1 V로 낮추면 밝기도 절반이 된다', 'PWM 디밍에서는 듀티비가 작을수록 LED가 더 밝다', '가장 전력이 적게 드는 디밍은 가변 저항을 직렬로 넣고 저항값을 최대로 맞추는 것이다'],
      },
      answer: 0,
      explain: {
        zh: 'LED 亮度近似正比于正向电流 $I_F$，PWM 让导通期间的电流保持额定值，只按占空比 $D=t_{on}/T$ 通断，因此平均电流 $I_{avg}=D\\cdot I_F$，人眼按平均亮度感知。亮度不与电压成正比（第一项错，第二项错）；$D$ 越小平均电流越小，灯越暗（第三项错）；串可变电阻靠发热消耗多余电压，效率低且大阻值时几乎无电流（第四项错）。',
        en: 'LED brightness tracks forward current $I_F$, and PWM holds the on-state current at its rated value while switching with duty cycle $D=t_{on}/T$; the average current is $I_{avg}=D\\cdot I_F$, which the eye integrates into brightness. Brightness is not proportional to voltage (option 2 wrong; and 2 V to 1 V would in fact turn the LED off), and a smaller duty cycle means less average current and dimmer light (option 3 wrong). A series variable resistor burns the excess voltage as heat and is inefficient; at maximum resistance the current is almost zero (option 4 wrong).',
        ja: 'LED の明るさは順方向電流 $I_F$ にほぼ比例し、PWM は点灯中の電流を定格値に保ったままデューティ比 $D=t_{on}/T$ でオン・オフするので、平均電流は $I_{avg}=D\\cdot I_F$ となり、目が平均して明るさとして感じます。明るさは電圧に比例せず（2 番目は誤り。実際には 2 V から 1 V に下げると消灯する）、$D$ が小さいほど平均電流が減って暗くなります（3 番目は誤り）。可変抵抗を直列に入れる方式は余分な電圧を熱として消費し効率が悪く、最大抵抗では電流がほぼゼロになります（4 番目は誤り）。',
        ko: 'LED 밝기는 순방향 전류 $I_F$에 거의 비례하고, PWM은 켜져 있는 동안의 전류를 정격값으로 유지한 채 듀티비 $D=t_{on}/T$로 켜고 끄므로 평균 전류가 $I_{avg}=D\\cdot I_F$가 되고 눈이 이를 평균 내어 밝기로 느낍니다. 밝기는 전압에 비례하지 않으며(2번 틀림, 실제로 2 V를 1 V로 낮추면 꺼짐), $D$가 작을수록 평균 전류가 줄어 어두워집니다(3번 틀림). 가변 저항을 직렬로 넣는 방식은 남는 전압을 열로 낭비해 효율이 나쁘고 최대 저항에서는 전류가 거의 0이 됩니다(4번 틀림).',
      },
    },
    {
      question: {
        zh: '关于共阴极 RGB LED 的接法与限流，下列说法正确的是？',
        en: 'Which statement about wiring and current limiting for a common-cathode RGB LED is correct?',
        ja: '共カソード RGB LED の接続と電流制限について正しいものは？',
        ko: '공통 캐소드 RGB LED의 연결과 전류 제한에 대한 설명으로 옳은 것은?',
      },
      options: {
        zh: ['公共阴极接正电源，三个阳极分别经电阻接地', '三个阳极接在一起，三个阴极经同一只限流电阻接地', '红、绿、蓝三颗芯片的 $V_F$ 完全相同，可以共用一只限流电阻', '公共阴极接地，三个阳极各经自己的限流电阻接高电平（或由高边开关驱动），即可分别点亮'],
        en: ['Tie the common cathode to the positive supply and each anode to ground through its own resistor', 'Tie the three anodes together and ground the three cathodes through one shared resistor', 'The red, green, and blue chips have identical $V_F$, so they can share one ballast resistor', 'Ground the common cathode; connect each anode to a high level through its own resistor (or high-side switch) to light the channels independently'],
        ja: ['共通カソードを正電源につなぎ、3 つのアノードをそれぞれ抵抗を通して接地する', '3 つのアノードをまとめ、3 つのカソードを 1 本の共有抵抗を通して接地する', '赤・緑・青の 3 チップは $V_F$ が完全に同じなので、制限抵抗を 1 本共有できる', '共通カソードを接地し、3 つのアノードをそれぞれの制限抵抗を通して高レベル（またはハイサイドスイッチ）に接続すれば個別に点灯できる'],
        ko: ['공통 캐소드를 양전원에 연결하고 세 애노드를 각각 저항을 거쳐 접지한다', '세 애노드를 묶고 세 캐소드를 저항 하나를 거쳐 접지한다', '빨강·초록·파랑 칩은 $V_F$가 완전히 같아 제한 저항 하나를 공유할 수 있다', '공통 캐소드를 접지하고 세 애노드를 각자의 제한 저항을 거쳐 높은 레벨(또는 고측 스위치)에 연결하면 채널을 따로 켤 수 있다'],
      },
      answer: 3,
      explain: {
        zh: '共阴极把三颗芯片的阴极连在一起，所以公共端接地、各阳极经独立电阻接高电平（或由高边开关供电）时电流从阳极流向公共阴极，可以分别点亮；这是第四项。第一项把共阴极当成共阳极接反了；第二项混淆了共阳/共阴极，而且红光 $V_F\\approx 2.0\\ \\text{V}$、蓝绿光约 3.0–3.2 V，共用一只电阻会使电流严重偏向红光，第三项也错，所以每路必须各串限流电阻。',
        en: 'A common-cathode RGB LED joins the three cathodes internally, so grounding that common pin and taking each anode high through its own resistor (or high-side switch) sends current from anode to shared cathode and lights channels independently — statement 4. Statement 1 reverses the part into a common-anode hookup; statement 2 confuses common anode with common cathode; and because red has $V_F\\approx 2.0\\ \\text{V}$ while blue and green need about 3.0–3.2 V, one shared resistor would let red hog the current, so statement 3 is wrong and each channel needs its own resistor.',
        ja: '共カソード RGB LED は 3 つのカソードが内部でつながっているので、共通ピンを接地し各アノードを独立した抵抗（またはハイサイドスイッチ）を通して高レベルにすると、電流がアノードから共通カソードへ流れ、チャネルを個別に点灯できます。これが 4 番目です。1 番目は共アノードの接続を逆にしたもの、2 番目は共アノードと共カソードの混同です。赤の $V_F\\approx 2.0\\ \\text{V}$ に対し青・緑は約 3.0〜3.2 V 必要なので、抵抗 1 本を共有すると赤に電流が集中するため 3 番目も誤りで、各チャネルに制限抵抗が必要です。',
        ko: '공통 캐소드 RGB LED는 세 캐소드가 내부에서 이어져 있으므로 공통 핀을 접지하고 각 애노드를 독립 저항(또는 고측 스위치)을 거쳐 높은 레벨로 연결하면 전류가 애노드에서 공통 캐소드로 흘러 채널을 따로 켤 수 있습니다. 이것이 4번입니다. 1번은 공통 애노드 연결을 거꾸로 쓴 것이고, 2번은 공통 애노드와 공통 캐소드를 혼동한 것입니다. 빨간 LED의 $V_F\\approx 2.0\\ \\text{V}$에 비해 파랑·초록은 약 3.0~3.2 V가 필요하므로 저항 하나를 공유하면 빨강에 전류가 몰려 3번도 틀렸으며, 채널마다 제한 저항이 있어야 합니다.',
      },
    },
  ],
  related: ['diode', 'resistor', 'zener-diode', 'photodiode', 'seven-segment'],
  lab: { engine: 'led' },
  model3d: { kind: 'led', label: 'LED 5 mm', pins: 2, bodyColor: '#d92b2b', accent: '#f7d154' },
  sources: [
    '模拟电子技术 · 第3章 二极管及其基本电路 · 3.5 特殊二极管（发光二极管）',
    '模拟电子技术 · 第3章 3.2 PN 结的形成及特性',
    '核心讲义 · 模电 一、半导体器件与二极管',
    '核心讲义 · 模电 反馈放大电路（LED 恒流驱动）',
  ],
};

export default led;
