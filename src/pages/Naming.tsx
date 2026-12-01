import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, Copy, Search, X } from 'lucide-react'
import { components, namingOf, systemMeta } from '@/data/components'
import { categories, categoryMap } from '@/data/categories'
import { useI18n } from '@/i18n'
import { labelsFor } from '@/i18n/labels'
import { cn, matchesQuery, namingValue } from '@/lib/utils'
import type { CategoryId } from '@/types'

export function NamingPage() {
  const [params, setParams] = useSearchParams()
  const [copiedId, setCopiedId] = useState('')
  const query = params.get('q') ?? ''
  const category = (params.get('category') ?? 'all') as CategoryId | 'all'
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)

  const concepts = [
    { term: t('naming.conceptComponent'), en: 'Component', desc: t('naming.conceptComponentDesc'), to: '/components' },
    { term: t('naming.conceptVariant'), en: 'Variant', desc: t('naming.conceptVariantDesc'), to: '/variants' },
    { term: t('naming.conceptInteraction'), en: 'Interaction', desc: t('naming.conceptInteractionDesc'), to: '/interactions' },
    { term: t('naming.conceptStyle'), en: 'Style', desc: t('naming.conceptStyleDesc'), to: '/styles' },
    { term: t('naming.conceptRecipe'), en: 'Recipe', desc: t('naming.conceptRecipeDesc'), to: '/recipe' },
  ]

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next, { replace: true })
  }

  const rows = useMemo(
    () =>
      components.filter(
        (component) =>
          (category === 'all' || component.category === category) && matchesQuery(component, query),
      ),
    [category, query],
  )

  const copy = async (name: string, id: string) => {
    try {
      await navigator.clipboard.writeText(name)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId(''), 1200)
    } catch {
      setCopiedId('')
    }
  }

  return (
    <div className="shell py-10">
      <div className="max-w-2xl">
        <p className="label-xs">Naming Alignment</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[34px]">{t('naming.title')}</h1>
        <p className="mt-3 text-[13.5px] leading-7 text-muted">
          {t('naming.desc1')}
          {lang === 'en' ? ' ' : ''}
          {t('naming.desc2')}
        </p>
      </div>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {concepts.map((item) => (
          <Link
            key={item.en}
            to={item.to}
            className="rounded-xl border border-line bg-surface p-3 transition hover:border-accent/40 hover:shadow-lift"
          >
            <p className="text-[12.5px] font-semibold text-ink">
              {item.term} <span className="font-mono text-[10px] font-normal text-faint">{item.en}</span>
            </p>
            <p className="mt-1 text-[10.5px] leading-4 text-muted">{item.desc}</p>
          </Link>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-2">
        <div className="flex h-9 min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-line bg-surface px-3 sm:max-w-xs">
          <Search size={14} className="text-faint" />
          <input
            value={query}
            onChange={(e) => update({ q: e.target.value || undefined })}
            placeholder={t('naming.searchPlaceholder')}
            aria-label={t('naming.searchAria')}
            className="w-full bg-transparent text-[12.5px] text-ink outline-none placeholder:text-faint"
          />
          {query && (
            <button onClick={() => update({ q: undefined })} aria-label={t('naming.clearSearch')} className="text-faint hover:text-ink">
              <X size={13} />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['all', ...categories.map((c) => c.id)] as const).map((id) => (
            <button
              key={id}
              onClick={() => update({ category: id === 'all' ? undefined : id })}
              aria-pressed={category === id}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11.5px] transition',
                category === id
                  ? 'border-accent bg-accent-soft font-medium text-accent'
                  : 'border-line text-muted hover:text-ink',
              )}
            >
              {id === 'all' ? t('naming.allCategories') : labels.category[id]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-[12.5px]">
            <caption className="sr-only">{t('naming.caption')}</caption>
            <thead>
              <tr className="border-b border-line bg-elevated/60 text-[10.5px] uppercase tracking-wider text-faint">
                <th scope="col" className="sticky left-0 z-10 bg-elevated/95 px-4 py-3 font-medium">
                  {t('naming.thStandard')}
                </th>
                {systemMeta.map((system) => (
                  <th scope="col" key={system.id} className="px-3 py-3 font-medium">
                    {system.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((component) => {
                const naming = namingOf(component)
                return (
                  <tr key={component.id} className="border-b border-line/70 transition last:border-0 hover:bg-elevated/40">
                    <th scope="row" className="sticky left-0 z-10 bg-surface px-4 py-2.5 text-left font-normal">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/component/${component.id}`}
                          className="font-mono text-[12.5px] font-semibold text-ink hover:text-accent"
                        >
                          {component.name}
                        </Link>
                        <button
                          onClick={() => copy(component.name, component.id)}
                          className="text-faint transition hover:text-accent"
                          aria-label={t('naming.copyAria', { name: component.name })}
                        >
                          {copiedId === component.id ? <Check size={11} /> : <Copy size={11} />}
                        </button>
                      </div>
                      <div className="mt-0.5 text-[11px] font-normal text-faint">
                        {lang === 'en'
                          ? labels.category[component.category] ?? component.category
                          : `${component.nameCn} · ${labels.category[component.category] ?? categoryMap[component.category]?.name}`}
                      </div>
                    </th>
                    {naming.map((cell) => (
                      <td key={cell.id} className="px-3 py-2.5">
                        <span
                          className={cn(
                            'text-[11.5px]',
                            cell.status === 'unknown'
                              ? 'italic text-faint'
                              : cell.status === 'absent'
                                ? 'text-faint'
                                : cell.differs
                                  ? 'font-medium text-amber-600 dark:text-amber-400'
                                  : 'text-muted',
                          )}
                          title={cell.status === 'unknown' ? t('naming.unknownTitle') : undefined}
                        >
                          {cell.status === 'unknown' ? t('detail.pending') : namingValue(cell.value, lang)}
                        </span>
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="py-16 text-center text-[13px] text-muted">{t('naming.empty')}</div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-faint" aria-live="polite">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-500" /> {t('naming.legendDiff')}
        </span>
        <span>{t('naming.legendNone')}</span>
        <span className="italic">{t('naming.legendPending')}</span>
        <span className="ml-auto">{t('naming.rows', { n: rows.length })}</span>
      </div>
    </div>
  )
}
