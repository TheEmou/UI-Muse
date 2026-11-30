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

export interface NamingEntry {
  system: SystemId
  label: string
  short: string
}

export interface ComponentVariant {
  styleId: string
  features?: string[]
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
  /** 其他设计体系里的叫法，缺省时回退为标准名 */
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

export interface DesignStyle {
  id: string
  name: string
  nameEn: string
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
  representatives: string[]
  fontHint: string
  /** 预览画布的渐变底 */
  stage: string
}

export interface SortOption {
  id: 'default' | 'name' | 'category'
  label: string
}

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
  /** 是否为带演示动效的变体 */
  animated?: boolean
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
  relatedComponentIds: string[]
}

export type RecipeKind = 'style' | 'component' | 'variant' | 'interaction'

export interface RecipeState {
  platform: PlatformScope
  styleIds: string[]
  componentIds: string[]
  variantIds: string[]
  interactionIds: string[]
}

