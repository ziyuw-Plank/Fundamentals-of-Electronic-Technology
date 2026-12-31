import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-3',
  focus: loc(
    '从 PN 结单向导电性出发，掌握二极管的 I-V 特性、四种简化模型与电路分析方法，并认识齐纳、变容、肖特基和光电器件。',
    'Start from the unilateral conduction of the PN junction, master the diode I-V characteristic, four equivalent models and circuit analysis methods, and get to know Zener, varactor, Schottky and optoelectronic devices.',
    'PN 接合の一方向導通性から出発し、ダイオードの I-V 特性・4 つの等価モデル・回路解析法を身につけ、ツェナー・バラクタ・ショットキー・光デバイスを学びます。',
    'PN 접합의 단방향 전도성에서 출발하여 다이오드의 I-V 특성, 네 가지 등가 모델과 회로 해석법을 익히고 제너·바랙터·쇼트키·광전자 소자를 이해합니다.',
  ),
  outline: [
    {
      num: '3.1',
      title: loc('半导体的基本知识', 'Semiconductor basics', '半導体の基礎', '반도체 기초'),
      points: locList(
        ['本征半导体：化学成分纯净的单晶体，热激发产生电子-空穴对', 'N 型半导体：掺五价元素（磷），自由电子为多子，施主杂质', 'P 型半导体：掺三价元素（硼），空穴为多子，受主杂质'],
        ['Intrinsic semiconductor: pure single crystal; thermal excitation creates electron-hole pairs', 'N-type: doped with pentavalent atoms (P); electrons are majority carriers; donor impurity', 'P-type: doped with trivalent atoms (B); holes are majority carriers; acceptor impurity'],
        ['真性半導体：純粋な単結晶。熱励起で電子・正孔対が生じる', 'N 型：5 価元素（リン）を添加。自由電子が多数キャリア、ドナー不純物', 'P 型：3 価元素（ホウ素）を添加。正孔が多数キャリア、アクセプタ不純物'],
        ['진성 반도체: 화학적으로 순수한 단결정, 열 여기로 전자-정공 쌍 생성', 'N형: 5가 원소(인) 첨가, 자유전자가 다수 캐리어, 도너 불순물', 'P형: 3가 원소(붕소) 첨가, 정공이 다수 캐리어, 억셉터 불순물'],
      ),
    },
    {
      num: '3.2',
      title: loc('PN 结的形成及特性', 'PN junction: formation and properties', 'PN 接合の形成と特性', 'PN 접합의 형성과 특성'),
      points: locList(
        ['多子扩散与少子漂移达到动态平衡，形成空间电荷区（内电场）', '正偏：低电阻、大正向扩散电流；反偏：高电阻、i_D = −I_S', '反偏电压足够大时反向击穿：电击穿（齐纳、雪崩）可逆，热击穿不可逆', '电容效应：势垒电容 C_B 与扩散电容 C_D'],
        ['Majority-carrier diffusion balances minority-carrier drift, forming the space-charge region (built-in field)', 'Forward bias: low resistance, large diffusion current; reverse bias: high resistance, i_D = −I_S', 'Large reverse voltage causes breakdown: electrical (Zener, avalanche) is reversible; thermal is not', 'Capacitance: barrier capacitance C_B and diffusion capacitance C_D'],
        ['多数キャリアの拡散と少数キャリアのドリフトが平衡し、空間電荷領域（内部電界）を形成', '順方向：低抵抗・大きな拡散電流。逆方向：高抵抗・i_D = −I_S', '逆電圧が大きいと降伏：電気的降伏（ツェナー・雪崩）は可逆、熱破壊は不可逆', '容量効果：障壁容量 C_B と拡散容量 C_D'],
        ['다수 캐리어 확산과 소수 캐리어 드리프트가 평형을 이루어 공간전하 영역(내장 전계) 형성', '순방향: 낮은 저항, 큰 확산 전류; 역방향: 높은 저항, i_D = −I_S', '역전압이 크면 항복: 전기적 항복(제너·애벌랜치)은 가역, 열적 항복은 비가역', '커패시턴스 효과: 장벽 커패시턴스 C_B와 확산 커패시턴스 C_D'],
      ),
    },
    {
      num: '3.3',
      title: loc('半导体二极管', 'Semiconductor diode', '半導体ダイオード', '반도체 다이오드'),
      points: locList(
        ['结构：点接触型（结面积小、结电容小，用于检波、变频等高频电路）；面接触型（结面积大，用于工频大电流整流）', '符号：阳极 a、阴极 k；伏安特性 i_D = I_S(e^{v_D/V_T} − 1)', '主要参数：最大整流电流 I_F、反向击穿电压 V_BR、反向电流 I_R、极间电容 C_d、反向恢复时间 T_RR'],
        ['Structure: point-contact (small junction area and capacitance, for detection/mixing at high frequency); area-contact (large area, for mains-frequency high-current rectification)', 'Symbol: anode a, cathode k; characteristic i_D = I_S(e^{v_D/V_T} − 1)', 'Ratings: maximum rectified current I_F, reverse breakdown voltage V_BR, reverse current I_R, junction capacitance C_d, reverse recovery time T_RR'],
        ['構造：点接触型（接合面積・容量が小さく、検波・周波数変換などの高周波用）、面積接触型（大面積で商用周波数の大電流整流用）', '記号：アノード a、カソード k。特性 i_D = I_S(e^{v_D/V_T} − 1)', '主な諸元：最大整流電流 I_F、逆降伏電圧 V_BR、逆電流 I_R、接合容量 C_d、逆回復時間 T_RR'],
        ['구조: 점접촉형(접합 면적·커패시턴스가 작아 검파·주파수 변환 등 고주파용), 면접촉형(면적이 커서 상용주파수 대전류 정류용)', '기호: 애노드 a, 캐소드 k; 특성 i_D = I_S(e^{v_D/V_T} − 1)', '주요 파라미터: 최대 정류 전류 I_F, 역방향 항복 전압 V_BR, 역방향 전류 I_R, 접합 커패시턴스 C_d, 역회복 시간 T_RR'],
      ),
    },
    {
      num: '3.4',
      title: loc('二极管基本电路及其分析方法', 'Diode circuits and analysis methods', 'ダイオード基本回路と解析法', '다이오드 기본 회로와 해석법'),
      points: locList(
        ['图解分析：由 KVL 得负载线 i_D = −v_D/R + V_DD/R，与特性曲线交于工作点 Q', '简化模型：理想模型、恒压降模型（硅 0.7 V）、折线模型（V_th、r_D）、小信号模型 r_d = V_T/I_D', '典型应用：整流、静态工作点计算、限幅与钳位、开关电路、小信号分析（直流通路 + 小信号交流通路）'],
        ['Graphical analysis: KVL gives the load line i_D = −v_D/R + V_DD/R; its intersection with the device curve is the operating point Q', 'Models: ideal, constant drop (0.7 V for Si), piecewise-linear (V_th, r_D), small-signal r_d = V_T/I_D', 'Applications: rectification, quiescent point, limiting/clamping, switching, small-signal analysis (DC path + AC small-signal path)'],
        ['図式解析：KVL より負荷線 i_D = −v_D/R + V_DD/R を引き、特性曲線との交点が動作点 Q', '簡略モデル：理想、定電圧降下（Si 0.7 V）、折線（V_th、r_D）、小信号 r_d = V_T/I_D', '応用：整流、静的動作点、限幅・クランプ、スイッチ回路、小信号解析（直流路＋小信号交流路）'],
        ['그래프 해석: KVL로 부하선 i_D = −v_D/R + V_DD/R을 그어 특성 곡선과의 교점이 동작점 Q', '모델: 이상, 정전압강하(Si 0.7 V), 꺾은선(V_th, r_D), 소신호 r_d = V_T/I_D', '응용: 정류, 정적 동작점, 제한·클램프, 스위치 회로, 소신호 해석(직류 경로 + 소신호 교류 경로)'],
      ),
    },
    {
      num: '3.5',
      title: loc('特殊二极管', 'Special diodes', '特殊ダイオード', '특수 다이오드'),
      points: locList(
        ['齐纳二极管：反向电击穿区稳压，参数 V_Z、r_Z、P_ZM、I_Z(max)/I_Z(min)、电压温度系数', '变容二极管：反偏电压控制结电容；肖特基二极管：金属-半导体结，正向压降低、速度快', '光电器件：光电二极管（光→电流）、发光二极管 LED（电→光）、激光二极管、太阳能电池（光生电流经内电场输出）'],
        ['Zener diode: regulation in reverse breakdown; V_Z, r_Z, P_ZM, I_Z(max)/I_Z(min), voltage temperature coefficient', 'Varactor: reverse voltage controls junction capacitance; Schottky: metal-semiconductor junction, low forward drop and fast', 'Optoelectronic devices: photodiode (light→current), LED (current→light), laser diode, solar cell (photocurrent driven by built-in field)'],
        ['ツェナーダイオード：逆方向降伏領域で定電圧。V_Z、r_Z、P_ZM、I_Z(max)/I_Z(min)、電圧温度係数', 'バラクタ：逆電圧で接合容量を制御。ショットキー：金属-半導体接合、順方向電圧降下が低く高速', '光デバイス：フォトダイオード（光→電流）、LED（電流→光）、レーザーダイオード、太陽電池（光電流を内部電界で出力）'],
        ['제너 다이오드: 역방향 항복 영역에서 정전압, V_Z, r_Z, P_ZM, I_Z(max)/I_Z(min), 전압 온도계수', '바랙터: 역전압으로 접합 커패시턴스 제어; 쇼트키: 금속-반도체 접합, 낮은 순방향 전압과 빠른 속도', '광전자 소자: 포토다이오드(빛→전류), LED(전류→빛), 레이저 다이오드, 태양전지(광생성 전류를 내장 전계로 출력)'],
      ),
    },
  ],
  figures: [
    {
      id: 'a3-diode-iv',
      title: loc('二极管符号、伏安特性与指数模型', 'Diode symbol, I-V characteristic and exponential model', 'ダイオードの記号・I-V 特性・指数モデル', '다이오드 기호, I-V 특성과 지수 모델'),
      tag: 'curve',
      points: locList(
        ['阳极 a 为正、阴极 k 为负；正偏时低电阻、大正向电流，反偏时高电阻、电流约为 −I_S', '特性方程 i_D = I_S(e^{v_D/V_T} − 1)，T = 300 K 时 V_T = kT/q ≈ 26 mV', '正向存在死区 V_th；反偏电压达到 V_BR 时反向击穿'],
        ['Anode a is positive, cathode k is negative; forward bias gives low resistance and large current, reverse bias gives high resistance with i_D ≈ −I_S', 'Characteristic i_D = I_S(e^{v_D/V_T} − 1); at T = 300 K, V_T = kT/q ≈ 26 mV', 'Forward has a dead zone V_th; reverse breakdown occurs near V_BR'],
        ['アノード a が正、カソード k が負。順方向は低抵抗・大電流、逆方向は高抵抗で約 −I_S', '特性式 i_D = I_S(e^{v_D/V_T} − 1)。T = 300 K で V_T = kT/q ≈ 26 mV', '順方向に死区間 V_th があり、逆電圧が V_BR に達すると降伏'],
        ['애노드 a가 +, 캐소드 k가 −; 순방향은 낮은 저항·큰 전류, 역방향은 높은 저항·약 −I_S', '특성식 i_D = I_S(e^{v_D/V_T} − 1), T = 300 K에서 V_T = kT/q ≈ 26 mV', '순방향에 데드존 V_th가 있고, 역전압이 V_BR에 이르면 항복'],
      ),
      formulas: [
        formula(String.raw`i_D=I_S\left(e^{v_D/V_T}-1\right)`, '二极管伏安特性', 'Diode characteristic', 'ダイオード特性', '다이오드 특성'),
        formula(String.raw`V_T=\frac{kT}{q}\approx26\,\mathrm{mV}\quad(T=300\,\mathrm{K})`, '温度电压当量', 'Thermal voltage', '熱電圧', '열전압'),
        formula(String.raw`i_D\approx-I_S\quad(v_D<0)`, '反偏近似', 'Reverse-bias approximation', '逆バイアス近似', '역바이어스 근사'),
      ],
    },
    {
      id: 'a3-models',
      title: loc('四种等效模型：理想、恒压降、折线、小信号', 'Four equivalent models: ideal, constant-drop, piecewise, small-signal', '4 つの等価モデル：理想・定電圧降下・折線・小信号', '네 가지 등가 모델: 이상, 정전압강하, 꺾은선, 소신호'),
      tag: 'model',
      points: locList(
        ['理想模型：导通 i_D > 0 时 v_D = 0，截止 v_D < 0 时 i_D = 0', '恒压降模型：导通后 V_D = 0.7 V（硅典型值）；折线模型：V_th = 0.5 V（硅典型值）串联 r_D', '小信号模型：过 Q 点切线等效为微变电阻 r_d；只适用于正向偏置、v_D ≫ V_T、Q 点附近的小变化量', 'r_d 与静态工作点有关：I_D 越大，r_d 越小'],
        ['Ideal: conducting i_D > 0 gives v_D = 0; off v_D < 0 gives i_D = 0', 'Constant-drop: V_D = 0.7 V (typical Si); piecewise: V_th = 0.5 V (typical Si) in series with r_D', 'Small-signal: tangent at Q gives r_d; valid only in forward bias, v_D ≫ V_T, for small excursions around Q', 'r_d depends on the quiescent point: larger I_D gives smaller r_d'],
        ['理想：導通 i_D > 0 で v_D = 0、遮断 v_D < 0 で i_D = 0', '定電圧降下：導通後 V_D = 0.7 V（Si 代表値）。折線：V_th = 0.5 V（Si 代表値）と r_D の直列', '小信号：Q 点の接線を微変抵抗 r_d で表す。順バイアス・v_D ≫ V_T・Q 点近傍の微小変化のみ有効', 'r_d は Q 点に依存し、I_D が大きいほど小さい'],
        ['이상: 도통 i_D > 0이면 v_D = 0, 차단 v_D < 0이면 i_D = 0', '정전압강하: 도통 후 V_D = 0.7 V(Si 대표값); 꺾은선: V_th = 0.5 V(Si 대표값)와 r_D 직렬', '소신호: Q점 접선을 미소저항 r_d로 표현; 순방향 바이어스, v_D ≫ V_T, Q점 근처 소변화량에만 유효', 'r_d는 Q점에 따라 달라지며 I_D가 클수록 작아짐'],
      ),
      formulas: [
        formula(String.raw`\text{恒压降：}V_D=0.7\,\mathrm{V}\ \text{（硅）}`, '恒压降模型', 'Constant-drop model', '定電圧降下モデル', '정전압강하 모델'),
        formula(String.raw`V_D=V_{th}+I_Dr_D`, '折线模型', 'Piecewise-linear model', '折線モデル', '꺾은선 모델'),
        formula(String.raw`r_d=\frac{V_T}{I_D}=\frac{26\,\mathrm{mV}}{I_D(\mathrm{mA})}`, '小信号微变电阻', 'Small-signal resistance', '小信号微変抵抗', '소신호 미소저항'),
      ],
    },
    {
      id: 'a3-zener',
      title: loc('齐纳二极管稳压电路', 'Zener diode regulator', 'ツェナーダイオード定電圧回路', '제너다이오드 정전압 회로'),
      tag: 'circuit',
      points: locList(
        ['D_Z 反向并联在输出端，与 R_L 并联；只要工作在电击穿区且电流在限值内，输出电压稳定在 V_Z', '串联限流电阻 R 承受 V_I − V_Z，电流关系 I_R = I_Z + I_O，R 不可省', '稳压条件：I_Z(min) ≤ I_Z ≤ I_Z(max)；I_Z 超出范围会失去稳压或过热损坏', '设计 R：按最小输入电压、最大负载电流满足 I_Z ≥ I_Z(min)，按最大输入电压、最小负载电流满足 I_Z ≤ I_Z(max)'],
        ['D_Z is reverse-connected across the output in parallel with R_L; while in electrical breakdown and within current limits, V_O stays at V_Z', 'Series resistor R drops V_I − V_Z; currents obey I_R = I_Z + I_O, so R is essential', 'Regulation condition: I_Z(min) ≤ I_Z ≤ I_Z(max); outside this window regulation fails or the device overheats', 'Design R: at minimum V_I and maximum I_O keep I_Z ≥ I_Z(min); at maximum V_I and minimum I_O keep I_Z ≤ I_Z(max)'],
        ['D_Z を出力に逆方向並列（R_L と並列）に接続。電気的降伏領域で電流が許容範囲なら V_O は V_Z に安定', '直列抵抗 R が V_I − V_Z を分担。電流は I_R = I_Z + I_O で、R は省略不可', '安定化条件：I_Z(min) ≤ I_Z ≤ I_Z(max)。範囲外では安定化せず、過熱破壊のおそれ', 'R の設計：V_I 最小・I_O 最大で I_Z ≥ I_Z(min)、V_I 最大・I_O 最小で I_Z ≤ I_Z(max)'],
        ['D_Z를 출력에 역방향 병렬(R_L과 병렬)로 연결; 전기적 항복 영역에서 전류가 한계 내이면 V_O는 V_Z로 안정', '직렬 저항 R이 V_I − V_Z를 분담; 전류는 I_R = I_Z + I_O이며 R은 필수', '정전압 조건: I_Z(min) ≤ I_Z ≤ I_Z(max); 범위를 벗어나면 정전압 불가 또는 과열 손상', 'R 설계: 최소 V_I·최대 I_O에서 I_Z ≥ I_Z(min), 최대 V_I·최소 I_O에서 I_Z ≤ I_Z(max)'],
      ),
      formulas: [
        formula(String.raw`V_O=V_Z,\qquad I_R=I_Z+I_O`, '正常稳压关系', 'Regulation relations', '定電圧関係', '정전압 관계'),
        formula(String.raw`I_{Z(\min)}\le I_Z\le I_{Z(\max)}`, '稳压电流范围', 'Zener current window', 'ツェナー電流範囲', '제너 전류 범위'),
        formula(String.raw`R=\frac{V_I-V_Z}{I_Z+I_O}`, '限流电阻', 'Series resistor', '直列抵抗', '직렬 저항'),
        formula(String.raw`R_{\max}=\frac{V_{I(\min)}-V_Z}{I_{Z(\min)}+I_{O(\max)}},\quad R_{\min}=\frac{V_{I(\max)}-V_Z}{I_{Z(\max)}+I_{O(\min)}}`, 'R 的设计范围', 'Design bounds for R', 'R の設計範囲', 'R 설계 범위'),
      ],
    },
    {
      id: 'a3-special',
      title: loc('特殊二极管符号与用途', 'Special diode symbols and uses', '特殊ダイオードの記号と用途', '특수 다이오드 기호와 용도'),
      tag: 'model',
      points: locList(
        ['齐纳二极管：利用反向击穿特性稳压，作基准电压源；主要参数 V_Z、r_Z、P_ZM、I_Z(max)/I_Z(min)', '变容二极管：反偏时势垒电容随反偏电压变化，用于调谐、变频', '肖特基二极管：金属-半导体结，正向压降低、开关速度快', '光电二极管：光照产生光电流（光→电）；发光二极管 LED：正向电流发光（电→光）', '激光二极管：有源层受激辐射输出激光；太阳能电池：光生电流经内电场驱动负载 R_L'],
        ['Zener: reverse breakdown regulation and voltage reference; V_Z, r_Z, P_ZM, I_Z(max)/I_Z(min)', 'Varactor: barrier capacitance varies with reverse voltage; used for tuning and frequency conversion', 'Schottky: metal-semiconductor junction, low forward drop and fast switching', 'Photodiode: light generates photocurrent (light→electric); LED: forward current emits light (electric→light)', 'Laser diode: stimulated emission from the active layer; solar cell: photocurrent driven through R_L by the built-in field'],
        ['ツェナー：逆降伏特性で定電圧・基準電圧源。V_Z、r_Z、P_ZM、I_Z(max)/I_Z(min)', 'バラクタ：逆バイアス時の障壁容量が電圧で変化。同調・周波数変換に利用', 'ショットキー：金属-半導体接合。順方向電圧降下が低く高速', 'フォトダイオード：光で光電流（光→電気）。LED：順電流で発光（電気→光）', 'レーザーダイオード：活性層の誘導放出でレーザー光。太陽電池：光電流を内部電界で R_L に供給'],
        ['제너: 역방향 항복 특성으로 정전압·기준 전압원; V_Z, r_Z, P_ZM, I_Z(max)/I_Z(min)', '바랙터: 역바이어스 장벽 커패시턴스가 전압에 따라 변함, 동조·주파수 변환용', '쇼트키: 금속-반도체 접합, 낮은 순방향 전압, 빠른 스위칭', '포토다이오드: 빛으로 광전류 생성(빛→전기); LED: 순방향 전류로 발광(전기→빛)', '레이저 다이오드: 활성층 유도방출로 레이저 출력; 태양전지: 광생성 전류가 내장 전계로 R_L에 공급'],
      ),
    },
    {
      id: 'a3-clamp',
      title: loc('限幅与钳位电路', 'Limiting / clamping circuit', '限幅・クランプ回路', '제한·클램프 회로'),
      tag: 'waveform',
      points: locList(
        ['R = 1 kΩ，V_REF = 3 V，硅二极管 D 的阳极接输出端、阴极接 V_REF', '当 v_I 升高使 D 正偏导通时，输出被限制在 V_REF（理想模型）或 V_REF + V_D（恒压降模型）', '理想模型：v_O 上限 3 V；恒压降模型：v_O 上限 3.7 V；负半周 D 截止，v_O 跟随 v_I 到 −6 V', '用于限制信号幅度，保护后级电路'],
        ['R = 1 kΩ, V_REF = 3 V; silicon diode D has anode at the output node and cathode at V_REF', 'When v_I rises enough to forward-bias D, the output is limited to V_REF (ideal) or V_REF + V_D (constant drop)', 'Ideal: upper limit 3 V; constant-drop: upper limit 3.7 V; in the negative half-cycle D is off and v_O follows v_I to −6 V', 'Used to limit signal amplitude and protect later stages'],
        ['R = 1 kΩ、V_REF = 3 V。Si ダイオード D のアノードを出力端、カソードを V_REF に接続', 'v_I が上がり D が順バイアス導通すると、出力は V_REF（理想）または V_REF + V_D（定電圧降下）に制限', '理想：上限 3 V。定電圧降下：上限 3.7 V。負半周期は D 遮断で v_O は v_I に従い −6 V まで', '信号振幅の制限や後段保護に用いる'],
        ['R = 1 kΩ, V_REF = 3 V; Si 다이오드 D의 애노드를 출력단, 캐소드를 V_REF에 연결', 'v_I가 상승해 D가 순방향 도통하면 출력은 V_REF(이상) 또는 V_REF + V_D(정전압강하)로 제한', '이상: 상한 3 V; 정전압강하: 상한 3.7 V; 음의 반주기에는 D 차단으로 v_O가 v_I를 따라 −6 V까지', '신호 진폭 제한과 후단 보호에 사용'],
      ),
      formulas: [
        formula(String.raw`v_{O(\max)}=V_{REF}=3\,\mathrm{V}\ \text{（理想）}`, '理想模型上限', 'Ideal upper limit', '理想モデル上限', '이상 모델 상한'),
        formula(String.raw`v_{O(\max)}=V_{REF}+V_D=3.7\,\mathrm{V}`, '恒压降模型上限', 'Constant-drop upper limit', '定電圧降下上限', '정전압강하 상한'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`i_D=I_S\left(e^{v_D/V_T}-1\right)`, 'PN 结 / 二极管伏安特性', 'PN junction / diode characteristic', 'PN 接合・ダイオード特性', 'PN 접합·다이오드 특성'),
    formula(String.raw`V_T=\frac{kT}{q}\approx26\,\mathrm{mV}\ (T=300\,\mathrm{K})`, '温度电压当量', 'Thermal voltage', '熱電圧', '열전압'),
    formula(String.raw`V_D=0.7\,\mathrm{V}\ \text{（硅恒压降）}`, '恒压降模型', 'Constant-drop model', '定電圧降下モデル', '정전압강하 모델'),
    formula(String.raw`V_D=V_{th}+I_Dr_D,\quad V_{th}=0.5\,\mathrm{V}`, '折线模型', 'Piecewise-linear model', '折線モデル', '꺾은선 모델'),
    formula(String.raw`r_d=\frac{V_T}{I_D}=\frac{26\,\mathrm{mV}}{I_D(\mathrm{mA})}`, '小信号微变电阻', 'Small-signal resistance', '小信号微変抵抗', '소신호 미소저항'),
    formula(String.raw`V_O=V_Z,\qquad R=\frac{V_I-V_Z}{I_Z+I_O}`, '齐纳稳压电路', 'Zener regulator', 'ツェナー定電圧回路', '제너 정전압 회로'),
    formula(String.raw`I_{Z(\min)}\le I_Z\le I_{Z(\max)}`, '稳压电流条件', 'Regulation current window', '定電圧電流条件', '정전압 전류 조건'),
    formula(String.raw`R_{\max}=\frac{V_{I(\min)}-V_Z}{I_{Z(\min)}+I_{O(\max)}},\quad R_{\min}=\frac{V_{I(\max)}-V_Z}{I_{Z(\max)}+I_{O(\min)}}`, '限流电阻设计范围', 'Design bounds for R', '直列抵抗の設計範囲', '직렬 저항 설계 범위'),
  ],
  examples: [
    {
      title: loc('静态工作情况分析（三种模型）', 'Quiescent operating point with three models', '静的動作点の解析（3 モデル）', '정적 동작점 해석(세 모델)'),
      problem: loc(
        '二极管与电阻 R = 10 kΩ 串联接在 V_DD = 10 V 电源上，求三种模型下的 V_D 和 I_D。',
        'A diode is in series with R = 10 kΩ across V_DD = 10 V. Find V_D and I_D with the three models.',
        'ダイオードと R = 10 kΩ を V_DD = 10 V に直列接続。3 つのモデルで V_D と I_D を求めよ。',
        '다이오드와 R = 10 kΩ을 V_DD = 10 V에 직렬 연결. 세 모델로 V_D와 I_D를 구하라.',
      ),
      steps: [
        {
          text: loc('理想模型：二极管导通压降为 0 V，全部电压加在 R 上。', 'Ideal model: the conducting diode drops 0 V, so the full supply appears across R.', '理想モデル：導通時の電圧降下は 0 V で、電圧はすべて R にかかります。', '이상 모델: 도통 전압이 0 V이므로 전압이 모두 R에 걸립니다.'),
          tex: String.raw`V_D=0\,\mathrm{V},\qquad I_D=\frac{V_{DD}}{R}=\frac{10\,\mathrm{V}}{10\,\mathrm{k\Omega}}=1\,\mathrm{mA}`,
        },
        {
          text: loc('恒压降模型：硅二极管取 V_D = 0.7 V。', 'Constant-drop model: take V_D = 0.7 V for silicon.', '定電圧降下モデル：Si ダイオードは V_D = 0.7 V とします。', '정전압강하 모델: Si 다이오드는 V_D = 0.7 V로 둡니다.'),
          tex: String.raw`I_D=\frac{V_{DD}-V_D}{R}=\frac{10-0.7}{10\,\mathrm{k\Omega}}=0.93\,\mathrm{mA}`,
        },
        {
          text: loc('折线模型：V_th = 0.5 V、r_D = 0.2 kΩ，先求电流再求管压降。', 'Piecewise model: V_th = 0.5 V, r_D = 0.2 kΩ; find the current first, then the diode voltage.', '折線モデル：V_th = 0.5 V、r_D = 0.2 kΩ。先に電流、次にダイオード電圧を求めます。', '꺾은선 모델: V_th = 0.5 V, r_D = 0.2 kΩ; 전류를 먼저, 그다음 다이오드 전압을 구합니다.'),
          tex: String.raw`I_D=\frac{V_{DD}-V_{th}}{R+r_D}=\frac{10-0.5}{10+0.2}=0.931\,\mathrm{mA},\qquad V_D=V_{th}+I_Dr_D=0.69\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`\text{理想：}I_D=1\,\mathrm{mA};\quad \text{恒压降：}I_D=0.93\,\mathrm{mA};\quad \text{折线：}I_D=0.931\,\mathrm{mA},\ V_D=0.69\,\mathrm{V}`,
    },
    {
      title: loc('限幅电路的两种模型', 'Limiting circuit with two models', '限幅回路の 2 モデル', '제한 회로의 두 모델'),
      problem: loc(
        'R = 1 kΩ，V_REF = 3 V，硅二极管，输入 v_I = 6 sin ωt V。分别用理想模型和恒压降模型确定输出上限。',
        'R = 1 kΩ, V_REF = 3 V, silicon diode, input v_I = 6 sin ωt V. Find the output upper limit with the ideal and constant-drop models.',
        'R = 1 kΩ、V_REF = 3 V、Si ダイオード、入力 v_I = 6 sin ωt V。理想モデルと定電圧降下モデルで出力上限を求めよ。',
        'R = 1 kΩ, V_REF = 3 V, Si 다이오드, 입력 v_I = 6 sin ωt V. 이상 모델과 정전압강하 모델로 출력 상한을 구하라.',
      ),
      steps: [
        {
          text: loc('正半周 v_I 升高，二极管阳极电位达到 V_REF 后导通，输出被钳位。', 'In the positive half-cycle, once the anode reaches V_REF the diode conducts and clamps the output.', '正半周期に v_I が上がり、アノード電位が V_REF に達するとダイオードが導通して出力をクランプします。', '양의 반주기에 v_I가 상승해 애노드 전위가 V_REF에 이르면 다이오드가 도통하여 출력을 클램프합니다.'),
          tex: String.raw`\text{理想：}v_{O(\max)}=V_{REF}=3\,\mathrm{V}`,
        },
        {
          text: loc('恒压降模型计入硅管 0.7 V 压降，上限抬高 0.7 V。', 'The constant-drop model adds the 0.7 V silicon drop, raising the limit by 0.7 V.', '定電圧降下モデルでは Si の 0.7 V を加算し、上限が 0.7 V 上がります。', '정전압강하 모델은 Si의 0.7 V를 더해 상한이 0.7 V 올라갑니다.'),
          tex: String.raw`\text{恒压降：}v_{O(\max)}=V_{REF}+V_D=3+0.7=3.7\,\mathrm{V}`,
        },
        {
          text: loc('负半周二极管反偏截止，输出跟随输入到负峰值 −6 V。', 'In the negative half-cycle the diode is reverse-biased and off, so v_O follows v_I down to −6 V.', '負半周期はダイオードが逆バイアスで遮断し、v_O は v_I に従い −6 V まで下がります。', '음의 반주기에는 다이오드가 역바이어스로 차단되어 v_O가 v_I를 따라 −6 V까지 내려갑니다.'),
          tex: String.raw`v_I=-6\,\mathrm{V}\ \Rightarrow\ v_O=-6\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`v_{O(\max)}=3\,\mathrm{V}\ \text{（理想）},\qquad 3.7\,\mathrm{V}\ \text{（恒压降）}`,
    },
    {
      title: loc('小信号工作情况分析', 'Small-signal operation analysis', '小信号動作の解析', '소신호 동작 해석'),
      problem: loc(
        'V_DD = 5 V，R = 5 kΩ，恒压降模型 V_D = 0.7 V，v_s = 0.1 sin ωt V。求输出电压的直流量、交流量和总量。',
        'V_DD = 5 V, R = 5 kΩ, constant-drop model V_D = 0.7 V, v_s = 0.1 sin ωt V. Find the DC, AC and total output voltage.',
        'V_DD = 5 V、R = 5 kΩ、定電圧降下モデル V_D = 0.7 V、v_s = 0.1 sin ωt V。出力電圧の直流分・交流分・全量を求めよ。',
        'V_DD = 5 V, R = 5 kΩ, 정전압강하 모델 V_D = 0.7 V, v_s = 0.1 sin ωt V. 출력 전압의 직류분·교류분·전체를 구하라.',
      ),
      steps: [
        {
          text: loc('直流通路：v_s 置零，由恒压降模型求静态电流 I_D。', 'DC path: set v_s = 0 and find the quiescent current I_D with the constant-drop model.', '直流路：v_s = 0 とし、定電圧降下モデルで静的電流 I_D を求めます。', '직류 경로: v_s = 0으로 두고 정전압강하 모델로 정적 전류 I_D를 구합니다.'),
          tex: String.raw`I_D=\frac{V_{DD}-V_D}{R}=\frac{5-0.7}{5\,\mathrm{k\Omega}}=0.86\,\mathrm{mA}`,
        },
        {
          text: loc('由静态电流求微变电阻，直流量 V_O 为二极管压降。', 'Obtain the small-signal resistance from I_D; the DC output V_O equals the diode drop.', '静的電流から微変抵抗を求め、直流出力 V_O はダイオード電圧降下です。', '정적 전류로 미소저항을 구하고, 직류 출력 V_O는 다이오드 전압강하입니다.'),
          tex: String.raw`r_d=\frac{V_T}{I_D}=\frac{26\,\mathrm{mV}}{0.86\,\mathrm{mA}}\approx30.2\,\mathrm{\Omega},\qquad V_O=0.7\,\mathrm{V}`,
        },
        {
          text: loc('小信号交流通路：r_d 与 R 分压，输出交流分量与 v_s 同相。', 'AC small-signal path: r_d and R form a divider, so the AC output is in phase with v_s.', '小信号交流路：r_d と R の分圧で、交流出力は v_s と同相です。', '소신호 교류 경로: r_d와 R의 분압으로 교류 출력은 v_s와 동상입니다.'),
          tex: String.raw`v_o=\frac{R}{R+r_d}v_s=\frac{5}{5+0.0302}\times0.1\sin\omega t\approx0.0994\sin\omega t\ \mathrm{V}`,
        },
        {
          text: loc('直流 + 交流叠加得到总量。', 'Superpose DC and AC to obtain the total output.', '直流と交流を重ね合わせて全量を得ます。', '직류와 교류를 중첩하여 전체 출력을 얻습니다.'),
          tex: String.raw`v_O=V_O+v_o=4.3+0.0994\sin\omega t\ \mathrm{V}\quad(\text{直流 }V_O=4.3\,\mathrm{V})`,
        },
      ],
      answerTex: String.raw`V_O=4.3\,\mathrm{V},\quad v_o\approx0.0994\sin\omega t\ \mathrm{V},\quad v_O=4.3+0.0994\sin\omega t\ \mathrm{V}`,
    },
  ],
};

export default lecture;
