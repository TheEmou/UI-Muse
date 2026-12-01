import { useLayoutEffect, useRef, useState } from 'react'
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

  const btnRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })

  // 三段等宽也不必假设：直接量当前选项的位置，滑块跟着滑动
  useLayoutEffect(() => {
    const measure = () => {
      const index = options.findIndex((option) => option.id === value)
      const el = btnRefs.current[index]
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, size, t])

  return (
    <div
      className={cn('relative inline-flex items-center rounded-xl border border-line bg-surface p-0.5', className)}
      role="group"
      aria-label={t('ui.chooseScope')}
    >
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute bottom-0.5 top-0.5 rounded-lg bg-accent shadow-[0_4px_12px_-6px_rgba(106,91,255,.9)]',
          'transition-[left,width,opacity] duration-200 ease-[cubic-bezier(.22,1,.36,1)]',
          indicator.width ? 'opacity-100' : 'opacity-0',
        )}
        style={{ left: indicator.left, width: indicator.width }}
      />
      {options.map((option, index) => (
        <button
          key={option.id}
          ref={(node) => {
            btnRefs.current[index] = node
          }}
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            'relative z-10 min-h-11 rounded-lg font-medium transition-colors sm:min-h-0',
            size === 'sm' ? 'px-2 py-1 text-[11px]' : 'px-3 py-1.5 text-[12px]',
            value === option.id ? 'text-white' : 'text-muted hover:text-ink',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
