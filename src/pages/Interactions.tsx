import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, MousePointerClick, Timer, Waypoints } from 'lucide-react'
import type { InteractionCategory, PlatformScope } from '@/types'
import { interactions } from '@/data/interactions'
import { InteractionDemo } from '@/components/preview/InteractionDemo'
import { CardActions } from '@/components/ui/CardActions'
import { PreviewToolbar } from '@/components/ui/PreviewToolbar'
import { buildInteractionPrompt } from '@/lib/prompt'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { labelsFor } from '@/i18n/labels'
import { cn } from '@/lib/utils'

const inScope = (platforms: string[], scope: PlatformScope) => {
  if (scope === 'all') return true
  if (scope === 'web') return platforms.includes('web')
  return platforms.includes('ios') || platforms.includes('android')
}

const categories: (InteractionCategory | 'all')[] = ['all', 'scroll', 'gesture', 'transition', 'feedback']

export function InteractionsPage() {
  const [params, setParams] = useSearchParams()
  const paramScope = params.get('scope')
  const scope: PlatformScope = paramScope === 'web' || paramScope === 'app' ? paramScope : 'all'
  const paramCategory = params.get('category') as InteractionCategory | null
  const category = paramCategory && categories.includes(paramCategory) ? paramCategory : 'all'
  const targetInteraction = params.get('interaction') ?? ''
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)
  const previewStyleId = useAppStore((s) => s.previewStyleId)

  const anatomy = [
    { icon: MousePointerClick, title: t('interactions.headTrigger'), desc: t('interactions.headTriggerDesc') },
    { icon: Waypoints, title: t('interactions.headFeedback'), desc: t('interactions.headFeedbackDesc') },
    { icon: Timer, title: t('interactions.headTiming'), desc: t('interactions.headTimingDesc') },
  ]

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next, { replace: true })
  }

  const filtered = interactions.filter(
    (item) => inScope(item.platforms, scope) && (category === 'all' || item.category === category),
  )

  useEffect(() => {
    if (!targetInteraction) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(`interaction-${targetInteraction}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
    return () => cancelAnimationFrame(frame)
  }, [targetInteraction, scope, category])

  return (
    <div className="shell py-10">
      <div className="max-w-2xl">
        <p className="label-xs">Interaction Patterns</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[32px]">
          {t('interactions.title')}
        </h1>
        <p className="mt-3 text-[13.5px] leading-7 text-muted">
          {t('interactions.desc1')}
          {lang === 'en' ? ' ' : ''}
          {t('interactions.desc2')}
        </p>
      </div>

      <PreviewToolbar
        scope={scope}
        onScopeChange={(next) => update({ scope: next === 'all' ? undefined : next, interaction: undefined })}
      >
        <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-faint">
          {t('interactions.type')}
        </span>
        {categories.map((id) => (
          <button
            key={id}
            onClick={() => update({ category: id === 'all' ? undefined : id, interaction: undefined })}
            aria-pressed={category === id}
            className={cn(
              'rounded-full border px-2.5 py-1 text-[11.5px] transition',
              category === id
                ? 'border-accent bg-accent-soft font-medium text-accent'
                : 'border-line text-muted hover:text-ink',
            )}
          >
            {id === 'all' ? t('interactions.typeAll') : labels.interactionCategory[id]}
          </button>
        ))}
      </PreviewToolbar>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {anatomy.map((item) => (
          <div key={item.title} className="rounded-xl border border-line bg-surface p-3.5">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
              <item.icon size={13} className="text-accent" /> {item.title}
            </p>
            <p className="mt-1 text-[11.5px] leading-5 text-muted">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            id={`interaction-${item.id}`}
            className="group scroll-mt-60 lg:scroll-mt-52 xl:scroll-mt-32 flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/40 hover:shadow-lift"
          >
            <div className="relative flex h-[236px] items-center justify-center overflow-hidden border-b border-line bg-canvas p-4">
              <div className="h-full w-full max-w-[290px] overflow-hidden rounded-xl border border-line bg-surface shadow-card">
                <InteractionDemo id={item.id} styleId={previewStyleId} scale={1.02} />
              </div>
              <span className="absolute left-2.5 top-2.5 rounded-md bg-canvas/75 px-1.5 py-0.5 text-[10px] font-medium text-ink/70 backdrop-blur-sm">
                {labels.interactionCategory[item.category]}
              </span>
              <span className="absolute right-2.5 top-2.5 rounded-md bg-accent/90 px-1.5 py-0.5 text-[9.5px] font-semibold text-white">
                {t('interactions.loop')}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-[14px] font-semibold text-ink">{lang === 'en' ? item.nameEn : item.name}</h2>
                  {lang === 'zh' && (
                    <p className="mt-0.5 font-mono text-[10px] text-faint">{item.nameEn}</p>
                  )}
                </div>
              </div>

              <dl className="mt-3 space-y-1.5 text-[11.5px] leading-5">
                <div className="flex gap-1.5">
                  <dt className="shrink-0 font-medium text-faint">{t('interactions.trigger')}</dt>
                  <dd className="text-muted">{item.trigger}</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="shrink-0 font-medium text-faint">{t('interactions.feedback')}</dt>
                  <dd className="text-muted">{item.behavior}</dd>
                </div>
              </dl>

              {item.timing && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    [t('interactions.timingDuration'), item.timing.duration],
                    [t('interactions.timingEasing'), item.timing.easing],
                    [t('interactions.timingThreshold'), item.timing.threshold],
                  ]
                    .filter(([, value]) => value)
                    .map(([label, value]) => (
                      <span
                        key={label}
                        className="inline-flex items-baseline gap-1 rounded border border-line bg-surface px-1.5 py-0.5 text-[10px]"
                      >
                        <span className="text-faint">{label}</span>
                        <span className="font-mono text-[10px] text-ink">{value}</span>
                      </span>
                    ))}
                </div>
              )}

              <p className="mt-2 rounded-md bg-elevated px-2 py-1 font-mono text-[10px] leading-4 text-faint">
                {item.params}
              </p>

              <p className="mt-2.5 text-[11px] leading-5 text-faint">
                <span className="text-muted">{t('interactions.bestFor')}</span>
                {item.bestFor.join('；')}
              </p>
              <p className="mt-2 text-[11px] leading-5 text-faint">
                <span className="text-muted">{t('interactions.avoid')}</span>
                {item.avoid}
              </p>
              <details className="mt-3 rounded-lg border border-line bg-canvas px-2.5 py-2 text-[10.5px] leading-5 text-muted">
                <summary className="cursor-pointer font-medium text-ink">{t('interactions.details')}</summary>
                <dl className="mt-2 space-y-1.5">
                  <div><dt className="inline font-medium text-faint">{t('interactions.cancel')}</dt><dd className="inline">{item.cancellation}</dd></div>
                  <div><dt className="inline font-medium text-faint">{t('interactions.keyboard')}</dt><dd className="inline">{item.keyboardAlternative}</dd></div>
                  <div><dt className="inline font-medium text-faint">{t('interactions.reduced')}</dt><dd className="inline">{item.reducedMotion}</dd></div>
                </dl>
              </details>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3">
                <div className="flex flex-wrap gap-1">
                  {item.platforms.map((platform) => (
                    <span key={platform} className="rounded border border-line px-1 py-0.5 text-[9px] text-faint">
                      {labels.platform[platform]}
                    </span>
                  ))}
                </div>
                <CardActions
                  text={buildInteractionPrompt(item.id)}
                  label={t('interactions.copySpec')}
                  kind="interaction"
                  id={item.id}
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-line py-16 text-center text-[13px] text-muted">
          {t('interactions.empty')}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
        <div>
          <p className="text-[13px] font-semibold text-ink">{t('interactions.ctaTitle')}</p>
          <p className="mt-1 text-[12px] text-muted">{t('interactions.ctaDesc')}</p>
        </div>
        <Link to="/recipe" className="btn-primary">
          {t('interactions.ctaAction')} <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
