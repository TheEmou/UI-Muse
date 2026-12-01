import type { CSSProperties, ReactNode } from 'react'
import type { DesignStyle } from '@/types'
import { getStyleCssVariables } from '@/lib/styleCode'
import { useFitScale } from '@/lib/useFitScale'

interface PreviewFrameProps {
  style: DesignStyle
  children: ReactNode
  scale?: number
  /** 按容器可用空间自动缩放，fit 为 true 时忽略 scale */
  fit?: boolean
  /** tight 用于缩略图，减少画布内边距 */
  padding?: 'normal' | 'tight'
  className?: string
}

/** 预览画布：令牌直接映射为内联 CSS 变量，避免数据与样式表两套色值漂移。 */
export function PreviewFrame({ style, children, scale = 1, fit = false, padding = 'normal', className = '' }: PreviewFrameProps) {
  const tokenStyles = getStyleCssVariables(style.tokens) as CSSProperties
  const fitScale = useFitScale(fit)
  const applied = fit ? fitScale.scale : scale

  return (
    <div className={`pv h-full w-full ${className}`} data-style={style.id} style={tokenStyles}>
      <div
        ref={fitScale.stageRef}
        className={padding === 'tight' ? 'pv-stage pv-stage--tight' : 'pv-stage'}
        style={{ background: style.stage }}
      >
        <div
          ref={fitScale.contentRef}
          style={{
            flex: 'none',
            transform: applied === 1 ? undefined : `scale(${applied})`,
            transformOrigin: 'center',
          }}
        >
          <div className="pv-fade flex items-center justify-center">{children}</div>
        </div>
      </div>
    </div>
  )
}
