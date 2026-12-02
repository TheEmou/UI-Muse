import type { Category } from '@/types'

export const categories: Category[] = [
  {
    id: 'general',
    name: '通用组件',
    nameEn: 'General',
    description: '构成页面最基本的原子元素，任何产品都绕不开。',
    children: [
      { id: 'action', name: '操作', nameEn: 'Action' },
      { id: 'media', name: '图文', nameEn: 'Media' },
    ],
  },
  {
    id: 'layout',
    name: '布局组件',
    nameEn: 'Layout',
    description: '负责页面骨架与元素之间的空间关系。',
    children: [
      { id: 'structure', name: '骨架', nameEn: 'Structure' },
      { id: 'spacing', name: '间距', nameEn: 'Spacing' },
    ],
  },
  {
    id: 'form',
    name: '表单组件',
    nameEn: 'Form',
    description: '采集与校验用户输入，是业务落地的主战场。',
    children: [
      { id: 'input', name: '输入类', nameEn: 'Input' },
      { id: 'choice', name: '选择类', nameEn: 'Choice' },
      { id: 'advanced', name: '高级录入', nameEn: 'Advanced' },
    ],
  },
  {
    id: 'data',
    name: '数据展示',
    nameEn: 'Data Display',
    description: '把结构化数据翻译成可读的视觉结构。',
    children: [
      { id: 'collection', name: '集合', nameEn: 'Collection' },
      { id: 'indicator', name: '指标', nameEn: 'Indicator' },
      { id: 'meta', name: '标识', nameEn: 'Meta' },
    ],
  },
  {
    id: 'navigation',
    name: '导航组件',
    nameEn: 'Navigation',
    description: '告诉用户「我在哪」「能去哪」。',
    children: [
      { id: 'hierarchy', name: '层级', nameEn: 'Hierarchy' },
      { id: 'orientation', name: '定位', nameEn: 'Orientation' },
      { id: 'actions', name: '操作', nameEn: 'Actions' },
    ],
  },
  {
    id: 'feedback',
    name: '反馈组件',
    nameEn: 'Feedback',
    description: '系统状态的即时表达，决定用户的安全感。',
    children: [
      { id: 'overlay', name: '浮层', nameEn: 'Overlay' },
      { id: 'status', name: '状态', nameEn: 'Status' },
    ],
  },
  {
    id: 'business',
    name: '业务模块',
    nameEn: 'Business Patterns',
    description: '由组件拼装而成的完整页面范式。',
    children: [
      { id: 'page', name: '页面范式', nameEn: 'Page' },
    ],
  },
  {
    id: 'mobile',
    name: '移动端专属',
    nameEn: 'Mobile Only',
    description: '只在 App 里成立的原生组件：底部标签栏、操作面板、手势交互。',
    children: [
      { id: 'navigation', name: '导航', nameEn: 'Navigation' },
      { id: 'action', name: '操作与录入', nameEn: 'Action' },
      { id: 'feedback', name: '浮层反馈', nameEn: 'Overlay' },
      { id: 'gesture', name: '手势', nameEn: 'Gesture' },
    ],
  },
]

export const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<string, Category>

export const platformLabels = {
  web: 'Web',
  ios: 'iOS',
  android: 'Android',
} as const

export const complexityLabels = {
  basic: '基础组件',
  composite: '复合组件',
  business: '业务模块',
} as const
