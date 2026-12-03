import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createServer } from 'vite'

const BASE_URL = 'https://theemou.github.io/UI-Muse'
const outputPath = resolve('skills/ui-muse-design/references/catalog.md')
const checkOnly = process.argv.includes('--check')

const server = await createServer({
  root: process.cwd(),
  appType: 'custom',
  logLevel: 'silent',
  server: { middlewareMode: true },
})

const load = (path) => server.ssrLoadModule(`/src/${path}`)
const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').replace(/\|/g, '\\|').trim()
const list = (items) => items.map(clean).join('; ')
const platformLabel = (platforms) =>
  platforms
    .map((platform) => ({ web: 'Web', ios: 'iOS', android: 'Android' })[platform] ?? platform)
    .join(' / ')
const scopeSuffix = (platforms) => {
  const hasWeb = platforms.includes('web')
  const hasApp = platforms.includes('ios') || platforms.includes('android')
  if (hasWeb && hasApp) return ''
  return hasWeb ? '&scope=web' : '&scope=app'
}
const componentUrl = (id) => `${BASE_URL}/component/${id}`
const styleUrl = (id) => `${BASE_URL}/styles/${id}`
const variantUrl = (item) => `${BASE_URL}/variants?variant=${item.id}${scopeSuffix(item.platforms)}`
const optionUrl = (item) => `${componentUrl(item.componentId)}#option-${item.id}`
const interactionUrl = (item) => `${BASE_URL}/interactions?interaction=${item.id}${scopeSuffix(item.platforms)}`
const stateUrl = (id) => `${BASE_URL}/states?state=${id}`
const patternUrl = (item) => `${BASE_URL}/patterns?pattern=${item.id}${scopeSuffix(item.platforms)}`
const guidelineUrl = (id) => `${BASE_URL}/guidelines?guide=${id}`

