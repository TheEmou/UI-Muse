import type {
  CategoryId,
  Complexity,
  GuidelineCategory,
  InteractionCategory,
  OptionCategory,
  Platform,
  PlatformScope,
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
    input: '输入与选择',
    density: '密度与布局',
    data: '数据能力',
    motion: '动效与行为',
    content: '内容组织',
    state: '状态完整性',
    size: '尺寸与密度',
    accessibility: '可访问性',
  } as Record<OptionCategory, string>,
  guidelineCategory: { accessibility: '无障碍', mistake: '避坑', platform: '平台差异' } as Record<
    GuidelineCategory,
    string
  >,
  severity: { high: '高', medium: '中', low: '低' },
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
    input: 'Input & selection',
    density: 'Density & layout',
    data: 'Data',
    motion: 'Motion & behavior',
    content: 'Content',
    state: 'State coverage',
    size: 'Size & density',
    accessibility: 'Accessibility',
  } as Record<OptionCategory, string>,
  guidelineCategory: { accessibility: 'Accessibility', mistake: 'Pitfalls', platform: 'Platform' },
  severity: { high: 'High', medium: 'Medium', low: 'Low' },
}

export const labelsFor = (lang: Lang) => (lang === 'en' ? en : zh)

/** 数据条目自带 name / nameEn，英文界面优先用 nameEn */
export const pickName = (lang: Lang, item: { name: string; nameEn?: string }) =>
  lang === 'en' ? item.nameEn || item.name : item.name
