import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Check, ChevronRight, Copy, Heart, Info, Sparkles } from 'lucide-react'
import { ComponentPreview } from '@/components/preview'
import { VariantPreview } from '@/components/preview'
import { InteractionDemo } from '@/components/preview/InteractionDemo'
import { ComponentCard } from '@/components/ui/ComponentCard'
import { CopyButton } from '@/components/ui/CopyButton'
import { RecipeToggle } from '@/components/ui/RecipeToggle'
import { componentMap, getComponent, namingOf, relatedOf } from '@/data/components'
import { variantsOf } from '@/data/variants'
import { interactionsForComponent, interactionCategoryLabels } from '@/data/interactions'
import { buildComponentPrompt, buildInteractionPrompt, buildVariantPrompt } from '@/lib/prompt'
import { categoryMap, complexityLabels, platformLabels } from '@/data/categories'
import { designStyles, getStyle } from '@/data/styles'
import { useAppStore } from '@/store/useAppStore'
import { cn } from '@/lib/utils'

export function ComponentDetailPage() {
  const { id = '' } = useParams()
  const component = getComponent(id)
  const [activeStyle, setActiveStyle] = useState(designStyles[0].id)
  const [previewMode, setPreviewMode] = useState<'style' | 'variant'>('style')
  const [activeVariantId, setActiveVariantId] = useState('')
  const [copied, setCopied] = useState(false)
  const favorites = useAppStore((s) => s.favorites)
  const toggleFavorite = useAppStore((s) => s.toggleFavorite)

  useEffect(() => {
    if (component) {
      setActiveStyle(designStyles[0].id)
      setPreviewMode('style')
      setActiveVariantId('')
    }
  }, [component])

  const namingRows = useMemo(() => (component ? namingOf(component) : []), [component])

  if (!component) {
    return (
      <div className="shell py-24 text-center">
        <p className="font-mono text-sm text-faint">404 / Component Not Found</p>
        <h1 className="mt-3 text-2xl font-semibold">这个组件还没有被收录</h1>
        <p className="mt-2 text-sm text-muted">它可能在路上，先去组件库看看已有的 {Object.keys(componentMap).length} 个组件。</p>
        <Link to="/components" className="btn-primary mt-6">
          返回组件库
        </Link>
      </div>
    )
  }

  const category = categoryMap[component.category]
  const isFavorite = favorites.includes(component.id)
  const related = relatedOf(component)
  const variants = variantsOf(component.id)
  const currentVariant = variants.find((v) => v.id === activeVariantId) ?? variants[0]
  const interactions = interactionsForComponent(component.id)
  const style = getStyle(activeStyle)

  const copyName = async () => {
    try {
      await navigator.clipboard.writeText(component.name)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="shell py-8 lg:py-10">
      <nav className="flex flex-wrap items-center gap-1.5 text-[11px] text-faint">
        <Link to="/" className="transition hover:text-accent">
          首页
        </Link>
        <ChevronRight size={10} />
        <Link to="/components" className="transition hover:text-accent">
          组件库
        </Link>
        <ChevronRight size={10} />
        <Link to={`/components?category=${component.category}`} className="transition hover:text-accent">
          {category?.name}
        </Link>
        <ChevronRight size={10} />
        <span className="text-muted">{component.name}</span>
      </nav>

      <header className="mt-4 flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-[28px] font-bold tracking-tight text-ink sm:text-[34px]">
              {component.name}
            </h1>
            <span className="text-[15px] text-muted">{component.nameCn}</span>
            <button
              onClick={copyName}
              className={cn(
                'flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] transition',
                copied ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600' : 'border-line text-muted hover:text-ink',
              )}
            >
              {copied ? <Check size={11} /> : <Copy size={11} />}
              {copied ? '已复制' : '复制名称'}
            </button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="chip">{category?.name}</span>
            <span className="chip">
              {category?.children.find((c) => c.id === component.subCategory)?.name ?? '通用'}
            </span>
            <span className="chip">{complexityLabels[component.complexity]}</span>
            {component.platforms.map((platform) => (
              <span key={platform} className="chip">
                {platformLabels[platform]}
              </span>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-[13.5px] leading-7 text-muted">{component.description}</p>
          <p className="mt-2 text-[12px] text-faint">
            别名：{component.aliases.join(' · ') || '—'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <CopyButton text={buildComponentPrompt(component.id)} label="复制说明" />
          <RecipeToggle kind="component" id={component.id} />
          <button
            onClick={() => toggleFavorite(component.id)}
            className={cn(
              'flex items-center gap-2 rounded-xl border px-4 py-2 text-[13px] font-medium transition',
              isFavorite
                ? 'border-accent/40 bg-accent-soft text-accent'
                : 'border-line bg-surface text-ink hover:border-accent/40',
            )}
          >
            <Heart size={14} fill={isFavorite ? 'currentColor' : 'none'} />
            {isFavorite ? '已收藏' : '收藏组件'}
          </button>
        </div>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          {/* 多风格 / 多形态预览 */}
          <section className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5">
              <div className="flex items-center gap-1 rounded-lg bg-elevated p-0.5">
                <button
                  onClick={() => setPreviewMode('style')}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-[11.5px] font-medium transition',
                    previewMode === 'style' ? 'bg-surface text-ink shadow-card' : 'text-muted hover:text-ink',
                  )}
                >
                  风格变体 <span className="ml-0.5 text-[10px] text-faint">{designStyles.length}</span>
                </button>
                {variants.length > 0 && (
                  <button
                    onClick={() => setPreviewMode('variant')}
                    className={cn(
                      'rounded-md px-2.5 py-1 text-[11.5px] font-medium transition',
                      previewMode === 'variant' ? 'bg-surface text-ink shadow-card' : 'text-muted hover:text-ink',
                    )}
                  >
                    形态变体 <span className="ml-0.5 text-[10px] text-faint">{variants.length}</span>
                  </button>
                )}
              </div>
              <span className="text-[11px] text-faint">
                {previewMode === 'style' ? `当前：${style.name}` : `当前：${currentVariant?.name ?? ''}`}
              </span>
            </div>

            <div className="relative h-[300px] w-full sm:h-[340px]">
              {previewMode === 'style' || !currentVariant ? (
                <ComponentPreview id={component.id} styleId={style.id} scale={1.5} />
              ) : (
                <VariantPreview id={currentVariant.id} styleId={style.id} scale={1.45} />
              )}
            </div>

            {previewMode === 'style' || !currentVariant ? (
              <div className="flex gap-2 overflow-x-auto border-t border-line p-3">
                {designStyles.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveStyle(item.id)}
                    className={cn(
                      'group relative h-[104px] w-[136px] shrink-0 overflow-hidden rounded-xl border transition',
                      activeStyle === item.id
                        ? 'border-accent ring-2 ring-accent/20'
                        : 'border-line hover:border-accent/40',
                    )}
                    aria-label={`查看 ${item.name} 风格`}
                  >
                    <div className="absolute inset-0">
                      <ComponentPreview id={component.id} styleId={item.id} scale={0.46} />
                    </div>
                    <span
                      className={cn(
                        'absolute inset-x-0 bottom-0 truncate px-1.5 py-1 text-[10px] backdrop-blur-sm',
                        activeStyle === item.id ? 'bg-accent text-white' : 'bg-canvas/75 text-ink/80',
                      )}
                    >
                      {item.name}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <>
                <div className="flex gap-2 overflow-x-auto border-t border-line p-3">
                  {variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => {
                        setActiveVariantId(variant.id)
                        setPreviewMode('variant')
                      }}
                      className={cn(
                        'group relative h-[104px] w-[136px] shrink-0 overflow-hidden rounded-xl border transition',
                        currentVariant.id === variant.id
                          ? 'border-accent ring-2 ring-accent/20'
                          : 'border-line hover:border-accent/40',
                      )}
                      aria-label={`查看 ${variant.name} 变体`}
                    >
                      <div className="absolute inset-0">
                        <VariantPreview id={variant.id} styleId={style.id} scale={0.42} />
                      </div>
                      <span
                        className={cn(
                          'absolute inset-x-0 bottom-0 truncate px-1.5 py-1 text-[10px] backdrop-blur-sm',
                          currentVariant.id === variant.id ? 'bg-accent text-white' : 'bg-canvas/75 text-ink/80',
                        )}
                      >
                        {variant.name}
                      </span>
                      {variant.animated && (
                        <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-accent" />
                      )}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-start justify-between gap-3 border-t border-line bg-elevated/50 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11.5px] leading-5 text-muted">{currentVariant.summary}</p>
                    <p className="mt-1.5 text-[10.5px] leading-4 text-faint">
                      {currentVariant.behaviors.join(' → ')}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <CopyButton text={buildVariantPrompt(currentVariant.id)} label="复制变体" />
                    <RecipeToggle kind="variant" id={currentVariant.id} compact />
                  </div>
                </div>
              </>
            )}
          </section>

          {/* 命名对照 */}
          <section className="rounded-2xl border border-line bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-semibold text-ink">命名对照表</span>
                <span className="chip">6 个设计体系</span>
              </div>
              <Link to="/naming" className="flex items-center gap-1 text-[11px] text-muted hover:text-accent">
                查看完整对照 <ArrowUpRight size={11} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-[12.5px]">
                <thead>
                  <tr className="border-b border-line text-[11px] uppercase tracking-wider text-faint">
                    <th className="px-4 py-2.5 font-medium">设计体系</th>
                    <th className="px-4 py-2.5 font-medium">命名</th>
                    <th className="px-4 py-2.5 font-medium">与标准名对比</th>
                  </tr>
                </thead>
                <tbody>
                  {namingRows.map((row) => (
                    <tr key={row.id} className="border-b border-line/70 last:border-0">
                      <td className="px-4 py-2.5 text-muted">{row.label}</td>
                      <td className="px-4 py-2.5 font-mono text-[12.5px] text-ink">{row.value}</td>
                      <td className="px-4 py-2.5">
                        {row.status === 'unknown' ? (
                          <span className="italic text-faint">待核验</span>
                        ) : row.absent ? (
                          <span className="text-faint">该体系无对应组件</span>
                        ) : row.differs ? (
                          <span className="text-amber-600 dark:text-amber-400">命名差异</span>
                        ) : (
                          <span className="text-faint">与标准名一致</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="flex items-start gap-1.5 border-t border-line px-4 py-3 text-[11px] leading-5 text-faint">
              <Info size={12} className="mt-0.5 shrink-0" />
              标准名采用 PascalCase 大驼峰，与组件库的英文 API 命名保持一致；跨体系对接时优先使用标准名，避免「弹窗 / 对话框 / Dialog」混用。
            </p>
          </section>
        </div>

        {/* 右侧信息 */}
        <aside className="space-y-4">
          <section className="rounded-2xl border border-line bg-surface p-4">
            <p className="label-xs">Standard Name</p>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2.5">
              <code className="font-mono text-[15px] font-semibold text-ink">{component.name}</code>
              <button
                onClick={copyName}
                className="text-faint transition hover:text-accent"
                aria-label="复制标准名称"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
            <dl className="mt-3 space-y-2 text-[12px]">
              {[
                ['中文名称', component.nameCn],
                ['所属分类', category?.name ?? '—'],
                ['二级分类', category?.children.find((c) => c.id === component.subCategory)?.name ?? '—'],
                ['适用平台', component.platforms.map((p) => platformLabels[p]).join(' / ')],
                ['组件层级', complexityLabels[component.complexity]],
                ['风格变体', `${component.variants.length} 种`],
                ['形态变体', variants.length ? `${variants.length} 种` : '—'],
              ].map(([key, value]) => (
                <div key={key} className="flex items-start justify-between gap-3">
                  <dt className="shrink-0 text-faint">{key}</dt>
                  <dd className="text-right text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-4">
            <p className="label-xs">使用场景</p>
            <ul className="mt-2 space-y-2">
              {component.useCases.map((useCase) => (
                <li key={useCase} className="flex items-start gap-2 text-[12.5px] leading-5 text-muted">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {useCase}
                </li>
              ))}
            </ul>
          </section>

          {component.anatomy && (
            <section className="rounded-2xl border border-line bg-surface p-4">
              <p className="label-xs">结构拆解</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {component.anatomy.map((part) => (
                  <span key={part} className="chip">
                    {part}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-2xl border border-dashed border-line p-4">
            <p className="label-xs">组件状态</p>
            <p className="mt-2 text-[11.5px] leading-5 text-muted">聚焦、加载、错误与空状态应有明确反馈，不能只画默认样式。</p>
            <Link to={`/states?category=${component.category}`} className="mt-2 inline-flex items-center gap-1 text-[11px] text-accent hover:underline">
              查看适用状态矩阵 <ArrowUpRight size={11} />
            </Link>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-4">
            <div className="flex items-center justify-between">
              <p className="label-xs">当前风格配色</p>
              <Link to={`/styles/${style.id}`} className="text-[10.5px] text-muted hover:text-accent">
                {style.name} →
              </Link>
            </div>
            <div className="mt-3 flex overflow-hidden rounded-lg border border-line">
              {[
                style.colorPalette.primary,
                style.colorPalette.secondary,
                style.colorPalette.background,
                style.colorPalette.surface,
              ].map((color) => (
                <div key={color} className="h-9 flex-1" style={{ background: color }}>
                  <span className="hidden">{color}</span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] leading-5 text-faint">{style.fontHint}</p>
          </section>

          <section className="rounded-2xl border border-dashed border-line p-4">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
              <Sparkles size={13} className="text-accent" /> 命名建议
            </p>
            <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
              业务组件命名建议采用「场景 + {component.name}」的形式，例如 UserCard、OrderTable，
              保证在搜索与代码提示里都能被准确识别。
            </p>
          </section>
        </aside>
      </div>

      {variants.length > 0 && (
        <section className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface px-4 py-3">
          <p className="text-[12px] text-muted">
            上方「形态变体」可逐一切换查看；想横向对比同组件的全部形态？
          </p>
          <Link to={`/variants?component=${component.id}`} className="flex items-center gap-1 text-[12px] text-accent hover:underline">
            去变体库对比 <ArrowUpRight size={12} />
          </Link>
        </section>
      )}

      {interactions.length > 0 && (
        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="label-xs">Interactions</p>
              <h2 className="section-title mt-2">常见交互搭配</h2>
              <p className="mt-1.5 text-[12.5px] text-muted">触发条件、反馈与参数都写明，可直接复制给 AI。</p>
            </div>
            <Link to="/interactions" className="text-[12px] text-muted hover:text-accent">              交互库 →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {interactions.map((item) => (
              <article key={item.id} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="relative flex h-[220px] items-center justify-center overflow-hidden border-b border-line bg-canvas p-3">
                  <div className="h-full w-full max-w-[260px] overflow-hidden rounded-lg border border-line bg-surface">
                    <InteractionDemo id={item.id} styleId={style.id} />
                  </div>
                  <span className="absolute left-2 top-2 rounded bg-canvas/75 px-1.5 py-0.5 text-[9.5px] text-ink/70 backdrop-blur-sm">
                    {interactionCategoryLabels[item.category]}
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="text-[13px] font-semibold text-ink">{item.name}</h3>
                  <p className="mt-1 text-[11px] leading-5 text-muted">{item.trigger}</p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <CopyButton text={buildInteractionPrompt(item.id)} label="复制" />
                    <RecipeToggle kind="interaction" id={item.id} compact />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="label-xs">Related</p>
              <h2 className="section-title mt-2">相关组件</h2>
            </div>
            <Link to={`/components?category=${component.category}`} className="text-[12px] text-muted hover:text-accent">
              同类组件 →
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, index) => (
              <ComponentCard
                key={item.id}
                component={item}
                styleId={designStyles[(index + 2) % designStyles.length].id}
                variant="compact"
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
