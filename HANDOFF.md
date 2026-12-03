# UI Muse 交接文档

> 交接日期：2026-12-01
> 交接基线：`master` / `fcd301c`
> 远端仓库：`https://gitee.com/emou/ui-muse.git`

## 1. 项目定位

UI Muse 是面向前端开发者与设计师的**组件可视化参考站**，核心目标是统一组件术语，并把设计风格、形态变体、交互参数和页面组织方式沉淀为可复制、可生成提示词的参考内容。

核心链路：

```text
组件 → 变体 / 交互 / 状态 → 页面范式 → 配方提示词 / 代码导出
```

项目是纯前端静态应用，无后端、无数据库、无外部图片资源。组件与变体预览由 DOM、React 和 CSS 变量绘制。

## 2. 当前基线

| 项目 | 当前状态 |
| --- | --- |
| 分支 | `master`，跟踪 `origin/master` |
| 最新提交 | `fcd301c feat: 默认使用亮色主题` |
| 上一主要提交 | `3d912de feat: 扩充内容体系并新增状态、页面与指南模块` |
| 默认主题 | 亮色；用户手动切换后的主题通过 `localStorage` 持久化 |
| 工作区 | 交接前干净，与远端同步 |
| Node 要求 | Node 18+；最近验收环境为 Node 24.22.1 |
| 包管理 | npm |

## 3. 内容规模

| 维度 | 数量 | 说明 |
| --- | ---: | --- |
| 组件 | 85 | 覆盖 8 大分类与 Web / iOS / Android |
| 形态变体 | 57 | 互斥整体形态，覆盖形态、承载、信息承载、动态、语境 5 个家族 |
| 可选项 | 46 | 可与兼容变体叠加的能力开关，按形态 18、状态 7、能力 21 三轴分类 |
| 交互模式 | 21 | 包含触发、反馈、结构化时序（duration / easing / threshold）、取消、键盘替代与减弱动效 |
| 设计风格 | 20 | 区分设计体系、视觉美学与产品调性 |
| 组件状态 | 9 | 默认、悬停、聚焦、按下、禁用、加载、错误、空、选中 |
| 页面范式 | 9 | 登录、列表、详情、设置、审批、搜索、通知、引导、权限异常 |
| 避坑指南 | 15 | 无障碍、错误用法与平台边界 |

组件的风格预览由 `组件 × 风格` 自动组合，**不要把组合数量当作独立设计内容数量**。完整内容清单见 [CONTENT.md](./CONTENT.md)。

## 4. 技术架构

- React 18
- TypeScript 5
- Vite 5
- Tailwind CSS 3
- React Router 6
- Zustand 4
- Lucide React

关键实现：

- 页面使用 `React.lazy` 按路由拆包。
- 组件预览按 `general / data / feedback / mobile` 分类异步加载。
- 变体、交互、状态、页面预览各自独立异步加载。
- 预览缩略统一走 `PreviewThumb`：视口懒挂载 + `PreviewFrame` 的 `fit` 自动缩放，交互缩略默认冻结首帧。
- 风格核心 token 以 `src/data/styles.ts` 为唯一来源，由 `PreviewFrame` 注入 `.pv` CSS 变量。
- 特殊材质和纹理选择器仍保留在 `src/index.css`。
- 主题、收藏和配方保存在 `localStorage` 的 `ui-muse-store`，当前持久化版本为 3。

## 5. 关键目录

```text
src/
├─ data/                组件、变体、交互、风格、配色组、状态、页面、指南
├─ pages/               路由页面
├─ components/
│  ├─ layout/           Header、Footer、SearchBox、AppLayout
│  ├─ preview/          分类异步预览注册表与交互动效控制器
│  └─ ui/               卡片、筛选、配方与复制控件
├─ i18n/                中英文案树（messages / pages / labels）与 I18nProvider
├─ lib/                 提示词、代码导出、工具函数
├─ store/               主题、收藏与配方持久化
└─ types/               内容类型与分类
scripts/
└─ validate-content.mjs 内容完整性校验
```

## 6. 核心设计约束

### 6.1 命名

- 标准名使用 PascalCase。
- 六套设计体系名称有三种状态：`verified`、`absent`、`unknown`。
- `unknown` 显示为“待核验”，不能回退成标准名后显示“一致”。
- `absent` 使用 `—` 表示该体系无对应组件。

