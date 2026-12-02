import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { PlatformScope, RecipeKind, RecipeState } from '@/types'
import { optionMap } from '@/data/options'
import { variantMap } from '@/data/variants'
import { componentMap } from '@/data/components'
import { interactionMap } from '@/data/interactions'
import { styleMap } from '@/data/styles'

const emptyRecipe: RecipeState = {
  platform: 'all',
  styleIds: [],
  paletteId: null,
  componentIds: [],
  variantIds: [],
  optionIds: [],
  interactionIds: [],
}

const keyOf: Record<RecipeKind, keyof RecipeState> = {
  style: 'styleIds',
  component: 'componentIds',
  variant: 'variantIds',
  option: 'optionIds',
  interaction: 'interactionIds',
}

/** 加入配方前校验 id 确实属于该维度，避免旧链接或手误把变体塞进可选项 */
const validIds: Record<RecipeKind, Record<string, unknown>> = {
  style: styleMap,
  component: componentMap,
  variant: variantMap,
  option: optionMap,
  interaction: interactionMap,
}

export const recipeIds = (recipe: RecipeState, kind: RecipeKind) => recipe[keyOf[kind]] as string[]

interface AppState {
  theme: 'light' | 'dark'
  favorites: string[]
  /** 全站预览皮肤；与配方里的风格、收藏无关 */
  previewStyleId: string
  recipe: RecipeState
  /** 迁移旧配方时丢弃的失效条目数，用于配方页提示 */
  droppedRecipeItems: number
  setTheme: (theme: 'light' | 'dark') => void
  toggleTheme: () => void
  setPreviewStyle: (styleId: string) => void
  toggleFavorite: (id: string) => void
  clearFavorites: () => void
  setRecipePlatform: (platform: PlatformScope) => void
  toggleRecipeItem: (kind: RecipeKind, id: string) => void
  applyRecipe: (recipe: RecipeState) => void
  hasRecipeItem: (kind: RecipeKind, id: string) => boolean
  clearRecipe: () => void
  dismissDroppedRecipeItems: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      favorites: [],
      previewStyleId: 'business',
      recipe: emptyRecipe,
      droppedRecipeItems: 0,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
      setPreviewStyle: (styleId) => set({ previewStyleId: styleMap[styleId] ? styleId : 'business' }),
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [id, ...s.favorites],
        })),
      clearFavorites: () => set({ favorites: [] }),
      setRecipePlatform: (platform) => set((s) => ({ recipe: { ...s.recipe, platform } })),
      toggleRecipeItem: (kind, id) =>
        set((s) => {
          if (!validIds[kind][id]) return s
          const key = keyOf[kind]
          const current = s.recipe[key] as string[]
          const next =
            kind === 'style'
              ? current.includes(id)
                ? []
                : [id]
              : current.includes(id)
                ? current.filter((x) => x !== id)
                : [...current, id]
          // 风格单选：换风格时旧配色不再适用
          const paletteId = kind === 'style' ? null : s.recipe.paletteId
          return { recipe: { ...s.recipe, [key]: next, paletteId } }
        }),
      hasRecipeItem: (kind, id) => (get().recipe[keyOf[kind]] as string[]).includes(id),
      applyRecipe: (recipe) => set({ recipe }),
      clearRecipe: () => set({ recipe: { ...emptyRecipe } }),
      dismissDroppedRecipeItems: () => set({ droppedRecipeItems: 0 }),
    }),
    {
      name: 'ui-muse-store',
      version: 3,
      partialize: (s) => ({
        theme: s.theme,
        favorites: s.favorites,
        previewStyleId: s.previewStyleId,
        recipe: s.recipe,
      }),
      // v2 → v3：原先把「可叠加的能力」也算成变体，这里把已迁移的 id 挪到 optionIds
      migrate: (persisted, version) => {
        const state = persisted as { recipe?: RecipeState; droppedRecipeItems?: number }
        if (version < 3 && state?.recipe) {
          const legacy = state.recipe as RecipeState & { optionIds?: string[] }
          const variantIds = legacy.variantIds ?? []
          const moved = variantIds.filter((id) => optionMap[id])
          const remainingVariants = new Set(variantIds.filter((id) => !optionMap[id]))
          const componentIds = new Set(legacy.componentIds ?? [])
          // 迁移后仍要满足当下的约束：组件还在、没被已选变体排除、彼此不冲突
          const optionIds = [...new Set([...(legacy.optionIds ?? []), ...moved])].filter((id) => {
            const option = optionMap[id]
            if (!option || !componentIds.has(option.componentId)) return false
            if ((option.excludesVariantIds ?? []).some((variantId) => remainingVariants.has(variantId))) return false
            return true
          })
          const kept = new Set(optionIds)
          const finalOptions = optionIds.filter(
            (id) => !(optionMap[id]?.conflictsWith ?? []).some((conflict) => kept.has(conflict)),
          )
          const finalVariants = [...remainingVariants].filter((id) => variantMap[id])
          const finalComponents = [...componentIds].filter((id) => componentMap[id])
          const finalInteractions = (legacy.interactionIds ?? []).filter((id) => interactionMap[id])
          const finalStyles = (legacy.styleIds ?? []).filter((id) => styleMap[id])

          const unique = (list: string[]) => [...new Set(list)]
          const candidateVariants = unique([...remainingVariants])
          const candidateOptions = unique([...(legacy.optionIds ?? []), ...moved])
          state.droppedRecipeItems =
            (legacy.styleIds ?? []).length - finalStyles.length +
            (legacy.componentIds ?? []).length - finalComponents.length +
            candidateVariants.length - finalVariants.length +
            candidateOptions.length - finalOptions.length +
            (legacy.interactionIds ?? []).length - finalInteractions.length

          legacy.styleIds = finalStyles
          legacy.componentIds = finalComponents
          legacy.variantIds = finalVariants
          legacy.optionIds = finalOptions
          legacy.interactionIds = finalInteractions
          state.recipe = legacy
        }
        return state as never
      },
    },
  ),
)

export const recipeCount = (recipe: RecipeState) =>
  recipe.styleIds.length +
  recipe.componentIds.length +
  recipe.variantIds.length +
  recipe.optionIds.length +
  recipe.interactionIds.length
