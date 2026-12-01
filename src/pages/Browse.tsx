import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronDown, Filter, ListFilter, Search, SlidersHorizontal, X } from 'lucide-react'
import type { CategoryId, Platform, PlatformScope } from '@/types'
import { components } from '@/data/components'
import { categories, categoryMap } from '@/data/categories'
import { designStyles } from '@/data/styles'
import { ComponentCard } from '@/components/ui/ComponentCard'
import { CategoryTree } from '@/components/ui/CategoryTree'
import { ScopeSwitch } from '@/components/ui/ScopeSwitch'
import { useI18n } from '@/i18n'
import { labelsFor, pickName } from '@/i18n/labels'
import { cn, matchesQuery } from '@/lib/utils'

const categoryOrder = categories.map((c) => c.id)

export function BrowsePage() {
  const [params, setParams] = useSearchParams()
  const [visible, setVisible] = useState(12)
  const [catOpen, setCatOpen] = useState(false)
  const { t, lang } = useI18n()
  const labels = labelsFor(lang)

  const q = params.get('q') ?? ''
  const category = (params.get('category') ?? 'all') as CategoryId | 'all'
  const sub = params.get('sub') ?? ''
  const platforms = (params.get('platform') ?? '').split(',').filter(Boolean) as Platform[]
  const scope: PlatformScope = platforms.includes('web') ? 'web' : platforms.length ? 'app' : 'all'
  const selectedStyles = (params.get('style') ?? '').split(',').filter(Boolean)
  const complexity = params.get('complexity') ?? ''
  const sort = params.get('sort') ?? 'default'

  const complexityOptions = [
    { id: 'basic', label: labels.complexity.basic },
    { id: 'composite', label: labels.complexity.composite },
    { id: 'business', label: labels.complexity.business },
  ]

  const sortOptions = [
    { id: 'default', label: t('browse.sortDefault') },
    { id: 'name', label: t('browse.sortName') },
    { id: 'category', label: t('browse.sortCategory') },
  ]

  const update = (patch: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    const list = components.filter((component) => {
      if (category !== 'all' && component.category !== category) return false
      if (sub && component.subCategory !== sub) return false
      if (platforms.length && !component.platforms.some((p) => platforms.includes(p))) return false
      if (complexity && component.complexity !== complexity) return false
      if (!matchesQuery(component, q)) return false
      return true
    })
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    if (sort === 'category') {
      list.sort(
        (a, b) =>
          categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category) || a.name.localeCompare(b.name),
      )
    }
    return list
  }, [q, category, sub, platforms, complexity, sort])

  const activeFilterCount =
    (category !== 'all' ? 1 : 0) + (sub ? 1 : 0) + (platforms.length ? 1 : 0) + (complexity ? 1 : 0)

  // 筛选条件变化时重挂载卡片，让错峰入场重播；加载更多时按 12 个一档排队
  const listKey = [q, category, sub, platforms.join(','), complexity, sort, selectedStyles.join(',')].join('|')
  // 首屏交给路由级淡入，只有筛选变化才重播错峰；之后 key 不变也不会再振
  const firstKey = useRef(listKey)
  const stagger = listKey !== firstKey.current

  useEffect(() => {
    setVisible(12)
  }, [q, category, sub, platforms.join(','), selectedStyles.join(','), complexity, sort])

  const clearAll = () => setParams(new URLSearchParams(), { replace: true })

  const categoryName = (id: CategoryId) => labels.category[id] ?? categoryMap[id]?.name ?? id
  const subName = (id: CategoryId, subId: string) => {
    const child = categoryMap[id]?.children.find((c) => c.id === subId)
    return child ? pickName(lang, child) : ''
  }

  const title =
    category === 'all'
      ? t('browse.subtitleAll')
      : sub
        ? `${categoryName(category)} · ${subName(category, sub)}`
        : categoryName(category)

  return (
    <div className="shell py-8 lg:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-6">
        <div>
          <nav className="flex items-center gap-1.5 text-[11px] text-faint">
            <Link to="/" className="transition hover:text-accent">
              {t('common.home')}
            </Link>
            <span>/</span>
            <span>{t('nav.components')}</span>
            {category !== 'all' && (
              <>
                <span>/</span>
                <span className="text-muted">{categoryName(category)}</span>
              </>
            )}
          </nav>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">{title}</h1>
          <p className="mt-1.5 text-[13px] text-muted">
            {q ? (
              <>
                {t('browse.searchHit', { q: '' }).replace('{q}', '')}
                <span className="text-accent">{q}</span>」·{' '}
              </>
            ) : null}
            {t('browse.count', { n: filtered.length })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => update({ sort: e.target.value === 'default' ? undefined : e.target.value })}
              className="h-9 appearance-none rounded-xl border border-line bg-surface pl-3 pr-8 text-[12.5px] text-ink outline-none"
              aria-label={t('browse.sort')}
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-3 text-faint" />
          </div>
          <button onClick={() => setCatOpen((v) => !v)} className="btn-ghost lg:hidden">
            <SlidersHorizontal size={14} /> {t('browse.categoryNav')}
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        {/* 左侧分类 */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            <div>
              <p className="label-xs mb-2">{t('browse.categoryNav')}</p>
              <CategoryTree
                activeCategory={category}
                activeSub={sub}
                onSelect={(cat, nextSub) =>
                  update({ category: cat === 'all' ? undefined : cat, sub: nextSub })
                }
              />
            </div>
            <div className="rounded-xl border border-dashed border-line p-3">
              <p className="text-[11px] font-medium text-ink">{t('browse.asideTitle')}</p>
              <p className="mt-1 text-[11px] leading-5 text-faint">{t('browse.asideDesc')}</p>
            </div>
          </div>
        </aside>

        <div>
          {/* 移动端分类面板 */}
          {catOpen && (
            <div className="mb-5 rounded-2xl border border-line bg-surface p-3 lg:hidden">
              <CategoryTree
                activeCategory={category}
                activeSub={sub}
                onSelect={(cat, nextSub) => {
                  update({ category: cat === 'all' ? undefined : cat, sub: nextSub })
                  setCatOpen(false)
                }}
              />
            </div>
          )}

          {/* 筛选条 */}
          <div className="space-y-3 rounded-2xl border border-line bg-surface p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-faint">
                <Filter size={11} /> {t('browse.filterPlatform')}
              </span>
              <ScopeSwitch
                value={scope}
                onChange={(next) =>
                  update({ platform: next === 'all' ? undefined : next === 'web' ? 'web' : 'ios,android' })
                }
                size="sm"
              />
              <span className="mx-1 hidden h-4 w-px bg-line sm:block" />
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-faint">
                {t('browse.filterComplexity')}
              </span>
              {complexityOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => update({ complexity: complexity === option.id ? undefined : option.id })}
                  className={cn(
                    'rounded-full border px-2.5 py-1 text-[11.5px] transition',
                    complexity === option.id
                      ? 'border-accent bg-accent-soft font-medium text-accent'
                      : 'border-line text-muted hover:text-ink',
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-faint">
                {t('browse.previewStyle')}
              </span>
              <span className="text-[10.5px] text-faint">{t('browse.previewStyleHint')}</span>
              {designStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => update({ style: selectedStyles[0] === style.id ? undefined : style.id })}
                  aria-pressed={selectedStyles[0] === style.id}
                  className={cn(
                    'flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] transition',
                    selectedStyles.includes(style.id)
                      ? 'border-accent bg-accent-soft font-medium text-accent'
                      : 'border-line text-muted hover:text-ink',
                  )}
                >
                  <span
                    className="h-2 w-2 rounded-full border border-black/10"
                    style={{ background: style.colorPalette.primary }}
                  />
                  {pickName(lang, style)}
                </button>
              ))}
            </div>

            {activeFilterCount > 0 && (
              <div className="flex items-center justify-between border-t border-line pt-3 text-[11.5px]">
                <span className="text-faint">{t('browse.activeFilters', { n: activeFilterCount })}</span>
                <button onClick={clearAll} className="flex items-center gap-1 text-muted hover:text-accent">
                  <X size={11} /> {t('browse.clearAll')}
                </button>
              </div>
            )}
          </div>

          {q && (
            <div className="mt-4 flex items-center gap-2 text-[12px] text-muted">
              <ListFilter size={12} /> {t('browse.searchChip', { q })}
              <button
                onClick={() => update({ q: undefined })}
                className="ml-1 rounded-full border border-line px-2 py-0.5 text-[10px] hover:text-accent"
              >
                {t('common.clear')}
              </button>
            </div>
          )}

          {/* 网格 */}
          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-line py-16 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-elevated text-faint">
                <Search size={18} />
              </span>
              <p className="mt-4 text-[14px] font-medium text-ink">{t('browse.emptyTitle')}</p>
              <p className="mt-1 text-[12px] text-muted">{t('browse.emptyDesc')}</p>
              <button onClick={clearAll} className="btn-primary mt-5">
                {t('common.resetFilters')}
              </button>
            </div>
          ) : (
            <>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.slice(0, visible).map((component, index) => {
                  const stylePool = selectedStyles.length ? selectedStyles : designStyles.map((s) => s.id)
                  return (
                    <ComponentCard
                      key={`${listKey}-${component.id}`}
                      component={component}
                      styleId={stylePool[index % stylePool.length]}
                      className={stagger ? 'animate-card-in' : undefined}
                      styleOverride={stagger ? { animationDelay: `${(index % 12) * 26}ms` } : undefined}
                    />
                  )
                })}
              </div>

              <div className="mt-8 flex flex-col items-center gap-3">
                <p className="text-[11.5px] text-faint">
                  {t('browse.shown', { visible: Math.min(visible, filtered.length), total: filtered.length })}
                </p>
                {visible < filtered.length ? (
                  <button onClick={() => setVisible((v) => v + 12)} className="btn-ghost">
                    {t('browse.loadMore')}
                  </button>
                ) : (
                  <p className="text-[11.5px] text-faint">{t('browse.tail')}</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
