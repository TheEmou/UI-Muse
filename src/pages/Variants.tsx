import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react'
import type { PlatformScope, VariantFamily } from '@/types'
import { variantFamilyLabels } from '@/types'
import { designVariants } from '@/data/variants'
import { tagLabel } from '@/data/en/tags'
import { componentMap } from '@/data/components'
import { interactionMap } from '@/data/interactions'
import { VariantPreview } from '@/components/preview'
import { CardActions } from '@/components/ui/CardActions'
import { PreviewToolbar } from '@/components/ui/PreviewToolbar'
import { buildVariantPrompt } from '@/lib/prompt'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { labelsFor } from '@/i18n/labels'
import { cn } from '@/lib/utils'

const inScope = (platforms: string[], scope: PlatformScope) => {
  if (scope === 'all') return true
  if (scope === 'web') return platforms.includes('web')
  return platforms.includes('ios') || platforms.includes('android')
}

const families = Object.keys(variantFamilyLabels) as VariantFamily[]

function VariantRow({ variants }: { variants: typeof designVariants }) {
  const scroller = useRef<HTMLDivElement>(null)
  const { t, lang } = useI18n()
  const previewStyleId = useAppStore((s) => s.previewStyleId)
  const labels = labelsFor(lang)
  const scroll = (direction: 1 | -1) => {
    scroller.current?.scrollBy({ left: direction * 320, behavior: 'smooth' })
  }

  return (
    <div className="group relative">
      <button
        onClick={() => scroll(-1)}
        aria-label={t('variants.scrollLeft')}
        className="absolute -left-3 top-[92px] z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-line bg-surface text-muted shadow-card transition hover:text-accent lg:flex"
      >
        <ChevronLeft size={13} />
      </button>
      <button
        onClick={() => scroll(1)}
        aria-label={t('variants.scrollRight')}
        className="absolute -right-3 top-[92px] z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-line bg-surface text-muted shadow-card transition hover:text-accent lg:flex"
      >
        <ChevronRight size={13} />
      </button>

      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {variants.map((variant) => {
          return (
            <article
              key={variant.id}
              id={`variant-${variant.id}`}
              className="relative flex w-[286px] scroll-mt-60 lg:scroll-mt-52 xl:scroll-mt-32 shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/40 hover:shadow-lift sm:w-[300px]"
            >
              <div className="relative flex h-[192px] items-center justify-center overflow-hidden border-b border-line bg-canvas p-3">
                <div className="h-full w-[260px] overflow-hidden rounded-lg border border-line bg-surface">
                  <VariantPreview id={variant.id} styleId={previewStyleId} scale={0.9} />
                </div>
                {variant.animated && (
                  <span className="absolute right-2 top-2 rounded bg-accent/90 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                    {t('variants.animated')}
                  </span>
                )}
                <span className="absolute left-2 top-2 rounded bg-canvas/75 px-1.5 py-0.5 text-[9px] text-ink/60 backdrop-blur-sm">
                  {labels.family[variant.family]}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-[13px] font-semibold text-ink">
                      {lang === 'en' ? variant.nameEn : variant.name}
                    </h3>
                    {lang === 'zh' && (
                      <p className="truncate font-mono text-[9.5px] text-faint">{variant.nameEn}</p>
                    )}
                  </div>
                </div>
                <p className="mt-1.5 line-clamp-2 min-h-[36px] text-[11px] leading-[18px] text-muted">
                  {variant.summary}
                </p>
                {variant.interactionId && (
                  <Link
                    to={`/interactions?interaction=${variant.interactionId}`}
                    className="mt-2 block truncate text-[10px] leading-4 text-accent hover:underline"
                  >
                    {t('variants.relatedInteraction', {
                      name:
                        (lang === 'en'
                          ? interactionMap[variant.interactionId]?.nameEn
                          : interactionMap[variant.interactionId]?.name) ?? variant.interactionId,
                    })}
                  </Link>
                )}
                <div className="mt-auto flex items-end justify-between gap-2 pt-2.5">
                  <div className="flex min-w-0 gap-1 overflow-hidden">
                    {variant.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="chip !px-1.5 !py-0.5 !text-[9.5px]">
                        #{tagLabel(tag, lang)}
                      </span>
                    ))}
                  </div>
                  <CardActions
                    className="shrink-0"
                    text={buildVariantPrompt(variant.id)}
                    label={t('variants.copy')}
                    kind="variant"
                    id={variant.id}
                  />
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export function VariantsPage() {
  const [params, setParams] = useSearchParams()
  const paramScope = params.get('scope')
  const scope: PlatformScope = paramScope === 'web' || paramScope === 'app' ? paramScope : 'all'
  // 旧链接里的 family=density 是「信息承载」改名前的写法，重定向到新值
  const rawFamily = params.get('family') === 'density' ? 'content' : params.get('family')
  const paramFamily = rawFamily as VariantFamily | null
  const family = paramFamily && Object.prototype.hasOwnProperty.call(variantFamilyLabels, paramFamily) ? paramFamily : 'all'
  const componentFilter = params.get('component') ?? ''
  const targetVariant = params.get('variant') ?? ''
  const [activeComponent, setActiveComponent] = useState(componentFilter)
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next, { replace: true })
  }

  const grouped = useMemo(() => {
    const filtered = designVariants.filter(
      (variant) =>
        inScope(variant.platforms, scope) &&
        (family === 'all' || variant.family === family) &&
        (!componentFilter || variant.componentId === componentFilter),
    )
    const map = new Map<string, typeof designVariants>()
    filtered.forEach((variant) => {
      const list = map.get(variant.componentId) ?? []
      list.push(variant)
      map.set(variant.componentId, list)
    })
    return [...map.entries()]
  }, [scope, family, componentFilter])

  useEffect(() => {
    if (!targetVariant) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(`variant-${targetVariant}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
    return () => cancelAnimationFrame(frame)
  }, [targetVariant, grouped])

  useEffect(() => {
    if (grouped.length && !grouped.some(([id]) => id === activeComponent)) {
      setActiveComponent(grouped[0][0])
    }
  }, [grouped, activeComponent])

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-variant-section]')
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActiveComponent(visible.target.getAttribute('data-variant-section') ?? '')
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [grouped])

  const jumpTo = (componentId: string) => {
    setActiveComponent(componentId)
    document.getElementById(`variants-${componentId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="shell py-10">
      <div className="max-w-2xl">
        <p className="label-xs">Shape Variants</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[32px]">
          {t('variants.title')}
        </h1>
        <p className="mt-3 text-[13.5px] leading-7 text-muted">
          {t('variants.desc1')}
          {lang === 'en' ? ' ' : ''}
          {t('variants.desc2')}
        </p>
      </div>

      <PreviewToolbar
        scope={scope}
        onScopeChange={(next) => update({ scope: next === 'all' ? undefined : next, variant: undefined })}
        trailing={
          <p className="hidden text-[11px] text-faint sm:block">
            {t('variants.count', {
              n: grouped.reduce((sum, [, list]) => sum + list.length, 0),
              total: designVariants.length,
              families: families.length,
            })}
          </p>
        }
      >
        <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-faint">
          {t('variants.family')}
        </span>
        <button
          onClick={() => update({ family: 'all', variant: undefined })}
          aria-pressed={family === 'all'}
          className={cn(
            'rounded-full border px-2.5 py-1 text-[11.5px] transition',
            family === 'all'
              ? 'border-accent bg-accent-soft font-medium text-accent'
              : 'border-line text-muted hover:text-ink',
          )}
        >
          {t('variants.familyAll')}
        </button>
        {families.map((id) => {
          const count = designVariants.filter(
            (v) => v.family === id && inScope(v.platforms, scope),
          ).length
          return (
            <button
              key={id}
              onClick={() => update({ family: id, variant: undefined })}
              aria-pressed={family === id}
              title={labels.familyDesc[id]}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11.5px] transition',
                family === id
                  ? 'border-accent bg-accent-soft font-medium text-accent'
                  : 'border-line text-muted hover:text-ink',
              )}
            >
              {labels.family[id]}
              <span className="ml-1 text-[10px] opacity-60">{count}</span>
            </button>
          )
        })}
        {family !== 'all' && (
          <span className="ml-1 hidden text-[11px] text-faint lg:inline">{labels.familyDesc[family]}</span>
        )}
      </PreviewToolbar>

      {componentFilter && (
        <div className="mt-4 flex items-center gap-2 text-[12px] text-muted">
          {t('variants.viewing', {
            name:
              (lang === 'zh' ? componentMap[componentFilter]?.nameCn : componentMap[componentFilter]?.name) ??
              componentFilter,
          })}
          <button onClick={() => update({ component: undefined, variant: undefined })} className="rounded-full border border-line px-2 py-0.5 text-[10px] hover:text-accent">
            {t('variants.viewAllComponents')}
          </button>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[184px_minmax(0,1fr)]">
        {/* 左侧组件竖向导航 */}
        <aside className="hidden lg:block">
          <div className="sticky top-52 xl:top-32">
            <p className="label-xs mb-2">{t('variants.componentNav')}</p>
            <nav className="max-h-[calc(100vh-11rem)] space-y-0.5 overflow-y-auto pr-1 [scrollbar-width:thin]">
              {grouped.map(([componentId, list]) => {
                const component = componentMap[componentId]
                const active = activeComponent === componentId
                return (
                  <button
                    key={componentId}
                    onClick={() => jumpTo(componentId)}
                    className={cn(
                      'flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12px] transition',
                      active ? 'bg-accent-soft font-medium text-accent' : 'text-muted hover:bg-elevated hover:text-ink',
                    )}
                  >
                    <span className={`h-3 w-px ${active ? 'bg-accent' : 'bg-line'}`} />
                    <span className={cn('min-w-0 flex-1 truncate text-[11.5px]', lang === 'en' && 'font-mono')}>
                      {lang === 'zh' ? component?.nameCn : component?.name}
                    </span>
                    <span className="text-[9.5px] opacity-60">{list.length}</span>
                  </button>
                )
              })}
            </nav>
            <div className="mt-4 rounded-xl border border-dashed border-line p-3">
              <p className="text-[10.5px] leading-4 text-faint">{t('variants.sideNote')}</p>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          {/* 移动端组件横向导航 */}
          <div className="mb-4 flex gap-1.5 overflow-x-auto pb-1 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {grouped.map(([componentId, list]) => {
              const component = componentMap[componentId]
              const active = activeComponent === componentId
              return (
                <button
                  key={componentId}
                  onClick={() => jumpTo(componentId)}
                  className={cn(
                    'shrink-0 rounded-full border px-2.5 py-1 text-[11px] transition',
                    active
                      ? 'border-accent bg-accent-soft font-medium text-accent'
                      : 'border-line text-muted',
                  )}
                >
                  {lang === 'zh' ? component?.nameCn : component?.name}
                  <span className="ml-1 text-[9px] opacity-60">{list.length}</span>
                </button>
              )
            })}
          </div>

          <div className="space-y-9">
            {grouped.map(([componentId, list]) => {
              const component = componentMap[componentId]
              return (
                <section
                  key={componentId}
                  id={`variants-${componentId}`}
                  data-variant-section={componentId}
                  className="scroll-mt-60 lg:scroll-mt-52 xl:scroll-mt-32"
                >
                  <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h2 className="font-mono text-[16px] font-semibold text-ink">{component?.name}</h2>
                      {lang === 'zh' && <span className="text-[11.5px] text-muted">{component?.nameCn}</span>}
                      <span className="chip !py-0.5">{t('variants.groupCount', { n: list.length })}</span>
                    </div>
                    <Link
                      to={`/component/${componentId}`}
                      className="flex items-center gap-1 text-[11px] text-faint transition hover:text-accent"
                    >
                      {t('variants.detail')} <ArrowRight size={10} />
                    </Link>
                  </div>
                  <VariantRow variants={list} />
                </section>
              )
            })}
          </div>

          {grouped.length === 0 && (
            <div className="rounded-2xl border border-dashed border-line py-16 text-center text-[13px] text-muted">
              {t('variants.empty')}
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
            <div>
              <p className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                <Layers size={14} className="text-accent" /> {t('variants.ctaTitle')}
              </p>
              <p className="mt-1 text-[12px] text-muted">{t('variants.ctaDesc')}</p>
            </div>
            <Link to="/wizard" className="btn-primary">
              {t('variants.ctaAction')} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
