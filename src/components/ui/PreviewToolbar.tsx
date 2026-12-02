import type { ReactNode } from 'react'
import { ChevronDown, Palette } from 'lucide-react'
import type { PlatformScope } from '@/types'
import { designStyles } from '@/data/styles'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { pickName } from '@/i18n/labels'
import { cn } from '@/lib/utils'
import { ScopeSwitch } from './ScopeSwitch'

interface PreviewToolbarProps {
  scope?: PlatformScope
  onScopeChange?: (scope: PlatformScope) => void
  /** 页面自己的筛选 / 分组胶囊 */
  children?: ReactNode
  /** 右侧计数或排序等次要操作 */
  trailing?: ReactNode
  showStyle?: boolean
  className?: string
}

/**
 * 预览页统一吸顶控制条：端、预览风格、页面分组筛选放在同一位置。
 * 风格页与配方等非预览页面不使用。
 */
export function PreviewToolbar({
  scope,
  onScopeChange,
  children,
  trailing,
  showStyle = true,
  className,
}: PreviewToolbarProps) {
  const { t, lang } = useI18n()
  const previewStyleId = useAppStore((s) => s.previewStyleId)
  const setPreviewStyle = useAppStore((s) => s.setPreviewStyle)
  const currentStyle =
    designStyles.find((style) => style.id === previewStyleId) ?? designStyles[0]

  return (
    <div
      className={cn(
        'sticky top-[113px] z-30 xl:top-16 -mx-4 mt-6 border-y border-line bg-canvas/90 px-4 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8',
        className,
      )}
    >
      <div className="flex flex-col gap-2 py-2.5 lg:flex-row lg:items-center lg:gap-x-3">
        <div className={cn('flex flex-wrap items-center gap-2', !children && 'lg:flex-1')}>
          {scope && onScopeChange && (
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-faint md:inline">
                {t('ui.chooseScope')}
              </span>
              <ScopeSwitch value={scope} onChange={onScopeChange} size="sm" />
            </div>
          )}

          {showStyle && (
            <>
              <span className="hidden h-4 w-px bg-line sm:block" />
              <div className="flex shrink-0 items-center gap-1.5">
                <Palette size={12} className="text-faint" />
                <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-faint lg:inline">
                  {t('browse.previewStyle')}
                </span>
                <span
                  className="relative flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface pl-2 pr-1"
                  title={t('browse.previewStyleHint')}
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/10"
                    style={{ background: currentStyle.colorPalette.primary }}
                  />
                  <select
                    value={currentStyle.id}
                    onChange={(event) => setPreviewStyle(event.target.value)}
                    aria-label={t('browse.previewStyle')}
                    className="h-8 max-w-[124px] appearance-none bg-transparent pl-1 pr-5 text-[11.5px] font-medium text-ink outline-none"
                  >
                    {designStyles.map((style) => (
                      <option key={style.id} value={style.id}>
                        {pickName(lang, style)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={12} className="pointer-events-none absolute right-1.5 text-faint" />
                </span>
              </div>
            </>
          )}

          {!children && trailing && (
            <div className="ml-auto flex shrink-0 items-center gap-2">{trailing}</div>
          )}
        </div>

        {children && (
          <div className="flex min-w-0 items-center gap-2 lg:flex-1">
            <span className="hidden h-4 w-px shrink-0 bg-line lg:block" />
            <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>*]:shrink-0 lg:flex-wrap lg:overflow-visible">
              {children}
            </div>
            {trailing && <div className="ml-auto flex shrink-0 items-center gap-2">{trailing}</div>}
          </div>
        )}
      </div>
    </div>
  )
}
