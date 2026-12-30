import type { Localized, Model3D, Pin } from '../../types';

export type PackageKind = Model3D['kind'];
export type RadialVariant = 'electrolytic' | 'film' | 'photodiode';

export interface ResolvedPin {
  /** 0-based physical pin index. */
  index: number;
  /** 1-based physical pin number. */
  number: number;
  /** Text shown on the floating 3D pill label. */
  pill: string;
  /** Compact pill styling (used for high pin-count packages). */
  compact: boolean;
  /** Name shown on the info card and chip. */
  name: string;
  /** Logical pin mapped to this physical pin, when the data provides one. */
  logical?: Pin;
  /** Localized role fallback when no logical pin was supplied. */
  defaultRole: Localized;
  /** Secondary text on a chip (logical name for DIP packages). */
  chipSub?: string;
}

export interface PinPlan {
  kind: PackageKind;
  count: number;
  pins: ResolvedPin[];
  /** Short package code shown in the badge, e.g. "DIP-14", "TO-220". */
  frame: string;
  radialVariant: RadialVariant;
  /** Number of physical pins the package can host at most (used for framing). */
  compactAll: boolean;
}

const CJK_RE = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af]/;

export function hasCjk(text: string): boolean {
  return CJK_RE.test(text);
}

export function shortPill(text: string, max = 7): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, Math.max(1, max - 1))}…`;
}

/* ------------------------------------------------------------------ */
/* Default roles                                                       */
/* ------------------------------------------------------------------ */

const ROLE_BY_NAME: Record<string, Localized> = {
  A: {
    zh: '阳极（Anode）：电流流入的一端，二极管正偏时接高电位。',
    en: 'Anode: the terminal current enters; sits at the higher potential when forward biased.',
    ja: 'アノード（陽極）：電流が流れ込む端子。順方向バイアス時は高い電位側に接続します。',
    ko: '애노드(양극): 전류가 들어오는 단자이며 순방향 바이어스 시 높은 전위에 연결합니다.',
  },
  K: {
    zh: '阴极（Cathode）：封装色环/平边标记的一端，正偏时接低电位。',
    en: 'Cathode: marked by the band or flat edge on the package; sits at the lower potential when forward biased.',
    ja: 'カソード（陰極）：パッケージの帯や平らな縁で示される端子。順方向時は低い電位側です。',
    ko: '캐소드(음극): 패키지의 띠나 평평한 면으로 표시되는 단자이며 순방향 시 낮은 전위에 연결합니다.',
  },
  '+': {
    zh: '正极（+）：有极性元件接高电位的一端，对应较长的引脚。',
    en: 'Positive (+): the higher-potential terminal of a polarized part, usually the longer lead.',
    ja: '正極（+）：極性部品の高電位側端子で、通常は長いリードです。',
    ko: '양극(+): 극성이 있는 부품의 높은 전위 단자로 보통 더 긴 리드입니다.',
  },
  '−': {
    zh: '负极（−）：有极性元件接低电位的一端，对应外壳色带标记的一侧。',
    en: 'Negative (−): the lower-potential terminal, on the side marked by the sleeve stripe.',
    ja: '負極（−）：低電位側の端子で、外装の帯で示された側です。',
    ko: '음극(−): 낮은 전위 단자이며 케이스의 띠로 표시된 쪽입니다.',
  },
  '-': {
    zh: '负极（−）：有极性元件接低电位的一端，对应外壳色带标记的一侧。',
    en: 'Negative (−): the lower-potential terminal, on the side marked by the sleeve stripe.',
    ja: '負極（−）：低電位側の端子で、外装の帯で示された側です。',
    ko: '음극(−): 낮은 전위 단자이며 케이스의 띠로 표시된 쪽입니다.',
  },
  G: {
    zh: '栅极（Gate）：控制端，电压控制沟道导通程度，直流输入电流极小。',
    en: 'Gate: the control terminal; its voltage sets channel conduction and draws almost no DC current.',
    ja: 'ゲート：制御端子。電圧でチャネルの伝導度を決め、直流入力電流はごくわずかです。',
    ko: '게이트: 제어 단자이며 전압으로 채널 전도도를 정하고 DC 입력 전류는 거의 흐르지 않습니다.',
  },
  D: {
    zh: '漏极（Drain）：场效应管的主电流流入/流出端之一。',
    en: 'Drain: one of the main current terminals of a field-effect transistor.',
    ja: 'ドレイン：電界効果トランジスタの主電流端子のひとつです。',
    ko: '드레인: 전계효과 트랜지스터의 주 전류 단자 중 하나입니다.',
  },
  S: {
    zh: '源极（Source）：场效应管主电流的另一端，常作为输入/输出的公共参考点。',
    en: 'Source: the other main current terminal of a FET, often the common reference for input and output.',
    ja: 'ソース：FET のもう一方の主電流端子で、入出力の共通基準になることが多いです。',
    ko: '소스: FET의 다른 주 전류 단자이며 입출력의 공통 기준이 되는 경우가 많습니다.',
  },
  B: {
    zh: '基极（Base）：双极型三极管的控制端，基极电流控制集电极电流。',
    en: 'Base: the control terminal of a BJT; base current controls the collector current.',
    ja: 'ベース：バイポーラトランジスタの制御端子。ベース電流がコレクタ電流を制御します。',
    ko: '베이스: BJT의 제어 단자로 베이스 전류가 컬렉터 전류를 제어합니다.',
  },
  C: {
    zh: '集电极（Collector）：双极型三极管的主电流输出端。',
    en: 'Collector: the main current output terminal of a BJT.',
    ja: 'コレクタ：バイポーラトランジスタの主電流出力端子です。',
    ko: '컬렉터: BJT의 주 전류 출력 단자입니다.',
  },
  E: {
    zh: '发射极（Emitter）：双极型三极管主电流流出（NPN）或流入（PNP）的一端。',
    en: 'Emitter: the terminal where main current leaves an NPN (or enters a PNP) transistor.',
    ja: 'エミッタ：NPN では主電流が流出し、PNP では流入する端子です。',
    ko: '이미터: NPN에서는 주 전류가 나가고 PNP에서는 들어오는 단자입니다.',
  },
  VCC: {
    zh: '正电源端（VCC）：为芯片内部电路供电。',
    en: 'Positive supply (VCC): powers the internal circuitry.',
    ja: '正電源（VCC）：内部回路へ電力を供給します。',
    ko: '양의 전원(VCC): 내부 회로에 전원을 공급합니다.',
  },
  VDD: {
    zh: '正电源端（VDD）：为芯片内部电路供电。',
    en: 'Positive supply (VDD): powers the internal circuitry.',
    ja: '正電源（VDD）：内部回路へ電力を供給します。',
    ko: '양의 전원(VDD): 내부 회로에 전원을 공급합니다.',
  },
  GND: {
    zh: '接地端（GND）：0 V 参考点，所有信号电平都以它为基准。',
    en: 'Ground (GND): the 0 V reference for every signal level.',
    ja: 'グランド（GND）：すべての信号レベルの基準となる 0 V です。',
    ko: '접지(GND): 모든 신호 레벨의 기준이 되는 0 V입니다.',
  },
  VSS: {
    zh: '接地/负电源端（VSS）：0 V 参考点或负电源。',
    en: 'Ground / negative supply (VSS): the 0 V reference or a negative rail.',
    ja: 'グランド／負電源（VSS）：0 V 基準または負電源です。',
    ko: '접지/음의 전원(VSS): 0 V 기준 또는 음의 전원입니다.',
  },
};

function kindFallbackRole(kind: PackageKind, radialVariant: RadialVariant, name: string, number: number): Localized {
  const n = number;
  switch (kind) {
    case 'axial':
      return {
        zh: `电阻引线端 ${n}（无极性，可任意方向接入电路）。`,
        en: `Resistor lead ${n} (non-polarized; may be connected either way).`,
        ja: `抵抗のリード ${n}（無極性で、どちらの向きにも接続できます）。`,
        ko: `저항 리드 ${n}(무극성이라 어느 방향으로든 연결할 수 있습니다).`,
      };
    case 'radial':
      if (radialVariant === 'film') {
        return {
          zh: `薄膜电容引线 ${n}（无极性，可任意方向接入电路）。`,
          en: `Film capacitor lead ${n} (non-polarized; may be connected either way).`,
          ja: `フィルムコンデンサのリード ${n}（無極性）。`,
          ko: `필름 커패시터 리드 ${n}(무극성).`,
        };
      }
      if (radialVariant === 'photodiode') {
        return {
          zh: `光电二极管引线 ${n}。`,
          en: `Photodiode lead ${n}.`,
          ja: `フォトダイオードのリード ${n}。`,
          ko: `포토다이오드 리드 ${n}.`,
        };
      }
      return {
        zh: `电解电容引线 ${n}：长脚为正极（+），外壳色带一侧为负极（−）。`,
        en: `Electrolytic capacitor lead ${n}: the longer lead is positive (+); the striped side is negative (−).`,
        ja: `電解コンデンサのリード ${n}：長い方が正極（+）、外装の帯側が負極（−）です。`,
        ko: `전해 커패시터 리드 ${n}: 긴 리드가 양극(+), 케이스 띠 쪽이 음극(−)입니다.`,
      };
    case 'diode':
      return {
        zh: `二极管引线端 ${n}：电流由阳极 A 流向阴极 K（色环一端）。`,
        en: `Diode lead ${n}: current flows from anode A to cathode K (the banded end).`,
        ja: `ダイオードのリード ${n}：電流はアノード A からカソード K（帯側）へ流れます。`,
        ko: `다이오드 리드 ${n}: 전류는 애노드 A에서 캐소드 K(띠 쪽)로 흐릅니다.`,
      };
    case 'led':
      return {
        zh: `LED 引线 ${n}：长脚为阳极（+），短脚且外壳有平边的一侧为阴极（−）。`,
        en: `LED lead ${n}: longer lead is the anode (+); the shorter lead on the flat side is the cathode (−).`,
        ja: `LED のリード ${n}：長い方がアノード（+）、短く平らな縁側がカソード（−）です。`,
        ko: `LED 리드 ${n}: 긴 쪽이 애노드(+), 짧고 평평한 면 쪽이 캐소드(−)입니다.`,
      };
    case 'crystal':
      return {
        zh: `石英晶片引脚 ${n}（无极性），内部压电晶片决定谐振频率。`,
        en: `Quartz crystal pin ${n} (non-polarized); the piezo element sets the resonant frequency.`,
        ja: `水晶振動子のピン ${n}（無極性）。内部の圧電素子が共振周波数を決めます。`,
        ko: `수정 진동자 핀 ${n}(무극성). 내부 압전 소자가 공진 주파수를 정합니다.`,
      };
    case 'to92':
      return {
        zh: `TO-92 引脚 ${n}：具体功能（如 G/D/S 或 E/B/C）取决于器件型号。`,
        en: `TO-92 pin ${n}: its function (e.g. G/D/S or E/B/C) depends on the exact device.`,
        ja: `TO-92 のピン ${n}：機能（G/D/S や E/B/C など）は素子型番により異なります。`,
        ko: `TO-92 핀 ${n}: 기능(G/D/S 또는 E/B/C 등)은 소자 모델에 따라 다릅니다.`,
      };
    case 'to220':
      return {
        zh: `TO-220 引脚 ${n}：常见为 G/D/S（MOSFET）或 IN/GND/OUT（稳压器）。`,
        en: `TO-220 pin ${n}: commonly G/D/S (MOSFET) or IN/GND/OUT (voltage regulator).`,
        ja: `TO-220 のピン ${n}：多くは G/D/S（MOSFET）または IN/GND/OUT（レギュレータ）です。`,
        ko: `TO-220 핀 ${n}: 보통 G/D/S(MOSFET) 또는 IN/GND/OUT(레귤레이터)입니다.`,
      };
    case 'dip':
      return {
        zh: `封装引脚 ${n}：从顶部俯视，从缺口旁的 1 脚起逆时针编号。`,
        en: `Package pin ${n}: numbered counter-clockwise from pin 1 beside the notch (top view).`,
        ja: `パッケージのピン ${n}：上面から見て、ノッチ横の 1 番ピンから反時計回りに番号が振られます。`,
        ko: `패키지 핀 ${n}: 위에서 볼 때 노치 옆 1번 핀부터 반시계 방향으로 번호가 매겨집니다.`,
      };
    case 'sevenseg':
      return {
        zh: `数码管引脚 ${n}：段电极（a–g、dp）或公共端（COM），具体排列随型号而变。`,
        en: `Display pin ${n}: a segment electrode (a–g, dp) or the common terminal (COM); pinout varies by part.`,
        ja: `表示器のピン ${n}：セグメント電極（a–g、dp）またはコモン（COM）。配置は型番により異なります。`,
        ko: `표시기 핀 ${n}: 세그먼트 전극(a–g, dp) 또는 공통 단자(COM)이며 배열은 부품마다 다릅니다.`,
      };
    case 'can':
      return {
        zh: `金属封装引脚 ${n}：编号从靠近定位凸片的 1 脚开始。`,
        en: `Metal-can pin ${n}: numbered starting at pin 1 beside the index tab.`,
        ja: `金属キャンのピン ${n}：位置決めタブに近い 1 番ピンから番号が振られます。`,
        ko: `금속 캔 핀 ${n}: 인덱스 탭에 가까운 1번 핀부터 번호가 매겨집니다.`,
      };
    case 'module':
      return {
        zh: `模块排针 ${n}：按逆时针顺序编号，具体信号见模块丝印。`,
        en: `Module header pin ${n}: numbered counter-clockwise; see the board silkscreen for its signal.`,
        ja: `モジュールのピンヘッダ ${n}：反時計回りに番号が振られます。信号名は基板のシルクを参照してください。`,
        ko: `모듈 헤더 핀 ${n}: 반시계 방향으로 번호가 매겨지며 신호 이름은 기판 실크를 참고하세요.`,
      };
    default:
      return {
        zh: `引脚 ${name}`,
        en: `Pin ${name}`,
        ja: `ピン ${name}`,
        ko: `핀 ${name}`,
      };
  }
}

function defaultRole(kind: PackageKind, radialVariant: RadialVariant, name: string, number: number): Localized {
  return ROLE_BY_NAME[name.trim().toUpperCase()] ?? kindFallbackRole(kind, radialVariant, name, number);
}

/* ------------------------------------------------------------------ */
/* Variant detection                                                   */
/* ------------------------------------------------------------------ */

function detectRadialVariant(model: Model3D): RadialVariant {
  const label = model.label || '';
  if (/bpw|photo\s*diode|photodiode|光电|光敏|フォトダイオード|포토다이오드/i.test(label)) return 'photodiode';
  if (/film|mylar|polyester|cbb|mkp|薄膜|涤纶|聚酯|フィルム|필름/i.test(label)) return 'film';
  return 'electrolytic';
}

/* ------------------------------------------------------------------ */
/* DIP logical → physical mapping                                      */
/* ------------------------------------------------------------------ */

const HINT_PATTERNS: RegExp[] = [
  /引脚\s*(\d{1,2})/g,
  /第\s*(\d{1,2})\s*脚/g,
  /\bpin\s*#?\s*(\d{1,2})\b/gi,
  /(\d{1,2})\s*番ピン/g,
  /ピン\s*(\d{1,2})/g,
  /(\d{1,2})\s*번\s*핀/g,
  /핀\s*(\d{1,2})/g,
];

/**
 * Extracts the physical pin number a logical pin refers to from its role text
 * (e.g. "引脚 14", "pin 14", "14 番ピン"). Votes across the four languages so
 * incidental mentions of other pins do not win.
 */
export function extractPinHint(pin: Pin): number | null {
  const votes = new Map<number, number>();
  const firstSeen = new Map<number, number>();
  let order = 0;
  const texts = [pin.role.zh, pin.role.en, pin.role.ja, pin.role.ko];
  for (const text of texts) {
    if (!text) continue;
    for (const re of HINT_PATTERNS) {
      re.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = re.exec(text)) !== null) {
        const n = parseInt(m[1], 10);
        if (!Number.isFinite(n) || n < 1 || n > 64) continue;
        votes.set(n, (votes.get(n) ?? 0) + 1);
        if (!firstSeen.has(n)) firstSeen.set(n, order++);
      }
    }
  }
  let best: number | null = null;
  let bestVotes = 0;
  let bestOrder = Infinity;
  for (const [n, v] of votes) {
    const o = firstSeen.get(n) ?? Infinity;
    if (v > bestVotes || (v === bestVotes && o < bestOrder)) {
      best = n;
      bestVotes = v;
      bestOrder = o;
    }
  }
  return best;
}

const GND_RE = /^(GND|VSS|V-|AGND|DGND|AVSS|DVSS|VEE)$/i;
const VCC_RE = /^(VCC|VDD|V\+|AVCC|DVCC|AVDD|DVDD)$/i;

/**
 * Maps logical pins of a DIP package onto physical pin positions (0-based).
 * Real component data often lists only the *functional* pins of an IC (e.g.
 * 1A, 1Y, 2A, 2Y, 3A, 3Y, GND, VCC for a 14-pin 74HC04) rather than all 14.
 * Physical pin numbers stay authoritative: hints in the role text win, power
 * rails fall back to the classic corner positions, and the rest fill the
 * earliest free slots in order.
 */
export function mapDipPins(count: number, logical: Pin[]): (Pin | undefined)[] {
  const slots: (Pin | undefined)[] = new Array(count).fill(undefined);
  if (!logical.length) return slots;
  const hints = logical.map(extractPinHint);
  const validHint = (i: number): number | null => {
    const h = hints[i];
    return h != null && h >= 1 && h <= count ? h - 1 : null;
  };

  // Pass 1 — reserve classic power-rail slots for unhinted power pins.
  const reserved = new Set<Pin>();
  logical.forEach((pin, i) => {
    if (validHint(i) !== null) return;
    const name = pin.name.trim();
    let preferred = -1;
    if (GND_RE.test(name)) preferred = Math.floor(count / 2) - 1;
    else if (VCC_RE.test(name)) preferred = count - 1;
    if (preferred >= 0 && preferred < count && !slots[preferred]) {
      slots[preferred] = pin;
      reserved.add(pin);
    }
  });

  // Pass 2 — explicit pin numbers found in the role text.
  logical.forEach((pin, i) => {
    const slot = validHint(i);
    if (slot !== null && !slots[slot]) {
      slots[slot] = pin;
      reserved.add(pin);
    }
  });

  // Pass 3 — remaining logical pins fill the earliest free physical slots.
  for (const pin of logical) {
    if (reserved.has(pin)) continue;
    const free = slots.findIndex((s) => !s);
    if (free < 0) break;
    slots[free] = pin;
    reserved.add(pin);
  }
  return slots;
}

/* ------------------------------------------------------------------ */
/* Public resolver                                                     */
/* ------------------------------------------------------------------ */

function evenCount(n: number, min: number, max: number): number {
  const clamped = Math.max(min, Math.min(max, Math.round(n)));
  return Math.min(max, clamped + (clamped % 2));
}

export function resolvePinPlan(model: Model3D, pins?: Pin[]): PinPlan {
  const kind = model.kind;
  const logical = pins ?? [];
  const radialVariant: RadialVariant = kind === 'radial' ? detectRadialVariant(model) : 'electrolytic';

  let count: number;
  let names: string[];
  let mapped: (Pin | undefined)[];
  let chipsArePhysical = false;

  switch (kind) {
    case 'dip': {
      const n = model.pins ?? (logical.length ? Math.max(logical.length, 8) : 14);
      count = evenCount(Math.max(n, logical.length), 4, 28);
      names = Array.from({ length: count }, (_, i) => String(i + 1));
      mapped = mapDipPins(count, logical);
      chipsArePhysical = true;
      break;
    }
    case 'sevenseg': {
      count = 10;
      names = Array.from({ length: count }, (_, i) => String(i + 1));
      mapped = Array.from({ length: count }, (_, i) => logical[i]);
      break;
    }
    case 'to92':
    case 'to220': {
      count = 3;
      names = ['1', '2', '3'];
      mapped = Array.from({ length: count }, (_, i) => logical[i]);
      break;
    }
    case 'can': {
      count = Math.max(2, Math.min(8, Math.max(model.pins ?? 3, logical.length || 0)));
      names = Array.from({ length: count }, (_, i) => String(i + 1));
      mapped = Array.from({ length: count }, (_, i) => logical[i]);
      break;
    }
    case 'module': {
      count = evenCount(Math.max(model.pins ?? 8, logical.length || 8), 2, 32);
      names = Array.from({ length: count }, (_, i) => String(i + 1));
      mapped = Array.from({ length: count }, (_, i) => logical[i]);
      break;
    }
    case 'radial': {
      count = 2;
      names = radialVariant === 'electrolytic' ? ['+', '−'] : radialVariant === 'photodiode' ? ['A', 'K'] : ['1', '2'];
      mapped = Array.from({ length: count }, (_, i) => logical[i]);
      break;
    }
    case 'diode':
    case 'led': {
      count = 2;
      names = ['A', 'K'];
      mapped = Array.from({ length: count }, (_, i) => logical[i]);
      break;
    }
    case 'axial':
    case 'crystal': {
      count = 2;
      names = ['1', '2'];
      mapped = Array.from({ length: count }, (_, i) => logical[i]);
      break;
    }
    default: {
      count = 2;
      names = ['1', '2'];
      mapped = Array.from({ length: count }, (_, i) => logical[i]);
    }
  }

  // DIP pills stay numeric (physical pin numbers); other packages use names.
  let pillNames: string[];
  if (kind === 'dip') {
    pillNames = Array.from({ length: count }, (_, i) => String(i + 1));
  } else {
    pillNames = Array.from({ length: count }, (_, i) => {
      const raw = mapped[i]?.name ?? names[i] ?? String(i + 1);
      return shortPill(raw, 7);
    });
  }

  const compactAll = kind === 'dip' && count > 16;
  const resolved: ResolvedPin[] = Array.from({ length: count }, (_, i) => {
    const log = mapped[i];
    const name = (log?.name ?? names[i] ?? String(i + 1)).trim() || String(i + 1);
    const role = defaultRole(kind, radialVariant, name, i + 1);
    const pin: ResolvedPin = {
      index: i,
      number: i + 1,
      pill: pillNames[i],
      compact: compactAll,
      name,
      logical: log,
      defaultRole: role,
    };
    if (chipsArePhysical && log && log.name.trim() !== String(i + 1)) {
      pin.chipSub = shortPill(log.name, 8);
    } else if (!chipsArePhysical && log) {
      pin.chipSub = undefined;
    }
    return pin;
  });

  let frame: string;
  switch (kind) {
    case 'dip':
      frame = `DIP-${count}`;
      break;
    case 'to92':
      frame = 'TO-92';
      break;
    case 'to220':
      frame = 'TO-220';
      break;
    case 'led':
      frame = 'LED 5mm';
      break;
    case 'crystal':
      frame = 'HC-49';
      break;
    case 'sevenseg':
      frame = '7-SEG 10';
      break;
    case 'can':
      frame = `CAN-${count}`;
      break;
    case 'module':
      frame = `MODULE-${count}`;
      break;
    case 'axial':
      frame = 'AXIAL';
      break;
    case 'radial':
      frame = radialVariant === 'film' ? 'FILM' : radialVariant === 'photodiode' ? 'PHOTO' : 'RADIAL';
      break;
    case 'diode':
      frame = 'AXIAL';
      break;
    default:
      frame = kind.toUpperCase();
  }

  return { kind, count, pins: resolved, frame, radialVariant, compactAll };
}
