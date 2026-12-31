import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-6',
  focus: loc(
    '从单时间常数 RC 电路出发，分低、中、高三个频段分析放大电路的增益与相位，掌握 f_L、f_H、f_β、f_T、密勒等效与增益带宽积。',
    'Start from single-time-constant RC circuits, analyze amplifier gain and phase in low-, mid-, and high-frequency bands, and master f_L, f_H, f_β, f_T, Miller equivalence, and gain-bandwidth product.',
    '単一時定数 RC 回路から出発し、増幅回路の利得と位相を低域・中域・高域に分けて解析し、f_L・f_H・f_β・f_T・ミラー等価・利得帯域幅積を学びます。',
    '단일 시상수 RC 회로에서 출발해 증폭 회로의 이득과 위상을 저역·중역·고역으로 나누어 분석하고 f_L, f_H, f_β, f_T, 밀러 등가와 이득대역폭곱을 익힙니다.',
  ),
  outline: [
    {
      num: '6.1',
      title: loc('放大电路的频率响应', 'Frequency response of amplifiers', '増幅回路の周波数応答', '증폭 회로의 주파수 응답'),
      points: locList(
        ['电抗元件阻抗随频率变化，使增益成为频率的函数 A_V(jω)。', '耦合电容、旁路电容影响低频；极间电容、负载电容和分布电容影响高频。'],
        ['Reactive impedances vary with frequency, making gain a function A_V(jω).', 'Coupling and bypass capacitors shape the low band; junction, load, and stray capacitors shape the high band.'],
        ['リアクタンス素子のインピーダンスが周波数で変化し、利得は A_V(jω) となります。', '結合・バイパス容量が低域を、接合容量・負荷容量・浮遊容量が高域を決めます。'],
        ['리액턴스 소자의 임피던스가 주파수에 따라 변해 이득이 A_V(jω)가 됩니다.', '결합·바이패스 커패시터는 저역을, 접합·부하·기생 커패시터는 고역을 결정합니다.'],
      ),
    },
    {
      num: '6.2',
      title: loc('单时间常数 RC 电路的频率响应', 'Single-time-constant RC circuits', '単一時定数 RC 回路の周波数応答', '단일 시상수 RC 회로의 주파수 응답'),
      points: locList(
        ['RC 高通：A_VL = 1/(1 − j f_L/f)，f_L = 1/(2πR_1C_1)，f ≪ f_L 时按 20 dB/十倍频衰减。', 'RC 低通：A_VH = 1/(1 + j f/f_H)，f_H = 1/(2πR_2C_2)，f ≫ f_H 时按 −20 dB/十倍频衰减。', '全频段：低频区、中频区（通频带）、高频区，BW = f_H − f_L，通常 f_H ≫ f_L。'],
        ['RC high-pass: A_VL = 1/(1 − j f_L/f), f_L = 1/(2πR_1C_1); rolls off 20 dB/decade below f_L.', 'RC low-pass: A_VH = 1/(1 + j f/f_H), f_H = 1/(2πR_2C_2); rolls off −20 dB/decade above f_H.', 'Full response: low band, midband (passband), high band; BW = f_H − f_L, usually f_H ≫ f_L.'],
        ['RC ハイパス：A_VL = 1/(1 − j f_L/f)、f_L = 1/(2πR_1C_1)。f ≪ f_L で 20 dB/十倍頻の減衰。', 'RC ローパス：A_VH = 1/(1 + j f/f_H)、f_H = 1/(2πR_2C_2)。f ≫ f_H で −20 dB/十倍頻の減衰。', '全帯域：低域・中域（通過帯域）・高域。BW = f_H − f_L、通常 f_H ≫ f_L。'],
        ['RC 고역통과: A_VL = 1/(1 − j f_L/f), f_L = 1/(2πR_1C_1), f ≪ f_L에서 20 dB/10배頻 감쇠.', 'RC 저역통과: A_VH = 1/(1 + j f/f_H), f_H = 1/(2πR_2C_2), f ≫ f_H에서 −20 dB/10배頻 감쇠.', '전 대역: 저역·중역(통과대역)·고역. BW = f_H − f_L, 보통 f_H ≫ f_L.'],
      ),
    },
    {
      num: '6.3',
      title: loc('共射放大电路的低频响应', 'Low-frequency response of the CE amplifier', '共通エミッタ増幅回路の低域応答', '공통 이미터 증폭 회로의 저역 응답'),
      points: locList(
        ['低频小信号等效电路保留 C_b1、C_b2、C_e，中频时三者视为短路。', 'C_b1 与 C_e 共同决定 f_L1，C_b2 决定 f_L2；A_VSL 为两个 RC 高通因子的乘积。', '若 f_L1 > 4f_L2，可只取较大的 f_L1 作下限截止频率；直接耦合可把 f_L 降至零。'],
        ['The low-frequency small-signal model keeps C_b1, C_b2, C_e; all three are shorts at midband.', 'C_b1 and C_e together set f_L1; C_b2 sets f_L2; A_VSL is the product of two high-pass factors.', 'If f_L1 > 4f_L2, take the larger f_L1 as f_L; direct coupling can bring f_L down to zero.'],
        ['低域小信号等価回路では C_b1・C_b2・C_e を残し、中域では短絡とみなします。', 'C_b1 と C_e が f_L1 を、C_b2 が f_L2 を決め、A_VSL は 2 つのハイパス因子の積です。', 'f_L1 > 4f_L2 なら大きい方の f_L1 を f_L とします。直接結合なら f_L を 0 にできます。'],
        ['저역 소신호 등가회로는 C_b1, C_b2, C_e를 유지하고 중역에서는 모두 단락으로 봅니다.', 'C_b1과 C_e가 f_L1을, C_b2가 f_L2를 정하며 A_VSL은 두 고역통과 인자의 곱입니다.', 'f_L1 > 4f_L2이면 큰 f_L1을 f_L로 봅니다. 직접 결합으면 f_L을 0으로 낮출 수 있습니다.'],
      ),
    },
    {
      num: '6.4',
      title: loc('共射放大电路的高频响应', 'High-frequency response of the CE amplifier', '共通エミッタ増幅回路の高域応答', '공통 이미터 증폭 회로의 고역 응답'),
      points: locList(
        ['混合 π 模型含 r_bb′、r_b′e、C_b′e、r_b′c、C_b′c、g_m 与 r_ce；高频时 r_b′c 可忽略。', 'C_b′c 跨接输入与输出，经密勒效应在输入端等效为 C_M1 = (1 + g_mR_L′)C_b′c。', 'f_H = 1/(2πRC)，R = (R_si∥R_b + r_bb′)∥r_b′e，C = C_b′e + C_M1；|A_VSM|f_H 近似为常数。'],
        ['Hybrid-π model: r_bb′, r_b′e, C_b′e, r_b′c, C_b′c, g_m, r_ce; r_b′c is negligible at high frequency.', 'C_b′c bridges input and output; Miller equivalence gives C_M1 = (1 + g_mR_L′)C_b′c at the input.', 'f_H = 1/(2πRC), R = (R_si∥R_b + r_bb′)∥r_b′e, C = C_b′e + C_M1; |A_VSM|f_H is nearly constant.'],
        ['ハイブリッド π モデルは r_bb′・r_b′e・C_b′e・r_b′c・C_b′c・g_m・r_ce。高域では r_b′c を無視。', 'C_b′c が入出力をまたぎ、ミラー効果により入力側に C_M1 = (1 + g_mR_L′)C_b′c が現れます。', 'f_H = 1/(2πRC)、R = (R_si∥R_b + r_bb′)∥r_b′e、C = C_b′e + C_M1。|A_VSM|f_H はほぼ一定。'],
        ['하이브리드 π 모델은 r_bb′, r_b′e, C_b′e, r_b′c, C_b′c, g_m, r_ce. 고역에서 r_b′c는 무시.', 'C_b′c가 입출력을 가로질러 밀러 효과로 입력측에 C_M1 = (1 + g_mR_L′)C_b′c가 생깁니다.', 'f_H = 1/(2πRC), R = (R_si∥R_b + r_bb′)∥r_b′e, C = C_b′e + C_M1. |A_VSM|f_H는 거의 일정.'],
      ),
    },
    {
      num: '6.5',
      title: loc('共基、共集放大电路的高频响应', 'HF response of CB and CC amplifiers', '共通ベース・共通コレクタ回路の高域応答', '공통 베이스·공통 컬렉터 회로의 고역 응답'),
      points: locList(
        ['共基电路无跨接输入输出的电容，无密勒效应，上限频率高于共射电路。', '共集（共漏）电路增益 ≤ 1，密勒电容很小，上限频率远高于共射（共源）电路。'],
        ['The common-base stage has no bridging capacitor and no Miller effect; its f_H exceeds the CE stage.', 'The common-collector (common-drain) stage has gain ≤ 1 and tiny Miller capacitance, so its f_H is much higher than CE (CS).'],
        ['共通ベース回路には入出力間容量がなくミラー効果もないため、f_H は共通エミッタより高いです。', '共通コレクタ（共通ドレイン）は利得 ≤ 1 でミラー容量が小さく、f_H は CE（CS）よりはるかに高いです。'],
        ['공통 베이스 회로는 입출력 간 커패시터가 없어 밀러 효과가 없고 f_H가 공통 이미터보다 높습니다.', '공통 컬렉터(공통 드레인)는 이득 ≤ 1로 밀러 커패시턴스가 작아 f_H가 CE(CS)보다 훨씬 높습니다.'],
      ),
    },
    {
      num: '6.6–6.8',
      title: loc('扩展通频带、多级放大与瞬态响应', 'Bandwidth extension, multistage, and transient response', '帯域拡大・多段増幅・過渡応答', '대역폭 확장, 다단 증폭, 과도 응답'),
      points: locList(
        ['扩展带宽：采用直接耦合降低 f_L；共源—共基、共集—共射等组合减小密勒电容影响的 R_L′ 或信号源内阻。', '多级：A_V = A_V1·A_V2·…·A_Vn；总带宽比任何一级都窄，同级两级在截止频率处增益降为单级的 0.707 倍。', '瞬态：上升时间 t_r ≈ 0.35/(2πRC) = 0.35/f_H；平顶降落 δ = t_pV_S/(RC) = 2πf_Lt_pV_S。'],
        ['Bandwidth extension: direct coupling lowers f_L; CS–CB or CC–CE combinations cut the R_L′ or source resistance that magnifies Miller capacitance.', 'Multistage: A_V = A_V1·A_V2·…·A_Vn; overall bandwidth is narrower than any stage, and two equal stages give 0.707 of one stage at the cutoff.', 'Transient: rise time t_r ≈ 0.35/(2πRC) = 0.35/f_H; sag δ = t_pV_S/(RC) = 2πf_Lt_pV_S.'],
        ['帯域拡大：直接結合で f_L を下げ、CS–CB や CC–CE の組合せでミラー容量に効く R_L′ や信号源抵抗を下げます。', '多段：A_V = A_V1·A_V2·…·A_Vn。全帯域は各段より狭く、同利得 2 段では遮断周波数で単段の 0.707 倍になります。', '過渡：立ち上がり時間 t_r ≈ 0.35/(2πRC) = 0.35/f_H、平頂降下 δ = t_pV_S/(RC) = 2πf_Lt_pV_S。'],
        ['대역폭 확장: 직접 결합으로 f_L을 낮추고 CS–CB, CC–CE 조합으로 밀러 커패시턴스에 작용하는 R_L′이나 신호원 저항을 줄입니다.', '다단: A_V = A_V1·A_V2·…·A_Vn. 전체 대역폭은 어느 단보다 좁고, 동일 이득 2단은 차단주파수에서 단일단의 0.707배입니다.', '과도: 상승시간 t_r ≈ 0.35/(2πRC) = 0.35/f_H, 평탄부 강하 δ = t_pV_S/(RC) = 2πf_Lt_pV_S.'],
      ),
    },
  ],
  figures: [
    {
      id: 'a6-rc',
      title: loc('RC 高通与低通电路的频率响应', 'RC high-pass and low-pass frequency response', 'RC ハイパス・ローパス回路の周波数応答', 'RC 고역통과·저역통과 회로의 주파수 응답'),
      tag: 'curve',
      points: locList(
        ['RC 高通：C_1 串联、R_1 并联输出，f_L = 1/(2πR_1C_1)，传递函数 A_VL = 1/(1 − j f_L/f)。', 'f ≫ f_L 时 |A_VL| ≈ 1（0 dB）；f ≪ f_L 时按 20 dB/十倍频衰减，f = f_L 时下降 3 dB。', '相频：φ_L = arctan(f_L/f)，从低频 90°（输出超前）降到高频 0°。', 'RC 低通：R_2 串联、C_2 并联输出，f_H = 1/(2πR_2C_2)，A_VH = 1/(1 + j f/f_H)，相位 0° → −90°。'],
        ['RC high-pass: series C_1, shunt R_1; f_L = 1/(2πR_1C_1), A_VL = 1/(1 − j f_L/f).', 'Above f_L, |A_VL| ≈ 1 (0 dB); below f_L it falls 20 dB/decade; at f_L it is 3 dB down.', 'Phase φ_L = arctan(f_L/f): 90° (output leads) at low f, down to 0° at high f.', 'RC low-pass: series R_2, shunt C_2; f_H = 1/(2πR_2C_2), A_VH = 1/(1 + j f/f_H), phase 0° → −90°.'],
        ['RC ハイパス：C_1 直列・R_1 並列、f_L = 1/(2πR_1C_1)、A_VL = 1/(1 − j f_L/f)。', 'f ≫ f_L で |A_VL| ≈ 1（0 dB）、f ≪ f_L で 20 dB/十倍頻の減衰、f = f_L で 3 dB 低下。', '位相 φ_L = arctan(f_L/f)：低域で 90°（出力が進み）、高域で 0°。', 'RC ローパス：R_2 直列・C_2 並列、f_H = 1/(2πR_2C_2)、A_VH = 1/(1 + j f/f_H)、位相 0° → −90°。'],
        ['RC 고역통과: C_1 직렬, R_1 병렬 출력, f_L = 1/(2πR_1C_1), A_VL = 1/(1 − j f_L/f).', 'f ≫ f_L이면 |A_VL| ≈ 1(0 dB), f ≪ f_L이면 20 dB/10배頻 감쇠, f = f_L에서 3 dB 저하.', '위상 φ_L = arctan(f_L/f): 저역에서 90°(출력 앞섬), 고역에서 0°.', 'RC 저역통과: R_2 직렬, C_2 병렬 출력, f_H = 1/(2πR_2C_2), A_VH = 1/(1 + j f/f_H), 위상 0° → −90°.'],
      ),
      formulas: [
        formula(String.raw`\dot A_{VL}=\frac{1}{1-j(f_L/f)},\qquad f_L=\frac{1}{2\pi R_1C_1}`, 'RC 高通', 'RC high-pass', 'RC ハイパス', 'RC 고역통과'),
        formula(String.raw`\dot A_{VH}=\frac{1}{1+j(f/f_H)},\qquad f_H=\frac{1}{2\pi R_2C_2}`, 'RC 低通', 'RC low-pass', 'RC ローパス', 'RC 저역통과'),
      ],
    },
    {
      id: 'a6-bode',
      title: loc('全频率响应、f_L、f_H 与带宽', 'Full frequency response, f_L, f_H, and bandwidth', '全周波数応答と f_L・f_H・帯域幅', '전 주파수 응답, f_L, f_H, 대역폭'),
      tag: 'curve',
      points: locList(
        ['幅频响应：低频区按 +20 dB/十倍频上升，中频区增益恒为 A_VSM，高频区按 −20 dB/十倍频下降。', 'f_L 与 f_H 是增益相对中频值下降 3 dB 的两个截止频率；通频带 BW = f_H − f_L ≈ f_H。', '相频响应：低频超前后高频滞后，中频区相移由电路组态决定（共射中频为 −180°）。', '设计放大电路时，根据信号频谱确定所需的 f_L 与 f_H，使有效频率成分落在通频带内。'],
        ['Magnitude: rises 20 dB/decade at low f, is flat at A_VSM in midband, falls −20 dB/decade at high f.', 'f_L and f_H are the 3 dB points relative to midband; BW = f_H − f_L ≈ f_H.', 'Phase leads at low f and lags at high f; midband phase depends on configuration (CE midband is −180°).', 'When designing, choose f_L and f_H so that all significant signal frequencies lie inside the passband.'],
        ['振幅：低域で +20 dB/十倍頻で上昇、中域は A_VSM で平坦、高域は −20 dB/十倍頻で下降。', 'f_L・f_H は中域利得から 3 dB 下がる遮断周波数。BW = f_H − f_L ≈ f_H。', '位相：低域で進み、高域で遅れます。中域位相は回路構成で決まり、CE では −180° です。', '設計では信号スペクトルから必要な f_L・f_H を決め、主要な周波数成分を通過帯域に入れます。'],
        ['진폭: 저역에서 +20 dB/10배頻 상승, 중역은 A_VSM으로 평탄, 고역은 −20 dB/10배頻 하강.', 'f_L, f_H는 중역 이득에서 3 dB 낮아지는 두 차단주파수. BW = f_H − f_L ≈ f_H.', '위상: 저역에서 앞서고 고역에서 뒤처짐. 중역 위상은 회로 구성에 따르며 CE는 −180°.', '설계 시 신호 스펙트럼으로 필요한 f_L, f_H를 정해 주요 주파수 성분이 통과대역에 오도록 합니다.'],
      ),
      formulas: [
        formula(String.raw`BW=f_H-f_L\approx f_H\qquad(f_H\gg f_L)`, '通频带', 'Bandwidth', '帯域幅', '대역폭'),
      ],
    },
    {
      id: 'a6-ce-low',
      title: loc('共射放大电路的低频等效电路', 'Low-frequency equivalent circuit of the CE amplifier', '共通エミッタ回路の低域等価回路', '공통 이미터 회로의 저역 등가회로'),
      tag: 'circuit',
      points: locList(
        ['C_b1 为输入耦合电容，C_b2 为输出耦合电容，C_e 为发射极旁路电容；中频分析时三者均视为短路。', 'C_b1 与 C_e 折合为 C_1 = C_b1C_e/[(1+β)C_b1 + C_e]，与 (R_si + r_be) 构成下限频率 f_L1。', 'C_b2 与 (R_c + R_L) 构成 f_L2。低频源电压增益为两个 RC 高通因子的乘积。', 'f_L1 与 f_L2 相差 4 倍以上时，取较大的一个作 f_L；增大 C_e 对降低 f_L1 作用明显，但改善有限。'],
        ['C_b1 is the input coupling capacitor, C_b2 the output coupling capacitor, and C_e the emitter bypass capacitor; all are shorts at midband.', 'C_b1 and C_e combine into C_1 = C_b1C_e/[(1+β)C_b1 + C_e], forming f_L1 with (R_si + r_be).', 'C_b2 with (R_c + R_L) forms f_L2; the low-frequency gain is the product of the two high-pass factors.', 'When f_L1 and f_L2 differ by more than 4×, take the larger as f_L; larger C_e lowers f_L1 effectively, but improvement is limited.'],
        ['C_b1 は入力結合、C_b2 は出力結合、C_e はエミッタバイパス容量で、中域ではすべて短絡です。', 'C_b1 と C_e は C_1 = C_b1C_e/[(1+β)C_b1 + C_e] にまとめられ、(R_si + r_be) とで f_L1 を作ります。', 'C_b2 と (R_c + R_L) が f_L2 を作り、低域源電圧利得は 2 つのハイパス因子の積です。', 'f_L1 と f_L2 が 4 倍以上離れていれば大きい方を f_L とします。C_e を大きくすると f_L1 低減に効きますが改善は限定的です。'],
        ['C_b1은 입력 결합, C_b2는 출력 결합, C_e는 이미터 바이패스 커패시터이며 중역에서 모두 단락입니다.', 'C_b1과 C_e는 C_1 = C_b1C_e/[(1+β)C_b1 + C_e]로 합쳐져 (R_si + r_be)와 f_L1을 만듭니다.', 'C_b2와 (R_c + R_L)이 f_L2를 만들며 저역 이득은 두 고역통과 인자의 곱입니다.', 'f_L1과 f_L2가 4배 이상 떨어지면 큰 쪽을 f_L로 봅니다. C_e를 키우면 f_L1이 낮아지지만 개선은 제한적입니다.'],
      ),
      formulas: [
        formula(String.raw`\dot A_{VSL}=\dot A_{VSM}\cdot\frac{1}{1-j(f_{L1}/f)}\cdot\frac{1}{1-j(f_{L2}/f)}`, '低频源电压增益', 'Low-frequency source gain', '低域源電圧利得', '저역 소스 이득'),
        formula(String.raw`f_{L1}=\frac{1}{2\pi(R_{si}+r_{be})C_1},\quad C_1=\frac{C_{b1}C_e}{(1+\beta)C_{b1}+C_e}`, 'f_L1 与等效电容', 'f_L1 and equivalent C', 'f_L1 と等価容量', 'f_L1과 등가 커패시턴스'),
        formula(String.raw`f_{L2}=\frac{1}{2\pi(R_c+R_L)C_{b2}}`, 'f_L2', 'f_L2', 'f_L2', 'f_L2'),
      ],
    },
    {
      id: 'a6-hybrid-pi',
      title: loc('BJT 混合 π 型高频模型与频率参数', 'BJT hybrid-π HF model and frequency parameters', 'BJT ハイブリッド π 高域モデルと周波数定数', 'BJT 하이브리드 π 고역 모델과 주파수 파라미터'),
      tag: 'model',
      points: locList(
        ['高频小信号模型：r_bb′ 为基区体电阻，r_b′e 为发射结电阻折算值，C_b′e、C_b′c 为发射结、集电结电容。', '受控源 g_mV_b′e 的互导 g_m = β_0/r_b′e ≈ I_E/V_T；高频时 r_b′c 可视为开路，r_ce 可忽略。', 'β 的截止频率 f_β = 1/[2π(C_b′e + C_b′c)r_b′e]，特征频率 f_T = β_0f_β ≈ g_m/(2πC_b′e)。', '共基截止频率 f_α = (1+β_0)f_β ≈ f_β + f_T，因此 f_β < f_T < f_α。'],
        ['HF model: r_bb′ base spreading resistance, r_b′e junction resistance referred to base, C_b′e and C_b′c junction capacitances.', 'Controlled source g_mV_b′e has g_m = β_0/r_b′e ≈ I_E/V_T; at high f r_b′c is open and r_ce is negligible.', 'β cutoff f_β = 1/[2π(C_b′e + C_b′c)r_b′e]; transition frequency f_T = β_0f_β ≈ g_m/(2πC_b′e).', 'Common-base cutoff f_α = (1+β_0)f_β ≈ f_β + f_T, hence f_β < f_T < f_α.'],
        ['高域モデル：r_bb′ はベース体抵抗、r_b′e はベース換算の接合抵抗、C_b′e・C_b′c は接合容量です。', '従属源 g_mV_b′e の相互コンダクタンス g_m = β_0/r_b′e ≈ I_E/V_T。高域で r_b′c は開放、r_ce は無視できます。', 'β の遮断周波数 f_β = 1/[2π(C_b′e + C_b′c)r_b′e]、特徴周波数 f_T = β_0f_β ≈ g_m/(2πC_b′e)。', '共通ベース遮断周波数 f_α = (1+β_0)f_β ≈ f_β + f_T、したがって f_β < f_T < f_α。'],
        ['고역 모델: r_bb′는 베이스 체저항, r_b′e는 베이스로 환산한 접합저항, C_b′e·C_b′c는 접합 커패시턴스.', '종속원 g_mV_b′e의 상호컨덕턴스 g_m = β_0/r_b′e ≈ I_E/V_T. 고역에서 r_b′c는 개방, r_ce는 무시.', 'β 차단주파수 f_β = 1/[2π(C_b′e + C_b′c)r_b′e], 특성주파수 f_T = β_0f_β ≈ g_m/(2πC_b′e).', '공통 베이스 차단주파수 f_α = (1+β_0)f_β ≈ f_β + f_T, 따라서 f_β < f_T < f_α.'],
      ),
      formulas: [
        formula(String.raw`g_m=\frac{\beta_0}{r_{b'e}}\approx\frac{I_E}{V_T},\qquad C_{b'e}=\frac{g_m}{2\pi f_T}`, '互导与 C_b′e', 'Transconductance and C_b′e', '相互コンダクタンスと C_b′e', '상호컨덕턴스와 C_b′e'),
        formula(String.raw`f_\beta=\frac{1}{2\pi(C_{b'e}+C_{b'c})r_{b'e}},\qquad f_T=\beta_0f_\beta\approx\frac{g_m}{2\pi C_{b'e}}`, 'f_β 与 f_T', 'f_β and f_T', 'f_β と f_T', 'f_β와 f_T'),
      ],
    },
    {
      id: 'a6-miller',
      title: loc('共射高频密勒等效与上限频率', 'Miller equivalent and upper cutoff of the CE stage', '共通エミッタのミラー等価と上限周波数', '공통 이미터 밀러 등가와 상한 차단주파수'),
      tag: 'circuit',
      points: locList(
        ['C_b′c 跨接 b′ 与 c：输入端等效 C_M1 = (1 + g_mR_L′)C_b′c，输出端等效 C_M2 ≈ C_b′c ≪ C_M1。', '单向化后输入回路总电容 C = C_b′e + C_M1，等效电阻 R = (R_si∥R_b + r_bb′)∥r_b′e。', '源电压增益 A_VSH = A_VSM/(1 + j f/f_H)，f_H = 1/(2πRC)；中频增益 A_VSM = −(β_0R_L′/r_be)·R_i/(R_si+R_i)。', '增益带宽积 GBW = |A_VSM|f_H 近似恒定：提高增益会按比例压缩带宽，反之亦然。'],
        ['C_b′c bridges b′ and c: input Miller capacitance C_M1 = (1 + g_mR_L′)C_b′c, output C_M2 ≈ C_b′c ≪ C_M1.', 'After unilateralization, total input C = C_b′e + C_M1 and R = (R_si∥R_b + r_bb′)∥r_b′e.', 'A_VSH = A_VSM/(1 + j f/f_H), f_H = 1/(2πRC); midband A_VSM = −(β_0R_L′/r_be)·R_i/(R_si+R_i).', 'The gain-bandwidth product GBW = |A_VSM|f_H is nearly constant: more gain costs bandwidth proportionally.'],
        ['C_b′c は b′–c 間にあり、入力側に C_M1 = (1 + g_mR_L′)C_b′c、出力側に C_M2 ≈ C_b′c ≪ C_M1 が現れます。', '単方向化後の入力容量 C = C_b′e + C_M1、等価抵抗 R = (R_si∥R_b + r_bb′)∥r_b′e です。', 'A_VSH = A_VSM/(1 + j f/f_H)、f_H = 1/(2πRC)。中域利得 A_VSM = −(β_0R_L′/r_be)·R_i/(R_si+R_i)。', '利得帯域幅積 GBW = |A_VSM|f_H はほぼ一定で、利得を上げると帯域が比例して狭くなります。'],
        ['C_b′c가 b′–c 사이에 있어 입력측에 C_M1 = (1 + g_mR_L′)C_b′c, 출력측에 C_M2 ≈ C_b′c ≪ C_M1이 생깁니다.', '단방향화 후 입력 커패시턴스 C = C_b′e + C_M1, 등가 저항 R = (R_si∥R_b + r_bb′)∥r_b′e.', 'A_VSH = A_VSM/(1 + j f/f_H), f_H = 1/(2πRC). 중역 이득 A_VSM = −(β_0R_L′/r_be)·R_i/(R_si+R_i).', '이득대역폭곱 GBW = |A_VSM|f_H는 거의 일정해 이득을 높이면 대역폭이 비례해 줄어듭니다.'],
      ),
      formulas: [
        formula(String.raw`C_{M1}=(1+g_mR'_L)C_{b'c},\qquad C=C_{b'e}+C_{M1}`, '密勒电容', 'Miller capacitance', 'ミラー容量', '밀러 커패시턴스'),
        formula(String.raw`f_H=\frac{1}{2\pi RC},\qquad R=(R_{si}\parallel R_b+r_{bb'})\parallel r_{b'e}`, '上限截止频率', 'Upper cutoff frequency', '上限遮断周波数', '상한 차단주파수'),
        formula(String.raw`\dot A_{VSH}=\frac{\dot A_{VSM}}{1+j(f/f_H)},\qquad GBW\approx|\dot A_{VSM}|f_H`, '高频响应与增益带宽积', 'HF response and GBW', '高域応答と利得帯域幅積', '고역 응답과 이득대역폭곱'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`\dot A_{VL}=\frac{1}{1-j(f_L/f)},\quad f_L=\frac{1}{2\pi R_1C_1}`, 'RC 高通传递函数', 'RC high-pass transfer function', 'RC ハイパス伝達関数', 'RC 고역통과 전달함수'),
    formula(String.raw`\dot A_{VH}=\frac{1}{1+j(f/f_H)},\quad f_H=\frac{1}{2\pi R_2C_2}`, 'RC 低通传递函数', 'RC low-pass transfer function', 'RC ローパス伝達関数', 'RC 저역통과 전달함수'),
    formula(String.raw`f_{L1}=\frac{1}{2\pi(R_{si}+r_{be})C_1},\qquad f_{L2}=\frac{1}{2\pi(R_c+R_L)C_{b2}}`, '共射低频两个下限频率', 'Two low-frequency poles of the CE stage', 'CE 回路の 2 つの低域極', 'CE 회로의 두 저역 극점'),
    formula(String.raw`g_m=\frac{\beta_0}{r_{b'e}}\approx\frac{I_E}{V_T},\qquad f_T=\beta_0f_\beta\approx\frac{g_m}{2\pi C_{b'e}}`, '混合 π 模型参数与 f_T', 'Hybrid-π parameters and f_T', 'ハイブリッド π 定数と f_T', '하이브리드 π 파라미터와 f_T'),
    formula(String.raw`f_\beta<f_T<f_\alpha,\qquad f_\alpha=(1+\beta_0)f_\beta`, 'BJT 三个频率参数的大小关系', 'Ordering of the three BJT frequency parameters', 'BJT の 3 つの周波数定数の大小関係', 'BJT 세 주파수 파라미터의 대소 관계'),
    formula(String.raw`C_{M1}=(1+g_mR'_L)C_{b'c},\qquad f_H=\frac{1}{2\pi RC}`, '密勒等效与上限频率', 'Miller equivalent and upper cutoff', 'ミラー等価と上限周波数', '밀러 등가와 상한 차단주파수'),
    formula(String.raw`GBW\approx|\dot A_{VSM}|f_H`, '增益带宽积', 'Gain-bandwidth product', '利得帯域幅積', '이득대역폭곱'),
    formula(String.raw`BW=f_H-f_L\approx f_H\ (f_H\gg f_L)`, '通频带', 'Bandwidth', '帯域幅', '대역폭'),
    formula(String.raw`t_r\approx\frac{0.35}{2\pi RC}=\frac{0.35}{f_H},\qquad \delta=\frac{t_pV_S}{RC}=2\pi f_Lt_pV_S`, '上升时间与平顶降落', 'Rise time and sag', '立ち上がり時間と平頂降下', '상승시간과 평탄부 강하'),
  ],
  examples: [
    {
      title: loc('共射放大电路的上限频率计算', 'Upper cutoff frequency of a CE amplifier', '共通エミッタ増幅回路の上限周波数計算', '공통 이미터 증폭 회로의 상한 차단주파수 계산'),
      problem: loc(
        '共射放大电路在室温下运行：R_s = 1 kΩ，r_bb′ = 100 Ω，I_C = 1 mA，β_0 = 100，f_T = 400 MHz，C_b′c = 0.5 pF，R_c = 5 kΩ，负载开路，R_b 足够大忽略不计。求中频源电压增益与上限频率 f_H。',
        'A CE amplifier operates at room temperature with R_s = 1 kΩ, r_bb′ = 100 Ω, I_C = 1 mA, β_0 = 100, f_T = 400 MHz, C_b′c = 0.5 pF, R_c = 5 kΩ, open load, and negligible R_b. Find the midband source gain and f_H.',
        '共通エミッタ増幅回路（室温）：R_s = 1 kΩ、r_bb′ = 100 Ω、I_C = 1 mA、β_0 = 100、f_T = 400 MHz、C_b′c = 0.5 pF、R_c = 5 kΩ、負荷開放、R_b 無視。中域源電圧利得と上限周波数 f_H を求めよ。',
        '공통 이미터 증폭 회로(실온): R_s = 1 kΩ, r_bb′ = 100 Ω, I_C = 1 mA, β_0 = 100, f_T = 400 MHz, C_b′c = 0.5 pF, R_c = 5 kΩ, 부하 개방, R_b 무시. 중역 소스 이득과 상한 차단주파수 f_H를 구하라.',
      ),
      steps: [
        {
          text: loc('由 I_E ≈ I_C 求互导、r_b′e 与 C_b′e。', 'From I_E ≈ I_C obtain g_m, r_b′e, and C_b′e.', 'I_E ≈ I_C から g_m・r_b′e・C_b′e を求めます。', 'I_E ≈ I_C에서 g_m, r_b′e, C_b′e를 구합니다.'),
          tex: String.raw`g_m=\frac{I_E}{V_T}=\frac{1\,\mathrm{mA}}{26\,\mathrm{mV}}=0.038\,\mathrm{S},\quad r_{b'e}=\frac{\beta_0}{g_m}=\frac{100}{0.038}=2.6\,\mathrm{k\Omega}`,
        },
        {
          text: loc('由特征频率与结电容求 C_b′e，再求密勒电容 C_M1。', 'Find C_b′e from f_T, then the Miller capacitance C_M1.', 'f_T から C_b′e を、続いてミラー容量 C_M1 を求めます。', 'f_T에서 C_b′e를 구한 뒤 밀러 커패시턴스 C_M1을 구합니다.'),
          tex: String.raw`C_{b'e}=\frac{g_m}{2\pi f_T}=15.1\,\mathrm{pF},\qquad C_{M1}=(1+g_mR_c)C_{b'c}=(1+0.038\times5000)\times0.5\,\mathrm{pF}=96.7\,\mathrm{pF}`,
        },
        {
          text: loc('忽略 R_b，中频源电压增益与 20lg|A_VSM|。', 'With R_b neglected, compute the midband source gain and its dB value.', 'R_b を無視して中域源電圧利得と dB 値を求めます。', 'R_b를 무시하고 중역 소스 이득과 dB 값을 구합니다.'),
          tex: String.raw`\dot A_{VSM}=-g_mR_c\frac{r_{b'e}}{R_s+r_{bb'}+r_{b'e}}=-0.038\times5\times10^3\times\frac{2.6}{1+0.1+2.6}=-133.5,\quad 20\lg|A_{VSM}|=42.5\,\mathrm{dB}`,
        },
        {
          text: loc('求等效电阻 R、总电容 C，得到上限频率 f_H。', 'Compute R and total C, then f_H.', '等価抵抗 R と全容量 C から f_H を求めます。', '등가 저항 R과 총 커패시턴스 C로 f_H를 구합니다.'),
          tex: String.raw`R=(R_s+r_{bb'})\parallel r_{b'e}=0.77\,\mathrm{k\Omega},\quad C=C_{b'e}+C_{M1}=111.5\,\mathrm{pF},\quad f_H=\frac{1}{2\pi RC}=1.85\,\mathrm{MHz}`,
        },
      ],
      answerTex: String.raw`\dot A_{VSM}=-133.5\ (42.5\,\mathrm{dB}),\qquad f_H=1.85\,\mathrm{MHz}`,
    },
    {
      title: loc('共射电路的下限截止频率', 'Lower cutoff frequency of a CE amplifier', '共通エミッタ回路の下限遮断周波数', '공통 이미터 회로의 하한 차단주파수'),
      problem: loc(
        '共射电路 β = 100，r_be = 1 kΩ，R_si = 1 kΩ，R_c = 2 kΩ，R_L = 2 kΩ，C_b1 = 1 μF，C_e = 47 μF，C_b2 = 10 μF。求 f_L1、f_L2 及总下限频率 f_L。',
        'A CE amplifier has β = 100, r_be = 1 kΩ, R_si = 1 kΩ, R_c = 2 kΩ, R_L = 2 kΩ, C_b1 = 1 μF, C_e = 47 μF, C_b2 = 10 μF. Find f_L1, f_L2, and the overall f_L.',
        'CE 回路：β = 100、r_be = 1 kΩ、R_si = 1 kΩ、R_c = 2 kΩ、R_L = 2 kΩ、C_b1 = 1 μF、C_e = 47 μF、C_b2 = 10 μF。f_L1・f_L2・全体の f_L を求めよ。',
        'CE 회로: β = 100, r_be = 1 kΩ, R_si = 1 kΩ, R_c = 2 kΩ, R_L = 2 kΩ, C_b1 = 1 μF, C_e = 47 μF, C_b2 = 10 μF. f_L1, f_L2, 전체 f_L을 구하라.',
      ),
      steps: [
        {
          text: loc('C_b1 与 C_e 折合为 C_1。', 'Combine C_b1 and C_e into C_1.', 'C_b1 と C_e を C_1 にまとめます。', 'C_b1과 C_e를 C_1으로 합칩니다.'),
          tex: String.raw`C_1=\frac{C_{b1}C_e}{(1+\beta)C_{b1}+C_e}=\frac{1\times47}{101\times1+47}\,\mathrm{\mu F}=0.318\,\mathrm{\mu F}`,
        },
        {
          text: loc('分别求 f_L1 与 f_L2。', 'Compute f_L1 and f_L2.', 'f_L1 と f_L2 をそれぞれ求めます。', 'f_L1과 f_L2를 각각 구합니다.'),
          tex: String.raw`f_{L1}=\frac{1}{2\pi(1+1)\,\mathrm{k\Omega}\times0.318\,\mathrm{\mu F}}=250\,\mathrm{Hz},\qquad f_{L2}=\frac{1}{2\pi(2+2)\,\mathrm{k\Omega}\times10\,\mathrm{\mu F}}=3.98\,\mathrm{Hz}`,
        },
        {
          text: loc('f_L1 > 4f_L2，故总下限频率由 f_L1 决定。', 'Since f_L1 > 4f_L2, the overall f_L is set by f_L1.', 'f_L1 > 4f_L2 なので、全体の f_L は f_L1 で決まります。', 'f_L1 > 4f_L2이므로 전체 f_L은 f_L1이 결정합니다.'),
          tex: String.raw`f_L\approx f_{L1}=250\,\mathrm{Hz}`,
        },
      ],
      answerTex: String.raw`f_{L1}=250\,\mathrm{Hz},\quad f_{L2}=3.98\,\mathrm{Hz},\quad f_L\approx250\,\mathrm{Hz}`,
    },
    {
      title: loc('RC 低通与瞬态上升时间', 'RC low-pass and transient rise time', 'RC ローパスと過渡立ち上がり時間', 'RC 저역통과와 과도 상승시간'),
      problem: loc(
        '某级等效为 RC 低通，R = 10 kΩ，C = 100 pF。求上限频率 f_H；若输入为阶跃信号，求输出上升时间 t_r。',
        'A stage is modeled as an RC low-pass with R = 10 kΩ and C = 100 pF. Find f_H; for a step input, find the rise time t_r.',
        'ある段を R = 10 kΩ、C = 100 pF の RC ローパスで表す。f_H と、ステップ入力に対する立ち上がり時間 t_r を求めよ。',
        '어떤 단을 R = 10 kΩ, C = 100 pF인 RC 저역통과로 모델링한다. f_H와 계단 입력에 대한 상승시간 t_r을 구하라.',
      ),
      steps: [
        {
          text: loc('上限截止频率。', 'Upper cutoff frequency.', '上限遮断周波数。', '상한 차단주파수.'),
          tex: String.raw`f_H=\frac{1}{2\pi RC}=\frac{1}{2\pi\times10^4\times100\times10^{-12}}=159\,\mathrm{kHz}`,
        },
        {
          text: loc('由 t_r ≈ 0.35/f_H 求上升时间。', 'Rise time from t_r ≈ 0.35/f_H.', 't_r ≈ 0.35/f_H から立ち上がり時間を求めます。', 't_r ≈ 0.35/f_H로 상승시간을 구합니다.'),
          tex: String.raw`t_r\approx\frac{0.35}{f_H}=\frac{0.35}{1.59\times10^5}=2.2\,\mathrm{\mu s}`,
        },
      ],
      answerTex: String.raw`f_H\approx159\,\mathrm{kHz},\qquad t_r\approx2.2\,\mathrm{\mu s}`,
    },
  ],
};

export default lecture;
