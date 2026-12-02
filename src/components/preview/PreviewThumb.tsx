import { ComponentPreview, InteractionPreview, OptionPreview, PatternPreview, StylePageFrame, VariantPreview } from './index'
import type { PreviewDevice } from './device'
import { usePaletteId } from './palette'
import { useInView } from '@/lib/useInView'
import { cn } from '@/lib/utils'

export type PreviewThumbKind = 'component' | 'pattern' | 'variant' | 'option' | 'interaction' | 'style'

interface PreviewThumbProps {
  kind: PreviewThumbKind
  id: string
  styleId?: string
  /** 该风格下选定的配色组 */
  paletteId?: string | null
  /** 交互类缩略默认冻结首帧，只有当前焦点项才播放 */
  playing?: boolean
  /** mobile 时整块预览装进手机框，跟随用户选择的端 */
  device?: PreviewDevice
  className?: string
}

/**
 * 统一的预览缩略：进入视口才挂载真实预览，尺寸由容器决定（fit 自动缩放）。
 * 只承担视觉示意，语义由外层卡片负责，因此整体 aria-hidden。
 */
export function PreviewThumb({
  kind,
  id,
  styleId = 'business',
  paletteId: paletteProp,
  playing = false,
  device = 'desktop',
  className,
}: PreviewThumbProps) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const contextPalette = usePaletteId()
  const paletteId = paletteProp ?? contextPalette
  const frame = { id, styleId, paletteId, fit: true, padding: 'tight' as const, device }

  return (
    <div ref={ref} aria-hidden="true" className={cn('relative h-full w-full overflow-hidden', className)}>
      {inView ? (
        kind === 'style' ? (
          <StylePageFrame styleId={styleId} paletteId={paletteId} fit padding="tight" device={device} />
        ) : kind === 'pattern' ? (
          <PatternPreview {...frame} />
        ) : kind === 'variant' ? (
          <VariantPreview {...frame} />
        ) : kind === 'option' ? (
          <OptionPreview {...frame} />
        ) : kind === 'interaction' ? (
          <div data-paused={playing ? 'false' : 'true'} className="h-full w-full">
            <InteractionPreview {...frame} />
          </div>
        ) : (
          <ComponentPreview {...frame} />
        )
      ) : (
        <div className="h-full w-full bg-elevated" />
      )}
    </div>
  )
}
