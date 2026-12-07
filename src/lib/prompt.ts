import type { InteractionPattern, PageSelection, PlatformScope, RecipeState } from '@/types'
import { variantFamilyLabels } from '@/types'
import { componentMap } from '@/data/components'
import { getPalette, getStyle, styleMap } from '@/data/styles'
import { variantMap } from '@/data/variants'
import { optionMap, optionsOf } from '@/data/options'
import { densityPromptLine } from '@/data/density'
import { labelsFor } from '@/i18n/labels'
import { interactionMap } from '@/data/interactions'
import { categoryMap, platformLabels } from '@/data/categories'
import { pagePatternMap } from '@/data/patterns'
import { semanticsOf } from '@/data/componentSemantics'
import { buildCssVariables } from '@/lib/styleCode'

const scopeText: Record<PlatformScope, string> = {
  all: 'Web + App（响应式适配 Web / iOS / Android）',
  web: 'Web 端（桌面优先，兼容 ≥ 1280px 与 768px 断点）',
  app: 'App 端（iOS / Android，遵循原生手势与安全区）',
}

const platformList = (platforms: string[]) => platforms.map((p) => platformLabels[p as 'web'] ?? p).join(' / ')

const styleSection = (styleId?: string | null, paletteId?: string | null) => {
  if (!styleId) return ''
  const style = getStyle(styleId, paletteId)
  const palette = getPalette(styleId, paletteId)
  const p = style.colorPalette
  const paletteLines = palette
    ? [
        `- 强调配色：**${palette.name}**（${palette.nameEn}）—— 主色 \`${palette.primary}\` / 浅底 \`${palette.primarySoft}\` / 主色上的文字 \`${style.tokens.onPrimary}\`；${palette.note}`,
        `- 换色范围：只替换强调色，圆角、描边、投影、字阶与密度必须沿用上面的风格令牌，不要因为换色改骨架。`,
      ]
    : [`- 强调配色：使用风格自带配色（主色 \`${style.tokens.primary}\`）。`]

  const block = [
    `### ${style.name}（${style.nameEn}）`,
    `- 气质：${style.tagline}`,
    `- 关键特征：${style.features.join('、')}`,
    `- 设计令牌：主色 \`${p.primary}\` / 辅助 \`${p.secondary}\` / 背景 \`${p.background}\` / 表面 \`${p.surface}\` / 文字 \`${p.text}\``,
    ...paletteLines,
    `- 形态令牌：圆角 \`${style.tokens.radius}\` / 小圆角 \`${style.tokens.radiusSm}\` / 大圆角 \`${style.tokens.radiusLg}\` / 描边 \`${style.tokens.borderWidth}\``,
    `- 语义色：成功 \`${style.tokens.success}\` / 警告 \`${style.tokens.warning}\` / 危险 \`${style.tokens.danger}\` / 信息 \`${style.tokens.info}\`；悬停与浅底按 \`color-mix\` 从基准色派生（浅底压黑、深底提白），不要另写一套色值`,
    `- 层级与材质：阴影 \`${style.tokens.shadow}\` / 浮层阴影 \`${style.tokens.shadowLg}\` / 模糊 \`${style.tokens.blur}\``,
    `- 字体建议：${style.fontHint}`,
    `- 动效与无障碍：${style.motion} / ${style.accessibility}`,
    `- 适合：${style.bestFor.join('、')}；避免：${style.avoid}`,
    `- 常见误用：${style.antiPatterns.join('；')}`,
    `- 参考产品：${style.representatives.join('、')}`,
    '',
    '> 交付前逐项验收：',
    ...style.checklist.map((item) => `> - [ ] ${item}`),
    '',
  ].join('\n')

  return ['## 2. 视觉风格', '', '> 只使用一种风格。换配色时不得混入其他风格的圆角、描边或投影。', '', block].join('\n')
}

const componentSection = (ids: string[], sectionNo: number) => {
  if (!ids.length) return ''
  const rows = ids
    .map((id) => componentMap[id])
    .filter(Boolean)
    .map((component) => {
      const category = categoryMap[component.category]?.name ?? component.category
      const anatomy = component.anatomy?.slice(0, 3).join('、') ?? '—'
      return `| \`${component.name}\` | ${component.nameCn} | ${platformList(component.platforms)} | ${category} | ${anatomy} |`
    })
  return [
    `## ${sectionNo}. 组件清单`,
    '',
    '> 请严格使用下表中的标准命名（PascalCase），不要使用「弹窗 / 对话框」这类别名。',
    '',
    '| 标准名 | 中文 | 端 | 分类 | 关键结构 |',
    '| --- | --- | --- | --- | --- |',
    ...rows,
    '',
  ].join('\n')
}

