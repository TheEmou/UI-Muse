import clsx, { type ClassValue } from 'clsx'
import type { UIComponent } from '@/types'

export const cn = (...inputs: ClassValue[]) => clsx(inputs)

export const matchesQuery = (component: UIComponent, query: string) => {
  const term = query.trim().toLowerCase()
  if (!term) return true
  const haystack = [
    component.name,
    component.nameCn,
    component.description,
    component.category,
    component.subCategory ?? '',
    ...component.aliases,
    ...component.useCases,
  ]
    .join(' ')
    .toLowerCase()
  return term.split(/\s+/).every((part) => haystack.includes(part))
}

/**
 * 设计体系里的命名值常是「Button 按钮」这种中英混排。
 * 英文界面下只保留拉丁部分，避免看起来像没翻译；纯中文值原样保留。
 */
export const namingValue = (value: string, lang: 'zh' | 'en') => {
  if (lang !== 'en') return value
  const latin = value
    .replace(/[\u3000-\u303f\u4e00-\u9fa5\uff00-\uffef]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return latin || value
}

export const downloadFile = (filename: string, content: string, mime: string) => {  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}

export const exportAsMarkdown = (list: UIComponent[]) => {
  const byCategory = list.reduce<Record<string, UIComponent[]>>((acc, item) => {
    acc[item.category] = acc[item.category] ?? []
    acc[item.category].push(item)
    return acc
  }, {})
  const body = Object.entries(byCategory)
    .map(([category, items]) => {
      const rows = items.map((c) => `| \`${c.name}\` | ${c.nameCn} | ${c.aliases.join('、') || '—'} |`)
      return [
        `## ${category}`,
        '',
        '| 标准名称 | 中文名称 | 别名 |',
        '| --- | --- | --- |',
        ...rows,
        '',
      ].join('\n')
    })
    .join('\n')
  return [`# UI Muse 组件命名清单`, '', `> 导出时间：${new Date().toLocaleString('zh-CN')} · 共 ${list.length} 个组件`, '', body].join('\n')
}

export const exportAsJson = (list: UIComponent[]) =>
  JSON.stringify(
    list.map((c) => ({
      id: c.id,
      name: c.name,
      nameCn: c.nameCn,
      aliases: c.aliases,
      category: c.category,
      platforms: c.platforms,
      complexity: c.complexity,
    })),
    null,
    2,
  )

export const shuffle = <T,>(list: T[], count: number): T[] => {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, count)
}
