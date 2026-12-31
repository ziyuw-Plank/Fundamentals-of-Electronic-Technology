import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'analog-1',
  focus: loc(
    '从信号与频谱出发，建立放大电路的双口模型，并用增益、输入电阻、输出电阻、通频带和非线性失真描述一个放大电路。',
    'Start from signals and spectra, build the two-port model of an amplifier, and describe it by gain, input resistance, output resistance, bandwidth, and nonlinear distortion.',
    '信号とスペクトルから出発し、増幅回路の 2 端子対モデルを立て、利得・入力抵抗・出力抵抗・帯域幅・非線形ひずみで表します。',
    '신호와 스펙트럼에서 출발해 증폭 회로의 2단자망 모델을 세우고 이득·입력 저항·출력 저항·대역폭·비선형 왜곡으로 설명합니다.',
  ),
  outline: [
    {
      num: '1.1',
      title: loc('信号', 'Signals', '信号', '신호'),
      points: locList(
        ['信号是信息的载体，本课程处理的是电信号。', '信号源可用戴维南电压源（$v_s$ 串联 $R_{si}$）或诺顿电流源（$i_s$ 并联 $R_{si}$）等效，$i_s=v_s/R_{si}$。'],
        ['A signal carries information; this course deals with electrical signals.', 'A source is modeled by a Thevenin voltage source ($v_s$ in series with $R_{si}$) or a Norton current source ($i_s$ in parallel with $R_{si}$), with $i_s=v_s/R_{si}$.'],
        ['信号は情報の担い手で、本講義では電気信号を扱います。', '信号源はテブナンの電圧源（$v_s$ と $R_{si}$ の直列）またはノートンの電流源（$i_s$ と $R_{si}$ の並列）で表し、$i_s=v_s/R_{si}$ です。'],
        ['신호는 정보의 운반체이며 이 과목은 전기 신호를 다룹니다.', '신호원은 테브난 전압원($v_s$와 $R_{si}$ 직렬) 또는 노턴 전류원($i_s$와 $R_{si}$ 병렬)으로 나타내며 $i_s=v_s/R_{si}$입니다.'],
      ),
    },
    {
      num: '1.2',
      title: loc('信号的频谱', 'Signal spectrum', '信号のスペクトル', '신호의 스펙트럼'),
      points: locList(
        ['正弦信号：$v(t)=V_m\\sin(\\omega_0 t+\\theta)$，$T=2\\pi/\\omega_0=1/f_0$。', '方波可展开为傅里叶级数：直流分量 $V_S/2$，基波及奇次谐波幅度按 $1/n$ 衰减。', '周期信号频谱是离散的，非周期信号频谱是连续的，可用 FFT 求频谱。'],
        ['Sinusoid: $v(t)=V_m\\sin(\\omega_0 t+\\theta)$, $T=2\\pi/\\omega_0=1/f_0$.', 'A square wave expands into a Fourier series: DC $V_S/2$ plus fundamental and odd harmonics falling as $1/n$.', 'Periodic signals have discrete spectra; aperiodic signals have continuous spectra, obtainable by FFT.'],
        ['正弦波：$v(t)=V_m\\sin(\\omega_0 t+\\theta)$、$T=2\\pi/\\omega_0=1/f_0$。', '方形波はフーリエ級数で表され、直流 $V_S/2$ と奇数次高調波が $1/n$ で減衰します。', '周期信号のスペクトルは離散的、非周期信号は連続的で、FFT で求められます。'],
        ['정현파: $v(t)=V_m\\sin(\\omega_0 t+\\theta)$, $T=2\\pi/\\omega_0=1/f_0$.', '구형파는 푸리에 급수로 전개되며 직류 $V_S/2$와 홀수 고조파가 $1/n$로 감쇠합니다.', '주기 신호의 스펙트럼은 이산적이고 비주기 신호는 연속적이며 FFT로 구할 수 있습니다.'],
      ),
    },
    {
      num: '1.3',
      title: loc('模拟信号和数字信号', 'Analog and digital signals', 'アナログ信号とディジタル信号', '아날로그 신호와 디지털 신호'),
      points: locList(
        ['模拟信号在时间和幅值上连续；数字信号在时间和幅值上都离散。', '处理模拟信号的电子电路称为模拟电路。'],
        ['Analog signals are continuous in time and amplitude; digital signals are discrete in both.', 'Electronic circuits that process analog signals are analog circuits.'],
        ['アナログ信号は時間・振幅とも連続、ディジタル信号はどちらも離散的です。', 'アナログ信号を処理する電子回路をアナログ回路といいます。'],
        ['아날로그 신호는 시간과 진폭이 연속이고 디지털 신호는 둘 다 이산적입니다.', '아날로그 신호를 처리하는 전자 회로를 아날로그 회로라고 합니다.'],
      ),
    },
    {
      num: '1.4',
      title: loc('放大电路模型', 'Amplifier models', '増幅回路モデル', '증폭 회로 모델'),
      points: locList(
        ['四种增益：电压增益 $A_v=v_o/v_i$、电流增益 $A_i=i_o/i_i$、互阻增益 $A_r=v_o/i_i$、互导增益 $A_g=i_o/v_i$。', '电压放大模型：$A_v=A_{vo}R_L/(R_o+R_L)$，$v_i=R_i/(R_{si}+R_i)\\cdot v_s$。', '为减小负载影响希望 $R_o\\ll R_L$（理想 $R_o=0$）；为减小信号源衰减希望 $R_i\\gg R_{si}$（理想 $R_i\\to\\infty$）。', '电流放大模型：$A_i=A_{is}R_o/(R_o+R_L)$，$i_i=R_{si}/(R_{si}+R_i)\\cdot i_s$；理想 $R_o\\to\\infty$、$R_i\\to0$。'],
        ['Four gains: voltage $A_v=v_o/v_i$, current $A_i=i_o/i_i$, transresistance $A_r=v_o/i_i$, transconductance $A_g=i_o/v_i$.', 'Voltage amplifier: $A_v=A_{vo}R_L/(R_o+R_L)$ and $v_i=R_i/(R_{si}+R_i)\\cdot v_s$.', 'Want $R_o\\ll R_L$ (ideal $R_o=0$) and $R_i\\gg R_{si}$ (ideal $R_i\\to\\infty$).', 'Current amplifier: $A_i=A_{is}R_o/(R_o+R_L)$ and $i_i=R_{si}/(R_{si}+R_i)\\cdot i_s$; ideal $R_o\\to\\infty$, $R_i\\to0$.'],
        ['4 つの利得：電圧 $A_v=v_o/v_i$、電流 $A_i=i_o/i_i$、相互抵抗 $A_r=v_o/i_i$、相互コンダクタンス $A_g=i_o/v_i$。', '電圧増幅モデル：$A_v=A_{vo}R_L/(R_o+R_L)$、$v_i=R_i/(R_{si}+R_i)\\cdot v_s$。', '負荷の影響を減らすには $R_o\\ll R_L$（理想 $R_o=0$）、信号源の減衰を減らすには $R_i\\gg R_{si}$（理想 $R_i\\to\\infty$）です。', '電流増幅モデル：$A_i=A_{is}R_o/(R_o+R_L)$、$i_i=R_{si}/(R_{si}+R_i)\\cdot i_s$；理想 $R_o\\to\\infty$、$R_i\\to0$。'],
        ['네 가지 이득: 전압 $A_v=v_o/v_i$, 전류 $A_i=i_o/i_i$, 상호저항 $A_r=v_o/i_i$, 상호컨덕턴스 $A_g=i_o/v_i$.', '전압 증폭 모델: $A_v=A_{vo}R_L/(R_o+R_L)$, $v_i=R_i/(R_{si}+R_i)\\cdot v_s$.', '부하 영향은 $R_o\\ll R_L$(이상 $R_o=0$), 신호원 감쇠는 $R_i\\gg R_{si}$(이상 $R_i\\to\\infty$)일 때 작아집니다.', '전류 증폭 모델: $A_i=A_{is}R_o/(R_o+R_L)$, $i_i=R_{si}/(R_{si}+R_i)\\cdot i_s$; 이상 $R_o\\to\\infty$, $R_i\\to0$.'],
      ),
    },
    {
      num: '1.5',
      title: loc('放大电路的主要性能指标', 'Performance metrics', '主な性能指標', '주요 성능 지표'),
      points: locList(
        ['输入电阻 $R_i=v_i/i_i$；输出电阻 $R_o=v_t/i_t$（令 $v_s=0$、负载开路，在输出端加测试电压）。', '增益的分贝表示：电压/电流增益 $20\\lg|A|$ dB，功率增益 $10\\lg A_P$ dB。', '频率响应 $A_v(j\\omega)=|A_v(\\omega)|\\angle\\varphi(\\omega)$；$f_L$、$f_H$ 为 3 dB 点，$BW=f_H-f_L$。', '线性失真包括幅度失真与相位失真；非线性失真系数 $\\gamma=\\sqrt{\\sum_{k=2}^{\\infty}V_{ok}^2}/V_{o1}\\times100\\%$。'],
        ['Input resistance $R_i=v_i/i_i$; output resistance $R_o=v_t/i_t$ (set $v_s=0$, open the load, apply a test source).', 'Decibels: voltage/current gain $20\\lg|A|$ dB, power gain $10\\lg A_P$ dB.', 'Frequency response $A_v(j\\omega)=|A_v(\\omega)|\\angle\\varphi(\\omega)$; $f_L,f_H$ are the 3 dB points, $BW=f_H-f_L$.', 'Linear distortion = amplitude + phase distortion; nonlinear distortion factor $\\gamma=\\sqrt{\\sum_{k=2}^{\\infty}V_{ok}^2}/V_{o1}\\times100\\%$.'],
        ['入力抵抗 $R_i=v_i/i_i$、出力抵抗 $R_o=v_t/i_t$（$v_s=0$、負荷開放で出力端に試験電圧を加える）。', 'デシベル表示：電圧・電流利得 $20\\lg|A|$ dB、電力利得 $10\\lg A_P$ dB。', '周波数応答 $A_v(j\\omega)=|A_v(\\omega)|\\angle\\varphi(\\omega)$。$f_L,f_H$ は 3 dB 点、$BW=f_H-f_L$。', '線形ひずみは振幅ひずみと位相ひずみ。非線形ひずみ率 $\\gamma=\\sqrt{\\sum_{k=2}^{\\infty}V_{ok}^2}/V_{o1}\\times100\\%$。'],
        ['입력 저항 $R_i=v_i/i_i$, 출력 저항 $R_o=v_t/i_t$($v_s=0$, 부하 개방 후 출력단에 시험 전압 인가).', '데시벨: 전압·전류 이득 $20\\lg|A|$ dB, 전력 이득 $10\\lg A_P$ dB.', '주파수 응답 $A_v(j\\omega)=|A_v(\\omega)|\\angle\\varphi(\\omega)$; $f_L,f_H$는 3 dB 점, $BW=f_H-f_L$.', '선형 왜곡은 진폭·위상 왜곡이며 비선형 왜곡률 $\\gamma=\\sqrt{\\sum_{k=2}^{\\infty}V_{ok}^2}/V_{o1}\\times100\\%$입니다.'],
      ),
    },
  ],
  figures: [
    {
      id: 'a1-source-model',
      title: loc('信号源的两种等效模型', 'Two equivalent source models', '信号源の 2 つの等価モデル', '신호원의 두 가지 등가 모델'),
      tag: 'circuit',
      points: locList(
        ['戴维南模型：理想电压源 $v_s$ 与内阻 $R_{si}$ 串联。', '诺顿模型：理想电流源 $i_s$ 与内阻 $R_{si}$ 并联。', '两种模型对外电路完全等效，互换关系为 $i_s=v_s/R_{si}$。'],
        ['Thevenin: ideal voltage source $v_s$ in series with $R_{si}$.', 'Norton: ideal current source $i_s$ in parallel with $R_{si}$.', 'They are externally equivalent; conversion is $i_s=v_s/R_{si}$.'],
        ['テブナン：理想電圧源 $v_s$ と内部抵抗 $R_{si}$ の直列。', 'ノートン：理想電流源 $i_s$ と内部抵抗 $R_{si}$ の並列。', '外部から見て等価で、$i_s=v_s/R_{si}$ で変換できます。'],
        ['테브난: 이상 전압원 $v_s$와 내부 저항 $R_{si}$ 직렬.', '노턴: 이상 전류원 $i_s$와 내부 저항 $R_{si}$ 병렬.', '외부에서는 등가이며 $i_s=v_s/R_{si}$로 변환합니다.'],
      ),
      formulas: [
        formula(String.raw`i_s=\frac{v_s}{R_{si}}`, '电源模型互换', 'Source conversion', '電源の相互変換', '전원 모델 변환'),
      ],
    },
    {
      id: 'a1-amp-model',
      title: loc('电压放大电路的双口模型', 'Two-port model of a voltage amplifier', '電圧増幅回路の 2 端子対モデル', '전압 증폭 회로의 2단자망 모델'),
      tag: 'model',
      points: locList(
        ['输入端等效为 $R_i$，信号源经 $R_{si}$ 分压后得到 $v_i$。', '输出端等效为受控电压源 $A_{vo}v_i$ 串联 $R_o$，再接负载 $R_L$。', '负载越小或 $R_o$ 越大，输出电压增益下降越明显；信号源内阻越大或 $R_i$ 越小，输入电压衰减越严重。'],
        ['The input port is modeled by $R_i$; $R_{si}$ and $R_i$ divide $v_s$ to produce $v_i$.', 'The output port is a controlled source $A_{vo}v_i$ in series with $R_o$, driving $R_L$.', 'A small $R_L$ or large $R_o$ lowers voltage gain; a large $R_{si}$ or small $R_i$ attenuates $v_i$.'],
        ['入力端は $R_i$ で表され、$R_{si}$ と $R_i$ が $v_s$ を分圧して $v_i$ を作ります。', '出力端は $A_{vo}v_i$ と $R_o$ の直列で、負荷 $R_L$ に接続されます。', '$R_L$ が小さいか $R_o$ が大きいと利得が下がり、$R_{si}$ が大きいか $R_i$ が小さいと入力が減衰します。'],
        ['입력단은 $R_i$로 모델링되며 $R_{si}$와 $R_i$가 $v_s$를 분압해 $v_i$를 만듭니다.', '출력단은 제어 전원 $A_{vo}v_i$와 $R_o$의 직렬로 $R_L$을 구동합니다.', '$R_L$이 작거나 $R_o$가 크면 이득이 줄고, $R_{si}$가 크거나 $R_i$가 작으면 입력이 감쇠합니다.'],
      ),
      formulas: [
        formula(String.raw`A_v=\frac{v_o}{v_i}=A_{vo}\frac{R_L}{R_o+R_L}`, '带负载电压增益', 'Loaded voltage gain', '負荷付き電圧利得', '부하 시 전압 이득'),
        formula(String.raw`v_i=\frac{R_i}{R_{si}+R_i}v_s`, '输入分压', 'Input division', '入力分圧', '입력 분압'),
      ],
    },
    {
      id: 'a1-freq-response',
      title: loc('幅频响应与通频带', 'Magnitude response and bandwidth', '振幅周波数特性と帯域幅', '진폭 응답과 대역폭'),
      tag: 'curve',
      points: locList(
        ['中频区增益基本不随频率变化；低频区由耦合/旁路电容影响，高频区由器件极间电容影响。', '增益下降到中频值的 $1/\\sqrt2$（即下降 3 dB）所对应的频率为 $f_L$、$f_H$。', '通频带 $BW=f_H-f_L$；当 $f_H\\gg f_L$ 时 $BW\\approx f_H$。', '不同频率分量增益或时延不同会造成幅度失真与相位失真，属于线性失真。'],
        ['Midband gain is nearly constant; coupling/bypass capacitors shape the low end and device capacitances shape the high end.', 'The frequencies where gain falls to $1/\\sqrt2$ (−3 dB) of midband are $f_L$ and $f_H$.', 'Bandwidth $BW=f_H-f_L$; if $f_H\\gg f_L$, $BW\\approx f_H$.', 'Different gain or delay across frequencies causes amplitude or phase distortion (linear distortion).'],
        ['中域では利得がほぼ一定で、低域は結合・バイパスコンデンサ、高域は素子容量が影響します。', '中域利得の $1/\\sqrt2$（−3 dB）まで下がる周波数が $f_L$ と $f_H$ です。', '帯域幅 $BW=f_H-f_L$。$f_H\\gg f_L$ のとき $BW\\approx f_H$ です。', '周波数による利得・遅延の違いは振幅ひずみ・位相ひずみ（線形ひずみ）を生みます。'],
        ['중역 이득은 거의 일정하고 저역은 결합·바이패스 커패시터, 고역은 소자 정전용량이 영향을 줍니다.', '중역 이득의 $1/\\sqrt2$(−3 dB)가 되는 주파수가 $f_L$, $f_H$입니다.', '대역폭 $BW=f_H-f_L$이며 $f_H\\gg f_L$이면 $BW\\approx f_H$입니다.', '주파수에 따른 이득·지연 차이는 진폭·위상 왜곡(선형 왜곡)을 만듭니다.'],
      ),
      formulas: [
        formula(String.raw`BW=f_H-f_L\approx f_H\quad(f_H\gg f_L)`, '通频带', 'Bandwidth', '周波数帯域幅', '대역폭'),
        formula(String.raw`A_v(\mathrm{dB})=20\lg\left|\frac{v_o}{v_i}\right|`, '电压增益的分贝表示', 'Voltage gain in dB', '電圧利得の dB 表示', '전압 이득의 dB 표기'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`A_v=\frac{v_o}{v_i},\quad A_i=\frac{i_o}{i_i},\quad A_r=\frac{v_o}{i_i},\quad A_g=\frac{i_o}{v_i}`, '四种增益', 'Four gain definitions', '4 つの利得', '네 가지 이득'),
    formula(String.raw`A_v=A_{vo}\frac{R_L}{R_o+R_L},\qquad v_i=\frac{R_i}{R_{si}+R_i}v_s`, '电压放大模型的负载与输入分压', 'Loading and input division', '負荷と入力分圧', '부하와 입력 분압'),
    formula(String.raw`R_i=\frac{v_i}{i_i},\qquad R_o=\frac{v_t}{i_t}`, '输入电阻与输出电阻', 'Input and output resistance', '入力抵抗と出力抵抗', '입력·출력 저항'),
    formula(String.raw`A_v(\mathrm{dB})=20\lg|A_v|,\qquad A_P(\mathrm{dB})=10\lg A_P`, '分贝表示', 'Decibel notation', 'デシベル表示', '데시벨 표기'),
    formula(String.raw`BW=f_H-f_L`, '通频带', 'Bandwidth', '周波数帯域幅', '대역폭'),
    formula(String.raw`\gamma=\frac{\sqrt{\sum_{k=2}^{\infty}V_{ok}^{2}}}{V_{o1}}\times100\%`, '非线性失真系数', 'Nonlinear distortion factor', '非線形ひずみ率', '비선형 왜곡률'),
  ],
  examples: [
    {
      title: loc('信号源内阻与输入电阻的分压', 'Source resistance and input division', '信号源抵抗と入力抵抗の分圧', '신호원 저항과 입력 저항의 분압'),
      problem: loc(
        '信号源 $v_s=1\\,\\mathrm{V}$、内阻 $R_{si}=1\\,\\mathrm{k\\Omega}$，放大电路输入电阻 $R_i=9\\,\\mathrm{k\\Omega}$。求输入端电压 $v_i$ 及衰减的 dB 数。',
        'A source $v_s=1\\,\\mathrm{V}$ with $R_{si}=1\\,\\mathrm{k\\Omega}$ drives an amplifier with $R_i=9\\,\\mathrm{k\\Omega}$. Find $v_i$ and the attenuation in dB.',
        '信号源 $v_s=1\\,\\mathrm{V}$、内部抵抗 $R_{si}=1\\,\\mathrm{k\\Omega}$、増幅器の入力抵抗 $R_i=9\\,\\mathrm{k\\Omega}$ のとき、$v_i$ と減衰量を求めよ。',
        '신호원 $v_s=1\\,\\mathrm{V}$, 내부 저항 $R_{si}=1\\,\\mathrm{k\\Omega}$, 증폭기 입력 저항 $R_i=9\\,\\mathrm{k\\Omega}$일 때 $v_i$와 감쇠 dB를 구하라.',
      ),
      steps: [
        {
          text: loc('输入回路是 $R_{si}$ 与 $R_i$ 的串联分压。', 'The input loop is a series divider of $R_{si}$ and $R_i$.', '入力回路は $R_{si}$ と $R_i$ の直列分圧です。', '입력 회로는 $R_{si}$와 $R_i$의 직렬 분압입니다.'),
          tex: String.raw`v_i=\frac{R_i}{R_{si}+R_i}v_s=\frac{9}{1+9}\times1=0.9\,\mathrm{V}`,
        },
        {
          text: loc('用分贝表示输入衰减。', 'Express the attenuation in dB.', 'dB で減衰量を表します。', '감쇠를 dB로 나타냅니다.'),
          tex: String.raw`20\lg\frac{v_i}{v_s}=20\lg0.9\approx-0.92\,\mathrm{dB}`,
        },
      ],
      answerTex: String.raw`v_i=0.9\,\mathrm{V},\qquad -0.92\,\mathrm{dB}`,
    },
    {
      title: loc('“放大 −20 倍”与“增益 −20 dB”', '“Gain of −20” versus “−20 dB”', '「−20 倍」と「−20 dB」', '‘−20배’와 ‘−20 dB’'),
      problem: loc(
        '甲放大电路的电压增益为 −20 倍，乙放大电路的电压增益为 −20 dB。哪个电路的电压增益绝对值更大？',
        'Amplifier A has voltage gain −20 (linear) and amplifier B has −20 dB. Which one has the larger gain magnitude?',
        '増幅器 A の電圧利得は −20 倍、増幅器 B は −20 dB です。電圧利得の絶対値が大きいのはどちらか。',
        '증폭기 A의 전압 이득은 −20배, 증폭기 B는 −20 dB입니다. 전압 이득의 절댓값이 더 큰 것은?',
      ),
      steps: [
        {
          text: loc('甲是线性倍数，直接取绝对值；乙的分贝值换算成线性倍数。', 'A is already a linear ratio; convert B from dB to a linear ratio.', 'A は線形倍率そのもの、B は dB を線形倍率に換算します。', 'A는 선형 배율 그대로이고 B는 dB를 선형 배율로 환산합니다.'),
          tex: String.raw`|A_{vA}|=20,\qquad |A_{vB}|=10^{-20/20}=0.1`,
        },
        {
          text: loc('所以甲远大于乙；负号只表示反相，不表示“放大倍数更小”。', 'A is much larger; the minus sign only indicates phase inversion, not small gain.', 'A がはるかに大きく、負号は位相反転だけを表します。', 'A가 훨씬 크며 음수 부호는 위상 반전만 뜻합니다.'),
          tex: String.raw`20>0.1`,
        },
      ],
      answerTex: String.raw`|A_{vA}|=20\gg|A_{vB}|=0.1`,
    },
  ],
};

export default lecture;