try {
  const { designStyles } = await load('data/styles.ts')
  const [
    { components },
    { designVariants },
    { componentOptions },
    { interactions },
    { componentStates },
    { pagePatterns },
    { guidelines },
    { categories },
  ] = await Promise.all([
    load('data/components.ts'),
    load('data/variants.ts'),
    load('data/options.ts'),
    load('data/interactions.ts'),
    load('data/states.ts'),
    load('data/patterns.ts'),
    load('data/guidelines.ts'),
    load('data/categories.ts'),
  ])

  const componentName = new Map(components.map((component) => [component.id, `${component.name} / ${component.nameCn}`]))
  const lines = [
    '# UI Muse Design Catalog',
    '',
    '本目录由项目内容数据自动生成，是 Skill 的内置参考源。Agent 应直接依据本文件推荐，无需先浏览网页；把对应 URL 交给用户点击即可查看示例。',
    '',
    `站点基础地址：${BASE_URL}/`,
    '',
    '## 快速选择索引',
    '',
    '- 移动应用：页面范式 + mobile 分类组件 + 形态变体 + 手势/滚动交互 + 状态矩阵。',
    '- Web 页面或表单：页面范式 + form/business 分类组件 + 变体 + 异步/焦点交互 + 错误与加载状态。',
    '- 风格推荐：先匹配 audience、brand adjectives、platform、density，再比较 2–3 个风格的 bestFor 与 avoid。',
    '- 组件增强：先读组件 description/useCases，再读同名组件的 variants/options/interactions，选择最小有效改动。',
    '- 落地检查：结合 states 与 guidelines 补齐加载、错误、空状态、键盘、触控和动效边界。',
    '',
    `内容数量：${components.length} 组件 / ${designStyles.length} 风格 / ${designVariants.length} 变体 / ${componentOptions.length} 可选项 / ${interactions.length} 交互 / ${componentStates.length} 状态 / ${pagePatterns.length} 页面范式 / ${guidelines.length} 指南。`,
    '',
    '## 组件',
    '',
  ]

  for (const category of categories) {
    const items = components.filter((component) => component.category === category.id)
    if (!items.length) continue
    lines.push(`### ${category.name} / ${category.nameEn}`, '')
    for (const item of items) {
      lines.push(
        `- \`${item.id}\` — **${item.name} / ${item.nameCn}** — ${platformLabel(item.platforms)} — ${clean(item.description)} 别名：${list(item.aliases)}；适用：${list(item.useCases)}。[示例](${componentUrl(item.id)})`,
      )
    }
    lines.push('')
  }

  lines.push('## 设计风格', '')
  for (const item of designStyles) {
    lines.push(
      `- \`${item.id}\` — **${item.name} / ${item.nameEn}** — ${clean(item.tagline)}；特征：${list(item.features)}；关键词：${list(item.keywords)}；适用：${list(item.bestFor)}；避免：${clean(item.avoid)}；可用性：${item.a11yRisk}｜成本：${item.cost}；常见误用：${list(item.antiPatterns)}；验收：${list(item.checklist)}。[示例](${styleUrl(item.id)})`,
    )
  }
  lines.push('')

  lines.push('## 形态变体', '')
  for (const component of components) {
    const items = designVariants.filter((variant) => variant.componentId === component.id)
    if (!items.length) continue
    lines.push(`### ${component.name} / ${component.nameCn}`, '')
    for (const item of items) {
      lines.push(
        `- \`${item.id}\` — **${item.name} / ${item.nameEn}** — ${platformLabel(item.platforms)} — family: ${item.family} — ${clean(item.summary)}；特征：${list(item.features)}；行为：${list(item.behaviors)}。[示例](${variantUrl(item)})`,
      )
    }
    lines.push('')
  }

  lines.push('## 组件可选项', '')
  for (const component of components) {
    const items = componentOptions.filter((option) => option.componentId === component.id)
    if (!items.length) continue
    lines.push(`### ${component.name} / ${component.nameCn}`, '')
    for (const item of items) {
      lines.push(
        `- \`${item.id}\` — **${item.name} / ${item.nameEn}** — ${platformLabel(item.platforms)} — category: ${item.category} — ${clean(item.summary)}；提示词：${clean(item.promptLine)}${item.excludesVariantIds?.length ? `；不兼容变体：${list(item.excludesVariantIds)}` : ''}${item.conflictsWith?.length ? `；冲突选项：${list(item.conflictsWith)}` : ''}。[示例](${optionUrl(item)})`,
      )
    }
    lines.push('')
  }

  lines.push('## 交互模式', '')
  const timingText = (t = {}) =>
    [
      t.duration && `时长 ${clean(t.duration)}`,
      t.easing && `曲线 ${clean(t.easing)}`,
      t.threshold && `阈值 ${clean(t.threshold)}`,
    ]
      .filter(Boolean)
      .join(' / ')
  for (const item of interactions) {
    const timing = timingText(item.timing)
    lines.push(
      `- \`${item.id}\` — **${item.name} / ${item.nameEn}** — ${platformLabel(item.platforms)} — category: ${item.category} — 触发：${clean(item.trigger)}；行为：${clean(item.behavior)}；参数：${clean(item.params)}${timing ? `；时序：${timing}` : ''}；适用：${list(item.bestFor)}；避免：${clean(item.avoid)}；取消：${clean(item.cancellation)}；键盘替代：${clean(item.keyboardAlternative)}；减少动效：${clean(item.reducedMotion)}。[示例](${interactionUrl(item)})`,
    )
  }
  lines.push('')

  lines.push('## 组件状态', '')
  for (const item of componentStates) {
    lines.push(
      `- \`${item.id}\` — **${item.name} / ${item.nameEn}** — ${clean(item.description)}；反馈：${clean(item.feedback)}；无障碍：${clean(item.accessibility)}；避免：${clean(item.avoid)}。[示例](${stateUrl(item.id)})`,
    )
  }
  lines.push('')

  lines.push('## 页面范式', '')
  for (const item of pagePatterns) {
    lines.push(
      `- \`${item.id}\` — **${item.name} / ${item.nameEn}** — ${platformLabel(item.platforms)} — ${clean(item.summary)}；布局：${clean(item.layout)}；组件：${list(item.componentIds.map((id) => componentName.get(id) ?? id))}；状态：${list(item.stateIds)}；适用：${list(item.bestFor)}；避免：${clean(item.avoid)}。[示例](${patternUrl(item)})`,
    )
  }
  lines.push('')

  lines.push('## 实现与无障碍指南', '')
  for (const item of guidelines) {
    lines.push(
      `- \`${item.id}\` — **${clean(item.title)}** — category: ${item.category} — platform: ${item.platform} — severity: ${item.severity} — 主归属：${componentName.get(item.componentId) ?? item.componentId} — ${clean(item.summary)}；原则：${clean(item.recommendation)}；该做：${list(item.do)}；别做：${list(item.dont)}${item.example ? `；对照：${clean(item.example.good)} // ${clean(item.example.bad)}` : ''}；相关组件：${list(item.relatedComponentIds.map((id) => componentName.get(id) ?? id))}。[示例](${guidelineUrl(item.id)})`,
    )
  }
  lines.push('')

  const output = `${lines.join('\n')}\n`
  if (checkOnly) {
    const current = readFileSync(outputPath, 'utf8')
    if (current !== output) {
      console.error('Skill 设计目录与项目数据不同步，请运行 npm run skill:catalog。')
      process.exitCode = 1
    } else {
      console.log(`Skill 设计目录已同步：${components.length} 组件 / ${designStyles.length} 风格 / ${designVariants.length} 变体 / ${componentOptions.length} 可选项 / ${interactions.length} 交互`)
    }
  } else {
    writeFileSync(outputPath, output)
    console.log(`已生成 Skill 设计目录：${outputPath}`)
  }
} finally {
  await server.close()
}
