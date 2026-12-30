import type { ComponentDoc } from '../../types';

const bjt: ComponentDoc = {
  id: 'bjt',
  course: 'analog',
  category: 'transistor',
  chapter: 'analog-5',
  order: 9,
  level: 'core',
  name: { zh: '双极结型三极管', en: 'Bipolar Junction Transistor', ja: 'バイポーラ接合トランジスタ', ko: '바이폴라 접합 트랜지스터' },
  alias: {
    zh: '三极管 / BJT / 晶体三极管',
    en: 'BJT / Bipolar transistor / Bipolar junction transistor',
    ja: 'BJT / バイポーラトランジスタ / トランジスタ',
    ko: 'BJT / 바이폴라 트랜지스터 / 트랜지스터',
  },
  symbol: 'bjt',
  tagline: {
    zh: '用小基极电流控制大集电极电流的电流型器件：放大时 $I_C = β I_B$，开关时在截止与饱和之间切换。',
    en: 'A current-controlled device in which a small base current steers a large collector current: $I_C = β I_B$ when amplifying, while a switch toggles between cutoff and saturation.',
    ja: '小さなベース電流で大きなコレクタ電流を制御する電流制御素子。増幅時は $I_C = β I_B$、スイッチとしては遮断と飽和の間を切り替わります。',
    ko: '작은 베이스 전류로 큰 컬렉터 전류를 제어하는 전류 제어 소자입니다. 증폭할 때는 $I_C = β I_B$이고, 스위치로 쓸 때는 차단과 포화 사이를 오갑니다.',
  },
  analogy: {
    zh: '三极管像一道由小水流控制的大水闸：基极电流就是那股很细的“先导水流”，它每多 1 份，集电极主水流就能多出约 β 份（常见 100–300 份）。但主水流最多只能有供水管和下游阀门允许的那么多——当集电极电阻把电压吃掉、集电结也变成正偏时，管子就进入饱和，再加大基极电流也放大不了。发射结必须正偏、集电结必须反偏，这个“小水流放大成大水流”的魔法才成立。',
    en: 'A BJT is like a big water gate opened by a tiny pilot stream: every extra unit of base current lets roughly β units of collector current through (β is typically 100–300). But the main flow is limited by the supply pipe and downstream valve — once the collector resistor drops enough voltage that the collector junction also becomes forward-biased, the transistor saturates and more base current cannot amplify any further. Only with the emitter junction forward-biased and the collector junction reverse-biased does this small-stream-controls-large-stream magic work.',
    ja: 'トランジスタは、小さな水流で開く大きな水門のようなものです。ベース電流が細い「パイロット水流」で、1 単位増えるごとにコレクタ電流は約 β 単位（通常 100〜300）増えます。ただし本流は給水管と下流のバルブで決まる量までしか流せません。コレクタ抵抗で電圧が大きく下がり、コレクタ接合まで順方向バイアスになると飽和状態に入り、ベース電流をいくら増やしても増幅できなくなります。エミッタ接合が順方向、コレクタ接合が逆方向のときにだけ、この「小が大を制御する」仕組みが成り立ちます。',
    ko: 'BJT는 작은 물줄기로 여는 큰 수문과 같습니다. 베이스 전류가 가는 파일럿 물줄기이고, 1단위 늘 때마다 컬렉터 전류는 약 β단위(보통 100~300) 늘어납니다. 하지만 본류는 공급관과 하류 밸브가 허락하는 만큼만 흐를 수 있습니다. 컬렉터 저항이 전압을 많이 떨어뜨려 컬렉터 접합까지 순방향 바이어스가 되면 포화 상태에 들어가 베이스 전류를 더 키워도 증폭되지 않습니다. 이미터 접합은 순방향, 컬렉터 접합은 역방향일 때만 이 작은 흐름이 큰 흐름을 제어하는 원리가 성립합니다.',
  },
  overview: {
    zh: '双极结型三极管（BJT）是由两个背靠背 PN 结组成的三端器件，有 NPN 和 PNP 两种极性，三个电极分别叫发射极 E、基极 B、集电极 C。它之所以重要，是因为基极电流的微小变化能控制比它大 β 倍的集电极电流，从而同时充当模拟放大器（放大区）和数字/功率开关（截止区、饱和区）。从麦克风前置放大、音频功放、电流镜到继电器驱动和线性稳压器，BJT 无处不在。关键注意点：β 与温度、集电极电流和个体差异都有关系，电路设计不能把 β 当成精确常数，必须用发射极电阻等负反馈来稳住工作点。',
    en: 'A bipolar junction transistor (BJT) is a three-terminal device built from two back-to-back PN junctions, made as NPN or PNP, with terminals called emitter (E), base (B) and collector (C). It matters because a small change in base current controls a collector current β times larger, letting the same part serve as an analog amplifier (active region) and a digital or power switch (cutoff and saturation). BJTs appear everywhere from microphone preamps, audio power stages and current mirrors to relay drivers and linear regulators. The key caveat: β varies with temperature, collector current and from part to part, so a good design never treats β as an exact constant and uses emitter degeneration or other negative feedback to stabilize the operating point.',
    ja: 'バイポーラ接合トランジスタ（BJT）は、2 つの PN 接合を背中合わせにした 3 端子素子で、NPN 型と PNP 型があり、電極はエミッタ（E）、ベース（B）、コレクタ（C）と呼ばれます。ベース電流のわずかな変化が β 倍のコレクタ電流を制御できるため、同じ素子をアナログ増幅器（増幅領域）としても、ディジタル・パワースイッチ（遮断領域・飽和領域）としても使えるのが重要です。マイクのプリアンプ、オーディオ電力段、カレントミラーからリレー駆動、リニアレギュレータまで幅広く使われます。注意点は、β が温度・コレクタ電流・素子ごとのばらつきで変わることです。β を正確な定数として扱わず、エミッタ抵抗などの負帰還で動作点を安定させる設計が必要です。',
    ko: '바이폴라 접합 트랜지스터(BJT)는 두 개의 PN 접합을 등지고 붙인 3단자 소자로, NPN형과 PNP형이 있으며 단자는 이미터(E), 베이스(B), 컬렉터(C)라고 부릅니다. 베이스 전류의 작은 변화가 β배 큰 컬렉터 전류를 제어하므로, 같은 소자를 아날로그 증폭기(활성 영역)로도, 디지털·전력 스위치(차단·포화 영역)로도 쓸 수 있다는 점이 중요합니다. 마이크 프리앰프, 오디오 전력단, 전류 거울부터 릴레이 구동, 선형 레귤레이터까지 폭넓게 쓰입니다. 핵심 주의점은 β가 온도, 컬렉터 전류, 소자 편차에 따라 달라진다는 것입니다. β를 정확한 상수로 취급하지 말고 이미터 저항 같은 부궤환으로 동작점을 안정화해야 합니다.',
  },
  principle: [
    {
      title: { zh: '① 结构：两个背靠背的 PN 结，为什么不是两个二极管', en: '① Structure: two back-to-back PN junctions, but not two diodes', ja: '① 構造：背中合わせの 2 つの PN 接合、ただし 2 本のダイオードではない', ko: '① 구조: 등지고 붙은 두 PN 접합, 그러나 다이오드 두 개가 아니다' },
      text: {
        zh: 'BJT 由三层掺杂半导体构成：NPN 是 N–P–N，PNP 是 P–N–P，中间一层是基区 B，两侧分别是发射区 E 和集电区 C。工艺上发射区掺杂最浓、基区极薄（几微米到几十微米）且掺杂最低、集电区面积大，这三个不对称设计是放大能力的来源。它虽然有两个 PN 结（发射结 B–E、集电结 B–C），却不能用两个独立二极管背靠背代替：独立二极管无法让发射区注入的载流子穿过共同的薄基区到达集电区。电路符号中发射极上的箭头表示发射结正偏时的实际电流方向：NPN 向外，PNP 向内。',
        en: 'A BJT is a three-layer doped sandwich: N–P–N for an NPN and P–N–P for a PNP, with the middle layer called the base B, flanked by the emitter E and collector C. The emitter is doped most heavily, the base is made very thin (a few to tens of micrometres) and lightly doped, and the collector has a large area — this asymmetry is the source of amplification. Although it contains two PN junctions (base–emitter and base–collector), two separate back-to-back diodes cannot replace it: separate diodes cannot pass carriers injected by the emitter through a shared thin base into the collector. The arrow on the emitter in the symbol shows conventional current direction when the emitter junction is forward-biased: outward for NPN, inward for PNP.',
        ja: 'BJT は 3 層の半導体サンドイッチで、NPN 型は N–P–N、PNP 型は P–N–P です。中央がベース B、両側がエミッタ E とコレクタ C です。エミッタは最も濃くドープされ、ベースは非常に薄く（数 μm〜数十 μm）低濃度で、コレクタは面積が大きくなっています。この非対称性が増幅能力の源です。PN 接合は 2 つ（ベース–エミッタ接合とベース–コレクタ接合）ありますが、2 本の独立したダイオードを逆直列にしても代用できません。独立ダイオードでは、エミッタから注入されたキャリアが共通の薄いベースを通ってコレクタへ届かないからです。記号のエミッタ矢印は、エミッタ接合が順方向バイアスのときの実際の電流方向を示し、NPN では外向き、PNP では内向きです。',
        ko: 'BJT는 3층으로 도핑된 샌드위치입니다. NPN형은 N–P–N, PNP형은 P–N–P이고 가운데 층이 베이스 B이며 양쪽이 이미터 E와 컬렉터 C입니다. 이미터는 도핑이 가장 진하고, 베이스는 아주 얇으며(수 μm~수십 μm) 도핑이 가장 낮고, 컬렉터는 면적이 큽니다. 이런 비대칭 구조가 증폭 능력의 원천입니다. PN 접합이 두 개(베이스–이미터 접합, 베이스–컬렉터 접합) 있지만, 독립된 다이오드 두 개를 등지고 연결해 대신할 수는 없습니다. 독립 다이오드에서는 이미터가 주입한 캐리어가 공유된 얇은 베이스를 지나 컬렉터까지 도달하지 못하기 때문입니다. 회로 기호의 이미터 화살표는 이미터 접합이 순방향 바이어스일 때 실제 전류 방향을 나타내며, NPN은 바깥쪽, PNP는 안쪽입니다.',
      },
    },
    {
      title: { zh: '② 放大区：发射结正偏、集电结反偏，电流如何分配', en: '② Active region: emitter junction forward, collector junction reverse, and how current divides', ja: '② 増幅領域：エミッタ接合順方向・コレクタ接合逆方向と電流の分配', ko: '② 활성 영역: 이미터 접합 순방향, 컬렉터 접합 역방향, 전류 분배' },
      text: {
        zh: '放大的外部条件是“发射结正偏、集电结反偏”（硅管约 $V_{BE}≈0.7$ V，$V_{BC}<0$，即 $V_{CE}>V_{BE}$）。以 NPN 为例：发射区向基区注入大量电子，基区又薄又轻掺杂，只有约 1%–2% 的电子在这里与空穴复合形成基极电流 $I_B$，其余 98% 以上渡越到集电结，被反偏电场扫入集电区形成 $I_C$。因此 $I_C=βI_B$，$I_E=I_B+I_C=(1+β)I_B$，共基极电流放大系数 $α=I_C/I_E=β/(1+β)≈0.98$–$0.99$。β 一般在 100–300（S8050 约 120–300，实验默认取 150），它由结构决定但会随温度和 $I_C$ 变化；漏电流 $I_{CEO}=(1+β)I_{CBO}$ 也会被 β 放大，这是温度漂移的来源之一。',
        en: 'The external condition for amplification is “emitter junction forward-biased, collector junction reverse-biased” (about $V_{BE}≈0.7$ V for silicon and $V_{BC}<0$, i.e. $V_{CE}>V_{BE}$). Take an NPN: the emitter injects a flood of electrons into the base, which is thin and lightly doped, so only about 1–2% of them recombine with holes there and form the base current $I_B$; more than 98% sweep across the collector junction into the collector as $I_C$. Hence $I_C=βI_B$, $I_E=I_B+I_C=(1+β)I_B$, and the common-base current gain is $α=I_C/I_E=β/(1+β)≈0.98$–$0.99$. β is typically 100–300 (about 120–300 for the S8050; the lab uses 150 by default); it is set by device structure but drifts with temperature and $I_C$, and the leakage $I_{CEO}=(1+β)I_{CBO}$ is multiplied by β, one source of thermal drift.',
        ja: '増幅の外部条件は「エミッタ接合が順方向、コレクタ接合が逆方向」です（シリコンで $V_{BE}≈0.7$ V、$V_{BC}<0$、つまり $V_{CE}>V_{BE}$）。NPN を例にすると、エミッタはベースへ大量の電子を注入し、ベースは薄く低濃度なので、そのうち約 1〜2% だけが正孔と再結合してベース電流 $I_B$ になります。残り 98% 以上はコレクタ接合を越えてコレクタへ掃き出され、$I_C$ になります。したがって $I_C=βI_B$、$I_E=I_B+I_C=(1+β)I_B$、共ベース電流増幅率は $α=I_C/I_E=β/(1+β)≈0.98$〜$0.99$ です。β は通常 100〜300（S8050 は約 120〜300、実験では既定値 150）で、構造で決まりますが温度や $I_C$ で変わります。漏れ電流 $I_{CEO}=(1+β)I_{CBO}$ も β 倍されるため、温度ドリフトの一因になります。',
        ko: '증폭의 외부 조건은 "이미터 접합 순방향, 컬렉터 접합 역방향"입니다(실리콘에서 $V_{BE}≈0.7$ V, $V_{BC}<0$, 즉 $V_{CE}>V_{BE}$). NPN을 예로 들면 이미터가 베이스로 전자를 대량 주입하고, 베이스는 얇고 도핑이 낮아 그중 약 1~2%만 정공과 재결합해 베이스 전류 $I_B$를 이룹니다. 나머지 98% 이상은 컬렉터 접합을 넘어 컬렉터로 쓸려 들어가 $I_C$가 됩니다. 따라서 $I_C=βI_B$, $I_E=I_B+I_C=(1+β)I_B$이고, 공통 베이스 전류 이득은 $α=I_C/I_E=β/(1+β)≈0.98$~$0.99$입니다. β는 보통 100~300(S8050은 약 120~300, 실험 기본값 150)이며 구조로 정해지지만 온도와 $I_C$에 따라 변합니다. 누설 전류 $I_{CEO}=(1+β)I_{CBO}$도 β배로 커지므로 온도 드리프트의 원인 중 하나입니다.',
      },
    },
    {
      title: { zh: '③ 三个工作区：截止、放大、饱和', en: '③ The three operating regions: cutoff, active, saturation', ja: '③ 3 つの動作領域：遮断・増幅・飽和', ko: '③ 세 가지 동작 영역: 차단, 활성, 포화' },
      text: {
        zh: '看 $V_{BE}$ 和 $V_{CE}$ 就能判断工作区：发射结未导通（$V_{BE}$ 小于死区，约 0.5 V 以下）时截止，$I_B≈0$、$I_C≈0$，$V_{CE}≈V_{CC}$，相当于断开的开关；发射结正偏且集电结反偏（$V_{CE}$ 大于约 0.3–0.7 V 且 $I_C=βI_B$ 仍成立）时放大，$I_C$ 只受 $I_B$ 控制、几乎与 $V_{CE}$ 无关，输出特性是一族水平曲线；发射结和集电结都正偏（$V_{CE}$ 降到饱和压降 $V_{CES}≈0.1$–$0.3$ V，硅管常取 0.2 V）时饱和，$I_C$ 受外电路限制而小于 $βI_B$，相当于闭合的开关。判断“是否饱和”的实用办法：先按放大区算出 $I_C=βI_B$ 和 $V_{CE}=V_{CC}−I_CR_C$，若 $V_{CE}$ 低于饱和压降或 $βI_B>(V_{CC}−V_{CES})/R_C$，则实际已饱和。',
        en: 'You can identify the region from $V_{BE}$ and $V_{CE}$: when the emitter junction is not conducting ($V_{BE}$ below the dead band, roughly under 0.5 V) the device is cut off, with $I_B≈0$, $I_C≈0$ and $V_{CE}≈V_{CC}$ — an open switch. With the emitter junction forward-biased and the collector junction reverse-biased ($V_{CE}$ above roughly 0.3–0.7 V and $I_C=βI_B$ still holds) it is active: $I_C$ depends only on $I_B$ and hardly on $V_{CE}$, so the output curves are nearly horizontal. When both junctions are forward-biased ($V_{CE}$ falls to the saturation voltage $V_{CES}≈0.1$–$0.3$ V, commonly taken as 0.2 V for silicon) it saturates, and $I_C$ is limited by the external circuit to less than $βI_B$ — a closed switch. A practical saturation test: compute $I_C=βI_B$ and $V_{CE}=V_{CC}−I_CR_C$ assuming active mode; if $V_{CE}$ drops below the saturation voltage, or $βI_B>(V_{CC}−V_{CES})/R_C$, the transistor is actually saturated.',
        ja: '$V_{BE}$ と $V_{CE}$ で動作領域を判定できます。エミッタ接合が導通していない（$V_{BE}$ が死区電圧より低く、およそ 0.5 V 未満）ときは遮断で、$I_B≈0$、$I_C≈0$、$V_{CE}≈V_{CC}$ となり、開いたスイッチに相当します。エミッタ接合が順方向でコレクタ接合が逆方向（$V_{CE}$ がおよそ 0.3〜0.7 V より高く、$I_C=βI_B$ が成り立つ）ときは増幅領域で、$I_C$ は $I_B$ だけでほぼ決まり $V_{CE}$ にほとんど依存しないため、出力特性はほぼ水平な曲線群になります。両接合が順方向（$V_{CE}$ が飽和電圧 $V_{CES}≈0.1$〜$0.3$ V、シリコンでは通常 0.2 V）まで下がる）と飽和し、$I_C$ は外回路で制限されて $βI_B$ より小さくなり、閉じたスイッチに相当します。実用的な判定法は、増幅領域と仮定して $I_C=βI_B$ と $V_{CE}=V_{CC}−I_CR_C$ を計算し、$V_{CE}$ が飽和電圧を下回る、または $βI_B>(V_{CC}−V_{CES})/R_C$ なら実際は飽和していると判断します。',
        ko: '$V_{BE}$와 $V_{CE}$로 동작 영역을 판별할 수 있습니다. 이미터 접합이 도통하지 않으면($V_{BE}$가 데드 밴드 약 0.5 V 미만) 차단 영역으로 $I_B≈0$, $I_C≈0$, $V_{CE}≈V_{CC}$이며 열린 스위치에 해당합니다. 이미터 접합은 순방향이고 컬렉터 접합은 역방향이면($V_{CE}$가 대략 0.3~0.7 V보다 높고 $I_C=βI_B$가 성립) 활성 영역으로, $I_C$는 $I_B$에만 거의 비례하고 $V_{CE}$에는 거의 무관하므로 출력 특성은 거의 수평인 곡선족이 됩니다. 두 접합이 모두 순방향이면($V_{CE}$가 포화 전압 $V_{CES}≈0.1$~$0.3$ V, 실리콘은 보통 0.2 V까지 내려감) 포화 영역이고 $I_C$는 외부 회로로 제한되어 $βI_B$보다 작아지며 닫힌 스위치에 해당합니다. 실용적인 포화 판정법은 활성 영역이라 가정하고 $I_C=βI_B$와 $V_{CE}=V_{CC}−I_CR_C$를 계산해서, $V_{CE}$가 포화 전압보다 낮거나 $βI_B>(V_{CC}−V_{CES})/R_C$이면 실제로는 포화 상태라고 보는 것입니다.',
      },
    },
    {
      title: { zh: '④ 静态工作点：固定偏置算例与分压偏置稳定', en: '④ Q-point: a fixed-bias example and why divider bias stabilizes it', ja: '④ 静的動作点：固定バイアスの計算例と分圧バイアスによる安定化', ko: '④ 정지 동작점: 고정 바이어스 계산 예와 분압 바이어스의 안정화' },
      text: {
        zh: '以 NPN 固定偏置为例：$V_{CC}=12$ V，$R_b=470$ kΩ 接在 $V_{CC}$ 与基极之间，$R_C=2$ kΩ，$β=150$，$V_{BE}=0.7$ V。先求 $I_{BQ}=(V_{CC}−V_{BE})/R_b=(12−0.7)/470\\ \\text{kΩ}≈24\\ \\mu\\text{A}$，若在放大区则 $I_{CQ}=βI_{BQ}=3.6$ mA，$V_{CEQ}=V_{CC}−I_{CQ}R_C=12−7.2=4.8$ V。检验饱和：临界电流 $(V_{CC}−V_{CES})/R_C≈5.9$ mA 大于 3.6 mA，且 $V_{CEQ}=4.8$ V 远高于 0.3 V，所以确实在放大区。固定偏置的 Q 点会随 β 和温度漂移，工程上常用分压式射极偏置：$V_B≈\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$，$I_{EQ}=(V_B−V_{BE})/R_e$，$V_{CEQ}≈V_{CC}−I_{CQ}(R_C+R_e)$；当 $T↑→I_C↑→V_E↑→V_{BE}↓→I_B↓→I_C↓$ 时就自动稳住了 Q 点。',
        en: 'Take an NPN fixed-bias stage: $V_{CC}=12$ V, $R_b=470$ kΩ from $V_{CC}$ to the base, $R_C=2$ kΩ, $β=150$ and $V_{BE}=0.7$ V. First $I_{BQ}=(V_{CC}−V_{BE})/R_b=(12−0.7)/470\\ \\text{kΩ}≈24\\ \\mu\\text{A}$; assuming active mode, $I_{CQ}=βI_{BQ}=3.6$ mA and $V_{CEQ}=V_{CC}−I_{CQ}R_C=12−7.2=4.8$ V. Saturation check: the ceiling current $(V_{CC}−V_{CES})/R_C≈5.9$ mA exceeds 3.6 mA, and $V_{CEQ}=4.8$ V is well above 0.3 V, so the active-mode assumption holds. A fixed-bias Q-point drifts with β and temperature, so practical designs use voltage-divider emitter bias: $V_B≈\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$, $I_{EQ}=(V_B−V_{BE})/R_e$, $V_{CEQ}≈V_{CC}−I_{CQ}(R_C+R_e)$; when $T↑→I_C↑→V_E↑→V_{BE}↓→I_B↓→I_C↓$, the Q-point stabilizes itself.',
        ja: 'NPN の固定バイアス回路を例にします。$V_{CC}=12$ V、$R_b=470$ kΩ を $V_{CC}$ とベースの間に、$R_C=2$ kΩ、$β=150$、$V_{BE}=0.7$ V とします。まず $I_{BQ}=(V_{CC}−V_{BE})/R_b=(12−0.7)/470\\ \\text{kΩ}≈24\\ \\mu\\text{A}$。増幅領域と仮定すると $I_{CQ}=βI_{BQ}=3.6$ mA、$V_{CEQ}=V_{CC}−I_{CQ}R_C=12−7.2=4.8$ V です。飽和の確認：限界電流 $(V_{CC}−V_{CES})/R_C≈5.9$ mA は 3.6 mA より大きく、$V_{CEQ}=4.8$ V は 0.3 V より十分高いので、増幅領域の仮定は成り立ちます。固定バイアスの Q 点は β や温度でドリフトするため、実設計では分圧バイアスとエミッタ抵抗を使います：$V_B≈\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$、$I_{EQ}=(V_B−V_{BE})/R_e$、$V_{CEQ}≈V_{CC}−I_{CQ}(R_C+R_e)$。$T↑→I_C↑→V_E↑→V_{BE}↓→I_B↓→I_C↓$ のループで Q 点が自動的に安定します。',
        ko: 'NPN 고정 바이어스 회로를 예로 들겠습니다. $V_{CC}=12$ V, $R_b=470$ kΩ을 $V_{CC}$와 베이스 사이에, $R_C=2$ kΩ, $β=150$, $V_{BE}=0.7$ V로 둡니다. 먼저 $I_{BQ}=(V_{CC}−V_{BE})/R_b=(12−0.7)/470\\ \\text{kΩ}≈24\\ \\mu\\text{A}$입니다. 활성 영역이라 가정하면 $I_{CQ}=βI_{BQ}=3.6$ mA, $V_{CEQ}=V_{CC}−I_{CQ}R_C=12−7.2=4.8$ V입니다. 포화 검사: 한계 전류 $(V_{CC}−V_{CES})/R_C≈5.9$ mA가 3.6 mA보다 크고 $V_{CEQ}=4.8$ V가 0.3 V보다 충분히 높으므로 활성 영역 가정이 맞습니다. 고정 바이어스의 Q점은 β와 온도에 따라 흔들리므로 실제 설계에서는 분압 이미터 바이어스를 씁니다: $V_B≈\\frac{R_{b2}}{R_{b1}+R_{b2}}V_{CC}$, $I_{EQ}=(V_B−V_{BE})/R_e$, $V_{CEQ}≈V_{CC}−I_{CQ}(R_C+R_e)$. $T↑→I_C↑→V_E↑→V_{BE}↓→I_B↓→I_C↓$의 되먹임으로 Q점이 자동으로 안정됩니다.',
      },
    },
    {
      title: { zh: '⑤ 小信号模型与共射放大器：从 Q 点到 Av、Ri、Ro', en: '⑤ Small-signal model and the CE amplifier: from Q-point to Av, Ri, Ro', ja: '⑤ 小信号モデルとコモンエミッタ増幅器：Q 点から Av・Ri・Ro へ', ko: '⑤ 소신호 모델과 공통 이미터 증폭기: Q점에서 Av, Ri, Ro까지' },
      text: {
        zh: '把 Q 点附近的小信号线性化，就得到 H 参数模型：输入电阻 $r_{be}=r_{bb′}+(1+β)26\\ \\text{mV}/I_{EQ}$，其中 $r_{bb′}$ 常取 200 Ω，$I_{EQ}$ 用 mA 代入得 Ω；输出端是受控电流源 $βi_b$，跨导 $g_m≈I_{CQ}/26\\ \\text{mV}$。接上例：$I_{EQ}≈3.6$ mA，$r_{be}≈200+(1+150)×26/3.6≈1.29$ kΩ；若 $R_C=2$ kΩ 并接负载 $R_L=2$ kΩ 且发射极电阻被旁路，则 $A_v=−β(R_C\\parallel R_L)/r_{be}=−150×1\\ \\text{kΩ}/1.29\\ \\text{kΩ}≈−116$，$R_i=R_b\\parallel r_{be}≈1.29\\ \\text{kΩ}$（$R_b=470$ kΩ 时），$R_o≈R_C=2$ kΩ；负号表示共射输出与输入反相。如果发射极电阻 $R_e$ 没有被旁路，公式变为 $A_v=−β(R_C\\parallel R_L)/[r_{be}+(1+β)R_e]$，增益下降但输入电阻升高、Q 点更稳。推导思路：输入 $v_i=i_b r_{be}$，受控源 $βi_b$ 从集电极流向发射极，在负载上产生下正上负的压降，所以 $v_o=−βi_b(R_C\\parallel R_L)$，相除即得增益。',
        en: 'Linearizing around the Q-point gives the H-parameter model: input resistance $r_{be}=r_{bb′}+(1+β)26\\ \\text{mV}/I_{EQ}$, where $r_{bb′}$ is usually 200 Ω and $I_{EQ}$ in mA gives ohms; the output is a controlled current source $βi_b$, with transconductance $g_m≈I_{CQ}/26\\ \\text{mV}$. Continuing the example: $I_{EQ}≈3.6$ mA gives $r_{be}≈200+(1+150)×26/3.6≈1.29$ kΩ. With $R_C=2$ kΩ loaded by $R_L=2$ kΩ and the emitter resistor bypassed, $A_v=−β(R_C\\parallel R_L)/r_{be}=−150×1\\ \\text{kΩ}/1.29\\ \\text{kΩ}≈−116$, $R_i=R_b\\parallel r_{be}≈1.29\\ \\text{kΩ}$ (with $R_b=470$ kΩ) and $R_o≈R_C=2$ kΩ; the minus sign means the common-emitter output is inverted. If $R_e$ is left unbypassed, the gain becomes $A_v=−β(R_C\\parallel R_L)/[r_{be}+(1+β)R_e]$: less gain, but higher input resistance and a more stable Q-point. The derivation intuition: $v_i=i_b r_{be}$, and $βi_b$ flows from collector to emitter through the load, driving $v_o$ negative, so $v_o=−βi_b(R_C\\parallel R_L)$ and dividing gives the gain.',
        ja: 'Q 点の近傍で小信号線形化すると H パラメータモデルが得られます。入力抵抗は $r_{be}=r_{bb′}+(1+β)26\\ \\text{mV}/I_{EQ}$ で、$r_{bb′}$ は通常 200 Ω、$I_{EQ}$ を mA で代入すると Ω になります。出力は制御電流源 $βi_b$ で、相互コンダクタンスは $g_m≈I_{CQ}/26\\ \\text{mV}$ です。先ほどの例を続けると、$I_{EQ}≈3.6$ mA より $r_{be}≈200+(1+150)×26/3.6≈1.29$ kΩ です。$R_C=2$ kΩ に $R_L=2$ kΩ を並列接続し、エミッタ抵抗がバイパスされている場合、$A_v=−β(R_C\\parallel R_L)/r_{be}=−150×1\\ \\text{kΩ}/1.29\\ \\text{kΩ}≈−116$、$R_i=R_b\\parallel r_{be}≈1.29\\ \\text{kΩ}$（$R_b=470$ kΩ のとき）、$R_o≈R_C=2$ kΩ です。負号はコモンエミッタの出力が入力と逆相であることを示します。$R_e$ がバイパスされていない場合は $A_v=−β(R_C\\parallel R_L)/[r_{be}+(1+β)R_e]$ となり、利得は下がりますが入力抵抗は上がり Q 点は安定します。導出の考え方は、入力 $v_i=i_b r_{be}$、制御源 $βi_b$ がコレクタからエミッタへ流れて負荷に負の電圧を作るので $v_o=−βi_b(R_C\\parallel R_L)$、割り算で利得が得られます。',
        ko: 'Q점 근처에서 소신호 선형화를 하면 H 파라미터 모델을 얻습니다. 입력 저항은 $r_{be}=r_{bb′}+(1+β)26\\ \\text{mV}/I_{EQ}$이며 $r_{bb′}$는 보통 200 Ω이고 $I_{EQ}$를 mA로 넣으면 Ω가 됩니다. 출력은 제어 전류원 $βi_b$이고 상호 컨덕턴스는 $g_m≈I_{CQ}/26\\ \\text{mV}$입니다. 앞의 예를 이어가면 $I_{EQ}≈3.6$ mA에서 $r_{be}≈200+(1+150)×26/3.6≈1.29$ kΩ입니다. $R_C=2$ kΩ에 $R_L=2$ kΩ을 병렬로 달고 이미터 저항이 바이패스되어 있으면 $A_v=−β(R_C\\parallel R_L)/r_{be}=−150×1\\ \\text{kΩ}/1.29\\ \\text{kΩ}≈−116$, $R_i=R_b\\parallel r_{be}≈1.29\\ \\text{kΩ}$($R_b=470$ kΩ일 때), $R_o≈R_C=2$ kΩ입니다. 음수 부호는 공통 이미터 출력이 입력과 반대 위상임을 뜻합니다. $R_e$가 바이패스되지 않으면 $A_v=−β(R_C\\parallel R_L)/[r_{be}+(1+β)R_e]$가 되어 이득은 줄지만 입력 저항은 커지고 Q점은 안정됩니다. 유도 직관은 입력 $v_i=i_b r_{be}$이고 제어원 $βi_b$가 컬렉터에서 이미터로 흘러 부하에 음의 전압을 만들므로 $v_o=−βi_b(R_C\\parallel R_L)$가 되고, 나누면 이득이 나옵니다.',
      },
    },
    {
      title: { zh: '⑥ 三种组态与开关应用', en: '⑥ The three configurations and switching use', ja: '⑥ 3 つの構成とスイッチ応用', ko: '⑥ 세 가지 구성과 스위치 응용' },
      text: {
        zh: '按输入、输出端位置，BJT 有三种基本组态：共射（CE，基极输入、集电极输出，电压和电流都放大、反相，输入/输出电阻居中，常作中间放大级）；共集（CC，又称射极跟随器，基极输入、发射极输出，$A_v≈1$ 同相，输入电阻最大、输出电阻最小，用作输入缓冲、输出级）；共基（CB，发射极输入、集电极输出，同相、输入电阻小、高频特性好，用于宽带与高频电路）。把 BJT 有意偏置在截止区和饱和区，它就是电子开关：截止时 $V_{CE}≈V_{CC}$（断开），饱和时 $V_{CE}≈0.2$ V（闭合），驱动继电器、LED、蜂鸣器时按负载电流选取 $R_B≈(V_{in}−0.7)/(I_O/β_{min})$ 并使基极电流留 2–3 倍过驱动以确保饱和。与 MOSFET 相比，BJT 靠基极电流控制、输入电阻较低、跨导较大、速度较快但存在少子存储效应；MOSFET 栅极绝缘、电压控制、输入电阻极高、无二次击穿、更易集成。',
        en: 'By where the signal enters and leaves, a BJT has three configurations: common emitter (CE — base in, collector out; amplifies both voltage and current, inverts, medium input/output resistance, the usual middle gain stage); common collector (CC, or emitter follower — base in, emitter out; $A_v≈1$ non-inverting, highest input resistance and lowest output resistance, used as an input buffer or output stage); and common base (CB — emitter in, collector out; non-inverting, low input resistance, good high-frequency behaviour for wideband and RF circuits). Deliberately biasing a BJT in cutoff and saturation turns it into a switch: cutoff gives $V_{CE}≈V_{CC}$ (open), saturation gives $V_{CE}≈0.2$ V (closed); to drive a relay, LED or buzzer choose $R_B≈(V_{in}−0.7)/(I_O/β_{min})$ and overdrive the base by 2–3× so saturation is guaranteed. Compared with a MOSFET, a BJT is current-controlled with lower input resistance, larger transconductance and fast speed but suffers minority-carrier storage; a MOSFET has an insulated gate, voltage control, extremely high input resistance, no secondary breakdown and is easier to integrate.',
        ja: '信号の入出力位置によって、BJT には 3 つの基本構成があります。コモンエミッタ（CE：ベース入力・コレクタ出力、電圧と電流を増幅し逆相、入出力抵抗は中程度、中間利得段に向く）、コモンコレクタ（CC：エミッタフォロワとも呼び、ベース入力・エミッタ出力、$A_v≈1$ で同相、入力抵抗最大・出力抵抗最小、入力バッファや出力段に使う）、コモンベース（CB：エミッタ入力・コレクタ出力、同相、入力抵抗小、高周波特性が良く広帯域・高周波回路に使う）です。BJT を意図的に遮断領域と飽和領域で使えば電子スイッチになります。遮断では $V_{CE}≈V_{CC}$（開）、飽和では $V_{CE}≈0.2$ V（閉）です。リレー、LED、ブザーを駆動するときは $R_B≈(V_{in}−0.7)/(I_O/β_{min})$ で選び、確実に飽和させるためベース電流を 2〜3 倍オーバードライブします。MOSFET と比べると、BJT は電流制御で入力抵抗が低く、相互コンダクタンスが大きく高速ですが少数キャリア蓄積効果があります。MOSFET は絶縁ゲートで電圧制御、入力抵抗が極めて高く、二次降伏がなく集積化しやすいです。',
        ko: '신호가 들어가고 나가는 위치에 따라 BJT에는 세 가지 기본 구성이 있습니다. 공통 이미터(CE: 베이스 입력, 컬렉터 출력, 전압과 전류를 모두 증폭하고 반전, 입출력 저항 중간, 보통 중간 이득단), 공통 컬렉터(CC: 이미터 팔로워라고도 하며 베이스 입력, 이미터 출력, $A_v≈1$ 동상, 입력 저항 최대·출력 저항 최소, 입력 버퍼나 출력단), 공통 베이스(CB: 이미터 입력, 컬렉터 출력, 동상, 입력 저항 작음, 고주파 특성이 좋아 광대역·고주파 회로)입니다. BJT를 일부러 차단과 포화로 바이어스하면 전자 스위치가 됩니다. 차단에서는 $V_{CE}≈V_{CC}$(열림), 포화에서는 $V_{CE}≈0.2$ V(닫힘)입니다. 릴레이, LED, 부저를 구동할 때는 $R_B≈(V_{in}−0.7)/(I_O/β_{min})$로 고르고 확실히 포화되도록 베이스 전류를 2~3배 과구동합니다. MOSFET과 비교하면 BJT는 전류 제어로 입력 저항이 낮고 상호 컨덕턴스가 크며 빠르지만 소수 캐리어 축적 효과가 있습니다. MOSFET은 절연 게이트에 전압 제어, 입력 저항이 매우 높고 2차 항복이 없으며 집적화가 쉽습니다.',
      },
    },
  ],
  pins: [
    {
      name: 'E',
      role: {
        zh: '发射极（S8050 TO-92 引脚 1）：发射载流子的一端，NPN 符号箭头向外；放大时电流从此流出，开关电路中常直接或经小电阻接地。',
        en: 'Emitter (S8050 TO-92 pin 1): the terminal that emits carriers; the NPN arrow points outward. In amplifiers current leaves here, and in switches it usually goes to ground directly or through a small resistor.',
        ja: 'エミッタ（S8050 TO-92 のピン 1）：キャリアを注入する端子で、NPN 記号では矢印が外向きです。増幅時はここから電流が流れ出し、スイッチ回路では直接または小さな抵抗を通して接地します。',
        ko: '이미터(S8050 TO-92 1번 핀): 캐리어를 내보내는 단자이며 NPN 기호의 화살표는 바깥쪽입니다. 증폭 시 전류가 여기서 나가고, 스위치 회로에서는 보통 접지에 직접 또는 작은 저항을 거쳐 연결합니다.',
      },
    },
    {
      name: 'B',
      role: {
        zh: '基极（引脚 2）：控制端，放大时加约 0.7 V 正偏电压并提供基极电流 $I_B$；开关应用中经限流电阻接控制信号。',
        en: 'Base (pin 2): the control terminal; in amplification it sits about 0.7 V above the emitter and sinks/sources $I_B$; in switching it is driven through a current-limiting resistor.',
        ja: 'ベース（ピン 2）：制御端子。増幅時はエミッタより約 0.7 V 高く、$I_B$ を流します。スイッチ用途では電流制限抵抗を通して制御信号を入れます。',
        ko: '베이스(2번 핀): 제어 단자입니다. 증폭 시 이미터보다 약 0.7 V 높게 유지하며 $I_B$를 흘리고, 스위치 용도에서는 전류 제한 저항을 거쳐 제어 신호를 넣습니다.',
      },
    },
    {
      name: 'C',
      role: {
        zh: '集电极（引脚 3）：主电流/输出端，放大时集电结反偏以收集载流子；开关应用中经负载接正电源。',
        en: 'Collector (pin 3): the main current/output terminal; in amplification its junction is reverse-biased to collect carriers; in switching it connects to the positive supply through the load.',
        ja: 'コレクタ（ピン 3）：主電流・出力端子。増幅時はコレクタ接合を逆バイアスしてキャリアを集め、スイッチ用途では負荷を通して正電源に接続します。',
        ko: '컬렉터(3번 핀): 주 전류·출력 단자입니다. 증폭 시 컬렉터 접합을 역방향으로 두어 캐리어를 모으고, 스위치 용도에서는 부하를 통해 양전원에 연결합니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '型号与类型', en: 'Part and type', ja: '形名と種類', ko: '모델과 종류' },
      value: { zh: 'S8050，NPN 硅外延平面管，TO-92 封装', en: 'S8050, NPN silicon epitaxial planar transistor, TO-92 package', ja: 'S8050、NPN シリコンエピタキシャルプレーナ形、TO-92 パッケージ', ko: 'S8050, NPN 실리콘 에피택셜 플레이너 트랜지스터, TO-92 패키지' },
    },
    {
      label: { zh: '集电极-发射极击穿电压', en: 'Collector–emitter breakdown voltage', ja: 'コレクタ–エミッタ降伏電圧', ko: '컬렉터–이미터 항복 전압' },
      value: { zh: 'V_CEO = 25 V（V_CBO 40 V，V_EBO 5 V）', en: 'V_CEO = 25 V (V_CBO 40 V, V_EBO 5 V)', ja: 'V_CEO = 25 V（V_CBO 40 V、V_EBO 5 V）', ko: 'V_CEO = 25 V(V_CBO 40 V, V_EBO 5 V)' },
    },
    {
      label: { zh: '集电极最大电流', en: 'Max collector current', ja: '最大コレクタ電流', ko: '최대 컬렉터 전류' },
      value: { zh: 'I_C = 500 mA（连续）', en: 'I_C = 500 mA (continuous)', ja: 'I_C = 500 mA（連続）', ko: 'I_C = 500 mA(연속)' },
    },
    {
      label: { zh: '集电极最大耗散功率', en: 'Max collector dissipation', ja: '最大コレクタ損失', ko: '최대 컬렉터 손실 전력' },
      value: { zh: 'P_C = 625 mW（T_a = 25 °C，需按温度降额）', en: 'P_C = 625 mW at T_a = 25 °C (derate with temperature)', ja: 'P_C = 625 mW（T_a = 25 °C、温度でディレーティング）', ko: 'P_C = 625 mW(T_a = 25 °C, 온도에 따라 디레이팅)' },
    },
    {
      label: { zh: '直流电流放大系数', en: 'DC current gain', ja: '直流電流増幅率', ko: '직류 전류 이득' },
      value: { zh: 'h_FE = 120–300（分档；实验默认 β = 150）', en: 'h_FE = 120–300 (binned; lab default β = 150)', ja: 'h_FE = 120〜300（ランク分け、実験の既定値 β = 150）', ko: 'h_FE = 120~300(등급 분류, 실험 기본값 β = 150)' },
    },
    {
      label: { zh: '特征频率', en: 'Transition frequency', ja: 'トランジション周波数', ko: '천이 주파수' },
      value: { zh: 'f_T = 150 MHz（最小）', en: 'f_T = 150 MHz (minimum)', ja: 'f_T = 150 MHz（最小）', ko: 'f_T = 150 MHz(최소)' },
    },
  ],
  formulas: [
    {
      title: { zh: '电流分配关系（放大区）', en: 'Current relations in the active region', ja: '電流の分配関係（増幅領域）', ko: '전류 분배 관계(활성 영역)' },
      tex: String.raw`I_E = I_B + I_C,\qquad I_C = \beta I_B,\qquad I_E = (1+\beta)I_B`,
      note: {
        zh: '仅当发射结正偏、集电结反偏且未饱和时成立；$β$ 为共射直流/交流电流放大系数，穿透电流 $I_{CEO}=(1+β)I_{CBO}$ 是 $I_B=0$ 时的集电极漏电流。',
        en: 'Valid only with the emitter junction forward-biased, the collector junction reverse-biased and the device not saturated; $β$ is the common-emitter current gain, and the leakage $I_{CEO}=(1+β)I_{CBO}$ is the collector current when $I_B=0$.',
        ja: 'エミッタ接合順方向・コレクタ接合逆方向で飽和していないときにのみ成立します。$β$ はコモンエミッタ電流増幅率で、$I_{CEO}=(1+β)I_{CBO}$ は $I_B=0$ のときのコレクタ漏れ電流です。',
        ko: '이미터 접합 순방향, 컬렉터 접합 역방향이고 포화되지 않았을 때만 성립합니다. $β$는 공통 이미터 전류 이득이며, $I_{CEO}=(1+β)I_{CBO}$는 $I_B=0$일 때의 컬렉터 누설 전류입니다.',
      },
    },
    {
      title: { zh: 'α 与 β 的换算', en: 'Converting between α and β', ja: 'α と β の換算', ko: 'α와 β의 환산' },
      tex: String.raw`\alpha = \frac{\beta}{1+\beta}, \qquad \beta = \frac{\alpha}{1-\alpha}`,
      note: {
        zh: '$α$ 是共基极电流放大系数，总是略小于 1（约 0.98–0.99）；$β=100$ 对应 $α≈0.990$。',
        en: '$α$ is the common-base current gain, always slightly below 1 (about 0.98–0.99); $β=100$ corresponds to $α≈0.990$.',
        ja: '$α$ はコモンベース電流増幅率で、常に 1 よりわずかに小さい値（約 0.98〜0.99）です。$β=100$ なら $α≈0.990$ です。',
        ko: '$α$는 공통 베이스 전류 이득으로 항상 1보다 조금 작습니다(약 0.98~0.99). $β=100$이면 $α≈0.990$입니다.',
      },
    },
    {
      title: { zh: '三个工作区的判据', en: 'Region conditions', ja: '3 つの動作領域の判据', ko: '세 동작 영역의 판별 조건' },
      tex: String.raw`\begin{aligned}
&\text{active:} && V_{BE}\approx 0.7\,\text{V},\quad V_{BC}<0\ (\text{i.e. } V_{CE}>V_{BE})\\
&\text{saturation:} && V_{BE}\approx 0.7\,\text{V},\quad V_{BC}>0,\quad V_{CE}\approx 0.2\,\text{V}\\
&\text{cutoff:} && V_{BE}<0.5\,\text{V},\quad I_B\approx 0,\quad I_C\approx 0
\end{aligned}`,
      note: {
        zh: 'NPN 硅管近似值；PNP 管电压极性与电流方向全部取反。饱和时 $I_C<βI_B$，集电结不再反偏。',
        en: 'Approximate values for a silicon NPN; flip all voltage polarities and current directions for PNP. In saturation $I_C<βI_B$ because the collector junction is no longer reverse-biased.',
        ja: 'シリコン NPN の近似値です。PNP では電圧極性と電流方向をすべて逆にします。飽和時はコレクタ接合が逆バイアスでなくなるため $I_C<βI_B$ です。',
        ko: '실리콘 NPN의 근사값입니다. PNP는 전압 극성과 전류 방향을 모두 반대로 바꿉니다. 포화 시 컬렉터 접합이 더 이상 역방향이 아니므로 $I_C<βI_B$입니다.',
      },
    },
    {
      title: { zh: '固定偏置 Q 点与饱和检验', en: 'Fixed-bias Q-point and saturation check', ja: '固定バイアスの Q 点と飽和の確認', ko: '고정 바이어스 Q점과 포화 검사' },
      tex: String.raw`I_{BQ}=\frac{V_{CC}-V_{BE}}{R_b},\quad I_{CQ}=\beta I_{BQ},\quad V_{CEQ}=V_{CC}-I_{CQ}R_C`,
      note: {
        zh: '算完必须检验 $V_{CEQ}>V_{CES}$（或 $βI_{BQ}<(V_{CC}−V_{CES})/R_C$）；不满足说明管子已饱和，$I_{CQ}$ 应由外电路 $(V_{CC}−V_{CES})/R_C$ 决定。',
        en: 'Always check $V_{CEQ}>V_{CES}$ (or $βI_{BQ}<(V_{CC}−V_{CES})/R_C$); if it fails the device is saturated and $I_{CQ}$ is set by the external circuit as $(V_{CC}−V_{CES})/R_C$.',
        ja: '計算後は必ず $V_{CEQ}>V_{CES}$（または $βI_{BQ}<(V_{CC}−V_{CES})/R_C$）を確認します。満たさなければ飽和しており、$I_{CQ}$ は外回路の $(V_{CC}−V_{CES})/R_C$ で決まります。',
        ko: '계산 후 반드시 $V_{CEQ}>V_{CES}$(또는 $βI_{BQ}<(V_{CC}−V_{CES})/R_C$)를 확인해야 합니다. 만족하지 않으면 포화 상태이며 $I_{CQ}$는 외부 회로의 $(V_{CC}−V_{CES})/R_C$로 정해집니다.',
      },
    },
    {
      title: { zh: '小信号 rbe 与共射电压增益', en: 'Small-signal rbe and CE voltage gain', ja: '小信号 rbe とコモンエミッタ電圧利得', ko: '소신호 rbe와 공통 이미터 전압 이득' },
      tex: String.raw`r_{be}=r_{bb'}+(1+\beta)\frac{26\,\text{mV}}{I_{EQ}},\qquad A_v=-\frac{\beta(R_C\parallel R_L)}{r_{be}+(1+\beta)R_e}`,
      note: {
        zh: '$r_{bb′}$ 常取 200 Ω，$I_{EQ}$ 用 mA 代入得 Ω；$R_e=0$（发射极被旁路）时退化为 $A_v=−β(R_C\\parallel R_L)/r_{be}$。输入电阻 $R_i=R_b\\parallel[r_{be}+(1+β)R_e]$，输出电阻 $R_o≈R_C$。',
        en: '$r_{bb′}$ is usually 200 Ω and $I_{EQ}$ in mA gives ohms; with $R_e=0$ (emitter bypassed) this reduces to $A_v=−β(R_C\\parallel R_L)/r_{be}$. Input resistance $R_i=R_b\\parallel[r_{be}+(1+β)R_e]$ and output resistance $R_o≈R_C$.',
        ja: '$r_{bb′}$ は通常 200 Ω で、$I_{EQ}$ を mA で代入すると Ω になります。$R_e=0$（エミッタがバイパス済み）なら $A_v=−β(R_C\\parallel R_L)/r_{be}$ に簡略化されます。入力抵抗 $R_i=R_b\\parallel[r_{be}+(1+β)R_e]$、出力抵抗 $R_o≈R_C$ です。',
        ko: '$r_{bb′}$는 보통 200 Ω이고 $I_{EQ}$를 mA로 넣으면 Ω가 됩니다. $R_e=0$(이미터 바이패스)이면 $A_v=−β(R_C\\parallel R_L)/r_{be}$로 간단해집니다. 입력 저항 $R_i=R_b\\parallel[r_{be}+(1+β)R_e]$, 출력 저항 $R_o≈R_C$입니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '音频与小信号放大', en: 'Audio and small-signal amplification', ja: 'オーディオ・小信号増幅', ko: '오디오 및 소신호 증폭' },
      text: {
        zh: '麦克风前置放大器、收音机中频级和音频功放的前后级大量使用共射级提供电压增益、射极跟随器做缓冲；S8050 这类小功率管常用于低电压、几百毫安以下的信号与驱动级。',
        en: 'Microphone preamps, radio IF strips and audio power amplifiers use common-emitter stages for voltage gain and emitter followers as buffers; small parts like the S8050 serve in low-voltage signal and driver stages below a few hundred milliamps.',
        ja: 'マイクのプリアンプ、ラジオの中間周波数段、オーディオ電力増幅器の前後段では、電圧利得を得るコモンエミッタ段とバッファのエミッタフォロワが多く使われます。S8050 のような小電力品は、低電圧・数百 mA 以下の信号段や駆動段に向きます。',
        ko: '마이크 프리앰프, 라디오 중간주파수단, 오디오 전력증폭기의 앞뒤 단에는 전압 이득을 주는 공통 이미터단과 버퍼용 이미터 팔로워가 많이 쓰입니다. S8050 같은 소전력 소자는 저전압·수백 mA 이하의 신호단과 구동단에 적합합니다.',
      },
    },
    {
      title: { zh: '电子开关与继电器/LED 驱动', en: 'Electronic switches and relay/LED drivers', ja: '電子スイッチとリレー・LED 駆動', ko: '전자 스위치와 릴레이·LED 구동' },
      text: {
        zh: '微控制器引脚只能提供几毫安，用 NPN 管做低边开关：控制信号经 $R_B$ 驱动基极，集电极接继电器线圈或 LED 串再接到 +12 V，发射极接地。继电器线圈两端必须反并联续流二极管，防止关断时的反电动势击穿三极管。',
        en: 'A microcontroller pin sources only a few milliamps, so an NPN low-side switch is used: the control signal drives the base through $R_B$, the collector connects to a relay coil or LED string returned to +12 V, and the emitter goes to ground. Always add a flyback diode across a relay coil so the turn-off back-EMF cannot destroy the transistor.',
        ja: 'マイコンのピンは数 mA しか出せないため、NPN のローサイドスイッチを使います。制御信号で $R_B$ を通してベースを駆動し、コレクタにリレーコイルや LED 列を接続して +12 V へ、エミッタは接地します。リレーコイルには必ずフライバックダイオードを逆並列に入れ、遮断時の逆起電力からトランジスタを守ります。',
        ko: '마이크로컨트롤러 핀은 몇 mA밖에 내지 못하므로 NPN 저측 스위치를 씁니다. 제어 신호가 $R_B$를 통해 베이스를 구동하고, 컬렉터는 릴레이 코일이나 LED 열을 거쳐 +12 V에, 이미터는 접지에 연결합니다. 릴레이 코일 양단에는 반드시 플라이백 다이오드를 역병렬로 달아 차단 시 역기전력으로부터 트랜지스터를 보호해야 합니다.',
      },
    },
    {
      title: { zh: '线性稳压与电流源', en: 'Linear regulation and current sources', ja: 'リニアレギュレータと電流源', ko: '선형 레귤레이터와 전류원' },
      text: {
        zh: '78xx/LM317 等线性稳压器内部用 BJT 作调整管和误差放大，带隙基准与恒流源也由匹配的 BJT 对构成；理解 $I_C=βI_B$ 和 $V_{BE}≈0.7$ V 是读懂这些芯片内部框图的基础。',
        en: 'Linear regulators such as the 78xx and LM317 use BJTs as pass devices and error amplifiers, and bandgap references and current sources are built from matched BJT pairs; understanding $I_C=βI_B$ and $V_{BE}≈0.7$ V is the key to reading those internal block diagrams.',
        ja: '78xx や LM317 などのリニアレギュレータは、BJT をパス素子や誤差増幅器に使い、バンドギャップ基準や定電流源も整合した BJT ペアで作られます。$I_C=βI_B$ と $V_{BE}≈0.7$ V を理解することが、内部ブロック図を読む基礎になります。',
        ko: '78xx, LM317 같은 선형 레귤레이터는 BJT를 패스 소자와 오차 증폭기로 쓰며, 밴드갭 기준과 정전류원도 짝을 맞춘 BJT 쌍으로 만듭니다. $I_C=βI_B$와 $V_{BE}≈0.7$ V를 이해하는 것이 내부 블록도를 읽는 기초입니다.',
      },
    },
    {
      title: { zh: '电平转换与逻辑接口', en: 'Level shifting and logic interfacing', ja: 'レベル変換とロジック接口', ko: '레벨 변환과 논리 인터페이스' },
      text: {
        zh: 'NPN 管可把 3.3 V 逻辑信号转换成 12 V 或 24 V 的开关信号，或把 5 V 传感器输出安全地接到 3.3 V 输入端（集电极开路加主板上拉）；相比 MOSFET，BJT 需要持续提供基极电流，静态功耗略大。',
        en: 'An NPN transistor can translate a 3.3 V logic signal into a 12 V or 24 V switched signal, or safely feed a 5 V sensor output into a 3.3 V input (open collector with a pull-up); unlike a MOSFET, it needs continuous base current, so its static power is slightly higher.',
        ja: 'NPN トランジスタは 3.3 V のロジック信号を 12 V や 24 V のスイッチ信号に変換したり、5 V のセンサ出力を 3.3 V 入力へ安全に接続したりできます（オープンコレクタ＋プルアップ）。MOSFET と違いベース電流を流し続ける必要があり、静的消費電力はやや大きくなります。',
        ko: 'NPN 트랜지스터는 3.3 V 논리 신호를 12 V나 24 V 스위치 신호로 바꾸거나, 5 V 센서 출력을 3.3 V 입력에 안전하게 연결할 수 있습니다(오픈 컬렉터와 풀업). MOSFET과 달리 베이스 전류를 계속 흘려야 해서 정적 전력은 조금 더 큽니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '把 β 当固定常数，不算饱和', en: 'Treating β as a constant and skipping the saturation check', ja: 'β を定数とみなし、飽和の確認を怠る', ko: 'β를 상수로 보고 포화 검사를 건너뛰기' },
      text: {
        zh: '同一型号的 β 可能从 120 到 300 不等，还随温度和 $I_C$ 变化；算出 $I_C=βI_B$ 后必须检查 $V_{CE}$，否则把实际已饱和的管子误判为放大区。开关设计常按强迫 β = 10–20 取基极电流。',
        en: 'The same part number’s β may range from 120 to 300 and drift with temperature and $I_C$; after computing $I_C=βI_B$ you must check $V_{CE}$, or you will mislabel a saturated transistor as active. Switch designs usually size base current for a forced β of 10–20.',
        ja: '同じ形名でも β は 120〜300 とばらつき、温度や $I_C$ でも変わります。$I_C=βI_B$ を計算したら必ず $V_{CE}$ を確認しないと、実際は飽和している素子を増幅領域と誤判定します。スイッチ設計では強制 β = 10〜20 でベース電流を決めるのが普通です。',
        ko: '같은 모델이라도 β는 120~300으로 다양하고 온도와 $I_C$에 따라서도 변합니다. $I_C=βI_B$를 계산한 뒤에는 반드시 $V_{CE}$를 확인해야 실제로 포화된 소자를 활성 영역으로 잘못 판단하지 않습니다. 스위치 설계에서는 강제 β = 10~20으로 베이스 전류를 잡는 경우가 많습니다.',
      },
    },
    {
      title: { zh: '混淆 NPN 与 PNP 的电流方向和电源极性', en: 'Mixing up NPN and PNP current directions and supply polarity', ja: 'NPN と PNP の電流方向・電源極性を混同する', ko: 'NPN과 PNP의 전류 방향과 전원 극성을 혼동하기' },
      text: {
        zh: 'NPN 集电极接高电位、发射极向低电位流电流，$I_C$、$I_B$ 流入管子、$I_E$ 流出；PNP 则发射极接高电位、集电极向负载流出电流。画 PNP 电路时把所有电流和电压参考方向反过来，否则方程处处差负号。',
        en: 'An NPN has its collector toward the higher potential, with $I_C$ and $I_B$ entering and $I_E$ leaving; a PNP has its emitter toward the higher potential and its collector sources current to the load. Reverse every current and voltage reference when you analyze a PNP circuit, or every equation will carry a stray minus sign.',
        ja: 'NPN はコレクタが高電位側で、$I_C$ と $I_B$ が素子に流入し $I_E$ が流出します。PNP はエミッタが高電位側で、コレクタから負荷へ電流が流れ出します。PNP 回路を解析するときは電流・電圧の基準方向をすべて逆にしないと、式のあちこちで符号を間違えます。',
        ko: 'NPN은 컬렉터가 높은 전위 쪽이고 $I_C$, $I_B$가 소자로 들어오며 $I_E$가 나갑니다. PNP는 이미터가 높은 전위 쪽이고 컬렉터에서 부하로 전류가 나갑니다. PNP 회로를 해석할 때는 모든 전류·전압 기준 방향을 반대로 잡아야 식 곳곳에서 부호 실수를 막을 수 있습니다.',
      },
    },
    {
      title: { zh: '用两个二极管背靠背代替三极管', en: 'Replacing a BJT with two back-to-back diodes', ja: '2 本のダイオードを逆直列にして代用する', ko: '다이오드 두 개를 등지고 붙여 대신하기' },
      text: {
        zh: '两个独立二极管没有共同的薄基区，发射区注入的载流子无法被集电结收集，所以没有放大作用；三极管的“两个 PN 结”必须在同一块晶体上并共享极薄的基区。',
        en: 'Two separate diodes share no thin base, so carriers injected from the emitter are never collected and there is no amplification; the BJT’s “two PN junctions” must sit on one crystal sharing an extremely thin base.',
        ja: '2 本の独立したダイオードには共通の薄いベースがなく、エミッタから注入されたキャリアがコレクタに集められないため増幅作用はありません。BJT の「2 つの PN 接合」は同じ結晶上で極薄のベースを共有している必要があります。',
        ko: '독립된 다이오드 두 개에는 공유된 얇은 베이스가 없어 이미터가 주입한 캐리어가 컬렉터에 모이지 않으므로 증폭 작용이 없습니다. BJT의 "두 PN 접합"은 같은 결정 위에서 아주 얇은 베이스를 공유해야 합니다.',
      },
    },
    {
      title: { zh: '忽视温度对 Q 点的影响', en: 'Ignoring temperature effects on the Q-point', ja: '温度が Q 点に与える影響を無視する', ko: '온도가 Q점에 미치는 영향 무시하기' },
      text: {
        zh: '温度每升高 1 °C，β 约增大 0.5%–1%，$I_{CBO}$ 每升高 10 °C 约翻一倍，而 $V_{BE}$ 略降，固定偏置的 $I_C$ 会明显上移甚至进入饱和；应使用分压式射极偏置，让 $I_1$ 取 $(5$–$10)I_{BQ}$、$V_B$ 取 3–5 V，靠 $R_e$ 的直流负反馈稳住 Q 点。',
        en: 'β rises by roughly 0.5–1% per °C, $I_{CBO}$ doubles about every 10 °C, and $V_{BE}$ falls slightly, so a fixed-bias $I_C$ creeps upward and may even saturate; use divider emitter bias with the divider current at 5–10 times $I_{BQ}$ and $V_B$ at 3–5 V so $R_e$ provides DC negative feedback that holds the Q-point.',
        ja: '温度が 1 °C 上がるごとに β は約 0.5〜1% 増え、$I_{CBO}$ は約 10 °C ごとに 2 倍になり、$V_{BE}$ はわずかに下がります。そのため固定バイアスの $I_C$ は大きく上昇し、飽和に入ることもあります。分圧バイアスとエミッタ抵抗を使い、分圧電流を $I_{BQ}$ の 5〜10 倍、$V_B$ を 3〜5 V にして、$R_e$ の直流負帰還で Q 点を安定させましょう。',
        ko: '온도가 1 °C 오를 때마다 β는 약 0.5~1% 커지고, $I_{CBO}$는 약 10 °C마다 두 배가 되며 $V_{BE}$는 조금 낮아집니다. 그래서 고정 바이어스의 $I_C$는 눈에 띄게 올라가 급기야 포화에 들어가기도 합니다. 분압 이미터 바이어스를 써서 분압 전류를 $I_{BQ}$의 5~10배, $V_B$를 3~5 V로 잡고 $R_e$의 직류 부궤환으로 Q점을 안정화해야 합니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '工作区判据：发射结正偏、集电结反偏 → 放大；两结都正偏、$V_{CE}≈0.2$ V → 饱和；发射结未导通 → 截止。',
      '$I_C=βI_B$、$I_E=(1+β)I_B$、$α=β/(1+β)$；由 $I_C=βI_B$ 算出 $V_{CE}$ 后一定回头检验是否饱和。',
      '$r_{be}=200\\ \\Omega+(1+β)26\\ \\text{mV}/I_{EQ}$（$I_{EQ}$ 用 mA 得 Ω）；共射 $A_v=−β(R_C\\parallel R_L)/r_{be}$，$R_e$ 未旁路时分母加 $(1+β)R_e$，并同步修改 $R_i$、$R_o$。',
      '温度升高时 β↑、$I_{CBO}$↑、$V_{BE}$↓，固定偏置 Q 点上移；分压式射极偏置靠 $R_e$ 的直流负反馈稳住 Q 点。',
    ],
    en: [
      'Region tests: emitter junction forward + collector junction reverse → active; both forward with $V_{CE}≈0.2$ V → saturation; emitter junction off → cutoff.',
      '$I_C=βI_B$, $I_E=(1+β)I_B$, $α=β/(1+β)$; after computing $V_{CE}$ from $I_C=βI_B$, always go back and check for saturation.',
      '$r_{be}=200\\ \\Omega+(1+β)26\\ \\text{mV}/I_{EQ}$ ($I_{EQ}$ in mA gives Ω); CE gain $A_v=−β(R_C\\parallel R_L)/r_{be}$, and with unbypassed $R_e$ add $(1+β)R_e$ to the denominator and update $R_i$, $R_o$ accordingly.',
      'When temperature rises, β↑, $I_{CBO}$↑ and $V_{BE}$↓, so a fixed-bias Q-point drifts up; divider emitter bias uses $R_e$’s DC negative feedback to hold it steady.',
    ],
    ja: [
      '動作領域の判据：エミッタ接合順方向＋コレクタ接合逆方向 → 増幅、両方順方向で $V_{CE}≈0.2$ V → 飽和、エミッタ接合不導通 → 遮断。',
      '$I_C=βI_B$、$I_E=(1+β)I_B$、$α=β/(1+β)$。$I_C=βI_B$ から $V_{CE}$ を求めたら、必ず飽和していないか確認する。',
      '$r_{be}=200\\ \\Omega+(1+β)26\\ \\text{mV}/I_{EQ}$（$I_{EQ}$ を mA で代入すると Ω）。共射の $A_v=−β(R_C\\parallel R_L)/r_{be}$、$R_e$ 未バイパスなら分母に $(1+β)R_e$ を加え、$R_i$・$R_o$ も合わせて直す。',
      '温度上昇で β↑、$I_{CBO}$↑、$V_{BE}$↓ となり固定バイアスの Q 点は上へ移動する。分圧バイアスとエミッタ抵抗の直流負帰還で安定させる。',
    ],
    ko: [
      '동작 영역 판별: 이미터 접합 순방향 + 컬렉터 접합 역방향 → 활성, 두 접합 모두 순방향이고 $V_{CE}≈0.2$ V → 포화, 이미터 접합 미도통 → 차단.',
      '$I_C=βI_B$, $I_E=(1+β)I_B$, $α=β/(1+β)$. $I_C=βI_B$로 $V_{CE}$를 구한 뒤에는 반드시 포화 여부를 다시 확인한다.',
      '$r_{be}=200\\ \\Omega+(1+β)26\\ \\text{mV}/I_{EQ}$($I_{EQ}$를 mA로 넣으면 Ω). 공통 이미터 $A_v=−β(R_C\\parallel R_L)/r_{be}$이고 $R_e$가 바이패스되지 않으면 분모에 $(1+β)R_e$를 더하고 $R_i$, $R_o$도 함께 고친다.',
      '온도가 오르면 β↑, $I_{CBO}$↑, $V_{BE}$↓로 고정 바이어스 Q점이 위로 이동한다. 분압 이미터 바이어스의 $R_e$ 직류 부궤환으로 안정화한다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '测得某 NPN 硅三极管各极对地电压为 $V_E=2.0$ V、$V_B=2.7$ V、$V_C=2.1$ V，它工作在哪个区？',
        en: 'An NPN silicon transistor measures $V_E=2.0$ V, $V_B=2.7$ V and $V_C=2.1$ V (to ground). Which region is it in?',
        ja: 'ある NPN シリコントランジスタの各電極の対地電圧が $V_E=2.0$ V、$V_B=2.7$ V、$V_C=2.1$ V のとき、動作領域はどれ？',
        ko: '어떤 NPN 실리콘 트랜지스터의 각 단자 대지 전압이 $V_E=2.0$ V, $V_B=2.7$ V, $V_C=2.1$ V일 때 동작 영역은 어디일까요?',
      },
      options: {
        zh: ['截止区', '放大区', '饱和区', '无法判断，必须先知道 β'],
        en: ['Cutoff', 'Active', 'Saturation', 'Cannot tell without knowing β'],
        ja: ['遮断領域', '増幅領域', '飽和領域', 'β が分からないと判断できない'],
        ko: ['차단 영역', '활성 영역', '포화 영역', 'β를 알아야 판단할 수 있다'],
      },
      answer: 2,
      explain: {
        zh: '$V_{BE}=2.7−2.0=0.7$ V（发射结正偏），$V_{BC}=2.7−2.1=0.6$ V（集电结也正偏），$V_{CE}=2.1−2.0=0.1$ V 低于典型饱和压降 0.2–0.3 V，因此是饱和区，此时 $I_C<βI_B$。放大区要求集电结反偏（$V_C>V_B$），这里 $V_C=2.1$ V 低于 $V_B=2.7$ V，不成立；截止区要求发射结不导通（$V_{BE}$ 小于约 0.5 V），也不成立；工作区由结偏置决定，不需要先知道 β。',
        en: '$V_{BE}=2.7−2.0=0.7$ V (emitter junction forward), $V_{BC}=2.7−2.1=0.6$ V (collector junction also forward) and $V_{CE}=2.1−2.0=0.1$ V, below the typical 0.2–0.3 V saturation voltage, so it is saturated and $I_C<βI_B$. Active mode needs a reverse-biased collector junction ($V_C>V_B$), but $V_C=2.1$ V is below $V_B=2.7$ V; cutoff needs the emitter junction off ($V_{BE}$ under about 0.5 V), which also fails. The region follows from junction bias, so β is not needed.',
        ja: '$V_{BE}=2.7−2.0=0.7$ V（エミッタ接合順方向）、$V_{BC}=2.7−2.1=0.6$ V（コレクタ接合も順方向）、$V_{CE}=2.1−2.0=0.1$ V は典型的な飽和電圧 0.2〜0.3 V より低いので飽和領域で、$I_C<βI_B$ です。増幅領域にはコレクタ接合の逆バイアス（$V_C>V_B$）が必要ですが、$V_C=2.1$ V は $V_B=2.7$ V より低く成り立ちません。遮断領域はエミッタ接合不導通（$V_{BE}$ が約 0.5 V 未満）が必要ですが、これも成り立ちません。領域は接合のバイアスで決まるので β は不要です。',
        ko: '$V_{BE}=2.7−2.0=0.7$ V(이미터 접합 순방향), $V_{BC}=2.7−2.1=0.6$ V(컬렉터 접합도 순방향), $V_{CE}=2.1−2.0=0.1$ V로 보통의 포화 전압 0.2~0.3 V보다 낮으므로 포화 영역이며 $I_C<βI_B$입니다. 활성 영역은 컬렉터 접합 역방향($V_C>V_B$)이 필요하지만 $V_C=2.1$ V가 $V_B=2.7$ V보다 낮아 성립하지 않습니다. 차단 영역은 이미터 접합 미도통($V_{BE}$가 약 0.5 V 미만)이 필요하지만 이 또한 아닙니다. 영역은 접합 바이어스로 정해지므로 β는 필요 없습니다.',
      },
    },
    {
      question: {
        zh: 'NPN 三极管工作在放大区，$β=100$，$I_B=20\\ \\mu\\text{A}$。$I_C$ 和 $I_E$ 分别是多少？',
        en: 'An NPN transistor in the active region has $β=100$ and $I_B=20\\ \\mu\\text{A}$. What are $I_C$ and $I_E$?',
        ja: '増幅領域にある NPN トランジスタで $β=100$、$I_B=20\\ \\mu\\text{A}$ のとき、$I_C$ と $I_E$ はいくら？',
        ko: '활성 영역의 NPN 트랜지스터에서 $β=100$, $I_B=20\\ \\mu\\text{A}$일 때 $I_C$와 $I_E$는 각각 얼마일까요?',
      },
      options: {
        zh: ['$I_C=2$ mA，$I_E=1.98$ mA', '$I_C=2.02$ mA，$I_E=2$ mA', '$I_C=0.2$ mA，$I_E=0.202$ mA', '$I_C=2$ mA，$I_E=2.02$ mA'],
        en: ['$I_C=2$ mA, $I_E=1.98$ mA', '$I_C=2.02$ mA, $I_E=2$ mA', '$I_C=0.2$ mA, $I_E=0.202$ mA', '$I_C=2$ mA, $I_E=2.02$ mA'],
        ja: ['$I_C=2$ mA、$I_E=1.98$ mA', '$I_C=2.02$ mA、$I_E=2$ mA', '$I_C=0.2$ mA、$I_E=0.202$ mA', '$I_C=2$ mA、$I_E=2.02$ mA'],
        ko: ['$I_C=2$ mA, $I_E=1.98$ mA', '$I_C=2.02$ mA, $I_E=2$ mA', '$I_C=0.2$ mA, $I_E=0.202$ mA', '$I_C=2$ mA, $I_E=2.02$ mA'],
      },
      answer: 3,
      explain: {
        zh: '$I_C=βI_B=100×20\\ \\mu\\text{A}=2000\\ \\mu\\text{A}=2$ mA；再由 $I_E=I_B+I_C=(1+β)I_B=101×20\\ \\mu\\text{A}=2.02$ mA。发射极电流最大，因为它是基极与集电极电流之和。$I_C=2$ mA、$I_E=1.98$ mA 把 $I_E$ 算成了 $I_C−I_B$；$I_C=2.02$ mA 错把 $(1+β)I_B$ 当成 $I_C$；0.2 mA 少乘了 10 倍。',
        en: '$I_C=βI_B=100×20\\ \\mu\\text{A}=2000\\ \\mu\\text{A}=2$ mA, and $I_E=I_B+I_C=(1+β)I_B=101×20\\ \\mu\\text{A}=2.02$ mA. The emitter current is the largest because it is the sum of base and collector currents. $I_C=2$ mA with $I_E=1.98$ mA wrongly computes $I_E=I_C−I_B$; $I_C=2.02$ mA mistakes $(1+β)I_B$ for $I_C$; 0.2 mA is off by a factor of ten.',
        ja: '$I_C=βI_B=100×20\\ \\mu\\text{A}=2000\\ \\mu\\text{A}=2$ mA、$I_E=I_B+I_C=(1+β)I_B=101×20\\ \\mu\\text{A}=2.02$ mA です。エミッタ電流はベース電流とコレクタ電流の和なので最大になります。$I_C=2$ mA・$I_E=1.98$ mA は $I_E=I_C−I_B$ と誤計算しています。$I_C=2.02$ mA は $(1+β)I_B$ を $I_C$ と取り違えています。0.2 mA は 10 倍ずれています。',
        ko: '$I_C=βI_B=100×20\\ \\mu\\text{A}=2000\\ \\mu\\text{A}=2$ mA이고, $I_E=I_B+I_C=(1+β)I_B=101×20\\ \\mu\\text{A}=2.02$ mA입니다. 이미터 전류는 베이스 전류와 컬렉터 전류의 합이므로 가장 큽니다. $I_C=2$ mA, $I_E=1.98$ mA는 $I_E=I_C−I_B$로 잘못 계산한 것이고, $I_C=2.02$ mA는 $(1+β)I_B$를 $I_C$로 착각한 것입니다. 0.2 mA는 10배 어긋났습니다.',
      },
    },
    {
      question: {
        zh: 'BJT 静态发射极电流 $I_{EQ}=1$ mA，$β=100$，$r_{bb′}=200\\ \\Omega$，$V_T=26$ mV，则小信号输入电阻 $r_{be}$ 约为？',
        en: 'A BJT is biased at $I_{EQ}=1$ mA with $β=100$, $r_{bb′}=200\\ \\Omega$ and $V_T=26$ mV. Its small-signal input resistance $r_{be}$ is about:',
        ja: 'BJT の静的エミッタ電流 $I_{EQ}=1$ mA、$β=100$、$r_{bb′}=200\\ \\Omega$、$V_T=26$ mV のとき、小信号入力抵抗 $r_{be}$ はおよそ？',
        ko: 'BJT의 정지 이미터 전류 $I_{EQ}=1$ mA, $β=100$, $r_{bb′}=200\\ \\Omega$, $V_T=26$ mV일 때 소신호 입력 저항 $r_{be}$는 약 얼마일까요?',
      },
      options: {
        zh: ['2.83 kΩ', '200 Ω', '260 Ω', '1.01 kΩ'],
        en: ['2.83 kΩ', '200 Ω', '260 Ω', '1.01 kΩ'],
        ja: ['2.83 kΩ', '200 Ω', '260 Ω', '1.01 kΩ'],
        ko: ['2.83 kΩ', '200 Ω', '260 Ω', '1.01 kΩ'],
      },
      answer: 0,
      explain: {
        zh: '$r_{be}=r_{bb′}+(1+β)26\\ \\text{mV}/I_{EQ}=200+(1+100)×26\\ \\text{mV}/1\\ \\text{mA}=200+2626≈2826\\ \\Omega≈2.83$ kΩ。200 Ω 只算了基区体电阻 $r_{bb′}$；260 Ω 漏掉了 $(1+β)$ 因子和 $r_{bb′}$；1.01 kΩ 相当于把 26 mV 误当成 10 mV（$101×10\\ \\text{mV}/1\\ \\text{mA}=1.01$ kΩ）。',
        en: '$r_{be}=r_{bb′}+(1+β)26\\ \\text{mV}/I_{EQ}=200+(1+100)×26\\ \\text{mV}/1\\ \\text{mA}=200+2626≈2826\\ \\Omega≈2.83$ kΩ. 200 Ω includes only the base spreading resistance $r_{bb′}$; 260 Ω drops the $(1+β)$ factor and $r_{bb′}$; 1.01 kΩ corresponds to mistaking 26 mV for 10 mV ($101×10\\ \\text{mV}/1\\ \\text{mA}=1.01$ kΩ).',
        ja: '$r_{be}=r_{bb′}+(1+β)26\\ \\text{mV}/I_{EQ}=200+(1+100)×26\\ \\text{mV}/1\\ \\text{mA}=200+2626≈2826\\ \\Omega≈2.83$ kΩ です。200 Ω はベース体抵抗 $r_{bb′}$ だけ、260 Ω は $(1+β)$ 因子と $r_{bb′}$ を落とした値、1.01 kΩ は 26 mV を 10 mV と取り違えた場合（$101×10\\ \\text{mV}/1\\ \\text{mA}=1.01$ kΩ）です。',
        ko: '$r_{be}=r_{bb′}+(1+β)26\\ \\text{mV}/I_{EQ}=200+(1+100)×26\\ \\text{mV}/1\\ \\text{mA}=200+2626≈2826\\ \\Omega≈2.83$ kΩ입니다. 200 Ω은 베이스 체저항 $r_{bb′}$만 계산한 값, 260 Ω은 $(1+β)$ 인자와 $r_{bb′}$를 빠뜨린 값, 1.01 kΩ은 26 mV를 10 mV로 잘못 넣은 값($101×10\\ \\text{mV}/1\\ \\text{mA}=1.01$ kΩ)입니다.',
      },
    },
  ],
  related: ['diode', 'mosfet', 'jfet', 'current-source', 'opamp'],
  lab: { engine: 'bjt' },
  model3d: { kind: 'to92', label: 'S8050', bodyColor: '#1b1e24', accent: '#ee5b2b', pins: 3 },
  sources: [
    '模拟电子技术 · 第5章 双极结型三极管及其放大电路 · 5.1 BJT',
    '模拟电子技术 · 第5章 5.3–5.4 BJT 放大电路分析方法与静态工作点稳定',
    '模拟电子技术 · 第5章 5.5 共集电极放大电路和共基极放大电路',
    '核心讲义 · 模电 一、1.3 BJT 与 MOSFET：工作区、方程与识别',
    '核心讲义 · 模电 二、2.2 共射放大电路与 H 参数小信号模型',
  ],
};

export default bjt;
