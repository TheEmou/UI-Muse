import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Layers, MousePointerClick, Search, X } from 'lucide-react'
import { components, componentMap } from '@/data/components'
import { designVariants } from '@/data/variants'
import { interactions } from '@/data/interactions'
import { matchesQuery } from '@/lib/utils'
import { categoryMap } from '@/data/categories'

export function SearchBox({ className = '', autoFocus = false }: { className?: string; autoFocus?: boolean }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const boxRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const term = query.trim().toLowerCase()
  const hit = (text: string) => text.toLowerCase().includes(term)
  const results = term ? components.filter((c) => matchesQuery(c, query)).slice(0, 5) : []
  const variantHits = term
    ? designVariants
        .filter(
          (v) =>
            hit(v.name) ||
            hit(v.nameEn) ||
            hit(v.summary) ||
            v.tags.some((tag) => hit(tag)) ||
            hit(componentMap[v.componentId]?.name ?? ''),
        )
        .slice(0, 3)
    : []
  const interactionHits = term
    ? interactions
        .filter((i) => hit(i.name) || hit(i.nameEn) || hit(i.trigger) || hit(i.behavior))
        .slice(0, 3)
    : []
  const hasAny = results.length + variantHits.length + interactionHits.length > 0

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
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
            if (e.key === 'Enter') {
              if (results[0]) go(`/component/${results[0].id}`)
              else if (variantHits.length) go('/variants')
              else if (interactionHits.length) go('/interactions')
              else go(`/components?q=${encodeURIComponent(query)}`)
            }
          }}
          placeholder="搜索组件名 / 别名…"
          className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-faint"
          aria-label="搜索组件"
        />
        {query ? (
          <button onClick={() => setQuery('')} aria-label="清空搜索" className="text-faint hover:text-ink">
            <X size={13} />
          </button>
        ) : (
          <kbd className="hidden shrink-0 rounded border border-line px-1 py-0.5 text-[10px] text-faint sm:block">
            ⌘K
          </kbd>
        )}
      </div>

      {open && query.trim() !== '' && (
        <div className="absolute left-0 right-0 top-11 z-50 max-h-[70vh] overflow-y-auto rounded-xl border border-line bg-surface p-1.5 shadow-lift">
          {!hasAny ? (
            <div className="px-3 py-4 text-center text-xs text-muted">没有找到「{query}」相关内容</div>
          ) : (
            <>
              {results.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go(`/component/${item.id}`)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-elevated"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium text-ink">
                      {item.name} <span className="font-normal text-muted">{item.nameCn}</span>
                    </span>
                    <span className="block truncate text-[11px] text-faint">
                      {categoryMap[item.category]?.name} · {item.aliases.slice(0, 2).join(' / ')}
                    </span>
                  </span>
                  <span className="chip shrink-0 !py-0.5">{item.complexity === 'business' ? '模块' : '组件'}</span>
                </button>
              ))}

              {variantHits.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => go('/variants')}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-elevated"
                >
                  <Layers size={12} className="shrink-0 text-faint" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium text-ink">
                      {variant.name} <span className="font-normal text-muted">{variant.nameEn}</span>
                    </span>
                    <span className="block truncate text-[11px] text-faint">
                      变体 · {componentMap[variant.componentId]?.name}
                    </span>
                  </span>
                </button>
              ))}

              {interactionHits.map((item) => (
                <button
                  key={item.id}
                  onClick={() => go('/interactions')}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition hover:bg-elevated"
                >
                  <MousePointerClick size={12} className="shrink-0 text-faint" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-medium text-ink">
                      {item.name} <span className="font-normal text-muted">{item.nameEn}</span>
                    </span>
                    <span className="block truncate text-[11px] text-faint">交互 · {item.trigger}</span>
                  </span>
                </button>
              ))}

              <button
                onClick={() => go(`/components?q=${encodeURIComponent(query)}`)}
                className="mt-1 w-full rounded-lg border-t border-line px-2.5 py-2 text-left text-[11px] text-muted transition hover:text-accent"
              >
                在组件库中查看「{query}」的搜索结果 →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
