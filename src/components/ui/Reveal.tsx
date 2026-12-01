import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: React.ReactNode
  /** 进入视口的偏移延迟，用来给同一区块里的元素排队 */
  delay?: number
  className?: string
  as?: 'div' | 'section' | 'li'
}

/**
 * 滚动揭示：元素进入视口后淡入上移，只播一次。
 * IntersectionObserver 为主，scroll 兜底（跳转/快速滚动时不会漏播）。
 * 降级：不支持 IntersectionObserver 或 prefers-reduced-motion 时直接显示。
 */
export function Reveal({ children, delay = 0, className, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }

    let ticking = false
    let stopped = false
    const stop = () => {
      stopped = true
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
    const reveal = () => {
      setShown(true)
      stop()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal()
      },
      { threshold: 0.08, rootMargin: '0px 0px -15% 0px' },
    )
    observer.observe(node)

    // 兜底：大跨度跳转时观察器可能整段跳过，用滚动事件补一次判定
    const onScroll = () => {
      if (stopped || ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        if (stopped) return
        const rect = node.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) reveal()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      stopped = true
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const Tag = as as 'div'

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn('reveal', className)}
      data-visible={shown ? 'true' : 'false'}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
