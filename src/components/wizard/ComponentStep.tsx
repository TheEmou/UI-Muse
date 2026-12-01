import { useState } from 'react'
import { ChevronDown, Info, X } from 'lucide-react'
import type { InteractionPattern, PageSelection, PlatformScope, UIComponent } from '@/types'
import { variantFamilyLabels } from '@/types'
import { components, componentMap } from '@/data/components'
import { categories, categoryMap } from '@/data/categories'
import { designVariants, variantMap } from '@/data/variants'
import { interactions, interactionMap } from '@/data/interactions'
import { pagePatternMap } from '@/data/patterns'
import { designStyles } from '@/data/styles'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import type { PreviewDevice } from '@/components/preview/device'
import { OptionTile } from '@/components/ui/OptionTile'
import { useI18n } from '@/i18n'
import { FocusPreview } from './FocusPreview'
import type { WizardPlatform } from './PlatformStep'
import { cn } from '@/lib/utils'
import type { FocusItem } from './types'

interface ComponentStepProps {
  pageIds: string[]
  picks: Record<string, PageSelection>
  platform: WizardPlatform
  styleIds: string[]
  moreOpen: string[]
  expandedKey?: string
  focus: FocusItem | null
  onToggleComponent: (pageId: string, componentId: string) => void
  onToggleMore: (pageId: string) => void
  onToggleExpand: (key: string) => void
  onSelectVariant: (pageId: string, componentId: string, variantId?: string) => void
  onToggleInteraction: (pageId: string, componentId: string, interactionId: string) => void
  onFocusItem: (item: FocusItem | null) => void
  onOpenDetail: (item: FocusItem) => void
}

const inScope = (platform: PlatformScope, platforms: string[]) =>
  platform === 'all' ||
  (platform === 'web' ? platforms.includes('web') : platforms.includes('ios') || platforms.includes('android'))

const variantsOf = (componentId: string) => designVariants.filter((v) => v.componentId === componentId)

/** 交互按「该组件常用」与「其它可用」分组，不再把无关交互伪装成关联项 */
const interactionsOf = (componentId: string, platform: PlatformScope) => {
  const scoped = interactions.filter((item) => inScope(platform, item.platforms))
  const related = scoped.filter((item) => item.relatedComponentIds.includes(componentId))
  const others = scoped.filter((item) => !item.relatedComponentIds.includes(componentId))
  return { related, others }
}

/** 组件选择卡：带当前风格下的真实缩略，避免「选了才知道长什么样」 */
function ComponentPickCard({
  component,
  active,
  styleId,
  device,
  onToggle,
  onFocusItem,
}: {
  component: UIComponent
  active: boolean
  styleId: string
  device: PreviewDevice
  onToggle: () => void
  onFocusItem: () => void
}) {
  return (
    <OptionTile
      selected={active}
      onSelect={onToggle}
      onFocusItem={onFocusItem}
      device={device}
      preview={<PreviewThumb kind="component" id={component.id} styleId={styleId} device={device} />}
      title={component.name}
      subtitle={component.nameCn}
      ariaLabel={`${active ? '取消选择' : '选择'} ${component.name} ${component.nameCn}`}
    />
  )
}

