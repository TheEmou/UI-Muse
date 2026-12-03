import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Check, ChevronRight, Copy, Heart, Info, Sparkles } from 'lucide-react'
import { ComponentPreview } from '@/components/preview'
import { VariantPreview } from '@/components/preview'
import { PreviewThumb } from '@/components/preview/PreviewThumb'
import { InteractionDemo } from '@/components/preview/InteractionDemo'
import { ComponentCard } from '@/components/ui/ComponentCard'
import { CopyButton } from '@/components/ui/CopyButton'
import { RecipeToggle } from '@/components/ui/RecipeToggle'
import { CardActions } from '@/components/ui/CardActions'
import { componentMap, getComponent, namingOf, relatedOf } from '@/data/components'
import { variantsOf } from '@/data/variants'
import { optionsOf } from '@/data/options'
import { densityLevels } from '@/data/density'
import { guidelines } from '@/data/guidelines'
import { semanticsOf } from '@/data/componentSemantics'
import { interactionsForComponent } from '@/data/interactions'
import { buildComponentPrompt, buildInteractionPrompt, buildOptionPrompt, buildVariantPrompt } from '@/lib/prompt'
import { categoryMap } from '@/data/categories'
import { designStyles, getStyle } from '@/data/styles'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import { cn, namingValue } from '@/lib/utils'
import { SHOW_FAVORITES } from '@/lib/uiFlags'

