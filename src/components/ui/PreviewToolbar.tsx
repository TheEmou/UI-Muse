import type { ReactNode } from 'react'
import { Palette } from 'lucide-react'
import type { PlatformScope } from '@/types'
import { designStyles } from '@/data/styles'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { pickName } from '@/i18n/labels'
import { cn } from '@/lib/utils'
import { ScopeSwitch } from './ScopeSwitch'
import { SelectMenu } from './SelectMenu'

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
              <div className="flex min-w-0 shrink-0 items-center gap-1.5">
                <Palette size={12} className="text-faint" />
                <span className="hidden text-[10px] font-semibold uppercase tracking-wider text-faint lg:inline">
                  {t('browse.previewStyle')}
                </span>
                <SelectMenu
                  value={currentStyle.id}
                  onChange={setPreviewStyle}
                  ariaLabel={t('browse.previewStyle')}
                  title={t('browse.previewStyleHint')}
                  align="right"
                  triggerClassName="max-w-[176px]"
                  menuClassName="!w-[224px]"
                  options={designStyles.map((style) => ({
                    value: style.id,
                    label: pickName(lang, style),
                    swatches: [
                      style.colorPalette.primary,
                      style.colorPalette.text,
                      style.colorPalette.background,
                    ],
                  }))}
                />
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
