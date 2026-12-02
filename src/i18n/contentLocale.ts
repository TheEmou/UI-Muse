import type { Lang } from './index'
import { components } from '@/data/components'
import { designVariants } from '@/data/variants'
import { componentOptions } from '@/data/options'
import { designStyles } from '@/data/styles'
import { categories } from '@/data/categories'
import { interactions } from '@/data/interactions'
import { pagePatterns } from '@/data/patterns'
import { componentStates } from '@/data/states'
import { guidelines } from '@/data/guidelines'
import { componentsEn } from '@/data/en/components'
import { variantsEn } from '@/data/en/variants'
import { optionsEn } from '@/data/en/options'
import { categoriesEn, stylesEn } from '@/data/en/styles'
import { guidelinesEn, interactionsEn, patternsEn, statesEn } from '@/data/en/reference'

/**
 * 内容层本地化：数据模块里的正文只有中文，这里按 id 把英文覆盖合并进去。
 *
 * 之所以在 Provider 里就地改写数据对象，而不是让每个页面各自套一层，
 * 是因为组件卡片、详情抽屉、搜索、提示词生成、向导预览都直接引用这些
 * 单例对象；就地覆盖让它们一次性跟上语言切换，不必逐个改调用点。
 * 每次切换先还原成原始快照再合并，保证来回切换不残留。
 */

type AnyRecord = Record<string, unknown>
type Item = { id: string }

const registry: { items: Item[]; overlay: Record<string, AnyRecord> }[] = [
  { items: components, overlay: componentsEn as Record<string, AnyRecord> },
  { items: designVariants, overlay: variantsEn as Record<string, AnyRecord> },
  { items: componentOptions, overlay: optionsEn as Record<string, AnyRecord> },
  { items: designStyles, overlay: stylesEn as Record<string, AnyRecord> },
  { items: categories, overlay: categoriesEn as Record<string, AnyRecord> },
  { items: interactions, overlay: interactionsEn as Record<string, AnyRecord> },
  { items: pagePatterns, overlay: patternsEn as Record<string, AnyRecord> },
  { items: componentStates, overlay: statesEn as Record<string, AnyRecord> },
  { items: guidelines, overlay: guidelinesEn as Record<string, AnyRecord> },
]

const snapshots = new WeakMap<object, AnyRecord>()
let applied: Lang | null = null

/** 当前已生效的内容语言，供无 hook 的静态预览取文案 */
export const getActiveLang = (): Lang => applied ?? 'zh'

export function applyContentLocale(lang: Lang) {
  if (applied === lang) return
  applied = lang

  for (const { items, overlay } of registry) {
    for (const item of items) {
      let base = snapshots.get(item)
      if (!base) {
        base = { ...(item as unknown as AnyRecord) }
        snapshots.set(item, base)
      }
      const patch = lang === 'en' ? overlay[item.id] : undefined
      const target = item as unknown as AnyRecord
      for (const key of Object.keys(target)) {
        if (!(key in base)) delete target[key]
      }
      Object.assign(target, base, patch ?? {})
    }
  }
}
