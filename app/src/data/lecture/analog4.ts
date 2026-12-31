import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-4',
  focus: loc(
    '以 N 沟道增强型 MOSFET 为主线，掌握器件结构、工作原理与特性曲线，并用图解法和 gm、rds 小信号模型分析共源、共漏、共栅、JFET 及多级放大电路。',
    'Use the N-channel enhancement MOSFET to learn device structure, operation, and I–V curves, then analyze common-source, common-drain, common-gate, JFET, and multistage amplifiers with graphical methods and the gm–rds small-signal model.',
    'N チャネル増強型 MOSFET を中心に、構造・動作・I–V 特性を学び、図解法と gm・rds 小信号モデルで共源・共漏・共ゲート・JFET・多段増幅回路を解析します。',
    'N채널 증가형 MOSFET을 중심으로 구조·동작·I–V 특성을 익히고, 그래프 해석법과 gm·rds 소신호 모델로 공소스·공드레인·공게이트·JFET·다단 증폭 회로를 해석합니다.',
  ),
  outline: [
    {
      num: '4.1',
      title: loc('MOS 场效应三极管', 'MOS field-effect transistors', 'MOS 電界効果トランジスタ', 'MOS 전계효과 트랜지스터'),
      points: locList(
        [
          'N 沟道增强型结构：P 型硅衬底、两个 N⁺ 区（s、d）、SiO₂ 绝缘层与铝栅极；沟道长度 L、宽度 W、栅氧厚度 t_ox，通常 W > L。',
          '开启：V_GS ≤ 0 无沟道；0 < V_GS < V_TN 产生电场但无反型层；V_GS > V_TN 形成导电沟道，V_GS 越大沟道越厚。',
          'V_DS 增大使沟道楔形变薄；V_GD = V_TN（即 V_DS = V_GS − V_TN）预夹断，之后夹断区延长，i_D 基本不变。',
          '单极型器件、电压控制电流源（VCCS）；栅极绝缘使 i_G ≈ 0，输入电阻很高；必须工作在饱和区（放大区）才能放大。',
        ],
        [
          'N-channel enhancement structure: P-type substrate, two N⁺ regions (s, d), SiO₂ insulator and Al gate; channel length L, width W, oxide thickness t_ox, usually W > L.',
          'Turn-on: V_GS ≤ 0 gives no channel; 0 < V_GS < V_TN creates a field but no inversion layer; V_GS > V_TN forms the channel, thicker for larger V_GS.',
          'Rising V_DS makes the channel wedge-shaped; at V_GD = V_TN (V_DS = V_GS − V_TN) pinch-off begins near the drain, then i_D stays nearly constant.',
          'Unipolar voltage-controlled current source (VCCS); insulated gate gives i_G ≈ 0 and very high input resistance; amplification requires saturation (active region).',
        ],
        [
          'N チャネル増強型の構造：P 型基板、2 つの N⁺ 領域（s・d）、SiO₂ 絶縁層と Al ゲート。チャネル長 L、幅 W、酸化膜厚 t_ox、通常 W > L。',
          'V_GS ≤ 0 ではチャネルなし。0 < V_GS < V_TN では電界は生じるが反転層なし。V_GS > V_TN でチャネルが形成され、V_GS が大きいほど厚くなります。',
          'V_DS が増すとチャネルは楔形になり、V_GD = V_TN（V_DS = V_GS − V_TN）で予備ピンチオフ、その後 i_D はほぼ一定です。',
          '単極性の電圧制御電流源（VCCS）。ゲート絶縁により i_G ≈ 0 で入力抵抗が非常に高く、増幅には飽和領域（増幅領域）が必要です。',
        ],
        [
          'N채널 증가형 구조: P형 기판, 두 N⁺ 영역(s, d), SiO₂ 절연층과 Al 게이트. 채널 길이 L, 폭 W, 산화층 두께 t_ox, 보통 W > L.',
          'V_GS ≤ 0이면 채널 없음. 0 < V_GS < V_TN이면 전계는 있으나 반전층 없음. V_GS > V_TN이면 채널이 형성되고 V_GS가 클수록 두꺼워집니다.',
          'V_DS가 커지면 채널이 쐐기형이 되고, V_GD = V_TN(V_DS = V_GS − V_TN)에서 예비 핀치오프 후 i_D는 거의 일정합니다.',
          '단극성 전압제어 전류원(VCCS). 절연 게이트로 i_G ≈ 0, 입력 저항이 매우 큼. 증폭에는 포화 영역(증폭 영역)이 필요합니다.',
        ],
      ),
    },
    {
      num: '4.2',
      title: loc('基本共源极放大电路', 'Basic common-source amplifier', '基本共源極増幅回路', '기본 공소스 증폭 회로'),
      points: locList(
        [
          '组成：V_GG 使 V_GS > V_TN，V_DD 与 R_d 提供合适的 V_DS 并把电流变化转换为电压；信号由栅源回路输入、漏源回路输出。',
          '静态（v_i = 0）：Q 点记为 (V_GSQ, I_DQ, V_DSQ)；放大电路的习惯画法只标电源名称，不画电源符号。',
          '直流通路：电容开路；交流通路：电容短路、直流电压源短路（内阻为零，无交流压降）。',
          '信号传递：v_i → v_GS → i_D → v_DS = v_o，共源电路输出与输入反相。',
        ],
        [
          'Composition: V_GG sets V_GS > V_TN; V_DD and R_d set a suitable V_DS and convert current changes into voltage; the signal enters at gate–source and leaves at drain–source.',
          'Quiescent point (v_i = 0) is Q = (V_GSQ, I_DQ, V_DSQ); the simplified drawing style keeps only the supply terminal names.',
          'DC path: capacitors open. AC path: capacitors short and DC voltage sources are AC short circuits (zero internal resistance).',
          'Signal flow: v_i → v_GS → i_D → v_DS = v_o; a common-source stage inverts the signal.',
        ],
        [
          '構成：V_GG で V_GS > V_TN とし、V_DD と R_d で適切な V_DS を与え電流変化を電圧に変換します。信号はゲート―ソース間に入力し、ドレイン―ソース間から出力します。',
          '静的特性（v_i = 0）の Q 点は (V_GSQ, I_DQ, V_DSQ)。慣用図では電源記号を省略し電源名のみを記します。',
          '直流通路：コンデンサは開放。交流通路：コンデンサは短絡、直流電源は交流短絡（内部抵抗ゼロ）です。',
          '信号の流れ：v_i → v_GS → i_D → v_DS = v_o。共源極回路は入出力が逆相です。',
        ],
        [
          '구성: V_GG로 V_GS > V_TN을 만들고 V_DD와 R_d가 적절한 V_DS를 제공하며 전류 변화를 전압으로 바꿉니다. 신호는 게이트–소스로 입력되고 드레인–소스에서 출력됩니다.',
          '정적 Q점(v_i = 0)은 (V_GSQ, I_DQ, V_DSQ). 간략 도면은 전원 기호 대신 전원 이름만 표기합니다.',
          '직류 경로: 커패시터 개방. 교류 경로: 커패시터 단락, 직류 전원은 교류 단락(내부 저항 0).',
          '신호 전달: v_i → v_GS → i_D → v_DS = v_o. 공소스 회로는 입력과 출력이 반상입니다.',
        ],
      ),
    },
    {
      num: '4.3',
      title: loc('图解分析法', 'Graphical analysis', '図解解析法', '그래프 해석법'),
      points: locList(
        [
          '输出特性：截止区（v_GS < V_TN，i_D = 0）、可变电阻区（v_DS < v_GS − V_TN）、饱和区（v_GS > V_TN 且 v_DS ≥ v_GS − V_TN）。',
          '转移特性：i_D = K_n(v_GS − V_TN)² = I_DO(v_GS/V_TN − 1)²，其中 I_DO = K_n V_TN² 是 v_GS = 2V_TN 时的 i_D。',
          '静态：输入回路 v_GS = V_GG；输出回路直流负载线 v_DS = V_DD − i_D R_d 与特性曲线交点即 Q。',
          '动态：Q 沿交流负载线移动；v_i 正半周使 i_D 增大、v_DS 减小，v_ds 与 v_i 反相；Q 过低易截止失真，Q 过高易饱和失真。',
        ],
        [
          'Output characteristics: cutoff (v_GS < V_TN, i_D = 0), variable-resistance region (v_DS < v_GS − V_TN), saturation (v_GS > V_TN and v_DS ≥ v_GS − V_TN).',
          'Transfer characteristic: i_D = K_n(v_GS − V_TN)² = I_DO(v_GS/V_TN − 1)², where I_DO = K_n V_TN² is i_D at v_GS = 2V_TN.',
          'DC analysis: input loop gives v_GS = V_GG; the DC load line v_DS = V_DD − i_D R_d intersects the curves at Q.',
          'Dynamic analysis: Q moves along the AC load line; a positive v_i half-cycle raises i_D and lowers v_DS, so v_ds is inverted; low Q causes cutoff distortion, high Q causes saturation distortion.',
        ],
        [
          '出力特性：遮断領域（v_GS < V_TN、i_D = 0）、可変抵抗領域（v_DS < v_GS − V_TN）、飽和領域（v_GS > V_TN かつ v_DS ≥ v_GS − V_TN）。',
          '伝達特性：i_D = K_n(v_GS − V_TN)² = I_DO(v_GS/V_TN − 1)²。I_DO = K_n V_TN² は v_GS = 2V_TN のときの i_D です。',
          '静的解析：入力回路より v_GS = V_GG。直流負荷線 v_DS = V_DD − i_D R_d と特性曲線の交点が Q です。',
          '動的解析：Q は交流負荷線上を移動し、v_i 正半周期で i_D 増・v_DS 減となり v_ds は逆相。Q が低いと遮断ひずみ、高いと飽和ひずみが出ます。',
        ],
        [
          '출력 특성: 차단 영역(v_GS < V_TN, i_D = 0), 가변저항 영역(v_DS < v_GS − V_TN), 포화 영역(v_GS > V_TN이고 v_DS ≥ v_GS − V_TN).',
          '전달 특성: i_D = K_n(v_GS − V_TN)² = I_DO(v_GS/V_TN − 1)², I_DO = K_n V_TN²는 v_GS = 2V_TN일 때의 i_D입니다.',
          '정적 해석: 입력 회로 v_GS = V_GG; 직류 부하선 v_DS = V_DD − i_D R_d와 특성 곡선의 교점이 Q입니다.',
          '동적 해석: Q는 교류 부하선을 따라 이동. v_i 양의 반주기에서 i_D 증가, v_DS 감소로 v_ds는 반상. Q가 낮으면 차단 왜곡, 높으면 포화 왜곡이 생깁니다.',
        ],
      ),
    },
    {
      num: '4.4',
      title: loc('小信号模型分析法', 'Small-signal model analysis', '小信号モデル解析法', '소신호 모델 해석법'),
      points: locList(
        [
          '饱和区 i_D = K_n[(V_GSQ − V_TN) + v_gs]² = I_DQ + g_m v_gs + K_n v_gs²；当 v_gs ≪ 2(V_GSQ − V_TN) 时 i_d ≈ g_m v_gs。',
          '模型：栅极开路，d–s 间为受控电流源 g_m v_gs（VCCS）并联 r_ds；λ = 0 时 r_ds → ∞。',
          'g_m = 2K_n(V_GSQ − V_TN)，是转移特性在 Q 点的切线斜率；r_ds = 1/[λK_n(V_GSQ − V_TN)²] ≈ V_A/I_DQ，是输出特性切线斜率的倒数。',
          '分析步骤：先求 Q 点并验证饱和区 → 求 g_m、r_ds → 画小信号等效电路（电容、直流源短路）→ 求 A_v、R_i、R_o；模型只用于交流小信号，不能求 Q。',
          '带源极电阻 R_s 的共源电路：A_v = −g_m R_d/(1 + g_m R_s)（忽略 r_ds），R_i = R_g1∥R_g2，R_o ≈ R_d；源电压增益 A_vs = A_v·R_i/(R_si + R_i)。',
        ],
        [
          'In saturation i_D = K_n[(V_GSQ − V_TN) + v_gs]² = I_DQ + g_m v_gs + K_n v_gs²; for v_gs ≪ 2(V_GSQ − V_TN), i_d ≈ g_m v_gs.',
          'Model: open gate; between d and s, a controlled current source g_m v_gs (VCCS) in parallel with r_ds; r_ds → ∞ when λ = 0.',
          'g_m = 2K_n(V_GSQ − V_TN) is the slope of the transfer curve at Q; r_ds = 1/[λK_n(V_GSQ − V_TN)²] ≈ V_A/I_DQ is the reciprocal slope of the output curve.',
          'Procedure: find Q and verify saturation → compute g_m, r_ds → draw the AC equivalent (capacitors and DC sources shorted) → find A_v, R_i, R_o; the model gives AC small-signal metrics only, not Q.',
          'Common source with source resistor R_s: A_v = −g_m R_d/(1 + g_m R_s) (neglecting r_ds), R_i = R_g1∥R_g2, R_o ≈ R_d, and A_vs = A_v·R_i/(R_si + R_i).',
        ],
        [
          '飽和領域では i_D = K_n[(V_GSQ − V_TN) + v_gs]² = I_DQ + g_m v_gs + K_n v_gs²。v_gs ≪ 2(V_GSQ − V_TN) のとき i_d ≈ g_m v_gs です。',
          'モデル：ゲートは開放、d–s 間に制御電流源 g_m v_gs（VCCS）と r_ds を並列接続。λ = 0 では r_ds → ∞ です。',
          'g_m = 2K_n(V_GSQ − V_TN) は Q 点での伝達特性の傾き、r_ds = 1/[λK_n(V_GSQ − V_TN)²] ≈ V_A/I_DQ は出力特性の傾きの逆数です。',
          '手順：Q 点を求めて飽和を確認 → g_m・r_ds を計算 → 小信号等価回路を描く（コンデンサ・直流源は短絡）→ A_v・R_i・R_o を求める。モデルは交流小信号専用で Q は求められません。',
          'ソース抵抗 R_s 付き共源回路：A_v = −g_m R_d/(1 + g_m R_s)（r_ds 無視）、R_i = R_g1∥R_g2、R_o ≈ R_d、A_vs = A_v·R_i/(R_si + R_i)。',
        ],
        [
          '포화 영역에서 i_D = K_n[(V_GSQ − V_TN) + v_gs]² = I_DQ + g_m v_gs + K_n v_gs². v_gs ≪ 2(V_GSQ − V_TN)이면 i_d ≈ g_m v_gs입니다.',
          '모델: 게이트 개방, d–s 사이에 제어 전류원 g_m v_gs(VCCS)와 r_ds 병렬. λ = 0이면 r_ds → ∞.',
          'g_m = 2K_n(V_GSQ − V_TN)은 Q점에서 전달 특성의 기울기, r_ds = 1/[λK_n(V_GSQ − V_TN)²] ≈ V_A/I_DQ는 출력 특성 기울기의 역수입니다.',
          '절차: Q점 구하고 포화 확인 → g_m, r_ds 계산 → 소신호 등가회로 작성(커패시터·직류원 단락) → A_v, R_i, R_o 계산. 모델은 교류 소신호 전용이며 Q는 구할 수 없습니다.',
          '소스 저항 R_s가 있는 공소스 회로: A_v = −g_m R_d/(1 + g_m R_s)(r_ds 무시), R_i = R_g1∥R_g2, R_o ≈ R_d, A_vs = A_v·R_i/(R_si + R_i).',
        ],
      ),
    },
    {
      num: '4.5',
      title: loc('共漏极与共栅极放大电路', 'Common-drain and common-gate amplifiers', '共漏極・共ゲート増幅回路', '공드레인·공게이트 증폭 회로'),
      points: locList(
        [
          '组态判断看输入、输出电极：共源（栅入漏出）、共漏（栅入源出）、共栅（源入漏出）；栅极不能作输出，漏极只作输出。',
          '共漏（源极跟随器）：A_v = g_m(R_s∥r_ds)/[1 + g_m(R_s∥r_ds)] ≈ 1，输出与输入同相且增益小于等于 1；R_i = R_g1∥R_g2。',
          '共漏输出电阻：R_o = R_s∥r_ds∥(1/g_m)，输出电阻较小；源电压增益 A_vs = A_v·R_i/(R_i + R_si)。',
          '共栅：A_v = g_m(R_d∥R_L)，R_i ≈ 1/g_m，R_o ≈ R_d。',
        ],
        [
          'Identify a configuration by input and output electrodes: CS (gate in, drain out), CD (gate in, source out), CG (source in, drain out); the gate never serves as output and the drain only as output.',
          'Common drain (source follower): A_v = g_m(R_s∥r_ds)/[1 + g_m(R_s∥r_ds)] ≈ 1, in phase and gain ≤ 1; R_i = R_g1∥R_g2.',
          'Common-drain output resistance: R_o = R_s∥r_ds∥(1/g_m), relatively small; A_vs = A_v·R_i/(R_i + R_si).',
          'Common gate: A_v = g_m(R_d∥R_L), R_i ≈ 1/g_m, R_o ≈ R_d.',
        ],
        [
          '入力・出力電極で見分けます：共源（ゲート入力・ドレイン出力）、共漏（ゲート入力・ソース出力）、共ゲート（ソース入力・ドレイン出力）。ゲートは出力にできず、ドレインは出力専用です。',
          '共漏（ソースフォロワ）：A_v = g_m(R_s∥r_ds)/[1 + g_m(R_s∥r_ds)] ≈ 1、入出力同相で利得は 1 以下。R_i = R_g1∥R_g2。',
          '共漏の出力抵抗：R_o = R_s∥r_ds∥(1/g_m) で小さめ。A_vs = A_v·R_i/(R_i + R_si)。',
          '共ゲート：A_v = g_m(R_d∥R_L)、R_i ≈ 1/g_m、R_o ≈ R_d。',
        ],
        [
          '입력·출력 전극으로 구분: 공소스(게이트 입력, 드레인 출력), 공드레인(게이트 입력, 소스 출력), 공게이트(소스 입력, 드레인 출력). 게이트는 출력이 될 수 없고 드레인만 출력입니다.',
          '공드레인(소스 팔로워): A_v = g_m(R_s∥r_ds)/[1 + g_m(R_s∥r_ds)] ≈ 1, 동상이며 이득 ≤ 1. R_i = R_g1∥R_g2.',
          '공드레인 출력 저항: R_o = R_s∥r_ds∥(1/g_m)로 작음. A_vs = A_v·R_i/(R_i + R_si).',
          '공게이트: A_v = g_m(R_d∥R_L), R_i ≈ 1/g_m, R_o ≈ R_d.',
        ],
      ),
    },
    {
      num: '4.6–4.7',
      title: loc('集成电路单级与多级放大电路', 'IC single-stage and multistage amplifiers', '集積回路の単段・多段増幅回路', '집적회로 단일단·다단 증폭 회로'),
      points: locList(
        [
          '增强型负载 NMOS：负载管栅漏短接，v_DS = v_GS > v_GS − V_TN 恒成立，始终饱和，i_D = K_n(v_DS − V_TN)²。',
          '耗尽型负载 NMOS：v_GS = 0，工作点为 v_GS = 0 的输出特性曲线，饱和段等效电阻为 r_ds。',
          'PMOS 负载 NMOS（CMOS 共源）：以 PMOS 电流源作有源负载，用小信号模型由负载管源极看入电阻求增益。',
          '共源–共漏两级：V_i = v_gs1，v_o = g_m2 v_gs2(R_s2∥R_L)，−g_m1 v_gs1 R_d1 = v_o + v_gs2；A_v = −g_m1 g_m2 R_d1(R_s2∥R_L)/[1 + g_m2(R_s2∥R_L)]。',
          '共源–共栅两级：共源级输出驱动共栅级源极，R_i 很高，R_o ≈ R_d2（λ₂ = 0）。',
        ],
        [
          'Enhancement-load NMOS: load gate tied to drain, so v_DS = v_GS > v_GS − V_TN always holds; it stays saturated with i_D = K_n(v_DS − V_TN)².',
          'Depletion-load NMOS: v_GS = 0; operation follows the v_GS = 0 output curve, whose saturated segment behaves as r_ds.',
          'PMOS-load NMOS (CMOS common source): a PMOS current source is the active load; find gain via the resistance seen looking into the load source.',
          'CS–CD two-stage: V_i = v_gs1, v_o = g_m2 v_gs2(R_s2∥R_L), −g_m1 v_gs1 R_d1 = v_o + v_gs2; A_v = −g_m1 g_m2 R_d1(R_s2∥R_L)/[1 + g_m2(R_s2∥R_L)].',
          'CS–CG two-stage: the CS output drives the CG source; R_i is very high and R_o ≈ R_d2 (λ₂ = 0).',
        ],
        [
          '増強型負荷 NMOS：負荷管のゲートとドレインを短絡し、v_DS = v_GS > v_GS − V_TN が常に成立。常に飽和で i_D = K_n(v_DS − V_TN)² です。',
          '消耗型負荷 NMOS：v_GS = 0 で、v_GS = 0 の出力特性曲線上を動作し、飽和部分の等価抵抗は r_ds です。',
          'PMOS 負荷 NMOS（CMOS 共源）：PMOS 電流源を能動負荷とし、負荷管ソースから見た抵抗を用いて利得を求めます。',
          '共源–共漏 2 段：V_i = v_gs1、v_o = g_m2 v_gs2(R_s2∥R_L)、−g_m1 v_gs1 R_d1 = v_o + v_gs2、A_v = −g_m1 g_m2 R_d1(R_s2∥R_L)/[1 + g_m2(R_s2∥R_L)]。',
          '共源–共ゲート 2 段：共源段出力で共ゲート段ソースを駆動。R_i は非常に高く、R_o ≈ R_d2（λ₂ = 0）。',
        ],
        [
          '증가형 부하 NMOS: 부하 게이트를 드레인에 연결해 v_DS = v_GS > v_GS − V_TN이 항상 성립, 항상 포화이며 i_D = K_n(v_DS − V_TN)².',
          '공핍형 부하 NMOS: v_GS = 0으로 v_GS = 0 출력 곡선 위에서 동작하고 포화 구간의 등가 저항은 r_ds입니다.',
          'PMOS 부하 NMOS(CMOS 공소스): PMOS 전류원을 능동 부하로 사용하며, 부하 소스에서 본 저항으로 이득을 구합니다.',
          '공소스–공드레인 2단: V_i = v_gs1, v_o = g_m2 v_gs2(R_s2∥R_L), −g_m1 v_gs1 R_d1 = v_o + v_gs2, A_v = −g_m1 g_m2 R_d1(R_s2∥R_L)/[1 + g_m2(R_s2∥R_L)].',
          '공소스–공게이트 2단: 공소스 출력이 공게이트 소스를 구동. R_i는 매우 높고 R_o ≈ R_d2(λ₂ = 0).',
        ],
      ),
    },
    {
      num: '4.8–4.10',
      title: loc('JFET 及其放大电路、其他 FET', 'JFET amplifiers and other FETs', 'JFET 増幅回路と各種 FET', 'JFET 증폭 회로와 기타 FET'),
      points: locList(
        [
          'N 沟道 JFET：栅极与沟道间为反偏 PN 结，i_G ≈ 0；v_GS < 0 使耗尽层加宽、沟道变窄，夹断电压 V_P < 0。',
          'v_GS = 0 时 v_DS 增大使漏端耗尽层加宽，v_GD = V_P 出现预夹断；V_P < v_GS < 0 时沟道更易夹断。',
          '特性：饱和区 i_D = I_DSS(1 − V_GS/V_P)²（V_P ≤ v_GS ≤ 0）；小信号模型与 MOSFET 类似，g_m = (2I_DSS/|V_P|)(1 − V_GSQ/V_P)。',
          '分压/自偏压共源：V_GSQ = [R_g2/(R_g1+R_g2)]V_DD − I_DQ R_s，V_DSQ = V_DD − I_DQ(R_d + R_s)；忽略 r_ds 时 A_v = −g_m R_d/(1 + g_m R_s)，R_i = R_g3 + R_g1∥R_g2，R_o ≈ R_d。',
          'GaAs MESFET 属耗尽型，电子迁移率约为硅的 5～10 倍，用于微波与高频电路；使用中注意衬底接最低/最高电位、漏源互换限制及栅极保护。',
        ],
        [
          'N-channel JFET: the gate–channel PN junction is reverse biased, so i_G ≈ 0; v_GS < 0 widens the depletion layer and narrows the channel, with pinch-off voltage V_P < 0.',
          'At v_GS = 0, rising v_DS widens the drain-side depletion layer and pre-pinch-off occurs at v_GD = V_P; for V_P < v_GS < 0 the channel pinches off more easily.',
          'Saturation: i_D = I_DSS(1 − V_GS/V_P)² (V_P ≤ v_GS ≤ 0); the small-signal model matches the MOSFET with g_m = (2I_DSS/|V_P|)(1 − V_GSQ/V_P).',
          'Divider/self-bias CS: V_GSQ = [R_g2/(R_g1+R_g2)]V_DD − I_DQ R_s, V_DSQ = V_DD − I_DQ(R_d + R_s); neglecting r_ds, A_v = −g_m R_d/(1 + g_m R_s), R_i = R_g3 + R_g1∥R_g2, R_o ≈ R_d.',
          'GaAs MESFET is a depletion device with electron mobility about 5–10 times that of Si, used in microwave/high-frequency circuits; observe substrate biasing, drain–source interchange limits, and gate protection.',
        ],
        [
          'N チャネル JFET：ゲート―チャネル間の PN 接合は逆バイアスで i_G ≈ 0。v_GS < 0 で空乏層が広がりチャネルが細くなり、ピンチオフ電圧 V_P < 0 です。',
          'v_GS = 0 で v_DS を増すとドレイン側空乏層が広がり、v_GD = V_P で予備ピンチオフ。V_P < v_GS < 0 ではよりピンチオフしやすくなります。',
          '飽和領域：i_D = I_DSS(1 − V_GS/V_P)²（V_P ≤ v_GS ≤ 0）。小信号モデルは MOSFET と同様で、g_m = (2I_DSS/|V_P|)(1 − V_GSQ/V_P) です。',
          '分圧・自己バイアス共源：V_GSQ = [R_g2/(R_g1+R_g2)]V_DD − I_DQ R_s、V_DSQ = V_DD − I_DQ(R_d + R_s)。r_ds 無視で A_v = −g_m R_d/(1 + g_m R_s)、R_i = R_g3 + R_g1∥R_g2、R_o ≈ R_d。',
          'GaAs MESFET は消耗型で、電子移動度は Si の約 5～10 倍。マイクロ波・高周波回路に用いられ、基板電位・ドレインソース交換の制限・ゲート保護に注意します。',
        ],
        [
          'N채널 JFET: 게이트–채널 PN 접합이 역바이어스로 i_G ≈ 0. v_GS < 0이면 공핍층이 넓어져 채널이 좁아지고 핀치오프 전압 V_P < 0입니다.',
          'v_GS = 0에서 v_DS가 커지면 드레인 쪽 공핍층이 넓어져 v_GD = V_P에서 예비 핀치오프. V_P < v_GS < 0이면 더 쉽게 핀치오프됩니다.',
          '포화 영역: i_D = I_DSS(1 − V_GS/V_P)²(V_P ≤ v_GS ≤ 0). 소신호 모델은 MOSFET과 같고 g_m = (2I_DSS/|V_P|)(1 − V_GSQ/V_P)입니다.',
          '분압·자기 바이어스 공소스: V_GSQ = [R_g2/(R_g1+R_g2)]V_DD − I_DQ R_s, V_DSQ = V_DD − I_DQ(R_d + R_s). r_ds 무시 시 A_v = −g_m R_d/(1 + g_m R_s), R_i = R_g3 + R_g1∥R_g2, R_o ≈ R_d.',
          'GaAs MESFET은 공핍형이며 전자 이동도가 Si의 약 5~10배로 마이크로파·고주파 회로에 쓰입니다. 기판 전위, 드레인–소스 교환 제한, 게이트 보호에 주의합니다.',
        ],
      ),
    },
  ],
  figures: [
    {
      id: 'a4-mos-structure',
      title: loc('N 沟道增强型 MOSFET 的结构与符号', 'N-channel enhancement MOSFET structure and symbol', 'N チャネル増強型 MOSFET の構造と記号', 'N채널 증가형 MOSFET의 구조와 기호'),
      tag: 'model',
      points: locList(
        [
          '剖面：P 型硅衬底上做两个 N⁺ 区作为源极 s 和漏极 d，表面覆盖 SiO₂ 绝缘层，栅极 g 位于绝缘层上，衬底引出 B。',
          '符号中虚线表示增强型：V_GS = 0 时无导电沟道；箭头由衬底指向沟道表示 N 沟道。',
          '沟道长 L、宽 W、栅氧厚度 t_ox，通常 W > L；栅极绝缘使 i_G ≈ 0。',
        ],
        [
          'Cross-section: two N⁺ regions form source s and drain d in a P-type substrate; SiO₂ insulates the gate g above the channel, and B is the substrate terminal.',
          'The broken channel line marks enhancement mode: no channel at V_GS = 0; the substrate arrow pointing into the channel marks N-channel.',
          'Channel length L, width W, oxide thickness t_ox, usually W > L; the insulated gate gives i_G ≈ 0.',
        ],
        [
          '断面：P 型基板にソース s・ドレイン d となる 2 つの N⁺ 領域を作り、表面を SiO₂ 絶縁層で覆い、その上にゲート g、基板に B を設けます。',
          '記号の破線は増強型（V_GS = 0 でチャネルなし）を表し、基板からチャネル向きの矢印は N チャネルを示します。',
          'チャネル長 L、幅 W、酸化膜厚 t_ox、通常 W > L。ゲート絶縁により i_G ≈ 0 です。',
        ],
        [
          '단면: P형 기판에 소스 s와 드레인 d가 될 두 N⁺ 영역을 만들고, 표면을 SiO₂ 절연층으로 덮으며 그 위에 게이트 g, 기판에 B를 둡니다.',
          '기호의 점선 채널은 증가형(V_GS = 0에서 채널 없음)을 뜻하고, 기판에서 채널로 향하는 화살표는 N채널을 나타냅니다.',
          '채널 길이 L, 폭 W, 산화층 두께 t_ox, 보통 W > L. 절연 게이트로 i_G ≈ 0입니다.',
        ],
      ),
      formulas: [
        formula(String.raw`V_{GS}>V_{TN}\ \Rightarrow\ \text{反型层（导电沟道）}`, '开启条件', 'Channel forms', 'チャネル形成', '채널 형성'),
      ],
    },
    {
      id: 'a4-mos-curve',
      title: loc('输出特性、转移特性与静态 Q 点', 'Output/transfer characteristics and Q point', '出力特性・伝達特性と Q 点', '출력·전달 특성과 Q점'),
      tag: 'curve',
      points: locList(
        [
          '输出特性分截止区、可变电阻区、饱和区；虚线为预夹断临界点轨迹 v_DS = v_GS − V_TN。',
          '饱和区 i_D = K_n(v_GS − V_TN)²；转移特性由它画出，Q 点由 v_GS = V_GSQ 与抛物线交点确定。',
          '共源电路直流负载线 v_DS = V_DD − i_D R_d，与 v_GS = V_GSQ 那条输出曲线的交点即 Q(V_GSQ, I_DQ, V_DSQ)。',
          '放大必须满足 v_GS > V_TN 且 v_DS ≥ v_GS − V_TN；Q 偏低会截止失真，Q 偏高会饱和失真。',
        ],
        [
          'Output curves split into cutoff, variable-resistance, and saturation regions; the dashed boundary is v_DS = v_GS − V_TN.',
          'In saturation i_D = K_n(v_GS − V_TN)²; the transfer curve follows this law, and Q is set by v_GS = V_GSQ.',
          'The DC load line v_DS = V_DD − i_D R_d intersects the v_GS = V_GSQ curve at Q(V_GSQ, I_DQ, V_DSQ).',
          'Amplification needs v_GS > V_TN and v_DS ≥ v_GS − V_TN; low Q causes cutoff distortion, high Q causes saturation distortion.',
        ],
        [
          '出力特性は遮断・可変抵抗・飽和領域に分かれ、破線は予備ピンチオフ境界 v_DS = v_GS − V_TN です。',
          '飽和領域では i_D = K_n(v_GS − V_TN)²。伝達特性はこの式に従い、Q 点は v_GS = V_GSQ との交点で決まります。',
          '直流負荷線 v_DS = V_DD − i_D R_d と v_GS = V_GSQ の出力曲線の交点が Q(V_GSQ, I_DQ, V_DSQ) です。',
          '増幅には v_GS > V_TN かつ v_DS ≥ v_GS − V_TN が必要。Q が低いと遮断ひずみ、高いと飽和ひずみになります。',
        ],
        [
          '출력 특성은 차단·가변저항·포화 영역으로 나뉘고, 점선은 예비 핀치오프 경계 v_DS = v_GS − V_TN입니다.',
          '포화 영역에서 i_D = K_n(v_GS − V_TN)². 전달 특성은 이 식을 따르며 Q점은 v_GS = V_GSQ와의 교점입니다.',
          '직류 부하선 v_DS = V_DD − i_D R_d와 v_GS = V_GSQ 출력 곡선의 교점이 Q(V_GSQ, I_DQ, V_DSQ)입니다.',
          '증폭에는 v_GS > V_TN이고 v_DS ≥ v_GS − V_TN이 필요. Q가 낮으면 차단 왜곡, 높으면 포화 왜곡이 생깁니다.',
        ],
      ),
      formulas: [
        formula(String.raw`i_D=K_n(v_{GS}-V_{TN})^2`, '饱和区大信号方程', 'Saturation large-signal equation', '飽和領域の大信号式', '포화 영역 대신호 식'),
        formula(String.raw`v_{DS}=V_{DD}-i_D R_d`, '直流负载线', 'DC load line', '直流負荷線', '직류 부하선'),
        formula(String.raw`I_{DO}=K_nV_{TN}^2,\qquad i_D=I_{DO}\left(\frac{v_{GS}}{V_{TN}}-1\right)^2`, 'v_GS = 2V_TN 时的电流形式', 'Current at v_GS = 2V_TN form', 'v_GS = 2V_TN の電流形', 'v_GS = 2V_TN 전류 형태'),
      ],
    },
    {
      id: 'a4-cs-bias',
      title: loc('分压偏置共源放大电路与直/交流通路', 'Voltage-divider biased common-source stage and DC/AC paths', '分圧バイアス共源回路と直流通路・交流通路', '분압 바이어스 공소스 회로와 직류·교류 경로'),
      tag: 'circuit',
      points: locList(
        [
          'R_g1、R_g2 分压固定栅极电位；R_d 把 i_D 转换为 v_o；R_s 稳定 Q 点；C_b1、C_b2 隔直耦合，C_s 为源极旁路电容。',
          '直流通路：C_b1、C_b2、C_s 全部开路，栅极无电流，V_G = R_g2/(R_g1+R_g2)·(V_DD + V_SS) − V_SS。',
          '例：V_TN = 1 V，V_DD = V_SS = 5 V，R_d = 10 kΩ，R_s = 0.5 kΩ，R_g1 = 150 kΩ，R_g2 = 47 kΩ。',
          '交流通路：电容短路，直流电源交流接地；C_s 断开时 A_v = −g_m R_d/(1+g_m R_s) ≈ −7.1，C_s 接通时 R_s 被短路，A_v ≈ −g_m R_d。',
        ],
        [
          'R_g1–R_g2 fix the gate voltage; R_d converts i_D to v_o; R_s stabilizes Q; C_b1 and C_b2 couple AC and block DC; C_s bypasses R_s.',
          'DC path: C_b1, C_b2, C_s open; gate current is zero, V_G = R_g2/(R_g1+R_g2)·(V_DD + V_SS) − V_SS.',
          'Example values: V_TN = 1 V, V_DD = V_SS = 5 V, R_d = 10 kΩ, R_s = 0.5 kΩ, R_g1 = 150 kΩ, R_g2 = 47 kΩ.',
          'AC path: capacitors short and DC supplies are AC ground; with C_s open A_v = −g_m R_d/(1+g_m R_s) ≈ −7.1; with C_s connected R_s is bypassed and A_v ≈ −g_m R_d.',
        ],
        [
          'R_g1・R_g2 でゲート電圧を分圧設定し、R_d が i_D を v_o に変換、R_s が Q を安定化します。C_b1・C_b2 は結合コンデンサ、C_s はソースバイパスです。',
          '直流通路：C_b1・C_b2・C_s はすべて開放。ゲート電流ゼロで V_G = R_g2/(R_g1+R_g2)·(V_DD + V_SS) − V_SS です。',
          '例：V_TN = 1 V、V_DD = V_SS = 5 V、R_d = 10 kΩ、R_s = 0.5 kΩ、R_g1 = 150 kΩ、R_g2 = 47 kΩ。',
          '交流通路：コンデンサ短絡、直流電源は交流接地。C_s 開放時 A_v = −g_m R_d/(1+g_m R_s) ≈ −7.1、C_s 接続時は R_s が短絡され A_v ≈ −g_m R_d です。',
        ],
        [
          'R_g1–R_g2가 게이트 전압을 분압 설정하고 R_d가 i_D를 v_o로 변환, R_s가 Q를 안정화합니다. C_b1, C_b2는 결합 커패시터, C_s는 소스 바이패스입니다.',
          '직류 경로: C_b1, C_b2, C_s 모두 개방. 게이트 전류 0으로 V_G = R_g2/(R_g1+R_g2)·(V_DD + V_SS) − V_SS.',
          '예: V_TN = 1 V, V_DD = V_SS = 5 V, R_d = 10 kΩ, R_s = 0.5 kΩ, R_g1 = 150 kΩ, R_g2 = 47 kΩ.',
          '교류 경로: 커패시터 단락, 직류 전원은 교류 접지. C_s 개방 시 A_v = −g_m R_d/(1+g_m R_s) ≈ −7.1, C_s 연결 시 R_s가 단락되어 A_v ≈ −g_m R_d.',
        ],
      ),
      formulas: [
        formula(String.raw`I_{DQ}=K_n(V_{GSQ}-V_{TN})^2`, '饱和区 Q 点电流', 'Q-point current', 'Q 点電流', 'Q점 전류'),
        formula(String.raw`V_{DSQ}=V_{DD}-(-V_{SS})-I_{DQ}(R_d+R_s)`, '双电源输出回路', 'Dual-supply output loop', '2 電源出力ループ', '2전원 출력 루프'),
        formula(String.raw`A_v=-\frac{g_mR_d}{1+g_mR_s}\quad(\text{忽略 }r_{ds})`, '带源极电阻的电压增益', 'Gain with source resistor', 'ソース抵抗付き電圧利得', '소스 저항 시 전압 이득'),
        formula(String.raw`R_i=R_{g1}\parallel R_{g2},\qquad A_{vs}=A_v\frac{R_i}{R_{si}+R_i}`, '输入电阻与源电压增益', 'Input resistance and source gain', '入力抵抗と信号源電圧利得', '입력 저항과 전원 전압 이득'),
      ],
    },
    {
      id: 'a4-small-signal',
      title: loc('MOSFET 小信号模型与参数', 'MOSFET small-signal model and parameters', 'MOSFET 小信号モデルとパラメータ', 'MOSFET 소신호 모델과 파라미터'),
      tag: 'model',
      points: locList(
        [
          '在饱和区 Q 点附近将平方律线性化：i_D = I_DQ + g_m v_gs + K_n v_gs²；v_gs ≪ 2(V_GSQ − V_TN) 时忽略非线性项，i_d = g_m v_gs。',
          'g_m v_gs 是电压控制电流源（VCCS），电流由 d 流向 s，方向与 v_gs 的极性关联；λ ≠ 0 时 d、s 间再并联 r_ds。',
          'g_m = 2K_n(V_GSQ − V_TN)，r_ds = 1/[λK_n(V_GSQ − V_TN)²] ≈ V_A/I_DQ；λ = 0 时 r_ds → ∞。',
          '模型参数与 Q 点有关，只适用于交流小信号，不能用来求静态工作点，也不含结电容、不适用于高频。',
        ],
        [
          'Linearize the square law about Q in saturation: i_D = I_DQ + g_m v_gs + K_n v_gs²; for v_gs ≪ 2(V_GSQ − V_TN) drop the nonlinear term to get i_d = g_m v_gs.',
          'g_m v_gs is a VCCS from d to s whose direction is tied to the v_gs polarity; for λ ≠ 0 add r_ds in parallel between d and s.',
          'g_m = 2K_n(V_GSQ − V_TN), r_ds = 1/[λK_n(V_GSQ − V_TN)²] ≈ V_A/I_DQ; r_ds → ∞ when λ = 0.',
          'Parameters depend on Q and apply only to small AC signals; they cannot find the quiescent point and omit junction capacitances, so high-frequency use is invalid.',
        ],
        [
          '飽和領域の Q 点近傍で二乗則を線形化：i_D = I_DQ + g_m v_gs + K_n v_gs²。v_gs ≪ 2(V_GSQ − V_TN) なら非線形項を無視し i_d = g_m v_gs です。',
          'g_m v_gs は電圧制御電流源（VCCS）で d から s へ流れ、向きは v_gs の極性に対応。λ ≠ 0 では d–s 間に r_ds を並列します。',
          'g_m = 2K_n(V_GSQ − V_TN)、r_ds = 1/[λK_n(V_GSQ − V_TN)²] ≈ V_A/I_DQ。λ = 0 で r_ds → ∞ です。',
          'パラメータは Q 点に依存し交流小信号専用。静的点は求められず、接合容量を含まないため高周波には使えません。',
        ],
        [
          '포화 영역 Q점 근처에서 제곱 법칙을 선형화: i_D = I_DQ + g_m v_gs + K_n v_gs². v_gs ≪ 2(V_GSQ − V_TN)이면 비선형 항을 무시해 i_d = g_m v_gs.',
          'g_m v_gs는 d에서 s로 흐르는 VCCS이며 방향은 v_gs 극성과 연관됩니다. λ ≠ 0이면 d–s 사이에 r_ds를 병렬로 둡니다.',
          'g_m = 2K_n(V_GSQ − V_TN), r_ds = 1/[λK_n(V_GSQ − V_TN)²] ≈ V_A/I_DQ. λ = 0이면 r_ds → ∞.',
          '파라미터는 Q점에 의존하며 교류 소신호 전용입니다. 정적 Q점을 구할 수 없고 접합 커패시턴스를 포함하지 않아 고주파에는 부적합합니다.',
        ],
      ),
      formulas: [
        formula(String.raw`i_d=g_mv_{gs}`, '纯交流漏极电流', 'AC drain current', '純交流ドレイン電流', '순교류 드레인 전류'),
        formula(String.raw`g_m=2K_n(V_{GSQ}-V_{TN})`, '低频互导', 'Low-frequency transconductance', '低周波相互コンダクタンス', '저주파 상호컨덕턴스'),
        formula(String.raw`r_{ds}=\frac{1}{\lambda K_n(V_{GSQ}-V_{TN})^2}\approx\frac{V_A}{I_{DQ}}`, '输出电阻', 'Output resistance', '出力抵抗', '출력 저항'),
      ],
    },
    {
      id: 'a4-follower-table',
      title: loc('共漏源极跟随器与三种组态比较', 'Source follower and comparison of three configurations', '共漏ソースフォロワと 3 構成の比較', '공드레인 소스 팔로워와 세 구성 비교'),
      tag: 'circuit',
      points: locList(
        [
          '共漏电路：漏极直接接 V_DD（交流地），信号由栅极输入、源极输出；R_g1、R_g2 提供栅极分压偏置，输出取自 R_s 两端。',
          '静态：I_DQ = K_n(V_GSQ − V_TN)²，V_GSQ = R_g2/(R_g1+R_g2)·V_DD − I_DQ R_s，V_DSQ = V_DD − I_DQ R_s，需验证饱和区。',
          '动态：A_v = g_m(R_s∥r_ds)/[1 + g_m(R_s∥r_ds)] ≈ 1，同相；R_i = R_g1∥R_g2；R_o = R_s∥r_ds∥(1/g_m) 较小。',
          '比较：共源 A_v = −g_m(r_ds∥R_d)、R_i 很高、R_o ≈ R_d；共栅 A_v = g_m(R_d∥R_L)、R_i ≈ 1/g_m、R_o ≈ R_d。',
        ],
        [
          'Common drain: drain tied to V_DD (AC ground), input at gate and output at source; R_g1–R_g2 bias the gate and v_o is taken across R_s.',
          'DC: I_DQ = K_n(V_GSQ − V_TN)², V_GSQ = R_g2/(R_g1+R_g2)·V_DD − I_DQ R_s, V_DSQ = V_DD − I_DQ R_s; verify saturation.',
          'AC: A_v = g_m(R_s∥r_ds)/[1 + g_m(R_s∥r_ds)] ≈ 1 and in phase; R_i = R_g1∥R_g2; R_o = R_s∥r_ds∥(1/g_m) is small.',
          'Comparison: CS has A_v = −g_m(r_ds∥R_d), very high R_i, R_o ≈ R_d; CG has A_v = g_m(R_d∥R_L), R_i ≈ 1/g_m, R_o ≈ R_d.',
        ],
        [
          '共漏回路：ドレインを V_DD（交流接地）に直結し、ゲート入力・ソース出力。R_g1・R_g2 でゲートを分圧バイアスし、R_s 両端から v_o を取ります。',
          '静的：I_DQ = K_n(V_GSQ − V_TN)²、V_GSQ = R_g2/(R_g1+R_g2)·V_DD − I_DQ R_s、V_DSQ = V_DD − I_DQ R_s。飽和を確認します。',
          '動的：A_v = g_m(R_s∥r_ds)/[1 + g_m(R_s∥r_ds)] ≈ 1 で同相。R_i = R_g1∥R_g2、R_o = R_s∥r_ds∥(1/g_m) は小さめです。',
          '比較：共源は A_v = −g_m(r_ds∥R_d)、R_i 非常に高く R_o ≈ R_d。共ゲートは A_v = g_m(R_d∥R_L)、R_i ≈ 1/g_m、R_o ≈ R_d。',
        ],
        [
          '공드레인: 드레인을 V_DD(교류 접지)에 직결, 게이트 입력·소스 출력. R_g1–R_g2가 게이트를 분압 바이어스하고 R_s 양단에서 v_o를 얻습니다.',
          '정적: I_DQ = K_n(V_GSQ − V_TN)², V_GSQ = R_g2/(R_g1+R_g2)·V_DD − I_DQ R_s, V_DSQ = V_DD − I_DQ R_s, 포화 확인 필요.',
          '동적: A_v = g_m(R_s∥r_ds)/[1 + g_m(R_s∥r_ds)] ≈ 1로 동상. R_i = R_g1∥R_g2, R_o = R_s∥r_ds∥(1/g_m)로 작습니다.',
          '비교: 공소스 A_v = −g_m(r_ds∥R_d), R_i 매우 큼, R_o ≈ R_d. 공게이트 A_v = g_m(R_d∥R_L), R_i ≈ 1/g_m, R_o ≈ R_d.',
        ],
      ),
      formulas: [
        formula(String.raw`A_v=\frac{g_m(R_s\parallel r_{ds})}{1+g_m(R_s\parallel r_{ds})}\approx1`, '源极跟随器电压增益', 'Source-follower gain', 'ソースフォロワ利得', '소스 팔로워 이득'),
        formula(String.raw`R_o=R_s\parallel r_{ds}\parallel\frac{1}{g_m}`, '共漏输出电阻', 'Common-drain output resistance', '共漏出力抵抗', '공드레인 출력 저항'),
        formula(String.raw`A_v=g_m(R_d\parallel R_L),\quad R_i\approx\frac{1}{g_m}`, '共栅电压增益与输入电阻', 'Common-gate gain and input resistance', '共ゲート利得と入力抵抗', '공게이트 이득과 입력 저항'),
      ],
    },
    {
      id: 'a4-jfet',
      title: loc('N 沟道 JFET 与自偏压共源电路', 'N-channel JFET and self-bias common-source stage', 'N チャネル JFET と自己バイアス共源回路', 'N채널 JFET와 자기 바이어스 공소스 회로'),
      tag: 'circuit',
      points: locList(
        [
          'N 沟道 JFET：栅极与沟道形成反偏 PN 结，i_G ≈ 0；栅源电压为负，夹断电压 V_P < 0，饱和区 i_D = I_DSS(1 − V_GS/V_P)²。',
          '直流：R_g1、R_g2 分压，R_g3 把分压点接到栅极以提高输入电阻，R_s 产生自偏压；栅极无电流。',
          'V_GSQ = R_g2/(R_g1+R_g2)·V_DD − I_DQ R_s，V_DSQ = V_DD − I_DQ(R_d + R_s)；解出 Q 后须验证 V_P ≤ V_GSQ ≤ 0 且饱和条件。',
          '交流：忽略 r_ds 时 A_vm = −g_m R_d/(1 + g_m R_s)，R_i = R_g3 + R_g1∥R_g2，R_o ≈ R_d；JFET 小信号模型与 MOSFET 相同。',
        ],
        [
          'N-channel JFET: the gate–channel PN junction is reverse biased, i_G ≈ 0; v_GS is negative, pinch-off voltage V_P < 0, and in saturation i_D = I_DSS(1 − V_GS/V_P)².',
          'DC: R_g1–R_g2 divide V_DD, R_g3 feeds the gate from the divider to raise input resistance, and R_s provides self-bias; no gate current flows.',
          'V_GSQ = R_g2/(R_g1+R_g2)·V_DD − I_DQ R_s, V_DSQ = V_DD − I_DQ(R_d + R_s); after solving Q, verify V_P ≤ V_GSQ ≤ 0 and saturation.',
          'AC: neglecting r_ds, A_vm = −g_m R_d/(1 + g_m R_s), R_i = R_g3 + R_g1∥R_g2, R_o ≈ R_d; the JFET small-signal model equals the MOSFET one.',
        ],
        [
          'N チャネル JFET：ゲート―チャネル間は逆バイアス PN 接合で i_G ≈ 0。v_GS は負でピンチオフ電圧 V_P < 0、飽和領域で i_D = I_DSS(1 − V_GS/V_P)² です。',
          '直流：R_g1・R_g2 で V_DD を分圧し、R_g3 を介してゲートへ給電して入力抵抗を高め、R_s が自己バイアスを作ります。ゲート電流は流れません。',
          'V_GSQ = R_g2/(R_g1+R_g2)·V_DD − I_DQ R_s、V_DSQ = V_DD − I_DQ(R_d + R_s)。Q を求めたら V_P ≤ V_GSQ ≤ 0 と飽和条件を確認します。',
          '交流：r_ds を無視すると A_vm = −g_m R_d/(1 + g_m R_s)、R_i = R_g3 + R_g1∥R_g2、R_o ≈ R_d。JFET 小信号モデルは MOSFET と同じです。',
        ],
        [
          'N채널 JFET: 게이트–채널 PN 접합이 역바이어스로 i_G ≈ 0. v_GS는 음수, 핀치오프 전압 V_P < 0이며 포화 영역에서 i_D = I_DSS(1 − V_GS/V_P)².',
          '직류: R_g1–R_g2가 V_DD를 분압하고 R_g3가 분압점을 게이트에 연결해 입력 저항을 높이며 R_s가 자기 바이어스를 만듭니다. 게이트 전류는 0입니다.',
          'V_GSQ = R_g2/(R_g1+R_g2)·V_DD − I_DQ R_s, V_DSQ = V_DD − I_DQ(R_d + R_s). Q를 구한 뒤 V_P ≤ V_GSQ ≤ 0과 포화 조건을 확인합니다.',
          '교류: r_ds 무시 시 A_vm = −g_m R_d/(1 + g_m R_s), R_i = R_g3 + R_g1∥R_g2, R_o ≈ R_d. JFET 소신호 모델은 MOSFET과 같습니다.',
        ],
      ),
      formulas: [
        formula(String.raw`i_D=I_{DSS}\left(1-\frac{V_{GS}}{V_P}\right)^2`, 'JFET 饱和区转移特性', 'JFET saturation transfer law', 'JFET 飽和伝達式', 'JFET 포화 전달식'),
        formula(String.raw`V_{GSQ}=\frac{R_{g2}}{R_{g1}+R_{g2}}V_{DD}-I_{DQ}R_s`, '栅源偏置方程', 'Gate–source bias equation', 'ゲート―ソースバイアス式', '게이트–소스 바이어스 식'),
        formula(String.raw`A_{vm}=-\frac{g_mR_d}{1+g_mR_s},\quad R_i=R_{g3}+R_{g1}\parallel R_{g2}`, 'JFET 共源动态指标', 'JFET CS metrics', 'JFET 共源動的指標', 'JFET 공소스 동적 지표'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`i_D=K_n(v_{GS}-V_{TN})^2`, '增强型 NMOS 饱和区电流', 'Enhancement NMOS saturation current', '増強型 NMOS 飽和電流', '증가형 NMOS 포화 전류'),
    formula(String.raw`i_D=K_n\left[2(v_{GS}-V_{TN})v_{DS}-v_{DS}^2\right]`, '可变电阻区电流（v_DS < v_GS − V_TN）', 'Variable-resistance region current', '可変抵抗領域の電流', '가변저항 영역 전류'),
    formula(String.raw`g_m=2K_n(V_{GSQ}-V_{TN})`, '低频互导', 'Transconductance', '相互コンダクタンス', '상호컨덕턴스'),
    formula(String.raw`r_{ds}=\frac{1}{\lambda K_n(V_{GSQ}-V_{TN})^2}\approx\frac{V_A}{I_{DQ}}`, '输出电阻', 'Output resistance', '出力抵抗', '출력 저항'),
    formula(String.raw`A_v=-g_m(r_{ds}\parallel R_d)`, '共源电压增益', 'Common-source gain', '共源電圧利得', '공소스 전압 이득'),
    formula(String.raw`A_v=-\frac{g_mR_d}{1+g_mR_s}`, '带源极电阻的共源增益（忽略 r_ds）', 'CS gain with R_s (neglect r_ds)', 'R_s 付き共源利得（r_ds 無視）', 'R_s가 있는 공소스 이득(r_ds 무시)'),
    formula(String.raw`A_v=\frac{g_m(R_s\parallel r_{ds})}{1+g_m(R_s\parallel r_{ds})}\approx1,\quad R_o=R_s\parallel r_{ds}\parallel\frac{1}{g_m}`, '共漏增益与输出电阻', 'Common-drain gain and output resistance', '共漏利得と出力抵抗', '공드레인 이득과 출력 저항'),
    formula(String.raw`A_v=g_m(R_d\parallel R_L),\quad R_i\approx\frac{1}{g_m},\quad R_o\approx R_d`, '共栅动态指标', 'Common-gate metrics', '共ゲート動的指標', '공게이트 동적 지표'),
    formula(String.raw`A_v=-\frac{g_{m1}g_{m2}R_{d1}(R_{s2}\parallel R_L)}{1+g_{m2}(R_{s2}\parallel R_L)}`, '共源–共漏两级电压增益', 'CS–CD two-stage gain', '共源–共漏 2 段利得', '공소스–공드레인 2단 이득'),
    formula(String.raw`i_D=I_{DSS}\left(1-\frac{V_{GS}}{V_P}\right)^2`, 'JFET 饱和区转移特性（V_P ≤ v_GS ≤ 0）', 'JFET saturation transfer law', 'JFET 飽和伝達式', 'JFET 포화 전달식'),
  ],
  examples: [
    {
      title: loc('基本共源电路的 Q 点', 'Q point of the basic common-source stage', '基本共源回路の Q 点', '기본 공소스 회로의 Q점'),
      problem: loc(
        '已知 V_GG = 2 V，V_DD = 5 V，V_TN = 1 V，K_n = 0.2 mA/V²，R_d = 12 kΩ，求 Q 点。',
        'Given V_GG = 2 V, V_DD = 5 V, V_TN = 1 V, K_n = 0.2 mA/V², R_d = 12 kΩ, find the Q point.',
        'V_GG = 2 V、V_DD = 5 V、V_TN = 1 V、K_n = 0.2 mA/V²、R_d = 12 kΩ のとき Q 点を求めよ。',
        'V_GG = 2 V, V_DD = 5 V, V_TN = 1 V, K_n = 0.2 mA/V², R_d = 12 kΩ일 때 Q점을 구하라.',
      ),
      steps: [
        {
          text: loc('假设 NMOS 工作在饱和区，栅源回路直接给出 V_GSQ = V_GG。', 'Assume saturation; the gate–source loop gives V_GSQ = V_GG directly.', '飽和領域と仮定すると、ゲート―ソース回路より V_GSQ = V_GG です。', '포화 영역이라 가정하면 게이트–소스 회로에서 V_GSQ = V_GG입니다.'),
          tex: String.raw`V_{GSQ}=V_{GG}=2\,\mathrm{V}`,
        },
        {
          text: loc('代入饱和区电流方程求 I_DQ，再由输出回路求 V_DSQ。', 'Use the saturation current law for I_DQ, then the output loop for V_DSQ.', '飽和電流式で I_DQ を求め、出力ループから V_DSQ を求めます。', '포화 전류식으로 I_DQ를 구하고 출력 루프로 V_DSQ를 구합니다.'),
          tex: String.raw`I_{DQ}=K_n(V_{GSQ}-V_{TN})^2=0.2\times(2-1)^2=0.2\,\mathrm{mA}`,
        },
        {
          text: loc('检验饱和条件 V_DSQ > V_GSQ − V_TN > 0，假设成立。', 'Check saturation: V_DSQ > V_GSQ − V_TN > 0, so the assumption holds.', '飽和条件 V_DSQ > V_GSQ − V_TN > 0 を満たし、仮定は成立します。', '포화 조건 V_DSQ > V_GSQ − V_TN > 0을 만족해 가정이 성립합니다.'),
          tex: String.raw`V_{DSQ}=V_{DD}-I_{DQ}R_d=5-0.2\times12=2.6\,\mathrm{V}>1\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`V_{GSQ}=2\,\mathrm{V},\quad I_{DQ}=0.2\,\mathrm{mA},\quad V_{DSQ}=2.6\,\mathrm{V}`,
    },
    {
      title: loc('分压偏置共源电路的小信号指标', 'Small-signal metrics of a divider-biased CS stage', '分圧バイアス共源回路の小信号指標', '분압 바이어스 공소스 회로의 소신호 지표'),
      problem: loc(
        'V_TN = 1 V，K_n = 0.8 mA/V²，λ = 0.02 V⁻¹，V_DD = 5 V，R_g1 = 60 kΩ，R_g2 = 40 kΩ，R_d = 3.9 kΩ。求 Q 点、g_m、r_ds、A_v、R_i 和 R_o。',
        'V_TN = 1 V, K_n = 0.8 mA/V², λ = 0.02 V⁻¹, V_DD = 5 V, R_g1 = 60 kΩ, R_g2 = 40 kΩ, R_d = 3.9 kΩ. Find Q, g_m, r_ds, A_v, R_i, and R_o.',
        'V_TN = 1 V、K_n = 0.8 mA/V²、λ = 0.02 V⁻¹、V_DD = 5 V、R_g1 = 60 kΩ、R_g2 = 40 kΩ、R_d = 3.9 kΩ。Q 点、g_m、r_ds、A_v、R_i、R_o を求めよ。',
        'V_TN = 1 V, K_n = 0.8 mA/V², λ = 0.02 V⁻¹, V_DD = 5 V, R_g1 = 60 kΩ, R_g2 = 40 kΩ, R_d = 3.9 kΩ. Q점, g_m, r_ds, A_v, R_i, R_o를 구하라.',
      ),
      steps: [
        {
          text: loc('直流通路中栅极无电流，由分压求 V_GSQ，再求 I_DQ 与 V_DSQ。', 'No gate current in the DC path; the divider gives V_GSQ, then I_DQ and V_DSQ follow.', '直流通路ではゲート電流ゼロ。分圧より V_GSQ、続いて I_DQ と V_DSQ を求めます。', '직류 경로에서 게이트 전류가 0이므로 분압으로 V_GSQ를 구하고 I_DQ, V_DSQ를 구합니다.'),
          tex: String.raw`V_{GSQ}=5\times\frac{40}{60+40}=2\,\mathrm{V},\quad I_{DQ}=0.8(2-1)^2=0.8\,\mathrm{mA},\quad V_{DSQ}=5-0.8\times3.9=1.88\,\mathrm{V}`,
        },
        {
          text: loc('V_DSQ = 1.88 V > V_GSQ − V_TN = 1 V，饱和区假设成立；求模型参数。', 'V_DSQ = 1.88 V > V_GSQ − V_TN = 1 V, so saturation holds; compute the model parameters.', 'V_DSQ = 1.88 V > V_GSQ − V_TN = 1 V で飽和成立。モデルパラメータを求めます。', 'V_DSQ = 1.88 V > V_GSQ − V_TN = 1 V로 포화가 성립합니다. 모델 파라미터를 구합니다.'),
          tex: String.raw`g_m=2K_n(V_{GSQ}-V_{TN})=2\times0.8\times1=1.6\,\mathrm{mA/V}`,
        },
        {
          text: loc('由 λ 求 r_ds，再求电压增益、输入电阻与输出电阻。', 'Find r_ds from λ, then the voltage gain, input resistance, and output resistance.', 'λ から r_ds を求め、電圧利得・入力抵抗・出力抵抗を求めます。', 'λ로 r_ds를 구한 뒤 전압 이득, 입력 저항, 출력 저항을 구합니다.'),
          tex: String.raw`r_{ds}=\frac{1}{0.02\times0.8\times(2-1)^2}=62.5\,\mathrm{k\Omega},\quad A_v=-\frac{g_m(r_{ds}\parallel R_d)}{1}=-6.24`,
        },
        {
          text: loc('输入电阻由偏置电阻决定，输出电阻约为 R_d。', 'The bias resistors set the input resistance, and the output resistance is about R_d.', '入力抵抗はバイアス抵抗で決まり、出力抵抗はほぼ R_d です。', '입력 저항은 바이어스 저항으로 정해지고 출력 저항은 약 R_d입니다.'),
          tex: String.raw`R_i=R_{g1}\parallel R_{g2}=60\parallel40=24\,\mathrm{k\Omega},\qquad R_o\approx R_d=3.9\,\mathrm{k\Omega}`,
        },
      ],
      answerTex: String.raw`g_m=1.6\,\mathrm{mA/V},\ r_{ds}=62.5\,\mathrm{k\Omega},\ A_v=-6.24,\ R_i=24\,\mathrm{k\Omega},\ R_o=3.9\,\mathrm{k\Omega}`,
    },
    {
      title: loc('带源极电阻的共源电路', 'Common-source stage with a source resistor', 'ソース抵抗付き共源回路', '소스 저항이 있는 공소스 회로'),
      problem: loc(
        'V_TN = 1 V，K_n = 0.5 mA/V²，λ = 0，V_DD = V_SS = 5 V，R_d = 10 kΩ，R_s = 0.5 kΩ，R_si = 4 kΩ，R_g1 = 150 kΩ，R_g2 = 47 kΩ。求 Q 点及动态指标。',
        'V_TN = 1 V, K_n = 0.5 mA/V², λ = 0, V_DD = V_SS = 5 V, R_d = 10 kΩ, R_s = 0.5 kΩ, R_si = 4 kΩ, R_g1 = 150 kΩ, R_g2 = 47 kΩ. Find Q and the dynamic metrics.',
        'V_TN = 1 V、K_n = 0.5 mA/V²、λ = 0、V_DD = V_SS = 5 V、R_d = 10 kΩ、R_s = 0.5 kΩ、R_si = 4 kΩ、R_g1 = 150 kΩ、R_g2 = 47 kΩ。Q 点と動的指標を求めよ。',
        'V_TN = 1 V, K_n = 0.5 mA/V², λ = 0, V_DD = V_SS = 5 V, R_d = 10 kΩ, R_s = 0.5 kΩ, R_si = 4 kΩ, R_g1 = 150 kΩ, R_g2 = 47 kΩ. Q점과 동적 지표를 구하라.',
      ),
      steps: [
        {
          text: loc('假设饱和区，由分压与源极电阻建立 V_GSQ 方程，联立电流方程求 Q。', 'Assume saturation; the divider and source resistor give the V_GSQ equation, solved with the current law.', '飽和領域と仮定。分圧とソース抵抗から V_GSQ の式を立て、電流式と連立して Q を求めます。', '포화 영역이라 가정하고 분압과 소스 저항으로 V_GSQ 식을 세워 전류식과 연립해 Q를 구합니다.'),
          tex: String.raw`V_{GSQ}=\frac{47}{150+47}\times10-0.5I_{DQ}\approx2.09\,\mathrm{V},\quad I_{DQ}\approx0.59\,\mathrm{mA},\quad V_{DSQ}\approx3.77\,\mathrm{V}`,
        },
        {
          text: loc('验证饱和后求 g_m；由小信号等效电路得电压增益。', 'Verify saturation, find g_m, and use the small-signal equivalent circuit for the voltage gain.', '飽和を確認して g_m を求め、小信号等価回路から電圧利得を求めます。', '포화를 확인하고 g_m을 구한 뒤 소신호 등가회로로 전압 이득을 구합니다.'),
          tex: String.raw`g_m=2K_n(V_{GSQ}-V_{TN})\approx1.1\,\mathrm{mA/V},\qquad A_v=-\frac{g_mR_d}{1+g_mR_s}\approx-7.1`,
        },
        {
          text: loc('输入电阻不含 R_si；源电压增益计入信号源内阻分压。', 'R_i excludes R_si; the source gain includes the input division by R_si.', '入力抵抗に R_si は含めません。源電圧利得は R_si との分圧を含みます。', 'R_i에는 R_si가 포함되지 않으며, 전원 전압 이득은 R_si 분압을 포함합니다.'),
          tex: String.raw`R_i=R_{g1}\parallel R_{g2}\approx35.79\,\mathrm{k\Omega},\qquad A_{vs}=A_v\frac{R_i}{R_{si}+R_i}\approx-6.39`,
        },
      ],
      answerTex: String.raw`A_v\approx-7.1,\quad R_i\approx35.79\,\mathrm{k\Omega},\quad A_{vs}\approx-6.39,\quad R_o\approx R_d=10\,\mathrm{k\Omega}`,
    },
  ],
};

export default lecture;
