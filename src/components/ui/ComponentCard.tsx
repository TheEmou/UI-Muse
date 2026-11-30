import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import type { UIComponent } from '@/types'
import { ComponentPreview } from '@/components/preview'
import { RecipeToggleDot } from '@/components/ui/RecipeToggle'
import { getStyle } from '@/data/styles'
import { platformLabels } from '@/data/categories'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/lib/utils'

interface ComponentCardProps {
  component: UIComponent
  styleId?: string
  variant?: 'default' | 'compact'
}

export function ComponentCard({ component, styleId = 'business', variant = 'default' }: ComponentCardProps) {
  const favorites = useAppStore((s) => s.favorites)
  const toggleFavorite = useAppStore((s) => s.toggleFavorite)
  const isFavorite = favorites.includes(component.id)
  const style = getStyle(styleId)
  const compact = variant === 'compact'

  return (
    <Link
      to={`/component/${component.id}`}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300',
        'hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift',
      )}
    >
      <div className={cn('relative overflow-hidden border-b border-line', compact ? 'aspect-[16/10]' : 'aspect-[4/3]')}>
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <ComponentPreview id={component.id} styleId={styleId} scale={compact ? 1 : 1.1} />
        </div>
        <span className="absolute left-2 top-2 rounded-md bg-canvas/70 px-1.5 py-0.5 text-[10px] font-medium text-ink/70 backdrop-blur-sm">
          {style.name}
        </span>
        <button
          type="button"
          aria-label={isFavorite ? '取消收藏' : '收藏组件'}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            toggleFavorite(component.id)
          }}
          className={cn(
            'absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-line/80 bg-canvas/80 backdrop-blur-sm transition',
            isFavorite ? 'text-accent' : 'text-muted hover:text-ink',
          )}
        >
          <Heart size={12} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
        <div className="absolute bottom-2 right-2">
          <RecipeToggleDot kind="component" id={component.id} />
        </div>
      </div>

      <div className={cn('flex flex-1 flex-col', compact ? 'gap-1.5 p-3' : 'gap-2 p-3.5')}>
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate font-mono text-[13px] font-semibold tracking-tight text-ink">
            {component.name}
          </span>
          <span className="shrink-0 text-[11px] text-muted">{component.nameCn}</span>
        </div>
        {!compact && (
          <p className="line-clamp-2 text-[11.5px] leading-5 text-faint">{component.aliases.join(' · ')}</p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-1 pt-0.5">
          {component.platforms.map((platform) => (
            <span
              key={platform}
              className="rounded border border-line px-1 py-0.5 text-[9.5px] font-medium text-faint"
            >
              {platformLabels[platform]}
            </span>
          ))}
          <span className="ml-auto text-[9.5px] text-faint">{component.variants.length} 风格</span>
        </div>
      </div>
    </Link>
  )
}
