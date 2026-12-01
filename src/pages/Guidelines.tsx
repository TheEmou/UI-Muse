import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, BookOpenCheck } from 'lucide-react'
import type { Guideline, GuidelineCategory, PlatformScope } from '@/types'
import { guidelines } from '@/data/guidelines'
import { componentMap } from '@/data/components'
import { ScopeSwitch } from '@/components/ui/ScopeSwitch'
import { useI18n } from '@/i18n'
import { labelsFor } from '@/i18n/labels'
import { cn } from '@/lib/utils'

const categoryIds: GuidelineCategory[] = ['accessibility', 'mistake', 'platform']
const severityStyles: Record<Guideline['severity'], string> = {
  high: 'border-red-500/25 bg-red-500/10 text-red-500',
  medium: 'border-amber-500/25 bg-amber-500/10 text-amber-600',
  low: 'border-line bg-elevated text-muted',
}

const supportsScope = (componentId: string, scope: PlatformScope) => {
  const platforms = componentMap[componentId]?.platforms ?? []
  if (scope === 'all') return true
  if (scope === 'web') return platforms.includes('web')
  return platforms.includes('ios') || platforms.includes('android')
}

export function GuidelinesPage() {
  const [params, setParams] = useSearchParams()
  const paramScope = params.get('scope')
  const scope: PlatformScope = paramScope === 'web' || paramScope === 'app' ? paramScope : 'all'
  const paramCategory = params.get('category')
  const category = categoryIds.includes(paramCategory as GuidelineCategory) ? (paramCategory as GuidelineCategory) : 'all'
  const targetGuide = params.get('guide') ?? ''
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

  const filtered = guidelines.filter(
    (item) =>
      (category === 'all' || item.category === category) &&
      item.relatedComponentIds.some((id) => supportsScope(id, scope)),
  )

  useEffect(() => {
    if (!targetGuide) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(`guide-${targetGuide}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
    return () => cancelAnimationFrame(frame)
  }, [targetGuide, scope, category])

  return (
    <div className="shell py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="label-xs">Guidelines</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[32px]">{t('guidelines.title')}</h1>
          <p className="mt-3 text-[13.5px] leading-7 text-muted">
            {t('guidelines.desc1')}
            {lang === 'en' ? ' ' : ''}
            {t('guidelines.desc2')}
          </p>
        </div>
        <ScopeSwitch value={scope} onChange={(next) => update({ scope: next === 'all' ? undefined : next, guide: undefined })} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-1.5 border-b border-line pb-5">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-faint">{t('guidelines.category')}</span>
        <button
          onClick={() => update({ category: undefined, guide: undefined })}
          aria-pressed={category === 'all'}
          className={cn(
            'rounded-full border px-2.5 py-1 text-[11.5px] transition',
            category === 'all' ? 'border-accent bg-accent-soft font-medium text-accent' : 'border-line text-muted hover:text-ink',
          )}
        >
          {t('guidelines.all')}
        </button>
        {categoryIds.map((id) => {
          const count = guidelines.filter((item) => item.category === id).length
          return (
            <button
              key={id}
              onClick={() => update({ category: id, guide: undefined })}
              aria-pressed={category === id}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11.5px] transition',
                category === id ? 'border-accent bg-accent-soft font-medium text-accent' : 'border-line text-muted hover:text-ink',
              )}
            >
              {labels.guidelineCategory[id]}<span className="ml-1 text-[10px] opacity-60">{count}</span>
            </button>
          )
        })}
        <span className="ml-auto hidden text-[11px] text-faint md:inline">{t('guidelines.count', { n: filtered.length })}</span>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {filtered.map((item) => (
          <article
            key={item.id}
            id={`guide-${item.id}`}
            className="flex scroll-mt-28 flex-col rounded-2xl border border-line bg-surface p-5 transition hover:border-accent/40 hover:shadow-lift"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                  {labels.guidelineCategory[item.category]}
                </p>
                <h2 className="mt-1 text-[15px] font-semibold leading-6 text-ink">{item.title}</h2>
              </div>
              <span className={cn('shrink-0 rounded-md border px-1.5 py-0.5 text-[9.5px] font-medium', severityStyles[item.severity])}>
                {labels.severity[item.severity]}
              </span>
            </div>
            <p className="mt-3 text-[11.5px] leading-5 text-muted">{item.summary}</p>
            <div className="mt-3 rounded-xl border border-line bg-canvas p-3">
              <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-ink">
                <BookOpenCheck size={12} className="text-accent" /> {t('guidelines.recommendation')}
              </p>
              <p className="mt-1.5 text-[11.5px] leading-6 text-muted">{item.recommendation}</p>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
              <span className="mr-1 text-[10px] text-faint">{t('guidelines.related')}</span>
              {item.relatedComponentIds.map((id) => (
                <Link key={id} to={`/component/${id}`} className="chip !py-0.5 !text-[9.5px] transition hover:border-accent/40 hover:text-accent">
                  {componentMap[id]?.name ?? id}
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-line py-16 text-center text-[13px] text-muted">
          {t('guidelines.empty')}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
        <div>
          <p className="text-[13px] font-semibold text-ink">{t('guidelines.ctaTitle')}</p>
          <p className="mt-1 text-[12px] text-muted">{t('guidelines.ctaDesc')}</p>
        </div>
        <Link to="/components" className="btn-primary">
          {t('guidelines.ctaAction')} <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
