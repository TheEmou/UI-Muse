import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sparkles, Wand2 } from 'lucide-react'
import type { PlatformScope, RecipeState } from '@/types'
import { designStyles } from '@/data/styles'
import { componentMap } from '@/data/components'
import { interactions } from '@/data/interactions'
import { designVariants } from '@/data/variants'
import { buildPrompt } from '@/lib/prompt'
import { CopyButton } from '@/components/ui/CopyButton'
import { ComponentPreview, InteractionPreview } from '@/components/preview'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/lib/utils'

const stepTitles = ['选端', '定风格', '挑组件', '配交互', '拿提示词']

const appComponents = [
  'bottomtabbar',
  'navbar',
  'segmented',
  'actionsheet',
  'bottomsheet',
  'fab',
  'pullrefresh',
  'swipecell',
  'searchbar',
  'list',
  'card',
  'avatar',
  'modal',
  'message',
  'input',
  'stepper',
]

const webComponents = [
  'button',
  'input',
  'select',
  'table',
  'form',
  'modal',
  'tabs',
  'menu',
  'card',
  'pagination',
  'datepicker',
  'upload',
  'drawer',
  'tag',
  'statistic',
  'steps',
]

const scopeComponents = (scope: PlatformScope) => {
  if (scope === 'app') return appComponents.filter((id) => componentMap[id])
  if (scope === 'web') return webComponents.filter((id) => componentMap[id])
  return [...new Set([...webComponents, ...appComponents])].filter((id) => componentMap[id])
}

const picks = (platform: PlatformScope) => {
  const list = interactions.filter((item) =>
    platform === 'app'
      ? item.platforms.includes('ios') || item.platforms.includes('android')
      : platform === 'web'
        ? item.platforms.includes('web')
        : true,
  )
  return list.slice(0, 6)
}