const variantSection = (ids: string[], sectionNo: number) => {
  if (!ids.length) return ''
  const blocks = ids
    .map((id) => variantMap[id])
    .filter(Boolean)
    .map((variant, index) => {
      const component = componentMap[variant.componentId]
      return [
        `### ${index + 1}. ${component?.name ?? variant.componentId} · ${variant.name}（${variant.nameEn}）`,
        `- 家族：${variantFamilyLabels[variant.family].name}（${variantFamilyLabels[variant.family].nameEn}）`,
        `- 形态：${variant.summary}`,
        `- 特征：${variant.features.join('；')}`,
        `- 交互：${variant.behaviors.join('；')}`,
        variant.interactionId ? `- 关联交互：\`${variant.interactionId}\`` : '',
        '',
      ].join('\n')
    })
  return [`## ${sectionNo}. 形态变体`, '', '> 变体 = 同一组件的不同做法（形态 + 交互），不是换配色。', '', ...blocks].join('\n')
}

const pickRows = (pick: PageSelection, optionIds: string[] = []) =>
  pick.componentIds
    .map((id) => componentMap[id])
    .filter(Boolean)
    .map((component) => {
      const category = categoryMap[component.category]?.name ?? component.category
      const variant = variantMap[pick.variants[component.id]]
      const actions = (pick.interactions[component.id] ?? [])
        .map((id) => interactionMap[id]?.name)
        .filter(Boolean)
      const options = optionsOf(component.id)
        .filter((option) => optionIds.includes(option.id))
        .map((option) => option.name)
      return `| \`${component.name}\` | ${component.nameCn} | ${category} | ${variant?.name ?? '—'} | ${options.length ? options.join(' + ') : '—'} | ${actions.length ? actions.join(' + ') : '—'} |`
    })

const PAGE_TABLE_HEAD = ['| 组件 | 中文 | 分类 | 变体 | 可选项 | 交互 |', '| --- | --- | --- | --- | --- | --- |']

const pageSection = (pages: PageSelection[], optionIds: string[] = [], sectionNo = 3, refs = { variant: 4, option: 5, interaction: 6 }) => {
  let hasPattern = false
  const refNos = [refs.variant, refs.option, refs.interaction].filter(Boolean)
  const refText = refNos.length ? `（规范见第 ${refNos.join('、')} 节）` : ''
  const blocks = pages
    .map((pick, index) => {
      const rows = pickRows(pick, optionIds)
      const pattern = pagePatternMap[pick.pageId]
      if (!pattern) {
        // 没选页面范式：这一页按「当前页面」写，不预设骨架
        return [
          `### ${sectionNo}.${index + 1} 当前页面（自定义配置）`,
          '- 页面来源：本次没有指定页面范式，按自定义页面处理，不套用任何既定页面骨架。',
          '- 布局结构：由需求决定；下面这些组件就是这个页面要用的组成部分，按你描述的层级与顺序组织即可。',
          ...(rows.length ? ['', ...PAGE_TABLE_HEAD, ...rows] : ['- 暂未指定组件，按需求自行选用。']),
          '',
        ].join('\n')
      }
      hasPattern = true
      return [
        `### ${sectionNo}.${index + 1} ${pattern.name}（${pattern.nameEn}）`,
        `- 页面职责：${pattern.summary}`,
        `- 布局结构：${pattern.layout}`,
        `- 避免：${pattern.avoid}`,
        ...(rows.length
          ? ['', ...PAGE_TABLE_HEAD, ...rows]
          : ['- 该页面暂未指定组件，按页面职责自行选用。']),
        '',
      ].join('\n')
    })
    .filter(Boolean)
  if (!blocks.length) return ''
  return [
    `## ${sectionNo}. 页面与组件`,
    '',
    ...(hasPattern
      ? [
          `> 按页面组织：每个页面先给布局骨架，表格里是该页面要用的组件、所属分类，以及它在**这个页面**上采用的变体、可选项与交互${refText}。`,
        ]
      : [
          `> 这一节是「当前页面」的配置：没有既定页面范式，也不预设骨架，只规定这个页面要用哪些组件、各自用哪个变体、可选项和交互${refText}。`,
          '> 页面结构按你的需求描述来组织；下表中的组件是必须出现的组成部分。',
        ]),
    '> 组件请严格使用表中的标准命名（PascalCase），不要使用「弹窗 / 对话框」这类别名。',
    '',
    ...blocks,
  ].join('\n')
}

