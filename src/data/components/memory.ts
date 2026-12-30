import type { ComponentDoc } from '../../types';

const memory: ComponentDoc = {
  id: 'memory',
  course: 'digital',
  category: 'mixed',
  chapter: 'digital-7',
  order: 42,
  level: 'core',
  name: { zh: '半导体存储器', en: 'Semiconductor Memory', ja: '半導体メモリ', ko: '반도체 메모리' },
  alias: { zh: '存储器 / ROM / RAM / SRAM / DRAM', en: 'Memory / ROM / RAM / SRAM / DRAM', ja: 'メモリ / ROM / RAM / SRAM / DRAM', ko: '메모리 / ROM / RAM / SRAM / DRAM' },
  symbol: 'memory',
  tagline: {
    zh: '数字系统的“带编号抽屉柜”：给出地址，就能读出或写入一整字二进制数据。',
    en: 'The addressable filing cabinet of a digital system: give it an address and it reads or writes a whole word of bits.',
    ja: 'ディジタルシステムの「番号付きの引き出し棚」。アドレスを与えると、1 ワードのビット列を読み書きできます。',
    ko: '디지털 시스템의 ‘번호가 붙은 서랍장’. 주소를 주면 한 워드의 비트를 읽거나 쓸 수 있습니다.',
  },
  analogy: {
    zh: '想象一栋有 4096 个房间的公寓楼，每间房门前挂着 12 位二进制门牌号，房间里正好有 8 张床（8 位数据）。管理员只要报出门牌号，就能一次性查看或更换这一整间房的 8 张床的状态；整栋楼共有 4096×8 个床位，也就是存储容量。RAM 像可以随时换人的宿舍，一停电所有床位就清空；ROM 像刻好名字的石碑，断电也还在，但平时只能看、不能随手改。',
    en: 'Picture an apartment building with 4096 rooms, each with a 12-bit binary door number and exactly 8 beds (8 data bits) inside. The manager quotes a door number and can inspect or change all 8 beds in that one room at once; the whole building has 4096×8 bed-slots, which is the storage capacity. RAM is like a dorm whose beds can be reassigned at any time but are all cleared when the power fails; ROM is like an engraved stone tablet that survives a blackout but is normally read, not casually rewritten.',
    ja: '4096 室あるアパートを想像してください。各室には 12 ビットの二進数の部屋番号が付き、中にはちょうど 8 台のベッド（8 ビットのデータ）があります。管理者が部屋番号を告げると、その部屋の 8 台のベッドを一度に確認・変更できます。建物全体では 4096×8 のベッド枠があり、これが記憶容量です。RAM はいつでも入居者を入れ替えられる寮ですが停電ですべて空になり、ROM は名前が刻まれた石碑のように停電後も残るものの、ふだんは読むだけで気軽には書き換えられません。',
    ko: '4096개의 방이 있는 아파트를 상상해 보세요. 각 방에는 12비트 이진수 문패가 붙어 있고, 방 안에는 정확히 8개의 침대(8비트 데이터)가 있습니다. 관리자가 방 번호를 말하면 그 방의 침대 8개 상태를 한꺼번에 확인하거나 바꿀 수 있습니다. 건물 전체에는 4096×8개의 침대 자리가 있고, 이것이 저장 용량입니다. RAM은 언제든 입주자를 바꿀 수 있지만 정전이 나면 모든 자리가 비는 기숙사 같고, ROM은 이름을 새긴 비석처럼 정전에도 남지만 평소에는 읽기만 하고 함부로 고쳐 쓰지 못합니다.',
  },
  overview: {
    zh: '半导体存储器是数字系统中存放程序、常量和数据的部件，分为断电后内容仍保留的只读存储器 ROM 和断电即丢失的随机存取存储器 RAM。它按字组织和访问：n 根地址线选择 $2^n$ 个字，m 根数据线并行读写一个 m 位字，因此容量为 $2^n \\times m$ 位。ROM 家族包括掩膜 ROM、PROM、EPROM、EEPROM 和 Flash；RAM 分为高速的静态 SRAM（6 管单元，用作 Cache）和高密度的动态 DRAM（1T1C 单元，需刷新，用作主存）。关键提醒：地址线条数 n 只决定字数 $2^n$，不是字数本身；PROM 虽然可写一次，但速度慢且不能像 RAM 那样高速反复改写。',
    en: 'Semiconductor memory stores programs, constants, and data in digital systems. It splits into read-only memory (ROM), which keeps its contents without power, and random-access memory (RAM), which loses everything on power-off. Memory is organized in words: n address lines select one of $2^n$ words, and m data lines read or write all m bits of that word in parallel, so capacity is $2^n \\times m$ bits. The ROM family includes mask ROM, PROM, EPROM, EEPROM, and Flash; RAM splits into fast static SRAM (6-transistor cells, used for cache) and dense dynamic DRAM (1T1C cells that need refresh, used for main memory). Key warning: the number of address lines n sets the word count $2^n$, it is not the word count itself; PROM is writable once, but it is slow and cannot be rewritten at high speed like RAM.',
    ja: '半導体メモリはディジタルシステムでプログラム・定数・データを保存する部品で、電源を切っても内容が残る読み出し専用メモリ ROM と、電源を切ると失われるランダムアクセスメモリ RAM に分かれます。n 本のアドレス線で $2^n$ 個のワードを選び、m 本のデータ線でそのワードの m ビットを並列に読み書きするので、容量は $2^n \\times m$ ビットです。ROM ファミリにはマスク ROM・PROM・EPROM・EEPROM・フラッシュがあり、RAM は高速なスタティック SRAM（6 トランジスタセル、キャッシュ用）と高密度なダイナミック DRAM（1T1C セル、リフレッシュが必要、主記憶用）に分かれます。注意：アドレス線の本数 n が決めるのはワード数 $2^n$ であり、n 自体がワード数ではありません。PROM は一度書けますが遅く、RAM のように高速に書き換え続けることはできません。',
    ko: '반도체 메모리는 디지털 시스템에서 프로그램, 상수, 데이터를 저장하는 부품으로, 전원을 꺼도 내용이 남는 읽기 전용 메모리 ROM과 전원을 끄면 사라지는 랜덤 액세스 메모리 RAM으로 나뉩니다. n개의 주소선으로 $2^n$개의 워드를 선택하고, m개의 데이터선으로 그 워드의 m비트를 병렬로 읽고 쓰므로 용량은 $2^n \\times m$비트입니다. ROM 패밀리에는 마스크 ROM, PROM, EPROM, EEPROM, 플래시가 있고, RAM은 빠른 정적 SRAM(6트랜지스터 셀, 캐시용)과 고밀도 동적 DRAM(1T1C 셀, 리프레시 필요, 주기억장치용)으로 나뉩니다. 핵심 주의: 주소선 개수 n이 정하는 것은 워드 수 $2^n$이며 n 자체가 워드 수가 아닙니다. PROM은 한 번 쓸 수 있지만 느리고 RAM처럼 고속으로 반복해서 고쳐 쓰지는 못합니다.',
  },
  principle: [
    {
      title: { zh: '① 字、地址与容量：2^n × m 怎么来', en: '① Words, addresses, and capacity: where 2^n × m comes from', ja: '① ワード・アドレス・容量：2^n × m の意味', ko: '① 워드·주소·용량: 2^n × m의 의미' },
      text: {
        zh: '存储器按“字”组织。每个字都有编号（地址），一个字含 m 位（字长）。若地址线有 n 根，可编出 $2^n$ 个地址，即字数 $= 2^n$；数据线有 m 根，则容量 $= 2^n \\times m$ 位。例如 4096×8 的芯片，$4096 = 2^{12}$，所以需要 12 根地址线、8 根数据线，容量 $= 4096 \\times 8 = 32768$ bit $= 32$ Kbit $= 4$ KB。注意 4 KB 是字节数（1 B = 8 bit），不要和 32 Kbit 混淆。',
        en: 'Memory is organized in words. Each word has an address, and a word holds m bits (the word length). With n address lines we can form $2^n$ addresses, so the word count is $2^n$; with m data lines the capacity is $2^n \\times m$ bits. For a 4096×8 chip, $4096 = 2^{12}$, so it needs 12 address lines and 8 data lines, and its capacity is $4096 \\times 8 = 32768$ bits $= 32$ Kbit $= 4$ KB. Remember that 4 KB counts bytes (1 B = 8 bit); do not mix it up with 32 Kbit.',
        ja: 'メモリはワード単位で構成されます。各ワードにはアドレスがあり、1 ワードは m ビット（ワード長）です。アドレス線が n 本あれば $2^n$ 通りのアドレスを作れるのでワード数は $2^n$、データ線が m 本なら容量は $2^n \\times m$ ビットです。4096×8 のチップでは $4096 = 2^{12}$ なので、アドレス線 12 本、データ線 8 本が必要で、容量は $4096 \\times 8 = 32768$ ビット $= 32$ Kbit $= 4$ KB です。4 KB はバイト数（1 B = 8 bit）であり、32 Kbit と混同しないようにしましょう。',
        ko: '메모리는 워드 단위로 구성됩니다. 각 워드에는 주소가 있고, 한 워드는 m비트(워드 길이)입니다. 주소선이 n개이면 $2^n$개의 주소를 만들 수 있으므로 워드 수는 $2^n$이고, 데이터선이 m개이면 용량은 $2^n \\times m$비트입니다. 4096×8 칩은 $4096 = 2^{12}$이므로 주소선 12개, 데이터선 8개가 필요하며 용량은 $4096 \\times 8 = 32768$비트 $= 32$ Kbit $= 4$ KB입니다. 4 KB는 바이트 수(1 B = 8 bit)이므로 32 Kbit와 혼동하지 마세요.',
      },
    },
    {
      title: { zh: '② ROM 家族：断电不丢的“写一次、读很多次”', en: '② The ROM family: nonvolatile memory written rarely, read often', ja: '② ROM ファミリ：電源を切っても消えない「書くのは一度、読むのは何度でも」', ko: '② ROM 패밀리: 전원을 꺼도 지워지지 않는 ‘한 번 쓰고 여러 번 읽는’ 메모리' },
      text: {
        zh: 'ROM 断电后仍保存数据（非易失），正常工作时主要被读出。掩膜 ROM 在出厂时由掩膜版写入，不可更改，适合大批量固定程序；PROM 允许用户写入一次；EPROM 用紫外线擦除，芯片上留有石英窗口；EEPROM 可电擦除，能按字节改写；Flash 闪存按块擦除、密度高，是 U 盘、SSD 和单片机程序存储器的主力。PROM 虽然“可编程”，但写入慢、擦写次数极少且掉电不丢，绝不是可高速随机读写的 RAM。',
        en: 'ROM keeps its contents when power is removed (nonvolatile) and is mainly read during normal operation. Mask ROM is programmed at the factory by a mask and cannot be changed, which suits large-volume fixed programs. PROM lets the user write once; EPROM is erased with ultraviolet light through a quartz window; EEPROM is erased electrically and can be rewritten byte by byte; Flash is erased in blocks and is dense, making it the workhorse for USB drives, SSDs, and microcontroller program memory. PROM is programmable, but its writes are slow, its rewrite count is tiny, and it is nonvolatile, so it is not a high-speed random-access RAM.',
        ja: 'ROM は電源を切っても内容を保ち（不揮発性）、通常動作では主に読み出されます。マスク ROM は工場でマスクによって書き込まれ変更できないため、大量生産の固定プログラムに向きます。PROM はユーザーが一度だけ書き込めます。EPROM は石英窓から紫外線で消去し、EEPROM は電気的に消去してバイト単位で書き換えられます。フラッシュはブロック単位で消去し高密度なので、USB メモリ、SSD、マイコンのプログラムメモリの主力です。PROM は「プログラマブル」でも書き込みが遅く書き換え回数もごく少なく、電源を切っても消えないため、高速ランダムアクセスの RAM とは別物です。',
        ko: 'ROM은 전원을 꺼도 내용을 유지하며(비휘발성), 정상 동작에서는 주로 읽힙니다. 마스크 ROM은 공장에서 마스크로 기록되어 바꿀 수 없으므로 대량 생산되는 고정 프로그램에 적합합니다. PROM은 사용자가 한 번만 기록할 수 있습니다. EPROM은 석영 창을 통해 자외선으로 지우고, EEPROM은 전기적으로 지우며 바이트 단위로 고쳐 쓸 수 있습니다. 플래시는 블록 단위로 지우고 밀도가 높아 USB 메모리, SSD, 마이크로컨트롤러 프로그램 메모리의 주력입니다. PROM은 ‘프로그래밍 가능’하지만 쓰기가 느리고 재기록 횟수도 매우 적으며 전원을 꺼도 지워지지 않으므로 고속 랜덤 액세스 RAM과는 다릅니다.',
      },
    },
    {
      title: { zh: '③ SRAM：6 管双稳态单元，快而不需要刷新', en: '③ SRAM: a 6-transistor bistable cell — fast, with no refresh', ja: '③ SRAM：6 トランジスタの双安定セル。速く、リフレッシュ不要', ko: '③ SRAM: 6트랜지스터 쌍안정 셀, 빠르고 리프레시 불필요' },
      text: {
        zh: 'SRAM 每个存储单元通常由 6 个 MOS 管组成：两个交叉耦合的反相器构成双稳态锁存器，另外两个晶体管作访问开关，由字线控制。只要不断电，正反馈就把 0 或 1 牢牢锁住，因此不需要刷新；读时字线选中一行、单元把数据送到位线，写时外部数据经位线写入。由于每位要 6 个管子，集成度较低、价格较高，所以常用作 CPU 高速缓存（Cache）；典型芯片 62256 为 32K×8 位，需 15 根地址线和 8 根数据线。',
        en: 'An SRAM cell is usually built from 6 MOS transistors: two cross-coupled inverters form a bistable latch, and two more transistors act as access switches controlled by the word line. As long as power is present, positive feedback locks in a 0 or a 1, so no refresh is needed; a read turns on a word line and the cell drives its bit line, while a write pushes external data in through the bit lines. Because each bit costs 6 transistors, density is lower and cost higher, so SRAM serves as CPU cache; a typical chip such as the 62256 stores 32K×8 bits and needs 15 address lines and 8 data lines.',
        ja: 'SRAM のセルは通常 6 個の MOS トランジスタでできています。交差結合した 2 つのインバータが双安定ラッチを作り、残る 2 つがワード線で制御されるアクセストランジスタです。電源がある限り正帰還が 0 か 1 をしっかり保持するのでリフレッシュは不要です。読み出しではワード線が行を選びセルがビット線へデータを出し、書き込みでは外部データがビット線から入ります。1 ビットに 6 個のトランジスタを使うため集積度は低く高価なので、CPU のキャッシュに向きます。代表的な 62256 は 32K×8 ビットで、アドレス線 15 本、データ線 8 本が必要です。',
        ko: 'SRAM 셀은 보통 6개의 MOS 트랜지스터로 이루어집니다. 교차 결합된 인버터 두 개가 쌍안정 래치를 이루고, 나머지 두 개가 워드선으로 제어되는 액세스 스위치 역할을 합니다. 전원이 있는 한 정귀환이 0이나 1을 단단히 붙잡으므로 리프레시가 필요 없습니다. 읽을 때는 워드선이 행을 선택해 셀이 데이터를 비트선으로 내보내고, 쓸 때는 외부 데이터가 비트선을 통해 들어갑니다. 비트당 트랜지스터가 6개 필요해 집적도가 낮고 가격이 높으므로 CPU 캐시로 쓰입니다. 대표적인 62256은 32K×8비트이며 주소선 15개와 데이터선 8개가 필요합니다.',
      },
    },
    {
      title: { zh: '④ DRAM：1T1C 电容单元，密而必须刷新', en: '④ DRAM: a 1T1C capacitor cell — dense, but it must be refreshed', ja: '④ DRAM：1T1C のキャパシタセル。高密度だがリフレッシュ必須', ko: '④ DRAM: 1T1C 커패시터 셀, 고밀도지만 리프레시 필수' },
      text: {
        zh: 'DRAM 每位只用 1 个晶体管和 1 个电容（1T1C）：电容上有电荷表示 1，无电荷表示 0，晶体管作选通开关。电容极小、集成度极高、成本低，适合做大容量主存；但电容会漏电，必须每隔几毫秒刷新一次（refresh），而且读出时电荷被分享、属于破坏性读出，读后还要回写恢复。现代 DDR SDRAM 就是 DRAM 的演进版本，靠刷新和预取获得大带宽。',
        en: 'A DRAM cell uses just 1 transistor and 1 capacitor (1T1C): charge on the capacitor means 1, no charge means 0, and the transistor is the select switch. The tiny capacitor allows extremely high density and low cost, which suits large main memory; but the capacitor leaks, so every cell must be refreshed every few milliseconds, and reading shares out the charge in a destructive read that must be followed by a restore write. Modern DDR SDRAM is the evolved form of DRAM, using refresh and prefetch to reach high bandwidth.',
        ja: 'DRAM のセルは 1 個のトランジスタと 1 個のキャパシタ（1T1C）だけを使います。キャパシタに電荷があれば 1、なければ 0 で、トランジスタは選択スイッチです。キャパシタが非常に小さいため集積度が極めて高く安価で、大容量の主記憶に向きます。しかしキャパシタは漏れ電流があるので数ミリ秒ごとにリフレッシュが必要で、読み出し時には電荷が分け与えられる破壊読み出しとなり、読み出し後に書き戻して復元します。現代の DDR SDRAM は DRAM の発展形で、リフレッシュとプリフェッチで広帯域を実現しています。',
        ko: 'DRAM 셀은 트랜지스터 1개와 커패시터 1개(1T1C)만 씁니다. 커패시터에 전하가 있으면 1, 없으면 0이며 트랜지스터는 선택 스위치 역할을 합니다. 커패시터가 아주 작아 집적도가 매우 높고 가격이 낮아 대용량 주기억장치에 적합합니다. 하지만 커패시터는 전하가 새므로 몇 밀리초마다 리프레시해야 하고, 읽을 때 전하가 나뉘어 없어지는 파괴적 읽기가 일어나므로 읽은 뒤 다시 써서 복원해야 합니다. 현대 DDR SDRAM은 DRAM의 발전형으로 리프레시와 프리페치를 통해 높은 대역폭을 얻습니다.',
      },
    },
    {
      title: { zh: '⑤ 容量扩展：位扩展、字扩展与片数计算', en: '⑤ Expanding capacity: bit expansion, word expansion, and chip count', ja: '⑤ 容量拡張：ビット拡張・ワード拡張・必要チップ数', ko: '⑤ 용량 확장: 비트 확장, 워드 확장, 칩 수 계산' },
      text: {
        zh: '容量不够时，按“位扩展、字扩展”的思路接线。位扩展是字数不变、位数增加：各片地址线和片选并联，数据线分别接到数据总线的不同位，例如两片 1K×4 组成 1K×8，地址线仍为 10 根。字扩展是位数不变、字数增加：各片数据线并联，低位地址并联到所有芯片，高位地址经译码器产生各片的片选，例如四片 1K×8 组成 4K×8，地址线由 10 根增到 12 根。两者同时进行时，片数 $=$（目标字数/单片字数）$\\times$（目标位数/单片位数），1K×4 组成 4K×8 需要 $4 \\times 2 = 8$ 片。',
        en: 'When one chip is not enough, expand in bits and in words. Bit expansion keeps the word count and widens the word: chips share address lines and chip select, while their data lines go to different bits of the data bus; two 1K×4 chips make 1K×8, and the address bus stays 10 bits. Word expansion keeps the word width and adds words: data lines are tied in parallel, low address bits go to every chip, and high address bits are decoded into separate chip selects; four 1K×8 chips make 4K×8, and the address bus grows from 10 to 12 bits. When both are needed, chip count $=$ (target words / words per chip) $\\times$ (target bits / bits per chip), so 1K×4 chips for 4K×8 need $4 \\times 2 = 8$ chips.',
        ja: '1 チップで足りないときは、ビット拡張とワード拡張でつなぎます。ビット拡張はワード数を変えずにビット幅を広げる方法で、各チップのアドレス線とチップセレクトを並列にし、データ線をデータバスの異なるビットへ分けます。1K×4 を 2 個で 1K×8 になり、アドレス線は 10 本のままです。ワード拡張はビット幅を変えずにワード数を増やす方法で、データ線を並列にし、下位アドレスを全チップへ、上位アドレスをデコーダで各チップのチップセレクトに変えます。1K×8 を 4 個で 4K×8 になり、アドレス線は 10 本から 12 本に増えます。両方必要ならチップ数 $=$（目標ワード数/1 チップのワード数）$\\times$（目標ビット数/1 チップのビット数）で、1K×4 で 4K×8 を作るには $4 \\times 2 = 8$ 個です。',
        ko: '칩 하나로 부족하면 비트 확장과 워드 확장으로 연결합니다. 비트 확장은 워드 수는 그대로 두고 비트 폭을 넓히는 방법으로, 각 칩의 주소선과 칩 선택을 병렬로 묶고 데이터선을 데이터 버스의 서로 다른 비트에 연결합니다. 1K×4 두 개로 1K×8을 만들며 주소선은 10개 그대로입니다. 워드 확장은 비트 폭은 그대로 두고 워드 수를 늘리는 방법으로, 데이터선을 병렬로 묶고 하위 주소는 모든 칩에, 상위 주소는 디코더를 거쳐 각 칩의 칩 선택으로 보냅니다. 1K×8 네 개로 4K×8을 만들며 주소선은 10개에서 12개로 늘어납니다. 둘 다 필요하면 칩 수 $=$ (목표 워드 수/칩당 워드 수) $\\times$ (목표 비트 수/칩당 비트 수)이고, 1K×4로 4K×8을 만들려면 $4 \\times 2 = 8$개가 필요합니다.',
      },
    },
    {
      title: { zh: '⑥ ROM 当查找表：用地址直接实现组合逻辑', en: '⑥ ROM as a lookup table: combinational logic straight from addresses', ja: '⑥ ROM をルックアップテーブルとして使う：アドレスで組合せ論理を直接実現', ko: '⑥ ROM을 룩업 테이블로: 주소로 조합 논리를 바로 구현' },
      text: {
        zh: '把 ROM 的地址端当作逻辑变量输入、数据端当作输出，ROM 就成了一张开“查找表”（LUT）：n 位地址对应 $2^n$ 个最小项，每个地址里存的 m 位数据就是该输入组合下的 m 个输出值。例如用 8×1 的 ROM 实现三变量多数表决 $L = AB + BC + AC$，把地址按 ABC 从 000 到 111 排列，只需依次存入 0,0,0,1,0,1,1,1。这样不必搭与门、或门，想改逻辑只需改写存储内容；FPGA 内部的查找表正是这个原理的微型版本，所以 ROM 既可存固定数据，也能实现任意组合逻辑函数。',
        en: 'Treat the address pins of a ROM as logic inputs and its data pins as outputs, and the ROM becomes a lookup table (LUT): an n-bit address corresponds to one of $2^n$ minterms, and the m-bit word stored there is the m-bit output for that input combination. For example, an 8×1 ROM can implement the 3-variable majority function $L = AB + BC + AC$: with addresses ordered ABC from 000 to 111, store 0,0,0,1,0,1,1,1 in sequence. No AND or OR gates are needed, and changing the function only means changing the stored contents. The lookup tables inside an FPGA work on exactly this principle in miniature, so ROM serves both as fixed data storage and as any combinational logic function.',
        ja: 'ROM のアドレス端子を論理変数の入力、データ端子を出力とみなせば、ROM はそのままルックアップテーブル（LUT）になります。n ビットのアドレスは $2^n$ 個の最小項の 1 つに対応し、そこに格納された m ビットのデータがその入力組合せに対する m ビットの出力です。たとえば 8×1 の ROM で 3 変数の多数決関数 $L = AB + BC + AC$ を実現するには、アドレスを ABC の 000 から 111 の順に並べ、0,0,0,1,0,1,1,1 を順に書き込みます。AND ゲートや OR ゲートを組む必要がなく、論理を変えたいときは記憶内容を書き換えるだけです。FPGA 内部のルックアップテーブルも同じ原理の小型版であり、ROM は固定データの保存だけでなく任意の組合せ論理関数の実現にも使えます。',
        ko: 'ROM의 주소 단자를 논리 변수 입력으로, 데이터 단자를 출력으로 보면 ROM은 그대로 룩업 테이블(LUT)이 됩니다. n비트 주소는 $2^n$개의 최소항 중 하나에 대응하고, 그 주소에 저장된 m비트 데이터가 그 입력 조합에 대한 m비트 출력입니다. 예를 들어 8×1 ROM으로 3변수 다수결 함수 $L = AB + BC + AC$를 구현하려면 주소를 ABC 기준 000부터 111까지 순서로 놓고 0,0,0,1,0,1,1,1을 차례로 저장하면 됩니다. AND 게이트나 OR 게이트를 조립할 필요가 없고, 논리를 바꾸려면 저장 내용만 고치면 됩니다. FPGA 내부의 룩업 테이블도 바로 이 원리의 소형 버전이므로, ROM은 고정 데이터 저장뿐 아니라 임의의 조합 논리 함수 구현에도 쓰입니다.',
      },
    },
  ],
  pins: [
    { name: 'A0–A14', role: { zh: '地址输入（15 位）：选择 $2^{15} = 32768$ 个字中的某一个；通用 n 位地址可寻址 $2^n$ 个字。', en: 'Address inputs (15 bits): select one of $2^{15} = 32768$ words; in general n address bits address $2^n$ words.', ja: 'アドレス入力（15 ビット）：$2^{15} = 32768$ ワードのうち 1 つを選びます。一般に n ビットで $2^n$ ワードを指定できます。', ko: '주소 입력(15비트): $2^{15} = 32768$개 워드 중 하나를 선택합니다. 일반적으로 n비트 주소는 $2^n$개 워드를 지정합니다.' } },
    { name: 'D0–D7', role: { zh: '双向数据线（8 位）：读时输出所选字的 8 位数据，写时输入待写数据；未被选中时呈高阻。', en: 'Bidirectional data lines (8 bits): output the selected word on a read, accept input data on a write, and stay high-impedance when not selected.', ja: '双方向データ線（8 ビット）：読み出し時は選んだワードの 8 ビットを出力し、書き込み時はデータを入力します。非選択時はハイインピーダンスです。', ko: '양방향 데이터선(8비트): 읽을 때 선택한 워드의 8비트를 출력하고, 쓸 때 데이터를 입력받으며, 선택되지 않으면 하이 임피던스 상태가 됩니다.' } },
    { name: 'CS′', role: { zh: '片选，低电平有效：只有被选中的芯片才响应地址并驱动数据总线；多片扩展时由高位地址译码产生。', en: 'Chip select, active low: only the selected chip responds to the address and drives the data bus; with multiple chips, high address bits are decoded to generate it.', ja: 'チップセレクト（低レベル有効）：選ばれたチップだけがアドレスに応答しデータバスを駆動します。複数チップでは上位アドレスをデコードして作ります。', ko: '칩 선택, 액티브 로우: 선택된 칩만 주소에 응답하고 데이터 버스를 구동합니다. 여러 칩을 쓸 때는 상위 주소를 디코딩해 만듭니다.' } },
    { name: 'WE′', role: { zh: '写使能，低电平有效：与 CS′ 同时有效时，把数据线上的数据写入当前地址。', en: 'Write enable, active low: with CS′ also active, data on the data lines is written into the addressed word.', ja: 'ライトイネーブル（低レベル有効）：CS′ と同時に有効なとき、データ線のデータを現在のアドレスへ書き込みます。', ko: '쓰기 허용, 액티브 로우: CS′와 함께 유효할 때 데이터선의 데이터를 현재 주소에 기록합니다.' } },
    { name: 'OE′', role: { zh: '输出使能，低电平有效：读操作时打开输出缓冲器；多片挂同一总线时靠它避免同时驱动造成总线冲突。', en: 'Output enable, active low: turns on the output buffers for a read and prevents several chips from driving one bus at once.', ja: '出力イネーブル（低レベル有効）：読み出し時に出力バッファを開きます。複数チップが同じバスを同時に駆動する衝突を防ぎます。', ko: '출력 허용, 액티브 로우: 읽을 때 출력 버퍼를 열며, 여러 칩이 같은 버스를 동시에 구동하는 충돌을 막아 줍니다.' } },
    { name: 'VCC', role: { zh: '正电源，典型 +5 V；SRAM/DRAM 一旦掉电数据即丢失。', en: 'Positive supply, typically +5 V; SRAM and DRAM lose their data when this supply drops.', ja: '正電源（通常 +5 V）。SRAM/DRAM はこの電源が切れるとデータを失います。', ko: '양의 전원, 보통 +5 V입니다. SRAM/DRAM은 이 전원이 꺼지면 데이터를 잃습니다.' } },
    { name: 'GND', role: { zh: '参考地 0 V，所有地址、数据与控制信号都以它为电平基准。', en: 'Reference ground 0 V; all address, data, and control signals are referenced to it.', ja: '基準グラウンド 0 V。アドレス・データ・制御信号はすべてこれを基準にします。', ko: '기준 접지 0 V이며 모든 주소, 데이터, 제어 신호의 전압 기준입니다.' } },
  ],
  specs: [
    { label: { zh: '组织结构', en: 'Organization', ja: '構成', ko: '구성' }, value: { zh: '62256：32K×8 位；通用写作 $2^n \\times m$ 位', en: '62256: 32K×8 bits; in general $2^n \\times m$ bits', ja: '62256：32K×8 ビット。一般に $2^n \\times m$ ビット', ko: '62256: 32K×8비트, 일반적으로 $2^n \\times m$비트' } },
    { label: { zh: '存储容量', en: 'Capacity', ja: '記憶容量', ko: '저장 용량' }, value: { zh: '62256 为 256 Kbit = 32 KB；4096×8 为 32 Kbit = 4 KB', en: '62256 is 256 Kbit = 32 KB; 4096×8 is 32 Kbit = 4 KB', ja: '62256 は 256 Kbit = 32 KB、4096×8 は 32 Kbit = 4 KB', ko: '62256은 256 Kbit = 32 KB, 4096×8은 32 Kbit = 4 KB' } },
    { label: { zh: '地址线根数', en: 'Address lines', ja: 'アドレス線本数', ko: '주소선 개수' }, value: { zh: '$n = \\log_2(\\text{字数})$：4096 字需 12 根，32K 字需 15 根', en: '$n = \\log_2(\\text{words})$: 12 lines for 4096 words, 15 lines for 32K words', ja: '$n = \\log_2(\\text{ワード数})$：4096 ワードは 12 本、32K ワードは 15 本', ko: '$n = \\log_2(\\text{워드 수})$: 4096워드는 12개, 32K워드는 15개' } },
    { label: { zh: '读写访问时间', en: 'Read/write access time', ja: '読み書きアクセス時間', ko: '읽기/쓰기 액세스 시간' }, value: { zh: 'SRAM 约 10–100 ns；DRAM 约几十 ns；ROM 读出较慢但可预取', en: 'SRAM about 10–100 ns; DRAM tens of ns; ROM reads slower but can be prefetched', ja: 'SRAM 約 10〜100 ns、DRAM 数十 ns、ROM は読み出しが遅めだが先読み可能', ko: 'SRAM 약 10~100 ns, DRAM 수십 ns, ROM은 읽기가 느린 편이지만 미리 읽을 수 있음' } },
    { label: { zh: '数据保持与刷新', en: 'Retention and refresh', ja: 'データ保持とリフレッシュ', ko: '데이터 보존과 리프레시' }, value: { zh: 'SRAM/DRAM 掉电丢失；DRAM 每几毫秒刷新；ROM 可保存 10 年以上', en: 'SRAM/DRAM lose data on power-off; DRAM refreshes every few ms; ROM keeps data for 10+ years', ja: 'SRAM/DRAM は電源断で消失、DRAM は数ミリ秒ごとにリフレッシュ、ROM は 10 年以上保持', ko: 'SRAM/DRAM은 전원이 꺼지면 소실, DRAM은 몇 ms마다 리프레시, ROM은 10년 이상 보존' } },
    { label: { zh: '擦写寿命', en: 'Write/erase endurance', ja: '書き換え寿命', ko: '쓰기/지우기 수명' }, value: { zh: 'EEPROM 约 $10^5$–$10^6$ 次；Flash 约 $10^4$–$10^5$ 次（因工艺而异）', en: 'EEPROM about $10^5$–$10^6$ cycles; Flash about $10^4$–$10^5$ cycles depending on process', ja: 'EEPROM 約 $10^5$〜$10^6$ 回、フラッシュ約 $10^4$〜$10^5$ 回（プロセスによる）', ko: 'EEPROM 약 $10^5$~$10^6$회, 플래시 약 $10^4$~$10^5$회(공정에 따라 다름)' } },
  ],
  formulas: [
    { title: { zh: '存储容量', en: 'Storage capacity', ja: '記憶容量', ko: '저장 용량' }, tex: String.raw`M = 2^n \times m\ \text{bit}`, note: { zh: 'n 为地址线根数，m 为数据线根数（字长）；除以 8 得字节数。', en: 'n is the number of address lines and m the number of data lines (word length); divide by 8 for bytes.', ja: 'n はアドレス線の本数、m はデータ線の本数（ワード長）。8 で割るとバイト数になります。', ko: 'n은 주소선 개수, m은 데이터선 개수(워드 길이)이며, 8로 나누면 바이트 수가 됩니다.' } },
    { title: { zh: '地址线与字数', en: 'Address lines and word count', ja: 'アドレス線とワード数', ko: '주소선과 워드 수' }, tex: String.raw`\text{字数} = 2^n \quad\Longleftrightarrow\quad n = \log_2(\text{字数})`, note: { zh: '4096 字对应 $n = 12$ 根地址线；地址线不是 4096 根。', en: '4096 words means $n = 12$ address lines, not 4096 lines.', ja: '4096 ワードなら $n = 12$ 本のアドレス線で、4096 本ではありません。', ko: '4096워드이면 주소선은 $n = 12$개이며 4096개가 아닙니다.' } },
    { title: { zh: '容量扩展片数', en: 'Chip count for expansion', ja: '容量拡張の必要チップ数', ko: '용량 확장 칩 수' }, tex: String.raw`\text{片数} = \frac{\text{目标字数}}{\text{单片字数}} \times \frac{\text{目标位数}}{\text{单片位数}}`, note: { zh: '第一项是字扩展，第二项是位扩展；1K×8 扩成 4K×8 用 4 片，1K×4 扩成 1K×8 用 2 片。', en: 'The first factor is word expansion and the second bit expansion; 1K×8 to 4K×8 uses 4 chips, 1K×4 to 1K×8 uses 2 chips.', ja: '第 1 項がワード拡張、第 2 項がビット拡張です。1K×8 を 4K×8 にすると 4 個、1K×4 を 1K×8 にすると 2 個です。', ko: '첫째 항이 워드 확장, 둘째 항이 비트 확장입니다. 1K×8을 4K×8로 늘리면 4개, 1K×4를 1K×8로 늘리면 2개입니다.' } },
    { title: { zh: 'ROM 查找表', en: 'ROM lookup table', ja: 'ROM ルックアップテーブル', ko: 'ROM 룩업 테이블' }, tex: String.raw`Y_{m-1}\ldots Y_0 = \mathrm{ROM}\left[A_{n-1}\ldots A_0\right]`, note: { zh: 'n 位地址对应 $2^n$ 个最小项，每个地址存一个 m 位输出字，相当于 m 个 n 变量组合逻辑函数。', en: 'An n-bit address selects one of $2^n$ minterms and each address holds an m-bit output word, equivalent to m combinational functions of n variables.', ja: 'n ビットのアドレスが $2^n$ 個の最小項を選び、各アドレスに m ビットの出力ワードを格納するので、n 変数の組合せ論理関数 m 個に相当します。', ko: 'n비트 주소가 $2^n$개 최소항 중 하나를 선택하고 각 주소에 m비트 출력 워드를 저장하므로 n변수 조합 논리 함수 m개에 해당합니다.' } },
  ],
  applications: [
    { title: { zh: '固件与启动程序（Flash/ROM）', en: 'Firmware and boot code (Flash/ROM)', ja: 'ファームウェアとブートプログラム（フラッシュ/ROM）', ko: '펌웨어와 부팅 프로그램(플래시/ROM)' }, text: { zh: '电脑主板 BIOS、单片机程序、路由器固件都放在 Flash 或 ROM 中，断电后代码仍在，上电即可取指执行。', en: 'PC BIOS, microcontroller programs, and router firmware live in Flash or ROM so the code survives power-off and can be fetched as soon as the system boots.', ja: 'PC の BIOS、マイコンのプログラム、ルーターのファームウェアはフラッシュや ROM に置かれ、電源を切っても残るので起動直後から命令を読み出せます。', ko: 'PC BIOS, 마이크로컨트롤러 프로그램, 라우터 펌웨어는 플래시나 ROM에 들어 있어 전원을 꺼도 남고 부팅 직후 명령을 읽어 실행할 수 있습니다.' } },
    { title: { zh: '计算机主存（DRAM）', en: 'Computer main memory (DRAM)', ja: 'コンピュータの主記憶（DRAM）', ko: '컴퓨터 주기억장치(DRAM)' }, text: { zh: '内存条上的 DDR4/DDR5 芯片属于 DRAM，以 1T1C 单元做到大容量低成本，由内存控制器周期性刷新并负责读写。', en: 'The DDR4/DDR5 chips on a memory module are DRAM: 1T1C cells deliver large capacity at low cost, while the memory controller handles refresh and access.', ja: 'メモリモジュール上の DDR4/DDR5 チップは DRAM で、1T1C セルにより大容量・低コストを実現し、メモリコントローラがリフレッシュと読み書きを担当します。', ko: '메모리 모듈의 DDR4/DDR5 칩은 DRAM으로, 1T1C 셀로 큰 용량을 낮은 가격에 제공하며 메모리 컨트롤러가 리프레시와 읽기/쓰기를 담당합니다.' } },
    { title: { zh: 'CPU 高速缓存（SRAM）', en: 'CPU cache (SRAM)', ja: 'CPU キャッシュ（SRAM）', ko: 'CPU 캐시(SRAM)' }, text: { zh: 'L1/L2/L3 Cache 用 6 管 SRAM 实现，不需要刷新、访问只要几纳秒，让 CPU 不必每次都等慢得多的主存。', en: 'L1/L2/L3 caches use 6-transistor SRAM: no refresh and access in a few nanoseconds, so the CPU does not wait on much slower main memory every time.', ja: 'L1/L2/L3 キャッシュは 6 トランジスタ SRAM で作られ、リフレッシュ不要で数ナノ秒でアクセスできるため、CPU が毎回ずっと遅い主記憶を待たずに済みます。', ko: 'L1/L2/L3 캐시는 6트랜지스터 SRAM으로 만들어져 리프레시가 필요 없고 몇 나노초 만에 액세스되므로 CPU가 매번 훨씬 느린 주기억장치를 기다리지 않게 합니다.' } },
    { title: { zh: '大容量存储与 FPGA 配置（Flash/SRAM）', en: 'Mass storage and FPGA configuration (Flash/SRAM)', ja: '大容量ストレージと FPGA 構成（フラッシュ/SRAM）', ko: '대용량 저장장치와 FPGA 구성(플래시/SRAM)' }, text: { zh: 'U 盘和 SSD 用 Flash 保存文件；SRAM 型 FPGA 把配置比特流和查找表内容存在片内 SRAM 中，掉电即丢失，因此每次上电都要从外部 Flash 重新加载。', en: 'USB drives and SSDs keep files in Flash; an SRAM-based FPGA holds its configuration bitstream and lookup-table contents in on-chip SRAM, which is volatile, so it reloads from an external Flash at every power-up.', ja: 'USB メモリや SSD はフラッシュにファイルを保存します。SRAM 型 FPGA は構成ビットストリームとルックアップテーブルの内容を内蔵 SRAM に持つため電源断で失われ、起動のたびに外部フラッシュから読み込み直します。', ko: 'USB 메모리와 SSD는 플래시에 파일을 저장합니다. SRAM 방식 FPGA는 구성 비트스트림과 룩업 테이블 내용을 내장 SRAM에 두므로 전원이 꺼지면 사라져, 켤 때마다 외부 플래시에서 다시 불러옵니다.' } },
  ],
  pitfalls: [
    { title: { zh: '把地址线根数当成字数', en: 'Mistaking address lines for words', ja: 'アドレス線の本数をワード数と混同する', ko: '주소선 개수를 워드 수로 착각한다' }, text: { zh: 'n 根地址线给出 $2^n$ 个字。4096 字需要 12 根地址线而不是 4096 根；容量还要再乘位数 m。', en: 'n address lines give $2^n$ words. 4096 words need 12 address lines, not 4096; capacity then multiplies by the m data bits.', ja: 'n 本のアドレス線で $2^n$ ワードです。4096 ワードには 4096 本ではなく 12 本が必要で、容量はさらにビット数 m を掛けます。', ko: 'n개 주소선은 $2^n$개 워드를 만듭니다. 4096워드에는 4096개가 아니라 12개 주소선이 필요하고, 용량은 여기에 비트 수 m을 곱합니다.' } },
    { title: { zh: '把 PROM 当成 RAM', en: 'Treating PROM as RAM', ja: 'PROM を RAM とみなす', ko: 'PROM을 RAM으로 여긴다' }, text: { zh: 'PROM 只能写入一次且写入慢、掉电不丢，属于 ROM 家族；“可编程”不等于可高速反复随机读写。', en: 'PROM is written once, slowly, and keeps data without power — it belongs to ROM. Programmable does not mean high-speed repeated random writes.', ja: 'PROM は一度だけゆっくり書き込め、電源を切っても消えないので ROM ファミリです。「プログラマブル」は高速に何度もランダム書き換えできるという意味ではありません。', ko: 'PROM은 한 번 느리게 쓸 수 있고 전원을 꺼도 남으므로 ROM 패밀리입니다. ‘프로그래밍 가능’이 고속 반복 랜덤 쓰기를 뜻하지는 않습니다.' } },
    { title: { zh: 'SRAM 与 DRAM 的特点记反', en: 'Swapping SRAM and DRAM traits', ja: 'SRAM と DRAM の特徴を取り違える', ko: 'SRAM과 DRAM의 특징을 바꿔 기억한다' }, text: { zh: 'SRAM 是 6 管、快、无需刷新、用作 Cache；DRAM 是 1T1C、密度高、需刷新、用作主存。', en: 'SRAM is 6-transistor, fast, refresh-free, and used for cache; DRAM is 1T1C, dense, needs refresh, and is used for main memory.', ja: 'SRAM は 6 トランジスタで高速・リフレッシュ不要・キャッシュ用、DRAM は 1T1C で高密度・リフレッシュ必要・主記憶用です。', ko: 'SRAM은 6트랜지스터, 빠름, 리프레시 불필요, 캐시용이고 DRAM은 1T1C, 고밀도, 리프레시 필요, 주기억장치용입니다.' } },
    { title: { zh: '位扩展与字扩展的连线搞混', en: 'Mixing up bit and word expansion wiring', ja: 'ビット拡張とワード拡張の配線を混同する', ko: '비트 확장과 워드 확장 배선을 헷갈린다' }, text: { zh: '位扩展：地址线与片选并联、数据线分开接不同位；字扩展：数据线并联、低位地址共用、高位地址译码产生各片片选。', en: 'Bit expansion shares address lines and chip select and splits the data lines across bit positions; word expansion parallels the data lines, shares low address bits, and decodes high bits into separate chip selects.', ja: 'ビット拡張はアドレス線とチップセレクトを並列にしデータ線を各ビットへ分けます。ワード拡張はデータ線を並列にし、下位アドレスを共有して上位アドレスをデコードし各チップのチップセレクトを作ります。', ko: '비트 확장은 주소선과 칩 선택을 공유하고 데이터선을 비트 위치별로 나눕니다. 워드 확장은 데이터선을 병렬로 묶고 하위 주소를 공유하며 상위 주소를 디코딩해 각 칩의 칩 선택을 만듭니다.' } },
  ],
  examTips: {
    zh: [
      '4096×8：12 根地址线、8 根数据线，容量 32 Kbit = 4 KB。',
      'ROM 非易失（掩膜/PROM/EPROM/EEPROM/Flash）；SRAM 6 管、快、不刷新、做 Cache；DRAM 1T1C、密、要刷新、做主存。',
      '扩展片数 =（目标字数/单片字数）×（目标位数/单片位数）；字扩展时地址线增加 $\\log_2(片数)$ 根并用译码器产生片选。',
      'ROM 当 LUT：n 位地址对应 $2^n$ 个最小项，每个地址存 m 位输出；改逻辑就是改存储内容。',
    ],
    en: [
      '4096×8: 12 address lines, 8 data lines, capacity 32 Kbit = 4 KB.',
      'ROM is nonvolatile (mask/PROM/EPROM/EEPROM/Flash); SRAM is 6T, fast, refresh-free, for cache; DRAM is 1T1C, dense, needs refresh, for main memory.',
      'Chips needed = (target words / words per chip) × (target bits / bits per chip); word expansion adds $\\log_2(\\text{chips})$ address lines and uses a decoder for chip selects.',
      'ROM as LUT: n address bits index $2^n$ minterms and each address stores an m-bit output; changing the function means changing the stored words.',
    ],
    ja: [
      '4096×8：アドレス線 12 本、データ線 8 本、容量 32 Kbit = 4 KB。',
      'ROM は不揮発（マスク/PROM/EPROM/EEPROM/フラッシュ）。SRAM は 6T・高速・リフレッシュ不要でキャッシュ用、DRAM は 1T1C・高密度・リフレッシュ必要で主記憶用。',
      '必要チップ数 =（目標ワード数/1 チップのワード数）×（目標ビット数/1 チップのビット数）。ワード拡張ではアドレス線が $\\log_2(\\text{チップ数})$ 本増え、デコーダでチップセレクトを作ります。',
      'ROM を LUT とするとき、n ビットのアドレスが $2^n$ 個の最小項に対応し、各アドレスに m ビットの出力を格納します。論理の変更は記憶内容の変更で済みます。',
    ],
    ko: [
      '4096×8: 주소선 12개, 데이터선 8개, 용량 32 Kbit = 4 KB.',
      'ROM은 비휘발성(마스크/PROM/EPROM/EEPROM/플래시), SRAM은 6T·빠름·리프레시 불필요·캐시용, DRAM은 1T1C·고밀도·리프레시 필요·주기억장치용입니다.',
      '필요 칩 수 = (목표 워드 수/칩당 워드 수) × (목표 비트 수/칩당 비트 수). 워드 확장에서는 주소선이 $\\log_2(\\text{칩 수})$개 늘고 디코더로 칩 선택을 만듭니다.',
      'ROM을 LUT로 쓸 때 n비트 주소는 $2^n$개 최소항을 가리키고 각 주소에 m비트 출력을 저장합니다. 논리를 바꾸려면 저장 내용을 바꾸면 됩니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '一片 4096×8 位的存储器，需要多少根地址线、多少根数据线，容量是多少？', en: 'A 4096×8 memory chip needs how many address lines, how many data lines, and what capacity?', ja: '4096×8 ビットのメモリチップに必要なアドレス線とデータ線の本数、容量は？', ko: '4096×8비트 메모리 칩에 필요한 주소선과 데이터선 개수, 용량은?' },
      options: {
        zh: ['12 根地址线、8 根数据线、32 KB', '12 根地址线、8 根数据线、4 KB', '8 根地址线、12 根数据线、4 KB', '4096 根地址线、8 根数据线、32 Kbit'],
        en: ['12 address lines, 8 data lines, 32 KB', '12 address lines, 8 data lines, 4 KB', '8 address lines, 12 data lines, 4 KB', '4096 address lines, 8 data lines, 32 Kbit'],
        ja: ['アドレス線 12 本、データ線 8 本、32 KB', 'アドレス線 12 本、データ線 8 本、4 KB', 'アドレス線 8 本、データ線 12 本、4 KB', 'アドレス線 4096 本、データ線 8 本、32 Kbit'],
        ko: ['주소선 12개, 데이터선 8개, 32 KB', '주소선 12개, 데이터선 8개, 4 KB', '주소선 8개, 데이터선 12개, 4 KB', '주소선 4096개, 데이터선 8개, 32 Kbit'],
      },
      answer: 1,
      explain: { zh: '$4096 = 2^{12}$，所以地址线 12 根；每字 8 位，数据线 8 根；容量 $4096 \\times 8 = 32768$ bit $= 32$ Kbit $= 4$ KB。32 KB 是把 32 Kbit 错当成字节，4096 根是把字数当成了地址线数。', en: '$4096 = 2^{12}$, so there are 12 address lines; 8 bits per word means 8 data lines; capacity is $4096 \\times 8 = 32768$ bits $= 32$ Kbit $= 4$ KB. 32 KB wrongly treats 32 Kbit as bytes, and 4096 lines confuses word count with address lines.', ja: '$4096 = 2^{12}$ なのでアドレス線は 12 本、1 ワード 8 ビットなのでデータ線は 8 本、容量は $4096 \\times 8 = 32768$ ビット $= 32$ Kbit $= 4$ KB です。32 KB は 32 Kbit をバイトと取り違えたもの、4096 本はワード数をアドレス線数と混同したものです。', ko: '$4096 = 2^{12}$이므로 주소선은 12개, 워드당 8비트이므로 데이터선은 8개이며 용량은 $4096 \\times 8 = 32768$비트 $= 32$ Kbit $= 4$ KB입니다. 32 KB는 32 Kbit를 바이트로 착각한 것이고, 4096개는 워드 수를 주소선 수로 혼동한 것입니다.' },
    },
    {
      question: { zh: '需要大容量、低成本，但必须周期性刷新，并且读出是破坏性的存储器，最适合用作计算机主存的是？', en: 'Which memory offers large capacity and low cost, needs periodic refresh, and has destructive reads, making it best for computer main memory?', ja: '大容量・低コストだが定期的なリフレッシュが必要で、読み出しが破壊的なメモリはどれで、主記憶に最適か？', ko: '대용량·저비용이지만 주기적 리프레시가 필요하고 읽기가 파괴적인 메모리로 컴퓨터 주기억장치에 가장 알맞은 것은?' },
      options: {
        zh: ['SRAM', 'Flash', 'DRAM', '掩膜 ROM'],
        en: ['SRAM', 'Flash', 'DRAM', 'Mask ROM'],
        ja: ['SRAM', 'フラッシュ', 'DRAM', 'マスク ROM'],
        ko: ['SRAM', '플래시', 'DRAM', '마스크 ROM'],
      },
      answer: 2,
      explain: { zh: 'DRAM 用 1T1C 单元，容量大、成本低，电容漏电所以必须刷新，读出后要回写，是主存的主力。SRAM 快但每位 6 管且不需要刷新，用于 Cache；Flash 和掩膜 ROM 都是非易失的 ROM 家族，不做主存。', en: 'DRAM uses a 1T1C cell: dense and cheap, but the capacitor leaks so refresh is mandatory and a read must be restored — ideal for main memory. SRAM is fast but uses 6 transistors per bit and needs no refresh, so it serves cache; Flash and mask ROM are nonvolatile ROM family members, not main memory.', ja: 'DRAM は 1T1C セルで大容量・低コストですが、キャパシタが漏れるためリフレッシュが必須で、読み出し後は書き戻しが必要です。そのため主記憶の主力になります。SRAM は高速ですが 1 ビットに 6 個のトランジスタを使いリフレッシュ不要なのでキャッシュ用、フラッシュとマスク ROM は不揮発性の ROM ファミリで主記憶には使いません。', ko: 'DRAM은 1T1C 셀로 대용량·저비용이지만 커패시터가 새므로 리프레시가 필수이고 읽은 뒤 다시 써야 하므로 주기억장치의 주력입니다. SRAM은 빠르지만 비트당 6개 트랜지스터를 쓰고 리프레시가 필요 없어 캐시용이며, 플래시와 마스크 ROM은 비휘발성 ROM 패밀리라 주기억장치로 쓰지 않습니다.' },
    },
    {
      question: { zh: '要用 1K×4 位的芯片组成 1K×8 位的存储器，需要几片芯片？地址线共几根？', en: 'To build a 1K×8 memory from 1K×4 chips, how many chips and how many address lines are needed?', ja: '1K×4 ビットのチップで 1K×8 ビットのメモリを作るには、チップ何個とアドレス線何本が必要？', ko: '1K×4비트 칩으로 1K×8비트 메모리를 만들려면 칩 몇 개와 주소선 몇 개가 필요한가?' },
      options: {
        zh: ['2 片，10 根地址线', '2 片，11 根地址线', '4 片，10 根地址线', '8 片，12 根地址线'],
        en: ['2 chips, 10 address lines', '2 chips, 11 address lines', '4 chips, 10 address lines', '8 chips, 12 address lines'],
        ja: ['2 個、アドレス線 10 本', '2 個、アドレス線 11 本', '4 個、アドレス線 10 本', '8 個、アドレス線 12 本'],
        ko: ['2개, 주소선 10개', '2개, 주소선 11개', '4개, 주소선 10개', '8개, 주소선 12개'],
      },
      answer: 0,
      explain: { zh: '字数不变、位数从 4 位扩到 8 位，这是位扩展：片数 $= 8/4 = 2$，两片地址线和片选并联、数据线各接 4 位；字数仍是 1K $= 2^{10}$，所以地址线仍是 10 根。4 片/8 片和 12 根属于字扩展的算法。', en: 'Word count stays 1K while width grows from 4 to 8 bits — that is bit expansion: $8/4 = 2$ chips, sharing address lines and chip select while each drives 4 data bits. The word count is still 1K $= 2^{10}$, so 10 address lines remain. 4 or 8 chips and 12 lines belong to word expansion.', ja: 'ワード数は 1K のままでビット幅を 4 から 8 へ広げるビット拡張です。チップ数は $8/4 = 2$ 個で、アドレス線とチップセレクトを共有しデータ線を 4 ビットずつ担当します。ワード数は 1K $= 2^{10}$ のままなのでアドレス線は 10 本です。4 個・8 個や 12 本はワード拡張の計算です。', ko: '워드 수는 1K 그대로이고 비트 폭만 4비트에서 8비트로 늘리는 비트 확장입니다. 칩 수는 $8/4 = 2$개이며 주소선과 칩 선택을 공유하고 데이터선을 4비트씩 나눠 맡습니다. 워드 수는 여전히 1K $= 2^{10}$이므로 주소선은 10개입니다. 4개·8개나 12개는 워드 확장 계산입니다.' },
    },
  ],
  related: ['decoder-74hc138', 'd-flipflop', 'mux-74hc151', 'pld'],
  lab: { engine: 'memory' },
  model3d: { kind: 'dip', label: '62256 SRAM', pins: 28, bodyColor: '#1b1e24', accent: '#2f9e8f' },
  sources: [
    '数字电子技术 · 第7章 半导体存储器',
    '核心讲义 · 数电 六、半导体存储器与 A/D、D/A 转换（6.1 半导体存储器）',
    '历年真题 · 2022–2023 填空：存储器两大类 ROM、RAM',
    '数字电子技术 · 第8章 可编程逻辑器件（LUT 与 ROM 实现组合逻辑）',
  ],
};

export default memory;
