import assert from 'node:assert/strict'
import { createServer } from 'vite'

const server = await createServer({
  root: process.cwd(),
  appType: 'custom',
  logLevel: 'silent',
  server: { middlewareMode: true },
})

const load = (path) => server.ssrLoadModule(`/src/${path}`)
const unique = (items, label) => {
  const ids = items.map((item) => item.id)
  assert.equal(new Set(ids).size, ids.length, `${label} 存在重复 ID`)
}

try {
  const [{ components, namingOf }, { designVariants }, { componentOptions }, { interactions }, { designStyles }, { categories }, { componentStates }, { pagePatterns }, { guidelines }, { styleCodeFormats, buildStyleCode }] = await Promise.all([
    load('data/components.ts'),
    load('data/variants.ts'),
    load('data/options.ts'),
    load('data/interactions.ts'),
    load('data/styles.ts'),
    load('data/categories.ts'),
    load('data/states.ts'),
    load('data/patterns.ts'),
    load('data/guidelines.ts'),
    load('lib/styleCode.ts'),
  ])

  const [{ generalPreviews }, { dataPreviews }, { feedbackPreviews }, { mobilePreviews }, { variantPreviews }, { optionPreviews }, { interactionPreviews }, { statePreviews }, { patternPreviews }] = await Promise.all([
    load('components/preview/general.tsx'),
    load('components/preview/data.tsx'),
    load('components/preview/feedback.tsx'),
    load('components/preview/mobile.tsx'),
    load('components/preview/variants.tsx'),
    load('components/preview/options.tsx'),
    load('components/preview/interactions.tsx'),
    load('components/preview/state.tsx'),
    load('components/preview/patterns.tsx'),
  ])

  unique(components, '组件')
  unique(designVariants, '变体')
  unique(componentOptions, '可选项')
  unique(interactions, '交互')
  unique(designStyles, '风格')
  unique(componentStates, '状态')
  unique(pagePatterns, '页面范式')
  unique(guidelines, '指南')

  assert.ok(components.length >= 85, '组件内容不足 85 条')
  assert.ok(designVariants.length >= 55, '变体内容不足 55 条')
  assert.ok(componentOptions.length >= 42, '可选项不足 42 条')
  assert.ok(interactions.length >= 21, '交互内容不足 21 条')
  assert.ok(designStyles.length >= 17, '风格内容不足 17 条')
  assert.equal(componentStates.length, 9, '状态矩阵应覆盖 9 种状态')
  assert.ok(pagePatterns.length >= 9, '页面范式不足 9 条')
  assert.ok(guidelines.length >= 12, '指南内容不足 12 条')

  const componentIds = new Set(components.map((item) => item.id))
  const variantIds = new Set(designVariants.map((item) => item.id))
  const interactionIds = new Set(interactions.map((item) => item.id))
  const styleIds = new Set(designStyles.map((item) => item.id))
  const stateIds = new Set(componentStates.map((item) => item.id))
  const categoryIds = new Set(categories.map((item) => item.id))
  const platforms = new Set(['web', 'ios', 'android'])

  for (const component of components) {
    assert.ok(categoryIds.has(component.category), `${component.id} 分类无效`)
    assert.ok(component.platforms.length && component.platforms.every((platform) => platforms.has(platform)), `${component.id} 平台无效`)
    assert.ok(/^[A-Z][A-Za-z0-9]*$/.test(component.name), `${component.id} 标准名不是 PascalCase`)
    assert.ok(component.anatomy?.length, `${component.id} 缺少结构拆解`)
    for (const related of component.relatedComponents) assert.ok(componentIds.has(related), `${component.id} 引用了不存在的组件 ${related}`)
    assert.deepEqual(new Set(component.variants.map((variant) => variant.styleId)), styleIds, `${component.id} 风格变体不完整`)
    const naming = namingOf(component)
    assert.equal(naming.length, 6, `${component.id} 命名对照不足 6 个体系`)
    for (const row of naming) {
      assert.ok(['verified', 'absent', 'unknown'].includes(row.status), `${component.id} 命名状态无效`)
      // unknown 用占位符，「待核验」由界面按语言渲染，数据层不再写死中文
      if (row.status === 'unknown') assert.equal(row.value, '—', `${component.id} 未知命名被伪装成已知名称`)
      if (row.status === 'absent') assert.equal(row.value, '—', `${component.id} 缺失命名标记不正确`)
    }
  }

  for (const variant of designVariants) {
    assert.ok(componentIds.has(variant.componentId), `${variant.id} 所属组件不存在`)
    assert.ok(variant.platforms.every((platform) => platforms.has(platform)), `${variant.id} 平台无效`)
    if (variant.interactionId) assert.ok(interactionIds.has(variant.interactionId), `${variant.id} 关联交互不存在`)
  }

  const optionIds = new Set(componentOptions.map((option) => option.id))
  for (const variantId of variantIds) {
    assert.ok(!optionIds.has(variantId), `${variantId} 同时出现在变体与可选项中，维度不清`)
  }
  for (const option of componentOptions) {
    assert.ok(componentIds.has(option.componentId), `${option.id} 所属组件不存在`)
    assert.ok(option.platforms.every((platform) => platforms.has(platform)), `${option.id} 平台无效`)
    assert.ok(option.promptLine?.trim(), `${option.id} 缺少 promptLine`)
    assert.ok(option.summary?.trim(), `${option.id} 缺少 summary`)
    for (const excluded of option.excludesVariantIds ?? []) {
      assert.ok(variantIds.has(excluded), `${option.id} 排除了不存在的变体 ${excluded}`)
      assert.equal(
        designVariants.find((variant) => variant.id === excluded)?.componentId,
        option.componentId,
        `${option.id} 排除了其它组件的变体 ${excluded}`,
      )
    }
    for (const conflict of option.conflictsWith ?? []) {
      assert.ok(optionIds.has(conflict), `${option.id} 冲突项 ${conflict} 不存在`)
      assert.equal(
        componentOptions.find((item) => item.id === conflict)?.componentId,
        option.componentId,
        `${option.id} 与其它组件的可选项 ${conflict} 声明冲突`,
      )
    }
  }

  for (const interaction of interactions) {
    assert.ok(interaction.platforms.every((platform) => platforms.has(platform)), `${interaction.id} 平台无效`)
    for (const field of ['trigger', 'behavior', 'params', 'avoid', 'cancellation', 'keyboardAlternative', 'reducedMotion']) {
      assert.ok(interaction[field]?.trim(), `${interaction.id} 缺少 ${field}`)
    }
    for (const related of interaction.relatedComponentIds) assert.ok(componentIds.has(related), `${interaction.id} 引用了不存在的组件 ${related}`)
  }

  const tokenKeys = ['radius', 'radiusSm', 'radiusLg', 'borderWidth', 'surface', 'surface2', 'line', 'fg', 'muted', 'primary', 'primarySoft', 'onPrimary', 'shadow', 'shadowLg', 'buttonBg', 'buttonFg', 'shadowButton', 'fieldShadow', 'blur', 'font', 'fontHead', 'letterSpacing']
  for (const style of designStyles) {
    for (const key of tokenKeys) assert.ok(typeof style.tokens[key] === 'string' && style.tokens[key], `${style.id} 缺少令牌 ${key}`)
    assert.equal(style.colorPalette.primary, style.tokens.primary, `${style.id} 主色数据漂移`)
    assert.equal(style.colorPalette.surface, style.tokens.surface, `${style.id} 表面色数据漂移`)
    assert.equal(style.colorPalette.text, style.tokens.fg, `${style.id} 文字色数据漂移`)
    assert.ok(style.bestFor.length && style.avoid, `${style.id} 缺少适用边界`)
    assert.equal(styleCodeFormats.length, 5, `${style.id} 代码导出格式不足`)
    for (const format of styleCodeFormats) assert.ok(buildStyleCode(format.id, style).trim(), `${style.id} ${format.id} 导出为空`)
    assert.ok(buildStyleCode('react', style).includes(':focus-visible'), `${style.id} React 示例缺少焦点样式`)
  }

  for (const pattern of pagePatterns) {
    for (const id of pattern.componentIds) assert.ok(componentIds.has(id), `${pattern.id} 引用了不存在的组件 ${id}`)
    for (const id of pattern.stateIds) assert.ok(stateIds.has(id), `${pattern.id} 引用了不存在的状态 ${id}`)
  }
  for (const guideline of guidelines) {
    for (const id of guideline.relatedComponentIds) assert.ok(componentIds.has(id), `${guideline.id} 引用了不存在的组件 ${id}`)
  }

  const componentRegistry = { ...generalPreviews, ...dataPreviews, ...feedbackPreviews, ...mobilePreviews }
  for (const [label, items, registry] of [
    ['组件', components, componentRegistry],
    ['变体', designVariants, variantPreviews],
    ['可选项', componentOptions, optionPreviews],
    ['交互', interactions, interactionPreviews],
    ['状态', componentStates, statePreviews],
    ['页面范式', pagePatterns, patternPreviews],
  ]) {
    for (const item of items) assert.equal(typeof registry[item.id], 'function', `${label} ${item.id} 缺少预览`)
    for (const key of Object.keys(registry)) assert.ok(items.some((item) => item.id === key), `${label} 预览 ${key} 没有对应数据`)
  }

  console.log(`内容校验通过：${components.length} 组件 / ${designVariants.length} 变体 / ${componentOptions.length} 可选项 / ${interactions.length} 交互 / ${designStyles.length} 风格 / ${componentStates.length} 状态 / ${pagePatterns.length} 页面范式 / ${guidelines.length} 指南`)
} finally {
  await server.close()
}
