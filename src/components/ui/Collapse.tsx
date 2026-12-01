import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

const DURATION = 260
const EASING = 'cubic-bezier(.22,1,.36,1)'

/**
 * 高度可折叠容器。
 * 高度用 Web Animations API 播（0 ↔ 实测高度），不依赖 CSS transition 对
 * grid-template-rows 的插值，也不依赖 React 提交与 rAF 的先后顺序；
 * 收起播完再卸载子树，避免长列表里的预览一次全挂上。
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
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      setMounted(true)
      return
    }
    const timer = window.setTimeout(() => setMounted(false), DURATION)
    return () => window.clearTimeout(timer)
  }, [open])

  // 收起时用 inert 挡住焦点，避免 Tab 跑到 0 高度的内容里
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    if (open) el.removeAttribute('inert')
    else el.setAttribute('inert', '')
  }, [open, mounted])

  useEffect(() => {
    const el = boxRef.current
    if (!el || !mounted) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof el.animate !== 'function') {
      el.style.height = open ? 'auto' : '0px'
      el.style.opacity = open ? '1' : '0'
      return
    }

    const height = el.scrollHeight
    const frames = open
      ? [{ height: '0px', opacity: 0 }, { height: `${height}px`, opacity: 1 }]
      : [{ height: `${height}px`, opacity: 1 }, { height: '0px', opacity: 0 }]
    const animation = el.animate(frames, { duration: DURATION, easing: EASING, fill: 'both' })

    if (open) {
      // 播完交回内容高度：之后内部再长高不会被裁掉
      animation.onfinish = () => {
        el.style.height = 'auto'
        el.style.opacity = '1'
        animation.cancel()
      }
    }
    return () => animation.cancel()
  }, [open, mounted])

  if (!mounted) return null

  return (
    <div className={className} aria-hidden={!open}>
      <div ref={boxRef} className={cn('overflow-hidden', innerClassName)}>
        {children}
      </div>
    </div>
  )
}
