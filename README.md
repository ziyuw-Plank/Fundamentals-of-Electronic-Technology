# Circuit Atlas · 电路图鉴

**在线体验：** https://ziyuw-plank.github.io/Fundamentals-of-Electronic-Technology/

一个面向初学者的交互式模拟电子技术与数字电子技术元件图鉴。每个元件都有：

- **原理图**：第一屏直接给出该元件/电路的典型原理图，而不是只放文字。
- **3D 实物**：可旋转的封装模型（电阻、TO-92、TO-220、DIP-8/14/16/20/28、晶振、七段数码管、模块板等），支持引脚高亮与功能提示。
- **交互实验台**：37 个交互引擎，覆盖 49 个元件/模块；拖动滑块、切换开关即可看到电路、波形、真值表与读数实时变化。
- **从零开始的四语讲解**：简体中文、English、日本語、한국어；生活类比、分步原理（可折叠）、核心公式与适用条件、引脚、参数、应用、易错点与考场速记。
- **自测题**：每个元件 3 道带即时解析的选择题，并记录最好成绩。
- **学习进度**：已掌握、收藏、自测正确率保存在浏览器本地。
- **课程地图、章节电路图谱与数制工坊**：按模拟/数字两条主线组织 21 章；每章有独立“电路图谱与公式”页，逐图讲清核心电路、公式、例题与 Verilog 描述（共 103 幅自绘电路图），另含数制转换、卡诺图、最小项、方波频谱四个交互小工具。

## 仓库结构（重要）

GitHub Pages 当前从 `main` 分支根目录直接发布静态文件，因此仓库采用“根目录放构建产物 + `app/` 放源码”的结构：

```
/                         可直接托管的静态站点（index.html、assets/、favicon.svg）
app/                      前端源码（React + Vite + TypeScript + Tailwind + Three.js + KaTeX）
  src/                    页面、组件、49 个元件数据、37 个实验引擎
  scripts/                内容校验脚本
  research_notes/         内部资料（已 .gitignore）
.github/workflows/        GitHub Actions 构建与部署工作流
```

> 修改源码后，需要重新构建并把 `app/dist/` 里的 `index.html`、`assets/`、`favicon.svg` 同步到仓库根目录再提交；否则 Pages 上仍是旧版本。
> 仓库也保留了 `.github/workflows/deploy.yml`（在 `app/` 中构建并部署），两种部署结果一致。

## 本地开发

```bash
cd app
npm install
npm run dev        # 开发服务器，默认 http://localhost:5173
npm run build      # 类型检查 + 生产构建，输出到 app/dist/
npm run preview    # 预览生产构建
npm run validate:content   # 校验 49 个元件的数据完整性
```

发布更新：

```bash
cd app && npm run build
cd ..
cp app/dist/index.html ./index.html
rm -rf assets && cp -r app/dist/assets ./assets
cp app/dist/favicon.svg ./favicon.svg
git add -A && git commit -m "release: ..." && git push
```

> 直接双击 `dist/index.html` 的 `file://` 路径无法运行 Vite 应用，请使用开发服务器或静态 HTTP 服务。
> 如未来把 Pages Source 改为 GitHub Actions，可直接使用根目录工作流；源码仍在 `app/`。

## 元件清单（49）

**模拟电子技术（20）**：电阻器、电容器、电感器、变压器、二极管、稳压二极管、变容二极管、肖特基二极管、LED、光电二极管、激光二极管、太阳能电池、双极型三极管 BJT、MOSFET、JFET、运算放大器、电压比较器、电流源/电流镜、三端稳压器、石英晶体振荡器。

**数字电子技术（29）**：555 定时器；与门、或门、非门、与非门、或非门、异或门、同或门；三态门、OD 门、CMOS 传输门、施密特触发器；SR 锁存器、D 锁存器、JK/D/T 触发器；74LVC161/74161 计数器、74HC/HCT194 移位寄存器；74HC138/139 译码器、74HC151 数据选择器、CD4532 优先编码器、74HC283 加法器、74HC85 数值比较器、74HC4511 七段译码显示；半导体存储器、DAC（AD7533）、ADC、PLD/CPLD/FPGA。

## 数据模型

每个元件文件导出 `ComponentDoc`（见 `app/src/types.ts`）：

- 标识：`id`、`order`、`course`、`category`、`chapter`、`level`、`symbol`、`lab`、`model3d`
- 内容：`name`、`alias`、`tagline`、`analogy`、`overview`、`principle[]`、`pins[]`、`specs[]`、`formulas[]`、`applications[]`、`pitfalls[]`、`examTips`、`quiz[]`、`related[]`
- 所有文案均为 `{ zh, en, ja, ko }` 四语对象；公式使用 KaTeX。

## 校验与测试

- `npm run validate:content`（在 `app/` 下）：检查 49 个元件是否齐全、顺序唯一、四语字段非空、选项数量一致、答案下标有效、关联元件存在、实验引擎存在、章节引用有效。
- `npm run build`：TypeScript 严格检查 + 生产构建。
- Playwright 自动化截图与交互回归覆盖 49 个元件页、37 个实验、搜索/语言切换/移动端布局。

## 设计说明

- 视觉：暖纸底色 + 深墨蓝，信号橙 / 电流青 / 逻辑蓝区分模电与数电；编辑式排版结合“精密实验台仪器”控件语言（刻度尺、状态灯、拉丝面板、微动效）。
- 阅读负担：首屏保留标题、核心公式、原理图与 3D；类比/概览可展开，原理步骤手风琴，公式/引脚参数/应用与避坑/考场速记/自测放入二级标签页。
- 移动端：响应式栅格、横向可滚动原理图与标签、紧凑头部、触控友好的控件尺寸；已按 360/390/768/1440 宽度检查。

## 参考与素材

- 仅使用公开可访问的开源依赖与自绘 SVG / 程序化 3D 模型；运行时不加载外部图片、字体 CDN 或第三方脚本。
- 视觉与动效参考公开的设计理念（编辑式排版、精密仪器控件、克制动效），未复制任何第三方受版权保护的素材或付费工程文件。

## License

仅用于学习与交流。
