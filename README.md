# UI Muse

面向前端开发者与设计师的**组件可视化参考站**：收录 Web / App 的通用与移动端专属组件，统一标准命名与别名，展示 8 种设计语言下的视觉差异，并把「形态变体」与「交互模式」做成可看、可复制、可打包成提示词的参考库。

解决的核心问题：设计师说「弹窗」、开发说「Dialog」、组件库写 `Modal` —— 术语对不上。UI Muse 用一个标准 PascalCase 名字做锚点，把中文名、别名、各大组件库的叫法放在同一张表里；更进一步，把「底部标签栏做成悬浮胶囊、下滑隐藏」这类做法命名为**变体**，把「滚动隐藏导航」这类行为命名为**交互**，最终打包成一段可直接插入任意开发提示词的**配方**。

## 快速开始

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 类型检查 + 产物构建（dist/）
npm run preview  # 预览构建产物
```

要求 Node 18+（开发时使用 Node 24 / npm 11）。

## 功能一览

| 模块 | 能力 |
| --- | --- |
| 探索页 | Hero 搜索、端分流（Web / App）、8 种风格速览、变体与交互示例、精选组件、8 大分类索引、定调向导入口 |
| 组件库 | 端切换（全部 / Web / App）、左侧分类树、复杂度 / 风格筛选、排序、模糊搜索、加载更多 |
| 组件详情 | 8 种风格变体 / 5 种形态变体双模式切换、标准命名卡、命名对照表、结构拆解、相关交互、复制组件说明、加入配方 |
| 形态变体库 | 60 个变体（4 个家族，含循环动效），左侧按组件导航、行内横向滚动对比，复制变体说明、加入配方 |
| 交互模式库 | 10 种交互，按「触发 → 反馈 → 参数」拆解，循环动效演示，分类与端筛选 |
| 风格专题 | 8 种风格的介绍 Banner、配色、字体建议、代表产品，以及该风格下全部组件 |
| 命名对照 | 68 个组件 × 6 个设计体系的命名总表，差异高亮，附术语表（组件 / 变体 / 交互 / 风格 / 配方） |
| 定调向导 | 选端 → 定风格 → 挑组件 → 配交互 → 生成提示词，每一步单问题 + 示例预览，可一键存入配方 |
| 我的配方 | 多选风格 / 组件 / 变体 / 交互，实时生成「设计规格补充」，复制或下载 .md，可加备注 |
| 我的收藏 | 本地收藏、导出 Markdown / JSON 命名清单、随机灵感 |
| 全局 | 亮 / 暗主题、桌面三栏 → 平板双栏 → 手机单栏响应式、⌘K 聚焦搜索、底部悬浮配方栏 |

## 术语（站点自己的命名体系）

| 术语 | 英文 | 含义 |
| --- | --- | --- |
| 组件 | Component | 可复用的界面单元，标准名用 PascalCase，如 `BottomTabBar` |
| 变体 | Variant | 同一组件的不同**做法**（形态 + 交互），如「悬浮胶囊」「滚动隐藏」 |
| 交互 | Interaction | 用「触发 → 反馈 → 参数」描述的行为，如「滚动隐藏导航 220ms」 |
| 风格 | Style | 配色、圆角、投影、字体构成的气质，如「玻璃拟态」 |
| 配方 | Recipe | 风格 + 组件 + 变体 + 交互的打包结果，可导出为提示词 |

## 变体分类学（研究结论）

判断一个东西算不算「变体」，只看一条：**它是否改变了组件的做法，而不是只改配色与圆角**。满足下面任一条件即可归类：

1. 改变了元素的**物理形态或位置**（贴边 / 悬浮 / 中心凸起 / 收起成图标轨道）；
2. 改变了内容的**承载容器**（列表 / 宫格 / 半屏 / 接近全屏 / 全屏 / 顶部横幅）；
3. 改变了**信息密度**（卡片化 / 双行 / 分组吸顶 / 行内展开 / 横向滑动 / 分段输入）；
4. 改变了**随操作的行为**（滚动隐藏 / 大标题折叠 / 无限加载）。

据此把 60 个变体分成 4 个家族，这也是变体库顶部的筛选维度：

| 家族 | 数量 | 判断标准 | 已收录示例 |
| --- | --- | --- | --- |
| 形态与位置 Shape | 14 | 同一个组件换个形状或落点 | 贴边底栏 / 悬浮胶囊 / 中心凸起 / 收起式侧栏 / 分裂按钮 / 胶囊步进器 / 环形进度 |
| 承载方式 Container | 20 | 同样的内容换个容器装 | 列表式 / 宫格式 / 半屏 / 多段拖拽 / 全屏弹层 / 顶部横幅 / 超级菜单 / 右键菜单 / 全屏搜索 |
| 信息密度 Density | 20 | 一屏能看到多少信息 | 表格转卡片 / 首列冻结 / 紧凑斑马纹 / 可展开行 / 分组吸顶 / 纯图标 / OTP 分段 / 加载更多 |
| 动态行为 Motion | 6 | 组件如何随操作响应 | 滚动隐藏胶囊 / 大标题折叠 / 无限加载 / 跑马灯 / 放射展开 / 滑块指示 |

**还可以继续扩的方向**（尚未收录，供后续补齐）：命令面板（Command Palette）、批量选择模式（Edit Mode）、就地编辑（Inline Edit）、拖拽排序、平板双栏（Split View）、底部工具栏（Bottom Toolbar）、渐进式披露、骨架到内容的无缝过渡。

## 提示词是怎么生成的

配方与定调向导都会调用 `src/lib/prompt.ts` 的 `buildPrompt()`，输出一段自包含的 Markdown：

1. **用法声明**：整段追加到现有开发提示词末尾；冲突时以原始需求为准。
2. **目标端**：Web / App / 双端，附平台实现约束。
3. **视觉风格**：每个风格给出气质、特征、设计令牌（主色 / 辅助色 / 背景 / 表面 / 文字）、字体建议、参考产品。
4. **组件清单**：标准名 + 中文 + 端 + 分类 + 关键结构，并声明「不要使用别名」。
5. **形态变体**：每个变体的形态、特征、交互步骤。
6. **交互规范**：触发条件、反馈、毫秒级参数、适用与避免。
7. **实现与验收**：CSS 变量管理令牌、`prefers-reduced-motion` 降级、44×44 触摸目标、命名一致性。

## 技术栈

- React 18 + TypeScript 5
- Vite 5（构建，产物 gzip 后约 133 KB）
- Tailwind CSS v3 + CSS Variables 主题系统（亮 / 暗）
- React Router v6
- Zustand（主题、收藏、配方，`localStorage` 持久化）
- Lucide React（图标）

无后端，全部数据为本地 TypeScript 静态数据。

## 目录结构

```
ui-muse/
├─ index.html                  # HTML 入口（含 SEO / OG 元信息、内联 favicon）
├─ tailwind.config.js          # 主题色映射到 CSS 变量、字体、动效
├─ postcss.config.js
├─ vite.config.ts              # 别名 @ → src、vendor 分包
└─ src/
   ├─ main.tsx                 # 挂载 + BrowserRouter
   ├─ App.tsx                  # 路由表 + 主题 class 同步
   ├─ index.css                # 全局主题变量 + 预览画布的 8 套风格 token
   ├─ types/index.ts           # UIComponent / DesignVariant / InteractionPattern / Recipe 等类型
   ├─ data/
   │  ├─ components.ts         # 68 个组件（含 11 个移动端专属）+ 命名映射
   │  ├─ variants.ts           # 60 个形态变体（4 个家族）
   │  ├─ interactions.ts       # 10 种交互模式（触发 / 反馈 / 参数）
   │  ├─ styles.ts             # 8 种设计风格（配色、特征、字体、画布渐变）
   │  └─ categories.ts         # 8 大分类与二级分类
   ├─ store/useAppStore.ts     # 主题、收藏、最近浏览、配方（persist）
   ├─ lib/
   │  ├─ utils.ts              # cn、模糊匹配、导出 Markdown/JSON、洗牌
   │  └─ prompt.ts             # 配方/单组件/变体/交互 → 可粘贴提示词
   ├─ components/
   │  ├─ layout/               # Header、Footer、SearchBox、ThemeToggle、AppLayout
   │  ├─ preview/              # 预览引擎：PreviewFrame + 68 个组件示意
   │  │  ├─ index.tsx          # 三个注册表：组件 / 变体 / 交互动效
   │  │  ├─ PreviewFrame.tsx    # 注入 data-style 与缩放
   │  │  ├─ general.tsx        # 通用 / 布局 / 表单
   │  │  ├─ data.tsx           # 数据展示 / 导航
   │  │  ├─ feedback.tsx       # 反馈 / 业务模块
   │  │  ├─ mobile.tsx         # 移动端专属（底栏 / 操作面板 / 手势）
   │  │  ├─ variants.tsx       # 60 个变体示意（部分带动效）
   │  │  └─ interactions.tsx   # 10 个交互演示（循环动效）
   │  └─ ui/                   # ComponentCard、CategoryTree、RecipeBar、RecipeToggle、CopyButton、ScopeSwitch
   └─ pages/                   # Home、Browse、ComponentDetail、Styles、StyleDetail、Naming、Favorites、Variants、Interactions、Recipe、Wizard、NotFound
