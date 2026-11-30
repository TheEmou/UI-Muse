import type { CSSProperties, ReactNode } from 'react'
import type { DesignStyle } from '@/types'
import { getStyleCssVariables } from '@/lib/styleCode'

interface PreviewFrameProps {
  style: DesignStyle
  children: ReactNode
  scale?: number
  className?: string
}

/** 预览画布：令牌直接映射为内联 CSS 变量，避免数据与样式表两套色值漂移。 */
export function PreviewFrame({ style, children, scale = 1, className = '' }: PreviewFrameProps) {
  const tokenStyles = getStyleCssVariables(style.tokens) as CSSProperties

  return (
    <div className={`pv h-full w-full ${className}`} data-style={style.id} style={tokenStyles}>
      <div className="pv-stage" style={{ background: style.stage }}>
        <div style={scale === 1 ? undefined : { transform: `scale(${scale})` }}>
          <div className="pv-fade flex items-center justify-center">{children}</div>
        </div>
      </div>
    </div>
  )
}