const optionSection = (ids: string[], sectionNo: number) => {
  if (!ids.length) return ''
  const requirementNames = labelsFor('zh').optionRequirement
  const blocks = ids
    .map((id) => optionMap[id])
    .filter(Boolean)
    .map((option, index) => {
      const component = componentMap[option.componentId]
      const lines = [
        `### ${index + 1}. ${component?.name ?? option.componentId} · ${option.name}（${option.nameEn}）`,
        `- 要求：${option.promptLine}`,
        `- 特征：${option.features.join('；')}`,
        option.requires?.length
          ? `- 适用前提：${option.requires.map((id) => requirementNames[id]).join('、')}（不满足就不要默认开启）`
          : undefined,
        option.density ? `- ${densityPromptLine(option.density)}` : undefined,
      ].filter((line): line is string => Boolean(line))
      return [...lines, ''].join('\n')
    })
  return [
    `## ${sectionNo}. 可选项`,
    '',
    '> 可选项 = 叠加在变体之上的能力开关，不改变组件骨架与位置；可以与任意兼容变体并存。',
    '',
    ...blocks,
  ].join('\n')
}

const interactionSection = (ids: string[], sectionNo: number) => {
  if (!ids.length) return ''
  const blocks = ids
    .map((id) => interactionMap[id])
    .filter(Boolean)
    .map(
      (item, index) => [
        `### ${index + 1}. ${item.name}（${item.nameEn}）`,
        `- 触发：${item.trigger}`,
        `- 反馈：${item.behavior}`,
        `- 参数：${item.params}`,
        ...(item.timing
          ? [
              `- 时序：${[
                item.timing.duration ? `时长 ${item.timing.duration}` : '',
                item.timing.easing ? `曲线 ${item.timing.easing}` : '',
                item.timing.threshold ? `阈值 ${item.timing.threshold}` : '',
              ]
                .filter(Boolean)
                .join('；')}`,
            ]
          : []),
        `- 适用：${item.bestFor.join('；')}`,
        `- 避免：${item.avoid}`,
        `- 取消方式：${item.cancellation}`,
        `- 键盘替代：${item.keyboardAlternative}`,
        `- 减弱动效：${item.reducedMotion}`,
        '',
      ].join('\n'),
    )
  return [`## ${sectionNo}. 交互规范`, '', ...blocks].join('\n')
}

const footer = (sectionNo: number, hasStyle: boolean) =>
  [
    `## ${sectionNo}. 实现与验收`,
    '',
    '- 颜色、圆角、阴影、间距统一用 CSS 变量 / Tailwind theme 管理，禁止散落硬编码。',
    '- 动效在 `prefers-reduced-motion: reduce` 下降级为无动画。',
    '- 所有交互元素触摸目标 ≥ 44×44，提供 `aria-label` 与焦点态。',
    '- 组件命名与上文清单完全一致，不要自行造词或使用别名。',
    `- 完成后自查：${hasStyle ? '风格令牌是否统一、' : ''}变体交互是否可逆、移动端是否避开安全区。`,
  ].join('\n')

export interface PromptInput {
  recipe: RecipeState
  note?: string
  title?: string
  /** 传入后第 3 节改为按页面组织（定调向导用）；组件清单以页面表格为准 */
  pages?: PageSelection[]
}

