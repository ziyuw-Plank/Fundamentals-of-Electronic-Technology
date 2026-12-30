import type { Lang, Localized } from '../../types';

/**
 * Self-contained micro-copy for the 3D viewer so the component never depends on
 * translation keys owned by other parts of the app.
 */
const COPY = {
  hint: {
    zh: '拖动旋转 · 滚轮缩放 · 悬停引脚',
    en: 'Drag to rotate · Scroll to zoom · Hover pins',
    ja: 'ドラッグで回転 · ホイールでズーム · ピンにカーソル',
    ko: '드래그 회전 · 휠 확대 · 핀에 마우스 올리기',
  },
  autoOn: {
    zh: '暂停自动旋转',
    en: 'Pause auto-rotate',
    ja: '自動回転を一時停止',
    ko: '자동 회전 일시정지',
  },
  autoOff: {
    zh: '开启自动旋转',
    en: 'Start auto-rotate',
    ja: '自動回転を開始',
    ko: '자동 회전 시작',
  },
  autoPaused: {
    zh: '自动旋转已暂停（正在查看引脚）',
    en: 'Auto-rotate paused while inspecting a pin',
    ja: 'ピン確認中のため自動回転を一時停止しています',
    ko: '핀 확인 중에는 자동 회전이 일시정지됩니다',
  },
  reset: {
    zh: '重置视角',
    en: 'Reset view',
    ja: '視点をリセット',
    ko: '시점 초기화',
  },
  pin: {
    zh: '引脚 {n}',
    en: 'PIN {n}',
    ja: 'ピン {n}',
    ko: '핀 {n}',
  },
  clearPin: {
    zh: '取消选中',
    en: 'Clear selection',
    ja: '選択を解除',
    ko: '선택 해제',
  },
  webglTitle: {
    zh: '无法显示 3D 模型',
    en: '3D preview unavailable',
    ja: '3D プレビューを表示できません',
    ko: '3D 미리보기를 표시할 수 없습니다',
  },
  webglDesc: {
    zh: '当前浏览器或设备未启用 WebGL。你仍然可以查看元件名称，并在下方的引脚列表中浏览各引脚功能。',
    en: 'WebGL is not enabled in this browser or device. The component name is shown here, and you can still explore pin roles from the list below.',
    ja: 'このブラウザまたはデバイスでは WebGL を利用できません。素子名はこちらに表示され、下のピン一覧から各ピンの役割も確認できます。',
    ko: '이 브라우저 또는 기기에서 WebGL을 사용할 수 없습니다. 부품 이름은 여기에 표시되며, 아래 핀 목록에서 각 핀의 역할을 확인할 수 있습니다.',
  },
  ariaModel: {
    zh: '3D 模型：{label}（{frame}）',
    en: '3D model: {label} ({frame})',
    ja: '3D モデル：{label}（{frame}）',
    ko: '3D 모델: {label} ({frame})',
  },
  viewport: {
    zh: '可旋转的三维元件视图',
    en: 'Rotatable 3D component viewport',
    ja: '回転可能な 3D 素子ビュー',
    ko: '회전 가능한 3D 부품 뷰',
  },
} satisfies Record<string, Localized>;

export type CopyKey = keyof typeof COPY;

export function copy(key: CopyKey, lang: Lang, vars?: Record<string, string | number>): string {
  const entry: Localized = COPY[key];
  let text = entry[lang] || entry.en;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) text = text.replaceAll(`{${k}}`, String(v));
  }
  return text;
}
