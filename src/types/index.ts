export type Platform = 'web' | 'ios' | 'android'

export type Complexity = 'basic' | 'composite' | 'business'

export type CategoryId =
  | 'general'
  | 'layout'
  | 'form'
  | 'data'
  | 'navigation'
  | 'feedback'
  | 'business'
  | 'mobile'

export type PlatformScope = 'all' | 'web' | 'app'

export type SystemId = 'antd' | 'element' | 'material' | 'arco' | 'tdesign' | 'apple'

export interface ComponentVariant {
  styleId: string
  features?: string[]
}

export type ComponentStateId =
  | 'default'
  | 'hover'
  | 'focus'
  | 'pressed'
  | 'disabled'
  | 'loading'
  | 'error'
  | 'empty'
  | 'selected'

export interface ComponentStatePattern {
  id: ComponentStateId
  name: string
  nameEn: string
  description: string
  feedback: string
  accessibility: string
  appliesTo: CategoryId[]
  avoid: string
}

export interface PagePattern {
  id: string
  name: string
  nameEn: string
  summary: string
  layout: string
  componentIds: string[]
  stateIds: ComponentStateId[]
  platforms: Platform[]
  bestFor: string[]
  avoid: string
}

/**
 * 指南分类按「管的是哪一段」划分，不再有笼统的「避坑」：
 * 无障碍是底线，表单/反馈/导航/布局/动效是具体界面段，平台是端差异。
 */
export type GuidelineCategory =
  | 'accessibility'
  | 'form'
  | 'feedback'
  | 'navigation'
  | 'layout'
  | 'motion'
  | 'platform'

/** 指南的适用端；all 表示两端都要管 */
export type GuidelinePlatform = 'all' | 'web' | 'app'

export interface Guideline {
  id: string
  title: string
  category: GuidelineCategory
  platform: GuidelinePlatform
  severity: 'critical' | 'high' | 'medium' | 'low'
  /** 主归属组件：指南挂在这个组件的详情页「避坑」里 */
  componentId: string
  /** 只在某个形态下才成立时标注，避免把所有变体一起判罪 */
  variantIds?: string[]
  /** 只在开启某个能力时才成立 */
  optionIds?: string[]
  summary: string
  /** 一句话原则，用于卡片和提示词 */
  recommendation: string
  /** 应该怎么做，每条可直接落到实现 */
  do: string[]
  /** 常见错误做法 */
  dont: string[]
  /** 好/坏实现对照，尽量给属性或 CSS 而非整段代码 */
  example?: { good: string; bad: string }
  relatedComponentIds: string[]
}

/** 风格对实现的硬性要求，按能力而非按组件描述 */
export type RequirementId =
  | 'contrast'
  | 'focus'
  | 'keyboard'
  | 'reduced-motion'
  | 'fallback'
  | 'touch'
  | 'measure'
  | 'no-color-only'

/** 风格的实现成本：blur、多层投影、大范围渐变都算高成本 */
export type StyleCost = 'low' | 'medium' | 'high'

/** 风格的可用性风险：low 可直接上生产，conditional 需要逐项验收，high 只适合展示 */
export type StyleRisk = 'low' | 'conditional' | 'high'

/** 风格除令牌之外的可执行元数据 */
export interface StyleMeta {
  a11yRisk: StyleRisk
  requires: RequirementId[]
  cost: StyleCost
  /** 实现检查单，可直接作为提示词尾部的验收项 */
  checklist: string[]
  /** 该风格最常见的 2–3 个误用 */
  antiPatterns: string[]
  /** 标题与正文的字体搭配，只作可复制建议，不在站点加载字体 */
  fontPairing?: { head: string; body: string }
}

export interface UIComponent {
  id: string
  name: string
  nameCn: string
  aliases: string[]
  category: CategoryId
  subCategory?: string
  platforms: Platform[]
  complexity: Complexity
  variants: ComponentVariant[]
  description: string
  useCases: string[]
  relatedComponents: string[]
  /** 其他设计体系里的叫法，缺省表示待核验 */
  naming?: Partial<Record<SystemId, string>>
  /** 详情页展示的该组件要点 */
  anatomy?: string[]
}

/** 部件：anatomy 的升级版，带角色与职责；未提供时沿用 anatomy 的纯名字 */
export interface ComponentPart {
  name: string
  /** 对应的 HTML 元素或 ARIA 角色，如 button、role="tabpanel" */
  role?: string
  /** 该部件承担什么，一句话 */
  desc?: string
}

/** 一条按键行为：keys 用 + 连接组合键 */
export interface ComponentKeyRow {
  keys: string
  action: string
}

