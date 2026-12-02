import { Check, Plus } from 'lucide-react'
import type { RecipeKind } from '@/types'
import { recipeIds, useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

interface RecipeToggleProps {
  kind: RecipeKind
  id: string
  className?: string
  compact?: boolean
}

/** 把任意对象加入「配方」的开关按钮 */
export function RecipeToggle({ kind, id, className, compact = false }: RecipeToggleProps) {
  const recipe = useAppStore((s) => s.recipe)
  const toggleRecipeItem = useAppStore((s) => s.toggleRecipeItem)
  const { t } = useI18n()
  const active = recipeIds(recipe, kind).includes(id)

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        toggleRecipeItem(kind, id)
      }}
      aria-pressed={active}
      aria-label={active ? t('ui.removeRecipe') : t('ui.addRecipe')}
      title={active ? t('ui.addedRecipeTitle') : t('ui.addRecipeTitle')}
      className={cn(
        'inline-flex items-center justify-center gap-1 rounded-lg border text-[11px] font-medium transition',
        compact ? 'h-8 w-8 p-0' : 'px-2 py-1',
        active
          ? 'border-accent/50 bg-accent-soft text-accent'
          : 'border-line bg-surface text-muted hover:border-accent/40 hover:text-accent',
        className,
      )}
    >
      {active ? <Check key="on" size={11} className="animate-pop-in" /> : <Plus key="off" size={11} />}
      {compact ? null : active ? t('ui.inRecipe') : t('ui.addRecipe')}
    </button>
  )
}

/** 卡片右上角的圆形快捷加入按钮 */
export function RecipeToggleDot({ kind, id }: { kind: RecipeKind; id: string }) {
  const recipe = useAppStore((s) => s.recipe)
  const toggleRecipeItem = useAppStore((s) => s.toggleRecipeItem)
  const { t } = useI18n()
  const active = recipeIds(recipe, kind).includes(id)

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        toggleRecipeItem(kind, id)
      }}
      aria-pressed={active}
      aria-label={active ? t('ui.removeRecipe') : t('ui.addRecipe')}
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition sm:h-7 sm:w-7',
        active
          ? 'border-accent/50 bg-accent text-white'
          : 'border-line/80 bg-canvas/80 text-muted hover:text-accent',
      )}
    >
      {active ? <Check key="on" size={12} className="animate-pop-in" /> : <Plus key="off" size={12} />}
    </button>
  )
}
