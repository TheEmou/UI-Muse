import type { ReactNode } from 'react'
import { getStyle } from '@/data/styles'
import { PreviewFrame } from './PreviewFrame'
import { generalPreviews } from './general'
import { dataPreviews } from './data'
import { feedbackPreviews } from './feedback'
import { mobilePreviews } from './mobile'
import { variantPreviews } from './variants'
import { interactionPreviews } from './interactions'

const componentRegistry: Record<string, () => JSX.Element> = {
  ...generalPreviews,
  ...dataPreviews,
  ...feedbackPreviews,
  ...mobilePreviews,
}

const fallback = (): ReactNode => <div className="pv-panel px-4 py-3 text-[11px] pv-muted">预览待补充</div>

interface PreviewProps {
  id: string
  styleId?: string
  scale?: number
  className?: string
}

/** 按（组件, 风格）渲染静态示意画布 */
export function ComponentPreview({ id, styleId = 'business', scale = 1, className }: PreviewProps) {
  const render = componentRegistry[id]
  return (
    <PreviewFrame style={getStyle(styleId)} scale={scale} className={className}>
      {render ? render() : fallback()}
    </PreviewFrame>
  )
}

/** 形态变体示意（部分自带循环动效） */
export function VariantPreview({ id, styleId = 'business', scale = 1, className }: PreviewProps) {
  const render = variantPreviews[id]
  return (
    <PreviewFrame style={getStyle(styleId)} scale={scale} className={className}>
      {render ? render() : fallback()}
    </PreviewFrame>
  )
}

/** 交互模式演示（循环动效） */
export function InteractionPreview({ id, styleId = 'business', scale = 1, className }: PreviewProps) {
  const render = interactionPreviews[id]
  return (
    <PreviewFrame style={getStyle(styleId)} scale={scale} className={className}>
      {render ? render() : fallback()}
    </PreviewFrame>
  )
}

export { PreviewFrame }