function InteractionPicker({
  componentName,
  related,
  others,
  selectedIds,
  playId,
  styleId,
  device,
  onToggle,
  onFocusItem,
  onOpenDetail,
}: {
  componentName: string
  related: InteractionPattern[]
  others: InteractionPattern[]
  selectedIds: string[]
  playId: string | null
  styleId: string
  device: PreviewDevice
  onToggle: (interactionId: string) => void
  onFocusItem: (item: FocusItem | null) => void
  onOpenDetail: (item: FocusItem) => void
}) {
  const [othersOpen, setOthersOpen] = useState(false)
  const pool = othersOpen ? [...related, ...others] : related

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-medium text-faint">
          交互
          <span className="ml-1 font-normal">可多选，互不冲突的可以叠加</span>
        </span>
        <span className="truncate text-[10px] text-faint">
          {selectedIds.length ? `已选 ${selectedIds.length} 个` : '不选即默认做法'}
        </span>
      </div>

      {pool.length > 0 ? (
        <div className="mt-1.5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
          {pool.map((item) => (
            <OptionTile
              key={item.id}
              size="m"
              device={device}
              className={cn('shrink-0', device === 'mobile' ? 'w-[104px]' : 'w-[164px]')}
              selected={selectedIds.includes(item.id)}
              onSelect={() => onToggle(item.id)}
              onFocusItem={() => onFocusItem({ kind: 'interaction', id: item.id })}
              preview={
                <PreviewThumb
                  kind="interaction"
                  id={item.id}
                  styleId={styleId}
                  device={device}
                  playing={playId === item.id}
                />
              }
              title={item.name}
              subtitle={`${item.trigger.split('，')[0]}`}
              ariaLabel={`为 ${componentName} ${selectedIds.includes(item.id) ? '取消' : '选择'}交互 ${item.name}`}
              badge={related.some((r) => r.id === item.id) ? undefined : '其它'}
            />
          ))}
        </div>
      ) : (
        <p className="mt-1.5 rounded-lg border border-dashed border-line px-2.5 py-2 text-[10.5px] text-faint">
          {others.length > 0
            ? `${componentName} 没有专属交互模式，多数交互是页面级通用的；可展开下方「其它可用交互」挑一个，不选即按默认行为。`
            : '这个组件暂时没有可复用的交互模式，按组件默认行为实现即可。'}
        </p>
      )}

      {others.length > 0 && (
        <button
          type="button"
          onClick={() => setOthersOpen((value) => !value)}
          aria-expanded={othersOpen}
          className="mt-1 inline-flex items-center gap-1 text-[10.5px] text-muted transition hover:text-accent"
        >
          <ChevronDown size={11} className={cn('transition-transform', othersOpen && 'rotate-180')} />
          {othersOpen ? '只看该组件的常用交互' : `其它可用交互 ${others.length}`}
        </button>
      )}

      {selectedIds.length > 0 && (
        <div className="mt-1.5 flex flex-wrap items-center gap-1">
          {selectedIds.map((id) => {
            const item = interactionMap[id]
            if (!item) return null
            return (
              <span
                key={id}
                className="flex items-center gap-1 rounded-md border border-accent/30 bg-accent-soft/40 py-0.5 pl-1.5 pr-0.5 text-[10px] text-ink"
              >
                {item.name}
                <button
                  type="button"
                  onClick={() => onOpenDetail({ kind: 'interaction', id })}
                  aria-label={`查看 ${item.name} 完整说明`}
                  className="flex h-5 w-5 items-center justify-center rounded text-accent/70 transition hover:text-accent"
                >
                  <Info size={10} />
                </button>
                <button
                  type="button"
                  onClick={() => onToggle(id)}
                  aria-label={`移除交互 ${item.name}`}
                  className="flex h-5 w-5 items-center justify-center rounded text-faint transition hover:text-ink"
                >
                  <X size={10} />
                </button>
              </span>
            )
          })}
        </div>
      )}
    </div>
  )
}

