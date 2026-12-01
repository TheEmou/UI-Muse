import { useEffect, useState } from 'react'

/**
 * 进出场用的挂载状态：打开时先挂载再翻到 visible，关闭时先翻回 false、
 * 等动画播完再卸载。配合 CSS 过渡即可，不需要动画库。
 */
export function usePresence(open: boolean, duration = 260) {
  const [mounted, setMounted] = useState(open)
  const [visible, setVisible] = useState(open)

  useEffect(() => {
    if (open) {
      setMounted(true)
      // 先以初始态挂载一帧，再切到显示态，过渡才会生效
      const frame = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(frame)
    }
    setVisible(false)
    const timer = window.setTimeout(() => setMounted(false), duration)
    return () => window.clearTimeout(timer)
  }, [open, duration])

  return { mounted, visible }
}