export function ComponentDetailPage() {
  const { id = '' } = useParams()
  const component = getComponent(id)
  const previewStyleId = useAppStore((s) => s.previewStyleId)
  const setPreviewStyle = useAppStore((s) => s.setPreviewStyle)
  const [activeStyle, setActiveStyle] = useState(previewStyleId)
  const [previewMode, setPreviewMode] = useState<'style' | 'variant'>('style')
  const [activeVariantId, setActiveVariantId] = useState('')
  const [copied, setCopied] = useState(false)
  const favorites = useAppStore((s) => s.favorites)
  const toggleFavorite = useAppStore((s) => s.toggleFavorite)
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)

  useEffect(() => {
    if (component) {
      setActiveStyle(previewStyleId)
      setPreviewMode('style')
      setActiveVariantId('')
    }
  }, [component, previewStyleId])

  useEffect(() => {
    if (!component || !window.location.hash.startsWith('#option-')) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [component])

  const namingRows = useMemo(() => (component ? namingOf(component) : []), [component])

  if (!component) {
    return (
      <div className="shell py-24 text-center">
        <p className="font-mono text-sm text-faint">404 / Component Not Found</p>
        <h1 className="mt-3 text-2xl font-semibold">{t('detail.notFoundTitle')}</h1>
        <p className="mt-2 text-sm text-muted">
          {t('detail.notFoundDesc', { n: Object.keys(componentMap).length })}
        </p>
        <Link to="/components" className="btn-primary mt-6">
          {t('detail.backToLibrary')}
        </Link>
      </div>
    )
  }

  const category = categoryMap[component.category]
  const isFavorite = favorites.includes(component.id)
  const related = relatedOf(component)
  const semantics = semanticsOf(component.id)
  const variants = variantsOf(component.id)
  const options = optionsOf(component.id)
  const currentVariant = variants.find((v) => v.id === activeVariantId) ?? variants[0]
  const interactions = interactionsForComponent(component.id)
  const pitfalls = guidelines.filter((item) => item.componentId === component.id)
  const style = getStyle(activeStyle)
  const subCategory = category?.children.find((c) => c.id === component.subCategory)

  const copyName = async () => {
    try {
      await navigator.clipboard.writeText(component.name)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="shell py-8 lg:py-10">
      <nav className="flex flex-wrap items-center gap-1.5 text-[11px] text-faint">
        <Link to="/" className="transition hover:text-accent">
          {t('common.home')}
        </Link>
        <ChevronRight size={10} />
        <Link to="/components" className="transition hover:text-accent">
          {t('nav.components')}
        </Link>
        <ChevronRight size={10} />
        <Link to={`/components?category=${component.category}`} className="transition hover:text-accent">
          {labels.category[component.category] ?? category?.name}
        </Link>
        <ChevronRight size={10} />
        <span className="text-muted">{component.name}</span>
      </nav>

      <header className="mt-4 flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
              {component.name}
            </h1>
            {lang === 'zh' && <span className="text-[15px] text-muted">{component.nameCn}</span>}
            <button
              onClick={copyName}
              className={cn(
                'flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] transition',
                copied ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600' : 'border-line text-muted hover:text-ink',
              )}
            >
              {copied ? <Check size={11} /> : <Copy size={11} />}
              {copied ? t('common.copied') : t('detail.copyName')}
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="chip">{labels.category[component.category] ?? category?.name}</span>
            <span className="chip">{subCategory ? pickName(lang, subCategory) : t('detail.general')}</span>
            <span className="chip">{labels.complexity[component.complexity]}</span>
            {component.platforms.map((platform) => (
              <span key={platform} className="chip">
                {labels.platform[platform]}
              </span>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-[13.5px] leading-7 text-muted">{component.description}</p>
          {lang === 'zh' && (
            <p className="mt-2 text-[12px] text-faint">
              {t('detail.alias', { list: component.aliases.join(' · ') || '—' })}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CopyButton text={buildComponentPrompt(component.id)} label={t('detail.copySpec')} />
          <RecipeToggle kind="component" id={component.id} />
          {SHOW_FAVORITES && (
            <button
              onClick={() => toggleFavorite(component.id)}
              className={cn(
                'flex items-center gap-2 rounded-xl border px-4 py-2 text-[13px] font-medium transition',
                isFavorite
                  ? 'border-accent/40 bg-accent-soft text-accent'
                  : 'border-line bg-surface text-ink hover:border-accent/40',
              )}
            >
              <Heart size={14} fill={isFavorite ? 'currentColor' : 'none'} />
              {isFavorite ? t('detail.favorited') : t('detail.favorite')}
            </button>
          )}
        </div>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          {/* 多风格 / 多形态预览 */}
          <section className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5">
              <div className="flex items-center gap-1 rounded-lg bg-elevated p-0.5">
                <button
                  onClick={() => setPreviewMode('style')}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-[11.5px] font-medium transition',
                    previewMode === 'style' ? 'bg-surface text-ink shadow-card' : 'text-muted hover:text-ink',
                  )}
                >
                  {t('detail.styleVariants')} <span className="ml-0.5 text-[10px] text-faint">{designStyles.length}</span>
                </button>
                {variants.length > 0 && (
                  <button
                    onClick={() => setPreviewMode('variant')}
                    className={cn(
                      'rounded-md px-2.5 py-1 text-[11.5px] font-medium transition',
                      previewMode === 'variant' ? 'bg-surface text-ink shadow-card' : 'text-muted hover:text-ink',
                    )}
                  >
                    {t('detail.shapeVariants')} <span className="ml-0.5 text-[10px] text-faint">{variants.length}</span>
                  </button>
                )}
              </div>
              <span className="text-[11px] text-faint">
                {t('detail.current', {
                  name:
                    previewMode === 'style'
                      ? pickName(lang, style)
                      : currentVariant
                        ? pickName(lang, currentVariant)
                        : '',
                })}
              </span>
            </div>

            <div className="relative h-[300px] w-full sm:h-[340px]">
              {previewMode === 'style' || !currentVariant ? (
                <ComponentPreview id={component.id} styleId={style.id} scale={1.5} />
              ) : (
                <VariantPreview id={currentVariant.id} styleId={style.id} scale={1.45} />
              )}
            </div>

            {previewMode === 'style' || !currentVariant ? (
              <div className="flex gap-2 overflow-x-auto border-t border-line p-3">
                {designStyles.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveStyle(item.id)
                      setPreviewStyle(item.id)
                    }}
                    className={cn(
                      'group relative h-[104px] w-[136px] shrink-0 overflow-hidden rounded-xl border transition',
                      activeStyle === item.id
                        ? 'border-accent ring-2 ring-accent/20'
                        : 'border-line hover:border-accent/40',
                    )}
                    aria-label={t('detail.ariaStyle', { name: pickName(lang, item) })}
                  >
                    <div className="absolute inset-0">
                      <ComponentPreview id={component.id} styleId={item.id} scale={0.46} />
                    </div>
                    <span
                      className={cn(
                        'absolute inset-x-0 bottom-0 truncate px-1.5 py-1 text-[10px] backdrop-blur-sm',
                        activeStyle === item.id ? 'bg-accent text-white' : 'bg-canvas/75 text-ink/80',
                      )}
                    >
                      {pickName(lang, item)}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <>
                <div className="flex gap-2 overflow-x-auto border-t border-line p-3">
                  {variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => {
                        setActiveVariantId(variant.id)
                        setPreviewMode('variant')
                      }}
                      className={cn(
                        'group relative h-[104px] w-[136px] shrink-0 overflow-hidden rounded-xl border transition',
                        currentVariant.id === variant.id
                          ? 'border-accent ring-2 ring-accent/20'
                          : 'border-line hover:border-accent/40',
                      )}
                      aria-label={t('detail.ariaVariant', { name: pickName(lang, variant) })}
                    >
                      <div className="absolute inset-0">
                        <VariantPreview id={variant.id} styleId={style.id} scale={0.42} />
                      </div>
                      <span
                        className={cn(
                          'absolute inset-x-0 bottom-0 truncate px-1.5 py-1 text-[10px] backdrop-blur-sm',
                          currentVariant.id === variant.id ? 'bg-accent text-white' : 'bg-canvas/75 text-ink/80',
                        )}
                      >
                        {pickName(lang, variant)}
                      </span>
                      {variant.animated && (
                        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-start justify-between gap-3 border-t border-line bg-elevated/50 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] leading-5 text-muted">{currentVariant.summary}</p>
                    <p className="mt-1.5 text-[10.5px] leading-4 text-faint">
                      {currentVariant.behaviors.join(' → ')}
                    </p>
                  </div>
                  <CardActions
                    className="shrink-0"
                    text={buildVariantPrompt(currentVariant.id)}
                    label={t('detail.copyVariant')}
                    kind="variant"
                    id={currentVariant.id}
                  />
                </div>
              </>
            )}
          </section>

          {/* 可选项：与变体正交的能力开关 */}
          {options.length > 0 && (
            <section className="rounded-2xl border border-line bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-semibold text-ink">{t('detail.optionsTitle')}</span>
                  <span className="chip">{options.length}</span>
                </div>
                <span className="text-[11px] text-faint">{t('componentStep.optionsHint')}</span>
              </div>
              <p className="px-4 pt-3 text-[11.5px] leading-5 text-muted">{t('detail.optionsDesc')}</p>
              {options.some((option) => option.density) && (
                <div className="mx-4 mt-3 rounded-xl border border-line bg-canvas px-3 py-2.5">
                  <p className="text-[10.5px] font-medium text-ink/75">{t('detail.densityTitle')}</p>
                  <div className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] sm:grid-cols-4">
                    {densityLevels.map((level) => {
                      const active = options.some((option) => option.density === level.level)
                      return (
                        <div
                          key={level.level}
                          className={cn(
                            'rounded-md px-1.5 py-1',
                            active ? 'bg-accent-soft/60 text-accent' : 'text-muted',
                          )}
                        >
                          <span className="font-medium">{labels.density[level.level]}</span>
                          <span className="ml-1 text-[9px] text-faint">
                            {t('detail.densitySizes', { row: level.rowHeight, control: level.controlHeight })}
                          </span>
                          <p className="mt-0.5 text-[9px] leading-3.5 text-faint">
                            {t('detail.densityCell', { font: level.fontSize, gap: level.gap })}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                  <p className="mt-1.5 text-[9.5px] leading-4 text-faint">{t('detail.densityNote')}</p>
                </div>
              )}
              <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
                {options.map((option) => (
                  <article
                    key={option.id}
                    id={`option-${option.id}`}
                    className="flex h-full flex-col scroll-mt-24 overflow-hidden rounded-xl border border-line bg-canvas transition hover:border-accent/30 hover:shadow-card"
                  >
                    <div className="h-[128px] shrink-0 border-b border-line bg-surface/60">
                      <PreviewThumb kind="option" id={option.id} styleId={activeStyle} />
                    </div>
                    <div className="flex flex-1 flex-col p-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-ink">
                          {pickName(lang, option)}
                        </h3>
                        {option.defaultOn && (
                          <span className="shrink-0 rounded border border-accent/30 bg-accent-soft/40 px-1.5 py-0.5 text-[9px] text-accent">
                            {t('detail.optionsDefaultOn')}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[9.5px] text-faint">{labels.optionCategory[option.category]}</p>
                      {option.requires?.length ? (
                        <p className="mt-1 text-[9.5px] leading-4 text-faint">
                          <span className="text-muted">{t('detail.optionsRequires')}</span>
                          {' · '}
                          {option.requires.map((id) => labels.optionRequirement[id]).join(' / ')}
                        </p>
                      ) : null}
                      {option.density ? (
                        <p className="mt-0.5 text-[9.5px] leading-4 text-faint">
                          <span className="text-muted">{t('detail.optionsDensity')}</span>
                          {' · '}
                          {labels.density[option.density]}
                        </p>
                      ) : null}
                      <p className="mt-1.5 line-clamp-2 min-h-[40px] text-[10.5px] leading-5 text-muted">
                        {option.summary}
                      </p>
                      <p
                        className="mt-1.5 truncate text-[9.5px] text-faint"
                        title={option.features.join(lang === 'en' ? ' / ' : '、')}
                      >
                        {option.features.join(' · ')}
                      </p>
                      <CardActions
                        className="mt-auto border-t border-line pt-2.5"
                        text={buildOptionPrompt(option.id)}
                        label={t('detail.copyOption')}
                        kind="option"
                        id={option.id}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* 避坑：以本组件为主归属的检查项 */}
          {pitfalls.length > 0 && (
            <section className="rounded-2xl border border-line bg-surface">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-semibold text-ink">{t('detail.pitfallsTitle')}</span>
                  <span className="chip">{pitfalls.length}</span>
                </div>
                <Link to="/guidelines" className="flex items-center gap-1 text-[11px] text-muted hover:text-accent">
                  {t('detail.pitfallsAll')} <ArrowUpRight size={11} />
                </Link>
              </div>
              <p className="px-4 pt-3 text-[11.5px] leading-5 text-muted">{t('detail.pitfallsDesc')}</p>
              <div className="grid gap-3 p-4 sm:grid-cols-2">
                {pitfalls.map((item) => (
                  <article key={item.id} className="flex flex-col rounded-xl border border-line bg-canvas p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/guidelines?guide=${item.id}`}
                        className="min-w-0 text-[12.5px] font-semibold leading-5 text-ink transition hover:text-accent"
                      >
                        {item.title}
                      </Link>
                      <span
                        className={cn(
                          'shrink-0 rounded border px-1 py-px text-[9px] font-medium',
                          item.severity === 'critical'
                            ? 'border-red-500/40 bg-red-500/15 text-red-600'
                            : item.severity === 'high'
                              ? 'border-red-500/25 bg-red-500/10 text-red-500'
                              : item.severity === 'medium'
                                ? 'border-amber-500/25 bg-amber-500/10 text-amber-600'
                                : 'border-line bg-elevated text-muted',
                        )}
                      >
                        {labels.severity[item.severity]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-5 text-muted">{item.recommendation}</p>
                    <ul className="mt-2 space-y-1">
                      {item.do.slice(0, 2).map((line) => (
                        <li key={line} className="flex gap-1.5 text-[10.5px] leading-5 text-faint">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
                          {line}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* 命名对照 */}
          <section className="rounded-2xl border border-line bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-semibold text-ink">{t('detail.namingTable')}</span>
                <span className="chip">{t('detail.sixSystems')}</span>
              </div>
              <Link to="/naming" className="flex items-center gap-1 text-[11px] text-muted hover:text-accent">
                {t('detail.viewFull')} <ArrowUpRight size={11} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-[12.5px]">
                <thead>
                  <tr className="border-b border-line text-[11px] uppercase tracking-wider text-faint">
                    <th className="px-4 py-2.5 font-medium">{t('detail.thSystem')}</th>
                    <th className="px-4 py-2.5 font-medium">{t('detail.thName')}</th>
                    <th className="px-4 py-2.5 font-medium">{t('detail.thDiff')}</th>
                  </tr>
                </thead>
                <tbody>
                  {namingRows.map((row) => (
                    <tr key={row.id} className="border-b border-line/70 last:border-0">
                      <td className="px-4 py-2.5 text-muted">{row.label}</td>
                      <td className="px-4 py-2.5 font-mono text-[12.5px] text-ink">{namingValue(row.value, lang)}</td>
                      <td className="px-4 py-2.5">
                        {row.status === 'unknown' ? (
                          <span className="italic text-faint">{t('detail.pending')}</span>
                        ) : row.absent ? (
                          <span className="text-faint">{t('detail.noneInSystem')}</span>
                        ) : row.differs ? (
                          <span className="text-amber-600 dark:text-amber-400">{t('detail.namingDiff')}</span>
                        ) : (
                          <span className="text-faint">{t('detail.namingSame')}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="flex items-start gap-1.5 border-t border-line px-4 py-3 text-[11px] leading-5 text-faint">
              <Info size={12} className="mt-0.5 shrink-0" />
              {t('detail.namingNote')}
            </p>
          </section>
        </div>

        {/* 右侧信息 */}
        <aside className="space-y-4">
          <section className="rounded-2xl border border-line bg-surface p-4">
            <p className="label-xs">Standard Name</p>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2.5">
              <code className="font-mono text-[15px] font-semibold text-ink">{component.name}</code>
              <button
                onClick={copyName}
                className="text-faint transition hover:text-accent"
                aria-label={t('detail.copyStandard')}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
            <dl className="mt-3 space-y-2 text-[12px]">
              {[
                ...(lang === 'zh' ? [[t('detail.metaCn'), component.nameCn] as [string, string]] : []),
                [t('detail.metaCategory'), labels.category[component.category] ?? category?.name ?? '—'],
                [t('detail.metaSubCategory'), subCategory ? pickName(lang, subCategory) : '—'],
                [t('detail.metaPlatforms'), component.platforms.map((p) => labels.platform[p]).join(' / ')],
                [t('detail.metaLevel'), labels.complexity[component.complexity]],
                [t('detail.metaStyles'), t('detail.countKinds', { n: component.variants.length })],
                [
                  t('detail.metaVariants'),
                  variants.length ? t('detail.countKinds', { n: variants.length }) : '—',
                ],
              ].map(([key, value]) => (
                <div key={key} className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 text-faint">{key}</dt>
                  <dd className="text-right text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-4">
            <p className="label-xs">{t('detail.useCases')}</p>
            <ul className="mt-2 space-y-2">
              {component.useCases.map((useCase) => (
                <li key={useCase} className="flex items-start gap-2 text-[12.5px] leading-5 text-muted">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {useCase}
                </li>
              ))}
            </ul>
          </section>

          {(component.anatomy || semantics?.parts) && (
            <section className="rounded-2xl border border-line bg-surface p-4">
              <p className="label-xs">{t('detail.anatomy')}</p>
              {semantics?.parts ? (
                <ul className="mt-2.5 space-y-2">
                  {semantics.parts.map((part) => (
                    <li key={part.name} className="text-[11.5px] leading-5">
                      <span className="flex flex-wrap items-baseline gap-1.5">
                        <span className="font-medium text-ink">{part.name}</span>
                        {part.role && (
                          <code className="rounded border border-line bg-canvas px-1 py-0.5 font-mono text-[9.5px] text-faint">
                            {part.role}
                          </code>
                        )}
                      </span>
                      {part.desc && <span className="mt-0.5 block text-faint">{part.desc}</span>}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {component.anatomy!.map((part) => (
                    <span key={part} className="chip">
                      {part}
                    </span>
                  ))}
                </div>
              )}
            </section>
          )}

          <section className="rounded-2xl border border-dashed border-line p-4">
            <p className="label-xs">{t('detail.componentStates')}</p>
            <p className="mt-2 text-[11.5px] leading-5 text-muted">{t('detail.statesNote')}</p>
            <Link
              to={`/states?category=${component.category}`}
              className="mt-2 inline-flex items-center gap-1 text-[11px] text-accent hover:underline"
            >
              {t('detail.viewStates')} <ArrowUpRight size={11} />
            </Link>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between">
              <p className="label-xs">{t('detail.stylePalette')}</p>
              <Link to={`/styles/${style.id}`} className="text-[10.5px] text-muted hover:text-accent">
                {pickName(lang, style)} →
              </Link>
            </div>
            <div className="mt-3 flex overflow-hidden rounded-lg border border-line">
              {[
                style.colorPalette.primary,
                style.colorPalette.secondary,
                style.colorPalette.background,
                style.colorPalette.surface,
              ].map((color) => (
                <div key={color} className="h-9 flex-1" style={{ background: color }}>
                  <span className="hidden">{color}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] leading-5 text-faint">{style.fontHint}</p>
          </section>

          <section className="rounded-2xl border border-dashed border-line p-4">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
              <Sparkles size={13} className="text-accent" /> {t('detail.namingAdvice')}
            </p>
            <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
              {t('detail.namingAdviceBody', { name: component.name })}
            </p>
          </section>
        </aside>
      </div>

      {variants.length > 0 && (
        <section className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface px-4 py-3">
          <p className="text-[12px] text-muted">{t('detail.variantsHint')}</p>
          <Link
            to={`/variants?component=${component.id}`}
            className="flex items-center gap-1 text-[12px] text-accent hover:underline"
          >
            {t('detail.goVariantLibrary')} <ArrowUpRight size={12} />
          </Link>
        </section>
      )}

      {semantics && (
        <section className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="label-xs">Keyboard &amp; ARIA</p>
              <h2 className="section-title mt-2">{t('detail.semanticsTitle')}</h2>
              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-6 text-muted">
                {t('detail.semanticsDesc')}
              </p>
            </div>
            <span className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] text-muted">
              {semantics.role}
            </span>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
            <div className="self-start rounded-2xl border border-line bg-surface p-4">
              <p className="label-xs">{t('detail.keyboardTitle')}</p>
              <table className="mt-3 w-full border-collapse text-left text-[12px]">
                <thead>
                  <tr className="text-[10px] uppercase tracking-wider text-faint">
                    <th className="w-[38%] border-b border-line pb-2 font-medium">{t('detail.keyboardKeys')}</th>
                    <th className="border-b border-line pb-2 font-medium">{t('detail.keyboardAction')}</th>
                  </tr>
                </thead>
                <tbody>
                  {semantics.keyboard.map((row) => (
                    <tr key={row.keys} className="align-top">
                      <td className="border-b border-line/60 py-2 pr-3">
                        <kbd className="rounded border border-line bg-canvas px-1.5 py-0.5 font-mono text-[10.5px] text-ink">
                          {row.keys}
                        </kbd>
                      </td>
                      <td className="border-b border-line/60 py-2 text-muted">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-surface p-4">
                <p className="label-xs">{t('detail.focusTitle')}</p>
                <p className="mt-2 text-[12px] leading-6 text-muted">{semantics.focus}</p>
                {semantics.roleNote && (
                  <p className="mt-2 border-t border-line pt-2 text-[11px] leading-5 text-faint">
                    {semantics.roleNote}
                  </p>
                )}
              </div>
              <div className="rounded-2xl border border-line bg-surface p-4">
                <p className="label-xs">{t('detail.ariaTitle')}</p>
                <ul className="mt-2 space-y-2">
                  {semantics.aria.map((item) => (
                    <li key={item.attr} className="text-[11.5px] leading-5">
                      <code className="font-mono text-[10.5px] text-ink">{item.attr}</code>
                      <span className="mt-0.5 block text-faint">{item.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {interactions.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="label-xs">Interactions</p>
              <h2 className="section-title mt-2">{t('detail.interactionsTitle')}</h2>
              <p className="mt-1.5 text-[12.5px] text-muted">{t('detail.interactionsDesc')}</p>
            </div>
            <Link to="/interactions" className="text-[12px] text-muted hover:text-accent">
              {t('detail.interactionLib')}
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {interactions.map((item) => (
              <article key={item.id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="relative flex h-[220px] items-center justify-center overflow-hidden border-b border-line bg-canvas p-3">
                  <div className="h-full w-full max-w-[260px] overflow-hidden rounded-lg border border-line bg-surface">
                    <InteractionDemo id={item.id} styleId={style.id} />
                  </div>
                  <span className="absolute left-2 top-2 rounded bg-canvas/75 px-1.5 py-0.5 text-[9.5px] text-ink/70 backdrop-blur-sm">
                    {labels.interactionCategory[item.category]}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3.5">
                  <h3 className="text-[13px] font-semibold text-ink">{pickName(lang, item)}</h3>
                  <p className="mt-1 text-[11px] leading-5 text-muted">{item.trigger}</p>
                  {item.timing && (
                    <p className="mt-1 font-mono text-[10px] leading-4 text-faint">
                      {[
                        item.timing.duration,
                        item.timing.easing,
                        item.timing.threshold ? `${t('interactions.timingThreshold')} ${item.timing.threshold}` : '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                  <CardActions
                    className="mt-auto border-t border-line pt-2.5"
                    text={buildInteractionPrompt(item.id)}
                    label={t('ui.copy')}
                    kind="interaction"
                    id={item.id}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="label-xs">Related</p>
              <h2 className="section-title mt-2">{t('detail.relatedTitle')}</h2>
            </div>
            <Link to={`/components?category=${component.category}`} className="text-[12px] text-muted hover:text-accent">
              {t('detail.sameCategory')}
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ComponentCard
                key={item.id}
                component={item}
                styleId={previewStyleId}
                variant="compact"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
