import { Check, ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface SelectMenuOption {
  value: string
  label: string
  /** 菜单里展示的色板，第一枚同时用作触发器上的色点 */
  swatches?: string[]
}

interface SelectMenuProps {
  value: string
  options: SelectMenuOption[]
  onChange: (value: string) => void
  ariaLabel: string
  align?: 'left' | 'right'
  leadingIcon?: ReactNode
  title?: string
  className?: string
  triggerClassName?: string
  menuClassName?: string
}

/**
 * 轻量单选菜单：比原生 select 更好控制触发器、色板和菜单层级。
 * 键盘支持 ↑ ↓ Home End Enter Space Escape，点击外部收起。
 */
export function SelectMenu({
  value,
  options,
  onChange,
  ariaLabel,
  align = 'left',
  leadingIcon,
  title,
  className,
  triggerClassName,
  menuClassName,
}: SelectMenuProps) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([])
  const activeRef = useRef(0)
  const id = useId()
  const listId = `select-menu-${id}`
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  )
  const current = options[selectedIndex] ?? options[0]
  const hasSwatches = options.some((option) => Boolean(option.swatches?.length))

  const setActiveIndex = (index: number) => {
    activeRef.current = index
    setActive(index)
  }

  const openMenu = () => {
    setActiveIndex(selectedIndex)
    setOpen(true)
  }

  const closeMenu = (restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true })
  }

  const select = (next: string) => {
    onChange(next)
    closeMenu()
  }

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  useEffect(() => {
    if (!open) return
    // 打开后把焦点交给当前项，方向键和读屏都能接上
    const frame = requestAnimationFrame(() => {
      optionRefs.current[activeRef.current]?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [open])

  const onListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeMenu()
      return
    }
    if (event.key === 'Tab') {
      event.preventDefault()
      closeMenu()
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      const next = (active + step + options.length) % options.length
      setActiveIndex(next)
      optionRefs.current[next]?.focus({ preventScroll: true })
      return
    }
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      const next = event.key === 'Home' ? 0 : options.length - 1
      setActiveIndex(next)
      optionRefs.current[next]?.focus({ preventScroll: true })
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      const option = options[active]
      if (option) select(option.value)
    }
  }

  return (
    <div ref={rootRef} className={cn('relative inline-flex shrink-0', className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? closeMenu(false) : openMenu())}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            openMenu()
          } else if (event.key === 'Escape' && open) {
            event.preventDefault()
            closeMenu(false)
          }
        }}
        aria-label={current?.label ? `${ariaLabel}：${current.label}` : ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        title={title}
        className={cn(
          'group flex h-8 max-w-[172px] items-center gap-1.5 rounded-lg border border-line bg-surface px-2 text-[11.5px] font-medium text-ink shadow-[0_1px_1px_rgb(16_24_40/0.03)] transition',
          'hover:border-faint/30 hover:bg-elevated focus-visible:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/15',
          open && 'border-accent/50 bg-elevated',
          triggerClassName,
        )}
      >
        {current?.swatches?.[0] ? (
          <span
            aria-hidden
            className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/10"
            style={{ background: current.swatches[0] }}
          />
        ) : (
          leadingIcon && <span className="shrink-0 text-faint">{leadingIcon}</span>
        )}
        <span className="min-w-0 flex-1 truncate text-left">{current?.label ?? value}</span>
        <ChevronDown
          size={12}
          className={cn(
            'shrink-0 text-faint transition-transform duration-200',
            open && 'rotate-180 text-accent',
          )}
        />
      </button>

      {open && (
        <div
          id={listId}
          role="listbox"
          aria-label={ariaLabel}
          onKeyDown={onListKeyDown}
          className={cn(
            'absolute top-[calc(100%+6px)] z-50 max-h-72 w-52 origin-top animate-search-in overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-lift [scrollbar-width:thin]',
            align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left',
            menuClassName,
          )}
        >
          {options.map((option, index) => {
            const selected = option.value === value
            return (
              <button
                key={option.value}
                ref={(node) => {
                  optionRefs.current[index] = node
                }}
                type="button"
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                title={option.label}
                onMouseEnter={() => {
                  if (activeRef.current === index) return
                  setActiveIndex(index)
                  optionRefs.current[index]?.focus({ preventScroll: true })
                }}
                onClick={() => select(option.value)}
                className={cn(
                  'flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-[12px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/25',
                  selected
                    ? 'bg-accent-soft font-medium text-accent'
                    : active === index
                      ? 'bg-elevated text-ink'
                      : 'text-ink hover:bg-elevated',
                )}
              >
                {hasSwatches &&
                  (option.swatches?.length ? (
                    <span
                      aria-hidden
                      className="flex h-4 w-6 shrink-0 overflow-hidden rounded-[5px] border border-black/10"
                    >
                      {option.swatches.slice(0, 3).map((color, colorIndex) => (
                        <span
                          key={`${option.value}-${colorIndex}`}
                          className="h-full flex-1"
                          style={{ background: color }}
                        />
                      ))}
                    </span>
                  ) : (
                    <span className="h-4 w-6 shrink-0" />
                  ))}
                <span className="min-w-0 flex-1 truncate">{option.label}</span>
                {selected && <Check size={13} className="shrink-0 text-accent" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
