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

export type GuidelineCategory = 'accessibility' | 'mistake' | 'platform'

export interface Guideline {
  id: string
  title: string
  category: GuidelineCategory
  summary: string
  recommendation: string
  relatedComponentIds: string[]
  severity: 'high' | 'medium' | 'low'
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

export interface DesignStyle {
  id: string
  name: string
  nameEn: string
  category: 'system' | 'aesthetic' | 'tone'
  tagline: string
  description: string
  features: string[]
  keywords: string[]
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
}

/** 变体家族：按「变的是什么」分类，避免把配色差异也算成变体 */
export type VariantFamily = 'shape' | 'container' | 'density' | 'motion' | 'state' | 'context'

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
  density: {
    name: '信息密度',
    nameEn: 'Density',
    desc: '卡片化、双行、分组、展开 —— 改变一屏能看到多少信息。',
  },
  motion: {
    name: '动态行为',
    nameEn: 'Motion',
    desc: '滚动隐藏、折叠、吸附、循环 —— 改变组件随操作如何响应。',
  },
  state: {
    name: '组件状态',
    nameEn: 'State',
    desc: '加载、错误、禁用、选中 —— 改变组件在当前时刻的表达。',
  },
  context: {
    name: '使用语境',
    nameEn: 'Context',
    desc: '确认、右键、验证码 —— 改变组件为特定任务服务的语义。',
  },
}

export type InteractionCategory = 'scroll' | 'gesture' | 'transition' | 'feedback'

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
  bestFor: string[]
  avoid: string
  cancellation: string
  keyboardAlternative: string
  reducedMotion: string
  relatedComponentIds: string[]
}

export type RecipeKind = 'style' | 'component' | 'variant' | 'interaction'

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
  styleIds: string[]
  componentIds: string[]
  variantIds: string[]
  interactionIds: string[]
}

