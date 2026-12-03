import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { readZipEntries } from './skill-archive.mjs'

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
  const skillPath = 'skills/ui-muse-design/SKILL.md'
  const catalogPath = 'skills/ui-muse-design/references/catalog.md'
  const siteMapPath = 'skills/ui-muse-design/references/site-map.md'
  const downloadPath = 'public/downloads/ui-muse-design-skill.zip'
  const skill = readFileSync(skillPath, 'utf8')
  const catalog = readFileSync(catalogPath, 'utf8')
  const siteMap = readFileSync(siteMapPath, 'utf8')

  assert.match(skill, /^---\nname: ui-muse-design\ndescription: .+\nagent_created: true\n---\n/, 'Skill 元数据不完整')
  assert.ok(skill.includes('references/catalog.md'), 'Skill 未引用同步设计目录')
  assert.ok(skill.includes('references/site-map.md'), 'Skill 未引用路由索引')
  assert.ok(skill.includes('https://theemou.github.io/UI-Muse/'), 'Skill 缺少线上站点地址')
  assert.ok(catalog.includes('无需先浏览网页'), '设计目录未声明可直接推荐')
  assert.ok(siteMap.includes('/component/<component-id>'), '路由索引缺少组件深链规则')
  assert.ok(existsSync(downloadPath), '缺少可下载的 Skill ZIP')

  const archiveEntries = readZipEntries(readFileSync(downloadPath))
  const expectedEntries = {
    'ui-muse-design/SKILL.md': skill,
    'ui-muse-design/references/catalog.md': catalog,
    'ui-muse-design/references/site-map.md': siteMap,
  }
  assert.deepEqual(Object.keys(archiveEntries).sort(), Object.keys(expectedEntries).sort(), 'Skill ZIP 文件清单与源码不一致')
  for (const [path, content] of Object.entries(expectedEntries)) {
    assert.equal(archiveEntries[path], content, `Skill ZIP 内容与源码不同步：${path}`)
  }

  const [{ components, namingOf }, { designVariants }, { componentOptions }, { interactions }, { designStyles }, { categories }, { componentStates }, { pagePatterns }, { guidelines }, { componentSemantics }, { styleCodeFormats, buildStyleCode, getStyleCssVariables }, { densityLevelIds }, { buildOptionPrompt }, { isDarkSurface, semanticKeys }] = await Promise.all([
    load('data/components.ts'),
    load('data/variants.ts'),
    load('data/options.ts'),
    load('data/interactions.ts'),
    load('data/styles.ts'),
    load('data/categories.ts'),
    load('data/states.ts'),
    load('data/patterns.ts'),
    load('data/guidelines.ts'),
    load('data/componentSemantics.ts'),
    load('lib/styleCode.ts'),
    load('data/density.ts'),
    load('lib/prompt.ts'),
    load('lib/semanticColor.ts'),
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
  assert.ok(componentOptions.length >= 43, '可选项不足 43 条')
  assert.ok(interactions.length >= 21, '交互内容不足 21 条')
  assert.ok(designStyles.length >= 20, '风格内容不足 20 条')
  assert.equal(componentStates.length, 9, '状态矩阵应覆盖 9 种状态')
  assert.ok(pagePatterns.length >= 9, '页面范式不足 9 条')
  assert.ok(guidelines.length >= 40, '指南内容不足 40 条')

  const componentIds = new Set(components.map((item) => item.id))
  const variantIds = new Set(designVariants.map((item) => item.id))
  const optionIds = new Set(componentOptions.map((item) => item.id))
  const interactionIds = new Set(interactions.map((item) => item.id))
  const styleIds = new Set(designStyles.map((item) => item.id))
  const stateIds = new Set(componentStates.map((item) => item.id))
  const patternIds = new Set(pagePatterns.map((item) => item.id))
  const guidelineIds = new Set(guidelines.map((item) => item.id))
  const categoryIds = new Set(categories.map((item) => item.id))
  const optionRequirementIds = [
    'overflow-x',
    'scrollable-page',
    'async-data',
    'remote-options',
    'multi-value',
    'nested-flow',
    'detail-content',
    'hero-media',
    'deep-hierarchy',
    'groupable-data',
    'editable-fields',
    'draft-storage',
  ]
  const densityIds = densityLevelIds
  const platforms = new Set(['web', 'ios', 'android'])

  const referenceUrls = [...catalog.matchAll(/https:\/\/theemou\.github\.io\/UI-Muse\/[^\s`)]+/g)].map((match) => match[0])
  assert.ok(referenceUrls.length >= components.length + designStyles.length + designVariants.length + componentOptions.length + interactions.length + componentStates.length + pagePatterns.length + guidelines.length, '设计目录链接数量不足')
  for (const url of referenceUrls) {
    const componentId = url.match(/\/component\/([^?&#]+)/)?.[1]
    const styleId = url.match(/\/styles\/([^?&#]+)/)?.[1]
    const variantId = url.match(/[?&]variant=([^&#]+)/)?.[1]
    const optionId = url.match(/#option-([^&#]+)/)?.[1]
    const interactionId = url.match(/[?&]interaction=([^&#]+)/)?.[1]
    const stateId = url.match(/[?&]state=([^&#]+)/)?.[1]
    const patternId = url.match(/[?&]pattern=([^&#]+)/)?.[1]
    const guidelineId = url.match(/[?&]guide=([^&#]+)/)?.[1]
    if (componentId) assert.ok(componentIds.has(componentId), `设计目录引用了不存在的组件 ${componentId}`)
    if (styleId) assert.ok(styleIds.has(styleId), `设计目录引用了不存在的风格 ${styleId}`)
    if (variantId) assert.ok(variantIds.has(variantId), `设计目录引用了不存在的变体 ${variantId}`)
    if (optionId) assert.ok(optionIds.has(optionId), `设计目录引用了不存在的可选项 ${optionId}`)
    if (interactionId) assert.ok(interactionIds.has(interactionId), `设计目录引用了不存在的交互 ${interactionId}`)
    if (stateId) assert.ok(stateIds.has(stateId), `设计目录引用了不存在的状态 ${stateId}`)
    if (patternId) assert.ok(patternIds.has(patternId), `设计目录引用了不存在的页面 ${patternId}`)
    if (guidelineId) assert.ok(guidelineIds.has(guidelineId), `设计目录引用了不存在的指南 ${guidelineId}`)
  }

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
    assert.ok(
      ['appearance', 'state', 'capability'].includes(option.category),
      `${option.id} 可选项分类无效：${option.category}`,
    )
    for (const requirement of option.requires ?? []) {
      assert.ok(
        optionRequirementIds.includes(requirement),
        `${option.id} 的适用前提 ${requirement} 不在词表里`,
      )
    }
    assert.equal(
      new Set(option.requires ?? []).size,
      (option.requires ?? []).length,
      `${option.id} 的适用前提有重复`,
    )
    if (option.density) {
      assert.ok(densityIds.includes(option.density), `${option.id} 的密度档位无效：${option.density}`)
    }
  }

  // 密度只能有一把尺子：同一组件最多一个可选项改密度，且必须来自同一刻度表
  const densityByComponent = new Map()
  for (const option of componentOptions.filter((item) => item.density)) {
    const previous = densityByComponent.get(option.componentId)
    assert.ok(
      !previous,
      `${option.componentId} 同时有 ${previous?.id} 与 ${option.id} 两个密度项，只应保留一个`,
    )
    densityByComponent.set(option.componentId, option)
  }
  assert.ok(
    componentOptions.filter((item) => item.requires?.length).length >= 10,
    '带适用前提的可选项少于 10 条',
  )

  // 提示词必须把前提和密度带出去，否则页面上写了、AI 读不到
  const stickyPrompt = buildOptionPrompt('table-sticky-column')
  assert.ok(stickyPrompt.includes('适用前提'), '带前提的可选项提示词缺少「适用前提」')
  const compactPrompt = buildOptionPrompt('table-compact')
  assert.ok(compactPrompt.includes('密度：紧凑'), '带密度的可选项提示词缺少密度行')

  for (const interaction of interactions) {
    assert.ok(interaction.platforms.every((platform) => platforms.has(platform)), `${interaction.id} 平台无效`)
    for (const field of ['trigger', 'behavior', 'params', 'avoid', 'cancellation', 'keyboardAlternative', 'reducedMotion']) {
      assert.ok(interaction[field]?.trim(), `${interaction.id} 缺少 ${field}`)
    }
    assert.ok(interaction.timing, `${interaction.id} 缺少结构化时序 timing`)
    const timingEntries = Object.entries(interaction.timing ?? {}).filter(([, value]) => value)
    assert.ok(timingEntries.length >= 1, `${interaction.id} 的 timing 为空`)
    if (interaction.timing?.duration) {
      assert.match(interaction.timing.duration, /^\d+(\.\d+)?(ms|s)/, `${interaction.id} 时长格式无效：${interaction.timing.duration}`)
    }
    if (interaction.timing?.easing) assert.ok(interaction.timing.easing.trim(), `${interaction.id} 曲线为空`)
    if (interaction.timing?.threshold) assert.ok(interaction.timing.threshold.trim(), `${interaction.id} 阈值为空`)
    for (const related of interaction.relatedComponentIds) assert.ok(componentIds.has(related), `${interaction.id} 引用了不存在的组件 ${related}`)
  }
  assert.ok(
    interactions.filter((item) => item.timing?.duration).length >= 18,
    '带时长的交互不足 18 条，时序覆盖回退',
  )

  const luminanceOf = (hex) => {
    const match = hex.match(/^#([0-9a-f]{6})$/i)
    if (!match) return null
    const value = parseInt(match[1], 16)
    const channels = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map((channel) => {
      const c = channel / 255
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
  }
  const contrastOn = (foreground, background) => {
    const surface = background.startsWith('#') ? background : '#ffffff'
    const a = luminanceOf(foreground)
    const b = luminanceOf(surface)
    if (a == null || b == null) return 21
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  }

  const tokenKeys = ['radius', 'radiusSm', 'radiusLg', 'borderWidth', 'surface', 'surface2', 'line', 'fg', 'muted', 'primary', 'primarySoft', 'onPrimary', 'success', 'warning', 'danger', 'info', 'shadow', 'shadowLg', 'buttonBg', 'buttonFg', 'shadowButton', 'fieldShadow', 'blur', 'font', 'fontHead', 'letterSpacing']
  for (const style of designStyles) {
    for (const key of tokenKeys) assert.ok(typeof style.tokens[key] === 'string' && style.tokens[key], `${style.id} 缺少令牌 ${key}`)
    for (const semantic of ['success', 'warning', 'danger', 'info']) {
      const ratio = contrastOn(style.tokens[semantic], style.tokens.surface)
      assert.ok(ratio >= 3, `${style.id} 的 ${semantic} 与表面色对比度 ${ratio.toFixed(2)} < 3`)
    }
    // 派生色：不存数据，只验方向对（浅底压黑、深底提白）且导出里带上
    const dark = isDarkSurface(style.tokens)
    const vars = getStyleCssVariables(style.tokens)
    for (const key of semanticKeys) {
      for (const tone of ['hover', 'active', 'soft', 'border']) {
        assert.ok(vars[`--pv-${key}-${tone}`]?.startsWith('color-mix'), `${style.id} 缺少派生色 --pv-${key}-${tone}`)
      }
      assert.ok(
        vars[`--pv-${key}-hover`].includes(dark ? '#ffffff' : '#000000'),
        `${style.id} 的 ${key} hover 方向反了（表面${dark ? '偏暗应提白' : '偏亮应压黑'}）`,
      )
      assert.ok(vars[`--pv-${key}-soft`].includes('var(--pv-surface)'), `${style.id} 的 ${key} 浅底没有混入表面色`)
    }
    const tw = buildStyleCode('tailwind', style)
    assert.ok(tw.includes('"soft"') && tw.includes('"hover"'), `${style.id} Tailwind 导出缺少派生态`)
    assert.ok(buildStyleCode('css', style).includes('--pv-danger-soft'), `${style.id} CSS 导出缺少语义派生变量`)
    assert.equal(style.colorPalette.primary, style.tokens.primary, `${style.id} 主色数据漂移`)
    assert.equal(style.colorPalette.surface, style.tokens.surface, `${style.id} 表面色数据漂移`)
    assert.equal(style.colorPalette.text, style.tokens.fg, `${style.id} 文字色数据漂移`)
    assert.ok(style.bestFor.length && style.avoid, `${style.id} 缺少适用边界`)
    assert.ok(['low', 'conditional', 'high'].includes(style.a11yRisk), `${style.id} 可用性风险取值无效`)
    assert.ok(['low', 'medium', 'high'].includes(style.cost), `${style.id} 渲染成本取值无效`)
    assert.ok(style.requires?.length, `${style.id} 缺少硬性要求`)
    assert.ok(style.checklist?.length >= 3, `${style.id} 实现检查单至少 3 条`)
    assert.ok(style.antiPatterns?.length >= 2, `${style.id} 反模式至少 2 条`)
    if (style.fontPairing) assert.ok(style.fontPairing.head && style.fontPairing.body, `${style.id} 字体搭配不完整`)
    assert.equal(styleCodeFormats.length, 5, `${style.id} 代码导出格式不足`)
    for (const format of styleCodeFormats) assert.ok(buildStyleCode(format.id, style).trim(), `${style.id} ${format.id} 导出为空`)
    assert.ok(buildStyleCode('react', style).includes(':focus-visible'), `${style.id} React 示例缺少焦点样式`)
  }

  for (const pattern of pagePatterns) {
    for (const id of pattern.componentIds) assert.ok(componentIds.has(id), `${pattern.id} 引用了不存在的组件 ${id}`)
    for (const id of pattern.stateIds) assert.ok(stateIds.has(id), `${pattern.id} 引用了不存在的状态 ${id}`)
  }
  const guidelineCategories = new Set(['accessibility', 'form', 'feedback', 'navigation', 'layout', 'motion', 'platform'])
  for (const guideline of guidelines) {
    assert.ok(guidelineCategories.has(guideline.category), `${guideline.id} 指南分类无效`)
    assert.ok(['all', 'web', 'app'].includes(guideline.platform), `${guideline.id} 指南平台无效`)
    assert.ok(['critical', 'high', 'medium', 'low'].includes(guideline.severity), `${guideline.id} 严重级无效`)
    assert.ok(componentIds.has(guideline.componentId), `${guideline.id} 主归属组件不存在`)
    assert.ok(guideline.do?.length >= 2, `${guideline.id} 至少需要 2 条「该做」`)
    assert.ok(guideline.dont?.length >= 2, `${guideline.id} 至少需要 2 条「别做」`)
    assert.ok(guideline.recommendation?.trim(), `${guideline.id} 缺少一句话原则`)
    for (const id of guideline.relatedComponentIds) assert.ok(componentIds.has(id), `${guideline.id} 引用了不存在的组件 ${id}`)
    assert.ok(guideline.relatedComponentIds.includes(guideline.componentId), `${guideline.id} 主归属组件不在关联列表里`)
    for (const id of guideline.variantIds ?? []) {
      const variant = designVariants.find((item) => item.id === id)
      assert.ok(variant, `${guideline.id} 引用了不存在的变体 ${id}`)
      assert.equal(variant.componentId, guideline.componentId, `${guideline.id} 引用了其它组件的变体 ${id}`)
    }
    for (const id of guideline.optionIds ?? []) {
      const option = componentOptions.find((item) => item.id === id)
      assert.ok(option, `${guideline.id} 引用了不存在的可选项 ${id}`)
      assert.equal(option.componentId, guideline.componentId, `${guideline.id} 引用了其它组件的可选项 ${id}`)
    }
  }

  for (const [componentId, semantics] of Object.entries(componentSemantics)) {
    assert.ok(componentIds.has(componentId), `语义 ${componentId} 没有对应组件`)
    assert.ok(semantics.role?.trim(), `${componentId} 语义缺少 role`)
    assert.ok(semantics.focus?.trim(), `${componentId} 语义缺少焦点说明`)
    assert.ok(semantics.keyboard?.length >= 2, `${componentId} 至少需要 2 条按键`)
    for (const row of semantics.keyboard) {
      assert.ok(row.keys?.trim(), `${componentId} 有按键条目缺少 keys`)
      assert.ok(row.action?.trim(), `${componentId} 的 ${row.keys} 缺少行为说明`)
    }
    assert.ok(semantics.aria?.length >= 1, `${componentId} 至少需要 1 条 aria 状态`)
    for (const item of semantics.aria) {
      assert.ok(item.attr?.trim(), `${componentId} 有 aria 条目缺少属性`)
      assert.ok(item.note?.trim(), `${componentId} 的 ${item.attr} 缺少说明`)
    }
    for (const part of semantics.parts ?? []) {
      assert.ok(part.name?.trim(), `${componentId} 有部件缺少名称`)
    }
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
