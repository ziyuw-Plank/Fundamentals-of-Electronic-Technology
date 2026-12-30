import type { ComponentDoc } from '../../types';

const doc: ComponentDoc = {
  id: 'jk-flipflop',
  course: 'digital',
  category: 'sequential',
  chapter: 'digital-5',
  order: 31,
  level: 'core',
  name: { zh: 'JK 触发器', en: 'JK Flip-Flop', ja: 'JK フリップフロップ', ko: 'JK 플립플롭' },
  alias: { zh: 'JK 边沿触发器 / 主从 JK 触发器 / J-K 双稳态', en: 'JK bistable / J-K flip-flop / master–slave JK', ja: 'JK バイステーブル / J-K フリップフロップ / 主従形 JK', ko: 'JK 쌍안정 / J-K 플립플롭 / 마스터-슬레이브 JK' },
  symbol: 'jk-flipflop',
  tagline: {
    zh: 'J 置 1、K 清 0、两者都为 1 就翻转——没有禁止状态，功能最全的时钟触发器。',
    en: 'J sets, K clears, and both at 1 toggle — the most versatile clocked flip-flop, with no forbidden state.',
    ja: 'J でセット、K でリセット、両方 1 なら反転。禁止状態がなく、機能が最もそろったクロック同期フリップフロップです。',
    ko: 'J는 세트, K는 리셋, 둘 다 1이면 반전. 금지 상태가 없는, 기능이 가장 완전한 클록 플립플롭입니다.',
  },
  analogy: {
    zh: '把 JK 触发器想成一盏带两只按钮的灯：只按 J，灯亮；只按 K，灯灭；两个都不按，灯保持原样；同时按 J 和 K，灯就“翻个面”——原来亮就灭，原来灭就亮。和 SR 锁存器不同，两只一起按不再是故障，而是合法的“翻转”命令。不过门卫只在铃声（时钟有效沿）响起的那一瞬间看按钮，其余时间你怎么按都不算数——这正是“边沿触发”。',
    en: 'Think of a JK flip-flop as a lamp with two buttons. Press J alone and it turns on; press K alone and it turns off; press neither and nothing changes; press both and the lamp flips to the opposite state. Unlike an SR latch, pressing both is no longer a fault but a legal toggle command. The catch is that the keeper only looks at the buttons at the instant the bell rings (the active clock edge); presses at any other time are ignored — that is edge triggering.',
    ja: 'JK フリップフロップは、ボタンが 2 つ付いた照明だと考えてください。J だけ押すと点灯、K だけ押すと消灯、どちらも押さなければそのまま、両方同時に押すと「反転」して、ついていれば消え、消えていればつきます。SR ラッチと違い、2 つ同時押しは故障ではなく正当な「反転」命令です。ただし係員はチャイム（クロックの有効エッジ）が鳴った瞬間にだけボタンを見るので、それ以外の時間に押しても反映されません。これがエッジトリガです。',
    ko: 'JK 플립플롭은 버튼이 두 개 달린 전등이라고 생각해 보세요. J만 누르면 켜지고, K만 누르면 꺼지며, 둘 다 누르지 않으면 그대로 유지됩니다. 두 버튼을 동시에 누르면 ‘반전’해서 켜져 있으면 꺼지고 꺼져 있으면 켜집니다. SR 래치와 달리 두 버튼을 함께 누르는 것은 고장이 아니라 정당한 ‘토글’ 명령입니다. 다만 관리인은 종(클록의 유효 에지)이 울리는 순간에만 버튼을 확인하므로, 그 밖의 시간에 누른 것은 반영되지 않습니다. 이것이 에지 트리거입니다.',
  },
  overview: {
    zh: 'JK 触发器是功能最完整的时钟双稳态存储单元，能保存 1 位二进制，并在每个有效时钟沿根据 J、K 两个输入执行四种操作：保持（00）、清 0（01）、置 1（10）和翻转（11）。它的关键思想是把 SR 锁存器的非法输入 $S=R=1$ 重新定义为“翻转”，并采用边沿触发（或主从结构）保证一个时钟周期最多只翻转一次，从而同时解决了 SR 锁存器的禁止状态和电平触发时的“空翻”（竞争）问题。其特性方程为 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$，没有任何输入约束；当 $J=K=1$ 时每个有效时钟沿翻转一次，输出频率正好是时钟频率的一半，因此也是最常用的二分频单元。典型芯片有 74LS109A（双路上升沿触发，带低有效异步预置 $PRE′$ 和清零 $CLR′$）、74LS112（双路下降沿，带预置/清零）和 74LS73A（双路下降沿，仅异步清零）。关键提醒：它是边沿触发器件，只在有效时钟沿采样，J、K 必须满足建立/保持时间；异步 $PRE′$、$CLR′$ 优先于时钟，平时应接高电平，两者同时为低会使 $Q=Q′=1$ 而落入禁止状态。',
    en: 'The JK flip-flop is the most complete clocked bistable storage cell: it holds one bit and, on each active clock edge, performs one of four operations selected by J and K — hold (00), reset to 0 (01), set to 1 (10) and toggle (11). Its key idea is to reinterpret the SR latch’s illegal $S=R=1$ input as “toggle” and to use edge triggering (or a master–slave structure) so the output flips at most once per clock cycle. That solves both the SR latch’s forbidden state and the level-triggered race-around problem at once. Its characteristic equation is $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$ with no input constraint; with $J=K=1$ it flips on every active clock edge, so the output frequency is exactly half the clock frequency — the classic divide-by-2 element. Typical ICs include the 74LS109A (dual positive-edge-triggered with active-low asynchronous preset $PRE′$ and clear $CLR′$), the 74LS112 (dual negative-edge with preset/clear) and the 74LS73A (dual negative-edge with asynchronous clear only). Key cautions: it samples only on the active edge, so J and K must meet setup and hold times; asynchronous $PRE′$ and $CLR′$ override the clock and should be tied high when unused, while asserting both low at once forces $Q=Q′=1$, a forbidden state.',
    ja: 'JK フリップフロップは最も機能がそろったクロック同期の双安定記憶セルで、1 ビットを保持し、有効なクロックエッジごとに J・K の 2 入力で選ばれる 4 つの動作を行います。保持（00）、0 へのリセット（01）、1 へのセット（10）、反転（11）です。要点は、SR ラッチで禁止されていた $S=R=1$ を「反転」と再定義し、エッジトリガ（または主従構成）によって 1 クロック周期に最大 1 回しか反転しないようにしたことです。これにより SR ラッチの禁止状態と、レベルトリガ時の「空翻」（競合）を同時に解決しました。特性方程式は $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$ で入力の制約はありません。$J=K=1$ なら有効なクロックエッジごとに反転し、出力周波数はクロックのちょうど半分になるので、最も一般的な 2 分周素子でもあります。代表的な IC は 74LS109A（2 回路・立ち上がりエッジ・アクティブ Low の非同期プリセット $PRE′$ とクリア $CLR′$ 付き）、74LS112（2 回路・立ち下がりエッジ・プリセット／クリア付き）、74LS73A（2 回路・立ち下がりエッジ・非同期クリアのみ）です。重要な注意点として、有効エッジでのみサンプルするため J・K はセットアップ時間とホールド時間を満たす必要があります。非同期の $PRE′$・$CLR′$ はクロックより優先され、未使用時は High に固定し、両方を同時に Low にすると $Q=Q′=1$ の禁止状態になります。',
    ko: 'JK 플립플롭은 기능이 가장 완전한 클록 쌍안정 저장 셀로, 1비트를 보관하며 유효 클록 에지마다 J, K 두 입력으로 선택된 네 가지 동작을 수행합니다. 유지(00), 0으로 리셋(01), 1로 세트(10), 반전(11)입니다. 핵심 발상은 SR 래치에서 금지되던 $S=R=1$을 ‘토글’로 재해석하고, 에지 트리거(또는 마스터-슬레이브 구조)로 한 클록 주기에 최대 한 번만 뒤집히게 한 것입니다. 덕분에 SR 래치의 금지 상태와 레벨 트리거의 ‘공중 반전(경합)’ 문제를 동시에 해결했습니다. 특성 방정식은 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$이며 입력 제약이 없습니다. $J=K=1$이면 유효 클록 에지마다 반전하므로 출력 주파수는 클록의 정확히 절반이 되어, 가장 흔한 2분주 소자이기도 합니다. 대표 칩은 74LS109A(2회로, 상승 에지, 액티브 로우 비동기 프리셋 $PRE′$와 클리어 $CLR′$ 탑재), 74LS112(2회로, 하강 에지, 프리셋/클리어 탑재), 74LS73A(2회로, 하강 에지, 비동기 클리어만 탑재)입니다. 핵심 주의점은 유효 에지에서만 샘플링하므로 J, K가 셋업 시간과 홀드 시간을 지켜야 한다는 것입니다. 비동기 $PRE′$, $CLR′$는 클록보다 우선하며 쓰지 않을 때는 하이로 고정해야 하고, 둘을 동시에 로우로 만들면 $Q=Q′=1$인 금지 상태가 됩니다.',
  },
  principle: [
    {
      title: { zh: '① 要解决什么问题：从 SR 的禁止态到“全功能”触发器', en: '① The problem: from the SR forbidden state to a full-function flip-flop', ja: '① 解決したいこと：SR の禁止状態から「全機能」フリップフロップへ', ko: '① 해결할 문제: SR의 금지 상태에서 ‘전기능’ 플립플롭으로' },
      text: {
        zh: 'SR 锁存器有 $S=R=1$ 这个禁止输入，而且门控 SR 在使能高电平期间一直透明，无法直接用于同步系统。JK 触发器把“同时有效”重新解释为翻转（toggle），于是四种输入组合都有了合法含义；同时采用边沿触发，只在时钟有效沿（上升沿或下降沿）到来的瞬间读取 J、K，并把结果保持到下一个有效沿。这样既消灭了禁止状态，又保证每个时钟周期输出最多改变一次，成为计数器、分频器和状态机最通用的存储单元。',
        en: 'The SR latch has a forbidden input $S=R=1$, and a gated SR latch stays transparent for the whole enable level, so it does not fit directly into synchronous systems. The JK flip-flop reinterprets “both active” as toggle, giving all four input combinations a legal meaning, and it samples J and K only at the instant of the active clock edge (rising or falling), holding the result until the next active edge. This removes the forbidden state and guarantees at most one output change per clock period, making it the most versatile storage element for counters, dividers and state machines.',
        ja: 'SR ラッチには $S=R=1$ という禁止入力があり、ゲート付き SR はイネーブルが High の間ずっと透明なので、同期システムにそのまま使うわけにはいきません。JK フリップフロップは「同時に有効」を反転（トグル）と読み替えることで 4 通りの入力すべてに正当な意味を与え、さらにエッジトリガによってクロックの有効エッジ（立ち上がりまたは立ち下がり）の瞬間だけ J・K を読み、次の有効エッジまで結果を保持します。これで禁止状態がなくなり、1 クロック周期に出力が変わるのは最大 1 回となって、カウンタ・分周器・状態機械の最も汎用的な記憶素子になります。',
        ko: 'SR 래치에는 $S=R=1$이라는 금지 입력이 있고, 게이트형 SR은 인에이블이 높은 동안 내내 투명하므로 동기 시스템에 그대로 쓰기 어렵습니다. JK 플립플롭은 ‘동시 유효’를 토글(toggle)로 재해석해 네 가지 입력 조합 모두에 합법적인 의미를 부여하고, 에지 트리거로 클록의 유효 에지(상승 또는 하강) 순간에만 J, K를 읽어 다음 유효 에지까지 결과를 유지합니다. 이렇게 금지 상태를 없애고 클록 주기마다 출력이 최대 한 번만 변하도록 해, 카운터·분주기·상태 기계에 가장 널리 쓰이는 저장 소자가 되었습니다.',
      },
    },
    {
      title: { zh: '② 逻辑功能与特性方程：00 保持、01 清 0、10 置 1、11 翻转', en: '② Function and characteristic equation: 00 hold, 01 reset, 10 set, 11 toggle', ja: '② 機能と特性方程式：00 保持、01 リセット、10 セット、11 反転', ko: '② 기능과 특성 방정식: 00 유지, 01 리셋, 10 세트, 11 토글' },
      text: {
        zh: '功能表可以这样记：$J=0,K=0$ 时保持 $Q^{n+1}=Q^n$；$J=0,K=1$ 时清 0；$J=1,K=0$ 时置 1；$J=1,K=1$ 时翻转 $Q^{n+1}=\\overline{Q^n}$。特性方程 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$ 就由这四行浓缩而来：第一项 $J\\overline{Q^n}$ 表示现态为 0 且 $J=1$ 时把次态置 1（置位项），第二项 $\\overline{K}Q^n$ 表示现态为 1 且 $K=0$ 时把 1 保持住（保持项）。验算 $J=K=1$：$Q^{n+1}=\\overline{Q^n}+0=\\overline{Q^n}$，正好翻转。例如现态 $Q=0$、$J=K=1$，下一个时钟沿后 $Q=1$；再来一个沿又回到 0。',
        en: 'Read the function table this way: $J=0,K=0$ holds $Q^{n+1}=Q^n$; $J=0,K=1$ clears to 0; $J=1,K=0$ sets to 1; $J=1,K=1$ toggles, $Q^{n+1}=\\overline{Q^n}$. The characteristic equation $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$ condenses those four rows: the first term $J\\overline{Q^n}$ sets the next state to 1 when the present state is 0 and $J=1$, and the second term $\\overline{K}Q^n$ keeps a 1 when $K=0$. Check $J=K=1$: $Q^{n+1}=\\overline{Q^n}+0=\\overline{Q^n}$, exactly a toggle. For instance, with $Q=0$ and $J=K=1$, the next clock edge makes $Q=1$, and one more edge brings it back to 0.',
        ja: '機能表はこう覚えます。$J=0,K=0$ で保持 $Q^{n+1}=Q^n$、$J=0,K=1$ で 0 にリセット、$J=1,K=0$ で 1 にセット、$J=1,K=1$ で反転 $Q^{n+1}=\\overline{Q^n}$。特性方程式 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$ はこの 4 行を凝縮したものです。第 1 項 $J\\overline{Q^n}$ は現状態が 0 かつ $J=1$ のときに次状態を 1 にするセット項、第 2 項 $\\overline{K}Q^n$ は現状態が 1 かつ $K=0$ のときに 1 を保つ保持項です。$J=K=1$ を代入すると $Q^{n+1}=\\overline{Q^n}+0=\\overline{Q^n}$ となり、確かに反転します。たとえば $Q=0$、$J=K=1$ なら次のクロックエッジで $Q=1$、もう 1 回で 0 に戻ります。',
        ko: '기능표는 이렇게 읽습니다. $J=0,K=0$이면 유지 $Q^{n+1}=Q^n$, $J=0,K=1$이면 0으로 리셋, $J=1,K=0$이면 1로 세트, $J=1,K=1$이면 반전 $Q^{n+1}=\\overline{Q^n}$입니다. 특성 방정식 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$은 이 네 줄을 응축한 것입니다. 첫 항 $J\\overline{Q^n}$은 현재 상태가 0이고 $J=1$일 때 다음 상태를 1로 만드는 세트 항, 둘째 항 $\\overline{K}Q^n$은 현재 상태가 1이고 $K=0$일 때 1을 지키는 유지 항입니다. $J=K=1$을 넣으면 $Q^{n+1}=\\overline{Q^n}+0=\\overline{Q^n}$이 되어 정확히 반전합니다. 예를 들어 $Q=0$, $J=K=1$이면 다음 클록 에지에서 $Q=1$이 되고, 한 번 더 오면 0으로 돌아갑니다.',
      },
    },
    {
      title: { zh: '③ 为什么要边沿触发：空翻（race-around）与主从结构', en: '③ Why edge triggering: race-around and master–slave structure', ja: '③ なぜエッジトリガか：空翻（レースアラウンド）と主従構成', ko: '③ 왜 에지 트리거인가: 공중 반전(레이스 어라운드)과 마스터-슬레이브 구조' },
      text: {
        zh: '如果只用门电路搭一个电平触发的 JK 反馈结构，当 $J=K=1$ 且时钟保持高电平时，输出每翻转一次就通过反馈再次改变输入条件，经过门延迟 $t_{pd}$ 后又翻转一次；只要时钟高电平比 $t_{pd}$ 长，一个时钟脉冲内就会翻转多次，最终状态取决于时钟结束的瞬间，这就是“空翻”（race-around）。工程上有两类解决办法：主从结构在时钟高电平期间由主锁存器采样，下降沿才让从锁存器把结果送到输出（脉冲触发）；真正的边沿触发器（如 74LS109A 的上升沿触发）用两级结构与边缘检测，只在时钟沿前瞬间采样 J、K，输出在沿后延迟 $t_{pd}$ 更新一次。无论哪种，正常使用时每个时钟周期最多翻转一次。',
        en: 'Suppose you build a level-triggered JK from gates with output feedback. When $J=K=1$ and the clock stays high, each output flip changes the fed-back condition and triggers another flip after a gate delay $t_{pd}$; as long as the high level lasts longer than $t_{pd}$, the output toggles many times in one clock pulse, and the final state depends on exactly when the clock ends — this is race-around. Two engineering fixes exist: a master–slave structure samples with the master while the clock is high and hands the result to the output through the slave on the falling edge (pulse triggering); a true edge-triggered design (like the rising-edge 74LS109A) uses two stages and edge detection to sample J and K only just before the active edge, updating the output once after $t_{pd}$. Either way, a properly used JK flips at most once per clock period.',
        ja: 'ゲートだけでレベルトリガの JK 帰還回路を作ると、$J=K=1$ でクロックが High の間、出力が反転するたびに帰還で入力条件が変わり、ゲート遅延 $t_{pd}$ の後にもう一度反転します。High レベルが $t_{pd}$ より長ければ 1 つのクロックパルスの中で何度も反転し、最終状態はクロックが終わる瞬間次第になります。これが「空翻」（レースアラウンド）です。対策は 2 つあります。主従構成では、クロック High の間にマスタがサンプルし、立ち下がりでスレーブが結果を出力へ送ります（パルストリガ）。真のエッジトリガ構成（74LS109A の立ち上がりトリガなど）は 2 段構成とエッジ検出により、有効エッジ直前の瞬間だけ J・K をサンプルし、出力はエッジ後 $t_{pd}$ で 1 回だけ更新します。いずれにせよ、正しく使えば 1 クロック周期に最大 1 回の反転です。',
        ko: '게이트만으로 레벨 트리거 JK 궤환 회로를 만들면 $J=K=1$이고 클록이 높은 동안 출력이 반전할 때마다 궤환으로 입력 조건이 다시 바뀌어, 게이트 지연 $t_{pd}$ 뒤에 또 반전합니다. 하이 레벨이 $t_{pd}$보다 길면 한 클록 펄스 안에서 여러 번 뒤집히고, 최종 상태는 클록이 끝나는 순간에 따라 달라집니다. 이것이 ‘공중 반전(레이스 어라운드)’입니다. 해결책은 두 가지입니다. 마스터-슬레이브 구조는 클록이 높은 동안 마스터가 샘플링하고 하강 에지에서 슬레이브가 결과를 출력으로 넘깁니다(펄스 트리거). 진정한 에지 트리거 구조(74LS109A의 상승 에지 등)는 두 단 구조와 에지 검출로 유효 에지 직전 순간에만 J, K를 샘플링하고 출력은 에지 뒤 $t_{pd}$ 만큼 지나 한 번만 갱신합니다. 어느 쪽이든 제대로 쓰면 클록 주기마다 최대 한 번만 반전합니다.',
      },
    },
    {
      title: { zh: '④ 波形与数值例：只在沿上更新，翻转就是二分频', en: '④ Waveform and numeric example: update only on the edge, and toggling divides by two', ja: '④ 波形と数値例：エッジだけで更新、反転は 2 分周', ko: '④ 파형과 수치 예: 에지에서만 갱신, 토글은 2분주' },
      text: {
        zh: '以 74LS109A 这样的上升沿触发器为例，设初态 $Q=0$。第 1 个上升沿前 $(J,K)=(1,0)$，则 $Q$ 置 1；第 2 个上升沿 $(0,0)$，保持 $Q=1$；第 3 个上升沿 $(0,1)$，清 0；第 4 个上升沿 $(1,1)$，翻转为 1；第 5 个上升沿仍为 $(1,1)$，翻转为 0；第 6 个上升沿 $(0,0)$，保持 0。两个时钟沿之间无论 J、K 怎么跳变，只要满足沿前后的建立/保持时间，都不影响本次状态。若一直令 $J=K=1$，则每来一个有效沿 $Q$ 就翻转一次，输出周期是时钟周期的 2 倍：例如 8 MHz 时钟得到 4 MHz 方波；把 4 级这样的触发器级联，输出频率为 $8\\text{ MHz}/2^4=500\\text{ kHz}$。',
        en: 'Take a rising-edge device such as the 74LS109A and start with $Q=0$. Before rising edge 1, $(J,K)=(1,0)$ sets $Q=1$; at edge 2, $(0,0)$ holds $Q=1$; at edge 3, $(0,1)$ clears it to 0; at edge 4, $(1,1)$ toggles it to 1; at edge 5, $(1,1)$ toggles it back to 0; at edge 6, $(0,0)$ holds 0. No matter how J and K jump between clock edges, they cannot affect the state as long as setup and hold around the edges are respected. If $J=K=1$ permanently, $Q$ flips on every active edge and its period is twice the clock period: an 8 MHz clock yields a 4 MHz square wave, and four such stages in cascade give $8\\text{ MHz}/2^4=500\\text{ kHz}$.',
        ja: '74LS109A のような立ち上がりエッジ素子で、初期状態を $Q=0$ とします。1 番目の立ち上がり前に $(J,K)=(1,0)$ なら $Q$ は 1 にセット。2 番目で $(0,0)$ なら $Q=1$ を保持。3 番目で $(0,1)$ なら 0 にリセット。4 番目で $(1,1)$ なら反転して 1。5 番目も $(1,1)$ なら反転して 0。6 番目で $(0,0)$ なら 0 を保持します。クロックエッジの間で J・K がどう動いても、エッジ前後のセットアップ・ホールド時間を満たしていれば状態には影響しません。常に $J=K=1$ なら有効エッジごとに $Q$ が反転し、出力周期はクロック周期の 2 倍になります。たとえば 8 MHz のクロックから 4 MHz の方形波が得られ、4 段縦続すると $8\\text{ MHz}/2^4=500\\text{ kHz}$ になります。',
        ko: '74LS109A 같은 상승 에지 소자로 초기 상태 $Q=0$에서 시작해 봅시다. 첫 번째 상승 에지 전에 $(J,K)=(1,0)$이면 $Q$가 1로 세트됩니다. 두 번째 에지에서 $(0,0)$이면 $Q=1$ 유지, 세 번째 에지에서 $(0,1)$이면 0으로 리셋, 네 번째 에지에서 $(1,1)$이면 반전해 1, 다섯 번째 에지에서도 $(1,1)$이면 반전해 0, 여섯 번째 에지에서 $(0,0)$이면 0을 유지합니다. 클록 에지 사이에 J, K가 어떻게 변해도 에지 앞뒤의 셋업·홀드 시간을 지키면 상태에 영향을 주지 않습니다. 계속 $J=K=1$이면 유효 에지마다 $Q$가 반전해 출력 주기가 클록 주기의 두 배가 됩니다. 예를 들어 8 MHz 클록에서 4 MHz 구형파를 얻고, 이런 단을 4개 직렬 연결하면 $8\\text{ MHz}/2^4=500\\text{ kHz}$가 됩니다.',
      },
    },
    {
      title: { zh: '⑤ 异步预置/清零与动态参数：谁优先、何时必须稳定', en: '⑤ Asynchronous preset/clear and dynamic parameters: priority and stability', ja: '⑤ 非同期プリセット／クリアと動的パラメータ：優先順位と安定条件', ko: '⑤ 비동기 프리셋/클리어와 동적 파라미터: 우선순위와 안정 조건' },
      text: {
        zh: '实际芯片（如 74LS109A）除了时钟、J、K 之外，还有两个低有效的异步控制端：$PRE′$（预置，置 1）和 $CLR′$（清零，清 0）。它们不依赖时钟，只要为低就立刻把 Q 置 1 或清 0，优先级高于时钟和 J、K；正常时钟工作时必须把两者都接高电平（或通过上拉电阻接高）。$PRE′$ 与 $CLR′$ 同时为低会让 $Q$ 和 $Q′$ 同时变成 1，属于禁止状态，同时撤去时同样会发生竞争。同步工作时则要满足动态参数：J、K 在有效时钟沿前至少稳定 $t_{SU}$（建立时间）、沿后保持 $t_H$（保持时间），输出在沿后经过 $t_{pd}$ 才更新；违反 $t_{SU}$/$t_H$ 可能使触发器进入亚稳态。74LS109A 是上升沿触发、带预置和清零的双 JK；74LS112 是下降沿触发、带预置和清零的双 JK；74LS73A 是下降沿触发、只有异步清零而没有预置。',
        en: 'Real ICs such as the 74LS109A have two active-low asynchronous controls besides clock, J and K: $PRE′$ (preset to 1) and $CLR′$ (clear to 0). They ignore the clock: pulling one low immediately forces Q to 1 or 0, with priority over the clock and J/K. For normal clocked operation both must be tied high (or pulled high through resistors). Asserting $PRE′$ and $CLR′$ low together forces both $Q$ and $Q′$ to 1, a forbidden state, and releasing them together causes a race. For clocked operation, J and K must be stable for at least $t_{SU}$ before the active edge and held for $t_H$ after it, and Q updates $t_{pd}$ after the edge; violating $t_{SU}$/$t_H$ can drive the flip-flop metastable. The 74LS109A is a dual rising-edge JK with preset and clear; the 74LS112 is a dual falling-edge JK with preset and clear; the 74LS73A is a dual falling-edge JK with asynchronous clear only, no preset.',
        ja: '実物の IC（74LS109A など）には、クロック・J・K のほかにアクティブ Low の非同期制御端が 2 つあります。$PRE′$（プリセット、1 にする）と $CLR′$（クリア、0 にする）です。これらはクロックに依存せず、Low にすれば即座に Q を 1 または 0 にし、クロックや J・K より優先されます。通常のクロック動作では両方を High に固定（またはプルアップ抵抗で High に）します。$PRE′$ と $CLR′$ を同時に Low にすると $Q$ と $Q′$ がともに 1 になる禁止状態になり、同時に解除すれば競合します。同期動作では動的パラメータを守る必要があります。J・K は有効クロックエッジの前に $t_{SU}$（セットアップ時間）以上安定し、エッジ後に $t_H$（ホールド時間）以上保持され、出力はエッジ後 $t_{pd}$ で更新されます。$t_{SU}$/$t_H$ を破ると準安定状態になるおそれがあります。74LS109A は立ち上がりエッジ・プリセット／クリア付きの 2 回路 JK、74LS112 は立ち下がりエッジ・プリセット／クリア付きの 2 回路 JK、74LS73A は立ち下がりエッジで非同期クリアのみ、プリセットなしの 2 回路 JK です。',
        ko: '실제 칩(74LS109A 등)에는 클록, J, K 외에 액티브 로우 비동기 제어 단자 두 개가 있습니다. $PRE′$(프리셋, 1로 만들기)와 $CLR′$(클리어, 0으로 만들기)입니다. 이들은 클록과 무관하게 로우가 되면 즉시 Q를 1 또는 0으로 만들며 클록과 J/K보다 우선합니다. 정상적인 클록 동작에서는 둘 다 하이로 고정하거나 풀업 저항으로 하이에 연결해야 합니다. $PRE′$와 $CLR′$를 동시에 로우로 만들면 $Q$와 $Q′$가 모두 1이 되는 금지 상태가 되고, 동시에 풀면 경합이 일어납니다. 동기 동작에서는 동적 파라미터를 지켜야 합니다. J, K는 유효 클록 에지 전에 최소 $t_{SU}$(셋업 시간) 동안 안정하고 에지 뒤 $t_H$(홀드 시간) 동안 유지되어야 하며, 출력은 에지 뒤 $t_{pd}$ 만큼 지나 갱신됩니다. $t_{SU}$/$t_H$를 어기면 준안정 상태에 빠질 수 있습니다. 74LS109A는 상승 에지, 프리셋/클리어가 있는 2회로 JK이고, 74LS112는 하강 에지, 프리셋/클리어가 있는 2회로 JK이며, 74LS73A는 하강 에지에 비동기 클리어만 있고 프리셋이 없는 2회로 JK입니다.',
      },
    },
    {
      title: { zh: '⑥ 功能转换与系统应用：一个触发器搭出各种时序单元', en: '⑥ Conversions and system uses: one flip-flop, many sequential cells', ja: '⑥ 機能変換とシステム応用：1 つの FF から各種の順序セルへ', ko: '⑥ 기능 변환과 시스템 활용: 플립플롭 하나로 여러 순차 셀 만들기' },
      text: {
        zh: 'JK 是“万能”触发器，通过简单连线就能变成其他类型：令 $J=D$、$K=\\overline{D}$，因为 J、K 永远相反，翻转功能被禁用，$D=1$ 时置 1、$D=0$ 时清 0，即 $Q^{n+1}=D$，得到 D 触发器；令 $J=K=T$ 得到 T 触发器（$T=0$ 保持、$T=1$ 翻转）；把 J、K 都接 1 就是 $T′=1$ 的二分频器。反过来，用 D 触发器实现 JK 需令 $D=J\\overline{Q^n}+\\overline{K}Q^n$，实现 T 需令 $D=T\\oplus Q^n$。系统中最典型的用法是分频与计数：每个 $J=K=1$ 的触发器把频率除以 2，$n$ 级级联可得到 $2^n$ 分频和 $n$ 位二进制计数（4 级有 16 个状态，8 MHz 经 4 级得 500 kHz）；同步计数器、状态机和启停标志则用组合逻辑根据现态计算各触发器的 J、K，设计题按激励表逐位求 J、K 即可。',
        en: 'The JK is a “universal” flip-flop that becomes other types with simple wiring: set $J=D$ and $K=\\overline{D}$; since J and K are always opposite, toggling is disabled, $D=1$ sets and $D=0$ resets, giving $Q^{n+1}=D$, a D flip-flop. Set $J=K=T$ for a T flip-flop ($T=0$ holds, $T=1$ toggles), and tie both high for a $T′=1$ divide-by-2 stage. Conversely, a D flip-flop emulates JK with $D=J\\overline{Q^n}+\\overline{K}Q^n$ and emulates T with $D=T\\oplus Q^n$. The classic system use is frequency division and counting: each $J=K=1$ stage divides by 2, so $n$ cascaded stages give division by $2^n$ and an $n$-bit binary count (four stages have 16 states; 8 MHz becomes 500 kHz after four). Synchronous counters, state machines and run flags compute each stage’s J and K from the present state with combinational logic; in design problems, derive J and K bit by bit from the excitation table.',
        ja: 'JK は「万能」フリップフロップで、簡単な配線で他の型になります。$J=D$、$K=\\overline{D}$ とすれば J と K は常に反対なので反転機能が無効になり、$D=1$ でセット、$D=0$ でリセットとなって $Q^{n+1}=D$、D フリップフロップになります。$J=K=T$ なら T フリップフロップ（$T=0$ 保持、$T=1$ 反転）、両方を 1 に固定すれば $T′=1$ の 2 分周段です。逆に D フリップフロップで JK を実現するには $D=J\\overline{Q^n}+\\overline{K}Q^n$、T を実現するには $D=T\\oplus Q^n$ とします。代表的な応用は分周と計数です。$J=K=1$ の段は 1 段で 2 分周なので、$n$ 段縦続すれば $2^n$ 分周と $n$ ビットのバイナリ計数が得られます（4 段で 16 状態、8 MHz は 4 段で 500 kHz）。同期カウンタ・状態機械・運転フラグでは、現状態から組合せ論理で各段の J・K を計算します。設計問題では励起表に従ってビットごとに J・K を求めます。',
        ko: 'JK는 ‘만능’ 플립플롭이라 간단한 배선으로 다른 형이 됩니다. $J=D$, $K=\\overline{D}$로 두면 J와 K가 항상 반대라 토글 기능이 꺼지고, $D=1$이면 세트, $D=0$이면 리셋이 되어 $Q^{n+1}=D$, 곧 D 플립플롭이 됩니다. $J=K=T$면 T 플립플롭($T=0$ 유지, $T=1$ 반전), 둘 다 1에 묶으면 $T′=1$인 2분주 단입니다. 반대로 D 플립플롭으로 JK를 만들려면 $D=J\\overline{Q^n}+\\overline{K}Q^n$, T를 만들려면 $D=T\\oplus Q^n$으로 둡니다. 대표적인 시스템 활용은 분주와 계수입니다. $J=K=1$인 단은 한 단에 2분주이므로 $n$단을 직렬 연결하면 $2^n$분주와 $n$비트 이진 계수를 얻습니다(4단이면 16개 상태, 8 MHz는 4단을 거쳐 500 kHz). 동기 카운터, 상태 기계, 운전 플래그는 현재 상태에서 조합 논리로 각 단의 J, K를 계산하며, 설계 문제에서는 여기표를 따라 비트별로 J, K를 구합니다.',
      },
    },
  ],
  pins: [
    {
      name: '1CLK',
      role: {
        zh: '时钟输入：74LS109A 为上升沿有效，只有上升沿到来前瞬间的 J、K 决定次态；沿与沿之间 J、K 的变化被忽略（74LS112 / 74LS73A 则为下降沿有效）。',
        en: 'Clock input: the 74LS109A triggers on the rising edge, so only J and K just before that edge decide the next state; changes between edges are ignored (the 74LS112 / 74LS73A trigger on the falling edge).',
        ja: 'クロック入力。74LS109A は立ち上がりエッジ有効で、その直前の瞬間の J・K だけが次状態を決めます。エッジ間の J・K の変化は無視されます（74LS112 / 74LS73A は立ち下がりエッジ有効）。',
        ko: '클록 입력. 74LS109A는 상승 에지 유효라 그 직전 순간의 J, K만이 다음 상태를 결정하며, 에지 사이의 J, K 변화는 무시됩니다(74LS112 / 74LS73A는 하강 에지 유효).',
      },
    },
    {
      name: '1J',
      role: {
        zh: 'J 输入（置位/翻转控制）：$J=1,K=0$ 时在有效沿把 $Q$ 置 1；$J=K=1$ 时与 K 一起命令翻转；$J=0$ 时不置位。',
        en: 'J input (set/toggle control): with $J=1,K=0$ the active edge sets $Q$ to 1; with $J=K=1$ it commands a toggle together with K; with $J=0$ it does not set.',
        ja: 'J 入力（セット／反転制御）。$J=1,K=0$ なら有効エッジで $Q$ を 1 にセットし、$J=K=1$ なら K とともに反転を指示します。$J=0$ ではセットしません。',
        ko: 'J 입력(세트/토글 제어). $J=1,K=0$이면 유효 에지에서 $Q$를 1로 세트하고, $J=K=1$이면 K와 함께 토글을 지시하며, $J=0$이면 세트하지 않습니다.',
      },
    },
    {
      name: '1K',
      role: {
        zh: 'K 输入（复位/翻转控制）：$K=1,J=0$ 时在有效沿把 $Q$ 清 0；$J=K=1$ 时与 J 一起命令翻转；$K=0$ 时不复位。',
        en: 'K input (reset/toggle control): with $K=1,J=0$ the active edge clears $Q$ to 0; with $J=K=1$ it commands a toggle together with J; with $K=0$ it does not reset.',
        ja: 'K 入力（リセット／反転制御）。$K=1,J=0$ なら有効エッジで $Q$ を 0 にリセットし、$J=K=1$ なら J とともに反転を指示します。$K=0$ ではリセットしません。',
        ko: 'K 입력(리셋/토글 제어). $K=1,J=0$이면 유효 에지에서 $Q$를 0으로 리셋하고, $J=K=1$이면 J와 함께 토글을 지시하며, $K=0$이면 리셋하지 않습니다.',
      },
    },
    {
      name: '1PRE′',
      role: {
        zh: '异步预置（低有效）：$PRE′=0$ 时立即把 $Q$ 置 1，不受时钟和 J、K 影响；不用时必须接高电平。与 $CLR′$ 同时为低会迫使 $Q=Q′=1$（禁止）。',
        en: 'Asynchronous preset (active low): pulling $PRE′=0$ immediately forces $Q=1$, regardless of clock, J or K; tie it high when unused. Asserting it low together with $CLR′$ forces $Q=Q′=1$ (forbidden).',
        ja: '非同期プリセット（アクティブ Low）。$PRE′=0$ にするとクロックや J・K に関係なく即座に $Q=1$ になります。未使用時は High に固定します。$CLR′$ と同時に Low にすると $Q=Q′=1$ の禁止状態になります。',
        ko: '비동기 프리셋(액티브 로우). $PRE′=0$으로 만들면 클록이나 J, K와 무관하게 즉시 $Q=1$이 됩니다. 쓰지 않을 때는 하이에 고정합니다. $CLR′$와 동시에 로우로 만들면 $Q=Q′=1$인 금지 상태가 됩니다.',
      },
    },
    {
      name: '1CLR′',
      role: {
        zh: '异步清零（低有效）：$CLR′=0$ 时立即把 $Q$ 清 0，优先于时钟和 J、K；正常同步工作时必须接高电平。',
        en: 'Asynchronous clear (active low): pulling $CLR′=0$ immediately clears $Q$ to 0, with priority over clock, J and K; tie it high for normal clocked operation.',
        ja: '非同期クリア（アクティブ Low）。$CLR′=0$ にするとクロックや J・K より優先して即座に $Q=0$ になります。通常の同期動作では High に固定します。',
        ko: '비동기 클리어(액티브 로우). $CLR′=0$으로 만들면 클록과 J, K보다 우선해 즉시 $Q=0$이 됩니다. 정상적인 동기 동작에서는 하이로 고정합니다.',
      },
    },
    {
      name: '1Q / 1Q′',
      role: {
        zh: '互补输出：$1Q$ 为主输出，$1Q′$ 恒为它的反相；有效时钟沿后经过 $t_{pd}$ 更新。74LS109A 每片有两个独立通道（1 通道与 2 通道）。',
        en: 'Complementary outputs: $1Q$ is the main output and $1Q′$ is always its inverse; both update $t_{pd}$ after the active clock edge. Each 74LS109A contains two independent channels (1 and 2).',
        ja: '相補出力。$1Q$ が主出力で、$1Q′$ は常にその反転です。有効クロックエッジの後 $t_{pd}$ で更新されます。74LS109A は 1 パッケージに独立した 2 チャネル（1 と 2）を持ちます。',
        ko: '상보 출력. $1Q$가 주 출력이고 $1Q′$는 항상 그 반대이며, 유효 클록 에지 뒤 $t_{pd}$ 만큼 지나 갱신됩니다. 74LS109A는 한 패키지에 독립된 두 채널(1, 2)을 가집니다.',
      },
    },
    {
      name: 'VCC',
      role: {
        zh: '正电源：74LS109A 为 16 脚封装的 16 脚，要求 $5\\text{ V}\\pm5\\%$；引脚旁就近接 0.1 µF 去耦电容到地。',
        en: 'Positive supply: pin 16 of the 16-pin 74LS109A, requiring $5\\text{ V}\\pm5\\%$; place a 0.1 µF decoupling capacitor to ground close to the pin.',
        ja: '正電源。16 ピン パッケージの 74LS109A では 16 番ピンで、$5\\text{ V}\\pm5\\%$ が必要です。ピンの近くに 0.1 µF のデカップリングコンデンサを接地します。',
        ko: '양의 전원. 16핀 패키지 74LS109A의 16번 핀으로 $5\\text{ V}\\pm5\\%$가 필요하며, 핀 가까이에 0.1 µF 디커플링 커패시터를 접지로 연결합니다.',
      },
    },
    {
      name: 'GND',
      role: {
        zh: '参考地：16 脚封装的 8 脚（0 V），所有 TTL 输入电平以它为基准。',
        en: 'Ground reference: pin 8 of the 16-pin package (0 V); all TTL input levels are measured relative to it.',
        ja: '基準グラウンド。16 ピン パッケージでは 8 番ピン（0 V）で、すべての TTL 入力レベルはこれを基準に測ります。',
        ko: '기준 접지. 16핀 패키지의 8번 핀(0 V)이며 모든 TTL 입력 레벨이 이를 기준으로 측정됩니다.',
      },
    },
  ],
  specs: [
    {
      label: { zh: '典型型号 / 触发沿', en: 'Typical ICs / active edge', ja: '代表的な型番 / 有効エッジ', ko: '대표 모델 / 유효 에지' },
      value: {
        zh: '74LS109A：双路上升沿 JK，带异步 $PRE′$、$CLR′$；74LS112：双路下降沿，带 $PRE′$、$CLR′$；74LS73A：双路下降沿，仅异步 $CLR′$；74HC109 / 74HC112 为对应的高速 CMOS 型号',
        en: '74LS109A: dual rising-edge JK with async $PRE′$, $CLR′$; 74LS112: dual falling-edge with $PRE′$, $CLR′$; 74LS73A: dual falling-edge with async $CLR′$ only; 74HC109 / 74HC112 are the high-speed CMOS counterparts',
        ja: '74LS109A：2 回路立ち上がりエッジ JK、非同期 $PRE′$・$CLR′$ 付き。74LS112：2 回路立ち下がりエッジ、$PRE′$・$CLR′$ 付き。74LS73A：2 回路立ち下がりエッジ、非同期 $CLR′$ のみ。74HC109 / 74HC112 は対応する高速 CMOS 型',
        ko: '74LS109A: 2회로 상승 에지 JK, 비동기 $PRE′$·$CLR′$ 탑재. 74LS112: 2회로 하강 에지, $PRE′$·$CLR′$ 탑재. 74LS73A: 2회로 하강 에지, 비동기 $CLR′$만 탑재. 74HC109 / 74HC112는 대응하는 고속 CMOS 모델',
      },
    },
    {
      label: { zh: '电源与逻辑电平', en: 'Supply and logic levels', ja: '電源と論理レベル', ko: '전원과 논리 레벨' },
      value: {
        zh: '74LS109A：$5\\text{ V}\\pm5\\%$（4.75–5.25 V），TTL 电平 $V_{IH}\\ge2.0\\text{ V}$、$V_{IL}\\le0.8\\text{ V}$；74HC 系列：2–6 V，CMOS 电平',
        en: '74LS109A: $5\\text{ V}\\pm5\\%$ (4.75–5.25 V), TTL levels $V_{IH}\\ge2.0\\text{ V}$, $V_{IL}\\le0.8\\text{ V}$; 74HC family: 2–6 V, CMOS levels',
        ja: '74LS109A：$5\\text{ V}\\pm5\\%$（4.75〜5.25 V）、TTL レベル $V_{IH}\\ge2.0\\text{ V}$、$V_{IL}\\le0.8\\text{ V}$。74HC シリーズ：2〜6 V、CMOS レベル',
        ko: '74LS109A: $5\\text{ V}\\pm5\\%$(4.75~5.25 V), TTL 레벨 $V_{IH}\\ge2.0\\text{ V}$, $V_{IL}\\le0.8\\text{ V}$. 74HC 계열: 2~6 V, CMOS 레벨',
      },
    },
    {
      label: { zh: '逻辑功能', en: 'Logic function', ja: '論理機能', ko: '논리 기능' },
      value: {
        zh: '00 保持、01 清 0、10 置 1、11 翻转；特性方程 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$，无禁止输入组合；$J=K=1$ 时 $f_Q=f_{CLK}/2$',
        en: '00 hold, 01 reset, 10 set, 11 toggle; $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$ with no forbidden input; with $J=K=1$, $f_Q=f_{CLK}/2$',
        ja: '00 保持、01 リセット、10 セット、11 反転。$Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$ で禁止入力なし。$J=K=1$ のとき $f_Q=f_{CLK}/2$',
        ko: '00 유지, 01 리셋, 10 세트, 11 토글. $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$이며 금지 입력 없음. $J=K=1$이면 $f_Q=f_{CLK}/2$',
      },
    },
    {
      label: { zh: '动态特性', en: 'Dynamic characteristics', ja: '動的特性', ko: '동적 특성' },
      value: {
        zh: '边沿触发，每周期最多翻转一次；74LS 系列传输延迟约 20–40 ns 量级、最高时钟约数十 MHz；74HC 系列更快（数十至上百 MHz，具体查数据手册）；$t_{SU}$、$t_H$ 为纳秒量级',
        en: 'Edge-triggered, at most one toggle per cycle; 74LS propagation delay is roughly 20–40 ns with maximum clock in the tens of MHz; 74HC is faster (tens to around 100 MHz; check the datasheet); $t_{SU}$ and $t_H$ are in nanoseconds',
        ja: 'エッジトリガで 1 周期に最大 1 回反転。74LS の伝搬遅延は約 20〜40 ns 程度、最高クロックは数十 MHz 程度。74HC はさらに高速（数十〜100 MHz 程度、データシート参照）。$t_{SU}$・$t_H$ は ns オーダー',
        ko: '에지 트리거로 주기당 최대 한 번 반전. 74LS 전파 지연은 약 20~40 ns 수준, 최고 클록은 수십 MHz 수준. 74HC는 더 빠름(수십~100 MHz 수준, 데이터시트 확인). $t_{SU}$, $t_H$는 ns 단위',
      },
    },
    {
      label: { zh: '异步控制', en: 'Asynchronous controls', ja: '非同期制御', ko: '비동기 제어' },
      value: {
        zh: '$PRE′$、$CLR′$ 低有效、异步，优先于时钟；两者同时为低时 $Q=Q′=1$（禁止）；不用时都必须接高电平',
        en: '$PRE′$ and $CLR′$ are active-low, asynchronous and override the clock; both low forces $Q=Q′=1$ (forbidden); both must be tied high when unused',
        ja: '$PRE′$・$CLR′$ はアクティブ Low の非同期入力でクロックより優先。両方 Low で $Q=Q′=1$（禁止）。未使用時は両方 High に固定',
        ko: '$PRE′$, $CLR′$는 액티브 로우 비동기 입력으로 클록보다 우선. 둘 다 로우이면 $Q=Q′=1$(금지). 쓰지 않을 때는 둘 다 하이에 고정',
      },
    },
  ],
  formulas: [
    {
      title: { zh: '特性方程', en: 'Characteristic equation', ja: '特性方程式', ko: '특성 방정식' },
      tex: String.raw`Q^{n+1} = J\overline{Q^n} + \overline{K}Q^n`,
      note: {
        zh: '也写作 $Q^{n+1}=JQ′^n+K′Q^n$：第一项在 $Q^n=0,J=1$ 时置 1，第二项在 $Q^n=1,K=0$ 时保持 1；$J=K=1$ 时化为 $\\overline{Q^n}$（翻转），没有约束条件。',
        en: 'Also written $Q^{n+1}=JQ′^n+K′Q^n$: the first term sets to 1 when $Q^n=0,J=1$, the second holds 1 when $Q^n=1,K=0$; with $J=K=1$ it reduces to $\\overline{Q^n}$ (toggle). There is no constraint.',
        ja: '$Q^{n+1}=JQ′^n+K′Q^n$ とも書きます。第 1 項は $Q^n=0,J=1$ で 1 にセットし、第 2 項は $Q^n=1,K=0$ で 1 を保持します。$J=K=1$ では $\\overline{Q^n}$（反転）に帰着し、制約条件はありません。',
        ko: '$Q^{n+1}=JQ′^n+K′Q^n$으로도 씁니다. 첫 항은 $Q^n=0,J=1$일 때 1로 세트하고, 둘째 항은 $Q^n=1,K=0$일 때 1을 유지합니다. $J=K=1$이면 $\\overline{Q^n}$(반전)으로 줄어들며 제약 조건이 없습니다.',
      },
    },
    {
      title: { zh: '四种功能（保持 / 清 0 / 置 1 / 翻转）', en: 'The four functions (hold / reset / set / toggle)', ja: '4 つの機能（保持／リセット／セット／反転）', ko: '네 가지 기능(유지/리셋/세트/토글)' },
      tex: String.raw`Q^{n+1} = \begin{cases} Q^n, & J=0,\ K=0 \\ 0, & J=0,\ K=1 \\ 1, & J=1,\ K=0 \\ \overline{Q^n}, & J=1,\ K=1 \end{cases}`,
      note: {
        zh: '与 SR 锁存器不同，$J=K=1$ 是合法且最有用的翻转命令；再配合边沿触发，每个时钟周期最多翻转一次。',
        en: 'Unlike an SR latch, $J=K=1$ is a legal and very useful toggle command; combined with edge triggering, the output flips at most once per clock cycle.',
        ja: 'SR ラッチと違い、$J=K=1$ は正当で最も有用な反転命令です。エッジトリガと組み合わせることで 1 クロック周期に最大 1 回の反転になります。',
        ko: 'SR 래치와 달리 $J=K=1$은 합법적이고 매우 유용한 토글 명령입니다. 에지 트리거와 결합하면 클록 주기당 최대 한 번만 반전합니다.',
      },
    },
    {
      title: { zh: '激励表（设计同步时序电路用）', en: 'Excitation table (for synchronous design)', ja: '励起表（同期順序回路の設計用）', ko: '여기표(동기 순차 회로 설계용)' },
      tex: String.raw`\begin{array}{c|cc} Q^n \to Q^{n+1} & J & K \\ \hline 0 \to 0 & 0 & \times \\ 0 \to 1 & 1 & \times \\ 1 \to 0 & \times & 1 \\ 1 \to 1 & \times & 0 \end{array}`,
      note: {
        zh: '$\\times$ 是无关项，可任取 0 或 1 使卡诺图更简：$0\\to0$ 至少令 $J=0$，$0\\to1$ 至少令 $J=1$，$1\\to0$ 至少令 $K=1$，$1\\to1$ 至少令 $K=0$。',
        en: '$\\times$ is a don’t-care, freely chosen as 0 or 1 to simplify the Karnaugh map: $0\\to0$ requires at least $J=0$, $0\\to1$ at least $J=1$, $1\\to0$ at least $K=1$, and $1\\to1$ at least $K=0$.',
        ja: '$\\times$ は無関係項で、カルノー図を簡単にするために 0 でも 1 でも選べます。$0\\to0$ は少なくとも $J=0$、$0\\to1$ は $J=1$、$1\\to0$ は $K=1$、$1\\to1$ は $K=0$ が必要です。',
        ko: '$\\times$는 무관항이라 카르노 맵을 간단히 하도록 0이나 1을 자유롭게 고릅니다. $0\\to0$은 최소한 $J=0$, $0\\to1$은 $J=1$, $1\\to0$은 $K=1$, $1\\to1$은 $K=0$이 필요합니다.',
      },
    },
    {
      title: { zh: '翻转与二分频（J=K=1）', en: 'Toggle and divide-by-2 (J=K=1)', ja: '反転と 2 分周（J=K=1）', ko: '토글과 2분주(J=K=1)' },
      tex: String.raw`J=K=1:\qquad Q^{n+1}=\overline{Q^n},\qquad f_Q=\frac{f_{CLK}}{2}`,
      note: {
        zh: '每个有效时钟沿翻转一次，输出为占空比 50% 的方波，频率是时钟的一半；$n$ 级级联可得到 $2^n$ 分频。',
        en: 'The output flips once per active clock edge, producing a 50% duty square wave at half the clock frequency; $n$ cascaded stages divide by $2^n$.',
        ja: '有効クロックエッジごとに 1 回反転し、デューティ比 50% の方形波をクロックの半分の周波数で出力します。$n$ 段縦続で $2^n$ 分周になります。',
        ko: '유효 클록 에지마다 한 번 반전해 듀티비 50% 구형파를 클록 주파수의 절반으로 출력합니다. $n$단을 직렬 연결하면 $2^n$분주가 됩니다.',
      },
    },
    {
      title: { zh: '功能转换（JK 与 D、T 互换）', en: 'Conversions between JK, D and T', ja: '機能変換（JK と D・T の相互変換）', ko: '기능 변환(JK와 D, T 상호 변환)' },
      tex: String.raw`\text{JK}\to\text{D}:\ J=D,\ K=\overline{D};\qquad \text{JK}\to\text{T}:\ J=K=T`,
      note: {
        zh: '反向转换：D→JK 令 $D=J\\overline{Q^n}+\\overline{K}Q^n$；D→T 令 $D=T\\oplus Q^n$；T→D 令 $T=D\\oplus Q^n$。令 $J=K=1$ 即得 $T′=1$ 的翻转触发器。',
        en: 'The reverse directions: D→JK uses $D=J\\overline{Q^n}+\\overline{K}Q^n$; D→T uses $D=T\\oplus Q^n$; T→D uses $T=D\\oplus Q^n$. Tying $J=K=1$ gives the $T′=1$ toggle flip-flop.',
        ja: '逆方向は、D→JK が $D=J\\overline{Q^n}+\\overline{K}Q^n$、D→T が $D=T\\oplus Q^n$、T→D が $T=D\\oplus Q^n$ です。$J=K=1$ に固定すれば $T′=1$ の反転フリップフロップになります。',
        ko: '반대 방향은 D→JK가 $D=J\\overline{Q^n}+\\overline{K}Q^n$, D→T가 $D=T\\oplus Q^n$, T→D가 $T=D\\oplus Q^n$입니다. $J=K=1$로 고정하면 $T′=1$인 반전 플립플롭이 됩니다.',
      },
    },
  ],
  applications: [
    {
      title: { zh: '二分频与时钟分频链', en: 'Divide-by-2 and clock-divider chains', ja: '2 分周とクロック分周チェーン', ko: '2분주와 클록 분주 체인' },
      text: {
        zh: '把 $J$、$K$ 都接高电平，每个有效时钟沿输出翻转一次，得到频率为时钟一半、占空比 50% 的方波。把 $n$ 级触发器级联（前级输出作后级时钟）就得到 $2^n$ 分频：例如 8 MHz 经 4 级后为 500 kHz，常用于从高频晶振得到系统所需的低速时钟。',
        en: 'Tie $J$ and $K$ high and the output flips on every active clock edge, giving a 50% duty square wave at half the clock frequency. Cascade $n$ stages (each output clocks the next) to divide by $2^n$: 8 MHz through four stages becomes 500 kHz, a common way to derive slower system clocks from a fast crystal.',
        ja: '$J$、$K$ をともに High にすると有効クロックエッジごとに出力が反転し、クロックの半分の周波数・デューティ比 50% の方形波が得られます。$n$ 段を縦続（前段出力を次段クロックに）すれば $2^n$ 分周となり、たとえば 8 MHz を 4 段通せば 500 kHz です。高速な水晶発振子から低速のシステムクロックを作るのによく使われます。',
        ko: '$J$, $K$를 모두 하이에 묶으면 유효 클록 에지마다 출력이 반전해 클록 주파수의 절반, 듀티비 50%인 구형파를 얻습니다. $n$단을 직렬 연결(앞 단 출력을 다음 단 클록으로)하면 $2^n$분주가 되며, 예를 들어 8 MHz를 4단 통과시키면 500 kHz가 됩니다. 빠른 수정 발진자에서 느린 시스템 클록을 만드는 데 흔히 씁니다.',
      },
    },
    {
      title: { zh: '计数器与状态机', en: 'Counters and state machines', ja: 'カウンタと状態機械', ko: '카운터와 상태 기계' },
      text: {
        zh: '把多级 $J=K=1$ 的 JK 触发器级联，就是异步（行波）二进制计数器，$n$ 级可计 $2^n$ 个状态；若所有触发器共用同一个时钟，再用组合逻辑按激励表求出每级的 J、K，就构成同步计数器或有限状态机。4 个 JK 触发器可表示 16 个状态，模 10 计数器也只需 4 个触发器。',
        en: 'Cascading several $J=K=1$ JK stages gives an asynchronous (ripple) binary counter with $2^n$ states for $n$ stages. Sharing one clock across all stages and deriving each J and K from the excitation table gives a synchronous counter or finite state machine. Four JK flip-flops represent 16 states, and even a mod-10 counter needs only four.',
        ja: '$J=K=1$ の JK フリップフロップを複数段縦続すると非同期（リップル）バイナリカウンタになり、$n$ 段で $2^n$ 状態を数えます。すべての段に同じクロックを入れ、励起表から組合せ論理で各段の J・K を求めれば同期カウンタや有限状態機械になります。JK フリップフロップ 4 個で 16 状態を表せ、10 進（モジュロ 10）カウンタも 4 個で足ります。',
        ko: '$J=K=1$인 JK 플립플롭 여러 단을 직렬 연결하면 비동기(리플) 이진 카운터가 되어 $n$단으로 $2^n$개 상태를 셉니다. 모든 단에 같은 클록을 넣고 여기표에서 조합 논리로 각 단의 J, K를 구하면 동기 카운터나 유한 상태 기계가 됩니다. JK 플립플롭 4개면 16개 상태를 표현하고, 모듈로 10 카운터도 4개면 충분합니다.',
      },
    },
    {
      title: { zh: '启停标志与单键翻转控制', en: 'Run flags and push-on/push-off control', ja: '運転フラグと単一ボタンでのトグル制御', ko: '운전 플래그와 단일 버튼 토글 제어' },
      text: {
        zh: '一路 $J$ 接启动脉冲、$K$ 接停止脉冲，两者都不来时触发器保持状态，可实现“启动后一直运行、停止后保持停机”的 RUN 标志，且启动和停止同时到来时按翻转处理，不会出现 SR 锁存器的禁止态。若把 $J=K=1$ 并把消抖后的按键脉冲接到时钟端，每按一次状态翻转一次，就是一个自锁开关（电子式 push-on/push-off）。',
        en: 'Feed a start pulse to $J$ and a stop pulse to $K$: with neither asserted the flip-flop holds, giving a RUN flag that stays on after start and off after stop; if start and stop arrive together it simply toggles instead of hitting a forbidden state. With $J=K=1$ and a debounced push-button clock, each press toggles the state once, forming an electronic push-on/push-off switch.',
        ja: '開始パルスを $J$ に、停止パルスを $K$ に入れれば、どちらも来ない間は状態を保持するので、「開始後は運転継続、停止後は停止を保持」する RUN フラグを作れます。開始と停止が同時に来ても反転として扱われ、SR ラッチの禁止状態になりません。$J=K=1$ にしてチャタリング除去済みのボタンパルスをクロックに入れれば、押すたびに 1 回反転する電子式の押しボタンスイッチ（押すたびにオン／オフ）になります。',
        ko: '시작 펄스를 $J$에, 정지 펄스를 $K$에 넣으면 둘 다 오지 않을 때 상태를 유지하므로 ‘시작하면 계속 운전, 정지하면 정지 유지’인 RUN 플래그를 만들 수 있고, 시작과 정지가 동시에 와도 토글로 처리되어 SR 래치의 금지 상태가 생기지 않습니다. $J=K=1$로 두고 채터링을 제거한 버튼 펄스를 클록에 넣으면 누를 때마다 한 번씩 반전하는 전자식 누름-켜짐/꺼짐 스위치가 됩니다.',
      },
    },
    {
      title: { zh: '触发器功能转换：当作 D 或 T 触发器用', en: 'Function conversion: using a JK as a D or T flip-flop', ja: '機能変換：D や T フリップフロップとして使う', ko: '기능 변환: D 또는 T 플립플롭으로 사용' },
      text: {
        zh: '手头只有 JK 触发器时，只要外加一根反相器就能得到 D 触发器（$J=D$、$K=\\overline{D}$），把 J、K 短接就得到 T 触发器（$J=K=T$），两者都接高就是二分频。一片 74LS109A 内含两个独立的 JK 通道，可以一路作 D 触发器暂存数据、另一路作二分频，也可以两路一起组成 2 位同步计数器，硬件利用率很高。',
        en: 'If only JK flip-flops are available, one inverter turns a stage into a D flip-flop ($J=D$, $K=\\overline{D}$), tying J and K together makes a T flip-flop ($J=K=T$), and tying both high gives a divide-by-2 stage. A single 74LS109A holds two independent JK channels, so one can serve as a D flip-flop and the other as a divide-by-2, or the pair can form a 2-bit synchronous counter.',
        ja: '手元に JK フリップフロップしかない場合でも、インバータ 1 個で D フリップフロップ（$J=D$、$K=\\overline{D}$）、J と K を短絡で T フリップフロップ（$J=K=T$）、両方 High で 2 分周段になります。74LS109A は独立した JK チャネルを 2 つ内蔵するので、片方を D フリップフロップ、もう片方を 2 分周に使ったり、2 つで 2 ビット同期カウンタを作ったりでき、ハードウェアを有効に使えます。',
        ko: 'JK 플립플롭만 있어도 인버터 하나로 D 플립플롭($J=D$, $K=\\overline{D}$), J와 K를 묶으면 T 플립플롭($J=K=T$), 둘 다 하이로 두면 2분주 단이 됩니다. 74LS109A 한 개에는 독립된 JK 채널 두 개가 들어 있어, 한쪽은 D 플립플롭으로, 다른 쪽은 2분주로 쓰거나 둘을 합쳐 2비트 동기 카운터를 만들 수 있어 하드웨어 활용도가 높습니다.',
      },
    },
  ],
  pitfalls: [
    {
      title: { zh: '搞错触发沿（上升沿还是下降沿）', en: 'Getting the active clock edge wrong', ja: '有効クロックエッジ（立ち上がり／立ち下がり）を間違える', ko: '유효 클록 에지(상승/하강)를 잘못 잡기' },
      text: {
        zh: '74LS109A 是上升沿触发，74LS112 和 74LS73A 是下降沿触发；逻辑符号时钟端有小圆圈（或三角加圆圈）表示下降沿，没有圆圈表示上升沿。波形题里在错误的沿采样，整张 Q 波形会错开半个周期；动笔前先确认型号和逻辑符号。',
        en: 'The 74LS109A triggers on the rising edge, while the 74LS112 and 74LS73A trigger on the falling edge; a bubble on the clock input of the logic symbol marks falling-edge triggering, and no bubble means rising edge. Sampling on the wrong edge shifts the whole Q waveform by half a period, so confirm the part number and symbol before drawing.',
        ja: '74LS109A は立ち上がりエッジ、74LS112 と 74LS73A は立ち下がりエッジです。論理記号のクロック入力に丸（または三角＋丸）があれば立ち下がり、なければ立ち上がりを表します。間違ったエッジでサンプルすると Q の波形全体が半周期ずれます。描く前に型番と記号を確認しましょう。',
        ko: '74LS109A는 상승 에지, 74LS112와 74LS73A는 하강 에지입니다. 논리 기호의 클록 입력에 동그라미(또는 삼각형+동그라미)가 있으면 하강 에지, 없으면 상승 에지입니다. 잘못된 에지에서 샘플링하면 Q 파형 전체가 반 주기 어긋나므로, 그리기 전에 모델과 기호를 확인하세요.',
      },
    },
    {
      title: { zh: '把异步 PRE′、CLR′ 当同步输入或悬空', en: 'Treating async PRE′/CLR′ as synchronous or leaving them floating', ja: '非同期 $PRE′$・$CLR′$ を同期入力扱いしたり浮かせたりする', ko: '비동기 $PRE′$, $CLR′$를 동기 입력으로 보거나 떠 있게 두기' },
      text: {
        zh: '$PRE′$、$CLR′$ 一旦为低就立即生效、优先于时钟，不需要等时钟沿；正常时钟工作时两者都必须接高电平（TTL 输入悬空虽等效为高，但易受干扰，不推荐）。两者同时为低会使 $Q=Q′=1$，同时撤去时还会竞争，设计中应避免。',
        en: 'A low on $PRE′$ or $CLR′$ acts immediately and overrides the clock — no clock edge is needed. For normal clocked operation both must be tied high (a floating TTL input behaves as high but picks up noise, so do not rely on it). Asserting both low forces $Q=Q′=1$ and releasing them together causes a race, so avoid that combination in design.',
        ja: '$PRE′$・$CLR′$ は Low になった瞬間にクロックより優先して動作し、クロックエッジを待ちません。通常のクロック動作では両方を High に固定します（TTL 入力の浮きは High 相当ですがノイズを拾うので頼ってはいけません）。両方 Low にすると $Q=Q′=1$ になり、同時解除で競合するので設計では避けます。',
        ko: '$PRE′$, $CLR′$는 로우가 되는 즉시 클록보다 우선해 동작하며 클록 에지를 기다리지 않습니다. 정상 클록 동작에서는 둘 다 하이로 고정해야 합니다(TTL 입력이 떠 있으면 하이처럼 보이지만 노이즈를 타므로 의존하면 안 됩니다). 둘 다 로우로 만들면 $Q=Q′=1$이 되고 동시에 풀면 경합하므로 설계에서 피해야 합니다.',
      },
    },
    {
      title: { zh: '在时钟高电平期间连续翻转（空翻）的误解', en: 'Expecting multiple toggles during one clock level (race-around)', ja: 'クロック High 期間に連続反転（空翻）すると誤解する', ko: '클록 하이 구간에 연속 반전(공중 반전)한다고 오해하기' },
      text: {
        zh: '空翻是电平触发反馈结构的毛病；边沿 JK 触发器每个时钟周期只在有效沿翻转一次，绝不会因为时钟高电平持续很久就翻转很多次。画波形时只需在每个有效沿按沿前瞬间的 J、K 更新一次 Q，其余时间 Q 保持不变（只差一个 $t_{pd}$ 的延迟）。',
        en: 'Race-around is a defect of level-triggered feedback structures. An edge-triggered JK flips once per clock period at the active edge and never toggles repeatedly just because the clock stays high for a long time. When drawing waveforms, update Q once at each active edge using J and K just before it, and hold Q at all other times (apart from the $t_{pd}$ delay).',
        ja: '空翻はレベルトリガ帰還回路の欠点です。エッジトリガ JK は 1 クロック周期に有効エッジで 1 回だけ反転し、クロック High が長く続くからといって何度も反転することはありません。波形を描くときは、各有効エッジで直前の J・K により Q を 1 回だけ更新し、それ以外の時間は Q を一定に保ちます（$t_{pd}$ の遅れだけ生じます）。',
        ko: '공중 반전은 레벨 트리거 궤환 구조의 결함입니다. 에지 트리거 JK는 클록 주기마다 유효 에지에서 한 번만 반전하며, 클록 하이가 오래 지속된다고 여러 번 뒤집히지 않습니다. 파형을 그릴 때는 각 유효 에지마다 직전의 J, K로 Q를 한 번만 갱신하고 그 밖의 시간에는 Q를 일정하게 유지합니다($t_{pd}$만큼 지연).',
      },
    },
    {
      title: { zh: '特性方程与激励表写反', en: 'Mixing up the characteristic equation or excitation table', ja: '特性方程式や励起表を書き間違える', ko: '특성 방정식이나 여기표를 뒤집어 쓰기' },
      text: {
        zh: '特性方程是 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$，不是 $JQ^n+K\\overline{Q^n}$；激励表要对着“现态→次态”查：$0\\to0$ 令 $J=0$（$K$ 为任意）、$0\\to1$ 令 $J=1$、$1\\to0$ 令 $K=1$、$1\\to1$ 令 $K=0$。设计题中把 $Q$ 与 $Q′$ 代入颠倒，会得到完全错误的 J、K 方程。',
        en: 'The characteristic equation is $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$, not $JQ^n+K\\overline{Q^n}$. Read the excitation table by transition: $0\\to0$ uses $J=0$ ($K$ arbitrary), $0\\to1$ uses $J=1$, $1\\to0$ uses $K=1$, and $1\\to1$ uses $K=0$. Swapping $Q$ and $Q′$ in the design equations produces completely wrong J and K logic.',
        ja: '特性方程式は $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$ であり、$JQ^n+K\\overline{Q^n}$ ではありません。励起表は「現状態→次状態」で引きます。$0\\to0$ は $J=0$（$K$ は任意）、$0\\to1$ は $J=1$、$1\\to0$ は $K=1$、$1\\to1$ は $K=0$ です。設計で $Q$ と $Q′$ を入れ替えると J・K の式がまったく別物になります。',
        ko: '특성 방정식은 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$이며 $JQ^n+K\\overline{Q^n}$가 아닙니다. 여기표는 ‘현재 상태→다음 상태’로 찾습니다. $0\\to0$은 $J=0$($K$는 임의), $0\\to1$은 $J=1$, $1\\to0$은 $K=1$, $1\\to1$은 $K=0$입니다. 설계에서 $Q$와 $Q′$를 바꿔 넣으면 J, K 식이 완전히 달라집니다.',
      },
    },
  ],
  examTips: {
    zh: [
      '功能表：00 保持、01 清 0、10 置 1、11 翻转；特性方程 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$，没有约束条件。',
      '激励表：$0\\to0$ 用 $J=0,K=\\times$；$0\\to1$ 用 $J=1,K=\\times$；$1\\to0$ 用 $J=\\times,K=1$；$1\\to1$ 用 $J=\\times,K=0$。设计题把 $\\times$ 当无关项化简卡诺图。',
      '波形题：只在有效时钟沿（74LS109A 为上升沿）按沿前瞬间的 J、K 更新一次 Q；两沿之间 J、K 怎么变都不影响 Q；$PRE′$、$CLR′$ 异步优先。',
      '分频与转换：$J=K=1$ 时每个有效沿翻转，$f_Q=f_{CLK}/2$，$n$ 级得 $2^n$ 分频；JK→D 用 $J=D,K=\\overline{D}$，JK→T 用 $J=K=T$，D→T 用 $D=T\\oplus Q^n$。',
    ],
    en: [
      'Function table: 00 hold, 01 reset, 10 set, 11 toggle; characteristic equation $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$, with no constraint.',
      'Excitation table: $0\\to0$ uses $J=0,K=\\times$; $0\\to1$ uses $J=1,K=\\times$; $1\\to0$ uses $J=\\times,K=1$; $1\\to1$ uses $J=\\times,K=0$. Treat $\\times$ as don’t-care when simplifying Karnaugh maps in design problems.',
      'Waveforms: update Q once at each active edge (rising for the 74LS109A) with J and K just before the edge; changes between edges have no effect; $PRE′$ and $CLR′$ act asynchronously and have priority.',
      'Division and conversion: with $J=K=1$ the output flips every active edge, $f_Q=f_{CLK}/2$, and $n$ stages divide by $2^n$; JK→D needs $J=D,K=\\overline{D}$; JK→T needs $J=K=T$; D→T needs $D=T\\oplus Q^n$.',
    ],
    ja: [
      '機能表：00 保持、01 リセット、10 セット、11 反転。特性方程式は $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$ で制約条件なし。',
      '励起表：$0\\to0$ は $J=0,K=\\times$、$0\\to1$ は $J=1,K=\\times$、$1\\to0$ は $J=\\times,K=1$、$1\\to1$ は $J=\\times,K=0$。設計問題では $\\times$ を無関係項としてカルノー図を簡単化する。',
      '波形問題：有効クロックエッジ（74LS109A は立ち上がり）ごとに、直前の J・K で Q を 1 回だけ更新する。エッジ間の J・K の変化は Q に影響しない。$PRE′$・$CLR′$ は非同期で優先。',
      '分周と変換：$J=K=1$ なら有効エッジごとに反転し $f_Q=f_{CLK}/2$、$n$ 段で $2^n$ 分周。JK→D は $J=D,K=\\overline{D}$、JK→T は $J=K=T$、D→T は $D=T\\oplus Q^n$。',
    ],
    ko: [
      '기능표: 00 유지, 01 리셋, 10 세트, 11 토글. 특성 방정식은 $Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$이며 제약 조건이 없습니다.',
      '여기표: $0\\to0$은 $J=0,K=\\times$, $0\\to1$은 $J=1,K=\\times$, $1\\to0$은 $J=\\times,K=1$, $1\\to1$은 $J=\\times,K=0$. 설계 문제에서는 $\\times$를 무관항으로 두고 카르노 맵을 간소화합니다.',
      '파형 문제: 유효 클록 에지(74LS109A는 상승 에지)마다 직전의 J, K로 Q를 한 번만 갱신합니다. 에지 사이의 J, K 변화는 Q에 영향을 주지 않으며 $PRE′$, $CLR′$는 비동기로 우선합니다.',
      '분주와 변환: $J=K=1$이면 유효 에지마다 반전해 $f_Q=f_{CLK}/2$이고 $n$단으로 $2^n$분주입니다. JK→D는 $J=D,K=\\overline{D}$, JK→T는 $J=K=T$, D→T는 $D=T\\oplus Q^n$입니다.',
    ],
  },
  quiz: [
    {
      question: {
        zh: '上升沿触发的 JK 触发器接成 $J=K=1$，初始 $Q=0$，时钟为 1 kHz 方波。输出 $Q$ 的频率是？',
        en: 'A rising-edge JK flip-flop is wired with $J=K=1$, initially $Q=0$, and clocked by a 1 kHz square wave. What is the frequency of $Q$?',
        ja: '立ち上がりエッジトリガの JK フリップフロップを $J=K=1$、初期 $Q=0$ で使い、1 kHz の方形波をクロックに入れる。出力 $Q$ の周波数は？',
        ko: '상승 에지 트리거 JK 플립플롭을 $J=K=1$, 초기 $Q=0$으로 두고 1 kHz 구형파를 클록에 넣습니다. 출력 $Q$의 주파수는?',
      },
      options: {
        zh: ['1 kHz', '2 kHz', '250 Hz', '500 Hz'],
        en: ['1 kHz', '2 kHz', '250 Hz', '500 Hz'],
        ja: ['1 kHz', '2 kHz', '250 Hz', '500 Hz'],
        ko: ['1 kHz', '2 kHz', '250 Hz', '500 Hz'],
      },
      answer: 3,
      explain: {
        zh: '$J=K=1$ 时每个上升沿翻转一次：1 kHz 时钟每秒有 1000 个上升沿，输出翻转 1000 次，而翻转两次才构成一个完整周期，所以 $f_Q=1000/2=500$ Hz。1 kHz 对应输出不翻转；2 kHz 需要在一个时钟周期内翻转两次，不符合边沿触发每周期最多翻转一次的规则；250 Hz 是再经过一级二分频（÷4）的结果。',
        en: 'With $J=K=1$ the output flips once per rising edge: a 1 kHz clock has 1000 rising edges per second, so Q flips 1000 times, and two flips make one full period — $f_Q=1000/2=500$ Hz. 1 kHz would mean no toggling; 2 kHz would require two flips per clock period, impossible for an edge-triggered stage; 250 Hz would need a second divide-by-2 stage (÷4).',
        ja: '$J=K=1$ では立ち上がりごとに 1 回反転します。1 kHz のクロックは 1 秒に 1000 回の立ち上がりを持つので Q は 1000 回反転し、2 回反転で 1 周期なので $f_Q=1000/2=500$ Hz です。1 kHz は反転しない場合、2 kHz は 1 クロック周期に 2 回反転が必要でエッジトリガでは不可能、250 Hz はもう 1 段 2 分周（÷4）した結果です。',
        ko: '$J=K=1$이면 상승 에지마다 한 번 반전합니다. 1 kHz 클록은 1초에 상승 에지가 1000번 있으므로 Q는 1000번 반전하고, 두 번 반전해야 한 주기이므로 $f_Q=1000/2=500$ Hz입니다. 1 kHz는 반전하지 않는 경우, 2 kHz는 한 클록 주기에 두 번 반전해야 해 에지 트리거에서는 불가능하며, 250 Hz는 2분주를 한 단 더 거친(÷4) 결과입니다.',
      },
    },
    {
      question: {
        zh: '上升沿触发的 JK 触发器当前 $Q=1$，某上升沿到来前 $J=0$、$K=1$。该沿之后 $Q$ 为？',
        en: 'A rising-edge JK flip-flop has $Q=1$. Just before a rising edge, $J=0$ and $K=1$. What is $Q$ after that edge?',
        ja: '立ち上がりエッジトリガの JK フリップフロップが $Q=1$ です。ある立ち上がり直前に $J=0$、$K=1$ でした。このエッジ後の $Q$ は？',
        ko: '상승 에지 트리거 JK 플립플롭이 현재 $Q=1$입니다. 어떤 상승 에지 직전에 $J=0$, $K=1$이었습니다. 이 에지 뒤 $Q$는?',
      },
      options: {
        zh: ['0', '1', '在 0 和 1 之间来回翻转', '不确定（禁止状态）'],
        en: ['0', '1', 'Toggles back and forth between 0 and 1', 'Undefined (forbidden state)'],
        ja: ['0', '1', '0 と 1 の間を往復反転する', '不定（禁止状態）'],
        ko: ['0', '1', '0과 1 사이를 오가며 반전한다', '불확정(금지 상태)'],
      },
      answer: 0,
      explain: {
        zh: '$J=0,K=1$ 是清 0 命令，无论现态是 0 还是 1，次态都为 0，所以 $Q$ 由 1 变为 0。要得到 1 需要 $J=1,K=0$（置 1）；来回翻转需要 $J=K=1$；JK 触发器没有禁止输入组合，因此不存在“不确定（禁止状态）”。',
        en: '$J=0,K=1$ is the reset command: regardless of the present state, the next state is 0, so $Q$ goes from 1 to 0. Getting 1 requires $J=1,K=0$ (set); toggling requires $J=K=1$; and the JK flip-flop has no forbidden input combination, so “undefined (forbidden state)” does not apply.',
        ja: '$J=0,K=1$ はリセット命令で、現状態が 0 でも 1 でも次状態は 0 なので、$Q$ は 1 から 0 になります。1 にするには $J=1,K=0$（セット）、往復反転には $J=K=1$ が必要です。JK フリップフロップに禁止入力はないので「不定（禁止状態）」にはなりません。',
        ko: '$J=0,K=1$은 리셋 명령이라 현재 상태가 0이든 1이든 다음 상태는 0이므로 $Q$는 1에서 0이 됩니다. 1이 되려면 $J=1,K=0$(세트), 계속 반전하려면 $J=K=1$이 필요합니다. JK 플립플롭에는 금지 입력이 없으므로 ‘불확정(금지 상태)’은 해당되지 않습니다.',
      },
    },
    {
      question: {
        zh: '要用 JK 触发器实现 D 触发器的功能（$Q^{n+1}=D$），J、K 应如何连接？',
        en: 'To make a JK flip-flop behave as a D flip-flop ($Q^{n+1}=D$), how should J and K be connected?',
        ja: 'JK フリップフロップを D フリップフロップ（$Q^{n+1}=D$）として使うには、J・K をどう接続する？',
        ko: 'JK 플립플롭을 D 플립플롭($Q^{n+1}=D$)처럼 동작시키려면 J, K를 어떻게 연결할까요?',
      },
      options: {
        zh: ['$J=0$，$K=D$', '$J=D$，$K=\\overline{D}$', '$J=\\overline{D}$，$K=D$', '$J=K=D$'],
        en: ['$J=0$, $K=D$', '$J=D$, $K=\\overline{D}$', '$J=\\overline{D}$, $K=D$', '$J=K=D$'],
        ja: ['$J=0$、$K=D$', '$J=D$、$K=\\overline{D}$', '$J=\\overline{D}$、$K=D$', '$J=K=D$'],
        ko: ['$J=0$, $K=D$', '$J=D$, $K=\\overline{D}$', '$J=\\overline{D}$, $K=D$', '$J=K=D$'],
      },
      answer: 1,
      explain: {
        zh: '令 $J=D$、$K=\\overline{D}$，则 J、K 永远相反，翻转功能不会出现：$D=1$ 时 $J=1,K=0$ 置 1，$D=0$ 时 $J=0,K=1$ 清 0，正好 $Q^{n+1}=D$。选项 $J=K=D$ 实现的是 T 功能（$Q^{n+1}=D\\oplus Q^n$）；$J=\\overline{D},K=D$ 把置位和复位对调，得到 $Q^{n+1}=\\overline{D}$；$J=0,K=D$ 在 $D=1$ 时清 0、$D=0$ 时保持，也不是 D 功能。',
        en: 'With $J=D$ and $K=\\overline{D}$, J and K are always opposite so toggling never occurs: $D=1$ gives $J=1,K=0$ (set to 1) and $D=0$ gives $J=0,K=1$ (reset to 0), exactly $Q^{n+1}=D$. Option $J=K=D$ gives the T function ($Q^{n+1}=D\\oplus Q^n$); $J=\\overline{D},K=D$ swaps set and reset to give $Q^{n+1}=\\overline{D}$; and $J=0,K=D$ clears when $D=1$ and holds when $D=0$, which is not D either.',
        ja: '$J=D$、$K=\\overline{D}$ とすると J と K は常に反対なので反転は起こらず、$D=1$ では $J=1,K=0$ で 1 にセット、$D=0$ では $J=0,K=1$ で 0 にリセットとなり、ちょうど $Q^{n+1}=D$ です。$J=K=D$ は T 機能（$Q^{n+1}=D\\oplus Q^n$）、$J=\\overline{D},K=D$ はセットとリセットが入れ替わって $Q^{n+1}=\\overline{D}$、$J=0,K=D$ は $D=1$ でリセット・$D=0$ で保持となり、どれも D 機能ではありません。',
        ko: '$J=D$, $K=\\overline{D}$로 두면 J와 K가 항상 반대라 토글이 일어나지 않습니다. $D=1$이면 $J=1,K=0$으로 1에 세트, $D=0$이면 $J=0,K=1$로 0에 리셋되어 정확히 $Q^{n+1}=D$입니다. $J=K=D$는 T 기능($Q^{n+1}=D\\oplus Q^n$), $J=\\overline{D},K=D$는 세트와 리셋이 바뀌어 $Q^{n+1}=\\overline{D}$, $J=0,K=D$는 $D=1$일 때 리셋하고 $D=0$일 때 유지해 역시 D 기능이 아닙니다.',
      },
    },
  ],
  related: ['sr-latch', 'd-latch', 'd-flipflop', 't-flipflop', 'counter-74ls160'],
  lab: { engine: 'flipflop', config: { type: 'jk' } },
  model3d: { kind: 'dip', label: '74LS109A', pins: 16, bodyColor: '#1b1e24', accent: '#ee5b2b' },
  sources: [
    '数字电子技术 · 第5章 5.2 SR锁存器',
    '数字电子技术 · 第5章 5.4 触发器的电路结构和工作原理',
    '数字电子技术 · 第5章 5.5 触发器的逻辑功能',
    '核心讲义 · 数电 四、锁存器、触发器与时序逻辑电路',
    '数字电子技术 · 第6章 时序逻辑电路',
  ],
};

export default doc;
