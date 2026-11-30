import { Check, Plus } from 'lucide-react'
import type { RecipeKind } from '@/types'
import { recipeIds, useAppStore } from '@/store/useAppStore'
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
      aria-label={active ? '从配方中移除' : '加入配方'}
      title={active ? '已加入配方' : '加入配方（可一键生成提示词）'}
      className={cn(
        'inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition',
        active
          ? 'border-accent/50 bg-accent-soft text-accent'
          : 'border-line bg-surface text-muted hover:border-accent/40 hover:text-accent',
        className,
      )}
    >
      {active ? <Check size={11} /> : <Plus size={11} />}
      {compact ? null : active ? '已加入' : '加入配方'}
    </button>
  )
}

/** 卡片右上角的圆形快捷加入按钮 */
export function RecipeToggleDot({ kind, id }: { kind: RecipeKind; id: string }) {
  const recipe = useAppStore((s) => s.recipe)
  const toggleRecipeItem = useAppStore((s) => s.toggleRecipeItem)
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
      aria-label={active ? '从配方中移除' : '加入配方'}
      className={cn(
        'flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition sm:h-7 sm:w-7',
        active
          ? 'border-accent/50 bg-accent text-white'
          : 'border-line/80 bg-canvas/80 text-muted hover:text-accent',
      )}
    >
      {active ? <Check size={12} /> : <Plus size={12} />}
    </button>
  )
}
