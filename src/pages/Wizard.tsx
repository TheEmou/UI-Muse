import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import type { PageSelection, RecipeState } from '@/types'
import { CUSTOM_PAGE_ID } from '@/types'
import { variantMap } from '@/data/variants'
import { optionMap } from '@/data/options'
import { buildPrompt } from '@/lib/prompt'
import { useAppStore } from '@/store/useAppStore'
import { PlatformStep, type WizardPlatform } from '@/components/wizard/PlatformStep'
import { PageStep } from '@/components/wizard/PageStep'
import { StyleStep } from '@/components/wizard/StyleStep'
import { ComponentStep } from '@/components/wizard/ComponentStep'
import { PromptStep } from '@/components/wizard/PromptStep'
import { DetailDrawer } from '@/components/wizard/DetailDrawer'
import { PaletteProvider } from '@/components/preview/palette'
import type { FocusItem } from '@/components/wizard/types'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

const emptyPick = (pageId: string): PageSelection => ({ pageId, componentIds: [], variants: {}, interactions: {} })

const unique = (list: (string | undefined)[]) => [...new Set(list.filter((x): x is string => Boolean(x)))]

/** 悬停多久才切换右侧预览面板 */
const HOVER_FOCUS_DELAY = 260

export function WizardPage() {
  const applyRecipe = useAppStore((s) => s.applyRecipe)
  const existing = useAppStore((s) => s.recipe)
  const { t, list, lang } = useI18n()
  const countLabel = (n: number, zh: string, en: string) =>
    lang === 'en' ? `${n} ${en}${n === 1 ? '' : 's'}` : `${n} 个${zh}`
  const stepTitles = list('wizard.steps')
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState<'forward' | 'back'>('forward')
  const [platform, setPlatform] = useState<WizardPlatform | null>(
    existing.platform === 'web' || existing.platform === 'app' ? existing.platform : null,
  )
  const [styleId, setStyleId] = useState<string | null>(existing.styleIds[0] ?? null)
  const [paletteId, setPaletteId] = useState<string | null>(existing.paletteId ?? null)
  const [note, setNote] = useState('')
  const [pageIds, setPageIds] = useState<string[]>([])
  const [picks, setPicks] = useState<Record<string, PageSelection>>({})
  const [optionIds, setOptionIds] = useState<string[]>(existing.optionIds ?? [])
  const [moreOpen, setMoreOpen] = useState<string[]>([])
  const [expandedKey, setExpandedKey] = useState<string>()
  const [focus, setFocus] = useState<FocusItem | null>(null)
  const [detail, setDetail] = useState<FocusItem | null>(null)
  const [saved, setSaved] = useState(false)

  const pickOf = (pageId: string) => picks[pageId] ?? emptyPick(pageId)
  const setPick = (pageId: string, next: PageSelection) => setPicks((prev) => ({ ...prev, [pageId]: next }))

  // hover 预览防抖：停留够久才切换右侧面板，划过去不会一路刷新
  const focusTimer = useRef<number | null>(null)
  const cancelFocus = useCallback(() => {
    if (focusTimer.current !== null) {
      window.clearTimeout(focusTimer.current)
      focusTimer.current = null
    }
  }, [])
  const focusLater = useCallback(
    (item: FocusItem | null) => {
      cancelFocus()
      if (!item) {
        setFocus(null)
        return
      }
      focusTimer.current = window.setTimeout(() => {
        focusTimer.current = null
        setFocus(item)
      }, HOVER_FOCUS_DELAY)
    },
    [cancelFocus],
  )
  useEffect(() => cancelFocus, [cancelFocus])

  const goStep = (next: number) => {
    cancelFocus()
    setFocus(null)
    setDir(next >= step ? 'forward' : 'back')
    setStep(next)
  }

  const togglePage = (id: string) =>
    setPageIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  // 单选：点已选中的风格即取消，换风格时旧配色自动失效
  const selectStyle = (id: string) => {
    setStyleId((prev) => (prev === id ? null : id))
    setPaletteId(null)
  }

  const selectPalette = (id: string | null) => setPaletteId((prev) => (prev === id ? null : id))

  const toggleMore = (id: string) =>
    setMoreOpen((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const toggleExpand = (key: string) => setExpandedKey((prev) => (prev === key ? undefined : key))

  // 可选项是全局叠加层：组件被移除、变体互斥或可选项互相冲突时一并清掉
  const toggleOption = (componentId: string, id: string) => {
    const option = optionMap[id]
    if (!option || option.componentId !== componentId) return
    setOptionIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      // 新选中的项与已选项若互相冲突，先移出旧的，保证任一时刻不共存
      const conflicts = new Set(option.conflictsWith ?? [])
      const kept = prev.filter(
        (x) =>
          !conflicts.has(x) &&
          !(optionMap[x]?.conflictsWith ?? []).includes(id) &&
          // 密度只能有一档：同一组件换档时替换旧的那一项
          !(
            option.density &&
            optionMap[x]?.componentId === componentId &&
            optionMap[x]?.density &&
            optionMap[x].density !== option.density
          ),
      )
      return [...kept, id]
    })
  }

  const pruneOptions = (keep: (id: string) => boolean) =>
    setOptionIds((prev) => prev.filter(keep))

  const toggleComponent = (pageId: string, id: string) => {
    const pick = pickOf(pageId)
    const active = pick.componentIds.includes(id)
    const nextPick: PageSelection = {
      ...pick,
      componentIds: active ? pick.componentIds.filter((x) => x !== id) : [...pick.componentIds, id],
    }
    setPick(pageId, nextPick)
    if (active) {
      // 同一组件可能出现在多个页面：只有全部页面都移除后才清掉它的可选项
      const stillUsed = Object.entries({ ...picks, [pageId]: nextPick }).some(([pid, pagePick]) =>
        pid === CUSTOM_PAGE_ID
          ? !pageIds.length && pagePick.componentIds.includes(id)
          : pageIds.includes(pid) && pagePick.componentIds.includes(id),
      )
      if (!stillUsed) pruneOptions((optionId) => optionMap[optionId]?.componentId !== id)
    }
    // 新加入的组件默认展开，减少一次点击
    setExpandedKey(active ? undefined : `${pageId}:${id}`)
  }

  const setVariant = (pageId: string, componentId: string, variantId?: string) => {
    const pick = pickOf(pageId)
    const variants = { ...pick.variants }
    const nextInteractions = { ...pick.interactions }
    if (variantId) {
      variants[componentId] = variantId
      // 变体自带的关联交互先落上，用户仍可继续叠加
      const linked = variantMap[variantId]?.interactionId
      if (linked) {
        const current = nextInteractions[componentId] ?? []
        if (!current.includes(linked)) nextInteractions[componentId] = [...current, linked]
      }
      // 与该变体互斥的可选项自动取消
      pruneOptions((optionId) => !(optionMap[optionId]?.excludesVariantIds ?? []).includes(variantId))
    } else {
      delete variants[componentId]
    }
    setPick(pageId, { ...pick, variants, interactions: nextInteractions })
  }

  const toggleInteraction = (pageId: string, componentId: string, interactionId: string) => {
    const pick = pickOf(pageId)
    const current = pick.interactions[componentId] ?? []
    const next = current.includes(interactionId)
      ? current.filter((id) => id !== interactionId)
      : [...current, interactionId]
    const interactions = { ...pick.interactions }
    if (next.length) interactions[componentId] = next
    else delete interactions[componentId]
    setPick(pageId, { ...pick, interactions })
  }

  // 没选页面时按「当前页面」处理：组件步列全部组件，提示词也按自定义页面组织
  const customPage = pageIds.length === 0
  const chosen: PageSelection[] = customPage ? [pickOf(CUSTOM_PAGE_ID)] : pageIds.map(pickOf)
  const recipe: RecipeState = {
    platform: platform ?? 'web',
    styleIds: styleId ? [styleId] : [],
    paletteId,
    componentIds: unique(chosen.flatMap((p) => p.componentIds)),
    variantIds: unique(chosen.flatMap((p) => p.componentIds.map((c) => p.variants[c]))),
    optionIds: unique(optionIds),
    interactionIds: unique(
      chosen.flatMap((p) => p.componentIds.flatMap((c) => p.interactions[c] ?? [])),
    ),
  }

  const prompt = useMemo(
    () => buildPrompt({ recipe, note, pages: chosen, title: '设计规格补充（定调向导）' }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [platform, styleId, paletteId, note, pageIds, picks, optionIds],
  )

  const reset = () => {
    cancelFocus()
    setStep(0)
    setPlatform(null)
    setStyleId(null)
    setPaletteId(null)
    setNote('')
    setPageIds([])
    setPicks({})
    setOptionIds([])
    setMoreOpen([])
    setExpandedKey(undefined)
    setFocus(null)
    setDetail(null)
    setSaved(false)
  }

  const jumpBack = (pageId: string, componentId?: string) => {
    if (componentId) setExpandedKey(`${pageId}:${componentId}`)
    goStep(3)
    // 等第 3 步渲染完再定位到对应组件行
    window.setTimeout(() => {
      document.getElementById(`wiz-row-${pageId}-${componentId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 80)
  }

  const canNext = step === 0 ? platform !== null : true

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-1.5 text-[12px] text-faint transition hover:text-accent">
          <ArrowLeft size={12} /> {t('wizard.back')}
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] text-muted">
          <Sparkles size={11} className="text-accent" /> {t('wizard.badge')}
        </span>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {stepTitles.map((title, index) => (
          <div key={title} className="flex flex-1 flex-col gap-1.5">
            <span
              className="h-1 rounded-full transition-all"
              style={{
                background:
                  index < step
                    ? 'rgb(var(--c-accent))'
                    : index === step
                      ? 'rgb(var(--c-accent) / .55)'
                      : 'rgb(var(--c-line))',
              }}
            />
            <span
              className={cn(
                'text-[10.5px] transition',
                index === step ? 'font-semibold text-accent' : index < step ? 'text-muted' : 'text-faint',
              )}
            >
              {index + 1}. {title}
            </span>
          </div>
        ))}
      </div>

      <PaletteProvider paletteId={paletteId}>
      <div className="mt-8">
        <div
          key={step}
          className={dir === 'forward' ? 'animate-step-in-right' : 'animate-step-in-left'}
        >
        {step === 0 && <PlatformStep platform={platform} onChange={setPlatform} />}

        {step === 1 && (
          <PageStep
            pageIds={pageIds}
            platform={platform ?? 'web'}
            onToggle={togglePage}
            onOpenDetail={(id) => setDetail({ kind: 'page', id })}
          />
        )}

        {step === 2 && (
          <StyleStep
            platform={platform ?? 'web'}
            onEditPlatform={() => goStep(0)}
            styleId={styleId}
            onSelectStyle={selectStyle}
            paletteId={paletteId}
            onSelectPalette={selectPalette}
            note={note}
            onNoteChange={setNote}
          />
        )}

        {step === 3 && (
          <ComponentStep
            pageIds={pageIds}
            picks={picks}
            platform={platform ?? 'web'}
            styleId={styleId ?? 'business'}
            styleChosen={styleId !== null}
            moreOpen={moreOpen}
            expandedKey={expandedKey}
            focus={focus}
            optionIds={optionIds}
            onToggleComponent={toggleComponent}
            onToggleMore={toggleMore}
            onToggleExpand={toggleExpand}
            onSelectVariant={setVariant}
            onToggleOption={toggleOption}
            onToggleInteraction={toggleInteraction}
            onFocusItem={focusLater}
            onFocusCancel={cancelFocus}
            onOpenDetail={setDetail}
          />
        )}

        {step === 4 && (
          <PromptStep
            platform={platform ?? 'web'}
            styleId={styleId ?? 'business'}
            styleChosen={styleId !== null}
            paletteId={paletteId}
            pages={chosen}
            customPage={customPage}
            prompt={prompt}
            variantCount={recipe.variantIds.length}
            optionCount={recipe.optionIds.length}
            optionIds={recipe.optionIds}
            interactionCount={recipe.interactionIds.length}
            saved={saved}
            onSave={() => {
              applyRecipe(recipe)
              setSaved(true)
            }}
            onReset={reset}
            onJump={jumpBack}
          />
        )}
        </div>
      </div>
      </PaletteProvider>

      {/* 底部导航：吸附视口底部，长内容滚动时按钮始终可点 */}
      {step < 4 && (
        <div
          className="sticky bottom-0 z-30 -mx-4 mt-10 border-t border-line px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6"
          style={{ background: 'rgb(var(--c-canvas) / 0.92)' }}
        >
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className={cn('btn-ghost shrink-0', step === 0 && 'pointer-events-none opacity-40')}
            >
              <ArrowLeft size={14} /> {t('wizard.prev')}
            </button>
            <div className="flex min-w-0 items-center gap-3">
              {step === 3 && (
                <span className="hidden truncate text-[11px] text-faint sm:inline">
                  {t('wizard.summary', {
                    pages: customPage ? t('wizard.component.customPageName') : countLabel(pageIds.length, '页面', 'page'),
                    components: countLabel(recipe.componentIds.length, '组件', 'component'),
                    variants: countLabel(recipe.variantIds.length, '变体', 'variant'),
                    interactions: countLabel(recipe.interactionIds.length, '交互', 'interaction'),
                  })}
                </span>
              )}
              <button
                type="button"
                onClick={() => goStep(Math.min(4, step + 1))}
                disabled={!canNext}
                title={step === 2 && !styleId ? t('wizard.style.skipNote') : undefined}
                className={cn('btn-primary shrink-0', !canNext && 'pointer-events-none opacity-40')}
              >
                {step === 3
                  ? t('wizard.generate')
                  : step === 1 && !pageIds.length
                    ? t('wizard.component.customPageNext')
                    : step === 2 && !styleId
                      ? t('wizard.style.skip')
                      : t('wizard.next')}{' '}
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      <DetailDrawer
        item={detail}
        styleId={styleId ?? 'business'}
        device={platform === 'app' ? 'mobile' : 'desktop'}
        onClose={() => setDetail(null)}
        onOpenDetail={setDetail}
      />
    </div>
  )
}
