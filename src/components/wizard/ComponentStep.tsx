import { useState } from 'react'
import { ChevronDown, Info, Search, X } from 'lucide-react'
import type { InteractionPattern, PageSelection, PlatformScope, UIComponent } from '@/types'
import { CUSTOM_PAGE_ID } from '@/types'
import { components, componentMap } from '@/data/components'
import { categories } from '@/data/categories'
import { designVariants, variantMap } from '@/data/variants'
import { optionMap, optionsOf } from '@/data/options'
import { interactions, interactionMap } from '@/data/interactions'
import { pagePatternMap } from '@/data/patterns'
import { designStyles } from '@/data/styles'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import type { PreviewDevice } from '@/components/preview/device'
import { OptionTile } from '@/components/ui/OptionTile'
import { Collapse } from '@/components/ui/Collapse'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import { FocusPreview } from './FocusPreview'
import type { WizardPlatform } from './PlatformStep'
import { cn } from '@/lib/utils'
import type { FocusItem } from './types'

interface ComponentStepProps {
  pageIds: string[]
  picks: Record<string, PageSelection>
  platform: WizardPlatform
  styleId: string
  styleChosen: boolean
  moreOpen: string[]
  expandedKey?: string
  focus: FocusItem | null
  optionIds: string[]
  onToggleComponent: (pageId: string, componentId: string) => void
  onToggleMore: (pageId: string) => void
  onToggleExpand: (key: string) => void
  onSelectVariant: (pageId: string, componentId: string, variantId?: string) => void
  onToggleOption: (componentId: string, optionId: string) => void
  onToggleInteraction: (pageId: string, componentId: string, interactionId: string) => void
  onFocusItem: (item: FocusItem | null) => void
  /** 指针离开组件列表时取消还在等待的 hover 预览，避免滑走之后仍然切换 */
  onFocusCancel?: () => void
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
  const { t, lang } = useI18n()
  const primaryName = lang === 'zh' ? component.nameCn : component.name
  const secondaryName = lang === 'zh' ? component.name : component.nameCn
  return (
    <OptionTile
      selected={active}
      onSelect={onToggle}
      onFocusItem={onFocusItem}
      device={device}
      preview={<PreviewThumb kind="component" id={component.id} styleId={styleId} device={device} />}
      title={primaryName}
      subtitle={secondaryName}
      ariaLabel={t(active ? 'componentStep.deselectAria' : 'componentStep.selectAria', {
        name: `${component.name} ${component.nameCn}`,
      })}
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
  const { t, lang } = useI18n()
  const pool = othersOpen ? [...related, ...others] : related

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-medium text-ink/75">
          {t('componentStep.interactions')}
          <span className="ml-1 font-normal text-muted">{t('componentStep.interactionsHint')}</span>
        </span>
        <span className="truncate text-[10px] text-faint">
          {selectedIds.length
            ? t('componentStep.interactionCount', { n: selectedIds.length })
            : t('componentStep.interactionNone')}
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
              title={pickName(lang, item)}
              subtitle={`${item.trigger.split(lang === 'en' ? ',' : '，')[0]}`}
              ariaLabel={t(selectedIds.includes(item.id) ? 'componentStep.removeInteraction' : 'componentStep.selectAria', {
                name: pickName(lang, item),
              })}
              badge={related.some((r) => r.id === item.id) ? undefined : t('componentStep.otherBadge')}
            />
          ))}
        </div>
      ) : (
        <p className="mt-1.5 rounded-lg border border-dashed border-line px-2.5 py-2 text-[10.5px] text-faint">
          {others.length > 0
            ? t('componentStep.noRelatedWithOthers', { name: componentName })
            : t('componentStep.noInteractions')}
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
          {othersOpen ? t('componentStep.onlyRelated') : t('componentStep.otherInteractions', { n: others.length })}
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
                {pickName(lang, item)}
                <button
                  type="button"
                  onClick={() => onOpenDetail({ kind: 'interaction', id })}
                  aria-label={t('componentStep.viewDetail', { name: pickName(lang, item) })}
                  className="flex h-5 w-5 items-center justify-center rounded text-accent/70 transition hover:text-accent"
                >
                  <Info size={10} />
                </button>
                <button
                  type="button"
                  onClick={() => onToggle(id)}
                  aria-label={t('componentStep.removeInteraction', { name: pickName(lang, item) })}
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

function OptionPicker({
  options,
  selectedIds,
  variantId,
  styleId,
  device,
  onToggle,
}: {
  options: ReturnType<typeof optionsOf>
  selectedIds: string[]
  variantId?: string
  styleId: string
  device: PreviewDevice
  onToggle: (optionId: string) => void
}) {
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)
  if (!options.length) return null

  const selectedWithRequires = options.filter(
    (option) => selectedIds.includes(option.id) && option.requires?.length,
  )

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-medium text-ink/75">
          {t('componentStep.options')}
          <span className="ml-1 font-normal text-muted">{t('componentStep.optionsHint')}</span>
        </span>
        <span className="text-[10px] text-faint">
          {selectedIds.length ? t('componentStep.optionCount', { n: selectedIds.length }) : t('componentStep.optionNone')}
        </span>
      </div>
      <div className="mt-1.5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
        {options.map((option) => {
          const active = selectedIds.includes(option.id)
          const blockedByVariant = Boolean(variantId && option.excludesVariantIds?.includes(variantId))
          const blockedByOption = !active && (option.conflictsWith ?? []).some((id) => selectedIds.includes(id))
          const disabled = blockedByVariant || blockedByOption
          const reason = blockedByVariant
            ? t('componentStep.optionBlockedVariant')
            : blockedByOption
              ? t('componentStep.optionBlockedConflict')
              : undefined
          const requirementText = option.requires?.length
            ? option.requires.map((id) => labels.optionRequirement[id]).join(lang === 'en' ? ', ' : '、')
            : ''
          return (
            <div
              key={option.id}
              className="shrink-0"
              title={[reason ?? option.summary, requirementText && `${t('detail.optionsRequires')}：${requirementText}`]
                .filter(Boolean)
                .join('\n')}
            >
              <OptionTile
                size="m"
                device={device}
                className={device === 'mobile' ? 'w-[104px]' : 'w-[152px]'}
                selected={active}
                disabled={disabled}
                onSelect={() => onToggle(option.id)}
                preview={<PreviewThumb kind="option" id={option.id} styleId={styleId} device={device} />}
                title={lang === 'en' ? option.nameEn : option.name}
                subtitle={reason ?? option.summary}
                badge={labels.optionCategory[option.category]}
                ariaLabel={`${lang === 'en' ? option.nameEn : option.name}${reason ? ` · ${reason}` : ''}${
                  requirementText ? ` · ${t('detail.optionsRequires')} ${requirementText}` : ''
                }`}
              />
            </div>
          )
        })}
      </div>
      {selectedWithRequires.length > 0 && (
        <p className="mt-1 text-[10px] leading-4 text-faint">
          {t('componentStep.optionRequires')}
          {selectedWithRequires
            .map((option) => `${option.name}（${option.requires!.map((id) => labels.optionRequirement[id]).join(' / ')}）`)
            .join(' · ')}
        </p>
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
  optionIds,
  onToggleExpand,
  onRemove,
  onSelectVariant,
  onToggleOption,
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
  optionIds: string[]
  onToggleExpand: () => void
  onRemove: () => void
  onSelectVariant: (variantId?: string) => void
  onToggleOption: (optionId: string) => void
  onToggleInteraction: (interactionId: string) => void
  onFocusItem: (item: FocusItem | null) => void
  onOpenDetail: (item: FocusItem) => void
}) {
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)
  const component = componentMap[componentId]
  if (!component) return null

  const variants = variantsOf(componentId)
  const options = optionsOf(componentId)
  const selectedOptions = optionIds.filter((id) => optionMap[id]?.componentId === componentId)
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
            <span className="block truncate text-[12px] font-semibold text-ink">
              {lang === 'zh' ? component.nameCn : component.name}
            </span>
            <span className="mt-0.5 block truncate text-[9.5px] text-faint">
              {lang === 'zh' ? component.name : component.nameCn} ·{' '}
              {labels.category[component.category] ?? component.category}
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-1">
              <span className="chip !px-1.5 !py-0.5 !text-[9.5px]">
                {variant ? pickName(lang, variant) : t('componentStep.defaultImpl')}
              </span>
              {interactionIds.map((id) => (
                <span key={id} className="chip !px-1.5 !py-0.5 !text-[9.5px]">
                  {interactionMap[id] ? pickName(lang, interactionMap[id]) : id}
                </span>
              ))}
              {!variants.length && <span className="text-[9.5px] text-faint">{t('componentStep.noVariants')}</span>}
              {selectedOptions.length > 0 && (
                <span className="text-[9.5px] text-accent">
                  {t('componentStep.optionSummary', { n: selectedOptions.length })}
                </span>
              )}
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
          aria-label={t('componentStep.viewDetail', { name: component.name })}
          title={t('componentStep.detailTitle')}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-faint transition hover:bg-elevated hover:text-accent sm:h-7 sm:w-7"
        >
          <Info size={12} />
        </button>
        <button
          type="button"
          onClick={onRemove}
          aria-label={t('componentStep.removeComponent', { name: component.name })}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-faint transition hover:bg-elevated hover:text-ink sm:h-7 sm:w-7"
        >
          <X size={12} />
        </button>
      </div>

      <Collapse open={open}>
        <div className="border-t border-line bg-surface px-2.5 pb-2.5 pt-2">          {/* 窄屏没有右侧焦点面板，展开时给一块够大的预览，选中变体即刻反映 */}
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
                <span className="text-[10.5px] font-medium text-ink/75">{t('componentStep.variants')}</span>
                <span className="flex items-center gap-1 truncate text-[10px] text-faint">
                  {variant ? pickName(lang, variant) : t('componentStep.defaultImpl')}
                  {variant && (
                    <button
                      type="button"
                      onClick={() => onOpenDetail({ kind: 'variant', id: variant.id, componentId })}
                      aria-label={t('componentStep.viewVariantDetail', { name: pickName(lang, variant) })}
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
                  title={t('componentStep.defaultImpl')}
                  subtitle={t('componentStep.defaultSubtitle')}
                  ariaLabel={t('componentStep.defaultAria', { name: component.name })}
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
                    title={pickName(lang, item)}
                    subtitle={labels.family[item.family]}
                    badge={item.animated ? t('componentStep.animatedBadge') : undefined}
                    ariaLabel={t('componentStep.variantAria', { name: component.name, variant: pickName(lang, item) })}
                  />
                ))}
              </div>
              {variant?.interactionId && (
                <p className="mt-1 text-[10px] text-accent/80">
                  {t('componentStep.variantAuto', {
                    name: interactionMap[variant.interactionId]
                      ? pickName(lang, interactionMap[variant.interactionId])
                      : variant.interactionId,
                  })}
                </p>
              )}
            </div>
          ) : (
            <p className="rounded-lg border border-dashed border-line px-2.5 py-2 text-[10.5px] text-faint">
              {t('componentStep.noVariantsNote', { name: component.name })}
            </p>
          )}

          <OptionPicker
            options={options}
            selectedIds={selectedOptions}
            variantId={variantId}
            styleId={styleId}
            device={device}
            onToggle={onToggleOption}
          />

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
      </Collapse>
    </div>
  )
}

