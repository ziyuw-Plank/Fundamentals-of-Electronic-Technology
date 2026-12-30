import type { ComponentDoc } from '../../types';

const pld: ComponentDoc = {
  id: 'pld',
  course: 'digital',
  category: 'mixed',
  chapter: 'digital-8',
  order: 45,
  level: 'core',
  name: { zh: '可编程逻辑器件（PLD）', en: 'Programmable Logic Device (PLD)', ja: 'プログラマブル論理デバイス（PLD）', ko: '프로그래머블 논리 소자(PLD)' },
  alias: { zh: 'PLD / PLA / PAL / GAL / CPLD / FPGA', en: 'PLD / PLA / PAL / GAL / CPLD / FPGA', ja: 'PLD / PLA / PAL / GAL / CPLD / FPGA', ko: 'PLD / PLA / PAL / GAL / CPLD / FPGA' },
  symbol: 'pld',
  tagline: {
    zh: '不换芯片、只改配置：用“与-或阵列”或“查找表 + 触发器”把自定义数字电路装进一颗通用芯片。',
    en: 'No new chip, just new configuration: pack custom digital circuits into one general-purpose device built from AND–OR arrays or lookup tables plus flip-flops.',
    ja: 'チップは替えず設定だけ変える：AND-OR アレイやルックアップテーブル＋フリップフロップで、自分だけのディジタル回路を 1 個の汎用デバイスに詰め込みます。',
    ko: '칩은 그대로, 설정만 바꿉니다. AND-OR 배열 또는 룩업 테이블+플립플롭으로 맞춤형 디지털 회로를 하나의 범용 소자에 담습니다.',
  },
  analogy: {
    zh: '传统数字电路像用一块块固定乐高积木（74 系列门电路）拼模型，想改功能就得拆了重拼；PLD 则像一整面“可编程积木墙”：CPLD 是几间大工作台，每间都有固定的“或”水槽和可自由接线的“与”切菜板，适合利落地做控制；FPGA 则像成千上万个摆着 16 格食谱卡的小摊位（LUT），摊位之间用可编程铁路网（互连开关）相连，还配了寄存器当储物柜。FPGA 的铁路时刻表存在断电就清空的便签（SRAM）上，所以每次上电都要先从 Flash 里的“总时刻表”重新读取一遍。',
    en: 'Traditional digital design is like building a model from fixed LEGO bricks (74-series gates): changing the function means tearing it apart. A PLD is more like a wall of programmable bricks: a CPLD is a few large workbenches, each with a fixed OR sink and a rewirable AND cutting board, great for tidy control tasks; an FPGA is a city of thousands of tiny stalls, each holding a 16-entry recipe card (a LUT), linked by a programmable railway network (interconnect) and fitted with storage lockers (flip-flops). The railway timetable lives on scratch paper (SRAM) that is wiped at power-off, so every time the board powers up it must first reload the master timetable from a Flash boot device.',
    ja: '従来のディジタル回路は、固定されたレゴブロック（74 シリーズのゲート）で模型を組むようなもので、機能を変えるには壊して組み直す必要があります。PLD は「プログラマブルなブロックの壁」のようなものです。CPLD は大きな作業台がいくつか並び、それぞれに固定の OR 流し台と配線し直せる AND まな板があり、制御向きのきれいな作業が得意です。FPGA は、16 マスのレシピカード（LUT）を持つ小さな屋台が何千も集まり、プログラマブルな鉄道網（相互接続）で結ばれ、ロッカー（フリップフロップ）も備えた街のようなものです。FPGA の鉄道時刻表は電源を切ると消えるメモ（SRAM）に置かれるため、電源投入のたびに Flash のブート用マスタ時刻表から読み直す必要があります。',
    ko: '전통적인 디지털 회로는 고정된 레고 블록(74 시리즈 게이트)으로 모형을 조립하는 것과 같아서, 기능을 바꾸려면 뜯어고쳐야 합니다. PLD는 ‘프로그래머블 블록 벽’에 가깝습니다. CPLD는 큰 작업대 몇 개가 놓여 있고 각 작업대에 고정된 OR 싱크와 다시 배선할 수 있는 AND 도마가 있어 제어 작업에 알맞고, FPGA는 16칸 레시피 카드(LUT)를 든 작은 노점이 수천 개 모여 프로그래머블 철도망(상호 연결)으로 이어지고 사물함(플립플롭)까지 갖춘 도시와 같습니다. FPGA의 철도 시간표는 전원을 끄면 지워지는 메모(SRAM)에 있어서, 전원을 켤 때마다 Flash 부팅 소자에 있는 원본 시간표를 먼저 다시 읽어 와야 합니다.',
  },
  overview: {
    zh: '可编程逻辑器件（PLD）是一大类“出厂时功能空白、由用户用软件配置逻辑功能”的数字集成电路，家族包括早期的 PLA、PAL、GAL，以及今天主力的复杂可编程逻辑器件（CPLD）和现场可编程门阵列（FPGA）。在它出现之前，每改一次板级逻辑就要重新布线、换一批 74 系列芯片；PLD 把“与-或阵列”或“查找表（LUT）+ 触发器”做成可配置的通用结构，用 EDA 软件写 Verilog/VHDL、仿真、综合、布局布线，再把配置数据（bitstream）下载进芯片，就能在几天甚至几分钟内迭代出硬件。CPLD 采用 EEPROM/Flash 工艺，掉电不丢失、上电即工作、引脚到引脚延迟可预测，常用于电源时序、接口粘合逻辑、状态机和工业控制；FPGA 采用 SRAM 配置的 LUT 阵列，容量大、寄存器多，适合流水线数据通路、DSP、图像视频和 ASIC 原型验证。关键注意事项：SRAM 型 FPGA 掉电后配置会消失，每次上电都要由外部配置芯片（PROM/Flash）或主控重新装载；同时 PLD/FPGA 不是“写软件”，HDL 描述的是并行硬件，必须经过功能仿真与时序分析，否则布线延迟会直接让电路在真实时钟下失效。',
    en: 'A programmable logic device (PLD) is a family of digital ICs that ship with no fixed function and are configured by the user in software: the early PLA, PAL, and GAL, and today’s workhorses, the complex PLD (CPLD) and the field-programmable gate array (FPGA). Before PLDs, every change in board-level logic meant new wiring and a new pile of 74-series chips; a PLD instead offers a configurable general structure — an AND–OR array or lookup tables (LUTs) plus flip-flops — that you program through an EDA flow: describe the circuit in Verilog/VHDL, simulate, synthesize, place and route, then download the bitstream. A CPLD uses EEPROM/Flash technology, so it keeps its logic when power is removed, wakes up instantly, and has predictable pin-to-pin delay, which suits power sequencing, glue logic, state machines, and industrial control. An SRAM-based FPGA offers far more LUTs, registers, and routing for pipelined datapaths, DSP, video, and ASIC prototyping. The key caveat: an SRAM FPGA forgets its configuration at power-off and must be reloaded at every power-up from an external boot Flash or host, and designing one is not “writing software” — HDL describes parallel hardware, so functional simulation and timing analysis are mandatory or routing delay will break the design at real clock rates.',
    ja: 'プログラマブル論理デバイス（PLD）は、出荷時には機能が固定されておらず、ユーザーがソフトウェアで論理機能を設定するディジタル IC の総称です。初期の PLA・PAL・GAL に加え、現在の主力である複合プログラマブル論理デバイス（CPLD）とフィールドプログラマブルゲートアレイ（FPGA）が含まれます。PLD が登場する前は、基板の論理を変えるたびに配線を引き直し、74 シリーズの IC を差し替える必要がありましたが、PLD では AND-OR アレイやルックアップテーブル（LUT）＋フリップフロップという設定可能な共通構造を、Verilog/VHDL による記述、シミュレーション、論理合成、配置配線、ビットストリームのダウンロードという EDA の流れで自由に変えられます。CPLD は EEPROM/Flash プロセスで作られ、電源を切っても論理が消えず、投入直後から動作し、ピン間遅延も予測しやすいため、電源シーケンス、グルーロジック、ステートマシン、産業制御に向いています。SRAM で設定する FPGA は LUT・レジスタ・配線が豊富で、パイプライン処理、DSP、画像処理、ASIC の試作に適します。ただし SRAM 型 FPGA は電源を切ると設定が消えるため、毎回の電源投入時に外付けのコンフィギュレーション用 Flash やホストから再ロードする必要があります。また PLD/FPGA の設計は「ソフトウェアを書く」ことではなく、HDL は並列動作するハードウェアを記述するものなので、機能シミュレーションとタイミング解析を省くと、配線遅延で実クロック周波数において動作不良を起こします。',
    ko: '프로그래머블 논리 소자(PLD)는 출하 시 기능이 정해져 있지 않고 사용자가 소프트웨어로 논리 기능을 설정하는 디지털 IC의 총칭입니다. 초기의 PLA, PAL, GAL과 오늘날 주력인 복합 프로그래머블 논리 소자(CPLD), 현장 프로그래머블 게이트 어레이(FPGA)가 여기에 속합니다. PLD 이전에는 보드 논리를 바꿀 때마다 배선을 다시 하고 74 시리즈 칩을 갈아 끼워야 했지만, PLD는 AND-OR 배열 또는 룩업 테이블(LUT)+플립플롭이라는 설정 가능한 공통 구조를 갖추고 있어 Verilog/VHDL 작성, 시뮬레이션, 논리 합성, 배치 및 배선, 비트스트림 다운로드라는 EDA 흐름으로 며칠 또는 몇 분 만에 하드웨어를 바꿀 수 있습니다. CPLD는 EEPROM/Flash 공정으로 만들어져 전원을 꺼도 논리가 사라지지 않고, 전원을 켜자마자 동작하며 핀 간 지연이 예측 가능해 전원 시퀀스, 글루 로직, 상태 기계, 산업 제어에 알맞습니다. SRAM으로 설정하는 FPGA는 LUT, 레지스터, 배선 자원이 풍부해 파이프라인 데이터 경로, DSP, 영상 처리, ASIC 프로토타입에 적합합니다. 핵심 주의점은 SRAM형 FPGA가 전원을 끄면 설정을 잃어버려 전원을 켤 때마다 외부 부팅용 Flash나 호스트에서 다시 적재해야 한다는 점, 그리고 PLD/FPGA 설계가 ‘소프트웨어 작성’이 아니라는 점입니다. HDL은 병렬로 동작하는 하드웨어를 기술하므로 기능 시뮬레이션과 타이밍 분석을 빠뜨리면 배선 지연 때문에 실제 클록 주파수에서 동작하지 않을 수 있습니다.',
  },
  principle: [
    {
      title: { zh: '① 从固定门到可编程“与-或阵列”', en: '① From fixed gates to a programmable AND–OR array', ja: '① 固定ゲートからプログラム可能な AND-OR アレイへ', ko: '① 고정 게이트에서 프로그래머블 AND-OR 배열로' },
      text: {
        zh: '任何组合逻辑函数的真值表都能写成“最小项之和”，合并化简后就是“乘积项之和”（SOP）$Y = P_1 + P_2 + \\cdots + P_p$，其中每个乘积项 $P_j$ 是若干个输入变量（原变量或反变量）的“与”。PLD 把这句话直接做成硬件：所有输入及其反相 $A, A′, B, B′, \\ldots$ 纵向送入“与阵列”，$p$ 条横向的“乘积项线”各自由可编程连接挑选所需的输入做“与”；这些乘积项线再进入“或阵列”，由第二组可编程连接挑选若干项做“或”，得到输出 $Y$。以三变量多数表决函数 $Y = AB + BC + AC$ 为例：与阵列造出 $AB$、$BC$、$AC$ 三条乘积项，或阵列把三条全部相加，任意两个输入为 1 时输出就是 1。图中的连接约定要看清：实心点表示固定接通，叉号（×）或小圆圈常表示可编程连接（熔丝/开关单元），不同教材符号可能相反，做题时先找图例；每一条可编程连接最终对应芯片里的一个熔丝、反熔丝、EEPROM/Flash 单元或 SRAM 单元，编程就是决定它“通”还是“断”。这种两级与-或阵列是 PLA、PAL、GAL 和 CPLD 的共同祖先；相比之下，FPGA 不再使用共享的与-或平面，而是把大量小查找表排成阵列。',
        en: 'Every combinational truth table can be written as a sum of minterms, and after simplification as a sum of products (SOP), $Y = P_1 + P_2 + \\cdots + P_p$, where each product term $P_j$ is the AND of some input literals (true or complemented). A PLD turns that sentence directly into hardware: every input and its complement $A, A′, B, B′, \\ldots$ runs vertically into an AND array, and $p$ horizontal product-term lines each pick the literals they need through programmable links to form an AND; those product-term lines then enter an OR array, where a second set of programmable links selects terms to OR together into the output $Y$. Take the three-variable majority function $Y = AB + BC + AC$: the AND array forms the three product terms $AB$, $BC$, and $AC$, and the OR array sums all three, so the output is 1 whenever any two inputs are 1. Read the connection convention carefully: a solid dot means a fixed connection, while a cross (×) or small circle usually means a programmable link (fuse or switch cell) — some textbooks reverse the symbols, so check the legend first. Each programmable link is physically a fuse, antifuse, EEPROM/Flash cell, or SRAM cell, and programming simply decides whether that link conducts or stays open. This two-level array is the common ancestor of PLA, PAL, GAL, and CPLD; an FPGA, by contrast, abandons the shared AND–OR planes for a large array of small lookup tables.',
        ja: '任意の組合せ論理関数の真理値表は最小項の和として書け、整理すると積項の和（SOP）$Y = P_1 + P_2 + \\cdots + P_p$ になります。ここで各積項 $P_j$ は、いくつかの入力リテラル（原変数または反転）の AND です。PLD はこの式をそのままハードウェアにします。すべての入力とその反転 $A, A′, B, B′, \\ldots$ が縦方向に AND アレイへ入り、横方向の $p$ 本の積項線がそれぞれプログラム可能な接続で必要なリテラルを選んで AND を作ります。次にこれらの積項線が OR アレイへ入り、2 組目のプログラム可能な接続が項を選んで OR し、出力 $Y$ を得ます。3 変数の多数決関数 $Y = AB + BC + AC$ なら、AND アレイが $AB$、$BC$、$AC$ の 3 積項を作り、OR アレイが 3 つをすべて足し合わせるので、どの 2 入力が 1 でも出力は 1 になります。図の接続記号に注意しましょう。実心点は固定接続、× や小さな丸はプログラム可能な接続（ヒューズやスイッチ素子）を表すのが一般的ですが、教科書によって記号が逆のこともあるので、まず凡例を確認します。各プログラム可能な接続は、実際にはヒューズ、アンチヒューズ、EEPROM/Flash セル、または SRAM セルであり、プログラムとはその接続を「導通」にするか「開放」にするかを決めることです。この 2 段アレイが PLA・PAL・GAL・CPLD の共通の祖先で、これに対し FPGA は共通の AND-OR 平面を使わず、小さなルックアップテーブルを大量に並べます。',
        ko: '모든 조합 논리 함수의 진리표는 최소항의 합으로 쓸 수 있고, 간소화하면 곱 항의 합(SOP) $Y = P_1 + P_2 + \\cdots + P_p$이 됩니다. 여기서 각 곱 항 $P_j$는 몇 개의 입력 리터럴(원 변수 또는 반전)의 AND입니다. PLD는 이 문장을 그대로 하드웨어로 만듭니다. 모든 입력과 그 반전 $A, A′, B, B′, \\ldots$가 세로 방향으로 AND 배열에 들어가고, 가로 방향의 $p$개 곱 항 선이 각각 프로그래머블 연결로 필요한 리터럴을 골라 AND를 만듭니다. 그다음 이 곱 항 선들이 OR 배열로 들어가 두 번째 프로그래머블 연결이 항을 골라 OR하여 출력 $Y$를 얻습니다. 3변수 다수결 함수 $Y = AB + BC + AC$를 예로 들면, AND 배열이 $AB$, $BC$, $AC$ 세 곱 항을 만들고 OR 배열이 셋을 모두 더하므로 어느 두 입력이 1이든 출력은 1입니다. 그림의 연결 기호를 잘 봐야 합니다. 실선 점은 고정 연결, ×나 작은 원은 보통 프로그래머블 연결(퓨즈나 스위치 셀)을 뜻하지만 교재에 따라 반대인 경우도 있으니 먼저 범례를 확인하세요. 각 프로그래머블 연결은 실제로 퓨즈, 안티퓨즈, EEPROM/Flash 셀 또는 SRAM 셀이며, 프로그래밍은 그 연결을 ‘통하게’ 할지 ‘끊을지’ 정하는 일입니다. 이 2단 배열이 PLA, PAL, GAL, CPLD의 공통 조상이고, 반면 FPGA는 공유 AND-OR 평면 대신 작은 룩업 테이블을 대량으로 늘어놓습니다.',
      },
    },
    {
      title: { zh: '② PLA、PAL 与 GAL：两个阵列谁可编程？', en: '② PLA, PAL, and GAL: which array is programmable?', ja: '② PLA・PAL・GAL：どちらのアレイがプログラム可能？', ko: '② PLA, PAL, GAL: 어느 배열이 프로그래머블인가?' },
      text: {
        zh: '三种早期 PLD 的区别全在“与阵列”和“或阵列”谁可编程。PLA（可编程逻辑阵列）两个阵列都可编程，乘积项能被多个输出共享：例如同时实现 $F_1 = AB + A′C$ 和 $F_2 = AB + BC$ 时，$AB$ 只需在与阵列生成一次，或阵列分别在两个输出处接通即可；代价是两级可编程连接带来更大延迟、更贵，还要注意共享项引起的竞争冒险。PAL（可编程阵列逻辑）只让与阵列可编程，或阵列固定——每个输出或门只能接到自己固定的一组乘积项，因此速度快、成本低，但乘积项不能跨输出共享，复杂函数容易被“乘积项不够用”卡住。GAL（通用阵列逻辑）在 PAL 的“可编程与 + 固定或”之后加入输出逻辑宏单元 OLMC：宏单元内有可配置的异或门（选择输出高有效或低有效）、D 触发器和多路选择器，可用配置位让引脚工作于组合输出、寄存器输出、三态输出或反馈输入，并决定反馈取自寄存器还是引脚。由于 GAL 采用 EEPROM 工艺，可以电擦除并反复改写，一块 GAL（如经典 20 引脚的 GAL16V8，内含 8 个 OLMC）就能替代许多种 PAL 型号，是 PAL 到 CPLD 之间的关键一步。',
        en: 'The three early PLDs differ only in which array is programmable. In a PLA (programmable logic array) both arrays are programmable, so product terms can be shared between outputs: to implement $F_1 = AB + A′C$ and $F_2 = AB + BC$ together, $AB$ is generated once in the AND array and connected to both OR gates in the OR array. The price is two programmable stages — more delay, more cost, and possible static hazards from shared terms. In a PAL (programmable array logic) only the AND array is programmable and the OR array is fixed: each output OR gate is hard-wired to its own group of product terms, which makes PALs fast and cheap, but terms cannot be shared across outputs and a complex function can run out of product terms. A GAL (generic array logic) keeps the PAL’s programmable-AND, fixed-OR core and adds an output logic macrocell (OLMC): inside are a configurable XOR gate for active-high or active-low polarity, a D flip-flop, and multiplexers, so configuration bits let each pin act as a combinational output, a registered output, a tri-state output, or a feedback input, with feedback taken from the register or the pin. Because a GAL is electrically erasable (EEPROM), one part such as the classic 20-pin GAL16V8 with eight OLMCs can replace many different PAL types — the key step between PAL and CPLD.',
        ja: '初期の 3 種類の PLD の違いは、AND アレイと OR アレイのどちらがプログラム可能かという点に集約されます。PLA（プログラマブル論理アレイ）は両方のアレイがプログラム可能で、積項を複数の出力で共有できます。たとえば $F_1 = AB + A′C$ と $F_2 = AB + BC$ を同時に作るなら、$AB$ は AND アレイで 1 回だけ生成し、OR アレイで 2 つの OR ゲートにそれぞれ接続します。代償はプログラム可能な段が 2 段になることによる遅延とコストの増加、そして共有項による静的ハザードの可能性です。PAL（プログラマブルアレイロジック）は AND アレイだけがプログラム可能で OR アレイは固定です。各出力の OR ゲートは自分専用の積項群に固定配線されるため高速で安価ですが、積項を出力間で共有できず、複雑な関数では積項が足りなくなりやすいです。GAL（ジェネリックアレイロジック）は PAL の「プログラム可能な AND＋固定 OR」の後ろに出力論理マクロセル（OLMC）を付け加えます。マクロセルには極性を選ぶ設定可能な XOR ゲート、D フリップフロップ、マルチプレクサがあり、設定ビットによって各ピンを組合せ出力、レジスタ出力、トライステート出力、フィードバック入力として使え、フィードバック元もレジスタかピンかを選べます。GAL は EEPROM プロセスで電気的に消去・書き換えができるため、古典的な 20 ピンの GAL16V8（OLMC を 8 個搭載）のような 1 個の素子で多くの PAL 品種を置き換えられます。これは PAL から CPLD へ向かう重要な一歩です。',
        ko: '초기 PLD 세 가지의 차이는 AND 배열과 OR 배열 중 어느 쪽이 프로그래머블한가에 있습니다. PLA(프로그래머블 논리 어레이)는 두 배열이 모두 프로그래머블이라 곱 항을 여러 출력이 공유할 수 있습니다. 예를 들어 $F_1 = AB + A′C$와 $F_2 = AB + BC$를 함께 구현할 때 $AB$는 AND 배열에서 한 번만 만들고 OR 배열에서 두 OR 게이트에 각각 연결하면 됩니다. 대가는 프로그래머블 단이 두 단이라 지연과 비용이 커지고 공유 항 때문에 정적 해저드가 생길 수 있다는 점입니다. PAL(프로그래머블 어레이 로직)은 AND 배열만 프로그래머블하고 OR 배열은 고정입니다. 각 출력 OR 게이트가 자기 전용 곱 항 그룹에 고정 배선되므로 빠르고 저렴하지만, 곱 항을 출력끼리 공유할 수 없어 복잡한 함수에서는 곱 항이 모자라기 쉽습니다. GAL(제네릭 어레이 로직)은 PAL의 ‘프로그래머블 AND + 고정 OR’ 뒤에 출력 논리 매크로셀(OLMC)을 붙입니다. 매크로셀 안에는 극성을 고르는 설정 가능한 XOR 게이트, D 플립플롭, 다중화기가 있어 설정 비트로 각 핀을 조합 출력, 레지스터 출력, 3상 출력 또는 피드백 입력으로 쓸 수 있고, 피드백도 레지스터나 핀 중에서 고를 수 있습니다. GAL은 EEPROM 공정이라 전기적으로 지우고 여러 번 다시 쓸 수 있으므로, 20핀 클래식 GAL16V8(OLMC 8개) 같은 소자 하나로 여러 PAL 품종을 대체할 수 있습니다. 이는 PAL에서 CPLD로 가는 중요한 디딤돌입니다.',
      },
    },
    {
      title: { zh: '③ CPLD：把多个“GAL 逻辑块”用开关矩阵连起来', en: '③ CPLD: several GAL-like logic blocks joined by a switch matrix', ja: '③ CPLD：複数の GAL 風ロジックブロックをスイッチマトリクスで接続', ko: '③ CPLD: 여러 GAL형 논리 블록을 스위치 매트릭스로 연결' },
      text: {
        zh: 'CPLD 可以看成“把许多个 GAL 再加上一层可编程布线”做在一颗芯片里：内部由若干逻辑块（logic block）、可编程内部连线矩阵（switch matrix）和 I/O 单元组成；每个逻辑块都相当于一个 GAL，含有可编程乘积项阵列、乘积项分配器和宏单元（macrocell），每个宏单元本质上是一个“与-或 + 可配置输出”的小单元，能给出组合或寄存输出及反馈。相比 GAL，CPLD 的关键改进是乘积项分配器：乘积项不再死死绑在某个宏单元上，而是可以被编程地分配给不同宏单元，甚至让相邻宏单元把用不完的乘积项“借”给一个需要很多项的函数。举个假想的例子：某逻辑块含 16 个宏单元、每个宏单元直接连 5 条乘积项（全块共 80 条）；若某个宽函数被分到 8 条乘积项，它就能在一个宏单元里实现原本 5 条项装不下的与-或式，而被借走项的宏单元可能暂时不能同时使用。CPLD 的配置一般基于 EEPROM 或 Flash，属于非易失性工艺：断电后逻辑仍保留，上电即进入确定状态，并支持在系统编程（ISP，通过 JTAG 等接口在板上直接改写）；同时，输入到输出经过的路径（I/O→连线矩阵→逻辑块→连线矩阵→I/O）级数固定，引脚到引脚延迟 $t_{pd}$ 大致恒定，经典 CPLD 在 3–10 ns 量级，因此非常适合上电时序控制、总线接口、地址译码、简单状态机等“控制密集型”任务。',
        en: 'A CPLD is essentially many GAL-like blocks plus a layer of programmable wiring on one die: logic blocks, a programmable interconnect matrix (switch matrix), and I/O blocks. Each logic block is equivalent to a GAL, containing a programmable product-term array, a product-term allocator, and macrocells; each macrocell is a small programmable-AND/fixed-OR plus configurable output stage that can provide combinational or registered outputs and feedback. Compared with a GAL, the key upgrade is the product-term allocator: product terms are no longer tied to one macrocell but can be steered to different macrocells, and neighboring macrocells can lend spare terms to a term-hungry function. In a hypothetical block with 16 macrocells and 5 direct product terms each (80 terms total), the allocator might steer 8 terms to one wide function — enough to fit an equation that a single fixed 5-term macrocell could never hold — while a donor macrocell whose terms were borrowed may be unavailable at the same time. CPLD configuration is normally EEPROM- or Flash-based and therefore nonvolatile: logic survives power-off, outputs come up in a defined state immediately, and the part supports in-system programming (ISP) over JTAG. Moreover, every input-to-output path crosses a fixed number of stages (I/O → interconnect matrix → logic block → interconnect matrix → I/O), so pin-to-pin delay $t_{pd}$ is nearly constant — classically on the order of 3–10 ns. That makes CPLDs a natural fit for control-intensive jobs: power-supply sequencing, bus interfaces, address decoding, and small state machines.',
        ja: 'CPLD は「多数の GAL 風ロジックブロックに、もう 1 層のプログラマブル配線を加えて 1 チップにしたもの」と考えられます。内部は複数のロジックブロック、プログラム可能な内部配線マトリクス（スイッチマトリクス）、I/O ブロックから成ります。各ロジックブロックは GAL に相当し、プログラム可能な積項アレイ、積項分配器、マクロセルを持ちます。各マクロセルは「プログラム可能な AND・固定 OR＋設定可能な出力段」で、組合せ出力・レジスタ出力・フィードバックを提供します。GAL と比べた最大の進歩は積項分配器です。積項は特定のマクロセルに固定されず、プログラムによって別のマクロセルへ回したり、隣のマクロセルが余らせている積項を積項不足の関数へ融通したりできます。仮に 16 個のマクロセルがそれぞれ 5 本の積項を直接持ち（合計 80 本）、ある広い関数に 8 本の積項が割り当てられたとしましょう。固定 5 本のマクロセルでは入らない式も 1 つのマクロセルに収まりますが、積項を貸した側のマクロセルは同時に使えない場合があります。CPLD の設定は EEPROM や Flash に基づく非揮発性で、電源を切っても論理が保たれ、投入直後から決まった状態で動作し、JTAG などによるインシステムプログラミング（ISP）にも対応します。さらに、入力から出力までの経路は「I/O→配線マトリクス→ロジックブロック→配線マトリクス→I/O」と段数が固定なので、ピン間遅延 $t_{pd}$ はほぼ一定で、古典的な CPLD では 3〜10 ns 程度です。そのため、電源シーケンス制御、バスインターフェース、アドレスデコード、小規模ステートマシンといった制御中心の用途に非常に適しています。',
        ko: 'CPLD는 ‘여러 GAL형 논리 블록에 프로그래머블 배선 한 층을 더해 한 칩에 넣은 것’으로 볼 수 있습니다. 내부는 여러 논리 블록, 프로그래머블 내부 배선 매트릭스(스위치 매트릭스), I/O 블록으로 이루어집니다. 각 논리 블록은 GAL에 해당하며 프로그래머블 곱 항 배열, 곱 항 할당기, 매크로셀을 갖습니다. 매크로셀은 ‘프로그래머블 AND·고정 OR + 설정 가능한 출력단’으로 조합 출력, 레지스터 출력, 피드백을 제공합니다. GAL과 비교한 핵심 개선은 곱 항 할당기입니다. 곱 항이 특정 매크로셀에 묶이지 않고 프로그램에 따라 다른 매크로셀로 보내지며, 이웃 매크로셀이 남는 곱 항을 곱 항이 부족한 함수에 빌려줄 수도 있습니다. 가령 16개 매크로셀이 각각 곱 항 5개를 직접 갖는다면(모두 80개) 할당기가 어떤 넓은 함수에 8개를 몰아줄 수 있어, 고정 5개짜리 매크로셀에는 담기지 않던 식도 한 매크로셀에 들어갑니다. 다만 곱 항을 빌려준 매크로셀은 동시에 쓰지 못할 수 있습니다. CPLD 설정은 보통 EEPROM이나 Flash 기반의 비휘발성이라 전원을 꺼도 논리가 유지되고, 전원을 켜자마자 정해진 상태로 동작하며, JTAG 등으로 시스템 내 프로그래밍(ISP)도 지원합니다. 또한 입력에서 출력까지의 경로는 I/O → 배선 매트릭스 → 논리 블록 → 배선 매트릭스 → I/O처럼 단 수가 고정되어 핀 간 지연 $t_{pd}$가 거의 일정합니다. 고전적인 CPLD에서 3~10 ns 수준입니다. 그래서 전원 시퀀스 제어, 버스 인터페이스, 주소 디코딩, 소규모 상태 기계 같은 제어 중심 작업에 매우 잘 맞습니다.',
      },
    },
    {
      title: { zh: '④ FPGA 的核心：k 输入查找表（LUT）就是一块小 ROM', en: '④ The heart of an FPGA: a k-input lookup table (LUT) is a tiny ROM', ja: '④ FPGA の心臓部：k 入力ルックアップテーブル（LUT）は小さな ROM', ko: '④ FPGA의 핵심: k입력 룩업 테이블(LUT)은 작은 ROM' },
      text: {
        zh: 'FPGA 不用与-或阵列实现组合逻辑，而用查找表 LUT：一个 k 输入 LUT 内部有 $2^k$ 个 SRAM 存储位和一个 $2^k$ 选 1 的数据选择器，k 个输入作为地址选中其中一位送到输出，所以它本质上是一块 $2^k \\times 1$ 位的小 ROM，存的内容就是该函数的真值表。因此 k=2 的 LUT 需要 4 个配置位，k=4 的 LUT 需要 16 个配置位（能实现 4 变量的任意函数，共有 $2^{16}=65536$ 种），k=6 则需要 64 位；课程幻灯片给出的典型值是 4~5 输入，现代商用 FPGA 常见 6 输入，原理完全相同。以 2 输入 LUT 实现异或 $F = A \\oplus B$ 为例：输入 $AB$ 依次为 00、01、10、11 时输出应为 0、1、1、0，于是把四个 SRAM 位按地址写下 $M_0=0, M_1=1, M_2=1, M_3=0$（即 $T_3T_2T_1T_0=0110$）；当 $A=1, B=0$ 时地址为 10，多路选择器直接取出 $M_2=1$，不需要任何门电路重新计算。理解“LUT 就是存储器”还能解释两件事：第一，LUT 的输入数固定，变量超过 k 的函数要拆成多个 LUT 再组合，例如 2 输入 LUT 做 $F = AB + B′C$ 需要两个 LUT 分别算 $F_1 = AB$、$F_2 = B′C$，再送入第三个 LUT 做 $F_1 + F_2$；第二，空闲的 LUT 可以当分布式 ROM/RAM（很多 FPGA 中还能当移位寄存器）使用，存入任意真值表就得到任意组合函数。FPGA 在每个 LUT 后还配了触发器（通常每个逻辑单元 1~2 个），把 LUT 输出打进寄存器就能构成同步时序电路，例如用两个 2 输入 LUT 加两个 D 触发器实现 2 位二进制计数器：$D_1 = Q_1 \\oplus Q_0$，$D_0 = Q_0′$。',
        en: 'An FPGA does not build combinational logic from AND–OR arrays; it uses lookup tables. A k-input LUT holds $2^k$ SRAM configuration bits and a $2^k$-to-1 multiplexer: the k inputs form an address that selects one stored bit and sends it to the output, so a LUT is literally a $2^k \\times 1$-bit ROM whose contents are the truth table of the function. A 2-input LUT therefore needs 4 configuration bits, a 4-input LUT needs 16 bits (it can realize any of the $2^{16} = 65536$ four-variable functions), and a 6-input LUT needs 64 bits; the course slides quote 4–5 inputs as typical, while modern commercial FPGAs commonly use 6 inputs, with exactly the same principle. To implement XOR, $F = A \\oplus B$, with a 2-input LUT: for $AB = 00, 01, 10, 11$ the output must be $0, 1, 1, 0$, so program the four SRAM bits at those addresses as $M_0=0, M_1=1, M_2=1, M_3=0$ (that is, $T_3T_2T_1T_0=0110$). When $A=1, B=0$ the address is 10 and the multiplexer simply delivers $M_2=1$; no gates recompute anything. Seeing a LUT as memory explains two more facts. First, its fan-in is fixed, so a function with more than k variables must be split across LUTs and recombined — with 2-input LUTs, $F = AB + B′C$ needs two LUTs for $F_1 = AB$ and $F_2 = B′C$ plus a third LUT to OR them. Second, an unused LUT becomes a tiny distributed ROM/RAM (or shift register in many FPGAs), because any truth table you store is a combinational function you get. FPGA logic blocks also place flip-flops right after the LUTs (one or two per logic element), so registering a LUT output gives synchronous sequential logic: for example, two 2-input LUTs plus two D flip-flops make a 2-bit binary counter with $D_1 = Q_1 \\oplus Q_0$ and $D_0 = Q_0′$.',
        ja: 'FPGA は組合せ論理を AND-OR アレイでは作らず、ルックアップテーブル（LUT）を使います。k 入力 LUT の内部には $2^k$ 個の SRAM 設定ビットと $2^k$ 対 1 のデータ選択器があり、k 個の入力がアドレスとなって 1 ビットを選び出力へ送るので、本質的には関数の真理値表をそのまま入れた $2^k \\times 1$ ビットの小さな ROM です。したがって 2 入力 LUT は 4 ビット、4 入力 LUT は 16 ビットの設定ビットが必要で、4 変数の任意の関数（全部で $2^{16}=65536$ 種類）を実現できます。6 入力なら 64 ビットです。講義スライドの典型例は 4〜5 入力ですが、現代の商用 FPGA では 6 入力が一般的で、原理はまったく同じです。2 入力 LUT で排他的論理和 $F = A \\oplus B$ を作るには、$AB$ が 00、01、10、11 のとき出力が 0、1、1、0 であればよいので、4 つの SRAM ビットを $M_0=0, M_1=1, M_2=1, M_3=0$（つまり $T_3T_2T_1T_0=0110$）と書き込みます。$A=1, B=0$ のときアドレスは 10 で、選択器は $M_2=1$ をそのまま出すだけで、ゲートで計算し直すことはありません。「LUT はメモリである」と捉えると 2 つのことが説明できます。1 つ目は入力数が固定であることで、変数が k を超える関数は複数の LUT に分けて組み合わせます。たとえば 2 入力 LUT で $F = AB + B′C$ を作るなら、$F_1 = AB$ と $F_2 = B′C$ を 2 つの LUT で計算し、3 つ目の LUT で $F_1 + F_2$ を計算します。2 つ目は、使っていない LUT を分散 ROM/RAM（多くの FPGA ではシフトレジスタにも）として使えることです。任意の真理値表を入れれば、それがそのまま任意の組合せ関数になります。FPGA の論理ブロックには LUT の後ろにフリップフロップ（論理素子あたり通常 1〜2 個）もあり、LUT 出力をレジスタに取り込めば同期順序回路になります。たとえば 2 入力 LUT 2 個と D フリップフロップ 2 個で、$D_1 = Q_1 \\oplus Q_0$、$D_0 = Q_0′$ の 2 ビット 2 進カウンタが作れます。',
        ko: 'FPGA는 조합 논리를 AND-OR 배열로 만들지 않고 룩업 테이블(LUT)을 씁니다. k입력 LUT 안에는 $2^k$개의 SRAM 설정 비트와 $2^k$대 1 데이터 선택기가 있어, k개 입력이 주소가 되어 저장된 비트 하나를 골라 출력으로 보냅니다. 즉 LUT는 함수의 진리표를 그대로 담은 $2^k \\times 1$비트 소형 ROM입니다. 따라서 2입력 LUT는 설정 비트 4개, 4입력 LUT는 16개가 필요하며(4변수 함수 $2^{16}=65536$가지를 모두 구현), 6입력이면 64개가 필요합니다. 강의 슬라이드의 전형적인 값은 4~5입력이고 현대 상용 FPGA에는 6입력이 흔하지만 원리는 똑같습니다. 2입력 LUT로 배타적 논리합 $F = A \\oplus B$를 만들려면 $AB$가 00, 01, 10, 11일 때 출력이 0, 1, 1, 0이어야 하므로 네 SRAM 비트를 $M_0=0, M_1=1, M_2=1, M_3=0$($T_3T_2T_1T_0=0110$)으로 씁니다. $A=1, B=0$이면 주소가 10이 되어 다중화기가 $M_2=1$을 그대로 내보낼 뿐 게이트로 다시 계산하지 않습니다. ‘LUT는 메모리’라고 이해하면 두 가지가 더 설명됩니다. 첫째, 입력 수가 고정되어 있어 변수가 k를 넘는 함수는 여러 LUT로 나눠 조합해야 합니다. 2입력 LUT로 $F = AB + B′C$를 만들려면 $F_1 = AB$와 $F_2 = B′C$를 각각 계산하는 LUT 두 개와, 둘을 OR하는 세 번째 LUT가 필요합니다. 둘째, 놀고 있는 LUT는 분산 ROM/RAM(많은 FPGA에서는 시프트 레지스터로도)으로 쓸 수 있습니다. 임의의 진리표를 넣으면 그대로 임의의 조합 함수가 되기 때문입니다. FPGA 논리 블록에는 LUT 뒤에 플립플롭(논리 요소당 보통 1~2개)도 있어, LUT 출력을 레지스터에 넣으면 동기 순차 회로가 됩니다. 예를 들어 2입력 LUT 두 개와 D 플립플롭 두 개로 $D_1 = Q_1 \\oplus Q_0$, $D_0 = Q_0′$인 2비트 2진 카운터를 만들 수 있습니다.',
      },
    },
    {
      title: { zh: '⑤ 可编程互连、SRAM 配置与启动：FPGA 为什么离不开引导芯片', en: '⑤ Programmable interconnect, SRAM configuration, and boot: why an FPGA needs a boot device', ja: '⑤ プログラマブル配線・SRAM 設定・起動：FPGA にブート用素子が必要な理由', ko: '⑤ 프로그래머블 상호 연결, SRAM 구성, 부팅: FPGA에 부팅 소자가 필요한 이유' },
      text: {
        zh: '一颗典型 SRAM 型 FPGA 由三大部分组成：可编程逻辑块（LUT + 触发器 + 局部选择器）、可编程互连资源（纵横走线以及连接盒、开关盒里的可编程开关）和可编程 I/O 块；现代 FPGA 还集成块 RAM、DSP 乘法累加单元、时钟管理与高速收发器。LUT 里的真值位、触发器的工作模式、每个布线开关的通断，全部存在 CMOS SRAM 配置单元中；SRAM 掉电即丢失，所以 FPGA 本身是“易失”的，每次上电后必须把配置数据（bitstream）重新写入，逻辑才存在。工程上通常在板上放一颗非易失的配置 Flash/PROM（或由主控 CPU/CPLD 提供数据），上电时配置控制器自动从 Flash 读入比特流；在配置完成前，FPGA 的 I/O 一般为高阻或弱上拉，不能假设它已经在工作，板级设计必须留出配置时间或等待 CONF_DONE/INIT 等状态信号。FPGA 之所以仍选 SRAM，是因为标准 CMOS SRAM 单元小、可反复改写数百万次、与先进工艺兼容，能做出海量 LUT 和寄存器；少数“Flash FPGA”把非易失单元直接做进芯片，上电即用，但密度和速度通常不及同代 SRAM 型。对比着记：CPLD 是“粗粒度、乘积项、非易失、上电即用、延迟可预测”，适合控制；FPGA 是“细粒度、LUT、SRAM 易失（需 boot）、资源海量、布线延迟依赖布局布线”，适合数据通路和大规模系统。',
        en: 'A typical SRAM-based FPGA has three main parts: programmable logic blocks (LUTs, flip-flops, and local multiplexers), programmable interconnect (horizontal and vertical routing tracks with programmable switches in connection boxes and switch boxes), and programmable I/O blocks; modern devices add block RAM, DSP multiply-accumulate slices, clock management, and high-speed transceivers. The truth bits inside every LUT, each flip-flop’s mode, and every routing switch’s on/off state all live in CMOS SRAM configuration cells. SRAM loses its data when power is removed, so the FPGA itself is volatile: after every power-up the configuration bitstream must be written again before any logic exists. In practice a board carries a nonvolatile configuration Flash/PROM (or a host processor or CPLD supplies the data), and a configuration controller automatically streams the bitstream in at power-up; until configuration finishes, the FPGA’s I/Os are generally high-impedance or weakly pulled up, so the board must allow for that configuration time or wait for status signals such as CONF_DONE/INIT. FPGAs still use SRAM because a standard CMOS SRAM cell is tiny, rewritable millions of times, and friendly to advanced process nodes, which is how they pack in enormous numbers of LUTs and registers; a few Flash-based FPGAs put nonvolatile cells on chip for instant-on operation, but usually with less density and speed than contemporary SRAM parts. Remember the contrast: a CPLD is coarse-grained, product-term based, nonvolatile, instant-on, and has predictable delay — good for control; an FPGA is fine-grained, LUT based, SRAM-volatile (needs boot), resource-rich, and its routing delay depends on placement and routing — good for datapaths and large systems.',
        ja: '典型的な SRAM 型 FPGA は、プログラム可能な論理ブロック（LUT、フリップフロップ、局所マルチプレクサ）、プログラム可能な相互接続資源（縦横の配線トラックと、接続ボックス・スイッチボックス内のプログラム可能スイッチ）、プログラム可能な I/O ブロックの 3 つから成ります。現代の FPGA にはブロック RAM、DSP 乗算累加ユニット、クロック管理、高速トランシーバも統合されています。各 LUT の真理値ビット、フリップフロップの動作モード、配線スイッチの開閉はすべて CMOS SRAM 設定セルに記憶されます。SRAM は電源を切るとデータを失うため、FPGA 自体は揮発性で、電源投入のたびにコンフィギュレーション用ビットストリームを書き直さなければ論理は存在しません。実際の基板では不揮発性のコンフィギュレーション用 Flash/PROM を載せるか、ホスト CPU や CPLD からデータを供給し、設定コントローラが電源投入時に自動でビットストリームを読み込みます。設定完了まで FPGA の I/O は通常ハイインピーダンスか弱プルアップなので、基板設計では設定時間を見込むか、CONF_DONE/INIT などのステータス信号を待つ必要があります。それでも SRAM が選ばれるのは、標準 CMOS の SRAM セルが小さく、何百万回でも書き換えられ、微細化に適しており、膨大な数の LUT とレジスタを詰め込めるからです。少数の Flash FPGA は不揮発セルをチップ内に持ち、電源投入直後から動作しますが、同世代の SRAM 型に比べ密度と速度で劣ることが多いです。対比で覚えましょう。CPLD は「粗粒度・積項ベース・非揮発・電源投入即動作・遅延予測容易」で制御向き、FPGA は「細粒度・LUT ベース・SRAM 揮発（ブート必要）・資源豊富・配線遅延は配置配線次第」でデータパスや大規模システム向きです。',
        ko: '전형적인 SRAM형 FPGA는 프로그래머블 논리 블록(LUT, 플립플롭, 국소 다중화기), 프로그래머블 상호 연결 자원(가로세로 배선 트랙과 연결 박스·스위치 박스 안의 프로그래머블 스위치), 프로그래머블 I/O 블록의 세 부분으로 이루어집니다. 현대 FPGA에는 블록 RAM, DSP 곱셈-누산기, 클록 관리, 고속 트랜시버도 들어갑니다. 모든 LUT의 진리값 비트, 플립플롭의 동작 모드, 배선 스위치의 개폐가 모두 CMOS SRAM 구성 셀에 저장됩니다. SRAM은 전원을 끄면 데이터를 잃으므로 FPGA 자체가 휘발성이고, 전원을 켤 때마다 구성 비트스트림을 다시 써 넣어야 논리가 생깁니다. 실제 보드에는 비휘발성 구성 Flash/PROM을 두거나 호스트 CPU나 CPLD가 데이터를 공급하며, 구성 컨트롤러가 전원 투입 시 자동으로 비트스트림을 읽어 들입니다. 구성이 끝나기 전까지 FPGA의 I/O는 보통 하이 임피던스이거나 약한 풀업 상태이므로, 보드 설계는 구성 시간을 감안하거나 CONF_DONE/INIT 같은 상태 신호를 기다려야 합니다. 그런데도 SRAM을 쓰는 이유는 표준 CMOS SRAM 셀이 작고 수백만 번 다시 쓸 수 있으며 미세 공정에 잘 맞아, 엄청난 수의 LUT와 레지스터를 담을 수 있기 때문입니다. 일부 Flash FPGA는 비휘발성 셀을 칩 안에 넣어 전원을 켜자마자 동작하지만, 같은 세대 SRAM형보다 밀도와 속도가 떨어지는 경우가 많습니다. 대비해서 기억하세요. CPLD는 ‘굵은 단위, 곱 항 기반, 비휘발성, 전원 즉시 동작, 예측 가능한 지연’으로 제어에 맞고, FPGA는 ‘잘게 나뉜 단위, LUT 기반, SRAM 휘발성(부팅 필요), 풍부한 자원, 배치·배선에 따라 달라지는 배선 지연’으로 데이터 경로와 대규모 시스템에 맞습니다.',
      },
    },
    {
      title: { zh: '⑥ 设计流程：从 Verilog/VHDL 到比特流', en: '⑥ The design flow: from Verilog/VHDL to a bitstream', ja: '⑥ 設計フロー：Verilog/VHDL からビットストリームまで', ko: '⑥ 설계 흐름: Verilog/VHDL에서 비트스트림까지' },
      text: {
        zh: '可编程器件的开发流程和写软件很不一样：先用原理图或硬件描述语言（Verilog/VHDL）把电路行为或结构“设计输入”到 EDA 工具里，例如写一行 `assign y = (a & b) | (b & c) | (a & c);` 描述三变量多数表决；接着做功能仿真，只验证逻辑对不对，此时还没有任何布线延迟。然后逻辑综合把 HDL 翻译成布尔方程并化简、优化，再映射（technology mapping）成目标器件的资源：在 CPLD 里是乘积项和宏单元，在 FPGA 里是 LUT、触发器和进位链，例如三变量多数函数只需 3 个输入，能整个塞进一个 4 输入 LUT 中（未用的第 4 个输入不影响真值表）。之后进入适配/布局布线（place & route）：工具把每个 LUT/宏单元放到芯片上的具体位置，并选择走线开关完成连接，这一步以时序约束（如 100 MHz 对应 10 ns 周期）为目标反复优化。布局布线后必须做时序仿真或静态时序分析（STA），检查最慢路径是否满足 $T_{clk} \\ge t_{co} + t_{logic} + t_{route} + t_{su}$，不满足就要改流水线、改编码或换更大器件；最后生成比特流（bitstream），通过 JTAG 下载到 CPLD（写入非易失单元永久生效）或 FPGA（写入 SRAM，同时工具还会生成烧进配置 Flash 的文件）。实际工程中这个环要转很多圈：功能仿真、时序分析、板级测试任何一步发现问题，都要回到设计输入或综合约束重新迭代。',
        en: 'Developing a programmable device is very different from writing software. First comes design entry: a schematic or a hardware description language (Verilog/VHDL) describes the circuit’s behaviour or structure inside an EDA tool — for example, the line `assign y = (a & b) | (b & c) | (a & c);` describes the three-variable majority function. Next, functional simulation checks only whether the logic is right, with no routing delay involved yet. Logic synthesis then translates the HDL into Boolean equations, simplifies and optimizes them, and technology-maps the result onto the target device: product terms and macrocells for a CPLD, LUTs, flip-flops, and carry chains for an FPGA. The three-input majority function needs only three inputs, so it fits entirely inside one 4-input LUT (the unused fourth input simply duplicates truth-table entries and changes nothing). Then fitting, also called place and route, assigns every LUT or macrocell to a physical site and chooses the routing switches that connect them, iterating against timing constraints (100 MHz means a 10 ns clock period). After place and route you must run timing simulation or static timing analysis (STA) to check that the slowest register-to-register path obeys $T_{clk} \\ge t_{co} + t_{logic} + t_{route} + t_{su}$; if it fails, pipeline the logic, re-encode the state machine, or move to a larger device. Finally the tool generates a bitstream and downloads it over JTAG: into nonvolatile cells of a CPLD where it takes effect permanently, or into the SRAM of an FPGA, with a companion file produced for the boot Flash. Real projects loop around this cycle many times, because any failure in functional simulation, timing analysis, or board testing sends you back to design entry or synthesis constraints.',
        ja: 'プログラマブルデバイスの開発は、ソフトウェアを書くのとは大きく違います。まず設計入力として、回路図またはハードウェア記述言語（Verilog/VHDL）で回路の動作や構造を EDA ツールに記述します。たとえば `assign y = (a & b) | (b & c) | (a & c);` の 1 行は 3 変数の多数決関数を表します。次に機能シミュレーションで、配線遅延がまだ入っていない純粋な論理の正しさだけを確認します。続いて論理合成が HDL を真理値式・ブール式に翻訳して簡単化・最適化し、対象デバイスの資源へ技術マッピング（テクノロジマッピング）します。CPLD では積項とマクロセル、FPGA では LUT・フリップフロップ・キャリー連鎖へ対応付けられます。3 入力の多数決関数は入力が 3 つで足りるので、4 入力 LUT 1 個にすっぽり収まります（使わない 4 番目の入力は真理値表を重複させるだけで結果は変わりません）。次はフィッティング（配置配線）です。ツールは各 LUT やマクロセルをチップ上の実際の位置に割り当て、配線スイッチを選んで結線し、タイミング制約（100 MHz なら 10 ns 周期）を満たすよう繰り返し最適化します。配置配線の後はタイミングシミュレーションまたは静的タイミング解析（STA）で、最も遅いレジスタ間経路が $T_{clk} \\ge t_{co} + t_{logic} + t_{route} + t_{su}$ を満たすか確認します。満たさなければパイプライン化、状態符号の変更、より大きなデバイスへの変更を行います。最後にビットストリームを生成し、JTAG でダウンロードします。CPLD では不揮発セルに書かれてそのまま有効になり、FPGA では SRAM に書かれ、同時にブート用 Flash に焼くファイルも作られます。実際の開発では、機能シミュレーション・タイミング解析・基板試験のどれかで問題が出れば設計入力や合成制約に戻るため、このループを何度も回します。',
        ko: '프로그래머블 소자 개발은 소프트웨어 작성과 크게 다릅니다. 먼저 설계 입력으로 회로도나 하드웨어 기술 언어(Verilog/VHDL)를 사용해 회로의 동작이나 구조를 EDA 도구에 기술합니다. 예를 들어 `assign y = (a & b) | (b & c) | (a & c);` 한 줄은 3변수 다수결 함수를 나타냅니다. 다음으로 기능 시뮬레이션에서 아직 배선 지연이 없는 순수한 논리의 정확성만 검증합니다. 이어서 논리 합성이 HDL을 부울 식으로 번역해 간소화·최적화하고, 대상 소자의 자원에 기술 매핑합니다. CPLD에서는 곱 항과 매크로셀, FPGA에서는 LUT·플립플롭·캐리 체인으로 매핑됩니다. 3입력 다수결 함수는 입력이 3개뿐이라 4입력 LUT 하나에 통째로 들어갑니다(쓰지 않는 네 번째 입력은 진리표 값을 중복시킬 뿐 결과를 바꾸지 않습니다). 그다음이 피팅, 즉 배치 및 배선입니다. 도구는 각 LUT나 매크로셀을 칩의 실제 위치에 배정하고 배선 스위치를 골라 연결하며, 타이밍 제약(100 MHz면 10 ns 주기)을 만족하도록 반복 최적화합니다. 배치·배선 후에는 타이밍 시뮬레이션이나 정적 타이밍 분석(STA)으로 가장 느린 레지스터 간 경로가 $T_{clk} \\ge t_{co} + t_{logic} + t_{route} + t_{su}$를 만족하는지 확인합니다. 만족하지 못하면 파이프라인을 추가하거나 상태 부호를 바꾸거나 더 큰 소자로 옮깁니다. 마지막으로 비트스트림을 생성해 JTAG로 내려받습니다. CPLD에서는 비휘발성 셀에 쓰여 영구히 유효하고, FPGA에서는 SRAM에 쓰임과 동시에 부팅용 Flash에 굽는 파일도 함께 만들어집니다. 실제 개발에서는 기능 시뮬레이션, 타이밍 분석, 보드 시험 중 어디서든 문제가 나오면 설계 입력이나 합성 제약으로 돌아가므로 이 고리를 여러 번 돕니다.',
      },
    },
  ],
  pins: [
    {
      name: 'VCCIO',
      role: {
        zh: 'I/O 供电引脚：为对应 I/O Bank 的输出缓冲器和输入接收器供电，常见 1.8–3.3 V；FPGA 另有更低电压的内核电源 VCCINT（约 0.9–1.2 V）。不同 Bank 可接不同电平标准，但必须与所接器件匹配。',
        en: 'I/O supply pin: powers the output buffers and input receivers of its I/O bank, commonly 1.8–3.3 V; an FPGA also has a separate, lower core supply VCCINT (about 0.9–1.2 V). Banks may use different I/O standards, but each must match the devices it talks to.',
        ja: 'I/O 電源ピン：対応する I/O バンクの出力バッファと入力レシーバに給電します。一般に 1.8〜3.3 V で、FPGA にはより低電圧のコア電源 VCCINT（約 0.9〜1.2 V）が別にあります。バンクごとに異なる I/O 規格を使えますが、接続する素子の電圧と規格に合わせる必要があります。',
        ko: 'I/O 전원 핀: 해당 I/O 뱅크의 출력 버퍼와 입력 수신기에 전원을 공급하며 보통 1.8~3.3 V입니다. FPGA에는 더 낮은 전압의 코어 전원 VCCINT(약 0.9~1.2 V)가 따로 있습니다. 뱅크마다 다른 I/O 표준을 쓸 수 있지만 연결하는 소자의 전압·규격과 맞춰야 합니다.',
      },
    },
    {
      name: 'GND',
      role: {
        zh: '地：所有输入输出电平和配置信号的参考点。多引脚并联到地平面以减小回流电感；电源引脚旁要就近放去耦电容，否则高速切换时会出现地弹和误触发。',
        en: 'Ground: the reference for every I/O level and configuration signal. Multiple pins tie to the ground plane to reduce return inductance; decoupling capacitors sit right beside the supply pins, or fast switching causes ground bounce and false triggering.',
        ja: 'グラウンド：すべての入出力レベルと設定信号の基準点です。複数ピンをグラウンドプレーンに接続して帰還インダクタンスを減らし、電源ピンのすぐ近くにデカップリングコンデンサを置きます。そうしないと高速スイッチング時にグラウンドバウンスや誤動作が起こります。',
        ko: '접지: 모든 입출력 레벨과 구성 신호의 기준점입니다. 여러 핀을 접지면에 연결해 귀환 인덕턴스를 줄이고, 전원 핀 바로 옆에 디커플링 커패시터를 둡니다. 그렇지 않으면 고속 스위칭 때 접지 바운스와 오동작이 생깁니다.',
      },
    },
    {
      name: 'I/O',
      role: {
        zh: '用户 I/O 引脚：经 I/O 单元与内部逻辑相连，可编程为输入、输出或双向，并可设置三态、摆率、弱上拉/下拉和电平标准；FPGA 未配置完成前通常呈高阻，不能当作已确定电平使用。',
        en: 'User I/O pin: linked to the internal logic through an I/O block and programmable as input, output, or bidirectional, with tri-state, slew rate, weak pull-up/down, and voltage standard options. Before an FPGA finishes configuration these pins are usually high-impedance, so do not treat them as a defined level.',
        ja: 'ユーザー I/O ピン：I/O ブロックを通じて内部論理に接続され、入力・出力・双方向のほか、トライステート、スルーレート、弱プルアップ／プルダウン、電圧規格を設定できます。FPGA は設定完了まで通常ハイインピーダンスなので、確定したレベルとしては使えません。',
        ko: '사용자 I/O 핀: I/O 블록을 통해 내부 논리와 연결되며 입력, 출력, 양방향으로 설정할 수 있고 3상, 슬루율, 약한 풀업/풀다운, 전압 표준도 고를 수 있습니다. FPGA는 구성이 끝나기 전까지 보통 하이 임피던스이므로 확정된 레벨로 쓰면 안 됩니다.',
      },
    },
    {
      name: 'TCK',
      role: {
        zh: 'JTAG 测试时钟：下载配置、边界扫描测试和在线调试的同步时钟（TDI、TDO、TMS 均相对 TCK 工作）；悬空会无法识别器件，应通过下载器接好并加适当上下拉。',
        en: 'JTAG test clock: synchronizes configuration download, boundary-scan test, and in-system debug (TDI, TDO, and TMS all operate relative to TCK). Left floating, the device cannot be identified, so route it to the download header with proper pull resistors.',
        ja: 'JTAG テストクロック：設定データのダウンロード、バウンダリスキャンテスト、インシステムデバッグを同期させるクロックです（TDI・TDO・TMS は TCK に同期して動作）。未接続だと素子を認識できないため、書き込みヘッダへ配線し、適切なプルアップ／プルダウンを付けます。',
        ko: 'JTAG 테스트 클록: 구성 다운로드, 경계 스캔 테스트, 시스템 내 디버그를 동기화하는 클록입니다(TDI, TDO, TMS 모두 TCK 기준으로 동작). 떠 있으면 소자를 인식하지 못하므로 다운로드 헤더에 연결하고 적절한 풀업/풀다운 저항을 답니다.',
      },
    },
    {
      name: 'TMS',
      role: {
        zh: 'JTAG 模式选择：在 TCK 上升沿决定测试访问端口（TAP）状态机的下一步，串行指令与数据分别从 TDI 移入、从 TDO 移出；多个器件可菊花链串接，由 TMS 统一控制状态。',
        en: 'JTAG mode select: sampled on the rising edge of TCK to drive the test access port (TAP) state machine; serial instructions and data shift in on TDI and out on TDO. Several devices can be daisy-chained, with TMS steering them together.',
        ja: 'JTAG モード選択：TCK の立ち上がりでテストアクセスポート（TAP）の状態機械の次の状態を決めます。シリアルの命令とデータは TDI から入り TDO から出ます。複数素子をデイジーチェーンにでき、TMS でまとめて状態を制御します。',
        ko: 'JTAG 모드 선택: TCK 상승 에지에서 테스트 액세스 포트(TAP) 상태 기계의 다음 상태를 정합니다. 직렬 명령과 데이터는 TDI로 들어가 TDO로 나옵니다. 여러 소자를 데이지 체인으로 연결할 수 있고 TMS가 상태를 함께 제어합니다.',
      },
    },
    {
      name: 'DCLK',
      role: {
        zh: '配置时钟（FPGA 用）：上电加载比特流时把配置数据逐位打入 FPGA；主动串行（AS）模式下由 FPGA 输出时钟给配置 Flash，被动模式（PS）则由外部提供时钟。CPLD 把配置写入片内非易失单元，正常工作时不需要此引脚。',
        en: 'Configuration clock (FPGA): shifts the bitstream into the FPGA bit by bit at power-up. In active serial (AS) mode the FPGA outputs this clock to the boot Flash; in passive mode an external source supplies it. A CPLD writes its configuration into on-chip nonvolatile cells, so it does not need this pin in normal operation.',
        ja: 'コンフィギュレーションクロック（FPGA 用）：電源投入時にビットストリームを 1 ビットずつ FPGA へ取り込むためのクロックです。アクティブシリアル（AS）モードでは FPGA がブート用 Flash へクロックを出力し、パッシブモードでは外部がクロックを与えます。CPLD は設定をオンチップの不揮発セルに書くため、通常動作ではこのピンは不要です。',
        ko: '구성 클록(FPGA용): 전원 투입 시 비트스트림을 FPGA에 한 비트씩 밀어 넣는 클록입니다. 액티브 시리얼(AS) 모드에서는 FPGA가 부팅용 Flash로 클록을 출력하고, 패시브 모드에서는 외부에서 클록을 공급합니다. CPLD는 설정을 칩 내부 비휘발성 셀에 쓰므로 정상 동작에서는 이 핀이 필요 없습니다.',
      },
    },
    {
      name: 'DIN',
      role: {
        zh: '配置数据输入（FPGA 用）：接收来自配置 Flash/PROM 或主控的串行比特流数据；在被动并行模式下，配置数据改由一组数据引脚并行送入。注意它与用户 I/O 复用，配置完成前不能当普通逻辑引脚用。',
        en: 'Configuration data input (FPGA): receives the serial bitstream from the boot Flash/PROM or host. In passive parallel modes the configuration data arrives on a group of data pins instead. These pins are shared with user I/O, so they cannot serve as ordinary logic pins until configuration is complete.',
        ja: 'コンフィギュレーションデータ入力（FPGA 用）：ブート用 Flash/PROM やホストからシリアルのビットストリームを受け取ります。パッシブパラレルモードでは複数のデータピンから並列に取り込みます。ユーザー I/O と兼用なので、設定完了までは通常の論理ピンとして使えません。',
        ko: '구성 데이터 입력(FPGA용): 부팅용 Flash/PROM이나 호스트에서 직렬 비트스트림을 받습니다. 패시브 병렬 모드에서는 여러 데이터 핀으로 병렬 입력됩니다. 사용자 I/O와 겸용이므로 구성이 끝나기 전에는 일반 논리 핀으로 쓸 수 없습니다.',
      },
    },
    {
      name: 'nCONFIG',
      role: {
        zh: '配置控制（FPGA 用，低有效）：拉低使 FPGA 清空当前 SRAM 配置并重新启动加载流程，释放后配置开始；配合 nSTATUS、CONF_DONE 可判断配置是否完成，若 CONF_DONE 未变高说明比特流失败或配置芯片有问题。',
        en: 'Configuration control (FPGA, active low): pulling it low clears the current SRAM configuration and restarts the loading sequence; releasing it lets configuration begin. Together with nSTATUS and CONF_DONE it tells you whether loading finished — if CONF_DONE never goes high, the bitstream or boot device has a problem.',
        ja: 'コンフィギュレーション制御（FPGA 用、アクティブロー）：Low にすると現在の SRAM 設定を消去して読み込み手順をやり直し、解放すると設定が始まります。nSTATUS や CONF_DONE と組み合わせて完了を確認でき、CONF_DONE が High にならなければビットストリームかブート素子に問題があります。',
        ko: '구성 제어(FPGA용, 액티브 로우): 로우로 끌어내리면 현재 SRAM 구성을 지우고 적재 과정을 다시 시작하며, 놓으면 구성이 시작됩니다. nSTATUS, CONF_DONE과 함께 완료 여부를 판단하며, CONF_DONE이 하이로 올라가지 않으면 비트스트림이나 부팅 소자에 문제가 있다는 뜻입니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '逻辑容量', en: 'Logic capacity', ja: '論理容量', ko: '논리 용량' },
      value: { zh: 'CPLD 约 32–512 个宏单元；FPGA 数千至数百万个 LUT/逻辑单元', en: 'CPLD: roughly 32–512 macrocells; FPGA: thousands to millions of LUTs/logic elements', ja: 'CPLD は約 32〜512 マクロセル、FPGA は数千〜数百万個の LUT／論理素子', ko: 'CPLD는 약 32~512개 매크로셀, FPGA는 수천~수백만 개 LUT/논리 요소' },
    },
    {
      label: { zh: '基本逻辑粒度', en: 'Basic logic granularity', ja: '基本的な論理粒度', ko: '기본 논리 단위' },
      value: { zh: 'CPLD：宏单元内 5–16 条乘积项（可分配）；FPGA：每个 LUT 4–6 输入（4-LUT 存 16 位，6-LUT 存 64 位）', en: 'CPLD: 5–16 product terms per macrocell (allocatable); FPGA: 4–6-input LUTs (4-LUT stores 16 bits, 6-LUT 64 bits)', ja: 'CPLD：マクロセルあたり 5〜16 積項（分配可能）、FPGA：4〜6 入力 LUT（4-LUT は 16 ビット、6-LUT は 64 ビット）', ko: 'CPLD: 매크로셀당 곱 항 5~16개(할당 가능), FPGA: 4~6입력 LUT(4-LUT 16비트, 6-LUT 64비트)' },
    },
    {
      label: { zh: '配置工艺与易失性', en: 'Configuration process and volatility', ja: '設定プロセスと揮発性', ko: '구성 공정과 휘발성' },
      value: { zh: 'CPLD：EEPROM/Flash，非易失，上电即用；SRAM 型 FPGA：易失，每次上电需从外接 Flash/PROM 加载比特流', en: 'CPLD: EEPROM/Flash, nonvolatile, instant-on; SRAM FPGA: volatile, reloads its bitstream from a boot Flash/PROM at every power-up', ja: 'CPLD：EEPROM/Flash で非揮発・電源投入即動作、SRAM 型 FPGA：揮発性で毎回の電源投入時に外付け Flash/PROM からビットストリームを読み込む', ko: 'CPLD: EEPROM/Flash 비휘발성, 전원 즉시 동작; SRAM FPGA: 휘발성, 전원 투입 때마다 외부 Flash/PROM에서 비트스트림 적재' },
    },
    {
      label: { zh: '时序特性', en: 'Timing behaviour', ja: 'タイミング特性', ko: '타이밍 특성' },
      value: { zh: 'CPLD 引脚到引脚延迟固定，典型约 3–10 ns；FPGA 延迟取决于布局布线，需用 STA 验证，单级逻辑为纳秒量级', en: 'CPLD pin-to-pin delay is fixed, typically about 3–10 ns; FPGA delay depends on placement and routing and must be verified by STA, with logic stages in the few-ns range', ja: 'CPLD のピン間遅延は固定で典型 3〜10 ns、FPGA の遅延は配置配線で決まり STA で検証が必要（1 段あたり数 ns 程度）', ko: 'CPLD 핀 간 지연은 고정으로 보통 3~10 ns, FPGA 지연은 배치·배선에 따라 달라 STA로 검증(단당 수 ns 수준)' },
    },
    {
      label: { zh: '寄存器比例', en: 'Register ratio', ja: 'レジスタ比', ko: '레지스터 비율' },
      value: { zh: 'CPLD 每个宏单元 1 个触发器，寄存器资源有限；FPGA 每个逻辑单元 1–2 个触发器，另有块 RAM 与 DSP 单元', en: 'CPLD: one flip-flop per macrocell, so registers are limited; FPGA: one or two flip-flops per logic element, plus block RAM and DSP blocks', ja: 'CPLD：マクロセルあたり 1 個のフリップフロップでレジスタ資源は限定的、FPGA：論理素子あたり 1〜2 個のフリップフロップに加えブロック RAM や DSP も搭載', ko: 'CPLD: 매크로셀당 플립플롭 1개로 레지스터 자원이 제한적, FPGA: 논리 요소당 플립플롭 1~2개에 블록 RAM과 DSP 블록까지 탑재' },
    },
    {
      label: { zh: '电源与 I/O 电压', en: 'Supply and I/O voltage', ja: '電源と I/O 電圧', ko: '전원 및 I/O 전압' },
      value: { zh: 'FPGA 内核约 0.9–1.2 V，I/O 常见 1.8–3.3 V；CPLD 常见 1.8–3.3 V（老器件 5 V），支持多种单端/差分电平标准', en: 'FPGA core about 0.9–1.2 V with 1.8–3.3 V I/O; CPLD commonly 1.8–3.3 V (older parts 5 V); both support several single-ended and differential I/O standards', ja: 'FPGA コアは約 0.9〜1.2 V、I/O は 1.8〜3.3 V が一般的。CPLD は 1.8〜3.3 V（旧品は 5 V）が一般的で、各種シングルエンド／差動 I/O 規格に対応', ko: 'FPGA 코어는 약 0.9~1.2 V, I/O는 보통 1.8~3.3 V; CPLD는 보통 1.8~3.3 V(구형 5 V)이며 여러 단일/차동 I/O 표준을 지원' },
    },
  ],
  formulas: [
    {
      title: { zh: '积项之和（SOP）与与-或阵列', en: 'Sum of products (SOP) and the AND–OR array', ja: '積項の和（SOP）と AND-OR アレイ', ko: '곱 항의 합(SOP)과 AND-OR 배열' },
      tex: String.raw`Y = P_1 + P_2 + \cdots + P_p = \sum_{j=1}^{p}\prod_{i=1}^{n} l_{ij}, \qquad l_{ij}\in\{x_i,\bar{x}_i\}`,
      note: {
        zh: '任何组合函数都可以由与阵列产生乘积项、或阵列求和实现；$p$ 为乘积项数，$n$ 为输入变量数，$l_{ij}$ 取原变量或反变量。例：$Y=AB+BC+AC$ 用 3 条乘积项实现三变量多数表决。',
        en: 'Any combinational function can be built by forming product terms in the AND array and summing them in the OR array; $p$ is the number of product terms, $n$ the number of inputs, and each literal $l_{ij}$ is a variable or its complement. Example: $Y=AB+BC+AC$ uses three product terms for three-input majority.',
        ja: '任意の組合せ関数は、AND アレイで積項を作り OR アレイで足し合わせて実現できます。$p$ は積項数、$n$ は入力変数数、$l_{ij}$ は原変数か反転です。例：$Y=AB+BC+AC$ は 3 積項で 3 変数多数決を表します。',
        ko: '모든 조합 함수는 AND 배열에서 곱 항을 만들고 OR 배열에서 더해 구현합니다. $p$는 곱 항 수, $n$은 입력 변수 수, $l_{ij}$는 원 변수 또는 반전입니다. 예: $Y=AB+BC+AC$는 곱 항 3개로 3변수 다수결을 만듭니다.',
      },
    },
    {
      title: { zh: 'LUT 容量与可实现函数数', en: 'LUT size and number of realizable functions', ja: 'LUT の容量と実現可能な関数数', ko: 'LUT 용량과 구현 가능한 함수 수' },
      tex: String.raw`B_{\text{LUT}} = 2^k\ \text{bit}, \qquad N_{\text{func}} = 2^{\,2^k}`,
      note: {
        zh: '$k$ 个输入需要 $2^k$ 个 SRAM 真值位和一个 $2^k$ 选 1 多路选择器：2 输入 4 位，4 输入 16 位，6 输入 64 位。4 输入 LUT 可实现 $2^{16}=65536$ 种函数，6 输入则达 $2^{64}$ 种。',
        en: 'A $k$-input LUT needs $2^k$ SRAM truth bits and a $2^k$-to-1 multiplexer: 2 inputs use 4 bits, 4 inputs use 16 bits, 6 inputs use 64 bits. A 4-input LUT can realize $2^{16}=65536$ functions; a 6-input LUT reaches $2^{64}$.',
        ja: '$k$ 入力には $2^k$ 個の SRAM 真理値ビットと $2^k$ 対 1 選択器が必要です。2 入力は 4 ビット、4 入力は 16 ビット、6 入力は 64 ビットです。4 入力 LUT は $2^{16}=65536$ 種類の関数を実現でき、6 入力では $2^{64}$ 種類に達します。',
        ko: '$k$입력에는 $2^k$개의 SRAM 진리값 비트와 $2^k$대 1 다중화기가 필요합니다. 2입력은 4비트, 4입력은 16비트, 6입력은 64비트입니다. 4입력 LUT는 $2^{16}=65536$가지 함수를 구현하고 6입력은 $2^{64}$가지에 이릅니다.',
      },
    },
    {
      title: { zh: 'LUT 查表输出与异或真值位', en: 'LUT lookup output and XOR truth bits', ja: 'LUT の参照出力と XOR の真理値ビット', ko: 'LUT 룩업 출력과 XOR 진리값 비트' },
      tex: String.raw`Y = \sum_{i=0}^{2^k-1} m_i\,T_i = T[A], \qquad F = A \oplus B:\ (T_3T_2T_1T_0) = 0110`,
      note: {
        zh: '输入组合 $i$ 选中 SRAM 第 $i$ 位 $T_i$，等价于用 $2^k$ 个最小项对真值位做“与-或”；对 $F=A \\oplus B$，按 $AB=00,01,10,11$ 写入 $0,1,1,0$ 即可，注意 $F=A \\odot B$（同或）则是 1001。',
        en: 'Input combination $i$ selects SRAM bit $T_i$, which is equivalent to AND–ORing the $2^k$ minterms with the truth bits. For $F=A \\oplus B$, store $0,1,1,0$ in order $AB=00,01,10,11$; note that XNOR, $F=A \\odot B$, would be 1001 instead.',
        ja: '入力の組合せ $i$ が SRAM の第 $i$ ビット $T_i$ を選ぶので、$2^k$ 個の最小項と真理値ビットの AND-OR と同じことです。$F=A \\oplus B$ なら $AB=00,01,10,11$ の順に $0,1,1,0$ を書きます。なお同値（XNOR）$F=A \\odot B$ なら 1001 です。',
        ko: '입력 조합 $i$가 SRAM의 $i$번째 비트 $T_i$를 고르므로, $2^k$개 최소항과 진리값 비트를 AND-OR하는 것과 같습니다. $F=A \\oplus B$는 $AB=00,01,10,11$ 순서로 $0,1,1,0$을 저장하고, 동치(XNOR) $F=A \\odot B$라면 1001입니다.',
      },
    },
    {
      title: { zh: 'PLA 与 PAL 的可编程连接点数', en: 'Programmable link count: PLA versus PAL', ja: 'PLA と PAL のプログラム可能接続点数', ko: 'PLA와 PAL의 프로그래머블 연결점 수' },
      tex: String.raw`N_{\text{PLA}} = 2n\,p + p\,m, \qquad N_{\text{PAL}} = 2n\,p`,
      note: {
        zh: '$n$ 个输入及反变量共 $2n$ 条竖线，$p$ 条乘积项线，$m$ 个输出。PLA 的或阵列还有 $pm$ 个可编程点，所以更灵活但更慢更贵；PAL 的或阵列固定，只有 $2np$ 个可编程点。例：$n=4, p=8, m=4$ 时 PLA 为 $64+32=96$ 点，PAL 为 64 点。',
        en: 'The $n$ inputs and their complements give $2n$ vertical lines, $p$ product-term lines, and $m$ outputs. A PLA pays for $pm$ extra programmable links in the OR array, which buys flexibility at the cost of speed and area; a PAL OR array is fixed, leaving only $2np$ links. Example: with $n=4, p=8, m=4$, a PLA has $64+32=96$ links and a PAL has 64.',
        ja: '$n$ 個の入力と反転で $2n$ 本の縦線、$p$ 本の積項線、$m$ 個の出力があります。PLA は OR アレイにも $pm$ 個のプログラム可能点を持つので柔軟ですが遅く高コスト、PAL の OR アレイは固定で $2np$ 点だけです。例：$n=4, p=8, m=4$ なら PLA は $64+32=96$ 点、PAL は 64 点です。',
        ko: '$n$개 입력과 반전으로 $2n$개 세로선, $p$개 곱 항 선, $m$개 출력이 있습니다. PLA는 OR 배열에 $pm$개 프로그래머블 점이 더 있어 유연하지만 느리고 비싸며, PAL은 OR 배열이 고정이라 $2np$개만 있습니다. 예: $n=4, p=8, m=4$이면 PLA는 $64+32=96$점, PAL은 64점입니다.',
      },
    },
    {
      title: { zh: '同步时序与最高时钟频率', en: 'Synchronous timing and maximum clock frequency', ja: '同期タイミングと最高クロック周波数', ko: '동기 타이밍과 최대 클록 주파수' },
      tex: String.raw`T_{\text{clk}} \ge t_{co} + t_{pd,\text{logic}} + t_{\text{route}} + t_{su}, \qquad f_{\max} = \frac{1}{T_{\text{clk,min}}}`,
      note: {
        zh: '寄存器到寄存器路径必须在一个时钟周期内完成：$t_{co}$ 为触发器时钟到输出延迟，$t_{pd,\\text{logic}}$ 为 LUT/乘积项延迟，$t_{\\text{route}}$ 为布线延迟，$t_{su}$ 为建立时间（未计时钟偏斜）。例：$t_{co}=0.5$ ns、逻辑 3 ns、布线 4 ns、$t_{su}=0.5$ ns，则 $T_{\\text{clk}}\\ge 8$ ns，$f_{\\max}=125$ MHz；CPLD 的 $t_{\\text{route}}$ 基本固定，FPGA 的 $t_{\\text{route}}$ 由布局布线决定，必须用 STA 检查。',
        en: 'A register-to-register path must finish within one clock period: $t_{co}$ is the flip-flop clock-to-output delay, $t_{pd,\\text{logic}}$ the LUT or product-term delay, $t_{\\text{route}}$ the routing delay, and $t_{su}$ the setup time (clock skew ignored). Example: $t_{co}=0.5$ ns, logic 3 ns, route 4 ns, $t_{su}=0.5$ ns give $T_{\\text{clk}}\\ge 8$ ns and $f_{\\max}=125$ MHz; in a CPLD $t_{\\text{route}}$ is essentially fixed, while in an FPGA it depends on placement and routing, so static timing analysis is mandatory.',
        ja: 'レジスタ間経路は 1 クロック周期内に終わらなければなりません。$t_{co}$ はフリップフロップのクロック→出力遅延、$t_{pd,\\text{logic}}$ は LUT／積項の遅延、$t_{\\text{route}}$ は配線遅延、$t_{su}$ はセットアップ時間です（クロックスキューは無視）。例：$t_{co}=0.5$ ns、論理 3 ns、配線 4 ns、$t_{su}=0.5$ ns なら $T_{\\text{clk}}\\ge 8$ ns、$f_{\\max}=125$ MHz です。CPLD の $t_{\\text{route}}$ はほぼ固定ですが、FPGA では配置配線で変わるため静的タイミング解析が必須です。',
        ko: '레지스터 간 경로는 한 클록 주기 안에 끝나야 합니다. $t_{co}$는 플립플롭 클록→출력 지연, $t_{pd,\\text{logic}}$는 LUT/곱 항 지연, $t_{\\text{route}}$는 배선 지연, $t_{su}$는 셋업 시간입니다(클록 스큐 무시). 예: $t_{co}=0.5$ ns, 논리 3 ns, 배선 4 ns, $t_{su}=0.5$ ns이면 $T_{\\text{clk}}\\ge 8$ ns, $f_{\\max}=125$ MHz입니다. CPLD의 $t_{\\text{route}}$는 거의 고정이지만 FPGA는 배치·배선에 따라 달라지므로 정적 타이밍 분석이 필수입니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '板级胶合逻辑与接口扩展', en: 'Board-level glue logic and interface expansion', ja: '基板のグルーロジックとインターフェース拡張', ko: '보드 글루 로직과 인터페이스 확장' },
      text: {
        zh: '老式电路板用十几片 74 系列芯片做地址译码、片选、总线仲裁和电平转换；一片几十宏单元的 CPLD 就能全部替代，布线更短、功耗更低，现场发现时序或逻辑小错时还能通过 JTAG 改写，不必重新投板。',
        en: 'Older boards used a dozen or more 74-series chips for address decoding, chip selects, bus arbitration, and level shifting; one CPLD with a few dozen macrocells replaces the lot with shorter traces and lower power, and a logic or timing fix in the field is a JTAG update instead of a board respin.',
        ja: '従来の基板ではアドレスデコード、チップセレクト、バス調停、レベル変換に 74 シリーズ IC を十数個も使っていました。数十マクロセルの CPLD 1 個でまとめて置き換えられ、配線は短く消費電力も下がり、現場で論理やタイミングの小さな誤りが見つかっても JTAG で書き換えるだけで基板を作り直さずに済みます。',
        ko: '옛 보드는 주소 디코딩, 칩 선택, 버스 중재, 레벨 변환에 74 시리즈 칩을 십수 개 썼습니다. 매크로셀 수십 개짜리 CPLD 하나로 모두 대체하면 배선이 짧고 전력이 낮아지며, 현장에서 논리나 타이밍의 작은 오류가 발견돼도 기판을 다시 만들 필요 없이 JTAG로 고쳐 쓸 수 있습니다.',
      },
    },
    {
      title: { zh: '上电时序与工业控制', en: 'Power sequencing and industrial control', ja: '電源シーケンスと産業制御', ko: '전원 시퀀스와 산업 제어' },
      text: {
        zh: '服务器、通信板和电机驱动器需要严格的上电/掉电顺序、故障联锁和快速保护关断。CPLD 非易失、上电即进入确定状态、延迟固定可预测，常用来产生多路电源使能、监控电源良好信号、实现急停与状态机，而不必等处理器启动或加载配置。',
        en: 'Servers, telecom boards, and motor drives need strict power-up and power-down order, fault interlocking, and fast protection shutdown. A CPLD is nonvolatile, starts in a defined state immediately, and has fixed, predictable delay, so it often generates the enable signals for several rails, watches power-good signals, and handles emergency stop and state machines without waiting for a processor to boot or a configuration to load.',
        ja: 'サーバー、通信ボード、モータドライブでは、厳密な電源投入・遮断順序、故障インターロック、高速な保護遮断が求められます。CPLD は非揮発で電源投入直後から決まった状態になり、遅延も固定で予測しやすいため、複数電源のイネーブル生成、パワーグッド信号の監視、非常停止やステートマシンを、プロセッサの起動や設定読み込みを待たずに担当できます。',
        ko: '서버, 통신 보드, 모터 드라이브는 엄격한 전원 투입·차단 순서, 고장 연동, 빠른 보호 차단이 필요합니다. CPLD는 비휘발성이라 전원을 켜자마자 정해진 상태가 되고 지연도 고정되어 예측하기 쉬우므로, 여러 전원 레일의 인에이블 생성, 파워 굿 신호 감시, 비상 정지와 상태 기계를 프로세서 부팅이나 구성 적재를 기다리지 않고 맡을 수 있습니다.',
      },
    },
    {
      title: { zh: '高速流水线与数字信号处理', en: 'High-speed pipelining and digital signal processing', ja: '高速パイプラインとディジタル信号処理', ko: '고속 파이프라인과 디지털 신호 처리' },
      text: {
        zh: 'FPGA 内部有海量寄存器和并行 LUT，还能调用硬件乘法器（DSP）与块 RAM，可把 FIR 滤波器、FFT、图像滤波、视频编解码、加密算法等展开成多级流水线，每个时钟处理一批数据。例如 100 MHz 时钟下 8 级流水线每周期可吞吐一个新采样，实时完成软件难以跟上的 4K 视频处理或无线基带运算。',
        en: 'With huge numbers of registers and parallel LUTs, plus hard multipliers (DSP blocks) and block RAM, an FPGA can unroll FIR filters, FFTs, image filters, video codecs, and encryption into deep pipelines that process a batch of data every clock. For example, at 100 MHz an eight-stage pipeline can accept one new sample per cycle, keeping up with 4K video processing or wireless baseband math that software cannot handle in real time.',
        ja: '大量のレジスタと並列 LUT に加え、ハード乗算器（DSP）やブロック RAM も使える FPGA では、FIR フィルタ、FFT、画像フィルタ、動画コーデック、暗号アルゴリズムなどを多段パイプラインに展開し、クロックごとにデータを処理できます。たとえば 100 MHz なら 8 段パイプラインで毎周期 1 サンプルを取り込め、ソフトウェアでは追いつかない 4K 動画処理や無線ベースバンド演算をリアルタイムでこなせます。',
        ko: '방대한 레지스터와 병렬 LUT에 하드 승산기(DSP)와 블록 RAM까지 갖춘 FPGA는 FIR 필터, FFT, 영상 필터, 동영상 코덱, 암호 알고리즘을 여러 단 파이프라인으로 펼쳐 매 클록마다 데이터를 처리할 수 있습니다. 예를 들어 100 MHz에서 8단 파이프라인은 매 주기 새 샘플을 받아들여, 소프트웨어가 따라가기 어려운 4K 영상 처리나 무선 기저대역 연산을 실시간으로 해냅니다.',
      },
    },
    {
      title: { zh: 'ASIC 原型验证与协议桥接', en: 'ASIC prototyping and protocol bridging', ja: 'ASIC 試作検証とプロトコルブリッジ', ko: 'ASIC 프로토타입 검증과 프로토콜 브리징' },
      text: {
        zh: '在把芯片送去流片之前，设计团队常把 RTL 代码综合到大型 FPGA 中，接上真实外设和软件驱动，以兆赫兹级的速度验证处理器、总线和外设；同样的可重构能力也让 FPGA 成为接口桥接和测试仪器的常客，例如把 PCIe 转成 Ethernet、把摄像头并行数据转成 USB 或 HDMI，或用逻辑分析仪触发复杂数据模式。',
        en: 'Before committing a chip to silicon, design teams synthesize their RTL into a large FPGA, attach real peripherals and software drivers, and validate processors, buses, and peripherals at megahertz speeds. The same reconfigurability makes FPGAs staples of interface bridging and test instruments — PCIe to Ethernet, camera parallel data to USB or HDMI, or logic-analyzer triggers on complex data patterns.',
        ja: 'チップを製造に回す前に、設計チームは RTL コードを大型 FPGA へ合成し、実物の周辺機器やソフトウェアドライバと接続して、プロセッサ・バス・周辺回路をメガヘルツ単位の速度で検証します。同じ再構成の柔軟さから、PCIe を Ethernet に変換する、カメラのパラレルデータを USB や HDMI に変換する、複雑なデータパターンでロジックアナライザをトリガするなど、インターフェースブリッジや測定器でもよく使われます。',
        ko: '칩을 실리콘으로 만들기 전에 설계팀은 RTL 코드를 대형 FPGA에 합성하고 실제 주변 장치와 소프트웨어 드라이버를 연결해 프로세서, 버스, 주변 장치를 메가헤르츠 속도로 검증합니다. 같은 재구성 능력 덕분에 FPGA는 인터페이스 브리징과 계측 장비에서도 단골입니다. PCIe를 Ethernet으로, 카메라 병렬 데이터를 USB나 HDMI로 바꾸거나, 복잡한 데이터 패턴으로 로직 분석기를 트리거하는 식입니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把 LUT 的输入数当成存储位数', en: 'Mistaking LUT inputs for stored bits', ja: 'LUT の入力数を記憶ビット数と取り違える', ko: 'LUT 입력 수를 저장 비트 수로 착각' },
      text: {
        zh: '4 输入 LUT 不是存 4 位，而是 $2^4=16$ 位真值表；$k$ 个输入对应 $2^k$ 个地址、每个地址存 1 位输出。2 输入存 4 位、6 输入存 64 位，记住 $2^k$ 就能避开这类填空和选择陷阱。',
        en: 'A 4-input LUT does not store 4 bits; it stores $2^4=16$ truth-table bits, because $k$ inputs form $2^k$ addresses with one output bit each. Two inputs store 4 bits and six inputs store 64 bits — remembering $2^k$ avoids this classic fill-in-the-blank and multiple-choice trap.',
        ja: '4 入力 LUT は 4 ビットではなく $2^4=16$ ビットの真理値表を記憶します。$k$ 入力は $2^k$ 個のアドレスを持ち、各アドレスに 1 ビットの出力を格納するからです。2 入力は 4 ビット、6 入力は 64 ビットで、$2^k$ を覚えておけばこの手の穴埋め・選択問題の罠を避けられます。',
        ko: '4입력 LUT는 4비트가 아니라 $2^4=16$비트의 진리표를 저장합니다. $k$개 입력이 $2^k$개 주소를 만들고 주소마다 출력 1비트를 담기 때문입니다. 2입력은 4비트, 6입력은 64비트이며 $2^k$만 기억하면 이런 빈칸·선택 함정을 피할 수 있습니다.',
      },
    },
    {
      title: { zh: '忘记 FPGA 的 SRAM 配置掉电即失', en: 'Forgetting that SRAM FPGA configuration is lost at power-off', ja: 'SRAM 型 FPGA の設定が電源遮断で消えるのを忘れる', ko: 'SRAM FPGA 구성이 전원을 끄면 사라지는 것을 잊음' },
      text: {
        zh: 'SRAM 型 FPGA 断电后 LUT 和布线配置全部消失，上电时必须从外部配置 Flash/PROM 重新加载；加载完成前 I/O 处于高阻，不能用示波器看到“上次的逻辑”。只有 EEPROM/Flash 工艺的 CPLD（或 Flash FPGA）才是不用引导芯片就能上电即用的。',
        en: 'When an SRAM FPGA loses power, every LUT bit and routing choice disappears, so each power-up has to reload from an external configuration Flash/PROM; until loading finishes the I/Os are high-impedance and you will not see “last time’s logic”. Only EEPROM/Flash CPLDs (or Flash-based FPGAs) run immediately at power-up without a boot device.',
        ja: 'SRAM 型 FPGA は電源を切ると LUT と配線の設定がすべて消えるため、電源投入のたびに外付けのコンフィギュレーション用 Flash/PROM から読み直す必要があります。読み込み完了まで I/O はハイインピーダンスで、「前回の論理」はオシロでも見えません。ブート用素子なしで電源投入直後から動くのは、EEPROM/Flash プロセスの CPLD（または Flash FPGA）だけです。',
        ko: 'SRAM형 FPGA는 전원을 끄면 LUT와 배선 설정이 모두 사라지므로 전원을 켤 때마다 외부 구성 Flash/PROM에서 다시 적재해야 합니다. 적재가 끝나기 전까지 I/O는 하이 임피던스여서 오실로스코프로 ‘지난번 논리’를 볼 수 없습니다. 부팅 소자 없이 전원 즉시 동작하는 것은 EEPROM/Flash 공정의 CPLD(또는 Flash FPGA)뿐입니다.',
      },
    },
    {
      title: { zh: '把 PLA、PAL、GAL、CPLD、FPGA 的结构张冠李戴', en: 'Swapping the architectures of PLA, PAL, GAL, CPLD, and FPGA', ja: 'PLA・PAL・GAL・CPLD・FPGA の構造を取り違える', ko: 'PLA, PAL, GAL, CPLD, FPGA 구조를 뒤섞어 기억' },
      text: {
        zh: '判断题最爱考“谁可编程”：PLA 两个阵列都可编程，PAL 只有与阵列可编程，GAL 是 PAL 加 OLMC，CPLD 是多个逻辑块加开关矩阵和乘积项分配器，FPGA 用 LUT 加触发器。还要记住 CPLD 是非易失的乘积项器件，而 SRAM 型 FPGA 不是。',
        en: 'True-or-false questions love “which array is programmable”: a PLA has both arrays programmable, a PAL only the AND array plus fixed OR, a GAL adds an OLMC to a PAL, a CPLD combines several logic blocks with a switch matrix and product-term allocator, and an FPGA uses LUTs plus flip-flops. Also remember that a CPLD is a nonvolatile product-term device while an SRAM FPGA is not.',
        ja: '正誤問題で狙われるのは「どちらがプログラム可能か」です。PLA は両アレイ、PAL は AND アレイのみ、GAL は PAL に OLMC を追加、CPLD は複数ロジックブロックにスイッチマトリクスと積項分配器、FPGA は LUT とフリップフロップを使います。CPLD は非揮発の積項型で、SRAM 型 FPGA はそうではないことも併せて覚えましょう。',
        ko: '참·거짓 문제는 ‘어느 배열이 프로그래머블한가’를 즐겨 묻습니다. PLA는 두 배열 모두, PAL은 AND 배열만 프로그래머블하고 OR는 고정이며, GAL은 PAL에 OLMC를 더한 것, CPLD는 여러 논리 블록에 스위치 매트릭스와 곱 항 할당기를 갖춘 것, FPGA는 LUT와 플립플롭을 쓰는 것입니다. CPLD는 비휘발성 곱 항 소자이고 SRAM형 FPGA는 아니라는 점도 함께 기억하세요.',
      },
    },
    {
      title: { zh: '把 HDL 当软件写，跳过仿真与时序分析', en: 'Writing HDL as if it were software and skipping simulation and timing analysis', ja: 'HDL をソフトウェアのように書き、シミュレーションとタイミング解析を省く', ko: 'HDL을 소프트웨어처럼 쓰고 시뮬레이션·타이밍 분석을 건너뜀' },
      text: {
        zh: 'Verilog/VHDL 的 `always`/`process` 描述的是同时工作的硬件：漏写 else 会综合出锁存器，组合逻辑里的竞争会带来毛刺，未约束的路径可能跑不到目标频率。写完代码必须先用测试平台做功能仿真，再在布局布线后用 STA 或时序仿真检查建立/保持时间，否则板子“逻辑对但一上高频就死机”往往源于此。',
        en: 'The `always` block or `process` in Verilog/VHDL describes hardware that runs in parallel: a missing else infers a latch, races in combinational logic create glitches, and an unconstrained path may never reach the target frequency. Always verify with a testbench in functional simulation, then check setup and hold with static timing analysis or timing simulation after place and route — otherwise a board that is “logically right but dies at speed” usually traces back here.',
        ja: 'Verilog/VHDL の `always` や `process` は同時に動くハードウェアを表します。else を書き忘れるとラッチが合成され、組合せ論理の競合はグリッチを生み、制約のない経路は目標周波数に届かないことがあります。テストベンチで機能シミュレーションを行い、配置配線後に STA やタイミングシミュレーションでセットアップ・ホールド時間を確認しましょう。これを省くと「論理的には正しいのに高速で止まる」基板の原因になりがちです。',
        ko: 'Verilog/VHDL의 `always`나 `process`는 동시에 동작하는 하드웨어를 기술합니다. else를 빠뜨리면 래치가 합성되고, 조합 논리의 경쟁은 글리치를 만들며, 제약이 없는 경로는 목표 주파수에 못 미칠 수 있습니다. 테스트벤치로 기능 시뮬레이션을 하고 배치·배선 후 STA나 타이밍 시뮬레이션으로 셋업·홀드 시간을 확인해야 합니다. 이를 건너뛰면 “논리는 맞는데 고속에서 멈추는” 보드의 원인이 되기 십상입니다.',
      },
    },
  ],
  examTips: {
    zh: [
      'PLA 两个阵列都可编程；PAL 与阵列可编程、或阵列固定；GAL = PAL + OLMC（可配极性、触发器、反馈与三态）；CPLD = 多个逻辑块 + 开关矩阵 + 乘积项分配器，EEPROM/Flash 非易失，延迟可预测，适控制。',
      'k 输入 LUT 存 $2^k$ 位真值表：2 输入 4 位、4 输入 16 位、6 输入 64 位；本质是 $2^k \\times 1$ 小 ROM + $2^k$ 选 1 多路选择器，能实现任意 k 变量组合函数；$F=A\\oplus B$ 的 2-LUT 内容为 0110。',
      'SRAM 型 FPGA 掉电丢失配置，每次上电由外部 Flash/PROM 重新加载（“FPGA 不需要配置芯片”是错的）；CPLD 非易失，上电即工作。',
      '开发流程顺序：HDL/原理图输入 → 逻辑综合 → 功能仿真 → 适配/布局布线 → 时序仿真或 STA → 生成比特流并下载；变量超过 LUT 输入数时拆成多个 LUT 再组合，$T_{\\text{clk}}\\ge t_{co}+t_{\\text{logic}}+t_{\\text{route}}+t_{su}$。',
    ],
    en: [
      'PLA: both arrays programmable; PAL: AND programmable, OR fixed; GAL = PAL + OLMC (configurable polarity, flip-flop, feedback, tri-state); CPLD = several logic blocks + switch matrix + product-term allocator, EEPROM/Flash nonvolatile, predictable delay, built for control.',
      'A k-input LUT stores $2^k$ truth bits: 2 inputs → 4 bits, 4 inputs → 16 bits, 6 inputs → 64 bits. It is a $2^k \\times 1$ ROM plus a $2^k$-to-1 multiplexer that realizes any k-variable function; for $F = A\\oplus B$ the 2-LUT holds 0110.',
      'SRAM FPGAs lose their configuration at power-off and reload from an external Flash/PROM at every power-up (“FPGA needs no boot device” is false); CPLDs are nonvolatile and run immediately.',
      'Flow order: HDL/schematic entry → logic synthesis → functional simulation → fitting/place and route → timing simulation or STA → bitstream download; split functions wider than a LUT across several LUTs, and check $T_{\\text{clk}}\\ge t_{co}+t_{\\text{logic}}+t_{\\text{route}}+t_{su}$.',
    ],
    ja: [
      'PLA は両アレイがプログラム可能、PAL は AND のみで OR 固定、GAL は PAL＋OLMC（極性・フリップフロップ・フィードバック・トライステートを設定可）、CPLD は複数ロジックブロック＋スイッチマトリクス＋積項分配器で EEPROM/Flash の非揮発・遅延予測容易・制御向き。',
      'k 入力 LUT は $2^k$ ビットの真理値表を記憶します。2 入力 4 ビット、4 入力 16 ビット、6 入力 64 ビットで、本質は $2^k \\times 1$ の小さな ROM と $2^k$ 対 1 選択器。任意の k 変数関数を実現でき、$F=A\\oplus B$ の 2-LUT の中身は 0110 です。',
      'SRAM 型 FPGA は電源を切ると設定が消え、毎回の電源投入時に外付け Flash/PROM から読み直します（「FPGA に設定用素子は不要」は誤り）。CPLD は非揮発で電源投入直後から動作します。',
      '開発の流れは HDL／回路図入力 → 論理合成 → 機能シミュレーション → 配置配線 → タイミングシミュレーションまたは STA → ビットストリーム生成・ダウンロード。LUT の入力数を超える関数は複数 LUT に分割し、$T_{\\text{clk}}\\ge t_{co}+t_{\\text{logic}}+t_{\\text{route}}+t_{su}$ を確認します。',
    ],
    ko: [
      'PLA는 두 배열 모두 프로그래머블, PAL은 AND만 프로그래머블하고 OR 고정, GAL은 PAL+OLMC(극성·플립플롭·피드백·3상 설정), CPLD는 여러 논리 블록+스위치 매트릭스+곱 항 할당기로 EEPROM/Flash 비휘발성, 지연 예측 용이, 제어에 적합합니다.',
      'k입력 LUT는 $2^k$비트 진리표를 저장합니다. 2입력 4비트, 4입력 16비트, 6입력 64비트이며 본질은 $2^k \\times 1$ 소형 ROM과 $2^k$대 1 다중화기입니다. 임의의 k변수 함수를 구현하며 $F=A\\oplus B$의 2-LUT 내용은 0110입니다.',
      'SRAM형 FPGA는 전원을 끄면 설정이 사라져 전원 투입 때마다 외부 Flash/PROM에서 다시 적재합니다(“FPGA에는 부팅 소자가 필요 없다”는 틀렸습니다). CPLD는 비휘발성이라 전원 즉시 동작합니다.',
      '흐름 순서: HDL/회로도 입력 → 논리 합성 → 기능 시뮬레이션 → 피팅/배치·배선 → 타이밍 시뮬레이션 또는 STA → 비트스트림 생성·다운로드. LUT 입력 수를 넘는 함수는 여러 LUT로 나누고 $T_{\\text{clk}}\\ge t_{co}+t_{\\text{logic}}+t_{\\text{route}}+t_{su}$를 확인합니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '在 SRAM 型 FPGA 中，一个 4 输入查找表（LUT）需要多少个配置存储位（真值位）？',
        en: 'In an SRAM-based FPGA, how many configuration (truth-table) bits does one 4-input lookup table (LUT) contain?',
        ja: 'SRAM 型 FPGA の 4 入力ルックアップテーブル（LUT）1 個には、何ビットの設定用真理値ビットが必要ですか？',
        ko: 'SRAM형 FPGA에서 4입력 룩업 테이블(LUT) 하나에는 몇 비트의 구성(진리값) 비트가 들어 있을까요?',
      },
      options: {
        zh: ['4 位', '8 位', '16 位', '32 位'],
        en: ['4 bits', '8 bits', '16 bits', '32 bits'],
        ja: ['4 ビット', '8 ビット', '16 ビット', '32 ビット'],
        ko: ['4비트', '8비트', '16비트', '32비트'],
      },
      answer: 2,
      explain: {
        zh: 'k 输入 LUT 有 $2^k$ 个地址、每个地址存 1 位真值，所以 4 输入需要 $2^4=16$ 位，外加一个 16 选 1 多路选择器。选 4 位是把“输入数”错当成“存储位数”；8 位或 32 位不符合 $2^k$ 规律（5 输入才是 32 位，8 输入要 256 位）。',
        en: 'A k-input LUT has $2^k$ addresses with one truth bit stored per address, so 4 inputs need $2^4=16$ bits plus a 16-to-1 multiplexer. Choosing 4 bits confuses the number of inputs with the number of stored bits; 8 or 32 bits do not follow $2^k$ (5 inputs would need 32 bits, and 8 inputs would need 256).',
        ja: 'k 入力 LUT は $2^k$ 個のアドレスを持ち、各アドレスに 1 ビットの真理値を格納するので、4 入力では $2^4=16$ ビットと 16 対 1 選択器が必要です。4 ビットを選ぶのは「入力数」と「記憶ビット数」の取り違えで、8 ビットや 32 ビットは $2^k$ の法則に合いません（5 入力が 32 ビット、8 入力なら 256 ビットです）。',
        ko: 'k입력 LUT는 $2^k$개 주소를 갖고 주소마다 진리값 1비트를 저장하므로 4입력은 $2^4=16$비트와 16대 1 다중화기가 필요합니다. 4비트를 고르는 것은 ‘입력 수’와 ‘저장 비트 수’를 혼동한 것이고, 8비트나 32비트는 $2^k$ 법칙에 맞지 않습니다(5입력이 32비트, 8입력이면 256비트입니다).',
      },
    },
    {
      question: {
        zh: '关于 CPLD 与 SRAM 型 FPGA 的比较，下列哪一项是正确的？',
        en: 'Which statement correctly compares a CPLD with an SRAM-based FPGA?',
        ja: 'CPLD と SRAM 型 FPGA の比較として正しいものはどれですか？',
        ko: 'CPLD와 SRAM형 FPGA를 비교한 설명으로 옳은 것은 무엇일까요?',
      },
      options: {
        zh: [
          'CPLD 基于 LUT + SRAM，每次上电都要重新加载配置',
          'FPGA 基于与-或乘积项阵列，掉电后配置不丢失',
          'CPLD 与 SRAM 型 FPGA 掉电后都会丢失配置',
          'CPLD 采用 EEPROM/Flash 乘积项结构，掉电不丢失配置，引脚延迟确定可预测',
        ],
        en: [
          'CPLDs are based on LUTs and SRAM, so they must reload their configuration at every power-up',
          'FPGAs are based on AND–OR product-term arrays and keep their configuration when power is removed',
          'Both CPLDs and SRAM-based FPGAs lose their configuration when power is removed',
          'CPLDs use EEPROM/Flash product-term structures, keep their configuration when powered off, and have deterministic pin-to-pin delay',
        ],
        ja: [
          'CPLD は LUT と SRAM に基づくため、電源投入のたびに設定を読み直す必要がある',
          'FPGA は AND-OR 積項アレイに基づき、電源を切っても設定が失われない',
          'CPLD と SRAM 型 FPGA はどちらも電源を切ると設定が失われる',
          'CPLD は EEPROM/Flash の積項構造で、電源を切っても設定が保たれ、ピン間遅延も決定的で予測しやすい',
        ],
        ko: [
          'CPLD는 LUT와 SRAM 기반이라 전원을 켤 때마다 설정을 다시 적재해야 한다',
          'FPGA는 AND-OR 곱 항 배열 기반이라 전원을 꺼도 설정이 유지된다',
          'CPLD와 SRAM형 FPGA는 모두 전원을 끄면 설정을 잃는다',
          'CPLD는 EEPROM/Flash 곱 항 구조로 전원을 꺼도 설정이 유지되고 핀 간 지연이 결정적이며 예측 가능하다',
        ],
      },
      answer: 3,
      explain: {
        zh: 'CPLD 是 EEPROM/Flash 非易失的乘积项器件，上电即工作且引脚到引脚延迟基本固定；SRAM 型 FPGA 才是 LUT + SRAM、掉电丢配置、需外接引导 Flash。前两项把两者结构对调，第三项把“SRAM FPGA 易失”错误推广到 CPLD。',
        en: 'A CPLD is a nonvolatile EEPROM/Flash product-term device that works immediately at power-up and has nearly fixed pin-to-pin delay; it is the SRAM FPGA that is built from LUTs and SRAM, loses its configuration at power-off, and needs a boot Flash. The first two options swap the architectures, and the third wrongly extends SRAM volatility to CPLDs.',
        ja: 'CPLD は EEPROM/Flash の非揮発な積項型素子で、電源投入直後から動作しピン間遅延もほぼ固定です。LUT と SRAM で作られ、電源を切ると設定が消え、ブート用 Flash が必要なのは SRAM 型 FPGA です。最初の 2 つは構造が逆で、3 つ目は SRAM 型 FPGA の揮発性を CPLD にまで広げてしまっています。',
        ko: 'CPLD는 EEPROM/Flash 비휘발성 곱 항 소자로 전원 즉시 동작하고 핀 간 지연이 거의 고정입니다. LUT와 SRAM으로 만들어져 전원을 끄면 설정을 잃고 부팅용 Flash가 필요한 쪽은 SRAM형 FPGA입니다. 처음 두 선택지는 구조를 맞바꿨고, 세 번째는 SRAM형 FPGA의 휘발성을 CPLD까지 확대해 잘못 말했습니다.',
      },
    },
    {
      question: {
        zh: '用 2 输入 LUT 实现异或函数 $F = A \\oplus B$。若以 $(A,B)$ 为地址、按 $00,01,10,11$ 的顺序存放 $M_0,M_1,M_2,M_3$，四个 SRAM 位应写成什么？',
        en: 'A 2-input LUT implements the XOR function $F = A \\oplus B$. Addressing it with $(A,B)$ and storing $M_0,M_1,M_2,M_3$ in the order $00,01,10,11$, what four SRAM bits should be written?',
        ja: '2 入力 LUT で排他的論理和 $F = A \\oplus B$ を実現します。$(A,B)$ をアドレスとして $00,01,10,11$ の順に $M_0,M_1,M_2,M_3$ を格納するとき、4 つの SRAM ビットはどれですか？',
        ko: '2입력 LUT로 배타적 논리합 $F = A \\oplus B$를 구현합니다. $(A,B)$를 주소로 삼아 $00,01,10,11$ 순서로 $M_0,M_1,M_2,M_3$을 저장할 때, 네 SRAM 비트는 무엇이어야 할까요?',
      },
      options: {
        zh: ['0, 1, 1, 0', '1, 1, 0, 0', '0, 0, 1, 1', '1, 0, 0, 1'],
        en: ['0, 1, 1, 0', '1, 1, 0, 0', '0, 0, 1, 1', '1, 0, 0, 1'],
        ja: ['0, 1, 1, 0', '1, 1, 0, 0', '0, 0, 1, 1', '1, 0, 0, 1'],
        ko: ['0, 1, 1, 0', '1, 1, 0, 0', '0, 0, 1, 1', '1, 0, 0, 1'],
      },
      answer: 0,
      explain: {
        zh: '异或“输入不同时为 1”：$00\\to0$、$01\\to1$、$10\\to1$、$11\\to0$，所以 $M_0\\ldots M_3 = 0,1,1,0$（$T_3T_2T_1T_0=0110$）。$1,0,0,1$ 是同或（XNOR）的真值表，另外两项是“与/或”型结果，不是异或。',
        en: 'XOR is 1 when the inputs differ: $00\\to0$, $01\\to1$, $10\\to1$, $11\\to0$, so $M_0\\ldots M_3 = 0,1,1,0$ ($T_3T_2T_1T_0=0110$). The pattern $1,0,0,1$ is XNOR, while the other two are AND/OR-type patterns, not XOR.',
        ja: 'XOR は入力が異なるとき 1 なので、$00\\to0$、$01\\to1$、$10\\to1$、$11\\to0$ となり、$M_0\\ldots M_3 = 0,1,1,0$（$T_3T_2T_1T_0=0110$）です。$1,0,0,1$ は XNOR の真理値表で、残り 2 つは AND や OR 型の並びであり XOR ではありません。',
        ko: 'XOR는 입력이 다를 때 1이므로 $00\\to0$, $01\\to1$, $10\\to1$, $11\\to0$이고 따라서 $M_0\\ldots M_3 = 0,1,1,0$($T_3T_2T_1T_0=0110$)입니다. $1,0,0,1$은 XNOR의 진리표이고, 나머지 둘은 AND/OR형 배열이라 XOR가 아닙니다.',
      },
    },
  ],
  related: ['memory', 'd-flipflop', 'nand-gate', 'decoder-74hc138', 'mux-74hc151'],
  lab: { engine: 'lut' },
  model3d: { kind: 'module', label: 'FPGA / CPLD', bodyColor: '#17324d', accent: '#22b8a6', pins: 8 },
  sources: [
    '数字电子技术 · 第8章 可编程逻辑器件（8.1 复杂可编程逻辑器件 CPLD 简介）',
    '数字电子技术 · 第8章 可编程逻辑器件（8.2 现场可编程门阵列 FPGA 与 LUT 原理）',
    '数字电子技术 · 第8章 可编程逻辑器件（8.3 可编程逻辑器件开发过程简介）',
    '数字电子技术 · 第7章 半导体存储器（ROM 作为查找表）',
    '核心讲义 · 数电 六、半导体存储器与 A/D、D/A 转换（PLD/CPLD/FPGA 要点）',
  ],
};

export default pld;