### 6.2 变体、可选项与交互边界

- 变体是同一组件的互斥整体形态，同一时刻只能选一种。
- 可选项是叠加在变体之上的能力开关，只改「有没有这个能力」，可与兼容变体共存；数据在 `src/data/options.ts`。
- 46 个可选项各有独立示意，注册在 `src/components/preview/options.tsx`；向导第 4 步与组件详情用 `PreviewThumb kind="option"` 渲染，新增可选项必须同时补一张预览。
- 状态是某一时刻的表现（如 loading、error），动效触发方式归交互，都不进变体库。
- 交互是可跨组件复用的行为。
- 变体可通过 `interactionId` 关联交互，避免两份内容参数矛盾。
- 配色、圆角、阴影属于风格，不算形态变体。

### 6.3 风格令牌

`src/data/styles.ts` 中的 `tokens` 同时驱动：

- 组件预览；
- 风格详情页；
- 配方提示词；
- CSS Variables、Tailwind、JSON、Button HTML、Button React 导出。

新增风格时不要单独在 CSS 中复制一套核心颜色和圆角。

### 6.3.0 语义色与派生态

- 每个风格只在 `tokens` 里给 `success / warning / danger / info` 四个基准色，**不写 hover / active / soft / border**。
- `src/lib/semanticColor.ts` 用 `color-mix` 现算四个派生态：表面亮度低于 0.42（`isDarkSurface`）时 hover / active 往白提，否则往黑压；`soft` = 12% 基准色 + `var(--pv-surface)`，`border` = 32% 基准色 + `var(--pv-line)`。
- `getStyleCssVariables` 把派生结果并进 `--pv-<语义>-hover` 等变量，`PreviewFrame` 注入后预览可直接用；`semanticTailwindColors` 让 Tailwind 导出得到 `colors.style.success.{hover,active,soft,border}`。
- 在 `PreviewFrame` 之外用这些变量（例如风格详情页的配色卡）要先把 `--pv-surface` / `--pv-line` 挂到容器上，否则 `color-mix` 没有基准。校验会断言派生值以 `color-mix` 开头且方向与表面亮度一致。

### 6.3.1 配色组

- `StylePalette`（`src/types/index.ts`）只覆盖 `primary / primarySoft / onPrimary / buttonBg` 四个强调色，圆角、描边、投影、字阶仍由风格决定。
- `src/data/stylePalettes.ts` 为 17 个风格各写 2–4 组配色（`dark-neutral` / `high-contrast` / `m3-expressive` 暂无配色组），导出 `stylePalettes` 与 `palettesOf(styleId)`。
- 定风格可以跳过：不选风格也能继续，组件预览按 `business` 兜底，提示词省略风格节并把后续小节连续前移（`src/lib/prompt.ts` 按存在的块动态编号）。
- `getStyle(id, paletteId?)` 命中配色时合并令牌并重算 `colorPalette`；`getPalette(styleId, paletteId)` 取名称与说明。
- `src/components/preview/palette.tsx` 的 `PaletteProvider` / `usePaletteId` 用 context 下发选择，`PreviewThumb`、`InteractionDemo` 自动兜底读取，新预览组件不必逐层传 `paletteId`。
- 配方用 `RecipeState.paletteId` 持久化；`styleIds` 仍是数组仅为兼容旧 `localStorage`，实际只有一个元素。


### 6.4 配方

- 配方支持风格、组件、变体、可选项、交互五类内容；风格是单选，替换时 `toggleRecipeItem` 直接覆盖旧风格并清空配色，风格页在对应卡片的添加按钮上方给一次气泡提示。
- 右下角 `RecipeBar` 是配方购物车：圆形按钮 + 数量角标，展开后按五类分组列出缩略图，列表限高可滚动；`/recipe` 仍是完整编辑页。
- 配方卡片分组逻辑在 `src/lib/recipeGroups.ts`，配方页与购物车共用，避免两处名称映射漂移。
- 定调向导保存配方时会保留已有变体与可选项；`RecipeState.optionIds` 是全局叠加层，不挂在单页下。
- 配方目前只有一份，支持 Markdown / JSON 导出，不支持云端同步或多配方管理。
- 页面选择（`PageSelection`）只参与提示词生成，不写入配方；第 4 步的「已选清单」是唯一回看入口。
- 卡片操作统一用 `src/components/ui/CardActions.tsx`：复制提示词（纯图标）+ 加入配方，固定右下角；不要再在单个页面里手写这一对按钮。
- 收藏入口由 `src/lib/uiFlags.ts` 的 `SHOW_FAVORITES` 控制，当前为 `false`；`Favorites` 页面、store 与导出逻辑保留，恢复时改回 `true` 即可。

