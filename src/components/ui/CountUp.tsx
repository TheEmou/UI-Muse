import { useCountUp } from '@/lib/useCountUp'

type CountUpProps = {
  to: number
  duration?: number
  className?: string
}

/** 数字滚动展示，落点和 prefers-reduced-motion 由 useCountUp 处理 */
export function CountUp({ to, duration = 900, className }: CountUpProps) {
  const value = useCountUp(to, duration)
  return <span className={className}>{value}</span>
}