function ComponentRow({
  pageId,
  componentId,
  pick,
  open,
  styleId,
  platform,
  device,
  playId,
  onToggleExpand,
  onRemove,
  onSelectVariant,
  onToggleInteraction,
  onFocusItem,
  onOpenDetail,
}: {
  pageId: string
  componentId: string
  pick: PageSelection
  open: boolean
  styleId: string
  platform: PlatformScope
  device: PreviewDevice
  playId: string | null
  onToggleExpand: () => void
  onRemove: () => void
  onSelectVariant: (variantId?: string) => void
  onToggleInteraction: (interactionId: string) => void
  onFocusItem: (item: FocusItem | null) => void
  onOpenDetail: (item: FocusItem) => void
}) {
  const component = componentMap[componentId]
  if (!component) return null

  const variants = variantsOf(componentId)
  const { related, others } = interactionsOf(componentId, platform)
  const variantId = pick.variants[componentId]
  const interactionIds = pick.interactions[componentId] ?? []
  const variant = variantId ? variantMap[variantId] : undefined
  const previewKind = variantId ? 'variant' : 'component'
  const previewId = variantId ?? componentId
  const mobile = device === 'mobile'

  return (
    <div id={`wiz-row-${pageId}-${componentId}`} className="overflow-hidden rounded-xl border border-line bg-canvas/50">
      <div className="flex items-center gap-1.5 p-2">
        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
        >
          <span
            className={cn(
              'block shrink-0 overflow-hidden rounded-lg border border-line bg-surface',
              mobile ? 'h-[72px] w-[88px]' : 'h-[60px] w-[98px]',
            )}
          >
            <PreviewThumb kind={previewKind} id={previewId} styleId={styleId} device={device} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-1.5">
              <span className="truncate font-mono text-[12px] font-semibold text-ink">{component.name}</span>
              <span className="shrink-0 text-[10px] text-faint">
                {component.nameCn} · {categoryMap[component.category]?.name ?? component.category}
              </span>
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-1">
              <span className="chip !px-1.5 !py-0.5 !text-[9.5px]">{variant?.name ?? '默认做法'}</span>
              {interactionIds.map((id) => (
                <span key={id} className="chip !px-1.5 !py-0.5 !text-[9.5px]">
                  {interactionMap[id]?.name ?? id}
                </span>
              ))}
              {!variants.length && <span className="text-[9.5px] text-faint">暂无形态变体</span>}
            </span>
          </span>
          <ChevronDown
            size={13}
            className={cn('shrink-0 text-faint transition-transform', open && 'rotate-180')}
          />
        </button>
        <button
          type="button"
          onClick={() => onOpenDetail({ kind: 'component', id: componentId })}
          aria-label={`查看 ${component.name} 完整说明`}
          title="完整说明"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-faint transition hover:bg-elevated hover:text-accent sm:h-7 sm:w-7"
        >
          <Info size={12} />
        </button>
        <button
          type="button"
          onClick={onRemove}
          aria-label={`移除 ${component.name}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-faint transition hover:bg-elevated hover:text-ink sm:h-7 sm:w-7"
        >
          <X size={12} />
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-surface px-2.5 pb-2.5 pt-2">
          {/* 窄屏没有右侧焦点面板，展开时给一块够大的预览，选中变体即刻反映 */}
          <div
            className={cn(
              'mb-2 overflow-hidden rounded-lg border border-line bg-canvas lg:hidden',
              mobile ? 'mx-auto h-[160px] w-[220px]' : 'h-[150px] w-full',
            )}
          >
            <PreviewThumb kind={previewKind} id={previewId} styleId={styleId} device={device} />
          </div>

          {variants.length > 0 ? (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-medium text-faint">变体</span>
                <span className="flex items-center gap-1 truncate text-[10px] text-faint">
                  {variant?.name ?? '默认做法'}
                  {variant && (
                    <button
                      type="button"
                      onClick={() => onOpenDetail({ kind: 'variant', id: variant.id, componentId })}
                      aria-label={`查看变体 ${variant.name} 完整说明`}
                      className="text-accent/70 transition hover:text-accent"
                    >
                      <Info size={10} />
                    </button>
                  )}
                </span>
              </div>
              <div className="mt-1.5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
                <OptionTile
                  size="m"
                  device={device}
                  className={cn('shrink-0', mobile ? 'w-[104px]' : 'w-[136px]')}
                  selected={!variantId}
                  onSelect={() => onSelectVariant(undefined)}
                  onFocusItem={() => onFocusItem({ kind: 'component', id: componentId })}
                  preview={<PreviewThumb kind="component" id={componentId} styleId={styleId} device={device} />}
                  title="默认做法"
                  subtitle="不做特殊处理"
                  ariaLabel={`${component.name} 使用默认做法`}
                />
                {variants.map((item) => (
                  <OptionTile
                    key={item.id}
                    size="m"
                    device={device}
                    className={cn('shrink-0', mobile ? 'w-[104px]' : 'w-[136px]')}
                    selected={variantId === item.id}
                    onSelect={() => onSelectVariant(variantId === item.id ? undefined : item.id)}
                    onFocusItem={() => onFocusItem({ kind: 'variant', id: item.id, componentId })}
                    preview={<PreviewThumb kind="variant" id={item.id} styleId={styleId} device={device} />}
                    title={item.name}
                    subtitle={variantFamilyLabels[item.family].name}
                    badge={item.animated ? '动效' : undefined}
                    ariaLabel={`${component.name} 使用变体 ${item.name}`}
                  />
                ))}
              </div>
              {variant?.interactionId && (
                <p className="mt-1 text-[10px] text-accent/80">
                  已按变体自动带入交互「{interactionMap[variant.interactionId]?.name}」，可在下方继续叠加。
                </p>
              )}
            </div>
          ) : (
            <p className="rounded-lg border border-dashed border-line px-2.5 py-2 text-[10.5px] text-faint">
              {component.name} 暂无形态变体，按默认做法实现。
            </p>
          )}

          <InteractionPicker
            componentName={component.name}
            related={related}
            others={others}
            selectedIds={interactionIds}
            playId={playId}
            styleId={styleId}
            device={device}
            onToggle={onToggleInteraction}
            onFocusItem={onFocusItem}
            onOpenDetail={onOpenDetail}
          />
        </div>
      )}
    </div>
  )
}

export function ComponentStep({
  pageIds,
  picks,
  platform,
  styleIds,
  moreOpen,
  expandedKey,
  focus,
  onToggleComponent,
  onToggleMore,
  onToggleExpand,
  onSelectVariant,
  onToggleInteraction,
  onFocusItem,
  onOpenDetail,
}: ComponentStepProps) {
  const styleId = styleIds[0] ?? 'business'
  const styleName = designStyles.find((style) => style.id === styleId)?.name ?? 'Business'
  const device: PreviewDevice = platform === 'app' ? 'mobile' : 'desktop'
  const { t } = useI18n()

  // 同一时刻只播一个动效：优先跟随焦点，其次跟随已选的第一个交互
  const playId =
    focus?.kind === 'interaction'
      ? focus.id
      : pageIds
          .map((pageId) => picks[pageId])
          .flatMap((pick) =>
            pick ? pick.componentIds.flatMap((componentId) => pick.interactions[componentId] ?? []) : [],
          )
          .find((id): id is string => Boolean(id)) ?? null

  return (
    <section>
      <h1 className="text-[24px] font-semibold tracking-tight text-ink">{t('wizard.component.title')}</h1>
      <p className="mt-2 text-[13px] text-muted">
        {t('wizard.component.descPre')}
        <span className="mx-1 font-medium text-ink">{styleName}</span>
        <span className="hidden lg:inline">{t('wizard.component.descTailDesktop')}</span>
        <span className="lg:hidden">。</span>
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-4">
          {!pageIds.length && (
            <div className="rounded-2xl border border-dashed border-line bg-surface px-5 py-7 text-center">
              <p className="text-[13px] font-medium text-ink">{t('wizard.component.emptyTitle')}</p>
              <p className="mt-1 text-[11.5px] leading-5 text-muted">{t('wizard.component.emptyDesc')}</p>
              <p className="mt-1 text-[11px] text-faint">{t('wizard.component.emptyHint')}</p>
            </div>
          )}
          {pageIds.map((pageId) => {
            const pattern = pagePatternMap[pageId]
            if (!pattern) return null
            const pick = picks[pageId] ?? { pageId, componentIds: [], variants: {}, interactions: {} }
            const common = pattern.componentIds
              .map((id) => componentMap[id])
              .filter((component): component is UIComponent => Boolean(component))
              .filter((component) => inScope(platform, component.platforms))
            const more = moreOpen.includes(pageId)
            const activeCount = pick.componentIds.length

            return (
              <div key={pageId} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                  <span className="text-[13px] font-semibold text-ink">{pattern.name}</span>
                  <span className="font-mono text-[9.5px] text-faint">{pattern.nameEn}</span>
                  <span className="ml-auto text-[10.5px] text-muted">
                    {t('wizard.page.selected', { n: activeCount })}
                  </span>
                </div>

                <div className="p-3.5">
                  <p className="text-[10.5px] text-faint">常用组件</p>
                  <div
                    className={cn(
                      'mt-2 grid gap-1.5',
                      device === 'mobile'
                        ? 'grid-cols-3 sm:grid-cols-4 xl:grid-cols-5'
                        : 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4',
                    )}
                  >
                    {common.map((component) => (
                      <ComponentPickCard
                        key={component.id}
                        component={component}
                        active={pick.componentIds.includes(component.id)}
                        styleId={styleId}
                        device={device}
                        onToggle={() => onToggleComponent(pageId, component.id)}
                        onFocusItem={() => onFocusItem({ kind: 'component', id: component.id })}
                      />
                    ))}
                  </div>
                  {common.length === 0 && (
                    <p className="mt-2 rounded-lg border border-dashed border-line px-2.5 py-2 text-[10.5px] text-faint">
                      该端暂时没有推荐组件，点下面的「更多组件」按分类挑选。
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleMore(pageId)}
                    aria-expanded={more}
                    className="mt-3 inline-flex items-center gap-1 text-[11.5px] text-muted transition hover:text-accent"
                  >
                    <ChevronDown size={12} className={cn('transition-transform', more && 'rotate-180')} />
                    {more ? '收起全部组件' : '更多组件（按分类）'}
                  </button>

                  {more && (
                    <div className="mt-3 space-y-3 rounded-xl border border-dashed border-line p-2.5">
                      {categories.map((category) => {
                        const list = components.filter(
                          (component) =>
                            component.category === category.id && inScope(platform, component.platforms),
                        )
                        if (!list.length) return null
                        return (
                          <div key={category.id}>
                            <p className="text-[10.5px] font-medium text-muted">
                              {category.name}
                              <span className="ml-1 text-faint">{list.length}</span>
                            </p>
                            <div
                              className={cn(
                                'mt-1.5 grid gap-1.5',
                                device === 'mobile'
                                  ? 'grid-cols-3 sm:grid-cols-4 xl:grid-cols-5'
                                  : 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4',
                              )}
                            >
                              {list.map((component) => (
                                <ComponentPickCard
                                  key={component.id}
                                  component={component}
                                  active={pick.componentIds.includes(component.id)}
                                  styleId={styleId}
                                  device={device}
                                  onToggle={() => onToggleComponent(pageId, component.id)}
                                  onFocusItem={() => onFocusItem({ kind: 'component', id: component.id })}
                                />
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  {activeCount > 0 && (
                    <div className="mt-3.5 space-y-2">
                      <p className="text-[10.5px] text-faint">
                        已选组件 · 点开可换变体与交互（不选即默认做法）
                      </p>
                      {pick.componentIds.map((componentId) => {
                        const key = `${pageId}:${componentId}`
                        return (
                          <ComponentRow
                            key={componentId}
                            pageId={pageId}
                            componentId={componentId}
                            pick={pick}
                            open={expandedKey === key}
                            styleId={styleId}
                            platform={platform}
                            device={device}
                            playId={playId}
                            onToggleExpand={() => onToggleExpand(key)}
                            onRemove={() => onToggleComponent(pageId, componentId)}
                            onSelectVariant={(variantId) => onSelectVariant(pageId, componentId, variantId)}
                            onToggleInteraction={(interactionId) =>
                              onToggleInteraction(pageId, componentId, interactionId)
                            }
                            onFocusItem={onFocusItem}
                            onOpenDetail={onOpenDetail}
                          />
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <FocusPreview
              focus={focus}
              styleId={styleId}
              device={device}
              onOpenDetail={onOpenDetail}
            />
          </div>
        </aside>
      </div>
    </section>
  )
}
