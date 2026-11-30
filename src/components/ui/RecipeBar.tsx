import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Layers, X } from 'lucide-react'
import { recipeCount, useAppStore } from '@/store/useAppStore'

/** 底部悬浮的配方栏：任意页面选择后出现 */
export function RecipeBar() {
  const recipe = useAppStore((s) => s.recipe)
  const clearRecipe = useAppStore((s) => s.clearRecipe)
  const location = useLocation()
  const count = recipeCount(recipe)

  if (count === 0 || location.pathname === '/recipe') return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="pointer-events-auto flex max-w-full items-center gap-2 rounded-full border border-line bg-surface/95 py-2 pl-3 pr-2 shadow-lift backdrop-blur-xl">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white">
          <Layers size={13} />
        </span>
        <span className="text-[12px] font-medium text-ink">
          配方 <span className="font-mono text-accent">{count}</span> 项
        </span>
        <span className="hidden text-[11px] text-faint sm:inline">风格 · 组件 · 变体 · 交互</span>
        <Link
          to="/recipe"
          className="ml-1 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-[12px] font-semibold text-white transition hover:opacity-90"
        >
          生成提示词 <ArrowRight size={12} />
        </Link>
        <button
          onClick={clearRecipe}
          aria-label="清空配方"
          className="flex h-7 w-7 items-center justify-center rounded-full text-faint transition hover:text-ink"
        >
          <X size={13} />
        </button>
      </div>
    </div>
  )
}
