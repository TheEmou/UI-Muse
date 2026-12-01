import { useCallback, useLayoutEffect, useRef, useState } from 'react'

const round = (value: number) => Number(value.toFixed(3))

/**
 * 按容器可用空间把固定尺寸的预览缩放到刚好放下（contain）。
 * 预览都是固定像素宽高（196–256px），靠手写 scale 很难适配不同卡片尺寸。
 */
export function useFitScale(enabled: boolean, min = 0.2, max = 1) {
  const stageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(max)

  const measure = useCallback(() => {
    if (!enabled) return
    const stage = stageRef.current
    const content = contentRef.current
    if (!stage || !content) return

    const computed = getComputedStyle(stage)
    const availableWidth = stage.clientWidth - parseFloat(computed.paddingLeft) - parseFloat(computed.paddingRight)
    const availableHeight = stage.clientHeight - parseFloat(computed.paddingTop) - parseFloat(computed.paddingBottom)
    // scrollWidth/scrollHeight 不受 transform 影响，可以直接当作固有尺寸
    const contentWidth = content.scrollWidth
    const contentHeight = content.scrollHeight
    if (availableWidth <= 0 || availableHeight <= 0 || contentWidth <= 0 || contentHeight <= 0) return

    const next = Math.min(max, Math.max(min, Math.min(availableWidth / contentWidth, availableHeight / contentHeight)))
    setScale((prev) => (Math.abs(prev - next) < 0.005 ? prev : round(next)))
  }, [enabled, max, min])

  useLayoutEffect(() => {
    if (!enabled) return
    measure()

    const stage = stageRef.current
    const content = contentRef.current
    if (!stage) return

    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    if (content) observer.observe(content)
    // 首帧字体与图标还没稳定时再补一次测量
    const frame = requestAnimationFrame(measure)
    window.addEventListener('resize', measure)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', measure)
      observer.disconnect()
    }
  }, [enabled, measure])

  return { stageRef, contentRef, scale }
}
