import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-8',
  focus: loc(
    '从与-或阵列走向可配置硬件：辨析 CPLD 的逻辑块/宏单元/互连与 FPGA 的 LUT+触发器+可编程互连，并掌握从设计输入到编程下载的完整开发流程。',
    'Move from AND–OR arrays to configurable hardware: distinguish CPLD logic blocks, macrocells, and interconnect from FPGA LUTs, flip-flops, and programmable routing, and master the flow from design entry to programming.',
    'AND-OR アレイから構成可能ハードウェアへ：CPLD の論理ブロック・マクロセル・相互配線と、FPGA の LUT＋フリップフロップ＋プログラマブル配線を区別し、設計入力から書込みまでの開発手順を習得します。',
    'AND-OR 배열에서 구성 가능 하드웨어로: CPLD의 논리 블록·매크로셀·상호 배선과 FPGA의 LUT+플립플롭+프로그래머블 배선을 구분하고, 설계 입력부터 프로그래밍 다운로드까지 개발 흐름을 익힙니다.',
  ),
  outline: [
    {
      num: '8.1.1',
      title: loc('CPLD 的逻辑块与宏单元', 'CPLD logic blocks and macrocells', 'CPLD の論理ブロックとマクロセル', 'CPLD 논리 블록과 매크로셀'),
      points: locList(
        ['CPLD 内部含多个逻辑块，每个逻辑块相当于一个 GAL；与 PAL/GAL 相比集成度更高，有更多输入、乘积项和宏单元', '通用逻辑块结构：内部可编程 PI 连线区 → 可编程乘积项阵列 → 乘积项分配 → 宏单元 → I/O 单元', '与 GAL 乘积项固定对应一个宏单元不同，CPLD 逻辑块中的乘积项可编程分配到不同宏单元，灵活性更高', '宏单元与 GAL 的 OLMC 类似，可配置组合/时序输出'],
        ['A CPLD contains multiple logic blocks, each equivalent to a GAL; compared with PAL/GAL it has higher density and more inputs, product terms, and macrocells', 'Generic logic block: programmable internal PI interconnect → programmable product-term array → product-term allocation → macrocells → I/O blocks', 'Unlike GAL where each macrocell has fixed product terms, CPLD product terms can be programmably allocated to different macrocells', 'Macrocells resemble GAL OLMCs and can be configured for combinational or registered outputs'],
        ['CPLD 内部に複数の論理ブロックがあり、各ブロックは 1 個の GAL に相当。PAL/GAL より高集積で入力・積項・マクロセルが多い', '汎用論理ブロック：内部プログラマブル PI 配線領域 → プログラマブル積項アレイ → 積項分配 → マクロセル → I/O セル', 'GAL では積項がマクロセルに固定対応するのに対し、CPLD では積項を異なるマクロセルへプログラマブルに分配でき柔軟性が高い', 'マクロセルは GAL の OLMC に似ており、組合せ／順序出力に設定可能'],
        ['CPLD 내부에는 여러 논리 블록이 있고 각 블록은 GAL 하나에 해당; PAL/GAL보다 고집적, 입력·곱항·매크로셀 많음', '일반 논리 블록 구조: 내부 프로그래머블 PI 배선 영역 → 프로그래머블 곱항 배열 → 곱항 할당 → 매크로셀 → I/O 블록', 'GAL은 곱항이 매크로셀에 고정 대응하지만 CPLD는 곱항을 다른 매크로셀에 프로그래머블하게 할당해 유연성이 높음', '매크로셀은 GAL의 OLMC와 유사하며 조합/순서 출력으로 설정 가능'],
      ),
    },
    {
      num: '8.1.2',
      title: loc('可编程内部连线与 I/O 单元', 'Programmable interconnect and I/O blocks', 'プログラマブル内部配線と I/O セル', '프로그래머블 내부 배선과 I/O 블록'),
      points: locList(
        ['可编程内部连线实现逻辑块之间、逻辑块与 I/O 之间以及全局信号到逻辑块/I/O 的连接', '连线区交叉点的可编程连接一般由 E²CMOS 管实现：编程为导通则横线与纵线连通，截止则不通', 'I/O 单元是封装引脚与内部逻辑的接口，每个 I/O 对应一个引脚；通过编程可定义为输入、输出或双向', 'I/O 单元含输入/输出缓冲、可编程上拉、可编程接地、摆率控制与 OE 使能；OE=1 时引脚为输出'],
        ['Programmable interconnect links logic blocks to each other, to I/O blocks, and distributes global signals', 'Crosspoint programmable connections use E²CMOS transistors: programmed on connects row and column lines, off leaves them open', 'An I/O block interfaces a package pin to internal logic, one per pin; programming selects input, output, or bidirectional mode', 'I/O blocks include input/output buffers, programmable pull-up/ground, slew-rate control, and OE; OE=1 makes the pin an output'],
        ['プログラマブル内部配線は論理ブロック間、論理ブロックと I/O 間、グローバル信号の接続を担う', '配線領域の交点は E²CMOS 管で接続を設定：オンで横線と縦線が導通、オフで非接続', 'I/O セルはパッケージ端子と内部論理のインタフェースで 1 セルが 1 端子に対応。プログラミングで入力・出力・双方向を定義', 'I/O セルは入力／出力バッファ、プログラマブルプルアップ・プルダウン、スルーレート制御、OE を備え、OE=1 で出力'],
        ['프로그래머블 내부 배선은 논리 블록 간, 논리 블록과 I/O 간, 전역 신호 연결을 담당', '배선 영역 교차점은 E²CMOS 트랜지스터로 연결 설정: 온이면 행·열 선 연결, 오프면 단절', 'I/O 블록은 패키지 핀과 내부 논리의 인터페이스로 1블록이 1핀에 대응; 프로그래밍으로 입력·출력·양방향 정의', 'I/O 블록은 입력/출력 버퍼, 프로그래머블 풀업/풀다운, 슬루율 제어, OE를 포함; OE=1이면 출력'],
      ),
    },
    {
      num: '8.2.1',
      title: loc('FPGA 的查找表原理与扩展', 'FPGA lookup-table principle and expansion', 'FPGA のルックアップテーブル原理と拡張', 'FPGA 룩업 테이블 원리와 확장'),
      points: locList(
        ['CPLD 用可编程“与-或”阵列实现逻辑函数，编程基于 E²PROM 或快闪存储器；FPGA 用查找表 LUT 实现逻辑函数，编程基于 SRAM', 'LUT 是 FPGA 实现逻辑函数的基本单元；2 输入 LUT 由 4 个 SRAM 存储单元和 4 选 1 数据选择器组成，可实现任意 2 变量函数', '以真值表为例：L 在 AB=00,01,10,11 时为 1,0,1,1，则写入 M0=1, M1=0, M2=1, M3=1，输入 AB 作地址选通对应位', '目前 FPGA 中 LUT 多为 4~5 输入、1 输出；变量数超过 LUT 输入数时需多 LUT 扩展。例：F=AB+B̄C=F1+F2，用两个 2 输入 LUT 分别算 F1、F2，再经或门得 F', '在 LUT 基础上增加触发器即可实现时序电路'],
        ['CPLD implements logic with programmable AND–OR arrays programmed by E²PROM or Flash; FPGA implements logic with LUTs configured by SRAM', 'The LUT is the basic FPGA logic element; a 2-input LUT has four SRAM cells and a 4-to-1 mux and realizes any 2-variable function', 'Example: truth table 1,0,1,1 for AB=00,01,10,11 is stored as M0=1, M1=0, M2=1, M3=1; inputs AB select the addressed bit', 'Typical FPGA LUTs have 4–5 inputs and 1 output; wider functions need expansion. Example: F=AB+B̄C=F1+F2 uses two 2-input LUTs for F1 and F2, then an OR gate', 'Adding flip-flops after the LUT realizes sequential logic'],
        ['CPLD はプログラマブル AND-OR アレイで論理を実現し、E²PROM やフラッシュでプログラミング。FPGA は LUT で論理を実現し、SRAM で構成', 'LUT は FPGA の基本論理素子。2 入力 LUT は 4 個の SRAM セルと 4 選 1 データセレクタから成り、任意の 2 変数関数を実現', '例：AB=00,01,10,11 に対する L の真理値 1,0,1,1 を M0=1、M1=0、M2=1、M3=1 と書き込み、AB をアドレスとして選択', '現在の FPGA の LUT は 4~5 入力 1 出力が主流。変数が入力を超える場合は複数 LUT に拡張。例：F=AB+B̄C=F1+F2 を 2 個の 2 入力 LUT と OR ゲートで実現', 'LUT の後にフリップフロップを付ければ順序回路を実現できる'],
        ['CPLD는 프로그래머블 AND-OR 배열로 논리를 구현하며 E²PROM/플래시로 프로그래밍; FPGA는 LUT로 논리를 구현하며 SRAM으로 구성', 'LUT는 FPGA 기본 논리 소자; 2입력 LUT는 SRAM 셀 4개와 4선–1선 MUX로 구성되어 임의 2변수 함수 구현', '예: AB=00,01,10,11에 대한 L의 진리표 1,0,1,1을 M0=1, M1=0, M2=1, M3=1로 저장; 입력 AB를 주소로 해당 비트 선택', '현재 FPGA LUT는 보통 4~5입력 1출력; 변수 수가 입력 수를 넘으면 여러 LUT로 확장. 예: F=AB+B̄C=F1+F2를 2입력 LUT 2개와 OR 게이트로 구현', 'LUT 뒤에 플립플롭을 추가하면 순서 회로 구현 가능'],
      ),
    },
    {
      num: '8.2.2',
      title: loc('FPGA 结构、逻辑块与互连', 'FPGA architecture, logic blocks, and routing', 'FPGA の構成・論理ブロック・配線', 'FPGA 구조, 논리 블록, 배선'),
      points: locList(
        ['FPGA 包括可编程逻辑块、可编程互联开关和可编程 I/O 模块', '可编程逻辑块：4 输入 LUT + 可编程数据选择器 + D 触发器（及进位/控制逻辑），可配置为组合输出或寄存器输出', '例：用逻辑块实现 2 位二进制计数器，D1=Q1⊕Q0，D0=Q̄0，两个 LUT 输出接两个 D 触发器并共用时钟', '可编程 I/O 块：输入/输出/双向可编程，含触发器、可编程输出缓冲、可编程输入缓冲、上拉/下拉与延时电路', '可编程连线资源由纵横交叉开关与 6 路互联开关等可编程开关构成，实现逻辑块之间、逻辑块与互连及 I/O 的连接'],
        ['An FPGA contains programmable logic blocks, programmable interconnect switches, and programmable I/O blocks', 'Logic block: 4-input LUT + programmable data mux + D flip-flop (plus carry/control), configurable for combinational or registered output', 'Example: a 2-bit binary counter in logic blocks uses D1=Q1⊕Q0, D0=Q̄0; two LUT outputs feed two D flip-flops with a common clock', 'Programmable I/O block: input/output/bidirectional selection, flip-flops, programmable output and input buffers, pull-up/down, and delay circuits', 'Programmable routing uses crossbar/switch-matrix and 6-way interconnect switches to join logic blocks, routing tracks, and I/O'],
        ['FPGA はプログラマブル論理ブロック、プログラマブル配線スイッチ、プログラマブル I/O ブロックから成る', '論理ブロック：4 入力 LUT＋プログラマブルデータセレクタ＋D フリップフロップ（桁上げ・制御付き）。組合せ出力／レジスタ出力を設定可能', '例：論理ブロックで 2 ビットバイナリカウンタを構成。D1=Q1⊕Q0、D0=Q̄0。2 個の LUT 出力を 2 個の D フリップフロップへ入れ共通クロック', 'プログラマブル I/O ブロック：入力・出力・双方向を設定可能。フリップフロップ、出力／入力バッファ、プルアップ・プルダウン、遅延回路を備える', '配線資源は縦横クロスバーと 6 路相互接続スイッチなどのプログラマブルスイッチで、論理ブロック間・配線・I/O を接続'],
        ['FPGA는 프로그래머블 논리 블록, 프로그래머블 배선 스위치, 프로그래머블 I/O 블록으로 구성', '논리 블록: 4입력 LUT + 프로그래머블 데이터 MUX + D 플립플롭(캐리/제어 포함), 조합 출력 또는 레지스터 출력으로 설정', '예: 논리 블록으로 2비트 2진 카운터 구현, D1=Q1⊕Q0, D0=Q̄0; LUT 2개 출력을 D 플립플롭 2개에 연결하고 공통 클록 사용', '프로그래머블 I/O 블록: 입력/출력/양방향 설정, 플립플롭, 출력/입력 버퍼, 풀업/풀다운, 지연 회로 포함', '배선 자원은 종횡 크로스바와 6로 상호 연결 스위치 등 프로그래머블 스위치로 논리 블록·배선·I/O 연결'],
      ),
    },
    {
      num: '8.3',
      title: loc('可编程逻辑器件的开发过程', 'PLD development flow', 'プログラマブル論理デバイスの開発手順', '프로그래머블 논리 소자 개발 흐름'),
      points: locList(
        ['一般流程：逻辑设计 → 设计输入（原理图或 HDL）→ 逻辑综合（检查、化简、优化）→ 功能仿真 → 适配（针对具体芯片布局布线、生成编程数据）→ 定时仿真（含延时）→ 编程下载', '功能仿真只验证逻辑功能；定时仿真包含布局布线延时信息，验证时序；不满足要求需返回修改设计', 'CPLD 采用 CMOS E²PROM 工艺，编程后掉电逻辑不消失，并可在系统编程（ISP）', 'FPGA 的 LUT 由 SRAM 构成，掉电后配置丢失，需外部 PROM 保存编程数据，每次通电自动装载到 FPGA', '编程条件：微机、CPLD/FPGA 编程软件、专用编程电缆（并口或 USB 下载板）'],
        ['General flow: logic design → design entry (schematic or HDL) → logic synthesis (check, simplify, optimize) → functional simulation → fitting (place-and-route for the target chip, generate programming data) → timing simulation (with delays) → programming/download', 'Functional simulation checks logic only; timing simulation includes place-and-route delays; failures require another design iteration', 'CPLD uses CMOS E²PROM technology, retains logic after power-off, and supports in-system programming (ISP)', 'FPGA LUTs use SRAM, so configuration is lost at power-off; an external PROM stores the data and loads the FPGA automatically at every power-up', 'Programming setup: PC, programming software, and a dedicated programming cable (parallel port or USB download board)'],
        ['一般的な流れ：論理設計 → 設計入力（回路図または HDL）→ 論理合成（検査・簡約・最適化）→ 機能シミュレーション → 適合（対象チップ向け配置配線・プログラミングデータ生成）→ タイミングシミュレーション（遅延含む）→ 書込み（ダウンロード）', '機能シミュレーションは論理のみ検証。タイミングシミュレーションは配置配線の遅延情報を含みタイミングを検証し、不合格なら設計へ戻る', 'CPLD は CMOS E²PROM プロセスで、書込み後も電源断で論理が消えず、インシステムプログラミング（ISP）が可能', 'FPGA の LUT は SRAM 構成のため電源断で設定が消失。外部 PROM に保存し、電源投入ごとに自動ロードする', '書込み条件：パソコン、プログラミングソフト、専用プログラミングケーブル（パラレルまたは USB ダウンロード基板）'],
        ['일반 흐름: 논리 설계 → 설계 입력(회로도 또는 HDL) → 논리 합성(검사·간소화·최적화) → 기능 시뮬레이션 → 피팅(대상 칩에 맞춘 배치 배선, 프로그래밍 데이터 생성) → 타이밍 시뮬레이션(지연 포함) → 프로그래밍 다운로드', '기능 시뮬레이션은 논리만 검증; 타이밍 시뮬레이션은 배치 배선 지연 정보를 포함해 타이밍 검증, 불합격 시 설계로 회귀', 'CPLD는 CMOS E²PROM 공정이라 프로그래밍 후 전원이 꺼져도 논리 유지, 시스템 내 프로그래밍(ISP) 가능', 'FPGA LUT는 SRAM 구성이라 전원 차단 시 구성 소실; 외부 PROM에 저장하고 전원 투입 시마다 자동 로드', '프로그래밍 조건: PC, 프로그래밍 소프트웨어, 전용 프로그래밍 케이블(병렬 포트 또는 USB 다운로드 보드)'],
      ),
    },
  ],
  figures: [
    {
      id: 'd8-cpld',
      title: loc('CPLD 内部结构：逻辑块、连线矩阵与 I/O', 'CPLD architecture: logic blocks, interconnect matrix, I/O', 'CPLD の構成：論理ブロック・配線マトリクス・I/O', 'CPLD 구조: 논리 블록, 배선 행렬, I/O'),
      tag: 'block',
      points: locList(
        ['CPLD 内部含多个逻辑块，每个逻辑块相当于一个 GAL，通过可编程内部连线矩阵交换信息并连接 I/O 单元', '逻辑块内部：可编程与阵列 → 乘积项分配 → 宏单元；乘积项可编程分配到不同宏单元', '可编程内部连线由 E²CMOS 开关实现，交叉点编程导通即把横线与纵线相连', 'I/O 单元对应封装引脚，可编程为输入、输出或双向；配置数据存于 E²PROM，掉电不丢失'],
        ['A CPLD has multiple logic blocks, each equivalent to a GAL, communicating through a programmable interconnect matrix and I/O blocks', 'Inside a logic block: programmable AND array → product-term allocation → macrocells; product terms are allocated to macrocells programmably', 'Programmable interconnect uses E²CMOS switches; a programmed-on crosspoint connects the row and column lines', 'I/O blocks map to package pins and can be input, output, or bidirectional; configuration is held in E²PROM and survives power-off'],
        ['CPLD は複数の論理ブロック（各ブロックは GAL 相当）を持ち、プログラマブル内部配線マトリクスで相互接続し I/O セルへ接続', '論理ブロック内部：プログラマブル AND アレイ → 積項分配 → マクロセル。積項を異なるマクロセルへプログラマブルに分配', 'プログラマブル内部配線は E²CMOS スイッチで実現。交点をオンにすると横線と縦線が接続', 'I/O セルはパッケージ端子に対応し、入力・出力・双方向を設定可能。構成データは E²PROM に保持され電源断でも消えない'],
        ['CPLD 내부에는 GAL에 해당하는 논리 블록이 여러 개 있고, 프로그래머블 내부 배선 행렬로 연결되며 I/O 블록과 연결', '논리 블록 내부: 프로그래머블 AND 배열 → 곱항 할당 → 매크로셀; 곱항을 다른 매크로셀에 프로그래머블하게 할당', '프로그래머블 내부 배선은 E²CMOS 스위치로 구현; 교차점을 온으로 프로그래밍하면 행선과 열선 연결', 'I/O 블록은 패키지 핀에 대응하며 입력·출력·양방향으로 프로그래밍; 구성 데이터는 E²PROM에 저장되어 전원 차단 후에도 유지'],
      ),
      formulas: [
        formula(String.raw`\text{Logic Block}\approx\text{GAL}\quad(\text{AND 阵列}+\text{乘积项分配}+\text{宏单元})`, 'CPLD 逻辑块组成', 'CPLD logic block composition', 'CPLD 論理ブロックの構成', 'CPLD 논리 블록 구성'),
      ],
    },
    {
      id: 'd8-fpga',
      title: loc('FPGA 查找表、逻辑块与互连', 'FPGA LUTs, logic blocks, and interconnect', 'FPGA の LUT・論理ブロック・配線', 'FPGA LUT, 논리 블록, 배선'),
      tag: 'block',
      points: locList(
        ['2 输入 LUT：4 个 SRAM 单元 M0~M3 存真值表，输入 A、B 作 S1S0 地址，经 4 选 1 选择器输出 Y=LUT[S1S0]', '例：L（AB=00,01,10,11）=1,0,1,1 → 写入 M0=1, M1=0, M2=1, M3=1；k 输入 LUT 需存 2^k bit（k=4 时 16 bit）', 'LUT 扩展：F=AB+B̄C=F1+F2，两个 2 输入 LUT 分别输出 F1、F2，经或门合并得到 F', 'FPGA 逻辑块 = 4 输入 LUT + 可编程数据选择器 + D 触发器，可选组合直通或寄存输出；LUT 后加触发器即实现时序电路', 'FPGA 由可编程逻辑块、可编程互联开关和可编程 I/O 块组成；例：2 位二进制计数器 D1=Q1⊕Q0，D0=Q̄0，用两个 LUT 加两个 D 触发器实现'],
        ['2-input LUT: four SRAM cells M0–M3 hold the truth table; inputs A, B address S1S0 and a 4-to-1 mux outputs Y=LUT[S1S0]', 'Example: L(AB=00,01,10,11)=1,0,1,1 → M0=1, M1=0, M2=1, M3=1; a k-input LUT stores 2^k bits (k=4 → 16 bits)', 'LUT expansion: F=AB+B̄C=F1+F2; two 2-input LUTs compute F1 and F2 and an OR gate combines them', 'FPGA logic block = 4-input LUT + programmable data mux + D flip-flop, selecting combinational or registered output; adding flip-flops after LUTs gives sequential logic', 'FPGA: programmable logic blocks, programmable interconnect switches, and programmable I/O blocks; example: 2-bit counter D1=Q1⊕Q0, D0=Q̄0 with two LUTs and two D flip-flops'],
        ['2 入力 LUT：4 個の SRAM セル M0~M3 に真理値表を記憶し、入力 A・B を S1S0 アドレスとして 4 選 1 セレクタが Y=LUT[S1S0] を出力', '例：L（AB=00,01,10,11）=1,0,1,1 → M0=1、M1=0、M2=1、M3=1 に書込み。k 入力 LUT は 2^k ビット（k=4 で 16 ビット）', 'LUT 拡張：F=AB+B̄C=F1+F2。2 個の 2 入力 LUT が F1、F2 を出力し OR ゲートで合成', 'FPGA 論理ブロック＝4 入力 LUT＋プログラマブルデータセレクタ＋D フリップフロップ。組合せ直通かレジスタ出力を選択。LUT の後にフリップフロップで順序回路', 'FPGA はプログラマブル論理ブロック、プログラマブル配線スイッチ、プログラマブル I/O ブロックから成る。2 ビットバイナリカウンタ：D1=Q1⊕Q0、D0=Q̄0 を 2 個の LUT と 2 個の D フリップフロップで実現'],
        ['2입력 LUT: SRAM 셀 M0~M3 4개에 진리표 저장, 입력 A·B를 S1S0 주소로 4선–1선 선택기가 Y=LUT[S1S0] 출력', '예: L(AB=00,01,10,11)=1,0,1,1 → M0=1, M1=0, M2=1, M3=1; k입력 LUT는 2^k비트 저장(k=4이면 16비트)', 'LUT 확장: F=AB+B̄C=F1+F2; 2입력 LUT 2개가 F1, F2를 출력하고 OR 게이트로 합성', 'FPGA 논리 블록 = 4입력 LUT + 프로그래머블 데이터 MUX + D 플립플롭; 조합 직통 또는 레지스터 출력 선택, LUT 뒤에 플립플롭으로 순서 회로 구현', 'FPGA는 프로그래머블 논리 블록, 프로그래머블 배선 스위치, 프로그래머블 I/O 블록으로 구성; 2비트 2진 카운터 D1=Q1⊕Q0, D0=Q̄0을 LUT 2개와 D 플립플롭 2개로 구현'],
      ),
      formulas: [
        formula(String.raw`Y=\mathrm{LUT}\left[\sum_{i=0}^{k-1}I_i2^i\right],\qquad N_{\text{LUT}}=2^k\ \text{bit}`, 'k 输入 LUT 的输出与配置位数', 'Output and configuration bits of a k-input LUT', 'k 入力 LUT の出力と構成ビット数', 'k입력 LUT 출력과 구성 비트 수'),
        formula(String.raw`F=AB+\overline{B}C=F_1+F_2,\quad F_1=AB,\ F_2=\overline{B}C`, '用两个 2 输入 LUT 扩展为 3 变量函数', '3-variable function with two 2-input LUTs', '2 個の 2 入力 LUT による 3 変数関数', '2입력 LUT 2개로 3변수 함수 구현'),
        formula(String.raw`D_1=Q_1\oplus Q_0,\qquad D_0=\overline{Q_0}`, '2 位二进制计数器次态', 'Next state of a 2-bit binary counter', '2 ビットバイナリカウンタの次状態', '2비트 2진 카운터 다음 상태'),
      ],
    },
    {
      id: 'd8-flow',
      title: loc('可编程逻辑器件开发流程与配置方式', 'PLD development flow and configuration', 'プログラマブル論理デバイスの開発手順と構成方式', '프로그래머블 논리 소자 개발 흐름과 구성 방식'),
      tag: 'block',
      points: locList(
        ['开发流程：逻辑设计 → 设计输入（原理图/HDL）→ 逻辑综合 → 功能仿真 → 适配（布局布线、生成编程数据）→ 定时仿真 → 编程下载', '功能仿真不包含延时，只验证逻辑功能；定时仿真包含布局布线延时信息，用于验证时序', '不满足要求时返回修改设计（修改原理图或 HDL），重新综合、适配与仿真', 'CPLD：CMOS E²PROM 工艺，掉电逻辑不消失，可在系统编程（ISP）', 'FPGA：配置存于 SRAM，掉电后逻辑消失；需外部 PROM 保存编程数据，每次通电自动装载；编程需微机、编程软件与专用下载电缆'],
        ['Flow: logic design → design entry (schematic/HDL) → logic synthesis → functional simulation → fitting (place-and-route, generate programming data) → timing simulation → programming/download', 'Functional simulation has no delays and checks logic only; timing simulation includes place-and-route delays and verifies timing', 'If requirements are not met, modify the design (schematic or HDL) and repeat synthesis, fitting, and simulation', 'CPLD: CMOS E²PROM technology, logic remains without power, supports in-system programming (ISP)', 'FPGA: configuration is held in SRAM and lost at power-off; an external PROM stores the data and reloads it at every power-up; programming needs a PC, software, and a dedicated cable'],
        ['開発手順：論理設計 → 設計入力（回路図／HDL）→ 論理合成 → 機能シミュレーション → 適合（配置配線・プログラミングデータ生成）→ タイミングシミュレーション → 書込み（ダウンロード）', '機能シミュレーションは遅延なしで論理機能のみ検証。タイミングシミュレーションは配置配線遅延を含めてタイミングを検証', '要件を満たさない場合は設計（回路図または HDL）を修正し、合成・適合・シミュレーションを繰り返す', 'CPLD：CMOS E²PROM プロセスで電源断でも論理が消えず、インシステムプログラミング（ISP）が可能', 'FPGA：構成は SRAM に保持され電源断で消失。外部 PROM に保存し電源投入ごとに自動ロード。書込みにはパソコン・ソフト・専用ケーブルが必要'],
        ['개발 흐름: 논리 설계 → 설계 입력(회로도/HDL) → 논리 합성 → 기능 시뮬레이션 → 피팅(배치 배선, 프로그래밍 데이터 생성) → 타이밍 시뮬레이션 → 프로그래밍 다운로드', '기능 시뮬레이션은 지연 없이 논리 기능만 검증; 타이밍 시뮬레이션은 배치 배선 지연을 포함해 타이밍 검증', '요구를 만족하지 못하면 설계(회로도 또는 HDL)를 수정하고 합성·피팅·시뮬레이션을 반복', 'CPLD: CMOS E²PROM 공정으로 전원 차단 후에도 논리 유지, 시스템 내 프로그래밍(ISP) 가능', 'FPGA: 구성이 SRAM에 저장되어 전원 차단 시 소실; 외부 PROM에 저장하고 전원 투입 시마다 자동 로드; 프로그래밍에는 PC·소프트웨어·전용 케이블 필요'],
      ),
      formulas: [
        formula(String.raw`\text{CPLD}:\ \text{E}^2\text{PROM}\ (\text{非易失，ISP})`, 'CPLD 配置存储', 'CPLD configuration storage', 'CPLD の構成記憶', 'CPLD 구성 저장'),
        formula(String.raw`\text{FPGA}:\ \text{SRAM}\ (\text{掉电丢失，外接 PROM 上电装载})`, 'FPGA 配置存储', 'FPGA configuration storage', 'FPGA の構成記憶', 'FPGA 구성 저장'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`N_{\text{LUT}}=2^k\ \text{bit}\quad(k=4:\ 16\ \text{bit})`, 'k 输入查找表的配置存储位数', 'Configuration bits in a k-input LUT', 'k 入力 LUT の構成ビット数', 'k입력 LUT 구성 비트 수'),
    formula(String.raw`Y=f(I_{k-1},\dots,I_0)=\mathrm{LUT}\left[\sum_{i=0}^{k-1}I_i2^i\right]`, '用 LUT 实现 k 变量逻辑函数', 'Implementing a k-variable function with a LUT', 'LUT による k 変数論理関数の実現', 'LUT로 k변수 논리 함수 구현'),
    formula(String.raw`F=AB+\overline{B}C=F_1+F_2,\quad F_1=AB,\ F_2=\overline{B}C`, '用两个 2 输入 LUT 和一个或门实现 3 变量函数', '3-variable function with two 2-input LUTs and an OR gate', '2 個の 2 入力 LUT と OR ゲートによる 3 変数関数', '2입력 LUT 2개와 OR 게이트로 3변수 함수 구현'),
    formula(String.raw`D_1=Q_1\oplus Q_0,\qquad D_0=\overline{Q_0}`, 'FPGA 逻辑块实现 2 位二进制计数器', '2-bit binary counter in FPGA logic blocks', 'FPGA 論理ブロックによる 2 ビットバイナリカウンタ', 'FPGA 논리 블록으로 2비트 2진 카운터'),
  ],
  examples: [
    {
      title: loc('用 2 输入 LUT 实现逻辑函数并扩展变量', 'Implement logic functions with 2-input LUTs and expand variables', '2 入力 LUT による論理関数の実装と変数拡張', '2입력 LUT로 논리 함수 구현과 변수 확장'),
      problem: loc(
        '（1）2 输入 LUT 实现 L，其真值表为 AB=00→1，01→0，10→1，11→1，求各 SRAM 单元内容。（2）用 2 输入 LUT 实现 F=AB+B̄C，画出连接并说明需几个 LUT。',
        '(1) A 2-input LUT implements L with truth table AB=00→1, 01→0, 10→1, 11→1. Find the SRAM cell contents. (2) Implement F=AB+B̄C with 2-input LUTs; show the connection and number of LUTs.',
        '（1）2 入力 LUT で L（AB=00→1、01→0、10→1、11→1）を実現するときの各 SRAM セルの内容を求めよ。（2）F=AB+B̄C を 2 入力 LUT で実現し、接続と LUT 数を示せ。',
        '(1) 2입력 LUT로 L(AB=00→1, 01→0, 10→1, 11→1)을 구현할 때 각 SRAM 셀 내용을 구하라. (2) F=AB+B̄C를 2입력 LUT로 구현하고 연결과 LUT 수를 설명하라.',
      ),
      steps: [
        {
          text: loc('2 输入 LUT 有 4 个 SRAM 单元，地址 A、B 对应 M0（00）、M1（01）、M2（10）、M3（11），把函数值依次写入。', 'A 2-input LUT has four SRAM cells; addresses A,B select M0 (00), M1 (01), M2 (10), M3 (11), storing the function values.', '2 入力 LUT は 4 個の SRAM セルを持ち、アドレス A・B が M0（00）、M1（01）、M2（10）、M3（11）を選ぶので関数値を書込む。', '2입력 LUT는 SRAM 셀 4개; 주소 A, B가 M0(00), M1(01), M2(10), M3(11)을 선택하므로 함수값을 저장.'),
          tex: String.raw`M_0=1,\quad M_1=0,\quad M_2=1,\quad M_3=1\qquad(L=1,0,1,1)`,
        },
        {
          text: loc('扩展：F=AB+B̄C=F1+F2，需要 2 个 2 输入 LUT 分别算 F1=AB 与 F2=B̄C，再用一个或门合并。', 'Expansion: F=AB+B̄C=F1+F2 needs two 2-input LUTs for F1=AB and F2=B̄C, followed by one OR gate.', '拡張：F=AB+B̄C=F1+F2 には F1=AB と F2=B̄C を計算する 2 個の 2 入力 LUT と 1 個の OR ゲートが必要。', '확장: F=AB+B̄C=F1+F2에는 F1=AB와 F2=B̄C를 계산하는 2입력 LUT 2개와 OR 게이트 1개가 필요.'),
          tex: String.raw`F=(AB)+(\overline{B}C)=F_1+F_2`,
        },
        {
          text: loc('若用 k 输入 LUT，则可直接实现任意 k 变量函数，配置位数 2^k；4 输入 LUT 需 16 bit。', 'A k-input LUT directly implements any k-variable function with 2^k configuration bits; a 4-input LUT needs 16 bits.', 'k 入力 LUT なら任意の k 変数関数を直接実現でき、構成ビット数は 2^k。4 入力 LUT は 16 ビット。', 'k입력 LUT면 임의 k변수 함수를 직접 구현하며 구성 비트는 2^k; 4입력 LUT는 16비트.'),
          tex: String.raw`N_{\text{LUT}}=2^k\quad(k=4\Rightarrow16\ \text{bit})`,
        },
      ],
      answerTex: String.raw`M_0M_1M_2M_3=1011;\quad F=AB+\overline{B}C\ \text{需 2 个 2 输入 LUT + 1 个或门}`,
    },
    {
      title: loc('开发流程排序与 CPLD/FPGA 配置差异', 'Order the development flow and compare CPLD/FPGA configuration', '開発手順の順序と CPLD/FPGA 構成の違い', '개발 흐름 순서와 CPLD/FPGA 구성 차이'),
      problem: loc(
        '（1）将可编程逻辑器件的开发步骤按顺序排列：适配、逻辑设计、编程下载、功能仿真、设计输入、定时仿真、逻辑综合。（2）说明 CPLD 与 FPGA 掉电后配置是否保留，以及 FPGA 为何需要外部 PROM。',
        '(1) Order the PLD development steps: fitting, logic design, programming/download, functional simulation, design entry, timing simulation, logic synthesis. (2) State whether CPLD and FPGA keep their configuration without power and why an FPGA needs an external PROM.',
        '（1）PLD 開発手順を順に並べよ：適合、論理設計、書込み、機能シミュレーション、設計入力、タイミングシミュレーション、論理合成。（2）CPLD と FPGA の電源断後の構成保持と、FPGA に外部 PROM が必要な理由を述べよ。',
        '(1) PLD 개발 단계를 순서대로 나열하라: 피팅, 논리 설계, 프로그래밍 다운로드, 기능 시뮬레이션, 설계 입력, 타이밍 시뮬레이션, 논리 합성. (2) CPLD와 FPGA의 전원 차단 후 구성 유지 여부와 FPGA에 외부 PROM이 필요한 이유를 설명하라.',
      ),
      steps: [
        {
          text: loc('按开发流程排序，功能仿真在适配前，定时仿真在适配后（含布局布线延时）。', 'The flow puts functional simulation before fitting and timing simulation after fitting (with place-and-route delays).', '手順では機能シミュレーションが適合の前、タイミングシミュレーションが適合の後（配置配線遅延を含む）。', '흐름에서 기능 시뮬레이션은 피팅 전, 타이밍 시뮬레이션은 피팅 후(배치 배선 지연 포함).'),
          tex: String.raw`\text{逻辑设计}\to\text{设计输入}\to\text{逻辑综合}\to\text{功能仿真}\to\text{适配}\to\text{定时仿真}\to\text{编程下载}`,
        },
        {
          text: loc('CPLD 用 E²PROM，掉电后逻辑不消失且可 ISP；FPGA 用 SRAM 保存 LUT 配置，掉电丢失，需外部 PROM 每次上电自动装载。', 'CPLD uses E²PROM: logic survives power-off and supports ISP. FPGA stores LUT configuration in SRAM: it is lost at power-off, so an external PROM reloads it at every power-up.', 'CPLD は E²PROM で電源断後も論理が残り ISP 可能。FPGA は SRAM に LUT 構成を保持するため電源断で消失し、外部 PROM が電源投入ごとに自動ロードする。', 'CPLD는 E²PROM이라 전원 차단 후에도 논리 유지·ISP 가능; FPGA는 SRAM에 LUT 구성을 저장해 전원 차단 시 소실되므로 외부 PROM이 전원 투입 시마다 자동 로드.'),
          tex: String.raw`\text{CPLD}:\ \text{E}^2\text{PROM};\qquad \text{FPGA}:\ \text{SRAM}+\text{外部 PROM}`,
        },
      ],
      answerTex: String.raw`\text{逻辑设计}\to\text{设计输入}\to\text{逻辑综合}\to\text{功能仿真}\to\text{适配}\to\text{定时仿真}\to\text{编程下载}`,
    },
  ],
};

export default lecture;
