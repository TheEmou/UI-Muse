import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import type { CategoryId, PlatformScope } from '@/types'
import { categories, categoryMap } from '@/data/categories'
import { componentStates } from '@/data/states'
import { StatePreview } from '@/components/preview'
import { ScopeSwitch } from '@/components/ui/ScopeSwitch'
import { useI18n } from '@/i18n'
import { labelsFor } from '@/i18n/labels'
import { cn } from '@/lib/utils'

const categoryIds: CategoryId[] = categories.map((item) => item.id)

export function StatesPage() {
  const [params, setParams] = useSearchParams()
  const paramScope = params.get('scope')
  const scope: PlatformScope = paramScope === 'web' || paramScope === 'app' ? paramScope : 'all'
  const paramCategory = params.get('category')
  const category = categoryIds.includes(paramCategory as CategoryId) ? (paramCategory as CategoryId) : 'all'
  const targetState = params.get('state') ?? ''
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)

  const scopeNote =
    scope === 'web' ? t('states.noteWeb') : scope === 'app' ? t('states.noteApp') : t('states.noteAll')
  const checkTitle =
    scope === 'web' ? t('states.checkTitleWeb') : scope === 'app' ? t('states.checkTitleApp') : t('states.checkTitleAll')

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next, { replace: true })
  }

  const filtered = componentStates.filter((item) => category === 'all' || item.appliesTo.includes(category))

  useEffect(() => {
    if (!targetState) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(`state-${targetState}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
    return () => cancelAnimationFrame(frame)
  }, [targetState, category])

  return (
    <div className="shell py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="label-xs">Component States</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[32px]">
            {t('states.title')}
          </h1>
          <p className="mt-3 text-[13.5px] leading-7 text-muted">
            {t('states.desc1')}
            {lang === 'en' ? ' ' : ''}
            {t('states.desc2')}
          </p>
        </div>
        <ScopeSwitch value={scope} onChange={(next) => update({ scope: next === 'all' ? undefined : next, state: undefined })} />
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-surface p-4">
        <ShieldCheck size={17} className="mt-0.5 shrink-0 text-accent" />
        <div>
          <p className="text-[12px] font-semibold text-ink">{checkTitle}</p>
          <p className="mt-1 text-[11.5px] leading-5 text-muted">{scopeNote}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-1.5 border-b border-line pb-5">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-faint">
          {t('states.appliesTo')}
        </span>
        <button
          onClick={() => update({ category: undefined, state: undefined })}
          aria-pressed={category === 'all'}
          className={cn(
            'rounded-full border px-2.5 py-1 text-[11.5px] transition',
            category === 'all' ? 'border-accent bg-accent-soft font-medium text-accent' : 'border-line text-muted hover:text-ink',
          )}
        >
          {t('states.allCategories')}
        </button>
        {categories.map((item) => (
          <button
            key={item.id}
            onClick={() => update({ category: item.id, state: undefined })}
            aria-pressed={category === item.id}
            className={cn(
              'rounded-full border px-2.5 py-1 text-[11.5px] transition',
              category === item.id ? 'border-accent bg-accent-soft font-medium text-accent' : 'border-line text-muted hover:text-ink',
            )}
          >
            {labels.category[item.id]}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            id={`state-${item.id}`}
            className="flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/40 hover:shadow-lift"
          >
            <div className="relative flex h-[190px] items-center justify-center overflow-hidden border-b border-line bg-canvas p-4">
              <StatePreview id={item.id} styleId="business" scale={0.86} />
              <span className="absolute left-2.5 top-2.5 rounded-md bg-canvas/75 px-1.5 py-0.5 font-mono text-[9.5px] text-ink/60 backdrop-blur-sm">
                {item.id}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-[14px] font-semibold text-ink">
                    {t('states.stateSuffix', { name: lang === 'en' ? item.nameEn : item.name })}
                  </h2>
                  {lang === 'zh' && (
                    <p className="mt-0.5 font-mono text-[10px] text-faint">{item.nameEn}</p>
                  )}
                </div>
                <span className="chip !py-0.5 !text-[9.5px]">
                  {t('states.appliesCount', { n: item.appliesTo.length })}
                </span>
              </div>
              <p className="mt-2 text-[11.5px] leading-5 text-muted">{item.description}</p>
              <dl className="mt-3 space-y-2 text-[11px] leading-5">
                <div><dt className="font-medium text-ink">{t('states.feedback')}</dt><dd className="text-muted">{item.feedback}</dd></div>
                <div><dt className="font-medium text-ink">{t('states.accessibility')}</dt><dd className="text-muted">{item.accessibility}</dd></div>
              </dl>
              <div className="mt-3 flex flex-wrap gap-1">
                {item.appliesTo.map((id) => (
                  <Link key={id} to={`/components?category=${id}`} className="chip !py-0.5 !text-[9.5px] transition hover:border-accent/40 hover:text-accent">
                    {labels.category[id] ?? categoryMap[id]?.name ?? id}
                  </Link>
                ))}
              </div>
              <p className="mt-3 rounded-lg bg-elevated px-2.5 py-2 text-[10.5px] leading-5 text-muted">
                <span className="font-medium text-ink">{t('states.avoid')}</span>{item.avoid}
              </p>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-line py-16 text-center text-[13px] text-muted">
          {t('states.empty')}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
        <div>
          <p className="text-[13px] font-semibold text-ink">{t('states.ctaTitle')}</p>
          <p className="mt-1 text-[12px] text-muted">{t('states.ctaDesc')}</p>
        </div>
        <Link to="/patterns" className="btn-primary">
          {t('states.ctaAction')} <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
