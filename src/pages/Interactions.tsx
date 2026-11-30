import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MousePointerClick, Timer, Waypoints } from 'lucide-react'
import type { InteractionCategory, PlatformScope } from '@/types'
import { interactions, interactionCategoryLabels } from '@/data/interactions'
import { InteractionPreview } from '@/components/preview'
import { CopyButton } from '@/components/ui/CopyButton'
import { RecipeToggle } from '@/components/ui/RecipeToggle'
import { ScopeSwitch } from '@/components/ui/ScopeSwitch'
import { buildInteractionPrompt } from '@/lib/prompt'
import { cn } from '@/lib/utils'

const inScope = (platforms: string[], scope: PlatformScope) => {
  if (scope === 'all') return true
  if (scope === 'web') return platforms.includes('web')
  return platforms.includes('ios') || platforms.includes('android')
}

const categories: (InteractionCategory | 'all')[] = ['all', 'scroll', 'gesture', 'transition', 'feedback']

const anatomy = [
  { icon: MousePointerClick, title: '触发 Trigger', desc: '什么手势、什么滚动位置、按多久' },
  { icon: Waypoints, title: '反馈 Feedback', desc: '元素如何移动、何时出现、如何回弹' },
  { icon: Timer, title: '参数 Timing', desc: '时长、缓动曲线、阈值与吸附点' },
]

export function InteractionsPage() {
  const [scope, setScope] = useState<PlatformScope>('all')
  const [category, setCategory] = useState<InteractionCategory | 'all'>('all')

  const filtered = interactions.filter(
    (item) => inScope(item.platforms, scope) && (category === 'all' || item.category === category),
  )

  return (
    <div className="shell py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="label-xs">Interaction Patterns</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[32px]">交互模式库</h1>
          <p className="mt-3 text-[13.5px] leading-7 text-muted">
            「滑动翻页时收起 Tabs、回翻时再出现」这类要求，用嘴说容易走样。这里给每种交互一个统一名称，
            并拆成「触发 → 反馈 → 参数」三段，配合循环动效示例，直接照着实现或复制给 AI。
          </p>
        </div>
        <ScopeSwitch value={scope} onChange={setScope} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {anatomy.map((item) => (
          <div key={item.title} className="rounded-xl border border-line bg-surface p-3.5">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
              <item.icon size={13} className="text-accent" /> {item.title}
            </p>
            <p className="mt-1 text-[11.5px] leading-5 text-muted">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-1.5 border-b border-line pb-5">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-faint">类型</span>
        {categories.map((id) => (
          <button
            key={id}
            onClick={() => setCategory(id)}
            className={cn(
              'rounded-full border px-2.5 py-1 text-[11.5px] transition',
              category === id
                ? 'border-accent bg-accent-soft font-medium text-accent'
                : 'border-line text-muted hover:text-ink',
            )}
          >
            {id === 'all' ? '全部' : interactionCategoryLabels[id]}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/40 hover:shadow-lift"
          >
            <div className="relative flex h-[236px] items-center justify-center overflow-hidden border-b border-line bg-canvas p-4">
              <div className="h-full w-full max-w-[290px] overflow-hidden rounded-xl border border-line bg-surface shadow-card">
                <InteractionPreview id={item.id} styleId="business" scale={1.02} />
              </div>
              <span className="absolute left-2.5 top-2.5 rounded-md bg-canvas/75 px-1.5 py-0.5 text-[10px] font-medium text-ink/70 backdrop-blur-sm">
                {interactionCategoryLabels[item.category]}
              </span>
              <span className="absolute right-2.5 top-2.5 rounded-md bg-accent/90 px-1.5 py-0.5 text-[9.5px] font-semibold text-white">
                循环演示
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-[14px] font-semibold text-ink">{item.name}</h2>
                  <p className="mt-0.5 font-mono text-[10px] text-faint">{item.nameEn}</p>
                </div>
                <RecipeToggle kind="interaction" id={item.id} compact />
              </div>

              <dl className="mt-3 space-y-1.5 text-[11.5px] leading-5">
                <div className="flex gap-1.5">
                  <dt className="shrink-0 font-medium text-faint">触发</dt>
                  <dd className="text-muted">{item.trigger}</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="shrink-0 font-medium text-faint">反馈</dt>
                  <dd className="text-muted">{item.behavior}</dd>
                </div>
              </dl>

              <p className="mt-2 rounded-md bg-elevated px-2 py-1 font-mono text-[10px] leading-4 text-faint">
                {item.params}
              </p>

              <p className="mt-2.5 text-[11px] leading-5 text-faint">
                <span className="text-muted">适用：</span>
                {item.bestFor.join('；')}
              </p>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3">
                <div className="flex flex-wrap gap-1">
                  {item.platforms.map((platform) => (
                    <span key={platform} className="rounded border border-line px-1 py-0.5 text-[9px] text-faint">
                      {platform === 'web' ? 'Web' : platform === 'ios' ? 'iOS' : 'Android'}
                    </span>
                  ))}
                </div>
                <CopyButton text={buildInteractionPrompt(item.id)} label="复制说明" />
              </div>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-line py-16 text-center text-[13px] text-muted">
          该条件下暂无交互示例
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
        <div>
          <p className="text-[13px] font-semibold text-ink">多选几个交互，打包成提示词</p>
          <p className="mt-1 text-[12px] text-muted">
            加入配方后可一次性输出「触发 / 反馈 / 参数」清单，AI 不用猜「轻一点」「快一点」是多少毫秒。
          </p>
        </div>
        <Link to="/recipe" className="btn-primary">
          查看我的配方 <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  )
}