export function WizardPage() {
  const applyRecipe = useAppStore((s) => s.applyRecipe)
  const existing = useAppStore((s) => s.recipe)
  const [step, setStep] = useState(0)
  const [platform, setPlatform] = useState<PlatformScope>(existing.platform ?? 'all')
  const [styleIds, setStyleIds] = useState<string[]>(existing.styleIds.length ? existing.styleIds : [])
  const [componentIds, setComponentIds] = useState<string[]>(existing.componentIds)
  const [interactionIds, setInteractionIds] = useState<string[]>(existing.interactionIds)
  const variantIds = existing.variantIds
  const [saved, setSaved] = useState(false)

  const draft: RecipeState = { platform, styleIds, componentIds, variantIds, interactionIds }
  const prompt = useMemo(() => buildPrompt({ recipe: draft, title: '设计规格补充（定调向导）' }), [platform, styleIds, componentIds, variantIds, interactionIds])
  const variantHints = designVariants.filter((v) => componentIds.includes(v.componentId))

  const toggle = (list: string[], setList: (next: string[]) => void, id: string, max?: number) => {
    if (list.includes(id)) setList(list.filter((x) => x !== id))
    else if (!max || list.length < max) setList([...list, id])
  }

  const canNext = step !== 1 || styleIds.length > 0

  const reset = () => {
    setStep(0)
    setPlatform('all')
    setStyleIds([])
    setComponentIds([])
    setInteractionIds([])
    setSaved(false)
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      {/* 头部 */}
      <div className="flex items-center justify-between">
        <Link to="/" className="inline-flex items-center gap-1.5 text-[12px] text-faint transition hover:text-accent">
          <ArrowLeft size={12} /> 返回探索
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] text-muted">
          <Sparkles size={11} className="text-accent" /> 定调向导 · 约 1 分钟
        </span>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {stepTitles.map((title, index) => (
          <div key={title} className="flex flex-1 flex-col gap-1.5">
            <span
              className="h-1 rounded-full transition-all"
              style={{
                background:
                  index < step ? 'rgb(var(--c-accent))' : index === step ? 'rgb(var(--c-accent) / .55)' : 'rgb(var(--c-line))',
              }}
            />
            <span
              className={cn(
                'text-[10.5px] transition',
                index === step ? 'font-semibold text-accent' : index < step ? 'text-muted' : 'text-faint',
              )}
            >
              {index + 1}. {title}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8">
        {step === 0 && (
          <section>
            <h1 className="text-[24px] font-semibold tracking-tight text-ink">先确定做哪个端</h1>
            <p className="mt-2 text-[13px] text-muted">
              Web 与 App 的组件、操作逻辑并不相同：底部 Tab 只属于移动端，表格在手机上要变卡片。
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { id: 'all' as const, title: '两端都要', desc: '共享同一套令牌与命名', example: '响应式产品官网' },
                { id: 'web' as const, title: 'Web 端', desc: '桌面信息密度优先', example: '中后台 / 官网' },
                { id: 'app' as const, title: 'App 端', desc: '原生手势与安全区', example: 'iOS / Android 应用' },
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => setPlatform(option.id)}
                  aria-pressed={platform === option.id}
                  className={cn(
                    'rounded-2xl border p-5 text-left transition',
                    platform === option.id
                      ? 'border-accent bg-accent-soft/60 shadow-lift'
                      : 'border-line bg-surface hover:border-accent/40',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[15px] font-semibold text-ink">{option.title}</span>
                    {platform === option.id && <Check size={15} className="text-accent" />}
                  </div>
                  <p className="mt-1.5 text-[12px] text-muted">{option.desc}</p>
                  <p className="mt-3 text-[11px] text-faint">例：{option.example}</p>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 1 && (
          <section>
            <h1 className="text-[24px] font-semibold tracking-tight text-ink">想要什么气质？</h1>
            <p className="mt-2 text-[13px] text-muted">
              先选一个主风格；想要混搭，最多再选一个辅助风格（只借用配色或材质）。
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {designStyles.map((style) => {
                const active = styleIds.includes(style.id)
                return (
                  <button
                    key={style.id}
                    onClick={() => toggle(styleIds, setStyleIds, style.id, 2)}
                    aria-pressed={active}
                    className={cn(
                      'overflow-hidden rounded-2xl border text-left transition',
                      active ? 'border-accent shadow-lift' : 'border-line hover:border-accent/40',
                    )}
                  >
                    <div className="relative h-[92px] border-b border-line">
                      <ComponentPreview id="button" styleId={style.id} scale={0.78} />
                      {active && (
                        <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-white">
                          <Check size={11} />
                        </span>
                      )}
                    </div>
                    <div className="p-2.5">
                      <div className="text-[12px] font-semibold text-ink">{style.name}</div>
                      <div className="mt-0.5 truncate text-[10px] text-faint">{style.tagline}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {step === 2 && (
          <section>
            <h1 className="text-[24px] font-semibold tracking-tight text-ink">要哪些组件？</h1>
            <p className="mt-2 text-[13px] text-muted">
              按端推荐常用组件，先勾选核心的几个；其余可以在组件库里继续加。
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {scopeComponents(platform).map((id) => {
                const component = componentMap[id]
                const active = componentIds.includes(id)
                return (
                  <button
                    key={id}
                    onClick={() => toggle(componentIds, setComponentIds, id)}
                    aria-pressed={active}
                    className={cn(
                      'flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition',
                      active ? 'border-accent bg-accent-soft/60' : 'border-line bg-surface hover:border-accent/40',
                    )}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-mono text-[11.5px] font-semibold text-ink">
                        {component.name}
                      </span>
                      <span className="block truncate text-[10px] text-faint">{component.nameCn}</span>
                    </span>
                    {active && <Check size={14} className="shrink-0 text-accent" />}
                  </button>
                )
              })}
            </div>
            {variantHints.length > 0 && (
              <div className="mt-5 rounded-xl border border-dashed border-line p-3.5">
                <p className="text-[11.5px] font-medium text-ink">这些组件已有形态变体</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {variantHints.slice(0, 4).map((variant) => (
                    <span key={variant.id} className="rounded-lg border border-line bg-surface px-2 py-1 text-[10.5px] text-muted">
                      {componentMap[variant.componentId]?.name} · {variant.name}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-[10.5px] text-faint">变体可在「变体库」中单独加入配方。</p>
              </div>
            )}
            <Link to="/components" className="mt-4 inline-flex items-center gap-1 text-[11.5px] text-muted hover:text-accent">
              去组件库挑选更多 <ArrowRight size={11} />
            </Link>
          </section>
        )}

        {step === 3 && (
          <section>
            <h1 className="text-[24px] font-semibold tracking-tight text-ink">希望怎么交互？</h1>
            <p className="mt-2 text-[13px] text-muted">最多选 3 个。每个都写清了触发条件与毫秒级参数。</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {picks(platform).map((item) => {
                const active = interactionIds.includes(item.id)
                return (
                  <button
                    key={item.id}
                    onClick={() => toggle(interactionIds, setInteractionIds, item.id, 3)}
                    aria-pressed={active}
                    className={cn(
                      'flex gap-3 rounded-2xl border p-3 text-left transition',
                      active ? 'border-accent bg-accent-soft/50' : 'border-line bg-surface hover:border-accent/40',
                    )}
                  >
                    <div className="relative h-[84px] w-[96px] shrink-0 overflow-hidden rounded-lg border border-line">
                      <InteractionPreview id={item.id} styleId="business" scale={0.34} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12px] font-semibold text-ink">{item.name}</span>
                        {active && <Check size={12} className="text-accent" />}
                      </div>
                      <p className="mt-1 line-clamp-2 text-[10.5px] leading-4 text-muted">{item.trigger} → {item.behavior}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {step === 4 && (
          <section>
            <h1 className="flex items-center gap-2 text-[24px] font-semibold tracking-tight text-ink">
              <Wand2 size={20} className="text-accent" /> 你的配方好了
            </h1>
            <p className="mt-2 text-[13px] text-muted">
              这段「设计规格补充」可以整段追加到任意开发提示词末尾，AI 会按风格令牌、组件清单与交互参数实现。
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              <span className="chip">{platform === 'app' ? 'App 端' : platform === 'web' ? 'Web 端' : '双端'}</span>
              {styleIds.map((id) => (
                <span key={id} className="chip">
                  {designStyles.find((s) => s.id === id)?.name}
                </span>
              ))}
              {variantIds.length > 0 && <span className="chip">{variantIds.length} 个已有变体</span>}
              {componentIds.map((id) => (
                <span key={id} className="chip font-mono">
                  {componentMap[id]?.name}
                </span>
              ))}
              {interactionIds.length > 0 && <span className="chip">{interactionIds.length} 个交互</span>}
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="text-[12px] font-semibold text-ink">提示词</span>
                <span className="text-[10.5px] text-faint">{prompt.length} 字符</span>
              </div>
              <pre className="max-h-[300px] overflow-auto whitespace-pre-wrap break-words px-4 py-3 font-mono text-[11px] leading-5 text-muted">
                {prompt}
              </pre>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <CopyButton text={prompt} label="复制提示词" copiedLabel="已复制到剪贴板" variant="solid" className="!px-4 !py-2 !text-[12.5px]" />
              <button
                onClick={() => {
                  applyRecipe({ platform, styleIds, componentIds, variantIds, interactionIds })
                  setSaved(true)
                }}
                className="btn-ghost"
              >
                {saved ? <Check size={14} /> : <Sparkles size={14} />}
                {saved ? '已存入配方' : '存入我的配方'}
              </button>
              <button onClick={reset} className="btn-ghost text-muted">
                <RotateCcw size={14} /> 重新来一次
              </button>
              {saved && (
                <Link to="/recipe" className="text-[12px] text-accent hover:underline">
                  去配方页查看 →
                </Link>
              )}
            </div>
          </section>
        )}
      </div>

      {/* 底部导航 */}
      {step < 4 && (
        <div className="mt-10 flex items-center justify-between border-t border-line pt-5">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className={cn('btn-ghost', step === 0 && 'pointer-events-none opacity-40')}
          >
            <ArrowLeft size={14} /> 上一步
          </button>
          <div className="flex items-center gap-3">
            {step > 0 && (
              <button onClick={() => setStep((s) => s + 1)} className="text-[12px] text-faint hover:text-ink">
                跳过
              </button>
            )}
            <button
              onClick={() => setStep((s) => Math.min(4, s + 1))}
              disabled={!canNext}
              className={cn('btn-primary', !canNext && 'pointer-events-none opacity-40')}
            >
              {step === 3 ? '生成提示词' : '下一步'} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
