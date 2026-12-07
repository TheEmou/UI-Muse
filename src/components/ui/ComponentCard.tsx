import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import type { UIComponent } from '@/types'
import { ComponentPreview } from '@/components/preview'
import { RecipeToggleDot } from '@/components/ui/RecipeToggle'
import { getStyle } from '@/data/styles'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import { cn } from '@/lib/utils'
import { SHOW_FAVORITES } from '@/lib/uiFlags'

interface ComponentCardProps {
  component: UIComponent
  styleId?: string
  /** 该风格下选定的配色组，缺省用风格自带配色 */
  paletteId?: string | null
  variant?: 'default' | 'compact'
  className?: string
  /** 入场/延时的行内样式，例如错峰动画 delay */
  styleOverride?: React.CSSProperties
}

export function ComponentCard({
  component,
  styleId = 'business',
  paletteId = null,
  variant = 'default',
  className,
  styleOverride,
}: ComponentCardProps) {
  const favorites = useAppStore((s) => s.favorites)
  const toggleFavorite = useAppStore((s) => s.toggleFavorite)
  const isFavorite = favorites.includes(component.id)
  const style = getStyle(styleId, paletteId)
  const compact = variant === 'compact'
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)
  const primaryName = lang === 'zh' ? component.nameCn : component.name
  const secondaryName = lang === 'zh' ? component.name : component.nameCn

  return (
    <article
      style={styleOverride}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300',
        'hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lift active:scale-[0.995]',
        className,
      )}
    >
      <Link
        to={`/component/${component.id}`}
        aria-label={t('ui.viewComponent', { name: component.name, cn: component.nameCn })}
        className="flex flex-1 flex-col"
      >
        <div className={cn('relative overflow-hidden border-b border-line', compact ? 'aspect-[16/10]' : 'aspect-[4/3]')}>
          <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <ComponentPreview id={component.id} styleId={styleId} paletteId={paletteId} scale={compact ? 1 : 1.1} />
          </div>
          <span className="absolute left-2 top-2 rounded-md bg-canvas/70 px-1.5 py-0.5 text-[10px] font-medium text-ink/70">
            {pickName(lang, style)}
          </span>
        </div>

        <div className={cn('flex flex-1 flex-col', compact ? 'gap-1.5 p-3' : 'gap-2 p-3.5')}>
          <div className="min-w-0">
            <span className="block truncate text-[13px] font-semibold tracking-tight text-ink">{primaryName}</span>
            <span className="mt-0.5 block truncate text-[10.5px] text-muted">{secondaryName}</span>
          </div>
          {!compact && (
            <p className="line-clamp-2 text-[11.5px] leading-5 text-faint">
              {lang === 'en' ? component.description : component.aliases.join(' · ')}
            </p>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-1 pt-0.5">
            {component.platforms.map((platform) => (
              <span key={platform} className="rounded border border-line px-1 py-0.5 text-[9.5px] font-medium text-faint">
                {labels.platform[platform]}
              </span>
            ))}
          </div>
        </div>
      </Link>
      {SHOW_FAVORITES && (
        <button
          type="button"
          aria-label={
            isFavorite ? t('ui.favoriteOff', { name: component.name }) : t('ui.favoriteOn', { name: component.name })
          }
          onClick={() => toggleFavorite(component.id)}
          className={cn(
            'absolute right-2 top-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line/80 bg-canvas/80 backdrop-blur-sm transition sm:h-8 sm:w-8',
            isFavorite ? 'text-accent' : 'text-muted hover:text-ink',
          )}
        >
          <Heart
            key={String(isFavorite)}
            size={12}
            fill={isFavorite ? 'currentColor' : 'none'}
            className={isFavorite ? 'animate-pop-in' : undefined}
          />
        </button>
      )}
      <div className="absolute bottom-2 right-2 z-10">
        <RecipeToggleDot kind="component" id={component.id} />
      </div>
    </article>
  )
}