/** 生成可整段插入任意开发提示词的设计规格补充 */
export const buildPrompt = ({ recipe, note, title = '设计规格补充', pages }: PromptInput): string => {
  const head = [
    `# ${title}（由 UI Muse 生成）`,
    '',
    '> 用法：把本文档**整段追加**到你现有的开发提示词末尾即可。它只补充视觉、组件与交互约束，不改变原有功能需求；如有冲突，以原始需求为准。',
    '',
    '## 1. 目标端',
    `- 端：${scopeText[recipe.platform]}`,
    recipe.platform === 'app'
      ? '- 说明：以移动端优先设计，保证单手可达、避开底部安全区、支持手势返回。'
      : recipe.platform === 'web'
        ? '- 说明：以桌面信息密度为主，向下兼容平板与手机断点。'
        : '- 说明：同一套令牌输出 Web 与 App 两套布局，共享配色与命名。',
    '',
  ].join('\n')

  const styleBlock = styleSection(recipe.styleIds[0], recipe.paletteId)
  const hasStyle = Boolean(styleBlock)
  const hasPage = Boolean(pages?.length || recipe.componentIds.length)
  const hasVariants = Boolean(recipe.variantIds.length)
  const hasOptions = Boolean(recipe.optionIds.length)
  const hasInteractions = Boolean(recipe.interactionIds.length)

  // 小节按实际存在的块连续编号；跳过风格时不留空号
  let cursor = 1
  const pageNo = hasPage ? ++cursor : 0
  const variantNo = hasVariants ? ++cursor : 0
  const optionNo = hasOptions ? ++cursor : 0
  const interactionNo = hasInteractions ? ++cursor : 0
  const footerNo = ++cursor

  const sections = [
    hasStyle ? styleBlock : '',
    hasPage
      ? pages?.length
        ? pageSection(pages, recipe.optionIds, pageNo, {
            variant: variantNo,
            option: optionNo,
            interaction: interactionNo,
          })
        : componentSection(recipe.componentIds, pageNo)
      : '',
    hasVariants ? variantSection(recipe.variantIds, variantNo) : '',
    hasOptions ? optionSection(recipe.optionIds, optionNo) : '',
    hasInteractions ? interactionSection(recipe.interactionIds, interactionNo) : '',
  ].filter(Boolean)

  const extra = note?.trim() ? ['## 备注', '', note.trim(), ''].join('\n') : ''

  return [
    head,
    ...sections,
    extra,
    footer(footerNo, hasStyle),
    '',
    `<!-- 由 UI Muse 生成 · ${new Date().toLocaleString('zh-CN')} -->`,
  ].join('\n')
}

/** 单个组件的可复制说明 */
export const buildComponentPrompt = (componentId: string): string => {
  const component = componentMap[componentId]
  if (!component) return ''
  const category = categoryMap[component.category]?.name ?? component.category
  const options = optionsOf(componentId)
  const semantics = semanticsOf(componentId)
  return [
    `## 组件：${component.name}（${component.nameCn}）`,
    '',
    `- 分类：${category} / ${component.subCategory ?? '通用'}`,
    `- 端：${platformList(component.platforms)}`,
    `- 别名（不要使用）：${component.aliases.join('、')}`,
    `- 用途：${component.description}`,
    `- 场景：${component.useCases.join('；')}`,
    `- 结构：${component.anatomy?.join(' / ') ?? '—'}`,
    ...(semantics
      ? [
          `- 语义角色：${semantics.role}`,
          `- 焦点：${semantics.focus}`,
          `- 键盘：${semantics.keyboard.map((row) => `${row.keys} → ${row.action}`).join('；')}`,
          `- ARIA：${semantics.aria.map((item) => `${item.attr}（${item.note}）`).join('；')}`,
        ]
      : []),
    `- 实现要求：组件命名使用 \`${component.name}\`，结构与用途与上文一致。`,
    ...(options.length
      ? [
          '',
          '### 可选能力（按需叠加，不改变骨架）',
          '',
          ...options.map((option) => {
            const req = option.requires?.length
              ? `（前提：${option.requires.map((id) => labelsFor('zh').optionRequirement[id]).join('、')}）`
              : ''
            const den = option.density ? `（${densityPromptLine(option.density)}）` : ''
            return `- **${option.name}**：${option.promptLine}${req}${den}`
          }),
        ]
      : []),
  ].join('\n')
}

/** 单个可选项的可复制说明 */
export const buildOptionPrompt = (optionId: string): string => {
  const option = optionMap[optionId]
  if (!option) return ''
  const component = componentMap[option.componentId]
  const requirementNames = labelsFor('zh').optionRequirement
  return [
    `## 可选项：${component?.name ?? option.componentId} · ${option.name}（${option.nameEn}）`,
    '',
    `- 能力：${option.summary}`,
    `- 要求：${option.promptLine}`,
    `- 特征：${option.features.join('；')}`,
    option.requires?.length ? `- 适用前提：${option.requires.map((id) => requirementNames[id]).join('、')}` : '',
    option.density ? `- ${densityPromptLine(option.density)}` : '',
    `- 实现要求：这是叠加在变体之上的能力开关，不改变组件骨架、位置与所属变体的形态。`,
  ]
    .filter(Boolean)
    .join('\n')
}

