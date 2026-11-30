import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import type { CategoryId, PlatformScope } from '@/types'
import { categories, categoryMap } from '@/data/categories'
import { componentStates } from '@/data/states'
import { StatePreview } from '@/components/preview'
import { ScopeSwitch } from '@/components/ui/ScopeSwitch'
import { cn } from '@/lib/utils'

const scopeNotes: Record<PlatformScope, string> = {
  all: '同一套状态需要在鼠标、键盘与触屏上分别验证；颜色之外始终保留文字、图标或形状提示。',
  web: 'Web 端重点检查 :focus-visible、悬停与聚焦的区分，以及弹层打开后的焦点顺序。',
  app: 'App 端重点检查按压反馈、44pt 以上触控热区与系统安全区；不要依赖 hover 展示关键操作。',
}

const categoryIds: CategoryId[] = categories.map((item) => item.id)

export function StatesPage() {
  const [params, setParams] = useSearchParams()
  const paramScope = params.get('scope')
  const scope: PlatformScope = paramScope === 'web' || paramScope === 'app' ? paramScope : 'all'
  const paramCategory = params.get('category')
  const category = categoryIds.includes(paramCategory as CategoryId) ? (paramCategory as CategoryId) : 'all'
  const targetState = params.get('state') ?? ''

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
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[32px]">组件状态矩阵</h1>
          <p className="mt-3 text-[13.5px] leading-7 text-muted">
            默认、悬停、聚焦、加载、错误等状态不是九张皮肤，而是同一组件在不同时刻必须给出的反馈。
            这里统一描述视觉反馈、无障碍要求与适用边界，避免只画默认态。
          </p>
        </div>
        <ScopeSwitch value={scope} onChange={(next) => update({ scope: next === 'all' ? undefined : next, state: undefined })} />
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-surface p-4">
        <ShieldCheck size={17} className="mt-0.5 shrink-0 text-accent" />
        <div>
          <p className="text-[12px] font-semibold text-ink">{scope === 'all' ? '跨端检查重点' : scope === 'web' ? 'Web 端检查重点' : 'App 端检查重点'}</p>
          <p className="mt-1 text-[11.5px] leading-5 text-muted">{scopeNotes[scope]}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-1.5 border-b border-line pb-5">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-faint">适用分类</span>
        <button
          onClick={() => update({ category: undefined, state: undefined })}
          aria-pressed={category === 'all'}
          className={cn(
            'rounded-full border px-2.5 py-1 text-[11.5px] transition',
            category === 'all' ? 'border-accent bg-accent-soft font-medium text-accent' : 'border-line text-muted hover:text-ink',
          )}
        >
          全部分类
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
            {item.name}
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
                  <h2 className="text-[14px] font-semibold text-ink">{item.name}状态</h2>
                  <p className="mt-0.5 font-mono text-[10px] text-faint">{item.nameEn}</p>
                </div>
                <span className="chip !py-0.5 !text-[9.5px]">{item.appliesTo.length} 类适用</span>
              </div>
              <p className="mt-2 text-[11.5px] leading-5 text-muted">{item.description}</p>
              <dl className="mt-3 space-y-2 text-[11px] leading-5">
                <div><dt className="font-medium text-ink">反馈</dt><dd className="text-muted">{item.feedback}</dd></div>
                <div><dt className="font-medium text-ink">无障碍</dt><dd className="text-muted">{item.accessibility}</dd></div>
              </dl>
              <div className="mt-3 flex flex-wrap gap-1">
                {item.appliesTo.map((id) => (
                  <Link key={id} to={`/components?category=${id}`} className="chip !py-0.5 !text-[9.5px] transition hover:border-accent/40 hover:text-accent">
                    {categoryMap[id]?.name ?? id}
                  </Link>
                ))}
              </div>
              <p className="mt-3 rounded-lg bg-elevated px-2.5 py-2 text-[10.5px] leading-5 text-muted">
                <span className="font-medium text-ink">避免：</span>{item.avoid}
              </p>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-line py-16 text-center text-[13px] text-muted">该分类下暂无状态</div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
        <div>
          <p className="text-[13px] font-semibold text-ink">状态确定后，再组合页面结构</p>
          <p className="mt-1 text-[12px] text-muted">查看页面范式如何搭配加载、空态、错误与选中状态。</p>
        </div>
        <Link to="/patterns" className="btn-primary">浏览页面范式 <ArrowRight size={14} /></Link>
      </div>
    </div>
  )
}
