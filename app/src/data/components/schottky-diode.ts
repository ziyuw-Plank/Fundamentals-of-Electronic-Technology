import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'schottky-diode',
  course: 'analog',
  category: 'diode',
  chapter: 'analog-3',
  order: 47,
  level: 'core',
  name: { zh: '肖特基二极管', en: 'Schottky Diode', ja: 'ショットキーダイオード', ko: '쇼트키 다이오드' },
  alias: { zh: '肖特基势垒二极管 / SBD / 热载流子二极管', en: 'Schottky barrier diode / SBD / hot-carrier diode', ja: 'ショットキーバリアダイオード / SBD', ko: '쇼트키 장벽 다이오드 / SBD' },
  symbol: 'schottky',
  tagline: {
    zh: '金属与半导体接触形成的二极管：正向压降只有约 0.2–0.4 V，而且没有少子存储，开关速度极快。',
    en: 'A metal–semiconductor diode with only about 0.2–0.4 V forward drop and no minority-carrier storage, so it switches extremely fast.',
    ja: '金属と半導体の接合でできたダイオード。順方向電圧は約 0.2〜0.4 V と低く、少数キャリアの蓄積がないのでスイッチングが非常に高速です。',
    ko: '금속과 반도체 접합으로 만든 다이오드입니다. 순방향 전압이 약 0.2~0.4 V로 낮고 소수 캐리어 저장이 없어 스위칭이 매우 빠릅니다.',
  },
  analogy: {
    zh: '普通硅 PN 结二极管像一道需要“0.7 V 力气”才能推开的单向弹簧门；肖特基二极管则像一道更轻的闸门，只要约 0.3 V 就能推开，而且关闸时几乎没有惯性，所以能跟得很高频。代价是反向时它更容易漏一点电流，耐压也较低。',
    en: 'An ordinary silicon PN diode is a one-way spring gate that needs about 0.7 V of push to open; a Schottky diode is a lighter gate that opens at roughly 0.3 V and closes with almost no inertia, so it can follow very high frequencies. The price is more reverse leakage and a lower reverse voltage rating.',
    ja: '普通のシリコン PN ダイオードは開けるのに約 0.7 V の力が要る一方通行のスプリングゲートです。ショットキーダイオードは約 0.3 V で開く軽いゲートで、閉じるときの慣性もほとんどないため、非常に高い周波数に追従できます。代わりに逆方向の漏れ電流が多く、逆耐圧も低めです。',
    ko: '일반 실리콘 PN 다이오드는 여는 데 약 0.7 V의 힘이 필요한 일방통행 스프링 문이고, 쇼트키 다이오드는 약 0.3 V면 열리는 가벼운 문이며 닫을 때 관성도 거의 없어 매우 높은 주파수를 따라갑니다. 대신 역방향 누설 전류가 더 크고 역내압은 낮습니다.',
  },
  overview: {
    zh: '肖特基二极管（SBD）不是 PN 结，而是金属（如铂、钨、钼或硅化物）与轻掺杂 N 型半导体形成的金属–半导体结。它有两个突出特点：一是正向导通压降 $V_F$ 低，小电流时约 0.2–0.3 V，大电流时约 0.4–0.6 V，比硅 PN 结的 0.7 V 低很多；二是属于多数载流子器件，正向导通时没有少子注入和存储，因此反向恢复时间极短（可到 ns 甚至 ps 级），适合高频开关。缺点是反向饱和电流大（漏电大）、反向击穿电压较低（常见 20–100 V，低压型可低于 20 V），且结电容和串联电阻会影响高频性能。典型应用：开关电源低压大电流输出整流、续流二极管、高频检波、数字电路中的肖特基钳位（如 74LS 系列内部的肖特基钳位晶体管）、防反接保护。',
    en: 'A Schottky diode (SBD) is not a PN junction: it is a metal–semiconductor junction between a metal (platinum, tungsten, molybdenum or a silicide) and a lightly doped N-type semiconductor. It has two standout traits. First, its forward drop $V_F$ is low — about 0.2–0.3 V at small currents and 0.4–0.6 V at large currents, well below the 0.7 V of a silicon PN junction. Second, it is a majority-carrier device: no minority carriers are injected and stored in forward conduction, so reverse recovery is extremely short (nanoseconds down to picoseconds), ideal for high-frequency switching. The drawbacks are a large reverse saturation current (high leakage), a comparatively low reverse breakdown voltage (commonly 20–100 V, low-voltage types below 20 V), and junction capacitance and series resistance that limit RF performance. Typical uses: low-voltage high-current output rectification in switching supplies, freewheeling diodes, RF detection, Schottky clamping in digital ICs (e.g., the Schottky-clamped transistors in 74LS logic) and reverse-polarity protection.',
    ja: 'ショットキーダイオード（SBD）は PN 接合ではなく、金属（白金、タングステン、モリブデン、シリサイドなど）と低濃度 N 形半導体による金属–半導体接合です。特徴は 2 つ。第 1 に順方向電圧 $V_F$ が低く、小電流で約 0.2〜0.3 V、大電流でも約 0.4〜0.6 V と、シリコン PN 接合の 0.7 V よりずっと小さいこと。第 2 に多数キャリア素子であり、順方向導通時に少数キャリアの注入・蓄積がないため、逆回復時間が極めて短く（ns〜ps 級）、高周波スイッチングに適します。欠点は逆方向飽和電流が大きく（漏れ電流が大きい）、逆降伏電圧が比較的低い（一般に 20〜100 V、低圧品は 20 V 未満）こと、接合容量と直列抵抗が高周波特性を制限することです。主な用途はスイッチング電源の低電圧大電流出力整流、還流ダイオード、高周波検波、ディジタル回路のショットキークランプ（74LS シリーズ内部のショットキークランプトランジスタなど）、逆接続保護です。',
    ko: '쇼트키 다이오드(SBD)는 PN 접합이 아니라 금속(백금, 텅스텐, 몰리브덴, 실리사이드 등)과 저농도 N형 반도체가 만든 금속–반도체 접합입니다. 두 가지 특징이 두드러집니다. 첫째, 순방향 전압 $V_F$가 낮아 작은 전류에서 약 0.2~0.3 V, 큰 전류에서도 약 0.4~0.6 V로 실리콘 PN 접합의 0.7 V보다 훨씬 낮습니다. 둘째, 다수 캐리어 소자여서 순방향 도통 시 소수 캐리어의 주입과 저장이 없어 역회복 시간이 극히 짧고(ns~ps급) 고주파 스위칭에 적합합니다. 단점은 역방향 포화 전류가 커서 누설이 크고, 역항복 전압이 비교적 낮으며(보통 20~100 V, 저전압형은 20 V 미만), 접합 커패시턴스와 직렬 저항이 고주파 성능을 제한한다는 점입니다. 대표 용도는 스위칭 전원의 저전압 대전류 출력 정류, 환류 다이오드, 고주파 검파, 디지털 회로의 쇼트키 클램핑(74LS 계열 내부의 쇼트키 클램프 트랜지스터 등), 역극성 보호입니다.',
  },
  principle: [
    {
      title: { zh: '① 金属–半导体结为什么能单向导电', en: '① Why a metal–semiconductor junction conducts one way', ja: '① 金属–半導体接合が一方向にだけ導通する理由', ko: '① 금속–반도체 접합이 한 방향으로만 도통하는 이유' },
      text: {
        zh: '把金属和 N 型半导体紧密接触时，电子从功函数较小的 N 区向金属扩散，在界面附近留下带正电的施主离子，形成耗尽层和由 N 区指向金属的内建电场（肖特基势垒）。对 N 型半导体加正电压（金属接负、N 区接正）时，势垒降低，电子容易从半导体越过势垒进入金属，正向导通；反接时势垒升高，电子难以越过，反向只有很小的漏电流。由于电流主要由半导体中的多数载流子——电子——越过势垒形成，所以它被称为多数载流子（热载流子）器件，不存在 PN 结正偏时大量少子注入和存储的现象。',
        en: 'When a metal touches an N-type semiconductor, electrons diffuse from the lower-work-function N side into the metal, leaving behind positive donor ions near the interface. This creates a depletion layer and a built-in field pointing from the N side toward the metal — the Schottky barrier. Applying a positive voltage to the N side (metal negative, N positive) lowers the barrier, so electrons easily cross from semiconductor to metal and the diode conducts. Reversing the voltage raises the barrier, so few electrons cross and only a small leakage current flows. Because the current is carried mainly by majority carriers (electrons) crossing the barrier, it is called a majority-carrier (hot-carrier) device: there is no large minority-carrier injection and storage as in a forward-biased PN junction.',
        ja: '金属と N 形半導体を密着させると、仕事関数の小さい N 側から電子が金属へ拡散し、界面付近に正のドナーイオンが残ります。これが空乏層と、N 側から金属を向く内部電界（ショットキー障壁）を作ります。N 形半導体に正電圧を加える（金属を負、N 側を正）と障壁が下がり、電子は半導体から金属へ越えやすくなって順方向導通します。逆に電圧をかけると障壁が上がり、電子は越えにくく、逆方向には小さな漏れ電流しか流れません。電流は主に半導体の多数キャリアである電子が障壁を越えて運ぶため、多数キャリア（ホットキャリア）素子と呼ばれ、PN 接合の順バイアスで起こるような少数キャリアの大量注入・蓄積がありません。',
        ko: '금속과 N형 반도체를 밀착시키면 일함수가 작은 N쪽에서 금속으로 전자가 확산되어 경계 근처에 양으로 대전된 도너 이온이 남습니다. 이것이 공핍층과 N쪽에서 금속을 향하는 내장 전계(쇼트키 장벽)를 만듭니다. N형 반도체에 양전압을 걸면(금속 음, N쪽 양) 장벽이 낮아져 전자가 반도체에서 금속으로 쉽게 넘어가 순방향 도통합니다. 반대로 전압을 걸면 장벽이 높아져 전자가 넘기 어렵고 역방향으로는 작은 누설 전류만 흐릅니다. 전류가 주로 반도체의 다수 캐리어인 전자가 장벽을 넘어 운반하므로 다수 캐리어(열전자) 소자라 하며, PN 접합 순방향에서 일어나는 소수 캐리어의 대량 주입·저장이 없습니다.',
      },
    },
    {
      title: { zh: '② 正向特性：为什么压降只有 0.2–0.4 V', en: '② Forward behavior: why the drop is only 0.2–0.4 V', ja: '② 順方向特性：なぜ 0.2〜0.4 V で済むのか', ko: '② 순방향 특성: 전압 강하가 0.2~0.4 V에 불과한 이유' },
      text: {
        zh: '二极管的正向电流都可写成 $i_F=I_S(e^{v_F/(nV_T)}-1)$。肖特基二极管的饱和电流 $I_S$ 比硅 PN 结大好几个数量级（典型可达 µA–mA 级），理想因子 $n$ 也更接近 1（约 1.05–1.2），所以同样电流下所需的正向电压 $v_F=nV_T\\ln(i_F/I_S+1)$ 明显更低。工程上常用折线模型近似：硅肖特基管在 0.2–0.4 V 左右“开启”，导通后 $v_F\\approx V_{F0}+r_d i_F$，$r_d$ 包括体电阻和串联电阻；电流很大时 $r_d$ 上的压降变得显著，所以数据手册的 $V_F$ 会随测试电流增大而升高。',
        en: 'Every diode follows $i_F=I_S(e^{v_F/(nV_T)}-1)$. A Schottky diode has a saturation current $I_S$ several orders of magnitude larger than a silicon PN junction (often µA to mA) and an ideality factor $n$ closer to 1 (about 1.05–1.2), so for the same current the required forward voltage $v_F=nV_T\\ln(i_F/I_S+1)$ is clearly lower. A piecewise-linear model is handy in design: a silicon Schottky “turns on” around 0.2–0.4 V, after which $v_F\\approx V_{F0}+r_d i_F$, where $r_d$ includes bulk and series resistance. At large currents the drop across $r_d$ becomes significant, which is why datasheet $V_F$ rises with test current.',
        ja: 'ダイオードの順方向電流は $i_F=I_S(e^{v_F/(nV_T)}-1)$ と書けます。ショットキーダイオードの飽和電流 $I_S$ はシリコン PN 接合より数桁大きく（µA〜mA 級も珍しくない）、理想因子 $n$ も 1 に近い（約 1.05〜1.2）ため、同じ電流に対する順方向電圧 $v_F=nV_T\\ln(i_F/I_S+1)$ は明らかに低くなります。設計では折れ線近似が便利で、シリコンショットキーは 0.2〜0.4 V 付近でオンし、その後 $v_F\\approx V_{F0}+r_d i_F$ となります。$r_d$ はバルク抵抗と直列抵抗を含み、大電流ではこの電圧降下が無視できなくなるため、データシートの $V_F$ は測定電流とともに大きくなります。',
        ko: '모든 다이오드는 $i_F=I_S(e^{v_F/(nV_T)}-1)$를 따릅니다. 쇼트키 다이오드는 포화 전류 $I_S$가 실리콘 PN 접합보다 수 자릿수 크고(흔히 µA~mA급) 이상 계수 $n$도 1에 가까워(약 1.05~1.2) 같은 전류에서 필요한 순방향 전압 $v_F=nV_T\\ln(i_F/I_S+1)$이 확실히 낮습니다. 설계에는 구간 선형 모델이 편리합니다. 실리콘 쇼트키는 약 0.2~0.4 V에서 켜지고 이후 $v_F\\approx V_{F0}+r_d i_F$가 되며, $r_d$는 벌크 저항과 직렬 저항을 포함합니다. 큰 전류에서는 $r_d$의 전압 강하가 커지므로 데이터시트의 $V_F$는 측정 전류가 커질수록 높아집니다.',
      },
    },
    {
      title: { zh: '③ 反向漏电与耐压的代价', en: '③ The price: reverse leakage and lower voltage rating', ja: '③ 代償：逆方向漏れ電流と低い耐圧', ko: '③ 대가: 역방향 누설과 낮은 내압' },
      text: {
        zh: '肖特基结的反向饱和电流 $I_S$ 大，所以反向漏电流比硅 PN 结大得多，并且对温度非常敏感——温度每升高约 10 °C，反向漏电流可能近似翻倍，高温下损耗和热失控风险需要校核。此外，金属–半导体结的击穿电压通常低于同等级 PN 结，常见低压肖特基额定反向电压为 20–100 V（碳化硅肖特基可达 600 V 以上）。因此不能在所有场合都拿肖特基替换普通硅整流管：高压整流仍以硅 PN 结或 SiC 肖特基为主，低压大电流、高频场合才是硅肖特基的强项。',
        en: 'Because a Schottky junction has a large reverse saturation current $I_S$, its reverse leakage is much larger than that of a silicon PN junction and is very temperature-sensitive — the leakage may roughly double for every 10 °C rise, so high-temperature loss and thermal-runaway risk must be checked. Its breakdown voltage is also usually lower than that of a comparable PN junction; common low-voltage Schottky ratings are 20–100 V (silicon-carbide Schottkys reach 600 V and above). So a Schottky is not a universal drop-in replacement for every silicon rectifier: high-voltage rectification still favors silicon PN or SiC Schottky parts, while low-voltage, high-current, high-frequency applications are where silicon Schottkys shine.',
        ja: 'ショットキー接合は逆方向飽和電流 $I_S$ が大きいため、逆方向漏れ電流はシリコン PN 接合よりはるかに大きく、温度にも非常に敏感です。温度が約 10 °C 上がるごとに漏れ電流がほぼ倍増することもあり、高温での損失や熱暴走のリスクを確認する必要があります。また金属–半導体接合の降伏電圧は同程度の PN 接合より低く、一般的な低圧ショットキーの逆耐圧は 20〜100 V です（炭化ケイ素ショットキーでは 600 V 以上もあります）。したがって、すべての用途で普通のシリコン整流管をショットキーに置き換えられるわけではありません。高圧整流にはシリコン PN 接合や SiC ショットキーが向き、低圧・大電流・高周波がシリコンショットキーの得意分野です。',
        ko: '쇼트키 접합은 역방향 포화 전류 $I_S$가 커서 역방향 누설이 실리콘 PN 접합보다 훨씬 크고 온도에도 매우 민감합니다. 온도가 약 10 °C 오를 때마다 누설이 거의 두 배가 될 수 있어 고온 손실과 열폭주 위험을 확인해야 합니다. 또한 금속–반도체 접합의 항복 전압은 비슷한 PN 접합보다 낮아 일반 저전압 쇼트키의 역내압은 20~100 V입니다(탄화규소 쇼트키는 600 V 이상도 있음). 따라서 모든 곳에서 일반 실리콘 정류기를 쇼트키로 바꿀 수는 없습니다. 고전압 정류에는 실리콘 PN이나 SiC 쇼트키가 적합하고, 저전압·대전류·고주파가 실리콘 쇼트키의 강점입니다.',
      },
    },
    {
      title: { zh: '④ 和普通 PN 结二极管怎么选', en: '④ Choosing between a Schottky and an ordinary PN diode', ja: '④ 普通の PN ダイオードとの使い分け', ko: '④ 일반 PN 다이오드와의 선택 기준' },
      text: {
        zh: '看三个关键点：第一看正向压降和效率——低压大电流输出（如 5 V、3.3 V 开关电源次级）用肖特基可显著降低导通损耗；第二看工作频率——高频开关、续流、检波需要肖特基的快速反向恢复，而 50/60 Hz 工频整流用普通硅整流管（如 1N4007）成本更低、耐压更高；第三看反向电压和漏电——高压或高温、低漏电要求高的场合要谨慎，选耐压足够的型号并核算高温漏电损耗。数字电路中，肖特基二极管还常并在输入端做钳位，防止传输线振铃把输入拉到负电压过多（肖特基的正向压降低，钳位更“紧”）。',
        en: 'Check three things. First, forward drop and efficiency: for low-voltage high-current outputs (say 5 V or 3.3 V SMPS secondaries) a Schottky significantly cuts conduction loss. Second, operating frequency: high-frequency switching, freewheeling and detection need the Schottky’s fast reverse recovery, whereas 50/60 Hz mains rectification is better served by ordinary silicon rectifiers (such as the 1N4007) with lower cost and higher voltage ratings. Third, reverse voltage and leakage: in high-voltage, high-temperature or low-leakage situations choose a part with enough voltage rating and account for high-temperature leakage loss. In digital circuits a Schottky is often placed across an input as a clamp so that transmission-line ringing cannot pull the input too far negative — its low forward drop makes the clamp tighter.',
        ja: 'ポイントは 3 つです。第 1 に順方向電圧と効率。低電圧大電流の出力（5 V や 3.3 V のスイッチング電源二次側など）ではショットキーが導通損失を大きく減らします。第 2 に動作周波数。高周波スイッチング、還流、検波にはショットキーの速い逆回復が必要ですが、50/60 Hz の商用周波数整流には 1N4007 のような普通のシリコン整流管の方が安価で耐圧も高く適しています。第 3 に逆電圧と漏れ電流。高電圧・高温・低漏れが求められる場面では十分な耐圧の型番を選び、高温での漏れ損失を見積もります。ディジタル回路では入力にクランプ用のショットキーダイオードを入れ、伝送線のリンギングで入力が大きく負に振れないようにすることもよくあります。順方向電圧が低いのでクランプがより効果的です。',
        ko: '세 가지를 봅니다. 첫째, 순방향 전압과 효율입니다. 저전압 대전류 출력(5 V, 3.3 V 스위칭 전원 2차측 등)에서는 쇼트키가 도통 손실을 크게 줄입니다. 둘째, 동작 주파수입니다. 고주파 스위칭, 환류, 검파에는 쇼트키의 빠른 역회복이 필요하지만 50/60 Hz 상용 주파수 정류에는 1N4007 같은 일반 실리콘 정류기가 더 저렴하고 내압도 높아 적합합니다. 셋째, 역전압과 누설입니다. 고전압·고온·저누설이 요구되는 곳에서는 내압이 충분한 모델을 고르고 고온 누설 손실을 계산해야 합니다. 디지털 회로에서는 입력에 쇼트키를 클램프로 달아 전송선 링잉이 입력을 너무 음으로 끌지 못하게 하기도 합니다. 순방향 전압이 낮아 클램프가 더 효과적입니다.',
      },
    },
  ],
  pins: [
    { name: 'A', role: { zh: '阳极（金属侧）：正偏时接高电位，电流从阳极流向阴极；正向压降约 0.2–0.4 V。', en: 'Anode (metal side): connect to the higher potential in forward bias; current flows from anode to cathode with about 0.2–0.4 V drop.', ja: 'アノード（金属側）：順バイアスでは高電位側に接続し、電流はアノードからカソードへ流れます。順方向電圧は約 0.2〜0.4 V です。', ko: '애노드(금속 측): 순방향에서 높은 전위에 연결하며 전류는 애노드에서 캐소드로 흐르고 순방향 전압은 약 0.2~0.4 V입니다.' } },
    { name: 'K', role: { zh: '阴极（N 型半导体侧，符号带 S 形弯折横杠）：反偏时接高电位，只有较小漏电流；耐压通常低于同等级 PN 结。', en: 'Cathode (N-type side, S-shaped bar in the symbol): connect to the higher potential in reverse bias; only small leakage flows, and the voltage rating is usually lower than a comparable PN junction.', ja: 'カソード（N 形半導体側、記号では S 字に曲がった横棒）：逆バイアスでは高電位側に接続し、小さな漏れ電流だけが流れます。耐圧は同程度の PN 接合より低めです。', ko: '캐소드(N형 반도체 측, 기호에서는 S자로 굽은 막대): 역바이어스에서 높은 전위에 연결하며 작은 누설 전류만 흐릅니다. 내압은 비슷한 PN 접합보다 보통 낮습니다.' } },
  ],
  specs: [
    { label: { zh: '正向压降 V_F', en: 'Forward drop V_F', ja: '順方向電圧 V_F', ko: '순방향 전압 V_F' }, value: { zh: '小电流约 0.2–0.3 V；额定电流下约 0.4–0.6 V', en: 'About 0.2–0.3 V at low current; 0.4–0.6 V at rated current', ja: '小電流で約 0.2〜0.3 V、定格電流で約 0.4〜0.6 V', ko: '소전류 약 0.2~0.3 V, 정격 전류 약 0.4~0.6 V' } },
    { label: { zh: '反向耐压 V_RRM', en: 'Reverse voltage V_RRM', ja: '逆耐圧 V_RRM', ko: '역내압 V_RRM' }, value: { zh: '低压肖特基常见 20–100 V；SiC 肖特基可达 600 V 以上', en: 'Low-voltage Schottkys commonly 20–100 V; SiC Schottkys reach 600 V+', ja: '低圧ショットキーは一般に 20〜100 V、SiC ショットキーは 600 V 以上も', ko: '저전압 쇼트키 보통 20~100 V, SiC 쇼트키는 600 V 이상도 가능' } },
    { label: { zh: '反向恢复时间 t_rr', en: 'Reverse recovery t_rr', ja: '逆回復時間 t_rr', ko: '역회복 시간 t_rr' }, value: { zh: '多数载流子器件，几乎无少子存储，可到 ns 级甚至更小', en: 'Majority-carrier device with virtually no stored minority charge; nanoseconds or less', ja: '多数キャリア素子で少数キャリア蓄積がほとんどなく、ns 級以下', ko: '다수 캐리어 소자로 소수 캐리어 저장이 거의 없어 ns급 이하' } },
    { label: { zh: '反向漏电流 I_R', en: 'Reverse leakage I_R', ja: '逆方向漏れ電流 I_R', ko: '역방향 누설 전류 I_R' }, value: { zh: '比硅 PN 结大，随温度显著上升（约每 10 °C 翻倍）', en: 'Larger than a silicon PN junction and strongly temperature-dependent (roughly doubles per 10 °C)', ja: 'シリコン PN 接合より大きく、温度上昇で顕著に増加（約 10 °C で倍増）', ko: '실리콘 PN 접합보다 크고 온도에 따라 크게 증가(약 10 °C마다 두 배)' } },
  ],
  formulas: [
    { title: { zh: '肖特基正向伏安特性', en: 'Schottky forward I–V relation', ja: 'ショットキーの順方向 V–I 特性', ko: '쇼트키 순방향 I–V 특성' }, tex: String.raw`i_F=I_S\left(e^{\frac{v_F}{nV_T}}-1\right)`, note: { zh: '$I_S$ 比硅 PN 结大几个数量级、$n\\approx1.05\\text{–}1.2$，所以同样电流下 $v_F$ 只有约 0.2–0.4 V。', en: '$I_S$ is orders of magnitude larger than for a silicon PN junction and $n\\approx1.05\\text{–}1.2$, so $v_F$ is only about 0.2–0.4 V at the same current.', ja: '$I_S$ はシリコン PN 接合より数桁大きく、$n\\approx1.05\\text{–}1.2$ なので、同じ電流で $v_F$ は約 0.2〜0.4 V で済みます。', ko: '$I_S$가 실리콘 PN 접합보다 수 자릿수 크고 $n\\approx1.05\\text{–}1.2$이므로 같은 전류에서 $v_F$가 약 0.2~0.4 V에 불과합니다.' } },
    { title: { zh: '导通损耗比较', en: 'Conduction loss comparison', ja: '導通損失の比較', ko: '도통 손실 비교' }, tex: String.raw`P_F\approx V_{F0} I_F + r_d I_F^2`, note: { zh: '低压大电流时，肖特基的低开启压降 $V_{F0}$ 能显著降低损耗；但大电流下 $r_d$ 项不可忽略。', en: 'At low voltage and high current, a Schottky’s low turn-on drop $V_{F0}$ cuts loss markedly; at very high current the $r_d$ term becomes important.', ja: '低電圧大電流では低いターンオン電圧 $V_{F0}$ が損失を大きく減らしますが、大電流では $r_d$ の項が無視できません。', ko: '저전압 대전류에서 낮은 턴온 전압 $V_{F0}$가 손실을 크게 줄이지만, 아주 큰 전류에서는 $r_d$ 항을 무시할 수 없습니다.' } },
    { title: { zh: '漏电流的温度敏感性', en: 'Temperature sensitivity of leakage', ja: '漏れ電流の温度依存性', ko: '누설 전류의 온도 의존성' }, tex: String.raw`I_R(T+10^\circ\mathrm{C})\approx 2\,I_R(T)`, note: { zh: '高温下漏电损耗上升，需核算热稳定；高压场合要留足耐压余量。', en: 'Leakage loss rises at high temperature, so check thermal stability and leave margin in the reverse voltage rating.', ja: '高温では漏れ損失が増えるため熱安定性を確認し、逆電圧定格に余裕を持たせます。', ko: '고온에서 누설 손실이 커지므로 열 안정성을 확인하고 역전압 정격에 여유를 두어야 합니다.' } },
  ],
  applications: [
    { title: { zh: '开关电源低压输出整流', en: 'Low-voltage output rectification in SMPS', ja: 'スイッチング電源の低電圧出力整流', ko: '스위칭 전원 저전압 출력 정류' }, text: { zh: '5 V、3.3 V 等低压大电流输出若用普通硅整流管，0.7 V 压降会带来很大损耗；肖特基的 0.3–0.5 V 压降和高频能力可显著提高效率。', en: 'On 5 V or 3.3 V high-current outputs, a 0.7 V silicon rectifier wastes a lot of power; a Schottky’s 0.3–0.5 V drop and fast switching raise efficiency considerably.', ja: '5 V や 3.3 V の低電圧大電流出力で普通のシリコン整流管を使うと 0.7 V の電圧降下で損失が大きくなりますが、ショットキーの 0.3〜0.5 V の低さと高速性で効率を大きく高められます。', ko: '5 V, 3.3 V 같은 저전압 대전류 출력에 일반 실리콘 정류기를 쓰면 0.7 V 강하로 손실이 큽니다. 쇼트키의 0.3~0.5 V 강하와 고속성으로 효율을 크게 높일 수 있습니다.' } },
    { title: { zh: '续流与钳位保护', en: 'Freewheeling and clamping', ja: '還流とクランプ保護', ko: '환류와 클램핑 보호' }, text: { zh: '在继电器、电机等感性负载两端反并肖特基作续流二极管，快速导通吸收关断反峰；数字输入/传输线用肖特基钳位，限制过冲和下冲。', en: 'A Schottky placed anti-parallel across a relay coil or motor freewheels inductive current and clamps the turn-off spike; on digital inputs and signal lines it clamps overshoot and undershoot.', ja: 'リレーやモータなどの誘導負荷に逆並列にショットキーを入れると、還流電流を流して遮断時のサージを吸収します。ディジタル入力や信号線ではオーバーシュート・アンダーシュートをクランプします。', ko: '릴레이나 모터 같은 유도성 부하에 쇼트키를 역병렬로 달면 환류 전류를 흘려 차단 시 서지를 흡수합니다. 디지털 입력과 신호선에서는 오버슈트와 언더슈트를 클램핑합니다.' } },
    { title: { zh: '高频检波与 RF 电路', en: 'RF detection and high-frequency circuits', ja: '高周波検波と RF 回路', ko: '고주파 검파와 RF 회로' }, text: { zh: '低势垒肖特基二极管结电容小、开启电压低，常用于射频包络检波、混频和高速采样保持电路中的开关。', en: 'Low-barrier Schottky diodes combine small junction capacitance with a low turn-on voltage, making them popular in RF envelope detectors, mixers and high-speed sample-and-hold switches.', ja: '低障壁ショットキーは接合容量が小さくオン電圧も低いため、RF の包絡線検波、ミキサ、高速サンプルホールドのスイッチに使われます。', ko: '저장벽 쇼트키는 접합 커패시턴스가 작고 턴온 전압이 낮아 RF 포락선 검파, 믹서, 고속 샘플 앤 홀드 스위치에 쓰입니다.' } },
  ],
  pitfalls: [
    { title: { zh: '不看耐压和漏电就替换普通整流管', en: 'Swapping in a Schottky without checking voltage and leakage', ja: '耐圧と漏れを確認せず普通の整流管と置き換える', ko: '내압과 누설을 확인하지 않고 일반 정류기와 바꿔 끼운다' }, text: { zh: '肖特基反向耐压较低、反向漏电较大且随温度急增。高压或高温场合直接替换可能击穿或热失控；要按实际反向电压留 1.5–2 倍余量并核算高温损耗。', en: 'Schottkys have lower reverse ratings and much larger leakage that grows quickly with temperature. A direct swap in a high-voltage or hot spot can cause breakdown or thermal runaway; leave 1.5–2× voltage margin and calculate hot leakage loss.', ja: 'ショットキーは逆耐圧が低く漏れ電流も大きく、温度で急増します。高圧や高温の場所でそのまま置き換えると破壊や熱暴走のおそれがあります。実逆電圧の 1.5〜2 倍の余裕を取り、高温漏れ損失を見積もります。', ko: '쇼트키는 역내압이 낮고 누설이 크며 온도에 따라 급증합니다. 고전압이나 고온에서 그대로 바꿔 끼우면 항복이나 열폭주 위험이 있으므로 실제 역전압의 1.5~2배 여유를 두고 고온 누설 손실을 계산하세요.' } },
    { title: { zh: '把 0.2 V 当成所有电流下的固定压降', en: 'Treating 0.2 V as a fixed drop at every current', ja: '0.2 V をどの電流でも一定の電圧降下と考える', ko: '0.2 V를 모든 전류에서 고정 전압 강하로 본다' }, text: { zh: '0.2–0.3 V 只是小电流典型值；大电流时体电阻和串联电阻上的压降使 $V_F$ 升到 0.5 V 以上。损耗计算要按实际工作电流查数据手册的 $V_F$ 曲线。', en: '0.2–0.3 V is only a small-current typical value; at high current the bulk and series resistance push $V_F$ above 0.5 V. Use the datasheet $V_F$ curve at the real operating current for loss estimates.', ja: '0.2〜0.3 V は小電流での代表値にすぎません。大電流ではバルク抵抗と直列抵抗のため $V_F$ は 0.5 V 以上になります。損失計算には実動作電流でのデータシートの $V_F$ 曲線を使ってください。', ko: '0.2~0.3 V는 소전류에서의 대표값일 뿐입니다. 큰 전류에서는 벌크 저항과 직렬 저항 때문에 $V_F$가 0.5 V 이상으로 올라갑니다. 손실 계산에는 실제 동작 전류에서의 데이터시트 $V_F$ 곡선을 사용하세요.' } },
    { title: { zh: '把肖特基符号和稳压管/普通二极管画混', en: 'Confusing the Schottky symbol with a Zener or ordinary diode', ja: 'ショットキー記号をツェナーや普通のダイオードと混同する', ko: '쇼트키 기호를 제너나 일반 다이오드와 혼동한다' }, text: { zh: '肖特基的阴极横杠两端带有“S”形弯折；稳压管是阴极杠一端斜折（Z 形）。两者都不是普通二极管的直杠。', en: 'The Schottky cathode bar has S-shaped hooks at both ends, while the Zener uses a single bent cathode bar (Z shape); neither is the straight bar of an ordinary diode.', ja: 'ショットキーのカソード横棒は両端が S 字に曲がり、ツェナーはカソード棒の片側が斜めに折れます。どちらも普通のダイオードのまっすぐな棒とは異なります。', ko: '쇼트키의 캐소드 막대는 양끝이 S자로 굽어 있고, 제너는 캐소드 막대 한쪽이 비스듬히 꺾입니다. 둘 다 일반 다이오드의 곧은 막대와 다릅니다.' } },
  ],
  examTips: {
    zh: [
      '肖特基二极管 = 金属–半导体结，多数载流子导电，没有少子存储 → 正向压降低（约 0.2–0.4 V）、反向恢复极快。',
      '缺点是反向漏电流大、耐压较低；高温漏电会显著增加，不能盲目替代普通硅整流管。',
      '典型应用：低压大电流整流、续流二极管、高频检波、肖特基钳位。',
    ],
    en: [
      'Schottky = metal–semiconductor junction, majority-carrier conduction with no minority-carrier storage → low forward drop (≈0.2–0.4 V) and extremely fast reverse recovery.',
      'Drawbacks are large reverse leakage and lower voltage ratings; leakage rises sharply with temperature, so it is not a blind replacement for every silicon rectifier.',
      'Typical uses: low-voltage high-current rectification, freewheeling, RF detection, Schottky clamping.',
    ],
    ja: [
      'ショットキー＝金属–半導体接合。多数キャリア伝導で少数キャリア蓄積がなく、順方向電圧が低く（約 0.2〜0.4 V）、逆回復が非常に速い。',
      '欠点は逆方向漏れ電流が大きく耐圧が低いこと。高温で漏れが急増するため、普通のシリコン整流管をむやみに置き換えられない。',
      '主な用途：低電圧大電流整流、還流ダイオード、高周波検波、ショットキークランプ。',
    ],
    ko: [
      '쇼트키 = 금속–반도체 접합, 다수 캐리어 전도로 소수 캐리어 저장이 없어 순방향 전압이 낮고(약 0.2~0.4 V) 역회복이 매우 빠릅니다.',
      '단점은 역방향 누설이 크고 내압이 낮으며, 고온에서 누설이 급증하므로 일반 실리콘 정류기를 무작정 대체할 수 없습니다.',
      '대표 용도: 저전압 대전류 정류, 환류 다이오드, 고주파 검파, 쇼트키 클램핑.',
    ],
  },
  quiz: [
    {
      question: { zh: '与普通硅 PN 结二极管相比，肖特基二极管最突出的两个优点是？', en: 'Compared with an ordinary silicon PN diode, what are the two standout advantages of a Schottky diode?', ja: '普通のシリコン PN ダイオードと比べたショットキーダイオードの最大の長所 2 つは？', ko: '일반 실리콘 PN 다이오드와 비교한 쇼트키 다이오드의 가장 큰 두 장점은?' },
      options: { zh: ['正向压降低、反向恢复快', '反向耐压高、漏电流小', '正向压降高、结电容大', '只能用于 50 Hz 工频整流'], en: ['Low forward drop and fast reverse recovery', 'High reverse voltage rating and low leakage', 'High forward drop and large junction capacitance', 'Only usable for 50 Hz mains rectification'], ja: ['順方向電圧が低いことと逆回復が速いこと', '逆耐圧が高く漏れ電流が小さいこと', '順方向電圧が高く接合容量が大きいこと', '50 Hz の商用周波数整流にしか使えないこと'], ko: ['낮은 순방향 전압과 빠른 역회복', '높은 역내압과 작은 누설 전류', '높은 순방향 전압과 큰 접합 커패시턴스', '50 Hz 상용 주파수 정류에만 사용 가능'] },
      answer: 0,
      explain: { zh: '金属–半导体结的 $I_S$ 大、理想因子小，所以 $V_F$ 低；多数载流子导电没有少子存储，所以反向恢复极快。反向耐压和漏电反而是它的短板。', en: 'The metal–semiconductor junction has a large $I_S$ and small ideality factor, so $V_F$ is low; majority-carrier conduction leaves no stored minority charge, so recovery is extremely fast. Reverse voltage rating and leakage are its weak points, not advantages.', ja: '金属–半導体接合は $I_S$ が大きく理想因子も小さいため $V_F$ が低く、多数キャリア伝導で少数キャリア蓄積がないため逆回復が非常に速いです。逆耐圧と漏れ電流はむしろ苦手分野です。', ko: '금속–반도체 접합은 $I_S$가 크고 이상 계수가 작아 $V_F$가 낮으며, 다수 캐리어 전도로 소수 캐리어 저장이 없어 역회복이 매우 빠릅니다. 역내압과 누설은 오히려 약점입니다.' },
    },
    {
      question: { zh: '在 5 V、10 A 的开关电源输出端，为什么常选肖特基二极管而不是普通硅整流管？', en: 'Why is a Schottky diode often chosen over an ordinary silicon rectifier at the 5 V, 10 A output of a switching supply?', ja: '5 V・10 A のスイッチング電源出力で、普通のシリコン整流管よりショットキーが選ばれるのはなぜ？', ko: '5 V, 10 A 스위칭 전원 출력에서 일반 실리콘 정류기 대신 쇼트키를 고르는 이유는?' },
      options: { zh: ['肖特基耐压一定比硅管高', '肖特基正向压降低且高频开关快，导通与开关损耗都更小', '肖特基反向漏电比硅管小得多', '肖特基没有反向恢复过程，所以耐压无限高'], en: ['Its reverse voltage rating is always higher than silicon', 'Its low forward drop and fast high-frequency switching cut both conduction and switching losses', 'Its reverse leakage is far smaller than silicon', 'It has no recovery, so its voltage rating is unlimited'], ja: ['逆耐圧が必ずシリコンより高いから', '順方向電圧が低く高周波スイッチングも速いので、導通損失とスイッチング損失の両方が小さいから', '逆方向漏れ電流がシリコンよりずっと小さいから', '逆回復がないので耐圧が無限大だから'], ko: ['역내압이 항상 실리콘보다 높기 때문', '순방향 전압이 낮고 고주파 스위칭이 빨라 도통 손실과 스위칭 손실이 모두 작기 때문', '역방향 누설이 실리콘보다 훨씬 작기 때문', '역회복이 없어 내압이 무한대이기 때문'] },
      answer: 1,
      explain: { zh: '低压大电流时 0.7 V 与 0.3–0.4 V 的差别被 10 A 电流放大成数瓦损耗差异；且开关电源频率高，肖特基快速反向恢复进一步降低开关损耗。但其耐压和漏电并不占优。', en: 'At 10 A, the difference between 0.7 V and 0.3–0.4 V becomes several watts of loss; the high switching frequency also favors the Schottky’s fast recovery. Its voltage rating and leakage are not better.', ja: '10 A では 0.7 V と 0.3〜0.4 V の差が数 W の損失差になります。さらに高いスイッチング周波数では速い逆回復がスイッチング損失も減らします。耐圧と漏れ電流が優れているわけではありません。', ko: '10 A에서는 0.7 V와 0.3~0.4 V의 차이가 수 W의 손실 차이로 커집니다. 또한 높은 스위칭 주파수에서 빠른 역회복이 스위칭 손실도 줄입니다. 내압과 누설이 더 좋은 것은 아닙니다.' },
    },
    {
      question: { zh: '某肖特基二极管在 25 °C 时反向漏电流为 1 mA，结温升到约 85 °C 时漏电流最可能怎样变化？', en: 'A Schottky diode leaks 1 mA at 25 °C. When its junction temperature rises to about 85 °C, the leakage most likely:', ja: 'あるショットキーが 25 °C で 1 mA 漏れるとき、接合温度が約 85 °C に上がると漏れ電流はどうなる？', ko: '어떤 쇼트키 다이오드가 25 °C에서 1 mA 누설됩니다. 접합 온도가 약 85 °C로 오르면 누설 전류는 어떻게 될까요?' },
      options: { zh: ['明显增大，可能达到几十 mA 量级', '减小到几乎为零', '保持不变，与温度无关', '变为负值，方向反转'], en: ['Increases markedly, possibly to tens of mA', 'Drops to nearly zero', 'Stays unchanged, independent of temperature', 'Becomes negative and reverses direction'], ja: ['著しく増加し、数十 mA 級になる可能性がある', 'ほとんどゼロまで減る', '温度によらず変わらない', '負になって向きが反転する'], ko: ['크게 증가해 수십 mA에 이를 수 있다', '거의 0으로 줄어든다', '온도와 무관하게 변하지 않는다', '음수가 되어 방향이 반전된다'] },
      answer: 0,
      explain: { zh: '肖特基的反向漏电流随温度近似每升高约 10 °C 翻倍，60 °C 温升理论上可增大到约 $2^6=64$ 倍，所以必须核算高温漏电和热稳定。', en: 'Schottky reverse leakage roughly doubles for every ~10 °C rise, so a 60 °C rise could increase it by about $2^6=64$ times. Always check hot leakage and thermal stability.', ja: 'ショットキーの逆方向漏れ電流は約 10 °C 上昇ごとにほぼ倍増するので、60 °C の上昇で理論上約 $2^6=64$ 倍になり得ます。高温漏れと熱安定性を必ず確認します。', ko: '쇼트키의 역방향 누설은 약 10 °C 오를 때마다 거의 두 배가 되므로 60 °C 상승이면 이론적으로 약 $2^6=64$배가 될 수 있습니다. 고온 누설과 열 안정성을 반드시 확인해야 합니다.' },
    },
  ],
  related: ['diode', 'zener-diode', 'led', 'voltage-regulator'],
  lab: { engine: 'special-diode', config: { kind: 'schottky' } },
  model3d: { kind: 'diode', label: '1N5819', pins: 2, bodyColor: '#20242c', accent: '#e8a520' },
  sources: ['模拟电子技术 · 第三章 3.5.3 肖特基二极管'],
};

export default doc;