/** 单个风格的可复制说明；带 paletteId 时替换强调色，并附上关键 CSS 变量参考 */
export const buildStylePrompt = (styleId: string, paletteId?: string | null): string => {
  const base = styleMap[styleId]
  if (!base) return ''
  const style = getStyle(styleId, paletteId)
  const palette = getPalette(styleId, paletteId)
  const colors = style.colorPalette
  return [
    `## 风格：${base.name}（${base.nameEn}）`,
    '',
    `- 气质：${base.tagline}`,
    `- 关键特征：${base.features.join('、')}`,
    `- 设计令牌：主色 \`${colors.primary}\` / 辅助 \`${colors.secondary}\` / 背景 \`${colors.background}\` / 表面 \`${colors.surface}\` / 文字 \`${colors.text}\``,
    ...(palette
      ? [
          `- 强调配色：**${palette.name}**（${palette.nameEn}）—— 主色 \`${palette.primary}\` / 浅底 \`${palette.primarySoft}\` / 主色上的文字 \`${style.tokens.onPrimary}\`；${palette.note}`,
          '- 换色范围：只替换强调色，圆角、描边、投影、字阶与密度沿用下面的风格令牌，不要因为换色改骨架。',
        ]
      : []),
    `- 形态令牌：圆角 \`${style.tokens.radius}\` / 小圆角 \`${style.tokens.radiusSm}\` / 大圆角 \`${style.tokens.radiusLg}\` / 描边 \`${style.tokens.borderWidth}\``,
    `- 语义色：成功 \`${style.tokens.success}\` / 警告 \`${style.tokens.warning}\` / 危险 \`${style.tokens.danger}\` / 信息 \`${style.tokens.info}\`；悬停与浅底按 \`color-mix\` 从基准色派生，不要另写一套色值`,
    `- 层级与材质：阴影 \`${style.tokens.shadow}\` / 浮层阴影 \`${style.tokens.shadowLg}\` / 模糊 \`${style.tokens.blur}\``,
    `- 字体建议：${style.fontHint}`,
    `- 动效与无障碍：${style.motion} / ${style.accessibility}`,
    `- 适合：${style.bestFor.join('、')}；避免：${style.avoid}`,
    `- 常见误用：${style.antiPatterns.join('；')}`,
    `- 参考产品：${style.representatives.join('、')}`,
    '- 实现要求：全站统一使用这套风格令牌，不要混入其他风格的圆角、描边或投影；换配色时只替换强调色，不改骨架。',
    '',
    '### 关键 CSS 参考',
    '',
    '> 以下变量可直接作为全局样式基线；组件颜色、圆角、阴影与字体只引用这些变量，不要散落硬编码。',
    '',
    '```css',
    buildCssVariables(style),
    '```',
    '',
    '### 交付前逐项验收',
    ...style.checklist.map((item) => `- [ ] ${item}`),
  ].join('\n')
}

/** 单个变体的可复制说明 */
export const buildVariantPrompt = (variantId: string): string => {
  const variant = variantMap[variantId]
  if (!variant) return ''
  const component = componentMap[variant.componentId]
  return [
    `## 变体：${component?.name ?? ''} · ${variant.name}（${variant.nameEn}）`,
    '',
    `- 形态：${variant.summary}`,
    `- 特征：${variant.features.join('；')}`,
    `- 交互：${variant.behaviors.join('；')}`,
    `- 家族：${variantFamilyLabels[variant.family].name}`,
    variant.interactionId ? `- 关联交互：\`${variant.interactionId}\`` : '',
    `- 实现要求：按上述形态与交互实现，不要退化为默认样式。`,
  ].join('\n')
}

/** 单个交互的可复制说明 */
export const buildInteractionPrompt = (interactionId: string): string => {
  const item = interactionMap[interactionId]
  if (!item) return ''
  return [
    `## 交互：${item.name}（${item.nameEn}）`,
    '',
    `- 触发：${item.trigger}`,
    `- 反馈：${item.behavior}`,
    `- 参数：${item.params}`,
    ...(item.timing
      ? [
          `- 时序：${[
            item.timing.duration ? `时长 ${item.timing.duration}` : '',
            item.timing.easing ? `曲线 ${item.timing.easing}` : '',
            item.timing.threshold ? `阈值 ${item.timing.threshold}` : '',
          ]
            .filter(Boolean)
            .join('；')}`,
        ]
      : []),
    `- 适用：${item.bestFor.join('；')}`,
    `- 避免：${item.avoid}`,
    `- 取消方式：${item.cancellation}`,
    `- 键盘替代：${item.keyboardAlternative}`,
    `- 减弱动效：${item.reducedMotion}`,
  ].join('\n')
}

export const interactionCopyText = (item: InteractionPattern) =>
  [item.name, item.nameEn, item.trigger, item.behavior].join(' · ')
