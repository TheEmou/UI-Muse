import type { RecipeKind, RecipeState } from '@/types'
import { getStyle } from '@/data/styles'
import { componentMap } from '@/data/components'
import { variantMap } from '@/data/variants'
import { optionMap } from '@/data/options'
import { interactionMap } from '@/data/interactions'

export interface RecipeGroup {
  kind: RecipeKind
  label: string
  ids: string[]
  name: (id: string) => string
  sub: (id: string) => string
}

/** 配方的五类内容，顺序与提示词生成保持一致 */
export function buildRecipeGroups(
  recipe: RecipeState,
  lang: 'zh' | 'en',
  t: (path: string) => string,
): RecipeGroup[] {
  return [
    {
      kind: 'style',
      label: t('recipe.kindStyle'),
      ids: recipe.styleIds,
      name: (id) => {
        const style = getStyle(id)
        return lang === 'en' ? style.nameEn : style.name
      },
      sub: (id) => {
        const style = getStyle(id)
        return lang === 'en' ? style.name : style.nameEn
      },
    },
    {
      kind: 'component',
      label: t('recipe.kindComponent'),
      ids: recipe.componentIds,
      name: (id) => componentMap[id]?.name ?? id,
      sub: (id) => componentMap[id]?.nameCn ?? '',
    },
    {
      kind: 'variant',
      label: t('recipe.kindVariant'),
      ids: recipe.variantIds,
      name: (id) => {
        const variant = variantMap[id]
        return variant ? (lang === 'en' ? variant.nameEn : variant.name) : id
      },
      sub: (id) => componentMap[variantMap[id]?.componentId ?? '']?.name ?? '',
    },
    {
      kind: 'option',
      label: t('recipe.kindOption'),
      ids: recipe.optionIds,
      name: (id) => {
        const option = optionMap[id]
        return option ? (lang === 'en' ? option.nameEn : option.name) : id
      },
      sub: (id) => componentMap[optionMap[id]?.componentId ?? '']?.name ?? '',
    },
    {
      kind: 'interaction',
      label: t('recipe.kindInteraction'),
      ids: recipe.interactionIds,
      name: (id) => {
        const item = interactionMap[id]
        return item ? (lang === 'en' ? item.nameEn : item.name) : id
      },
      sub: (id) => {
        const item = interactionMap[id]
        return item ? (lang === 'en' ? item.name : item.nameEn) : ''
      },
    },
  ]
}
