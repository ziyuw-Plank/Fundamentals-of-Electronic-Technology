import type { ComponentDoc } from '../../types';

const mosfet: ComponentDoc = {
  id: 'mosfet',
  course: 'analog',
  category: 'transistor',
  chapter: 'analog-4',
  order: 10,
  level: 'core',
  name: { zh: '金属-氧化物-半导体场效应管（MOSFET）', en: 'Metal-Oxide-Semiconductor Field-Effect Transistor (MOSFET)', ja: '金属酸化膜半導体電界効果トランジスタ（MOSFET）', ko: '금속-산화물-반도체 전계효과 트랜지스터(MOSFET)' },
  alias: { zh: 'MOS 管 / MOSFET / 绝缘栅场效应管', en: 'MOSFET / MOS FET / IGFET', ja: 'MOSFET / MOS トランジスタ / 絶縁ゲート型 FET', ko: 'MOSFET / MOS 트랜지스터 / 절연 게이트 FET' },
  symbol: 'mosfet',
  tagline: {
    zh: '用栅极电压隔空控制沟道通断的“电压阀门”：栅极几乎不取电流，却是现代放大电路与 CMOS 数字芯片的绝对主角。',
    en: 'A voltage-controlled valve that opens or closes a channel through an insulating gate: it draws almost no gate current and powers nearly every modern amplifier and CMOS digital chip.',
    ja: '絶縁ゲート越しにゲート電圧でチャネルの開閉を制御する「電圧バルブ」。ゲート電流はほとんど流れず、現代の増幅回路と CMOS ディジタル IC の主役です。',
    ko: '절연 게이트 너머로 게이트 전압이 채널의 열림과 닫힘을 제어하는 ‘전압 밸브’. 게이트 전류를 거의 끌어오지 않으며 현대 증폭 회로와 CMOS 디지털 칩의 절대 주역입니다.',
  },
  analogy: {
    zh: '把 MOSFET 的漏极—源极沟道想成一条水管，栅极则像一块隔着橡胶膜压在管壁上的“踏板”：你只要在踏板上加电压（施加电场），不用往管子里灌水，就能把水管压窄或放开。因为中间隔着绝缘氧化层，踩踏板几乎不耗水流（$i_G\\approx0$），所以输入电阻可高达 $10^{12}\\ \\Omega$ 以上。',
    en: 'Think of the drain–source channel as a water pipe and the gate as a pedal pressing on the pipe wall through a rubber membrane: applying a voltage (an electric field) to the pedal narrows or opens the pipe without pouring any water into it. Because an insulating oxide separates the pedal from the pipe, pressing it costs almost no flow ($i_G\\approx0$), so the input resistance reaches $10^{12}\\ \\Omega$ or more.',
    ja: 'MOSFET のドレイン—ソース間チャネルを水道管、ゲートをゴム膜越しに管壁を押す「ペダル」だと考えてください。ペダルに電圧（電界）をかけるだけで、管に水を注ぎ込まなくても管を細めたり広げたりできます。間に絶縁酸化膜があるため、ペダルを踏むのにほとんど水流を使わず（$i_G\\approx0$）、入力抵抗は $10^{12}\\ \\Omega$ 以上にもなります。',
    ko: 'MOSFET의 드레인-소스 채널을 수도관, 게이트를 고무막 너머로 관벽을 누르는 ‘페달’이라고 생각해 보세요. 페달에 전압(전기장)을 걸기만 하면 관 안에 물을 붓지 않고도 관을 좁히거나 열 수 있습니다. 사이에 절연 산화막이 있어 페달을 밟는 데 물이 거의 들지 않으며($i_G\\approx0$), 입력 저항은 $10^{12}\\ \\Omega$ 이상에 달합니다.',
  },
  overview: {
    zh: '金属-氧化物-半导体场效应管（MOSFET）的栅极通过一层薄二氧化硅绝缘层与沟道隔开，是电压控制器件；物理上为四端（栅 G、漏 D、源 S、体/衬底 B，分立器件常把 B 与 S 在内部短接，只引出三个引脚）。按沟道极性分 N 沟道、P 沟道；按零栅压时是否已有导电沟道分增强型（常闭，N 沟道 $V_{TN}>0$、P 沟道 $V_{TP}<0$）与耗尽型（常开，N 沟道 $V_{TN}<0$、P 沟道 $V_{TP}>0$），共四种。因为栅极绝缘，$i_G\\approx0$，直流输入电阻可达 $10^{12}\\ \\Omega$ 以上；漏极电流由栅源电压控制：饱和区 $I_D=K_n(V_{GS}-V_{TN})^2$，截止区 $I_D=0$，可变电阻（三极管）区则像一个受 $V_{GS}$ 控制的电阻。它广泛用于高输入阻抗放大、CMOS 数字逻辑（互补的 NMOS/PMOS 对）、电源开关与功率变换、存储器单元和模拟开关。关键注意点：栅极氧化层极薄，静电放电（ESD）就能击穿；平方律只在 $V_{GS}>V_{TN}$ 且 $V_{DS}\\ge V_{GS}-V_{TN}$ 时成立；分立功率 MOSFET 内部还有从源到漏的体二极管，桥式与电机驱动中必须考虑它的续流或倒灌作用。',
    en: 'A metal-oxide-semiconductor field-effect transistor (MOSFET) is a voltage-controlled device whose gate is separated from the channel by a thin silicon-dioxide insulator. It is physically a four-terminal device (gate G, drain D, source S, body/substrate B, with B often tied to S inside discrete packages so only three pins emerge). By channel polarity there are N-channel and P-channel types; by whether a channel exists at zero gate voltage there are enhancement-mode (normally off; $V_{TN}>0$ for N, $V_{TP}<0$ for P) and depletion-mode (normally on; $V_{TN}<0$ for N, $V_{TP}>0$ for P) versions — four types in total. Because the gate is insulated, $i_G\\approx0$ and the DC input resistance exceeds $10^{12}\\ \\Omega$. The gate–source voltage controls the drain current: in saturation $I_D=K_n(V_{GS}-V_{TN})^2$, in cutoff it is zero, and in the triode (variable-resistance) region the channel behaves as a resistor controlled by $V_{GS}$. MOSFETs dominate high-input-impedance amplifiers, CMOS digital logic (complementary NMOS/PMOS pairs), power switches and converters, memory cells, and analog switches. Key caveats: the thin gate oxide is easily destroyed by electrostatic discharge; the square law holds only when $V_{GS}>V_{TN}$ and $V_{DS}\\ge V_{GS}-V_{TN}$; and discrete power MOSFETs contain a source-to-drain body diode whose freewheeling or reverse-conduction effect must be checked in bridges and motor drives.',
    ja: '金属酸化膜半導体電界効果トランジスタ（MOSFET）は、ゲートが薄い二酸化シリコン絶縁膜でチャネルと隔てられた電圧制御素子です。物理的には 4 端子（ゲート G・ドレイン D・ソース S・ボディ／基板 B、分立品では内部で B を S に短絡して 3 本のピンだけを出すことが多い）です。チャネルの極性で N チャネル形と P チャネル形、ゲート電圧ゼロでチャネルがあるかどうかでエンハンスメント形（ノーマリオフ、N 形は $V_{TN}>0$、P 形は $V_{TP}<0$）とディプレッション形（ノーマリオン、N 形は $V_{TN}<0$、P 形は $V_{TP}>0$）に分かれ、計 4 種類です。ゲートが絶縁されているので $i_G\\approx0$、直流入力抵抗は $10^{12}\\ \\Omega$ 以上あります。ドレイン電流はゲート・ソース間電圧で制御され、飽和領域では $I_D=K_n(V_{GS}-V_{TN})^2$、遮断領域では 0、可変抵抗（トライオード）領域では $V_{GS}$ で制御される抵抗のように振る舞います。高入力インピーダンス増幅器、CMOS ディジタル論理（相補 NMOS/PMOS 対）、電源スイッチと電力変換、メモリセル、アナログスイッチなどに広く使われます。注意点は、薄いゲート酸化膜が静電気放電（ESD）で壊れやすいこと、二乗則が成り立つのは $V_{GS}>V_{TN}$ かつ $V_{DS}\\ge V_{GS}-V_{TN}$ のときだけであること、そして分立パワー MOSFET にはソースからドレインへのボディダイオードが内蔵され、ブリッジ回路やモータ駆動でその還流や逆流を考慮する必要があることです。',
    ko: '금속-산화물-반도체 전계효과 트랜지스터(MOSFET)는 게이트가 얇은 이산화규소 절연막으로 채널과 분리된 전압 제어 소자입니다. 물리적으로는 4단자(게이트 G, 드레인 D, 소스 S, 바디/기판 B; 이산 소자는 보통 내부에서 B를 S에 단락해 세 핀만 내보냄)입니다. 채널 극성에 따라 N채널형과 P채널형, 게이트 전압 0에서 채널이 있는지에 따라 증가형(노멀리 오프, N형 $V_{TN}>0$, P형 $V_{TP}<0$)과 공핍형(노멀리 온, N형 $V_{TN}<0$, P형 $V_{TP}>0$)으로 나뉘어 모두 네 가지입니다. 게이트가 절연되어 $i_G\\approx0$이고 직류 입력 저항은 $10^{12}\\ \\Omega$를 넘습니다. 드레인 전류는 게이트-소스 전압이 제어하며, 포화 영역에서 $I_D=K_n(V_{GS}-V_{TN})^2$, 차단 영역에서 0, 가변 저항(트라이오드) 영역에서는 $V_{GS}$로 제어되는 저항처럼 동작합니다. 고입력 임피던스 증폭기, CMOS 디지털 논리(상보 NMOS/PMOS 쌍), 전원 스위치와 전력 변환, 메모리 셀, 아날로그 스위치 등에 널리 쓰입니다. 핵심 주의점은 얇은 게이트 산화막이 정전기 방전(ESD)으로 쉽게 파괴된다는 것, 제곱 법칙이 $V_{GS}>V_{TN}$이고 $V_{DS}\\ge V_{GS}-V_{TN}$일 때만 성립한다는 것, 그리고 이산 파워 MOSFET에는 소스에서 드레인으로 향하는 내장 바디 다이오드가 있어 브리지나 모터 구동에서 그 환류·역류 작용을 고려해야 한다는 것입니다.',
  },
  principle: [
    {
      title: { zh: '① 结构与四大类型：增强/耗尽 × N/P 沟道', en: '① Structure and the four types: enhancement/depletion × N/P channel', ja: '① 構造と 4 つのタイプ：エンハンスメント／ディプレッション × N／P チャネル', ko: '① 구조와 네 가지 유형: 증가/공핍 × N/P 채널' },
      text: {
        zh: 'MOSFET 在源极 S 与漏极 D 之间设有一条可导电的沟道，沟道上方隔着二氧化硅栅氧化层引出栅极 G，栅极与沟道、源漏之间直流绝缘，所以 $i_G\\approx0$。按沟道类型分 N 沟道（电子导电，正常偏置为 $V_{DS}>0$、$V_{GS}$ 向正方向增强）和 P 沟道（空穴导电，$V_{DS}<0$、$V_{GS}$ 向负方向增强）；按零栅压时有无沟道分增强型与耗尽型，共四种：N 沟道增强型 $V_{TN}>0$，零栅压截止（常闭）；N 沟道耗尽型 $V_{TN}<0$，零栅压已导通，$i_D=K_nV_{TN}^2=I_{DSS}$（常开）；P 沟道增强型 $V_{TP}<0$，常闭；P 沟道耗尽型 $V_{TP}>0$，常开。由转移特性识别：先看 $v_{GS}=0$ 时 $i_D$ 是否为零——为零是增强型，不为零是耗尽型；再看 $i_D$ 随 $v_{GS}$ 变正还是变负而增大——变正为 N 沟道，变负为 P 沟道；转移曲线与横轴交点即开启/夹断电压。例：$V_{TN}=1$ V 的增强型 NMOS 在 $V_{GS}=0$ 时 $I_D=0$，必须把 $V_{GS}$ 抬到 1 V 以上才导通；$V_{TN}=-2$ V 的耗尽型 NMOS 在 $V_{GS}=0$ 已导通，要加 $-2$ V 才夹断。',
        en: 'A MOSFET has a conducting channel between source S and drain D with a gate G above it, separated by a silicon-dioxide gate oxide; the gate is DC-insulated from channel, source, and drain, so $i_G\\approx0$. By channel type there are N-channel devices (electrons conduct; normal bias has $V_{DS}>0$ and $V_{GS}$ more positive turns them on harder) and P-channel devices (holes conduct; $V_{DS}<0$ and $V_{GS}$ more negative turns them on harder). By whether a channel exists at zero gate voltage there are enhancement and depletion versions, four types in all: N-channel enhancement, $V_{TN}>0$, off at zero gate (normally off); N-channel depletion, $V_{TN}<0$, on at zero gate with $i_D=K_nV_{TN}^2=I_{DSS}$ (normally on); P-channel enhancement, $V_{TP}<0$, normally off; P-channel depletion, $V_{TP}>0$, normally on. To identify a device from its transfer curve: check whether $i_D$ is zero at $v_{GS}=0$ — zero means enhancement, nonzero means depletion; then see whether making $v_{GS}$ more positive or more negative increases $i_D$ — positive means N-channel, negative means P-channel; the horizontal intercept is the threshold or pinch-off voltage. Example: an enhancement NMOS with $V_{TN}=1$ V has $I_D=0$ at $V_{GS}=0$ and needs $V_{GS}>1$ V to conduct; a depletion NMOS with $V_{TN}=-2$ V conducts at $V_{GS}=0$ and is pinched off only at $V_{GS}=-2$ V.',
        ja: 'MOSFET はソース S とドレイン D の間に導電チャネルを持ち、その上に二酸化シリコンのゲート酸化膜を挟んでゲート G が置かれます。ゲートはチャネル・ソース・ドレインと直流的に絶縁されているので $i_G\\approx0$ です。チャネルの種類で N チャネル形（電子が伝導、通常は $V_{DS}>0$、$V_{GS}$ を正にするとよりオン）と P チャネル形（正孔が伝導、$V_{DS}<0$、$V_{GS}$ を負にするとよりオン）があります。ゲート電圧ゼロでチャネルがあるかでエンハンスメント形とディプレッション形に分かれ、計 4 種類です。N チャネルエンハンスメント形は $V_{TN}>0$ でゼロゲート時にオフ（ノーマリオフ）、N チャネルディプレッション形は $V_{TN}<0$ でゼロゲート時にオンし $i_D=K_nV_{TN}^2=I_{DSS}$（ノーマリオン）、P チャネルエンハンスメント形は $V_{TP}<0$ でノーマリオフ、P チャネルディプレッション形は $V_{TP}>0$ でノーマリオンです。伝達特性からの見分け方は、まず $v_{GS}=0$ で $i_D$ がゼロならエンハンスメント形、ゼロでなければディプレッション形と判断します。次に $v_{GS}$ を正にすると $i_D$ が増えるなら N チャネル、負にすると増えるなら P チャネルです。横軸との交点がしきい値電圧またはピンチオフ電圧です。例：$V_{TN}=1$ V のエンハンスメント NMOS は $V_{GS}=0$ で $I_D=0$、$V_{GS}>1$ V で導通します。$V_{TN}=-2$ V のディプレッション NMOS は $V_{GS}=0$ ですでに導通し、$V_{GS}=-2$ V でピンチオフします。',
        ko: 'MOSFET은 소스 S와 드레인 D 사이에 전도 채널이 있고, 그 위에 이산화규소 게이트 산화막을 사이에 두고 게이트 G가 있습니다. 게이트는 채널·소스·드레인과 직류적으로 절연되어 있어 $i_G\\approx0$입니다. 채널 종류에 따라 N채널형(전자가 전도, 보통 $V_{DS}>0$이고 $V_{GS}$를 양으로 할수록 더 켜짐)과 P채널형(정공이 전도, $V_{DS}<0$이고 $V_{GS}$를 음으로 할수록 더 켜짐)이 있습니다. 게이트 전압 0에서 채널이 있는지에 따라 증가형과 공핍형으로 나뉘어 모두 네 가지입니다. N채널 증가형은 $V_{TN}>0$이고 제로 게이트에서 꺼짐(노멀리 오프), N채널 공핍형은 $V_{TN}<0$이고 제로 게이트에서 켜져 $i_D=K_nV_{TN}^2=I_{DSS}$(노멀리 온), P채널 증가형은 $V_{TP}<0$이고 노멀리 오프, P채널 공핍형은 $V_{TP}>0$이고 노멀리 온입니다. 전달 특성으로 보는 법: 먼저 $v_{GS}=0$에서 $i_D$가 0이면 증가형, 0이 아니면 공핍형입니다. 다음으로 $v_{GS}$를 양으로 키울 때 $i_D$가 늘면 N채널, 음으로 키울 때 늘면 P채널입니다. 가로축과의 교점이 문턱 전압 또는 핀치오프 전압입니다. 예: $V_{TN}=1$ V인 증가형 NMOS는 $V_{GS}=0$에서 $I_D=0$이고 $V_{GS}>1$ V에서 도통합니다. $V_{TN}=-2$ V인 공핍형 NMOS는 $V_{GS}=0$에서 이미 도통하며 $V_{GS}=-2$ V에서 핀치오프됩니다.',
      },
    },
    {
      title: { zh: '② 三个工作区：截止、可变电阻（三极管）区、饱和区', en: '② Three regions: cutoff, triode (variable resistance), and saturation', ja: '② 3 つの動作領域：遮断・可変抵抗（トライオード）・飽和', ko: '② 세 동작 영역: 차단, 가변 저항(트라이오드), 포화' },
      text: {
        zh: '对 N 沟道增强型管，令过驱动电压 $V_{OV}=v_{GS}-V_{TN}$。当 $v_{GS}\\le V_{TN}$（$V_{OV}\\le0$）时反型层尚未形成，$i_D=0$，这是截止区，漏源之间近似开路。当 $v_{GS}>V_{TN}$ 且 $v_{DS}<V_{OV}$ 时，栅极在各处都感应出沟道，但漏端电压较低，沟道未被夹断，$i_D=2K_n[(v_{GS}-V_{TN})v_{DS}-v_{DS}^2/2]$；当 $v_{DS}$ 很小时 $i_D\\approx2K_nV_{OV}v_{DS}$，漏源等效为一个由 $v_{GS}$ 控制的电阻 $r_{DS(on)}\\approx1/(2K_nV_{OV})$，所以叫可变电阻区（三极管区/欧姆区），数字开关合闸时和模拟开关就工作在这里。当 $v_{GS}>V_{TN}$ 且 $v_{DS}\\ge V_{OV}$（等价于 $v_{GD}\\le V_{TN}$）时，漏端附近沟道预夹断，继续增大 $v_{DS}$ 电流几乎只由 $v_{GS}$ 决定，进入饱和区（恒流区/放大区）。两区边界 $v_{DS}=V_{OV}$ 处两式相等，均为 $K_nV_{OV}^2$。例：$V_{TN}=1$ V、$v_{GS}=2$ V，则 $V_{OV}=1$ V：$v_{DS}=0.5$ V 时在可变电阻区，$v_{DS}=3$ V 时在饱和区；不能只看 $v_{GS}$ 就套平方律。',
        en: 'For an N-channel enhancement device define the overdrive voltage $V_{OV}=v_{GS}-V_{TN}$. When $v_{GS}\\le V_{TN}$ ($V_{OV}\\le0$) no inversion layer exists, $i_D=0$, and the drain–source path is approximately open: cutoff. When $v_{GS}>V_{TN}$ and $v_{DS}<V_{OV}$, the gate induces a channel everywhere but the drain voltage is still low so the channel is not pinched off, and $i_D=2K_n[(v_{GS}-V_{TN})v_{DS}-v_{DS}^2/2]$. For very small $v_{DS}$ this reduces to $i_D\\approx2K_nV_{OV}v_{DS}$, so the drain–source path looks like a resistor $r_{DS(on)}\\approx1/(2K_nV_{OV})$ controlled by $v_{GS}$ — the variable-resistance or triode (ohmic) region, where digital switches sit when closed and analog switches operate. When $v_{GS}>V_{TN}$ and $v_{DS}\\ge V_{OV}$ (equivalently $v_{GD}\\le V_{TN}$), the channel is pre-pinched off at the drain end; further increases in $v_{DS}$ barely change the current, which is set by $v_{GS}$ alone: saturation (constant-current or amplification region). At the boundary $v_{DS}=V_{OV}$ both formulas meet at $K_nV_{OV}^2$. Example: with $V_{TN}=1$ V and $v_{GS}=2$ V, $V_{OV}=1$ V, so $v_{DS}=0.5$ V is in the triode region while $v_{DS}=3$ V is in saturation; you cannot apply the square law from $v_{GS}$ alone.',
        ja: 'N チャネルエンハンスメント形でオーバードライブ電圧 $V_{OV}=v_{GS}-V_{TN}$ を定義します。$v_{GS}\\le V_{TN}$（$V_{OV}\\le0$）では反転層ができず $i_D=0$ で、ドレイン—ソース間はほぼ開放の遮断領域です。$v_{GS}>V_{TN}$ かつ $v_{DS}<V_{OV}$ ではゲートが全体にチャネルを誘起しますが、ドレイン電圧がまだ低くチャネルはピンチオフしていません。このとき $i_D=2K_n[(v_{GS}-V_{TN})v_{DS}-v_{DS}^2/2]$ です。$v_{DS}$ が非常に小さければ $i_D\\approx2K_nV_{OV}v_{DS}$ となり、ドレイン—ソース間は $v_{GS}$ で制御される抵抗 $r_{DS(on)}\\approx1/(2K_nV_{OV})$ に見えます。これが可変抵抗領域（トライオード領域／オーミック領域）で、ディジタルスイッチが閉じているときやアナログスイッチはここで動作します。$v_{GS}>V_{TN}$ かつ $v_{DS}\\ge V_{OV}$（同値条件 $v_{GD}\\le V_{TN}$）ではドレイン端でチャネルが予備ピンチオフし、$v_{DS}$ を増やしても電流はほとんど変わらず $v_{GS}$ だけで決まります。これが飽和領域（定電流領域／増幅領域）です。境界 $v_{DS}=V_{OV}$ では両式とも $K_nV_{OV}^2$ で一致します。例：$V_{TN}=1$ V、$v_{GS}=2$ V なら $V_{OV}=1$ V なので、$v_{DS}=0.5$ V は可変抵抗領域、$v_{DS}=3$ V は飽和領域です。$v_{GS}$ だけで二乗則を当てはめてはいけません。',
        ko: 'N채널 증가형 소자에서 오버드라이브 전압 $V_{OV}=v_{GS}-V_{TN}$을 정의합니다. $v_{GS}\\le V_{TN}$($V_{OV}\\le0$)이면 반전층이 없어 $i_D=0$이고 드레인-소스 사이는 거의 열린 상태인 차단 영역입니다. $v_{GS}>V_{TN}$이고 $v_{DS}<V_{OV}$이면 게이트가 곳곳에 채널을 만들지만 드레인 전압이 아직 낮아 채널이 핀치오프되지 않았고, $i_D=2K_n[(v_{GS}-V_{TN})v_{DS}-v_{DS}^2/2]$입니다. $v_{DS}$가 아주 작으면 $i_D\\approx2K_nV_{OV}v_{DS}$가 되어 드레인-소스는 $v_{GS}$로 제어되는 저항 $r_{DS(on)}\\approx1/(2K_nV_{OV})$처럼 보입니다. 이것이 가변 저항 영역(트라이오드/옴성 영역)이며 디지털 스위치가 닫혀 있을 때와 아날로그 스위치가 여기서 동작합니다. $v_{GS}>V_{TN}$이고 $v_{DS}\\ge V_{OV}$(동치 조건 $v_{GD}\\le V_{TN}$)이면 드레인 끝에서 채널이 예비 핀치오프되어 $v_{DS}$를 올려도 전류가 거의 변하지 않고 $v_{GS}$만으로 결정됩니다. 이것이 포화 영역(정전류/증폭 영역)입니다. 경계 $v_{DS}=V_{OV}$에서 두 식 모두 $K_nV_{OV}^2$로 만납니다. 예: $V_{TN}=1$ V, $v_{GS}=2$ V이면 $V_{OV}=1$ V이므로 $v_{DS}=0.5$ V는 가변 저항 영역, $v_{DS}=3$ V는 포화 영역입니다. $v_{GS}$만 보고 제곱 법칙을 적용하면 안 됩니다.',
      },
    },
    {
      title: { zh: '③ 平方律、跨导 $g_m$ 与输出电阻 $r_{ds}$', en: '③ Square law, transconductance $g_m$, and output resistance $r_{ds}$', ja: '③ 二乗則・相互コンダクタンス $g_m$・出力抵抗 $r_{ds}$', ko: '③ 제곱 법칙, 트랜스컨덕턴스 $g_m$, 출력 저항 $r_{ds}$' },
      text: {
        zh: '饱和区里，过驱动电压 $V_{OV}=V_{GS}-V_{TN}$ 决定沟道反型层电荷；漏端夹断后电流基本不随 $V_{DS}$ 变化，于是 $i_D=K_n(v_{GS}-V_{TN})^2$。常用约定中 $K_n$ 已把 $\\frac{1}{2}\\mu_nC_{ox}\\frac{W}{L}$ 合并进去（典型 0.5–0.8 mA/V²），所以式子里不要再乘 1/2。对 $v_{GS}$ 求导得跨导 $g_m=\\frac{\\partial i_D}{\\partial v_{GS}}=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$，单位 mA/V（即 mS）；电流随过驱动电压平方增长，所以 $g_m$ 与 $V_{OV}$ 成正比。考虑沟道长度调制时 $i_D=K_n(v_{GS}-V_{TN})^2(1+\\lambda v_{DS})$，对小信号而言 $r_{ds}=1/(\\lambda I_{DQ})$（λ=0 时为无穷大），它反映输出特性曲线在饱和区略微上翘的斜率倒数。算例：$K_n=0.8$ mA/V²、$V_{TN}=1$ V、$V_{GSQ}=2$ V，则 $I_{DQ}=0.8\\times(2-1)^2=0.8$ mA，$g_m=2\\times0.8\\times1=1.6$ mA/V；若 λ=0.02 V⁻¹，$r_{ds}=1/(0.02\\times0.8\\ \\mathrm{mA})=62.5$ kΩ。注意单位：$K_n$ 用 mA/V²、$I_D$ 用 mA 时，$g_m$ 得到 mA/V（mS），代入 $A_v=-g_mR_D$ 时 $R_D$ 用 kΩ 正好得无量纲电压增益。',
        en: 'In saturation the overdrive voltage $V_{OV}=V_{GS}-V_{TN}$ sets the inversion-layer charge; once the drain end pinches off, current barely changes with $V_{DS}$, giving $i_D=K_n(v_{GS}-V_{TN})^2$. Under the usual convention $K_n$ already includes $\\frac{1}{2}\\mu_nC_{ox}\\frac{W}{L}$ (typically 0.5–0.8 mA/V²), so do not multiply by 1/2 again. Differentiating with respect to $v_{GS}$ gives the transconductance $g_m=\\frac{\\partial i_D}{\\partial v_{GS}}=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$, in mA/V (mS); because current grows with the square of overdrive, $g_m$ is proportional to $V_{OV}$. Including channel-length modulation, $i_D=K_n(v_{GS}-V_{TN})^2(1+\\lambda v_{DS})$, and for small signals $r_{ds}=1/(\\lambda I_{DQ})$ (infinite if λ=0), the reciprocal of the slight upward slope of the saturation curves. Example: $K_n=0.8$ mA/V², $V_{TN}=1$ V, $V_{GSQ}=2$ V give $I_{DQ}=0.8\\times(2-1)^2=0.8$ mA and $g_m=2\\times0.8\\times1=1.6$ mA/V; with λ=0.02 V⁻¹, $r_{ds}=1/(0.02\\times0.8\\ \\mathrm{mA})=62.5$ kΩ. Watch units: with $K_n$ in mA/V² and $I_D$ in mA, $g_m$ comes out in mA/V (mS), and using $R_D$ in kΩ in $A_v=-g_mR_D$ yields the dimensionless voltage gain directly.',
        ja: '飽和領域ではオーバードライブ電圧 $V_{OV}=V_{GS}-V_{TN}$ が反転層の電荷を決め、ドレイン端がピンチオフすると電流は $V_{DS}$ にほとんど依存しなくなり $i_D=K_n(v_{GS}-V_{TN})^2$ となります。一般的な約束では $K_n$ は $\\frac{1}{2}\\mu_nC_{ox}\\frac{W}{L}$ をすでに含んでいる（典型 0.5〜0.8 mA/V²）ので、式にさらに 1/2 を掛けないでください。$v_{GS}$ で微分すると相互コンダクタンス $g_m=\\frac{\\partial i_D}{\\partial v_{GS}}=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$（mA/V＝mS）が得られます。電流がオーバードライブの二乗で増えるため、$g_m$ は $V_{OV}$ に比例します。チャネル長変調を入れると $i_D=K_n(v_{GS}-V_{TN})^2(1+\\lambda v_{DS})$、小信号では $r_{ds}=1/(\\lambda I_{DQ})$（λ=0 なら無限大）で、飽和領域の曲線がわずかに右上がりになる傾きの逆数です。例：$K_n=0.8$ mA/V²、$V_{TN}=1$ V、$V_{GSQ}=2$ V なら $I_{DQ}=0.8\\times(2-1)^2=0.8$ mA、$g_m=2\\times0.8\\times1=1.6$ mA/V です。λ=0.02 V⁻¹ のとき $r_{ds}=1/(0.02\\times0.8\\ \\mathrm{mA})=62.5$ kΩ です。単位に注意：$K_n$ を mA/V²、$I_D$ を mA で入れると $g_m$ は mA/V（mS）になり、$A_v=-g_mR_D$ に $R_D$ を kΩ で入れれば無次元の電圧利得が直接得られます。',
        ko: '포화 영역에서 오버드라이브 전압 $V_{OV}=V_{GS}-V_{TN}$이 반전층 전하를 정하고, 드레인 끝이 핀치오프되면 전류가 $V_{DS}$에 거의 의존하지 않게 되어 $i_D=K_n(v_{GS}-V_{TN})^2$이 됩니다. 일반 관례에서 $K_n$은 $\\frac{1}{2}\\mu_nC_{ox}\\frac{W}{L}$을 이미 포함한 값(보통 0.5~0.8 mA/V²)이므로 식에 1/2를 다시 곱하지 마세요. $v_{GS}$로 미분하면 트랜스컨덕턴스 $g_m=\\frac{\\partial i_D}{\\partial v_{GS}}=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$(mA/V=mS)를 얻습니다. 전류가 오버드라이브의 제곱으로 커지므로 $g_m$은 $V_{OV}$에 비례합니다. 채널 길이 변조를 넣으면 $i_D=K_n(v_{GS}-V_{TN})^2(1+\\lambda v_{DS})$이고 소신호에서 $r_{ds}=1/(\\lambda I_{DQ})$(λ=0이면 무한대)이며 포화 영역 곡선이 살짝 올라가는 기울기의 역수입니다. 예: $K_n=0.8$ mA/V², $V_{TN}=1$ V, $V_{GSQ}=2$ V이면 $I_{DQ}=0.8\\times(2-1)^2=0.8$ mA, $g_m=2\\times0.8\\times1=1.6$ mA/V입니다. λ=0.02 V⁻¹이면 $r_{ds}=1/(0.02\\times0.8\\ \\mathrm{mA})=62.5$ kΩ입니다. 단위에 주의하세요. $K_n$을 mA/V², $I_D$를 mA로 넣으면 $g_m$은 mA/V(mS)가 되고, $A_v=-g_mR_D$에 $R_D$를 kΩ으로 넣으면 무차원 전압 이득이 바로 나옵니다.',
      },
    },
    {
      title: { zh: '④ 共源放大器：Q 点、增益与输入/输出电阻', en: '④ Common-source amplifier: Q-point, gain, and input/output resistance', ja: '④ 共源増幅回路：Q 点・利得・入出力抵抗', ko: '④ 공통 소스 증폭기: Q점, 이득, 입출력 저항' },
      text: {
        zh: '典型分压偏置 NMOS 共源放大器：$R_{g1}$ 从 $V_{DD}$ 到栅极，$R_{g2}$ 从栅极到地，$R_D$ 从漏极到 $V_{DD}$，源极直接接地（或经 $R_s$ 接地）。因为 $i_G=0$，栅极静态电位就是分压 $V_{GSQ}=V_{DD}R_{g2}/(R_{g1}+R_{g2})$；先假设饱和区，$I_{DQ}=K_n(V_{GSQ}-V_{TN})^2$，再算 $V_{DSQ}=V_{DD}-I_{DQ}R_D$ 并校验 $V_{DSQ}\\ge V_{GSQ}-V_{TN}$，不满足就说明假设错误（应改为可变电阻区模型）。小信号时栅极不取电流，但输入电阻不是无穷大，而是偏置电阻的并联 $R_i=R_{g1}\\parallel R_{g2}$；受控电流源 $g_mv_{gs}$ 从 D 流向 S，使输出反相：$v_o=-g_mv_{gs}(r_{ds}\\parallel R_D\\parallel R_L)$，故 $A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)$（λ=0 或忽略 $r_{ds}$ 时为 $-g_m(R_D\\parallel R_L)$），$R_o=r_{ds}\\parallel R_D$（通常近似为 $R_D$）。若源极有未旁路的 $R_s$，它引入串联负反馈：$A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_s}$，$R_i$ 仍为 $R_{g1}\\parallel R_{g2}$，$R_o\\approx R_D$。算例：$V_{DD}=5$ V、$R_{g1}=60$ kΩ、$R_{g2}=40$ kΩ、$R_D=3.9$ kΩ、$K_n=0.8$ mA/V²、$V_{TN}=1$ V、λ=0.02 V⁻¹：$V_{GSQ}=5\\times40/100=2$ V，$I_{DQ}=0.8\\times(2-1)^2=0.8$ mA，$V_{DSQ}=5-0.8\\times3.9=1.88$ V>1 V（饱和成立）；$g_m=1.6$ mA/V，$r_{ds}=62.5$ kΩ，$A_v=-1.6\\times(3.9\\parallel62.5)\\approx-5.87$（忽略 $r_{ds}$ 时 $-6.24$），$R_i=60\\parallel40=24$ kΩ，$R_o=3.9\\parallel62.5\\approx3.67$ kΩ。',
        en: 'A typical voltage-divider-biased NMOS common-source amplifier has $R_{g1}$ from $V_{DD}$ to the gate, $R_{g2}$ from gate to ground, $R_D$ from drain to $V_{DD}$, and the source grounded (or through $R_s$). Because $i_G=0$, the quiescent gate voltage is just the divider $V_{GSQ}=V_{DD}R_{g2}/(R_{g1}+R_{g2})$; assume saturation, compute $I_{DQ}=K_n(V_{GSQ}-V_{TN})^2$, then $V_{DSQ}=V_{DD}-I_{DQ}R_D$, and check $V_{DSQ}\\ge V_{GSQ}-V_{TN}$ — if not, the assumption was wrong and the triode model applies. For small signals the gate draws no current, yet the input resistance is not infinite: it is the parallel combination of the bias resistors, $R_i=R_{g1}\\parallel R_{g2}$. The controlled source $g_mv_{gs}$ pulls current from D to S, inverting the output: $v_o=-g_mv_{gs}(r_{ds}\\parallel R_D\\parallel R_L)$, so $A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)$ (or $-g_m(R_D\\parallel R_L)$ when λ=0 or $r_{ds}$ is ignored), and $R_o=r_{ds}\\parallel R_D$ (often approximated as $R_D$). With an unbypassed source resistor $R_s$, series negative feedback gives $A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_s}$, while $R_i=R_{g1}\\parallel R_{g2}$ and $R_o\\approx R_D$. Worked example: $V_{DD}=5$ V, $R_{g1}=60$ kΩ, $R_{g2}=40$ kΩ, $R_D=3.9$ kΩ, $K_n=0.8$ mA/V², $V_{TN}=1$ V, λ=0.02 V⁻¹: $V_{GSQ}=5\\times40/100=2$ V, $I_{DQ}=0.8\\times(2-1)^2=0.8$ mA, $V_{DSQ}=5-0.8\\times3.9=1.88$ V>1 V so saturation holds; $g_m=1.6$ mA/V, $r_{ds}=62.5$ kΩ, $A_v=-1.6\\times(3.9\\parallel62.5)\\approx-5.87$ ($-6.24$ without $r_{ds}$), $R_i=60\\parallel40=24$ kΩ, and $R_o=3.9\\parallel62.5\\approx3.67$ kΩ.',
        ja: '典型的な分圧バイアスの NMOS 共源増幅回路では、$R_{g1}$ を $V_{DD}$ からゲートへ、$R_{g2}$ をゲートから接地へ、$R_D$ をドレインから $V_{DD}$ へ入れ、ソースを接地（または $R_s$ を介して接地）します。$i_G=0$ なのでゲートの静的電位は分圧そのもので $V_{GSQ}=V_{DD}R_{g2}/(R_{g1}+R_{g2})$ です。飽和領域と仮定して $I_{DQ}=K_n(V_{GSQ}-V_{TN})^2$ を求め、次に $V_{DSQ}=V_{DD}-I_{DQ}R_D$ を計算し、$V_{DSQ}\\ge V_{GSQ}-V_{TN}$ を確認します。満たさなければ仮定が誤りで、可変抵抗領域のモデルを使います。小信号ではゲートに電流は流れませんが、入力抵抗は無限大ではなくバイアス抵抗の並列 $R_i=R_{g1}\\parallel R_{g2}$ です。制御電流源 $g_mv_{gs}$ が D から S へ流れるので出力は反相となり、$v_o=-g_mv_{gs}(r_{ds}\\parallel R_D\\parallel R_L)$、よって $A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)$（λ=0 または $r_{ds}$ を無視すれば $-g_m(R_D\\parallel R_L)$）、$R_o=r_{ds}\\parallel R_D$（$R_D$ と近似することが多い）です。ソースに未バイパスの $R_s$ があると直列負帰還が働き、$A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_s}$、$R_i=R_{g1}\\parallel R_{g2}$、$R_o\\approx R_D$ です。計算例：$V_{DD}=5$ V、$R_{g1}=60$ kΩ、$R_{g2}=40$ kΩ、$R_D=3.9$ kΩ、$K_n=0.8$ mA/V²、$V_{TN}=1$ V、λ=0.02 V⁻¹。$V_{GSQ}=5\\times40/100=2$ V、$I_{DQ}=0.8\\times(2-1)^2=0.8$ mA、$V_{DSQ}=5-0.8\\times3.9=1.88$ V>1 V で飽和成立。$g_m=1.6$ mA/V、$r_{ds}=62.5$ kΩ、$A_v=-1.6\\times(3.9\\parallel62.5)\\approx-5.87$（$r_{ds}$ 無視で $-6.24$）、$R_i=60\\parallel40=24$ kΩ、$R_o=3.9\\parallel62.5\\approx3.67$ kΩ です。',
        ko: '대표적인 분압 바이어스 NMOS 공통 소스 증폭기에서는 $R_{g1}$을 $V_{DD}$에서 게이트로, $R_{g2}$를 게이트에서 접지로, $R_D$를 드레인에서 $V_{DD}$로 넣고 소스를 접지(또는 $R_s$를 통해 접지)합니다. $i_G=0$이므로 게이트의 정지 전위는 분압 그대로 $V_{GSQ}=V_{DD}R_{g2}/(R_{g1}+R_{g2})$입니다. 포화 영역으로 가정해 $I_{DQ}=K_n(V_{GSQ}-V_{TN})^2$를 구한 뒤 $V_{DSQ}=V_{DD}-I_{DQ}R_D$를 계산하고 $V_{DSQ}\\ge V_{GSQ}-V_{TN}$을 확인합니다. 만족하지 않으면 가정이 틀린 것이므로 가변 저항 영역 모델을 씁니다. 소신호에서 게이트는 전류를 끌어오지 않지만 입력 저항은 무한대가 아니라 바이어스 저항의 병렬 $R_i=R_{g1}\\parallel R_{g2}$입니다. 제어 전류원 $g_mv_{gs}$가 D에서 S로 흐르므로 출력은 반상이 되어 $v_o=-g_mv_{gs}(r_{ds}\\parallel R_D\\parallel R_L)$, 따라서 $A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)$(λ=0이거나 $r_{ds}$ 무시 시 $-g_m(R_D\\parallel R_L)$), $R_o=r_{ds}\\parallel R_D$(흔히 $R_D$로 근사)입니다. 소스에 바이패스하지 않은 $R_s$가 있으면 직렬 부귀환으로 $A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_s}$이고 $R_i=R_{g1}\\parallel R_{g2}$, $R_o\\approx R_D$입니다. 계산 예: $V_{DD}=5$ V, $R_{g1}=60$ kΩ, $R_{g2}=40$ kΩ, $R_D=3.9$ kΩ, $K_n=0.8$ mA/V², $V_{TN}=1$ V, λ=0.02 V⁻¹. $V_{GSQ}=5\\times40/100=2$ V, $I_{DQ}=0.8\\times(2-1)^2=0.8$ mA, $V_{DSQ}=5-0.8\\times3.9=1.88$ V>1 V로 포화가 성립합니다. $g_m=1.6$ mA/V, $r_{ds}=62.5$ kΩ, $A_v=-1.6\\times(3.9\\parallel62.5)\\approx-5.87$($r_{ds}$ 무시 시 $-6.24$), $R_i=60\\parallel40=24$ kΩ, $R_o=3.9\\parallel62.5\\approx3.67$ kΩ입니다.',
      },
    },
    {
      title: { zh: '⑤ 体二极管与 CMOS：从功率开关到数字芯片', en: '⑤ Body diode and CMOS: from power switches to digital chips', ja: '⑤ ボディダイオードと CMOS：パワースイッチからディジタル IC まで', ko: '⑤ 바디 다이오드와 CMOS: 파워 스위치에서 디지털 칩까지' },
      text: {
        zh: '实际分立 MOSFET 的衬底（体区）在芯片内部与源极相连，体区与漏区之间的 PN 结形成寄生“体二极管”：N 沟道管由源极（P 体，阳极）指向漏极（N 漏，阴极），即 S→D；P 沟道管方向相反（D→S）。正常工作时它反偏不导电，但在桥式电路、电机驱动、开关电源中，电感电流或电源时序可能使它正偏续流，既可能是有用的续流路径，也可能造成输出倒灌或电源短路，所以接线前必须核对方向。CMOS 数字电路把增强型 NMOS 和 PMOS 互补配对：NMOS 作下拉（栅极高电平导通，把输出拉到地），PMOS 作上拉（栅极低电平导通，把输出接到 $V_{DD}$）。输入高时 NMOS 通、PMOS 断，输出低；输入低时相反，输出高。稳态下总有一只管子截止，电源到地之间没有直流通路，静态功耗只有漏电流（极低），加上栅极 $i_G\\approx0$ 几乎不取驱动电流，CMOS 才能集成上亿只晶体管并保持低功耗。',
        en: 'In a real discrete MOSFET the substrate (body) is connected to the source inside the package, and the PN junction between body and drain forms a parasitic body diode: for N-channel it runs from source (P body, anode) to drain (N drain, cathode), S→D; for P-channel it points the other way (D→S). It is reverse-biased in normal operation, but in bridges, motor drives, and switching converters inductor current or supply sequencing can forward-bias it. That may be a useful freewheeling path or may cause reverse current or a supply short, so check its direction before wiring. CMOS digital logic pairs enhancement NMOS and PMOS complementarily: NMOS pulls down (on when the gate is high, tying the output to ground) and PMOS pulls up (on when the gate is low, tying the output to $V_{DD}$). A high input turns the NMOS on and the PMOS off, giving a low output; a low input does the opposite, giving a high output. In steady state one device is always off, so there is no DC path from supply to ground and static power is only leakage — tiny; together with $i_G\\approx0$ and negligible drive current, this lets CMOS integrate hundreds of millions of transistors at low power.',
        ja: '実物の分立 MOSFET では基板（ボディ）がパッケージ内でソースに接続され、ボディとドレインの間の PN 接合が寄生の「ボディダイオード」を作ります。N チャネル形はソース（P ボディ、アノード）からドレイン（N ドレイン、カソード）向き、つまり S→D、P チャネル形は逆向き（D→S）です。通常動作では逆バイアスで導通しませんが、ブリッジ回路、モータ駆動、スイッチング電源ではインダクタ電流や電源の順序で順バイアスされることがあります。有用な還流経路になる一方、出力への逆流や電源短絡の原因にもなるため、配線前に向きを確認します。CMOS ディジタル回路はエンハンスメント形 NMOS と PMOS を相補的に組み合わせます。NMOS はプルダウン（ゲート High でオン、出力を接地）、PMOS はプルアップ（ゲート Low でオン、出力を $V_{DD}$ へ）です。入力 High なら NMOS オン・PMOS オフで出力 Low、入力 Low なら逆で出力 High です。定常状態では必ず片方がオフなので電源から接地への直流経路がなく、静的消費電力は漏れ電流だけのごくわずかな値になります。$i_G\\approx0$ で駆動電流もほぼ不要なため、CMOS は何億個ものトランジスタを低消費電力で集積できます。',
        ko: '실제 이산 MOSFET은 패키지 내부에서 기판(바디)이 소스에 연결되어 있고, 바디와 드레인 사이의 PN 접합이 기생 ‘바디 다이오드’를 만듭니다. N채널형은 소스(P 바디, 애노드)에서 드레인(N 드레인, 캐소드) 방향, 즉 S→D이고, P채널형은 반대(D→S)입니다. 정상 동작에서는 역바이어스되어 전류가 흐르지 않지만, 브리지 회로, 모터 구동, 스위칭 전원에서는 인덕터 전류나 전원 순서 때문에 순방향이 될 수 있습니다. 유용한 환류 경로가 되기도 하지만 출력 역류나 전원 단락을 일으키기도 하므로 배선 전에 방향을 확인해야 합니다. CMOS 디지털 회로는 증가형 NMOS와 PMOS를 상보적으로 짝지어 씁니다. NMOS는 풀다운(게이트 하이에서 켜져 출력을 접지로), PMOS는 풀업(게이트 로우에서 켜져 출력을 $V_{DD}$로)입니다. 입력이 하이면 NMOS 온·PMOS 오프로 출력은 로우, 입력이 로우면 반대로 출력은 하이입니다. 정지 상태에서는 항상 한쪽이 꺼져 있어 전원에서 접지로 가는 직류 경로가 없고, 정적 소비 전력은 누설 전류뿐이라 아주 작습니다. $i_G\\approx0$으로 구동 전류도 거의 필요 없어 CMOS는 수억 개 트랜지스터를 저전력으로 집적할 수 있습니다.',
      },
    },
    {
      title: { zh: '⑥ BJT/MOSFET/JFET 对比与使用边界', en: '⑥ BJT vs MOSFET vs JFET and practical limits', ja: '⑥ BJT・MOSFET・JFET の比較と使用上の限界', ko: '⑥ BJT·MOSFET·JFET 비교와 사용 한계' },
      text: {
        zh: '把 MOSFET 与 BJT 对比：MOSFET 电压控制（$v_{GS}$ 控 $i_D$）、单极型（只有一种载流子，无少子存储效应）、输入电阻极高（$i_G\\approx0$）、转移特性为平方律、热稳定性好、易集成、开关速度快，但跨导较小、栅极易受 ESD 损伤，且 $g_m$ 强烈依赖宽长比与偏置；BJT 电流控制、双极型、输入电阻低、指数特性、跨导大、成本低、增益高，但少子受温度影响、有二次击穿、集成度低。与 JFET 相比，MOSFET 的栅极是绝缘层，输入电阻更高（可做到 $10^{12}\\ \\Omega$ 以上，JFET 约 $10^7$–$10^9\\ \\Omega$），并且增强型、耗尽型都有（JFET 只有耗尽型）；JFET 的 1/f 噪声通常更低，适合低噪声前端。使用 MOSFET 时还要注意：栅极不能悬空（感应电荷可能使管子误导通或击穿氧化层）；功率管如 IRF540N 的 $V_{GS(th)}$ 约 2–4 V，需要约 10 V 栅极驱动才能完全导通，3.3 V 单片机不能直接驱动，应选逻辑电平管或加栅极驱动；同一型号的 $V_{TN}$ 与 $K_n$ 离散性大，放大电路必须靠源极电阻或反馈稳定 Q 点。',
        en: 'Compare MOSFET with BJT: a MOSFET is voltage-controlled ($v_{GS}$ controls $i_D$), unipolar (one carrier type, no minority-carrier storage), has extremely high input resistance ($i_G\\approx0$), a square-law transfer curve, excellent thermal stability, easy integration, and fast switching, but lower transconductance, an ESD-sensitive gate, and a $g_m$ that depends strongly on aspect ratio and bias. A BJT is current-controlled, bipolar, low input resistance, exponential, high-transconductance, and gives high gain at low cost, but minority carriers bring temperature sensitivity, second breakdown, and poor integration. Compared with a JFET, a MOSFET has an insulating gate and thus even higher input resistance ($10^{12}\\ \\Omega$ and up, versus $10^7$–$10^9\\ \\Omega$ for JFETs), and comes in both enhancement and depletion modes whereas JFETs are depletion-only; JFETs usually have lower 1/f noise and suit low-noise front ends. Practical cautions: never leave a MOSFET gate floating (induced charge can turn the device on or rupture the oxide); power devices such as the IRF540N have $V_{GS(th)}$ around 2–4 V and need roughly 10 V gate drive to turn fully on, so a 3.3 V microcontroller cannot drive them directly — use a logic-level FET or a gate driver; and because $V_{TN}$ and $K_n$ spread widely, amplifier designs rely on source resistors or feedback to stabilize the Q-point.',
        ja: 'MOSFET を BJT と比べると、MOSFET は電圧制御（$v_{GS}$ が $i_D$ を制御）、ユニポーラ（1 種類のキャリアだけで少数キャリアの蓄積効果がない）、入力抵抗が非常に大きい（$i_G\\approx0$）、伝達特性は二乗則、熱安定性に優れ、集積しやすく、スイッチも高速ですが、相互コンダクタンスは小さめで、ゲートは ESD で傷みやすく、$g_m$ はアスペクト比とバイアスに強く依存します。BJT は電流制御、バイポーラ、入力抵抗が低く、指数特性、大きな相互コンダクタンス、低コストで高い利得が得られますが、少数キャリアによる温度依存、二次降伏、集積度の低さがあります。JFET と比べると、MOSFET は絶縁ゲートなので入力抵抗がさらに高く（$10^{12}\\ \\Omega$ 以上、JFET は $10^7$〜$10^9\\ \\Omega$ 程度）、エンハンスメント形とディプレッション形の両方があります（JFET はディプレッション形のみ）。JFET は一般に 1/f 雑音が低く、低雑音フロントエンドに向きます。使用上の注意：ゲートを浮かせてはいけません（誘導電荷で誤導通や酸化膜破壊のおそれ）。IRF540N のようなパワー MOSFET の $V_{GS(th)}$ は 2〜4 V 程度で、完全にオンにするには約 10 V のゲート駆動が必要なので、3.3 V のマイコンでは直接駆動できません。ロジックレベル品かゲートドライバを選びます。また $V_{TN}$ と $K_n$ のばらつきが大きいので、増幅回路ではソース抵抗や帰還で Q 点を安定させます。',
        ko: 'MOSFET을 BJT와 비교하면 MOSFET은 전압 제어($v_{GS}$가 $i_D$를 제어), 단극성(한 종류 캐리어만 사용해 소수 캐리어 저장 효과가 없음), 매우 큰 입력 저항($i_G\\approx0$), 제곱 법칙 전달 특성, 우수한 열 안정성, 높은 집적도, 빠른 스위칭을 가지지만 트랜스컨덕턴스가 작고 게이트가 ESD에 약하며 $g_m$이 종횡비와 바이어스에 크게 의존합니다. BJT는 전류 제어, 바이폴라, 낮은 입력 저항, 지수 특성, 큰 트랜스컨덕턴스, 저렴한 고이득을 제공하지만 소수 캐리어로 인한 온도 민감성, 2차 항복, 낮은 집적도를 가집니다. JFET와 비교하면 MOSFET은 절연 게이트라 입력 저항이 더 크고($10^{12}\\ \\Omega$ 이상, JFET는 $10^7$~$10^9\\ \\Omega$ 수준), 증가형과 공핍형이 모두 있습니다(JFET는 공핍형뿐). JFET는 보통 1/f 잡음이 낮아 저잡음 프런트엔드에 적합합니다. 사용 시 주의: 게이트를 띄워 두면 안 됩니다(유도 전하로 오동작하거나 산화막이 파괴될 수 있음). IRF540N 같은 파워 MOSFET은 $V_{GS(th)}$가 2~4 V 정도이고 완전히 켜려면 약 10 V 게이트 구동이 필요해 3.3 V 마이크로컨트롤러로는 직접 구동할 수 없으므로 로직 레벨 소자나 게이트 드라이버를 선택합니다. 또한 $V_{TN}$과 $K_n$ 편차가 커서 증폭 회로는 소스 저항이나 귀환으로 Q점을 안정시킵니다.',
      },
    },
  ],
  pins: [
    {
      name: 'G',
      role: {
        zh: '栅极（Gate）：控制端，经二氧化硅与沟道绝缘，$i_G\\approx0$，用 $V_{GS}$ 的电场控制沟道。栅极很娇气：不能悬空、怕静电，IRF540N 的 TO-220 第 1 脚为 G。',
        en: 'Gate: the control terminal, insulated from the channel by silicon dioxide so $i_G\\approx0$; the electric field from $V_{GS}$ controls the channel. It is fragile — never leave it floating and guard against ESD; pin 1 of the IRF540N TO-220 is G.',
        ja: 'ゲート（G）：制御端子。二酸化シリコンでチャネルと絶縁され $i_G\\approx0$ で、$V_{GS}$ の電界でチャネルを制御します。浮かせてはいけず静電気にも弱い端子です。IRF540N の TO-220 では 1 番ピンが G です。',
        ko: '게이트(G): 제어 단자. 이산화규소로 채널과 절연되어 $i_G\\approx0$이고 $V_{GS}$의 전기장으로 채널을 제어합니다. 띄워 두면 안 되고 정전기에 약합니다. IRF540N TO-220의 1번 핀이 G입니다.',
      },
    },
    {
      name: 'D',
      role: {
        zh: '漏极（Drain）：输出/功率端。N 沟道工作时 $V_{DS}>0$，常规电流从 D 流入；放大电路中经 $R_D$ 接 $V_{DD}$ 并从 D 取出输出，功率开关中常接负载或母线。IRF540N 第 2 脚为 D（与金属散热片相连）。',
        en: 'Drain: output and power terminal. For N-channel operation $V_{DS}>0$ and conventional current enters D; in amplifiers it connects to $V_{DD}$ through $R_D$ and the output is taken here, while in power switches it usually connects to the load or rail. Pin 2 of the IRF540N TO-220 is D (internally tied to the metal tab).',
        ja: 'ドレイン（D）：出力・電力端子。N チャネル動作では $V_{DS}>0$ で通常電流が D に入ります。増幅回路では $R_D$ を介して $V_{DD}$ に接続し出力をここから取り、パワースイッチでは負荷や電源ラインに接続することが多いです。IRF540N の TO-220 では 2 番ピンが D（金属タブと接続）です。',
        ko: '드레인(D): 출력·전력 단자. N채널 동작에서 $V_{DS}>0$이고 일반 전류가 D로 들어옵니다. 증폭 회로에서는 $R_D$를 통해 $V_{DD}$에 연결하고 출력을 여기서 꺼내며, 파워 스위치에서는 보통 부하나 전원 레일 쪽에 연결합니다. IRF540N TO-220의 2번 핀이 D(금속 탭과 연결)입니다.',
      },
    },
    {
      name: 'S',
      role: {
        zh: '源极（Source）：参考端，$V_{GS}=V_G-V_S$ 以它为基准。N 沟道管源极接低电位，常接地或经 $R_s$ 接地；分立 MOSFET 的体区在内部与 S 短接，S 与 D 之间存在体二极管。IRF540N 第 3 脚为 S。',
        en: 'Source: the reference terminal, with $V_{GS}=V_G-V_S$. For N-channel it sits at the low side, often grounded or returned through $R_s$. In a discrete MOSFET the body is tied to S internally, and a body diode spans S to D. Pin 3 of the IRF540N TO-220 is S.',
        ja: 'ソース（S）：基準端子で、$V_{GS}=V_G-V_S$ の基準です。N チャネル形では低電位側に置き、接地または $R_s$ を介して接地します。分立 MOSFET のボディは内部で S に短絡され、S と D の間にボディダイオードがあります。IRF540N の TO-220 では 3 番ピンが S です。',
        ko: '소스(S): 기준 단자로 $V_{GS}=V_G-V_S$의 기준입니다. N채널형은 낮은 전위 쪽에 두며 접지 또는 $R_s$를 통해 접지합니다. 이산 MOSFET의 바디는 내부에서 S에 단락되어 있고 S와 D 사이에 바디 다이오드가 있습니다. IRF540N TO-220의 3번 핀이 S입니다.',
      },
    },
    {
      name: 'B',
      role: {
        zh: '体/衬底（Body/Substrate）：分立三脚封装中不单独引出，已在内部与 S 相连，所以 S–D 间有体二极管（N 沟道：S→D）。在集成电路中 NMOS 的体接最低电位、PMOS 的体接最高电位，保证体与源/漏的 PN 结反偏；若体电位接错，体会像双极晶体管一样导通或漏电。',
        en: 'Body/substrate: not brought out separately in three-pin discrete packages; it is tied to S internally, creating the S–D body diode (N-channel: S→D). In integrated circuits the NMOS body goes to the lowest potential and the PMOS body to the highest so the body–source/drain junctions stay reverse-biased; a wrong body potential can turn on a parasitic bipolar transistor or cause leakage.',
        ja: 'ボディ／基板（B）：3 端子の分立パッケージでは独立して引き出されず、内部で S に接続されるため S–D 間にボディダイオード（N チャネルは S→D）があります。集積回路では NMOS のボディを最低電位、PMOS のボディを最高電位にして体とソース／ドレインの PN 接合を逆バイアスします。ボディ電位を誤ると寄生バイポーラトランジスタが導通したり漏れが増えたりします。',
        ko: '바디/기판(B): 3핀 이산 패키지에서는 따로 나오지 않고 내부에서 S에 연결되어 S–D 사이에 바디 다이오드(N채널: S→D)가 생깁니다. 집적 회로에서는 NMOS 바디를 가장 낮은 전위, PMOS 바디를 가장 높은 전위에 두어 바디와 소스/드레인 PN 접합을 역바이어스합니다. 바디 전위를 잘못 걸면 기생 바이폴라 트랜지스터가 켜지거나 누설이 생깁니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '开启电压 $V_{GS(th)}$ / $V_{TN}$', en: 'Threshold voltage $V_{GS(th)}$ / $V_{TN}$', ja: 'しきい値電圧 $V_{GS(th)}$ / $V_{TN}$', ko: '문턱 전압 $V_{GS(th)}$ / $V_{TN}$' },
      value: { zh: '增强型 NMOS 约 1–4 V；IRF540N 为 2–4 V；逻辑电平管（如 AO3400）约 0.6–1.5 V；典型例题常用 $V_{TN}=1$ V', en: 'Enhancement NMOS about 1–4 V; IRF540N 2–4 V; logic-level parts (e.g., AO3400) about 0.6–1.5 V; typical examples often use $V_{TN}=1$ V', ja: 'エンハンスメント NMOS は約 1〜4 V、IRF540N は 2〜4 V、ロジックレベル品（AO3400 など）は約 0.6〜1.5 V。例題では $V_{TN}=1$ V が多い', ko: '증가형 NMOS 약 1~4 V; IRF540N 2~4 V; 로직 레벨 소자(AO3400 등) 약 0.6~1.5 V; 예제에서는 보통 $V_{TN}=1$ V' },
    },
    {
      label: { zh: '导通电阻 $R_{DS(on)}$', en: 'On-resistance $R_{DS(on)}$', ja: 'オン抵抗 $R_{DS(on)}$', ko: '온 저항 $R_{DS(on)}$' },
      value: { zh: 'IRF540N 最大 44 mΩ（$V_{GS}=10$ V、$I_D=25$ A）；小信号管从几 Ω 到几十 Ω 不等', en: 'IRF540N 44 mΩ max at $V_{GS}=10$ V, $I_D=25$ A; small-signal parts range from a few Ω to tens of Ω', ja: 'IRF540N は最大 44 mΩ（$V_{GS}=10$ V、$I_D=25$ A）。小信号品は数 Ω〜数十 Ω 程度', ko: 'IRF540N 최대 44 mΩ($V_{GS}=10$ V, $I_D=25$ A); 소신호 소자는 수 Ω~수십 Ω' },
    },
    {
      label: { zh: '耐压 $V_{DSS}$ / 电流 $I_D$ / 功耗', en: 'Voltage $V_{DSS}$ / current $I_D$ / power', ja: '耐圧 $V_{DSS}$／電流 $I_D$／許容電力', ko: '내압 $V_{DSS}$ / 전류 $I_D$ / 허용 전력' },
      value: { zh: 'IRF540N：100 V、33 A（壳温 25 °C）、约 130 W（TO-220，需散热片）', en: 'IRF540N: 100 V, 33 A at case 25 °C, about 130 W (TO-220, heatsink needed)', ja: 'IRF540N：100 V、33 A（ケース温度 25 °C）、約 130 W（TO-220、放熱器が必要）', ko: 'IRF540N: 100 V, 33 A(케이스 25 °C), 약 130 W(TO-220, 히트싱크 필요)' },
    },
    {
      label: { zh: '栅极电流与输入电阻', en: 'Gate current and input resistance', ja: 'ゲート電流と入力抵抗', ko: '게이트 전류와 입력 저항' },
      value: { zh: '直流 $i_G\\approx0$，$R_{GS}$ 约 $10^{12}$–$10^{15}\\ \\Omega$；IRF540N 栅极漏电流 $I_{GSS}\\le\\pm100$ nA（$V_{GS}=\\pm20$ V）', en: 'DC $i_G\\approx0$, $R_{GS}$ about $10^{12}$–$10^{15}\\ \\Omega$; IRF540N gate leakage $I_{GSS}\\le\\pm100$ nA at $V_{GS}=\\pm20$ V', ja: '直流では $i_G\\approx0$、$R_{GS}$ は約 $10^{12}$〜$10^{15}\\ \\Omega$。IRF540N のゲート漏れ電流 $I_{GSS}\\le\\pm100$ nA（$V_{GS}=\\pm20$ V）', ko: '직류 $i_G\\approx0$, $R_{GS}$ 약 $10^{12}$~$10^{15}\\ \\Omega$; IRF540N 게이트 누설 전류 $I_{GSS}\\le\\pm100$ nA($V_{GS}=\\pm20$ V)' },
    },
    {
      label: { zh: '跨导参数 $K_n$ 与沟道长度调制 λ', en: 'Transconductance parameter $K_n$ and channel-length modulation λ', ja: '相互コンダクタンス係数 $K_n$ とチャネル長変調 λ', ko: '트랜스컨덕턴스 계수 $K_n$와 채널 길이 변조 λ' },
      value: { zh: '典型取值 $K_n=0.5$–$0.8$ mA/V²（$K_n=\\frac12\\mu_nC_{ox}W/L$）；λ 约 0.01–0.05 V⁻¹（例中取 0.02 V⁻¹）', en: 'Typical values $K_n=0.5$–$0.8$ mA/V² ($K_n=\\frac12\\mu_nC_{ox}W/L$); λ about 0.01–0.05 V⁻¹ (0.02 V⁻¹ in examples)', ja: '一般的な値は $K_n=0.5$〜$0.8$ mA/V²（$K_n=\\frac12\\mu_nC_{ox}W/L$）、λ は約 0.01〜0.05 V⁻¹（例では 0.02 V⁻¹）', ko: '일반적인 값 $K_n=0.5$~$0.8$ mA/V²($K_n=\\frac12\\mu_nC_{ox}W/L$); λ 약 0.01~0.05 V⁻¹(예제에서는 0.02 V⁻¹)' },
    },
    {
      label: { zh: '栅源极限电压 $V_{GS(max)}$ 与栅电荷', en: 'Gate-source limit $V_{GS(max)}$ and gate charge', ja: 'ゲート・ソース限界電圧 $V_{GS(max)}$ とゲート電荷', ko: '게이트-소스 한계 전압 $V_{GS(max)}$와 게이트 전하' },
      value: { zh: 'IRF540N：$V_{GS(max)}=\\pm20$ V，总栅电荷 $Q_g\\approx71$ nC（$V_{GS}=10$ V）；栅氧化层击穿即永久损坏', en: 'IRF540N: $V_{GS(max)}=\\pm20$ V, total gate charge $Q_g\\approx71$ nC at $V_{GS}=10$ V; oxide breakdown is permanent', ja: 'IRF540N：$V_{GS(max)}=\\pm20$ V、総ゲート電荷 $Q_g\\approx71$ nC（$V_{GS}=10$ V）。酸化膜の破壊は永久故障です', ko: 'IRF540N: $V_{GS(max)}=\\pm20$ V, 총 게이트 전하 $Q_g\\approx71$ nC($V_{GS}=10$ V); 산화막 파괴는 영구 손상입니다' },
    },
  ],
  formulas: [
    {
      title: { zh: '饱和区平方律（常用约定）', en: 'Square law in saturation (common convention)', ja: '飽和領域の二乗則（一般的な約束）', ko: '포화 영역 제곱 법칙(일반 관례)' },
      tex: String.raw`i_D=K_n(v_{GS}-V_{TN})^2,\qquad K_n=\frac{1}{2}\mu_n C_{ox}\frac{W}{L}`,
      note: {
        zh: '适用条件：N 沟道增强型 $v_{GS}>V_{TN}$ 且 $v_{DS}\\ge v_{GS}-V_{TN}$。常用约定中 $K_n$ 已含 $1/2$，数值 0.5–0.8 mA/V²，不要再乘 $1/2$；若考虑沟道长度调制，把右端乘 $(1+\\lambda v_{DS})$。P 沟道用 $K_p$、$V_{TP}$（均为负）或取绝对值处理。',
        en: 'Valid for N-channel enhancement when $v_{GS}>V_{TN}$ and $v_{DS}\\ge v_{GS}-V_{TN}$. Here $K_n$ already contains the $1/2$ and is typically 0.5–0.8 mA/V², so do not multiply by $1/2$ again; with channel-length modulation multiply the right side by $(1+\\lambda v_{DS})$. For P-channel use $K_p$, $V_{TP}$ (both negative) or work with absolute values.',
        ja: '条件は N チャネルエンハンスメント形で $v_{GS}>V_{TN}$ かつ $v_{DS}\\ge v_{GS}-V_{TN}$ です。一般的な約束では $K_n$ はすでに $1/2$ を含み、値は 0.5〜0.8 mA/V² なので、さらに $1/2$ を掛けないでください。チャネル長変調を入れるときは右辺に $(1+\\lambda v_{DS})$ を掛けます。P チャネルは $K_p$、$V_{TP}$（どちらも負）を使うか絶対値で扱います。',
        ko: 'N채널 증가형에서 $v_{GS}>V_{TN}$이고 $v_{DS}\\ge v_{GS}-V_{TN}$일 때 성립합니다. 일반 관례에서 $K_n$은 이미 $1/2$을 포함하며 값은 보통 0.5~0.8 mA/V²이므로 $1/2$을 다시 곱하지 마세요. 채널 길이 변조를 넣으면 오른쪽에 $(1+\\lambda v_{DS})$를 곱합니다. P채널은 $K_p$, $V_{TP}$(둘 다 음수)를 쓰거나 절댓값으로 계산합니다.',
      },
    },
    {
      title: { zh: '三个工作区的判据与可变电阻区电流', en: 'Region conditions and triode-region current', ja: '3 領域の条件と可変抵抗領域の電流', ko: '세 영역의 판별 조건과 가변 저항 영역 전류' },
      tex: String.raw`\begin{aligned}\text{Cutoff: } & v_{GS}\le V_{TN}: & i_D=0\\ \text{Triode: } & v_{GS}>V_{TN},\ v_{DS}<v_{GS}-V_{TN}: & i_D=2K_n\left[(v_{GS}-V_{TN})v_{DS}-\frac{v_{DS}^2}{2}\right]\\ \text{Saturation: } & v_{GS}>V_{TN},\ v_{DS}\ge v_{GS}-V_{TN}: & i_D=K_n(v_{GS}-V_{TN})^2\end{aligned}`,
      note: {
        zh: '$v_{DS}$ 很小时 $i_D\\approx2K_n(v_{GS}-V_{TN})v_{DS}$，等效 $r_{DS(on)}\\approx1/[2K_n(v_{GS}-V_{TN})]$，随过驱动电压增大而减小。两区边界 $v_{DS}=v_{GS}-V_{TN}$ 处两式都等于 $K_n(v_{GS}-V_{TN})^2$。N 沟道增强型才直接套用；耗尽型把 $V_{TN}$ 换成负值，判据形式不变。',
        en: 'For small $v_{DS}$, $i_D\\approx2K_n(v_{GS}-V_{TN})v_{DS}$, equivalent to $r_{DS(on)}\\approx1/[2K_n(v_{GS}-V_{TN})]$, which falls as overdrive rises. At the boundary $v_{DS}=v_{GS}-V_{TN}$ both expressions equal $K_n(v_{GS}-V_{TN})^2$. These forms are written for N-channel enhancement; for depletion devices simply use the negative $V_{TN}$ in the same inequalities.',
        ja: '$v_{DS}$ が小さければ $i_D\\approx2K_n(v_{GS}-V_{TN})v_{DS}$ で、$r_{DS(on)}\\approx1/[2K_n(v_{GS}-V_{TN})]$ に相当し、オーバードライブが大きいほど小さくなります。境界 $v_{DS}=v_{GS}-V_{TN}$ では両式とも $K_n(v_{GS}-V_{TN})^2$ です。N チャネルエンハンスメント形向けの表記で、ディプレッション形では同じ不等式に負の $V_{TN}$ を入れて使えます。',
        ko: '$v_{DS}$가 작으면 $i_D\\approx2K_n(v_{GS}-V_{TN})v_{DS}$이고 $r_{DS(on)}\\approx1/[2K_n(v_{GS}-V_{TN})]$에 해당하며 오버드라이브가 클수록 작아집니다. 경계 $v_{DS}=v_{GS}-V_{TN}$에서 두 식 모두 $K_n(v_{GS}-V_{TN})^2$입니다. N채널 증가형 기준 표기이며 공핍형은 같은 부등식에 음의 $V_{TN}$을 넣어 씁니다.',
      },
    },
    {
      title: { zh: '跨导与输出电阻', en: 'Transconductance and output resistance', ja: '相互コンダクタンスと出力抵抗', ko: '트랜스컨덕턴스와 출력 저항' },
      tex: String.raw`g_m=2K_n(V_{GSQ}-V_{TN})=2\sqrt{K_n I_{DQ}},\qquad r_{ds}=\frac{1}{\lambda I_{DQ}}`,
      note: {
        zh: '必须用静态值 $I_{DQ}$、$V_{GSQ}$ 计算；$K_n$ 用 mA/V²、$I_{DQ}$ 用 mA 时 $g_m$ 单位是 mA/V（mS）。λ=0 或忽略沟道长度调制时 $r_{ds}\\to\\infty$（开路）；$g_m$ 与过驱动电压成正比、与 $\\sqrt{I_{DQ}}$ 成正比。',
        en: 'Use the quiescent values $I_{DQ}$ and $V_{GSQ}$; with $K_n$ in mA/V² and $I_{DQ}$ in mA, $g_m$ comes out in mA/V (mS). When λ=0 or channel-length modulation is neglected, $r_{ds}\\to\\infty$ (open circuit); $g_m$ is proportional to overdrive and to $\\sqrt{I_{DQ}}$.',
        ja: '静的値 $I_{DQ}$、$V_{GSQ}$ を使います。$K_n$ を mA/V²、$I_{DQ}$ を mA で入れると $g_m$ は mA/V（mS）です。λ=0 またはチャネル長変調を無視するときは $r_{ds}\\to\\infty$（開放）です。$g_m$ はオーバードライブに比例し、$\\sqrt{I_{DQ}}$ にも比例します。',
        ko: '정지값 $I_{DQ}$, $V_{GSQ}$를 사용합니다. $K_n$을 mA/V², $I_{DQ}$를 mA로 넣으면 $g_m$은 mA/V(mS)입니다. λ=0이거나 채널 길이 변조를 무시하면 $r_{ds}\\to\\infty$(개방)입니다. $g_m$은 오버드라이브에 비례하고 $\\sqrt{I_{DQ}}$에도 비례합니다.',
      },
    },
    {
      title: { zh: '共源放大器动态指标', en: 'Common-source amplifier metrics', ja: '共源増幅回路の動的指標', ko: '공통 소스 증폭기 동적 지표' },
      tex: String.raw`A_v=-g_m(r_{ds}\parallel R_D\parallel R_L),\qquad R_i=R_{g1}\parallel R_{g2},\qquad R_o=r_{ds}\parallel R_D`,
      note: {
        zh: '负号表示输出与输入反相。忽略 $r_{ds}$（λ=0）时 $A_v=-g_m(R_D\\parallel R_L)$、$R_o\\approx R_D$。源极有未旁路的 $R_s$ 时 $A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_s}$，$R_i$ 不变，$R_o\\approx R_D$。有信号源内阻时 $A_{vs}=A_v\\frac{R_i}{R_i+R_s}$；共漏（源极跟随器）$A_v\\approx\\frac{g_m(R_s\\parallel R_L)}{1+g_m(R_s\\parallel R_L)}\\approx1$。',
        en: 'The minus sign means the output is inverted. Neglecting $r_{ds}$ (λ=0) gives $A_v=-g_m(R_D\\parallel R_L)$ and $R_o\\approx R_D$. With an unbypassed source resistor $R_s$, $A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_s}$ while $R_i$ is unchanged and $R_o\\approx R_D$. With a source resistance $R_s$ at the input, $A_{vs}=A_v\\frac{R_i}{R_i+R_s}$; for a common-drain source follower, $A_v\\approx\\frac{g_m(R_s\\parallel R_L)}{1+g_m(R_s\\parallel R_L)}\\approx1$.',
        ja: 'マイナスは出力が反相であることを示します。$r_{ds}$ を無視（λ=0）すれば $A_v=-g_m(R_D\\parallel R_L)$、$R_o\\approx R_D$ です。ソースに未バイパスの $R_s$ があると $A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_s}$ で、$R_i$ は変わらず $R_o\\approx R_D$ です。信号源抵抗がある場合は $A_{vs}=A_v\\frac{R_i}{R_i+R_s}$、共ドレイン（ソースフォロワ）は $A_v\\approx\\frac{g_m(R_s\\parallel R_L)}{1+g_m(R_s\\parallel R_L)}\\approx1$ です。',
        ko: '음수 부호는 출력이 반상임을 뜻합니다. $r_{ds}$를 무시하면(λ=0) $A_v=-g_m(R_D\\parallel R_L)$, $R_o\\approx R_D$입니다. 소스에 바이패스하지 않은 $R_s$가 있으면 $A_v=-\\frac{g_m(R_D\\parallel R_L)}{1+g_mR_s}$이고 $R_i$는 그대로, $R_o\\approx R_D$입니다. 신호원 저항이 있으면 $A_{vs}=A_v\\frac{R_i}{R_i+R_s}$이고, 공통 드레인(소스 팔로워)은 $A_v\\approx\\frac{g_m(R_s\\parallel R_L)}{1+g_m(R_s\\parallel R_L)}\\approx1$입니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: 'CMOS 数字逻辑与处理器/存储器', en: 'CMOS digital logic, processors, and memory', ja: 'CMOS ディジタル論理とプロセッサ・メモリ', ko: 'CMOS 디지털 논리와 프로세서·메모리' },
      text: {
        zh: '微处理器、手机 SoC、SRAM/DRAM 与图像传感器里，NMOS/PMOS 互补对构成反相器、与非门、传输门和存储单元。稳态时上下拉不同时导通，静态功耗极低，栅极 $i_G\\approx0$ 又使前级几乎不耗驱动电流，所以能集成数十亿只管子。',
        en: 'Inside microprocessors, phone SoCs, SRAM/DRAM, and image sensors, complementary NMOS/PMOS pairs form inverters, NAND gates, transmission gates, and memory cells. In steady state pull-up and pull-down never conduct together, static power is tiny, and $i_G\\approx0$ means a stage barely loads its driver — enabling billions of transistors on one chip.',
        ja: 'マイクロプロセッサ、スマートフォンの SoC、SRAM/DRAM、イメージセンサでは、NMOS/PMOS の相補対がインバータ、NAND ゲート、トランスミッションゲート、メモリセルを作ります。定常状態ではプルアップとプルダウンが同時に導通せず静的電力はごく小さく、$i_G\\approx0$ で前段の駆動電流もほとんど要らないため、数十億個のトランジスタを集積できます。',
        ko: '마이크로프로세서, 스마트폰 SoC, SRAM/DRAM, 이미지 센서 속에서 NMOS/PMOS 상보 쌍은 인버터, NAND 게이트, 전송 게이트, 메모리 셀을 만듭니다. 정지 상태에서 풀업과 풀다운이 동시에 도통하지 않아 정적 전력이 아주 작고, $i_G\\approx0$이라 앞단의 구동 전류도 거의 필요 없어 한 칩에 수십억 개 트랜지스터를 집적할 수 있습니다.',
      },
    },
    {
      title: { zh: '高输入阻抗模拟前端与缓冲', en: 'High-impedance analog front ends and buffers', ja: '高入力インピーダンスのアナログフロントエンドとバッファ', ko: '고입력 임피던스 아날로그 프런트엔드와 버퍼' },
      text: {
        zh: 'pH 电极、压电传感器、电容麦克风输出信号极弱且内阻极高，MOSFET 共源级或源极跟随器输入电阻可达 $10^{12}\\ \\Omega$ 以上，几乎不取信号电流；CMOS 运放（如 TLC2272 一类）的输入级也用 MOSFET。',
        en: 'pH electrodes, piezoelectric sensors, and condenser microphones produce tiny signals from very high source impedance. A MOSFET common-source stage or source follower offers input resistance above $10^{12}\\ \\Omega$ and draws almost no signal current; CMOS op-amps use MOSFET input stages for the same reason.',
        ja: 'pH 電極、圧電センサ、コンデンサマイクは出力が非常に弱く内部抵抗が高い素子です。MOSFET の共源段やソースフォロワは $10^{12}\\ \\Omega$ 以上の入力抵抗を持ち、信号電流をほとんど取りません。CMOS オペアンプの入力段も同じ理由で MOSFET を使っています。',
        ko: 'pH 전극, 압전 센서, 콘덴서 마이크는 신호가 아주 약하고 내부 저항이 매우 높습니다. MOSFET 공통 소스단이나 소스 팔로워는 $10^{12}\\ \\Omega$ 이상의 입력 저항을 제공해 신호 전류를 거의 끌어오지 않습니다. CMOS 연산증폭기 입력단도 같은 이유로 MOSFET을 씁니다.',
      },
    },
    {
      title: { zh: '功率开关与开关电源', en: 'Power switches and switching converters', ja: 'パワースイッチとスイッチング電源', ko: '파워 스위치와 스위칭 전원' },
      text: {
        zh: '在 Buck/Boost 变换器、电机 H 桥、负载开关与电磁阀驱动中，功率 MOSFET 在截止（断开）和可变电阻区（闭合，$R_{DS(on)}$ 仅几十 mΩ）之间快速切换，导通损耗 $P=I_D^2R_{DS(on)}$ 很小。IRF540N 这类管子承受 100 V/33 A，但需要约 10 V 栅极驱动与足够散热，桥式电路中还要利用或防范体二极管续流。',
        en: 'In buck/boost converters, motor H-bridges, load switches, and solenoid drivers, power MOSFETs switch rapidly between cutoff (off) and the triode region (on, $R_{DS(on)}$ of only tens of milliohms), so conduction loss $P=I_D^2R_{DS(on)}$ is small. A part like the IRF540N handles 100 V/33 A but needs about 10 V gate drive and adequate heatsinking, and bridges must account for body-diode freewheeling.',
        ja: 'Buck/Boost コンバータ、モータの H ブリッジ、ロードスイッチ、電磁弁ドライバでは、パワー MOSFET が遮断（オフ）と可変抵抗領域（オン、$R_{DS(on)}$ は数十 mΩ 程度）を高速に切り替え、導通損失 $P=I_D^2R_{DS(on)}$ を小さく抑えます。IRF540N のような素子は 100 V/33 A に耐えますが、約 10 V のゲート駆動と十分な放熱が必要で、ブリッジ回路ではボディダイオードの還流を利用または考慮します。',
        ko: '벅/부스트 컨버터, 모터 H 브리지, 부하 스위치, 솔레노이드 구동에서 파워 MOSFET은 차단(오프)과 가변 저항 영역(온, $R_{DS(on)}$이 수십 mΩ에 불과) 사이를 빠르게 오가며 도통 손실 $P=I_D^2R_{DS(on)}$을 작게 유지합니다. IRF540N 같은 소자는 100 V/33 A를 견디지만 약 10 V 게이트 구동과 충분한 방열이 필요하고, 브리지 회로에서는 바디 다이오드 환류를 활용하거나 대비해야 합니다.',
      },
    },
    {
      title: { zh: '模拟开关、电流镜与有源负载', en: 'Analog switches, current mirrors, and active loads', ja: 'アナログスイッチ・カレントミラー・能動負荷', ko: '아날로그 스위치, 전류 미러, 능동 부하' },
      text: {
        zh: 'CMOS 传输门把 NMOS 与 PMOS 并联，在可变电阻区作为轨到轨双向模拟开关，用于多路选择、采样保持和开关电容电路；电流镜中两只匹配 MOSFET 共享栅极，把基准电流复制到放大级，恒流源作有源负载可在低电源电压下获得很高的等效交流电阻与增益。',
        en: 'A CMOS transmission gate parallels NMOS and PMOS in the triode region as a rail-to-rail bidirectional analog switch for multiplexers, sample-and-hold, and switched-capacitor circuits. In a current mirror two matched MOSFETs share a gate to copy a reference current into an amplifier stage, and a current-source active load gives very high AC load resistance and gain even at low supply voltage.',
        ja: 'CMOS トランスミッションゲートは NMOS と PMOS を並列にして可変抵抗領域でレールツーレールの双方向アナログスイッチとして働き、マルチプレクサ、サンプルホールド、スイッチトキャパシタ回路に使われます。カレントミラーでは整合した 2 個の MOSFET がゲートを共有して基準電流を増幅段にコピーし、定電流源を能動負荷にすると低電源電圧でも非常に大きな交流負荷抵抗と利得が得られます。',
        ko: 'CMOS 전송 게이트는 NMOS와 PMOS를 병렬로 두어 가변 저항 영역에서 레일투레일 양방향 아날로그 스위치로 동작하며 멀티플렉서, 샘플앤홀드, 스위치드 커패시터 회로에 쓰입니다. 전류 미러에서는 짝맞춤 MOSFET 두 개가 게이트를 공유해 기준 전류를 증폭단으로 복사하고, 정전류원 능동 부하는 낮은 전원 전압에서도 매우 큰 교류 부하 저항과 이득을 줍니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把 $K_n$ 的 1/2 算了两遍，或 $g_m$ 公式记错', en: 'Counting the 1/2 in $K_n$ twice, or misremembering $g_m$', ja: '$K_n$ の 1/2 を二重に数える／$g_m$ の式を間違える', ko: '$K_n$의 1/2을 두 번 세거나 $g_m$ 공식을 잘못 외운다' },
      text: {
        zh: '常用约定定义 $K_n$ 时已含 $1/2$（典型 0.5–0.8 mA/V²），饱和公式是 $I_D=K_n(V_{GS}-V_{TN})^2$；若再乘 1/2，电流会只有正确值的一半。相应地 $g_m=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$；另一种常见约定用 $I_D=\\frac12K_n(V_{GS}-V_T)^2$、$g_m=\\sqrt{2K_nI_D}$，两套不能混用。算题前先看题目给的 $K_n$ 数值和公式约定。',
        en: 'The usual convention defines $K_n$ with the $1/2$ included (typically 0.5–0.8 mA/V²), so the saturation law is $I_D=K_n(V_{GS}-V_{TN})^2$; multiplying by 1/2 again halves the current. Correspondingly $g_m=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$. Another common convention uses $I_D=\\frac12K_n(V_{GS}-V_T)^2$ and $g_m=\\sqrt{2K_nI_D}$; never mix the conventions. Check the given $K_n$ values and formula convention before solving.',
        ja: '一般的な約束では $K_n$ はすでに $1/2$ を含み（典型 0.5〜0.8 mA/V²）、飽和式は $I_D=K_n(V_{GS}-V_{TN})^2$ です。さらに 1/2 を掛けると電流は正しい値の半分になります。対応して $g_m=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$ です。$I_D=\\frac12K_n(V_{GS}-V_T)^2$、$g_m=\\sqrt{2K_nI_D}$ と書く流儀もあり、2 つの流儀を混ぜてはいけません。解く前に $K_n$ の数値と式の約束を確認します。',
        ko: '일반 관례에서 $K_n$은 이미 $1/2$을 포함하고(보통 0.5~0.8 mA/V²), 포화식은 $I_D=K_n(V_{GS}-V_{TN})^2$입니다. 여기에 1/2를 또 곱하면 전류가 올바른 값의 절반이 됩니다. 이에 맞춰 $g_m=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$입니다. $I_D=\\frac12K_n(V_{GS}-V_T)^2$, $g_m=\\sqrt{2K_nI_D}$를 쓰는 관례도 있으므로 두 관례를 섞으면 안 됩니다. 풀기 전에 주어진 $K_n$ 값과 공식 관례를 확인하세요.',
      },
    },
    {
      title: { zh: '不检验饱和条件，或误以为 $R_i=\\infty$', en: 'Skipping the saturation check, or assuming $R_i=\\infty$', ja: '飽和条件を確認しない／$R_i=\\infty$ と誤解する', ko: '포화 조건을 확인하지 않거나 $R_i=\\infty$로 오해한다' },
      text: {
        zh: '平方律只在 $V_{GS}>V_{TN}$ 且 $V_{DS}\\ge V_{GS}-V_{TN}$ 时成立，题目常故意给一个 $V_{DS}<V_{GS}-V_{TN}$ 的偏置，套平方律就算错。另外 $i_G\\approx0$ 只说明栅极本身不取电流，放大器的输入电阻仍由偏置电阻决定，$R_i=R_{g1}\\parallel R_{g2}$ 通常只有几十到几百 kΩ，不是无穷大。',
        en: 'The square law holds only when $V_{GS}>V_{TN}$ and $V_{DS}\\ge V_{GS}-V_{TN}$; problems often set $V_{DS}$ below this boundary, where using the square law is wrong. Also, $i_G\\approx0$ only means the gate itself draws no current — the amplifier input resistance is still set by the bias network, $R_i=R_{g1}\\parallel R_{g2}$, typically tens to hundreds of kΩ, not infinity.',
        ja: '二乗則は $V_{GS}>V_{TN}$ かつ $V_{DS}\\ge V_{GS}-V_{TN}$ のときだけ成立します。問題では $V_{DS}$ がこの境界を下回るよう仕組まれることがあり、そこで二乗則を使うと誤りです。また $i_G\\approx0$ はゲート自体が電流を取らないという意味にすぎず、増幅器の入力抵抗はバイアス抵抗で決まり、$R_i=R_{g1}\\parallel R_{g2}$ は通常数十〜数百 kΩ で無限大ではありません。',
        ko: '제곱 법칙은 $V_{GS}>V_{TN}$이고 $V_{DS}\\ge V_{GS}-V_{TN}$일 때만 성립합니다. 문제에서는 $V_{DS}$가 이 경계 아래인 경우가 자주 있는데, 거기서 제곱 법칙을 쓰면 틀립니다. 또한 $i_G\\approx0$은 게이트 자체가 전류를 끌어오지 않는다는 뜻일 뿐이며, 증폭기 입력 저항은 바이어스 저항으로 정해지는 $R_i=R_{g1}\\parallel R_{g2}$로 보통 수십~수백 kΩ이지 무한대가 아닙니다.',
      },
    },
    {
      title: { zh: '栅极悬空、忽视 ESD 与驱动电压不足', en: 'Floating gates, ESD, and insufficient gate drive', ja: 'ゲートの浮き、ESD、ゲート駆動電圧不足', ko: '게이트 띄움, ESD, 부족한 게이트 구동 전압' },
      text: {
        zh: 'MOSFET 栅极绝缘电阻极高，悬空时几皮法的寄生电容上的感应电荷就能让它偏离截止或导通，甚至击穿氧化层；焊接、拿取应接地防静电，$V_{GS}$ 不得超过 $\\pm20$ V（IRF540N）。此外 IRF540N 的 $V_{GS(th)}$ 达 2–4 V，3.3 V 单片机高电平只能让它微弱导通、$R_{DS(on)}$ 很大甚至发热；功率管应配 10 V 左右栅极驱动或选逻辑电平 MOSFET。',
        en: 'A MOSFET gate has extremely high insulation resistance, so when left floating a few picocoulombs of induced charge on its parasitic capacitance can push it out of the intended state or rupture the oxide. Ground yourself and the workbench during handling, and keep $V_{GS}$ within $\\pm20$ V for the IRF540N. Moreover, the IRF540N has $V_{GS(th)}$ of 2–4 V, so a 3.3 V microcontroller high level only weakly turns it on, leaving a large $R_{DS(on)}$ and possible overheating; use about 10 V gate drive for power devices or pick a logic-level MOSFET.',
        ja: 'MOSFET のゲートは絶縁抵抗が非常に高いため、浮かせておくと数 pF の寄生容量に誘導された電荷で意図しないオン・オフや酸化膜破壊が起こり得ます。取り扱い時は接地して静電気を防ぎ、IRF540N では $V_{GS}$ を $\\pm20$ V 以内に保ちます。さらに IRF540N の $V_{GS(th)}$ は 2〜4 V なので、3.3 V マイコンの High では弱くしかオンせず、$R_{DS(on)}$ が大きく発熱のおそれがあります。パワー素子には 10 V 前後のゲート駆動を使うか、ロジックレベル MOSFET を選びます。',
        ko: 'MOSFET 게이트는 절연 저항이 대단히 커서 띄워 두면 몇 pF의 기생 커패시턴스에 유도된 전하만으로도 의도치 않게 켜지거나 꺼지고 심하면 산화막이 파괴됩니다. 취급 시 접지해 정전기를 막고, IRF540N은 $V_{GS}$를 $\\pm20$ V 이내로 유지하세요. 또한 IRF540N의 $V_{GS(th)}$는 2~4 V라 3.3 V 마이크로컨트롤러의 하이 레벨로는 약하게만 켜져 $R_{DS(on)}$이 커지고 과열될 수 있습니다. 파워 소자에는 약 10 V 게이트 구동을 쓰거나 로직 레벨 MOSFET을 선택하세요.',
      },
    },
    {
      title: { zh: '忽视体二极管方向与导通损耗发热', en: 'Ignoring the body diode and on-state heating', ja: 'ボディダイオードの向きと導通損失の発熱を軽視する', ko: '바디 다이오드 방향과 도통 손실 발열을 무시한다' },
      text: {
        zh: 'N 沟道分立 MOSFET 的体二极管由 S 指向 D，P 沟道由 D 指向 S；把 NMOS 用在高端开关（负载接地侧）时，体二极管会把输出钳在比电源低约 0.7 V 处，无法真正关断。功率计算还要用 $P=I_D^2R_{DS(on)}$，而 $R_{DS(on)}$ 随结温升高而增大（可达冷态的 1.5–2 倍），大电流下必须按热态阻值校核温升与散热片。',
        en: 'The body diode of an N-channel discrete MOSFET points S→D and that of a P-channel device D→S; using an NMOS as a high-side switch with the load grounded lets its body diode clamp the output about 0.7 V below the supply, so it never truly turns off. For thermal design, use $P=I_D^2R_{DS(on)}$, remembering that $R_{DS(on)}$ rises with junction temperature (often 1.5–2× its cold value), so high-current designs must check temperature rise and heatsinking with the hot resistance.',
        ja: 'N チャネル分立 MOSFET のボディダイオードは S→D、P チャネルは D→S 向きです。NMOS を高サイドスイッチ（負荷が接地側）に使うと、ボディダイオードが出力を電源より約 0.7 V 低い電位にクランプし、本当にはオフできません。熱設計では $P=I_D^2R_{DS(on)}$ を使いますが、$R_{DS(on)}$ は接合温度とともに増加し（低温時の 1.5〜2 倍になることもある）ため、大電流では高温時の抵抗で温度上昇と放熱を検討します。',
        ko: 'N채널 이산 MOSFET의 바디 다이오드는 S→D, P채널은 D→S 방향입니다. NMOS를 하이 사이드 스위치(부하 접지 측)로 쓰면 바디 다이오드가 출력을 전원보다 약 0.7 V 낮은 전위로 클램프해 완전히 끌 수 없습니다. 열 설계에는 $P=I_D^2R_{DS(on)}$을 쓰는데, $R_{DS(on)}$은 접합 온도가 오르면 커지므로(저온 값의 1.5~2배까지) 큰 전류에서는 고온 저항으로 온도 상승과 방열을 검토해야 합니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '四类型判别：$v_{GS}=0$ 时 $i_D=0$ 为增强型、非零为耗尽型；$i_D$ 随 $v_{GS}$ 变正而增大为 N 沟道、变负而增大为 P 沟道。符号：N 增强 $V_T>0$、N 耗尽 $V_T<0$、P 增强 $V_T<0$、P 耗尽 $V_T>0$。',
      '三区先判条件再套公式：截止 $v_{GS}\\le V_{TN}$，$i_D=0$；可变电阻区 $v_{DS}<v_{GS}-V_{TN}$，$i_D=2K_n[(v_{GS}-V_{TN})v_{DS}-v_{DS}^2/2]$；饱和区 $v_{DS}\\ge v_{GS}-V_{TN}$，$i_D=K_n(v_{GS}-V_{TN})^2$（$K_n$ 约定已含 1/2，0.5–0.8 mA/V²）。',
      '小信号与共源：$g_m=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$，$r_{ds}=1/(\\lambda I_{DQ})$；$A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)\\approx-g_m(R_D\\parallel R_L)$，$R_i=R_{g1}\\parallel R_{g2}$，$R_o=r_{ds}\\parallel R_D\\approx R_D$；未旁路 $R_s$ 时 $A_v=-g_m(R_D\\parallel R_L)/(1+g_mR_s)$。',
      'BJT 与 MOSFET 简答按“电流控制/电压控制、双极型/单极型、输入电阻小/极大（$i_G\\approx0$）、指数/平方律、温度稳定性与集成度、跨导与速度”分点；CMOS 互补对稳态无直流通路、静态功耗极低；NMOS 体二极管 S→D，功率管注意 $R_{DS(on)}$ 发热与栅极驱动。',
    ],
    en: [
      'Identify the four types: $i_D=0$ at $v_{GS}=0$ means enhancement, nonzero means depletion; $i_D$ rising as $v_{GS}$ goes more positive means N-channel, rising as $v_{GS}$ goes more negative means P-channel. Signs: N-enhancement $V_T>0$, N-depletion $V_T<0$, P-enhancement $V_T<0$, P-depletion $V_T>0$.',
      'Check conditions before choosing a region formula: cutoff $v_{GS}\\le V_{TN}$, $i_D=0$; triode $v_{DS}<v_{GS}-V_{TN}$, $i_D=2K_n[(v_{GS}-V_{TN})v_{DS}-v_{DS}^2/2]$; saturation $v_{DS}\\ge v_{GS}-V_{TN}$, $i_D=K_n(v_{GS}-V_{TN})^2$ ($K_n$ already includes 1/2 under the usual convention, 0.5–0.8 mA/V²).',
      'Small signal and common source: $g_m=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$, $r_{ds}=1/(\\lambda I_{DQ})$; $A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)\\approx-g_m(R_D\\parallel R_L)$, $R_i=R_{g1}\\parallel R_{g2}$, $R_o=r_{ds}\\parallel R_D\\approx R_D$; with unbypassed $R_s$, $A_v=-g_m(R_D\\parallel R_L)/(1+g_mR_s)$.',
      'For BJT vs MOSFET short answers, list control type (current vs voltage), carriers (bipolar vs unipolar), input resistance (low vs huge with $i_G\\approx0$), exponential vs square law, thermal stability/integration, and transconductance/speed. CMOS pairs have no steady-state DC path and tiny static power; an NMOS body diode points S→D, and power stages need attention to $R_{DS(on)}$ heating and gate drive.',
    ],
    ja: [
      '4 タイプの見分け方：$v_{GS}=0$ で $i_D=0$ ならエンハンスメント形、ゼロでなければディプレッション形。$v_{GS}$ を正にすると $i_D$ が増えれば N チャネル、負にすると増えれば P チャネルです。符号は N エンハンスメント $V_T>0$、N ディプレッション $V_T<0$、P エンハンスメント $V_T<0$、P ディプレッション $V_T>0$ です。',
      '領域の式を選ぶ前に条件を確認します。遮断は $v_{GS}\\le V_{TN}$ で $i_D=0$、可変抵抗領域は $v_{DS}<v_{GS}-V_{TN}$ で $i_D=2K_n[(v_{GS}-V_{TN})v_{DS}-v_{DS}^2/2]$、飽和領域は $v_{DS}\\ge v_{GS}-V_{TN}$ で $i_D=K_n(v_{GS}-V_{TN})^2$（$K_n$ は 1/2 を含み 0.5〜0.8 mA/V²）。',
      '小信号と共源：$g_m=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$、$r_{ds}=1/(\\lambda I_{DQ})$。$A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)\\approx-g_m(R_D\\parallel R_L)$、$R_i=R_{g1}\\parallel R_{g2}$、$R_o=r_{ds}\\parallel R_D\\approx R_D$。$R_s$ をバイパスしない場合は $A_v=-g_m(R_D\\parallel R_L)/(1+g_mR_s)$ です。',
      'BJT と MOSFET の記述は、電流制御／電圧制御、バイポーラ／ユニポーラ、入力抵抗の小／大（$i_G\\approx0$）、指数／二乗則、温度安定性と集積度、相互コンダクタンスと速度の順に。CMOS 相補対は定常的に直流経路がなく静的電力が極小、NMOS のボディダイオードは S→D、パワー段では $R_{DS(on)}$ の発熱とゲート駆動に注意します。',
    ],
    ko: [
      '네 가지 유형 판별: $v_{GS}=0$에서 $i_D=0$이면 증가형, 0이 아니면 공핍형입니다. $v_{GS}$를 양으로 할 때 $i_D$가 늘면 N채널, 음으로 할 때 늘면 P채널입니다. 부호는 N 증가형 $V_T>0$, N 공핍형 $V_T<0$, P 증가형 $V_T<0$, P 공핍형 $V_T>0$입니다.',
      '영역 공식을 고르기 전에 조건부터 확인합니다. 차단은 $v_{GS}\\le V_{TN}$이고 $i_D=0$, 가변 저항 영역은 $v_{DS}<v_{GS}-V_{TN}$이고 $i_D=2K_n[(v_{GS}-V_{TN})v_{DS}-v_{DS}^2/2]$, 포화 영역은 $v_{DS}\\ge v_{GS}-V_{TN}$이고 $i_D=K_n(v_{GS}-V_{TN})^2$입니다($K_n$은 1/2 포함, 0.5~0.8 mA/V²).',
      '소신호와 공통 소스: $g_m=2K_n(V_{GSQ}-V_{TN})=2\\sqrt{K_nI_{DQ}}$, $r_{ds}=1/(\\lambda I_{DQ})$; $A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)\\approx-g_m(R_D\\parallel R_L)$, $R_i=R_{g1}\\parallel R_{g2}$, $R_o=r_{ds}\\parallel R_D\\approx R_D$; $R_s$를 바이패스하지 않으면 $A_v=-g_m(R_D\\parallel R_L)/(1+g_mR_s)$입니다.',
      'BJT와 MOSFET 서술은 전류 제어/전압 제어, 바이폴라/단극성, 입력 저항 소/대($i_G\\approx0$), 지수/제곱 법칙, 열 안정성과 집적도, 트랜스컨덕턴스와 속도 순으로 정리합니다. CMOS 상보 쌍은 정지 상태에서 직류 경로가 없어 정적 전력이 극히 작고, NMOS 바디 다이오드는 S→D이며, 파워 단은 $R_{DS(on)}$ 발열과 게이트 구동에 주의합니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: 'N 沟道增强型 MOSFET：$V_{TN}=1$ V，$K_n=0.8$ mA/V²，偏置在 $V_{GS}=2$ V、$V_{DS}=3$ V，则漏极电流 $I_D$ 为？',
        en: 'An N-channel enhancement MOSFET has $V_{TN}=1$ V and $K_n=0.8$ mA/V², biased at $V_{GS}=2$ V and $V_{DS}=3$ V. Its drain current $I_D$ is:',
        ja: 'N チャネルエンハンスメント MOSFET で $V_{TN}=1$ V、$K_n=0.8$ mA/V²、$V_{GS}=2$ V、$V_{DS}=3$ V のとき、ドレイン電流 $I_D$ は？',
        ko: 'N채널 증가형 MOSFET에서 $V_{TN}=1$ V, $K_n=0.8$ mA/V²이고 $V_{GS}=2$ V, $V_{DS}=3$ V로 바이어스되었습니다. 드레인 전류 $I_D$는?',
      },
      options: {
        zh: ['0.4 mA', '1.6 mA', '0.8 mA', '0 mA'],
        en: ['0.4 mA', '1.6 mA', '0.8 mA', '0 mA'],
        ja: ['0.4 mA', '1.6 mA', '0.8 mA', '0 mA'],
        ko: ['0.4 mA', '1.6 mA', '0.8 mA', '0 mA'],
      },
      answer: 2,
      explain: {
        zh: '$V_{GS}>V_{TN}$ 且 $V_{DS}=3\\ \\mathrm{V}\\ge V_{GS}-V_{TN}=1\\ \\mathrm{V}$，工作在饱和区，$I_D=K_n(V_{GS}-V_{TN})^2=0.8\\times(2-1)^2=0.8$ mA。0.4 mA 是又乘了一次 1/2（$\\frac12K_nV_{OV}^2$），不符合常用约定中 $K_n$ 已含 1/2；1.6 mA 是忘了平方（$2K_nV_{OV}$，正好是 $g_m$ 的数值）；0 mA 误判为截止区，但 $V_{GS}=2\\ \\mathrm{V}>1\\ \\mathrm{V}$ 已经导通。',
        en: '$V_{GS}>V_{TN}$ and $V_{DS}=3\\ \\mathrm{V}\\ge V_{GS}-V_{TN}=1\\ \\mathrm{V}$, so the device is saturated and $I_D=K_n(V_{GS}-V_{TN})^2=0.8\\times(2-1)^2=0.8$ mA. 0.4 mA multiplies by 1/2 again ($\\frac12K_nV_{OV}^2$), violating the usual convention that $K_n$ already includes 1/2; 1.6 mA forgets to square ($2K_nV_{OV}$, numerically the transconductance); 0 mA wrongly calls it cutoff even though $V_{GS}=2\\ \\mathrm{V}>1\\ \\mathrm{V}$.',
        ja: '$V_{GS}>V_{TN}$ かつ $V_{DS}=3\\ \\mathrm{V}\\ge V_{GS}-V_{TN}=1\\ \\mathrm{V}$ なので飽和領域で、$I_D=K_n(V_{GS}-V_{TN})^2=0.8\\times(2-1)^2=0.8$ mA です。0.4 mA は $\\frac12K_nV_{OV}^2$ と 1/2 を二重に掛けた値で、$K_n$ に 1/2 を含む一般的な約束に反します。1.6 mA は二乗を忘れた $2K_nV_{OV}$（ちょうど $g_m$ の数値）です。0 mA は遮断領域と誤判定した値ですが、$V_{GS}=2\\ \\mathrm{V}>1\\ \\mathrm{V}$ で導通しています。',
        ko: '$V_{GS}>V_{TN}$이고 $V_{DS}=3\\ \\mathrm{V}\\ge V_{GS}-V_{TN}=1\\ \\mathrm{V}$이므로 포화 영역이며 $I_D=K_n(V_{GS}-V_{TN})^2=0.8\\times(2-1)^2=0.8$ mA입니다. 0.4 mA는 $\\frac12K_nV_{OV}^2$처럼 1/2을 두 번 곱한 값이라 $K_n$에 1/2이 포함된 일반 관례에 어긋납니다. 1.6 mA는 제곱을 빠뜨린 $2K_nV_{OV}$(바로 $g_m$의 수치)입니다. 0 mA는 차단 영역으로 잘못 판정한 값이지만 $V_{GS}=2\\ \\mathrm{V}>1\\ \\mathrm{V}$이므로 이미 도통합니다.',
      },
    },
    {
      question: {
        zh: '仍取 $V_{TN}=1$ V、$K_n=0.8$ mA/V²、$V_{GS}=2$ V，但 $V_{DS}=0.5$ V。该管的工作区与 $I_D$ 是？',
        en: 'Take $V_{TN}=1$ V, $K_n=0.8$ mA/V², $V_{GS}=2$ V again, but now $V_{DS}=0.5$ V. The region and $I_D$ are:',
        ja: '$V_{TN}=1$ V、$K_n=0.8$ mA/V²、$V_{GS}=2$ V のまま $V_{DS}=0.5$ V にすると、動作領域と $I_D$ は？',
        ko: '다시 $V_{TN}=1$ V, $K_n=0.8$ mA/V², $V_{GS}=2$ V이고 이제 $V_{DS}=0.5$ V입니다. 동작 영역과 $I_D$는?',
      },
      options: {
        zh: ['饱和区，$I_D=0.8$ mA', '可变电阻区，$I_D=0.6$ mA', '截止区，$I_D=0$', '可变电阻区，$I_D=0.8$ mA'],
        en: ['Saturation, $I_D=0.8$ mA', 'Triode (variable resistance), $I_D=0.6$ mA', 'Cutoff, $I_D=0$', 'Triode (variable resistance), $I_D=0.8$ mA'],
        ja: ['飽和領域、$I_D=0.8$ mA', '可変抵抗領域、$I_D=0.6$ mA', '遮断領域、$I_D=0$', '可変抵抗領域、$I_D=0.8$ mA'],
        ko: ['포화 영역, $I_D=0.8$ mA', '가변 저항 영역, $I_D=0.6$ mA', '차단 영역, $I_D=0$', '가변 저항 영역, $I_D=0.8$ mA'],
      },
      answer: 1,
      explain: {
        zh: '$V_{OV}=V_{GS}-V_{TN}=1$ V，而 $V_{DS}=0.5\\ \\mathrm{V}<1\\ \\mathrm{V}$，所以工作在可变电阻（三极管）区：$I_D=2K_n[V_{OV}V_{DS}-V_{DS}^2/2]=2\\times0.8\\times[1\\times0.5-0.5^2/2]=1.6\\times0.375=0.6$ mA。选饱和区 0.8 mA 是漏了 $V_{DS}\\ge V_{OV}$ 检验；选截止区无视 $V_{GS}>V_{TN}$；“可变电阻区 0.8 mA”虽然区判对了，却仍套饱和公式。',
        en: '$V_{OV}=V_{GS}-V_{TN}=1$ V while $V_{DS}=0.5\\ \\mathrm{V}<1\\ \\mathrm{V}$, so the device is in the triode (variable-resistance) region: $I_D=2K_n[V_{OV}V_{DS}-V_{DS}^2/2]=2\\times0.8\\times[1\\times0.5-0.5^2/2]=1.6\\times0.375=0.6$ mA. Saturation at 0.8 mA skips the $V_{DS}\\ge V_{OV}$ check; cutoff ignores $V_{GS}>V_{TN}$; “triode, 0.8 mA” names the region correctly but still uses the saturation formula.',
        ja: '$V_{OV}=V_{GS}-V_{TN}=1$ V に対し $V_{DS}=0.5\\ \\mathrm{V}<1\\ \\mathrm{V}$ なので可変抵抗（トライオード）領域で、$I_D=2K_n[V_{OV}V_{DS}-V_{DS}^2/2]=2\\times0.8\\times[1\\times0.5-0.5^2/2]=1.6\\times0.375=0.6$ mA です。飽和領域 0.8 mA は $V_{DS}\\ge V_{OV}$ の確認を怠った値、遮断領域は $V_{GS}>V_{TN}$ を無視した値、「可変抵抗領域 0.8 mA」は領域判定は正しいものの飽和式をそのまま使った値です。',
        ko: '$V_{OV}=V_{GS}-V_{TN}=1$ V인데 $V_{DS}=0.5\\ \\mathrm{V}<1\\ \\mathrm{V}$이므로 가변 저항(트라이오드) 영역이고 $I_D=2K_n[V_{OV}V_{DS}-V_{DS}^2/2]=2\\times0.8\\times[1\\times0.5-0.5^2/2]=1.6\\times0.375=0.6$ mA입니다. 포화 영역 0.8 mA는 $V_{DS}\\ge V_{OV}$ 확인을 빠뜨린 값, 차단 영역은 $V_{GS}>V_{TN}$을 무시한 값, ‘가변 저항 영역 0.8 mA’는 영역 판정은 맞지만 포화식을 그대로 쓴 값입니다.',
      },
    },
    {
      question: {
        zh: '共源放大器：$g_m=1.6$ mA/V，$R_D=3.9$ kΩ，$R_L=\\infty$，$r_{ds}=62.5$ kΩ（由 λ=0.02 V⁻¹、$I_{DQ}=0.8$ mA 得到），则电压增益 $A_v$ 约为？',
        en: 'Common-source amplifier: $g_m=1.6$ mA/V, $R_D=3.9$ kΩ, $R_L=\\infty$, and $r_{ds}=62.5$ kΩ (from λ=0.02 V⁻¹ and $I_{DQ}=0.8$ mA). The voltage gain $A_v$ is about:',
        ja: '共源増幅回路：$g_m=1.6$ mA/V、$R_D=3.9$ kΩ、$R_L=\\infty$、$r_{ds}=62.5$ kΩ（λ=0.02 V⁻¹、$I_{DQ}=0.8$ mA より）のとき、電圧利得 $A_v$ はおよそ？',
        ko: '공통 소스 증폭기: $g_m=1.6$ mA/V, $R_D=3.9$ kΩ, $R_L=\\infty$, $r_{ds}=62.5$ kΩ(λ=0.02 V⁻¹, $I_{DQ}=0.8$ mA에서 계산). 전압 이득 $A_v$는 약?',
      },
      options: {
        zh: ['$-5.87$', '$-6.24$', '$-1.6$', '$-3.67$'],
        en: ['$-5.87$', '$-6.24$', '$-1.6$', '$-3.67$'],
        ja: ['$-5.87$', '$-6.24$', '$-1.6$', '$-3.67$'],
        ko: ['$-5.87$', '$-6.24$', '$-1.6$', '$-3.67$'],
      },
      answer: 0,
      explain: {
        zh: '$A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)=-1.6\\ \\mathrm{mA/V}\\times(62.5\\parallel3.9)\\ \\mathrm{kΩ}\\approx-1.6\\times3.671\\approx-5.87$（V/V）。$-6.24$ 是忽略 $r_{ds}$ 的 $-g_mR_D$；$-1.6$ 只写了 $g_m$ 的数值，忘了乘负载电阻且单位不对；$-3.67$ 是 $r_{ds}\\parallel R_D$（kΩ）的阻值，被误当成增益；另外正号 $+5.87$ 也不对，共源输出反相。',
        en: '$A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)=-1.6\\ \\mathrm{mA/V}\\times(62.5\\parallel3.9)\\ \\mathrm{kΩ}\\approx-1.6\\times3.671\\approx-5.87$ (V/V). $-6.24$ is $-g_mR_D$ ignoring $r_{ds}$; $-1.6$ is just the numerical value of $g_m$ with no load resistance (and wrong units); $-3.67$ is the resistance $r_{ds}\\parallel R_D$ in kΩ mistaken for a gain; a positive $+5.87$ would also be wrong because the common-source stage inverts.',
        ja: '$A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)=-1.6\\ \\mathrm{mA/V}\\times(62.5\\parallel3.9)\\ \\mathrm{kΩ}\\approx-1.6\\times3.671\\approx-5.87$（V/V）です。$-6.24$ は $r_{ds}$ を無視した $-g_mR_D$、$-1.6$ は $g_m$ の数値だけで負荷抵抗を掛けておらず単位も不適切、$-3.67$ は抵抗 $r_{ds}\\parallel R_D$（kΩ）を利得と取り違えた値です。正の $+5.87$ も、共源回路は反相なので誤りです。',
        ko: '$A_v=-g_m(r_{ds}\\parallel R_D\\parallel R_L)=-1.6\\ \\mathrm{mA/V}\\times(62.5\\parallel3.9)\\ \\mathrm{kΩ}\\approx-1.6\\times3.671\\approx-5.87$(V/V)입니다. $-6.24$는 $r_{ds}$를 무시한 $-g_mR_D$이고, $-1.6$은 $g_m$의 수치만 쓰고 부하 저항을 곱하지 않은 값이며 단위도 틀립니다. $-3.67$은 저항 $r_{ds}\\parallel R_D$(kΩ)를 이득으로 착각한 값입니다. 양수 $+5.87$도 공통 소스 단은 반상이므로 틀립니다.',
      },
    },
  ],
  related: ['diode', 'bjt', 'jfet', 'opamp', 'current-source'],
  lab: { engine: 'mosfet' },
  model3d: { kind: 'to220', label: 'IRF540N', pins: 3, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '模拟电子技术 · 第4章 场效应三极管及放大电路',
    '数字电子技术 · 第3章 逻辑门电路（CMOS 反相器与与非门）',
    '核心讲义 · 模电 一、半导体器件与二极管（1.3 BJT 与 MOSFET：工作区、方程与识别；MOSFET 分类）',
    '核心讲义 · 模电 二、基本放大电路：从 Q 点到 Av、Ri、Ro（2.3 MOSFET 共源放大电路）',
  ],
};

export default mosfet;