export interface ComponentAriaState {
  attr: string
  note: string
}

/** 组件级的键盘与语义，只给有明确交互语义的组件补 */
export interface ComponentSemantics {
  /** 根元素的元素名或角色，如 <button>、role="dialog" */
  role: string
  /** 根角色的补充说明 */
  roleNote?: string
  /** 焦点如何进入、停留与归还 */
  focus: string
  keyboard: ComponentKeyRow[]
  aria: ComponentAriaState[]
  parts?: ComponentPart[]
}

export interface CategoryChild {
  id: string
  name: string
  nameEn: string
}

export interface Category {
  id: CategoryId
  name: string
  nameEn: string
  description: string
  children: CategoryChild[]
}

export interface StyleTokens {
  radius: string
  radiusSm: string
  radiusLg: string
  borderWidth: string
  surface: string
  surface2: string
  line: string
  fg: string
  muted: string
  primary: string
  primarySoft: string
  onPrimary: string
  /** 语义色：成功、警告、危险、信息。由风格给值，预览里通过 --pv-* 使用，不在组件里硬编码。 */
  success: string
  warning: string
  danger: string
  info: string
  shadow: string
  shadowLg: string
  buttonBg: string
  buttonFg: string
  shadowButton: string
  fieldShadow: string
  blur: string
  font: string
  fontHead: string
  letterSpacing: string
}

/** 风格的可选配色：只替换强调色系，形状、字阶、密度仍由风格决定 */
export interface StylePalette {
  id: string
  name: string
  nameEn: string
  /** 主色：按钮、选中态、强调文字 */
  primary: string
  /** 主色的浅底：选中背景、标签底、高亮块 */
  primarySoft: string
  /** 主色上的文字色，缺省沿用风格 */
  onPrimary?: string
  /** 主按钮底色，缺省等于 primary */
  buttonBg?: string
  /** 适合用在哪，一句话 */
  note: string
  noteEn: string
}

export interface DesignStyle {
  id: string
  name: string
  nameEn: string
  category: 'system' | 'aesthetic' | 'tone'
  tagline: string
  description: string
  features: string[]
  keywords: string[]
  /** 风格自带配色之外的可选配色组，空数组表示这个风格不适合换色 */
  palettes?: StylePalette[]
  colorPalette: {
    primary: string
    secondary: string
    background: string
    surface: string
    text: string
  }
  tokens: StyleTokens
  accessibility: 'AA' | 'AA-large' | 'review'
  motion: 'minimal' | 'subtle' | 'expressive'
  platforms: Platform[]
  bestFor: string[]
  avoid: string
  representatives: string[]
  fontHint: string
  /** 预览画布的渐变底 */
  stage: string
  a11yRisk: StyleRisk
  requires: RequirementId[]
  cost: StyleCost
  checklist: string[]
  antiPatterns: string[]
  fontPairing?: { head: string; body: string }
}

/**
 * 变体家族：按「变的是什么」分类，避免把配色差异也算成变体。
 * 注意 `content` 指的是「一屏装多少信息」，与控件尺寸的 `DensityLevel` 是两条轴，
 * 所以不叫 density —— 那个词只留给尺寸刻度。
 */
export type VariantFamily = 'shape' | 'container' | 'content' | 'motion' | 'context'

/** 形态变体：同一组件在交互与形态上的不同做法（区别于配色/圆角这类风格差异） */
export interface DesignVariant {
  id: string
  componentId: string
  name: string
  nameEn: string
  summary: string
  features: string[]
  behaviors: string[]
  tags: string[]
  platforms: Platform[]
  family: VariantFamily
  /** 是否为带演示动效的变体 */
  animated?: boolean
  /** 对应的跨组件交互模式，避免两份内容互相矛盾 */
  interactionId?: string
}

/** 可选项分类：按「这个可选项在改什么」划分——外观形态 / 瞬时状态 / 新增能力 */
export type OptionCategory = 'appearance' | 'state' | 'capability'

/**
 * 可选项的适用前提：满足才建议开启，否则是给不需要的场景加负担。
 * 只放能被一句话判定的事实，不放「体验更好」这类主观条件。
 */
export type OptionRequirement =
  | 'overflow-x'
  | 'scrollable-page'
  | 'async-data'
  | 'remote-options'
  | 'multi-value'
  | 'nested-flow'
  | 'detail-content'
  | 'hero-media'
  | 'deep-hierarchy'
  | 'groupable-data'
  | 'editable-fields'
  | 'draft-storage'

