import type { ChapterLecture } from '../lectureTypes';
import { formula, loc, locList } from './util';

const lecture: ChapterLecture = {
  chapterId: 'digital-7',
  focus: loc(
    '用“字数 × 位数、地址线数、存储矩阵”理解半导体存储器：区分 ROM 家族与 SRAM/DRAM 单元，掌握 ROM 查表以及位扩展、字扩展和字位同时扩展。',
    'Understand semiconductor memory through words × bits, address lines, and storage arrays: distinguish the ROM family from SRAM/DRAM cells, and master ROM lookup tables plus bit, word, and combined capacity expansion.',
    '「語数×ビット数・アドレス線数・記憶マトリクス」で半導体メモリを理解し、ROM ファミリと SRAM／DRAM セルを区別しながら、ROM のルックアップテーブルとビット・語・同時拡張を修得します。',
    '“워드 수 × 비트 수, 주소선 수, 저장 행렬”로 반도체 메모리를 이해하고 ROM 계열과 SRAM/DRAM 셀을 구분하며, ROM 룩업 테이블과 비트·워드·동시 확장을 익힙니다.',
  ),
  outline: [
    {
      num: '7.1.1',
      title: loc('ROM 的基本结构与分类', 'Basic ROM structure and classification', 'ROM の基本構成と分類', 'ROM 기본 구조와 분류'),
      points: locList(
        ['ROM 正常工作时只能读出，断电后数据不丢失；由地址译码器、存储矩阵和输出控制电路组成', '按存储单元器件：二极管 ROM、三极管 ROM、MOS 管 ROM', '按写入方式：固定 ROM（掩膜）、PROM（一次性可编程）、EPROM（紫外线擦除）、E²PROM（电擦除）'],
        ['ROM is read-only during normal operation and retains data without power; it contains an address decoder, storage matrix, and output control', 'By cell device: diode ROM, BJT ROM, MOS ROM', 'By programming: mask ROM (fixed), PROM (one-time), EPROM (UV erase), E²PROM (electrical erase)'],
        ['ROM は通常読出し専用で電源断でもデータ保持。アドレス復号器・記憶マトリクス・出力制御回路から成る', '記憶素子による分類：ダイオード ROM、トランジスタ ROM、MOS ROM', '書込み方式による分類：固定 ROM（マスク）、PROM（1 回限り）、EPROM（紫外線消去）、E²PROM（電気消去）'],
        ['ROM은 정상 동작 시 읽기 전용이며 전원이 꺼져도 데이터 유지; 주소 디코더, 저장 행렬, 출력 제어 회로로 구성', '셀 소자별: 다이오드 ROM, 트랜지스터 ROM, MOS ROM', '기입 방식별: 고정 ROM(마스크), PROM(1회), EPROM(자외선 소거), E²PROM(전기 소거)'],
      ),
    },
    {
      num: '7.1.2',
      title: loc('二维译码与存储阵列', 'Two-dimensional decoding and storage array', '2 次元復号と記憶アレイ', '2차원 디코딩과 저장 배열'),
      points: locList(
        ['字：作为整体存取的一组数据；字长：一个字所含位数；字数=2^n（n 为地址线数）；容量=字数×位数', '二极管 ROM 4×4：字线 Y0~Y3 与位线 D3~D0 交叉，交点有二极管存 1、无二极管存 0；输出由 OE 控制', '例：地址 00→1011、01→1101、10→0100、11→1110；OE=1 时输出高阻', '二维译码 256×1：排成 16×16 矩阵，行译码器 4→16 选行，列译码器 16→1 选列；行取 A7~A4、列取 A3~A0', '256×1 MOS ROM：交点有 MOS 管存 0、无 MOS 管存 1（与二极管 ROM 相反）'],
        ['Word: a group of bits accessed together; word length: bits per word; words=2^n (n address lines); capacity=words×bits', '4×4 diode ROM: word lines Y0–Y3 cross bit lines D3–D0; a diode at a crosspoint stores 1, no diode stores 0; OE controls output', 'Example: addresses 00→1011, 01→1101, 10→0100, 11→1110; OE=1 gives high impedance', '2D decoding 256×1: 16×16 array; row decoder 4→16 selects a row, column decoder 16→1 selects a column; rows use A7–A4, columns A3–A0', '256×1 MOS ROM: a MOS transistor at a crosspoint stores 0, none stores 1 (opposite to diode ROM)'],
        ['語：まとめて存取するデータ群。語長：1 語のビット数。語数=2^n（n はアドレス線数）、容量=語数×ビット数', 'ダイオード ROM 4×4：語線 Y0~Y3 とビット線 D3~D0 の交点にダイオードがあれば 1、無ければ 0。OE で出力制御', '例：アドレス 00→1011、01→1101、10→0100、11→1110。OE=1 でハイインピーダンス', '2 次元復号 256×1：16×16 マトリクス。行復号器 4→16 で行選択、列復号器 16→1 で列選択。行に A7~A4、列に A3~A0', '256×1 MOS ROM：交点に MOS 管があれば 0、無ければ 1（ダイオード ROM と逆）'],
        ['워드: 함께 억세스하는 데이터 묶음; 워드 길이: 워드당 비트 수; 워드 수=2^n(n은 주소선 수), 용량=워드 수×비트 수', '다이오드 ROM 4×4: 워드선 Y0~Y3와 비트선 D3~D0 교차점에 다이오드가 있으면 1, 없으면 0; OE로 출력 제어', '예: 주소 00→1011, 01→1101, 10→0100, 11→1110; OE=1이면 고임피던스', '2차원 디코딩 256×1: 16×16 행렬; 행 디코더 4→16, 열 디코더 16→1; 행은 A7~A4, 열은 A3~A0', '256×1 MOS ROM: 교차점에 MOS 트랜지스터가 있으면 0, 없으면 1(다이오드 ROM과 반대)'],
      ),
    },
    {
      num: '7.1.3',
      title: loc('可编程 ROM 与 ROM 应用', 'Programmable ROM and ROM applications', 'プログラマブル ROM と ROM の応用', '프로그래머블 ROM과 ROM 응용'),
      points: locList(
        ['PROM：熔丝或 PN 结破坏实现一次性编程；EPROM：浮栅注入电荷使 MOS 管截止，紫外线擦除', 'E²PROM：Flotox 管隧道氧化层（约 80 Å）实现电擦除，可字节改写', 'EPROM 256×1：浮栅注电荷→截止→读 1；无电荷→导通→读 0', '应用：存放固定程序/常数、查表（三角函数等）、码制变换', 'ROM 实现逻辑函数：以输入变量为地址、输出为存储内容，n 输入 m 输出需 2^n×m 位 ROM，即查找表 LUT 原理'],
        ['PROM: one-time programming by blowing fuses or junctions; EPROM: floating-gate charge cuts off the MOS, erased by UV light', 'E²PROM: Flotox tunnel oxide (~80 Å) allows electrical erase at byte level', 'EPROM 256×1: floating-gate charge → off → reads 1; no charge → on → reads 0', 'Applications: fixed programs/constants, lookup tables (trigonometric values), code conversion', 'ROM as logic: inputs drive the address, outputs store the truth table; n inputs and m outputs need 2^n×m bits—the LUT principle'],
        ['PROM：ヒューズ／接合破壊による 1 回限りの書込み。EPROM：浮遊ゲートに電荷を注入して MOS をオフ、紫外線で消去', 'E²PROM：Flotox 管のトンネル酸化膜（約 80 Å）で電気消去、バイト単位で書換え可能', 'EPROM 256×1：浮遊ゲートに電荷→オフ→1 読出し、電荷なし→オン→0 読出し', '応用：固定プログラム・定数の記憶、ルックアップテーブル（三角関数など）、コード変換', 'ROM による論理実現：入力をアドレス、出力を記憶内容とすれば、n 入力 m 出力は 2^n×m ビット。LUT の原理'],
        ['PROM: 퓨즈/접합 파괴로 1회 프로그래밍; EPROM: 부동 게이트에 전하 주입으로 MOS 차단, 자외선 소거', 'E²PROM: Flotox 터널 산화막(~80 Å)으로 전기 소거, 바이트 단위 재기입 가능', 'EPROM 256×1: 부동 게이트 전하→차단→1 읽기; 전하 없음→도통→0 읽기', '응용: 고정 프로그램/상수 저장, 룩업 테이블(삼각함수 등), 코드 변환', 'ROM 논리 구현: 입력을 주소, 출력을 저장 내용으로 하면 n입력 m출력은 2^n×m비트—LUT 원리'],
      ),
    },
    {
      num: '7.2.1',
      title: loc('静态随机存取存储器 SRAM', 'Static RAM (SRAM)', 'スタティック RAM（SRAM）', '정적 RAM(SRAM)'),
      points: locList(
        ['SRAM 在运行时可随时读写，断电数据丢失；由行/列译码、存储阵列和 I/O 电路组成', '工作模式：CE=1 保持（高阻）；CE=0, WE=1, OE=0 读；CE=0, WE=0 写；CE=0, WE=1, OE=1 输出无效（高阻）', '6 管存储单元：T1~T4 交叉耦合双稳态锁存，T5/T6 受行选线 Xi 控制接位线 B、B̄，T7/T8 受列选线 Yj 控制接数据线 D、D̄', '静态锁存无需刷新，速度快，常用作 Cache；读定时 tRC、tAA、tOHA、tACE、tDOE、tHZOE、tLZOE、tHZCE、tLZCE；写定时 tWC、tSCE、tSA、tAW、tHA、tSD、tHD'],
        ['SRAM reads/writes at any time while powered and loses data at power-off; it has row/column decoders, array, and I/O circuits', 'Modes: CE=1 standby (high-Z); CE=0, WE=1, OE=0 read; CE=0, WE=0 write; CE=0, WE=1, OE=1 output disabled (high-Z)', '6-transistor cell: T1–T4 cross-coupled bistable latch; T5/T6 gated by row line Xi connect to bit Lines B, B̄; T7/T8 gated by column line Yj connect to data lines D, D̄', 'Static latch needs no refresh and is fast, used for cache; read timings tRC, tAA, tOHA, tACE, tDOE, tHZOE, tLZOE, tHZCE, tLZCE; write timings tWC, tSCE, tSA, tAW, tHA, tSD, tHD'],
        ['SRAM は通電中いつでも読書き可能で、電源断でデータ消失。行・列復号器、記憶アレイ、I/O 回路から成る', '動作モード：CE=1 保持（ハイインピーダンス）、CE=0・WE=1・OE=0 読出し、CE=0・WE=0 書込み、CE=0・WE=1・OE=1 出力無効', '6 トランジスタセル：T1~T4 の交差結合双安定ラッチ、T5/T6 は行選択線 Xi でビット線 B・B̄ に接続、T7/T8 は列選択線 Yj でデータ線 D・D̄ に接続', 'スタティックラッチでリフレッシュ不要、高速のためキャッシュに利用。読出し tRC・tAA・tOHA・tACE・tDOE・tHZOE・tLZOE・tHZCE・tLZCE、書込み tWC・tSCE・tSA・tAW・tHA・tSD・tHD'],
        ['SRAM은 전원이 있는 동안 언제든 읽기/쓰기 가능하며 전원 차단 시 데이터 소실; 행/열 디코더, 저장 배열, I/O 회로로 구성', '동작 모드: CE=1 유지(고임피던스), CE=0·WE=1·OE=0 읽기, CE=0·WE=0 쓰기, CE=0·WE=1·OE=1 출력 무효', '6트랜지스터 셀: T1~T4 교차 결합 쌍안정 래치, T5/T6는 행 선택선 Xi로 비트선 B·B̄에, T7/T8은 열 선택선 Yj로 데이터선 D·D̄에 연결', '정적 래치로 리프레시 불필요, 고속이라 캐시에 사용; 읽기 타이밍 tRC·tAA·tOHA·tACE·tDOE·tHZOE·tLZOE·tHZCE·tLZCE, 쓰기 tWC·tSCE·tSA·tAW·tHA·tSD·tHD'],
      ),
    },
    {
      num: '7.2.2',
      title: loc('同步静态存储器 SSRAM 与动态存储器 DRAM', 'Synchronous SRAM (SSRAM) and DRAM', '同期 SRAM（SSRAM）と DRAM', '동기 SRAM(SSRAM)과 DRAM'),
      points: locList(
        ['SSRAM：读写操作在时钟脉冲节拍下完成，地址、数据、控制信号由内部寄存器锁存', 'ADV=0 普通模式：地址直通译码，按外部地址读写；ADV=1 丛发模式：地址寄存器不接受新地址，由 2 位丛发计数器对 A1A0 加 1 产生 4 个地址，超过 4 个 CP 循环', 'DRAM 存储单元 1T1C：一个 MOS 管 T 加一个存储电容 C；X 选行使 T 导通，C 与位线 B 连通', '写：X=1、WE=0，DI 经位线和 T 对 C 充/放电；读：X=1、WE=1，C 与位线共享电荷经灵敏放大器读出', '读出会破坏电容电荷，每次读出后必须刷新：R 有效时读出数据经刷新缓冲器回写；DRAM 需周期性刷新，集成度高，常用作主存'],
        ['SSRAM performs reads/writes under clock control; addresses, data, and control are latched in internal registers', 'ADV=0 normal mode: external address goes straight to decoding; ADV=1 burst mode: a 2-bit burst counter increments A1A0 to produce 4 addresses and wraps after 4 CP', 'DRAM 1T1C cell: one MOS transistor T plus one storage capacitor C; row line X turns T on and connects C to bit line B', 'Write: X=1, WE=0, DI charges/discharges C through the bit line; Read: X=1, WE=1, C shares charge with the bit line and a sense amplifier reads it', 'Readout destroys the capacitor charge, so refresh is required: R high writes the sensed data back via the refresh buffer; DRAM needs periodic refresh, is dense, and serves as main memory'],
        ['SSRAM：読書きはクロックに同期して行い、アドレス・データ・制御信号を内部レジスタにラッチ', 'ADV=0 通常モード：外部アドレスを直接復号。ADV=1 バーストモード：2 ビットバーストカウンタが A1A0 を加算し 4 アドレスを生成、4 CP を超えると循環', 'DRAM セルは 1T1C：MOS 管 T 1 個と記憶容量 C 1 個。X で行選択し T をオンにして C をビット線 B に接続', '書込み：X=1、WE=0 で DI がビット線経由で C を充放電。読出し：X=1、WE=1 で C とビット線が電荷共有しセンスアンプで読出し', '読出しで電荷が破壊されるため、R を有効にしてリフレッシュバッファ経由で再書込み。DRAM は定期リフレッシュが必要で高集積、主記憶に使用'],
        ['SSRAM: 읽기/쓰기가 클록에 동기하여 수행되고 주소·데이터·제어 신호를 내부 레지스터에 래치', 'ADV=0 일반 모드: 외부 주소 직통 디코딩; ADV=1 버스트 모드: 2비트 버스트 카운터가 A1A0를 증가시켜 4개 주소 생성, 4 CP 초과 시 순환', 'DRAM 셀 1T1C: MOS 트랜지스터 T 1개 + 저장 커패시터 C 1개; X로 행 선택 시 T 도통, C가 비트선 B와 연결', '쓰기: X=1, WE=0, DI가 비트선을 통해 C 충/방전; 읽기: X=1, WE=1, C가 비트선과 전하 공유, 감지 증폭기가 읽음', '읽기 시 전하 파괴 → R 유효 시 감지 데이터를 리프레시 버퍼로 재기입; DRAM은 주기적 리프레시 필요, 고집적, 주기억장치로 사용'],
      ),
    },
    {
      num: '7.2.4',
      title: loc('存储器容量的扩展', 'Memory capacity expansion', '記憶容量の拡張', '메모리 용량 확장'),
      points: locList(
        ['位扩展：地址线、片选、写使能共用，多片 I/O 拼接加宽数据位。例：4 片 4K×4 组成 4K×16，A11~A0 共用，D0~D15 分别接各片', '字扩展：低位地址与数据线并联，高位地址经译码器产生各片片选。例：4 片 8K×8 加 74139 组成 32K×8，A12~A0 并联，A14A13 译码 Y0~Y3 选片，系统地址 A0~A14', '32K×8 地址分配：Ⅰ 0000H~1FFFH，Ⅱ 2000H~3FFFH，Ⅲ 4000H~5FFFH，Ⅳ 6000H~7FFFH', '字位同时扩展：芯片数 k=(N总/N片)×(m总/m片)。例：256×4 芯片组成 512×8 需 4 片；A7~A0 并联，A8 作字组选择，每组两片位扩展'],
        ['Bit expansion: share address, chip enable, and write enable; concatenate I/O buses. Example: four 4K×4 chips make 4K×16 with shared A11–A0 and D0–D15 from the four chips', 'Word expansion: share low-order address and data lines; high-order address bits drive a decoder for chip selects. Example: four 8K×8 chips plus 74139 make 32K×8: A12–A0 shared, A14A13 decoded to Y0–Y3, system A0–A14', '32K×8 address map: I 0000H–1FFFH, II 2000H–3FFFH, III 4000H–5FFFH, IV 6000H–7FFFH', 'Combined expansion: chip count k=(N_total/N_chip)×(m_total/m_chip). Example: 256×4 chips to 512×8 need 4 chips; A7–A0 shared, A8 selects the word bank, two chips per bank expand bits'],
        ['ビット拡張：アドレス線・チップセレクト・書込みイネーブルを共用し、複数チップの I/O を並べてデータ幅を拡張。例：4K×4 を 4 個で 4K×16、A11~A0 共用', '語拡張：下位アドレスとデータ線を並列にし、上位アドレスを復号して各チップを選択。例：8K×8 を 4 個と 74139 で 32K×8。A12~A0 並列、A14A13 を Y0~Y3 に復号、システム A0~A14', '32K×8 のアドレス割当：Ⅰ 0000H~1FFFH、Ⅱ 2000H~3FFFH、Ⅲ 4000H~5FFFH、Ⅳ 6000H~7FFFH', '語・ビット同時拡張：チップ数 k=(N総/Nチップ)×(m総/mチップ)。例：256×4 で 512×8 を作るには 4 個。A7~A0 並列、A8 で語バンク選択、各バンク 2 個でビット拡張'],
        ['비트 확장: 주소선·칩 선택·쓰기 인에이블 공유, 여러 칩 I/O를 이어 데이터 폭 확장. 예: 4K×4 4개로 4K×16, A11~A0 공유', '워드 확장: 하위 주소·데이터선 병렬, 상위 주소를 디코더로 각 칩 선택. 예: 8K×8 4개 + 74139로 32K×8; A12~A0 병렬, A14A13을 Y0~Y3로 디코딩, 시스템 A0~A14', '32K×8 주소 할당: Ⅰ 0000H~1FFFH, Ⅱ 2000H~3FFFH, Ⅲ 4000H~5FFFH, Ⅳ 6000H~7FFFH', '워드·비트 동시 확장: 칩 수 k=(N전체/N칩)×(m전체/m칩). 예: 256×4로 512×8 구성 시 4개; A7~A0 병렬, A8로 워드 뱅크 선택, 뱅크당 2개로 비트 확장'],
      ),
    },
    {
      num: '7.2.5',
      title: loc('RAM 应用举例：LED 点阵显示屏', 'RAM application: LED dot-matrix display', 'RAM の応用例：LED ドットマトリクス表示器', 'RAM 응용 예: LED 도트 매트릭스 표시기'),
      points: locList(
        ['计数器产生 RAM 地址，并经 3 线–32 线译码器依次输出 32 个低电平扫描列；正常显示时 RAM 输出经列驱动点亮 LED（存 1 亮、存 0 灭）', '更新显示数据时，三态缓冲器切换为外部地址与输入数据，把新数据写入 RAM；计数器与显示扫描继续运行'],
        ['A counter supplies the RAM address and a 3-to-32 decoder outputs 32 active-low column scan lines in turn; in normal display RAM data drives the columns (1 lights the LED, 0 blanks it)', 'During an update, tri-state buffers switch to an external address and input data to write new data into RAM while scanning continues'],
        ['カウンタが RAM アドレスを生成し、3 線–32 線復号器が 32 本の低有効列走査線を順に出力。通常表示では RAM のデータ（1 で点灯、0 で消灯）が列ドライバを駆動', '表示データ更新時はトライステートバッファを外部アドレスと入力データへ切替えて RAM に書込み、走査は継続する'],
        ['카운터가 RAM 주소를 만들고 3선–32선 디코더가 32개 저활성 열 주사선을 차례로 출력; 정상 표시 시 RAM 데이터(1이면 점등, 0이면 소등)가 열 드라이버를 구동', '표시 데이터 갱신 시 3상태 버퍼가 외부 주소와 입력 데이터로 전환되어 RAM에 새 데이터를 기입하며 주사는 계속됨'],
      ),
    },
  ],
  figures: [
    {
      id: 'd7-rom-array',
      title: loc('ROM 基本结构与二极管存储阵列', 'ROM structure and diode storage array', 'ROM の基本構成とダイオード記憶アレイ', 'ROM 기본 구조와 다이오드 저장 배열'),
      tag: 'circuit',
      points: locList(
        ['ROM 由地址译码器、存储矩阵、输出控制电路三部分组成；n 位地址对应 2^n 个字，输出 m 位数据', '4×4 二极管 ROM：2 线–4 线译码器产生字线 Y0~Y3，位线经电阻上拉至 +5V；交点有二极管存 1，无二极管存 0', '读操作（OE=0）：地址 00→D3D2D1D0=1011；01→1101；10→0100；11→1110；OE=1 时输出高阻', '二维译码 256×1：256 个单元排成 16×16 阵列，行译码器 4→16 选行，列译码器 16→1 选列'],
        ['ROM has an address decoder, a storage matrix, and output control; n address bits select 2^n words of m bits', '4×4 diode ROM: a 2-to-4 decoder drives word lines Y0–Y3; bit lines are pulled up to +5V; a diode stores 1, no diode stores 0', 'Read (OE=0): 00→D3D2D1D0=1011; 01→1101; 10→0100; 11→1110; OE=1 gives high impedance', '2D decoding 256×1: 256 cells in a 16×16 array; row decoder 4→16 selects the row, column decoder 16→1 selects the column'],
        ['ROM はアドレス復号器・記憶マトリクス・出力制御回路から成る。n ビットアドレスで 2^n 語、m ビット出力', '4×4 ダイオード ROM：2 線–4 線復号器が語線 Y0~Y3 を駆動し、ビット線は +5V にプルアップ。交点にダイオードで 1、なしで 0', '読出し（OE=0）：00→1011、01→1101、10→0100、11→1110。OE=1 でハイインピーダンス', '2 次元復号 256×1：256 セルを 16×16 に配置。行復号器 4→16、列復号器 16→1'],
        ['ROM은 주소 디코더·저장 행렬·출력 제어 회로로 구성; n비트 주소로 2^n 워드, m비트 출력', '4×4 다이오드 ROM: 2선–4선 디코더가 워드선 Y0~Y3 구동, 비트선은 +5V 풀업; 교차점에 다이오드 있으면 1, 없으면 0', '읽기(OE=0): 00→1011, 01→1101, 10→0100, 11→1110; OE=1이면 고임피던스', '2차원 디코딩 256×1: 256셀을 16×16 배열; 행 디코더 4→16, 열 디코더 16→1'],
      ),
      formulas: [
        formula(String.raw`\text{字数}=2^n,\qquad C=2^n\times m\ \text{bit}`, '地址线数 n、字数与容量', 'Words and capacity from n address lines', 'アドレス線数 n・語数・容量', '주소선 수 n, 워드 수, 용량'),
      ],
    },
    {
      id: 'd7-rom-lut-types',
      title: loc('ROM 作查找表与 ROM 家族', 'ROM as a lookup table and the ROM family', 'ROM のルックアップテーブルと ROM ファミリ', 'ROM 룩업 테이블과 ROM 계열'),
      tag: 'block',
      points: locList(
        ['ROM 实现组合逻辑：把输入变量作为地址、函数真值表作为存储内容；n 输入 m 输出需 2^n×m 位（即 LUT 原理）', '例：4 位二进制↔格雷码转换，用方向位 C 作 A4，5 位地址选 32×4 ROM 中的一个 4 位字', '二进制→格雷码（C=0）：G3=B3，G2=B3⊕B2，G1=B2⊕B1，G0=B1⊕B0；C=1 时输出反变换', 'ROM 家族：固定 ROM（掩膜）、PROM（一次编程）、EPROM（浮栅+UV 擦除）、E²PROM（Flotox 隧道层 ~80 Å 电擦除）', 'EPROM 256×1 排成 16×16 矩阵：浮栅注电荷→MOS 截止→读 1；无电荷→导通→读 0'],
        ['ROM implements logic with inputs as addresses and the truth table as contents; n inputs, m outputs need 2^n×m bits (LUT principle)', 'Example: 4-bit binary ↔ Gray conversion with direction bit C as A4; 5 address bits select one 4-bit word in a 32×4 ROM', 'Binary→Gray (C=0): G3=B3, G2=B3⊕B2, G1=B2⊕B1, G0=B1⊕B0; C=1 gives the inverse conversion', 'ROM family: mask ROM, PROM (one-time), EPROM (floating gate + UV erase), E²PROM (Flotox tunnel oxide ~80 Å, electrical erase)', 'EPROM 256×1 is a 16×16 array: floating-gate charge → MOS off → reads 1; no charge → on → reads 0'],
        ['ROM で組合せ論理を実現：入力をアドレス、真理値表を記憶内容とする。n 入力 m 出力は 2^n×m ビット（LUT の原理）', '例：4 ビット 2 進↔グレイコード変換。方向ビット C を A4 とし、5 ビットアドレスで 32×4 ROM の 4 ビット語を選択', '2 進→グレイ（C=0）：G3=B3、G2=B3⊕B2、G1=B2⊕B1、G0=B1⊕B0。C=1 で逆変換', 'ROM ファミリ：固定 ROM（マスク）、PROM（1 回）、EPROM（浮遊ゲート＋UV 消去）、E²PROM（Flotox トンネル層 ~80 Å 電気消去）', 'EPROM 256×1 は 16×16 マトリクス：浮遊ゲートに電荷→オフ→1、電荷なし→オン→0'],
        ['ROM으로 조합 논리 구현: 입력을 주소, 진리표를 저장 내용으로; n입력 m출력은 2^n×m비트(LUT 원리)', '예: 4비트 2진↔그레이 변환; 방향 비트 C를 A4로 하여 5비트 주소로 32×4 ROM의 4비트 워드 선택', '2진→그레이(C=0): G3=B3, G2=B3⊕B2, G1=B2⊕B1, G0=B1⊕B0; C=1이면 역변환', 'ROM 계열: 고정 ROM(마스크), PROM(1회), EPROM(부동 게이트+UV 소거), E²PROM(Flotox 터널층 ~80 Å 전기 소거)', 'EPROM 256×1은 16×16 행렬: 부동 게이트 전하→차단→1, 전하 없음→도통→0'],
      ),
      formulas: [
        formula(String.raw`G_3=B_3,\ G_2=B_3\oplus B_2,\ G_1=B_2\oplus B_1,\ G_0=B_1\oplus B_0`, '4 位二进制 → 格雷码', '4-bit binary → Gray', '4 ビット 2 進 → グレイ', '4비트 2진 → 그레이'),
        formula(String.raw`\text{ROM 容量}=2^n\times m\ \text{bit}`, 'n 位地址、m 位数据的 ROM 容量', 'ROM capacity for n address bits and m data bits', 'n アドレス・m データの ROM 容量', 'n주소·m데이터 ROM 용량'),
      ],
    },
    {
      id: 'd7-sram',
      title: loc('SRAM 六管单元、工作模式与 SSRAM', '6-T SRAM cell, modes, and SSRAM', 'SRAM 6 管セル・動作モード・SSRAM', 'SRAM 6트랜지스터 셀, 동작 모드, SSRAM'),
      tag: 'circuit',
      points: locList(
        ['6 管 SRAM 单元：T1~T4 构成交叉耦合双稳态锁存；T5/T6 栅极接行选择线 Xi，连接位线 B、B̄；T7/T8 栅极接列选择线 Yj，连接数据线 D、D̄', 'Xi=1 时 T5、T6 导通，触发器与位线接通；Yj=1 时 T7、T8 导通，经数据线读写', '模式：CE=1 保持（高阻）；CE=0, WE=1, OE=0 读（数据输出）；CE=0, WE=0 写（数据输入）；CE=0, WE=1, OE=1 输出无效（高阻）', 'SSRAM 在时钟节拍下读写：地址、数据、控制被内部寄存器锁存；ADV=0 普通模式，ADV=1 丛发模式由 2 位计数器对 A1A0 计数产生 4 个地址，超过 4 个 CP 循环'],
        ['6-T SRAM cell: T1–T4 form a cross-coupled bistable latch; T5/T6 gates connect to row line Xi and link bit lines B, B̄; T7/T8 gates connect to column line Yj and link data lines D, D̄', 'Xi=1 turns on T5, T6 and connects the latch to the bit lines; Yj=1 turns on T7, T8 for reading/writing through the data lines', 'Modes: CE=1 standby (high-Z); CE=0, WE=1, OE=0 read (data out); CE=0, WE=0 write (data in); CE=0, WE=1, OE=1 output disabled (high-Z)', 'SSRAM reads/writes on clock edges; address, data, and control are latched internally; ADV=0 normal mode, ADV=1 burst mode uses a 2-bit counter on A1A0 for 4 addresses and wraps after 4 CP'],
        ['6 管 SRAM セル：T1~T4 が交差結合双安定ラッチを構成。T5/T6 のゲートは行選択線 Xi に接続しビット線 B・B̄ へ、T7/T8 のゲートは列選択線 Yj に接続しデータ線 D・D̄ へ', 'Xi=1 で T5・T6 がオンになりラッチとビット線が接続。Yj=1 で T7・T8 がオンになりデータ線経由で読書き', 'モード：CE=1 保持（ハイインピーダンス）、CE=0・WE=1・OE=0 読出し、CE=0・WE=0 書込み、CE=0・WE=1・OE=1 出力無効', 'SSRAM はクロックに同期して読書きし、アドレス・データ・制御を内部レジスタにラッチ。ADV=0 通常、ADV=1 バーストでは 2 ビットカウンタが A1A0 から 4 アドレスを生成し 4 CP で循環'],
        ['6T SRAM 셀: T1~T4가 교차 결합 쌍안정 래치 구성; T5/T6 게이트는 행 선택선 Xi에 연결되어 비트선 B·B̄로, T7/T8 게이트는 열 선택선 Yj에 연결되어 데이터선 D·D̄로', 'Xi=1이면 T5, T6 도통되어 래치와 비트선 연결; Yj=1이면 T7, T8 도통되어 데이터선으로 읽기/쓰기', '모드: CE=1 유지(고임피던스), CE=0·WE=1·OE=0 읽기(데이터 출력), CE=0·WE=0 쓰기(데이터 입력), CE=0·WE=1·OE=1 출력 무효', 'SSRAM은 클록에 동기하여 읽기/쓰기; 주소·데이터·제어를 내부 레지스터에 래치; ADV=0 일반, ADV=1 버스트는 2비트 카운터가 A1A0에서 4주소 생성, 4 CP 후 순환'],
      ),
      formulas: [
        formula(String.raw`\overline{CE}=0,\ \overline{WE}=0:\ \text{写};\qquad \overline{CE}=0,\ \overline{WE}=1,\ \overline{OE}=0:\ \text{读}`, 'SRAM 写/读控制', 'SRAM write/read control', 'SRAM 書込み／読出し制御', 'SRAM 쓰기/읽기 제어'),
        formula(String.raw`ADV=1:\ A_1A_0\to A_1A_0+1\ \text{(4 个地址循环)}`, 'SSRAM 丛发计数', 'SSRAM burst counting', 'SSRAM バースト計数', 'SSRAM 버스트 카운트'),
      ],
    },
    {
      id: 'd7-dram-expansion',
      title: loc('DRAM 1T1C 单元与 RAM 容量扩展', 'DRAM 1T1C cell and RAM capacity expansion', 'DRAM 1T1C セルと RAM 容量拡張', 'DRAM 1T1C 셀과 RAM 용량 확장'),
      tag: 'circuit',
      points: locList(
        ['DRAM 1T1C 单元：一个 MOS 管 T 和一个电容 C；行选线 X=1 使 T 导通，C 与位线 B 连通，读出由灵敏放大器完成', '写：X=1、WE=0，DI 经位线对 C 充/放电（1/0）；读：X=1、WE=1，C 与位线共享电荷，读出会破坏原电荷', '刷新：读出时令 R 有效，数据经刷新缓冲器回写 C；DRAM 必须周期性刷新，集成度高，常用作主存', '位扩展：4 片 4K×4 组成 4K×16，A11~A0、CE、WE 共用，各片 I/O 分别接 D0~D15', '字扩展：4 片 8K×8 + 74139 组成 32K×8；A12~A0 并联，A14A13 译码 Y0~Y3 选片，地址范围 0000H~7FFFH', '字位同时扩展：256×4 组成 512×8 需 4 片，A8 选上下 256 字组，每组两片位扩展'],
        ['DRAM 1T1C cell: one MOS transistor T and one capacitor C; X=1 turns T on and connects C to bit line B; a sense amplifier reads the charge', 'Write: X=1, WE=0, DI charges/discharges C through the bit line; Read: X=1, WE=1, charge sharing with the bit line destroys the stored charge', 'Refresh: asserting R during read writes the sensed data back via the refresh buffer; DRAM needs periodic refresh, is dense, and is used as main memory', 'Bit expansion: four 4K×4 chips make 4K×16; A11–A0, CE, WE are shared and each chip drives 4 of D0–D15', 'Word expansion: four 8K×8 chips plus 74139 make 32K×8; A12–A0 are shared, A14A13 decode to Y0–Y3 chip selects, range 0000H–7FFFH', 'Combined expansion: four 256×4 chips make 512×8; A8 selects the upper/lower 256-word bank and two chips per bank expand the bits'],
        ['DRAM 1T1C セル：MOS 管 T 1 個と容量 C 1 個。行選択線 X=1 で T がオンになり C がビット線 B に接続、センスアンプで読出し', '書込み：X=1、WE=0 で DI がビット線経由で C を充放電。読出し：X=1、WE=1 で電荷共有、読出しで元の電荷は破壊', 'リフレッシュ：読出し時に R を有効にしてリフレッシュバッファから C へ再書込み。DRAM は定期リフレッシュが必要で高集積、主記憶に使用', 'ビット拡張：4K×4 を 4 個で 4K×16。A11~A0・CE・WE を共用し、各チップの I/O を D0~D15 に割当て', '語拡張：8K×8 を 4 個と 74139 で 32K×8。A12~A0 並列、A14A13 を Y0~Y3 に復号してチップ選択、0000H~7FFFH', '同時拡張：256×4 を 4 個で 512×8。A8 で上下 256 語バンクを選択し、各バンク 2 個でビット拡張'],
        ['DRAM 1T1C 셀: MOS 트랜지스터 T 1개와 커패시터 C 1개; X=1이면 T 도통, C가 비트선 B와 연결, 감지 증폭기가 읽음', '쓰기: X=1, WE=0, DI가 비트선으로 C 충/방전; 읽기: X=1, WE=1, 비트선과 전하 공유, 읽으면 원래 전하 파괴', '리프레시: 읽을 때 R 유효 시 리프레시 버퍼로 C에 재기입; DRAM은 주기적 리프레시 필요, 고집적, 주기억장치로 사용', '비트 확장: 4K×4 4개로 4K×16; A11~A0·CE·WE 공유, 각 칩 I/O를 D0~D15에 연결', '워드 확장: 8K×8 4개 + 74139로 32K×8; A12~A0 병렬, A14A13을 Y0~Y3로 디코딩해 칩 선택, 주소 0000H~7FFFH', '동시 확장: 256×4 4개로 512×8; A8로 상/하 256워드 뱅크 선택, 뱅크당 2개로 비트 확장'],
      ),
      formulas: [
        formula(String.raw`k=\frac{N_{\text{总}}}{N_{\text{片}}}\times\frac{m_{\text{总}}}{m_{\text{片}}}`, '扩展所需芯片数', 'Chips required for expansion', '拡張に必要なチップ数', '확장에 필요한 칩 수'),
      ],
    },
  ],
  formulas: [
    formula(String.raw`N_{\text{words}}=2^n,\qquad C=N_{\text{words}}\times m=2^n m\ \text{bit}`, '字数、地址线数 n 与存储容量（m 为位数）', 'Words, address lines n, and capacity (m bits per word)', '語数・アドレス線数 n・記憶容量（m はビット数）', '워드 수·주소선 수 n·용량(m은 비트 수)'),
    formula(String.raw`4096\times8\ \text{bit}=2^{12}\times8\ \text{bit}=32\ \text{Kbit}=4\ \text{KB}`, '4096×8 存储器：12 根地址线、8 根数据线', '4096×8 memory: 12 address lines, 8 data lines', '4096×8 メモリ：アドレス線 12 本、データ線 8 本', '4096×8 메모리: 주소선 12개, 데이터선 8개'),
    formula(String.raw`n=\log_2 N_{\text{words}}`, '地址线根数与字数的关系', 'Address-line count versus words', 'アドレス線数と語数の関係', '주소선 수와 워드 수 관계'),
    formula(String.raw`k=\frac{N_{\text{总}}}{N_{\text{片}}}\times\frac{m_{\text{总}}}{m_{\text{片}}}`, '存储器扩展所需芯片数', 'Number of chips for memory expansion', 'メモリ拡張に必要なチップ数', '메모리 확장에 필요한 칩 수'),
    formula(String.raw`SL=\overline{CE}\cdot WE\cdot\overline{OE},\quad DL=\overline{CE}\cdot\overline{WE}`, 'SRAM 读/写有效条件（低有效）', 'SRAM read/write conditions (active-low)', 'SRAM 読出し／書込み条件（低有効）', 'SRAM 읽기/쓰기 조건(저활성)'),
  ],
  examples: [
    {
      title: loc('存储器的地址线、数据线与容量', 'Address lines, data lines, and capacity of a memory', 'メモリのアドレス線・データ線・容量', '메모리의 주소선·데이터선·용량'),
      problem: loc(
        '某存储器规格为 4096×8 位。求字数、地址线数、数据线数和以 Kbit、KB 表示的存储容量。',
        'A memory is specified as 4096×8 bits. Find the number of words, address lines, data lines, and the capacity in Kbit and KB.',
        '4096×8 ビットのメモリについて、語数、アドレス線数、データ線数、Kbit と KB の容量を求めよ。',
        '4096×8비트 메모리에 대해 워드 수, 주소선 수, 데이터선 수, Kbit와 KB 용량을 구하라.',
      ),
      steps: [
        {
          text: loc('字数为 4096 = 2^12，因此地址线 n=12 根；每个字 8 位，数据线 8 根。', 'Words = 4096 = 2^12, so n=12 address lines; each word has 8 bits, so 8 data lines.', '語数 4096=2^12 よりアドレス線 n=12 本。1 語 8 ビットなのでデータ線 8 本。', '워드 수 4096=2^12이므로 주소선 n=12개; 워드당 8비트이므로 데이터선 8개.'),
          tex: String.raw`N_{\text{words}}=2^{12}=4096,\qquad n=12`,
        },
        {
          text: loc('容量为字数×位数。', 'Capacity is words × bits per word.', '容量は語数×ビット数。', '용량은 워드 수 × 워드당 비트 수.'),
          tex: String.raw`C=4096\times8=32768\ \text{bit}=32\ \text{Kbit}=4\ \text{KB}`,
        },
      ],
      answerTex: String.raw`4096\text{ 字},\quad 12\text{ 根地址线},\quad 8\text{ 根数据线},\quad 32\ \text{Kbit}=4\ \text{KB}`,
    },
    {
      title: loc('用 256×4 芯片扩展成 512×8 存储器', 'Expand 256×4 chips into a 512×8 memory', '256×4 チップで 512×8 メモリを構成', '256×4 칩으로 512×8 메모리 확장'),
      problem: loc(
        '用 256×4 位 RAM 芯片组成 512×8 位存储器，需要多少片？说明地址线、片选和数据线的连接。另说明 4 片 4K×4 扩展为 4K×16 的方式。',
        'How many 256×4 RAM chips build a 512×8 memory? Explain address, chip-select, and data connections. Also explain expanding four 4K×4 chips to 4K×16.',
        '256×4 ビット RAM チップで 512×8 ビットメモリを作るには何個必要か。アドレス線・チップセレクト・データ線の接続を説明せよ。また 4 個の 4K×4 で 4K×16 にする方法を述べよ。',
        '256×4 RAM 칩으로 512×8 메모리를 구성하려면 몇 개가 필요한가? 주소선·칩 선택·데이터선 연결을 설명하라. 또한 4K×4 4개로 4K×16 확장 방식을 설명하라.',
      ),
      steps: [
        {
          text: loc('字位同时扩展：芯片数等于字数比乘以位数比。', 'Combined expansion: chip count equals word-count ratio times bit-count ratio.', '語・ビット同時拡張：チップ数は語数比×ビット数比。', '워드·비트 동시 확장: 칩 수 = 워드 수 비 × 비트 수 비.'),
          tex: String.raw`k=\frac{512}{256}\times\frac{8}{4}=2\times2=4\ \text{片}`,
        },
        {
          text: loc('A7~A0 并联接各片；A8 作字组选择（低 256 字与高 256 字，共 9 根地址线）；每组两片并联，一片输出 D0~D3，另一片输出 D4~D7。', 'A7–A0 are shared; A8 selects the lower/upper 256-word bank (9 address lines total); two chips per bank drive D0–D3 and D4–D7.', 'A7~A0 を並列接続し、A8 で下位／上位 256 語バンクを選択（アドレス線は計 9 本）。各バンク 2 個を並列にし、一方が D0~D3、他方が D4~D7 を出力。', 'A7~A0은 병렬 연결, A8로 하위/상위 256워드 뱅크 선택(주소선 총 9개); 뱅크당 2개 병렬, 하나는 D0~D3, 다른 하나는 D4~D7 출력.'),
          tex: String.raw`A_0\sim A_8\ (9\text{ 根}),\qquad D_0\sim D_7\ (8\text{ 位})`,
        },
        {
          text: loc('位扩展（4K×4→4K×16）：4 片并联，A11~A0、CE、WE 共用，四片的 I/O0~3 分别接 D0~D3、D4~D7、D8~D11、D12~D15。', 'Bit expansion (4K×4→4K×16): four chips in parallel share A11–A0, CE, WE; their I/O0–3 connect to D0–D3, D4–D7, D8–D11, D12–D15.', 'ビット拡張（4K×4→4K×16）：4 個を並列にし A11~A0・CE・WE を共用。各チップの I/O0~3 を D0~D3、D4~D7、D8~D11、D12~D15 に接続。', '비트 확장(4K×4→4K×16): 4개 병렬, A11~A0·CE·WE 공유; 각 칩 I/O0~3을 D0~D3, D4~D7, D8~D11, D12~D15에 연결.'),
          tex: String.raw`k_{\text{bit}}=\frac{16}{4}=4`,
        },
      ],
      answerTex: String.raw`4\text{ 片；}A_7\sim A_0\text{ 并联，}A_8\text{ 选字组，每组两片分别输出 }D_0\sim D_3\text{ 与 }D_4\sim D_7`,
    },
    {
      title: loc('ROM 实现 4 位二进制码与格雷码转换', 'ROM-based 4-bit binary ↔ Gray code converter', 'ROM による 4 ビット 2 進・グレイ変換', 'ROM 기반 4비트 2진↔그레이 변환'),
      problem: loc(
        '用 ROM 实现 4 位二进制码与格雷码双向转换，方向控制 C=0 时二进制→格雷，C=1 时格雷→二进制。求 ROM 容量与地址、数据线数。',
        'Implement bidirectional 4-bit binary ↔ Gray conversion with a ROM; C=0 converts binary→Gray, C=1 converts Gray→binary. Find ROM size and address/data lines.',
        'ROM で 4 ビット 2 進↔グレイ双方向変換を実現する。C=0 で 2 進→グレイ、C=1 でグレイ→2 進。ROM 容量とアドレス・データ線数を求めよ。',
        'ROM으로 4비트 2진↔그레이 양방향 변환을 구현한다. C=0이면 2진→그레이, C=1이면 그레이→2진. ROM 용량과 주소·데이터선 수를 구하라.',
      ),
      steps: [
        {
          text: loc('输入为方向 C 与 4 位码 I3~I0，共 5 位地址，故字数 2^5=32；输出 4 位 O3~O0。', 'Inputs are direction C and 4-bit code I3–I0: 5 address bits → 2^5=32 words; outputs are 4 bits O3–O0.', '入力は方向 C と 4 ビットコード I3~I0 の計 5 ビットアドレスなので 2^5=32 語、出力は 4 ビット O3~O0。', '입력은 방향 C와 4비트 코드 I3~I0의 5비트 주소 → 2^5=32워드; 출력은 4비트 O3~O0.'),
          tex: String.raw`N_{\text{words}}=2^5=32,\qquad C_{\text{ROM}}=32\times4=128\ \text{bit}`,
        },
        {
          text: loc('C=0 时按二进制→格雷码关系写入真值表：G3=B3，G2=B3⊕B2，G1=B2⊕B1，G0=B1⊕B0。', 'For C=0 store the binary→Gray table: G3=B3, G2=B3⊕B2, G1=B2⊕B1, G0=B1⊕B0.', 'C=0 では 2 進→グレイの関係で真理値表を書込む：G3=B3、G2=B3⊕B2、G1=B2⊕B1、G0=B1⊕B0。', 'C=0이면 2진→그레이 관계로 진리표 저장: G3=B3, G2=B3⊕B2, G1=B2⊕B1, G0=B1⊕B0.'),
          tex: String.raw`0000\to0000,\ 0001\to0001,\ 0010\to0011,\ 0011\to0010,\ \ldots`,
        },
        {
          text: loc('C=1 时按格雷码→二进制关系写入（例如 0100→0111，0101→0110，1000→1111）；使用时把 5 位输入接地址 A4~A0，数据端 O3~O0 即输出。', 'For C=1 store Gray→binary (e.g. 0100→0111, 0101→0110, 1000→1111); connect the 5 inputs to A4–A0 and read O3–O0 as the output.', 'C=1 ではグレイ→2 進の関係で書込む（例：0100→0111、0101→0110、1000→1111）。5 入力を A4~A0 に接続し、O3~O0 を出力とする。', 'C=1이면 그레이→2진 관계로 저장(예: 0100→0111, 0101→0110, 1000→1111); 5입력을 A4~A0에 연결하고 O3~O0를 출력으로 사용.'),
          tex: String.raw`A_4A_3A_2A_1A_0=C\,I_3I_2I_1I_0,\qquad O_3O_2O_1O_0=D_3D_2D_1D_0`,
        },
      ],
      answerTex: String.raw`32\times4\ \text{bit ROM（}128\ \text{bit），5\ \text{根地址线，}4\ \text{根数据线}`,
    },
  ],
};

export default lecture;
