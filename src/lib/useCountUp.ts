import { useEffect, useRef, useState } from 'react'

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * 数字滚动：挂载后从 0 数到目标值。
 * 降级：prefers-reduced-motion 或非浏览器环境下直接落到终值。
 */
export function useCountUp(target: number, duration = 900) {
  const [value, setValue] = useState(target)
  const frame = useRef<number | null>(null)

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof requestAnimationFrame === 'undefined') {
      setValue(target)
      return
    }

    const start = performance.now()
    setValue(0)
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      setValue(Math.round(target * easeOutCubic(progress)))
      if (progress < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)

    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [target, duration])

  return value
}
