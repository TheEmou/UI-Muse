import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

const DURATION = 260

/**
 * 高度可动画的折叠容器：展开用 grid-rows 0fr → 1fr 过渡，
 * 关闭时先播完收起动画再卸载子树，避免长列表里的预览一次全挂上。
 */
export function Collapse({
  open,
  children,
  className,
  innerClassName,
}: {
  open: boolean
  children: ReactNode
  className?: string
  innerClassName?: string
}) {
  const [mounted, setMounted] = useState(open)
  const [shown, setShown] = useState(open)
  const ref = useRef<HTMLDivElement>(null)

  // 收起时用 inert 挡住焦点，避免 Tab 跑到 0 高度的内容里
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (open) el.removeAttribute('inert')
    else el.setAttribute('inert', '')
  }, [open, mounted])

  useEffect(() => {
    if (open) {
      setMounted(true)
      // 先以收起态挂载一帧，再切到展开态，过渡才会生效
      const frame = requestAnimationFrame(() => setShown(true))
      return () => cancelAnimationFrame(frame)
    }
    setShown(false)
    const timer = window.setTimeout(() => setMounted(false), DURATION)
    return () => window.clearTimeout(timer)
  }, [open])

  if (!mounted) return null

  return (
    <div
      ref={ref}
      aria-hidden={!open}
      className={cn(
        'grid transition-[grid-template-rows,opacity] duration-[260ms] ease-[cubic-bezier(.22,1,.36,1)]',
        shown ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        className,
      )}
    >
      <div className={cn('overflow-hidden', innerClassName)}>{children}</div>
    </div>
  )
}
