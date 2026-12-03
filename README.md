# UI Muse

**简体中文** · [English](./README.en.md)

面向前端开发者与设计师的**组件可视化参考站**：统一 Web / App 组件命名，比较设计风格与形态变体，拆解交互参数，并用状态矩阵、页面范式与避坑指南补充真实实现决策。

核心链路：**组件 → 变体 / 可选项 / 交互 / 状态 → 页面范式 → 配方提示词 / 代码导出**。

完整内容清单见 [CONTENT.md](./CONTENT.md)，交接与维护说明见 [HANDOFF.md](./HANDOFF.md)。

## 快速开始

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # TypeScript 检查
npm test           # 内容完整性、引用与预览覆盖率校验
npm run build      # 类型检查 + 生产构建
npm run check      # 类型检查 + 内容校验 + 构建
```

要求 Node 18+。

## 内容规模

| 维度 | 内容 |
| --- | --- |
| 组件 | 85 个，覆盖 8 大分类与 Web / iOS / Android |
| 形态变体 | 57 个，互斥的整体形态，覆盖形态、承载、信息承载、动态、语境 5 个家族 |
| 可选项 | 46 个，可与兼容变体叠加的能力开关，按形态 18、状态 7、能力 21 三轴分类；17 条带适用前提，4 条带密度档位 |
| 交互模式 | 21 个，包含触发、反馈、结构化时序（时长 / 曲线 / 阈值）、取消、键盘替代与减弱动效 |
| 设计风格 | 20 种，区分设计体系、视觉美学与产品调性 |
| 组件状态 | 9 种标准状态与反馈要求 |
| 页面范式 | 9 个可组合页面骨架 |
| 避坑指南 | 15 条无障碍、错误用法与平台边界 |

组件的风格预览由 `组件 × 风格` 自动组合，不应把组合数量当作独立设计内容数量。

## 功能一览

| 模块 | 能力 |
| --- | --- |
| 探索页 | 全局搜索、端分流、风格速览、变体与交互示例、新内容维度入口 |
| 组件库 | 分类、端、复杂度筛选，URL 状态恢复，预览风格选择，加载更多 |
| 组件详情 | 多风格 / 多形态预览、可选项、命名对照、结构拆解、相关交互、状态矩阵入口 |
| 形态变体库 | 5 家族筛选、组件筛选、横向对比、深链定位、关联交互 |
| 交互模式库 | 分类与端筛选、播放 / 暂停 / 重播、离屏暂停、无障碍信息 |
| 状态矩阵 | 默认、悬停、聚焦、按下、禁用、加载、错误、空、选中状态 |
| 页面范式 | 登录、列表、详情、设置、审批、搜索、通知、引导、权限异常 |
| 避坑指南 | 无障碍、常见错误与平台边界 |
| 风格专题 | 风格元信息、完整 token、语义色基色与派生态、CSS / Tailwind / JSON / HTML / React 导出 |
| 命名对照 | 85 组件 × 6 体系，区分已核验、无对应与待核验 |
| 定调向导 | 选端 → 选页面 → 定风格 → 配组件 → 生成提示词；端必选（Web / 移动端），页面可跳过，**风格单选一种且可整体跳过**并在卡片内底部选配色组，交互可多选叠加，可选项按组件叠加并带预览卡，完整说明在右侧抽屉里展开，不离开向导 |
| 我的配方 | 多选内容、备注、Markdown / JSON 导出 |
| 我的收藏 | 本地收藏、Markdown / JSON 导出、随机灵感（入口当前由 `SHOW_FAVORITES` 关闭，页面与逻辑保留） |
| 全局 | 亮暗主题、响应式导航、⌘K 搜索、键盘结果导航、页面级元信息 |

## 术语与分类边界

- **组件 Component**：可复用界面单元，标准名使用 PascalCase。
- **变体 Variant**：同一组件的互斥整体形态，同一时刻只能选一种；配色与圆角属于风格，不算形态变体。
- **可选项 Option**：叠加在变体之上的能力开关（如滚动隐藏、纯图标、首列冻结、一键清空），只改「有没有这个能力」，不改骨架与位置，可与任意兼容变体共存。
- **交互 Interaction**：可跨组件复用的行为，必须说明触发、反馈、参数与取消方式。
- **状态 State**：组件在当前时刻的表达，如 loading、error、empty。
- **风格 Style**：配色、圆角、描边、阴影、字体与动效 token 的组合。
- **页面范式 Page Pattern**：多个组件、状态与布局组成的完整页面骨架。
- **配方 Recipe**：风格、组件、变体、可选项与交互的可导出提示词。

判定标准：能同时存在的，是可选项；只能二选一的整体形态，是变体；某一时刻的表现，是状态；动效的触发方式，是交互。

变体与交互可以有关联，例如“滚动隐藏标签栏”是可选项，关联通用的“滚动隐藏导航”交互；两者共享同一语义，不重复定义参数。`button-loading` 这类某一时刻的表现归状态矩阵，不进变体库。

## 风格令牌

`src/data/styles.ts` 是风格核心 token 的唯一来源。`PreviewFrame` 将 token 映射为 `.pv` CSS 变量，风格页、提示词与代码导出都读取同一份数据。

token 包含圆角、描边、表面、文字、主色、阴影、模糊与字体。特殊材质和纹理选择器仍保留在 `src/index.css`。

支持导出：

- CSS Variables
- Tailwind 配置
- JSON
- Button HTML
- Button React

导出的 Button 示例只演示设计令牌，不代表完整组件库实现。

## 配色组

一个风格只换色也需要几十处 token 同步，所以配色组被单独抽出来：`StylePalette` 只覆盖 `primary / primarySoft / onPrimary / buttonBg` 四个强调色，圆角、描边、投影、字阶仍由风格本身决定。

- `src/data/stylePalettes.ts` 定义每种风格的 2–4 组配色，`palettesOf(styleId)` 取用；`src/data/styles.ts` 的 `getStyle(id, paletteId?)` 命中配色时合并令牌并重算派生配色，`getPalette(styleId, paletteId)` 取配色元信息（名称、说明）。
- 预览通过 `PaletteProvider` / `usePaletteId` 用 context 下发，`PreviewThumb`、`InteractionDemo` 自动优先读 context，所以向导各步、完整说明抽屉、焦点面板都不必逐层透传 `paletteId`。
- 向导第 3 步是**单选一种风格**，选中后在这张卡片内部底部展开该风格的配色行；提示词里写成「强调配色：名称 + 主色 / 浅底 / 主色上的文字 + 换色范围」。
- 风格也可以整体跳过：不选风格直接进下一步，预览按 `business` 默认骨架兜底，提示词省略风格章节并自动顺延后面的小节编号（页面节从 3 变 2，依次前移）。
- 配方以 `RecipeState.paletteId` 持久化；`styleIds` 仍是数组只为兼容旧 `localStorage`，实际只存一个。


## 预览与缩略

预览都是固定像素尺寸的 DOM 示意图（196–256px 宽），放进不同大小的卡片时需要不同的缩放策略：

- `PreviewFrame` 的 `scale` 用于已知尺寸的固定倍率；`fit` 会测量容器可用空间自动包含缩放（`0.2–1`），`padding="tight"` 收紧画布内边距。
- `PreviewThumb` 在此之上增加视口懒挂载：进入视口前只渲染占位，避免一屏挂载上百个预览。
- 交互类缩略默认 `data-paused` 冻结首帧，只有当前焦点项通过 `playing` 打开播放，保证同屏最多一个循环动效。

定调向导、页面范式、变体与交互卡片都复用这一层，新增卡片时不要再手写 `scale` 魔法数。

可选项同样走 `PreviewThumb kind="option"`：`src/components/preview/options.tsx` 是独立注册表，46 个可选项各有一张示意，讲清「叠加这项能力后多了什么」。向导第 4 步与组件详情页的「可选项」都用缩略卡展示，不再退化成纯文字 chips；`scripts/validate-content.mjs` 会逐个检查可选项预览覆盖，缺一张就报错。

向导第 3 步在 ≥1024px 时用右侧焦点面板放大当前悬停项；窄屏没有这一栏，改为在展开的组件行里给一块预览，选变体即刻反映，避免只剩缩略图。

### 按端切换预览

`PreviewDevice = 'desktop' | 'mobile'` 决定**渲染哪一套骨架**，不是给桌面图套外壳：

- 页面范式：`patternsMobile.tsx` 里是同一页面在手机上的真实排布 —— 设置页没有左侧分栏，改为分组折叠；列表页是卡片 + 底部标签栏；详情页操作沉到底部。
- 组件：`componentsMobile.tsx` 覆盖了形态差异最大的那些（Select 变底部选择面板、Dropdown 变 ActionSheet、Modal 变居中对话框、Steps 变竖向、DatePicker 变滚轮、Cascader 变两列级联、Tree 变缩进列表、Menu 变侧滑抽屉、UserCenter/Card/Drawer/TimePicker 等）。
- 没有移动端条目的组件回落到桌面骨架 —— 这类多为形态中性的基础件（Button、Tag、Badge、Avatar、Progress、Skeleton、Switch、Input …），左右差异主要在尺寸与触摸区，不是布局。

新增移动端预览时放到对应 `*Mobile.tsx` 的注册表里即可，`RegistryPreview` 会按 `device` 优先取移动端条目、缺失时才回落。这些注册表按需动态加载，只选了移动端才会请求对应 chunk。

窄屏（<1024px）没有右侧焦点面板，页面卡的左上角有 ⓘ 直达「完整说明」抽屉，不必靠悬停。

### 风格整页预览

`StylePagePreview`（桌面 292×168 / 移动 200×356）是一个迷你「工作台」页面：顶栏、侧边导航或底部标签栏、指标卡、带状态标签的列表、进度条。它在各风格令牌下重绘，用来横向比配色、圆角、字阶、阴影和密度 —— 比单个 Button 更能说明「这套风格落到整页是什么样」。样式上它刻意只用一个页面，换风格时看到的是同一张图，差异才可归因到令牌。

页面选择可以整体跳过：不选页面时，向导把这次配置当成一个「当前页面」（自定义页面，`CUSTOM_PAGE_ID = 'custom'`）。第 4 步不再给空态，而是按分类铺开该端的全部组件（带搜索框，85 个里任意挑）；提示词的页面节写成 `### 3.1 当前页面（自定义配置）`（跳过风格时为 `### 2.1`），只规定组件、变体、可选项与交互，明确「不预设骨架，布局按需求自行组织」。

