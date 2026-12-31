import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-5',
  focus: loc(
    '以电流控制器件 BJT 为核心：从载流子传输与电流分配出发，用图解法与 H 参数小信号模型分析共射放大电路，并比较共射、共集、共基三种组态。',
    'Centered on the current-controlled BJT: from carrier transport and current distribution, use graphical analysis and the h-parameter small-signal model to analyze the common-emitter amplifier, then compare common-emitter, common-collector, and common-base configurations.',
    '電流制御素子 BJT を中心に、キャリア輸送と電流配分から出発し、図解法と H パラメータ小信号モデルで共射増幅回路を解析し、共射・共集・共基の 3 組態を比較します。',
    '전류 제어 소자 BJT를 중심으로, 캐리어 수송과 전류 분배에서 출발해 도해법과 H 파라미터 소신호 모델로 공통 이미터 증폭 회로를 해석하고 공통 이미터·공통 컬렉터·공통 베이스 세 가지 접속을 비교합니다.',
  ),
  outline: [
    {
      num: '5.1',
      title: loc('BJT 及其特性', 'BJT and its characteristics', 'BJT とその特性', 'BJT와 그 특성'),
      points: locList(
        ['5.1.1 结构：NPN 与 PNP 两种类型；发射区掺杂最高、基区很薄、集电区面积大', '5.1.2 放大条件：发射结正偏、集电结反偏；$I_E=I_B+I_C$，$I_C=\\beta I_B$，$\\alpha=I_{CN}/I_E\\approx I_C/I_E$', '5.1.3 特性曲线：输入 $i_B=f(v_{BE})|_{v_{CE}=const}$，输出 $i_C=f(v_{CE})|_{i_B=const}$，分饱和区、放大区、截止区', '5.1.4 主要参数：$\\beta,\\alpha,I_{CBO},I_{CEO}=(1+\\beta)I_{CBO},I_{CM},P_{CM},V_{(BR)CBO},V_{(BR)CEO},V_{(BR)EBO}$；温度升高 $I_{CBO}$ 每 10℃ 约增倍、$\\beta$ 每 1℃ 增 0.5%~1%'],
        ['5.1.1 Structure: NPN and PNP; heavily doped emitter, very thin base, large-area collector', '5.1.2 Amplification: emitter junction forward-biased, collector junction reverse-biased; $I_E=I_B+I_C$, $I_C=\\beta I_B$, $\\alpha=I_{CN}/I_E\\approx I_C/I_E$', '5.1.3 Curves: input $i_B=f(v_{BE})|_{v_{CE}=const}$, output $i_C=f(v_{CE})|_{i_B=const}$ with saturation, active, and cutoff regions', '5.1.4 Parameters: $\\beta,\\alpha,I_{CBO},I_{CEO}=(1+\\beta)I_{CBO},I_{CM},P_{CM},V_{(BR)CBO},V_{(BR)CEO},V_{(BR)EBO}$; $I_{CBO}$ doubles per +10℃, $\\beta$ grows 0.5%~1% per +1℃'],
        ['5.1.1 構造：NPN 形と PNP 形。エミッタ領域は高ドープ、ベース領域は薄く、コレクタ領域は面積大', '5.1.2 増幅条件：エミッタ接合順バイアス、コレクタ接合逆バイアス。$I_E=I_B+I_C$、$I_C=\\beta I_B$、$\\alpha=I_{CN}/I_E\\approx I_C/I_E$', '5.1.3 特性：入力 $i_B=f(v_{BE})|_{v_{CE}=const}$、出力 $i_C=f(v_{CE})|_{i_B=const}$。飽和区・増幅区・遮断区', '5.1.4 主なパラメータ：$\\beta,\\alpha,I_{CBO},I_{CEO}=(1+\\beta)I_{CBO},I_{CM},P_{CM},V_{(BR)CBO},V_{(BR)CEO},V_{(BR)EBO}$。温度 +10℃ で $I_{CBO}$ 約 2 倍、+1℃ で $\\beta$ 0.5%~1% 増'],
        ['5.1.1 구조: NPN형과 PNP형. 이미터 영역은 고농도 도핑, 베이스는 얇고, 컬렉터는 면적이 큼', '5.1.2 증폭 조건: 이미터 접합 순방향, 컬렉터 접합 역방향. $I_E=I_B+I_C$, $I_C=\\beta I_B$, $\\alpha=I_{CN}/I_E\\approx I_C/I_E$', '5.1.3 특성 곡선: 입력 $i_B=f(v_{BE})|_{v_{CE}=const}$, 출력 $i_C=f(v_{CE})|_{i_B=const}$, 포화·활성·차단 영역', '5.1.4 주요 파라미터: $\\beta,\\alpha,I_{CBO},I_{CEO}=(1+\\beta)I_{CBO},I_{CM},P_{CM},V_{(BR)CBO},V_{(BR)CEO},V_{(BR)EBO}$. 온도 +10℃에 $I_{CBO}$ 약 2배, +1℃에 $\\beta$ 0.5%~1% 증가'],
      ),
    },
    {
      num: '5.2',
      title: loc('基本共射极放大电路', 'Basic common-emitter amplifier', '基本共射増幅回路', '기본 공통 이미터 증폭 회로'),
      points: locList(
        ['静态（$v_i=0$）：Q 点记为 $I_{BQ},I_{CQ},V_{CEQ}$；$I_{BQ}=(V_{BB}-V_{BEQ})/R_b$，$I_{CQ}=\\beta I_{BQ}$，$V_{CEQ}=V_{CC}-I_{CQ}R_c$', '动态（$v_i\\ne0$）：各极电流、电压在静态值上叠加交流量', '直流通路：耦合电容开路；交流通路：直流电压源短路、耦合电容短路', '偏置形式：基极固定式、基极分压式、双电源、电流源；耦合方式：直接耦合、阻容耦合'],
        ['Static ($v_i=0$): Q point $I_{BQ},I_{CQ},V_{CEQ}$; $I_{BQ}=(V_{BB}-V_{BEQ})/R_b$, $I_{CQ}=\\beta I_{BQ}$, $V_{CEQ}=V_{CC}-I_{CQ}R_c$', 'Dynamic ($v_i\\ne0$): currents and voltages swing about their quiescent values', 'DC path: coupling capacitors open; AC path: DC voltage sources shorted, coupling capacitors shorted', 'Bias forms: fixed base, base divider, dual supply, current source; coupling: direct and RC coupling'],
        ['静特性（$v_i=0$）：Q 点 $I_{BQ},I_{CQ},V_{CEQ}$。$I_{BQ}=(V_{BB}-V_{BEQ})/R_b$、$I_{CQ}=\\beta I_{BQ}$、$V_{CEQ}=V_{CC}-I_{CQ}R_c$', '動特性（$v_i\\ne0$）：各極の電流・電圧が静的値に交流分を重ねたもの', '直流通路：結合コンデンサ開放。交流通路：直流電源短絡、結合コンデンサ短絡', 'バイアス：ベース固定式・ベース分圧式・双電源・電流源。結合：直接結合・CR 結合'],
        ['정적($v_i=0$): Q점 $I_{BQ},I_{CQ},V_{CEQ}$. $I_{BQ}=(V_{BB}-V_{BEQ})/R_b$, $I_{CQ}=\\beta I_{BQ}$, $V_{CEQ}=V_{CC}-I_{CQ}R_c$', '동적($v_i\\ne0$): 각 전극 전류·전압이 정적값 위에 교류 성분이 더해짐', '직류 경로: 결합 커패시터 개방. 교류 경로: 직류 전원 단락, 결합 커패시터 단락', '바이어스: 베이스 고정·베이스 분압·이중 전원·전류원. 결합: 직접 결합·RC 결합'],
      ),
    },
    {
      num: '5.3',
      title: loc('BJT 放大电路的分析方法', 'Analysis methods for BJT amplifiers', 'BJT 増幅回路の解析法', 'BJT 증폭 회로의 해석 방법'),
      points: locList(
        ['5.3.1 图解分析：直流负载线 $v_{CE}=V_{CC}-i_C R_c$ 定 Q 点；交流负载线过 Q 点、斜率 $-1/(R_c\\|R_L)$', 'Q 点太低易截止失真，Q 点太高易饱和失真', '5.3.2 小信号模型：$v_{be}=h_{ie}i_b+h_{re}v_{ce}$，$i_c=h_{fe}i_b+h_{oe}v_{ce}$；忽略 $h_{re},h_{oe}$ 得 $r_{be}=h_{ie}$、$\\beta=h_{fe}$ 简化模型', '$r_{be}\\approx200\\,\\Omega+(1+\\beta)26\\,\\mathrm{mV}/I_{EQ}(\\mathrm{mA})$；基本共射 $A_v=-\\beta(R_c\\|R_L)/r_{be}$，$R_i=R_b\\|r_{be}$，$R_o=R_c$'],
        ['5.3.1 Graphical analysis: DC load line $v_{CE}=V_{CC}-i_C R_c$ fixes Q; AC load line passes through Q with slope $-1/(R_c\\|R_L)$', 'Too low a Q causes cutoff distortion; too high a Q causes saturation distortion', '5.3.2 Small-signal model: $v_{be}=h_{ie}i_b+h_{re}v_{ce}$, $i_c=h_{fe}i_b+h_{oe}v_{ce}$; ignoring $h_{re},h_{oe}$ gives $r_{be}=h_{ie}$, $\\beta=h_{fe}$', '$r_{be}\\approx200\\,\\Omega+(1+\\beta)26\\,\\mathrm{mV}/I_{EQ}(\\mathrm{mA})$; basic CE: $A_v=-\\beta(R_c\\|R_L)/r_{be}$, $R_i=R_b\\|r_{be}$, $R_o=R_c$'],
        ['5.3.1 図解解析：直流負荷線 $v_{CE}=V_{CC}-i_C R_c$ で Q 点を決める。交流負荷線は Q 点を通り傾き $-1/(R_c\\|R_L)$', 'Q 点が低いと遮断ひずみ、高いと飽和ひずみ', '5.3.2 小信号モデル：$v_{be}=h_{ie}i_b+h_{re}v_{ce}$、$i_c=h_{fe}i_b+h_{oe}v_{ce}$。$h_{re},h_{oe}$ を無視すると $r_{be}=h_{ie}$、$\\beta=h_{fe}$', '$r_{be}\\approx200\\,\\Omega+(1+\\beta)26\\,\\mathrm{mV}/I_{EQ}(\\mathrm{mA})$。基本共射：$A_v=-\\beta(R_c\\|R_L)/r_{be}$、$R_i=R_b\\|r_{be}$、$R_o=R_c$'],
        ['5.3.1 도해 해석: 직류 부하선 $v_{CE}=V_{CC}-i_C R_c$로 Q점 결정. 교류 부하선은 Q점을 지나고 기울기 $-1/(R_c\\|R_L)$', 'Q점이 낮으면 차단 왜곡, 높으면 포화 왜곡', '5.3.2 소신호 모델: $v_{be}=h_{ie}i_b+h_{re}v_{ce}$, $i_c=h_{fe}i_b+h_{oe}v_{ce}$. $h_{re},h_{oe}$ 무시하면 $r_{be}=h_{ie}$, $\\beta=h_{fe}$', '$r_{be}\\approx200\\,\\Omega+(1+\\beta)26\\,\\mathrm{mV}/I_{EQ}(\\mathrm{mA})$. 기본 공통 이미터: $A_v=-\\beta(R_c\\|R_L)/r_{be}$, $R_i=R_b\\|r_{be}$, $R_o=R_c$'],
      ),
    },
    {
      num: '5.4',
      title: loc('静态工作点的稳定', 'Stabilizing the quiescent point', '静的動作点の安定化', '정적 동작점의 안정화'),
      points: locList(
        ['温度升高使 $I_{CBO},I_{CEO},\\beta,\\alpha$ 增大、$V_{BE}$ 减小，导致 $I_{CQ}$ 增大', '分压式射极偏置：$I_1\\gg I_{BQ}$、$V_B\\gg V_{BEQ}$ 时 $V_B\\approx\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$ 与温度无关；一般取 $I_1=(5\\sim10)I_{BQ}$，$V_B=3\\sim5\\,\\mathrm{V}$', '稳定原理：$T\\uparrow\\to I_{CQ}\\uparrow\\to I_{EQ}\\uparrow\\to V_E\\uparrow$（$V_B$ 不变）$\\to V_{BE}\\downarrow\\to I_{BQ}\\downarrow\\to I_{CQ}\\downarrow$；$R_e$ 越大反馈控制越强', '该电路 $R_e$ 未并旁路电容，$A_v=-\\beta(R_c\\|R_L)/[r_{be}+(1+\\beta)R_e]$，$R_i=R_{b1}\\|R_{b2}\\|[r_{be}+(1+\\beta)R_e]$，$R_o=R_c\\|R_o\'\\approx R_c$'],
        ['Rising temperature raises $I_{CBO},I_{CEO},\\beta,\\alpha$ and lowers $V_{BE}$, so $I_{CQ}$ tends to rise', 'Voltage-divider emitter bias: with $I_1\\gg I_{BQ}$ and $V_B\\gg V_{BEQ}$, $V_B\\approx\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$ is temperature-independent; usually $I_1=(5\\sim10)I_{BQ}$, $V_B=3\\sim5\\,\\mathrm{V}$', 'Stabilizing loop: $T\\uparrow\\to I_{CQ}\\uparrow\\to I_{EQ}\\uparrow\\to V_E\\uparrow$ ($V_B$ fixed) $\\to V_{BE}\\downarrow\\to I_{BQ}\\downarrow\\to I_{CQ}\\downarrow$; larger $R_e$ strengthens the feedback', 'Here $R_e$ has no bypass capacitor, so $A_v=-\\beta(R_c\\|R_L)/[r_{be}+(1+\\beta)R_e]$, $R_i=R_{b1}\\|R_{b2}\\|[r_{be}+(1+\\beta)R_e]$, $R_o=R_c\\|R_o\'\\approx R_c$'],
        ['温度上昇で $I_{CBO},I_{CEO},\\beta,\\alpha$ が増え $V_{BE}$ が下がり、$I_{CQ}$ が増える', '分圧式エミッタバイアス：$I_1\\gg I_{BQ}$、$V_B\\gg V_{BEQ}$ のとき $V_B\\approx\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$ は温度に無関係。通常 $I_1=(5\\sim10)I_{BQ}$、$V_B=3\\sim5\\,\\mathrm{V}$', '安定化：$T\\uparrow\\to I_{CQ}\\uparrow\\to I_{EQ}\\uparrow\\to V_E\\uparrow$（$V_B$ 一定）$\\to V_{BE}\\downarrow\\to I_{BQ}\\downarrow\\to I_{CQ}\\downarrow$。$R_e$ が大きいほど帰還制御が強い', 'この回路では $R_e$ にバイパスコンデンサがないので、$A_v=-\\beta(R_c\\|R_L)/[r_{be}+(1+\\beta)R_e]$、$R_i=R_{b1}\\|R_{b2}\\|[r_{be}+(1+\\beta)R_e]$、$R_o=R_c\\|R_o\'\\approx R_c$'],
        ['온도 상승으로 $I_{CBO},I_{CEO},\\beta,\\alpha$ 증가, $V_{BE}$ 감소 → $I_{CQ}$ 증가', '분압식 이미터 바이어스: $I_1\\gg I_{BQ}$, $V_B\\gg V_{BEQ}$이면 $V_B\\approx\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$는 온도와 무관. 보통 $I_1=(5\\sim10)I_{BQ}$, $V_B=3\\sim5\\,\\mathrm{V}$', '안정화: $T\\uparrow\\to I_{CQ}\\uparrow\\to I_{EQ}\\uparrow\\to V_E\\uparrow$($V_B$ 일정)$\\to V_{BE}\\downarrow\\to I_{BQ}\\downarrow\\to I_{CQ}\\downarrow$. $R_e$가 클수록 궤환 제어가 강함', '이 회로는 $R_e$에 바이패스 커패시터가 없으므로 $A_v=-\\beta(R_c\\|R_L)/[r_{be}+(1+\\beta)R_e]$, $R_i=R_{b1}\\|R_{b2}\\|[r_{be}+(1+\\beta)R_e]$, $R_o=R_c\\|R_o\'\\approx R_c$'],
      ),
    },
    {
      num: '5.5',
      title: loc('共集电极与共基极放大电路', 'Common-collector and common-base amplifiers', '共集電極・共基極増幅回路', '공통 컬렉터·공통 베이스 증폭 회로'),
      points: locList(
        ['判别：基极输入、集电极输出为共射；基极输入、发射极输出为共集（射极输出器）；发射极输入、集电极输出为共基', '共集：$A_v\\approx1$（同相），$R_i=R_b\\|[r_{be}+(1+\\beta)R_L\']$ 大，$R_o=R_e\\|\\frac{R_s\'+r_{be}}{1+\\beta}$ 小，用于输入级、输出级或缓冲级', '共基：$A_v=\\frac{\\beta R_L\'}{r_{be}}$（同相），$R_i=R_e\\|\\frac{r_{be}}{1+\\beta}\\approx\\frac{r_{be}}{1+\\beta}$，$R_o\\approx R_c$，高频特性好，用于高频或宽频带低输入阻抗场合', '共射：电压、电流增益均大于 1，$R_i$ 居中，作多级放大电路的中间级'],
        ['Identify: base in / collector out = CE; base in / emitter out = CC (emitter follower); emitter in / collector out = CB', 'CC: $A_v\\approx1$ (in phase), large $R_i=R_b\\|[r_{be}+(1+\\beta)R_L\']$, small $R_o=R_e\\|\\frac{R_s\'+r_{be}}{1+\\beta}$; used as input, output, or buffer stage', 'CB: $A_v=\\frac{\\beta R_L\'}{r_{be}}$ (in phase), $R_i=R_e\\|\\frac{r_{be}}{1+\\beta}\\approx\\frac{r_{be}}{1+\\beta}$, $R_o\\approx R_c$; good high-frequency response, used in high-frequency or wideband low-input-impedance stages', 'CE: both voltage and current gain exceed 1, medium $R_i$; used as the intermediate stage of multistage amplifiers'],
        ['判別：ベース入力・コレクタ出力が共射、ベース入力・エミッタ出力が共集（エミッタフォロワ）、エミッタ入力・コレクタ出力が共基', '共集：$A_v\\approx1$（同相）、$R_i=R_b\\|[r_{be}+(1+\\beta)R_L\']$ 大、$R_o=R_e\\|\\frac{R_s\'+r_{be}}{1+\\beta}$ 小。入力段・出力段・バッファに使用', '共基：$A_v=\\frac{\\beta R_L\'}{r_{be}}$（同相）、$R_i=R_e\\|\\frac{r_{be}}{1+\\beta}\\approx\\frac{r_{be}}{1+\\beta}$、$R_o\\approx R_c$。高周波特性が良く高周波・広帯域低入力抵抗の用途', '共射：電圧・電流利得とも 1 超、$R_i$ は中程度。多段増幅回路の中間段に使用'],
        ['판별: 베이스 입력·컬렉터 출력 = 공통 이미터, 베이스 입력·이미터 출력 = 공통 컬렉터(이미터 팔로워), 이미터 입력·컬렉터 출력 = 공통 베이스', '공통 컬렉터: $A_v\\approx1$(동상), $R_i=R_b\\|[r_{be}+(1+\\beta)R_L\']$ 큼, $R_o=R_e\\|\\frac{R_s\'+r_{be}}{1+\\beta}$ 작음. 입력단·출력단·완충단에 사용', '공통 베이스: $A_v=\\frac{\\beta R_L\'}{r_{be}}$(동상), $R_i=R_e\\|\\frac{r_{be}}{1+\\beta}\\approx\\frac{r_{be}}{1+\\beta}$, $R_o\\approx R_c$. 고주파 특성 양호, 고주파·광대역 저입력 임피던스 용도', '공통 이미터: 전압·전류 이득 모두 1 초과, $R_i$ 중간, 다단 증폭기의 중간단에 사용'],
      ),
    },
    {
      num: '5.6',
      title: loc('FET 与 BJT 放大电路的比较', 'FET versus BJT amplifiers', 'FET と BJT 増幅回路の比較', 'FET와 BJT 증폭 회로의 비교'),
      points: locList(
        ['电极对应：栅极 g ↔ 基极 b，源极 s ↔ 发射极 e，漏极 d ↔ 集电极 c', 'BJT 由 $v_{BE}$ 控制 $i_C$，$i_C$ 与 $v_{BE}$ 为指数关系，跨导较大；MOS 管由 $v_{GS}$ 控制 $i_D$，平方律关系', 'BJT 的 $g_m$ 仅与 $I_{CQ}$ 有关，MOS 管 $g_m$ 还与宽长比 $W/L$ 有关；BJT 的 $r_o$ 通常比 MOS 管大'],
        ['Terminal correspondence: gate g ↔ base b, source s ↔ emitter e, drain d ↔ collector c', 'BJT: $v_{BE}$ controls $i_C$ with an exponential relation and larger transconductance; MOS: $v_{GS}$ controls $i_D$ with a square law', 'BJT $g_m$ depends only on $I_{CQ}$ while MOS $g_m$ also depends on $W/L$; BJT $r_o$ is usually larger than MOS $r_o$'],
        ['電極対応：ゲート g ↔ ベース b、ソース s ↔ エミッタ e、ドレイン d ↔ コレクタ c', 'BJT は $v_{BE}$ で $i_C$ を制御し指数関係、相互コンダクタンス大。MOS は $v_{GS}$ で $i_D$ を制御し 2 乗則', 'BJT の $g_m$ は $I_{CQ}$ のみに依存、MOS の $g_m$ は $W/L$ にも依存。BJT の $r_o$ は通常 MOS より大'],
        ['전극 대응: 게이트 g ↔ 베이스 b, 소스 s ↔ 이미터 e, 드레인 d ↔ 컬렉터 c', 'BJT는 $v_{BE}$로 $i_C$를 제어하며 지수 관계, 상호컨덕턴스 큼. MOS는 $v_{GS}$로 $i_D$를 제어하며 제곱 법칙', 'BJT $g_m$은 $I_{CQ}$에만 의존, MOS $g_m$은 $W/L$에도 의존. BJT $r_o$는 보통 MOS보다 큼'],
      ),
    },
    {
      num: '5.7',
      title: loc('多级放大电路', 'Multistage amplifiers', '多段増幅回路', '다단 증폭 회로'),
      points: locList(
        ['共射–共基：$A_v=A_{v1}A_{v2}=-\\frac{\\beta_1(R_{c2}\\|R_L)}{r_{be1}}$（$\\beta_2\\gg1$），$R_i=R_{b11}\\|R_{b21}\\|r_{be1}$，$R_o\\approx R_{c2}$', '共集–共集：$T_1,T_2$ 组成复合管，$\\beta\\approx\\beta_1\\beta_2$，$r_{be}=r_{be1}+(1+\\beta_1)r_{be2}$；$A_v=\\frac{(1+\\beta)R_L\'}{r_{be}+(1+\\beta)R_L\'}$', '共源–共基：$g_{m1}v_{gs}=i_b+\\beta i_b\\approx\\beta i_b$，$v_o=-\\beta i_b R_L\'\\approx-g_{m1}v_{gs}R_L\'$，$A_v=-g_{m1}R_L\'$', '组合放大电路总电压增益等于各级电压增益乘积；前级输出电压是后级输入电压，后级输入电阻是前级负载电阻'],
        ['CE–CB: $A_v=A_{v1}A_{v2}=-\\frac{\\beta_1(R_{c2}\\|R_L)}{r_{be1}}$ ($\\beta_2\\gg1$), $R_i=R_{b11}\\|R_{b21}\\|r_{be1}$, $R_o\\approx R_{c2}$', 'CC–CC: $T_1,T_2$ form a compound transistor with $\\beta\\approx\\beta_1\\beta_2$, $r_{be}=r_{be1}+(1+\\beta_1)r_{be2}$; $A_v=\\frac{(1+\\beta)R_L\'}{r_{be}+(1+\\beta)R_L\'}$', 'CS–CB: $g_{m1}v_{gs}=i_b+\\beta i_b\\approx\\beta i_b$, $v_o=-\\beta i_b R_L\'\\approx-g_{m1}v_{gs}R_L\'$, $A_v=-g_{m1}R_L\'$', 'Overall voltage gain equals the product of stage gains; each stage output is the next stage input, and the next stage input resistance is the preceding load'],
        ['共射–共基：$A_v=A_{v1}A_{v2}=-\\frac{\\beta_1(R_{c2}\\|R_L)}{r_{be1}}$（$\\beta_2\\gg1$）、$R_i=R_{b11}\\|R_{b21}\\|r_{be1}$、$R_o\\approx R_{c2}$', '共集–共集：$T_1,T_2$ が複合トランジスタを構成。$\\beta\\approx\\beta_1\\beta_2$、$r_{be}=r_{be1}+(1+\\beta_1)r_{be2}$。$A_v=\\frac{(1+\\beta)R_L\'}{r_{be}+(1+\\beta)R_L\'}$', '共源–共基：$g_{m1}v_{gs}=i_b+\\beta i_b\\approx\\beta i_b$、$v_o=-\\beta i_b R_L\'\\approx-g_{m1}v_{gs}R_L\'$、$A_v=-g_{m1}R_L\'$', '組合せ増幅回路の全体電圧利得は各段利得の積。前段出力が後段入力、後段入力抵抗が前段負荷'],
        ['공통 이미터–공통 베이스: $A_v=A_{v1}A_{v2}=-\\frac{\\beta_1(R_{c2}\\|R_L)}{r_{be1}}$($\\beta_2\\gg1$), $R_i=R_{b11}\\|R_{b21}\\|r_{be1}$, $R_o\\approx R_{c2}$', '공통 컬렉터–공통 컬렉터: $T_1,T_2$가 복합 트랜지스터 구성. $\\beta\\approx\\beta_1\\beta_2$, $r_{be}=r_{be1}+(1+\\beta_1)r_{be2}$. $A_v=\\frac{(1+\\beta)R_L\'}{r_{be}+(1+\\beta)R_L\'}$', '공통 소스–공통 베이스: $g_{m1}v_{gs}=i_b+\\beta i_b\\approx\\beta i_b$, $v_o=-\\beta i_b R_L\'\\approx-g_{m1}v_{gs}R_L\'$, $A_v=-g_{m1}R_L\'$', '결합 증폭 회로의 전체 전압 이득은 각 단 이득의 곱. 앞단 출력이 뒷단 입력, 뒷단 입력 저항이 앞단 부하'],
      ),
    },
    {
      num: '5.8',
      title: loc('光电三极管', 'Phototransistor', 'フォトトランジスタ', '광트랜지스터'),
      points: locList(
        ['三个区域两个 PN 结，多数情况下基区没有引出电极；光窗使光照进入集电结耗尽区', '光照激发电子–空穴对，漂移形成光生电流 $I_{phN}$ 与 $I_{phP}$；空穴到达基区相当于基极电流', '$I_E=I_{EN}=I_{CN}+I_{BN}=\\beta I_{phP}+I_{phP}=(\\beta+1)I_{phP}$，$I_C=(\\beta+1)I_{phP}=I_E$', '输出特性以照度 $E$（lx）为参变量，$E=1000,2000,5000,10000\\,\\mathrm{lx}$ 时 $i_C$ 随 $E$ 增大'],
        ['Three regions and two PN junctions; the base has no lead in most cases; light enters the collector-junction depletion region through a window', 'Light generates electron–hole pairs; drift gives photocurrents $I_{phN}$ and $I_{phP}$; holes reaching the base act as base current', '$I_E=I_{EN}=I_{CN}+I_{BN}=\\beta I_{phP}+I_{phP}=(\\beta+1)I_{phP}$, $I_C=(\\beta+1)I_{phP}=I_E$', 'Output characteristics use illuminance $E$ (lx) as parameter: $E=1000,2000,5000,10000\\,\\mathrm{lx}$; $i_C$ grows with $E$'],
        ['3 領域 2 PN 接合、多くはベース電極を引き出さない。窓からコレクタ接合空乏層に光が入射', '光が電子–正孔対を生成し、ドリフトで光電流 $I_{phN}$、$I_{phP}$ が流れる。ベースに達した正孔がベース電流に相当', '$I_E=I_{EN}=I_{CN}+I_{BN}=\\beta I_{phP}+I_{phP}=(\\beta+1)I_{phP}$、$I_C=(\\beta+1)I_{phP}=I_E$', '出力特性は照度 $E$（lx）をパラメータとし、$E=1000,2000,5000,10000\\,\\mathrm{lx}$ で $i_C$ が増加'],
        ['세 영역 두 PN 접합, 대부분 베이스 전극이 없음. 창을 통해 컬렉터 접합 공핍층에 빛 입사', '빛이 전자–정공 쌍을 생성하고 드리프트로 광전류 $I_{phN}$, $I_{phP}$ 형성. 베이스에 도달한 정공이 베이스 전류 역할', '$I_E=I_{EN}=I_{CN}+I_{BN}=\\beta I_{phP}+I_{phP}=(\\beta+1)I_{phP}$, $I_C=(\\beta+1)I_{phP}=I_E$', '출력 특성은 조도 $E$(lx)를 매개변수로 하며 $E=1000,2000,5000,10000\\,\\mathrm{lx}$에서 $i_C$ 증가'],
      ),
    },
  ],
  figures: [
    {
      id: 'a5-bjt',
      title: loc('BJT 符号、电流分配与三种组态', 'BJT symbols, current distribution and configurations', 'BJT の記号・電流配分・3 組態', 'BJT 기호, 전류 분배 및 세 가지 접속'),
      tag: 'model',
      points: locList(
        ['NPN 与 PNP 都有发射极 e、基极 b、集电极 c，内部含两个 PN 结：发射结与集电结。', '放大条件：发射结正偏、集电结反偏；发射区掺杂浓度最高，基区很薄，集电区面积大。', '$I_E=I_B+I_C$，$I_C=I_{CN}+I_{CBO}\\approx\\beta I_B$；$\\alpha=I_{CN}/I_E\\approx I_C/I_E$，$\\beta=\\alpha/(1-\\alpha)$，$I_{CEO}=(1+\\beta)I_{CBO}$。', '三种组态：共射 $i_C=\\beta i_B$，共基 $i_C=\\alpha i_E$，共集 $i_E=(1+\\beta)i_B$；一般 $\\alpha=0.9\\sim0.99$，$\\beta\\gg1$。'],
        ['NPN and PNP both have emitter e, base b, collector c and two PN junctions: emitter junction and collector junction.', 'Amplification needs the emitter junction forward-biased and the collector junction reverse-biased; the emitter is heavily doped, the base is thin, and the collector has a large area.', '$I_E=I_B+I_C$, $I_C=I_{CN}+I_{CBO}\\approx\\beta I_B$; $\\alpha=I_{CN}/I_E\\approx I_C/I_E$, $\\beta=\\alpha/(1-\\alpha)$, $I_{CEO}=(1+\\beta)I_{CBO}$.', 'Three configurations: CE $i_C=\\beta i_B$, CB $i_C=\\alpha i_E$, CC $i_E=(1+\\beta)i_B$; typically $\\alpha=0.9\\sim0.99$ and $\\beta\\gg1$.'],
        ['NPN も PNP もエミッタ e・ベース b・コレクタ c を持ち、内部にエミッタ接合とコレクタ接合の 2 つの PN 接合があります。', '増幅条件はエミッタ接合順バイアス・コレクタ接合逆バイアス。エミッタ領域は高ドープ、ベースは薄く、コレクタは面積大です。', '$I_E=I_B+I_C$、$I_C=I_{CN}+I_{CBO}\\approx\\beta I_B$。$\\alpha=I_{CN}/I_E\\approx I_C/I_E$、$\\beta=\\alpha/(1-\\alpha)$、$I_{CEO}=(1+\\beta)I_{CBO}$。', '3 組態：共射 $i_C=\\beta i_B$、共基 $i_C=\\alpha i_E$、共集 $i_E=(1+\\beta)i_B$。一般に $\\alpha=0.9\\sim0.99$、$\\beta\\gg1$。'],
        ['NPN과 PNP는 모두 이미터 e, 베이스 b, 컬렉터 c와 두 개의 PN 접합(이미터 접합, 컬렉터 접합)을 가집니다.', '증폭 조건은 이미터 접합 순방향, 컬렉터 접합 역방향. 이미터는 고농도 도핑, 베이스는 얇고, 컬렉터는 면적이 큽니다.', '$I_E=I_B+I_C$, $I_C=I_{CN}+I_{CBO}\\approx\\beta I_B$. $\\alpha=I_{CN}/I_E\\approx I_C/I_E$, $\\beta=\\alpha/(1-\\alpha)$, $I_{CEO}=(1+\\beta)I_{CBO}$.', '세 가지 접속: 공통 이미터 $i_C=\\beta i_B$, 공통 베이스 $i_C=\\alpha i_E$, 공통 컬렉터 $i_E=(1+\\beta)i_B$. 보통 $\\alpha=0.9\\sim0.99$, $\\beta\\gg1$.'],
      ),
      formulas: [
        formula(String.raw`I_E=I_B+I_C`, '电流分配关系', 'Current distribution', '電流配分', '전류 분배'),
        formula(String.raw`\alpha=\frac{I_{CN}}{I_E}\approx\frac{I_C}{I_E},\qquad \beta=\frac{\alpha}{1-\alpha}\approx\frac{I_C}{I_B}`, '共基与共射电流放大系数', 'CB and CE current gains', '共基・共射電流増幅率', '공통 베이스·공통 이미터 전류 이득'),
        formula(String.raw`I_{CEO}=(1+\beta)I_{CBO},\qquad I_E=(1+\beta)I_B`, '穿透电流与发射极电流', 'Leakage current and emitter current', 'しみ出し電流とエミッタ電流', '누설 전류와 이미터 전류'),
      ],
    },
    {
      id: 'a5-curves',
      title: loc('输入特性曲线与输出特性曲线', 'Input and output characteristic curves', '入力特性曲線と出力特性曲線', '입력 특성 곡선과 출력 특성 곡선'),
      tag: 'curve',
      points: locList(
        ['输入特性 $i_B=f(v_{BE})|_{v_{CE}=const}$：$v_{CE}=0$ 时相当于发射结正向特性；$v_{CE}\\ge1\\,\\mathrm{V}$ 时集电结反偏，基区复合减少，曲线右移。', '输入特性分三部分：①死区 ②非线性区 ③近似线性区；硅管 $V_{BE}\\approx0.7\\,\\mathrm{V}$，锗管 $V_{BE}\\approx0.2\\,\\mathrm{V}$。', '输出特性 $i_C=f(v_{CE})|_{i_B=const}$ 分三个区域：饱和区、放大区、截止区。', '饱和区 $i_C$ 明显受 $v_{CE}$ 控制，硅管 $v_{CE}<0.7\\,\\mathrm{V}$，发射结正偏、集电结正偏或反偏很小；放大区曲线平行等距，发射结正偏、集电结反偏；截止区在 $i_B=0$ 曲线下方。'],
        ['Input: $i_B=f(v_{BE})|_{v_{CE}=const}$. At $v_{CE}=0$ it is the forward characteristic of the emitter junction; for $v_{CE}\\ge1\\,\\mathrm{V}$ the collector junction is reverse-biased, base recombination drops and the curve shifts right.', 'The input characteristic has three parts: dead region, nonlinear region, nearly linear region; $V_{BE}\\approx0.7\\,\\mathrm{V}$ for Si and $\\approx0.2\\,\\mathrm{V}$ for Ge.', 'Output $i_C=f(v_{CE})|_{i_B=const}$ has three regions: saturation, active, cutoff.', 'Saturation: $i_C$ strongly controlled by $v_{CE}$, $v_{CE}<0.7\\,\\mathrm{V}$ (Si), emitter junction forward-biased and collector junction only weakly reverse-biased. Active: curves parallel and equally spaced, emitter junction forward, collector junction reverse. Cutoff: below the $i_B=0$ curve.'],
        ['入力特性 $i_B=f(v_{BE})|_{v_{CE}=const}$：$v_{CE}=0$ ではエミッタ接合の順方向特性に相当。$v_{CE}\\ge1\\,\\mathrm{V}$ ではコレクタ接合が逆バイアスとなりベース再結合が減り、曲線は右へ移動。', '入力特性は①死区 ②非線形区 ③ほぼ線形区の 3 部分。$V_{BE}\\approx0.7\\,\\mathrm{V}$（シリコン）、$\\approx0.2\\,\\mathrm{V}$（ゲルマニウム）。', '出力特性 $i_C=f(v_{CE})|_{i_B=const}$ は飽和区・増幅区・遮断区の 3 領域。', '飽和区：$i_C$ が $v_{CE}$ に大きく依存し、シリコンでは $v_{CE}<0.7\\,\\mathrm{V}$。増幅区：曲線は平行等間隔、エミッタ接合順バイアス・コレクタ接合逆バイアス。遮断区：$i_B=0$ 曲線の下。'],
        ['입력 특성 $i_B=f(v_{BE})|_{v_{CE}=const}$: $v_{CE}=0$이면 이미터 접합의 순방향 특성과 같음. $v_{CE}\\ge1\\,\\mathrm{V}$이면 컬렉터 접합 역바이어스로 베이스 재결합이 줄어 곡선이 오른쪽 이동.', '입력 특성은 ①사장 영역 ②비선형 영역 ③근사 선형 영역의 세 부분. $V_{BE}\\approx0.7\\,\\mathrm{V}$(Si), $\\approx0.2\\,\\mathrm{V}$(Ge).', '출력 특성 $i_C=f(v_{CE})|_{i_B=const}$는 포화 영역·활성 영역·차단 영역으로 구분.', '포화 영역: $i_C$가 $v_{CE}$에 크게 영향, Si는 $v_{CE}<0.7\\,\\mathrm{V}$. 활성 영역: 곡선이 평행 등간격, 이미터 접합 순방향·컬렉터 접합 역방향. 차단 영역: $i_B=0$ 곡선 아래.'],
      ),
      formulas: [
        formula(String.raw`i_B=f(v_{BE})\big|_{v_{CE}=const}`, '输入特性曲线', 'Input characteristic', '入力特性曲線', '입력 특성 곡선'),
        formula(String.raw`i_C=f(v_{CE})\big|_{i_B=const}`, '输出特性曲线', 'Output characteristic', '出力特性曲線', '출력 특성 곡선'),
      ],
    },
    {
      id: 'a5-ce',
      title: loc('共射放大电路与分压式射极偏置', 'Common-emitter amplifier and voltage-divider emitter bias', '共射増幅回路と分圧式エミッタバイアス', '공통 이미터 증폭 회로와 분압식 이미터 바이어스'),
      tag: 'circuit',
      points: locList(
        ['阻容耦合共射电路：$V_{CC}=12\\,\\mathrm{V}$，$R_b=300\\,\\mathrm{k\\Omega}$，$R_c=4\\,\\mathrm{k\\Omega}$，$C_{b1}=C_{b2}=20\\,\\mathrm{\\mu F}$，$R_L=4\\,\\mathrm{k\\Omega}$，信号源内阻 $R_s=500\\,\\mathrm{\\Omega}$。', '静态：$v_i=0$，直流通路中 $I_{BQ}=(V_{BB}-V_{BEQ})/R_b$，$I_{CQ}=\\beta I_{BQ}$，$V_{CEQ}=V_{CC}-I_{CQ}R_c$，Q 记为 $(I_{BQ},I_{CQ},V_{CEQ})$。', '动态：直流电压源对交流短路、耦合电容对交流短路得交流通路；H 参数等效电路中 $\\beta i_b$ 接在集电极与发射极之间。', '分压式射极偏置：$I_1\\gg I_{BQ}$、$V_B\\gg V_{BEQ}$ 时 $V_B\\approx\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$，$I_{CQ}\\approx I_{EQ}=\\frac{V_B-V_{BEQ}}{R_e}$，$V_{CEQ}\\approx V_{CC}-I_{CQ}(R_c+R_e)$，$I_{BQ}=I_{CQ}/\\beta$；本电路 $R_e$ 未并旁路电容 $C_e$，交流通路中 $R_e$ 保留。'],
        ['RC-coupled CE amplifier: $V_{CC}=12\\,\\mathrm{V}$, $R_b=300\\,\\mathrm{k\\Omega}$, $R_c=4\\,\\mathrm{k\\Omega}$, $C_{b1}=C_{b2}=20\\,\\mathrm{\\mu F}$, $R_L=4\\,\\mathrm{k\\Omega}$, source resistance $R_s=500\\,\\mathrm{\\Omega}$.', 'Static ($v_i=0$): $I_{BQ}=(V_{BB}-V_{BEQ})/R_b$, $I_{CQ}=\\beta I_{BQ}$, $V_{CEQ}=V_{CC}-I_{CQ}R_c$; Q is written $(I_{BQ},I_{CQ},V_{CEQ})$.', 'Dynamic: short DC voltage sources and coupling capacitors to get the AC path; in the h-parameter equivalent circuit the source $\\beta i_b$ sits between collector and emitter.', 'Voltage-divider emitter bias: with $I_1\\gg I_{BQ}$ and $V_B\\gg V_{BEQ}$, $V_B\\approx\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$, $I_{CQ}\\approx I_{EQ}=\\frac{V_B-V_{BEQ}}{R_e}$, $V_{CEQ}\\approx V_{CC}-I_{CQ}(R_c+R_e)$, $I_{BQ}=I_{CQ}/\\beta$. Here $R_e$ has no bypass capacitor $C_e$, so it remains in the AC path.'],
        ['CR 結合共射回路：$V_{CC}=12\\,\\mathrm{V}$、$R_b=300\\,\\mathrm{k\\Omega}$、$R_c=4\\,\\mathrm{k\\Omega}$、$C_{b1}=C_{b2}=20\\,\\mathrm{\\mu F}$、$R_L=4\\,\\mathrm{k\\Omega}$、信号源抵抗 $R_s=500\\,\\mathrm{\\Omega}$。', '静特性：$v_i=0$。$I_{BQ}=(V_{BB}-V_{BEQ})/R_b$、$I_{CQ}=\\beta I_{BQ}$、$V_{CEQ}=V_{CC}-I_{CQ}R_c$。Q は $(I_{BQ},I_{CQ},V_{CEQ})$。', '動特性：直流電圧源を交流短絡、結合コンデンサを短絡して交流通路を得る。H パラメータ等価回路では $\\beta i_b$ がコレクタ–エミッタ間に接続。', '分圧式エミッタバイアス：$I_1\\gg I_{BQ}$、$V_B\\gg V_{BEQ}$ のとき $V_B\\approx\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$、$I_{CQ}\\approx I_{EQ}=\\frac{V_B-V_{BEQ}}{R_e}$、$V_{CEQ}\\approx V_{CC}-I_{CQ}(R_c+R_e)$、$I_{BQ}=I_{CQ}/\\beta$。この回路では $R_e$ にバイパスコンデンサ $C_e$ がないため交流通路にも $R_e$ が残る。'],
        ['RC 결합 공통 이미터 회로: $V_{CC}=12\\,\\mathrm{V}$, $R_b=300\\,\\mathrm{k\\Omega}$, $R_c=4\\,\\mathrm{k\\Omega}$, $C_{b1}=C_{b2}=20\\,\\mathrm{\\mu F}$, $R_L=4\\,\\mathrm{k\\Omega}$, 신호원 내부저항 $R_s=500\\,\\mathrm{\\Omega}$.', '정적($v_i=0$): $I_{BQ}=(V_{BB}-V_{BEQ})/R_b$, $I_{CQ}=\\beta I_{BQ}$, $V_{CEQ}=V_{CC}-I_{CQ}R_c$. Q는 $(I_{BQ},I_{CQ},V_{CEQ})$.', '동적: 직류 전압원과 결합 커패시터를 교류 단락하여 교류 경로를 얻음. H 파라미터 등가회로에서 $\\beta i_b$는 컬렉터–이미터 사이에 연결.', '분압식 이미터 바이어스: $I_1\\gg I_{BQ}$, $V_B\\gg V_{BEQ}$이면 $V_B\\approx\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$, $I_{CQ}\\approx I_{EQ}=\\frac{V_B-V_{BEQ}}{R_e}$, $V_{CEQ}\\approx V_{CC}-I_{CQ}(R_c+R_e)$, $I_{BQ}=I_{CQ}/\\beta$. 이 회로는 $R_e$에 바이패스 커패시터 $C_e$가 없어 교류 경로에도 $R_e$가 남음.'],
      ),
      formulas: [
        formula(String.raw`I_{BQ}=\frac{V_{BB}-V_{BEQ}}{R_b},\quad I_{CQ}=\beta I_{BQ},\quad V_{CEQ}=V_{CC}-I_{CQ}R_c`, '基本共射静态工作点', 'Basic CE quiescent point', '基本共射の静的動作点', '기본 공통 이미터 정적 동작점'),
        formula(String.raw`V_B\approx\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC},\qquad I_{CQ}\approx I_{EQ}=\frac{V_B-V_{BEQ}}{R_e}`, '分压式偏置的基极电位与集电极电流', 'Divider bias base voltage and collector current', '分圧バイアスのベース電位とコレクタ電流', '분압 바이어스 베이스 전위와 컬렉터 전류'),
        formula(String.raw`V_{CEQ}=V_{CC}-I_{CQ}R_c-I_{EQ}R_e\approx V_{CC}-I_{CQ}(R_c+R_e),\qquad I_{BQ}=\frac{I_{CQ}}{\beta}`, '分压式偏置的管压降', 'Divider bias collector-emitter voltage', '分圧バイアスのコレクタ–エミッタ電圧', '분압 바이어스 컬렉터–이미터 전압'),
      ],
    },
    {
      id: 'a5-qpoint',
      title: loc('图解法：Q 点、负载线与失真', 'Graphical method: Q point, load lines and distortion', '図解法：Q 点・負荷線・ひずみ', '도해법: Q점, 부하선 및 왜곡'),
      tag: 'curve',
      points: locList(
        ['图解 Q 点：输入回路 $v_{BE}=V_{BB}-i_B R_b$ 与输入特性交点得 $I_{BQ}$；输出回路直流负载线 $v_{CE}=V_{CC}-i_C R_c$ 与 $i_B=I_{BQ}$ 曲线的交点即 Q，得 $I_{CQ}$、$V_{CEQ}$。', '交流负载线过 Q 点，斜率 $-1/R_L\'$，$R_L\'=R_c\\|R_L$；由 $v_{ce}=-i_c(R_c\\|R_L)$、$v_{ce}=v_{CE}-V_{CEQ}$、$i_c=i_C-I_{CQ}$ 得 $i_C=(-1/R_L\')v_{CE}+(1/R_L\')V_{CEQ}+I_{CQ}$，是有交流输入时 Q 点的运动轨迹。', '阻容耦合动态时 $v_{BE}=V_{BEQ}+v_i$，$C_{b1}$ 上已充有 $V_{BEQ}$；$v_{CE}=V_{CC}-i_C R_c$ 仍为输出回路方程。', 'Q 点太低易截止失真（$i_B$、$i_C$ 波形底部被削平）；Q 点太高易饱和失真（$i_C$ 波形顶部被削平）。'],
        ['Graphical Q: the intersection of $v_{BE}=V_{BB}-i_B R_b$ with the input characteristic gives $I_{BQ}$; the DC load line $v_{CE}=V_{CC}-i_C R_c$ intersects the $i_B=I_{BQ}$ curve at Q, giving $I_{CQ}$ and $V_{CEQ}$.', 'The AC load line passes through Q with slope $-1/R_L\'$, $R_L\'=R_c\\|R_L$; from $v_{ce}=-i_c(R_c\\|R_L)$, $v_{ce}=v_{CE}-V_{CEQ}$, $i_c=i_C-I_{CQ}$ it follows that $i_C=(-1/R_L\')v_{CE}+(1/R_L\')V_{CEQ}+I_{CQ}$, the locus of Q under AC input.', 'With RC coupling, $v_{BE}=V_{BEQ}+v_i$ because $C_{b1}$ is charged to $V_{BEQ}$; $v_{CE}=V_{CC}-i_C R_c$ is still the output-loop equation.', 'Too low a Q causes cutoff distortion (bottom of $i_B$ and $i_C$ clipped); too high a Q causes saturation distortion (top of $i_C$ clipped).'],
        ['図解 Q 点：入力回路 $v_{BE}=V_{BB}-i_B R_b$ と入力特性の交点で $I_{BQ}$、出力回路の直流負荷線 $v_{CE}=V_{CC}-i_C R_c$ と $i_B=I_{BQ}$ 曲線の交点が Q で $I_{CQ}$、$V_{CEQ}$ が得られます。', '交流負荷線は Q 点を通り傾き $-1/R_L\'$、$R_L\'=R_c\\|R_L$。$v_{ce}=-i_c(R_c\\|R_L)$、$v_{ce}=v_{CE}-V_{CEQ}$、$i_c=i_C-I_{CQ}$ より $i_C=(-1/R_L\')v_{CE}+(1/R_L\')V_{CEQ}+I_{CQ}$。交流入力時の Q 点の軌跡です。', 'CR 結合の動特性では $C_{b1}$ が $V_{BEQ}$ に充電されているので $v_{BE}=V_{BEQ}+v_i$。$v_{CE}=V_{CC}-i_C R_c$ は出力回路の式のままです。', 'Q 点が低いと遮断ひずみ（$i_B$、$i_C$ の下部が平らに切れる）、高いと飽和ひずみ（$i_C$ の上部が切れる）。'],
        ['도해 Q점: 입력回路 $v_{BE}=V_{BB}-i_B R_b$와 입력 특성의 교점이 $I_{BQ}$; 출력 회로의 직류 부하선 $v_{CE}=V_{CC}-i_C R_c$와 $i_B=I_{BQ}$ 곡선의 교점이 Q이며 $I_{CQ}$, $V_{CEQ}$를 얻음.', '교류 부하선은 Q점을 지나고 기울기 $-1/R_L\'$, $R_L\'=R_c\\|R_L$. $v_{ce}=-i_c(R_c\\|R_L)$, $v_{ce}=v_{CE}-V_{CEQ}$, $i_c=i_C-I_{CQ}$에서 $i_C=(-1/R_L\')v_{CE}+(1/R_L\')V_{CEQ}+I_{CQ}$을 얻으며 교류 입력 시 Q점의 궤적임.', 'RC 결합 동작에서 $C_{b1}$이 $V_{BEQ}$로 충전되어 있으므로 $v_{BE}=V_{BEQ}+v_i$. $v_{CE}=V_{CC}-i_C R_c$는 출력 회로 식 그대로임.', 'Q점이 낮으면 차단 왜곡($i_B$, $i_C$ 아래쪽이 잘림), 높으면 포화 왜곡($i_C$ 위쪽이 잘림).'],
      ),
      formulas: [
        formula(String.raw`v_{BE}=V_{BB}-i_B R_b,\qquad v_{CE}=V_{CC}-i_C R_c`, '输入/输出回路方程（直流负载线）', 'Input/output loop equations (DC load line)', '入力・出力回路方程式（直流負荷線）', '입력·출력 회로 방정식(직류 부하선)'),
        formula(String.raw`R_L'=R_c\parallel R_L,\qquad i_C=-\frac{1}{R_L'}v_{CE}+\frac{1}{R_L'}V_{CEQ}+I_{CQ}`, '交流负载线', 'AC load line', '交流負荷線', '교류 부하선'),
      ],
    },
    {
      id: 'a5-hparam',
      title: loc('H 参数小信号模型与简化模型', 'H-parameter small-signal model and simplified model', 'H パラメータ小信号モデルと簡略モデル', 'H 파라미터 소신호 모델과 간략 모델'),
      tag: 'model',
      points: locList(
        ['把 BJT 视为双口网络：$v_{BE}=f_1(i_B,v_{CE})$，$i_C=f_2(i_B,v_{CE})$；小信号下取全微分并用交流分量：$v_{be}=h_{ie}i_b+h_{re}v_{ce}$，$i_c=h_{fe}i_b+h_{oe}v_{ce}$。', '$h_{ie}$：输出端交流短路时的输入电阻；$h_{fe}$：输出端交流短路时的正向电流传输比（电流放大系数）；$h_{re}$：输入端交流开路时的反向电压传输比；$h_{oe}$：输入端交流开路时的输出电导。', '$h_{re}$ 与 $h_{oe}$ 都很小常忽略，记 $r_{be}=h_{ie}$、$\\beta=h_{fe}$，得简化模型：输入电阻 $r_{be}$ 与受控电流源 $\\beta i_b$，电流源流向由 $i_b$ 的流向决定。', '$r_{be}$ 与 Q 点有关：$r_{be}=\\frac{v_{be}}{i_b}=\\frac{i_b r_{bb\'}+(1+\\beta)i_b r_e}{i_b}=r_b+(1+\\beta)r_e$，$r_e=\\frac{V_T(\\mathrm{mV})}{I_{EQ}(\\mathrm{mA})}=\\frac{26\\,\\mathrm{mV}}{I_{EQ}(\\mathrm{mA})}$（$T=300\\,\\mathrm{K}$），低频小功率管 $r_b\\approx200\\,\\Omega$，故 $r_{be}\\approx200\\,\\Omega+(1+\\beta)\\frac{26\\,\\mathrm{mV}}{I_{EQ}(\\mathrm{mA})}$；H 参数只适合交流小信号分析。'],
        ['Treat the BJT as a two-port: $v_{BE}=f_1(i_B,v_{CE})$, $i_C=f_2(i_B,v_{CE})$; for small signals take total differentials and use AC components: $v_{be}=h_{ie}i_b+h_{re}v_{ce}$, $i_c=h_{fe}i_b+h_{oe}v_{ce}$.', '$h_{ie}$: input resistance with the output AC-shorted; $h_{fe}$: forward current transfer ratio with the output AC-shorted; $h_{re}$: reverse voltage transfer ratio with the input AC-open; $h_{oe}$: output conductance with the input AC-open.', '$h_{re}$ and $h_{oe}$ are small and usually neglected; with $r_{be}=h_{ie}$ and $\\beta=h_{fe}$ the simplified model is an input resistance $r_{be}$ and a controlled current source $\\beta i_b$ whose direction follows $i_b$.', '$r_{be}$ depends on the Q point: $r_{be}=\\frac{v_{be}}{i_b}=\\frac{i_b r_{bb\'}+(1+\\beta)i_b r_e}{i_b}=r_b+(1+\\beta)r_e$, with $r_e=\\frac{V_T(\\mathrm{mV})}{I_{EQ}(\\mathrm{mA})}=\\frac{26\\,\\mathrm{mV}}{I_{EQ}(\\mathrm{mA})}$ ($T=300\\,\\mathrm{K}$) and $r_b\\approx200\\,\\Omega$ for low-frequency low-power devices, hence $r_{be}\\approx200\\,\\Omega+(1+\\beta)\\frac{26\\,\\mathrm{mV}}{I_{EQ}(\\mathrm{mA})}$. H parameters apply only to small AC signals.'],
        ['BJT を 2 端子対網とみなし、$v_{BE}=f_1(i_B,v_{CE})$、$i_C=f_2(i_B,v_{CE})$。小信号では全微分して交流分で表し、$v_{be}=h_{ie}i_b+h_{re}v_{ce}$、$i_c=h_{fe}i_b+h_{oe}v_{ce}$。', '$h_{ie}$：出力端交流短絡時の入力抵抗。$h_{fe}$：出力端交流短絡時の順方向電流伝達比。$h_{re}$：入力端交流開放時の逆方向電圧伝達比。$h_{oe}$：入力端交流開放時の出力コンダクタンス。', '$h_{re}$、$h_{oe}$ は小さく通常無視。$r_{be}=h_{ie}$、$\\beta=h_{fe}$ とすると、簡略モデルは入力抵抗 $r_{be}$ と制御電流源 $\\beta i_b$ になり、向きは $i_b$ の向きで決まります。', '$r_{be}$ は Q 点に依存：$r_{be}=\\frac{v_{be}}{i_b}=\\frac{i_b r_{bb\'}+(1+\\beta)i_b r_e}{i_b}=r_b+(1+\\beta)r_e$。$r_e=\\frac{V_T(\\mathrm{mV})}{I_{EQ}(\\mathrm{mA})}=\\frac{26\\,\\mathrm{mV}}{I_{EQ}(\\mathrm{mA})}$（$T=300\\,\\mathrm{K}$）、低周波小電力管は $r_b\\approx200\\,\\Omega$。よって $r_{be}\\approx200\\,\\Omega+(1+\\beta)\\frac{26\\,\\mathrm{mV}}{I_{EQ}(\\mathrm{mA})}$。H パラメータは交流小信号解析にのみ適用。'],
        ['BJT를 2단자망으로 보고 $v_{BE}=f_1(i_B,v_{CE})$, $i_C=f_2(i_B,v_{CE})$. 소신호에서는 전미분하여 교류 성분으로 $v_{be}=h_{ie}i_b+h_{re}v_{ce}$, $i_c=h_{fe}i_b+h_{oe}v_{ce}$.', '$h_{ie}$: 출력단 교류 단락 시 입력 저항. $h_{fe}$: 출력단 교류 단락 시 순방향 전류 전달비. $h_{re}$: 입력단 교류 개방 시 역방향 전압 전달비. $h_{oe}$: 입력단 교류 개방 시 출력 컨덕턴스.', '$h_{re}$, $h_{oe}$는 작아 보통 무시. $r_{be}=h_{ie}$, $\\beta=h_{fe}$로 두면 간략 모델은 입력 저항 $r_{be}$와 제어 전류원 $\\beta i_b$이며 방향은 $i_b$ 방향을 따름.', '$r_{be}$는 Q점에 의존: $r_{be}=\\frac{v_{be}}{i_b}=\\frac{i_b r_{bb\'}+(1+\\beta)i_b r_e}{i_b}=r_b+(1+\\beta)r_e$. $r_e=\\frac{V_T(\\mathrm{mV})}{I_{EQ}(\\mathrm{mA})}=\\frac{26\\,\\mathrm{mV}}{I_{EQ}(\\mathrm{mA})}$($T=300\\,\\mathrm{K}$), 저주파 소전력 소자는 $r_b\\approx200\\,\\Omega$. 따라서 $r_{be}\\approx200\\,\\Omega+(1+\\beta)\\frac{26\\,\\mathrm{mV}}{I_{EQ}(\\mathrm{mA})}$. H 파라미터는 교류 소신호 해석에만 적용.'],
      ),
      formulas: [
        formula(String.raw`v_{be}=h_{ie}i_b+h_{re}v_{ce},\qquad i_c=h_{fe}i_b+h_{oe}v_{ce}`, 'H 参数方程', 'H-parameter equations', 'H パラメータ方程式', 'H 파라미터 방정식'),
        formula(String.raw`r_{be}=h_{ie},\quad \beta=h_{fe};\qquad r_{be}\approx200\,\Omega+(1+\beta)\frac{26\,(\mathrm{mV})}{I_{EQ}\,(\mathrm{mA})}`, '简化模型参数与 r_be 估算', 'Simplified model parameters and r_be estimate', '簡略モデル定数と r_be の概算', '간략 모델 파라미터와 r_be 추정'),
      ],
    },
    {
      id: 'a5-configs',
      title: loc('共集电极与共基极放大电路', 'Common-collector and common-base amplifiers', '共集電極・共基極増幅回路', '공통 컬렉터·공통 베이스 증폭 회로'),
      tag: 'circuit',
      points: locList(
        ['共集电极（射极输出器）：信号由基极输入、发射极输出，集电极接 $+V_{CC}$；$A_v=\\frac{(1+\\beta)R_L\'}{r_{be}+(1+\\beta)R_L\'}\\approx1$ 且同相，$R_L\'=R_e\\|R_L$。', '共集电极 $R_i=R_b\\|[r_{be}+(1+\\beta)R_L\']$ 大，$R_o=R_e\\|\\frac{R_s\'+r_{be}}{1+\\beta}\\approx\\frac{R_s\'+r_{be}}{\\beta}$ 小（$R_s\'=R_s\\|R_b$）；电压增益小于 1 但接近 1，输入电阻大、输出电阻小、带负载能力强，作输入级、中间级、输出级或缓冲级。', '共基极：信号由发射极输入、集电极输出，基极经 $C_b$ 交流接地；$A_v=\\frac{\\beta R_L\'}{r_{be}}$ 且同相，$R_L\'=R_c\\|R_L$；$R_i=R_e\\|\\frac{r_{be}}{1+\\beta}\\approx\\frac{r_{be}}{1+\\beta}$ 小，$R_o\\approx R_c$。', '共基极只有电压放大、没有电流放大，有电流跟随作用，高频特性好，常用于高频或宽频带低输入阻抗场合；其直流通路与射极偏置电路相同。'],
        ['Common collector (emitter follower): input at base, output at emitter, collector tied to $+V_{CC}$; $A_v=\\frac{(1+\\beta)R_L\'}{r_{be}+(1+\\beta)R_L\'}\\approx1$, in phase, with $R_L\'=R_e\\|R_L$.', 'CC: large $R_i=R_b\\|[r_{be}+(1+\\beta)R_L\']$, small $R_o=R_e\\|\\frac{R_s\'+r_{be}}{1+\\beta}\\approx\\frac{R_s\'+r_{be}}{\\beta}$ ($R_s\'=R_s\\|R_b$); voltage gain just below 1, large input resistance, small output resistance, strong load drive; used as input, intermediate, output, or buffer stage.', 'Common base: input at emitter, output at collector, base AC-grounded through $C_b$; $A_v=\\frac{\\beta R_L\'}{r_{be}}$ in phase, $R_L\'=R_c\\|R_L$; small $R_i=R_e\\|\\frac{r_{be}}{1+\\beta}\\approx\\frac{r_{be}}{1+\\beta}$, $R_o\\approx R_c$.', 'CB has voltage gain but no current gain (current follower), good high-frequency response; used in high-frequency or wideband low-input-impedance applications; its DC path is the same as the emitter-biased circuit.'],
        ['共集電極（エミッタフォロワ）：ベース入力・エミッタ出力、コレクタは $+V_{CC}$ へ。$A_v=\\frac{(1+\\beta)R_L\'}{r_{be}+(1+\\beta)R_L\'}\\approx1$ で同相、$R_L\'=R_e\\|R_L$。', '共集：$R_i=R_b\\|[r_{be}+(1+\\beta)R_L\']$ 大、$R_o=R_e\\|\\frac{R_s\'+r_{be}}{1+\\beta}\\approx\\frac{R_s\'+r_{be}}{\\beta}$ 小（$R_s\'=R_s\\|R_b$）。電圧利得は 1 未満だがほぼ 1、入力抵抗大・出力抵抗小・負荷駆動能力大。入力段・中間段・出力段・バッファに使用。', '共基極：エミッタ入力・コレクタ出力、ベースは $C_b$ で交流接地。$A_v=\\frac{\\beta R_L\'}{r_{be}}$ で同相、$R_L\'=R_c\\|R_L$。$R_i=R_e\\|\\frac{r_{be}}{1+\\beta}\\approx\\frac{r_{be}}{1+\\beta}$ 小、$R_o\\approx R_c$。', '共基は電圧増幅のみで電流増幅なし（電流フォロワ）、高周波特性が良く、高周波・広帯域・低入力抵抗の用途に適します。直流通路はエミッタバイアス回路と同じです。'],
        ['공통 컬렉터(이미터 팔로워): 베이스 입력, 이미터 출력, 컬렉터는 $+V_{CC}$에 연결. $A_v=\\frac{(1+\\beta)R_L\'}{r_{be}+(1+\\beta)R_L\'}\\approx1$이며 동상, $R_L\'=R_e\\|R_L$.', '공통 컬렉터: $R_i=R_b\\|[r_{be}+(1+\\beta)R_L\']$ 큼, $R_o=R_e\\|\\frac{R_s\'+r_{be}}{1+\\beta}\\approx\\frac{R_s\'+r_{be}}{\\beta}$ 작음($R_s\'=R_s\\|R_b$). 전압 이득은 1보다 약간 작고, 입력 저항 크고 출력 저항 작으며 부하 구동 능력이 큼. 입력단·중간단·출력단·완충단에 사용.', '공통 베이스: 이미터 입력, 컬렉터 출력, 베이스는 $C_b$로 교류 접지. $A_v=\\frac{\\beta R_L\'}{r_{be}}$ 동상, $R_L\'=R_c\\|R_L$. $R_i=R_e\\|\\frac{r_{be}}{1+\\beta}\\approx\\frac{r_{be}}{1+\\beta}$ 작음, $R_o\\approx R_c$.', '공통 베이스는 전압 증폭만 있고 전류 증폭은 없으며(전류 팔로워) 고주파 특성이 좋아 고주파·광대역 저입력 임피던스 용도에 적합. 직류 경로는 이미터 바이어스 회로와 같음.'],
      ),
      formulas: [
        formula(String.raw`A_v=\frac{(1+\beta)R_L'}{r_{be}+(1+\beta)R_L'}\approx1,\quad R_i=R_b\parallel[r_{be}+(1+\beta)R_L'],\quad R_o=R_e\parallel\frac{R_s'+r_{be}}{1+\beta}`, '共集电极（$R_L\'=R_e\\|R_L$，$R_s\'=R_s\\|R_b$）', 'Common collector ($R_L\'=R_e\\|R_L$, $R_s\'=R_s\\|R_b$)', '共集電極（$R_L\'=R_e\\|R_L$、$R_s\'=R_s\\|R_b$）', '공통 컬렉터($R_L\'=R_e\\|R_L$, $R_s\'=R_s\\|R_b$)'),
        formula(String.raw`A_v=\frac{\beta R_L'}{r_{be}},\qquad R_i=R_e\parallel\frac{r_{be}}{1+\beta}\approx\frac{r_{be}}{1+\beta},\qquad R_o\approx R_c`, '共基极（$R_L\'=R_c\\|R_L$）', 'Common base ($R_L\'=R_c\\|R_L$)', '共基極（$R_L\'=R_c\\|R_L$）', '공통 베이스($R_L\'=R_c\\|R_L$)'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`I_E=I_B+I_C,\qquad I_C=\beta I_B,\qquad I_E=(1+\beta)I_B`, 'BJT 电流分配关系', 'BJT current relations', 'BJT の電流関係', 'BJT 전류 관계'),
    formula(String.raw`\alpha=\frac{I_{CN}}{I_E}\approx\frac{I_C}{I_E},\qquad \beta=\frac{\alpha}{1-\alpha},\qquad I_{CEO}=(1+\beta)I_{CBO}`, '电流放大系数与穿透电流', 'Current gains and leakage current', '電流増幅率としみ出し電流', '전류 이득과 누설 전류'),
    formula(String.raw`I_{BQ}=\frac{V_{BB}-V_{BEQ}}{R_b},\qquad I_{CQ}=\beta I_{BQ},\qquad V_{CEQ}=V_{CC}-I_{CQ}R_c`, '基本共射静态工作点', 'Basic CE quiescent point', '基本共射の静的動作点', '기본 공통 이미터 정적 동작점'),
    formula(String.raw`v_{CE}=V_{CC}-i_C R_c,\qquad R_L'=R_c\parallel R_L`, '直流负载线与交流负载电阻', 'DC load line and AC load resistance', '直流負荷線と交流負荷抵抗', '직류 부하선과 교류 부하 저항'),
    formula(String.raw`v_{be}=h_{ie}i_b+h_{re}v_{ce},\qquad i_c=h_{fe}i_b+h_{oe}v_{ce}`, 'H 参数小信号方程', 'H-parameter small-signal equations', 'H パラメータ小信号方程式', 'H 파라미터 소신호 방정식'),
    formula(String.raw`r_{be}\approx200\,\Omega+(1+\beta)\frac{26\,(\mathrm{mV})}{I_{EQ}\,(\mathrm{mA})}`, 'r_be 估算公式', 'r_be estimate', 'r_be の概算公式', 'r_be 추정식'),
    formula(String.raw`A_v=-\frac{\beta(R_c\parallel R_L)}{r_{be}},\qquad R_i=R_b\parallel r_{be}\approx r_{be},\qquad R_o=R_c`, '基本共射动态指标', 'Basic CE dynamic metrics', '基本共射の動特性指標', '기본 공통 이미터 동적 지표'),
    formula(String.raw`V_B\approx\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC},\qquad I_{CQ}\approx I_{EQ}=\frac{V_B-V_{BEQ}}{R_e}`, '分压式射极偏置 Q 点', 'Voltage-divider emitter bias Q point', '分圧式エミッタバイアスの Q 点', '분압식 이미터 바이어스 Q점'),
    formula(String.raw`A_v=-\frac{\beta(R_c\parallel R_L)}{r_{be}+(1+\beta)R_e},\quad R_i=R_{b1}\parallel R_{b2}\parallel[r_{be}+(1+\beta)R_e],\quad R_o\approx R_c`, '分压式射极偏置动态指标（R_e 无旁路电容）', 'Divider-bias dynamic metrics ($R_e$ unbypassed)', '分圧バイアスの動特性（$R_e$ にバイパスなし）', '분압 바이어스 동적 지표($R_e$ 바이패스 없음)'),
    formula(String.raw`A_v=\frac{(1+\beta)R_L'}{r_{be}+(1+\beta)R_L'}\approx1,\quad R_i=R_b\parallel[r_{be}+(1+\beta)R_L'],\quad R_o=R_e\parallel\frac{R_s'+r_{be}}{1+\beta}`, '共集电极放大电路', 'Common-collector amplifier', '共集電極増幅回路', '공통 컬렉터 증폭 회로'),
    formula(String.raw`A_v=\frac{\beta R_L'}{r_{be}},\qquad R_i=R_e\parallel\frac{r_{be}}{1+\beta}\approx\frac{r_{be}}{1+\beta},\qquad R_o\approx R_c`, '共基极放大电路', 'Common-base amplifier', '共基極増幅回路', '공통 베이스 증폭 회로'),
    formula(String.raw`\beta\approx\beta_1\beta_2,\qquad r_{be}=r_{be1}+(1+\beta_1)r_{be2},\qquad A_v=A_{v1}\cdot A_{v2}`, '复合管与多级放大电路', 'Compound transistor and multistage amplifier', '複合トランジスタと多段増幅回路', '복합 트랜지스터와 다단 증폭 회로'),
    formula(String.raw`I_E=(\beta+1)I_{phP},\qquad I_C=(\beta+1)I_{phP}=I_E`, '光电三极管电流关系', 'Phototransistor currents', 'フォトトランジスタの電流', '광트랜지스터 전류'),
  ],
  examples: [
    {
      title: loc('共射电路的 Q 点与饱和判别', 'Q point and saturation check of a CE amplifier', '共射回路の Q 点と飽和判定', '공통 이미터 회로 Q점과 포화 판별'),
      problem: loc(
        'BJT 的 $\\beta=80$，$R_b=300\\,\\mathrm{k\\Omega}$，$R_c=2\\,\\mathrm{k\\Omega}$，$V_{CC}=+12\\,\\mathrm{V}$，忽略饱和压降。求：(1) 静态工作点及工作区域；(2) 当 $R_b=100\\,\\mathrm{k\\Omega}$ 时的 Q 点及工作区域。',
        'A BJT has $\\beta=80$, $R_b=300\\,\\mathrm{k\\Omega}$, $R_c=2\\,\\mathrm{k\\Omega}$, $V_{CC}=+12\\,\\mathrm{V}$; neglect the saturation drop. Find (1) Q and the operating region; (2) Q and the operating region when $R_b=100\\,\\mathrm{k\\Omega}$.',
        'BJT の $\\beta=80$、$R_b=300\\,\\mathrm{k\\Omega}$、$R_c=2\\,\\mathrm{k\\Omega}$、$V_{CC}=+12\\,\\mathrm{V}$（飽和電圧降下を無視）。 (1) Q 点と動作領域、(2) $R_b=100\\,\\mathrm{k\\Omega}$ のときの Q 点と動作領域を求めよ。',
        'BJT의 $\\beta=80$, $R_b=300\\,\\mathrm{k\\Omega}$, $R_c=2\\,\\mathrm{k\\Omega}$, $V_{CC}=+12\\,\\mathrm{V}$(포화 전압강하 무시). (1) Q점과 동작 영역, (2) $R_b=100\\,\\mathrm{k\\Omega}$일 때 Q점과 동작 영역을 구하라.',
      ),
      steps: [
        {
          text: loc('(1) 由基极回路求 $I_{BQ}$，再由 $\\beta$ 得 $I_{CQ}$。', '(1) Find $I_{BQ}$ from the base loop, then $I_{CQ}=\\beta I_{BQ}$.', '(1) ベース回路から $I_{BQ}$ を求め、$I_{CQ}=\\beta I_{BQ}$。', '(1) 베이스 회로에서 $I_{BQ}$를 구하고 $I_{CQ}=\\beta I_{BQ}$.'),
          tex: String.raw`I_{BQ}=\frac{V_{CC}-V_{BE}}{R_b}\approx\frac{12\,\mathrm{V}}{300\,\mathrm{k\Omega}}=40\,\mu\mathrm{A},\qquad I_{CQ}=80\times40\,\mu\mathrm{A}=3.2\,\mathrm{mA}`,
        },
        {
          text: loc('集电极回路求 $V_{CEQ}$，为正值，Q 点在放大区。', 'The collector loop gives a positive $V_{CEQ}$, so Q is in the active region.', 'コレクタ回路より $V_{CEQ}$ は正で、Q 点は増幅区。', '컬렉터 회로에서 $V_{CEQ}$가 양수이므로 Q점은 활성 영역.'),
          tex: String.raw`V_{CEQ}=V_{CC}-R_cI_{CQ}=12\,\mathrm{V}-2\,\mathrm{k\Omega}\times3.2\,\mathrm{mA}=5.6\,\mathrm{V}`,
        },
        {
          text: loc('(2) $R_b=100\\,\\mathrm{k\\Omega}$ 时 $I_{BQ}$ 增大，按 $\\beta I_{BQ}$ 算出的 $V_{CEQ}$ 为负，不可能；集电极电流最大为 $I_{CM}=V_{CC}/R_c$，$\\beta I_{BQ}>I_{CM}$，故工作在饱和区。', '(2) With $R_b=100\\,\\mathrm{k\\Omega}$, $I_{BQ}$ rises and the $\\beta I_{BQ}$ result would make $V_{CEQ}$ negative, which is impossible; the maximum collector current is $I_{CM}=V_{CC}/R_c$, and $\\beta I_{BQ}>I_{CM}$, so the device saturates.', '(2) $R_b=100\\,\\mathrm{k\\Omega}$ では $I_{BQ}$ が増え、$\\beta I_{BQ}$ から計算した $V_{CEQ}$ は負となり不可能。最大コレクタ電流 $I_{CM}=V_{CC}/R_c$ に対し $\\beta I_{BQ}>I_{CM}$ なので飽和区。', '(2) $R_b=100\\,\\mathrm{k\\Omega}$이면 $I_{BQ}$가 커져 $\\beta I_{BQ}$로 계산한 $V_{CEQ}$가 음수가 되어 불가능. 최대 컬렉터 전류 $I_{CM}=V_{CC}/R_c$보다 $\\beta I_{BQ}$가 크므로 포화 영역.'),
          tex: String.raw`I_{BQ}=\frac{12\,\mathrm{V}}{100\,\mathrm{k\Omega}}=120\,\mu\mathrm{A},\quad I_{CQ}=\beta I_{BQ}=9.6\,\mathrm{mA},\quad I_{CM}=\frac{V_{CC}}{R_c}=\frac{12\,\mathrm{V}}{2\,\mathrm{k\Omega}}=6\,\mathrm{mA}`,
        },
      ],
      answerTex: String.raw`Q_1(40\,\mu\mathrm{A},\ 3.2\,\mathrm{mA},\ 5.6\,\mathrm{V})\ \text{放大区},\qquad Q_2(120\,\mu\mathrm{A},\ 6\,\mathrm{mA},\ 0\,\mathrm{V})\ \text{饱和区}`,
    },
    {
      title: loc('阻容耦合共射电路的动态指标', 'Dynamic metrics of an RC-coupled CE amplifier', 'CR 結合共射回路の動特性指標', 'RC 결합 공통 이미터 회로의 동적 지표'),
      problem: loc(
        '阻容耦合共射电路：$V_{CC}=+12\\,\\mathrm{V}$，$R_b=300\\,\\mathrm{k\\Omega}$，$R_c=4\\,\\mathrm{k\\Omega}$，$R_L=4\\,\\mathrm{k\\Omega}$，$R_s=500\\,\\mathrm{\\Omega}$，$C_{b1}=C_{b2}=50\\,\\mathrm{\\mu F}$，$\\beta=50$。求 Q 点、$r_{be}$、$A_v$、$A_{vs}$、$R_i$、$R_o$。',
        'An RC-coupled CE amplifier has $V_{CC}=+12\\,\\mathrm{V}$, $R_b=300\\,\\mathrm{k\\Omega}$, $R_c=4\\,\\mathrm{k\\Omega}$, $R_L=4\\,\\mathrm{k\\Omega}$, $R_s=500\\,\\mathrm{\\Omega}$, $C_{b1}=C_{b2}=50\\,\\mathrm{\\mu F}$, $\\beta=50$. Find Q, $r_{be}$, $A_v$, $A_{vs}$, $R_i$, $R_o$.',
        'CR 結合共射回路：$V_{CC}=+12\\,\\mathrm{V}$、$R_b=300\\,\\mathrm{k\\Omega}$、$R_c=4\\,\\mathrm{k\\Omega}$、$R_L=4\\,\\mathrm{k\\Omega}$、$R_s=500\\,\\mathrm{\\Omega}$、$C_{b1}=C_{b2}=50\\,\\mathrm{\\mu F}$、$\\beta=50$。Q 点、$r_{be}$、$A_v$、$A_{vs}$、$R_i$、$R_o$ を求めよ。',
        'RC 결합 공통 이미터 회로: $V_{CC}=+12\\,\\mathrm{V}$, $R_b=300\\,\\mathrm{k\\Omega}$, $R_c=4\\,\\mathrm{k\\Omega}$, $R_L=4\\,\\mathrm{k\\Omega}$, $R_s=500\\,\\mathrm{\\Omega}$, $C_{b1}=C_{b2}=50\\,\\mathrm{\\mu F}$, $\\beta=50$. Q점, $r_{be}$, $A_v$, $A_{vs}$, $R_i$, $R_o$를 구하라.',
      ),
      steps: [
        {
          text: loc('先由直流通路求 Q 点。', 'Find Q from the DC path first.', 'まず直流通路から Q 点を求めます。', '먼저 직류 경로로 Q점을 구합니다.'),
          tex: String.raw`I_{BQ}=\frac{V_{CC}-V_{BE}}{R_b}\approx\frac{12\,\mathrm{V}}{300\,\mathrm{k\Omega}}=40\,\mu\mathrm{A},\quad I_{CQ}=50\times40\,\mu\mathrm{A}=2\,\mathrm{mA},\quad V_{CEQ}=12\,\mathrm{V}-2\,\mathrm{mA}\times4\,\mathrm{k\Omega}=4\,\mathrm{V}`,
        },
        {
          text: loc('由 $I_{EQ}\\approx I_{CQ}=2\\,\\mathrm{mA}$ 估算 $r_{be}$；$R_b\\gg r_{be}$，输入电阻近似为 $r_{be}$，输出电阻为 $R_c$。', 'Estimate $r_{be}$ with $I_{EQ}\\approx I_{CQ}=2\\,\\mathrm{mA}$; since $R_b\\gg r_{be}$, the input resistance is about $r_{be}$ and the output resistance is $R_c$.', '$I_{EQ}\\approx I_{CQ}=2\\,\\mathrm{mA}$ で $r_{be}$ を概算。$R_b\\gg r_{be}$ なので入力抵抗はほぼ $r_{be}$、出力抵抗は $R_c$。', '$I_{EQ}\\approx I_{CQ}=2\\,\\mathrm{mA}$로 $r_{be}$를 추정. $R_b\\gg r_{be}$이므로 입력 저항은 약 $r_{be}$, 출력 저항은 $R_c$.'),
          tex: String.raw`r_{be}\approx200\,\Omega+(1+50)\frac{26\,\mathrm{mV}}{2\,\mathrm{mA}}=863\,\Omega,\quad R_i=R_b\parallel r_{be}\approx r_{be}=863\,\Omega,\quad R_o=R_c=4\,\mathrm{k\Omega}`,
        },
        {
          text: loc('由 H 参数等效电路求 $A_v$，再用输入分压求源电压增益 $A_{vs}$。', 'Find $A_v$ from the h-parameter equivalent circuit, then include input division for $A_{vs}$.', 'H パラメータ等価回路から $A_v$ を求め、入力分圧を考慮して $A_{vs}$ を求めます。', 'H 파라미터 등가회로에서 $A_v$를 구하고 입력 분압을 고려해 $A_{vs}$를 구합니다.'),
          tex: String.raw`A_v=-\frac{\beta(R_c\parallel R_L)}{r_{be}}=-\frac{50\times2\,\mathrm{k\Omega}}{863\,\Omega}=-115.87,\qquad A_{vs}=\frac{R_i}{R_i+R_s}A_v=\frac{863}{863+500}\times(-115.87)=-73.36`,
        },
      ],
      answerTex: String.raw`Q(40\,\mu\mathrm{A},\,2\,\mathrm{mA},\,4\,\mathrm{V}),\quad r_{be}=863\,\Omega,\quad A_v=-115.87,\quad A_{vs}=-73.36,\quad R_i=863\,\Omega,\quad R_o=4\,\mathrm{k\Omega}`,
    },
    {
      title: loc('共基极电路的电流跟随与电压放大', 'Current following and voltage gain of a CB amplifier', '共基極回路の電流フォロワと電圧増幅', '공통 베이스 회로의 전류 추종과 전압 증폭'),
      problem: loc(
        '共基极放大电路中，若 $\\Delta v_I=20\\,\\mathrm{mV}$ 使 $\\Delta i_E=-1\\,\\mathrm{mA}$，$\\alpha=0.98$，负载 $R_L=1\\,\\mathrm{k\\Omega}$。求 $\\Delta i_C$、$\\Delta v_O$ 与电压增益 $A_v$。',
        'In a CB amplifier, $\\Delta v_I=20\\,\\mathrm{mV}$ produces $\\Delta i_E=-1\\,\\mathrm{mA}$; take $\\alpha=0.98$ and $R_L=1\\,\\mathrm{k\\Omega}$. Find $\\Delta i_C$, $\\Delta v_O$, and the voltage gain $A_v$.',
        '共基極増幅回路で $\\Delta v_I=20\\,\\mathrm{mV}$ により $\\Delta i_E=-1\\,\\mathrm{mA}$、$\\alpha=0.98$、負荷 $R_L=1\\,\\mathrm{k\\Omega}$。$\\Delta i_C$、$\\Delta v_O$、電圧利得 $A_v$ を求めよ。',
        '공통 베이스 증폭 회로에서 $\\Delta v_I=20\\,\\mathrm{mV}$로 $\\Delta i_E=-1\\,\\mathrm{mA}$, $\\alpha=0.98$, 부하 $R_L=1\\,\\mathrm{k\\Omega}$. $\\Delta i_C$, $\\Delta v_O$, 전압 이득 $A_v$를 구하라.',
      ),
      steps: [
        {
          text: loc('输入电流变化经 $\\alpha$ 传到集电极。', 'The input current change is transferred to the collector through $\\alpha$.', '入力電流の変化は $\\alpha$ 倍されてコレクタへ伝わります。', '입력 전류 변화가 $\\alpha$를 통해 컬렉터로 전달됩니다.'),
          tex: String.raw`\Delta i_C=\alpha\,\Delta i_E=0.98\times(-1\,\mathrm{mA})=-0.98\,\mathrm{mA}`,
        },
        {
          text: loc('集电极电流变化在负载上得到同相的输出电压。', 'The collector current change produces an in-phase output voltage across the load.', 'コレクタ電流の変化が負荷に同相の出力電圧を生じます。', '컬렉터 전류 변화가 부하에 동상 출력 전압을 만듭니다.'),
          tex: String.raw`\Delta v_O=-\Delta i_C R_L=0.98\,\mathrm{mA}\times1\,\mathrm{k\Omega}=0.98\,\mathrm{V},\qquad A_v=\frac{\Delta v_O}{\Delta v_I}=\frac{0.98\,\mathrm{V}}{20\,\mathrm{mV}}=49`,
        },
      ],
      answerTex: String.raw`\Delta i_C=-0.98\,\mathrm{mA},\qquad \Delta v_O=0.98\,\mathrm{V},\qquad A_v=49`,
    },
  ],
};

export default lecture;
