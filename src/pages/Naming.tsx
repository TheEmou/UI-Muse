import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, Copy, Search, X } from 'lucide-react'
import { components, namingOf, systemMeta } from '@/data/components'
import { categories, categoryMap } from '@/data/categories'
import { cn, matchesQuery } from '@/lib/utils'
import type { CategoryId } from '@/types'

export function NamingPage() {
  const [params, setParams] = useSearchParams()
  const [copiedId, setCopiedId] = useState('')
  const query = params.get('q') ?? ''
  const category = (params.get('category') ?? 'all') as CategoryId | 'all'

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
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[34px]">命名对照表</h1>
        <p className="mt-3 text-[13.5px] leading-7 text-muted">
          同一个东西，在不同组件库里可能有四个名字。以标准 PascalCase 命名为锚点，横向对比 6 个主流设计体系的叫法，
          评审时直接指着表格说话。未核验的名称不会伪装成“与标准名一致”。
        </p>
      </div>

      <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { term: '组件', en: 'Component', desc: '可复用的界面单元，标准名用 PascalCase', to: '/components' },
          { term: '变体', en: 'Variant', desc: '同一组件的不同做法：悬浮胶囊、滚动隐藏', to: '/variants' },
          { term: '交互', en: 'Interaction', desc: '触发 → 反馈 → 参数，描述手势与动效', to: '/interactions' },
          { term: '风格', en: 'Style', desc: '配色、圆角、投影、字体构成的气质', to: '/styles' },
          { term: '配方', en: 'Recipe', desc: '风格 + 组件 + 变体 + 交互的打包结果', to: '/recipe' },
        ].map((item) => (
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
            placeholder="搜索组件名或别名…"
            aria-label="搜索命名对照"
            className="w-full bg-transparent text-[12.5px] text-ink outline-none placeholder:text-faint"
          />
          {query && (
            <button onClick={() => update({ q: undefined })} aria-label="清空命名搜索" className="text-faint hover:text-ink">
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
              {id === 'all' ? '全部分类' : categoryMap[id].name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-[12.5px]">
            <caption className="sr-only">组件在六个设计体系中的命名对照</caption>
            <thead>
              <tr className="border-b border-line bg-elevated/60 text-[10.5px] uppercase tracking-wider text-faint">
                <th scope="col" className="sticky left-0 z-10 bg-elevated/95 px-4 py-3 font-medium">标准名 / 中文</th>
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
                        <button onClick={() => copy(component.name, component.id)} className="text-faint transition hover:text-accent" aria-label={`复制 ${component.name}`}>
                          {copiedId === component.id ? <Check size={11} /> : <Copy size={11} />}
                        </button>
                      </div>
                      <div className="mt-0.5 text-[11px] font-normal text-faint">
                        {component.nameCn} · {categoryMap[component.category]?.name}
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
                          title={cell.status === 'unknown' ? '该体系名称尚未核验' : undefined}
                        >
                          {cell.value}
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
          <div className="py-16 text-center text-[13px] text-muted">没有匹配的组件，换个关键词试试</div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-faint" aria-live="polite">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-500" /> 命名与标准名不同</span>
        <span>— 表示该体系没有等价组件</span>
        <span className="italic">待核验 表示数据尚不完整</span>
        <span className="ml-auto">共 {rows.length} 行</span>
      </div>
    </div>
  )
}
