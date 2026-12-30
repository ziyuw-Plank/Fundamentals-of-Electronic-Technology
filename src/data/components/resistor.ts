import type { ComponentDoc } from '../../types';

const resistor: ComponentDoc = {
  id: 'resistor',
  course: 'analog',
  category: 'passive',
  chapter: 'analog-1',
  order: 1,
  level: 'beginner',
  name: { zh: '电阻器', en: 'Resistor', ja: '抵抗器', ko: '저항기' },
  alias: { zh: '电阻 / R / 欧姆电阻', en: 'R / Ohmic resistor', ja: 'R / 抵抗', ko: 'R / 저항' },
  symbol: 'resistor',
  tagline: {
    zh: '电路里最朴素的“交通减速带”：按欧姆定律把电压和电流稳稳地联系起来。',
    en: 'The humble speed bump of every circuit: it links voltage and current through Ohm’s law.',
    ja: '回路で最も素朴な「減速帯」。オームの法則で電圧と電流を結びつけます。',
    ko: '회로에서 가장 소박한 ‘과속방지턱’. 옴의 법칙으로 전압과 전류를 연결합니다.',
  },
  analogy: {
    zh: '把电压想成水管两端的水压差，电流是想流过去的水量。电阻就像一段故意做细的管道：管子越细（电阻越大），同样的水压差下能流过去的水就越少。它不会把水“用掉”，而是把水流的能量变成热——所以你摸正在工作的电阻会发烫。',
    en: 'Think of voltage as water pressure across a pipe and current as the amount of water flowing. A resistor is a deliberately narrow section of pipe: the narrower it is (the larger the resistance), the less water flows for the same pressure. It does not consume water; it converts the energy of the flow into heat, which is why a working resistor gets warm.',
    ja: '電圧を配管の両端の水圧差、電流を流れる水の量だと考えてください。抵抗はわざと細くした配管です。細いほど（抵抗が大きいほど）同じ水圧で流れる水は減ります。水を消費するのではなく、流れのエネルギーを熱に変えるので、動作中の抵抗は熱くなります。',
    ko: '전압을 관 양 끝의 수압 차이, 전류를 흐르는 물의 양이라고 생각해 보세요. 저항은 일부러 가늘게 만든 관입니다. 가늘수록(저항이 클수록) 같은 수압에서 흐르는 물은 줄어듭니다. 물을 소비하는 것이 아니라 흐름의 에너지를 열로 바꾸기 때문에 동작 중인 저항은 뜨거워집니다.',
  },
  overview: {
    zh: '电阻器是两端元件，用符号 R 表示，单位是欧姆（Ω）。它的核心作用只有一个：对电流产生阻碍，并在两端形成与电流成正比的电压 $v = iR$。别小看这个简单关系——限流（保护 LED 不被烧坏）、分压（把 5 V 变成 3.3 V 的采样信号）、偏置（给三极管设定合适的静态工作点）、上拉/下拉（给数字输入一个确定的默认电平）、取样与发热，全都靠它。实际电阻有额定功率和精度：电流过大时，$P = I^2R$ 产生的热量散不出去，电阻就会过热甚至烧毁。',
    en: 'A resistor is a two-terminal component written as R and measured in ohms (Ω). Its core job is simple: oppose current and develop a voltage proportional to that current, $v = iR$. That simple relation does a surprising amount of work: limiting current (so an LED does not burn out), dividing voltage (scaling 5 V down to a 3.3 V sense signal), setting bias (fixing a transistor’s quiescent point), pulling a digital input to a definite default level, sensing current, and generating heat. Real resistors also have a power rating and tolerance: if $P = I^2R$ heats the part faster than it can shed heat, it drifts or fails.',
    ja: '抵抗器は R で表す 2 端子素子で、単位はオーム（Ω）です。役割はシンプルで、電流を妨げ、電流に比例した電圧 $v = iR$ を両端に生じさせます。この単純な関係が大活躍します。LED を守る電流制限、5 V を 3.3 V の検出信号に下げる分圧、トランジスタの静的動作点を決めるバイアス、ディジタル入力に既定のレベルを与えるプルアップ／プルダウン、電流検出、発熱などです。実物の抵抗には定格電力と許容差があり、$P = I^2R$ の熱を逃がせないと過熱して故障します。',
    ko: '저항기는 R로 표기하는 2단자 부품이며 단위는 옴(Ω)입니다. 핵심 역할은 간단합니다. 전류를 방해하고 전류에 비례하는 전압 $v = iR$을 양단에 만듭니다. 이 단순한 관계가 놀라울 만큼 많은 일을 합니다. LED 보호를 위한 전류 제한, 5 V를 3.3 V 감지 신호로 낮추는 분압, 트랜지스터의 정지 동작점을 정하는 바이어스, 디지털 입력에 확실한 기본 레벨을 주는 풀업/풀다운, 전류 감지, 발열까지요. 실제 저항에는 정격 전력과 허용 오차가 있어 $P = I^2R$로 생긴 열을 못 버티면 과열되어 망가집니다.',
  },
  principle: [
    {
      title: { zh: '① 欧姆定律：电压、电流、电阻的三角关系', en: '① Ohm’s law: the voltage–current–resistance triangle', ja: '① オームの法則：電圧・電流・抵抗の三角形', ko: '① 옴의 법칙: 전압·전류·저항의 삼각 관계' },
      text: {
        zh: '对线性电阻，两端电压 $v$ 与流过它的电流 $i$ 成正比，比例系数就是电阻 $R$：$v = iR$。同一段电阻上，电压加倍，电流也加倍；换成阻值更大的电阻，同样电压下电流变小。由此立刻得到两个常用变形：$i = v/R$、$R = v/i$。注意参考方向：电流从电压“+”端流入电阻时，$v = iR$；若二者参考方向相反，就要补一个负号，否则会在后面的三极管、运放题里埋下符号错误。',
        en: 'For a linear resistor, the voltage $v$ across it is proportional to the current $i$ through it, and the constant of proportionality is $R$: $v = iR$. Double the voltage and the current doubles; use a larger resistance and the current falls for the same voltage. Rearranging gives $i = v/R$ and $R = v/i$. Watch the reference direction: when current enters the positive voltage terminal, $v = iR$. If the references point the other way, add a minus sign, or you will carry a sign error into transistor and op-amp problems later.',
        ja: '線形抵抗では、両端の電圧 $v$ は流れる電流 $i$ に比例し、比例定数が抵抗 $R$ です：$v = iR$。電圧を 2 倍にすれば電流も 2 倍、抵抗を大きくすれば同じ電圧でも電流は減ります。変形すると $i = v/R$、$R = v/i$ です。基準方向に注意しましょう。電流が電圧の「+」端から入るとき $v = iR$ で、向きが逆ならマイナス符号が必要です。ここを曖昧にすると、後のトランジスタやオペアンプの問題で符号ミスにつながります。',
        ko: '선형 저항에서는 양단 전압 $v$가 흐르는 전류 $i$에 비례하며, 비례 상수가 저항 $R$입니다. $v = iR$이지요. 전압을 두 배로 하면 전류도 두 배가 되고, 저항을 키우면 같은 전압에서 전류는 줄어듭니다. 식을 바꾸면 $i = v/R$, $R = v/i$입니다. 기준 방향에 주의하세요. 전류가 전압의 ‘+’ 단자로 들어올 때 $v = iR$이고, 방향이 반대면 마이너스 부호를 붙여야 합니다. 이걸 놓치면 나중에 트랜지스터와 연산증폭기 문제에서 부호 오류가 생깁니다.',
      },
    },
    {
      title: { zh: '② 串联分压：电流相同，电压按阻值比例分', en: '② Series division: same current, voltages split in proportion to resistance', ja: '② 直列分圧：同じ電流を、抵抗比で電圧に分ける', ko: '② 직렬 분압: 같은 전류가 저항 비율대로 전압을 나눈다' },
      text: {
        zh: '把 $R_1$ 和 $R_2$ 首尾相接，流过它们的电流是同一个 $i$。总电压 $v = i(R_1+R_2)$，所以每只电阻上的电压与阻值成正比。最常用的分压公式是 $v_2 = v \\cdot \\frac{R_2}{R_1+R_2}$。分压电路有一个关键前提：输出端不能接很重的负载；一旦负载电阻 $R_L$ 与 $R_2$ 可比，就要把 $R_2$ 换成 $R_2 \\parallel R_L$ 重新计算，否则“空载分压值”会明显偏高。',
        en: 'Connect $R_1$ and $R_2$ end to end and the same current $i$ flows through both. The total voltage is $v = i(R_1+R_2)$, so each voltage drop is proportional to its resistance. The everyday divider formula is $v_2 = v \\cdot \\frac{R_2}{R_1+R_2}$. One crucial condition: the output must not be heavily loaded. Once a load $R_L$ is comparable to $R_2$, replace $R_2$ by $R_2 \\parallel R_L$ and recalculate, or your unloaded divider voltage will read too high.',
        ja: ' $R_1$ と $R_2$ を直列につなぐと、同じ電流 $i$ が両方に流れます。全体の電圧は $v = i(R_1+R_2)$ なので、各抵抗の電圧は抵抗値に比例します。よく使う分圧式は $v_2 = v \\cdot \\frac{R_2}{R_1+R_2}$ です。大切な条件は、出力に重い負荷をつながないこと。負荷 $R_L$ が $R_2$ と比べて無視できない大きさになると、$R_2$ を $R_2 \\parallel R_L$ に置き換えて計算し直す必要があります。',
        ko: '$R_1$과 $R_2$를 직렬로 연결하면 같은 전류 $i$가 둘 모두에 흐릅니다. 전체 전압은 $v = i(R_1+R_2)$이므로 각 저항의 전압은 저항값에 비례합니다. 자주 쓰는 분압 공식은 $v_2 = v \\cdot \\frac{R_2}{R_1+R_2}$입니다. 중요한 조건이 있습니다. 출력에 무거운 부하를 달면 안 됩니다. 부하 $R_L$이 $R_2$와 비교할 만한 크기가 되면 $R_2$를 $R_2 \\parallel R_L$로 바꿔 다시 계산해야 무부하 분압값이 실제보다 높게 나오는 실수를 피할 수 있습니다.',
      },
    },
    {
      title: { zh: '③ 并联分流：电压相同，电流按电导分配', en: '③ Parallel division: same voltage, currents split by conductance', ja: '③ 並列分流：同じ電圧を、コンダクタンス比で電流に分ける', ko: '③ 병렬 분류: 같은 전압이 전류를 컨덕턴스 비율로 나눈다' },
      text: {
        zh: '把 $R_1$ 和 $R_2$ 并在一起，两端电压相同，总电流 $i = v/R_1 + v/R_2 = v/R_p$，所以等效电阻满足 $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$，两电阻并联时直接记 $R_p = \\frac{R_1R_2}{R_1+R_2}$。并联后的等效电阻一定比其中最小的那只还小。“电阻并联越并越小，电容并联越并越大”是新手最容易记反的一对结论，可以这样想：并联相当于把管道加宽，水更容易通过。',
        en: 'Put $R_1$ and $R_2$ side by side: they share the same voltage, and the total current is $i = v/R_1 + v/R_2 = v/R_p$. The equivalent resistance obeys $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$, or the handy two-resistor form $R_p = \\frac{R_1R_2}{R_1+R_2}$. A parallel combination is always smaller than the smallest resistor in it. Remember this contrast: resistors in parallel get smaller, capacitors in parallel get larger — parallel adds more paths for current.',
        ja: '$R_1$ と $R_2$ を並列につなぐと両端の電圧は同じで、全体の電流は $i = v/R_1 + v/R_2 = v/R_p$ となります。合成抵抗は $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$、2 本なら $R_p = \\frac{R_1R_2}{R_1+R_2}$ と覚えると便利です。並列の合成抵抗は必ず一番小さい抵抗より小さくなります。「抵抗は並列で小さく、コンデンサは並列で大きく」は混同しやすいので、配管が太くなるほど流れやすいとイメージしましょう。',
        ko: '$R_1$과 $R_2$를 병렬로 놓으면 두 끝 전압이 같고 전체 전류는 $i = v/R_1 + v/R_2 = v/R_p$입니다. 합성 저항은 $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}$를 따르며, 두 개일 때는 $R_p = \\frac{R_1R_2}{R_1+R_2}$로 바로 외워도 좋습니다. 병렬 합성 저항은 항상 그중 가장 작은 저항보다 작습니다. “저항은 병렬로 연결하면 작아지고, 커패시터는 병렬로 연결하면 커진다”는 헷갈리기 쉬운데, 병렬은 전류가 지나갈 길이 넓어진다고 생각하면 됩니다.',
      },
    },
    {
      title: { zh: '④ 功率与额定值：电阻为什么会发烫', en: '④ Power and ratings: why resistors get hot', ja: '④ 電力と定格：抵抗が発熱する理由', ko: '④ 전력과 정격: 저항이 뜨거워지는 이유' },
      text: {
        zh: '电流流过电阻时，电荷在电场中损失电势能，这部分能量变成热。吸收功率用三个等价式子计算：$P = vi = i^2R = v^2/R$。选电阻时不仅要看阻值，还要看额定功率：例如 12 V 全部加在 100 Ω 上，功耗 $P = 12^2/100 = 1.44$ W，普通的 1/4 W 色环电阻会迅速过热，应选 2 W 或更大并留出余量。碳膜、金属膜电阻成本低、精度一般；绕线电阻功率大但带电感；贴片电阻体积小、适合自动化生产。',
        en: 'As current pushes through resistance, charges lose electrical potential energy and it becomes heat. The absorbed power has three equivalent forms: $P = vi = i^2R = v^2/R$. Choosing a resistor means checking its power rating as well as its ohms: 12 V across 100 Ω dissipates $12^2/100 = 1.44$ W, which would overheat a tiny 1/4 W axial part — use a 2 W or larger resistor with margin. Carbon-film and metal-film parts are cheap and general-purpose; wirewound parts handle high power but add inductance; surface-mount parts are compact and robot-friendly.',
        ja: '電流が抵抗を通ると、電荷は電気的な位置エネルギーを失い、それが熱になります。消費電力は $P = vi = i^2R = v^2/R$ の 3 通りで書けます。抵抗を選ぶときは抵抗値だけでなく定格電力も確認します。12 V を 100 Ω にかけると $12^2/100 = 1.44$ W なので、1/4 W のカーボン抵抗では過熱します。余裕を見て 2 W 以上を選びましょう。カーボン膜・金属膜は安価で汎用、巻線形は大電力向きですがインダクタンスを持ち、チップ抵抗は小型で実装に便利です。',
        ko: '전류가 저항을 지날 때 전하는 전기적 위치 에너지를 잃고, 그 에너지가 열로 바뀝니다. 소비 전력은 $P = vi = i^2R = v^2/R$ 세 가지로 쓸 수 있습니다. 저항을 고를 때는 저항값뿐 아니라 정격 전력도 확인해야 합니다. 12 V를 100 Ω에 걸면 $12^2/100 = 1.44$ W이므로 1/4 W 탄소피막 저항은 금세 과열됩니다. 여유를 두고 2 W 이상을 고르세요. 탄소피막·금속피막은 저렴한 범용, 권선 저항은 고전력용이지만 인덕턴스가 있고, 칩 저항은 작아서 자동 실장에 유리합니다.',
      },
    },
    {
      title: { zh: '⑤ 色环怎么读：四环电阻的速查法', en: '⑤ Reading color bands: a quick four-band recipe', ja: '⑤ カラーコードの読み方：4 本帯の早見法', ko: '⑤ 색띠 읽기: 4색띠 저항 빠른 공략법' },
      text: {
        zh: '常见四环电阻：前两环是两位有效数字，第三环是乘数（10 的几次方），第四环是误差。颜色对应数字口诀：黑 0、棕 1、红 2、橙 3、黄 4、绿 5、蓝 6、紫 7、灰 8、白 9；金、银常作乘数（×0.1、×0.01）或误差（±5%、±10%）。例如 棕-黑-红-金 = 1、0、×100、±5% = 1000 Ω = 1 kΩ。读的时候先找误差环（常与其它环隔得稍远）：金/银通常在最后。',
        en: 'A common four-band resistor works like this: the first two bands are significant digits, the third is the multiplier (a power of ten), and the fourth is tolerance. Digits follow black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, gray 8, white 9. Gold and silver often appear as multipliers (×0.1, ×0.01) or tolerances (±5%, ±10%). So brown–black–red–gold means 1, 0, ×100, ±5% = 1000 Ω = 1 kΩ. The tolerance band usually sits a little apart from the others, which helps you see which end to start from.',
        ja: '一般的な 4 本帯抵抗では、最初の 2 本が有効数字、3 本目が乗数（10 のべき乗）、4 本目が許容差です。色と数字は、黒 0・茶 1・赤 2・橙 3・黄 4・緑 5・青 6・紫 7・灰 8・白 9。金・銀は乗数（×0.1、×0.01）や許容差（±5%、±10%）としてよく使われます。茶-黒-赤-金なら 1、0、×100、±5% で 1000 Ω = 1 kΩ です。許容差の帯は少し離れていることが多く、どちらから読むかの手がかりになります。',
        ko: '흔한 4색띠 저항은 앞 두 색이 유효 숫자, 세 번째가 곱수(10의 거듭제곱), 네 번째가 허용 오차입니다. 색과 숫자는 검정 0, 갈색 1, 빨강 2, 주황 3, 노랑 4, 초록 5, 파랑 6, 보라 7, 회색 8, 흰색 9입니다. 금색과 은색은 주로 곱수(×0.1, ×0.01)나 허용 오차(±5%, ±10%)로 쓰입니다. 갈-검-빨-금은 1, 0, ×100, ±5%이므로 1000 Ω = 1 kΩ입니다. 허용 오차 색띠는 보통 조금 떨어져 있어 어느 쪽부터 읽을지 찾는 단서가 됩니다.',
      },
    },
  ],
  pins: [
    { name: '1', role: { zh: '引脚 1：无极性，可任意方向接入电路。', en: 'Lead 1: non-polar, may be connected either way.', ja: 'リード 1：無極性で、どちらの向きでも接続できます。', ko: '리드 1: 무극성이라 어느 방향으로 연결해도 됩니다.' } },
    { name: '2', role: { zh: '引脚 2：与引脚 1 之间呈现电阻 R；两端电压与电流满足 $v=iR$。', en: 'Lead 2: presents resistance R to lead 1; voltage and current obey $v=iR$.', ja: 'リード 2：リード 1 との間に抵抗 R が現れ、$v=iR$ を満たします。', ko: '리드 2: 리드 1과의 사이에 저항 R이 있으며 $v=iR$을 만족합니다.' } },
  ],
  specs: [
    { label: { zh: '阻值 R', en: 'Resistance R', ja: '抵抗値 R', ko: '저항값 R' }, value: { zh: 'Ω、kΩ、MΩ；常见 1 Ω–10 MΩ', en: 'Ω, kΩ, MΩ; typically 1 Ω–10 MΩ', ja: 'Ω・kΩ・MΩ、一般に 1 Ω〜10 MΩ', ko: 'Ω, kΩ, MΩ; 보통 1 Ω~10 MΩ' } },
    { label: { zh: '额定功率', en: 'Power rating', ja: '定格電力', ko: '정격 전력' }, value: { zh: '1/8 W、1/4 W、1/2 W、1 W、2 W…', en: '1/8 W, 1/4 W, 1/2 W, 1 W, 2 W…', ja: '1/8 W、1/4 W、1/2 W、1 W、2 W…', ko: '1/8 W, 1/4 W, 1/2 W, 1 W, 2 W…' } },
    { label: { zh: '误差（精度）', en: 'Tolerance', ja: '許容差（精度）', ko: '허용 오차(정밀도)' }, value: { zh: '±5%（金环）、±1%（五环常用）', en: '±5% (gold band), ±1% (common in 5-band parts)', ja: '±5%（金）・±1%（5 本帯で一般的）', ko: '±5%(금색), ±1%(5색띠에 흔함)' } },
    { label: { zh: '温度系数', en: 'Temperature coefficient', ja: '温度係数', ko: '온도 계수' }, value: { zh: '典型 ±100 ppm/°C；精密电阻更低', en: 'Typically ±100 ppm/°C; precision parts lower', ja: '典型 ±100 ppm/°C、精密抵抗はさらに低い', ko: '보통 ±100 ppm/°C, 정밀 저항은 더 낮음' } },
  ],
  formulas: [
    { title: { zh: '欧姆定律', en: 'Ohm’s law', ja: 'オームの法則', ko: '옴의 법칙' }, tex: String.raw`v = iR \qquad i = \frac{v}{R} \qquad R = \frac{v}{i}`, note: { zh: '线性电阻的基本关系；关联参考方向下取正号。', en: 'Basic relation for a linear resistor; positive with associated reference directions.', ja: '線形抵抗の基本関係。関連基準方向で正です。', ko: '선형 저항의 기본 관계이며 연관 기준 방향에서 양수입니다.' } },
    { title: { zh: '电阻功率', en: 'Power dissipated', ja: '消費電力', ko: '소비 전력' }, tex: String.raw`P = vi = i^2R = \frac{v^2}{R}`, note: { zh: '实际电阻的额定功率必须大于此值，并留 2 倍左右余量。', en: 'A real resistor’s rating should exceed this, ideally with about 2× margin.', ja: '実物の定格電力はこの値より大きく、2 倍程度の余裕が望ましいです。', ko: '실제 저항의 정격 전력은 이 값보다 커야 하며 2배 정도 여유가 좋습니다.' } },
    { title: { zh: '两电阻串联分压', en: 'Two-resistor voltage divider', ja: '2 抵抗の分圧', ko: '두 저항 분압' }, tex: String.raw`v_2 = v\frac{R_2}{R_1+R_2}`, note: { zh: '前提：输出端近似空载，或已把负载并入 $R_2$。', en: 'Valid when the output is approximately unloaded, or $R_L$ is folded into $R_2$.', ja: '出力がほぼ無負荷、または $R_L$ を $R_2$ に含めた場合に成立します。', ko: '출력이 거의 무부하이거나 $R_L$을 $R_2$에 합쳐 계산할 때 성립합니다.' } },
    { title: { zh: '两电阻并联', en: 'Two resistors in parallel', ja: '2 抵抗の並列', ko: '두 저항 병렬' }, tex: String.raw`R_p = R_1 \parallel R_2 = \frac{R_1R_2}{R_1+R_2}`, note: { zh: '等效阻值小于其中较小者；并联越多，等效越小。', en: 'Always smaller than the smaller resistor; more parallel branches means less resistance.', ja: '必ず小さい方の抵抗より小さくなります。並列が増えるほど合成抵抗は下がります。', ko: '항상 더 작은 저항보다 작아지며, 병렬 가지가 많을수록 합성 저항은 줄어듭니다.' } },
  ],
  applications: [
    { title: { zh: '限流保护', en: 'Current limiting', ja: '電流制限', ko: '전류 제한' }, text: { zh: 'LED 正常发光需要约 5–20 mA，直接接 5 V 会立刻过流。串联合适电阻 $R=(V_S-V_F)/I_F$ 就能把电流限定在安全值。', en: 'An LED needs roughly 5–20 mA; across 5 V directly it would be destroyed. A series resistor $R=(V_S-V_F)/I_F$ sets a safe current.', ja: 'LED の点灯には約 5〜20 mA が必要で、5 V に直接つなぐと過電流になります。直列抵抗 $R=(V_S-V_F)/I_F$ で安全な電流に抑えます。', ko: 'LED가 제대로 빛나려면 약 5~20 mA가 필요하며, 5 V에 바로 연결하면 과전류로 망가집니다. 직렬 저항 $R=(V_S-V_F)/I_F$로 전류를 안전한 값으로 제한합니다.' } },
    { title: { zh: '分压与电平采样', en: 'Voltage dividers and level sensing', ja: '分圧とレベル検出', ko: '분압과 레벨 감지' }, text: { zh: '微控制器 ADC 只能测 0–3.3 V，用两个电阻把 0–12 V 按比例缩小；热敏电阻分压还能把温度变化转成电压变化。', en: 'A microcontroller ADC accepts only 0–3.3 V, so two resistors scale 0–12 V down. A thermistor divider likewise turns temperature into a voltage.', ja: 'マイコンの ADC は 0〜3.3 V しか測れないため、2 つの抵抗で 0〜12 V を比例縮小します。サーミスタの分圧なら温度変化を電圧に変えられます。', ko: '마이크로컨트롤러 ADC는 0~3.3 V만 측정하므로 저항 두 개로 0~12 V를 비례 축소합니다. 서미스터 분압은 온도 변화를 전압으로 바꿉니다.' } },
    { title: { zh: '偏置与上拉/下拉', en: 'Biasing and pull-up/pull-down', ja: 'バイアスとプルアップ／プルダウン', ko: '바이어스와 풀업/풀다운' }, text: { zh: '分压式偏置给三极管提供稳定 Q 点；按键输入端接 10 kΩ 上拉电阻，未按下时保持明确的高电平，避免引脚悬空。', en: 'A divider bias fixes a stable transistor Q-point. A 10 kΩ pull-up keeps a button input at a defined high level when released instead of floating.', ja: '分圧バイアスでトランジスタの Q 点を安定させます。ボタン入力に 10 kΩ のプルアップを付けると、未押下時に確実な High を保ち、入力の浮きを防ぎます。', ko: '분압 바이어스는 트랜지스터의 Q점을 안정하게 잡아 줍니다. 버튼 입력에 10 kΩ 풀업 저항을 달면 누르지 않았을 때 확실한 하이 레벨을 유지해 핀이 떠다니지 않습니다.' } },
    { title: { zh: '电流采样（Shunt）', en: 'Current sensing (shunt)', ja: '電流検出（シャント）', ko: '전류 감지(션트)' }, text: { zh: '在负载回路串一个很小的电阻（如 0.1 Ω），测它两端电压就能用 $I=V/R$ 反推出电流；阻值要小，以免明显影响负载。', en: 'Place a tiny resistor (say 0.1 Ω) in series with a load and measure its voltage to infer current with $I=V/R$. Keep it small so it does not disturb the load.', ja: '負荷に小さな抵抗（例：0.1 Ω）を直列に入れ、両端電圧から $I=V/R$ で電流を求めます。負荷に影響しないよう抵抗値は小さくします。', ko: '부하와 직렬로 아주 작은 저항(예: 0.1 Ω)을 넣고 양단 전압을 측정해 $I=V/R$로 전류를 구합니다. 부하에 영향을 주지 않도록 저항값은 작게 잡습니다.' } },
  ],
  pitfalls: [
    { title: { zh: '只看阻值，不看功率', en: 'Checking ohms but ignoring watts', ja: '抵抗値だけ見て電力を忘れる', ko: '저항값만 보고 전력은 잊는다' }, text: { zh: '电阻冒烟几乎都是功耗超标。先算 $P=i^2R$，再选不低于 2 倍计算值的额定功率。', en: 'Smoke almost always means excessive power. Compute $P=i^2R$ first, then pick a power rating at least twice the result.', ja: '抵抗が煙を出す原因はほとんど電力オーバーです。まず $P=i^2R$ を計算し、その 2 倍以上の定格電力を選びます。', ko: '저항이 타는 이유는 대부분 전력 초과입니다. 먼저 $P=i^2R$을 계산하고 그 2배 이상의 정격 전력을 고르세요.' } },
    { title: { zh: '把“分压公式”直接接到负载上', en: 'Applying the divider formula to a loaded output', ja: '負荷をつないだまま分圧式を使う', ko: '부하를 단 상태에서 분압 공식을 그대로 쓴다' }, text: { zh: '分压比只对空载成立；接上负载后，负载与下臂电阻并联，输出电压会下降。', en: 'The ratio only holds unloaded. With a load, it parallels the lower resistor and the output sags.', ja: '分圧比は無負荷のときだけ成立します。負荷をつなぐと下側の抵抗と並列になり、出力電圧は下がります。', ko: '분압비는 무부하일 때만 성립합니다. 부하를 연결하면 아래쪽 저항과 병렬이 되어 출력 전압이 내려갑니다.' } },
    { title: { zh: '把色环方向读反', en: 'Reading the color bands backwards', ja: 'カラーコードを逆から読む', ko: '색띠를 반대 방향으로 읽는다' }, text: { zh: '先从误差环（金/银，或与其它环间距较大的一端）确定方向，再按“有效数字—乘数—误差”读。', en: 'Find the tolerance band first (gold/silver or the slightly separated band), then read significants, multiplier, tolerance.', ja: 'まず許容差の帯（金・銀、または少し離れた帯）を見つけ、有効数字→乗数→許容差の順に読みます。', ko: '먼저 허용 오차 색띠(금/은색 또는 살짝 떨어진 색띠)를 찾고 유효 숫자 → 곱수 → 오차 순으로 읽으세요.' } },
    { title: { zh: '在交流/高频下把电阻当理想元件', en: 'Treating a resistor as ideal at high frequency', ja: '高周波で抵抗を理想素子とみなす', ko: '고주파에서 저항을 이상 소자로 본다' }, text: { zh: '绕线电阻有电感，贴片电阻有寄生电感/电容；高频或快速脉冲电路中它们会让波形振铃或改变阻抗。', en: 'Wirewound parts add inductance, and even SMD parts have parasitic L and C. At high frequency or fast edges they ring and shift impedance.', ja: '巻線抵抗にはインダクタンスがあり、チップ抵抗にも寄生 L・C があります。高周波や急峻なパルスではリンギングやインピーダンス変化を起こします。', ko: '권선 저항은 인덕턴스가 있고 칩 저항에도 기생 L·C가 있습니다. 고주파나 빠른 펄스에서는 링잉을 만들거나 임피던스를 바꿉니다.' } },
  ],
  examTips: {
    zh: [
      '串联分压、并联分流；并联电阻 $R_p$ 一定小于最小的支路电阻。',
      '功率三兄弟 $P=vi=i^2R=v^2/R$ 要能按已知量灵活切换。',
      '含负载的分压：先算 $R_2 \\parallel R_L$，再代分压公式，这是高频失分点。',
    ],
    en: [
      'Series divides voltage, parallel divides current; $R_p$ is always below the smallest branch.',
      'Be fluent switching among $P=vi=i^2R=v^2/R$ depending on what is known.',
      'For a loaded divider, first fold $R_L$ into $R_2 \\parallel R_L$ — a classic exam trap.',
    ],
    ja: [
      '直列は分圧、並列は分流。並列合成抵抗 $R_p$ は最小の枝の抵抗より小さい。',
      '$P=vi=i^2R=v^2/R$ を既知量に合わせて使い分けられるように。',
      '負荷付き分圧はまず $R_2 \\parallel R_L$ を計算してから分圧式へ。試験の頻出ミス。',
    ],
    ko: [
      '직렬은 분압, 병렬은 분류. 병렬 합성 저항 $R_p$는 가장 작은 가지 저항보다 작습니다.',
      '$P=vi=i^2R=v^2/R$을 주어진 값에 맞게 자유롭게 바꿔 쓸 수 있어야 합니다.',
      '부하가 있는 분압은 $R_2 \\parallel R_L$을 먼저 구한 뒤 분압 공식에 넣으세요. 시험 단골 함정입니다.',
    ],
  },
  quiz: [
    {
      question: { zh: '两个 1 kΩ 电阻并联后的等效电阻是多少？', en: 'What is the equivalent resistance of two 1 kΩ resistors in parallel?', ja: '1 kΩ の抵抗 2 本を並列にすると合成抵抗はいくら？', ko: '1 kΩ 저항 두 개를 병렬로 연결하면 합성 저항은 얼마일까요?' },
      options: { zh: ['2 kΩ', '1 kΩ', '500 Ω', '100 Ω'], en: ['2 kΩ', '1 kΩ', '500 Ω', '100 Ω'], ja: ['2 kΩ', '1 kΩ', '500 Ω', '100 Ω'], ko: ['2 kΩ', '1 kΩ', '500 Ω', '100 Ω'] },
      answer: 2,
      explain: { zh: '并联：$R_p = (1\\text{ kΩ} \\times 1\\text{ kΩ})/(1\\text{ kΩ}+1\\text{ kΩ}) = 500\\ \\Omega$。也可以记成“两个相同电阻并联，阻值减半”。', en: 'Parallel: $R_p = (1\\text{ kΩ} \\times 1\\text{ kΩ})/(1\\text{ kΩ}+1\\text{ kΩ}) = 500\\ \\Omega$. Two equal resistors in parallel always halve.', ja: '並列なので $R_p = (1\\text{ kΩ} \\times 1\\text{ kΩ})/(1\\text{ kΩ}+1\\text{ kΩ}) = 500\\ \\Omega$。同じ抵抗 2 本の並列は半分になると覚えてもよいです。', ko: '병렬이므로 $R_p = (1\\text{ kΩ} \\times 1\\text{ kΩ})/(1\\text{ kΩ}+1\\text{ kΩ}) = 500\\ \\Omega$입니다. 같은 저항 두 개를 병렬로 연결하면 절반이 됩니다.' },
    },
    {
      question: { zh: '把 12 V 全部加在一个 100 Ω、额定 1/4 W 的电阻上，会发生什么？', en: 'What happens if 12 V is applied across a 100 Ω, 1/4 W resistor?', ja: '12 V を 100 Ω・定格 1/4 W の抵抗にそのままかけると？', ko: '12 V를 100 Ω, 정격 1/4 W 저항에 그대로 걸면 어떻게 될까요?' },
      options: { zh: ['正常工作，电流 0.12 A', '电阻功耗约 1.44 W，远超额定值，可能烧毁', '电阻值会自动变大以保护自己', '电压会自己降到 3 V'], en: ['Works fine; current is 0.12 A', 'It dissipates about 1.44 W, far above its rating, and may burn up', 'Its resistance rises automatically to protect itself', 'The voltage drops by itself to 3 V'], ja: ['正常動作。電流は 0.12 A', '消費電力は約 1.44 W で定格を大きく超え、焼損のおそれがある', '自己保護のため抵抗値が自動で大きくなる', '電圧が自然に 3 V まで下がる'], ko: ['정상 동작하고 전류는 0.12 A', '소비 전력이 약 1.44 W로 정격을 크게 넘어 타 버릴 수 있다', '스스로를 보호하려 저항값이 자동으로 커진다', '전압이 저절로 3 V로 내려간다'] },
      answer: 1,
      explain: { zh: '$P = v^2/R = 12^2/100 = 1.44$ W，是额定 0.25 W 的 5 倍多。电流 $I=0.12$ A 本身没算错，但电阻承受不了这个功率，会严重过热。', en: '$P = v^2/R = 12^2/100 = 1.44$ W, more than five times its 0.25 W rating. The current of 0.12 A is correct, but the part cannot handle the power and will overheat.', ja: '$P = v^2/R = 12^2/100 = 1.44$ W で、定格 0.25 W の 5 倍以上です。電流 0.12 A は正しいものの、電力に耐えられず深刻に過熱します。', ko: '$P = v^2/R = 12^2/100 = 1.44$ W로 정격 0.25 W의 5배가 넘습니다. 전류 0.12 A 자체는 맞지만 전력을 버티지 못해 심하게 과열됩니다.' },
    },
    {
      question: { zh: '用 $R_1=10$ kΩ、$R_2=10$ kΩ 分压得到 6 V 空载输出（输入 12 V）。若在输出端接一个 10 kΩ 负载，输出电压约为？', en: 'A divider with $R_1=10$ kΩ and $R_2=10$ kΩ gives 6 V unloaded from 12 V. If a 10 kΩ load is connected across the output, the output becomes about:', ja: '$R_1=10$ kΩ、$R_2=10$ kΩ の分圧器は 12 V 入力で無負荷 6 V を出力します。出力に 10 kΩ の負荷をつなぐと、出力はおよそ？', ko: '$R_1=10$ kΩ, $R_2=10$ kΩ 분압기가 12 V 입력에서 무부하 6 V를 출력합니다. 출력에 10 kΩ 부하를 연결하면 출력은 약 얼마일까요?' },
      options: { zh: ['仍然是 6 V', '4 V', '3 V', '2 V'], en: ['Still 6 V', '4 V', '3 V', '2 V'], ja: ['6 V のまま', '4 V', '3 V', '2 V'], ko: ['여전히 6 V', '4 V', '3 V', '2 V'] },
      answer: 1,
      explain: { zh: '负载与 $R_2$ 并联：$R_2\\parallel R_L = 10\\text{ kΩ}\\parallel 10\\text{ kΩ}=5\\text{ kΩ}$。分压 $v_o=12\\times 5/(10+5)=4$ V。接上负载后分压比变了，不能再用 6 V。', en: 'The load parallels $R_2$: $R_2\\parallel R_L = 10\\text{ kΩ}\\parallel 10\\text{ kΩ}=5\\text{ kΩ}$. Then $v_o=12\\times 5/(10+5)=4$ V. Loading changes the ratio, so 6 V no longer applies.', ja: '負荷は $R_2$ と並列になり、$R_2\\parallel R_L = 10\\text{ kΩ}\\parallel 10\\text{ kΩ}=5\\text{ kΩ}$。よって $v_o=12\\times 5/(10+5)=4$ V です。負荷をつなぐと分圧比が変わるため、6 V のままではありません。', ko: '부하가 $R_2$와 병렬이 되어 $R_2\\parallel R_L = 10\\text{ kΩ}\\parallel 10\\text{ kΩ}=5\\text{ kΩ}$입니다. 따라서 $v_o=12\\times 5/(10+5)=4$ V입니다. 부하를 달면 분압비가 바뀌므로 6 V가 그대로 유지되지 않습니다.' },
    },
  ],
  related: ['capacitor', 'diode', 'led', 'voltage-regulator'],
  lab: { engine: 'resistor' },
  model3d: { kind: 'axial', label: '1 kΩ ±5%', bodyColor: '#d9c39a', accent: '#ee5b2b', pins: 2 },
  sources: ['模拟电子技术 · 第一章 绪论 / 电路基础', '模拟电子技术 · 第三章 二极管电路（限流/整流）', '模拟电子技术 · 第十一章 直流稳压电源（分压/取样）', '核心讲义 · 模电基础与直流稳压电源'],
};

export default resistor;