## 7. 本地运行与验收

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # TypeScript 检查
npm test           # 内容完整性、引用与预览覆盖率校验
npm run build      # 类型检查 + 生产构建
npm run preview    # 预览 dist
npm run check      # 类型检查 + 内容校验 + 构建
```

最近一次 `npm run check` 已通过，输出：

```text
内容校验通过：85 组件 / 57 变体 / 46 可选项 / 21 交互 / 20 风格 / 9 状态 / 9 页面范式 / 46 指南
```

`scripts/validate-content.mjs` 会检查：

- 各内容维度 ID 唯一；
- 组件、变体、可选项、交互、页面、指南之间的引用有效；
- 变体与可选项 ID 不重叠，可选项的 `excludesVariantIds` / `conflictsWith` 指向同组件的合法条目；
- 组件标准名为 PascalCase；
- 命名状态合法，未知项不会被伪装成已知名称；
- 组件覆盖全部风格；
- 风格 token 与派生配色一致；
- 五种代码导出均非空，React 示例包含焦点样式；
- 所有内容都有对应预览注册项。

## 8. 内容扩展流程

### 新增组件

1. 在 `src/data/components.ts` 追加数据。
2. 在对应 `general.tsx`、`data.tsx`、`feedback.tsx` 或 `mobile.tsx` 中添加同名预览。
3. 补齐分类、平台、复杂度、别名、使用场景、结构拆解和有效关联组件。
4. 命名不确定时省略，保持“待核验”；明确无对应时填 `—`。
5. 有明确键盘交互的组件，在 `src/data/componentSemantics.ts` 补一条同名记录（`role` / `focus` / `keyboard` / `aria` / 可选 `parts`）；语义 key 必须等于组件 id，`npm test` 会校验按键与 aria 条数下限。

### 新增变体

1. 在 `src/data/variants.ts` 追加数据，先确认它确实是互斥形态；能叠加的能力开关应写进 `src/data/options.ts`。
2. 在 `src/components/preview/variants.tsx` 添加同名预览。
3. 选择正确家族；涉及跨组件行为时填写 `interactionId`。

### 新增可选项

1. 在 `src/data/options.ts` 追加数据，`category` 只能选 `appearance / state / capability`。
2. 补英文覆盖到 `src/data/en/options.ts`。
3. 需要排除某些变体时填 `excludesVariantIds`，与同组件其它可选项互斥时填 `conflictsWith`（双向都可声明）。
4. 有前置条件就填 `requires`，取值必须在 `OptionRequirement` 词表里（`overflow-x`、`async-data`、`detail-content` 等）；不满足时只是给场景加负担，不要写进必选项。
5. 改控件尺寸的必须挂 `density: 'compact' | 'standard' | 'comfortable'`，尺寸数值取 `src/data/density.ts`，不要自造第四档或另起「紧凑 XX」概念；同一组件最多一个密度项。
6. 可选项没有独立预览，组件详情页会按所属组件自动列出；运行 `npm run check` 校验引用、前提词表与密度唯一性。

### 新增交互

1. 在 `src/data/interactions.ts` 追加数据。
2. 必须补齐 `cancellation`、`keyboardAlternative`、`reducedMotion`，以及结构化的 `timing`（`duration` / `easing` / `threshold`，至少一项；时长必须写成 `220ms` 这类可直接解析的形式）。
3. 在 `src/components/preview/interactions.tsx` 添加循环示意。

### 新增风格

1. 在 `src/data/styles.ts` 追加完整风格对象和 26 个 token（22 个基础令牌 + `success` / `warning` / `danger` / `info` 四个语义色）。
2. 在 `src/data/stylePalettes.ts` 补 2–4 组配色（可先留空，界面会显示「这个风格以单色骨架为主」）。
3. 不需要逐个组件添加风格记录。
4. 运行 `npm test` 确认派生配色、预览和代码导出一致。

### 新增状态、页面或指南

- 状态：修改 `src/data/states.ts` 与 `src/components/preview/state.tsx`。
- 页面：修改 `src/data/patterns.ts` 与 `src/components/preview/patterns.tsx`。
- 指南：修改 `src/data/guidelines.ts`。
- 完成后必须同步更新 [CONTENT.md](./CONTENT.md) 并运行 `npm run check`。

## 9. 主要路由

| 路径 | 页面 |
| --- | --- |
| `/` | 探索 |
| `/components`、`/component/:id` | 组件库、组件详情 |
| `/variants` | 形态变体库 |
| `/interactions` | 交互模式库 |
| `/states` | 组件状态矩阵 |
| `/patterns` | 页面范式 |
| `/guidelines` | 避坑与无障碍 |
| `/styles`、`/styles/:id` | 风格专题、风格详情与代码导出 |
| `/naming` | 命名对照 |
| `/wizard` | 定调向导 |
| `/recipe` | 我的配方 |
| `/favorites` | 收藏与随机灵感 |

搜索和筛选状态尽量写入 URL，例如：

```text
/variants?variant=card-floating
/interactions?interaction=undo-snackbar
/states?state=error&category=form
/patterns?pattern=approval
/guidelines?guide=visible-keyboard-focus
```

## 10. 部署与运维

- 构建产物为 `dist/`，已在 `.gitignore` 中忽略，不提交到仓库。
- 项目使用 `BrowserRouter`，静态托管平台必须配置 SPA 回退到 `index.html`，否则刷新详情页会出现 404。
- 当前无环境变量和外部服务依赖。
- 推送前至少执行 `npm run check`。
- 当前远端为 Gitee，推送命令：

```bash
git push origin master
```

## 11. 已知限制与风险

- 所有预览都是视觉示意，不是可直接投产的功能组件。
- 导出的 Button 代码只演示样式令牌，不包含加载、提交、图标和业务状态。
- 命名表仍存在“待核验”项，内容扩张时需要持续核对官方文档。
- 尚未建立真实读屏软件和多浏览器自动化测试。
- SEO 目前依赖运行时页面元信息，没有 SSR / SSG / 预渲染。
- 配方只保存在当前浏览器，没有云同步、分享链接或多配方管理。
- 变体预览块目前约 54.5 kB，gzip 约 10.4 kB；46 个可选项各自有独立预览，继续扩变体时仍建议按家族拆分。
- 定调向导第 3 步会同时用到组件、变体、交互三类预览块，首屏按需加载 2–4 个 registry；新增预览卡片时不要再额外引入同步 import。
- 交互动效尊重 `prefers-reduced-motion`，但复杂交互仍应在真实设备上验证。

## 12. 后续建议优先级

1. 持续核验命名表，逐步减少“待核验”项。
2. 变体继续增长时，按家族拆分预览模块，控制单块 gzip 在 10 kB 以内。
3. 补充真实读屏、键盘和移动设备验收清单。
4. 如需搜索收录，评估 SSG / 预渲染方案。
5. 如需团队协作，增加配方分享、导入导出和多配方管理。
6. 保持内容校验脚本与内容模型同步，避免只扩数据不扩预览。

## 13. 最近主要变更

- 分类校正：`table-inline-edit` 从 Table 变体改为表格可选项；Modal 新增 `modal-popconfirm` 轻量确认气泡（点击处弹小气泡，不遮挡整页）。内容规模更新为 85 组件 / 55 变体 / 43 可选项。
- 未选页面 = 自定义页面：新增 `CUSTOM_PAGE_ID = 'custom'`（`src/types/index.ts`）。向导在 `pageIds` 为空时用 `pickOf('custom')` 顶上一个虚拟页，`recipe` / `buildPrompt` / `PromptStep` 全部按「一页」走；第 4 步不再给空态，`CustomPageCard` 按分类铺开该端全部组件（带搜索框，命中别名/中文名），已选行复用 `ComponentRow`（可展开换变体、叠交互）；提示词第 3 节写成 `### 3.1 当前页面（自定义配置）`，section 引语改成「不预设骨架，布局按需求自行组织」，`pageSection` 里 `pagePatternMap` 取不到就走这一支（`pickRows` 抽成公共函数）。
- 首页把「定调向导」提到 Hero 正下方做主入口：Hero 增加「用向导配一个页面 / 先逛逛组件库」双 CTA，向导区改成整幅色带（5 步编号流程 + 输出提示词示例卡 + 约 2 分钟说明），文案改为「跟着向导下一步，配出你要的页面提示词」；同时修掉首页英文模式下风格 / 变体 / 交互 / 分类名仍是中文的问题（改用 `pickName` 与 `labels.interactionCategory`），stats 断点改为 `sm:3 / lg:5`。
- 定调向导第 3 步改为**单选一种风格**：旧「最多选 2 个」规则作废。选中后在该风格**卡片内部底部**展开这一风格的配色行（默认 + 2–4 组），换色只换强调色。
- 新增配色层：`src/data/stylePalettes.ts`（15 风格 × 2–4 组）、`src/components/preview/palette.tsx`（`PaletteProvider` / `usePaletteId`）、`getStyle(id, paletteId?)` 与 `getPalette`；预览、提示词（`styleSection` 增「强调配色 + 换色范围」）、配方（`paletteId`）三处贯通。
- 中英覆盖扩到全站：新增 `src/i18n/pages.ts`（页面与抽屉文案，13 组 + `ui` / `common` / `meta` / `focus` / `drawer` / `componentStep` / `promptStep`）与 `src/i18n/labels.ts`（数据枚举中英映射 + `pickName`）；组件详情、风格详情、完整说明抽屉、向导组件步与焦点面板、AppLayout 元信息一并改完。
- 定调向导补齐预览：五步（选端 → 选页面 → 定风格 → 配组件 → 生成提示词），端必选 Web / 移动端；页面、组件、变体、交互四类选项都带缩略图，新增 `PreviewFrame.fit`、`PreviewThumb`、`OptionTile`，第 4 步为「选项 + 右侧焦点面板」（窄屏改为展开行内预览），第 5 步增加已选清单回看；交互支持多选叠加；「完整说明」改为右侧抽屉（`DetailDrawer`），不再离页导致已选丢失。
- 移动端预览改为真实布局：新增 `preview/patternsMobile.tsx`（9 个页面范式的手机排布，设置页为分组折叠而非左栏）与 `preview/componentsMobile.tsx`（Select / Dropdown / Modal / Steps / DatePicker / Cascader / Tree / Menu / Collapse / UserCenter / Card / Drawer / TimePicker / List），`PreviewDevice` 由 `RegistryPreview` 按端选注册表，缺条目时回落桌面骨架；窄屏页面卡左上角另有 ⓘ 直达说明抽屉；
- 风格预览改为整页：`preview/stylePage.tsx` 画一个迷你工作台页面（桌面带侧栏、移动端带底部标签栏），在各风格令牌下重绘，替代原来的单个 Button；
- 页面选择可跳过：不选页面也能继续，此时按「当前页面」（自定义页面）处理 —— 第 4 步列全部组件，提示词写成自定义页面的组件/变体/交互规格（见本节第一条，旧版空态已废弃）；
- 修掉移动端 Modal / Drawer 预览被裁切的问题（无高度容器里的 `absolute inset-0` 遮罩把弹层切掉一半，现改为固定 148px 屏高 + 整屏遮罩）；同时修掉 5 个页面范式预览超出 164px 帧高被裁切的问题，以及 `/variants` 在 <1024px 时网格轨道被横向卡片行撑开导致的整页横向滚动（`grid-cols-1` + `min-w-0`）。
- 向导底部导航改为吸底：`sticky bottom-0` + 背景模糊，长页面滚动时「上一步 / 下一步」始终可点。注意 Tailwind 的 `bg-canvas/92` 不会生成（92 不在默认透明度刻度里），这里用内联 `rgb(var(--c-canvas) / .92)`。
- 新增中英多语言：`src/i18n/`（`I18nProvider` + `messages.ts` 界面壳与向导、`pages.ts` 全站页面、`labels.ts` 枚举映射），右上角切换、存 `localStorage`、同步 `<html lang>`；覆盖全站界面，内容库正文仍是中文，英文界面并排显示 `nameEn`。
- 新增 MIT 许可证（`LICENSE` + `package.json` 的 `license` 字段）与英文 README（`README.en.md`），两份 README 互相链接并都带许可说明。
- `3d912de`：完成内容体系扩展，新增状态矩阵、页面范式、指南、统一风格令牌、代码导出、搜索深链、SEO、拆包和内容校验。
- `fcd301c`：默认主题改为亮色，保留用户手动切换后的持久化选择。
