import type { PlatformScope } from '@/types'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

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
  const { t } = useI18n()
  const options: { id: PlatformScope; label: string }[] = [
    { id: 'all', label: t('ui.scopeAll') },
    { id: 'web', label: t('ui.scopeWeb') },
    { id: 'app', label: t('ui.scopeApp') },
  ]

  return (
    <div
      className={cn('inline-flex items-center gap-0.5 rounded-xl border border-line bg-surface p-0.5', className)}
      role="group"
      aria-label={t('ui.chooseScope')}
    >
      {options.map((option) => (
        <button
          key={option.id}
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            'min-h-11 rounded-lg font-medium transition sm:min-h-0',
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
