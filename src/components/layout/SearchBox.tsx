import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BookOpenCheck,
  Layers,
  MousePointerClick,
  Palette,
  PanelsTopLeft,
  Search,
  ShieldCheck,
  ToggleRight,
  X,
  type LucideIcon,
} from 'lucide-react'
import { components, componentMap } from '@/data/components'
import { designVariants } from '@/data/variants'
import { componentOptions } from '@/data/options'
import { interactions } from '@/data/interactions'
import { designStyles } from '@/data/styles'
import { componentStates } from '@/data/states'
import { pagePatterns } from '@/data/patterns'
import { guidelines } from '@/data/guidelines'
import { matchesQuery } from '@/lib/utils'
import { useI18n } from '@/i18n'

interface SearchResult {
  key: string
  label: string
  sub: string
  path: string
  icon: LucideIcon
}

export function SearchBox({ className = '', autoFocus = false }: { className?: string; autoFocus?: boolean }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const navigate = useNavigate()
  const boxRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listId = useId()
  const { t } = useI18n()

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    const hit = (text: string) => text.toLowerCase().includes(term)
    const items: SearchResult[] = []

    components.filter((item) => matchesQuery(item, query)).slice(0, 5).forEach((item) => {
      items.push({ key: `component-${item.id}`, label: `${item.name} ${item.nameCn}`, sub: `${t('search.kindComponent')} · ${item.aliases.slice(0, 2).join(' / ')}`, path: `/component/${item.id}`, icon: Search })
    })
    designVariants.filter((item) => hit(item.name) || hit(item.nameEn) || hit(item.summary) || item.tags.some((tag) => hit(tag)) || hit(componentMap[item.componentId]?.name ?? '')).slice(0, 3).forEach((item) => {
      items.push({ key: `variant-${item.id}`, label: `${item.name} ${item.nameEn}`, sub: `${t('search.kindVariant')} · ${componentMap[item.componentId]?.name ?? ''}`, path: `/variants?variant=${encodeURIComponent(item.id)}`, icon: Layers })
    })
    componentOptions.filter((item) => hit(item.name) || hit(item.nameEn) || hit(item.summary) || item.tags.some((tag) => hit(tag)) || hit(componentMap[item.componentId]?.name ?? '')).slice(0, 3).forEach((item) => {
      items.push({ key: `option-${item.id}`, label: `${item.name} ${item.nameEn}`, sub: `${t('search.kindOption')} · ${componentMap[item.componentId]?.name ?? ''}`, path: `/component/${item.componentId}`, icon: ToggleRight })
    })
    interactions.filter((item) => hit(item.name) || hit(item.nameEn) || hit(item.trigger) || hit(item.behavior)).slice(0, 3).forEach((item) => {
      items.push({ key: `interaction-${item.id}`, label: `${item.name} ${item.nameEn}`, sub: `${t('search.kindInteraction')} · ${item.trigger}`, path: `/interactions?interaction=${encodeURIComponent(item.id)}`, icon: MousePointerClick })
    })
    designStyles.filter((item) => hit(item.name) || hit(item.nameEn) || hit(item.tagline) || item.keywords.some((keyword) => hit(keyword))).slice(0, 3).forEach((item) => {
      items.push({ key: `style-${item.id}`, label: `${item.name} ${item.nameEn}`, sub: t('search.kindStyle'), path: `/styles/${item.id}`, icon: Palette })
    })
    componentStates.filter((item) => hit(item.name) || hit(item.nameEn) || hit(item.description)).slice(0, 2).forEach((item) => {
      items.push({ key: `state-${item.id}`, label: `${item.name} ${item.nameEn}`, sub: t('search.kindState'), path: `/states?state=${item.id}`, icon: ShieldCheck })
    })
    pagePatterns.filter((item) => hit(item.name) || hit(item.nameEn) || hit(item.summary) || item.componentIds.some((id) => hit(componentMap[id]?.name ?? ''))).slice(0, 2).forEach((item) => {
      items.push({ key: `pattern-${item.id}`, label: `${item.name} ${item.nameEn}`, sub: t('search.kindPattern'), path: `/patterns?pattern=${item.id}`, icon: PanelsTopLeft })
    })
    guidelines.filter((item) => hit(item.title) || hit(item.summary) || hit(item.recommendation)).slice(0, 2).forEach((item) => {
      items.push({ key: `guideline-${item.id}`, label: item.title, sub: t('search.kindGuideline'), path: `/guidelines?guide=${item.id}`, icon: BookOpenCheck })
    })
    return items
  }, [query, t])

  useEffect(() => setActive(0), [query])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        const input = inputRef.current
        if (input && input.offsetParent !== null) {
          input.focus()
          setOpen(true)
        }
      }
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const go = (path: string) => {
    setOpen(false)
    inputRef.current?.blur()
    navigate(path)
  }

  return (
    <div ref={boxRef} className={`relative ${className}`}>
      <div className="flex h-9 items-center gap-2 rounded-xl border border-line bg-elevated px-3 transition focus-within:border-accent/60 focus-within:ring-2 focus-within:ring-accent/15">
        <Search size={14} className="shrink-0 text-faint" />
        <input
          ref={inputRef}
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && results.length) {
              e.preventDefault()
              setActive((index) => (index + 1) % results.length)
            } else if (e.key === 'ArrowUp' && results.length) {
              e.preventDefault()
              setActive((index) => (index - 1 + results.length) % results.length)
            } else if (e.key === 'Enter') {
              e.preventDefault()
              const selected = results[active]
              if (selected) go(selected.path)
              else if (query.trim()) go(`/components?q=${encodeURIComponent(query.trim())}`)
            }
          }}
          placeholder={t('search.placeholder')}
          className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-faint"
          role="combobox"
          aria-label={t('search.label')}
          aria-expanded={open && query.trim() !== ''}
          aria-controls={open && query.trim() !== '' ? listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? `${listId}-${results[active].key}` : undefined}
        />
        {query ? (
          <button onClick={() => { setQuery(''); setActive(0) }} aria-label={t('search.clear')} className="text-faint hover:text-ink">
            <X size={13} />
          </button>
        ) : (
          <kbd className="hidden shrink-0 rounded border border-line px-1 py-0.5 text-[10px] text-faint sm:block">⌘K</kbd>
        )}
      </div>

      {open && query.trim() !== '' && (
        <div className="absolute left-0 right-0 top-11 z-50 max-h-[70vh] origin-top animate-search-in overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-lift">
          {results.length === 0 ? (
            <div className="px-3 py-4 text-center text-xs text-muted">
              {t('search.empty')}「{query}」
            </div>
          ) : (
            <div id={listId} role="listbox" aria-label={t('search.results')}>
              {results.map((item, index) => (
                <button
                  key={item.key}
                  id={`${listId}-${item.key}`}
                  role="option"
                  aria-selected={active === index}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => go(item.path)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition ${active === index ? 'bg-elevated' : 'hover:bg-elevated'}`}
                >
                  <item.icon size={13} className="shrink-0 text-faint" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium text-ink">{item.label}</span>
                    <span className="block truncate text-[11px] text-faint">{item.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
          <button
            onClick={() => go(`/components?q=${encodeURIComponent(query.trim())}`)}
            className="mt-1 w-full rounded-lg border-t border-line px-2.5 py-2 text-left text-[11px] text-muted transition hover:text-accent"
          >
            {t('search.viewAll')}「{query}」
          </button>        </div>
      )}
    </div>
  )
}
