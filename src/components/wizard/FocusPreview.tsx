import { ArrowRight, MousePointerClick } from 'lucide-react'
import { variantFamilyLabels } from '@/types'
import { componentMap } from '@/data/components'
import { categoryMap } from '@/data/categories'
import { pagePatternMap } from '@/data/patterns'
import { variantMap } from '@/data/variants'
import { interactionMap } from '@/data/interactions'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { InteractionDemo } from '@/components/preview/InteractionDemo'
import type { PreviewDevice } from '@/components/preview/device'
import type { FocusItem } from './types'

interface FocusPreviewProps {
  focus: FocusItem | null
  styleId: string
  device?: PreviewDevice
  onOpenDetail: (item: FocusItem) => void
}

interface Resolved {
  kindLabel: string
  thumbKind: 'component' | 'pattern' | 'variant' | 'interaction'
  id: string
  title: string
  subtitle: string
  lines: string[]
}

const resolve = (focus: FocusItem): Resolved | null => {
  if (focus.kind === 'page') {
    const page = pagePatternMap[focus.id]
    if (!page) return null
    return {
      kindLabel: '页面范式',
      thumbKind: 'pattern',
      id: page.id,
      title: page.name,
      subtitle: page.nameEn,
      lines: [page.summary, `布局：${page.layout}`],
    }
  }

  if (focus.kind === 'component') {
    const component = componentMap[focus.id]
    if (!component) return null
    return {
      kindLabel: '组件',
      thumbKind: 'component',
      id: component.id,
      title: component.name,
      subtitle: `${component.nameCn} · ${categoryMap[component.category]?.name ?? component.category}`,
      lines: [component.description, component.anatomy?.length ? `结构：${component.anatomy.slice(0, 4).join(' / ')}` : ''],
    }
  }

  if (focus.kind === 'variant') {
    const variant = variantMap[focus.id]
    if (!variant) return null
    const component = componentMap[variant.componentId]
    return {
      kindLabel: `形态变体 · ${variantFamilyLabels[variant.family].name}`,
      thumbKind: 'variant',
      id: variant.id,
      title: `${component?.name ?? variant.componentId} · ${variant.name}`,
      subtitle: variant.nameEn,
      lines: [variant.summary, `特征：${variant.features.slice(0, 3).join('；')}`],
    }
  }

  const interaction = interactionMap[focus.id]
  if (!interaction) return null
  return {
    kindLabel: '交互模式',
    thumbKind: 'interaction',
    id: interaction.id,
    title: interaction.name,
    subtitle: interaction.nameEn,
    lines: [`触发：${interaction.trigger}`, `反馈：${interaction.behavior}`, `参数：${interaction.params}`],
  }
}

/** 桌面端右侧焦点面板：把当前 hover / 聚焦项放大到接近 1:1，动效在这里播放 */
export function FocusPreview({ focus, styleId, device = 'desktop', onOpenDetail }: FocusPreviewProps) {
  const target = focus ? resolve(focus) : null
  const box = device === 'mobile' ? 'h-[220px]' : 'h-[172px]'

  return (
    <div className="rounded-2xl border border-line bg-surface p-2.5">
      <div className={`${box} w-full overflow-hidden rounded-xl border border-line bg-canvas`}>
        {target ? (
          target.thumbKind === 'interaction' ? (
            <InteractionDemo id={target.id} styleId={styleId} device={device} />
          ) : (
            <PreviewThumb kind={target.thumbKind} id={target.id} styleId={styleId} device={device} />
          )
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center">
            <MousePointerClick size={16} className="text-faint" />
            <p className="text-[11px] leading-4 text-faint">
              把鼠标移到左侧选项上，
              <br />
              这里会放大显示它的样子。
            </p>
          </div>
        )}
      </div>

      {target ? (
        <div className="mt-2.5 px-0.5 pb-0.5">
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-accent/80">{target.kindLabel}</p>
          <p className="mt-1 truncate text-[13px] font-semibold text-ink">{target.title}</p>
          <p className="truncate font-mono text-[9.5px] text-faint">{target.subtitle}</p>
          <div className="mt-1.5 space-y-1">
            {target.lines.filter(Boolean).map((line) => (
              <p key={line} className="line-clamp-2 text-[10.5px] leading-4 text-muted">
                {line}
              </p>
            ))}
          </div>
          <button
            type="button"
            onClick={() => focus && onOpenDetail(focus)}
            className="mt-2 inline-flex items-center gap-1 text-[10.5px] text-accent/90 transition hover:text-accent"
          >
            完整说明 <ArrowRight size={9} />
          </button>
        </div>
      ) : (
        <p className="mt-2 px-0.5 text-[10px] leading-4 text-faint">
          预览跟随已选主风格；交错对比时不必来回跳页。
        </p>
      )}
    </div>
  )
}