/** 控件密度刻度：全站只有这一套，sm / md / lg 三档 */
export type DensityLevel = 'compact' | 'standard' | 'comfortable'

export interface DensitySpec {
  level: DensityLevel
  name: string
  nameEn: string
  desc: string
  /** 列表行高 */
  rowHeight: string
  /** 控件高度（按钮 / 输入框） */
  controlHeight: string
  /** 正文字号 */
  fontSize: string
  /** 同组元素间距 */
  gap: string
}

/**
 * 可选项：正交的能力开关。
 * 与变体的区别是——它不改变组件的骨架与位置，可叠加在任意变体上，
 * 回答的是「要不要支持这个能力」，例如滚动隐藏、首列冻结、一键清空。
 */
export interface ComponentOption {
  id: string
  componentId: string
  name: string
  nameEn: string
  summary: string
  /** 写进提示词的一句话，要求可直接执行 */
  promptLine: string
  features: string[]
  category: OptionCategory
  platforms: Platform[]
  tags: string[]
  /** 向导里默认勾选 */
  defaultOn?: boolean
  /** 与该组件的某些变体不兼容，例如纯图标 + 中心凸起 */
  excludesVariantIds?: string[]
  /** 与同组件其他可选项冲突 */
  conflictsWith?: string[]
  /** 适用前提：不满足时开启只是负担 */
  requires?: OptionRequirement[]
  /** 该可选项把控件密度定到哪一档；同一组件最多一项 */
  density?: DensityLevel
}

export const variantFamilyLabels: Record<VariantFamily, { name: string; nameEn: string; desc: string }> = {

  shape: {
    name: '形态与位置',
    nameEn: 'Shape & Position',
    desc: '贴边、悬浮、凸起、纯图标 —— 改变组件在界面里的物理形态。',
  },
  container: {
    name: '承载方式',
    nameEn: 'Container',
    desc: '列表、宫格、半屏、全屏 —— 改变内容被装在什么样的容器里。',
  },
  content: {
    name: '信息承载',
    nameEn: 'Content Load',
    desc: '卡片化、双行、分组、展开 —— 改变一屏能看到多少信息。',
  },
  motion: {
    name: '动态行为',
    nameEn: 'Motion',
    desc: '滚动隐藏、折叠、吸附、循环 —— 改变组件随操作如何响应。',
  },
  context: {
    name: '使用语境',
    nameEn: 'Context',
    desc: '确认、右键、验证码 —— 改变组件为特定任务服务的语义。',
  },
}

export type InteractionCategory = 'scroll' | 'gesture' | 'transition' | 'feedback'

/** 交互时序：能机器读取的时长、曲线与阈值；不适用的字段留空 */
export interface InteractionTiming {
  /** 动画或停留时长，如 '220ms'、'1.5s' */
  duration?: string
  /** 缓动曲线，如 'cubic-bezier(.22,1,.36,1)'、'ease-out' */
  easing?: string
  /** 触发或吸附阈值，如 '64px'、'400ms' */
  threshold?: string
}

/** 交互模式：触发条件 → 状态变化 → 参数，用案例代替描述 */
export interface InteractionPattern {
  id: string
  name: string
  nameEn: string
  category: InteractionCategory
  platforms: Platform[]
  trigger: string
  behavior: string
  params: string
  /** 时序参数：能直接读出多快、什么曲线、阈值多少；不适用于纯布局类交互时可只留阈值 */
  timing?: InteractionTiming
  bestFor: string[]
  avoid: string
  cancellation: string
  keyboardAlternative: string
  reducedMotion: string
  relatedComponentIds: string[]
}

export type RecipeKind = 'style' | 'component' | 'variant' | 'option' | 'interaction'

/** 没选页面范式时，向导把这次配置当成一个「当前页面」，组件与交互都记在这个虚拟页下 */
export const CUSTOM_PAGE_ID = 'custom'

/** 定调向导里「一个页面」的选择：组件 + 每个组件在该页面的变体与交互 */
export interface PageSelection {
  pageId: string
  componentIds: string[]
  /** componentId → variantId */
  variants: Record<string, string>
  /** componentId → interactionId[]，同一组件可叠加多个不冲突的交互 */
  interactions: Record<string, string[]>
}

export interface RecipeState {
  platform: PlatformScope
  /** 只允许一个风格，保留数组是为了兼容已保存的配方 */
  styleIds: string[]
  /** 该风格下选定的配色组，null/缺省表示用风格自带配色 */
  paletteId?: string | null
  componentIds: string[]
  variantIds: string[]
  /** 可选项：可与任意变体叠加的能力开关 */
  optionIds: string[]
  interactionIds: string[]
}

