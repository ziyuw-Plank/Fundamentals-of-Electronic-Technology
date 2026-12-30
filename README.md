# Circuit Atlas · 电路图鉴

**在线体验：** https://ziyuw-plank.github.io/Fundamentals-of-Electronic-Technology/

一个面向初学者的交互式模拟电子技术与数字电子技术元件图鉴。每个元件都有：

- **原理图**：第一屏直接给出该元件/电路的典型原理图，而不是只放文字。
- **3D 实物**：可旋转的封装模型（电阻、TO-92、TO-220、DIP、晶振、七段数码管等），支持引脚高亮与功能提示。
- **交互实验台**：37 个交互引擎，覆盖 49 个元件/模块；拖动滑块、切换开关即可看到电路、波形、真值表与读数实时变化。
- **从零开始的中文讲解**：生活类比、分步原理（可折叠）、核心公式与适用条件、引脚、参数、应用、易错点与考场速记。
- **自测题**：每个元件 3 道带即时解析的选择题，并记录最好成绩。
- **多语言**：简体中文、English、日本語、한국어，界面与元件内容全部本地化。
- **学习进度**：已掌握、收藏、自测正确率保存在浏览器本地。
- **课程地图与数制工坊**：按模拟/数字两条主线组织章节；数制转换、卡诺图、最小项、方波频谱四个交互小工具。

## 技术栈

- React 19 + TypeScript + Vite 8
- Tailwind CSS 3
- Three.js（3D 元件封装）
- KaTeX（公式排版）
- lucide-react（图标）
- 无后端、无运行时外部依赖，可静态托管到 GitHub Pages

## 本地运行

```bash
npm install
npm run dev        # 开发服务器，默认 http://localhost:5173
npm run build      # 类型检查 + 生产构建，输出到 dist/
npm run preview    # 预览生产构建
npm run validate:content  # 校验 49 个元件的数据完整性
```

> 首次打开若为空白：请确认 `npm run dev` 正常启动且终端没有编译错误，然后访问终端显示的地址（例如 `http://localhost:5173/`）。直接双击 `index.html` 或打开 `dist/index.html` 的 `file://` 路径无法运行 Vite 应用。

## 部署到 GitHub Pages

仓库已包含 `.github/workflows/deploy.yml`，推送到 `main` 后自动构建并部署（当前已启用并上线）。

1. 打开仓库 **Settings → Pages**。
2. 在 **Build and deployment → Source** 选择 **GitHub Actions**。
3. 推送到 `main`（或手动运行 `Deploy to GitHub Pages` 工作流），等待 Actions 完成后访问：
   `https://ziyuw-plank.github.io/Fundamentals-of-Electronic-Technology/`

Vite 使用相对 `base: './'`，路由使用 `HashRouter`，因此项目页子路径、自定义域名下都能直接刷新，无需额外的 404 回退配置。

## 目录结构

```
src/
  App.tsx                  路由与全局 Provider（路由级懒加载）
  pages/                   Home / Catalog / Component / Learn / Basics / NotFound
  components/
    layout/                Header、Footer、全局搜索框
    ui/                    徽章、公式、元件卡片、SVG 符号库
    lab/                   滑块、开关、读数、Plot 等实验通用控件
    schematic/             49 个元件首屏原理图（CircuitPreview）
    three/                 3D 封装生成与渲染（Three.js）
    detail/                自测组件 Quiz
    basics/                数制工坊 4 个交互工具
  labs/                    36 个交互实验引擎（懒加载）
    registry.tsx           实验引擎路由表
  data/
    components/<id>.ts     49 个元件/模块的完整四语内容
    components.ts          元件索引与查询
    chapters.ts            21 章课程地图
  i18n/                    界面文案与语言上下文
  lib/                     进度、搜索、工具函数
scripts/                   validate-content 校验脚本
```

## 元件清单（49）

**模拟电子技术（20）**：电阻器、电容器、电感器、变压器、二极管、稳压二极管、变容二极管、肖特基二极管、LED、光电二极管、激光二极管、太阳能电池、双极型三极管 BJT、MOSFET、JFET、运算放大器、电压比较器、电流源/电流镜、三端稳压器、石英晶体振荡器。

**数字电子技术（29）**：555 定时器；与门、或门、非门、与非门、或非门、异或门、同或门；三态门、OD 门、CMOS 传输门、施密特触发器；SR 锁存器、D 锁存器、JK/D/T 触发器；74LS160 计数器、74HC194 移位寄存器；74HC138 译码器、74HC151 数据选择器、74LS148 优先编码器、加法器、数值比较器、七段数码管；半导体存储器、DAC、ADC、PLD/CPLD/FPGA。

## 数据模型

每个元件文件导出 `ComponentDoc`（见 `src/types.ts`）：

- 标识：`id`、`order`、`course`、`category`、`chapter`、`level`、`symbol`、`lab`、`model3d`
- 内容：`name`、`alias`、`tagline`、`analogy`、`overview`、`principle[]`、`pins[]`、`specs[]`、`formulas[]`、`applications[]`、`pitfalls[]`、`examTips`、`quiz[]`、`related[]`
- 所有文案均为 `{ zh, en, ja, ko }` 四语对象；公式使用 KaTeX。

新增元件：在 `src/data/components/` 添加 `<id>.ts`，在 `src/labs/registry.tsx` 注册对应实验，并在 `src/components/schematic/CircuitPreview.tsx` 与 `symbols/` 中提供原理图和符号。`src/data/components.ts` 会自动发现目录下所有元件。

## 校验与测试

- `npm run validate:content`：检查 49 个元件是否齐全、顺序唯一、四语字段非空、选项数量一致、答案下标有效、关联元件存在、实验引擎存在、章节引用有效。
- `npm run build`：TypeScript 严格检查 + 生产构建。
- 使用 Playwright（`playwright-core` + 本机 Chrome）对 49 个元件页、37 个实验、搜索/语言切换/移动端布局做自动化冒烟与截图检查。

## 设计说明

- 视觉：暖纸底色 + 深墨蓝，信号橙/电流青/逻辑蓝区分模电与数电；原理图使用统一的 560×300 画布与工程字体标注。
- 阅读负担：首屏只保留标题、核心公式与原理图；“生活类比 / 它是什么”卡片可展开，原理步骤默认只展开第 1 步，其余收进手风琴；公式、引脚参数、应用与易错点、考场速记、自测放入二级标签页，按需查看。
- 移动端：响应式栅格、横向可滚动标签、紧凑头部、触控友好的控件尺寸；已按 360/390/768/1440 宽度检查。

## License

仅用于学习与交流。
