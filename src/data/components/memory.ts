import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'memory',
  course: 'digital',
  category: 'mixed',
  chapter: 'digital-7',
  order: 42,
  level: 'core',
  name: { zh: '半导体存储器', en: 'Semiconductor Memory', ja: '半導体メモリ', ko: '반도체 메모리' },
  alias: { zh: '存储器 / RAM 与 ROM / 内存芯片', en: 'Memory IC / RAM & ROM / SRAM & DRAM', ja: 'メモリ IC / RAM と ROM / SRAM・DRAM', ko: '메모리 IC / RAM과 ROM / SRAM·DRAM' },
  symbol: 'memory',
  tagline: {
    zh: '把 0 和 1 存进成千上万个微型“格子”里：容量 = 字数 × 位数。',
    en: 'Thousands of tiny cells that hold 0s and 1s — capacity is simply words × bits per word.',
    ja: '0 と 1 を何千もの小さな「マス」に蓄える部品。容量は「語数 × ビット数」で決まります。',
    ko: '0과 1을 수천 개의 작은 ‘칸’에 저장하는 부품. 용량은 ‘워드 수 × 비트 수’로 정해집니다.',
  },
  analogy: {
    zh: '把存储器想成一整面墙的寄存柜：每个柜子有一个编号（地址），柜子里放着一个 m 位的“包裹”（数据字），门口的管理员（地址译码器）按编号只打开其中一个柜子。ROM 像嵌在墙里的铭牌，出厂就刻好、平时只能看；RAM 像可以反复擦写的白板，但一停电字迹就全部消失。SRAM 每个柜子里是一个双稳态开关（6 只管子），只要通电就一直保持；DRAM 每个柜子里是一只会漏电的小水杯（1 只管子 + 1 只电容），要定期续水（刷新），而且每次查看都会把水带走一部分（破坏性读出）。',
    en: 'Think of memory as a wall of lockers: every locker has a number (its address) and holds one m-bit parcel (a data word), and the attendant at the door (the address decoder) opens exactly one locker for each address. ROM is like a nameplate set into the wall — written at the factory, only read in normal use. RAM is like a whiteboard you can rewrite endlessly, but every mark vanishes when the power goes off. In SRAM each locker holds a bistable switch (six transistors) that keeps its state as long as power is applied; in DRAM each locker holds a tiny leaky cup of charge (one transistor plus one capacitor) that must be topped up periodically (refresh) and loses some charge every time you look inside (destructive read).',
    ja: 'メモリを、壁一面に並んだ貸しロッカーだと考えてください。各ロッカーには番号（アドレス）があり、中には m ビットの荷物（データ語）が 1 つ入っています。入口の係員（アドレスデコーダ）が番号に応じて 1 つのロッカーだけを開けます。ROM は壁に埋め込まれた銘板のようなもので、工場で刻まれ、通常は読むだけです。RAM は何度でも書き換えられるホワイトボードのようですが、電源を切ると跡形もなく消えます。SRAM の各ロッカーには双安定スイッチ（トランジスタ 6 個）があり、通電中は状態を保ち続けます。DRAM の各ロッカーには少しずつ漏れる小さな水飲み場（トランジスタ 1 個＋コンデンサ 1 個）があり、定期的に水を足す（リフレッシュ）必要があり、覗くたびに水が減っていきます（破壊的読み出し）。',
    ko: '메모리를 벽면 가득한 사물함이라고 생각해 보세요. 사물함마다 번호(주소)가 있고, 안에는 m비트짜리 소포(데이터 워드) 하나가 들어 있습니다. 입구의 관리인(주소 디코더)이 번호에 따라 사물함 하나만 열어 줍니다. ROM은 벽에 박힌 명판처럼 공장에서 새겨져 평소에는 읽기만 합니다. RAM은 몇 번이고 지웠다 쓸 수 있는 화이트보드 같지만, 전원을 끄면 흔적도 없이 사라집니다. SRAM의 각 사물함에는 쌍안정 스위치(트랜지스터 6개)가 있어 전원이 들어오는 동안 상태를 계속 유지합니다. DRAM의 각 사물함에는 조금씩 새는 작은 물컵(트랜지스터 1개 + 커패시터 1개)이 있어 주기적으로 물을 채워야(리프레시) 하고, 들여다볼 때마다 물이 줄어듭니다(파괴적 읽기).',
  },
  overview: {
    zh: '半导体存储器是能存放大量二值信息（0/1）的芯片，由地址译码器、存储矩阵和读写控制电路组成。它分两大类：断电后数据不丢失的 ROM（只读存储器，正常工作时主要读出，包括掩膜 ROM、PROM、EPROM、EEPROM 和 Flash）与断电即丢失的 RAM（随机存取存储器，可高速随机读写，包括 SRAM 和 DRAM）。存储器的容量用“字数 × 每字位数”表示：n 根地址线对应 $2^n$ 个字，m 根数据线对应 m 位，例如 4096×8 位 = 32 Kbit = 4 KB，需要 12 根地址线和 8 根数据线。ROM 还能当查找表用：把 n 个输入变量接地址端、把真值表写入存储矩阵，就能直接实现任意 n 输入 m 输出的组合逻辑函数。关键提醒：RAM 掉电丢数据，PROM、EPROM、Flash 虽属 ROM 家族但写入慢、擦写次数有限，不能当高速 RAM 用；DRAM 必须配刷新电路，SRAM 速度快但集成度低、成本高。',
    en: 'Semiconductor memory is a chip family that stores large amounts of binary information (0s and 1s), built from an address decoder, a storage matrix and read/write control circuits. It splits into two camps: ROM (read-only memory), which keeps its contents without power and is mainly read in normal operation (mask ROM, PROM, EPROM, EEPROM and Flash), and RAM (random-access memory), which loses everything on power-off but reads and writes at high speed (SRAM and DRAM). Capacity is quoted as words × bits per word: n address lines select $2^n$ words and m data lines carry m bits, so a 4096×8 device stores 32 Kbit = 4 KB and needs 12 address lines and 8 data lines. ROM also doubles as a lookup table: wire n input variables to the address pins, program the truth table into the array, and you have any n-input, m-output combinational function. Key caveats: RAM is volatile; PROM, EPROM and Flash belong to the ROM family and write slowly with limited erase cycles, so they cannot replace high-speed RAM; DRAM needs refresh circuitry, while SRAM is fast but less dense and more expensive.',
    ja: '半導体メモリは大量の 2 値情報（0/1）を蓄える IC で、アドレスデコーダ、記憶マトリクス、読み書き制御回路から構成されます。大きく 2 系統あります。電源を切っても内容が消えない ROM（読み出し専用メモリ。通常は読み出し中心で、マスク ROM、PROM、EPROM、EEPROM、フラッシュを含む）と、電源を切ると内容が失われる代わりに高速なランダム読み書きができる RAM（ランダムアクセスメモリ。SRAM と DRAM を含む）です。容量は「語数 × 1 語のビット数」で表します。n 本のアドレス線で $2^n$ 語を選び、m 本のデータ線で m ビットを扱うので、4096×8 ビットなら 32 Kbit = 4 KB、アドレス線 12 本とデータ線 8 本が必要です。ROM はルックアップテーブルとしても使えます。n 個の入力変数をアドレス端子に接続し、真理値表を記憶マトリクスに書き込めば、任意の n 入力 m 出力の組合せ論理関数をそのまま実現できます。注意点として、RAM は揮発性であり、PROM・EPROM・フラッシュは ROM ファミリですが書き込みが遅く消去回数に制限があるため高速 RAM の代わりにはなりません。また DRAM にはリフレッシュ回路が必要で、SRAM は高速ですが集積度が低く高価です。',
    ko: '반도체 메모리는 0과 1이라는 2진 정보를 대량으로 저장하는 칩으로, 주소 디코더·기억 행렬·읽기/쓰기 제어 회로로 구성됩니다. 크게 두 갈래입니다. 전원을 꺼도 내용이 남는 ROM(읽기 전용 메모리, 평소에는 주로 읽으며 마스크 ROM·PROM·EPROM·EEPROM·플래시 포함)과, 전원을 끄면 내용이 사라지지만 고속 랜덤 읽기/쓰기가 가능한 RAM(랜덤 액세스 메모리, SRAM·DRAM 포함)입니다. 용량은 ‘워드 수 × 워드당 비트 수’로 나타냅니다. 주소 선 n개로 $2^n$개의 워드를 고르고 데이터 선 m개로 m비트를 나르므로, 4096×8비트는 32 Kbit = 4 KB이며 주소 선 12개, 데이터 선 8개가 필요합니다. ROM은 룩업 테이블로도 쓸 수 있습니다. 입력 변수 n개를 주소 핀에 연결하고 진리표를 기억 행렬에 기록하면 임의의 n입력 m출력 조합 논리 함수를 그대로 구현할 수 있습니다. 주의할 점은 RAM은 휘발성이고, PROM·EPROM·플래시는 ROM 계열이지만 쓰기가 느리고 지우기 횟수에 한계가 있어 고속 RAM을 대신하지 못한다는 것입니다. 또 DRAM에는 리프레시 회로가 필요하고, SRAM은 빠르지만 집적도가 낮고 비쌉니다.',
  },
  principle: [
    {
      title: { zh: '① 基本概念：字、地址与容量', en: '① Core ideas: words, addresses and capacity', ja: '① 基本概念：語、アドレス、容量', ko: '① 기본 개념: 워드, 주소, 용량' },
      text: {
        zh: '计算机要处理大量数据，不可能把每个 0/1 都单独拉一根线，于是把 m 位二进制打包成一个“字”（word），给每个字编一个地址，用 n 根地址线从 $2^n$ 个字里选中一个。存储容量就是“字数 × 位数”：$M=2^n\\times m$（位），除以 8 得到字节数。举个例子：4096×8 位的存储器，$4096=2^{12}$，所以需要 12 根地址线 A0–A11 和 8 根数据线 D0–D7，容量为 $4096\\times 8=32768$ 位 = 32 Kbit = 4 KB；同理 62256 是 32K×8 位 SRAM（15 根地址线、8 根数据线，256 Kbit = 32 KB）。读写时地址经译码器选中唯一一个字，数据线把它送出或写入，读/写控制信号决定数据流向。',
        en: 'A computer handles too much data to run a separate wire to every 0 and 1, so it bundles m bits into a word, gives each word an address, and uses n address lines to pick one of $2^n$ words. Capacity is words × bits per word: $M=2^n\\times m$ bits, and dividing by eight gives bytes. For example, a 4096×8 memory has $4096=2^{12}$, so it needs 12 address lines A0–A11 and 8 data lines D0–D7, and stores $4096\\times 8=32768$ bits = 32 Kbit = 4 KB; likewise the 62256 is a 32K×8 SRAM with 15 address lines and 8 data lines, 256 Kbit = 32 KB. During an access the address decoder selects exactly one word, the data lines carry it out or in, and the read/write control signals decide which direction the data flows.',
        ja: 'コンピュータは大量のデータを扱うため、0/1 ごとに 1 本ずつ配線するわけにはいきません。そこで m ビットをまとめて 1 つの「語」（ワード）とし、語ごとにアドレスを付けて、n 本のアドレス線で $2^n$ 語の中から 1 語を選びます。記憶容量は「語数 × ビット数」、$M=2^n\\times m$ ビットで、8 で割ればバイト数になります。例：4096×8 ビットのメモリは $4096=2^{12}$ なので、アドレス線 A0〜A11 の 12 本とデータ線 D0〜D7 の 8 本が必要で、容量は $4096\\times 8=32768$ ビット = 32 Kbit = 4 KB です。同様に 62256 は 32K×8 ビットの SRAM（アドレス線 15 本、データ線 8 本、256 Kbit = 32 KB）です。読み書きではアドレスデコーダがただ 1 つの語を選び、データ線がそれを出し入れし、読み書き制御信号がデータの向きを決めます。',
        ko: '컴퓨터는 데이터가 너무 많아 0과 1마다 선을 따로 뽑을 수 없으므로 m비트를 묶어 하나의 ‘워드(word)’로 만들고, 워드마다 주소를 붙여 n개의 주소 선으로 $2^n$개 워드 중 하나를 고릅니다. 용량은 ‘워드 수 × 비트 수’, 즉 $M=2^n\\times m$비트이고 8로 나누면 바이트 수가 됩니다. 예를 들어 4096×8 메모리는 $4096=2^{12}$이므로 주소 선 A0~A11 12개와 데이터 선 D0~D7 8개가 필요하며, 용량은 $4096\\times 8=32768$비트 = 32 Kbit = 4 KB입니다. 마찬가지로 62256은 32K×8 SRAM(주소 선 15개, 데이터 선 8개, 256 Kbit = 32 KB)입니다. 읽기/쓰기 때 주소 디코더가 워드 하나만 고르고, 데이터 선이 그 내용을 내보내거나 받아들이며, 읽기/쓰기 제어 신호가 데이터 방향을 정합니다.',
      },
    },
    {
      title: { zh: '② ROM 的结构与类型：掉电不丢的固定信息', en: '② ROM structure and family: fixed information that survives power-off', ja: '② ROM の構造と種類：電源を切っても消えない固定情報', ko: '② ROM의 구조와 종류: 전원을 꺼도 남는 고정 정보' },
      text: {
        zh: 'ROM 由地址译码器、存储矩阵和输出控制电路三部分组成，正常工作时只读不写，断电后内容不丢失。按写入方式分为：掩膜 ROM（芯片出厂时由掩膜版写入，不可更改，适合大批量固定程序）；PROM（用户可编程一次，靠熔丝烧断或反熔丝写入）；EPROM（用浮栅 MOS 管存储电荷，可用紫外线擦除后重写）；EEPROM（电擦除，可按字节改写，擦写次数有限）；Flash（闪存，按块擦除、密度高、成本低，广泛用于固件和 U 盘）。ROM 的存储矩阵可以理解为一张“真值表”：字线与位线的交点有没有器件（或浮栅是否注入了电荷）决定该位存 1 还是 0；输出端常带三态门，OE′=1 时输出高阻，允许多片分时挂到同一数据总线上。',
        en: 'ROM consists of three blocks — address decoder, storage matrix and output control — and in normal operation it is only read, never written; its contents survive power-off. By how they are written, the family includes mask ROM (pattern fixed by a mask at the factory, ideal for high-volume fixed code), PROM (user-programmable once by blowing fuses or anti-fuses), EPROM (stores charge on floating-gate MOS transistors and can be erased with ultraviolet light and rewritten), EEPROM (electrically erasable, byte-rewritable, with a finite number of cycles) and Flash (block-erased, high density and low cost, widely used for firmware and USB drives). Think of the storage matrix as a truth table: whether a device sits at a word-line/bit-line crosspoint (or whether a floating gate holds charge) decides if that bit stores 1 or 0. Output stages usually include a three-state buffer: with OE′=1 the output is high impedance, so several chips can share one data bus in turn.',
        ja: 'ROM はアドレスデコーダ、記憶マトリクス、出力制御回路の 3 つからなり、通常は読み出し専用で、電源を切っても内容は消えません。書き込み方式による分類は次のとおりです。マスク ROM（工場でマスクによって書き込まれ変更不可。大量生産の固定プログラム向け）、PROM（ヒューズ溶断やアンチヒューズでユーザーが 1 回だけ書き込める）、EPROM（浮遊ゲート MOS に電荷を蓄え、紫外線で消去して書き直せる）、EEPROM（電気的に消去でき、バイト単位で書き換え可能だが書き換え回数に上限がある）、フラッシュ（ブロック単位で消去し、高密度・低コストでファームウェアや USB メモリに広く使われる）。記憶マトリクスは真理値表のようなもので、ワード線とビット線の交点に素子があるか（浮遊ゲートに電荷が入っているか）で 1 か 0 が決まります。出力段には 3 ステートバッファが付くことが多く、OE′=1 のときハイインピーダンスになり、複数チップが同じデータバスを順番に共有できます。',
        ko: 'ROM은 주소 디코더, 기억 행렬, 출력 제어 회로 세 부분으로 이루어지며 평소에는 읽기만 하고, 전원을 꺼도 내용이 사라지지 않습니다. 기록 방식에 따라 마스크 ROM(공장에서 마스크로 패턴을 새겨 변경 불가, 대량 생산 고정 프로그램에 적합), PROM(퓨즈를 끊거나 안티퓨즈로 사용자가 한 번만 기록), EPROM(플로팅 게이트 MOS에 전하를 저장하고 자외선으로 지워 다시 기록), EEPROM(전기적으로 지우며 바이트 단위 재기록 가능하지만 횟수 제한 있음), 플래시(블록 단위로 지우고 집적도가 높고 저렴해 펌웨어와 USB 메모리에 널리 사용)로 나뉩니다. 기억 행렬은 진리표라고 생각하면 됩니다. 워드 선과 비트 선의 교차점에 소자가 있는지(또는 플로팅 게이트에 전하가 들어 있는지)에 따라 그 비트가 1인지 0인지 정해집니다. 출력단에는 보통 3상태 버퍼가 있어 OE′=1이면 출력이 하이 임피던스가 되므로 여러 칩이 같은 데이터 버스를 번갈아 공유할 수 있습니다.',
      },
    },
    {
      title: { zh: '③ ROM 当查找表：用存储器实现组合逻辑', en: '③ ROM as a lookup table: combinational logic from memory', ja: '③ ROM をルックアップテーブルに：メモリで組合せ論理を実現', ko: '③ ROM을 룩업 테이블로: 메모리로 조합 논리 구현' },
      text: {
        zh: '只要把 n 个输入变量接到地址端，把输出函数值按地址写进存储矩阵，ROM 就变成一张查找表（LUT）：输入一组变量，地址译码器选中对应字，数据端立刻给出这组输入下的输出，不需要门电路化简。例如实现三变量多数表决 $F=AB+BC+AC$，用 8×1 位 ROM：地址 ABC 为 011、101、110、111 的单元写 1，其余写 0；输入 110 时选中第 6 个字，输出 1，与“至少两票通过”一致。再如 4 位二进制码转格雷码，用 16×4 位 ROM，把 0000–1111 作为地址、对应格雷码作为数据即可。因为容量是 $2^n\\times m$，n 每增加 1 位字数就翻倍——这正是 ROM 适合多输出、真值表固定的逻辑，而 FPGA 内部也用查找表来实现任意组合逻辑的原因。',
        en: 'Wire n input variables to the address pins and program the output function into the storage matrix, and a ROM becomes a lookup table (LUT): for each input combination the address decoder selects the matching word and the data pins immediately present the output, with no gate-level simplification needed. For example, a three-variable majority function $F=AB+BC+AC$ fits in an 8×1 ROM: write 1 at addresses ABC = 011, 101, 110 and 111, and 0 everywhere else; input 110 selects word 6 and outputs 1, matching “at least two votes pass”. Likewise a 4-bit binary-to-Gray converter is a 16×4 ROM with 0000–1111 as addresses and the Gray codes as data. Because capacity is $2^n\\times m$, each extra input bit doubles the word count — which is why ROM suits multi-output functions with a fixed truth table, and why FPGAs use lookup tables internally to build arbitrary combinational logic.',
        ja: 'n 個の入力変数をアドレス端子に接続し、出力関数の値をアドレス順に記憶マトリクスへ書き込めば、ROM はルックアップテーブル（LUT）になります。入力の組み合わせに対してアドレスデコーダが対応する語を選び、データ端子がその出力をすぐに出すので、ゲートレベルの簡単化は不要です。たとえば 3 変数の多数決関数 $F=AB+BC+AC$ は 8×1 ビット ROM で実現できます。アドレス ABC が 011、101、110、111 のセルに 1、それ以外に 0 を書き込みます。入力 110 では 6 番目の語が選ばれて出力 1 となり、「2 票以上で可決」と一致します。4 ビット 2 進コードからグレイコードへの変換なら、16×4 ビット ROM のアドレスに 0000〜1111、データにグレイコードを置くだけです。容量が $2^n\\times m$ なので、入力が 1 ビット増えると語数は倍になります。これが、真理値表が固定で多出力の関数に ROM が向く理由であり、FPGA の内部でもルックアップテーブルで任意の組合せ論理を作る理由です。',
        ko: '입력 변수 n개를 주소 핀에 연결하고 출력 함수값을 주소 순서대로 기억 행렬에 기록하면 ROM은 룩업 테이블(LUT)이 됩니다. 입력 조합이 들어오면 주소 디코더가 해당 워드를 고르고 데이터 핀이 그 출력을 곧바로 내보내므로 게이트 수준의 간소화가 필요 없습니다. 예를 들어 3변수 다수결 함수 $F=AB+BC+AC$는 8×1비트 ROM 하나로 구현합니다. 주소 ABC가 011, 101, 110, 111인 칸에 1, 나머지에 0을 씁니다. 입력 110이면 6번 워드가 선택되어 출력 1이 나오며 ‘두 표 이상이면 통과’와 맞습니다. 4비트 2진 코드를 그레이 코드로 바꾸는 일은 16×4비트 ROM의 주소에 0000~1111, 데이터에 그레이 코드를 넣으면 끝납니다. 용량이 $2^n\\times m$이므로 입력이 1비트 늘 때마다 워드 수가 두 배가 됩니다. 그래서 ROM은 진리표가 고정된 다출력 함수에 잘 맞고, FPGA 내부에서도 룩업 테이블로 임의의 조합 논리를 만듭니다.',
      },
    },
    {
      title: { zh: '④ SRAM：6 管双稳态单元，快但占地大', en: '④ SRAM: a six-transistor bistable cell — fast but bulky', ja: '④ SRAM：6 トランジスタの双安定セル、高速だが面積大', ko: '④ SRAM: 6트랜지스터 쌍안정 셀, 빠르지만 면적이 큼' },
      text: {
        zh: 'SRAM 的每个存储单元由 6 只 MOS 管组成：T1–T4 构成两个交叉耦合的反相器，形成双稳态触发器，只要通电就靠正反馈保持 1 位；T5、T6 是受行选线控制的门控管，把存储节点接到一对互补位线上。由于状态是主动锁存的，SRAM 不需要刷新，读写速度很快（典型存取时间几十纳秒），但每位 6 只管子使集成度较低、成本较高，因此常用来做 CPU 的高速缓存 Cache。读写方向由控制信号决定：CE′ 为片选（低有效，CE′=1 时芯片不工作、数据线高阻），WE′ 为写使能（WE′=0 写、WE′=1 读），OE′ 为输出使能（读时 OE′=0 才把数据送到 I/O 引脚）。读操作的关键时序是地址有效到数据稳定的地址存取时间 $t_{AA}$，写操作则要满足地址、数据对写脉冲的建立与保持时间。',
        en: 'Each SRAM cell uses six MOS transistors: T1–T4 form two cross-coupled inverters, a bistable latch that holds one bit by positive feedback as long as power is present, while T5 and T6 are access transistors gated by the row-select line that connect the storage nodes to a pair of complementary bit lines. Because the state is actively latched, SRAM needs no refresh and accesses very quickly (typically tens of nanoseconds), but six transistors per bit keep density low and cost high, which is why SRAM serves as CPU cache. Control signals set the direction: CE′ is chip enable (active low; with CE′=1 the chip is deselected and its data pins are high impedance), WE′ is write enable (WE′=0 writes, WE′=1 reads), and OE′ is output enable (during a read, OE′=0 must be low to drive the I/O pins). The key read timing is the address access time $t_{AA}$ from valid address to valid data; writes must meet address and data setup and hold times around the write pulse.',
        ja: 'SRAM の各セルは 6 個の MOS トランジスタでできています。T1〜T4 は交差結合した 2 つのインバータを構成し、通電中は正帰還で 1 ビットを保つ双安定ラッチになります。T5、T6 は行選択線で制御されるアクセストランジスタで、記憶ノードを相補的な 2 本のビット線に接続します。状態を積極的に保持するので SRAM はリフレッシュ不要で、読み書きは非常に高速（典型的なアクセス時間は数十 ns）ですが、1 ビットに 6 個のトランジスタを使うため集積度が低く高価です。だからこそ CPU の高速キャッシュ（Cache）に使われます。読み書きの向きは制御信号で決まります。CE′ はチップイネーブル（アクティブ Low。CE′=1 では非選択でデータ端子はハイインピーダンス）、WE′ は書き込みイネーブル（WE′=0 で書き込み、WE′=1 で読み出し）、OE′ は出力イネーブル（読み出し時は OE′=0 でないと I/O 端子にデータを出しません）。読み出しの重要なタイミングはアドレス有効からデータ確定までのアドレスアクセス時間 $t_{AA}$ で、書き込みではアドレスとデータが書き込みパルスに対してセットアップ・ホールド時間を満たす必要があります。',
        ko: 'SRAM의 각 셀은 MOS 트랜지스터 6개로 이루어집니다. T1~T4는 교차 결합한 인버터 두 개를 만들어, 전원이 있는 동안 정궤환으로 1비트를 유지하는 쌍안정 래치가 됩니다. T5, T6은 행 선택 선으로 제어되는 접근 트랜지스터로, 저장 노드를 상보 비트 선 두 개에 연결합니다. 상태를 능동적으로 붙잡고 있으므로 SRAM은 리프레시가 필요 없고 읽기/쓰기가 매우 빠르지만(보통 수십 ns의 액세스 시간), 비트당 트랜지스터 6개 때문에 집적도가 낮고 비쌉니다. 그래서 CPU의 고속 캐시(Cache)로 쓰입니다. 읽기/쓰기 방향은 제어 신호가 정합니다. CE′는 칩 선택(액티브 로우, CE′=1이면 칩이 선택되지 않아 데이터 핀이 하이 임피던스), WE′는 쓰기 인에이블(WE′=0이면 쓰기, WE′=1이면 읽기), OE′는 출력 인에이블(읽기 때 OE′=0이어야 I/O 핀으로 데이터를 내보냄)입니다. 읽기의 핵심 타이밍은 주소가 유효해진 뒤 데이터가 안정될 때까지의 주소 액세스 시간 $t_{AA}$이고, 쓰기에서는 주소와 데이터가 쓰기 펄스에 대해 셋업·홀드 시간을 지켜야 합니다.',
      },
    },
    {
      title: { zh: '⑤ DRAM：1 管 1 容，密而“健忘”', en: '⑤ DRAM: one transistor and one capacitor — dense but forgetful', ja: '⑤ DRAM：1 トランジスタ＋1 コンデンサ、高密度だが「忘れっぽい」', ko: '⑤ DRAM: 1트랜지스터+1커패시터, 고밀도지만 잘 잊음' },
      text: {
        zh: 'DRAM 的每个单元只有 1 只 MOS 管 T 和 1 只电容 C：电容充电表示 1、放电表示 0，T 作为开关受行选线控制，把电容接到位线。它比 6 管 SRAM 小得多，同样面积能存更多位、成本更低，所以计算机主存（内存条）几乎都用 DRAM。代价有三：第一，电容会漏电，必须周期性刷新——按行读出再原样写回，典型要求在 64 ms 内把所有行刷新一遍（如 4096 行约每 15.6 µs 刷新一行）；第二，读出是破坏性的——电容电荷分给位线后电压被破坏，灵敏放大器判出 0/1 后必须立刻回写刷新；第三，读写较慢且需要刷新控制电路，没有 SRAM 那样简单。工程上把同步接口加到 DRAM 上就得到 SDRAM/DDR，通过突发传输与预取提高带宽。',
        en: 'Each DRAM cell contains just one MOS transistor T and one capacitor C: a charged capacitor stores 1, a discharged one stores 0, and T acts as a switch controlled by the row-select line that connects C to the bit line. The cell is far smaller than the six-transistor SRAM cell, packing more bits into the same area at lower cost, which is why main memory modules are almost all DRAM. Three costs come with it. First, the capacitor leaks, so every row must be refreshed periodically — read out and written back unchanged — typically all rows within 64 ms (for 4096 rows, one row about every 15.6 µs). Second, the read is destructive: sharing charge with the bit line disturbs the capacitor voltage, so the sense amplifier must write the detected 0 or 1 straight back. Third, access is slower and needs refresh-control circuitry, unlike the simple SRAM. Adding a synchronous interface to DRAM gives SDRAM/DDR, which raises bandwidth through burst transfers and prefetching.',
        ja: 'DRAM のセルは MOS トランジスタ T 1 個とコンデンサ C 1 個だけです。コンデンサに電荷があると 1、放電していれば 0 を表し、T は行選択線で制御されるスイッチとして C をビット線につなぎます。6 トランジスタの SRAM セルよりはるかに小さく、同じ面積でより多くのビットを安く蓄えられるので、コンピュータの主記憶（メモリモジュール）はほぼ DRAM です。その代償は 3 つあります。第 1 に、コンデンサは漏電するので周期的なリフレッシュが必要で、行を読み出してそのまま書き戻します。典型例では 64 ms 以内に全行をリフレッシュします（4096 行なら約 15.6 µs ごとに 1 行）。第 2 に、読み出しは破壊的です。コンデンサの電荷がビット線に分けられて電圧が崩れるため、センスアンプが 0/1 を判定したらすぐに書き戻してリフレッシュします。第 3 に、読み書きが遅くリフレッシュ制御回路も必要で、SRAM のように単純ではありません。DRAM に同期インタフェースを付けたものが SDRAM／DDR で、バースト転送とプリフェッチで帯域を高めます。',
        ko: 'DRAM의 각 셀에는 MOS 트랜지스터 T 하나와 커패시터 C 하나만 있습니다. 커패시터에 전하가 있으면 1, 방전되어 있으면 0을 뜻하고, T는 행 선택 선으로 제어되는 스위치로 C를 비트 선에 연결합니다. 6트랜지스터 SRAM 셀보다 훨씬 작아 같은 면적에 더 많은 비트를 저렴하게 담을 수 있으므로 컴퓨터 주기억장치(메모리 모듈)는 거의 다 DRAM입니다. 그 대가는 세 가지입니다. 첫째, 커패시터가 새므로 주기적 리프레시가 필요합니다. 행을 읽어 그대로 다시 쓰며, 보통 64 ms 안에 모든 행을 리프레시합니다(4096행이면 약 15.6 µs마다 한 행). 둘째, 읽기가 파괴적입니다. 커패시터 전하가 비트 선으로 나뉘며 전압이 흐트러지므로 감지 증폭기가 0/1을 판정한 뒤 곧바로 다시 써서 리프레시해야 합니다. 셋째, 읽기/쓰기가 느리고 리프레시 제어 회로가 필요해 SRAM처럼 단순하지 않습니다. DRAM에 동기 인터페이스를 붙인 것이 SDRAM/DDR이며 버스트 전송과 프리페치로 대역폭을 높입니다.',
      },
    },
    {
      title: { zh: '⑥ 容量扩展与系统连接：位扩展、字扩展、字位同时扩展', en: '⑥ Expanding capacity and wiring into a system: bit, word and combined expansion', ja: '⑥ 容量拡張とシステム接続：ビット拡張・ワード拡張・同時拡張', ko: '⑥ 용량 확장과 시스템 연결: 비트 확장, 워드 확장, 동시 확장' },
      text: {
        zh: '单片容量不够时就要扩展。位扩展（字数不变、位数增加）：把各片的地址线、片选、读写控制线全部并联，数据线分别接到数据总线的不同位——例如用 1K×4 芯片组成 1K×8 需要 2 片，地址线仍为 10 根。字扩展（位数不变、字数增加）：各片数据线并联，低位地址接到所有芯片，高位地址经译码器（如 74HC139/74HC138）产生各片的片选——例如用 1K×8 组成 4K×8 需要 4 片，地址线由 10 根增为 12 根，高 2 位 A11、A10 经 2 线-4 线译码器产生 4 个片选。两者同时做时芯片数为 $(总字数/单片字数)\\times(总位数/单片位数)$，例如 1K×4 组成 4K×8 需要 $4\\times 2=8$ 片、地址线 12 根；256×4 组成 512×8 需要 $2\\times 2=4$ 片，新增的最高位地址 A8 用来产生两组的片选。系统里 CPU 通过地址总线、数据总线和读写控制线与这些芯片相连，并由片选译码决定当前访问哪一片。',
        en: 'When one chip is not enough, you expand. Bit expansion keeps the word count and widens the word: all chips share the address lines, chip select and read/write controls in parallel, while their data pins go to different bit positions of the data bus — for example, two 1K×4 chips make 1K×8 and the address bus stays at 10 lines. Word expansion keeps the word width and adds words: data lines are paralleled, low-order address lines go to every chip, and high-order address lines drive a decoder (such as the 74HC139 or 74HC138) that generates each chip’s select — for example, four 1K×8 chips make 4K×8, the address bus grows from 10 to 12 lines, and A11, A10 feed a 2-to-4 decoder that produces four chip selects. Doing both at once needs $(\\text{total words}/\\text{words per chip})\\times(\\text{total bits}/\\text{bits per chip})$ chips: 1K×4 chips to build 4K×8 need $4\\times 2=8$ chips and 12 address lines; 256×4 chips to build 512×8 need $2\\times 2=4$ chips, with the new top address bit A8 selecting between the two groups. In a system the CPU connects to these chips through the address bus, data bus and read/write control lines, and chip-select decoding decides which chip is being accessed.',
        ja: '1 個のチップで足りなければ拡張します。ビット拡張は語数を変えずに 1 語のビット数を増やす方法です。各チップのアドレス線、チップ選択、読み書き制御線をすべて並列に接続し、データ端子をデータバスの異なるビット位置に振り分けます。たとえば 1K×4 のチップ 2 個で 1K×8 を作れ、アドレス線は 10 本のままです。ワード拡張はビット数を変えずに語数を増やす方法です。データ線を並列にし、下位アドレスを全チップへ、上位アドレスをデコーダ（74HC139 や 74HC138 など）に入れて各チップの選択信号を作ります。たとえば 1K×8 のチップ 4 個で 4K×8 を作る場合、アドレス線は 10 本から 12 本に増え、上位 2 ビット A11、A10 が 2 線-4 線デコーダで 4 本のチップ選択になります。両方を同時に行うときのチップ数は $(総語数/1 チップの語数)\\times(総ビット数/1 チップのビット数)$ です。1K×4 で 4K×8 を作るには $4\\times 2=8$ 個、アドレス線 12 本。256×4 で 512×8 を作るには $2\\times 2=4$ 個で、新しく増えた最上位アドレス A8 が 2 組の選択に使われます。システムでは CPU がアドレスバス、データバス、読み書き制御線でこれらのチップにつながり、チップ選択の復号がどのチップをアクセスするかを決めます。',
        ko: '칩 하나로 부족하면 확장합니다. 비트 확장은 워드 수를 그대로 두고 워드 폭을 넓히는 방법입니다. 모든 칩의 주소 선, 칩 선택, 읽기/쓰기 제어 선을 병렬로 묶고, 데이터 핀은 데이터 버스의 서로 다른 비트 위치에 연결합니다. 예를 들어 1K×4 칩 두 개로 1K×8을 만들며 주소 선은 10개 그대로입니다. 워드 확장은 비트 폭을 그대로 두고 워드 수를 늘리는 방법입니다. 데이터 선을 병렬로 묶고, 하위 주소 선은 모든 칩에 보내며, 상위 주소 선은 디코더(74HC139나 74HC138 등)를 거쳐 각 칩의 선택 신호를 만듭니다. 예를 들어 1K×8 칩 네 개로 4K×8을 만들면 주소 선이 10개에서 12개로 늘고, 상위 2비트 A11, A10이 2선-4선 디코더를 통해 네 개의 칩 선택 신호가 됩니다. 두 가지를 동시에 할 때 칩 수는 $(\\text{전체 워드 수}/\\text{칩당 워드 수})\\times(\\text{전체 비트 수}/\\text{칩당 비트 수})$입니다. 1K×4로 4K×8을 만들려면 $4\\times 2=8$개, 주소 선 12개가 필요합니다. 256×4로 512×8을 만들려면 $2\\times 2=4$개이며, 새로 늘어난 최상위 주소 A8이 두 그룹의 칩 선택을 만듭니다. 시스템에서 CPU는 주소 버스, 데이터 버스, 읽기/쓰기 제어 선으로 이 칩들에 연결되고, 칩 선택 디코딩이 어느 칩을 액세스할지 정합니다.',
      },
    },
  ],
  pins: [
    { name: 'A0–A14', role: { zh: '地址输入（62256 共 15 根）：决定访问 $2^{15}=32768$ 个字中的哪一个。', en: 'Address inputs (15 lines on the 62256): select one of $2^{15}=32768$ words.', ja: 'アドレス入力（62256 では 15 本）：$2^{15}=32768$ 語のどれを選ぶかを決めます。', ko: '주소 입력(62256은 15개): $2^{15}=32768$개 워드 중 어느 것을 선택할지 정합니다.' } },
    { name: 'I/O0–I/O7', role: { zh: '8 位双向数据引脚：读时输出数据（三态），写时输入数据；未选中时呈高阻。', en: '8-bit bidirectional data pins: outputs data on reads (three-state) and accepts data on writes; high impedance when deselected.', ja: '8 ビット双方向データ端子：読み出し時はデータを出力（3 ステート）、書き込み時はデータを入力し、非選択時はハイインピーダンスになります。', ko: '8비트 양방향 데이터 핀: 읽을 때 데이터를 출력(3상태)하고 쓸 때 데이터를 입력받으며, 선택되지 않으면 하이 임피던스가 됩니다.' } },
    { name: 'CE′', role: { zh: '片选（62256 引脚 20，低有效）：CE′=0 芯片才被选中；CE′=1 时不工作、数据脚高阻。', en: 'Chip enable (62256 pin 20, active low): the chip responds only when CE′=0; with CE′=1 it is deselected and data pins float.', ja: 'チップイネーブル（62256 の 20 番、アクティブ Low）：CE′=0 のときだけ選択され、CE′=1 では非選択でデータ端子はハイインピーダンスです。', ko: '칩 선택(62256 20번, 액티브 로우): CE′=0일 때만 선택되고 CE′=1이면 선택되지 않아 데이터 핀이 하이 임피던스가 됩니다.' } },
    { name: 'WE′', role: { zh: '写使能（62256 引脚 27，低有效）：CE′ 有效时，WE′=0 写入，WE′=1 读出。', en: 'Write enable (62256 pin 27, active low): with CE′ active, WE′=0 writes and WE′=1 reads.', ja: '書き込みイネーブル（62256 の 27 番、アクティブ Low）：CE′ 有効時、WE′=0 で書き込み、WE′=1 で読み出しです。', ko: '쓰기 인에이블(62256 27번, 액티브 로우): CE′가 유효할 때 WE′=0이면 쓰기, WE′=1이면 읽기입니다.' } },
    { name: 'OE′', role: { zh: '输出使能（62256 引脚 22，低有效）：读操作时 OE′=0 才把数据驱动到 I/O 引脚；OE′=1 时输出高阻。', en: 'Output enable (62256 pin 22, active low): during a read, OE′=0 drives data onto the I/O pins; OE′=1 leaves them high impedance.', ja: '出力イネーブル（62256 の 22 番、アクティブ Low）：読み出し時は OE′=0 でのみデータを I/O 端子へ出力し、OE′=1 ではハイインピーダンスです。', ko: '출력 인에이블(62256 22번, 액티브 로우): 읽기 때 OE′=0이어야 데이터를 I/O 핀으로 출력하며, OE′=1이면 하이 임피던스입니다.' } },
    { name: 'VCC', role: { zh: '电源（62256 引脚 28）：+5 V 供电；断电后 SRAM 数据丢失。', en: 'Supply (62256 pin 28): +5 V; SRAM contents are lost when power is removed.', ja: '電源（62256 の 28 番）：+5 V。電源を切ると SRAM の内容は失われます。', ko: '전원(62256 28번): +5 V. 전원을 끄면 SRAM 내용은 사라집니다.' } },
    { name: 'GND', role: { zh: '地（62256 引脚 14）：0 V 参考点。', en: 'Ground (62256 pin 14): 0 V reference.', ja: 'グランド（62256 の 14 番）：0 V の基準です。', ko: '접지(62256 14번): 0 V 기준점입니다.' } },
  ],
  specs: [
    { label: { zh: '容量与组织', en: 'Capacity and organization', ja: '容量と構成', ko: '용량과 구성' }, value: { zh: '62256：32K×8 位 = 256 Kbit = 32 KB', en: '62256: 32K×8 bits = 256 Kbit = 32 KB', ja: '62256：32K×8 ビット = 256 Kbit = 32 KB', ko: '62256: 32K×8비트 = 256 Kbit = 32 KB' } },
    { label: { zh: '地址/数据线', en: 'Address/data lines', ja: 'アドレス／データ線', ko: '주소/데이터 선' }, value: { zh: '62256：15 根地址 A0–A14，8 根双向数据 I/O0–I/O7，28 引脚 DIP', en: '62256: 15 address lines A0–A14, 8 bidirectional data lines I/O0–I/O7, 28-pin DIP', ja: '62256：アドレス 15 本 A0〜A14、双方向データ 8 本 I/O0〜I/O7、28 ピン DIP', ko: '62256: 주소 15개 A0~A14, 양방향 데이터 8개 I/O0~I/O7, 28핀 DIP' } },
    { label: { zh: '存取时间', en: 'Access time', ja: 'アクセス時間', ko: '액세스 시간' }, value: { zh: 'SRAM 典型 10–70 ns；DRAM 行存取约几十 ns', en: 'SRAM typically 10–70 ns; DRAM row access tens of ns', ja: 'SRAM は典型 10〜70 ns、DRAM の行アクセスは数十 ns', ko: 'SRAM 보통 10~70 ns, DRAM 행 액세스는 수십 ns' } },
    { label: { zh: '刷新要求', en: 'Refresh requirement', ja: 'リフレッシュ要件', ko: '리프레시 요구' }, value: { zh: 'SRAM 无需刷新；DRAM 周期性刷新（典型 64 ms 内刷新全部行）', en: 'SRAM needs no refresh; DRAM refreshes periodically (typically all rows within 64 ms)', ja: 'SRAM は不要、DRAM は周期的にリフレッシュ（典型は 64 ms 以内に全行）', ko: 'SRAM은 불필요, DRAM은 주기적 리프레시(보통 64 ms 안에 모든 행)' } },
    { label: { zh: '易失性与保持', en: 'Volatility and retention', ja: '揮発性と保持', ko: '휘발성과 보존' }, value: { zh: 'RAM 掉电丢数据；ROM/EEPROM/Flash 掉电保持（典型 10–20 年）', en: 'RAM loses data on power-off; ROM/EEPROM/Flash retain it (typically 10–20 years)', ja: 'RAM は電源断で消失、ROM／EEPROM／フラッシュは保持（典型 10〜20 年）', ko: 'RAM은 전원을 끄면 소실, ROM/EEPROM/플래시는 보존(보통 10~20년)' } },
    { label: { zh: '擦写寿命', en: 'Erase/write endurance', ja: '書き換え寿命', ko: '지우기/쓰기 수명' }, value: { zh: 'EEPROM/Flash 约 $10^4$–$10^6$ 次擦写（按型号）', en: 'EEPROM/Flash about $10^4$–$10^6$ erase/write cycles depending on part', ja: 'EEPROM／フラッシュは約 $10^4$〜$10^6$ 回（品番による）', ko: 'EEPROM/플래시 약 $10^4$~$10^6$회(부품에 따라)' } },
  ],
  formulas: [
    {
      title: { zh: '字数、容量与地址/数据线', en: 'Words, capacity, address and data lines', ja: '語数・容量・アドレス線／データ線', ko: '워드 수, 용량, 주소/데이터 선' },
      tex: String.raw`\text{字数} = 2^n,\qquad M = 2^n \times m\ (\text{bit}) = \frac{2^n \times m}{8}\ (\text{B})`,
      note: { zh: '$n$ 为地址线根数，$m$ 为数据线根数；1 B = 8 bit，1 KB = 1024 B。', en: '$n$ is the number of address lines and $m$ the number of data lines; 1 B = 8 bit and 1 KB = 1024 B.', ja: '$n$ はアドレス線の本数、$m$ はデータ線の本数。1 B = 8 bit、1 KB = 1024 B です。', ko: '$n$은 주소 선 개수, $m$은 데이터 선 개수입니다. 1 B = 8 bit, 1 KB = 1024 B입니다.' },
    },
    {
      title: { zh: '地址线数', en: 'Number of address lines', ja: 'アドレス線の本数', ko: '주소 선 개수' },
      tex: String.raw`n = \log_2(\text{字数}) = \log_2\!\left(\frac{M}{m}\right)`,
      note: { zh: '4096 字 → $n=12$；32K 字 → $n=15$。别拿“字数×位数”去取对数。', en: '4096 words → $n=12$; 32K words → $n=15$. Never take the log of words × bits.', ja: '4096 語 → $n=12$、32K 語 → $n=15$。「語数×ビット数」の対数を取らないよう注意。', ko: '4096워드 → $n=12$, 32K워드 → $n=15$. ‘워드 수 × 비트 수’의 로그를 취하지 않도록 주의하세요.' },
    },
    {
      title: { zh: '扩展所需芯片数', en: 'Chip count for expansion', ja: '拡張に必要なチップ数', ko: '확장에 필요한 칩 수' },
      tex: String.raw`N_{\text{chip}} = \frac{\text{总字数}}{\text{单片字数}} \times \frac{\text{总位数}}{\text{单片位数}}`,
      note: { zh: '例：1K×4 → 4K×8 需 $4\times 2=8$ 片，地址线 10 → 12 根；256×4 → 512×8 需 4 片。', en: 'Example: 1K×4 → 4K×8 needs $4\times 2=8$ chips and 10 → 12 address lines; 256×4 → 512×8 needs 4 chips.', ja: '例：1K×4 → 4K×8 は $4\times 2=8$ 個、アドレス線 10 → 12 本。256×4 → 512×8 は 4 個です。', ko: '예: 1K×4 → 4K×8은 $4\\times 2=8$개, 주소 선 10 → 12개. 256×4 → 512×8은 4개입니다.' },
    },
    {
      title: { zh: 'ROM 查找表', en: 'ROM as a lookup table', ja: 'ROM のルックアップテーブル', ko: 'ROM 룩업 테이블' },
      tex: String.raw`D_{m-1}\cdots D_0 = \mathrm{ROM}\left[A_{n-1}\cdots A_0\right]`,
      note: { zh: '$n$ 个输入作地址、$2^n$ 个字 × $m$ 位数据；把真值表写入即可实现任意组合函数。', en: '$n$ inputs drive the address; $2^n$ words of $m$ bits hold the truth table, implementing any combinational function.', ja: '$n$ 個の入力をアドレスに、$2^n$ 語 × $m$ ビットのデータに真理値表を書き込めば任意の組合せ関数を実現できます。', ko: '$n$개 입력을 주소로, $2^n$개 워드 × $m$비트 데이터에 진리표를 기록하면 임의의 조합 함수를 구현합니다.' },
    },
  ],
  applications: [
    { title: { zh: 'CPU 高速缓存（Cache）', en: 'CPU cache', ja: 'CPU のキャッシュ', ko: 'CPU 캐시' }, text: { zh: 'SRAM 用 6 管双稳态单元，无需刷新、存取只需几十纳秒，常用于 L1/L2/L3 Cache，把最近用过的指令和数据放在 CPU 旁边。', en: 'SRAM uses six-transistor bistable cells, needs no refresh and accesses in tens of nanoseconds, so it serves as L1/L2/L3 cache that keeps recently used instructions and data close to the CPU.', ja: 'SRAM は 6 トランジスタの双安定セルでリフレッシュ不要、数十 ns でアクセスできるため、L1／L2／L3 キャッシュとして最近使った命令やデータを CPU の近くに置きます。', ko: 'SRAM은 6트랜지스터 쌍안정 셀로 리프레시가 필요 없고 수십 ns 만에 액세스되므로 L1/L2/L3 캐시로 쓰여 최근 사용한 명령과 데이터를 CPU 가까이에 둡니다.' } },
    { title: { zh: '计算机主存与手机运行内存', en: 'Computer main memory and phone RAM', ja: 'コンピュータの主記憶とスマートフォンのメモリ', ko: '컴퓨터 주기억장치와 스마트폰 메모리' }, text: { zh: 'DRAM 每位只需 1 管 1 容，集成度高、成本低，配合刷新控制器构成内存条主存；SDRAM/DDR 加上同步突发接口，成为现代计算机和手机的主流内存。', en: 'DRAM needs only one transistor and one capacitor per bit, giving high density at low cost; with a refresh controller it forms the main memory modules, and SDRAM/DDR adds a synchronous burst interface to power modern computers and phones.', ja: 'DRAM は 1 ビットに 1 トランジスタ＋1 コンデンサだけで高密度・低コストを実現し、リフレッシュ制御回路と組み合わせて主記憶モジュールになります。SDRAM／DDR は同期バーストインタフェースを加え、現代の PC やスマートフォンの主流メモリです。', ko: 'DRAM은 비트당 트랜지스터 1개와 커패시터 1개만으로 높은 집적도와 낮은 원가를 얻어 리프레시 제어 회로와 함께 주기억장치 모듈을 이룹니다. SDRAM/DDR은 동기 버스트 인터페이스를 더해 현대 컴퓨터와 스마트폰의 주력 메모리가 되었습니다.' } },
    { title: { zh: '固件、BIOS 与配置存储', en: 'Firmware, BIOS and configuration storage', ja: 'ファームウェア、BIOS、設定の保存', ko: '펌웨어, BIOS, 설정 저장' }, text: { zh: '主板 BIOS 和单片机程序存放在 Flash/ROM 中，EEPROM 保存校准系数、序列号和用户设置；它们属于 ROM 家族，断电后数据仍在。', en: 'Motherboard BIOS and microcontroller programs live in Flash/ROM, while EEPROM stores calibration constants, serial numbers and user settings; all belong to the ROM family and keep their data without power.', ja: 'マザーボードの BIOS やマイコンのプログラムはフラッシュ／ROM に、校正値やシリアル番号、ユーザー設定は EEPROM に保存されます。いずれも ROM ファミリで、電源を切ってもデータが残ります。', ko: '메인보드 BIOS와 마이크로컨트롤러 프로그램은 플래시/ROM에, 보정 계수·시리얼 번호·사용자 설정은 EEPROM에 저장됩니다. 모두 ROM 계열이라 전원을 꺼도 데이터가 남습니다.' } },
    { title: { zh: '查找表、码制转换与显示缓冲', en: 'Lookup tables, code conversion and display buffers', ja: 'ルックアップテーブル、コード変換、表示バッファ', ko: '룩업 테이블, 코드 변환, 표시 버퍼' }, text: { zh: 'ROM 可以直接把 4 位二进制码转换成格雷码或驱动七段码；LED 点阵屏则用 RAM 存一帧像素数据，由计数器产生地址逐列扫描读出（课件 7.2.5 例）。', en: 'A ROM can convert 4-bit binary to Gray code or to seven-segment patterns directly, while an LED dot-matrix panel keeps one frame of pixels in RAM and scans it column by column using a counter as the address (course example 7.2.5).', ja: 'ROM は 4 ビット 2 進コードをグレイコードや 7 セグメントコードに直接変換できます。LED ドットマトリクス表示器は 1 フレーム分の画素データを RAM に持ち、カウンタが作るアドレスで列ごとに読み出して走査します（教材 7.2.5 の例）。', ko: 'ROM은 4비트 2진 코드를 그레이 코드나 7세그먼트 코드로 곧바로 바꿀 수 있고, LED 도트매트릭스 표시판은 한 프레임 분량의 픽셀 데이터를 RAM에 두고 카운터가 만드는 주소로 열을 차례로 읽어 스캔합니다(교재 7.2.5 예제).' } },
  ],
  pitfalls: [
    { title: { zh: '把 ROM 家族当成高速 RAM', en: 'Treating the ROM family as high-speed RAM', ja: 'ROM ファミリを高速 RAM とみなす', ko: 'ROM 계열을 고속 RAM으로 착각' }, text: { zh: 'PROM 只能写入一次，EPROM/EEPROM/Flash 写入慢且有擦写次数限制，虽然能电擦写，但都不是高速随机读写的 RAM；PROM 掉电不丢数据，功能也与 RAM 不同。', en: 'PROM can be written only once, and EPROM/EEPROM/Flash write slowly with limited erase cycles; even when electrically rewritable they are not high-speed random-access RAM. PROM also keeps its data without power, unlike RAM.', ja: 'PROM は 1 回しか書き込めず、EPROM／EEPROM／フラッシュは書き込みが遅く書き換え回数にも上限があります。電気的に書き換えられても高速ランダムアクセスの RAM ではありません。PROM は電源を切っても消えず、機能も RAM とは異なります。', ko: 'PROM은 한 번만 쓸 수 있고 EPROM/EEPROM/플래시는 쓰기가 느리며 지우기 횟수에 한계가 있습니다. 전기적으로 다시 쓸 수 있어도 고속 랜덤 액세스 RAM은 아닙니다. PROM은 전원을 꺼도 데이터가 남아 RAM과 기능이 다릅니다.' } },
    { title: { zh: '容量单位与地址线数算错', en: 'Mixing up capacity units and address-line counts', ja: '容量単位とアドレス線の本数を間違える', ko: '용량 단위와 주소 선 개수를 잘못 계산' }, text: { zh: '4096×8 = 32 Kbit = 4 KB，不是 32 KB，也不是 4 Kbit；1 B = 8 bit，1 KB = 1024 B。地址线数只由字数决定（$\log_2$ 字数），不要拿位数去取对数。', en: '4096×8 = 32 Kbit = 4 KB, not 32 KB and not 4 Kbit; 1 B = 8 bit and 1 KB = 1024 B. The number of address lines depends only on the word count (log base 2 of words), never on the bit width.', ja: '4096×8 = 32 Kbit = 4 KB であり、32 KB でも 4 Kbit でもありません。1 B = 8 bit、1 KB = 1024 B です。アドレス線の本数は語数だけで決まり（語数の 2 を底とする対数）、ビット数は関係しません。', ko: '4096×8 = 32 Kbit = 4 KB이며 32 KB도 4 Kbit도 아닙니다. 1 B = 8 bit, 1 KB = 1024 B입니다. 주소 선 개수는 워드 수만으로 정해지며(워드 수의 밑 2 로그), 비트 수와는 무관합니다.' } },
    { title: { zh: '位扩展与字扩展接法混淆', en: 'Confusing bit expansion with word expansion wiring', ja: 'ビット拡張とワード拡張の配線を混同する', ko: '비트 확장과 워드 확장 배선을 혼동' }, text: { zh: '位扩展：地址线、片选并联，数据线分开；字扩展：数据线并联，高位地址经译码器产生片选。片选全部接地或漏接译码器会让多片同时输出，造成总线冲突。', en: 'Bit expansion parallels address lines and chip selects while splitting data lines; word expansion parallels data lines and decodes high-order address bits into chip selects. Tying all chip selects low or omitting the decoder lets several chips drive the bus at once, causing contention.', ja: 'ビット拡張はアドレス線とチップ選択を並列にしてデータ線を分けます。ワード拡張はデータ線を並列にし、上位アドレスをデコーダで復号してチップ選択を作ります。チップ選択をすべてグランドに落としたりデコーダを省いたりすると複数チップが同時に出力してバス競合を起こします。', ko: '비트 확장은 주소 선과 칩 선택을 병렬로 묶고 데이터 선을 나눕니다. 워드 확장은 데이터 선을 병렬로 묶고 상위 주소 비트를 디코더로 풀어 칩 선택을 만듭니다. 칩 선택을 모두 접지하거나 디코더를 빠뜨리면 여러 칩이 동시에 출력해 버스 충돌이 일어납니다.' } },
    { title: { zh: '“静态”不等于“非易失”，DRAM 忘记刷新', en: 'Assuming static means nonvolatile, or forgetting DRAM refresh', ja: '「静的」を不揮発と取り違える／DRAM のリフレッシュを忘れる', ko: '‘정적’을 비휘발성으로 착각하거나 DRAM 리프레시를 잊음' }, text: { zh: 'SRAM 的“静态”只是无需刷新，掉电照样丢数据；DRAM 必须周期性按行刷新，否则电容漏电会丢数据，而且每次读出后要回写。', en: 'Static in SRAM only means no refresh is needed; it still loses data on power-off. DRAM must refresh every row periodically or leakage destroys the data, and every read must be followed by a write-back.', ja: 'SRAM の「静的」はリフレッシュ不要という意味にすぎず、電源を切ればデータは失われます。DRAM は行ごとに周期的なリフレッシュが必要で、そうしないと漏電でデータが消え、読み出しのたびに書き戻しも必要です。', ko: 'SRAM의 ‘정적’은 리프레시가 필요 없다는 뜻일 뿐이며 전원을 끄면 데이터가 사라집니다. DRAM은 행마다 주기적으로 리프레시해야 하고 그렇지 않으면 누설로 데이터가 사라지며, 읽을 때마다 다시 써 넣어야 합니다.' } },
  ],
  examTips: {
    zh: [
      '容量 $=2^n\\times m$ 位：4096×8 的 ROM 需 12 位地址、8 位数据，容量 32 Kbit = 4 KB；1 字节 = 8 位，1 KB = 1024 B。',
      '位扩展：地址线、片选并联，数据线分开；字扩展：数据线并联，高位地址经译码器产生片选。1K×4 → 4K×8 需 8 片，地址线 10 → 12 根。',
      'SRAM 是 6 管双稳态单元，无需刷新、速度快，用作 Cache；DRAM 是 1T1C 电容单元，需刷新、破坏性读出、集成度高，用作主存。',
      'ROM 掉电不丢，可作查找表：n 位地址 → $2^n$ 字 × m 位；PROM、EPROM、EEPROM、Flash 都属 ROM 家族，不是高速 RAM。',
    ],
    en: [
      'Capacity $=2^n\\times m$ bits: a 4096×8 ROM needs 12 address lines and 8 data lines and stores 32 Kbit = 4 KB; 1 byte = 8 bits and 1 KB = 1024 B.',
      'Bit expansion parallels address lines and chip selects while splitting data lines; word expansion parallels data lines and decodes high address bits into chip selects. 1K×4 → 4K×8 takes 8 chips and grows the address bus from 10 to 12 lines.',
      'SRAM uses six-transistor bistable cells, needs no refresh, is fast, and serves as cache; DRAM uses 1T1C capacitor cells, needs refresh, has destructive reads, is dense, and serves as main memory.',
      'ROM is nonvolatile and works as a lookup table (n address lines → $2^n$ words × m bits); PROM, EPROM, EEPROM and Flash belong to the ROM family and are not high-speed RAM.',
    ],
    ja: [
      '容量 $=2^n\\times m$ ビット：4096×8 の ROM はアドレス 12 本、データ 8 本で、容量は 32 Kbit = 4 KB。1 バイト = 8 ビット、1 KB = 1024 B です。',
      'ビット拡張：アドレス線とチップ選択を並列、データ線を分割。ワード拡張：データ線を並列、上位アドレスをデコーダで復号してチップ選択を作ります。1K×4 → 4K×8 は 8 個、アドレス線は 10 → 12 本です。',
      'SRAM は 6 トランジスタ双安定セルでリフレッシュ不要・高速、キャッシュ向き。DRAM は 1T1C コンデンサセルでリフレッシュ必要・破壊的読み出し・高集積、主記憶向きです。',
      'ROM は電源断でも消えず、ルックアップテーブルになる（n 本のアドレス → $2^n$ 語 × m ビット）。PROM、EPROM、EEPROM、フラッシュは ROM ファミリで高速 RAM ではありません。',
    ],
    ko: [
      '용량 $=2^n\\times m$비트: 4096×8 ROM은 주소 12개, 데이터 8개가 필요하고 32 Kbit = 4 KB를 저장합니다. 1바이트 = 8비트, 1 KB = 1024 B입니다.',
      '비트 확장: 주소 선과 칩 선택을 병렬로, 데이터 선은 나눔. 워드 확장: 데이터 선을 병렬로, 상위 주소를 디코더로 풀어 칩 선택을 만듦. 1K×4 → 4K×8은 8개, 주소 선은 10 → 12개입니다.',
      'SRAM은 6트랜지스터 쌍안정 셀로 리프레시 불필요·고속, 캐시에 적합. DRAM은 1T1C 커패시터 셀로 리프레시 필요·파괴적 읽기·고집적, 주기억장치에 적합합니다.',
      'ROM은 전원을 꺼도 남아 룩업 테이블로 쓸 수 있습니다(n개 주소 → $2^n$워드 × m비트). PROM, EPROM, EEPROM, 플래시는 ROM 계열이며 고속 RAM이 아닙니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '一片 4096×8 位的 ROM，需要多少根地址线和数据线？容量是多少？', en: 'How many address and data lines does a 4096×8 ROM need, and what is its capacity?', ja: '4096×8 ビットの ROM にはアドレス線とデータ線がそれぞれ何本必要で、容量はいくら？', ko: '4096×8비트 ROM에는 주소 선과 데이터 선이 각각 몇 개 필요하고, 용량은 얼마일까요?' },
      options: {
        zh: ['12 根地址、8 根数据，4 KB', '8 根地址、12 根数据，4 KB', '12 根地址、8 根数据，32 KB', '15 根地址、8 根数据，32 Kbit'],
        en: ['12 address, 8 data, 4 KB', '8 address, 12 data, 4 KB', '12 address, 8 data, 32 KB', '15 address, 8 data, 32 Kbit'],
        ja: ['アドレス 12 本、データ 8 本、4 KB', 'アドレス 8 本、データ 12 本、4 KB', 'アドレス 12 本、データ 8 本、32 KB', 'アドレス 15 本、データ 8 本、32 Kbit'],
        ko: ['주소 12개, 데이터 8개, 4 KB', '주소 8개, 데이터 12개, 4 KB', '주소 12개, 데이터 8개, 32 KB', '주소 15개, 데이터 8개, 32 Kbit'],
      },
      answer: 0,
      explain: {
        zh: '$4096=2^{12}$，所以地址线 12 根；字长 8 位，所以数据线 8 根。容量 $4096\\times 8=32768$ 位 = 32 Kbit = 4 KB。32 KB 需要 32K×8 字（15 根地址线）；把地址和数据线数目对调也是常见错误。',
        en: '$4096=2^{12}$, so there are 12 address lines; the word is 8 bits wide, so there are 8 data lines. Capacity is $4096\\times 8=32768$ bits = 32 Kbit = 4 KB. 32 KB would need 32K×8 words (15 address lines), and swapping address and data counts is another common slip.',
        ja: '$4096=2^{12}$ なのでアドレス線は 12 本、語長は 8 ビットなのでデータ線は 8 本です。容量は $4096\\times 8=32768$ ビット = 32 Kbit = 4 KB。32 KB にするには 32K×8 語（アドレス線 15 本）が必要で、アドレス線とデータ線の本数を入れ替えるのもよくあるミスです。',
        ko: '$4096=2^{12}$이므로 주소 선은 12개이고, 워드 길이가 8비트이므로 데이터 선은 8개입니다. 용량은 $4096\\times 8=32768$비트 = 32 Kbit = 4 KB입니다. 32 KB가 되려면 32K×8 워드(주소 선 15개)가 필요하며, 주소 선과 데이터 선 개수를 바꿔 쓰는 것도 흔한 실수입니다.',
      },
    },
    {
      question: { zh: '关于 SRAM 和 DRAM，下列说法正确的是？', en: 'Which statement about SRAM and DRAM is correct?', ja: 'SRAM と DRAM について正しい記述はどれ？', ko: 'SRAM과 DRAM에 대한 설명 중 옳은 것은?' },
      options: {
        zh: ['SRAM 用 1T1C 电容存储，需要周期性刷新', 'DRAM 用 6 管双稳态单元，速度快，常用作 Cache', 'SRAM 和 DRAM 掉电后都不丢失数据', 'SRAM 靠 6 管双稳态单元保存数据，无需刷新，常用作 Cache'],
        en: ['SRAM stores data on 1T1C capacitors and needs periodic refresh', 'DRAM uses six-transistor bistable cells, is fast, and serves as cache', 'Both SRAM and DRAM keep their data after power-off', 'SRAM holds data in six-transistor bistable cells, needs no refresh, and serves as cache'],
        ja: ['SRAM は 1T1C コンデンサに記憶し、周期的なリフレッシュが必要', 'DRAM は 6 トランジスタ双安定セルを使い、高速でキャッシュに向く', 'SRAM も DRAM も電源を切ってもデータを失わない', 'SRAM は 6 トランジスタ双安定セルで記憶し、リフレッシュ不要でキャッシュに向く'],
        ko: ['SRAM은 1T1C 커패시터에 저장하며 주기적 리프레시가 필요하다', 'DRAM은 6트랜지스터 쌍안정 셀을 쓰며 빨라서 캐시에 쓰인다', 'SRAM과 DRAM은 전원을 꺼도 데이터가 사라지지 않는다', 'SRAM은 6트랜지스터 쌍안정 셀로 저장하고 리프레시가 필요 없으며 캐시에 쓰인다'],
      },
      answer: 3,
      explain: {
        zh: 'SRAM 每位用 6 只 MOS 管构成双稳态锁存器，靠正反馈保持数据，不需要刷新，速度快，适合作 Cache。1T1C 电容单元、需要周期性刷新、破坏性读出的是 DRAM（适合作主存）。两者都属于 RAM，掉电都会丢失数据。',
        en: 'SRAM stores each bit in a six-transistor bistable latch held by positive feedback, needs no refresh, and is fast, which makes it cache memory. The 1T1C capacitor cell, periodic refresh and destructive read all belong to DRAM (main memory). Both are RAM, so both lose their data when power is removed.',
        ja: 'SRAM は 1 ビットを 6 個の MOS トランジスタによる双安定ラッチで保持し、正帰還で状態を保つのでリフレッシュ不要で高速、キャッシュに向きます。1T1C コンデンサセル、周期的リフレッシュ、破壊的読み出しは DRAM（主記憶向き）の特徴です。どちらも RAM なので電源を切ればデータは失われます。',
        ko: 'SRAM은 비트마다 MOS 트랜지스터 6개로 된 쌍안정 래치에 저장해 정궤환으로 유지하므로 리프레시가 필요 없고 빨라 캐시에 적합합니다. 1T1C 커패시터 셀, 주기적 리프레시, 파괴적 읽기는 모두 DRAM(주기억장치용)의 특징입니다. 둘 다 RAM이므로 전원을 끄면 데이터가 사라집니다.',
      },
    },
    {
      question: { zh: '用 1K×4 位的 RAM 芯片组成 4K×8 位的存储系统，需要多少片芯片？系统地址线共几根？', en: 'How many 1K×4 RAM chips are needed to build a 4K×8 memory system, and how many address lines does the system have?', ja: '1K×4 ビットの RAM チップで 4K×8 ビットの記憶システムを作るには何個必要で、アドレス線は全部で何本？', ko: '1K×4비트 RAM 칩으로 4K×8비트 기억 시스템을 만들려면 칩이 몇 개 필요하고, 시스템 주소 선은 모두 몇 개일까요?' },
      options: {
        zh: ['2 片，10 根', '4 片，12 根', '8 片，12 根', '8 片，10 根'],
        en: ['2 chips, 10 lines', '4 chips, 12 lines', '8 chips, 12 lines', '8 chips, 10 lines'],
        ja: ['2 個、10 本', '4 個、12 本', '8 個、12 本', '8 個、10 本'],
        ko: ['2개, 10개', '4개, 12개', '8개, 12개', '8개, 10개'],
      },
      answer: 2,
      explain: {
        zh: '字扩展倍数 $4K/1K=4$，位扩展倍数 $8/4=2$，共需 $4\\times 2=8$ 片。系统字数 4K $=2^{12}$，所以地址线 12 根（低 10 根接所有芯片，高 2 根经 2 线-4 线译码器产生片选）。2 片只能做到 1K×8，4 片只完成字扩展得到 4K×4。',
        en: 'Word expansion is $4K/1K=4$ and bit expansion is $8/4=2$, so $4\\times 2=8$ chips are needed. The system has 4K $=2^{12}$ words, hence 12 address lines (the low 10 go to every chip, the high 2 drive a 2-to-4 decoder for chip selects). Two chips only reach 1K×8, and four chips only expand to 4K×4.',
        ja: 'ワード拡張は $4K/1K=4$ 倍、ビット拡張は $8/4=2$ 倍なので、合計 $4\\times 2=8$ 個必要です。システムの語数は 4K $=2^{12}$ なのでアドレス線は 12 本（下位 10 本を全チップへ、上位 2 本を 2 線-4 線デコーダに入れてチップ選択を作る）。2 個では 1K×8、4 個では 4K×4 にしかなりません。',
        ko: '워드 확장 배율은 $4K/1K=4$, 비트 확장 배율은 $8/4=2$이므로 모두 $4\\times 2=8$개가 필요합니다. 시스템 워드 수는 4K $=2^{12}$이므로 주소 선은 12개입니다(하위 10개는 모든 칩에, 상위 2개는 2선-4선 디코더를 거쳐 칩 선택을 만듦). 2개로는 1K×8, 4개로는 4K×4밖에 되지 않습니다.',
      },
    },
  ],
  related: ['decoder-74hc138', 'd-flipflop', 'pld', 'dac', 'seven-segment'],
  lab: { engine: 'memory' },
  model3d: { kind: 'dip', label: '62256 SRAM', pins: 28, bodyColor: '#1b1e24', accent: '#2f9e8f' },
  sources: [
    '数字电子技术 · 第7章 半导体存储器（7.1 只读存储器；7.2 随机存取存储器）',
    '核心讲义 · 数电 六、半导体存储器与 A/D、D/A 转换（6.1 半导体存储器）',
    '核心讲义 · 数电 三、组合逻辑电路（ROM/LUT 实现组合逻辑）',
    '数字电子技术 · 第8章 可编程逻辑器件（CPLD 宏单元与 FPGA 查找表）',
  ],
};

export default doc;
