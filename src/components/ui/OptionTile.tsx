import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import type { PreviewDevice } from '@/components/preview/device'
import { cn } from '@/lib/utils'

interface OptionTileProps {
  selected: boolean
  onSelect: () => void
  disabled?: boolean
  /** 鼠标进入 / 键盘聚焦时上报，用于驱动右侧焦点预览与动效播放 */
  onFocusItem?: () => void
  preview: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  badge?: ReactNode
  size?: 's' | 'm'
  /** 移动端拟真：预览区从横版固定高度换成竖版手机比例 */
  device?: PreviewDevice
  className?: string
  ariaLabel?: string
}

const previewHeight = { s: 'h-16', m: 'h-[92px]' } as const

/** 带预览的选项卡：向导里所有「看图拍板」的选项都复用这一层 */
export function OptionTile({
  selected,
  onSelect,
  disabled = false,
  onFocusItem,
  preview,
  title,
  subtitle,
  badge,
  size = 's',
  device = 'desktop',
  className,
  ariaLabel,
}: OptionTileProps) {
  const mobile = device === 'mobile'

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onSelect}
      onMouseEnter={onFocusItem}
      onFocus={onFocusItem}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-xl border text-left transition active:scale-[0.99]',
        selected
          ? 'border-accent bg-accent-soft/40 ring-1 ring-accent/25'
          : 'border-line bg-surface hover:border-accent/40 hover:shadow-card',
        disabled && 'cursor-not-allowed opacity-45 grayscale hover:border-line hover:shadow-none',
        className,
      )}
    >
      <span
        className={cn(
          'relative block w-full overflow-hidden border-b border-line bg-canvas',
          mobile ? (size === 'm' ? 'aspect-square' : 'aspect-[5/4]') : previewHeight[size],
        )}
      >
        {preview}
        {badge && (
          <span className="pointer-events-none absolute left-1 top-1 rounded bg-canvas/80 px-1 py-0.5 text-[8.5px] font-medium text-ink/60 backdrop-blur-sm">
            {badge}
          </span>
        )}
        {selected && (
          <span className="pointer-events-none absolute right-1 top-1 flex h-4 w-4 animate-pop-in items-center justify-center rounded-full bg-accent text-white">
            <Check size={9} />
          </span>
        )}
      </span>
      <span className="block min-w-0 p-1.5">
        <span className="block truncate text-[11px] font-semibold text-ink">{title}</span>
        {subtitle && <span className="mt-0.5 block truncate text-[9.5px] text-faint">{subtitle}</span>}
      </span>
    </button>
  )
}
