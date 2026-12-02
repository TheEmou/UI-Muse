import { ArrowRight, MousePointerClick } from 'lucide-react'
import { componentMap } from '@/data/components'
import { pagePatternMap } from '@/data/patterns'
import { variantMap } from '@/data/variants'
import { interactionMap } from '@/data/interactions'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { InteractionDemo } from '@/components/preview/InteractionDemo'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import type { Lang } from '@/i18n'
import type { PreviewDevice } from '@/components/preview/device'
import type { FocusItem } from './types'

interface FocusPreviewProps {
  focus: FocusItem | null
  styleId: string
  /** 定风格被跳过后，底部提示改说默认骨架 */
  styleChosen?: boolean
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

type TFn = ReturnType<typeof useI18n>['t']

const resolve = (focus: FocusItem, lang: Lang, t: TFn): Resolved | null => {
  const labels = labelsFor(lang)
  if (focus.kind === 'page') {
    const page = pagePatternMap[focus.id]
    if (!page) return null
    return {
      kindLabel: t('drawer.kindPattern'),
      thumbKind: 'pattern',
      id: page.id,
      title: pickName(lang, page),
      subtitle: lang === 'en' ? '' : page.nameEn,
      lines: [page.summary, `${t('focus.layout')}${page.layout}`],
    }
  }

  if (focus.kind === 'component') {
    const component = componentMap[focus.id]
    if (!component) return null
    return {
      kindLabel: t('drawer.kindComponent'),
      thumbKind: 'component',
      id: component.id,
      title: lang === 'zh' ? component.nameCn : component.name,
      subtitle: `${lang === 'zh' ? component.name : component.nameCn} · ${
        labels.category[component.category] ?? component.category
      }`,
      lines: [
        component.description,
        component.anatomy?.length ? `${t('focus.anatomy')}${component.anatomy.slice(0, 4).join(' / ')}` : '',
      ],
    }
  }

  if (focus.kind === 'variant') {
    const variant = variantMap[focus.id]
    if (!variant) return null
    const component = componentMap[variant.componentId]
    return {
      kindLabel: `${t('drawer.kindVariant')} · ${labels.family[variant.family]}`,
      thumbKind: 'variant',
      id: variant.id,
      title: `${component?.name ?? variant.componentId} · ${pickName(lang, variant)}`,
      subtitle: lang === 'en' ? '' : variant.nameEn,
      lines: [variant.summary, `${t('focus.features')}${variant.features.slice(0, 3).join(lang === 'en' ? ' / ' : '；')}`],
    }
  }

  const interaction = interactionMap[focus.id]
  if (!interaction) return null
  return {
    kindLabel: t('drawer.kindInteraction'),
    thumbKind: 'interaction',
    id: interaction.id,
    title: pickName(lang, interaction),
    subtitle: lang === 'en' ? '' : interaction.nameEn,
    lines: [
      `${t('focus.trigger')}${interaction.trigger}`,
      `${t('focus.feedback')}${interaction.behavior}`,
      `${t('focus.params')}${interaction.params}`,
    ],
  }
}

/** 桌面端右侧焦点面板：把当前 hover / 聚焦项放大到接近 1:1，动效在这里播放 */
export function FocusPreview({ focus, styleId, styleChosen = true, device = 'desktop', onOpenDetail }: FocusPreviewProps) {
  const { t, lang } = useI18n()
  const target = focus ? resolve(focus, lang, t) : null
  const box = device === 'mobile' ? 'h-[220px]' : 'h-[172px]'
  // 焦点切换时重放入场，形成轻量交叉淡入
  const focusKey = target ? `${target.thumbKind}-${target.id}` : 'empty'

  return (
    <div className="rounded-2xl border border-line bg-surface p-2.5">
      <div className={`${box} w-full overflow-hidden rounded-xl border border-line bg-canvas`}>
        <div key={focusKey} className="h-full animate-fade-in">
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
                {t('focus.emptyLine1')}
                <br />
                {t('focus.emptyLine2')}
              </p>
            </div>
          )}
        </div>
      </div>

      {target ? (
        <div key={`meta-${focusKey}`} className="mt-2.5 animate-fade-in px-0.5 pb-0.5">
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
            {t('focus.detail')} <ArrowRight size={9} />
          </button>
        </div>
      ) : (
        <p className="mt-2 px-0.5 text-[10px] leading-4 text-faint">
          {t(styleChosen ? 'focus.footer' : 'focus.footerSkipped')}
        </p>
      )}
    </div>
  )
}