/** 没选页面范式时的「当前页面」：不限组件池，按分类铺开全部组件，任选 */
function CustomPageCard({
  pick,
  platform,
  styleId,
  device,
  expandedKey,
  playId,
  optionIds,
  onToggleComponent,
  onToggleExpand,
  onSelectVariant,
  onToggleOption,
  onToggleInteraction,
  onFocusItem,
  onOpenDetail,
}: {
  pick: PageSelection
  platform: PlatformScope
  styleId: string
  device: PreviewDevice
  expandedKey?: string
  playId: string | null
  optionIds: string[]
  onToggleComponent: (componentId: string) => void
  onToggleExpand: (key: string) => void
  onSelectVariant: (componentId: string, variantId?: string) => void
  onToggleOption: (componentId: string, optionId: string) => void
  onToggleInteraction: (componentId: string, interactionId: string) => void
  onFocusItem: (item: FocusItem | null) => void
  onOpenDetail: (item: FocusItem) => void
}) {
  const { t, lang } = useI18n()
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const scoped = components.filter((component) => inScope(platform, component.platforms))
  const matched = q
    ? scoped.filter(
        (component) =>
          component.name.toLowerCase().includes(q) ||
          component.nameCn.includes(q) ||
          component.aliases.some((alias) => alias.toLowerCase().includes(q)),
      )
    : scoped
  const activeCount = pick.componentIds.length

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-line px-4 py-2.5">
        <span className="text-[13px] font-semibold text-ink">{t('componentStep.customTitle')}</span>
        <span className="rounded border border-accent/30 bg-accent-soft/40 px-1.5 py-0.5 text-[9.5px] font-medium text-accent">
          {t('componentStep.customBadge')}
        </span>
        <span className="ml-auto text-[10.5px] text-muted">
          {t(activeCount === 1 ? 'wizard.component.selectedCountOne' : 'wizard.component.selectedCount', {
            n: activeCount,
          })}
        </span>
      </div>

      <div className="p-3.5">
        <p className="text-[11.5px] leading-5 text-muted">{t('componentStep.customDesc')}</p>

        {activeCount > 0 && (
          <div className="mt-3 space-y-2">
            <p className="text-[10.5px] text-faint">{t('componentStep.selectedHeader')}</p>
            {pick.componentIds.map((componentId) => {
              const key = `${CUSTOM_PAGE_ID}:${componentId}`
              return (
                <ComponentRow
                  key={componentId}
                  pageId={CUSTOM_PAGE_ID}
                  componentId={componentId}
                  pick={pick}
                  open={expandedKey === key}
                  styleId={styleId}
                  platform={platform}
                  device={device}
                  playId={playId}
                  optionIds={optionIds}
                  onToggleExpand={() => onToggleExpand(key)}
                  onRemove={() => onToggleComponent(componentId)}
                  onSelectVariant={(variantId) => onSelectVariant(componentId, variantId)}
                  onToggleOption={(optionId) => onToggleOption(componentId, optionId)}
                  onToggleInteraction={(interactionId) => onToggleInteraction(componentId, interactionId)}
                  onFocusItem={onFocusItem}
                  onOpenDetail={onOpenDetail}
                />
              )
            })}
          </div>
        )}

        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <label className="relative min-w-0 flex-1 sm:max-w-[280px]">
            <Search size={12} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-faint" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t('componentStep.customSearch')}
              aria-label={t('componentStep.customSearch')}
              className="w-full rounded-lg border border-line bg-canvas py-1.5 pl-7 pr-2.5 text-[11.5px] text-ink placeholder:text-faint focus:border-accent focus:outline-none"
            />
          </label>
          <span className="text-[10.5px] text-faint">
            {t('componentStep.customPool', { n: matched.length, total: scoped.length })}
          </span>
        </div>

        <div className="mt-3 space-y-3.5">
          {categories.map((category) => {
            const list = matched.filter((component) => component.category === category.id)
            if (!list.length) return null
            return (
              <div key={category.id}>
                <p className="text-[10.5px] font-medium text-muted">
                  {pickName(lang, category)}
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
                      onToggle={() => onToggleComponent(component.id)}
                      onFocusItem={() => onFocusItem({ kind: 'component', id: component.id })}
                    />
                  ))}
                </div>
              </div>
            )
          })}
          {matched.length === 0 && (
            <p className="rounded-lg border border-dashed border-line px-2.5 py-2 text-[10.5px] text-faint">
              {t('componentStep.customEmpty')}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export function ComponentStep({
  pageIds,
  picks,
  platform,
  styleId: styleIdProp,
  styleChosen,
  moreOpen,
  expandedKey,
  focus,
  optionIds,
  onToggleComponent,
  onToggleMore,
  onToggleExpand,
  onSelectVariant,
  onToggleOption,
  onToggleInteraction,
  onFocusItem,
  onFocusCancel,
  onOpenDetail,
}: ComponentStepProps) {
  const styleId = styleIdProp
  const { t, lang } = useI18n()
  const style = designStyles.find((item) => item.id === styleId)
  const styleName = style ? pickName(lang, style) : 'Business'
  const device: PreviewDevice = platform === 'app' ? 'mobile' : 'desktop'

  // 没选页面时，组件池换成「当前页面」这一虚拟页
  const activePageIds = pageIds.length ? pageIds : [CUSTOM_PAGE_ID]

  // 同一时刻只播一个动效：优先跟随焦点，其次跟随已选的第一个交互
  const playId =
    focus?.kind === 'interaction'
      ? focus.id
      : activePageIds
          .map((pageId) => picks[pageId])
          .flatMap((pick) =>
            pick ? pick.componentIds.flatMap((componentId) => pick.interactions[componentId] ?? []) : [],
          )
          .find((id): id is string => Boolean(id)) ?? null

  return (
    <section>
      <h1 className="text-[24px] font-semibold tracking-tight text-ink">
        {t(pageIds.length ? 'wizard.component.title' : 'wizard.component.customPageTitle')}
      </h1>
      <p className="mt-2 text-[13px] text-muted">
        {styleChosen ? (
          <>
            {t(pageIds.length ? 'wizard.component.descPre' : 'wizard.component.customDescPre')}
            <span className="mx-1 font-medium text-ink">{styleName}</span>
          </>
        ) : (
          t('wizard.component.descSkipped')
        )}
        <span className="hidden lg:inline">{t('wizard.component.descTailDesktop')}</span>
        <span className="lg:hidden">{t('componentStep.period')}</span>
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-4" onMouseLeave={onFocusCancel}>
          {!pageIds.length && (
            <CustomPageCard
              pick={picks[CUSTOM_PAGE_ID] ?? { pageId: CUSTOM_PAGE_ID, componentIds: [], variants: {}, interactions: {} }}
              platform={platform}
              styleId={styleId}
              device={device}
              expandedKey={expandedKey}
              playId={playId}
              optionIds={optionIds}
              onToggleComponent={(componentId) => onToggleComponent(CUSTOM_PAGE_ID, componentId)}
              onToggleExpand={onToggleExpand}
              onSelectVariant={(componentId, variantId) => onSelectVariant(CUSTOM_PAGE_ID, componentId, variantId)}
              onToggleOption={onToggleOption}
              onToggleInteraction={(componentId, interactionId) =>
                onToggleInteraction(CUSTOM_PAGE_ID, componentId, interactionId)
              }
              onFocusItem={onFocusItem}
              onOpenDetail={onOpenDetail}
            />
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
                  <span className="text-[13px] font-semibold text-ink">{pickName(lang, pattern)}</span>
                  {lang === 'zh' && (
                    <span className="font-mono text-[9.5px] text-faint">{pattern.nameEn}</span>
                  )}
                  <span className="ml-auto text-[10.5px] text-muted">
                    {t(activeCount === 1 ? 'wizard.component.selectedCountOne' : 'wizard.component.selectedCount', {
                      n: activeCount,
                    })}
                  </span>
                </div>

                <div className="p-3.5">
                  <p className="text-[10.5px] text-faint">{t('componentStep.common')}</p>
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
                      {t('componentStep.noCommon')}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleMore(pageId)}
                    aria-expanded={more}
                    className="mt-3 inline-flex items-center gap-1 text-[11.5px] text-muted transition hover:text-accent"
                  >
                    <ChevronDown size={12} className={cn('transition-transform', more && 'rotate-180')} />
                    {more ? t('componentStep.less') : t('componentStep.more')}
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
                              {pickName(lang, category)}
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
                      <p className="text-[10.5px] text-faint">{t('componentStep.selectedHeader')}</p>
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
                            optionIds={optionIds}
                            onToggleExpand={() => onToggleExpand(key)}
                            onRemove={() => onToggleComponent(pageId, componentId)}
                            onSelectVariant={(variantId) => onSelectVariant(pageId, componentId, variantId)}
                            onToggleOption={(optionId) => onToggleOption(componentId, optionId)}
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
              styleChosen={styleChosen}
              device={device}
              onOpenDetail={onOpenDetail}
            />
          </div>
        </aside>
      </div>
    </section>
  )
}