```

## 预览是怎么画出来的

所有组件与变体示意都是 **DOM + CSS 变量** 绘制，不依赖任何图片资源，因此：

- 68 个组件 × 8 种风格 = 544 个风格变体，零图片、零额外请求；
- 切换风格只需要改变 `data-style`，皮肤由 `index.css` 里的 token 决定；
- 变体与交互演示额外使用 `pv-demo-*` 循环动画，直接看动效而不是读描述。

`PreviewFrame` 为每个画布注入 `data-style`，token 定义在 `src/index.css`：

```css
.pv { --pv-radius: 6px; --pv-surface: #fff; --pv-primary: #1677ff; ... }
.pv[data-style='glass'] { --pv-surface: rgba(255,255,255,.44); --pv-blur: blur(14px); ... }
.pv[data-style='brutal'] { --pv-border-w: 2px; --pv-shadow: 3px 3px 0 #111; ... }
```

组件示意统一使用 `.pv-btn`、`.pv-field`、`.pv-panel`、`.pv-chip` 等语义类，只消费变量、不写死颜色，所以新增风格只需要补一组 token。

## 数据模型

```ts
interface UIComponent {
  id: string                    // 唯一标识，同时是预览注册表的 key
  name: string                  // 标准英文名 PascalCase
  nameCn: string                // 中文名
  aliases: string[]             // 别名，参与搜索
  category: CategoryId          // 一级分类
  subCategory?: string          // 二级分类
  platforms: Platform[]         // web / ios / android
  complexity: 'basic' | 'composite' | 'business'
  variants: ComponentVariant[]  // 风格变体（默认 8 种）
  description: string
  useCases: string[]
  relatedComponents: string[]
  naming?: Partial<Record<SystemId, string>> // 其他体系叫法，缺省回退标准名
  anatomy?: string[]            // 结构拆解
}

interface DesignVariant {
  id: string
  componentId: string           // 所属组件
  name: string                  // 中文形态名，如「悬浮胶囊」
  summary: string
  features: string[]            // 形态特征
  behaviors: string[]           // 交互步骤
  platforms: Platform[]
  animated?: boolean            // 是否带循环动效
}

interface InteractionPattern {
  id: string
  category: 'scroll' | 'gesture' | 'transition' | 'feedback'
  trigger: string               // 触发
  behavior: string              // 反馈
  params: string                // 时长 / 缓动 / 阈值
  bestFor: string[]
  avoid: string
}

interface RecipeState {         // 配方：多选内容后生成提示词
  platform: 'all' | 'web' | 'app'
  styleIds: string[]
  componentIds: string[]
  variantIds: string[]
  interactionIds: string[]
}
```

## 如何新增内容

**新增组件**

1. 在 `src/data/components.ts` 的 `seeds` 中追加一条数据（`id` 用小写短横线）。
2. 在 `src/components/preview/` 下对应的文件（`general` / `data` / `feedback` / `mobile`）里加一个同名 key 的渲染函数，使用 `.pv-*` 语义类。
3. 刷新页面即可，卡片、筛选、详情、命名对照、配方、导出都会自动带上它。

**新增变体**

1. 在 `src/data/variants.ts` 追加对象（`componentId`、形态、特征、交互步骤）。
2. 在 `src/components/preview/variants.tsx` 加同名 key 的示意函数；需要动效时复用 `index.css` 里的 `pv-demo-*` 动画。

**新增交互**

1. 在 `src/data/interactions.ts` 追加「触发 / 反馈 / 参数 / 适用 / 避免」。
2. 在 `src/components/preview/interactions.tsx` 加同名 key 的演示函数（循环动画）。

**新增设计风格**

1. 在 `src/data/styles.ts` 追加风格对象（配色、特征、字体、`stage` 画布渐变）。
2. 在 `src/index.css` 追加 `.pv[data-style='<id>'] { ... }` 的 token 覆盖。
3. 组件的风格变体由 `allVariants()` 自动生成，无需逐个改数据。

## 路由

| 路径 | 页面 |
| --- | --- |
| `/` | 探索页 |
| `/components`、`/component/:id` | 组件库、组件详情 |
| `/variants` | 形态变体库 |
| `/interactions` | 交互模式库 |
| `/styles`、`/styles/:id` | 风格专题、风格详情 |
| `/naming` | 命名对照 + 术语表 |
| `/wizard` | 定调向导 |
| `/recipe` | 我的配方（提示词生成） |
| `/favorites` | 收藏与随机灵感 |

## 说明

- 组件预览为**视觉示意**，用于统一术语与风格对比，不是可交互的功能组件。
- 命名对照内容参考 Ant Design、Element Plus、Material Design 3、Arco Design、TDesign 与 Apple HIG 的公开文档整理，仅作团队内部参考。
- 数据为演示用 Mock，收藏、配方与主题状态仅保存在浏览器本地。
- 生成的提示词为设计约束补充，实际落地仍需结合具体业务与技术栈调整。
