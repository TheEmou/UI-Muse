import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { PlatformScope, RecipeKind, RecipeState } from '@/types'

const emptyRecipe: RecipeState = {
  platform: 'all',
  styleIds: [],
  componentIds: [],
  variantIds: [],
  interactionIds: [],
}

const keyOf: Record<RecipeKind, keyof RecipeState> = {
  style: 'styleIds',
  component: 'componentIds',
  variant: 'variantIds',
  interaction: 'interactionIds',
}

export const recipeIds = (recipe: RecipeState, kind: RecipeKind) => recipe[keyOf[kind]] as string[]

interface AppState {
  theme: 'light' | 'dark'
  favorites: string[]
  recentlyViewed: string[]
  recipe: RecipeState
  setTheme: (theme: 'light' | 'dark') => void
  toggleTheme: () => void
  toggleFavorite: (id: string) => void
  clearFavorites: () => void
  pushRecent: (id: string) => void
  setRecipePlatform: (platform: PlatformScope) => void
  toggleRecipeItem: (kind: RecipeKind, id: string) => void
  applyRecipe: (recipe: RecipeState) => void
  hasRecipeItem: (kind: RecipeKind, id: string) => boolean
  clearRecipe: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      favorites: [],
      recentlyViewed: [],
      recipe: emptyRecipe,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [id, ...s.favorites],
        })),
      clearFavorites: () => set({ favorites: [] }),
      pushRecent: (id) =>
        set((s) => ({
          recentlyViewed: [id, ...s.recentlyViewed.filter((r) => r !== id)].slice(0, 8),
        })),
      setRecipePlatform: (platform) => set((s) => ({ recipe: { ...s.recipe, platform } })),
      toggleRecipeItem: (kind, id) =>
        set((s) => {
          const key = keyOf[kind]
          const current = s.recipe[key] as string[]
          const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
          return { recipe: { ...s.recipe, [key]: next } }
        }),
      hasRecipeItem: (kind, id) => (get().recipe[keyOf[kind]] as string[]).includes(id),
      applyRecipe: (recipe) => set({ recipe }),
      clearRecipe: () => set({ recipe: { ...emptyRecipe } }),
    }),
    {
      name: 'ui-muse-store',
      version: 2,
      partialize: (s) => ({
        theme: s.theme,
        favorites: s.favorites,
        recentlyViewed: s.recentlyViewed,
        recipe: s.recipe,
      }),
    },
  ),
)

export const recipeCount = (recipe: RecipeState) =>
  recipe.styleIds.length + recipe.componentIds.length + recipe.variantIds.length + recipe.interactionIds.length
