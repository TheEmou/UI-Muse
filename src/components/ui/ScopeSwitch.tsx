import type { PlatformScope } from '@/types'
import { cn } from '@/lib/utils'

const options: { id: PlatformScope; label: string; hint: string }[] = [
  { id: 'all', label: '全部端', hint: 'Web + App' },
  { id: 'web', label: 'Web 端', hint: '桌面 / 平板' },
  { id: 'app', label: 'App 端', hint: 'iOS / Android' },
]

/** 端切换：Web 与移动端的组件、交互逻辑并不相同，先选端再选内容 */
export function ScopeSwitch({
  value,
  onChange,
  className,
  size = 'md',
}: {
  value: PlatformScope
  onChange: (value: PlatformScope) => void
  className?: string
  size?: 'sm' | 'md'
}) {
  return (
    <div
      className={cn('inline-flex items-center gap-0.5 rounded-xl border border-line bg-surface p-0.5', className)}
      role="tablist"
      aria-label="选择端"
    >
      {options.map((option) => (
        <button
          key={option.id}
          role="tab"
          aria-selected={value === option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            'rounded-lg font-medium transition',
            size === 'sm' ? 'px-2 py-1 text-[11px]' : 'px-3 py-1.5 text-[12px]',
            value === option.id
              ? 'bg-accent text-white shadow-[0_4px_12px_-6px_rgba(106,91,255,.9)]'
              : 'text-muted hover:text-ink',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
