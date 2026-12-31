import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-11',
  focus: loc(
    '掌握直流稳压电源的四个环节：变压器降压、桥式整流、电容滤波和线性或开关稳压，会计算 VL、纹波与稳压电路输出电压。',
    'Master the four stages of a DC regulated supply — transformer, bridge rectifier, capacitor filter and linear or switching regulator — and compute V_L, ripple and regulated output voltage.',
    '直流安定化電源の 4 段階（変圧・ブリッジ整流・コンデンサ平滑・リニア／スイッチング安定化）を理解し、V_L・リプル・出力電圧を計算します。',
    '직류 안정화 전원의 네 단계(변압, 브리지 정류, 커패시터 평활, 리니어/스위칭 안정화)를 이해하고 V_L, 리플, 출력 전압을 계산합니다.',
  ),
  outline: [
    {
      num: '11.1',
      title: loc('小功率整流滤波电路', 'Low-power rectifier and filter circuits', '小電力整流・平滑回路', '소전력 정류·평활 회로'),
      points: locList(
        ['一般过程：电源变压器（降压）→ 整流电路（交流变脉动直流）→ 滤波电路（滤除脉动）→ 稳压电路（稳定输出）', '单相桥式整流：v2 正半周 D1、D3 导通，负半周 D2、D4 导通；VL = 0.9V2，纹波系数 Kr = 0.483', '滤波电路：电容滤波、电感电容（倒 L 型）、π 型滤波；电容滤波 τd = RLC 越大 VL 越高，VL 随负载电流增大而减小', 'τd ≥ (3~5)T/2 时 VL ≈ (1.1~1.2)V2'],
        ['General chain: transformer (step-down) → rectifier (AC to pulsating DC) → filter (remove ripple) → regulator (stable output)', 'Bridge rectifier: D1, D3 conduct in the positive half-cycle, D2, D4 in the negative half; V_L = 0.9V_2, ripple factor K_r = 0.483', 'Filters: capacitor, LC (inverted-L), π-type; larger τ_d = R_L C raises V_L, and V_L falls as load current rises', 'For τ_d ≥ (3~5)T/2, V_L ≈ (1.1~1.2)V_2'],
        ['一般過程：電源トランス（降圧）→ 整流回路（交流→脈動直流）→ 平滑回路（脈動除去）→ 安定化回路（安定出力）', '単相ブリッジ整流：v_2 正半周期は D_1・D_3、負半周期は D_2・D_4 が導通。V_L = 0.9V_2、リプル係数 K_r = 0.483', '平滑回路：コンデンサ、LC（逆 L 型）、π 型。τ_d = R_L C が大きいほど V_L は高く、負荷電流が増えると V_L は低下', 'τ_d ≥ (3~5)T/2 のとき V_L ≈ (1.1~1.2)V_2'],
        ['일반 과정: 전원 변압기(강압) → 정류 회로(교류→맥동 직류) → 평활 회로(맥동 제거) → 안정화 회로(안정 출력)', '단상 브리지 정류: v_2 양의 반주기 D_1·D_3, 음의 반주기 D_2·D_4 도통; V_L = 0.9V_2, 리플 계수 K_r = 0.483', '평활 회로: 커패시터, LC(역 L형), π형; τ_d = R_L C가 클수록 V_L 상승, 부하 전류가 커지면 V_L 하락', 'τ_d ≥ (3~5)T/2이면 V_L ≈ (1.1~1.2)V_2'],
      ),
    },
    {
      num: '11.2',
      title: loc('线性稳压电路', 'Linear voltage regulator', 'リニア定電圧回路', '리니어 정전압 회로'),
      points: locList(
        ['质量指标：输入调整因数 KV、电压调整率 SV、稳压系数 γ、输出电阻 Ro、温度系数 ST', '串联反馈式稳压：基准电压（R、DZ 提供 VREF）、误差放大电路 EA、调整管 T、取样电路 R1、R2 构成电压串联负反馈', '稳压原理：VO↑ → VF↑ → VB↓ → VO↓；深度负反馈下 VF = VREF，VO = VREF(1 + R1/R2)', '三端集成稳压器：78xx 系列正电压、79xx 系列负电压；可调式 LM317（正）、LM337（负），VREF = 1.2 V', '固定式应用：78Lxx 配 C1 = 0.33 μF、C2 = 0.1 μF、C3 = 10 μF 及保护二极管 D；可调式外接 R1、R2'],
        ['Quality metrics: input regulation factor K_V, voltage regulation S_V, regulation coefficient γ, output resistance R_o, temperature coefficient S_T', 'Series feedback regulator: reference (R, D_Z set V_REF), error amplifier EA, pass transistor T and sampling divider R_1, R_2 form voltage-series negative feedback', 'Regulation: V_O↑ → V_F↑ → V_B↓ → V_O↓; with deep negative feedback V_F = V_REF and V_O = V_REF(1 + R_1/R_2)', 'Three-terminal regulators: 78xx positive, 79xx negative; adjustable LM317 (positive) and LM337 (negative), V_REF = 1.2 V', 'Fixed application: 78Lxx with C_1 = 0.33 μF, C_2 = 0.1 μF, C_3 = 10 μF and protection diode D; adjustable type uses external R_1, R_2'],
        ['品質指標：入力変動率 K_V、電圧調整率 S_V、安定化係数 γ、出力抵抗 R_o、温度係数 S_T', '直列帰還型：基準電圧（R、D_Z で V_REF）、誤差増幅器 EA、調整管 T、サンプリング R_1・R_2 が電圧直列負帰還を構成', '安定化：V_O↑ → V_F↑ → V_B↓ → V_O↓。深い負帰還で V_F = V_REF、V_O = V_REF(1 + R_1/R_2)', '三端子レギュレータ：78xx 正電圧、79xx 負電圧。可変式 LM317（正）、LM337（負）、V_REF = 1.2 V', '固定式応用：78Lxx に C_1 = 0.33 μF、C_2 = 0.1 μF、C_3 = 10 μF と保護ダイオード D。可変式は外部 R_1、R_2'],
        ['품질 지표: 입력 변동률 K_V, 전압 조정률 S_V, 안정화 계수 γ, 출력 저항 R_o, 온도 계수 S_T', '직렬 궤환형: 기준 전압(R, D_Z로 V_REF), 오차 증폭기 EA, 조정관 T, 샘플링 R_1·R_2가 전압 직렬 부궤환 구성', '안정화: V_O↑ → V_F↑ → V_B↓ → V_O↓; 깊은 부궤환에서 V_F = V_REF, V_O = V_REF(1 + R_1/R_2)', '3단자 레귤레이터: 78xx 양전압, 79xx 음전압; 가변형 LM317(양), LM337(음), V_REF = 1.2 V', '고정식 응용: 78Lxx에 C_1 = 0.33 μF, C_2 = 0.1 μF, C_3 = 10 μF와 보호 다이오드 D; 가변식은 외부 R_1, R_2 사용'],
      ),
    },
    {
      num: '11.3',
      title: loc('开关式稳压电路', 'Switching regulator circuits', 'スイッチング定電圧回路', '스위칭 정전압 회로'),
      points: locList(
        ['串联（降压）型 Buck：开关管 T 与负载串联，配二极管 D、LC 滤波和取样电路；控制与驱动含误差放大器、比较器、基准电压、三角波发生器', '脉宽调制 PWM：VO ≈ (ton/T)VI = qVI，q = ton/T 为占空比；ton 不变而改变 T（频率）为脉冲频率调制 PFM', '并联（升压）型 Boost：开关管 T 与负载并联，导通期间 L 储能、D 截止，截止期间 VI + vL 经 D 给负载供电，VO > VI', '带隔离变压器的直流变换型电源（推挽式自激变换）：T1、T2 与 Tr 原边构成振荡电路，副边整流滤波得多路直流', '应用：LM2576 系列降压式 DC/DC（7~40 V 输入，外接 L = 100 μH、CO = 1000 μF、续流管 MBR360）；自激推挽式开关电源'],
        ['Series (Buck): switch T in series with load, with diode D, LC filter and sampling; control/drive contains error amplifier, comparator, reference and triangle generator', 'PWM: V_O ≈ (t_on/T)V_I = qV_I with duty cycle q = t_on/T; varying T (frequency) at fixed t_on is pulse-frequency modulation (PFM)', 'Shunt (Boost): switch T in parallel with load; during on-time L stores energy and D is off; during off-time V_I + v_L feeds the load through D, so V_O > V_I', 'Isolated DC-DC converter (push-pull self-excited): T_1, T_2 and transformer Tr primary form the oscillator; secondary is rectified and filtered for multiple outputs', 'Applications: LM2576 step-down DC/DC (7~40 V input, external L = 100 μH, C_O = 1000 μF, freewheeling diode MBR360); self-excited push-pull switching supply'],
        ['直列（降圧）型 Buck：スイッチ T と負荷を直列に接続し、ダイオード D、LC 平滑、サンプリングを付加。制御・駆動は誤差増幅器・比較器・基準電圧・三角波発生器から成る', 'PWM：V_O ≈ (t_on/T)V_I = qV_I、q = t_on/T はデューティ比。t_on 一定で T（周波数）を変えるのが PFM', '並列（昇圧）型 Boost：スイッチ T と負荷を並列。オン期間は L に蓄積、D は遮断。オフ期間は V_I + v_L が D を通して負荷へ供給、V_O > V_I', '絶縁トランス付き DC-DC（プッシュプル自励）：T_1、T_2 と Tr 一次側で発振、二次側を整流平滑して複数電圧を得る', '応用：LM2576 シリーズ降圧 DC/DC（7~40 V 入力、L = 100 μH、C_O = 1000 μF、還流ダイオード MBR360）、自励プッシュプル電源'],
        ['직렬(강압)형 Buck: 스위치 T를 부하와 직렬 연결, 다이오드 D·LC 필터·샘플링 회로 구성; 제어·구동은 오차 증폭기, 비교기, 기준 전압, 삼각파 발생기', 'PWM: V_O ≈ (t_on/T)V_I = qV_I, q = t_on/T는 듀티비; t_on 고정 후 T(주파수) 변화는 PFM', '병렬(승압)형 Boost: 스위치 T를 부하와 병렬; 온 기간 L에 에너지 저장, D 차단. 오프 기간 V_I + v_L이 D를 통해 부하 공급, V_O > V_I', '절연 변압기 DC-DC(푸시풀 자려): T_1, T_2와 Tr 1차측으로 발진, 2차측 정류·평활로 다중 전압 출력', '응용: LM2576 계열 강압 DC/DC(7~40 V 입력, L = 100 μH, C_O = 1000 μF, 환류 다이오드 MBR360), 자려 푸시풀 스위칭 전원'],
      ),
    },
  ],
  figures: [
    {
      id: 'a11-block',
      title: loc('直流稳压电源组成与各级波形', 'DC power supply blocks and stage waveforms', '直流安定化電源の構成と各部波形', '직류 안정화 전원 구성과 각 단 파형'),
      tag: 'block',
      points: locList(
        ['电源变压器 Tr：把电网电压 v1（~220 V 50 Hz）降压为 v2', '整流电路：利用二极管单向导电性把交流变为脉动直流 vR', '滤波电路：滤除脉动，得到较平滑的 vF', '稳压电路：进一步消除纹波，提高输出电压的稳定性和带载能力'],
        ['Transformer Tr: steps the mains v_1 (~220 V, 50 Hz) down to v_2', 'Rectifier: diode unilateral conduction converts AC into pulsating DC v_R', 'Filter: removes pulsation to give a smoother v_F', 'Regulator: further suppresses ripple and improves output stability and load capability'],
        ['電源トランス Tr：商用電圧 v_1（~220 V 50 Hz）を v_2 に降圧', '整流回路：ダイオードの一方向導通で交流を脈動直流 v_R に変換', '平滑回路：脈動を除いて滑らかな v_F を得る', '安定化回路：リプルをさらに抑え、出力電圧の安定性と負荷能力を高める'],
        ['전원 변압기 Tr: 계통 전압 v_1(~220 V, 50 Hz)을 v_2로 강압', '정류 회로: 다이오드 단방향 전도로 교류를 맥동 직류 v_R로 변환', '평활 회로: 맥동을 제거해 매끄러운 v_F 생성', '안정화 회로: 리플을 더 억제하고 출력 전압 안정성과 부하 능력 향상'],
      ),
    },
    {
      id: 'a11-bridge',
      title: loc('单相桥式整流电路', 'Single-phase bridge rectifier', '単相ブリッジ整流回路', '단상 브리지 정류 회로'),
      tag: 'circuit',
      points: locList(
        ['Tr 副边电压 v2 = √2V2 sin ωt；v2 正半周 D1、D3 导通，负半周 D2、D4 导通', '负载得到单向脉动电压 vL，输出平均电压 VL = 0.9V2，负载电流 IL = 0.9V2/RL', '纹波系数 Kr = 0.483；每个二极管平均电流 ID = 0.5IL = 0.45V2/RL', '二极管承受的最大反向电压 VRM = √2V2'],
        ['Secondary voltage v_2 = √2V_2 sin ωt; D_1, D_3 conduct in the positive half-cycle and D_2, D_4 in the negative half', 'The load receives pulsating DC v_L with average V_L = 0.9V_2 and I_L = 0.9V_2/R_L', 'Ripple factor K_r = 0.483; average diode current I_D = 0.5I_L = 0.45V_2/R_L', 'Maximum reverse voltage across each diode V_RM = √2V_2'],
        ['Tr 二次電圧 v_2 = √2V_2 sin ωt。正半周期は D_1・D_3、負半周期は D_2・D_4 が導通', '負荷には一方向の脈動電圧 v_L が得られ、平均 V_L = 0.9V_2、I_L = 0.9V_2/R_L', 'リプル係数 K_r = 0.483、各ダイオードの平均電流 I_D = 0.5I_L = 0.45V_2/R_L', 'ダイオードの最大逆電圧 V_RM = √2V_2'],
        ['Tr 2차 전압 v_2 = √2V_2 sin ωt; 양의 반주기 D_1·D_3, 음의 반주기 D_2·D_4 도통', '부하에 단방향 맥동 전압 v_L이 얻어지며 평균 V_L = 0.9V_2, I_L = 0.9V_2/R_L', '리플 계수 K_r = 0.483; 각 다이오드 평균 전류 I_D = 0.5I_L = 0.45V_2/R_L', '다이오드 최대 역전압 V_RM = √2V_2'],
      ),
      formulas: [
        formula(String.raw`V_L=\frac{1}{\pi}\int_0^{\pi}\sqrt{2}V_2\sin\omega t\,d(\omega t)=\frac{2\sqrt{2}}{\pi}V_2\approx0.9V_2`, '输出平均电压', 'Average output voltage', '平均出力電圧', '평균 출력 전압'),
        formula(String.raw`I_L=\frac{V_L}{R_L}=\frac{0.9V_2}{R_L}`, '负载电流', 'Load current', '負荷電流', '부하 전류'),
        formula(String.raw`K_r=\frac{\sqrt{V_2^2-V_L^2}}{V_L}=0.483`, '纹波系数', 'Ripple factor', 'リプル係数', '리플 계수'),
        formula(String.raw`I_{D1}=I_{D3}=I_{D2}=I_{D4}=\frac{1}{2}I_L=0.45\frac{V_2}{R_L}`, '平均整流电流', 'Average diode current', '平均整流電流', '평균 정류 전류'),
        formula(String.raw`V_{RM}=\sqrt{2}V_2`, '最大反向电压', 'Maximum reverse voltage', '最大逆電圧', '최대 역전압'),
      ],
    },
    {
      id: 'a11-filter',
      title: loc('桥式整流电容滤波电路', 'Bridge rectifier with capacitor filter', 'ブリッジ整流コンデンサ平滑回路', '브리지 정류 커패시터 평활 회로'),
      tag: 'waveform',
      points: locList(
        ['电容 C 与负载 RL 并联；v2 经桥式整流后对 C 充电，二极管只在 v2 接近峰值时导通', '二极管导电角 θ < π，导通时充电电流瞬时值很大；RL 接入后 C 充电、放电交替，输出为带纹波的 vC = vL', 'τd = RLC 越大，电容放电越慢，VL 越高；VL 随负载电流 IL 增大而减小', '当 τd = RLC ≥ (3~5)T/2 时，VL ≈ (1.1~1.2)V2；R_L 未接入时 vC = √2V2'],
        ['C is in parallel with R_L; rectified v_2 charges C and the diodes conduct only near the v_2 peak', 'Diode conduction angle θ < π, with large instantaneous charging current; with R_L connected, C alternately charges and discharges, giving ripple v_C = v_L', 'Larger τ_d = R_L C slows the discharge and raises V_L; V_L decreases as load current I_L increases', 'For τ_d = R_L C ≥ (3~5)T/2, V_L ≈ (1.1~1.2)V_2; with R_L disconnected, v_C = √2V_2'],
        ['コンデンサ C を負荷 R_L と並列接続。整流後の v_2 で C を充電し、ダイオードは v_2 がピーク付近のときだけ導通', '導通角 θ < π で充電電流の瞬時値は大きい。R_L 接続後は C の充電・放電が交互に起こり、v_C = v_L にリプルが残る', 'τ_d = R_L C が大きいほど放電が緩やかで V_L が高い。負荷電流 I_L が増えると V_L は低下', 'τ_d = R_L C ≥ (3~5)T/2 のとき V_L ≈ (1.1~1.2)V_2。R_L 未接続なら v_C = √2V_2'],
        ['커패시터 C를 부하 R_L과 병렬 연결; 정류된 v_2로 C를 충전하며 다이오드는 v_2가 피크 근처일 때만 도통', '도통각 θ < π로 충전 전류 순간값이 큼; R_L 연결 후 C의 충방전이 교대로 일어나 v_C = v_L에 리플이 남음', 'τ_d = R_L C가 클수록 방전이 느려 V_L이 높음; 부하 전류 I_L이 증가하면 V_L 감소', 'τ_d = R_L C ≥ (3~5)T/2이면 V_L ≈ (1.1~1.2)V_2; R_L 미연결 시 v_C = √2V_2'],
      ),
      formulas: [
        formula(String.raw`v_2=\sqrt{2}V_2\sin\omega t,\qquad v_{C(\max)}=\sqrt{2}V_2`, '变压器副边电压', 'Secondary voltage', 'トランス二次電圧', '변압기 2차 전압'),
        formula(String.raw`\tau_d=R_LC\ge(3\sim5)\frac{T}{2}\ \Rightarrow\ V_L\approx(1.1\sim1.2)V_2`, '电容滤波输出', 'Capacitor-filter output', 'コンデンサ平滑出力', '커패시터 평활 출력'),
        formula(String.raw`\text{电阻负载（无滤波）：}V_L=0.9V_2`, '纯电阻负载基准', 'Resistive load reference', '純抵抗負荷基準', '순저항 부하 기준'),
      ],
    },
    {
      id: 'a11-series',
      title: loc('串联反馈式稳压电路', 'Series feedback linear regulator', '直列帰還型定電圧回路', '직렬 궤환형 정전압 회로'),
      tag: 'circuit',
      points: locList(
        ['组成：基准电压（R、DZ 提供 VREF）、误差放大电路 EA、调整管 T、取样电路 R1、R2', '将 VREF 看作输入，电路为电压串联负反馈；输入电压波动或负载电流变化都通过反馈调节 VB 稳定 VO', '稳压过程：VO↑ → VF↑ → VB↓ → VO↓；VO↓ → VF↓ → VB↑ → VO↑', '深度负反馈下由虚短、虚断：VF = VREF，输出电压只由 VREF 与 R1/R2 决定'],
        ['Parts: reference (R, D_Z give V_REF), error amplifier EA, pass transistor T, sampling divider R_1, R_2', 'With V_REF as input, the loop is voltage-series negative feedback; input or load changes adjust V_B to hold V_O', 'Regulation: V_O↑ → V_F↑ → V_B↓ → V_O↓; V_O↓ → V_F↓ → V_B↑ → V_O↑', 'With deep negative feedback (virtual short/open): V_F = V_REF, so the output depends only on V_REF and R_1/R_2'],
        ['構成：基準電圧（R、D_Z で V_REF）、誤差増幅器 EA、調整管 T、サンプリング R_1・R_2', 'V_REF を入力と見なすと電圧直列負帰還。入力変動や負荷変動に対し V_B を調整して V_O を安定化', '安定化：V_O↑ → V_F↑ → V_B↓ → V_O↓。V_O↓ → V_F↓ → V_B↑ → V_O↑', '深い負帰還では仮想短絡・仮想開放より V_F = V_REF。出力は V_REF と R_1/R_2 だけで決まる'],
        ['구성: 기준 전압(R, D_Z로 V_REF), 오차 증폭기 EA, 조정관 T, 샘플링 R_1·R_2', 'V_REF를 입력으로 보면 전압 직렬 부궤환; 입력 변동이나 부하 변화에 대해 V_B를 조절해 V_O 안정화', '안정화: V_O↑ → V_F↑ → V_B↓ → V_O↓; V_O↓ → V_F↓ → V_B↑ → V_O↑', '깊은 부궤환에서 가상 단락·개방으로 V_F = V_REF; 출력은 V_REF와 R_1/R_2로만 결정'],
      ),
      formulas: [
        formula(String.raw`V_F=V_{REF},\qquad \frac{V_F}{V_O}=\frac{R_2}{R_1+R_2}`, '取样与虚短', 'Sampling and virtual short', 'サンプリングと仮想短絡', '샘플링과 가상 단락'),
        formula(String.raw`V_O=V_{REF}\left(1+\frac{R_1}{R_2}\right)`, '输出电压', 'Output voltage', '出力電圧', '출력 전압'),
      ],
    },
    {
      id: 'a11-three',
      title: loc('三端集成稳压器：78Lxx 固定式与 LM317 可调式', 'Three-terminal regulators: 78Lxx fixed and LM317 adjustable', '三端子レギュレータ：78Lxx 固定式と LM317 可変式', '3단자 레귤레이터: 78Lxx 고정식과 LM317 가변식'),
      tag: 'circuit',
      points: locList(
        ['78xx 系列输出固定正电压，79xx 系列输出固定负电压；78Lxx 典型接法：1 脚输入、3 脚输出、2 脚接地', 'C1 = 0.33 μF 改善输入滤波，C2 = 0.1 μF、C3 = 10 μF 改善输出滤波与瞬态响应；D 跨接在输入输出间防止输入短路时输出电容反放电', '可调式 LM317（正电压）、LM337（负电压）：输出端与 adj 端之间 VREF = 1.2 V，外接 R1、R2 设定输出电压', '由于 Iadj ≪ I1，I2 ≈ I1 = VREF/R1，因此 VO 只由 VREF 和 R2/R1 决定'],
        ['78xx gives fixed positive output, 79xx fixed negative; 78Lxx hookup: pin 1 input, pin 3 output, pin 2 ground', 'C_1 = 0.33 μF improves input filtering, C_2 = 0.1 μF and C_3 = 10 μF improve output filtering and transient response; D across input/output prevents reverse discharge of C_O if the input shorts', 'Adjustable LM317 (positive) and LM337 (negative): V_REF = 1.2 V between output and adj; external R_1, R_2 set the output', 'Because I_adj ≪ I_1, I_2 ≈ I_1 = V_REF/R_1, so V_O depends only on V_REF and R_2/R_1'],
        ['78xx は固定正電圧、79xx は固定負電圧。78Lxx の標準接続：1 番ピン入力、3 番ピン出力、2 番ピン接地', 'C_1 = 0.33 μF は入力平滑、C_2 = 0.1 μF・C_3 = 10 μF は出力平滑と過渡応答を改善。D は入力短絡時の出力コンデンサ逆放電を防ぐ', '可変式 LM317（正）、LM337（負）：出力端と adj 端の間に V_REF = 1.2 V。外部 R_1、R_2 で出力を設定', 'I_adj ≪ I_1 より I_2 ≈ I_1 = V_REF/R_1。したがって V_O は V_REF と R_2/R_1 のみで決まる'],
        ['78xx는 고정 양전압, 79xx는 고정 음전압; 78Lxx 표준 결선: 1번 입력, 3번 출력, 2번 접지', 'C_1 = 0.33 μF는 입력 평활, C_2 = 0.1 μF·C_3 = 10 μF는 출력 평활과 과도 응답 개선; D는 입력 단락 시 출력 커패시터 역방전 방지', '가변형 LM317(양전압), LM337(음전압): 출력과 adj 사이 V_REF = 1.2 V, 외부 R_1·R_2로 출력 설정', 'I_adj ≪ I_1이므로 I_2 ≈ I_1 = V_REF/R_1; 따라서 V_O는 V_REF와 R_2/R_1로만 결정'],
      ),
      formulas: [
        formula(String.raw`V_O=V_{REF}+I_2R_2=V_{REF}+(I_1+I_{adj})R_2`, '可调式输出电压', 'Adjustable output voltage', '可変式出力電圧', '가변식 출력 전압'),
        formula(String.raw`I_{adj}\ll I_1:\quad V_O\approx V_{REF}+I_1R_2=V_{REF}\left(1+\frac{R_2}{R_1}\right)`, 'LM317 近似式', 'LM317 approximation', 'LM317 近似式', 'LM317 근사식'),
        formula(String.raw`V_{REF}=1.2\,\mathrm{V}`, '基准电压（相对于 adj 点）', 'Reference (relative to adj)', '基準電圧（adj 基準）', '기준 전압(adj 기준)'),
      ],
    },
    {
      id: 'a11-buck',
      title: loc('串联（降压）型开关稳压电路 Buck', 'Series (Buck) switching regulator', '直列（降圧）型スイッチング安定化回路 Buck', '직렬(강압)형 스위칭 안정화 회로 Buck'),
      tag: 'block',
      points: locList(
        ['主回路：开关管 T 与负载串联，二极管 D 续流，L、C 滤波，R1、R2 取样；控制与驱动含误差放大器 EA、比较器 C、基准电压、三角波发生器', '工作原理：vB 高电平 T 导通，vE ≈ VI − VCES，电感 L 储能；vB 低电平 T 截止，D 导通续流，vE = −VD', '输出电压平均值：VO = (ton/T)(VI − VCES) + (toff/T)(−VD) ≈ (ton/T)VI = qVI，q = ton/T 为占空比', '稳压过程：VI↑ 或 RL↑ → VO↑ → VF↑ → vA↓ → vB↓ → q↓（ton↓）→ VO↓', 'PWM 与 PFM：ton 不变而改变周期 T（频率）可调节 VO，称为脉冲频率调制 PFM；并联（升压）型 Boost 的 VO > VI'],
        ['Power stage: switch T in series with load, freewheeling diode D, L-C filter, sampling R_1, R_2; control/drive has error amplifier EA, comparator C, reference and triangle-wave generator', 'Operation: v_B high turns T on, v_E ≈ V_I − V_CES and L stores energy; v_B low turns T off, D conducts and v_E = −V_D', 'Average output: V_O = (t_on/T)(V_I − V_CES) + (t_off/T)(−V_D) ≈ (t_on/T)V_I = qV_I, with duty cycle q = t_on/T', 'Regulation: V_I↑ or R_L↑ → V_O↑ → V_F↑ → v_A↓ → v_B↓ → q↓ (t_on↓) → V_O↓', 'PWM and PFM: varying T (frequency) at fixed t_on also regulates V_O (pulse-frequency modulation PFM); the shunt Boost converter has V_O > V_I'],
        ['主回路：スイッチ T を負荷と直列、還流ダイオード D、L・C 平滑、R_1・R_2 サンプリング。制御・駆動は誤差増幅器 EA、比較器 C、基準電圧、三角波発生器', '動作：v_B 高で T オン、v_E ≈ V_I − V_CES、L に蓄積。v_B 低で T オフ、D が還流し v_E = −V_D', '平均出力：V_O = (t_on/T)(V_I − V_CES) + (t_off/T)(−V_D) ≈ (t_on/T)V_I = qV_I、q = t_on/T はデューティ比', '安定化：V_I↑ または R_L↑ → V_O↑ → V_F↑ → v_A↓ → v_B↓ → q↓（t_on↓）→ V_O↓', 'PWM と PFM：t_on 一定で周期 T（周波数）を変えても V_O を調整でき、これを PFM と呼ぶ。並列（昇圧）型 Boost は V_O > V_I'],
        ['주회로: 스위치 T를 부하와 직렬, 환류 다이오드 D, L·C 필터, R_1·R_2 샘플링; 제어·구동은 오차 증폭기 EA, 비교기 C, 기준 전압, 삼각파 발생기', '동작: v_B 고레벨 T 도통, v_E ≈ V_I − V_CES, L에 에너지 저장; v_B 저레벨 T 차단, D 환류, v_E = −V_D', '평균 출력: V_O = (t_on/T)(V_I − V_CES) + (t_off/T)(−V_D) ≈ (t_on/T)V_I = qV_I, q = t_on/T는 듀티비', '안정화: V_I↑ 또는 R_L↑ → V_O↑ → V_F↑ → v_A↓ → v_B↓ → q↓(t_on↓) → V_O↓', 'PWM과 PFM: t_on 고정 후 주기 T(주파수)를 바꿔도 V_O 조절 가능하며 이를 PFM이라 함; 병렬(승압)형 Boost는 V_O > V_I'],
      ),
      formulas: [
        formula(String.raw`V_O=\frac{t_{on}}{T}(V_I-V_{CES})+\frac{t_{off}}{T}(-V_D)\approx\frac{t_{on}}{T}V_I=qV_I`, 'Buck 输出电压平均值', 'Buck average output', 'Buck 平均出力', 'Buck 평균 출력'),
        formula(String.raw`q=\frac{t_{on}}{T}`, '占空比', 'Duty cycle', 'デューティ比', '듀티비'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`V_L=\frac{2\sqrt{2}}{\pi}V_2\approx0.9V_2`, '桥式整流输出', 'Bridge rectifier output', 'ブリッジ整流出力', '브리지 정류 출력'),
    formula(String.raw`I_L=\frac{0.9V_2}{R_L},\qquad K_r=0.483`, '负载电流与纹波系数', 'Load current and ripple factor', '負荷電流とリプル係数', '부하 전류와 리플 계수'),
    formula(String.raw`I_D=0.45\frac{V_2}{R_L},\qquad V_{RM}=\sqrt{2}V_2`, '二极管电流与反压', 'Diode current and reverse voltage', 'ダイオード電流と逆電圧', '다이오드 전류와 역전압'),
    formula(String.raw`\tau_d=R_LC\ge(3\sim5)\frac{T}{2}\ \Rightarrow\ V_L\approx(1.1\sim1.2)V_2`, '电容滤波', 'Capacitor filter', 'コンデンサ平滑', '커패시터 평활'),
    formula(String.raw`\Delta V_O=K_V\Delta V_I+R_o\Delta I_O+S_T\Delta T`, '输出电压变化量', 'Output voltage change', '出力電圧変化量', '출력 전압 변화량'),
    formula(String.raw`S_V=\frac{\Delta V_O/V_O}{\Delta V_I}\times100\%,\quad \gamma=\frac{\Delta V_O/V_O}{\Delta V_I/V_I}`, '电压调整率与稳压系数', 'Voltage regulation and coefficient', '電圧調整率と安定化係数', '전압 조정률과 안정화 계수'),
    formula(String.raw`V_O=V_{REF}\left(1+\frac{R_1}{R_2}\right)`, '串联反馈式稳压电路', 'Series feedback regulator', '直列帰還型定電圧回路', '직렬 궤환형 정전압 회로'),
    formula(String.raw`V_O\approx V_{REF}\left(1+\frac{R_2}{R_1}\right),\quad V_{REF}=1.2\,\mathrm{V}`, 'LM317 / LM337 可调式', 'LM317 / LM337 adjustable', 'LM317 / LM337 可変式', 'LM317 / LM337 가변식'),
    formula(String.raw`V_O\approx\frac{t_{on}}{T}V_I=qV_I`, 'Buck 开关稳压', 'Buck switching regulator', 'Buck スイッチング安定化', 'Buck 스위칭 안정화'),
  ],
  examples: [
    {
      title: loc('桥式整流电路指标计算', 'Bridge rectifier metrics', 'ブリッジ整流回路の指標計算', '브리지 정류 회로 지표 계산'),
      problem: loc(
        '单相桥式整流电路，变压器副边电压有效值 V2 = 20 V，负载 RL = 18 Ω。求 VL、IL、二极管平均电流和最大反向电压。',
        'A single-phase bridge rectifier has secondary RMS voltage V_2 = 20 V and load R_L = 18 Ω. Find V_L, I_L, average diode current and maximum reverse voltage.',
        '単相ブリッジ整流回路で二次電圧実効値 V_2 = 20 V、負荷 R_L = 18 Ω。V_L、I_L、ダイオード平均電流、最大逆電圧を求めよ。',
        '단상 브리지 정류 회로에서 2차 전압 실효값 V_2 = 20 V, 부하 R_L = 18 Ω. V_L, I_L, 다이오드 평균 전류, 최대 역전압을 구하라.',
      ),
      steps: [
        {
          text: loc('输出平均电压由 0.9V2 得到。', 'The average output follows 0.9V_2.', '平均出力電圧は 0.9V_2 より求めます。', '평균 출력 전압은 0.9V_2로 구합니다.'),
          tex: String.raw`V_L=0.9V_2=0.9\times20=18\,\mathrm{V}`,
        },
        {
          text: loc('负载电流与每个二极管的平均电流。', 'Load current and average current per diode.', '負荷電流と各ダイオードの平均電流です。', '부하 전류와 각 다이오드 평균 전류입니다.'),
          tex: String.raw`I_L=\frac{V_L}{R_L}=\frac{18}{18}=1\,\mathrm{A},\qquad I_D=\frac{1}{2}I_L=0.5\,\mathrm{A}`,
        },
        {
          text: loc('最大反向电压为副边电压峰值；纹波系数等于 0.483。', 'Maximum reverse voltage equals the secondary peak; the ripple factor is 0.483.', '最大逆電圧は二次電圧のピーク、リプル係数は 0.483 です。', '최대 역전압은 2차 전압 피크이며 리플 계수는 0.483입니다.'),
          tex: String.raw`V_{RM}=\sqrt{2}V_2=\sqrt{2}\times20\approx28.3\,\mathrm{V},\qquad K_r=0.483`,
        },
      ],
      answerTex: String.raw`V_L=18\,\mathrm{V},\quad I_L=1\,\mathrm{A},\quad I_D=0.5\,\mathrm{A},\quad V_{RM}\approx28.3\,\mathrm{V}`,
    },
    {
      title: loc('串联反馈式稳压电路输出电压', 'Output of a series feedback regulator', '直列帰還型定電圧回路の出力電圧', '직렬 궤환형 정전압 회로의 출력 전압'),
      problem: loc(
        '串联反馈式稳压电路中 VREF = 2.5 V，取样电阻 R1 = 10 kΩ、R2 = 10 kΩ。求 VF 与输出电压 VO。',
        'In a series feedback regulator V_REF = 2.5 V with sampling resistors R_1 = 10 kΩ and R_2 = 10 kΩ. Find V_F and V_O.',
        '直列帰還型定電圧回路で V_REF = 2.5 V、サンプリング抵抗 R_1 = 10 kΩ、R_2 = 10 kΩ。V_F と V_O を求めよ。',
        '직렬 궤환형 정전압 회로에서 V_REF = 2.5 V, 샘플링 저항 R_1 = 10 kΩ, R_2 = 10 kΩ. V_F와 V_O를 구하라.',
      ),
      steps: [
        {
          text: loc('深度负反馈且运放线性工作，由虚短得取样电压等于基准电压。', 'With deep negative feedback and a linear op-amp, the virtual short makes the sampled voltage equal V_REF.', '深い負帰還で演算増幅器が線形動作するとき、仮想短絡よりサンプリング電圧は基準電圧に等しくなります。', '깊은 부궤환과 연산증폭기 선형 동작에서 가상 단락으로 샘플링 전압이 기준 전압과 같아집니다.'),
          tex: String.raw`V_F=V_{REF}=2.5\,\mathrm{V}`,
        },
        {
          text: loc('由取样比 R2/(R1 + R2) 与 VF = VREF 解出输出电压。', 'Solve for V_O from the divider ratio R_2/(R_1 + R_2) and V_F = V_REF.', '分圧比 R_2/(R_1 + R_2) と V_F = V_REF より出力電圧を解きます。', '분압비 R_2/(R_1 + R_2)와 V_F = V_REF로 출력 전압을 풉니다.'),
          tex: String.raw`V_O=V_{REF}\left(1+\frac{R_1}{R_2}\right)=2.5\times\left(1+\frac{10}{10}\right)=5\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`V_F=2.5\,\mathrm{V},\qquad V_O=5\,\mathrm{V}`,
    },
    {
      title: loc('LM317 可调式稳压器输出', 'LM317 adjustable regulator output', 'LM317 可変式レギュレータの出力', 'LM317 가변형 레귤레이터 출력'),
      problem: loc(
        'LM317 外接 R1 = 240 Ω、R2 = 720 Ω，VREF = 1.2 V，Iadj 忽略不计。求 I1 与输出电压 VO。',
        'An LM317 uses R_1 = 240 Ω and R_2 = 720 Ω with V_REF = 1.2 V; neglect I_adj. Find I_1 and V_O.',
        'LM317 に R_1 = 240 Ω、R_2 = 720 Ω を接続し、V_REF = 1.2 V、I_adj は無視。I_1 と V_O を求めよ。',
        'LM317에 R_1 = 240 Ω, R_2 = 720 Ω를 연결하고 V_REF = 1.2 V, I_adj 무시. I_1과 V_O를 구하라.',
      ),
      steps: [
        {
          text: loc('基准电压 1.2 V 加在 R1 两端，求出 I1。', 'The 1.2 V reference appears across R_1, giving I_1.', '基準電圧 1.2 V が R_1 両端に加わるので I_1 を求めます。', '기준 전압 1.2 V가 R_1 양단에 걸리므로 I_1을 구합니다.'),
          tex: String.raw`I_1=\frac{V_{REF}}{R_1}=\frac{1.2}{240}=5\,\mathrm{mA}`,
        },
        {
          text: loc('Iadj ≪ I1，忽略 Iadj 后由 VREF(1 + R2/R1) 求输出。', 'Since I_adj ≪ I_1, neglect I_adj and use V_REF(1 + R_2/R_1).', 'I_adj ≪ I_1 より I_adj を無視し、V_REF(1 + R_2/R_1) で出力を求めます。', 'I_adj ≪ I_1이므로 I_adj를 무시하고 V_REF(1 + R_2/R_1)로 출력을 구합니다.'),
          tex: String.raw`V_O\approx V_{REF}\left(1+\frac{R_2}{R_1}\right)=1.2\times\left(1+\frac{720}{240}\right)=4.8\,\mathrm{V}`,
        },
      ],
      answerTex: String.raw`I_1=5\,\mathrm{mA},\qquad V_O=4.8\,\mathrm{V}`,
    },
  ],
};

export default lecture;
