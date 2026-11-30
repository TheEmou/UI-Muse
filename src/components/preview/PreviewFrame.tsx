import type { ReactNode } from 'react'
import type { DesignStyle } from '@/types'

interface PreviewFrameProps {
  style: DesignStyle
  children: ReactNode
  scale?: number
  className?: string
}

/** 预览画布：注入风格 id，由 index.css 中的变量切换皮肤 */
export function PreviewFrame({ style, children, scale = 1, className = '' }: PreviewFrameProps) {
  return (
    <div className={`pv h-full w-full ${className}`} data-style={style.id}>
      <div className="pv-stage" style={{ background: style.stage }}>
        <div style={scale === 1 ? undefined : { transform: `scale(${scale})` }}>
          <div className="pv-fade flex items-center justify-center">{children}</div>
        </div>
      </div>
    </div>
  )
}
