import type { ComponentDoc } from '../../types';

const currentSource: ComponentDoc = {
  id: 'current-source',
  course: 'analog',
  category: 'amplifier',
  chapter: 'analog-7',
  order: 14,
  level: 'advanced',
  name: { zh: '电流源', en: 'Current Source', ja: '定電流源', ko: '정전류원' },
  alias: { zh: '恒流源 / 电流镜 / 有源负载', en: 'Constant-current source / Current mirror / Active load', ja: '定電流源 / カレントミラー / アクティブ負荷', ko: '정전류원 / 전류 미러 / 능동 부하' },
  symbol: 'current-source',
  tagline: {
    zh: '输出电流我说了算：只要还有电压裕量，负载怎么变，电流都纹丝不动。',
    en: 'The current is non-negotiable: as long as voltage headroom remains, the load can change and the current stays put.',
    ja: '電流は譲りません。電圧の余裕がある限り、負荷が変わっても電流はびくともしません。',
    ko: '전류는 양보하지 않습니다. 전압 여유가 남아 있는 한 부하가 변해도 전류는 꿈쩍하지 않아요.',
  },
  analogy: {
    zh: '电压源像一座保持水压不变的水塔，而电流源像一台定流量输液泵：不管下方管路有多曲折，它每秒都推进同样多的液体。只有当出口被堵死（电压不够）或者超过泵的耐压上限时，它才无法继续维持设定流量。这种“认准流量、不认阻力”的性格，正好用来给电路里的各级晶体管提供稳定的偏置电流。',
    en: 'A voltage source is like a water tower that holds pressure constant; a current source is like a metering infusion pump that delivers the same volume every second no matter how winding the pipe downstream is. Only when the outlet is blocked (not enough voltage headroom) or the pump reaches its pressure limit does it fail to keep the set flow. That “flow first, resistance later” temperament is exactly what bias networks need to feed every transistor stage a steady current.',
    ja: '電圧源は水圧を一定に保つ給水塔、電流源は一定流量を送る輸液ポンプのようなものです。下流の配管がどれだけ曲がっていても、毎秒同じ量の液体を送り出します。出口が詰まる（電圧の余裕がない）、あるいはポンプの耐圧上限を超えると、設定流量を保てなくなります。この「抵抗ではなく流量を見る」性質が、各段のトランジスタに安定したバイアス電流を与えるのにぴったりなのです。',
    ko: '전압원은 수압을 일정하게 유지하는 급수탑이고, 전류원은 일정 유량을 밀어내는 정량 주입 펌프와 같습니다. 아래쪽 배관이 아무리 구불구불해도 매초 같은 양의 액체를 보냅니다. 출구가 막히거나(전압 여유 부족) 펌프의 내압 한계를 넘어설 때만 설정 유량을 유지하지 못하죠. 저항이 아니라 유량을 본다는 이 성질 덕분에, 회로 각 단의 트랜지스터에 안정적인 바이어스 전류를 공급하기에 딱 맞습니다.',
  },
  overview: {
    zh: '电流源是输出电流基本不随负载变化的电路单元，理想电流源的内阻无穷大，实际电流源用输出电阻 $r_o$ 衡量“恒流”的硬度。集成电路里几乎不直接用大电阻做偏置，而是用晶体管搭成电流镜：一只管子接成二极管设定基准电流，另一只管子复制它，既省面积又能给差分对、共射/共源级提供稳定偏置和有源负载。有源负载能在直流压降很小的前提下提供很高的交流电阻，让单级放大器轻松达到几千倍的电压增益；LM334 这类三端可调恒流源则用一只电阻把电流设定在 1 µA–10 mA。关键限制是顺从电压（compliance）：负载电压一旦把输出管挤进饱和区，恒流特性就会突然失效。',
    en: 'A current source is a circuit block whose output current stays essentially fixed as the load changes; an ideal current source has infinite internal resistance, while a real one is judged by its output resistance $r_o$. Integrated circuits rarely use big resistors for biasing. Instead they use transistor current mirrors: one diode-connected transistor sets a reference current and a second copies it, saving area while biasing differential pairs and CE/CS stages and serving as active loads. An active load offers a huge small-signal resistance with only a small DC drop, letting a single stage reach voltage gains of thousands; parts such as the LM334 are adjustable three-terminal current sources that set 1 µA–10 mA with one resistor. The key limit is compliance voltage: once the load pushes the output transistor into saturation, constant-current behavior collapses.',
    ja: '電流源は、負荷が変わっても出力電流がほぼ一定に保たれる回路ブロックです。理想電流源の内部抵抗は無限大で、実物は出力抵抗 $r_o$ の大きさで「定電流の硬さ」を評価します。集積回路では大きな抵抗をバイアスに使わず、トランジスタで作ったカレントミラーを使います。ダイオード接続した 1 個で基準電流を決め、もう 1 個でそれをコピーすることで面積を節約しつつ、差動対や CE/CS 段に安定したバイアスとアクティブ負荷を与えます。アクティブ負荷は小さな直流電圧降下で非常に大きな小信号抵抗を実現し、一段で数千倍の電圧利得を可能にします。LM334 のような 3 端子可変定電流源は、1 本の抵抗で 1 µA〜10 mA を設定できます。最大の制限はコンプライアンス電圧で、負荷電圧が出力トランジスタを飽和させると定電流性は急に失われます。',
    ko: '전류원은 부하가 변해도 출력 전류가 거의 일정하게 유지되는 회로 블록입니다. 이상적인 전류원의 내부 저항은 무한대이고, 실제 전류원은 출력 저항 $r_o$의 크기로 ‘정전류의 강도’를 평가합니다. 집적회로에서는 큰 저항을 바이어스용으로 쓰지 않고, 트랜지스터로 만든 전류 미러를 사용합니다. 다이오드 연결 트랜지스터 하나가 기준 전류를 정하고 다른 하나가 이를 복사해, 면적을 아끼면서 차동쌍과 CE/CS단에 안정된 바이어스와 능동 부하를 제공합니다. 능동 부하는 작은 직류 전압 강하로 매우 큰 소신호 저항을 얻어 한 단에서 수천 배의 전압 이득을 가능하게 합니다. LM334 같은 3단자 가변 정전류원은 저항 하나로 1 µA~10 mA를 설정합니다. 핵심 제약은 컴플라이언스 전압으로, 부하 전압이 출력 트랜지스터를 포화영역으로 밀어 넣으면 정전류 특성이 급격히 무너집니다.',
  },
  principle: [
    {
      title: { zh: '① 理想电流源：先看“恒流”与顺从电压', en: '① The ideal current source: constant current and compliance voltage', ja: '① 理想電流源：「定電流」とコンプライアンス電圧', ko: '① 이상 전류원: ‘정전류’와 컴플라이언스 전압' },
      text: {
        zh: '理想电流源的输出电流 $i_o=I_S$ 与端电压无关，等效内阻无穷大；实际电流源则用输出电阻 $r_o=\\Delta v_o/\\Delta i_o$ 来衡量，$r_o$ 越大，接上负载后电流越“硬”。它和电压源正好对偶：电压源怕短路、允许开路，电流源怕开路（没有通路就无法维持电流）、允许短路（短路时端电压为 0）。但恒流是有条件的，输出端电压必须落在顺从电压范围内：例如某恒流源标称 1 mA、顺从范围 0.3–5 V，它只能驱动 300 Ω–5 kΩ 的负载（$V=IR$ 分别为 0.3 V 和 5 V），接 10 kΩ 就需要 10 V，超出上限而失效。',
        en: 'An ideal current source delivers $i_o=I_S$ regardless of its terminal voltage, which means infinite internal resistance; a real one is measured by its output resistance $r_o=\\Delta v_o/\\Delta i_o$, and the larger $r_o$, the “stiffer” the current. It is the dual of a voltage source: a voltage source hates shorts and tolerates an open circuit, while a current source hates an open circuit (no path means no current) and tolerates a short (zero terminal voltage). Constant current holds only inside the compliance range: a source rated 1 mA with a 0.3–5 V compliance window can drive loads from 300 Ω to 5 kΩ ($V=IR$ equals 0.3–5 V), but a 10 kΩ load would demand 10 V and push it out of regulation.',
        ja: '理想電流源は端子電圧によらず $i_o=I_S$ を流し、内部抵抗は無限大です。実物は出力抵抗 $r_o=\\Delta v_o/\\Delta i_o$ で評価し、$r_o$ が大きいほど電流は「硬く」なります。電圧源の双対で、電圧源は短絡が苦手で開放は許されますが、電流源は開放が苦手（経路がなければ電流を流せない）で短絡は許されます（端子電圧 0）。ただし定電流が成り立つのはコンプライアンス範囲内だけです。例えば 1 mA、コンプライアンス 0.3〜5 V の電流源は 300 Ω〜5 kΩ の負荷（$V=IR$ が 0.3〜5 V）しか駆動できず、10 kΩ をつなぐと 10 V が必要になって範囲外となり、定電流性を失います。',
        ko: '이상 전류원은 단자 전압과 무관하게 $i_o=I_S$를 흘리며, 내부 저항이 무한대입니다. 실제 소자는 출력 저항 $r_o=\\Delta v_o/\\Delta i_o$로 평가하며 $r_o$가 클수록 전류가 ‘단단’합니다. 전압원의 쌍대 관계로, 전압원은 단락을 싫어하고 개방은 견디지만, 전류원은 개방을 싫어하고(경로가 없으면 전류를 흘릴 수 없음) 단락은 견딥니다(단자 전압 0). 다만 정전류는 컴플라이언스 범위 안에서만 성립합니다. 예를 들어 1 mA, 컴플라이언스 0.3~5 V인 전류원은 300 Ω~5 kΩ 부하($V=IR$이 0.3~5 V)만 구동할 수 있으며, 10 kΩ을 달면 10 V가 필요해 범위를 벗어나 정전류 특성을 잃습니다.',
      },
    },
    {
      title: { zh: '② 基本镜像电流源：一只设定，一只复制', en: '② The basic current mirror: one sets, one copies', ja: '② 基本カレントミラー：1 個が設定し、1 個がコピーする', ko: '② 기본 전류 미러: 하나가 설정하고 하나가 복사한다' },
      text: {
        zh: '把两只匹配的 NPN 管 Q1、Q2 的基极和发射极分别并在一起，再把 Q1 的集电极与基极短接（二极管接法），就得到最基本的电流镜：基准电阻 $R_{REF}$ 接在 $V_{CC}$ 与 Q1 集电极之间，产生 $I_{REF}=(V_{CC}-V_{BE})/R_{REF}\\approx(5\\text{ V}-0.7\\text{ V})/4.3\\text{ kΩ}=1\\text{ mA}$。因为 Q2 的 $V_{BE}$ 与 Q1 相同，只要 Q2 仍处于放大区且 $V_{CE2}\\approx V_{CE1}$，两管特性匹配就有 $I_{C2}\\approx I_{REF}$，所以 $V_{C2}$ 至少要留 0.2–0.3 V 的 $V_{CE(sat)}$ 裕量。MOS 版本同理：两只管子共享 $V_{GS}$，按宽长比复制电流，没有栅极电流误差，但输出电阻由沟道长度调制决定。',
        en: 'Tie the bases and emitters of two matched NPN transistors Q1 and Q2 together, and short Q1’s collector to its base (diode connection): that is the basic current mirror, where a reference resistor $R_{REF}$ from $V_{CC}$ to Q1’s collector sets $I_{REF}=(V_{CC}-V_{BE})/R_{REF}\\approx(5\\text{ V}-0.7\\text{ V})/4.3\\text{ kΩ}=1\\text{ mA}$. Since Q2 sees the same $V_{BE}$ as Q1, matching gives $I_{C2}\\approx I_{REF}$ as long as Q2 stays in the active region and $V_{CE2}\\approx V_{CE1}$, so keep $V_{C2}$ above roughly 0.2–0.3 V of $V_{CE(sat)}$ headroom. The MOS version works the same way, sharing $V_{GS}$ and scaling current by aspect ratio with no gate-current error, while its output resistance is set by channel-length modulation.',
        ja: '特性の揃った NPN トランジスタ Q1、Q2 のベース同士とエミッタ同士をそれぞれつなぎ、Q1 のコレクタとベースを短絡（ダイオード接続）すると基本カレントミラーになります。$V_{CC}$ と Q1 コレクタの間の基準抵抗 $R_{REF}$ が $I_{REF}=(V_{CC}-V_{BE})/R_{REF}\\approx(5\\text{ V}-0.7\\text{ V})/4.3\\text{ kΩ}=1\\text{ mA}$ を決めます。Q2 の $V_{BE}$ は Q1 と同じなので、Q2 が増幅領域にあり $V_{CE2}\\approx V_{CE1}$ であれば、特性が揃っている限り $I_{C2}\\approx I_{REF}$ になります。そのため $V_{C2}$ は $V_{CE(sat)}$ として 0.2〜0.3 V 程度の余裕を残して高く保つ必要があります。MOS 版も同様で、$V_{GS}$ を共有し縦横比で電流をコピーします。ゲート電流の誤差はありませんが、出力抵抗はチャネル長変調で決まります。',
        ko: '특성이 일치하는 NPN 트랜지스터 Q1, Q2의 베이스끼리, 이미터끼리 각각 연결하고 Q1의 컬렉터와 베이스를 단락(다이오드 연결)하면 기본 전류 미러가 됩니다. $V_{CC}$와 Q1 컬렉터 사이의 기준 저항 $R_{REF}$가 $I_{REF}=(V_{CC}-V_{BE})/R_{REF}\\approx(5\\text{ V}-0.7\\text{ V})/4.3\\text{ kΩ}=1\\text{ mA}$를 정합니다. Q2의 $V_{BE}$가 Q1과 같으므로 Q2가 활성 영역에 있고 $V_{CE2}\\approx V_{CE1}$이면 특성이 일치하는 한 $I_{C2}\\approx I_{REF}$가 됩니다. 따라서 $V_{C2}$는 $V_{CE(sat)}$ 기준 0.2~0.3 V 정도의 여유를 남기고 높게 유지해야 합니다. MOS 버전도 같은 원리로 $V_{GS}$를 공유하고 가로세로비로 전류를 복사합니다. 게이트 전류 오차는 없지만 출력 저항은 채널 길이 변조로 결정됩니다.',
      },
    },
    {
      title: { zh: '③ 精度修正：β 误差、Widlar 微电流与 Wilson 高阻', en: '③ Accuracy fixes: β error, Widlar microcurrent, and Wilson high resistance', ja: '③ 精度向上：β 誤差、ワイドラー微少電流源、ウィルソン高抵抗源', ko: '③ 정밀도 보정: β 오차, Widlar 미소 전류원, Wilson 고저항원' },
      text: {
        zh: '基本镜像并不完美：有限 β 使 $I_{REF}$ 中有一部分被两只基极分走，$I_{C2}=I_{REF}/(1+2/\\beta)$，β=100 时约偏低 2%，β 越小误差越大；此外还有 $V_{BE}$ 失配和 $V_{CE}$ 不同引起的 Early 效应误差。需要远小于基准的微电流时，用 Widlar 源：在 Q2 发射极串一只 $R_2$，让两管 $V_{BE}$ 之差落在 $R_2$ 上，得到 $I_{C2}\\approx(V_T/R_2)\\ln(I_{REF}/I_{C2})$；例如 $I_{REF}=1$ mA、目标 $I_{C2}=10$ µA 时，$R_2\\approx\\frac{26\\text{ mV}\\times\\ln 100}{10\\text{ µA}}\\approx12\\text{ kΩ}$，不必用 100 kΩ 的大电阻。Wilson 源用第三只管子引入负反馈，把输出电阻提高到约 $(\\beta/2)r_o$；需要更高输出电阻时还可采用共源共栅（cascode）电流源。',
        en: 'The basic mirror is not perfect: finite β diverts part of $I_{REF}$ into two base currents, giving $I_{C2}=I_{REF}/(1+2/\\beta)$, about 2% low at β=100 and worse at lower β, on top of $V_{BE}$ mismatch and Early-effect error from unequal $V_{CE}$. When a current far below $I_{REF}$ is needed, use a Widlar source: put $R_2$ in Q2’s emitter so the $V_{BE}$ difference appears across $R_2$, yielding $I_{C2}\\approx(V_T/R_2)\\ln(I_{REF}/I_{C2})$. For $I_{REF}=1$ mA and a target of 10 µA, $R_2\\approx\\frac{26\\text{ mV}\\times\\ln 100}{10\\text{ µA}}\\approx12\\text{ kΩ}$ — far smaller than a 100 kΩ resistor would be. A Wilson source adds a third transistor for negative feedback and raises the output resistance to roughly $(\\beta/2)r_o$; cascode mirrors are another way to get very high $r_o$ with low headroom cost.',
        ja: '基本ミラーは完璧ではありません。有限の β により $I_{REF}$ の一部が 2 つのベース電流に分流し、$I_{C2}=I_{REF}/(1+2/\\beta)$ となります。β=100 で約 2% 低く、β が小さいほど誤差が増えます。さらに $V_{BE}$ のミスマッチや $V_{CE}$ の差によるアーリー効果の誤差も加わります。$I_{REF}$ よりはるかに小さい電流が必要なときはワイドラー源を使います。Q2 のエミッタに $R_2$ を入れると $V_{BE}$ の差が $R_2$ に現れ、$I_{C2}\\approx(V_T/R_2)\\ln(I_{REF}/I_{C2})$ が得られます。$I_{REF}=1$ mA、目標 $I_{C2}=10$ µA なら $R_2\\approx\\frac{26\\text{ mV}\\times\\ln 100}{10\\text{ µA}}\\approx12\\text{ kΩ}$ で、100 kΩ の大きな抵抗は不要です。ウィルソン源は 3 個目のトランジスタで負帰還をかけ、出力抵抗をおおよそ $(\\beta/2)r_o$ まで高めます。カスコードミラーも高い $r_o$ と小さな電圧余裕の両立に有効です。',
        ko: '기본 미러는 완벽하지 않습니다. 유한한 β 때문에 $I_{REF}$의 일부가 두 베이스 전류로 빠져 $I_{C2}=I_{REF}/(1+2/\\beta)$가 되며, β=100에서 약 2% 낮고 β가 작을수록 오차가 커집니다. 여기에 $V_{BE}$ 불일치와 $V_{CE}$ 차이로 인한 얼리 효과 오차도 더해집니다. $I_{REF}$보다 훨씬 작은 전류가 필요하면 Widlar 전류원을 씁니다. Q2 이미터에 $R_2$를 넣어 두 $V_{BE}$의 차이가 $R_2$에 걸리게 하면 $I_{C2}\\approx(V_T/R_2)\\ln(I_{REF}/I_{C2})$를 얻습니다. $I_{REF}=1$ mA, 목표 $I_{C2}=10$ µA이면 $R_2\\approx\\frac{26\\text{ mV}\\times\\ln 100}{10\\text{ µA}}\\approx12\\text{ kΩ}$로 100 kΩ 큰 저항이 필요 없습니다. Wilson 전류원은 세 번째 트랜지스터로 부궤환을 걸어 출력 저항을 대략 $(\\beta/2)r_o$까지 높입니다. 캐스코드 미러도 높은 $r_o$와 작은 전압 여유를 함께 얻는 방법입니다.',
      },
    },
    {
      title: { zh: '④ 有源负载：用电流源代替大电阻，把增益做上去', en: '④ Active load: replace the big resistor with a current source to raise gain', ja: '④ アクティブ負荷：大きな抵抗の代わりに電流源を使い利得を稼ぐ', ko: '④ 능동 부하: 큰 저항 대신 전류원을 써서 이득을 올린다' },
      text: {
        zh: '在集成电路里，想把共射/共源级的电压增益 $A_v=-g_m R_L^{\\prime}$ 做大，就要增大交流负载电阻；但直接用大电阻会占用巨大面积，还会吃掉大量直流压降。把 $R_C$ 换成电流源后，直流时它只占 0.2–0.3 V 的电压裕量、却设定合适的静态电流，交流时它呈现 $r_o=V_A/I_C$ 的高电阻，一举两得。例如 $g_m=40$ mS、用 10 kΩ 电阻时 $A_v=-400$；换成由电流镜构成的有源负载，输出管 $r_o=100$ kΩ 与放大管 $r_o=100$ kΩ 并联，$A_v=-g_m(100\\text{ kΩ}\\parallel100\\text{ kΩ})=-2000$，增益提高 5 倍。差分对的尾电流源也是电流源：它用很高的交流电阻压制共模电流，使共模增益下降、CMRR 提高；再配合电流镜有源负载，还能把双端差模信号单端输出而不损失一半增益。',
        en: 'Inside an IC, raising the voltage gain $A_v=-g_m R_L^{\\prime}$ of a CE/CS stage means raising its AC load resistance, yet a physical big resistor costs huge area and burns DC headroom. Replace $R_C$ with a current source and it uses only 0.2–0.3 V of headroom while setting the right quiescent current, then presents $r_o=V_A/I_C$ as its AC resistance — both goals at once. For example, with $g_m=40$ mS and a 10 kΩ resistor, $A_v=-400$; with a current-mirror active load giving $r_o=100$ kΩ in parallel with the amplifying transistor’s $r_o=100$ kΩ, $A_v=-g_m(100\\text{ kΩ}\\parallel100\\text{ kΩ})=-2000$, five times more gain. The tail current source of a differential pair is the same idea: its high AC resistance chokes common-mode current, lowering common-mode gain and raising CMRR, and a current-mirror active load even converts a differential output to single-ended without losing half the gain.',
        ja: 'IC の中で CE/CS 段の電圧利得 $A_v=-g_m R_L^{\\prime}$ を上げるには交流負荷抵抗を大きくしますが、巨大な実抵抗は面積を食い、直流電圧の余裕も大量に消費します。$R_C$ を電流源に置き換えると、直流では 0.2〜0.3 V の余裕しか使わずに適切な静止電流を設定し、交流では $r_o=V_A/I_C$ という高い抵抗を示すので一石二鳥です。例えば $g_m=40$ mS で 10 kΩ の抵抗なら $A_v=-400$ ですが、カレントミラー型アクティブ負荷で $r_o=100$ kΩ が増幅管の $r_o=100$ kΩ と並列になると $A_v=-g_m(100\\text{ kΩ}\\parallel100\\text{ kΩ})=-2000$ となり、利得は 5 倍になります。差動対のテール電流源も同じ考え方で、高い交流抵抗が同相電流を抑えて同相利得を下げ CMRR を高めます。さらにミラー型アクティブ負荷を使えば、差動出力を利得半分の損失なしにシングルエンドへ変換できます。',
        ko: 'IC 내부에서 CE/CS단의 전압 이득 $A_v=-g_m R_L^{\\prime}$을 키우려면 교류 부하 저항을 키워야 하지만, 큰 실물 저항은 면적을 많이 차지하고 직류 전압 여유도 크게 잡아먹습니다. $R_C$를 전류원으로 바꾸면 직류에서는 0.2~0.3 V의 여유만 쓰면서 적절한 정지 전류를 정하고, 교류에서는 $r_o=V_A/I_C$의 큰 저항을 보여 일석이조입니다. 예를 들어 $g_m=40$ mS에 10 kΩ 저항이면 $A_v=-400$이지만, 전류 미러 능동 부하로 $r_o=100$ kΩ이 증폭 트랜지스터의 $r_o=100$ kΩ과 병렬이 되면 $A_v=-g_m(100\\text{ kΩ}\\parallel100\\text{ kΩ})=-2000$으로 이득이 5배 커집니다. 차동쌍의 테일 전류원도 같은 원리로, 높은 교류 저항이 동상 전류를 억제해 동상 이득을 낮추고 CMRR을 높입니다. 여기에 미러형 능동 부하를 쓰면 차동 출력을 이득 손실 없이 단일 출력으로 바꿀 수 있습니다.',
      },
    },
    {
      title: { zh: '⑤ 实用器件：LM334 三端可调恒流源', en: '⑤ A real part: the LM334 adjustable three-terminal current source', ja: '⑤ 実用素子：LM334 3 端子可変定電流源', ko: '⑤ 실용 소자: LM334 3단자 가변 정전류원' },
      text: {
        zh: 'LM334 是一种浮地的三端可调恒流源，主电流路径只有 V+ 和 V− 两端：它没有接地脚，电流从 V+ 流入、从 V− 流出，只要 V+ 与 V− 之间压差在 1–40 V 内就能工作。设定电阻 $R_{SET}$ 跨接在 R 脚与 V− 之间，芯片把 R 脚与 V− 之间钳位在约 67.7 mV（25 °C），所以 $I_{SET}\\approx67.7\\text{ mV}/R_{SET}$：取 68 Ω 得约 1 mA，取 6.8 kΩ 得约 10 µA，可调范围 1 µA–10 mA。这个设定电压与绝对温度成正比（约 +0.336%/°C），因此 LM334 也常被用作温度传感器，或者外接电阻/二极管网络做温度补偿以获得近零温漂。使用时务必核对封装与后缀：8 引脚 LM334M 为 1=R、4=V+、2/3/6/7=V−、5/8=NC，而 LM334SM 和 TO-92 三脚版本的引脚排列又不同，不能照搬；电流调整率约 0.02%/V，但端电压低于约 1 V 或超过功耗极限时就会失效。',
        en: 'The LM334 is a floating three-terminal adjustable current source whose main current path is just V+ to V−: it has no ground pin, current enters V+ and leaves V−, and it works as long as the V+ to V− drop stays within 1–40 V. The set resistor $R_{SET}$ connects from the R pin to V−, and the chip holds about 67.7 mV (at 25 °C) across R–V−, so $I_{SET}\\approx67.7\\text{ mV}/R_{SET}$: 68 Ω gives about 1 mA, 6.8 kΩ gives about 10 µA, and the adjustable range is 1 µA–10 mA. That set voltage is proportional to absolute temperature (about +0.336%/°C), which is why the LM334 also serves as a temperature sensor or, with a resistor/diode network, as a near-zero-drift source. Always check the package and suffix for pinout — the 8-pin LM334M uses 1=R, 4=V+, 2/3/6/7=V−, 5/8=NC, while the LM334SM and the three-lead TO-92 versions are arranged differently and are not interchangeable — and remember its 0.02%/V regulation holds only if you keep enough voltage across it and stay within its power limit.',
        ja: 'LM334 はフローティング型の 3 端子可変定電流源で、主電流経路は V+ と V− の 2 端子だけです。グランド端子を持たず、電流は V+ から入り V− から出て、V+ と V− の差が 1〜40 V の範囲なら動作します。設定抵抗 $R_{SET}$ は R 端子と V− の間に接続し、チップは R−V− 間に約 67.7 mV（25 °C）を保つので、$I_{SET}\\approx67.7\\text{ mV}/R_{SET}$ となります。68 Ω で約 1 mA、6.8 kΩ で約 10 µA、調整範囲は 1 µA〜10 mA です。この設定電圧は絶対温度に比例（約 +0.336%/°C）するため、LM334 は温度センサとしても、抵抗やダイオードのネットワークと組み合わせてほぼゼロドリフトの電流源としても使われます。ピン配置はパッケージと型番末尾で異なるので必ず確認してください。8 ピン LM334M は 1=R、4=V+、2/3/6/7=V−、5/8=NC ですが、LM334SM や 3 リード TO-92 版は配置が異なり、そのまま差し替えることはできません。0.02%/V の電流調整率も、十分な端子電圧と電力定格の範囲内でのみ保たれます。',
        ko: 'LM334는 플로팅형 3단자 가변 정전류원으로, 주 전류 경로는 V+와 V− 두 단자뿐입니다. 접지 핀이 없고 전류가 V+로 들어와 V−로 나가며, V+와 V− 사이 전압차가 1~40 V 범위면 동작합니다. 설정 저항 $R_{SET}$는 R 핀과 V− 사이에 연결하고, 칩은 R−V− 사이에 약 67.7 mV(25 °C)를 유지하므로 $I_{SET}\\approx67.7\\text{ mV}/R_{SET}$입니다. 68 Ω이면 약 1 mA, 6.8 kΩ이면 약 10 µA이고 조정 범위는 1 µA~10 mA입니다. 이 설정 전압은 절대 온도에 비례(약 +0.336%/°C)하므로 LM334는 온도 센서로도, 저항·다이오드 네트워크와 함께 거의 영온도계수 전류원으로도 쓰입니다. 핀 배열은 패키지와 접미사에 따라 다르므로 반드시 확인하세요. 8핀 LM334M은 1=R, 4=V+, 2/3/6/7=V−, 5/8=NC이지만 LM334SM과 3리드 TO-92 버전은 배열이 달라 그대로 바꿔 쓸 수 없습니다. 0.02%/V의 전류 조정률도 충분한 단자 전압과 전력 정격 안에서만 유지됩니다.',
      },
    },
    {
      title: { zh: '⑥ 设计检查：裕量、功耗、匹配与稳定', en: '⑥ Design checklist: headroom, power, matching, and stability', ja: '⑥ 設計チェック：電圧余裕、消費電力、マッチング、安定性', ko: '⑥ 설계 점검: 전압 여유, 전력, 매칭, 안정성' },
      text: {
        zh: '用电流源之前先做四道检查：第一，顺从电压，确认负载在最坏情况下仍给输出管留出饱和裕量（基本镜像约 0.3 V，共源共栅约 1 V，LM334 至少 1 V）；第二，功耗与结温，电流源自身承受的电压乘以电流不能超过器件额定值，例如 LM334 在 30 V、10 mA 时已需 300 mW，接近 400 mW 上限；第三，匹配，电流镜靠版图对称（共质心、同方向、加 dummy 管）来保证 $V_{BE}$ 和 $V_{CE}$ 一致，离散管则应选配对管或加发射极电阻；第四，稳定与噪声，大电流源不要随意加大旁路电容，LM334 做恒流源时输出端并电容可能引起振荡，需按数据手册加适当电阻隔离。',
        en: 'Before using a current source, run four checks: compliance, ensuring the worst-case load still leaves saturation headroom for the output device (about 0.3 V for a basic mirror, about 1 V for a cascode, at least 1 V for an LM334); power and junction temperature, since the voltage across the source times its current must stay within ratings — an LM334 at 30 V and 10 mA already dissipates 300 mW, close to its 400 mW limit; matching, since mirrors rely on layout symmetry (common-centroid, same orientation, dummy devices) to equalize $V_{BE}$ and $V_{CE}$, while discrete builds need matched pairs or emitter resistors; and stability and noise, where large current sources should not be casually bypassed with big capacitors because an LM334 current source can oscillate with capacitance on its output and may need a series isolating resistor as the datasheet recommends.',
        ja: '電流源を使う前に 4 つの確認をします。第 1 にコンプライアンスで、最悪条件の負荷でも出力素子に飽和の余裕が残るか確認します（基本ミラーで約 0.3 V、カスコードで約 1 V、LM334 で最低 1 V）。第 2 に消費電力と接合温度で、電流源にかかる電圧と電流の積が定格内に収まる必要があります。例えば LM334 を 30 V・10 mA で使うと 300 mW で、400 mW の上限に近づきます。第 3 にマッチングで、ミラーはレイアウトの対称性（コモンセントロイド、同一方向、ダミー素子）で $V_{BE}$ と $V_{CE}$ を揃えます。ディスクリートではペア管やエミッタ抵抗を使います。第 4 に安定性とノイズで、大電流源の出力に大きなコンデンサを安易に入れないこと。LM334 の電流源は出力容量で発振することがあり、データシートに従って適切な直列抵抗を入れる場合があります。',
        ko: '전류원을 쓰기 전에 네 가지를 점검합니다. 첫째, 컴플라이언스입니다. 최악의 부하에서도 출력 소자에 포화 여유가 남아야 합니다(기본 미러 약 0.3 V, 캐스코드 약 1 V, LM334 최소 1 V). 둘째, 전력과 접합 온도입니다. 전류원 양단 전압과 전류의 곱이 정격 안에 들어야 하며, 예를 들어 LM334를 30 V·10 mA로 쓰면 300 mW로 400 mW 한계에 가까워집니다. 셋째, 매칭입니다. 미러는 레이아웃 대칭(공통 중심, 같은 방향, 더미 소자)으로 $V_{BE}$와 $V_{CE}$를 맞추고, 개별 소자로 만들 때는 페어 트랜지스터나 이미터 저항을 씁니다. 넷째, 안정성과 잡음입니다. 큰 전류원 출력에 큰 커패시터를 함부로 달지 마세요. LM334 전류원은 출력 커패시턴스 때문에 발진할 수 있어 데이터시트에 따라 적절한 직렬 저항을 넣기도 합니다.',
      },
    },
  ],
  pins: [
    { name: '1', role: { zh: '设定端 R（LM334M）：经 $R_{SET}$ 接到 V−；芯片把 R 与 V− 之间钳位在约 67.7 mV（25 °C），$I_{SET}\\approx67.7\\text{ mV}/R_{SET}$。TO-92 与 LM334SM 封装的引脚编号不同，须查数据手册。', en: 'Set pin R (LM334M): connect $R_{SET}$ to V−; the IC holds about 67.7 mV (25 °C) between R and V−, so $I_{SET}\\approx67.7\\text{ mV}/R_{SET}$. Numbering differs on TO-92 and LM334SM packages — check the datasheet.', ja: '設定端子 R（LM334M）：$R_{SET}$ を介して V− に接続します。IC は R と V− の間に約 67.7 mV（25 °C）を保ち、$I_{SET}\\approx67.7\\text{ mV}/R_{SET}$ となります。TO-92 や LM334SM ではピン番号が異なるのでデータシートを確認してください。', ko: '설정 핀 R(LM334M): $R_{SET}$를 통해 V−에 연결합니다. IC가 R과 V− 사이에 약 67.7 mV(25 °C)를 유지하므로 $I_{SET}\\approx67.7\\text{ mV}/R_{SET}$입니다. TO-92와 LM334SM 패키지는 핀 번호가 다르므로 데이터시트를 확인하세요.' } },
    { name: '2', role: { zh: '电流流出端 V−：与 3、6、7 脚在内部相连，外部应一并接地或接负载负端。', en: 'Current-out terminal V−: internally joined to pins 3, 6, and 7; tie them together to ground or the load’s return.', ja: '電流出力端 V−：3・6・7 番ピンと内部でつながっており、外部でまとめてグランドまたは負荷の戻りに接続します。', ko: '전류 출력단 V−: 3, 6, 7번 핀과 내부에서 연결되어 있으므로 외부에서 함께 묶어 접지 또는 부하의 귀환단에 연결합니다.' } },
    { name: '3', role: { zh: '电流流出端 V−：与 2、6、7 脚同电位，需在 PCB 上连成一片。', en: 'Current-out terminal V−: same node as pins 2, 6, and 7; join them on the PCB.', ja: '電流出力端 V−：2・6・7 番ピンと同じノードなので、PCB 上でまとめて接続します。', ko: '전류 출력단 V−: 2, 6, 7번 핀과 같은 노드이므로 PCB에서 한데 묶어 연결합니다.' } },
    { name: '4', role: { zh: '电流流入端 V+（LM334M）：需比 V− 高 1–40 V；这是器件的主电流入口。其他封装的引脚编号不同。', en: 'Current-in terminal V+ (LM334M): must sit 1–40 V above V−; this is the device’s main current entry. Other packages use different pin numbers.', ja: '電流入力端 V+（LM334M）：V− より 1〜40 V 高くする必要があります。デバイスの主電流入口です。他のパッケージではピン番号が異なります。', ko: '전류 입력단 V+(LM334M): V−보다 1~40 V 높아야 하며, 소자의 주 전류 입구입니다. 다른 패키지는 핀 번호가 다릅니다.' } },
    { name: '5', role: { zh: '空脚 NC：内部不连接，悬空即可。', en: 'No connect (NC): not connected internally; leave it open.', ja: '未接続（NC）：内部でつながっていないので開放のままにします。', ko: '미결선(NC): 내부에 연결이 없으므로 그대로 둡니다.' } },
    { name: '6', role: { zh: '电流流出端 V−：与 2、3、7 脚同电位，需连在一起。', en: 'Current-out terminal V−: same node as pins 2, 3, and 7; tie them together.', ja: '電流出力端 V−：2・3・7 番ピンと同じノードなので、まとめて接続します。', ko: '전류 출력단 V−: 2, 3, 7번 핀과 같은 노드이므로 함께 연결합니다.' } },
    { name: '7', role: { zh: '电流流出端 V−：与 2、3、6 脚同电位，需连在一起。', en: 'Current-out terminal V−: same node as pins 2, 3, and 6; tie them together.', ja: '電流出力端 V−：2・3・6 番ピンと同じノードなので、まとめて接続します。', ko: '전류 출력단 V−: 2, 3, 6번 핀과 같은 노드이므로 함께 연결합니다.' } },
    { name: '8', role: { zh: '空脚 NC：内部不连接，悬空即可。', en: 'No connect (NC): not connected internally; leave it open.', ja: '未接続（NC）：内部でつながっていないので開放のままにします。', ko: '미결선(NC): 내부에 연결이 없으므로 그대로 둡니다.' } },
  ],
  specs: [
    { label: { zh: '输出电流范围', en: 'Output current range', ja: '出力電流範囲', ko: '출력 전류 범위' }, value: { zh: '1 µA–10 mA（由 $R_{SET}$ 设定）', en: '1 µA–10 mA (set by $R_{SET}$)', ja: '1 µA〜10 mA（$R_{SET}$ で設定）', ko: '1 µA~10 mA($R_{SET}$로 설정)' } },
    { label: { zh: '端电压范围 V+−V−', en: 'Terminal voltage V+ to V−', ja: '端子間電圧 V+−V−', ko: '단자 전압 V+−V−' }, value: { zh: '1–40 V；低于约 1 V 失去恒流', en: '1–40 V; below about 1 V regulation is lost', ja: '1〜40 V、約 1 V 未満で定電流性を失う', ko: '1~40 V, 약 1 V 미만이면 정전류 특성 상실' } },
    { label: { zh: '设定电压 $V_R$', en: 'Set voltage $V_R$', ja: '設定電圧 $V_R$', ko: '설정 전압 $V_R$' }, value: { zh: '约 67.7 mV（25 °C）；+0.336%/°C（PTAT）', en: 'About 67.7 mV (25 °C); +0.336%/°C (PTAT)', ja: '約 67.7 mV（25 °C）、+0.336%/°C（PTAT）', ko: '약 67.7 mV(25 °C), +0.336%/°C(PTAT)' } },
    { label: { zh: '电流调整率', en: 'Current regulation', ja: '電流調整率', ko: '전류 조정률' }, value: { zh: '典型 0.02 %/V', en: 'Typically 0.02 %/V', ja: '典型 0.02 %/V', ko: '보통 0.02 %/V' } },
    { label: { zh: '初始精度', en: 'Initial accuracy', ja: '初期精度', ko: '초기 정밀도' }, value: { zh: '典型 ±3%（最大约 ±6%，视型号与电流）', en: 'Typically ±3% (up to about ±6% depending on grade and current)', ja: '典型 ±3%（最大約 ±6%、品種と電流による）', ko: '보통 ±3%(등급과 전류에 따라 최대 약 ±6%)' } },
    { label: { zh: '封装与最大功耗', en: 'Packages and max power', ja: 'パッケージと最大消費電力', ko: '패키지와 최대 전력' }, value: { zh: 'TO-92（3 脚）/ SOIC-8（8 脚）；约 400 mW', en: 'TO-92 (3 pins) / SOIC-8 (8 pins); about 400 mW', ja: 'TO-92（3 ピン）/ SOIC-8（8 ピン）、約 400 mW', ko: 'TO-92(3핀) / SOIC-8(8핀), 약 400 mW' } },
  ],
  formulas: [
    { title: { zh: '输出电阻（恒流硬度）', en: 'Output resistance (current stiffness)', ja: '出力抵抗（定電流の硬さ）', ko: '출력 저항(정전류 강도)' }, tex: String.raw`r_o=\frac{\Delta v_o}{\Delta i_o}\Big|_{I_S}\qquad (r_o\to\infty\ \text{ideal})`, note: { zh: '在顺从电压范围内，端电压变化引起的电流变化越小，$r_o$ 越大；理想电流源 $r_o=\\infty$。', en: 'Within compliance, the less current moves for a given voltage change, the larger $r_o$; an ideal source has $r_o=\\infty$.', ja: 'コンプライアンス範囲内で、電圧変化に対する電流変化が小さいほど $r_o$ は大きくなります。理想電流源は $r_o=\\infty$ です。', ko: '컴플라이언스 범위 안에서 전압 변화에 대한 전류 변화가 작을수록 $r_o$가 큽니다. 이상 전류원은 $r_o=\\infty$입니다.' } },
    { title: { zh: '基本镜像电流', en: 'Basic mirror currents', ja: '基本ミラー電流', ko: '기본 미러 전류' }, tex: String.raw`I_{REF}=\frac{V_{CC}-V_{BE}}{R_{REF}},\qquad I_{C2}=\frac{I_{REF}}{1+2/\beta}`, note: { zh: '两管匹配、Q2 处于放大区且 $V_{CE2}\\approx V_{CE1}$；通常取 $V_{BE}\\approx0.7$ V。$2/\\beta$ 项来自两只基极电流。', en: 'Matched pair, Q2 in the active region with $V_{CE2}\\approx V_{CE1}$; take $V_{BE}\\approx0.7$ V. The $2/\\beta$ term comes from the two base currents.', ja: '2 石が特性一致し、Q2 が増幅領域で $V_{CE2}\\approx V_{CE1}$ のとき成立。通常 $V_{BE}\\approx0.7$ V とします。$2/\\beta$ の項は 2 つのベース電流によるものです。', ko: '두 소자가 일치하고 Q2가 활성 영역이며 $V_{CE2}\\approx V_{CE1}$일 때 성립합니다. 보통 $V_{BE}\\approx0.7$ V로 둡니다. $2/\\beta$ 항은 두 베이스 전류에서 나옵니다.' } },
    { title: { zh: '镜像输出电阻', en: 'Mirror output resistance', ja: 'ミラーの出力抵抗', ko: '미러 출력 저항' }, tex: String.raw`r_o=\frac{V_A}{I_{C2}}\ \text{(BJT)},\qquad r_o=\frac{1}{\lambda I_D}\ \text{(MOS)}`, note: { zh: 'BJT 用 Early 电压 $V_A$，MOS 用沟道长度调制系数 $\\lambda$；$r_o$ 是交流负载电阻，不是直流电阻。', en: 'BJT uses the Early voltage $V_A$, MOS uses the channel-length modulation coefficient $\\lambda$; $r_o$ is an AC load resistance, not a DC resistance.', ja: 'BJT はアーリー電圧 $V_A$、MOS はチャネル長変調係数 $\\lambda$ を使います。$r_o$ は交流負荷抵抗であり、直流抵抗ではありません。', ko: 'BJT는 얼리 전압 $V_A$, MOS는 채널 길이 변조 계수 $\\lambda$를 씁니다. $r_o$는 교류 부하 저항이지 직류 저항이 아닙니다.' } },
    { title: { zh: 'Widlar 微电流源', en: 'Widlar microcurrent source', ja: 'ワイドラー微少電流源', ko: 'Widlar 미소 전류원' }, tex: String.raw`I_{C2}\approx\frac{V_T}{R_2}\ln\frac{I_{REF}}{I_{C2}},\qquad V_T\approx26\,\text{mV}`, note: { zh: '$R_2$ 接在 Q2 发射极，目标 $I_{C2}\\ll I_{REF}$；公式为近似式，精确值需解超越方程。', en: '$R_2$ sits in Q2’s emitter and the target is $I_{C2}\\ll I_{REF}$; this is approximate and exact values need the transcendental equation.', ja: '$R_2$ は Q2 のエミッタに入れ、目標は $I_{C2}\\ll I_{REF}$ です。近似式であり、厳密値は超越方程式を解く必要があります。', ko: '$R_2$는 Q2 이미터에 넣으며 목표는 $I_{C2}\\ll I_{REF}$입니다. 근사식이므로 정확한 값은 초월방정식을 풀어야 합니다.' } },
    { title: { zh: 'LM334 设定电流', en: 'LM334 set current', ja: 'LM334 の設定電流', ko: 'LM334 설정 전류' }, tex: String.raw`I_{SET}\approx\frac{67.7\,\text{mV}}{R_{SET}}\Big|_{25^\circ\text{C}}`, note: { zh: '要求 $V_+-V_-$ 在 1–40 V 内且 $I_{SET}\\le10$ mA；温度每升 1 °C 电流约增 0.336%。', en: 'Requires $V_+-V_-$ in 1–40 V and $I_{SET}\\le10$ mA; the current rises about 0.336% per °C.', ja: '$V_+-V_-$ が 1〜40 V、$I_{SET}\\le10$ mA が必要です。温度が 1 °C 上がるごとに電流は約 0.336% 増えます。', ko: '$V_+-V_-$가 1~40 V이고 $I_{SET}\\le10$ mA여야 합니다. 온도가 1 °C 오를 때마다 전류는 약 0.336% 증가합니다.' } },
  ],
  applications: [
    { title: { zh: '运放内部偏置与有源负载', en: 'Op-amp biasing and active loads', ja: 'オペアンプ内部のバイアスとアクティブ負荷', ko: '연산증폭기 내부 바이어스와 능동 부하' }, text: { zh: '集成运放的输入级用尾电流源设定每边约一半的静态电流，用电流镜有源负载把差模信号转换为单端输出；中间放大级也常用电流源作负载，以便在低电源电压下获得高增益。', en: 'An op-amp input stage uses a tail current source to set roughly half the bias current per side and a current-mirror active load to convert the differential signal to a single-ended output; middle gain stages also use current-source loads to obtain high gain at low supply voltage.', ja: '集積オペアンプの入力段はテール電流源で片側あたり約半分の静止電流を設定し、カレントミラー型アクティブ負荷で差動信号をシングルエンド出力に変換します。中間の増幅段も、低い電源電圧で高い利得を得るために電流源負荷をよく使います。', ko: '집적 연산증폭기의 입력단은 테일 전류원으로 한쪽당 약 절반의 정지 전류를 정하고, 전류 미러 능동 부하로 차동 신호를 단일 출력으로 바꿉니다. 중간 증폭단도 낮은 전원 전압에서 높은 이득을 얻기 위해 전류원 부하를 자주 씁니다.' } },
    { title: { zh: 'LED 与激光二极管恒流驱动', en: 'Constant-current LED and laser-diode drive', ja: 'LED・レーザダイオードの定電流駆動', ko: 'LED·레이저 다이오드 정전류 구동' }, text: { zh: 'LED 的正向压降 $V_F$ 随温度和生产批次变化，用恒流源（例如 LM334 加扩流管）驱动可以让亮度保持稳定；多路 LED 各自串接电流镜支路，可保证每条支路电流一致。', en: 'An LED’s forward drop $V_F$ varies with temperature and manufacturing batch; driving it from a current source (for example an LM334 plus a current-boost transistor) keeps brightness steady, and giving each LED its own current-mirror branch equalizes the currents.', ja: 'LED の順方向降下 $V_F$ は温度や製造ロットで変わるため、電流源（LM334 に電流ブースト用トランジスタを付けるなど）で駆動すると明るさが安定します。複数の LED はそれぞれにカレントミラー支路を設けると、各支路の電流を揃えられます。', ko: 'LED의 순방향 전압 $V_F$는 온도와 생산 로트에 따라 달라지므로, 전류원(예: LM334에 전류 증폭 트랜지스터를 붙인 회로)으로 구동하면 밝기가 안정됩니다. 여러 LED에 각각 전류 미러 가지를 두면 각 가지의 전류를 같게 맞출 수 있습니다.' } },
    { title: { zh: '恒流充电与线性斜坡发生', en: 'Constant-current charging and linear ramps', ja: '定電流充電と線形ランプ発生', ko: '정전류 충전과 선형 램프 발생' }, text: { zh: '恒定电流给电容充电时 $v_C=(I/C)t$ 是一条直线：用 1 mA 给 1 µF 电容充电，电压上升率为 $1\\text{ mA}/1\\text{ µF}=1\\text{ V/ms}$，可用于斜坡发生器、积分型 ADC 或示波器扫描电路。', en: 'Charging a capacitor with a constant current gives a straight line $v_C=(I/C)t$: 1 mA into 1 µF raises the voltage at $1\\text{ mA}/1\\text{ µF}=1\\text{ V/ms}$, useful for ramp generators, integrating ADCs, and oscilloscope sweep circuits.', ja: '一定電流でコンデンサを充電すると $v_C=(I/C)t$ は直線になります。1 mA で 1 µF を充電すると電圧上昇率は $1\\text{ mA}/1\\text{ µF}=1\\text{ V/ms}$ で、ランプ発生器、積分型 ADC、オシロスコープの掃引回路に使えます。', ko: '정전류로 커패시터를 충전하면 $v_C=(I/C)t$가 직선이 됩니다. 1 mA로 1 µF을 충전하면 전압 상승률이 $1\\text{ mA}/1\\text{ µF}=1\\text{ V/ms}$여서 램프 발생기, 적분형 ADC, 오실로스코프 스위프 회로에 쓸 수 있습니다.' } },
    { title: { zh: '工业电流环与传感器激励', en: 'Industrial current loops and sensor excitation', ja: '産業用電流ループとセンサ励起', ko: '산업용 전류 루프와 센서 여자' }, text: { zh: '4–20 mA 电流环用电流大小表示信号，线路电阻上的压降不会改变读数，抗干扰能力强；RTD、电桥和温度传感器也常用恒流源激励，把电阻变化线性地转换成电压。', en: 'A 4–20 mA current loop represents the signal by current, so voltage drops along the wiring do not change the reading and noise immunity is high; RTDs, bridges, and temperature sensors are likewise excited by current sources to turn resistance changes into voltage linearly.', ja: '4〜20 mA 電流ループは信号を電流値で表すので、配線抵抗の電圧降下で読み値が変わらず、耐ノイズ性も高いです。RTD、ブリッジ、温度センサも定電流源で励起し、抵抗変化を線形に電圧へ変換します。', ko: '4~20 mA 전류 루프는 신호를 전류 크기로 나타내므로 배선 저항의 전압 강하가 읽기 값을 바꾸지 않고 내잡음성도 높습니다. RTD, 브리지, 온도 센서도 정전류원으로 여자해 저항 변화를 선형적으로 전압으로 바꿉니다.' } },
  ],
  pitfalls: [
    { title: { zh: '忽略顺从电压，恒流突然失效', en: 'Ignoring compliance so constant current suddenly fails', ja: 'コンプライアンスを無視して定電流が突然崩れる', ko: '컴플라이언스를 무시해 정전류가 갑자기 무너진다' }, text: { zh: '负载电阻增大或电源电压降低时，所需输出电压可能超过顺从上限，输出管进入饱和，电流急剧下降。设计时必须按最坏情况校核输出管两端的电压裕量。', en: 'As load resistance rises or the supply sags, the voltage needed may exceed the compliance limit, saturating the output transistor and collapsing the current. Always verify output-device headroom under worst-case load and supply.', ja: '負荷抵抗が増えたり電源電圧が下がったりすると、必要な電圧がコンプライアンス上限を超えて出力トランジスタが飽和し、電流が急減します。最悪条件で出力素子の電圧余裕を必ず確認しましょう。', ko: '부하 저항이 커지거나 전원 전압이 내려가면 필요한 전압이 컴플라이언스 상한을 넘어 출력 트랜지스터가 포화되고 전류가 급감합니다. 최악 조건에서 출력 소자의 전압 여유를 반드시 확인하세요.' } },
    { title: { zh: '把电流镜当成理想电流源，忽略 $r_o$', en: 'Treating a mirror as ideal and ignoring $r_o$', ja: 'ミラーを理想電流源とみなして $r_o$ を無視する', ko: '미러를 이상 전류원으로 보고 $r_o$를 무시한다' }, text: { zh: '基本镜像的输出电阻只有 $r_o=V_A/I_C$，若 $V_{CE2}$ 与 $V_{CE1}$ 不同，电流会明显偏离设定值；高增益电路中它又直接决定增益大小，必须把有源负载的 $r_o$ 并入交流等效电路。', en: 'A basic mirror has only $r_o=V_A/I_C$; if $V_{CE2}$ differs from $V_{CE1}$, the current drifts from its set value, and in a high-gain stage $r_o$ directly sets the gain, so the active load’s $r_o$ must be included in the small-signal equivalent circuit.', ja: '基本ミラーの出力抵抗は $r_o=V_A/I_C$ しかありません。$V_{CE2}$ が $V_{CE1}$ と異なると電流は設定値からずれ、高利得段では $r_o$ が利得を直接決めるため、アクティブ負荷の $r_o$ を小信号等価回路に必ず含める必要があります。', ko: '기본 미러의 출력 저항은 $r_o=V_A/I_C$뿐입니다. $V_{CE2}$가 $V_{CE1}$과 다르면 전류가 설정값에서 벗어나고, 고이득 단에서는 $r_o$가 이득을 직접 결정하므로 능동 부하의 $r_o$를 소신호 등가회로에 반드시 포함해야 합니다.' } },
    { title: { zh: '低估 β 误差与器件失配', en: 'Underestimating β error and device mismatch', ja: 'β 誤差と素子ミスマッチを軽く見る', ko: 'β 오차와 소자 불일치를 과소평가한다' }, text: { zh: '基本镜像的误差约为 $2/\\beta$，低 β 或微电流下更严重；此外 $V_{BE}$ 失配、面积比误差和温度差都会使两管电流不相等。精密场合应改用 Wilson/带缓冲的镜像并做版图匹配或修调。', en: 'A basic mirror errs by about $2/\\beta$, worse at low β or tiny currents; $V_{BE}$ mismatch, area-ratio error, and temperature differences also unbalance the two currents. Precision designs should use Wilson or buffered mirrors with careful layout matching or trimming.', ja: '基本ミラーの誤差は約 $2/\\beta$ で、低 β や微小電流ではさらに大きくなります。$V_{BE}$ ミスマッチ、面積比誤差、温度差も 2 つの電流を不均衡にします。精密な用途ではウィルソン型やバッファ付きミラーを使い、レイアウトマッチングやトリミングを行います。', ko: '기본 미러의 오차는 약 $2/\\beta$이며 낮은 β나 미소 전류에서 더 심합니다. $V_{BE}$ 불일치, 면적비 오차, 온도 차이도 두 전류를 불균형하게 만듭니다. 정밀한 설계에서는 Wilson형이나 버퍼형 미러를 쓰고 레이아웃 매칭이나 트리밍을 해야 합니다.' } },
    { title: { zh: '误用 LM334：把它当成有接地脚的三端稳压器', en: 'Misusing the LM334 as a grounded three-terminal regulator', ja: 'LM334 をグランド付きの 3 端子レギュレータと勘違いする', ko: 'LM334를 접지 핀이 있는 3단자 레귤레이터로 오용한다' }, text: { zh: 'LM334 是浮地恒流源，没有接地脚，主电流只能从 V+ 到 V−，且 $R_{SET}$ 必须接在 R 与 V− 之间。把 V− 随意接地、接反极性或让 V+−V− 低于 1 V，都会使设定电流错误甚至损坏器件。', en: 'The LM334 is a floating current source with no ground pin: main current flows only from V+ to V−, and $R_{SET}$ must connect between R and V−. Grounding V− carelessly, reversing polarity, or letting V+−V− fall below 1 V gives the wrong current or damages the part.', ja: 'LM334 はグランド端子のないフローティング電流源で、主電流は V+ から V− へ流れ、$R_{SET}$ は R と V− の間に接続します。V− を安易に接地したり極性を逆にしたり、V+−V− を 1 V 未満にすると、設定電流が誤ったり素子を壊したりします。', ko: 'LM334는 접지 핀이 없는 플로팅 전류원으로 주 전류가 V+에서 V−로만 흐르고, $R_{SET}$는 R과 V− 사이에 연결해야 합니다. V−를 함부로 접지하거나 극성을 반대로 하거나 V+−V−를 1 V 아래로 떨어뜨리면 설정 전류가 틀리거나 소자가 손상됩니다.' } },
  ],
  examTips: {
    zh: [
      '基本镜像：$I_{REF}=(V_{CC}-V_{BE})/R_{REF}$，$I_{C2}\\approx I_{REF}/(1+2/\\beta)$，$r_o\\approx V_A/I_{C2}$；MOS 镜像 $r_o=1/(\\lambda I_D)$。',
      '有源负载的两大好处：直流压降小（省电压、省功耗），交流电阻 $r_o$ 大（提高增益）；差分对尾电流源用来提高共模抑制比。',
      'Widlar 微电流源用 $I_{C2}\\approx(V_T/R_2)\\ln(I_{REF}/I_{C2})$；Wilson 源用负反馈把输出电阻提高到约 $(\\beta/2)r_o$。',
      '顺从电压（compliance）是必查项：负载电压过高使输出管进入饱和，恒流立刻失效；每个电流源都要写明它允许的输出电压范围。',
    ],
    en: [
      'Basic mirror: $I_{REF}=(V_{CC}-V_{BE})/R_{REF}$, $I_{C2}\\approx I_{REF}/(1+2/\\beta)$, $r_o\\approx V_A/I_{C2}$; for MOS, $r_o=1/(\\lambda I_D)$.',
      'An active load wins twice: tiny DC drop (saves voltage and power) and huge AC resistance $r_o$ (raises gain); a differential-pair tail source raises CMRR.',
      'Widlar microcurrent source: $I_{C2}\\approx(V_T/R_2)\\ln(I_{REF}/I_{C2})$; a Wilson source uses negative feedback to raise $r_o$ to about $(\\beta/2)r_o$.',
      'Always check compliance: if the load voltage saturates the output transistor, constant current fails instantly; state the allowed output voltage range of every current source.',
    ],
    ja: [
      '基本ミラー：$I_{REF}=(V_{CC}-V_{BE})/R_{REF}$、$I_{C2}\\approx I_{REF}/(1+2/\\beta)$、$r_o\\approx V_A/I_{C2}$。MOS ミラーは $r_o=1/(\\lambda I_D)$。',
      'アクティブ負荷の利点は 2 つ：直流電圧降下が小さい（電圧と電力を節約）、交流抵抗 $r_o$ が大きい（利得を高める）。差動対のテール電流源は CMRR を高めます。',
      'ワイドラー微少電流源は $I_{C2}\\approx(V_T/R_2)\\ln(I_{REF}/I_{C2})$、ウィルソン源は負帰還で出力抵抗をおよそ $(\\beta/2)r_o$ に高めます。',
      'コンプライアンスは必須チェック項目です。負荷電圧が高すぎると出力トランジスタが飽和して定電流は即座に失われるので、許容出力電圧範囲を必ず書きます。',
    ],
    ko: [
      '기본 미러: $I_{REF}=(V_{CC}-V_{BE})/R_{REF}$, $I_{C2}\\approx I_{REF}/(1+2/\\beta)$, $r_o\\approx V_A/I_{C2}$; MOS 미러는 $r_o=1/(\\lambda I_D)$입니다.',
      '능동 부하의 두 가지 이점: 직류 전압 강하가 작아 전압·전력을 아끼고, 교류 저항 $r_o$가 커서 이득을 높입니다. 차동쌍 테일 전류원은 CMRR을 높입니다.',
      'Widlar 미소 전류원은 $I_{C2}\\approx(V_T/R_2)\\ln(I_{REF}/I_{C2})$이고, Wilson 전류원은 부궤환으로 출력 저항을 대략 $(\\beta/2)r_o$까지 높입니다.',
      '컴플라이언스는 필수 점검 항목입니다. 부하 전압이 너무 높으면 출력 트랜지스터가 포화되어 정전류가 즉시 무너지므로, 허용 출력 전압 범위를 반드시 밝혀야 합니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '基本镜像电流源中 $V_{CC}=5$ V、$R_{REF}=4.3$ kΩ、$V_{BE}=0.7$ V、β=100，且两管匹配、Q2 处于放大区。输出电流 $I_{C2}$ 约为多少？', en: 'In a basic current mirror with $V_{CC}=5$ V, $R_{REF}=4.3$ kΩ, $V_{BE}=0.7$ V, β=100, matched transistors, and Q2 in the active region, the output current $I_{C2}$ is about:', ja: '基本カレントミラーで $V_{CC}=5$ V、$R_{REF}=4.3$ kΩ、$V_{BE}=0.7$ V、β=100、2 石が特性一致し Q2 が増幅領域にあるとき、出力電流 $I_{C2}$ はおよそ？', ko: '기본 전류 미러에서 $V_{CC}=5$ V, $R_{REF}=4.3$ kΩ, $V_{BE}=0.7$ V, β=100이고 두 소자가 일치하며 Q2가 활성 영역일 때, 출력 전류 $I_{C2}$는 약 얼마일까요?' },
      options: {
        zh: ['0.49 mA', '0.98 mA', '1.16 mA', '2.00 mA'],
        en: ['0.49 mA', '0.98 mA', '1.16 mA', '2.00 mA'],
        ja: ['0.49 mA', '0.98 mA', '1.16 mA', '2.00 mA'],
        ko: ['0.49 mA', '0.98 mA', '1.16 mA', '2.00 mA'],
      },
      answer: 1,
      explain: {
        zh: '$I_{REF}=(5-0.7)/4.3\\text{ kΩ}=1.0$ mA。考虑两只基极电流的分流，$I_{C2}=I_{REF}/(1+2/\\beta)=1/1.02\\approx0.98$ mA。0.49 mA 是误把电流平分；1.16 mA 把 $1+2/\\beta$ 乘了上去，方向反了；2.00 mA 忽略了基极电流且重复计算。',
        en: '$I_{REF}=(5-0.7)/4.3\\text{ kΩ}=1.0$ mA. Accounting for the two base currents, $I_{C2}=I_{REF}/(1+2/\\beta)=1/1.02\\approx0.98$ mA. The 0.49 mA choice wrongly splits the current in half; 1.16 mA multiplies by $(1+2/\\beta)$ instead of dividing; 2.00 mA ignores base currents and double-counts.',
        ja: '$I_{REF}=(5-0.7)/4.3\\text{ kΩ}=1.0$ mA。2 つのベース電流の分流を考慮すると $I_{C2}=I_{REF}/(1+2/\\beta)=1/1.02\\approx0.98$ mA です。0.49 mA は電流を半分に分けた誤り、1.16 mA は $(1+2/\\beta)$ を掛けてしまった誤り、2.00 mA はベース電流を無視しさらに二重に数えた誤りです。',
        ko: '$I_{REF}=(5-0.7)/4.3\\text{ kΩ}=1.0$ mA입니다. 두 베이스 전류의 분류를 고려하면 $I_{C2}=I_{REF}/(1+2/\\beta)=1/1.02\\approx0.98$ mA입니다. 0.49 mA는 전류를 반으로 나눈 오류, 1.16 mA는 $(1+2/\\beta)$를 곱한 오류, 2.00 mA는 베이스 전류를 무시하고 이중 계산한 오류입니다.',
      },
    },
    {
      question: { zh: '在集成放大器中，用电流源代替集电极电阻 $R_C$ 作有源负载，主要好处是什么？', en: 'In an integrated amplifier, what is the main benefit of replacing the collector resistor $R_C$ with a current source as an active load?', ja: '集積アンプでコレクタ抵抗 $R_C$ の代わりに電流源をアクティブ負荷として使う主な利点は？', ko: '집적 증폭기에서 컬렉터 저항 $R_C$ 대신 전류원을 능동 부하로 쓰는 주된 이점은 무엇일까요?' },
      options: {
        zh: ['提高晶体管的电流放大系数 β', '降低输出电阻，使带负载能力更强', '省去耦合电容，使电路能放大直流', '用很小的直流压降获得很大的交流负载电阻，从而提高电压增益'],
        en: ['Raises the transistors’ current gain β', 'Lowers the output resistance for stronger load driving', 'Eliminates coupling capacitors so DC can be amplified', 'Provides a very large AC load resistance with only a small DC voltage drop, raising voltage gain'],
        ja: ['トランジスタの電流増幅率 β を高める', '出力抵抗を下げて負荷駆動能力を高める', '結合コンデンサを不要にし直流も増幅できる', '小さな直流電圧降下で大きな交流負荷抵抗を得て電圧利得を高める'],
        ko: ['트랜지스터의 전류 증폭률 β를 높인다', '출력 저항을 낮춰 부하 구동 능력을 높인다', '결합 커패시터를 없애 직류도 증폭할 수 있다', '작은 직류 전압 강하로 큰 교류 부하 저항을 얻어 전압 이득을 높인다'],
      },
      answer: 3,
      explain: {
        zh: '有源负载的直流压降只有约 0.2–0.3 V，但交流等效电阻 $r_o=V_A/I_C$ 很大，所以 $A_v=-g_m(r_o\\parallel r_{o,\\text{load}})$ 显著提高。β 由器件工艺决定，与负载无关；电流源负载提高而不是降低输出电阻；能否放大直流取决于耦合方式，不是有源负载带来的。',
        en: 'The active load drops only about 0.2–0.3 V DC yet has a large AC resistance $r_o=V_A/I_C$, so $A_v=-g_m(r_o\\parallel r_{o,\\text{load}})$ rises sharply. β is set by device physics, not the load; the current-source load raises rather than lowers output resistance; and DC amplification depends on coupling, not on the active load.',
        ja: 'アクティブ負荷の直流電圧降下は約 0.2〜0.3 V しかないのに、交流等価抵抗 $r_o=V_A/I_C$ は非常に大きいので、$A_v=-g_m(r_o\\parallel r_{o,\\text{load}})$ が大きく向上します。β は素子の物理で決まり負荷とは無関係、電流源負荷は出力抵抗を下げずに高めます。直流増幅の可否は結合方式の問題で、アクティブ負荷の効果ではありません。',
        ko: '능동 부하는 직류 전압 강하가 약 0.2~0.3 V에 불과하지만 교류 등가 저항 $r_o=V_A/I_C$가 매우 커서 $A_v=-g_m(r_o\\parallel r_{o,\\text{load}})$가 크게 높아집니다. β는 소자 물리로 정해지며 부하와 무관하고, 전류원 부하는 출력 저항을 낮추는 것이 아니라 높입니다. 직류 증폭 가능 여부는 결합 방식의 문제이지 능동 부하의 효과가 아닙니다.',
      },
    },
    {
      question: { zh: '恒流源给负载供电，负载电阻逐渐增大，当所需电压超过电流源的顺从电压上限时，会出现什么现象？', en: 'A current source feeds a load whose resistance keeps increasing. Once the voltage needed exceeds the source’s compliance limit, what happens?', ja: '電流源が負荷に電流を供給しており、負荷抵抗がだんだん大きくなって必要な電圧がコンプライアンス上限を超えると、どうなる？', ko: '전류원이 부하에 전류를 공급하는데 부하 저항이 계속 커져 필요한 전압이 컴플라이언스 상한을 넘으면 어떻게 될까요?' },
      options: {
        zh: ['输出电流急剧下降，电路失去恒流能力', '输出电流保持 1 mA 不变，只是端电压继续升高', '输出电流自动加倍以维持功率', '输出电流变为零但端电压不变'],
        en: ['The output current falls sharply and constant-current operation is lost', 'The current stays at 1 mA while the terminal voltage simply keeps rising', 'The current automatically doubles to maintain power', 'The current becomes zero while the terminal voltage stays fixed'],
        ja: ['出力電流が急に減り、定電流動作が失われる', '電流は 1 mA のまま保たれ、端子電圧だけが上がり続ける', '電力を保つために電流が自動で 2 倍になる', '電流はゼロになるが端子電圧は変わらない'],
        ko: ['출력 전류가 급격히 줄고 정전류 동작을 잃는다', '전류는 1 mA 그대로 유지되고 단자 전압만 계속 오른다', '전력을 유지하려 전류가 자동으로 두 배가 된다', '전류는 0이 되지만 단자 전압은 변하지 않는다'],
      },
      answer: 0,
      explain: {
        zh: '恒流只在顺从范围内成立。负载再大时输出管进入饱和（或电流源顶到电源轨），电流由负载和剩余电压决定并迅速减小，不再恒定。“保持 1 mA”是把它当成了理想电流源；“自动加倍”和“变为零但电压不变”都违背了电路的电压、电流约束。',
        en: 'Constant current holds only inside the compliance window. Beyond it the output transistor saturates (or the source hits its supply rail), so the current is set by the load and the remaining voltage and drops rapidly instead of staying fixed. “Stays at 1 mA” treats it as ideal; “doubles” and “zero current at fixed voltage” violate the circuit’s voltage and current constraints.',
        ja: '定電流はコンプライアンス範囲内でのみ成り立ちます。それを超えると出力トランジスタが飽和し（または電流源が電源レールに当たり）、電流は負荷と残りの電圧で決まって急に減り、一定ではなくなります。「1 mA のまま」は理想電流源と誤解した答え、「2 倍」「ゼロで電圧不変」は電圧・電流の制約に反します。',
        ko: '정전류는 컴플라이언스 범위 안에서만 성립합니다. 이를 넘으면 출력 트랜지스터가 포화되거나(또는 전류원이 전원 레일까지 올라가) 전류가 부하와 남은 전압에 의해 정해지며 급격히 줄어 일정하지 않게 됩니다. ‘1 mA 유지’는 이상 전류원으로 오해한 답이고, ‘두 배’, ‘전류 0에 전압 불변’은 전압·전류 제약에 어긋납니다.',
      },
    },
  ],
  related: ['bjt', 'mosfet', 'opamp', 'voltage-regulator'],
  lab: { engine: 'current-mirror' },
  model3d: { kind: 'dip', label: 'LM334', pins: 8, bodyColor: '#1b1e24', accent: '#0b7d79' },
  sources: ['模拟电子技术 · 第七章 模拟集成电路（电流源与有源负载）', '核心讲义 · 模电 一、半导体器件与二极管（1.4 电流源、有源负载与零点漂移）', '核心讲义 · 模电 三、差分放大电路（尾电流源与共模抑制比）', '模拟电子技术 · 第二章 运算放大器（集成运放内部组成）'],
};

export default currentSource;
