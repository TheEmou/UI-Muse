import type {
  CategoryId,
  Complexity,
  GuidelineCategory,
  InteractionCategory,
  OptionCategory,
  Platform,
  PlatformScope,
  RequirementId,
  StyleCost,
  StyleRisk,
  VariantFamily,
} from '@/types'
import type { Lang } from './index'

/**
 * 数据层枚举的中英标签。数据本身只存中文，翻译在显示时完成，
 * 这样内容库不必为每个条目维护两套标签。
 */
const zh = {
  category: {
    general: '通用',
    layout: '布局',
    form: '表单',
    data: '数据',
    navigation: '导航',
    feedback: '反馈',
    business: '业务',
    mobile: '移动端',
  } as Record<CategoryId, string>,
  platform: { web: 'Web', ios: 'iOS', android: 'Android' } as Record<Platform, string>,
  scope: { all: '全端', web: 'Web 端', app: 'App 端' } as Record<PlatformScope, string>,
  complexity: { basic: '基础组件', composite: '组合组件', business: '业务组件' } as Record<Complexity, string>,
  styleCategory: { system: '设计体系', aesthetic: '视觉美学', tone: '产品调性' },
  accessibility: { AA: 'AA', 'AA-large': 'AA（大文本）', review: '需对比度复核' },
  motion: { minimal: '极简动效', subtle: '细微动效', expressive: '表现力动效' },
  interactionCategory: { scroll: '滚动', gesture: '手势', transition: '过渡', feedback: '反馈' } as Record<
    InteractionCategory,
    string
  >,
  family: {
    shape: '形态与位置',
    container: '承载方式',
    density: '信息密度',
    motion: '动态行为',
    context: '使用语境',
  } as Record<VariantFamily, string>,
  familyDesc: {
    shape: '贴边、悬浮、凸起、纯图标 —— 改变组件在界面里的物理形态。',
    container: '列表、宫格、半屏、全屏 —— 改变内容被装在什么样的容器里。',
    density: '卡片化、双行、分组、展开 —— 改变一屏能看到多少信息。',
    motion: '滚动隐藏、折叠、吸附、循环 —— 改变组件随操作如何响应。',
    context: '确认、右键、验证码 —— 改变组件为特定任务服务的语义。',
  } as Record<VariantFamily, string>,
  optionCategory: {
    appearance: '形态',
    state: '状态',
    capability: '能力',
  } as Record<OptionCategory, string>,
  guidelineCategory: {
    accessibility: '无障碍',
    form: '表单',
    feedback: '反馈与状态',
    navigation: '导航与层级',
    layout: '布局与响应式',
    motion: '动效',
    platform: '平台边界',
  } as Record<GuidelineCategory, string>,
  guidelinePlatform: { all: '全端', web: 'Web', app: 'App' },
  severity: { critical: '严重', high: '高', medium: '中', low: '低' },
  risk: { low: '低风险', conditional: '需逐项验收', high: '仅适合展示' } as Record<StyleRisk, string>,
  cost: { low: '渲染成本低', medium: '中等成本', high: '成本高' } as Record<StyleCost, string>,
  requirement: {
    contrast: '对比度 ≥ 4.5:1',
    focus: '焦点可见',
    keyboard: '全键盘可达',
    'reduced-motion': '减弱动效',
    fallback: '降级回退',
    touch: '热区 ≥ 44px',
    measure: '阅读栏宽',
    'no-color-only': '不只靠颜色',
  } as Record<RequirementId, string>,
}

const en: typeof zh = {
  category: {
    general: 'General',
    layout: 'Layout',
    form: 'Form',
    data: 'Data',
    navigation: 'Navigation',
    feedback: 'Feedback',
    business: 'Business',
    mobile: 'Mobile',
  },
  platform: { web: 'Web', ios: 'iOS', android: 'Android' },
  scope: { all: 'All platforms', web: 'Web', app: 'App' },
  complexity: { basic: 'Basic', composite: 'Composite', business: 'Business' },
  styleCategory: { system: 'Design system', aesthetic: 'Visual aesthetic', tone: 'Product tone' },
  accessibility: { AA: 'AA', 'AA-large': 'AA (large text)', review: 'Contrast review needed' },
  motion: { minimal: 'Minimal', subtle: 'Subtle', expressive: 'Expressive' },
  interactionCategory: { scroll: 'Scroll', gesture: 'Gesture', transition: 'Transition', feedback: 'Feedback' },
  family: {
    shape: 'Shape & Position',
    container: 'Container',
    density: 'Density',
    motion: 'Motion',
    context: 'Context',
  },
  familyDesc: {
    shape: 'Edge-attached, floating, raised, icon-only — changes the physical shape of a component.',
    container: 'List, grid, half sheet, full screen — changes what the content is packed into.',
    density: 'Carded, two-line, grouped, expanded — changes how much fits on one screen.',
    motion: 'Hide on scroll, collapse, snap, loop — changes how a component answers interaction.',
    context: 'Confirm, right-click, verification code — changes the task a component serves.',
  },
  optionCategory: {
    appearance: 'Appearance',
    state: 'State',
    capability: 'Capability',
  } as Record<OptionCategory, string>,
  guidelineCategory: {
    accessibility: 'Accessibility',
    form: 'Forms',
    feedback: 'Feedback & state',
    navigation: 'Navigation',
    layout: 'Layout & responsive',
    motion: 'Motion',
    platform: 'Platform',
  } as Record<GuidelineCategory, string>,
  guidelinePlatform: { all: 'All', web: 'Web', app: 'App' },
  severity: { critical: 'Critical', high: 'High', medium: 'Medium', low: 'Low' },
  risk: { low: 'Low risk', conditional: 'Needs sign-off', high: 'Showcase only' } as Record<StyleRisk, string>,
  cost: { low: 'Low render cost', medium: 'Medium cost', high: 'High cost' } as Record<StyleCost, string>,
  requirement: {
    contrast: 'Contrast ≥ 4.5:1',
    focus: 'Visible focus',
    keyboard: 'Full keyboard',
    'reduced-motion': 'Reduced motion',
    fallback: 'Graceful fallback',
    touch: 'Touch ≥ 44px',
    measure: 'Reading measure',
    'no-color-only': 'Not colour alone',
  } as Record<RequirementId, string>,
}

export const labelsFor = (lang: Lang) => (lang === 'en' ? en : zh)

/** 数据条目自带 name / nameEn，英文界面优先用 nameEn */
export const pickName = (lang: Lang, item: { name: string; nameEn?: string }) =>
  lang === 'en' ? item.nameEn || item.name : item.name
