import { useEffect, useRef, useState } from 'react'

/**
 * 元素接近视口时才返回 true，用于延迟挂载较重的预览子树。
 * 一旦进入过视口就不再回退，避免滚动来回时反复卸载重建。
 */
export function useInView<T extends HTMLElement>(rootMargin = '120px') {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    // 极端环境下没有 IntersectionObserver 时直接挂载，保证内容可见
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { rootMargin },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin])

  return { ref, inView }
}