## 多语言

界面支持中文 / English，切换在右上角，选择存 `localStorage`，`<html lang>` 跟着变。

文案集中在 `src/i18n/`：`messages.ts` 是界面壳与向导，`pages.ts` 是全站页面与抽屉，`labels.ts` 放数据层枚举的中英映射（分类、平台、复杂度、风格分类、无障碍、动效、变体家族、交互分类、指南分类、严重级别）并提供 `pickName`。中英是键路径完全一致的树（`en: typeof zh`），漏译会直接类型报错；缺译时回落中文，再回落 key 本身。

覆盖范围是**全站界面**：导航、首页、组件库、组件详情、变体库、交互库、风格专题与详情、状态矩阵、页面范式、指南、命名对照、配方、收藏、404、定调向导五步与「完整说明」抽屉。数据条目在英文界面下主标题显示 `nameEn`、副标题保留中文名，枚举值走 `labels`。

仍未翻译的是**内容库正文**（组件、变体、风格、页面范式的 description / summary / features 等中文原文）与生成的提示词 —— 这些属于内容资产而非界面文案，改语言时不会伪装成英文。可选项的 `summary / features / promptLine` 已有英文覆盖，放在 `src/data/en/options.ts`。

新增文案的约定：界面壳写进 `messages.ts`，页面文案写进 `pages.ts` 并保持 `pagesEn: typeof pagesZh`；列表类文案（导航、步骤名、要点）用数组，组件侧 `list('a.b')` 读取。

