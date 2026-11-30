import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Layers } from 'lucide-react'
import type { PlatformScope } from '@/types'
import { designVariants } from '@/data/variants'
import { componentMap, components } from '@/data/components'
import { VariantPreview } from '@/components/preview'
import { RecipeToggle } from '@/components/ui/RecipeToggle'
import { CopyButton } from '@/components/ui/CopyButton'
import { ScopeSwitch } from '@/components/ui/ScopeSwitch'
import { buildVariantPrompt } from '@/lib/prompt'
import { cn } from '@/lib/utils'

const inScope = (platforms: string[], scope: PlatformScope) => {
  if (scope === 'all') return true
  if (scope === 'web') return platforms.includes('web')
  return platforms.includes('ios') || platforms.includes('android')
}

export function VariantsPage() {
  const [scope, setScope] = useState<PlatformScope>('all')
  const [activeComponent, setActiveComponent] = useState<'all' | string>('all')

  const componentIds = useMemo(() => [...new Set(designVariants.map((v) => v.componentId))], [])

  const filtered = designVariants.filter(
    (variant) =>
      inScope(variant.platforms, scope) && (activeComponent === 'all' || variant.componentId === activeComponent),
  )

  return (
    <div className="shell py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="label-xs">Shape Variants</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[32px]">形态变体库</h1>
          <p className="mt-3 text-[13.5px] leading-7 text-muted">
            变体不是换配色，而是换做法。同样是底部标签栏，可以贴边横条，也可以做成悬浮胶囊、再让它随滚动隐藏。
            这里把「同一组件不同形态 + 交互」的做法收在一起，直接看动效，不用靠文字想象。
          </p>
        </div>
        <ScopeSwitch value={scope} onChange={setScope} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-1.5 border-b border-line pb-5">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-faint">组件</span>
        <button
          onClick={() => setActiveComponent('all')}
          className={cn(
            'rounded-full border px-2.5 py-1 text-[11.5px] transition',
            activeComponent === 'all'
              ? 'border-accent bg-accent-soft font-medium text-accent'
              : 'border-line text-muted hover:text-ink',
          )}
        >
          全部（{designVariants.length}）
        </button>
        {componentIds.map((id) => {
          const component = componentMap[id]
          const count = designVariants.filter((v) => v.componentId === id).length
          return (
            <button
              key={id}
              onClick={() => setActiveComponent(id)}
              className={cn(
                'rounded-full border px-2.5 py-1 text-[11.5px] transition',
                activeComponent === id
                  ? 'border-accent bg-accent-soft font-medium text-accent'
                  : 'border-line text-muted hover:text-ink',
              )}
            >
              {component?.name ?? id}（{count}）
            </button>
          )
        })}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {filtered.map((variant) => {
          const component = componentMap[variant.componentId]
          return (
            <article
              key={variant.id}
              className="group overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/40 hover:shadow-lift"
            >
              <div className="relative flex h-[224px] items-center justify-center overflow-hidden border-b border-line bg-canvas p-4">
                <div className="h-full w-full max-w-[300px] overflow-hidden rounded-xl border border-line bg-surface shadow-card">
                  <VariantPreview id={variant.id} styleId="business" scale={1.15} />
                </div>
                <span className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-canvas/75 px-1.5 py-0.5 text-[10px] font-medium text-ink/70 backdrop-blur-sm">
                  <Layers size={10} />
                  {component?.name ?? variant.componentId} · 变体
                </span>
                {variant.animated && (
                  <span className="absolute right-3 top-3 rounded-md bg-accent/90 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    动效演示
                  </span>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-[15px] font-semibold text-ink">{variant.name}</h2>
                    <p className="mt-0.5 font-mono text-[10.5px] text-faint">{variant.nameEn}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <CopyButton text={buildVariantPrompt(variant.id)} label="复制" />
                    <RecipeToggle kind="variant" id={variant.id} compact />
                  </div>
                </div>
                <p className="mt-2 text-[12.5px] leading-6 text-muted">{variant.summary}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {variant.tags.map((tag) => (
                    <span key={tag} className="chip">
                      #{tag}
                    </span>
                  ))}
                  {variant.features.slice(0, 2).map((feature) => (
                    <span key={feature} className="chip">
                      {feature}
                    </span>
                  ))}
                </div>

                <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                  {variant.behaviors.map((behavior) => (
                    <li key={behavior} className="flex items-start gap-2 text-[11.5px] leading-5 text-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {behavior}
                    </li>
                  ))}
                </ul>

                {component && (
                  <Link
                    to={`/component/${component.id}`}
                    className="mt-3 inline-flex items-center gap-1 text-[11px] text-faint transition hover:text-accent"
                  >
                    查看 {component.name} 组件详情 <ArrowRight size={10} />
                  </Link>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-line py-16 text-center text-[13px] text-muted">
          该端暂时没有对应变体，试试切换为「全部端」
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
        <div>
          <p className="text-[13px] font-semibold text-ink">不知道变体怎么落成代码？</p>
          <p className="mt-1 text-[12px] text-muted">
            把它们加入配方，一键生成可插入任意开发提示词的设计规格（含形态与交互参数）。
          </p>
        </div>
        <Link to="/wizard" className="btn-primary">
          用定调向导选择 <ArrowRight size={14} />
        </Link>
      </div>

      <p className="mt-6 text-[11px] text-faint">
        当前收录 {designVariants.length} 个变体，覆盖 {componentIds.length} 个组件 · 与 {components.length} 个标准组件互通
      </p>
    </div>
  )
}
