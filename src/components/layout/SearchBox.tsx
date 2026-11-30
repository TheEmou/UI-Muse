import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { components } from '@/data/components'
import { matchesQuery } from '@/lib/utils'
import { categoryMap } from '@/data/categories'

export function SearchBox({ className = '', autoFocus = false }: { className?: string; autoFocus?: boolean }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const boxRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const results = query.trim() ? components.filter((c) => matchesQuery(c, query)).slice(0, 6) : []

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
        <div className="absolute left-0 right-0 top-11 z-50 overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-lift">
          {results.length === 0 ? (
            <div className="px-3 py-4 text-center text-xs text-muted">没有找到「{query}」相关组件</div>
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
              <button
                onClick={() => go(`/components?q=${encodeURIComponent(query)}`)}
                className="mt-1 w-full rounded-lg border-t border-line px-2.5 py-2 text-left text-[11px] text-muted transition hover:text-accent"
              >
                查看全部搜索结果 →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