## 数据模型

```ts
interface UIComponent {
  id: string
  name: string
  nameCn: string
  aliases: string[]
  category: CategoryId
  subCategory?: string
  platforms: Platform[]
  complexity: 'basic' | 'composite' | 'business'
  variants: ComponentVariant[]
  description: string
  useCases: string[]
  relatedComponents: string[]
  naming?: Partial<Record<SystemId, string>> // 缺省=待核验，'—'=无对应
  anatomy?: string[]
}

interface DesignVariant {
  id: string
  componentId: string
  name: string
  nameEn: string
  family: 'shape' | 'container' | 'density' | 'motion' | 'context'
  features: string[]
  behaviors: string[]
  interactionId?: string
}

interface ComponentOption {
  id: string
  componentId: string
  name: string
  nameEn: string
  summary: string
  promptLine: string
  features: string[]
  category: 'input' | 'density' | 'data' | 'motion' | 'content'
  defaultOn?: boolean
  excludesVariantIds?: string[]
  conflictsWith?: string[]
}

interface InteractionPattern {
  id: string
  trigger: string
  behavior: string
  params: string
  cancellation: string
  keyboardAlternative: string
  reducedMotion: string
}
```

## 如何新增内容

1. 在对应 `src/data/*.ts` 添加数据；可选项写进 `src/data/options.ts`，不要混进 `variants.ts`。
2. 在 `src/components/preview/` 的注册表添加同名渲染函数（可选项写进 `options.tsx` 的 `optionPreviews`），复用 `.pv-*` 类和 token。
3. 运行 `npm test` 检查 ID、引用、风格覆盖与预览覆盖率。
4. 同步更新 [CONTENT.md](./CONTENT.md) 的内容目录。
5. 运行 `npm run check` 完成类型、内容与构建验证。

新增风格时只需补完整风格数据和 token，不需要逐个组件添加风格记录。

## 目录结构

```text
src/
├─ data/                组件、变体、交互、风格、状态、页面、指南
├─ pages/               路由页面
├─ components/
│  ├─ layout/           Header、Footer、SearchBox、AppLayout
│  ├─ preview/          分类异步预览注册表与交互动效控制器
│  └─ ui/               卡片、筛选、配方与复制控件
├─ lib/                 提示词、代码导出、工具函数
├─ store/               主题、收藏与配方持久化
└─ types/               内容类型与分类
scripts/
└─ validate-content.mjs 内容完整性校验
```

## 路由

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

## 说明

- 预览是视觉示意，不是可直接投产的功能组件。
- 命名内容参考主流设计体系公开文档；待核验项会明确标注，不会伪装成一致。
- 收藏、配方与主题只保存在浏览器本地。
- 生成的提示词和代码是设计约束补充，实际落地仍需结合业务、框架与无障碍测试。

## 许可

本项目以 [MIT 许可证](./LICENSE) 开源：可自由使用、复制、修改、合并、发布、分发、再许可与销售，只需保留版权声明与许可声明；软件按「原样」提供，不附带任何担保。

命名对照中提及的 Ant Design、TDesign、Element Plus、Arco Design、Material Design、Apple HIG 等名称归各自所有者，此处仅作对照说明之用。
