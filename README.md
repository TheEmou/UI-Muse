# UI Muse

面向前端开发者与设计师的**组件可视化参考站**：统一 Web / App 组件命名，比较设计风格与形态变体，拆解交互参数，并用状态矩阵、页面范式与避坑指南补充真实实现决策。

核心链路：**组件 → 变体 / 交互 / 状态 → 页面范式 → 配方提示词 / 代码导出**。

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
| 组件 | 79 个，覆盖 8 大分类与 Web / iOS / Android |
| 形态变体 | 69 个，覆盖形态、承载、密度、动态、状态、语境 6 个家族 |
| 交互模式 | 21 个，包含触发、反馈、参数、取消、键盘替代与减弱动效 |
| 设计风格 | 15 种，区分设计体系、视觉美学与产品调性 |
| 组件状态 | 9 种标准状态与反馈要求 |
| 页面范式 | 9 个可组合页面骨架 |
| 避坑指南 | 15 条无障碍、错误用法与平台边界 |

组件的风格预览由 `组件 × 风格` 自动组合，不应把组合数量当作独立设计内容数量。

## 功能一览

| 模块 | 能力 |
| --- | --- |
| 探索页 | 全局搜索、端分流、风格速览、变体与交互示例、新内容维度入口 |
| 组件库 | 分类、端、复杂度筛选，URL 状态恢复，预览风格选择，加载更多 |
| 组件详情 | 多风格 / 多形态预览、命名对照、结构拆解、相关交互、状态矩阵入口 |
| 形态变体库 | 6 家族筛选、组件筛选、横向对比、深链定位、关联交互 |
| 交互模式库 | 分类与端筛选、播放 / 暂停 / 重播、离屏暂停、无障碍信息 |
| 状态矩阵 | 默认、悬停、聚焦、按下、禁用、加载、错误、空、选中状态 |
| 页面范式 | 登录、列表、详情、设置、审批、搜索、通知、引导、权限异常 |
| 避坑指南 | 无障碍、常见错误与平台边界 |
| 风格专题 | 风格元信息、完整 token、CSS / Tailwind / JSON / HTML / React 导出 |
| 命名对照 | 79 组件 × 6 体系，区分已核验、无对应与待核验 |
| 定调向导 | 选端 → 定风格 → 挑组件 → 配交互 → 生成提示词，保留已有变体 |
| 我的配方 | 多选内容、备注、Markdown / JSON 导出 |
| 我的收藏 | 本地收藏、Markdown / JSON 导出、随机灵感 |
| 全局 | 亮暗主题、响应式导航、⌘K 搜索、键盘结果导航、页面级元信息 |

## 术语与分类边界

- **组件 Component**：可复用界面单元，标准名使用 PascalCase。
- **变体 Variant**：同一组件的不同做法；配色与圆角属于风格，不算形态变体。
- **交互 Interaction**：可跨组件复用的行为，必须说明触发、反馈、参数与取消方式。
- **状态 State**：组件在当前时刻的表达，如 loading、error、empty。
- **风格 Style**：配色、圆角、描边、阴影、字体与动效 token 的组合。
- **页面范式 Page Pattern**：多个组件、状态与布局组成的完整页面骨架。
- **配方 Recipe**：风格、组件、变体与交互的可导出提示词。

变体与交互可以有关联，例如“滚动隐藏标签栏”是组件变体，同时关联通用的“滚动隐藏导航”交互；两者共享同一语义，不重复定义参数。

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
  family: 'shape' | 'container' | 'density' | 'motion' | 'state' | 'context'
  features: string[]
  behaviors: string[]
  interactionId?: string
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

1. 在对应 `src/data/*.ts` 添加数据。
2. 在 `src/components/preview/` 的注册表添加同名渲染函数，复用 `.pv-*` 类和 token。
3. 运行 `npm test` 检查 ID、引用、风格覆盖与预览覆盖率。
4. 运行 `npm run check` 完成类型、内容与构建验证。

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
