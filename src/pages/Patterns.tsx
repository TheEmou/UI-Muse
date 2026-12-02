import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, Layers, Plus } from 'lucide-react'
import type { PlatformScope } from '@/types'
import { pagePatterns } from '@/data/patterns'
import { componentStates } from '@/data/states'
import { componentMap } from '@/data/components'
import { PatternPreview } from '@/components/preview'
import { PreviewToolbar } from '@/components/ui/PreviewToolbar'
import { useAppStore } from '@/store/useAppStore'
import { useI18n } from '@/i18n'
import { labelsFor } from '@/i18n/labels'
import { cn } from '@/lib/utils'

const inScope = (platforms: string[], scope: PlatformScope) => {
  if (scope === 'all') return true
  if (scope === 'web') return platforms.includes('web')
  return platforms.includes('ios') || platforms.includes('android')
}

const stateMap = Object.fromEntries(componentStates.map((item) => [item.id, item]))

function PatternComponents({ componentIds }: { componentIds: string[] }) {
  const recipeComponentIds = useAppStore((state) => state.recipe.componentIds)
  const hasRecipeItem = useAppStore((state) => state.hasRecipeItem)
  const toggleRecipeItem = useAppStore((state) => state.toggleRecipeItem)
  const { t } = useI18n()
  const allAdded = componentIds.every((id) => recipeComponentIds.includes(id))

  const addAll = () => {
    componentIds.forEach((id) => {
      if (!hasRecipeItem('component', id)) toggleRecipeItem('component', id)
    })
  }

  return (
    <section className="mt-3 border-t border-line pt-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-faint">{t('patterns.componentList')}</p>
        <button
          type="button"
          onClick={addAll}
          disabled={allAdded}
          className="inline-flex min-h-11 items-center gap-1 rounded-md border border-line px-1.5 py-1 text-[10px] text-muted transition hover:border-accent/40 hover:text-accent disabled:cursor-default disabled:opacity-50 sm:min-h-0"
        >
          {allAdded ? <Check size={10} /> : <Plus size={10} />}
          {allAdded ? t('patterns.allAdded') : t('patterns.addAll')}
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {componentIds.map((id) => {
          const active = recipeComponentIds.includes(id)
          const name = componentMap[id]?.name ?? id
          return (
            <div key={id} className="inline-flex items-center overflow-hidden rounded-md border border-line bg-canvas">
              <Link to={`/component/${id}`} className="px-1.5 py-1 font-mono text-[9.5px] text-muted transition hover:text-accent">
                {name}
              </Link>
              <button
                type="button"
                onClick={() => toggleRecipeItem('component', id)}
                aria-pressed={active}
                aria-label={active ? t('patterns.removeAria', { name }) : t('patterns.addAria', { name })}
                title={active ? t('patterns.remove') : t('patterns.add')}
                className={cn(
                  'flex h-11 w-11 items-center justify-center border-l border-line transition sm:h-6 sm:w-6',
                  active ? 'bg-accent-soft text-accent' : 'text-faint hover:bg-elevated hover:text-accent',
                )}
              >
                {active ? <Check size={10} /> : <Plus size={10} />}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function PatternsPage() {
  const [params, setParams] = useSearchParams()
  const paramScope = params.get('scope')
  const scope: PlatformScope = paramScope === 'web' || paramScope === 'app' ? paramScope : 'all'
  const targetPattern = params.get('pattern') ?? ''
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)
  const previewStyleId = useAppStore((s) => s.previewStyleId)

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next, { replace: true })
  }

  const filtered = pagePatterns.filter((item) => inScope(item.platforms, scope))

  useEffect(() => {
    if (!targetPattern) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(`pattern-${targetPattern}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
    return () => cancelAnimationFrame(frame)
  }, [targetPattern, scope])

  return (
    <div className="shell py-10">
      <div className="max-w-2xl">
        <p className="label-xs">Page Patterns</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[32px]">{t('patterns.title')}</h1>
        <p className="mt-3 text-[13.5px] leading-7 text-muted">
          {t('patterns.desc1')}
          {lang === 'en' ? ' ' : ''}
          {t('patterns.desc2')}
        </p>
      </div>

      <PreviewToolbar
        scope={scope}
        onScopeChange={(next) => update({ scope: next === 'all' ? undefined : next, pattern: undefined })}
        trailing={
          <span className="hidden items-center gap-1.5 text-[11px] text-muted sm:flex">
            <Layers size={13} className="text-accent" />
            {t('patterns.showing', { n: filtered.length, total: pagePatterns.length })}
            <span className="hidden text-faint lg:inline">· {t('patterns.flow')}</span>
          </span>
        }
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {filtered.map((item) => (
          <article
            key={item.id}
            id={`pattern-${item.id}`}
            className="flex scroll-mt-60 lg:scroll-mt-52 xl:scroll-mt-32 flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/40 hover:shadow-lift"
          >
            <div className="relative flex h-[210px] items-center justify-center overflow-hidden border-b border-line bg-canvas p-4">
              <PatternPreview id={item.id} styleId={previewStyleId} scale={0.9} />
              <span className="absolute left-2.5 top-2.5 rounded-md bg-canvas/75 px-1.5 py-0.5 font-mono text-[9.5px] text-ink/60 backdrop-blur-sm">
                {item.id}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-[15px] font-semibold text-ink">{lang === 'en' ? item.nameEn : item.name}</h2>
                  {lang === 'zh' && (
                    <p className="mt-0.5 font-mono text-[10px] text-faint">{item.nameEn}</p>
                  )}
                </div>
                <div className="flex shrink-0 flex-wrap justify-end gap-1">
                  {item.platforms.map((platform) => (
                    <span key={platform} className="rounded border border-line px-1 py-0.5 text-[9px] text-faint">
                      {labels.platform[platform]}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-2 text-[11.5px] leading-5 text-muted">{item.summary}</p>
              <div className="mt-3 rounded-lg bg-elevated p-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-faint">{t('patterns.layout')}</p>
                <p className="mt-1 text-[11px] leading-5 text-muted">{item.layout}</p>
              </div>
              <div className="mt-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-faint">{t('patterns.states')}</p>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {item.stateIds.map((id) => (
                    <span key={id} className="chip !py-0.5 !text-[9.5px]">
                      {stateMap[id] ? (lang === 'en' ? stateMap[id].nameEn : stateMap[id].name) : id}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-faint">{t('patterns.bestFor')}</p>
                <ul className="mt-1 space-y-1 text-[11px] leading-5 text-muted">
                  {item.bestFor.map((entry) => <li key={entry}>· {entry}</li>)}
                </ul>
              </div>
              <p className="mt-3 rounded-lg bg-elevated px-2.5 py-2 text-[10.5px] leading-5 text-muted">
                <span className="font-medium text-ink">{t('patterns.avoid')}</span>{item.avoid}
              </p>
              <PatternComponents componentIds={item.componentIds} />
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-line py-16 text-center text-[13px] text-muted">
          {t('patterns.empty')}
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
        <div>
          <p className="text-[13px] font-semibold text-ink">{t('patterns.ctaTitle')}</p>
          <p className="mt-1 text-[12px] text-muted">{t('patterns.ctaDesc')}</p>
        </div>
        <Link to="/recipe" className="btn-primary">
          {t('patterns.ctaAction')} <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
