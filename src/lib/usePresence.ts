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
      // 双 rAF：确保「初始态」这一帧真的画出去，下一帧再切显示态，过渡才会生效
      // （单 rAF 时 React 的调度可能和它同批提交，元素一挂载就是终态，动画直接丢失）
      let inner = 0
      const frame = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setVisible(true))
      })
      return () => {
        cancelAnimationFrame(frame)
        cancelAnimationFrame(inner)
      }
    }
    setVisible(false)
    const timer = window.setTimeout(() => setMounted(false), duration)
    return () => window.clearTimeout(timer)
  }, [open, duration])

  return { mounted, visible }
}
